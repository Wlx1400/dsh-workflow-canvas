var module = { exports: {} }; var exports = module.exports;Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
window.__ModuleLoader__.load({ id: "dsh-workflow-canvas", factory: (require) => {
"use strict";var eg=Object.create;var sr=Object.defineProperty;var tg=Object.getOwnPropertyDescriptor;var ng=Object.getOwnPropertyNames;var og=Object.getPrototypeOf,rg=Object.prototype.hasOwnProperty;var ig=(e,n,t)=>n in e?sr(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var _i=(e,n)=>()=>(n||e((n={exports:{}}).exports,n),n.exports),sg=(e,n)=>{for(var t in n)sr(e,t,{get:n[t],enumerable:!0})},iu=(e,n,t,o)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of ng(n))!rg.call(e,r)&&r!==t&&sr(e,r,{get:()=>n[r],enumerable:!(o=tg(n,r))||o.enumerable});return e};var Ta=(e,n,t)=>(t=e!=null?eg(og(e)):{},iu(n||!e||!e.__esModule?sr(t,"default",{value:e,enumerable:!0}):t,e)),ag=e=>iu(sr({},"__esModule",{value:!0}),e);var Ia=(e,n,t)=>ig(e,typeof n!="symbol"?n+"":n,t);var Kp=_i(Up=>{"use strict";var Ho=require("react");function t0(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var n0=typeof Object.is=="function"?Object.is:t0,o0=Ho.useState,r0=Ho.useEffect,i0=Ho.useLayoutEffect,s0=Ho.useDebugValue;function a0(e,n){var t=n(),o=o0({inst:{value:t,getSnapshot:n}}),r=o[0].inst,i=o[1];return i0(function(){r.value=t,r.getSnapshot=n,gc(r)&&i({inst:r})},[e,t,n]),r0(function(){return gc(r)&&i({inst:r}),e(function(){gc(r)&&i({inst:r})})},[e]),s0(t),t}function gc(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!n0(e,t)}catch{return!0}}function l0(e,n){return n()}var c0=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?l0:a0;Up.useSyncExternalStore=Ho.useSyncExternalStore!==void 0?Ho.useSyncExternalStore:c0});var Yp=_i((qT,qp)=>{"use strict";qp.exports=Kp()});var Wp=_i(Gp=>{"use strict";var Gs=require("react"),u0=Yp();function d0(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var p0=typeof Object.is=="function"?Object.is:d0,f0=u0.useSyncExternalStore,m0=Gs.useRef,h0=Gs.useEffect,g0=Gs.useMemo,w0=Gs.useDebugValue;Gp.useSyncExternalStoreWithSelector=function(e,n,t,o,r){var i=m0(null);if(i.current===null){var a={hasValue:!1,value:null};i.current=a}else a=i.current;i=g0(function(){function u(h){if(!d){if(d=!0,f=h,h=o(h),r!==void 0&&a.hasValue){var b=a.value;if(r(b,h))return m=b}return m=h}if(b=m,p0(f,h))return b;var g=o(h);return r!==void 0&&r(b,g)?(f=h,b):(f=h,m=g)}var d=!1,f,m,p=t===void 0?null:t;return[function(){return u(n())},p===null?void 0:function(){return u(p())}]},[n,t,o,r]);var l=f0(e,i[0],i[1]);return h0(function(){a.hasValue=!0,a.value=l},[l]),w0(l),l}});var Xp=_i((GT,Jp)=>{"use strict";Jp.exports=Wp()});var sS={};sg(sS,{PANEL_ID:()=>$c,StudioIcon:()=>Qm,StudioNodeView:()=>Ke,StudioPage:()=>Zm,apply:()=>iS,inject:()=>rS,nodeTypes:()=>Xm});module.exports=ag(sS);var R=Ta(require("react"),1);var Ei=Symbol.for("yaml.alias"),Ci=Symbol.for("yaml.document"),It=Symbol.for("yaml.map"),Aa=Symbol.for("yaml.pair"),ht=Symbol.for("yaml.scalar"),rn=Symbol.for("yaml.seq"),st=Symbol.for("yaml.node.type"),At=e=>!!e&&typeof e=="object"&&e[st]===Ei,Ut=e=>!!e&&typeof e=="object"&&e[st]===Ci,Ot=e=>!!e&&typeof e=="object"&&e[st]===It,Ae=e=>!!e&&typeof e=="object"&&e[st]===Aa,Ee=e=>!!e&&typeof e=="object"&&e[st]===ht,Mt=e=>!!e&&typeof e=="object"&&e[st]===rn;function De(e){if(e&&typeof e=="object")switch(e[st]){case It:case rn:return!0}return!1}function Oe(e){if(e&&typeof e=="object")switch(e[st]){case Ei:case It:case ht:case rn:return!0}return!1}var Ti=e=>(Ee(e)||De(e))&&!!e.anchor;var ut=Symbol("break visit"),su=Symbol("skip children"),Kt=Symbol("remove node");function qt(e,n){let t=au(n);Ut(e)?lo(null,e.contents,t,Object.freeze([e]))===Kt&&(e.contents=null):lo(null,e,t,Object.freeze([]))}qt.BREAK=ut;qt.SKIP=su;qt.REMOVE=Kt;function lo(e,n,t,o){let r=lu(e,n,t,o);if(Oe(r)||Ae(r))return cu(e,o,r),lo(e,r,t,o);if(typeof r!="symbol"){if(De(n)){o=Object.freeze(o.concat(n));for(let i=0;i<n.items.length;++i){let a=lo(i,n.items[i],t,o);if(typeof a=="number")i=a-1;else{if(a===ut)return ut;a===Kt&&(n.items.splice(i,1),i-=1)}}}else if(Ae(n)){o=Object.freeze(o.concat(n));let i=lo("key",n.key,t,o);if(i===ut)return ut;i===Kt&&(n.key=null);let a=lo("value",n.value,t,o);if(a===ut)return ut;a===Kt&&(n.value=null)}}return r}async function Ii(e,n){let t=au(n);Ut(e)?await co(null,e.contents,t,Object.freeze([e]))===Kt&&(e.contents=null):await co(null,e,t,Object.freeze([]))}Ii.BREAK=ut;Ii.SKIP=su;Ii.REMOVE=Kt;async function co(e,n,t,o){let r=await lu(e,n,t,o);if(Oe(r)||Ae(r))return cu(e,o,r),co(e,r,t,o);if(typeof r!="symbol"){if(De(n)){o=Object.freeze(o.concat(n));for(let i=0;i<n.items.length;++i){let a=await co(i,n.items[i],t,o);if(typeof a=="number")i=a-1;else{if(a===ut)return ut;a===Kt&&(n.items.splice(i,1),i-=1)}}}else if(Ae(n)){o=Object.freeze(o.concat(n));let i=await co("key",n.key,t,o);if(i===ut)return ut;i===Kt&&(n.key=null);let a=await co("value",n.value,t,o);if(a===ut)return ut;a===Kt&&(n.value=null)}}return r}function au(e){return typeof e=="object"&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function lu(e,n,t,o){if(typeof t=="function")return t(e,n,o);if(Ot(n))return t.Map?.(e,n,o);if(Mt(n))return t.Seq?.(e,n,o);if(Ae(n))return t.Pair?.(e,n,o);if(Ee(n))return t.Scalar?.(e,n,o);if(At(n))return t.Alias?.(e,n,o)}function cu(e,n,t){let o=n[n.length-1];if(De(o))o.items[e]=t;else if(Ae(o))e==="key"?o.key=t:o.value=t;else if(Ut(o))o.contents=t;else{let r=At(o)?"alias":"scalar";throw new Error(`Cannot replace node with ${r} parent`)}}var lg={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},cg=e=>e.replace(/[!,[\]{}]/g,n=>lg[n]),Yt=class e{constructor(n,t){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,n),this.tags=Object.assign({},e.defaultTags,t)}clone(){let n=new e(this.yaml,this.tags);return n.docStart=this.docStart,n}atDocument(){let n=new e(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},e.defaultTags);break}return n}add(n,t){this.atNextDocument&&(this.yaml={explicit:e.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},e.defaultTags),this.atNextDocument=!1);let o=n.trim().split(/[ \t]+/),r=o.shift();switch(r){case"%TAG":{if(o.length!==2&&(t(0,"%TAG directive should contain exactly two parts"),o.length<2))return!1;let[i,a]=o;return this.tags[i]=a,!0}case"%YAML":{if(this.yaml.explicit=!0,o.length!==1)return t(0,"%YAML directive should contain exactly one part"),!1;let[i]=o;if(i==="1.1"||i==="1.2")return this.yaml.version=i,!0;{let a=/^\d+\.\d+$/.test(i);return t(6,`Unsupported YAML version ${i}`,a),!1}}default:return t(0,`Unknown directive ${r}`,!0),!1}}tagName(n,t){if(n==="!")return"!";if(n[0]!=="!")return t(`Not a valid tag: ${n}`),null;if(n[1]==="<"){let a=n.slice(2,-1);return a==="!"||a==="!!"?(t(`Verbatim tags aren't resolved, so ${n} is invalid.`),null):(n[n.length-1]!==">"&&t("Verbatim tags must end with a >"),a)}let[,o,r]=n.match(/^(.*!)([^!]*)$/s);r||t(`The ${n} tag has no suffix`);let i=this.tags[o];if(i)try{return i+decodeURIComponent(r)}catch(a){return t(String(a)),null}return o==="!"?n:(t(`Could not resolve tag: ${n}`),null)}tagString(n){for(let[t,o]of Object.entries(this.tags))if(n.startsWith(o))return t+cg(n.substring(o.length));return n[0]==="!"?n:`!<${n}>`}toString(n){let t=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],o=Object.entries(this.tags),r;if(n&&o.length>0&&Oe(n.contents)){let i={};qt(n.contents,(a,l)=>{Oe(l)&&l.tag&&(i[l.tag]=!0)}),r=Object.keys(i)}else r=[];for(let[i,a]of o)i==="!!"&&a==="tag:yaml.org,2002:"||(!n||r.some(l=>l.startsWith(a)))&&t.push(`%TAG ${i} ${a}`);return t.join(`
`)}};Yt.defaultYaml={explicit:!1,version:"1.2"};Yt.defaultTags={"!!":"tag:yaml.org,2002:"};function Ai(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let t=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw new Error(t)}return!0}function Oa(e){let n=new Set;return qt(e,{Value(t,o){o.anchor&&n.add(o.anchor)}}),n}function Ma(e,n){for(let t=1;;++t){let o=`${e}${t}`;if(!n.has(o))return o}}function uu(e,n){let t=[],o=new Map,r=null;return{onAnchor:i=>{t.push(i),r??(r=Oa(e));let a=Ma(n,r);return r.add(a),a},setAnchors:()=>{for(let i of t){let a=o.get(i);if(typeof a=="object"&&a.anchor&&(Ee(a.node)||De(a.node)))a.node.anchor=a.anchor;else{let l=new Error("Failed to resolve repeated object (this should not happen)");throw l.source=i,l}}},sourceObjects:o}}function yn(e,n,t,o){if(o&&typeof o=="object")if(Array.isArray(o))for(let r=0,i=o.length;r<i;++r){let a=o[r],l=yn(e,o,String(r),a);l===void 0?delete o[r]:l!==a&&(o[r]=l)}else if(o instanceof Map)for(let r of Array.from(o.keys())){let i=o.get(r),a=yn(e,o,r,i);a===void 0?o.delete(r):a!==i&&o.set(r,a)}else if(o instanceof Set)for(let r of Array.from(o)){let i=yn(e,o,r,r);i===void 0?o.delete(r):i!==r&&(o.delete(r),o.add(i))}else for(let[r,i]of Object.entries(o)){let a=yn(e,o,r,i);a===void 0?delete o[r]:a!==i&&(o[r]=a)}return e.call(n,t,o)}function Xe(e,n,t){if(Array.isArray(e))return e.map((o,r)=>Xe(o,String(r),t));if(e&&typeof e.toJSON=="function"){if(!t||!Ti(e))return e.toJSON(n,t);let o={aliasCount:0,count:1,res:void 0};t.anchors.set(e,o),t.onCreate=i=>{o.res=i,delete t.onCreate};let r=e.toJSON(n,t);return t.onCreate&&t.onCreate(r),r}return typeof e=="bigint"&&!t?.keep?Number(e):e}var vn=class{constructor(n){Object.defineProperty(this,st,{value:n})}clone(){let n=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(n.range=this.range.slice()),n}toJS(n,{mapAsMap:t,maxAliasCount:o,onAnchor:r,reviver:i}={}){if(!Ut(n))throw new TypeError("A document argument is required");let a={anchors:new Map,doc:n,keep:!0,mapAsMap:t===!0,mapKeyWarned:!1,maxAliasCount:typeof o=="number"?o:100},l=Xe(this,"",a);if(typeof r=="function")for(let{count:u,res:d}of a.anchors.values())r(d,u);return typeof i=="function"?yn(i,{"":l},"",l):l}};var sn=class extends vn{constructor(n){super(Ei),this.source=n,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(n,t){if(t?.maxAliasCount===0)throw new ReferenceError("Alias resolution is disabled");let o;t?.aliasResolveCache?o=t.aliasResolveCache:(o=[],qt(n,{Node:(i,a)=>{(At(a)||Ti(a))&&o.push(a)}}),t&&(t.aliasResolveCache=o));let r;for(let i of o){if(i===this)break;i.anchor===this.source&&(r=i)}if(r&&t){let{anchors:i,doc:a,maxAliasCount:l}=t,u=i.get(r);if(u||(Xe(r,null,t),u=i.get(r)),u?.res===void 0){let d="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(d)}if(l>=0&&(u.count+=1,u.aliasCount===0&&(u.aliasCount=Oi(a,r,i)),u.count*u.aliasCount>l)){let d="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(d)}}return r}toJSON(n,t){if(!t)return{source:this.source};let o=this.resolve(t.doc,t);if(!o){let r=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(r)}return t.anchors.get(o).res}toString(n,t,o){let r=`*${this.source}`;if(n){if(Ai(this.source),n.options.verifyAliasOrder&&!n.anchors.has(this.source)){let i=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(i)}if(n.implicitKey)return`${r} `}return r}};function Oi(e,n,t){if(At(n)){let o=n.resolve(e),r=t&&o&&t.get(o);return r?r.count*r.aliasCount:0}else if(De(n)){let o=0;for(let r of n.items){let i=Oi(e,r,t);i>o&&(o=i)}return o}else if(Ae(n)){let o=Oi(e,n.key,t),r=Oi(e,n.value,t);return Math.max(o,r)}return 1}var Mi=e=>!e||typeof e!="function"&&typeof e!="object",he=class extends vn{constructor(n){super(ht),this.value=n}toJSON(n,t){return t?.keep?this.value:Xe(this.value,n,t)}toString(){return String(this.value)}};he.BLOCK_FOLDED="BLOCK_FOLDED";he.BLOCK_LITERAL="BLOCK_LITERAL";he.PLAIN="PLAIN";he.QUOTE_DOUBLE="QUOTE_DOUBLE";he.QUOTE_SINGLE="QUOTE_SINGLE";var ug="tag:yaml.org,2002:";function dg(e,n,t){if(n){let o=t.filter(i=>i.tag===n),r=o.find(i=>!i.format)??o[0];if(!r)throw new Error(`Tag ${n} not found`);return r}return t.find(o=>o.identify?.(e)&&!o.format)}function an(e,n,t){if(Ut(e)&&(e=e.contents),Oe(e))return e;if(Ae(e)){let m=t.schema[It].createNode?.(t.schema,null,t);return m.items.push(e),m}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<"u"&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:o,onAnchor:r,onTagObj:i,schema:a,sourceObjects:l}=t,u;if(o&&e&&typeof e=="object"){if(u=l.get(e),u)return u.anchor??(u.anchor=r(e)),new sn(u.anchor);u={anchor:null,node:null},l.set(e,u)}n?.startsWith("!!")&&(n=ug+n.slice(2));let d=dg(e,n,a.tags);if(!d){if(e&&typeof e.toJSON=="function"&&(e=e.toJSON()),!e||typeof e!="object"){let m=new he(e);return u&&(u.node=m),m}d=e instanceof Map?a[It]:Symbol.iterator in Object(e)?a[rn]:a[It]}i&&(i(d),delete t.onTagObj);let f=d?.createNode?d.createNode(t.schema,e,t):typeof d?.nodeClass?.from=="function"?d.nodeClass.from(t.schema,e,t):new he(e);return n?f.tag=n:d.default||(f.tag=d.tag),u&&(u.node=f),f}function ar(e,n,t){let o=t;for(let r=n.length-1;r>=0;--r){let i=n[r];if(typeof i=="number"&&Number.isInteger(i)&&i>=0){let a=[];a[i]=o,o=a}else o=new Map([[i,o]])}return an(o,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:e,sourceObjects:new Map})}var po=e=>e==null||typeof e=="object"&&!!e[Symbol.iterator]().next().done,uo=class extends vn{constructor(n,t){super(n),Object.defineProperty(this,"schema",{value:t,configurable:!0,enumerable:!1,writable:!0})}clone(n){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return n&&(t.schema=n),t.items=t.items.map(o=>Oe(o)||Ae(o)?o.clone(n):o),this.range&&(t.range=this.range.slice()),t}addIn(n,t){if(po(n))this.add(t);else{let[o,...r]=n,i=this.get(o,!0);if(De(i))i.addIn(r,t);else if(i===void 0&&this.schema)this.set(o,ar(this.schema,r,t));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}deleteIn(n){let[t,...o]=n;if(o.length===0)return this.delete(t);let r=this.get(t,!0);if(De(r))return r.deleteIn(o);throw new Error(`Expected YAML collection at ${t}. Remaining path: ${o}`)}getIn(n,t){let[o,...r]=n,i=this.get(o,!0);return r.length===0?!t&&Ee(i)?i.value:i:De(i)?i.getIn(r,t):void 0}hasAllNullValues(n){return this.items.every(t=>{if(!Ae(t))return!1;let o=t.value;return o==null||n&&Ee(o)&&o.value==null&&!o.commentBefore&&!o.comment&&!o.tag})}hasIn(n){let[t,...o]=n;if(o.length===0)return this.has(t);let r=this.get(t,!0);return De(r)?r.hasIn(o):!1}setIn(n,t){let[o,...r]=n;if(r.length===0)this.set(o,t);else{let i=this.get(o,!0);if(De(i))i.setIn(r,t);else if(i===void 0&&this.schema)this.set(o,ar(this.schema,r,t));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}};var du=e=>e.replace(/^(?!$)(?: $)?/gm,"#");function xt(e,n){return/^\n+$/.test(e)?e.substring(1):n?e.replace(/^(?! *$)/gm,n):e}var Gt=(e,n,t)=>e.endsWith(`
`)?xt(t,n):t.includes(`
`)?`
`+xt(t,n):(e.endsWith(" ")?"":" ")+t;var Da="flow",Di="block",lr="quoted";function cr(e,n,t="flow",{indentAtStart:o,lineWidth:r=80,minContentWidth:i=20,onFold:a,onOverflow:l}={}){if(!r||r<0)return e;r<i&&(i=0);let u=Math.max(1+i,1+r-n.length);if(e.length<=u)return e;let d=[],f={},m=r-n.length;typeof o=="number"&&(o>r-Math.max(2,i)?d.push(0):m=r-o);let p,h,b=!1,g=-1,w=-1,y=-1;t===Di&&(g=pu(e,g,n.length),g!==-1&&(m=g+u));for(let v;v=e[g+=1];){if(t===lr&&v==="\\"){switch(w=g,e[g+1]){case"x":g+=3;break;case"u":g+=5;break;case"U":g+=9;break;default:g+=1}y=g}if(v===`
`)t===Di&&(g=pu(e,g,n.length)),m=g+n.length+u,p=void 0;else{if(v===" "&&h&&h!==" "&&h!==`
`&&h!=="	"){let S=e[g+1];S&&S!==" "&&S!==`
`&&S!=="	"&&(p=g)}if(g>=m)if(p)d.push(p),m=p+u,p=void 0;else if(t===lr){for(;h===" "||h==="	";)h=v,v=e[g+=1],b=!0;let S=g>y+1?g-2:w-1;if(f[S])return e;d.push(S),f[S]=!0,m=S+u,p=void 0}else b=!0}h=v}if(b&&l&&l(),d.length===0)return e;a&&a();let C=e.slice(0,d[0]);for(let v=0;v<d.length;++v){let S=d[v],_=d[v+1]||e.length;S===0?C=`
${n}${e.slice(0,_)}`:(t===lr&&f[S]&&(C+=`${e[S]}\\`),C+=`
${n}${e.slice(S+1,_)}`)}return C}function pu(e,n,t){let o=n,r=n+1,i=e[r];for(;i===" "||i==="	";)if(n<r+t)i=e[++n];else{do i=e[++n];while(i&&i!==`
`);o=n,r=n+1,i=e[r]}return o}var Li=(e,n)=>({indentAtStart:n?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),Ri=e=>/^(%|---|\.\.\.)/m.test(e);function pg(e,n,t){if(!n||n<0)return!1;let o=n-t,r=e.length;if(r<=o)return!1;for(let i=0,a=0;i<r;++i)if(e[i]===`
`){if(i-a>o)return!0;if(a=i+1,r-a<=o)return!1}return!0}function ur(e,n){let t=JSON.stringify(e);if(n.options.doubleQuotedAsJSON)return t;let{implicitKey:o}=n,r=n.options.doubleQuotedMinMultiLineLength,i=n.indent||(Ri(e)?"  ":""),a="",l=0;for(let u=0,d=t[u];d;d=t[++u])if(d===" "&&t[u+1]==="\\"&&t[u+2]==="n"&&(a+=t.slice(l,u)+"\\ ",u+=1,l=u,d="\\"),d==="\\")switch(t[u+1]){case"u":{a+=t.slice(l,u);let f=t.substr(u+2,4);switch(f){case"0000":a+="\\0";break;case"0007":a+="\\a";break;case"000b":a+="\\v";break;case"001b":a+="\\e";break;case"0085":a+="\\N";break;case"00a0":a+="\\_";break;case"2028":a+="\\L";break;case"2029":a+="\\P";break;default:f.substr(0,2)==="00"?a+="\\x"+f.substr(2):a+=t.substr(u,6)}u+=5,l=u+1}break;case"n":if(o||t[u+2]==='"'||t.length<r)u+=1;else{for(a+=t.slice(l,u)+`

`;t[u+2]==="\\"&&t[u+3]==="n"&&t[u+4]!=='"';)a+=`
`,u+=2;a+=i,t[u+2]===" "&&(a+="\\"),u+=1,l=u+1}break;default:u+=1}return a=l?a+t.slice(l):t,o?a:cr(a,i,lr,Li(n,!1))}function Pa(e,n){if(n.options.singleQuote===!1||n.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return ur(e,n);let t=n.indent||(Ri(e)?"  ":""),o="'"+e.replace(/'/g,"''").replace(/\n+/g,`$&
${t}`)+"'";return n.implicitKey?o:cr(o,t,Da,Li(n,!1))}function fo(e,n){let{singleQuote:t}=n.options,o;if(t===!1)o=ur;else{let r=e.includes('"'),i=e.includes("'");r&&!i?o=Pa:i&&!r?o=ur:o=t?Pa:ur}return o(e,n)}var La;try{La=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{La=/\n+(?!\n|$)/g}function Pi({comment:e,type:n,value:t},o,r,i){let{blockQuote:a,commentString:l,lineWidth:u}=o.options;if(!a||/\n[\t ]+$/.test(t))return fo(t,o);let d=o.indent||(o.forceBlockIndent||Ri(t)?"  ":""),f=a==="literal"?!0:a==="folded"||n===he.BLOCK_FOLDED?!1:n===he.BLOCK_LITERAL?!0:!pg(t,u,d.length);if(!t)return f?`|
`:`>
`;let m,p;for(p=t.length;p>0;--p){let _=t[p-1];if(_!==`
`&&_!=="	"&&_!==" ")break}let h=t.substring(p),b=h.indexOf(`
`);b===-1?m="-":t===h||b!==h.length-1?(m="+",i&&i()):m="",h&&(t=t.slice(0,-h.length),h[h.length-1]===`
`&&(h=h.slice(0,-1)),h=h.replace(La,`$&${d}`));let g=!1,w,y=-1;for(w=0;w<t.length;++w){let _=t[w];if(_===" ")g=!0;else if(_===`
`)y=w;else break}let C=t.substring(0,y<w?y+1:w);C&&(t=t.substring(C.length),C=C.replace(/\n+/g,`$&${d}`));let S=(g?d?"2":"1":"")+m;if(e&&(S+=" "+l(e.replace(/ ?[\r\n]+/g," ")),r&&r()),!f){let _=t.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${d}`),I=!1,D=Li(o,!0);a!=="folded"&&n!==he.BLOCK_FOLDED&&(D.onOverflow=()=>{I=!0});let O=cr(`${C}${_}${h}`,d,Di,D);if(!I)return`>${S}
${d}${O}`}return t=t.replace(/\n+/g,`$&${d}`),`|${S}
${d}${C}${t}${h}`}function fg(e,n,t,o){let{type:r,value:i}=e,{actualString:a,implicitKey:l,indent:u,indentStep:d,inFlow:f}=n;if(l&&i.includes(`
`)||f&&/[[\]{},]/.test(i))return fo(i,n);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(i))return l||f||!i.includes(`
`)?fo(i,n):Pi(e,n,t,o);if(!l&&!f&&r!==he.PLAIN&&i.includes(`
`))return Pi(e,n,t,o);if(Ri(i)){if(u==="")return n.forceBlockIndent=!0,Pi(e,n,t,o);if(l&&u===d)return fo(i,n)}let m=i.replace(/\n+/g,`$&
${u}`);if(a){let p=g=>g.default&&g.tag!=="tag:yaml.org,2002:str"&&g.test?.test(m),{compat:h,tags:b}=n.doc.schema;if(b.some(p)||h?.some(p))return fo(i,n)}return l?m:cr(m,u,Da,Li(n,!1))}function Hn(e,n,t,o){let{implicitKey:r,inFlow:i}=n,a=typeof e.value=="string"?e:Object.assign({},e,{value:String(e.value)}),{type:l}=e;l!==he.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(a.value)&&(l=he.QUOTE_DOUBLE);let u=f=>{switch(f){case he.BLOCK_FOLDED:case he.BLOCK_LITERAL:return r||i?fo(a.value,n):Pi(a,n,t,o);case he.QUOTE_DOUBLE:return ur(a.value,n);case he.QUOTE_SINGLE:return Pa(a.value,n);case he.PLAIN:return fg(a,n,t,o);default:return null}},d=u(l);if(d===null){let{defaultKeyType:f,defaultStringType:m}=n.options,p=r&&f||m;if(d=u(p),d===null)throw new Error(`Unsupported default string type ${p}`)}return d}function $i(e,n){let t=Object.assign({blockQuote:!0,commentString:du,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},e.schema.toStringOptions,n),o;switch(t.collectionStyle){case"block":o=!1;break;case"flow":o=!0;break;default:o=null}return{anchors:new Set,doc:e,flowCollectionPadding:t.flowCollectionPadding?" ":"",indent:"",indentStep:typeof t.indent=="number"?" ".repeat(t.indent):"  ",inFlow:o,options:t}}function mg(e,n){if(n.tag){let r=e.filter(i=>i.tag===n.tag);if(r.length>0)return r.find(i=>i.format===n.format)??r[0]}let t,o;if(Ee(n)){o=n.value;let r=e.filter(i=>i.identify?.(o));if(r.length>1){let i=r.filter(a=>a.test);i.length>0&&(r=i)}t=r.find(i=>i.format===n.format)??r.find(i=>!i.format)}else o=n,t=e.find(r=>r.nodeClass&&o instanceof r.nodeClass);if(!t){let r=o?.constructor?.name??(o===null?"null":typeof o);throw new Error(`Tag not resolved for ${r} value`)}return t}function hg(e,n,{anchors:t,doc:o}){if(!o.directives)return"";let r=[],i=(Ee(e)||De(e))&&e.anchor;i&&Ai(i)&&(t.add(i),r.push(`&${i}`));let a=e.tag??(n.default?null:n.tag);return a&&r.push(o.directives.tagString(a)),r.join(" ")}function ln(e,n,t,o){if(Ae(e))return e.toString(n,t,o);if(At(e)){if(n.doc.directives)return e.toString(n);if(n.resolvedAliases?.has(e))throw new TypeError("Cannot stringify circular structure without alias nodes");n.resolvedAliases?n.resolvedAliases.add(e):n.resolvedAliases=new Set([e]),e=e.resolve(n.doc)}let r,i=Oe(e)?e:n.doc.createNode(e,{onTagObj:u=>r=u});r??(r=mg(n.doc.schema.tags,i));let a=hg(i,r,n);a.length>0&&(n.indentAtStart=(n.indentAtStart??0)+a.length+1);let l=typeof r.stringify=="function"?r.stringify(i,n,t,o):Ee(i)?Hn(i,n,t,o):i.toString(n,t,o);return a?Ee(i)||l[0]==="{"||l[0]==="["?`${a} ${l}`:`${a}
${n.indent}${l}`:l}function fu({key:e,value:n},t,o,r){let{allNullValues:i,doc:a,indent:l,indentStep:u,options:{commentString:d,indentSeq:f,simpleKeys:m}}=t,p=Oe(e)&&e.comment||null;if(m){if(p)throw new Error("With simple keys, key nodes cannot have comments");if(De(e)||!Oe(e)&&typeof e=="object"){let D="With simple keys, collection cannot be used as a key value";throw new Error(D)}}let h=!m&&(!e||p&&n==null&&!t.inFlow||De(e)||(Ee(e)?e.type===he.BLOCK_FOLDED||e.type===he.BLOCK_LITERAL:typeof e=="object"));t=Object.assign({},t,{allNullValues:!1,implicitKey:!h&&(m||!i),indent:l+u});let b=!1,g=!1,w=ln(e,t,()=>b=!0,()=>g=!0);if(!h&&!t.inFlow&&w.length>1024){if(m)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");h=!0}if(t.inFlow){if(i||n==null)return b&&o&&o(),w===""?"?":h?`? ${w}`:w}else if(i&&!m||n==null&&h)return w=`? ${w}`,p&&!b?w+=Gt(w,t.indent,d(p)):g&&r&&r(),w;b&&(p=null),h?(p&&(w+=Gt(w,t.indent,d(p))),w=`? ${w}
${l}:`):(w=`${w}:`,p&&(w+=Gt(w,t.indent,d(p))));let y,C,v;Oe(n)?(y=!!n.spaceBefore,C=n.commentBefore,v=n.comment):(y=!1,C=null,v=null,n&&typeof n=="object"&&(n=a.createNode(n))),t.implicitKey=!1,!h&&!p&&Ee(n)&&(t.indentAtStart=w.length+1),g=!1,!f&&u.length>=2&&!t.inFlow&&!h&&Mt(n)&&!n.flow&&!n.tag&&!n.anchor&&(t.indent=t.indent.substring(2));let S=!1,_=ln(n,t,()=>S=!0,()=>g=!0),I=" ";if(p||y||C){if(I=y?`
`:"",C){let D=d(C);I+=`
${xt(D,t.indent)}`}_===""&&!t.inFlow?I===`
`&&v&&(I=`

`):I+=`
${t.indent}`}else if(!h&&De(n)){let D=_[0],O=_.indexOf(`
`),V=O!==-1,ne=t.inFlow??n.flow??n.items.length===0;if(V||!ne){let K=!1;if(V&&(D==="&"||D==="!")){let ee=_.indexOf(" ");D==="&"&&ee!==-1&&ee<O&&_[ee+1]==="!"&&(ee=_.indexOf(" ",ee+1)),(ee===-1||O<ee)&&(K=!0)}K||(I=`
${t.indent}`)}}else(_===""||_[0]===`
`)&&(I="");return w+=I+_,t.inFlow?S&&o&&o():v&&!S?w+=Gt(w,t.indent,d(v)):g&&r&&r(),w}function Hi(e,n){(e==="debug"||e==="warn")&&console.warn(n)}var Vi="<<",Dt={identify:e=>e===Vi||typeof e=="symbol"&&e.description===Vi,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new he(Symbol(Vi)),{addToJSMap:$a}),stringify:()=>Vi},mu=(e,n)=>(Dt.identify(n)||Ee(n)&&(!n.type||n.type===he.PLAIN)&&Dt.identify(n.value))&&e?.doc.schema.tags.some(t=>t.tag===Dt.tag&&t.default);function $a(e,n,t){let o=hu(e,t);if(Mt(o))for(let r of o.items)Ra(e,n,r);else if(Array.isArray(o))for(let r of o)Ra(e,n,r);else Ra(e,n,o)}function Ra(e,n,t){let o=hu(e,t);if(!Ot(o))throw new Error("Merge sources must be maps or map aliases");let r=o.toJSON(null,e,Map);for(let[i,a]of r)n instanceof Map?n.has(i)||n.set(i,a):n instanceof Set?n.add(i):Object.prototype.hasOwnProperty.call(n,i)||Object.defineProperty(n,i,{value:a,writable:!0,enumerable:!0,configurable:!0});return n}function hu(e,n){return e&&At(n)?n.resolve(e.doc,e):n}function Fi(e,n,{key:t,value:o}){if(Oe(t)&&t.addToJSMap)t.addToJSMap(e,n,o);else if(mu(e,t))$a(e,n,o);else{let r=Xe(t,"",e);if(n instanceof Map)n.set(r,Xe(o,r,e));else if(n instanceof Set)n.add(r);else{let i=gg(t,r,e),a=Xe(o,i,e);i in n?Object.defineProperty(n,i,{value:a,writable:!0,enumerable:!0,configurable:!0}):n[i]=a}}return n}function gg(e,n,t){if(n===null)return"";if(typeof n!="object")return String(n);if(Oe(e)&&t?.doc){let o=$i(t.doc,{});o.anchors=new Set;for(let i of t.anchors.keys())o.anchors.add(i.anchor);o.inFlow=!0,o.inStringifyKey=!0;let r=e.toString(o);if(!t.mapKeyWarned){let i=JSON.stringify(r);i.length>40&&(i=i.substring(0,36)+'..."'),Hi(t.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${i}. Set mapAsMap: true to use object keys.`),t.mapKeyWarned=!0}return r}return JSON.stringify(n)}function mo(e,n,t){let o=an(e,void 0,t),r=an(n,void 0,t);return new je(o,r)}var je=class e{constructor(n,t=null){Object.defineProperty(this,st,{value:Aa}),this.key=n,this.value=t}clone(n){let{key:t,value:o}=this;return Oe(t)&&(t=t.clone(n)),Oe(o)&&(o=o.clone(n)),new e(t,o)}toJSON(n,t){let o=t?.mapAsMap?new Map:{};return Fi(t,o,this)}toString(n,t,o){return n?.doc?fu(this,n,t,o):JSON.stringify(this)}};function Bi(e,n,t){return(n.inFlow??e.flow?bg:wg)(e,n,t)}function wg({comment:e,items:n},t,{blockItemPrefix:o,flowChars:r,itemIndent:i,onChompKeep:a,onComment:l}){let{indent:u,options:{commentString:d}}=t,f=Object.assign({},t,{indent:i,type:null}),m=!1,p=[];for(let b=0;b<n.length;++b){let g=n[b],w=null;if(Oe(g))!m&&g.spaceBefore&&p.push(""),zi(t,p,g.commentBefore,m),g.comment&&(w=g.comment);else if(Ae(g)){let C=Oe(g.key)?g.key:null;C&&(!m&&C.spaceBefore&&p.push(""),zi(t,p,C.commentBefore,m))}m=!1;let y=ln(g,f,()=>w=null,()=>m=!0);w&&(y+=Gt(y,i,d(w))),m&&w&&(m=!1),p.push(o+y)}let h;if(p.length===0)h=r.start+r.end;else{h=p[0];for(let b=1;b<p.length;++b){let g=p[b];h+=g?`
${u}${g}`:`
`}}return e?(h+=`
`+xt(d(e),u),l&&l()):m&&a&&a(),h}function bg({items:e},n,{flowChars:t,itemIndent:o}){let{indent:r,indentStep:i,flowCollectionPadding:a,options:{commentString:l}}=n;o+=i;let u=Object.assign({},n,{indent:o,inFlow:!0,type:null}),d=!1,f=0,m=[];for(let b=0;b<e.length;++b){let g=e[b],w=null;if(Oe(g))g.spaceBefore&&m.push(""),zi(n,m,g.commentBefore,!1),g.comment&&(w=g.comment);else if(Ae(g)){let C=Oe(g.key)?g.key:null;C&&(C.spaceBefore&&m.push(""),zi(n,m,C.commentBefore,!1),C.comment&&(d=!0));let v=Oe(g.value)?g.value:null;v?(v.comment&&(w=v.comment),v.commentBefore&&(d=!0)):g.value==null&&C?.comment&&(w=C.comment)}w&&(d=!0);let y=ln(g,u,()=>w=null);d||(d=m.length>f||y.includes(`
`)),b<e.length-1?y+=",":n.options.trailingComma&&(n.options.lineWidth>0&&(d||(d=m.reduce((C,v)=>C+v.length+2,2)+(y.length+2)>n.options.lineWidth)),d&&(y+=",")),w&&(y+=Gt(y,o,l(w))),m.push(y),f=m.length}let{start:p,end:h}=t;if(m.length===0)return p+h;if(!d){let b=m.reduce((g,w)=>g+w.length+2,2);d=n.options.lineWidth>0&&b>n.options.lineWidth}if(d){let b=p;for(let g of m)b+=g?`
${i}${r}${g}`:`
`;return`${b}
${r}${h}`}else return`${p}${a}${m.join(" ")}${a}${h}`}function zi({indent:e,options:{commentString:n}},t,o,r){if(o&&r&&(o=o.replace(/^\n+/,"")),o){let i=xt(n(o),e);t.push(i.trimStart())}}function xn(e,n){let t=Ee(n)?n.value:n;for(let o of e)if(Ae(o)&&(o.key===n||o.key===t||Ee(o.key)&&o.key.value===t))return o}var Ye=class extends uo{static get tagName(){return"tag:yaml.org,2002:map"}constructor(n){super(It,n),this.items=[]}static from(n,t,o){let{keepUndefined:r,replacer:i}=o,a=new this(n),l=(u,d)=>{if(typeof i=="function")d=i.call(t,u,d);else if(Array.isArray(i)&&!i.includes(u))return;(d!==void 0||r)&&a.items.push(mo(u,d,o))};if(t instanceof Map)for(let[u,d]of t)l(u,d);else if(t&&typeof t=="object")for(let u of Object.keys(t))l(u,t[u]);return typeof n.sortMapEntries=="function"&&a.items.sort(n.sortMapEntries),a}add(n,t){let o;Ae(n)?o=n:!n||typeof n!="object"||!("key"in n)?o=new je(n,n?.value):o=new je(n.key,n.value);let r=xn(this.items,o.key),i=this.schema?.sortMapEntries;if(r){if(!t)throw new Error(`Key ${o.key} already set`);Ee(r.value)&&Mi(o.value)?r.value.value=o.value:r.value=o.value}else if(i){let a=this.items.findIndex(l=>i(o,l)<0);a===-1?this.items.push(o):this.items.splice(a,0,o)}else this.items.push(o)}delete(n){let t=xn(this.items,n);return t?this.items.splice(this.items.indexOf(t),1).length>0:!1}get(n,t){let r=xn(this.items,n)?.value;return(!t&&Ee(r)?r.value:r)??void 0}has(n){return!!xn(this.items,n)}set(n,t){this.add(new je(n,t),!0)}toJSON(n,t,o){let r=o?new o:t?.mapAsMap?new Map:{};t?.onCreate&&t.onCreate(r);for(let i of this.items)Fi(t,r,i);return r}toString(n,t,o){if(!n)return JSON.stringify(this);for(let r of this.items)if(!Ae(r))throw new Error(`Map items must all be pairs; found ${JSON.stringify(r)} instead`);return!n.allNullValues&&this.hasAllNullValues(!1)&&(n=Object.assign({},n,{allNullValues:!0})),Bi(this,n,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:n.indent||"",onChompKeep:o,onComment:t})}};var Pt={collection:"map",default:!0,nodeClass:Ye,tag:"tag:yaml.org,2002:map",resolve(e,n){return Ot(e)||n("Expected a mapping for this tag"),e},createNode:(e,n,t)=>Ye.from(e,n,t)};var nt=class extends uo{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(n){super(rn,n),this.items=[]}add(n){this.items.push(n)}delete(n){let t=ji(n);return typeof t!="number"?!1:this.items.splice(t,1).length>0}get(n,t){let o=ji(n);if(typeof o!="number")return;let r=this.items[o];return!t&&Ee(r)?r.value:r}has(n){let t=ji(n);return typeof t=="number"&&t<this.items.length}set(n,t){let o=ji(n);if(typeof o!="number")throw new Error(`Expected a valid index, not ${n}.`);let r=this.items[o];Ee(r)&&Mi(t)?r.value=t:this.items[o]=t}toJSON(n,t){let o=[];t?.onCreate&&t.onCreate(o);let r=0;for(let i of this.items)o.push(Xe(i,String(r++),t));return o}toString(n,t,o){return n?Bi(this,n,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(n.indent||"")+"  ",onChompKeep:o,onComment:t}):JSON.stringify(this)}static from(n,t,o){let{replacer:r}=o,i=new this(n);if(t&&Symbol.iterator in Object(t)){let a=0;for(let l of t){if(typeof r=="function"){let u=t instanceof Set?l:String(a++);l=r.call(t,u,l)}i.items.push(an(l,void 0,o))}}return i}};function ji(e){let n=Ee(e)?e.value:e;return n&&typeof n=="string"&&(n=Number(n)),typeof n=="number"&&Number.isInteger(n)&&n>=0?n:null}var Lt={collection:"seq",default:!0,nodeClass:nt,tag:"tag:yaml.org,2002:seq",resolve(e,n){return Mt(e)||n("Expected a sequence for this tag"),e},createNode:(e,n,t)=>nt.from(e,n,t)};var kn={identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify(e,n,t,o){return n=Object.assign({actualString:!0},n),Hn(e,n,t,o)}};var Vn={identify:e=>e==null,createNode:()=>new he(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new he(null),stringify:({source:e},n)=>typeof e=="string"&&Vn.test.test(e)?e:n.options.nullStr};var dr={identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new he(e[0]==="t"||e[0]==="T"),stringify({source:e,value:n},t){if(e&&dr.test.test(e)){let o=e[0]==="t"||e[0]==="T";if(n===o)return e}return n?t.options.trueStr:t.options.falseStr}};function ot({format:e,minFractionDigits:n,tag:t,value:o}){if(typeof o=="bigint")return String(o);let r=typeof o=="number"?o:Number(o);if(!isFinite(r))return isNaN(r)?".nan":r<0?"-.inf":".inf";let i=Object.is(o,-0)?"-0":JSON.stringify(o);if(!e&&n&&(!t||t==="tag:yaml.org,2002:float")&&/^-?\d/.test(i)&&!i.includes("e")){let a=i.indexOf(".");a<0&&(a=i.length,i+=".");let l=n-(i.length-a-1);for(;l-- >0;)i+="0"}return i}var Ui={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:ot},Ki={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let n=Number(e.value);return isFinite(n)?n.toExponential():ot(e)}},qi={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let n=new he(parseFloat(e)),t=e.indexOf(".");return t!==-1&&e[e.length-1]==="0"&&(n.minFractionDigits=e.length-t-1),n},stringify:ot};var Yi=e=>typeof e=="bigint"||Number.isInteger(e),Ha=(e,n,t,{intAsBigInt:o})=>o?BigInt(e):parseInt(e.substring(n),t);function gu(e,n,t){let{value:o}=e;return Yi(o)&&o>=0?t+o.toString(n):ot(e)}var Gi={identify:e=>Yi(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(e,n,t)=>Ha(e,2,8,t),stringify:e=>gu(e,8,"0o")},Wi={identify:Yi,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(e,n,t)=>Ha(e,0,10,t),stringify:ot},Ji={identify:e=>Yi(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(e,n,t)=>Ha(e,2,16,t),stringify:e=>gu(e,16,"0x")};var wu=[Pt,Lt,kn,Vn,dr,Gi,Wi,Ji,Ui,Ki,qi];function bu(e){return typeof e=="bigint"||Number.isInteger(e)}var Xi=({value:e})=>JSON.stringify(e),yg=[{identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify:Xi},{identify:e=>e==null,createNode:()=>new he(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:Xi},{identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:e=>e==="true",stringify:Xi},{identify:bu,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,n,{intAsBigInt:t})=>t?BigInt(e):parseInt(e,10),stringify:({value:e})=>bu(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:Xi}],vg={default:!0,tag:"",test:/^/,resolve(e,n){return n(`Unresolved plain scalar ${JSON.stringify(e)}`),e}},yu=[Pt,Lt].concat(yg,vg);var pr={identify:e=>e instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(e,n){if(typeof atob=="function"){let t=atob(e.replace(/[\n\r]/g,"")),o=new Uint8Array(t.length);for(let r=0;r<t.length;++r)o[r]=t.charCodeAt(r);return o}else return n("This environment does not support reading binary tags; either Buffer or atob is required"),e},stringify({comment:e,type:n,value:t},o,r,i){if(!t)return"";let a=t,l;if(typeof btoa=="function"){let u="";for(let d=0;d<a.length;++d)u+=String.fromCharCode(a[d]);l=btoa(u)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(n??(n=he.BLOCK_LITERAL),n!==he.QUOTE_DOUBLE){let u=Math.max(o.options.lineWidth-o.indent.length,o.options.minContentWidth),d=Math.ceil(l.length/u),f=new Array(d);for(let m=0,p=0;m<d;++m,p+=u)f[m]=l.substr(p,u);l=f.join(n===he.BLOCK_LITERAL?`
`:" ")}return Hn({comment:e,type:n,value:l},o,r,i)}};function Va(e,n){if(Mt(e))for(let t=0;t<e.items.length;++t){let o=e.items[t];if(!Ae(o)){if(Ot(o)){o.items.length>1&&n("Each pair must have its own sequence indicator");let r=o.items[0]||new je(new he(null));if(o.commentBefore&&(r.key.commentBefore=r.key.commentBefore?`${o.commentBefore}
${r.key.commentBefore}`:o.commentBefore),o.comment){let i=r.value??r.key;i.comment=i.comment?`${o.comment}
${i.comment}`:o.comment}o=r}e.items[t]=Ae(o)?o:new je(o)}}else n("Expected a sequence for this tag");return e}function Fa(e,n,t){let{replacer:o}=t,r=new nt(e);r.tag="tag:yaml.org,2002:pairs";let i=0;if(n&&Symbol.iterator in Object(n))for(let a of n){typeof o=="function"&&(a=o.call(n,String(i++),a));let l,u;if(Array.isArray(a))if(a.length===2)l=a[0],u=a[1];else throw new TypeError(`Expected [key, value] tuple: ${a}`);else if(a&&a instanceof Object){let d=Object.keys(a);if(d.length===1)l=d[0],u=a[l];else throw new TypeError(`Expected tuple with one key, not ${d.length} keys`)}else l=a;r.items.push(mo(l,u,t))}return r}var fr={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:Va,createNode:Fa};var ho=class e extends nt{constructor(){super(),this.add=Ye.prototype.add.bind(this),this.delete=Ye.prototype.delete.bind(this),this.get=Ye.prototype.get.bind(this),this.has=Ye.prototype.has.bind(this),this.set=Ye.prototype.set.bind(this),this.tag=e.tag}toJSON(n,t){if(!t)return super.toJSON(n);let o=new Map;t?.onCreate&&t.onCreate(o);for(let r of this.items){let i,a;if(Ae(r)?(i=Xe(r.key,"",t),a=Xe(r.value,i,t)):i=Xe(r,"",t),o.has(i))throw new Error("Ordered maps must not include duplicate keys");o.set(i,a)}return o}static from(n,t,o){let r=Fa(n,t,o),i=new this;return i.items=r.items,i}};ho.tag="tag:yaml.org,2002:omap";var mr={collection:"seq",identify:e=>e instanceof Map,nodeClass:ho,default:!1,tag:"tag:yaml.org,2002:omap",resolve(e,n){let t=Va(e,n),o=[];for(let{key:r}of t.items)Ee(r)&&(o.includes(r.value)?n(`Ordered maps must not include duplicate keys: ${r.value}`):o.push(r.value));return Object.assign(new ho,t)},createNode:(e,n,t)=>ho.from(e,n,t)};function vu({value:e,source:n},t){return n&&(e?za:Ba).test.test(n)?n:e?t.options.trueStr:t.options.falseStr}var za={identify:e=>e===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new he(!0),stringify:vu},Ba={identify:e=>e===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new he(!1),stringify:vu};var xu={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:ot},ku={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,"")),stringify(e){let n=Number(e.value);return isFinite(n)?n.toExponential():ot(e)}},Su={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let n=new he(parseFloat(e.replace(/_/g,""))),t=e.indexOf(".");if(t!==-1){let o=e.substring(t+1).replace(/_/g,"");o[o.length-1]==="0"&&(n.minFractionDigits=o.length)}return n},stringify:ot};var hr=e=>typeof e=="bigint"||Number.isInteger(e);function Zi(e,n,t,{intAsBigInt:o}){let r=e[0];if((r==="-"||r==="+")&&(n+=1),e=e.substring(n).replace(/_/g,""),o){switch(t){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`;break}let a=BigInt(e);return r==="-"?BigInt(-1)*a:a}let i=parseInt(e,t);return r==="-"?-1*i:i}function ja(e,n,t){let{value:o}=e;if(hr(o)){let r=o.toString(n);return o<0?"-"+t+r.substr(1):t+r}return ot(e)}var Nu={identify:hr,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(e,n,t)=>Zi(e,2,2,t),stringify:e=>ja(e,2,"0b")},_u={identify:hr,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(e,n,t)=>Zi(e,1,8,t),stringify:e=>ja(e,8,"0")},Eu={identify:hr,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,n,t)=>Zi(e,0,10,t),stringify:ot},Cu={identify:hr,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,n,t)=>Zi(e,2,16,t),stringify:e=>ja(e,16,"0x")};var go=class e extends Ye{constructor(n){super(n),this.tag=e.tag}add(n){let t;Ae(n)?t=n:n&&typeof n=="object"&&"key"in n&&"value"in n&&n.value===null?t=new je(n.key,null):t=new je(n,null),xn(this.items,t.key)||this.items.push(t)}get(n,t){let o=xn(this.items,n);return!t&&Ae(o)?Ee(o.key)?o.key.value:o.key:o}set(n,t){if(typeof t!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);let o=xn(this.items,n);o&&!t?this.items.splice(this.items.indexOf(o),1):!o&&t&&this.items.push(new je(n))}toJSON(n,t){return super.toJSON(n,t,Set)}toString(n,t,o){if(!n)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},n,{allNullValues:!0}),t,o);throw new Error("Set items must all have null values")}static from(n,t,o){let{replacer:r}=o,i=new this(n);if(t&&Symbol.iterator in Object(t))for(let a of t)typeof r=="function"&&(a=r.call(t,a,a)),i.items.push(mo(a,null,o));return i}};go.tag="tag:yaml.org,2002:set";var gr={collection:"map",identify:e=>e instanceof Set,nodeClass:go,default:!1,tag:"tag:yaml.org,2002:set",createNode:(e,n,t)=>go.from(e,n,t),resolve(e,n){if(Ot(e)){if(e.hasAllNullValues(!0))return Object.assign(new go,e);n("Set items must all have null values")}else n("Expected a mapping for this tag");return e}};function Ua(e,n){let t=e[0],o=t==="-"||t==="+"?e.substring(1):e,r=a=>n?BigInt(a):Number(a),i=o.replace(/_/g,"").split(":").reduce((a,l)=>a*r(60)+r(l),r(0));return t==="-"?r(-1)*i:i}function Tu(e){let{value:n}=e,t=a=>a;if(typeof n=="bigint")t=a=>BigInt(a);else if(isNaN(n)||!isFinite(n))return ot(e);let o="";n<0&&(o="-",n*=t(-1));let r=t(60),i=[n%r];return n<60?i.unshift(0):(n=(n-i[0])/r,i.unshift(n%r),n>=60&&(n=(n-i[0])/r,i.unshift(n))),o+i.map(a=>String(a).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}var Qi={identify:e=>typeof e=="bigint"||Number.isInteger(e),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,n,{intAsBigInt:t})=>Ua(e,t),stringify:Tu},es={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>Ua(e,!1),stringify:Tu},wo={identify:e=>e instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(e){let n=e.match(wo.test);if(!n)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");let[,t,o,r,i,a,l]=n.map(Number),u=n[7]?Number((n[7]+"00").substr(1,3)):0,d=Date.UTC(t,o-1,r,i||0,a||0,l||0,u),f=n[8];if(f&&f!=="Z"){let m=Ua(f,!1);Math.abs(m)<30&&(m*=60),d-=6e4*m}return new Date(d)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,"")??""};var Ka=[Pt,Lt,kn,Vn,za,Ba,Nu,_u,Eu,Cu,xu,ku,Su,pr,Dt,mr,fr,gr,Qi,es,wo];var Iu=new Map([["core",wu],["failsafe",[Pt,Lt,kn]],["json",yu],["yaml11",Ka],["yaml-1.1",Ka]]),Au={binary:pr,bool:dr,float:qi,floatExp:Ki,floatNaN:Ui,floatTime:es,int:Wi,intHex:Ji,intOct:Gi,intTime:Qi,map:Pt,merge:Dt,null:Vn,omap:mr,pairs:fr,seq:Lt,set:gr,timestamp:wo},Ou={"tag:yaml.org,2002:binary":pr,"tag:yaml.org,2002:merge":Dt,"tag:yaml.org,2002:omap":mr,"tag:yaml.org,2002:pairs":fr,"tag:yaml.org,2002:set":gr,"tag:yaml.org,2002:timestamp":wo};function ts(e,n,t){let o=Iu.get(n);if(o&&!e)return t&&!o.includes(Dt)?o.concat(Dt):o.slice();let r=o;if(!r)if(Array.isArray(e))r=[];else{let i=Array.from(Iu.keys()).filter(a=>a!=="yaml11").map(a=>JSON.stringify(a)).join(", ");throw new Error(`Unknown schema "${n}"; use one of ${i} or define customTags array`)}if(Array.isArray(e))for(let i of e)r=r.concat(i);else typeof e=="function"&&(r=e(r.slice()));return t&&(r=r.concat(Dt)),r.reduce((i,a)=>{let l=typeof a=="string"?Au[a]:a;if(!l){let u=JSON.stringify(a),d=Object.keys(Au).map(f=>JSON.stringify(f)).join(", ");throw new Error(`Unknown custom tag ${u}; use one of ${d}`)}return i.includes(l)||i.push(l),i},[])}var xg=(e,n)=>e.key<n.key?-1:e.key>n.key?1:0,wr=class e{constructor({compat:n,customTags:t,merge:o,resolveKnownTags:r,schema:i,sortMapEntries:a,toStringDefaults:l}){this.compat=Array.isArray(n)?ts(n,"compat"):n?ts(null,n):null,this.name=typeof i=="string"&&i||"core",this.knownTags=r?Ou:{},this.tags=ts(t,this.name,o),this.toStringOptions=l??null,Object.defineProperty(this,It,{value:Pt}),Object.defineProperty(this,ht,{value:kn}),Object.defineProperty(this,rn,{value:Lt}),this.sortMapEntries=typeof a=="function"?a:a===!0?xg:null}clone(){let n=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return n.tags=this.tags.slice(),n}};function Mu(e,n){let t=[],o=n.directives===!0;if(n.directives!==!1&&e.directives){let u=e.directives.toString(e);u?(t.push(u),o=!0):e.directives.docStart&&(o=!0)}o&&t.push("---");let r=$i(e,n),{commentString:i}=r.options;if(e.commentBefore){t.length!==1&&t.unshift("");let u=i(e.commentBefore);t.unshift(xt(u,""))}let a=!1,l=null;if(e.contents){if(Oe(e.contents)){if(e.contents.spaceBefore&&o&&t.push(""),e.contents.commentBefore){let f=i(e.contents.commentBefore);t.push(xt(f,""))}r.forceBlockIndent=!!e.comment,l=e.contents.comment}let u=l?void 0:()=>a=!0,d=ln(e.contents,r,()=>l=null,u);l&&(d+=Gt(d,"",i(l))),(d[0]==="|"||d[0]===">")&&t[t.length-1]==="---"?t[t.length-1]=`--- ${d}`:t.push(d)}else t.push(ln(e.contents,r));if(e.directives?.docEnd)if(e.comment){let u=i(e.comment);u.includes(`
`)?(t.push("..."),t.push(xt(u,""))):t.push(`... ${u}`)}else t.push("...");else{let u=e.comment;u&&a&&(u=u.replace(/^\n+/,"")),u&&((!a||l)&&t[t.length-1]!==""&&t.push(""),t.push(xt(i(u),"")))}return t.join(`
`)+`
`}var Sn=class e{constructor(n,t,o){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,st,{value:Ci});let r=null;typeof t=="function"||Array.isArray(t)?r=t:o===void 0&&t&&(o=t,t=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},o);this.options=i;let{version:a}=i;o?._directives?(this.directives=o._directives.atDocument(),this.directives.yaml.explicit&&(a=this.directives.yaml.version)):this.directives=new Yt({version:a}),this.setSchema(a,o),this.contents=n===void 0?null:this.createNode(n,r,o)}clone(){let n=Object.create(e.prototype,{[st]:{value:Ci}});return n.commentBefore=this.commentBefore,n.comment=this.comment,n.errors=this.errors.slice(),n.warnings=this.warnings.slice(),n.options=Object.assign({},this.options),this.directives&&(n.directives=this.directives.clone()),n.schema=this.schema.clone(),n.contents=Oe(this.contents)?this.contents.clone(n.schema):this.contents,this.range&&(n.range=this.range.slice()),n}add(n){bo(this.contents)&&this.contents.add(n)}addIn(n,t){bo(this.contents)&&this.contents.addIn(n,t)}createAlias(n,t){if(!n.anchor){let o=Oa(this);n.anchor=!t||o.has(t)?Ma(t||"a",o):t}return new sn(n.anchor)}createNode(n,t,o){let r;if(typeof t=="function")n=t.call({"":n},"",n),r=t;else if(Array.isArray(t)){let w=C=>typeof C=="number"||C instanceof String||C instanceof Number,y=t.filter(w).map(String);y.length>0&&(t=t.concat(y)),r=t}else o===void 0&&t&&(o=t,t=void 0);let{aliasDuplicateObjects:i,anchorPrefix:a,flow:l,keepUndefined:u,onTagObj:d,tag:f}=o??{},{onAnchor:m,setAnchors:p,sourceObjects:h}=uu(this,a||"a"),b={aliasDuplicateObjects:i??!0,keepUndefined:u??!1,onAnchor:m,onTagObj:d,replacer:r,schema:this.schema,sourceObjects:h},g=an(n,f,b);return l&&De(g)&&(g.flow=!0),p(),g}createPair(n,t,o={}){let r=this.createNode(n,null,o),i=this.createNode(t,null,o);return new je(r,i)}delete(n){return bo(this.contents)?this.contents.delete(n):!1}deleteIn(n){return po(n)?this.contents==null?!1:(this.contents=null,!0):bo(this.contents)?this.contents.deleteIn(n):!1}get(n,t){return De(this.contents)?this.contents.get(n,t):void 0}getIn(n,t){return po(n)?!t&&Ee(this.contents)?this.contents.value:this.contents:De(this.contents)?this.contents.getIn(n,t):void 0}has(n){return De(this.contents)?this.contents.has(n):!1}hasIn(n){return po(n)?this.contents!==void 0:De(this.contents)?this.contents.hasIn(n):!1}set(n,t){this.contents==null?this.contents=ar(this.schema,[n],t):bo(this.contents)&&this.contents.set(n,t)}setIn(n,t){po(n)?this.contents=t:this.contents==null?this.contents=ar(this.schema,Array.from(n),t):bo(this.contents)&&this.contents.setIn(n,t)}setSchema(n,t={}){typeof n=="number"&&(n=String(n));let o;switch(n){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new Yt({version:"1.1"}),o={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=n:this.directives=new Yt({version:n}),o={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,o=null;break;default:{let r=JSON.stringify(n);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${r}`)}}if(t.schema instanceof Object)this.schema=t.schema;else if(o)this.schema=new wr(Object.assign(o,t));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:n,jsonArg:t,mapAsMap:o,maxAliasCount:r,onAnchor:i,reviver:a}={}){let l={anchors:new Map,doc:this,keep:!n,mapAsMap:o===!0,mapKeyWarned:!1,maxAliasCount:typeof r=="number"?r:100},u=Xe(this.contents,t??"",l);if(typeof i=="function")for(let{count:d,res:f}of l.anchors.values())i(f,d);return typeof a=="function"?yn(a,{"":u},"",u):u}toJSON(n,t){return this.toJS({json:!0,jsonArg:n,mapAsMap:!1,onAnchor:t})}toString(n={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in n&&(!Number.isInteger(n.indent)||Number(n.indent)<=0)){let t=JSON.stringify(n.indent);throw new Error(`"indent" option must be a positive integer, not ${t}`)}return Mu(this,n)}};function bo(e){if(De(e))return!0;throw new Error("Expected a YAML collection as document contents")}var br=class extends Error{constructor(n,t,o,r){super(),this.name=n,this.code=o,this.message=r,this.pos=t}},Rt=class extends br{constructor(n,t,o){super("YAMLParseError",n,t,o)}},yr=class extends br{constructor(n,t,o){super("YAMLWarning",n,t,o)}},qa=(e,n)=>t=>{if(t.pos[0]===-1)return;t.linePos=t.pos.map(l=>n.linePos(l));let{line:o,col:r}=t.linePos[0];t.message+=` at line ${o}, column ${r}`;let i=r-1,a=e.substring(n.lineStarts[o-1],n.lineStarts[o]).replace(/[\n\r]+$/,"");if(i>=60&&a.length>80){let l=Math.min(i-39,a.length-79);a="\u2026"+a.substring(l),i-=l-1}if(a.length>80&&(a=a.substring(0,79)+"\u2026"),o>1&&/^ *$/.test(a.substring(0,i))){let l=e.substring(n.lineStarts[o-2],n.lineStarts[o-1]);l.length>80&&(l=l.substring(0,79)+`\u2026
`),a=l+a}if(/[^ ]/.test(a)){let l=1,u=t.linePos[1];u?.line===o&&u.col>r&&(l=Math.max(1,Math.min(u.col-r,80-i)));let d=" ".repeat(i)+"^".repeat(l);t.message+=`:

${a}
${d}
`}};function Wt(e,{flow:n,indicator:t,next:o,offset:r,onError:i,parentIndent:a,startOnNewline:l}){let u=!1,d=l,f=l,m="",p="",h=!1,b=!1,g=null,w=null,y=null,C=null,v=null,S=null,_=null;for(let O of e)switch(b&&(O.type!=="space"&&O.type!=="newline"&&O.type!=="comma"&&i(O.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),b=!1),g&&(d&&O.type!=="comment"&&O.type!=="newline"&&i(g,"TAB_AS_INDENT","Tabs are not allowed as indentation"),g=null),O.type){case"space":!n&&(t!=="doc-start"||o?.type!=="flow-collection")&&O.source.includes("	")&&(g=O),f=!0;break;case"comment":{f||i(O,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let V=O.source.substring(1)||" ";m?m+=p+V:m=V,p="",d=!1;break}case"newline":d?m?m+=O.source:(!S||t!=="seq-item-ind")&&(u=!0):p+=O.source,d=!0,h=!0,(w||y)&&(C=O),f=!0;break;case"anchor":w&&i(O,"MULTIPLE_ANCHORS","A node can have at most one anchor"),O.source.endsWith(":")&&i(O.offset+O.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),w=O,_??(_=O.offset),d=!1,f=!1,b=!0;break;case"tag":{y&&i(O,"MULTIPLE_TAGS","A node can have at most one tag"),y=O,_??(_=O.offset),d=!1,f=!1,b=!0;break}case t:(w||y)&&i(O,"BAD_PROP_ORDER",`Anchors and tags must be after the ${O.source} indicator`),S&&i(O,"UNEXPECTED_TOKEN",`Unexpected ${O.source} in ${n??"collection"}`),S=O,d=t==="seq-item-ind"||t==="explicit-key-ind",f=!1;break;case"comma":if(n){v&&i(O,"UNEXPECTED_TOKEN",`Unexpected , in ${n}`),v=O,d=!1,f=!1;break}default:i(O,"UNEXPECTED_TOKEN",`Unexpected ${O.type} token`),d=!1,f=!1}let I=e[e.length-1],D=I?I.offset+I.source.length:r;return b&&o&&o.type!=="space"&&o.type!=="newline"&&o.type!=="comma"&&(o.type!=="scalar"||o.source!=="")&&i(o.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),g&&(d&&g.indent<=a||o?.type==="block-map"||o?.type==="block-seq")&&i(g,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:v,found:S,spaceBefore:u,comment:m,hasNewline:h,anchor:w,tag:y,newlineAfterProp:C,end:D,start:_??D}}function Nn(e){if(!e)return null;switch(e.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(e.source.includes(`
`))return!0;if(e.end){for(let n of e.end)if(n.type==="newline")return!0}return!1;case"flow-collection":for(let n of e.items){for(let t of n.start)if(t.type==="newline")return!0;if(n.sep){for(let t of n.sep)if(t.type==="newline")return!0}if(Nn(n.key)||Nn(n.value))return!0}return!1;default:return!0}}function vr(e,n,t){if(n?.type==="flow-collection"){let o=n.end[0];o.indent===e&&(o.source==="]"||o.source==="}")&&Nn(n)&&t(o,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function ns(e,n,t){let{uniqueKeys:o}=e.options;if(o===!1)return!1;let r=typeof o=="function"?o:(i,a)=>i===a||Ee(i)&&Ee(a)&&i.value===a.value;return n.some(i=>r(i.key,t))}var Du="All mapping items must start at the same column";function Pu({composeNode:e,composeEmptyNode:n},t,o,r,i){let a=i?.nodeClass??Ye,l=new a(t.schema);t.atRoot&&(t.atRoot=!1);let u=o.offset,d=null;for(let f of o.items){let{start:m,key:p,sep:h,value:b}=f,g=Wt(m,{indicator:"explicit-key-ind",next:p??h?.[0],offset:u,onError:r,parentIndent:o.indent,startOnNewline:!0}),w=!g.found;if(w){if(p&&(p.type==="block-seq"?r(u,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in p&&p.indent!==o.indent&&r(u,"BAD_INDENT",Du)),!g.anchor&&!g.tag&&!h){d=g.end,g.comment&&(l.comment?l.comment+=`
`+g.comment:l.comment=g.comment);continue}(g.newlineAfterProp||Nn(p))&&r(p??m[m.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else g.found?.indent!==o.indent&&r(u,"BAD_INDENT",Du);t.atKey=!0;let y=g.end,C=p?e(t,p,g,r):n(t,y,m,null,g,r);t.schema.compat&&vr(o.indent,p,r),t.atKey=!1,ns(t,l.items,C)&&r(y,"DUPLICATE_KEY","Map keys must be unique");let v=Wt(h??[],{indicator:"map-value-ind",next:b,offset:C.range[2],onError:r,parentIndent:o.indent,startOnNewline:!p||p.type==="block-scalar"});if(u=v.end,v.found){w&&(b?.type==="block-map"&&!v.hasNewline&&r(u,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),t.options.strict&&g.start<v.found.offset-1024&&r(C.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));let S=b?e(t,b,v,r):n(t,u,h,null,v,r);t.schema.compat&&vr(o.indent,b,r),u=S.range[2];let _=new je(C,S);t.options.keepSourceTokens&&(_.srcToken=f),l.items.push(_)}else{w&&r(C.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),v.comment&&(C.comment?C.comment+=`
`+v.comment:C.comment=v.comment);let S=new je(C);t.options.keepSourceTokens&&(S.srcToken=f),l.items.push(S)}}return d&&d<u&&r(d,"IMPOSSIBLE","Map comment with trailing content"),l.range=[o.offset,u,d??u],l}function Lu({composeNode:e,composeEmptyNode:n},t,o,r,i){let a=i?.nodeClass??nt,l=new a(t.schema);t.atRoot&&(t.atRoot=!1),t.atKey&&(t.atKey=!1);let u=o.offset,d=null;for(let{start:f,value:m}of o.items){let p=Wt(f,{indicator:"seq-item-ind",next:m,offset:u,onError:r,parentIndent:o.indent,startOnNewline:!0});if(!p.found)if(p.anchor||p.tag||m)m?.type==="block-seq"?r(p.end,"BAD_INDENT","All sequence items must start at the same column"):r(u,"MISSING_CHAR","Sequence item without - indicator");else{d=p.end,p.comment&&(l.comment=p.comment);continue}let h=m?e(t,m,p,r):n(t,p.end,f,null,p,r);t.schema.compat&&vr(o.indent,m,r),u=h.range[2],l.items.push(h)}return l.range=[o.offset,u,d??u],l}function Jt(e,n,t,o){let r="";if(e){let i=!1,a="";for(let l of e){let{source:u,type:d}=l;switch(d){case"space":i=!0;break;case"comment":{t&&!i&&o(l,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let f=u.substring(1)||" ";r?r+=a+f:r=f,a="";break}case"newline":r&&(a+=u),i=!0;break;default:o(l,"UNEXPECTED_TOKEN",`Unexpected ${d} at node end`)}n+=u.length}}return{comment:r,offset:n}}var Ya="Block collections are not allowed within flow collections",Ga=e=>e&&(e.type==="block-map"||e.type==="block-seq");function Ru({composeNode:e,composeEmptyNode:n},t,o,r,i){let a=o.start.source==="{",l=a?"flow map":"flow sequence",u=i?.nodeClass??(a?Ye:nt),d=new u(t.schema);d.flow=!0;let f=t.atRoot;f&&(t.atRoot=!1),t.atKey&&(t.atKey=!1);let m=o.offset+o.start.source.length;for(let w=0;w<o.items.length;++w){let y=o.items[w],{start:C,key:v,sep:S,value:_}=y,I=Wt(C,{flow:l,indicator:"explicit-key-ind",next:v??S?.[0],offset:m,onError:r,parentIndent:o.indent,startOnNewline:!1});if(!I.found){if(!I.anchor&&!I.tag&&!S&&!_){w===0&&I.comma?r(I.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${l}`):w<o.items.length-1&&r(I.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${l}`),I.comment&&(d.comment?d.comment+=`
`+I.comment:d.comment=I.comment),m=I.end;continue}!a&&t.options.strict&&Nn(v)&&r(v,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(w===0)I.comma&&r(I.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${l}`);else if(I.comma||r(I.start,"MISSING_CHAR",`Missing , between ${l} items`),I.comment){let D="";e:for(let O of C)switch(O.type){case"comma":case"space":break;case"comment":D=O.source.substring(1);break e;default:break e}if(D){let O=d.items[d.items.length-1];Ae(O)&&(O=O.value??O.key),O.comment?O.comment+=`
`+D:O.comment=D,I.comment=I.comment.substring(D.length+1)}}if(!a&&!S&&!I.found){let D=_?e(t,_,I,r):n(t,I.end,S,null,I,r);d.items.push(D),m=D.range[2],Ga(_)&&r(D.range,"BLOCK_IN_FLOW",Ya)}else{t.atKey=!0;let D=I.end,O=v?e(t,v,I,r):n(t,D,C,null,I,r);Ga(v)&&r(O.range,"BLOCK_IN_FLOW",Ya),t.atKey=!1;let V=Wt(S??[],{flow:l,indicator:"map-value-ind",next:_,offset:O.range[2],onError:r,parentIndent:o.indent,startOnNewline:!1});if(V.found){if(!a&&!I.found&&t.options.strict){if(S)for(let ee of S){if(ee===V.found)break;if(ee.type==="newline"){r(ee,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}I.start<V.found.offset-1024&&r(V.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else _&&("source"in _&&_.source?.[0]===":"?r(_,"MISSING_CHAR",`Missing space after : in ${l}`):r(V.start,"MISSING_CHAR",`Missing , or : between ${l} items`));let ne=_?e(t,_,V,r):V.found?n(t,V.end,S,null,V,r):null;ne?Ga(_)&&r(ne.range,"BLOCK_IN_FLOW",Ya):V.comment&&(O.comment?O.comment+=`
`+V.comment:O.comment=V.comment);let K=new je(O,ne);if(t.options.keepSourceTokens&&(K.srcToken=y),a){let ee=d;ns(t,ee.items,O)&&r(D,"DUPLICATE_KEY","Map keys must be unique"),ee.items.push(K)}else{let ee=new Ye(t.schema);ee.flow=!0,ee.items.push(K);let J=(ne??O).range;ee.range=[O.range[0],J[1],J[2]],d.items.push(ee)}m=ne?ne.range[2]:V.end}}let p=a?"}":"]",[h,...b]=o.end,g=m;if(h?.source===p)g=h.offset+h.source.length;else{let w=l[0].toUpperCase()+l.substring(1),y=f?`${w} must end with a ${p}`:`${w} in block collection must be sufficiently indented and end with a ${p}`;r(m,f?"MISSING_CHAR":"BAD_INDENT",y),h&&h.source.length!==1&&b.unshift(h)}if(b.length>0){let w=Jt(b,g,t.options.strict,r);w.comment&&(d.comment?d.comment+=`
`+w.comment:d.comment=w.comment),d.range=[o.offset,g,w.offset]}else d.range=[o.offset,g,g];return d}function Wa(e,n,t,o,r,i){let a=t.type==="block-map"?Pu(e,n,t,o,i):t.type==="block-seq"?Lu(e,n,t,o,i):Ru(e,n,t,o,i),l=a.constructor;return r==="!"||r===l.tagName?(a.tag=l.tagName,a):(r&&(a.tag=r),a)}function $u(e,n,t,o,r){let i=o.tag,a=i?n.directives.tagName(i.source,p=>r(i,"TAG_RESOLVE_FAILED",p)):null;if(t.type==="block-seq"){let{anchor:p,newlineAfterProp:h}=o,b=p&&i?p.offset>i.offset?p:i:p??i;b&&(!h||h.offset<b.offset)&&r(b,"MISSING_CHAR","Missing newline after block sequence props")}let l=t.type==="block-map"?"map":t.type==="block-seq"?"seq":t.start.source==="{"?"map":"seq";if(!i||!a||a==="!"||a===Ye.tagName&&l==="map"||a===nt.tagName&&l==="seq")return Wa(e,n,t,r,a);let u=n.schema.tags.find(p=>p.tag===a&&p.collection===l);if(!u){let p=n.schema.knownTags[a];if(p?.collection===l)n.schema.tags.push(Object.assign({},p,{default:!1})),u=p;else return p?r(i,"BAD_COLLECTION_TYPE",`${p.tag} used for ${l} collection, but expects ${p.collection??"scalar"}`,!0):r(i,"TAG_RESOLVE_FAILED",`Unresolved tag: ${a}`,!0),Wa(e,n,t,r,a)}let d=Wa(e,n,t,r,a,u),f=u.resolve?.(d,p=>r(i,"TAG_RESOLVE_FAILED",p),n.options)??d,m=Oe(f)?f:new he(f);return m.range=d.range,m.tag=a,u?.format&&(m.format=u.format),m}function Ja(e,n,t){let o=n.offset,r=kg(n,e.options.strict,t);if(!r)return{value:"",type:null,comment:"",range:[o,o,o]};let i=r.mode===">"?he.BLOCK_FOLDED:he.BLOCK_LITERAL,a=n.source?Sg(n.source):[],l=a.length;for(let g=a.length-1;g>=0;--g){let w=a[g][1];if(w===""||w==="\r")l=g;else break}if(l===0){let g=r.chomp==="+"&&a.length>0?`
`.repeat(Math.max(1,a.length-1)):"",w=o+r.length;return n.source&&(w+=n.source.length),{value:g,type:i,comment:r.comment,range:[o,w,w]}}let u=n.indent+r.indent,d=n.offset+r.length,f=0;for(let g=0;g<l;++g){let[w,y]=a[g];if(y===""||y==="\r")r.indent===0&&w.length>u&&(u=w.length);else{w.length<u&&t(d+w.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),r.indent===0&&(u=w.length),f=g,u===0&&!e.atRoot&&t(d,"BAD_INDENT","Block scalar values in collections must be indented");break}d+=w.length+y.length+1}for(let g=a.length-1;g>=l;--g)a[g][0].length>u&&(l=g+1);let m="",p="",h=!1;for(let g=0;g<f;++g)m+=a[g][0].slice(u)+`
`;for(let g=f;g<l;++g){let[w,y]=a[g];d+=w.length+y.length+1;let C=y[y.length-1]==="\r";if(C&&(y=y.slice(0,-1)),y&&w.length<u){let S=`Block scalar lines must not be less indented than their ${r.indent?"explicit indentation indicator":"first line"}`;t(d-y.length-(C?2:1),"BAD_INDENT",S),w=""}i===he.BLOCK_LITERAL?(m+=p+w.slice(u)+y,p=`
`):w.length>u||y[0]==="	"?(p===" "?p=`
`:!h&&p===`
`&&(p=`

`),m+=p+w.slice(u)+y,p=`
`,h=!0):y===""?p===`
`?m+=`
`:p=`
`:(m+=p+y,p=" ",h=!1)}switch(r.chomp){case"-":break;case"+":for(let g=l;g<a.length;++g)m+=`
`+a[g][0].slice(u);m[m.length-1]!==`
`&&(m+=`
`);break;default:m+=`
`}let b=o+r.length+n.source.length;return{value:m,type:i,comment:r.comment,range:[o,b,b]}}function kg({offset:e,props:n},t,o){if(n[0].type!=="block-scalar-header")return o(n[0],"IMPOSSIBLE","Block scalar header not found"),null;let{source:r}=n[0],i=r[0],a=0,l="",u=-1;for(let p=1;p<r.length;++p){let h=r[p];if(!l&&(h==="-"||h==="+"))l=h;else{let b=Number(h);!a&&b?a=b:u===-1&&(u=e+p)}}u!==-1&&o(u,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${r}`);let d=!1,f="",m=r.length;for(let p=1;p<n.length;++p){let h=n[p];switch(h.type){case"space":d=!0;case"newline":m+=h.source.length;break;case"comment":t&&!d&&o(h,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),m+=h.source.length,f=h.source.substring(1);break;case"error":o(h,"UNEXPECTED_TOKEN",h.message),m+=h.source.length;break;default:{let b=`Unexpected token in block scalar header: ${h.type}`;o(h,"UNEXPECTED_TOKEN",b);let g=h.source;g&&typeof g=="string"&&(m+=g.length)}}}return{mode:i,indent:a,chomp:l,comment:f,length:m}}function Sg(e){let n=e.split(/\n( *)/),t=n[0],o=t.match(/^( *)/),i=[o?.[1]?[o[1],t.slice(o[1].length)]:["",t]];for(let a=1;a<n.length;a+=2)i.push([n[a],n[a+1]]);return i}function Xa(e,n,t){let{offset:o,type:r,source:i,end:a}=e,l,u,d=(p,h,b)=>t(o+p,h,b);switch(r){case"scalar":l=he.PLAIN,u=Ng(i,d);break;case"single-quoted-scalar":l=he.QUOTE_SINGLE,u=_g(i,d);break;case"double-quoted-scalar":l=he.QUOTE_DOUBLE,u=Eg(i,d);break;default:return t(e,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${r}`),{value:"",type:null,comment:"",range:[o,o+i.length,o+i.length]}}let f=o+i.length,m=Jt(a,f,n,t);return{value:u,type:l,comment:m.comment,range:[o,f,m.offset]}}function Ng(e,n){let t="";switch(e[0]){case"	":t="a tab character";break;case",":t="flow indicator character ,";break;case"%":t="directive indicator character %";break;case"|":case">":{t=`block scalar indicator ${e[0]}`;break}case"@":case"`":{t=`reserved character ${e[0]}`;break}}return t&&n(0,"BAD_SCALAR_START",`Plain value cannot start with ${t}`),Hu(e)}function _g(e,n){return(e[e.length-1]!=="'"||e.length===1)&&n(e.length,"MISSING_CHAR","Missing closing 'quote"),Hu(e.slice(1,-1)).replace(/''/g,"'")}function Hu(e){let n=/(.*?)\r?\n/sy,t=n.exec(e);if(!t)return e;let o,r;try{o=new RegExp("(?<![ 	])[ 	]+$"),r=new RegExp("^[ 	]+|(?<![ 	])[ 	]+$","g")}catch{o=/[ \t]+$/,r=/^[ \t]+|[ \t]+$/g}let i=t[1].replace(o,""),a=" ",l=n.lastIndex;for(;t=n.exec(e);){let d=t[1].replace(r,"");d===""?a===`
`?i+=a:a=`
`:(i+=a+d,a=" "),l=n.lastIndex}let u=/[ \t]*(.*)/sy;return u.lastIndex=l,t=u.exec(e),i+a+(t?.[1]??"")}function Eg(e,n){let t="";for(let o=1;o<e.length-1;++o){let r=e[o];if(!(r==="\r"&&e[o+1]===`
`))if(r===`
`){let{fold:i,offset:a}=Cg(e,o);t+=i,o=a}else if(r==="\\"){let i=e[++o],a=Tg[i];if(a)t+=a;else if(i===`
`)for(i=e[o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="\r"&&e[o+1]===`
`)for(i=e[++o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="x"||i==="u"||i==="U"){let l=i==="x"?2:i==="u"?4:8;t+=Ig(e,o+1,l,n),o+=l}else{let l=e.substr(o-1,2);n(o-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${l}`),t+=l}}else if(r===" "||r==="	"){let i=o,a=e[o+1];for(;a===" "||a==="	";)a=e[++o+1];a!==`
`&&!(a==="\r"&&e[o+2]===`
`)&&(t+=o>i?e.slice(i,o+1):r)}else t+=r}return(e[e.length-1]!=='"'||e.length===1)&&n(e.length,"MISSING_CHAR",'Missing closing "quote'),t}function Cg(e,n){let t="",o=e[n+1];for(;(o===" "||o==="	"||o===`
`||o==="\r")&&!(o==="\r"&&e[n+2]!==`
`);)o===`
`&&(t+=`
`),n+=1,o=e[n+1];return t||(t=" "),{fold:t,offset:n}}var Tg={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"\x85",_:"\xA0",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function Ig(e,n,t,o){let r=e.substr(n,t),a=r.length===t&&/^[0-9a-fA-F]+$/.test(r)?parseInt(r,16):NaN;try{return String.fromCodePoint(a)}catch{let l=e.substr(n-2,t+2);return o(n-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${l}`),l}}function Za(e,n,t,o){let{value:r,type:i,comment:a,range:l}=n.type==="block-scalar"?Ja(e,n,o):Xa(n,e.options.strict,o),u=t?e.directives.tagName(t.source,m=>o(t,"TAG_RESOLVE_FAILED",m)):null,d;e.options.stringKeys&&e.atKey?d=e.schema[ht]:u?d=Ag(e.schema,r,u,t,o):n.type==="scalar"?d=Og(e,r,n,o):d=e.schema[ht];let f;try{let m=d.resolve(r,p=>o(t??n,"TAG_RESOLVE_FAILED",p),e.options);f=Ee(m)?m:new he(m)}catch(m){let p=m instanceof Error?m.message:String(m);o(t??n,"TAG_RESOLVE_FAILED",p),f=new he(r)}return f.range=l,f.source=r,i&&(f.type=i),u&&(f.tag=u),d.format&&(f.format=d.format),a&&(f.comment=a),f}function Ag(e,n,t,o,r){if(t==="!")return e[ht];let i=[];for(let l of e.tags)if(!l.collection&&l.tag===t)if(l.default&&l.test)i.push(l);else return l;for(let l of i)if(l.test?.test(n))return l;let a=e.knownTags[t];return a&&!a.collection?(e.tags.push(Object.assign({},a,{default:!1,test:void 0})),a):(r(o,"TAG_RESOLVE_FAILED",`Unresolved tag: ${t}`,t!=="tag:yaml.org,2002:str"),e[ht])}function Og({atKey:e,directives:n,schema:t},o,r,i){let a=t.tags.find(l=>(l.default===!0||e&&l.default==="key")&&l.test?.test(o))||t[ht];if(t.compat){let l=t.compat.find(u=>u.default&&u.test?.test(o))??t[ht];if(a.tag!==l.tag){let u=n.tagString(a.tag),d=n.tagString(l.tag),f=`Value may be parsed as either ${u} or ${d}`;i(r,"TAG_RESOLVE_FAILED",f,!0)}}return a}function Vu(e,n,t){if(n){t??(t=n.length);for(let o=t-1;o>=0;--o){let r=n[o];switch(r.type){case"space":case"comment":case"newline":e-=r.source.length;continue}for(r=n[++o];r?.type==="space";)e+=r.source.length,r=n[++o];break}}return e}var Mg={composeNode:Qa,composeEmptyNode:os};function Qa(e,n,t,o){let r=e.atKey,{spaceBefore:i,comment:a,anchor:l,tag:u}=t,d,f=!0;switch(n.type){case"alias":d=Dg(e,n,o),(l||u)&&o(n,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":d=Za(e,n,u,o),l&&(d.anchor=l.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{d=$u(Mg,e,n,t,o),l&&(d.anchor=l.source.substring(1))}catch(m){let p=m instanceof Error?m.message:String(m);o(n,"RESOURCE_EXHAUSTION",p)}break;default:{let m=n.type==="error"?n.message:`Unsupported token (type: ${n.type})`;o(n,"UNEXPECTED_TOKEN",m),f=!1}}return d??(d=os(e,n.offset,void 0,null,t,o)),l&&d.anchor===""&&o(l,"BAD_ALIAS","Anchor cannot be an empty string"),r&&e.options.stringKeys&&(!Ee(d)||typeof d.value!="string"||d.tag&&d.tag!=="tag:yaml.org,2002:str")&&o(u??n,"NON_STRING_KEY","With stringKeys, all keys must be strings"),i&&(d.spaceBefore=!0),a&&(n.type==="scalar"&&n.source===""?d.comment=a:d.commentBefore=a),e.options.keepSourceTokens&&f&&(d.srcToken=n),d}function os(e,n,t,o,{spaceBefore:r,comment:i,anchor:a,tag:l,end:u},d){let f={type:"scalar",offset:Vu(n,t,o),indent:-1,source:""},m=Za(e,f,l,d);return a&&(m.anchor=a.source.substring(1),m.anchor===""&&d(a,"BAD_ALIAS","Anchor cannot be an empty string")),r&&(m.spaceBefore=!0),i&&(m.comment=i,m.range[2]=u),m}function Dg({options:e},{offset:n,source:t,end:o},r){let i=new sn(t.substring(1));i.source===""&&r(n,"BAD_ALIAS","Alias cannot be an empty string"),i.source.endsWith(":")&&r(n+t.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);let a=n+t.length,l=Jt(o,a,e.strict,r);return i.range=[n,a,l.offset],l.comment&&(i.comment=l.comment),i}function Fu(e,n,{offset:t,start:o,value:r,end:i},a){let l=Object.assign({_directives:n},e),u=new Sn(void 0,l),d={atKey:!1,atRoot:!0,directives:u.directives,options:u.options,schema:u.schema},f=Wt(o,{indicator:"doc-start",next:r??i?.[0],offset:t,onError:a,parentIndent:0,startOnNewline:!0});f.found&&(u.directives.docStart=!0,r&&(r.type==="block-map"||r.type==="block-seq")&&!f.hasNewline&&a(f.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),u.contents=r?Qa(d,r,f,a):os(d,f.end,o,null,f,a);let m=u.contents.range[2],p=Jt(i,m,!1,a);return p.comment&&(u.comment=p.comment),u.range=[t,m,p.offset],u}function xr(e){if(typeof e=="number")return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:n,source:t}=e;return[n,n+(typeof t=="string"?t.length:1)]}function zu(e){let n="",t=!1,o=!1;for(let r=0;r<e.length;++r){let i=e[r];switch(i[0]){case"#":n+=(n===""?"":o?`

`:`
`)+(i.substring(1)||" "),t=!0,o=!1;break;case"%":e[r+1]?.[0]!=="#"&&(r+=1),t=!1;break;default:t||(o=!0),t=!1}}return{comment:n,afterEmptyLine:o}}var kr=class{constructor(n={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(t,o,r,i)=>{let a=xr(t);i?this.warnings.push(new yr(a,o,r)):this.errors.push(new Rt(a,o,r))},this.directives=new Yt({version:n.version||"1.2"}),this.options=n}decorate(n,t){let{comment:o,afterEmptyLine:r}=zu(this.prelude);if(o){let i=n.contents;if(t)n.comment=n.comment?`${n.comment}
${o}`:o;else if(r||n.directives.docStart||!i)n.commentBefore=o;else if(De(i)&&!i.flow&&i.items.length>0){let a=i.items[0];Ae(a)&&(a=a.key);let l=a.commentBefore;a.commentBefore=l?`${o}
${l}`:o}else{let a=i.commentBefore;i.commentBefore=a?`${o}
${a}`:o}}if(t){for(let i=0;i<this.errors.length;++i)n.errors.push(this.errors[i]);for(let i=0;i<this.warnings.length;++i)n.warnings.push(this.warnings[i])}else n.errors=this.errors,n.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:zu(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(n,t=!1,o=-1){for(let r of n)yield*this.next(r);yield*this.end(t,o)}*next(n){switch(n.type){case"directive":this.directives.add(n.source,(t,o,r)=>{let i=xr(n);i[0]+=t,this.onError(i,"BAD_DIRECTIVE",o,r)}),this.prelude.push(n.source),this.atDirectives=!0;break;case"document":{let t=Fu(this.options,this.directives,n,this.onError);this.atDirectives&&!t.directives.docStart&&this.onError(n,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(t,!1),this.doc&&(yield this.doc),this.doc=t,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(n.source);break;case"error":{let t=n.source?`${n.message}: ${JSON.stringify(n.source)}`:n.message,o=new Rt(xr(n),"UNEXPECTED_TOKEN",t);this.atDirectives||!this.doc?this.errors.push(o):this.doc.errors.push(o);break}case"doc-end":{if(!this.doc){let o="Unexpected doc-end without preceding document";this.errors.push(new Rt(xr(n),"UNEXPECTED_TOKEN",o));break}this.doc.directives.docEnd=!0;let t=Jt(n.end,n.offset+n.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),t.comment){let o=this.doc.comment;this.doc.comment=o?`${o}
${t.comment}`:t.comment}this.doc.range[2]=t.offset;break}default:this.errors.push(new Rt(xr(n),"UNEXPECTED_TOKEN",`Unsupported token ${n.type}`))}}*end(n=!1,t=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(n){let o=Object.assign({_directives:this.directives},this.options),r=new Sn(void 0,o);this.atDirectives&&this.onError(t,"MISSING_CHAR","Missing directives-end indicator line"),r.range=[0,t,t],this.decorate(r,!1),yield r}}};var el=Symbol("break visit"),Pg=Symbol("skip children"),Bu=Symbol("remove item");function Fn(e,n){"type"in e&&e.type==="document"&&(e={start:e.start,value:e.value}),ju(Object.freeze([]),e,n)}Fn.BREAK=el;Fn.SKIP=Pg;Fn.REMOVE=Bu;Fn.itemAtPath=(e,n)=>{let t=e;for(let[o,r]of n){let i=t?.[o];if(i&&"items"in i)t=i.items[r];else return}return t};Fn.parentCollection=(e,n)=>{let t=Fn.itemAtPath(e,n.slice(0,-1)),o=n[n.length-1][0],r=t?.[o];if(r&&"items"in r)return r;throw new Error("Parent collection not found")};function ju(e,n,t){let o=t(n,e);if(typeof o=="symbol")return o;for(let r of["key","value"]){let i=n[r];if(i&&"items"in i){for(let a=0;a<i.items.length;++a){let l=ju(Object.freeze(e.concat([[r,a]])),i.items[a],t);if(typeof l=="number")a=l-1;else{if(l===el)return el;l===Bu&&(i.items.splice(a,1),a-=1)}}typeof o=="function"&&r==="key"&&(o=o(n,e))}}return typeof o=="function"?o(n,e):o}var tl="\uFEFF",nl="",ol="",rs="";function Uu(e){switch(e){case tl:return"byte-order-mark";case nl:return"doc-mode";case ol:return"flow-error-end";case rs:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(e[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function $t(e){switch(e){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}var Ku=new Set("0123456789ABCDEFabcdef"),Rg=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),is=new Set(",[]{}"),$g=new Set(` ,[]{}
\r	`),rl=e=>!e||$g.has(e),Sr=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(n,t=!1){if(n){if(typeof n!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+n:n,this.lineEndPos=null}this.atEnd=!t;let o=this.next??"stream";for(;o&&(t||this.hasChars(1));)o=yield*this.parseNext(o)}atLineEnd(){let n=this.pos,t=this.buffer[n];for(;t===" "||t==="	";)t=this.buffer[++n];return!t||t==="#"||t===`
`?!0:t==="\r"?this.buffer[n+1]===`
`:!1}charAt(n){return this.buffer[this.pos+n]}continueScalar(n){let t=this.buffer[n];if(this.indentNext>0){let o=0;for(;t===" ";)t=this.buffer[++o+n];if(t==="\r"){let r=this.buffer[o+n+1];if(r===`
`||!r&&!this.atEnd)return n+o+1}return t===`
`||o>=this.indentNext||!t&&!this.atEnd?n+o:-1}if(t==="-"||t==="."){let o=this.buffer.substr(n,3);if((o==="---"||o==="...")&&$t(this.buffer[n+3]))return-1}return n}getLine(){let n=this.lineEndPos;return(typeof n!="number"||n!==-1&&n<this.pos)&&(n=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=n),n===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[n-1]==="\r"&&(n-=1),this.buffer.substring(this.pos,n))}hasChars(n){return this.pos+n<=this.buffer.length}setNext(n){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=n,null}peek(n){return this.buffer.substr(this.pos,n)}*parseNext(n){switch(n){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let n=this.getLine();if(n===null)return this.setNext("stream");if(n[0]===tl&&(yield*this.pushCount(1),n=n.substring(1)),n[0]==="%"){let t=n.length,o=n.indexOf("#");for(;o!==-1;){let i=n[o-1];if(i===" "||i==="	"){t=o-1;break}else o=n.indexOf("#",o+1)}for(;;){let i=n[t-1];if(i===" "||i==="	")t-=1;else break}let r=(yield*this.pushCount(t))+(yield*this.pushSpaces(!0));return yield*this.pushCount(n.length-r),this.pushNewline(),"stream"}if(this.atLineEnd()){let t=yield*this.pushSpaces(!0);return yield*this.pushCount(n.length-t),yield*this.pushNewline(),"stream"}return yield nl,yield*this.parseLineStart()}*parseLineStart(){let n=this.charAt(0);if(!n&&!this.atEnd)return this.setNext("line-start");if(n==="-"||n==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");let t=this.peek(3);if((t==="---"||t==="...")&&$t(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,t==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!$t(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[n,t]=this.peek(2);if(!t&&!this.atEnd)return this.setNext("block-start");if((n==="-"||n==="?"||n===":")&&$t(t)){let o=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=o,"block-start"}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);let n=this.getLine();if(n===null)return this.setNext("doc");let t=yield*this.pushIndicators();switch(n[t]){case"#":yield*this.pushCount(n.length-t);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(rl),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return t+=yield*this.parseBlockScalarHeader(),t+=yield*this.pushSpaces(!0),yield*this.pushCount(n.length-t),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let n,t,o=-1;do n=yield*this.pushNewline(),n>0?(t=yield*this.pushSpaces(!1),this.indentValue=o=t):t=0,t+=yield*this.pushSpaces(!0);while(n+t>0);let r=this.getLine();if(r===null)return this.setNext("flow");if((o!==-1&&o<this.indentNext&&r[0]!=="#"||o===0&&(r.startsWith("---")||r.startsWith("..."))&&$t(r[3]))&&!(o===this.indentNext-1&&this.flowLevel===1&&(r[0]==="]"||r[0]==="}")))return this.flowLevel=0,yield ol,yield*this.parseLineStart();let i=0;for(;r[i]===",";)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),r[i]){case void 0:return"flow";case"#":return yield*this.pushCount(r.length-i),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(rl),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{let a=this.charAt(1);if(this.flowKey||$t(a)||a===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let n=this.charAt(0),t=this.buffer.indexOf(n,this.pos+1);if(n==="'")for(;t!==-1&&this.buffer[t+1]==="'";)t=this.buffer.indexOf("'",t+2);else for(;t!==-1;){let i=0;for(;this.buffer[t-1-i]==="\\";)i+=1;if(i%2===0)break;t=this.buffer.indexOf('"',t+1)}let o=this.buffer.substring(0,t),r=o.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){let i=this.continueScalar(r+1);if(i===-1)break;r=o.indexOf(`
`,i)}r!==-1&&(t=r-(o[r-1]==="\r"?2:1))}if(t===-1){if(!this.atEnd)return this.setNext("quoted-scalar");t=this.buffer.length}return yield*this.pushToIndex(t+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let n=this.pos;for(;;){let t=this.buffer[++n];if(t==="+")this.blockScalarKeep=!0;else if(t>"0"&&t<="9")this.blockScalarIndent=Number(t)-1;else if(t!=="-")break}return yield*this.pushUntil(t=>$t(t)||t==="#")}*parseBlockScalar(){let n=this.pos-1,t=0,o;e:for(let i=this.pos;o=this.buffer[i];++i)switch(o){case" ":t+=1;break;case`
`:n=i,t=0;break;case"\r":{let a=this.buffer[i+1];if(!a&&!this.atEnd)return this.setNext("block-scalar");if(a===`
`)break}default:break e}if(!o&&!this.atEnd)return this.setNext("block-scalar");if(t>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=t:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let i=this.continueScalar(n+1);if(i===-1)break;n=this.buffer.indexOf(`
`,i)}while(n!==-1);if(n===-1){if(!this.atEnd)return this.setNext("block-scalar");n=this.buffer.length}}let r=n+1;for(o=this.buffer[r];o===" ";)o=this.buffer[++r];if(o==="	"){for(;o==="	"||o===" "||o==="\r"||o===`
`;)o=this.buffer[++r];n=r-1}else if(!this.blockScalarKeep)do{let i=n-1,a=this.buffer[i];a==="\r"&&(a=this.buffer[--i]);let l=i;for(;a===" ";)a=this.buffer[--i];if(a===`
`&&i>=this.pos&&i+1+t>l)n=i;else break}while(!0);return yield rs,yield*this.pushToIndex(n+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let n=this.flowLevel>0,t=this.pos-1,o=this.pos-1,r;for(;r=this.buffer[++o];)if(r===":"){let i=this.buffer[o+1];if($t(i)||n&&is.has(i))break;t=o}else if($t(r)){let i=this.buffer[o+1];if(r==="\r"&&(i===`
`?(o+=1,r=`
`,i=this.buffer[o+1]):t=o),i==="#"||n&&is.has(i))break;if(r===`
`){let a=this.continueScalar(o+1);if(a===-1)break;o=Math.max(o,a-2)}}else{if(n&&is.has(r))break;t=o}return!r&&!this.atEnd?this.setNext("plain-scalar"):(yield rs,yield*this.pushToIndex(t+1,!0),n?"flow":"doc")}*pushCount(n){return n>0?(yield this.buffer.substr(this.pos,n),this.pos+=n,n):0}*pushToIndex(n,t){let o=this.buffer.slice(this.pos,n);return o?(yield o,this.pos+=o.length,o.length):(t&&(yield""),0)}*pushIndicators(){let n=0;e:for(;;){switch(this.charAt(0)){case"!":n+=yield*this.pushTag(),n+=yield*this.pushSpaces(!0);continue e;case"&":n+=yield*this.pushUntil(rl),n+=yield*this.pushSpaces(!0);continue e;case"-":case"?":case":":{let t=this.flowLevel>0,o=this.charAt(1);if($t(o)||t&&is.has(o)){t?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,n+=yield*this.pushCount(1),n+=yield*this.pushSpaces(!0);continue e}}}break e}return n}*pushTag(){if(this.charAt(1)==="<"){let n=this.pos+2,t=this.buffer[n];for(;!$t(t)&&t!==">";)t=this.buffer[++n];return yield*this.pushToIndex(t===">"?n+1:n,!1)}else{let n=this.pos+1,t=this.buffer[n];for(;t;)if(Rg.has(t))t=this.buffer[++n];else if(t==="%"&&Ku.has(this.buffer[n+1])&&Ku.has(this.buffer[n+2]))t=this.buffer[n+=3];else break;return yield*this.pushToIndex(n,!1)}}*pushNewline(){let n=this.buffer[this.pos];return n===`
`?yield*this.pushCount(1):n==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(n){let t=this.pos-1,o;do o=this.buffer[++t];while(o===" "||n&&o==="	");let r=t-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=t),r}*pushUntil(n){let t=this.pos,o=this.buffer[t];for(;!n(o);)o=this.buffer[++t];return yield*this.pushToIndex(t,!1)}};var Nr=class{constructor(){this.lineStarts=[],this.addNewLine=n=>this.lineStarts.push(n),this.linePos=n=>{let t=0,o=this.lineStarts.length;for(;t<o;){let i=t+o>>1;this.lineStarts[i]<n?t=i+1:o=i}if(this.lineStarts[t]===n)return{line:t+1,col:1};if(t===0)return{line:0,col:n};let r=this.lineStarts[t-1];return{line:t,col:n-r+1}}}};function _n(e,n){for(let t=0;t<e.length;++t)if(e[t].type===n)return!0;return!1}function qu(e){for(let n=0;n<e.length;++n)switch(e[n].type){case"space":case"comment":case"newline":break;default:return n}return-1}function Gu(e){switch(e?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function ss(e){switch(e.type){case"document":return e.start;case"block-map":{let n=e.items[e.items.length-1];return n.sep??n.start}case"block-seq":return e.items[e.items.length-1].start;default:return[]}}function yo(e){if(e.length===0)return[];let n=e.length;e:for(;--n>=0;)switch(e[n].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;e[++n]?.type==="space";);return e.splice(n,e.length)}function as(e,n){if(n.length<1e5)Array.prototype.push.apply(e,n);else for(let t=0;t<n.length;++t)e.push(n[t])}function Yu(e){if(e.start.type==="flow-seq-start")for(let n of e.items)n.sep&&!n.value&&!_n(n.start,"explicit-key-ind")&&!_n(n.sep,"map-value-ind")&&(n.key&&(n.value=n.key),delete n.key,Gu(n.value)?n.value.end?as(n.value.end,n.sep):n.value.end=n.sep:as(n.start,n.sep),delete n.sep)}var _r=class{constructor(n){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new Sr,this.onNewLine=n}*parse(n,t=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let o of this.lexer.lex(n,t))yield*this.next(o);t||(yield*this.end())}*next(n){if(this.source=n,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=n.length;return}let t=Uu(n);if(t)if(t==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=t,yield*this.step(),t){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+n.length);break;case"space":this.atNewLine&&n[0]===" "&&(this.indent+=n.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=n.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=n.length}else{let o=`Not a YAML token: ${n}`;yield*this.pop({type:"error",offset:this.offset,message:o,source:n}),this.offset+=n.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let n=this.peek(1);if(this.type==="doc-end"&&n?.type!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!n)return yield*this.stream();switch(n.type){case"document":return yield*this.document(n);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(n);case"block-scalar":return yield*this.blockScalar(n);case"block-map":return yield*this.blockMap(n);case"block-seq":return yield*this.blockSequence(n);case"flow-collection":return yield*this.flowCollection(n);case"doc-end":return yield*this.documentEnd(n)}yield*this.pop()}peek(n){return this.stack[this.stack.length-n]}*pop(n){let t=n??this.stack.pop();if(!t)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield t;else{let o=this.peek(1);switch(t.type==="block-scalar"?t.indent="indent"in o?o.indent:0:t.type==="flow-collection"&&o.type==="document"&&(t.indent=0),t.type==="flow-collection"&&Yu(t),o.type){case"document":o.value=t;break;case"block-scalar":o.props.push(t);break;case"block-map":{let r=o.items[o.items.length-1];if(r.value){o.items.push({start:[],key:t,sep:[]}),this.onKeyLine=!0;return}else if(r.sep)r.value=t;else{Object.assign(r,{key:t,sep:[]}),this.onKeyLine=!r.explicitKey;return}break}case"block-seq":{let r=o.items[o.items.length-1];r.value?o.items.push({start:[],value:t}):r.value=t;break}case"flow-collection":{let r=o.items[o.items.length-1];!r||r.value?o.items.push({start:[],key:t,sep:[]}):r.sep?r.value=t:Object.assign(r,{key:t,sep:[]});return}default:yield*this.pop(),yield*this.pop(t)}if((o.type==="document"||o.type==="block-map"||o.type==="block-seq")&&(t.type==="block-map"||t.type==="block-seq")){let r=t.items[t.items.length-1];r&&!r.sep&&!r.value&&r.start.length>0&&qu(r.start)===-1&&(t.indent===0||r.start.every(i=>i.type!=="comment"||i.indent<t.indent))&&(o.type==="document"?o.end=r.start:o.items.push({start:r.start}),t.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{let n={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&n.start.push(this.sourceToken),this.stack.push(n);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(n){if(n.value)return yield*this.lineEnd(n);switch(this.type){case"doc-start":{qu(n.start)!==-1?(yield*this.pop(),yield*this.step()):n.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":n.start.push(this.sourceToken);return}let t=this.startBlockValue(n);t?this.stack.push(t):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(n){if(this.type==="map-value-ind"){let t=ss(this.peek(2)),o=yo(t),r;n.end?(r=n.end,r.push(this.sourceToken),delete n.end):r=[this.sourceToken];let i={type:"block-map",offset:n.offset,indent:n.indent,items:[{start:o,key:n,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(n)}*blockScalar(n){switch(this.type){case"space":case"comment":case"newline":n.props.push(this.sourceToken);return;case"scalar":if(n.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let t=this.source.indexOf(`
`)+1;for(;t!==0;)this.onNewLine(this.offset+t),t=this.source.indexOf(`
`,t)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(n){let t=n.items[n.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,t.value){let o="end"in t.value?t.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):n.items.push({start:[this.sourceToken]})}else t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"space":case"comment":if(t.value)n.items.push({start:[this.sourceToken]});else if(t.sep)t.sep.push(this.sourceToken);else{if(this.atIndentedComment(t.start,n.indent)){let r=n.items[n.items.length-2]?.value?.end;if(Array.isArray(r)){as(r,t.start),r.push(this.sourceToken),n.items.pop();return}}t.start.push(this.sourceToken)}return}if(this.indent>=n.indent){let o=!this.onKeyLine&&this.indent===n.indent,r=o&&(t.sep||t.explicitKey)&&this.type!=="seq-item-ind",i=[];if(r&&t.sep&&!t.value){let a=[];for(let l=0;l<t.sep.length;++l){let u=t.sep[l];switch(u.type){case"newline":a.push(l);break;case"space":break;case"comment":u.indent>n.indent&&(a.length=0);break;default:a.length=0}}a.length>=2&&(i=t.sep.splice(a[1]))}switch(this.type){case"anchor":case"tag":r||t.value?(i.push(this.sourceToken),n.items.push({start:i}),this.onKeyLine=!0):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"explicit-key-ind":!t.sep&&!t.explicitKey?(t.start.push(this.sourceToken),t.explicitKey=!0):r||t.value?(i.push(this.sourceToken),n.items.push({start:i,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(t.explicitKey)if(t.sep)if(t.value)n.items.push({start:[],key:null,sep:[this.sourceToken]});else if(_n(t.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(Gu(t.key)&&!_n(t.sep,"newline")){let a=yo(t.start),l=t.key,u=t.sep;u.push(this.sourceToken),delete t.key,delete t.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:a,key:l,sep:u}]})}else i.length>0?t.sep=t.sep.concat(i,this.sourceToken):t.sep.push(this.sourceToken);else if(_n(t.start,"newline"))Object.assign(t,{key:null,sep:[this.sourceToken]});else{let a=yo(t.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:a,key:null,sep:[this.sourceToken]}]})}else t.sep?t.value||r?n.items.push({start:i,key:null,sep:[this.sourceToken]}):_n(t.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let a=this.flowScalar(this.type);r||t.value?(n.items.push({start:i,key:a,sep:[]}),this.onKeyLine=!0):t.sep?this.stack.push(a):(Object.assign(t,{key:a,sep:[]}),this.onKeyLine=!0);return}default:{let a=this.startBlockValue(n);if(a){if(a.type==="block-seq"){if(!t.explicitKey&&t.sep&&!_n(t.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else o&&n.items.push({start:i});this.stack.push(a);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(n){let t=n.items[n.items.length-1];switch(this.type){case"newline":if(t.value){let o="end"in t.value?t.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):n.items.push({start:[this.sourceToken]})}else t.start.push(this.sourceToken);return;case"space":case"comment":if(t.value)n.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(t.start,n.indent)){let r=n.items[n.items.length-2]?.value?.end;if(Array.isArray(r)){as(r,t.start),r.push(this.sourceToken),n.items.pop();return}}t.start.push(this.sourceToken)}return;case"anchor":case"tag":if(t.value||this.indent<=n.indent)break;t.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==n.indent)break;t.value||_n(t.start,"seq-item-ind")?n.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return}if(this.indent>n.indent){let o=this.startBlockValue(n);if(o){this.stack.push(o);return}}yield*this.pop(),yield*this.step()}*flowCollection(n){let t=n.items[n.items.length-1];if(this.type==="flow-error-end"){let o;do yield*this.pop(),o=this.peek(1);while(o?.type==="flow-collection")}else if(n.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!t||t.sep?n.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return;case"map-value-ind":!t||t.value?n.items.push({start:[],key:null,sep:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!t||t.value?n.items.push({start:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let r=this.flowScalar(this.type);!t||t.value?n.items.push({start:[],key:r,sep:[]}):t.sep?this.stack.push(r):Object.assign(t,{key:r,sep:[]});return}case"flow-map-end":case"flow-seq-end":n.end.push(this.sourceToken);return}let o=this.startBlockValue(n);o?this.stack.push(o):(yield*this.pop(),yield*this.step())}else{let o=this.peek(2);if(o.type==="block-map"&&(this.type==="map-value-ind"&&o.indent===n.indent||this.type==="newline"&&!o.items[o.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&o.type!=="flow-collection"){let r=ss(o),i=yo(r);Yu(n);let a=n.end.splice(1,n.end.length);a.push(this.sourceToken);let l={type:"block-map",offset:n.offset,indent:n.indent,items:[{start:i,key:n,sep:a}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=l}else yield*this.lineEnd(n)}}flowScalar(n){if(this.onNewLine){let t=this.source.indexOf(`
`)+1;for(;t!==0;)this.onNewLine(this.offset+t),t=this.source.indexOf(`
`,t)+1}return{type:n,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(n){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;let t=ss(n),o=yo(t);return o.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;let t=ss(n),o=yo(t);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(n,t){return this.type!=="comment"||this.indent<=t?!1:n.every(o=>o.type==="newline"||o.type==="space")}*documentEnd(n){this.type!=="doc-mode"&&(n.end?n.end.push(this.sourceToken):n.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(n){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:n.end?n.end.push(this.sourceToken):n.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function Hg(e){let n=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||n&&new Nr||null,prettyErrors:n}}function Wu(e,n={}){let{lineCounter:t,prettyErrors:o}=Hg(n),r=new _r(t?.addNewLine),i=new kr(n),a=null;for(let l of i.compose(r.parse(e),!0,e.length))if(!a)a=l;else if(a.options.logLevel!=="silent"){a.errors.push(new Rt(l.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return o&&t&&(a.errors.forEach(qa(e,t)),a.warnings.forEach(qa(e,t))),a}function il(e,n,t){let o;typeof n=="function"?o=n:t===void 0&&n&&typeof n=="object"&&(t=n);let r=Wu(e,t);if(!r)return null;if(r.warnings.forEach(i=>Hi(r.options.logLevel,i)),r.errors.length>0){if(r.options.logLevel!=="silent")throw r.errors[0];r.errors=[]}return r.toJS(Object.assign({reviver:o},t))}var U=require("react/jsx-runtime"),j=require("react");function Ue(e){if(typeof e=="string"||typeof e=="number")return""+e;let n="";if(Array.isArray(e))for(let t=0,o;t<e.length;t++)(o=Ue(e[t]))!==""&&(n+=(n&&" ")+o);else for(let t in e)e[t]&&(n+=(n&&" ")+t);return n}var Fg={value:()=>{}};function zn(){for(var e=0,n=arguments.length,t={},o;e<n;++e){if(!(o=arguments[e]+"")||o in t||/[\s.]/.test(o))throw new Error("illegal type: "+o);t[o]=[]}return new ls(t)}function ls(e){this._=e}function zg(e,n){return e.trim().split(/^|\s+/).map(function(t){var o="",r=t.indexOf(".");if(r>=0&&(o=t.slice(r+1),t=t.slice(0,r)),t&&!n.hasOwnProperty(t))throw new Error("unknown type: "+t);return{type:t,name:o}})}ls.prototype=zn.prototype={constructor:ls,on:function(e,n){var t=this._,o=zg(e+"",t),r,i=-1,a=o.length;if(arguments.length<2){for(;++i<a;)if((r=(e=o[i]).type)&&(r=Bg(t[r],e.name)))return r;return}if(n!=null&&typeof n!="function")throw new Error("invalid callback: "+n);for(;++i<a;)if(r=(e=o[i]).type)t[r]=Ju(t[r],e.name,n);else if(n==null)for(r in t)t[r]=Ju(t[r],e.name,null);return this},copy:function(){var e={},n=this._;for(var t in n)e[t]=n[t].slice();return new ls(e)},call:function(e,n){if((r=arguments.length-2)>0)for(var t=new Array(r),o=0,r,i;o<r;++o)t[o]=arguments[o+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],o=0,r=i.length;o<r;++o)i[o].value.apply(n,t)},apply:function(e,n,t){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var o=this._[e],r=0,i=o.length;r<i;++r)o[r].value.apply(n,t)}};function Bg(e,n){for(var t=0,o=e.length,r;t<o;++t)if((r=e[t]).name===n)return r.value}function Ju(e,n,t){for(var o=0,r=e.length;o<r;++o)if(e[o].name===n){e[o]=Fg,e=e.slice(0,o).concat(e.slice(o+1));break}return t!=null&&e.push({name:n,value:t}),e}var sl="http://www.w3.org/1999/xhtml",Xu={svg:"http://www.w3.org/2000/svg",xhtml:sl,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function Er(e){var n=e+="",t=n.indexOf(":");return t>=0&&(n=e.slice(0,t))!=="xmlns"&&(e=e.slice(t+1)),Xu.hasOwnProperty(n)?{space:Xu[n],local:e}:e}function jg(e){return function(){var n=this.ownerDocument,t=this.namespaceURI;return t===sl&&n.documentElement.namespaceURI===sl?n.createElement(e):n.createElementNS(t,e)}}function Ug(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function Zu(e){var n=Er(e);return(n.local?Ug:jg)(n)}function Kg(){}function us(e){return e==null?Kg:function(){return this.querySelector(e)}}function qg(e){typeof e!="function"&&(e=us(e));for(var n=this._groups,t=n.length,o=new Array(t),r=0;r<t;++r)for(var i=n[r],a=i.length,l=o[r]=new Array(a),u,d,f=0;f<a;++f)(u=i[f])&&(d=e.call(u,u.__data__,f,i))&&("__data__"in u&&(d.__data__=u.__data__),l[f]=d);return new gt(o,this._parents)}function Yg(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function Gg(){return[]}function ll(e){return e==null?Gg:function(){return this.querySelectorAll(e)}}function Wg(e){return function(){return Yg(e.apply(this,arguments))}}function Jg(e){typeof e=="function"?e=Wg(e):e=ll(e);for(var n=this._groups,t=n.length,o=[],r=[],i=0;i<t;++i)for(var a=n[i],l=a.length,u,d=0;d<l;++d)(u=a[d])&&(o.push(e.call(u,u.__data__,d,a)),r.push(u));return new gt(o,r)}function cl(e){return function(){return this.matches(e)}}function Qu(e){return function(n){return n.matches(e)}}var Xg=Array.prototype.find;function Zg(e){return function(){return Xg.call(this.children,e)}}function Qg(){return this.firstElementChild}function ew(e){return this.select(e==null?Qg:Zg(typeof e=="function"?e:Qu(e)))}var tw=Array.prototype.filter;function nw(){return Array.from(this.children)}function ow(e){return function(){return tw.call(this.children,e)}}function rw(e){return this.selectAll(e==null?nw:ow(typeof e=="function"?e:Qu(e)))}function iw(e){typeof e!="function"&&(e=cl(e));for(var n=this._groups,t=n.length,o=new Array(t),r=0;r<t;++r)for(var i=n[r],a=i.length,l=o[r]=[],u,d=0;d<a;++d)(u=i[d])&&e.call(u,u.__data__,d,i)&&l.push(u);return new gt(o,this._parents)}function ed(e){return new Array(e.length)}function sw(){return new gt(this._enter||this._groups.map(ed),this._parents)}function cs(e,n){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=n}cs.prototype={constructor:cs,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,n){return this._parent.insertBefore(e,n)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function aw(e){return function(){return e}}function lw(e,n,t,o,r,i){for(var a=0,l,u=n.length,d=i.length;a<d;++a)(l=n[a])?(l.__data__=i[a],o[a]=l):t[a]=new cs(e,i[a]);for(;a<u;++a)(l=n[a])&&(r[a]=l)}function cw(e,n,t,o,r,i,a){var l,u,d=new Map,f=n.length,m=i.length,p=new Array(f),h;for(l=0;l<f;++l)(u=n[l])&&(p[l]=h=a.call(u,u.__data__,l,n)+"",d.has(h)?r[l]=u:d.set(h,u));for(l=0;l<m;++l)h=a.call(e,i[l],l,i)+"",(u=d.get(h))?(o[l]=u,u.__data__=i[l],d.delete(h)):t[l]=new cs(e,i[l]);for(l=0;l<f;++l)(u=n[l])&&d.get(p[l])===u&&(r[l]=u)}function uw(e){return e.__data__}function dw(e,n){if(!arguments.length)return Array.from(this,uw);var t=n?cw:lw,o=this._parents,r=this._groups;typeof e!="function"&&(e=aw(e));for(var i=r.length,a=new Array(i),l=new Array(i),u=new Array(i),d=0;d<i;++d){var f=o[d],m=r[d],p=m.length,h=pw(e.call(f,f&&f.__data__,d,o)),b=h.length,g=l[d]=new Array(b),w=a[d]=new Array(b),y=u[d]=new Array(p);t(f,m,g,w,y,h,n);for(var C=0,v=0,S,_;C<b;++C)if(S=g[C]){for(C>=v&&(v=C+1);!(_=w[v])&&++v<b;);S._next=_||null}}return a=new gt(a,o),a._enter=l,a._exit=u,a}function pw(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function fw(){return new gt(this._exit||this._groups.map(ed),this._parents)}function mw(e,n,t){var o=this.enter(),r=this,i=this.exit();return typeof e=="function"?(o=e(o),o&&(o=o.selection())):o=o.append(e+""),n!=null&&(r=n(r),r&&(r=r.selection())),t==null?i.remove():t(i),o&&r?o.merge(r).order():r}function hw(e){for(var n=e.selection?e.selection():e,t=this._groups,o=n._groups,r=t.length,i=o.length,a=Math.min(r,i),l=new Array(r),u=0;u<a;++u)for(var d=t[u],f=o[u],m=d.length,p=l[u]=new Array(m),h,b=0;b<m;++b)(h=d[b]||f[b])&&(p[b]=h);for(;u<r;++u)l[u]=t[u];return new gt(l,this._parents)}function gw(){for(var e=this._groups,n=-1,t=e.length;++n<t;)for(var o=e[n],r=o.length-1,i=o[r],a;--r>=0;)(a=o[r])&&(i&&a.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(a,i),i=a);return this}function ww(e){e||(e=bw);function n(m,p){return m&&p?e(m.__data__,p.__data__):!m-!p}for(var t=this._groups,o=t.length,r=new Array(o),i=0;i<o;++i){for(var a=t[i],l=a.length,u=r[i]=new Array(l),d,f=0;f<l;++f)(d=a[f])&&(u[f]=d);u.sort(n)}return new gt(r,this._parents).order()}function bw(e,n){return e<n?-1:e>n?1:e>=n?0:NaN}function yw(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function vw(){return Array.from(this)}function xw(){for(var e=this._groups,n=0,t=e.length;n<t;++n)for(var o=e[n],r=0,i=o.length;r<i;++r){var a=o[r];if(a)return a}return null}function kw(){let e=0;for(let n of this)++e;return e}function Sw(){return!this.node()}function Nw(e){for(var n=this._groups,t=0,o=n.length;t<o;++t)for(var r=n[t],i=0,a=r.length,l;i<a;++i)(l=r[i])&&e.call(l,l.__data__,i,r);return this}function _w(e){return function(){this.removeAttribute(e)}}function Ew(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Cw(e,n){return function(){this.setAttribute(e,n)}}function Tw(e,n){return function(){this.setAttributeNS(e.space,e.local,n)}}function Iw(e,n){return function(){var t=n.apply(this,arguments);t==null?this.removeAttribute(e):this.setAttribute(e,t)}}function Aw(e,n){return function(){var t=n.apply(this,arguments);t==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,t)}}function Ow(e,n){var t=Er(e);if(arguments.length<2){var o=this.node();return t.local?o.getAttributeNS(t.space,t.local):o.getAttribute(t)}return this.each((n==null?t.local?Ew:_w:typeof n=="function"?t.local?Aw:Iw:t.local?Tw:Cw)(t,n))}function td(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function Mw(e){return function(){this.style.removeProperty(e)}}function Dw(e,n,t){return function(){this.style.setProperty(e,n,t)}}function Pw(e,n,t){return function(){var o=n.apply(this,arguments);o==null?this.style.removeProperty(e):this.style.setProperty(e,o,t)}}function Lw(e,n,t){return arguments.length>1?this.each((n==null?Mw:typeof n=="function"?Pw:Dw)(e,n,t??"")):Bn(this.node(),e)}function Bn(e,n){return e.style.getPropertyValue(n)||td(e).getComputedStyle(e,null).getPropertyValue(n)}function Rw(e){return function(){delete this[e]}}function $w(e,n){return function(){this[e]=n}}function Hw(e,n){return function(){var t=n.apply(this,arguments);t==null?delete this[e]:this[e]=t}}function Vw(e,n){return arguments.length>1?this.each((n==null?Rw:typeof n=="function"?Hw:$w)(e,n)):this.node()[e]}function nd(e){return e.trim().split(/^|\s+/)}function ul(e){return e.classList||new od(e)}function od(e){this._node=e,this._names=nd(e.getAttribute("class")||"")}od.prototype={add:function(e){var n=this._names.indexOf(e);n<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var n=this._names.indexOf(e);n>=0&&(this._names.splice(n,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function rd(e,n){for(var t=ul(e),o=-1,r=n.length;++o<r;)t.add(n[o])}function id(e,n){for(var t=ul(e),o=-1,r=n.length;++o<r;)t.remove(n[o])}function Fw(e){return function(){rd(this,e)}}function zw(e){return function(){id(this,e)}}function Bw(e,n){return function(){(n.apply(this,arguments)?rd:id)(this,e)}}function jw(e,n){var t=nd(e+"");if(arguments.length<2){for(var o=ul(this.node()),r=-1,i=t.length;++r<i;)if(!o.contains(t[r]))return!1;return!0}return this.each((typeof n=="function"?Bw:n?Fw:zw)(t,n))}function Uw(){this.textContent=""}function Kw(e){return function(){this.textContent=e}}function qw(e){return function(){var n=e.apply(this,arguments);this.textContent=n??""}}function Yw(e){return arguments.length?this.each(e==null?Uw:(typeof e=="function"?qw:Kw)(e)):this.node().textContent}function Gw(){this.innerHTML=""}function Ww(e){return function(){this.innerHTML=e}}function Jw(e){return function(){var n=e.apply(this,arguments);this.innerHTML=n??""}}function Xw(e){return arguments.length?this.each(e==null?Gw:(typeof e=="function"?Jw:Ww)(e)):this.node().innerHTML}function Zw(){this.nextSibling&&this.parentNode.appendChild(this)}function Qw(){return this.each(Zw)}function eb(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function tb(){return this.each(eb)}function nb(e){var n=typeof e=="function"?e:Zu(e);return this.select(function(){return this.appendChild(n.apply(this,arguments))})}function ob(){return null}function rb(e,n){var t=typeof e=="function"?e:Zu(e),o=n==null?ob:typeof n=="function"?n:us(n);return this.select(function(){return this.insertBefore(t.apply(this,arguments),o.apply(this,arguments)||null)})}function ib(){var e=this.parentNode;e&&e.removeChild(this)}function sb(){return this.each(ib)}function ab(){var e=this.cloneNode(!1),n=this.parentNode;return n?n.insertBefore(e,this.nextSibling):e}function lb(){var e=this.cloneNode(!0),n=this.parentNode;return n?n.insertBefore(e,this.nextSibling):e}function cb(e){return this.select(e?lb:ab)}function ub(e){return arguments.length?this.property("__data__",e):this.node().__data__}function db(e){return function(n){e.call(this,n,this.__data__)}}function pb(e){return e.trim().split(/^|\s+/).map(function(n){var t="",o=n.indexOf(".");return o>=0&&(t=n.slice(o+1),n=n.slice(0,o)),{type:n,name:t}})}function fb(e){return function(){var n=this.__on;if(n){for(var t=0,o=-1,r=n.length,i;t<r;++t)i=n[t],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):n[++o]=i;++o?n.length=o:delete this.__on}}}function mb(e,n,t){return function(){var o=this.__on,r,i=db(n);if(o){for(var a=0,l=o.length;a<l;++a)if((r=o[a]).type===e.type&&r.name===e.name){this.removeEventListener(r.type,r.listener,r.options),this.addEventListener(r.type,r.listener=i,r.options=t),r.value=n;return}}this.addEventListener(e.type,i,t),r={type:e.type,name:e.name,value:n,listener:i,options:t},o?o.push(r):this.__on=[r]}}function hb(e,n,t){var o=pb(e+""),r,i=o.length,a;if(arguments.length<2){var l=this.node().__on;if(l){for(var u=0,d=l.length,f;u<d;++u)for(r=0,f=l[u];r<i;++r)if((a=o[r]).type===f.type&&a.name===f.name)return f.value}return}for(l=n?mb:fb,r=0;r<i;++r)this.each(l(o[r],n,t));return this}function sd(e,n,t){var o=td(e),r=o.CustomEvent;typeof r=="function"?r=new r(n,t):(r=o.document.createEvent("Event"),t?(r.initEvent(n,t.bubbles,t.cancelable),r.detail=t.detail):r.initEvent(n,!1,!1)),e.dispatchEvent(r)}function gb(e,n){return function(){return sd(this,e,n)}}function wb(e,n){return function(){return sd(this,e,n.apply(this,arguments))}}function bb(e,n){return this.each((typeof n=="function"?wb:gb)(e,n))}function*yb(){for(var e=this._groups,n=0,t=e.length;n<t;++n)for(var o=e[n],r=0,i=o.length,a;r<i;++r)(a=o[r])&&(yield a)}var ad=[null];function gt(e,n){this._groups=e,this._parents=n}function jn(){return new gt([[document.documentElement]],ad)}function vb(){return this}gt.prototype=jn.prototype={constructor:gt,select:qg,selectAll:Jg,selectChild:ew,selectChildren:rw,filter:iw,data:dw,enter:sw,exit:fw,join:mw,merge:hw,selection:vb,order:gw,sort:ww,call:yw,nodes:vw,node:xw,size:kw,empty:Sw,each:Nw,attr:Ow,style:Lw,property:Vw,classed:jw,text:Yw,html:Xw,raise:Qw,lower:tb,append:nb,insert:rb,remove:sb,clone:cb,datum:ub,on:hb,dispatch:bb,[Symbol.iterator]:yb};function rt(e){return typeof e=="string"?new gt([[document.querySelector(e)]],[document.documentElement]):new gt([[e]],ad)}var xb=0;function kb(){return new al}function al(){this._="@"+(++xb).toString(36)}al.prototype=kb.prototype={constructor:al,get:function(e){for(var n=this._;!(n in e);)if(!(e=e.parentNode))return;return e[n]},set:function(e,n){return e[this._]=n},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function Sb(e){let n;for(;n=e.sourceEvent;)e=n;return e}function dt(e,n){if(e=Sb(e),n===void 0&&(n=e.currentTarget),n){var t=n.ownerSVGElement||n;if(t.createSVGPoint){var o=t.createSVGPoint();return o.x=e.clientX,o.y=e.clientY,o=o.matrixTransform(n.getScreenCTM().inverse()),[o.x,o.y]}if(n.getBoundingClientRect){var r=n.getBoundingClientRect();return[e.clientX-r.left-n.clientLeft,e.clientY-r.top-n.clientTop]}}return[e.pageX,e.pageY]}var Nb={passive:!1},Cr={capture:!0,passive:!1};function dl(e){e.stopImmediatePropagation()}function vo(e){e.preventDefault(),e.stopImmediatePropagation()}function fl(e){var n=e.document.documentElement,t=rt(e).on("dragstart.drag",vo,Cr);"onselectstart"in n?t.on("selectstart.drag",vo,Cr):(n.__noselect=n.style.MozUserSelect,n.style.MozUserSelect="none")}function ml(e,n){var t=e.document.documentElement,o=rt(e).on("dragstart.drag",null);n&&(o.on("click.drag",vo,Cr),setTimeout(function(){o.on("click.drag",null)},0)),"onselectstart"in t?o.on("selectstart.drag",null):(t.style.MozUserSelect=t.__noselect,delete t.__noselect)}var ds=e=>()=>e;function pl(e,{sourceEvent:n,subject:t,target:o,identifier:r,active:i,x:a,y:l,dx:u,dy:d,dispatch:f}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:n,enumerable:!0,configurable:!0},subject:{value:t,enumerable:!0,configurable:!0},target:{value:o,enumerable:!0,configurable:!0},identifier:{value:r,enumerable:!0,configurable:!0},active:{value:i,enumerable:!0,configurable:!0},x:{value:a,enumerable:!0,configurable:!0},y:{value:l,enumerable:!0,configurable:!0},dx:{value:u,enumerable:!0,configurable:!0},dy:{value:d,enumerable:!0,configurable:!0},_:{value:f}})}pl.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function _b(e){return!e.ctrlKey&&!e.button}function Eb(){return this.parentNode}function Cb(e,n){return n??{x:e.x,y:e.y}}function Tb(){return navigator.maxTouchPoints||"ontouchstart"in this}function hl(){var e=_b,n=Eb,t=Cb,o=Tb,r={},i=zn("start","drag","end"),a=0,l,u,d,f,m=0;function p(S){S.on("mousedown.drag",h).filter(o).on("touchstart.drag",w).on("touchmove.drag",y,Nb).on("touchend.drag touchcancel.drag",C).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function h(S,_){if(!(f||!e.call(this,S,_))){var I=v(this,n.call(this,S,_),S,_,"mouse");I&&(rt(S.view).on("mousemove.drag",b,Cr).on("mouseup.drag",g,Cr),fl(S.view),dl(S),d=!1,l=S.clientX,u=S.clientY,I("start",S))}}function b(S){if(vo(S),!d){var _=S.clientX-l,I=S.clientY-u;d=_*_+I*I>m}r.mouse("drag",S)}function g(S){rt(S.view).on("mousemove.drag mouseup.drag",null),ml(S.view,d),vo(S),r.mouse("end",S)}function w(S,_){if(e.call(this,S,_)){var I=S.changedTouches,D=n.call(this,S,_),O=I.length,V,ne;for(V=0;V<O;++V)(ne=v(this,D,S,_,I[V].identifier,I[V]))&&(dl(S),ne("start",S,I[V]))}}function y(S){var _=S.changedTouches,I=_.length,D,O;for(D=0;D<I;++D)(O=r[_[D].identifier])&&(vo(S),O("drag",S,_[D]))}function C(S){var _=S.changedTouches,I=_.length,D,O;for(f&&clearTimeout(f),f=setTimeout(function(){f=null},500),D=0;D<I;++D)(O=r[_[D].identifier])&&(dl(S),O("end",S,_[D]))}function v(S,_,I,D,O,V){var ne=i.copy(),K=dt(V||I,_),ee,J,T;if((T=t.call(S,new pl("beforestart",{sourceEvent:I,target:p,identifier:O,active:a,x:K[0],y:K[1],dx:0,dy:0,dispatch:ne}),D))!=null)return ee=T.x-K[0]||0,J=T.y-K[1]||0,function L($,z,q){var Y=K,re;switch($){case"start":r[O]=L,re=a++;break;case"end":delete r[O],--a;case"drag":K=dt(q||z,_),re=a;break}ne.call($,S,new pl($,{sourceEvent:z,subject:T,target:p,identifier:O,active:re,x:K[0]+ee,y:K[1]+J,dx:K[0]-Y[0],dy:K[1]-Y[1],dispatch:ne}),D)}}return p.filter=function(S){return arguments.length?(e=typeof S=="function"?S:ds(!!S),p):e},p.container=function(S){return arguments.length?(n=typeof S=="function"?S:ds(S),p):n},p.subject=function(S){return arguments.length?(t=typeof S=="function"?S:ds(S),p):t},p.touchable=function(S){return arguments.length?(o=typeof S=="function"?S:ds(!!S),p):o},p.on=function(){var S=i.on.apply(i,arguments);return S===i?p:S},p.clickDistance=function(S){return arguments.length?(m=(S=+S)*S,p):Math.sqrt(m)},p}function No(e,n,t){e.prototype=n.prototype=t,t.constructor=e}function Ar(e,n){var t=Object.create(e.prototype);for(var o in n)t[o]=n[o];return t}function En(){}var Yn=.7,So=1/Yn,xo="\\s*([+-]?\\d+)\\s*",Tr="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Xt="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",Ib=/^#([0-9a-f]{3,8})$/,Ab=new RegExp(`^rgb\\(${xo},${xo},${xo}\\)$`),Ob=new RegExp(`^rgb\\(${Xt},${Xt},${Xt}\\)$`),Mb=new RegExp(`^rgba\\(${xo},${xo},${xo},${Tr}\\)$`),Db=new RegExp(`^rgba\\(${Xt},${Xt},${Xt},${Tr}\\)$`),Pb=new RegExp(`^hsl\\(${Tr},${Xt},${Xt}\\)$`),Lb=new RegExp(`^hsla\\(${Tr},${Xt},${Xt},${Tr}\\)$`),ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};No(En,un,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:cd,formatHex:cd,formatHex8:Rb,formatHsl:$b,formatRgb:ud,toString:ud});function cd(){return this.rgb().formatHex()}function Rb(){return this.rgb().formatHex8()}function $b(){return yd(this).formatHsl()}function ud(){return this.rgb().formatRgb()}function un(e){var n,t;return e=(e+"").trim().toLowerCase(),(n=Ib.exec(e))?(t=n[1].length,n=parseInt(n[1],16),t===6?dd(n):t===3?new et(n>>8&15|n>>4&240,n>>4&15|n&240,(n&15)<<4|n&15,1):t===8?ps(n>>24&255,n>>16&255,n>>8&255,(n&255)/255):t===4?ps(n>>12&15|n>>8&240,n>>8&15|n>>4&240,n>>4&15|n&240,((n&15)<<4|n&15)/255):null):(n=Ab.exec(e))?new et(n[1],n[2],n[3],1):(n=Ob.exec(e))?new et(n[1]*255/100,n[2]*255/100,n[3]*255/100,1):(n=Mb.exec(e))?ps(n[1],n[2],n[3],n[4]):(n=Db.exec(e))?ps(n[1]*255/100,n[2]*255/100,n[3]*255/100,n[4]):(n=Pb.exec(e))?md(n[1],n[2]/100,n[3]/100,1):(n=Lb.exec(e))?md(n[1],n[2]/100,n[3]/100,n[4]):ld.hasOwnProperty(e)?dd(ld[e]):e==="transparent"?new et(NaN,NaN,NaN,0):null}function dd(e){return new et(e>>16&255,e>>8&255,e&255,1)}function ps(e,n,t,o){return o<=0&&(e=n=t=NaN),new et(e,n,t,o)}function xl(e){return e instanceof En||(e=un(e)),e?(e=e.rgb(),new et(e.r,e.g,e.b,e.opacity)):new et}function Or(e,n,t,o){return arguments.length===1?xl(e):new et(e,n,t,o??1)}function et(e,n,t,o){this.r=+e,this.g=+n,this.b=+t,this.opacity=+o}No(et,Or,Ar(En,{brighter(e){return e=e==null?So:Math.pow(So,e),new et(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?Yn:Math.pow(Yn,e),new et(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new et(Kn(this.r),Kn(this.g),Kn(this.b),ms(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:pd,formatHex:pd,formatHex8:Hb,formatRgb:fd,toString:fd}));function pd(){return`#${Un(this.r)}${Un(this.g)}${Un(this.b)}`}function Hb(){return`#${Un(this.r)}${Un(this.g)}${Un(this.b)}${Un((isNaN(this.opacity)?1:this.opacity)*255)}`}function fd(){let e=ms(this.opacity);return`${e===1?"rgb(":"rgba("}${Kn(this.r)}, ${Kn(this.g)}, ${Kn(this.b)}${e===1?")":`, ${e})`}`}function ms(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function Kn(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function Un(e){return e=Kn(e),(e<16?"0":"")+e.toString(16)}function md(e,n,t,o){return o<=0?e=n=t=NaN:t<=0||t>=1?e=n=NaN:n<=0&&(e=NaN),new Ht(e,n,t,o)}function yd(e){if(e instanceof Ht)return new Ht(e.h,e.s,e.l,e.opacity);if(e instanceof En||(e=un(e)),!e)return new Ht;if(e instanceof Ht)return e;e=e.rgb();var n=e.r/255,t=e.g/255,o=e.b/255,r=Math.min(n,t,o),i=Math.max(n,t,o),a=NaN,l=i-r,u=(i+r)/2;return l?(n===i?a=(t-o)/l+(t<o)*6:t===i?a=(o-n)/l+2:a=(n-t)/l+4,l/=u<.5?i+r:2-i-r,a*=60):l=u>0&&u<1?0:a,new Ht(a,l,u,e.opacity)}function gs(e,n,t,o){return arguments.length===1?yd(e):new Ht(e,n,t,o??1)}function Ht(e,n,t,o){this.h=+e,this.s=+n,this.l=+t,this.opacity=+o}No(Ht,gs,Ar(En,{brighter(e){return e=e==null?So:Math.pow(So,e),new Ht(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Yn:Math.pow(Yn,e),new Ht(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,n=isNaN(e)||isNaN(this.s)?0:this.s,t=this.l,o=t+(t<.5?t:1-t)*n,r=2*t-o;return new et(gl(e>=240?e-240:e+120,r,o),gl(e,r,o),gl(e<120?e+240:e-120,r,o),this.opacity)},clamp(){return new Ht(hd(this.h),fs(this.s),fs(this.l),ms(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=ms(this.opacity);return`${e===1?"hsl(":"hsla("}${hd(this.h)}, ${fs(this.s)*100}%, ${fs(this.l)*100}%${e===1?")":`, ${e})`}`}}));function hd(e){return e=(e||0)%360,e<0?e+360:e}function fs(e){return Math.max(0,Math.min(1,e||0))}function gl(e,n,t){return(e<60?n+(t-n)*e/60:e<180?t:e<240?n+(t-n)*(240-e)/60:n)*255}var vd=Math.PI/180,xd=180/Math.PI,hs=18,kd=.96422,Sd=1,Nd=.82521,_d=4/29,ko=6/29,Ed=3*ko*ko,Vb=ko*ko*ko;function Cd(e){if(e instanceof Zt)return new Zt(e.l,e.a,e.b,e.opacity);if(e instanceof cn)return Id(e);e instanceof et||(e=xl(e));var n=vl(e.r),t=vl(e.g),o=vl(e.b),r=wl((.2225045*n+.7168786*t+.0606169*o)/Sd),i,a;return n===t&&t===o?i=a=r:(i=wl((.4360747*n+.3850649*t+.1430804*o)/kd),a=wl((.0139322*n+.0971045*t+.7141733*o)/Nd)),new Zt(116*r-16,500*(i-r),200*(r-a),e.opacity)}function Td(e,n,t,o){return arguments.length===1?Cd(e):new Zt(e,n,t,o??1)}function Zt(e,n,t,o){this.l=+e,this.a=+n,this.b=+t,this.opacity=+o}No(Zt,Td,Ar(En,{brighter(e){return new Zt(this.l+hs*(e??1),this.a,this.b,this.opacity)},darker(e){return new Zt(this.l-hs*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,n=isNaN(this.a)?e:e+this.a/500,t=isNaN(this.b)?e:e-this.b/200;return n=kd*bl(n),e=Sd*bl(e),t=Nd*bl(t),new et(yl(3.1338561*n-1.6168667*e-.4906146*t),yl(-.9787684*n+1.9161415*e+.033454*t),yl(.0719453*n-.2289914*e+1.4052427*t),this.opacity)}}));function wl(e){return e>Vb?Math.pow(e,1/3):e/Ed+_d}function bl(e){return e>ko?e*e*e:Ed*(e-_d)}function yl(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function vl(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function Fb(e){if(e instanceof cn)return new cn(e.h,e.c,e.l,e.opacity);if(e instanceof Zt||(e=Cd(e)),e.a===0&&e.b===0)return new cn(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var n=Math.atan2(e.b,e.a)*xd;return new cn(n<0?n+360:n,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function ws(e,n,t,o){return arguments.length===1?Fb(e):new cn(e,n,t,o??1)}function cn(e,n,t,o){this.h=+e,this.c=+n,this.l=+t,this.opacity=+o}function Id(e){if(isNaN(e.h))return new Zt(e.l,0,0,e.opacity);var n=e.h*vd;return new Zt(e.l,Math.cos(n)*e.c,Math.sin(n)*e.c,e.opacity)}No(cn,ws,Ar(En,{brighter(e){return new cn(this.h,this.c,this.l+hs*(e??1),this.opacity)},darker(e){return new cn(this.h,this.c,this.l-hs*(e??1),this.opacity)},rgb(){return Id(this).rgb()}}));var Ad=-.14861,kl=1.78277,Sl=-.29227,bs=-.90649,Ir=1.97294,gd=Ir*bs,wd=Ir*kl,bd=kl*Sl-bs*Ad;function zb(e){if(e instanceof qn)return new qn(e.h,e.s,e.l,e.opacity);e instanceof et||(e=xl(e));var n=e.r/255,t=e.g/255,o=e.b/255,r=(bd*o+gd*n-wd*t)/(bd+gd-wd),i=o-r,a=(Ir*(t-r)-Sl*i)/bs,l=Math.sqrt(a*a+i*i)/(Ir*r*(1-r)),u=l?Math.atan2(a,i)*xd-120:NaN;return new qn(u<0?u+360:u,l,r,e.opacity)}function ys(e,n,t,o){return arguments.length===1?zb(e):new qn(e,n,t,o??1)}function qn(e,n,t,o){this.h=+e,this.s=+n,this.l=+t,this.opacity=+o}No(qn,ys,Ar(En,{brighter(e){return e=e==null?So:Math.pow(So,e),new qn(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Yn:Math.pow(Yn,e),new qn(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*vd,n=+this.l,t=isNaN(this.s)?0:this.s*n*(1-n),o=Math.cos(e),r=Math.sin(e);return new et(255*(n+t*(Ad*o+kl*r)),255*(n+t*(Sl*o+bs*r)),255*(n+t*(Ir*o)),this.opacity)}}));function Dd(e,n,t,o,r){var i=e*e,a=i*e;return((1-3*e+3*i-a)*n+(4-6*i+3*a)*t+(1+3*e+3*i-3*a)*o+a*r)/6}function Bb(e){var n=e.length-1;return function(t){var o=t<=0?t=0:t>=1?(t=1,n-1):Math.floor(t*n),r=e[o],i=e[o+1],a=o>0?e[o-1]:2*r-i,l=o<n-1?e[o+2]:2*i-r;return Dd((t-o/n)*n,a,r,i,l)}}function jb(e){var n=e.length;return function(t){var o=Math.floor(((t%=1)<0?++t:t)*n),r=e[(o+n-1)%n],i=e[o%n],a=e[(o+1)%n],l=e[(o+2)%n];return Dd((t-o/n)*n,r,i,a,l)}}var xs=e=>()=>e;function Pd(e,n){return function(t){return e+t*n}}function Ub(e,n,t){return e=Math.pow(e,t),n=Math.pow(n,t)-e,t=1/t,function(o){return Math.pow(e+o*n,t)}}function Cl(e,n){var t=n-e;return t?Pd(e,t>180||t<-180?t-360*Math.round(t/360):t):xs(isNaN(e)?n:e)}function Kb(e){return(e=+e)==1?pt:function(n,t){return t-n?Ub(n,t,e):xs(isNaN(n)?t:n)}}function pt(e,n){var t=n-e;return t?Pd(e,t):xs(isNaN(e)?n:e)}var Mr=(function e(n){var t=Kb(n);function o(r,i){var a=t((r=Or(r)).r,(i=Or(i)).r),l=t(r.g,i.g),u=t(r.b,i.b),d=pt(r.opacity,i.opacity);return function(f){return r.r=a(f),r.g=l(f),r.b=u(f),r.opacity=d(f),r+""}}return o.gamma=e,o})(1);function Ld(e){return function(n){var t=n.length,o=new Array(t),r=new Array(t),i=new Array(t),a,l;for(a=0;a<t;++a)l=Or(n[a]),o[a]=l.r||0,r[a]=l.g||0,i[a]=l.b||0;return o=e(o),r=e(r),i=e(i),l.opacity=1,function(u){return l.r=o(u),l.g=r(u),l.b=i(u),l+""}}}var XC=Ld(Bb),ZC=Ld(jb);function qb(e,n){n||(n=[]);var t=e?Math.min(n.length,e.length):0,o=n.slice(),r;return function(i){for(r=0;r<t;++r)o[r]=e[r]*(1-i)+n[r]*i;return o}}function Yb(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Gb(e,n){var t=n?n.length:0,o=e?Math.min(t,e.length):0,r=new Array(o),i=new Array(t),a;for(a=0;a<o;++a)r[a]=_o(e[a],n[a]);for(;a<t;++a)i[a]=n[a];return function(l){for(a=0;a<o;++a)i[a]=r[a](l);return i}}function Wb(e,n){var t=new Date;return e=+e,n=+n,function(o){return t.setTime(e*(1-o)+n*o),t}}function Vt(e,n){return e=+e,n=+n,function(t){return e*(1-t)+n*t}}function Jb(e,n){var t={},o={},r;(e===null||typeof e!="object")&&(e={}),(n===null||typeof n!="object")&&(n={});for(r in n)r in e?t[r]=_o(e[r],n[r]):o[r]=n[r];return function(i){for(r in t)o[r]=t[r](i);return o}}var _l=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Nl=new RegExp(_l.source,"g");function Xb(e){return function(){return e}}function Zb(e){return function(n){return e(n)+""}}function Tl(e,n){var t=_l.lastIndex=Nl.lastIndex=0,o,r,i,a=-1,l=[],u=[];for(e=e+"",n=n+"";(o=_l.exec(e))&&(r=Nl.exec(n));)(i=r.index)>t&&(i=n.slice(t,i),l[a]?l[a]+=i:l[++a]=i),(o=o[0])===(r=r[0])?l[a]?l[a]+=r:l[++a]=r:(l[++a]=null,u.push({i:a,x:Vt(o,r)})),t=Nl.lastIndex;return t<n.length&&(i=n.slice(t),l[a]?l[a]+=i:l[++a]=i),l.length<2?u[0]?Zb(u[0].x):Xb(n):(n=u.length,function(d){for(var f=0,m;f<n;++f)l[(m=u[f]).i]=m.x(d);return l.join("")})}function _o(e,n){var t=typeof n,o;return n==null||t==="boolean"?xs(n):(t==="number"?Vt:t==="string"?(o=un(n))?(n=o,Mr):Tl:n instanceof un?Mr:n instanceof Date?Wb:Yb(n)?qb:Array.isArray(n)?Gb:typeof n.valueOf!="function"&&typeof n.toString!="function"||isNaN(n)?Jb:Vt)(e,n)}var Od=180/Math.PI,El={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function Rd(e,n,t,o,r,i){var a,l,u;return(a=Math.sqrt(e*e+n*n))&&(e/=a,n/=a),(u=e*t+n*o)&&(t-=e*u,o-=n*u),(l=Math.sqrt(t*t+o*o))&&(t/=l,o/=l,u/=l),e*o<n*t&&(e=-e,n=-n,u=-u,a=-a),{translateX:r,translateY:i,rotate:Math.atan2(n,e)*Od,skewX:Math.atan(u)*Od,scaleX:a,scaleY:l}}var vs;function Qb(e){let n=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return n.isIdentity?El:Rd(n.a,n.b,n.c,n.d,n.e,n.f)}function ey(e){return e==null||(vs||(vs=document.createElementNS("http://www.w3.org/2000/svg","g")),vs.setAttribute("transform",e),!(e=vs.transform.baseVal.consolidate()))?El:(e=e.matrix,Rd(e.a,e.b,e.c,e.d,e.e,e.f))}function $d(e,n,t,o){function r(d){return d.length?d.pop()+" ":""}function i(d,f,m,p,h,b){if(d!==m||f!==p){var g=h.push("translate(",null,n,null,t);b.push({i:g-4,x:Vt(d,m)},{i:g-2,x:Vt(f,p)})}else(m||p)&&h.push("translate("+m+n+p+t)}function a(d,f,m,p){d!==f?(d-f>180?f+=360:f-d>180&&(d+=360),p.push({i:m.push(r(m)+"rotate(",null,o)-2,x:Vt(d,f)})):f&&m.push(r(m)+"rotate("+f+o)}function l(d,f,m,p){d!==f?p.push({i:m.push(r(m)+"skewX(",null,o)-2,x:Vt(d,f)}):f&&m.push(r(m)+"skewX("+f+o)}function u(d,f,m,p,h,b){if(d!==m||f!==p){var g=h.push(r(h)+"scale(",null,",",null,")");b.push({i:g-4,x:Vt(d,m)},{i:g-2,x:Vt(f,p)})}else(m!==1||p!==1)&&h.push(r(h)+"scale("+m+","+p+")")}return function(d,f){var m=[],p=[];return d=e(d),f=e(f),i(d.translateX,d.translateY,f.translateX,f.translateY,m,p),a(d.rotate,f.rotate,m,p),l(d.skewX,f.skewX,m,p),u(d.scaleX,d.scaleY,f.scaleX,f.scaleY,m,p),d=f=null,function(h){for(var b=-1,g=p.length,w;++b<g;)m[(w=p[b]).i]=w.x(h);return m.join("")}}}var Hd=$d(Qb,"px, ","px)","deg)"),Vd=$d(ey,", ",")",")"),ty=1e-12;function Md(e){return((e=Math.exp(e))+1/e)/2}function ny(e){return((e=Math.exp(e))-1/e)/2}function oy(e){return((e=Math.exp(2*e))-1)/(e+1)}var Eo=(function e(n,t,o){function r(i,a){var l=i[0],u=i[1],d=i[2],f=a[0],m=a[1],p=a[2],h=f-l,b=m-u,g=h*h+b*b,w,y;if(g<ty)y=Math.log(p/d)/n,w=function(D){return[l+D*h,u+D*b,d*Math.exp(n*D*y)]};else{var C=Math.sqrt(g),v=(p*p-d*d+o*g)/(2*d*t*C),S=(p*p-d*d-o*g)/(2*p*t*C),_=Math.log(Math.sqrt(v*v+1)-v),I=Math.log(Math.sqrt(S*S+1)-S);y=(I-_)/n,w=function(D){var O=D*y,V=Md(_),ne=d/(t*C)*(V*oy(n*O+_)-ny(_));return[l+ne*h,u+ne*b,d*V/Md(n*O+_)]}}return w.duration=Math.abs(y)*1e3*n/Math.SQRT2,w}return r.rho=function(i){var a=Math.max(.001,+i),l=a*a,u=l*l;return e(a,l,u)},r})(Math.SQRT2,2,4);function Fd(e){return function(n,t){var o=e((n=gs(n)).h,(t=gs(t)).h),r=pt(n.s,t.s),i=pt(n.l,t.l),a=pt(n.opacity,t.opacity);return function(l){return n.h=o(l),n.s=r(l),n.l=i(l),n.opacity=a(l),n+""}}}var QC=Fd(Cl),eT=Fd(pt);function zd(e){return function(n,t){var o=e((n=ws(n)).h,(t=ws(t)).h),r=pt(n.c,t.c),i=pt(n.l,t.l),a=pt(n.opacity,t.opacity);return function(l){return n.h=o(l),n.c=r(l),n.l=i(l),n.opacity=a(l),n+""}}}var tT=zd(Cl),nT=zd(pt);function Bd(e){return(function n(t){t=+t;function o(r,i){var a=e((r=ys(r)).h,(i=ys(i)).h),l=pt(r.s,i.s),u=pt(r.l,i.l),d=pt(r.opacity,i.opacity);return function(f){return r.h=a(f),r.s=l(f),r.l=u(Math.pow(f,t)),r.opacity=d(f),r+""}}return o.gamma=n,o})(1)}var oT=Bd(Cl),rT=Bd(pt);var Co=0,Pr=0,Dr=0,Ud=1e3,ks,Lr,Ss=0,Gn=0,_s=0,Rr=typeof performance=="object"&&performance.now?performance:Date,Kd=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function Es(){return Gn||(Kd(ry),Gn=Rr.now()+_s)}function ry(){Gn=0}function Ns(){this._call=this._time=this._next=null}Ns.prototype=Al.prototype={constructor:Ns,restart:function(e,n,t){if(typeof e!="function")throw new TypeError("callback is not a function");t=(t==null?Es():+t)+(n==null?0:+n),!this._next&&Lr!==this&&(Lr?Lr._next=this:ks=this,Lr=this),this._call=e,this._time=t,Il()},stop:function(){this._call&&(this._call=null,this._time=1/0,Il())}};function Al(e,n,t){var o=new Ns;return o.restart(e,n,t),o}function iy(){Es(),++Co;for(var e=ks,n;e;)(n=Gn-e._time)>=0&&e._call.call(void 0,n),e=e._next;--Co}function jd(){Gn=(Ss=Rr.now())+_s,Co=Pr=0;try{iy()}finally{Co=0,ay(),Gn=0}}function sy(){var e=Rr.now(),n=e-Ss;n>Ud&&(_s-=n,Ss=e)}function ay(){for(var e,n=ks,t,o=1/0;n;)n._call?(o>n._time&&(o=n._time),e=n,n=n._next):(t=n._next,n._next=null,n=e?e._next=t:ks=t);Lr=e,Il(o)}function Il(e){if(!Co){Pr&&(Pr=clearTimeout(Pr));var n=e-Gn;n>24?(e<1/0&&(Pr=setTimeout(jd,Math.ceil(e-Rr.now()-_s)+1)),Dr&&(Dr=clearInterval(Dr))):(Dr||(Ss=Rr.now(),Dr=setInterval(sy,Ud)),Co=1,Kd(jd))}}function Ol(e,n,t){var o=new Ns;return n=n==null?0:+n,o.restart(r=>{o.stop(),e(r+n)},n,t),o}function Yd(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var Ml=3,aT=(function e(n){n=+n;function t(o){return Math.pow(o,n)}return t.exponent=e,t})(Ml),lT=(function e(n){n=+n;function t(o){return 1-Math.pow(1-o,n)}return t.exponent=e,t})(Ml),cT=(function e(n){n=+n;function t(o){return((o*=2)<=1?Math.pow(o,n):2-Math.pow(2-o,n))/2}return t.exponent=e,t})(Ml),ly=Math.PI,uT=ly/2;function Cs(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var qd=4/11,dT=6/11,pT=8/11,fT=3/4,mT=9/11,hT=10/11,gT=15/16,wT=21/22,bT=63/64,yT=1/qd/qd;var Dl=1.70158,vT=(function e(n){n=+n;function t(o){return(o=+o)*o*(n*(o-1)+o)}return t.overshoot=e,t})(Dl),xT=(function e(n){n=+n;function t(o){return--o*o*((o+1)*n+o)+1}return t.overshoot=e,t})(Dl),kT=(function e(n){n=+n;function t(o){return((o*=2)<1?o*o*((n+1)*o-n):(o-=2)*o*((n+1)*o+n)+2)/2}return t.overshoot=e,t})(Dl),To=2*Math.PI,Pl=1,Ll=.3,ST=(function e(n,t){var o=Math.asin(1/(n=Math.max(1,n)))*(t/=To);function r(i){return n*Cs(- --i)*Math.sin((o-i)/t)}return r.amplitude=function(i){return e(i,t*To)},r.period=function(i){return e(n,i)},r})(Pl,Ll),NT=(function e(n,t){var o=Math.asin(1/(n=Math.max(1,n)))*(t/=To);function r(i){return 1-n*Cs(i=+i)*Math.sin((i+o)/t)}return r.amplitude=function(i){return e(i,t*To)},r.period=function(i){return e(n,i)},r})(Pl,Ll),_T=(function e(n,t){var o=Math.asin(1/(n=Math.max(1,n)))*(t/=To);function r(i){return((i=i*2-1)<0?n*Cs(-i)*Math.sin((o-i)/t):2-n*Cs(i)*Math.sin((o+i)/t))/2}return r.amplitude=function(i){return e(i,t*To)},r.period=function(i){return e(n,i)},r})(Pl,Ll);var cy=zn("start","end","cancel","interrupt"),uy=[],Jd=0,Gd=1,Rl=2,Ts=3,Wd=4,$l=5,Is=6;function As(e,n,t,o,r,i){var a=e.__transition;if(!a)e.__transition={};else if(t in a)return;dy(e,t,{name:n,index:o,group:r,on:cy,tween:uy,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:Jd})}function Hl(e,n){var t=Ft(e,n);if(t.state>Jd)throw new Error("too late; already scheduled");return t}function Qt(e,n){var t=Ft(e,n);if(t.state>Ts)throw new Error("too late; already running");return t}function Ft(e,n){var t=e.__transition;if(!t||!(t=t[n]))throw new Error("transition not found");return t}function dy(e,n,t){var o=e.__transition,r;o[n]=t,t.timer=Al(i,0,t.time);function i(d){t.state=Gd,t.timer.restart(a,t.delay,t.time),t.delay<=d&&a(d-t.delay)}function a(d){var f,m,p,h;if(t.state!==Gd)return u();for(f in o)if(h=o[f],h.name===t.name){if(h.state===Ts)return Ol(a);h.state===Wd?(h.state=Is,h.timer.stop(),h.on.call("interrupt",e,e.__data__,h.index,h.group),delete o[f]):+f<n&&(h.state=Is,h.timer.stop(),h.on.call("cancel",e,e.__data__,h.index,h.group),delete o[f])}if(Ol(function(){t.state===Ts&&(t.state=Wd,t.timer.restart(l,t.delay,t.time),l(d))}),t.state=Rl,t.on.call("start",e,e.__data__,t.index,t.group),t.state===Rl){for(t.state=Ts,r=new Array(p=t.tween.length),f=0,m=-1;f<p;++f)(h=t.tween[f].value.call(e,e.__data__,t.index,t.group))&&(r[++m]=h);r.length=m+1}}function l(d){for(var f=d<t.duration?t.ease.call(null,d/t.duration):(t.timer.restart(u),t.state=$l,1),m=-1,p=r.length;++m<p;)r[m].call(e,f);t.state===$l&&(t.on.call("end",e,e.__data__,t.index,t.group),u())}function u(){t.state=Is,t.timer.stop(),delete o[n];for(var d in o)return;delete e.__transition}}function $r(e,n){var t=e.__transition,o,r,i=!0,a;if(t){n=n==null?null:n+"";for(a in t){if((o=t[a]).name!==n){i=!1;continue}r=o.state>Rl&&o.state<$l,o.state=Is,o.timer.stop(),o.on.call(r?"interrupt":"cancel",e,e.__data__,o.index,o.group),delete t[a]}i&&delete e.__transition}}function py(e){return this.each(function(){$r(this,e)})}function fy(e,n){var t,o;return function(){var r=Qt(this,e),i=r.tween;if(i!==t){o=t=i;for(var a=0,l=o.length;a<l;++a)if(o[a].name===n){o=o.slice(),o.splice(a,1);break}}r.tween=o}}function my(e,n,t){var o,r;if(typeof t!="function")throw new Error;return function(){var i=Qt(this,e),a=i.tween;if(a!==o){r=(o=a).slice();for(var l={name:n,value:t},u=0,d=r.length;u<d;++u)if(r[u].name===n){r[u]=l;break}u===d&&r.push(l)}i.tween=r}}function hy(e,n){var t=this._id;if(e+="",arguments.length<2){for(var o=Ft(this.node(),t).tween,r=0,i=o.length,a;r<i;++r)if((a=o[r]).name===e)return a.value;return null}return this.each((n==null?fy:my)(t,e,n))}function Vl(e,n,t){var o=e._id;return e.each(function(){var r=Qt(this,o);(r.value||(r.value={}))[n]=t.apply(this,arguments)}),function(r){return Ft(r,o).value[n]}}function Xd(e,n){var t;return(typeof n=="number"?Vt:n instanceof un?Mr:(t=un(n))?(n=t,Mr):Tl)(e,n)}function gy(e){return function(){this.removeAttribute(e)}}function wy(e){return function(){this.removeAttributeNS(e.space,e.local)}}function by(e,n,t){var o,r=t+"",i;return function(){var a=this.getAttribute(e);return a===r?null:a===o?i:i=n(o=a,t)}}function yy(e,n,t){var o,r=t+"",i;return function(){var a=this.getAttributeNS(e.space,e.local);return a===r?null:a===o?i:i=n(o=a,t)}}function vy(e,n,t){var o,r,i;return function(){var a,l=t(this),u;return l==null?void this.removeAttribute(e):(a=this.getAttribute(e),u=l+"",a===u?null:a===o&&u===r?i:(r=u,i=n(o=a,l)))}}function xy(e,n,t){var o,r,i;return function(){var a,l=t(this),u;return l==null?void this.removeAttributeNS(e.space,e.local):(a=this.getAttributeNS(e.space,e.local),u=l+"",a===u?null:a===o&&u===r?i:(r=u,i=n(o=a,l)))}}function ky(e,n){var t=Er(e),o=t==="transform"?Vd:Xd;return this.attrTween(e,typeof n=="function"?(t.local?xy:vy)(t,o,Vl(this,"attr."+e,n)):n==null?(t.local?wy:gy)(t):(t.local?yy:by)(t,o,n))}function Sy(e,n){return function(t){this.setAttribute(e,n.call(this,t))}}function Ny(e,n){return function(t){this.setAttributeNS(e.space,e.local,n.call(this,t))}}function _y(e,n){var t,o;function r(){var i=n.apply(this,arguments);return i!==o&&(t=(o=i)&&Ny(e,i)),t}return r._value=n,r}function Ey(e,n){var t,o;function r(){var i=n.apply(this,arguments);return i!==o&&(t=(o=i)&&Sy(e,i)),t}return r._value=n,r}function Cy(e,n){var t="attr."+e;if(arguments.length<2)return(t=this.tween(t))&&t._value;if(n==null)return this.tween(t,null);if(typeof n!="function")throw new Error;var o=Er(e);return this.tween(t,(o.local?_y:Ey)(o,n))}function Ty(e,n){return function(){Hl(this,e).delay=+n.apply(this,arguments)}}function Iy(e,n){return n=+n,function(){Hl(this,e).delay=n}}function Ay(e){var n=this._id;return arguments.length?this.each((typeof e=="function"?Ty:Iy)(n,e)):Ft(this.node(),n).delay}function Oy(e,n){return function(){Qt(this,e).duration=+n.apply(this,arguments)}}function My(e,n){return n=+n,function(){Qt(this,e).duration=n}}function Dy(e){var n=this._id;return arguments.length?this.each((typeof e=="function"?Oy:My)(n,e)):Ft(this.node(),n).duration}function Py(e,n){if(typeof n!="function")throw new Error;return function(){Qt(this,e).ease=n}}function Ly(e){var n=this._id;return arguments.length?this.each(Py(n,e)):Ft(this.node(),n).ease}function Ry(e,n){return function(){var t=n.apply(this,arguments);if(typeof t!="function")throw new Error;Qt(this,e).ease=t}}function $y(e){if(typeof e!="function")throw new Error;return this.each(Ry(this._id,e))}function Hy(e){typeof e!="function"&&(e=cl(e));for(var n=this._groups,t=n.length,o=new Array(t),r=0;r<t;++r)for(var i=n[r],a=i.length,l=o[r]=[],u,d=0;d<a;++d)(u=i[d])&&e.call(u,u.__data__,d,i)&&l.push(u);return new pn(o,this._parents,this._name,this._id)}function Vy(e){if(e._id!==this._id)throw new Error;for(var n=this._groups,t=e._groups,o=n.length,r=t.length,i=Math.min(o,r),a=new Array(o),l=0;l<i;++l)for(var u=n[l],d=t[l],f=u.length,m=a[l]=new Array(f),p,h=0;h<f;++h)(p=u[h]||d[h])&&(m[h]=p);for(;l<o;++l)a[l]=n[l];return new pn(a,this._parents,this._name,this._id)}function Fy(e){return(e+"").trim().split(/^|\s+/).every(function(n){var t=n.indexOf(".");return t>=0&&(n=n.slice(0,t)),!n||n==="start"})}function zy(e,n,t){var o,r,i=Fy(n)?Hl:Qt;return function(){var a=i(this,e),l=a.on;l!==o&&(r=(o=l).copy()).on(n,t),a.on=r}}function By(e,n){var t=this._id;return arguments.length<2?Ft(this.node(),t).on.on(e):this.each(zy(t,e,n))}function jy(e){return function(){var n=this.parentNode;for(var t in this.__transition)if(+t!==e)return;n&&n.removeChild(this)}}function Uy(){return this.on("end.remove",jy(this._id))}function Ky(e){var n=this._name,t=this._id;typeof e!="function"&&(e=us(e));for(var o=this._groups,r=o.length,i=new Array(r),a=0;a<r;++a)for(var l=o[a],u=l.length,d=i[a]=new Array(u),f,m,p=0;p<u;++p)(f=l[p])&&(m=e.call(f,f.__data__,p,l))&&("__data__"in f&&(m.__data__=f.__data__),d[p]=m,As(d[p],n,t,p,d,Ft(f,t)));return new pn(i,this._parents,n,t)}function qy(e){var n=this._name,t=this._id;typeof e!="function"&&(e=ll(e));for(var o=this._groups,r=o.length,i=[],a=[],l=0;l<r;++l)for(var u=o[l],d=u.length,f,m=0;m<d;++m)if(f=u[m]){for(var p=e.call(f,f.__data__,m,u),h,b=Ft(f,t),g=0,w=p.length;g<w;++g)(h=p[g])&&As(h,n,t,g,p,b);i.push(p),a.push(f)}return new pn(i,a,n,t)}var Yy=jn.prototype.constructor;function Gy(){return new Yy(this._groups,this._parents)}function Wy(e,n){var t,o,r;return function(){var i=Bn(this,e),a=(this.style.removeProperty(e),Bn(this,e));return i===a?null:i===t&&a===o?r:r=n(t=i,o=a)}}function Zd(e){return function(){this.style.removeProperty(e)}}function Jy(e,n,t){var o,r=t+"",i;return function(){var a=Bn(this,e);return a===r?null:a===o?i:i=n(o=a,t)}}function Xy(e,n,t){var o,r,i;return function(){var a=Bn(this,e),l=t(this),u=l+"";return l==null&&(u=l=(this.style.removeProperty(e),Bn(this,e))),a===u?null:a===o&&u===r?i:(r=u,i=n(o=a,l))}}function Zy(e,n){var t,o,r,i="style."+n,a="end."+i,l;return function(){var u=Qt(this,e),d=u.on,f=u.value[i]==null?l||(l=Zd(n)):void 0;(d!==t||r!==f)&&(o=(t=d).copy()).on(a,r=f),u.on=o}}function Qy(e,n,t){var o=(e+="")=="transform"?Hd:Xd;return n==null?this.styleTween(e,Wy(e,o)).on("end.style."+e,Zd(e)):typeof n=="function"?this.styleTween(e,Xy(e,o,Vl(this,"style."+e,n))).each(Zy(this._id,e)):this.styleTween(e,Jy(e,o,n),t).on("end.style."+e,null)}function ev(e,n,t){return function(o){this.style.setProperty(e,n.call(this,o),t)}}function tv(e,n,t){var o,r;function i(){var a=n.apply(this,arguments);return a!==r&&(o=(r=a)&&ev(e,a,t)),o}return i._value=n,i}function nv(e,n,t){var o="style."+(e+="");if(arguments.length<2)return(o=this.tween(o))&&o._value;if(n==null)return this.tween(o,null);if(typeof n!="function")throw new Error;return this.tween(o,tv(e,n,t??""))}function ov(e){return function(){this.textContent=e}}function rv(e){return function(){var n=e(this);this.textContent=n??""}}function iv(e){return this.tween("text",typeof e=="function"?rv(Vl(this,"text",e)):ov(e==null?"":e+""))}function sv(e){return function(n){this.textContent=e.call(this,n)}}function av(e){var n,t;function o(){var r=e.apply(this,arguments);return r!==t&&(n=(t=r)&&sv(r)),n}return o._value=e,o}function lv(e){var n="text";if(arguments.length<1)return(n=this.tween(n))&&n._value;if(e==null)return this.tween(n,null);if(typeof e!="function")throw new Error;return this.tween(n,av(e))}function cv(){for(var e=this._name,n=this._id,t=Qd(),o=this._groups,r=o.length,i=0;i<r;++i)for(var a=o[i],l=a.length,u,d=0;d<l;++d)if(u=a[d]){var f=Ft(u,n);As(u,e,t,d,a,{time:f.time+f.delay+f.duration,delay:0,duration:f.duration,ease:f.ease})}return new pn(o,this._parents,e,t)}function uv(){var e,n,t=this,o=t._id,r=t.size();return new Promise(function(i,a){var l={value:a},u={value:function(){--r===0&&i()}};t.each(function(){var d=Qt(this,o),f=d.on;f!==e&&(n=(e=f).copy(),n._.cancel.push(l),n._.interrupt.push(l),n._.end.push(u)),d.on=n}),r===0&&i()})}var dv=0;function pn(e,n,t,o){this._groups=e,this._parents=n,this._name=t,this._id=o}function pv(e){return jn().transition(e)}function Qd(){return++dv}var dn=jn.prototype;pn.prototype=pv.prototype={constructor:pn,select:Ky,selectAll:qy,selectChild:dn.selectChild,selectChildren:dn.selectChildren,filter:Hy,merge:Vy,selection:Gy,transition:cv,call:dn.call,nodes:dn.nodes,node:dn.node,size:dn.size,empty:dn.empty,each:dn.each,on:By,attr:ky,attrTween:Cy,style:Qy,styleTween:nv,text:iv,textTween:lv,remove:Uy,tween:hy,delay:Ay,duration:Dy,ease:Ly,easeVarying:$y,end:uv,[Symbol.iterator]:dn[Symbol.iterator]};var fv={time:null,delay:0,duration:250,ease:Yd};function mv(e,n){for(var t;!(t=e.__transition)||!(t=t[n]);)if(!(e=e.parentNode))throw new Error(`transition ${n} not found`);return t}function hv(e){var n,t;e instanceof pn?(n=e._id,e=e._name):(n=Qd(),(t=fv).time=Es(),e=e==null?null:e+"");for(var o=this._groups,r=o.length,i=0;i<r;++i)for(var a=o[i],l=a.length,u,d=0;d<l;++d)(u=a[d])&&As(u,e,n,d,a,t||mv(u,n));return new pn(o,this._parents,e,n)}jn.prototype.interrupt=py;jn.prototype.transition=hv;var Os=e=>()=>e;function gv(e,{sourceEvent:n,target:t,transform:o,dispatch:r}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:n,enumerable:!0,configurable:!0},target:{value:t,enumerable:!0,configurable:!0},transform:{value:o,enumerable:!0,configurable:!0},_:{value:r}})}function fn(e,n,t){this.k=e,this.x=n,this.y=t}fn.prototype={constructor:fn,scale:function(e){return e===1?this:new fn(this.k*e,this.x,this.y)},translate:function(e,n){return e===0&n===0?this:new fn(this.k,this.x+this.k*e,this.y+this.k*n)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var Vr=new fn(1,0,0);zl.prototype=fn.prototype;function zl(e){for(;!e.__zoom;)if(!(e=e.parentNode))return Vr;return e.__zoom}function Fl(e){e.stopImmediatePropagation()}function Hr(e){e.preventDefault(),e.stopImmediatePropagation()}function wv(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function bv(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function ep(){return this.__zoom||Vr}function yv(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function vv(){return navigator.maxTouchPoints||"ontouchstart"in this}function xv(e,n,t){var o=e.invertX(n[0][0])-t[0][0],r=e.invertX(n[1][0])-t[1][0],i=e.invertY(n[0][1])-t[0][1],a=e.invertY(n[1][1])-t[1][1];return e.translate(r>o?(o+r)/2:Math.min(0,o)||Math.max(0,r),a>i?(i+a)/2:Math.min(0,i)||Math.max(0,a))}function Bl(){var e=wv,n=bv,t=xv,o=yv,r=vv,i=[0,1/0],a=[[-1/0,-1/0],[1/0,1/0]],l=250,u=Eo,d=zn("start","zoom","end"),f,m,p,h=500,b=150,g=0,w=10;function y(T){T.property("__zoom",ep).on("wheel.zoom",O,{passive:!1}).on("mousedown.zoom",V).on("dblclick.zoom",ne).filter(r).on("touchstart.zoom",K).on("touchmove.zoom",ee).on("touchend.zoom touchcancel.zoom",J).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}y.transform=function(T,L,$,z){var q=T.selection?T.selection():T;q.property("__zoom",ep),T!==q?_(T,L,$,z):q.interrupt().each(function(){I(this,arguments).event(z).start().zoom(null,typeof L=="function"?L.apply(this,arguments):L).end()})},y.scaleBy=function(T,L,$,z){y.scaleTo(T,function(){var q=this.__zoom.k,Y=typeof L=="function"?L.apply(this,arguments):L;return q*Y},$,z)},y.scaleTo=function(T,L,$,z){y.transform(T,function(){var q=n.apply(this,arguments),Y=this.__zoom,re=$==null?S(q):typeof $=="function"?$.apply(this,arguments):$,oe=Y.invert(re),le=typeof L=="function"?L.apply(this,arguments):L;return t(v(C(Y,le),re,oe),q,a)},$,z)},y.translateBy=function(T,L,$,z){y.transform(T,function(){return t(this.__zoom.translate(typeof L=="function"?L.apply(this,arguments):L,typeof $=="function"?$.apply(this,arguments):$),n.apply(this,arguments),a)},null,z)},y.translateTo=function(T,L,$,z,q){y.transform(T,function(){var Y=n.apply(this,arguments),re=this.__zoom,oe=z==null?S(Y):typeof z=="function"?z.apply(this,arguments):z;return t(Vr.translate(oe[0],oe[1]).scale(re.k).translate(typeof L=="function"?-L.apply(this,arguments):-L,typeof $=="function"?-$.apply(this,arguments):-$),Y,a)},z,q)};function C(T,L){return L=Math.max(i[0],Math.min(i[1],L)),L===T.k?T:new fn(L,T.x,T.y)}function v(T,L,$){var z=L[0]-$[0]*T.k,q=L[1]-$[1]*T.k;return z===T.x&&q===T.y?T:new fn(T.k,z,q)}function S(T){return[(+T[0][0]+ +T[1][0])/2,(+T[0][1]+ +T[1][1])/2]}function _(T,L,$,z){T.on("start.zoom",function(){I(this,arguments).event(z).start()}).on("interrupt.zoom end.zoom",function(){I(this,arguments).event(z).end()}).tween("zoom",function(){var q=this,Y=arguments,re=I(q,Y).event(z),oe=n.apply(q,Y),le=$==null?S(oe):typeof $=="function"?$.apply(q,Y):$,ke=Math.max(oe[1][0]-oe[0][0],oe[1][1]-oe[0][1]),ue=q.__zoom,xe=typeof L=="function"?L.apply(q,Y):L,Ne=u(ue.invert(le).concat(ke/ue.k),xe.invert(le).concat(ke/xe.k));return function(ge){if(ge===1)ge=xe;else{var Z=Ne(ge),ae=ke/Z[2];ge=new fn(ae,le[0]-Z[0]*ae,le[1]-Z[1]*ae)}re.zoom(null,ge)}})}function I(T,L,$){return!$&&T.__zooming||new D(T,L)}function D(T,L){this.that=T,this.args=L,this.active=0,this.sourceEvent=null,this.extent=n.apply(T,L),this.taps=0}D.prototype={event:function(T){return T&&(this.sourceEvent=T),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(T,L){return this.mouse&&T!=="mouse"&&(this.mouse[1]=L.invert(this.mouse[0])),this.touch0&&T!=="touch"&&(this.touch0[1]=L.invert(this.touch0[0])),this.touch1&&T!=="touch"&&(this.touch1[1]=L.invert(this.touch1[0])),this.that.__zoom=L,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(T){var L=rt(this.that).datum();d.call(T,this.that,new gv(T,{sourceEvent:this.sourceEvent,target:y,transform:this.that.__zoom,dispatch:d}),L)}};function O(T,...L){if(!e.apply(this,arguments))return;var $=I(this,L).event(T),z=this.__zoom,q=Math.max(i[0],Math.min(i[1],z.k*Math.pow(2,o.apply(this,arguments)))),Y=dt(T);if($.wheel)($.mouse[0][0]!==Y[0]||$.mouse[0][1]!==Y[1])&&($.mouse[1]=z.invert($.mouse[0]=Y)),clearTimeout($.wheel);else{if(z.k===q)return;$.mouse=[Y,z.invert(Y)],$r(this),$.start()}Hr(T),$.wheel=setTimeout(re,b),$.zoom("mouse",t(v(C(z,q),$.mouse[0],$.mouse[1]),$.extent,a));function re(){$.wheel=null,$.end()}}function V(T,...L){if(p||!e.apply(this,arguments))return;var $=T.currentTarget,z=I(this,L,!0).event(T),q=rt(T.view).on("mousemove.zoom",le,!0).on("mouseup.zoom",ke,!0),Y=dt(T,$),re=T.clientX,oe=T.clientY;fl(T.view),Fl(T),z.mouse=[Y,this.__zoom.invert(Y)],$r(this),z.start();function le(ue){if(Hr(ue),!z.moved){var xe=ue.clientX-re,Ne=ue.clientY-oe;z.moved=xe*xe+Ne*Ne>g}z.event(ue).zoom("mouse",t(v(z.that.__zoom,z.mouse[0]=dt(ue,$),z.mouse[1]),z.extent,a))}function ke(ue){q.on("mousemove.zoom mouseup.zoom",null),ml(ue.view,z.moved),Hr(ue),z.event(ue).end()}}function ne(T,...L){if(e.apply(this,arguments)){var $=this.__zoom,z=dt(T.changedTouches?T.changedTouches[0]:T,this),q=$.invert(z),Y=$.k*(T.shiftKey?.5:2),re=t(v(C($,Y),z,q),n.apply(this,L),a);Hr(T),l>0?rt(this).transition().duration(l).call(_,re,z,T):rt(this).call(y.transform,re,z,T)}}function K(T,...L){if(e.apply(this,arguments)){var $=T.touches,z=$.length,q=I(this,L,T.changedTouches.length===z).event(T),Y,re,oe,le;for(Fl(T),re=0;re<z;++re)oe=$[re],le=dt(oe,this),le=[le,this.__zoom.invert(le),oe.identifier],q.touch0?!q.touch1&&q.touch0[2]!==le[2]&&(q.touch1=le,q.taps=0):(q.touch0=le,Y=!0,q.taps=1+!!f);f&&(f=clearTimeout(f)),Y&&(q.taps<2&&(m=le[0],f=setTimeout(function(){f=null},h)),$r(this),q.start())}}function ee(T,...L){if(this.__zooming){var $=I(this,L).event(T),z=T.changedTouches,q=z.length,Y,re,oe,le;for(Hr(T),Y=0;Y<q;++Y)re=z[Y],oe=dt(re,this),$.touch0&&$.touch0[2]===re.identifier?$.touch0[0]=oe:$.touch1&&$.touch1[2]===re.identifier&&($.touch1[0]=oe);if(re=$.that.__zoom,$.touch1){var ke=$.touch0[0],ue=$.touch0[1],xe=$.touch1[0],Ne=$.touch1[1],ge=(ge=xe[0]-ke[0])*ge+(ge=xe[1]-ke[1])*ge,Z=(Z=Ne[0]-ue[0])*Z+(Z=Ne[1]-ue[1])*Z;re=C(re,Math.sqrt(ge/Z)),oe=[(ke[0]+xe[0])/2,(ke[1]+xe[1])/2],le=[(ue[0]+Ne[0])/2,(ue[1]+Ne[1])/2]}else if($.touch0)oe=$.touch0[0],le=$.touch0[1];else return;$.zoom("touch",t(v(re,oe,le),$.extent,a))}}function J(T,...L){if(this.__zooming){var $=I(this,L).event(T),z=T.changedTouches,q=z.length,Y,re;for(Fl(T),p&&clearTimeout(p),p=setTimeout(function(){p=null},h),Y=0;Y<q;++Y)re=z[Y],$.touch0&&$.touch0[2]===re.identifier?delete $.touch0:$.touch1&&$.touch1[2]===re.identifier&&delete $.touch1;if($.touch1&&!$.touch0&&($.touch0=$.touch1,delete $.touch1),$.touch0)$.touch0[1]=this.__zoom.invert($.touch0[0]);else if($.end(),$.taps===2&&(re=dt(re,this),Math.hypot(m[0]-re[0],m[1]-re[1])<w)){var oe=rt(this).on("dblclick.zoom");oe&&oe.apply(this,arguments)}}}return y.wheelDelta=function(T){return arguments.length?(o=typeof T=="function"?T:Os(+T),y):o},y.filter=function(T){return arguments.length?(e=typeof T=="function"?T:Os(!!T),y):e},y.touchable=function(T){return arguments.length?(r=typeof T=="function"?T:Os(!!T),y):r},y.extent=function(T){return arguments.length?(n=typeof T=="function"?T:Os([[+T[0][0],+T[0][1]],[+T[1][0],+T[1][1]]]),y):n},y.scaleExtent=function(T){return arguments.length?(i[0]=+T[0],i[1]=+T[1],y):[i[0],i[1]]},y.translateExtent=function(T){return arguments.length?(a[0][0]=+T[0][0],a[1][0]=+T[1][0],a[0][1]=+T[0][1],a[1][1]=+T[1][1],y):[[a[0][0],a[0][1]],[a[1][0],a[1][1]]]},y.constrain=function(T){return arguments.length?(t=T,y):t},y.duration=function(T){return arguments.length?(l=+T,y):l},y.interpolate=function(T){return arguments.length?(u=T,y):u},y.on=function(){var T=d.on.apply(d,arguments);return T===d?y:T},y.clickDistance=function(T){return arguments.length?(g=(T=+T)*T,y):Math.sqrt(g)},y.tapDistance=function(T){return arguments.length?(w=+T,y):w},y}var wt={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:n,sourceHandle:t,targetHandle:o})=>`Couldn't create edge for ${e} handle id: "${e==="source"?t:o}", edge id: ${n}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},Mo=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],Yl=["Enter"," ","Escape"],Gl={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:n,y:t})=>`Moved selected node ${e}. New position, x: ${n}, y: ${t}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},An;(function(e){e.Strict="strict",e.Loose="loose"})(An||(An={}));var mn;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(mn||(mn={}));var Wn;(function(e){e.Partial="partial",e.Full="full"})(Wn||(Wn={}));var Wl={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},en;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(en||(en={}));var Ao;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(Ao||(Ao={}));var me;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(me||(me={}));var tp={[me.Left]:me.Right,[me.Right]:me.Left,[me.Top]:me.Bottom,[me.Bottom]:me.Top},Jl=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,mp=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),Xl=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var zr=(e,n=[0,0])=>{let{width:t,height:o}=Nt(e),r=e.origin??n,i=t*r[0],a=o*r[1];return{x:e.position.x-i,y:e.position.y-a}},Zl=(e,n={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let t=!1,o=e.reduce((r,i)=>{let a=typeof i=="string",l=!n.nodeLookup&&!a?i:void 0;return n.nodeLookup&&(l=a?n.nodeLookup.get(i):Xl(i)?i:n.nodeLookup.get(i.id)),l?(t=!0,$s(r,Ps(l,n.nodeOrigin))):r},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return t?Hs(o):{x:0,y:0,width:0,height:0}},Do=(e,n={})=>{let t={x:1/0,y:1/0,x2:-1/0,y2:-1/0},o=!1;return e.forEach(r=>{(n.filter===void 0||n.filter(r))&&(t=$s(t,Ps(r)),o=!0)}),o?Hs(t):{x:0,y:0,width:0,height:0}},Ls=(e,n,[t,o,r]=[0,0,1],i=!1,a=!1)=>{let l=(n.x-t)/r,u=(n.y-o)/r,d=n.width/r,f=n.height/r,m=[];for(let p of e.values()){let{measured:h,selectable:b=!0,hidden:g=!1}=p;if(a&&!b||g)continue;let w=h.width??p.width??p.initialWidth??0,y=h.height??p.height??p.initialHeight??0,{x:C,y:v}=p.internals.positionAbsolute,S=yp(l,u,d,f,C,v,w,y),_=w*y,I=i&&S>0;(!p.internals.handleBounds||I||S>=_||p.dragging)&&m.push(p)}return m},hp=(e,n)=>{let t=new Set;return e.forEach(o=>{t.add(o.id)}),n.filter(o=>t.has(o.source)||t.has(o.target))};function kv(e,n){let t=new Map,o=n?.nodes?new Set(n.nodes.map(r=>r.id)):null;return e.forEach(r=>{let i;if(n?.includeHiddenNodes){let{width:a,height:l}=Nt(r);i=a>0&&l>0}else i=!!(r.measured.width&&r.measured.height&&!r.hidden);i&&(!o||o.has(r.id))&&t.set(r.id,r)}),t}async function gp({nodes:e,width:n,height:t,panZoom:o,minZoom:r,maxZoom:i},a){if(e.size===0)return!0;let l=kv(e,a),u=Do(l),d=jr(u,n,t,a?.minZoom??r,a?.maxZoom??i,a?.padding??.1);return await o.setViewport(d,{duration:a?.duration,ease:a?.ease,interpolate:a?.interpolate}),!0}function Ql({nodeId:e,nextPosition:n,nodeLookup:t,nodeOrigin:o=[0,0],nodeExtent:r,onError:i}){let a=t.get(e),l=a.parentId?t.get(a.parentId):void 0,{x:u,y:d}=l?l.internals.positionAbsolute:{x:0,y:0},f=a.origin??o,m=a.extent||r;if(a.extent==="parent"&&!a.expandParent)if(!l)i?.("005",wt.error005());else{let{width:h,height:b}=Nt(l);h&&b&&(m=[[u,d],[u+h,d+b]])}else l&&Zn(a.extent)&&(m=[[a.extent[0][0]+u,a.extent[0][1]+d],[a.extent[1][0]+u,a.extent[1][1]+d]]);let p=Zn(m)?Jn(n,m,a.measured):n;return(a.measured.width===void 0||a.measured.height===void 0)&&i?.("015",wt.error015()),{position:{x:p.x-u+(a.measured.width??0)*f[0],y:p.y-d+(a.measured.height??0)*f[1]},positionAbsolute:p}}async function wp({nodesToRemove:e=[],edgesToRemove:n=[],nodes:t,edges:o,onBeforeDelete:r}){let i=new Set(e.map(p=>p.id)),a=[];for(let p of t){if(p.deletable===!1)continue;let h=i.has(p.id),b=!h&&p.parentId&&a.find(g=>g.id===p.parentId);(h||b)&&a.push(p)}let l=new Set(n.map(p=>p.id)),u=o.filter(p=>p.deletable!==!1),f=hp(a,u);for(let p of u)l.has(p.id)&&!f.find(b=>b.id===p.id)&&f.push(p);if(!r)return{edges:f,nodes:a};let m=await r({nodes:a,edges:f});return typeof m=="boolean"?m?{edges:f,nodes:a}:{edges:[],nodes:[]}:m}var Oo=(e,n=0,t=1)=>Math.min(Math.max(e,n),t),Jn=(e={x:0,y:0},n,t)=>({x:Oo(e.x,n[0][0],n[1][0]-(t?.width??0)),y:Oo(e.y,n[0][1],n[1][1]-(t?.height??0))});function bp(e,n,t){let{width:o,height:r}=Nt(t),{x:i,y:a}=t.internals.positionAbsolute;return Jn(e,[[i,a],[i+o,a+r]],n)}var np=(e,n,t)=>e<n?Oo(Math.abs(e-n),1,n)/n:e>t?-Oo(Math.abs(e-t),1,n)/n:0,Rs=(e,n,t=15,o=40)=>{let r=np(e.x,o,n.width-o)*t,i=np(e.y,o,n.height-o)*t;return[r,i]},$s=(e,n)=>({x:Math.min(e.x,n.x),y:Math.min(e.y,n.y),x2:Math.max(e.x2,n.x2),y2:Math.max(e.y2,n.y2)}),ql=({x:e,y:n,width:t,height:o})=>({x:e,y:n,x2:e+t,y2:n+o}),Hs=({x:e,y:n,x2:t,y2:o})=>({x:e,y:n,width:t-e,height:o-n}),Po=(e,n=[0,0])=>{let{x:t,y:o}=Xl(e)?e.internals.positionAbsolute:zr(e,n);return{x:t,y:o,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},Ps=(e,n=[0,0])=>{let{x:t,y:o}=Xl(e)?e.internals.positionAbsolute:zr(e,n);return{x:t,y:o,x2:t+(e.measured?.width??e.width??e.initialWidth??0),y2:o+(e.measured?.height??e.height??e.initialHeight??0)}},ec=(e,n)=>Hs($s(ql(e),ql(n))),yp=(e,n,t,o,r,i,a,l)=>{let u=Math.max(0,Math.min(e+t,r+a)-Math.max(e,r)),d=Math.max(0,Math.min(n+o,i+l)-Math.max(n,i));return Math.ceil(u*d)},Br=(e,n)=>yp(e.x,e.y,e.width,e.height,n.x,n.y,n.width,n.height),tc=e=>kt(e.width)&&kt(e.height)&&kt(e.x)&&kt(e.y),kt=e=>!isNaN(e)&&isFinite(e),nc=(e,n)=>(t,o)=>{},Lo=(e,n=[1,1])=>({x:n[0]*Math.round(e.x/n[0]),y:n[1]*Math.round(e.y/n[1])}),Ro=({x:e,y:n},[t,o,r],i=!1,a=[1,1])=>{let l={x:(e-t)/r,y:(n-o)/r};return i?Lo(l,a):l},Xn=({x:e,y:n},[t,o,r])=>({x:e*r+t,y:n*r+o});function Io(e,n){if(typeof e=="number")return Math.floor((n-n/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let t=parseFloat(e);if(!Number.isNaN(t))return Math.floor(t)}if(typeof e=="string"&&e.endsWith("%")){let t=parseFloat(e);if(!Number.isNaN(t))return Math.floor(n*t*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function Sv(e,n,t){if(typeof e=="string"||typeof e=="number"){let o=Io(e,t),r=Io(e,n);return{top:o,right:r,bottom:o,left:r,x:r*2,y:o*2}}if(typeof e=="object"){let o=Io(e.top??e.y??0,t),r=Io(e.bottom??e.y??0,t),i=Io(e.left??e.x??0,n),a=Io(e.right??e.x??0,n);return{top:o,right:a,bottom:r,left:i,x:i+a,y:o+r}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function Nv(e,n,t,o,r,i){let{x:a,y:l}=Xn(e,[n,t,o]),{x:u,y:d}=Xn({x:e.x+e.width,y:e.y+e.height},[n,t,o]),f=r-u,m=i-d;return{left:Math.floor(a),top:Math.floor(l),right:Math.floor(f),bottom:Math.floor(m)}}var jr=(e,n,t,o,r,i)=>{let a=Sv(i,n,t),l=(n-a.x)/e.width,u=(t-a.y)/e.height,d=Math.min(l,u),f=Oo(d,o,r),m=e.x+e.width/2,p=e.y+e.height/2,h=n/2-m*f,b=t/2-p*f,g=Nv(e,h,b,f,n,t),w={left:Math.min(g.left-a.left,0),top:Math.min(g.top-a.top,0),right:Math.min(g.right-a.right,0),bottom:Math.min(g.bottom-a.bottom,0)};return{x:h-w.left+w.right,y:b-w.top+w.bottom,zoom:f}},$o=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function Zn(e){return e!=null&&e!=="parent"}function Nt(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function oc(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function rc(e,n={width:0,height:0},t,o,r){let i={...e},a=o.get(t);if(a){let l=a.origin||r;i.x+=a.internals.positionAbsolute.x-(n.width??0)*l[0],i.y+=a.internals.positionAbsolute.y-(n.height??0)*l[1]}return i}function ic(e,n){if(e.size!==n.size)return!1;for(let t of e)if(!n.has(t))return!1;return!0}function vp(){let e,n;return{promise:new Promise((o,r)=>{e=o,n=r}),resolve:e,reject:n}}function xp(e){return{...Gl,...e||{}}}function sc(e){return e===null?null:e?"valid":"invalid"}function Fr(e,{snapGrid:n=[0,0],snapToGrid:t=!1,transform:o,containerBounds:r}){let{x:i,y:a}=St(e),l=Ro({x:i-(r?.left??0),y:a-(r?.top??0)},o),{x:u,y:d}=t?Lo(l,n):l;return{xSnapped:u,ySnapped:d,...l}}var Vs=e=>({width:e.offsetWidth,height:e.offsetHeight}),ac=e=>e?.getRootNode?.()||window?.document,_v=["INPUT","SELECT","TEXTAREA"];function lc(e){let n=e.composedPath?.()?.[0]||e.target;return n?.nodeType!==1?!1:_v.includes(n.nodeName)||n.hasAttribute("contenteditable")||!!n.closest(".nokey")}var cc=e=>"clientX"in e,St=(e,n)=>{let t=cc(e),o=t?e.clientX:e.touches?.[0].clientX,r=t?e.clientY:e.touches?.[0].clientY;return{x:o-(n?.left??0),y:r-(n?.top??0)}},op=(e,n,t,o,r)=>{let i=n.querySelectorAll(`.${e}`);return!i||!i.length?null:Array.from(i).map(a=>{let l=a.getBoundingClientRect();return{id:a.getAttribute("data-handleid"),type:e,nodeId:r,position:a.getAttribute("data-handlepos"),x:(l.left-t.left)/o,y:(l.top-t.top)/o,...Vs(a)}})};function Fs({sourceX:e,sourceY:n,targetX:t,targetY:o,sourceControlX:r,sourceControlY:i,targetControlX:a,targetControlY:l}){let u=e*.125+r*.375+a*.375+t*.125,d=n*.125+i*.375+l*.375+o*.125,f=Math.abs(u-e),m=Math.abs(d-n);return[u,d,f,m]}function Ms(e,n){return e>=0?.5*e:n*25*Math.sqrt(-e)}function rp({pos:e,x1:n,y1:t,x2:o,y2:r,c:i}){switch(e){case me.Left:return[n-Ms(n-o,i),t];case me.Right:return[n+Ms(o-n,i),t];case me.Top:return[n,t-Ms(t-r,i)];case me.Bottom:return[n,t+Ms(r-t,i)]}}function zs({sourceX:e,sourceY:n,sourcePosition:t=me.Bottom,targetX:o,targetY:r,targetPosition:i=me.Top,curvature:a=.25}){let[l,u]=rp({pos:t,x1:e,y1:n,x2:o,y2:r,c:a}),[d,f]=rp({pos:i,x1:o,y1:r,x2:e,y2:n,c:a}),[m,p,h,b]=Fs({sourceX:e,sourceY:n,targetX:o,targetY:r,sourceControlX:l,sourceControlY:u,targetControlX:d,targetControlY:f});return[`M${e},${n} C${l},${u} ${d},${f} ${o},${r}`,m,p,h,b]}function uc({sourceX:e,sourceY:n,targetX:t,targetY:o}){let r=Math.abs(t-e)/2,i=t<e?t+r:t-r,a=Math.abs(o-n)/2,l=o<n?o+a:o-a;return[i,l,r,a]}function kp({sourceNode:e,targetNode:n,selected:t=!1,zIndex:o=0,elevateOnSelect:r=!1,zIndexMode:i="basic"}){if(i==="manual")return o;let a=r&&t?o+1e3:o,l=Math.max(e.parentId||r&&e.selected?e.internals.z:0,n.parentId||r&&n.selected?n.internals.z:0);return a+l}function Sp({sourceNode:e,targetNode:n,width:t,height:o,transform:r}){let i=$s(Ps(e),Ps(n));i.x===i.x2&&(i.x2+=1),i.y===i.y2&&(i.y2+=1);let a={x:-r[0]/r[2],y:-r[1]/r[2],width:t/r[2],height:o/r[2]};return Br(a,Hs(i))>0}var Ev=({source:e,sourceHandle:n,target:t,targetHandle:o})=>`xy-edge__${e}${n||""}-${t}${o||""}`,Cv=(e,n)=>n.some(t=>t.source===e.source&&t.target===e.target&&(t.sourceHandle===e.sourceHandle||!t.sourceHandle&&!e.sourceHandle)&&(t.targetHandle===e.targetHandle||!t.targetHandle&&!e.targetHandle)),Np=(e,n,t={})=>{if(!e.source||!e.target)return t.onError?.("006",wt.error006()),n;let o=t.getEdgeId||Ev,r;return Jl(e)?r={...e}:r={...e,id:o(e)},Cv(r,n)?n:(r.sourceHandle===null&&delete r.sourceHandle,r.targetHandle===null&&delete r.targetHandle,n.concat(r))};function Bs({sourceX:e,sourceY:n,targetX:t,targetY:o}){let[r,i,a,l]=uc({sourceX:e,sourceY:n,targetX:t,targetY:o});return[`M ${e},${n}L ${t},${o}`,r,i,a,l]}var ip={[me.Left]:{x:-1,y:0},[me.Right]:{x:1,y:0},[me.Top]:{x:0,y:-1},[me.Bottom]:{x:0,y:1}},Tv=({source:e,sourcePosition:n=me.Bottom,target:t})=>n===me.Left||n===me.Right?e.x<t.x?{x:1,y:0}:{x:-1,y:0}:e.y<t.y?{x:0,y:1}:{x:0,y:-1},sp=(e,n)=>Math.sqrt(Math.pow(n.x-e.x,2)+Math.pow(n.y-e.y,2)),Iv=(e,n,t)=>e.x===n.x&&n.x===t.x&&(n.y-e.y)*(t.y-n.y)>=0||e.y===n.y&&n.y===t.y&&(n.x-e.x)*(t.x-n.x)>=0;function Av({source:e,sourcePosition:n=me.Bottom,target:t,targetPosition:o=me.Top,center:r,offset:i,stepPosition:a}){let l=ip[n],u=ip[o],d={x:e.x+l.x*i,y:e.y+l.y*i},f={x:t.x+u.x*i,y:t.y+u.y*i},m=Tv({source:d,sourcePosition:n,target:f}),p=m.x!==0?"x":"y",h=m[p],b=[],g,w,y={x:0,y:0},C={x:0,y:0},[,,v,S]=uc({sourceX:e.x,sourceY:e.y,targetX:t.x,targetY:t.y});if(l[p]*u[p]===-1){p==="x"?(g=r.x??d.x+(f.x-d.x)*a,w=r.y??(d.y+f.y)/2):(g=r.x??(d.x+f.x)/2,w=r.y??d.y+(f.y-d.y)*a);let O=[{x:g,y:d.y},{x:g,y:f.y}],V=[{x:d.x,y:w},{x:f.x,y:w}];l[p]===h?b=p==="x"?O:V:b=p==="x"?V:O}else{let O=[{x:d.x,y:f.y}],V=[{x:f.x,y:d.y}];if(p==="x"?b=l.x===h?V:O:b=l.y===h?O:V,n===o){let T=Math.abs(e[p]-t[p]);if(T<=i){let L=Math.min(i-1,i-T);l[p]===h?y[p]=(d[p]>e[p]?-1:1)*L:C[p]=(f[p]>t[p]?-1:1)*L}}if(n!==o){let T=p==="x"?"y":"x",L=l[p]===u[T],$=d[T]>f[T],z=d[T]<f[T];(l[p]===1&&(!L&&$||L&&z)||l[p]!==1&&(!L&&z||L&&$))&&(b=p==="x"?O:V)}let ne={x:d.x+y.x,y:d.y+y.y},K={x:f.x+C.x,y:f.y+C.y},ee=Math.max(Math.abs(ne.x-b[0].x),Math.abs(K.x-b[0].x)),J=Math.max(Math.abs(ne.y-b[0].y),Math.abs(K.y-b[0].y));ee>=J?(g=(ne.x+K.x)/2,w=b[0].y):(g=b[0].x,w=(ne.y+K.y)/2)}let _={x:d.x+y.x,y:d.y+y.y},I={x:f.x+C.x,y:f.y+C.y},D=[];for(let O of[e,_,...b,I,t]){let[V,ne]=D.slice(-2);ne&&Iv(V,ne,O)&&D.pop(),D.push(O)}return[D,g,w,v,S]}function Ov(e,n,t,o){let r=Math.min(sp(e,n)/2,sp(n,t)/2,o),{x:i,y:a}=n;if(e.x===i&&i===t.x||e.y===a&&a===t.y)return`L${i} ${a}`;if(e.y===a){let d=e.x<t.x?-1:1,f=e.y<t.y?1:-1;return`L ${i+r*d},${a}Q ${i},${a} ${i},${a+r*f}`}let l=e.x<t.x?1:-1,u=e.y<t.y?-1:1;return`L ${i},${a+r*u}Q ${i},${a} ${i+r*l},${a}`}function Ur({sourceX:e,sourceY:n,sourcePosition:t=me.Bottom,targetX:o,targetY:r,targetPosition:i=me.Top,borderRadius:a=5,centerX:l,centerY:u,offset:d=20,stepPosition:f=.5}){let[m,p,h,b,g]=Av({source:{x:e,y:n},sourcePosition:t,target:{x:o,y:r},targetPosition:i,center:{x:l,y:u},offset:d,stepPosition:f}),w=`M${m[0].x} ${m[0].y}`;for(let y=1;y<m.length-1;y++)w+=Ov(m[y-1],m[y],m[y+1],a);return w+=`L${m[m.length-1].x} ${m[m.length-1].y}`,[w,p,h,b,g]}function ap(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function _p(e){let{sourceNode:n,targetNode:t}=e;if(!ap(n)||!ap(t))return null;let o=n.internals.handleBounds||lp(n.handles),r=t.internals.handleBounds||lp(t.handles),i=cp(o?.source??[],e.sourceHandle),a=cp(e.connectionMode===An.Strict?r?.target??[]:(r?.target??[]).concat(r?.source??[]),e.targetHandle);if(!i||!a)return e.onError?.("008",wt.error008(i?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let l=i?.position||me.Bottom,u=a?.position||me.Top,d=On(n,i,l),f=On(t,a,u);return{sourceX:d.x,sourceY:d.y,targetX:f.x,targetY:f.y,sourcePosition:l,targetPosition:u}}function lp(e){if(!e)return null;let n=[],t=[];for(let o of e)o.width=o.width??1,o.height=o.height??1,o.type==="source"?n.push(o):o.type==="target"&&t.push(o);return{source:n,target:t}}function On(e,n,t=me.Left,o=!1){let r=(n?.x??0)+e.internals.positionAbsolute.x,i=(n?.y??0)+e.internals.positionAbsolute.y,{width:a,height:l}=n??Nt(e);if(o)return{x:r+a/2,y:i+l/2};switch(n?.position??t){case me.Top:return{x:r+a/2,y:i};case me.Right:return{x:r+a,y:i+l/2};case me.Bottom:return{x:r+a/2,y:i+l};case me.Left:return{x:r,y:i+l/2}}}function cp(e,n){return e&&(n?e.find(t=>t.id===n):e[0])||null}function js(e,n){return e?typeof e=="string"?e:`${n?`${n}__`:""}${Object.keys(e).sort().map(o=>`${o}=${e[o]}`).join("&")}`:""}function Ep(e,{id:n,defaultColor:t,defaultMarkerStart:o,defaultMarkerEnd:r}){let i=new Set;return e.reduce((a,l)=>([l.markerStart||o,l.markerEnd||r].forEach(u=>{if(u&&typeof u=="object"){let d=js(u,n);i.has(d)||(a.push({id:d,color:u.color||t,...u}),i.add(d))}}),a),[]).sort((a,l)=>a.id.localeCompare(l.id))}var Cp=1e3,Mv=10,dc={nodeOrigin:[0,0],nodeExtent:Mo,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},Dv={...dc,checkEquality:!0};function pc(e,n){let t={...e};for(let o in n)n[o]!==void 0&&(t[o]=n[o]);return t}function Tp(e,n,t){let o=pc(dc,t);for(let r of e.values())if(r.parentId)mc(r,e,n,o);else{let i=zr(r,o.nodeOrigin),a=Zn(r.extent)?r.extent:o.nodeExtent,l=Jn(i,a,Nt(r));r.internals.positionAbsolute=l}}function Pv(e,n){if(!e.handles)return e.measured?n?.internals.handleBounds:void 0;let t=[],o=[];for(let r of e.handles){let i={id:r.id,width:r.width??1,height:r.height??1,nodeId:e.id,x:r.x,y:r.y,position:r.position,type:r.type};r.type==="source"?t.push(i):r.type==="target"&&o.push(i)}return{source:t,target:o}}function fc(e){return e==="manual"}function Us(e,n,t,o={}){let r=pc(Dv,o),i={i:0},a=new Map(n),l=r?.elevateNodesOnSelect&&!fc(r.zIndexMode)?Cp:0,u=e.length>0,d=!1;n.clear(),t.clear();for(let f of e){let m=a.get(f.id);if(r.checkEquality&&f===m?.internals.userNode)n.set(f.id,m);else{let p=zr(f,r.nodeOrigin),h=Zn(f.extent)?f.extent:r.nodeExtent,b=Jn(p,h,Nt(f));m={...r.defaults,...f,measured:{width:f.measured?.width,height:f.measured?.height},internals:{positionAbsolute:b,handleBounds:Pv(f,m),z:Ip(f,l,r.zIndexMode),userNode:f}},n.set(f.id,m)}(m.measured===void 0||m.measured.width===void 0||m.measured.height===void 0)&&!m.hidden&&(u=!1),f.parentId&&mc(m,n,t,o,i),d||(d=f.selected??!1)}return{nodesInitialized:u,hasSelectedNodes:d}}function Lv(e,n){if(!e.parentId)return;let t=n.get(e.parentId);t?t.set(e.id,e):n.set(e.parentId,new Map([[e.id,e]]))}function mc(e,n,t,o,r){let{elevateNodesOnSelect:i,nodeOrigin:a,nodeExtent:l,zIndexMode:u}=pc(dc,o),d=e.parentId,f=n.get(d);if(!f){console.warn(`Parent node ${d} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}Lv(e,t),r&&!f.parentId&&f.internals.rootParentIndex===void 0&&u==="auto"&&(f.internals.rootParentIndex=++r.i,f.internals.z=f.internals.z+r.i*Mv),r&&f.internals.rootParentIndex!==void 0&&(r.i=f.internals.rootParentIndex);let m=i&&!fc(u)?Cp:0,{x:p,y:h,z:b}=Rv(e,f,a,l,m,u),{positionAbsolute:g}=e.internals,w=p!==g.x||h!==g.y;(w||b!==e.internals.z)&&n.set(e.id,{...e,internals:{...e.internals,positionAbsolute:w?{x:p,y:h}:g,z:b}})}function Ip(e,n,t){let o=kt(e.zIndex)?e.zIndex:0;return fc(t)?o:o+(e.selected?n:0)}function Rv(e,n,t,o,r,i){let{x:a,y:l}=n.internals.positionAbsolute,u=Nt(e),d=zr(e,t),f=Zn(e.extent)?Jn(d,e.extent,u):d,m=Jn({x:a+f.x,y:l+f.y},o,u);e.extent==="parent"&&(m=bp(m,u,n));let p=Ip(e,r,i),h=n.internals.z??0;return{x:m.x,y:m.y,z:h>=p?h+1:p}}function Ks(e,n,t,o=[0,0]){let r=[],i=new Map;for(let a of e){let l=n.get(a.parentId);if(!l)continue;let u=i.get(a.parentId)?.expandedRect??Po(l),d=ec(u,a.rect);i.set(a.parentId,{expandedRect:d,parent:l})}return i.size>0&&i.forEach(({expandedRect:a,parent:l},u)=>{let d=l.internals.positionAbsolute,f=Nt(l),m=l.origin??o,p=a.x<d.x?Math.round(Math.abs(d.x-a.x)):0,h=a.y<d.y?Math.round(Math.abs(d.y-a.y)):0,b=Math.max(f.width,Math.round(a.width)),g=Math.max(f.height,Math.round(a.height)),w=(b-f.width)*m[0],y=(g-f.height)*m[1];(p>0||h>0||w||y)&&(r.push({id:u,type:"position",position:{x:l.position.x-p+w,y:l.position.y-h+y}}),t.get(u)?.forEach(C=>{e.some(v=>v.id===C.id)||r.push({id:C.id,type:"position",position:{x:C.position.x+p,y:C.position.y+h}})})),(f.width<a.width||f.height<a.height||p||h)&&r.push({id:u,type:"dimensions",setAttributes:!0,dimensions:{width:b+(p?m[0]*p-w:0),height:g+(h?m[1]*h-y:0)}})}),r}function Ap(e,n,t,o,r,i,a){let l=o?.querySelector(".xyflow__viewport"),u=!1;if(!l)return{changes:[],updatedInternals:u};let d=[],f=window.getComputedStyle(l),{m22:m}=new window.DOMMatrixReadOnly(f.transform),p=[];for(let h of e.values()){let b=n.get(h.id);if(!b)continue;if(b.hidden){n.set(b.id,{...b,internals:{...b.internals,handleBounds:void 0}}),u=!0;continue}let g=Vs(h.nodeElement),w=b.measured.width!==g.width||b.measured.height!==g.height;if(!!(g.width&&g.height&&(w||!b.internals.handleBounds||h.force))){let C=h.nodeElement.getBoundingClientRect(),v=Zn(b.extent)?b.extent:i,{positionAbsolute:S}=b.internals;if(b.parentId&&b.extent==="parent"){let I=n.get(b.parentId);I&&(S=bp(S,g,I))}else v&&(S=Jn(S,v,g));let _={...b,measured:g,internals:{...b.internals,positionAbsolute:S,handleBounds:{source:op("source",h.nodeElement,C,m,b.id),target:op("target",h.nodeElement,C,m,b.id)}}};n.set(b.id,_),b.parentId&&mc(_,n,t,{nodeOrigin:r,zIndexMode:a}),u=!0,w&&(d.push({id:b.id,type:"dimensions",dimensions:g}),b.expandParent&&b.parentId&&p.push({id:b.id,parentId:b.parentId,rect:Po(_,r)}))}}if(p.length>0){let h=Ks(p,n,t,r);d.push(...h)}return{changes:d,updatedInternals:u}}async function Op({delta:e,panZoom:n,transform:t,translateExtent:o,width:r,height:i}){if(!n||!e.x&&!e.y)return!1;let a=await n.setViewportConstrained({x:t[0]+e.x,y:t[1]+e.y,zoom:t[2]},[[0,0],[r,i]],o);return!!a&&(a.x!==t[0]||a.y!==t[1]||a.k!==t[2])}function up(e,n,t,o,r,i){let a=r,l=o.get(a)||new Map;o.set(a,l.set(t,n)),a=`${r}-${e}`;let u=o.get(a)||new Map;if(o.set(a,u.set(t,n)),i){a=`${r}-${e}-${i}`;let d=o.get(a)||new Map;o.set(a,d.set(t,n))}}function hc(e,n,t){e.clear(),n.clear();for(let o of t){let{source:r,target:i,sourceHandle:a=null,targetHandle:l=null}=o,u={edgeId:o.id,source:r,target:i,sourceHandle:a,targetHandle:l},d=`${r}-${a}--${i}-${l}`,f=`${i}-${l}--${r}-${a}`;up("source",u,f,e,r,a),up("target",u,d,e,i,l),n.set(o.id,o)}}function Mp(e,n){if(!e.parentId)return!1;let t=n.get(e.parentId);return t?t.selected?!0:Mp(t,n):!1}function dp(e,n,t){let o=e;do{if(o?.matches?.(n))return!0;if(o===t)return!1;o=o?.parentElement}while(o);return!1}function $v(e,n,t,o,r){let i=new Map;for(let[a,l]of e)if((r?l.id===o:l.selected||l.id===o)&&(r||!l.parentId||!Mp(l,e))&&(l.draggable||n&&typeof l.draggable>"u")){let d=e.get(a);d&&i.set(a,{id:a,position:d.position||{x:0,y:0},distance:{x:t.x-d.internals.positionAbsolute.x,y:t.y-d.internals.positionAbsolute.y},extent:d.extent,parentId:d.parentId,origin:d.origin,expandParent:d.expandParent,internals:{positionAbsolute:d.internals.positionAbsolute||{x:0,y:0}},measured:{width:d.measured.width??0,height:d.measured.height??0}})}return i}function jl({nodeId:e,dragItems:n,nodeLookup:t,dragging:o=!0}){let r=[];for(let[a,l]of n){let u=t.get(a)?.internals.userNode;u&&r.push({...u,position:l.position,dragging:o})}if(!e)return[r[0],r];let i=t.get(e)?.internals.userNode;return[i?{...i,position:n.get(e)?.position||i.position,dragging:o}:r[0],r]}function Hv({dragItems:e,snapGrid:n,x:t,y:o}){let r=e.values().next().value;if(!r)return null;let i={x:t-r.distance.x,y:o-r.distance.y},a=Lo(i,n);return{x:a.x-i.x,y:a.y-i.y}}function Dp({onNodeMouseDown:e,getStoreItems:n,onDragStart:t,onDrag:o,onDragStop:r}){let i={x:null,y:null},a=0,l=new Map,u=!1,d={x:0,y:0},f=null,m=!1,p=null,h=!1,b=!1,g=null;function w({noDragClassName:C,handleSelector:v,domNode:S,isSelectable:_,nodeId:I,nodeClickDistance:D=0}){p=rt(S);function O({x:ee,y:J}){let{nodeLookup:T,nodeExtent:L,snapGrid:$,snapToGrid:z,nodeOrigin:q,onNodeDrag:Y,onSelectionDrag:re,onError:oe,updateNodePositions:le}=n();i={x:ee,y:J};let ke=!1,ue=l.size>1,xe=ue&&L?ql(Do(l)):null,Ne=ue&&z?Hv({dragItems:l,snapGrid:$,x:ee,y:J}):null;for(let[ge,Z]of l){if(!T.has(ge))continue;let ae={x:ee-Z.distance.x,y:J-Z.distance.y};z&&(ae=Ne?{x:Math.round(ae.x+Ne.x),y:Math.round(ae.y+Ne.y)}:Lo(ae,$));let be=null;if(ue&&L&&!Z.extent&&xe){let{positionAbsolute:pe}=Z.internals,ye=pe.x-xe.x+L[0][0],_e=pe.x+Z.measured.width-xe.x2+L[1][0],Te=pe.y-xe.y+L[0][1],Pe=pe.y+Z.measured.height-xe.y2+L[1][1];be=[[ye,Te],[_e,Pe]]}let{position:Se,positionAbsolute:de}=Ql({nodeId:ge,nextPosition:ae,nodeLookup:T,nodeExtent:be||L,nodeOrigin:q,onError:oe});ke=ke||Z.position.x!==Se.x||Z.position.y!==Se.y,Z.position=Se,Z.internals.positionAbsolute=de}if(b=b||ke,!!ke&&(le(l,!0),g&&(o||Y||!I&&re))){let[ge,Z]=jl({nodeId:I,dragItems:l,nodeLookup:T});o?.(g,l,ge,Z),Y?.(g,ge,Z),I||re?.(g,Z)}}async function V(){if(!f)return;let{transform:ee,panBy:J,autoPanSpeed:T,autoPanOnNodeDrag:L}=n();if(!L){u=!1,cancelAnimationFrame(a);return}let[$,z]=Rs(d,f,T);($!==0||z!==0)&&(i.x=(i.x??0)-$/ee[2],i.y=(i.y??0)-z/ee[2],await J({x:$,y:z})&&O(i)),a=requestAnimationFrame(V)}function ne(ee){let{nodeLookup:J,multiSelectionActive:T,nodesDraggable:L,transform:$,snapGrid:z,snapToGrid:q,selectNodesOnDrag:Y,onNodeDragStart:re,onSelectionDragStart:oe,unselectNodesAndEdges:le}=n();m=!0;let ke=!!I&&!T&&!J.get(I)?.selected;(!Y||!_)&&!T&&I&&(J.get(I)?.selected||le()),_&&Y&&I&&e?.(I);let ue=Fr(ee.sourceEvent,{transform:$,snapGrid:z,snapToGrid:q,containerBounds:f});if(i=ue,l=$v(J,L,ue,I,ke),l.size>0&&(t||re||!I&&oe)){let[xe,Ne]=jl({nodeId:I,dragItems:l,nodeLookup:J});t?.(ee.sourceEvent,l,xe,Ne),re?.(ee.sourceEvent,xe,Ne),I||oe?.(ee.sourceEvent,Ne)}}let K=hl().clickDistance(D).on("start",ee=>{let{domNode:J,nodeDragThreshold:T,transform:L,snapGrid:$,snapToGrid:z}=n();f=J?.getBoundingClientRect()||null,h=!1,b=!1,g=ee.sourceEvent,T===0&&ne(ee),i=Fr(ee.sourceEvent,{transform:L,snapGrid:$,snapToGrid:z,containerBounds:f}),d=St(ee.sourceEvent,f)}).on("drag",ee=>{let{autoPanOnNodeDrag:J,transform:T,snapGrid:L,snapToGrid:$,nodeDragThreshold:z,nodeLookup:q}=n(),Y=Fr(ee.sourceEvent,{transform:T,snapGrid:L,snapToGrid:$,containerBounds:f});if(g=ee.sourceEvent,(ee.sourceEvent.type==="touchmove"&&ee.sourceEvent.touches.length>1||I&&!q.has(I))&&(h=!0),!h){if(!u&&J&&m&&(u=!0,V()),!m){let re=St(ee.sourceEvent,f),oe=re.x-d.x,le=re.y-d.y;Math.sqrt(oe*oe+le*le)>z&&ne(ee)}(i.x!==Y.xSnapped||i.y!==Y.ySnapped)&&l&&m&&(d=St(ee.sourceEvent,f),O(Y))}}).on("end",ee=>{if(!m||h){h&&l.size>0&&n().updateNodePositions(l,!1);return}if(u=!1,m=!1,cancelAnimationFrame(a),l.size>0){let{nodeLookup:J,updateNodePositions:T,onNodeDragStop:L,onSelectionDragStop:$}=n();if(b&&(T(l,!1),b=!1),r||L||!I&&$){let[z,q]=jl({nodeId:I,dragItems:l,nodeLookup:J,dragging:!1});r?.(ee.sourceEvent,l,z,q),L?.(ee.sourceEvent,z,q),I||$?.(ee.sourceEvent,q)}}}).filter(ee=>{let J=ee.target;return!ee.button&&(!C||!dp(J,`.${C}`,S))&&(!v||dp(J,v,S))});p.call(K)}function y(){p?.on(".drag",null)}return{update:w,destroy:y}}function Vv(e,n,t){let o=[],r={x:e.x-t,y:e.y-t,width:t*2,height:t*2};for(let i of n.values())Br(r,Po(i))>0&&o.push(i);return o}var Fv=250;function zv(e,n,t,o){let r=[],i=1/0,a=Vv(e,t,n+Fv);for(let l of a){let u=[...l.internals.handleBounds?.source??[],...l.internals.handleBounds?.target??[]];for(let d of u){if(o.nodeId===d.nodeId&&o.type===d.type&&o.id===d.id)continue;let{x:f,y:m}=On(l,d,d.position,!0),p=Math.sqrt(Math.pow(f-e.x,2)+Math.pow(m-e.y,2));p>n||(p<i?(r=[{...d,x:f,y:m}],i=p):p===i&&r.push({...d,x:f,y:m}))}}if(!r.length)return null;if(r.length>1){let l=o.type==="source"?"target":"source";return r.find(u=>u.type===l)??r[0]}return r[0]}function Pp(e,n,t,o,r,i=!1){let a=o.get(e);if(!a)return null;let l=r==="strict"?a.internals.handleBounds?.[n]:[...a.internals.handleBounds?.source??[],...a.internals.handleBounds?.target??[]],u=(t?l?.find(d=>d.id===t):l?.[0])??null;return u&&i?{...u,...On(a,u,u.position,!0)}:u}function Lp(e,n){return e||(n?.classList.contains("target")?"target":n?.classList.contains("source")?"source":null)}function Bv(e,n){let t=null;return n?t=!0:e&&!n&&(t=!1),t}var Rp=()=>!0;function jv(e,{connectionMode:n,connectionRadius:t,handleId:o,nodeId:r,edgeUpdaterType:i,isTarget:a,domNode:l,nodeLookup:u,lib:d,autoPanOnConnect:f,flowId:m,panBy:p,cancelConnection:h,onConnectStart:b,onConnect:g,onConnectEnd:w,isValidConnection:y=Rp,onReconnectEnd:C,updateConnection:v,getTransform:S,getFromHandle:_,autoPanSpeed:I,dragThreshold:D=1,handleDomNode:O}){let V=ac(e.target),ne=0,K,{x:ee,y:J}=St(e),T=Lp(i,O),L=l?.getBoundingClientRect(),$=!1;if(!L||!T)return;let z=Pp(r,T,o,u,n);if(!z)return;let q=St(e,L),Y=!1,re=null,oe=!1,le=null;function ke(){if(!f||!L)return;let[Se,de]=Rs(q,L,I);p({x:Se,y:de}),ne=requestAnimationFrame(ke)}let ue={...z,nodeId:r,type:T,position:z.position},xe=u.get(r),ge={inProgress:!0,isValid:null,from:On(xe,ue,me.Left,!0),fromHandle:ue,fromPosition:ue.position,fromNode:xe,to:q,toHandle:null,toPosition:tp[ue.position],toNode:null,pointer:q};function Z(){$=!0,v(ge),b?.(e,{nodeId:r,handleId:o,handleType:T})}D===0&&Z();function ae(Se){if(!$){let{x:Pe,y:bt}=St(Se),at=Pe-ee,Ge=bt-J;if(!(at*at+Ge*Ge>D*D))return;Z()}if(!_()||!ue){be(Se);return}let de=S();q=St(Se,L),K=zv(Ro(q,de,!1,[1,1]),t,u,ue),Y||(ke(),Y=!0);let pe=$p(Se,{handle:K,connectionMode:n,fromNodeId:r,fromHandleId:o,fromType:a?"target":"source",isValidConnection:y,doc:V,lib:d,flowId:m,nodeLookup:u});le=pe.handleDomNode,re=pe.connection,oe=Bv(!!K,pe.isValid);let ye=u.get(r),_e=ye?On(ye,ue,me.Left,!0):ge.from,Te={...ge,from:_e,isValid:oe,to:pe.toHandle&&oe?Xn({x:pe.toHandle.x,y:pe.toHandle.y},de):q,toHandle:pe.toHandle,toPosition:oe&&pe.toHandle?pe.toHandle.position:tp[ue.position],toNode:pe.toHandle?u.get(pe.toHandle.nodeId):null,pointer:q};v(Te),ge=Te}function be(Se){if(!("touches"in Se&&Se.touches.length>0)){if($){(K||le)&&re&&oe&&g?.(re);let{inProgress:de,...pe}=ge,ye={...pe,toPosition:ge.toHandle?ge.toPosition:null};w?.(Se,ye),i&&C?.(Se,ye)}h(),cancelAnimationFrame(ne),Y=!1,oe=!1,re=null,le=null,V.removeEventListener("mousemove",ae),V.removeEventListener("mouseup",be),V.removeEventListener("touchmove",ae),V.removeEventListener("touchend",be)}}V.addEventListener("mousemove",ae),V.addEventListener("mouseup",be),V.addEventListener("touchmove",ae),V.addEventListener("touchend",be)}function $p(e,{handle:n,connectionMode:t,fromNodeId:o,fromHandleId:r,fromType:i,doc:a,lib:l,flowId:u,isValidConnection:d=Rp,nodeLookup:f}){let m=i==="target",p=n?a.querySelector(`.${l}-flow__handle[data-id="${u}-${n?.nodeId}-${n?.id}-${n?.type}"]`):null,{x:h,y:b}=St(e),g=a.elementFromPoint(h,b),w=g?.classList.contains(`${l}-flow__handle`)?g:p,y={handleDomNode:w,isValid:!1,connection:null,toHandle:null};if(w){let C=Lp(void 0,w),v=w.getAttribute("data-nodeid"),S=w.getAttribute("data-handleid"),_=w.classList.contains("connectable"),I=w.classList.contains("connectableend");if(!v||!C)return y;let D={source:m?v:o,sourceHandle:m?S:r,target:m?o:v,targetHandle:m?r:S};y.connection=D;let V=_&&I&&(t===An.Strict?m&&C==="source"||!m&&C==="target":v!==o||S!==r);y.isValid=V&&d(D),y.toHandle=Pp(v,C,S,f,t,!0)}return y}var qs={onPointerDown:jv,isValid:$p};function Hp({domNode:e,panZoom:n,getTransform:t,getViewScale:o}){let r=rt(e);function i({translateExtent:l,width:u,height:d,zoomStep:f=1,pannable:m=!0,zoomable:p=!0,inversePan:h=!1}){let b=v=>{if(v.sourceEvent.type!=="wheel"||!n)return;let S=t(),_=v.sourceEvent.ctrlKey&&$o()?10:1,I=-v.sourceEvent.deltaY*(v.sourceEvent.deltaMode===1?.05:v.sourceEvent.deltaMode?1:.002)*f,D=S[2]*Math.pow(2,I*_);n.scaleTo(D)},g=[0,0],w=v=>{(v.sourceEvent.type==="mousedown"||v.sourceEvent.type==="touchstart")&&(g=[v.sourceEvent.clientX??v.sourceEvent.touches[0].clientX,v.sourceEvent.clientY??v.sourceEvent.touches[0].clientY])},y=v=>{let S=t();if(v.sourceEvent.type!=="mousemove"&&v.sourceEvent.type!=="touchmove"||!n)return;let _=[v.sourceEvent.clientX??v.sourceEvent.touches[0].clientX,v.sourceEvent.clientY??v.sourceEvent.touches[0].clientY],I=[_[0]-g[0],_[1]-g[1]];g=_;let D=o()*Math.max(S[2],Math.log(S[2]))*(h?-1:1),O={x:S[0]-I[0]*D,y:S[1]-I[1]*D},V=[[0,0],[u,d]];n.setViewportConstrained({x:O.x,y:O.y,zoom:S[2]},V,l)},C=Bl().on("start",w).on("zoom",m?y:null).on("zoom.wheel",p?b:null);r.call(C,{})}function a(){r.on("zoom",null)}return{update:i,destroy:a,pointer:dt}}var Ys=e=>({x:e.x,y:e.y,zoom:e.k}),Ul=({x:e,y:n,zoom:t})=>Vr.translate(e,n).scale(t),In=(e,n)=>e.target.closest(`.${n}`),Vp=(e,n)=>n===2&&Array.isArray(e)&&e.includes(2),Uv=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,Kl=(e,n=0,t=Uv,o=()=>{})=>{let r=typeof n=="number"&&n>0;return r||o(),r?e.transition().duration(n).ease(t).on("end",o):e},Fp=e=>{let n=e.ctrlKey&&$o()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*n};function Kv({zoomPanValues:e,noWheelClassName:n,d3Selection:t,d3Zoom:o,panOnScrollMode:r,panOnScrollSpeed:i,zoomOnPinch:a,onPanZoomStart:l,onPanZoom:u,onPanZoomEnd:d}){return f=>{if(In(f,n))return f.ctrlKey&&f.preventDefault(),!1;f.preventDefault(),f.stopImmediatePropagation();let m=t.property("__zoom").k||1;if(f.ctrlKey&&a){let w=dt(f),y=Fp(f),C=m*Math.pow(2,y);o.scaleTo(t,C,w,f);return}let p=f.deltaMode===1?20:1,h=r===mn.Vertical?0:f.deltaX*p,b=r===mn.Horizontal?0:f.deltaY*p;!$o()&&f.shiftKey&&r!==mn.Vertical&&(h=f.deltaY*p,b=0),o.translateBy(t,-(h/m)*i,-(b/m)*i,{internal:!0});let g=Ys(t.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?u?.(f,g):(e.isPanScrolling=!0,l?.(f,g)),e.panScrollTimeout=setTimeout(()=>{d?.(f,g),e.isPanScrolling=!1},150)}}function qv({noWheelClassName:e,preventScrolling:n,d3ZoomHandler:t}){return function(o,r){let i=o.type==="wheel",a=!n&&i&&!o.ctrlKey,l=In(o,e);if(o.ctrlKey&&i&&l&&o.preventDefault(),a||l)return null;o.preventDefault(),t.call(this,o,r)}}function Yv({zoomPanValues:e,onDraggingChange:n,onPanZoomStart:t}){return o=>{if(o.sourceEvent?.internal)return;let r=Ys(o.transform);e.mouseButton=o.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=r,o.sourceEvent?.type==="mousedown"&&n(!0),t&&t?.(o.sourceEvent,r)}}function Gv({zoomPanValues:e,panOnDrag:n,onPaneContextMenu:t,onTransformChange:o,onPanZoom:r}){return i=>{e.usedRightMouseButton=!!(t&&Vp(n,e.mouseButton??0)),i.sourceEvent?.sync||o([i.transform.x,i.transform.y,i.transform.k]),r&&!i.sourceEvent?.internal&&r?.(i.sourceEvent,Ys(i.transform))}}function Wv({zoomPanValues:e,panOnDrag:n,panOnScroll:t,onDraggingChange:o,onPanZoomEnd:r,onPaneContextMenu:i}){return a=>{if(!a.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,i&&Vp(n,e.mouseButton??0)&&!e.usedRightMouseButton&&a.sourceEvent&&i(a.sourceEvent),e.usedRightMouseButton=!1,o(!1),r)){let l=Ys(a.transform);e.prevViewport=l,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{r?.(a.sourceEvent,l)},t?150:0)}}}function Jv({panActivationKeyPressed:e,zoomActivationKeyPressed:n,zoomOnScroll:t,zoomOnPinch:o,panOnDrag:r,panOnScroll:i,zoomOnDoubleClick:a,userSelectionActive:l,noWheelClassName:u,noPanClassName:d,lib:f,connectionInProgress:m}){return p=>{let h=n||t,b=o&&p.ctrlKey,g=p.type==="wheel";if(p.button===1&&p.type==="mousedown"&&(In(p,`${f}-flow__node`)||In(p,`${f}-flow__edge`)||In(p,`${f}-flow__selection`)||In(p,`${f}-flow__nodesselection`)))return!0;if(!r&&!h&&!i&&!a&&!o||l||m&&!g||In(p,u)&&g||In(p,d)&&(!g||i&&g&&!n)||!o&&p.ctrlKey&&g)return!1;if(!o&&p.type==="touchstart"&&p.touches?.length>1)return p.preventDefault(),!1;if(!h&&!i&&!b&&g||!r&&(p.type==="mousedown"||p.type==="touchstart")||Array.isArray(r)&&!r.includes(p.button)&&p.type==="mousedown")return!1;let w=Array.isArray(r)&&r.includes(p.button)||!p.button||p.button<=1;return(!p.ctrlKey||g||e)&&w}}function zp({domNode:e,minZoom:n,maxZoom:t,translateExtent:o,viewport:r,onPanZoom:i,onPanZoomStart:a,onPanZoomEnd:l,onDraggingChange:u}){let d={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},f=e.getBoundingClientRect(),m=[[0,0],[f.width,f.height]],p=typeof ResizeObserver<"u"?new ResizeObserver(J=>{let T=J[0];T?.contentRect&&(m=[[0,0],[T.contentRect.width,T.contentRect.height]])}):null;p?.observe(e);let h=Bl().extent(()=>m).scaleExtent([n,t]).translateExtent(o),b=rt(e).call(h);S({x:r.x,y:r.y,zoom:Oo(r.zoom,n,t)},[[0,0],[f.width,f.height]],o);let g=b.on("wheel.zoom"),w=b.on("dblclick.zoom");h.wheelDelta(Fp);async function y(J,T){return b?new Promise(L=>{h?.interpolate(T?.interpolate==="linear"?_o:Eo).transform(Kl(b,T?.duration,T?.ease,()=>L(!0)),J)}):!1}function C({noWheelClassName:J,noPanClassName:T,onPaneContextMenu:L,userSelectionActive:$,panOnScroll:z,panOnDrag:q,panOnScrollMode:Y,panOnScrollSpeed:re,preventScrolling:oe,zoomOnPinch:le,zoomOnScroll:ke,zoomOnDoubleClick:ue,panActivationKeyPressed:xe=!1,zoomActivationKeyPressed:Ne,lib:ge,onTransformChange:Z,connectionInProgress:ae,paneClickDistance:be,selectionOnDrag:Se}){$&&!d.isZoomingOrPanning&&h.on("zoom",null);let de=z&&!Ne&&!$;h.clickDistance(Se?1/0:!kt(be)||be<0?0:be);let pe=de?Kv({zoomPanValues:d,noWheelClassName:J,d3Selection:b,d3Zoom:h,panOnScrollMode:Y,panOnScrollSpeed:re,zoomOnPinch:le,onPanZoomStart:a,onPanZoom:i,onPanZoomEnd:l}):qv({noWheelClassName:J,preventScrolling:oe,d3ZoomHandler:g});b.on("wheel.zoom",pe,{passive:!1});let ye=Yv({zoomPanValues:d,onDraggingChange:u,onPanZoomStart:a});h.on("start",ye);let _e=Gv({zoomPanValues:d,panOnDrag:q,onPaneContextMenu:!!L,onPanZoom:i,onTransformChange:Z});h.on("zoom",_e);let Te=Wv({zoomPanValues:d,panOnDrag:q,panOnScroll:z,onPaneContextMenu:L,onPanZoomEnd:l,onDraggingChange:u});h.on("end",Te);let Pe=Jv({panActivationKeyPressed:xe,zoomActivationKeyPressed:Ne,panOnDrag:q,zoomOnScroll:ke,panOnScroll:z,zoomOnDoubleClick:ue,zoomOnPinch:le,userSelectionActive:$,noPanClassName:T,noWheelClassName:J,lib:ge,connectionInProgress:ae});h.filter(Pe),ue?b.on("dblclick.zoom",w):b.on("dblclick.zoom",null)}function v(){h.on("zoom",null),p?.disconnect()}async function S(J,T,L){let $=Ul(J),z=h?.constrain()($,T,L);return z&&await y(z),z}async function _(J,T){let L=Ul(J);return await y(L,T),L}function I(J){if(b){let T=Ul(J),L=b.property("__zoom");(L.k!==J.zoom||L.x!==J.x||L.y!==J.y)&&h?.transform(b,T,null,{sync:!0})}}function D(){let J=b?zl(b.node()):{x:0,y:0,k:1};return{x:J.x,y:J.y,zoom:J.k}}async function O(J,T){return b?new Promise(L=>{h?.interpolate(T?.interpolate==="linear"?_o:Eo).scaleTo(Kl(b,T?.duration,T?.ease,()=>L(!0)),J)}):!1}async function V(J,T){return b?new Promise(L=>{h?.interpolate(T?.interpolate==="linear"?_o:Eo).scaleBy(Kl(b,T?.duration,T?.ease,()=>L(!0)),J)}):!1}function ne(J){h?.scaleExtent(J)}function K(J){h?.translateExtent(J)}function ee(J){let T=!kt(J)||J<0?0:J;h?.clickDistance(T)}return{update:C,destroy:v,setViewport:_,setViewportConstrained:S,getViewport:D,scaleTo:O,scaleBy:V,setScaleExtent:ne,setTranslateExtent:K,syncViewport:I,setClickDistance:ee}}var Mn;(function(e){e.Line="line",e.Handle="handle"})(Mn||(Mn={}));function Xv({width:e,prevWidth:n,height:t,prevHeight:o,affectsX:r,affectsY:i}){let a=e-n,l=t-o,u=[a>0?1:a<0?-1:0,l>0?1:l<0?-1:0];return a&&r&&(u[0]=u[0]*-1),l&&i&&(u[1]=u[1]*-1),u}function pp(e){let n=e.includes("right")||e.includes("left"),t=e.includes("bottom")||e.includes("top"),o=e.includes("left"),r=e.includes("top");return{isHorizontal:n,isVertical:t,affectsX:o,affectsY:r}}function Cn(e,n){return Math.max(0,n-e)}function Tn(e,n){return Math.max(0,e-n)}function Ds(e,n,t){return Math.max(0,n-e,e-t)}function fp(e,n){return e?!n:n}function Zv(e,n,t,o,r,i,a,l){let{affectsX:u,affectsY:d}=n,{isHorizontal:f,isVertical:m}=n,p=f&&m,{xSnapped:h,ySnapped:b}=t,{minWidth:g,maxWidth:w,minHeight:y,maxHeight:C}=o,{x:v,y:S,width:_,height:I,aspectRatio:D}=e,O=Math.floor(f?h-e.pointerX:0),V=Math.floor(m?b-e.pointerY:0),ne=_+(u?-O:O),K=I+(d?-V:V),ee=-i[0]*_,J=-i[1]*I,T=Ds(ne,g,w),L=Ds(K,y,C);if(a){let q=0,Y=0;u&&O<0?q=Cn(v+O+ee,a[0][0]):!u&&O>0&&(q=Tn(v+ne+ee,a[1][0])),d&&V<0?Y=Cn(S+V+J,a[0][1]):!d&&V>0&&(Y=Tn(S+K+J,a[1][1])),T=Math.max(T,q),L=Math.max(L,Y)}if(l){let q=0,Y=0;u&&O>0?q=Tn(v+O,l[0][0]):!u&&O<0&&(q=Cn(v+ne,l[1][0])),d&&V>0?Y=Tn(S+V,l[0][1]):!d&&V<0&&(Y=Cn(S+K,l[1][1])),T=Math.max(T,q),L=Math.max(L,Y)}if(r){if(f){let q=Ds(ne/D,y,C)*D;if(T=Math.max(T,q),a){let Y=0;!u&&!d||u&&!d&&p?Y=Tn(S+J+ne/D,a[1][1])*D:Y=Cn(S+J+(u?O:-O)/D,a[0][1])*D,T=Math.max(T,Y)}if(l){let Y=0;!u&&!d||u&&!d&&p?Y=Cn(S+ne/D,l[1][1])*D:Y=Tn(S+(u?O:-O)/D,l[0][1])*D,T=Math.max(T,Y)}}if(m){let q=Ds(K*D,g,w)/D;if(L=Math.max(L,q),a){let Y=0;!u&&!d||d&&!u&&p?Y=Tn(v+K*D+ee,a[1][0])/D:Y=Cn(v+(d?V:-V)*D+ee,a[0][0])/D,L=Math.max(L,Y)}if(l){let Y=0;!u&&!d||d&&!u&&p?Y=Cn(v+K*D,l[1][0])/D:Y=Tn(v+(d?V:-V)*D,l[0][0])/D,L=Math.max(L,Y)}}}V=V+(V<0?L:-L),O=O+(O<0?T:-T),r&&(p?ne>K*D?V=(fp(u,d)?-O:O)/D:O=(fp(u,d)?-V:V)*D:f?(V=O/D,d=u):(O=V*D,u=d));let $=u?v+O:v,z=d?S+V:S;return{width:_+(u?-O:O),height:I+(d?-V:V),x:i[0]*O*(u?-1:1)+$,y:i[1]*V*(d?-1:1)+z}}var Bp={width:0,height:0,x:0,y:0},Qv={...Bp,pointerX:0,pointerY:0,aspectRatio:1};function e0(e,n,t){let o=n.position.x+e.position.x,r=n.position.y+e.position.y,i=e.measured.width??0,a=e.measured.height??0,l=t[0]*i,u=t[1]*a;return[[o-l,r-u],[o+i-l,r+a-u]]}function jp({domNode:e,nodeId:n,getStoreItems:t,onChange:o,onEnd:r}){let i=rt(e),a={controlDirection:pp("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function l({controlPosition:d,boundaries:f,keepAspectRatio:m,resizeDirection:p,onResizeStart:h,onResize:b,onResizeEnd:g,shouldResize:w}){let y={...Bp},C={...Qv};a={boundaries:f,resizeDirection:p,keepAspectRatio:m,controlDirection:pp(d)};let v,S=null,_=[],I,D,O,V=hl().on("start",ne=>{let{nodeLookup:K,transform:ee,snapGrid:J,snapToGrid:T,nodeOrigin:L,paneDomNode:$}=t();if(v=K.get(n),!v)return;S=$?.getBoundingClientRect()??null;let{xSnapped:z,ySnapped:q}=Fr(ne.sourceEvent,{transform:ee,snapGrid:J,snapToGrid:T,containerBounds:S});y={width:v.measured.width??0,height:v.measured.height??0,x:v.position.x??0,y:v.position.y??0},C={...y,pointerX:z,pointerY:q,aspectRatio:y.width/y.height},I=void 0,D=Zn(v.extent)?v.extent:void 0,v.parentId&&(v.extent==="parent"||v.expandParent)&&(I=K.get(v.parentId)),I&&v.extent==="parent"&&(D=[[0,0],[I.measured.width,I.measured.height]]),_=[],O=void 0;for(let[Y,re]of K)if(re.parentId===n&&(_.push({id:Y,position:{...re.position},extent:re.extent}),re.extent==="parent"||re.expandParent)){let oe=e0(re,v,re.origin??L);O?O=[[Math.min(oe[0][0],O[0][0]),Math.min(oe[0][1],O[0][1])],[Math.max(oe[1][0],O[1][0]),Math.max(oe[1][1],O[1][1])]]:O=oe}h?.(ne,{...y})}).on("drag",ne=>{let{transform:K,snapGrid:ee,snapToGrid:J,nodeOrigin:T}=t(),L=Fr(ne.sourceEvent,{transform:K,snapGrid:ee,snapToGrid:J,containerBounds:S}),$=[];if(!v)return;let{x:z,y:q,width:Y,height:re}=y,oe={},le=v.origin??T,{width:ke,height:ue,x:xe,y:Ne}=Zv(C,a.controlDirection,L,a.boundaries,a.keepAspectRatio,le,D,O),ge=ke!==Y,Z=ue!==re,ae=xe!==z&&ge,be=Ne!==q&&Z;if(!ae&&!be&&!ge&&!Z)return;let Se={prevValues:{...y},startX:C.x,startY:C.y,childNodes:_.map(_e=>({..._e,position:{..._e.position}}))};if((ae||be||le[0]===1||le[1]===1)&&(oe.x=ae?xe:y.x,oe.y=be?Ne:y.y,y.x=oe.x,y.y=oe.y,_.length>0)){let _e=xe-z,Te=Ne-q;for(let Pe of _)Pe.position={x:Pe.position.x-_e+le[0]*(ke-Y),y:Pe.position.y-Te+le[1]*(ue-re)},$.push(Pe)}if((ge||Z)&&(oe.width=ge&&(!a.resizeDirection||a.resizeDirection==="horizontal")?ke:y.width,oe.height=Z&&(!a.resizeDirection||a.resizeDirection==="vertical")?ue:y.height,y.width=oe.width,y.height=oe.height),I&&v.expandParent){let _e=le[0]*(oe.width??0);oe.x&&oe.x<_e&&(y.x=_e,C.x=C.x-(oe.x-_e));let Te=le[1]*(oe.height??0);oe.y&&oe.y<Te&&(y.y=Te,C.y=C.y-(oe.y-Te))}let de=Xv({width:y.width,prevWidth:Y,height:y.height,prevHeight:re,affectsX:a.controlDirection.affectsX,affectsY:a.controlDirection.affectsY}),pe={...y,direction:de};if(w?.(ne,pe)===!1){y=Se.prevValues,C.x=Se.startX,C.y=Se.startY,_.forEach((_e,Te)=>{_e.position=Se.childNodes[Te].position});return}b?.(ne,pe),o(oe,$)}).on("end",ne=>{g?.(ne,{...y}),r?.({...y})});i.call(V)}function u(){i.on(".drag",null)}return{update:l,destroy:u}}var nf=Ta(require("react"),1),of=Ta(Xp(),1);var Qp={},Zp=e=>{let n,t=new Set,o=(f,m)=>{let p=typeof f=="function"?f(n):f;if(!Object.is(p,n)){let h=n;n=m??(typeof p!="object"||p===null)?p:Object.assign({},n,p),t.forEach(b=>b(n,h))}},r=()=>n,u={setState:o,getState:r,getInitialState:()=>d,subscribe:f=>(t.add(f),()=>t.delete(f)),destroy:()=>{(Qp.env?Qp.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),t.clear()}},d=n=e(o,r,u);return u},ef=e=>e?Zp(e):Zp;var{useDebugValue:b0}=nf.default,{useSyncExternalStoreWithSelector:y0}=of.default,v0=e=>e;function wc(e,n=v0,t){let o=y0(e.subscribe,e.getState,e.getServerState||e.getInitialState,n,t);return b0(o),o}var tf=(e,n)=>{let t=ef(e),o=(r,i=n)=>wc(t,r,i);return Object.assign(o,t),o},rf=(e,n)=>e?tf(e,n):tf;function ze(e,n){if(Object.is(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;if(e instanceof Map&&n instanceof Map){if(e.size!==n.size)return!1;for(let[o,r]of e)if(!Object.is(r,n.get(o)))return!1;return!0}if(e instanceof Set&&n instanceof Set){if(e.size!==n.size)return!1;for(let o of e)if(!n.has(o))return!1;return!0}let t=Object.keys(e);if(t.length!==Object.keys(n).length)return!1;for(let o of t)if(!Object.prototype.hasOwnProperty.call(n,o)||!Object.is(e[o],n[o]))return!1;return!0}var x0=require("react-dom"),Zs=(0,j.createContext)(null),k0=Zs.Provider,Mf=wt.error001("react");function Me(e,n){let t=(0,j.useContext)(Zs);if(t===null)throw new Error(Mf);return wc(t,e,n)}function He(){let e=(0,j.useContext)(Zs);if(e===null)throw new Error(Mf);return(0,j.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var sf={display:"none"},S0={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},Df="react-flow__node-desc",Pf="react-flow__edge-desc",N0="react-flow__aria-live",_0=e=>e.ariaLiveMessage,E0=e=>e.ariaLabelConfig;function C0({rfId:e}){let n=Me(_0);return(0,U.jsx)("div",{id:`${N0}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:S0,children:n})}function T0({rfId:e,disableKeyboardA11y:n}){let t=Me(E0);return(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)("div",{id:`${Df}-${e}`,style:sf,children:n?t["node.a11yDescription.default"]:t["node.a11yDescription.keyboardDisabled"]}),(0,U.jsx)("div",{id:`${Pf}-${e}`,style:sf,children:t["edge.a11yDescription.default"]}),!n&&(0,U.jsx)(C0,{rfId:e})]})}var Qs=(0,j.forwardRef)(({position:e="top-left",children:n,className:t,style:o,...r},i)=>{let a=`${e}`.split("-");return(0,U.jsx)("div",{className:Ue(["react-flow__panel",t,...a]),style:o,ref:i,...r,children:n})});Qs.displayName="Panel";var af="https://reactflow.dev?utm_source=attribution";function I0({proOptions:e,position:n="bottom-right"}){return(0,j.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,U.jsx)(Qs,{position:n,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${af}`,children:(0,U.jsx)("a",{href:af,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var A0=e=>{let n=[],t=[];for(let[,o]of e.nodeLookup)o.selected&&n.push(o.internals.userNode);for(let[,o]of e.edgeLookup)o.selected&&t.push(o);return{selectedNodes:n,selectedEdges:t}},Ws=e=>e.id;function O0(e,n){return ze(e.selectedNodes.map(Ws),n.selectedNodes.map(Ws))&&ze(e.selectedEdges.map(Ws),n.selectedEdges.map(Ws))}function M0({onSelectionChange:e}){let n=He(),{selectedNodes:t,selectedEdges:o}=Me(A0,O0);return(0,j.useEffect)(()=>{let r={nodes:t,edges:o};e?.(r),n.getState().onSelectionChangeHandlers.forEach(i=>i(r))},[t,o,e]),null}var D0=e=>!!e.onSelectionChangeHandlers;function P0({onSelectionChange:e}){let n=Me(D0);return e||n?(0,U.jsx)(M0,{onSelectionChange:e}):null}var Lf=[0,0],L0={x:0,y:0,zoom:1},R0=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],lf=[...R0,"rfId"],$0=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),cf={translateExtent:Mo,nodeOrigin:Lf,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function H0(e){let{setNodes:n,setEdges:t,setMinZoom:o,setMaxZoom:r,setTranslateExtent:i,setNodeExtent:a,reset:l,setDefaultNodesAndEdges:u}=Me($0,ze),d=He();(0,j.useEffect)(()=>(u(e.defaultNodes,e.defaultEdges),()=>{f.current=cf,l()}),[]);let f=(0,j.useRef)(cf);return(0,j.useEffect)(()=>{for(let m of lf){let p=e[m],h=f.current[m];p!==h&&(typeof e[m]>"u"||(m==="nodes"?n(p):m==="edges"?t(p):m==="minZoom"?o(p):m==="maxZoom"?r(p):m==="translateExtent"?i(p):m==="nodeExtent"?a(p):m==="ariaLabelConfig"?d.setState({ariaLabelConfig:xp(p)}):m==="fitView"?d.setState({fitViewQueued:p}):m==="fitViewOptions"?d.setState({fitViewOptions:p}):d.setState({[m]:p})))}f.current=e},lf.map(m=>e[m])),null}function uf(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function V0(e){let[n,t]=(0,j.useState)(e==="system"?null:e);return(0,j.useEffect)(()=>{if(e!=="system"){t(e);return}let o=uf(),r=()=>t(o?.matches?"dark":"light");return r(),o?.addEventListener("change",r),()=>{o?.removeEventListener("change",r)}},[e]),n!==null?n:uf()?.matches?"dark":"light"}var df=typeof document<"u"?document:null;function Kr(e=null,n={target:df,actInsideInputWithModifier:!0}){let[t,o]=(0,j.useState)(!1),r=(0,j.useRef)(!1),i=(0,j.useRef)(new Set([])),[a,l]=(0,j.useMemo)(()=>{if(e!==null){let d=(Array.isArray(e)?e:[e]).filter(m=>typeof m=="string").map(m=>m.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),f=d.reduce((m,p)=>m.concat(...p),[]);return[d,f]}return[[],[]]},[e]);return(0,j.useEffect)(()=>{let u=n?.target??df,d=n?.actInsideInputWithModifier??!0;if(e!==null){let f=h=>{if(r.current=h.ctrlKey||h.metaKey||h.shiftKey||h.altKey,(!r.current||r.current&&!d)&&lc(h))return!1;let g=ff(h.code,l);if(i.current.add(h[g]),pf(a,i.current,!1)){let w=h.composedPath?.()?.[0]||h.target,y=w?.nodeName==="BUTTON"||w?.nodeName==="A";n.preventDefault!==!1&&(r.current||!y)&&h.preventDefault(),o(!0)}},m=h=>{let b=ff(h.code,l);pf(a,i.current,!0)?(o(!1),i.current.clear()):i.current.delete(h[b]),h.key==="Meta"&&i.current.clear(),r.current=!1},p=()=>{i.current.clear(),o(!1)};return u?.addEventListener("keydown",f),u?.addEventListener("keyup",m),window.addEventListener("blur",p),window.addEventListener("contextmenu",p),()=>{u?.removeEventListener("keydown",f),u?.removeEventListener("keyup",m),window.removeEventListener("blur",p),window.removeEventListener("contextmenu",p)}}},[e,o]),t}function pf(e,n,t){return e.filter(o=>t||o.length===n.size).some(o=>o.every(r=>n.has(r)))}function ff(e,n){return n.includes(e)?"code":"key"}var F0=()=>{let e=He();return(0,j.useMemo)(()=>({zoomIn:async n=>{let{panZoom:t}=e.getState();return t?t.scaleBy(1.2,n):!1},zoomOut:async n=>{let{panZoom:t}=e.getState();return t?t.scaleBy(1/1.2,n):!1},zoomTo:async(n,t)=>{let{panZoom:o}=e.getState();return o?o.scaleTo(n,t):!1},getZoom:()=>e.getState().transform[2],setViewport:async(n,t)=>{let{transform:[o,r,i],panZoom:a}=e.getState();return a?(await a.setViewport({x:n.x??o,y:n.y??r,zoom:n.zoom??i},t),!0):!1},getViewport:()=>{let[n,t,o]=e.getState().transform;return{x:n,y:t,zoom:o}},setCenter:async(n,t,o)=>e.getState().setCenter(n,t,o),fitBounds:async(n,t)=>{let{width:o,height:r,minZoom:i,maxZoom:a,panZoom:l}=e.getState(),u=jr(n,o,r,i,a,t?.padding??.1);return l?(await l.setViewport(u,{duration:t?.duration,ease:t?.ease,interpolate:t?.interpolate}),!0):!1},screenToFlowPosition:(n,t={})=>{let{transform:o,snapGrid:r,snapToGrid:i,domNode:a}=e.getState();if(!a)return n;let{x:l,y:u}=a.getBoundingClientRect(),d={x:n.x-l,y:n.y-u},f=t.snapGrid??r,m=t.snapToGrid??i;return Ro(d,o,m,f)},flowToScreenPosition:n=>{let{transform:t,domNode:o}=e.getState();if(!o)return n;let{x:r,y:i}=o.getBoundingClientRect(),a=Xn(n,t);return{x:a.x+r,y:a.y+i}}}),[])};function Rf(e,n){let t=[],o=new Map,r=[];for(let i of e)if(i.type==="add"){r.push(i);continue}else if(i.type==="remove"||i.type==="replace")o.set(i.id,[i]);else{let a=o.get(i.id);a?a.push(i):o.set(i.id,[i])}for(let i of n){let a=o.get(i.id);if(!a){t.push(i);continue}if(a[0].type==="remove")continue;if(a[0].type==="replace"){t.push({...a[0].item});continue}let l={...i};for(let u of a)z0(u,l);t.push(l)}return r.length&&r.forEach(i=>{i.index!==void 0?t.splice(i.index,0,{...i.item}):t.push({...i.item})}),t}function z0(e,n){switch(e.type){case"select":{n.selected=e.selected;break}case"position":{typeof e.position<"u"&&(n.position=e.position),typeof e.dragging<"u"&&(n.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(n.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(n.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(n.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(n.resizing=e.resizing);break}}}function $f(e,n){return Rf(e,n)}function Hf(e,n){return Rf(e,n)}function Qn(e,n){return{id:e,type:"select",selected:n}}function Vo(e,n=new Set){let t=[];for(let[o,r]of e){let i=n.has(o);!(r.selected===void 0&&!i)&&r.selected!==i&&t.push(Qn(r.id,i))}return t}function mf({items:e=[],lookup:n}){let t=[],o=new Map(e.map(r=>[r.id,r]));for(let[r,i]of e.entries()){let a=n.get(i.id),l=a?.internals?.userNode??a;l!==void 0&&l!==i&&t.push({id:i.id,item:i,type:"replace"}),l===void 0&&t.push({item:i,type:"add",index:r})}for(let[r]of n)o.get(r)===void 0&&t.push({id:r,type:"remove"});return t}function hf(e){return{id:e.id,type:"remove"}}var B0=nc("React Flow","https://reactflow.dev/");function xc(e,n,t={}){return Np(e,n,{...t,onError:t.onError??B0})}var gf=e=>mp(e),j0=e=>Jl(e);function Vf(e){return(0,j.forwardRef)(e)}var Ff=typeof window<"u"?j.useLayoutEffect:j.useEffect;function wf(e){let[n,t]=(0,j.useState)(BigInt(0)),[o]=(0,j.useState)(()=>U0(()=>t(r=>r+BigInt(1))));return Ff(()=>{let r=o.get();r.length&&(e(r),o.reset())},[n]),o}function U0(e){let n=[];return{get:()=>n,reset:()=>{n=[]},push:t=>{n.push(t),e()}}}var zf=(0,j.createContext)(null);function K0({children:e}){let n=He(),t=(0,j.useCallback)(l=>{let{nodes:u=[],setNodes:d,hasDefaultNodes:f,onNodesChange:m,nodeLookup:p,fitViewQueued:h,onNodesChangeMiddlewareMap:b}=n.getState(),g=u;for(let y of l)g=typeof y=="function"?y(g):y;let w=mf({items:g,lookup:p});for(let y of b.values())w=y(w);f&&d(g),w.length>0?m?.(w):h&&window.requestAnimationFrame(()=>{let{fitViewQueued:y,nodes:C,setNodes:v}=n.getState();y&&v(C)})},[]),o=wf(t),r=(0,j.useCallback)(l=>{let{edges:u=[],setEdges:d,hasDefaultEdges:f,onEdgesChange:m,edgeLookup:p}=n.getState(),h=u;for(let b of l)h=typeof b=="function"?b(h):b;f?d(h):m&&m(mf({items:h,lookup:p}))},[]),i=wf(r),a=(0,j.useMemo)(()=>({nodeQueue:o,edgeQueue:i}),[]);return(0,U.jsx)(zf.Provider,{value:a,children:e})}function q0(){let e=(0,j.useContext)(zf);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var Y0=e=>!!e.panZoom;function qr(){let e=F0(),n=He(),t=q0(),o=Me(Y0),r=(0,j.useMemo)(()=>{let i=m=>n.getState().nodeLookup.get(m),a=m=>{t.nodeQueue.push(m)},l=m=>{t.edgeQueue.push(m)},u=m=>{let{nodeLookup:p,nodeOrigin:h}=n.getState(),b=gf(m)?m:p.get(m.id),g=b.parentId?rc(b.position,b.measured,b.parentId,p,h):b.position,w={...b,position:g,width:b.measured?.width??b.width,height:b.measured?.height??b.height};return Po(w,b.parentId?void 0:h)},d=(m,p,h={replace:!1})=>{a(b=>b.map(g=>{if(g.id===m){let w=typeof p=="function"?p(g):p;return h.replace&&gf(w)?w:{...g,...w}}return g}))},f=(m,p,h={replace:!1})=>{l(b=>b.map(g=>{if(g.id===m){let w=typeof p=="function"?p(g):p;return h.replace&&j0(w)?w:{...g,...w}}return g}))};return{getNodes:()=>n.getState().nodes.map(m=>({...m})),getNode:m=>i(m)?.internals.userNode,getInternalNode:i,getEdges:()=>{let{edges:m=[]}=n.getState();return m.map(p=>({...p}))},getEdge:m=>n.getState().edgeLookup.get(m),setNodes:a,setEdges:l,addNodes:m=>{let p=Array.isArray(m)?m:[m];t.nodeQueue.push(h=>[...h,...p])},addEdges:m=>{let p=Array.isArray(m)?m:[m];t.edgeQueue.push(h=>[...h,...p])},toObject:()=>{let{nodes:m=[],edges:p=[],transform:h}=n.getState(),[b,g,w]=h;return{nodes:m.map(y=>({...y})),edges:p.map(y=>({...y})),viewport:{x:b,y:g,zoom:w}}},deleteElements:async({nodes:m=[],edges:p=[]})=>{let{nodes:h,edges:b,onNodesDelete:g,onEdgesDelete:w,triggerNodeChanges:y,triggerEdgeChanges:C,onDelete:v,onBeforeDelete:S}=n.getState(),{nodes:_,edges:I}=await wp({nodesToRemove:m,edgesToRemove:p,nodes:h,edges:b,onBeforeDelete:S}),D=I.length>0,O=_.length>0;if(D){let V=I.map(hf);w?.(I),C(V)}if(O){let V=_.map(hf);g?.(_),y(V)}return(O||D)&&v?.({nodes:_,edges:I}),{deletedNodes:_,deletedEdges:I}},getIntersectingNodes:(m,p=!0,h)=>{let b=tc(m),g=b?m:u(m),w=h!==void 0;if(!g)return[];let{nodeOrigin:y}=n.getState();return(h||n.getState().nodes).filter(C=>{let v=n.getState().nodeLookup.get(C.id);if(v&&!b&&(C.id===m.id||!v.internals.positionAbsolute))return!1;let S=Po(w?C:v,y),_=Br(S,g);return p&&_>0||_>=S.width*S.height||_>=g.width*g.height})},isNodeIntersecting:(m,p,h=!0)=>{let g=tc(m)?m:u(m);if(!g)return!1;let w=Br(g,p);return h&&w>0||w>=p.width*p.height||w>=g.width*g.height},updateNode:d,updateNodeData:(m,p,h={replace:!1})=>{d(m,b=>{let g=typeof p=="function"?p(b):p;return h.replace?{...b,data:g}:{...b,data:{...b.data,...g}}},h)},updateEdge:f,updateEdgeData:(m,p,h={replace:!1})=>{f(m,b=>{let g=typeof p=="function"?p(b):p;return h.replace?{...b,data:g}:{...b,data:{...b.data,...g}}},h)},getNodesBounds:m=>{let{nodeLookup:p,nodeOrigin:h}=n.getState();return Zl(m,{nodeLookup:p,nodeOrigin:h})},getHandleConnections:({type:m,id:p,nodeId:h})=>Array.from(n.getState().connectionLookup.get(`${h}-${m}${p?`-${p}`:""}`)?.values()??[]),getNodeConnections:({type:m,handleId:p,nodeId:h})=>Array.from(n.getState().connectionLookup.get(`${h}${m?p?`-${m}-${p}`:`-${m}`:""}`)?.values()??[]),fitView:async m=>{let p=n.getState().fitViewResolver??vp();return n.setState({fitViewQueued:!0,fitViewOptions:m,fitViewResolver:p}),t.nodeQueue.push(h=>[...h]),p.promise}}},[]);return(0,j.useMemo)(()=>({...r,...e,viewportInitialized:o}),[o])}var bf=e=>e.selected,G0=typeof window<"u"?window:void 0;function W0({deleteKeyCode:e,multiSelectionKeyCode:n}){let t=He(),{deleteElements:o}=qr(),r=Kr(e,{actInsideInputWithModifier:!1}),i=Kr(n,{target:G0});(0,j.useEffect)(()=>{if(r){let{edges:a,nodes:l}=t.getState();o({nodes:l.filter(bf),edges:a.filter(bf)}),t.setState({nodesSelectionActive:!1})}},[r]),(0,j.useEffect)(()=>{t.setState({multiSelectionActive:i})},[i])}function J0(e){let n=He();(0,j.useEffect)(()=>{let t=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let o=Vs(e.current);(o.height===0||o.width===0)&&n.getState().onError?.("004",wt.error004()),n.setState({width:o.width||500,height:o.height||500})};if(e.current){t(),window.addEventListener("resize",t);let o=new ResizeObserver(()=>t());return o.observe(e.current),()=>{window.removeEventListener("resize",t),o.disconnect()}}},[])}var ea={position:"absolute",width:"100%",height:"100%",top:0,left:0},X0=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function Z0({onPaneContextMenu:e,zoomOnScroll:n=!0,zoomOnPinch:t=!0,panOnScroll:o=!1,panActivationKeyPressed:r,panOnScrollSpeed:i=.5,panOnScrollMode:a=mn.Free,zoomOnDoubleClick:l=!0,panOnDrag:u=!0,defaultViewport:d,translateExtent:f,minZoom:m,maxZoom:p,zoomActivationKeyCode:h,preventScrolling:b=!0,children:g,noWheelClassName:w,noPanClassName:y,onViewportChange:C,isControlledViewport:v,paneClickDistance:S,selectionOnDrag:_}){let I=He(),D=(0,j.useRef)(null),{userSelectionActive:O,lib:V,connectionInProgress:ne}=Me(X0,ze),K=Kr(h),ee=(0,j.useRef)();J0(D);let J=(0,j.useCallback)(T=>{C?.({x:T[0],y:T[1],zoom:T[2]}),v||I.setState({transform:T})},[C,v]);return(0,j.useEffect)(()=>{if(D.current){ee.current=zp({domNode:D.current,minZoom:m,maxZoom:p,translateExtent:f,viewport:d,onDraggingChange:z=>I.setState(q=>q.paneDragging===z?q:{paneDragging:z}),onPanZoomStart:(z,q)=>{let{onViewportChangeStart:Y,onMoveStart:re}=I.getState();re?.(z,q),Y?.(q)},onPanZoom:(z,q)=>{let{onViewportChange:Y,onMove:re}=I.getState();re?.(z,q),Y?.(q)},onPanZoomEnd:(z,q)=>{let{onViewportChangeEnd:Y,onMoveEnd:re}=I.getState();re?.(z,q),Y?.(q)}});let{x:T,y:L,zoom:$}=ee.current.getViewport();return I.setState({panZoom:ee.current,transform:[T,L,$],domNode:D.current.closest(".react-flow")}),()=>{ee.current?.destroy()}}},[]),(0,j.useEffect)(()=>{ee.current?.update({onPaneContextMenu:e,zoomOnScroll:n,zoomOnPinch:t,panOnScroll:o,panActivationKeyPressed:r,panOnScrollSpeed:i,panOnScrollMode:a,zoomOnDoubleClick:l,panOnDrag:u,zoomActivationKeyPressed:K,preventScrolling:b,noPanClassName:y,userSelectionActive:O,noWheelClassName:w,lib:V,onTransformChange:J,connectionInProgress:ne,selectionOnDrag:_,paneClickDistance:S})},[e,n,t,o,r,i,a,l,u,K,b,y,O,w,V,J,ne,_,S]),(0,U.jsx)("div",{className:"react-flow__renderer",ref:D,style:ea,children:g})}var Q0=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function ex(){let{userSelectionActive:e,userSelectionRect:n}=Me(Q0,ze);return e&&n?(0,U.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:n.width,height:n.height,transform:`translate(${n.x}px, ${n.y}px)`}}):null}var bc=(e,n)=>t=>{t.target===n.current&&e?.(t)},tx=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function nx({isSelecting:e,selectionKeyPressed:n,selectionMode:t=Wn.Full,panOnDrag:o,autoPanOnSelection:r,paneClickDistance:i,selectionOnDrag:a,onSelectionStart:l,onSelectionEnd:u,onPaneClick:d,onPaneContextMenu:f,onPaneScroll:m,onPaneMouseEnter:p,onPaneMouseMove:h,onPaneMouseLeave:b,children:g}){let w=(0,j.useRef)(0),y=He(),{userSelectionActive:C,elementsSelectable:v,dragging:S,panBy:_,autoPanSpeed:I}=Me(tx,ze),D=v&&(e||C),O=(0,j.useRef)(null),V=(0,j.useRef)(),ne=(0,j.useRef)(new Set),K=(0,j.useRef)(new Set),ee=(0,j.useRef)(!1),J=(0,j.useRef)(!1),T=(0,j.useRef)({x:0,y:0}),L=(0,j.useRef)(!1),$=Z=>{if(J.current||ee.current||y.getState().connection.inProgress){J.current=!1,ee.current=!1;return}let{connectionClickStartHandle:ae,connection:be,onClickConnectEnd:Se,resetSelectedElements:de}=y.getState();if(ae){let pe=structuredClone(be);delete pe.inProgress,pe.toPosition=pe.toHandle?pe.toHandle.position:null,Se?.(Z.nativeEvent,pe),y.setState({connectionClickStartHandle:null})}d?.(Z),de(),y.setState({nodesSelectionActive:!1})},z=Z=>{if(Array.isArray(o)&&o?.includes(2)){Z.preventDefault();return}f?.(Z)},q=m?Z=>m(Z):void 0,Y=Z=>{J.current&&(Z.stopPropagation(),J.current=!1)},re=Z=>{if(Z.pointerType==="touch"&&o!==!1&&!n)return;let{domNode:ae,transform:be}=y.getState();if(V.current=ae?.getBoundingClientRect(),!V.current)return;let Se=Z.target===O.current;if(!Se&&!!Z.target.closest(".nokey")||!e||!(a&&Se||n)||Z.button!==0||!Z.isPrimary)return;Z.target?.setPointerCapture?.(Z.pointerId),J.current=!1;let{x:ye,y:_e}=St(Z.nativeEvent,V.current),Te=Ro({x:ye,y:_e},be);y.setState({userSelectionRect:{width:0,height:0,startX:Te.x,startY:Te.y,x:ye,y:_e}}),Se||(Z.stopPropagation(),Z.preventDefault())};function oe(Z,ae){let{userSelectionRect:be}=y.getState();if(!be)return;let{transform:Se,nodeLookup:de,edgeLookup:pe,connectionLookup:ye,triggerNodeChanges:_e,triggerEdgeChanges:Te,defaultEdgeOptions:Pe}=y.getState(),bt={x:be.startX,y:be.startY},{x:at,y:Ge}=Xn(bt,Se),lt={startX:bt.x,startY:bt.y,x:Z<at?Z:at,y:ae<Ge?ae:Ge,width:Math.abs(Z-at),height:Math.abs(ae-Ge)},Et=ne.current,yt=K.current;ne.current=new Set(Ls(de,lt,Se,t===Wn.Partial,!0).map(Je=>Je.id)),K.current=new Set;let Ze=Pe?.selectable??!0;for(let Je of ne.current){let ft=ye.get(Je);if(ft)for(let{edgeId:vt}of ft.values()){let tn=pe.get(vt);tn&&(tn.selectable??Ze)&&K.current.add(vt)}}if(!ic(Et,ne.current)){let Je=Vo(de,ne.current);_e(Je)}if(!ic(yt,K.current)){let Je=Vo(pe,K.current);Te(Je)}y.setState({userSelectionRect:lt,userSelectionActive:!0,nodesSelectionActive:!1})}function le(){if(!r||!V.current)return;let[Z,ae]=Rs(T.current,V.current,I);_({x:Z,y:ae}).then(be=>{if(!J.current||!be){w.current=requestAnimationFrame(le);return}let{x:Se,y:de}=T.current;oe(Se,de),w.current=requestAnimationFrame(le)})}let ke=()=>{cancelAnimationFrame(w.current),w.current=0,L.current=!1};(0,j.useEffect)(()=>()=>ke(),[]);let ue=Z=>{let{userSelectionRect:ae,transform:be,resetSelectedElements:Se}=y.getState();if(!V.current||!ae)return;let{x:de,y:pe}=St(Z.nativeEvent,V.current);T.current={x:de,y:pe};let ye=Xn({x:ae.startX,y:ae.startY},be);if(!J.current){let _e=n?0:i;if(Math.hypot(de-ye.x,pe-ye.y)<=_e)return;Se(),l?.(Z)}J.current=!0,L.current||(le(),L.current=!0),oe(de,pe)},xe=Z=>{if(!D){Z.target===O.current&&y.getState().connection.inProgress&&(ee.current=!0);return}Z.button===0&&(Z.target?.releasePointerCapture?.(Z.pointerId),!C&&Z.target===O.current&&y.getState().userSelectionRect&&$?.(Z),y.setState({userSelectionActive:!1,userSelectionRect:null}),J.current&&(u?.(Z),y.setState({nodesSelectionActive:ne.current.size>0})),ke())},Ne=Z=>{Z.target?.releasePointerCapture?.(Z.pointerId),ke()},ge=o===!0||Array.isArray(o)&&o.includes(0);return(0,U.jsxs)("div",{className:Ue(["react-flow__pane",{draggable:ge,dragging:S,selection:e}]),onClick:D?void 0:bc($,O),onContextMenu:bc(z,O),onWheel:bc(q,O),onPointerEnter:D?void 0:p,onPointerMove:D?ue:h,onPointerUp:xe,onPointerCancel:D?Ne:void 0,onPointerDownCapture:D?re:void 0,onClickCapture:D?Y:void 0,onPointerLeave:b,ref:O,style:ea,children:[g,(0,U.jsx)(ex,{})]})}function vc({id:e,store:n,unselect:t=!1,nodeRef:o}){let{addSelectedNodes:r,unselectNodesAndEdges:i,multiSelectionActive:a,nodeLookup:l,onError:u}=n.getState(),d=l.get(e);if(!d){u?.("012",wt.error012(e));return}n.setState({nodesSelectionActive:!1}),d.selected?(t||d.selected&&a)&&(i({nodes:[d],edges:[]}),requestAnimationFrame(()=>o?.current?.blur())):r([e])}function Bf({nodeRef:e,disabled:n=!1,noDragClassName:t,handleSelector:o,nodeId:r,isSelectable:i,nodeClickDistance:a}){let l=He(),[u,d]=(0,j.useState)(!1),f=(0,j.useRef)();return(0,j.useEffect)(()=>{if(!n)return f.current=Dp({getStoreItems:()=>l.getState(),onNodeMouseDown:m=>{vc({id:m,store:l,nodeRef:e})},onDragStart:()=>{d(!0)},onDragStop:()=>{d(!1)}}),()=>{f.current?.destroy(),f.current=void 0}},[n,l,e]),(0,j.useEffect)(()=>{n||!e.current||!f.current||f.current.update({noDragClassName:t,handleSelector:o,domNode:e.current,isSelectable:i,nodeId:r,nodeClickDistance:a})},[t,o,n,i,e,r,a]),u}var ox=e=>n=>n.selected&&(n.draggable||e&&typeof n.draggable>"u");function jf(){let e=He();return(0,j.useCallback)(t=>{let{nodeExtent:o,snapToGrid:r,snapGrid:i,nodesDraggable:a,onError:l,updateNodePositions:u,nodeLookup:d,nodeOrigin:f}=e.getState(),m=new Map,p=ox(a),h=r?i[0]:5,b=r?i[1]:5,g=t.direction.x*h*t.factor,w=t.direction.y*b*t.factor;for(let[,y]of d){if(!p(y))continue;let C={x:y.internals.positionAbsolute.x+g,y:y.internals.positionAbsolute.y+w};r&&(C=Lo(C,i));let{position:v,positionAbsolute:S}=Ql({nodeId:y.id,nextPosition:C,nodeLookup:d,nodeExtent:o,nodeOrigin:f,onError:l});y.position=v,y.internals.positionAbsolute=S,m.set(y.id,y)}u(m)},[])}var kc=(0,j.createContext)(null),rx=kc.Provider;kc.Consumer;var Uf=()=>(0,j.useContext)(kc),ix=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),Kf=(0,j.createContext)(null);function sx({children:e}){let n=Me(ix,ze);return(0,U.jsx)(Kf.Provider,{value:n,children:e})}function ax(){let e=(0,j.useContext)(Kf);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var lx={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},cx=(e,n,t)=>o=>{let{connectionClickStartHandle:r,connectionMode:i,connection:a}=o,{fromHandle:l,toHandle:u,isValid:d}=a;if(!l&&!r)return lx;let f=u?.nodeId===e&&u?.id===n&&u?.type===t;return{connectingFrom:l?.nodeId===e&&l?.id===n&&l?.type===t,connectingTo:f,clickConnecting:r?.nodeId===e&&r?.id===n&&r?.type===t,isPossibleEndHandle:i===An.Strict?l?.type!==t:e!==l?.nodeId||n!==l?.id,connectionInProcess:!!l,clickConnectionInProcess:!!r,valid:f&&d}};function ux({type:e="source",position:n=me.Top,isValidConnection:t,isConnectable:o=!0,isConnectableStart:r=!0,isConnectableEnd:i=!0,id:a,onConnect:l,children:u,className:d,onMouseDown:f,onTouchStart:m,...p},h){let b=a||null,g=e==="target",w=He(),y=Uf(),{connectOnClick:C,noPanClassName:v,rfId:S}=ax(),{connectingFrom:_,connectingTo:I,clickConnecting:D,isPossibleEndHandle:O,connectionInProcess:V,clickConnectionInProcess:ne,valid:K}=Me(cx(y,b,e),ze);y||w.getState().onError?.("010",wt.error010());let ee=L=>{let{defaultEdgeOptions:$,onConnect:z,hasDefaultEdges:q}=w.getState(),Y={...$,...L};if(q){let{edges:re,setEdges:oe,onError:le}=w.getState();oe(xc(Y,re,{onError:le}))}z?.(Y),l?.(Y)},J=L=>{if(!y)return;let $=cc(L.nativeEvent);if(r&&($&&L.button===0||!$)){let z=w.getState();qs.onPointerDown(L.nativeEvent,{handleDomNode:L.currentTarget,autoPanOnConnect:z.autoPanOnConnect,connectionMode:z.connectionMode,connectionRadius:z.connectionRadius,domNode:z.domNode,nodeLookup:z.nodeLookup,lib:z.lib,isTarget:g,handleId:b,nodeId:y,flowId:z.rfId,panBy:z.panBy,cancelConnection:z.cancelConnection,onConnectStart:z.onConnectStart,onConnectEnd:(...q)=>w.getState().onConnectEnd?.(...q),updateConnection:z.updateConnection,onConnect:ee,isValidConnection:t||((...q)=>w.getState().isValidConnection?.(...q)??!0),getTransform:()=>w.getState().transform,getFromHandle:()=>w.getState().connection.fromHandle,autoPanSpeed:z.autoPanSpeed,dragThreshold:z.connectionDragThreshold})}$?f?.(L):m?.(L)},T=L=>{let{onClickConnectStart:$,onClickConnectEnd:z,connectionClickStartHandle:q,connectionMode:Y,isValidConnection:re,lib:oe,rfId:le,nodeLookup:ke,connection:ue}=w.getState();if(!y||!q&&!r)return;if(!q){$?.(L.nativeEvent,{nodeId:y,handleId:b,handleType:e}),w.setState({connectionClickStartHandle:{nodeId:y,type:e,id:b}});return}let xe=ac(L.target),Ne=t||re,{connection:ge,isValid:Z}=qs.isValid(L.nativeEvent,{handle:{nodeId:y,id:b,type:e},connectionMode:Y,fromNodeId:q.nodeId,fromHandleId:q.id||null,fromType:q.type,isValidConnection:Ne,flowId:le,doc:xe,lib:oe,nodeLookup:ke});Z&&ge&&ee(ge);let ae=structuredClone(ue);delete ae.inProgress,ae.toPosition=ae.toHandle?ae.toHandle.position:null,z?.(L,ae),w.setState({connectionClickStartHandle:null})};return(0,U.jsx)("div",{"data-handleid":b,"data-nodeid":y,"data-handlepos":n,"data-id":`${S}-${y}-${b}-${e}`,className:Ue(["react-flow__handle",`react-flow__handle-${n}`,"nodrag",v,d,{source:!g,target:g,connectable:o,connectablestart:r,connectableend:i,clickconnecting:D,connectingfrom:_,connectingto:I,valid:K,connectionindicator:o&&(!V||O)&&(V||ne?i:r)}]),onMouseDown:J,onTouchStart:J,onClick:C?T:void 0,ref:h,...p,children:u})}var _t=(0,j.memo)(Vf(ux));function dx({data:e,isConnectable:n,sourcePosition:t=me.Bottom}){return(0,U.jsxs)(U.Fragment,{children:[e?.label,(0,U.jsx)(_t,{type:"source",position:t,isConnectable:n})]})}function px({data:e,isConnectable:n,targetPosition:t=me.Top,sourcePosition:o=me.Bottom}){return(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(_t,{type:"target",position:t,isConnectable:n}),e?.label,(0,U.jsx)(_t,{type:"source",position:o,isConnectable:n})]})}function fx(){return null}function mx({data:e,isConnectable:n,targetPosition:t=me.Top}){return(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(_t,{type:"target",position:t,isConnectable:n}),e?.label]})}var Xs={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},yf={input:dx,default:px,output:mx,group:fx};function hx(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var gx=e=>{let{width:n,height:t,x:o,y:r}=Do(e.nodeLookup,{filter:i=>!!i.selected});return{width:kt(n)?n:null,height:kt(t)?t:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${o}px,${r}px)`}};function wx({onSelectionContextMenu:e,noPanClassName:n,disableKeyboardA11y:t}){let o=He(),{width:r,height:i,transformString:a,userSelectionActive:l}=Me(gx,ze),u=jf(),d=(0,j.useRef)(null);(0,j.useEffect)(()=>{t||d.current?.focus({preventScroll:!0})},[t]);let f=!l&&r!==null&&i!==null;if(Bf({nodeRef:d,disabled:!f}),!f)return null;let m=e?h=>{let b=o.getState().nodes.filter(g=>g.selected);e(h,b)}:void 0,p=h=>{Object.prototype.hasOwnProperty.call(Xs,h.key)&&(h.preventDefault(),u({direction:Xs[h.key],factor:h.shiftKey?4:1}))};return(0,U.jsx)("div",{className:Ue(["react-flow__nodesselection","react-flow__container",n]),style:{transform:a},children:(0,U.jsx)("div",{ref:d,className:"react-flow__nodesselection-rect",onContextMenu:m,tabIndex:t?void 0:-1,onKeyDown:t?void 0:p,style:{width:r,height:i}})})}var vf=typeof window<"u"?window:void 0,bx=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function qf({children:e,onPaneClick:n,onPaneMouseEnter:t,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:a,paneClickDistance:l,deleteKeyCode:u,selectionKeyCode:d,selectionOnDrag:f,selectionMode:m,onSelectionStart:p,onSelectionEnd:h,multiSelectionKeyCode:b,panActivationKeyCode:g,zoomActivationKeyCode:w,elementsSelectable:y,zoomOnScroll:C,zoomOnPinch:v,panOnScroll:S,panOnScrollSpeed:_,panOnScrollMode:I,zoomOnDoubleClick:D,panOnDrag:O,autoPanOnSelection:V,defaultViewport:ne,translateExtent:K,minZoom:ee,maxZoom:J,preventScrolling:T,onSelectionContextMenu:L,noWheelClassName:$,noPanClassName:z,disableKeyboardA11y:q,onViewportChange:Y,isControlledViewport:re}){let{nodesSelectionActive:oe,userSelectionActive:le}=Me(bx,ze),ke=Kr(d,{target:vf}),ue=Kr(g,{target:vf}),xe=ue||O,Ne=ue||S,ge=f&&xe!==!0,Z=ke||le||ge;return W0({deleteKeyCode:u,multiSelectionKeyCode:b}),(0,U.jsx)(Z0,{onPaneContextMenu:i,elementsSelectable:y,zoomOnScroll:C,zoomOnPinch:v,panOnScroll:Ne,panActivationKeyPressed:ue,panOnScrollSpeed:_,panOnScrollMode:I,zoomOnDoubleClick:D,panOnDrag:!ke&&xe,defaultViewport:ne,translateExtent:K,minZoom:ee,maxZoom:J,zoomActivationKeyCode:w,preventScrolling:T,noWheelClassName:$,noPanClassName:z,onViewportChange:Y,isControlledViewport:re,paneClickDistance:l,selectionOnDrag:ge,children:(0,U.jsxs)(nx,{onSelectionStart:p,onSelectionEnd:h,onPaneClick:n,onPaneMouseEnter:t,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:a,panOnDrag:xe,autoPanOnSelection:V,isSelecting:!!Z,selectionMode:m,selectionKeyPressed:ke,paneClickDistance:l,selectionOnDrag:ge,children:[e,oe&&(0,U.jsx)(wx,{onSelectionContextMenu:L,noPanClassName:z,disableKeyboardA11y:q})]})})}qf.displayName="FlowRenderer";var yx=(0,j.memo)(qf),vx=e=>n=>e?Ls(n.nodeLookup,{x:0,y:0,width:n.width,height:n.height},n.transform,!0).map(t=>t.id):Array.from(n.nodeLookup.keys());function xx(e){return Me((0,j.useCallback)(vx(e),[e]),ze)}var kx=e=>e.updateNodeInternals;function Sx(){let e=Me(kx),[n]=(0,j.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(t=>{let o=new Map;t.forEach(r=>{let i=r.target.getAttribute("data-id");o.set(i,{id:i,nodeElement:r.target,force:!0})}),e(o)}));return(0,j.useEffect)(()=>()=>{n?.disconnect()},[n]),n}function Nx({node:e,nodeType:n,hasDimensions:t,resizeObserver:o}){let r=He(),i=(0,j.useRef)(null),a=(0,j.useRef)(null),l=(0,j.useRef)(e.sourcePosition),u=(0,j.useRef)(e.targetPosition),d=(0,j.useRef)(n),f=t&&!!e.internals.handleBounds;return(0,j.useEffect)(()=>{i.current&&!e.hidden&&(!f||a.current!==i.current)&&(a.current&&o?.unobserve(a.current),o?.observe(i.current),a.current=i.current)},[f,e.hidden]),(0,j.useEffect)(()=>()=>{a.current&&(o?.unobserve(a.current),a.current=null)},[]),(0,j.useEffect)(()=>{if(i.current){let m=d.current!==n,p=l.current!==e.sourcePosition,h=u.current!==e.targetPosition;(m||p||h)&&(d.current=n,l.current=e.sourcePosition,u.current=e.targetPosition,r.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:i.current,force:!0}]])))}},[e.id,n,e.sourcePosition,e.targetPosition]),i}function _x({id:e,onClick:n,onMouseEnter:t,onMouseMove:o,onMouseLeave:r,onContextMenu:i,onDoubleClick:a,nodesDraggable:l,elementsSelectable:u,nodesConnectable:d,nodesFocusable:f,resizeObserver:m,noDragClassName:p,noPanClassName:h,disableKeyboardA11y:b,rfId:g,nodeTypes:w,nodeClickDistance:y,onError:C}){let{node:v,internals:S,isParent:_}=Me(Z=>{let ae=Z.nodeLookup.get(e),be=Z.parentLookup.has(e);return{node:ae,internals:ae.internals,isParent:be}},ze),I=v.type||"default",D=w?.[I]||yf[I];D===void 0&&(C?.("003",wt.error003(I)),I="default",D=w?.default||yf.default);let O=!!(v.draggable||l&&typeof v.draggable>"u"),V=!!(v.selectable||u&&typeof v.selectable>"u"),ne=!!(v.connectable||d&&typeof v.connectable>"u"),K=!!(v.focusable||f&&typeof v.focusable>"u"),ee=He(),J=oc(v),T=Nx({node:v,nodeType:I,hasDimensions:J,resizeObserver:m}),L=Bf({nodeRef:T,disabled:v.hidden||!O,noDragClassName:p,handleSelector:v.dragHandle,nodeId:e,isSelectable:V,nodeClickDistance:y}),$=jf();if(v.hidden)return null;let z=Nt(v),q=hx(v),Y=V||O||n||t||o||r,re=t?Z=>t(Z,{...S.userNode}):void 0,oe=o?Z=>o(Z,{...S.userNode}):void 0,le=r?Z=>r(Z,{...S.userNode}):void 0,ke=i?Z=>i(Z,{...S.userNode}):void 0,ue=a?Z=>a(Z,{...S.userNode}):void 0,xe=Z=>{let{selectNodesOnDrag:ae,nodeDragThreshold:be}=ee.getState();V&&(!ae||!O||be>0)&&vc({id:e,store:ee,nodeRef:T}),n&&n(Z,{...S.userNode})},Ne=Z=>{if(!(lc(Z.nativeEvent)||b)){if(Yl.includes(Z.key)&&V){let ae=Z.key==="Escape";vc({id:e,store:ee,unselect:ae,nodeRef:T})}else if(O&&v.selected&&Object.prototype.hasOwnProperty.call(Xs,Z.key)){Z.preventDefault();let{ariaLabelConfig:ae}=ee.getState();ee.setState({ariaLiveMessage:ae["node.a11yDescription.ariaLiveMessage"]({direction:Z.key.replace("Arrow","").toLowerCase(),x:~~S.positionAbsolute.x,y:~~S.positionAbsolute.y})}),$({direction:Xs[Z.key],factor:Z.shiftKey?4:1})}}},ge=()=>{if(b||!T.current?.matches(":focus-visible"))return;let{transform:Z,width:ae,height:be,autoPanOnNodeFocus:Se,setCenter:de}=ee.getState();if(!Se)return;Ls(new Map([[e,v]]),{x:0,y:0,width:ae,height:be},Z,!0).length>0||de(v.position.x+z.width/2,v.position.y+z.height/2,{zoom:Z[2]})};return(0,U.jsx)("div",{className:Ue(["react-flow__node",`react-flow__node-${I}`,{[h]:O},v.className,{selected:v.selected,selectable:V,parent:_,draggable:O,dragging:L}]),ref:T,style:{zIndex:S.z,transform:`translate(${S.positionAbsolute.x}px,${S.positionAbsolute.y}px)`,pointerEvents:Y?"all":"none",visibility:J?"visible":"hidden",...v.style,...q},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:re,onMouseMove:oe,onMouseLeave:le,onContextMenu:ke,onClick:xe,onDoubleClick:ue,onKeyDown:K?Ne:void 0,tabIndex:K?0:void 0,onFocus:K?ge:void 0,role:v.ariaRole??(K?"group":void 0),"aria-roledescription":"node","aria-describedby":b?void 0:`${Df}-${g}`,"aria-label":v.ariaLabel,...v.domAttributes,children:(0,U.jsx)(rx,{value:e,children:(0,U.jsx)(D,{id:e,data:v.data,type:I,positionAbsoluteX:S.positionAbsolute.x,positionAbsoluteY:S.positionAbsolute.y,selected:v.selected??!1,selectable:V,draggable:O,deletable:v.deletable??!0,isConnectable:ne,sourcePosition:v.sourcePosition,targetPosition:v.targetPosition,dragging:L,dragHandle:v.dragHandle,zIndex:S.z,parentId:v.parentId,...z})})})}var Ex=(0,j.memo)(_x),Cx=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function Yf(e){let{nodesConnectable:n,nodesFocusable:t,elementsSelectable:o,onError:r}=Me(Cx,ze),i=xx(e.onlyRenderVisibleElements),a=Sx();return(0,U.jsx)("div",{className:"react-flow__nodes",style:ea,children:i.map(l=>(0,U.jsx)(Ex,{id:l,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:a,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:n,nodesFocusable:t,elementsSelectable:o,nodeClickDistance:e.nodeClickDistance,onError:r},l))})}Yf.displayName="NodeRenderer";var Tx=(0,j.memo)(Yf);function Ix(e){return Me((0,j.useCallback)(t=>{if(!e)return t.edges.map(r=>r.id);let o=[];if(t.width&&t.height)for(let r of t.edges){let i=t.nodeLookup.get(r.source),a=t.nodeLookup.get(r.target);i&&a&&Sp({sourceNode:i,targetNode:a,width:t.width,height:t.height,transform:t.transform})&&o.push(r.id)}return o},[e]),ze)}var Ax=({color:e="none",strokeWidth:n=1})=>{let t={strokeWidth:n,...e&&{stroke:e}};return(0,U.jsx)("polyline",{className:"arrow",style:t,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},Ox=({color:e="none",strokeWidth:n=1})=>{let t={strokeWidth:n,...e&&{stroke:e,fill:e}};return(0,U.jsx)("polyline",{className:"arrowclosed",style:t,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},xf={[Ao.Arrow]:Ax,[Ao.ArrowClosed]:Ox};function Mx(e){let n=He();return(0,j.useMemo)(()=>Object.prototype.hasOwnProperty.call(xf,e)?xf[e]:(n.getState().onError?.("009",wt.error009(e)),null),[e])}var Dx=({id:e,type:n,color:t,width:o=12.5,height:r=12.5,markerUnits:i="strokeWidth",strokeWidth:a,orient:l="auto-start-reverse"})=>{let u=Mx(n);return u?(0,U.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${o}`,markerHeight:`${r}`,viewBox:"-10 -10 20 20",markerUnits:i,orient:l,refX:"0",refY:"0",children:(0,U.jsx)(u,{color:t,strokeWidth:a})}):null},Gf=({defaultColor:e,rfId:n})=>{let t=Me(i=>i.edges),o=Me(i=>i.defaultEdgeOptions),r=(0,j.useMemo)(()=>Ep(t,{id:n,defaultColor:e,defaultMarkerStart:o?.markerStart,defaultMarkerEnd:o?.markerEnd}),[t,o,n,e]);return r.length?(0,U.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,U.jsx)("defs",{children:r.map(i=>(0,U.jsx)(Dx,{id:i.id,type:i.type,color:i.color,width:i.width,height:i.height,markerUnits:i.markerUnits,strokeWidth:i.strokeWidth,orient:i.orient},i.id))})}):null};Gf.displayName="MarkerDefinitions";var Px=(0,j.memo)(Gf);function Wf({x:e,y:n,label:t,labelStyle:o,labelShowBg:r=!0,labelBgStyle:i,labelBgPadding:a=[2,4],labelBgBorderRadius:l=2,children:u,className:d,...f}){let[m,p]=(0,j.useState)({x:1,y:0,width:0,height:0}),h=Ue(["react-flow__edge-textwrapper",d]),b=(0,j.useRef)(null);return(0,j.useEffect)(()=>{if(b.current){let g=b.current.getBBox();p({x:g.x,y:g.y,width:g.width,height:g.height})}},[t]),t?(0,U.jsxs)("g",{transform:`translate(${e-m.width/2} ${n-m.height/2})`,className:h,visibility:m.width?"visible":"hidden",...f,children:[r&&(0,U.jsx)("rect",{width:m.width+2*a[0],x:-a[0],y:-a[1],height:m.height+2*a[1],className:"react-flow__edge-textbg",style:i,rx:l,ry:l}),(0,U.jsx)("text",{className:"react-flow__edge-text",y:m.height/2,dy:"0.3em",ref:b,style:o,children:t}),u]}):null}Wf.displayName="EdgeText";var Lx=(0,j.memo)(Wf);function ta({path:e,labelX:n,labelY:t,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:a,labelBgPadding:l,labelBgBorderRadius:u,interactionWidth:d=20,...f}){return(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)("path",{...f,d:e,fill:"none",className:Ue(["react-flow__edge-path",f.className])}),d?(0,U.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:d,className:"react-flow__edge-interaction"}):null,o&&kt(n)&&kt(t)?(0,U.jsx)(Lx,{x:n,y:t,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:a,labelBgPadding:l,labelBgBorderRadius:u}):null]})}function kf({pos:e,x1:n,y1:t,x2:o,y2:r}){return e===me.Left||e===me.Right?[.5*(n+o),t]:[n,.5*(t+r)]}function Jf({sourceX:e,sourceY:n,sourcePosition:t=me.Bottom,targetX:o,targetY:r,targetPosition:i=me.Top}){let[a,l]=kf({pos:t,x1:e,y1:n,x2:o,y2:r}),[u,d]=kf({pos:i,x1:o,y1:r,x2:e,y2:n}),[f,m,p,h]=Fs({sourceX:e,sourceY:n,targetX:o,targetY:r,sourceControlX:a,sourceControlY:l,targetControlX:u,targetControlY:d});return[`M${e},${n} C${a},${l} ${u},${d} ${o},${r}`,f,m,p,h]}function Xf(e){return(0,j.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,sourcePosition:a,targetPosition:l,label:u,labelStyle:d,labelShowBg:f,labelBgStyle:m,labelBgPadding:p,labelBgBorderRadius:h,style:b,markerEnd:g,markerStart:w,interactionWidth:y})=>{let[C,v,S]=Jf({sourceX:t,sourceY:o,sourcePosition:a,targetX:r,targetY:i,targetPosition:l}),_=e.isInternal?void 0:n;return(0,U.jsx)(ta,{id:_,path:C,labelX:v,labelY:S,label:u,labelStyle:d,labelShowBg:f,labelBgStyle:m,labelBgPadding:p,labelBgBorderRadius:h,style:b,markerEnd:g,markerStart:w,interactionWidth:y})})}var Rx=Xf({isInternal:!1}),Zf=Xf({isInternal:!0});Rx.displayName="SimpleBezierEdge";Zf.displayName="SimpleBezierEdgeInternal";function Qf(e){return(0,j.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,label:a,labelStyle:l,labelShowBg:u,labelBgStyle:d,labelBgPadding:f,labelBgBorderRadius:m,style:p,sourcePosition:h=me.Bottom,targetPosition:b=me.Top,markerEnd:g,markerStart:w,pathOptions:y,interactionWidth:C})=>{let[v,S,_]=Ur({sourceX:t,sourceY:o,sourcePosition:h,targetX:r,targetY:i,targetPosition:b,borderRadius:y?.borderRadius,offset:y?.offset,stepPosition:y?.stepPosition}),I=e.isInternal?void 0:n;return(0,U.jsx)(ta,{id:I,path:v,labelX:S,labelY:_,label:a,labelStyle:l,labelShowBg:u,labelBgStyle:d,labelBgPadding:f,labelBgBorderRadius:m,style:p,markerEnd:g,markerStart:w,interactionWidth:C})})}var em=Qf({isInternal:!1}),tm=Qf({isInternal:!0});em.displayName="SmoothStepEdge";tm.displayName="SmoothStepEdgeInternal";function nm(e){return(0,j.memo)(({id:n,...t})=>{let o=e.isInternal?void 0:n;return(0,U.jsx)(em,{...t,id:o,pathOptions:(0,j.useMemo)(()=>({borderRadius:0,offset:t.pathOptions?.offset}),[t.pathOptions?.offset])})})}var $x=nm({isInternal:!1}),om=nm({isInternal:!0});$x.displayName="StepEdge";om.displayName="StepEdgeInternal";function rm(e){return(0,j.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,label:a,labelStyle:l,labelShowBg:u,labelBgStyle:d,labelBgPadding:f,labelBgBorderRadius:m,style:p,markerEnd:h,markerStart:b,interactionWidth:g})=>{let[w,y,C]=Bs({sourceX:t,sourceY:o,targetX:r,targetY:i}),v=e.isInternal?void 0:n;return(0,U.jsx)(ta,{id:v,path:w,labelX:y,labelY:C,label:a,labelStyle:l,labelShowBg:u,labelBgStyle:d,labelBgPadding:f,labelBgBorderRadius:m,style:p,markerEnd:h,markerStart:b,interactionWidth:g})})}var Hx=rm({isInternal:!1}),im=rm({isInternal:!0});Hx.displayName="StraightEdge";im.displayName="StraightEdgeInternal";function sm(e){return(0,j.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,sourcePosition:a=me.Bottom,targetPosition:l=me.Top,label:u,labelStyle:d,labelShowBg:f,labelBgStyle:m,labelBgPadding:p,labelBgBorderRadius:h,style:b,markerEnd:g,markerStart:w,pathOptions:y,interactionWidth:C})=>{let[v,S,_]=zs({sourceX:t,sourceY:o,sourcePosition:a,targetX:r,targetY:i,targetPosition:l,curvature:y?.curvature}),I=e.isInternal?void 0:n;return(0,U.jsx)(ta,{id:I,path:v,labelX:S,labelY:_,label:u,labelStyle:d,labelShowBg:f,labelBgStyle:m,labelBgPadding:p,labelBgBorderRadius:h,style:b,markerEnd:g,markerStart:w,interactionWidth:C})})}var Vx=sm({isInternal:!1}),am=sm({isInternal:!0});Vx.displayName="BezierEdge";am.displayName="BezierEdgeInternal";var Sf={default:am,straight:im,step:om,smoothstep:tm,simplebezier:Zf},Nf={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},Fx=(e,n,t)=>t===me.Left?e-n:t===me.Right?e+n:e,zx=(e,n,t)=>t===me.Top?e-n:t===me.Bottom?e+n:e,_f="react-flow__edgeupdater";function Ef({position:e,centerX:n,centerY:t,radius:o=10,onMouseDown:r,onMouseEnter:i,onMouseOut:a,type:l}){return(0,U.jsx)("circle",{onMouseDown:r,onMouseEnter:i,onMouseOut:a,className:Ue([_f,`${_f}-${l}`]),cx:Fx(n,o,e),cy:zx(t,o,e),r:o,stroke:"transparent",fill:"transparent"})}function Bx({isReconnectable:e,reconnectRadius:n,edge:t,sourceX:o,sourceY:r,targetX:i,targetY:a,sourcePosition:l,targetPosition:u,onReconnect:d,onReconnectStart:f,onReconnectEnd:m,setReconnecting:p,setUpdateHover:h}){let b=He(),g=(S,_)=>{if(S.button!==0)return;let{autoPanOnConnect:I,domNode:D,connectionMode:O,connectionRadius:V,lib:ne,onConnectStart:K,cancelConnection:ee,nodeLookup:J,rfId:T,panBy:L,updateConnection:$}=b.getState(),z=_.type==="target",q=(oe,le)=>{p(!1),m?.(oe,t,_.type,le)},Y=oe=>d?.(t,oe),re=(oe,le)=>{p(!0),f?.(S,t,_.type),K?.(oe,le)};qs.onPointerDown(S.nativeEvent,{autoPanOnConnect:I,connectionMode:O,connectionRadius:V,domNode:D,handleId:_.id,nodeId:_.nodeId,nodeLookup:J,isTarget:z,edgeUpdaterType:_.type,lib:ne,flowId:T,cancelConnection:ee,panBy:L,isValidConnection:(...oe)=>b.getState().isValidConnection?.(...oe)??!0,onConnect:Y,onConnectStart:re,onConnectEnd:(...oe)=>b.getState().onConnectEnd?.(...oe),onReconnectEnd:q,updateConnection:$,getTransform:()=>b.getState().transform,getFromHandle:()=>b.getState().connection.fromHandle,dragThreshold:b.getState().connectionDragThreshold,handleDomNode:S.currentTarget})},w=S=>g(S,{nodeId:t.target,id:t.targetHandle??null,type:"target"}),y=S=>g(S,{nodeId:t.source,id:t.sourceHandle??null,type:"source"}),C=()=>h(!0),v=()=>h(!1);return(0,U.jsxs)(U.Fragment,{children:[(e===!0||e==="source")&&(0,U.jsx)(Ef,{position:l,centerX:o,centerY:r,radius:n,onMouseDown:w,onMouseEnter:C,onMouseOut:v,type:"source"}),(e===!0||e==="target")&&(0,U.jsx)(Ef,{position:u,centerX:i,centerY:a,radius:n,onMouseDown:y,onMouseEnter:C,onMouseOut:v,type:"target"})]})}function jx({id:e,edgesFocusable:n,edgesReconnectable:t,elementsSelectable:o,onClick:r,onDoubleClick:i,onContextMenu:a,onMouseEnter:l,onMouseMove:u,onMouseLeave:d,reconnectRadius:f,onReconnect:m,onReconnectStart:p,onReconnectEnd:h,rfId:b,edgeTypes:g,noPanClassName:w,onError:y,disableKeyboardA11y:C}){let v=Me(de=>de.edgeLookup.get(e)),S=Me(de=>de.defaultEdgeOptions);v=S?{...S,...v}:v;let _=v.type||"default",I=g?.[_]||Sf[_];I===void 0&&(y?.("011",wt.error011(_)),_="default",I=g?.default||Sf.default);let D=!!(v.focusable||n&&typeof v.focusable>"u"),O=typeof m<"u"&&(v.reconnectable||t&&typeof v.reconnectable>"u"),V=!!(v.selectable||o&&typeof v.selectable>"u"),ne=(0,j.useRef)(null),[K,ee]=(0,j.useState)(!1),[J,T]=(0,j.useState)(!1),L=He(),{zIndex:$=v.zIndex,sourceX:z,sourceY:q,targetX:Y,targetY:re,sourcePosition:oe,targetPosition:le}=Me((0,j.useCallback)(de=>{let pe=de.nodeLookup.get(v.source),ye=de.nodeLookup.get(v.target);if(!pe||!ye)return Nf;let _e=_p({id:e,sourceNode:pe,targetNode:ye,sourceHandle:v.sourceHandle||null,targetHandle:v.targetHandle||null,connectionMode:de.connectionMode,onError:y}),Te=kp({selected:v.selected,zIndex:v.zIndex,sourceNode:pe,targetNode:ye,elevateOnSelect:de.elevateEdgesOnSelect,zIndexMode:de.zIndexMode});return{..._e||Nf,zIndex:Te}},[v.source,v.target,v.sourceHandle,v.targetHandle,v.selected,v.zIndex,y]),ze),ke=(0,j.useMemo)(()=>v.markerStart?`url('#${js(v.markerStart,b)}')`:void 0,[v.markerStart,b]),ue=(0,j.useMemo)(()=>v.markerEnd?`url('#${js(v.markerEnd,b)}')`:void 0,[v.markerEnd,b]);if(v.hidden||z===null||q===null||Y===null||re===null)return null;let xe=de=>{let{addSelectedEdges:pe,unselectNodesAndEdges:ye,multiSelectionActive:_e}=L.getState();V&&(L.setState({nodesSelectionActive:!1}),v.selected&&_e?(ye({nodes:[],edges:[v]}),ne.current?.blur()):pe([e])),r&&r(de,v)},Ne=i?de=>{i(de,{...v})}:void 0,ge=a?de=>{a(de,{...v})}:void 0,Z=l?de=>{l(de,{...v})}:void 0,ae=u?de=>{u(de,{...v})}:void 0,be=d?de=>{d(de,{...v})}:void 0,Se=de=>{if(!C&&Yl.includes(de.key)&&V){let{unselectNodesAndEdges:pe,addSelectedEdges:ye}=L.getState();de.key==="Escape"?(ne.current?.blur(),pe({edges:[v]})):ye([e])}};return(0,U.jsx)("svg",{style:{zIndex:$},children:(0,U.jsxs)("g",{className:Ue(["react-flow__edge",`react-flow__edge-${_}`,v.className,w,{selected:v.selected,animated:v.animated,inactive:!V&&!r,updating:K,selectable:V}]),onClick:xe,onDoubleClick:Ne,onContextMenu:ge,onMouseEnter:Z,onMouseMove:ae,onMouseLeave:be,onKeyDown:D?Se:void 0,tabIndex:D?0:void 0,role:v.ariaRole??(D?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":v.ariaLabel===null?void 0:v.ariaLabel||`Edge from ${v.source} to ${v.target}`,"aria-describedby":D?`${Pf}-${b}`:void 0,ref:ne,...v.domAttributes,children:[!J&&(0,U.jsx)(I,{id:e,source:v.source,target:v.target,type:v.type,selected:v.selected,animated:v.animated,selectable:V,deletable:v.deletable??!0,label:v.label,labelStyle:v.labelStyle,labelShowBg:v.labelShowBg,labelBgStyle:v.labelBgStyle,labelBgPadding:v.labelBgPadding,labelBgBorderRadius:v.labelBgBorderRadius,sourceX:z,sourceY:q,targetX:Y,targetY:re,sourcePosition:oe,targetPosition:le,data:v.data,style:v.style,sourceHandleId:v.sourceHandle,targetHandleId:v.targetHandle,markerStart:ke,markerEnd:ue,pathOptions:"pathOptions"in v?v.pathOptions:void 0,interactionWidth:v.interactionWidth}),O&&(0,U.jsx)(Bx,{edge:v,isReconnectable:O,reconnectRadius:f,onReconnect:m,onReconnectStart:p,onReconnectEnd:h,sourceX:z,sourceY:q,targetX:Y,targetY:re,sourcePosition:oe,targetPosition:le,setUpdateHover:ee,setReconnecting:T})]})})}var Ux=(0,j.memo)(jx),Kx=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function lm({defaultMarkerColor:e,onlyRenderVisibleElements:n,rfId:t,edgeTypes:o,noPanClassName:r,onReconnect:i,onEdgeContextMenu:a,onEdgeMouseEnter:l,onEdgeMouseMove:u,onEdgeMouseLeave:d,onEdgeClick:f,reconnectRadius:m,onEdgeDoubleClick:p,onReconnectStart:h,onReconnectEnd:b,disableKeyboardA11y:g}){let{edgesFocusable:w,edgesReconnectable:y,elementsSelectable:C,onError:v}=Me(Kx,ze),S=Ix(n);return(0,U.jsxs)("div",{className:"react-flow__edges",children:[(0,U.jsx)(Px,{defaultColor:e,rfId:t}),S.map(_=>(0,U.jsx)(Ux,{id:_,edgesFocusable:w,edgesReconnectable:y,elementsSelectable:C,noPanClassName:r,onReconnect:i,onContextMenu:a,onMouseEnter:l,onMouseMove:u,onMouseLeave:d,onClick:f,reconnectRadius:m,onDoubleClick:p,onReconnectStart:h,onReconnectEnd:b,rfId:t,onError:v,edgeTypes:o,disableKeyboardA11y:g},_))]})}lm.displayName="EdgeRenderer";var qx=(0,j.memo)(lm),Cf=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function Yx({children:e}){let n=He(),t=(0,j.useRef)(null),[o]=(0,j.useState)(()=>n.getState().transform);return Ff(()=>{let r=null,i=()=>{let a=n.getState().transform;r&&a[0]===r[0]&&a[1]===r[1]&&a[2]===r[2]||(r=a,t.current&&(t.current.style.transform=Cf(a)))};return i(),n.subscribe(i)},[n]),(0,U.jsx)("div",{ref:t,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:Cf(o)},children:e})}function Gx(e){let n=qr(),t=(0,j.useRef)(!1);(0,j.useEffect)(()=>{!t.current&&n.viewportInitialized&&e&&(setTimeout(()=>e(n),1),t.current=!0)},[e,n.viewportInitialized])}var Wx=e=>e.panZoom?.syncViewport;function Jx(e){let n=Me(Wx),t=He();return(0,j.useEffect)(()=>{e&&(n?.(e),t.setState({transform:[e.x,e.y,e.zoom]}))},[e,n]),null}function Tf(e){return e.connection.inProgress?{...e.connection,to:Ro(e.connection.to,e.transform)}:{...e.connection}}function Xx(e){return e?t=>{let o=Tf(t);return e(o)}:Tf}function Zx(e){let n=Xx(e);return Me(n,ze)}var Qx=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function ek({containerStyle:e,style:n,type:t,component:o}){let{nodesConnectable:r,width:i,height:a,isValid:l,inProgress:u}=Me(Qx,ze);return!(i&&r&&u)?null:(0,U.jsx)("svg",{style:e,width:i,height:a,className:"react-flow__connectionline react-flow__container",children:(0,U.jsx)("g",{className:Ue(["react-flow__connection",sc(l)]),children:(0,U.jsx)(cm,{style:n,type:t,CustomComponent:o,isValid:l})})})}var cm=({style:e,type:n=en.Bezier,CustomComponent:t,isValid:o})=>{let{inProgress:r,from:i,fromNode:a,fromHandle:l,fromPosition:u,to:d,toNode:f,toHandle:m,toPosition:p,pointer:h}=Zx();if(!r)return;if(t)return(0,U.jsx)(t,{connectionLineType:n,connectionLineStyle:e,fromNode:a,fromHandle:l,fromX:i.x,fromY:i.y,toX:d.x,toY:d.y,fromPosition:u,toPosition:p,connectionStatus:sc(o),toNode:f,toHandle:m,pointer:h});let b="",g={sourceX:i.x,sourceY:i.y,sourcePosition:u,targetX:d.x,targetY:d.y,targetPosition:p};switch(n){case en.Bezier:[b]=zs(g);break;case en.SimpleBezier:[b]=Jf(g);break;case en.Step:[b]=Ur({...g,borderRadius:0});break;case en.SmoothStep:[b]=Ur(g);break;default:[b]=Bs(g)}return(0,U.jsx)("path",{d:b,fill:"none",className:"react-flow__connection-path",style:e})};cm.displayName="ConnectionLine";var tk={};function If(e=tk){let n=(0,j.useRef)(e),t=He();(0,j.useEffect)(()=>{},[e])}function nk(){let e=He(),n=(0,j.useRef)(!1);(0,j.useEffect)(()=>{},[])}function um({nodeTypes:e,edgeTypes:n,onInit:t,onNodeClick:o,onEdgeClick:r,onNodeDoubleClick:i,onEdgeDoubleClick:a,onNodeMouseEnter:l,onNodeMouseMove:u,onNodeMouseLeave:d,onNodeContextMenu:f,onSelectionContextMenu:m,onSelectionStart:p,onSelectionEnd:h,connectionLineType:b,connectionLineStyle:g,connectionLineComponent:w,connectionLineContainerStyle:y,selectionKeyCode:C,selectionOnDrag:v,selectionMode:S,multiSelectionKeyCode:_,panActivationKeyCode:I,zoomActivationKeyCode:D,deleteKeyCode:O,onlyRenderVisibleElements:V,elementsSelectable:ne,defaultViewport:K,translateExtent:ee,minZoom:J,maxZoom:T,preventScrolling:L,defaultMarkerColor:$,zoomOnScroll:z,zoomOnPinch:q,panOnScroll:Y,panOnScrollSpeed:re,panOnScrollMode:oe,zoomOnDoubleClick:le,panOnDrag:ke,autoPanOnSelection:ue,onPaneClick:xe,onPaneMouseEnter:Ne,onPaneMouseMove:ge,onPaneMouseLeave:Z,onPaneScroll:ae,onPaneContextMenu:be,paneClickDistance:Se,nodeClickDistance:de,onEdgeContextMenu:pe,onEdgeMouseEnter:ye,onEdgeMouseMove:_e,onEdgeMouseLeave:Te,reconnectRadius:Pe,onReconnect:bt,onReconnectStart:at,onReconnectEnd:Ge,noDragClassName:lt,noWheelClassName:Et,noPanClassName:yt,disableKeyboardA11y:Ze,nodeExtent:Je,rfId:ft,viewport:vt,onViewportChange:tn,nodesDraggable:nn}){return If(e),If(n),nk(),Gx(t),Jx(vt),(0,U.jsx)(yx,{onPaneClick:xe,onPaneMouseEnter:Ne,onPaneMouseMove:ge,onPaneMouseLeave:Z,onPaneContextMenu:be,onPaneScroll:ae,paneClickDistance:Se,deleteKeyCode:O,selectionKeyCode:C,selectionOnDrag:v,selectionMode:S,onSelectionStart:p,onSelectionEnd:h,multiSelectionKeyCode:_,panActivationKeyCode:I,zoomActivationKeyCode:D,elementsSelectable:ne,zoomOnScroll:z,zoomOnPinch:q,zoomOnDoubleClick:le,panOnScroll:Y,panOnScrollSpeed:re,panOnScrollMode:oe,panOnDrag:ke,autoPanOnSelection:ue,defaultViewport:K,translateExtent:ee,minZoom:J,maxZoom:T,onSelectionContextMenu:m,preventScrolling:L,noDragClassName:lt,noWheelClassName:Et,noPanClassName:yt,disableKeyboardA11y:Ze,onViewportChange:tn,isControlledViewport:!!vt,children:(0,U.jsxs)(Yx,{children:[(0,U.jsx)(qx,{edgeTypes:n,onEdgeClick:r,onEdgeDoubleClick:a,onReconnect:bt,onReconnectStart:at,onReconnectEnd:Ge,onlyRenderVisibleElements:V,onEdgeContextMenu:pe,onEdgeMouseEnter:ye,onEdgeMouseMove:_e,onEdgeMouseLeave:Te,reconnectRadius:Pe,defaultMarkerColor:$,noPanClassName:yt,disableKeyboardA11y:Ze,rfId:ft}),(0,U.jsx)(ek,{style:g,type:b,component:w,containerStyle:y}),(0,U.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,U.jsx)(Tx,{nodeTypes:e,onNodeClick:o,onNodeDoubleClick:i,onNodeMouseEnter:l,onNodeMouseMove:u,onNodeMouseLeave:d,onNodeContextMenu:f,nodeClickDistance:de,onlyRenderVisibleElements:V,noPanClassName:yt,noDragClassName:lt,disableKeyboardA11y:Ze,nodeExtent:Je,rfId:ft,nodesDraggable:nn}),(0,U.jsx)("div",{className:"react-flow__viewport-portal"})]})})}um.displayName="GraphView";var ok=(0,j.memo)(um),rk=nc("React Flow","https://reactflow.dev/"),Af=({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,width:r,height:i,fitView:a,fitViewOptions:l,minZoom:u=.5,maxZoom:d=2,nodeOrigin:f,nodeExtent:m,zIndexMode:p="basic"}={})=>{let h=new Map,b=new Map,g=new Map,w=new Map,y=o??n??[],C=t??e??[],v=f??[0,0],S=m??Mo;hc(g,w,y);let{nodesInitialized:_}=Us(C,h,b,{nodeOrigin:v,nodeExtent:S,zIndexMode:p}),I=[0,0,1];if(a&&r&&i){let D=Do(h,{filter:K=>!!((K.width||K.initialWidth)&&(K.height||K.initialHeight))}),{x:O,y:V,zoom:ne}=jr(D,r,i,u,d,l?.padding??.1);I=[O,V,ne]}return{rfId:"1",width:r??0,height:i??0,transform:I,nodes:C,nodesInitialized:_,nodeLookup:h,parentLookup:b,edges:y,edgeLookup:w,connectionLookup:g,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:t!==void 0,hasDefaultEdges:o!==void 0,panZoom:null,minZoom:u,maxZoom:d,translateExtent:Mo,nodeExtent:S,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:An.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:v,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:a??!1,fitViewOptions:l,fitViewResolver:null,connection:{...Wl},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:rk,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:Gl,zIndexMode:p,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},ik=({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,width:r,height:i,fitView:a,fitViewOptions:l,minZoom:u,maxZoom:d,nodeOrigin:f,nodeExtent:m,zIndexMode:p})=>rf((h,b)=>{async function g(){let{nodeLookup:w,panZoom:y,fitViewOptions:C,fitViewResolver:v,width:S,height:_,minZoom:I,maxZoom:D}=b();y&&(await gp({nodes:w,width:S,height:_,panZoom:y,minZoom:I,maxZoom:D},C),v?.resolve(!0),h({fitViewResolver:null}))}return{...Af({nodes:e,edges:n,width:r,height:i,fitView:a,fitViewOptions:l,minZoom:u,maxZoom:d,nodeOrigin:f,nodeExtent:m,defaultNodes:t,defaultEdges:o,zIndexMode:p}),setNodes:w=>{let{nodeLookup:y,parentLookup:C,nodeOrigin:v,nodeExtent:S,elevateNodesOnSelect:_,fitViewQueued:I,zIndexMode:D,nodesSelectionActive:O}=b(),{nodesInitialized:V,hasSelectedNodes:ne}=Us(w,y,C,{nodeOrigin:v,nodeExtent:S,elevateNodesOnSelect:_,checkEquality:!0,zIndexMode:D}),K=O&&ne;I&&V?(g(),h({nodes:w,nodesInitialized:V,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:K})):h({nodes:w,nodesInitialized:V,nodesSelectionActive:K})},setEdges:w=>{let{connectionLookup:y,edgeLookup:C}=b();hc(y,C,w),h({edges:w})},setDefaultNodesAndEdges:(w,y)=>{if(w){let{setNodes:C}=b();C(w),h({hasDefaultNodes:!0})}if(y){let{setEdges:C}=b();C(y),h({hasDefaultEdges:!0})}},updateNodeInternals:w=>{let{triggerNodeChanges:y,nodeLookup:C,parentLookup:v,domNode:S,nodeOrigin:_,nodeExtent:I,debug:D,fitViewQueued:O,zIndexMode:V}=b(),{changes:ne,updatedInternals:K}=Ap(w,C,v,S,_,I,V);K&&(Tp(C,v,{nodeOrigin:_,nodeExtent:I,zIndexMode:V}),O?(g(),h({fitViewQueued:!1,fitViewOptions:void 0})):h({}),ne?.length>0&&(D&&console.log("React Flow: trigger node changes",ne),y?.(ne)))},updateNodePositions:(w,y=!1)=>{let C=[],v=[],{nodeLookup:S,triggerNodeChanges:_,connection:I,updateConnection:D,onNodesChangeMiddlewareMap:O}=b();for(let[V,ne]of w){let K=S.get(V),ee=!!(K?.expandParent&&K?.parentId&&ne?.position),J={id:V,type:"position",position:ee?{x:Math.max(0,ne.position.x),y:Math.max(0,ne.position.y)}:ne.position,dragging:y};if(K&&I.inProgress&&I.fromNode.id===K.id){let T=On(K,I.fromHandle,me.Left,!0);D({...I,from:T})}ee&&K.parentId&&C.push({id:V,parentId:K.parentId,rect:{...ne.internals.positionAbsolute,width:ne.measured.width??0,height:ne.measured.height??0}}),v.push(J)}if(C.length>0){let{parentLookup:V,nodeOrigin:ne}=b(),K=Ks(C,S,V,ne);v.push(...K)}for(let V of O.values())v=V(v);_(v)},triggerNodeChanges:w=>{let{onNodesChange:y,setNodes:C,nodes:v,hasDefaultNodes:S,debug:_}=b();if(w?.length){if(S){let I=$f(w,v);C(I)}_&&console.log("React Flow: trigger node changes",w),y?.(w)}},triggerEdgeChanges:w=>{let{onEdgesChange:y,setEdges:C,edges:v,hasDefaultEdges:S,debug:_}=b();if(w?.length){if(S){let I=Hf(w,v);C(I)}_&&console.log("React Flow: trigger edge changes",w),y?.(w)}},addSelectedNodes:w=>{let{multiSelectionActive:y,edgeLookup:C,nodeLookup:v,triggerNodeChanges:S,triggerEdgeChanges:_}=b();if(y){let I=w.map(D=>Qn(D,!0));S(I);return}S(Vo(v,new Set([...w]))),_(Vo(C))},addSelectedEdges:w=>{let{multiSelectionActive:y,edgeLookup:C,nodeLookup:v,triggerNodeChanges:S,triggerEdgeChanges:_}=b();if(y){let I=w.map(D=>Qn(D,!0));_(I);return}_(Vo(C,new Set([...w]))),S(Vo(v,new Set))},unselectNodesAndEdges:({nodes:w,edges:y}={})=>{let{edges:C,nodes:v,nodeLookup:S,triggerNodeChanges:_,triggerEdgeChanges:I}=b(),D=w||v,O=y||C,V=[];for(let K of D)K.selected&&V.push(Qn(K.id,!1));let ne=[];for(let K of O)K.selected&&ne.push(Qn(K.id,!1));_(V),I(ne)},setMinZoom:w=>{let{panZoom:y,maxZoom:C}=b();y?.setScaleExtent([w,C]),h({minZoom:w})},setMaxZoom:w=>{let{panZoom:y,minZoom:C}=b();y?.setScaleExtent([C,w]),h({maxZoom:w})},setTranslateExtent:w=>{b().panZoom?.setTranslateExtent(w),h({translateExtent:w})},resetSelectedElements:()=>{let{edges:w,nodes:y,triggerNodeChanges:C,triggerEdgeChanges:v,elementsSelectable:S}=b();if(!S)return;let _=y.reduce((D,O)=>O.selected?[...D,Qn(O.id,!1)]:D,[]),I=w.reduce((D,O)=>O.selected?[...D,Qn(O.id,!1)]:D,[]);C(_),v(I)},setNodeExtent:w=>{let{nodes:y,nodeLookup:C,parentLookup:v,nodeOrigin:S,elevateNodesOnSelect:_,nodeExtent:I,zIndexMode:D}=b();w[0][0]===I[0][0]&&w[0][1]===I[0][1]&&w[1][0]===I[1][0]&&w[1][1]===I[1][1]||(Us(y,C,v,{nodeOrigin:S,nodeExtent:w,elevateNodesOnSelect:_,checkEquality:!1,zIndexMode:D}),h({nodeExtent:w}))},panBy:w=>{let{transform:y,width:C,height:v,panZoom:S,translateExtent:_}=b();return Op({delta:w,panZoom:S,transform:y,translateExtent:_,width:C,height:v})},setCenter:async(w,y,C)=>{let{width:v,height:S,maxZoom:_,panZoom:I}=b();if(!I)return!1;let D=typeof C?.zoom<"u"?C.zoom:_;return await I.setViewport({x:v/2-w*D,y:S/2-y*D,zoom:D},{duration:C?.duration,ease:C?.ease,interpolate:C?.interpolate}),!0},cancelConnection:()=>{h({connection:{...Wl}})},updateConnection:w=>{h({connection:w})},reset:()=>h({...Af()})}},Object.is);function Sc({initialNodes:e,initialEdges:n,defaultNodes:t,defaultEdges:o,initialWidth:r,initialHeight:i,initialMinZoom:a,initialMaxZoom:l,initialFitViewOptions:u,fitView:d,nodeOrigin:f,nodeExtent:m,zIndexMode:p,children:h}){let[b]=(0,j.useState)(()=>ik({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,width:r,height:i,fitView:d,minZoom:a,maxZoom:l,fitViewOptions:u,nodeOrigin:f,nodeExtent:m,zIndexMode:p}));return(0,U.jsx)(k0,{value:b,children:(0,U.jsx)(K0,{children:(0,U.jsx)(sx,{children:h})})})}function sk({children:e,nodes:n,edges:t,defaultNodes:o,defaultEdges:r,width:i,height:a,fitView:l,fitViewOptions:u,minZoom:d,maxZoom:f,nodeOrigin:m,nodeExtent:p,zIndexMode:h}){return(0,j.useContext)(Zs)?(0,U.jsx)(U.Fragment,{children:e}):(0,U.jsx)(Sc,{initialNodes:n,initialEdges:t,defaultNodes:o,defaultEdges:r,initialWidth:i,initialHeight:a,fitView:l,initialFitViewOptions:u,initialMinZoom:d,initialMaxZoom:f,nodeOrigin:m,nodeExtent:p,zIndexMode:h,children:e})}var ak={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function lk({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,className:r,nodeTypes:i,edgeTypes:a,onNodeClick:l,onEdgeClick:u,onInit:d,onMove:f,onMoveStart:m,onMoveEnd:p,onConnect:h,onConnectStart:b,onConnectEnd:g,onClickConnectStart:w,onClickConnectEnd:y,onNodeMouseEnter:C,onNodeMouseMove:v,onNodeMouseLeave:S,onNodeContextMenu:_,onNodeDoubleClick:I,onNodeDragStart:D,onNodeDrag:O,onNodeDragStop:V,onNodesDelete:ne,onEdgesDelete:K,onDelete:ee,onSelectionChange:J,onSelectionDragStart:T,onSelectionDrag:L,onSelectionDragStop:$,onSelectionContextMenu:z,onSelectionStart:q,onSelectionEnd:Y,onBeforeDelete:re,connectionMode:oe,connectionLineType:le=en.Bezier,connectionLineStyle:ke,connectionLineComponent:ue,connectionLineContainerStyle:xe,deleteKeyCode:Ne="Backspace",selectionKeyCode:ge="Shift",selectionOnDrag:Z=!1,selectionMode:ae=Wn.Full,panActivationKeyCode:be="Space",multiSelectionKeyCode:Se=$o()?"Meta":"Control",zoomActivationKeyCode:de=$o()?"Meta":"Control",snapToGrid:pe,snapGrid:ye,onlyRenderVisibleElements:_e=!1,selectNodesOnDrag:Te,nodesDraggable:Pe,autoPanOnNodeFocus:bt,nodesConnectable:at,nodesFocusable:Ge,nodeOrigin:lt=Lf,edgesFocusable:Et,edgesReconnectable:yt,elementsSelectable:Ze=!0,defaultViewport:Je=L0,minZoom:ft=.5,maxZoom:vt=2,translateExtent:tn=Mo,preventScrolling:nn=!0,nodeExtent:on,defaultMarkerColor:Pn="#b1b1b7",zoomOnScroll:fa=!0,zoomOnPinch:ct=!0,panOnScroll:zo=!1,panOnScrollSpeed:eo=.5,panOnScrollMode:Bo=mn.Free,zoomOnDoubleClick:Jr=!0,panOnDrag:ma=!0,onPaneClick:Xr,onPaneMouseEnter:jo,onPaneMouseMove:Ln,onPaneMouseLeave:Uo,onPaneScroll:Ko,onPaneContextMenu:Be,paneClickDistance:ha=1,nodeClickDistance:Zr=0,children:Qr,onReconnect:ei,onReconnectStart:ti,onReconnectEnd:qo,onEdgeContextMenu:Yo,onEdgeDoubleClick:to,onEdgeMouseEnter:ga,onEdgeMouseMove:ni,onEdgeMouseLeave:oi,reconnectRadius:$e=10,onNodesChange:no,onEdgesChange:ri,noDragClassName:ii="nodrag",noWheelClassName:wa="nowheel",noPanClassName:oo="nopan",fitView:qe,fitViewOptions:mt,connectOnClick:si,attributionPosition:Ve,proOptions:Go,defaultEdgeOptions:ai,elevateNodesOnSelect:Wo=!0,elevateEdgesOnSelect:li=!1,disableKeyboardA11y:ro=!1,autoPanOnConnect:Jo,autoPanOnNodeDrag:Xo,autoPanOnSelection:Zo=!0,autoPanSpeed:Qo,connectionRadius:ba,isValidConnection:er,onError:ya,style:Bt,id:gn,nodeDragThreshold:ci,connectionDragThreshold:ui,viewport:di,onViewportChange:pi,width:tr,height:Le,colorMode:fi="light",debug:io,onScroll:nr,ariaLabelConfig:Rn,zIndexMode:Ct="basic",...it},$n){let Qe=gn||"1",Ie=V0(fi),va=(0,j.useCallback)(mi=>{mi.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),nr?.(mi)},[nr]);return(0,U.jsx)("div",{"data-testid":"rf__wrapper",...it,onScroll:va,style:{...Bt,...ak},ref:$n,className:Ue(["react-flow",r,Ie]),id:gn,role:"application",children:(0,U.jsxs)(sk,{nodes:e,edges:n,width:tr,height:Le,fitView:qe,fitViewOptions:mt,minZoom:ft,maxZoom:vt,nodeOrigin:lt,nodeExtent:on,zIndexMode:Ct,children:[(0,U.jsx)(H0,{nodes:e,edges:n,defaultNodes:t,defaultEdges:o,onConnect:h,onConnectStart:b,onConnectEnd:g,onClickConnectStart:w,onClickConnectEnd:y,nodesDraggable:Pe,autoPanOnNodeFocus:bt,nodesConnectable:at,nodesFocusable:Ge,edgesFocusable:Et,edgesReconnectable:yt,elementsSelectable:Ze,elevateNodesOnSelect:Wo,elevateEdgesOnSelect:li,minZoom:ft,maxZoom:vt,nodeExtent:on,onNodesChange:no,onEdgesChange:ri,snapToGrid:pe,snapGrid:ye,connectionMode:oe,translateExtent:tn,connectOnClick:si,defaultEdgeOptions:ai,fitView:qe,fitViewOptions:mt,onNodesDelete:ne,onEdgesDelete:K,onDelete:ee,onNodeDragStart:D,onNodeDrag:O,onNodeDragStop:V,onSelectionDrag:L,onSelectionDragStart:T,onSelectionDragStop:$,onMove:f,onMoveStart:m,onMoveEnd:p,noPanClassName:oo,nodeOrigin:lt,rfId:Qe,autoPanOnConnect:Jo,autoPanOnNodeDrag:Xo,autoPanSpeed:Qo,onError:ya,connectionRadius:ba,isValidConnection:er,selectNodesOnDrag:Te,nodeDragThreshold:ci,connectionDragThreshold:ui,onBeforeDelete:re,debug:io,ariaLabelConfig:Rn,zIndexMode:Ct}),(0,U.jsx)(ok,{onInit:d,onNodeClick:l,onEdgeClick:u,onNodeMouseEnter:C,onNodeMouseMove:v,onNodeMouseLeave:S,onNodeContextMenu:_,onNodeDoubleClick:I,nodeTypes:i,edgeTypes:a,connectionLineType:le,connectionLineStyle:ke,connectionLineComponent:ue,connectionLineContainerStyle:xe,selectionKeyCode:ge,selectionOnDrag:Z,selectionMode:ae,deleteKeyCode:Ne,multiSelectionKeyCode:Se,panActivationKeyCode:be,zoomActivationKeyCode:de,onlyRenderVisibleElements:_e,defaultViewport:Je,translateExtent:tn,minZoom:ft,maxZoom:vt,preventScrolling:nn,zoomOnScroll:fa,zoomOnPinch:ct,zoomOnDoubleClick:Jr,panOnScroll:zo,panOnScrollSpeed:eo,panOnScrollMode:Bo,panOnDrag:ma,autoPanOnSelection:Zo,onPaneClick:Xr,onPaneMouseEnter:jo,onPaneMouseMove:Ln,onPaneMouseLeave:Uo,onPaneScroll:Ko,onPaneContextMenu:Be,paneClickDistance:ha,nodeClickDistance:Zr,onSelectionContextMenu:z,onSelectionStart:q,onSelectionEnd:Y,onReconnect:ei,onReconnectStart:ti,onReconnectEnd:qo,onEdgeContextMenu:Yo,onEdgeDoubleClick:to,onEdgeMouseEnter:ga,onEdgeMouseMove:ni,onEdgeMouseLeave:oi,reconnectRadius:$e,defaultMarkerColor:Pn,noDragClassName:ii,noWheelClassName:wa,noPanClassName:oo,rfId:Qe,disableKeyboardA11y:ro,nodeExtent:on,viewport:di,onViewportChange:pi,nodesDraggable:Pe}),(0,U.jsx)(P0,{onSelectionChange:J}),Qr,(0,U.jsx)(I0,{proOptions:Go,position:Ve}),(0,U.jsx)(T0,{rfId:Qe,disableKeyboardA11y:ro})]})})}var dm=Vf(lk);function pm(){let e=He();return(0,j.useCallback)(n=>{let{domNode:t,updateNodeInternals:o}=e.getState(),r=Array.isArray(n)?n:[n],i=new Map;r.forEach(a=>{let l=t?.querySelector(`.react-flow__node[data-id="${a}"]`);l&&i.set(a,{id:a,nodeElement:l,force:!0})}),requestAnimationFrame(()=>o(i,{triggerFitView:!1}))},[])}function fm(e){let[n,t]=(0,j.useState)(e),o=(0,j.useCallback)(r=>t(i=>$f(r,i)),[]);return[n,t,o]}function mm(e){let[n,t]=(0,j.useState)(e),o=(0,j.useCallback)(r=>t(i=>Hf(r,i)),[]);return[n,t,o]}var mI=wt.error014();function ck({dimensions:e,lineWidth:n,variant:t,className:o}){return(0,U.jsx)("path",{strokeWidth:n,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:Ue(["react-flow__background-pattern",t,o])})}function uk({radius:e,className:n}){return(0,U.jsx)("circle",{cx:e,cy:e,r:e,className:Ue(["react-flow__background-pattern","dots",n])})}var Dn;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(Dn||(Dn={}));var dk={[Dn.Dots]:1,[Dn.Lines]:1,[Dn.Cross]:6},pk=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function hm({id:e,variant:n=Dn.Dots,gap:t=20,size:o,lineWidth:r=1,offset:i=0,color:a,bgColor:l,style:u,className:d,patternClassName:f}){let m=(0,j.useRef)(null),{transform:p,patternId:h}=Me(pk,ze),b=o||dk[n],g=n===Dn.Dots,w=n===Dn.Cross,y=Array.isArray(t)?t:[t,t],C=[y[0]*p[2]||1,y[1]*p[2]||1],v=b*p[2],S=Array.isArray(i)?i:[i,i],_=w?[v,v]:C,I=[S[0]*p[2]+_[0]/2,S[1]*p[2]+_[1]/2],D=`${h}${e||""}`;return(0,U.jsxs)("svg",{className:Ue(["react-flow__background",d]),style:{...u,...ea,"--xy-background-color-props":l,"--xy-background-pattern-color-props":a},ref:m,"data-testid":"rf__background",children:[(0,U.jsx)("pattern",{id:D,x:p[0]%C[0],y:p[1]%C[1],width:C[0],height:C[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${I[0]},-${I[1]})`,children:g?(0,U.jsx)(uk,{radius:v/2,className:f}):(0,U.jsx)(ck,{dimensions:_,lineWidth:r,variant:n,className:f})}),(0,U.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${D})`})]})}hm.displayName="Background";var gm=(0,j.memo)(hm);function fk(){return(0,U.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,U.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function mk(){return(0,U.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,U.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function hk(){return(0,U.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,U.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function gk(){return(0,U.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,U.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function wk(){return(0,U.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,U.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function Js({children:e,className:n,...t}){return(0,U.jsx)("button",{type:"button",className:Ue(["react-flow__controls-button",n]),...t,children:e})}var bk=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function wm({style:e,showZoom:n=!0,showFitView:t=!0,showInteractive:o=!0,fitViewOptions:r,onZoomIn:i,onZoomOut:a,onFitView:l,onInteractiveChange:u,className:d,children:f,position:m="bottom-left",orientation:p="vertical","aria-label":h}){let b=He(),{isInteractive:g,minZoomReached:w,maxZoomReached:y,ariaLabelConfig:C}=Me(bk,ze),{zoomIn:v,zoomOut:S,fitView:_}=qr(),I=()=>{v(),i?.()},D=()=>{S(),a?.()},O=()=>{_(r),l?.()},V=()=>{b.setState({nodesDraggable:!g,nodesConnectable:!g,elementsSelectable:!g}),u?.(!g)};return(0,U.jsxs)(Qs,{className:Ue(["react-flow__controls",p==="horizontal"?"horizontal":"vertical",d]),position:m,style:e,"data-testid":"rf__controls","aria-label":h??C["controls.ariaLabel"],children:[n&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(Js,{onClick:I,className:"react-flow__controls-zoomin",title:C["controls.zoomIn.ariaLabel"],"aria-label":C["controls.zoomIn.ariaLabel"],disabled:y,children:(0,U.jsx)(fk,{})}),(0,U.jsx)(Js,{onClick:D,className:"react-flow__controls-zoomout",title:C["controls.zoomOut.ariaLabel"],"aria-label":C["controls.zoomOut.ariaLabel"],disabled:w,children:(0,U.jsx)(mk,{})})]}),t&&(0,U.jsx)(Js,{className:"react-flow__controls-fitview",onClick:O,title:C["controls.fitView.ariaLabel"],"aria-label":C["controls.fitView.ariaLabel"],children:(0,U.jsx)(hk,{})}),o&&(0,U.jsx)(Js,{className:"react-flow__controls-interactive",onClick:V,title:C["controls.interactive.ariaLabel"],"aria-label":C["controls.interactive.ariaLabel"],children:g?(0,U.jsx)(wk,{}):(0,U.jsx)(gk,{})}),f]})}wm.displayName="Controls";var bm=(0,j.memo)(wm);function yk({id:e,x:n,y:t,width:o,height:r,style:i,color:a,strokeColor:l,strokeWidth:u,className:d,borderRadius:f,shapeRendering:m,selected:p,onClick:h}){let{background:b,backgroundColor:g}=i||{},w=a||b||g;return(0,U.jsx)("rect",{className:Ue(["react-flow__minimap-node",{selected:p},d]),x:n,y:t,rx:f,ry:f,width:o,height:r,style:{fill:w,stroke:l,strokeWidth:u},shapeRendering:m,onClick:h?y=>h(y,e):void 0})}var vk=(0,j.memo)(yk),xk=e=>e.nodes.map(n=>n.id),yc=e=>e instanceof Function?e:()=>e;function kk({nodeStrokeColor:e,nodeColor:n,nodeClassName:t="",nodeBorderRadius:o=5,nodeStrokeWidth:r,nodeComponent:i=vk,onClick:a}){let l=Me(xk,ze),u=yc(n),d=yc(e),f=yc(t),m=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,U.jsx)(U.Fragment,{children:l.map(p=>(0,U.jsx)(Nk,{id:p,nodeColorFunc:u,nodeStrokeColorFunc:d,nodeClassNameFunc:f,nodeBorderRadius:o,nodeStrokeWidth:r,NodeComponent:i,onClick:a,shapeRendering:m},p))})}function Sk({id:e,nodeColorFunc:n,nodeStrokeColorFunc:t,nodeClassNameFunc:o,nodeBorderRadius:r,nodeStrokeWidth:i,shapeRendering:a,NodeComponent:l,onClick:u}){let{node:d,x:f,y:m,width:p,height:h}=Me(b=>{let g=b.nodeLookup.get(e);if(!g)return{node:void 0,x:0,y:0,width:0,height:0};let w=g.internals.userNode,{x:y,y:C}=g.internals.positionAbsolute,{width:v,height:S}=Nt(w);return{node:w,x:y,y:C,width:v,height:S}},ze);return!d||d.hidden||!oc(d)?null:(0,U.jsx)(l,{x:f,y:m,width:p,height:h,style:d.style,selected:!!d.selected,className:o(d),color:n(d),borderRadius:r,strokeColor:t(d),strokeWidth:i,shapeRendering:a,onClick:u,id:d.id})}var Nk=(0,j.memo)(Sk),_k=(0,j.memo)(kk),Ek=200,Ck=150,Tk=e=>!e.hidden,Ik=e=>{let n={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},t=!1;for(let o of e.nodeLookup.values())if(!o.hidden){t=!0;break}return{viewBB:n,boundingRect:t?ec(Do(e.nodeLookup,{filter:Tk}),n):n,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},Of=(e,n)=>e.x===n.x&&e.y===n.y&&e.width===n.width&&e.height===n.height,Ak=(e,n)=>Of(e.viewBB,n.viewBB)&&Of(e.boundingRect,n.boundingRect)&&e.rfId===n.rfId&&e.panZoom===n.panZoom&&e.translateExtent===n.translateExtent&&e.flowWidth===n.flowWidth&&e.flowHeight===n.flowHeight&&e.ariaLabelConfig===n.ariaLabelConfig,Ok="react-flow__minimap-desc";function ym({style:e,className:n,nodeStrokeColor:t,nodeColor:o,nodeClassName:r="",nodeBorderRadius:i=5,nodeStrokeWidth:a,nodeComponent:l,bgColor:u,maskColor:d,maskStrokeColor:f,maskStrokeWidth:m,position:p="bottom-right",onClick:h,onNodeClick:b,pannable:g=!1,zoomable:w=!1,ariaLabel:y,inversePan:C,zoomStep:v=1,offsetScale:S=5}){let _=He(),I=(0,j.useRef)(null),{boundingRect:D,panZoom:O,viewBB:V,rfId:ne,translateExtent:K,flowWidth:ee,flowHeight:J,ariaLabelConfig:T}=Me(Ik,Ak),L=e?.width??Ek,$=e?.height??Ck,z=D.width/L,q=D.height/$,Y=Math.max(z,q),re=Y*L,oe=Y*$,le=S*Y,ke=D.x-(re-D.width)/2-le,ue=D.y-(oe-D.height)/2-le,xe=re+le*2,Ne=oe+le*2,ge=`${Ok}-${ne}`,Z=(0,j.useRef)(0),ae=(0,j.useRef)();Z.current=Y,(0,j.useEffect)(()=>{let ye=_.getState().panZoom;if(I.current&&ye)return ae.current=Hp({domNode:I.current,panZoom:ye,getTransform:()=>_.getState().transform,getViewScale:()=>Z.current}),()=>{ae.current?.destroy()}},[O]),(0,j.useEffect)(()=>{ae.current?.update({translateExtent:K,width:ee,height:J,inversePan:C,pannable:g,zoomStep:v,zoomable:w})},[g,w,C,v,K,ee,J]);let be=h?ye=>{let[_e,Te]=ae.current?.pointer(ye)||[0,0];h(ye,{x:_e,y:Te})}:void 0,Se=(0,j.useCallback)((ye,_e)=>{let Te=_.getState().nodeLookup.get(_e).internals.userNode;b?.(ye,Te)},[b]),de=b?Se:void 0,pe=y??T["minimap.ariaLabel"];return(0,U.jsx)(Qs,{position:p,style:{...e,"--xy-minimap-background-color-props":typeof u=="string"?u:void 0,"--xy-minimap-mask-background-color-props":typeof d=="string"?d:void 0,"--xy-minimap-mask-stroke-color-props":typeof f=="string"?f:void 0,"--xy-minimap-mask-stroke-width-props":typeof m=="number"?m*Y:void 0,"--xy-minimap-node-background-color-props":typeof o=="string"?o:void 0,"--xy-minimap-node-stroke-color-props":typeof t=="string"?t:void 0,"--xy-minimap-node-stroke-width-props":typeof a=="number"?a:void 0},className:Ue(["react-flow__minimap",n]),"data-testid":"rf__minimap",children:(0,U.jsxs)("svg",{width:L,height:$,viewBox:`${ke} ${ue} ${xe} ${Ne}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":ge,ref:I,onClick:be,children:[pe&&(0,U.jsx)("title",{id:ge,children:pe}),(0,U.jsx)(_k,{onClick:de,nodeColor:o,nodeStrokeColor:t,nodeBorderRadius:i,nodeClassName:r,nodeStrokeWidth:a,nodeComponent:l}),(0,U.jsx)("path",{className:"react-flow__minimap-mask",d:`M${ke-le},${ue-le}h${xe+le*2}v${Ne+le*2}h${-xe-le*2}z
        M${V.x},${V.y}h${V.width}v${V.height}h${-V.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}ym.displayName="MiniMap";var hI=(0,j.memo)(ym),Mk=e=>n=>e?`${Math.max(1/n.transform[2],1)}`:void 0,Dk={[Mn.Line]:"right",[Mn.Handle]:"bottom-right"};function Pk({nodeId:e,position:n,variant:t=Mn.Handle,className:o,style:r=void 0,children:i,color:a,minWidth:l=10,minHeight:u=10,maxWidth:d=Number.MAX_VALUE,maxHeight:f=Number.MAX_VALUE,keepAspectRatio:m=!1,resizeDirection:p,autoScale:h=!0,shouldResize:b,onResizeStart:g,onResize:w,onResizeEnd:y}){let C=Uf(),v=typeof e=="string"?e:C,S=He(),_=(0,j.useRef)(null),I=t===Mn.Handle,D=Me((0,j.useCallback)(Mk(I&&h),[I,h]),ze),O=(0,j.useRef)(null),V=n??Dk[t];(0,j.useEffect)(()=>{if(!(!_.current||!v))return O.current||(O.current=jp({domNode:_.current,nodeId:v,getStoreItems:()=>{let{nodeLookup:K,transform:ee,snapGrid:J,snapToGrid:T,nodeOrigin:L,domNode:$}=S.getState();return{nodeLookup:K,transform:ee,snapGrid:J,snapToGrid:T,nodeOrigin:L,paneDomNode:$}},onChange:(K,ee)=>{let{triggerNodeChanges:J,nodeLookup:T,parentLookup:L,nodeOrigin:$}=S.getState(),z=[],q={x:K.x,y:K.y},Y=T.get(v);if(Y&&Y.expandParent&&Y.parentId){let re=Y.origin??$,oe=K.width??Y.measured.width??0,le=K.height??Y.measured.height??0,ke={id:Y.id,parentId:Y.parentId,rect:{width:oe,height:le,...rc({x:K.x??Y.position.x,y:K.y??Y.position.y},{width:oe,height:le},Y.parentId,T,re)}},ue=Ks([ke],T,L,$);z.push(...ue),q.x=K.x?Math.max(re[0]*oe,K.x):void 0,q.y=K.y?Math.max(re[1]*le,K.y):void 0}if(q.x!==void 0&&q.y!==void 0){let re={id:v,type:"position",position:{...q}};z.push(re)}if(K.width!==void 0&&K.height!==void 0){let oe={id:v,type:"dimensions",resizing:!0,setAttributes:p?p==="horizontal"?"width":"height":!0,dimensions:{width:K.width,height:K.height}};z.push(oe)}for(let re of ee){let oe={...re,type:"position"};z.push(oe)}J(z)},onEnd:({width:K,height:ee})=>{let J={id:v,type:"dimensions",resizing:!1,dimensions:{width:K,height:ee}};S.getState().triggerNodeChanges([J])}})),O.current.update({controlPosition:V,boundaries:{minWidth:l,minHeight:u,maxWidth:d,maxHeight:f},keepAspectRatio:m,resizeDirection:p,onResizeStart:g,onResize:w,onResizeEnd:y,shouldResize:b}),()=>{O.current?.destroy()}},[V,l,u,d,f,m,g,w,y,b]);let ne=V.split("-");return(0,U.jsx)("div",{className:Ue(["react-flow__resize-control","nodrag",...ne,t,o]),ref:_,style:{...r,scale:D,...a&&{[I?"backgroundColor":"borderColor"]:a}},children:i})}var gI=(0,j.memo)(Pk);var vm=`/* this gets exported as style.css and can be used for the default theming */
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
`;var xm=`/* DSH Workflow Canvas \u2014 client styles. Colors come from DSH theme tokens (--dsw-alias-*). */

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

@media (max-width: 720px) {
  .wfc-env-body {
    grid-template-columns: 1fr;
  }
}
`;var km=["start","end","answer","llm","template-transform","if-else","variable-assigner","code","http","agent","tool","iteration","loop","loop-end","human-input","question-classifier","parameter-extractor","variable-aggregator","document-extractor","list-operator","knowledge-retrieval"],Nc=["equals","notEquals","contains","notContains","startsWith","endsWith","isEmpty","isNotEmpty","gt","lt","gte","lte"],Sm=["system","user","assistant"];var Nm=["string","number","boolean","array[string]","array[number]","array[object]","array[boolean]"];var _m=["string","number","boolean","file"],Yr=["contains","not contains","start with","end with","is","is not","empty","not empty","in","not in"],na=["=","\u2260","<",">","\u2265","\u2264"],xI=[...Yr,...na],oa=["name","type","extension","mime_type","url","related_id","transfer_method","size"],Em=["name","extension","mime_type","url","related_id"],_c=["type","transfer_method"],Ec=["any","string","number","integer","secret","boolean","object","file","array","array[string]","array[number]","array[object]","array[boolean]","array[file]","array[any]"],Cm=50,Cc=20,Tm=["llm","http","code","agent","tool"],ra=["llm","template-transform","variable-assigner","code","http","agent","tool","parameter-extractor","variable-aggregator","document-extractor","list-operator","knowledge-retrieval"],Tc=[...ra,"loop-end"],Im=["string","number","boolean","object","array[string]","array[number]","array[object]","array[boolean]"],Ic=100,Am=["paragraph","select","file","file-list"],Ac=20,Oc=10,Mc=720,Dc=24,Om=["default","primary","accent","ghost"],Mm=["terminated","continue-on-error","remove-abnormal-output"];var Pc=100,Dm=["string","number","boolean","object","array[string]","array[number]","array[boolean]","array[object]","array[file]"],zt={maxRetries:3,retryIntervalMs:1e3,backoffMultiplier:2,backoffMaxIntervalMs:1e4},Pm=["string","number","integer","boolean","object","file","array[string]","array[number]","array[object]","array[boolean]","array[file]"],Lm=["GET","POST","PUT","PATCH","DELETE","HEAD"],$k="0.2.0";function ia(e){if(Array.isArray(e.promptMessages)&&e.promptMessages.length>0)return e.promptMessages.map(o=>({role:o.role,text:o.text,...o.editionType?{editionType:o.editionType}:{},...o.jinja2Text!==void 0?{jinja2Text:o.jinja2Text}:{}}));let n=[];typeof e.systemPrompt=="string"&&e.systemPrompt.trim()!==""&&n.push({role:"system",text:e.systemPrompt});let t=typeof e.prompt=="string"&&e.prompt.trim()!==""?e.prompt:"{{input}}";return n.push({role:"user",text:t}),n}function Rm(e){if(typeof e!="string"||e.trim()==="")return[];try{let n=JSON.parse(e);if(n===null||typeof n!="object"||Array.isArray(n))return[];let t=n.properties;return t===null||typeof t!="object"||Array.isArray(t)?[]:Object.keys(t).slice(0,50)}catch{return[]}}function $m(){return{version:$k,kind:"app",app:{mode:"workflow",name:"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:[{id:"start_1",type:"start",position:{x:70,y:190},data:{kind:"start",title:"\u5F00\u59CB",input:"\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E Dify \u4E0E DSH \u7684\u5173\u7CFB\u3002"}},{id:"llm_1",type:"llm",position:{x:390,y:170},data:{kind:"llm",title:"LLM",systemPrompt:"\u4F60\u662F\u4E00\u540D\u4E25\u8C28\u3001\u7B80\u6D01\u7684\u6280\u672F\u52A9\u624B\u3002",prompt:"\u8BF7\u56DE\u7B54\uFF1A{{input}}"}},{id:"end_1",type:"end",position:{x:720,y:190},data:{kind:"end",title:"\u8F93\u51FA"}}],edges:[{id:"edge-start-llm",source:"start_1",target:"llm_1",sourceHandle:"out",targetHandle:"in"},{id:"edge-llm-end",source:"llm_1",target:"end_1",sourceHandle:"out",targetHandle:"in"}]}}}}function Lc(e){return e==="llm"||e==="agent"||e==="tool"?[{key:"text",type:"string",value:""}]:e==="http"?[{key:"text",type:"string",value:""},{key:"status",type:"number",value:"0"},{key:"headers",type:"object",value:"{}"}]:[]}var s=require("react/jsx-runtime"),Gr="workflowCanvas",$c="workflow-canvas",Fm="application/workflow-canvas-node",zm=JSON.stringify({type:"object",properties:{result:{type:"string",description:"Model result"}},required:["result"],additionalProperties:!1},null,2),Bm=Tm,Hk=Dm.filter(e=>e!=="array[file]");function sa(e,n,t,o){let r=Number(e);return e.trim()===""||!Number.isFinite(r)?o:Math.min(t,Math.max(n,Math.round(r)))}function jm(e,n,t,o){let r=Number(e);return e.trim()===""||!Number.isFinite(r)?o:Math.min(t,Math.max(n,r))}var Vk=/^[A-Za-z_][A-Za-z0-9_]*$/;function hn(e,n,t="MODEL_VAR"){let o=e.replace(/[^A-Za-z0-9_]/g,"_").trim().slice(0,80);o===""&&(o=t),/^[0-9]/.test(o)&&(o=`_${o}`.slice(0,80)),(o===""||!Vk.test(o))&&(o=t);let r=o,i=2;for(;n.has(r);)r=`${o}_${i}`,i+=1;return r}function Um({value:e,onChange:n,ariaLabel:t,placeholder:o}){let r=e.join(`
`),[i,a]=(0,R.useState)(r),l=(0,R.useRef)(r);return(0,R.useEffect)(()=>{r!==l.current&&(l.current=r,a(r))},[r]),(0,s.jsx)("textarea",{value:i,onChange:d=>a(d.target.value),onBlur:()=>{let d=Array.from(new Set(i.split(/[\n,，]/).map(m=>m.trim()).filter(m=>m!==""))).slice(0,50),f=d.join(`
`);a(f),f!==l.current&&(l.current=f,n(d))},rows:2,"aria-label":t,placeholder:o,spellCheck:!1})}function Hc(e,n=""){return e==="string"?Yr:e==="number"?na:e==="boolean"?["is","is not"]:_c.includes(n)?["in","not in"]:n==="size"?na:Em.includes(n)||n===""?Yr:Yr}function Rc(e){let n=e==="file"?"name":"";return{key:n,operator:Hc(e,n)[0],value:e==="boolean"?"false":""}}function Fk(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}var zk=/\{\{\s*#\s*context\s*#\s*\}\}/;function Bk(e,n,t){let o=/(\{\{[\s\S]*?\}\}|\{%[\s\S]*?%\}|\{#[\s\S]*?#\})/g,r=new RegExp(`\\b${Fk(n)}\\b`,"g");return e.replace(o,i=>i.replace(r,t))}var Gm=(0,R.createContext)({}),Vc={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"\u4FDD\u5B58","toolbar.run":"\u8FD0\u884C","toolbar.stop":"\u505C\u6B62","toolbar.monitor":"\u76D1\u63A7","toolbar.knowledge":"\u77E5\u8BC6\u5E93","toolbar.modelVars":"\u6A21\u578B\u53D8\u91CF","toolbar.modelVarsTitle":"\u5DE5\u4F5C\u6D41\u73AF\u5883\u53D8\u91CF\uFF08LLM \u7C7B\u578B\uFF09","toolbar.reload":"\u91CD\u65B0\u52A0\u8F7D","toolbar.untitled":"\u65B0\u5DE5\u4F5C\u6D41","toolbar.dirty":"\u672A\u4FDD\u5B58","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.default":"\u9ED8\u8BA4\u6A21\u677F","toolbar.apps":"\u5DE5\u4F5C\u6D41","toolbar.new":"\u65B0\u5EFA","toolbar.duplicate":"\u590D\u5236","toolbar.duplicateConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u5C06\u590D\u5236\u5DF2\u4FDD\u5B58\u7248\u672C\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F","toolbar.delete":"\u5220\u9664","toolbar.undo":"\u64A4\u9500","toolbar.redo":"\u91CD\u505A","toolbar.deleteConfirm":"\u786E\u5B9A\u5220\u9664\u5F53\u524D\u5DE5\u4F5C\u6D41\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","toolbar.switchConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u5207\u6362\u5DE5\u4F5C\u6D41\uFF1F","toolbar.import":"\u5BFC\u5165 DSL","toolbar.export":"\u5BFC\u51FA DSL","toolbar.importConfirm":"\u5BFC\u5165 Dify DSL \u4F1A\u66FF\u6362\u5F53\u524D\u753B\u5E03\u5185\u5BB9\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5C06\u4E22\u5931\u3002","toolbar.imported":"\u5DF2\u5BFC\u5165 Dify DSL\uFF08\u5C1A\u672A\u4FDD\u5B58\uFF09","toolbar.exported":"\u5DF2\u5BFC\u51FA Dify DSL","toolbar.loading":"\u52A0\u8F7D\u4E2D\u2026","palette.title":"\u8282\u70B9","palette.start":"\u5F00\u59CB","palette.llm":"LLM","palette.agent":"Agent","palette.tool":"\u5DE5\u5177","palette.iteration":"\u8FED\u4EE3","palette.loop":"\u5FAA\u73AF","palette.loopEnd":"\u8DF3\u51FA\u5FAA\u73AF","palette.humanInput":"\u4EBA\u5DE5\u4ECB\u5165","palette.questionClassifier":"\u95EE\u9898\u5206\u7C7B\u5668","palette.parameterExtractor":"\u53C2\u6570\u63D0\u53D6\u5668","palette.aggregator":"\u53D8\u91CF\u805A\u5408\u5668","palette.documentExtractor":"\u6587\u6863\u63D0\u53D6\u5668","palette.listOperator":"\u5217\u8868\u64CD\u4F5C\u7B26","palette.end":"\u8F93\u51FA","palette.answer":"\u56DE\u7B54","palette.startDesc":"\u5DE5\u4F5C\u6D41\u5165\u53E3\u4E0E\u7528\u6237\u8F93\u5165","palette.llmDesc":"\u8C03\u7528 DSH \u6A21\u578B","palette.questionClassifierDesc":"\u7528 LLM \u5C06\u8F93\u5165\u5206\u5230\u9884\u8BBE\u7C7B\u522B","palette.parameterExtractorDesc":"\u4ECE\u8F93\u5165\u4E2D\u63D0\u53D6\u7ED3\u6784\u5316\u53C2\u6570","palette.aggregatorDesc":"\u6309\u987A\u5E8F\u9009\u62E9\u7B2C\u4E00\u4E2A\u53EF\u7528\u53D8\u91CF\uFF0C\u5408\u5E76\u5206\u652F\u7ED3\u679C","palette.documentExtractorDesc":"\u4ECE\u672C\u5730\u6587\u672C/PDF/Office \u6587\u6863\u63D0\u53D6\u6587\u672C","palette.listOperatorDesc":"\u8FC7\u6EE4\u3001\u63D0\u53D6\u3001\u6392\u5E8F\u6216\u622A\u53D6\u6570\u7EC4","palette.endDesc":"\u5C06\u5DE5\u4F5C\u6D41\u7ED3\u679C\u8FD4\u56DE\u7ED9\u8C03\u7528\u8005","palette.answerDesc":"\u7EC8\u7AEF\u8F93\u51FA\u56DE\u7B54\u6587\u672C\uFF08Chatflow \u98CE\u683C\uFF09","palette.hint":"\u70B9\u51FB\u6216\u62D6\u62FD\u8282\u70B9\u5230\u753B\u5E03\uFF0C\u62D6\u62FD\u5706\u70B9\u8FDE\u7EBF\u3002\u9009\u4E2D\u8282\u70B9\u540E\u5728\u53F3\u4FA7\u7F16\u8F91\u3002","palette.clickHint":"\u70B9\u51FB\u6DFB\u52A0\u6216\u62D6\u62FD\u5230\u753B\u5E03","inspector.title":"\u8282\u70B9\u5C5E\u6027","inspector.empty":"\u9009\u62E9\u753B\u5E03\u4E0A\u7684\u8282\u70B9\u4EE5\u7F16\u8F91\u5C5E\u6027\u3002\u4E5F\u53EF\u4EE5\u7528 Backspace / Delete \u5220\u9664\u9009\u4E2D\u7684\u8282\u70B9\u6216\u8FDE\u7EBF\u3002","inspector.titleField":"\u8282\u70B9\u540D\u79F0","inspector.input":"\u7528\u6237\u8F93\u5165","inspector.systemPrompt":"System Prompt\uFF08\u53EF\u9009\uFF09","inspector.prompt":"Prompt \u6A21\u677F","inspector.promptHint":"\u4F7F\u7528 {{input}} \u5F15\u7528\u4E0A\u6E38\u8F93\u51FA\u7684\u6587\u672C\u3002","inspector.promptMessages":"\u63D0\u793A\u6D88\u606F","inspector.promptMessagesHint":"\u6BCF\u6761\u6D88\u606F\u90FD\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u7CFB\u7EDF\u6D88\u606F\u901A\u5E38\u653E\u5728\u6700\u524D\u9762\u3002","inspector.jinja2":"Jinja2","inspector.jinja2ToggleTitle":"\u5207\u6362\u6B64\u6D88\u606F\u7684\u6A21\u677F\u6A21\u5F0F\uFF08\u666E\u901A\u6587\u672C / Jinja2\uFF09","inspector.jinja2ModeHint":"Jinja2 \u6A21\u677F\uFF08Nunjucks \u65B9\u8A00\uFF09\u4F7F\u7528\u6620\u5C04\u7684\u8F93\u5165\u53D8\u91CF\uFF1B\u5F00\u542F\u540E\u672C\u6D88\u606F\u6539\u7528 Jinja2 \u6E32\u67D3\u3002","inspector.jinja2Placeholder":"\u4F8B\u5982\uFF1A{% for item in items %}{{ loop.index }}. {{ item }}{% endfor %}","inspector.jinja2Vars":"Jinja2 \u8F93\u5165\u53D8\u91CF","inspector.jinja2VarsHint":"\u628A\u5DE5\u4F5C\u6D41\u4E2D\u7684\u503C\u6620\u5C04\u4E3A Jinja2 \u53D8\u91CF\uFF0C\u6A21\u677F\u7528 {{ name }} \u5F15\u7528\u3002\u503C\u9700\u662F\u5355\u4E2A\u5F15\u7528\uFF08\u5982 {{input}} \u6216 {{#nodes.<id>.<field>#}}\uFF09\uFF1BJSON \u6570\u7EC4/\u5BF9\u8C61\u4F1A\u81EA\u52A8\u89E3\u6790\u3002\u6A21\u677F\u53EA\u80FD\u770B\u5230\u8FD9\u4E9B\u6620\u5C04\u53D8\u91CF\uFF08\u4E0D\u76F4\u63A5\u63D0\u4F9B input/nodes/vars\uFF09\uFF1B\u91CD\u547D\u540D\u53D8\u91CF\u4F1A\u540C\u6B65\u66FF\u6362\u6A21\u677F\u4E2D\u7684\u53D8\u91CF\u540D\u3002","inspector.jinja2VarName":"\u53D8\u91CF\u540D","inspector.jinja2VarValue":"\u5F15\u7528","inspector.jinja2VarNamePlaceholder":"\u4F8B\u5982 items","inspector.jinja2VarValuePlaceholder":"\u4F8B\u5982 {{input}}","inspector.jinja2AddVar":"+ \u6DFB\u52A0\u8F93\u5165\u53D8\u91CF","inspector.jinja2RemoveVar":"\u5220\u9664","inspector.jinja2NoVars":"\u5C1A\u672A\u6620\u5C04\u8F93\u5165\u53D8\u91CF\uFF1B\u6A21\u677F\u53EA\u80FD\u4F7F\u7528\u5E38\u91CF\u3002","inspector.context":"\u4E0A\u4E0B\u6587","inspector.contextEnabled":"\u542F\u7528\u4E0A\u4E0B\u6587\u53D8\u91CF","inspector.contextVariable":"\u4E0A\u4E0B\u6587\u53D8\u91CF","inspector.contextPlaceholder":"\u4F8B\u5982 {{#nodes.knowledge_1.result#}}","inspector.contextHint":"\u9009\u62E9\u4E00\u4E2A\u4E0A\u6E38\u53D8\u91CF\u4F5C\u4E3A\u4E0A\u4E0B\u6587\uFF08\u5982\u77E5\u8BC6\u68C0\u7D22\u7684 result/text\uFF09\uFF1B\u666E\u901A\u63D0\u793A\u6D88\u606F\u4E2D\u7684 {{#context#}} \u4F1A\u88AB\u66FF\u6362\u4E3A\u8BE5\u503C\u3002Jinja2 \u6D88\u606F\u4E0D\u4F1A\u81EA\u52A8\u66FF\u6362\uFF0C\u8BF7\u5728\u8F93\u5165\u53D8\u91CF\u4E2D\u663E\u5F0F\u6620\u5C04\u3002","inspector.contextInsert":"\u5728\u6700\u540E\u4E00\u6761\u666E\u901A\u7528\u6237\u6D88\u606F\u4E2D\u63D2\u5165 {{#context#}}","inspector.contextNotUsed":"\u5DF2\u542F\u7528\u4E0A\u4E0B\u6587\uFF0C\u4F46\u666E\u901A\u63D0\u793A\u6D88\u606F\u4E2D\u6CA1\u6709 {{#context#}}\uFF1B\u4E0A\u4E0B\u6587\u4E0D\u4F1A\u8FDB\u5165\u63D0\u793A\u8BCD\uFF0C\u5F15\u7528\u6765\u6E90\u4ECD\u4F1A\u8F93\u51FA\u3002","inspector.contextPlaceholderDisabled":"\u63D0\u793A\u8BCD\u5305\u542B {{#context#}}\uFF0C\u4F46\u4E0A\u4E0B\u6587\u672A\u542F\u7528\uFF1B\u6E32\u67D3\u65F6\u4F1A\u66FF\u6362\u4E3A\u7A7A\u6587\u672C\u3002","inspector.contextMissingVariable":"\u5DF2\u542F\u7528\u4E0A\u4E0B\u6587\uFF0C\u4F46\u672A\u586B\u5199\u53D8\u91CF\uFF1B\u5C06\u6309\u7A7A\u4E0A\u4E0B\u6587\u6E32\u67D3\u3002","inspector.contextCitationsHint":"\u82E5\u4E0A\u4E0B\u6587\u5F15\u7528\u77E5\u8BC6\u68C0\u7D22\u8282\u70B9\uFF0C\u5176 sources \u4F1A\u5199\u5165 LLM \u7684 citations \u5B57\u6BB5\uFF0C\u5E76\u5728\u8FD0\u884C\u7ED3\u679C\u4E2D\u663E\u793A\u5F15\u7528\u6765\u6E90\u3002","inspector.vision":"\u89C6\u89C9\uFF08\u56FE\u7247\u8F93\u5165\uFF09","inspector.visionEnabled":"\u542F\u7528\u56FE\u7247\u8F93\u5165\uFF08\u89C6\u89C9\uFF09","inspector.visionPaths":"\u672C\u5730\u56FE\u7247\u8DEF\u5F84\uFF08\u6BCF\u884C\u4E00\u4E2A\uFF09","inspector.visionPlaceholder":"\u4F8B\u5982 C:\\images\\chart.png","inspector.visionHint":"\u8FD0\u884C\u65F6\u8BFB\u53D6\u672C\u5730\u56FE\u7247\u5E76\u4F5C\u4E3A DSH \u56FE\u7247\u5185\u5BB9\u53D1\u9001\uFF1B\u652F\u6301 PNG/JPEG/WebP/GIF\uFF0C\u6700\u591A 8 \u5F20\u3002Dify \u6587\u4EF6\u53D8\u91CF\u4E0D\u8FC1\u79FB\uFF0C\u8FD9\u91CC\u4F7F\u7528\u672C\u5730\u8DEF\u5F84\uFF1B\u6587\u672C\u6A21\u578B\u4F1A\u7531 DSH \u81EA\u52A8\u964D\u7EA7\u4E3A\u5360\u4F4D\u6587\u672C\u3002","inspector.visionEmpty":"\u5DF2\u542F\u7528\u56FE\u7247\u8F93\u5165\uFF0C\u4F46\u672A\u586B\u5199\u56FE\u7247\u8DEF\u5F84\uFF1B\u672C\u6B21\u8FD0\u884C\u4E0D\u4F1A\u53D1\u9001\u56FE\u7247\u3002","inspector.visionDetail":"\u56FE\u7247\u7EC6\u8282","inspector.visionDetailHigh":"\u9AD8","inspector.visionDetailLow":"\u4F4E","inspector.visionDetailHint":"Dify \u517C\u5BB9\u5B57\u6BB5\uFF1B\u5F53\u524D DSH \u7531\u9644\u4EF6\u670D\u52A1\u81EA\u52A8\u5904\u7406\u8BF7\u6C42\u5C3A\u5BF8\uFF0C\u4E0D\u6539\u53D8\u8FD0\u884C\u65F6\u884C\u4E3A\u3002","inspector.messageRole":"\u6D88\u606F\u89D2\u8272","inspector.roleSystem":"\u7CFB\u7EDF","inspector.roleUser":"\u7528\u6237","inspector.roleAssistant":"\u52A9\u624B","inspector.addMessage":"+ \u6DFB\u52A0\u6D88\u606F","inspector.addSystem":"+ \u7CFB\u7EDF","inspector.addUser":"+ \u7528\u6237","inspector.addAssistant":"+ \u52A9\u624B","inspector.moveMessageUp":"\u4E0A\u79FB","inspector.moveMessageDown":"\u4E0B\u79FB","inspector.removeMessage":"\u5220\u9664","inspector.model":"\u6A21\u578B","inspector.modelDefault":"DSH \u9ED8\u8BA4\u6A21\u578B","inspector.modelNone":"\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u6A21\u578B","inspector.endHint":"\u300C\u8F93\u51FA\u300D\u8282\u70B9\u5C06\u914D\u7F6E\u7684\u53D8\u91CF\u5199\u5165\u7ED3\u679C outputs\uFF1B\u672A\u914D\u7F6E\u53D8\u91CF\u65F6\u900F\u4F20\u4E0A\u6E38\u6587\u672C\u3002","inspector.outputs":"\u8F93\u51FA\u53D8\u91CF","inspector.outputsHint":"\u914D\u7F6E\u540E\u8FD0\u884C\u7ED3\u679C\u7684 outputs \u4F1A\u5305\u542B\u8FD9\u4E9B\u952E\uFF1B\u53D8\u91CF\u540D\u5FC5\u987B\u5728\u6574\u4E2A\u5DE5\u4F5C\u6D41\u5185\u552F\u4E00\u3002\u7559\u7A7A\u65F6\u4FDD\u6301\u65E7\u7248\u884C\u4E3A\uFF0C\u76F4\u63A5\u900F\u4F20\u4E0A\u6E38\u6587\u672C\u3002","inspector.outputVariableName":"\u53D8\u91CF\u540D","inspector.outputVariableValue":"\u6570\u636E\u6765\u6E90","inspector.outputVariableType":"\u7C7B\u578B","inspector.outputAddVariable":"+ \u6DFB\u52A0\u8F93\u51FA\u53D8\u91CF","inspector.outputRemoveVariable":"\u5220\u9664","inspector.outputMoveUp":"\u4E0A\u79FB","inspector.outputMoveDown":"\u4E0B\u79FB","inspector.outputEmpty":"\u5C1A\u672A\u914D\u7F6E\u8F93\u51FA\u53D8\u91CF\uFF1B\u8FD0\u884C\u65F6\u900F\u4F20\u4E0A\u6E38\u6587\u672C\u3002","inspector.classifierHint":"\u8FD0\u884C\u65F6\u8C03\u7528\u6A21\u578B\uFF0C\u4ECE\u4E0B\u5217\u5206\u7C7B\u4E2D\u9009\u62E9\u4E00\u4E2A\u5E76\u53EA\u8D70\u8BE5\u5206\u7C7B\u7684\u51FA\u7EBF\u3002\u4E0B\u6E38\u8F93\u5165\u4E3A class_name\uFF1B\u53EF\u7528\u53D8\u91CF\uFF1Aclass_name\u3001class_label\u3001class_id\u3001usage\u3002\u6BCF\u4E2A\u5206\u7C7B\u90FD\u8981\u8FDE\u63A5\u4E00\u6761\u51FA\u7EBF\uFF0C\u672A\u8FDE\u63A5\u65F6\u547D\u4E2D\u4F1A\u62A5\u9519\u3002","inspector.classifierQuery":"\u8F93\u5165\u53D8\u91CF","inspector.classifierQueryHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.classifierInstruction":"\u5206\u7C7B\u6307\u4EE4\uFF08\u53EF\u9009\uFF09","inspector.classifierInstructionHint":"\u8865\u5145\u5224\u65AD\u89C4\u5219\uFF0C\u53EF\u5F15\u7528\u53D8\u91CF\uFF1B\u4F1A\u968F\u5206\u7C7B\u5217\u8868\u4E00\u8D77\u4EA4\u7ED9\u6A21\u578B\u3002","inspector.classifierClasses":"\u5206\u7C7B","inspector.classifierClassesHint":"\u7C7B\u522B\u63CF\u8FF0\u7528\u4E8E\u63D0\u793A\u6A21\u578B\u5E76\u4F5C\u4E3A class_name \u8F93\u51FA\uFF1B\u5206\u652F\u6807\u7B7E\u7528\u4E8E\u754C\u9762\u548C class_label \u8F93\u51FA\u3002\u6BCF\u4E2A\u5206\u7C7B\u7684 id \u662F\u4E00\u6761\u51FA\u7EBF\uFF0C\u5220\u9664\u5206\u7C7B\u4F1A\u540C\u65F6\u5220\u9664\u5176\u8FDE\u7EBF\u3002","inspector.classifierClassLabel":"\u5206\u652F\u6807\u7B7E","inspector.classifierClassLabelPlaceholder":"\u4F8B\u5982\uFF1A\u6570\u5B66","inspector.classifierClassName":"\u7C7B\u522B\u63CF\u8FF0","inspector.classifierClassNamePlaceholder":"\u63CF\u8FF0\u8BE5\u5206\u7C7B\u9002\u7528\u7684\u8F93\u5165\uFF0C\u4F8B\u5982\uFF1A\u6570\u5B66\u8BA1\u7B97\u6216\u903B\u8F91\u95EE\u9898","inspector.classifierAddClass":"+ \u6DFB\u52A0\u5206\u7C7B","inspector.classifierRemoveClass":"\u5220\u9664","inspector.classifierMoveUp":"\u4E0A\u79FB","inspector.classifierMoveDown":"\u4E0B\u79FB","inspector.classifierDefaultLabel":"\u5206\u7C7B","inspector.classifierModelHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u8BBE\u7F6E\u6A21\u578B\u3001\u6E29\u5EA6\u3001\u6700\u5927 Token \u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.extractorHint":"\u8C03\u7528\u6A21\u578B\u4ECE\u8F93\u5165\u4E2D\u63D0\u53D6\u53C2\u6570\u3002\u6BCF\u4E2A\u53C2\u6570\u4F5C\u4E3A\u8F93\u51FA\u5B57\u6BB5\uFF1B\u4E0B\u6E38\u8F93\u5165\u4E3A\u5168\u90E8\u53C2\u6570\u7684 JSON\u3002\u53EF\u7528\u53D8\u91CF\uFF1A\u5404\u53C2\u6570\u540D\u3001__is_success\u3001__reason\u3001__usage\uFF1B\u6210\u529F\u65F6 __is_success \u4E3A 1\u3002","inspector.extractorQuery":"\u8F93\u5165\u53D8\u91CF","inspector.extractorQueryHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.extractorInstruction":"\u6307\u4EE4\uFF08\u53EF\u9009\uFF09","inspector.extractorInstructionHint":"\u8865\u5145\u63D0\u53D6\u89C4\u5219\uFF0C\u53EF\u5F15\u7528\u53D8\u91CF\u3002","inspector.extractorParameters":"\u63D0\u53D6\u53C2\u6570","inspector.extractorParametersHint":"\u540D\u79F0\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u6700\u957F 30 \u5B57\u7B26\uFF1B\u63CF\u8FF0\u4F1A\u968F Schema \u53D1\u7ED9\u6A21\u578B\uFF1B\u5FC5\u586B\u7528\u4E8E\u6A21\u578B\u63D0\u793A\u4E0E\u7ED3\u679C\u6821\u9A8C\u3002","inspector.extractorAddParameter":"+ \u6DFB\u52A0\u63D0\u53D6\u53C2\u6570","inspector.extractorRemoveParameter":"\u5220\u9664","inspector.extractorMoveUp":"\u4E0A\u79FB","inspector.extractorMoveDown":"\u4E0B\u79FB","inspector.extractorParameterName":"\u540D\u79F0","inspector.extractorParameterType":"\u7C7B\u578B","inspector.extractorParameterDescription":"\u63CF\u8FF0","inspector.extractorParameterRequired":"\u5FC5\u586B","inspector.extractorParameterOptions":"\u679A\u4E3E\u9009\u9879\uFF08\u9017\u53F7\u5206\u9694\uFF0C\u53EF\u9009\uFF09","inspector.extractorParameterOptionsHint":"\u4EC5\u5B57\u7B26\u4E32\u7C7B\u578B\u4F7F\u7528\uFF1B\u586B\u5199\u540E\u4F5C\u4E3A\u6A21\u578B\u679A\u4E3E\u7EA6\u675F\u4E0E\u7ED3\u679C\u6821\u9A8C\uFF0C\u5BFC\u51FA\u4E3A select \u7C7B\u578B\u3002","inspector.extractorParameterDescriptionPlaceholder":"\u63CF\u8FF0\u8981\u63D0\u53D6\u7684\u53C2\u6570\uFF0C\u4F8B\u5982\uFF1A\u7528\u6237\u59D3\u540D","inspector.extractorParameterDefaultDescription":"\u8BF7\u63CF\u8FF0\u8981\u63D0\u53D6\u7684\u53C2\u6570","inspector.extractorEmpty":"\u5C1A\u672A\u914D\u7F6E\u63D0\u53D6\u53C2\u6570\uFF1B\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u540E\u624D\u80FD\u4FDD\u5B58\u548C\u8FD0\u884C\u3002","inspector.extractorModelHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u8BBE\u7F6E\u6A21\u578B\u3001\u6E29\u5EA6\u3001\u6700\u5927 Token \u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.aggregatorHint":"\u6309\u53D8\u91CF\u5217\u8868\u987A\u5E8F\u9009\u62E9\u7B2C\u4E00\u4E2A\u5DF2\u6267\u884C\u7684\u53D8\u91CF\uFF0C\u672A\u6267\u884C\u5206\u652F\u7684\u53D8\u91CF\u4F1A\u88AB\u8DF3\u8FC7\u3002\u672A\u5206\u7EC4\u65F6\u8F93\u51FA output\uFF1B\u5F00\u542F\u805A\u5408\u5206\u7EC4\u540E\u8F93\u51FA <\u5206\u7EC4\u540D>.output\uFF0C\u4E3B\u8F93\u51FA\u53D6\u7B2C\u4E00\u4E2A\u547D\u4E2D\u5206\u7EC4\u7684\u503C\u3002\u82E5\u6CA1\u6709\u4EFB\u4F55\u5019\u9009\u53D8\u91CF\u53EF\u7528\uFF0C\u8282\u70B9\u6210\u529F\u4F46\u8F93\u51FA\u4E3A\u7A7A\uFF08\u4E0D\u5199\u5165 output \u5B57\u6BB5\uFF09\u3002","inspector.aggregatorOutputType":"\u8F93\u51FA\u7C7B\u578B\uFF08\u63D0\u793A\uFF09","inspector.aggregatorOutputTypeHint":"\u7528\u4E8E DSL \u4E0E\u7F16\u8F91\u5668\u63D0\u793A\uFF1B\u8FD0\u884C\u65F6\u4FDD\u7559\u6240\u9009\u53D8\u91CF\u7684\u503C\u3002","inspector.aggregatorVariables":"\u53D8\u91CF\uFF08\u6309\u4F18\u5148\u7EA7\u6392\u5E8F\uFF09","inspector.aggregatorVariablesHint":"\u6BCF\u9879\u5FC5\u987B\u662F\u5355\u4E2A\u5F15\u7528\uFF1B\u6309\u987A\u5E8F\u9009\u62E9\u7B2C\u4E00\u4E2A\u53EF\u89E3\u6790\u7684\u5F15\u7528\u3002\u53EF\u7528\u53D8\u91CF\u4F1A\u5728\u4E0B\u65B9\u5217\u51FA\u3002","inspector.aggregatorVariablePlaceholder":"\u4F8B\u5982\uFF1A{{#nodes.tpl_a.text#}}","inspector.aggregatorAddVariable":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.aggregatorRemoveVariable":"\u5220\u9664","inspector.aggregatorMoveUp":"\u4E0A\u79FB","inspector.aggregatorMoveDown":"\u4E0B\u79FB","inspector.aggregatorEmpty":"\u5C1A\u672A\u6DFB\u52A0\u53D8\u91CF\uFF1B\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u540E\u624D\u80FD\u4FDD\u5B58\u548C\u8FD0\u884C\u3002","inspector.aggregatorGroupEnabled":"\u542F\u7528\u805A\u5408\u5206\u7EC4","inspector.aggregatorGroupEnabledHint":"\u5F00\u542F\u540E\u53EF\u540C\u65F6\u805A\u5408\u591A\u7EC4\u53D8\u91CF\uFF1B\u6BCF\u7EC4\u5355\u72EC\u9009\u62E9\u7B2C\u4E00\u4E2A\u53EF\u7528\u8F93\u5165\u3002\u4E0B\u6E38\u5F15\u7528 {{#nodes.<id>.<\u5206\u7EC4\u540D>.output#}}\u3002","inspector.aggregatorGroups":"\u5206\u7EC4","inspector.aggregatorAddGroup":"+ \u6DFB\u52A0\u5206\u7EC4","inspector.aggregatorGroupName":"\u5206\u7EC4\u540D","inspector.aggregatorGroupRemove":"\u5220\u9664\u5206\u7EC4","inspector.aggregatorGroupHint":"\u5206\u7EC4\u540D\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u6700\u957F 30 \u5B57\u7B26\u4E14\u552F\u4E00\uFF1B\u4FEE\u6539\u5206\u7EC4\u540D\u4E0D\u4F1A\u81EA\u52A8\u66F4\u65B0\u4E0B\u6E38\u5F15\u7528\u3002","inspector.documentHint":"\u8BFB\u53D6\u672C\u5730\u6587\u4EF6\u5E76\u63D0\u53D6\u6587\u672C\u3002\u8F93\u5165\u53EF\u89E3\u6790\u4E3A\u5355\u4E2A\u8DEF\u5F84\u6216 JSON \u5B57\u7B26\u4E32\u6570\u7EC4\uFF1BPDF/DOCX/XLSX/PPTX \u7531 DSH \u672C\u5730 Python \u8F85\u52A9\u63D0\u53D6\uFF0C\u6587\u672C\u7C7B\u683C\u5F0F\u5728 Node \u5185\u5904\u7406\u3002\u5355\u6587\u4EF6\u4E0A\u9650 20 MB\uFF1B\u8F93\u5165\u4E3A\u7A7A\u65F6\u8282\u70B9\u6210\u529F\u8FD4\u56DE\u7A7A\u6587\u672C\u3002","inspector.documentSource":"\u8F93\u5165\u53D8\u91CF\uFF08\u672C\u5730\u8DEF\u5F84\u6216 JSON \u6570\u7EC4\uFF09","inspector.documentSourceHint":'\u652F\u6301\u6A21\u677F\uFF0C\u5982 {{input}} \u6216 {{#nodes.start.input#}}\u3002\u7ED3\u679C\u53EF\u4E3A\u5355\u4E2A\u672C\u5730\u8DEF\u5F84\uFF0C\u6216 JSON \u5B57\u7B26\u4E32\u6570\u7EC4\uFF08\u4F8B\u5982 ["C:/docs/a.pdf","C:/docs/b.docx"]\uFF09\uFF1B\u76F8\u5BF9\u8DEF\u5F84\u6309 Host \u8FDB\u7A0B\u5DE5\u4F5C\u76EE\u5F55\u89E3\u6790\u3002',"inspector.documentFormatsHint":"\u652F\u6301 txt/md/html/xml/log/ini/toml/\u4EE3\u7801\u6587\u672C\uFF0C\u4EE5\u53CA json\u3001yaml/yml\u3001csv/tsv\uFF1B\u53E6\u6709 pdf\uFF08pypdf\uFF09\u3001docx\uFF08python-docx\uFF09\u3001xlsx\uFF08openpyxl\uFF09\u3001pptx\uFF08python-pptx\uFF09\u3002\u4E0D\u652F\u6301 doc/xls/ppt/\u56FE\u7247/\u97F3\u89C6\u9891\u3002","inspector.listHint":"\u8F93\u5165\u9700\u89E3\u6790\u4E3A JSON \u6570\u7EC4\u6587\u672C\u3002\u6309 \u8FC7\u6EE4 \u2192 \u53D6\u7B2C N \u9879 \u2192 \u6392\u5E8F \u2192 \u53D6\u524D N \u9879 \u7684\u987A\u5E8F\u5904\u7406\uFF1B\u7A7A\u6570\u7EC4\u4F1A\u8DF3\u8FC7\u5168\u90E8\u64CD\u4F5C\u3002\u5143\u7D20\u7C7B\u578B\u51B3\u5B9A\u4E25\u683C\u6821\u9A8C\u4E0E\u53EF\u7528\u8FD0\u7B97\u7B26\u3002","inspector.listSource":"\u8F93\u5165\u53D8\u91CF\uFF08JSON \u6570\u7EC4\uFF09","inspector.listSourceHint":"\u652F\u6301\u6A21\u677F\uFF0C\u5982 {{input}} \u6216 {{#nodes.<id>.result#}}\uFF1B\u89E3\u6790\u7ED3\u679C\u5FC5\u987B\u662F JSON \u6570\u7EC4\u6587\u672C\u3002","inspector.listItemType":"\u5143\u7D20\u7C7B\u578B","inspector.listItemTypeHint":"\u8FD0\u884C\u65F6\u6309\u8BE5\u7C7B\u578B\u4E25\u683C\u6821\u9A8C\u6570\u7EC4\u5143\u7D20\uFF0C\u4E0D\u5339\u914D\u8FD4\u56DE LIST_SOURCE_TYPE_MISMATCH\u3002","inspector.listFilter":"\u8FC7\u6EE4\u6761\u4EF6","inspector.listFilterEnabled":"\u542F\u7528\u8FC7\u6EE4","inspector.listFilterAdd":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.listFilterRemove":"\u5220\u9664","inspector.listFilterKey":"\u6587\u4EF6\u5B57\u6BB5","inspector.listFilterOperator":"\u8FD0\u7B97\u7B26","inspector.listFilterValue":"\u6BD4\u8F83\u503C","inspector.listFilterEmpty":"\u542F\u7528\u8FC7\u6EE4\u4F46\u672A\u914D\u7F6E\u6761\u4EF6\u65F6\uFF0C\u7ED3\u679C\u4E3A\u7A7A\u6570\u7EC4\uFF08\u4E0E\u53C2\u8003\u5B9E\u73B0\u4E00\u81F4\uFF09\u3002","inspector.listConditionValuePlaceholder":"\u6BD4\u8F83\u503C\uFF08\u652F\u6301\u53D8\u91CF\uFF09","inspector.listFileListPlaceholder":'\u5217\u8868\u503C\uFF0C\u5982 ["image"] \u6216 image,document',"inspector.listExtract":"\u53D6\u7B2C N \u9879","inspector.listExtractEnabled":"\u542F\u7528\u53D6\u7B2C N \u9879","inspector.listExtractSerial":"\u5E8F\u53F7\uFF081 \u8D77\uFF0C\u652F\u6301\u6A21\u677F\uFF09","inspector.listExtractHint":"\u5728\u8FC7\u6EE4\u4E4B\u540E\u3001\u6392\u5E8F/\u622A\u53D6\u4E4B\u524D\u53D6\u5355\u9879\uFF1B\u8D8A\u754C\u6216\u975E\u6CD5\u5E8F\u53F7\u8FD4\u56DE LIST_INVALID_INDEX\u3002","inspector.listOrder":"\u6392\u5E8F","inspector.listOrderEnabled":"\u542F\u7528\u6392\u5E8F","inspector.listOrderDirection":"\u65B9\u5411","inspector.listOrderAsc":"\u5347\u5E8F","inspector.listOrderDesc":"\u964D\u5E8F","inspector.listOrderKey":"\u6587\u4EF6\u5B57\u6BB5","inspector.listOrderHint":"\u5B57\u7B26\u4E32\u6309 Unicode \u7801\u70B9\uFF0C\u6570\u5B57/\u5E03\u5C14\u6309\u503C\uFF1B\u6587\u4EF6\u6570\u7EC4\u6309\u9009\u5B9A\u5B57\u6BB5\u3002","inspector.listLimit":"\u53D6\u524D N \u9879","inspector.listLimitEnabled":"\u542F\u7528\u53D6\u524D N \u9879","inspector.listLimitSize":"\u6570\u91CF","inspector.listLimitHint":"0 \u8FD4\u56DE\u7A7A\u6570\u7EC4\uFF1B\u8D1F\u503C\u4E0D\u9650\u5236\u3002","inspector.listOutputHint":"\u8F93\u51FA\uFF1Aresult\uFF08JSON \u6570\u7EC4\u6587\u672C\uFF0C\u7B49\u4E8E\u4E3B\u8F93\u51FA\uFF09\u3001first_record\u3001last_record\u3001count\u3002\u7A7A\u6570\u7EC4\u7684 first_record/last_record \u4E3A\u7A7A\u5B57\u7B26\u4E32\u3002","inspector.answer":"\u56DE\u7B54\u5185\u5BB9","inspector.answerHint":"\u652F\u6301\u53D8\u91CF\uFF08\u5982 {{input}}\u3001{{#nodes.<id>.text#}}\uFF09\uFF1B\u300C\u56DE\u7B54\u300D\u662F\u7EC8\u7AEF\u8282\u70B9\uFF0C\u6CA1\u6709\u51FA\u7EBF\uFF1B\u53EF\u540C\u65F6\u5B58\u5728\u591A\u4E2A\u56DE\u7B54\u5206\u652F\u3002","inspector.delete":"\u5220\u9664\u8282\u70B9","inspector.runTo":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","inspector.runToHint":"\u4ECE\u300C\u5F00\u59CB\u300D\u6CBF\u5F53\u524D\u6709\u6548\u8DEF\u5F84\u6267\u884C\u5230\u672C\u8282\u70B9\uFF1B\u4E0D\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E5F\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","inspector.runSingle":"\u4EC5\u8FD0\u884C\u8282\u70B9","inspector.runSingleHint":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF0C\u4E0D\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF1B\u624B\u52A8\u63D0\u4F9B\u8F93\u5165\uFF0C\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","run.title":"\u8FD0\u884C\u7ED3\u679C","run.hint":"\u70B9\u51FB\u300C\u8FD0\u884C\u300D\u6267\u884C\u5DE5\u4F5C\u6D41\u3002","run.empty":"\uFF08\u6A21\u578B\u8FD4\u56DE\u4E3A\u7A7A\uFF09","run.clear":"\u6E05\u7A7A","run.history":"\u5386\u53F2","run.historyTitle":"\u8FD0\u884C\u5386\u53F2","run.historyView":"\u5386\u53F2\u8BB0\u5F55","run.historySuccess":"\u6210\u529F","run.historyFailed":"\u5931\u8D25","run.historyEmpty":"\u6682\u65E0\u8FD0\u884C\u5386\u53F2","run.historyStream":"\u6D41\u5F0F","run.clearHistory":"\u6E05\u7A7A\u5386\u53F2","run.clearHistoryConfirm":"\u786E\u5B9A\u6E05\u7A7A\u5F53\u524D\u5DE5\u4F5C\u6D41\u7684\u5168\u90E8\u8FD0\u884C\u5386\u53F2\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","run.backToResult":"\u8FD4\u56DE\u8FD0\u884C\u7ED3\u679C","run.previewOutput":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","run.previewHint":"\u4EC5\u6267\u884C\u5230\u8BE5\u8282\u70B9\uFF08\u672A\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","run.singleOutput":"\u4EC5\u8FD0\u884C\u8282\u70B9","run.singleHint":"\u4EC5\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF08\u672A\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","single.title":"\u4EC5\u8FD0\u884C\u8282\u70B9","single.desc":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF1B\u4E0D\u4F1A\u8FD0\u884C\u4E0A\u6E38\u6216\u4E0B\u6E38\u8282\u70B9\u3002","single.input":"\u8F93\u5165\uFF08\u4F5C\u4E3A\u8BE5\u8282\u70B9\u7684 input\uFF09","single.note":"\u4E0A\u6E38\u8282\u70B9\u8F93\u51FA\u4E0E\u53D8\u91CF\u4E0A\u4E0B\u6587\u4E3A\u7A7A\uFF1B\u5F15\u7528\u4E0A\u6E38\u8282\u70B9\u6216\u53D8\u91CF\u7684\u6A21\u677F\u53EF\u80FD\u62A5\u9519\u3002","single.run":"\u8FD0\u884C","single.cancel":"\u53D6\u6D88","run.stop":"\u505C\u6B62\u8FD0\u884C","run.cancelled":"\u8FD0\u884C\u5DF2\u53D6\u6D88","run.awaitingHuman":"\u7B49\u5F85\u4EBA\u5DE5\u8F93\u5165","run.humanTitle":"\u5F85\u5904\u7406\u4EBA\u5DE5\u8F93\u5165","run.humanHint":"\u8BF7\u586B\u5199\u8868\u5355\u5E76\u9009\u62E9\u52A8\u4F5C\u7EE7\u7EED\uFF1B\u6062\u590D\u4F7F\u7528\u6682\u505C\u65F6\u7684\u5DE5\u4F5C\u6D41\u5FEB\u7167\u3002","run.humanExpires":"\u6709\u6548\u81F3","run.humanCancel":"\u653E\u5F03\u7B49\u5F85","run.humanCancelled":"\u5DF2\u653E\u5F03\u7B49\u5F85\uFF0C\u672C\u6B21\u8FD0\u884C\u672A\u5199\u5165\u5386\u53F2","run.humanNoActions":"\u8BE5\u8282\u70B9\u6CA1\u6709\u914D\u7F6E\u52A8\u4F5C\u6309\u94AE\uFF0C\u65E0\u6CD5\u63D0\u4EA4\u3002","run.humanNoFields":"\u8BE5\u8868\u5355\u65E0\u9700\u586B\u5199\u5B57\u6BB5\uFF0C\u8BF7\u9009\u62E9\u52A8\u4F5C\u3002","run.humanSelectPlaceholder":"\u8BF7\u9009\u62E9\u2026","run.humanFilePlaceholder":"\u672C\u5730\u6587\u4EF6\u8DEF\u5F84\uFF0C\u5982 C:\\docs\\a.pdf","run.humanFileListPlaceholder":'JSON \u8DEF\u5F84\u6570\u7EC4\uFF0C\u5982 ["C:\\\\docs\\\\a.pdf"]',"run.humanFieldInvalid":"\u8BF7\u68C0\u67E5\u8868\u5355\u5B57\u6BB5\u540E\u518D\u63D0\u4EA4","run.humanPending":"\u5F85\u5904\u7406\u4EBA\u5DE5\u8F93\u5165","run.nodeWaiting":"\u7B49\u5F85\u8F93\u5165","run.humanSnapshot":"\u6682\u505C\u5FEB\u7167","monitor.title":"\u8FD0\u884C\u76D1\u63A7","monitor.subtitle":"\u57FA\u4E8E\u4FDD\u7559\u7684\u8FD0\u884C\u5386\u53F2","monitor.retention":"\u6BCF\u5DE5\u4F5C\u6D41\u4FDD\u7559\u6700\u8FD1 20 \u6B21\u8FD0\u884C","monitor.refresh":"\u5237\u65B0","monitor.close":"\u5173\u95ED","monitor.loading":"\u6B63\u5728\u52A0\u8F7D\u76D1\u63A7\u6570\u636E\u2026","monitor.error":"\u76D1\u63A7\u6570\u636E\u52A0\u8F7D\u5931\u8D25","monitor.empty":"\u6682\u65E0\u8FD0\u884C\u6570\u636E","monitor.totalRuns":"\u603B\u8FD0\u884C\u6B21\u6570","monitor.successRate":"\u6210\u529F\u7387","monitor.avgDuration":"\u5E73\u5747\u8017\u65F6","monitor.totalTokens":"Token \u603B\u91CF","monitor.success":"\u6210\u529F","monitor.failed":"\u5931\u8D25","monitor.cancelled":"\u5DF2\u53D6\u6D88","monitor.appsWithRuns":"\u6709\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41","monitor.totalDuration":"\u603B\u8017\u65F6","monitor.inputTokens":"\u8F93\u5165","monitor.outputTokens":"\u8F93\u51FA","monitor.byWorkflow":"\u6309\u5DE5\u4F5C\u6D41","monitor.recentRuns":"\u6700\u8FD1\u8FD0\u884C","monitor.appColumn":"\u5DE5\u4F5C\u6D41","monitor.runs":"\u8FD0\u884C","monitor.rate":"\u6210\u529F\u7387","monitor.avg":"\u5E73\u5747\u8017\u65F6","monitor.tokens":"Token","monitor.lastRun":"\u6700\u8FD1\u8FD0\u884C","kb.title":"\u77E5\u8BC6\u5E93","kb.subtitle":"\u672C\u5730\u6587\u6863 \xB7 \u5206\u5757 \xB7 BM25 \u8BCD\u6CD5\u68C0\u7D22\uFF08v1\uFF09","kb.refresh":"\u5237\u65B0","kb.close":"\u5173\u95ED","kb.name":"\u540D\u79F0","kb.description":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","kb.create":"\u65B0\u5EFA\u77E5\u8BC6\u5E93","kb.empty":"\u8FD8\u6CA1\u6709\u77E5\u8BC6\u5E93\uFF0C\u5148\u521B\u5EFA\u4E00\u4E2A\u3002","kb.selectHint":"\u9009\u62E9\u5DE6\u4FA7\u7684\u77E5\u8BC6\u5E93\u67E5\u770B\u6587\u6863\u4E0E\u68C0\u7D22\u6D4B\u8BD5\u3002","kb.documents":"\u6587\u6863","kb.addDoc":"\u6DFB\u52A0\u6587\u6863","kb.docTitle":"\u6587\u6863\u6807\u9898\uFF08\u53EF\u9009\uFF09","kb.docText":"\u6587\u6863\u5185\u5BB9\uFF08\u7EAF\u6587\u672C\uFF09","kb.docTitlePlaceholder":"\u4F8B\u5982\uFF1A\u4EA7\u54C1\u8BF4\u660E","kb.docTextPlaceholder":"\u7C98\u8D34\u8981\u5165\u5E93\u7684\u7EAF\u6587\u672C\u5185\u5BB9\u2026","kb.docAdd":"\u6DFB\u52A0\u6587\u6863","kb.docDelete":"\u5220\u9664","kb.docDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u6587\u6863\uFF1F","kb.kbDelete":"\u5220\u9664\u77E5\u8BC6\u5E93","kb.kbDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u77E5\u8BC6\u5E93\u53CA\u5176\u5168\u90E8\u6587\u6863\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","kb.chunks":"\u5757","kb.noDocs":"\u6682\u65E0\u6587\u6863","kb.testTitle":"\u68C0\u7D22\u6D4B\u8BD5","kb.query":"\u67E5\u8BE2","kb.queryPlaceholder":"\u8F93\u5165\u8981\u68C0\u7D22\u7684\u95EE\u9898\u6216\u5173\u952E\u8BCD\u2026","kb.topK":"Top K","kb.search":"\u68C0\u7D22","kb.searching":"\u68C0\u7D22\u4E2D\u2026","kb.noHits":"\u6CA1\u6709\u547D\u4E2D\u7ED3\u679C","kb.score":"\u5F97\u5206","kb.totalChunks":"\u603B\u5757\u6570","kb.loading":"\u52A0\u8F7D\u4E2D\u2026","kb.nameRequired":"\u8BF7\u8F93\u5165\u77E5\u8BC6\u5E93\u540D\u79F0","kb.textRequired":"\u8BF7\u8F93\u5165\u6587\u6863\u5185\u5BB9","kb.queryRequired":"\u8BF7\u8F93\u5165\u67E5\u8BE2\u5185\u5BB9","kb.pickFile":"\u8BFB\u53D6\u6587\u672C\u6587\u4EF6","kb.pickFileHint":"\u652F\u6301 .txt / .md / .json / .csv / .log\uFF08\u2264300,000 \u5B57\u7B26\uFF09","kb.fileEmpty":"\u6587\u4EF6\u5185\u5BB9\u4E3A\u7A7A","kb.fileTooLarge":"\u6587\u4EF6\u8D85\u8FC7 300,000 \u5B57\u7B26\u4E0A\u9650","kb.fileReadFailed":"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25","run.step":"\u8282\u70B9","run.output":"\u6700\u7EC8\u8F93\u51FA","run.live":"\u5B9E\u65F6\u8F93\u51FA","run.liveWaiting":"\u7B49\u5F85\u6A21\u578B\u8F93\u51FA\u2026","run.reasoning":"\u63A8\u7406\u8FC7\u7A0B","run.citations":"\u5F15\u7528\u6765\u6E90","run.classBranch":"\u5206\u7C7B","run.extractFailed":"\u63D0\u53D6\u6821\u9A8C\u672A\u901A\u8FC7","run.outputs":"\u8F93\u51FA\u53D8\u91CF","run.nodeRunning":"\u6267\u884C\u4E2D\u2026","run.nodeDone":"\u5B8C\u6210","run.nodeError":"\u5F02\u5E38","run.retrying":"\u91CD\u8BD5\u4E2D","run.retries":"\u91CD\u8BD5","run.fallbackDefault":"\u9ED8\u8BA4\u503C","run.fallbackFailBranch":"\u5F02\u5E38\u5206\u652F","run.defaultInput":"\u8BF7\u8F93\u5165\u8981\u5904\u7406\u7684\u5185\u5BB9","run.confirmReload":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u91CD\u65B0\u52A0\u8F7D\uFF1F","status.loading":"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u2026","status.saved":"\u5DF2\u4FDD\u5B58","status.running":"\u6B63\u5728\u8FD0\u884C\u2026","status.resumingHuman":"\u6B63\u5728\u6062\u590D\u4EBA\u5DE5\u8F93\u5165\u2026","status.runningTo":"\u6B63\u5728\u8FD0\u884C\u5230\u8282\u70B9","status.runningSingle":"\u6B63\u5728\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.done":"\u8FD0\u884C\u5B8C\u6210","status.ranTo":"\u5DF2\u8FD0\u884C\u5230\u8282\u70B9","status.ranSingle":"\u5DF2\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.dirty":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","palette.section.basic":"\u57FA\u7840","palette.section.model":"\u6A21\u578B","palette.section.logic":"\u903B\u8F91\u4E0E\u6570\u636E","palette.template":"\u6A21\u677F","palette.templateDesc":"\u62FC\u88C5\u6587\u672C\u4E0E\u53D8\u91CF","palette.ifElse":"\u6761\u4EF6\u5206\u652F","palette.ifElseDesc":"\u6309\u6761\u4EF6\u8D70 true / false \u5206\u652F","palette.assigner":"\u53D8\u91CF\u8D4B\u503C","palette.assignerDesc":"\u5199\u5165\u5DE5\u4F5C\u6D41\u53D8\u91CF\u4F9B\u4E0B\u6E38\u5F15\u7528","inspector.nodeId":"\u8282\u70B9 ID","inspector.template":"\u6A21\u677F","inspector.templateHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.text#}}\u3001{{#vars.<name>#}}\u3002","inspector.varHint":"\u53D8\u91CF\u5199\u6CD5\uFF1A{{input}} \u4E3A\u4E0A\u6E38\u8F93\u51FA\uFF1B{{#nodes.<id>.text#}} \u5F15\u7528\u8282\u70B9\u8F93\u51FA\uFF1B{{#vars.<name>#}} \u5F15\u7528\u53D8\u91CF\u3002","inspector.ifElseHint":"\u6761\u4EF6\u6210\u7ACB\u8D70 true \u51FA\u53E3\uFF0C\u5426\u5219\u8D70 false \u51FA\u53E3\u3002","inspector.logic":"\u6761\u4EF6\u7EC4\u5408","inspector.logicAnd":"\u5168\u90E8\u6EE1\u8DB3\uFF08AND\uFF09","inspector.logicOr":"\u4EFB\u4E00\u6EE1\u8DB3\uFF08OR\uFF09","inspector.condition":"\u6761\u4EF6","inspector.conditionLeft":"\u5DE6\u503C","inspector.conditionOperator":"\u6BD4\u8F83","inspector.conditionRight":"\u53F3\u503C","inspector.addCondition":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.remove":"\u5220\u9664","inspector.assignments":"\u53D8\u91CF\u8D4B\u503C","inspector.assignmentName":"\u53D8\u91CF\u540D","inspector.assignmentValue":"\u503C","inspector.addAssignment":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.assignerHint":"\u6309\u987A\u5E8F\u8D4B\u503C\uFF0C\u4E0B\u6E38\u53EF\u7528 {{#vars.<name>#}} \u8BFB\u53D6\u3002","operator.equals":"\u7B49\u4E8E","operator.notEquals":"\u4E0D\u7B49\u4E8E","operator.contains":"\u5305\u542B","operator.notContains":"\u4E0D\u5305\u542B","operator.startsWith":"\u5F00\u5934\u662F","operator.endsWith":"\u7ED3\u5C3E\u662F","operator.isEmpty":"\u4E3A\u7A7A","operator.isNotEmpty":"\u4E0D\u4E3A\u7A7A","operator.gt":"\u5927\u4E8E\uFF08\u6570\u5B57\uFF09","operator.lt":"\u5C0F\u4E8E\uFF08\u6570\u5B57\uFF09","operator.gte":"\u5927\u4E8E\u7B49\u4E8E","operator.lte":"\u5C0F\u4E8E\u7B49\u4E8E","run.variables":"\u53D8\u91CF","run.branchTrue":"true \u5206\u652F","run.branchFalse":"false \u5206\u652F","run.iterationItem":"\u8FED\u4EE3","run.loopItem":"\u5FAA\u73AF","palette.section.code":"\u4EE3\u7801\u4E0E\u7F51\u7EDC","palette.code":"\u4EE3\u7801","palette.codeDesc":"\u8FD0\u884C Python / JavaScript \u7247\u6BB5","palette.http":"HTTP","palette.httpDesc":"\u53D1\u8D77\u53D7\u63A7 HTTP \u8BF7\u6C42","palette.agentDesc":"\u8FD0\u884C\u771F\u5B9E DSH Agent\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09","palette.toolDesc":"\u901A\u8FC7 DSH Agent \u5DE5\u5177\u5FAA\u73AF\u5B8C\u6210\u5DE5\u5177\u4EFB\u52A1","palette.iterationDesc":"\u5BF9\u6570\u7EC4\u7684\u6BCF\u4E2A\u5143\u7D20\u6267\u884C\u987A\u5E8F\u6B65\u9AA4","palette.loopDesc":"\u6309\u4E0A\u9650\u5FAA\u73AF\u6267\u884C\u5B50\u6B65\u9AA4\uFF0C\u652F\u6301\u5FAA\u73AF\u53D8\u91CF\u4E0E\u8DF3\u51FA\u6761\u4EF6","palette.humanInputDesc":"\u6682\u505C\u5DE5\u4F5C\u6D41\uFF0C\u7B49\u5F85\u7528\u6237\u586B\u5199\u8868\u5355\u5E76\u9009\u62E9\u52A8\u4F5C","palette.section.knowledge":"\u77E5\u8BC6\u5E93","palette.knowledge":"\u77E5\u8BC6\u68C0\u7D22","palette.knowledgeDesc":"\u4ECE\u672C\u5730\u77E5\u8BC6\u5E93\u68C0\u7D22\u76F8\u5173\u6587\u6863\u5757","inspector.language":"\u8BED\u8A00","inspector.code":"\u4EE3\u7801","inspector.codeHint":"\u5B9A\u4E49 main(inputs) \u5E76\u8FD4\u56DE JSON \u53EF\u5E8F\u5217\u5316\u5BF9\u8C61\uFF1Binputs \u542B input\uFF08\u4E0A\u6E38\u6587\u672C\uFF09\u3001vars\uFF08\u5DE5\u4F5C\u6D41\u53D8\u91CF\uFF09\u3001nodes\uFF08\u5DF2\u6267\u884C\u8282\u70B9\u8F93\u51FA\uFF09\u3002","inspector.method":"\u65B9\u6CD5","inspector.url":"URL","inspector.headers":"Request Headers","inspector.headerName":"Header \u540D","inspector.headerValue":"\u503C","inspector.addHeader":"+ \u6DFB\u52A0 Header","inspector.body":"\u8BF7\u6C42\u4F53","inspector.timeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.httpHint":"URL / Header / Body \u652F\u6301\u53D8\u91CF\uFF1B\u4E0D\u8DDF\u968F\u91CD\u5B9A\u5411\uFF1B\u7981\u6B62\u8BBF\u95EE\u672C\u673A\u4E0E\u5185\u7F51\u5730\u5740\u3002","inspector.modelDefaultOption":"DSH \u9ED8\u8BA4\u6A21\u578B\uFF08\u8DDF\u968F\u8BBE\u7F6E\uFF09","inspector.modelOverrideHint":"\u7559\u7A7A\u5219\u4F7F\u7528 DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u9009\u62E9\u8282\u70B9\u7EA7\u6A21\u578B\u8986\u76D6\uFF0C\u5E76\u8BBE\u7F6E\u6E29\u5EA6\u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.modelVariableMode":"\u4F7F\u7528\u5DE5\u4F5C\u6D41\u73AF\u5883\u53D8\u91CF\u6A21\u578B\uFF08\u5171\u4EAB\uFF09","inspector.modelVariable":"\u6A21\u578B\u53D8\u91CF","inspector.modelVariableMissingOption":"\u7F3A\u5C11\u53D8\u91CF","inspector.modelVariableMissingHint":"\u5F15\u7528\u7684\u6A21\u578B\u53D8\u91CF\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5728\u300C\u6A21\u578B\u53D8\u91CF\u300D\u9762\u677F\u4E2D\u521B\u5EFA\u6216\u91CD\u65B0\u9009\u62E9\u3002","inspector.modelVariableBound":"\u751F\u6548\u6A21\u578B\uFF1A","inspector.modelVariableParamsOverride":"\u53C2\u6570\u6765\u81EA\u53D8\u91CF","inspector.modelVariableParamsOverrideHint":"\u8BE5\u6A21\u578B\u53D8\u91CF\u5DF2\u914D\u7F6E completion \u53C2\u6570\uFF0C\u8282\u70B9\u7EA7\u6E29\u5EA6/\u6700\u5927 Token/\u63A8\u7406\u5F3A\u5EA6\u5C06\u88AB\u5FFD\u7565\u3002","inspector.modelVariableHint":"\u6A21\u578B\u53D8\u91CF\u7531\u591A\u4E2A LLM \u8282\u70B9\u5171\u4EAB\uFF1B\u4FEE\u6539\u540E\u6240\u6709\u5F15\u7528\u8282\u70B9\u4F1A\u4E00\u8D77\u66F4\u65B0\u3002\u672A\u914D\u7F6E completion \u53C2\u6570\u65F6\uFF0C\u8282\u70B9\u7684\u6E29\u5EA6/Token/\u63A8\u7406\u5F3A\u5EA6\u4ECD\u4F5C\u4E3A\u56DE\u9000\u3002","inspector.manageModelVariables":"\u7BA1\u7406\u6A21\u578B\u53D8\u91CF","inspector.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","inspector.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","inspector.maxTokens":"\u6700\u5927\u8F93\u51FA Token\uFF08\u53EF\u9009\uFF09","inspector.separateReasoning":"\u542F\u7528 <think> \u63A8\u7406\u6807\u7B7E\u5206\u79BB","inspector.separateReasoningHint":"\u5F00\u542F\u540E\uFF0C<think>\u2026</think> \u5185\u5BB9\u4ECE text \u79FB\u5165 reasoning_content\uFF1BDSH \u539F\u751F reasoning \u59CB\u7EC8\u5355\u72EC\u8F93\u51FA\u3002","inspector.llmParamsHint":"DSH LLM \u670D\u52A1\u5F53\u524D\u652F\u6301 temperature\u3001max_tokens\u3001reasoning_effort\uFF1Btop_p\u3001\u9891\u7387\u60E9\u7F5A\u3001\u5B58\u5728\u60E9\u7F5A\u3001stop \u76EE\u524D\u4E0D\u53EF\u7528\u3002","inspector.structuredOutput":"\u542F\u7528\u7ED3\u6784\u5316\u8F93\u51FA","inspector.structuredOutputHint":"DSH \u5F53\u524D\u6CA1\u6709\u539F\u751F response_format\uFF1A\u542F\u7528\u540E\u4F1A\u628A JSON Schema \u52A0\u5165\u63D0\u793A\u8BCD\uFF0C\u5E76\u5BF9\u6A21\u578B\u8F93\u51FA\u505A JSON \u89E3\u6790\u4E0E Schema \u6821\u9A8C\uFF1B\u4E0D\u7B26\u5408\u65F6\u8282\u70B9\u5931\u8D25\u3002","inspector.schemaFields":"\u5B57\u6BB5","inspector.schemaJson":"JSON Schema","inspector.schemaAi":"AI \u751F\u6210","inspector.schemaAiHint":"\u7528\u81EA\u7136\u8BED\u8A00\u63CF\u8FF0\u9700\u8981\u8F93\u51FA\u7684\u5B57\u6BB5\u3001\u7C7B\u578B\u548C\u5FC5\u586B\u9879\uFF0C\u7531\u5F53\u524D LLM \u8282\u70B9\u6A21\u578B\uFF08\u672A\u6307\u5B9A\u5219\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF09\u751F\u6210 JSON Schema\uFF1B\u751F\u6210\u7ED3\u679C\u4F1A\u66FF\u6362\u5F53\u524D Schema\u3002","inspector.schemaAiPlaceholder":"\u4F8B\u5982\uFF1A\u63D0\u53D6\u4EA7\u54C1\u8BC4\u8BBA\u7684\u60C5\u611F\uFF08positive/negative/neutral\uFF09\u3001\u7F6E\u4FE1\u5EA6 0\u20131 \u548C\u7B80\u77ED\u6458\u8981\u3002","inspector.schemaAiDescription":"Schema \u9700\u6C42\u63CF\u8FF0","inspector.schemaAiGenerate":"\u751F\u6210 JSON Schema","inspector.schemaAiGenerating":"\u751F\u6210\u4E2D\u2026","inspector.schemaAiDescriptionRequired":"\u8BF7\u5148\u63CF\u8FF0\u60F3\u8981\u8F93\u51FA\u7684\u5B57\u6BB5","inspector.schemaAiResultHint":"\u751F\u6210\u540E\u4F1A\u81EA\u52A8\u5207\u6362\u5230 JSON Schema \u9875\uFF0C\u53EF\u7EE7\u7EED\u4FEE\u6539\uFF1B\u4E5F\u53EF\u4EE5\u5207\u56DE\u300C\u5B57\u6BB5\u300D\u9875\u8C03\u6574\u9876\u5C42\u5B57\u6BB5\u3002","inspector.schemaAddField":"+ \u6DFB\u52A0\u5B57\u6BB5","inspector.schemaRemoveField":"\u5220\u9664","inspector.schemaFieldName":"\u5B57\u6BB5\u540D","inspector.schemaFieldType":"\u7C7B\u578B","inspector.schemaFieldDescription":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","inspector.schemaFieldRequired":"\u5FC5\u586B","inspector.schemaFieldEnumValues":"\u679A\u4E3E\u503C\uFF08\u9017\u53F7\u5206\u9694\uFF09","inspector.schemaEmpty":"\u5C1A\u672A\u914D\u7F6E Schema","inspector.schemaInvalidPrefix":"Schema \u4E0D\u5408\u6CD5\uFF1A","inspector.schemaMustObject":"Schema \u5FC5\u987B\u662F\u4E00\u4E2A JSON \u5BF9\u8C61","inspector.schemaFieldsUnsupported":"\u5F53\u524D Schema \u65E0\u6CD5\u7528\u5B57\u6BB5\u7F16\u8F91\u5668\u5C55\u793A\uFF08\u6839\u9700\u4E3A object \u4E14 properties \u4E3A\u5BF9\u8C61\uFF09\uFF0C\u8BF7\u5728 JSON Schema \u4E2D\u7F16\u8F91\u3002","inspector.structuredOutputResultHint":"\u8FD0\u884C\u6210\u529F\u540E\uFF0C\u6821\u9A8C\u540E\u7684 JSON \u4F5C\u4E3A text \u4E0E structured_output \u5B57\u6BB5\u8F93\u51FA\uFF1B\u9876\u5C42\u5B57\u6BB5\u53EF\u7528 {{#nodes.<id>.structured_output.<field>#}} \u5F15\u7528\u3002","inspector.errorHandling":"\u5F02\u5E38\u5904\u7406","inspector.errorHandlingHint":"\u91CD\u8BD5\u8017\u5C3D\u540E\u6309\u7B56\u7565\u7EE7\u7EED\uFF1B\u5F02\u5E38\u5206\u652F\u9700\u8981\u4ECE\u8282\u70B9\u4E0B\u65B9\u7684\u300C\u5F02\u5E38\u300D\u51FA\u53E3\u8FDE\u63A5\u5230\u5904\u7406\u8282\u70B9\u3002","inspector.retryOnFailure":"\u5931\u8D25\u65F6\u91CD\u8BD5","inspector.retryMax":"\u6700\u5927\u91CD\u8BD5\u6B21\u6570\uFF081\u201310\uFF09","inspector.retryInterval":"\u91CD\u8BD5\u95F4\u9694\uFF08\u6BEB\u79D2\uFF0C100\u20135000\uFF09","inspector.retryBackoff":"\u6307\u6570\u9000\u907F","inspector.retryBackoffHint":"\u5F00\u542F\u540E\u6BCF\u6B21\u91CD\u8BD5\u7684\u7B49\u5F85\u65F6\u95F4\u6309\u9000\u907F\u4E58\u6570\u9012\u589E\uFF0C\u5E76\u53D7\u6700\u5927\u95F4\u9694\u9650\u5236\uFF1B\u5173\u95ED\u65F6\u4F7F\u7528\u56FA\u5B9A\u95F4\u9694\u3002","inspector.retryMultiplier":"\u9000\u907F\u4E58\u6570\uFF081\u201310\uFF09","inspector.retryMaxInterval":"\u6700\u5927\u9000\u907F\u95F4\u9694\uFF08\u6BEB\u79D2\uFF09","inspector.retryHint":"\u4EC5\u7F51\u7EDC\u3001\u6A21\u578B\u670D\u52A1\u3001\u8D85\u65F6\u4E0E 5xx \u7B49\u77AC\u65F6\u5931\u8D25\u4F1A\u81EA\u52A8\u91CD\u8BD5\uFF1B\u53D6\u6D88\u548C\u786E\u5B9A\u6027\u914D\u7F6E\u9519\u8BEF\u4E0D\u91CD\u8BD5\u3002","inspector.errorStrategy":"\u5F02\u5E38\u5904\u7406\u7B56\u7565","inspector.errorStrategyNone":"\u4E2D\u65AD\u8FD0\u884C\uFF08\u9ED8\u8BA4\uFF09","inspector.errorStrategyDefault":"\u4F7F\u7528\u9ED8\u8BA4\u503C\u7EE7\u7EED","inspector.errorStrategyFailBranch":"\u8D70\u5F02\u5E38\u5206\u652F","inspector.defaultValues":"\u5931\u8D25\u65F6\u7684\u9ED8\u8BA4\u8F93\u51FA","inspector.defaultValuesHint":"\u4EC5\u7B56\u7565\u4E3A\u300C\u4F7F\u7528\u9ED8\u8BA4\u503C\u7EE7\u7EED\u300D\u65F6\u751F\u6548\uFF1Btext \u4F5C\u4E3A\u4E0B\u4E00\u8282\u70B9\u7684\u8F93\u5165\uFF0C\u5176\u5B83\u5B57\u6BB5\u901A\u8FC7 {{#nodes.<id>.<\u5B57\u6BB5>#}} \u5F15\u7528\u3002","inspector.defaultValueAdd":"+ \u6DFB\u52A0\u9ED8\u8BA4\u8F93\u51FA","inspector.defaultValueRemove":"\u5220\u9664","inspector.defaultValueKey":"\u8F93\u51FA\u5B57\u6BB5","inspector.defaultValueType":"\u7C7B\u578B","inspector.defaultValueValue":"\u9ED8\u8BA4\u503C","inspector.defaultValueKeyPlaceholder":"\u5B57\u6BB5\u540D","inspector.failBranchHint":"\u8BF7\u628A\u8282\u70B9\u4E0B\u65B9\u7684\u300C\u5F02\u5E38\u300D\u51FA\u53E3\u8FDE\u63A5\u5230\u5904\u7406\u8282\u70B9\u3002\u53D1\u751F\u5931\u8D25\u65F6\uFF0C\u8BE5\u8282\u70B9\u4F1A\u8F93\u51FA error_message\uFF08\u9519\u8BEF\u4FE1\u606F\uFF09\u548C error_type\uFF08\u9519\u8BEF\u4EE3\u7801\uFF09\uFF0C\u5E76\u6CBF\u5F02\u5E38\u5206\u652F\u7EE7\u7EED\u3002","inspector.defaultValueErrorsHint":"\u5931\u8D25\u65F6\u8FD8\u4F1A\u81EA\u52A8\u8F93\u51FA error_message \u4E0E error_type\uFF1B\u9ED8\u8BA4\u503C\u7684\u7C7B\u578B\u4FE1\u606F\u4F1A\u4FDD\u7559\u5728 Dify DSL \u4E2D\u3002","inspector.vars":"\u53EF\u7528\u53D8\u91CF","inspector.varInput":"\u4E0A\u6E38\u8F93\u51FA","inspector.varPrefix":"\u53D8\u91CF","inspector.copied":"\u5DF2\u590D\u5236\uFF1A","inspector.copyFailed":"\u590D\u5236\u5931\u8D25\uFF08\u526A\u8D34\u677F\u4E0D\u53EF\u7528\uFF09","inspector.copyVar":"\u70B9\u51FB\u590D\u5236\u5F15\u7528","inspector.agentTask":"\u4EFB\u52A1 / Prompt","inspector.agentTaskHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u4F1A\u4F5C\u4E3A\u7528\u6237\u6D88\u606F\u53D1\u9001\u7ED9 DSH Agent\u3002","inspector.agentPreset":"Agent Preset\uFF08\u53EF\u9009\uFF09","inspector.agentPresetHint":"\u7559\u7A7A\u4F7F\u7528\u90E8\u7F72\u9ED8\u8BA4\uFF08standard\uFF09\uFF1B\u4F8B\u5982 standard / minimal / ptc / cordis\uFF08\u4EE5\u672C\u673A preset \u4E3A\u51C6\uFF09\u3002","inspector.agentCwd":"\u5DE5\u4F5C\u76EE\u5F55\uFF08\u53EF\u9009\uFF09","inspector.agentCwdHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u5DE5\u4F5C\u76EE\u5F55\uFF1BAgent \u7684\u5DE5\u5177\u5C06\u5728\u6B64\u76EE\u5F55\u6267\u884C\u3002","inspector.agentTimeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.agentMaxSteps":"\u6700\u5927\u6B65\u6570\uFF08\u53EF\u9009\uFF0C\u8F6F\u4E0A\u9650\uFF09","inspector.agentModelNote":"Agent \u8282\u70B9\u652F\u6301\u8282\u70B9\u7EA7\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6\u8986\u76D6\uFF1B\u672A\u8BBE\u7F6E\u65F6\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\u3002","inspector.agentHint":"\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\u7B49\u5F85\uFF0C\u5728\u8D85\u65F6\u524D\u5230\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u3002","inspector.toolBridgeHint":"DSH \u4E0D\u63D0\u4F9B\u6309\u540D\u79F0\u76F4\u63A5\u6267\u884C\u5DE5\u5177\u7684\u63D2\u4EF6 API\u3002\u5DE5\u5177\u8282\u70B9\u901A\u8FC7 DSH Agent \u7684\u5DE5\u5177\u5FAA\u73AF\u5B8C\u6210\u4EFB\u52A1\uFF1A\u8C03\u7528\u4ECD\u7ECF\u8FC7\u6743\u9650\u3001\u5BA1\u6279\u4E0E\u6C99\u7BB1\uFF1BDify \u7684\u5DE5\u5177\u5E02\u573A\u3001provider/tool_name \u4E0E\u53C2\u6570 Schema \u65E0\u6CD5\u8FC1\u79FB\u3002","inspector.toolHints":"\u5DE5\u5177\u63D0\u793A\uFF08\u53EF\u9009\uFF09","inspector.toolHintsHint":"\u586B\u5165\u5E0C\u671B Agent \u4F18\u5148\u5C1D\u8BD5\u7684\u5DE5\u5177\u540D\uFF08\u9017\u53F7\u6216\u6362\u884C\u5206\u9694\uFF09\u3002\u4EC5\u4F5C\u4E3A\u4EFB\u52A1\u63D0\u793A\uFF0C\u4E0D\u6784\u6210\u5F3A\u5236\u9650\u5236\uFF1B\u5B9E\u9645\u53EF\u7528\u5DE5\u5177\u7531\u6240\u9009 preset \u51B3\u5B9A\u3002","inspector.toolCatalog":"\u5F53\u524D\u5BBF\u4E3B\u4F5C\u7528\u57DF\u53EF\u89C1\u5DE5\u5177\uFF08\u53EA\u8BFB\uFF09","inspector.toolCatalogHint":"\u8FD9\u91CC\u8BFB\u53D6\u7684\u662F\u63D2\u4EF6\u4F5C\u7528\u57DF\u901A\u8FC7 ctx.tools.getAll() \u53EF\u5217\u51FA\u7684\u6761\u76EE\uFF0C\u53EF\u80FD\u4E0D\u542B preset \u8FD0\u884C\u65F6\u6CE8\u5165\u7684\u5185\u7F6E\u5DE5\u5177\uFF1B\u5B9E\u9645\u53EF\u7528\u4EE5\u6240\u9009 preset \u4E3A\u51C6\u3002\u70B9\u51FB\u5DE5\u5177\u540D\u52A0\u5165\u63D0\u793A\uFF0C\u4E0D\u4EE3\u8868\u6388\u6743\u6216\u5F3A\u5236\u9650\u5B9A\u3002","inspector.toolCatalogEmpty":"\u672A\u8BFB\u53D6\u5230\u5BBF\u4E3B\u5DE5\u5177\u6E05\u5355\uFF1BAgent \u4ECD\u53EF\u4F7F\u7528\u5176 preset \u63D0\u4F9B\u7684\u5DE5\u5177\u3002","inspector.toolModelNote":"\u5DE5\u5177\u8282\u70B9\u652F\u6301\u8282\u70B9\u7EA7\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6\u8986\u76D6\uFF1B\u672A\u8BBE\u7F6E\u65F6\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\u3002","inspector.toolHint":"\u5DE5\u5177\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF0C\u7531 Agent \u51B3\u5B9A\u662F\u5426\u4EE5\u53CA\u5982\u4F55\u8C03\u7528\u5DE5\u5177\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\uFF0C\u76F4\u5230\u5728\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u6216\u5728\u8D85\u65F6\u524D\u53D6\u6D88\u3002DSH \u4FA7\u6CA1\u6709 Dify \u7684 provider/\u5DE5\u5177\u53C2\u6570\u7ED1\u5B9A\u3002","inspector.toolOutputHint":"\u8F93\u51FA\uFF1Atext\uFF08\u4E3B\u8F93\u51FA\uFF09\u3001sessionId\u3001provider\u3001model\u3001steps\u3001toolCalls\u3001turnEndReason\uFF0C\u4EE5\u53CA\u53EF\u7528\u65F6\u7684 inputTokens/outputTokens/totalTokens\u3002","inspector.iterationInput":"\u8FED\u4EE3\u8F93\u5165\uFF08JSON \u6570\u7EC4\uFF09","inspector.iterationInputHint":"\u652F\u6301\u6A21\u677F\uFF08\u9ED8\u8BA4 {{input}}\uFF09\uFF1B\u89E3\u6790\u7ED3\u679C\u5FC5\u987B\u662F JSON \u6570\u7EC4\uFF0C\u7A7A\u8F93\u5165\u6309\u7A7A\u6570\u7EC4\u5904\u7406\uFF0C\u6700\u591A 1000 \u9879\u3002","inspector.iterationParallel":"\u5E76\u884C\u6267\u884C","inspector.iterationParallelHint":"\u5F00\u542F\u540E\u6309\u6700\u5927\u5E76\u53D1\u6570\u540C\u65F6\u6267\u884C\u591A\u9879\uFF1B\u8F93\u51FA\u4ECD\u6309\u8F93\u5165\u987A\u5E8F\u6392\u5217\u3002","inspector.iterationParallelNums":"\u6700\u5927\u5E76\u53D1\u6570\uFF081\u2013100\uFF09","inspector.iterationErrorMode":"\u5355\u9879\u5931\u8D25\u5904\u7406","inspector.iterationErrorModeHint":"\u53EA\u5F71\u54CD\u5355\u8F6E\u5B50\u6B65\u9AA4\u5931\u8D25\uFF1B\u53D6\u6D88\u59CB\u7EC8\u7EC8\u6B62\u8FD0\u884C\u3002\u7EE7\u7EED\u6A21\u5F0F\u4EE5 null \u5360\u4F4D\uFF0C\u79FB\u9664\u6A21\u5F0F\u5219\u7701\u7565\u8BE5\u8F6E\u8F93\u51FA\u3002","inspector.iterationErrorTerminated":"\u7EC8\u6B62\u6574\u4E2A\u8FED\u4EE3\uFF08terminated\uFF09","inspector.iterationErrorContinue":"\u7EE7\u7EED\uFF0C\u5931\u8D25\u9879\u8F93\u51FA null\uFF08continue-on-error\uFF09","inspector.iterationErrorRemove":"\u7EE7\u7EED\uFF0C\u79FB\u9664\u5931\u8D25\u9879\u8F93\u51FA\uFF08remove-abnormal-output\uFF09","inspector.iterationFlatten":"\u62CD\u5E73\u6570\u7EC4\u8F93\u51FA","inspector.iterationFlattenHint":"\u5F53\u6BCF\u4E00\u8F6E\u8F93\u51FA\u90FD\u662F JSON \u6570\u7EC4\u65F6\uFF0C\u5C06\u7ED3\u679C\u62CD\u5E73\u4E3A\u4E00\u7EF4\u6570\u7EC4\uFF1B\u5426\u5219\u4FDD\u7559\u6BCF\u8F6E\u5B57\u7B26\u4E32\u6216 null\u3002","inspector.iterationBody":"\u8FED\u4EE3\u4F53\uFF08\u987A\u5E8F\u6B65\u9AA4\uFF09","inspector.iterationBodyHint":"\u5B50\u6B65\u9AA4\u6309\u987A\u5E8F\u6267\u884C\uFF0C\u6BCF\u4E00\u6B65\u7684\u8F93\u51FA\u6210\u4E3A\u4E0B\u4E00\u6B65\u8F93\u5165\u3002\u5F53\u524D\u4EC5\u652F\u6301\u987A\u5E8F\u666E\u901A\u8282\u70B9\uFF0C\u4E0D\u652F\u6301\u6761\u4EF6\u5206\u652F\u3001\u95EE\u9898\u5206\u7C7B\u5668\u3001\u5D4C\u5957\u8FED\u4EE3\u6216\u663E\u5F0F\u5B50\u6D41\u7A0B\u8FDE\u7EBF\u3002","inspector.iterationAddStep":"\u6DFB\u52A0\u6B65\u9AA4\u2026","inspector.iterationNoBody":"\u8FD8\u6CA1\u6709\u5B50\u6B65\u9AA4\uFF1B\u8BF7\u5148\u6DFB\u52A0\u81F3\u5C11\u4E00\u4E2A\u6B65\u9AA4\u3002","inspector.iterationEditStep":"\u7F16\u8F91","inspector.iterationMoveUp":"\u4E0A\u79FB","inspector.iterationMoveDown":"\u4E0B\u79FB","inspector.iterationRemoveStep":"\u79FB\u9664","inspector.iterationOutput":"\u8F93\u51FA\u914D\u7F6E","inspector.iterationOutputHint":"\u6BCF\u8F6E\u53D6\u6240\u9009\u5B50\u8282\u70B9\u5B57\u6BB5\uFF1B\u8FED\u4EE3\u8F93\u51FA\u4E3A\u6570\u7EC4 JSON\uFF0C\u6B65\u9AA4\u5B57\u6BB5\u542B output\u3001iteration_length\u3001failed\u3001succeeded\uFF0C\u6709\u6A21\u578B\u7528\u91CF\u65F6\u8FD8\u542B inputTokens/outputTokens/totalTokens\u3002","inspector.iterationOutputNode":"\u8F93\u51FA\u8282\u70B9","inspector.iterationOutputField":"\u8F93\u51FA\u5B57\u6BB5","inspector.iterationOutputFieldHint":"\u9ED8\u8BA4 text\uFF1B\u4E5F\u53EF\u586B\u5B50\u8282\u70B9\u7684\u5176\u5B83\u5B57\u6BB5\u540D\uFF08\u5982 structured_output\uFF09\u3002","inspector.iterationItemHint":"\u5B50\u6B65\u9AA4\u53EF\u7528\u53D8\u91CF\uFF1A{{#nodes.<\u8FED\u4EE3ID>.item#}} \u5F53\u524D\u9879\u3001{{#nodes.<\u8FED\u4EE3ID>.index#}} 0 \u8D77\u59CB\u7D22\u5F15\uFF1B\u7B2C\u4E00\u6B65\u7684 {{input}} \u4E5F\u662F\u5F53\u524D\u9879\u3002","inspector.iterationBack":"\u8FD4\u56DE\u8FED\u4EE3","inspector.iterationChildHint":"\u6B63\u5728\u7F16\u8F91\u8FED\u4EE3\u5B50\u6B65\u9AA4\uFF1B\u5B50\u6B65\u9AA4\u968F\u8FED\u4EE3\u8282\u70B9\u4E00\u8D77\u4FDD\u5B58\uFF0C\u53EF\u5F15\u7528\u5F53\u524D\u9879\u7684 item/index\u3002","inspector.loopBack":"\u8FD4\u56DE\u5FAA\u73AF","inspector.loopChildHint":"\u6B63\u5728\u7F16\u8F91\u5FAA\u73AF\u5B50\u6B65\u9AA4\uFF1B\u5B50\u6B65\u9AA4\u968F\u5FAA\u73AF\u8282\u70B9\u4E00\u8D77\u4FDD\u5B58\uFF0C\u53EF\u5F15\u7528\u5F53\u524D\u5FAA\u73AF\u53D8\u91CF\u4E0E loop_round\u3002","inspector.loopCount":"\u6700\u5927\u5FAA\u73AF\u6B21\u6570\uFF081\u2013100\uFF09","inspector.loopCountHint":"\u6700\u591A\u6267\u884C\u7684\u8F6E\u6570\uFF1B\u8FBE\u5230\u4E0A\u9650\u65F6\u4EE5 loop_completed \u7ED3\u675F\uFF0C\u53EF\u901A\u8FC7\u7EC8\u6B62\u6761\u4EF6\u6216\u201C\u8DF3\u51FA\u5FAA\u73AF\u201D\u6B65\u9AA4\u63D0\u524D\u7ED3\u675F\u3002","inspector.loopVariables":"\u5FAA\u73AF\u53D8\u91CF","inspector.loopVariablesHint":"\u53D8\u91CF\u540D\u9700\u4E3A\u5B57\u6BCD/\u6570\u5B57/\u4E0B\u5212\u7EBF\u4E14\u552F\u4E00\u3002\u5E38\u91CF\u6309\u7C7B\u578B\u6821\u9A8C\uFF08\u6570\u5B57/\u5E03\u5C14/\u5BF9\u8C61/\u6570\u7EC4\u8BF7\u586B JSON \u6587\u672C\uFF09\uFF1B\u53D8\u91CF\u6A21\u5F0F\u521D\u503C\u5FC5\u987B\u662F\u5355\u4E2A\u5F15\u7528\uFF08\u5982 {{input}} \u6216 {{#nodes.<id>.<field>#}}\uFF09\u3002","inspector.loopVariableName":"\u53D8\u91CF\u540D","inspector.loopVariableType":"\u7C7B\u578B","inspector.loopVariableMode":"\u53D6\u503C\u65B9\u5F0F","inspector.loopVariableValue":"\u521D\u503C","inspector.loopVariableValueConstant":"\u5E38\u91CF","inspector.loopVariableValueVariable":"\u53D8\u91CF\u5F15\u7528","inspector.loopVariableValueHint":"\u5E38\u91CF\uFF1A\u6570\u5B57/\u5E03\u5C14\u6216 JSON\uFF1B\u53D8\u91CF\u5F15\u7528\uFF1A\u5982 {{input}}\u3001{{#nodes.start_1.text#}}","inspector.loopVariableAdd":"+ \u6DFB\u52A0\u5FAA\u73AF\u53D8\u91CF","inspector.loopVariableRemove":"\u5220\u9664\u53D8\u91CF","inspector.loopVariableUpdateHint":"\u5FAA\u73AF\u4F53\u5185\u901A\u8FC7 variable-assigner \u4EE5\u540C\u540D\u53D8\u91CF\u5199\u5165\u65B0\u503C\uFF08\u5982 n = ...\uFF09\u5373\u53EF\u66F4\u65B0\u5FAA\u73AF\u53D8\u91CF\uFF1B\u540C\u8F6E\u540E\u7EED\u6B65\u9AA4\u7ACB\u5373\u53EF\u89C1\uFF0C\u4E0B\u4E00\u8F6E\u7EE7\u7EED\u4F7F\u7528\u3002","inspector.loopBreak":"\u5FAA\u73AF\u7EC8\u6B62\u6761\u4EF6","inspector.loopBreakHint":"\u6BCF\u8F6E\u7ED3\u675F\u540E\u68C0\u67E5\uFF1B\u6309\u903B\u8F91\u5173\u7CFB\u6EE1\u8DB3\u65F6\u7ACB\u5373\u7ED3\u675F\u5FAA\u73AF\u3002\u53EF\u7528\u5FAA\u73AF\u53D8\u91CF\u3001\u5B50\u6B65\u9AA4\u8F93\u51FA\u6216\u5916\u5C42\u5F15\u7528\uFF1B\u9996\u8F6E\u5F00\u59CB\u524D\u4E0D\u9884\u68C0\u3002","inspector.loopBreakAdd":"+ \u6DFB\u52A0\u7EC8\u6B62\u6761\u4EF6","inspector.loopBody":"\u5FAA\u73AF\u4F53\uFF08\u987A\u5E8F\u6B65\u9AA4\uFF09","inspector.loopBodyHint":"\u5B50\u6B65\u9AA4\u6BCF\u8F6E\u6309\u987A\u5E8F\u6267\u884C\uFF1B\u52A0\u5165\u201C\u8DF3\u51FA\u5FAA\u73AF\u201D\u540E\uFF0C\u4F1A\u5728\u8BE5\u6B65\u9AA4\u7ED3\u675F\u65F6\u9000\u51FA\u5FAA\u73AF\uFF0C\u540E\u7EED\u6B65\u9AA4\u4E0D\u6267\u884C\u3002\u5F53\u524D\u4EC5\u652F\u6301\u7EBF\u6027\u666E\u901A\u8282\u70B9\uFF08\u542B loop-end\uFF09\uFF0C\u4E0D\u652F\u6301\u6761\u4EF6\u5206\u652F\u3001\u5D4C\u5957\u5FAA\u73AF/\u8FED\u4EE3\u6216\u663E\u5F0F\u5B50\u6D41\u7A0B\u8FDE\u7EBF\u3002","inspector.loopNoBody":"\u8FD8\u6CA1\u6709\u5B50\u6B65\u9AA4\uFF1B\u8BF7\u5148\u6DFB\u52A0\u81F3\u5C11\u4E00\u4E2A\u6B65\u9AA4\u3002","inspector.loopEndHint":"\u8FD9\u662F\u4E00\u4E2A\u201C\u8DF3\u51FA\u5FAA\u73AF\u201D\u6B65\u9AA4\uFF1A\u6267\u884C\u5230\u5B83\u65F6\u7ED3\u675F\u5F53\u524D\u8F6E\u5E76\u8DF3\u51FA\u5FAA\u73AF\u3002\u53EA\u6709\u5FAA\u73AF\u4F53\u5185\u53EF\u4EE5\u4F7F\u7528\uFF1B\u5B83\u4E0D\u4EA7\u751F\u65B0\u8F93\u51FA\uFF0C\u540E\u7EED\u6B65\u9AA4\u4E0D\u4F1A\u6267\u884C\u3002","inspector.loopOutputHint":"\u5FAA\u73AF\u8F93\u51FA\uFF1A\u6700\u7EC8\u5FAA\u73AF\u53D8\u91CF\u4E0E loop_round\uFF081 \u57FA\uFF09\u7EC4\u6210 JSON \u4E3B\u8F93\u51FA\uFF1B\u6B65\u9AA4\u5B57\u6BB5\u542B\u5404\u53D8\u91CF\u3001loop_round\u3001loop_count\u3001completed_reason\u3001output\uFF0C\u4EE5\u53CA\u53EF\u7528\u65F6\u7684 token \u5B57\u6BB5\u3002","inspector.loopItemHint":"\u5B50\u6B65\u9AA4\u53D8\u91CF\uFF1A{{#nodes.LOOPID.<\u53D8\u91CF\u540D>#}} \u53D6\u5FAA\u73AF\u53D8\u91CF\uFF0C{{#nodes.LOOPID.loop_round#}} \u5F53\u524D\u8F6E\u6B21\uFF081 \u57FA\uFF09\u3001{{#nodes.LOOPID.loop_index#}} \u5F53\u524D\u8F6E\uFF080 \u57FA\uFF09\u3002","inspector.humanFormContent":"\u8868\u5355\u8BF4\u660E","inspector.humanFormContentHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.text#}}\u3001{{#vars.<name>#}} \u53CA {{#$output.<\u5B57\u6BB5\u540D>#}} \u5360\u4F4D\u7B26\uFF1B\u63D0\u4EA4\u503C\u4F1A\u66FF\u6362\u8F93\u51FA\u5360\u4F4D\u7B26\u5E76\u4F5C\u4E3A\u8282\u70B9\u4E3B\u8F93\u51FA\u3002","inspector.humanFields":"\u8868\u5355\u5B57\u6BB5","inspector.humanFieldsHint":"\u6240\u6709\u5B57\u6BB5\u5747\u4E3A\u5FC5\u586B\uFF1B\u5B57\u6BB5\u540D\u9700\u4E3A\u6807\u8BC6\u7B26\uFF08\u6700\u957F 30 \u5B57\u7B26\uFF09\u3002\u6587\u4EF6\u5B57\u6BB5\u586B\u5199\u672C\u5730\u8DEF\u5F84\uFF0C\u6587\u4EF6\u5217\u8868\u586B\u5199 JSON \u8DEF\u5F84\u6570\u7EC4\u3002","inspector.humanFieldName":"\u5B57\u6BB5\u540D","inspector.humanFieldType":"\u7C7B\u578B","inspector.humanFieldTypeParagraph":"\u6BB5\u843D","inspector.humanFieldTypeSelect":"\u5355\u9009","inspector.humanFieldTypeFile":"\u6587\u4EF6\u8DEF\u5F84","inspector.humanFieldTypeFileList":"\u6587\u4EF6\u8DEF\u5F84\u5217\u8868","inspector.humanFieldDefaultSource":"\u9ED8\u8BA4\u503C\u6765\u6E90","inspector.humanFieldDefaultConstant":"\u5E38\u91CF","inspector.humanFieldDefaultVariable":"\u53D8\u91CF\u5F15\u7528","inspector.humanFieldDefaultValue":"\u9ED8\u8BA4\u503C","inspector.humanFieldDefaultRef":"\u9ED8\u8BA4\u503C\u5F15\u7528","inspector.humanFieldOptions":"\u9009\u9879\uFF08\u6BCF\u884C\u4E00\u9879\uFF09","inspector.humanAddField":"+ \u6DFB\u52A0\u5B57\u6BB5","inspector.humanRemoveField":"\u5220\u9664\u5B57\u6BB5","inspector.humanActions":"\u52A8\u4F5C\u6309\u94AE","inspector.humanActionsHint":"\u81F3\u5C11\u4E00\u4E2A\u52A8\u4F5C\uFF1B\u52A8\u4F5C ID \u662F\u51FA\u7EBF\u53E5\u67C4\uFF0C\u6807\u9898\u663E\u793A\u5728\u8868\u5355\u6309\u94AE\u548C\u6B65\u9AA4\u4E2D\uFF1B\u6700\u591A 10 \u4E2A\u3002","inspector.humanActionId":"\u52A8\u4F5C ID","inspector.humanActionTitle":"\u6309\u94AE\u6807\u9898","inspector.humanDefaultActionTitle":"\u52A8\u4F5C","inspector.humanActionStyle":"\u6837\u5F0F","inspector.humanActionStyleDefault":"\u9ED8\u8BA4","inspector.humanActionStylePrimary":"\u4E3B\u8981","inspector.humanActionStyleAccent":"\u5F3A\u8C03","inspector.humanActionStyleGhost":"\u6B21\u8981","inspector.humanAddAction":"+ \u6DFB\u52A0\u52A8\u4F5C","inspector.humanRemoveAction":"\u5220\u9664\u52A8\u4F5C","inspector.humanTimeout":"\u7B49\u5F85\u8D85\u65F6\uFF081\u2013720\uFF09","inspector.humanTimeoutUnit":"\u5355\u4F4D","inspector.humanTimeoutUnitHour":"\u5C0F\u65F6","inspector.humanTimeoutUnitDay":"\u5929","inspector.humanTimeoutHint":"\u8D85\u65F6\u540E\u6682\u505C\u5931\u6548\u5E76\u9700\u8981\u91CD\u65B0\u8FD0\u884C\uFF1B\u8D85\u65F6\u4E0D\u4F1A\u81EA\u52A8\u6CBF\u5206\u652F\u7EE7\u7EED\u3002","inspector.humanInputHint":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9\u65F6\u6682\u505C\u5E76\u5C55\u793A\u672C\u5730\u8868\u5355\uFF1B\u63D0\u4EA4\u540E\u6CBF\u6240\u9009\u52A8\u4F5C\u5BF9\u5E94\u7684\u51FA\u7EBF\u7EE7\u7EED\u3002\u6062\u590D\u4F7F\u7528\u6682\u505C\u65F6\u7684\u5DE5\u4F5C\u6D41\u5FEB\u7167\u3002\u6587\u4EF6\u5B57\u6BB5\u53EA\u4FDD\u5B58\u672C\u5730\u8DEF\u5F84\u6587\u672C\uFF0C\u4E0D\u4E0A\u4F20\u6216\u590D\u5236\u6587\u4EF6\u3002","env.title":"\u6A21\u578B\u53D8\u91CF\uFF08\u73AF\u5883\u53D8\u91CF LLM \u7C7B\u578B\uFF09","env.subtitle":"\u591A\u4E2A LLM \u8282\u70B9\u53EF\u5F15\u7528\u540C\u4E00\u4E2A\u53D8\u91CF\uFF1B\u4FEE\u6539\u53D8\u91CF\u540E\u5F15\u7528\u8282\u70B9\u5171\u4EAB\u65B0\u6A21\u578B\u3002\u5F53\u524D\u4EC5\u652F\u6301 LLM \u7C7B\u578B\u3002","env.empty":"\u8FD8\u6CA1\u6709\u6A21\u578B\u53D8\u91CF","env.new":"+ \u65B0\u5EFA\u6A21\u578B\u53D8\u91CF","env.name":"\u53D8\u91CF\u540D","env.namePlaceholder":"\u4F8B\u5982 SHARED_MODEL","env.nameHint":"\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u4EC5\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\uFF1B\u6539\u540D\u4F1A\u81EA\u52A8\u540C\u6B65\u5F15\u7528\u5B83\u7684\u8282\u70B9\u3002","env.model":"\u6A21\u578B\uFF08provider / model\uFF09","env.modelPlaceholder":"\u9009\u62E9 DSH \u6A21\u578B","env.modelMissing":"\u8BF7\u9009\u62E9 provider/model\uFF08\u5F53\u524D\u4E3A\u7A7A\uFF09","env.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","env.maxTokens":"\u6700\u5927\u8F93\u51FA Token\uFF08\u53EF\u9009\uFF09","env.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","env.completionHint":"\u4EFB\u586B\u4E00\u4E2A\u53C2\u6570\u5373\u8986\u76D6\u5F15\u7528\u8282\u70B9\u7684\u6E29\u5EA6/\u6700\u5927 Token/\u63A8\u7406\u5F3A\u5EA6\uFF1B\u5168\u90E8\u7559\u7A7A\u5219\u4F7F\u7528\u5404\u8282\u70B9\u81EA\u5DF1\u7684\u53C2\u6570\u3002","env.description":"\u8BF4\u660E\uFF08\u53EF\u9009\uFF09","env.delete":"\u5220\u9664\u53D8\u91CF","env.deleteHint":"\u5220\u9664\u4F1A\u628A\u5F15\u7528\u8BE5\u53D8\u91CF\u7684 LLM \u8282\u70B9\u5207\u56DE\u8282\u70B9\u6A21\u578B\uFF08\u4E0D\u518D\u5F15\u7528\u53D8\u91CF\uFF09\u3002","env.close":"\u5173\u95ED","inspector.knowledgeBase":"\u77E5\u8BC6\u5E93","inspector.knowledgeNone":"\u672A\u9009\u62E9\u77E5\u8BC6\u5E93","inspector.knowledgeBaseHint":"\u9009\u62E9\u672C\u5730\u77E5\u8BC6\u5E93\uFF1B\u9700\u5148\u5728\u300C\u77E5\u8BC6\u5E93\u300D\u9762\u677F\u521B\u5EFA\u5E76\u6DFB\u52A0\u6587\u6863\u3002","inspector.knowledgeManage":"\u7BA1\u7406\u77E5\u8BC6\u5E93","inspector.knowledgeQuery":"\u67E5\u8BE2\u6A21\u677F","inspector.knowledgeQueryHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.knowledgeTopK":"Top K\uFF081\u201310\uFF09","inspector.knowledgeThreshold":"\u5F97\u5206\u9608\u503C\uFF08\u53EF\u9009\uFF09","inspector.knowledgeHint":"\u6309 [n] \u6807\u9898 (chunk, score) \u4E0E\u6B63\u6587\u683C\u5F0F\u5316\u68C0\u7D22\u7ED3\u679C\u4F5C\u4E3A\u8F93\u51FA\u6587\u672C\uFF1B\u65E0\u547D\u4E2D\u65F6\u8F93\u51FA\u4E3A\u7A7A\u3002\u4E5F\u53EF\u5728\u4E0B\u6E38\u5F15\u7528 sources / count \u5B57\u6BB5\u3002"},jk={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"Save","toolbar.run":"Run","toolbar.stop":"Stop","toolbar.monitor":"Monitor","toolbar.knowledge":"Knowledge","toolbar.modelVars":"Model variables","toolbar.modelVarsTitle":"Workflow environment variables (LLM)","toolbar.reload":"Reload","toolbar.untitled":"New workflow","toolbar.dirty":"Unsaved","toolbar.saved":"Saved","toolbar.default":"Default template","toolbar.apps":"Workflows","toolbar.new":"New","toolbar.duplicate":"Duplicate","toolbar.duplicateConfirm":"There are unsaved changes; the saved version will be duplicated. Continue?","toolbar.delete":"Delete","toolbar.undo":"Undo","toolbar.redo":"Redo","toolbar.deleteConfirm":"Delete the current workflow? This cannot be undone.","toolbar.switchConfirm":"There are unsaved changes. Switch workflows anyway?","toolbar.import":"Import DSL","toolbar.export":"Export DSL","toolbar.importConfirm":"Importing a Dify DSL replaces the current canvas. Unsaved changes will be lost. Continue?","toolbar.imported":"Dify DSL imported (not saved yet)","toolbar.exported":"Dify DSL exported","toolbar.loading":"Loading\u2026","palette.title":"Nodes","palette.start":"Start","palette.llm":"LLM","palette.agent":"Agent","palette.tool":"Tool","palette.iteration":"Iteration","palette.loop":"Loop","palette.loopEnd":"Break loop","palette.humanInput":"Human Input","palette.questionClassifier":"Question Classifier","palette.parameterExtractor":"Parameter Extractor","palette.aggregator":"Variable Aggregator","palette.documentExtractor":"Document Extractor","palette.listOperator":"List Operator","palette.end":"Output","palette.answer":"Answer","palette.startDesc":"Workflow entry and user input","palette.llmDesc":"Call a DSH model","palette.questionClassifierDesc":"Classify input into preset categories with an LLM","palette.parameterExtractorDesc":"Extract structured parameters from input","palette.aggregatorDesc":"Pick the first available variable to merge branches","palette.documentExtractorDesc":"Extract text from local text/PDF/Office documents","palette.listOperatorDesc":"Filter, extract, sort or limit arrays","palette.endDesc":"Return workflow results to the caller","palette.answerDesc":"Terminal answer output (Chatflow style)","palette.hint":"Click or drag a node onto the canvas, then connect handles. Select a node to edit it on the right.","palette.clickHint":"Click to add or drag onto the canvas","inspector.title":"Node properties","inspector.empty":"Select a node to edit its properties. Backspace / Delete removes the selected node or edge.","inspector.titleField":"Node name","inspector.input":"User input","inspector.systemPrompt":"System prompt (optional)","inspector.prompt":"Prompt template","inspector.promptHint":"Use {{input}} for the upstream text.","inspector.promptMessages":"Prompt messages","inspector.promptMessagesHint":"Each message supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; system messages usually come first.","inspector.jinja2":"Jinja2","inspector.jinja2ToggleTitle":"Switch this message between plain text and Jinja2","inspector.jinja2ModeHint":"Jinja2 templates (Nunjucks dialect) use mapped input variables; when enabled this message is rendered as Jinja2.","inspector.jinja2Placeholder":"e.g. {% for item in items %}{{ loop.index }}. {{ item }}{% endfor %}","inspector.jinja2Vars":"Jinja2 input variables","inspector.jinja2VarsHint":"Map workflow values to Jinja2 variables; use {{ name }} in the template. Each value must be a single reference (like {{input}} or {{#nodes.<id>.<field>#}}); JSON arrays/objects are parsed automatically. The template only sees these mapped variables (input/nodes/vars are not implicitly available); renaming a variable rewrites its name in templates.","inspector.jinja2VarName":"Variable name","inspector.jinja2VarValue":"Reference","inspector.jinja2VarNamePlaceholder":"e.g. items","inspector.jinja2VarValuePlaceholder":"e.g. {{input}}","inspector.jinja2AddVar":"+ Add input variable","inspector.jinja2RemoveVar":"Remove","inspector.jinja2NoVars":"No input variables mapped yet; the template can only use constants.","inspector.context":"Context","inspector.contextEnabled":"Enable context variable","inspector.contextVariable":"Context variable","inspector.contextPlaceholder":"e.g. {{#nodes.knowledge_1.result#}}","inspector.contextHint":"Choose one upstream variable as context (such as a knowledge-retrieval result/text). {{#context#}} in normal prompt messages is replaced with its value. Jinja2 messages are not substituted automatically; map it explicitly as an input variable.","inspector.contextInsert":"Insert {{#context#}} into the last plain user message","inspector.contextNotUsed":"Context is enabled, but no plain prompt message contains {{#context#}}; it will not enter the prompt, although citations are still emitted.","inspector.contextPlaceholderDisabled":"The prompt contains {{#context#}}, but context is disabled; it will render as empty text.","inspector.contextMissingVariable":"Context is enabled but no variable is selected; it will render as empty context.","inspector.contextCitationsHint":"When context references a knowledge-retrieval node, its sources become the LLM citations field and are shown in the run result.","inspector.vision":"Vision (image input)","inspector.visionEnabled":"Enable image input (vision)","inspector.visionPaths":"Local image paths (one per line)","inspector.visionPlaceholder":"e.g. C:\\images\\chart.png","inspector.visionHint":"Local images are read at run time and sent as DSH image content; PNG/JPEG/WebP/GIF, up to 8 images. Dify file variables are not migrated; this uses local paths. Text-only models receive DSH text placeholders.","inspector.visionEmpty":"Vision is enabled, but no image paths are configured; this run sends no images.","inspector.visionDetail":"Image detail","inspector.visionDetailHigh":"High","inspector.visionDetailLow":"Low","inspector.visionDetailHint":"Dify-compatible field; DSH currently sizes request images through its attachment service, so this does not change runtime behavior.","inspector.messageRole":"Message role","inspector.roleSystem":"System","inspector.roleUser":"User","inspector.roleAssistant":"Assistant","inspector.addMessage":"+ Add message","inspector.addSystem":"+ System","inspector.addUser":"+ User","inspector.addAssistant":"+ Assistant","inspector.moveMessageUp":"Move up","inspector.moveMessageDown":"Move down","inspector.removeMessage":"Remove","inspector.model":"Model","inspector.modelDefault":"DSH default model","inspector.modelNone":"No model available","inspector.endHint":"The Output node writes configured variables into result.outputs; without variables it passes through the upstream text.","inspector.outputs":"Output variables","inspector.outputsHint":"Configured variables are exposed in result.outputs; names must be unique across the workflow. Leave empty to keep the legacy pass-through behavior.","inspector.outputVariableName":"Variable name","inspector.outputVariableValue":"Source","inspector.outputVariableType":"Type","inspector.outputAddVariable":"+ Add output variable","inspector.outputRemoveVariable":"Remove","inspector.outputMoveUp":"Move up","inspector.outputMoveDown":"Move down","inspector.outputEmpty":"No output variables configured; the upstream text is passed through.","inspector.classifierHint":"Runs the model and follows exactly one selected class branch. Downstream input is class_name; available variables: class_name, class_label, class_id, usage. Connect an outgoing edge for every class; a missing edge fails the run when that class is selected.","inspector.classifierQuery":"Input variable","inspector.classifierQueryHint":"Supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; defaults to {{input}}.","inspector.classifierInstruction":"Classification instruction (optional)","inspector.classifierInstructionHint":"Additional rules for the model; variable references are supported and included with the class list.","inspector.classifierClasses":"Classes","inspector.classifierClassesHint":"Category descriptions are shown to the model and returned as class_name. Branch labels appear in the editor/handles and are returned as class_label. Each class id is an outgoing handle; deleting a class removes its edges.","inspector.classifierClassLabel":"Branch label","inspector.classifierClassLabelPlaceholder":"e.g. Math","inspector.classifierClassName":"Category description","inspector.classifierClassNamePlaceholder":"Describe the inputs that belong here, e.g. math or logic questions","inspector.classifierAddClass":"+ Add class","inspector.classifierRemoveClass":"Remove","inspector.classifierMoveUp":"Move up","inspector.classifierMoveDown":"Move down","inspector.classifierDefaultLabel":"Class","inspector.classifierModelHint":"Leave empty to use the DSH default model; model, temperature, max tokens and reasoning effort can be overridden.","inspector.extractorHint":"Uses a model to extract parameters from the input. Each parameter becomes an output field; downstream input is the JSON of all parameters. Available variables: each parameter name, __is_success, __reason, __usage; __is_success is 1 on success.","inspector.extractorQuery":"Input variable","inspector.extractorQueryHint":"Supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; defaults to {{input}}.","inspector.extractorInstruction":"Instruction (optional)","inspector.extractorInstructionHint":"Additional extraction rules; variable references are supported.","inspector.extractorParameters":"Parameters to extract","inspector.extractorParametersHint":"Names start with a letter or underscore and are at most 30 characters. Descriptions are sent to the model in the schema; Required is used for prompting and result validation.","inspector.extractorAddParameter":"+ Add parameter","inspector.extractorRemoveParameter":"Remove","inspector.extractorMoveUp":"Move up","inspector.extractorMoveDown":"Move down","inspector.extractorParameterName":"Name","inspector.extractorParameterType":"Type","inspector.extractorParameterDescription":"Description","inspector.extractorParameterRequired":"Required","inspector.extractorParameterOptions":"Enum options (comma separated, optional)","inspector.extractorParameterOptionsHint":"String parameters only; used as an enum constraint for the model and result validation, exported as the select type.","inspector.extractorParameterDescriptionPlaceholder":"Describe the parameter, e.g. user name","inspector.extractorParameterDefaultDescription":"Describe the parameter to extract","inspector.extractorEmpty":"No parameters configured; add at least one before saving or running.","inspector.extractorModelHint":"Leave empty to use the DSH default model; model, temperature, max tokens and reasoning effort can be overridden.","inspector.aggregatorHint":"Selects the first executed variable in list order; references to unexecuted branches are skipped. Without grouping the output is output; with grouping enabled the outputs are <group>.output and the primary output is the first matched group. If no candidate is available, the node succeeds with an empty output and no output field.","inspector.aggregatorOutputType":"Output type (hint)","inspector.aggregatorOutputTypeHint":"Used for DSL and editor hints; the selected value is preserved at run time.","inspector.aggregatorVariables":"Variables (in priority order)","inspector.aggregatorVariablesHint":"Each entry must be a single reference; the first resolvable reference is selected. Available variables are listed below.","inspector.aggregatorVariablePlaceholder":"e.g. {{#nodes.tpl_a.text#}}","inspector.aggregatorAddVariable":"+ Add variable","inspector.aggregatorRemoveVariable":"Remove","inspector.aggregatorMoveUp":"Move up","inspector.aggregatorMoveDown":"Move down","inspector.aggregatorEmpty":"No variables configured; add at least one before saving or running.","inspector.aggregatorGroupEnabled":"Enable grouping","inspector.aggregatorGroupEnabledHint":"When enabled, multiple groups can be aggregated; each group picks its first available input. Downstream references use {{#nodes.<id>.<group>.output#}}.","inspector.aggregatorGroups":"Groups","inspector.aggregatorAddGroup":"+ Add group","inspector.aggregatorGroupName":"Group name","inspector.aggregatorGroupRemove":"Remove group","inspector.aggregatorGroupHint":"Group names start with a letter or underscore, are unique and at most 30 characters; renaming a group does not update downstream references.","inspector.documentHint":"Reads local files and extracts text. The input may resolve to one path or a JSON array of paths. PDF/DOCX/XLSX/PPTX use the DSH-bundled Python helper; text-like formats are handled in Node. Each file is capped at 20 MB; an empty input succeeds with empty text.","inspector.documentSource":"Input (local path or JSON array)","inspector.documentSourceHint":'Supports templates such as {{input}} or {{#nodes.start.input#}}. The value may be one local path or a JSON string array (for example ["C:/docs/a.pdf","C:/docs/b.docx"]). Relative paths resolve from the Host process working directory.',"inspector.documentFormatsHint":"Supports txt/md/html/xml/log/ini/toml/code text, json, yaml/yml and csv/tsv; plus pdf (pypdf), docx (python-docx), xlsx (openpyxl) and pptx (python-pptx). doc/xls/ppt, images and audio/video are not supported.","inspector.listHint":"The input must resolve to JSON array text. Operations run in the order filter \u2192 extract Nth \u2192 sort \u2192 take first N; an empty array skips all operations. The item type controls strict validation and which operators are available.","inspector.listSource":"Input (JSON array)","inspector.listSourceHint":"Supports templates such as {{input}} or {{#nodes.<id>.result#}}; the resolved value must be JSON array text.","inspector.listItemType":"Item type","inspector.listItemTypeHint":"Elements are strictly validated against this type at run time; mismatches return LIST_SOURCE_TYPE_MISMATCH.","inspector.listFilter":"Filter conditions","inspector.listFilterEnabled":"Enable filter","inspector.listFilterAdd":"+ Add condition","inspector.listFilterRemove":"Remove","inspector.listFilterKey":"File field","inspector.listFilterOperator":"Operator","inspector.listFilterValue":"Value","inspector.listFilterEmpty":"With filtering enabled and no conditions, the result is empty (same as the reference implementation).","inspector.listConditionValuePlaceholder":"Value (variables supported)","inspector.listFileListPlaceholder":'List value, e.g. ["image"] or image,document',"inspector.listExtract":"Extract item","inspector.listExtractEnabled":"Enable extract Nth","inspector.listExtractSerial":"Index (1-based, variables supported)","inspector.listExtractHint":"Runs after filtering and before sorting/limiting; out-of-range or invalid indexes return LIST_INVALID_INDEX.","inspector.listOrder":"Sort","inspector.listOrderEnabled":"Enable sort","inspector.listOrderDirection":"Direction","inspector.listOrderAsc":"Ascending","inspector.listOrderDesc":"Descending","inspector.listOrderKey":"File field","inspector.listOrderHint":"Strings sort by Unicode code point; numbers and booleans by value; file arrays by the selected field.","inspector.listLimit":"Take first N","inspector.listLimitEnabled":"Enable top N","inspector.listLimitSize":"Count","inspector.listLimitHint":"0 returns an empty array; a negative value disables the limit.","inspector.listOutputHint":"Outputs: result (JSON array text, same as primary output), first_record, last_record, count. For an empty array first_record/last_record are empty strings.","inspector.answer":"Answer","inspector.answerHint":"Supports variables (for example {{input}}, {{#nodes.<id>.text#}}); Answer is a terminal node with no outgoing edge. Multiple answer branches are allowed.","inspector.delete":"Delete node","inspector.runTo":"Run to this node","inspector.runToHint":"Execute from Start along the active path up to this node; later nodes are skipped and no run-history entry is written.","inspector.runSingle":"Run node only","inspector.runSingleHint":"Execute only this node (no upstream/downstream); provide input manually and no run-history entry is written.","run.title":"Run result","run.hint":"Click Run to execute the workflow.","run.empty":"(empty model response)","run.clear":"Clear","run.history":"History","run.historyTitle":"Run history","run.historyView":"History","run.historySuccess":"success","run.historyFailed":"failed","run.historyEmpty":"No runs recorded yet","run.historyStream":"stream","run.clearHistory":"Clear history","run.clearHistoryConfirm":"Clear all run history for this workflow? This cannot be undone.","run.backToResult":"Back to result","run.previewOutput":"Stopped at node","run.previewHint":"Executed only up to this node (later nodes skipped; no run-history entry)","run.singleOutput":"Node only","run.singleHint":"Executed only this node (no upstream/downstream; no run-history entry)","single.title":"Run node only","single.desc":"Only the selected node runs; upstream and downstream nodes are skipped.","single.input":"Input (passed as this node's input)","single.note":"Upstream outputs and variables are empty; templates referencing them may fail.","single.run":"Run","single.cancel":"Cancel","run.stop":"Stop run","run.cancelled":"Run cancelled","run.awaitingHuman":"Waiting for human input","run.humanTitle":"Pending human input","run.humanHint":"Fill in the form and choose an action to continue; resume uses the workflow snapshot captured at pause time.","run.humanExpires":"Valid until","run.humanCancel":"Abandon waiting","run.humanCancelled":"Waiting abandoned; this run was not recorded in history","run.humanNoActions":"This node has no action buttons; the form cannot be submitted.","run.humanNoFields":"This form has no fields; choose an action.","run.humanSelectPlaceholder":"Choose\u2026","run.humanFilePlaceholder":"Local file path, e.g. C:\\docs\\a.pdf","run.humanFileListPlaceholder":'JSON array, e.g. ["C:\\\\docs\\\\a.pdf"]',"run.humanFieldInvalid":"Check the form values before submitting","run.humanPending":"Pending human input","run.nodeWaiting":"Waiting for input","run.humanSnapshot":"Paused snapshot","monitor.title":"Run monitoring","monitor.subtitle":"Based on retained run history","monitor.retention":"Most recent 20 runs per workflow","monitor.refresh":"Refresh","monitor.close":"Close","monitor.loading":"Loading monitoring data\u2026","monitor.error":"Failed to load monitoring data","monitor.empty":"No run data yet","monitor.totalRuns":"Total runs","monitor.successRate":"Success rate","monitor.avgDuration":"Avg duration","monitor.totalTokens":"Total tokens","monitor.success":"success","monitor.failed":"failed","monitor.cancelled":"cancelled","monitor.appsWithRuns":"workflows with runs","monitor.totalDuration":"total time","monitor.inputTokens":"in","monitor.outputTokens":"out","monitor.byWorkflow":"By workflow","monitor.recentRuns":"Recent runs","monitor.appColumn":"Workflow","monitor.runs":"Runs","monitor.rate":"Success","monitor.avg":"Avg","monitor.tokens":"Tokens","monitor.lastRun":"Last run","kb.title":"Knowledge base","kb.subtitle":"Local documents \xB7 chunking \xB7 BM25 lexical retrieval (v1)","kb.refresh":"Refresh","kb.close":"Close","kb.name":"Name","kb.description":"Description (optional)","kb.create":"Create knowledge base","kb.empty":"No knowledge bases yet. Create one first.","kb.selectHint":"Select a knowledge base on the left to manage documents and test retrieval.","kb.documents":"Documents","kb.addDoc":"Add document","kb.docTitle":"Document title (optional)","kb.docText":"Document text (plain text)","kb.docTitlePlaceholder":"e.g. Product notes","kb.docTextPlaceholder":"Paste plain text to ingest\u2026","kb.docAdd":"Add document","kb.docDelete":"Delete","kb.docDeleteConfirm":"Delete this document?","kb.kbDelete":"Delete knowledge base","kb.kbDeleteConfirm":"Delete this knowledge base and all its documents? This cannot be undone.","kb.chunks":"chunks","kb.noDocs":"No documents yet","kb.testTitle":"Retrieval test","kb.query":"Query","kb.queryPlaceholder":"Enter a question or keywords\u2026","kb.topK":"Top K","kb.search":"Search","kb.searching":"Searching\u2026","kb.noHits":"No hits","kb.score":"score","kb.totalChunks":"total chunks","kb.loading":"Loading\u2026","kb.nameRequired":"Enter a knowledge base name.","kb.textRequired":"Enter document text.","kb.queryRequired":"Enter a query.","kb.pickFile":"Read text file","kb.pickFileHint":"Supports .txt / .md / .json / .csv / .log (up to 300,000 chars)","kb.fileEmpty":"The file is empty.","kb.fileTooLarge":"The file exceeds the 300,000 character limit.","kb.fileReadFailed":"Failed to read the file.","run.step":"Node","run.output":"Final output","run.live":"Streaming","run.liveWaiting":"Waiting for model output\u2026","run.reasoning":"Reasoning","run.citations":"Citations","run.classBranch":"Class","run.extractFailed":"Extraction validation failed","run.outputs":"Output variables","run.nodeRunning":"running\u2026","run.nodeDone":"done","run.nodeError":"error","run.retrying":"retrying","run.retries":"retries","run.fallbackDefault":"default value","run.fallbackFailBranch":"fail branch","run.defaultInput":"Enter the text to process","run.confirmReload":"There are unsaved changes. Reload anyway?","status.loading":"Loading workflow\u2026","status.saved":"Saved","status.running":"Running\u2026","status.resumingHuman":"Resuming human input\u2026","status.runningTo":"Running to","status.runningSingle":"Running node only","status.done":"Run finished","status.ranTo":"Stopped at","status.ranSingle":"Ran node only","status.dirty":"Unsaved changes","palette.section.basic":"Basic","palette.section.model":"Model","palette.section.logic":"Logic & data","palette.template":"Template","palette.templateDesc":"Compose text and variables","palette.ifElse":"If / else","palette.ifElseDesc":"Route to true / false branches","palette.assigner":"Variable assigner","palette.assignerDesc":"Write workflow variables for downstream nodes","inspector.nodeId":"Node ID","inspector.template":"Template","inspector.templateHint":"Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}}.","inspector.varHint":"Variables: {{input}} is the upstream text; {{#nodes.<id>.text#}} reads a node output; {{#vars.<name>#}} reads a variable.","inspector.ifElseHint":"When the condition passes, the true outlet is used; otherwise the false outlet.","inspector.logic":"Combine conditions","inspector.logicAnd":"All must match (AND)","inspector.logicOr":"Any may match (OR)","inspector.condition":"Condition","inspector.conditionLeft":"Left value","inspector.conditionOperator":"Operator","inspector.conditionRight":"Right value","inspector.addCondition":"+ Add condition","inspector.remove":"Remove","inspector.assignments":"Variable assignments","inspector.assignmentName":"Variable name","inspector.assignmentValue":"Value","inspector.addAssignment":"+ Add variable","inspector.assignerHint":"Assignments run in order; downstream nodes read them with {{#vars.<name>#}}.","operator.equals":"equals","operator.notEquals":"does not equal","operator.contains":"contains","operator.notContains":"does not contain","operator.startsWith":"starts with","operator.endsWith":"ends with","operator.isEmpty":"is empty","operator.isNotEmpty":"is not empty","operator.gt":"greater than (number)","operator.lt":"less than (number)","operator.gte":"greater than or equal","operator.lte":"less than or equal","run.variables":"Variables","run.branchTrue":"true branch","run.branchFalse":"false branch","run.iterationItem":"Iteration","run.loopItem":"Loop","palette.section.code":"Code & network","palette.code":"Code","palette.codeDesc":"Run a Python / JavaScript snippet","palette.http":"HTTP","palette.httpDesc":"Make a guarded HTTP request","palette.agentDesc":"Run a real DSH agent with a tool loop","palette.toolDesc":"Complete a tool task through a DSH agent tool loop","palette.iterationDesc":"Run ordered steps for each array item","palette.loopDesc":"Repeat ordered steps up to a limit with loop variables and break conditions","palette.humanInputDesc":"Pause the workflow and wait for a form submission and action choice","palette.section.knowledge":"Knowledge","palette.knowledge":"Knowledge retrieval","palette.knowledgeDesc":"Retrieve relevant chunks from a local knowledge base","inspector.language":"Language","inspector.code":"Code","inspector.codeHint":"Define main(inputs) returning a JSON-serializable value; inputs contains input, vars and nodes.","inspector.method":"Method","inspector.url":"URL","inspector.headers":"Request headers","inspector.headerName":"Header name","inspector.headerValue":"Value","inspector.addHeader":"+ Add header","inspector.body":"Request body","inspector.timeout":"Timeout (ms)","inspector.httpHint":"Variables work in URL, headers and body; redirects are not followed; private and loopback addresses are blocked.","inspector.modelDefaultOption":"DSH default model (follow settings)","inspector.modelOverrideHint":"Leave empty to use the current DSH default. You can override provider/model per node and set temperature and reasoning effort.","inspector.modelVariableMode":"Use a workflow model variable (shared)","inspector.modelVariable":"Model variable","inspector.modelVariableMissingOption":"missing variable","inspector.modelVariableMissingHint":"The referenced model variable does not exist; create it in the Model variables panel or choose another one.","inspector.modelVariableBound":"Effective model:","inspector.modelVariableParamsOverride":"parameters from variable","inspector.modelVariableParamsOverrideHint":"This model variable sets completion parameters; node temperature, max tokens and reasoning effort are ignored.","inspector.modelVariableHint":"Model variables are shared by LLM nodes; changing one updates every node that references it. If the variable has no completion parameters, node temperature, max tokens and reasoning effort remain the fallback.","inspector.manageModelVariables":"Manage model variables","inspector.temperature":"Temperature (optional, 0\u20132)","inspector.reasoningEffort":"Reasoning effort (optional)","inspector.maxTokens":"Max output tokens (optional)","inspector.separateReasoning":"Separate <think> reasoning tags","inspector.separateReasoningHint":"When enabled, <think>\u2026</think> content moves from text into reasoning_content; native DSH reasoning is always streamed separately.","inspector.llmParamsHint":"The DSH LLM service currently accepts temperature, max_tokens and reasoning_effort; top_p, frequency penalty, presence penalty and stop are not available yet.","inspector.structuredOutput":"Enable structured output","inspector.structuredOutputHint":"DSH has no native response_format: when enabled, the JSON Schema is added to the prompt and the model output is parsed and validated. A non-conforming answer fails the node.","inspector.schemaFields":"Fields","inspector.schemaJson":"JSON Schema","inspector.schemaAi":"AI generate","inspector.schemaAiHint":"Describe the fields, types and required fields in natural language. The current LLM node model (or the DSH default) generates a JSON Schema; the result replaces the current Schema.","inspector.schemaAiPlaceholder":"e.g. Extract the review sentiment (positive/negative/neutral), a confidence score 0\u20131, and a short summary.","inspector.schemaAiDescription":"Schema description","inspector.schemaAiGenerate":"Generate JSON Schema","inspector.schemaAiGenerating":"Generating\u2026","inspector.schemaAiDescriptionRequired":"Describe the fields you want first.","inspector.schemaAiResultHint":"After generation the editor switches to the JSON Schema tab; you can keep editing there or switch back to Fields for top-level changes.","inspector.schemaAddField":"+ Add field","inspector.schemaRemoveField":"Remove","inspector.schemaFieldName":"Field name","inspector.schemaFieldType":"Type","inspector.schemaFieldDescription":"Description (optional)","inspector.schemaFieldRequired":"Required","inspector.schemaFieldEnumValues":"Enum values (comma-separated)","inspector.schemaEmpty":"Schema is empty","inspector.schemaInvalidPrefix":"Invalid schema: ","inspector.schemaMustObject":"Schema must be a JSON object","inspector.schemaFieldsUnsupported":"This schema cannot be shown in the field editor (root must be object with object properties); edit it in JSON Schema.","inspector.structuredOutputResultHint":"On success the validated JSON is output as text and structured_output; top-level fields are available as {{#nodes.<id>.structured_output.<field>#}}.","inspector.errorHandling":"Error handling","inspector.errorHandlingHint":'After retries are exhausted, continue with the configured strategy; a fail branch needs an edge from the "error" outlet below the node.',"inspector.retryOnFailure":"Retry on failure","inspector.retryMax":"Max retries (1\u201310)","inspector.retryInterval":"Retry interval (ms, 100\u20135000)","inspector.retryBackoff":"Exponential backoff","inspector.retryBackoffHint":"When enabled, the wait grows by the backoff multiplier and is capped by the max interval; otherwise a fixed interval is used.","inspector.retryMultiplier":"Backoff multiplier (1\u201310)","inspector.retryMaxInterval":"Max backoff interval (ms)","inspector.retryHint":"Only transient failures such as networks, model services, timeouts and 5xx responses are retried; cancellations and deterministic configuration errors are not.","inspector.errorStrategy":"Fallback strategy","inspector.errorStrategyNone":"Stop the run (default)","inspector.errorStrategyDefault":"Continue with default values","inspector.errorStrategyFailBranch":"Take the fail branch","inspector.defaultValues":"Default outputs on failure","inspector.defaultValuesHint":'Only used with "Continue with default values"; text becomes the next node input, other fields are referenced as {{#nodes.<id>.<field>#}}.',"inspector.defaultValueAdd":"+ Add default output","inspector.defaultValueRemove":"Remove","inspector.defaultValueKey":"Output field","inspector.defaultValueType":"Type","inspector.defaultValueValue":"Default value","inspector.defaultValueKeyPlaceholder":"Field name","inspector.failBranchHint":'Connect the "error" outlet below the node to an error handler. On failure the node exposes error_message and error_type, then continues along the fail branch.',"inspector.defaultValueErrorsHint":"On failure error_message and error_type are always added; default value types are preserved in Dify DSL.","inspector.vars":"Available variables","inspector.varInput":"upstream output","inspector.varPrefix":"variable","inspector.copied":"Copied: ","inspector.copyFailed":"Copy failed (clipboard unavailable)","inspector.copyVar":"Click to copy reference","inspector.agentTask":"Task / prompt","inspector.agentTaskHint":"Supports variables; sent as the user message to the DSH agent.","inspector.agentPreset":"Agent preset (optional)","inspector.agentPresetHint":"Empty uses the deployment default (standard); for example standard / minimal / ptc / cordis, as installed here.","inspector.agentCwd":"Working directory (optional)","inspector.agentCwdHint":"Empty uses the DSH default working directory; the agent runs tools there.","inspector.agentTimeout":"Timeout (ms)","inspector.agentMaxSteps":"Max steps (optional, soft cap)","inspector.agentModelNote":"Agent nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.","inspector.agentHint":"Creates a real DSH agent session with a tool loop. Tool calls that need approval stay paused until approved in that session or the timeout expires.","inspector.toolBridgeHint":"DSH exposes no plugin API that executes a tool by name. The Tool node completes a task through a DSH agent tool loop: calls still pass through permissions, approval and the sandbox. Dify tool marketplaces, provider/tool_name selections and parameter schemas cannot be migrated.","inspector.toolHints":"Tool hints (optional)","inspector.toolHintsHint":"Tool names the agent should try first (comma or newline separated). This is task guidance only, not an enforced limit; the selected preset decides which tools are available.","inspector.toolCatalog":"Tools visible to the host scope (read-only)","inspector.toolCatalogHint":"Lists entries returned by ctx.tools.getAll() in the plugin scope; preset-injected built-in tools may be absent. Actual availability follows the selected preset. Clicking adds a hint only; it grants nothing and does not restrict the agent.","inspector.toolCatalogEmpty":"No host tool catalog was read; the agent can still use the tools provided by its preset.","inspector.toolModelNote":"Tool nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.","inspector.toolHint":"Creates a real DSH agent session and lets the agent decide whether and how to call tools. Tool calls that need approval stay paused until approved in that session or the timeout expires. Dify provider/tool parameter bindings have no DSH equivalent.","inspector.toolOutputHint":"Outputs: text (primary), sessionId, provider, model, steps, toolCalls, turnEndReason, plus inputTokens/outputTokens/totalTokens when available.","inspector.iterationInput":"Iteration input (JSON array)","inspector.iterationInputHint":"Template supporting variables (default {{input}}). It must resolve to a JSON array; empty input means an empty array, up to 1000 items.","inspector.iterationParallel":"Run in parallel","inspector.iterationParallelHint":"Executes multiple items concurrently up to the limit; outputs stay in input order.","inspector.iterationParallelNums":"Maximum parallelism (1\u2013100)","inspector.iterationErrorMode":"Item failure handling","inspector.iterationErrorModeHint":"Applies only to a single item failure; cancellation always stops the run. Continue modes store null for the failed item; remove mode omits its output.","inspector.iterationErrorTerminated":"Stop the iteration (terminated)","inspector.iterationErrorContinue":"Continue with null for the failed item (continue-on-error)","inspector.iterationErrorRemove":"Continue and omit the failed output (remove-abnormal-output)","inspector.iterationFlatten":"Flatten array outputs","inspector.iterationFlattenHint":"When every item output is a JSON array, flatten all elements into one array; otherwise keep per-item strings or null.","inspector.iterationBody":"Body (ordered steps)","inspector.iterationBodyHint":"Steps run in order and each step output becomes the next input. Only linear regular nodes are supported; branches, question classifiers, nested iterations and explicit body edges are not supported yet.","inspector.iterationAddStep":"Add step\u2026","inspector.iterationNoBody":"No body steps yet; add at least one step.","inspector.iterationEditStep":"Edit","inspector.iterationMoveUp":"Up","inspector.iterationMoveDown":"Down","inspector.iterationRemoveStep":"Remove","inspector.iterationOutput":"Output","inspector.iterationOutputHint":"Each round reads the selected field from the selected child; the iteration output is a JSON array and step fields include output, iteration_length, failed and succeeded, plus inputTokens/outputTokens/totalTokens when model usage is present.","inspector.iterationOutputNode":"Output node","inspector.iterationOutputField":"Output field","inspector.iterationOutputFieldHint":"Defaults to text; other child field names (such as structured_output) are allowed.","inspector.iterationItemHint":"Child variables: {{#nodes.<iteration-id>.item#}} current item and {{#nodes.<iteration-id>.index#}} 0-based index; the first step also receives the item as {{input}}.","inspector.iterationBack":"Back to iteration","inspector.iterationChildHint":"Editing an iteration child step; it is saved with its iteration node and can reference the current item/index.","inspector.loopBack":"Back to loop","inspector.loopChildHint":"Editing a loop child step; it is saved with its loop node and can reference the current loop variables and loop_round.","inspector.loopCount":"Maximum loop count (1\u2013100)","inspector.loopCountHint":"Maximum rounds to run. Reaching the limit ends with loop_completed; a break condition or a Break loop step can stop it earlier.","inspector.loopVariables":"Loop variables","inspector.loopVariablesHint":"Names must be unique identifiers (letters, digits, underscore). Constants are validated by type (number/boolean/object/array use JSON text); variable mode requires a single reference such as {{input}} or {{#nodes.<id>.<field>#}}.","inspector.loopVariableName":"Name","inspector.loopVariableType":"Type","inspector.loopVariableMode":"Mode","inspector.loopVariableValue":"Initial value","inspector.loopVariableValueConstant":"Constant","inspector.loopVariableValueVariable":"Variable reference","inspector.loopVariableValueHint":"Constant: number/boolean or JSON; variable reference: e.g. {{input}} or {{#nodes.start_1.text#}}","inspector.loopVariableAdd":"+ Add loop variable","inspector.loopVariableRemove":"Remove variable","inspector.loopVariableUpdateHint":"Inside the loop, a variable-assigner that targets the same variable name updates the loop variable; later steps in the same round see it immediately and the next round continues with it.","inspector.loopBreak":"Loop termination conditions","inspector.loopBreakHint":"Checked after each round; matching the logic stops the loop. Loop variables, child outputs and outer references are available. No pre-round check is performed.","inspector.loopBreakAdd":"+ Add termination condition","inspector.loopBody":"Loop body (ordered steps)","inspector.loopBodyHint":"Steps run in order each round. A Break loop step exits the loop when reached; later steps are skipped. Only linear regular nodes (including loop-end) are supported; branches, nested containers and explicit body edges are not.","inspector.loopNoBody":"No body steps yet; add at least one step.","inspector.loopEndHint":"A Break loop step ends the current round and exits the loop when reached. It is only valid inside a loop and produces no new output; later steps do not run.","inspector.loopOutputHint":"The loop output is a JSON object of final loop variables plus loop_round (1-based). Step fields include each variable, loop_round, loop_count, completed_reason and output, plus token fields when available.","inspector.loopItemHint":"Child variables: {{#nodes.LOOPID.<name>#}} reads a loop variable; {{#nodes.LOOPID.loop_round#}} is the current 1-based round and {{#nodes.LOOPID.loop_index#}} the 0-based round.","inspector.humanFormContent":"Form content","inspector.humanFormContentHint":"Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}} and {{#$output.<field>#}} slots; submitted values replace the output slots and become the primary node output.","inspector.humanFields":"Form fields","inspector.humanFieldsHint":"Every field is required. Names must be identifiers (max 30 chars). File fields take a local path; file-list fields take a JSON array of paths.","inspector.humanFieldName":"Name","inspector.humanFieldType":"Type","inspector.humanFieldTypeParagraph":"Paragraph","inspector.humanFieldTypeSelect":"Select","inspector.humanFieldTypeFile":"File path","inspector.humanFieldTypeFileList":"File path list","inspector.humanFieldDefaultSource":"Default source","inspector.humanFieldDefaultConstant":"Constant","inspector.humanFieldDefaultVariable":"Variable reference","inspector.humanFieldDefaultValue":"Default value","inspector.humanFieldDefaultRef":"Default reference","inspector.humanFieldOptions":"Options (one per line)","inspector.humanAddField":"+ Add field","inspector.humanRemoveField":"Remove field","inspector.humanActions":"Action buttons","inspector.humanActionsHint":"At least one action. The action id is the outgoing edge handle; the title appears on the button and step. Up to 10 actions.","inspector.humanActionId":"Action id","inspector.humanActionTitle":"Button title","inspector.humanDefaultActionTitle":"Action","inspector.humanActionStyle":"Style","inspector.humanActionStyleDefault":"Default","inspector.humanActionStylePrimary":"Primary","inspector.humanActionStyleAccent":"Accent","inspector.humanActionStyleGhost":"Ghost","inspector.humanAddAction":"+ Add action","inspector.humanRemoveAction":"Remove action","inspector.humanTimeout":"Wait timeout (1\u2013720)","inspector.humanTimeoutUnit":"Unit","inspector.humanTimeoutUnitHour":"Hours","inspector.humanTimeoutUnitDay":"Days","inspector.humanTimeoutHint":"After expiry the pause becomes invalid and the workflow must run again; expiry does not automatically continue along a branch.","inspector.humanInputHint":"The run pauses here and shows a local form; after submission it continues along the selected action edge. Resume uses the workflow snapshot taken when the node paused. File fields store local path text only; files are not uploaded or copied.","env.title":"Model variables (LLM environment variables)","env.subtitle":"Several LLM nodes can reference the same variable; editing it updates all referencing nodes. Only the LLM type is supported for now.","env.empty":"No model variables yet","env.new":"+ New model variable","env.name":"Variable name","env.namePlaceholder":"e.g. SHARED_MODEL","env.nameHint":"Start with a letter or underscore; use letters, digits and underscores only. Renaming updates referencing nodes automatically.","env.model":"Model (provider / model)","env.modelPlaceholder":"Choose a DSH model","env.modelMissing":"Choose a provider/model (currently empty)","env.temperature":"Temperature (optional, 0\u20132)","env.maxTokens":"Max output tokens (optional)","env.reasoningEffort":"Reasoning effort (optional)","env.completionHint":"Setting any parameter overrides the referencing nodes\u2019 temperature/max tokens/reasoning effort; leave all empty to use each node\u2019s own parameters.","env.description":"Description (optional)","env.delete":"Delete variable","env.deleteHint":"Deleting switches referencing LLM nodes back to node-level model selection.","env.close":"Close","inspector.knowledgeBase":"Knowledge base","inspector.knowledgeNone":"No knowledge base selected","inspector.knowledgeBaseHint":"Select a local knowledge base; create one and add documents in the Knowledge panel first.","inspector.knowledgeManage":"Manage knowledge bases","inspector.knowledgeQuery":"Query template","inspector.knowledgeQueryHint":"Supports variables; defaults to {{input}}.","inspector.knowledgeTopK":"Top K (1\u201310)","inspector.knowledgeThreshold":"Score threshold (optional)","inspector.knowledgeHint":'Formats retrieved chunks as "[n] title (chunk, score)" plus text for the output; empty when nothing matches. Downstream nodes can also reference the sources and count fields.'},Wm={llm:"palette.llm","template-transform":"palette.template","variable-assigner":"palette.assigner",code:"palette.code",http:"palette.http",agent:"palette.agent",tool:"palette.tool","parameter-extractor":"palette.parameterExtractor","variable-aggregator":"palette.aggregator","document-extractor":"palette.documentExtractor","list-operator":"palette.listOperator","knowledge-retrieval":"palette.knowledge"},Uk={terminated:"inspector.iterationErrorTerminated","continue-on-error":"inspector.iterationErrorContinue","remove-abnormal-output":"inspector.iterationErrorRemove"},Kk={...Wm,"loop-end":"palette.loopEnd"},We=class extends Error{constructor(t,o){super(t);Ia(this,"code");this.name="StudioApiError",this.code=o}};function Jm(e){let n=`/workflow-canvas/${e}`;if(typeof document>"u")return n;try{let t=new URL(document.baseURI);return t.protocol!=="http:"&&t.protocol!=="https:"?n:(t.pathname.endsWith("/")||(t.pathname+="/"),t.search="",t.hash="",new URL(`workflow-canvas/${e}`,t).pathname)}catch{return n}}async function Fe(e,n={},t=12e4){let o=new AbortController,r=setTimeout(()=>o.abort(),t);try{let i;try{i=await fetch(Jm(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:n}),signal:o.signal,credentials:"same-origin"})}catch(u){throw o.signal.aborted?new We("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new We(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${u instanceof Error?u.message:String(u)}`,"CONNECTION")}let a;try{a=await i.json()}catch{throw new We(`HTTP ${i.status}`,"PARSE")}let l=a!==null&&typeof a=="object"?a:{};if(!i.ok||l.ok===!1){let u=l.error!==null&&typeof l.error=="object"?l.error:{},d=typeof u.message=="string"?u.message:`HTTP ${i.status}`,f=typeof u.code=="string"?u.code:void 0;throw new We(d,f)}if(!("value"in l))throw new We("\u54CD\u5E94\u7F3A\u5C11 value","PARSE");return l.value}finally{clearTimeout(r)}}async function qk(e,n,t,o=6e5,r){let i=new AbortController,a=setTimeout(()=>i.abort(),o),l=()=>i.abort();r&&(r.aborted?i.abort():r.addEventListener("abort",l,{once:!0}));try{let u;try{u=await fetch(Jm(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:n}),signal:i.signal,credentials:"same-origin"})}catch(b){throw r?.aborted?new We("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new We("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new We(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${b instanceof Error?b.message:String(b)}`,"CONNECTION")}if(!u.ok){let b=`HTTP ${u.status}`,g;try{let w=await u.json();typeof w.error?.message=="string"&&(b=w.error.message),typeof w.error?.code=="string"&&(g=w.error.code)}catch{}throw new We(b,g)}if(!(u.headers.get("content-type")??"").includes("ndjson")){let b="\u8FD0\u884C\u63A5\u53E3\u672A\u8FD4\u56DE\u4E8B\u4EF6\u6D41",g;try{let w=await u.json();typeof w.error?.message=="string"&&(b=w.error.message),typeof w.error?.code=="string"&&(g=w.error.code)}catch{}throw new We(b,g??"PARSE")}if(!u.body)throw new We("\u54CD\u5E94\u6CA1\u6709\u53EF\u8BFB\u6D41","PARSE");let f=u.body.getReader(),m=new TextDecoder,p="",h=b=>{let g=b.trim();if(g==="")return;let w;try{w=JSON.parse(g)}catch{throw new We("\u4E8B\u4EF6\u6D41\u5305\u542B\u975E\u6CD5 JSON","PARSE")}if(w!==null&&typeof w=="object"&&w.type==="run-error"){let y=w.error;throw new We(typeof y?.message=="string"?y.message:"\u8FD0\u884C\u5931\u8D25",typeof y?.code=="string"?y.code:"RUN_ERROR")}t(w)};for(;;){let{value:b,done:g}=await f.read();if(g)break;p+=m.decode(b,{stream:!0});let w=p.indexOf(`
`);for(;w>=0;){let y=p.slice(0,w);p=p.slice(w+1),h(y),w=p.indexOf(`
`)}}p+=m.decode(),p.trim()!==""&&h(p)}catch(u){throw r?.aborted?new We("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new We("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):u}finally{clearTimeout(a),r?.removeEventListener("abort",l)}}function aa(e){try{let n=new Date(e);return Number.isNaN(n.getTime())?e:n.toDateString()===new Date().toDateString()?n.toLocaleTimeString():n.toLocaleString()}catch{return e}}function la(e){return!Number.isFinite(e)||e<0?"\u2014":e<1e3?`${Math.round(e)} ms`:`${(e/1e3).toFixed(e<1e4?2:1)} s`}function Km(e){return e===null||!Number.isFinite(e)?"\u2014":`${(e*100).toFixed(1)}%`}function ca(e){return new Intl.NumberFormat().format(Number.isFinite(e)?e:0)}function qm(e){let t=(e.status==="success"?e.result?.output||e.input||"":e.error?.message??"").replace(/\s+/g," ").trim();return t.length>140?`${t.slice(0,140)}\u2026`:t}var Yk={start:"var(--dsw-alias-state-success-primary, #3aa675)",end:"var(--dsw-alias-state-idle-primary, #8b93a7)",answer:"var(--dsw-alias-state-success-primary, #3aa675)",llm:"var(--dsw-alias-button-info-fill, #4d7cff)","template-transform":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","if-else":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-assigner":"var(--dsw-alias-state-success-primary, #3aa675)",code:"var(--dsw-alias-button-info-fill, #4d7cff)",http:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)",agent:"var(--dsw-alias-button-info-fill, #4d7cff)",tool:"var(--dsw-alias-state-warn-primary, #d99a2b)",iteration:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)",loop:"var(--dsw-alias-state-warn-primary, #d99a2b)","loop-end":"var(--dsw-alias-state-error-primary, #e5604d)","human-input":"var(--dsw-alias-state-warn-primary, #d99a2b)","question-classifier":"var(--dsw-alias-state-success-primary, #3aa675)","parameter-extractor":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-aggregator":"var(--dsw-alias-state-success-primary, #3aa675)","document-extractor":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","list-operator":"var(--dsw-alias-button-info-fill, #4d7cff)","knowledge-retrieval":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)"},Fc={start:"START",end:"OUT",answer:"ANSWER",llm:"LLM","template-transform":"TPL","if-else":"IF","variable-assigner":"VAR",code:"CODE",http:"HTTP",agent:"AGENT",tool:"TOOL",iteration:"ITER",loop:"LOOP","loop-end":"BREAK","human-input":"HUMAN","question-classifier":"QC","parameter-extractor":"PE","variable-aggregator":"AGG","document-extractor":"DOC","list-operator":"LIST","knowledge-retrieval":"KB"};function Ym(e,n,t,o="output"){let r=`node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,i;if(e==="start")i={kind:e,title:t.start,input:t.input};else if(e==="llm")i={kind:e,title:t.llm,promptMessages:[{role:"user",text:"{{input}}"}]};else if(e==="template-transform")i={kind:e,title:t.template,template:"{{input}}"};else if(e==="if-else")i={kind:e,title:t.ifElse,logic:"and",conditions:[{left:"{{input}}",operator:"contains",right:""}]};else if(e==="variable-assigner")i={kind:e,title:t.assigner,assignments:[{name:"var1",value:"{{input}}"}]};else if(e==="code")i={kind:e,title:t.code,language:"python",code:`def main(inputs):
    return {"text": inputs.get("input", "")}
`};else if(e==="http")i={kind:e,title:t.http,method:"GET",url:"https://example.com",headers:[],body:"",timeoutMs:3e4};else if(e==="agent"||e==="tool")i={kind:e,title:e==="agent"?t.agent:t.tool,prompt:"{{input}}",systemPrompt:"",presetId:"",cwd:"",timeoutMs:18e4,...e==="tool"?{allowedTools:[]}:{}};else if(e==="iteration")i={kind:e,title:t.iteration,iteratorSource:"{{input}}",bodyOrder:[],outputNodeId:"",outputField:"text",isParallel:!1,parallelNums:10,errorHandleMode:"terminated",flattenOutput:!0};else if(e==="loop")i={kind:e,title:t.loop,loopCount:10,loopVariables:[],breakConditions:[],breakLogic:"and",bodyOrder:[]};else if(e==="loop-end")i={kind:e,title:t.loopEnd};else if(e==="human-input")i={kind:e,title:t.humanInput,formContent:`\u8BF7\u586B\u5199\u4EE5\u4E0B\u5185\u5BB9\uFF1A

`,humanInputs:[],humanActions:[{id:"submit",title:"\u63D0\u4EA4",buttonStyle:"primary"}],humanTimeout:Dc,humanTimeoutUnit:"hour"};else if(e==="question-classifier"){let a=t.classLabel;i={kind:e,title:t.classifier,query:"{{input}}",instruction:"",classes:[{id:"class-1",name:`${a} 1`,label:`${a} 1`},{id:"class-2",name:`${a} 2`,label:`${a} 2`}]}}else e==="parameter-extractor"?i={kind:e,title:t.extractor,query:"{{input}}",instruction:"",parameters:[]}:e==="variable-aggregator"?i={kind:e,title:t.aggregator,outputType:"any",variables:[]}:e==="document-extractor"?i={kind:e,title:t.documentExtractor,documentSource:"{{input}}"}:e==="list-operator"?i={kind:e,title:t.listOperator,listSource:"{{input}}",listItemType:"string",listFilter:{enabled:!1,conditions:[]},listExtract:{enabled:!1,serial:"1"},listOrder:{enabled:!1,key:"",direction:"asc"},listLimit:{enabled:!1,size:10}}:e==="answer"?i={kind:e,title:t.answer,answer:"{{input}}"}:e==="knowledge-retrieval"?i={kind:e,title:t.knowledge,knowledgeBaseId:"",query:"{{input}}",topK:3,scoreThreshold:0}:e==="end"?i={kind:e,title:t.end,outputs:[{name:o,value:"{{input}}",type:"string"}]}:i={kind:e,title:t.end};return{id:r,type:e,position:n,data:i}}function Gk(e){if(e.kind==="start")return e.input?.trim()||"\u2014";if(e.kind==="end"){let o=e.outputs??[];return o.length>0?o.map(r=>`${r.name} = ${r.value}`).join(`
`):"\u2014"}if(e.kind==="answer")return e.answer?.trim()||"{{input}}";if(e.kind==="question-classifier")return(e.classes??[]).map(r=>r.label||r.name).join(" / ")||"\u2014";if(e.kind==="parameter-extractor"){let o=e.parameters??[];return o.length>0?o.map(r=>`${r.name}: ${r.type}`).join(" \xB7 "):"\u2014"}if(e.kind==="variable-aggregator")return e.advancedSettings?.groupEnabled===!0?e.advancedSettings.groups.map(o=>o.groupName).join(" / ")||"\u2014":(e.variables??[]).join(" | ")||"\u2014";if(e.kind==="document-extractor")return e.documentSource?.trim()||"{{input}}";if(e.kind==="list-operator"){let o=[e.listSource?.trim()||"{{input}}"];return e.listFilter?.enabled&&o.push(`filter ${e.listFilter.conditions.length}`),e.listExtract?.enabled&&o.push(`#${e.listExtract.serial}`),e.listOrder?.enabled&&o.push(e.listOrder.direction==="desc"?"sort \u2193":"sort \u2191"),e.listLimit?.enabled&&o.push(`top ${e.listLimit.size}`),o.join(" \xB7 ")}if(e.kind==="template-transform")return e.template?.trim()||"{{input}}";if(e.kind==="if-else"){let o=e.conditions??[],r=o[0],i=r?`${r.left} ${r.operator} ${r.right}`.trim():"";return`IF / ELSE \xB7 ${e.logic==="or"?"OR":"AND"}${o.length>1?` \xD7 ${o.length}`:""}${i?`
${i}`:""}`}if(e.kind==="variable-assigner"){let o=e.assignments??[];return o.length>0?o.map(r=>`${r.name} = ${r.value}`).join(`
`):"\u2014"}if(e.kind==="code"){let o=e.language==="javascript"?"JavaScript":"Python",r=(e.code??"").split(`
`).find(i=>i.trim()!=="")??"";return r?`${o} \xB7 ${r.trim()}`:o}if(e.kind==="http")return`${e.method??"GET"} ${e.url??""}`.trim();if(e.kind==="agent"||e.kind==="tool"){let o=e.kind==="tool"?"\u5DE5\u5177 \xB7 Agent \u6865\u63A5":"Agent",r=e.kind==="tool"?e.allowedTools??[]:[],i=r.length>0?`
\u63D0\u793A\u5DE5\u5177\uFF1A${r.slice(0,4).join("\u3001")}${r.length>4?" \u7B49":""}`:"";return`${o} \xB7 ${e.presetId||"standard"}
${e.prompt?.trim()||"{{input}}"}${i}`}if(e.kind==="iteration"){let o=e.bodyOrder?.length??0,r=e.isParallel?`\u5E76\u884C ${e.parallelNums??10}`:"\u4E32\u884C";return`\u8FED\u4EE3 \xB7 ${o} \u6B65 \xB7 ${r}
${e.iteratorSource?.trim()||"{{input}}"}`}if(e.kind==="loop"){let o=e.loopVariables??[],r=e.breakConditions??[];return`\u5FAA\u73AF \xB7 \u6700\u591A ${e.loopCount??10} \u8F6E \xB7 ${o.length} \u53D8\u91CF \xB7 ${r.length} \u6761\u4EF6
${o.map(i=>`${i.label}=${i.valueType==="variable"?i.value:i.value||"\u2014"}`).join(" \xB7 ")||"\u65E0\u5FAA\u73AF\u53D8\u91CF"}`}if(e.kind==="loop-end")return"\u8DF3\u51FA\u5F53\u524D\u5FAA\u73AF";if(e.kind==="human-input"){let o=e.humanInputs??[],r=e.humanActions??[];return`\u4EBA\u5DE5\u4ECB\u5165 \xB7 ${o.length} \u5B57\u6BB5 \xB7 ${r.length} \u52A8\u4F5C
${r.map(i=>i.title||i.id).join(" / ")||"\u2014"}`}if(e.kind==="llm"){let r=[...ia(e)].reverse().find(l=>l.role==="user"),i=r?r.editionType==="jinja2"?`Jinja2 \xB7 ${(r.jinja2Text??"").trim()||"\u2014"}`:r.text.trim()||"{{input}}":"{{input}}",a=e.provider&&e.model?`${e.provider} / ${e.model}`:"";return a?`${a}
${i}`:i}if(e.kind==="knowledge-retrieval")return`\u77E5\u8BC6\u68C0\u7D22${e.knowledgeBaseId?"":"\uFF08\u672A\u9009\u62E9\u77E5\u8BC6\u5E93\uFF09"}
${e.query?.trim()||"{{input}}"}
Top K ${e.topK??3}`;let n=e.provider&&e.model?`${e.provider} / ${e.model}`:"",t=e.prompt?.trim()||"{{input}}";return n?`${n}
${t}`:t}var Wk=["string","number","integer","boolean","object","array","enum"];function Wr(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Jk(e){if(Array.isArray(e.enum))return"enum";let n=e.type;return n==="number"||n==="integer"||n==="boolean"||n==="object"||n==="array"?n:n==="enum"?"enum":"string"}function pa(e){return e.map(n=>typeof n=="string"?n:JSON.stringify(n)).join(", ")}function Xk(e){return e.split(",").map(n=>n.trim()).filter(n=>n!=="").map(n=>{try{return JSON.parse(n)}catch{return n}})}function Zk(e){if(e.trim()==="")return{error:"empty"};let n;try{n=JSON.parse(e)}catch{return{error:"invalid"}}if(!Wr(n)||n.type!=="object")return{error:"invalid"};let t=n.properties===void 0?{}:n.properties;if(!Wr(t))return{error:"invalid"};let o=new Set(Array.isArray(n.required)?n.required.filter(i=>typeof i=="string"):[]),r=[];for(let[i,a]of Object.entries(t)){if(!Wr(a))return{error:"invalid"};let l=Jk(a);r.push({name:i,type:l,description:typeof a.description=="string"?a.description:"",required:o.has(i),enumText:l==="enum"&&Array.isArray(a.enum)?pa(a.enum):"",raw:a})}return{root:n,fields:r}}function Qk(e,n){let t={},o=[];for(let i of n)i.name!==""&&(t[i.name]=i.raw,i.required&&o.push(i.name));let r={...e,type:"object",properties:t,required:o};return JSON.stringify(r,null,2)}function eS(e,n){let t={...e};return n==="enum"?(delete t.type,delete t.properties,delete t.items,t.enum=Array.isArray(t.enum)&&t.enum.length>0?t.enum:["value"],t):(delete t.enum,t.type=n,n==="object"?(Wr(t.properties)||(t.properties={}),delete t.items):n==="array"?(Wr(t.items)||(t.items={type:"string"}),delete t.properties):(delete t.properties,delete t.items),t)}function tS({field:e,allNames:n,index:t,onRename:o,onTypeChange:r,onRequiredChange:i,onDescriptionChange:a,onEnumChange:l,onRemove:u,t:d}){let[f,m]=(0,R.useState)(e.name),[p,h]=(0,R.useState)(e.description),[b,g]=(0,R.useState)(e.enumText);(0,R.useEffect)(()=>{m(e.name)},[e.name]),(0,R.useEffect)(()=>{h(e.description)},[e.description]),(0,R.useEffect)(()=>{g(e.enumText)},[e.enumText]);let w=()=>{let S=f.trim();if(S===e.name){m(e.name);return}if(S===""||n.some(_=>_===S)){m(e.name);return}o(t,S)},y=()=>{let S=p.trim();S!==e.description&&a(t,S)},C=()=>{let S=Xk(b);if(S.length===0){g(e.enumText);return}pa(S)!==e.enumText&&l(t,S)},v=S=>_=>{_.key==="Enter"&&(_.preventDefault(),S())};return(0,s.jsxs)("div",{className:"wfc-schema-row",children:[(0,s.jsxs)("div",{className:"wfc-schema-row-main",children:[(0,s.jsx)("input",{value:f,onChange:S=>m(S.target.value),onBlur:w,onKeyDown:v(w),placeholder:d("inspector.schemaFieldName"),"aria-label":d("inspector.schemaFieldName"),spellCheck:!1}),(0,s.jsx)("select",{value:e.type,onChange:S=>r(t,S.target.value),"aria-label":d("inspector.schemaFieldType"),children:Wk.map(S=>(0,s.jsx)("option",{value:S,children:S},S))}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-schema-remove",onClick:()=>u(t),title:d("inspector.schemaRemoveField"),children:d("inspector.schemaRemoveField")})]}),(0,s.jsxs)("div",{className:"wfc-schema-row-sub",children:[(0,s.jsxs)("label",{className:"wfc-schema-required",children:[(0,s.jsx)("input",{type:"checkbox",checked:e.required,onChange:S=>i(t,S.target.checked)}),(0,s.jsx)("span",{children:d("inspector.schemaFieldRequired")})]}),(0,s.jsx)("input",{className:"wfc-schema-desc",value:p,onChange:S=>h(S.target.value),onBlur:y,onKeyDown:v(y),placeholder:d("inspector.schemaFieldDescription"),"aria-label":d("inspector.schemaFieldDescription"),spellCheck:!1})]}),e.type==="enum"&&(0,s.jsx)("input",{className:"wfc-schema-enum",value:b,onChange:S=>g(S.target.value),onBlur:C,onKeyDown:v(C),placeholder:d("inspector.schemaFieldEnumValues"),"aria-label":d("inspector.schemaFieldEnumValues"),spellCheck:!1})]})}function nS({schemaText:e,onChange:n,t}){let o=(0,R.useMemo)(()=>Zk(e),[e]);if(o.error==="empty")return(0,s.jsx)("p",{className:"wfc-schema-unsupported",children:t("inspector.schemaEmpty")});if(o.error!==void 0||!o.root||!o.fields)return(0,s.jsx)("p",{className:"wfc-schema-unsupported",children:t("inspector.schemaFieldsUnsupported")});let r=o.root,i=o.fields,a=i.map(g=>g.name),l=g=>{n(Qk(r,g))},u=()=>{let g=i.length+1,w=`field${g}`;for(;a.includes(w);)g+=1,w=`field${g}`;l([...i,{name:w,type:"string",description:"",required:!1,enumText:"",raw:{type:"string"}}])},d=(g,w)=>{l(i.map((y,C)=>C===g?{...y,name:w}:y))},f=(g,w)=>{l(i.map((y,C)=>{if(C!==g)return y;let v=eS(y.raw,w);return{...y,type:w,raw:v,enumText:w==="enum"?pa(Array.isArray(v.enum)?v.enum:[]):""}}))},m=(g,w)=>{l(i.map((y,C)=>C===g?{...y,required:w}:y))},p=(g,w)=>{l(i.map((y,C)=>{if(C!==g)return y;let v={...y.raw};return w===""?delete v.description:v.description=w,{...y,description:w,raw:v}}))},h=(g,w)=>{l(i.map((y,C)=>{if(C!==g)return y;let v={...y.raw,enum:w};return{...y,raw:v,enumText:pa(w)}}))},b=g=>{l(i.filter((w,y)=>y!==g))};return(0,s.jsxs)("div",{className:"wfc-schema-editor",children:[i.map((g,w)=>(0,s.jsx)(tS,{field:g,allNames:a,index:w,onRename:d,onTypeChange:f,onRequiredChange:m,onDescriptionChange:p,onEnumChange:h,onRemove:b,t},g.name)),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:u,children:t("inspector.schemaAddField")})})]})}function ua(e){if(e==="true")return{stroke:"var(--dsw-alias-state-success-primary, #3aa675)"};if(e==="false")return{stroke:"var(--dsw-alias-state-error-primary, #e5604d)"};if(e==="fail-branch")return{stroke:"var(--dsw-alias-state-warning-primary, #e59a3a)",strokeDasharray:"6 4"}}function da(e,n,t,o){return{name:e,nodes:n.map(r=>({id:String(r.id),type:r.data.kind,position:{x:r.position?.x??0,y:r.position?.y??0},data:JSON.parse(JSON.stringify(r.data??{})),...r.containerId?{containerId:String(r.containerId)}:{}})),edges:t.map(r=>({id:String(r.id),source:String(r.source),target:String(r.target),sourceHandle:typeof r.sourceHandle=="string"?r.sourceHandle:null,targetHandle:typeof r.targetHandle=="string"?r.targetHandle:null})),environmentVariables:JSON.parse(JSON.stringify(o??[]))}}function Fo(e){return JSON.stringify(e)}function Ke({id:e,data:n,selected:t}){let o=n,i=(0,R.useContext)(Gm)[e],a=pm(),l=o.kind==="question-classifier"?(o.classes??[]).map(m=>m.id).join("|"):o.kind==="human-input"?(o.humanActions??[]).map(m=>m.id).join("|"):"";(0,R.useEffect)(()=>{a(e)},[l,e,a]);let u=Yk[o.kind]??"var(--dsw-alias-state-idle-primary, #8b93a7)",d=Fc[o.kind]??"NODE",f=Gk(o);return(0,s.jsxs)("div",{className:`wfc-node wfc-node-${o.kind}${t?" is-selected":""}${i?` is-${i}`:""}`,style:{"--node-accent":u},children:[o.kind!=="start"&&(0,s.jsx)(_t,{type:"target",position:me.Left,id:"in",className:"wfc-handle"}),(0,s.jsxs)("div",{className:"wfc-node-head",children:[(0,s.jsx)("span",{className:"wfc-node-badge",children:d}),(0,s.jsx)("span",{className:"wfc-node-title",children:o.title}),i&&(0,s.jsx)("span",{className:`wfc-node-runmark is-${i}`,"aria-hidden":"true",children:i==="done"?"\u2713":i==="error"?"!":i==="waiting"?"\u2026":""})]}),(0,s.jsx)("div",{className:"wfc-node-body",children:f}),o.kind==="if-else"&&(0,s.jsxs)("div",{className:"wfc-branch-labels","aria-hidden":"true",children:[(0,s.jsx)("span",{className:"wfc-branch-label is-true",children:"true"}),(0,s.jsx)("span",{className:"wfc-branch-label is-false",children:"false"})]}),o.kind==="question-classifier"&&(0,s.jsx)("div",{className:"wfc-class-branches",children:(o.classes??[]).map((m,p)=>(0,s.jsxs)("div",{className:"wfc-class-branch",children:[(0,s.jsx)("span",{className:"wfc-branch-label",children:m.label||`CLASS ${p+1}`}),(0,s.jsx)(_t,{type:"source",position:me.Right,id:m.id,className:"wfc-handle wfc-handle-class"})]},m.id))}),o.kind==="human-input"&&(0,s.jsx)("div",{className:"wfc-class-branches",children:(o.humanActions??[]).map((m,p)=>(0,s.jsxs)("div",{className:"wfc-class-branch",children:[(0,s.jsx)("span",{className:"wfc-branch-label",children:m.title||m.id||`ACTION ${p+1}`}),(0,s.jsx)(_t,{type:"source",position:me.Right,id:m.id,className:"wfc-handle wfc-handle-class"})]},m.id))}),o.kind==="if-else"?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(_t,{type:"source",position:me.Right,id:"true",className:"wfc-handle wfc-handle-true"}),(0,s.jsx)(_t,{type:"source",position:me.Right,id:"false",className:"wfc-handle wfc-handle-false"})]}):o.kind==="question-classifier"||o.kind==="human-input"?null:o.kind!=="end"&&o.kind!=="answer"?(0,s.jsx)(_t,{type:"source",position:me.Right,id:"out",className:"wfc-handle"}):null,o.errorStrategy==="fail-branch"&&o.kind!=="end"&&o.kind!=="answer"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(_t,{type:"source",position:me.Bottom,id:"fail-branch",className:"wfc-handle wfc-handle-error"}),(0,s.jsx)("span",{className:"wfc-fail-branch-label","aria-hidden":"true",children:"error"})]})]})}var Xm={start:Ke,llm:Ke,end:Ke,answer:Ke,"template-transform":Ke,"if-else":Ke,"variable-assigner":Ke,code:Ke,http:Ke,agent:Ke,tool:Ke,iteration:Ke,loop:Ke,"loop-end":Ke,"human-input":Ke,"question-classifier":Ke,"parameter-extractor":Ke,"variable-aggregator":Ke,"document-extractor":Ke,"list-operator":Ke,"knowledge-retrieval":Ke};function oS(e){let[n,t]=(0,R.useState)(0);return(0,R.useEffect)(()=>{if(!(!e||typeof e.subscribe!="function"))return e.subscribe(()=>t(o=>o+1))},[e]),n}function Zm({locale:e}){let n=oS(e),t=(0,R.useCallback)(c=>{try{let x=e.bind(Gr)(c);if(typeof x=="string")return x}catch{}return c in Vc?Vc[c]:c},[e,n]),[o,r]=(0,R.useState)(""),[i,a]=(0,R.useState)([]),[l,u]=(0,R.useState)("default"),[d,f,m]=fm([]),[p,h,b]=mm([]),[g,w]=(0,R.useState)([]),[y,C]=(0,R.useState)(null),[v,S]=(0,R.useState)(!1),[_,I]=(0,R.useState)(null),[D,O]=(0,R.useState)(!1),[V,ne]=(0,R.useState)(null),[K,ee]=(0,R.useState)(null),[J,T]=(0,R.useState)([]),[L,$]=(0,R.useState)([]),[z,q]=(0,R.useState)("fields"),[Y,re]=(0,R.useState)(""),[oe,le]=(0,R.useState)(!1),[ke,ue]=(0,R.useState)(null),xe=(0,R.useRef)(y),[Ne,ge]=(0,R.useState)(null),[Z,ae]=(0,R.useState)(null),[be,Se]=(0,R.useState)(null),[de,pe]=(0,R.useState)(null),[ye,_e]=(0,R.useState)(null),[Te,Pe]=(0,R.useState)({}),[bt,at]=(0,R.useState)(0),[Ge,lt]=(0,R.useState)(!1),[Et,yt]=(0,R.useState)([]),[Ze,Je]=(0,R.useState)(!1),[ft,vt]=(0,R.useState)(!1),[tn,nn]=(0,R.useState)(null),[on,Pn]=(0,R.useState)(null),[fa,ct]=(0,R.useState)({}),[zo,eo]=(0,R.useState)(!1),[Bo,Jr]=(0,R.useState)(""),[ma,Xr]=(0,R.useState)(!1),[jo,Ln]=(0,R.useState)(null),[Uo,Ko]=(0,R.useState)(!1),[Be,ha]=(0,R.useState)(null),[Zr,Qr]=(0,R.useState)(!1),[ei,ti]=(0,R.useState)(null),[qo,Yo]=(0,R.useState)(!1),[to,ga]=(0,R.useState)([]),[ni,oi]=(0,R.useState)(null),[$e,no]=(0,R.useState)(null),[ri,ii]=(0,R.useState)(!1),[wa,oo]=(0,R.useState)(!1),[qe,mt]=(0,R.useState)(null),[si,Ve]=(0,R.useState)(null),[Go,ai]=(0,R.useState)(""),[Wo,li]=(0,R.useState)(""),[ro,Jo]=(0,R.useState)(""),[Xo,Zo]=(0,R.useState)(""),[Qo,ba]=(0,R.useState)(""),[er,ya]=(0,R.useState)(3),[Bt,gn]=(0,R.useState)(null),[ci,ui]=(0,R.useState)([]),di=(0,R.useRef)(null),pi=(0,R.useRef)(null),[tr,Le]=(0,R.useState)(""),{fitView:fi,screenToFlowPosition:io}=qr(),nr=(0,R.useRef)(null),Rn=(0,R.useRef)(null),Ct=(0,R.useRef)({past:[],future:[],current:null}),it=(0,R.useRef)(null),[,$n]=(0,R.useState)(0),Qe=(0,R.useCallback)(c=>{let x=c.app?.name||"\u65B0\u5DE5\u4F5C\u6D41";r(x);let k=(c.workflow?.graph?.nodes??[]).map(E=>({id:E.id,type:E.type,position:E.position,data:{...E.data},...E.containerId?{containerId:E.containerId}:{}})),N=(c.workflow?.graph?.edges??[]).map(E=>({id:E.id,source:E.source,target:E.target,sourceHandle:E.sourceHandle??"out",targetHandle:E.targetHandle??"in",...ua(E.sourceHandle)?{style:ua(E.sourceHandle)}:{}})),M=JSON.parse(JSON.stringify(c.workflow?.environmentVariables??[]));f(k),h(N),w(M),it.current!==null&&(window.clearTimeout(it.current),it.current=null),Ct.current={past:[],future:[],current:da(x,k,N,M)},$n(E=>E+1),C(null),Se(null),pe(null),_e(null),Pe({}),at(0),Je(!1),nn(null),Pn(null),ct({}),ae(null),window.setTimeout(()=>{try{fi({padding:.25,duration:200})}catch{}},80)},[fi,h,f]);(0,R.useEffect)(()=>{let c=!0;return I("load"),Le(t("status.loading")),Fe("bootstrap",{},6e4).then(x=>{if(!c)return;Qe(x.workflow);let k=x.apps??[{id:x.activeId??x.appId??"default",name:x.workflow.app?.name||"\u65B0\u5DE5\u4F5C\u6D41",createdAt:null,updatedAt:x.savedAt}];a(k),u(x.activeId??x.appId??k[0]?.id??"default"),ne(x.savedAt),ee(x.model),T(x.models??[]),$(x.tools??[]),ge(x.warning??null),O(!1),S(!0),Le("")}).catch(x=>{c&&(Qe($m()),a([{id:"default",name:t("toolbar.untitled"),createdAt:null,updatedAt:null}]),u("default"),T([]),S(!0),ae(x instanceof Error?x.message:String(x)),Le(""))}).finally(()=>{c&&I(null)}),()=>{c=!1}},[]);let Ie=(0,R.useCallback)(()=>O(!0),[]),va=(0,R.useCallback)(c=>{m(c),c.some(x=>x?.type==="position"||x?.type==="add"||x?.type==="remove"||x?.type==="replace")&&Ie()},[Ie,m]),mi=(0,R.useCallback)(c=>{b(c),c.some(x=>x?.type==="add"||x?.type==="remove"||x?.type==="replace")&&Ie()},[Ie,b]),eh=(0,R.useCallback)(c=>{let x=ua(c.sourceHandle);h(k=>xc({...c,id:`edge_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,sourceHandle:c.sourceHandle??"out",targetHandle:c.targetHandle??"in",...x?{style:x}:{}},k)),Ie()},[Ie,h]),hi=(0,R.useCallback)((c,x)=>{let k=new Set;for(let E of d){let P=E.data;for(let F of P.outputs??[])k.add(F.name)}let N=hn("output",k,"output"),M=Ym(c,x,{start:t("palette.start"),llm:t("palette.llm"),end:t("palette.end"),answer:t("palette.answer"),template:t("palette.template"),ifElse:t("palette.ifElse"),assigner:t("palette.assigner"),code:t("palette.code"),http:t("palette.http"),agent:t("palette.agent"),tool:t("palette.tool"),iteration:t("palette.iteration"),loop:t("palette.loop"),loopEnd:t("palette.loopEnd"),humanInput:t("palette.humanInput"),classifier:t("palette.questionClassifier"),extractor:t("palette.parameterExtractor"),aggregator:t("palette.aggregator"),documentExtractor:t("palette.documentExtractor"),listOperator:t("palette.listOperator"),classLabel:t("inspector.classifierDefaultLabel"),knowledge:t("palette.knowledge"),input:t("run.defaultInput")},N);f(E=>[...E,M]),C(M.id),Ie()},[Ie,d,f,t]),th=(0,R.useCallback)(c=>{c.preventDefault();let x=c.dataTransfer.getData(Fm);if(!km.includes(x))return;let k=io({x:c.clientX,y:c.clientY});hi(x,{x:k.x-100,y:k.y-36})},[hi,io]),zc=(0,R.useCallback)(c=>{let k=document.querySelector(".wfc-canvas")?.getBoundingClientRect(),N=k?io({x:k.left+k.width/2,y:k.top+k.height/2}):{x:240,y:200};hi(c,{x:N.x-110+Math.round((Math.random()-.5)*40),y:N.y-40+Math.round((Math.random()-.5)*30)})},[hi,io]),nh=(0,R.useCallback)(c=>{c.preventDefault(),c.dataTransfer.dropEffect="move"},[]),Re=(0,R.useMemo)(()=>y===null?null:d.find(c=>c.id===y)??null,[d,y]),A=Re?Re.data:null,Bc=(0,R.useMemo)(()=>Re?.containerId?d.find(c=>c.id===Re.containerId)??null:null,[d,Re]),wn=Bc?Bc.data:null,oh=(0,R.useMemo)(()=>d.filter(c=>!c.containerId),[d]),tt=(A?.kind==="llm"||A?.kind==="question-classifier"||A?.kind==="parameter-extractor")&&A.modelSelector?.[0]==="env"?g.find(c=>c.name===A.modelSelector[1]):void 0,rh=(0,R.useCallback)(async c=>{try{await navigator.clipboard.writeText(c),Le(`${t("inspector.copied")}${c}`)}catch{ae(t("inspector.copyFailed"))}},[t]),gi=(0,R.useMemo)(()=>{if(!A)return[];if(!["llm","template-transform","if-else","variable-assigner","http","agent","tool","iteration","loop","human-input","question-classifier","parameter-extractor","variable-aggregator","document-extractor","list-operator","answer","end","knowledge-retrieval"].includes(A.kind))return[];let x=Re?.containerId,k=[{ref:"{{input}}",label:t("inspector.varInput")}];A.kind==="llm"&&A.context?.enabled&&k.push({ref:"{{#context#}}",label:t("inspector.context")});for(let N of d){if(N.id===y||N.containerId&&(!x||N.containerId!==x))continue;let M=N.data;if(M.kind==="end"||M.kind==="answer")continue;let E=M.title||String(N.id);if(k.push({ref:`{{#nodes.${N.id}.text#}}`,label:`${E} \xB7 text`}),M.kind==="start"&&k.push({ref:`{{#nodes.${N.id}.input#}}`,label:`${E} \xB7 input`}),M.kind==="if-else"&&k.push({ref:`{{#nodes.${N.id}.result#}}`,label:`${E} \xB7 result`}),M.kind==="question-classifier")for(let P of["class_name","class_label","class_id","usage"])k.push({ref:`{{#nodes.${N.id}.${P}#}}`,label:`${E} \xB7 ${P}`});if(M.kind==="parameter-extractor"){for(let P of M.parameters??[])k.push({ref:`{{#nodes.${N.id}.${P.name}#}}`,label:`${E} \xB7 ${P.name}`});for(let P of["__is_success","__reason","__usage"])k.push({ref:`{{#nodes.${N.id}.${P}#}}`,label:`${E} \xB7 ${P}`})}if(M.kind==="variable-aggregator")if(M.advancedSettings?.groupEnabled===!0)for(let P of M.advancedSettings.groups)k.push({ref:`{{#nodes.${N.id}.${P.groupName}.output#}}`,label:`${E} \xB7 ${P.groupName}.output`});else k.push({ref:`{{#nodes.${N.id}.output#}}`,label:`${E} \xB7 output`});if(M.kind==="document-extractor")for(let P of["count","filenames","extractor"])k.push({ref:`{{#nodes.${N.id}.${P}#}}`,label:`${E} \xB7 ${P}`});if(M.kind==="list-operator")for(let P of["result","first_record","last_record","count"])k.push({ref:`{{#nodes.${N.id}.${P}#}}`,label:`${E} \xB7 ${P}`});if(M.kind==="tool")for(let P of["sessionId","provider","model","steps","toolCalls","turnEndReason","preset","inputTokens","outputTokens","totalTokens"])k.push({ref:`{{#nodes.${N.id}.${P}#}}`,label:`${E} \xB7 ${P}`});if(M.kind==="iteration")for(let P of["output","iteration_length","failed","succeeded"])k.push({ref:`{{#nodes.${N.id}.${P}#}}`,label:`${E} \xB7 ${P}`});if(M.kind==="loop"){for(let P of M.loopVariables??[])k.push({ref:`{{#nodes.${N.id}.${P.label}#}}`,label:`${E} \xB7 ${P.label}`});for(let P of["loop_round","loop_count","completed_reason","output"])k.push({ref:`{{#nodes.${N.id}.${P}#}}`,label:`${E} \xB7 ${P}`})}if(M.kind==="human-input"){for(let P of M.humanInputs??[])k.push({ref:`{{#nodes.${N.id}.${P.name}#}}`,label:`${E} \xB7 ${P.name}`});for(let P of["__action_id","__action_value","__rendered_content"])k.push({ref:`{{#nodes.${N.id}.${P}#}}`,label:`${E} \xB7 ${P}`})}if(M.kind==="http"&&k.push({ref:`{{#nodes.${N.id}.status#}}`,label:`${E} \xB7 status`}),M.kind==="llm"&&k.push({ref:`{{#nodes.${N.id}.reasoning_content#}}`,label:`${E} \xB7 reasoning_content`}),M.kind==="llm"&&M.context?.enabled&&k.push({ref:`{{#nodes.${N.id}.citations#}}`,label:`${E} \xB7 citations`}),M.kind==="llm"&&M.structuredOutputEnabled===!0){k.push({ref:`{{#nodes.${N.id}.structured_output#}}`,label:`${E} \xB7 structured_output`});for(let P of Rm(M.structuredOutputSchema))k.push({ref:`{{#nodes.${N.id}.structured_output.${P}#}}`,label:`${E} \xB7 structured_output.${P}`})}if(Bm.includes(M.kind)&&M.errorStrategy&&(k.push({ref:`{{#nodes.${N.id}.error_type#}}`,label:`${E} \xB7 error_type`}),k.push({ref:`{{#nodes.${N.id}.error_message#}}`,label:`${E} \xB7 error_message`})),M.kind==="knowledge-retrieval"&&(k.push({ref:`{{#nodes.${N.id}.result#}}`,label:`${E} \xB7 result`}),k.push({ref:`{{#nodes.${N.id}.count#}}`,label:`${E} \xB7 count`}),k.push({ref:`{{#nodes.${N.id}.sources#}}`,label:`${E} \xB7 sources`})),M.kind==="variable-assigner")for(let P of M.assignments??[])k.push({ref:`{{#vars.${P.name}#}}`,label:`${t("inspector.varPrefix")} ${P.name}`})}if(x){let N=wn?.title||x;if(wn?.kind==="loop"){for(let M of wn.loopVariables??[])k.push({ref:`{{#nodes.${x}.${M.label}#}}`,label:`${N} \xB7 ${M.label}`});k.push({ref:`{{#nodes.${x}.loop_round#}}`,label:`${N} \xB7 loop_round`}),k.push({ref:`{{#nodes.${x}.loop_index#}}`,label:`${N} \xB7 loop_index`})}else k.push({ref:`{{#nodes.${x}.item#}}`,label:`${N} \xB7 item`}),k.push({ref:`{{#nodes.${x}.index#}}`,label:`${N} \xB7 index`})}return k.filter((N,M,E)=>E.findIndex(P=>P.ref===N.ref)===M)},[d,A,y,wn,Re,t]),jc=de?[...de.nodes].reverse().find(c=>c.status==="running")??null:null,Uc=de?de.nodes.map(c=>de.tokens[c.nodeId]??"").join(""):"",Kc=de?de.nodes.map(c=>de.reasoning[c.nodeId]??"").join(""):"",qc=()=>{if(!A)return null;let c=A.provider&&A.model?`${A.provider}\0${A.model}`:"",x=new Map;for(let N of J){let M=x.get(N.provider)??[];M.push(N),x.set(N.provider,M)}let k=J.some(N=>N.provider===A.provider&&N.model===A.model);return(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.model")}),(0,s.jsxs)("select",{value:c,onChange:N=>{let M=N.target.value;if(M===""){ie({provider:void 0,model:void 0});return}let[E,...P]=M.split("\0");ie({provider:E,model:P.join("\0")})},children:[(0,s.jsx)("option",{value:"",children:t("inspector.modelDefaultOption")}),A.provider&&A.model&&!k&&(0,s.jsxs)("option",{value:c,children:[A.provider," / ",A.model]}),Array.from(x.entries()).map(([N,M])=>(0,s.jsx)("optgroup",{label:N,children:M.map(E=>(0,s.jsx)("option",{value:`${E.provider}\0${E.model}`,children:E.name&&E.name!==E.model?`${E.name} (${E.model})`:E.model},`${E.provider}\0${E.model}`))},N))]}),(0,s.jsx)("small",{children:t("inspector.modelOverrideHint")})]})},ie=(0,R.useCallback)(c=>{y!==null&&(f(x=>x.map(k=>k.id===y?{...k,data:{...k.data,...c}}:k)),Ie())},[Ie,y,f]),Yc=(0,R.useCallback)(c=>{ie({promptMessages:c,systemPrompt:void 0,prompt:void 0})},[ie]),xa=(0,R.useCallback)(()=>{Xr(!0),Ln(c=>c!==null&&g.some(x=>x.id===c)?c:g[0]?.id??null)},[g]),Gc=(0,R.useCallback)(()=>{Xr(!1),Ln(null)},[]),ih=(0,R.useCallback)((c,x)=>{w(k=>k.map(N=>N.id===c?{...N,...x}:N)),Ie()},[Ie]),Wc=(0,R.useCallback)((c,x)=>{w(k=>k.map(N=>N.id!==c?N:{...N,value:{...x(N.value),mode:"chat"}})),Ie()},[Ie]),ka=(c,x)=>{Wc(c,k=>{let N={...k.completionParams??{},...x};for(let M of Object.keys(N))N[M]===void 0&&delete N[M];return{...k,completionParams:Object.keys(N).length>0?N:void 0}})},sh=(0,R.useCallback)(()=>{let c=K?{provider:K.provider,model:K.model}:J[0]?{provider:J[0].provider,model:J[0].model}:{provider:"",model:""},x=new Set(g.map(N=>N.name)),k={id:`env-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,name:hn("MODEL_VAR",x),valueType:"llm",value:{provider:c.provider,model:c.model,mode:"chat"}};w(N=>[...N,k]),Ln(k.id),Ie()},[g,Ie,K,J]),ah=(0,R.useCallback)(c=>{let x=g.find(k=>k.id===c);x&&(w(k=>k.filter(N=>N.id!==c)),f(k=>k.map(N=>{let M=N.data;return(M.kind==="llm"||M.kind==="question-classifier"||M.kind==="parameter-extractor")&&M.modelSelector?.[0]==="env"&&M.modelSelector[1]===x.name?{...N,data:{...N.data,modelSelector:void 0}}:N})),Ln(k=>k===c?g.find(N=>N.id!==c)?.id??null:k),Ie())},[g,Ie,f]),lh=(0,R.useCallback)((c,x)=>{let k=g.find(E=>E.id===c);if(!k)return;let N=new Set(g.filter(E=>E.id!==c).map(E=>E.name)),M=hn(x,N,k.name);M!==k.name&&(w(E=>E.map(P=>P.id===c?{...P,name:M}:P)),f(E=>E.map(P=>{let F=P.data;return(F.kind==="llm"||F.kind==="question-classifier"||F.kind==="parameter-extractor")&&F.modelSelector?.[0]==="env"&&F.modelSelector[1]===k.name?{...P,data:{...P.data,modelSelector:["env",M]}}:P})),Ie())},[g,Ie,f]),Sa=()=>{if(!A||A.kind!=="llm"&&A.kind!=="question-classifier"&&A.kind!=="parameter-extractor")return null;let c=A.modelSelector?.[0]==="env",x=A.modelSelector?.[1]??"",k=tt;return(0,s.jsxs)("div",{className:"wfc-model-source",children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:c,onChange:N=>{if(N.target.checked){let M=g[0];if(!M){xa();return}ie({modelSelector:["env",M.name]})}else ie({modelSelector:void 0})}}),(0,s.jsx)("span",{children:t("inspector.modelVariableMode")})]}),c?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.modelVariable")}),(0,s.jsxs)("select",{value:x,onChange:N=>{let M=N.target.value;ie({modelSelector:M===""?void 0:["env",M]})},children:[x!==""&&!k&&(0,s.jsxs)("option",{value:x,children:[t("inspector.modelVariableMissingOption"),": ",x]}),g.map(N=>(0,s.jsxs)("option",{value:N.name,children:[N.name," \xB7 ",N.value.provider," / ",N.value.model]},N.id))]})]}),k?(0,s.jsxs)("p",{className:"wfc-inspector-hint",children:[t("inspector.modelVariableBound")," ",(0,s.jsxs)("code",{children:[k.value.provider," / ",k.value.model]}),k.value.completionParams?` \xB7 ${t("inspector.modelVariableParamsOverride")}`:""]}):(0,s.jsx)("p",{className:"wfc-schema-error",children:t("inspector.modelVariableMissingHint")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableHint")}),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:xa,children:t("inspector.manageModelVariables")})})]}):qc()]})},ch=()=>{if(!A||A.kind!=="llm")return null;let c=A.context?.enabled===!0,x=A.context?.variable??"",k=ia(A),N=k.some(E=>E.editionType!=="jinja2"&&zk.test(E.text)),M=()=>{if(N)return;let E=k.map(F=>({...F})),P=-1;for(let F=E.length-1;F>=0;F-=1)if(E[F].role==="user"&&E[F].editionType!=="jinja2"){P=F;break}if(P>=0){let F=E[P];E[P]={...F,text:`${F.text}${F.text.trim()===""?"":`
`}{{#context#}}`}}else E.push({role:"user",text:"{{#context#}}"});Yc(E)};return(0,s.jsxs)("div",{className:"wfc-context-editor",children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:c,onChange:E=>ie({context:{enabled:E.target.checked,...x.trim()!==""?{variable:x}:{}}})}),(0,s.jsx)("span",{children:t("inspector.contextEnabled")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.contextVariable")}),(0,s.jsx)("input",{value:x,onChange:E=>ie({context:{enabled:c,...E.target.value!==""?{variable:E.target.value}:{}}}),placeholder:t("inspector.contextPlaceholder"),spellCheck:!1})]}),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:M,disabled:N,children:t("inspector.contextInsert")})}),(0,s.jsx)("small",{children:t("inspector.contextHint")}),(0,s.jsx)("small",{children:t("inspector.contextCitationsHint")}),c&&x.trim()===""&&(0,s.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextMissingVariable")}),c&&!N&&(0,s.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextNotUsed")}),!c&&N&&(0,s.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextPlaceholderDisabled")})]})},Na=()=>{if(!A||A.kind!=="llm"&&A.kind!=="question-classifier"&&A.kind!=="parameter-extractor")return null;let c=A.vision?.enabled===!0,x=A.vision?.imagePaths??[],k=A.vision?.detail??"high",N=E=>{let P=E.enabled??c,F=E.imagePaths??x,W=E.detail??k;if(!P&&F.length===0){ie({vision:void 0});return}ie({vision:{enabled:P,...F.length>0?{imagePaths:F}:{},detail:W}})},M=E=>{let P=new Set,F=[];for(let W of E.split(/\r?\n/)){let X=W.trim();if(!(X===""||P.has(X))&&(P.add(X),F.push(X),F.length>=8))break}return F};return(0,s.jsxs)("div",{className:"wfc-context-editor wfc-vision-editor",children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:c,onChange:E=>N({enabled:E.target.checked})}),(0,s.jsx)("span",{children:t("inspector.visionEnabled")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.visionPaths")}),(0,s.jsx)("textarea",{rows:3,value:x.join(`
`),onChange:E=>N({imagePaths:M(E.target.value)}),placeholder:t("inspector.visionPlaceholder"),spellCheck:!1})]}),c&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.visionDetail")}),(0,s.jsxs)("select",{value:k,onChange:E=>N({detail:E.target.value==="low"?"low":"high"}),children:[(0,s.jsx)("option",{value:"high",children:t("inspector.visionDetailHigh")}),(0,s.jsx)("option",{value:"low",children:t("inspector.visionDetailLow")})]})]}),(0,s.jsx)("small",{children:t("inspector.visionHint")}),c&&(0,s.jsx)("small",{children:t("inspector.visionDetailHint")}),c&&x.length===0&&(0,s.jsx)("small",{className:"wfc-context-warn",children:t("inspector.visionEmpty")})]})},uh=()=>{if(!A||A.kind!=="end")return null;let c=A.outputs??[],x=F=>{let W=new Set;for(let X of d){if(X.id===y)continue;let fe=X.data;for(let se of fe.outputs??[])W.add(se.name)}for(let[X,fe]of c.entries())X!==F&&W.add(fe.name);return W},k=F=>{ie({outputs:F.length>0?F:void 0})},N=()=>{let F=hn("output",x(),"output");k([...c,{name:F,value:"{{input}}",type:"string"}])},M=(F,W)=>{k(c.map((X,fe)=>fe===F?{...X,...W}:X))},E=(F,W)=>{let X=c[F];if(!X)return;let fe=hn(W,x(F),X.name);fe!==X.name&&M(F,{name:fe})},P=(F,W)=>{let X=F+W;if(X<0||X>=c.length)return;let fe=[...c],[se]=fe.splice(F,1);fe.splice(X,0,se),k(fe)};return(0,s.jsxs)("div",{className:"wfc-field wfc-output-editor",children:[(0,s.jsx)("span",{children:t("inspector.outputs")}),c.length===0?(0,s.jsx)("p",{className:"wfc-output-empty",children:t("inspector.outputEmpty")}):(0,s.jsx)("div",{className:"wfc-output-list",children:c.map((F,W)=>(0,s.jsxs)("div",{className:"wfc-output-item",children:[(0,s.jsxs)("div",{className:"wfc-output-head",children:[(0,s.jsx)("input",{value:F.name,onChange:X=>E(W,X.target.value),"aria-label":t("inspector.outputVariableName"),placeholder:t("inspector.outputVariableName"),spellCheck:!1}),(0,s.jsx)("select",{value:F.type,onChange:X=>M(W,{type:X.target.value}),"aria-label":t("inspector.outputVariableType"),children:Pm.map(X=>(0,s.jsx)("option",{value:X,children:X},X))})]}),(0,s.jsx)("input",{value:F.value,onChange:X=>M(W,{value:X.target.value}),placeholder:"{{input}}","aria-label":t("inspector.outputVariableValue"),spellCheck:!1}),(0,s.jsxs)("span",{className:"wfc-output-actions",children:[(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>P(W,-1),disabled:W===0,"aria-label":t("inspector.outputMoveUp"),title:t("inspector.outputMoveUp"),children:"\u2191"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>P(W,1),disabled:W===c.length-1,"aria-label":t("inspector.outputMoveDown"),title:t("inspector.outputMoveDown"),children:"\u2193"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>k(c.filter((X,fe)=>fe!==W)),title:t("inspector.outputRemoveVariable"),children:t("inspector.outputRemoveVariable")})]})]},W))}),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:N,children:t("inspector.outputAddVariable")})}),(0,s.jsx)("small",{children:t("inspector.outputsHint")})]})},dh=()=>{if(!A||A.kind!=="question-classifier")return null;let c=A.classes??[],x=F=>`${t("inspector.classifierDefaultLabel")} ${F}`,k=F=>{ie({classes:F})},N=(F,W)=>{k(c.map((X,fe)=>fe===F?{...X,...W}:X))},M=()=>{if(c.length>=20)return;let F=new Set(c.map(we=>we.id)),W=c.length+1;for(;F.has(`class-${W}`);)W+=1;let X=new Set(c.map(we=>we.label)),fe=W;for(;X.has(x(fe));)fe+=1;let se=x(fe);k([...c,{id:`class-${W}`,name:se,label:se}])},E=F=>{if(c.length<=1)return;let W=c[F];W&&(k(c.filter((X,fe)=>fe!==F)),y!==null&&h(X=>X.filter(fe=>!(fe.source===y&&fe.sourceHandle===W.id))),Ie())},P=(F,W)=>{let X=F+W;if(X<0||X>=c.length)return;let fe=[...c],[se]=fe.splice(F,1);fe.splice(X,0,se),k(fe)};return(0,s.jsxs)("div",{className:"wfc-classifier-editor",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.classifierHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.classifierQuery")}),(0,s.jsx)("input",{value:A.query??"{{input}}",onChange:F=>ie({query:F.target.value}),placeholder:"{{input}}",spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.classifierQueryHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.classifierInstruction")}),(0,s.jsx)("textarea",{value:A.instruction??"",onChange:F=>ie({instruction:F.target.value}),rows:3,placeholder:t("inspector.classifierInstructionHint")}),(0,s.jsx)("small",{children:t("inspector.classifierInstructionHint")})]}),(0,s.jsxs)("div",{className:"wfc-field wfc-classifier-classes",children:[(0,s.jsx)("span",{children:t("inspector.classifierClasses")}),(0,s.jsx)("div",{className:"wfc-classifier-list",children:c.map((F,W)=>(0,s.jsxs)("div",{className:"wfc-classifier-item",children:[(0,s.jsxs)("div",{className:"wfc-classifier-head",children:[(0,s.jsxs)("strong",{children:[t("inspector.classifierDefaultLabel")," ",W+1]}),(0,s.jsxs)("span",{className:"wfc-classifier-actions",children:[(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>P(W,-1),disabled:W===0,"aria-label":t("inspector.classifierMoveUp"),title:t("inspector.classifierMoveUp"),children:"\u2191"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>P(W,1),disabled:W===c.length-1,"aria-label":t("inspector.classifierMoveDown"),title:t("inspector.classifierMoveDown"),children:"\u2193"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>E(W),disabled:c.length<=1,title:t("inspector.classifierRemoveClass"),children:t("inspector.classifierRemoveClass")})]})]}),(0,s.jsxs)("label",{className:"wfc-classifier-field",children:[(0,s.jsx)("span",{children:t("inspector.classifierClassLabel")}),(0,s.jsx)("input",{value:F.label,onChange:X=>N(W,{label:X.target.value}),placeholder:t("inspector.classifierClassLabelPlaceholder"),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-classifier-field",children:[(0,s.jsx)("span",{children:t("inspector.classifierClassName")}),(0,s.jsx)("textarea",{value:F.name,onChange:X=>N(W,{name:X.target.value}),rows:2,placeholder:t("inspector.classifierClassNamePlaceholder")})]})]},F.id))}),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:M,disabled:c.length>=20,children:t("inspector.classifierAddClass")})}),(0,s.jsx)("small",{children:t("inspector.classifierClassesHint")})]}),Na(),Sa(),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.temperature")}),(0,s.jsx)("input",{type:"number",min:0,max:2,step:.1,value:A.temperature??"",onChange:F=>ie({temperature:F.target.value===""?void 0:Number(F.target.value)}),disabled:tt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,s.jsx)("input",{value:A.reasoningEffort??"",onChange:F=>ie({reasoningEffort:F.target.value===""?void 0:F.target.value}),disabled:tt?.value.completionParams!==void 0,placeholder:"off / low / high / max",spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.maxTokens")}),(0,s.jsx)("input",{type:"number",min:1,step:1,value:A.maxTokens??"",onChange:F=>{let W=F.target.value;if(W===""){ie({maxTokens:void 0});return}let X=Number(W);ie({maxTokens:Number.isFinite(X)?X:void 0})},disabled:tt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),tt?.value.completionParams!==void 0&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableParamsOverrideHint")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.classifierModelHint")})]})},ph=()=>{if(!A||A.kind!=="parameter-extractor")return null;let c=A.parameters??[],x=P=>{ie({parameters:P})},k=(P,F)=>{x(c.map((W,X)=>X===P?{...W,...F}:W))},N=()=>{if(c.length>=30)return;let P=new Set(c.map(W=>W.name)),F=hn("param",P,"param");x([...c,{name:F,type:"string",description:t("inspector.extractorParameterDefaultDescription"),required:!1}])},M=P=>{c.length<=1||x(c.filter((F,W)=>W!==P))},E=(P,F)=>{let W=P+F;if(W<0||W>=c.length)return;let X=[...c],[fe]=X.splice(P,1);X.splice(W,0,fe),x(X)};return(0,s.jsxs)("div",{className:"wfc-extractor-editor",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.extractorHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.extractorQuery")}),(0,s.jsx)("input",{value:A.query??"{{input}}",onChange:P=>ie({query:P.target.value}),placeholder:"{{input}}",spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.extractorQueryHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.extractorInstruction")}),(0,s.jsx)("textarea",{value:A.instruction??"",onChange:P=>ie({instruction:P.target.value}),rows:3,placeholder:t("inspector.extractorInstructionHint")}),(0,s.jsx)("small",{children:t("inspector.extractorInstructionHint")})]}),(0,s.jsxs)("div",{className:"wfc-field wfc-extractor-params",children:[(0,s.jsx)("span",{children:t("inspector.extractorParameters")}),c.length===0?(0,s.jsx)("p",{className:"wfc-output-empty",children:t("inspector.extractorEmpty")}):(0,s.jsx)("div",{className:"wfc-extractor-list",children:c.map((P,F)=>(0,s.jsxs)("div",{className:"wfc-extractor-item",children:[(0,s.jsxs)("div",{className:"wfc-extractor-head",children:[(0,s.jsxs)("strong",{children:[t("inspector.extractorParameters")," ",F+1]}),(0,s.jsxs)("span",{className:"wfc-extractor-actions",children:[(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>E(F,-1),disabled:F===0,"aria-label":t("inspector.extractorMoveUp"),title:t("inspector.extractorMoveUp"),children:"\u2191"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>E(F,1),disabled:F===c.length-1,"aria-label":t("inspector.extractorMoveDown"),title:t("inspector.extractorMoveDown"),children:"\u2193"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>M(F),disabled:c.length<=1,title:t("inspector.extractorRemoveParameter"),children:t("inspector.extractorRemoveParameter")})]})]}),(0,s.jsxs)("div",{className:"wfc-extractor-row",children:[(0,s.jsxs)("label",{className:"wfc-extractor-field",children:[(0,s.jsx)("span",{children:t("inspector.extractorParameterName")}),(0,s.jsx)("input",{value:P.name,onChange:W=>k(F,{name:W.target.value}),maxLength:30,placeholder:"param",spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-extractor-field",children:[(0,s.jsx)("span",{children:t("inspector.extractorParameterType")}),(0,s.jsx)("select",{value:P.type,onChange:W=>{let X=W.target.value;k(F,{type:X,...X==="string"?{}:{options:void 0}})},"aria-label":t("inspector.extractorParameterType"),children:Nm.map(W=>(0,s.jsx)("option",{value:W,children:W},W))})]})]}),(0,s.jsxs)("label",{className:"wfc-extractor-field",children:[(0,s.jsx)("span",{children:t("inspector.extractorParameterDescription")}),(0,s.jsx)("textarea",{value:P.description,onChange:W=>k(F,{description:W.target.value}),rows:2,placeholder:t("inspector.extractorParameterDescriptionPlaceholder")})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:P.required===!0,onChange:W=>k(F,{required:W.target.checked})}),(0,s.jsx)("span",{children:t("inspector.extractorParameterRequired")})]}),P.type==="string"&&(0,s.jsxs)("label",{className:"wfc-extractor-field",children:[(0,s.jsx)("span",{children:t("inspector.extractorParameterOptions")}),(0,s.jsx)(Um,{value:P.options??[],onChange:W=>k(F,{options:W.length>0?W:void 0}),ariaLabel:t("inspector.extractorParameterOptions"),placeholder:t("inspector.extractorParameterOptions")}),(0,s.jsx)("small",{children:t("inspector.extractorParameterOptionsHint")})]})]},F))}),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:N,disabled:c.length>=30,children:t("inspector.extractorAddParameter")})}),(0,s.jsx)("small",{children:t("inspector.extractorParametersHint")})]}),Na(),Sa(),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.temperature")}),(0,s.jsx)("input",{type:"number",min:0,max:2,step:.1,value:A.temperature??"",onChange:P=>ie({temperature:P.target.value===""?void 0:Number(P.target.value)}),disabled:tt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,s.jsx)("input",{value:A.reasoningEffort??"",onChange:P=>ie({reasoningEffort:P.target.value===""?void 0:P.target.value}),disabled:tt?.value.completionParams!==void 0,placeholder:"off / low / high / max",spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.maxTokens")}),(0,s.jsx)("input",{type:"number",min:1,step:1,value:A.maxTokens??"",onChange:P=>{let F=P.target.value;if(F===""){ie({maxTokens:void 0});return}let W=Number(F);ie({maxTokens:Number.isFinite(W)?W:void 0})},disabled:tt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),tt?.value.completionParams!==void 0&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableParamsOverrideHint")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.extractorModelHint")})]})},fh=()=>{if(!A||A.kind!=="variable-aggregator")return null;let c=A.advancedSettings,x=c?.groupEnabled===!0,k=c?.groups??[],N=A.variables??[],M=`wfc-agg-refs-${y??"none"}`,E=gi,P=te=>{ie({variables:te})},F=te=>{ie({advancedSettings:{groupEnabled:x,groups:te}})},W=(te,ce)=>{F(k.map((H,B)=>B===te?{...H,...ce}:H))},X=()=>{if(k.length>=Cc)return;let te=new Set(k.map(G=>G.groupName)),ce=k.length+1;for(;te.has(`Group${ce}`);)ce+=1;let H=new Set(k.map(G=>G.groupId)),B=`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`;for(;H.has(B);)B=`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`;F([...k,{groupId:B,groupName:`Group${ce}`,outputType:"any",variables:[]}])},fe=te=>{k.length<=1||F(k.filter((ce,H)=>H!==te))},se=te=>{if(te){let ce=k;ce.length===0&&(ce=[{groupId:`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,groupName:"Group1",outputType:A.outputType??"any",variables:[...N]}]),ie({advancedSettings:{groupEnabled:!0,groups:ce}})}else{let ce=k[0];ie({advancedSettings:{groupEnabled:!1,groups:k},...ce!==void 0?{variables:[...ce.variables],outputType:ce.outputType}:{}})}},we=(te,ce,H)=>(0,s.jsxs)("div",{className:"wfc-agg-var-list",children:[te.map((B,G)=>(0,s.jsxs)("div",{className:"wfc-agg-var-row",children:[(0,s.jsx)("input",{list:M,value:B,onChange:Q=>ce(te.map((ve,jt)=>jt===G?Q.target.value:ve)),placeholder:t("inspector.aggregatorVariablePlaceholder"),"aria-label":`${H} ${G+1}`,spellCheck:!1}),(0,s.jsxs)("span",{className:"wfc-agg-var-actions",children:[(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>{if(G===0)return;let Q=[...te],[ve]=Q.splice(G,1);Q.splice(G-1,0,ve),ce(Q)},disabled:G===0,"aria-label":t("inspector.aggregatorMoveUp"),title:t("inspector.aggregatorMoveUp"),children:"\u2191"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>{if(G>=te.length-1)return;let Q=[...te],[ve]=Q.splice(G,1);Q.splice(G+1,0,ve),ce(Q)},disabled:G===te.length-1,"aria-label":t("inspector.aggregatorMoveDown"),title:t("inspector.aggregatorMoveDown"),children:"\u2193"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>ce(te.filter((Q,ve)=>ve!==G)),disabled:te.length<=1,"aria-label":t("inspector.aggregatorRemoveVariable"),title:t("inspector.aggregatorRemoveVariable"),children:t("inspector.aggregatorRemoveVariable")})]})]},G)),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>ce([...te,""]),disabled:te.length>=Cm,children:t("inspector.aggregatorAddVariable")})})]});return(0,s.jsxs)("div",{className:"wfc-aggregator-editor",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.aggregatorHint")}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:x,onChange:te=>se(te.target.checked)}),(0,s.jsx)("span",{children:t("inspector.aggregatorGroupEnabled")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.aggregatorGroupEnabledHint")}),x?(0,s.jsxs)("div",{className:"wfc-field wfc-aggregator-groups",children:[(0,s.jsx)("span",{children:t("inspector.aggregatorGroups")}),k.length===0&&(0,s.jsx)("p",{className:"wfc-output-empty",children:t("inspector.aggregatorEmpty")}),k.map((te,ce)=>(0,s.jsxs)("div",{className:"wfc-aggregator-group",children:[(0,s.jsxs)("div",{className:"wfc-aggregator-group-head",children:[(0,s.jsx)("span",{children:t("inspector.aggregatorGroupName")}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>fe(ce),disabled:k.length<=1,children:t("inspector.aggregatorGroupRemove")})]}),(0,s.jsx)("input",{value:te.groupName,onChange:H=>W(ce,{groupName:H.target.value}),maxLength:30,placeholder:"Group1","aria-label":t("inspector.aggregatorGroupName"),spellCheck:!1}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.aggregatorOutputType")}),(0,s.jsx)("select",{value:te.outputType,onChange:H=>W(ce,{outputType:H.target.value}),children:Ec.map(H=>(0,s.jsx)("option",{value:H,children:H},H))})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.aggregatorVariables")}),te.variables.length===0&&(0,s.jsx)("p",{className:"wfc-output-empty",children:t("inspector.aggregatorEmpty")}),we(te.variables,H=>W(ce,{variables:H}),`${t("inspector.aggregatorVariables")} ${te.groupName}`)]})]},te.groupId)),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:X,disabled:k.length>=Cc,children:t("inspector.aggregatorAddGroup")})}),(0,s.jsx)("small",{children:t("inspector.aggregatorGroupHint")})]}):(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.aggregatorOutputType")}),(0,s.jsx)("select",{value:A.outputType??"any",onChange:te=>ie({outputType:te.target.value}),children:Ec.map(te=>(0,s.jsx)("option",{value:te,children:te},te))}),(0,s.jsx)("small",{children:t("inspector.aggregatorOutputTypeHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.aggregatorVariables")}),N.length===0&&(0,s.jsx)("p",{className:"wfc-output-empty",children:t("inspector.aggregatorEmpty")}),we(N,P,t("inspector.aggregatorVariables")),(0,s.jsx)("small",{children:t("inspector.aggregatorVariablesHint")})]})]}),(0,s.jsx)("datalist",{id:M,children:E.map(te=>(0,s.jsx)("option",{value:te.ref,children:te.label},te.ref))})]})},mh=()=>!A||A.kind!=="document-extractor"?null:(0,s.jsxs)("div",{className:"wfc-document-editor",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.documentHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.documentSource")}),(0,s.jsx)("textarea",{value:A.documentSource??"{{input}}",onChange:c=>ie({documentSource:c.target.value}),rows:4,placeholder:"{{input}}",spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.documentSourceHint")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.documentFormatsHint")})]}),hh=()=>{if(!A||A.kind!=="list-operator")return null;let c=A.listItemType??"string",x=A.listFilter??{enabled:!1,conditions:[]},k=A.listExtract??{enabled:!1,serial:"1"},N=A.listOrder??{enabled:!1,key:"",direction:"asc"},M=A.listLimit??{enabled:!1,size:10},E=x.conditions??[],P=H=>ie({listFilter:H}),F=H=>ie({listOrder:H}),W=(H,B)=>{P({...x,conditions:E.map((G,Q)=>Q===H?{...G,...B}:G)})},X=(H,B)=>{let G=E[H];if(!G)return;let Q=Hc("file",B);W(H,{key:B,...Q.includes(G.operator)?{}:{operator:Q[0]}})},fe=H=>{let B=H==="file"?oa.includes(N.key)?N.key:"name":"";ie({listItemType:H,listFilter:{enabled:x.enabled,conditions:[Rc(H)]},listOrder:{...N,key:B}})},se=H=>{P({enabled:H,conditions:H&&E.length===0?[Rc(c)]:E})},we=()=>{P({...x,conditions:[...E,Rc(c)]})},te=H=>{P({...x,conditions:E.filter((B,G)=>G!==H)})},ce=H=>c==="file"&&_c.includes(H.key)?t("inspector.listFileListPlaceholder"):c==="number"||c==="file"&&H.key==="size"?"3":t("inspector.listConditionValuePlaceholder");return(0,s.jsxs)("div",{className:"wfc-list-editor",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.listHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.listSource")}),(0,s.jsx)("input",{value:A.listSource??"{{input}}",onChange:H=>ie({listSource:H.target.value}),placeholder:"{{input}}",spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.listSourceHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.listItemType")}),(0,s.jsx)("select",{value:c,onChange:H=>fe(H.target.value),children:_m.map(H=>(0,s.jsx)("option",{value:H,children:H},H))}),(0,s.jsx)("small",{children:t("inspector.listItemTypeHint")})]}),(0,s.jsxs)("div",{className:"wfc-list-section",children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:x.enabled===!0,onChange:H=>se(H.target.checked)}),(0,s.jsx)("span",{children:t("inspector.listFilterEnabled")})]}),x.enabled&&(0,s.jsxs)(s.Fragment,{children:[E.length===0&&(0,s.jsx)("p",{className:"wfc-output-empty",children:t("inspector.listFilterEmpty")}),(0,s.jsx)("div",{className:"wfc-list-conditions",children:E.map((H,B)=>{let G=Hc(c,H.key);return(0,s.jsxs)("div",{className:"wfc-list-condition",children:[c==="file"&&(0,s.jsxs)("label",{className:"wfc-field wfc-list-cond-field",children:[(0,s.jsx)("span",{children:t("inspector.listFilterKey")}),(0,s.jsx)("select",{value:H.key||"name",onChange:Q=>X(B,Q.target.value),children:oa.map(Q=>(0,s.jsx)("option",{value:Q,children:Q},Q))})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-list-cond-field",children:[(0,s.jsx)("span",{children:t("inspector.listFilterOperator")}),(0,s.jsx)("select",{value:H.operator,onChange:Q=>W(B,{operator:Q.target.value}),children:G.map(Q=>(0,s.jsx)("option",{value:Q,children:Q},Q))})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-list-cond-field",children:[(0,s.jsx)("span",{children:t("inspector.listFilterValue")}),c==="boolean"?(0,s.jsxs)("select",{value:H.value,onChange:Q=>W(B,{value:Q.target.value}),children:[(0,s.jsx)("option",{value:"true",children:"true"}),(0,s.jsx)("option",{value:"false",children:"false"}),H.value!=="true"&&H.value!=="false"&&(0,s.jsx)("option",{value:H.value,children:H.value||"\uFF08\u7A7A\uFF09"})]}):(0,s.jsx)("input",{value:H.value,onChange:Q=>W(B,{value:Q.target.value}),placeholder:ce(H),spellCheck:!1})]}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action wfc-list-cond-remove",onClick:()=>te(B),title:t("inspector.listFilterRemove"),children:t("inspector.listFilterRemove")})]},B)})}),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:we,children:t("inspector.listFilterAdd")})})]})]}),(0,s.jsxs)("div",{className:"wfc-list-section",children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:k.enabled===!0,onChange:H=>ie({listExtract:{...k,enabled:H.target.checked}})}),(0,s.jsx)("span",{children:t("inspector.listExtractEnabled")})]}),k.enabled&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.listExtractSerial")}),(0,s.jsx)("input",{value:k.serial,onChange:H=>ie({listExtract:{...k,serial:H.target.value}}),placeholder:"1",spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.listExtractHint")})]})]}),(0,s.jsxs)("div",{className:"wfc-list-section",children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:N.enabled===!0,onChange:H=>F({...N,enabled:H.target.checked})}),(0,s.jsx)("span",{children:t("inspector.listOrderEnabled")})]}),N.enabled&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("div",{className:"wfc-list-order-fields",children:[c==="file"&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.listOrderKey")}),(0,s.jsx)("select",{value:N.key||"name",onChange:H=>F({...N,key:H.target.value}),children:oa.map(H=>(0,s.jsx)("option",{value:H,children:H},H))})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.listOrderDirection")}),(0,s.jsxs)("select",{value:N.direction,onChange:H=>F({...N,direction:H.target.value==="desc"?"desc":"asc"}),children:[(0,s.jsx)("option",{value:"asc",children:t("inspector.listOrderAsc")}),(0,s.jsx)("option",{value:"desc",children:t("inspector.listOrderDesc")})]})]})]}),(0,s.jsx)("small",{className:"wfc-list-hint",children:t("inspector.listOrderHint")})]})]}),(0,s.jsxs)("div",{className:"wfc-list-section",children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:M.enabled===!0,onChange:H=>ie({listLimit:{...M,enabled:H.target.checked}})}),(0,s.jsx)("span",{children:t("inspector.listLimitEnabled")})]}),M.enabled&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.listLimitSize")}),(0,s.jsx)("input",{type:"number",min:-1,max:1e5,step:1,value:M.size,onChange:H=>{let B=H.target.value,G=B===""?10:Number(B);ie({listLimit:{...M,size:Number.isFinite(G)?Math.floor(G):10}})}}),(0,s.jsx)("small",{children:t("inspector.listLimitHint")})]})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.listOutputHint")})]})},gh=()=>{if(!A||A.kind!=="iteration")return null;let c=Re?.id??"",k=(A.bodyOrder??[]).map(E=>d.find(P=>P.id===E)),N=A.errorHandleMode??"terminated",M=t("inspector.iterationItemHint").replace(/<[^>]+>/g,c);return(0,s.jsxs)("div",{className:"wfc-iteration-editor",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.iterationInputHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.iterationInput")}),(0,s.jsx)("textarea",{value:A.iteratorSource??"{{input}}",onChange:E=>ie({iteratorSource:E.target.value}),rows:2,placeholder:"{{input}}",spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:A.isParallel===!0,onChange:E=>ie({isParallel:E.target.checked})}),(0,s.jsx)("span",{children:t("inspector.iterationParallel")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.iterationParallelHint")}),A.isParallel===!0&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.iterationParallelNums")}),(0,s.jsx)("input",{type:"number",min:1,max:Pc,step:1,value:A.parallelNums??10,onChange:E=>ie({parallelNums:Math.min(Pc,Math.max(1,Math.floor(Number(E.target.value)||1)))})})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.iterationErrorMode")}),(0,s.jsx)("select",{value:N,onChange:E=>ie({errorHandleMode:E.target.value}),children:Mm.map(E=>(0,s.jsx)("option",{value:E,children:t(Uk[E])},E))}),(0,s.jsx)("small",{children:t("inspector.iterationErrorModeHint")})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:A.flattenOutput!==!1,onChange:E=>ie({flattenOutput:E.target.checked})}),(0,s.jsx)("span",{children:t("inspector.iterationFlatten")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.iterationFlattenHint")}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.iterationBody")}),(0,s.jsxs)("div",{className:"wfc-iteration-body-list",children:[k.length===0&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.iterationNoBody")}),k.map((E,P)=>{if(!E)return null;let F=E.data;return(0,s.jsxs)("div",{className:"wfc-iteration-body-row",children:[(0,s.jsx)("span",{className:"wfc-iteration-step-index",children:P+1}),(0,s.jsx)("span",{className:"wfc-iteration-step-tag",children:Fc[F.kind]}),(0,s.jsx)("span",{className:"wfc-iteration-step-title",title:F.title,children:F.title}),(0,s.jsxs)("span",{className:"wfc-iteration-step-actions",children:[(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>yi(c,String(E.id),-1),disabled:P===0,title:t("inspector.iterationMoveUp"),"aria-label":t("inspector.iterationMoveUp"),children:"\u2191"}),(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>yi(c,String(E.id),1),disabled:P===k.length-1,title:t("inspector.iterationMoveDown"),"aria-label":t("inspector.iterationMoveDown"),children:"\u2193"}),(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>C(String(E.id)),children:t("inspector.iterationEditStep")}),(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn is-danger",onClick:()=>Xc(c,String(E.id)),children:t("inspector.iterationRemoveStep")})]})]},E.id)})]}),(0,s.jsxs)("select",{className:"wfc-iteration-add",value:"",onChange:E=>{let P=E.target.value;P&&Jc(c,P)},children:[(0,s.jsx)("option",{value:"",children:t("inspector.iterationAddStep")}),ra.map(E=>(0,s.jsx)("option",{value:E,children:t(Wm[E])},E))]}),(0,s.jsx)("small",{children:t("inspector.iterationBodyHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.iterationOutput")}),(0,s.jsxs)("div",{className:"wfc-iteration-output-row",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.iterationOutputNode")}),(0,s.jsxs)("select",{value:A.outputNodeId??"",onChange:E=>ie({outputNodeId:E.target.value}),disabled:k.length===0,children:[(0,s.jsx)("option",{value:"",children:"\u2014"}),k.map(E=>{if(!E)return null;let P=E.data;return(0,s.jsx)("option",{value:String(E.id),children:P.title},E.id)})]})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.iterationOutputField")}),(0,s.jsx)("input",{value:A.outputField??"text",onChange:E=>ie({outputField:E.target.value}),placeholder:"text",spellCheck:!1})]})]}),(0,s.jsx)("small",{children:t("inspector.iterationOutputFieldHint")}),(0,s.jsx)("small",{children:t("inspector.iterationOutputHint")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:M})]})},wh=()=>{if(!A||A.kind!=="loop")return null;let c=Re?.id??"",x=A.loopCount??10,k=A.loopVariables??[],N=A.breakConditions??[],M=A.breakLogic??"and",P=(A.bodyOrder??[]).map(B=>d.find(G=>G.id===B)),F=B=>ie({loopVariables:B}),W=B=>ie({breakConditions:B}),X=(B,G)=>{F(k.map((Q,ve)=>ve===B?{...Q,...G}:Q))},fe=(B,G)=>{let Q=k[B];if(!Q)return;let ve=Q.value;Q.valueType==="constant"&&(G==="number"?ve=/^-?(?:\d+\.?\d*|\.\d+)$/.test(ve.trim())?ve:"0":G==="boolean"?ve=ve.trim().toLowerCase()==="true"?"true":"false":G==="object"?ve=ve.trim().startsWith("{")?ve:"{}":G.startsWith("array[")?ve=ve.trim().startsWith("[")?ve:"[]":G==="string"&&["0","true","false","{}","[]"].includes(ve.trim())&&(ve="")),X(B,{varType:G,value:ve})},se=(B,G)=>{let Q=k[B];if(!Q)return;let ve=Q.value,jt=/^\{\{\s*(?:input|#[^{}]+#)\s*\}\}$/.test(ve.trim());G==="variable"&&!jt&&(ve="{{input}}"),G==="constant"&&jt&&(ve=""),X(B,{valueType:G,value:ve})},we=()=>{if(k.length>=20)return;let B=new Set(k.map(ve=>ve.label)),G=k.length+1,Q=`var${G}`;for(;B.has(Q);)G+=1,Q=`var${G}`;F([...k,{label:Q,varType:"string",valueType:"constant",value:""}])},te=(B,G)=>{W(N.map((Q,ve)=>ve===B?{...Q,...G}:Q))},ce=()=>{if(N.length>=20)return;let B=k[0]?.label;W([...N,{left:B?`{{#nodes.${c}.${B}#}}`:`{{#nodes.${c}.loop_round#}}`,operator:"gte",right:"2"}])},H=t("inspector.loopItemHint").split("LOOPID").join(c);return(0,s.jsxs)("div",{className:"wfc-loop-editor",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.loopCount")}),(0,s.jsx)("input",{type:"number",min:1,max:Ic,step:1,value:x,onChange:B=>ie({loopCount:Math.min(Ic,Math.max(1,Math.floor(Number(B.target.value)||1)))})}),(0,s.jsx)("small",{children:t("inspector.loopCountHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.loopVariables")}),(0,s.jsx)("div",{className:"wfc-loop-variables",children:k.map((B,G)=>(0,s.jsxs)("div",{className:"wfc-loop-variable",children:[(0,s.jsxs)("div",{className:"wfc-loop-variable-head",children:[(0,s.jsxs)("span",{children:["#",G+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>F(k.filter((Q,ve)=>ve!==G)),children:t("inspector.loopVariableRemove")})]}),(0,s.jsxs)("div",{className:"wfc-loop-variable-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.loopVariableName")}),(0,s.jsx)("input",{value:B.label,onChange:Q=>X(G,{label:Q.target.value}),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.loopVariableType")}),(0,s.jsx)("select",{value:B.varType,onChange:Q=>fe(G,Q.target.value),children:Im.map(Q=>(0,s.jsx)("option",{value:Q,children:Q},Q))})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.loopVariableMode")}),(0,s.jsxs)("select",{value:B.valueType,onChange:Q=>se(G,Q.target.value),children:[(0,s.jsx)("option",{value:"constant",children:t("inspector.loopVariableValueConstant")}),(0,s.jsx)("option",{value:"variable",children:t("inspector.loopVariableValueVariable")})]})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-loop-variable-value",children:[(0,s.jsx)("span",{children:t("inspector.loopVariableValue")}),(0,s.jsx)("input",{value:B.value,onChange:Q=>X(G,{value:Q.target.value}),placeholder:B.valueType==="variable"?"{{input}}":B.varType.startsWith("array[")?"[]":B.varType==="object"?"{}":B.varType==="boolean"?"false":B.varType==="number"?"0":"",spellCheck:!1})]})]})]},`${G}-${B.label}`))}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:we,disabled:k.length>=20,children:t("inspector.loopVariableAdd")}),(0,s.jsx)("small",{children:t("inspector.loopVariablesHint")}),(0,s.jsx)("small",{children:t("inspector.loopVariableUpdateHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.loopBreak")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.logic")}),(0,s.jsxs)("select",{value:M,onChange:B=>ie({breakLogic:B.target.value==="or"?"or":"and"}),children:[(0,s.jsx)("option",{value:"and",children:t("inspector.logicAnd")}),(0,s.jsx)("option",{value:"or",children:t("inspector.logicOr")})]})]}),N.map((B,G)=>(0,s.jsxs)("div",{className:"wfc-condition",children:[(0,s.jsxs)("div",{className:"wfc-condition-head",children:[(0,s.jsxs)("span",{children:[t("inspector.condition")," ",G+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>W(N.filter((Q,ve)=>ve!==G)),children:t("inspector.remove")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.conditionLeft")}),(0,s.jsx)("input",{value:B.left,onChange:Q=>te(G,{left:Q.target.value}),placeholder:"{{#nodes.loop_1.n#}}",spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.conditionOperator")}),(0,s.jsx)("select",{value:B.operator,onChange:Q=>te(G,{operator:Q.target.value}),children:Nc.map(Q=>(0,s.jsx)("option",{value:Q,children:t(`operator.${Q}`)},Q))})]}),B.operator!=="isEmpty"&&B.operator!=="isNotEmpty"&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.conditionRight")}),(0,s.jsx)("input",{value:B.right,onChange:Q=>te(G,{right:Q.target.value}),placeholder:"value",spellCheck:!1})]})]},G)),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:ce,disabled:N.length>=20,children:t("inspector.loopBreakAdd")}),(0,s.jsx)("small",{children:t("inspector.loopBreakHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.loopBody")}),(0,s.jsxs)("div",{className:"wfc-iteration-body-list",children:[P.length===0&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.loopNoBody")}),P.map((B,G)=>{if(!B)return null;let Q=B.data;return(0,s.jsxs)("div",{className:"wfc-iteration-body-row",children:[(0,s.jsx)("span",{className:"wfc-iteration-step-index",children:G+1}),(0,s.jsx)("span",{className:"wfc-iteration-step-tag",children:Fc[Q.kind]}),(0,s.jsx)("span",{className:"wfc-iteration-step-title",title:Q.title,children:Q.title}),(0,s.jsxs)("span",{className:"wfc-iteration-step-actions",children:[(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>yi(c,String(B.id),-1),disabled:G===0,title:t("inspector.iterationMoveUp"),"aria-label":t("inspector.iterationMoveUp"),children:"\u2191"}),(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>yi(c,String(B.id),1),disabled:G===P.length-1,title:t("inspector.iterationMoveDown"),"aria-label":t("inspector.iterationMoveDown"),children:"\u2193"}),Q.kind!=="loop-end"&&(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>C(String(B.id)),children:t("inspector.iterationEditStep")}),(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn is-danger",onClick:()=>Xc(c,String(B.id)),children:t("inspector.iterationRemoveStep")})]})]},B.id)})]}),(0,s.jsxs)("select",{className:"wfc-iteration-add",value:"",onChange:B=>{let G=B.target.value;G&&Jc(c,G)},children:[(0,s.jsx)("option",{value:"",children:t("inspector.iterationAddStep")}),Tc.map(B=>(0,s.jsx)("option",{value:B,children:t(Kk[B])},B))]}),(0,s.jsx)("small",{children:t("inspector.loopBodyHint")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.loopOutputHint")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:H})]})},bh=()=>{if(!A||A.kind!=="human-input")return null;let c=A.humanInputs??[],x=A.humanActions??[],k=H=>ie({humanInputs:H}),N=H=>ie({humanActions:H}),M=H=>t(H==="select"?"inspector.humanFieldTypeSelect":H==="file"?"inspector.humanFieldTypeFile":H==="file-list"?"inspector.humanFieldTypeFileList":"inspector.humanFieldTypeParagraph"),E=H=>t(H==="primary"?"inspector.humanActionStylePrimary":H==="accent"?"inspector.humanActionStyleAccent":H==="ghost"?"inspector.humanActionStyleGhost":"inspector.humanActionStyleDefault"),P=()=>{if(c.length>=Ac)return;let H=new Set(c.map(jt=>jt.name)),B=c.length+1,G=`field_${B}`;for(;H.has(G);)B+=1,G=`field_${B}`;let Q=A.formContent??"",ve=`{{#$output.${G}#}}`;Q.includes(ve)||(Q=`${Q}${Q!==""&&!Q.endsWith(`
`)?`
`:""}${ve}
`),ie({humanInputs:[...c,{name:G,type:"paragraph",defaultSource:"constant",defaultValue:""}],formContent:Q})},F=(H,B)=>{let G=c[H];if(!G)return;let Q=G.name,ve=B.name,jt=A.formContent??"";ve!==void 0&&ve!==Q&&Q!==""&&(jt=jt.split(`{{#$output.${Q}#}}`).join(`{{#$output.${ve}#}}`)),ie({humanInputs:c.map((ru,Qh)=>Qh===H?{...ru,...B}:ru),formContent:jt})},W=(H,B)=>{k(c.map((G,Q)=>Q!==H?G:B==="select"?{...G,type:B,options:G.options&&G.options.length>0?G.options:["\u9009\u9879 1","\u9009\u9879 2"]}:B==="paragraph"?{...G,type:B,defaultSource:G.defaultSource??"constant",defaultValue:G.defaultValue??""}:{...G,type:B}))},X=H=>{let B=c[H];if(!B)return;let G=(A.formContent??"").split(`{{#$output.${B.name}#}}`).join("");ie({humanInputs:c.filter((Q,ve)=>ve!==H),formContent:G})},fe=()=>{if(x.length>=Oc)return;let H=new Set(x.map(Q=>Q.id)),B=x.length+1,G=`action_${B}`;for(;H.has(G);)B+=1,G=`action_${B}`;N([...x,{id:G,title:`${t("inspector.humanDefaultActionTitle")} ${B}`,buttonStyle:"default"}])},se=(H,B)=>{let G=x[H];G&&(B.id!==void 0&&B.id!==G.id&&h(Q=>Q.map(ve=>ve.source===y&&ve.sourceHandle===G.id?{...ve,sourceHandle:B.id}:ve)),N(x.map((Q,ve)=>ve===H?{...Q,...B}:Q)))},we=H=>{let B=x[H];B&&(h(G=>G.filter(Q=>!(Q.source===y&&Q.sourceHandle===B.id))),N(x.filter((G,Q)=>Q!==H)))},te=A.humanTimeout??Dc,ce=A.humanTimeoutUnit==="day"?"day":"hour";return(0,s.jsxs)("div",{className:"wfc-loop-editor wfc-human-editor",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.humanInputHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanFormContent")}),(0,s.jsx)("textarea",{rows:6,value:A.formContent??"",onChange:H=>ie({formContent:H.target.value}),placeholder:`\u8BF7\u586B\u5199\u4EE5\u4E0B\u5185\u5BB9\uFF1A

{{#$output.name#}}`,spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.humanFormContentHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanFields")}),(0,s.jsx)("div",{className:"wfc-loop-variables",children:c.map((H,B)=>(0,s.jsxs)("div",{className:"wfc-loop-variable",children:[(0,s.jsxs)("div",{className:"wfc-loop-variable-head",children:[(0,s.jsxs)("span",{children:["#",B+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>X(B),children:t("inspector.humanRemoveField")})]}),(0,s.jsxs)("div",{className:"wfc-loop-variable-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanFieldName")}),(0,s.jsx)("input",{value:H.name,onChange:G=>F(B,{name:G.target.value}),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanFieldType")}),(0,s.jsx)("select",{value:H.type,onChange:G=>W(B,G.target.value),children:Am.map(G=>(0,s.jsx)("option",{value:G,children:M(G)},G))})]}),H.type==="paragraph"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanFieldDefaultSource")}),(0,s.jsxs)("select",{value:H.defaultSource??"constant",onChange:G=>F(B,{defaultSource:G.target.value==="variable"?"variable":"constant",...G.target.value==="variable"&&(H.defaultValue??"").trim()===""?{defaultValue:"{{input}}"}:{}}),children:[(0,s.jsx)("option",{value:"constant",children:t("inspector.humanFieldDefaultConstant")}),(0,s.jsx)("option",{value:"variable",children:t("inspector.humanFieldDefaultVariable")})]})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-loop-variable-value",children:[(0,s.jsx)("span",{children:(H.defaultSource??"constant")==="variable"?t("inspector.humanFieldDefaultRef"):t("inspector.humanFieldDefaultValue")}),(0,s.jsx)("input",{value:H.defaultValue??"",onChange:G=>F(B,{defaultValue:G.target.value}),placeholder:(H.defaultSource??"constant")==="variable"?"{{input}}":"",spellCheck:!1})]})]}),H.type==="select"&&(0,s.jsxs)("label",{className:"wfc-field wfc-loop-variable-value",children:[(0,s.jsx)("span",{children:t("inspector.humanFieldOptions")}),(0,s.jsx)("textarea",{rows:3,value:(H.options??[]).join(`
`),onChange:G=>F(B,{options:G.target.value.split(/\r?\n/).map(Q=>Q.trim()).filter(Q=>Q!=="")}),spellCheck:!1})]})]})]},B))}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:P,disabled:c.length>=Ac,children:t("inspector.humanAddField")}),(0,s.jsx)("small",{children:t("inspector.humanFieldsHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanActions")}),(0,s.jsx)("div",{className:"wfc-loop-variables",children:x.map((H,B)=>(0,s.jsxs)("div",{className:"wfc-loop-variable",children:[(0,s.jsxs)("div",{className:"wfc-loop-variable-head",children:[(0,s.jsxs)("span",{children:["#",B+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>we(B),children:t("inspector.humanRemoveAction")})]}),(0,s.jsxs)("div",{className:"wfc-loop-variable-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanActionId")}),(0,s.jsx)("input",{value:H.id,onChange:G=>se(B,{id:G.target.value}),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanActionTitle")}),(0,s.jsx)("input",{value:H.title,onChange:G=>se(B,{title:G.target.value})})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanActionStyle")}),(0,s.jsx)("select",{value:H.buttonStyle??"default",onChange:G=>se(B,{buttonStyle:G.target.value}),children:Om.map(G=>(0,s.jsx)("option",{value:G,children:E(G)},G))})]})]})]},B))}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:fe,disabled:x.length>=Oc,children:t("inspector.humanAddAction")}),(0,s.jsx)("small",{children:t("inspector.humanActionsHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanTimeout")}),(0,s.jsxs)("div",{className:"wfc-loop-variable-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanTimeout")}),(0,s.jsx)("input",{type:"number",min:1,max:Mc,step:1,value:te,onChange:H=>ie({humanTimeout:Math.min(Mc,Math.max(1,Math.floor(Number(H.target.value)||1)))})})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanTimeoutUnit")}),(0,s.jsxs)("select",{value:ce,onChange:H=>ie({humanTimeoutUnit:H.target.value==="day"?"day":"hour"}),children:[(0,s.jsx)("option",{value:"hour",children:t("inspector.humanTimeoutUnitHour")}),(0,s.jsx)("option",{value:"day",children:t("inspector.humanTimeoutUnitDay")})]})]})]}),(0,s.jsx)("small",{children:t("inspector.humanTimeoutHint")})]})]})},yh=c=>t(c==="system"?"inspector.roleSystem":c==="assistant"?"inspector.roleAssistant":"inspector.roleUser"),vh=()=>{if(!A||A.kind!=="llm")return null;let c=ia(A),x=A.jinja2Variables??[],k=c.some(te=>te.editionType==="jinja2"),N=te=>Yc(te),M=te=>{ie({jinja2Variables:te.length>0?te:void 0})},E=te=>{N([...c,{role:te,text:""}])},P=(te,ce)=>{N(c.map((H,B)=>B===te?{...H,...ce}:H))},F=te=>{c.length<=1||N(c.filter((ce,H)=>H!==te))},W=(te,ce)=>{let H=te+ce;if(H<0||H>=c.length)return;let B=[...c],[G]=B.splice(te,1);B.splice(H,0,G),N(B)},X=()=>{let te=new Set(x.map(ce=>ce.name));M([...x,{name:hn("var",te,"var"),value:"{{input}}"}])},fe=(te,ce)=>{M(x.map((H,B)=>B===te?{...H,value:ce}:H))},se=te=>{M(x.filter((ce,H)=>H!==te))},we=(te,ce)=>{let H=x[te];if(!H)return;let B=new Set(x.filter((Q,ve)=>ve!==te).map(Q=>Q.name)),G=hn(ce,B,H.name);G!==H.name&&ie({promptMessages:c.map(Q=>Q.editionType!=="jinja2"||Q.jinja2Text===void 0?Q:{...Q,jinja2Text:Bk(Q.jinja2Text,H.name,G)}),jinja2Variables:x.map((Q,ve)=>ve===te?{...Q,name:G}:Q),systemPrompt:void 0,prompt:void 0})};return(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.promptMessages")}),(0,s.jsx)("div",{className:"wfc-msg-list",children:c.map((te,ce)=>{let H=te.editionType==="jinja2";return(0,s.jsxs)("div",{className:"wfc-msg",children:[(0,s.jsxs)("div",{className:"wfc-msg-head",children:[(0,s.jsx)("select",{className:"wfc-msg-role",value:te.role,"aria-label":t("inspector.messageRole"),onChange:B=>P(ce,{role:B.target.value}),children:Sm.map(B=>(0,s.jsx)("option",{value:B,children:yh(B)},B))}),(0,s.jsx)("button",{type:"button",className:`wfc-btn is-ghost wfc-msg-mode${H?" is-active":""}`,"aria-pressed":H,title:t("inspector.jinja2ToggleTitle"),onClick:()=>P(ce,H?{editionType:"text"}:{editionType:"jinja2",jinja2Text:te.jinja2Text??te.text}),children:t("inspector.jinja2")}),(0,s.jsxs)("span",{className:"wfc-msg-actions",children:[(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>W(ce,-1),disabled:ce===0,"aria-label":t("inspector.moveMessageUp"),title:t("inspector.moveMessageUp"),children:"\u2191"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>W(ce,1),disabled:ce===c.length-1,"aria-label":t("inspector.moveMessageDown"),title:t("inspector.moveMessageDown"),children:"\u2193"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>F(ce),disabled:c.length<=1,title:t("inspector.removeMessage"),children:t("inspector.removeMessage")})]})]}),(0,s.jsx)("textarea",{value:H?te.jinja2Text??"":te.text,onChange:B=>P(ce,H?{jinja2Text:B.target.value}:{text:B.target.value}),rows:te.role==="system"?3:4,placeholder:H?t("inspector.jinja2Placeholder"):te.role==="assistant"?t("inspector.roleAssistant"):"{{input}}",spellCheck:!1})]},ce)})}),(0,s.jsxs)("div",{className:"wfc-msg-add",children:[(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>E("system"),children:t("inspector.addSystem")}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>E("user"),children:t("inspector.addUser")}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>E("assistant"),children:t("inspector.addAssistant")})]}),(0,s.jsx)("small",{children:t("inspector.promptMessagesHint")}),k&&(0,s.jsxs)("div",{className:"wfc-jinja2",children:[(0,s.jsxs)("div",{className:"wfc-jinja2-head",children:[(0,s.jsx)("strong",{children:t("inspector.jinja2Vars")}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:X,children:t("inspector.jinja2AddVar")})]}),(0,s.jsx)("small",{children:t("inspector.jinja2ModeHint")}),(0,s.jsx)("small",{children:t("inspector.jinja2VarsHint")}),x.length===0?(0,s.jsx)("div",{className:"wfc-jinja2-empty",children:t("inspector.jinja2NoVars")}):x.map((te,ce)=>(0,s.jsxs)("div",{className:"wfc-jinja2-row",children:[(0,s.jsx)("input",{value:te.name,onChange:H=>we(ce,H.target.value),placeholder:t("inspector.jinja2VarNamePlaceholder"),"aria-label":t("inspector.jinja2VarName"),spellCheck:!1}),(0,s.jsx)("input",{value:te.value,onChange:H=>fe(ce,H.target.value),placeholder:t("inspector.jinja2VarValuePlaceholder"),"aria-label":t("inspector.jinja2VarValue"),spellCheck:!1}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-jinja2-remove",onClick:()=>se(ce),title:t("inspector.jinja2RemoveVar"),children:t("inspector.jinja2RemoveVar")})]},ce))]})]})},xh=async()=>{if(!A||A.kind!=="llm"||y===null)return;let c=Y.trim();if(c===""){ue(t("inspector.schemaAiDescriptionRequired"));return}let x=y,k=A,N=k.modelSelector?.[0]==="env"?k.modelSelector[1]:void 0,M=N?g.find(se=>se.name===N):void 0;if(N&&!M){ue(t("inspector.modelVariableMissingHint"));return}let E=M?.value.completionParams,P=M?.value.provider??k.provider,F=M?.value.model??k.model,W=E?E.reasoningEffort:k.reasoningEffort,X=E?E.temperature:k.temperature,fe=E?E.maxTokens:k.maxTokens;le(!0),ue(null);try{let se=await Fe("generate-schema",{description:c,...P?{provider:P}:{},...F?{model:F}:{},...W?{reasoningEffort:W}:{},...typeof X=="number"?{temperature:X}:{},...typeof fe=="number"?{maxTokens:fe}:{}},18e4);if(typeof se.schema!="string"||se.schema.trim()==="")throw new We("AI \u672A\u8FD4\u56DE JSON Schema","LLM_SCHEMA_GENERATION_FAILED");f(we=>we.map(te=>te.id===x?{...te,data:{...te.data,structuredOutputSchema:se.schema}}:te)),Ie(),xe.current===x&&(q("json"),ue(null))}catch(se){xe.current===x&&ue(Ce(se))}finally{xe.current===x&&le(!1)}},kh=()=>{if(!A||A.kind!=="llm")return null;let c=A.structuredOutputEnabled===!0,x=A.structuredOutputSchema??"",k=null;if(x.trim()==="")k=t("inspector.schemaEmpty");else try{let N=JSON.parse(x);(N===null||typeof N!="object"||Array.isArray(N))&&(k=t("inspector.schemaMustObject"))}catch(N){k=`${t("inspector.schemaInvalidPrefix")}${N instanceof Error?N.message:String(N)}`}return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:c,onChange:N=>{let M=N.target.checked;ie({structuredOutputEnabled:M?!0:void 0,...M&&x.trim()===""?{structuredOutputSchema:zm}:{}}),M&&q("fields")}}),(0,s.jsx)("span",{children:t("inspector.structuredOutput")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.structuredOutputHint")}),c&&(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsxs)("div",{className:"wfc-schema-tabs",role:"tablist","aria-label":t("inspector.structuredOutput"),children:[(0,s.jsx)("button",{type:"button",role:"tab","aria-selected":z==="fields",className:`wfc-btn is-ghost ${z==="fields"?"is-active":""}`,onClick:()=>q("fields"),children:t("inspector.schemaFields")}),(0,s.jsx)("button",{type:"button",role:"tab","aria-selected":z==="json",className:`wfc-btn is-ghost ${z==="json"?"is-active":""}`,onClick:()=>q("json"),children:t("inspector.schemaJson")}),(0,s.jsx)("button",{type:"button",role:"tab","aria-selected":z==="ai",className:`wfc-btn is-ghost ${z==="ai"?"is-active":""}`,onClick:()=>q("ai"),children:t("inspector.schemaAi")})]}),z==="fields"?(0,s.jsx)(nS,{schemaText:x,onChange:N=>ie({structuredOutputSchema:N}),t}):z==="json"?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("textarea",{className:"wfc-code-input",value:x,onChange:N=>ie({structuredOutputSchema:N.target.value}),rows:12,spellCheck:!1,placeholder:zm}),k!==null&&(0,s.jsx)("p",{className:"wfc-schema-error",children:k})]}):(0,s.jsxs)("div",{className:"wfc-schema-ai",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.schemaAiHint")}),(0,s.jsx)("textarea",{value:Y,onChange:N=>re(N.target.value),rows:4,placeholder:t("inspector.schemaAiPlaceholder"),"aria-label":t("inspector.schemaAiDescription")}),ke!==null&&(0,s.jsx)("p",{className:"wfc-schema-error",children:ke}),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn",disabled:oe||Y.trim()==="",onClick:()=>{xh()},children:t(oe?"inspector.schemaAiGenerating":"inspector.schemaAiGenerate")})}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.schemaAiResultHint")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.structuredOutputResultHint")})]})]})},Sh=c=>{if(!A||y===null)return;let x=()=>{h(k=>k.filter(N=>!(N.source===y&&N.sourceHandle==="fail-branch")))};if(c==="none"){x(),ie({errorStrategy:void 0,defaultValues:void 0});return}if(c==="default-value"){x();let k=A.defaultValues,N=k&&k.length>0?k:Lc(A.kind);ie({errorStrategy:"default-value",defaultValues:N});return}ie({errorStrategy:"fail-branch",defaultValues:void 0})},or=c=>{if(!A)return;let x=A.retryConfig??{enabled:!1,maxRetries:zt.maxRetries,retryIntervalMs:zt.retryIntervalMs};ie({retryConfig:{...x,...c}})},Nh=()=>{if(!A||!Bm.includes(A.kind))return null;let c=A.retryConfig,x=c?.enabled===!0,k=c?.exponentialBackoff,N=A.errorStrategy??"none",M=A.defaultValues,E=M&&M.length>0?M:N==="default-value"?Lc(A.kind):[],P=X=>ie({defaultValues:X}),F=(X,fe)=>{P(E.map((se,we)=>we===X?{...se,...fe}:se))},W=X=>{or({exponentialBackoff:{enabled:k?.enabled??!0,multiplier:k?.multiplier??zt.backoffMultiplier,maxIntervalMs:k?.maxIntervalMs??zt.backoffMaxIntervalMs,...X}})};return(0,s.jsxs)("div",{className:"wfc-error-editor",children:[(0,s.jsx)("div",{className:"wfc-error-title",children:t("inspector.errorHandling")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.retryHint")}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:x,onChange:X=>{let fe=X.target.checked;or(fe?{enabled:!0,maxRetries:c?.maxRetries??zt.maxRetries,retryIntervalMs:c?.retryIntervalMs??zt.retryIntervalMs,...k?{exponentialBackoff:k}:{}}:{enabled:!1})}}),(0,s.jsx)("span",{children:t("inspector.retryOnFailure")})]}),x&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("div",{className:"wfc-error-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.retryMax")}),(0,s.jsx)("input",{type:"number",min:1,max:10,step:1,value:c?.maxRetries??zt.maxRetries,onChange:X=>or({maxRetries:sa(X.target.value,1,10,c?.maxRetries??zt.maxRetries)})})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.retryInterval")}),(0,s.jsx)("input",{type:"number",min:100,max:5e3,step:100,value:c?.retryIntervalMs??zt.retryIntervalMs,onChange:X=>or({retryIntervalMs:sa(X.target.value,100,5e3,c?.retryIntervalMs??zt.retryIntervalMs)})})]})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:k?.enabled===!0,onChange:X=>W({enabled:X.target.checked})}),(0,s.jsx)("span",{children:t("inspector.retryBackoff")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.retryBackoffHint")}),k?.enabled===!0&&(0,s.jsxs)("div",{className:"wfc-error-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.retryMultiplier")}),(0,s.jsx)("input",{type:"number",min:1,max:10,step:.1,value:k.multiplier,onChange:X=>W({multiplier:jm(X.target.value,1,10,k.multiplier)})})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.retryMaxInterval")}),(0,s.jsx)("input",{type:"number",min:100,max:6e5,step:100,value:k.maxIntervalMs,onChange:X=>W({maxIntervalMs:sa(X.target.value,100,6e5,k.maxIntervalMs)})})]})]})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.errorStrategy")}),(0,s.jsxs)("select",{value:N,onChange:X=>Sh(X.target.value),children:[(0,s.jsx)("option",{value:"none",children:t("inspector.errorStrategyNone")}),(0,s.jsx)("option",{value:"default-value",children:t("inspector.errorStrategyDefault")}),(0,s.jsx)("option",{value:"fail-branch",children:t("inspector.errorStrategyFailBranch")})]})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.errorHandlingHint")}),N==="fail-branch"&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.failBranchHint")}),N==="default-value"&&(0,s.jsxs)("div",{className:"wfc-error-defaults",children:[(0,s.jsx)("div",{className:"wfc-error-subtitle",children:t("inspector.defaultValues")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.defaultValuesHint")}),E.map((X,fe)=>(0,s.jsxs)("div",{className:"wfc-error-default-row",children:[A.kind==="code"?(0,s.jsx)("input",{value:X.key,placeholder:t("inspector.defaultValueKeyPlaceholder"),"aria-label":t("inspector.defaultValueKey"),onChange:se=>F(fe,{key:se.target.value.slice(0,80)})}):(0,s.jsx)("span",{className:"wfc-error-default-key",children:X.key}),A.kind==="code"?(0,s.jsx)("select",{value:X.type,"aria-label":t("inspector.defaultValueType"),onChange:se=>F(fe,{type:se.target.value}),children:Hk.map(se=>(0,s.jsx)("option",{value:se,children:se},se))}):(0,s.jsx)("span",{className:"wfc-error-default-type",children:X.type}),(0,s.jsx)("input",{value:X.value,"aria-label":`${t("inspector.defaultValueValue")} ${X.key}`,onChange:se=>F(fe,{value:se.target.value.slice(0,2e4)})}),A.kind==="code"&&(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-error-default-remove",onClick:()=>P(E.filter((se,we)=>we!==fe)),children:t("inspector.defaultValueRemove")})]},`${X.key}-${fe}`)),A.kind==="code"&&(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>P([...E,{key:"",type:"string",value:""}]),children:t("inspector.defaultValueAdd")})}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.defaultValueErrorsHint")})]})]})},_h=()=>{if(!ma)return null;let c=jo!==null&&g.some(E=>E.id===jo)?jo:g[0]?.id??null,x=c!==null?g.find(E=>E.id===c)??null:null,k=x&&x.value.provider&&x.value.model?`${x.value.provider}\0${x.value.model}`:"",N=new Map;for(let E of J){let P=N.get(E.provider)??[];P.push(E),N.set(E.provider,P)}let M=x?J.some(E=>E.provider===x.value.provider&&E.model===x.value.model):!1;return(0,s.jsx)("div",{className:"wfc-monitor-backdrop wfc-env-backdrop",role:"presentation",onClick:Gc,children:(0,s.jsxs)("div",{className:"wfc-monitor wfc-env-modal",role:"dialog","aria-modal":"true","aria-label":t("env.title"),onClick:E=>E.stopPropagation(),children:[(0,s.jsxs)("div",{className:"wfc-monitor-head",children:[(0,s.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,s.jsx)("strong",{children:t("env.title")}),(0,s.jsx)("span",{children:t("env.subtitle")})]}),(0,s.jsx)("span",{className:"wfc-monitor-head-actions",children:(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Gc,children:t("env.close")})})]}),(0,s.jsxs)("div",{className:"wfc-env-body",children:[(0,s.jsxs)("aside",{className:"wfc-env-list",children:[g.length===0?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("env.empty")}):g.map(E=>(0,s.jsxs)("button",{type:"button",className:`wfc-env-item${c===E.id?" is-active":""}`,onClick:()=>Ln(E.id),children:[(0,s.jsx)("strong",{children:E.name}),(0,s.jsxs)("small",{children:[E.value.provider," / ",E.value.model]})]},E.id)),(0,s.jsx)("button",{type:"button",className:"wfc-btn",onClick:sh,children:t("env.new")})]}),(0,s.jsx)("div",{className:"wfc-env-form",children:x?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("env.name")}),(0,s.jsx)("input",{value:x.name,onChange:E=>lh(x.id,E.target.value),placeholder:t("env.namePlaceholder"),spellCheck:!1}),(0,s.jsx)("small",{children:t("env.nameHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("env.model")}),(0,s.jsxs)("select",{value:k,onChange:E=>{let P=E.target.value;if(P==="")return;let[F,...W]=P.split("\0");Wc(x.id,X=>({...X,provider:F,model:W.join("\0")}))},children:[k===""&&(0,s.jsx)("option",{value:"",children:t("env.modelPlaceholder")}),x.value.provider&&x.value.model&&!M&&(0,s.jsxs)("option",{value:k,children:[x.value.provider," / ",x.value.model]}),Array.from(N.entries()).map(([E,P])=>(0,s.jsx)("optgroup",{label:E,children:P.map(F=>(0,s.jsx)("option",{value:`${F.provider}\0${F.model}`,children:F.name&&F.name!==F.model?`${F.name} (${F.model})`:F.model},`${F.provider}\0${F.model}`))},E))]}),k===""&&(0,s.jsx)("small",{className:"wfc-schema-error",children:t("env.modelMissing")})]}),(0,s.jsxs)("div",{className:"wfc-error-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("env.temperature")}),(0,s.jsx)("input",{type:"number",min:0,max:2,step:.1,value:x.value.completionParams?.temperature??"",onChange:E=>{let P=E.target.value;ka(x.id,{temperature:P===""?void 0:jm(P,0,2,x.value.completionParams?.temperature??0)})},placeholder:"\u2014"})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("env.maxTokens")}),(0,s.jsx)("input",{type:"number",min:1,step:1,value:x.value.completionParams?.maxTokens??"",onChange:E=>{let P=E.target.value;ka(x.id,{maxTokens:P===""?void 0:sa(P,1,1e6,x.value.completionParams?.maxTokens??1)})},placeholder:"\u2014"})]})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("env.reasoningEffort")}),(0,s.jsx)("input",{value:x.value.completionParams?.reasoningEffort??"",onChange:E=>{let P=E.target.value;ka(x.id,{reasoningEffort:P.trim()===""?void 0:P.slice(0,100)})},placeholder:"off / low / high / max",spellCheck:!1})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("env.completionHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("env.description")}),(0,s.jsx)("input",{value:x.description??"",onChange:E=>ih(x.id,{description:E.target.value.slice(0,500)}),maxLength:500})]}),(0,s.jsxs)("div",{className:"wfc-env-danger-row",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("env.deleteHint")}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-danger",onClick:()=>ah(x.id),children:t("env.delete")})]})]}):(0,s.jsx)("div",{className:"wfc-run-empty",children:t("env.empty")})})]})]})})},rr=(0,R.useCallback)(c=>{y!==null&&(f(x=>x.map(k=>{if(k.id!==y)return k;let N=k.data;return{...k,data:{...k.data,conditions:c([...N.conditions??[]])}}})),Ie())},[Ie,y,f]),wi=(0,R.useCallback)(c=>{y!==null&&(f(x=>x.map(k=>{if(k.id!==y)return k;let N=k.data;return{...k,data:{...k.data,assignments:c([...N.assignments??[]])}}})),Ie())},[Ie,y,f]),bi=(0,R.useCallback)(c=>{y!==null&&(f(x=>x.map(k=>{if(k.id!==y)return k;let N=k.data;return{...k,data:{...k.data,headers:c([...N.headers??[]])}}})),Ie())},[Ie,y,f]),ir=(0,R.useCallback)((c,x)=>{let k=new Set(c);for(let N of d)N.containerId&&k.has(String(N.containerId))&&k.add(String(N.id));k.size!==0&&(f(N=>N.filter(M=>!k.has(String(M.id))).map(M=>{let E=M.data;if(E.kind!=="iteration"&&E.kind!=="loop")return M;let P=(E.bodyOrder??[]).filter(W=>!k.has(W));if(E.kind==="loop")return{...M,data:{...E,bodyOrder:P}};let F=E.outputNodeId??"";return(k.has(F)||!P.includes(F))&&(F=P[P.length-1]??""),{...M,data:{...E,bodyOrder:P,outputNodeId:F}}})),h(N=>N.filter(M=>!k.has(String(M.source))&&!k.has(String(M.target)))),C(N=>N!==null&&k.has(N)?x??null:N),Ie())},[Ie,d,h,f]),Eh=(0,R.useCallback)(()=>{y!==null&&ir([y],Re?.containerId??null)},[ir,y,Re]),Jc=(0,R.useCallback)((c,x)=>{let k=d.find(X=>X.id===c),N=k?k.data:null;if(!k||!N||N.kind!=="iteration"&&N.kind!=="loop"||!(N.kind==="loop"?Tc:ra).includes(x))return;let E=new Set;for(let X of d){let fe=X.data;for(let se of fe.outputs??[])E.add(se.name)}let P=hn("output",E,"output"),W={...Ym(x,{x:0,y:0},{start:t("palette.start"),llm:t("palette.llm"),end:t("palette.end"),answer:t("palette.answer"),template:t("palette.template"),ifElse:t("palette.ifElse"),assigner:t("palette.assigner"),code:t("palette.code"),http:t("palette.http"),agent:t("palette.agent"),tool:t("palette.tool"),iteration:t("palette.iteration"),loop:t("palette.loop"),loopEnd:t("palette.loopEnd"),humanInput:t("palette.humanInput"),classifier:t("palette.questionClassifier"),extractor:t("palette.parameterExtractor"),aggregator:t("palette.aggregator"),documentExtractor:t("palette.documentExtractor"),listOperator:t("palette.listOperator"),classLabel:t("inspector.classifierDefaultLabel"),knowledge:t("palette.knowledge"),input:t("run.defaultInput")},P),containerId:c};f(X=>[...X.map(fe=>{if(fe.id!==c)return fe;let se=fe.data;if(se.kind!=="iteration"&&se.kind!=="loop")return fe;let we=se.bodyOrder??[],te={...se,bodyOrder:[...we,W.id]};if(se.kind==="iteration"){let ce=se.outputNodeId??"";te.outputNodeId=ce!==""&&we.includes(ce)?ce:W.id}return{...fe,data:te}}),W]),Ie()},[Ie,d,f,t]),yi=(0,R.useCallback)((c,x,k)=>{f(N=>N.map(M=>{if(M.id!==c)return M;let E=M.data;if(E.kind!=="iteration"&&E.kind!=="loop")return M;let P=[...E.bodyOrder??[]],F=P.indexOf(x),W=F+k;if(F<0||W<0||W>=P.length)return M;let[X]=P.splice(F,1);return P.splice(W,0,X),{...M,data:{...E,bodyOrder:P}}})),Ie()},[Ie,f]),Xc=(0,R.useCallback)((c,x)=>{ir([x],c)},[ir]),so=(0,R.useCallback)(()=>({version:"0.2.0",kind:"app",app:{mode:"workflow",name:o.trim()||"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:d.map(c=>({id:String(c.id),type:c.data.kind,position:{x:c.position?.x??0,y:c.position?.y??0},data:{...c.data},...c.containerId?{containerId:String(c.containerId)}:{}})),edges:p.map(c=>({id:String(c.id),source:String(c.source),target:String(c.target),sourceHandle:typeof c.sourceHandle=="string"?c.sourceHandle:null,targetHandle:typeof c.targetHandle=="string"?c.targetHandle:null}))},environmentVariables:JSON.parse(JSON.stringify(g??[]))}}),[p,g,o,d]),Ce=(0,R.useCallback)(c=>c instanceof We?c.code?`${c.message}\uFF08${c.code}\uFF09`:c.message:c instanceof Error?c.message:String(c),[]),Ch=(0,R.useCallback)(async()=>{if(_===null){I("save"),ae(null);try{let c=await Fe("save",{workflow:so(),id:l},6e4);ne(c.savedAt),a(c.apps),u(c.id),O(!1),Le(t("status.saved"))}catch(c){ae(Ce(c))}finally{I(null)}}},[_,l,Ce,t,so]),vi=(0,R.useCallback)(c=>{_e(c),Pe({...c.defaults??{}}),ct(x=>({...x,[c.nodeId]:"waiting"})),Le(t("run.awaitingHuman"))},[t]),ao=(0,R.useCallback)(async()=>{try{let x=(await Fe("human-pending",{id:l},3e4)).pauses??[];at(x.length),x.length>0?vi(x[0]):(_e(null),Pe({}))}catch{}},[l,vi]),Th=(0,R.useCallback)(async()=>{if(_===null&&!(D&&!window.confirm(t("run.confirmReload")))){I("load"),ae(null),Le(t("status.loading"));try{let c=await Fe("bootstrap",{},6e4);Qe(c.workflow),c.apps&&a(c.apps),(c.activeId??c.appId)&&u(c.activeId??c.appId??"default"),ne(c.savedAt),ee(c.model),T(c.models??[]),$(c.tools??[]),ge(c.warning??null),O(!1),Le(""),ao()}catch(c){ae(Ce(c)),Le("")}finally{I(null)}}},[Qe,_,D,Ce,ao,t]),xi=(0,R.useCallback)(async()=>{try{let x=(await Fe("run-history",{id:l,limit:20},3e4)).runs??[];yt(x),x.length===0&&Je(!1)}catch{}},[l]);(0,R.useEffect)(()=>{if(!v)return;let c=!0;return Fe("run-history",{id:l,limit:20},3e4).then(x=>{if(!c)return;let k=x.runs??[];yt(k),k.length===0&&Je(!1)}).catch(()=>{c&&yt([])}),()=>{c=!1}},[l,v]),(0,R.useEffect)(()=>{v&&ao()},[l,v,ao]),(0,R.useEffect)(()=>{xe.current=y,re(""),ue(null),le(!1)},[y]),(0,R.useEffect)(()=>()=>{Rn.current?.abort()},[]);let bn=(0,R.useCallback)(async(c,x,k)=>{if(_!==null)return;let N=k!==void 0,M=new AbortController;Rn.current=M,I("run"),ae(null),N?(Pn(null),lt(!0)):(Se(null),pe(null),ct({}),Pn(c??null),_e(null),Pe({})),Je(!1),nn(null);let E=c?.kind==="single"?"Single":"To";Le(N?t("status.resumingHuman"):c?`${t(`status.running${E}`)}\u300C${c.title}\u300D`:t("status.running"));try{let P=so(),F=P.workflow.graph.nodes.find(se=>se.type==="start"),W={result:null,pause:null},X=k?"human-resume-stream":"run-stream",fe=k?{pauseId:k.pauseId,actionId:k.actionId,values:k.values}:{workflow:P,id:l,input:x??F?.data.input??"",...c?c.kind==="single"?{onlyNodeId:c.nodeId}:{stopAtNodeId:c.nodeId}:{}};if(await qk(X,fe,se=>{if(se.type==="run-start")N?pe(we=>we??{startedAt:se.at,nodes:[],tokens:{},reasoning:{},retries:{}}):(pe({startedAt:se.at,nodes:[],tokens:{},reasoning:{},retries:{}}),ct({}));else if(se.type==="node-start")ct(we=>({...we,[se.nodeId]:"running"})),pe(we=>{let te=we??{startedAt:Date.now(),nodes:[],tokens:{},reasoning:{},retries:{}};return{...te,nodes:[...te.nodes,{nodeId:se.nodeId,nodeType:se.nodeType,title:se.title,index:se.index,status:"running"}]}});else if(se.type==="node-token")pe(we=>we&&{...we,tokens:{...we.tokens,[se.nodeId]:(we.tokens[se.nodeId]??"")+se.delta}});else if(se.type==="node-reasoning")pe(we=>we&&{...we,reasoning:{...we.reasoning,[se.nodeId]:(we.reasoning[se.nodeId]??"")+se.delta}});else if(se.type==="node-retry")ct(we=>({...we,[se.nodeId]:"running"})),pe(we=>we&&{...we,tokens:{...we.tokens,[se.nodeId]:""},reasoning:{...we.reasoning,[se.nodeId]:""},retries:{...we.retries??{},[se.nodeId]:{attempt:se.attempt,maxRetries:se.maxRetries,message:se.error.message}}});else if(se.type==="node-end"){let we=se.step.fallback==="fail-branch";ct(te=>({...te,[se.nodeId]:we?"error":"done"})),pe(te=>{if(!te)return te;let ce={...te.tokens};return se.step.fallback==="fail-branch"?ce[se.nodeId]="":se.step.fallback==="default-value"&&(ce[se.nodeId]=se.step.output),{...te,...se.step.fallback?{reasoning:{...te.reasoning,[se.nodeId]:""}}:{},tokens:ce,nodes:te.nodes.map(H=>H.nodeId===se.nodeId?{...H,status:we?"error":"done"}:H)}})}else se.type==="run-paused"?(W.pause=se.pause,vi(se.pause),pe(we=>we&&{...we,nodes:we.nodes.map(te=>te.nodeId===se.pause.nodeId?{...te,status:"waiting"}:te)})):se.type==="run-end"&&(W.result=se.result,ct(we=>{let te={...we};for(let ce of Object.keys(te))te[ce]==="running"&&(te[ce]="done");return te}),Se(se.result),_e(null),Pe({}))},6e5,M.signal),W.pause)Le(t("run.awaitingHuman"));else{if(!W.result)throw new We("\u8FD0\u884C\u6D41\u610F\u5916\u7ED3\u675F\uFF08\u672A\u6536\u5230 run-end\uFF09","STREAM_INCOMPLETE");Le(c?`${t(`status.ran${E}`)}\u300C${c.title}\u300D`:t("status.done")),_e(null),Pe({}),pe(null)}}catch(P){if(ae(M.signal.aborted?t("run.cancelled"):Ce(P)),Le(""),pe(null),k)try{((await Fe("human-pending",{id:l},3e4)).pauses??[]).some(X=>X.pauseId===k.pauseId)||(_e(null),Pe({}))}catch{}ct(F=>{let W={...F};for(let X of Object.keys(W))W[X]==="running"&&(W[X]="error");return W})}finally{Rn.current===M&&(Rn.current=null),I(null),lt(!1),c||(M.signal.aborted?window.setTimeout(()=>{xi()},800):xi())}},[_,l,Ce,xi,vi,t,so]),Ih=(0,R.useCallback)(()=>{bn()},[bn]),Ah=(0,R.useCallback)(c=>{if(!ye||_!==null||Ge)return;if(ye.actions.length===0){ae(t("run.humanNoActions"));return}let x={};for(let k of ye.inputs){let N=Te[k.name]??"";if(k.type==="select"&&N===""){ae(`${t("run.humanFieldInvalid")}\uFF1A${k.name}`);return}x[k.name]=N}ae(null),bn(void 0,void 0,{pauseId:ye.pauseId,actionId:c,values:x})},[_,bn,ye,Ge,Te,t]),Oh=(0,R.useCallback)(async()=>{if(!(!ye||_!==null||Ge)){lt(!0),ae(null);try{await Fe("human-cancel",{pauseId:ye.pauseId},3e4),_e(null),Pe({}),pe(null),ct({}),at(0),Le(t("run.humanCancelled")),ao()}catch(c){ae(Ce(c))}finally{lt(!1)}}},[_,Ce,ye,Ge,ao,t]),Mh=(0,R.useCallback)(()=>{!Re||!A||_!==null||bn({nodeId:Re.id,title:A.title||Re.id,kind:"to"})},[_,bn,A,Re]),Dh=(0,R.useCallback)(()=>{if(!Re||!A||_!==null)return;let c=d.find(k=>k.data.kind==="start"),x=c?c.data:null;Jr(x?.input??""),eo(!0)},[_,d,A,Re]),Zc=(0,R.useCallback)(()=>eo(!1),[]),Ph=(0,R.useCallback)(()=>{!Re||!A||(eo(!1),bn({nodeId:Re.id,title:A.title||Re.id,kind:"single"},Bo))},[bn,A,Re,Bo]);(0,R.useEffect)(()=>{if(!zo)return;let c=x=>{x.key==="Escape"&&eo(!1)};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[zo]);let Qc=(0,R.useCallback)(()=>{Rn.current?.abort()},[]),_a=(0,R.useCallback)(async()=>{Qr(!0),ti(null);try{let c=await Fe("monitor",{limit:20},3e4);ha(c)}catch(c){ti(Ce(c))}finally{Qr(!1)}},[Ce]),Lh=(0,R.useCallback)(()=>{Ko(!0),_a()},[_a]),eu=(0,R.useCallback)(()=>{Ko(!1)},[]);(0,R.useEffect)(()=>{if(!Uo)return;let c=x=>{x.key==="Escape"&&Ko(!1)};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[Uo]);let ki=(0,R.useCallback)(async c=>{oo(!0),Ve(null);try{let x=await Fe("knowledge-get",{id:c},3e4);no(x.base)}catch(x){Ve(Ce(x)),no(null)}finally{oo(!1)}},[Ce]),Tt=(0,R.useCallback)(async c=>{ii(!0),Ve(null);try{let k=(await Fe("knowledge-list",{},3e4)).bases??[];ga(k),ui(k);let N=c&&k.some(M=>M.id===c)?c:k[0]?.id??null;oi(N),gn(null),N?await ki(N):(no(null),oo(!1))}catch(x){Ve(Ce(x))}finally{ii(!1)}},[Ce,ki]);(0,R.useEffect)(()=>{if(!v||!y||A?.kind!=="knowledge-retrieval")return;let c=!0;return Fe("knowledge-list",{},3e4).then(x=>{c&&ui(x.bases??[])}).catch(()=>{}),()=>{c=!1}},[v,y,A?.kind]);let tu=(0,R.useCallback)(()=>{Yo(!0),Ve(null),gn(null),Tt()},[Tt]),nu=(0,R.useCallback)(()=>Yo(!1),[]),Rh=(0,R.useCallback)(c=>{oi(c),gn(null),Ve(null),ki(c)},[ki]);(0,R.useEffect)(()=>{if(!qo)return;let c=x=>{x.key==="Escape"&&Yo(!1)};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[qo]);let $h=(0,R.useCallback)(async()=>{if(qe)return;let c=Go.trim();if(c===""){Ve(t("kb.nameRequired"));return}mt("create"),Ve(null);try{let x=await Fe("knowledge-create",{name:c,description:Wo.trim()},3e4);ai(""),li(""),await Tt(x.base.id)}catch(x){Ve(Ce(x))}finally{mt(null)}},[Ce,qe,Wo,Go,Tt,t]),Hh=(0,R.useCallback)(async()=>{if(!(!$e||qe)&&window.confirm(t("kb.kbDeleteConfirm"))){mt("delete-kb"),Ve(null);try{await Fe("knowledge-delete",{id:$e.id},3e4),no(null),gn(null),await Tt()}catch(c){Ve(Ce(c))}finally{mt(null)}}},[Ce,qe,$e,Tt,t]),Vh=(0,R.useCallback)(async()=>{if(!$e||qe)return;let c=Xo.trim();if(c===""){Ve(t("kb.textRequired"));return}mt("add-doc"),Ve(null);try{await Fe("knowledge-add-doc",{kbId:$e.id,title:ro.trim(),text:c},6e4),Jo(""),Zo(""),await Tt($e.id)}catch(x){Ve(Ce(x))}finally{mt(null)}},[Ce,qe,$e,Xo,ro,Tt,t]),Fh=(0,R.useCallback)(async c=>{let x=c.target.files?.[0];if(c.target.value="",!!x){Ve(null);try{let k=await x.text();if(k.trim()===""){Ve(t("kb.fileEmpty"));return}if(k.length>3e5){Ve(t("kb.fileTooLarge"));return}Jo(N=>N.trim()!==""?N:x.name.replace(/\.[^.]+$/,"").slice(0,120)),Zo(k)}catch{Ve(t("kb.fileReadFailed"))}}},[t]),zh=(0,R.useCallback)(async c=>{if(!(!$e||qe)&&window.confirm(t("kb.docDeleteConfirm"))){mt("delete-doc"),Ve(null);try{await Fe("knowledge-delete-doc",{kbId:$e.id,docId:c},3e4),await Tt($e.id)}catch(x){Ve(Ce(x))}finally{mt(null)}}},[Ce,qe,$e,Tt,t]),Bh=(0,R.useCallback)(async()=>{if(!$e||qe)return;let c=Qo.trim();if(c===""){Ve(t("kb.queryRequired"));return}mt("query"),Ve(null);try{let x=Math.min(10,Math.max(1,Math.round(Number(er)||3))),k=await Fe("knowledge-query",{kbId:$e.id,query:c,topK:x},6e4);gn(k.result)}catch(x){Ve(Ce(x))}finally{mt(null)}},[Ce,qe,$e,Qo,er,t]);(0,R.useEffect)(()=>{Bt&&di.current?.scrollIntoView({block:"nearest",behavior:"smooth"})},[Bt]);let jh=(0,R.useCallback)(c=>{if(Je(!1),pe(null),Pn(null),ct({}),nn(c.id),Le(`${t("run.historyView")} \xB7 ${aa(c.startedAt)}`),c.status==="success"&&c.result)Se(c.result),ae(null);else{Se(null);let x=c.error?.message??t("run.historyFailed");ae(c.error?.code?`${x}\uFF08${c.error.code}\uFF09`:x)}},[t]),Uh=(0,R.useCallback)(async()=>{if(!ft&&window.confirm(t("run.clearHistoryConfirm"))){vt(!0);try{let c=await Fe("run-history",{id:l,limit:20,clear:!0},3e4);yt(c.runs??[]),Je(!1),nn(null)}catch(c){ae(Ce(c))}finally{vt(!1)}}},[l,Ce,ft,t]),Kh=(0,R.useCallback)(async c=>{let x=c.target.value;if(!(x===l||_!==null)&&!(D&&!window.confirm(t("toolbar.switchConfirm")))){I("load"),ae(null),Le(t("status.loading"));try{let k=await Fe("bootstrap",{id:x},6e4);Qe(k.workflow),a(k.apps??i),u(k.activeId??x),ne(k.savedAt),ee(k.model),T(k.models??[]),$(k.tools??[]),ge(k.warning??null),O(!1),Le("")}catch(k){ae(Ce(k)),Le("")}finally{I(null)}}},[i,Qe,_,l,D,Ce,t]),qh=(0,R.useCallback)(async()=>{if(_===null&&!(D&&!window.confirm(t("toolbar.switchConfirm")))){I("load"),ae(null);try{let c=await Fe("create",{name:t("toolbar.untitled")},6e4);Qe(c.workflow),a(c.apps),u(c.id),ne(c.savedAt),ge(null),O(!1),Le("")}catch(c){ae(Ce(c))}finally{I(null)}}},[Qe,_,D,Ce,t]),Yh=(0,R.useCallback)(async()=>{if(_===null&&!(D&&!window.confirm(t("toolbar.duplicateConfirm")))){I("load"),ae(null);try{let c=await Fe("duplicate",{id:l},6e4);Qe(c.workflow),a(c.apps),u(c.id),ne(c.savedAt),ge(null),O(!1),Le("")}catch(c){ae(Ce(c))}finally{I(null)}}},[Qe,_,l,D,Ce,t]),Gh=(0,R.useCallback)(async()=>{if(_===null&&window.confirm(t("toolbar.deleteConfirm"))){I("load"),ae(null);try{let c=await Fe("delete",{id:l},6e4);Qe(c.workflow),a(c.apps),u(c.activeId),ne(c.savedAt),ge(c.warning??null),O(!1),Le("")}catch(c){ae(Ce(c))}finally{I(null)}}},[Qe,_,l,Ce,t]),Wh=(0,R.useCallback)(async c=>{let x=c.target.files?.[0];if(c.target.value="",!(!x||_!==null)&&!(D&&!window.confirm(t("toolbar.importConfirm")))){I("load"),ae(null);try{let k=await x.text(),N;try{N=il(k)}catch(E){throw new Error(`DSL \u6587\u4EF6\u4E0D\u662F\u5408\u6CD5 YAML/JSON\uFF1A${E instanceof Error?E.message:String(E)}`)}let M=await Fe("import-dsl",{dsl:N},6e4);Qe(M.workflow),a(E=>E.map(P=>P.id===l?{...P,name:M.workflow.app.name}:P)),ge(M.warnings&&M.warnings.length>0?M.warnings.join("\uFF1B"):null),O(!0),Le(t("toolbar.imported"))}catch(k){ae(Ce(k)),Le("")}finally{I(null)}}},[Qe,_,l,D,Ce,t]),Jh=(0,R.useCallback)(async()=>{if(_===null){I("save"),ae(null);try{let c=await Fe("export-dsl",{workflow:so(),saveToFile:!0},6e4);ge(c.warnings&&c.warnings.length>0?c.warnings.join("\uFF1B"):null),Le(c.path?`${t("toolbar.exported")} \u2192 ${c.path}`:t("toolbar.exported"))}catch(c){ae(Ce(c)),Le("")}finally{I(null)}}},[_,Ce,t,so]);(0,R.useEffect)(()=>{if(!v)return;let c=da(o,d,p,g),x=Ct.current;if(!(x.current&&Fo(c)===Fo(x.current)))return it.current!==null&&window.clearTimeout(it.current),it.current=window.setTimeout(()=>{it.current=null;let k=da(o,d,p,g),N=Ct.current;if(!N.current){N.current=k,$n(M=>M+1);return}Fo(k)!==Fo(N.current)&&(N.past=[...N.past.slice(-49),N.current],N.future=[],N.current=k,$n(M=>M+1))},350),()=>{it.current!==null&&(window.clearTimeout(it.current),it.current=null)}},[g,o,d,p,v]);let Si=(0,R.useCallback)(()=>{it.current!==null&&(window.clearTimeout(it.current),it.current=null);let c=da(o,d,p,g),x=Ct.current;if(!x.current){x.current=c;return}Fo(c)!==Fo(x.current)&&(x.past=[...x.past.slice(-49),x.current],x.future=[],x.current=c)},[g,o,d,p]),Ni=(0,R.useCallback)(c=>{r(c.name),f(c.nodes.map(x=>({id:x.id,type:x.type,position:{x:x.position.x,y:x.position.y},data:JSON.parse(JSON.stringify(x.data??{})),...x.containerId?{containerId:x.containerId}:{}}))),h(c.edges.map(x=>{let k=ua(x.sourceHandle);return{...x,...k?{style:k}:{}}})),w(JSON.parse(JSON.stringify(c.environmentVariables??[]))),C(null),O(!0),ae(null)},[h,f]),Ea=(0,R.useCallback)(()=>{if(_!==null)return;Si();let c=Ct.current;if(c.past.length===0)return;let x=c.past[c.past.length-1];c.past=c.past.slice(0,-1),c.current&&(c.future=[c.current,...c.future].slice(0,50)),c.current=x,Ni(x),$n(k=>k+1)},[Ni,_,Si]),Ca=(0,R.useCallback)(()=>{if(_!==null)return;Si();let c=Ct.current;if(c.future.length===0)return;let x=c.future[0];c.future=c.future.slice(1),c.current&&(c.past=[...c.past.slice(-49),c.current]),c.current=x,Ni(x),$n(k=>k+1)},[Ni,_,Si]);(0,R.useEffect)(()=>{let c=x=>{if(!v||_!==null)return;let k=x.target,N=k?.tagName?.toLowerCase();if(N==="input"||N==="textarea"||N==="select"||k?.isContentEditable===!0||!(x.ctrlKey||x.metaKey))return;let M=x.key.toLowerCase();M==="z"&&!x.shiftKey?(x.preventDefault(),Ea()):(M==="z"&&x.shiftKey||M==="y")&&(x.preventDefault(),Ca())};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[_,v,Ca,Ea]);let Xh=()=>{if(!ye)return null;let c=ye.formContent.replace(/\{\{\s*#\s*\$output\.([A-Za-z_][A-Za-z0-9_]{0,29})\s*#\s*\}\}/g,(N,M)=>`\u3014${M}\u3015`),x=ye.expiresAt;try{x=new Date(ye.expiresAt).toLocaleString()}catch{}let k=_!==null||Ge;return(0,s.jsxs)("section",{className:"wfc-human-form","aria-label":t("run.humanTitle"),children:[(0,s.jsxs)("div",{className:"wfc-human-form-head",children:[(0,s.jsxs)("div",{className:"wfc-human-form-titles",children:[(0,s.jsxs)("strong",{children:[t("run.humanTitle")," \xB7 ",ye.nodeTitle]}),(0,s.jsxs)("span",{className:"wfc-human-form-meta",children:[t("run.humanExpires")," ",x,bt>1?` \xB7 ${t("run.humanPending")} ${bt}`:""]})]}),(0,s.jsx)("span",{className:"wfc-human-form-snapshot",children:t("run.humanSnapshot")})]}),(0,s.jsx)("p",{className:"wfc-human-form-hint",children:t("run.humanHint")}),c.trim()!==""&&(0,s.jsx)("pre",{className:"wfc-human-form-content",children:c}),ye.inputs.length===0?(0,s.jsx)("div",{className:"wfc-human-form-empty",children:t("run.humanNoFields")}):(0,s.jsx)("div",{className:"wfc-human-form-fields",children:ye.inputs.map(N=>(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:N.name}),N.type==="paragraph"&&(0,s.jsx)("textarea",{rows:2,value:Te[N.name]??"",onChange:M=>Pe(E=>({...E,[N.name]:M.target.value})),disabled:Ge}),N.type==="select"&&(0,s.jsxs)("select",{value:Te[N.name]??"",onChange:M=>Pe(E=>({...E,[N.name]:M.target.value})),disabled:Ge,children:[(0,s.jsx)("option",{value:"",children:t("run.humanSelectPlaceholder")}),(N.options??[]).map(M=>(0,s.jsx)("option",{value:M,children:M},M))]}),N.type==="file"&&(0,s.jsx)("input",{value:Te[N.name]??"",onChange:M=>Pe(E=>({...E,[N.name]:M.target.value})),placeholder:t("run.humanFilePlaceholder"),disabled:Ge,spellCheck:!1}),N.type==="file-list"&&(0,s.jsx)("textarea",{rows:2,value:Te[N.name]??"",onChange:M=>Pe(E=>({...E,[N.name]:M.target.value})),placeholder:t("run.humanFileListPlaceholder"),disabled:Ge,spellCheck:!1})]},N.name))}),(0,s.jsxs)("div",{className:"wfc-human-form-actions",children:[ye.actions.length===0&&(0,s.jsx)("span",{className:"wfc-human-form-noaction",children:t("run.humanNoActions")}),ye.actions.map(N=>(0,s.jsx)("button",{type:"button",className:`wfc-btn wfc-human-action is-${N.buttonStyle??"default"}`,onClick:()=>Ah(N.id),disabled:k,children:N.title},N.id)),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>{Oh()},disabled:k,children:t("run.humanCancel")})]})]})},ou=V?`${t("toolbar.saved")} ${(()=>{try{return new Date(V).toLocaleTimeString()}catch{return""}})()}`:"",Zh=[{key:"basic",title:t("palette.section.basic"),items:[{kind:"start",label:t("palette.start"),desc:t("palette.startDesc"),glyph:"\u25B6"},{kind:"end",label:t("palette.end"),desc:t("palette.endDesc"),glyph:"\u25A0"},{kind:"answer",label:t("palette.answer"),desc:t("palette.answerDesc"),glyph:"ANS"}]},{key:"model",title:t("palette.section.model"),items:[{kind:"llm",label:t("palette.llm"),desc:t("palette.llmDesc"),glyph:"AI"},{kind:"agent",label:t("palette.agent"),desc:t("palette.agentDesc"),glyph:"AG"},{kind:"tool",label:t("palette.tool"),desc:t("palette.toolDesc"),glyph:"TOOL"},{kind:"question-classifier",label:t("palette.questionClassifier"),desc:t("palette.questionClassifierDesc"),glyph:"QC"}]},{key:"logic",title:t("palette.section.logic"),items:[{kind:"template-transform",label:t("palette.template"),desc:t("palette.templateDesc"),glyph:"{ }"},{kind:"if-else",label:t("palette.ifElse"),desc:t("palette.ifElseDesc"),glyph:"IF"},{kind:"iteration",label:t("palette.iteration"),desc:t("palette.iterationDesc"),glyph:"ITER"},{kind:"loop",label:t("palette.loop"),desc:t("palette.loopDesc"),glyph:"LOOP"},{kind:"human-input",label:t("palette.humanInput"),desc:t("palette.humanInputDesc"),glyph:"HUMAN"},{kind:"variable-assigner",label:t("palette.assigner"),desc:t("palette.assignerDesc"),glyph:"VAR"},{kind:"variable-aggregator",label:t("palette.aggregator"),desc:t("palette.aggregatorDesc"),glyph:"AGG"},{kind:"document-extractor",label:t("palette.documentExtractor"),desc:t("palette.documentExtractorDesc"),glyph:"DOC"},{kind:"list-operator",label:t("palette.listOperator"),desc:t("palette.listOperatorDesc"),glyph:"LIST"},{kind:"parameter-extractor",label:t("palette.parameterExtractor"),desc:t("palette.parameterExtractorDesc"),glyph:"PE"}]},{key:"knowledge",title:t("palette.section.knowledge"),items:[{kind:"knowledge-retrieval",label:t("palette.knowledge"),desc:t("palette.knowledgeDesc"),glyph:"KB"}]},{key:"code",title:t("palette.section.code"),items:[{kind:"code",label:t("palette.code"),desc:t("palette.codeDesc"),glyph:"</>"},{kind:"http",label:t("palette.http"),desc:t("palette.httpDesc"),glyph:"HTTP"}]}];return(0,s.jsxs)("div",{className:"workflow-canvas",children:[(0,s.jsxs)("header",{className:"wfc-toolbar",children:[(0,s.jsxs)("div",{className:"wfc-brand",children:[(0,s.jsx)("span",{className:"wfc-brand-mark","aria-hidden":"true",children:"W"}),(0,s.jsx)("span",{children:t("brand")}),(0,s.jsx)("span",{className:"wfc-brand-sub",children:t("brandSub")})]}),(0,s.jsxs)("select",{className:"wfc-app-select",value:l,onChange:Kh,disabled:_!==null||i.length===0,"aria-label":t("toolbar.apps"),title:t("toolbar.apps"),children:[i.length===0&&(0,s.jsx)("option",{value:l,children:t("toolbar.loading")}),i.map(c=>(0,s.jsx)("option",{value:c.id,children:c.name},c.id))]}),(0,s.jsx)("input",{className:"wfc-name",value:o,onChange:c=>{r(c.target.value),Ie()},placeholder:t("toolbar.untitled"),"aria-label":t("toolbar.untitled"),spellCheck:!1}),(0,s.jsx)("span",{className:"wfc-toolbar-spacer"}),(0,s.jsx)("span",{className:"wfc-status",title:ou||void 0,children:_==="load"?t("toolbar.loading"):D?t("toolbar.dirty"):ou||t("toolbar.default")}),(0,s.jsx)("input",{ref:nr,type:"file",accept:".yml,.yaml,.json",style:{display:"none"},onChange:Wh}),(0,s.jsxs)("div",{className:"wfc-history",children:[(0,s.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:Ea,disabled:_!==null||!v||Ct.current.past.length===0,title:`${t("toolbar.undo")} (Ctrl+Z)`,"aria-label":t("toolbar.undo"),children:(0,s.jsx)("span",{"aria-hidden":"true",children:"\u21B6"})}),(0,s.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:Ca,disabled:_!==null||!v||Ct.current.future.length===0,title:`${t("toolbar.redo")} (Ctrl+Shift+Z / Ctrl+Y)`,"aria-label":t("toolbar.redo"),children:(0,s.jsx)("span",{"aria-hidden":"true",children:"\u21B7"})})]}),(0,s.jsxs)("div",{className:"wfc-toolbar-actions",children:[(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>nr.current?.click(),disabled:_!==null||!v,children:t("toolbar.import")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:Jh,disabled:_!==null||!v,children:t("toolbar.export")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:qh,disabled:_!==null||!v,children:t("toolbar.new")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:Yh,disabled:_!==null||!v,children:t("toolbar.duplicate")}),(0,s.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Gh,disabled:_!==null||!v,children:t("toolbar.delete")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:Th,disabled:_!==null,children:t("toolbar.reload")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:Ch,disabled:_!==null||!v,children:t("toolbar.save")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:Lh,disabled:_!==null||!v,children:t("toolbar.monitor")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:tu,disabled:_!==null||!v,children:t("toolbar.knowledge")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:xa,disabled:_!==null||!v,title:t("toolbar.modelVarsTitle"),children:t("toolbar.modelVars")}),_==="run"?(0,s.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Qc,children:t("toolbar.stop")}):(0,s.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:Ih,disabled:_!==null||!v,children:t("toolbar.run")})]})]}),Ne&&(0,s.jsx)("div",{className:"wfc-banner is-warning",role:"status",children:Ne}),(0,s.jsxs)("div",{className:"wfc-main",children:[(0,s.jsxs)("aside",{className:"wfc-palette","aria-label":t("palette.title"),children:[(0,s.jsx)("div",{className:"wfc-section-title",children:t("palette.title")}),Zh.map(c=>(0,s.jsxs)(R.default.Fragment,{children:[(0,s.jsx)("div",{className:"wfc-section-title wfc-palette-section-title",children:c.title}),c.items.map(x=>(0,s.jsxs)("div",{className:`wfc-palette-item wfc-palette-${x.kind}`,draggable:!0,role:"button",tabIndex:0,onDragStart:k=>{k.dataTransfer.setData(Fm,x.kind),k.dataTransfer.effectAllowed="move"},onClick:()=>zc(x.kind),onKeyDown:k=>{(k.key==="Enter"||k.key===" ")&&(k.preventDefault(),zc(x.kind))},title:`${x.desc} \xB7 ${t("palette.clickHint")}`,children:[(0,s.jsx)("span",{className:"wfc-palette-glyph","aria-hidden":"true",children:x.glyph}),(0,s.jsxs)("span",{className:"wfc-palette-text",children:[(0,s.jsx)("strong",{children:x.label}),(0,s.jsx)("small",{children:x.desc})]})]},x.kind))]},c.key)),(0,s.jsx)("p",{className:"wfc-palette-hint",children:t("palette.hint")})]}),(0,s.jsx)("div",{className:"wfc-canvas",onDragOver:nh,onDrop:th,"data-testid":"workflow-canvas-canvas",children:(0,s.jsx)(Gm.Provider,{value:fa,children:(0,s.jsxs)(dm,{nodes:oh,edges:p,nodeTypes:Xm,onNodesChange:va,onEdgesChange:mi,onConnect:eh,onNodeClick:(c,x)=>C(x.id),onPaneClick:()=>C(null),onNodesDelete:c=>{ir(c.map(x=>String(x.id)),null)},fitView:!0,fitViewOptions:{padding:.25},minZoom:.2,maxZoom:1.8,deleteKeyCode:["Backspace","Delete"],defaultEdgeOptions:{type:"default"},colorMode:"system",children:[(0,s.jsx)(gm,{color:"var(--dsw-alias-border-l2)",gap:18,size:1}),(0,s.jsx)(bm,{showInteractive:!1})]})})}),(0,s.jsxs)("aside",{className:"wfc-inspector","aria-label":t("inspector.title"),children:[(0,s.jsx)("div",{className:"wfc-section-title",children:t("inspector.title")}),Re&&A?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("div",{className:"wfc-inspector-head",children:[(0,s.jsx)("span",{className:`wfc-kind-pill wfc-kind-${A.kind}`,children:A.kind.toUpperCase()}),(0,s.jsxs)("span",{className:"wfc-inspector-head-actions",children:[!Re.containerId&&A.kind!=="human-input"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:Mh,disabled:_!==null||!v,title:t("inspector.runToHint"),children:["\u25B6 ",t("inspector.runTo")]}),(0,s.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:Dh,disabled:_!==null||!v,title:t("inspector.runSingleHint"),children:["\u25B6 ",t("inspector.runSingle")]})]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:Eh,children:t("inspector.delete")})]})]}),Re.containerId&&(0,s.jsxs)("div",{className:"wfc-iteration-child-bar",children:[(0,s.jsxs)("button",{className:"wfc-btn",type:"button",onClick:()=>C(Re.containerId??null),children:["\u2190 ",t(wn?.kind==="loop"?"inspector.loopBack":"inspector.iterationBack"),wn?.title?`\u300C${wn.title}\u300D`:""]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t(wn?.kind==="loop"?"inspector.loopChildHint":"inspector.iterationChildHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.titleField")}),(0,s.jsx)("input",{value:A.title,onChange:c=>ie({title:c.target.value}),maxLength:200})]}),(0,s.jsxs)("div",{className:"wfc-node-id",children:[t("inspector.nodeId"),": ",(0,s.jsx)("code",{children:Re.id})]}),A.kind==="start"&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.input")}),(0,s.jsx)("textarea",{value:A.input??"",onChange:c=>ie({input:c.target.value}),rows:5,placeholder:t("run.defaultInput")})]}),A.kind==="llm"&&(0,s.jsxs)(s.Fragment,{children:[vh(),ch(),Na(),Sa(),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.temperature")}),(0,s.jsx)("input",{type:"number",min:0,max:2,step:.1,value:A.temperature??"",onChange:c=>ie({temperature:c.target.value===""?void 0:Number(c.target.value)}),disabled:tt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,s.jsx)("input",{value:A.reasoningEffort??"",onChange:c=>ie({reasoningEffort:c.target.value===""?void 0:c.target.value}),disabled:tt?.value.completionParams!==void 0,placeholder:"off / low / high / max",spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.maxTokens")}),(0,s.jsx)("input",{type:"number",min:1,step:1,value:A.maxTokens??"",onChange:c=>{let x=c.target.value;if(x===""){ie({maxTokens:void 0});return}let k=Number(x);ie({maxTokens:Number.isFinite(k)?k:void 0})},disabled:tt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),tt?.value.completionParams!==void 0&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableParamsOverrideHint")}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:A.separateReasoning===!0,onChange:c=>ie({separateReasoning:c.target.checked?!0:void 0})}),(0,s.jsx)("span",{children:t("inspector.separateReasoning")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.separateReasoningHint")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.llmParamsHint")}),kh(),(0,s.jsxs)("div",{className:"wfc-model-note",children:[(0,s.jsx)("span",{children:t("inspector.model")}),(0,s.jsx)("strong",{children:tt?`${tt.value.provider} / ${tt.value.model}`:A.provider&&A.model?`${A.provider} / ${A.model}`:K?`${K.provider} / ${K.model}${K.reasoningEffort?` \xB7 ${K.reasoningEffort}`:""}`:t("inspector.modelNone")}),!tt&&!A.provider&&K&&(0,s.jsx)("small",{children:t("inspector.modelDefault")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),A.kind==="question-classifier"&&dh(),A.kind==="parameter-extractor"&&ph(),A.kind==="variable-aggregator"&&fh(),A.kind==="document-extractor"&&mh(),A.kind==="list-operator"&&hh(),A.kind==="iteration"&&gh(),A.kind==="loop"&&wh(),A.kind==="human-input"&&bh(),A.kind==="loop-end"&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.loopEndHint")}),A.kind==="template-transform"&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.template")}),(0,s.jsx)("textarea",{value:A.template??"",onChange:c=>ie({template:c.target.value}),rows:8,placeholder:"{{input}}"}),(0,s.jsx)("small",{children:t("inspector.templateHint")})]}),A.kind==="if-else"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.ifElseHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.logic")}),(0,s.jsxs)("select",{value:A.logic??"and",onChange:c=>ie({logic:c.target.value==="or"?"or":"and"}),children:[(0,s.jsx)("option",{value:"and",children:t("inspector.logicAnd")}),(0,s.jsx)("option",{value:"or",children:t("inspector.logicOr")})]})]}),(A.conditions??[]).map((c,x)=>(0,s.jsxs)("div",{className:"wfc-condition",children:[(0,s.jsxs)("div",{className:"wfc-condition-head",children:[(0,s.jsxs)("span",{children:[t("inspector.condition")," ",x+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>rr(k=>k.filter((N,M)=>M!==x)),children:t("inspector.remove")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.conditionLeft")}),(0,s.jsx)("input",{value:c.left,onChange:k=>rr(N=>N.map((M,E)=>E===x?{...M,left:k.target.value}:M)),placeholder:"{{input}}"})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.conditionOperator")}),(0,s.jsx)("select",{value:c.operator,onChange:k=>rr(N=>N.map((M,E)=>E===x?{...M,operator:k.target.value}:M)),children:Nc.map(k=>(0,s.jsx)("option",{value:k,children:t(`operator.${k}`)},k))})]}),c.operator!=="isEmpty"&&c.operator!=="isNotEmpty"&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.conditionRight")}),(0,s.jsx)("input",{value:c.right,onChange:k=>rr(N=>N.map((M,E)=>E===x?{...M,right:k.target.value}:M)),placeholder:"value"})]})]},x)),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>rr(c=>[...c,{left:"{{input}}",operator:"contains",right:""}]),children:t("inspector.addCondition")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),A.kind==="variable-assigner"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.assignerHint")}),(A.assignments??[]).map((c,x)=>(0,s.jsxs)("div",{className:"wfc-condition",children:[(0,s.jsxs)("div",{className:"wfc-condition-head",children:[(0,s.jsxs)("span",{children:[t("inspector.assignments")," ",x+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>wi(k=>k.filter((N,M)=>M!==x)),children:t("inspector.remove")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.assignmentName")}),(0,s.jsx)("input",{value:c.name,onChange:k=>wi(N=>N.map((M,E)=>E===x?{...M,name:k.target.value}:M)),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.assignmentValue")}),(0,s.jsx)("input",{value:c.value,onChange:k=>wi(N=>N.map((M,E)=>E===x?{...M,value:k.target.value}:M)),placeholder:"{{input}}"})]})]},x)),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>wi(c=>[...c,{name:`var${c.length+1}`,value:"{{input}}"}]),children:t("inspector.addAssignment")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),(A.kind==="agent"||A.kind==="tool")&&(0,s.jsxs)(s.Fragment,{children:[A.kind==="tool"&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.toolBridgeHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.agentTask")}),(0,s.jsx)("textarea",{value:A.prompt??"",onChange:c=>ie({prompt:c.target.value}),rows:6,placeholder:"{{input}}"}),(0,s.jsx)("small",{children:t("inspector.agentTaskHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.systemPrompt")}),(0,s.jsx)("textarea",{value:A.systemPrompt??"",onChange:c=>ie({systemPrompt:c.target.value}),rows:4,placeholder:"You are a helpful coding agent."})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.agentPreset")}),(0,s.jsx)("input",{value:A.presetId??"",onChange:c=>ie({presetId:c.target.value}),placeholder:"standard",spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.agentPresetHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.agentCwd")}),(0,s.jsx)("input",{value:A.cwd??"",onChange:c=>ie({cwd:c.target.value}),placeholder:"F:\\\\path\\\\to\\\\repo",spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.agentCwdHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.agentTimeout")}),(0,s.jsx)("input",{type:"number",min:1e3,max:6e5,step:1e3,value:A.timeoutMs??18e4,onChange:c=>ie({timeoutMs:Number(c.target.value)||void 0})})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.agentMaxSteps")}),(0,s.jsx)("input",{type:"number",min:1,max:1e3,step:1,value:A.maxSteps??"",onChange:c=>ie({maxSteps:c.target.value===""?void 0:Number(c.target.value)}),placeholder:"\u2014"})]}),qc(),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,s.jsx)("input",{value:A.reasoningEffort??"",onChange:c=>ie({reasoningEffort:c.target.value===""?void 0:c.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,s.jsxs)("div",{className:"wfc-model-note",children:[(0,s.jsx)("span",{children:t("inspector.model")}),(0,s.jsx)("strong",{children:A.provider&&A.model?`${A.provider} / ${A.model}`:K?`${K.provider} / ${K.model}${K.reasoningEffort?` \xB7 ${K.reasoningEffort}`:""}`:t("inspector.modelNone")}),(0,s.jsx)("small",{children:t(A.kind==="tool"?"inspector.toolModelNote":"inspector.agentModelNote")})]}),A.kind==="tool"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.toolHints")}),(0,s.jsx)(Um,{value:A.allowedTools??[],onChange:c=>ie({allowedTools:c}),ariaLabel:t("inspector.toolHints"),placeholder:"pwsh, read"}),(0,s.jsx)("small",{children:t("inspector.toolHintsHint")})]}),L.length>0?(0,s.jsxs)("div",{className:"wfc-tool-catalog",children:[(0,s.jsx)("span",{children:t("inspector.toolCatalog")}),(0,s.jsx)("div",{className:"wfc-tool-chips",children:L.slice(0,24).map(c=>{let x=(A.allowedTools??[]).includes(c.name);return(0,s.jsxs)("button",{type:"button",className:`wfc-tool-chip${x?" is-active":""}`,"aria-pressed":x,title:c.description||c.name,onClick:()=>{let k=A.allowedTools??[];ie({allowedTools:x?k.filter(N=>N!==c.name):[...k,c.name].slice(0,50)})},children:[x?"\u2713 ":"+ ",c.name]},c.name)})}),L.length>24&&(0,s.jsxs)("small",{children:["+",L.length-24]}),(0,s.jsx)("small",{children:t("inspector.toolCatalogHint")})]}):(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.toolCatalogEmpty")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t(A.kind==="tool"?"inspector.toolHint":"inspector.agentHint")}),A.kind==="tool"&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.toolOutputHint")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),A.kind==="code"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.language")}),(0,s.jsxs)("select",{value:A.language??"python",onChange:c=>ie({language:c.target.value==="javascript"?"javascript":"python"}),children:[(0,s.jsx)("option",{value:"python",children:"Python"}),(0,s.jsx)("option",{value:"javascript",children:"JavaScript"})]})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.code")}),(0,s.jsx)("textarea",{className:"wfc-code-input",value:A.code??"",onChange:c=>ie({code:c.target.value}),rows:14,spellCheck:!1,placeholder:`def main(inputs):
    return {"text": inputs.get("input", "")}`})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.codeHint")})]}),A.kind==="http"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.method")}),(0,s.jsx)("select",{value:A.method??"GET",onChange:c=>ie({method:c.target.value}),children:Lm.map(c=>(0,s.jsx)("option",{value:c,children:c},c))})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.url")}),(0,s.jsx)("input",{value:A.url??"",onChange:c=>ie({url:c.target.value}),placeholder:"https://example.com/api",spellCheck:!1})]}),(A.headers??[]).map((c,x)=>(0,s.jsxs)("div",{className:"wfc-condition",children:[(0,s.jsxs)("div",{className:"wfc-condition-head",children:[(0,s.jsxs)("span",{children:[t("inspector.headers")," ",x+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>bi(k=>k.filter((N,M)=>M!==x)),children:t("inspector.remove")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.headerName")}),(0,s.jsx)("input",{value:c.name,onChange:k=>bi(N=>N.map((M,E)=>E===x?{...M,name:k.target.value}:M)),placeholder:"Authorization",spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.headerValue")}),(0,s.jsx)("input",{value:c.value,onChange:k=>bi(N=>N.map((M,E)=>E===x?{...M,value:k.target.value}:M)),placeholder:"Bearer {{#vars.token#}}",spellCheck:!1})]})]},x)),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>bi(c=>[...c,{name:"",value:""}]),children:t("inspector.addHeader")}),(A.method??"GET")!=="GET"&&(A.method??"GET")!=="HEAD"&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.body")}),(0,s.jsx)("textarea",{value:A.body??"",onChange:c=>ie({body:c.target.value}),rows:5,placeholder:'{"key": "{{input}}"}',spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.timeout")}),(0,s.jsx)("input",{type:"number",min:1e3,max:12e4,step:1e3,value:A.timeoutMs??3e4,onChange:c=>ie({timeoutMs:Number(c.target.value)||void 0})})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.httpHint")})]}),gi.length>0&&(0,s.jsxs)("details",{className:"wfc-vars",children:[(0,s.jsxs)("summary",{children:[t("inspector.vars")," (",gi.length,")"]}),(0,s.jsx)("div",{className:"wfc-vars-list",children:gi.map((c,x)=>(0,s.jsxs)("button",{className:"wfc-var-item",type:"button",onClick:()=>rh(c.ref),title:t("inspector.copyVar"),children:[(0,s.jsx)("code",{children:c.ref}),(0,s.jsx)("span",{children:c.label})]},`${c.ref}-${x}`))})]}),A.kind==="knowledge-retrieval"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.knowledgeBase")}),(0,s.jsxs)("select",{value:A.knowledgeBaseId??"",onChange:c=>ie({knowledgeBaseId:c.target.value===""?void 0:c.target.value}),children:[(0,s.jsx)("option",{value:"",children:t("inspector.knowledgeNone")}),A.knowledgeBaseId&&!ci.some(c=>c.id===A.knowledgeBaseId)&&(0,s.jsx)("option",{value:A.knowledgeBaseId,children:A.knowledgeBaseId}),ci.map(c=>(0,s.jsxs)("option",{value:c.id,children:[c.name," (",c.documentCount," docs \xB7 ",c.chunkCount," ",t("kb.chunks"),")"]},c.id))]}),(0,s.jsx)("small",{children:t("inspector.knowledgeBaseHint")})]}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:tu,children:t("inspector.knowledgeManage")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.knowledgeQuery")}),(0,s.jsx)("textarea",{value:A.query??"",onChange:c=>ie({query:c.target.value}),rows:4,placeholder:"{{input}}"}),(0,s.jsx)("small",{children:t("inspector.knowledgeQueryHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.knowledgeTopK")}),(0,s.jsx)("input",{type:"number",min:1,max:10,step:1,value:A.topK??3,onChange:c=>ie({topK:c.target.value===""?void 0:Number(c.target.value)})})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.knowledgeThreshold")}),(0,s.jsx)("input",{type:"number",min:0,step:.1,value:A.scoreThreshold??0,onChange:c=>ie({scoreThreshold:c.target.value===""?void 0:Number(c.target.value)}),placeholder:"0"})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.knowledgeHint")})]}),A.kind==="answer"&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.answer")}),(0,s.jsx)("textarea",{value:A.answer??"",onChange:c=>ie({answer:c.target.value}),rows:6,placeholder:"{{input}}"}),(0,s.jsx)("small",{children:t("inspector.answerHint")})]}),A.kind==="end"&&uh(),Nh()]}):(0,s.jsx)("p",{className:"wfc-inspector-empty",children:t("inspector.empty")})]})]}),(0,s.jsxs)("footer",{className:`wfc-run${ye?" is-human":""}`,children:[(0,s.jsxs)("div",{className:"wfc-run-head",children:[(0,s.jsx)("span",{children:t(Ze?"run.historyTitle":"run.title")}),(0,s.jsxs)("span",{className:"wfc-run-head-actions",children:[tr&&!Ze&&(0,s.jsx)("span",{className:"wfc-run-status",children:tr}),_==="run"&&!Ze&&(0,s.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Qc,children:t("run.stop")}),Et.length>0&&(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Ze||xi(),Je(c=>!c)},disabled:_!==null,children:Ze?t("run.backToResult"):`${t("run.history")} (${Et.length})`}),Ze&&Et.length>0&&(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Uh()},disabled:ft,children:t("run.clearHistory")}),!Ze&&be&&(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Se(null),Le(""),nn(null),Pn(null),ct({})},children:t("run.clear")})]})]}),(0,s.jsxs)("div",{className:"wfc-run-scroll",children:[Z&&!Ze&&(0,s.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:Z}),!Ze&&Xh(),Ze?Et.length>0?(0,s.jsx)("div",{className:"wfc-history-list",children:Et.map(c=>(0,s.jsxs)("button",{type:"button",className:`wfc-history-item${tn===c.id?" is-active":""}`,onClick:()=>jh(c),title:qm(c),children:[(0,s.jsx)("span",{className:`wfc-history-status is-${c.status}`,children:c.status==="success"?t("run.historySuccess"):t("run.historyFailed")}),(0,s.jsx)("span",{className:"wfc-history-time",children:aa(c.startedAt)}),(0,s.jsxs)("span",{className:"wfc-history-ms",children:[c.ms," ms",c.source==="stream"?` \xB7 ${t("run.historyStream")}`:""]}),(0,s.jsx)("span",{className:"wfc-history-preview",children:qm(c)||t("run.empty")})]},c.id))}):(0,s.jsx)("div",{className:"wfc-run-empty",children:t("run.historyEmpty")}):be?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("div",{className:"wfc-run-output-label",children:on?`${t(on.kind==="single"?"run.singleOutput":"run.previewOutput")} \xB7 ${on.title}`:t("run.output")}),on&&(0,s.jsx)("div",{className:"wfc-preview-note",children:t(on.kind==="single"?"run.singleHint":"run.previewHint")}),(0,s.jsx)("div",{className:"wfc-run-output",children:be.output||t("run.empty")}),be.outputs&&Object.keys(be.outputs).length>0&&(0,s.jsxs)("div",{className:"wfc-run-outputs",children:[(0,s.jsx)("div",{className:"wfc-run-output-label",children:t("run.outputs")}),(0,s.jsx)("pre",{children:JSON.stringify(be.outputs,null,2)})]}),(()=>{let c=Array.from(new Set(be.steps.map(x=>x.fields?.citations?.trim()??"").filter(x=>x!=="")));return c.length>0?(0,s.jsxs)("div",{className:"wfc-run-citations",children:[(0,s.jsx)("span",{children:t("run.citations")}),(0,s.jsx)("div",{children:c.join(" \xB7 ")})]}):null})(),(0,s.jsx)("div",{className:"wfc-steps",children:be.steps.map((c,x)=>(0,s.jsxs)("details",{className:"wfc-step",children:[(0,s.jsxs)("summary",{children:[(0,s.jsx)("span",{className:`wfc-step-dot wfc-step-${c.nodeType}`}),(0,s.jsx)("span",{children:c.title}),(0,s.jsxs)("span",{className:"wfc-step-meta",children:[c.branch&&(0,s.jsx)("span",{className:`wfc-branch-chip is-${c.branch}`,children:c.branch==="true"?t("run.branchTrue"):t("run.branchFalse")}),c.route&&(0,s.jsx)("span",{className:"wfc-branch-chip is-route",title:t("run.classBranch"),children:c.route}),c.iterationId&&typeof c.iterationIndex=="number"&&(0,s.jsxs)("span",{className:"wfc-branch-chip is-iteration",children:[t("run.iterationItem")," ",c.iterationIndex+1,typeof c.iterationLength=="number"?`/${c.iterationLength}`:""]}),c.loopId&&typeof c.loopIndex=="number"&&(0,s.jsxs)("span",{className:"wfc-branch-chip is-loop",children:[t("run.loopItem")," ",c.loopIndex+1,typeof c.loopLength=="number"?`/${c.loopLength}`:""]}),c.nodeType==="parameter-extractor"&&c.fields?.__is_success==="0"&&(0,s.jsx)("span",{className:"wfc-branch-chip is-fallback-fail",title:c.fields.__reason??"",children:t("run.extractFailed")}),c.fallback==="default-value"&&(0,s.jsx)("span",{className:"wfc-branch-chip is-fallback-default",children:t("run.fallbackDefault")}),c.fallback==="fail-branch"&&(0,s.jsx)("span",{className:"wfc-branch-chip is-fallback-fail",children:t("run.fallbackFailBranch")}),(c.retries??0)>0&&(0,s.jsxs)("span",{className:"wfc-branch-chip is-retry",children:[t("run.retries")," ",c.retries]}),c.provider&&c.model?`${c.provider}/${c.model} \xB7 `:"",c.ms," ms"]})]}),(0,s.jsxs)("div",{className:"wfc-step-body",children:[(0,s.jsxs)("div",{children:[(0,s.jsx)("span",{children:"input"}),(0,s.jsx)("pre",{children:c.input||"\u2014"})]}),(0,s.jsxs)("div",{children:[(0,s.jsx)("span",{children:"output"}),(0,s.jsx)("pre",{children:c.output||"\u2014"})]}),c.fields?.citations&&(0,s.jsxs)("div",{children:[(0,s.jsx)("span",{children:t("run.citations")}),(0,s.jsx)("pre",{children:c.fields.citations})]}),c.fields&&Object.entries(c.fields).some(([k,N])=>k!=="citations"&&!(k==="reasoning_content"&&N===""))&&(0,s.jsxs)("div",{children:[(0,s.jsx)("span",{children:"fields"}),(0,s.jsx)("pre",{children:Object.entries(c.fields).filter(([k,N])=>k!=="citations"&&!(k==="reasoning_content"&&N==="")).map(([k,N])=>`${k}=${N}`).join(`
`)})]})]})]},`${c.nodeId}-${x}`))}),be.variables&&Object.keys(be.variables).length>0&&(0,s.jsxs)("div",{className:"wfc-usage",children:[t("run.variables"),": ",Object.entries(be.variables).map(([c,x])=>`${c}=${x}`).join(" \xB7 ")]}),be.usage&&(0,s.jsxs)("div",{className:"wfc-usage",children:["tokens: ",be.usage.inputTokens??0," in / ",be.usage.outputTokens??0," out"]})]}):de?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("div",{className:"wfc-run-output-label",children:[t("run.live"),jc&&(0,s.jsxs)("span",{className:"wfc-run-live-node",children:[" \xB7 ",jc.title]})]}),Kc&&(0,s.jsxs)("div",{className:"wfc-run-reasoning","aria-live":"polite",children:[(0,s.jsx)("div",{className:"wfc-run-reasoning-label",children:t("run.reasoning")}),(0,s.jsx)("pre",{children:Kc})]}),(0,s.jsx)("div",{className:"wfc-run-output wfc-run-live","aria-live":"polite",children:Uc?(0,s.jsxs)(s.Fragment,{children:[Uc,(0,s.jsx)("span",{className:"wfc-caret","aria-hidden":"true"})]}):(0,s.jsx)("span",{className:"wfc-run-waiting",children:t("run.liveWaiting")})}),(0,s.jsx)("div",{className:"wfc-live-nodes",children:de.nodes.map(c=>{let x=de.retries?.[c.nodeId];return(0,s.jsxs)("div",{className:`wfc-live-node is-${c.status}`,title:c.status==="running"&&x?x.message:void 0,children:[(0,s.jsx)("span",{className:`wfc-step-dot wfc-step-${c.nodeType}`}),(0,s.jsx)("span",{children:c.title}),(0,s.jsx)("span",{className:"wfc-live-state",children:c.status==="running"?x?`${t("run.retrying")} ${x.attempt}/${x.maxRetries}`:t("run.nodeRunning"):c.status==="error"?t("run.nodeError"):c.status==="waiting"?t("run.nodeWaiting"):t("run.nodeDone")})]},`${c.nodeId}-${c.index}`)})})]}):(0,s.jsx)("div",{className:"wfc-run-empty",children:Z?"":tr||t("run.hint")})]})]}),_h(),Uo&&(0,s.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:eu,children:(0,s.jsxs)("div",{className:"wfc-monitor",role:"dialog","aria-modal":"true","aria-label":t("monitor.title"),onClick:c=>c.stopPropagation(),children:[(0,s.jsxs)("div",{className:"wfc-monitor-head",children:[(0,s.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,s.jsx)("strong",{children:t("monitor.title")}),(0,s.jsxs)("span",{children:[t("monitor.subtitle")," \xB7 ",t("monitor.retention")]})]}),(0,s.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{_a()},disabled:Zr,children:t("monitor.refresh")}),(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:eu,children:t("monitor.close")})]})]}),(0,s.jsxs)("div",{className:"wfc-monitor-scroll",children:[ei&&(0,s.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:`${t("monitor.error")}\uFF1A${ei}`}),Zr&&!Be?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("monitor.loading")}):Be?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("div",{className:"wfc-monitor-cards",children:[(0,s.jsxs)("div",{className:"wfc-monitor-card",children:[(0,s.jsx)("span",{children:t("monitor.totalRuns")}),(0,s.jsx)("strong",{children:Be.totals.runs}),(0,s.jsxs)("small",{children:[t("monitor.success")," ",Be.totals.success," \xB7 ",t("monitor.failed")," ",Be.totals.error," \xB7 ",t("monitor.cancelled")," ",Be.totals.cancelled]})]}),(0,s.jsxs)("div",{className:"wfc-monitor-card",children:[(0,s.jsx)("span",{children:t("monitor.successRate")}),(0,s.jsx)("strong",{children:Km(Be.totals.successRate)}),(0,s.jsxs)("small",{children:[Be.totals.appsWithRuns," / ",Be.totals.apps," ",t("monitor.appsWithRuns")]})]}),(0,s.jsxs)("div",{className:"wfc-monitor-card",children:[(0,s.jsx)("span",{children:t("monitor.avgDuration")}),(0,s.jsx)("strong",{children:Be.totals.avgMs===null?"\u2014":la(Be.totals.avgMs)}),(0,s.jsxs)("small",{children:[t("monitor.totalDuration")," ",la(Be.totals.totalMs)]})]}),(0,s.jsxs)("div",{className:"wfc-monitor-card",children:[(0,s.jsx)("span",{children:t("monitor.totalTokens")}),(0,s.jsx)("strong",{children:ca(Be.totals.totalTokens)}),(0,s.jsxs)("small",{children:[t("monitor.inputTokens")," ",ca(Be.totals.inputTokens)," \xB7 ",t("monitor.outputTokens")," ",ca(Be.totals.outputTokens)]})]})]}),(0,s.jsxs)("div",{className:"wfc-monitor-section-title",children:[t("monitor.byWorkflow")," (",Be.apps.length,")"]}),(0,s.jsxs)("div",{className:"wfc-monitor-apps",children:[(0,s.jsxs)("div",{className:"wfc-monitor-app-row is-head",children:[(0,s.jsx)("span",{children:t("monitor.appColumn")}),(0,s.jsx)("span",{children:t("monitor.runs")}),(0,s.jsx)("span",{children:t("monitor.rate")}),(0,s.jsx)("span",{children:t("monitor.avg")}),(0,s.jsx)("span",{children:t("monitor.tokens")}),(0,s.jsx)("span",{children:t("monitor.lastRun")})]}),Be.apps.map(c=>(0,s.jsxs)("div",{className:"wfc-monitor-app-row",title:c.appId,children:[(0,s.jsx)("span",{className:"wfc-monitor-app-name",children:c.appName}),(0,s.jsx)("span",{children:c.runs}),(0,s.jsx)("span",{children:Km(c.successRate)}),(0,s.jsx)("span",{children:c.avgMs===null?"\u2014":la(c.avgMs)}),(0,s.jsx)("span",{children:ca(c.totalTokens)}),(0,s.jsx)("span",{children:c.lastRunAt?aa(c.lastRunAt):"\u2014"})]},c.appId))]}),(0,s.jsxs)("div",{className:"wfc-monitor-section-title",children:[t("monitor.recentRuns")," (",Be.recent.length,")"]}),Be.recent.length===0?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("monitor.empty")}):(0,s.jsx)("div",{className:"wfc-monitor-recent",children:Be.recent.map(c=>(0,s.jsxs)("div",{className:"wfc-monitor-recent-row",children:[(0,s.jsx)("span",{className:`wfc-history-status is-${c.status}`,children:c.status==="success"?t("monitor.success"):c.cancelled?t("monitor.cancelled"):t("monitor.failed")}),(0,s.jsx)("span",{className:"wfc-monitor-recent-app",children:c.appName}),(0,s.jsxs)("span",{className:"wfc-monitor-recent-time",children:[aa(c.startedAt)," \xB7 ",la(c.ms)]}),(0,s.jsx)("span",{className:"wfc-monitor-recent-preview",title:c.preview||void 0,children:c.preview||t("monitor.empty")})]},`${c.appId}-${c.id}`))})]}):(0,s.jsx)("div",{className:"wfc-run-empty",children:t("monitor.empty")})]})]})}),qo&&(0,s.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:nu,children:(0,s.jsxs)("div",{className:"wfc-kb",role:"dialog","aria-modal":"true","aria-label":t("kb.title"),onClick:c=>c.stopPropagation(),children:[(0,s.jsxs)("div",{className:"wfc-monitor-head",children:[(0,s.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,s.jsx)("strong",{children:t("kb.title")}),(0,s.jsx)("span",{children:t("kb.subtitle")})]}),(0,s.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{Tt(ni??void 0)},disabled:ri||qe!==null,children:t("kb.refresh")}),(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:nu,children:t("kb.close")})]})]}),(0,s.jsxs)("div",{className:"wfc-kb-body",children:[si&&(0,s.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:si}),(0,s.jsxs)("div",{className:"wfc-kb-layout",children:[(0,s.jsxs)("aside",{className:"wfc-kb-side",children:[(0,s.jsxs)("div",{className:"wfc-kb-section-title",children:[t("kb.title")," (",to.length,")"]}),(0,s.jsxs)("div",{className:"wfc-kb-create",children:[(0,s.jsx)("input",{value:Go,onChange:c=>ai(c.target.value),placeholder:t("kb.name"),"aria-label":t("kb.name")}),(0,s.jsx)("input",{value:Wo,onChange:c=>li(c.target.value),placeholder:t("kb.description"),"aria-label":t("kb.description")}),(0,s.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{$h()},disabled:qe!==null,children:t("kb.create")})]}),(0,s.jsx)("div",{className:"wfc-kb-list",children:ri&&to.length===0?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("kb.loading")}):to.length===0?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("kb.empty")}):to.map(c=>(0,s.jsxs)("button",{type:"button",className:`wfc-kb-item${c.id===ni?" is-active":""}`,onClick:()=>Rh(c.id),title:c.description||c.name,children:[(0,s.jsx)("span",{className:"wfc-kb-item-name",children:c.name}),(0,s.jsxs)("span",{className:"wfc-kb-item-meta",children:[c.documentCount," docs \xB7 ",c.chunkCount," ",t("kb.chunks")]})]},c.id))})]}),(0,s.jsx)("section",{className:"wfc-kb-main",children:wa&&!$e?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("kb.loading")}):$e?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("div",{className:"wfc-kb-detail-head",children:[(0,s.jsxs)("div",{className:"wfc-kb-detail-titles",children:[(0,s.jsx)("strong",{children:$e.name}),$e.description&&(0,s.jsx)("span",{children:$e.description}),(0,s.jsxs)("small",{children:[$e.documentCount," docs \xB7 ",$e.chunkCount," ",t("kb.chunks")]})]}),(0,s.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:()=>{Hh()},disabled:qe!==null,children:t("kb.kbDelete")})]}),(0,s.jsxs)("div",{className:"wfc-kb-section-title",children:[t("kb.documents")," (",$e.documents.length,")"]}),(0,s.jsx)("div",{className:"wfc-kb-docs",children:$e.documents.length===0?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("kb.noDocs")}):$e.documents.map(c=>(0,s.jsxs)("div",{className:"wfc-kb-doc",children:[(0,s.jsxs)("div",{className:"wfc-kb-doc-info",children:[(0,s.jsx)("strong",{children:c.title}),(0,s.jsxs)("small",{children:[c.chars," chars \xB7 ",c.chunks," ",t("kb.chunks")]})]}),(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{zh(c.id)},disabled:qe!==null,children:t("kb.docDelete")})]},c.id))}),(0,s.jsx)("div",{className:"wfc-kb-section-title",children:t("kb.addDoc")}),(0,s.jsxs)("div",{className:"wfc-kb-form",children:[(0,s.jsxs)("div",{className:"wfc-kb-form-tools",children:[(0,s.jsx)("input",{ref:pi,type:"file",accept:".txt,.md,.markdown,.json,.csv,.log",style:{display:"none"},onChange:c=>{Fh(c)}}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>pi.current?.click(),disabled:qe!==null,children:t("kb.pickFile")}),(0,s.jsx)("span",{children:t("kb.pickFileHint")})]}),(0,s.jsx)("input",{value:ro,onChange:c=>Jo(c.target.value),placeholder:t("kb.docTitlePlaceholder"),"aria-label":t("kb.docTitle")}),(0,s.jsx)("textarea",{value:Xo,onChange:c=>Zo(c.target.value),placeholder:t("kb.docTextPlaceholder"),"aria-label":t("kb.docText"),rows:5}),(0,s.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{Vh()},disabled:qe!==null,children:t("kb.docAdd")})]}),(0,s.jsx)("div",{className:"wfc-kb-section-title",children:t("kb.testTitle")}),(0,s.jsxs)("div",{className:"wfc-kb-query",children:[(0,s.jsx)("input",{value:Qo,onChange:c=>ba(c.target.value),placeholder:t("kb.queryPlaceholder"),"aria-label":t("kb.query")}),(0,s.jsxs)("label",{className:"wfc-kb-topk",children:[(0,s.jsx)("span",{children:t("kb.topK")}),(0,s.jsx)("input",{type:"number",min:1,max:10,value:er,onChange:c=>ya(Number(c.target.value)||3),"aria-label":t("kb.topK")})]}),(0,s.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{Bh()},disabled:qe!==null,children:t(qe==="query"?"kb.searching":"kb.search")})]}),Bt&&(0,s.jsxs)("div",{className:"wfc-kb-results",ref:di,children:[(0,s.jsxs)("div",{className:"wfc-kb-result-meta",children:[Bt.totalChunks," ",t("kb.totalChunks")," \xB7 Top ",Bt.topK," \xB7 ",Bt.tookMs," ms"]}),Bt.hits.length===0?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("kb.noHits")}):Bt.hits.map((c,x)=>(0,s.jsxs)("div",{className:"wfc-kb-hit",children:[(0,s.jsxs)("div",{className:"wfc-kb-hit-head",children:[(0,s.jsxs)("span",{className:"wfc-kb-hit-rank",children:["#",x+1]}),(0,s.jsx)("strong",{children:c.title}),(0,s.jsxs)("span",{className:"wfc-kb-hit-meta",children:["chunk ",c.chunkIndex+1," \xB7 ",t("kb.score")," ",c.score.toFixed(3)]})]}),(0,s.jsx)("div",{className:"wfc-kb-hit-text",children:c.text})]},`${c.documentId}-${c.chunkIndex}-${x}`))]})]}):(0,s.jsx)("div",{className:"wfc-run-empty",children:t("kb.selectHint")})})]})]})]})}),zo&&Re&&A&&(0,s.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:Zc,children:(0,s.jsxs)("div",{className:"wfc-single",role:"dialog","aria-modal":"true","aria-label":t("single.title"),onClick:c=>c.stopPropagation(),children:[(0,s.jsxs)("div",{className:"wfc-monitor-head",children:[(0,s.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,s.jsxs)("strong",{children:[t("single.title")," \xB7 ",A.title]}),(0,s.jsx)("span",{children:t("single.desc")})]}),(0,s.jsx)("span",{className:"wfc-monitor-head-actions",children:(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Zc,children:t("single.cancel")})})]}),(0,s.jsxs)("div",{className:"wfc-single-body",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("single.input")}),(0,s.jsx)("textarea",{value:Bo,onChange:c=>Jr(c.target.value),rows:5,placeholder:"{{input}}"})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("single.note")}),(0,s.jsx)("div",{className:"wfc-single-actions",children:(0,s.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:Ph,disabled:_!==null,children:t("single.run")})})]})]})})]})}function Qm(){return(0,s.jsxs)("svg",{viewBox:"0 0 20 20",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"1.4","aria-hidden":"true",children:[(0,s.jsx)("rect",{x:"2.2",y:"7.2",width:"5.6",height:"5.6",rx:"1.6"}),(0,s.jsx)("rect",{x:"12.2",y:"2.6",width:"5.6",height:"5.6",rx:"1.6"}),(0,s.jsx)("rect",{x:"12.2",y:"11.8",width:"5.6",height:"5.6",rx:"1.6"}),(0,s.jsx)("path",{d:"M7.8 10h1.6c1.1 0 1.6-.5 1.6-1.6V5.4h1.2M9.4 10h1.6c1.1 0 1.6.5 1.6 1.6v2.9h-0.4",strokeLinecap:"round",strokeLinejoin:"round"})]})}var rS=["slots","locale"];function iS(e){let n=e.locale;e.effect(()=>n.register(Gr,{zh:Vc,en:jk}),"workflow-canvas: locale dictionaries"),e.effect(()=>{let r=document.createElement("style");return r.dataset.plugin="dsh-workflow-canvas",r.textContent=`${vm}
${xm}`,document.head.appendChild(r),()=>{r.remove()}},"workflow-canvas: styles");let t=n.bind(Gr),o=()=>(0,s.jsx)(Sc,{children:(0,s.jsx)(Zm,{locale:n})});e.slots.inject("main",()=>e.slots.register({name:"main",key:$c,locale:Gr},o)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:$c,order:20,locale:Gr,label:()=>t("panel")},Qm))}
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
