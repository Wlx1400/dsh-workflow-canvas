var module = { exports: {} }; var exports = module.exports;Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
window.__ModuleLoader__.load({ id: "dsh-workflow-canvas", factory: (require) => {
"use strict";var ih=Object.create;var $o=Object.defineProperty;var ah=Object.getOwnPropertyDescriptor;var lh=Object.getOwnPropertyNames;var ch=Object.getPrototypeOf,uh=Object.prototype.hasOwnProperty;var dh=(e,t,n)=>t in e?$o(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var Xr=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),fh=(e,t)=>{for(var n in t)$o(e,n,{get:t[n],enumerable:!0})},nc=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of lh(t))!uh.call(e,r)&&r!==n&&$o(e,r,{get:()=>t[r],enumerable:!(o=ah(t,r))||o.enumerable});return e};var Xi=(e,t,n)=>(n=e!=null?ih(ch(e)):{},nc(t||!e||!e.__esModule?$o(n,"default",{value:e,enumerable:!0}):n,e)),ph=e=>nc($o({},"__esModule",{value:!0}),e);var Gi=(e,t,n)=>dh(e,typeof t!="symbol"?t+"":t,n);var Fd=Xr(Vd=>{"use strict";var xo=require("react");function ab(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var lb=typeof Object.is=="function"?Object.is:ab,cb=xo.useState,ub=xo.useEffect,db=xo.useLayoutEffect,fb=xo.useDebugValue;function pb(e,t){var n=t(),o=cb({inst:{value:n,getSnapshot:t}}),r=o[0].inst,s=o[1];return db(function(){r.value=n,r.getSnapshot=t,Ll(r)&&s({inst:r})},[e,n,t]),ub(function(){return Ll(r)&&s({inst:r}),e(function(){Ll(r)&&s({inst:r})})},[e]),fb(n),n}function Ll(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!lb(e,n)}catch{return!0}}function hb(e,t){return t()}var mb=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?hb:pb;Vd.useSyncExternalStore=xo.useSyncExternalStore!==void 0?xo.useSyncExternalStore:mb});var qd=Xr((XE,Kd)=>{"use strict";Kd.exports=Fd()});var Ud=Xr(jd=>{"use strict";var yi=require("react"),gb=qd();function wb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var yb=typeof Object.is=="function"?Object.is:wb,bb=gb.useSyncExternalStore,vb=yi.useRef,xb=yi.useEffect,kb=yi.useMemo,Sb=yi.useDebugValue;jd.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var s=vb(null);if(s.current===null){var i={hasValue:!1,value:null};s.current=i}else i=s.current;s=kb(function(){function l(g){if(!c){if(c=!0,f=g,g=o(g),r!==void 0&&i.hasValue){var b=i.value;if(r(b,g))return h=b}return h=g}if(b=h,yb(f,g))return b;var m=o(g);return r!==void 0&&r(b,m)?(f=g,b):(f=g,h=m)}var c=!1,f,h,d=n===void 0?null:n;return[function(){return l(t())},d===null?void 0:function(){return l(d())}]},[t,n,o,r]);var a=bb(e,s[0],s[1]);return xb(function(){i.hasValue=!0,i.value=a},[a]),Sb(a),a}});var Wd=Xr((ZE,Yd)=>{"use strict";Yd.exports=Ud()});var cx={};fh(cx,{PANEL_ID:()=>Wl,StudioIcon:()=>Rp,StudioNodeView:()=>dt,StudioPage:()=>Pp,apply:()=>lx,inject:()=>ax,nodeTypes:()=>Op});module.exports=ph(cx);var H=Xi(require("react"),1);var Gr=Symbol.for("yaml.alias"),Zr=Symbol.for("yaml.document"),ht=Symbol.for("yaml.map"),Zi=Symbol.for("yaml.pair"),tt=Symbol.for("yaml.scalar"),qt=Symbol.for("yaml.seq"),Ye=Symbol.for("yaml.node.type"),mt=e=>!!e&&typeof e=="object"&&e[Ye]===Gr,It=e=>!!e&&typeof e=="object"&&e[Ye]===Zr,gt=e=>!!e&&typeof e=="object"&&e[Ye]===ht,we=e=>!!e&&typeof e=="object"&&e[Ye]===Zi,he=e=>!!e&&typeof e=="object"&&e[Ye]===tt,wt=e=>!!e&&typeof e=="object"&&e[Ye]===qt;function ke(e){if(e&&typeof e=="object")switch(e[Ye]){case ht:case qt:return!0}return!1}function be(e){if(e&&typeof e=="object")switch(e[Ye]){case Gr:case ht:case tt:case qt:return!0}return!1}var Jr=e=>(he(e)||ke(e))&&!!e.anchor;var Ze=Symbol("break visit"),oc=Symbol("skip children"),Dt=Symbol("remove node");function Ot(e,t){let n=rc(t);It(e)?jn(null,e.contents,n,Object.freeze([e]))===Dt&&(e.contents=null):jn(null,e,n,Object.freeze([]))}Ot.BREAK=Ze;Ot.SKIP=oc;Ot.REMOVE=Dt;function jn(e,t,n,o){let r=sc(e,t,n,o);if(be(r)||we(r))return ic(e,o,r),jn(e,r,n,o);if(typeof r!="symbol"){if(ke(t)){o=Object.freeze(o.concat(t));for(let s=0;s<t.items.length;++s){let i=jn(s,t.items[s],n,o);if(typeof i=="number")s=i-1;else{if(i===Ze)return Ze;i===Dt&&(t.items.splice(s,1),s-=1)}}}else if(we(t)){o=Object.freeze(o.concat(t));let s=jn("key",t.key,n,o);if(s===Ze)return Ze;s===Dt&&(t.key=null);let i=jn("value",t.value,n,o);if(i===Ze)return Ze;i===Dt&&(t.value=null)}}return r}async function Qr(e,t){let n=rc(t);It(e)?await Un(null,e.contents,n,Object.freeze([e]))===Dt&&(e.contents=null):await Un(null,e,n,Object.freeze([]))}Qr.BREAK=Ze;Qr.SKIP=oc;Qr.REMOVE=Dt;async function Un(e,t,n,o){let r=await sc(e,t,n,o);if(be(r)||we(r))return ic(e,o,r),Un(e,r,n,o);if(typeof r!="symbol"){if(ke(t)){o=Object.freeze(o.concat(t));for(let s=0;s<t.items.length;++s){let i=await Un(s,t.items[s],n,o);if(typeof i=="number")s=i-1;else{if(i===Ze)return Ze;i===Dt&&(t.items.splice(s,1),s-=1)}}}else if(we(t)){o=Object.freeze(o.concat(t));let s=await Un("key",t.key,n,o);if(s===Ze)return Ze;s===Dt&&(t.key=null);let i=await Un("value",t.value,n,o);if(i===Ze)return Ze;i===Dt&&(t.value=null)}}return r}function rc(e){return typeof e=="object"&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function sc(e,t,n,o){if(typeof n=="function")return n(e,t,o);if(gt(t))return n.Map?.(e,t,o);if(wt(t))return n.Seq?.(e,t,o);if(we(t))return n.Pair?.(e,t,o);if(he(t))return n.Scalar?.(e,t,o);if(mt(t))return n.Alias?.(e,t,o)}function ic(e,t,n){let o=t[t.length-1];if(ke(o))o.items[e]=n;else if(we(o))e==="key"?o.key=n:o.value=n;else if(It(o))o.contents=n;else{let r=mt(o)?"alias":"scalar";throw new Error(`Cannot replace node with ${r} parent`)}}var hh={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},mh=e=>e.replace(/[!,[\]{}]/g,t=>hh[t]),Pt=class e{constructor(t,n){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,t),this.tags=Object.assign({},e.defaultTags,n)}clone(){let t=new e(this.yaml,this.tags);return t.docStart=this.docStart,t}atDocument(){let t=new e(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},e.defaultTags);break}return t}add(t,n){this.atNextDocument&&(this.yaml={explicit:e.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},e.defaultTags),this.atNextDocument=!1);let o=t.trim().split(/[ \t]+/),r=o.shift();switch(r){case"%TAG":{if(o.length!==2&&(n(0,"%TAG directive should contain exactly two parts"),o.length<2))return!1;let[s,i]=o;return this.tags[s]=i,!0}case"%YAML":{if(this.yaml.explicit=!0,o.length!==1)return n(0,"%YAML directive should contain exactly one part"),!1;let[s]=o;if(s==="1.1"||s==="1.2")return this.yaml.version=s,!0;{let i=/^\d+\.\d+$/.test(s);return n(6,`Unsupported YAML version ${s}`,i),!1}}default:return n(0,`Unknown directive ${r}`,!0),!1}}tagName(t,n){if(t==="!")return"!";if(t[0]!=="!")return n(`Not a valid tag: ${t}`),null;if(t[1]==="<"){let i=t.slice(2,-1);return i==="!"||i==="!!"?(n(`Verbatim tags aren't resolved, so ${t} is invalid.`),null):(t[t.length-1]!==">"&&n("Verbatim tags must end with a >"),i)}let[,o,r]=t.match(/^(.*!)([^!]*)$/s);r||n(`The ${t} tag has no suffix`);let s=this.tags[o];if(s)try{return s+decodeURIComponent(r)}catch(i){return n(String(i)),null}return o==="!"?t:(n(`Could not resolve tag: ${t}`),null)}tagString(t){for(let[n,o]of Object.entries(this.tags))if(t.startsWith(o))return n+mh(t.substring(o.length));return t[0]==="!"?t:`!<${t}>`}toString(t){let n=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],o=Object.entries(this.tags),r;if(t&&o.length>0&&be(t.contents)){let s={};Ot(t.contents,(i,a)=>{be(a)&&a.tag&&(s[a.tag]=!0)}),r=Object.keys(s)}else r=[];for(let[s,i]of o)s==="!!"&&i==="tag:yaml.org,2002:"||(!t||r.some(a=>a.startsWith(i)))&&n.push(`%TAG ${s} ${i}`);return n.join(`
`)}};Pt.defaultYaml={explicit:!1,version:"1.2"};Pt.defaultTags={"!!":"tag:yaml.org,2002:"};function es(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let n=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw new Error(n)}return!0}function Ji(e){let t=new Set;return Ot(e,{Value(n,o){o.anchor&&t.add(o.anchor)}}),t}function Qi(e,t){for(let n=1;;++n){let o=`${e}${n}`;if(!t.has(o))return o}}function ac(e,t){let n=[],o=new Map,r=null;return{onAnchor:s=>{n.push(s),r??(r=Ji(e));let i=Qi(t,r);return r.add(i),i},setAnchors:()=>{for(let s of n){let i=o.get(s);if(typeof i=="object"&&i.anchor&&(he(i.node)||ke(i.node)))i.node.anchor=i.anchor;else{let a=new Error("Failed to resolve repeated object (this should not happen)");throw a.source=s,a}}},sourceObjects:o}}function tn(e,t,n,o){if(o&&typeof o=="object")if(Array.isArray(o))for(let r=0,s=o.length;r<s;++r){let i=o[r],a=tn(e,o,String(r),i);a===void 0?delete o[r]:a!==i&&(o[r]=a)}else if(o instanceof Map)for(let r of Array.from(o.keys())){let s=o.get(r),i=tn(e,o,r,s);i===void 0?o.delete(r):i!==s&&o.set(r,i)}else if(o instanceof Set)for(let r of Array.from(o)){let s=tn(e,o,r,r);s===void 0?o.delete(r):s!==r&&(o.delete(r),o.add(s))}else for(let[r,s]of Object.entries(o)){let i=tn(e,o,r,s);i===void 0?delete o[r]:i!==s&&(o[r]=i)}return e.call(t,n,o)}function $e(e,t,n){if(Array.isArray(e))return e.map((o,r)=>$e(o,String(r),n));if(e&&typeof e.toJSON=="function"){if(!n||!Jr(e))return e.toJSON(t,n);let o={aliasCount:0,count:1,res:void 0};n.anchors.set(e,o),n.onCreate=s=>{o.res=s,delete n.onCreate};let r=e.toJSON(t,n);return n.onCreate&&n.onCreate(r),r}return typeof e=="bigint"&&!n?.keep?Number(e):e}var nn=class{constructor(t){Object.defineProperty(this,Ye,{value:t})}clone(){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(t.range=this.range.slice()),t}toJS(t,{mapAsMap:n,maxAliasCount:o,onAnchor:r,reviver:s}={}){if(!It(t))throw new TypeError("A document argument is required");let i={anchors:new Map,doc:t,keep:!0,mapAsMap:n===!0,mapKeyWarned:!1,maxAliasCount:typeof o=="number"?o:100},a=$e(this,"",i);if(typeof r=="function")for(let{count:l,res:c}of i.anchors.values())r(c,l);return typeof s=="function"?tn(s,{"":a},"",a):a}};var jt=class extends nn{constructor(t){super(Gr),this.source=t,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(t,n){if(n?.maxAliasCount===0)throw new ReferenceError("Alias resolution is disabled");let o;n?.aliasResolveCache?o=n.aliasResolveCache:(o=[],Ot(t,{Node:(s,i)=>{(mt(i)||Jr(i))&&o.push(i)}}),n&&(n.aliasResolveCache=o));let r;for(let s of o){if(s===this)break;s.anchor===this.source&&(r=s)}if(r&&n){let{anchors:s,doc:i,maxAliasCount:a}=n,l=s.get(r);if(l||($e(r,null,n),l=s.get(r)),l?.res===void 0){let c="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(c)}if(a>=0&&(l.count+=1,l.aliasCount===0&&(l.aliasCount=ts(i,r,s)),l.count*l.aliasCount>a)){let c="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(c)}}return r}toJSON(t,n){if(!n)return{source:this.source};let o=this.resolve(n.doc,n);if(!o){let r=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(r)}return n.anchors.get(o).res}toString(t,n,o){let r=`*${this.source}`;if(t){if(es(this.source),t.options.verifyAliasOrder&&!t.anchors.has(this.source)){let s=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(s)}if(t.implicitKey)return`${r} `}return r}};function ts(e,t,n){if(mt(t)){let o=t.resolve(e),r=n&&o&&n.get(o);return r?r.count*r.aliasCount:0}else if(ke(t)){let o=0;for(let r of t.items){let s=ts(e,r,n);s>o&&(o=s)}return o}else if(we(t)){let o=ts(e,t.key,n),r=ts(e,t.value,n);return Math.max(o,r)}return 1}var ns=e=>!e||typeof e!="function"&&typeof e!="object",J=class extends nn{constructor(t){super(tt),this.value=t}toJSON(t,n){return n?.keep?this.value:$e(this.value,t,n)}toString(){return String(this.value)}};J.BLOCK_FOLDED="BLOCK_FOLDED";J.BLOCK_LITERAL="BLOCK_LITERAL";J.PLAIN="PLAIN";J.QUOTE_DOUBLE="QUOTE_DOUBLE";J.QUOTE_SINGLE="QUOTE_SINGLE";var gh="tag:yaml.org,2002:";function wh(e,t,n){if(t){let o=n.filter(s=>s.tag===t),r=o.find(s=>!s.format)??o[0];if(!r)throw new Error(`Tag ${t} not found`);return r}return n.find(o=>o.identify?.(e)&&!o.format)}function Ut(e,t,n){if(It(e)&&(e=e.contents),be(e))return e;if(we(e)){let h=n.schema[ht].createNode?.(n.schema,null,n);return h.items.push(e),h}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<"u"&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:o,onAnchor:r,onTagObj:s,schema:i,sourceObjects:a}=n,l;if(o&&e&&typeof e=="object"){if(l=a.get(e),l)return l.anchor??(l.anchor=r(e)),new jt(l.anchor);l={anchor:null,node:null},a.set(e,l)}t?.startsWith("!!")&&(t=gh+t.slice(2));let c=wh(e,t,i.tags);if(!c){if(e&&typeof e.toJSON=="function"&&(e=e.toJSON()),!e||typeof e!="object"){let h=new J(e);return l&&(l.node=h),h}c=e instanceof Map?i[ht]:Symbol.iterator in Object(e)?i[qt]:i[ht]}s&&(s(c),delete n.onTagObj);let f=c?.createNode?c.createNode(n.schema,e,n):typeof c?.nodeClass?.from=="function"?c.nodeClass.from(n.schema,e,n):new J(e);return t?f.tag=t:c.default||(f.tag=c.tag),l&&(l.node=f),f}function Lo(e,t,n){let o=n;for(let r=t.length-1;r>=0;--r){let s=t[r];if(typeof s=="number"&&Number.isInteger(s)&&s>=0){let i=[];i[s]=o,o=i}else o=new Map([[s,o]])}return Ut(o,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:e,sourceObjects:new Map})}var Wn=e=>e==null||typeof e=="object"&&!!e[Symbol.iterator]().next().done,Yn=class extends nn{constructor(t,n){super(t),Object.defineProperty(this,"schema",{value:n,configurable:!0,enumerable:!1,writable:!0})}clone(t){let n=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return t&&(n.schema=t),n.items=n.items.map(o=>be(o)||we(o)?o.clone(t):o),this.range&&(n.range=this.range.slice()),n}addIn(t,n){if(Wn(t))this.add(n);else{let[o,...r]=t,s=this.get(o,!0);if(ke(s))s.addIn(r,n);else if(s===void 0&&this.schema)this.set(o,Lo(this.schema,r,n));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}deleteIn(t){let[n,...o]=t;if(o.length===0)return this.delete(n);let r=this.get(n,!0);if(ke(r))return r.deleteIn(o);throw new Error(`Expected YAML collection at ${n}. Remaining path: ${o}`)}getIn(t,n){let[o,...r]=t,s=this.get(o,!0);return r.length===0?!n&&he(s)?s.value:s:ke(s)?s.getIn(r,n):void 0}hasAllNullValues(t){return this.items.every(n=>{if(!we(n))return!1;let o=n.value;return o==null||t&&he(o)&&o.value==null&&!o.commentBefore&&!o.comment&&!o.tag})}hasIn(t){let[n,...o]=t;if(o.length===0)return this.has(n);let r=this.get(n,!0);return ke(r)?r.hasIn(o):!1}setIn(t,n){let[o,...r]=t;if(r.length===0)this.set(o,n);else{let s=this.get(o,!0);if(ke(s))s.setIn(r,n);else if(s===void 0&&this.schema)this.set(o,Lo(this.schema,r,n));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}};var lc=e=>e.replace(/^(?!$)(?: $)?/gm,"#");function at(e,t){return/^\n+$/.test(e)?e.substring(1):t?e.replace(/^(?! *$)/gm,t):e}var Rt=(e,t,n)=>e.endsWith(`
`)?at(n,t):n.includes(`
`)?`
`+at(n,t):(e.endsWith(" ")?"":" ")+n;var ea="flow",os="block",Ho="quoted";function zo(e,t,n="flow",{indentAtStart:o,lineWidth:r=80,minContentWidth:s=20,onFold:i,onOverflow:a}={}){if(!r||r<0)return e;r<s&&(s=0);let l=Math.max(1+s,1+r-t.length);if(e.length<=l)return e;let c=[],f={},h=r-t.length;typeof o=="number"&&(o>r-Math.max(2,s)?c.push(0):h=r-o);let d,g,b=!1,m=-1,y=-1,v=-1;n===os&&(m=cc(e,m,t.length),m!==-1&&(h=m+l));for(let w;w=e[m+=1];){if(n===Ho&&w==="\\"){switch(y=m,e[m+1]){case"x":m+=3;break;case"u":m+=5;break;case"U":m+=9;break;default:m+=1}v=m}if(w===`
`)n===os&&(m=cc(e,m,t.length)),h=m+t.length+l,d=void 0;else{if(w===" "&&g&&g!==" "&&g!==`
`&&g!=="	"){let x=e[m+1];x&&x!==" "&&x!==`
`&&x!=="	"&&(d=m)}if(m>=h)if(d)c.push(d),h=d+l,d=void 0;else if(n===Ho){for(;g===" "||g==="	";)g=w,w=e[m+=1],b=!0;let x=m>v+1?m-2:y-1;if(f[x])return e;c.push(x),f[x]=!0,h=x+l,d=void 0}else b=!0}g=w}if(b&&a&&a(),c.length===0)return e;i&&i();let k=e.slice(0,c[0]);for(let w=0;w<c.length;++w){let x=c[w],E=c[w+1]||e.length;x===0?k=`
${t}${e.slice(0,E)}`:(n===Ho&&f[x]&&(k+=`${e[x]}\\`),k+=`
${t}${e.slice(x+1,E)}`)}return k}function cc(e,t,n){let o=t,r=t+1,s=e[r];for(;s===" "||s==="	";)if(t<r+n)s=e[++t];else{do s=e[++t];while(s&&s!==`
`);o=t,r=t+1,s=e[r]}return o}var ss=(e,t)=>({indentAtStart:t?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),is=e=>/^(%|---|\.\.\.)/m.test(e);function yh(e,t,n){if(!t||t<0)return!1;let o=t-n,r=e.length;if(r<=o)return!1;for(let s=0,i=0;s<r;++s)if(e[s]===`
`){if(s-i>o)return!0;if(i=s+1,r-i<=o)return!1}return!0}function Bo(e,t){let n=JSON.stringify(e);if(t.options.doubleQuotedAsJSON)return n;let{implicitKey:o}=t,r=t.options.doubleQuotedMinMultiLineLength,s=t.indent||(is(e)?"  ":""),i="",a=0;for(let l=0,c=n[l];c;c=n[++l])if(c===" "&&n[l+1]==="\\"&&n[l+2]==="n"&&(i+=n.slice(a,l)+"\\ ",l+=1,a=l,c="\\"),c==="\\")switch(n[l+1]){case"u":{i+=n.slice(a,l);let f=n.substr(l+2,4);switch(f){case"0000":i+="\\0";break;case"0007":i+="\\a";break;case"000b":i+="\\v";break;case"001b":i+="\\e";break;case"0085":i+="\\N";break;case"00a0":i+="\\_";break;case"2028":i+="\\L";break;case"2029":i+="\\P";break;default:f.substr(0,2)==="00"?i+="\\x"+f.substr(2):i+=n.substr(l,6)}l+=5,a=l+1}break;case"n":if(o||n[l+2]==='"'||n.length<r)l+=1;else{for(i+=n.slice(a,l)+`

`;n[l+2]==="\\"&&n[l+3]==="n"&&n[l+4]!=='"';)i+=`
`,l+=2;i+=s,n[l+2]===" "&&(i+="\\"),l+=1,a=l+1}break;default:l+=1}return i=a?i+n.slice(a):n,o?i:zo(i,s,Ho,ss(t,!1))}function ta(e,t){if(t.options.singleQuote===!1||t.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return Bo(e,t);let n=t.indent||(is(e)?"  ":""),o="'"+e.replace(/'/g,"''").replace(/\n+/g,`$&
${n}`)+"'";return t.implicitKey?o:zo(o,n,ea,ss(t,!1))}function Xn(e,t){let{singleQuote:n}=t.options,o;if(n===!1)o=Bo;else{let r=e.includes('"'),s=e.includes("'");r&&!s?o=ta:s&&!r?o=Bo:o=n?ta:Bo}return o(e,t)}var na;try{na=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{na=/\n+(?!\n|$)/g}function rs({comment:e,type:t,value:n},o,r,s){let{blockQuote:i,commentString:a,lineWidth:l}=o.options;if(!i||/\n[\t ]+$/.test(n))return Xn(n,o);let c=o.indent||(o.forceBlockIndent||is(n)?"  ":""),f=i==="literal"?!0:i==="folded"||t===J.BLOCK_FOLDED?!1:t===J.BLOCK_LITERAL?!0:!yh(n,l,c.length);if(!n)return f?`|
`:`>
`;let h,d;for(d=n.length;d>0;--d){let E=n[d-1];if(E!==`
`&&E!=="	"&&E!==" ")break}let g=n.substring(d),b=g.indexOf(`
`);b===-1?h="-":n===g||b!==g.length-1?(h="+",s&&s()):h="",g&&(n=n.slice(0,-g.length),g[g.length-1]===`
`&&(g=g.slice(0,-1)),g=g.replace(na,`$&${c}`));let m=!1,y,v=-1;for(y=0;y<n.length;++y){let E=n[y];if(E===" ")m=!0;else if(E===`
`)v=y;else break}let k=n.substring(0,v<y?v+1:y);k&&(n=n.substring(k.length),k=k.replace(/\n+/g,`$&${c}`));let x=(m?c?"2":"1":"")+h;if(e&&(x+=" "+a(e.replace(/ ?[\r\n]+/g," ")),r&&r()),!f){let E=n.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${c}`),_=!1,M=ss(o,!0);i!=="folded"&&t!==J.BLOCK_FOLDED&&(M.onOverflow=()=>{_=!0});let C=zo(`${k}${E}${g}`,c,os,M);if(!_)return`>${x}
${c}${C}`}return n=n.replace(/\n+/g,`$&${c}`),`|${x}
${c}${k}${n}${g}`}function bh(e,t,n,o){let{type:r,value:s}=e,{actualString:i,implicitKey:a,indent:l,indentStep:c,inFlow:f}=t;if(a&&s.includes(`
`)||f&&/[[\]{},]/.test(s))return Xn(s,t);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(s))return a||f||!s.includes(`
`)?Xn(s,t):rs(e,t,n,o);if(!a&&!f&&r!==J.PLAIN&&s.includes(`
`))return rs(e,t,n,o);if(is(s)){if(l==="")return t.forceBlockIndent=!0,rs(e,t,n,o);if(a&&l===c)return Xn(s,t)}let h=s.replace(/\n+/g,`$&
${l}`);if(i){let d=m=>m.default&&m.tag!=="tag:yaml.org,2002:str"&&m.test?.test(h),{compat:g,tags:b}=t.doc.schema;if(b.some(d)||g?.some(d))return Xn(s,t)}return a?h:zo(h,l,ea,ss(t,!1))}function Sn(e,t,n,o){let{implicitKey:r,inFlow:s}=t,i=typeof e.value=="string"?e:Object.assign({},e,{value:String(e.value)}),{type:a}=e;a!==J.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(i.value)&&(a=J.QUOTE_DOUBLE);let l=f=>{switch(f){case J.BLOCK_FOLDED:case J.BLOCK_LITERAL:return r||s?Xn(i.value,t):rs(i,t,n,o);case J.QUOTE_DOUBLE:return Bo(i.value,t);case J.QUOTE_SINGLE:return ta(i.value,t);case J.PLAIN:return bh(i,t,n,o);default:return null}},c=l(a);if(c===null){let{defaultKeyType:f,defaultStringType:h}=t.options,d=r&&f||h;if(c=l(d),c===null)throw new Error(`Unsupported default string type ${d}`)}return c}function as(e,t){let n=Object.assign({blockQuote:!0,commentString:lc,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},e.schema.toStringOptions,t),o;switch(n.collectionStyle){case"block":o=!1;break;case"flow":o=!0;break;default:o=null}return{anchors:new Set,doc:e,flowCollectionPadding:n.flowCollectionPadding?" ":"",indent:"",indentStep:typeof n.indent=="number"?" ".repeat(n.indent):"  ",inFlow:o,options:n}}function vh(e,t){if(t.tag){let r=e.filter(s=>s.tag===t.tag);if(r.length>0)return r.find(s=>s.format===t.format)??r[0]}let n,o;if(he(t)){o=t.value;let r=e.filter(s=>s.identify?.(o));if(r.length>1){let s=r.filter(i=>i.test);s.length>0&&(r=s)}n=r.find(s=>s.format===t.format)??r.find(s=>!s.format)}else o=t,n=e.find(r=>r.nodeClass&&o instanceof r.nodeClass);if(!n){let r=o?.constructor?.name??(o===null?"null":typeof o);throw new Error(`Tag not resolved for ${r} value`)}return n}function xh(e,t,{anchors:n,doc:o}){if(!o.directives)return"";let r=[],s=(he(e)||ke(e))&&e.anchor;s&&es(s)&&(n.add(s),r.push(`&${s}`));let i=e.tag??(t.default?null:t.tag);return i&&r.push(o.directives.tagString(i)),r.join(" ")}function Yt(e,t,n,o){if(we(e))return e.toString(t,n,o);if(mt(e)){if(t.doc.directives)return e.toString(t);if(t.resolvedAliases?.has(e))throw new TypeError("Cannot stringify circular structure without alias nodes");t.resolvedAliases?t.resolvedAliases.add(e):t.resolvedAliases=new Set([e]),e=e.resolve(t.doc)}let r,s=be(e)?e:t.doc.createNode(e,{onTagObj:l=>r=l});r??(r=vh(t.doc.schema.tags,s));let i=xh(s,r,t);i.length>0&&(t.indentAtStart=(t.indentAtStart??0)+i.length+1);let a=typeof r.stringify=="function"?r.stringify(s,t,n,o):he(s)?Sn(s,t,n,o):s.toString(t,n,o);return i?he(s)||a[0]==="{"||a[0]==="["?`${i} ${a}`:`${i}
${t.indent}${a}`:a}function uc({key:e,value:t},n,o,r){let{allNullValues:s,doc:i,indent:a,indentStep:l,options:{commentString:c,indentSeq:f,simpleKeys:h}}=n,d=be(e)&&e.comment||null;if(h){if(d)throw new Error("With simple keys, key nodes cannot have comments");if(ke(e)||!be(e)&&typeof e=="object"){let M="With simple keys, collection cannot be used as a key value";throw new Error(M)}}let g=!h&&(!e||d&&t==null&&!n.inFlow||ke(e)||(he(e)?e.type===J.BLOCK_FOLDED||e.type===J.BLOCK_LITERAL:typeof e=="object"));n=Object.assign({},n,{allNullValues:!1,implicitKey:!g&&(h||!s),indent:a+l});let b=!1,m=!1,y=Yt(e,n,()=>b=!0,()=>m=!0);if(!g&&!n.inFlow&&y.length>1024){if(h)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");g=!0}if(n.inFlow){if(s||t==null)return b&&o&&o(),y===""?"?":g?`? ${y}`:y}else if(s&&!h||t==null&&g)return y=`? ${y}`,d&&!b?y+=Rt(y,n.indent,c(d)):m&&r&&r(),y;b&&(d=null),g?(d&&(y+=Rt(y,n.indent,c(d))),y=`? ${y}
${a}:`):(y=`${y}:`,d&&(y+=Rt(y,n.indent,c(d))));let v,k,w;be(t)?(v=!!t.spaceBefore,k=t.commentBefore,w=t.comment):(v=!1,k=null,w=null,t&&typeof t=="object"&&(t=i.createNode(t))),n.implicitKey=!1,!g&&!d&&he(t)&&(n.indentAtStart=y.length+1),m=!1,!f&&l.length>=2&&!n.inFlow&&!g&&wt(t)&&!t.flow&&!t.tag&&!t.anchor&&(n.indent=n.indent.substring(2));let x=!1,E=Yt(t,n,()=>x=!0,()=>m=!0),_=" ";if(d||v||k){if(_=v?`
`:"",k){let M=c(k);_+=`
${at(M,n.indent)}`}E===""&&!n.inFlow?_===`
`&&w&&(_=`

`):_+=`
${n.indent}`}else if(!g&&ke(t)){let M=E[0],C=E.indexOf(`
`),T=C!==-1,U=n.inFlow??t.flow??t.items.length===0;if(T||!U){let z=!1;if(T&&(M==="&"||M==="!")){let V=E.indexOf(" ");M==="&"&&V!==-1&&V<C&&E[V+1]==="!"&&(V=E.indexOf(" ",V+1)),(V===-1||C<V)&&(z=!0)}z||(_=`
${n.indent}`)}}else(E===""||E[0]===`
`)&&(_="");return y+=_+E,n.inFlow?x&&o&&o():w&&!x?y+=Rt(y,n.indent,c(w)):m&&r&&r(),y}function ls(e,t){(e==="debug"||e==="warn")&&console.warn(t)}var cs="<<",yt={identify:e=>e===cs||typeof e=="symbol"&&e.description===cs,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new J(Symbol(cs)),{addToJSMap:ra}),stringify:()=>cs},dc=(e,t)=>(yt.identify(t)||he(t)&&(!t.type||t.type===J.PLAIN)&&yt.identify(t.value))&&e?.doc.schema.tags.some(n=>n.tag===yt.tag&&n.default);function ra(e,t,n){let o=fc(e,n);if(wt(o))for(let r of o.items)oa(e,t,r);else if(Array.isArray(o))for(let r of o)oa(e,t,r);else oa(e,t,o)}function oa(e,t,n){let o=fc(e,n);if(!gt(o))throw new Error("Merge sources must be maps or map aliases");let r=o.toJSON(null,e,Map);for(let[s,i]of r)t instanceof Map?t.has(s)||t.set(s,i):t instanceof Set?t.add(s):Object.prototype.hasOwnProperty.call(t,s)||Object.defineProperty(t,s,{value:i,writable:!0,enumerable:!0,configurable:!0});return t}function fc(e,t){return e&&mt(t)?t.resolve(e.doc,e):t}function us(e,t,{key:n,value:o}){if(be(n)&&n.addToJSMap)n.addToJSMap(e,t,o);else if(dc(e,n))ra(e,t,o);else{let r=$e(n,"",e);if(t instanceof Map)t.set(r,$e(o,r,e));else if(t instanceof Set)t.add(r);else{let s=kh(n,r,e),i=$e(o,s,e);s in t?Object.defineProperty(t,s,{value:i,writable:!0,enumerable:!0,configurable:!0}):t[s]=i}}return t}function kh(e,t,n){if(t===null)return"";if(typeof t!="object")return String(t);if(be(e)&&n?.doc){let o=as(n.doc,{});o.anchors=new Set;for(let s of n.anchors.keys())o.anchors.add(s.anchor);o.inFlow=!0,o.inStringifyKey=!0;let r=e.toString(o);if(!n.mapKeyWarned){let s=JSON.stringify(r);s.length>40&&(s=s.substring(0,36)+'..."'),ls(n.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${s}. Set mapAsMap: true to use object keys.`),n.mapKeyWarned=!0}return r}return JSON.stringify(t)}function Gn(e,t,n){let o=Ut(e,void 0,n),r=Ut(t,void 0,n);return new Ae(o,r)}var Ae=class e{constructor(t,n=null){Object.defineProperty(this,Ye,{value:Zi}),this.key=t,this.value=n}clone(t){let{key:n,value:o}=this;return be(n)&&(n=n.clone(t)),be(o)&&(o=o.clone(t)),new e(n,o)}toJSON(t,n){let o=n?.mapAsMap?new Map:{};return us(n,o,this)}toString(t,n,o){return t?.doc?uc(this,t,n,o):JSON.stringify(this)}};function fs(e,t,n){return(t.inFlow??e.flow?Nh:Sh)(e,t,n)}function Sh({comment:e,items:t},n,{blockItemPrefix:o,flowChars:r,itemIndent:s,onChompKeep:i,onComment:a}){let{indent:l,options:{commentString:c}}=n,f=Object.assign({},n,{indent:s,type:null}),h=!1,d=[];for(let b=0;b<t.length;++b){let m=t[b],y=null;if(be(m))!h&&m.spaceBefore&&d.push(""),ds(n,d,m.commentBefore,h),m.comment&&(y=m.comment);else if(we(m)){let k=be(m.key)?m.key:null;k&&(!h&&k.spaceBefore&&d.push(""),ds(n,d,k.commentBefore,h))}h=!1;let v=Yt(m,f,()=>y=null,()=>h=!0);y&&(v+=Rt(v,s,c(y))),h&&y&&(h=!1),d.push(o+v)}let g;if(d.length===0)g=r.start+r.end;else{g=d[0];for(let b=1;b<d.length;++b){let m=d[b];g+=m?`
${l}${m}`:`
`}}return e?(g+=`
`+at(c(e),l),a&&a()):h&&i&&i(),g}function Nh({items:e},t,{flowChars:n,itemIndent:o}){let{indent:r,indentStep:s,flowCollectionPadding:i,options:{commentString:a}}=t;o+=s;let l=Object.assign({},t,{indent:o,inFlow:!0,type:null}),c=!1,f=0,h=[];for(let b=0;b<e.length;++b){let m=e[b],y=null;if(be(m))m.spaceBefore&&h.push(""),ds(t,h,m.commentBefore,!1),m.comment&&(y=m.comment);else if(we(m)){let k=be(m.key)?m.key:null;k&&(k.spaceBefore&&h.push(""),ds(t,h,k.commentBefore,!1),k.comment&&(c=!0));let w=be(m.value)?m.value:null;w?(w.comment&&(y=w.comment),w.commentBefore&&(c=!0)):m.value==null&&k?.comment&&(y=k.comment)}y&&(c=!0);let v=Yt(m,l,()=>y=null);c||(c=h.length>f||v.includes(`
`)),b<e.length-1?v+=",":t.options.trailingComma&&(t.options.lineWidth>0&&(c||(c=h.reduce((k,w)=>k+w.length+2,2)+(v.length+2)>t.options.lineWidth)),c&&(v+=",")),y&&(v+=Rt(v,o,a(y))),h.push(v),f=h.length}let{start:d,end:g}=n;if(h.length===0)return d+g;if(!c){let b=h.reduce((m,y)=>m+y.length+2,2);c=t.options.lineWidth>0&&b>t.options.lineWidth}if(c){let b=d;for(let m of h)b+=m?`
${s}${r}${m}`:`
`;return`${b}
${r}${g}`}else return`${d}${i}${h.join(" ")}${i}${g}`}function ds({indent:e,options:{commentString:t}},n,o,r){if(o&&r&&(o=o.replace(/^\n+/,"")),o){let s=at(t(o),e);n.push(s.trimStart())}}function on(e,t){let n=he(t)?t.value:t;for(let o of e)if(we(o)&&(o.key===t||o.key===n||he(o.key)&&o.key.value===n))return o}var Oe=class extends Yn{static get tagName(){return"tag:yaml.org,2002:map"}constructor(t){super(ht,t),this.items=[]}static from(t,n,o){let{keepUndefined:r,replacer:s}=o,i=new this(t),a=(l,c)=>{if(typeof s=="function")c=s.call(n,l,c);else if(Array.isArray(s)&&!s.includes(l))return;(c!==void 0||r)&&i.items.push(Gn(l,c,o))};if(n instanceof Map)for(let[l,c]of n)a(l,c);else if(n&&typeof n=="object")for(let l of Object.keys(n))a(l,n[l]);return typeof t.sortMapEntries=="function"&&i.items.sort(t.sortMapEntries),i}add(t,n){let o;we(t)?o=t:!t||typeof t!="object"||!("key"in t)?o=new Ae(t,t?.value):o=new Ae(t.key,t.value);let r=on(this.items,o.key),s=this.schema?.sortMapEntries;if(r){if(!n)throw new Error(`Key ${o.key} already set`);he(r.value)&&ns(o.value)?r.value.value=o.value:r.value=o.value}else if(s){let i=this.items.findIndex(a=>s(o,a)<0);i===-1?this.items.push(o):this.items.splice(i,0,o)}else this.items.push(o)}delete(t){let n=on(this.items,t);return n?this.items.splice(this.items.indexOf(n),1).length>0:!1}get(t,n){let r=on(this.items,t)?.value;return(!n&&he(r)?r.value:r)??void 0}has(t){return!!on(this.items,t)}set(t,n){this.add(new Ae(t,n),!0)}toJSON(t,n,o){let r=o?new o:n?.mapAsMap?new Map:{};n?.onCreate&&n.onCreate(r);for(let s of this.items)us(n,r,s);return r}toString(t,n,o){if(!t)return JSON.stringify(this);for(let r of this.items)if(!we(r))throw new Error(`Map items must all be pairs; found ${JSON.stringify(r)} instead`);return!t.allNullValues&&this.hasAllNullValues(!1)&&(t=Object.assign({},t,{allNullValues:!0})),fs(this,t,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:t.indent||"",onChompKeep:o,onComment:n})}};var bt={collection:"map",default:!0,nodeClass:Oe,tag:"tag:yaml.org,2002:map",resolve(e,t){return gt(e)||t("Expected a mapping for this tag"),e},createNode:(e,t,n)=>Oe.from(e,t,n)};var Ke=class extends Yn{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(t){super(qt,t),this.items=[]}add(t){this.items.push(t)}delete(t){let n=ps(t);return typeof n!="number"?!1:this.items.splice(n,1).length>0}get(t,n){let o=ps(t);if(typeof o!="number")return;let r=this.items[o];return!n&&he(r)?r.value:r}has(t){let n=ps(t);return typeof n=="number"&&n<this.items.length}set(t,n){let o=ps(t);if(typeof o!="number")throw new Error(`Expected a valid index, not ${t}.`);let r=this.items[o];he(r)&&ns(n)?r.value=n:this.items[o]=n}toJSON(t,n){let o=[];n?.onCreate&&n.onCreate(o);let r=0;for(let s of this.items)o.push($e(s,String(r++),n));return o}toString(t,n,o){return t?fs(this,t,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(t.indent||"")+"  ",onChompKeep:o,onComment:n}):JSON.stringify(this)}static from(t,n,o){let{replacer:r}=o,s=new this(t);if(n&&Symbol.iterator in Object(n)){let i=0;for(let a of n){if(typeof r=="function"){let l=n instanceof Set?a:String(i++);a=r.call(n,l,a)}s.items.push(Ut(a,void 0,o))}}return s}};function ps(e){let t=he(e)?e.value:e;return t&&typeof t=="string"&&(t=Number(t)),typeof t=="number"&&Number.isInteger(t)&&t>=0?t:null}var vt={collection:"seq",default:!0,nodeClass:Ke,tag:"tag:yaml.org,2002:seq",resolve(e,t){return wt(e)||t("Expected a sequence for this tag"),e},createNode:(e,t,n)=>Ke.from(e,t,n)};var rn={identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify(e,t,n,o){return t=Object.assign({actualString:!0},t),Sn(e,t,n,o)}};var Nn={identify:e=>e==null,createNode:()=>new J(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new J(null),stringify:({source:e},t)=>typeof e=="string"&&Nn.test.test(e)?e:t.options.nullStr};var Vo={identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new J(e[0]==="t"||e[0]==="T"),stringify({source:e,value:t},n){if(e&&Vo.test.test(e)){let o=e[0]==="t"||e[0]==="T";if(t===o)return e}return t?n.options.trueStr:n.options.falseStr}};function qe({format:e,minFractionDigits:t,tag:n,value:o}){if(typeof o=="bigint")return String(o);let r=typeof o=="number"?o:Number(o);if(!isFinite(r))return isNaN(r)?".nan":r<0?"-.inf":".inf";let s=Object.is(o,-0)?"-0":JSON.stringify(o);if(!e&&t&&(!n||n==="tag:yaml.org,2002:float")&&/^-?\d/.test(s)&&!s.includes("e")){let i=s.indexOf(".");i<0&&(i=s.length,s+=".");let a=t-(s.length-i-1);for(;a-- >0;)s+="0"}return s}var hs={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:qe},ms={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():qe(e)}},gs={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let t=new J(parseFloat(e)),n=e.indexOf(".");return n!==-1&&e[e.length-1]==="0"&&(t.minFractionDigits=e.length-n-1),t},stringify:qe};var ws=e=>typeof e=="bigint"||Number.isInteger(e),sa=(e,t,n,{intAsBigInt:o})=>o?BigInt(e):parseInt(e.substring(t),n);function pc(e,t,n){let{value:o}=e;return ws(o)&&o>=0?n+o.toString(t):qe(e)}var ys={identify:e=>ws(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(e,t,n)=>sa(e,2,8,n),stringify:e=>pc(e,8,"0o")},bs={identify:ws,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(e,t,n)=>sa(e,0,10,n),stringify:qe},vs={identify:e=>ws(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(e,t,n)=>sa(e,2,16,n),stringify:e=>pc(e,16,"0x")};var hc=[bt,vt,rn,Nn,Vo,ys,bs,vs,hs,ms,gs];function mc(e){return typeof e=="bigint"||Number.isInteger(e)}var xs=({value:e})=>JSON.stringify(e),_h=[{identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify:xs},{identify:e=>e==null,createNode:()=>new J(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:xs},{identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:e=>e==="true",stringify:xs},{identify:mc,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,t,{intAsBigInt:n})=>n?BigInt(e):parseInt(e,10),stringify:({value:e})=>mc(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:xs}],Eh={default:!0,tag:"",test:/^/,resolve(e,t){return t(`Unresolved plain scalar ${JSON.stringify(e)}`),e}},gc=[bt,vt].concat(_h,Eh);var Fo={identify:e=>e instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(e,t){if(typeof atob=="function"){let n=atob(e.replace(/[\n\r]/g,"")),o=new Uint8Array(n.length);for(let r=0;r<n.length;++r)o[r]=n.charCodeAt(r);return o}else return t("This environment does not support reading binary tags; either Buffer or atob is required"),e},stringify({comment:e,type:t,value:n},o,r,s){if(!n)return"";let i=n,a;if(typeof btoa=="function"){let l="";for(let c=0;c<i.length;++c)l+=String.fromCharCode(i[c]);a=btoa(l)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(t??(t=J.BLOCK_LITERAL),t!==J.QUOTE_DOUBLE){let l=Math.max(o.options.lineWidth-o.indent.length,o.options.minContentWidth),c=Math.ceil(a.length/l),f=new Array(c);for(let h=0,d=0;h<c;++h,d+=l)f[h]=a.substr(d,l);a=f.join(t===J.BLOCK_LITERAL?`
`:" ")}return Sn({comment:e,type:t,value:a},o,r,s)}};function ia(e,t){if(wt(e))for(let n=0;n<e.items.length;++n){let o=e.items[n];if(!we(o)){if(gt(o)){o.items.length>1&&t("Each pair must have its own sequence indicator");let r=o.items[0]||new Ae(new J(null));if(o.commentBefore&&(r.key.commentBefore=r.key.commentBefore?`${o.commentBefore}
${r.key.commentBefore}`:o.commentBefore),o.comment){let s=r.value??r.key;s.comment=s.comment?`${o.comment}
${s.comment}`:o.comment}o=r}e.items[n]=we(o)?o:new Ae(o)}}else t("Expected a sequence for this tag");return e}function aa(e,t,n){let{replacer:o}=n,r=new Ke(e);r.tag="tag:yaml.org,2002:pairs";let s=0;if(t&&Symbol.iterator in Object(t))for(let i of t){typeof o=="function"&&(i=o.call(t,String(s++),i));let a,l;if(Array.isArray(i))if(i.length===2)a=i[0],l=i[1];else throw new TypeError(`Expected [key, value] tuple: ${i}`);else if(i&&i instanceof Object){let c=Object.keys(i);if(c.length===1)a=c[0],l=i[a];else throw new TypeError(`Expected tuple with one key, not ${c.length} keys`)}else a=i;r.items.push(Gn(a,l,n))}return r}var Ko={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:ia,createNode:aa};var Zn=class e extends Ke{constructor(){super(),this.add=Oe.prototype.add.bind(this),this.delete=Oe.prototype.delete.bind(this),this.get=Oe.prototype.get.bind(this),this.has=Oe.prototype.has.bind(this),this.set=Oe.prototype.set.bind(this),this.tag=e.tag}toJSON(t,n){if(!n)return super.toJSON(t);let o=new Map;n?.onCreate&&n.onCreate(o);for(let r of this.items){let s,i;if(we(r)?(s=$e(r.key,"",n),i=$e(r.value,s,n)):s=$e(r,"",n),o.has(s))throw new Error("Ordered maps must not include duplicate keys");o.set(s,i)}return o}static from(t,n,o){let r=aa(t,n,o),s=new this;return s.items=r.items,s}};Zn.tag="tag:yaml.org,2002:omap";var qo={collection:"seq",identify:e=>e instanceof Map,nodeClass:Zn,default:!1,tag:"tag:yaml.org,2002:omap",resolve(e,t){let n=ia(e,t),o=[];for(let{key:r}of n.items)he(r)&&(o.includes(r.value)?t(`Ordered maps must not include duplicate keys: ${r.value}`):o.push(r.value));return Object.assign(new Zn,n)},createNode:(e,t,n)=>Zn.from(e,t,n)};function wc({value:e,source:t},n){return t&&(e?la:ca).test.test(t)?t:e?n.options.trueStr:n.options.falseStr}var la={identify:e=>e===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new J(!0),stringify:wc},ca={identify:e=>e===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new J(!1),stringify:wc};var yc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:qe},bc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,"")),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():qe(e)}},vc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let t=new J(parseFloat(e.replace(/_/g,""))),n=e.indexOf(".");if(n!==-1){let o=e.substring(n+1).replace(/_/g,"");o[o.length-1]==="0"&&(t.minFractionDigits=o.length)}return t},stringify:qe};var jo=e=>typeof e=="bigint"||Number.isInteger(e);function ks(e,t,n,{intAsBigInt:o}){let r=e[0];if((r==="-"||r==="+")&&(t+=1),e=e.substring(t).replace(/_/g,""),o){switch(n){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`;break}let i=BigInt(e);return r==="-"?BigInt(-1)*i:i}let s=parseInt(e,n);return r==="-"?-1*s:s}function ua(e,t,n){let{value:o}=e;if(jo(o)){let r=o.toString(t);return o<0?"-"+n+r.substr(1):n+r}return qe(e)}var xc={identify:jo,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(e,t,n)=>ks(e,2,2,n),stringify:e=>ua(e,2,"0b")},kc={identify:jo,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(e,t,n)=>ks(e,1,8,n),stringify:e=>ua(e,8,"0")},Sc={identify:jo,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,t,n)=>ks(e,0,10,n),stringify:qe},Nc={identify:jo,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,t,n)=>ks(e,2,16,n),stringify:e=>ua(e,16,"0x")};var Jn=class e extends Oe{constructor(t){super(t),this.tag=e.tag}add(t){let n;we(t)?n=t:t&&typeof t=="object"&&"key"in t&&"value"in t&&t.value===null?n=new Ae(t.key,null):n=new Ae(t,null),on(this.items,n.key)||this.items.push(n)}get(t,n){let o=on(this.items,t);return!n&&we(o)?he(o.key)?o.key.value:o.key:o}set(t,n){if(typeof n!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`);let o=on(this.items,t);o&&!n?this.items.splice(this.items.indexOf(o),1):!o&&n&&this.items.push(new Ae(t))}toJSON(t,n){return super.toJSON(t,n,Set)}toString(t,n,o){if(!t)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},t,{allNullValues:!0}),n,o);throw new Error("Set items must all have null values")}static from(t,n,o){let{replacer:r}=o,s=new this(t);if(n&&Symbol.iterator in Object(n))for(let i of n)typeof r=="function"&&(i=r.call(n,i,i)),s.items.push(Gn(i,null,o));return s}};Jn.tag="tag:yaml.org,2002:set";var Uo={collection:"map",identify:e=>e instanceof Set,nodeClass:Jn,default:!1,tag:"tag:yaml.org,2002:set",createNode:(e,t,n)=>Jn.from(e,t,n),resolve(e,t){if(gt(e)){if(e.hasAllNullValues(!0))return Object.assign(new Jn,e);t("Set items must all have null values")}else t("Expected a mapping for this tag");return e}};function da(e,t){let n=e[0],o=n==="-"||n==="+"?e.substring(1):e,r=i=>t?BigInt(i):Number(i),s=o.replace(/_/g,"").split(":").reduce((i,a)=>i*r(60)+r(a),r(0));return n==="-"?r(-1)*s:s}function _c(e){let{value:t}=e,n=i=>i;if(typeof t=="bigint")n=i=>BigInt(i);else if(isNaN(t)||!isFinite(t))return qe(e);let o="";t<0&&(o="-",t*=n(-1));let r=n(60),s=[t%r];return t<60?s.unshift(0):(t=(t-s[0])/r,s.unshift(t%r),t>=60&&(t=(t-s[0])/r,s.unshift(t))),o+s.map(i=>String(i).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}var Ss={identify:e=>typeof e=="bigint"||Number.isInteger(e),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,t,{intAsBigInt:n})=>da(e,n),stringify:_c},Ns={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>da(e,!1),stringify:_c},Qn={identify:e=>e instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(e){let t=e.match(Qn.test);if(!t)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");let[,n,o,r,s,i,a]=t.map(Number),l=t[7]?Number((t[7]+"00").substr(1,3)):0,c=Date.UTC(n,o-1,r,s||0,i||0,a||0,l),f=t[8];if(f&&f!=="Z"){let h=da(f,!1);Math.abs(h)<30&&(h*=60),c-=6e4*h}return new Date(c)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,"")??""};var fa=[bt,vt,rn,Nn,la,ca,xc,kc,Sc,Nc,yc,bc,vc,Fo,yt,qo,Ko,Uo,Ss,Ns,Qn];var Ec=new Map([["core",hc],["failsafe",[bt,vt,rn]],["json",gc],["yaml11",fa],["yaml-1.1",fa]]),Cc={binary:Fo,bool:Vo,float:gs,floatExp:ms,floatNaN:hs,floatTime:Ns,int:bs,intHex:vs,intOct:ys,intTime:Ss,map:bt,merge:yt,null:Nn,omap:qo,pairs:Ko,seq:vt,set:Uo,timestamp:Qn},Mc={"tag:yaml.org,2002:binary":Fo,"tag:yaml.org,2002:merge":yt,"tag:yaml.org,2002:omap":qo,"tag:yaml.org,2002:pairs":Ko,"tag:yaml.org,2002:set":Uo,"tag:yaml.org,2002:timestamp":Qn};function _s(e,t,n){let o=Ec.get(t);if(o&&!e)return n&&!o.includes(yt)?o.concat(yt):o.slice();let r=o;if(!r)if(Array.isArray(e))r=[];else{let s=Array.from(Ec.keys()).filter(i=>i!=="yaml11").map(i=>JSON.stringify(i)).join(", ");throw new Error(`Unknown schema "${t}"; use one of ${s} or define customTags array`)}if(Array.isArray(e))for(let s of e)r=r.concat(s);else typeof e=="function"&&(r=e(r.slice()));return n&&(r=r.concat(yt)),r.reduce((s,i)=>{let a=typeof i=="string"?Cc[i]:i;if(!a){let l=JSON.stringify(i),c=Object.keys(Cc).map(f=>JSON.stringify(f)).join(", ");throw new Error(`Unknown custom tag ${l}; use one of ${c}`)}return s.includes(a)||s.push(a),s},[])}var Ch=(e,t)=>e.key<t.key?-1:e.key>t.key?1:0,Yo=class e{constructor({compat:t,customTags:n,merge:o,resolveKnownTags:r,schema:s,sortMapEntries:i,toStringDefaults:a}){this.compat=Array.isArray(t)?_s(t,"compat"):t?_s(null,t):null,this.name=typeof s=="string"&&s||"core",this.knownTags=r?Mc:{},this.tags=_s(n,this.name,o),this.toStringOptions=a??null,Object.defineProperty(this,ht,{value:bt}),Object.defineProperty(this,tt,{value:rn}),Object.defineProperty(this,qt,{value:vt}),this.sortMapEntries=typeof i=="function"?i:i===!0?Ch:null}clone(){let t=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return t.tags=this.tags.slice(),t}};function Ac(e,t){let n=[],o=t.directives===!0;if(t.directives!==!1&&e.directives){let l=e.directives.toString(e);l?(n.push(l),o=!0):e.directives.docStart&&(o=!0)}o&&n.push("---");let r=as(e,t),{commentString:s}=r.options;if(e.commentBefore){n.length!==1&&n.unshift("");let l=s(e.commentBefore);n.unshift(at(l,""))}let i=!1,a=null;if(e.contents){if(be(e.contents)){if(e.contents.spaceBefore&&o&&n.push(""),e.contents.commentBefore){let f=s(e.contents.commentBefore);n.push(at(f,""))}r.forceBlockIndent=!!e.comment,a=e.contents.comment}let l=a?void 0:()=>i=!0,c=Yt(e.contents,r,()=>a=null,l);a&&(c+=Rt(c,"",s(a))),(c[0]==="|"||c[0]===">")&&n[n.length-1]==="---"?n[n.length-1]=`--- ${c}`:n.push(c)}else n.push(Yt(e.contents,r));if(e.directives?.docEnd)if(e.comment){let l=s(e.comment);l.includes(`
`)?(n.push("..."),n.push(at(l,""))):n.push(`... ${l}`)}else n.push("...");else{let l=e.comment;l&&i&&(l=l.replace(/^\n+/,"")),l&&((!i||a)&&n[n.length-1]!==""&&n.push(""),n.push(at(s(l),"")))}return n.join(`
`)+`
`}var sn=class e{constructor(t,n,o){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,Ye,{value:Zr});let r=null;typeof n=="function"||Array.isArray(n)?r=n:o===void 0&&n&&(o=n,n=void 0);let s=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},o);this.options=s;let{version:i}=s;o?._directives?(this.directives=o._directives.atDocument(),this.directives.yaml.explicit&&(i=this.directives.yaml.version)):this.directives=new Pt({version:i}),this.setSchema(i,o),this.contents=t===void 0?null:this.createNode(t,r,o)}clone(){let t=Object.create(e.prototype,{[Ye]:{value:Zr}});return t.commentBefore=this.commentBefore,t.comment=this.comment,t.errors=this.errors.slice(),t.warnings=this.warnings.slice(),t.options=Object.assign({},this.options),this.directives&&(t.directives=this.directives.clone()),t.schema=this.schema.clone(),t.contents=be(this.contents)?this.contents.clone(t.schema):this.contents,this.range&&(t.range=this.range.slice()),t}add(t){eo(this.contents)&&this.contents.add(t)}addIn(t,n){eo(this.contents)&&this.contents.addIn(t,n)}createAlias(t,n){if(!t.anchor){let o=Ji(this);t.anchor=!n||o.has(n)?Qi(n||"a",o):n}return new jt(t.anchor)}createNode(t,n,o){let r;if(typeof n=="function")t=n.call({"":t},"",t),r=n;else if(Array.isArray(n)){let y=k=>typeof k=="number"||k instanceof String||k instanceof Number,v=n.filter(y).map(String);v.length>0&&(n=n.concat(v)),r=n}else o===void 0&&n&&(o=n,n=void 0);let{aliasDuplicateObjects:s,anchorPrefix:i,flow:a,keepUndefined:l,onTagObj:c,tag:f}=o??{},{onAnchor:h,setAnchors:d,sourceObjects:g}=ac(this,i||"a"),b={aliasDuplicateObjects:s??!0,keepUndefined:l??!1,onAnchor:h,onTagObj:c,replacer:r,schema:this.schema,sourceObjects:g},m=Ut(t,f,b);return a&&ke(m)&&(m.flow=!0),d(),m}createPair(t,n,o={}){let r=this.createNode(t,null,o),s=this.createNode(n,null,o);return new Ae(r,s)}delete(t){return eo(this.contents)?this.contents.delete(t):!1}deleteIn(t){return Wn(t)?this.contents==null?!1:(this.contents=null,!0):eo(this.contents)?this.contents.deleteIn(t):!1}get(t,n){return ke(this.contents)?this.contents.get(t,n):void 0}getIn(t,n){return Wn(t)?!n&&he(this.contents)?this.contents.value:this.contents:ke(this.contents)?this.contents.getIn(t,n):void 0}has(t){return ke(this.contents)?this.contents.has(t):!1}hasIn(t){return Wn(t)?this.contents!==void 0:ke(this.contents)?this.contents.hasIn(t):!1}set(t,n){this.contents==null?this.contents=Lo(this.schema,[t],n):eo(this.contents)&&this.contents.set(t,n)}setIn(t,n){Wn(t)?this.contents=n:this.contents==null?this.contents=Lo(this.schema,Array.from(t),n):eo(this.contents)&&this.contents.setIn(t,n)}setSchema(t,n={}){typeof t=="number"&&(t=String(t));let o;switch(t){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new Pt({version:"1.1"}),o={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=t:this.directives=new Pt({version:t}),o={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,o=null;break;default:{let r=JSON.stringify(t);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${r}`)}}if(n.schema instanceof Object)this.schema=n.schema;else if(o)this.schema=new Yo(Object.assign(o,n));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:t,jsonArg:n,mapAsMap:o,maxAliasCount:r,onAnchor:s,reviver:i}={}){let a={anchors:new Map,doc:this,keep:!t,mapAsMap:o===!0,mapKeyWarned:!1,maxAliasCount:typeof r=="number"?r:100},l=$e(this.contents,n??"",a);if(typeof s=="function")for(let{count:c,res:f}of a.anchors.values())s(f,c);return typeof i=="function"?tn(i,{"":l},"",l):l}toJSON(t,n){return this.toJS({json:!0,jsonArg:t,mapAsMap:!1,onAnchor:n})}toString(t={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in t&&(!Number.isInteger(t.indent)||Number(t.indent)<=0)){let n=JSON.stringify(t.indent);throw new Error(`"indent" option must be a positive integer, not ${n}`)}return Ac(this,t)}};function eo(e){if(ke(e))return!0;throw new Error("Expected a YAML collection as document contents")}var Wo=class extends Error{constructor(t,n,o,r){super(),this.name=t,this.code=o,this.message=r,this.pos=n}},xt=class extends Wo{constructor(t,n,o){super("YAMLParseError",t,n,o)}},Xo=class extends Wo{constructor(t,n,o){super("YAMLWarning",t,n,o)}},pa=(e,t)=>n=>{if(n.pos[0]===-1)return;n.linePos=n.pos.map(a=>t.linePos(a));let{line:o,col:r}=n.linePos[0];n.message+=` at line ${o}, column ${r}`;let s=r-1,i=e.substring(t.lineStarts[o-1],t.lineStarts[o]).replace(/[\n\r]+$/,"");if(s>=60&&i.length>80){let a=Math.min(s-39,i.length-79);i="\u2026"+i.substring(a),s-=a-1}if(i.length>80&&(i=i.substring(0,79)+"\u2026"),o>1&&/^ *$/.test(i.substring(0,s))){let a=e.substring(t.lineStarts[o-2],t.lineStarts[o-1]);a.length>80&&(a=a.substring(0,79)+`\u2026
`),i=a+i}if(/[^ ]/.test(i)){let a=1,l=n.linePos[1];l?.line===o&&l.col>r&&(a=Math.max(1,Math.min(l.col-r,80-s)));let c=" ".repeat(s)+"^".repeat(a);n.message+=`:

${i}
${c}
`}};function $t(e,{flow:t,indicator:n,next:o,offset:r,onError:s,parentIndent:i,startOnNewline:a}){let l=!1,c=a,f=a,h="",d="",g=!1,b=!1,m=null,y=null,v=null,k=null,w=null,x=null,E=null;for(let C of e)switch(b&&(C.type!=="space"&&C.type!=="newline"&&C.type!=="comma"&&s(C.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),b=!1),m&&(c&&C.type!=="comment"&&C.type!=="newline"&&s(m,"TAB_AS_INDENT","Tabs are not allowed as indentation"),m=null),C.type){case"space":!t&&(n!=="doc-start"||o?.type!=="flow-collection")&&C.source.includes("	")&&(m=C),f=!0;break;case"comment":{f||s(C,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let T=C.source.substring(1)||" ";h?h+=d+T:h=T,d="",c=!1;break}case"newline":c?h?h+=C.source:(!x||n!=="seq-item-ind")&&(l=!0):d+=C.source,c=!0,g=!0,(y||v)&&(k=C),f=!0;break;case"anchor":y&&s(C,"MULTIPLE_ANCHORS","A node can have at most one anchor"),C.source.endsWith(":")&&s(C.offset+C.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),y=C,E??(E=C.offset),c=!1,f=!1,b=!0;break;case"tag":{v&&s(C,"MULTIPLE_TAGS","A node can have at most one tag"),v=C,E??(E=C.offset),c=!1,f=!1,b=!0;break}case n:(y||v)&&s(C,"BAD_PROP_ORDER",`Anchors and tags must be after the ${C.source} indicator`),x&&s(C,"UNEXPECTED_TOKEN",`Unexpected ${C.source} in ${t??"collection"}`),x=C,c=n==="seq-item-ind"||n==="explicit-key-ind",f=!1;break;case"comma":if(t){w&&s(C,"UNEXPECTED_TOKEN",`Unexpected , in ${t}`),w=C,c=!1,f=!1;break}default:s(C,"UNEXPECTED_TOKEN",`Unexpected ${C.type} token`),c=!1,f=!1}let _=e[e.length-1],M=_?_.offset+_.source.length:r;return b&&o&&o.type!=="space"&&o.type!=="newline"&&o.type!=="comma"&&(o.type!=="scalar"||o.source!=="")&&s(o.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),m&&(c&&m.indent<=i||o?.type==="block-map"||o?.type==="block-seq")&&s(m,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:w,found:x,spaceBefore:l,comment:h,hasNewline:g,anchor:y,tag:v,newlineAfterProp:k,end:M,start:E??M}}function an(e){if(!e)return null;switch(e.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(e.source.includes(`
`))return!0;if(e.end){for(let t of e.end)if(t.type==="newline")return!0}return!1;case"flow-collection":for(let t of e.items){for(let n of t.start)if(n.type==="newline")return!0;if(t.sep){for(let n of t.sep)if(n.type==="newline")return!0}if(an(t.key)||an(t.value))return!0}return!1;default:return!0}}function Go(e,t,n){if(t?.type==="flow-collection"){let o=t.end[0];o.indent===e&&(o.source==="]"||o.source==="}")&&an(t)&&n(o,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function Es(e,t,n){let{uniqueKeys:o}=e.options;if(o===!1)return!1;let r=typeof o=="function"?o:(s,i)=>s===i||he(s)&&he(i)&&s.value===i.value;return t.some(s=>r(s.key,n))}var Tc="All mapping items must start at the same column";function Ic({composeNode:e,composeEmptyNode:t},n,o,r,s){let i=s?.nodeClass??Oe,a=new i(n.schema);n.atRoot&&(n.atRoot=!1);let l=o.offset,c=null;for(let f of o.items){let{start:h,key:d,sep:g,value:b}=f,m=$t(h,{indicator:"explicit-key-ind",next:d??g?.[0],offset:l,onError:r,parentIndent:o.indent,startOnNewline:!0}),y=!m.found;if(y){if(d&&(d.type==="block-seq"?r(l,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in d&&d.indent!==o.indent&&r(l,"BAD_INDENT",Tc)),!m.anchor&&!m.tag&&!g){c=m.end,m.comment&&(a.comment?a.comment+=`
`+m.comment:a.comment=m.comment);continue}(m.newlineAfterProp||an(d))&&r(d??h[h.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else m.found?.indent!==o.indent&&r(l,"BAD_INDENT",Tc);n.atKey=!0;let v=m.end,k=d?e(n,d,m,r):t(n,v,h,null,m,r);n.schema.compat&&Go(o.indent,d,r),n.atKey=!1,Es(n,a.items,k)&&r(v,"DUPLICATE_KEY","Map keys must be unique");let w=$t(g??[],{indicator:"map-value-ind",next:b,offset:k.range[2],onError:r,parentIndent:o.indent,startOnNewline:!d||d.type==="block-scalar"});if(l=w.end,w.found){y&&(b?.type==="block-map"&&!w.hasNewline&&r(l,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),n.options.strict&&m.start<w.found.offset-1024&&r(k.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));let x=b?e(n,b,w,r):t(n,l,g,null,w,r);n.schema.compat&&Go(o.indent,b,r),l=x.range[2];let E=new Ae(k,x);n.options.keepSourceTokens&&(E.srcToken=f),a.items.push(E)}else{y&&r(k.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),w.comment&&(k.comment?k.comment+=`
`+w.comment:k.comment=w.comment);let x=new Ae(k);n.options.keepSourceTokens&&(x.srcToken=f),a.items.push(x)}}return c&&c<l&&r(c,"IMPOSSIBLE","Map comment with trailing content"),a.range=[o.offset,l,c??l],a}function Dc({composeNode:e,composeEmptyNode:t},n,o,r,s){let i=s?.nodeClass??Ke,a=new i(n.schema);n.atRoot&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let l=o.offset,c=null;for(let{start:f,value:h}of o.items){let d=$t(f,{indicator:"seq-item-ind",next:h,offset:l,onError:r,parentIndent:o.indent,startOnNewline:!0});if(!d.found)if(d.anchor||d.tag||h)h?.type==="block-seq"?r(d.end,"BAD_INDENT","All sequence items must start at the same column"):r(l,"MISSING_CHAR","Sequence item without - indicator");else{c=d.end,d.comment&&(a.comment=d.comment);continue}let g=h?e(n,h,d,r):t(n,d.end,f,null,d,r);n.schema.compat&&Go(o.indent,h,r),l=g.range[2],a.items.push(g)}return a.range=[o.offset,l,c??l],a}function Lt(e,t,n,o){let r="";if(e){let s=!1,i="";for(let a of e){let{source:l,type:c}=a;switch(c){case"space":s=!0;break;case"comment":{n&&!s&&o(a,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let f=l.substring(1)||" ";r?r+=i+f:r=f,i="";break}case"newline":r&&(i+=l),s=!0;break;default:o(a,"UNEXPECTED_TOKEN",`Unexpected ${c} at node end`)}t+=l.length}}return{comment:r,offset:t}}var ha="Block collections are not allowed within flow collections",ma=e=>e&&(e.type==="block-map"||e.type==="block-seq");function Oc({composeNode:e,composeEmptyNode:t},n,o,r,s){let i=o.start.source==="{",a=i?"flow map":"flow sequence",l=s?.nodeClass??(i?Oe:Ke),c=new l(n.schema);c.flow=!0;let f=n.atRoot;f&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let h=o.offset+o.start.source.length;for(let y=0;y<o.items.length;++y){let v=o.items[y],{start:k,key:w,sep:x,value:E}=v,_=$t(k,{flow:a,indicator:"explicit-key-ind",next:w??x?.[0],offset:h,onError:r,parentIndent:o.indent,startOnNewline:!1});if(!_.found){if(!_.anchor&&!_.tag&&!x&&!E){y===0&&_.comma?r(_.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`):y<o.items.length-1&&r(_.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${a}`),_.comment&&(c.comment?c.comment+=`
`+_.comment:c.comment=_.comment),h=_.end;continue}!i&&n.options.strict&&an(w)&&r(w,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(y===0)_.comma&&r(_.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`);else if(_.comma||r(_.start,"MISSING_CHAR",`Missing , between ${a} items`),_.comment){let M="";e:for(let C of k)switch(C.type){case"comma":case"space":break;case"comment":M=C.source.substring(1);break e;default:break e}if(M){let C=c.items[c.items.length-1];we(C)&&(C=C.value??C.key),C.comment?C.comment+=`
`+M:C.comment=M,_.comment=_.comment.substring(M.length+1)}}if(!i&&!x&&!_.found){let M=E?e(n,E,_,r):t(n,_.end,x,null,_,r);c.items.push(M),h=M.range[2],ma(E)&&r(M.range,"BLOCK_IN_FLOW",ha)}else{n.atKey=!0;let M=_.end,C=w?e(n,w,_,r):t(n,M,k,null,_,r);ma(w)&&r(C.range,"BLOCK_IN_FLOW",ha),n.atKey=!1;let T=$t(x??[],{flow:a,indicator:"map-value-ind",next:E,offset:C.range[2],onError:r,parentIndent:o.indent,startOnNewline:!1});if(T.found){if(!i&&!_.found&&n.options.strict){if(x)for(let V of x){if(V===T.found)break;if(V.type==="newline"){r(V,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}_.start<T.found.offset-1024&&r(T.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else E&&("source"in E&&E.source?.[0]===":"?r(E,"MISSING_CHAR",`Missing space after : in ${a}`):r(T.start,"MISSING_CHAR",`Missing , or : between ${a} items`));let U=E?e(n,E,T,r):T.found?t(n,T.end,x,null,T,r):null;U?ma(E)&&r(U.range,"BLOCK_IN_FLOW",ha):T.comment&&(C.comment?C.comment+=`
`+T.comment:C.comment=T.comment);let z=new Ae(C,U);if(n.options.keepSourceTokens&&(z.srcToken=v),i){let V=c;Es(n,V.items,C)&&r(M,"DUPLICATE_KEY","Map keys must be unique"),V.items.push(z)}else{let V=new Oe(n.schema);V.flow=!0,V.items.push(z);let B=(U??C).range;V.range=[C.range[0],B[1],B[2]],c.items.push(V)}h=U?U.range[2]:T.end}}let d=i?"}":"]",[g,...b]=o.end,m=h;if(g?.source===d)m=g.offset+g.source.length;else{let y=a[0].toUpperCase()+a.substring(1),v=f?`${y} must end with a ${d}`:`${y} in block collection must be sufficiently indented and end with a ${d}`;r(h,f?"MISSING_CHAR":"BAD_INDENT",v),g&&g.source.length!==1&&b.unshift(g)}if(b.length>0){let y=Lt(b,m,n.options.strict,r);y.comment&&(c.comment?c.comment+=`
`+y.comment:c.comment=y.comment),c.range=[o.offset,m,y.offset]}else c.range=[o.offset,m,m];return c}function ga(e,t,n,o,r,s){let i=n.type==="block-map"?Ic(e,t,n,o,s):n.type==="block-seq"?Dc(e,t,n,o,s):Oc(e,t,n,o,s),a=i.constructor;return r==="!"||r===a.tagName?(i.tag=a.tagName,i):(r&&(i.tag=r),i)}function Pc(e,t,n,o,r){let s=o.tag,i=s?t.directives.tagName(s.source,d=>r(s,"TAG_RESOLVE_FAILED",d)):null;if(n.type==="block-seq"){let{anchor:d,newlineAfterProp:g}=o,b=d&&s?d.offset>s.offset?d:s:d??s;b&&(!g||g.offset<b.offset)&&r(b,"MISSING_CHAR","Missing newline after block sequence props")}let a=n.type==="block-map"?"map":n.type==="block-seq"?"seq":n.start.source==="{"?"map":"seq";if(!s||!i||i==="!"||i===Oe.tagName&&a==="map"||i===Ke.tagName&&a==="seq")return ga(e,t,n,r,i);let l=t.schema.tags.find(d=>d.tag===i&&d.collection===a);if(!l){let d=t.schema.knownTags[i];if(d?.collection===a)t.schema.tags.push(Object.assign({},d,{default:!1})),l=d;else return d?r(s,"BAD_COLLECTION_TYPE",`${d.tag} used for ${a} collection, but expects ${d.collection??"scalar"}`,!0):r(s,"TAG_RESOLVE_FAILED",`Unresolved tag: ${i}`,!0),ga(e,t,n,r,i)}let c=ga(e,t,n,r,i,l),f=l.resolve?.(c,d=>r(s,"TAG_RESOLVE_FAILED",d),t.options)??c,h=be(f)?f:new J(f);return h.range=c.range,h.tag=i,l?.format&&(h.format=l.format),h}function wa(e,t,n){let o=t.offset,r=Mh(t,e.options.strict,n);if(!r)return{value:"",type:null,comment:"",range:[o,o,o]};let s=r.mode===">"?J.BLOCK_FOLDED:J.BLOCK_LITERAL,i=t.source?Ah(t.source):[],a=i.length;for(let m=i.length-1;m>=0;--m){let y=i[m][1];if(y===""||y==="\r")a=m;else break}if(a===0){let m=r.chomp==="+"&&i.length>0?`
`.repeat(Math.max(1,i.length-1)):"",y=o+r.length;return t.source&&(y+=t.source.length),{value:m,type:s,comment:r.comment,range:[o,y,y]}}let l=t.indent+r.indent,c=t.offset+r.length,f=0;for(let m=0;m<a;++m){let[y,v]=i[m];if(v===""||v==="\r")r.indent===0&&y.length>l&&(l=y.length);else{y.length<l&&n(c+y.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),r.indent===0&&(l=y.length),f=m,l===0&&!e.atRoot&&n(c,"BAD_INDENT","Block scalar values in collections must be indented");break}c+=y.length+v.length+1}for(let m=i.length-1;m>=a;--m)i[m][0].length>l&&(a=m+1);let h="",d="",g=!1;for(let m=0;m<f;++m)h+=i[m][0].slice(l)+`
`;for(let m=f;m<a;++m){let[y,v]=i[m];c+=y.length+v.length+1;let k=v[v.length-1]==="\r";if(k&&(v=v.slice(0,-1)),v&&y.length<l){let x=`Block scalar lines must not be less indented than their ${r.indent?"explicit indentation indicator":"first line"}`;n(c-v.length-(k?2:1),"BAD_INDENT",x),y=""}s===J.BLOCK_LITERAL?(h+=d+y.slice(l)+v,d=`
`):y.length>l||v[0]==="	"?(d===" "?d=`
`:!g&&d===`
`&&(d=`

`),h+=d+y.slice(l)+v,d=`
`,g=!0):v===""?d===`
`?h+=`
`:d=`
`:(h+=d+v,d=" ",g=!1)}switch(r.chomp){case"-":break;case"+":for(let m=a;m<i.length;++m)h+=`
`+i[m][0].slice(l);h[h.length-1]!==`
`&&(h+=`
`);break;default:h+=`
`}let b=o+r.length+t.source.length;return{value:h,type:s,comment:r.comment,range:[o,b,b]}}function Mh({offset:e,props:t},n,o){if(t[0].type!=="block-scalar-header")return o(t[0],"IMPOSSIBLE","Block scalar header not found"),null;let{source:r}=t[0],s=r[0],i=0,a="",l=-1;for(let d=1;d<r.length;++d){let g=r[d];if(!a&&(g==="-"||g==="+"))a=g;else{let b=Number(g);!i&&b?i=b:l===-1&&(l=e+d)}}l!==-1&&o(l,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${r}`);let c=!1,f="",h=r.length;for(let d=1;d<t.length;++d){let g=t[d];switch(g.type){case"space":c=!0;case"newline":h+=g.source.length;break;case"comment":n&&!c&&o(g,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),h+=g.source.length,f=g.source.substring(1);break;case"error":o(g,"UNEXPECTED_TOKEN",g.message),h+=g.source.length;break;default:{let b=`Unexpected token in block scalar header: ${g.type}`;o(g,"UNEXPECTED_TOKEN",b);let m=g.source;m&&typeof m=="string"&&(h+=m.length)}}}return{mode:s,indent:i,chomp:a,comment:f,length:h}}function Ah(e){let t=e.split(/\n( *)/),n=t[0],o=n.match(/^( *)/),s=[o?.[1]?[o[1],n.slice(o[1].length)]:["",n]];for(let i=1;i<t.length;i+=2)s.push([t[i],t[i+1]]);return s}function ya(e,t,n){let{offset:o,type:r,source:s,end:i}=e,a,l,c=(d,g,b)=>n(o+d,g,b);switch(r){case"scalar":a=J.PLAIN,l=Th(s,c);break;case"single-quoted-scalar":a=J.QUOTE_SINGLE,l=Ih(s,c);break;case"double-quoted-scalar":a=J.QUOTE_DOUBLE,l=Dh(s,c);break;default:return n(e,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${r}`),{value:"",type:null,comment:"",range:[o,o+s.length,o+s.length]}}let f=o+s.length,h=Lt(i,f,t,n);return{value:l,type:a,comment:h.comment,range:[o,f,h.offset]}}function Th(e,t){let n="";switch(e[0]){case"	":n="a tab character";break;case",":n="flow indicator character ,";break;case"%":n="directive indicator character %";break;case"|":case">":{n=`block scalar indicator ${e[0]}`;break}case"@":case"`":{n=`reserved character ${e[0]}`;break}}return n&&t(0,"BAD_SCALAR_START",`Plain value cannot start with ${n}`),Rc(e)}function Ih(e,t){return(e[e.length-1]!=="'"||e.length===1)&&t(e.length,"MISSING_CHAR","Missing closing 'quote"),Rc(e.slice(1,-1)).replace(/''/g,"'")}function Rc(e){let t=/(.*?)\r?\n/sy,n=t.exec(e);if(!n)return e;let o,r;try{o=new RegExp("(?<![ 	])[ 	]+$"),r=new RegExp("^[ 	]+|(?<![ 	])[ 	]+$","g")}catch{o=/[ \t]+$/,r=/^[ \t]+|[ \t]+$/g}let s=n[1].replace(o,""),i=" ",a=t.lastIndex;for(;n=t.exec(e);){let c=n[1].replace(r,"");c===""?i===`
`?s+=i:i=`
`:(s+=i+c,i=" "),a=t.lastIndex}let l=/[ \t]*(.*)/sy;return l.lastIndex=a,n=l.exec(e),s+i+(n?.[1]??"")}function Dh(e,t){let n="";for(let o=1;o<e.length-1;++o){let r=e[o];if(!(r==="\r"&&e[o+1]===`
`))if(r===`
`){let{fold:s,offset:i}=Oh(e,o);n+=s,o=i}else if(r==="\\"){let s=e[++o],i=Ph[s];if(i)n+=i;else if(s===`
`)for(s=e[o+1];s===" "||s==="	";)s=e[++o+1];else if(s==="\r"&&e[o+1]===`
`)for(s=e[++o+1];s===" "||s==="	";)s=e[++o+1];else if(s==="x"||s==="u"||s==="U"){let a=s==="x"?2:s==="u"?4:8;n+=Rh(e,o+1,a,t),o+=a}else{let a=e.substr(o-1,2);t(o-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),n+=a}}else if(r===" "||r==="	"){let s=o,i=e[o+1];for(;i===" "||i==="	";)i=e[++o+1];i!==`
`&&!(i==="\r"&&e[o+2]===`
`)&&(n+=o>s?e.slice(s,o+1):r)}else n+=r}return(e[e.length-1]!=='"'||e.length===1)&&t(e.length,"MISSING_CHAR",'Missing closing "quote'),n}function Oh(e,t){let n="",o=e[t+1];for(;(o===" "||o==="	"||o===`
`||o==="\r")&&!(o==="\r"&&e[t+2]!==`
`);)o===`
`&&(n+=`
`),t+=1,o=e[t+1];return n||(n=" "),{fold:n,offset:t}}var Ph={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"\x85",_:"\xA0",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function Rh(e,t,n,o){let r=e.substr(t,n),i=r.length===n&&/^[0-9a-fA-F]+$/.test(r)?parseInt(r,16):NaN;try{return String.fromCodePoint(i)}catch{let a=e.substr(t-2,n+2);return o(t-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),a}}function ba(e,t,n,o){let{value:r,type:s,comment:i,range:a}=t.type==="block-scalar"?wa(e,t,o):ya(t,e.options.strict,o),l=n?e.directives.tagName(n.source,h=>o(n,"TAG_RESOLVE_FAILED",h)):null,c;e.options.stringKeys&&e.atKey?c=e.schema[tt]:l?c=$h(e.schema,r,l,n,o):t.type==="scalar"?c=Lh(e,r,t,o):c=e.schema[tt];let f;try{let h=c.resolve(r,d=>o(n??t,"TAG_RESOLVE_FAILED",d),e.options);f=he(h)?h:new J(h)}catch(h){let d=h instanceof Error?h.message:String(h);o(n??t,"TAG_RESOLVE_FAILED",d),f=new J(r)}return f.range=a,f.source=r,s&&(f.type=s),l&&(f.tag=l),c.format&&(f.format=c.format),i&&(f.comment=i),f}function $h(e,t,n,o,r){if(n==="!")return e[tt];let s=[];for(let a of e.tags)if(!a.collection&&a.tag===n)if(a.default&&a.test)s.push(a);else return a;for(let a of s)if(a.test?.test(t))return a;let i=e.knownTags[n];return i&&!i.collection?(e.tags.push(Object.assign({},i,{default:!1,test:void 0})),i):(r(o,"TAG_RESOLVE_FAILED",`Unresolved tag: ${n}`,n!=="tag:yaml.org,2002:str"),e[tt])}function Lh({atKey:e,directives:t,schema:n},o,r,s){let i=n.tags.find(a=>(a.default===!0||e&&a.default==="key")&&a.test?.test(o))||n[tt];if(n.compat){let a=n.compat.find(l=>l.default&&l.test?.test(o))??n[tt];if(i.tag!==a.tag){let l=t.tagString(i.tag),c=t.tagString(a.tag),f=`Value may be parsed as either ${l} or ${c}`;s(r,"TAG_RESOLVE_FAILED",f,!0)}}return i}function $c(e,t,n){if(t){n??(n=t.length);for(let o=n-1;o>=0;--o){let r=t[o];switch(r.type){case"space":case"comment":case"newline":e-=r.source.length;continue}for(r=t[++o];r?.type==="space";)e+=r.source.length,r=t[++o];break}}return e}var Hh={composeNode:va,composeEmptyNode:Cs};function va(e,t,n,o){let r=e.atKey,{spaceBefore:s,comment:i,anchor:a,tag:l}=n,c,f=!0;switch(t.type){case"alias":c=zh(e,t,o),(a||l)&&o(t,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":c=ba(e,t,l,o),a&&(c.anchor=a.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{c=Pc(Hh,e,t,n,o),a&&(c.anchor=a.source.substring(1))}catch(h){let d=h instanceof Error?h.message:String(h);o(t,"RESOURCE_EXHAUSTION",d)}break;default:{let h=t.type==="error"?t.message:`Unsupported token (type: ${t.type})`;o(t,"UNEXPECTED_TOKEN",h),f=!1}}return c??(c=Cs(e,t.offset,void 0,null,n,o)),a&&c.anchor===""&&o(a,"BAD_ALIAS","Anchor cannot be an empty string"),r&&e.options.stringKeys&&(!he(c)||typeof c.value!="string"||c.tag&&c.tag!=="tag:yaml.org,2002:str")&&o(l??t,"NON_STRING_KEY","With stringKeys, all keys must be strings"),s&&(c.spaceBefore=!0),i&&(t.type==="scalar"&&t.source===""?c.comment=i:c.commentBefore=i),e.options.keepSourceTokens&&f&&(c.srcToken=t),c}function Cs(e,t,n,o,{spaceBefore:r,comment:s,anchor:i,tag:a,end:l},c){let f={type:"scalar",offset:$c(t,n,o),indent:-1,source:""},h=ba(e,f,a,c);return i&&(h.anchor=i.source.substring(1),h.anchor===""&&c(i,"BAD_ALIAS","Anchor cannot be an empty string")),r&&(h.spaceBefore=!0),s&&(h.comment=s,h.range[2]=l),h}function zh({options:e},{offset:t,source:n,end:o},r){let s=new jt(n.substring(1));s.source===""&&r(t,"BAD_ALIAS","Alias cannot be an empty string"),s.source.endsWith(":")&&r(t+n.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);let i=t+n.length,a=Lt(o,i,e.strict,r);return s.range=[t,i,a.offset],a.comment&&(s.comment=a.comment),s}function Lc(e,t,{offset:n,start:o,value:r,end:s},i){let a=Object.assign({_directives:t},e),l=new sn(void 0,a),c={atKey:!1,atRoot:!0,directives:l.directives,options:l.options,schema:l.schema},f=$t(o,{indicator:"doc-start",next:r??s?.[0],offset:n,onError:i,parentIndent:0,startOnNewline:!0});f.found&&(l.directives.docStart=!0,r&&(r.type==="block-map"||r.type==="block-seq")&&!f.hasNewline&&i(f.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),l.contents=r?va(c,r,f,i):Cs(c,f.end,o,null,f,i);let h=l.contents.range[2],d=Lt(s,h,!1,i);return d.comment&&(l.comment=d.comment),l.range=[n,h,d.offset],l}function Zo(e){if(typeof e=="number")return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:t,source:n}=e;return[t,t+(typeof n=="string"?n.length:1)]}function Hc(e){let t="",n=!1,o=!1;for(let r=0;r<e.length;++r){let s=e[r];switch(s[0]){case"#":t+=(t===""?"":o?`

`:`
`)+(s.substring(1)||" "),n=!0,o=!1;break;case"%":e[r+1]?.[0]!=="#"&&(r+=1),n=!1;break;default:n||(o=!0),n=!1}}return{comment:t,afterEmptyLine:o}}var Jo=class{constructor(t={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(n,o,r,s)=>{let i=Zo(n);s?this.warnings.push(new Xo(i,o,r)):this.errors.push(new xt(i,o,r))},this.directives=new Pt({version:t.version||"1.2"}),this.options=t}decorate(t,n){let{comment:o,afterEmptyLine:r}=Hc(this.prelude);if(o){let s=t.contents;if(n)t.comment=t.comment?`${t.comment}
${o}`:o;else if(r||t.directives.docStart||!s)t.commentBefore=o;else if(ke(s)&&!s.flow&&s.items.length>0){let i=s.items[0];we(i)&&(i=i.key);let a=i.commentBefore;i.commentBefore=a?`${o}
${a}`:o}else{let i=s.commentBefore;s.commentBefore=i?`${o}
${i}`:o}}if(n){for(let s=0;s<this.errors.length;++s)t.errors.push(this.errors[s]);for(let s=0;s<this.warnings.length;++s)t.warnings.push(this.warnings[s])}else t.errors=this.errors,t.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:Hc(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(t,n=!1,o=-1){for(let r of t)yield*this.next(r);yield*this.end(n,o)}*next(t){switch(t.type){case"directive":this.directives.add(t.source,(n,o,r)=>{let s=Zo(t);s[0]+=n,this.onError(s,"BAD_DIRECTIVE",o,r)}),this.prelude.push(t.source),this.atDirectives=!0;break;case"document":{let n=Lc(this.options,this.directives,t,this.onError);this.atDirectives&&!n.directives.docStart&&this.onError(t,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(n,!1),this.doc&&(yield this.doc),this.doc=n,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(t.source);break;case"error":{let n=t.source?`${t.message}: ${JSON.stringify(t.source)}`:t.message,o=new xt(Zo(t),"UNEXPECTED_TOKEN",n);this.atDirectives||!this.doc?this.errors.push(o):this.doc.errors.push(o);break}case"doc-end":{if(!this.doc){let o="Unexpected doc-end without preceding document";this.errors.push(new xt(Zo(t),"UNEXPECTED_TOKEN",o));break}this.doc.directives.docEnd=!0;let n=Lt(t.end,t.offset+t.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),n.comment){let o=this.doc.comment;this.doc.comment=o?`${o}
${n.comment}`:n.comment}this.doc.range[2]=n.offset;break}default:this.errors.push(new xt(Zo(t),"UNEXPECTED_TOKEN",`Unsupported token ${t.type}`))}}*end(t=!1,n=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(t){let o=Object.assign({_directives:this.directives},this.options),r=new sn(void 0,o);this.atDirectives&&this.onError(n,"MISSING_CHAR","Missing directives-end indicator line"),r.range=[0,n,n],this.decorate(r,!1),yield r}}};var xa=Symbol("break visit"),Bh=Symbol("skip children"),zc=Symbol("remove item");function _n(e,t){"type"in e&&e.type==="document"&&(e={start:e.start,value:e.value}),Bc(Object.freeze([]),e,t)}_n.BREAK=xa;_n.SKIP=Bh;_n.REMOVE=zc;_n.itemAtPath=(e,t)=>{let n=e;for(let[o,r]of t){let s=n?.[o];if(s&&"items"in s)n=s.items[r];else return}return n};_n.parentCollection=(e,t)=>{let n=_n.itemAtPath(e,t.slice(0,-1)),o=t[t.length-1][0],r=n?.[o];if(r&&"items"in r)return r;throw new Error("Parent collection not found")};function Bc(e,t,n){let o=n(t,e);if(typeof o=="symbol")return o;for(let r of["key","value"]){let s=t[r];if(s&&"items"in s){for(let i=0;i<s.items.length;++i){let a=Bc(Object.freeze(e.concat([[r,i]])),s.items[i],n);if(typeof a=="number")i=a-1;else{if(a===xa)return xa;a===zc&&(s.items.splice(i,1),i-=1)}}typeof o=="function"&&r==="key"&&(o=o(t,e))}}return typeof o=="function"?o(t,e):o}var ka="\uFEFF",Sa="",Na="",Ms="";function Vc(e){switch(e){case ka:return"byte-order-mark";case Sa:return"doc-mode";case Na:return"flow-error-end";case Ms:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(e[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function kt(e){switch(e){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}var Fc=new Set("0123456789ABCDEFabcdef"),Fh=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),As=new Set(",[]{}"),Kh=new Set(` ,[]{}
\r	`),_a=e=>!e||Kh.has(e),Qo=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(t,n=!1){if(t){if(typeof t!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+t:t,this.lineEndPos=null}this.atEnd=!n;let o=this.next??"stream";for(;o&&(n||this.hasChars(1));)o=yield*this.parseNext(o)}atLineEnd(){let t=this.pos,n=this.buffer[t];for(;n===" "||n==="	";)n=this.buffer[++t];return!n||n==="#"||n===`
`?!0:n==="\r"?this.buffer[t+1]===`
`:!1}charAt(t){return this.buffer[this.pos+t]}continueScalar(t){let n=this.buffer[t];if(this.indentNext>0){let o=0;for(;n===" ";)n=this.buffer[++o+t];if(n==="\r"){let r=this.buffer[o+t+1];if(r===`
`||!r&&!this.atEnd)return t+o+1}return n===`
`||o>=this.indentNext||!n&&!this.atEnd?t+o:-1}if(n==="-"||n==="."){let o=this.buffer.substr(t,3);if((o==="---"||o==="...")&&kt(this.buffer[t+3]))return-1}return t}getLine(){let t=this.lineEndPos;return(typeof t!="number"||t!==-1&&t<this.pos)&&(t=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=t),t===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[t-1]==="\r"&&(t-=1),this.buffer.substring(this.pos,t))}hasChars(t){return this.pos+t<=this.buffer.length}setNext(t){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=t,null}peek(t){return this.buffer.substr(this.pos,t)}*parseNext(t){switch(t){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let t=this.getLine();if(t===null)return this.setNext("stream");if(t[0]===ka&&(yield*this.pushCount(1),t=t.substring(1)),t[0]==="%"){let n=t.length,o=t.indexOf("#");for(;o!==-1;){let s=t[o-1];if(s===" "||s==="	"){n=o-1;break}else o=t.indexOf("#",o+1)}for(;;){let s=t[n-1];if(s===" "||s==="	")n-=1;else break}let r=(yield*this.pushCount(n))+(yield*this.pushSpaces(!0));return yield*this.pushCount(t.length-r),this.pushNewline(),"stream"}if(this.atLineEnd()){let n=yield*this.pushSpaces(!0);return yield*this.pushCount(t.length-n),yield*this.pushNewline(),"stream"}return yield Sa,yield*this.parseLineStart()}*parseLineStart(){let t=this.charAt(0);if(!t&&!this.atEnd)return this.setNext("line-start");if(t==="-"||t==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");let n=this.peek(3);if((n==="---"||n==="...")&&kt(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,n==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!kt(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[t,n]=this.peek(2);if(!n&&!this.atEnd)return this.setNext("block-start");if((t==="-"||t==="?"||t===":")&&kt(n)){let o=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=o,"block-start"}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);let t=this.getLine();if(t===null)return this.setNext("doc");let n=yield*this.pushIndicators();switch(t[n]){case"#":yield*this.pushCount(t.length-n);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(_a),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return n+=yield*this.parseBlockScalarHeader(),n+=yield*this.pushSpaces(!0),yield*this.pushCount(t.length-n),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let t,n,o=-1;do t=yield*this.pushNewline(),t>0?(n=yield*this.pushSpaces(!1),this.indentValue=o=n):n=0,n+=yield*this.pushSpaces(!0);while(t+n>0);let r=this.getLine();if(r===null)return this.setNext("flow");if((o!==-1&&o<this.indentNext&&r[0]!=="#"||o===0&&(r.startsWith("---")||r.startsWith("..."))&&kt(r[3]))&&!(o===this.indentNext-1&&this.flowLevel===1&&(r[0]==="]"||r[0]==="}")))return this.flowLevel=0,yield Na,yield*this.parseLineStart();let s=0;for(;r[s]===",";)s+=yield*this.pushCount(1),s+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(s+=yield*this.pushIndicators(),r[s]){case void 0:return"flow";case"#":return yield*this.pushCount(r.length-s),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(_a),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{let i=this.charAt(1);if(this.flowKey||kt(i)||i===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let t=this.charAt(0),n=this.buffer.indexOf(t,this.pos+1);if(t==="'")for(;n!==-1&&this.buffer[n+1]==="'";)n=this.buffer.indexOf("'",n+2);else for(;n!==-1;){let s=0;for(;this.buffer[n-1-s]==="\\";)s+=1;if(s%2===0)break;n=this.buffer.indexOf('"',n+1)}let o=this.buffer.substring(0,n),r=o.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){let s=this.continueScalar(r+1);if(s===-1)break;r=o.indexOf(`
`,s)}r!==-1&&(n=r-(o[r-1]==="\r"?2:1))}if(n===-1){if(!this.atEnd)return this.setNext("quoted-scalar");n=this.buffer.length}return yield*this.pushToIndex(n+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let t=this.pos;for(;;){let n=this.buffer[++t];if(n==="+")this.blockScalarKeep=!0;else if(n>"0"&&n<="9")this.blockScalarIndent=Number(n)-1;else if(n!=="-")break}return yield*this.pushUntil(n=>kt(n)||n==="#")}*parseBlockScalar(){let t=this.pos-1,n=0,o;e:for(let s=this.pos;o=this.buffer[s];++s)switch(o){case" ":n+=1;break;case`
`:t=s,n=0;break;case"\r":{let i=this.buffer[s+1];if(!i&&!this.atEnd)return this.setNext("block-scalar");if(i===`
`)break}default:break e}if(!o&&!this.atEnd)return this.setNext("block-scalar");if(n>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=n:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let s=this.continueScalar(t+1);if(s===-1)break;t=this.buffer.indexOf(`
`,s)}while(t!==-1);if(t===-1){if(!this.atEnd)return this.setNext("block-scalar");t=this.buffer.length}}let r=t+1;for(o=this.buffer[r];o===" ";)o=this.buffer[++r];if(o==="	"){for(;o==="	"||o===" "||o==="\r"||o===`
`;)o=this.buffer[++r];t=r-1}else if(!this.blockScalarKeep)do{let s=t-1,i=this.buffer[s];i==="\r"&&(i=this.buffer[--s]);let a=s;for(;i===" ";)i=this.buffer[--s];if(i===`
`&&s>=this.pos&&s+1+n>a)t=s;else break}while(!0);return yield Ms,yield*this.pushToIndex(t+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let t=this.flowLevel>0,n=this.pos-1,o=this.pos-1,r;for(;r=this.buffer[++o];)if(r===":"){let s=this.buffer[o+1];if(kt(s)||t&&As.has(s))break;n=o}else if(kt(r)){let s=this.buffer[o+1];if(r==="\r"&&(s===`
`?(o+=1,r=`
`,s=this.buffer[o+1]):n=o),s==="#"||t&&As.has(s))break;if(r===`
`){let i=this.continueScalar(o+1);if(i===-1)break;o=Math.max(o,i-2)}}else{if(t&&As.has(r))break;n=o}return!r&&!this.atEnd?this.setNext("plain-scalar"):(yield Ms,yield*this.pushToIndex(n+1,!0),t?"flow":"doc")}*pushCount(t){return t>0?(yield this.buffer.substr(this.pos,t),this.pos+=t,t):0}*pushToIndex(t,n){let o=this.buffer.slice(this.pos,t);return o?(yield o,this.pos+=o.length,o.length):(n&&(yield""),0)}*pushIndicators(){let t=0;e:for(;;){switch(this.charAt(0)){case"!":t+=yield*this.pushTag(),t+=yield*this.pushSpaces(!0);continue e;case"&":t+=yield*this.pushUntil(_a),t+=yield*this.pushSpaces(!0);continue e;case"-":case"?":case":":{let n=this.flowLevel>0,o=this.charAt(1);if(kt(o)||n&&As.has(o)){n?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,t+=yield*this.pushCount(1),t+=yield*this.pushSpaces(!0);continue e}}}break e}return t}*pushTag(){if(this.charAt(1)==="<"){let t=this.pos+2,n=this.buffer[t];for(;!kt(n)&&n!==">";)n=this.buffer[++t];return yield*this.pushToIndex(n===">"?t+1:t,!1)}else{let t=this.pos+1,n=this.buffer[t];for(;n;)if(Fh.has(n))n=this.buffer[++t];else if(n==="%"&&Fc.has(this.buffer[t+1])&&Fc.has(this.buffer[t+2]))n=this.buffer[t+=3];else break;return yield*this.pushToIndex(t,!1)}}*pushNewline(){let t=this.buffer[this.pos];return t===`
`?yield*this.pushCount(1):t==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(t){let n=this.pos-1,o;do o=this.buffer[++n];while(o===" "||t&&o==="	");let r=n-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=n),r}*pushUntil(t){let n=this.pos,o=this.buffer[n];for(;!t(o);)o=this.buffer[++n];return yield*this.pushToIndex(n,!1)}};var er=class{constructor(){this.lineStarts=[],this.addNewLine=t=>this.lineStarts.push(t),this.linePos=t=>{let n=0,o=this.lineStarts.length;for(;n<o;){let s=n+o>>1;this.lineStarts[s]<t?n=s+1:o=s}if(this.lineStarts[n]===t)return{line:n+1,col:1};if(n===0)return{line:0,col:t};let r=this.lineStarts[n-1];return{line:n,col:t-r+1}}}};function ln(e,t){for(let n=0;n<e.length;++n)if(e[n].type===t)return!0;return!1}function Kc(e){for(let t=0;t<e.length;++t)switch(e[t].type){case"space":case"comment":case"newline":break;default:return t}return-1}function jc(e){switch(e?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function Ts(e){switch(e.type){case"document":return e.start;case"block-map":{let t=e.items[e.items.length-1];return t.sep??t.start}case"block-seq":return e.items[e.items.length-1].start;default:return[]}}function to(e){if(e.length===0)return[];let t=e.length;e:for(;--t>=0;)switch(e[t].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;e[++t]?.type==="space";);return e.splice(t,e.length)}function Is(e,t){if(t.length<1e5)Array.prototype.push.apply(e,t);else for(let n=0;n<t.length;++n)e.push(t[n])}function qc(e){if(e.start.type==="flow-seq-start")for(let t of e.items)t.sep&&!t.value&&!ln(t.start,"explicit-key-ind")&&!ln(t.sep,"map-value-ind")&&(t.key&&(t.value=t.key),delete t.key,jc(t.value)?t.value.end?Is(t.value.end,t.sep):t.value.end=t.sep:Is(t.start,t.sep),delete t.sep)}var tr=class{constructor(t){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new Qo,this.onNewLine=t}*parse(t,n=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let o of this.lexer.lex(t,n))yield*this.next(o);n||(yield*this.end())}*next(t){if(this.source=t,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=t.length;return}let n=Vc(t);if(n)if(n==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=n,yield*this.step(),n){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+t.length);break;case"space":this.atNewLine&&t[0]===" "&&(this.indent+=t.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=t.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=t.length}else{let o=`Not a YAML token: ${t}`;yield*this.pop({type:"error",offset:this.offset,message:o,source:t}),this.offset+=t.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let t=this.peek(1);if(this.type==="doc-end"&&t?.type!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!t)return yield*this.stream();switch(t.type){case"document":return yield*this.document(t);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(t);case"block-scalar":return yield*this.blockScalar(t);case"block-map":return yield*this.blockMap(t);case"block-seq":return yield*this.blockSequence(t);case"flow-collection":return yield*this.flowCollection(t);case"doc-end":return yield*this.documentEnd(t)}yield*this.pop()}peek(t){return this.stack[this.stack.length-t]}*pop(t){let n=t??this.stack.pop();if(!n)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield n;else{let o=this.peek(1);switch(n.type==="block-scalar"?n.indent="indent"in o?o.indent:0:n.type==="flow-collection"&&o.type==="document"&&(n.indent=0),n.type==="flow-collection"&&qc(n),o.type){case"document":o.value=n;break;case"block-scalar":o.props.push(n);break;case"block-map":{let r=o.items[o.items.length-1];if(r.value){o.items.push({start:[],key:n,sep:[]}),this.onKeyLine=!0;return}else if(r.sep)r.value=n;else{Object.assign(r,{key:n,sep:[]}),this.onKeyLine=!r.explicitKey;return}break}case"block-seq":{let r=o.items[o.items.length-1];r.value?o.items.push({start:[],value:n}):r.value=n;break}case"flow-collection":{let r=o.items[o.items.length-1];!r||r.value?o.items.push({start:[],key:n,sep:[]}):r.sep?r.value=n:Object.assign(r,{key:n,sep:[]});return}default:yield*this.pop(),yield*this.pop(n)}if((o.type==="document"||o.type==="block-map"||o.type==="block-seq")&&(n.type==="block-map"||n.type==="block-seq")){let r=n.items[n.items.length-1];r&&!r.sep&&!r.value&&r.start.length>0&&Kc(r.start)===-1&&(n.indent===0||r.start.every(s=>s.type!=="comment"||s.indent<n.indent))&&(o.type==="document"?o.end=r.start:o.items.push({start:r.start}),n.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{let t={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&t.start.push(this.sourceToken),this.stack.push(t);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(t){if(t.value)return yield*this.lineEnd(t);switch(this.type){case"doc-start":{Kc(t.start)!==-1?(yield*this.pop(),yield*this.step()):t.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":t.start.push(this.sourceToken);return}let n=this.startBlockValue(t);n?this.stack.push(n):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(t){if(this.type==="map-value-ind"){let n=Ts(this.peek(2)),o=to(n),r;t.end?(r=t.end,r.push(this.sourceToken),delete t.end):r=[this.sourceToken];let s={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:o,key:t,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=s}else yield*this.lineEnd(t)}*blockScalar(t){switch(this.type){case"space":case"comment":case"newline":t.props.push(this.sourceToken);return;case"scalar":if(t.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,n.value){let o="end"in n.value?n.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else if(n.sep)n.sep.push(this.sourceToken);else{if(this.atIndentedComment(n.start,t.indent)){let r=t.items[t.items.length-2]?.value?.end;if(Array.isArray(r)){Is(r,n.start),r.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return}if(this.indent>=t.indent){let o=!this.onKeyLine&&this.indent===t.indent,r=o&&(n.sep||n.explicitKey)&&this.type!=="seq-item-ind",s=[];if(r&&n.sep&&!n.value){let i=[];for(let a=0;a<n.sep.length;++a){let l=n.sep[a];switch(l.type){case"newline":i.push(a);break;case"space":break;case"comment":l.indent>t.indent&&(i.length=0);break;default:i.length=0}}i.length>=2&&(s=n.sep.splice(i[1]))}switch(this.type){case"anchor":case"tag":r||n.value?(s.push(this.sourceToken),t.items.push({start:s}),this.onKeyLine=!0):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"explicit-key-ind":!n.sep&&!n.explicitKey?(n.start.push(this.sourceToken),n.explicitKey=!0):r||n.value?(s.push(this.sourceToken),t.items.push({start:s,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(n.explicitKey)if(n.sep)if(n.value)t.items.push({start:[],key:null,sep:[this.sourceToken]});else if(ln(n.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:null,sep:[this.sourceToken]}]});else if(jc(n.key)&&!ln(n.sep,"newline")){let i=to(n.start),a=n.key,l=n.sep;l.push(this.sourceToken),delete n.key,delete n.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:a,sep:l}]})}else s.length>0?n.sep=n.sep.concat(s,this.sourceToken):n.sep.push(this.sourceToken);else if(ln(n.start,"newline"))Object.assign(n,{key:null,sep:[this.sourceToken]});else{let i=to(n.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]})}else n.sep?n.value||r?t.items.push({start:s,key:null,sep:[this.sourceToken]}):ln(n.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let i=this.flowScalar(this.type);r||n.value?(t.items.push({start:s,key:i,sep:[]}),this.onKeyLine=!0):n.sep?this.stack.push(i):(Object.assign(n,{key:i,sep:[]}),this.onKeyLine=!0);return}default:{let i=this.startBlockValue(t);if(i){if(i.type==="block-seq"){if(!n.explicitKey&&n.sep&&!ln(n.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else o&&t.items.push({start:s});this.stack.push(i);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(n.value){let o="end"in n.value?n.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(n.start,t.indent)){let r=t.items[t.items.length-2]?.value?.end;if(Array.isArray(r)){Is(r,n.start),r.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return;case"anchor":case"tag":if(n.value||this.indent<=t.indent)break;n.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==t.indent)break;n.value||ln(n.start,"seq-item-ind")?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return}if(this.indent>t.indent){let o=this.startBlockValue(t);if(o){this.stack.push(o);return}}yield*this.pop(),yield*this.step()}*flowCollection(t){let n=t.items[t.items.length-1];if(this.type==="flow-error-end"){let o;do yield*this.pop(),o=this.peek(1);while(o?.type==="flow-collection")}else if(t.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!n||n.sep?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return;case"map-value-ind":!n||n.value?t.items.push({start:[],key:null,sep:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!n||n.value?t.items.push({start:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let r=this.flowScalar(this.type);!n||n.value?t.items.push({start:[],key:r,sep:[]}):n.sep?this.stack.push(r):Object.assign(n,{key:r,sep:[]});return}case"flow-map-end":case"flow-seq-end":t.end.push(this.sourceToken);return}let o=this.startBlockValue(t);o?this.stack.push(o):(yield*this.pop(),yield*this.step())}else{let o=this.peek(2);if(o.type==="block-map"&&(this.type==="map-value-ind"&&o.indent===t.indent||this.type==="newline"&&!o.items[o.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&o.type!=="flow-collection"){let r=Ts(o),s=to(r);qc(t);let i=t.end.splice(1,t.end.length);i.push(this.sourceToken);let a={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:s,key:t,sep:i}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=a}else yield*this.lineEnd(t)}}flowScalar(t){if(this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}return{type:t,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(t){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;let n=Ts(t),o=to(n);return o.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;let n=Ts(t),o=to(n);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(t,n){return this.type!=="comment"||this.indent<=n?!1:t.every(o=>o.type==="newline"||o.type==="space")}*documentEnd(t){this.type!=="doc-mode"&&(t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(t){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function qh(e){let t=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||t&&new er||null,prettyErrors:t}}function Uc(e,t={}){let{lineCounter:n,prettyErrors:o}=qh(t),r=new tr(n?.addNewLine),s=new Jo(t),i=null;for(let a of s.compose(r.parse(e),!0,e.length))if(!i)i=a;else if(i.options.logLevel!=="silent"){i.errors.push(new xt(a.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return o&&n&&(i.errors.forEach(pa(e,n)),i.warnings.forEach(pa(e,n))),i}function Ea(e,t,n){let o;typeof t=="function"?o=t:n===void 0&&t&&typeof t=="object"&&(n=t);let r=Uc(e,n);if(!r)return null;if(r.warnings.forEach(s=>ls(r.options.logLevel,s)),r.errors.length>0){if(r.options.logLevel!=="silent")throw r.errors[0];r.errors=[]}return r.toJS(Object.assign({reviver:o},n))}var L=require("react/jsx-runtime"),$=require("react");function Te(e){if(typeof e=="string"||typeof e=="number")return""+e;let t="";if(Array.isArray(e))for(let n=0,o;n<e.length;n++)(o=Te(e[n]))!==""&&(t+=(t&&" ")+o);else for(let n in e)e[n]&&(t+=(t&&" ")+n);return t}var Uh={value:()=>{}};function En(){for(var e=0,t=arguments.length,n={},o;e<t;++e){if(!(o=arguments[e]+"")||o in n||/[\s.]/.test(o))throw new Error("illegal type: "+o);n[o]=[]}return new Ds(n)}function Ds(e){this._=e}function Yh(e,t){return e.trim().split(/^|\s+/).map(function(n){var o="",r=n.indexOf(".");if(r>=0&&(o=n.slice(r+1),n=n.slice(0,r)),n&&!t.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:o}})}Ds.prototype=En.prototype={constructor:Ds,on:function(e,t){var n=this._,o=Yh(e+"",n),r,s=-1,i=o.length;if(arguments.length<2){for(;++s<i;)if((r=(e=o[s]).type)&&(r=Wh(n[r],e.name)))return r;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++s<i;)if(r=(e=o[s]).type)n[r]=Yc(n[r],e.name,t);else if(t==null)for(r in n)n[r]=Yc(n[r],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new Ds(e)},call:function(e,t){if((r=arguments.length-2)>0)for(var n=new Array(r),o=0,r,s;o<r;++o)n[o]=arguments[o+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(s=this._[e],o=0,r=s.length;o<r;++o)s[o].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var o=this._[e],r=0,s=o.length;r<s;++r)o[r].value.apply(t,n)}};function Wh(e,t){for(var n=0,o=e.length,r;n<o;++n)if((r=e[n]).name===t)return r.value}function Yc(e,t,n){for(var o=0,r=e.length;o<r;++o)if(e[o].name===t){e[o]=Uh,e=e.slice(0,o).concat(e.slice(o+1));break}return n!=null&&e.push({name:t,value:n}),e}var Ca="http://www.w3.org/1999/xhtml",Wc={svg:"http://www.w3.org/2000/svg",xhtml:Ca,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function nr(e){var t=e+="",n=t.indexOf(":");return n>=0&&(t=e.slice(0,n))!=="xmlns"&&(e=e.slice(n+1)),Wc.hasOwnProperty(t)?{space:Wc[t],local:e}:e}function Xh(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===Ca&&t.documentElement.namespaceURI===Ca?t.createElement(e):t.createElementNS(n,e)}}function Gh(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function Xc(e){var t=nr(e);return(t.local?Gh:Xh)(t)}function Zh(){}function Ps(e){return e==null?Zh:function(){return this.querySelector(e)}}function Jh(e){typeof e!="function"&&(e=Ps(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var s=t[r],i=s.length,a=o[r]=new Array(i),l,c,f=0;f<i;++f)(l=s[f])&&(c=e.call(l,l.__data__,f,s))&&("__data__"in l&&(c.__data__=l.__data__),a[f]=c);return new nt(o,this._parents)}function Qh(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function em(){return[]}function Aa(e){return e==null?em:function(){return this.querySelectorAll(e)}}function tm(e){return function(){return Qh(e.apply(this,arguments))}}function nm(e){typeof e=="function"?e=tm(e):e=Aa(e);for(var t=this._groups,n=t.length,o=[],r=[],s=0;s<n;++s)for(var i=t[s],a=i.length,l,c=0;c<a;++c)(l=i[c])&&(o.push(e.call(l,l.__data__,c,i)),r.push(l));return new nt(o,r)}function Ta(e){return function(){return this.matches(e)}}function Gc(e){return function(t){return t.matches(e)}}var om=Array.prototype.find;function rm(e){return function(){return om.call(this.children,e)}}function sm(){return this.firstElementChild}function im(e){return this.select(e==null?sm:rm(typeof e=="function"?e:Gc(e)))}var am=Array.prototype.filter;function lm(){return Array.from(this.children)}function cm(e){return function(){return am.call(this.children,e)}}function um(e){return this.selectAll(e==null?lm:cm(typeof e=="function"?e:Gc(e)))}function dm(e){typeof e!="function"&&(e=Ta(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var s=t[r],i=s.length,a=o[r]=[],l,c=0;c<i;++c)(l=s[c])&&e.call(l,l.__data__,c,s)&&a.push(l);return new nt(o,this._parents)}function Zc(e){return new Array(e.length)}function fm(){return new nt(this._enter||this._groups.map(Zc),this._parents)}function Os(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}Os.prototype={constructor:Os,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function pm(e){return function(){return e}}function hm(e,t,n,o,r,s){for(var i=0,a,l=t.length,c=s.length;i<c;++i)(a=t[i])?(a.__data__=s[i],o[i]=a):n[i]=new Os(e,s[i]);for(;i<l;++i)(a=t[i])&&(r[i]=a)}function mm(e,t,n,o,r,s,i){var a,l,c=new Map,f=t.length,h=s.length,d=new Array(f),g;for(a=0;a<f;++a)(l=t[a])&&(d[a]=g=i.call(l,l.__data__,a,t)+"",c.has(g)?r[a]=l:c.set(g,l));for(a=0;a<h;++a)g=i.call(e,s[a],a,s)+"",(l=c.get(g))?(o[a]=l,l.__data__=s[a],c.delete(g)):n[a]=new Os(e,s[a]);for(a=0;a<f;++a)(l=t[a])&&c.get(d[a])===l&&(r[a]=l)}function gm(e){return e.__data__}function wm(e,t){if(!arguments.length)return Array.from(this,gm);var n=t?mm:hm,o=this._parents,r=this._groups;typeof e!="function"&&(e=pm(e));for(var s=r.length,i=new Array(s),a=new Array(s),l=new Array(s),c=0;c<s;++c){var f=o[c],h=r[c],d=h.length,g=ym(e.call(f,f&&f.__data__,c,o)),b=g.length,m=a[c]=new Array(b),y=i[c]=new Array(b),v=l[c]=new Array(d);n(f,h,m,y,v,g,t);for(var k=0,w=0,x,E;k<b;++k)if(x=m[k]){for(k>=w&&(w=k+1);!(E=y[w])&&++w<b;);x._next=E||null}}return i=new nt(i,o),i._enter=a,i._exit=l,i}function ym(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function bm(){return new nt(this._exit||this._groups.map(Zc),this._parents)}function vm(e,t,n){var o=this.enter(),r=this,s=this.exit();return typeof e=="function"?(o=e(o),o&&(o=o.selection())):o=o.append(e+""),t!=null&&(r=t(r),r&&(r=r.selection())),n==null?s.remove():n(s),o&&r?o.merge(r).order():r}function xm(e){for(var t=e.selection?e.selection():e,n=this._groups,o=t._groups,r=n.length,s=o.length,i=Math.min(r,s),a=new Array(r),l=0;l<i;++l)for(var c=n[l],f=o[l],h=c.length,d=a[l]=new Array(h),g,b=0;b<h;++b)(g=c[b]||f[b])&&(d[b]=g);for(;l<r;++l)a[l]=n[l];return new nt(a,this._parents)}function km(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var o=e[t],r=o.length-1,s=o[r],i;--r>=0;)(i=o[r])&&(s&&i.compareDocumentPosition(s)^4&&s.parentNode.insertBefore(i,s),s=i);return this}function Sm(e){e||(e=Nm);function t(h,d){return h&&d?e(h.__data__,d.__data__):!h-!d}for(var n=this._groups,o=n.length,r=new Array(o),s=0;s<o;++s){for(var i=n[s],a=i.length,l=r[s]=new Array(a),c,f=0;f<a;++f)(c=i[f])&&(l[f]=c);l.sort(t)}return new nt(r,this._parents).order()}function Nm(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function _m(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function Em(){return Array.from(this)}function Cm(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,s=o.length;r<s;++r){var i=o[r];if(i)return i}return null}function Mm(){let e=0;for(let t of this)++e;return e}function Am(){return!this.node()}function Tm(e){for(var t=this._groups,n=0,o=t.length;n<o;++n)for(var r=t[n],s=0,i=r.length,a;s<i;++s)(a=r[s])&&e.call(a,a.__data__,s,r);return this}function Im(e){return function(){this.removeAttribute(e)}}function Dm(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Om(e,t){return function(){this.setAttribute(e,t)}}function Pm(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function Rm(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function $m(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function Lm(e,t){var n=nr(e);if(arguments.length<2){var o=this.node();return n.local?o.getAttributeNS(n.space,n.local):o.getAttribute(n)}return this.each((t==null?n.local?Dm:Im:typeof t=="function"?n.local?$m:Rm:n.local?Pm:Om)(n,t))}function Jc(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function Hm(e){return function(){this.style.removeProperty(e)}}function zm(e,t,n){return function(){this.style.setProperty(e,t,n)}}function Bm(e,t,n){return function(){var o=t.apply(this,arguments);o==null?this.style.removeProperty(e):this.style.setProperty(e,o,n)}}function Vm(e,t,n){return arguments.length>1?this.each((t==null?Hm:typeof t=="function"?Bm:zm)(e,t,n??"")):Cn(this.node(),e)}function Cn(e,t){return e.style.getPropertyValue(t)||Jc(e).getComputedStyle(e,null).getPropertyValue(t)}function Fm(e){return function(){delete this[e]}}function Km(e,t){return function(){this[e]=t}}function qm(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function jm(e,t){return arguments.length>1?this.each((t==null?Fm:typeof t=="function"?qm:Km)(e,t)):this.node()[e]}function Qc(e){return e.trim().split(/^|\s+/)}function Ia(e){return e.classList||new eu(e)}function eu(e){this._node=e,this._names=Qc(e.getAttribute("class")||"")}eu.prototype={add:function(e){var t=this._names.indexOf(e);t<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function tu(e,t){for(var n=Ia(e),o=-1,r=t.length;++o<r;)n.add(t[o])}function nu(e,t){for(var n=Ia(e),o=-1,r=t.length;++o<r;)n.remove(t[o])}function Um(e){return function(){tu(this,e)}}function Ym(e){return function(){nu(this,e)}}function Wm(e,t){return function(){(t.apply(this,arguments)?tu:nu)(this,e)}}function Xm(e,t){var n=Qc(e+"");if(arguments.length<2){for(var o=Ia(this.node()),r=-1,s=n.length;++r<s;)if(!o.contains(n[r]))return!1;return!0}return this.each((typeof t=="function"?Wm:t?Um:Ym)(n,t))}function Gm(){this.textContent=""}function Zm(e){return function(){this.textContent=e}}function Jm(e){return function(){var t=e.apply(this,arguments);this.textContent=t??""}}function Qm(e){return arguments.length?this.each(e==null?Gm:(typeof e=="function"?Jm:Zm)(e)):this.node().textContent}function eg(){this.innerHTML=""}function tg(e){return function(){this.innerHTML=e}}function ng(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??""}}function og(e){return arguments.length?this.each(e==null?eg:(typeof e=="function"?ng:tg)(e)):this.node().innerHTML}function rg(){this.nextSibling&&this.parentNode.appendChild(this)}function sg(){return this.each(rg)}function ig(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function ag(){return this.each(ig)}function lg(e){var t=typeof e=="function"?e:Xc(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function cg(){return null}function ug(e,t){var n=typeof e=="function"?e:Xc(e),o=t==null?cg:typeof t=="function"?t:Ps(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),o.apply(this,arguments)||null)})}function dg(){var e=this.parentNode;e&&e.removeChild(this)}function fg(){return this.each(dg)}function pg(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function hg(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function mg(e){return this.select(e?hg:pg)}function gg(e){return arguments.length?this.property("__data__",e):this.node().__data__}function wg(e){return function(t){e.call(this,t,this.__data__)}}function yg(e){return e.trim().split(/^|\s+/).map(function(t){var n="",o=t.indexOf(".");return o>=0&&(n=t.slice(o+1),t=t.slice(0,o)),{type:t,name:n}})}function bg(e){return function(){var t=this.__on;if(t){for(var n=0,o=-1,r=t.length,s;n<r;++n)s=t[n],(!e.type||s.type===e.type)&&s.name===e.name?this.removeEventListener(s.type,s.listener,s.options):t[++o]=s;++o?t.length=o:delete this.__on}}}function vg(e,t,n){return function(){var o=this.__on,r,s=wg(t);if(o){for(var i=0,a=o.length;i<a;++i)if((r=o[i]).type===e.type&&r.name===e.name){this.removeEventListener(r.type,r.listener,r.options),this.addEventListener(r.type,r.listener=s,r.options=n),r.value=t;return}}this.addEventListener(e.type,s,n),r={type:e.type,name:e.name,value:t,listener:s,options:n},o?o.push(r):this.__on=[r]}}function xg(e,t,n){var o=yg(e+""),r,s=o.length,i;if(arguments.length<2){var a=this.node().__on;if(a){for(var l=0,c=a.length,f;l<c;++l)for(r=0,f=a[l];r<s;++r)if((i=o[r]).type===f.type&&i.name===f.name)return f.value}return}for(a=t?vg:bg,r=0;r<s;++r)this.each(a(o[r],t,n));return this}function ou(e,t,n){var o=Jc(e),r=o.CustomEvent;typeof r=="function"?r=new r(t,n):(r=o.document.createEvent("Event"),n?(r.initEvent(t,n.bubbles,n.cancelable),r.detail=n.detail):r.initEvent(t,!1,!1)),e.dispatchEvent(r)}function kg(e,t){return function(){return ou(this,e,t)}}function Sg(e,t){return function(){return ou(this,e,t.apply(this,arguments))}}function Ng(e,t){return this.each((typeof t=="function"?Sg:kg)(e,t))}function*_g(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,s=o.length,i;r<s;++r)(i=o[r])&&(yield i)}var ru=[null];function nt(e,t){this._groups=e,this._parents=t}function Mn(){return new nt([[document.documentElement]],ru)}function Eg(){return this}nt.prototype=Mn.prototype={constructor:nt,select:Jh,selectAll:nm,selectChild:im,selectChildren:um,filter:dm,data:wm,enter:fm,exit:bm,join:vm,merge:xm,selection:Eg,order:km,sort:Sm,call:_m,nodes:Em,node:Cm,size:Mm,empty:Am,each:Tm,attr:Lm,style:Vm,property:jm,classed:Xm,text:Qm,html:og,raise:sg,lower:ag,append:lg,insert:ug,remove:fg,clone:mg,datum:gg,on:xg,dispatch:Ng,[Symbol.iterator]:_g};function je(e){return typeof e=="string"?new nt([[document.querySelector(e)]],[document.documentElement]):new nt([[e]],ru)}var Cg=0;function Mg(){return new Ma}function Ma(){this._="@"+(++Cg).toString(36)}Ma.prototype=Mg.prototype={constructor:Ma,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function Ag(e){let t;for(;t=e.sourceEvent;)e=t;return e}function Je(e,t){if(e=Ag(e),t===void 0&&(t=e.currentTarget),t){var n=t.ownerSVGElement||t;if(n.createSVGPoint){var o=n.createSVGPoint();return o.x=e.clientX,o.y=e.clientY,o=o.matrixTransform(t.getScreenCTM().inverse()),[o.x,o.y]}if(t.getBoundingClientRect){var r=t.getBoundingClientRect();return[e.clientX-r.left-t.clientLeft,e.clientY-r.top-t.clientTop]}}return[e.pageX,e.pageY]}var Tg={passive:!1},or={capture:!0,passive:!1};function Da(e){e.stopImmediatePropagation()}function no(e){e.preventDefault(),e.stopImmediatePropagation()}function Pa(e){var t=e.document.documentElement,n=je(e).on("dragstart.drag",no,or);"onselectstart"in t?n.on("selectstart.drag",no,or):(t.__noselect=t.style.MozUserSelect,t.style.MozUserSelect="none")}function Ra(e,t){var n=e.document.documentElement,o=je(e).on("dragstart.drag",null);t&&(o.on("click.drag",no,or),setTimeout(function(){o.on("click.drag",null)},0)),"onselectstart"in n?o.on("selectstart.drag",null):(n.style.MozUserSelect=n.__noselect,delete n.__noselect)}var Rs=e=>()=>e;function Oa(e,{sourceEvent:t,subject:n,target:o,identifier:r,active:s,x:i,y:a,dx:l,dy:c,dispatch:f}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},subject:{value:n,enumerable:!0,configurable:!0},target:{value:o,enumerable:!0,configurable:!0},identifier:{value:r,enumerable:!0,configurable:!0},active:{value:s,enumerable:!0,configurable:!0},x:{value:i,enumerable:!0,configurable:!0},y:{value:a,enumerable:!0,configurable:!0},dx:{value:l,enumerable:!0,configurable:!0},dy:{value:c,enumerable:!0,configurable:!0},_:{value:f}})}Oa.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function Ig(e){return!e.ctrlKey&&!e.button}function Dg(){return this.parentNode}function Og(e,t){return t??{x:e.x,y:e.y}}function Pg(){return navigator.maxTouchPoints||"ontouchstart"in this}function $a(){var e=Ig,t=Dg,n=Og,o=Pg,r={},s=En("start","drag","end"),i=0,a,l,c,f,h=0;function d(x){x.on("mousedown.drag",g).filter(o).on("touchstart.drag",y).on("touchmove.drag",v,Tg).on("touchend.drag touchcancel.drag",k).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function g(x,E){if(!(f||!e.call(this,x,E))){var _=w(this,t.call(this,x,E),x,E,"mouse");_&&(je(x.view).on("mousemove.drag",b,or).on("mouseup.drag",m,or),Pa(x.view),Da(x),c=!1,a=x.clientX,l=x.clientY,_("start",x))}}function b(x){if(no(x),!c){var E=x.clientX-a,_=x.clientY-l;c=E*E+_*_>h}r.mouse("drag",x)}function m(x){je(x.view).on("mousemove.drag mouseup.drag",null),Ra(x.view,c),no(x),r.mouse("end",x)}function y(x,E){if(e.call(this,x,E)){var _=x.changedTouches,M=t.call(this,x,E),C=_.length,T,U;for(T=0;T<C;++T)(U=w(this,M,x,E,_[T].identifier,_[T]))&&(Da(x),U("start",x,_[T]))}}function v(x){var E=x.changedTouches,_=E.length,M,C;for(M=0;M<_;++M)(C=r[E[M].identifier])&&(no(x),C("drag",x,E[M]))}function k(x){var E=x.changedTouches,_=E.length,M,C;for(f&&clearTimeout(f),f=setTimeout(function(){f=null},500),M=0;M<_;++M)(C=r[E[M].identifier])&&(Da(x),C("end",x,E[M]))}function w(x,E,_,M,C,T){var U=s.copy(),z=Je(T||_,E),V,B,S;if((S=n.call(x,new Oa("beforestart",{sourceEvent:_,target:d,identifier:C,active:i,x:z[0],y:z[1],dx:0,dy:0,dispatch:U}),M))!=null)return V=S.x-z[0]||0,B=S.y-z[1]||0,function I(D,P,O){var R=z,j;switch(D){case"start":r[C]=I,j=i++;break;case"end":delete r[C],--i;case"drag":z=Je(O||P,E),j=i;break}U.call(D,x,new Oa(D,{sourceEvent:P,subject:S,target:d,identifier:C,active:j,x:z[0]+V,y:z[1]+B,dx:z[0]-R[0],dy:z[1]-R[1],dispatch:U}),M)}}return d.filter=function(x){return arguments.length?(e=typeof x=="function"?x:Rs(!!x),d):e},d.container=function(x){return arguments.length?(t=typeof x=="function"?x:Rs(x),d):t},d.subject=function(x){return arguments.length?(n=typeof x=="function"?x:Rs(x),d):n},d.touchable=function(x){return arguments.length?(o=typeof x=="function"?x:Rs(!!x),d):o},d.on=function(){var x=s.on.apply(s,arguments);return x===s?d:x},d.clickDistance=function(x){return arguments.length?(h=(x=+x)*x,d):Math.sqrt(h)},d}function io(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function ir(e,t){var n=Object.create(e.prototype);for(var o in t)n[o]=t[o];return n}function cn(){}var Dn=.7,so=1/Dn,oo="\\s*([+-]?\\d+)\\s*",rr="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Ht="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",Rg=/^#([0-9a-f]{3,8})$/,$g=new RegExp(`^rgb\\(${oo},${oo},${oo}\\)$`),Lg=new RegExp(`^rgb\\(${Ht},${Ht},${Ht}\\)$`),Hg=new RegExp(`^rgba\\(${oo},${oo},${oo},${rr}\\)$`),zg=new RegExp(`^rgba\\(${Ht},${Ht},${Ht},${rr}\\)$`),Bg=new RegExp(`^hsl\\(${rr},${Ht},${Ht}\\)$`),Vg=new RegExp(`^hsla\\(${rr},${Ht},${Ht},${rr}\\)$`),su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};io(cn,Xt,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:iu,formatHex:iu,formatHex8:Fg,formatHsl:Kg,formatRgb:au,toString:au});function iu(){return this.rgb().formatHex()}function Fg(){return this.rgb().formatHex8()}function Kg(){return gu(this).formatHsl()}function au(){return this.rgb().formatRgb()}function Xt(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=Rg.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?lu(t):n===3?new Be(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?$s(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?$s(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=$g.exec(e))?new Be(t[1],t[2],t[3],1):(t=Lg.exec(e))?new Be(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=Hg.exec(e))?$s(t[1],t[2],t[3],t[4]):(t=zg.exec(e))?$s(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=Bg.exec(e))?du(t[1],t[2]/100,t[3]/100,1):(t=Vg.exec(e))?du(t[1],t[2]/100,t[3]/100,t[4]):su.hasOwnProperty(e)?lu(su[e]):e==="transparent"?new Be(NaN,NaN,NaN,0):null}function lu(e){return new Be(e>>16&255,e>>8&255,e&255,1)}function $s(e,t,n,o){return o<=0&&(e=t=n=NaN),new Be(e,t,n,o)}function Fa(e){return e instanceof cn||(e=Xt(e)),e?(e=e.rgb(),new Be(e.r,e.g,e.b,e.opacity)):new Be}function ar(e,t,n,o){return arguments.length===1?Fa(e):new Be(e,t,n,o??1)}function Be(e,t,n,o){this.r=+e,this.g=+t,this.b=+n,this.opacity=+o}io(Be,ar,ir(cn,{brighter(e){return e=e==null?so:Math.pow(so,e),new Be(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?Dn:Math.pow(Dn,e),new Be(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new Be(Tn(this.r),Tn(this.g),Tn(this.b),Hs(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:cu,formatHex:cu,formatHex8:qg,formatRgb:uu,toString:uu}));function cu(){return`#${An(this.r)}${An(this.g)}${An(this.b)}`}function qg(){return`#${An(this.r)}${An(this.g)}${An(this.b)}${An((isNaN(this.opacity)?1:this.opacity)*255)}`}function uu(){let e=Hs(this.opacity);return`${e===1?"rgb(":"rgba("}${Tn(this.r)}, ${Tn(this.g)}, ${Tn(this.b)}${e===1?")":`, ${e})`}`}function Hs(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function Tn(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function An(e){return e=Tn(e),(e<16?"0":"")+e.toString(16)}function du(e,t,n,o){return o<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new St(e,t,n,o)}function gu(e){if(e instanceof St)return new St(e.h,e.s,e.l,e.opacity);if(e instanceof cn||(e=Xt(e)),!e)return new St;if(e instanceof St)return e;e=e.rgb();var t=e.r/255,n=e.g/255,o=e.b/255,r=Math.min(t,n,o),s=Math.max(t,n,o),i=NaN,a=s-r,l=(s+r)/2;return a?(t===s?i=(n-o)/a+(n<o)*6:n===s?i=(o-t)/a+2:i=(t-n)/a+4,a/=l<.5?s+r:2-s-r,i*=60):a=l>0&&l<1?0:i,new St(i,a,l,e.opacity)}function Bs(e,t,n,o){return arguments.length===1?gu(e):new St(e,t,n,o??1)}function St(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}io(St,Bs,ir(cn,{brighter(e){return e=e==null?so:Math.pow(so,e),new St(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Dn:Math.pow(Dn,e),new St(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,o=n+(n<.5?n:1-n)*t,r=2*n-o;return new Be(La(e>=240?e-240:e+120,r,o),La(e,r,o),La(e<120?e+240:e-120,r,o),this.opacity)},clamp(){return new St(fu(this.h),Ls(this.s),Ls(this.l),Hs(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=Hs(this.opacity);return`${e===1?"hsl(":"hsla("}${fu(this.h)}, ${Ls(this.s)*100}%, ${Ls(this.l)*100}%${e===1?")":`, ${e})`}`}}));function fu(e){return e=(e||0)%360,e<0?e+360:e}function Ls(e){return Math.max(0,Math.min(1,e||0))}function La(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}var wu=Math.PI/180,yu=180/Math.PI,zs=18,bu=.96422,vu=1,xu=.82521,ku=4/29,ro=6/29,Su=3*ro*ro,jg=ro*ro*ro;function Nu(e){if(e instanceof zt)return new zt(e.l,e.a,e.b,e.opacity);if(e instanceof Wt)return Eu(e);e instanceof Be||(e=Fa(e));var t=Va(e.r),n=Va(e.g),o=Va(e.b),r=Ha((.2225045*t+.7168786*n+.0606169*o)/vu),s,i;return t===n&&n===o?s=i=r:(s=Ha((.4360747*t+.3850649*n+.1430804*o)/bu),i=Ha((.0139322*t+.0971045*n+.7141733*o)/xu)),new zt(116*r-16,500*(s-r),200*(r-i),e.opacity)}function _u(e,t,n,o){return arguments.length===1?Nu(e):new zt(e,t,n,o??1)}function zt(e,t,n,o){this.l=+e,this.a=+t,this.b=+n,this.opacity=+o}io(zt,_u,ir(cn,{brighter(e){return new zt(this.l+zs*(e??1),this.a,this.b,this.opacity)},darker(e){return new zt(this.l-zs*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=bu*za(t),e=vu*za(e),n=xu*za(n),new Be(Ba(3.1338561*t-1.6168667*e-.4906146*n),Ba(-.9787684*t+1.9161415*e+.033454*n),Ba(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function Ha(e){return e>jg?Math.pow(e,1/3):e/Su+ku}function za(e){return e>ro?e*e*e:Su*(e-ku)}function Ba(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function Va(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function Ug(e){if(e instanceof Wt)return new Wt(e.h,e.c,e.l,e.opacity);if(e instanceof zt||(e=Nu(e)),e.a===0&&e.b===0)return new Wt(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*yu;return new Wt(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function Vs(e,t,n,o){return arguments.length===1?Ug(e):new Wt(e,t,n,o??1)}function Wt(e,t,n,o){this.h=+e,this.c=+t,this.l=+n,this.opacity=+o}function Eu(e){if(isNaN(e.h))return new zt(e.l,0,0,e.opacity);var t=e.h*wu;return new zt(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}io(Wt,Vs,ir(cn,{brighter(e){return new Wt(this.h,this.c,this.l+zs*(e??1),this.opacity)},darker(e){return new Wt(this.h,this.c,this.l-zs*(e??1),this.opacity)},rgb(){return Eu(this).rgb()}}));var Cu=-.14861,Ka=1.78277,qa=-.29227,Fs=-.90649,sr=1.97294,pu=sr*Fs,hu=sr*Ka,mu=Ka*qa-Fs*Cu;function Yg(e){if(e instanceof In)return new In(e.h,e.s,e.l,e.opacity);e instanceof Be||(e=Fa(e));var t=e.r/255,n=e.g/255,o=e.b/255,r=(mu*o+pu*t-hu*n)/(mu+pu-hu),s=o-r,i=(sr*(n-r)-qa*s)/Fs,a=Math.sqrt(i*i+s*s)/(sr*r*(1-r)),l=a?Math.atan2(i,s)*yu-120:NaN;return new In(l<0?l+360:l,a,r,e.opacity)}function Ks(e,t,n,o){return arguments.length===1?Yg(e):new In(e,t,n,o??1)}function In(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}io(In,Ks,ir(cn,{brighter(e){return e=e==null?so:Math.pow(so,e),new In(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Dn:Math.pow(Dn,e),new In(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*wu,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),o=Math.cos(e),r=Math.sin(e);return new Be(255*(t+n*(Cu*o+Ka*r)),255*(t+n*(qa*o+Fs*r)),255*(t+n*(sr*o)),this.opacity)}}));function Tu(e,t,n,o,r){var s=e*e,i=s*e;return((1-3*e+3*s-i)*t+(4-6*s+3*i)*n+(1+3*e+3*s-3*i)*o+i*r)/6}function Wg(e){var t=e.length-1;return function(n){var o=n<=0?n=0:n>=1?(n=1,t-1):Math.floor(n*t),r=e[o],s=e[o+1],i=o>0?e[o-1]:2*r-s,a=o<t-1?e[o+2]:2*s-r;return Tu((n-o/t)*t,i,r,s,a)}}function Xg(e){var t=e.length;return function(n){var o=Math.floor(((n%=1)<0?++n:n)*t),r=e[(o+t-1)%t],s=e[o%t],i=e[(o+1)%t],a=e[(o+2)%t];return Tu((n-o/t)*t,r,s,i,a)}}var js=e=>()=>e;function Iu(e,t){return function(n){return e+n*t}}function Gg(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(o){return Math.pow(e+o*t,n)}}function Wa(e,t){var n=t-e;return n?Iu(e,n>180||n<-180?n-360*Math.round(n/360):n):js(isNaN(e)?t:e)}function Zg(e){return(e=+e)==1?Qe:function(t,n){return n-t?Gg(t,n,e):js(isNaN(t)?n:t)}}function Qe(e,t){var n=t-e;return n?Iu(e,n):js(isNaN(e)?t:e)}var lr=(function e(t){var n=Zg(t);function o(r,s){var i=n((r=ar(r)).r,(s=ar(s)).r),a=n(r.g,s.g),l=n(r.b,s.b),c=Qe(r.opacity,s.opacity);return function(f){return r.r=i(f),r.g=a(f),r.b=l(f),r.opacity=c(f),r+""}}return o.gamma=e,o})(1);function Du(e){return function(t){var n=t.length,o=new Array(n),r=new Array(n),s=new Array(n),i,a;for(i=0;i<n;++i)a=ar(t[i]),o[i]=a.r||0,r[i]=a.g||0,s[i]=a.b||0;return o=e(o),r=e(r),s=e(s),a.opacity=1,function(l){return a.r=o(l),a.g=r(l),a.b=s(l),a+""}}}var eE=Du(Wg),tE=Du(Xg);function Jg(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,o=t.slice(),r;return function(s){for(r=0;r<n;++r)o[r]=e[r]*(1-s)+t[r]*s;return o}}function Qg(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ew(e,t){var n=t?t.length:0,o=e?Math.min(n,e.length):0,r=new Array(o),s=new Array(n),i;for(i=0;i<o;++i)r[i]=ao(e[i],t[i]);for(;i<n;++i)s[i]=t[i];return function(a){for(i=0;i<o;++i)s[i]=r[i](a);return s}}function tw(e,t){var n=new Date;return e=+e,t=+t,function(o){return n.setTime(e*(1-o)+t*o),n}}function Nt(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function nw(e,t){var n={},o={},r;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(r in t)r in e?n[r]=ao(e[r],t[r]):o[r]=t[r];return function(s){for(r in n)o[r]=n[r](s);return o}}var Ua=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,ja=new RegExp(Ua.source,"g");function ow(e){return function(){return e}}function rw(e){return function(t){return e(t)+""}}function Xa(e,t){var n=Ua.lastIndex=ja.lastIndex=0,o,r,s,i=-1,a=[],l=[];for(e=e+"",t=t+"";(o=Ua.exec(e))&&(r=ja.exec(t));)(s=r.index)>n&&(s=t.slice(n,s),a[i]?a[i]+=s:a[++i]=s),(o=o[0])===(r=r[0])?a[i]?a[i]+=r:a[++i]=r:(a[++i]=null,l.push({i,x:Nt(o,r)})),n=ja.lastIndex;return n<t.length&&(s=t.slice(n),a[i]?a[i]+=s:a[++i]=s),a.length<2?l[0]?rw(l[0].x):ow(t):(t=l.length,function(c){for(var f=0,h;f<t;++f)a[(h=l[f]).i]=h.x(c);return a.join("")})}function ao(e,t){var n=typeof t,o;return t==null||n==="boolean"?js(t):(n==="number"?Nt:n==="string"?(o=Xt(t))?(t=o,lr):Xa:t instanceof Xt?lr:t instanceof Date?tw:Qg(t)?Jg:Array.isArray(t)?ew:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?nw:Nt)(e,t)}var Mu=180/Math.PI,Ya={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function Ou(e,t,n,o,r,s){var i,a,l;return(i=Math.sqrt(e*e+t*t))&&(e/=i,t/=i),(l=e*n+t*o)&&(n-=e*l,o-=t*l),(a=Math.sqrt(n*n+o*o))&&(n/=a,o/=a,l/=a),e*o<t*n&&(e=-e,t=-t,l=-l,i=-i),{translateX:r,translateY:s,rotate:Math.atan2(t,e)*Mu,skewX:Math.atan(l)*Mu,scaleX:i,scaleY:a}}var qs;function sw(e){let t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?Ya:Ou(t.a,t.b,t.c,t.d,t.e,t.f)}function iw(e){return e==null||(qs||(qs=document.createElementNS("http://www.w3.org/2000/svg","g")),qs.setAttribute("transform",e),!(e=qs.transform.baseVal.consolidate()))?Ya:(e=e.matrix,Ou(e.a,e.b,e.c,e.d,e.e,e.f))}function Pu(e,t,n,o){function r(c){return c.length?c.pop()+" ":""}function s(c,f,h,d,g,b){if(c!==h||f!==d){var m=g.push("translate(",null,t,null,n);b.push({i:m-4,x:Nt(c,h)},{i:m-2,x:Nt(f,d)})}else(h||d)&&g.push("translate("+h+t+d+n)}function i(c,f,h,d){c!==f?(c-f>180?f+=360:f-c>180&&(c+=360),d.push({i:h.push(r(h)+"rotate(",null,o)-2,x:Nt(c,f)})):f&&h.push(r(h)+"rotate("+f+o)}function a(c,f,h,d){c!==f?d.push({i:h.push(r(h)+"skewX(",null,o)-2,x:Nt(c,f)}):f&&h.push(r(h)+"skewX("+f+o)}function l(c,f,h,d,g,b){if(c!==h||f!==d){var m=g.push(r(g)+"scale(",null,",",null,")");b.push({i:m-4,x:Nt(c,h)},{i:m-2,x:Nt(f,d)})}else(h!==1||d!==1)&&g.push(r(g)+"scale("+h+","+d+")")}return function(c,f){var h=[],d=[];return c=e(c),f=e(f),s(c.translateX,c.translateY,f.translateX,f.translateY,h,d),i(c.rotate,f.rotate,h,d),a(c.skewX,f.skewX,h,d),l(c.scaleX,c.scaleY,f.scaleX,f.scaleY,h,d),c=f=null,function(g){for(var b=-1,m=d.length,y;++b<m;)h[(y=d[b]).i]=y.x(g);return h.join("")}}}var Ru=Pu(sw,"px, ","px)","deg)"),$u=Pu(iw,", ",")",")"),aw=1e-12;function Au(e){return((e=Math.exp(e))+1/e)/2}function lw(e){return((e=Math.exp(e))-1/e)/2}function cw(e){return((e=Math.exp(2*e))-1)/(e+1)}var lo=(function e(t,n,o){function r(s,i){var a=s[0],l=s[1],c=s[2],f=i[0],h=i[1],d=i[2],g=f-a,b=h-l,m=g*g+b*b,y,v;if(m<aw)v=Math.log(d/c)/t,y=function(M){return[a+M*g,l+M*b,c*Math.exp(t*M*v)]};else{var k=Math.sqrt(m),w=(d*d-c*c+o*m)/(2*c*n*k),x=(d*d-c*c-o*m)/(2*d*n*k),E=Math.log(Math.sqrt(w*w+1)-w),_=Math.log(Math.sqrt(x*x+1)-x);v=(_-E)/t,y=function(M){var C=M*v,T=Au(E),U=c/(n*k)*(T*cw(t*C+E)-lw(E));return[a+U*g,l+U*b,c*T/Au(t*C+E)]}}return y.duration=Math.abs(v)*1e3*t/Math.SQRT2,y}return r.rho=function(s){var i=Math.max(.001,+s),a=i*i,l=a*a;return e(i,a,l)},r})(Math.SQRT2,2,4);function Lu(e){return function(t,n){var o=e((t=Bs(t)).h,(n=Bs(n)).h),r=Qe(t.s,n.s),s=Qe(t.l,n.l),i=Qe(t.opacity,n.opacity);return function(a){return t.h=o(a),t.s=r(a),t.l=s(a),t.opacity=i(a),t+""}}}var nE=Lu(Wa),oE=Lu(Qe);function Hu(e){return function(t,n){var o=e((t=Vs(t)).h,(n=Vs(n)).h),r=Qe(t.c,n.c),s=Qe(t.l,n.l),i=Qe(t.opacity,n.opacity);return function(a){return t.h=o(a),t.c=r(a),t.l=s(a),t.opacity=i(a),t+""}}}var rE=Hu(Wa),sE=Hu(Qe);function zu(e){return(function t(n){n=+n;function o(r,s){var i=e((r=Ks(r)).h,(s=Ks(s)).h),a=Qe(r.s,s.s),l=Qe(r.l,s.l),c=Qe(r.opacity,s.opacity);return function(f){return r.h=i(f),r.s=a(f),r.l=l(Math.pow(f,n)),r.opacity=c(f),r+""}}return o.gamma=t,o})(1)}var iE=zu(Wa),aE=zu(Qe);var co=0,ur=0,cr=0,Vu=1e3,Us,dr,Ys=0,On=0,Xs=0,fr=typeof performance=="object"&&performance.now?performance:Date,Fu=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function Gs(){return On||(Fu(uw),On=fr.now()+Xs)}function uw(){On=0}function Ws(){this._call=this._time=this._next=null}Ws.prototype=Za.prototype={constructor:Ws,restart:function(e,t,n){if(typeof e!="function")throw new TypeError("callback is not a function");n=(n==null?Gs():+n)+(t==null?0:+t),!this._next&&dr!==this&&(dr?dr._next=this:Us=this,dr=this),this._call=e,this._time=n,Ga()},stop:function(){this._call&&(this._call=null,this._time=1/0,Ga())}};function Za(e,t,n){var o=new Ws;return o.restart(e,t,n),o}function dw(){Gs(),++co;for(var e=Us,t;e;)(t=On-e._time)>=0&&e._call.call(void 0,t),e=e._next;--co}function Bu(){On=(Ys=fr.now())+Xs,co=ur=0;try{dw()}finally{co=0,pw(),On=0}}function fw(){var e=fr.now(),t=e-Ys;t>Vu&&(Xs-=t,Ys=e)}function pw(){for(var e,t=Us,n,o=1/0;t;)t._call?(o>t._time&&(o=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:Us=n);dr=e,Ga(o)}function Ga(e){if(!co){ur&&(ur=clearTimeout(ur));var t=e-On;t>24?(e<1/0&&(ur=setTimeout(Bu,Math.ceil(e-fr.now()-Xs)+1)),cr&&(cr=clearInterval(cr))):(cr||(Ys=fr.now(),cr=setInterval(fw,Vu)),co=1,Fu(Bu))}}function Ja(e,t,n){var o=new Ws;return t=t==null?0:+t,o.restart(r=>{o.stop(),e(r+t)},t,n),o}function qu(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var Qa=3,uE=(function e(t){t=+t;function n(o){return Math.pow(o,t)}return n.exponent=e,n})(Qa),dE=(function e(t){t=+t;function n(o){return 1-Math.pow(1-o,t)}return n.exponent=e,n})(Qa),fE=(function e(t){t=+t;function n(o){return((o*=2)<=1?Math.pow(o,t):2-Math.pow(2-o,t))/2}return n.exponent=e,n})(Qa),hw=Math.PI,pE=hw/2;function Zs(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var Ku=4/11,hE=6/11,mE=8/11,gE=3/4,wE=9/11,yE=10/11,bE=15/16,vE=21/22,xE=63/64,kE=1/Ku/Ku;var el=1.70158,SE=(function e(t){t=+t;function n(o){return(o=+o)*o*(t*(o-1)+o)}return n.overshoot=e,n})(el),NE=(function e(t){t=+t;function n(o){return--o*o*((o+1)*t+o)+1}return n.overshoot=e,n})(el),_E=(function e(t){t=+t;function n(o){return((o*=2)<1?o*o*((t+1)*o-t):(o-=2)*o*((t+1)*o+t)+2)/2}return n.overshoot=e,n})(el),uo=2*Math.PI,tl=1,nl=.3,EE=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=uo);function r(s){return t*Zs(- --s)*Math.sin((o-s)/n)}return r.amplitude=function(s){return e(s,n*uo)},r.period=function(s){return e(t,s)},r})(tl,nl),CE=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=uo);function r(s){return 1-t*Zs(s=+s)*Math.sin((s+o)/n)}return r.amplitude=function(s){return e(s,n*uo)},r.period=function(s){return e(t,s)},r})(tl,nl),ME=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=uo);function r(s){return((s=s*2-1)<0?t*Zs(-s)*Math.sin((o-s)/n):2-t*Zs(s)*Math.sin((o+s)/n))/2}return r.amplitude=function(s){return e(s,n*uo)},r.period=function(s){return e(t,s)},r})(tl,nl);var mw=En("start","end","cancel","interrupt"),gw=[],Yu=0,ju=1,ol=2,Js=3,Uu=4,rl=5,Qs=6;function ei(e,t,n,o,r,s){var i=e.__transition;if(!i)e.__transition={};else if(n in i)return;ww(e,n,{name:t,index:o,group:r,on:mw,tween:gw,time:s.time,delay:s.delay,duration:s.duration,ease:s.ease,timer:null,state:Yu})}function sl(e,t){var n=_t(e,t);if(n.state>Yu)throw new Error("too late; already scheduled");return n}function Bt(e,t){var n=_t(e,t);if(n.state>Js)throw new Error("too late; already running");return n}function _t(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw new Error("transition not found");return n}function ww(e,t,n){var o=e.__transition,r;o[t]=n,n.timer=Za(s,0,n.time);function s(c){n.state=ju,n.timer.restart(i,n.delay,n.time),n.delay<=c&&i(c-n.delay)}function i(c){var f,h,d,g;if(n.state!==ju)return l();for(f in o)if(g=o[f],g.name===n.name){if(g.state===Js)return Ja(i);g.state===Uu?(g.state=Qs,g.timer.stop(),g.on.call("interrupt",e,e.__data__,g.index,g.group),delete o[f]):+f<t&&(g.state=Qs,g.timer.stop(),g.on.call("cancel",e,e.__data__,g.index,g.group),delete o[f])}if(Ja(function(){n.state===Js&&(n.state=Uu,n.timer.restart(a,n.delay,n.time),a(c))}),n.state=ol,n.on.call("start",e,e.__data__,n.index,n.group),n.state===ol){for(n.state=Js,r=new Array(d=n.tween.length),f=0,h=-1;f<d;++f)(g=n.tween[f].value.call(e,e.__data__,n.index,n.group))&&(r[++h]=g);r.length=h+1}}function a(c){for(var f=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=rl,1),h=-1,d=r.length;++h<d;)r[h].call(e,f);n.state===rl&&(n.on.call("end",e,e.__data__,n.index,n.group),l())}function l(){n.state=Qs,n.timer.stop(),delete o[t];for(var c in o)return;delete e.__transition}}function pr(e,t){var n=e.__transition,o,r,s=!0,i;if(n){t=t==null?null:t+"";for(i in n){if((o=n[i]).name!==t){s=!1;continue}r=o.state>ol&&o.state<rl,o.state=Qs,o.timer.stop(),o.on.call(r?"interrupt":"cancel",e,e.__data__,o.index,o.group),delete n[i]}s&&delete e.__transition}}function yw(e){return this.each(function(){pr(this,e)})}function bw(e,t){var n,o;return function(){var r=Bt(this,e),s=r.tween;if(s!==n){o=n=s;for(var i=0,a=o.length;i<a;++i)if(o[i].name===t){o=o.slice(),o.splice(i,1);break}}r.tween=o}}function vw(e,t,n){var o,r;if(typeof n!="function")throw new Error;return function(){var s=Bt(this,e),i=s.tween;if(i!==o){r=(o=i).slice();for(var a={name:t,value:n},l=0,c=r.length;l<c;++l)if(r[l].name===t){r[l]=a;break}l===c&&r.push(a)}s.tween=r}}function xw(e,t){var n=this._id;if(e+="",arguments.length<2){for(var o=_t(this.node(),n).tween,r=0,s=o.length,i;r<s;++r)if((i=o[r]).name===e)return i.value;return null}return this.each((t==null?bw:vw)(n,e,t))}function il(e,t,n){var o=e._id;return e.each(function(){var r=Bt(this,o);(r.value||(r.value={}))[t]=n.apply(this,arguments)}),function(r){return _t(r,o).value[t]}}function Wu(e,t){var n;return(typeof t=="number"?Nt:t instanceof Xt?lr:(n=Xt(t))?(t=n,lr):Xa)(e,t)}function kw(e){return function(){this.removeAttribute(e)}}function Sw(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Nw(e,t,n){var o,r=n+"",s;return function(){var i=this.getAttribute(e);return i===r?null:i===o?s:s=t(o=i,n)}}function _w(e,t,n){var o,r=n+"",s;return function(){var i=this.getAttributeNS(e.space,e.local);return i===r?null:i===o?s:s=t(o=i,n)}}function Ew(e,t,n){var o,r,s;return function(){var i,a=n(this),l;return a==null?void this.removeAttribute(e):(i=this.getAttribute(e),l=a+"",i===l?null:i===o&&l===r?s:(r=l,s=t(o=i,a)))}}function Cw(e,t,n){var o,r,s;return function(){var i,a=n(this),l;return a==null?void this.removeAttributeNS(e.space,e.local):(i=this.getAttributeNS(e.space,e.local),l=a+"",i===l?null:i===o&&l===r?s:(r=l,s=t(o=i,a)))}}function Mw(e,t){var n=nr(e),o=n==="transform"?$u:Wu;return this.attrTween(e,typeof t=="function"?(n.local?Cw:Ew)(n,o,il(this,"attr."+e,t)):t==null?(n.local?Sw:kw)(n):(n.local?_w:Nw)(n,o,t))}function Aw(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function Tw(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function Iw(e,t){var n,o;function r(){var s=t.apply(this,arguments);return s!==o&&(n=(o=s)&&Tw(e,s)),n}return r._value=t,r}function Dw(e,t){var n,o;function r(){var s=t.apply(this,arguments);return s!==o&&(n=(o=s)&&Aw(e,s)),n}return r._value=t,r}function Ow(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!="function")throw new Error;var o=nr(e);return this.tween(n,(o.local?Iw:Dw)(o,t))}function Pw(e,t){return function(){sl(this,e).delay=+t.apply(this,arguments)}}function Rw(e,t){return t=+t,function(){sl(this,e).delay=t}}function $w(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?Pw:Rw)(t,e)):_t(this.node(),t).delay}function Lw(e,t){return function(){Bt(this,e).duration=+t.apply(this,arguments)}}function Hw(e,t){return t=+t,function(){Bt(this,e).duration=t}}function zw(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?Lw:Hw)(t,e)):_t(this.node(),t).duration}function Bw(e,t){if(typeof t!="function")throw new Error;return function(){Bt(this,e).ease=t}}function Vw(e){var t=this._id;return arguments.length?this.each(Bw(t,e)):_t(this.node(),t).ease}function Fw(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!="function")throw new Error;Bt(this,e).ease=n}}function Kw(e){if(typeof e!="function")throw new Error;return this.each(Fw(this._id,e))}function qw(e){typeof e!="function"&&(e=Ta(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var s=t[r],i=s.length,a=o[r]=[],l,c=0;c<i;++c)(l=s[c])&&e.call(l,l.__data__,c,s)&&a.push(l);return new Zt(o,this._parents,this._name,this._id)}function jw(e){if(e._id!==this._id)throw new Error;for(var t=this._groups,n=e._groups,o=t.length,r=n.length,s=Math.min(o,r),i=new Array(o),a=0;a<s;++a)for(var l=t[a],c=n[a],f=l.length,h=i[a]=new Array(f),d,g=0;g<f;++g)(d=l[g]||c[g])&&(h[g]=d);for(;a<o;++a)i[a]=t[a];return new Zt(i,this._parents,this._name,this._id)}function Uw(e){return(e+"").trim().split(/^|\s+/).every(function(t){var n=t.indexOf(".");return n>=0&&(t=t.slice(0,n)),!t||t==="start"})}function Yw(e,t,n){var o,r,s=Uw(t)?sl:Bt;return function(){var i=s(this,e),a=i.on;a!==o&&(r=(o=a).copy()).on(t,n),i.on=r}}function Ww(e,t){var n=this._id;return arguments.length<2?_t(this.node(),n).on.on(e):this.each(Yw(n,e,t))}function Xw(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function Gw(){return this.on("end.remove",Xw(this._id))}function Zw(e){var t=this._name,n=this._id;typeof e!="function"&&(e=Ps(e));for(var o=this._groups,r=o.length,s=new Array(r),i=0;i<r;++i)for(var a=o[i],l=a.length,c=s[i]=new Array(l),f,h,d=0;d<l;++d)(f=a[d])&&(h=e.call(f,f.__data__,d,a))&&("__data__"in f&&(h.__data__=f.__data__),c[d]=h,ei(c[d],t,n,d,c,_t(f,n)));return new Zt(s,this._parents,t,n)}function Jw(e){var t=this._name,n=this._id;typeof e!="function"&&(e=Aa(e));for(var o=this._groups,r=o.length,s=[],i=[],a=0;a<r;++a)for(var l=o[a],c=l.length,f,h=0;h<c;++h)if(f=l[h]){for(var d=e.call(f,f.__data__,h,l),g,b=_t(f,n),m=0,y=d.length;m<y;++m)(g=d[m])&&ei(g,t,n,m,d,b);s.push(d),i.push(f)}return new Zt(s,i,t,n)}var Qw=Mn.prototype.constructor;function ey(){return new Qw(this._groups,this._parents)}function ty(e,t){var n,o,r;return function(){var s=Cn(this,e),i=(this.style.removeProperty(e),Cn(this,e));return s===i?null:s===n&&i===o?r:r=t(n=s,o=i)}}function Xu(e){return function(){this.style.removeProperty(e)}}function ny(e,t,n){var o,r=n+"",s;return function(){var i=Cn(this,e);return i===r?null:i===o?s:s=t(o=i,n)}}function oy(e,t,n){var o,r,s;return function(){var i=Cn(this,e),a=n(this),l=a+"";return a==null&&(l=a=(this.style.removeProperty(e),Cn(this,e))),i===l?null:i===o&&l===r?s:(r=l,s=t(o=i,a))}}function ry(e,t){var n,o,r,s="style."+t,i="end."+s,a;return function(){var l=Bt(this,e),c=l.on,f=l.value[s]==null?a||(a=Xu(t)):void 0;(c!==n||r!==f)&&(o=(n=c).copy()).on(i,r=f),l.on=o}}function sy(e,t,n){var o=(e+="")=="transform"?Ru:Wu;return t==null?this.styleTween(e,ty(e,o)).on("end.style."+e,Xu(e)):typeof t=="function"?this.styleTween(e,oy(e,o,il(this,"style."+e,t))).each(ry(this._id,e)):this.styleTween(e,ny(e,o,t),n).on("end.style."+e,null)}function iy(e,t,n){return function(o){this.style.setProperty(e,t.call(this,o),n)}}function ay(e,t,n){var o,r;function s(){var i=t.apply(this,arguments);return i!==r&&(o=(r=i)&&iy(e,i,n)),o}return s._value=t,s}function ly(e,t,n){var o="style."+(e+="");if(arguments.length<2)return(o=this.tween(o))&&o._value;if(t==null)return this.tween(o,null);if(typeof t!="function")throw new Error;return this.tween(o,ay(e,t,n??""))}function cy(e){return function(){this.textContent=e}}function uy(e){return function(){var t=e(this);this.textContent=t??""}}function dy(e){return this.tween("text",typeof e=="function"?uy(il(this,"text",e)):cy(e==null?"":e+""))}function fy(e){return function(t){this.textContent=e.call(this,t)}}function py(e){var t,n;function o(){var r=e.apply(this,arguments);return r!==n&&(t=(n=r)&&fy(r)),t}return o._value=e,o}function hy(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;return this.tween(t,py(e))}function my(){for(var e=this._name,t=this._id,n=Gu(),o=this._groups,r=o.length,s=0;s<r;++s)for(var i=o[s],a=i.length,l,c=0;c<a;++c)if(l=i[c]){var f=_t(l,t);ei(l,e,n,c,i,{time:f.time+f.delay+f.duration,delay:0,duration:f.duration,ease:f.ease})}return new Zt(o,this._parents,e,n)}function gy(){var e,t,n=this,o=n._id,r=n.size();return new Promise(function(s,i){var a={value:i},l={value:function(){--r===0&&s()}};n.each(function(){var c=Bt(this,o),f=c.on;f!==e&&(t=(e=f).copy(),t._.cancel.push(a),t._.interrupt.push(a),t._.end.push(l)),c.on=t}),r===0&&s()})}var wy=0;function Zt(e,t,n,o){this._groups=e,this._parents=t,this._name=n,this._id=o}function yy(e){return Mn().transition(e)}function Gu(){return++wy}var Gt=Mn.prototype;Zt.prototype=yy.prototype={constructor:Zt,select:Zw,selectAll:Jw,selectChild:Gt.selectChild,selectChildren:Gt.selectChildren,filter:qw,merge:jw,selection:ey,transition:my,call:Gt.call,nodes:Gt.nodes,node:Gt.node,size:Gt.size,empty:Gt.empty,each:Gt.each,on:Ww,attr:Mw,attrTween:Ow,style:sy,styleTween:ly,text:dy,textTween:hy,remove:Gw,tween:xw,delay:$w,duration:zw,ease:Vw,easeVarying:Kw,end:gy,[Symbol.iterator]:Gt[Symbol.iterator]};var by={time:null,delay:0,duration:250,ease:qu};function vy(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw new Error(`transition ${t} not found`);return n}function xy(e){var t,n;e instanceof Zt?(t=e._id,e=e._name):(t=Gu(),(n=by).time=Gs(),e=e==null?null:e+"");for(var o=this._groups,r=o.length,s=0;s<r;++s)for(var i=o[s],a=i.length,l,c=0;c<a;++c)(l=i[c])&&ei(l,e,t,c,i,n||vy(l,t));return new Zt(o,this._parents,e,t)}Mn.prototype.interrupt=yw;Mn.prototype.transition=xy;var ti=e=>()=>e;function ky(e,{sourceEvent:t,target:n,transform:o,dispatch:r}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},transform:{value:o,enumerable:!0,configurable:!0},_:{value:r}})}function Jt(e,t,n){this.k=e,this.x=t,this.y=n}Jt.prototype={constructor:Jt,scale:function(e){return e===1?this:new Jt(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new Jt(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var mr=new Jt(1,0,0);ll.prototype=Jt.prototype;function ll(e){for(;!e.__zoom;)if(!(e=e.parentNode))return mr;return e.__zoom}function al(e){e.stopImmediatePropagation()}function hr(e){e.preventDefault(),e.stopImmediatePropagation()}function Sy(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function Ny(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function Zu(){return this.__zoom||mr}function _y(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function Ey(){return navigator.maxTouchPoints||"ontouchstart"in this}function Cy(e,t,n){var o=e.invertX(t[0][0])-n[0][0],r=e.invertX(t[1][0])-n[1][0],s=e.invertY(t[0][1])-n[0][1],i=e.invertY(t[1][1])-n[1][1];return e.translate(r>o?(o+r)/2:Math.min(0,o)||Math.max(0,r),i>s?(s+i)/2:Math.min(0,s)||Math.max(0,i))}function cl(){var e=Sy,t=Ny,n=Cy,o=_y,r=Ey,s=[0,1/0],i=[[-1/0,-1/0],[1/0,1/0]],a=250,l=lo,c=En("start","zoom","end"),f,h,d,g=500,b=150,m=0,y=10;function v(S){S.property("__zoom",Zu).on("wheel.zoom",C,{passive:!1}).on("mousedown.zoom",T).on("dblclick.zoom",U).filter(r).on("touchstart.zoom",z).on("touchmove.zoom",V).on("touchend.zoom touchcancel.zoom",B).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}v.transform=function(S,I,D,P){var O=S.selection?S.selection():S;O.property("__zoom",Zu),S!==O?E(S,I,D,P):O.interrupt().each(function(){_(this,arguments).event(P).start().zoom(null,typeof I=="function"?I.apply(this,arguments):I).end()})},v.scaleBy=function(S,I,D,P){v.scaleTo(S,function(){var O=this.__zoom.k,R=typeof I=="function"?I.apply(this,arguments):I;return O*R},D,P)},v.scaleTo=function(S,I,D,P){v.transform(S,function(){var O=t.apply(this,arguments),R=this.__zoom,j=D==null?x(O):typeof D=="function"?D.apply(this,arguments):D,F=R.invert(j),W=typeof I=="function"?I.apply(this,arguments):I;return n(w(k(R,W),j,F),O,i)},D,P)},v.translateBy=function(S,I,D,P){v.transform(S,function(){return n(this.__zoom.translate(typeof I=="function"?I.apply(this,arguments):I,typeof D=="function"?D.apply(this,arguments):D),t.apply(this,arguments),i)},null,P)},v.translateTo=function(S,I,D,P,O){v.transform(S,function(){var R=t.apply(this,arguments),j=this.__zoom,F=P==null?x(R):typeof P=="function"?P.apply(this,arguments):P;return n(mr.translate(F[0],F[1]).scale(j.k).translate(typeof I=="function"?-I.apply(this,arguments):-I,typeof D=="function"?-D.apply(this,arguments):-D),R,i)},P,O)};function k(S,I){return I=Math.max(s[0],Math.min(s[1],I)),I===S.k?S:new Jt(I,S.x,S.y)}function w(S,I,D){var P=I[0]-D[0]*S.k,O=I[1]-D[1]*S.k;return P===S.x&&O===S.y?S:new Jt(S.k,P,O)}function x(S){return[(+S[0][0]+ +S[1][0])/2,(+S[0][1]+ +S[1][1])/2]}function E(S,I,D,P){S.on("start.zoom",function(){_(this,arguments).event(P).start()}).on("interrupt.zoom end.zoom",function(){_(this,arguments).event(P).end()}).tween("zoom",function(){var O=this,R=arguments,j=_(O,R).event(P),F=t.apply(O,R),W=D==null?x(F):typeof D=="function"?D.apply(O,R):D,oe=Math.max(F[1][0]-F[0][0],F[1][1]-F[0][1]),G=O.__zoom,ne=typeof I=="function"?I.apply(O,R):I,ae=l(G.invert(W).concat(oe/G.k),ne.invert(W).concat(oe/ne.k));return function(re){if(re===1)re=ne;else{var K=ae(re),Z=oe/K[2];re=new Jt(Z,W[0]-K[0]*Z,W[1]-K[1]*Z)}j.zoom(null,re)}})}function _(S,I,D){return!D&&S.__zooming||new M(S,I)}function M(S,I){this.that=S,this.args=I,this.active=0,this.sourceEvent=null,this.extent=t.apply(S,I),this.taps=0}M.prototype={event:function(S){return S&&(this.sourceEvent=S),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(S,I){return this.mouse&&S!=="mouse"&&(this.mouse[1]=I.invert(this.mouse[0])),this.touch0&&S!=="touch"&&(this.touch0[1]=I.invert(this.touch0[0])),this.touch1&&S!=="touch"&&(this.touch1[1]=I.invert(this.touch1[0])),this.that.__zoom=I,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(S){var I=je(this.that).datum();c.call(S,this.that,new ky(S,{sourceEvent:this.sourceEvent,target:v,transform:this.that.__zoom,dispatch:c}),I)}};function C(S,...I){if(!e.apply(this,arguments))return;var D=_(this,I).event(S),P=this.__zoom,O=Math.max(s[0],Math.min(s[1],P.k*Math.pow(2,o.apply(this,arguments)))),R=Je(S);if(D.wheel)(D.mouse[0][0]!==R[0]||D.mouse[0][1]!==R[1])&&(D.mouse[1]=P.invert(D.mouse[0]=R)),clearTimeout(D.wheel);else{if(P.k===O)return;D.mouse=[R,P.invert(R)],pr(this),D.start()}hr(S),D.wheel=setTimeout(j,b),D.zoom("mouse",n(w(k(P,O),D.mouse[0],D.mouse[1]),D.extent,i));function j(){D.wheel=null,D.end()}}function T(S,...I){if(d||!e.apply(this,arguments))return;var D=S.currentTarget,P=_(this,I,!0).event(S),O=je(S.view).on("mousemove.zoom",W,!0).on("mouseup.zoom",oe,!0),R=Je(S,D),j=S.clientX,F=S.clientY;Pa(S.view),al(S),P.mouse=[R,this.__zoom.invert(R)],pr(this),P.start();function W(G){if(hr(G),!P.moved){var ne=G.clientX-j,ae=G.clientY-F;P.moved=ne*ne+ae*ae>m}P.event(G).zoom("mouse",n(w(P.that.__zoom,P.mouse[0]=Je(G,D),P.mouse[1]),P.extent,i))}function oe(G){O.on("mousemove.zoom mouseup.zoom",null),Ra(G.view,P.moved),hr(G),P.event(G).end()}}function U(S,...I){if(e.apply(this,arguments)){var D=this.__zoom,P=Je(S.changedTouches?S.changedTouches[0]:S,this),O=D.invert(P),R=D.k*(S.shiftKey?.5:2),j=n(w(k(D,R),P,O),t.apply(this,I),i);hr(S),a>0?je(this).transition().duration(a).call(E,j,P,S):je(this).call(v.transform,j,P,S)}}function z(S,...I){if(e.apply(this,arguments)){var D=S.touches,P=D.length,O=_(this,I,S.changedTouches.length===P).event(S),R,j,F,W;for(al(S),j=0;j<P;++j)F=D[j],W=Je(F,this),W=[W,this.__zoom.invert(W),F.identifier],O.touch0?!O.touch1&&O.touch0[2]!==W[2]&&(O.touch1=W,O.taps=0):(O.touch0=W,R=!0,O.taps=1+!!f);f&&(f=clearTimeout(f)),R&&(O.taps<2&&(h=W[0],f=setTimeout(function(){f=null},g)),pr(this),O.start())}}function V(S,...I){if(this.__zooming){var D=_(this,I).event(S),P=S.changedTouches,O=P.length,R,j,F,W;for(hr(S),R=0;R<O;++R)j=P[R],F=Je(j,this),D.touch0&&D.touch0[2]===j.identifier?D.touch0[0]=F:D.touch1&&D.touch1[2]===j.identifier&&(D.touch1[0]=F);if(j=D.that.__zoom,D.touch1){var oe=D.touch0[0],G=D.touch0[1],ne=D.touch1[0],ae=D.touch1[1],re=(re=ne[0]-oe[0])*re+(re=ne[1]-oe[1])*re,K=(K=ae[0]-G[0])*K+(K=ae[1]-G[1])*K;j=k(j,Math.sqrt(re/K)),F=[(oe[0]+ne[0])/2,(oe[1]+ne[1])/2],W=[(G[0]+ae[0])/2,(G[1]+ae[1])/2]}else if(D.touch0)F=D.touch0[0],W=D.touch0[1];else return;D.zoom("touch",n(w(j,F,W),D.extent,i))}}function B(S,...I){if(this.__zooming){var D=_(this,I).event(S),P=S.changedTouches,O=P.length,R,j;for(al(S),d&&clearTimeout(d),d=setTimeout(function(){d=null},g),R=0;R<O;++R)j=P[R],D.touch0&&D.touch0[2]===j.identifier?delete D.touch0:D.touch1&&D.touch1[2]===j.identifier&&delete D.touch1;if(D.touch1&&!D.touch0&&(D.touch0=D.touch1,delete D.touch1),D.touch0)D.touch0[1]=this.__zoom.invert(D.touch0[0]);else if(D.end(),D.taps===2&&(j=Je(j,this),Math.hypot(h[0]-j[0],h[1]-j[1])<y)){var F=je(this).on("dblclick.zoom");F&&F.apply(this,arguments)}}}return v.wheelDelta=function(S){return arguments.length?(o=typeof S=="function"?S:ti(+S),v):o},v.filter=function(S){return arguments.length?(e=typeof S=="function"?S:ti(!!S),v):e},v.touchable=function(S){return arguments.length?(r=typeof S=="function"?S:ti(!!S),v):r},v.extent=function(S){return arguments.length?(t=typeof S=="function"?S:ti([[+S[0][0],+S[0][1]],[+S[1][0],+S[1][1]]]),v):t},v.scaleExtent=function(S){return arguments.length?(s[0]=+S[0],s[1]=+S[1],v):[s[0],s[1]]},v.translateExtent=function(S){return arguments.length?(i[0][0]=+S[0][0],i[1][0]=+S[1][0],i[0][1]=+S[0][1],i[1][1]=+S[1][1],v):[[i[0][0],i[0][1]],[i[1][0],i[1][1]]]},v.constrain=function(S){return arguments.length?(n=S,v):n},v.duration=function(S){return arguments.length?(a=+S,v):a},v.interpolate=function(S){return arguments.length?(l=S,v):l},v.on=function(){var S=c.on.apply(c,arguments);return S===c?v:S},v.clickDistance=function(S){return arguments.length?(m=(S=+S)*S,v):Math.sqrt(m)},v.tapDistance=function(S){return arguments.length?(y=+S,v):y},v}var ot={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:t,sourceHandle:n,targetHandle:o})=>`Couldn't create edge for ${e} handle id: "${e==="source"?n:o}", edge id: ${t}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},mo=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],hl=["Enter"," ","Escape"],ml={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:t,y:n})=>`Moved selected node ${e}. New position, x: ${t}, y: ${n}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},pn;(function(e){e.Strict="strict",e.Loose="loose"})(pn||(pn={}));var Qt;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(Qt||(Qt={}));var Pn;(function(e){e.Partial="partial",e.Full="full"})(Pn||(Pn={}));var gl={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},Vt;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(Vt||(Vt={}));var po;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(po||(po={}));var Q;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(Q||(Q={}));var Ju={[Q.Left]:Q.Right,[Q.Right]:Q.Left,[Q.Top]:Q.Bottom,[Q.Bottom]:Q.Top},wl=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,dd=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),yl=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var wr=(e,t=[0,0])=>{let{width:n,height:o}=ut(e),r=e.origin??t,s=n*r[0],i=o*r[1];return{x:e.position.x-s,y:e.position.y-i}},bl=(e,t={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let n=!1,o=e.reduce((r,s)=>{let i=typeof s=="string",a=!t.nodeLookup&&!i?s:void 0;return t.nodeLookup&&(a=i?t.nodeLookup.get(s):yl(s)?s:t.nodeLookup.get(s.id)),a?(n=!0,ai(r,ri(a,t.nodeOrigin))):r},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return n?li(o):{x:0,y:0,width:0,height:0}},go=(e,t={})=>{let n={x:1/0,y:1/0,x2:-1/0,y2:-1/0},o=!1;return e.forEach(r=>{(t.filter===void 0||t.filter(r))&&(n=ai(n,ri(r)),o=!0)}),o?li(n):{x:0,y:0,width:0,height:0}},si=(e,t,[n,o,r]=[0,0,1],s=!1,i=!1)=>{let a=(t.x-n)/r,l=(t.y-o)/r,c=t.width/r,f=t.height/r,h=[];for(let d of e.values()){let{measured:g,selectable:b=!0,hidden:m=!1}=d;if(i&&!b||m)continue;let y=g.width??d.width??d.initialWidth??0,v=g.height??d.height??d.initialHeight??0,{x:k,y:w}=d.internals.positionAbsolute,x=gd(a,l,c,f,k,w,y,v),E=y*v,_=s&&x>0;(!d.internals.handleBounds||_||x>=E||d.dragging)&&h.push(d)}return h},fd=(e,t)=>{let n=new Set;return e.forEach(o=>{n.add(o.id)}),t.filter(o=>n.has(o.source)||n.has(o.target))};function My(e,t){let n=new Map,o=t?.nodes?new Set(t.nodes.map(r=>r.id)):null;return e.forEach(r=>{let s;if(t?.includeHiddenNodes){let{width:i,height:a}=ut(r);s=i>0&&a>0}else s=!!(r.measured.width&&r.measured.height&&!r.hidden);s&&(!o||o.has(r.id))&&n.set(r.id,r)}),n}async function pd({nodes:e,width:t,height:n,panZoom:o,minZoom:r,maxZoom:s},i){if(e.size===0)return!0;let a=My(e,i),l=go(a),c=br(l,t,n,i?.minZoom??r,i?.maxZoom??s,i?.padding??.1);return await o.setViewport(c,{duration:i?.duration,ease:i?.ease,interpolate:i?.interpolate}),!0}function vl({nodeId:e,nextPosition:t,nodeLookup:n,nodeOrigin:o=[0,0],nodeExtent:r,onError:s}){let i=n.get(e),a=i.parentId?n.get(i.parentId):void 0,{x:l,y:c}=a?a.internals.positionAbsolute:{x:0,y:0},f=i.origin??o,h=i.extent||r;if(i.extent==="parent"&&!i.expandParent)if(!a)s?.("005",ot.error005());else{let{width:g,height:b}=ut(a);g&&b&&(h=[[l,c],[l+g,c+b]])}else a&&Ln(i.extent)&&(h=[[i.extent[0][0]+l,i.extent[0][1]+c],[i.extent[1][0]+l,i.extent[1][1]+c]]);let d=Ln(h)?Rn(t,h,i.measured):t;return(i.measured.width===void 0||i.measured.height===void 0)&&s?.("015",ot.error015()),{position:{x:d.x-l+(i.measured.width??0)*f[0],y:d.y-c+(i.measured.height??0)*f[1]},positionAbsolute:d}}async function hd({nodesToRemove:e=[],edgesToRemove:t=[],nodes:n,edges:o,onBeforeDelete:r}){let s=new Set(e.map(d=>d.id)),i=[];for(let d of n){if(d.deletable===!1)continue;let g=s.has(d.id),b=!g&&d.parentId&&i.find(m=>m.id===d.parentId);(g||b)&&i.push(d)}let a=new Set(t.map(d=>d.id)),l=o.filter(d=>d.deletable!==!1),f=fd(i,l);for(let d of l)a.has(d.id)&&!f.find(b=>b.id===d.id)&&f.push(d);if(!r)return{edges:f,nodes:i};let h=await r({nodes:i,edges:f});return typeof h=="boolean"?h?{edges:f,nodes:i}:{edges:[],nodes:[]}:h}var ho=(e,t=0,n=1)=>Math.min(Math.max(e,t),n),Rn=(e={x:0,y:0},t,n)=>({x:ho(e.x,t[0][0],t[1][0]-(n?.width??0)),y:ho(e.y,t[0][1],t[1][1]-(n?.height??0))});function md(e,t,n){let{width:o,height:r}=ut(n),{x:s,y:i}=n.internals.positionAbsolute;return Rn(e,[[s,i],[s+o,i+r]],t)}var Qu=(e,t,n)=>e<t?ho(Math.abs(e-t),1,t)/t:e>n?-ho(Math.abs(e-n),1,t)/t:0,ii=(e,t,n=15,o=40)=>{let r=Qu(e.x,o,t.width-o)*n,s=Qu(e.y,o,t.height-o)*n;return[r,s]},ai=(e,t)=>({x:Math.min(e.x,t.x),y:Math.min(e.y,t.y),x2:Math.max(e.x2,t.x2),y2:Math.max(e.y2,t.y2)}),pl=({x:e,y:t,width:n,height:o})=>({x:e,y:t,x2:e+n,y2:t+o}),li=({x:e,y:t,x2:n,y2:o})=>({x:e,y:t,width:n-e,height:o-t}),wo=(e,t=[0,0])=>{let{x:n,y:o}=yl(e)?e.internals.positionAbsolute:wr(e,t);return{x:n,y:o,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},ri=(e,t=[0,0])=>{let{x:n,y:o}=yl(e)?e.internals.positionAbsolute:wr(e,t);return{x:n,y:o,x2:n+(e.measured?.width??e.width??e.initialWidth??0),y2:o+(e.measured?.height??e.height??e.initialHeight??0)}},xl=(e,t)=>li(ai(pl(e),pl(t))),gd=(e,t,n,o,r,s,i,a)=>{let l=Math.max(0,Math.min(e+n,r+i)-Math.max(e,r)),c=Math.max(0,Math.min(t+o,s+a)-Math.max(t,s));return Math.ceil(l*c)},yr=(e,t)=>gd(e.x,e.y,e.width,e.height,t.x,t.y,t.width,t.height),kl=e=>lt(e.width)&&lt(e.height)&&lt(e.x)&&lt(e.y),lt=e=>!isNaN(e)&&isFinite(e),Sl=(e,t)=>(n,o)=>{},yo=(e,t=[1,1])=>({x:t[0]*Math.round(e.x/t[0]),y:t[1]*Math.round(e.y/t[1])}),bo=({x:e,y:t},[n,o,r],s=!1,i=[1,1])=>{let a={x:(e-n)/r,y:(t-o)/r};return s?yo(a,i):a},$n=({x:e,y:t},[n,o,r])=>({x:e*r+n,y:t*r+o});function fo(e,t){if(typeof e=="number")return Math.floor((t-t/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(n)}if(typeof e=="string"&&e.endsWith("%")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(t*n*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function Ay(e,t,n){if(typeof e=="string"||typeof e=="number"){let o=fo(e,n),r=fo(e,t);return{top:o,right:r,bottom:o,left:r,x:r*2,y:o*2}}if(typeof e=="object"){let o=fo(e.top??e.y??0,n),r=fo(e.bottom??e.y??0,n),s=fo(e.left??e.x??0,t),i=fo(e.right??e.x??0,t);return{top:o,right:i,bottom:r,left:s,x:s+i,y:o+r}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function Ty(e,t,n,o,r,s){let{x:i,y:a}=$n(e,[t,n,o]),{x:l,y:c}=$n({x:e.x+e.width,y:e.y+e.height},[t,n,o]),f=r-l,h=s-c;return{left:Math.floor(i),top:Math.floor(a),right:Math.floor(f),bottom:Math.floor(h)}}var br=(e,t,n,o,r,s)=>{let i=Ay(s,t,n),a=(t-i.x)/e.width,l=(n-i.y)/e.height,c=Math.min(a,l),f=ho(c,o,r),h=e.x+e.width/2,d=e.y+e.height/2,g=t/2-h*f,b=n/2-d*f,m=Ty(e,g,b,f,t,n),y={left:Math.min(m.left-i.left,0),top:Math.min(m.top-i.top,0),right:Math.min(m.right-i.right,0),bottom:Math.min(m.bottom-i.bottom,0)};return{x:g-y.left+y.right,y:b-y.top+y.bottom,zoom:f}},vo=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function Ln(e){return e!=null&&e!=="parent"}function ut(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function Nl(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function _l(e,t={width:0,height:0},n,o,r){let s={...e},i=o.get(n);if(i){let a=i.origin||r;s.x+=i.internals.positionAbsolute.x-(t.width??0)*a[0],s.y+=i.internals.positionAbsolute.y-(t.height??0)*a[1]}return s}function El(e,t){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}function wd(){let e,t;return{promise:new Promise((o,r)=>{e=o,t=r}),resolve:e,reject:t}}function yd(e){return{...ml,...e||{}}}function Cl(e){return e===null?null:e?"valid":"invalid"}function gr(e,{snapGrid:t=[0,0],snapToGrid:n=!1,transform:o,containerBounds:r}){let{x:s,y:i}=ct(e),a=bo({x:s-(r?.left??0),y:i-(r?.top??0)},o),{x:l,y:c}=n?yo(a,t):a;return{xSnapped:l,ySnapped:c,...a}}var ci=e=>({width:e.offsetWidth,height:e.offsetHeight}),Ml=e=>e?.getRootNode?.()||window?.document,Iy=["INPUT","SELECT","TEXTAREA"];function Al(e){let t=e.composedPath?.()?.[0]||e.target;return t?.nodeType!==1?!1:Iy.includes(t.nodeName)||t.hasAttribute("contenteditable")||!!t.closest(".nokey")}var Tl=e=>"clientX"in e,ct=(e,t)=>{let n=Tl(e),o=n?e.clientX:e.touches?.[0].clientX,r=n?e.clientY:e.touches?.[0].clientY;return{x:o-(t?.left??0),y:r-(t?.top??0)}},ed=(e,t,n,o,r)=>{let s=t.querySelectorAll(`.${e}`);return!s||!s.length?null:Array.from(s).map(i=>{let a=i.getBoundingClientRect();return{id:i.getAttribute("data-handleid"),type:e,nodeId:r,position:i.getAttribute("data-handlepos"),x:(a.left-n.left)/o,y:(a.top-n.top)/o,...ci(i)}})};function ui({sourceX:e,sourceY:t,targetX:n,targetY:o,sourceControlX:r,sourceControlY:s,targetControlX:i,targetControlY:a}){let l=e*.125+r*.375+i*.375+n*.125,c=t*.125+s*.375+a*.375+o*.125,f=Math.abs(l-e),h=Math.abs(c-t);return[l,c,f,h]}function ni(e,t){return e>=0?.5*e:t*25*Math.sqrt(-e)}function td({pos:e,x1:t,y1:n,x2:o,y2:r,c:s}){switch(e){case Q.Left:return[t-ni(t-o,s),n];case Q.Right:return[t+ni(o-t,s),n];case Q.Top:return[t,n-ni(n-r,s)];case Q.Bottom:return[t,n+ni(r-n,s)]}}function di({sourceX:e,sourceY:t,sourcePosition:n=Q.Bottom,targetX:o,targetY:r,targetPosition:s=Q.Top,curvature:i=.25}){let[a,l]=td({pos:n,x1:e,y1:t,x2:o,y2:r,c:i}),[c,f]=td({pos:s,x1:o,y1:r,x2:e,y2:t,c:i}),[h,d,g,b]=ui({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:a,sourceControlY:l,targetControlX:c,targetControlY:f});return[`M${e},${t} C${a},${l} ${c},${f} ${o},${r}`,h,d,g,b]}function Il({sourceX:e,sourceY:t,targetX:n,targetY:o}){let r=Math.abs(n-e)/2,s=n<e?n+r:n-r,i=Math.abs(o-t)/2,a=o<t?o+i:o-i;return[s,a,r,i]}function bd({sourceNode:e,targetNode:t,selected:n=!1,zIndex:o=0,elevateOnSelect:r=!1,zIndexMode:s="basic"}){if(s==="manual")return o;let i=r&&n?o+1e3:o,a=Math.max(e.parentId||r&&e.selected?e.internals.z:0,t.parentId||r&&t.selected?t.internals.z:0);return i+a}function vd({sourceNode:e,targetNode:t,width:n,height:o,transform:r}){let s=ai(ri(e),ri(t));s.x===s.x2&&(s.x2+=1),s.y===s.y2&&(s.y2+=1);let i={x:-r[0]/r[2],y:-r[1]/r[2],width:n/r[2],height:o/r[2]};return yr(i,li(s))>0}var Dy=({source:e,sourceHandle:t,target:n,targetHandle:o})=>`xy-edge__${e}${t||""}-${n}${o||""}`,Oy=(e,t)=>t.some(n=>n.source===e.source&&n.target===e.target&&(n.sourceHandle===e.sourceHandle||!n.sourceHandle&&!e.sourceHandle)&&(n.targetHandle===e.targetHandle||!n.targetHandle&&!e.targetHandle)),xd=(e,t,n={})=>{if(!e.source||!e.target)return n.onError?.("006",ot.error006()),t;let o=n.getEdgeId||Dy,r;return wl(e)?r={...e}:r={...e,id:o(e)},Oy(r,t)?t:(r.sourceHandle===null&&delete r.sourceHandle,r.targetHandle===null&&delete r.targetHandle,t.concat(r))};function fi({sourceX:e,sourceY:t,targetX:n,targetY:o}){let[r,s,i,a]=Il({sourceX:e,sourceY:t,targetX:n,targetY:o});return[`M ${e},${t}L ${n},${o}`,r,s,i,a]}var nd={[Q.Left]:{x:-1,y:0},[Q.Right]:{x:1,y:0},[Q.Top]:{x:0,y:-1},[Q.Bottom]:{x:0,y:1}},Py=({source:e,sourcePosition:t=Q.Bottom,target:n})=>t===Q.Left||t===Q.Right?e.x<n.x?{x:1,y:0}:{x:-1,y:0}:e.y<n.y?{x:0,y:1}:{x:0,y:-1},od=(e,t)=>Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2)),Ry=(e,t,n)=>e.x===t.x&&t.x===n.x&&(t.y-e.y)*(n.y-t.y)>=0||e.y===t.y&&t.y===n.y&&(t.x-e.x)*(n.x-t.x)>=0;function $y({source:e,sourcePosition:t=Q.Bottom,target:n,targetPosition:o=Q.Top,center:r,offset:s,stepPosition:i}){let a=nd[t],l=nd[o],c={x:e.x+a.x*s,y:e.y+a.y*s},f={x:n.x+l.x*s,y:n.y+l.y*s},h=Py({source:c,sourcePosition:t,target:f}),d=h.x!==0?"x":"y",g=h[d],b=[],m,y,v={x:0,y:0},k={x:0,y:0},[,,w,x]=Il({sourceX:e.x,sourceY:e.y,targetX:n.x,targetY:n.y});if(a[d]*l[d]===-1){d==="x"?(m=r.x??c.x+(f.x-c.x)*i,y=r.y??(c.y+f.y)/2):(m=r.x??(c.x+f.x)/2,y=r.y??c.y+(f.y-c.y)*i);let C=[{x:m,y:c.y},{x:m,y:f.y}],T=[{x:c.x,y},{x:f.x,y}];a[d]===g?b=d==="x"?C:T:b=d==="x"?T:C}else{let C=[{x:c.x,y:f.y}],T=[{x:f.x,y:c.y}];if(d==="x"?b=a.x===g?T:C:b=a.y===g?C:T,t===o){let S=Math.abs(e[d]-n[d]);if(S<=s){let I=Math.min(s-1,s-S);a[d]===g?v[d]=(c[d]>e[d]?-1:1)*I:k[d]=(f[d]>n[d]?-1:1)*I}}if(t!==o){let S=d==="x"?"y":"x",I=a[d]===l[S],D=c[S]>f[S],P=c[S]<f[S];(a[d]===1&&(!I&&D||I&&P)||a[d]!==1&&(!I&&P||I&&D))&&(b=d==="x"?C:T)}let U={x:c.x+v.x,y:c.y+v.y},z={x:f.x+k.x,y:f.y+k.y},V=Math.max(Math.abs(U.x-b[0].x),Math.abs(z.x-b[0].x)),B=Math.max(Math.abs(U.y-b[0].y),Math.abs(z.y-b[0].y));V>=B?(m=(U.x+z.x)/2,y=b[0].y):(m=b[0].x,y=(U.y+z.y)/2)}let E={x:c.x+v.x,y:c.y+v.y},_={x:f.x+k.x,y:f.y+k.y},M=[];for(let C of[e,E,...b,_,n]){let[T,U]=M.slice(-2);U&&Ry(T,U,C)&&M.pop(),M.push(C)}return[M,m,y,w,x]}function Ly(e,t,n,o){let r=Math.min(od(e,t)/2,od(t,n)/2,o),{x:s,y:i}=t;if(e.x===s&&s===n.x||e.y===i&&i===n.y)return`L${s} ${i}`;if(e.y===i){let c=e.x<n.x?-1:1,f=e.y<n.y?1:-1;return`L ${s+r*c},${i}Q ${s},${i} ${s},${i+r*f}`}let a=e.x<n.x?1:-1,l=e.y<n.y?-1:1;return`L ${s},${i+r*l}Q ${s},${i} ${s+r*a},${i}`}function vr({sourceX:e,sourceY:t,sourcePosition:n=Q.Bottom,targetX:o,targetY:r,targetPosition:s=Q.Top,borderRadius:i=5,centerX:a,centerY:l,offset:c=20,stepPosition:f=.5}){let[h,d,g,b,m]=$y({source:{x:e,y:t},sourcePosition:n,target:{x:o,y:r},targetPosition:s,center:{x:a,y:l},offset:c,stepPosition:f}),y=`M${h[0].x} ${h[0].y}`;for(let v=1;v<h.length-1;v++)y+=Ly(h[v-1],h[v],h[v+1],i);return y+=`L${h[h.length-1].x} ${h[h.length-1].y}`,[y,d,g,b,m]}function rd(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function kd(e){let{sourceNode:t,targetNode:n}=e;if(!rd(t)||!rd(n))return null;let o=t.internals.handleBounds||sd(t.handles),r=n.internals.handleBounds||sd(n.handles),s=id(o?.source??[],e.sourceHandle),i=id(e.connectionMode===pn.Strict?r?.target??[]:(r?.target??[]).concat(r?.source??[]),e.targetHandle);if(!s||!i)return e.onError?.("008",ot.error008(s?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let a=s?.position||Q.Bottom,l=i?.position||Q.Top,c=hn(t,s,a),f=hn(n,i,l);return{sourceX:c.x,sourceY:c.y,targetX:f.x,targetY:f.y,sourcePosition:a,targetPosition:l}}function sd(e){if(!e)return null;let t=[],n=[];for(let o of e)o.width=o.width??1,o.height=o.height??1,o.type==="source"?t.push(o):o.type==="target"&&n.push(o);return{source:t,target:n}}function hn(e,t,n=Q.Left,o=!1){let r=(t?.x??0)+e.internals.positionAbsolute.x,s=(t?.y??0)+e.internals.positionAbsolute.y,{width:i,height:a}=t??ut(e);if(o)return{x:r+i/2,y:s+a/2};switch(t?.position??n){case Q.Top:return{x:r+i/2,y:s};case Q.Right:return{x:r+i,y:s+a/2};case Q.Bottom:return{x:r+i/2,y:s+a};case Q.Left:return{x:r,y:s+a/2}}}function id(e,t){return e&&(t?e.find(n=>n.id===t):e[0])||null}function pi(e,t){return e?typeof e=="string"?e:`${t?`${t}__`:""}${Object.keys(e).sort().map(o=>`${o}=${e[o]}`).join("&")}`:""}function Sd(e,{id:t,defaultColor:n,defaultMarkerStart:o,defaultMarkerEnd:r}){let s=new Set;return e.reduce((i,a)=>([a.markerStart||o,a.markerEnd||r].forEach(l=>{if(l&&typeof l=="object"){let c=pi(l,t);s.has(c)||(i.push({id:c,color:l.color||n,...l}),s.add(c))}}),i),[]).sort((i,a)=>i.id.localeCompare(a.id))}var Nd=1e3,Hy=10,Dl={nodeOrigin:[0,0],nodeExtent:mo,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},zy={...Dl,checkEquality:!0};function Ol(e,t){let n={...e};for(let o in t)t[o]!==void 0&&(n[o]=t[o]);return n}function _d(e,t,n){let o=Ol(Dl,n);for(let r of e.values())if(r.parentId)Rl(r,e,t,o);else{let s=wr(r,o.nodeOrigin),i=Ln(r.extent)?r.extent:o.nodeExtent,a=Rn(s,i,ut(r));r.internals.positionAbsolute=a}}function By(e,t){if(!e.handles)return e.measured?t?.internals.handleBounds:void 0;let n=[],o=[];for(let r of e.handles){let s={id:r.id,width:r.width??1,height:r.height??1,nodeId:e.id,x:r.x,y:r.y,position:r.position,type:r.type};r.type==="source"?n.push(s):r.type==="target"&&o.push(s)}return{source:n,target:o}}function Pl(e){return e==="manual"}function hi(e,t,n,o={}){let r=Ol(zy,o),s={i:0},i=new Map(t),a=r?.elevateNodesOnSelect&&!Pl(r.zIndexMode)?Nd:0,l=e.length>0,c=!1;t.clear(),n.clear();for(let f of e){let h=i.get(f.id);if(r.checkEquality&&f===h?.internals.userNode)t.set(f.id,h);else{let d=wr(f,r.nodeOrigin),g=Ln(f.extent)?f.extent:r.nodeExtent,b=Rn(d,g,ut(f));h={...r.defaults,...f,measured:{width:f.measured?.width,height:f.measured?.height},internals:{positionAbsolute:b,handleBounds:By(f,h),z:Ed(f,a,r.zIndexMode),userNode:f}},t.set(f.id,h)}(h.measured===void 0||h.measured.width===void 0||h.measured.height===void 0)&&!h.hidden&&(l=!1),f.parentId&&Rl(h,t,n,o,s),c||(c=f.selected??!1)}return{nodesInitialized:l,hasSelectedNodes:c}}function Vy(e,t){if(!e.parentId)return;let n=t.get(e.parentId);n?n.set(e.id,e):t.set(e.parentId,new Map([[e.id,e]]))}function Rl(e,t,n,o,r){let{elevateNodesOnSelect:s,nodeOrigin:i,nodeExtent:a,zIndexMode:l}=Ol(Dl,o),c=e.parentId,f=t.get(c);if(!f){console.warn(`Parent node ${c} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}Vy(e,n),r&&!f.parentId&&f.internals.rootParentIndex===void 0&&l==="auto"&&(f.internals.rootParentIndex=++r.i,f.internals.z=f.internals.z+r.i*Hy),r&&f.internals.rootParentIndex!==void 0&&(r.i=f.internals.rootParentIndex);let h=s&&!Pl(l)?Nd:0,{x:d,y:g,z:b}=Fy(e,f,i,a,h,l),{positionAbsolute:m}=e.internals,y=d!==m.x||g!==m.y;(y||b!==e.internals.z)&&t.set(e.id,{...e,internals:{...e.internals,positionAbsolute:y?{x:d,y:g}:m,z:b}})}function Ed(e,t,n){let o=lt(e.zIndex)?e.zIndex:0;return Pl(n)?o:o+(e.selected?t:0)}function Fy(e,t,n,o,r,s){let{x:i,y:a}=t.internals.positionAbsolute,l=ut(e),c=wr(e,n),f=Ln(e.extent)?Rn(c,e.extent,l):c,h=Rn({x:i+f.x,y:a+f.y},o,l);e.extent==="parent"&&(h=md(h,l,t));let d=Ed(e,r,s),g=t.internals.z??0;return{x:h.x,y:h.y,z:g>=d?g+1:d}}function mi(e,t,n,o=[0,0]){let r=[],s=new Map;for(let i of e){let a=t.get(i.parentId);if(!a)continue;let l=s.get(i.parentId)?.expandedRect??wo(a),c=xl(l,i.rect);s.set(i.parentId,{expandedRect:c,parent:a})}return s.size>0&&s.forEach(({expandedRect:i,parent:a},l)=>{let c=a.internals.positionAbsolute,f=ut(a),h=a.origin??o,d=i.x<c.x?Math.round(Math.abs(c.x-i.x)):0,g=i.y<c.y?Math.round(Math.abs(c.y-i.y)):0,b=Math.max(f.width,Math.round(i.width)),m=Math.max(f.height,Math.round(i.height)),y=(b-f.width)*h[0],v=(m-f.height)*h[1];(d>0||g>0||y||v)&&(r.push({id:l,type:"position",position:{x:a.position.x-d+y,y:a.position.y-g+v}}),n.get(l)?.forEach(k=>{e.some(w=>w.id===k.id)||r.push({id:k.id,type:"position",position:{x:k.position.x+d,y:k.position.y+g}})})),(f.width<i.width||f.height<i.height||d||g)&&r.push({id:l,type:"dimensions",setAttributes:!0,dimensions:{width:b+(d?h[0]*d-y:0),height:m+(g?h[1]*g-v:0)}})}),r}function Cd(e,t,n,o,r,s,i){let a=o?.querySelector(".xyflow__viewport"),l=!1;if(!a)return{changes:[],updatedInternals:l};let c=[],f=window.getComputedStyle(a),{m22:h}=new window.DOMMatrixReadOnly(f.transform),d=[];for(let g of e.values()){let b=t.get(g.id);if(!b)continue;if(b.hidden){t.set(b.id,{...b,internals:{...b.internals,handleBounds:void 0}}),l=!0;continue}let m=ci(g.nodeElement),y=b.measured.width!==m.width||b.measured.height!==m.height;if(!!(m.width&&m.height&&(y||!b.internals.handleBounds||g.force))){let k=g.nodeElement.getBoundingClientRect(),w=Ln(b.extent)?b.extent:s,{positionAbsolute:x}=b.internals;if(b.parentId&&b.extent==="parent"){let _=t.get(b.parentId);_&&(x=md(x,m,_))}else w&&(x=Rn(x,w,m));let E={...b,measured:m,internals:{...b.internals,positionAbsolute:x,handleBounds:{source:ed("source",g.nodeElement,k,h,b.id),target:ed("target",g.nodeElement,k,h,b.id)}}};t.set(b.id,E),b.parentId&&Rl(E,t,n,{nodeOrigin:r,zIndexMode:i}),l=!0,y&&(c.push({id:b.id,type:"dimensions",dimensions:m}),b.expandParent&&b.parentId&&d.push({id:b.id,parentId:b.parentId,rect:wo(E,r)}))}}if(d.length>0){let g=mi(d,t,n,r);c.push(...g)}return{changes:c,updatedInternals:l}}async function Md({delta:e,panZoom:t,transform:n,translateExtent:o,width:r,height:s}){if(!t||!e.x&&!e.y)return!1;let i=await t.setViewportConstrained({x:n[0]+e.x,y:n[1]+e.y,zoom:n[2]},[[0,0],[r,s]],o);return!!i&&(i.x!==n[0]||i.y!==n[1]||i.k!==n[2])}function ad(e,t,n,o,r,s){let i=r,a=o.get(i)||new Map;o.set(i,a.set(n,t)),i=`${r}-${e}`;let l=o.get(i)||new Map;if(o.set(i,l.set(n,t)),s){i=`${r}-${e}-${s}`;let c=o.get(i)||new Map;o.set(i,c.set(n,t))}}function $l(e,t,n){e.clear(),t.clear();for(let o of n){let{source:r,target:s,sourceHandle:i=null,targetHandle:a=null}=o,l={edgeId:o.id,source:r,target:s,sourceHandle:i,targetHandle:a},c=`${r}-${i}--${s}-${a}`,f=`${s}-${a}--${r}-${i}`;ad("source",l,f,e,r,i),ad("target",l,c,e,s,a),t.set(o.id,o)}}function Ad(e,t){if(!e.parentId)return!1;let n=t.get(e.parentId);return n?n.selected?!0:Ad(n,t):!1}function ld(e,t,n){let o=e;do{if(o?.matches?.(t))return!0;if(o===n)return!1;o=o?.parentElement}while(o);return!1}function Ky(e,t,n,o,r){let s=new Map;for(let[i,a]of e)if((r?a.id===o:a.selected||a.id===o)&&(r||!a.parentId||!Ad(a,e))&&(a.draggable||t&&typeof a.draggable>"u")){let c=e.get(i);c&&s.set(i,{id:i,position:c.position||{x:0,y:0},distance:{x:n.x-c.internals.positionAbsolute.x,y:n.y-c.internals.positionAbsolute.y},extent:c.extent,parentId:c.parentId,origin:c.origin,expandParent:c.expandParent,internals:{positionAbsolute:c.internals.positionAbsolute||{x:0,y:0}},measured:{width:c.measured.width??0,height:c.measured.height??0}})}return s}function ul({nodeId:e,dragItems:t,nodeLookup:n,dragging:o=!0}){let r=[];for(let[i,a]of t){let l=n.get(i)?.internals.userNode;l&&r.push({...l,position:a.position,dragging:o})}if(!e)return[r[0],r];let s=n.get(e)?.internals.userNode;return[s?{...s,position:t.get(e)?.position||s.position,dragging:o}:r[0],r]}function qy({dragItems:e,snapGrid:t,x:n,y:o}){let r=e.values().next().value;if(!r)return null;let s={x:n-r.distance.x,y:o-r.distance.y},i=yo(s,t);return{x:i.x-s.x,y:i.y-s.y}}function Td({onNodeMouseDown:e,getStoreItems:t,onDragStart:n,onDrag:o,onDragStop:r}){let s={x:null,y:null},i=0,a=new Map,l=!1,c={x:0,y:0},f=null,h=!1,d=null,g=!1,b=!1,m=null;function y({noDragClassName:k,handleSelector:w,domNode:x,isSelectable:E,nodeId:_,nodeClickDistance:M=0}){d=je(x);function C({x:V,y:B}){let{nodeLookup:S,nodeExtent:I,snapGrid:D,snapToGrid:P,nodeOrigin:O,onNodeDrag:R,onSelectionDrag:j,onError:F,updateNodePositions:W}=t();s={x:V,y:B};let oe=!1,G=a.size>1,ne=G&&I?pl(go(a)):null,ae=G&&P?qy({dragItems:a,snapGrid:D,x:V,y:B}):null;for(let[re,K]of a){if(!S.has(re))continue;let Z={x:V-K.distance.x,y:B-K.distance.y};P&&(Z=ae?{x:Math.round(Z.x+ae.x),y:Math.round(Z.y+ae.y)}:yo(Z,D));let de=null;if(G&&I&&!K.extent&&ne){let{positionAbsolute:se}=K.internals,fe=se.x-ne.x+I[0][0],me=se.x+K.measured.width-ne.x2+I[1][0],ye=se.y-ne.y+I[0][1],Ie=se.y+K.measured.height-ne.y2+I[1][1];de=[[fe,ye],[me,Ie]]}let{position:ie,positionAbsolute:ee}=vl({nodeId:re,nextPosition:Z,nodeLookup:S,nodeExtent:de||I,nodeOrigin:O,onError:F});oe=oe||K.position.x!==ie.x||K.position.y!==ie.y,K.position=ie,K.internals.positionAbsolute=ee}if(b=b||oe,!!oe&&(W(a,!0),m&&(o||R||!_&&j))){let[re,K]=ul({nodeId:_,dragItems:a,nodeLookup:S});o?.(m,a,re,K),R?.(m,re,K),_||j?.(m,K)}}async function T(){if(!f)return;let{transform:V,panBy:B,autoPanSpeed:S,autoPanOnNodeDrag:I}=t();if(!I){l=!1,cancelAnimationFrame(i);return}let[D,P]=ii(c,f,S);(D!==0||P!==0)&&(s.x=(s.x??0)-D/V[2],s.y=(s.y??0)-P/V[2],await B({x:D,y:P})&&C(s)),i=requestAnimationFrame(T)}function U(V){let{nodeLookup:B,multiSelectionActive:S,nodesDraggable:I,transform:D,snapGrid:P,snapToGrid:O,selectNodesOnDrag:R,onNodeDragStart:j,onSelectionDragStart:F,unselectNodesAndEdges:W}=t();h=!0;let oe=!!_&&!S&&!B.get(_)?.selected;(!R||!E)&&!S&&_&&(B.get(_)?.selected||W()),E&&R&&_&&e?.(_);let G=gr(V.sourceEvent,{transform:D,snapGrid:P,snapToGrid:O,containerBounds:f});if(s=G,a=Ky(B,I,G,_,oe),a.size>0&&(n||j||!_&&F)){let[ne,ae]=ul({nodeId:_,dragItems:a,nodeLookup:B});n?.(V.sourceEvent,a,ne,ae),j?.(V.sourceEvent,ne,ae),_||F?.(V.sourceEvent,ae)}}let z=$a().clickDistance(M).on("start",V=>{let{domNode:B,nodeDragThreshold:S,transform:I,snapGrid:D,snapToGrid:P}=t();f=B?.getBoundingClientRect()||null,g=!1,b=!1,m=V.sourceEvent,S===0&&U(V),s=gr(V.sourceEvent,{transform:I,snapGrid:D,snapToGrid:P,containerBounds:f}),c=ct(V.sourceEvent,f)}).on("drag",V=>{let{autoPanOnNodeDrag:B,transform:S,snapGrid:I,snapToGrid:D,nodeDragThreshold:P,nodeLookup:O}=t(),R=gr(V.sourceEvent,{transform:S,snapGrid:I,snapToGrid:D,containerBounds:f});if(m=V.sourceEvent,(V.sourceEvent.type==="touchmove"&&V.sourceEvent.touches.length>1||_&&!O.has(_))&&(g=!0),!g){if(!l&&B&&h&&(l=!0,T()),!h){let j=ct(V.sourceEvent,f),F=j.x-c.x,W=j.y-c.y;Math.sqrt(F*F+W*W)>P&&U(V)}(s.x!==R.xSnapped||s.y!==R.ySnapped)&&a&&h&&(c=ct(V.sourceEvent,f),C(R))}}).on("end",V=>{if(!h||g){g&&a.size>0&&t().updateNodePositions(a,!1);return}if(l=!1,h=!1,cancelAnimationFrame(i),a.size>0){let{nodeLookup:B,updateNodePositions:S,onNodeDragStop:I,onSelectionDragStop:D}=t();if(b&&(S(a,!1),b=!1),r||I||!_&&D){let[P,O]=ul({nodeId:_,dragItems:a,nodeLookup:B,dragging:!1});r?.(V.sourceEvent,a,P,O),I?.(V.sourceEvent,P,O),_||D?.(V.sourceEvent,O)}}}).filter(V=>{let B=V.target;return!V.button&&(!k||!ld(B,`.${k}`,x))&&(!w||ld(B,w,x))});d.call(z)}function v(){d?.on(".drag",null)}return{update:y,destroy:v}}function jy(e,t,n){let o=[],r={x:e.x-n,y:e.y-n,width:n*2,height:n*2};for(let s of t.values())yr(r,wo(s))>0&&o.push(s);return o}var Uy=250;function Yy(e,t,n,o){let r=[],s=1/0,i=jy(e,n,t+Uy);for(let a of i){let l=[...a.internals.handleBounds?.source??[],...a.internals.handleBounds?.target??[]];for(let c of l){if(o.nodeId===c.nodeId&&o.type===c.type&&o.id===c.id)continue;let{x:f,y:h}=hn(a,c,c.position,!0),d=Math.sqrt(Math.pow(f-e.x,2)+Math.pow(h-e.y,2));d>t||(d<s?(r=[{...c,x:f,y:h}],s=d):d===s&&r.push({...c,x:f,y:h}))}}if(!r.length)return null;if(r.length>1){let a=o.type==="source"?"target":"source";return r.find(l=>l.type===a)??r[0]}return r[0]}function Id(e,t,n,o,r,s=!1){let i=o.get(e);if(!i)return null;let a=r==="strict"?i.internals.handleBounds?.[t]:[...i.internals.handleBounds?.source??[],...i.internals.handleBounds?.target??[]],l=(n?a?.find(c=>c.id===n):a?.[0])??null;return l&&s?{...l,...hn(i,l,l.position,!0)}:l}function Dd(e,t){return e||(t?.classList.contains("target")?"target":t?.classList.contains("source")?"source":null)}function Wy(e,t){let n=null;return t?n=!0:e&&!t&&(n=!1),n}var Od=()=>!0;function Xy(e,{connectionMode:t,connectionRadius:n,handleId:o,nodeId:r,edgeUpdaterType:s,isTarget:i,domNode:a,nodeLookup:l,lib:c,autoPanOnConnect:f,flowId:h,panBy:d,cancelConnection:g,onConnectStart:b,onConnect:m,onConnectEnd:y,isValidConnection:v=Od,onReconnectEnd:k,updateConnection:w,getTransform:x,getFromHandle:E,autoPanSpeed:_,dragThreshold:M=1,handleDomNode:C}){let T=Ml(e.target),U=0,z,{x:V,y:B}=ct(e),S=Dd(s,C),I=a?.getBoundingClientRect(),D=!1;if(!I||!S)return;let P=Id(r,S,o,l,t);if(!P)return;let O=ct(e,I),R=!1,j=null,F=!1,W=null;function oe(){if(!f||!I)return;let[ie,ee]=ii(O,I,_);d({x:ie,y:ee}),U=requestAnimationFrame(oe)}let G={...P,nodeId:r,type:S,position:P.position},ne=l.get(r),re={inProgress:!0,isValid:null,from:hn(ne,G,Q.Left,!0),fromHandle:G,fromPosition:G.position,fromNode:ne,to:O,toHandle:null,toPosition:Ju[G.position],toNode:null,pointer:O};function K(){D=!0,w(re),b?.(e,{nodeId:r,handleId:o,handleType:S})}M===0&&K();function Z(ie){if(!D){let{x:Ie,y:rt}=ct(ie),We=Ie-V,Xe=rt-B;if(!(We*We+Xe*Xe>M*M))return;K()}if(!E()||!G){de(ie);return}let ee=x();O=ct(ie,I),z=Yy(bo(O,ee,!1,[1,1]),n,l,G),R||(oe(),R=!0);let se=Pd(ie,{handle:z,connectionMode:t,fromNodeId:r,fromHandleId:o,fromType:i?"target":"source",isValidConnection:v,doc:T,lib:c,flowId:h,nodeLookup:l});W=se.handleDomNode,j=se.connection,F=Wy(!!z,se.isValid);let fe=l.get(r),me=fe?hn(fe,G,Q.Left,!0):re.from,ye={...re,from:me,isValid:F,to:se.toHandle&&F?$n({x:se.toHandle.x,y:se.toHandle.y},ee):O,toHandle:se.toHandle,toPosition:F&&se.toHandle?se.toHandle.position:Ju[G.position],toNode:se.toHandle?l.get(se.toHandle.nodeId):null,pointer:O};w(ye),re=ye}function de(ie){if(!("touches"in ie&&ie.touches.length>0)){if(D){(z||W)&&j&&F&&m?.(j);let{inProgress:ee,...se}=re,fe={...se,toPosition:re.toHandle?re.toPosition:null};y?.(ie,fe),s&&k?.(ie,fe)}g(),cancelAnimationFrame(U),R=!1,F=!1,j=null,W=null,T.removeEventListener("mousemove",Z),T.removeEventListener("mouseup",de),T.removeEventListener("touchmove",Z),T.removeEventListener("touchend",de)}}T.addEventListener("mousemove",Z),T.addEventListener("mouseup",de),T.addEventListener("touchmove",Z),T.addEventListener("touchend",de)}function Pd(e,{handle:t,connectionMode:n,fromNodeId:o,fromHandleId:r,fromType:s,doc:i,lib:a,flowId:l,isValidConnection:c=Od,nodeLookup:f}){let h=s==="target",d=t?i.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`):null,{x:g,y:b}=ct(e),m=i.elementFromPoint(g,b),y=m?.classList.contains(`${a}-flow__handle`)?m:d,v={handleDomNode:y,isValid:!1,connection:null,toHandle:null};if(y){let k=Dd(void 0,y),w=y.getAttribute("data-nodeid"),x=y.getAttribute("data-handleid"),E=y.classList.contains("connectable"),_=y.classList.contains("connectableend");if(!w||!k)return v;let M={source:h?w:o,sourceHandle:h?x:r,target:h?o:w,targetHandle:h?r:x};v.connection=M;let T=E&&_&&(n===pn.Strict?h&&k==="source"||!h&&k==="target":w!==o||x!==r);v.isValid=T&&c(M),v.toHandle=Id(w,k,x,f,n,!0)}return v}var gi={onPointerDown:Xy,isValid:Pd};function Rd({domNode:e,panZoom:t,getTransform:n,getViewScale:o}){let r=je(e);function s({translateExtent:a,width:l,height:c,zoomStep:f=1,pannable:h=!0,zoomable:d=!0,inversePan:g=!1}){let b=w=>{if(w.sourceEvent.type!=="wheel"||!t)return;let x=n(),E=w.sourceEvent.ctrlKey&&vo()?10:1,_=-w.sourceEvent.deltaY*(w.sourceEvent.deltaMode===1?.05:w.sourceEvent.deltaMode?1:.002)*f,M=x[2]*Math.pow(2,_*E);t.scaleTo(M)},m=[0,0],y=w=>{(w.sourceEvent.type==="mousedown"||w.sourceEvent.type==="touchstart")&&(m=[w.sourceEvent.clientX??w.sourceEvent.touches[0].clientX,w.sourceEvent.clientY??w.sourceEvent.touches[0].clientY])},v=w=>{let x=n();if(w.sourceEvent.type!=="mousemove"&&w.sourceEvent.type!=="touchmove"||!t)return;let E=[w.sourceEvent.clientX??w.sourceEvent.touches[0].clientX,w.sourceEvent.clientY??w.sourceEvent.touches[0].clientY],_=[E[0]-m[0],E[1]-m[1]];m=E;let M=o()*Math.max(x[2],Math.log(x[2]))*(g?-1:1),C={x:x[0]-_[0]*M,y:x[1]-_[1]*M},T=[[0,0],[l,c]];t.setViewportConstrained({x:C.x,y:C.y,zoom:x[2]},T,a)},k=cl().on("start",y).on("zoom",h?v:null).on("zoom.wheel",d?b:null);r.call(k,{})}function i(){r.on("zoom",null)}return{update:s,destroy:i,pointer:Je}}var wi=e=>({x:e.x,y:e.y,zoom:e.k}),dl=({x:e,y:t,zoom:n})=>mr.translate(e,t).scale(n),fn=(e,t)=>e.target.closest(`.${t}`),$d=(e,t)=>t===2&&Array.isArray(e)&&e.includes(2),Gy=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,fl=(e,t=0,n=Gy,o=()=>{})=>{let r=typeof t=="number"&&t>0;return r||o(),r?e.transition().duration(t).ease(n).on("end",o):e},Ld=e=>{let t=e.ctrlKey&&vo()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*t};function Zy({zoomPanValues:e,noWheelClassName:t,d3Selection:n,d3Zoom:o,panOnScrollMode:r,panOnScrollSpeed:s,zoomOnPinch:i,onPanZoomStart:a,onPanZoom:l,onPanZoomEnd:c}){return f=>{if(fn(f,t))return f.ctrlKey&&f.preventDefault(),!1;f.preventDefault(),f.stopImmediatePropagation();let h=n.property("__zoom").k||1;if(f.ctrlKey&&i){let y=Je(f),v=Ld(f),k=h*Math.pow(2,v);o.scaleTo(n,k,y,f);return}let d=f.deltaMode===1?20:1,g=r===Qt.Vertical?0:f.deltaX*d,b=r===Qt.Horizontal?0:f.deltaY*d;!vo()&&f.shiftKey&&r!==Qt.Vertical&&(g=f.deltaY*d,b=0),o.translateBy(n,-(g/h)*s,-(b/h)*s,{internal:!0});let m=wi(n.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?l?.(f,m):(e.isPanScrolling=!0,a?.(f,m)),e.panScrollTimeout=setTimeout(()=>{c?.(f,m),e.isPanScrolling=!1},150)}}function Jy({noWheelClassName:e,preventScrolling:t,d3ZoomHandler:n}){return function(o,r){let s=o.type==="wheel",i=!t&&s&&!o.ctrlKey,a=fn(o,e);if(o.ctrlKey&&s&&a&&o.preventDefault(),i||a)return null;o.preventDefault(),n.call(this,o,r)}}function Qy({zoomPanValues:e,onDraggingChange:t,onPanZoomStart:n}){return o=>{if(o.sourceEvent?.internal)return;let r=wi(o.transform);e.mouseButton=o.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=r,o.sourceEvent?.type==="mousedown"&&t(!0),n&&n?.(o.sourceEvent,r)}}function eb({zoomPanValues:e,panOnDrag:t,onPaneContextMenu:n,onTransformChange:o,onPanZoom:r}){return s=>{e.usedRightMouseButton=!!(n&&$d(t,e.mouseButton??0)),s.sourceEvent?.sync||o([s.transform.x,s.transform.y,s.transform.k]),r&&!s.sourceEvent?.internal&&r?.(s.sourceEvent,wi(s.transform))}}function tb({zoomPanValues:e,panOnDrag:t,panOnScroll:n,onDraggingChange:o,onPanZoomEnd:r,onPaneContextMenu:s}){return i=>{if(!i.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,s&&$d(t,e.mouseButton??0)&&!e.usedRightMouseButton&&i.sourceEvent&&s(i.sourceEvent),e.usedRightMouseButton=!1,o(!1),r)){let a=wi(i.transform);e.prevViewport=a,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{r?.(i.sourceEvent,a)},n?150:0)}}}function nb({panActivationKeyPressed:e,zoomActivationKeyPressed:t,zoomOnScroll:n,zoomOnPinch:o,panOnDrag:r,panOnScroll:s,zoomOnDoubleClick:i,userSelectionActive:a,noWheelClassName:l,noPanClassName:c,lib:f,connectionInProgress:h}){return d=>{let g=t||n,b=o&&d.ctrlKey,m=d.type==="wheel";if(d.button===1&&d.type==="mousedown"&&(fn(d,`${f}-flow__node`)||fn(d,`${f}-flow__edge`)||fn(d,`${f}-flow__selection`)||fn(d,`${f}-flow__nodesselection`)))return!0;if(!r&&!g&&!s&&!i&&!o||a||h&&!m||fn(d,l)&&m||fn(d,c)&&(!m||s&&m&&!t)||!o&&d.ctrlKey&&m)return!1;if(!o&&d.type==="touchstart"&&d.touches?.length>1)return d.preventDefault(),!1;if(!g&&!s&&!b&&m||!r&&(d.type==="mousedown"||d.type==="touchstart")||Array.isArray(r)&&!r.includes(d.button)&&d.type==="mousedown")return!1;let y=Array.isArray(r)&&r.includes(d.button)||!d.button||d.button<=1;return(!d.ctrlKey||m||e)&&y}}function Hd({domNode:e,minZoom:t,maxZoom:n,translateExtent:o,viewport:r,onPanZoom:s,onPanZoomStart:i,onPanZoomEnd:a,onDraggingChange:l}){let c={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},f=e.getBoundingClientRect(),h=[[0,0],[f.width,f.height]],d=typeof ResizeObserver<"u"?new ResizeObserver(B=>{let S=B[0];S?.contentRect&&(h=[[0,0],[S.contentRect.width,S.contentRect.height]])}):null;d?.observe(e);let g=cl().extent(()=>h).scaleExtent([t,n]).translateExtent(o),b=je(e).call(g);x({x:r.x,y:r.y,zoom:ho(r.zoom,t,n)},[[0,0],[f.width,f.height]],o);let m=b.on("wheel.zoom"),y=b.on("dblclick.zoom");g.wheelDelta(Ld);async function v(B,S){return b?new Promise(I=>{g?.interpolate(S?.interpolate==="linear"?ao:lo).transform(fl(b,S?.duration,S?.ease,()=>I(!0)),B)}):!1}function k({noWheelClassName:B,noPanClassName:S,onPaneContextMenu:I,userSelectionActive:D,panOnScroll:P,panOnDrag:O,panOnScrollMode:R,panOnScrollSpeed:j,preventScrolling:F,zoomOnPinch:W,zoomOnScroll:oe,zoomOnDoubleClick:G,panActivationKeyPressed:ne=!1,zoomActivationKeyPressed:ae,lib:re,onTransformChange:K,connectionInProgress:Z,paneClickDistance:de,selectionOnDrag:ie}){D&&!c.isZoomingOrPanning&&g.on("zoom",null);let ee=P&&!ae&&!D;g.clickDistance(ie?1/0:!lt(de)||de<0?0:de);let se=ee?Zy({zoomPanValues:c,noWheelClassName:B,d3Selection:b,d3Zoom:g,panOnScrollMode:R,panOnScrollSpeed:j,zoomOnPinch:W,onPanZoomStart:i,onPanZoom:s,onPanZoomEnd:a}):Jy({noWheelClassName:B,preventScrolling:F,d3ZoomHandler:m});b.on("wheel.zoom",se,{passive:!1});let fe=Qy({zoomPanValues:c,onDraggingChange:l,onPanZoomStart:i});g.on("start",fe);let me=eb({zoomPanValues:c,panOnDrag:O,onPaneContextMenu:!!I,onPanZoom:s,onTransformChange:K});g.on("zoom",me);let ye=tb({zoomPanValues:c,panOnDrag:O,panOnScroll:P,onPaneContextMenu:I,onPanZoomEnd:a,onDraggingChange:l});g.on("end",ye);let Ie=nb({panActivationKeyPressed:ne,zoomActivationKeyPressed:ae,panOnDrag:O,zoomOnScroll:oe,panOnScroll:P,zoomOnDoubleClick:G,zoomOnPinch:W,userSelectionActive:D,noPanClassName:S,noWheelClassName:B,lib:re,connectionInProgress:Z});g.filter(Ie),G?b.on("dblclick.zoom",y):b.on("dblclick.zoom",null)}function w(){g.on("zoom",null),d?.disconnect()}async function x(B,S,I){let D=dl(B),P=g?.constrain()(D,S,I);return P&&await v(P),P}async function E(B,S){let I=dl(B);return await v(I,S),I}function _(B){if(b){let S=dl(B),I=b.property("__zoom");(I.k!==B.zoom||I.x!==B.x||I.y!==B.y)&&g?.transform(b,S,null,{sync:!0})}}function M(){let B=b?ll(b.node()):{x:0,y:0,k:1};return{x:B.x,y:B.y,zoom:B.k}}async function C(B,S){return b?new Promise(I=>{g?.interpolate(S?.interpolate==="linear"?ao:lo).scaleTo(fl(b,S?.duration,S?.ease,()=>I(!0)),B)}):!1}async function T(B,S){return b?new Promise(I=>{g?.interpolate(S?.interpolate==="linear"?ao:lo).scaleBy(fl(b,S?.duration,S?.ease,()=>I(!0)),B)}):!1}function U(B){g?.scaleExtent(B)}function z(B){g?.translateExtent(B)}function V(B){let S=!lt(B)||B<0?0:B;g?.clickDistance(S)}return{update:k,destroy:w,setViewport:E,setViewportConstrained:x,getViewport:M,scaleTo:C,scaleBy:T,setScaleExtent:U,setTranslateExtent:z,syncViewport:_,setClickDistance:V}}var mn;(function(e){e.Line="line",e.Handle="handle"})(mn||(mn={}));function ob({width:e,prevWidth:t,height:n,prevHeight:o,affectsX:r,affectsY:s}){let i=e-t,a=n-o,l=[i>0?1:i<0?-1:0,a>0?1:a<0?-1:0];return i&&r&&(l[0]=l[0]*-1),a&&s&&(l[1]=l[1]*-1),l}function cd(e){let t=e.includes("right")||e.includes("left"),n=e.includes("bottom")||e.includes("top"),o=e.includes("left"),r=e.includes("top");return{isHorizontal:t,isVertical:n,affectsX:o,affectsY:r}}function un(e,t){return Math.max(0,t-e)}function dn(e,t){return Math.max(0,e-t)}function oi(e,t,n){return Math.max(0,t-e,e-n)}function ud(e,t){return e?!t:t}function rb(e,t,n,o,r,s,i,a){let{affectsX:l,affectsY:c}=t,{isHorizontal:f,isVertical:h}=t,d=f&&h,{xSnapped:g,ySnapped:b}=n,{minWidth:m,maxWidth:y,minHeight:v,maxHeight:k}=o,{x:w,y:x,width:E,height:_,aspectRatio:M}=e,C=Math.floor(f?g-e.pointerX:0),T=Math.floor(h?b-e.pointerY:0),U=E+(l?-C:C),z=_+(c?-T:T),V=-s[0]*E,B=-s[1]*_,S=oi(U,m,y),I=oi(z,v,k);if(i){let O=0,R=0;l&&C<0?O=un(w+C+V,i[0][0]):!l&&C>0&&(O=dn(w+U+V,i[1][0])),c&&T<0?R=un(x+T+B,i[0][1]):!c&&T>0&&(R=dn(x+z+B,i[1][1])),S=Math.max(S,O),I=Math.max(I,R)}if(a){let O=0,R=0;l&&C>0?O=dn(w+C,a[0][0]):!l&&C<0&&(O=un(w+U,a[1][0])),c&&T>0?R=dn(x+T,a[0][1]):!c&&T<0&&(R=un(x+z,a[1][1])),S=Math.max(S,O),I=Math.max(I,R)}if(r){if(f){let O=oi(U/M,v,k)*M;if(S=Math.max(S,O),i){let R=0;!l&&!c||l&&!c&&d?R=dn(x+B+U/M,i[1][1])*M:R=un(x+B+(l?C:-C)/M,i[0][1])*M,S=Math.max(S,R)}if(a){let R=0;!l&&!c||l&&!c&&d?R=un(x+U/M,a[1][1])*M:R=dn(x+(l?C:-C)/M,a[0][1])*M,S=Math.max(S,R)}}if(h){let O=oi(z*M,m,y)/M;if(I=Math.max(I,O),i){let R=0;!l&&!c||c&&!l&&d?R=dn(w+z*M+V,i[1][0])/M:R=un(w+(c?T:-T)*M+V,i[0][0])/M,I=Math.max(I,R)}if(a){let R=0;!l&&!c||c&&!l&&d?R=un(w+z*M,a[1][0])/M:R=dn(w+(c?T:-T)*M,a[0][0])/M,I=Math.max(I,R)}}}T=T+(T<0?I:-I),C=C+(C<0?S:-S),r&&(d?U>z*M?T=(ud(l,c)?-C:C)/M:C=(ud(l,c)?-T:T)*M:f?(T=C/M,c=l):(C=T*M,l=c));let D=l?w+C:w,P=c?x+T:x;return{width:E+(l?-C:C),height:_+(c?-T:T),x:s[0]*C*(l?-1:1)+D,y:s[1]*T*(c?-1:1)+P}}var zd={width:0,height:0,x:0,y:0},sb={...zd,pointerX:0,pointerY:0,aspectRatio:1};function ib(e,t,n){let o=t.position.x+e.position.x,r=t.position.y+e.position.y,s=e.measured.width??0,i=e.measured.height??0,a=n[0]*s,l=n[1]*i;return[[o-a,r-l],[o+s-a,r+i-l]]}function Bd({domNode:e,nodeId:t,getStoreItems:n,onChange:o,onEnd:r}){let s=je(e),i={controlDirection:cd("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function a({controlPosition:c,boundaries:f,keepAspectRatio:h,resizeDirection:d,onResizeStart:g,onResize:b,onResizeEnd:m,shouldResize:y}){let v={...zd},k={...sb};i={boundaries:f,resizeDirection:d,keepAspectRatio:h,controlDirection:cd(c)};let w,x=null,E=[],_,M,C,T=$a().on("start",U=>{let{nodeLookup:z,transform:V,snapGrid:B,snapToGrid:S,nodeOrigin:I,paneDomNode:D}=n();if(w=z.get(t),!w)return;x=D?.getBoundingClientRect()??null;let{xSnapped:P,ySnapped:O}=gr(U.sourceEvent,{transform:V,snapGrid:B,snapToGrid:S,containerBounds:x});v={width:w.measured.width??0,height:w.measured.height??0,x:w.position.x??0,y:w.position.y??0},k={...v,pointerX:P,pointerY:O,aspectRatio:v.width/v.height},_=void 0,M=Ln(w.extent)?w.extent:void 0,w.parentId&&(w.extent==="parent"||w.expandParent)&&(_=z.get(w.parentId)),_&&w.extent==="parent"&&(M=[[0,0],[_.measured.width,_.measured.height]]),E=[],C=void 0;for(let[R,j]of z)if(j.parentId===t&&(E.push({id:R,position:{...j.position},extent:j.extent}),j.extent==="parent"||j.expandParent)){let F=ib(j,w,j.origin??I);C?C=[[Math.min(F[0][0],C[0][0]),Math.min(F[0][1],C[0][1])],[Math.max(F[1][0],C[1][0]),Math.max(F[1][1],C[1][1])]]:C=F}g?.(U,{...v})}).on("drag",U=>{let{transform:z,snapGrid:V,snapToGrid:B,nodeOrigin:S}=n(),I=gr(U.sourceEvent,{transform:z,snapGrid:V,snapToGrid:B,containerBounds:x}),D=[];if(!w)return;let{x:P,y:O,width:R,height:j}=v,F={},W=w.origin??S,{width:oe,height:G,x:ne,y:ae}=rb(k,i.controlDirection,I,i.boundaries,i.keepAspectRatio,W,M,C),re=oe!==R,K=G!==j,Z=ne!==P&&re,de=ae!==O&&K;if(!Z&&!de&&!re&&!K)return;let ie={prevValues:{...v},startX:k.x,startY:k.y,childNodes:E.map(me=>({...me,position:{...me.position}}))};if((Z||de||W[0]===1||W[1]===1)&&(F.x=Z?ne:v.x,F.y=de?ae:v.y,v.x=F.x,v.y=F.y,E.length>0)){let me=ne-P,ye=ae-O;for(let Ie of E)Ie.position={x:Ie.position.x-me+W[0]*(oe-R),y:Ie.position.y-ye+W[1]*(G-j)},D.push(Ie)}if((re||K)&&(F.width=re&&(!i.resizeDirection||i.resizeDirection==="horizontal")?oe:v.width,F.height=K&&(!i.resizeDirection||i.resizeDirection==="vertical")?G:v.height,v.width=F.width,v.height=F.height),_&&w.expandParent){let me=W[0]*(F.width??0);F.x&&F.x<me&&(v.x=me,k.x=k.x-(F.x-me));let ye=W[1]*(F.height??0);F.y&&F.y<ye&&(v.y=ye,k.y=k.y-(F.y-ye))}let ee=ob({width:v.width,prevWidth:R,height:v.height,prevHeight:j,affectsX:i.controlDirection.affectsX,affectsY:i.controlDirection.affectsY}),se={...v,direction:ee};if(y?.(U,se)===!1){v=ie.prevValues,k.x=ie.startX,k.y=ie.startY,E.forEach((me,ye)=>{me.position=ie.childNodes[ye].position});return}b?.(U,se),o(F,D)}).on("end",U=>{m?.(U,{...v}),r?.({...v})});s.call(T)}function l(){s.on(".drag",null)}return{update:a,destroy:l}}var Qd=Xi(require("react"),1),ef=Xi(Wd(),1);var Gd={},Xd=e=>{let t,n=new Set,o=(f,h)=>{let d=typeof f=="function"?f(t):f;if(!Object.is(d,t)){let g=t;t=h??(typeof d!="object"||d===null)?d:Object.assign({},t,d),n.forEach(b=>b(t,g))}},r=()=>t,l={setState:o,getState:r,getInitialState:()=>c,subscribe:f=>(n.add(f),()=>n.delete(f)),destroy:()=>{(Gd.env?Gd.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},c=t=e(o,r,l);return l},Zd=e=>e?Xd(e):Xd;var{useDebugValue:Nb}=Qd.default,{useSyncExternalStoreWithSelector:_b}=ef.default,Eb=e=>e;function Hl(e,t=Eb,n){let o=_b(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,n);return Nb(o),o}var Jd=(e,t)=>{let n=Zd(e),o=(r,s=t)=>Hl(n,r,s);return Object.assign(o,n),o},tf=(e,t)=>e?Jd(e,t):Jd;function Me(e,t){if(Object.is(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;if(e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(let[o,r]of e)if(!Object.is(r,t.get(o)))return!1;return!0}if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let o of e)if(!t.has(o))return!1;return!0}let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;for(let o of n)if(!Object.prototype.hasOwnProperty.call(t,o)||!Object.is(e[o],t[o]))return!1;return!0}var Cb=require("react-dom"),ki=(0,$.createContext)(null),Mb=ki.Provider,Af=ot.error001("react");function xe(e,t){let n=(0,$.useContext)(ki);if(n===null)throw new Error(Af);return Hl(n,e,t)}function Ce(){let e=(0,$.useContext)(ki);if(e===null)throw new Error(Af);return(0,$.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var nf={display:"none"},Ab={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},Tf="react-flow__node-desc",If="react-flow__edge-desc",Tb="react-flow__aria-live",Ib=e=>e.ariaLiveMessage,Db=e=>e.ariaLabelConfig;function Ob({rfId:e}){let t=xe(Ib);return(0,L.jsx)("div",{id:`${Tb}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:Ab,children:t})}function Pb({rfId:e,disableKeyboardA11y:t}){let n=xe(Db);return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("div",{id:`${Tf}-${e}`,style:nf,children:t?n["node.a11yDescription.default"]:n["node.a11yDescription.keyboardDisabled"]}),(0,L.jsx)("div",{id:`${If}-${e}`,style:nf,children:n["edge.a11yDescription.default"]}),!t&&(0,L.jsx)(Ob,{rfId:e})]})}var Si=(0,$.forwardRef)(({position:e="top-left",children:t,className:n,style:o,...r},s)=>{let i=`${e}`.split("-");return(0,L.jsx)("div",{className:Te(["react-flow__panel",n,...i]),style:o,ref:s,...r,children:t})});Si.displayName="Panel";var of="https://reactflow.dev?utm_source=attribution";function Rb({proOptions:e,position:t="bottom-right"}){return(0,$.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,L.jsx)(Si,{position:t,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${of}`,children:(0,L.jsx)("a",{href:of,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var $b=e=>{let t=[],n=[];for(let[,o]of e.nodeLookup)o.selected&&t.push(o.internals.userNode);for(let[,o]of e.edgeLookup)o.selected&&n.push(o);return{selectedNodes:t,selectedEdges:n}},bi=e=>e.id;function Lb(e,t){return Me(e.selectedNodes.map(bi),t.selectedNodes.map(bi))&&Me(e.selectedEdges.map(bi),t.selectedEdges.map(bi))}function Hb({onSelectionChange:e}){let t=Ce(),{selectedNodes:n,selectedEdges:o}=xe($b,Lb);return(0,$.useEffect)(()=>{let r={nodes:n,edges:o};e?.(r),t.getState().onSelectionChangeHandlers.forEach(s=>s(r))},[n,o,e]),null}var zb=e=>!!e.onSelectionChangeHandlers;function Bb({onSelectionChange:e}){let t=xe(zb);return e||t?(0,L.jsx)(Hb,{onSelectionChange:e}):null}var Df=[0,0],Vb={x:0,y:0,zoom:1},Fb=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],rf=[...Fb,"rfId"],Kb=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),sf={translateExtent:mo,nodeOrigin:Df,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function qb(e){let{setNodes:t,setEdges:n,setMinZoom:o,setMaxZoom:r,setTranslateExtent:s,setNodeExtent:i,reset:a,setDefaultNodesAndEdges:l}=xe(Kb,Me),c=Ce();(0,$.useEffect)(()=>(l(e.defaultNodes,e.defaultEdges),()=>{f.current=sf,a()}),[]);let f=(0,$.useRef)(sf);return(0,$.useEffect)(()=>{for(let h of rf){let d=e[h],g=f.current[h];d!==g&&(typeof e[h]>"u"||(h==="nodes"?t(d):h==="edges"?n(d):h==="minZoom"?o(d):h==="maxZoom"?r(d):h==="translateExtent"?s(d):h==="nodeExtent"?i(d):h==="ariaLabelConfig"?c.setState({ariaLabelConfig:yd(d)}):h==="fitView"?c.setState({fitViewQueued:d}):h==="fitViewOptions"?c.setState({fitViewOptions:d}):c.setState({[h]:d})))}f.current=e},rf.map(h=>e[h])),null}function af(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function jb(e){let[t,n]=(0,$.useState)(e==="system"?null:e);return(0,$.useEffect)(()=>{if(e!=="system"){n(e);return}let o=af(),r=()=>n(o?.matches?"dark":"light");return r(),o?.addEventListener("change",r),()=>{o?.removeEventListener("change",r)}},[e]),t!==null?t:af()?.matches?"dark":"light"}var lf=typeof document<"u"?document:null;function xr(e=null,t={target:lf,actInsideInputWithModifier:!0}){let[n,o]=(0,$.useState)(!1),r=(0,$.useRef)(!1),s=(0,$.useRef)(new Set([])),[i,a]=(0,$.useMemo)(()=>{if(e!==null){let c=(Array.isArray(e)?e:[e]).filter(h=>typeof h=="string").map(h=>h.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),f=c.reduce((h,d)=>h.concat(...d),[]);return[c,f]}return[[],[]]},[e]);return(0,$.useEffect)(()=>{let l=t?.target??lf,c=t?.actInsideInputWithModifier??!0;if(e!==null){let f=g=>{if(r.current=g.ctrlKey||g.metaKey||g.shiftKey||g.altKey,(!r.current||r.current&&!c)&&Al(g))return!1;let m=uf(g.code,a);if(s.current.add(g[m]),cf(i,s.current,!1)){let y=g.composedPath?.()?.[0]||g.target,v=y?.nodeName==="BUTTON"||y?.nodeName==="A";t.preventDefault!==!1&&(r.current||!v)&&g.preventDefault(),o(!0)}},h=g=>{let b=uf(g.code,a);cf(i,s.current,!0)?(o(!1),s.current.clear()):s.current.delete(g[b]),g.key==="Meta"&&s.current.clear(),r.current=!1},d=()=>{s.current.clear(),o(!1)};return l?.addEventListener("keydown",f),l?.addEventListener("keyup",h),window.addEventListener("blur",d),window.addEventListener("contextmenu",d),()=>{l?.removeEventListener("keydown",f),l?.removeEventListener("keyup",h),window.removeEventListener("blur",d),window.removeEventListener("contextmenu",d)}}},[e,o]),n}function cf(e,t,n){return e.filter(o=>n||o.length===t.size).some(o=>o.every(r=>t.has(r)))}function uf(e,t){return t.includes(e)?"code":"key"}var Ub=()=>{let e=Ce();return(0,$.useMemo)(()=>({zoomIn:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1.2,t):!1},zoomOut:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1/1.2,t):!1},zoomTo:async(t,n)=>{let{panZoom:o}=e.getState();return o?o.scaleTo(t,n):!1},getZoom:()=>e.getState().transform[2],setViewport:async(t,n)=>{let{transform:[o,r,s],panZoom:i}=e.getState();return i?(await i.setViewport({x:t.x??o,y:t.y??r,zoom:t.zoom??s},n),!0):!1},getViewport:()=>{let[t,n,o]=e.getState().transform;return{x:t,y:n,zoom:o}},setCenter:async(t,n,o)=>e.getState().setCenter(t,n,o),fitBounds:async(t,n)=>{let{width:o,height:r,minZoom:s,maxZoom:i,panZoom:a}=e.getState(),l=br(t,o,r,s,i,n?.padding??.1);return a?(await a.setViewport(l,{duration:n?.duration,ease:n?.ease,interpolate:n?.interpolate}),!0):!1},screenToFlowPosition:(t,n={})=>{let{transform:o,snapGrid:r,snapToGrid:s,domNode:i}=e.getState();if(!i)return t;let{x:a,y:l}=i.getBoundingClientRect(),c={x:t.x-a,y:t.y-l},f=n.snapGrid??r,h=n.snapToGrid??s;return bo(c,o,h,f)},flowToScreenPosition:t=>{let{transform:n,domNode:o}=e.getState();if(!o)return t;let{x:r,y:s}=o.getBoundingClientRect(),i=$n(t,n);return{x:i.x+r,y:i.y+s}}}),[])};function Of(e,t){let n=[],o=new Map,r=[];for(let s of e)if(s.type==="add"){r.push(s);continue}else if(s.type==="remove"||s.type==="replace")o.set(s.id,[s]);else{let i=o.get(s.id);i?i.push(s):o.set(s.id,[s])}for(let s of t){let i=o.get(s.id);if(!i){n.push(s);continue}if(i[0].type==="remove")continue;if(i[0].type==="replace"){n.push({...i[0].item});continue}let a={...s};for(let l of i)Yb(l,a);n.push(a)}return r.length&&r.forEach(s=>{s.index!==void 0?n.splice(s.index,0,{...s.item}):n.push({...s.item})}),n}function Yb(e,t){switch(e.type){case"select":{t.selected=e.selected;break}case"position":{typeof e.position<"u"&&(t.position=e.position),typeof e.dragging<"u"&&(t.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(t.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(t.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(t.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(t.resizing=e.resizing);break}}}function Pf(e,t){return Of(e,t)}function Rf(e,t){return Of(e,t)}function Hn(e,t){return{id:e,type:"select",selected:t}}function ko(e,t=new Set){let n=[];for(let[o,r]of e){let s=t.has(o);!(r.selected===void 0&&!s)&&r.selected!==s&&n.push(Hn(r.id,s))}return n}function df({items:e=[],lookup:t}){let n=[],o=new Map(e.map(r=>[r.id,r]));for(let[r,s]of e.entries()){let i=t.get(s.id),a=i?.internals?.userNode??i;a!==void 0&&a!==s&&n.push({id:s.id,item:s,type:"replace"}),a===void 0&&n.push({item:s,type:"add",index:r})}for(let[r]of t)o.get(r)===void 0&&n.push({id:r,type:"remove"});return n}function ff(e){return{id:e.id,type:"remove"}}var Wb=Sl("React Flow","https://reactflow.dev/");function Fl(e,t,n={}){return xd(e,t,{...n,onError:n.onError??Wb})}var pf=e=>dd(e),Xb=e=>wl(e);function $f(e){return(0,$.forwardRef)(e)}var Lf=typeof window<"u"?$.useLayoutEffect:$.useEffect;function hf(e){let[t,n]=(0,$.useState)(BigInt(0)),[o]=(0,$.useState)(()=>Gb(()=>n(r=>r+BigInt(1))));return Lf(()=>{let r=o.get();r.length&&(e(r),o.reset())},[t]),o}function Gb(e){let t=[];return{get:()=>t,reset:()=>{t=[]},push:n=>{t.push(n),e()}}}var Hf=(0,$.createContext)(null);function Zb({children:e}){let t=Ce(),n=(0,$.useCallback)(a=>{let{nodes:l=[],setNodes:c,hasDefaultNodes:f,onNodesChange:h,nodeLookup:d,fitViewQueued:g,onNodesChangeMiddlewareMap:b}=t.getState(),m=l;for(let v of a)m=typeof v=="function"?v(m):v;let y=df({items:m,lookup:d});for(let v of b.values())y=v(y);f&&c(m),y.length>0?h?.(y):g&&window.requestAnimationFrame(()=>{let{fitViewQueued:v,nodes:k,setNodes:w}=t.getState();v&&w(k)})},[]),o=hf(n),r=(0,$.useCallback)(a=>{let{edges:l=[],setEdges:c,hasDefaultEdges:f,onEdgesChange:h,edgeLookup:d}=t.getState(),g=l;for(let b of a)g=typeof b=="function"?b(g):b;f?c(g):h&&h(df({items:g,lookup:d}))},[]),s=hf(r),i=(0,$.useMemo)(()=>({nodeQueue:o,edgeQueue:s}),[]);return(0,L.jsx)(Hf.Provider,{value:i,children:e})}function Jb(){let e=(0,$.useContext)(Hf);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var Qb=e=>!!e.panZoom;function kr(){let e=Ub(),t=Ce(),n=Jb(),o=xe(Qb),r=(0,$.useMemo)(()=>{let s=h=>t.getState().nodeLookup.get(h),i=h=>{n.nodeQueue.push(h)},a=h=>{n.edgeQueue.push(h)},l=h=>{let{nodeLookup:d,nodeOrigin:g}=t.getState(),b=pf(h)?h:d.get(h.id),m=b.parentId?_l(b.position,b.measured,b.parentId,d,g):b.position,y={...b,position:m,width:b.measured?.width??b.width,height:b.measured?.height??b.height};return wo(y,b.parentId?void 0:g)},c=(h,d,g={replace:!1})=>{i(b=>b.map(m=>{if(m.id===h){let y=typeof d=="function"?d(m):d;return g.replace&&pf(y)?y:{...m,...y}}return m}))},f=(h,d,g={replace:!1})=>{a(b=>b.map(m=>{if(m.id===h){let y=typeof d=="function"?d(m):d;return g.replace&&Xb(y)?y:{...m,...y}}return m}))};return{getNodes:()=>t.getState().nodes.map(h=>({...h})),getNode:h=>s(h)?.internals.userNode,getInternalNode:s,getEdges:()=>{let{edges:h=[]}=t.getState();return h.map(d=>({...d}))},getEdge:h=>t.getState().edgeLookup.get(h),setNodes:i,setEdges:a,addNodes:h=>{let d=Array.isArray(h)?h:[h];n.nodeQueue.push(g=>[...g,...d])},addEdges:h=>{let d=Array.isArray(h)?h:[h];n.edgeQueue.push(g=>[...g,...d])},toObject:()=>{let{nodes:h=[],edges:d=[],transform:g}=t.getState(),[b,m,y]=g;return{nodes:h.map(v=>({...v})),edges:d.map(v=>({...v})),viewport:{x:b,y:m,zoom:y}}},deleteElements:async({nodes:h=[],edges:d=[]})=>{let{nodes:g,edges:b,onNodesDelete:m,onEdgesDelete:y,triggerNodeChanges:v,triggerEdgeChanges:k,onDelete:w,onBeforeDelete:x}=t.getState(),{nodes:E,edges:_}=await hd({nodesToRemove:h,edgesToRemove:d,nodes:g,edges:b,onBeforeDelete:x}),M=_.length>0,C=E.length>0;if(M){let T=_.map(ff);y?.(_),k(T)}if(C){let T=E.map(ff);m?.(E),v(T)}return(C||M)&&w?.({nodes:E,edges:_}),{deletedNodes:E,deletedEdges:_}},getIntersectingNodes:(h,d=!0,g)=>{let b=kl(h),m=b?h:l(h),y=g!==void 0;if(!m)return[];let{nodeOrigin:v}=t.getState();return(g||t.getState().nodes).filter(k=>{let w=t.getState().nodeLookup.get(k.id);if(w&&!b&&(k.id===h.id||!w.internals.positionAbsolute))return!1;let x=wo(y?k:w,v),E=yr(x,m);return d&&E>0||E>=x.width*x.height||E>=m.width*m.height})},isNodeIntersecting:(h,d,g=!0)=>{let m=kl(h)?h:l(h);if(!m)return!1;let y=yr(m,d);return g&&y>0||y>=d.width*d.height||y>=m.width*m.height},updateNode:c,updateNodeData:(h,d,g={replace:!1})=>{c(h,b=>{let m=typeof d=="function"?d(b):d;return g.replace?{...b,data:m}:{...b,data:{...b.data,...m}}},g)},updateEdge:f,updateEdgeData:(h,d,g={replace:!1})=>{f(h,b=>{let m=typeof d=="function"?d(b):d;return g.replace?{...b,data:m}:{...b,data:{...b.data,...m}}},g)},getNodesBounds:h=>{let{nodeLookup:d,nodeOrigin:g}=t.getState();return bl(h,{nodeLookup:d,nodeOrigin:g})},getHandleConnections:({type:h,id:d,nodeId:g})=>Array.from(t.getState().connectionLookup.get(`${g}-${h}${d?`-${d}`:""}`)?.values()??[]),getNodeConnections:({type:h,handleId:d,nodeId:g})=>Array.from(t.getState().connectionLookup.get(`${g}${h?d?`-${h}-${d}`:`-${h}`:""}`)?.values()??[]),fitView:async h=>{let d=t.getState().fitViewResolver??wd();return t.setState({fitViewQueued:!0,fitViewOptions:h,fitViewResolver:d}),n.nodeQueue.push(g=>[...g]),d.promise}}},[]);return(0,$.useMemo)(()=>({...r,...e,viewportInitialized:o}),[o])}var mf=e=>e.selected,e0=typeof window<"u"?window:void 0;function t0({deleteKeyCode:e,multiSelectionKeyCode:t}){let n=Ce(),{deleteElements:o}=kr(),r=xr(e,{actInsideInputWithModifier:!1}),s=xr(t,{target:e0});(0,$.useEffect)(()=>{if(r){let{edges:i,nodes:a}=n.getState();o({nodes:a.filter(mf),edges:i.filter(mf)}),n.setState({nodesSelectionActive:!1})}},[r]),(0,$.useEffect)(()=>{n.setState({multiSelectionActive:s})},[s])}function n0(e){let t=Ce();(0,$.useEffect)(()=>{let n=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let o=ci(e.current);(o.height===0||o.width===0)&&t.getState().onError?.("004",ot.error004()),t.setState({width:o.width||500,height:o.height||500})};if(e.current){n(),window.addEventListener("resize",n);let o=new ResizeObserver(()=>n());return o.observe(e.current),()=>{window.removeEventListener("resize",n),o.disconnect()}}},[])}var Ni={position:"absolute",width:"100%",height:"100%",top:0,left:0},o0=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function r0({onPaneContextMenu:e,zoomOnScroll:t=!0,zoomOnPinch:n=!0,panOnScroll:o=!1,panActivationKeyPressed:r,panOnScrollSpeed:s=.5,panOnScrollMode:i=Qt.Free,zoomOnDoubleClick:a=!0,panOnDrag:l=!0,defaultViewport:c,translateExtent:f,minZoom:h,maxZoom:d,zoomActivationKeyCode:g,preventScrolling:b=!0,children:m,noWheelClassName:y,noPanClassName:v,onViewportChange:k,isControlledViewport:w,paneClickDistance:x,selectionOnDrag:E}){let _=Ce(),M=(0,$.useRef)(null),{userSelectionActive:C,lib:T,connectionInProgress:U}=xe(o0,Me),z=xr(g),V=(0,$.useRef)();n0(M);let B=(0,$.useCallback)(S=>{k?.({x:S[0],y:S[1],zoom:S[2]}),w||_.setState({transform:S})},[k,w]);return(0,$.useEffect)(()=>{if(M.current){V.current=Hd({domNode:M.current,minZoom:h,maxZoom:d,translateExtent:f,viewport:c,onDraggingChange:P=>_.setState(O=>O.paneDragging===P?O:{paneDragging:P}),onPanZoomStart:(P,O)=>{let{onViewportChangeStart:R,onMoveStart:j}=_.getState();j?.(P,O),R?.(O)},onPanZoom:(P,O)=>{let{onViewportChange:R,onMove:j}=_.getState();j?.(P,O),R?.(O)},onPanZoomEnd:(P,O)=>{let{onViewportChangeEnd:R,onMoveEnd:j}=_.getState();j?.(P,O),R?.(O)}});let{x:S,y:I,zoom:D}=V.current.getViewport();return _.setState({panZoom:V.current,transform:[S,I,D],domNode:M.current.closest(".react-flow")}),()=>{V.current?.destroy()}}},[]),(0,$.useEffect)(()=>{V.current?.update({onPaneContextMenu:e,zoomOnScroll:t,zoomOnPinch:n,panOnScroll:o,panActivationKeyPressed:r,panOnScrollSpeed:s,panOnScrollMode:i,zoomOnDoubleClick:a,panOnDrag:l,zoomActivationKeyPressed:z,preventScrolling:b,noPanClassName:v,userSelectionActive:C,noWheelClassName:y,lib:T,onTransformChange:B,connectionInProgress:U,selectionOnDrag:E,paneClickDistance:x})},[e,t,n,o,r,s,i,a,l,z,b,v,C,y,T,B,U,E,x]),(0,L.jsx)("div",{className:"react-flow__renderer",ref:M,style:Ni,children:m})}var s0=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function i0(){let{userSelectionActive:e,userSelectionRect:t}=xe(s0,Me);return e&&t?(0,L.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:t.width,height:t.height,transform:`translate(${t.x}px, ${t.y}px)`}}):null}var zl=(e,t)=>n=>{n.target===t.current&&e?.(n)},a0=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function l0({isSelecting:e,selectionKeyPressed:t,selectionMode:n=Pn.Full,panOnDrag:o,autoPanOnSelection:r,paneClickDistance:s,selectionOnDrag:i,onSelectionStart:a,onSelectionEnd:l,onPaneClick:c,onPaneContextMenu:f,onPaneScroll:h,onPaneMouseEnter:d,onPaneMouseMove:g,onPaneMouseLeave:b,children:m}){let y=(0,$.useRef)(0),v=Ce(),{userSelectionActive:k,elementsSelectable:w,dragging:x,panBy:E,autoPanSpeed:_}=xe(a0,Me),M=w&&(e||k),C=(0,$.useRef)(null),T=(0,$.useRef)(),U=(0,$.useRef)(new Set),z=(0,$.useRef)(new Set),V=(0,$.useRef)(!1),B=(0,$.useRef)(!1),S=(0,$.useRef)({x:0,y:0}),I=(0,$.useRef)(!1),D=K=>{if(B.current||V.current||v.getState().connection.inProgress){B.current=!1,V.current=!1;return}let{connectionClickStartHandle:Z,connection:de,onClickConnectEnd:ie,resetSelectedElements:ee}=v.getState();if(Z){let se=structuredClone(de);delete se.inProgress,se.toPosition=se.toHandle?se.toHandle.position:null,ie?.(K.nativeEvent,se),v.setState({connectionClickStartHandle:null})}c?.(K),ee(),v.setState({nodesSelectionActive:!1})},P=K=>{if(Array.isArray(o)&&o?.includes(2)){K.preventDefault();return}f?.(K)},O=h?K=>h(K):void 0,R=K=>{B.current&&(K.stopPropagation(),B.current=!1)},j=K=>{if(K.pointerType==="touch"&&o!==!1&&!t)return;let{domNode:Z,transform:de}=v.getState();if(T.current=Z?.getBoundingClientRect(),!T.current)return;let ie=K.target===C.current;if(!ie&&!!K.target.closest(".nokey")||!e||!(i&&ie||t)||K.button!==0||!K.isPrimary)return;K.target?.setPointerCapture?.(K.pointerId),B.current=!1;let{x:fe,y:me}=ct(K.nativeEvent,T.current),ye=bo({x:fe,y:me},de);v.setState({userSelectionRect:{width:0,height:0,startX:ye.x,startY:ye.y,x:fe,y:me}}),ie||(K.stopPropagation(),K.preventDefault())};function F(K,Z){let{userSelectionRect:de}=v.getState();if(!de)return;let{transform:ie,nodeLookup:ee,edgeLookup:se,connectionLookup:fe,triggerNodeChanges:me,triggerEdgeChanges:ye,defaultEdgeOptions:Ie}=v.getState(),rt={x:de.startX,y:de.startY},{x:We,y:Xe}=$n(rt,ie),Se={startX:rt.x,startY:rt.y,x:K<We?K:We,y:Z<Xe?Z:Xe,width:Math.abs(K-We),height:Math.abs(Z-Xe)},wn=U.current,Ct=z.current;U.current=new Set(si(ee,Se,ie,n===Pn.Partial,!0).map(Ge=>Ge.id)),z.current=new Set;let Mt=Ie?.selectable??!0;for(let Ge of U.current){let st=fe.get(Ge);if(st)for(let{edgeId:et}of st.values()){let ft=se.get(et);ft&&(ft.selectable??Mt)&&z.current.add(et)}}if(!El(wn,U.current)){let Ge=ko(ee,U.current);me(Ge)}if(!El(Ct,z.current)){let Ge=ko(se,z.current);ye(Ge)}v.setState({userSelectionRect:Se,userSelectionActive:!0,nodesSelectionActive:!1})}function W(){if(!r||!T.current)return;let[K,Z]=ii(S.current,T.current,_);E({x:K,y:Z}).then(de=>{if(!B.current||!de){y.current=requestAnimationFrame(W);return}let{x:ie,y:ee}=S.current;F(ie,ee),y.current=requestAnimationFrame(W)})}let oe=()=>{cancelAnimationFrame(y.current),y.current=0,I.current=!1};(0,$.useEffect)(()=>()=>oe(),[]);let G=K=>{let{userSelectionRect:Z,transform:de,resetSelectedElements:ie}=v.getState();if(!T.current||!Z)return;let{x:ee,y:se}=ct(K.nativeEvent,T.current);S.current={x:ee,y:se};let fe=$n({x:Z.startX,y:Z.startY},de);if(!B.current){let me=t?0:s;if(Math.hypot(ee-fe.x,se-fe.y)<=me)return;ie(),a?.(K)}B.current=!0,I.current||(W(),I.current=!0),F(ee,se)},ne=K=>{if(!M){K.target===C.current&&v.getState().connection.inProgress&&(V.current=!0);return}K.button===0&&(K.target?.releasePointerCapture?.(K.pointerId),!k&&K.target===C.current&&v.getState().userSelectionRect&&D?.(K),v.setState({userSelectionActive:!1,userSelectionRect:null}),B.current&&(l?.(K),v.setState({nodesSelectionActive:U.current.size>0})),oe())},ae=K=>{K.target?.releasePointerCapture?.(K.pointerId),oe()},re=o===!0||Array.isArray(o)&&o.includes(0);return(0,L.jsxs)("div",{className:Te(["react-flow__pane",{draggable:re,dragging:x,selection:e}]),onClick:M?void 0:zl(D,C),onContextMenu:zl(P,C),onWheel:zl(O,C),onPointerEnter:M?void 0:d,onPointerMove:M?G:g,onPointerUp:ne,onPointerCancel:M?ae:void 0,onPointerDownCapture:M?j:void 0,onClickCapture:M?R:void 0,onPointerLeave:b,ref:C,style:Ni,children:[m,(0,L.jsx)(i0,{})]})}function Vl({id:e,store:t,unselect:n=!1,nodeRef:o}){let{addSelectedNodes:r,unselectNodesAndEdges:s,multiSelectionActive:i,nodeLookup:a,onError:l}=t.getState(),c=a.get(e);if(!c){l?.("012",ot.error012(e));return}t.setState({nodesSelectionActive:!1}),c.selected?(n||c.selected&&i)&&(s({nodes:[c],edges:[]}),requestAnimationFrame(()=>o?.current?.blur())):r([e])}function zf({nodeRef:e,disabled:t=!1,noDragClassName:n,handleSelector:o,nodeId:r,isSelectable:s,nodeClickDistance:i}){let a=Ce(),[l,c]=(0,$.useState)(!1),f=(0,$.useRef)();return(0,$.useEffect)(()=>{if(!t)return f.current=Td({getStoreItems:()=>a.getState(),onNodeMouseDown:h=>{Vl({id:h,store:a,nodeRef:e})},onDragStart:()=>{c(!0)},onDragStop:()=>{c(!1)}}),()=>{f.current?.destroy(),f.current=void 0}},[t,a,e]),(0,$.useEffect)(()=>{t||!e.current||!f.current||f.current.update({noDragClassName:n,handleSelector:o,domNode:e.current,isSelectable:s,nodeId:r,nodeClickDistance:i})},[n,o,t,s,e,r,i]),l}var c0=e=>t=>t.selected&&(t.draggable||e&&typeof t.draggable>"u");function Bf(){let e=Ce();return(0,$.useCallback)(n=>{let{nodeExtent:o,snapToGrid:r,snapGrid:s,nodesDraggable:i,onError:a,updateNodePositions:l,nodeLookup:c,nodeOrigin:f}=e.getState(),h=new Map,d=c0(i),g=r?s[0]:5,b=r?s[1]:5,m=n.direction.x*g*n.factor,y=n.direction.y*b*n.factor;for(let[,v]of c){if(!d(v))continue;let k={x:v.internals.positionAbsolute.x+m,y:v.internals.positionAbsolute.y+y};r&&(k=yo(k,s));let{position:w,positionAbsolute:x}=vl({nodeId:v.id,nextPosition:k,nodeLookup:c,nodeExtent:o,nodeOrigin:f,onError:a});v.position=w,v.internals.positionAbsolute=x,h.set(v.id,v)}l(h)},[])}var Kl=(0,$.createContext)(null),u0=Kl.Provider;Kl.Consumer;var Vf=()=>(0,$.useContext)(Kl),d0=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),Ff=(0,$.createContext)(null);function f0({children:e}){let t=xe(d0,Me);return(0,L.jsx)(Ff.Provider,{value:t,children:e})}function p0(){let e=(0,$.useContext)(Ff);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var h0={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},m0=(e,t,n)=>o=>{let{connectionClickStartHandle:r,connectionMode:s,connection:i}=o,{fromHandle:a,toHandle:l,isValid:c}=i;if(!a&&!r)return h0;let f=l?.nodeId===e&&l?.id===t&&l?.type===n;return{connectingFrom:a?.nodeId===e&&a?.id===t&&a?.type===n,connectingTo:f,clickConnecting:r?.nodeId===e&&r?.id===t&&r?.type===n,isPossibleEndHandle:s===pn.Strict?a?.type!==n:e!==a?.nodeId||t!==a?.id,connectionInProcess:!!a,clickConnectionInProcess:!!r,valid:f&&c}};function g0({type:e="source",position:t=Q.Top,isValidConnection:n,isConnectable:o=!0,isConnectableStart:r=!0,isConnectableEnd:s=!0,id:i,onConnect:a,children:l,className:c,onMouseDown:f,onTouchStart:h,...d},g){let b=i||null,m=e==="target",y=Ce(),v=Vf(),{connectOnClick:k,noPanClassName:w,rfId:x}=p0(),{connectingFrom:E,connectingTo:_,clickConnecting:M,isPossibleEndHandle:C,connectionInProcess:T,clickConnectionInProcess:U,valid:z}=xe(m0(v,b,e),Me);v||y.getState().onError?.("010",ot.error010());let V=I=>{let{defaultEdgeOptions:D,onConnect:P,hasDefaultEdges:O}=y.getState(),R={...D,...I};if(O){let{edges:j,setEdges:F,onError:W}=y.getState();F(Fl(R,j,{onError:W}))}P?.(R),a?.(R)},B=I=>{if(!v)return;let D=Tl(I.nativeEvent);if(r&&(D&&I.button===0||!D)){let P=y.getState();gi.onPointerDown(I.nativeEvent,{handleDomNode:I.currentTarget,autoPanOnConnect:P.autoPanOnConnect,connectionMode:P.connectionMode,connectionRadius:P.connectionRadius,domNode:P.domNode,nodeLookup:P.nodeLookup,lib:P.lib,isTarget:m,handleId:b,nodeId:v,flowId:P.rfId,panBy:P.panBy,cancelConnection:P.cancelConnection,onConnectStart:P.onConnectStart,onConnectEnd:(...O)=>y.getState().onConnectEnd?.(...O),updateConnection:P.updateConnection,onConnect:V,isValidConnection:n||((...O)=>y.getState().isValidConnection?.(...O)??!0),getTransform:()=>y.getState().transform,getFromHandle:()=>y.getState().connection.fromHandle,autoPanSpeed:P.autoPanSpeed,dragThreshold:P.connectionDragThreshold})}D?f?.(I):h?.(I)},S=I=>{let{onClickConnectStart:D,onClickConnectEnd:P,connectionClickStartHandle:O,connectionMode:R,isValidConnection:j,lib:F,rfId:W,nodeLookup:oe,connection:G}=y.getState();if(!v||!O&&!r)return;if(!O){D?.(I.nativeEvent,{nodeId:v,handleId:b,handleType:e}),y.setState({connectionClickStartHandle:{nodeId:v,type:e,id:b}});return}let ne=Ml(I.target),ae=n||j,{connection:re,isValid:K}=gi.isValid(I.nativeEvent,{handle:{nodeId:v,id:b,type:e},connectionMode:R,fromNodeId:O.nodeId,fromHandleId:O.id||null,fromType:O.type,isValidConnection:ae,flowId:W,doc:ne,lib:F,nodeLookup:oe});K&&re&&V(re);let Z=structuredClone(G);delete Z.inProgress,Z.toPosition=Z.toHandle?Z.toHandle.position:null,P?.(I,Z),y.setState({connectionClickStartHandle:null})};return(0,L.jsx)("div",{"data-handleid":b,"data-nodeid":v,"data-handlepos":t,"data-id":`${x}-${v}-${b}-${e}`,className:Te(["react-flow__handle",`react-flow__handle-${t}`,"nodrag",w,c,{source:!m,target:m,connectable:o,connectablestart:r,connectableend:s,clickconnecting:M,connectingfrom:E,connectingto:_,valid:z,connectionindicator:o&&(!T||C)&&(T||U?s:r)}]),onMouseDown:B,onTouchStart:B,onClick:k?S:void 0,ref:g,...d,children:l})}var Ft=(0,$.memo)($f(g0));function w0({data:e,isConnectable:t,sourcePosition:n=Q.Bottom}){return(0,L.jsxs)(L.Fragment,{children:[e?.label,(0,L.jsx)(Ft,{type:"source",position:n,isConnectable:t})]})}function y0({data:e,isConnectable:t,targetPosition:n=Q.Top,sourcePosition:o=Q.Bottom}){return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(Ft,{type:"target",position:n,isConnectable:t}),e?.label,(0,L.jsx)(Ft,{type:"source",position:o,isConnectable:t})]})}function b0(){return null}function v0({data:e,isConnectable:t,targetPosition:n=Q.Top}){return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(Ft,{type:"target",position:n,isConnectable:t}),e?.label]})}var xi={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},gf={input:w0,default:y0,output:v0,group:b0};function x0(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var k0=e=>{let{width:t,height:n,x:o,y:r}=go(e.nodeLookup,{filter:s=>!!s.selected});return{width:lt(t)?t:null,height:lt(n)?n:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${o}px,${r}px)`}};function S0({onSelectionContextMenu:e,noPanClassName:t,disableKeyboardA11y:n}){let o=Ce(),{width:r,height:s,transformString:i,userSelectionActive:a}=xe(k0,Me),l=Bf(),c=(0,$.useRef)(null);(0,$.useEffect)(()=>{n||c.current?.focus({preventScroll:!0})},[n]);let f=!a&&r!==null&&s!==null;if(zf({nodeRef:c,disabled:!f}),!f)return null;let h=e?g=>{let b=o.getState().nodes.filter(m=>m.selected);e(g,b)}:void 0,d=g=>{Object.prototype.hasOwnProperty.call(xi,g.key)&&(g.preventDefault(),l({direction:xi[g.key],factor:g.shiftKey?4:1}))};return(0,L.jsx)("div",{className:Te(["react-flow__nodesselection","react-flow__container",t]),style:{transform:i},children:(0,L.jsx)("div",{ref:c,className:"react-flow__nodesselection-rect",onContextMenu:h,tabIndex:n?void 0:-1,onKeyDown:n?void 0:d,style:{width:r,height:s}})})}var wf=typeof window<"u"?window:void 0,N0=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function Kf({children:e,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:s,onPaneScroll:i,paneClickDistance:a,deleteKeyCode:l,selectionKeyCode:c,selectionOnDrag:f,selectionMode:h,onSelectionStart:d,onSelectionEnd:g,multiSelectionKeyCode:b,panActivationKeyCode:m,zoomActivationKeyCode:y,elementsSelectable:v,zoomOnScroll:k,zoomOnPinch:w,panOnScroll:x,panOnScrollSpeed:E,panOnScrollMode:_,zoomOnDoubleClick:M,panOnDrag:C,autoPanOnSelection:T,defaultViewport:U,translateExtent:z,minZoom:V,maxZoom:B,preventScrolling:S,onSelectionContextMenu:I,noWheelClassName:D,noPanClassName:P,disableKeyboardA11y:O,onViewportChange:R,isControlledViewport:j}){let{nodesSelectionActive:F,userSelectionActive:W}=xe(N0,Me),oe=xr(c,{target:wf}),G=xr(m,{target:wf}),ne=G||C,ae=G||x,re=f&&ne!==!0,K=oe||W||re;return t0({deleteKeyCode:l,multiSelectionKeyCode:b}),(0,L.jsx)(r0,{onPaneContextMenu:s,elementsSelectable:v,zoomOnScroll:k,zoomOnPinch:w,panOnScroll:ae,panActivationKeyPressed:G,panOnScrollSpeed:E,panOnScrollMode:_,zoomOnDoubleClick:M,panOnDrag:!oe&&ne,defaultViewport:U,translateExtent:z,minZoom:V,maxZoom:B,zoomActivationKeyCode:y,preventScrolling:S,noWheelClassName:D,noPanClassName:P,onViewportChange:R,isControlledViewport:j,paneClickDistance:a,selectionOnDrag:re,children:(0,L.jsxs)(l0,{onSelectionStart:d,onSelectionEnd:g,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:s,onPaneScroll:i,panOnDrag:ne,autoPanOnSelection:T,isSelecting:!!K,selectionMode:h,selectionKeyPressed:oe,paneClickDistance:a,selectionOnDrag:re,children:[e,F&&(0,L.jsx)(S0,{onSelectionContextMenu:I,noPanClassName:P,disableKeyboardA11y:O})]})})}Kf.displayName="FlowRenderer";var _0=(0,$.memo)(Kf),E0=e=>t=>e?si(t.nodeLookup,{x:0,y:0,width:t.width,height:t.height},t.transform,!0).map(n=>n.id):Array.from(t.nodeLookup.keys());function C0(e){return xe((0,$.useCallback)(E0(e),[e]),Me)}var M0=e=>e.updateNodeInternals;function A0(){let e=xe(M0),[t]=(0,$.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(n=>{let o=new Map;n.forEach(r=>{let s=r.target.getAttribute("data-id");o.set(s,{id:s,nodeElement:r.target,force:!0})}),e(o)}));return(0,$.useEffect)(()=>()=>{t?.disconnect()},[t]),t}function T0({node:e,nodeType:t,hasDimensions:n,resizeObserver:o}){let r=Ce(),s=(0,$.useRef)(null),i=(0,$.useRef)(null),a=(0,$.useRef)(e.sourcePosition),l=(0,$.useRef)(e.targetPosition),c=(0,$.useRef)(t),f=n&&!!e.internals.handleBounds;return(0,$.useEffect)(()=>{s.current&&!e.hidden&&(!f||i.current!==s.current)&&(i.current&&o?.unobserve(i.current),o?.observe(s.current),i.current=s.current)},[f,e.hidden]),(0,$.useEffect)(()=>()=>{i.current&&(o?.unobserve(i.current),i.current=null)},[]),(0,$.useEffect)(()=>{if(s.current){let h=c.current!==t,d=a.current!==e.sourcePosition,g=l.current!==e.targetPosition;(h||d||g)&&(c.current=t,a.current=e.sourcePosition,l.current=e.targetPosition,r.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:s.current,force:!0}]])))}},[e.id,t,e.sourcePosition,e.targetPosition]),s}function I0({id:e,onClick:t,onMouseEnter:n,onMouseMove:o,onMouseLeave:r,onContextMenu:s,onDoubleClick:i,nodesDraggable:a,elementsSelectable:l,nodesConnectable:c,nodesFocusable:f,resizeObserver:h,noDragClassName:d,noPanClassName:g,disableKeyboardA11y:b,rfId:m,nodeTypes:y,nodeClickDistance:v,onError:k}){let{node:w,internals:x,isParent:E}=xe(K=>{let Z=K.nodeLookup.get(e),de=K.parentLookup.has(e);return{node:Z,internals:Z.internals,isParent:de}},Me),_=w.type||"default",M=y?.[_]||gf[_];M===void 0&&(k?.("003",ot.error003(_)),_="default",M=y?.default||gf.default);let C=!!(w.draggable||a&&typeof w.draggable>"u"),T=!!(w.selectable||l&&typeof w.selectable>"u"),U=!!(w.connectable||c&&typeof w.connectable>"u"),z=!!(w.focusable||f&&typeof w.focusable>"u"),V=Ce(),B=Nl(w),S=T0({node:w,nodeType:_,hasDimensions:B,resizeObserver:h}),I=zf({nodeRef:S,disabled:w.hidden||!C,noDragClassName:d,handleSelector:w.dragHandle,nodeId:e,isSelectable:T,nodeClickDistance:v}),D=Bf();if(w.hidden)return null;let P=ut(w),O=x0(w),R=T||C||t||n||o||r,j=n?K=>n(K,{...x.userNode}):void 0,F=o?K=>o(K,{...x.userNode}):void 0,W=r?K=>r(K,{...x.userNode}):void 0,oe=s?K=>s(K,{...x.userNode}):void 0,G=i?K=>i(K,{...x.userNode}):void 0,ne=K=>{let{selectNodesOnDrag:Z,nodeDragThreshold:de}=V.getState();T&&(!Z||!C||de>0)&&Vl({id:e,store:V,nodeRef:S}),t&&t(K,{...x.userNode})},ae=K=>{if(!(Al(K.nativeEvent)||b)){if(hl.includes(K.key)&&T){let Z=K.key==="Escape";Vl({id:e,store:V,unselect:Z,nodeRef:S})}else if(C&&w.selected&&Object.prototype.hasOwnProperty.call(xi,K.key)){K.preventDefault();let{ariaLabelConfig:Z}=V.getState();V.setState({ariaLiveMessage:Z["node.a11yDescription.ariaLiveMessage"]({direction:K.key.replace("Arrow","").toLowerCase(),x:~~x.positionAbsolute.x,y:~~x.positionAbsolute.y})}),D({direction:xi[K.key],factor:K.shiftKey?4:1})}}},re=()=>{if(b||!S.current?.matches(":focus-visible"))return;let{transform:K,width:Z,height:de,autoPanOnNodeFocus:ie,setCenter:ee}=V.getState();if(!ie)return;si(new Map([[e,w]]),{x:0,y:0,width:Z,height:de},K,!0).length>0||ee(w.position.x+P.width/2,w.position.y+P.height/2,{zoom:K[2]})};return(0,L.jsx)("div",{className:Te(["react-flow__node",`react-flow__node-${_}`,{[g]:C},w.className,{selected:w.selected,selectable:T,parent:E,draggable:C,dragging:I}]),ref:S,style:{zIndex:x.z,transform:`translate(${x.positionAbsolute.x}px,${x.positionAbsolute.y}px)`,pointerEvents:R?"all":"none",visibility:B?"visible":"hidden",...w.style,...O},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:j,onMouseMove:F,onMouseLeave:W,onContextMenu:oe,onClick:ne,onDoubleClick:G,onKeyDown:z?ae:void 0,tabIndex:z?0:void 0,onFocus:z?re:void 0,role:w.ariaRole??(z?"group":void 0),"aria-roledescription":"node","aria-describedby":b?void 0:`${Tf}-${m}`,"aria-label":w.ariaLabel,...w.domAttributes,children:(0,L.jsx)(u0,{value:e,children:(0,L.jsx)(M,{id:e,data:w.data,type:_,positionAbsoluteX:x.positionAbsolute.x,positionAbsoluteY:x.positionAbsolute.y,selected:w.selected??!1,selectable:T,draggable:C,deletable:w.deletable??!0,isConnectable:U,sourcePosition:w.sourcePosition,targetPosition:w.targetPosition,dragging:I,dragHandle:w.dragHandle,zIndex:x.z,parentId:w.parentId,...P})})})}var D0=(0,$.memo)(I0),O0=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function qf(e){let{nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,onError:r}=xe(O0,Me),s=C0(e.onlyRenderVisibleElements),i=A0();return(0,L.jsx)("div",{className:"react-flow__nodes",style:Ni,children:s.map(a=>(0,L.jsx)(D0,{id:a,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:i,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,nodeClickDistance:e.nodeClickDistance,onError:r},a))})}qf.displayName="NodeRenderer";var P0=(0,$.memo)(qf);function R0(e){return xe((0,$.useCallback)(n=>{if(!e)return n.edges.map(r=>r.id);let o=[];if(n.width&&n.height)for(let r of n.edges){let s=n.nodeLookup.get(r.source),i=n.nodeLookup.get(r.target);s&&i&&vd({sourceNode:s,targetNode:i,width:n.width,height:n.height,transform:n.transform})&&o.push(r.id)}return o},[e]),Me)}var $0=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e}};return(0,L.jsx)("polyline",{className:"arrow",style:n,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},L0=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e,fill:e}};return(0,L.jsx)("polyline",{className:"arrowclosed",style:n,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},yf={[po.Arrow]:$0,[po.ArrowClosed]:L0};function H0(e){let t=Ce();return(0,$.useMemo)(()=>Object.prototype.hasOwnProperty.call(yf,e)?yf[e]:(t.getState().onError?.("009",ot.error009(e)),null),[e])}var z0=({id:e,type:t,color:n,width:o=12.5,height:r=12.5,markerUnits:s="strokeWidth",strokeWidth:i,orient:a="auto-start-reverse"})=>{let l=H0(t);return l?(0,L.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${o}`,markerHeight:`${r}`,viewBox:"-10 -10 20 20",markerUnits:s,orient:a,refX:"0",refY:"0",children:(0,L.jsx)(l,{color:n,strokeWidth:i})}):null},jf=({defaultColor:e,rfId:t})=>{let n=xe(s=>s.edges),o=xe(s=>s.defaultEdgeOptions),r=(0,$.useMemo)(()=>Sd(n,{id:t,defaultColor:e,defaultMarkerStart:o?.markerStart,defaultMarkerEnd:o?.markerEnd}),[n,o,t,e]);return r.length?(0,L.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,L.jsx)("defs",{children:r.map(s=>(0,L.jsx)(z0,{id:s.id,type:s.type,color:s.color,width:s.width,height:s.height,markerUnits:s.markerUnits,strokeWidth:s.strokeWidth,orient:s.orient},s.id))})}):null};jf.displayName="MarkerDefinitions";var B0=(0,$.memo)(jf);function Uf({x:e,y:t,label:n,labelStyle:o,labelShowBg:r=!0,labelBgStyle:s,labelBgPadding:i=[2,4],labelBgBorderRadius:a=2,children:l,className:c,...f}){let[h,d]=(0,$.useState)({x:1,y:0,width:0,height:0}),g=Te(["react-flow__edge-textwrapper",c]),b=(0,$.useRef)(null);return(0,$.useEffect)(()=>{if(b.current){let m=b.current.getBBox();d({x:m.x,y:m.y,width:m.width,height:m.height})}},[n]),n?(0,L.jsxs)("g",{transform:`translate(${e-h.width/2} ${t-h.height/2})`,className:g,visibility:h.width?"visible":"hidden",...f,children:[r&&(0,L.jsx)("rect",{width:h.width+2*i[0],x:-i[0],y:-i[1],height:h.height+2*i[1],className:"react-flow__edge-textbg",style:s,rx:a,ry:a}),(0,L.jsx)("text",{className:"react-flow__edge-text",y:h.height/2,dy:"0.3em",ref:b,style:o,children:n}),l]}):null}Uf.displayName="EdgeText";var V0=(0,$.memo)(Uf);function _i({path:e,labelX:t,labelY:n,label:o,labelStyle:r,labelShowBg:s,labelBgStyle:i,labelBgPadding:a,labelBgBorderRadius:l,interactionWidth:c=20,...f}){return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("path",{...f,d:e,fill:"none",className:Te(["react-flow__edge-path",f.className])}),c?(0,L.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:c,className:"react-flow__edge-interaction"}):null,o&&lt(t)&&lt(n)?(0,L.jsx)(V0,{x:t,y:n,label:o,labelStyle:r,labelShowBg:s,labelBgStyle:i,labelBgPadding:a,labelBgBorderRadius:l}):null]})}function bf({pos:e,x1:t,y1:n,x2:o,y2:r}){return e===Q.Left||e===Q.Right?[.5*(t+o),n]:[t,.5*(n+r)]}function Yf({sourceX:e,sourceY:t,sourcePosition:n=Q.Bottom,targetX:o,targetY:r,targetPosition:s=Q.Top}){let[i,a]=bf({pos:n,x1:e,y1:t,x2:o,y2:r}),[l,c]=bf({pos:s,x1:o,y1:r,x2:e,y2:t}),[f,h,d,g]=ui({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:i,sourceControlY:a,targetControlX:l,targetControlY:c});return[`M${e},${t} C${i},${a} ${l},${c} ${o},${r}`,f,h,d,g]}function Wf(e){return(0,$.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:s,sourcePosition:i,targetPosition:a,label:l,labelStyle:c,labelShowBg:f,labelBgStyle:h,labelBgPadding:d,labelBgBorderRadius:g,style:b,markerEnd:m,markerStart:y,interactionWidth:v})=>{let[k,w,x]=Yf({sourceX:n,sourceY:o,sourcePosition:i,targetX:r,targetY:s,targetPosition:a}),E=e.isInternal?void 0:t;return(0,L.jsx)(_i,{id:E,path:k,labelX:w,labelY:x,label:l,labelStyle:c,labelShowBg:f,labelBgStyle:h,labelBgPadding:d,labelBgBorderRadius:g,style:b,markerEnd:m,markerStart:y,interactionWidth:v})})}var F0=Wf({isInternal:!1}),Xf=Wf({isInternal:!0});F0.displayName="SimpleBezierEdge";Xf.displayName="SimpleBezierEdgeInternal";function Gf(e){return(0,$.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:s,label:i,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:f,labelBgBorderRadius:h,style:d,sourcePosition:g=Q.Bottom,targetPosition:b=Q.Top,markerEnd:m,markerStart:y,pathOptions:v,interactionWidth:k})=>{let[w,x,E]=vr({sourceX:n,sourceY:o,sourcePosition:g,targetX:r,targetY:s,targetPosition:b,borderRadius:v?.borderRadius,offset:v?.offset,stepPosition:v?.stepPosition}),_=e.isInternal?void 0:t;return(0,L.jsx)(_i,{id:_,path:w,labelX:x,labelY:E,label:i,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:f,labelBgBorderRadius:h,style:d,markerEnd:m,markerStart:y,interactionWidth:k})})}var Zf=Gf({isInternal:!1}),Jf=Gf({isInternal:!0});Zf.displayName="SmoothStepEdge";Jf.displayName="SmoothStepEdgeInternal";function Qf(e){return(0,$.memo)(({id:t,...n})=>{let o=e.isInternal?void 0:t;return(0,L.jsx)(Zf,{...n,id:o,pathOptions:(0,$.useMemo)(()=>({borderRadius:0,offset:n.pathOptions?.offset}),[n.pathOptions?.offset])})})}var K0=Qf({isInternal:!1}),ep=Qf({isInternal:!0});K0.displayName="StepEdge";ep.displayName="StepEdgeInternal";function tp(e){return(0,$.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:s,label:i,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:f,labelBgBorderRadius:h,style:d,markerEnd:g,markerStart:b,interactionWidth:m})=>{let[y,v,k]=fi({sourceX:n,sourceY:o,targetX:r,targetY:s}),w=e.isInternal?void 0:t;return(0,L.jsx)(_i,{id:w,path:y,labelX:v,labelY:k,label:i,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:f,labelBgBorderRadius:h,style:d,markerEnd:g,markerStart:b,interactionWidth:m})})}var q0=tp({isInternal:!1}),np=tp({isInternal:!0});q0.displayName="StraightEdge";np.displayName="StraightEdgeInternal";function op(e){return(0,$.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:s,sourcePosition:i=Q.Bottom,targetPosition:a=Q.Top,label:l,labelStyle:c,labelShowBg:f,labelBgStyle:h,labelBgPadding:d,labelBgBorderRadius:g,style:b,markerEnd:m,markerStart:y,pathOptions:v,interactionWidth:k})=>{let[w,x,E]=di({sourceX:n,sourceY:o,sourcePosition:i,targetX:r,targetY:s,targetPosition:a,curvature:v?.curvature}),_=e.isInternal?void 0:t;return(0,L.jsx)(_i,{id:_,path:w,labelX:x,labelY:E,label:l,labelStyle:c,labelShowBg:f,labelBgStyle:h,labelBgPadding:d,labelBgBorderRadius:g,style:b,markerEnd:m,markerStart:y,interactionWidth:k})})}var j0=op({isInternal:!1}),rp=op({isInternal:!0});j0.displayName="BezierEdge";rp.displayName="BezierEdgeInternal";var vf={default:rp,straight:np,step:ep,smoothstep:Jf,simplebezier:Xf},xf={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},U0=(e,t,n)=>n===Q.Left?e-t:n===Q.Right?e+t:e,Y0=(e,t,n)=>n===Q.Top?e-t:n===Q.Bottom?e+t:e,kf="react-flow__edgeupdater";function Sf({position:e,centerX:t,centerY:n,radius:o=10,onMouseDown:r,onMouseEnter:s,onMouseOut:i,type:a}){return(0,L.jsx)("circle",{onMouseDown:r,onMouseEnter:s,onMouseOut:i,className:Te([kf,`${kf}-${a}`]),cx:U0(t,o,e),cy:Y0(n,o,e),r:o,stroke:"transparent",fill:"transparent"})}function W0({isReconnectable:e,reconnectRadius:t,edge:n,sourceX:o,sourceY:r,targetX:s,targetY:i,sourcePosition:a,targetPosition:l,onReconnect:c,onReconnectStart:f,onReconnectEnd:h,setReconnecting:d,setUpdateHover:g}){let b=Ce(),m=(x,E)=>{if(x.button!==0)return;let{autoPanOnConnect:_,domNode:M,connectionMode:C,connectionRadius:T,lib:U,onConnectStart:z,cancelConnection:V,nodeLookup:B,rfId:S,panBy:I,updateConnection:D}=b.getState(),P=E.type==="target",O=(F,W)=>{d(!1),h?.(F,n,E.type,W)},R=F=>c?.(n,F),j=(F,W)=>{d(!0),f?.(x,n,E.type),z?.(F,W)};gi.onPointerDown(x.nativeEvent,{autoPanOnConnect:_,connectionMode:C,connectionRadius:T,domNode:M,handleId:E.id,nodeId:E.nodeId,nodeLookup:B,isTarget:P,edgeUpdaterType:E.type,lib:U,flowId:S,cancelConnection:V,panBy:I,isValidConnection:(...F)=>b.getState().isValidConnection?.(...F)??!0,onConnect:R,onConnectStart:j,onConnectEnd:(...F)=>b.getState().onConnectEnd?.(...F),onReconnectEnd:O,updateConnection:D,getTransform:()=>b.getState().transform,getFromHandle:()=>b.getState().connection.fromHandle,dragThreshold:b.getState().connectionDragThreshold,handleDomNode:x.currentTarget})},y=x=>m(x,{nodeId:n.target,id:n.targetHandle??null,type:"target"}),v=x=>m(x,{nodeId:n.source,id:n.sourceHandle??null,type:"source"}),k=()=>g(!0),w=()=>g(!1);return(0,L.jsxs)(L.Fragment,{children:[(e===!0||e==="source")&&(0,L.jsx)(Sf,{position:a,centerX:o,centerY:r,radius:t,onMouseDown:y,onMouseEnter:k,onMouseOut:w,type:"source"}),(e===!0||e==="target")&&(0,L.jsx)(Sf,{position:l,centerX:s,centerY:i,radius:t,onMouseDown:v,onMouseEnter:k,onMouseOut:w,type:"target"})]})}function X0({id:e,edgesFocusable:t,edgesReconnectable:n,elementsSelectable:o,onClick:r,onDoubleClick:s,onContextMenu:i,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,reconnectRadius:f,onReconnect:h,onReconnectStart:d,onReconnectEnd:g,rfId:b,edgeTypes:m,noPanClassName:y,onError:v,disableKeyboardA11y:k}){let w=xe(ee=>ee.edgeLookup.get(e)),x=xe(ee=>ee.defaultEdgeOptions);w=x?{...x,...w}:w;let E=w.type||"default",_=m?.[E]||vf[E];_===void 0&&(v?.("011",ot.error011(E)),E="default",_=m?.default||vf.default);let M=!!(w.focusable||t&&typeof w.focusable>"u"),C=typeof h<"u"&&(w.reconnectable||n&&typeof w.reconnectable>"u"),T=!!(w.selectable||o&&typeof w.selectable>"u"),U=(0,$.useRef)(null),[z,V]=(0,$.useState)(!1),[B,S]=(0,$.useState)(!1),I=Ce(),{zIndex:D=w.zIndex,sourceX:P,sourceY:O,targetX:R,targetY:j,sourcePosition:F,targetPosition:W}=xe((0,$.useCallback)(ee=>{let se=ee.nodeLookup.get(w.source),fe=ee.nodeLookup.get(w.target);if(!se||!fe)return xf;let me=kd({id:e,sourceNode:se,targetNode:fe,sourceHandle:w.sourceHandle||null,targetHandle:w.targetHandle||null,connectionMode:ee.connectionMode,onError:v}),ye=bd({selected:w.selected,zIndex:w.zIndex,sourceNode:se,targetNode:fe,elevateOnSelect:ee.elevateEdgesOnSelect,zIndexMode:ee.zIndexMode});return{...me||xf,zIndex:ye}},[w.source,w.target,w.sourceHandle,w.targetHandle,w.selected,w.zIndex,v]),Me),oe=(0,$.useMemo)(()=>w.markerStart?`url('#${pi(w.markerStart,b)}')`:void 0,[w.markerStart,b]),G=(0,$.useMemo)(()=>w.markerEnd?`url('#${pi(w.markerEnd,b)}')`:void 0,[w.markerEnd,b]);if(w.hidden||P===null||O===null||R===null||j===null)return null;let ne=ee=>{let{addSelectedEdges:se,unselectNodesAndEdges:fe,multiSelectionActive:me}=I.getState();T&&(I.setState({nodesSelectionActive:!1}),w.selected&&me?(fe({nodes:[],edges:[w]}),U.current?.blur()):se([e])),r&&r(ee,w)},ae=s?ee=>{s(ee,{...w})}:void 0,re=i?ee=>{i(ee,{...w})}:void 0,K=a?ee=>{a(ee,{...w})}:void 0,Z=l?ee=>{l(ee,{...w})}:void 0,de=c?ee=>{c(ee,{...w})}:void 0,ie=ee=>{if(!k&&hl.includes(ee.key)&&T){let{unselectNodesAndEdges:se,addSelectedEdges:fe}=I.getState();ee.key==="Escape"?(U.current?.blur(),se({edges:[w]})):fe([e])}};return(0,L.jsx)("svg",{style:{zIndex:D},children:(0,L.jsxs)("g",{className:Te(["react-flow__edge",`react-flow__edge-${E}`,w.className,y,{selected:w.selected,animated:w.animated,inactive:!T&&!r,updating:z,selectable:T}]),onClick:ne,onDoubleClick:ae,onContextMenu:re,onMouseEnter:K,onMouseMove:Z,onMouseLeave:de,onKeyDown:M?ie:void 0,tabIndex:M?0:void 0,role:w.ariaRole??(M?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":w.ariaLabel===null?void 0:w.ariaLabel||`Edge from ${w.source} to ${w.target}`,"aria-describedby":M?`${If}-${b}`:void 0,ref:U,...w.domAttributes,children:[!B&&(0,L.jsx)(_,{id:e,source:w.source,target:w.target,type:w.type,selected:w.selected,animated:w.animated,selectable:T,deletable:w.deletable??!0,label:w.label,labelStyle:w.labelStyle,labelShowBg:w.labelShowBg,labelBgStyle:w.labelBgStyle,labelBgPadding:w.labelBgPadding,labelBgBorderRadius:w.labelBgBorderRadius,sourceX:P,sourceY:O,targetX:R,targetY:j,sourcePosition:F,targetPosition:W,data:w.data,style:w.style,sourceHandleId:w.sourceHandle,targetHandleId:w.targetHandle,markerStart:oe,markerEnd:G,pathOptions:"pathOptions"in w?w.pathOptions:void 0,interactionWidth:w.interactionWidth}),C&&(0,L.jsx)(W0,{edge:w,isReconnectable:C,reconnectRadius:f,onReconnect:h,onReconnectStart:d,onReconnectEnd:g,sourceX:P,sourceY:O,targetX:R,targetY:j,sourcePosition:F,targetPosition:W,setUpdateHover:V,setReconnecting:S})]})})}var G0=(0,$.memo)(X0),Z0=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function sp({defaultMarkerColor:e,onlyRenderVisibleElements:t,rfId:n,edgeTypes:o,noPanClassName:r,onReconnect:s,onEdgeContextMenu:i,onEdgeMouseEnter:a,onEdgeMouseMove:l,onEdgeMouseLeave:c,onEdgeClick:f,reconnectRadius:h,onEdgeDoubleClick:d,onReconnectStart:g,onReconnectEnd:b,disableKeyboardA11y:m}){let{edgesFocusable:y,edgesReconnectable:v,elementsSelectable:k,onError:w}=xe(Z0,Me),x=R0(t);return(0,L.jsxs)("div",{className:"react-flow__edges",children:[(0,L.jsx)(B0,{defaultColor:e,rfId:n}),x.map(E=>(0,L.jsx)(G0,{id:E,edgesFocusable:y,edgesReconnectable:v,elementsSelectable:k,noPanClassName:r,onReconnect:s,onContextMenu:i,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,onClick:f,reconnectRadius:h,onDoubleClick:d,onReconnectStart:g,onReconnectEnd:b,rfId:n,onError:w,edgeTypes:o,disableKeyboardA11y:m},E))]})}sp.displayName="EdgeRenderer";var J0=(0,$.memo)(sp),Nf=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function Q0({children:e}){let t=Ce(),n=(0,$.useRef)(null),[o]=(0,$.useState)(()=>t.getState().transform);return Lf(()=>{let r=null,s=()=>{let i=t.getState().transform;r&&i[0]===r[0]&&i[1]===r[1]&&i[2]===r[2]||(r=i,n.current&&(n.current.style.transform=Nf(i)))};return s(),t.subscribe(s)},[t]),(0,L.jsx)("div",{ref:n,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:Nf(o)},children:e})}function ev(e){let t=kr(),n=(0,$.useRef)(!1);(0,$.useEffect)(()=>{!n.current&&t.viewportInitialized&&e&&(setTimeout(()=>e(t),1),n.current=!0)},[e,t.viewportInitialized])}var tv=e=>e.panZoom?.syncViewport;function nv(e){let t=xe(tv),n=Ce();return(0,$.useEffect)(()=>{e&&(t?.(e),n.setState({transform:[e.x,e.y,e.zoom]}))},[e,t]),null}function _f(e){return e.connection.inProgress?{...e.connection,to:bo(e.connection.to,e.transform)}:{...e.connection}}function ov(e){return e?n=>{let o=_f(n);return e(o)}:_f}function rv(e){let t=ov(e);return xe(t,Me)}var sv=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function iv({containerStyle:e,style:t,type:n,component:o}){let{nodesConnectable:r,width:s,height:i,isValid:a,inProgress:l}=xe(sv,Me);return!(s&&r&&l)?null:(0,L.jsx)("svg",{style:e,width:s,height:i,className:"react-flow__connectionline react-flow__container",children:(0,L.jsx)("g",{className:Te(["react-flow__connection",Cl(a)]),children:(0,L.jsx)(ip,{style:t,type:n,CustomComponent:o,isValid:a})})})}var ip=({style:e,type:t=Vt.Bezier,CustomComponent:n,isValid:o})=>{let{inProgress:r,from:s,fromNode:i,fromHandle:a,fromPosition:l,to:c,toNode:f,toHandle:h,toPosition:d,pointer:g}=rv();if(!r)return;if(n)return(0,L.jsx)(n,{connectionLineType:t,connectionLineStyle:e,fromNode:i,fromHandle:a,fromX:s.x,fromY:s.y,toX:c.x,toY:c.y,fromPosition:l,toPosition:d,connectionStatus:Cl(o),toNode:f,toHandle:h,pointer:g});let b="",m={sourceX:s.x,sourceY:s.y,sourcePosition:l,targetX:c.x,targetY:c.y,targetPosition:d};switch(t){case Vt.Bezier:[b]=di(m);break;case Vt.SimpleBezier:[b]=Yf(m);break;case Vt.Step:[b]=vr({...m,borderRadius:0});break;case Vt.SmoothStep:[b]=vr(m);break;default:[b]=fi(m)}return(0,L.jsx)("path",{d:b,fill:"none",className:"react-flow__connection-path",style:e})};ip.displayName="ConnectionLine";var av={};function Ef(e=av){let t=(0,$.useRef)(e),n=Ce();(0,$.useEffect)(()=>{},[e])}function lv(){let e=Ce(),t=(0,$.useRef)(!1);(0,$.useEffect)(()=>{},[])}function ap({nodeTypes:e,edgeTypes:t,onInit:n,onNodeClick:o,onEdgeClick:r,onNodeDoubleClick:s,onEdgeDoubleClick:i,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:f,onSelectionContextMenu:h,onSelectionStart:d,onSelectionEnd:g,connectionLineType:b,connectionLineStyle:m,connectionLineComponent:y,connectionLineContainerStyle:v,selectionKeyCode:k,selectionOnDrag:w,selectionMode:x,multiSelectionKeyCode:E,panActivationKeyCode:_,zoomActivationKeyCode:M,deleteKeyCode:C,onlyRenderVisibleElements:T,elementsSelectable:U,defaultViewport:z,translateExtent:V,minZoom:B,maxZoom:S,preventScrolling:I,defaultMarkerColor:D,zoomOnScroll:P,zoomOnPinch:O,panOnScroll:R,panOnScrollSpeed:j,panOnScrollMode:F,zoomOnDoubleClick:W,panOnDrag:oe,autoPanOnSelection:G,onPaneClick:ne,onPaneMouseEnter:ae,onPaneMouseMove:re,onPaneMouseLeave:K,onPaneScroll:Z,onPaneContextMenu:de,paneClickDistance:ie,nodeClickDistance:ee,onEdgeContextMenu:se,onEdgeMouseEnter:fe,onEdgeMouseMove:me,onEdgeMouseLeave:ye,reconnectRadius:Ie,onReconnect:rt,onReconnectStart:We,onReconnectEnd:Xe,noDragClassName:Se,noWheelClassName:wn,noPanClassName:Ct,disableKeyboardA11y:Mt,nodeExtent:Ge,rfId:st,viewport:et,onViewportChange:ft,nodesDraggable:en}){return Ef(e),Ef(t),lv(),ev(n),nv(et),(0,L.jsx)(_0,{onPaneClick:ne,onPaneMouseEnter:ae,onPaneMouseMove:re,onPaneMouseLeave:K,onPaneContextMenu:de,onPaneScroll:Z,paneClickDistance:ie,deleteKeyCode:C,selectionKeyCode:k,selectionOnDrag:w,selectionMode:x,onSelectionStart:d,onSelectionEnd:g,multiSelectionKeyCode:E,panActivationKeyCode:_,zoomActivationKeyCode:M,elementsSelectable:U,zoomOnScroll:P,zoomOnPinch:O,zoomOnDoubleClick:W,panOnScroll:R,panOnScrollSpeed:j,panOnScrollMode:F,panOnDrag:oe,autoPanOnSelection:G,defaultViewport:z,translateExtent:V,minZoom:B,maxZoom:S,onSelectionContextMenu:h,preventScrolling:I,noDragClassName:Se,noWheelClassName:wn,noPanClassName:Ct,disableKeyboardA11y:Mt,onViewportChange:ft,isControlledViewport:!!et,children:(0,L.jsxs)(Q0,{children:[(0,L.jsx)(J0,{edgeTypes:t,onEdgeClick:r,onEdgeDoubleClick:i,onReconnect:rt,onReconnectStart:We,onReconnectEnd:Xe,onlyRenderVisibleElements:T,onEdgeContextMenu:se,onEdgeMouseEnter:fe,onEdgeMouseMove:me,onEdgeMouseLeave:ye,reconnectRadius:Ie,defaultMarkerColor:D,noPanClassName:Ct,disableKeyboardA11y:Mt,rfId:st}),(0,L.jsx)(iv,{style:m,type:b,component:y,containerStyle:v}),(0,L.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,L.jsx)(P0,{nodeTypes:e,onNodeClick:o,onNodeDoubleClick:s,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:f,nodeClickDistance:ee,onlyRenderVisibleElements:T,noPanClassName:Ct,noDragClassName:Se,disableKeyboardA11y:Mt,nodeExtent:Ge,rfId:st,nodesDraggable:en}),(0,L.jsx)("div",{className:"react-flow__viewport-portal"})]})})}ap.displayName="GraphView";var cv=(0,$.memo)(ap),uv=Sl("React Flow","https://reactflow.dev/"),Cf=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:s,fitView:i,fitViewOptions:a,minZoom:l=.5,maxZoom:c=2,nodeOrigin:f,nodeExtent:h,zIndexMode:d="basic"}={})=>{let g=new Map,b=new Map,m=new Map,y=new Map,v=o??t??[],k=n??e??[],w=f??[0,0],x=h??mo;$l(m,y,v);let{nodesInitialized:E}=hi(k,g,b,{nodeOrigin:w,nodeExtent:x,zIndexMode:d}),_=[0,0,1];if(i&&r&&s){let M=go(g,{filter:z=>!!((z.width||z.initialWidth)&&(z.height||z.initialHeight))}),{x:C,y:T,zoom:U}=br(M,r,s,l,c,a?.padding??.1);_=[C,T,U]}return{rfId:"1",width:r??0,height:s??0,transform:_,nodes:k,nodesInitialized:E,nodeLookup:g,parentLookup:b,edges:v,edgeLookup:y,connectionLookup:m,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:n!==void 0,hasDefaultEdges:o!==void 0,panZoom:null,minZoom:l,maxZoom:c,translateExtent:mo,nodeExtent:x,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:pn.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:w,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:i??!1,fitViewOptions:a,fitViewResolver:null,connection:{...gl},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:uv,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:ml,zIndexMode:d,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},dv=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:s,fitView:i,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:f,nodeExtent:h,zIndexMode:d})=>tf((g,b)=>{async function m(){let{nodeLookup:y,panZoom:v,fitViewOptions:k,fitViewResolver:w,width:x,height:E,minZoom:_,maxZoom:M}=b();v&&(await pd({nodes:y,width:x,height:E,panZoom:v,minZoom:_,maxZoom:M},k),w?.resolve(!0),g({fitViewResolver:null}))}return{...Cf({nodes:e,edges:t,width:r,height:s,fitView:i,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:f,nodeExtent:h,defaultNodes:n,defaultEdges:o,zIndexMode:d}),setNodes:y=>{let{nodeLookup:v,parentLookup:k,nodeOrigin:w,nodeExtent:x,elevateNodesOnSelect:E,fitViewQueued:_,zIndexMode:M,nodesSelectionActive:C}=b(),{nodesInitialized:T,hasSelectedNodes:U}=hi(y,v,k,{nodeOrigin:w,nodeExtent:x,elevateNodesOnSelect:E,checkEquality:!0,zIndexMode:M}),z=C&&U;_&&T?(m(),g({nodes:y,nodesInitialized:T,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:z})):g({nodes:y,nodesInitialized:T,nodesSelectionActive:z})},setEdges:y=>{let{connectionLookup:v,edgeLookup:k}=b();$l(v,k,y),g({edges:y})},setDefaultNodesAndEdges:(y,v)=>{if(y){let{setNodes:k}=b();k(y),g({hasDefaultNodes:!0})}if(v){let{setEdges:k}=b();k(v),g({hasDefaultEdges:!0})}},updateNodeInternals:y=>{let{triggerNodeChanges:v,nodeLookup:k,parentLookup:w,domNode:x,nodeOrigin:E,nodeExtent:_,debug:M,fitViewQueued:C,zIndexMode:T}=b(),{changes:U,updatedInternals:z}=Cd(y,k,w,x,E,_,T);z&&(_d(k,w,{nodeOrigin:E,nodeExtent:_,zIndexMode:T}),C?(m(),g({fitViewQueued:!1,fitViewOptions:void 0})):g({}),U?.length>0&&(M&&console.log("React Flow: trigger node changes",U),v?.(U)))},updateNodePositions:(y,v=!1)=>{let k=[],w=[],{nodeLookup:x,triggerNodeChanges:E,connection:_,updateConnection:M,onNodesChangeMiddlewareMap:C}=b();for(let[T,U]of y){let z=x.get(T),V=!!(z?.expandParent&&z?.parentId&&U?.position),B={id:T,type:"position",position:V?{x:Math.max(0,U.position.x),y:Math.max(0,U.position.y)}:U.position,dragging:v};if(z&&_.inProgress&&_.fromNode.id===z.id){let S=hn(z,_.fromHandle,Q.Left,!0);M({..._,from:S})}V&&z.parentId&&k.push({id:T,parentId:z.parentId,rect:{...U.internals.positionAbsolute,width:U.measured.width??0,height:U.measured.height??0}}),w.push(B)}if(k.length>0){let{parentLookup:T,nodeOrigin:U}=b(),z=mi(k,x,T,U);w.push(...z)}for(let T of C.values())w=T(w);E(w)},triggerNodeChanges:y=>{let{onNodesChange:v,setNodes:k,nodes:w,hasDefaultNodes:x,debug:E}=b();if(y?.length){if(x){let _=Pf(y,w);k(_)}E&&console.log("React Flow: trigger node changes",y),v?.(y)}},triggerEdgeChanges:y=>{let{onEdgesChange:v,setEdges:k,edges:w,hasDefaultEdges:x,debug:E}=b();if(y?.length){if(x){let _=Rf(y,w);k(_)}E&&console.log("React Flow: trigger edge changes",y),v?.(y)}},addSelectedNodes:y=>{let{multiSelectionActive:v,edgeLookup:k,nodeLookup:w,triggerNodeChanges:x,triggerEdgeChanges:E}=b();if(v){let _=y.map(M=>Hn(M,!0));x(_);return}x(ko(w,new Set([...y]))),E(ko(k))},addSelectedEdges:y=>{let{multiSelectionActive:v,edgeLookup:k,nodeLookup:w,triggerNodeChanges:x,triggerEdgeChanges:E}=b();if(v){let _=y.map(M=>Hn(M,!0));E(_);return}E(ko(k,new Set([...y]))),x(ko(w,new Set))},unselectNodesAndEdges:({nodes:y,edges:v}={})=>{let{edges:k,nodes:w,nodeLookup:x,triggerNodeChanges:E,triggerEdgeChanges:_}=b(),M=y||w,C=v||k,T=[];for(let z of M)z.selected&&T.push(Hn(z.id,!1));let U=[];for(let z of C)z.selected&&U.push(Hn(z.id,!1));E(T),_(U)},setMinZoom:y=>{let{panZoom:v,maxZoom:k}=b();v?.setScaleExtent([y,k]),g({minZoom:y})},setMaxZoom:y=>{let{panZoom:v,minZoom:k}=b();v?.setScaleExtent([k,y]),g({maxZoom:y})},setTranslateExtent:y=>{b().panZoom?.setTranslateExtent(y),g({translateExtent:y})},resetSelectedElements:()=>{let{edges:y,nodes:v,triggerNodeChanges:k,triggerEdgeChanges:w,elementsSelectable:x}=b();if(!x)return;let E=v.reduce((M,C)=>C.selected?[...M,Hn(C.id,!1)]:M,[]),_=y.reduce((M,C)=>C.selected?[...M,Hn(C.id,!1)]:M,[]);k(E),w(_)},setNodeExtent:y=>{let{nodes:v,nodeLookup:k,parentLookup:w,nodeOrigin:x,elevateNodesOnSelect:E,nodeExtent:_,zIndexMode:M}=b();y[0][0]===_[0][0]&&y[0][1]===_[0][1]&&y[1][0]===_[1][0]&&y[1][1]===_[1][1]||(hi(v,k,w,{nodeOrigin:x,nodeExtent:y,elevateNodesOnSelect:E,checkEquality:!1,zIndexMode:M}),g({nodeExtent:y}))},panBy:y=>{let{transform:v,width:k,height:w,panZoom:x,translateExtent:E}=b();return Md({delta:y,panZoom:x,transform:v,translateExtent:E,width:k,height:w})},setCenter:async(y,v,k)=>{let{width:w,height:x,maxZoom:E,panZoom:_}=b();if(!_)return!1;let M=typeof k?.zoom<"u"?k.zoom:E;return await _.setViewport({x:w/2-y*M,y:x/2-v*M,zoom:M},{duration:k?.duration,ease:k?.ease,interpolate:k?.interpolate}),!0},cancelConnection:()=>{g({connection:{...gl}})},updateConnection:y=>{g({connection:y})},reset:()=>g({...Cf()})}},Object.is);function ql({initialNodes:e,initialEdges:t,defaultNodes:n,defaultEdges:o,initialWidth:r,initialHeight:s,initialMinZoom:i,initialMaxZoom:a,initialFitViewOptions:l,fitView:c,nodeOrigin:f,nodeExtent:h,zIndexMode:d,children:g}){let[b]=(0,$.useState)(()=>dv({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:s,fitView:c,minZoom:i,maxZoom:a,fitViewOptions:l,nodeOrigin:f,nodeExtent:h,zIndexMode:d}));return(0,L.jsx)(Mb,{value:b,children:(0,L.jsx)(Zb,{children:(0,L.jsx)(f0,{children:g})})})}function fv({children:e,nodes:t,edges:n,defaultNodes:o,defaultEdges:r,width:s,height:i,fitView:a,fitViewOptions:l,minZoom:c,maxZoom:f,nodeOrigin:h,nodeExtent:d,zIndexMode:g}){return(0,$.useContext)(ki)?(0,L.jsx)(L.Fragment,{children:e}):(0,L.jsx)(ql,{initialNodes:t,initialEdges:n,defaultNodes:o,defaultEdges:r,initialWidth:s,initialHeight:i,fitView:a,initialFitViewOptions:l,initialMinZoom:c,initialMaxZoom:f,nodeOrigin:h,nodeExtent:d,zIndexMode:g,children:e})}var pv={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function hv({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,className:r,nodeTypes:s,edgeTypes:i,onNodeClick:a,onEdgeClick:l,onInit:c,onMove:f,onMoveStart:h,onMoveEnd:d,onConnect:g,onConnectStart:b,onConnectEnd:m,onClickConnectStart:y,onClickConnectEnd:v,onNodeMouseEnter:k,onNodeMouseMove:w,onNodeMouseLeave:x,onNodeContextMenu:E,onNodeDoubleClick:_,onNodeDragStart:M,onNodeDrag:C,onNodeDragStop:T,onNodesDelete:U,onEdgesDelete:z,onDelete:V,onSelectionChange:B,onSelectionDragStart:S,onSelectionDrag:I,onSelectionDragStop:D,onSelectionContextMenu:P,onSelectionStart:O,onSelectionEnd:R,onBeforeDelete:j,connectionMode:F,connectionLineType:W=Vt.Bezier,connectionLineStyle:oe,connectionLineComponent:G,connectionLineContainerStyle:ne,deleteKeyCode:ae="Backspace",selectionKeyCode:re="Shift",selectionOnDrag:K=!1,selectionMode:Z=Pn.Full,panActivationKeyCode:de="Space",multiSelectionKeyCode:ie=vo()?"Meta":"Control",zoomActivationKeyCode:ee=vo()?"Meta":"Control",snapToGrid:se,snapGrid:fe,onlyRenderVisibleElements:me=!1,selectNodesOnDrag:ye,nodesDraggable:Ie,autoPanOnNodeFocus:rt,nodesConnectable:We,nodesFocusable:Xe,nodeOrigin:Se=Df,edgesFocusable:wn,edgesReconnectable:Ct,elementsSelectable:Mt=!0,defaultViewport:Ge=Vb,minZoom:st=.5,maxZoom:et=2,translateExtent:ft=mo,preventScrolling:en=!0,nodeExtent:No,defaultMarkerColor:_r="#b1b1b7",zoomOnScroll:Er=!0,zoomOnPinch:Ne=!0,panOnScroll:zn=!1,panOnScrollSpeed:Cr=.5,panOnScrollMode:Mr=Qt.Free,zoomOnDoubleClick:Di=!0,panOnDrag:_o=!0,onPaneClick:Re,onPaneMouseEnter:it,onPaneMouseMove:Ar,onPaneMouseLeave:Ee,onPaneScroll:Eo,onPaneContextMenu:Tr,paneClickDistance:Co=1,nodeClickDistance:Ir=0,children:Mo,onReconnect:Ao,onReconnectStart:To,onReconnectEnd:Io,onEdgeContextMenu:Do,onEdgeDoubleClick:Oi,onEdgeMouseEnter:Oo,onEdgeMouseMove:Pi,onEdgeMouseLeave:At,reconnectRadius:yn=10,onNodesChange:Dr,onEdgesChange:Or,noDragClassName:Pr="nodrag",noWheelClassName:Rr="nowheel",noPanClassName:Bn="nopan",fitView:_e,fitViewOptions:Po,connectOnClick:Vn,attributionPosition:$r,proOptions:bn,defaultEdgeOptions:Tt,elevateNodesOnSelect:Ue=!0,elevateEdgesOnSelect:vn=!1,disableKeyboardA11y:Ve=!1,autoPanOnConnect:De,autoPanOnNodeDrag:Ri,autoPanOnSelection:$i=!0,autoPanSpeed:Li,connectionRadius:Fn,isValidConnection:Hi,onError:Lr,style:zi,id:He,nodeDragThreshold:Y,connectionDragThreshold:Bi,viewport:Ro,onViewportChange:Hr,width:zr,height:Br,colorMode:Vr="light",debug:pe,onScroll:Fr,ariaLabelConfig:Vi,zIndexMode:Kr="basic",...Fi},Ki){let Kt=He||"1",qi=jb(Vr),xn=(0,$.useCallback)(kn=>{kn.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),Fr?.(kn)},[Fr]);return(0,L.jsx)("div",{"data-testid":"rf__wrapper",...Fi,onScroll:xn,style:{...zi,...pv},ref:Ki,className:Te(["react-flow",r,qi]),id:He,role:"application",children:(0,L.jsxs)(fv,{nodes:e,edges:t,width:zr,height:Br,fitView:_e,fitViewOptions:Po,minZoom:st,maxZoom:et,nodeOrigin:Se,nodeExtent:No,zIndexMode:Kr,children:[(0,L.jsx)(qb,{nodes:e,edges:t,defaultNodes:n,defaultEdges:o,onConnect:g,onConnectStart:b,onConnectEnd:m,onClickConnectStart:y,onClickConnectEnd:v,nodesDraggable:Ie,autoPanOnNodeFocus:rt,nodesConnectable:We,nodesFocusable:Xe,edgesFocusable:wn,edgesReconnectable:Ct,elementsSelectable:Mt,elevateNodesOnSelect:Ue,elevateEdgesOnSelect:vn,minZoom:st,maxZoom:et,nodeExtent:No,onNodesChange:Dr,onEdgesChange:Or,snapToGrid:se,snapGrid:fe,connectionMode:F,translateExtent:ft,connectOnClick:Vn,defaultEdgeOptions:Tt,fitView:_e,fitViewOptions:Po,onNodesDelete:U,onEdgesDelete:z,onDelete:V,onNodeDragStart:M,onNodeDrag:C,onNodeDragStop:T,onSelectionDrag:I,onSelectionDragStart:S,onSelectionDragStop:D,onMove:f,onMoveStart:h,onMoveEnd:d,noPanClassName:Bn,nodeOrigin:Se,rfId:Kt,autoPanOnConnect:De,autoPanOnNodeDrag:Ri,autoPanSpeed:Li,onError:Lr,connectionRadius:Fn,isValidConnection:Hi,selectNodesOnDrag:ye,nodeDragThreshold:Y,connectionDragThreshold:Bi,onBeforeDelete:j,debug:pe,ariaLabelConfig:Vi,zIndexMode:Kr}),(0,L.jsx)(cv,{onInit:c,onNodeClick:a,onEdgeClick:l,onNodeMouseEnter:k,onNodeMouseMove:w,onNodeMouseLeave:x,onNodeContextMenu:E,onNodeDoubleClick:_,nodeTypes:s,edgeTypes:i,connectionLineType:W,connectionLineStyle:oe,connectionLineComponent:G,connectionLineContainerStyle:ne,selectionKeyCode:re,selectionOnDrag:K,selectionMode:Z,deleteKeyCode:ae,multiSelectionKeyCode:ie,panActivationKeyCode:de,zoomActivationKeyCode:ee,onlyRenderVisibleElements:me,defaultViewport:Ge,translateExtent:ft,minZoom:st,maxZoom:et,preventScrolling:en,zoomOnScroll:Er,zoomOnPinch:Ne,zoomOnDoubleClick:Di,panOnScroll:zn,panOnScrollSpeed:Cr,panOnScrollMode:Mr,panOnDrag:_o,autoPanOnSelection:$i,onPaneClick:Re,onPaneMouseEnter:it,onPaneMouseMove:Ar,onPaneMouseLeave:Ee,onPaneScroll:Eo,onPaneContextMenu:Tr,paneClickDistance:Co,nodeClickDistance:Ir,onSelectionContextMenu:P,onSelectionStart:O,onSelectionEnd:R,onReconnect:Ao,onReconnectStart:To,onReconnectEnd:Io,onEdgeContextMenu:Do,onEdgeDoubleClick:Oi,onEdgeMouseEnter:Oo,onEdgeMouseMove:Pi,onEdgeMouseLeave:At,reconnectRadius:yn,defaultMarkerColor:_r,noDragClassName:Pr,noWheelClassName:Rr,noPanClassName:Bn,rfId:Kt,disableKeyboardA11y:Ve,nodeExtent:No,viewport:Ro,onViewportChange:Hr,nodesDraggable:Ie}),(0,L.jsx)(Bb,{onSelectionChange:B}),Mo,(0,L.jsx)(Rb,{proOptions:bn,position:$r}),(0,L.jsx)(Pb,{rfId:Kt,disableKeyboardA11y:Ve})]})})}var lp=$f(hv);function cp(e){let[t,n]=(0,$.useState)(e),o=(0,$.useCallback)(r=>n(s=>Pf(r,s)),[]);return[t,n,o]}function up(e){let[t,n]=(0,$.useState)(e),o=(0,$.useCallback)(r=>n(s=>Rf(r,s)),[]);return[t,n,o]}var wC=ot.error014();function mv({dimensions:e,lineWidth:t,variant:n,className:o}){return(0,L.jsx)("path",{strokeWidth:t,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:Te(["react-flow__background-pattern",n,o])})}function gv({radius:e,className:t}){return(0,L.jsx)("circle",{cx:e,cy:e,r:e,className:Te(["react-flow__background-pattern","dots",t])})}var gn;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(gn||(gn={}));var wv={[gn.Dots]:1,[gn.Lines]:1,[gn.Cross]:6},yv=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function dp({id:e,variant:t=gn.Dots,gap:n=20,size:o,lineWidth:r=1,offset:s=0,color:i,bgColor:a,style:l,className:c,patternClassName:f}){let h=(0,$.useRef)(null),{transform:d,patternId:g}=xe(yv,Me),b=o||wv[t],m=t===gn.Dots,y=t===gn.Cross,v=Array.isArray(n)?n:[n,n],k=[v[0]*d[2]||1,v[1]*d[2]||1],w=b*d[2],x=Array.isArray(s)?s:[s,s],E=y?[w,w]:k,_=[x[0]*d[2]+E[0]/2,x[1]*d[2]+E[1]/2],M=`${g}${e||""}`;return(0,L.jsxs)("svg",{className:Te(["react-flow__background",c]),style:{...l,...Ni,"--xy-background-color-props":a,"--xy-background-pattern-color-props":i},ref:h,"data-testid":"rf__background",children:[(0,L.jsx)("pattern",{id:M,x:d[0]%k[0],y:d[1]%k[1],width:k[0],height:k[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${_[0]},-${_[1]})`,children:m?(0,L.jsx)(gv,{radius:w/2,className:f}):(0,L.jsx)(mv,{dimensions:E,lineWidth:r,variant:t,className:f})}),(0,L.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${M})`})]})}dp.displayName="Background";var fp=(0,$.memo)(dp);function bv(){return(0,L.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,L.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function vv(){return(0,L.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,L.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function xv(){return(0,L.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,L.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function kv(){return(0,L.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,L.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function Sv(){return(0,L.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,L.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function vi({children:e,className:t,...n}){return(0,L.jsx)("button",{type:"button",className:Te(["react-flow__controls-button",t]),...n,children:e})}var Nv=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function pp({style:e,showZoom:t=!0,showFitView:n=!0,showInteractive:o=!0,fitViewOptions:r,onZoomIn:s,onZoomOut:i,onFitView:a,onInteractiveChange:l,className:c,children:f,position:h="bottom-left",orientation:d="vertical","aria-label":g}){let b=Ce(),{isInteractive:m,minZoomReached:y,maxZoomReached:v,ariaLabelConfig:k}=xe(Nv,Me),{zoomIn:w,zoomOut:x,fitView:E}=kr(),_=()=>{w(),s?.()},M=()=>{x(),i?.()},C=()=>{E(r),a?.()},T=()=>{b.setState({nodesDraggable:!m,nodesConnectable:!m,elementsSelectable:!m}),l?.(!m)};return(0,L.jsxs)(Si,{className:Te(["react-flow__controls",d==="horizontal"?"horizontal":"vertical",c]),position:h,style:e,"data-testid":"rf__controls","aria-label":g??k["controls.ariaLabel"],children:[t&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(vi,{onClick:_,className:"react-flow__controls-zoomin",title:k["controls.zoomIn.ariaLabel"],"aria-label":k["controls.zoomIn.ariaLabel"],disabled:v,children:(0,L.jsx)(bv,{})}),(0,L.jsx)(vi,{onClick:M,className:"react-flow__controls-zoomout",title:k["controls.zoomOut.ariaLabel"],"aria-label":k["controls.zoomOut.ariaLabel"],disabled:y,children:(0,L.jsx)(vv,{})})]}),n&&(0,L.jsx)(vi,{className:"react-flow__controls-fitview",onClick:C,title:k["controls.fitView.ariaLabel"],"aria-label":k["controls.fitView.ariaLabel"],children:(0,L.jsx)(xv,{})}),o&&(0,L.jsx)(vi,{className:"react-flow__controls-interactive",onClick:T,title:k["controls.interactive.ariaLabel"],"aria-label":k["controls.interactive.ariaLabel"],children:m?(0,L.jsx)(Sv,{}):(0,L.jsx)(kv,{})}),f]})}pp.displayName="Controls";var hp=(0,$.memo)(pp);function _v({id:e,x:t,y:n,width:o,height:r,style:s,color:i,strokeColor:a,strokeWidth:l,className:c,borderRadius:f,shapeRendering:h,selected:d,onClick:g}){let{background:b,backgroundColor:m}=s||{},y=i||b||m;return(0,L.jsx)("rect",{className:Te(["react-flow__minimap-node",{selected:d},c]),x:t,y:n,rx:f,ry:f,width:o,height:r,style:{fill:y,stroke:a,strokeWidth:l},shapeRendering:h,onClick:g?v=>g(v,e):void 0})}var Ev=(0,$.memo)(_v),Cv=e=>e.nodes.map(t=>t.id),Bl=e=>e instanceof Function?e:()=>e;function Mv({nodeStrokeColor:e,nodeColor:t,nodeClassName:n="",nodeBorderRadius:o=5,nodeStrokeWidth:r,nodeComponent:s=Ev,onClick:i}){let a=xe(Cv,Me),l=Bl(t),c=Bl(e),f=Bl(n),h=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,L.jsx)(L.Fragment,{children:a.map(d=>(0,L.jsx)(Tv,{id:d,nodeColorFunc:l,nodeStrokeColorFunc:c,nodeClassNameFunc:f,nodeBorderRadius:o,nodeStrokeWidth:r,NodeComponent:s,onClick:i,shapeRendering:h},d))})}function Av({id:e,nodeColorFunc:t,nodeStrokeColorFunc:n,nodeClassNameFunc:o,nodeBorderRadius:r,nodeStrokeWidth:s,shapeRendering:i,NodeComponent:a,onClick:l}){let{node:c,x:f,y:h,width:d,height:g}=xe(b=>{let m=b.nodeLookup.get(e);if(!m)return{node:void 0,x:0,y:0,width:0,height:0};let y=m.internals.userNode,{x:v,y:k}=m.internals.positionAbsolute,{width:w,height:x}=ut(y);return{node:y,x:v,y:k,width:w,height:x}},Me);return!c||c.hidden||!Nl(c)?null:(0,L.jsx)(a,{x:f,y:h,width:d,height:g,style:c.style,selected:!!c.selected,className:o(c),color:t(c),borderRadius:r,strokeColor:n(c),strokeWidth:s,shapeRendering:i,onClick:l,id:c.id})}var Tv=(0,$.memo)(Av),Iv=(0,$.memo)(Mv),Dv=200,Ov=150,Pv=e=>!e.hidden,Rv=e=>{let t={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},n=!1;for(let o of e.nodeLookup.values())if(!o.hidden){n=!0;break}return{viewBB:t,boundingRect:n?xl(go(e.nodeLookup,{filter:Pv}),t):t,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},Mf=(e,t)=>e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height,$v=(e,t)=>Mf(e.viewBB,t.viewBB)&&Mf(e.boundingRect,t.boundingRect)&&e.rfId===t.rfId&&e.panZoom===t.panZoom&&e.translateExtent===t.translateExtent&&e.flowWidth===t.flowWidth&&e.flowHeight===t.flowHeight&&e.ariaLabelConfig===t.ariaLabelConfig,Lv="react-flow__minimap-desc";function mp({style:e,className:t,nodeStrokeColor:n,nodeColor:o,nodeClassName:r="",nodeBorderRadius:s=5,nodeStrokeWidth:i,nodeComponent:a,bgColor:l,maskColor:c,maskStrokeColor:f,maskStrokeWidth:h,position:d="bottom-right",onClick:g,onNodeClick:b,pannable:m=!1,zoomable:y=!1,ariaLabel:v,inversePan:k,zoomStep:w=1,offsetScale:x=5}){let E=Ce(),_=(0,$.useRef)(null),{boundingRect:M,panZoom:C,viewBB:T,rfId:U,translateExtent:z,flowWidth:V,flowHeight:B,ariaLabelConfig:S}=xe(Rv,$v),I=e?.width??Dv,D=e?.height??Ov,P=M.width/I,O=M.height/D,R=Math.max(P,O),j=R*I,F=R*D,W=x*R,oe=M.x-(j-M.width)/2-W,G=M.y-(F-M.height)/2-W,ne=j+W*2,ae=F+W*2,re=`${Lv}-${U}`,K=(0,$.useRef)(0),Z=(0,$.useRef)();K.current=R,(0,$.useEffect)(()=>{let fe=E.getState().panZoom;if(_.current&&fe)return Z.current=Rd({domNode:_.current,panZoom:fe,getTransform:()=>E.getState().transform,getViewScale:()=>K.current}),()=>{Z.current?.destroy()}},[C]),(0,$.useEffect)(()=>{Z.current?.update({translateExtent:z,width:V,height:B,inversePan:k,pannable:m,zoomStep:w,zoomable:y})},[m,y,k,w,z,V,B]);let de=g?fe=>{let[me,ye]=Z.current?.pointer(fe)||[0,0];g(fe,{x:me,y:ye})}:void 0,ie=(0,$.useCallback)((fe,me)=>{let ye=E.getState().nodeLookup.get(me).internals.userNode;b?.(fe,ye)},[b]),ee=b?ie:void 0,se=v??S["minimap.ariaLabel"];return(0,L.jsx)(Si,{position:d,style:{...e,"--xy-minimap-background-color-props":typeof l=="string"?l:void 0,"--xy-minimap-mask-background-color-props":typeof c=="string"?c:void 0,"--xy-minimap-mask-stroke-color-props":typeof f=="string"?f:void 0,"--xy-minimap-mask-stroke-width-props":typeof h=="number"?h*R:void 0,"--xy-minimap-node-background-color-props":typeof o=="string"?o:void 0,"--xy-minimap-node-stroke-color-props":typeof n=="string"?n:void 0,"--xy-minimap-node-stroke-width-props":typeof i=="number"?i:void 0},className:Te(["react-flow__minimap",t]),"data-testid":"rf__minimap",children:(0,L.jsxs)("svg",{width:I,height:D,viewBox:`${oe} ${G} ${ne} ${ae}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":re,ref:_,onClick:de,children:[se&&(0,L.jsx)("title",{id:re,children:se}),(0,L.jsx)(Iv,{onClick:ee,nodeColor:o,nodeStrokeColor:n,nodeBorderRadius:s,nodeClassName:r,nodeStrokeWidth:i,nodeComponent:a}),(0,L.jsx)("path",{className:"react-flow__minimap-mask",d:`M${oe-W},${G-W}h${ne+W*2}v${ae+W*2}h${-ne-W*2}z
        M${T.x},${T.y}h${T.width}v${T.height}h${-T.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}mp.displayName="MiniMap";var yC=(0,$.memo)(mp),Hv=e=>t=>e?`${Math.max(1/t.transform[2],1)}`:void 0,zv={[mn.Line]:"right",[mn.Handle]:"bottom-right"};function Bv({nodeId:e,position:t,variant:n=mn.Handle,className:o,style:r=void 0,children:s,color:i,minWidth:a=10,minHeight:l=10,maxWidth:c=Number.MAX_VALUE,maxHeight:f=Number.MAX_VALUE,keepAspectRatio:h=!1,resizeDirection:d,autoScale:g=!0,shouldResize:b,onResizeStart:m,onResize:y,onResizeEnd:v}){let k=Vf(),w=typeof e=="string"?e:k,x=Ce(),E=(0,$.useRef)(null),_=n===mn.Handle,M=xe((0,$.useCallback)(Hv(_&&g),[_,g]),Me),C=(0,$.useRef)(null),T=t??zv[n];(0,$.useEffect)(()=>{if(!(!E.current||!w))return C.current||(C.current=Bd({domNode:E.current,nodeId:w,getStoreItems:()=>{let{nodeLookup:z,transform:V,snapGrid:B,snapToGrid:S,nodeOrigin:I,domNode:D}=x.getState();return{nodeLookup:z,transform:V,snapGrid:B,snapToGrid:S,nodeOrigin:I,paneDomNode:D}},onChange:(z,V)=>{let{triggerNodeChanges:B,nodeLookup:S,parentLookup:I,nodeOrigin:D}=x.getState(),P=[],O={x:z.x,y:z.y},R=S.get(w);if(R&&R.expandParent&&R.parentId){let j=R.origin??D,F=z.width??R.measured.width??0,W=z.height??R.measured.height??0,oe={id:R.id,parentId:R.parentId,rect:{width:F,height:W,..._l({x:z.x??R.position.x,y:z.y??R.position.y},{width:F,height:W},R.parentId,S,j)}},G=mi([oe],S,I,D);P.push(...G),O.x=z.x?Math.max(j[0]*F,z.x):void 0,O.y=z.y?Math.max(j[1]*W,z.y):void 0}if(O.x!==void 0&&O.y!==void 0){let j={id:w,type:"position",position:{...O}};P.push(j)}if(z.width!==void 0&&z.height!==void 0){let F={id:w,type:"dimensions",resizing:!0,setAttributes:d?d==="horizontal"?"width":"height":!0,dimensions:{width:z.width,height:z.height}};P.push(F)}for(let j of V){let F={...j,type:"position"};P.push(F)}B(P)},onEnd:({width:z,height:V})=>{let B={id:w,type:"dimensions",resizing:!1,dimensions:{width:z,height:V}};x.getState().triggerNodeChanges([B])}})),C.current.update({controlPosition:T,boundaries:{minWidth:a,minHeight:l,maxWidth:c,maxHeight:f},keepAspectRatio:h,resizeDirection:d,onResizeStart:m,onResize:y,onResizeEnd:v,shouldResize:b}),()=>{C.current?.destroy()}},[T,a,l,c,f,h,m,y,v,b]);let U=T.split("-");return(0,L.jsx)("div",{className:Te(["react-flow__resize-control","nodrag",...U,n,o]),ref:E,style:{...r,scale:M,...i&&{[_?"backgroundColor":"borderColor"]:i}},children:s})}var bC=(0,$.memo)(Bv);var gp=`/* this gets exported as style.css and can be used for the default theming */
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
`;var wp=`/* DSH Workflow Canvas \u2014 client styles. Colors come from DSH theme tokens (--dsw-alias-*). */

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
`;var yp=["start","end","answer","llm","template-transform","if-else","variable-assigner","code","http","agent","knowledge-retrieval"],bp=["equals","notEquals","contains","notContains","startsWith","endsWith","isEmpty","isNotEmpty","gt","lt","gte","lte"],vp=["system","user","assistant"],xp=["llm","http","code","agent"],kp=["string","number","boolean","object","array[string]","array[number]","array[boolean]","array[object]","array[file]"],Et={maxRetries:3,retryIntervalMs:1e3,backoffMultiplier:2,backoffMaxIntervalMs:1e4},Sp=["GET","POST","PUT","PATCH","DELETE","HEAD"],Kv="0.2.0";function jl(e){if(Array.isArray(e.promptMessages)&&e.promptMessages.length>0)return e.promptMessages.map(o=>({role:o.role,text:o.text}));let t=[];typeof e.systemPrompt=="string"&&e.systemPrompt.trim()!==""&&t.push({role:"system",text:e.systemPrompt});let n=typeof e.prompt=="string"&&e.prompt.trim()!==""?e.prompt:"{{input}}";return t.push({role:"user",text:n}),t}function Np(e){if(typeof e!="string"||e.trim()==="")return[];try{let t=JSON.parse(e);if(t===null||typeof t!="object"||Array.isArray(t))return[];let n=t.properties;return n===null||typeof n!="object"||Array.isArray(n)?[]:Object.keys(n).slice(0,50)}catch{return[]}}function _p(){return{version:Kv,kind:"app",app:{mode:"workflow",name:"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:[{id:"start_1",type:"start",position:{x:70,y:190},data:{kind:"start",title:"\u5F00\u59CB",input:"\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E Dify \u4E0E DSH \u7684\u5173\u7CFB\u3002"}},{id:"llm_1",type:"llm",position:{x:390,y:170},data:{kind:"llm",title:"LLM",systemPrompt:"\u4F60\u662F\u4E00\u540D\u4E25\u8C28\u3001\u7B80\u6D01\u7684\u6280\u672F\u52A9\u624B\u3002",prompt:"\u8BF7\u56DE\u7B54\uFF1A{{input}}"}},{id:"end_1",type:"end",position:{x:720,y:190},data:{kind:"end",title:"\u7ED3\u675F"}}],edges:[{id:"edge-start-llm",source:"start_1",target:"llm_1",sourceHandle:"out",targetHandle:"in"},{id:"edge-llm-end",source:"llm_1",target:"end_1",sourceHandle:"out",targetHandle:"in"}]}}}}function Ul(e){return e==="llm"||e==="agent"?[{key:"text",type:"string",value:""}]:e==="http"?[{key:"text",type:"string",value:""},{key:"status",type:"number",value:"0"},{key:"headers",type:"object",value:"{}"}]:[]}var u=require("react/jsx-runtime"),Sr="workflowCanvas",Wl="workflow-canvas",Ep="application/workflow-canvas-node",Cp=JSON.stringify({type:"object",properties:{result:{type:"string",description:"Model result"}},required:["result"],additionalProperties:!1},null,2),Mp=xp,qv=kp.filter(e=>e!=="array[file]");function Yl(e,t,n,o){let r=Number(e);return e.trim()===""||!Number.isFinite(r)?o:Math.min(n,Math.max(t,Math.round(r)))}function jv(e,t,n,o){let r=Number(e);return e.trim()===""||!Number.isFinite(r)?o:Math.min(n,Math.max(t,r))}var Ip=(0,H.createContext)({}),Xl={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"\u4FDD\u5B58","toolbar.run":"\u8FD0\u884C","toolbar.stop":"\u505C\u6B62","toolbar.monitor":"\u76D1\u63A7","toolbar.knowledge":"\u77E5\u8BC6\u5E93","toolbar.reload":"\u91CD\u65B0\u52A0\u8F7D","toolbar.untitled":"\u65B0\u5DE5\u4F5C\u6D41","toolbar.dirty":"\u672A\u4FDD\u5B58","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.default":"\u9ED8\u8BA4\u6A21\u677F","toolbar.apps":"\u5DE5\u4F5C\u6D41","toolbar.new":"\u65B0\u5EFA","toolbar.duplicate":"\u590D\u5236","toolbar.duplicateConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u5C06\u590D\u5236\u5DF2\u4FDD\u5B58\u7248\u672C\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F","toolbar.delete":"\u5220\u9664","toolbar.undo":"\u64A4\u9500","toolbar.redo":"\u91CD\u505A","toolbar.deleteConfirm":"\u786E\u5B9A\u5220\u9664\u5F53\u524D\u5DE5\u4F5C\u6D41\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","toolbar.switchConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u5207\u6362\u5DE5\u4F5C\u6D41\uFF1F","toolbar.import":"\u5BFC\u5165 DSL","toolbar.export":"\u5BFC\u51FA DSL","toolbar.importConfirm":"\u5BFC\u5165 Dify DSL \u4F1A\u66FF\u6362\u5F53\u524D\u753B\u5E03\u5185\u5BB9\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5C06\u4E22\u5931\u3002","toolbar.imported":"\u5DF2\u5BFC\u5165 Dify DSL\uFF08\u5C1A\u672A\u4FDD\u5B58\uFF09","toolbar.exported":"\u5DF2\u5BFC\u51FA Dify DSL","toolbar.loading":"\u52A0\u8F7D\u4E2D\u2026","palette.title":"\u8282\u70B9","palette.start":"\u5F00\u59CB","palette.llm":"LLM","palette.agent":"Agent","palette.end":"\u7ED3\u675F","palette.answer":"\u56DE\u7B54","palette.startDesc":"\u5DE5\u4F5C\u6D41\u5165\u53E3\u4E0E\u7528\u6237\u8F93\u5165","palette.llmDesc":"\u8C03\u7528 DSH \u6A21\u578B","palette.endDesc":"\u8F93\u51FA\u6700\u7EC8\u7ED3\u679C","palette.answerDesc":"\u7EC8\u7AEF\u8F93\u51FA\u56DE\u7B54\u6587\u672C\uFF08Chatflow \u98CE\u683C\uFF09","palette.hint":"\u70B9\u51FB\u6216\u62D6\u62FD\u8282\u70B9\u5230\u753B\u5E03\uFF0C\u62D6\u62FD\u5706\u70B9\u8FDE\u7EBF\u3002\u9009\u4E2D\u8282\u70B9\u540E\u5728\u53F3\u4FA7\u7F16\u8F91\u3002","palette.clickHint":"\u70B9\u51FB\u6DFB\u52A0\u6216\u62D6\u62FD\u5230\u753B\u5E03","inspector.title":"\u8282\u70B9\u5C5E\u6027","inspector.empty":"\u9009\u62E9\u753B\u5E03\u4E0A\u7684\u8282\u70B9\u4EE5\u7F16\u8F91\u5C5E\u6027\u3002\u4E5F\u53EF\u4EE5\u7528 Backspace / Delete \u5220\u9664\u9009\u4E2D\u7684\u8282\u70B9\u6216\u8FDE\u7EBF\u3002","inspector.titleField":"\u8282\u70B9\u540D\u79F0","inspector.input":"\u7528\u6237\u8F93\u5165","inspector.systemPrompt":"System Prompt\uFF08\u53EF\u9009\uFF09","inspector.prompt":"Prompt \u6A21\u677F","inspector.promptHint":"\u4F7F\u7528 {{input}} \u5F15\u7528\u4E0A\u6E38\u8F93\u51FA\u7684\u6587\u672C\u3002","inspector.promptMessages":"\u63D0\u793A\u6D88\u606F","inspector.promptMessagesHint":"\u6BCF\u6761\u6D88\u606F\u90FD\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u7CFB\u7EDF\u6D88\u606F\u901A\u5E38\u653E\u5728\u6700\u524D\u9762\u3002","inspector.messageRole":"\u6D88\u606F\u89D2\u8272","inspector.roleSystem":"\u7CFB\u7EDF","inspector.roleUser":"\u7528\u6237","inspector.roleAssistant":"\u52A9\u624B","inspector.addMessage":"+ \u6DFB\u52A0\u6D88\u606F","inspector.addSystem":"+ \u7CFB\u7EDF","inspector.addUser":"+ \u7528\u6237","inspector.addAssistant":"+ \u52A9\u624B","inspector.moveMessageUp":"\u4E0A\u79FB","inspector.moveMessageDown":"\u4E0B\u79FB","inspector.removeMessage":"\u5220\u9664","inspector.model":"\u6A21\u578B","inspector.modelDefault":"DSH \u9ED8\u8BA4\u6A21\u578B","inspector.modelNone":"\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u6A21\u578B","inspector.endHint":"\u300C\u7ED3\u675F\u300D\u8282\u70B9\u4F1A\u628A\u4E0A\u6E38\u8F93\u51FA\u4F5C\u4E3A\u6700\u7EC8\u7ED3\u679C\u3002","inspector.answer":"\u56DE\u7B54\u5185\u5BB9","inspector.answerHint":"\u652F\u6301\u53D8\u91CF\uFF08\u5982 {{input}}\u3001{{#nodes.<id>.text#}}\uFF09\uFF1B\u300C\u56DE\u7B54\u300D\u662F\u7EC8\u7AEF\u8282\u70B9\uFF0C\u6CA1\u6709\u51FA\u7EBF\uFF1B\u53EF\u540C\u65F6\u5B58\u5728\u591A\u4E2A\u56DE\u7B54\u5206\u652F\u3002","inspector.delete":"\u5220\u9664\u8282\u70B9","inspector.runTo":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","inspector.runToHint":"\u4ECE\u300C\u5F00\u59CB\u300D\u6CBF\u5F53\u524D\u6709\u6548\u8DEF\u5F84\u6267\u884C\u5230\u672C\u8282\u70B9\uFF1B\u4E0D\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E5F\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","inspector.runSingle":"\u4EC5\u8FD0\u884C\u8282\u70B9","inspector.runSingleHint":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF0C\u4E0D\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF1B\u624B\u52A8\u63D0\u4F9B\u8F93\u5165\uFF0C\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","run.title":"\u8FD0\u884C\u7ED3\u679C","run.hint":"\u70B9\u51FB\u300C\u8FD0\u884C\u300D\u6267\u884C\u5DE5\u4F5C\u6D41\u3002","run.empty":"\uFF08\u6A21\u578B\u8FD4\u56DE\u4E3A\u7A7A\uFF09","run.clear":"\u6E05\u7A7A","run.history":"\u5386\u53F2","run.historyTitle":"\u8FD0\u884C\u5386\u53F2","run.historyView":"\u5386\u53F2\u8BB0\u5F55","run.historySuccess":"\u6210\u529F","run.historyFailed":"\u5931\u8D25","run.historyEmpty":"\u6682\u65E0\u8FD0\u884C\u5386\u53F2","run.historyStream":"\u6D41\u5F0F","run.clearHistory":"\u6E05\u7A7A\u5386\u53F2","run.clearHistoryConfirm":"\u786E\u5B9A\u6E05\u7A7A\u5F53\u524D\u5DE5\u4F5C\u6D41\u7684\u5168\u90E8\u8FD0\u884C\u5386\u53F2\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","run.backToResult":"\u8FD4\u56DE\u8FD0\u884C\u7ED3\u679C","run.previewOutput":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","run.previewHint":"\u4EC5\u6267\u884C\u5230\u8BE5\u8282\u70B9\uFF08\u672A\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","run.singleOutput":"\u4EC5\u8FD0\u884C\u8282\u70B9","run.singleHint":"\u4EC5\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF08\u672A\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","single.title":"\u4EC5\u8FD0\u884C\u8282\u70B9","single.desc":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF1B\u4E0D\u4F1A\u8FD0\u884C\u4E0A\u6E38\u6216\u4E0B\u6E38\u8282\u70B9\u3002","single.input":"\u8F93\u5165\uFF08\u4F5C\u4E3A\u8BE5\u8282\u70B9\u7684 input\uFF09","single.note":"\u4E0A\u6E38\u8282\u70B9\u8F93\u51FA\u4E0E\u53D8\u91CF\u4E0A\u4E0B\u6587\u4E3A\u7A7A\uFF1B\u5F15\u7528\u4E0A\u6E38\u8282\u70B9\u6216\u53D8\u91CF\u7684\u6A21\u677F\u53EF\u80FD\u62A5\u9519\u3002","single.run":"\u8FD0\u884C","single.cancel":"\u53D6\u6D88","run.stop":"\u505C\u6B62\u8FD0\u884C","run.cancelled":"\u8FD0\u884C\u5DF2\u53D6\u6D88","monitor.title":"\u8FD0\u884C\u76D1\u63A7","monitor.subtitle":"\u57FA\u4E8E\u4FDD\u7559\u7684\u8FD0\u884C\u5386\u53F2","monitor.retention":"\u6BCF\u5DE5\u4F5C\u6D41\u4FDD\u7559\u6700\u8FD1 20 \u6B21\u8FD0\u884C","monitor.refresh":"\u5237\u65B0","monitor.close":"\u5173\u95ED","monitor.loading":"\u6B63\u5728\u52A0\u8F7D\u76D1\u63A7\u6570\u636E\u2026","monitor.error":"\u76D1\u63A7\u6570\u636E\u52A0\u8F7D\u5931\u8D25","monitor.empty":"\u6682\u65E0\u8FD0\u884C\u6570\u636E","monitor.totalRuns":"\u603B\u8FD0\u884C\u6B21\u6570","monitor.successRate":"\u6210\u529F\u7387","monitor.avgDuration":"\u5E73\u5747\u8017\u65F6","monitor.totalTokens":"Token \u603B\u91CF","monitor.success":"\u6210\u529F","monitor.failed":"\u5931\u8D25","monitor.cancelled":"\u5DF2\u53D6\u6D88","monitor.appsWithRuns":"\u6709\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41","monitor.totalDuration":"\u603B\u8017\u65F6","monitor.inputTokens":"\u8F93\u5165","monitor.outputTokens":"\u8F93\u51FA","monitor.byWorkflow":"\u6309\u5DE5\u4F5C\u6D41","monitor.recentRuns":"\u6700\u8FD1\u8FD0\u884C","monitor.appColumn":"\u5DE5\u4F5C\u6D41","monitor.runs":"\u8FD0\u884C","monitor.rate":"\u6210\u529F\u7387","monitor.avg":"\u5E73\u5747\u8017\u65F6","monitor.tokens":"Token","monitor.lastRun":"\u6700\u8FD1\u8FD0\u884C","kb.title":"\u77E5\u8BC6\u5E93","kb.subtitle":"\u672C\u5730\u6587\u6863 \xB7 \u5206\u5757 \xB7 BM25 \u8BCD\u6CD5\u68C0\u7D22\uFF08v1\uFF09","kb.refresh":"\u5237\u65B0","kb.close":"\u5173\u95ED","kb.name":"\u540D\u79F0","kb.description":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","kb.create":"\u65B0\u5EFA\u77E5\u8BC6\u5E93","kb.empty":"\u8FD8\u6CA1\u6709\u77E5\u8BC6\u5E93\uFF0C\u5148\u521B\u5EFA\u4E00\u4E2A\u3002","kb.selectHint":"\u9009\u62E9\u5DE6\u4FA7\u7684\u77E5\u8BC6\u5E93\u67E5\u770B\u6587\u6863\u4E0E\u68C0\u7D22\u6D4B\u8BD5\u3002","kb.documents":"\u6587\u6863","kb.addDoc":"\u6DFB\u52A0\u6587\u6863","kb.docTitle":"\u6587\u6863\u6807\u9898\uFF08\u53EF\u9009\uFF09","kb.docText":"\u6587\u6863\u5185\u5BB9\uFF08\u7EAF\u6587\u672C\uFF09","kb.docTitlePlaceholder":"\u4F8B\u5982\uFF1A\u4EA7\u54C1\u8BF4\u660E","kb.docTextPlaceholder":"\u7C98\u8D34\u8981\u5165\u5E93\u7684\u7EAF\u6587\u672C\u5185\u5BB9\u2026","kb.docAdd":"\u6DFB\u52A0\u6587\u6863","kb.docDelete":"\u5220\u9664","kb.docDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u6587\u6863\uFF1F","kb.kbDelete":"\u5220\u9664\u77E5\u8BC6\u5E93","kb.kbDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u77E5\u8BC6\u5E93\u53CA\u5176\u5168\u90E8\u6587\u6863\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","kb.chunks":"\u5757","kb.noDocs":"\u6682\u65E0\u6587\u6863","kb.testTitle":"\u68C0\u7D22\u6D4B\u8BD5","kb.query":"\u67E5\u8BE2","kb.queryPlaceholder":"\u8F93\u5165\u8981\u68C0\u7D22\u7684\u95EE\u9898\u6216\u5173\u952E\u8BCD\u2026","kb.topK":"Top K","kb.search":"\u68C0\u7D22","kb.searching":"\u68C0\u7D22\u4E2D\u2026","kb.noHits":"\u6CA1\u6709\u547D\u4E2D\u7ED3\u679C","kb.score":"\u5F97\u5206","kb.totalChunks":"\u603B\u5757\u6570","kb.loading":"\u52A0\u8F7D\u4E2D\u2026","kb.nameRequired":"\u8BF7\u8F93\u5165\u77E5\u8BC6\u5E93\u540D\u79F0","kb.textRequired":"\u8BF7\u8F93\u5165\u6587\u6863\u5185\u5BB9","kb.queryRequired":"\u8BF7\u8F93\u5165\u67E5\u8BE2\u5185\u5BB9","kb.pickFile":"\u8BFB\u53D6\u6587\u672C\u6587\u4EF6","kb.pickFileHint":"\u652F\u6301 .txt / .md / .json / .csv / .log\uFF08\u2264300,000 \u5B57\u7B26\uFF09","kb.fileEmpty":"\u6587\u4EF6\u5185\u5BB9\u4E3A\u7A7A","kb.fileTooLarge":"\u6587\u4EF6\u8D85\u8FC7 300,000 \u5B57\u7B26\u4E0A\u9650","kb.fileReadFailed":"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25","run.step":"\u8282\u70B9","run.output":"\u6700\u7EC8\u8F93\u51FA","run.live":"\u5B9E\u65F6\u8F93\u51FA","run.liveWaiting":"\u7B49\u5F85\u6A21\u578B\u8F93\u51FA\u2026","run.reasoning":"\u63A8\u7406\u8FC7\u7A0B","run.nodeRunning":"\u6267\u884C\u4E2D\u2026","run.nodeDone":"\u5B8C\u6210","run.nodeError":"\u5F02\u5E38","run.retrying":"\u91CD\u8BD5\u4E2D","run.retries":"\u91CD\u8BD5","run.fallbackDefault":"\u9ED8\u8BA4\u503C","run.fallbackFailBranch":"\u5F02\u5E38\u5206\u652F","run.defaultInput":"\u8BF7\u8F93\u5165\u8981\u5904\u7406\u7684\u5185\u5BB9","run.confirmReload":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u91CD\u65B0\u52A0\u8F7D\uFF1F","status.loading":"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u2026","status.saved":"\u5DF2\u4FDD\u5B58","status.running":"\u6B63\u5728\u8FD0\u884C\u2026","status.runningTo":"\u6B63\u5728\u8FD0\u884C\u5230\u8282\u70B9","status.runningSingle":"\u6B63\u5728\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.done":"\u8FD0\u884C\u5B8C\u6210","status.ranTo":"\u5DF2\u8FD0\u884C\u5230\u8282\u70B9","status.ranSingle":"\u5DF2\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.dirty":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","palette.section.basic":"\u57FA\u7840","palette.section.model":"\u6A21\u578B","palette.section.logic":"\u903B\u8F91\u4E0E\u6570\u636E","palette.template":"\u6A21\u677F","palette.templateDesc":"\u62FC\u88C5\u6587\u672C\u4E0E\u53D8\u91CF","palette.ifElse":"\u6761\u4EF6\u5206\u652F","palette.ifElseDesc":"\u6309\u6761\u4EF6\u8D70 true / false \u5206\u652F","palette.assigner":"\u53D8\u91CF\u8D4B\u503C","palette.assignerDesc":"\u5199\u5165\u5DE5\u4F5C\u6D41\u53D8\u91CF\u4F9B\u4E0B\u6E38\u5F15\u7528","inspector.nodeId":"\u8282\u70B9 ID","inspector.template":"\u6A21\u677F","inspector.templateHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.text#}}\u3001{{#vars.<name>#}}\u3002","inspector.varHint":"\u53D8\u91CF\u5199\u6CD5\uFF1A{{input}} \u4E3A\u4E0A\u6E38\u8F93\u51FA\uFF1B{{#nodes.<id>.text#}} \u5F15\u7528\u8282\u70B9\u8F93\u51FA\uFF1B{{#vars.<name>#}} \u5F15\u7528\u53D8\u91CF\u3002","inspector.ifElseHint":"\u6761\u4EF6\u6210\u7ACB\u8D70 true \u51FA\u53E3\uFF0C\u5426\u5219\u8D70 false \u51FA\u53E3\u3002","inspector.logic":"\u6761\u4EF6\u7EC4\u5408","inspector.logicAnd":"\u5168\u90E8\u6EE1\u8DB3\uFF08AND\uFF09","inspector.logicOr":"\u4EFB\u4E00\u6EE1\u8DB3\uFF08OR\uFF09","inspector.condition":"\u6761\u4EF6","inspector.conditionLeft":"\u5DE6\u503C","inspector.conditionOperator":"\u6BD4\u8F83","inspector.conditionRight":"\u53F3\u503C","inspector.addCondition":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.remove":"\u5220\u9664","inspector.assignments":"\u53D8\u91CF\u8D4B\u503C","inspector.assignmentName":"\u53D8\u91CF\u540D","inspector.assignmentValue":"\u503C","inspector.addAssignment":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.assignerHint":"\u6309\u987A\u5E8F\u8D4B\u503C\uFF0C\u4E0B\u6E38\u53EF\u7528 {{#vars.<name>#}} \u8BFB\u53D6\u3002","operator.equals":"\u7B49\u4E8E","operator.notEquals":"\u4E0D\u7B49\u4E8E","operator.contains":"\u5305\u542B","operator.notContains":"\u4E0D\u5305\u542B","operator.startsWith":"\u5F00\u5934\u662F","operator.endsWith":"\u7ED3\u5C3E\u662F","operator.isEmpty":"\u4E3A\u7A7A","operator.isNotEmpty":"\u4E0D\u4E3A\u7A7A","operator.gt":"\u5927\u4E8E\uFF08\u6570\u5B57\uFF09","operator.lt":"\u5C0F\u4E8E\uFF08\u6570\u5B57\uFF09","operator.gte":"\u5927\u4E8E\u7B49\u4E8E","operator.lte":"\u5C0F\u4E8E\u7B49\u4E8E","run.variables":"\u53D8\u91CF","run.branchTrue":"true \u5206\u652F","run.branchFalse":"false \u5206\u652F","palette.section.code":"\u4EE3\u7801\u4E0E\u7F51\u7EDC","palette.code":"\u4EE3\u7801","palette.codeDesc":"\u8FD0\u884C Python / JavaScript \u7247\u6BB5","palette.http":"HTTP","palette.httpDesc":"\u53D1\u8D77\u53D7\u63A7 HTTP \u8BF7\u6C42","palette.agentDesc":"\u8FD0\u884C\u771F\u5B9E DSH Agent\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09","palette.section.knowledge":"\u77E5\u8BC6\u5E93","palette.knowledge":"\u77E5\u8BC6\u68C0\u7D22","palette.knowledgeDesc":"\u4ECE\u672C\u5730\u77E5\u8BC6\u5E93\u68C0\u7D22\u76F8\u5173\u6587\u6863\u5757","inspector.language":"\u8BED\u8A00","inspector.code":"\u4EE3\u7801","inspector.codeHint":"\u5B9A\u4E49 main(inputs) \u5E76\u8FD4\u56DE JSON \u53EF\u5E8F\u5217\u5316\u5BF9\u8C61\uFF1Binputs \u542B input\uFF08\u4E0A\u6E38\u6587\u672C\uFF09\u3001vars\uFF08\u5DE5\u4F5C\u6D41\u53D8\u91CF\uFF09\u3001nodes\uFF08\u5DF2\u6267\u884C\u8282\u70B9\u8F93\u51FA\uFF09\u3002","inspector.method":"\u65B9\u6CD5","inspector.url":"URL","inspector.headers":"Request Headers","inspector.headerName":"Header \u540D","inspector.headerValue":"\u503C","inspector.addHeader":"+ \u6DFB\u52A0 Header","inspector.body":"\u8BF7\u6C42\u4F53","inspector.timeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.httpHint":"URL / Header / Body \u652F\u6301\u53D8\u91CF\uFF1B\u4E0D\u8DDF\u968F\u91CD\u5B9A\u5411\uFF1B\u7981\u6B62\u8BBF\u95EE\u672C\u673A\u4E0E\u5185\u7F51\u5730\u5740\u3002","inspector.modelDefaultOption":"DSH \u9ED8\u8BA4\u6A21\u578B\uFF08\u8DDF\u968F\u8BBE\u7F6E\uFF09","inspector.modelOverrideHint":"\u7559\u7A7A\u5219\u4F7F\u7528 DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u9009\u62E9\u8282\u70B9\u7EA7\u6A21\u578B\u8986\u76D6\uFF0C\u5E76\u8BBE\u7F6E\u6E29\u5EA6\u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","inspector.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","inspector.maxTokens":"\u6700\u5927\u8F93\u51FA Token\uFF08\u53EF\u9009\uFF09","inspector.separateReasoning":"\u542F\u7528 <think> \u63A8\u7406\u6807\u7B7E\u5206\u79BB","inspector.separateReasoningHint":"\u5F00\u542F\u540E\uFF0C<think>\u2026</think> \u5185\u5BB9\u4ECE text \u79FB\u5165 reasoning_content\uFF1BDSH \u539F\u751F reasoning \u59CB\u7EC8\u5355\u72EC\u8F93\u51FA\u3002","inspector.llmParamsHint":"DSH LLM \u670D\u52A1\u5F53\u524D\u652F\u6301 temperature\u3001max_tokens\u3001reasoning_effort\uFF1Btop_p\u3001\u9891\u7387\u60E9\u7F5A\u3001\u5B58\u5728\u60E9\u7F5A\u3001stop \u76EE\u524D\u4E0D\u53EF\u7528\u3002","inspector.structuredOutput":"\u542F\u7528\u7ED3\u6784\u5316\u8F93\u51FA","inspector.structuredOutputHint":"DSH \u5F53\u524D\u6CA1\u6709\u539F\u751F response_format\uFF1A\u542F\u7528\u540E\u4F1A\u628A JSON Schema \u52A0\u5165\u63D0\u793A\u8BCD\uFF0C\u5E76\u5BF9\u6A21\u578B\u8F93\u51FA\u505A JSON \u89E3\u6790\u4E0E Schema \u6821\u9A8C\uFF1B\u4E0D\u7B26\u5408\u65F6\u8282\u70B9\u5931\u8D25\u3002","inspector.schemaFields":"\u5B57\u6BB5","inspector.schemaJson":"JSON Schema","inspector.schemaAddField":"+ \u6DFB\u52A0\u5B57\u6BB5","inspector.schemaRemoveField":"\u5220\u9664","inspector.schemaFieldName":"\u5B57\u6BB5\u540D","inspector.schemaFieldType":"\u7C7B\u578B","inspector.schemaFieldDescription":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","inspector.schemaFieldRequired":"\u5FC5\u586B","inspector.schemaFieldEnumValues":"\u679A\u4E3E\u503C\uFF08\u9017\u53F7\u5206\u9694\uFF09","inspector.schemaEmpty":"\u5C1A\u672A\u914D\u7F6E Schema","inspector.schemaInvalidPrefix":"Schema \u4E0D\u5408\u6CD5\uFF1A","inspector.schemaMustObject":"Schema \u5FC5\u987B\u662F\u4E00\u4E2A JSON \u5BF9\u8C61","inspector.schemaFieldsUnsupported":"\u5F53\u524D Schema \u65E0\u6CD5\u7528\u5B57\u6BB5\u7F16\u8F91\u5668\u5C55\u793A\uFF08\u6839\u9700\u4E3A object \u4E14 properties \u4E3A\u5BF9\u8C61\uFF09\uFF0C\u8BF7\u5728 JSON Schema \u4E2D\u7F16\u8F91\u3002","inspector.structuredOutputResultHint":"\u8FD0\u884C\u6210\u529F\u540E\uFF0C\u6821\u9A8C\u540E\u7684 JSON \u4F5C\u4E3A text \u4E0E structured_output \u5B57\u6BB5\u8F93\u51FA\uFF1B\u9876\u5C42\u5B57\u6BB5\u53EF\u7528 {{#nodes.<id>.structured_output.<field>#}} \u5F15\u7528\u3002","inspector.errorHandling":"\u5F02\u5E38\u5904\u7406","inspector.errorHandlingHint":"\u91CD\u8BD5\u8017\u5C3D\u540E\u6309\u7B56\u7565\u7EE7\u7EED\uFF1B\u5F02\u5E38\u5206\u652F\u9700\u8981\u4ECE\u8282\u70B9\u4E0B\u65B9\u7684\u300C\u5F02\u5E38\u300D\u51FA\u53E3\u8FDE\u63A5\u5230\u5904\u7406\u8282\u70B9\u3002","inspector.retryOnFailure":"\u5931\u8D25\u65F6\u91CD\u8BD5","inspector.retryMax":"\u6700\u5927\u91CD\u8BD5\u6B21\u6570\uFF081\u201310\uFF09","inspector.retryInterval":"\u91CD\u8BD5\u95F4\u9694\uFF08\u6BEB\u79D2\uFF0C100\u20135000\uFF09","inspector.retryBackoff":"\u6307\u6570\u9000\u907F","inspector.retryBackoffHint":"\u5F00\u542F\u540E\u6BCF\u6B21\u91CD\u8BD5\u7684\u7B49\u5F85\u65F6\u95F4\u6309\u9000\u907F\u4E58\u6570\u9012\u589E\uFF0C\u5E76\u53D7\u6700\u5927\u95F4\u9694\u9650\u5236\uFF1B\u5173\u95ED\u65F6\u4F7F\u7528\u56FA\u5B9A\u95F4\u9694\u3002","inspector.retryMultiplier":"\u9000\u907F\u4E58\u6570\uFF081\u201310\uFF09","inspector.retryMaxInterval":"\u6700\u5927\u9000\u907F\u95F4\u9694\uFF08\u6BEB\u79D2\uFF09","inspector.retryHint":"\u4EC5\u7F51\u7EDC\u3001\u6A21\u578B\u670D\u52A1\u3001\u8D85\u65F6\u4E0E 5xx \u7B49\u77AC\u65F6\u5931\u8D25\u4F1A\u81EA\u52A8\u91CD\u8BD5\uFF1B\u53D6\u6D88\u548C\u786E\u5B9A\u6027\u914D\u7F6E\u9519\u8BEF\u4E0D\u91CD\u8BD5\u3002","inspector.errorStrategy":"\u5F02\u5E38\u5904\u7406\u7B56\u7565","inspector.errorStrategyNone":"\u4E2D\u65AD\u8FD0\u884C\uFF08\u9ED8\u8BA4\uFF09","inspector.errorStrategyDefault":"\u4F7F\u7528\u9ED8\u8BA4\u503C\u7EE7\u7EED","inspector.errorStrategyFailBranch":"\u8D70\u5F02\u5E38\u5206\u652F","inspector.defaultValues":"\u5931\u8D25\u65F6\u7684\u9ED8\u8BA4\u8F93\u51FA","inspector.defaultValuesHint":"\u4EC5\u7B56\u7565\u4E3A\u300C\u4F7F\u7528\u9ED8\u8BA4\u503C\u7EE7\u7EED\u300D\u65F6\u751F\u6548\uFF1Btext \u4F5C\u4E3A\u4E0B\u4E00\u8282\u70B9\u7684\u8F93\u5165\uFF0C\u5176\u5B83\u5B57\u6BB5\u901A\u8FC7 {{#nodes.<id>.<\u5B57\u6BB5>#}} \u5F15\u7528\u3002","inspector.defaultValueAdd":"+ \u6DFB\u52A0\u9ED8\u8BA4\u8F93\u51FA","inspector.defaultValueRemove":"\u5220\u9664","inspector.defaultValueKey":"\u8F93\u51FA\u5B57\u6BB5","inspector.defaultValueType":"\u7C7B\u578B","inspector.defaultValueValue":"\u9ED8\u8BA4\u503C","inspector.defaultValueKeyPlaceholder":"\u5B57\u6BB5\u540D","inspector.failBranchHint":"\u8BF7\u628A\u8282\u70B9\u4E0B\u65B9\u7684\u300C\u5F02\u5E38\u300D\u51FA\u53E3\u8FDE\u63A5\u5230\u5904\u7406\u8282\u70B9\u3002\u53D1\u751F\u5931\u8D25\u65F6\uFF0C\u8BE5\u8282\u70B9\u4F1A\u8F93\u51FA error_message\uFF08\u9519\u8BEF\u4FE1\u606F\uFF09\u548C error_type\uFF08\u9519\u8BEF\u4EE3\u7801\uFF09\uFF0C\u5E76\u6CBF\u5F02\u5E38\u5206\u652F\u7EE7\u7EED\u3002","inspector.defaultValueErrorsHint":"\u5931\u8D25\u65F6\u8FD8\u4F1A\u81EA\u52A8\u8F93\u51FA error_message \u4E0E error_type\uFF1B\u9ED8\u8BA4\u503C\u7684\u7C7B\u578B\u4FE1\u606F\u4F1A\u4FDD\u7559\u5728 Dify DSL \u4E2D\u3002","inspector.vars":"\u53EF\u7528\u53D8\u91CF","inspector.varInput":"\u4E0A\u6E38\u8F93\u51FA","inspector.varPrefix":"\u53D8\u91CF","inspector.copied":"\u5DF2\u590D\u5236\uFF1A","inspector.copyFailed":"\u590D\u5236\u5931\u8D25\uFF08\u526A\u8D34\u677F\u4E0D\u53EF\u7528\uFF09","inspector.copyVar":"\u70B9\u51FB\u590D\u5236\u5F15\u7528","inspector.agentTask":"\u4EFB\u52A1 / Prompt","inspector.agentTaskHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u4F1A\u4F5C\u4E3A\u7528\u6237\u6D88\u606F\u53D1\u9001\u7ED9 DSH Agent\u3002","inspector.agentPreset":"Agent Preset\uFF08\u53EF\u9009\uFF09","inspector.agentPresetHint":"\u7559\u7A7A\u4F7F\u7528\u90E8\u7F72\u9ED8\u8BA4\uFF08standard\uFF09\uFF1B\u4F8B\u5982 standard / minimal / ptc / cordis\uFF08\u4EE5\u672C\u673A preset \u4E3A\u51C6\uFF09\u3002","inspector.agentCwd":"\u5DE5\u4F5C\u76EE\u5F55\uFF08\u53EF\u9009\uFF09","inspector.agentCwdHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u5DE5\u4F5C\u76EE\u5F55\uFF1BAgent \u7684\u5DE5\u5177\u5C06\u5728\u6B64\u76EE\u5F55\u6267\u884C\u3002","inspector.agentTimeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.agentMaxSteps":"\u6700\u5927\u6B65\u6570\uFF08\u53EF\u9009\uFF0C\u8F6F\u4E0A\u9650\uFF09","inspector.agentModelNote":"Agent \u8282\u70B9\u652F\u6301\u8282\u70B9\u7EA7\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6\u8986\u76D6\uFF1B\u672A\u8BBE\u7F6E\u65F6\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\u3002","inspector.agentHint":"\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\u7B49\u5F85\uFF0C\u5728\u8D85\u65F6\u524D\u5230\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u3002","inspector.knowledgeBase":"\u77E5\u8BC6\u5E93","inspector.knowledgeNone":"\u672A\u9009\u62E9\u77E5\u8BC6\u5E93","inspector.knowledgeBaseHint":"\u9009\u62E9\u672C\u5730\u77E5\u8BC6\u5E93\uFF1B\u9700\u5148\u5728\u300C\u77E5\u8BC6\u5E93\u300D\u9762\u677F\u521B\u5EFA\u5E76\u6DFB\u52A0\u6587\u6863\u3002","inspector.knowledgeManage":"\u7BA1\u7406\u77E5\u8BC6\u5E93","inspector.knowledgeQuery":"\u67E5\u8BE2\u6A21\u677F","inspector.knowledgeQueryHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.knowledgeTopK":"Top K\uFF081\u201310\uFF09","inspector.knowledgeThreshold":"\u5F97\u5206\u9608\u503C\uFF08\u53EF\u9009\uFF09","inspector.knowledgeHint":"\u6309 [n] \u6807\u9898 (chunk, score) \u4E0E\u6B63\u6587\u683C\u5F0F\u5316\u68C0\u7D22\u7ED3\u679C\u4F5C\u4E3A\u8F93\u51FA\u6587\u672C\uFF1B\u65E0\u547D\u4E2D\u65F6\u8F93\u51FA\u4E3A\u7A7A\u3002\u4E5F\u53EF\u5728\u4E0B\u6E38\u5F15\u7528 sources / count \u5B57\u6BB5\u3002"},Uv={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"Save","toolbar.run":"Run","toolbar.stop":"Stop","toolbar.monitor":"Monitor","toolbar.knowledge":"Knowledge","toolbar.reload":"Reload","toolbar.untitled":"New workflow","toolbar.dirty":"Unsaved","toolbar.saved":"Saved","toolbar.default":"Default template","toolbar.apps":"Workflows","toolbar.new":"New","toolbar.duplicate":"Duplicate","toolbar.duplicateConfirm":"There are unsaved changes; the saved version will be duplicated. Continue?","toolbar.delete":"Delete","toolbar.undo":"Undo","toolbar.redo":"Redo","toolbar.deleteConfirm":"Delete the current workflow? This cannot be undone.","toolbar.switchConfirm":"There are unsaved changes. Switch workflows anyway?","toolbar.import":"Import DSL","toolbar.export":"Export DSL","toolbar.importConfirm":"Importing a Dify DSL replaces the current canvas. Unsaved changes will be lost. Continue?","toolbar.imported":"Dify DSL imported (not saved yet)","toolbar.exported":"Dify DSL exported","toolbar.loading":"Loading\u2026","palette.title":"Nodes","palette.start":"Start","palette.llm":"LLM","palette.agent":"Agent","palette.end":"End","palette.answer":"Answer","palette.startDesc":"Workflow entry and user input","palette.llmDesc":"Call a DSH model","palette.endDesc":"Emit the final result","palette.answerDesc":"Terminal answer output (Chatflow style)","palette.hint":"Click or drag a node onto the canvas, then connect handles. Select a node to edit it on the right.","palette.clickHint":"Click to add or drag onto the canvas","inspector.title":"Node properties","inspector.empty":"Select a node to edit its properties. Backspace / Delete removes the selected node or edge.","inspector.titleField":"Node name","inspector.input":"User input","inspector.systemPrompt":"System prompt (optional)","inspector.prompt":"Prompt template","inspector.promptHint":"Use {{input}} for the upstream text.","inspector.promptMessages":"Prompt messages","inspector.promptMessagesHint":"Each message supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; system messages usually come first.","inspector.messageRole":"Message role","inspector.roleSystem":"System","inspector.roleUser":"User","inspector.roleAssistant":"Assistant","inspector.addMessage":"+ Add message","inspector.addSystem":"+ System","inspector.addUser":"+ User","inspector.addAssistant":"+ Assistant","inspector.moveMessageUp":"Move up","inspector.moveMessageDown":"Move down","inspector.removeMessage":"Remove","inspector.model":"Model","inspector.modelDefault":"DSH default model","inspector.modelNone":"No model available","inspector.endHint":"The End node emits the upstream output as the final result.","inspector.answer":"Answer","inspector.answerHint":"Supports variables (for example {{input}}, {{#nodes.<id>.text#}}); Answer is a terminal node with no outgoing edge. Multiple answer branches are allowed.","inspector.delete":"Delete node","inspector.runTo":"Run to this node","inspector.runToHint":"Execute from Start along the active path up to this node; later nodes are skipped and no run-history entry is written.","inspector.runSingle":"Run node only","inspector.runSingleHint":"Execute only this node (no upstream/downstream); provide input manually and no run-history entry is written.","run.title":"Run result","run.hint":"Click Run to execute the workflow.","run.empty":"(empty model response)","run.clear":"Clear","run.history":"History","run.historyTitle":"Run history","run.historyView":"History","run.historySuccess":"success","run.historyFailed":"failed","run.historyEmpty":"No runs recorded yet","run.historyStream":"stream","run.clearHistory":"Clear history","run.clearHistoryConfirm":"Clear all run history for this workflow? This cannot be undone.","run.backToResult":"Back to result","run.previewOutput":"Stopped at node","run.previewHint":"Executed only up to this node (later nodes skipped; no run-history entry)","run.singleOutput":"Node only","run.singleHint":"Executed only this node (no upstream/downstream; no run-history entry)","single.title":"Run node only","single.desc":"Only the selected node runs; upstream and downstream nodes are skipped.","single.input":"Input (passed as this node's input)","single.note":"Upstream outputs and variables are empty; templates referencing them may fail.","single.run":"Run","single.cancel":"Cancel","run.stop":"Stop run","run.cancelled":"Run cancelled","monitor.title":"Run monitoring","monitor.subtitle":"Based on retained run history","monitor.retention":"Most recent 20 runs per workflow","monitor.refresh":"Refresh","monitor.close":"Close","monitor.loading":"Loading monitoring data\u2026","monitor.error":"Failed to load monitoring data","monitor.empty":"No run data yet","monitor.totalRuns":"Total runs","monitor.successRate":"Success rate","monitor.avgDuration":"Avg duration","monitor.totalTokens":"Total tokens","monitor.success":"success","monitor.failed":"failed","monitor.cancelled":"cancelled","monitor.appsWithRuns":"workflows with runs","monitor.totalDuration":"total time","monitor.inputTokens":"in","monitor.outputTokens":"out","monitor.byWorkflow":"By workflow","monitor.recentRuns":"Recent runs","monitor.appColumn":"Workflow","monitor.runs":"Runs","monitor.rate":"Success","monitor.avg":"Avg","monitor.tokens":"Tokens","monitor.lastRun":"Last run","kb.title":"Knowledge base","kb.subtitle":"Local documents \xB7 chunking \xB7 BM25 lexical retrieval (v1)","kb.refresh":"Refresh","kb.close":"Close","kb.name":"Name","kb.description":"Description (optional)","kb.create":"Create knowledge base","kb.empty":"No knowledge bases yet. Create one first.","kb.selectHint":"Select a knowledge base on the left to manage documents and test retrieval.","kb.documents":"Documents","kb.addDoc":"Add document","kb.docTitle":"Document title (optional)","kb.docText":"Document text (plain text)","kb.docTitlePlaceholder":"e.g. Product notes","kb.docTextPlaceholder":"Paste plain text to ingest\u2026","kb.docAdd":"Add document","kb.docDelete":"Delete","kb.docDeleteConfirm":"Delete this document?","kb.kbDelete":"Delete knowledge base","kb.kbDeleteConfirm":"Delete this knowledge base and all its documents? This cannot be undone.","kb.chunks":"chunks","kb.noDocs":"No documents yet","kb.testTitle":"Retrieval test","kb.query":"Query","kb.queryPlaceholder":"Enter a question or keywords\u2026","kb.topK":"Top K","kb.search":"Search","kb.searching":"Searching\u2026","kb.noHits":"No hits","kb.score":"score","kb.totalChunks":"total chunks","kb.loading":"Loading\u2026","kb.nameRequired":"Enter a knowledge base name.","kb.textRequired":"Enter document text.","kb.queryRequired":"Enter a query.","kb.pickFile":"Read text file","kb.pickFileHint":"Supports .txt / .md / .json / .csv / .log (up to 300,000 chars)","kb.fileEmpty":"The file is empty.","kb.fileTooLarge":"The file exceeds the 300,000 character limit.","kb.fileReadFailed":"Failed to read the file.","run.step":"Node","run.output":"Final output","run.live":"Streaming","run.liveWaiting":"Waiting for model output\u2026","run.reasoning":"Reasoning","run.nodeRunning":"running\u2026","run.nodeDone":"done","run.nodeError":"error","run.retrying":"retrying","run.retries":"retries","run.fallbackDefault":"default value","run.fallbackFailBranch":"fail branch","run.defaultInput":"Enter the text to process","run.confirmReload":"There are unsaved changes. Reload anyway?","status.loading":"Loading workflow\u2026","status.saved":"Saved","status.running":"Running\u2026","status.runningTo":"Running to","status.runningSingle":"Running node only","status.done":"Run finished","status.ranTo":"Stopped at","status.ranSingle":"Ran node only","status.dirty":"Unsaved changes","palette.section.basic":"Basic","palette.section.model":"Model","palette.section.logic":"Logic & data","palette.template":"Template","palette.templateDesc":"Compose text and variables","palette.ifElse":"If / else","palette.ifElseDesc":"Route to true / false branches","palette.assigner":"Variable assigner","palette.assignerDesc":"Write workflow variables for downstream nodes","inspector.nodeId":"Node ID","inspector.template":"Template","inspector.templateHint":"Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}}.","inspector.varHint":"Variables: {{input}} is the upstream text; {{#nodes.<id>.text#}} reads a node output; {{#vars.<name>#}} reads a variable.","inspector.ifElseHint":"When the condition passes, the true outlet is used; otherwise the false outlet.","inspector.logic":"Combine conditions","inspector.logicAnd":"All must match (AND)","inspector.logicOr":"Any may match (OR)","inspector.condition":"Condition","inspector.conditionLeft":"Left value","inspector.conditionOperator":"Operator","inspector.conditionRight":"Right value","inspector.addCondition":"+ Add condition","inspector.remove":"Remove","inspector.assignments":"Variable assignments","inspector.assignmentName":"Variable name","inspector.assignmentValue":"Value","inspector.addAssignment":"+ Add variable","inspector.assignerHint":"Assignments run in order; downstream nodes read them with {{#vars.<name>#}}.","operator.equals":"equals","operator.notEquals":"does not equal","operator.contains":"contains","operator.notContains":"does not contain","operator.startsWith":"starts with","operator.endsWith":"ends with","operator.isEmpty":"is empty","operator.isNotEmpty":"is not empty","operator.gt":"greater than (number)","operator.lt":"less than (number)","operator.gte":"greater than or equal","operator.lte":"less than or equal","run.variables":"Variables","run.branchTrue":"true branch","run.branchFalse":"false branch","palette.section.code":"Code & network","palette.code":"Code","palette.codeDesc":"Run a Python / JavaScript snippet","palette.http":"HTTP","palette.httpDesc":"Make a guarded HTTP request","palette.agentDesc":"Run a real DSH agent with a tool loop","palette.section.knowledge":"Knowledge","palette.knowledge":"Knowledge retrieval","palette.knowledgeDesc":"Retrieve relevant chunks from a local knowledge base","inspector.language":"Language","inspector.code":"Code","inspector.codeHint":"Define main(inputs) returning a JSON-serializable value; inputs contains input, vars and nodes.","inspector.method":"Method","inspector.url":"URL","inspector.headers":"Request headers","inspector.headerName":"Header name","inspector.headerValue":"Value","inspector.addHeader":"+ Add header","inspector.body":"Request body","inspector.timeout":"Timeout (ms)","inspector.httpHint":"Variables work in URL, headers and body; redirects are not followed; private and loopback addresses are blocked.","inspector.modelDefaultOption":"DSH default model (follow settings)","inspector.modelOverrideHint":"Leave empty to use the current DSH default. You can override provider/model per node and set temperature and reasoning effort.","inspector.temperature":"Temperature (optional, 0\u20132)","inspector.reasoningEffort":"Reasoning effort (optional)","inspector.maxTokens":"Max output tokens (optional)","inspector.separateReasoning":"Separate <think> reasoning tags","inspector.separateReasoningHint":"When enabled, <think>\u2026</think> content moves from text into reasoning_content; native DSH reasoning is always streamed separately.","inspector.llmParamsHint":"The DSH LLM service currently accepts temperature, max_tokens and reasoning_effort; top_p, frequency penalty, presence penalty and stop are not available yet.","inspector.structuredOutput":"Enable structured output","inspector.structuredOutputHint":"DSH has no native response_format: when enabled, the JSON Schema is added to the prompt and the model output is parsed and validated. A non-conforming answer fails the node.","inspector.schemaFields":"Fields","inspector.schemaJson":"JSON Schema","inspector.schemaAddField":"+ Add field","inspector.schemaRemoveField":"Remove","inspector.schemaFieldName":"Field name","inspector.schemaFieldType":"Type","inspector.schemaFieldDescription":"Description (optional)","inspector.schemaFieldRequired":"Required","inspector.schemaFieldEnumValues":"Enum values (comma-separated)","inspector.schemaEmpty":"Schema is empty","inspector.schemaInvalidPrefix":"Invalid schema: ","inspector.schemaMustObject":"Schema must be a JSON object","inspector.schemaFieldsUnsupported":"This schema cannot be shown in the field editor (root must be object with object properties); edit it in JSON Schema.","inspector.structuredOutputResultHint":"On success the validated JSON is output as text and structured_output; top-level fields are available as {{#nodes.<id>.structured_output.<field>#}}.","inspector.errorHandling":"Error handling","inspector.errorHandlingHint":'After retries are exhausted, continue with the configured strategy; a fail branch needs an edge from the "error" outlet below the node.',"inspector.retryOnFailure":"Retry on failure","inspector.retryMax":"Max retries (1\u201310)","inspector.retryInterval":"Retry interval (ms, 100\u20135000)","inspector.retryBackoff":"Exponential backoff","inspector.retryBackoffHint":"When enabled, the wait grows by the backoff multiplier and is capped by the max interval; otherwise a fixed interval is used.","inspector.retryMultiplier":"Backoff multiplier (1\u201310)","inspector.retryMaxInterval":"Max backoff interval (ms)","inspector.retryHint":"Only transient failures such as networks, model services, timeouts and 5xx responses are retried; cancellations and deterministic configuration errors are not.","inspector.errorStrategy":"Fallback strategy","inspector.errorStrategyNone":"Stop the run (default)","inspector.errorStrategyDefault":"Continue with default values","inspector.errorStrategyFailBranch":"Take the fail branch","inspector.defaultValues":"Default outputs on failure","inspector.defaultValuesHint":'Only used with "Continue with default values"; text becomes the next node input, other fields are referenced as {{#nodes.<id>.<field>#}}.',"inspector.defaultValueAdd":"+ Add default output","inspector.defaultValueRemove":"Remove","inspector.defaultValueKey":"Output field","inspector.defaultValueType":"Type","inspector.defaultValueValue":"Default value","inspector.defaultValueKeyPlaceholder":"Field name","inspector.failBranchHint":'Connect the "error" outlet below the node to an error handler. On failure the node exposes error_message and error_type, then continues along the fail branch.',"inspector.defaultValueErrorsHint":"On failure error_message and error_type are always added; default value types are preserved in Dify DSL.","inspector.vars":"Available variables","inspector.varInput":"upstream output","inspector.varPrefix":"variable","inspector.copied":"Copied: ","inspector.copyFailed":"Copy failed (clipboard unavailable)","inspector.copyVar":"Click to copy reference","inspector.agentTask":"Task / prompt","inspector.agentTaskHint":"Supports variables; sent as the user message to the DSH agent.","inspector.agentPreset":"Agent preset (optional)","inspector.agentPresetHint":"Empty uses the deployment default (standard); for example standard / minimal / ptc / cordis, as installed here.","inspector.agentCwd":"Working directory (optional)","inspector.agentCwdHint":"Empty uses the DSH default working directory; the agent runs tools there.","inspector.agentTimeout":"Timeout (ms)","inspector.agentMaxSteps":"Max steps (optional, soft cap)","inspector.agentModelNote":"Agent nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.","inspector.agentHint":"Creates a real DSH agent session with a tool loop. Tool calls that need approval stay paused until approved in that session or the timeout expires.","inspector.knowledgeBase":"Knowledge base","inspector.knowledgeNone":"No knowledge base selected","inspector.knowledgeBaseHint":"Select a local knowledge base; create one and add documents in the Knowledge panel first.","inspector.knowledgeManage":"Manage knowledge bases","inspector.knowledgeQuery":"Query template","inspector.knowledgeQueryHint":"Supports variables; defaults to {{input}}.","inspector.knowledgeTopK":"Top K (1\u201310)","inspector.knowledgeThreshold":"Score threshold (optional)","inspector.knowledgeHint":'Formats retrieved chunks as "[n] title (chunk, score)" plus text for the output; empty when nothing matches. Downstream nodes can also reference the sources and count fields.'},Le=class extends Error{constructor(n,o){super(n);Gi(this,"code");this.name="StudioApiError",this.code=o}};function Dp(e){let t=`/workflow-canvas/${e}`;if(typeof document>"u")return t;try{let n=new URL(document.baseURI);return n.protocol!=="http:"&&n.protocol!=="https:"?t:(n.pathname.endsWith("/")||(n.pathname+="/"),n.search="",n.hash="",new URL(`workflow-canvas/${e}`,n).pathname)}catch{return t}}async function Pe(e,t={},n=12e4){let o=new AbortController,r=setTimeout(()=>o.abort(),n);try{let s;try{s=await fetch(Dp(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:t}),signal:o.signal,credentials:"same-origin"})}catch(l){throw o.signal.aborted?new Le("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Le(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${l instanceof Error?l.message:String(l)}`,"CONNECTION")}let i;try{i=await s.json()}catch{throw new Le(`HTTP ${s.status}`,"PARSE")}let a=i!==null&&typeof i=="object"?i:{};if(!s.ok||a.ok===!1){let l=a.error!==null&&typeof a.error=="object"?a.error:{},c=typeof l.message=="string"?l.message:`HTTP ${s.status}`,f=typeof l.code=="string"?l.code:void 0;throw new Le(c,f)}if(!("value"in a))throw new Le("\u54CD\u5E94\u7F3A\u5C11 value","PARSE");return a.value}finally{clearTimeout(r)}}async function Yv(e,t,n,o=6e5,r){let s=new AbortController,i=setTimeout(()=>s.abort(),o),a=()=>s.abort();r&&(r.aborted?s.abort():r.addEventListener("abort",a,{once:!0}));try{let l;try{l=await fetch(Dp(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:t}),signal:s.signal,credentials:"same-origin"})}catch(b){throw r?.aborted?new Le("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):s.signal.aborted?new Le("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Le(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${b instanceof Error?b.message:String(b)}`,"CONNECTION")}if(!l.ok){let b=`HTTP ${l.status}`,m;try{let y=await l.json();typeof y.error?.message=="string"&&(b=y.error.message),typeof y.error?.code=="string"&&(m=y.error.code)}catch{}throw new Le(b,m)}if(!(l.headers.get("content-type")??"").includes("ndjson")){let b="\u8FD0\u884C\u63A5\u53E3\u672A\u8FD4\u56DE\u4E8B\u4EF6\u6D41",m;try{let y=await l.json();typeof y.error?.message=="string"&&(b=y.error.message),typeof y.error?.code=="string"&&(m=y.error.code)}catch{}throw new Le(b,m??"PARSE")}if(!l.body)throw new Le("\u54CD\u5E94\u6CA1\u6709\u53EF\u8BFB\u6D41","PARSE");let f=l.body.getReader(),h=new TextDecoder,d="",g=b=>{let m=b.trim();if(m==="")return;let y;try{y=JSON.parse(m)}catch{throw new Le("\u4E8B\u4EF6\u6D41\u5305\u542B\u975E\u6CD5 JSON","PARSE")}if(y!==null&&typeof y=="object"&&y.type==="run-error"){let v=y.error;throw new Le(typeof v?.message=="string"?v.message:"\u8FD0\u884C\u5931\u8D25",typeof v?.code=="string"?v.code:"RUN_ERROR")}n(y)};for(;;){let{value:b,done:m}=await f.read();if(m)break;d+=h.decode(b,{stream:!0});let y=d.indexOf(`
`);for(;y>=0;){let v=d.slice(0,y);d=d.slice(y+1),g(v),y=d.indexOf(`
`)}}d+=h.decode(),d.trim()!==""&&g(d)}catch(l){throw r?.aborted?new Le("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):s.signal.aborted?new Le("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):l}finally{clearTimeout(i),r?.removeEventListener("abort",a)}}function Ei(e){try{let t=new Date(e);return Number.isNaN(t.getTime())?e:t.toDateString()===new Date().toDateString()?t.toLocaleTimeString():t.toLocaleString()}catch{return e}}function Ci(e){return!Number.isFinite(e)||e<0?"\u2014":e<1e3?`${Math.round(e)} ms`:`${(e/1e3).toFixed(e<1e4?2:1)} s`}function Ap(e){return e===null||!Number.isFinite(e)?"\u2014":`${(e*100).toFixed(1)}%`}function Mi(e){return new Intl.NumberFormat().format(Number.isFinite(e)?e:0)}function Tp(e){let n=(e.status==="success"?e.result?.output||e.input||"":e.error?.message??"").replace(/\s+/g," ").trim();return n.length>140?`${n.slice(0,140)}\u2026`:n}var Wv={start:"var(--dsw-alias-state-success-primary, #3aa675)",end:"var(--dsw-alias-state-idle-primary, #8b93a7)",answer:"var(--dsw-alias-state-success-primary, #3aa675)",llm:"var(--dsw-alias-button-info-fill, #4d7cff)","template-transform":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","if-else":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-assigner":"var(--dsw-alias-state-success-primary, #3aa675)",code:"var(--dsw-alias-button-info-fill, #4d7cff)",http:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)",agent:"var(--dsw-alias-button-info-fill, #4d7cff)","knowledge-retrieval":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)"},Xv={start:"START",end:"END",answer:"ANSWER",llm:"LLM","template-transform":"TPL","if-else":"IF","variable-assigner":"VAR",code:"CODE",http:"HTTP",agent:"AGENT","knowledge-retrieval":"KB"};function Gv(e,t,n){let o=`node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,r;return e==="start"?r={kind:e,title:n.start,input:n.input}:e==="llm"?r={kind:e,title:n.llm,promptMessages:[{role:"user",text:"{{input}}"}]}:e==="template-transform"?r={kind:e,title:n.template,template:"{{input}}"}:e==="if-else"?r={kind:e,title:n.ifElse,logic:"and",conditions:[{left:"{{input}}",operator:"contains",right:""}]}:e==="variable-assigner"?r={kind:e,title:n.assigner,assignments:[{name:"var1",value:"{{input}}"}]}:e==="code"?r={kind:e,title:n.code,language:"python",code:`def main(inputs):
    return {"text": inputs.get("input", "")}
`}:e==="http"?r={kind:e,title:n.http,method:"GET",url:"https://example.com",headers:[],body:"",timeoutMs:3e4}:e==="agent"?r={kind:e,title:n.agent,prompt:"{{input}}",systemPrompt:"",presetId:"",cwd:"",timeoutMs:18e4}:e==="answer"?r={kind:e,title:n.answer,answer:"{{input}}"}:e==="knowledge-retrieval"?r={kind:e,title:n.knowledge,knowledgeBaseId:"",query:"{{input}}",topK:3,scoreThreshold:0}:r={kind:e,title:n.end},{id:o,type:e,position:t,data:r}}function Zv(e){if(e.kind==="start")return e.input?.trim()||"\u2014";if(e.kind==="end")return"\u2014";if(e.kind==="answer")return e.answer?.trim()||"{{input}}";if(e.kind==="template-transform")return e.template?.trim()||"{{input}}";if(e.kind==="if-else"){let o=e.conditions??[],r=o[0],s=r?`${r.left} ${r.operator} ${r.right}`.trim():"";return`IF / ELSE \xB7 ${e.logic==="or"?"OR":"AND"}${o.length>1?` \xD7 ${o.length}`:""}${s?`
${s}`:""}`}if(e.kind==="variable-assigner"){let o=e.assignments??[];return o.length>0?o.map(r=>`${r.name} = ${r.value}`).join(`
`):"\u2014"}if(e.kind==="code"){let o=e.language==="javascript"?"JavaScript":"Python",r=(e.code??"").split(`
`).find(s=>s.trim()!=="")??"";return r?`${o} \xB7 ${r.trim()}`:o}if(e.kind==="http")return`${e.method??"GET"} ${e.url??""}`.trim();if(e.kind==="agent")return`Agent \xB7 ${e.presetId||"standard"}
${e.prompt?.trim()||"{{input}}"}`;if(e.kind==="llm"){let r=[...jl(e)].reverse().find(i=>i.role==="user")?.text.trim()||"{{input}}",s=e.provider&&e.model?`${e.provider} / ${e.model}`:"";return s?`${s}
${r}`:r}if(e.kind==="knowledge-retrieval")return`\u77E5\u8BC6\u68C0\u7D22${e.knowledgeBaseId?"":"\uFF08\u672A\u9009\u62E9\u77E5\u8BC6\u5E93\uFF09"}
${e.query?.trim()||"{{input}}"}
Top K ${e.topK??3}`;let t=e.provider&&e.model?`${e.provider} / ${e.model}`:"",n=e.prompt?.trim()||"{{input}}";return t?`${t}
${n}`:n}var Jv=["string","number","integer","boolean","object","array","enum"];function Nr(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Qv(e){if(Array.isArray(e.enum))return"enum";let t=e.type;return t==="number"||t==="integer"||t==="boolean"||t==="object"||t==="array"?t:t==="enum"?"enum":"string"}function Ii(e){return e.map(t=>typeof t=="string"?t:JSON.stringify(t)).join(", ")}function ex(e){return e.split(",").map(t=>t.trim()).filter(t=>t!=="").map(t=>{try{return JSON.parse(t)}catch{return t}})}function tx(e){if(e.trim()==="")return{error:"empty"};let t;try{t=JSON.parse(e)}catch{return{error:"invalid"}}if(!Nr(t)||t.type!=="object")return{error:"invalid"};let n=t.properties===void 0?{}:t.properties;if(!Nr(n))return{error:"invalid"};let o=new Set(Array.isArray(t.required)?t.required.filter(s=>typeof s=="string"):[]),r=[];for(let[s,i]of Object.entries(n)){if(!Nr(i))return{error:"invalid"};let a=Qv(i);r.push({name:s,type:a,description:typeof i.description=="string"?i.description:"",required:o.has(s),enumText:a==="enum"&&Array.isArray(i.enum)?Ii(i.enum):"",raw:i})}return{root:t,fields:r}}function nx(e,t){let n={},o=[];for(let s of t)s.name!==""&&(n[s.name]=s.raw,s.required&&o.push(s.name));let r={...e,type:"object",properties:n,required:o};return JSON.stringify(r,null,2)}function ox(e,t){let n={...e};return t==="enum"?(delete n.type,delete n.properties,delete n.items,n.enum=Array.isArray(n.enum)&&n.enum.length>0?n.enum:["value"],n):(delete n.enum,n.type=t,t==="object"?(Nr(n.properties)||(n.properties={}),delete n.items):t==="array"?(Nr(n.items)||(n.items={type:"string"}),delete n.properties):(delete n.properties,delete n.items),n)}function rx({field:e,allNames:t,index:n,onRename:o,onTypeChange:r,onRequiredChange:s,onDescriptionChange:i,onEnumChange:a,onRemove:l,t:c}){let[f,h]=(0,H.useState)(e.name),[d,g]=(0,H.useState)(e.description),[b,m]=(0,H.useState)(e.enumText);(0,H.useEffect)(()=>{h(e.name)},[e.name]),(0,H.useEffect)(()=>{g(e.description)},[e.description]),(0,H.useEffect)(()=>{m(e.enumText)},[e.enumText]);let y=()=>{let x=f.trim();if(x===e.name){h(e.name);return}if(x===""||t.some(E=>E===x)){h(e.name);return}o(n,x)},v=()=>{let x=d.trim();x!==e.description&&i(n,x)},k=()=>{let x=ex(b);if(x.length===0){m(e.enumText);return}Ii(x)!==e.enumText&&a(n,x)},w=x=>E=>{E.key==="Enter"&&(E.preventDefault(),x())};return(0,u.jsxs)("div",{className:"wfc-schema-row",children:[(0,u.jsxs)("div",{className:"wfc-schema-row-main",children:[(0,u.jsx)("input",{value:f,onChange:x=>h(x.target.value),onBlur:y,onKeyDown:w(y),placeholder:c("inspector.schemaFieldName"),"aria-label":c("inspector.schemaFieldName"),spellCheck:!1}),(0,u.jsx)("select",{value:e.type,onChange:x=>r(n,x.target.value),"aria-label":c("inspector.schemaFieldType"),children:Jv.map(x=>(0,u.jsx)("option",{value:x,children:x},x))}),(0,u.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-schema-remove",onClick:()=>l(n),title:c("inspector.schemaRemoveField"),children:c("inspector.schemaRemoveField")})]}),(0,u.jsxs)("div",{className:"wfc-schema-row-sub",children:[(0,u.jsxs)("label",{className:"wfc-schema-required",children:[(0,u.jsx)("input",{type:"checkbox",checked:e.required,onChange:x=>s(n,x.target.checked)}),(0,u.jsx)("span",{children:c("inspector.schemaFieldRequired")})]}),(0,u.jsx)("input",{className:"wfc-schema-desc",value:d,onChange:x=>g(x.target.value),onBlur:v,onKeyDown:w(v),placeholder:c("inspector.schemaFieldDescription"),"aria-label":c("inspector.schemaFieldDescription"),spellCheck:!1})]}),e.type==="enum"&&(0,u.jsx)("input",{className:"wfc-schema-enum",value:b,onChange:x=>m(x.target.value),onBlur:k,onKeyDown:w(k),placeholder:c("inspector.schemaFieldEnumValues"),"aria-label":c("inspector.schemaFieldEnumValues"),spellCheck:!1})]})}function sx({schemaText:e,onChange:t,t:n}){let o=(0,H.useMemo)(()=>tx(e),[e]);if(o.error==="empty")return(0,u.jsx)("p",{className:"wfc-schema-unsupported",children:n("inspector.schemaEmpty")});if(o.error!==void 0||!o.root||!o.fields)return(0,u.jsx)("p",{className:"wfc-schema-unsupported",children:n("inspector.schemaFieldsUnsupported")});let r=o.root,s=o.fields,i=s.map(m=>m.name),a=m=>{t(nx(r,m))},l=()=>{let m=s.length+1,y=`field${m}`;for(;i.includes(y);)m+=1,y=`field${m}`;a([...s,{name:y,type:"string",description:"",required:!1,enumText:"",raw:{type:"string"}}])},c=(m,y)=>{a(s.map((v,k)=>k===m?{...v,name:y}:v))},f=(m,y)=>{a(s.map((v,k)=>{if(k!==m)return v;let w=ox(v.raw,y);return{...v,type:y,raw:w,enumText:y==="enum"?Ii(Array.isArray(w.enum)?w.enum:[]):""}}))},h=(m,y)=>{a(s.map((v,k)=>k===m?{...v,required:y}:v))},d=(m,y)=>{a(s.map((v,k)=>{if(k!==m)return v;let w={...v.raw};return y===""?delete w.description:w.description=y,{...v,description:y,raw:w}}))},g=(m,y)=>{a(s.map((v,k)=>{if(k!==m)return v;let w={...v.raw,enum:y};return{...v,raw:w,enumText:Ii(y)}}))},b=m=>{a(s.filter((y,v)=>v!==m))};return(0,u.jsxs)("div",{className:"wfc-schema-editor",children:[s.map((m,y)=>(0,u.jsx)(rx,{field:m,allNames:i,index:y,onRename:c,onTypeChange:f,onRequiredChange:h,onDescriptionChange:d,onEnumChange:g,onRemove:b,t:n},m.name)),(0,u.jsx)("div",{className:"wfc-msg-add",children:(0,u.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:l,children:n("inspector.schemaAddField")})})]})}function Ai(e){if(e==="true")return{stroke:"var(--dsw-alias-state-success-primary, #3aa675)"};if(e==="false")return{stroke:"var(--dsw-alias-state-error-primary, #e5604d)"};if(e==="fail-branch")return{stroke:"var(--dsw-alias-state-warning-primary, #e59a3a)",strokeDasharray:"6 4"}}function Ti(e,t,n){return{name:e,nodes:t.map(o=>({id:String(o.id),type:o.data.kind,position:{x:o.position?.x??0,y:o.position?.y??0},data:JSON.parse(JSON.stringify(o.data??{}))})),edges:n.map(o=>({id:String(o.id),source:String(o.source),target:String(o.target),sourceHandle:typeof o.sourceHandle=="string"?o.sourceHandle:null,targetHandle:typeof o.targetHandle=="string"?o.targetHandle:null}))}}function So(e){return JSON.stringify(e)}function dt({id:e,data:t,selected:n}){let o=t,s=(0,H.useContext)(Ip)[e],i=Wv[o.kind]??"var(--dsw-alias-state-idle-primary, #8b93a7)",a=Xv[o.kind]??"NODE",l=Zv(o);return(0,u.jsxs)("div",{className:`wfc-node wfc-node-${o.kind}${n?" is-selected":""}${s?` is-${s}`:""}`,style:{"--node-accent":i},children:[o.kind!=="start"&&(0,u.jsx)(Ft,{type:"target",position:Q.Left,id:"in",className:"wfc-handle"}),(0,u.jsxs)("div",{className:"wfc-node-head",children:[(0,u.jsx)("span",{className:"wfc-node-badge",children:a}),(0,u.jsx)("span",{className:"wfc-node-title",children:o.title}),s&&(0,u.jsx)("span",{className:`wfc-node-runmark is-${s}`,"aria-hidden":"true",children:s==="done"?"\u2713":s==="error"?"!":""})]}),(0,u.jsx)("div",{className:"wfc-node-body",children:l}),o.kind==="if-else"&&(0,u.jsxs)("div",{className:"wfc-branch-labels","aria-hidden":"true",children:[(0,u.jsx)("span",{className:"wfc-branch-label is-true",children:"true"}),(0,u.jsx)("span",{className:"wfc-branch-label is-false",children:"false"})]}),o.kind==="if-else"?(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(Ft,{type:"source",position:Q.Right,id:"true",className:"wfc-handle wfc-handle-true"}),(0,u.jsx)(Ft,{type:"source",position:Q.Right,id:"false",className:"wfc-handle wfc-handle-false"})]}):o.kind!=="end"&&o.kind!=="answer"?(0,u.jsx)(Ft,{type:"source",position:Q.Right,id:"out",className:"wfc-handle"}):null,o.errorStrategy==="fail-branch"&&o.kind!=="end"&&o.kind!=="answer"&&(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(Ft,{type:"source",position:Q.Bottom,id:"fail-branch",className:"wfc-handle wfc-handle-error"}),(0,u.jsx)("span",{className:"wfc-fail-branch-label","aria-hidden":"true",children:"error"})]})]})}var Op={start:dt,llm:dt,end:dt,answer:dt,"template-transform":dt,"if-else":dt,"variable-assigner":dt,code:dt,http:dt,agent:dt,"knowledge-retrieval":dt};function ix(e){let[t,n]=(0,H.useState)(0);return(0,H.useEffect)(()=>{if(!(!e||typeof e.subscribe!="function"))return e.subscribe(()=>n(o=>o+1))},[e]),t}function Pp({locale:e}){let t=ix(e),n=(0,H.useCallback)(p=>{try{let N=e.bind(Sr)(p);if(typeof N=="string")return N}catch{}return p in Xl?Xl[p]:p},[e,t]),[o,r]=(0,H.useState)(""),[s,i]=(0,H.useState)([]),[a,l]=(0,H.useState)("default"),[c,f,h]=cp([]),[d,g,b]=up([]),[m,y]=(0,H.useState)(null),[v,k]=(0,H.useState)(!1),[w,x]=(0,H.useState)(null),[E,_]=(0,H.useState)(!1),[M,C]=(0,H.useState)(null),[T,U]=(0,H.useState)(null),[z,V]=(0,H.useState)([]),[B,S]=(0,H.useState)("fields"),[I,D]=(0,H.useState)(null),[P,O]=(0,H.useState)(null),[R,j]=(0,H.useState)(null),[F,W]=(0,H.useState)(null),[oe,G]=(0,H.useState)([]),[ne,ae]=(0,H.useState)(!1),[re,K]=(0,H.useState)(!1),[Z,de]=(0,H.useState)(null),[ie,ee]=(0,H.useState)(null),[se,fe]=(0,H.useState)({}),[me,ye]=(0,H.useState)(!1),[Ie,rt]=(0,H.useState)(""),[We,Xe]=(0,H.useState)(!1),[Se,wn]=(0,H.useState)(null),[Ct,Mt]=(0,H.useState)(!1),[Ge,st]=(0,H.useState)(null),[et,ft]=(0,H.useState)(!1),[en,No]=(0,H.useState)([]),[_r,Er]=(0,H.useState)(null),[Ne,zn]=(0,H.useState)(null),[Cr,Mr]=(0,H.useState)(!1),[Di,_o]=(0,H.useState)(!1),[Re,it]=(0,H.useState)(null),[Ar,Ee]=(0,H.useState)(null),[Eo,Tr]=(0,H.useState)(""),[Co,Ir]=(0,H.useState)(""),[Mo,Ao]=(0,H.useState)(""),[To,Io]=(0,H.useState)(""),[Do,Oi]=(0,H.useState)(""),[Oo,Pi]=(0,H.useState)(3),[At,yn]=(0,H.useState)(null),[Dr,Or]=(0,H.useState)([]),Pr=(0,H.useRef)(null),Rr=(0,H.useRef)(null),[Bn,_e]=(0,H.useState)(""),{fitView:Po,screenToFlowPosition:Vn}=kr(),$r=(0,H.useRef)(null),bn=(0,H.useRef)(null),Tt=(0,H.useRef)({past:[],future:[],current:null}),Ue=(0,H.useRef)(null),[,vn]=(0,H.useState)(0),Ve=(0,H.useCallback)(p=>{let N=p.app?.name||"\u65B0\u5DE5\u4F5C\u6D41";r(N);let A=(p.workflow?.graph?.nodes??[]).map(X=>({id:X.id,type:X.type,position:X.position,data:{...X.data}})),q=(p.workflow?.graph?.edges??[]).map(X=>({id:X.id,source:X.source,target:X.target,sourceHandle:X.sourceHandle??"out",targetHandle:X.targetHandle??"in",...Ai(X.sourceHandle)?{style:Ai(X.sourceHandle)}:{}}));f(A),g(q),Ue.current!==null&&(window.clearTimeout(Ue.current),Ue.current=null),Tt.current={past:[],future:[],current:Ti(N,A,q)},vn(X=>X+1),y(null),j(null),W(null),ae(!1),de(null),ee(null),fe({}),O(null),window.setTimeout(()=>{try{Po({padding:.25,duration:200})}catch{}},80)},[Po,g,f]);(0,H.useEffect)(()=>{let p=!0;return x("load"),_e(n("status.loading")),Pe("bootstrap",{},6e4).then(N=>{if(!p)return;Ve(N.workflow);let A=N.apps??[{id:N.activeId??N.appId??"default",name:N.workflow.app?.name||"\u65B0\u5DE5\u4F5C\u6D41",createdAt:null,updatedAt:N.savedAt}];i(A),l(N.activeId??N.appId??A[0]?.id??"default"),C(N.savedAt),U(N.model),V(N.models??[]),D(N.warning??null),_(!1),k(!0),_e("")}).catch(N=>{p&&(Ve(_p()),i([{id:"default",name:n("toolbar.untitled"),createdAt:null,updatedAt:null}]),l("default"),V([]),k(!0),O(N instanceof Error?N.message:String(N)),_e(""))}).finally(()=>{p&&x(null)}),()=>{p=!1}},[]);let De=(0,H.useCallback)(()=>_(!0),[]),Ri=(0,H.useCallback)(p=>{h(p),p.some(N=>N?.type==="position"||N?.type==="add"||N?.type==="remove"||N?.type==="replace")&&De()},[De,h]),$i=(0,H.useCallback)(p=>{b(p),p.some(N=>N?.type==="add"||N?.type==="remove"||N?.type==="replace")&&De()},[De,b]),Li=(0,H.useCallback)(p=>{let N=Ai(p.sourceHandle);g(A=>Fl({...p,id:`edge_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,sourceHandle:p.sourceHandle??"out",targetHandle:p.targetHandle??"in",...N?{style:N}:{}},A)),De()},[De,g]),Fn=(0,H.useCallback)((p,N)=>{let A=Gv(p,N,{start:n("palette.start"),llm:n("palette.llm"),end:n("palette.end"),answer:n("palette.answer"),template:n("palette.template"),ifElse:n("palette.ifElse"),assigner:n("palette.assigner"),code:n("palette.code"),http:n("palette.http"),agent:n("palette.agent"),knowledge:n("palette.knowledge"),input:n("run.defaultInput")});f(q=>[...q,A]),y(A.id),De()},[De,f,n]),Hi=(0,H.useCallback)(p=>{p.preventDefault();let N=p.dataTransfer.getData(Ep);if(!yp.includes(N))return;let A=Vn({x:p.clientX,y:p.clientY});Fn(N,{x:A.x-100,y:A.y-36})},[Fn,Vn]),Lr=(0,H.useCallback)(p=>{let A=document.querySelector(".wfc-canvas")?.getBoundingClientRect(),q=A?Vn({x:A.left+A.width/2,y:A.top+A.height/2}):{x:240,y:200};Fn(p,{x:q.x-110+Math.round((Math.random()-.5)*40),y:q.y-40+Math.round((Math.random()-.5)*30)})},[Fn,Vn]),zi=(0,H.useCallback)(p=>{p.preventDefault(),p.dataTransfer.dropEffect="move"},[]),He=(0,H.useMemo)(()=>m===null?null:c.find(p=>p.id===m)??null,[c,m]),Y=He?He.data:null,Bi=(0,H.useCallback)(async p=>{try{await navigator.clipboard.writeText(p),_e(`${n("inspector.copied")}${p}`)}catch{O(n("inspector.copyFailed"))}},[n]),Ro=(0,H.useMemo)(()=>{if(!Y)return[];if(!["llm","template-transform","if-else","variable-assigner","http","agent","answer","knowledge-retrieval"].includes(Y.kind))return[];let N=[{ref:"{{input}}",label:n("inspector.varInput")}];for(let A of c){if(A.id===m)continue;let q=A.data;if(q.kind==="end"||q.kind==="answer")continue;let X=q.title||String(A.id);if(N.push({ref:`{{#nodes.${A.id}.text#}}`,label:`${X} \xB7 text`}),q.kind==="start"&&N.push({ref:`{{#nodes.${A.id}.input#}}`,label:`${X} \xB7 input`}),q.kind==="if-else"&&N.push({ref:`{{#nodes.${A.id}.result#}}`,label:`${X} \xB7 result`}),q.kind==="http"&&N.push({ref:`{{#nodes.${A.id}.status#}}`,label:`${X} \xB7 status`}),q.kind==="llm"&&N.push({ref:`{{#nodes.${A.id}.reasoning_content#}}`,label:`${X} \xB7 reasoning_content`}),q.kind==="llm"&&q.structuredOutputEnabled===!0){N.push({ref:`{{#nodes.${A.id}.structured_output#}}`,label:`${X} \xB7 structured_output`});for(let le of Np(q.structuredOutputSchema))N.push({ref:`{{#nodes.${A.id}.structured_output.${le}#}}`,label:`${X} \xB7 structured_output.${le}`})}if(Mp.includes(q.kind)&&q.errorStrategy&&(N.push({ref:`{{#nodes.${A.id}.error_type#}}`,label:`${X} \xB7 error_type`}),N.push({ref:`{{#nodes.${A.id}.error_message#}}`,label:`${X} \xB7 error_message`})),q.kind==="knowledge-retrieval"&&(N.push({ref:`{{#nodes.${A.id}.count#}}`,label:`${X} \xB7 count`}),N.push({ref:`{{#nodes.${A.id}.sources#}}`,label:`${X} \xB7 sources`})),q.kind==="variable-assigner")for(let le of q.assignments??[])N.push({ref:`{{#vars.${le.name}#}}`,label:`${n("inspector.varPrefix")} ${le.name}`})}return N},[c,Y,m,n]),Hr=F?[...F.nodes].reverse().find(p=>p.status==="running")??null:null,zr=F?F.nodes.map(p=>F.tokens[p.nodeId]??"").join(""):"",Br=F?F.nodes.map(p=>F.reasoning[p.nodeId]??"").join(""):"",Vr=()=>{if(!Y)return null;let p=Y.provider&&Y.model?`${Y.provider}\0${Y.model}`:"",N=new Map;for(let q of z){let X=N.get(q.provider)??[];X.push(q),N.set(q.provider,X)}let A=z.some(q=>q.provider===Y.provider&&q.model===Y.model);return(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.model")}),(0,u.jsxs)("select",{value:p,onChange:q=>{let X=q.target.value;if(X===""){pe({provider:void 0,model:void 0});return}let[le,...ve]=X.split("\0");pe({provider:le,model:ve.join("\0")})},children:[(0,u.jsx)("option",{value:"",children:n("inspector.modelDefaultOption")}),Y.provider&&Y.model&&!A&&(0,u.jsxs)("option",{value:p,children:[Y.provider," / ",Y.model]}),Array.from(N.entries()).map(([q,X])=>(0,u.jsx)("optgroup",{label:q,children:X.map(le=>(0,u.jsx)("option",{value:`${le.provider}\0${le.model}`,children:le.name&&le.name!==le.model?`${le.name} (${le.model})`:le.model},`${le.provider}\0${le.model}`))},q))]}),(0,u.jsx)("small",{children:n("inspector.modelOverrideHint")})]})},pe=(0,H.useCallback)(p=>{m!==null&&(f(N=>N.map(A=>A.id===m?{...A,data:{...A.data,...p}}:A)),De())},[De,m,f]),Fr=(0,H.useCallback)(p=>{pe({promptMessages:p,systemPrompt:void 0,prompt:void 0})},[pe]),Vi=p=>n(p==="system"?"inspector.roleSystem":p==="assistant"?"inspector.roleAssistant":"inspector.roleUser"),Kr=()=>{if(!Y||Y.kind!=="llm")return null;let p=jl(Y),N=ve=>Fr(ve),A=ve=>{N([...p,{role:ve,text:""}])},q=(ve,te)=>{N(p.map((ce,ue)=>ue===ve?{...ce,...te}:ce))},X=ve=>{p.length<=1||N(p.filter((te,ce)=>ce!==ve))},le=(ve,te)=>{let ce=ve+te;if(ce<0||ce>=p.length)return;let ue=[...p],[ze]=ue.splice(ve,1);ue.splice(ce,0,ze),N(ue)};return(0,u.jsxs)("div",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.promptMessages")}),(0,u.jsx)("div",{className:"wfc-msg-list",children:p.map((ve,te)=>(0,u.jsxs)("div",{className:"wfc-msg",children:[(0,u.jsxs)("div",{className:"wfc-msg-head",children:[(0,u.jsx)("select",{className:"wfc-msg-role",value:ve.role,"aria-label":n("inspector.messageRole"),onChange:ce=>q(te,{role:ce.target.value}),children:vp.map(ce=>(0,u.jsx)("option",{value:ce,children:Vi(ce)},ce))}),(0,u.jsxs)("span",{className:"wfc-msg-actions",children:[(0,u.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>le(te,-1),disabled:te===0,"aria-label":n("inspector.moveMessageUp"),title:n("inspector.moveMessageUp"),children:"\u2191"}),(0,u.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>le(te,1),disabled:te===p.length-1,"aria-label":n("inspector.moveMessageDown"),title:n("inspector.moveMessageDown"),children:"\u2193"}),(0,u.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>X(te),disabled:p.length<=1,title:n("inspector.removeMessage"),children:n("inspector.removeMessage")})]})]}),(0,u.jsx)("textarea",{value:ve.text,onChange:ce=>q(te,{text:ce.target.value}),rows:ve.role==="system"?3:4,placeholder:ve.role==="assistant"?n("inspector.roleAssistant"):"{{input}}"})]},te))}),(0,u.jsxs)("div",{className:"wfc-msg-add",children:[(0,u.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>A("system"),children:n("inspector.addSystem")}),(0,u.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>A("user"),children:n("inspector.addUser")}),(0,u.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>A("assistant"),children:n("inspector.addAssistant")})]}),(0,u.jsx)("small",{children:n("inspector.promptMessagesHint")})]})},Fi=()=>{if(!Y||Y.kind!=="llm")return null;let p=Y.structuredOutputEnabled===!0,N=Y.structuredOutputSchema??"",A=null;if(N.trim()==="")A=n("inspector.schemaEmpty");else try{let q=JSON.parse(N);(q===null||typeof q!="object"||Array.isArray(q))&&(A=n("inspector.schemaMustObject"))}catch(q){A=`${n("inspector.schemaInvalidPrefix")}${q instanceof Error?q.message:String(q)}`}return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,u.jsx)("input",{type:"checkbox",checked:p,onChange:q=>{let X=q.target.checked;pe({structuredOutputEnabled:X?!0:void 0,...X&&N.trim()===""?{structuredOutputSchema:Cp}:{}}),X&&S("fields")}}),(0,u.jsx)("span",{children:n("inspector.structuredOutput")})]}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.structuredOutputHint")}),p&&(0,u.jsxs)("div",{className:"wfc-field",children:[(0,u.jsxs)("div",{className:"wfc-schema-tabs",role:"tablist","aria-label":n("inspector.structuredOutput"),children:[(0,u.jsx)("button",{type:"button",role:"tab","aria-selected":B==="fields",className:`wfc-btn is-ghost ${B==="fields"?"is-active":""}`,onClick:()=>S("fields"),children:n("inspector.schemaFields")}),(0,u.jsx)("button",{type:"button",role:"tab","aria-selected":B==="json",className:`wfc-btn is-ghost ${B==="json"?"is-active":""}`,onClick:()=>S("json"),children:n("inspector.schemaJson")})]}),B==="fields"?(0,u.jsx)(sx,{schemaText:N,onChange:q=>pe({structuredOutputSchema:q}),t:n}):(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)("textarea",{className:"wfc-code-input",value:N,onChange:q=>pe({structuredOutputSchema:q.target.value}),rows:12,spellCheck:!1,placeholder:Cp}),A!==null&&(0,u.jsx)("p",{className:"wfc-schema-error",children:A})]}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.structuredOutputResultHint")})]})]})},Ki=p=>{if(!Y||m===null)return;let N=()=>{g(A=>A.filter(q=>!(q.source===m&&q.sourceHandle==="fail-branch")))};if(p==="none"){N(),pe({errorStrategy:void 0,defaultValues:void 0});return}if(p==="default-value"){N();let A=Y.defaultValues,q=A&&A.length>0?A:Ul(Y.kind);pe({errorStrategy:"default-value",defaultValues:q});return}pe({errorStrategy:"fail-branch",defaultValues:void 0})},Kt=p=>{if(!Y)return;let N=Y.retryConfig??{enabled:!1,maxRetries:Et.maxRetries,retryIntervalMs:Et.retryIntervalMs};pe({retryConfig:{...N,...p}})},qi=()=>{if(!Y||!Mp.includes(Y.kind))return null;let p=Y.retryConfig,N=p?.enabled===!0,A=p?.exponentialBackoff,q=Y.errorStrategy??"none",X=Y.defaultValues,le=X&&X.length>0?X:q==="default-value"?Ul(Y.kind):[],ve=ue=>pe({defaultValues:ue}),te=(ue,ze)=>{ve(le.map((Fe,Wi)=>Wi===ue?{...Fe,...ze}:Fe))},ce=ue=>{Kt({exponentialBackoff:{enabled:A?.enabled??!0,multiplier:A?.multiplier??Et.backoffMultiplier,maxIntervalMs:A?.maxIntervalMs??Et.backoffMaxIntervalMs,...ue}})};return(0,u.jsxs)("div",{className:"wfc-error-editor",children:[(0,u.jsx)("div",{className:"wfc-error-title",children:n("inspector.errorHandling")}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.retryHint")}),(0,u.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,u.jsx)("input",{type:"checkbox",checked:N,onChange:ue=>{let ze=ue.target.checked;Kt(ze?{enabled:!0,maxRetries:p?.maxRetries??Et.maxRetries,retryIntervalMs:p?.retryIntervalMs??Et.retryIntervalMs,...A?{exponentialBackoff:A}:{}}:{enabled:!1})}}),(0,u.jsx)("span",{children:n("inspector.retryOnFailure")})]}),N&&(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("div",{className:"wfc-error-grid",children:[(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.retryMax")}),(0,u.jsx)("input",{type:"number",min:1,max:10,step:1,value:p?.maxRetries??Et.maxRetries,onChange:ue=>Kt({maxRetries:Yl(ue.target.value,1,10,p?.maxRetries??Et.maxRetries)})})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.retryInterval")}),(0,u.jsx)("input",{type:"number",min:100,max:5e3,step:100,value:p?.retryIntervalMs??Et.retryIntervalMs,onChange:ue=>Kt({retryIntervalMs:Yl(ue.target.value,100,5e3,p?.retryIntervalMs??Et.retryIntervalMs)})})]})]}),(0,u.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,u.jsx)("input",{type:"checkbox",checked:A?.enabled===!0,onChange:ue=>ce({enabled:ue.target.checked})}),(0,u.jsx)("span",{children:n("inspector.retryBackoff")})]}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.retryBackoffHint")}),A?.enabled===!0&&(0,u.jsxs)("div",{className:"wfc-error-grid",children:[(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.retryMultiplier")}),(0,u.jsx)("input",{type:"number",min:1,max:10,step:.1,value:A.multiplier,onChange:ue=>ce({multiplier:jv(ue.target.value,1,10,A.multiplier)})})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.retryMaxInterval")}),(0,u.jsx)("input",{type:"number",min:100,max:6e5,step:100,value:A.maxIntervalMs,onChange:ue=>ce({maxIntervalMs:Yl(ue.target.value,100,6e5,A.maxIntervalMs)})})]})]})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.errorStrategy")}),(0,u.jsxs)("select",{value:q,onChange:ue=>Ki(ue.target.value),children:[(0,u.jsx)("option",{value:"none",children:n("inspector.errorStrategyNone")}),(0,u.jsx)("option",{value:"default-value",children:n("inspector.errorStrategyDefault")}),(0,u.jsx)("option",{value:"fail-branch",children:n("inspector.errorStrategyFailBranch")})]})]}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.errorHandlingHint")}),q==="fail-branch"&&(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.failBranchHint")}),q==="default-value"&&(0,u.jsxs)("div",{className:"wfc-error-defaults",children:[(0,u.jsx)("div",{className:"wfc-error-subtitle",children:n("inspector.defaultValues")}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.defaultValuesHint")}),le.map((ue,ze)=>(0,u.jsxs)("div",{className:"wfc-error-default-row",children:[Y.kind==="code"?(0,u.jsx)("input",{value:ue.key,placeholder:n("inspector.defaultValueKeyPlaceholder"),"aria-label":n("inspector.defaultValueKey"),onChange:Fe=>te(ze,{key:Fe.target.value.slice(0,80)})}):(0,u.jsx)("span",{className:"wfc-error-default-key",children:ue.key}),Y.kind==="code"?(0,u.jsx)("select",{value:ue.type,"aria-label":n("inspector.defaultValueType"),onChange:Fe=>te(ze,{type:Fe.target.value}),children:qv.map(Fe=>(0,u.jsx)("option",{value:Fe,children:Fe},Fe))}):(0,u.jsx)("span",{className:"wfc-error-default-type",children:ue.type}),(0,u.jsx)("input",{value:ue.value,"aria-label":`${n("inspector.defaultValueValue")} ${ue.key}`,onChange:Fe=>te(ze,{value:Fe.target.value.slice(0,2e4)})}),Y.kind==="code"&&(0,u.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-error-default-remove",onClick:()=>ve(le.filter((Fe,Wi)=>Wi!==ze)),children:n("inspector.defaultValueRemove")})]},`${ue.key}-${ze}`)),Y.kind==="code"&&(0,u.jsx)("div",{className:"wfc-msg-add",children:(0,u.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>ve([...le,{key:"",type:"string",value:""}]),children:n("inspector.defaultValueAdd")})}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.defaultValueErrorsHint")})]})]})},xn=(0,H.useCallback)(p=>{m!==null&&(f(N=>N.map(A=>{if(A.id!==m)return A;let q=A.data;return{...A,data:{...A.data,conditions:p([...q.conditions??[]])}}})),De())},[De,m,f]),kn=(0,H.useCallback)(p=>{m!==null&&(f(N=>N.map(A=>{if(A.id!==m)return A;let q=A.data;return{...A,data:{...A.data,assignments:p([...q.assignments??[]])}}})),De())},[De,m,f]),qr=(0,H.useCallback)(p=>{m!==null&&(f(N=>N.map(A=>{if(A.id!==m)return A;let q=A.data;return{...A,data:{...A.data,headers:p([...q.headers??[]])}}})),De())},[De,m,f]),$p=(0,H.useCallback)(()=>{m!==null&&(f(p=>p.filter(N=>N.id!==m)),g(p=>p.filter(N=>N.source!==m&&N.target!==m)),y(null),De())},[De,m,g,f]),Kn=(0,H.useCallback)(()=>({version:"0.2.0",kind:"app",app:{mode:"workflow",name:o.trim()||"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:c.map(p=>({id:String(p.id),type:p.data.kind,position:{x:p.position?.x??0,y:p.position?.y??0},data:{...p.data}})),edges:d.map(p=>({id:String(p.id),source:String(p.source),target:String(p.target),sourceHandle:typeof p.sourceHandle=="string"?p.sourceHandle:null,targetHandle:typeof p.targetHandle=="string"?p.targetHandle:null}))}}}),[d,o,c]),ge=(0,H.useCallback)(p=>p instanceof Le?p.code?`${p.message}\uFF08${p.code}\uFF09`:p.message:p instanceof Error?p.message:String(p),[]),Lp=(0,H.useCallback)(async()=>{if(w===null){x("save"),O(null);try{let p=await Pe("save",{workflow:Kn(),id:a},6e4);C(p.savedAt),i(p.apps),l(p.id),_(!1),_e(n("status.saved"))}catch(p){O(ge(p))}finally{x(null)}}},[w,a,ge,n,Kn]),Hp=(0,H.useCallback)(async()=>{if(w===null&&!(E&&!window.confirm(n("run.confirmReload")))){x("load"),O(null),_e(n("status.loading"));try{let p=await Pe("bootstrap",{},6e4);Ve(p.workflow),p.apps&&i(p.apps),(p.activeId??p.appId)&&l(p.activeId??p.appId??"default"),C(p.savedAt),U(p.model),V(p.models??[]),D(p.warning??null),_(!1),_e("")}catch(p){O(ge(p)),_e("")}finally{x(null)}}},[Ve,w,E,ge,n]),jr=(0,H.useCallback)(async()=>{try{let N=(await Pe("run-history",{id:a,limit:20},3e4)).runs??[];G(N),N.length===0&&ae(!1)}catch{}},[a]);(0,H.useEffect)(()=>{if(!v)return;let p=!0;return Pe("run-history",{id:a,limit:20},3e4).then(N=>{if(!p)return;let A=N.runs??[];G(A),A.length===0&&ae(!1)}).catch(()=>{p&&G([])}),()=>{p=!1}},[a,v]),(0,H.useEffect)(()=>()=>{bn.current?.abort()},[]);let qn=(0,H.useCallback)(async(p,N)=>{if(w!==null)return;let A=new AbortController;bn.current=A,x("run"),O(null),j(null),W(null),ae(!1),de(null),ee(p??null),fe({});let q=p?.kind==="single"?"Single":"To";_e(p?`${n(`status.running${q}`)}\u300C${p.title}\u300D`:n("status.running"));try{let X=Kn(),le=X.workflow.graph.nodes.find(te=>te.type==="start"),ve={result:null};if(await Yv("run-stream",{workflow:X,id:a,input:N??le?.data.input??"",...p?p.kind==="single"?{onlyNodeId:p.nodeId}:{stopAtNodeId:p.nodeId}:{}},te=>{if(te.type==="run-start")W({startedAt:te.at,nodes:[],tokens:{},reasoning:{},retries:{}}),fe({});else if(te.type==="node-start")fe(ce=>({...ce,[te.nodeId]:"running"})),W(ce=>{let ue=ce??{startedAt:Date.now(),nodes:[],tokens:{},reasoning:{},retries:{}};return{...ue,nodes:[...ue.nodes,{nodeId:te.nodeId,nodeType:te.nodeType,title:te.title,index:te.index,status:"running"}]}});else if(te.type==="node-token")W(ce=>ce&&{...ce,tokens:{...ce.tokens,[te.nodeId]:(ce.tokens[te.nodeId]??"")+te.delta}});else if(te.type==="node-reasoning")W(ce=>ce&&{...ce,reasoning:{...ce.reasoning,[te.nodeId]:(ce.reasoning[te.nodeId]??"")+te.delta}});else if(te.type==="node-retry")fe(ce=>({...ce,[te.nodeId]:"running"})),W(ce=>ce&&{...ce,tokens:{...ce.tokens,[te.nodeId]:""},reasoning:{...ce.reasoning,[te.nodeId]:""},retries:{...ce.retries??{},[te.nodeId]:{attempt:te.attempt,maxRetries:te.maxRetries,message:te.error.message}}});else if(te.type==="node-end"){let ce=te.step.fallback==="fail-branch";fe(ue=>({...ue,[te.nodeId]:ce?"error":"done"})),W(ue=>{if(!ue)return ue;let ze={...ue.tokens};return te.step.fallback==="fail-branch"?ze[te.nodeId]="":te.step.fallback==="default-value"&&(ze[te.nodeId]=te.step.output),{...ue,...te.step.fallback?{reasoning:{...ue.reasoning,[te.nodeId]:""}}:{},tokens:ze,nodes:ue.nodes.map(Fe=>Fe.nodeId===te.nodeId?{...Fe,status:ce?"error":"done"}:Fe)}})}else te.type==="run-end"&&(ve.result=te.result,fe(ce=>{let ue={...ce};for(let ze of Object.keys(ue))ue[ze]==="running"&&(ue[ze]="done");return ue}),j(te.result))},6e5,A.signal),!ve.result)throw new Le("\u8FD0\u884C\u6D41\u610F\u5916\u7ED3\u675F\uFF08\u672A\u6536\u5230 run-end\uFF09","STREAM_INCOMPLETE");_e(p?`${n(`status.ran${q}`)}\u300C${p.title}\u300D`:n("status.done")),W(null)}catch(X){O(A.signal.aborted?n("run.cancelled"):ge(X)),_e(""),W(null),fe(le=>{let ve={...le};for(let te of Object.keys(ve))ve[te]==="running"&&(ve[te]="error");return ve})}finally{bn.current===A&&(bn.current=null),x(null),p||(A.signal.aborted?window.setTimeout(()=>{jr()},800):jr())}},[w,a,ge,jr,n,Kn]),zp=(0,H.useCallback)(()=>{qn()},[qn]),Bp=(0,H.useCallback)(()=>{!He||!Y||w!==null||qn({nodeId:He.id,title:Y.title||He.id,kind:"to"})},[w,qn,Y,He]),Vp=(0,H.useCallback)(()=>{if(!He||!Y||w!==null)return;let p=c.find(A=>A.data.kind==="start"),N=p?p.data:null;rt(N?.input??""),ye(!0)},[w,c,Y,He]),Gl=(0,H.useCallback)(()=>ye(!1),[]),Fp=(0,H.useCallback)(()=>{!He||!Y||(ye(!1),qn({nodeId:He.id,title:Y.title||He.id,kind:"single"},Ie))},[qn,Y,He,Ie]);(0,H.useEffect)(()=>{if(!me)return;let p=N=>{N.key==="Escape"&&ye(!1)};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[me]);let Zl=(0,H.useCallback)(()=>{bn.current?.abort()},[]),ji=(0,H.useCallback)(async()=>{Mt(!0),st(null);try{let p=await Pe("monitor",{limit:20},3e4);wn(p)}catch(p){st(ge(p))}finally{Mt(!1)}},[ge]),Kp=(0,H.useCallback)(()=>{Xe(!0),ji()},[ji]),Jl=(0,H.useCallback)(()=>{Xe(!1)},[]);(0,H.useEffect)(()=>{if(!We)return;let p=N=>{N.key==="Escape"&&Xe(!1)};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[We]);let Ur=(0,H.useCallback)(async p=>{_o(!0),Ee(null);try{let N=await Pe("knowledge-get",{id:p},3e4);zn(N.base)}catch(N){Ee(ge(N)),zn(null)}finally{_o(!1)}},[ge]),pt=(0,H.useCallback)(async p=>{Mr(!0),Ee(null);try{let A=(await Pe("knowledge-list",{},3e4)).bases??[];No(A),Or(A);let q=p&&A.some(X=>X.id===p)?p:A[0]?.id??null;Er(q),yn(null),q?await Ur(q):(zn(null),_o(!1))}catch(N){Ee(ge(N))}finally{Mr(!1)}},[ge,Ur]);(0,H.useEffect)(()=>{if(!v||!m||Y?.kind!=="knowledge-retrieval")return;let p=!0;return Pe("knowledge-list",{},3e4).then(N=>{p&&Or(N.bases??[])}).catch(()=>{}),()=>{p=!1}},[v,m,Y?.kind]);let Ql=(0,H.useCallback)(()=>{ft(!0),Ee(null),yn(null),pt()},[pt]),ec=(0,H.useCallback)(()=>ft(!1),[]),qp=(0,H.useCallback)(p=>{Er(p),yn(null),Ee(null),Ur(p)},[Ur]);(0,H.useEffect)(()=>{if(!et)return;let p=N=>{N.key==="Escape"&&ft(!1)};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[et]);let jp=(0,H.useCallback)(async()=>{if(Re)return;let p=Eo.trim();if(p===""){Ee(n("kb.nameRequired"));return}it("create"),Ee(null);try{let N=await Pe("knowledge-create",{name:p,description:Co.trim()},3e4);Tr(""),Ir(""),await pt(N.base.id)}catch(N){Ee(ge(N))}finally{it(null)}},[ge,Re,Co,Eo,pt,n]),Up=(0,H.useCallback)(async()=>{if(!(!Ne||Re)&&window.confirm(n("kb.kbDeleteConfirm"))){it("delete-kb"),Ee(null);try{await Pe("knowledge-delete",{id:Ne.id},3e4),zn(null),yn(null),await pt()}catch(p){Ee(ge(p))}finally{it(null)}}},[ge,Re,Ne,pt,n]),Yp=(0,H.useCallback)(async()=>{if(!Ne||Re)return;let p=To.trim();if(p===""){Ee(n("kb.textRequired"));return}it("add-doc"),Ee(null);try{await Pe("knowledge-add-doc",{kbId:Ne.id,title:Mo.trim(),text:p},6e4),Ao(""),Io(""),await pt(Ne.id)}catch(N){Ee(ge(N))}finally{it(null)}},[ge,Re,Ne,To,Mo,pt,n]),Wp=(0,H.useCallback)(async p=>{let N=p.target.files?.[0];if(p.target.value="",!!N){Ee(null);try{let A=await N.text();if(A.trim()===""){Ee(n("kb.fileEmpty"));return}if(A.length>3e5){Ee(n("kb.fileTooLarge"));return}Ao(q=>q.trim()!==""?q:N.name.replace(/\.[^.]+$/,"").slice(0,120)),Io(A)}catch{Ee(n("kb.fileReadFailed"))}}},[n]),Xp=(0,H.useCallback)(async p=>{if(!(!Ne||Re)&&window.confirm(n("kb.docDeleteConfirm"))){it("delete-doc"),Ee(null);try{await Pe("knowledge-delete-doc",{kbId:Ne.id,docId:p},3e4),await pt(Ne.id)}catch(N){Ee(ge(N))}finally{it(null)}}},[ge,Re,Ne,pt,n]),Gp=(0,H.useCallback)(async()=>{if(!Ne||Re)return;let p=Do.trim();if(p===""){Ee(n("kb.queryRequired"));return}it("query"),Ee(null);try{let N=Math.min(10,Math.max(1,Math.round(Number(Oo)||3))),A=await Pe("knowledge-query",{kbId:Ne.id,query:p,topK:N},6e4);yn(A.result)}catch(N){Ee(ge(N))}finally{it(null)}},[ge,Re,Ne,Do,Oo,n]);(0,H.useEffect)(()=>{At&&Pr.current?.scrollIntoView({block:"nearest",behavior:"smooth"})},[At]);let Zp=(0,H.useCallback)(p=>{if(ae(!1),W(null),ee(null),fe({}),de(p.id),_e(`${n("run.historyView")} \xB7 ${Ei(p.startedAt)}`),p.status==="success"&&p.result)j(p.result),O(null);else{j(null);let N=p.error?.message??n("run.historyFailed");O(p.error?.code?`${N}\uFF08${p.error.code}\uFF09`:N)}},[n]),Jp=(0,H.useCallback)(async()=>{if(!re&&window.confirm(n("run.clearHistoryConfirm"))){K(!0);try{let p=await Pe("run-history",{id:a,limit:20,clear:!0},3e4);G(p.runs??[]),ae(!1),de(null)}catch(p){O(ge(p))}finally{K(!1)}}},[a,ge,re,n]),Qp=(0,H.useCallback)(async p=>{let N=p.target.value;if(!(N===a||w!==null)&&!(E&&!window.confirm(n("toolbar.switchConfirm")))){x("load"),O(null),_e(n("status.loading"));try{let A=await Pe("bootstrap",{id:N},6e4);Ve(A.workflow),i(A.apps??s),l(A.activeId??N),C(A.savedAt),U(A.model),V(A.models??[]),D(A.warning??null),_(!1),_e("")}catch(A){O(ge(A)),_e("")}finally{x(null)}}},[s,Ve,w,a,E,ge,n]),eh=(0,H.useCallback)(async()=>{if(w===null&&!(E&&!window.confirm(n("toolbar.switchConfirm")))){x("load"),O(null);try{let p=await Pe("create",{name:n("toolbar.untitled")},6e4);Ve(p.workflow),i(p.apps),l(p.id),C(p.savedAt),D(null),_(!1),_e("")}catch(p){O(ge(p))}finally{x(null)}}},[Ve,w,E,ge,n]),th=(0,H.useCallback)(async()=>{if(w===null&&!(E&&!window.confirm(n("toolbar.duplicateConfirm")))){x("load"),O(null);try{let p=await Pe("duplicate",{id:a},6e4);Ve(p.workflow),i(p.apps),l(p.id),C(p.savedAt),D(null),_(!1),_e("")}catch(p){O(ge(p))}finally{x(null)}}},[Ve,w,a,E,ge,n]),nh=(0,H.useCallback)(async()=>{if(w===null&&window.confirm(n("toolbar.deleteConfirm"))){x("load"),O(null);try{let p=await Pe("delete",{id:a},6e4);Ve(p.workflow),i(p.apps),l(p.activeId),C(p.savedAt),D(p.warning??null),_(!1),_e("")}catch(p){O(ge(p))}finally{x(null)}}},[Ve,w,a,ge,n]),oh=(0,H.useCallback)(async p=>{let N=p.target.files?.[0];if(p.target.value="",!(!N||w!==null)&&!(E&&!window.confirm(n("toolbar.importConfirm")))){x("load"),O(null);try{let A=await N.text(),q;try{q=Ea(A)}catch(le){throw new Error(`DSL \u6587\u4EF6\u4E0D\u662F\u5408\u6CD5 YAML/JSON\uFF1A${le instanceof Error?le.message:String(le)}`)}let X=await Pe("import-dsl",{dsl:q},6e4);Ve(X.workflow),i(le=>le.map(ve=>ve.id===a?{...ve,name:X.workflow.app.name}:ve)),D(X.warnings&&X.warnings.length>0?X.warnings.join("\uFF1B"):null),_(!0),_e(n("toolbar.imported"))}catch(A){O(ge(A)),_e("")}finally{x(null)}}},[Ve,w,a,E,ge,n]),rh=(0,H.useCallback)(async()=>{if(w===null){x("save"),O(null);try{let p=await Pe("export-dsl",{workflow:Kn(),saveToFile:!0},6e4);D(p.warnings&&p.warnings.length>0?p.warnings.join("\uFF1B"):null),_e(p.path?`${n("toolbar.exported")} \u2192 ${p.path}`:n("toolbar.exported"))}catch(p){O(ge(p)),_e("")}finally{x(null)}}},[w,ge,n,Kn]);(0,H.useEffect)(()=>{if(!v)return;let p=Ti(o,c,d),N=Tt.current;if(!(N.current&&So(p)===So(N.current)))return Ue.current!==null&&window.clearTimeout(Ue.current),Ue.current=window.setTimeout(()=>{Ue.current=null;let A=Ti(o,c,d),q=Tt.current;if(!q.current){q.current=A,vn(X=>X+1);return}So(A)!==So(q.current)&&(q.past=[...q.past.slice(-49),q.current],q.future=[],q.current=A,vn(X=>X+1))},350),()=>{Ue.current!==null&&(window.clearTimeout(Ue.current),Ue.current=null)}},[o,c,d,v]);let Yr=(0,H.useCallback)(()=>{Ue.current!==null&&(window.clearTimeout(Ue.current),Ue.current=null);let p=Ti(o,c,d),N=Tt.current;if(!N.current){N.current=p;return}So(p)!==So(N.current)&&(N.past=[...N.past.slice(-49),N.current],N.future=[],N.current=p)},[o,c,d]),Wr=(0,H.useCallback)(p=>{r(p.name),f(p.nodes.map(N=>({id:N.id,type:N.type,position:{x:N.position.x,y:N.position.y},data:JSON.parse(JSON.stringify(N.data??{}))}))),g(p.edges.map(N=>{let A=Ai(N.sourceHandle);return{...N,...A?{style:A}:{}}})),y(null),_(!0),O(null)},[g,f]),Ui=(0,H.useCallback)(()=>{if(w!==null)return;Yr();let p=Tt.current;if(p.past.length===0)return;let N=p.past[p.past.length-1];p.past=p.past.slice(0,-1),p.current&&(p.future=[p.current,...p.future].slice(0,50)),p.current=N,Wr(N),vn(A=>A+1)},[Wr,w,Yr]),Yi=(0,H.useCallback)(()=>{if(w!==null)return;Yr();let p=Tt.current;if(p.future.length===0)return;let N=p.future[0];p.future=p.future.slice(1),p.current&&(p.past=[...p.past.slice(-49),p.current]),p.current=N,Wr(N),vn(A=>A+1)},[Wr,w,Yr]);(0,H.useEffect)(()=>{let p=N=>{if(!v||w!==null)return;let A=N.target,q=A?.tagName?.toLowerCase();if(q==="input"||q==="textarea"||q==="select"||A?.isContentEditable===!0||!(N.ctrlKey||N.metaKey))return;let X=N.key.toLowerCase();X==="z"&&!N.shiftKey?(N.preventDefault(),Ui()):(X==="z"&&N.shiftKey||X==="y")&&(N.preventDefault(),Yi())};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[w,v,Yi,Ui]);let tc=M?`${n("toolbar.saved")} ${(()=>{try{return new Date(M).toLocaleTimeString()}catch{return""}})()}`:"",sh=[{key:"basic",title:n("palette.section.basic"),items:[{kind:"start",label:n("palette.start"),desc:n("palette.startDesc"),glyph:"\u25B6"},{kind:"end",label:n("palette.end"),desc:n("palette.endDesc"),glyph:"\u25A0"},{kind:"answer",label:n("palette.answer"),desc:n("palette.answerDesc"),glyph:"ANS"}]},{key:"model",title:n("palette.section.model"),items:[{kind:"llm",label:n("palette.llm"),desc:n("palette.llmDesc"),glyph:"AI"},{kind:"agent",label:n("palette.agent"),desc:n("palette.agentDesc"),glyph:"AG"}]},{key:"logic",title:n("palette.section.logic"),items:[{kind:"template-transform",label:n("palette.template"),desc:n("palette.templateDesc"),glyph:"{ }"},{kind:"if-else",label:n("palette.ifElse"),desc:n("palette.ifElseDesc"),glyph:"IF"},{kind:"variable-assigner",label:n("palette.assigner"),desc:n("palette.assignerDesc"),glyph:"VAR"}]},{key:"knowledge",title:n("palette.section.knowledge"),items:[{kind:"knowledge-retrieval",label:n("palette.knowledge"),desc:n("palette.knowledgeDesc"),glyph:"KB"}]},{key:"code",title:n("palette.section.code"),items:[{kind:"code",label:n("palette.code"),desc:n("palette.codeDesc"),glyph:"</>"},{kind:"http",label:n("palette.http"),desc:n("palette.httpDesc"),glyph:"HTTP"}]}];return(0,u.jsxs)("div",{className:"workflow-canvas",children:[(0,u.jsxs)("header",{className:"wfc-toolbar",children:[(0,u.jsxs)("div",{className:"wfc-brand",children:[(0,u.jsx)("span",{className:"wfc-brand-mark","aria-hidden":"true",children:"W"}),(0,u.jsx)("span",{children:n("brand")}),(0,u.jsx)("span",{className:"wfc-brand-sub",children:n("brandSub")})]}),(0,u.jsxs)("select",{className:"wfc-app-select",value:a,onChange:Qp,disabled:w!==null||s.length===0,"aria-label":n("toolbar.apps"),title:n("toolbar.apps"),children:[s.length===0&&(0,u.jsx)("option",{value:a,children:n("toolbar.loading")}),s.map(p=>(0,u.jsx)("option",{value:p.id,children:p.name},p.id))]}),(0,u.jsx)("input",{className:"wfc-name",value:o,onChange:p=>{r(p.target.value),De()},placeholder:n("toolbar.untitled"),"aria-label":n("toolbar.untitled"),spellCheck:!1}),(0,u.jsx)("span",{className:"wfc-toolbar-spacer"}),(0,u.jsx)("span",{className:"wfc-status",title:tc||void 0,children:w==="load"?n("toolbar.loading"):E?n("toolbar.dirty"):tc||n("toolbar.default")}),(0,u.jsx)("input",{ref:$r,type:"file",accept:".yml,.yaml,.json",style:{display:"none"},onChange:oh}),(0,u.jsxs)("div",{className:"wfc-history",children:[(0,u.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:Ui,disabled:w!==null||!v||Tt.current.past.length===0,title:`${n("toolbar.undo")} (Ctrl+Z)`,"aria-label":n("toolbar.undo"),children:(0,u.jsx)("span",{"aria-hidden":"true",children:"\u21B6"})}),(0,u.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:Yi,disabled:w!==null||!v||Tt.current.future.length===0,title:`${n("toolbar.redo")} (Ctrl+Shift+Z / Ctrl+Y)`,"aria-label":n("toolbar.redo"),children:(0,u.jsx)("span",{"aria-hidden":"true",children:"\u21B7"})})]}),(0,u.jsxs)("div",{className:"wfc-toolbar-actions",children:[(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>$r.current?.click(),disabled:w!==null||!v,children:n("toolbar.import")}),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:rh,disabled:w!==null||!v,children:n("toolbar.export")}),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:eh,disabled:w!==null||!v,children:n("toolbar.new")}),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:th,disabled:w!==null||!v,children:n("toolbar.duplicate")}),(0,u.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:nh,disabled:w!==null||!v,children:n("toolbar.delete")}),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:Hp,disabled:w!==null,children:n("toolbar.reload")}),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:Lp,disabled:w!==null||!v,children:n("toolbar.save")}),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:Kp,disabled:w!==null||!v,children:n("toolbar.monitor")}),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:Ql,disabled:w!==null||!v,children:n("toolbar.knowledge")}),w==="run"?(0,u.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Zl,children:n("toolbar.stop")}):(0,u.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:zp,disabled:w!==null||!v,children:n("toolbar.run")})]})]}),I&&(0,u.jsx)("div",{className:"wfc-banner is-warning",role:"status",children:I}),(0,u.jsxs)("div",{className:"wfc-main",children:[(0,u.jsxs)("aside",{className:"wfc-palette","aria-label":n("palette.title"),children:[(0,u.jsx)("div",{className:"wfc-section-title",children:n("palette.title")}),sh.map(p=>(0,u.jsxs)(H.default.Fragment,{children:[(0,u.jsx)("div",{className:"wfc-section-title wfc-palette-section-title",children:p.title}),p.items.map(N=>(0,u.jsxs)("div",{className:`wfc-palette-item wfc-palette-${N.kind}`,draggable:!0,role:"button",tabIndex:0,onDragStart:A=>{A.dataTransfer.setData(Ep,N.kind),A.dataTransfer.effectAllowed="move"},onClick:()=>Lr(N.kind),onKeyDown:A=>{(A.key==="Enter"||A.key===" ")&&(A.preventDefault(),Lr(N.kind))},title:`${N.desc} \xB7 ${n("palette.clickHint")}`,children:[(0,u.jsx)("span",{className:"wfc-palette-glyph","aria-hidden":"true",children:N.glyph}),(0,u.jsxs)("span",{className:"wfc-palette-text",children:[(0,u.jsx)("strong",{children:N.label}),(0,u.jsx)("small",{children:N.desc})]})]},N.kind))]},p.key)),(0,u.jsx)("p",{className:"wfc-palette-hint",children:n("palette.hint")})]}),(0,u.jsx)("div",{className:"wfc-canvas",onDragOver:zi,onDrop:Hi,"data-testid":"workflow-canvas-canvas",children:(0,u.jsx)(Ip.Provider,{value:se,children:(0,u.jsxs)(lp,{nodes:c,edges:d,nodeTypes:Op,onNodesChange:Ri,onEdgesChange:$i,onConnect:Li,onNodeClick:(p,N)=>y(N.id),onPaneClick:()=>y(null),onNodesDelete:p=>{m&&p.some(N=>N.id===m)&&y(null)},fitView:!0,fitViewOptions:{padding:.25},minZoom:.2,maxZoom:1.8,deleteKeyCode:["Backspace","Delete"],defaultEdgeOptions:{type:"default"},colorMode:"system",children:[(0,u.jsx)(fp,{color:"var(--dsw-alias-border-l2)",gap:18,size:1}),(0,u.jsx)(hp,{showInteractive:!1})]})})}),(0,u.jsxs)("aside",{className:"wfc-inspector","aria-label":n("inspector.title"),children:[(0,u.jsx)("div",{className:"wfc-section-title",children:n("inspector.title")}),He&&Y?(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("div",{className:"wfc-inspector-head",children:[(0,u.jsx)("span",{className:`wfc-kind-pill wfc-kind-${Y.kind}`,children:Y.kind.toUpperCase()}),(0,u.jsxs)("span",{className:"wfc-inspector-head-actions",children:[(0,u.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:Bp,disabled:w!==null||!v,title:n("inspector.runToHint"),children:["\u25B6 ",n("inspector.runTo")]}),(0,u.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:Vp,disabled:w!==null||!v,title:n("inspector.runSingleHint"),children:["\u25B6 ",n("inspector.runSingle")]}),(0,u.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:$p,children:n("inspector.delete")})]})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.titleField")}),(0,u.jsx)("input",{value:Y.title,onChange:p=>pe({title:p.target.value}),maxLength:200})]}),(0,u.jsxs)("div",{className:"wfc-node-id",children:[n("inspector.nodeId"),": ",(0,u.jsx)("code",{children:He.id})]}),Y.kind==="start"&&(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.input")}),(0,u.jsx)("textarea",{value:Y.input??"",onChange:p=>pe({input:p.target.value}),rows:5,placeholder:n("run.defaultInput")})]}),Y.kind==="llm"&&(0,u.jsxs)(u.Fragment,{children:[Kr(),Vr(),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.temperature")}),(0,u.jsx)("input",{type:"number",min:0,max:2,step:.1,value:Y.temperature??"",onChange:p=>pe({temperature:p.target.value===""?void 0:Number(p.target.value)}),placeholder:"\u2014"})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.reasoningEffort")}),(0,u.jsx)("input",{value:Y.reasoningEffort??"",onChange:p=>pe({reasoningEffort:p.target.value===""?void 0:p.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.maxTokens")}),(0,u.jsx)("input",{type:"number",min:1,step:1,value:Y.maxTokens??"",onChange:p=>{let N=p.target.value;if(N===""){pe({maxTokens:void 0});return}let A=Number(N);pe({maxTokens:Number.isFinite(A)?A:void 0})},placeholder:"\u2014"})]}),(0,u.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,u.jsx)("input",{type:"checkbox",checked:Y.separateReasoning===!0,onChange:p=>pe({separateReasoning:p.target.checked?!0:void 0})}),(0,u.jsx)("span",{children:n("inspector.separateReasoning")})]}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.separateReasoningHint")}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.llmParamsHint")}),Fi(),(0,u.jsxs)("div",{className:"wfc-model-note",children:[(0,u.jsx)("span",{children:n("inspector.model")}),(0,u.jsx)("strong",{children:Y.provider&&Y.model?`${Y.provider} / ${Y.model}`:T?`${T.provider} / ${T.model}${T.reasoningEffort?` \xB7 ${T.reasoningEffort}`:""}`:n("inspector.modelNone")}),!Y.provider&&T&&(0,u.jsx)("small",{children:n("inspector.modelDefault")})]}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),Y.kind==="template-transform"&&(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.template")}),(0,u.jsx)("textarea",{value:Y.template??"",onChange:p=>pe({template:p.target.value}),rows:8,placeholder:"{{input}}"}),(0,u.jsx)("small",{children:n("inspector.templateHint")})]}),Y.kind==="if-else"&&(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.ifElseHint")}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.logic")}),(0,u.jsxs)("select",{value:Y.logic??"and",onChange:p=>pe({logic:p.target.value==="or"?"or":"and"}),children:[(0,u.jsx)("option",{value:"and",children:n("inspector.logicAnd")}),(0,u.jsx)("option",{value:"or",children:n("inspector.logicOr")})]})]}),(Y.conditions??[]).map((p,N)=>(0,u.jsxs)("div",{className:"wfc-condition",children:[(0,u.jsxs)("div",{className:"wfc-condition-head",children:[(0,u.jsxs)("span",{children:[n("inspector.condition")," ",N+1]}),(0,u.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>xn(A=>A.filter((q,X)=>X!==N)),children:n("inspector.remove")})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.conditionLeft")}),(0,u.jsx)("input",{value:p.left,onChange:A=>xn(q=>q.map((X,le)=>le===N?{...X,left:A.target.value}:X)),placeholder:"{{input}}"})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.conditionOperator")}),(0,u.jsx)("select",{value:p.operator,onChange:A=>xn(q=>q.map((X,le)=>le===N?{...X,operator:A.target.value}:X)),children:bp.map(A=>(0,u.jsx)("option",{value:A,children:n(`operator.${A}`)},A))})]}),p.operator!=="isEmpty"&&p.operator!=="isNotEmpty"&&(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.conditionRight")}),(0,u.jsx)("input",{value:p.right,onChange:A=>xn(q=>q.map((X,le)=>le===N?{...X,right:A.target.value}:X)),placeholder:"value"})]})]},N)),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>xn(p=>[...p,{left:"{{input}}",operator:"contains",right:""}]),children:n("inspector.addCondition")}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),Y.kind==="variable-assigner"&&(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.assignerHint")}),(Y.assignments??[]).map((p,N)=>(0,u.jsxs)("div",{className:"wfc-condition",children:[(0,u.jsxs)("div",{className:"wfc-condition-head",children:[(0,u.jsxs)("span",{children:[n("inspector.assignments")," ",N+1]}),(0,u.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>kn(A=>A.filter((q,X)=>X!==N)),children:n("inspector.remove")})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.assignmentName")}),(0,u.jsx)("input",{value:p.name,onChange:A=>kn(q=>q.map((X,le)=>le===N?{...X,name:A.target.value}:X)),spellCheck:!1})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.assignmentValue")}),(0,u.jsx)("input",{value:p.value,onChange:A=>kn(q=>q.map((X,le)=>le===N?{...X,value:A.target.value}:X)),placeholder:"{{input}}"})]})]},N)),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>kn(p=>[...p,{name:`var${p.length+1}`,value:"{{input}}"}]),children:n("inspector.addAssignment")}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),Y.kind==="agent"&&(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.agentTask")}),(0,u.jsx)("textarea",{value:Y.prompt??"",onChange:p=>pe({prompt:p.target.value}),rows:6,placeholder:"{{input}}"}),(0,u.jsx)("small",{children:n("inspector.agentTaskHint")})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.systemPrompt")}),(0,u.jsx)("textarea",{value:Y.systemPrompt??"",onChange:p=>pe({systemPrompt:p.target.value}),rows:4,placeholder:"You are a helpful coding agent."})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.agentPreset")}),(0,u.jsx)("input",{value:Y.presetId??"",onChange:p=>pe({presetId:p.target.value}),placeholder:"standard",spellCheck:!1}),(0,u.jsx)("small",{children:n("inspector.agentPresetHint")})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.agentCwd")}),(0,u.jsx)("input",{value:Y.cwd??"",onChange:p=>pe({cwd:p.target.value}),placeholder:"F:\\\\path\\\\to\\\\repo",spellCheck:!1}),(0,u.jsx)("small",{children:n("inspector.agentCwdHint")})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.agentTimeout")}),(0,u.jsx)("input",{type:"number",min:1e3,max:6e5,step:1e3,value:Y.timeoutMs??18e4,onChange:p=>pe({timeoutMs:Number(p.target.value)||void 0})})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.agentMaxSteps")}),(0,u.jsx)("input",{type:"number",min:1,max:1e3,step:1,value:Y.maxSteps??"",onChange:p=>pe({maxSteps:p.target.value===""?void 0:Number(p.target.value)}),placeholder:"\u2014"})]}),Vr(),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.reasoningEffort")}),(0,u.jsx)("input",{value:Y.reasoningEffort??"",onChange:p=>pe({reasoningEffort:p.target.value===""?void 0:p.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,u.jsxs)("div",{className:"wfc-model-note",children:[(0,u.jsx)("span",{children:n("inspector.model")}),(0,u.jsx)("strong",{children:Y.provider&&Y.model?`${Y.provider} / ${Y.model}`:T?`${T.provider} / ${T.model}${T.reasoningEffort?` \xB7 ${T.reasoningEffort}`:""}`:n("inspector.modelNone")}),(0,u.jsx)("small",{children:n("inspector.agentModelNote")})]}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.agentHint")}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),Y.kind==="code"&&(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.language")}),(0,u.jsxs)("select",{value:Y.language??"python",onChange:p=>pe({language:p.target.value==="javascript"?"javascript":"python"}),children:[(0,u.jsx)("option",{value:"python",children:"Python"}),(0,u.jsx)("option",{value:"javascript",children:"JavaScript"})]})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.code")}),(0,u.jsx)("textarea",{className:"wfc-code-input",value:Y.code??"",onChange:p=>pe({code:p.target.value}),rows:14,spellCheck:!1,placeholder:`def main(inputs):
    return {"text": inputs.get("input", "")}`})]}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.codeHint")})]}),Y.kind==="http"&&(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.method")}),(0,u.jsx)("select",{value:Y.method??"GET",onChange:p=>pe({method:p.target.value}),children:Sp.map(p=>(0,u.jsx)("option",{value:p,children:p},p))})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.url")}),(0,u.jsx)("input",{value:Y.url??"",onChange:p=>pe({url:p.target.value}),placeholder:"https://example.com/api",spellCheck:!1})]}),(Y.headers??[]).map((p,N)=>(0,u.jsxs)("div",{className:"wfc-condition",children:[(0,u.jsxs)("div",{className:"wfc-condition-head",children:[(0,u.jsxs)("span",{children:[n("inspector.headers")," ",N+1]}),(0,u.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>qr(A=>A.filter((q,X)=>X!==N)),children:n("inspector.remove")})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.headerName")}),(0,u.jsx)("input",{value:p.name,onChange:A=>qr(q=>q.map((X,le)=>le===N?{...X,name:A.target.value}:X)),placeholder:"Authorization",spellCheck:!1})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.headerValue")}),(0,u.jsx)("input",{value:p.value,onChange:A=>qr(q=>q.map((X,le)=>le===N?{...X,value:A.target.value}:X)),placeholder:"Bearer {{#vars.token#}}",spellCheck:!1})]})]},N)),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>qr(p=>[...p,{name:"",value:""}]),children:n("inspector.addHeader")}),(Y.method??"GET")!=="GET"&&(Y.method??"GET")!=="HEAD"&&(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.body")}),(0,u.jsx)("textarea",{value:Y.body??"",onChange:p=>pe({body:p.target.value}),rows:5,placeholder:'{"key": "{{input}}"}',spellCheck:!1})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.timeout")}),(0,u.jsx)("input",{type:"number",min:1e3,max:12e4,step:1e3,value:Y.timeoutMs??3e4,onChange:p=>pe({timeoutMs:Number(p.target.value)||void 0})})]}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.httpHint")})]}),Ro.length>0&&(0,u.jsxs)("details",{className:"wfc-vars",children:[(0,u.jsxs)("summary",{children:[n("inspector.vars")," (",Ro.length,")"]}),(0,u.jsx)("div",{className:"wfc-vars-list",children:Ro.map((p,N)=>(0,u.jsxs)("button",{className:"wfc-var-item",type:"button",onClick:()=>Bi(p.ref),title:n("inspector.copyVar"),children:[(0,u.jsx)("code",{children:p.ref}),(0,u.jsx)("span",{children:p.label})]},`${p.ref}-${N}`))})]}),Y.kind==="knowledge-retrieval"&&(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.knowledgeBase")}),(0,u.jsxs)("select",{value:Y.knowledgeBaseId??"",onChange:p=>pe({knowledgeBaseId:p.target.value===""?void 0:p.target.value}),children:[(0,u.jsx)("option",{value:"",children:n("inspector.knowledgeNone")}),Y.knowledgeBaseId&&!Dr.some(p=>p.id===Y.knowledgeBaseId)&&(0,u.jsx)("option",{value:Y.knowledgeBaseId,children:Y.knowledgeBaseId}),Dr.map(p=>(0,u.jsxs)("option",{value:p.id,children:[p.name," (",p.documentCount," docs \xB7 ",p.chunkCount," ",n("kb.chunks"),")"]},p.id))]}),(0,u.jsx)("small",{children:n("inspector.knowledgeBaseHint")})]}),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:Ql,children:n("inspector.knowledgeManage")}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.knowledgeQuery")}),(0,u.jsx)("textarea",{value:Y.query??"",onChange:p=>pe({query:p.target.value}),rows:4,placeholder:"{{input}}"}),(0,u.jsx)("small",{children:n("inspector.knowledgeQueryHint")})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.knowledgeTopK")}),(0,u.jsx)("input",{type:"number",min:1,max:10,step:1,value:Y.topK??3,onChange:p=>pe({topK:p.target.value===""?void 0:Number(p.target.value)})})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.knowledgeThreshold")}),(0,u.jsx)("input",{type:"number",min:0,step:.1,value:Y.scoreThreshold??0,onChange:p=>pe({scoreThreshold:p.target.value===""?void 0:Number(p.target.value)}),placeholder:"0"})]}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.knowledgeHint")})]}),Y.kind==="answer"&&(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.answer")}),(0,u.jsx)("textarea",{value:Y.answer??"",onChange:p=>pe({answer:p.target.value}),rows:6,placeholder:"{{input}}"}),(0,u.jsx)("small",{children:n("inspector.answerHint")})]}),Y.kind==="end"&&(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.endHint")}),qi()]}):(0,u.jsx)("p",{className:"wfc-inspector-empty",children:n("inspector.empty")})]})]}),(0,u.jsxs)("footer",{className:"wfc-run",children:[(0,u.jsxs)("div",{className:"wfc-run-head",children:[(0,u.jsx)("span",{children:n(ne?"run.historyTitle":"run.title")}),(0,u.jsxs)("span",{className:"wfc-run-head-actions",children:[Bn&&!ne&&(0,u.jsx)("span",{className:"wfc-run-status",children:Bn}),w==="run"&&!ne&&(0,u.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Zl,children:n("run.stop")}),oe.length>0&&(0,u.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{ne||jr(),ae(p=>!p)},disabled:w!==null,children:ne?n("run.backToResult"):`${n("run.history")} (${oe.length})`}),ne&&oe.length>0&&(0,u.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Jp()},disabled:re,children:n("run.clearHistory")}),!ne&&R&&(0,u.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{j(null),_e(""),de(null),ee(null),fe({})},children:n("run.clear")})]})]}),(0,u.jsxs)("div",{className:"wfc-run-scroll",children:[P&&!ne&&(0,u.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:P}),ne?oe.length>0?(0,u.jsx)("div",{className:"wfc-history-list",children:oe.map(p=>(0,u.jsxs)("button",{type:"button",className:`wfc-history-item${Z===p.id?" is-active":""}`,onClick:()=>Zp(p),title:Tp(p),children:[(0,u.jsx)("span",{className:`wfc-history-status is-${p.status}`,children:p.status==="success"?n("run.historySuccess"):n("run.historyFailed")}),(0,u.jsx)("span",{className:"wfc-history-time",children:Ei(p.startedAt)}),(0,u.jsxs)("span",{className:"wfc-history-ms",children:[p.ms," ms",p.source==="stream"?` \xB7 ${n("run.historyStream")}`:""]}),(0,u.jsx)("span",{className:"wfc-history-preview",children:Tp(p)||n("run.empty")})]},p.id))}):(0,u.jsx)("div",{className:"wfc-run-empty",children:n("run.historyEmpty")}):R?(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)("div",{className:"wfc-run-output-label",children:ie?`${n(ie.kind==="single"?"run.singleOutput":"run.previewOutput")} \xB7 ${ie.title}`:n("run.output")}),ie&&(0,u.jsx)("div",{className:"wfc-preview-note",children:n(ie.kind==="single"?"run.singleHint":"run.previewHint")}),(0,u.jsx)("div",{className:"wfc-run-output",children:R.output||n("run.empty")}),(0,u.jsx)("div",{className:"wfc-steps",children:R.steps.map((p,N)=>(0,u.jsxs)("details",{className:"wfc-step",children:[(0,u.jsxs)("summary",{children:[(0,u.jsx)("span",{className:`wfc-step-dot wfc-step-${p.nodeType}`}),(0,u.jsx)("span",{children:p.title}),(0,u.jsxs)("span",{className:"wfc-step-meta",children:[p.branch&&(0,u.jsx)("span",{className:`wfc-branch-chip is-${p.branch}`,children:p.branch==="true"?n("run.branchTrue"):n("run.branchFalse")}),p.fallback==="default-value"&&(0,u.jsx)("span",{className:"wfc-branch-chip is-fallback-default",children:n("run.fallbackDefault")}),p.fallback==="fail-branch"&&(0,u.jsx)("span",{className:"wfc-branch-chip is-fallback-fail",children:n("run.fallbackFailBranch")}),(p.retries??0)>0&&(0,u.jsxs)("span",{className:"wfc-branch-chip is-retry",children:[n("run.retries")," ",p.retries]}),p.provider&&p.model?`${p.provider}/${p.model} \xB7 `:"",p.ms," ms"]})]}),(0,u.jsxs)("div",{className:"wfc-step-body",children:[(0,u.jsxs)("div",{children:[(0,u.jsx)("span",{children:"input"}),(0,u.jsx)("pre",{children:p.input||"\u2014"})]}),(0,u.jsxs)("div",{children:[(0,u.jsx)("span",{children:"output"}),(0,u.jsx)("pre",{children:p.output||"\u2014"})]}),p.fields&&Object.entries(p.fields).some(([A,q])=>!(A==="reasoning_content"&&q===""))&&(0,u.jsxs)("div",{children:[(0,u.jsx)("span",{children:"fields"}),(0,u.jsx)("pre",{children:Object.entries(p.fields).filter(([A,q])=>!(A==="reasoning_content"&&q==="")).map(([A,q])=>`${A}=${q}`).join(`
`)})]})]})]},`${p.nodeId}-${N}`))}),R.variables&&Object.keys(R.variables).length>0&&(0,u.jsxs)("div",{className:"wfc-usage",children:[n("run.variables"),": ",Object.entries(R.variables).map(([p,N])=>`${p}=${N}`).join(" \xB7 ")]}),R.usage&&(0,u.jsxs)("div",{className:"wfc-usage",children:["tokens: ",R.usage.inputTokens??0," in / ",R.usage.outputTokens??0," out"]})]}):F?(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("div",{className:"wfc-run-output-label",children:[n("run.live"),Hr&&(0,u.jsxs)("span",{className:"wfc-run-live-node",children:[" \xB7 ",Hr.title]})]}),Br&&(0,u.jsxs)("div",{className:"wfc-run-reasoning","aria-live":"polite",children:[(0,u.jsx)("div",{className:"wfc-run-reasoning-label",children:n("run.reasoning")}),(0,u.jsx)("pre",{children:Br})]}),(0,u.jsx)("div",{className:"wfc-run-output wfc-run-live","aria-live":"polite",children:zr?(0,u.jsxs)(u.Fragment,{children:[zr,(0,u.jsx)("span",{className:"wfc-caret","aria-hidden":"true"})]}):(0,u.jsx)("span",{className:"wfc-run-waiting",children:n("run.liveWaiting")})}),(0,u.jsx)("div",{className:"wfc-live-nodes",children:F.nodes.map(p=>{let N=F.retries?.[p.nodeId];return(0,u.jsxs)("div",{className:`wfc-live-node is-${p.status}`,title:p.status==="running"&&N?N.message:void 0,children:[(0,u.jsx)("span",{className:`wfc-step-dot wfc-step-${p.nodeType}`}),(0,u.jsx)("span",{children:p.title}),(0,u.jsx)("span",{className:"wfc-live-state",children:p.status==="running"?N?`${n("run.retrying")} ${N.attempt}/${N.maxRetries}`:n("run.nodeRunning"):p.status==="error"?n("run.nodeError"):n("run.nodeDone")})]},`${p.nodeId}-${p.index}`)})})]}):(0,u.jsx)("div",{className:"wfc-run-empty",children:P?"":Bn||n("run.hint")})]})]}),We&&(0,u.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:Jl,children:(0,u.jsxs)("div",{className:"wfc-monitor",role:"dialog","aria-modal":"true","aria-label":n("monitor.title"),onClick:p=>p.stopPropagation(),children:[(0,u.jsxs)("div",{className:"wfc-monitor-head",children:[(0,u.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,u.jsx)("strong",{children:n("monitor.title")}),(0,u.jsxs)("span",{children:[n("monitor.subtitle")," \xB7 ",n("monitor.retention")]})]}),(0,u.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{ji()},disabled:Ct,children:n("monitor.refresh")}),(0,u.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Jl,children:n("monitor.close")})]})]}),(0,u.jsxs)("div",{className:"wfc-monitor-scroll",children:[Ge&&(0,u.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:`${n("monitor.error")}\uFF1A${Ge}`}),Ct&&!Se?(0,u.jsx)("div",{className:"wfc-run-empty",children:n("monitor.loading")}):Se?(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("div",{className:"wfc-monitor-cards",children:[(0,u.jsxs)("div",{className:"wfc-monitor-card",children:[(0,u.jsx)("span",{children:n("monitor.totalRuns")}),(0,u.jsx)("strong",{children:Se.totals.runs}),(0,u.jsxs)("small",{children:[n("monitor.success")," ",Se.totals.success," \xB7 ",n("monitor.failed")," ",Se.totals.error," \xB7 ",n("monitor.cancelled")," ",Se.totals.cancelled]})]}),(0,u.jsxs)("div",{className:"wfc-monitor-card",children:[(0,u.jsx)("span",{children:n("monitor.successRate")}),(0,u.jsx)("strong",{children:Ap(Se.totals.successRate)}),(0,u.jsxs)("small",{children:[Se.totals.appsWithRuns," / ",Se.totals.apps," ",n("monitor.appsWithRuns")]})]}),(0,u.jsxs)("div",{className:"wfc-monitor-card",children:[(0,u.jsx)("span",{children:n("monitor.avgDuration")}),(0,u.jsx)("strong",{children:Se.totals.avgMs===null?"\u2014":Ci(Se.totals.avgMs)}),(0,u.jsxs)("small",{children:[n("monitor.totalDuration")," ",Ci(Se.totals.totalMs)]})]}),(0,u.jsxs)("div",{className:"wfc-monitor-card",children:[(0,u.jsx)("span",{children:n("monitor.totalTokens")}),(0,u.jsx)("strong",{children:Mi(Se.totals.totalTokens)}),(0,u.jsxs)("small",{children:[n("monitor.inputTokens")," ",Mi(Se.totals.inputTokens)," \xB7 ",n("monitor.outputTokens")," ",Mi(Se.totals.outputTokens)]})]})]}),(0,u.jsxs)("div",{className:"wfc-monitor-section-title",children:[n("monitor.byWorkflow")," (",Se.apps.length,")"]}),(0,u.jsxs)("div",{className:"wfc-monitor-apps",children:[(0,u.jsxs)("div",{className:"wfc-monitor-app-row is-head",children:[(0,u.jsx)("span",{children:n("monitor.appColumn")}),(0,u.jsx)("span",{children:n("monitor.runs")}),(0,u.jsx)("span",{children:n("monitor.rate")}),(0,u.jsx)("span",{children:n("monitor.avg")}),(0,u.jsx)("span",{children:n("monitor.tokens")}),(0,u.jsx)("span",{children:n("monitor.lastRun")})]}),Se.apps.map(p=>(0,u.jsxs)("div",{className:"wfc-monitor-app-row",title:p.appId,children:[(0,u.jsx)("span",{className:"wfc-monitor-app-name",children:p.appName}),(0,u.jsx)("span",{children:p.runs}),(0,u.jsx)("span",{children:Ap(p.successRate)}),(0,u.jsx)("span",{children:p.avgMs===null?"\u2014":Ci(p.avgMs)}),(0,u.jsx)("span",{children:Mi(p.totalTokens)}),(0,u.jsx)("span",{children:p.lastRunAt?Ei(p.lastRunAt):"\u2014"})]},p.appId))]}),(0,u.jsxs)("div",{className:"wfc-monitor-section-title",children:[n("monitor.recentRuns")," (",Se.recent.length,")"]}),Se.recent.length===0?(0,u.jsx)("div",{className:"wfc-run-empty",children:n("monitor.empty")}):(0,u.jsx)("div",{className:"wfc-monitor-recent",children:Se.recent.map(p=>(0,u.jsxs)("div",{className:"wfc-monitor-recent-row",children:[(0,u.jsx)("span",{className:`wfc-history-status is-${p.status}`,children:p.status==="success"?n("monitor.success"):p.cancelled?n("monitor.cancelled"):n("monitor.failed")}),(0,u.jsx)("span",{className:"wfc-monitor-recent-app",children:p.appName}),(0,u.jsxs)("span",{className:"wfc-monitor-recent-time",children:[Ei(p.startedAt)," \xB7 ",Ci(p.ms)]}),(0,u.jsx)("span",{className:"wfc-monitor-recent-preview",title:p.preview||void 0,children:p.preview||n("monitor.empty")})]},`${p.appId}-${p.id}`))})]}):(0,u.jsx)("div",{className:"wfc-run-empty",children:n("monitor.empty")})]})]})}),et&&(0,u.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:ec,children:(0,u.jsxs)("div",{className:"wfc-kb",role:"dialog","aria-modal":"true","aria-label":n("kb.title"),onClick:p=>p.stopPropagation(),children:[(0,u.jsxs)("div",{className:"wfc-monitor-head",children:[(0,u.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,u.jsx)("strong",{children:n("kb.title")}),(0,u.jsx)("span",{children:n("kb.subtitle")})]}),(0,u.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{pt(_r??void 0)},disabled:Cr||Re!==null,children:n("kb.refresh")}),(0,u.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:ec,children:n("kb.close")})]})]}),(0,u.jsxs)("div",{className:"wfc-kb-body",children:[Ar&&(0,u.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:Ar}),(0,u.jsxs)("div",{className:"wfc-kb-layout",children:[(0,u.jsxs)("aside",{className:"wfc-kb-side",children:[(0,u.jsxs)("div",{className:"wfc-kb-section-title",children:[n("kb.title")," (",en.length,")"]}),(0,u.jsxs)("div",{className:"wfc-kb-create",children:[(0,u.jsx)("input",{value:Eo,onChange:p=>Tr(p.target.value),placeholder:n("kb.name"),"aria-label":n("kb.name")}),(0,u.jsx)("input",{value:Co,onChange:p=>Ir(p.target.value),placeholder:n("kb.description"),"aria-label":n("kb.description")}),(0,u.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{jp()},disabled:Re!==null,children:n("kb.create")})]}),(0,u.jsx)("div",{className:"wfc-kb-list",children:Cr&&en.length===0?(0,u.jsx)("div",{className:"wfc-run-empty",children:n("kb.loading")}):en.length===0?(0,u.jsx)("div",{className:"wfc-run-empty",children:n("kb.empty")}):en.map(p=>(0,u.jsxs)("button",{type:"button",className:`wfc-kb-item${p.id===_r?" is-active":""}`,onClick:()=>qp(p.id),title:p.description||p.name,children:[(0,u.jsx)("span",{className:"wfc-kb-item-name",children:p.name}),(0,u.jsxs)("span",{className:"wfc-kb-item-meta",children:[p.documentCount," docs \xB7 ",p.chunkCount," ",n("kb.chunks")]})]},p.id))})]}),(0,u.jsx)("section",{className:"wfc-kb-main",children:Di&&!Ne?(0,u.jsx)("div",{className:"wfc-run-empty",children:n("kb.loading")}):Ne?(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("div",{className:"wfc-kb-detail-head",children:[(0,u.jsxs)("div",{className:"wfc-kb-detail-titles",children:[(0,u.jsx)("strong",{children:Ne.name}),Ne.description&&(0,u.jsx)("span",{children:Ne.description}),(0,u.jsxs)("small",{children:[Ne.documentCount," docs \xB7 ",Ne.chunkCount," ",n("kb.chunks")]})]}),(0,u.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:()=>{Up()},disabled:Re!==null,children:n("kb.kbDelete")})]}),(0,u.jsxs)("div",{className:"wfc-kb-section-title",children:[n("kb.documents")," (",Ne.documents.length,")"]}),(0,u.jsx)("div",{className:"wfc-kb-docs",children:Ne.documents.length===0?(0,u.jsx)("div",{className:"wfc-run-empty",children:n("kb.noDocs")}):Ne.documents.map(p=>(0,u.jsxs)("div",{className:"wfc-kb-doc",children:[(0,u.jsxs)("div",{className:"wfc-kb-doc-info",children:[(0,u.jsx)("strong",{children:p.title}),(0,u.jsxs)("small",{children:[p.chars," chars \xB7 ",p.chunks," ",n("kb.chunks")]})]}),(0,u.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Xp(p.id)},disabled:Re!==null,children:n("kb.docDelete")})]},p.id))}),(0,u.jsx)("div",{className:"wfc-kb-section-title",children:n("kb.addDoc")}),(0,u.jsxs)("div",{className:"wfc-kb-form",children:[(0,u.jsxs)("div",{className:"wfc-kb-form-tools",children:[(0,u.jsx)("input",{ref:Rr,type:"file",accept:".txt,.md,.markdown,.json,.csv,.log",style:{display:"none"},onChange:p=>{Wp(p)}}),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Rr.current?.click(),disabled:Re!==null,children:n("kb.pickFile")}),(0,u.jsx)("span",{children:n("kb.pickFileHint")})]}),(0,u.jsx)("input",{value:Mo,onChange:p=>Ao(p.target.value),placeholder:n("kb.docTitlePlaceholder"),"aria-label":n("kb.docTitle")}),(0,u.jsx)("textarea",{value:To,onChange:p=>Io(p.target.value),placeholder:n("kb.docTextPlaceholder"),"aria-label":n("kb.docText"),rows:5}),(0,u.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{Yp()},disabled:Re!==null,children:n("kb.docAdd")})]}),(0,u.jsx)("div",{className:"wfc-kb-section-title",children:n("kb.testTitle")}),(0,u.jsxs)("div",{className:"wfc-kb-query",children:[(0,u.jsx)("input",{value:Do,onChange:p=>Oi(p.target.value),placeholder:n("kb.queryPlaceholder"),"aria-label":n("kb.query")}),(0,u.jsxs)("label",{className:"wfc-kb-topk",children:[(0,u.jsx)("span",{children:n("kb.topK")}),(0,u.jsx)("input",{type:"number",min:1,max:10,value:Oo,onChange:p=>Pi(Number(p.target.value)||3),"aria-label":n("kb.topK")})]}),(0,u.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{Gp()},disabled:Re!==null,children:n(Re==="query"?"kb.searching":"kb.search")})]}),At&&(0,u.jsxs)("div",{className:"wfc-kb-results",ref:Pr,children:[(0,u.jsxs)("div",{className:"wfc-kb-result-meta",children:[At.totalChunks," ",n("kb.totalChunks")," \xB7 Top ",At.topK," \xB7 ",At.tookMs," ms"]}),At.hits.length===0?(0,u.jsx)("div",{className:"wfc-run-empty",children:n("kb.noHits")}):At.hits.map((p,N)=>(0,u.jsxs)("div",{className:"wfc-kb-hit",children:[(0,u.jsxs)("div",{className:"wfc-kb-hit-head",children:[(0,u.jsxs)("span",{className:"wfc-kb-hit-rank",children:["#",N+1]}),(0,u.jsx)("strong",{children:p.title}),(0,u.jsxs)("span",{className:"wfc-kb-hit-meta",children:["chunk ",p.chunkIndex+1," \xB7 ",n("kb.score")," ",p.score.toFixed(3)]})]}),(0,u.jsx)("div",{className:"wfc-kb-hit-text",children:p.text})]},`${p.documentId}-${p.chunkIndex}-${N}`))]})]}):(0,u.jsx)("div",{className:"wfc-run-empty",children:n("kb.selectHint")})})]})]})]})}),me&&He&&Y&&(0,u.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:Gl,children:(0,u.jsxs)("div",{className:"wfc-single",role:"dialog","aria-modal":"true","aria-label":n("single.title"),onClick:p=>p.stopPropagation(),children:[(0,u.jsxs)("div",{className:"wfc-monitor-head",children:[(0,u.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,u.jsxs)("strong",{children:[n("single.title")," \xB7 ",Y.title]}),(0,u.jsx)("span",{children:n("single.desc")})]}),(0,u.jsx)("span",{className:"wfc-monitor-head-actions",children:(0,u.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Gl,children:n("single.cancel")})})]}),(0,u.jsxs)("div",{className:"wfc-single-body",children:[(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("single.input")}),(0,u.jsx)("textarea",{value:Ie,onChange:p=>rt(p.target.value),rows:5,placeholder:"{{input}}"})]}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("single.note")}),(0,u.jsx)("div",{className:"wfc-single-actions",children:(0,u.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:Fp,disabled:w!==null,children:n("single.run")})})]})]})})]})}function Rp(){return(0,u.jsxs)("svg",{viewBox:"0 0 20 20",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"1.4","aria-hidden":"true",children:[(0,u.jsx)("rect",{x:"2.2",y:"7.2",width:"5.6",height:"5.6",rx:"1.6"}),(0,u.jsx)("rect",{x:"12.2",y:"2.6",width:"5.6",height:"5.6",rx:"1.6"}),(0,u.jsx)("rect",{x:"12.2",y:"11.8",width:"5.6",height:"5.6",rx:"1.6"}),(0,u.jsx)("path",{d:"M7.8 10h1.6c1.1 0 1.6-.5 1.6-1.6V5.4h1.2M9.4 10h1.6c1.1 0 1.6.5 1.6 1.6v2.9h-0.4",strokeLinecap:"round",strokeLinejoin:"round"})]})}var ax=["slots","locale"];function lx(e){let t=e.locale;e.effect(()=>t.register(Sr,{zh:Xl,en:Uv}),"workflow-canvas: locale dictionaries"),e.effect(()=>{let r=document.createElement("style");return r.dataset.plugin="dsh-workflow-canvas",r.textContent=`${gp}
${wp}`,document.head.appendChild(r),()=>{r.remove()}},"workflow-canvas: styles");let n=t.bind(Sr),o=()=>(0,u.jsx)(ql,{children:(0,u.jsx)(Pp,{locale:t})});e.slots.inject("main",()=>e.slots.register({name:"main",key:Wl,locale:Sr},o)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:Wl,order:20,locale:Sr,label:()=>n("panel")},Rp))}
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
