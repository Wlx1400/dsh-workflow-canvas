var module = { exports: {} }; var exports = module.exports;Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
window.__ModuleLoader__.load({ id: "dsh-workflow-canvas", factory: (require) => {
"use strict";var Ch=Object.create;var eo=Object.defineProperty;var Th=Object.getOwnPropertyDescriptor;var Mh=Object.getOwnPropertyNames;var Ih=Object.getPrototypeOf,Ah=Object.prototype.hasOwnProperty;var Oh=(e,n,t)=>n in e?eo(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var bi=(e,n)=>()=>(n||e((n={exports:{}}).exports,n),n.exports),Dh=(e,n)=>{for(var t in n)eo(e,t,{get:n[t],enumerable:!0})},zc=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of Mh(n))!Ah.call(e,o)&&o!==t&&eo(e,o,{get:()=>n[o],enumerable:!(r=Th(n,o))||r.enumerable});return e};var va=(e,n,t)=>(t=e!=null?Ch(Ih(e)):{},zc(n||!e||!e.__esModule?eo(t,"default",{value:e,enumerable:!0}):t,e)),Ph=e=>zc(eo({},"__esModule",{value:!0}),e);var xa=(e,n,t)=>Oh(e,typeof n!="symbol"?n+"":n,t);var Cf=bi(_f=>{"use strict";var Ar=require("react");function T0(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var M0=typeof Object.is=="function"?Object.is:T0,I0=Ar.useState,A0=Ar.useEffect,O0=Ar.useLayoutEffect,D0=Ar.useDebugValue;function P0(e,n){var t=n(),r=I0({inst:{value:t,getSnapshot:n}}),o=r[0].inst,i=r[1];return O0(function(){o.value=t,o.getSnapshot=n,lc(o)&&i({inst:o})},[e,t,n]),A0(function(){return lc(o)&&i({inst:o}),e(function(){lc(o)&&i({inst:o})})},[e]),D0(t),t}function lc(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!M0(e,t)}catch{return!0}}function R0(e,n){return n()}var L0=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?R0:P0;_f.useSyncExternalStore=Ar.useSyncExternalStore!==void 0?Ar.useSyncExternalStore:L0});var Mf=bi((yT,Tf)=>{"use strict";Tf.exports=Cf()});var Af=bi(If=>{"use strict";var Bs=require("react"),$0=Mf();function H0(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var V0=typeof Object.is=="function"?Object.is:H0,z0=$0.useSyncExternalStore,B0=Bs.useRef,F0=Bs.useEffect,j0=Bs.useMemo,K0=Bs.useDebugValue;If.useSyncExternalStoreWithSelector=function(e,n,t,r,o){var i=B0(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=j0(function(){function c(h){if(!u){if(u=!0,f=h,h=r(h),o!==void 0&&s.hasValue){var b=s.value;if(o(b,h))return m=b}return m=h}if(b=m,V0(f,h))return b;var g=r(h);return o!==void 0&&o(b,g)?(f=h,b):(f=h,m=g)}var u=!1,f,m,p=t===void 0?null:t;return[function(){return c(n())},p===null?void 0:function(){return c(p())}]},[n,t,r,o]);var l=z0(e,i[0],i[1]);return F0(function(){s.hasValue=!0,s.value=l},[l]),K0(l),l}});var Df=bi((xT,Of)=>{"use strict";Of.exports=Af()});var Dk={};Dh(Dk,{PANEL_ID:()=>Sc,StudioIcon:()=>Om,StudioNodeView:()=>We,StudioPage:()=>Am,apply:()=>Ok,inject:()=>Ak,nodeTypes:()=>Im});module.exports=Ph(Dk);var $=va(require("react"),1);var yi=Symbol.for("yaml.alias"),vi=Symbol.for("yaml.document"),Ct=Symbol.for("yaml.map"),ka=Symbol.for("yaml.pair"),ft=Symbol.for("yaml.scalar"),en=Symbol.for("yaml.seq"),ot=Symbol.for("yaml.node.type"),Tt=e=>!!e&&typeof e=="object"&&e[ot]===yi,Ft=e=>!!e&&typeof e=="object"&&e[ot]===vi,Mt=e=>!!e&&typeof e=="object"&&e[ot]===Ct,Ce=e=>!!e&&typeof e=="object"&&e[ot]===ka,Se=e=>!!e&&typeof e=="object"&&e[ot]===ft,It=e=>!!e&&typeof e=="object"&&e[ot]===en;function Ae(e){if(e&&typeof e=="object")switch(e[ot]){case Ct:case en:return!0}return!1}function Me(e){if(e&&typeof e=="object")switch(e[ot]){case yi:case Ct:case ft:case en:return!0}return!1}var xi=e=>(Se(e)||Ae(e))&&!!e.anchor;var st=Symbol("break visit"),Bc=Symbol("skip children"),jt=Symbol("remove node");function Kt(e,n){let t=Fc(n);Ft(e)?nr(null,e.contents,t,Object.freeze([e]))===jt&&(e.contents=null):nr(null,e,t,Object.freeze([]))}Kt.BREAK=st;Kt.SKIP=Bc;Kt.REMOVE=jt;function nr(e,n,t,r){let o=jc(e,n,t,r);if(Me(o)||Ce(o))return Kc(e,r,o),nr(e,o,t,r);if(typeof o!="symbol"){if(Ae(n)){r=Object.freeze(r.concat(n));for(let i=0;i<n.items.length;++i){let s=nr(i,n.items[i],t,r);if(typeof s=="number")i=s-1;else{if(s===st)return st;s===jt&&(n.items.splice(i,1),i-=1)}}}else if(Ce(n)){r=Object.freeze(r.concat(n));let i=nr("key",n.key,t,r);if(i===st)return st;i===jt&&(n.key=null);let s=nr("value",n.value,t,r);if(s===st)return st;s===jt&&(n.value=null)}}return o}async function ki(e,n){let t=Fc(n);Ft(e)?await rr(null,e.contents,t,Object.freeze([e]))===jt&&(e.contents=null):await rr(null,e,t,Object.freeze([]))}ki.BREAK=st;ki.SKIP=Bc;ki.REMOVE=jt;async function rr(e,n,t,r){let o=await jc(e,n,t,r);if(Me(o)||Ce(o))return Kc(e,r,o),rr(e,o,t,r);if(typeof o!="symbol"){if(Ae(n)){r=Object.freeze(r.concat(n));for(let i=0;i<n.items.length;++i){let s=await rr(i,n.items[i],t,r);if(typeof s=="number")i=s-1;else{if(s===st)return st;s===jt&&(n.items.splice(i,1),i-=1)}}}else if(Ce(n)){r=Object.freeze(r.concat(n));let i=await rr("key",n.key,t,r);if(i===st)return st;i===jt&&(n.key=null);let s=await rr("value",n.value,t,r);if(s===st)return st;s===jt&&(n.value=null)}}return o}function Fc(e){return typeof e=="object"&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function jc(e,n,t,r){if(typeof t=="function")return t(e,n,r);if(Mt(n))return t.Map?.(e,n,r);if(It(n))return t.Seq?.(e,n,r);if(Ce(n))return t.Pair?.(e,n,r);if(Se(n))return t.Scalar?.(e,n,r);if(Tt(n))return t.Alias?.(e,n,r)}function Kc(e,n,t){let r=n[n.length-1];if(Ae(r))r.items[e]=t;else if(Ce(r))e==="key"?r.key=t:r.value=t;else if(Ft(r))r.contents=t;else{let o=Tt(r)?"alias":"scalar";throw new Error(`Cannot replace node with ${o} parent`)}}var Rh={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},Lh=e=>e.replace(/[!,[\]{}]/g,n=>Rh[n]),qt=class e{constructor(n,t){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,n),this.tags=Object.assign({},e.defaultTags,t)}clone(){let n=new e(this.yaml,this.tags);return n.docStart=this.docStart,n}atDocument(){let n=new e(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},e.defaultTags);break}return n}add(n,t){this.atNextDocument&&(this.yaml={explicit:e.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},e.defaultTags),this.atNextDocument=!1);let r=n.trim().split(/[ \t]+/),o=r.shift();switch(o){case"%TAG":{if(r.length!==2&&(t(0,"%TAG directive should contain exactly two parts"),r.length<2))return!1;let[i,s]=r;return this.tags[i]=s,!0}case"%YAML":{if(this.yaml.explicit=!0,r.length!==1)return t(0,"%YAML directive should contain exactly one part"),!1;let[i]=r;if(i==="1.1"||i==="1.2")return this.yaml.version=i,!0;{let s=/^\d+\.\d+$/.test(i);return t(6,`Unsupported YAML version ${i}`,s),!1}}default:return t(0,`Unknown directive ${o}`,!0),!1}}tagName(n,t){if(n==="!")return"!";if(n[0]!=="!")return t(`Not a valid tag: ${n}`),null;if(n[1]==="<"){let s=n.slice(2,-1);return s==="!"||s==="!!"?(t(`Verbatim tags aren't resolved, so ${n} is invalid.`),null):(n[n.length-1]!==">"&&t("Verbatim tags must end with a >"),s)}let[,r,o]=n.match(/^(.*!)([^!]*)$/s);o||t(`The ${n} tag has no suffix`);let i=this.tags[r];if(i)try{return i+decodeURIComponent(o)}catch(s){return t(String(s)),null}return r==="!"?n:(t(`Could not resolve tag: ${n}`),null)}tagString(n){for(let[t,r]of Object.entries(this.tags))if(n.startsWith(r))return t+Lh(n.substring(r.length));return n[0]==="!"?n:`!<${n}>`}toString(n){let t=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],r=Object.entries(this.tags),o;if(n&&r.length>0&&Me(n.contents)){let i={};Kt(n.contents,(s,l)=>{Me(l)&&l.tag&&(i[l.tag]=!0)}),o=Object.keys(i)}else o=[];for(let[i,s]of r)i==="!!"&&s==="tag:yaml.org,2002:"||(!n||o.some(l=>l.startsWith(s)))&&t.push(`%TAG ${i} ${s}`);return t.join(`
`)}};qt.defaultYaml={explicit:!1,version:"1.2"};qt.defaultTags={"!!":"tag:yaml.org,2002:"};function Si(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let t=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw new Error(t)}return!0}function Sa(e){let n=new Set;return Kt(e,{Value(t,r){r.anchor&&n.add(r.anchor)}}),n}function Na(e,n){for(let t=1;;++t){let r=`${e}${t}`;if(!n.has(r))return r}}function qc(e,n){let t=[],r=new Map,o=null;return{onAnchor:i=>{t.push(i),o??(o=Sa(e));let s=Na(n,o);return o.add(s),s},setAnchors:()=>{for(let i of t){let s=r.get(i);if(typeof s=="object"&&s.anchor&&(Se(s.node)||Ae(s.node)))s.node.anchor=s.anchor;else{let l=new Error("Failed to resolve repeated object (this should not happen)");throw l.source=i,l}}},sourceObjects:r}}function fn(e,n,t,r){if(r&&typeof r=="object")if(Array.isArray(r))for(let o=0,i=r.length;o<i;++o){let s=r[o],l=fn(e,r,String(o),s);l===void 0?delete r[o]:l!==s&&(r[o]=l)}else if(r instanceof Map)for(let o of Array.from(r.keys())){let i=r.get(o),s=fn(e,r,o,i);s===void 0?r.delete(o):s!==i&&r.set(o,s)}else if(r instanceof Set)for(let o of Array.from(r)){let i=fn(e,r,o,o);i===void 0?r.delete(o):i!==o&&(r.delete(o),r.add(i))}else for(let[o,i]of Object.entries(r)){let s=fn(e,r,o,i);s===void 0?delete r[o]:s!==i&&(r[o]=s)}return e.call(n,t,r)}function Ge(e,n,t){if(Array.isArray(e))return e.map((r,o)=>Ge(r,String(o),t));if(e&&typeof e.toJSON=="function"){if(!t||!xi(e))return e.toJSON(n,t);let r={aliasCount:0,count:1,res:void 0};t.anchors.set(e,r),t.onCreate=i=>{r.res=i,delete t.onCreate};let o=e.toJSON(n,t);return t.onCreate&&t.onCreate(o),o}return typeof e=="bigint"&&!t?.keep?Number(e):e}var pn=class{constructor(n){Object.defineProperty(this,ot,{value:n})}clone(){let n=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(n.range=this.range.slice()),n}toJS(n,{mapAsMap:t,maxAliasCount:r,onAnchor:o,reviver:i}={}){if(!Ft(n))throw new TypeError("A document argument is required");let s={anchors:new Map,doc:n,keep:!0,mapAsMap:t===!0,mapKeyWarned:!1,maxAliasCount:typeof r=="number"?r:100},l=Ge(this,"",s);if(typeof o=="function")for(let{count:c,res:u}of s.anchors.values())o(u,c);return typeof i=="function"?fn(i,{"":l},"",l):l}};var tn=class extends pn{constructor(n){super(yi),this.source=n,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(n,t){if(t?.maxAliasCount===0)throw new ReferenceError("Alias resolution is disabled");let r;t?.aliasResolveCache?r=t.aliasResolveCache:(r=[],Kt(n,{Node:(i,s)=>{(Tt(s)||xi(s))&&r.push(s)}}),t&&(t.aliasResolveCache=r));let o;for(let i of r){if(i===this)break;i.anchor===this.source&&(o=i)}if(o&&t){let{anchors:i,doc:s,maxAliasCount:l}=t,c=i.get(o);if(c||(Ge(o,null,t),c=i.get(o)),c?.res===void 0){let u="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(u)}if(l>=0&&(c.count+=1,c.aliasCount===0&&(c.aliasCount=Ni(s,o,i)),c.count*c.aliasCount>l)){let u="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(u)}}return o}toJSON(n,t){if(!t)return{source:this.source};let r=this.resolve(t.doc,t);if(!r){let o=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(o)}return t.anchors.get(r).res}toString(n,t,r){let o=`*${this.source}`;if(n){if(Si(this.source),n.options.verifyAliasOrder&&!n.anchors.has(this.source)){let i=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(i)}if(n.implicitKey)return`${o} `}return o}};function Ni(e,n,t){if(Tt(n)){let r=n.resolve(e),o=t&&r&&t.get(r);return o?o.count*o.aliasCount:0}else if(Ae(n)){let r=0;for(let o of n.items){let i=Ni(e,o,t);i>r&&(r=i)}return r}else if(Ce(n)){let r=Ni(e,n.key,t),o=Ni(e,n.value,t);return Math.max(r,o)}return 1}var Ei=e=>!e||typeof e!="function"&&typeof e!="object",ue=class extends pn{constructor(n){super(ft),this.value=n}toJSON(n,t){return t?.keep?this.value:Ge(this.value,n,t)}toString(){return String(this.value)}};ue.BLOCK_FOLDED="BLOCK_FOLDED";ue.BLOCK_LITERAL="BLOCK_LITERAL";ue.PLAIN="PLAIN";ue.QUOTE_DOUBLE="QUOTE_DOUBLE";ue.QUOTE_SINGLE="QUOTE_SINGLE";var $h="tag:yaml.org,2002:";function Hh(e,n,t){if(n){let r=t.filter(i=>i.tag===n),o=r.find(i=>!i.format)??r[0];if(!o)throw new Error(`Tag ${n} not found`);return o}return t.find(r=>r.identify?.(e)&&!r.format)}function nn(e,n,t){if(Ft(e)&&(e=e.contents),Me(e))return e;if(Ce(e)){let m=t.schema[Ct].createNode?.(t.schema,null,t);return m.items.push(e),m}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<"u"&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:r,onAnchor:o,onTagObj:i,schema:s,sourceObjects:l}=t,c;if(r&&e&&typeof e=="object"){if(c=l.get(e),c)return c.anchor??(c.anchor=o(e)),new tn(c.anchor);c={anchor:null,node:null},l.set(e,c)}n?.startsWith("!!")&&(n=$h+n.slice(2));let u=Hh(e,n,s.tags);if(!u){if(e&&typeof e.toJSON=="function"&&(e=e.toJSON()),!e||typeof e!="object"){let m=new ue(e);return c&&(c.node=m),m}u=e instanceof Map?s[Ct]:Symbol.iterator in Object(e)?s[en]:s[Ct]}i&&(i(u),delete t.onTagObj);let f=u?.createNode?u.createNode(t.schema,e,t):typeof u?.nodeClass?.from=="function"?u.nodeClass.from(t.schema,e,t):new ue(e);return n?f.tag=n:u.default||(f.tag=u.tag),c&&(c.node=f),f}function to(e,n,t){let r=t;for(let o=n.length-1;o>=0;--o){let i=n[o];if(typeof i=="number"&&Number.isInteger(i)&&i>=0){let s=[];s[i]=r,r=s}else r=new Map([[i,r]])}return nn(r,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:e,sourceObjects:new Map})}var ir=e=>e==null||typeof e=="object"&&!!e[Symbol.iterator]().next().done,or=class extends pn{constructor(n,t){super(n),Object.defineProperty(this,"schema",{value:t,configurable:!0,enumerable:!1,writable:!0})}clone(n){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return n&&(t.schema=n),t.items=t.items.map(r=>Me(r)||Ce(r)?r.clone(n):r),this.range&&(t.range=this.range.slice()),t}addIn(n,t){if(ir(n))this.add(t);else{let[r,...o]=n,i=this.get(r,!0);if(Ae(i))i.addIn(o,t);else if(i===void 0&&this.schema)this.set(r,to(this.schema,o,t));else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${o}`)}}deleteIn(n){let[t,...r]=n;if(r.length===0)return this.delete(t);let o=this.get(t,!0);if(Ae(o))return o.deleteIn(r);throw new Error(`Expected YAML collection at ${t}. Remaining path: ${r}`)}getIn(n,t){let[r,...o]=n,i=this.get(r,!0);return o.length===0?!t&&Se(i)?i.value:i:Ae(i)?i.getIn(o,t):void 0}hasAllNullValues(n){return this.items.every(t=>{if(!Ce(t))return!1;let r=t.value;return r==null||n&&Se(r)&&r.value==null&&!r.commentBefore&&!r.comment&&!r.tag})}hasIn(n){let[t,...r]=n;if(r.length===0)return this.has(t);let o=this.get(t,!0);return Ae(o)?o.hasIn(r):!1}setIn(n,t){let[r,...o]=n;if(o.length===0)this.set(r,t);else{let i=this.get(r,!0);if(Ae(i))i.setIn(o,t);else if(i===void 0&&this.schema)this.set(r,to(this.schema,o,t));else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${o}`)}}};var Uc=e=>e.replace(/^(?!$)(?: $)?/gm,"#");function bt(e,n){return/^\n+$/.test(e)?e.substring(1):n?e.replace(/^(?! *$)/gm,n):e}var Ut=(e,n,t)=>e.endsWith(`
`)?bt(t,n):t.includes(`
`)?`
`+bt(t,n):(e.endsWith(" ")?"":" ")+t;var Ea="flow",_i="block",no="quoted";function ro(e,n,t="flow",{indentAtStart:r,lineWidth:o=80,minContentWidth:i=20,onFold:s,onOverflow:l}={}){if(!o||o<0)return e;o<i&&(i=0);let c=Math.max(1+i,1+o-n.length);if(e.length<=c)return e;let u=[],f={},m=o-n.length;typeof r=="number"&&(r>o-Math.max(2,i)?u.push(0):m=o-r);let p,h,b=!1,g=-1,w=-1,y=-1;t===_i&&(g=Yc(e,g,n.length),g!==-1&&(m=g+c));for(let v;v=e[g+=1];){if(t===no&&v==="\\"){switch(w=g,e[g+1]){case"x":g+=3;break;case"u":g+=5;break;case"U":g+=9;break;default:g+=1}y=g}if(v===`
`)t===_i&&(g=Yc(e,g,n.length)),m=g+n.length+c,p=void 0;else{if(v===" "&&h&&h!==" "&&h!==`
`&&h!=="	"){let S=e[g+1];S&&S!==" "&&S!==`
`&&S!=="	"&&(p=g)}if(g>=m)if(p)u.push(p),m=p+c,p=void 0;else if(t===no){for(;h===" "||h==="	";)h=v,v=e[g+=1],b=!0;let S=g>y+1?g-2:w-1;if(f[S])return e;u.push(S),f[S]=!0,m=S+c,p=void 0}else b=!0}h=v}if(b&&l&&l(),u.length===0)return e;s&&s();let E=e.slice(0,u[0]);for(let v=0;v<u.length;++v){let S=u[v],N=u[v+1]||e.length;S===0?E=`
${n}${e.slice(0,N)}`:(t===no&&f[S]&&(E+=`${e[S]}\\`),E+=`
${n}${e.slice(S+1,N)}`)}return E}function Yc(e,n,t){let r=n,o=n+1,i=e[o];for(;i===" "||i==="	";)if(n<o+t)i=e[++n];else{do i=e[++n];while(i&&i!==`
`);r=n,o=n+1,i=e[o]}return r}var Ti=(e,n)=>({indentAtStart:n?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),Mi=e=>/^(%|---|\.\.\.)/m.test(e);function Vh(e,n,t){if(!n||n<0)return!1;let r=n-t,o=e.length;if(o<=r)return!1;for(let i=0,s=0;i<o;++i)if(e[i]===`
`){if(i-s>r)return!0;if(s=i+1,o-s<=r)return!1}return!0}function oo(e,n){let t=JSON.stringify(e);if(n.options.doubleQuotedAsJSON)return t;let{implicitKey:r}=n,o=n.options.doubleQuotedMinMultiLineLength,i=n.indent||(Mi(e)?"  ":""),s="",l=0;for(let c=0,u=t[c];u;u=t[++c])if(u===" "&&t[c+1]==="\\"&&t[c+2]==="n"&&(s+=t.slice(l,c)+"\\ ",c+=1,l=c,u="\\"),u==="\\")switch(t[c+1]){case"u":{s+=t.slice(l,c);let f=t.substr(c+2,4);switch(f){case"0000":s+="\\0";break;case"0007":s+="\\a";break;case"000b":s+="\\v";break;case"001b":s+="\\e";break;case"0085":s+="\\N";break;case"00a0":s+="\\_";break;case"2028":s+="\\L";break;case"2029":s+="\\P";break;default:f.substr(0,2)==="00"?s+="\\x"+f.substr(2):s+=t.substr(c,6)}c+=5,l=c+1}break;case"n":if(r||t[c+2]==='"'||t.length<o)c+=1;else{for(s+=t.slice(l,c)+`

`;t[c+2]==="\\"&&t[c+3]==="n"&&t[c+4]!=='"';)s+=`
`,c+=2;s+=i,t[c+2]===" "&&(s+="\\"),c+=1,l=c+1}break;default:c+=1}return s=l?s+t.slice(l):t,r?s:ro(s,i,no,Ti(n,!1))}function _a(e,n){if(n.options.singleQuote===!1||n.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return oo(e,n);let t=n.indent||(Mi(e)?"  ":""),r="'"+e.replace(/'/g,"''").replace(/\n+/g,`$&
${t}`)+"'";return n.implicitKey?r:ro(r,t,Ea,Ti(n,!1))}function sr(e,n){let{singleQuote:t}=n.options,r;if(t===!1)r=oo;else{let o=e.includes('"'),i=e.includes("'");o&&!i?r=_a:i&&!o?r=oo:r=t?_a:oo}return r(e,n)}var Ca;try{Ca=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{Ca=/\n+(?!\n|$)/g}function Ci({comment:e,type:n,value:t},r,o,i){let{blockQuote:s,commentString:l,lineWidth:c}=r.options;if(!s||/\n[\t ]+$/.test(t))return sr(t,r);let u=r.indent||(r.forceBlockIndent||Mi(t)?"  ":""),f=s==="literal"?!0:s==="folded"||n===ue.BLOCK_FOLDED?!1:n===ue.BLOCK_LITERAL?!0:!Vh(t,c,u.length);if(!t)return f?`|
`:`>
`;let m,p;for(p=t.length;p>0;--p){let N=t[p-1];if(N!==`
`&&N!=="	"&&N!==" ")break}let h=t.substring(p),b=h.indexOf(`
`);b===-1?m="-":t===h||b!==h.length-1?(m="+",i&&i()):m="",h&&(t=t.slice(0,-h.length),h[h.length-1]===`
`&&(h=h.slice(0,-1)),h=h.replace(Ca,`$&${u}`));let g=!1,w,y=-1;for(w=0;w<t.length;++w){let N=t[w];if(N===" ")g=!0;else if(N===`
`)y=w;else break}let E=t.substring(0,y<w?y+1:w);E&&(t=t.substring(E.length),E=E.replace(/\n+/g,`$&${u}`));let S=(g?u?"2":"1":"")+m;if(e&&(S+=" "+l(e.replace(/ ?[\r\n]+/g," ")),o&&o()),!f){let N=t.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${u}`),M=!1,O=Ti(r,!0);s!=="folded"&&n!==ue.BLOCK_FOLDED&&(O.onOverflow=()=>{M=!0});let I=ro(`${E}${N}${h}`,u,_i,O);if(!M)return`>${S}
${u}${I}`}return t=t.replace(/\n+/g,`$&${u}`),`|${S}
${u}${E}${t}${h}`}function zh(e,n,t,r){let{type:o,value:i}=e,{actualString:s,implicitKey:l,indent:c,indentStep:u,inFlow:f}=n;if(l&&i.includes(`
`)||f&&/[[\]{},]/.test(i))return sr(i,n);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(i))return l||f||!i.includes(`
`)?sr(i,n):Ci(e,n,t,r);if(!l&&!f&&o!==ue.PLAIN&&i.includes(`
`))return Ci(e,n,t,r);if(Mi(i)){if(c==="")return n.forceBlockIndent=!0,Ci(e,n,t,r);if(l&&c===u)return sr(i,n)}let m=i.replace(/\n+/g,`$&
${c}`);if(s){let p=g=>g.default&&g.tag!=="tag:yaml.org,2002:str"&&g.test?.test(m),{compat:h,tags:b}=n.doc.schema;if(b.some(p)||h?.some(p))return sr(i,n)}return l?m:ro(m,c,Ea,Ti(n,!1))}function Dn(e,n,t,r){let{implicitKey:o,inFlow:i}=n,s=typeof e.value=="string"?e:Object.assign({},e,{value:String(e.value)}),{type:l}=e;l!==ue.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(s.value)&&(l=ue.QUOTE_DOUBLE);let c=f=>{switch(f){case ue.BLOCK_FOLDED:case ue.BLOCK_LITERAL:return o||i?sr(s.value,n):Ci(s,n,t,r);case ue.QUOTE_DOUBLE:return oo(s.value,n);case ue.QUOTE_SINGLE:return _a(s.value,n);case ue.PLAIN:return zh(s,n,t,r);default:return null}},u=c(l);if(u===null){let{defaultKeyType:f,defaultStringType:m}=n.options,p=o&&f||m;if(u=c(p),u===null)throw new Error(`Unsupported default string type ${p}`)}return u}function Ii(e,n){let t=Object.assign({blockQuote:!0,commentString:Uc,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},e.schema.toStringOptions,n),r;switch(t.collectionStyle){case"block":r=!1;break;case"flow":r=!0;break;default:r=null}return{anchors:new Set,doc:e,flowCollectionPadding:t.flowCollectionPadding?" ":"",indent:"",indentStep:typeof t.indent=="number"?" ".repeat(t.indent):"  ",inFlow:r,options:t}}function Bh(e,n){if(n.tag){let o=e.filter(i=>i.tag===n.tag);if(o.length>0)return o.find(i=>i.format===n.format)??o[0]}let t,r;if(Se(n)){r=n.value;let o=e.filter(i=>i.identify?.(r));if(o.length>1){let i=o.filter(s=>s.test);i.length>0&&(o=i)}t=o.find(i=>i.format===n.format)??o.find(i=>!i.format)}else r=n,t=e.find(o=>o.nodeClass&&r instanceof o.nodeClass);if(!t){let o=r?.constructor?.name??(r===null?"null":typeof r);throw new Error(`Tag not resolved for ${o} value`)}return t}function Fh(e,n,{anchors:t,doc:r}){if(!r.directives)return"";let o=[],i=(Se(e)||Ae(e))&&e.anchor;i&&Si(i)&&(t.add(i),o.push(`&${i}`));let s=e.tag??(n.default?null:n.tag);return s&&o.push(r.directives.tagString(s)),o.join(" ")}function rn(e,n,t,r){if(Ce(e))return e.toString(n,t,r);if(Tt(e)){if(n.doc.directives)return e.toString(n);if(n.resolvedAliases?.has(e))throw new TypeError("Cannot stringify circular structure without alias nodes");n.resolvedAliases?n.resolvedAliases.add(e):n.resolvedAliases=new Set([e]),e=e.resolve(n.doc)}let o,i=Me(e)?e:n.doc.createNode(e,{onTagObj:c=>o=c});o??(o=Bh(n.doc.schema.tags,i));let s=Fh(i,o,n);s.length>0&&(n.indentAtStart=(n.indentAtStart??0)+s.length+1);let l=typeof o.stringify=="function"?o.stringify(i,n,t,r):Se(i)?Dn(i,n,t,r):i.toString(n,t,r);return s?Se(i)||l[0]==="{"||l[0]==="["?`${s} ${l}`:`${s}
${n.indent}${l}`:l}function Gc({key:e,value:n},t,r,o){let{allNullValues:i,doc:s,indent:l,indentStep:c,options:{commentString:u,indentSeq:f,simpleKeys:m}}=t,p=Me(e)&&e.comment||null;if(m){if(p)throw new Error("With simple keys, key nodes cannot have comments");if(Ae(e)||!Me(e)&&typeof e=="object"){let O="With simple keys, collection cannot be used as a key value";throw new Error(O)}}let h=!m&&(!e||p&&n==null&&!t.inFlow||Ae(e)||(Se(e)?e.type===ue.BLOCK_FOLDED||e.type===ue.BLOCK_LITERAL:typeof e=="object"));t=Object.assign({},t,{allNullValues:!1,implicitKey:!h&&(m||!i),indent:l+c});let b=!1,g=!1,w=rn(e,t,()=>b=!0,()=>g=!0);if(!h&&!t.inFlow&&w.length>1024){if(m)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");h=!0}if(t.inFlow){if(i||n==null)return b&&r&&r(),w===""?"?":h?`? ${w}`:w}else if(i&&!m||n==null&&h)return w=`? ${w}`,p&&!b?w+=Ut(w,t.indent,u(p)):g&&o&&o(),w;b&&(p=null),h?(p&&(w+=Ut(w,t.indent,u(p))),w=`? ${w}
${l}:`):(w=`${w}:`,p&&(w+=Ut(w,t.indent,u(p))));let y,E,v;Me(n)?(y=!!n.spaceBefore,E=n.commentBefore,v=n.comment):(y=!1,E=null,v=null,n&&typeof n=="object"&&(n=s.createNode(n))),t.implicitKey=!1,!h&&!p&&Se(n)&&(t.indentAtStart=w.length+1),g=!1,!f&&c.length>=2&&!t.inFlow&&!h&&It(n)&&!n.flow&&!n.tag&&!n.anchor&&(t.indent=t.indent.substring(2));let S=!1,N=rn(n,t,()=>S=!0,()=>g=!0),M=" ";if(p||y||E){if(M=y?`
`:"",E){let O=u(E);M+=`
${bt(O,t.indent)}`}N===""&&!t.inFlow?M===`
`&&v&&(M=`

`):M+=`
${t.indent}`}else if(!h&&Ae(n)){let O=N[0],I=N.indexOf(`
`),H=I!==-1,J=t.inFlow??n.flow??n.items.length===0;if(H||!J){let K=!1;if(H&&(O==="&"||O==="!")){let X=N.indexOf(" ");O==="&"&&X!==-1&&X<I&&N[X+1]==="!"&&(X=N.indexOf(" ",X+1)),(X===-1||I<X)&&(K=!0)}K||(M=`
${t.indent}`)}}else(N===""||N[0]===`
`)&&(M="");return w+=M+N,t.inFlow?S&&r&&r():v&&!S?w+=Ut(w,t.indent,u(v)):g&&o&&o(),w}function Ai(e,n){(e==="debug"||e==="warn")&&console.warn(n)}var Oi="<<",At={identify:e=>e===Oi||typeof e=="symbol"&&e.description===Oi,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new ue(Symbol(Oi)),{addToJSMap:Ma}),stringify:()=>Oi},Wc=(e,n)=>(At.identify(n)||Se(n)&&(!n.type||n.type===ue.PLAIN)&&At.identify(n.value))&&e?.doc.schema.tags.some(t=>t.tag===At.tag&&t.default);function Ma(e,n,t){let r=Xc(e,t);if(It(r))for(let o of r.items)Ta(e,n,o);else if(Array.isArray(r))for(let o of r)Ta(e,n,o);else Ta(e,n,r)}function Ta(e,n,t){let r=Xc(e,t);if(!Mt(r))throw new Error("Merge sources must be maps or map aliases");let o=r.toJSON(null,e,Map);for(let[i,s]of o)n instanceof Map?n.has(i)||n.set(i,s):n instanceof Set?n.add(i):Object.prototype.hasOwnProperty.call(n,i)||Object.defineProperty(n,i,{value:s,writable:!0,enumerable:!0,configurable:!0});return n}function Xc(e,n){return e&&Tt(n)?n.resolve(e.doc,e):n}function Di(e,n,{key:t,value:r}){if(Me(t)&&t.addToJSMap)t.addToJSMap(e,n,r);else if(Wc(e,t))Ma(e,n,r);else{let o=Ge(t,"",e);if(n instanceof Map)n.set(o,Ge(r,o,e));else if(n instanceof Set)n.add(o);else{let i=jh(t,o,e),s=Ge(r,i,e);i in n?Object.defineProperty(n,i,{value:s,writable:!0,enumerable:!0,configurable:!0}):n[i]=s}}return n}function jh(e,n,t){if(n===null)return"";if(typeof n!="object")return String(n);if(Me(e)&&t?.doc){let r=Ii(t.doc,{});r.anchors=new Set;for(let i of t.anchors.keys())r.anchors.add(i.anchor);r.inFlow=!0,r.inStringifyKey=!0;let o=e.toString(r);if(!t.mapKeyWarned){let i=JSON.stringify(o);i.length>40&&(i=i.substring(0,36)+'..."'),Ai(t.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${i}. Set mapAsMap: true to use object keys.`),t.mapKeyWarned=!0}return o}return JSON.stringify(n)}function ar(e,n,t){let r=nn(e,void 0,t),o=nn(n,void 0,t);return new Be(r,o)}var Be=class e{constructor(n,t=null){Object.defineProperty(this,ot,{value:ka}),this.key=n,this.value=t}clone(n){let{key:t,value:r}=this;return Me(t)&&(t=t.clone(n)),Me(r)&&(r=r.clone(n)),new e(t,r)}toJSON(n,t){let r=t?.mapAsMap?new Map:{};return Di(t,r,this)}toString(n,t,r){return n?.doc?Gc(this,n,t,r):JSON.stringify(this)}};function Ri(e,n,t){return(n.inFlow??e.flow?qh:Kh)(e,n,t)}function Kh({comment:e,items:n},t,{blockItemPrefix:r,flowChars:o,itemIndent:i,onChompKeep:s,onComment:l}){let{indent:c,options:{commentString:u}}=t,f=Object.assign({},t,{indent:i,type:null}),m=!1,p=[];for(let b=0;b<n.length;++b){let g=n[b],w=null;if(Me(g))!m&&g.spaceBefore&&p.push(""),Pi(t,p,g.commentBefore,m),g.comment&&(w=g.comment);else if(Ce(g)){let E=Me(g.key)?g.key:null;E&&(!m&&E.spaceBefore&&p.push(""),Pi(t,p,E.commentBefore,m))}m=!1;let y=rn(g,f,()=>w=null,()=>m=!0);w&&(y+=Ut(y,i,u(w))),m&&w&&(m=!1),p.push(r+y)}let h;if(p.length===0)h=o.start+o.end;else{h=p[0];for(let b=1;b<p.length;++b){let g=p[b];h+=g?`
${c}${g}`:`
`}}return e?(h+=`
`+bt(u(e),c),l&&l()):m&&s&&s(),h}function qh({items:e},n,{flowChars:t,itemIndent:r}){let{indent:o,indentStep:i,flowCollectionPadding:s,options:{commentString:l}}=n;r+=i;let c=Object.assign({},n,{indent:r,inFlow:!0,type:null}),u=!1,f=0,m=[];for(let b=0;b<e.length;++b){let g=e[b],w=null;if(Me(g))g.spaceBefore&&m.push(""),Pi(n,m,g.commentBefore,!1),g.comment&&(w=g.comment);else if(Ce(g)){let E=Me(g.key)?g.key:null;E&&(E.spaceBefore&&m.push(""),Pi(n,m,E.commentBefore,!1),E.comment&&(u=!0));let v=Me(g.value)?g.value:null;v?(v.comment&&(w=v.comment),v.commentBefore&&(u=!0)):g.value==null&&E?.comment&&(w=E.comment)}w&&(u=!0);let y=rn(g,c,()=>w=null);u||(u=m.length>f||y.includes(`
`)),b<e.length-1?y+=",":n.options.trailingComma&&(n.options.lineWidth>0&&(u||(u=m.reduce((E,v)=>E+v.length+2,2)+(y.length+2)>n.options.lineWidth)),u&&(y+=",")),w&&(y+=Ut(y,r,l(w))),m.push(y),f=m.length}let{start:p,end:h}=t;if(m.length===0)return p+h;if(!u){let b=m.reduce((g,w)=>g+w.length+2,2);u=n.options.lineWidth>0&&b>n.options.lineWidth}if(u){let b=p;for(let g of m)b+=g?`
${i}${o}${g}`:`
`;return`${b}
${o}${h}`}else return`${p}${s}${m.join(" ")}${s}${h}`}function Pi({indent:e,options:{commentString:n}},t,r,o){if(r&&o&&(r=r.replace(/^\n+/,"")),r){let i=bt(n(r),e);t.push(i.trimStart())}}function mn(e,n){let t=Se(n)?n.value:n;for(let r of e)if(Ce(r)&&(r.key===n||r.key===t||Se(r.key)&&r.key.value===t))return r}var Ke=class extends or{static get tagName(){return"tag:yaml.org,2002:map"}constructor(n){super(Ct,n),this.items=[]}static from(n,t,r){let{keepUndefined:o,replacer:i}=r,s=new this(n),l=(c,u)=>{if(typeof i=="function")u=i.call(t,c,u);else if(Array.isArray(i)&&!i.includes(c))return;(u!==void 0||o)&&s.items.push(ar(c,u,r))};if(t instanceof Map)for(let[c,u]of t)l(c,u);else if(t&&typeof t=="object")for(let c of Object.keys(t))l(c,t[c]);return typeof n.sortMapEntries=="function"&&s.items.sort(n.sortMapEntries),s}add(n,t){let r;Ce(n)?r=n:!n||typeof n!="object"||!("key"in n)?r=new Be(n,n?.value):r=new Be(n.key,n.value);let o=mn(this.items,r.key),i=this.schema?.sortMapEntries;if(o){if(!t)throw new Error(`Key ${r.key} already set`);Se(o.value)&&Ei(r.value)?o.value.value=r.value:o.value=r.value}else if(i){let s=this.items.findIndex(l=>i(r,l)<0);s===-1?this.items.push(r):this.items.splice(s,0,r)}else this.items.push(r)}delete(n){let t=mn(this.items,n);return t?this.items.splice(this.items.indexOf(t),1).length>0:!1}get(n,t){let o=mn(this.items,n)?.value;return(!t&&Se(o)?o.value:o)??void 0}has(n){return!!mn(this.items,n)}set(n,t){this.add(new Be(n,t),!0)}toJSON(n,t,r){let o=r?new r:t?.mapAsMap?new Map:{};t?.onCreate&&t.onCreate(o);for(let i of this.items)Di(t,o,i);return o}toString(n,t,r){if(!n)return JSON.stringify(this);for(let o of this.items)if(!Ce(o))throw new Error(`Map items must all be pairs; found ${JSON.stringify(o)} instead`);return!n.allNullValues&&this.hasAllNullValues(!1)&&(n=Object.assign({},n,{allNullValues:!0})),Ri(this,n,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:n.indent||"",onChompKeep:r,onComment:t})}};var Ot={collection:"map",default:!0,nodeClass:Ke,tag:"tag:yaml.org,2002:map",resolve(e,n){return Mt(e)||n("Expected a mapping for this tag"),e},createNode:(e,n,t)=>Ke.from(e,n,t)};var Qe=class extends or{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(n){super(en,n),this.items=[]}add(n){this.items.push(n)}delete(n){let t=Li(n);return typeof t!="number"?!1:this.items.splice(t,1).length>0}get(n,t){let r=Li(n);if(typeof r!="number")return;let o=this.items[r];return!t&&Se(o)?o.value:o}has(n){let t=Li(n);return typeof t=="number"&&t<this.items.length}set(n,t){let r=Li(n);if(typeof r!="number")throw new Error(`Expected a valid index, not ${n}.`);let o=this.items[r];Se(o)&&Ei(t)?o.value=t:this.items[r]=t}toJSON(n,t){let r=[];t?.onCreate&&t.onCreate(r);let o=0;for(let i of this.items)r.push(Ge(i,String(o++),t));return r}toString(n,t,r){return n?Ri(this,n,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(n.indent||"")+"  ",onChompKeep:r,onComment:t}):JSON.stringify(this)}static from(n,t,r){let{replacer:o}=r,i=new this(n);if(t&&Symbol.iterator in Object(t)){let s=0;for(let l of t){if(typeof o=="function"){let c=t instanceof Set?l:String(s++);l=o.call(t,c,l)}i.items.push(nn(l,void 0,r))}}return i}};function Li(e){let n=Se(e)?e.value:e;return n&&typeof n=="string"&&(n=Number(n)),typeof n=="number"&&Number.isInteger(n)&&n>=0?n:null}var Dt={collection:"seq",default:!0,nodeClass:Qe,tag:"tag:yaml.org,2002:seq",resolve(e,n){return It(e)||n("Expected a sequence for this tag"),e},createNode:(e,n,t)=>Qe.from(e,n,t)};var hn={identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify(e,n,t,r){return n=Object.assign({actualString:!0},n),Dn(e,n,t,r)}};var Pn={identify:e=>e==null,createNode:()=>new ue(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new ue(null),stringify:({source:e},n)=>typeof e=="string"&&Pn.test.test(e)?e:n.options.nullStr};var io={identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new ue(e[0]==="t"||e[0]==="T"),stringify({source:e,value:n},t){if(e&&io.test.test(e)){let r=e[0]==="t"||e[0]==="T";if(n===r)return e}return n?t.options.trueStr:t.options.falseStr}};function et({format:e,minFractionDigits:n,tag:t,value:r}){if(typeof r=="bigint")return String(r);let o=typeof r=="number"?r:Number(r);if(!isFinite(o))return isNaN(o)?".nan":o<0?"-.inf":".inf";let i=Object.is(r,-0)?"-0":JSON.stringify(r);if(!e&&n&&(!t||t==="tag:yaml.org,2002:float")&&/^-?\d/.test(i)&&!i.includes("e")){let s=i.indexOf(".");s<0&&(s=i.length,i+=".");let l=n-(i.length-s-1);for(;l-- >0;)i+="0"}return i}var $i={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:et},Hi={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let n=Number(e.value);return isFinite(n)?n.toExponential():et(e)}},Vi={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let n=new ue(parseFloat(e)),t=e.indexOf(".");return t!==-1&&e[e.length-1]==="0"&&(n.minFractionDigits=e.length-t-1),n},stringify:et};var zi=e=>typeof e=="bigint"||Number.isInteger(e),Ia=(e,n,t,{intAsBigInt:r})=>r?BigInt(e):parseInt(e.substring(n),t);function Jc(e,n,t){let{value:r}=e;return zi(r)&&r>=0?t+r.toString(n):et(e)}var Bi={identify:e=>zi(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(e,n,t)=>Ia(e,2,8,t),stringify:e=>Jc(e,8,"0o")},Fi={identify:zi,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(e,n,t)=>Ia(e,0,10,t),stringify:et},ji={identify:e=>zi(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(e,n,t)=>Ia(e,2,16,t),stringify:e=>Jc(e,16,"0x")};var Zc=[Ot,Dt,hn,Pn,io,Bi,Fi,ji,$i,Hi,Vi];function Qc(e){return typeof e=="bigint"||Number.isInteger(e)}var Ki=({value:e})=>JSON.stringify(e),Uh=[{identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify:Ki},{identify:e=>e==null,createNode:()=>new ue(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:Ki},{identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:e=>e==="true",stringify:Ki},{identify:Qc,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,n,{intAsBigInt:t})=>t?BigInt(e):parseInt(e,10),stringify:({value:e})=>Qc(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:Ki}],Yh={default:!0,tag:"",test:/^/,resolve(e,n){return n(`Unresolved plain scalar ${JSON.stringify(e)}`),e}},eu=[Ot,Dt].concat(Uh,Yh);var so={identify:e=>e instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(e,n){if(typeof atob=="function"){let t=atob(e.replace(/[\n\r]/g,"")),r=new Uint8Array(t.length);for(let o=0;o<t.length;++o)r[o]=t.charCodeAt(o);return r}else return n("This environment does not support reading binary tags; either Buffer or atob is required"),e},stringify({comment:e,type:n,value:t},r,o,i){if(!t)return"";let s=t,l;if(typeof btoa=="function"){let c="";for(let u=0;u<s.length;++u)c+=String.fromCharCode(s[u]);l=btoa(c)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(n??(n=ue.BLOCK_LITERAL),n!==ue.QUOTE_DOUBLE){let c=Math.max(r.options.lineWidth-r.indent.length,r.options.minContentWidth),u=Math.ceil(l.length/c),f=new Array(u);for(let m=0,p=0;m<u;++m,p+=c)f[m]=l.substr(p,c);l=f.join(n===ue.BLOCK_LITERAL?`
`:" ")}return Dn({comment:e,type:n,value:l},r,o,i)}};function Aa(e,n){if(It(e))for(let t=0;t<e.items.length;++t){let r=e.items[t];if(!Ce(r)){if(Mt(r)){r.items.length>1&&n("Each pair must have its own sequence indicator");let o=r.items[0]||new Be(new ue(null));if(r.commentBefore&&(o.key.commentBefore=o.key.commentBefore?`${r.commentBefore}
${o.key.commentBefore}`:r.commentBefore),r.comment){let i=o.value??o.key;i.comment=i.comment?`${r.comment}
${i.comment}`:r.comment}r=o}e.items[t]=Ce(r)?r:new Be(r)}}else n("Expected a sequence for this tag");return e}function Oa(e,n,t){let{replacer:r}=t,o=new Qe(e);o.tag="tag:yaml.org,2002:pairs";let i=0;if(n&&Symbol.iterator in Object(n))for(let s of n){typeof r=="function"&&(s=r.call(n,String(i++),s));let l,c;if(Array.isArray(s))if(s.length===2)l=s[0],c=s[1];else throw new TypeError(`Expected [key, value] tuple: ${s}`);else if(s&&s instanceof Object){let u=Object.keys(s);if(u.length===1)l=u[0],c=s[l];else throw new TypeError(`Expected tuple with one key, not ${u.length} keys`)}else l=s;o.items.push(ar(l,c,t))}return o}var ao={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:Aa,createNode:Oa};var lr=class e extends Qe{constructor(){super(),this.add=Ke.prototype.add.bind(this),this.delete=Ke.prototype.delete.bind(this),this.get=Ke.prototype.get.bind(this),this.has=Ke.prototype.has.bind(this),this.set=Ke.prototype.set.bind(this),this.tag=e.tag}toJSON(n,t){if(!t)return super.toJSON(n);let r=new Map;t?.onCreate&&t.onCreate(r);for(let o of this.items){let i,s;if(Ce(o)?(i=Ge(o.key,"",t),s=Ge(o.value,i,t)):i=Ge(o,"",t),r.has(i))throw new Error("Ordered maps must not include duplicate keys");r.set(i,s)}return r}static from(n,t,r){let o=Oa(n,t,r),i=new this;return i.items=o.items,i}};lr.tag="tag:yaml.org,2002:omap";var lo={collection:"seq",identify:e=>e instanceof Map,nodeClass:lr,default:!1,tag:"tag:yaml.org,2002:omap",resolve(e,n){let t=Aa(e,n),r=[];for(let{key:o}of t.items)Se(o)&&(r.includes(o.value)?n(`Ordered maps must not include duplicate keys: ${o.value}`):r.push(o.value));return Object.assign(new lr,t)},createNode:(e,n,t)=>lr.from(e,n,t)};function tu({value:e,source:n},t){return n&&(e?Da:Pa).test.test(n)?n:e?t.options.trueStr:t.options.falseStr}var Da={identify:e=>e===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new ue(!0),stringify:tu},Pa={identify:e=>e===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new ue(!1),stringify:tu};var nu={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:et},ru={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,"")),stringify(e){let n=Number(e.value);return isFinite(n)?n.toExponential():et(e)}},ou={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let n=new ue(parseFloat(e.replace(/_/g,""))),t=e.indexOf(".");if(t!==-1){let r=e.substring(t+1).replace(/_/g,"");r[r.length-1]==="0"&&(n.minFractionDigits=r.length)}return n},stringify:et};var co=e=>typeof e=="bigint"||Number.isInteger(e);function qi(e,n,t,{intAsBigInt:r}){let o=e[0];if((o==="-"||o==="+")&&(n+=1),e=e.substring(n).replace(/_/g,""),r){switch(t){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`;break}let s=BigInt(e);return o==="-"?BigInt(-1)*s:s}let i=parseInt(e,t);return o==="-"?-1*i:i}function Ra(e,n,t){let{value:r}=e;if(co(r)){let o=r.toString(n);return r<0?"-"+t+o.substr(1):t+o}return et(e)}var iu={identify:co,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(e,n,t)=>qi(e,2,2,t),stringify:e=>Ra(e,2,"0b")},su={identify:co,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(e,n,t)=>qi(e,1,8,t),stringify:e=>Ra(e,8,"0")},au={identify:co,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,n,t)=>qi(e,0,10,t),stringify:et},lu={identify:co,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,n,t)=>qi(e,2,16,t),stringify:e=>Ra(e,16,"0x")};var cr=class e extends Ke{constructor(n){super(n),this.tag=e.tag}add(n){let t;Ce(n)?t=n:n&&typeof n=="object"&&"key"in n&&"value"in n&&n.value===null?t=new Be(n.key,null):t=new Be(n,null),mn(this.items,t.key)||this.items.push(t)}get(n,t){let r=mn(this.items,n);return!t&&Ce(r)?Se(r.key)?r.key.value:r.key:r}set(n,t){if(typeof t!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);let r=mn(this.items,n);r&&!t?this.items.splice(this.items.indexOf(r),1):!r&&t&&this.items.push(new Be(n))}toJSON(n,t){return super.toJSON(n,t,Set)}toString(n,t,r){if(!n)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},n,{allNullValues:!0}),t,r);throw new Error("Set items must all have null values")}static from(n,t,r){let{replacer:o}=r,i=new this(n);if(t&&Symbol.iterator in Object(t))for(let s of t)typeof o=="function"&&(s=o.call(t,s,s)),i.items.push(ar(s,null,r));return i}};cr.tag="tag:yaml.org,2002:set";var uo={collection:"map",identify:e=>e instanceof Set,nodeClass:cr,default:!1,tag:"tag:yaml.org,2002:set",createNode:(e,n,t)=>cr.from(e,n,t),resolve(e,n){if(Mt(e)){if(e.hasAllNullValues(!0))return Object.assign(new cr,e);n("Set items must all have null values")}else n("Expected a mapping for this tag");return e}};function La(e,n){let t=e[0],r=t==="-"||t==="+"?e.substring(1):e,o=s=>n?BigInt(s):Number(s),i=r.replace(/_/g,"").split(":").reduce((s,l)=>s*o(60)+o(l),o(0));return t==="-"?o(-1)*i:i}function cu(e){let{value:n}=e,t=s=>s;if(typeof n=="bigint")t=s=>BigInt(s);else if(isNaN(n)||!isFinite(n))return et(e);let r="";n<0&&(r="-",n*=t(-1));let o=t(60),i=[n%o];return n<60?i.unshift(0):(n=(n-i[0])/o,i.unshift(n%o),n>=60&&(n=(n-i[0])/o,i.unshift(n))),r+i.map(s=>String(s).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}var Ui={identify:e=>typeof e=="bigint"||Number.isInteger(e),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,n,{intAsBigInt:t})=>La(e,t),stringify:cu},Yi={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>La(e,!1),stringify:cu},ur={identify:e=>e instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(e){let n=e.match(ur.test);if(!n)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");let[,t,r,o,i,s,l]=n.map(Number),c=n[7]?Number((n[7]+"00").substr(1,3)):0,u=Date.UTC(t,r-1,o,i||0,s||0,l||0,c),f=n[8];if(f&&f!=="Z"){let m=La(f,!1);Math.abs(m)<30&&(m*=60),u-=6e4*m}return new Date(u)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,"")??""};var $a=[Ot,Dt,hn,Pn,Da,Pa,iu,su,au,lu,nu,ru,ou,so,At,lo,ao,uo,Ui,Yi,ur];var uu=new Map([["core",Zc],["failsafe",[Ot,Dt,hn]],["json",eu],["yaml11",$a],["yaml-1.1",$a]]),du={binary:so,bool:io,float:Vi,floatExp:Hi,floatNaN:$i,floatTime:Yi,int:Fi,intHex:ji,intOct:Bi,intTime:Ui,map:Ot,merge:At,null:Pn,omap:lo,pairs:ao,seq:Dt,set:uo,timestamp:ur},fu={"tag:yaml.org,2002:binary":so,"tag:yaml.org,2002:merge":At,"tag:yaml.org,2002:omap":lo,"tag:yaml.org,2002:pairs":ao,"tag:yaml.org,2002:set":uo,"tag:yaml.org,2002:timestamp":ur};function Gi(e,n,t){let r=uu.get(n);if(r&&!e)return t&&!r.includes(At)?r.concat(At):r.slice();let o=r;if(!o)if(Array.isArray(e))o=[];else{let i=Array.from(uu.keys()).filter(s=>s!=="yaml11").map(s=>JSON.stringify(s)).join(", ");throw new Error(`Unknown schema "${n}"; use one of ${i} or define customTags array`)}if(Array.isArray(e))for(let i of e)o=o.concat(i);else typeof e=="function"&&(o=e(o.slice()));return t&&(o=o.concat(At)),o.reduce((i,s)=>{let l=typeof s=="string"?du[s]:s;if(!l){let c=JSON.stringify(s),u=Object.keys(du).map(f=>JSON.stringify(f)).join(", ");throw new Error(`Unknown custom tag ${c}; use one of ${u}`)}return i.includes(l)||i.push(l),i},[])}var Gh=(e,n)=>e.key<n.key?-1:e.key>n.key?1:0,fo=class e{constructor({compat:n,customTags:t,merge:r,resolveKnownTags:o,schema:i,sortMapEntries:s,toStringDefaults:l}){this.compat=Array.isArray(n)?Gi(n,"compat"):n?Gi(null,n):null,this.name=typeof i=="string"&&i||"core",this.knownTags=o?fu:{},this.tags=Gi(t,this.name,r),this.toStringOptions=l??null,Object.defineProperty(this,Ct,{value:Ot}),Object.defineProperty(this,ft,{value:hn}),Object.defineProperty(this,en,{value:Dt}),this.sortMapEntries=typeof s=="function"?s:s===!0?Gh:null}clone(){let n=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return n.tags=this.tags.slice(),n}};function pu(e,n){let t=[],r=n.directives===!0;if(n.directives!==!1&&e.directives){let c=e.directives.toString(e);c?(t.push(c),r=!0):e.directives.docStart&&(r=!0)}r&&t.push("---");let o=Ii(e,n),{commentString:i}=o.options;if(e.commentBefore){t.length!==1&&t.unshift("");let c=i(e.commentBefore);t.unshift(bt(c,""))}let s=!1,l=null;if(e.contents){if(Me(e.contents)){if(e.contents.spaceBefore&&r&&t.push(""),e.contents.commentBefore){let f=i(e.contents.commentBefore);t.push(bt(f,""))}o.forceBlockIndent=!!e.comment,l=e.contents.comment}let c=l?void 0:()=>s=!0,u=rn(e.contents,o,()=>l=null,c);l&&(u+=Ut(u,"",i(l))),(u[0]==="|"||u[0]===">")&&t[t.length-1]==="---"?t[t.length-1]=`--- ${u}`:t.push(u)}else t.push(rn(e.contents,o));if(e.directives?.docEnd)if(e.comment){let c=i(e.comment);c.includes(`
`)?(t.push("..."),t.push(bt(c,""))):t.push(`... ${c}`)}else t.push("...");else{let c=e.comment;c&&s&&(c=c.replace(/^\n+/,"")),c&&((!s||l)&&t[t.length-1]!==""&&t.push(""),t.push(bt(i(c),"")))}return t.join(`
`)+`
`}var gn=class e{constructor(n,t,r){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,ot,{value:vi});let o=null;typeof t=="function"||Array.isArray(t)?o=t:r===void 0&&t&&(r=t,t=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},r);this.options=i;let{version:s}=i;r?._directives?(this.directives=r._directives.atDocument(),this.directives.yaml.explicit&&(s=this.directives.yaml.version)):this.directives=new qt({version:s}),this.setSchema(s,r),this.contents=n===void 0?null:this.createNode(n,o,r)}clone(){let n=Object.create(e.prototype,{[ot]:{value:vi}});return n.commentBefore=this.commentBefore,n.comment=this.comment,n.errors=this.errors.slice(),n.warnings=this.warnings.slice(),n.options=Object.assign({},this.options),this.directives&&(n.directives=this.directives.clone()),n.schema=this.schema.clone(),n.contents=Me(this.contents)?this.contents.clone(n.schema):this.contents,this.range&&(n.range=this.range.slice()),n}add(n){dr(this.contents)&&this.contents.add(n)}addIn(n,t){dr(this.contents)&&this.contents.addIn(n,t)}createAlias(n,t){if(!n.anchor){let r=Sa(this);n.anchor=!t||r.has(t)?Na(t||"a",r):t}return new tn(n.anchor)}createNode(n,t,r){let o;if(typeof t=="function")n=t.call({"":n},"",n),o=t;else if(Array.isArray(t)){let w=E=>typeof E=="number"||E instanceof String||E instanceof Number,y=t.filter(w).map(String);y.length>0&&(t=t.concat(y)),o=t}else r===void 0&&t&&(r=t,t=void 0);let{aliasDuplicateObjects:i,anchorPrefix:s,flow:l,keepUndefined:c,onTagObj:u,tag:f}=r??{},{onAnchor:m,setAnchors:p,sourceObjects:h}=qc(this,s||"a"),b={aliasDuplicateObjects:i??!0,keepUndefined:c??!1,onAnchor:m,onTagObj:u,replacer:o,schema:this.schema,sourceObjects:h},g=nn(n,f,b);return l&&Ae(g)&&(g.flow=!0),p(),g}createPair(n,t,r={}){let o=this.createNode(n,null,r),i=this.createNode(t,null,r);return new Be(o,i)}delete(n){return dr(this.contents)?this.contents.delete(n):!1}deleteIn(n){return ir(n)?this.contents==null?!1:(this.contents=null,!0):dr(this.contents)?this.contents.deleteIn(n):!1}get(n,t){return Ae(this.contents)?this.contents.get(n,t):void 0}getIn(n,t){return ir(n)?!t&&Se(this.contents)?this.contents.value:this.contents:Ae(this.contents)?this.contents.getIn(n,t):void 0}has(n){return Ae(this.contents)?this.contents.has(n):!1}hasIn(n){return ir(n)?this.contents!==void 0:Ae(this.contents)?this.contents.hasIn(n):!1}set(n,t){this.contents==null?this.contents=to(this.schema,[n],t):dr(this.contents)&&this.contents.set(n,t)}setIn(n,t){ir(n)?this.contents=t:this.contents==null?this.contents=to(this.schema,Array.from(n),t):dr(this.contents)&&this.contents.setIn(n,t)}setSchema(n,t={}){typeof n=="number"&&(n=String(n));let r;switch(n){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new qt({version:"1.1"}),r={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=n:this.directives=new qt({version:n}),r={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,r=null;break;default:{let o=JSON.stringify(n);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${o}`)}}if(t.schema instanceof Object)this.schema=t.schema;else if(r)this.schema=new fo(Object.assign(r,t));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:n,jsonArg:t,mapAsMap:r,maxAliasCount:o,onAnchor:i,reviver:s}={}){let l={anchors:new Map,doc:this,keep:!n,mapAsMap:r===!0,mapKeyWarned:!1,maxAliasCount:typeof o=="number"?o:100},c=Ge(this.contents,t??"",l);if(typeof i=="function")for(let{count:u,res:f}of l.anchors.values())i(f,u);return typeof s=="function"?fn(s,{"":c},"",c):c}toJSON(n,t){return this.toJS({json:!0,jsonArg:n,mapAsMap:!1,onAnchor:t})}toString(n={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in n&&(!Number.isInteger(n.indent)||Number(n.indent)<=0)){let t=JSON.stringify(n.indent);throw new Error(`"indent" option must be a positive integer, not ${t}`)}return pu(this,n)}};function dr(e){if(Ae(e))return!0;throw new Error("Expected a YAML collection as document contents")}var po=class extends Error{constructor(n,t,r,o){super(),this.name=n,this.code=r,this.message=o,this.pos=t}},Pt=class extends po{constructor(n,t,r){super("YAMLParseError",n,t,r)}},mo=class extends po{constructor(n,t,r){super("YAMLWarning",n,t,r)}},Ha=(e,n)=>t=>{if(t.pos[0]===-1)return;t.linePos=t.pos.map(l=>n.linePos(l));let{line:r,col:o}=t.linePos[0];t.message+=` at line ${r}, column ${o}`;let i=o-1,s=e.substring(n.lineStarts[r-1],n.lineStarts[r]).replace(/[\n\r]+$/,"");if(i>=60&&s.length>80){let l=Math.min(i-39,s.length-79);s="\u2026"+s.substring(l),i-=l-1}if(s.length>80&&(s=s.substring(0,79)+"\u2026"),r>1&&/^ *$/.test(s.substring(0,i))){let l=e.substring(n.lineStarts[r-2],n.lineStarts[r-1]);l.length>80&&(l=l.substring(0,79)+`\u2026
`),s=l+s}if(/[^ ]/.test(s)){let l=1,c=t.linePos[1];c?.line===r&&c.col>o&&(l=Math.max(1,Math.min(c.col-o,80-i)));let u=" ".repeat(i)+"^".repeat(l);t.message+=`:

${s}
${u}
`}};function Yt(e,{flow:n,indicator:t,next:r,offset:o,onError:i,parentIndent:s,startOnNewline:l}){let c=!1,u=l,f=l,m="",p="",h=!1,b=!1,g=null,w=null,y=null,E=null,v=null,S=null,N=null;for(let I of e)switch(b&&(I.type!=="space"&&I.type!=="newline"&&I.type!=="comma"&&i(I.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),b=!1),g&&(u&&I.type!=="comment"&&I.type!=="newline"&&i(g,"TAB_AS_INDENT","Tabs are not allowed as indentation"),g=null),I.type){case"space":!n&&(t!=="doc-start"||r?.type!=="flow-collection")&&I.source.includes("	")&&(g=I),f=!0;break;case"comment":{f||i(I,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let H=I.source.substring(1)||" ";m?m+=p+H:m=H,p="",u=!1;break}case"newline":u?m?m+=I.source:(!S||t!=="seq-item-ind")&&(c=!0):p+=I.source,u=!0,h=!0,(w||y)&&(E=I),f=!0;break;case"anchor":w&&i(I,"MULTIPLE_ANCHORS","A node can have at most one anchor"),I.source.endsWith(":")&&i(I.offset+I.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),w=I,N??(N=I.offset),u=!1,f=!1,b=!0;break;case"tag":{y&&i(I,"MULTIPLE_TAGS","A node can have at most one tag"),y=I,N??(N=I.offset),u=!1,f=!1,b=!0;break}case t:(w||y)&&i(I,"BAD_PROP_ORDER",`Anchors and tags must be after the ${I.source} indicator`),S&&i(I,"UNEXPECTED_TOKEN",`Unexpected ${I.source} in ${n??"collection"}`),S=I,u=t==="seq-item-ind"||t==="explicit-key-ind",f=!1;break;case"comma":if(n){v&&i(I,"UNEXPECTED_TOKEN",`Unexpected , in ${n}`),v=I,u=!1,f=!1;break}default:i(I,"UNEXPECTED_TOKEN",`Unexpected ${I.type} token`),u=!1,f=!1}let M=e[e.length-1],O=M?M.offset+M.source.length:o;return b&&r&&r.type!=="space"&&r.type!=="newline"&&r.type!=="comma"&&(r.type!=="scalar"||r.source!=="")&&i(r.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),g&&(u&&g.indent<=s||r?.type==="block-map"||r?.type==="block-seq")&&i(g,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:v,found:S,spaceBefore:c,comment:m,hasNewline:h,anchor:w,tag:y,newlineAfterProp:E,end:O,start:N??O}}function wn(e){if(!e)return null;switch(e.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(e.source.includes(`
`))return!0;if(e.end){for(let n of e.end)if(n.type==="newline")return!0}return!1;case"flow-collection":for(let n of e.items){for(let t of n.start)if(t.type==="newline")return!0;if(n.sep){for(let t of n.sep)if(t.type==="newline")return!0}if(wn(n.key)||wn(n.value))return!0}return!1;default:return!0}}function ho(e,n,t){if(n?.type==="flow-collection"){let r=n.end[0];r.indent===e&&(r.source==="]"||r.source==="}")&&wn(n)&&t(r,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function Wi(e,n,t){let{uniqueKeys:r}=e.options;if(r===!1)return!1;let o=typeof r=="function"?r:(i,s)=>i===s||Se(i)&&Se(s)&&i.value===s.value;return n.some(i=>o(i.key,t))}var mu="All mapping items must start at the same column";function hu({composeNode:e,composeEmptyNode:n},t,r,o,i){let s=i?.nodeClass??Ke,l=new s(t.schema);t.atRoot&&(t.atRoot=!1);let c=r.offset,u=null;for(let f of r.items){let{start:m,key:p,sep:h,value:b}=f,g=Yt(m,{indicator:"explicit-key-ind",next:p??h?.[0],offset:c,onError:o,parentIndent:r.indent,startOnNewline:!0}),w=!g.found;if(w){if(p&&(p.type==="block-seq"?o(c,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in p&&p.indent!==r.indent&&o(c,"BAD_INDENT",mu)),!g.anchor&&!g.tag&&!h){u=g.end,g.comment&&(l.comment?l.comment+=`
`+g.comment:l.comment=g.comment);continue}(g.newlineAfterProp||wn(p))&&o(p??m[m.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else g.found?.indent!==r.indent&&o(c,"BAD_INDENT",mu);t.atKey=!0;let y=g.end,E=p?e(t,p,g,o):n(t,y,m,null,g,o);t.schema.compat&&ho(r.indent,p,o),t.atKey=!1,Wi(t,l.items,E)&&o(y,"DUPLICATE_KEY","Map keys must be unique");let v=Yt(h??[],{indicator:"map-value-ind",next:b,offset:E.range[2],onError:o,parentIndent:r.indent,startOnNewline:!p||p.type==="block-scalar"});if(c=v.end,v.found){w&&(b?.type==="block-map"&&!v.hasNewline&&o(c,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),t.options.strict&&g.start<v.found.offset-1024&&o(E.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));let S=b?e(t,b,v,o):n(t,c,h,null,v,o);t.schema.compat&&ho(r.indent,b,o),c=S.range[2];let N=new Be(E,S);t.options.keepSourceTokens&&(N.srcToken=f),l.items.push(N)}else{w&&o(E.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),v.comment&&(E.comment?E.comment+=`
`+v.comment:E.comment=v.comment);let S=new Be(E);t.options.keepSourceTokens&&(S.srcToken=f),l.items.push(S)}}return u&&u<c&&o(u,"IMPOSSIBLE","Map comment with trailing content"),l.range=[r.offset,c,u??c],l}function gu({composeNode:e,composeEmptyNode:n},t,r,o,i){let s=i?.nodeClass??Qe,l=new s(t.schema);t.atRoot&&(t.atRoot=!1),t.atKey&&(t.atKey=!1);let c=r.offset,u=null;for(let{start:f,value:m}of r.items){let p=Yt(f,{indicator:"seq-item-ind",next:m,offset:c,onError:o,parentIndent:r.indent,startOnNewline:!0});if(!p.found)if(p.anchor||p.tag||m)m?.type==="block-seq"?o(p.end,"BAD_INDENT","All sequence items must start at the same column"):o(c,"MISSING_CHAR","Sequence item without - indicator");else{u=p.end,p.comment&&(l.comment=p.comment);continue}let h=m?e(t,m,p,o):n(t,p.end,f,null,p,o);t.schema.compat&&ho(r.indent,m,o),c=h.range[2],l.items.push(h)}return l.range=[r.offset,c,u??c],l}function Gt(e,n,t,r){let o="";if(e){let i=!1,s="";for(let l of e){let{source:c,type:u}=l;switch(u){case"space":i=!0;break;case"comment":{t&&!i&&r(l,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let f=c.substring(1)||" ";o?o+=s+f:o=f,s="";break}case"newline":o&&(s+=c),i=!0;break;default:r(l,"UNEXPECTED_TOKEN",`Unexpected ${u} at node end`)}n+=c.length}}return{comment:o,offset:n}}var Va="Block collections are not allowed within flow collections",za=e=>e&&(e.type==="block-map"||e.type==="block-seq");function wu({composeNode:e,composeEmptyNode:n},t,r,o,i){let s=r.start.source==="{",l=s?"flow map":"flow sequence",c=i?.nodeClass??(s?Ke:Qe),u=new c(t.schema);u.flow=!0;let f=t.atRoot;f&&(t.atRoot=!1),t.atKey&&(t.atKey=!1);let m=r.offset+r.start.source.length;for(let w=0;w<r.items.length;++w){let y=r.items[w],{start:E,key:v,sep:S,value:N}=y,M=Yt(E,{flow:l,indicator:"explicit-key-ind",next:v??S?.[0],offset:m,onError:o,parentIndent:r.indent,startOnNewline:!1});if(!M.found){if(!M.anchor&&!M.tag&&!S&&!N){w===0&&M.comma?o(M.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${l}`):w<r.items.length-1&&o(M.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${l}`),M.comment&&(u.comment?u.comment+=`
`+M.comment:u.comment=M.comment),m=M.end;continue}!s&&t.options.strict&&wn(v)&&o(v,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(w===0)M.comma&&o(M.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${l}`);else if(M.comma||o(M.start,"MISSING_CHAR",`Missing , between ${l} items`),M.comment){let O="";e:for(let I of E)switch(I.type){case"comma":case"space":break;case"comment":O=I.source.substring(1);break e;default:break e}if(O){let I=u.items[u.items.length-1];Ce(I)&&(I=I.value??I.key),I.comment?I.comment+=`
`+O:I.comment=O,M.comment=M.comment.substring(O.length+1)}}if(!s&&!S&&!M.found){let O=N?e(t,N,M,o):n(t,M.end,S,null,M,o);u.items.push(O),m=O.range[2],za(N)&&o(O.range,"BLOCK_IN_FLOW",Va)}else{t.atKey=!0;let O=M.end,I=v?e(t,v,M,o):n(t,O,E,null,M,o);za(v)&&o(I.range,"BLOCK_IN_FLOW",Va),t.atKey=!1;let H=Yt(S??[],{flow:l,indicator:"map-value-ind",next:N,offset:I.range[2],onError:o,parentIndent:r.indent,startOnNewline:!1});if(H.found){if(!s&&!M.found&&t.options.strict){if(S)for(let X of S){if(X===H.found)break;if(X.type==="newline"){o(X,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}M.start<H.found.offset-1024&&o(H.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else N&&("source"in N&&N.source?.[0]===":"?o(N,"MISSING_CHAR",`Missing space after : in ${l}`):o(H.start,"MISSING_CHAR",`Missing , or : between ${l} items`));let J=N?e(t,N,H,o):H.found?n(t,H.end,S,null,H,o):null;J?za(N)&&o(J.range,"BLOCK_IN_FLOW",Va):H.comment&&(I.comment?I.comment+=`
`+H.comment:I.comment=H.comment);let K=new Be(I,J);if(t.options.keepSourceTokens&&(K.srcToken=y),s){let X=u;Wi(t,X.items,I)&&o(O,"DUPLICATE_KEY","Map keys must be unique"),X.items.push(K)}else{let X=new Ke(t.schema);X.flow=!0,X.items.push(K);let G=(J??I).range;X.range=[I.range[0],G[1],G[2]],u.items.push(X)}m=J?J.range[2]:H.end}}let p=s?"}":"]",[h,...b]=r.end,g=m;if(h?.source===p)g=h.offset+h.source.length;else{let w=l[0].toUpperCase()+l.substring(1),y=f?`${w} must end with a ${p}`:`${w} in block collection must be sufficiently indented and end with a ${p}`;o(m,f?"MISSING_CHAR":"BAD_INDENT",y),h&&h.source.length!==1&&b.unshift(h)}if(b.length>0){let w=Gt(b,g,t.options.strict,o);w.comment&&(u.comment?u.comment+=`
`+w.comment:u.comment=w.comment),u.range=[r.offset,g,w.offset]}else u.range=[r.offset,g,g];return u}function Ba(e,n,t,r,o,i){let s=t.type==="block-map"?hu(e,n,t,r,i):t.type==="block-seq"?gu(e,n,t,r,i):wu(e,n,t,r,i),l=s.constructor;return o==="!"||o===l.tagName?(s.tag=l.tagName,s):(o&&(s.tag=o),s)}function bu(e,n,t,r,o){let i=r.tag,s=i?n.directives.tagName(i.source,p=>o(i,"TAG_RESOLVE_FAILED",p)):null;if(t.type==="block-seq"){let{anchor:p,newlineAfterProp:h}=r,b=p&&i?p.offset>i.offset?p:i:p??i;b&&(!h||h.offset<b.offset)&&o(b,"MISSING_CHAR","Missing newline after block sequence props")}let l=t.type==="block-map"?"map":t.type==="block-seq"?"seq":t.start.source==="{"?"map":"seq";if(!i||!s||s==="!"||s===Ke.tagName&&l==="map"||s===Qe.tagName&&l==="seq")return Ba(e,n,t,o,s);let c=n.schema.tags.find(p=>p.tag===s&&p.collection===l);if(!c){let p=n.schema.knownTags[s];if(p?.collection===l)n.schema.tags.push(Object.assign({},p,{default:!1})),c=p;else return p?o(i,"BAD_COLLECTION_TYPE",`${p.tag} used for ${l} collection, but expects ${p.collection??"scalar"}`,!0):o(i,"TAG_RESOLVE_FAILED",`Unresolved tag: ${s}`,!0),Ba(e,n,t,o,s)}let u=Ba(e,n,t,o,s,c),f=c.resolve?.(u,p=>o(i,"TAG_RESOLVE_FAILED",p),n.options)??u,m=Me(f)?f:new ue(f);return m.range=u.range,m.tag=s,c?.format&&(m.format=c.format),m}function Fa(e,n,t){let r=n.offset,o=Wh(n,e.options.strict,t);if(!o)return{value:"",type:null,comment:"",range:[r,r,r]};let i=o.mode===">"?ue.BLOCK_FOLDED:ue.BLOCK_LITERAL,s=n.source?Xh(n.source):[],l=s.length;for(let g=s.length-1;g>=0;--g){let w=s[g][1];if(w===""||w==="\r")l=g;else break}if(l===0){let g=o.chomp==="+"&&s.length>0?`
`.repeat(Math.max(1,s.length-1)):"",w=r+o.length;return n.source&&(w+=n.source.length),{value:g,type:i,comment:o.comment,range:[r,w,w]}}let c=n.indent+o.indent,u=n.offset+o.length,f=0;for(let g=0;g<l;++g){let[w,y]=s[g];if(y===""||y==="\r")o.indent===0&&w.length>c&&(c=w.length);else{w.length<c&&t(u+w.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),o.indent===0&&(c=w.length),f=g,c===0&&!e.atRoot&&t(u,"BAD_INDENT","Block scalar values in collections must be indented");break}u+=w.length+y.length+1}for(let g=s.length-1;g>=l;--g)s[g][0].length>c&&(l=g+1);let m="",p="",h=!1;for(let g=0;g<f;++g)m+=s[g][0].slice(c)+`
`;for(let g=f;g<l;++g){let[w,y]=s[g];u+=w.length+y.length+1;let E=y[y.length-1]==="\r";if(E&&(y=y.slice(0,-1)),y&&w.length<c){let S=`Block scalar lines must not be less indented than their ${o.indent?"explicit indentation indicator":"first line"}`;t(u-y.length-(E?2:1),"BAD_INDENT",S),w=""}i===ue.BLOCK_LITERAL?(m+=p+w.slice(c)+y,p=`
`):w.length>c||y[0]==="	"?(p===" "?p=`
`:!h&&p===`
`&&(p=`

`),m+=p+w.slice(c)+y,p=`
`,h=!0):y===""?p===`
`?m+=`
`:p=`
`:(m+=p+y,p=" ",h=!1)}switch(o.chomp){case"-":break;case"+":for(let g=l;g<s.length;++g)m+=`
`+s[g][0].slice(c);m[m.length-1]!==`
`&&(m+=`
`);break;default:m+=`
`}let b=r+o.length+n.source.length;return{value:m,type:i,comment:o.comment,range:[r,b,b]}}function Wh({offset:e,props:n},t,r){if(n[0].type!=="block-scalar-header")return r(n[0],"IMPOSSIBLE","Block scalar header not found"),null;let{source:o}=n[0],i=o[0],s=0,l="",c=-1;for(let p=1;p<o.length;++p){let h=o[p];if(!l&&(h==="-"||h==="+"))l=h;else{let b=Number(h);!s&&b?s=b:c===-1&&(c=e+p)}}c!==-1&&r(c,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${o}`);let u=!1,f="",m=o.length;for(let p=1;p<n.length;++p){let h=n[p];switch(h.type){case"space":u=!0;case"newline":m+=h.source.length;break;case"comment":t&&!u&&r(h,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),m+=h.source.length,f=h.source.substring(1);break;case"error":r(h,"UNEXPECTED_TOKEN",h.message),m+=h.source.length;break;default:{let b=`Unexpected token in block scalar header: ${h.type}`;r(h,"UNEXPECTED_TOKEN",b);let g=h.source;g&&typeof g=="string"&&(m+=g.length)}}}return{mode:i,indent:s,chomp:l,comment:f,length:m}}function Xh(e){let n=e.split(/\n( *)/),t=n[0],r=t.match(/^( *)/),i=[r?.[1]?[r[1],t.slice(r[1].length)]:["",t]];for(let s=1;s<n.length;s+=2)i.push([n[s],n[s+1]]);return i}function ja(e,n,t){let{offset:r,type:o,source:i,end:s}=e,l,c,u=(p,h,b)=>t(r+p,h,b);switch(o){case"scalar":l=ue.PLAIN,c=Jh(i,u);break;case"single-quoted-scalar":l=ue.QUOTE_SINGLE,c=Zh(i,u);break;case"double-quoted-scalar":l=ue.QUOTE_DOUBLE,c=Qh(i,u);break;default:return t(e,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${o}`),{value:"",type:null,comment:"",range:[r,r+i.length,r+i.length]}}let f=r+i.length,m=Gt(s,f,n,t);return{value:c,type:l,comment:m.comment,range:[r,f,m.offset]}}function Jh(e,n){let t="";switch(e[0]){case"	":t="a tab character";break;case",":t="flow indicator character ,";break;case"%":t="directive indicator character %";break;case"|":case">":{t=`block scalar indicator ${e[0]}`;break}case"@":case"`":{t=`reserved character ${e[0]}`;break}}return t&&n(0,"BAD_SCALAR_START",`Plain value cannot start with ${t}`),yu(e)}function Zh(e,n){return(e[e.length-1]!=="'"||e.length===1)&&n(e.length,"MISSING_CHAR","Missing closing 'quote"),yu(e.slice(1,-1)).replace(/''/g,"'")}function yu(e){let n=/(.*?)\r?\n/sy,t=n.exec(e);if(!t)return e;let r,o;try{r=new RegExp("(?<![ 	])[ 	]+$"),o=new RegExp("^[ 	]+|(?<![ 	])[ 	]+$","g")}catch{r=/[ \t]+$/,o=/^[ \t]+|[ \t]+$/g}let i=t[1].replace(r,""),s=" ",l=n.lastIndex;for(;t=n.exec(e);){let u=t[1].replace(o,"");u===""?s===`
`?i+=s:s=`
`:(i+=s+u,s=" "),l=n.lastIndex}let c=/[ \t]*(.*)/sy;return c.lastIndex=l,t=c.exec(e),i+s+(t?.[1]??"")}function Qh(e,n){let t="";for(let r=1;r<e.length-1;++r){let o=e[r];if(!(o==="\r"&&e[r+1]===`
`))if(o===`
`){let{fold:i,offset:s}=eg(e,r);t+=i,r=s}else if(o==="\\"){let i=e[++r],s=tg[i];if(s)t+=s;else if(i===`
`)for(i=e[r+1];i===" "||i==="	";)i=e[++r+1];else if(i==="\r"&&e[r+1]===`
`)for(i=e[++r+1];i===" "||i==="	";)i=e[++r+1];else if(i==="x"||i==="u"||i==="U"){let l=i==="x"?2:i==="u"?4:8;t+=ng(e,r+1,l,n),r+=l}else{let l=e.substr(r-1,2);n(r-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${l}`),t+=l}}else if(o===" "||o==="	"){let i=r,s=e[r+1];for(;s===" "||s==="	";)s=e[++r+1];s!==`
`&&!(s==="\r"&&e[r+2]===`
`)&&(t+=r>i?e.slice(i,r+1):o)}else t+=o}return(e[e.length-1]!=='"'||e.length===1)&&n(e.length,"MISSING_CHAR",'Missing closing "quote'),t}function eg(e,n){let t="",r=e[n+1];for(;(r===" "||r==="	"||r===`
`||r==="\r")&&!(r==="\r"&&e[n+2]!==`
`);)r===`
`&&(t+=`
`),n+=1,r=e[n+1];return t||(t=" "),{fold:t,offset:n}}var tg={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"\x85",_:"\xA0",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function ng(e,n,t,r){let o=e.substr(n,t),s=o.length===t&&/^[0-9a-fA-F]+$/.test(o)?parseInt(o,16):NaN;try{return String.fromCodePoint(s)}catch{let l=e.substr(n-2,t+2);return r(n-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${l}`),l}}function Ka(e,n,t,r){let{value:o,type:i,comment:s,range:l}=n.type==="block-scalar"?Fa(e,n,r):ja(n,e.options.strict,r),c=t?e.directives.tagName(t.source,m=>r(t,"TAG_RESOLVE_FAILED",m)):null,u;e.options.stringKeys&&e.atKey?u=e.schema[ft]:c?u=rg(e.schema,o,c,t,r):n.type==="scalar"?u=og(e,o,n,r):u=e.schema[ft];let f;try{let m=u.resolve(o,p=>r(t??n,"TAG_RESOLVE_FAILED",p),e.options);f=Se(m)?m:new ue(m)}catch(m){let p=m instanceof Error?m.message:String(m);r(t??n,"TAG_RESOLVE_FAILED",p),f=new ue(o)}return f.range=l,f.source=o,i&&(f.type=i),c&&(f.tag=c),u.format&&(f.format=u.format),s&&(f.comment=s),f}function rg(e,n,t,r,o){if(t==="!")return e[ft];let i=[];for(let l of e.tags)if(!l.collection&&l.tag===t)if(l.default&&l.test)i.push(l);else return l;for(let l of i)if(l.test?.test(n))return l;let s=e.knownTags[t];return s&&!s.collection?(e.tags.push(Object.assign({},s,{default:!1,test:void 0})),s):(o(r,"TAG_RESOLVE_FAILED",`Unresolved tag: ${t}`,t!=="tag:yaml.org,2002:str"),e[ft])}function og({atKey:e,directives:n,schema:t},r,o,i){let s=t.tags.find(l=>(l.default===!0||e&&l.default==="key")&&l.test?.test(r))||t[ft];if(t.compat){let l=t.compat.find(c=>c.default&&c.test?.test(r))??t[ft];if(s.tag!==l.tag){let c=n.tagString(s.tag),u=n.tagString(l.tag),f=`Value may be parsed as either ${c} or ${u}`;i(o,"TAG_RESOLVE_FAILED",f,!0)}}return s}function vu(e,n,t){if(n){t??(t=n.length);for(let r=t-1;r>=0;--r){let o=n[r];switch(o.type){case"space":case"comment":case"newline":e-=o.source.length;continue}for(o=n[++r];o?.type==="space";)e+=o.source.length,o=n[++r];break}}return e}var ig={composeNode:qa,composeEmptyNode:Xi};function qa(e,n,t,r){let o=e.atKey,{spaceBefore:i,comment:s,anchor:l,tag:c}=t,u,f=!0;switch(n.type){case"alias":u=sg(e,n,r),(l||c)&&r(n,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":u=Ka(e,n,c,r),l&&(u.anchor=l.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{u=bu(ig,e,n,t,r),l&&(u.anchor=l.source.substring(1))}catch(m){let p=m instanceof Error?m.message:String(m);r(n,"RESOURCE_EXHAUSTION",p)}break;default:{let m=n.type==="error"?n.message:`Unsupported token (type: ${n.type})`;r(n,"UNEXPECTED_TOKEN",m),f=!1}}return u??(u=Xi(e,n.offset,void 0,null,t,r)),l&&u.anchor===""&&r(l,"BAD_ALIAS","Anchor cannot be an empty string"),o&&e.options.stringKeys&&(!Se(u)||typeof u.value!="string"||u.tag&&u.tag!=="tag:yaml.org,2002:str")&&r(c??n,"NON_STRING_KEY","With stringKeys, all keys must be strings"),i&&(u.spaceBefore=!0),s&&(n.type==="scalar"&&n.source===""?u.comment=s:u.commentBefore=s),e.options.keepSourceTokens&&f&&(u.srcToken=n),u}function Xi(e,n,t,r,{spaceBefore:o,comment:i,anchor:s,tag:l,end:c},u){let f={type:"scalar",offset:vu(n,t,r),indent:-1,source:""},m=Ka(e,f,l,u);return s&&(m.anchor=s.source.substring(1),m.anchor===""&&u(s,"BAD_ALIAS","Anchor cannot be an empty string")),o&&(m.spaceBefore=!0),i&&(m.comment=i,m.range[2]=c),m}function sg({options:e},{offset:n,source:t,end:r},o){let i=new tn(t.substring(1));i.source===""&&o(n,"BAD_ALIAS","Alias cannot be an empty string"),i.source.endsWith(":")&&o(n+t.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);let s=n+t.length,l=Gt(r,s,e.strict,o);return i.range=[n,s,l.offset],l.comment&&(i.comment=l.comment),i}function xu(e,n,{offset:t,start:r,value:o,end:i},s){let l=Object.assign({_directives:n},e),c=new gn(void 0,l),u={atKey:!1,atRoot:!0,directives:c.directives,options:c.options,schema:c.schema},f=Yt(r,{indicator:"doc-start",next:o??i?.[0],offset:t,onError:s,parentIndent:0,startOnNewline:!0});f.found&&(c.directives.docStart=!0,o&&(o.type==="block-map"||o.type==="block-seq")&&!f.hasNewline&&s(f.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),c.contents=o?qa(u,o,f,s):Xi(u,f.end,r,null,f,s);let m=c.contents.range[2],p=Gt(i,m,!1,s);return p.comment&&(c.comment=p.comment),c.range=[t,m,p.offset],c}function go(e){if(typeof e=="number")return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:n,source:t}=e;return[n,n+(typeof t=="string"?t.length:1)]}function ku(e){let n="",t=!1,r=!1;for(let o=0;o<e.length;++o){let i=e[o];switch(i[0]){case"#":n+=(n===""?"":r?`

`:`
`)+(i.substring(1)||" "),t=!0,r=!1;break;case"%":e[o+1]?.[0]!=="#"&&(o+=1),t=!1;break;default:t||(r=!0),t=!1}}return{comment:n,afterEmptyLine:r}}var wo=class{constructor(n={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(t,r,o,i)=>{let s=go(t);i?this.warnings.push(new mo(s,r,o)):this.errors.push(new Pt(s,r,o))},this.directives=new qt({version:n.version||"1.2"}),this.options=n}decorate(n,t){let{comment:r,afterEmptyLine:o}=ku(this.prelude);if(r){let i=n.contents;if(t)n.comment=n.comment?`${n.comment}
${r}`:r;else if(o||n.directives.docStart||!i)n.commentBefore=r;else if(Ae(i)&&!i.flow&&i.items.length>0){let s=i.items[0];Ce(s)&&(s=s.key);let l=s.commentBefore;s.commentBefore=l?`${r}
${l}`:r}else{let s=i.commentBefore;i.commentBefore=s?`${r}
${s}`:r}}if(t){for(let i=0;i<this.errors.length;++i)n.errors.push(this.errors[i]);for(let i=0;i<this.warnings.length;++i)n.warnings.push(this.warnings[i])}else n.errors=this.errors,n.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:ku(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(n,t=!1,r=-1){for(let o of n)yield*this.next(o);yield*this.end(t,r)}*next(n){switch(n.type){case"directive":this.directives.add(n.source,(t,r,o)=>{let i=go(n);i[0]+=t,this.onError(i,"BAD_DIRECTIVE",r,o)}),this.prelude.push(n.source),this.atDirectives=!0;break;case"document":{let t=xu(this.options,this.directives,n,this.onError);this.atDirectives&&!t.directives.docStart&&this.onError(n,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(t,!1),this.doc&&(yield this.doc),this.doc=t,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(n.source);break;case"error":{let t=n.source?`${n.message}: ${JSON.stringify(n.source)}`:n.message,r=new Pt(go(n),"UNEXPECTED_TOKEN",t);this.atDirectives||!this.doc?this.errors.push(r):this.doc.errors.push(r);break}case"doc-end":{if(!this.doc){let r="Unexpected doc-end without preceding document";this.errors.push(new Pt(go(n),"UNEXPECTED_TOKEN",r));break}this.doc.directives.docEnd=!0;let t=Gt(n.end,n.offset+n.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),t.comment){let r=this.doc.comment;this.doc.comment=r?`${r}
${t.comment}`:t.comment}this.doc.range[2]=t.offset;break}default:this.errors.push(new Pt(go(n),"UNEXPECTED_TOKEN",`Unsupported token ${n.type}`))}}*end(n=!1,t=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(n){let r=Object.assign({_directives:this.directives},this.options),o=new gn(void 0,r);this.atDirectives&&this.onError(t,"MISSING_CHAR","Missing directives-end indicator line"),o.range=[0,t,t],this.decorate(o,!1),yield o}}};var Ua=Symbol("break visit"),ag=Symbol("skip children"),Su=Symbol("remove item");function Rn(e,n){"type"in e&&e.type==="document"&&(e={start:e.start,value:e.value}),Nu(Object.freeze([]),e,n)}Rn.BREAK=Ua;Rn.SKIP=ag;Rn.REMOVE=Su;Rn.itemAtPath=(e,n)=>{let t=e;for(let[r,o]of n){let i=t?.[r];if(i&&"items"in i)t=i.items[o];else return}return t};Rn.parentCollection=(e,n)=>{let t=Rn.itemAtPath(e,n.slice(0,-1)),r=n[n.length-1][0],o=t?.[r];if(o&&"items"in o)return o;throw new Error("Parent collection not found")};function Nu(e,n,t){let r=t(n,e);if(typeof r=="symbol")return r;for(let o of["key","value"]){let i=n[o];if(i&&"items"in i){for(let s=0;s<i.items.length;++s){let l=Nu(Object.freeze(e.concat([[o,s]])),i.items[s],t);if(typeof l=="number")s=l-1;else{if(l===Ua)return Ua;l===Su&&(i.items.splice(s,1),s-=1)}}typeof r=="function"&&o==="key"&&(r=r(n,e))}}return typeof r=="function"?r(n,e):r}var Ya="\uFEFF",Ga="",Wa="",Ji="";function Eu(e){switch(e){case Ya:return"byte-order-mark";case Ga:return"doc-mode";case Wa:return"flow-error-end";case Ji:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(e[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function Rt(e){switch(e){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}var _u=new Set("0123456789ABCDEFabcdef"),cg=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),Zi=new Set(",[]{}"),ug=new Set(` ,[]{}
\r	`),Xa=e=>!e||ug.has(e),bo=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(n,t=!1){if(n){if(typeof n!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+n:n,this.lineEndPos=null}this.atEnd=!t;let r=this.next??"stream";for(;r&&(t||this.hasChars(1));)r=yield*this.parseNext(r)}atLineEnd(){let n=this.pos,t=this.buffer[n];for(;t===" "||t==="	";)t=this.buffer[++n];return!t||t==="#"||t===`
`?!0:t==="\r"?this.buffer[n+1]===`
`:!1}charAt(n){return this.buffer[this.pos+n]}continueScalar(n){let t=this.buffer[n];if(this.indentNext>0){let r=0;for(;t===" ";)t=this.buffer[++r+n];if(t==="\r"){let o=this.buffer[r+n+1];if(o===`
`||!o&&!this.atEnd)return n+r+1}return t===`
`||r>=this.indentNext||!t&&!this.atEnd?n+r:-1}if(t==="-"||t==="."){let r=this.buffer.substr(n,3);if((r==="---"||r==="...")&&Rt(this.buffer[n+3]))return-1}return n}getLine(){let n=this.lineEndPos;return(typeof n!="number"||n!==-1&&n<this.pos)&&(n=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=n),n===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[n-1]==="\r"&&(n-=1),this.buffer.substring(this.pos,n))}hasChars(n){return this.pos+n<=this.buffer.length}setNext(n){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=n,null}peek(n){return this.buffer.substr(this.pos,n)}*parseNext(n){switch(n){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let n=this.getLine();if(n===null)return this.setNext("stream");if(n[0]===Ya&&(yield*this.pushCount(1),n=n.substring(1)),n[0]==="%"){let t=n.length,r=n.indexOf("#");for(;r!==-1;){let i=n[r-1];if(i===" "||i==="	"){t=r-1;break}else r=n.indexOf("#",r+1)}for(;;){let i=n[t-1];if(i===" "||i==="	")t-=1;else break}let o=(yield*this.pushCount(t))+(yield*this.pushSpaces(!0));return yield*this.pushCount(n.length-o),this.pushNewline(),"stream"}if(this.atLineEnd()){let t=yield*this.pushSpaces(!0);return yield*this.pushCount(n.length-t),yield*this.pushNewline(),"stream"}return yield Ga,yield*this.parseLineStart()}*parseLineStart(){let n=this.charAt(0);if(!n&&!this.atEnd)return this.setNext("line-start");if(n==="-"||n==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");let t=this.peek(3);if((t==="---"||t==="...")&&Rt(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,t==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!Rt(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[n,t]=this.peek(2);if(!t&&!this.atEnd)return this.setNext("block-start");if((n==="-"||n==="?"||n===":")&&Rt(t)){let r=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=r,"block-start"}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);let n=this.getLine();if(n===null)return this.setNext("doc");let t=yield*this.pushIndicators();switch(n[t]){case"#":yield*this.pushCount(n.length-t);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(Xa),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return t+=yield*this.parseBlockScalarHeader(),t+=yield*this.pushSpaces(!0),yield*this.pushCount(n.length-t),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let n,t,r=-1;do n=yield*this.pushNewline(),n>0?(t=yield*this.pushSpaces(!1),this.indentValue=r=t):t=0,t+=yield*this.pushSpaces(!0);while(n+t>0);let o=this.getLine();if(o===null)return this.setNext("flow");if((r!==-1&&r<this.indentNext&&o[0]!=="#"||r===0&&(o.startsWith("---")||o.startsWith("..."))&&Rt(o[3]))&&!(r===this.indentNext-1&&this.flowLevel===1&&(o[0]==="]"||o[0]==="}")))return this.flowLevel=0,yield Wa,yield*this.parseLineStart();let i=0;for(;o[i]===",";)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),o[i]){case void 0:return"flow";case"#":return yield*this.pushCount(o.length-i),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(Xa),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{let s=this.charAt(1);if(this.flowKey||Rt(s)||s===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let n=this.charAt(0),t=this.buffer.indexOf(n,this.pos+1);if(n==="'")for(;t!==-1&&this.buffer[t+1]==="'";)t=this.buffer.indexOf("'",t+2);else for(;t!==-1;){let i=0;for(;this.buffer[t-1-i]==="\\";)i+=1;if(i%2===0)break;t=this.buffer.indexOf('"',t+1)}let r=this.buffer.substring(0,t),o=r.indexOf(`
`,this.pos);if(o!==-1){for(;o!==-1;){let i=this.continueScalar(o+1);if(i===-1)break;o=r.indexOf(`
`,i)}o!==-1&&(t=o-(r[o-1]==="\r"?2:1))}if(t===-1){if(!this.atEnd)return this.setNext("quoted-scalar");t=this.buffer.length}return yield*this.pushToIndex(t+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let n=this.pos;for(;;){let t=this.buffer[++n];if(t==="+")this.blockScalarKeep=!0;else if(t>"0"&&t<="9")this.blockScalarIndent=Number(t)-1;else if(t!=="-")break}return yield*this.pushUntil(t=>Rt(t)||t==="#")}*parseBlockScalar(){let n=this.pos-1,t=0,r;e:for(let i=this.pos;r=this.buffer[i];++i)switch(r){case" ":t+=1;break;case`
`:n=i,t=0;break;case"\r":{let s=this.buffer[i+1];if(!s&&!this.atEnd)return this.setNext("block-scalar");if(s===`
`)break}default:break e}if(!r&&!this.atEnd)return this.setNext("block-scalar");if(t>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=t:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let i=this.continueScalar(n+1);if(i===-1)break;n=this.buffer.indexOf(`
`,i)}while(n!==-1);if(n===-1){if(!this.atEnd)return this.setNext("block-scalar");n=this.buffer.length}}let o=n+1;for(r=this.buffer[o];r===" ";)r=this.buffer[++o];if(r==="	"){for(;r==="	"||r===" "||r==="\r"||r===`
`;)r=this.buffer[++o];n=o-1}else if(!this.blockScalarKeep)do{let i=n-1,s=this.buffer[i];s==="\r"&&(s=this.buffer[--i]);let l=i;for(;s===" ";)s=this.buffer[--i];if(s===`
`&&i>=this.pos&&i+1+t>l)n=i;else break}while(!0);return yield Ji,yield*this.pushToIndex(n+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let n=this.flowLevel>0,t=this.pos-1,r=this.pos-1,o;for(;o=this.buffer[++r];)if(o===":"){let i=this.buffer[r+1];if(Rt(i)||n&&Zi.has(i))break;t=r}else if(Rt(o)){let i=this.buffer[r+1];if(o==="\r"&&(i===`
`?(r+=1,o=`
`,i=this.buffer[r+1]):t=r),i==="#"||n&&Zi.has(i))break;if(o===`
`){let s=this.continueScalar(r+1);if(s===-1)break;r=Math.max(r,s-2)}}else{if(n&&Zi.has(o))break;t=r}return!o&&!this.atEnd?this.setNext("plain-scalar"):(yield Ji,yield*this.pushToIndex(t+1,!0),n?"flow":"doc")}*pushCount(n){return n>0?(yield this.buffer.substr(this.pos,n),this.pos+=n,n):0}*pushToIndex(n,t){let r=this.buffer.slice(this.pos,n);return r?(yield r,this.pos+=r.length,r.length):(t&&(yield""),0)}*pushIndicators(){let n=0;e:for(;;){switch(this.charAt(0)){case"!":n+=yield*this.pushTag(),n+=yield*this.pushSpaces(!0);continue e;case"&":n+=yield*this.pushUntil(Xa),n+=yield*this.pushSpaces(!0);continue e;case"-":case"?":case":":{let t=this.flowLevel>0,r=this.charAt(1);if(Rt(r)||t&&Zi.has(r)){t?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,n+=yield*this.pushCount(1),n+=yield*this.pushSpaces(!0);continue e}}}break e}return n}*pushTag(){if(this.charAt(1)==="<"){let n=this.pos+2,t=this.buffer[n];for(;!Rt(t)&&t!==">";)t=this.buffer[++n];return yield*this.pushToIndex(t===">"?n+1:n,!1)}else{let n=this.pos+1,t=this.buffer[n];for(;t;)if(cg.has(t))t=this.buffer[++n];else if(t==="%"&&_u.has(this.buffer[n+1])&&_u.has(this.buffer[n+2]))t=this.buffer[n+=3];else break;return yield*this.pushToIndex(n,!1)}}*pushNewline(){let n=this.buffer[this.pos];return n===`
`?yield*this.pushCount(1):n==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(n){let t=this.pos-1,r;do r=this.buffer[++t];while(r===" "||n&&r==="	");let o=t-this.pos;return o>0&&(yield this.buffer.substr(this.pos,o),this.pos=t),o}*pushUntil(n){let t=this.pos,r=this.buffer[t];for(;!n(r);)r=this.buffer[++t];return yield*this.pushToIndex(t,!1)}};var yo=class{constructor(){this.lineStarts=[],this.addNewLine=n=>this.lineStarts.push(n),this.linePos=n=>{let t=0,r=this.lineStarts.length;for(;t<r;){let i=t+r>>1;this.lineStarts[i]<n?t=i+1:r=i}if(this.lineStarts[t]===n)return{line:t+1,col:1};if(t===0)return{line:0,col:n};let o=this.lineStarts[t-1];return{line:t,col:n-o+1}}}};function bn(e,n){for(let t=0;t<e.length;++t)if(e[t].type===n)return!0;return!1}function Cu(e){for(let n=0;n<e.length;++n)switch(e[n].type){case"space":case"comment":case"newline":break;default:return n}return-1}function Mu(e){switch(e?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function Qi(e){switch(e.type){case"document":return e.start;case"block-map":{let n=e.items[e.items.length-1];return n.sep??n.start}case"block-seq":return e.items[e.items.length-1].start;default:return[]}}function fr(e){if(e.length===0)return[];let n=e.length;e:for(;--n>=0;)switch(e[n].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;e[++n]?.type==="space";);return e.splice(n,e.length)}function es(e,n){if(n.length<1e5)Array.prototype.push.apply(e,n);else for(let t=0;t<n.length;++t)e.push(n[t])}function Tu(e){if(e.start.type==="flow-seq-start")for(let n of e.items)n.sep&&!n.value&&!bn(n.start,"explicit-key-ind")&&!bn(n.sep,"map-value-ind")&&(n.key&&(n.value=n.key),delete n.key,Mu(n.value)?n.value.end?es(n.value.end,n.sep):n.value.end=n.sep:es(n.start,n.sep),delete n.sep)}var vo=class{constructor(n){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new bo,this.onNewLine=n}*parse(n,t=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let r of this.lexer.lex(n,t))yield*this.next(r);t||(yield*this.end())}*next(n){if(this.source=n,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=n.length;return}let t=Eu(n);if(t)if(t==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=t,yield*this.step(),t){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+n.length);break;case"space":this.atNewLine&&n[0]===" "&&(this.indent+=n.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=n.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=n.length}else{let r=`Not a YAML token: ${n}`;yield*this.pop({type:"error",offset:this.offset,message:r,source:n}),this.offset+=n.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let n=this.peek(1);if(this.type==="doc-end"&&n?.type!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!n)return yield*this.stream();switch(n.type){case"document":return yield*this.document(n);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(n);case"block-scalar":return yield*this.blockScalar(n);case"block-map":return yield*this.blockMap(n);case"block-seq":return yield*this.blockSequence(n);case"flow-collection":return yield*this.flowCollection(n);case"doc-end":return yield*this.documentEnd(n)}yield*this.pop()}peek(n){return this.stack[this.stack.length-n]}*pop(n){let t=n??this.stack.pop();if(!t)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield t;else{let r=this.peek(1);switch(t.type==="block-scalar"?t.indent="indent"in r?r.indent:0:t.type==="flow-collection"&&r.type==="document"&&(t.indent=0),t.type==="flow-collection"&&Tu(t),r.type){case"document":r.value=t;break;case"block-scalar":r.props.push(t);break;case"block-map":{let o=r.items[r.items.length-1];if(o.value){r.items.push({start:[],key:t,sep:[]}),this.onKeyLine=!0;return}else if(o.sep)o.value=t;else{Object.assign(o,{key:t,sep:[]}),this.onKeyLine=!o.explicitKey;return}break}case"block-seq":{let o=r.items[r.items.length-1];o.value?r.items.push({start:[],value:t}):o.value=t;break}case"flow-collection":{let o=r.items[r.items.length-1];!o||o.value?r.items.push({start:[],key:t,sep:[]}):o.sep?o.value=t:Object.assign(o,{key:t,sep:[]});return}default:yield*this.pop(),yield*this.pop(t)}if((r.type==="document"||r.type==="block-map"||r.type==="block-seq")&&(t.type==="block-map"||t.type==="block-seq")){let o=t.items[t.items.length-1];o&&!o.sep&&!o.value&&o.start.length>0&&Cu(o.start)===-1&&(t.indent===0||o.start.every(i=>i.type!=="comment"||i.indent<t.indent))&&(r.type==="document"?r.end=o.start:r.items.push({start:o.start}),t.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{let n={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&n.start.push(this.sourceToken),this.stack.push(n);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(n){if(n.value)return yield*this.lineEnd(n);switch(this.type){case"doc-start":{Cu(n.start)!==-1?(yield*this.pop(),yield*this.step()):n.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":n.start.push(this.sourceToken);return}let t=this.startBlockValue(n);t?this.stack.push(t):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(n){if(this.type==="map-value-ind"){let t=Qi(this.peek(2)),r=fr(t),o;n.end?(o=n.end,o.push(this.sourceToken),delete n.end):o=[this.sourceToken];let i={type:"block-map",offset:n.offset,indent:n.indent,items:[{start:r,key:n,sep:o}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(n)}*blockScalar(n){switch(this.type){case"space":case"comment":case"newline":n.props.push(this.sourceToken);return;case"scalar":if(n.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let t=this.source.indexOf(`
`)+1;for(;t!==0;)this.onNewLine(this.offset+t),t=this.source.indexOf(`
`,t)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(n){let t=n.items[n.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,t.value){let r="end"in t.value?t.value.end:void 0;(Array.isArray(r)?r[r.length-1]:void 0)?.type==="comment"?r?.push(this.sourceToken):n.items.push({start:[this.sourceToken]})}else t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"space":case"comment":if(t.value)n.items.push({start:[this.sourceToken]});else if(t.sep)t.sep.push(this.sourceToken);else{if(this.atIndentedComment(t.start,n.indent)){let o=n.items[n.items.length-2]?.value?.end;if(Array.isArray(o)){es(o,t.start),o.push(this.sourceToken),n.items.pop();return}}t.start.push(this.sourceToken)}return}if(this.indent>=n.indent){let r=!this.onKeyLine&&this.indent===n.indent,o=r&&(t.sep||t.explicitKey)&&this.type!=="seq-item-ind",i=[];if(o&&t.sep&&!t.value){let s=[];for(let l=0;l<t.sep.length;++l){let c=t.sep[l];switch(c.type){case"newline":s.push(l);break;case"space":break;case"comment":c.indent>n.indent&&(s.length=0);break;default:s.length=0}}s.length>=2&&(i=t.sep.splice(s[1]))}switch(this.type){case"anchor":case"tag":o||t.value?(i.push(this.sourceToken),n.items.push({start:i}),this.onKeyLine=!0):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"explicit-key-ind":!t.sep&&!t.explicitKey?(t.start.push(this.sourceToken),t.explicitKey=!0):o||t.value?(i.push(this.sourceToken),n.items.push({start:i,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(t.explicitKey)if(t.sep)if(t.value)n.items.push({start:[],key:null,sep:[this.sourceToken]});else if(bn(t.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(Mu(t.key)&&!bn(t.sep,"newline")){let s=fr(t.start),l=t.key,c=t.sep;c.push(this.sourceToken),delete t.key,delete t.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:l,sep:c}]})}else i.length>0?t.sep=t.sep.concat(i,this.sourceToken):t.sep.push(this.sourceToken);else if(bn(t.start,"newline"))Object.assign(t,{key:null,sep:[this.sourceToken]});else{let s=fr(t.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:null,sep:[this.sourceToken]}]})}else t.sep?t.value||o?n.items.push({start:i,key:null,sep:[this.sourceToken]}):bn(t.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let s=this.flowScalar(this.type);o||t.value?(n.items.push({start:i,key:s,sep:[]}),this.onKeyLine=!0):t.sep?this.stack.push(s):(Object.assign(t,{key:s,sep:[]}),this.onKeyLine=!0);return}default:{let s=this.startBlockValue(n);if(s){if(s.type==="block-seq"){if(!t.explicitKey&&t.sep&&!bn(t.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else r&&n.items.push({start:i});this.stack.push(s);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(n){let t=n.items[n.items.length-1];switch(this.type){case"newline":if(t.value){let r="end"in t.value?t.value.end:void 0;(Array.isArray(r)?r[r.length-1]:void 0)?.type==="comment"?r?.push(this.sourceToken):n.items.push({start:[this.sourceToken]})}else t.start.push(this.sourceToken);return;case"space":case"comment":if(t.value)n.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(t.start,n.indent)){let o=n.items[n.items.length-2]?.value?.end;if(Array.isArray(o)){es(o,t.start),o.push(this.sourceToken),n.items.pop();return}}t.start.push(this.sourceToken)}return;case"anchor":case"tag":if(t.value||this.indent<=n.indent)break;t.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==n.indent)break;t.value||bn(t.start,"seq-item-ind")?n.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return}if(this.indent>n.indent){let r=this.startBlockValue(n);if(r){this.stack.push(r);return}}yield*this.pop(),yield*this.step()}*flowCollection(n){let t=n.items[n.items.length-1];if(this.type==="flow-error-end"){let r;do yield*this.pop(),r=this.peek(1);while(r?.type==="flow-collection")}else if(n.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!t||t.sep?n.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return;case"map-value-ind":!t||t.value?n.items.push({start:[],key:null,sep:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!t||t.value?n.items.push({start:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let o=this.flowScalar(this.type);!t||t.value?n.items.push({start:[],key:o,sep:[]}):t.sep?this.stack.push(o):Object.assign(t,{key:o,sep:[]});return}case"flow-map-end":case"flow-seq-end":n.end.push(this.sourceToken);return}let r=this.startBlockValue(n);r?this.stack.push(r):(yield*this.pop(),yield*this.step())}else{let r=this.peek(2);if(r.type==="block-map"&&(this.type==="map-value-ind"&&r.indent===n.indent||this.type==="newline"&&!r.items[r.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&r.type!=="flow-collection"){let o=Qi(r),i=fr(o);Tu(n);let s=n.end.splice(1,n.end.length);s.push(this.sourceToken);let l={type:"block-map",offset:n.offset,indent:n.indent,items:[{start:i,key:n,sep:s}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=l}else yield*this.lineEnd(n)}}flowScalar(n){if(this.onNewLine){let t=this.source.indexOf(`
`)+1;for(;t!==0;)this.onNewLine(this.offset+t),t=this.source.indexOf(`
`,t)+1}return{type:n,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(n){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;let t=Qi(n),r=fr(t);return r.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:r,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;let t=Qi(n),r=fr(t);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:r,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(n,t){return this.type!=="comment"||this.indent<=t?!1:n.every(r=>r.type==="newline"||r.type==="space")}*documentEnd(n){this.type!=="doc-mode"&&(n.end?n.end.push(this.sourceToken):n.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(n){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:n.end?n.end.push(this.sourceToken):n.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function dg(e){let n=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||n&&new yo||null,prettyErrors:n}}function Iu(e,n={}){let{lineCounter:t,prettyErrors:r}=dg(n),o=new vo(t?.addNewLine),i=new wo(n),s=null;for(let l of i.compose(o.parse(e),!0,e.length))if(!s)s=l;else if(s.options.logLevel!=="silent"){s.errors.push(new Pt(l.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return r&&t&&(s.errors.forEach(Ha(e,t)),s.warnings.forEach(Ha(e,t))),s}function Ja(e,n,t){let r;typeof n=="function"?r=n:t===void 0&&n&&typeof n=="object"&&(t=n);let o=Iu(e,t);if(!o)return null;if(o.warnings.forEach(i=>Ai(o.options.logLevel,i)),o.errors.length>0){if(o.options.logLevel!=="silent")throw o.errors[0];o.errors=[]}return o.toJS(Object.assign({reviver:r},t))}var j=require("react/jsx-runtime"),B=require("react");function Fe(e){if(typeof e=="string"||typeof e=="number")return""+e;let n="";if(Array.isArray(e))for(let t=0,r;t<e.length;t++)(r=Fe(e[t]))!==""&&(n+=(n&&" ")+r);else for(let t in e)e[t]&&(n+=(n&&" ")+t);return n}var pg={value:()=>{}};function Ln(){for(var e=0,n=arguments.length,t={},r;e<n;++e){if(!(r=arguments[e]+"")||r in t||/[\s.]/.test(r))throw new Error("illegal type: "+r);t[r]=[]}return new ts(t)}function ts(e){this._=e}function mg(e,n){return e.trim().split(/^|\s+/).map(function(t){var r="",o=t.indexOf(".");if(o>=0&&(r=t.slice(o+1),t=t.slice(0,o)),t&&!n.hasOwnProperty(t))throw new Error("unknown type: "+t);return{type:t,name:r}})}ts.prototype=Ln.prototype={constructor:ts,on:function(e,n){var t=this._,r=mg(e+"",t),o,i=-1,s=r.length;if(arguments.length<2){for(;++i<s;)if((o=(e=r[i]).type)&&(o=hg(t[o],e.name)))return o;return}if(n!=null&&typeof n!="function")throw new Error("invalid callback: "+n);for(;++i<s;)if(o=(e=r[i]).type)t[o]=Au(t[o],e.name,n);else if(n==null)for(o in t)t[o]=Au(t[o],e.name,null);return this},copy:function(){var e={},n=this._;for(var t in n)e[t]=n[t].slice();return new ts(e)},call:function(e,n){if((o=arguments.length-2)>0)for(var t=new Array(o),r=0,o,i;r<o;++r)t[r]=arguments[r+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],r=0,o=i.length;r<o;++r)i[r].value.apply(n,t)},apply:function(e,n,t){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var r=this._[e],o=0,i=r.length;o<i;++o)r[o].value.apply(n,t)}};function hg(e,n){for(var t=0,r=e.length,o;t<r;++t)if((o=e[t]).name===n)return o.value}function Au(e,n,t){for(var r=0,o=e.length;r<o;++r)if(e[r].name===n){e[r]=pg,e=e.slice(0,r).concat(e.slice(r+1));break}return t!=null&&e.push({name:n,value:t}),e}var Za="http://www.w3.org/1999/xhtml",Ou={svg:"http://www.w3.org/2000/svg",xhtml:Za,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function xo(e){var n=e+="",t=n.indexOf(":");return t>=0&&(n=e.slice(0,t))!=="xmlns"&&(e=e.slice(t+1)),Ou.hasOwnProperty(n)?{space:Ou[n],local:e}:e}function gg(e){return function(){var n=this.ownerDocument,t=this.namespaceURI;return t===Za&&n.documentElement.namespaceURI===Za?n.createElement(e):n.createElementNS(t,e)}}function wg(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function Du(e){var n=xo(e);return(n.local?wg:gg)(n)}function bg(){}function rs(e){return e==null?bg:function(){return this.querySelector(e)}}function yg(e){typeof e!="function"&&(e=rs(e));for(var n=this._groups,t=n.length,r=new Array(t),o=0;o<t;++o)for(var i=n[o],s=i.length,l=r[o]=new Array(s),c,u,f=0;f<s;++f)(c=i[f])&&(u=e.call(c,c.__data__,f,i))&&("__data__"in c&&(u.__data__=c.__data__),l[f]=u);return new pt(r,this._parents)}function vg(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function xg(){return[]}function el(e){return e==null?xg:function(){return this.querySelectorAll(e)}}function kg(e){return function(){return vg(e.apply(this,arguments))}}function Sg(e){typeof e=="function"?e=kg(e):e=el(e);for(var n=this._groups,t=n.length,r=[],o=[],i=0;i<t;++i)for(var s=n[i],l=s.length,c,u=0;u<l;++u)(c=s[u])&&(r.push(e.call(c,c.__data__,u,s)),o.push(c));return new pt(r,o)}function tl(e){return function(){return this.matches(e)}}function Pu(e){return function(n){return n.matches(e)}}var Ng=Array.prototype.find;function Eg(e){return function(){return Ng.call(this.children,e)}}function _g(){return this.firstElementChild}function Cg(e){return this.select(e==null?_g:Eg(typeof e=="function"?e:Pu(e)))}var Tg=Array.prototype.filter;function Mg(){return Array.from(this.children)}function Ig(e){return function(){return Tg.call(this.children,e)}}function Ag(e){return this.selectAll(e==null?Mg:Ig(typeof e=="function"?e:Pu(e)))}function Og(e){typeof e!="function"&&(e=tl(e));for(var n=this._groups,t=n.length,r=new Array(t),o=0;o<t;++o)for(var i=n[o],s=i.length,l=r[o]=[],c,u=0;u<s;++u)(c=i[u])&&e.call(c,c.__data__,u,i)&&l.push(c);return new pt(r,this._parents)}function Ru(e){return new Array(e.length)}function Dg(){return new pt(this._enter||this._groups.map(Ru),this._parents)}function ns(e,n){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=n}ns.prototype={constructor:ns,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,n){return this._parent.insertBefore(e,n)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function Pg(e){return function(){return e}}function Rg(e,n,t,r,o,i){for(var s=0,l,c=n.length,u=i.length;s<u;++s)(l=n[s])?(l.__data__=i[s],r[s]=l):t[s]=new ns(e,i[s]);for(;s<c;++s)(l=n[s])&&(o[s]=l)}function Lg(e,n,t,r,o,i,s){var l,c,u=new Map,f=n.length,m=i.length,p=new Array(f),h;for(l=0;l<f;++l)(c=n[l])&&(p[l]=h=s.call(c,c.__data__,l,n)+"",u.has(h)?o[l]=c:u.set(h,c));for(l=0;l<m;++l)h=s.call(e,i[l],l,i)+"",(c=u.get(h))?(r[l]=c,c.__data__=i[l],u.delete(h)):t[l]=new ns(e,i[l]);for(l=0;l<f;++l)(c=n[l])&&u.get(p[l])===c&&(o[l]=c)}function $g(e){return e.__data__}function Hg(e,n){if(!arguments.length)return Array.from(this,$g);var t=n?Lg:Rg,r=this._parents,o=this._groups;typeof e!="function"&&(e=Pg(e));for(var i=o.length,s=new Array(i),l=new Array(i),c=new Array(i),u=0;u<i;++u){var f=r[u],m=o[u],p=m.length,h=Vg(e.call(f,f&&f.__data__,u,r)),b=h.length,g=l[u]=new Array(b),w=s[u]=new Array(b),y=c[u]=new Array(p);t(f,m,g,w,y,h,n);for(var E=0,v=0,S,N;E<b;++E)if(S=g[E]){for(E>=v&&(v=E+1);!(N=w[v])&&++v<b;);S._next=N||null}}return s=new pt(s,r),s._enter=l,s._exit=c,s}function Vg(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function zg(){return new pt(this._exit||this._groups.map(Ru),this._parents)}function Bg(e,n,t){var r=this.enter(),o=this,i=this.exit();return typeof e=="function"?(r=e(r),r&&(r=r.selection())):r=r.append(e+""),n!=null&&(o=n(o),o&&(o=o.selection())),t==null?i.remove():t(i),r&&o?r.merge(o).order():o}function Fg(e){for(var n=e.selection?e.selection():e,t=this._groups,r=n._groups,o=t.length,i=r.length,s=Math.min(o,i),l=new Array(o),c=0;c<s;++c)for(var u=t[c],f=r[c],m=u.length,p=l[c]=new Array(m),h,b=0;b<m;++b)(h=u[b]||f[b])&&(p[b]=h);for(;c<o;++c)l[c]=t[c];return new pt(l,this._parents)}function jg(){for(var e=this._groups,n=-1,t=e.length;++n<t;)for(var r=e[n],o=r.length-1,i=r[o],s;--o>=0;)(s=r[o])&&(i&&s.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(s,i),i=s);return this}function Kg(e){e||(e=qg);function n(m,p){return m&&p?e(m.__data__,p.__data__):!m-!p}for(var t=this._groups,r=t.length,o=new Array(r),i=0;i<r;++i){for(var s=t[i],l=s.length,c=o[i]=new Array(l),u,f=0;f<l;++f)(u=s[f])&&(c[f]=u);c.sort(n)}return new pt(o,this._parents).order()}function qg(e,n){return e<n?-1:e>n?1:e>=n?0:NaN}function Ug(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function Yg(){return Array.from(this)}function Gg(){for(var e=this._groups,n=0,t=e.length;n<t;++n)for(var r=e[n],o=0,i=r.length;o<i;++o){var s=r[o];if(s)return s}return null}function Wg(){let e=0;for(let n of this)++e;return e}function Xg(){return!this.node()}function Jg(e){for(var n=this._groups,t=0,r=n.length;t<r;++t)for(var o=n[t],i=0,s=o.length,l;i<s;++i)(l=o[i])&&e.call(l,l.__data__,i,o);return this}function Zg(e){return function(){this.removeAttribute(e)}}function Qg(e){return function(){this.removeAttributeNS(e.space,e.local)}}function ew(e,n){return function(){this.setAttribute(e,n)}}function tw(e,n){return function(){this.setAttributeNS(e.space,e.local,n)}}function nw(e,n){return function(){var t=n.apply(this,arguments);t==null?this.removeAttribute(e):this.setAttribute(e,t)}}function rw(e,n){return function(){var t=n.apply(this,arguments);t==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,t)}}function ow(e,n){var t=xo(e);if(arguments.length<2){var r=this.node();return t.local?r.getAttributeNS(t.space,t.local):r.getAttribute(t)}return this.each((n==null?t.local?Qg:Zg:typeof n=="function"?t.local?rw:nw:t.local?tw:ew)(t,n))}function Lu(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function iw(e){return function(){this.style.removeProperty(e)}}function sw(e,n,t){return function(){this.style.setProperty(e,n,t)}}function aw(e,n,t){return function(){var r=n.apply(this,arguments);r==null?this.style.removeProperty(e):this.style.setProperty(e,r,t)}}function lw(e,n,t){return arguments.length>1?this.each((n==null?iw:typeof n=="function"?aw:sw)(e,n,t??"")):$n(this.node(),e)}function $n(e,n){return e.style.getPropertyValue(n)||Lu(e).getComputedStyle(e,null).getPropertyValue(n)}function cw(e){return function(){delete this[e]}}function uw(e,n){return function(){this[e]=n}}function dw(e,n){return function(){var t=n.apply(this,arguments);t==null?delete this[e]:this[e]=t}}function fw(e,n){return arguments.length>1?this.each((n==null?cw:typeof n=="function"?dw:uw)(e,n)):this.node()[e]}function $u(e){return e.trim().split(/^|\s+/)}function nl(e){return e.classList||new Hu(e)}function Hu(e){this._node=e,this._names=$u(e.getAttribute("class")||"")}Hu.prototype={add:function(e){var n=this._names.indexOf(e);n<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var n=this._names.indexOf(e);n>=0&&(this._names.splice(n,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function Vu(e,n){for(var t=nl(e),r=-1,o=n.length;++r<o;)t.add(n[r])}function zu(e,n){for(var t=nl(e),r=-1,o=n.length;++r<o;)t.remove(n[r])}function pw(e){return function(){Vu(this,e)}}function mw(e){return function(){zu(this,e)}}function hw(e,n){return function(){(n.apply(this,arguments)?Vu:zu)(this,e)}}function gw(e,n){var t=$u(e+"");if(arguments.length<2){for(var r=nl(this.node()),o=-1,i=t.length;++o<i;)if(!r.contains(t[o]))return!1;return!0}return this.each((typeof n=="function"?hw:n?pw:mw)(t,n))}function ww(){this.textContent=""}function bw(e){return function(){this.textContent=e}}function yw(e){return function(){var n=e.apply(this,arguments);this.textContent=n??""}}function vw(e){return arguments.length?this.each(e==null?ww:(typeof e=="function"?yw:bw)(e)):this.node().textContent}function xw(){this.innerHTML=""}function kw(e){return function(){this.innerHTML=e}}function Sw(e){return function(){var n=e.apply(this,arguments);this.innerHTML=n??""}}function Nw(e){return arguments.length?this.each(e==null?xw:(typeof e=="function"?Sw:kw)(e)):this.node().innerHTML}function Ew(){this.nextSibling&&this.parentNode.appendChild(this)}function _w(){return this.each(Ew)}function Cw(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function Tw(){return this.each(Cw)}function Mw(e){var n=typeof e=="function"?e:Du(e);return this.select(function(){return this.appendChild(n.apply(this,arguments))})}function Iw(){return null}function Aw(e,n){var t=typeof e=="function"?e:Du(e),r=n==null?Iw:typeof n=="function"?n:rs(n);return this.select(function(){return this.insertBefore(t.apply(this,arguments),r.apply(this,arguments)||null)})}function Ow(){var e=this.parentNode;e&&e.removeChild(this)}function Dw(){return this.each(Ow)}function Pw(){var e=this.cloneNode(!1),n=this.parentNode;return n?n.insertBefore(e,this.nextSibling):e}function Rw(){var e=this.cloneNode(!0),n=this.parentNode;return n?n.insertBefore(e,this.nextSibling):e}function Lw(e){return this.select(e?Rw:Pw)}function $w(e){return arguments.length?this.property("__data__",e):this.node().__data__}function Hw(e){return function(n){e.call(this,n,this.__data__)}}function Vw(e){return e.trim().split(/^|\s+/).map(function(n){var t="",r=n.indexOf(".");return r>=0&&(t=n.slice(r+1),n=n.slice(0,r)),{type:n,name:t}})}function zw(e){return function(){var n=this.__on;if(n){for(var t=0,r=-1,o=n.length,i;t<o;++t)i=n[t],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):n[++r]=i;++r?n.length=r:delete this.__on}}}function Bw(e,n,t){return function(){var r=this.__on,o,i=Hw(n);if(r){for(var s=0,l=r.length;s<l;++s)if((o=r[s]).type===e.type&&o.name===e.name){this.removeEventListener(o.type,o.listener,o.options),this.addEventListener(o.type,o.listener=i,o.options=t),o.value=n;return}}this.addEventListener(e.type,i,t),o={type:e.type,name:e.name,value:n,listener:i,options:t},r?r.push(o):this.__on=[o]}}function Fw(e,n,t){var r=Vw(e+""),o,i=r.length,s;if(arguments.length<2){var l=this.node().__on;if(l){for(var c=0,u=l.length,f;c<u;++c)for(o=0,f=l[c];o<i;++o)if((s=r[o]).type===f.type&&s.name===f.name)return f.value}return}for(l=n?Bw:zw,o=0;o<i;++o)this.each(l(r[o],n,t));return this}function Bu(e,n,t){var r=Lu(e),o=r.CustomEvent;typeof o=="function"?o=new o(n,t):(o=r.document.createEvent("Event"),t?(o.initEvent(n,t.bubbles,t.cancelable),o.detail=t.detail):o.initEvent(n,!1,!1)),e.dispatchEvent(o)}function jw(e,n){return function(){return Bu(this,e,n)}}function Kw(e,n){return function(){return Bu(this,e,n.apply(this,arguments))}}function qw(e,n){return this.each((typeof n=="function"?Kw:jw)(e,n))}function*Uw(){for(var e=this._groups,n=0,t=e.length;n<t;++n)for(var r=e[n],o=0,i=r.length,s;o<i;++o)(s=r[o])&&(yield s)}var Fu=[null];function pt(e,n){this._groups=e,this._parents=n}function Hn(){return new pt([[document.documentElement]],Fu)}function Yw(){return this}pt.prototype=Hn.prototype={constructor:pt,select:yg,selectAll:Sg,selectChild:Cg,selectChildren:Ag,filter:Og,data:Hg,enter:Dg,exit:zg,join:Bg,merge:Fg,selection:Yw,order:jg,sort:Kg,call:Ug,nodes:Yg,node:Gg,size:Wg,empty:Xg,each:Jg,attr:ow,style:lw,property:fw,classed:gw,text:vw,html:Nw,raise:_w,lower:Tw,append:Mw,insert:Aw,remove:Dw,clone:Lw,datum:$w,on:Fw,dispatch:qw,[Symbol.iterator]:Uw};function tt(e){return typeof e=="string"?new pt([[document.querySelector(e)]],[document.documentElement]):new pt([[e]],Fu)}var Gw=0;function Ww(){return new Qa}function Qa(){this._="@"+(++Gw).toString(36)}Qa.prototype=Ww.prototype={constructor:Qa,get:function(e){for(var n=this._;!(n in e);)if(!(e=e.parentNode))return;return e[n]},set:function(e,n){return e[this._]=n},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function Xw(e){let n;for(;n=e.sourceEvent;)e=n;return e}function at(e,n){if(e=Xw(e),n===void 0&&(n=e.currentTarget),n){var t=n.ownerSVGElement||n;if(t.createSVGPoint){var r=t.createSVGPoint();return r.x=e.clientX,r.y=e.clientY,r=r.matrixTransform(n.getScreenCTM().inverse()),[r.x,r.y]}if(n.getBoundingClientRect){var o=n.getBoundingClientRect();return[e.clientX-o.left-n.clientLeft,e.clientY-o.top-n.clientTop]}}return[e.pageX,e.pageY]}var Jw={passive:!1},ko={capture:!0,passive:!1};function rl(e){e.stopImmediatePropagation()}function pr(e){e.preventDefault(),e.stopImmediatePropagation()}function il(e){var n=e.document.documentElement,t=tt(e).on("dragstart.drag",pr,ko);"onselectstart"in n?t.on("selectstart.drag",pr,ko):(n.__noselect=n.style.MozUserSelect,n.style.MozUserSelect="none")}function sl(e,n){var t=e.document.documentElement,r=tt(e).on("dragstart.drag",null);n&&(r.on("click.drag",pr,ko),setTimeout(function(){r.on("click.drag",null)},0)),"onselectstart"in t?r.on("selectstart.drag",null):(t.style.MozUserSelect=t.__noselect,delete t.__noselect)}var os=e=>()=>e;function ol(e,{sourceEvent:n,subject:t,target:r,identifier:o,active:i,x:s,y:l,dx:c,dy:u,dispatch:f}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:n,enumerable:!0,configurable:!0},subject:{value:t,enumerable:!0,configurable:!0},target:{value:r,enumerable:!0,configurable:!0},identifier:{value:o,enumerable:!0,configurable:!0},active:{value:i,enumerable:!0,configurable:!0},x:{value:s,enumerable:!0,configurable:!0},y:{value:l,enumerable:!0,configurable:!0},dx:{value:c,enumerable:!0,configurable:!0},dy:{value:u,enumerable:!0,configurable:!0},_:{value:f}})}ol.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function Zw(e){return!e.ctrlKey&&!e.button}function Qw(){return this.parentNode}function eb(e,n){return n??{x:e.x,y:e.y}}function tb(){return navigator.maxTouchPoints||"ontouchstart"in this}function al(){var e=Zw,n=Qw,t=eb,r=tb,o={},i=Ln("start","drag","end"),s=0,l,c,u,f,m=0;function p(S){S.on("mousedown.drag",h).filter(r).on("touchstart.drag",w).on("touchmove.drag",y,Jw).on("touchend.drag touchcancel.drag",E).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function h(S,N){if(!(f||!e.call(this,S,N))){var M=v(this,n.call(this,S,N),S,N,"mouse");M&&(tt(S.view).on("mousemove.drag",b,ko).on("mouseup.drag",g,ko),il(S.view),rl(S),u=!1,l=S.clientX,c=S.clientY,M("start",S))}}function b(S){if(pr(S),!u){var N=S.clientX-l,M=S.clientY-c;u=N*N+M*M>m}o.mouse("drag",S)}function g(S){tt(S.view).on("mousemove.drag mouseup.drag",null),sl(S.view,u),pr(S),o.mouse("end",S)}function w(S,N){if(e.call(this,S,N)){var M=S.changedTouches,O=n.call(this,S,N),I=M.length,H,J;for(H=0;H<I;++H)(J=v(this,O,S,N,M[H].identifier,M[H]))&&(rl(S),J("start",S,M[H]))}}function y(S){var N=S.changedTouches,M=N.length,O,I;for(O=0;O<M;++O)(I=o[N[O].identifier])&&(pr(S),I("drag",S,N[O]))}function E(S){var N=S.changedTouches,M=N.length,O,I;for(f&&clearTimeout(f),f=setTimeout(function(){f=null},500),O=0;O<M;++O)(I=o[N[O].identifier])&&(rl(S),I("end",S,N[O]))}function v(S,N,M,O,I,H){var J=i.copy(),K=at(H||M,N),X,G,_;if((_=t.call(S,new ol("beforestart",{sourceEvent:M,target:p,identifier:I,active:s,x:K[0],y:K[1],dx:0,dy:0,dispatch:J}),O))!=null)return X=_.x-K[0]||0,G=_.y-K[1]||0,function P(L,z,q){var U=K,Q;switch(L){case"start":o[I]=P,Q=s++;break;case"end":delete o[I],--s;case"drag":K=at(q||z,N),Q=s;break}J.call(L,S,new ol(L,{sourceEvent:z,subject:_,target:p,identifier:I,active:Q,x:K[0]+X,y:K[1]+G,dx:K[0]-U[0],dy:K[1]-U[1],dispatch:J}),O)}}return p.filter=function(S){return arguments.length?(e=typeof S=="function"?S:os(!!S),p):e},p.container=function(S){return arguments.length?(n=typeof S=="function"?S:os(S),p):n},p.subject=function(S){return arguments.length?(t=typeof S=="function"?S:os(S),p):t},p.touchable=function(S){return arguments.length?(r=typeof S=="function"?S:os(!!S),p):r},p.on=function(){var S=i.on.apply(i,arguments);return S===i?p:S},p.clickDistance=function(S){return arguments.length?(m=(S=+S)*S,p):Math.sqrt(m)},p}function wr(e,n,t){e.prototype=n.prototype=t,t.constructor=e}function Eo(e,n){var t=Object.create(e.prototype);for(var r in n)t[r]=n[r];return t}function yn(){}var Fn=.7,gr=1/Fn,mr="\\s*([+-]?\\d+)\\s*",So="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Wt="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",nb=/^#([0-9a-f]{3,8})$/,rb=new RegExp(`^rgb\\(${mr},${mr},${mr}\\)$`),ob=new RegExp(`^rgb\\(${Wt},${Wt},${Wt}\\)$`),ib=new RegExp(`^rgba\\(${mr},${mr},${mr},${So}\\)$`),sb=new RegExp(`^rgba\\(${Wt},${Wt},${Wt},${So}\\)$`),ab=new RegExp(`^hsl\\(${So},${Wt},${Wt}\\)$`),lb=new RegExp(`^hsla\\(${So},${Wt},${Wt},${So}\\)$`),ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};wr(yn,sn,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Ku,formatHex:Ku,formatHex8:cb,formatHsl:ub,formatRgb:qu,toString:qu});function Ku(){return this.rgb().formatHex()}function cb(){return this.rgb().formatHex8()}function ub(){return ed(this).formatHsl()}function qu(){return this.rgb().formatRgb()}function sn(e){var n,t;return e=(e+"").trim().toLowerCase(),(n=nb.exec(e))?(t=n[1].length,n=parseInt(n[1],16),t===6?Uu(n):t===3?new Xe(n>>8&15|n>>4&240,n>>4&15|n&240,(n&15)<<4|n&15,1):t===8?is(n>>24&255,n>>16&255,n>>8&255,(n&255)/255):t===4?is(n>>12&15|n>>8&240,n>>8&15|n>>4&240,n>>4&15|n&240,((n&15)<<4|n&15)/255):null):(n=rb.exec(e))?new Xe(n[1],n[2],n[3],1):(n=ob.exec(e))?new Xe(n[1]*255/100,n[2]*255/100,n[3]*255/100,1):(n=ib.exec(e))?is(n[1],n[2],n[3],n[4]):(n=sb.exec(e))?is(n[1]*255/100,n[2]*255/100,n[3]*255/100,n[4]):(n=ab.exec(e))?Wu(n[1],n[2]/100,n[3]/100,1):(n=lb.exec(e))?Wu(n[1],n[2]/100,n[3]/100,n[4]):ju.hasOwnProperty(e)?Uu(ju[e]):e==="transparent"?new Xe(NaN,NaN,NaN,0):null}function Uu(e){return new Xe(e>>16&255,e>>8&255,e&255,1)}function is(e,n,t,r){return r<=0&&(e=n=t=NaN),new Xe(e,n,t,r)}function pl(e){return e instanceof yn||(e=sn(e)),e?(e=e.rgb(),new Xe(e.r,e.g,e.b,e.opacity)):new Xe}function _o(e,n,t,r){return arguments.length===1?pl(e):new Xe(e,n,t,r??1)}function Xe(e,n,t,r){this.r=+e,this.g=+n,this.b=+t,this.opacity=+r}wr(Xe,_o,Eo(yn,{brighter(e){return e=e==null?gr:Math.pow(gr,e),new Xe(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?Fn:Math.pow(Fn,e),new Xe(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new Xe(zn(this.r),zn(this.g),zn(this.b),as(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Yu,formatHex:Yu,formatHex8:db,formatRgb:Gu,toString:Gu}));function Yu(){return`#${Vn(this.r)}${Vn(this.g)}${Vn(this.b)}`}function db(){return`#${Vn(this.r)}${Vn(this.g)}${Vn(this.b)}${Vn((isNaN(this.opacity)?1:this.opacity)*255)}`}function Gu(){let e=as(this.opacity);return`${e===1?"rgb(":"rgba("}${zn(this.r)}, ${zn(this.g)}, ${zn(this.b)}${e===1?")":`, ${e})`}`}function as(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function zn(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function Vn(e){return e=zn(e),(e<16?"0":"")+e.toString(16)}function Wu(e,n,t,r){return r<=0?e=n=t=NaN:t<=0||t>=1?e=n=NaN:n<=0&&(e=NaN),new Lt(e,n,t,r)}function ed(e){if(e instanceof Lt)return new Lt(e.h,e.s,e.l,e.opacity);if(e instanceof yn||(e=sn(e)),!e)return new Lt;if(e instanceof Lt)return e;e=e.rgb();var n=e.r/255,t=e.g/255,r=e.b/255,o=Math.min(n,t,r),i=Math.max(n,t,r),s=NaN,l=i-o,c=(i+o)/2;return l?(n===i?s=(t-r)/l+(t<r)*6:t===i?s=(r-n)/l+2:s=(n-t)/l+4,l/=c<.5?i+o:2-i-o,s*=60):l=c>0&&c<1?0:s,new Lt(s,l,c,e.opacity)}function cs(e,n,t,r){return arguments.length===1?ed(e):new Lt(e,n,t,r??1)}function Lt(e,n,t,r){this.h=+e,this.s=+n,this.l=+t,this.opacity=+r}wr(Lt,cs,Eo(yn,{brighter(e){return e=e==null?gr:Math.pow(gr,e),new Lt(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Fn:Math.pow(Fn,e),new Lt(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,n=isNaN(e)||isNaN(this.s)?0:this.s,t=this.l,r=t+(t<.5?t:1-t)*n,o=2*t-r;return new Xe(ll(e>=240?e-240:e+120,o,r),ll(e,o,r),ll(e<120?e+240:e-120,o,r),this.opacity)},clamp(){return new Lt(Xu(this.h),ss(this.s),ss(this.l),as(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=as(this.opacity);return`${e===1?"hsl(":"hsla("}${Xu(this.h)}, ${ss(this.s)*100}%, ${ss(this.l)*100}%${e===1?")":`, ${e})`}`}}));function Xu(e){return e=(e||0)%360,e<0?e+360:e}function ss(e){return Math.max(0,Math.min(1,e||0))}function ll(e,n,t){return(e<60?n+(t-n)*e/60:e<180?t:e<240?n+(t-n)*(240-e)/60:n)*255}var td=Math.PI/180,nd=180/Math.PI,ls=18,rd=.96422,od=1,id=.82521,sd=4/29,hr=6/29,ad=3*hr*hr,fb=hr*hr*hr;function ld(e){if(e instanceof Xt)return new Xt(e.l,e.a,e.b,e.opacity);if(e instanceof on)return ud(e);e instanceof Xe||(e=pl(e));var n=fl(e.r),t=fl(e.g),r=fl(e.b),o=cl((.2225045*n+.7168786*t+.0606169*r)/od),i,s;return n===t&&t===r?i=s=o:(i=cl((.4360747*n+.3850649*t+.1430804*r)/rd),s=cl((.0139322*n+.0971045*t+.7141733*r)/id)),new Xt(116*o-16,500*(i-o),200*(o-s),e.opacity)}function cd(e,n,t,r){return arguments.length===1?ld(e):new Xt(e,n,t,r??1)}function Xt(e,n,t,r){this.l=+e,this.a=+n,this.b=+t,this.opacity=+r}wr(Xt,cd,Eo(yn,{brighter(e){return new Xt(this.l+ls*(e??1),this.a,this.b,this.opacity)},darker(e){return new Xt(this.l-ls*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,n=isNaN(this.a)?e:e+this.a/500,t=isNaN(this.b)?e:e-this.b/200;return n=rd*ul(n),e=od*ul(e),t=id*ul(t),new Xe(dl(3.1338561*n-1.6168667*e-.4906146*t),dl(-.9787684*n+1.9161415*e+.033454*t),dl(.0719453*n-.2289914*e+1.4052427*t),this.opacity)}}));function cl(e){return e>fb?Math.pow(e,1/3):e/ad+sd}function ul(e){return e>hr?e*e*e:ad*(e-sd)}function dl(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function fl(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function pb(e){if(e instanceof on)return new on(e.h,e.c,e.l,e.opacity);if(e instanceof Xt||(e=ld(e)),e.a===0&&e.b===0)return new on(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var n=Math.atan2(e.b,e.a)*nd;return new on(n<0?n+360:n,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function us(e,n,t,r){return arguments.length===1?pb(e):new on(e,n,t,r??1)}function on(e,n,t,r){this.h=+e,this.c=+n,this.l=+t,this.opacity=+r}function ud(e){if(isNaN(e.h))return new Xt(e.l,0,0,e.opacity);var n=e.h*td;return new Xt(e.l,Math.cos(n)*e.c,Math.sin(n)*e.c,e.opacity)}wr(on,us,Eo(yn,{brighter(e){return new on(this.h,this.c,this.l+ls*(e??1),this.opacity)},darker(e){return new on(this.h,this.c,this.l-ls*(e??1),this.opacity)},rgb(){return ud(this).rgb()}}));var dd=-.14861,ml=1.78277,hl=-.29227,ds=-.90649,No=1.97294,Ju=No*ds,Zu=No*ml,Qu=ml*hl-ds*dd;function mb(e){if(e instanceof Bn)return new Bn(e.h,e.s,e.l,e.opacity);e instanceof Xe||(e=pl(e));var n=e.r/255,t=e.g/255,r=e.b/255,o=(Qu*r+Ju*n-Zu*t)/(Qu+Ju-Zu),i=r-o,s=(No*(t-o)-hl*i)/ds,l=Math.sqrt(s*s+i*i)/(No*o*(1-o)),c=l?Math.atan2(s,i)*nd-120:NaN;return new Bn(c<0?c+360:c,l,o,e.opacity)}function fs(e,n,t,r){return arguments.length===1?mb(e):new Bn(e,n,t,r??1)}function Bn(e,n,t,r){this.h=+e,this.s=+n,this.l=+t,this.opacity=+r}wr(Bn,fs,Eo(yn,{brighter(e){return e=e==null?gr:Math.pow(gr,e),new Bn(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Fn:Math.pow(Fn,e),new Bn(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*td,n=+this.l,t=isNaN(this.s)?0:this.s*n*(1-n),r=Math.cos(e),o=Math.sin(e);return new Xe(255*(n+t*(dd*r+ml*o)),255*(n+t*(hl*r+ds*o)),255*(n+t*(No*r)),this.opacity)}}));function md(e,n,t,r,o){var i=e*e,s=i*e;return((1-3*e+3*i-s)*n+(4-6*i+3*s)*t+(1+3*e+3*i-3*s)*r+s*o)/6}function hb(e){var n=e.length-1;return function(t){var r=t<=0?t=0:t>=1?(t=1,n-1):Math.floor(t*n),o=e[r],i=e[r+1],s=r>0?e[r-1]:2*o-i,l=r<n-1?e[r+2]:2*i-o;return md((t-r/n)*n,s,o,i,l)}}function gb(e){var n=e.length;return function(t){var r=Math.floor(((t%=1)<0?++t:t)*n),o=e[(r+n-1)%n],i=e[r%n],s=e[(r+1)%n],l=e[(r+2)%n];return md((t-r/n)*n,o,i,s,l)}}var ms=e=>()=>e;function hd(e,n){return function(t){return e+t*n}}function wb(e,n,t){return e=Math.pow(e,t),n=Math.pow(n,t)-e,t=1/t,function(r){return Math.pow(e+r*n,t)}}function yl(e,n){var t=n-e;return t?hd(e,t>180||t<-180?t-360*Math.round(t/360):t):ms(isNaN(e)?n:e)}function bb(e){return(e=+e)==1?lt:function(n,t){return t-n?wb(n,t,e):ms(isNaN(n)?t:n)}}function lt(e,n){var t=n-e;return t?hd(e,t):ms(isNaN(e)?n:e)}var Co=(function e(n){var t=bb(n);function r(o,i){var s=t((o=_o(o)).r,(i=_o(i)).r),l=t(o.g,i.g),c=t(o.b,i.b),u=lt(o.opacity,i.opacity);return function(f){return o.r=s(f),o.g=l(f),o.b=c(f),o.opacity=u(f),o+""}}return r.gamma=e,r})(1);function gd(e){return function(n){var t=n.length,r=new Array(t),o=new Array(t),i=new Array(t),s,l;for(s=0;s<t;++s)l=_o(n[s]),r[s]=l.r||0,o[s]=l.g||0,i[s]=l.b||0;return r=e(r),o=e(o),i=e(i),l.opacity=1,function(c){return l.r=r(c),l.g=o(c),l.b=i(c),l+""}}}var NC=gd(hb),EC=gd(gb);function yb(e,n){n||(n=[]);var t=e?Math.min(n.length,e.length):0,r=n.slice(),o;return function(i){for(o=0;o<t;++o)r[o]=e[o]*(1-i)+n[o]*i;return r}}function vb(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function xb(e,n){var t=n?n.length:0,r=e?Math.min(t,e.length):0,o=new Array(r),i=new Array(t),s;for(s=0;s<r;++s)o[s]=br(e[s],n[s]);for(;s<t;++s)i[s]=n[s];return function(l){for(s=0;s<r;++s)i[s]=o[s](l);return i}}function kb(e,n){var t=new Date;return e=+e,n=+n,function(r){return t.setTime(e*(1-r)+n*r),t}}function $t(e,n){return e=+e,n=+n,function(t){return e*(1-t)+n*t}}function Sb(e,n){var t={},r={},o;(e===null||typeof e!="object")&&(e={}),(n===null||typeof n!="object")&&(n={});for(o in n)o in e?t[o]=br(e[o],n[o]):r[o]=n[o];return function(i){for(o in t)r[o]=t[o](i);return r}}var wl=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,gl=new RegExp(wl.source,"g");function Nb(e){return function(){return e}}function Eb(e){return function(n){return e(n)+""}}function vl(e,n){var t=wl.lastIndex=gl.lastIndex=0,r,o,i,s=-1,l=[],c=[];for(e=e+"",n=n+"";(r=wl.exec(e))&&(o=gl.exec(n));)(i=o.index)>t&&(i=n.slice(t,i),l[s]?l[s]+=i:l[++s]=i),(r=r[0])===(o=o[0])?l[s]?l[s]+=o:l[++s]=o:(l[++s]=null,c.push({i:s,x:$t(r,o)})),t=gl.lastIndex;return t<n.length&&(i=n.slice(t),l[s]?l[s]+=i:l[++s]=i),l.length<2?c[0]?Eb(c[0].x):Nb(n):(n=c.length,function(u){for(var f=0,m;f<n;++f)l[(m=c[f]).i]=m.x(u);return l.join("")})}function br(e,n){var t=typeof n,r;return n==null||t==="boolean"?ms(n):(t==="number"?$t:t==="string"?(r=sn(n))?(n=r,Co):vl:n instanceof sn?Co:n instanceof Date?kb:vb(n)?yb:Array.isArray(n)?xb:typeof n.valueOf!="function"&&typeof n.toString!="function"||isNaN(n)?Sb:$t)(e,n)}var fd=180/Math.PI,bl={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function wd(e,n,t,r,o,i){var s,l,c;return(s=Math.sqrt(e*e+n*n))&&(e/=s,n/=s),(c=e*t+n*r)&&(t-=e*c,r-=n*c),(l=Math.sqrt(t*t+r*r))&&(t/=l,r/=l,c/=l),e*r<n*t&&(e=-e,n=-n,c=-c,s=-s),{translateX:o,translateY:i,rotate:Math.atan2(n,e)*fd,skewX:Math.atan(c)*fd,scaleX:s,scaleY:l}}var ps;function _b(e){let n=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return n.isIdentity?bl:wd(n.a,n.b,n.c,n.d,n.e,n.f)}function Cb(e){return e==null||(ps||(ps=document.createElementNS("http://www.w3.org/2000/svg","g")),ps.setAttribute("transform",e),!(e=ps.transform.baseVal.consolidate()))?bl:(e=e.matrix,wd(e.a,e.b,e.c,e.d,e.e,e.f))}function bd(e,n,t,r){function o(u){return u.length?u.pop()+" ":""}function i(u,f,m,p,h,b){if(u!==m||f!==p){var g=h.push("translate(",null,n,null,t);b.push({i:g-4,x:$t(u,m)},{i:g-2,x:$t(f,p)})}else(m||p)&&h.push("translate("+m+n+p+t)}function s(u,f,m,p){u!==f?(u-f>180?f+=360:f-u>180&&(u+=360),p.push({i:m.push(o(m)+"rotate(",null,r)-2,x:$t(u,f)})):f&&m.push(o(m)+"rotate("+f+r)}function l(u,f,m,p){u!==f?p.push({i:m.push(o(m)+"skewX(",null,r)-2,x:$t(u,f)}):f&&m.push(o(m)+"skewX("+f+r)}function c(u,f,m,p,h,b){if(u!==m||f!==p){var g=h.push(o(h)+"scale(",null,",",null,")");b.push({i:g-4,x:$t(u,m)},{i:g-2,x:$t(f,p)})}else(m!==1||p!==1)&&h.push(o(h)+"scale("+m+","+p+")")}return function(u,f){var m=[],p=[];return u=e(u),f=e(f),i(u.translateX,u.translateY,f.translateX,f.translateY,m,p),s(u.rotate,f.rotate,m,p),l(u.skewX,f.skewX,m,p),c(u.scaleX,u.scaleY,f.scaleX,f.scaleY,m,p),u=f=null,function(h){for(var b=-1,g=p.length,w;++b<g;)m[(w=p[b]).i]=w.x(h);return m.join("")}}}var yd=bd(_b,"px, ","px)","deg)"),vd=bd(Cb,", ",")",")"),Tb=1e-12;function pd(e){return((e=Math.exp(e))+1/e)/2}function Mb(e){return((e=Math.exp(e))-1/e)/2}function Ib(e){return((e=Math.exp(2*e))-1)/(e+1)}var yr=(function e(n,t,r){function o(i,s){var l=i[0],c=i[1],u=i[2],f=s[0],m=s[1],p=s[2],h=f-l,b=m-c,g=h*h+b*b,w,y;if(g<Tb)y=Math.log(p/u)/n,w=function(O){return[l+O*h,c+O*b,u*Math.exp(n*O*y)]};else{var E=Math.sqrt(g),v=(p*p-u*u+r*g)/(2*u*t*E),S=(p*p-u*u-r*g)/(2*p*t*E),N=Math.log(Math.sqrt(v*v+1)-v),M=Math.log(Math.sqrt(S*S+1)-S);y=(M-N)/n,w=function(O){var I=O*y,H=pd(N),J=u/(t*E)*(H*Ib(n*I+N)-Mb(N));return[l+J*h,c+J*b,u*H/pd(n*I+N)]}}return w.duration=Math.abs(y)*1e3*n/Math.SQRT2,w}return o.rho=function(i){var s=Math.max(.001,+i),l=s*s,c=l*l;return e(s,l,c)},o})(Math.SQRT2,2,4);function xd(e){return function(n,t){var r=e((n=cs(n)).h,(t=cs(t)).h),o=lt(n.s,t.s),i=lt(n.l,t.l),s=lt(n.opacity,t.opacity);return function(l){return n.h=r(l),n.s=o(l),n.l=i(l),n.opacity=s(l),n+""}}}var _C=xd(yl),CC=xd(lt);function kd(e){return function(n,t){var r=e((n=us(n)).h,(t=us(t)).h),o=lt(n.c,t.c),i=lt(n.l,t.l),s=lt(n.opacity,t.opacity);return function(l){return n.h=r(l),n.c=o(l),n.l=i(l),n.opacity=s(l),n+""}}}var TC=kd(yl),MC=kd(lt);function Sd(e){return(function n(t){t=+t;function r(o,i){var s=e((o=fs(o)).h,(i=fs(i)).h),l=lt(o.s,i.s),c=lt(o.l,i.l),u=lt(o.opacity,i.opacity);return function(f){return o.h=s(f),o.s=l(f),o.l=c(Math.pow(f,t)),o.opacity=u(f),o+""}}return r.gamma=n,r})(1)}var IC=Sd(yl),AC=Sd(lt);var vr=0,Mo=0,To=0,Ed=1e3,hs,Io,gs=0,jn=0,bs=0,Ao=typeof performance=="object"&&performance.now?performance:Date,_d=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function ys(){return jn||(_d(Ab),jn=Ao.now()+bs)}function Ab(){jn=0}function ws(){this._call=this._time=this._next=null}ws.prototype=kl.prototype={constructor:ws,restart:function(e,n,t){if(typeof e!="function")throw new TypeError("callback is not a function");t=(t==null?ys():+t)+(n==null?0:+n),!this._next&&Io!==this&&(Io?Io._next=this:hs=this,Io=this),this._call=e,this._time=t,xl()},stop:function(){this._call&&(this._call=null,this._time=1/0,xl())}};function kl(e,n,t){var r=new ws;return r.restart(e,n,t),r}function Ob(){ys(),++vr;for(var e=hs,n;e;)(n=jn-e._time)>=0&&e._call.call(void 0,n),e=e._next;--vr}function Nd(){jn=(gs=Ao.now())+bs,vr=Mo=0;try{Ob()}finally{vr=0,Pb(),jn=0}}function Db(){var e=Ao.now(),n=e-gs;n>Ed&&(bs-=n,gs=e)}function Pb(){for(var e,n=hs,t,r=1/0;n;)n._call?(r>n._time&&(r=n._time),e=n,n=n._next):(t=n._next,n._next=null,n=e?e._next=t:hs=t);Io=e,xl(r)}function xl(e){if(!vr){Mo&&(Mo=clearTimeout(Mo));var n=e-jn;n>24?(e<1/0&&(Mo=setTimeout(Nd,Math.ceil(e-Ao.now()-bs)+1)),To&&(To=clearInterval(To))):(To||(gs=Ao.now(),To=setInterval(Db,Ed)),vr=1,_d(Nd))}}function Sl(e,n,t){var r=new ws;return n=n==null?0:+n,r.restart(o=>{r.stop(),e(o+n)},n,t),r}function Td(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var Nl=3,PC=(function e(n){n=+n;function t(r){return Math.pow(r,n)}return t.exponent=e,t})(Nl),RC=(function e(n){n=+n;function t(r){return 1-Math.pow(1-r,n)}return t.exponent=e,t})(Nl),LC=(function e(n){n=+n;function t(r){return((r*=2)<=1?Math.pow(r,n):2-Math.pow(2-r,n))/2}return t.exponent=e,t})(Nl),Rb=Math.PI,$C=Rb/2;function vs(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var Cd=4/11,HC=6/11,VC=8/11,zC=3/4,BC=9/11,FC=10/11,jC=15/16,KC=21/22,qC=63/64,UC=1/Cd/Cd;var El=1.70158,YC=(function e(n){n=+n;function t(r){return(r=+r)*r*(n*(r-1)+r)}return t.overshoot=e,t})(El),GC=(function e(n){n=+n;function t(r){return--r*r*((r+1)*n+r)+1}return t.overshoot=e,t})(El),WC=(function e(n){n=+n;function t(r){return((r*=2)<1?r*r*((n+1)*r-n):(r-=2)*r*((n+1)*r+n)+2)/2}return t.overshoot=e,t})(El),xr=2*Math.PI,_l=1,Cl=.3,XC=(function e(n,t){var r=Math.asin(1/(n=Math.max(1,n)))*(t/=xr);function o(i){return n*vs(- --i)*Math.sin((r-i)/t)}return o.amplitude=function(i){return e(i,t*xr)},o.period=function(i){return e(n,i)},o})(_l,Cl),JC=(function e(n,t){var r=Math.asin(1/(n=Math.max(1,n)))*(t/=xr);function o(i){return 1-n*vs(i=+i)*Math.sin((i+r)/t)}return o.amplitude=function(i){return e(i,t*xr)},o.period=function(i){return e(n,i)},o})(_l,Cl),ZC=(function e(n,t){var r=Math.asin(1/(n=Math.max(1,n)))*(t/=xr);function o(i){return((i=i*2-1)<0?n*vs(-i)*Math.sin((r-i)/t):2-n*vs(i)*Math.sin((r+i)/t))/2}return o.amplitude=function(i){return e(i,t*xr)},o.period=function(i){return e(n,i)},o})(_l,Cl);var Lb=Ln("start","end","cancel","interrupt"),$b=[],Ad=0,Md=1,Tl=2,xs=3,Id=4,Ml=5,ks=6;function Ss(e,n,t,r,o,i){var s=e.__transition;if(!s)e.__transition={};else if(t in s)return;Hb(e,t,{name:n,index:r,group:o,on:Lb,tween:$b,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:Ad})}function Il(e,n){var t=Ht(e,n);if(t.state>Ad)throw new Error("too late; already scheduled");return t}function Jt(e,n){var t=Ht(e,n);if(t.state>xs)throw new Error("too late; already running");return t}function Ht(e,n){var t=e.__transition;if(!t||!(t=t[n]))throw new Error("transition not found");return t}function Hb(e,n,t){var r=e.__transition,o;r[n]=t,t.timer=kl(i,0,t.time);function i(u){t.state=Md,t.timer.restart(s,t.delay,t.time),t.delay<=u&&s(u-t.delay)}function s(u){var f,m,p,h;if(t.state!==Md)return c();for(f in r)if(h=r[f],h.name===t.name){if(h.state===xs)return Sl(s);h.state===Id?(h.state=ks,h.timer.stop(),h.on.call("interrupt",e,e.__data__,h.index,h.group),delete r[f]):+f<n&&(h.state=ks,h.timer.stop(),h.on.call("cancel",e,e.__data__,h.index,h.group),delete r[f])}if(Sl(function(){t.state===xs&&(t.state=Id,t.timer.restart(l,t.delay,t.time),l(u))}),t.state=Tl,t.on.call("start",e,e.__data__,t.index,t.group),t.state===Tl){for(t.state=xs,o=new Array(p=t.tween.length),f=0,m=-1;f<p;++f)(h=t.tween[f].value.call(e,e.__data__,t.index,t.group))&&(o[++m]=h);o.length=m+1}}function l(u){for(var f=u<t.duration?t.ease.call(null,u/t.duration):(t.timer.restart(c),t.state=Ml,1),m=-1,p=o.length;++m<p;)o[m].call(e,f);t.state===Ml&&(t.on.call("end",e,e.__data__,t.index,t.group),c())}function c(){t.state=ks,t.timer.stop(),delete r[n];for(var u in r)return;delete e.__transition}}function Oo(e,n){var t=e.__transition,r,o,i=!0,s;if(t){n=n==null?null:n+"";for(s in t){if((r=t[s]).name!==n){i=!1;continue}o=r.state>Tl&&r.state<Ml,r.state=ks,r.timer.stop(),r.on.call(o?"interrupt":"cancel",e,e.__data__,r.index,r.group),delete t[s]}i&&delete e.__transition}}function Vb(e){return this.each(function(){Oo(this,e)})}function zb(e,n){var t,r;return function(){var o=Jt(this,e),i=o.tween;if(i!==t){r=t=i;for(var s=0,l=r.length;s<l;++s)if(r[s].name===n){r=r.slice(),r.splice(s,1);break}}o.tween=r}}function Bb(e,n,t){var r,o;if(typeof t!="function")throw new Error;return function(){var i=Jt(this,e),s=i.tween;if(s!==r){o=(r=s).slice();for(var l={name:n,value:t},c=0,u=o.length;c<u;++c)if(o[c].name===n){o[c]=l;break}c===u&&o.push(l)}i.tween=o}}function Fb(e,n){var t=this._id;if(e+="",arguments.length<2){for(var r=Ht(this.node(),t).tween,o=0,i=r.length,s;o<i;++o)if((s=r[o]).name===e)return s.value;return null}return this.each((n==null?zb:Bb)(t,e,n))}function Al(e,n,t){var r=e._id;return e.each(function(){var o=Jt(this,r);(o.value||(o.value={}))[n]=t.apply(this,arguments)}),function(o){return Ht(o,r).value[n]}}function Od(e,n){var t;return(typeof n=="number"?$t:n instanceof sn?Co:(t=sn(n))?(n=t,Co):vl)(e,n)}function jb(e){return function(){this.removeAttribute(e)}}function Kb(e){return function(){this.removeAttributeNS(e.space,e.local)}}function qb(e,n,t){var r,o=t+"",i;return function(){var s=this.getAttribute(e);return s===o?null:s===r?i:i=n(r=s,t)}}function Ub(e,n,t){var r,o=t+"",i;return function(){var s=this.getAttributeNS(e.space,e.local);return s===o?null:s===r?i:i=n(r=s,t)}}function Yb(e,n,t){var r,o,i;return function(){var s,l=t(this),c;return l==null?void this.removeAttribute(e):(s=this.getAttribute(e),c=l+"",s===c?null:s===r&&c===o?i:(o=c,i=n(r=s,l)))}}function Gb(e,n,t){var r,o,i;return function(){var s,l=t(this),c;return l==null?void this.removeAttributeNS(e.space,e.local):(s=this.getAttributeNS(e.space,e.local),c=l+"",s===c?null:s===r&&c===o?i:(o=c,i=n(r=s,l)))}}function Wb(e,n){var t=xo(e),r=t==="transform"?vd:Od;return this.attrTween(e,typeof n=="function"?(t.local?Gb:Yb)(t,r,Al(this,"attr."+e,n)):n==null?(t.local?Kb:jb)(t):(t.local?Ub:qb)(t,r,n))}function Xb(e,n){return function(t){this.setAttribute(e,n.call(this,t))}}function Jb(e,n){return function(t){this.setAttributeNS(e.space,e.local,n.call(this,t))}}function Zb(e,n){var t,r;function o(){var i=n.apply(this,arguments);return i!==r&&(t=(r=i)&&Jb(e,i)),t}return o._value=n,o}function Qb(e,n){var t,r;function o(){var i=n.apply(this,arguments);return i!==r&&(t=(r=i)&&Xb(e,i)),t}return o._value=n,o}function ey(e,n){var t="attr."+e;if(arguments.length<2)return(t=this.tween(t))&&t._value;if(n==null)return this.tween(t,null);if(typeof n!="function")throw new Error;var r=xo(e);return this.tween(t,(r.local?Zb:Qb)(r,n))}function ty(e,n){return function(){Il(this,e).delay=+n.apply(this,arguments)}}function ny(e,n){return n=+n,function(){Il(this,e).delay=n}}function ry(e){var n=this._id;return arguments.length?this.each((typeof e=="function"?ty:ny)(n,e)):Ht(this.node(),n).delay}function oy(e,n){return function(){Jt(this,e).duration=+n.apply(this,arguments)}}function iy(e,n){return n=+n,function(){Jt(this,e).duration=n}}function sy(e){var n=this._id;return arguments.length?this.each((typeof e=="function"?oy:iy)(n,e)):Ht(this.node(),n).duration}function ay(e,n){if(typeof n!="function")throw new Error;return function(){Jt(this,e).ease=n}}function ly(e){var n=this._id;return arguments.length?this.each(ay(n,e)):Ht(this.node(),n).ease}function cy(e,n){return function(){var t=n.apply(this,arguments);if(typeof t!="function")throw new Error;Jt(this,e).ease=t}}function uy(e){if(typeof e!="function")throw new Error;return this.each(cy(this._id,e))}function dy(e){typeof e!="function"&&(e=tl(e));for(var n=this._groups,t=n.length,r=new Array(t),o=0;o<t;++o)for(var i=n[o],s=i.length,l=r[o]=[],c,u=0;u<s;++u)(c=i[u])&&e.call(c,c.__data__,u,i)&&l.push(c);return new ln(r,this._parents,this._name,this._id)}function fy(e){if(e._id!==this._id)throw new Error;for(var n=this._groups,t=e._groups,r=n.length,o=t.length,i=Math.min(r,o),s=new Array(r),l=0;l<i;++l)for(var c=n[l],u=t[l],f=c.length,m=s[l]=new Array(f),p,h=0;h<f;++h)(p=c[h]||u[h])&&(m[h]=p);for(;l<r;++l)s[l]=n[l];return new ln(s,this._parents,this._name,this._id)}function py(e){return(e+"").trim().split(/^|\s+/).every(function(n){var t=n.indexOf(".");return t>=0&&(n=n.slice(0,t)),!n||n==="start"})}function my(e,n,t){var r,o,i=py(n)?Il:Jt;return function(){var s=i(this,e),l=s.on;l!==r&&(o=(r=l).copy()).on(n,t),s.on=o}}function hy(e,n){var t=this._id;return arguments.length<2?Ht(this.node(),t).on.on(e):this.each(my(t,e,n))}function gy(e){return function(){var n=this.parentNode;for(var t in this.__transition)if(+t!==e)return;n&&n.removeChild(this)}}function wy(){return this.on("end.remove",gy(this._id))}function by(e){var n=this._name,t=this._id;typeof e!="function"&&(e=rs(e));for(var r=this._groups,o=r.length,i=new Array(o),s=0;s<o;++s)for(var l=r[s],c=l.length,u=i[s]=new Array(c),f,m,p=0;p<c;++p)(f=l[p])&&(m=e.call(f,f.__data__,p,l))&&("__data__"in f&&(m.__data__=f.__data__),u[p]=m,Ss(u[p],n,t,p,u,Ht(f,t)));return new ln(i,this._parents,n,t)}function yy(e){var n=this._name,t=this._id;typeof e!="function"&&(e=el(e));for(var r=this._groups,o=r.length,i=[],s=[],l=0;l<o;++l)for(var c=r[l],u=c.length,f,m=0;m<u;++m)if(f=c[m]){for(var p=e.call(f,f.__data__,m,c),h,b=Ht(f,t),g=0,w=p.length;g<w;++g)(h=p[g])&&Ss(h,n,t,g,p,b);i.push(p),s.push(f)}return new ln(i,s,n,t)}var vy=Hn.prototype.constructor;function xy(){return new vy(this._groups,this._parents)}function ky(e,n){var t,r,o;return function(){var i=$n(this,e),s=(this.style.removeProperty(e),$n(this,e));return i===s?null:i===t&&s===r?o:o=n(t=i,r=s)}}function Dd(e){return function(){this.style.removeProperty(e)}}function Sy(e,n,t){var r,o=t+"",i;return function(){var s=$n(this,e);return s===o?null:s===r?i:i=n(r=s,t)}}function Ny(e,n,t){var r,o,i;return function(){var s=$n(this,e),l=t(this),c=l+"";return l==null&&(c=l=(this.style.removeProperty(e),$n(this,e))),s===c?null:s===r&&c===o?i:(o=c,i=n(r=s,l))}}function Ey(e,n){var t,r,o,i="style."+n,s="end."+i,l;return function(){var c=Jt(this,e),u=c.on,f=c.value[i]==null?l||(l=Dd(n)):void 0;(u!==t||o!==f)&&(r=(t=u).copy()).on(s,o=f),c.on=r}}function _y(e,n,t){var r=(e+="")=="transform"?yd:Od;return n==null?this.styleTween(e,ky(e,r)).on("end.style."+e,Dd(e)):typeof n=="function"?this.styleTween(e,Ny(e,r,Al(this,"style."+e,n))).each(Ey(this._id,e)):this.styleTween(e,Sy(e,r,n),t).on("end.style."+e,null)}function Cy(e,n,t){return function(r){this.style.setProperty(e,n.call(this,r),t)}}function Ty(e,n,t){var r,o;function i(){var s=n.apply(this,arguments);return s!==o&&(r=(o=s)&&Cy(e,s,t)),r}return i._value=n,i}function My(e,n,t){var r="style."+(e+="");if(arguments.length<2)return(r=this.tween(r))&&r._value;if(n==null)return this.tween(r,null);if(typeof n!="function")throw new Error;return this.tween(r,Ty(e,n,t??""))}function Iy(e){return function(){this.textContent=e}}function Ay(e){return function(){var n=e(this);this.textContent=n??""}}function Oy(e){return this.tween("text",typeof e=="function"?Ay(Al(this,"text",e)):Iy(e==null?"":e+""))}function Dy(e){return function(n){this.textContent=e.call(this,n)}}function Py(e){var n,t;function r(){var o=e.apply(this,arguments);return o!==t&&(n=(t=o)&&Dy(o)),n}return r._value=e,r}function Ry(e){var n="text";if(arguments.length<1)return(n=this.tween(n))&&n._value;if(e==null)return this.tween(n,null);if(typeof e!="function")throw new Error;return this.tween(n,Py(e))}function Ly(){for(var e=this._name,n=this._id,t=Pd(),r=this._groups,o=r.length,i=0;i<o;++i)for(var s=r[i],l=s.length,c,u=0;u<l;++u)if(c=s[u]){var f=Ht(c,n);Ss(c,e,t,u,s,{time:f.time+f.delay+f.duration,delay:0,duration:f.duration,ease:f.ease})}return new ln(r,this._parents,e,t)}function $y(){var e,n,t=this,r=t._id,o=t.size();return new Promise(function(i,s){var l={value:s},c={value:function(){--o===0&&i()}};t.each(function(){var u=Jt(this,r),f=u.on;f!==e&&(n=(e=f).copy(),n._.cancel.push(l),n._.interrupt.push(l),n._.end.push(c)),u.on=n}),o===0&&i()})}var Hy=0;function ln(e,n,t,r){this._groups=e,this._parents=n,this._name=t,this._id=r}function Vy(e){return Hn().transition(e)}function Pd(){return++Hy}var an=Hn.prototype;ln.prototype=Vy.prototype={constructor:ln,select:by,selectAll:yy,selectChild:an.selectChild,selectChildren:an.selectChildren,filter:dy,merge:fy,selection:xy,transition:Ly,call:an.call,nodes:an.nodes,node:an.node,size:an.size,empty:an.empty,each:an.each,on:hy,attr:Wb,attrTween:ey,style:_y,styleTween:My,text:Oy,textTween:Ry,remove:wy,tween:Fb,delay:ry,duration:sy,ease:ly,easeVarying:uy,end:$y,[Symbol.iterator]:an[Symbol.iterator]};var zy={time:null,delay:0,duration:250,ease:Td};function By(e,n){for(var t;!(t=e.__transition)||!(t=t[n]);)if(!(e=e.parentNode))throw new Error(`transition ${n} not found`);return t}function Fy(e){var n,t;e instanceof ln?(n=e._id,e=e._name):(n=Pd(),(t=zy).time=ys(),e=e==null?null:e+"");for(var r=this._groups,o=r.length,i=0;i<o;++i)for(var s=r[i],l=s.length,c,u=0;u<l;++u)(c=s[u])&&Ss(c,e,n,u,s,t||By(c,n));return new ln(r,this._parents,e,n)}Hn.prototype.interrupt=Vb;Hn.prototype.transition=Fy;var Ns=e=>()=>e;function jy(e,{sourceEvent:n,target:t,transform:r,dispatch:o}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:n,enumerable:!0,configurable:!0},target:{value:t,enumerable:!0,configurable:!0},transform:{value:r,enumerable:!0,configurable:!0},_:{value:o}})}function cn(e,n,t){this.k=e,this.x=n,this.y=t}cn.prototype={constructor:cn,scale:function(e){return e===1?this:new cn(this.k*e,this.x,this.y)},translate:function(e,n){return e===0&n===0?this:new cn(this.k,this.x+this.k*e,this.y+this.k*n)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var Po=new cn(1,0,0);Dl.prototype=cn.prototype;function Dl(e){for(;!e.__zoom;)if(!(e=e.parentNode))return Po;return e.__zoom}function Ol(e){e.stopImmediatePropagation()}function Do(e){e.preventDefault(),e.stopImmediatePropagation()}function Ky(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function qy(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function Rd(){return this.__zoom||Po}function Uy(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function Yy(){return navigator.maxTouchPoints||"ontouchstart"in this}function Gy(e,n,t){var r=e.invertX(n[0][0])-t[0][0],o=e.invertX(n[1][0])-t[1][0],i=e.invertY(n[0][1])-t[0][1],s=e.invertY(n[1][1])-t[1][1];return e.translate(o>r?(r+o)/2:Math.min(0,r)||Math.max(0,o),s>i?(i+s)/2:Math.min(0,i)||Math.max(0,s))}function Pl(){var e=Ky,n=qy,t=Gy,r=Uy,o=Yy,i=[0,1/0],s=[[-1/0,-1/0],[1/0,1/0]],l=250,c=yr,u=Ln("start","zoom","end"),f,m,p,h=500,b=150,g=0,w=10;function y(_){_.property("__zoom",Rd).on("wheel.zoom",I,{passive:!1}).on("mousedown.zoom",H).on("dblclick.zoom",J).filter(o).on("touchstart.zoom",K).on("touchmove.zoom",X).on("touchend.zoom touchcancel.zoom",G).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}y.transform=function(_,P,L,z){var q=_.selection?_.selection():_;q.property("__zoom",Rd),_!==q?N(_,P,L,z):q.interrupt().each(function(){M(this,arguments).event(z).start().zoom(null,typeof P=="function"?P.apply(this,arguments):P).end()})},y.scaleBy=function(_,P,L,z){y.scaleTo(_,function(){var q=this.__zoom.k,U=typeof P=="function"?P.apply(this,arguments):P;return q*U},L,z)},y.scaleTo=function(_,P,L,z){y.transform(_,function(){var q=n.apply(this,arguments),U=this.__zoom,Q=L==null?S(q):typeof L=="function"?L.apply(this,arguments):L,Z=U.invert(Q),oe=typeof P=="function"?P.apply(this,arguments):P;return t(v(E(U,oe),Q,Z),q,s)},L,z)},y.translateBy=function(_,P,L,z){y.transform(_,function(){return t(this.__zoom.translate(typeof P=="function"?P.apply(this,arguments):P,typeof L=="function"?L.apply(this,arguments):L),n.apply(this,arguments),s)},null,z)},y.translateTo=function(_,P,L,z,q){y.transform(_,function(){var U=n.apply(this,arguments),Q=this.__zoom,Z=z==null?S(U):typeof z=="function"?z.apply(this,arguments):z;return t(Po.translate(Z[0],Z[1]).scale(Q.k).translate(typeof P=="function"?-P.apply(this,arguments):-P,typeof L=="function"?-L.apply(this,arguments):-L),U,s)},z,q)};function E(_,P){return P=Math.max(i[0],Math.min(i[1],P)),P===_.k?_:new cn(P,_.x,_.y)}function v(_,P,L){var z=P[0]-L[0]*_.k,q=P[1]-L[1]*_.k;return z===_.x&&q===_.y?_:new cn(_.k,z,q)}function S(_){return[(+_[0][0]+ +_[1][0])/2,(+_[0][1]+ +_[1][1])/2]}function N(_,P,L,z){_.on("start.zoom",function(){M(this,arguments).event(z).start()}).on("interrupt.zoom end.zoom",function(){M(this,arguments).event(z).end()}).tween("zoom",function(){var q=this,U=arguments,Q=M(q,U).event(z),Z=n.apply(q,U),oe=L==null?S(Z):typeof L=="function"?L.apply(q,U):L,he=Math.max(Z[1][0]-Z[0][0],Z[1][1]-Z[0][1]),ie=q.__zoom,pe=typeof P=="function"?P.apply(q,U):P,we=c(ie.invert(oe).concat(he/ie.k),pe.invert(oe).concat(he/pe.k));return function(de){if(de===1)de=pe;else{var W=we(de),te=he/W[2];de=new cn(te,oe[0]-W[0]*te,oe[1]-W[1]*te)}Q.zoom(null,de)}})}function M(_,P,L){return!L&&_.__zooming||new O(_,P)}function O(_,P){this.that=_,this.args=P,this.active=0,this.sourceEvent=null,this.extent=n.apply(_,P),this.taps=0}O.prototype={event:function(_){return _&&(this.sourceEvent=_),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(_,P){return this.mouse&&_!=="mouse"&&(this.mouse[1]=P.invert(this.mouse[0])),this.touch0&&_!=="touch"&&(this.touch0[1]=P.invert(this.touch0[0])),this.touch1&&_!=="touch"&&(this.touch1[1]=P.invert(this.touch1[0])),this.that.__zoom=P,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(_){var P=tt(this.that).datum();u.call(_,this.that,new jy(_,{sourceEvent:this.sourceEvent,target:y,transform:this.that.__zoom,dispatch:u}),P)}};function I(_,...P){if(!e.apply(this,arguments))return;var L=M(this,P).event(_),z=this.__zoom,q=Math.max(i[0],Math.min(i[1],z.k*Math.pow(2,r.apply(this,arguments)))),U=at(_);if(L.wheel)(L.mouse[0][0]!==U[0]||L.mouse[0][1]!==U[1])&&(L.mouse[1]=z.invert(L.mouse[0]=U)),clearTimeout(L.wheel);else{if(z.k===q)return;L.mouse=[U,z.invert(U)],Oo(this),L.start()}Do(_),L.wheel=setTimeout(Q,b),L.zoom("mouse",t(v(E(z,q),L.mouse[0],L.mouse[1]),L.extent,s));function Q(){L.wheel=null,L.end()}}function H(_,...P){if(p||!e.apply(this,arguments))return;var L=_.currentTarget,z=M(this,P,!0).event(_),q=tt(_.view).on("mousemove.zoom",oe,!0).on("mouseup.zoom",he,!0),U=at(_,L),Q=_.clientX,Z=_.clientY;il(_.view),Ol(_),z.mouse=[U,this.__zoom.invert(U)],Oo(this),z.start();function oe(ie){if(Do(ie),!z.moved){var pe=ie.clientX-Q,we=ie.clientY-Z;z.moved=pe*pe+we*we>g}z.event(ie).zoom("mouse",t(v(z.that.__zoom,z.mouse[0]=at(ie,L),z.mouse[1]),z.extent,s))}function he(ie){q.on("mousemove.zoom mouseup.zoom",null),sl(ie.view,z.moved),Do(ie),z.event(ie).end()}}function J(_,...P){if(e.apply(this,arguments)){var L=this.__zoom,z=at(_.changedTouches?_.changedTouches[0]:_,this),q=L.invert(z),U=L.k*(_.shiftKey?.5:2),Q=t(v(E(L,U),z,q),n.apply(this,P),s);Do(_),l>0?tt(this).transition().duration(l).call(N,Q,z,_):tt(this).call(y.transform,Q,z,_)}}function K(_,...P){if(e.apply(this,arguments)){var L=_.touches,z=L.length,q=M(this,P,_.changedTouches.length===z).event(_),U,Q,Z,oe;for(Ol(_),Q=0;Q<z;++Q)Z=L[Q],oe=at(Z,this),oe=[oe,this.__zoom.invert(oe),Z.identifier],q.touch0?!q.touch1&&q.touch0[2]!==oe[2]&&(q.touch1=oe,q.taps=0):(q.touch0=oe,U=!0,q.taps=1+!!f);f&&(f=clearTimeout(f)),U&&(q.taps<2&&(m=oe[0],f=setTimeout(function(){f=null},h)),Oo(this),q.start())}}function X(_,...P){if(this.__zooming){var L=M(this,P).event(_),z=_.changedTouches,q=z.length,U,Q,Z,oe;for(Do(_),U=0;U<q;++U)Q=z[U],Z=at(Q,this),L.touch0&&L.touch0[2]===Q.identifier?L.touch0[0]=Z:L.touch1&&L.touch1[2]===Q.identifier&&(L.touch1[0]=Z);if(Q=L.that.__zoom,L.touch1){var he=L.touch0[0],ie=L.touch0[1],pe=L.touch1[0],we=L.touch1[1],de=(de=pe[0]-he[0])*de+(de=pe[1]-he[1])*de,W=(W=we[0]-ie[0])*W+(W=we[1]-ie[1])*W;Q=E(Q,Math.sqrt(de/W)),Z=[(he[0]+pe[0])/2,(he[1]+pe[1])/2],oe=[(ie[0]+we[0])/2,(ie[1]+we[1])/2]}else if(L.touch0)Z=L.touch0[0],oe=L.touch0[1];else return;L.zoom("touch",t(v(Q,Z,oe),L.extent,s))}}function G(_,...P){if(this.__zooming){var L=M(this,P).event(_),z=_.changedTouches,q=z.length,U,Q;for(Ol(_),p&&clearTimeout(p),p=setTimeout(function(){p=null},h),U=0;U<q;++U)Q=z[U],L.touch0&&L.touch0[2]===Q.identifier?delete L.touch0:L.touch1&&L.touch1[2]===Q.identifier&&delete L.touch1;if(L.touch1&&!L.touch0&&(L.touch0=L.touch1,delete L.touch1),L.touch0)L.touch0[1]=this.__zoom.invert(L.touch0[0]);else if(L.end(),L.taps===2&&(Q=at(Q,this),Math.hypot(m[0]-Q[0],m[1]-Q[1])<w)){var Z=tt(this).on("dblclick.zoom");Z&&Z.apply(this,arguments)}}}return y.wheelDelta=function(_){return arguments.length?(r=typeof _=="function"?_:Ns(+_),y):r},y.filter=function(_){return arguments.length?(e=typeof _=="function"?_:Ns(!!_),y):e},y.touchable=function(_){return arguments.length?(o=typeof _=="function"?_:Ns(!!_),y):o},y.extent=function(_){return arguments.length?(n=typeof _=="function"?_:Ns([[+_[0][0],+_[0][1]],[+_[1][0],+_[1][1]]]),y):n},y.scaleExtent=function(_){return arguments.length?(i[0]=+_[0],i[1]=+_[1],y):[i[0],i[1]]},y.translateExtent=function(_){return arguments.length?(s[0][0]=+_[0][0],s[1][0]=+_[1][0],s[0][1]=+_[0][1],s[1][1]=+_[1][1],y):[[s[0][0],s[0][1]],[s[1][0],s[1][1]]]},y.constrain=function(_){return arguments.length?(t=_,y):t},y.duration=function(_){return arguments.length?(l=+_,y):l},y.interpolate=function(_){return arguments.length?(c=_,y):c},y.on=function(){var _=u.on.apply(u,arguments);return _===u?y:_},y.clickDistance=function(_){return arguments.length?(g=(_=+_)*_,y):Math.sqrt(g)},y.tapDistance=function(_){return arguments.length?(w=+_,y):w},y}var mt={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:n,sourceHandle:t,targetHandle:r})=>`Couldn't create edge for ${e} handle id: "${e==="source"?t:r}", edge id: ${n}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},Er=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],Vl=["Enter"," ","Escape"],zl={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:n,y:t})=>`Moved selected node ${e}. New position, x: ${n}, y: ${t}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},Sn;(function(e){e.Strict="strict",e.Loose="loose"})(Sn||(Sn={}));var un;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(un||(un={}));var Kn;(function(e){e.Partial="partial",e.Full="full"})(Kn||(Kn={}));var Bl={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},Zt;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(Zt||(Zt={}));var Sr;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(Sr||(Sr={}));var ce;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(ce||(ce={}));var Ld={[ce.Left]:ce.Right,[ce.Right]:ce.Left,[ce.Top]:ce.Bottom,[ce.Bottom]:ce.Top},Fl=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,Wd=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),jl=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var Lo=(e,n=[0,0])=>{let{width:t,height:r}=xt(e),o=e.origin??n,i=t*o[0],s=r*o[1];return{x:e.position.x-i,y:e.position.y-s}},Kl=(e,n={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let t=!1,r=e.reduce((o,i)=>{let s=typeof i=="string",l=!n.nodeLookup&&!s?i:void 0;return n.nodeLookup&&(l=s?n.nodeLookup.get(i):jl(i)?i:n.nodeLookup.get(i.id)),l?(t=!0,Is(o,Cs(l,n.nodeOrigin))):o},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return t?As(r):{x:0,y:0,width:0,height:0}},_r=(e,n={})=>{let t={x:1/0,y:1/0,x2:-1/0,y2:-1/0},r=!1;return e.forEach(o=>{(n.filter===void 0||n.filter(o))&&(t=Is(t,Cs(o)),r=!0)}),r?As(t):{x:0,y:0,width:0,height:0}},Ts=(e,n,[t,r,o]=[0,0,1],i=!1,s=!1)=>{let l=(n.x-t)/o,c=(n.y-r)/o,u=n.width/o,f=n.height/o,m=[];for(let p of e.values()){let{measured:h,selectable:b=!0,hidden:g=!1}=p;if(s&&!b||g)continue;let w=h.width??p.width??p.initialWidth??0,y=h.height??p.height??p.initialHeight??0,{x:E,y:v}=p.internals.positionAbsolute,S=ef(l,c,u,f,E,v,w,y),N=w*y,M=i&&S>0;(!p.internals.handleBounds||M||S>=N||p.dragging)&&m.push(p)}return m},Xd=(e,n)=>{let t=new Set;return e.forEach(r=>{t.add(r.id)}),n.filter(r=>t.has(r.source)||t.has(r.target))};function Wy(e,n){let t=new Map,r=n?.nodes?new Set(n.nodes.map(o=>o.id)):null;return e.forEach(o=>{let i;if(n?.includeHiddenNodes){let{width:s,height:l}=xt(o);i=s>0&&l>0}else i=!!(o.measured.width&&o.measured.height&&!o.hidden);i&&(!r||r.has(o.id))&&t.set(o.id,o)}),t}async function Jd({nodes:e,width:n,height:t,panZoom:r,minZoom:o,maxZoom:i},s){if(e.size===0)return!0;let l=Wy(e,s),c=_r(l),u=Ho(c,n,t,s?.minZoom??o,s?.maxZoom??i,s?.padding??.1);return await r.setViewport(u,{duration:s?.duration,ease:s?.ease,interpolate:s?.interpolate}),!0}function ql({nodeId:e,nextPosition:n,nodeLookup:t,nodeOrigin:r=[0,0],nodeExtent:o,onError:i}){let s=t.get(e),l=s.parentId?t.get(s.parentId):void 0,{x:c,y:u}=l?l.internals.positionAbsolute:{x:0,y:0},f=s.origin??r,m=s.extent||o;if(s.extent==="parent"&&!s.expandParent)if(!l)i?.("005",mt.error005());else{let{width:h,height:b}=xt(l);h&&b&&(m=[[c,u],[c+h,u+b]])}else l&&Yn(s.extent)&&(m=[[s.extent[0][0]+c,s.extent[0][1]+u],[s.extent[1][0]+c,s.extent[1][1]+u]]);let p=Yn(m)?qn(n,m,s.measured):n;return(s.measured.width===void 0||s.measured.height===void 0)&&i?.("015",mt.error015()),{position:{x:p.x-c+(s.measured.width??0)*f[0],y:p.y-u+(s.measured.height??0)*f[1]},positionAbsolute:p}}async function Zd({nodesToRemove:e=[],edgesToRemove:n=[],nodes:t,edges:r,onBeforeDelete:o}){let i=new Set(e.map(p=>p.id)),s=[];for(let p of t){if(p.deletable===!1)continue;let h=i.has(p.id),b=!h&&p.parentId&&s.find(g=>g.id===p.parentId);(h||b)&&s.push(p)}let l=new Set(n.map(p=>p.id)),c=r.filter(p=>p.deletable!==!1),f=Xd(s,c);for(let p of c)l.has(p.id)&&!f.find(b=>b.id===p.id)&&f.push(p);if(!o)return{edges:f,nodes:s};let m=await o({nodes:s,edges:f});return typeof m=="boolean"?m?{edges:f,nodes:s}:{edges:[],nodes:[]}:m}var Nr=(e,n=0,t=1)=>Math.min(Math.max(e,n),t),qn=(e={x:0,y:0},n,t)=>({x:Nr(e.x,n[0][0],n[1][0]-(t?.width??0)),y:Nr(e.y,n[0][1],n[1][1]-(t?.height??0))});function Qd(e,n,t){let{width:r,height:o}=xt(t),{x:i,y:s}=t.internals.positionAbsolute;return qn(e,[[i,s],[i+r,s+o]],n)}var $d=(e,n,t)=>e<n?Nr(Math.abs(e-n),1,n)/n:e>t?-Nr(Math.abs(e-t),1,n)/n:0,Ms=(e,n,t=15,r=40)=>{let o=$d(e.x,r,n.width-r)*t,i=$d(e.y,r,n.height-r)*t;return[o,i]},Is=(e,n)=>({x:Math.min(e.x,n.x),y:Math.min(e.y,n.y),x2:Math.max(e.x2,n.x2),y2:Math.max(e.y2,n.y2)}),Hl=({x:e,y:n,width:t,height:r})=>({x:e,y:n,x2:e+t,y2:n+r}),As=({x:e,y:n,x2:t,y2:r})=>({x:e,y:n,width:t-e,height:r-n}),Cr=(e,n=[0,0])=>{let{x:t,y:r}=jl(e)?e.internals.positionAbsolute:Lo(e,n);return{x:t,y:r,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},Cs=(e,n=[0,0])=>{let{x:t,y:r}=jl(e)?e.internals.positionAbsolute:Lo(e,n);return{x:t,y:r,x2:t+(e.measured?.width??e.width??e.initialWidth??0),y2:r+(e.measured?.height??e.height??e.initialHeight??0)}},Ul=(e,n)=>As(Is(Hl(e),Hl(n))),ef=(e,n,t,r,o,i,s,l)=>{let c=Math.max(0,Math.min(e+t,o+s)-Math.max(e,o)),u=Math.max(0,Math.min(n+r,i+l)-Math.max(n,i));return Math.ceil(c*u)},$o=(e,n)=>ef(e.x,e.y,e.width,e.height,n.x,n.y,n.width,n.height),Yl=e=>yt(e.width)&&yt(e.height)&&yt(e.x)&&yt(e.y),yt=e=>!isNaN(e)&&isFinite(e),Gl=(e,n)=>(t,r)=>{},Tr=(e,n=[1,1])=>({x:n[0]*Math.round(e.x/n[0]),y:n[1]*Math.round(e.y/n[1])}),Mr=({x:e,y:n},[t,r,o],i=!1,s=[1,1])=>{let l={x:(e-t)/o,y:(n-r)/o};return i?Tr(l,s):l},Un=({x:e,y:n},[t,r,o])=>({x:e*o+t,y:n*o+r});function kr(e,n){if(typeof e=="number")return Math.floor((n-n/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let t=parseFloat(e);if(!Number.isNaN(t))return Math.floor(t)}if(typeof e=="string"&&e.endsWith("%")){let t=parseFloat(e);if(!Number.isNaN(t))return Math.floor(n*t*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function Xy(e,n,t){if(typeof e=="string"||typeof e=="number"){let r=kr(e,t),o=kr(e,n);return{top:r,right:o,bottom:r,left:o,x:o*2,y:r*2}}if(typeof e=="object"){let r=kr(e.top??e.y??0,t),o=kr(e.bottom??e.y??0,t),i=kr(e.left??e.x??0,n),s=kr(e.right??e.x??0,n);return{top:r,right:s,bottom:o,left:i,x:i+s,y:r+o}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function Jy(e,n,t,r,o,i){let{x:s,y:l}=Un(e,[n,t,r]),{x:c,y:u}=Un({x:e.x+e.width,y:e.y+e.height},[n,t,r]),f=o-c,m=i-u;return{left:Math.floor(s),top:Math.floor(l),right:Math.floor(f),bottom:Math.floor(m)}}var Ho=(e,n,t,r,o,i)=>{let s=Xy(i,n,t),l=(n-s.x)/e.width,c=(t-s.y)/e.height,u=Math.min(l,c),f=Nr(u,r,o),m=e.x+e.width/2,p=e.y+e.height/2,h=n/2-m*f,b=t/2-p*f,g=Jy(e,h,b,f,n,t),w={left:Math.min(g.left-s.left,0),top:Math.min(g.top-s.top,0),right:Math.min(g.right-s.right,0),bottom:Math.min(g.bottom-s.bottom,0)};return{x:h-w.left+w.right,y:b-w.top+w.bottom,zoom:f}},Ir=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function Yn(e){return e!=null&&e!=="parent"}function xt(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function Wl(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function Xl(e,n={width:0,height:0},t,r,o){let i={...e},s=r.get(t);if(s){let l=s.origin||o;i.x+=s.internals.positionAbsolute.x-(n.width??0)*l[0],i.y+=s.internals.positionAbsolute.y-(n.height??0)*l[1]}return i}function Jl(e,n){if(e.size!==n.size)return!1;for(let t of e)if(!n.has(t))return!1;return!0}function tf(){let e,n;return{promise:new Promise((r,o)=>{e=r,n=o}),resolve:e,reject:n}}function nf(e){return{...zl,...e||{}}}function Zl(e){return e===null?null:e?"valid":"invalid"}function Ro(e,{snapGrid:n=[0,0],snapToGrid:t=!1,transform:r,containerBounds:o}){let{x:i,y:s}=vt(e),l=Mr({x:i-(o?.left??0),y:s-(o?.top??0)},r),{x:c,y:u}=t?Tr(l,n):l;return{xSnapped:c,ySnapped:u,...l}}var Os=e=>({width:e.offsetWidth,height:e.offsetHeight}),Ql=e=>e?.getRootNode?.()||window?.document,Zy=["INPUT","SELECT","TEXTAREA"];function ec(e){let n=e.composedPath?.()?.[0]||e.target;return n?.nodeType!==1?!1:Zy.includes(n.nodeName)||n.hasAttribute("contenteditable")||!!n.closest(".nokey")}var tc=e=>"clientX"in e,vt=(e,n)=>{let t=tc(e),r=t?e.clientX:e.touches?.[0].clientX,o=t?e.clientY:e.touches?.[0].clientY;return{x:r-(n?.left??0),y:o-(n?.top??0)}},Hd=(e,n,t,r,o)=>{let i=n.querySelectorAll(`.${e}`);return!i||!i.length?null:Array.from(i).map(s=>{let l=s.getBoundingClientRect();return{id:s.getAttribute("data-handleid"),type:e,nodeId:o,position:s.getAttribute("data-handlepos"),x:(l.left-t.left)/r,y:(l.top-t.top)/r,...Os(s)}})};function Ds({sourceX:e,sourceY:n,targetX:t,targetY:r,sourceControlX:o,sourceControlY:i,targetControlX:s,targetControlY:l}){let c=e*.125+o*.375+s*.375+t*.125,u=n*.125+i*.375+l*.375+r*.125,f=Math.abs(c-e),m=Math.abs(u-n);return[c,u,f,m]}function Es(e,n){return e>=0?.5*e:n*25*Math.sqrt(-e)}function Vd({pos:e,x1:n,y1:t,x2:r,y2:o,c:i}){switch(e){case ce.Left:return[n-Es(n-r,i),t];case ce.Right:return[n+Es(r-n,i),t];case ce.Top:return[n,t-Es(t-o,i)];case ce.Bottom:return[n,t+Es(o-t,i)]}}function Ps({sourceX:e,sourceY:n,sourcePosition:t=ce.Bottom,targetX:r,targetY:o,targetPosition:i=ce.Top,curvature:s=.25}){let[l,c]=Vd({pos:t,x1:e,y1:n,x2:r,y2:o,c:s}),[u,f]=Vd({pos:i,x1:r,y1:o,x2:e,y2:n,c:s}),[m,p,h,b]=Ds({sourceX:e,sourceY:n,targetX:r,targetY:o,sourceControlX:l,sourceControlY:c,targetControlX:u,targetControlY:f});return[`M${e},${n} C${l},${c} ${u},${f} ${r},${o}`,m,p,h,b]}function nc({sourceX:e,sourceY:n,targetX:t,targetY:r}){let o=Math.abs(t-e)/2,i=t<e?t+o:t-o,s=Math.abs(r-n)/2,l=r<n?r+s:r-s;return[i,l,o,s]}function rf({sourceNode:e,targetNode:n,selected:t=!1,zIndex:r=0,elevateOnSelect:o=!1,zIndexMode:i="basic"}){if(i==="manual")return r;let s=o&&t?r+1e3:r,l=Math.max(e.parentId||o&&e.selected?e.internals.z:0,n.parentId||o&&n.selected?n.internals.z:0);return s+l}function of({sourceNode:e,targetNode:n,width:t,height:r,transform:o}){let i=Is(Cs(e),Cs(n));i.x===i.x2&&(i.x2+=1),i.y===i.y2&&(i.y2+=1);let s={x:-o[0]/o[2],y:-o[1]/o[2],width:t/o[2],height:r/o[2]};return $o(s,As(i))>0}var Qy=({source:e,sourceHandle:n,target:t,targetHandle:r})=>`xy-edge__${e}${n||""}-${t}${r||""}`,e0=(e,n)=>n.some(t=>t.source===e.source&&t.target===e.target&&(t.sourceHandle===e.sourceHandle||!t.sourceHandle&&!e.sourceHandle)&&(t.targetHandle===e.targetHandle||!t.targetHandle&&!e.targetHandle)),sf=(e,n,t={})=>{if(!e.source||!e.target)return t.onError?.("006",mt.error006()),n;let r=t.getEdgeId||Qy,o;return Fl(e)?o={...e}:o={...e,id:r(e)},e0(o,n)?n:(o.sourceHandle===null&&delete o.sourceHandle,o.targetHandle===null&&delete o.targetHandle,n.concat(o))};function Rs({sourceX:e,sourceY:n,targetX:t,targetY:r}){let[o,i,s,l]=nc({sourceX:e,sourceY:n,targetX:t,targetY:r});return[`M ${e},${n}L ${t},${r}`,o,i,s,l]}var zd={[ce.Left]:{x:-1,y:0},[ce.Right]:{x:1,y:0},[ce.Top]:{x:0,y:-1},[ce.Bottom]:{x:0,y:1}},t0=({source:e,sourcePosition:n=ce.Bottom,target:t})=>n===ce.Left||n===ce.Right?e.x<t.x?{x:1,y:0}:{x:-1,y:0}:e.y<t.y?{x:0,y:1}:{x:0,y:-1},Bd=(e,n)=>Math.sqrt(Math.pow(n.x-e.x,2)+Math.pow(n.y-e.y,2)),n0=(e,n,t)=>e.x===n.x&&n.x===t.x&&(n.y-e.y)*(t.y-n.y)>=0||e.y===n.y&&n.y===t.y&&(n.x-e.x)*(t.x-n.x)>=0;function r0({source:e,sourcePosition:n=ce.Bottom,target:t,targetPosition:r=ce.Top,center:o,offset:i,stepPosition:s}){let l=zd[n],c=zd[r],u={x:e.x+l.x*i,y:e.y+l.y*i},f={x:t.x+c.x*i,y:t.y+c.y*i},m=t0({source:u,sourcePosition:n,target:f}),p=m.x!==0?"x":"y",h=m[p],b=[],g,w,y={x:0,y:0},E={x:0,y:0},[,,v,S]=nc({sourceX:e.x,sourceY:e.y,targetX:t.x,targetY:t.y});if(l[p]*c[p]===-1){p==="x"?(g=o.x??u.x+(f.x-u.x)*s,w=o.y??(u.y+f.y)/2):(g=o.x??(u.x+f.x)/2,w=o.y??u.y+(f.y-u.y)*s);let I=[{x:g,y:u.y},{x:g,y:f.y}],H=[{x:u.x,y:w},{x:f.x,y:w}];l[p]===h?b=p==="x"?I:H:b=p==="x"?H:I}else{let I=[{x:u.x,y:f.y}],H=[{x:f.x,y:u.y}];if(p==="x"?b=l.x===h?H:I:b=l.y===h?I:H,n===r){let _=Math.abs(e[p]-t[p]);if(_<=i){let P=Math.min(i-1,i-_);l[p]===h?y[p]=(u[p]>e[p]?-1:1)*P:E[p]=(f[p]>t[p]?-1:1)*P}}if(n!==r){let _=p==="x"?"y":"x",P=l[p]===c[_],L=u[_]>f[_],z=u[_]<f[_];(l[p]===1&&(!P&&L||P&&z)||l[p]!==1&&(!P&&z||P&&L))&&(b=p==="x"?I:H)}let J={x:u.x+y.x,y:u.y+y.y},K={x:f.x+E.x,y:f.y+E.y},X=Math.max(Math.abs(J.x-b[0].x),Math.abs(K.x-b[0].x)),G=Math.max(Math.abs(J.y-b[0].y),Math.abs(K.y-b[0].y));X>=G?(g=(J.x+K.x)/2,w=b[0].y):(g=b[0].x,w=(J.y+K.y)/2)}let N={x:u.x+y.x,y:u.y+y.y},M={x:f.x+E.x,y:f.y+E.y},O=[];for(let I of[e,N,...b,M,t]){let[H,J]=O.slice(-2);J&&n0(H,J,I)&&O.pop(),O.push(I)}return[O,g,w,v,S]}function o0(e,n,t,r){let o=Math.min(Bd(e,n)/2,Bd(n,t)/2,r),{x:i,y:s}=n;if(e.x===i&&i===t.x||e.y===s&&s===t.y)return`L${i} ${s}`;if(e.y===s){let u=e.x<t.x?-1:1,f=e.y<t.y?1:-1;return`L ${i+o*u},${s}Q ${i},${s} ${i},${s+o*f}`}let l=e.x<t.x?1:-1,c=e.y<t.y?-1:1;return`L ${i},${s+o*c}Q ${i},${s} ${i+o*l},${s}`}function Vo({sourceX:e,sourceY:n,sourcePosition:t=ce.Bottom,targetX:r,targetY:o,targetPosition:i=ce.Top,borderRadius:s=5,centerX:l,centerY:c,offset:u=20,stepPosition:f=.5}){let[m,p,h,b,g]=r0({source:{x:e,y:n},sourcePosition:t,target:{x:r,y:o},targetPosition:i,center:{x:l,y:c},offset:u,stepPosition:f}),w=`M${m[0].x} ${m[0].y}`;for(let y=1;y<m.length-1;y++)w+=o0(m[y-1],m[y],m[y+1],s);return w+=`L${m[m.length-1].x} ${m[m.length-1].y}`,[w,p,h,b,g]}function Fd(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function af(e){let{sourceNode:n,targetNode:t}=e;if(!Fd(n)||!Fd(t))return null;let r=n.internals.handleBounds||jd(n.handles),o=t.internals.handleBounds||jd(t.handles),i=Kd(r?.source??[],e.sourceHandle),s=Kd(e.connectionMode===Sn.Strict?o?.target??[]:(o?.target??[]).concat(o?.source??[]),e.targetHandle);if(!i||!s)return e.onError?.("008",mt.error008(i?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let l=i?.position||ce.Bottom,c=s?.position||ce.Top,u=Nn(n,i,l),f=Nn(t,s,c);return{sourceX:u.x,sourceY:u.y,targetX:f.x,targetY:f.y,sourcePosition:l,targetPosition:c}}function jd(e){if(!e)return null;let n=[],t=[];for(let r of e)r.width=r.width??1,r.height=r.height??1,r.type==="source"?n.push(r):r.type==="target"&&t.push(r);return{source:n,target:t}}function Nn(e,n,t=ce.Left,r=!1){let o=(n?.x??0)+e.internals.positionAbsolute.x,i=(n?.y??0)+e.internals.positionAbsolute.y,{width:s,height:l}=n??xt(e);if(r)return{x:o+s/2,y:i+l/2};switch(n?.position??t){case ce.Top:return{x:o+s/2,y:i};case ce.Right:return{x:o+s,y:i+l/2};case ce.Bottom:return{x:o+s/2,y:i+l};case ce.Left:return{x:o,y:i+l/2}}}function Kd(e,n){return e&&(n?e.find(t=>t.id===n):e[0])||null}function Ls(e,n){return e?typeof e=="string"?e:`${n?`${n}__`:""}${Object.keys(e).sort().map(r=>`${r}=${e[r]}`).join("&")}`:""}function lf(e,{id:n,defaultColor:t,defaultMarkerStart:r,defaultMarkerEnd:o}){let i=new Set;return e.reduce((s,l)=>([l.markerStart||r,l.markerEnd||o].forEach(c=>{if(c&&typeof c=="object"){let u=Ls(c,n);i.has(u)||(s.push({id:u,color:c.color||t,...c}),i.add(u))}}),s),[]).sort((s,l)=>s.id.localeCompare(l.id))}var cf=1e3,i0=10,rc={nodeOrigin:[0,0],nodeExtent:Er,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},s0={...rc,checkEquality:!0};function oc(e,n){let t={...e};for(let r in n)n[r]!==void 0&&(t[r]=n[r]);return t}function uf(e,n,t){let r=oc(rc,t);for(let o of e.values())if(o.parentId)sc(o,e,n,r);else{let i=Lo(o,r.nodeOrigin),s=Yn(o.extent)?o.extent:r.nodeExtent,l=qn(i,s,xt(o));o.internals.positionAbsolute=l}}function a0(e,n){if(!e.handles)return e.measured?n?.internals.handleBounds:void 0;let t=[],r=[];for(let o of e.handles){let i={id:o.id,width:o.width??1,height:o.height??1,nodeId:e.id,x:o.x,y:o.y,position:o.position,type:o.type};o.type==="source"?t.push(i):o.type==="target"&&r.push(i)}return{source:t,target:r}}function ic(e){return e==="manual"}function $s(e,n,t,r={}){let o=oc(s0,r),i={i:0},s=new Map(n),l=o?.elevateNodesOnSelect&&!ic(o.zIndexMode)?cf:0,c=e.length>0,u=!1;n.clear(),t.clear();for(let f of e){let m=s.get(f.id);if(o.checkEquality&&f===m?.internals.userNode)n.set(f.id,m);else{let p=Lo(f,o.nodeOrigin),h=Yn(f.extent)?f.extent:o.nodeExtent,b=qn(p,h,xt(f));m={...o.defaults,...f,measured:{width:f.measured?.width,height:f.measured?.height},internals:{positionAbsolute:b,handleBounds:a0(f,m),z:df(f,l,o.zIndexMode),userNode:f}},n.set(f.id,m)}(m.measured===void 0||m.measured.width===void 0||m.measured.height===void 0)&&!m.hidden&&(c=!1),f.parentId&&sc(m,n,t,r,i),u||(u=f.selected??!1)}return{nodesInitialized:c,hasSelectedNodes:u}}function l0(e,n){if(!e.parentId)return;let t=n.get(e.parentId);t?t.set(e.id,e):n.set(e.parentId,new Map([[e.id,e]]))}function sc(e,n,t,r,o){let{elevateNodesOnSelect:i,nodeOrigin:s,nodeExtent:l,zIndexMode:c}=oc(rc,r),u=e.parentId,f=n.get(u);if(!f){console.warn(`Parent node ${u} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}l0(e,t),o&&!f.parentId&&f.internals.rootParentIndex===void 0&&c==="auto"&&(f.internals.rootParentIndex=++o.i,f.internals.z=f.internals.z+o.i*i0),o&&f.internals.rootParentIndex!==void 0&&(o.i=f.internals.rootParentIndex);let m=i&&!ic(c)?cf:0,{x:p,y:h,z:b}=c0(e,f,s,l,m,c),{positionAbsolute:g}=e.internals,w=p!==g.x||h!==g.y;(w||b!==e.internals.z)&&n.set(e.id,{...e,internals:{...e.internals,positionAbsolute:w?{x:p,y:h}:g,z:b}})}function df(e,n,t){let r=yt(e.zIndex)?e.zIndex:0;return ic(t)?r:r+(e.selected?n:0)}function c0(e,n,t,r,o,i){let{x:s,y:l}=n.internals.positionAbsolute,c=xt(e),u=Lo(e,t),f=Yn(e.extent)?qn(u,e.extent,c):u,m=qn({x:s+f.x,y:l+f.y},r,c);e.extent==="parent"&&(m=Qd(m,c,n));let p=df(e,o,i),h=n.internals.z??0;return{x:m.x,y:m.y,z:h>=p?h+1:p}}function Hs(e,n,t,r=[0,0]){let o=[],i=new Map;for(let s of e){let l=n.get(s.parentId);if(!l)continue;let c=i.get(s.parentId)?.expandedRect??Cr(l),u=Ul(c,s.rect);i.set(s.parentId,{expandedRect:u,parent:l})}return i.size>0&&i.forEach(({expandedRect:s,parent:l},c)=>{let u=l.internals.positionAbsolute,f=xt(l),m=l.origin??r,p=s.x<u.x?Math.round(Math.abs(u.x-s.x)):0,h=s.y<u.y?Math.round(Math.abs(u.y-s.y)):0,b=Math.max(f.width,Math.round(s.width)),g=Math.max(f.height,Math.round(s.height)),w=(b-f.width)*m[0],y=(g-f.height)*m[1];(p>0||h>0||w||y)&&(o.push({id:c,type:"position",position:{x:l.position.x-p+w,y:l.position.y-h+y}}),t.get(c)?.forEach(E=>{e.some(v=>v.id===E.id)||o.push({id:E.id,type:"position",position:{x:E.position.x+p,y:E.position.y+h}})})),(f.width<s.width||f.height<s.height||p||h)&&o.push({id:c,type:"dimensions",setAttributes:!0,dimensions:{width:b+(p?m[0]*p-w:0),height:g+(h?m[1]*h-y:0)}})}),o}function ff(e,n,t,r,o,i,s){let l=r?.querySelector(".xyflow__viewport"),c=!1;if(!l)return{changes:[],updatedInternals:c};let u=[],f=window.getComputedStyle(l),{m22:m}=new window.DOMMatrixReadOnly(f.transform),p=[];for(let h of e.values()){let b=n.get(h.id);if(!b)continue;if(b.hidden){n.set(b.id,{...b,internals:{...b.internals,handleBounds:void 0}}),c=!0;continue}let g=Os(h.nodeElement),w=b.measured.width!==g.width||b.measured.height!==g.height;if(!!(g.width&&g.height&&(w||!b.internals.handleBounds||h.force))){let E=h.nodeElement.getBoundingClientRect(),v=Yn(b.extent)?b.extent:i,{positionAbsolute:S}=b.internals;if(b.parentId&&b.extent==="parent"){let M=n.get(b.parentId);M&&(S=Qd(S,g,M))}else v&&(S=qn(S,v,g));let N={...b,measured:g,internals:{...b.internals,positionAbsolute:S,handleBounds:{source:Hd("source",h.nodeElement,E,m,b.id),target:Hd("target",h.nodeElement,E,m,b.id)}}};n.set(b.id,N),b.parentId&&sc(N,n,t,{nodeOrigin:o,zIndexMode:s}),c=!0,w&&(u.push({id:b.id,type:"dimensions",dimensions:g}),b.expandParent&&b.parentId&&p.push({id:b.id,parentId:b.parentId,rect:Cr(N,o)}))}}if(p.length>0){let h=Hs(p,n,t,o);u.push(...h)}return{changes:u,updatedInternals:c}}async function pf({delta:e,panZoom:n,transform:t,translateExtent:r,width:o,height:i}){if(!n||!e.x&&!e.y)return!1;let s=await n.setViewportConstrained({x:t[0]+e.x,y:t[1]+e.y,zoom:t[2]},[[0,0],[o,i]],r);return!!s&&(s.x!==t[0]||s.y!==t[1]||s.k!==t[2])}function qd(e,n,t,r,o,i){let s=o,l=r.get(s)||new Map;r.set(s,l.set(t,n)),s=`${o}-${e}`;let c=r.get(s)||new Map;if(r.set(s,c.set(t,n)),i){s=`${o}-${e}-${i}`;let u=r.get(s)||new Map;r.set(s,u.set(t,n))}}function ac(e,n,t){e.clear(),n.clear();for(let r of t){let{source:o,target:i,sourceHandle:s=null,targetHandle:l=null}=r,c={edgeId:r.id,source:o,target:i,sourceHandle:s,targetHandle:l},u=`${o}-${s}--${i}-${l}`,f=`${i}-${l}--${o}-${s}`;qd("source",c,f,e,o,s),qd("target",c,u,e,i,l),n.set(r.id,r)}}function mf(e,n){if(!e.parentId)return!1;let t=n.get(e.parentId);return t?t.selected?!0:mf(t,n):!1}function Ud(e,n,t){let r=e;do{if(r?.matches?.(n))return!0;if(r===t)return!1;r=r?.parentElement}while(r);return!1}function u0(e,n,t,r,o){let i=new Map;for(let[s,l]of e)if((o?l.id===r:l.selected||l.id===r)&&(o||!l.parentId||!mf(l,e))&&(l.draggable||n&&typeof l.draggable>"u")){let u=e.get(s);u&&i.set(s,{id:s,position:u.position||{x:0,y:0},distance:{x:t.x-u.internals.positionAbsolute.x,y:t.y-u.internals.positionAbsolute.y},extent:u.extent,parentId:u.parentId,origin:u.origin,expandParent:u.expandParent,internals:{positionAbsolute:u.internals.positionAbsolute||{x:0,y:0}},measured:{width:u.measured.width??0,height:u.measured.height??0}})}return i}function Rl({nodeId:e,dragItems:n,nodeLookup:t,dragging:r=!0}){let o=[];for(let[s,l]of n){let c=t.get(s)?.internals.userNode;c&&o.push({...c,position:l.position,dragging:r})}if(!e)return[o[0],o];let i=t.get(e)?.internals.userNode;return[i?{...i,position:n.get(e)?.position||i.position,dragging:r}:o[0],o]}function d0({dragItems:e,snapGrid:n,x:t,y:r}){let o=e.values().next().value;if(!o)return null;let i={x:t-o.distance.x,y:r-o.distance.y},s=Tr(i,n);return{x:s.x-i.x,y:s.y-i.y}}function hf({onNodeMouseDown:e,getStoreItems:n,onDragStart:t,onDrag:r,onDragStop:o}){let i={x:null,y:null},s=0,l=new Map,c=!1,u={x:0,y:0},f=null,m=!1,p=null,h=!1,b=!1,g=null;function w({noDragClassName:E,handleSelector:v,domNode:S,isSelectable:N,nodeId:M,nodeClickDistance:O=0}){p=tt(S);function I({x:X,y:G}){let{nodeLookup:_,nodeExtent:P,snapGrid:L,snapToGrid:z,nodeOrigin:q,onNodeDrag:U,onSelectionDrag:Q,onError:Z,updateNodePositions:oe}=n();i={x:X,y:G};let he=!1,ie=l.size>1,pe=ie&&P?Hl(_r(l)):null,we=ie&&z?d0({dragItems:l,snapGrid:L,x:X,y:G}):null;for(let[de,W]of l){if(!_.has(de))continue;let te={x:X-W.distance.x,y:G-W.distance.y};z&&(te=we?{x:Math.round(te.x+we.x),y:Math.round(te.y+we.y)}:Tr(te,L));let fe=null;if(ie&&P&&!W.extent&&pe){let{positionAbsolute:ae}=W.internals,be=ae.x-pe.x+P[0][0],ke=ae.x+W.measured.width-pe.x2+P[1][0],Ne=ae.y-pe.y+P[0][1],Re=ae.y+W.measured.height-pe.y2+P[1][1];fe=[[be,Ne],[ke,Re]]}let{position:ge,positionAbsolute:se}=ql({nodeId:de,nextPosition:te,nodeLookup:_,nodeExtent:fe||P,nodeOrigin:q,onError:Z});he=he||W.position.x!==ge.x||W.position.y!==ge.y,W.position=ge,W.internals.positionAbsolute=se}if(b=b||he,!!he&&(oe(l,!0),g&&(r||U||!M&&Q))){let[de,W]=Rl({nodeId:M,dragItems:l,nodeLookup:_});r?.(g,l,de,W),U?.(g,de,W),M||Q?.(g,W)}}async function H(){if(!f)return;let{transform:X,panBy:G,autoPanSpeed:_,autoPanOnNodeDrag:P}=n();if(!P){c=!1,cancelAnimationFrame(s);return}let[L,z]=Ms(u,f,_);(L!==0||z!==0)&&(i.x=(i.x??0)-L/X[2],i.y=(i.y??0)-z/X[2],await G({x:L,y:z})&&I(i)),s=requestAnimationFrame(H)}function J(X){let{nodeLookup:G,multiSelectionActive:_,nodesDraggable:P,transform:L,snapGrid:z,snapToGrid:q,selectNodesOnDrag:U,onNodeDragStart:Q,onSelectionDragStart:Z,unselectNodesAndEdges:oe}=n();m=!0;let he=!!M&&!_&&!G.get(M)?.selected;(!U||!N)&&!_&&M&&(G.get(M)?.selected||oe()),N&&U&&M&&e?.(M);let ie=Ro(X.sourceEvent,{transform:L,snapGrid:z,snapToGrid:q,containerBounds:f});if(i=ie,l=u0(G,P,ie,M,he),l.size>0&&(t||Q||!M&&Z)){let[pe,we]=Rl({nodeId:M,dragItems:l,nodeLookup:G});t?.(X.sourceEvent,l,pe,we),Q?.(X.sourceEvent,pe,we),M||Z?.(X.sourceEvent,we)}}let K=al().clickDistance(O).on("start",X=>{let{domNode:G,nodeDragThreshold:_,transform:P,snapGrid:L,snapToGrid:z}=n();f=G?.getBoundingClientRect()||null,h=!1,b=!1,g=X.sourceEvent,_===0&&J(X),i=Ro(X.sourceEvent,{transform:P,snapGrid:L,snapToGrid:z,containerBounds:f}),u=vt(X.sourceEvent,f)}).on("drag",X=>{let{autoPanOnNodeDrag:G,transform:_,snapGrid:P,snapToGrid:L,nodeDragThreshold:z,nodeLookup:q}=n(),U=Ro(X.sourceEvent,{transform:_,snapGrid:P,snapToGrid:L,containerBounds:f});if(g=X.sourceEvent,(X.sourceEvent.type==="touchmove"&&X.sourceEvent.touches.length>1||M&&!q.has(M))&&(h=!0),!h){if(!c&&G&&m&&(c=!0,H()),!m){let Q=vt(X.sourceEvent,f),Z=Q.x-u.x,oe=Q.y-u.y;Math.sqrt(Z*Z+oe*oe)>z&&J(X)}(i.x!==U.xSnapped||i.y!==U.ySnapped)&&l&&m&&(u=vt(X.sourceEvent,f),I(U))}}).on("end",X=>{if(!m||h){h&&l.size>0&&n().updateNodePositions(l,!1);return}if(c=!1,m=!1,cancelAnimationFrame(s),l.size>0){let{nodeLookup:G,updateNodePositions:_,onNodeDragStop:P,onSelectionDragStop:L}=n();if(b&&(_(l,!1),b=!1),o||P||!M&&L){let[z,q]=Rl({nodeId:M,dragItems:l,nodeLookup:G,dragging:!1});o?.(X.sourceEvent,l,z,q),P?.(X.sourceEvent,z,q),M||L?.(X.sourceEvent,q)}}}).filter(X=>{let G=X.target;return!X.button&&(!E||!Ud(G,`.${E}`,S))&&(!v||Ud(G,v,S))});p.call(K)}function y(){p?.on(".drag",null)}return{update:w,destroy:y}}function f0(e,n,t){let r=[],o={x:e.x-t,y:e.y-t,width:t*2,height:t*2};for(let i of n.values())$o(o,Cr(i))>0&&r.push(i);return r}var p0=250;function m0(e,n,t,r){let o=[],i=1/0,s=f0(e,t,n+p0);for(let l of s){let c=[...l.internals.handleBounds?.source??[],...l.internals.handleBounds?.target??[]];for(let u of c){if(r.nodeId===u.nodeId&&r.type===u.type&&r.id===u.id)continue;let{x:f,y:m}=Nn(l,u,u.position,!0),p=Math.sqrt(Math.pow(f-e.x,2)+Math.pow(m-e.y,2));p>n||(p<i?(o=[{...u,x:f,y:m}],i=p):p===i&&o.push({...u,x:f,y:m}))}}if(!o.length)return null;if(o.length>1){let l=r.type==="source"?"target":"source";return o.find(c=>c.type===l)??o[0]}return o[0]}function gf(e,n,t,r,o,i=!1){let s=r.get(e);if(!s)return null;let l=o==="strict"?s.internals.handleBounds?.[n]:[...s.internals.handleBounds?.source??[],...s.internals.handleBounds?.target??[]],c=(t?l?.find(u=>u.id===t):l?.[0])??null;return c&&i?{...c,...Nn(s,c,c.position,!0)}:c}function wf(e,n){return e||(n?.classList.contains("target")?"target":n?.classList.contains("source")?"source":null)}function h0(e,n){let t=null;return n?t=!0:e&&!n&&(t=!1),t}var bf=()=>!0;function g0(e,{connectionMode:n,connectionRadius:t,handleId:r,nodeId:o,edgeUpdaterType:i,isTarget:s,domNode:l,nodeLookup:c,lib:u,autoPanOnConnect:f,flowId:m,panBy:p,cancelConnection:h,onConnectStart:b,onConnect:g,onConnectEnd:w,isValidConnection:y=bf,onReconnectEnd:E,updateConnection:v,getTransform:S,getFromHandle:N,autoPanSpeed:M,dragThreshold:O=1,handleDomNode:I}){let H=Ql(e.target),J=0,K,{x:X,y:G}=vt(e),_=wf(i,I),P=l?.getBoundingClientRect(),L=!1;if(!P||!_)return;let z=gf(o,_,r,c,n);if(!z)return;let q=vt(e,P),U=!1,Q=null,Z=!1,oe=null;function he(){if(!f||!P)return;let[ge,se]=Ms(q,P,M);p({x:ge,y:se}),J=requestAnimationFrame(he)}let ie={...z,nodeId:o,type:_,position:z.position},pe=c.get(o),de={inProgress:!0,isValid:null,from:Nn(pe,ie,ce.Left,!0),fromHandle:ie,fromPosition:ie.position,fromNode:pe,to:q,toHandle:null,toPosition:Ld[ie.position],toNode:null,pointer:q};function W(){L=!0,v(de),b?.(e,{nodeId:o,handleId:r,handleType:_})}O===0&&W();function te(ge){if(!L){let{x:Re,y:ct}=vt(ge),ut=Re-X,ht=ct-G;if(!(ut*ut+ht*ht>O*O))return;W()}if(!N()||!ie){fe(ge);return}let se=S();q=vt(ge,P),K=m0(Mr(q,se,!1,[1,1]),t,c,ie),U||(he(),U=!0);let ae=yf(ge,{handle:K,connectionMode:n,fromNodeId:o,fromHandleId:r,fromType:s?"target":"source",isValidConnection:y,doc:H,lib:u,flowId:m,nodeLookup:c});oe=ae.handleDomNode,Q=ae.connection,Z=h0(!!K,ae.isValid);let be=c.get(o),ke=be?Nn(be,ie,ce.Left,!0):de.from,Ne={...de,from:ke,isValid:Z,to:ae.toHandle&&Z?Un({x:ae.toHandle.x,y:ae.toHandle.y},se):q,toHandle:ae.toHandle,toPosition:Z&&ae.toHandle?ae.toHandle.position:Ld[ie.position],toNode:ae.toHandle?c.get(ae.toHandle.nodeId):null,pointer:q};v(Ne),de=Ne}function fe(ge){if(!("touches"in ge&&ge.touches.length>0)){if(L){(K||oe)&&Q&&Z&&g?.(Q);let{inProgress:se,...ae}=de,be={...ae,toPosition:de.toHandle?de.toPosition:null};w?.(ge,be),i&&E?.(ge,be)}h(),cancelAnimationFrame(J),U=!1,Z=!1,Q=null,oe=null,H.removeEventListener("mousemove",te),H.removeEventListener("mouseup",fe),H.removeEventListener("touchmove",te),H.removeEventListener("touchend",fe)}}H.addEventListener("mousemove",te),H.addEventListener("mouseup",fe),H.addEventListener("touchmove",te),H.addEventListener("touchend",fe)}function yf(e,{handle:n,connectionMode:t,fromNodeId:r,fromHandleId:o,fromType:i,doc:s,lib:l,flowId:c,isValidConnection:u=bf,nodeLookup:f}){let m=i==="target",p=n?s.querySelector(`.${l}-flow__handle[data-id="${c}-${n?.nodeId}-${n?.id}-${n?.type}"]`):null,{x:h,y:b}=vt(e),g=s.elementFromPoint(h,b),w=g?.classList.contains(`${l}-flow__handle`)?g:p,y={handleDomNode:w,isValid:!1,connection:null,toHandle:null};if(w){let E=wf(void 0,w),v=w.getAttribute("data-nodeid"),S=w.getAttribute("data-handleid"),N=w.classList.contains("connectable"),M=w.classList.contains("connectableend");if(!v||!E)return y;let O={source:m?v:r,sourceHandle:m?S:o,target:m?r:v,targetHandle:m?o:S};y.connection=O;let H=N&&M&&(t===Sn.Strict?m&&E==="source"||!m&&E==="target":v!==r||S!==o);y.isValid=H&&u(O),y.toHandle=gf(v,E,S,f,t,!0)}return y}var Vs={onPointerDown:g0,isValid:yf};function vf({domNode:e,panZoom:n,getTransform:t,getViewScale:r}){let o=tt(e);function i({translateExtent:l,width:c,height:u,zoomStep:f=1,pannable:m=!0,zoomable:p=!0,inversePan:h=!1}){let b=v=>{if(v.sourceEvent.type!=="wheel"||!n)return;let S=t(),N=v.sourceEvent.ctrlKey&&Ir()?10:1,M=-v.sourceEvent.deltaY*(v.sourceEvent.deltaMode===1?.05:v.sourceEvent.deltaMode?1:.002)*f,O=S[2]*Math.pow(2,M*N);n.scaleTo(O)},g=[0,0],w=v=>{(v.sourceEvent.type==="mousedown"||v.sourceEvent.type==="touchstart")&&(g=[v.sourceEvent.clientX??v.sourceEvent.touches[0].clientX,v.sourceEvent.clientY??v.sourceEvent.touches[0].clientY])},y=v=>{let S=t();if(v.sourceEvent.type!=="mousemove"&&v.sourceEvent.type!=="touchmove"||!n)return;let N=[v.sourceEvent.clientX??v.sourceEvent.touches[0].clientX,v.sourceEvent.clientY??v.sourceEvent.touches[0].clientY],M=[N[0]-g[0],N[1]-g[1]];g=N;let O=r()*Math.max(S[2],Math.log(S[2]))*(h?-1:1),I={x:S[0]-M[0]*O,y:S[1]-M[1]*O},H=[[0,0],[c,u]];n.setViewportConstrained({x:I.x,y:I.y,zoom:S[2]},H,l)},E=Pl().on("start",w).on("zoom",m?y:null).on("zoom.wheel",p?b:null);o.call(E,{})}function s(){o.on("zoom",null)}return{update:i,destroy:s,pointer:at}}var zs=e=>({x:e.x,y:e.y,zoom:e.k}),Ll=({x:e,y:n,zoom:t})=>Po.translate(e,n).scale(t),kn=(e,n)=>e.target.closest(`.${n}`),xf=(e,n)=>n===2&&Array.isArray(e)&&e.includes(2),w0=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,$l=(e,n=0,t=w0,r=()=>{})=>{let o=typeof n=="number"&&n>0;return o||r(),o?e.transition().duration(n).ease(t).on("end",r):e},kf=e=>{let n=e.ctrlKey&&Ir()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*n};function b0({zoomPanValues:e,noWheelClassName:n,d3Selection:t,d3Zoom:r,panOnScrollMode:o,panOnScrollSpeed:i,zoomOnPinch:s,onPanZoomStart:l,onPanZoom:c,onPanZoomEnd:u}){return f=>{if(kn(f,n))return f.ctrlKey&&f.preventDefault(),!1;f.preventDefault(),f.stopImmediatePropagation();let m=t.property("__zoom").k||1;if(f.ctrlKey&&s){let w=at(f),y=kf(f),E=m*Math.pow(2,y);r.scaleTo(t,E,w,f);return}let p=f.deltaMode===1?20:1,h=o===un.Vertical?0:f.deltaX*p,b=o===un.Horizontal?0:f.deltaY*p;!Ir()&&f.shiftKey&&o!==un.Vertical&&(h=f.deltaY*p,b=0),r.translateBy(t,-(h/m)*i,-(b/m)*i,{internal:!0});let g=zs(t.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?c?.(f,g):(e.isPanScrolling=!0,l?.(f,g)),e.panScrollTimeout=setTimeout(()=>{u?.(f,g),e.isPanScrolling=!1},150)}}function y0({noWheelClassName:e,preventScrolling:n,d3ZoomHandler:t}){return function(r,o){let i=r.type==="wheel",s=!n&&i&&!r.ctrlKey,l=kn(r,e);if(r.ctrlKey&&i&&l&&r.preventDefault(),s||l)return null;r.preventDefault(),t.call(this,r,o)}}function v0({zoomPanValues:e,onDraggingChange:n,onPanZoomStart:t}){return r=>{if(r.sourceEvent?.internal)return;let o=zs(r.transform);e.mouseButton=r.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=o,r.sourceEvent?.type==="mousedown"&&n(!0),t&&t?.(r.sourceEvent,o)}}function x0({zoomPanValues:e,panOnDrag:n,onPaneContextMenu:t,onTransformChange:r,onPanZoom:o}){return i=>{e.usedRightMouseButton=!!(t&&xf(n,e.mouseButton??0)),i.sourceEvent?.sync||r([i.transform.x,i.transform.y,i.transform.k]),o&&!i.sourceEvent?.internal&&o?.(i.sourceEvent,zs(i.transform))}}function k0({zoomPanValues:e,panOnDrag:n,panOnScroll:t,onDraggingChange:r,onPanZoomEnd:o,onPaneContextMenu:i}){return s=>{if(!s.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,i&&xf(n,e.mouseButton??0)&&!e.usedRightMouseButton&&s.sourceEvent&&i(s.sourceEvent),e.usedRightMouseButton=!1,r(!1),o)){let l=zs(s.transform);e.prevViewport=l,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{o?.(s.sourceEvent,l)},t?150:0)}}}function S0({panActivationKeyPressed:e,zoomActivationKeyPressed:n,zoomOnScroll:t,zoomOnPinch:r,panOnDrag:o,panOnScroll:i,zoomOnDoubleClick:s,userSelectionActive:l,noWheelClassName:c,noPanClassName:u,lib:f,connectionInProgress:m}){return p=>{let h=n||t,b=r&&p.ctrlKey,g=p.type==="wheel";if(p.button===1&&p.type==="mousedown"&&(kn(p,`${f}-flow__node`)||kn(p,`${f}-flow__edge`)||kn(p,`${f}-flow__selection`)||kn(p,`${f}-flow__nodesselection`)))return!0;if(!o&&!h&&!i&&!s&&!r||l||m&&!g||kn(p,c)&&g||kn(p,u)&&(!g||i&&g&&!n)||!r&&p.ctrlKey&&g)return!1;if(!r&&p.type==="touchstart"&&p.touches?.length>1)return p.preventDefault(),!1;if(!h&&!i&&!b&&g||!o&&(p.type==="mousedown"||p.type==="touchstart")||Array.isArray(o)&&!o.includes(p.button)&&p.type==="mousedown")return!1;let w=Array.isArray(o)&&o.includes(p.button)||!p.button||p.button<=1;return(!p.ctrlKey||g||e)&&w}}function Sf({domNode:e,minZoom:n,maxZoom:t,translateExtent:r,viewport:o,onPanZoom:i,onPanZoomStart:s,onPanZoomEnd:l,onDraggingChange:c}){let u={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},f=e.getBoundingClientRect(),m=[[0,0],[f.width,f.height]],p=typeof ResizeObserver<"u"?new ResizeObserver(G=>{let _=G[0];_?.contentRect&&(m=[[0,0],[_.contentRect.width,_.contentRect.height]])}):null;p?.observe(e);let h=Pl().extent(()=>m).scaleExtent([n,t]).translateExtent(r),b=tt(e).call(h);S({x:o.x,y:o.y,zoom:Nr(o.zoom,n,t)},[[0,0],[f.width,f.height]],r);let g=b.on("wheel.zoom"),w=b.on("dblclick.zoom");h.wheelDelta(kf);async function y(G,_){return b?new Promise(P=>{h?.interpolate(_?.interpolate==="linear"?br:yr).transform($l(b,_?.duration,_?.ease,()=>P(!0)),G)}):!1}function E({noWheelClassName:G,noPanClassName:_,onPaneContextMenu:P,userSelectionActive:L,panOnScroll:z,panOnDrag:q,panOnScrollMode:U,panOnScrollSpeed:Q,preventScrolling:Z,zoomOnPinch:oe,zoomOnScroll:he,zoomOnDoubleClick:ie,panActivationKeyPressed:pe=!1,zoomActivationKeyPressed:we,lib:de,onTransformChange:W,connectionInProgress:te,paneClickDistance:fe,selectionOnDrag:ge}){L&&!u.isZoomingOrPanning&&h.on("zoom",null);let se=z&&!we&&!L;h.clickDistance(ge?1/0:!yt(fe)||fe<0?0:fe);let ae=se?b0({zoomPanValues:u,noWheelClassName:G,d3Selection:b,d3Zoom:h,panOnScrollMode:U,panOnScrollSpeed:Q,zoomOnPinch:oe,onPanZoomStart:s,onPanZoom:i,onPanZoomEnd:l}):y0({noWheelClassName:G,preventScrolling:Z,d3ZoomHandler:g});b.on("wheel.zoom",ae,{passive:!1});let be=v0({zoomPanValues:u,onDraggingChange:c,onPanZoomStart:s});h.on("start",be);let ke=x0({zoomPanValues:u,panOnDrag:q,onPaneContextMenu:!!P,onPanZoom:i,onTransformChange:W});h.on("zoom",ke);let Ne=k0({zoomPanValues:u,panOnDrag:q,panOnScroll:z,onPaneContextMenu:P,onPanZoomEnd:l,onDraggingChange:c});h.on("end",Ne);let Re=S0({panActivationKeyPressed:pe,zoomActivationKeyPressed:we,panOnDrag:q,zoomOnScroll:he,panOnScroll:z,zoomOnDoubleClick:ie,zoomOnPinch:oe,userSelectionActive:L,noPanClassName:_,noWheelClassName:G,lib:de,connectionInProgress:te});h.filter(Re),ie?b.on("dblclick.zoom",w):b.on("dblclick.zoom",null)}function v(){h.on("zoom",null),p?.disconnect()}async function S(G,_,P){let L=Ll(G),z=h?.constrain()(L,_,P);return z&&await y(z),z}async function N(G,_){let P=Ll(G);return await y(P,_),P}function M(G){if(b){let _=Ll(G),P=b.property("__zoom");(P.k!==G.zoom||P.x!==G.x||P.y!==G.y)&&h?.transform(b,_,null,{sync:!0})}}function O(){let G=b?Dl(b.node()):{x:0,y:0,k:1};return{x:G.x,y:G.y,zoom:G.k}}async function I(G,_){return b?new Promise(P=>{h?.interpolate(_?.interpolate==="linear"?br:yr).scaleTo($l(b,_?.duration,_?.ease,()=>P(!0)),G)}):!1}async function H(G,_){return b?new Promise(P=>{h?.interpolate(_?.interpolate==="linear"?br:yr).scaleBy($l(b,_?.duration,_?.ease,()=>P(!0)),G)}):!1}function J(G){h?.scaleExtent(G)}function K(G){h?.translateExtent(G)}function X(G){let _=!yt(G)||G<0?0:G;h?.clickDistance(_)}return{update:E,destroy:v,setViewport:N,setViewportConstrained:S,getViewport:O,scaleTo:I,scaleBy:H,setScaleExtent:J,setTranslateExtent:K,syncViewport:M,setClickDistance:X}}var En;(function(e){e.Line="line",e.Handle="handle"})(En||(En={}));function N0({width:e,prevWidth:n,height:t,prevHeight:r,affectsX:o,affectsY:i}){let s=e-n,l=t-r,c=[s>0?1:s<0?-1:0,l>0?1:l<0?-1:0];return s&&o&&(c[0]=c[0]*-1),l&&i&&(c[1]=c[1]*-1),c}function Yd(e){let n=e.includes("right")||e.includes("left"),t=e.includes("bottom")||e.includes("top"),r=e.includes("left"),o=e.includes("top");return{isHorizontal:n,isVertical:t,affectsX:r,affectsY:o}}function vn(e,n){return Math.max(0,n-e)}function xn(e,n){return Math.max(0,e-n)}function _s(e,n,t){return Math.max(0,n-e,e-t)}function Gd(e,n){return e?!n:n}function E0(e,n,t,r,o,i,s,l){let{affectsX:c,affectsY:u}=n,{isHorizontal:f,isVertical:m}=n,p=f&&m,{xSnapped:h,ySnapped:b}=t,{minWidth:g,maxWidth:w,minHeight:y,maxHeight:E}=r,{x:v,y:S,width:N,height:M,aspectRatio:O}=e,I=Math.floor(f?h-e.pointerX:0),H=Math.floor(m?b-e.pointerY:0),J=N+(c?-I:I),K=M+(u?-H:H),X=-i[0]*N,G=-i[1]*M,_=_s(J,g,w),P=_s(K,y,E);if(s){let q=0,U=0;c&&I<0?q=vn(v+I+X,s[0][0]):!c&&I>0&&(q=xn(v+J+X,s[1][0])),u&&H<0?U=vn(S+H+G,s[0][1]):!u&&H>0&&(U=xn(S+K+G,s[1][1])),_=Math.max(_,q),P=Math.max(P,U)}if(l){let q=0,U=0;c&&I>0?q=xn(v+I,l[0][0]):!c&&I<0&&(q=vn(v+J,l[1][0])),u&&H>0?U=xn(S+H,l[0][1]):!u&&H<0&&(U=vn(S+K,l[1][1])),_=Math.max(_,q),P=Math.max(P,U)}if(o){if(f){let q=_s(J/O,y,E)*O;if(_=Math.max(_,q),s){let U=0;!c&&!u||c&&!u&&p?U=xn(S+G+J/O,s[1][1])*O:U=vn(S+G+(c?I:-I)/O,s[0][1])*O,_=Math.max(_,U)}if(l){let U=0;!c&&!u||c&&!u&&p?U=vn(S+J/O,l[1][1])*O:U=xn(S+(c?I:-I)/O,l[0][1])*O,_=Math.max(_,U)}}if(m){let q=_s(K*O,g,w)/O;if(P=Math.max(P,q),s){let U=0;!c&&!u||u&&!c&&p?U=xn(v+K*O+X,s[1][0])/O:U=vn(v+(u?H:-H)*O+X,s[0][0])/O,P=Math.max(P,U)}if(l){let U=0;!c&&!u||u&&!c&&p?U=vn(v+K*O,l[1][0])/O:U=xn(v+(u?H:-H)*O,l[0][0])/O,P=Math.max(P,U)}}}H=H+(H<0?P:-P),I=I+(I<0?_:-_),o&&(p?J>K*O?H=(Gd(c,u)?-I:I)/O:I=(Gd(c,u)?-H:H)*O:f?(H=I/O,u=c):(I=H*O,c=u));let L=c?v+I:v,z=u?S+H:S;return{width:N+(c?-I:I),height:M+(u?-H:H),x:i[0]*I*(c?-1:1)+L,y:i[1]*H*(u?-1:1)+z}}var Nf={width:0,height:0,x:0,y:0},_0={...Nf,pointerX:0,pointerY:0,aspectRatio:1};function C0(e,n,t){let r=n.position.x+e.position.x,o=n.position.y+e.position.y,i=e.measured.width??0,s=e.measured.height??0,l=t[0]*i,c=t[1]*s;return[[r-l,o-c],[r+i-l,o+s-c]]}function Ef({domNode:e,nodeId:n,getStoreItems:t,onChange:r,onEnd:o}){let i=tt(e),s={controlDirection:Yd("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function l({controlPosition:u,boundaries:f,keepAspectRatio:m,resizeDirection:p,onResizeStart:h,onResize:b,onResizeEnd:g,shouldResize:w}){let y={...Nf},E={..._0};s={boundaries:f,resizeDirection:p,keepAspectRatio:m,controlDirection:Yd(u)};let v,S=null,N=[],M,O,I,H=al().on("start",J=>{let{nodeLookup:K,transform:X,snapGrid:G,snapToGrid:_,nodeOrigin:P,paneDomNode:L}=t();if(v=K.get(n),!v)return;S=L?.getBoundingClientRect()??null;let{xSnapped:z,ySnapped:q}=Ro(J.sourceEvent,{transform:X,snapGrid:G,snapToGrid:_,containerBounds:S});y={width:v.measured.width??0,height:v.measured.height??0,x:v.position.x??0,y:v.position.y??0},E={...y,pointerX:z,pointerY:q,aspectRatio:y.width/y.height},M=void 0,O=Yn(v.extent)?v.extent:void 0,v.parentId&&(v.extent==="parent"||v.expandParent)&&(M=K.get(v.parentId)),M&&v.extent==="parent"&&(O=[[0,0],[M.measured.width,M.measured.height]]),N=[],I=void 0;for(let[U,Q]of K)if(Q.parentId===n&&(N.push({id:U,position:{...Q.position},extent:Q.extent}),Q.extent==="parent"||Q.expandParent)){let Z=C0(Q,v,Q.origin??P);I?I=[[Math.min(Z[0][0],I[0][0]),Math.min(Z[0][1],I[0][1])],[Math.max(Z[1][0],I[1][0]),Math.max(Z[1][1],I[1][1])]]:I=Z}h?.(J,{...y})}).on("drag",J=>{let{transform:K,snapGrid:X,snapToGrid:G,nodeOrigin:_}=t(),P=Ro(J.sourceEvent,{transform:K,snapGrid:X,snapToGrid:G,containerBounds:S}),L=[];if(!v)return;let{x:z,y:q,width:U,height:Q}=y,Z={},oe=v.origin??_,{width:he,height:ie,x:pe,y:we}=E0(E,s.controlDirection,P,s.boundaries,s.keepAspectRatio,oe,O,I),de=he!==U,W=ie!==Q,te=pe!==z&&de,fe=we!==q&&W;if(!te&&!fe&&!de&&!W)return;let ge={prevValues:{...y},startX:E.x,startY:E.y,childNodes:N.map(ke=>({...ke,position:{...ke.position}}))};if((te||fe||oe[0]===1||oe[1]===1)&&(Z.x=te?pe:y.x,Z.y=fe?we:y.y,y.x=Z.x,y.y=Z.y,N.length>0)){let ke=pe-z,Ne=we-q;for(let Re of N)Re.position={x:Re.position.x-ke+oe[0]*(he-U),y:Re.position.y-Ne+oe[1]*(ie-Q)},L.push(Re)}if((de||W)&&(Z.width=de&&(!s.resizeDirection||s.resizeDirection==="horizontal")?he:y.width,Z.height=W&&(!s.resizeDirection||s.resizeDirection==="vertical")?ie:y.height,y.width=Z.width,y.height=Z.height),M&&v.expandParent){let ke=oe[0]*(Z.width??0);Z.x&&Z.x<ke&&(y.x=ke,E.x=E.x-(Z.x-ke));let Ne=oe[1]*(Z.height??0);Z.y&&Z.y<Ne&&(y.y=Ne,E.y=E.y-(Z.y-Ne))}let se=N0({width:y.width,prevWidth:U,height:y.height,prevHeight:Q,affectsX:s.controlDirection.affectsX,affectsY:s.controlDirection.affectsY}),ae={...y,direction:se};if(w?.(J,ae)===!1){y=ge.prevValues,E.x=ge.startX,E.y=ge.startY,N.forEach((ke,Ne)=>{ke.position=ge.childNodes[Ne].position});return}b?.(J,ae),r(Z,L)}).on("end",J=>{g?.(J,{...y}),o?.({...y})});i.call(H)}function c(){i.on(".drag",null)}return{update:l,destroy:c}}var Hf=va(require("react"),1),Vf=va(Df(),1);var Rf={},Pf=e=>{let n,t=new Set,r=(f,m)=>{let p=typeof f=="function"?f(n):f;if(!Object.is(p,n)){let h=n;n=m??(typeof p!="object"||p===null)?p:Object.assign({},n,p),t.forEach(b=>b(n,h))}},o=()=>n,c={setState:r,getState:o,getInitialState:()=>u,subscribe:f=>(t.add(f),()=>t.delete(f)),destroy:()=>{(Rf.env?Rf.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),t.clear()}},u=n=e(r,o,c);return c},Lf=e=>e?Pf(e):Pf;var{useDebugValue:q0}=Hf.default,{useSyncExternalStoreWithSelector:U0}=Vf.default,Y0=e=>e;function cc(e,n=Y0,t){let r=U0(e.subscribe,e.getState,e.getServerState||e.getInitialState,n,t);return q0(r),r}var $f=(e,n)=>{let t=Lf(e),r=(o,i=n)=>cc(t,o,i);return Object.assign(r,t),r},zf=(e,n)=>e?$f(e,n):$f;function He(e,n){if(Object.is(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;if(e instanceof Map&&n instanceof Map){if(e.size!==n.size)return!1;for(let[r,o]of e)if(!Object.is(o,n.get(r)))return!1;return!0}if(e instanceof Set&&n instanceof Set){if(e.size!==n.size)return!1;for(let r of e)if(!n.has(r))return!1;return!0}let t=Object.keys(e);if(t.length!==Object.keys(n).length)return!1;for(let r of t)if(!Object.prototype.hasOwnProperty.call(n,r)||!Object.is(e[r],n[r]))return!1;return!0}var G0=require("react-dom"),qs=(0,B.createContext)(null),W0=qs.Provider,pp=mt.error001("react");function Ie(e,n){let t=(0,B.useContext)(qs);if(t===null)throw new Error(pp);return cc(t,e,n)}function Pe(){let e=(0,B.useContext)(qs);if(e===null)throw new Error(pp);return(0,B.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var Bf={display:"none"},X0={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},mp="react-flow__node-desc",hp="react-flow__edge-desc",J0="react-flow__aria-live",Z0=e=>e.ariaLiveMessage,Q0=e=>e.ariaLabelConfig;function ev({rfId:e}){let n=Ie(Z0);return(0,j.jsx)("div",{id:`${J0}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:X0,children:n})}function tv({rfId:e,disableKeyboardA11y:n}){let t=Ie(Q0);return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("div",{id:`${mp}-${e}`,style:Bf,children:n?t["node.a11yDescription.default"]:t["node.a11yDescription.keyboardDisabled"]}),(0,j.jsx)("div",{id:`${hp}-${e}`,style:Bf,children:t["edge.a11yDescription.default"]}),!n&&(0,j.jsx)(ev,{rfId:e})]})}var Us=(0,B.forwardRef)(({position:e="top-left",children:n,className:t,style:r,...o},i)=>{let s=`${e}`.split("-");return(0,j.jsx)("div",{className:Fe(["react-flow__panel",t,...s]),style:r,ref:i,...o,children:n})});Us.displayName="Panel";var Ff="https://reactflow.dev?utm_source=attribution";function nv({proOptions:e,position:n="bottom-right"}){return(0,B.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,j.jsx)(Us,{position:n,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${Ff}`,children:(0,j.jsx)("a",{href:Ff,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var rv=e=>{let n=[],t=[];for(let[,r]of e.nodeLookup)r.selected&&n.push(r.internals.userNode);for(let[,r]of e.edgeLookup)r.selected&&t.push(r);return{selectedNodes:n,selectedEdges:t}},Fs=e=>e.id;function ov(e,n){return He(e.selectedNodes.map(Fs),n.selectedNodes.map(Fs))&&He(e.selectedEdges.map(Fs),n.selectedEdges.map(Fs))}function iv({onSelectionChange:e}){let n=Pe(),{selectedNodes:t,selectedEdges:r}=Ie(rv,ov);return(0,B.useEffect)(()=>{let o={nodes:t,edges:r};e?.(o),n.getState().onSelectionChangeHandlers.forEach(i=>i(o))},[t,r,e]),null}var sv=e=>!!e.onSelectionChangeHandlers;function av({onSelectionChange:e}){let n=Ie(sv);return e||n?(0,j.jsx)(iv,{onSelectionChange:e}):null}var gp=[0,0],lv={x:0,y:0,zoom:1},cv=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],jf=[...cv,"rfId"],uv=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),Kf={translateExtent:Er,nodeOrigin:gp,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function dv(e){let{setNodes:n,setEdges:t,setMinZoom:r,setMaxZoom:o,setTranslateExtent:i,setNodeExtent:s,reset:l,setDefaultNodesAndEdges:c}=Ie(uv,He),u=Pe();(0,B.useEffect)(()=>(c(e.defaultNodes,e.defaultEdges),()=>{f.current=Kf,l()}),[]);let f=(0,B.useRef)(Kf);return(0,B.useEffect)(()=>{for(let m of jf){let p=e[m],h=f.current[m];p!==h&&(typeof e[m]>"u"||(m==="nodes"?n(p):m==="edges"?t(p):m==="minZoom"?r(p):m==="maxZoom"?o(p):m==="translateExtent"?i(p):m==="nodeExtent"?s(p):m==="ariaLabelConfig"?u.setState({ariaLabelConfig:nf(p)}):m==="fitView"?u.setState({fitViewQueued:p}):m==="fitViewOptions"?u.setState({fitViewOptions:p}):u.setState({[m]:p})))}f.current=e},jf.map(m=>e[m])),null}function qf(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function fv(e){let[n,t]=(0,B.useState)(e==="system"?null:e);return(0,B.useEffect)(()=>{if(e!=="system"){t(e);return}let r=qf(),o=()=>t(r?.matches?"dark":"light");return o(),r?.addEventListener("change",o),()=>{r?.removeEventListener("change",o)}},[e]),n!==null?n:qf()?.matches?"dark":"light"}var Uf=typeof document<"u"?document:null;function zo(e=null,n={target:Uf,actInsideInputWithModifier:!0}){let[t,r]=(0,B.useState)(!1),o=(0,B.useRef)(!1),i=(0,B.useRef)(new Set([])),[s,l]=(0,B.useMemo)(()=>{if(e!==null){let u=(Array.isArray(e)?e:[e]).filter(m=>typeof m=="string").map(m=>m.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),f=u.reduce((m,p)=>m.concat(...p),[]);return[u,f]}return[[],[]]},[e]);return(0,B.useEffect)(()=>{let c=n?.target??Uf,u=n?.actInsideInputWithModifier??!0;if(e!==null){let f=h=>{if(o.current=h.ctrlKey||h.metaKey||h.shiftKey||h.altKey,(!o.current||o.current&&!u)&&ec(h))return!1;let g=Gf(h.code,l);if(i.current.add(h[g]),Yf(s,i.current,!1)){let w=h.composedPath?.()?.[0]||h.target,y=w?.nodeName==="BUTTON"||w?.nodeName==="A";n.preventDefault!==!1&&(o.current||!y)&&h.preventDefault(),r(!0)}},m=h=>{let b=Gf(h.code,l);Yf(s,i.current,!0)?(r(!1),i.current.clear()):i.current.delete(h[b]),h.key==="Meta"&&i.current.clear(),o.current=!1},p=()=>{i.current.clear(),r(!1)};return c?.addEventListener("keydown",f),c?.addEventListener("keyup",m),window.addEventListener("blur",p),window.addEventListener("contextmenu",p),()=>{c?.removeEventListener("keydown",f),c?.removeEventListener("keyup",m),window.removeEventListener("blur",p),window.removeEventListener("contextmenu",p)}}},[e,r]),t}function Yf(e,n,t){return e.filter(r=>t||r.length===n.size).some(r=>r.every(o=>n.has(o)))}function Gf(e,n){return n.includes(e)?"code":"key"}var pv=()=>{let e=Pe();return(0,B.useMemo)(()=>({zoomIn:async n=>{let{panZoom:t}=e.getState();return t?t.scaleBy(1.2,n):!1},zoomOut:async n=>{let{panZoom:t}=e.getState();return t?t.scaleBy(1/1.2,n):!1},zoomTo:async(n,t)=>{let{panZoom:r}=e.getState();return r?r.scaleTo(n,t):!1},getZoom:()=>e.getState().transform[2],setViewport:async(n,t)=>{let{transform:[r,o,i],panZoom:s}=e.getState();return s?(await s.setViewport({x:n.x??r,y:n.y??o,zoom:n.zoom??i},t),!0):!1},getViewport:()=>{let[n,t,r]=e.getState().transform;return{x:n,y:t,zoom:r}},setCenter:async(n,t,r)=>e.getState().setCenter(n,t,r),fitBounds:async(n,t)=>{let{width:r,height:o,minZoom:i,maxZoom:s,panZoom:l}=e.getState(),c=Ho(n,r,o,i,s,t?.padding??.1);return l?(await l.setViewport(c,{duration:t?.duration,ease:t?.ease,interpolate:t?.interpolate}),!0):!1},screenToFlowPosition:(n,t={})=>{let{transform:r,snapGrid:o,snapToGrid:i,domNode:s}=e.getState();if(!s)return n;let{x:l,y:c}=s.getBoundingClientRect(),u={x:n.x-l,y:n.y-c},f=t.snapGrid??o,m=t.snapToGrid??i;return Mr(u,r,m,f)},flowToScreenPosition:n=>{let{transform:t,domNode:r}=e.getState();if(!r)return n;let{x:o,y:i}=r.getBoundingClientRect(),s=Un(n,t);return{x:s.x+o,y:s.y+i}}}),[])};function wp(e,n){let t=[],r=new Map,o=[];for(let i of e)if(i.type==="add"){o.push(i);continue}else if(i.type==="remove"||i.type==="replace")r.set(i.id,[i]);else{let s=r.get(i.id);s?s.push(i):r.set(i.id,[i])}for(let i of n){let s=r.get(i.id);if(!s){t.push(i);continue}if(s[0].type==="remove")continue;if(s[0].type==="replace"){t.push({...s[0].item});continue}let l={...i};for(let c of s)mv(c,l);t.push(l)}return o.length&&o.forEach(i=>{i.index!==void 0?t.splice(i.index,0,{...i.item}):t.push({...i.item})}),t}function mv(e,n){switch(e.type){case"select":{n.selected=e.selected;break}case"position":{typeof e.position<"u"&&(n.position=e.position),typeof e.dragging<"u"&&(n.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(n.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(n.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(n.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(n.resizing=e.resizing);break}}}function bp(e,n){return wp(e,n)}function yp(e,n){return wp(e,n)}function Gn(e,n){return{id:e,type:"select",selected:n}}function Or(e,n=new Set){let t=[];for(let[r,o]of e){let i=n.has(r);!(o.selected===void 0&&!i)&&o.selected!==i&&t.push(Gn(o.id,i))}return t}function Wf({items:e=[],lookup:n}){let t=[],r=new Map(e.map(o=>[o.id,o]));for(let[o,i]of e.entries()){let s=n.get(i.id),l=s?.internals?.userNode??s;l!==void 0&&l!==i&&t.push({id:i.id,item:i,type:"replace"}),l===void 0&&t.push({item:i,type:"add",index:o})}for(let[o]of n)r.get(o)===void 0&&t.push({id:o,type:"remove"});return t}function Xf(e){return{id:e.id,type:"remove"}}var hv=Gl("React Flow","https://reactflow.dev/");function pc(e,n,t={}){return sf(e,n,{...t,onError:t.onError??hv})}var Jf=e=>Wd(e),gv=e=>Fl(e);function vp(e){return(0,B.forwardRef)(e)}var xp=typeof window<"u"?B.useLayoutEffect:B.useEffect;function Zf(e){let[n,t]=(0,B.useState)(BigInt(0)),[r]=(0,B.useState)(()=>wv(()=>t(o=>o+BigInt(1))));return xp(()=>{let o=r.get();o.length&&(e(o),r.reset())},[n]),r}function wv(e){let n=[];return{get:()=>n,reset:()=>{n=[]},push:t=>{n.push(t),e()}}}var kp=(0,B.createContext)(null);function bv({children:e}){let n=Pe(),t=(0,B.useCallback)(l=>{let{nodes:c=[],setNodes:u,hasDefaultNodes:f,onNodesChange:m,nodeLookup:p,fitViewQueued:h,onNodesChangeMiddlewareMap:b}=n.getState(),g=c;for(let y of l)g=typeof y=="function"?y(g):y;let w=Wf({items:g,lookup:p});for(let y of b.values())w=y(w);f&&u(g),w.length>0?m?.(w):h&&window.requestAnimationFrame(()=>{let{fitViewQueued:y,nodes:E,setNodes:v}=n.getState();y&&v(E)})},[]),r=Zf(t),o=(0,B.useCallback)(l=>{let{edges:c=[],setEdges:u,hasDefaultEdges:f,onEdgesChange:m,edgeLookup:p}=n.getState(),h=c;for(let b of l)h=typeof b=="function"?b(h):b;f?u(h):m&&m(Wf({items:h,lookup:p}))},[]),i=Zf(o),s=(0,B.useMemo)(()=>({nodeQueue:r,edgeQueue:i}),[]);return(0,j.jsx)(kp.Provider,{value:s,children:e})}function yv(){let e=(0,B.useContext)(kp);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var vv=e=>!!e.panZoom;function Bo(){let e=pv(),n=Pe(),t=yv(),r=Ie(vv),o=(0,B.useMemo)(()=>{let i=m=>n.getState().nodeLookup.get(m),s=m=>{t.nodeQueue.push(m)},l=m=>{t.edgeQueue.push(m)},c=m=>{let{nodeLookup:p,nodeOrigin:h}=n.getState(),b=Jf(m)?m:p.get(m.id),g=b.parentId?Xl(b.position,b.measured,b.parentId,p,h):b.position,w={...b,position:g,width:b.measured?.width??b.width,height:b.measured?.height??b.height};return Cr(w,b.parentId?void 0:h)},u=(m,p,h={replace:!1})=>{s(b=>b.map(g=>{if(g.id===m){let w=typeof p=="function"?p(g):p;return h.replace&&Jf(w)?w:{...g,...w}}return g}))},f=(m,p,h={replace:!1})=>{l(b=>b.map(g=>{if(g.id===m){let w=typeof p=="function"?p(g):p;return h.replace&&gv(w)?w:{...g,...w}}return g}))};return{getNodes:()=>n.getState().nodes.map(m=>({...m})),getNode:m=>i(m)?.internals.userNode,getInternalNode:i,getEdges:()=>{let{edges:m=[]}=n.getState();return m.map(p=>({...p}))},getEdge:m=>n.getState().edgeLookup.get(m),setNodes:s,setEdges:l,addNodes:m=>{let p=Array.isArray(m)?m:[m];t.nodeQueue.push(h=>[...h,...p])},addEdges:m=>{let p=Array.isArray(m)?m:[m];t.edgeQueue.push(h=>[...h,...p])},toObject:()=>{let{nodes:m=[],edges:p=[],transform:h}=n.getState(),[b,g,w]=h;return{nodes:m.map(y=>({...y})),edges:p.map(y=>({...y})),viewport:{x:b,y:g,zoom:w}}},deleteElements:async({nodes:m=[],edges:p=[]})=>{let{nodes:h,edges:b,onNodesDelete:g,onEdgesDelete:w,triggerNodeChanges:y,triggerEdgeChanges:E,onDelete:v,onBeforeDelete:S}=n.getState(),{nodes:N,edges:M}=await Zd({nodesToRemove:m,edgesToRemove:p,nodes:h,edges:b,onBeforeDelete:S}),O=M.length>0,I=N.length>0;if(O){let H=M.map(Xf);w?.(M),E(H)}if(I){let H=N.map(Xf);g?.(N),y(H)}return(I||O)&&v?.({nodes:N,edges:M}),{deletedNodes:N,deletedEdges:M}},getIntersectingNodes:(m,p=!0,h)=>{let b=Yl(m),g=b?m:c(m),w=h!==void 0;if(!g)return[];let{nodeOrigin:y}=n.getState();return(h||n.getState().nodes).filter(E=>{let v=n.getState().nodeLookup.get(E.id);if(v&&!b&&(E.id===m.id||!v.internals.positionAbsolute))return!1;let S=Cr(w?E:v,y),N=$o(S,g);return p&&N>0||N>=S.width*S.height||N>=g.width*g.height})},isNodeIntersecting:(m,p,h=!0)=>{let g=Yl(m)?m:c(m);if(!g)return!1;let w=$o(g,p);return h&&w>0||w>=p.width*p.height||w>=g.width*g.height},updateNode:u,updateNodeData:(m,p,h={replace:!1})=>{u(m,b=>{let g=typeof p=="function"?p(b):p;return h.replace?{...b,data:g}:{...b,data:{...b.data,...g}}},h)},updateEdge:f,updateEdgeData:(m,p,h={replace:!1})=>{f(m,b=>{let g=typeof p=="function"?p(b):p;return h.replace?{...b,data:g}:{...b,data:{...b.data,...g}}},h)},getNodesBounds:m=>{let{nodeLookup:p,nodeOrigin:h}=n.getState();return Kl(m,{nodeLookup:p,nodeOrigin:h})},getHandleConnections:({type:m,id:p,nodeId:h})=>Array.from(n.getState().connectionLookup.get(`${h}-${m}${p?`-${p}`:""}`)?.values()??[]),getNodeConnections:({type:m,handleId:p,nodeId:h})=>Array.from(n.getState().connectionLookup.get(`${h}${m?p?`-${m}-${p}`:`-${m}`:""}`)?.values()??[]),fitView:async m=>{let p=n.getState().fitViewResolver??tf();return n.setState({fitViewQueued:!0,fitViewOptions:m,fitViewResolver:p}),t.nodeQueue.push(h=>[...h]),p.promise}}},[]);return(0,B.useMemo)(()=>({...o,...e,viewportInitialized:r}),[r])}var Qf=e=>e.selected,xv=typeof window<"u"?window:void 0;function kv({deleteKeyCode:e,multiSelectionKeyCode:n}){let t=Pe(),{deleteElements:r}=Bo(),o=zo(e,{actInsideInputWithModifier:!1}),i=zo(n,{target:xv});(0,B.useEffect)(()=>{if(o){let{edges:s,nodes:l}=t.getState();r({nodes:l.filter(Qf),edges:s.filter(Qf)}),t.setState({nodesSelectionActive:!1})}},[o]),(0,B.useEffect)(()=>{t.setState({multiSelectionActive:i})},[i])}function Sv(e){let n=Pe();(0,B.useEffect)(()=>{let t=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let r=Os(e.current);(r.height===0||r.width===0)&&n.getState().onError?.("004",mt.error004()),n.setState({width:r.width||500,height:r.height||500})};if(e.current){t(),window.addEventListener("resize",t);let r=new ResizeObserver(()=>t());return r.observe(e.current),()=>{window.removeEventListener("resize",t),r.disconnect()}}},[])}var Ys={position:"absolute",width:"100%",height:"100%",top:0,left:0},Nv=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function Ev({onPaneContextMenu:e,zoomOnScroll:n=!0,zoomOnPinch:t=!0,panOnScroll:r=!1,panActivationKeyPressed:o,panOnScrollSpeed:i=.5,panOnScrollMode:s=un.Free,zoomOnDoubleClick:l=!0,panOnDrag:c=!0,defaultViewport:u,translateExtent:f,minZoom:m,maxZoom:p,zoomActivationKeyCode:h,preventScrolling:b=!0,children:g,noWheelClassName:w,noPanClassName:y,onViewportChange:E,isControlledViewport:v,paneClickDistance:S,selectionOnDrag:N}){let M=Pe(),O=(0,B.useRef)(null),{userSelectionActive:I,lib:H,connectionInProgress:J}=Ie(Nv,He),K=zo(h),X=(0,B.useRef)();Sv(O);let G=(0,B.useCallback)(_=>{E?.({x:_[0],y:_[1],zoom:_[2]}),v||M.setState({transform:_})},[E,v]);return(0,B.useEffect)(()=>{if(O.current){X.current=Sf({domNode:O.current,minZoom:m,maxZoom:p,translateExtent:f,viewport:u,onDraggingChange:z=>M.setState(q=>q.paneDragging===z?q:{paneDragging:z}),onPanZoomStart:(z,q)=>{let{onViewportChangeStart:U,onMoveStart:Q}=M.getState();Q?.(z,q),U?.(q)},onPanZoom:(z,q)=>{let{onViewportChange:U,onMove:Q}=M.getState();Q?.(z,q),U?.(q)},onPanZoomEnd:(z,q)=>{let{onViewportChangeEnd:U,onMoveEnd:Q}=M.getState();Q?.(z,q),U?.(q)}});let{x:_,y:P,zoom:L}=X.current.getViewport();return M.setState({panZoom:X.current,transform:[_,P,L],domNode:O.current.closest(".react-flow")}),()=>{X.current?.destroy()}}},[]),(0,B.useEffect)(()=>{X.current?.update({onPaneContextMenu:e,zoomOnScroll:n,zoomOnPinch:t,panOnScroll:r,panActivationKeyPressed:o,panOnScrollSpeed:i,panOnScrollMode:s,zoomOnDoubleClick:l,panOnDrag:c,zoomActivationKeyPressed:K,preventScrolling:b,noPanClassName:y,userSelectionActive:I,noWheelClassName:w,lib:H,onTransformChange:G,connectionInProgress:J,selectionOnDrag:N,paneClickDistance:S})},[e,n,t,r,o,i,s,l,c,K,b,y,I,w,H,G,J,N,S]),(0,j.jsx)("div",{className:"react-flow__renderer",ref:O,style:Ys,children:g})}var _v=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function Cv(){let{userSelectionActive:e,userSelectionRect:n}=Ie(_v,He);return e&&n?(0,j.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:n.width,height:n.height,transform:`translate(${n.x}px, ${n.y}px)`}}):null}var uc=(e,n)=>t=>{t.target===n.current&&e?.(t)},Tv=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function Mv({isSelecting:e,selectionKeyPressed:n,selectionMode:t=Kn.Full,panOnDrag:r,autoPanOnSelection:o,paneClickDistance:i,selectionOnDrag:s,onSelectionStart:l,onSelectionEnd:c,onPaneClick:u,onPaneContextMenu:f,onPaneScroll:m,onPaneMouseEnter:p,onPaneMouseMove:h,onPaneMouseLeave:b,children:g}){let w=(0,B.useRef)(0),y=Pe(),{userSelectionActive:E,elementsSelectable:v,dragging:S,panBy:N,autoPanSpeed:M}=Ie(Tv,He),O=v&&(e||E),I=(0,B.useRef)(null),H=(0,B.useRef)(),J=(0,B.useRef)(new Set),K=(0,B.useRef)(new Set),X=(0,B.useRef)(!1),G=(0,B.useRef)(!1),_=(0,B.useRef)({x:0,y:0}),P=(0,B.useRef)(!1),L=W=>{if(G.current||X.current||y.getState().connection.inProgress){G.current=!1,X.current=!1;return}let{connectionClickStartHandle:te,connection:fe,onClickConnectEnd:ge,resetSelectedElements:se}=y.getState();if(te){let ae=structuredClone(fe);delete ae.inProgress,ae.toPosition=ae.toHandle?ae.toHandle.position:null,ge?.(W.nativeEvent,ae),y.setState({connectionClickStartHandle:null})}u?.(W),se(),y.setState({nodesSelectionActive:!1})},z=W=>{if(Array.isArray(r)&&r?.includes(2)){W.preventDefault();return}f?.(W)},q=m?W=>m(W):void 0,U=W=>{G.current&&(W.stopPropagation(),G.current=!1)},Q=W=>{if(W.pointerType==="touch"&&r!==!1&&!n)return;let{domNode:te,transform:fe}=y.getState();if(H.current=te?.getBoundingClientRect(),!H.current)return;let ge=W.target===I.current;if(!ge&&!!W.target.closest(".nokey")||!e||!(s&&ge||n)||W.button!==0||!W.isPrimary)return;W.target?.setPointerCapture?.(W.pointerId),G.current=!1;let{x:be,y:ke}=vt(W.nativeEvent,H.current),Ne=Mr({x:be,y:ke},fe);y.setState({userSelectionRect:{width:0,height:0,startX:Ne.x,startY:Ne.y,x:be,y:ke}}),ge||(W.stopPropagation(),W.preventDefault())};function Z(W,te){let{userSelectionRect:fe}=y.getState();if(!fe)return;let{transform:ge,nodeLookup:se,edgeLookup:ae,connectionLookup:be,triggerNodeChanges:ke,triggerEdgeChanges:Ne,defaultEdgeOptions:Re}=y.getState(),ct={x:fe.startX,y:fe.startY},{x:ut,y:ht}=Un(ct,ge),nt={startX:ct.x,startY:ct.y,x:W<ut?W:ut,y:te<ht?te:ht,width:Math.abs(W-ut),height:Math.abs(te-ht)},kt=J.current,gt=K.current;J.current=new Set(Ts(se,nt,ge,t===Kn.Partial,!0).map(Ve=>Ve.id)),K.current=new Set;let Qt=Re?.selectable??!0;for(let Ve of J.current){let dt=be.get(Ve);if(dt)for(let{edgeId:it}of dt.values()){let St=ae.get(it);St&&(St.selectable??Qt)&&K.current.add(it)}}if(!Jl(kt,J.current)){let Ve=Or(se,J.current);ke(Ve)}if(!Jl(gt,K.current)){let Ve=Or(ae,K.current);Ne(Ve)}y.setState({userSelectionRect:nt,userSelectionActive:!0,nodesSelectionActive:!1})}function oe(){if(!o||!H.current)return;let[W,te]=Ms(_.current,H.current,M);N({x:W,y:te}).then(fe=>{if(!G.current||!fe){w.current=requestAnimationFrame(oe);return}let{x:ge,y:se}=_.current;Z(ge,se),w.current=requestAnimationFrame(oe)})}let he=()=>{cancelAnimationFrame(w.current),w.current=0,P.current=!1};(0,B.useEffect)(()=>()=>he(),[]);let ie=W=>{let{userSelectionRect:te,transform:fe,resetSelectedElements:ge}=y.getState();if(!H.current||!te)return;let{x:se,y:ae}=vt(W.nativeEvent,H.current);_.current={x:se,y:ae};let be=Un({x:te.startX,y:te.startY},fe);if(!G.current){let ke=n?0:i;if(Math.hypot(se-be.x,ae-be.y)<=ke)return;ge(),l?.(W)}G.current=!0,P.current||(oe(),P.current=!0),Z(se,ae)},pe=W=>{if(!O){W.target===I.current&&y.getState().connection.inProgress&&(X.current=!0);return}W.button===0&&(W.target?.releasePointerCapture?.(W.pointerId),!E&&W.target===I.current&&y.getState().userSelectionRect&&L?.(W),y.setState({userSelectionActive:!1,userSelectionRect:null}),G.current&&(c?.(W),y.setState({nodesSelectionActive:J.current.size>0})),he())},we=W=>{W.target?.releasePointerCapture?.(W.pointerId),he()},de=r===!0||Array.isArray(r)&&r.includes(0);return(0,j.jsxs)("div",{className:Fe(["react-flow__pane",{draggable:de,dragging:S,selection:e}]),onClick:O?void 0:uc(L,I),onContextMenu:uc(z,I),onWheel:uc(q,I),onPointerEnter:O?void 0:p,onPointerMove:O?ie:h,onPointerUp:pe,onPointerCancel:O?we:void 0,onPointerDownCapture:O?Q:void 0,onClickCapture:O?U:void 0,onPointerLeave:b,ref:I,style:Ys,children:[g,(0,j.jsx)(Cv,{})]})}function fc({id:e,store:n,unselect:t=!1,nodeRef:r}){let{addSelectedNodes:o,unselectNodesAndEdges:i,multiSelectionActive:s,nodeLookup:l,onError:c}=n.getState(),u=l.get(e);if(!u){c?.("012",mt.error012(e));return}n.setState({nodesSelectionActive:!1}),u.selected?(t||u.selected&&s)&&(i({nodes:[u],edges:[]}),requestAnimationFrame(()=>r?.current?.blur())):o([e])}function Sp({nodeRef:e,disabled:n=!1,noDragClassName:t,handleSelector:r,nodeId:o,isSelectable:i,nodeClickDistance:s}){let l=Pe(),[c,u]=(0,B.useState)(!1),f=(0,B.useRef)();return(0,B.useEffect)(()=>{if(!n)return f.current=hf({getStoreItems:()=>l.getState(),onNodeMouseDown:m=>{fc({id:m,store:l,nodeRef:e})},onDragStart:()=>{u(!0)},onDragStop:()=>{u(!1)}}),()=>{f.current?.destroy(),f.current=void 0}},[n,l,e]),(0,B.useEffect)(()=>{n||!e.current||!f.current||f.current.update({noDragClassName:t,handleSelector:r,domNode:e.current,isSelectable:i,nodeId:o,nodeClickDistance:s})},[t,r,n,i,e,o,s]),c}var Iv=e=>n=>n.selected&&(n.draggable||e&&typeof n.draggable>"u");function Np(){let e=Pe();return(0,B.useCallback)(t=>{let{nodeExtent:r,snapToGrid:o,snapGrid:i,nodesDraggable:s,onError:l,updateNodePositions:c,nodeLookup:u,nodeOrigin:f}=e.getState(),m=new Map,p=Iv(s),h=o?i[0]:5,b=o?i[1]:5,g=t.direction.x*h*t.factor,w=t.direction.y*b*t.factor;for(let[,y]of u){if(!p(y))continue;let E={x:y.internals.positionAbsolute.x+g,y:y.internals.positionAbsolute.y+w};o&&(E=Tr(E,i));let{position:v,positionAbsolute:S}=ql({nodeId:y.id,nextPosition:E,nodeLookup:u,nodeExtent:r,nodeOrigin:f,onError:l});y.position=v,y.internals.positionAbsolute=S,m.set(y.id,y)}c(m)},[])}var mc=(0,B.createContext)(null),Av=mc.Provider;mc.Consumer;var Ep=()=>(0,B.useContext)(mc),Ov=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),_p=(0,B.createContext)(null);function Dv({children:e}){let n=Ie(Ov,He);return(0,j.jsx)(_p.Provider,{value:n,children:e})}function Pv(){let e=(0,B.useContext)(_p);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var Rv={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},Lv=(e,n,t)=>r=>{let{connectionClickStartHandle:o,connectionMode:i,connection:s}=r,{fromHandle:l,toHandle:c,isValid:u}=s;if(!l&&!o)return Rv;let f=c?.nodeId===e&&c?.id===n&&c?.type===t;return{connectingFrom:l?.nodeId===e&&l?.id===n&&l?.type===t,connectingTo:f,clickConnecting:o?.nodeId===e&&o?.id===n&&o?.type===t,isPossibleEndHandle:i===Sn.Strict?l?.type!==t:e!==l?.nodeId||n!==l?.id,connectionInProcess:!!l,clickConnectionInProcess:!!o,valid:f&&u}};function $v({type:e="source",position:n=ce.Top,isValidConnection:t,isConnectable:r=!0,isConnectableStart:o=!0,isConnectableEnd:i=!0,id:s,onConnect:l,children:c,className:u,onMouseDown:f,onTouchStart:m,...p},h){let b=s||null,g=e==="target",w=Pe(),y=Ep(),{connectOnClick:E,noPanClassName:v,rfId:S}=Pv(),{connectingFrom:N,connectingTo:M,clickConnecting:O,isPossibleEndHandle:I,connectionInProcess:H,clickConnectionInProcess:J,valid:K}=Ie(Lv(y,b,e),He);y||w.getState().onError?.("010",mt.error010());let X=P=>{let{defaultEdgeOptions:L,onConnect:z,hasDefaultEdges:q}=w.getState(),U={...L,...P};if(q){let{edges:Q,setEdges:Z,onError:oe}=w.getState();Z(pc(U,Q,{onError:oe}))}z?.(U),l?.(U)},G=P=>{if(!y)return;let L=tc(P.nativeEvent);if(o&&(L&&P.button===0||!L)){let z=w.getState();Vs.onPointerDown(P.nativeEvent,{handleDomNode:P.currentTarget,autoPanOnConnect:z.autoPanOnConnect,connectionMode:z.connectionMode,connectionRadius:z.connectionRadius,domNode:z.domNode,nodeLookup:z.nodeLookup,lib:z.lib,isTarget:g,handleId:b,nodeId:y,flowId:z.rfId,panBy:z.panBy,cancelConnection:z.cancelConnection,onConnectStart:z.onConnectStart,onConnectEnd:(...q)=>w.getState().onConnectEnd?.(...q),updateConnection:z.updateConnection,onConnect:X,isValidConnection:t||((...q)=>w.getState().isValidConnection?.(...q)??!0),getTransform:()=>w.getState().transform,getFromHandle:()=>w.getState().connection.fromHandle,autoPanSpeed:z.autoPanSpeed,dragThreshold:z.connectionDragThreshold})}L?f?.(P):m?.(P)},_=P=>{let{onClickConnectStart:L,onClickConnectEnd:z,connectionClickStartHandle:q,connectionMode:U,isValidConnection:Q,lib:Z,rfId:oe,nodeLookup:he,connection:ie}=w.getState();if(!y||!q&&!o)return;if(!q){L?.(P.nativeEvent,{nodeId:y,handleId:b,handleType:e}),w.setState({connectionClickStartHandle:{nodeId:y,type:e,id:b}});return}let pe=Ql(P.target),we=t||Q,{connection:de,isValid:W}=Vs.isValid(P.nativeEvent,{handle:{nodeId:y,id:b,type:e},connectionMode:U,fromNodeId:q.nodeId,fromHandleId:q.id||null,fromType:q.type,isValidConnection:we,flowId:oe,doc:pe,lib:Z,nodeLookup:he});W&&de&&X(de);let te=structuredClone(ie);delete te.inProgress,te.toPosition=te.toHandle?te.toHandle.position:null,z?.(P,te),w.setState({connectionClickStartHandle:null})};return(0,j.jsx)("div",{"data-handleid":b,"data-nodeid":y,"data-handlepos":n,"data-id":`${S}-${y}-${b}-${e}`,className:Fe(["react-flow__handle",`react-flow__handle-${n}`,"nodrag",v,u,{source:!g,target:g,connectable:r,connectablestart:o,connectableend:i,clickconnecting:O,connectingfrom:N,connectingto:M,valid:K,connectionindicator:r&&(!H||I)&&(H||J?i:o)}]),onMouseDown:G,onTouchStart:G,onClick:E?_:void 0,ref:h,...p,children:c})}var Vt=(0,B.memo)(vp($v));function Hv({data:e,isConnectable:n,sourcePosition:t=ce.Bottom}){return(0,j.jsxs)(j.Fragment,{children:[e?.label,(0,j.jsx)(Vt,{type:"source",position:t,isConnectable:n})]})}function Vv({data:e,isConnectable:n,targetPosition:t=ce.Top,sourcePosition:r=ce.Bottom}){return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Vt,{type:"target",position:t,isConnectable:n}),e?.label,(0,j.jsx)(Vt,{type:"source",position:r,isConnectable:n})]})}function zv(){return null}function Bv({data:e,isConnectable:n,targetPosition:t=ce.Top}){return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Vt,{type:"target",position:t,isConnectable:n}),e?.label]})}var Ks={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},ep={input:Hv,default:Vv,output:Bv,group:zv};function Fv(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var jv=e=>{let{width:n,height:t,x:r,y:o}=_r(e.nodeLookup,{filter:i=>!!i.selected});return{width:yt(n)?n:null,height:yt(t)?t:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${r}px,${o}px)`}};function Kv({onSelectionContextMenu:e,noPanClassName:n,disableKeyboardA11y:t}){let r=Pe(),{width:o,height:i,transformString:s,userSelectionActive:l}=Ie(jv,He),c=Np(),u=(0,B.useRef)(null);(0,B.useEffect)(()=>{t||u.current?.focus({preventScroll:!0})},[t]);let f=!l&&o!==null&&i!==null;if(Sp({nodeRef:u,disabled:!f}),!f)return null;let m=e?h=>{let b=r.getState().nodes.filter(g=>g.selected);e(h,b)}:void 0,p=h=>{Object.prototype.hasOwnProperty.call(Ks,h.key)&&(h.preventDefault(),c({direction:Ks[h.key],factor:h.shiftKey?4:1}))};return(0,j.jsx)("div",{className:Fe(["react-flow__nodesselection","react-flow__container",n]),style:{transform:s},children:(0,j.jsx)("div",{ref:u,className:"react-flow__nodesselection-rect",onContextMenu:m,tabIndex:t?void 0:-1,onKeyDown:t?void 0:p,style:{width:o,height:i}})})}var tp=typeof window<"u"?window:void 0,qv=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function Cp({children:e,onPaneClick:n,onPaneMouseEnter:t,onPaneMouseMove:r,onPaneMouseLeave:o,onPaneContextMenu:i,onPaneScroll:s,paneClickDistance:l,deleteKeyCode:c,selectionKeyCode:u,selectionOnDrag:f,selectionMode:m,onSelectionStart:p,onSelectionEnd:h,multiSelectionKeyCode:b,panActivationKeyCode:g,zoomActivationKeyCode:w,elementsSelectable:y,zoomOnScroll:E,zoomOnPinch:v,panOnScroll:S,panOnScrollSpeed:N,panOnScrollMode:M,zoomOnDoubleClick:O,panOnDrag:I,autoPanOnSelection:H,defaultViewport:J,translateExtent:K,minZoom:X,maxZoom:G,preventScrolling:_,onSelectionContextMenu:P,noWheelClassName:L,noPanClassName:z,disableKeyboardA11y:q,onViewportChange:U,isControlledViewport:Q}){let{nodesSelectionActive:Z,userSelectionActive:oe}=Ie(qv,He),he=zo(u,{target:tp}),ie=zo(g,{target:tp}),pe=ie||I,we=ie||S,de=f&&pe!==!0,W=he||oe||de;return kv({deleteKeyCode:c,multiSelectionKeyCode:b}),(0,j.jsx)(Ev,{onPaneContextMenu:i,elementsSelectable:y,zoomOnScroll:E,zoomOnPinch:v,panOnScroll:we,panActivationKeyPressed:ie,panOnScrollSpeed:N,panOnScrollMode:M,zoomOnDoubleClick:O,panOnDrag:!he&&pe,defaultViewport:J,translateExtent:K,minZoom:X,maxZoom:G,zoomActivationKeyCode:w,preventScrolling:_,noWheelClassName:L,noPanClassName:z,onViewportChange:U,isControlledViewport:Q,paneClickDistance:l,selectionOnDrag:de,children:(0,j.jsxs)(Mv,{onSelectionStart:p,onSelectionEnd:h,onPaneClick:n,onPaneMouseEnter:t,onPaneMouseMove:r,onPaneMouseLeave:o,onPaneContextMenu:i,onPaneScroll:s,panOnDrag:pe,autoPanOnSelection:H,isSelecting:!!W,selectionMode:m,selectionKeyPressed:he,paneClickDistance:l,selectionOnDrag:de,children:[e,Z&&(0,j.jsx)(Kv,{onSelectionContextMenu:P,noPanClassName:z,disableKeyboardA11y:q})]})})}Cp.displayName="FlowRenderer";var Uv=(0,B.memo)(Cp),Yv=e=>n=>e?Ts(n.nodeLookup,{x:0,y:0,width:n.width,height:n.height},n.transform,!0).map(t=>t.id):Array.from(n.nodeLookup.keys());function Gv(e){return Ie((0,B.useCallback)(Yv(e),[e]),He)}var Wv=e=>e.updateNodeInternals;function Xv(){let e=Ie(Wv),[n]=(0,B.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(t=>{let r=new Map;t.forEach(o=>{let i=o.target.getAttribute("data-id");r.set(i,{id:i,nodeElement:o.target,force:!0})}),e(r)}));return(0,B.useEffect)(()=>()=>{n?.disconnect()},[n]),n}function Jv({node:e,nodeType:n,hasDimensions:t,resizeObserver:r}){let o=Pe(),i=(0,B.useRef)(null),s=(0,B.useRef)(null),l=(0,B.useRef)(e.sourcePosition),c=(0,B.useRef)(e.targetPosition),u=(0,B.useRef)(n),f=t&&!!e.internals.handleBounds;return(0,B.useEffect)(()=>{i.current&&!e.hidden&&(!f||s.current!==i.current)&&(s.current&&r?.unobserve(s.current),r?.observe(i.current),s.current=i.current)},[f,e.hidden]),(0,B.useEffect)(()=>()=>{s.current&&(r?.unobserve(s.current),s.current=null)},[]),(0,B.useEffect)(()=>{if(i.current){let m=u.current!==n,p=l.current!==e.sourcePosition,h=c.current!==e.targetPosition;(m||p||h)&&(u.current=n,l.current=e.sourcePosition,c.current=e.targetPosition,o.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:i.current,force:!0}]])))}},[e.id,n,e.sourcePosition,e.targetPosition]),i}function Zv({id:e,onClick:n,onMouseEnter:t,onMouseMove:r,onMouseLeave:o,onContextMenu:i,onDoubleClick:s,nodesDraggable:l,elementsSelectable:c,nodesConnectable:u,nodesFocusable:f,resizeObserver:m,noDragClassName:p,noPanClassName:h,disableKeyboardA11y:b,rfId:g,nodeTypes:w,nodeClickDistance:y,onError:E}){let{node:v,internals:S,isParent:N}=Ie(W=>{let te=W.nodeLookup.get(e),fe=W.parentLookup.has(e);return{node:te,internals:te.internals,isParent:fe}},He),M=v.type||"default",O=w?.[M]||ep[M];O===void 0&&(E?.("003",mt.error003(M)),M="default",O=w?.default||ep.default);let I=!!(v.draggable||l&&typeof v.draggable>"u"),H=!!(v.selectable||c&&typeof v.selectable>"u"),J=!!(v.connectable||u&&typeof v.connectable>"u"),K=!!(v.focusable||f&&typeof v.focusable>"u"),X=Pe(),G=Wl(v),_=Jv({node:v,nodeType:M,hasDimensions:G,resizeObserver:m}),P=Sp({nodeRef:_,disabled:v.hidden||!I,noDragClassName:p,handleSelector:v.dragHandle,nodeId:e,isSelectable:H,nodeClickDistance:y}),L=Np();if(v.hidden)return null;let z=xt(v),q=Fv(v),U=H||I||n||t||r||o,Q=t?W=>t(W,{...S.userNode}):void 0,Z=r?W=>r(W,{...S.userNode}):void 0,oe=o?W=>o(W,{...S.userNode}):void 0,he=i?W=>i(W,{...S.userNode}):void 0,ie=s?W=>s(W,{...S.userNode}):void 0,pe=W=>{let{selectNodesOnDrag:te,nodeDragThreshold:fe}=X.getState();H&&(!te||!I||fe>0)&&fc({id:e,store:X,nodeRef:_}),n&&n(W,{...S.userNode})},we=W=>{if(!(ec(W.nativeEvent)||b)){if(Vl.includes(W.key)&&H){let te=W.key==="Escape";fc({id:e,store:X,unselect:te,nodeRef:_})}else if(I&&v.selected&&Object.prototype.hasOwnProperty.call(Ks,W.key)){W.preventDefault();let{ariaLabelConfig:te}=X.getState();X.setState({ariaLiveMessage:te["node.a11yDescription.ariaLiveMessage"]({direction:W.key.replace("Arrow","").toLowerCase(),x:~~S.positionAbsolute.x,y:~~S.positionAbsolute.y})}),L({direction:Ks[W.key],factor:W.shiftKey?4:1})}}},de=()=>{if(b||!_.current?.matches(":focus-visible"))return;let{transform:W,width:te,height:fe,autoPanOnNodeFocus:ge,setCenter:se}=X.getState();if(!ge)return;Ts(new Map([[e,v]]),{x:0,y:0,width:te,height:fe},W,!0).length>0||se(v.position.x+z.width/2,v.position.y+z.height/2,{zoom:W[2]})};return(0,j.jsx)("div",{className:Fe(["react-flow__node",`react-flow__node-${M}`,{[h]:I},v.className,{selected:v.selected,selectable:H,parent:N,draggable:I,dragging:P}]),ref:_,style:{zIndex:S.z,transform:`translate(${S.positionAbsolute.x}px,${S.positionAbsolute.y}px)`,pointerEvents:U?"all":"none",visibility:G?"visible":"hidden",...v.style,...q},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:Q,onMouseMove:Z,onMouseLeave:oe,onContextMenu:he,onClick:pe,onDoubleClick:ie,onKeyDown:K?we:void 0,tabIndex:K?0:void 0,onFocus:K?de:void 0,role:v.ariaRole??(K?"group":void 0),"aria-roledescription":"node","aria-describedby":b?void 0:`${mp}-${g}`,"aria-label":v.ariaLabel,...v.domAttributes,children:(0,j.jsx)(Av,{value:e,children:(0,j.jsx)(O,{id:e,data:v.data,type:M,positionAbsoluteX:S.positionAbsolute.x,positionAbsoluteY:S.positionAbsolute.y,selected:v.selected??!1,selectable:H,draggable:I,deletable:v.deletable??!0,isConnectable:J,sourcePosition:v.sourcePosition,targetPosition:v.targetPosition,dragging:P,dragHandle:v.dragHandle,zIndex:S.z,parentId:v.parentId,...z})})})}var Qv=(0,B.memo)(Zv),ex=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function Tp(e){let{nodesConnectable:n,nodesFocusable:t,elementsSelectable:r,onError:o}=Ie(ex,He),i=Gv(e.onlyRenderVisibleElements),s=Xv();return(0,j.jsx)("div",{className:"react-flow__nodes",style:Ys,children:i.map(l=>(0,j.jsx)(Qv,{id:l,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:s,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:n,nodesFocusable:t,elementsSelectable:r,nodeClickDistance:e.nodeClickDistance,onError:o},l))})}Tp.displayName="NodeRenderer";var tx=(0,B.memo)(Tp);function nx(e){return Ie((0,B.useCallback)(t=>{if(!e)return t.edges.map(o=>o.id);let r=[];if(t.width&&t.height)for(let o of t.edges){let i=t.nodeLookup.get(o.source),s=t.nodeLookup.get(o.target);i&&s&&of({sourceNode:i,targetNode:s,width:t.width,height:t.height,transform:t.transform})&&r.push(o.id)}return r},[e]),He)}var rx=({color:e="none",strokeWidth:n=1})=>{let t={strokeWidth:n,...e&&{stroke:e}};return(0,j.jsx)("polyline",{className:"arrow",style:t,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},ox=({color:e="none",strokeWidth:n=1})=>{let t={strokeWidth:n,...e&&{stroke:e,fill:e}};return(0,j.jsx)("polyline",{className:"arrowclosed",style:t,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},np={[Sr.Arrow]:rx,[Sr.ArrowClosed]:ox};function ix(e){let n=Pe();return(0,B.useMemo)(()=>Object.prototype.hasOwnProperty.call(np,e)?np[e]:(n.getState().onError?.("009",mt.error009(e)),null),[e])}var sx=({id:e,type:n,color:t,width:r=12.5,height:o=12.5,markerUnits:i="strokeWidth",strokeWidth:s,orient:l="auto-start-reverse"})=>{let c=ix(n);return c?(0,j.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${r}`,markerHeight:`${o}`,viewBox:"-10 -10 20 20",markerUnits:i,orient:l,refX:"0",refY:"0",children:(0,j.jsx)(c,{color:t,strokeWidth:s})}):null},Mp=({defaultColor:e,rfId:n})=>{let t=Ie(i=>i.edges),r=Ie(i=>i.defaultEdgeOptions),o=(0,B.useMemo)(()=>lf(t,{id:n,defaultColor:e,defaultMarkerStart:r?.markerStart,defaultMarkerEnd:r?.markerEnd}),[t,r,n,e]);return o.length?(0,j.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,j.jsx)("defs",{children:o.map(i=>(0,j.jsx)(sx,{id:i.id,type:i.type,color:i.color,width:i.width,height:i.height,markerUnits:i.markerUnits,strokeWidth:i.strokeWidth,orient:i.orient},i.id))})}):null};Mp.displayName="MarkerDefinitions";var ax=(0,B.memo)(Mp);function Ip({x:e,y:n,label:t,labelStyle:r,labelShowBg:o=!0,labelBgStyle:i,labelBgPadding:s=[2,4],labelBgBorderRadius:l=2,children:c,className:u,...f}){let[m,p]=(0,B.useState)({x:1,y:0,width:0,height:0}),h=Fe(["react-flow__edge-textwrapper",u]),b=(0,B.useRef)(null);return(0,B.useEffect)(()=>{if(b.current){let g=b.current.getBBox();p({x:g.x,y:g.y,width:g.width,height:g.height})}},[t]),t?(0,j.jsxs)("g",{transform:`translate(${e-m.width/2} ${n-m.height/2})`,className:h,visibility:m.width?"visible":"hidden",...f,children:[o&&(0,j.jsx)("rect",{width:m.width+2*s[0],x:-s[0],y:-s[1],height:m.height+2*s[1],className:"react-flow__edge-textbg",style:i,rx:l,ry:l}),(0,j.jsx)("text",{className:"react-flow__edge-text",y:m.height/2,dy:"0.3em",ref:b,style:r,children:t}),c]}):null}Ip.displayName="EdgeText";var lx=(0,B.memo)(Ip);function Gs({path:e,labelX:n,labelY:t,label:r,labelStyle:o,labelShowBg:i,labelBgStyle:s,labelBgPadding:l,labelBgBorderRadius:c,interactionWidth:u=20,...f}){return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("path",{...f,d:e,fill:"none",className:Fe(["react-flow__edge-path",f.className])}),u?(0,j.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:u,className:"react-flow__edge-interaction"}):null,r&&yt(n)&&yt(t)?(0,j.jsx)(lx,{x:n,y:t,label:r,labelStyle:o,labelShowBg:i,labelBgStyle:s,labelBgPadding:l,labelBgBorderRadius:c}):null]})}function rp({pos:e,x1:n,y1:t,x2:r,y2:o}){return e===ce.Left||e===ce.Right?[.5*(n+r),t]:[n,.5*(t+o)]}function Ap({sourceX:e,sourceY:n,sourcePosition:t=ce.Bottom,targetX:r,targetY:o,targetPosition:i=ce.Top}){let[s,l]=rp({pos:t,x1:e,y1:n,x2:r,y2:o}),[c,u]=rp({pos:i,x1:r,y1:o,x2:e,y2:n}),[f,m,p,h]=Ds({sourceX:e,sourceY:n,targetX:r,targetY:o,sourceControlX:s,sourceControlY:l,targetControlX:c,targetControlY:u});return[`M${e},${n} C${s},${l} ${c},${u} ${r},${o}`,f,m,p,h]}function Op(e){return(0,B.memo)(({id:n,sourceX:t,sourceY:r,targetX:o,targetY:i,sourcePosition:s,targetPosition:l,label:c,labelStyle:u,labelShowBg:f,labelBgStyle:m,labelBgPadding:p,labelBgBorderRadius:h,style:b,markerEnd:g,markerStart:w,interactionWidth:y})=>{let[E,v,S]=Ap({sourceX:t,sourceY:r,sourcePosition:s,targetX:o,targetY:i,targetPosition:l}),N=e.isInternal?void 0:n;return(0,j.jsx)(Gs,{id:N,path:E,labelX:v,labelY:S,label:c,labelStyle:u,labelShowBg:f,labelBgStyle:m,labelBgPadding:p,labelBgBorderRadius:h,style:b,markerEnd:g,markerStart:w,interactionWidth:y})})}var cx=Op({isInternal:!1}),Dp=Op({isInternal:!0});cx.displayName="SimpleBezierEdge";Dp.displayName="SimpleBezierEdgeInternal";function Pp(e){return(0,B.memo)(({id:n,sourceX:t,sourceY:r,targetX:o,targetY:i,label:s,labelStyle:l,labelShowBg:c,labelBgStyle:u,labelBgPadding:f,labelBgBorderRadius:m,style:p,sourcePosition:h=ce.Bottom,targetPosition:b=ce.Top,markerEnd:g,markerStart:w,pathOptions:y,interactionWidth:E})=>{let[v,S,N]=Vo({sourceX:t,sourceY:r,sourcePosition:h,targetX:o,targetY:i,targetPosition:b,borderRadius:y?.borderRadius,offset:y?.offset,stepPosition:y?.stepPosition}),M=e.isInternal?void 0:n;return(0,j.jsx)(Gs,{id:M,path:v,labelX:S,labelY:N,label:s,labelStyle:l,labelShowBg:c,labelBgStyle:u,labelBgPadding:f,labelBgBorderRadius:m,style:p,markerEnd:g,markerStart:w,interactionWidth:E})})}var Rp=Pp({isInternal:!1}),Lp=Pp({isInternal:!0});Rp.displayName="SmoothStepEdge";Lp.displayName="SmoothStepEdgeInternal";function $p(e){return(0,B.memo)(({id:n,...t})=>{let r=e.isInternal?void 0:n;return(0,j.jsx)(Rp,{...t,id:r,pathOptions:(0,B.useMemo)(()=>({borderRadius:0,offset:t.pathOptions?.offset}),[t.pathOptions?.offset])})})}var ux=$p({isInternal:!1}),Hp=$p({isInternal:!0});ux.displayName="StepEdge";Hp.displayName="StepEdgeInternal";function Vp(e){return(0,B.memo)(({id:n,sourceX:t,sourceY:r,targetX:o,targetY:i,label:s,labelStyle:l,labelShowBg:c,labelBgStyle:u,labelBgPadding:f,labelBgBorderRadius:m,style:p,markerEnd:h,markerStart:b,interactionWidth:g})=>{let[w,y,E]=Rs({sourceX:t,sourceY:r,targetX:o,targetY:i}),v=e.isInternal?void 0:n;return(0,j.jsx)(Gs,{id:v,path:w,labelX:y,labelY:E,label:s,labelStyle:l,labelShowBg:c,labelBgStyle:u,labelBgPadding:f,labelBgBorderRadius:m,style:p,markerEnd:h,markerStart:b,interactionWidth:g})})}var dx=Vp({isInternal:!1}),zp=Vp({isInternal:!0});dx.displayName="StraightEdge";zp.displayName="StraightEdgeInternal";function Bp(e){return(0,B.memo)(({id:n,sourceX:t,sourceY:r,targetX:o,targetY:i,sourcePosition:s=ce.Bottom,targetPosition:l=ce.Top,label:c,labelStyle:u,labelShowBg:f,labelBgStyle:m,labelBgPadding:p,labelBgBorderRadius:h,style:b,markerEnd:g,markerStart:w,pathOptions:y,interactionWidth:E})=>{let[v,S,N]=Ps({sourceX:t,sourceY:r,sourcePosition:s,targetX:o,targetY:i,targetPosition:l,curvature:y?.curvature}),M=e.isInternal?void 0:n;return(0,j.jsx)(Gs,{id:M,path:v,labelX:S,labelY:N,label:c,labelStyle:u,labelShowBg:f,labelBgStyle:m,labelBgPadding:p,labelBgBorderRadius:h,style:b,markerEnd:g,markerStart:w,interactionWidth:E})})}var fx=Bp({isInternal:!1}),Fp=Bp({isInternal:!0});fx.displayName="BezierEdge";Fp.displayName="BezierEdgeInternal";var op={default:Fp,straight:zp,step:Hp,smoothstep:Lp,simplebezier:Dp},ip={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},px=(e,n,t)=>t===ce.Left?e-n:t===ce.Right?e+n:e,mx=(e,n,t)=>t===ce.Top?e-n:t===ce.Bottom?e+n:e,sp="react-flow__edgeupdater";function ap({position:e,centerX:n,centerY:t,radius:r=10,onMouseDown:o,onMouseEnter:i,onMouseOut:s,type:l}){return(0,j.jsx)("circle",{onMouseDown:o,onMouseEnter:i,onMouseOut:s,className:Fe([sp,`${sp}-${l}`]),cx:px(n,r,e),cy:mx(t,r,e),r,stroke:"transparent",fill:"transparent"})}function hx({isReconnectable:e,reconnectRadius:n,edge:t,sourceX:r,sourceY:o,targetX:i,targetY:s,sourcePosition:l,targetPosition:c,onReconnect:u,onReconnectStart:f,onReconnectEnd:m,setReconnecting:p,setUpdateHover:h}){let b=Pe(),g=(S,N)=>{if(S.button!==0)return;let{autoPanOnConnect:M,domNode:O,connectionMode:I,connectionRadius:H,lib:J,onConnectStart:K,cancelConnection:X,nodeLookup:G,rfId:_,panBy:P,updateConnection:L}=b.getState(),z=N.type==="target",q=(Z,oe)=>{p(!1),m?.(Z,t,N.type,oe)},U=Z=>u?.(t,Z),Q=(Z,oe)=>{p(!0),f?.(S,t,N.type),K?.(Z,oe)};Vs.onPointerDown(S.nativeEvent,{autoPanOnConnect:M,connectionMode:I,connectionRadius:H,domNode:O,handleId:N.id,nodeId:N.nodeId,nodeLookup:G,isTarget:z,edgeUpdaterType:N.type,lib:J,flowId:_,cancelConnection:X,panBy:P,isValidConnection:(...Z)=>b.getState().isValidConnection?.(...Z)??!0,onConnect:U,onConnectStart:Q,onConnectEnd:(...Z)=>b.getState().onConnectEnd?.(...Z),onReconnectEnd:q,updateConnection:L,getTransform:()=>b.getState().transform,getFromHandle:()=>b.getState().connection.fromHandle,dragThreshold:b.getState().connectionDragThreshold,handleDomNode:S.currentTarget})},w=S=>g(S,{nodeId:t.target,id:t.targetHandle??null,type:"target"}),y=S=>g(S,{nodeId:t.source,id:t.sourceHandle??null,type:"source"}),E=()=>h(!0),v=()=>h(!1);return(0,j.jsxs)(j.Fragment,{children:[(e===!0||e==="source")&&(0,j.jsx)(ap,{position:l,centerX:r,centerY:o,radius:n,onMouseDown:w,onMouseEnter:E,onMouseOut:v,type:"source"}),(e===!0||e==="target")&&(0,j.jsx)(ap,{position:c,centerX:i,centerY:s,radius:n,onMouseDown:y,onMouseEnter:E,onMouseOut:v,type:"target"})]})}function gx({id:e,edgesFocusable:n,edgesReconnectable:t,elementsSelectable:r,onClick:o,onDoubleClick:i,onContextMenu:s,onMouseEnter:l,onMouseMove:c,onMouseLeave:u,reconnectRadius:f,onReconnect:m,onReconnectStart:p,onReconnectEnd:h,rfId:b,edgeTypes:g,noPanClassName:w,onError:y,disableKeyboardA11y:E}){let v=Ie(se=>se.edgeLookup.get(e)),S=Ie(se=>se.defaultEdgeOptions);v=S?{...S,...v}:v;let N=v.type||"default",M=g?.[N]||op[N];M===void 0&&(y?.("011",mt.error011(N)),N="default",M=g?.default||op.default);let O=!!(v.focusable||n&&typeof v.focusable>"u"),I=typeof m<"u"&&(v.reconnectable||t&&typeof v.reconnectable>"u"),H=!!(v.selectable||r&&typeof v.selectable>"u"),J=(0,B.useRef)(null),[K,X]=(0,B.useState)(!1),[G,_]=(0,B.useState)(!1),P=Pe(),{zIndex:L=v.zIndex,sourceX:z,sourceY:q,targetX:U,targetY:Q,sourcePosition:Z,targetPosition:oe}=Ie((0,B.useCallback)(se=>{let ae=se.nodeLookup.get(v.source),be=se.nodeLookup.get(v.target);if(!ae||!be)return ip;let ke=af({id:e,sourceNode:ae,targetNode:be,sourceHandle:v.sourceHandle||null,targetHandle:v.targetHandle||null,connectionMode:se.connectionMode,onError:y}),Ne=rf({selected:v.selected,zIndex:v.zIndex,sourceNode:ae,targetNode:be,elevateOnSelect:se.elevateEdgesOnSelect,zIndexMode:se.zIndexMode});return{...ke||ip,zIndex:Ne}},[v.source,v.target,v.sourceHandle,v.targetHandle,v.selected,v.zIndex,y]),He),he=(0,B.useMemo)(()=>v.markerStart?`url('#${Ls(v.markerStart,b)}')`:void 0,[v.markerStart,b]),ie=(0,B.useMemo)(()=>v.markerEnd?`url('#${Ls(v.markerEnd,b)}')`:void 0,[v.markerEnd,b]);if(v.hidden||z===null||q===null||U===null||Q===null)return null;let pe=se=>{let{addSelectedEdges:ae,unselectNodesAndEdges:be,multiSelectionActive:ke}=P.getState();H&&(P.setState({nodesSelectionActive:!1}),v.selected&&ke?(be({nodes:[],edges:[v]}),J.current?.blur()):ae([e])),o&&o(se,v)},we=i?se=>{i(se,{...v})}:void 0,de=s?se=>{s(se,{...v})}:void 0,W=l?se=>{l(se,{...v})}:void 0,te=c?se=>{c(se,{...v})}:void 0,fe=u?se=>{u(se,{...v})}:void 0,ge=se=>{if(!E&&Vl.includes(se.key)&&H){let{unselectNodesAndEdges:ae,addSelectedEdges:be}=P.getState();se.key==="Escape"?(J.current?.blur(),ae({edges:[v]})):be([e])}};return(0,j.jsx)("svg",{style:{zIndex:L},children:(0,j.jsxs)("g",{className:Fe(["react-flow__edge",`react-flow__edge-${N}`,v.className,w,{selected:v.selected,animated:v.animated,inactive:!H&&!o,updating:K,selectable:H}]),onClick:pe,onDoubleClick:we,onContextMenu:de,onMouseEnter:W,onMouseMove:te,onMouseLeave:fe,onKeyDown:O?ge:void 0,tabIndex:O?0:void 0,role:v.ariaRole??(O?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":v.ariaLabel===null?void 0:v.ariaLabel||`Edge from ${v.source} to ${v.target}`,"aria-describedby":O?`${hp}-${b}`:void 0,ref:J,...v.domAttributes,children:[!G&&(0,j.jsx)(M,{id:e,source:v.source,target:v.target,type:v.type,selected:v.selected,animated:v.animated,selectable:H,deletable:v.deletable??!0,label:v.label,labelStyle:v.labelStyle,labelShowBg:v.labelShowBg,labelBgStyle:v.labelBgStyle,labelBgPadding:v.labelBgPadding,labelBgBorderRadius:v.labelBgBorderRadius,sourceX:z,sourceY:q,targetX:U,targetY:Q,sourcePosition:Z,targetPosition:oe,data:v.data,style:v.style,sourceHandleId:v.sourceHandle,targetHandleId:v.targetHandle,markerStart:he,markerEnd:ie,pathOptions:"pathOptions"in v?v.pathOptions:void 0,interactionWidth:v.interactionWidth}),I&&(0,j.jsx)(hx,{edge:v,isReconnectable:I,reconnectRadius:f,onReconnect:m,onReconnectStart:p,onReconnectEnd:h,sourceX:z,sourceY:q,targetX:U,targetY:Q,sourcePosition:Z,targetPosition:oe,setUpdateHover:X,setReconnecting:_})]})})}var wx=(0,B.memo)(gx),bx=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function jp({defaultMarkerColor:e,onlyRenderVisibleElements:n,rfId:t,edgeTypes:r,noPanClassName:o,onReconnect:i,onEdgeContextMenu:s,onEdgeMouseEnter:l,onEdgeMouseMove:c,onEdgeMouseLeave:u,onEdgeClick:f,reconnectRadius:m,onEdgeDoubleClick:p,onReconnectStart:h,onReconnectEnd:b,disableKeyboardA11y:g}){let{edgesFocusable:w,edgesReconnectable:y,elementsSelectable:E,onError:v}=Ie(bx,He),S=nx(n);return(0,j.jsxs)("div",{className:"react-flow__edges",children:[(0,j.jsx)(ax,{defaultColor:e,rfId:t}),S.map(N=>(0,j.jsx)(wx,{id:N,edgesFocusable:w,edgesReconnectable:y,elementsSelectable:E,noPanClassName:o,onReconnect:i,onContextMenu:s,onMouseEnter:l,onMouseMove:c,onMouseLeave:u,onClick:f,reconnectRadius:m,onDoubleClick:p,onReconnectStart:h,onReconnectEnd:b,rfId:t,onError:v,edgeTypes:r,disableKeyboardA11y:g},N))]})}jp.displayName="EdgeRenderer";var yx=(0,B.memo)(jp),lp=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function vx({children:e}){let n=Pe(),t=(0,B.useRef)(null),[r]=(0,B.useState)(()=>n.getState().transform);return xp(()=>{let o=null,i=()=>{let s=n.getState().transform;o&&s[0]===o[0]&&s[1]===o[1]&&s[2]===o[2]||(o=s,t.current&&(t.current.style.transform=lp(s)))};return i(),n.subscribe(i)},[n]),(0,j.jsx)("div",{ref:t,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:lp(r)},children:e})}function xx(e){let n=Bo(),t=(0,B.useRef)(!1);(0,B.useEffect)(()=>{!t.current&&n.viewportInitialized&&e&&(setTimeout(()=>e(n),1),t.current=!0)},[e,n.viewportInitialized])}var kx=e=>e.panZoom?.syncViewport;function Sx(e){let n=Ie(kx),t=Pe();return(0,B.useEffect)(()=>{e&&(n?.(e),t.setState({transform:[e.x,e.y,e.zoom]}))},[e,n]),null}function cp(e){return e.connection.inProgress?{...e.connection,to:Mr(e.connection.to,e.transform)}:{...e.connection}}function Nx(e){return e?t=>{let r=cp(t);return e(r)}:cp}function Ex(e){let n=Nx(e);return Ie(n,He)}var _x=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function Cx({containerStyle:e,style:n,type:t,component:r}){let{nodesConnectable:o,width:i,height:s,isValid:l,inProgress:c}=Ie(_x,He);return!(i&&o&&c)?null:(0,j.jsx)("svg",{style:e,width:i,height:s,className:"react-flow__connectionline react-flow__container",children:(0,j.jsx)("g",{className:Fe(["react-flow__connection",Zl(l)]),children:(0,j.jsx)(Kp,{style:n,type:t,CustomComponent:r,isValid:l})})})}var Kp=({style:e,type:n=Zt.Bezier,CustomComponent:t,isValid:r})=>{let{inProgress:o,from:i,fromNode:s,fromHandle:l,fromPosition:c,to:u,toNode:f,toHandle:m,toPosition:p,pointer:h}=Ex();if(!o)return;if(t)return(0,j.jsx)(t,{connectionLineType:n,connectionLineStyle:e,fromNode:s,fromHandle:l,fromX:i.x,fromY:i.y,toX:u.x,toY:u.y,fromPosition:c,toPosition:p,connectionStatus:Zl(r),toNode:f,toHandle:m,pointer:h});let b="",g={sourceX:i.x,sourceY:i.y,sourcePosition:c,targetX:u.x,targetY:u.y,targetPosition:p};switch(n){case Zt.Bezier:[b]=Ps(g);break;case Zt.SimpleBezier:[b]=Ap(g);break;case Zt.Step:[b]=Vo({...g,borderRadius:0});break;case Zt.SmoothStep:[b]=Vo(g);break;default:[b]=Rs(g)}return(0,j.jsx)("path",{d:b,fill:"none",className:"react-flow__connection-path",style:e})};Kp.displayName="ConnectionLine";var Tx={};function up(e=Tx){let n=(0,B.useRef)(e),t=Pe();(0,B.useEffect)(()=>{},[e])}function Mx(){let e=Pe(),n=(0,B.useRef)(!1);(0,B.useEffect)(()=>{},[])}function qp({nodeTypes:e,edgeTypes:n,onInit:t,onNodeClick:r,onEdgeClick:o,onNodeDoubleClick:i,onEdgeDoubleClick:s,onNodeMouseEnter:l,onNodeMouseMove:c,onNodeMouseLeave:u,onNodeContextMenu:f,onSelectionContextMenu:m,onSelectionStart:p,onSelectionEnd:h,connectionLineType:b,connectionLineStyle:g,connectionLineComponent:w,connectionLineContainerStyle:y,selectionKeyCode:E,selectionOnDrag:v,selectionMode:S,multiSelectionKeyCode:N,panActivationKeyCode:M,zoomActivationKeyCode:O,deleteKeyCode:I,onlyRenderVisibleElements:H,elementsSelectable:J,defaultViewport:K,translateExtent:X,minZoom:G,maxZoom:_,preventScrolling:P,defaultMarkerColor:L,zoomOnScroll:z,zoomOnPinch:q,panOnScroll:U,panOnScrollSpeed:Q,panOnScrollMode:Z,zoomOnDoubleClick:oe,panOnDrag:he,autoPanOnSelection:ie,onPaneClick:pe,onPaneMouseEnter:we,onPaneMouseMove:de,onPaneMouseLeave:W,onPaneScroll:te,onPaneContextMenu:fe,paneClickDistance:ge,nodeClickDistance:se,onEdgeContextMenu:ae,onEdgeMouseEnter:be,onEdgeMouseMove:ke,onEdgeMouseLeave:Ne,reconnectRadius:Re,onReconnect:ct,onReconnectStart:ut,onReconnectEnd:ht,noDragClassName:nt,noWheelClassName:kt,noPanClassName:gt,disableKeyboardA11y:Qt,nodeExtent:Ve,rfId:dt,viewport:it,onViewportChange:St,nodesDraggable:Wn}){return up(e),up(n),Mx(),xx(t),Sx(it),(0,j.jsx)(Uv,{onPaneClick:pe,onPaneMouseEnter:we,onPaneMouseMove:de,onPaneMouseLeave:W,onPaneContextMenu:fe,onPaneScroll:te,paneClickDistance:ge,deleteKeyCode:I,selectionKeyCode:E,selectionOnDrag:v,selectionMode:S,onSelectionStart:p,onSelectionEnd:h,multiSelectionKeyCode:N,panActivationKeyCode:M,zoomActivationKeyCode:O,elementsSelectable:J,zoomOnScroll:z,zoomOnPinch:q,zoomOnDoubleClick:oe,panOnScroll:U,panOnScrollSpeed:Q,panOnScrollMode:Z,panOnDrag:he,autoPanOnSelection:ie,defaultViewport:K,translateExtent:X,minZoom:G,maxZoom:_,onSelectionContextMenu:m,preventScrolling:P,noDragClassName:nt,noWheelClassName:kt,noPanClassName:gt,disableKeyboardA11y:Qt,onViewportChange:St,isControlledViewport:!!it,children:(0,j.jsxs)(vx,{children:[(0,j.jsx)(yx,{edgeTypes:n,onEdgeClick:o,onEdgeDoubleClick:s,onReconnect:ct,onReconnectStart:ut,onReconnectEnd:ht,onlyRenderVisibleElements:H,onEdgeContextMenu:ae,onEdgeMouseEnter:be,onEdgeMouseMove:ke,onEdgeMouseLeave:Ne,reconnectRadius:Re,defaultMarkerColor:L,noPanClassName:gt,disableKeyboardA11y:Qt,rfId:dt}),(0,j.jsx)(Cx,{style:g,type:b,component:w,containerStyle:y}),(0,j.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,j.jsx)(tx,{nodeTypes:e,onNodeClick:r,onNodeDoubleClick:i,onNodeMouseEnter:l,onNodeMouseMove:c,onNodeMouseLeave:u,onNodeContextMenu:f,nodeClickDistance:se,onlyRenderVisibleElements:H,noPanClassName:gt,noDragClassName:nt,disableKeyboardA11y:Qt,nodeExtent:Ve,rfId:dt,nodesDraggable:Wn}),(0,j.jsx)("div",{className:"react-flow__viewport-portal"})]})})}qp.displayName="GraphView";var Ix=(0,B.memo)(qp),Ax=Gl("React Flow","https://reactflow.dev/"),dp=({nodes:e,edges:n,defaultNodes:t,defaultEdges:r,width:o,height:i,fitView:s,fitViewOptions:l,minZoom:c=.5,maxZoom:u=2,nodeOrigin:f,nodeExtent:m,zIndexMode:p="basic"}={})=>{let h=new Map,b=new Map,g=new Map,w=new Map,y=r??n??[],E=t??e??[],v=f??[0,0],S=m??Er;ac(g,w,y);let{nodesInitialized:N}=$s(E,h,b,{nodeOrigin:v,nodeExtent:S,zIndexMode:p}),M=[0,0,1];if(s&&o&&i){let O=_r(h,{filter:K=>!!((K.width||K.initialWidth)&&(K.height||K.initialHeight))}),{x:I,y:H,zoom:J}=Ho(O,o,i,c,u,l?.padding??.1);M=[I,H,J]}return{rfId:"1",width:o??0,height:i??0,transform:M,nodes:E,nodesInitialized:N,nodeLookup:h,parentLookup:b,edges:y,edgeLookup:w,connectionLookup:g,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:t!==void 0,hasDefaultEdges:r!==void 0,panZoom:null,minZoom:c,maxZoom:u,translateExtent:Er,nodeExtent:S,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:Sn.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:v,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:s??!1,fitViewOptions:l,fitViewResolver:null,connection:{...Bl},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:Ax,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:zl,zIndexMode:p,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},Ox=({nodes:e,edges:n,defaultNodes:t,defaultEdges:r,width:o,height:i,fitView:s,fitViewOptions:l,minZoom:c,maxZoom:u,nodeOrigin:f,nodeExtent:m,zIndexMode:p})=>zf((h,b)=>{async function g(){let{nodeLookup:w,panZoom:y,fitViewOptions:E,fitViewResolver:v,width:S,height:N,minZoom:M,maxZoom:O}=b();y&&(await Jd({nodes:w,width:S,height:N,panZoom:y,minZoom:M,maxZoom:O},E),v?.resolve(!0),h({fitViewResolver:null}))}return{...dp({nodes:e,edges:n,width:o,height:i,fitView:s,fitViewOptions:l,minZoom:c,maxZoom:u,nodeOrigin:f,nodeExtent:m,defaultNodes:t,defaultEdges:r,zIndexMode:p}),setNodes:w=>{let{nodeLookup:y,parentLookup:E,nodeOrigin:v,nodeExtent:S,elevateNodesOnSelect:N,fitViewQueued:M,zIndexMode:O,nodesSelectionActive:I}=b(),{nodesInitialized:H,hasSelectedNodes:J}=$s(w,y,E,{nodeOrigin:v,nodeExtent:S,elevateNodesOnSelect:N,checkEquality:!0,zIndexMode:O}),K=I&&J;M&&H?(g(),h({nodes:w,nodesInitialized:H,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:K})):h({nodes:w,nodesInitialized:H,nodesSelectionActive:K})},setEdges:w=>{let{connectionLookup:y,edgeLookup:E}=b();ac(y,E,w),h({edges:w})},setDefaultNodesAndEdges:(w,y)=>{if(w){let{setNodes:E}=b();E(w),h({hasDefaultNodes:!0})}if(y){let{setEdges:E}=b();E(y),h({hasDefaultEdges:!0})}},updateNodeInternals:w=>{let{triggerNodeChanges:y,nodeLookup:E,parentLookup:v,domNode:S,nodeOrigin:N,nodeExtent:M,debug:O,fitViewQueued:I,zIndexMode:H}=b(),{changes:J,updatedInternals:K}=ff(w,E,v,S,N,M,H);K&&(uf(E,v,{nodeOrigin:N,nodeExtent:M,zIndexMode:H}),I?(g(),h({fitViewQueued:!1,fitViewOptions:void 0})):h({}),J?.length>0&&(O&&console.log("React Flow: trigger node changes",J),y?.(J)))},updateNodePositions:(w,y=!1)=>{let E=[],v=[],{nodeLookup:S,triggerNodeChanges:N,connection:M,updateConnection:O,onNodesChangeMiddlewareMap:I}=b();for(let[H,J]of w){let K=S.get(H),X=!!(K?.expandParent&&K?.parentId&&J?.position),G={id:H,type:"position",position:X?{x:Math.max(0,J.position.x),y:Math.max(0,J.position.y)}:J.position,dragging:y};if(K&&M.inProgress&&M.fromNode.id===K.id){let _=Nn(K,M.fromHandle,ce.Left,!0);O({...M,from:_})}X&&K.parentId&&E.push({id:H,parentId:K.parentId,rect:{...J.internals.positionAbsolute,width:J.measured.width??0,height:J.measured.height??0}}),v.push(G)}if(E.length>0){let{parentLookup:H,nodeOrigin:J}=b(),K=Hs(E,S,H,J);v.push(...K)}for(let H of I.values())v=H(v);N(v)},triggerNodeChanges:w=>{let{onNodesChange:y,setNodes:E,nodes:v,hasDefaultNodes:S,debug:N}=b();if(w?.length){if(S){let M=bp(w,v);E(M)}N&&console.log("React Flow: trigger node changes",w),y?.(w)}},triggerEdgeChanges:w=>{let{onEdgesChange:y,setEdges:E,edges:v,hasDefaultEdges:S,debug:N}=b();if(w?.length){if(S){let M=yp(w,v);E(M)}N&&console.log("React Flow: trigger edge changes",w),y?.(w)}},addSelectedNodes:w=>{let{multiSelectionActive:y,edgeLookup:E,nodeLookup:v,triggerNodeChanges:S,triggerEdgeChanges:N}=b();if(y){let M=w.map(O=>Gn(O,!0));S(M);return}S(Or(v,new Set([...w]))),N(Or(E))},addSelectedEdges:w=>{let{multiSelectionActive:y,edgeLookup:E,nodeLookup:v,triggerNodeChanges:S,triggerEdgeChanges:N}=b();if(y){let M=w.map(O=>Gn(O,!0));N(M);return}N(Or(E,new Set([...w]))),S(Or(v,new Set))},unselectNodesAndEdges:({nodes:w,edges:y}={})=>{let{edges:E,nodes:v,nodeLookup:S,triggerNodeChanges:N,triggerEdgeChanges:M}=b(),O=w||v,I=y||E,H=[];for(let K of O)K.selected&&H.push(Gn(K.id,!1));let J=[];for(let K of I)K.selected&&J.push(Gn(K.id,!1));N(H),M(J)},setMinZoom:w=>{let{panZoom:y,maxZoom:E}=b();y?.setScaleExtent([w,E]),h({minZoom:w})},setMaxZoom:w=>{let{panZoom:y,minZoom:E}=b();y?.setScaleExtent([E,w]),h({maxZoom:w})},setTranslateExtent:w=>{b().panZoom?.setTranslateExtent(w),h({translateExtent:w})},resetSelectedElements:()=>{let{edges:w,nodes:y,triggerNodeChanges:E,triggerEdgeChanges:v,elementsSelectable:S}=b();if(!S)return;let N=y.reduce((O,I)=>I.selected?[...O,Gn(I.id,!1)]:O,[]),M=w.reduce((O,I)=>I.selected?[...O,Gn(I.id,!1)]:O,[]);E(N),v(M)},setNodeExtent:w=>{let{nodes:y,nodeLookup:E,parentLookup:v,nodeOrigin:S,elevateNodesOnSelect:N,nodeExtent:M,zIndexMode:O}=b();w[0][0]===M[0][0]&&w[0][1]===M[0][1]&&w[1][0]===M[1][0]&&w[1][1]===M[1][1]||($s(y,E,v,{nodeOrigin:S,nodeExtent:w,elevateNodesOnSelect:N,checkEquality:!1,zIndexMode:O}),h({nodeExtent:w}))},panBy:w=>{let{transform:y,width:E,height:v,panZoom:S,translateExtent:N}=b();return pf({delta:w,panZoom:S,transform:y,translateExtent:N,width:E,height:v})},setCenter:async(w,y,E)=>{let{width:v,height:S,maxZoom:N,panZoom:M}=b();if(!M)return!1;let O=typeof E?.zoom<"u"?E.zoom:N;return await M.setViewport({x:v/2-w*O,y:S/2-y*O,zoom:O},{duration:E?.duration,ease:E?.ease,interpolate:E?.interpolate}),!0},cancelConnection:()=>{h({connection:{...Bl}})},updateConnection:w=>{h({connection:w})},reset:()=>h({...dp()})}},Object.is);function hc({initialNodes:e,initialEdges:n,defaultNodes:t,defaultEdges:r,initialWidth:o,initialHeight:i,initialMinZoom:s,initialMaxZoom:l,initialFitViewOptions:c,fitView:u,nodeOrigin:f,nodeExtent:m,zIndexMode:p,children:h}){let[b]=(0,B.useState)(()=>Ox({nodes:e,edges:n,defaultNodes:t,defaultEdges:r,width:o,height:i,fitView:u,minZoom:s,maxZoom:l,fitViewOptions:c,nodeOrigin:f,nodeExtent:m,zIndexMode:p}));return(0,j.jsx)(W0,{value:b,children:(0,j.jsx)(bv,{children:(0,j.jsx)(Dv,{children:h})})})}function Dx({children:e,nodes:n,edges:t,defaultNodes:r,defaultEdges:o,width:i,height:s,fitView:l,fitViewOptions:c,minZoom:u,maxZoom:f,nodeOrigin:m,nodeExtent:p,zIndexMode:h}){return(0,B.useContext)(qs)?(0,j.jsx)(j.Fragment,{children:e}):(0,j.jsx)(hc,{initialNodes:n,initialEdges:t,defaultNodes:r,defaultEdges:o,initialWidth:i,initialHeight:s,fitView:l,initialFitViewOptions:c,initialMinZoom:u,initialMaxZoom:f,nodeOrigin:m,nodeExtent:p,zIndexMode:h,children:e})}var Px={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function Rx({nodes:e,edges:n,defaultNodes:t,defaultEdges:r,className:o,nodeTypes:i,edgeTypes:s,onNodeClick:l,onEdgeClick:c,onInit:u,onMove:f,onMoveStart:m,onMoveEnd:p,onConnect:h,onConnectStart:b,onConnectEnd:g,onClickConnectStart:w,onClickConnectEnd:y,onNodeMouseEnter:E,onNodeMouseMove:v,onNodeMouseLeave:S,onNodeContextMenu:N,onNodeDoubleClick:M,onNodeDragStart:O,onNodeDrag:I,onNodeDragStop:H,onNodesDelete:J,onEdgesDelete:K,onDelete:X,onSelectionChange:G,onSelectionDragStart:_,onSelectionDrag:P,onSelectionDragStop:L,onSelectionContextMenu:z,onSelectionStart:q,onSelectionEnd:U,onBeforeDelete:Q,connectionMode:Z,connectionLineType:oe=Zt.Bezier,connectionLineStyle:he,connectionLineComponent:ie,connectionLineContainerStyle:pe,deleteKeyCode:we="Backspace",selectionKeyCode:de="Shift",selectionOnDrag:W=!1,selectionMode:te=Kn.Full,panActivationKeyCode:fe="Space",multiSelectionKeyCode:ge=Ir()?"Meta":"Control",zoomActivationKeyCode:se=Ir()?"Meta":"Control",snapToGrid:ae,snapGrid:be,onlyRenderVisibleElements:ke=!1,selectNodesOnDrag:Ne,nodesDraggable:Re,autoPanOnNodeFocus:ct,nodesConnectable:ut,nodesFocusable:ht,nodeOrigin:nt=gp,edgesFocusable:kt,edgesReconnectable:gt,elementsSelectable:Qt=!0,defaultViewport:Ve=lv,minZoom:dt=.5,maxZoom:it=2,translateExtent:St=Er,preventScrolling:Wn=!0,nodeExtent:Pr,defaultMarkerColor:qo="#b1b1b7",zoomOnScroll:Rr=!0,zoomOnPinch:Cn=!0,panOnScroll:Lr=!1,panOnScrollSpeed:$r=.5,panOnScrollMode:ze=un.Free,zoomOnDoubleClick:ia=!0,panOnDrag:Uo=!0,onPaneClick:Yo,onPaneMouseEnter:Go,onPaneMouseMove:Wo,onPaneMouseLeave:Hr,onPaneScroll:Vr,onPaneContextMenu:Xn,paneClickDistance:sa=1,nodeClickDistance:Xo=0,children:Jo,onReconnect:De,onReconnectStart:Jn,onReconnectEnd:Zo,onEdgeContextMenu:Qo,onEdgeDoubleClick:aa,onEdgeMouseEnter:zr,onEdgeMouseMove:qe,onEdgeMouseLeave:wt,reconnectRadius:ei=10,onNodesChange:Le,onEdgesChange:Br,noDragClassName:ti="nodrag",noWheelClassName:Fr="nowheel",noPanClassName:jr="nopan",fitView:Zn,fitViewOptions:Qn,connectOnClick:Kr,attributionPosition:qr,proOptions:Ur,defaultEdgeOptions:la,elevateNodesOnSelect:Yr=!0,elevateEdgesOnSelect:ca=!1,disableKeyboardA11y:Nt=!1,autoPanOnConnect:Tn,autoPanOnNodeDrag:ni,autoPanOnSelection:ri=!0,autoPanSpeed:oi,connectionRadius:ii,isValidConnection:Gr,onError:$e,style:si,id:Mn,nodeDragThreshold:ai,connectionDragThreshold:In,viewport:Bt,onViewportChange:rt,width:An,height:Ze,colorMode:Ee="light",debug:ua,onScroll:li,ariaLabelConfig:da,zIndexMode:On="basic",...fa},ci){let Wr=Mn||"1",Oe=fv(Ee),A=(0,B.useCallback)(Xr=>{Xr.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),li?.(Xr)},[li]);return(0,j.jsx)("div",{"data-testid":"rf__wrapper",...fa,onScroll:A,style:{...si,...Px},ref:ci,className:Fe(["react-flow",o,Oe]),id:Mn,role:"application",children:(0,j.jsxs)(Dx,{nodes:e,edges:n,width:An,height:Ze,fitView:Zn,fitViewOptions:Qn,minZoom:dt,maxZoom:it,nodeOrigin:nt,nodeExtent:Pr,zIndexMode:On,children:[(0,j.jsx)(dv,{nodes:e,edges:n,defaultNodes:t,defaultEdges:r,onConnect:h,onConnectStart:b,onConnectEnd:g,onClickConnectStart:w,onClickConnectEnd:y,nodesDraggable:Re,autoPanOnNodeFocus:ct,nodesConnectable:ut,nodesFocusable:ht,edgesFocusable:kt,edgesReconnectable:gt,elementsSelectable:Qt,elevateNodesOnSelect:Yr,elevateEdgesOnSelect:ca,minZoom:dt,maxZoom:it,nodeExtent:Pr,onNodesChange:Le,onEdgesChange:Br,snapToGrid:ae,snapGrid:be,connectionMode:Z,translateExtent:St,connectOnClick:Kr,defaultEdgeOptions:la,fitView:Zn,fitViewOptions:Qn,onNodesDelete:J,onEdgesDelete:K,onDelete:X,onNodeDragStart:O,onNodeDrag:I,onNodeDragStop:H,onSelectionDrag:P,onSelectionDragStart:_,onSelectionDragStop:L,onMove:f,onMoveStart:m,onMoveEnd:p,noPanClassName:jr,nodeOrigin:nt,rfId:Wr,autoPanOnConnect:Tn,autoPanOnNodeDrag:ni,autoPanSpeed:oi,onError:$e,connectionRadius:ii,isValidConnection:Gr,selectNodesOnDrag:Ne,nodeDragThreshold:ai,connectionDragThreshold:In,onBeforeDelete:Q,debug:ua,ariaLabelConfig:da,zIndexMode:On}),(0,j.jsx)(Ix,{onInit:u,onNodeClick:l,onEdgeClick:c,onNodeMouseEnter:E,onNodeMouseMove:v,onNodeMouseLeave:S,onNodeContextMenu:N,onNodeDoubleClick:M,nodeTypes:i,edgeTypes:s,connectionLineType:oe,connectionLineStyle:he,connectionLineComponent:ie,connectionLineContainerStyle:pe,selectionKeyCode:de,selectionOnDrag:W,selectionMode:te,deleteKeyCode:we,multiSelectionKeyCode:ge,panActivationKeyCode:fe,zoomActivationKeyCode:se,onlyRenderVisibleElements:ke,defaultViewport:Ve,translateExtent:St,minZoom:dt,maxZoom:it,preventScrolling:Wn,zoomOnScroll:Rr,zoomOnPinch:Cn,zoomOnDoubleClick:ia,panOnScroll:Lr,panOnScrollSpeed:$r,panOnScrollMode:ze,panOnDrag:Uo,autoPanOnSelection:ri,onPaneClick:Yo,onPaneMouseEnter:Go,onPaneMouseMove:Wo,onPaneMouseLeave:Hr,onPaneScroll:Vr,onPaneContextMenu:Xn,paneClickDistance:sa,nodeClickDistance:Xo,onSelectionContextMenu:z,onSelectionStart:q,onSelectionEnd:U,onReconnect:De,onReconnectStart:Jn,onReconnectEnd:Zo,onEdgeContextMenu:Qo,onEdgeDoubleClick:aa,onEdgeMouseEnter:zr,onEdgeMouseMove:qe,onEdgeMouseLeave:wt,reconnectRadius:ei,defaultMarkerColor:qo,noDragClassName:ti,noWheelClassName:Fr,noPanClassName:jr,rfId:Wr,disableKeyboardA11y:Nt,nodeExtent:Pr,viewport:Bt,onViewportChange:rt,nodesDraggable:Re}),(0,j.jsx)(av,{onSelectionChange:G}),Jo,(0,j.jsx)(nv,{proOptions:Ur,position:qr}),(0,j.jsx)(tv,{rfId:Wr,disableKeyboardA11y:Nt})]})})}var Up=vp(Rx);function Yp(){let e=Pe();return(0,B.useCallback)(n=>{let{domNode:t,updateNodeInternals:r}=e.getState(),o=Array.isArray(n)?n:[n],i=new Map;o.forEach(s=>{let l=t?.querySelector(`.react-flow__node[data-id="${s}"]`);l&&i.set(s,{id:s,nodeElement:l,force:!0})}),requestAnimationFrame(()=>r(i,{triggerFitView:!1}))},[])}function Gp(e){let[n,t]=(0,B.useState)(e),r=(0,B.useCallback)(o=>t(i=>bp(o,i)),[]);return[n,t,r]}function Wp(e){let[n,t]=(0,B.useState)(e),r=(0,B.useCallback)(o=>t(i=>yp(o,i)),[]);return[n,t,r]}var BT=mt.error014();function Lx({dimensions:e,lineWidth:n,variant:t,className:r}){return(0,j.jsx)("path",{strokeWidth:n,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:Fe(["react-flow__background-pattern",t,r])})}function $x({radius:e,className:n}){return(0,j.jsx)("circle",{cx:e,cy:e,r:e,className:Fe(["react-flow__background-pattern","dots",n])})}var _n;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(_n||(_n={}));var Hx={[_n.Dots]:1,[_n.Lines]:1,[_n.Cross]:6},Vx=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function Xp({id:e,variant:n=_n.Dots,gap:t=20,size:r,lineWidth:o=1,offset:i=0,color:s,bgColor:l,style:c,className:u,patternClassName:f}){let m=(0,B.useRef)(null),{transform:p,patternId:h}=Ie(Vx,He),b=r||Hx[n],g=n===_n.Dots,w=n===_n.Cross,y=Array.isArray(t)?t:[t,t],E=[y[0]*p[2]||1,y[1]*p[2]||1],v=b*p[2],S=Array.isArray(i)?i:[i,i],N=w?[v,v]:E,M=[S[0]*p[2]+N[0]/2,S[1]*p[2]+N[1]/2],O=`${h}${e||""}`;return(0,j.jsxs)("svg",{className:Fe(["react-flow__background",u]),style:{...c,...Ys,"--xy-background-color-props":l,"--xy-background-pattern-color-props":s},ref:m,"data-testid":"rf__background",children:[(0,j.jsx)("pattern",{id:O,x:p[0]%E[0],y:p[1]%E[1],width:E[0],height:E[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${M[0]},-${M[1]})`,children:g?(0,j.jsx)($x,{radius:v/2,className:f}):(0,j.jsx)(Lx,{dimensions:N,lineWidth:o,variant:n,className:f})}),(0,j.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${O})`})]})}Xp.displayName="Background";var Jp=(0,B.memo)(Xp);function zx(){return(0,j.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,j.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function Bx(){return(0,j.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,j.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function Fx(){return(0,j.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,j.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function jx(){return(0,j.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,j.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function Kx(){return(0,j.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,j.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function js({children:e,className:n,...t}){return(0,j.jsx)("button",{type:"button",className:Fe(["react-flow__controls-button",n]),...t,children:e})}var qx=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function Zp({style:e,showZoom:n=!0,showFitView:t=!0,showInteractive:r=!0,fitViewOptions:o,onZoomIn:i,onZoomOut:s,onFitView:l,onInteractiveChange:c,className:u,children:f,position:m="bottom-left",orientation:p="vertical","aria-label":h}){let b=Pe(),{isInteractive:g,minZoomReached:w,maxZoomReached:y,ariaLabelConfig:E}=Ie(qx,He),{zoomIn:v,zoomOut:S,fitView:N}=Bo(),M=()=>{v(),i?.()},O=()=>{S(),s?.()},I=()=>{N(o),l?.()},H=()=>{b.setState({nodesDraggable:!g,nodesConnectable:!g,elementsSelectable:!g}),c?.(!g)};return(0,j.jsxs)(Us,{className:Fe(["react-flow__controls",p==="horizontal"?"horizontal":"vertical",u]),position:m,style:e,"data-testid":"rf__controls","aria-label":h??E["controls.ariaLabel"],children:[n&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(js,{onClick:M,className:"react-flow__controls-zoomin",title:E["controls.zoomIn.ariaLabel"],"aria-label":E["controls.zoomIn.ariaLabel"],disabled:y,children:(0,j.jsx)(zx,{})}),(0,j.jsx)(js,{onClick:O,className:"react-flow__controls-zoomout",title:E["controls.zoomOut.ariaLabel"],"aria-label":E["controls.zoomOut.ariaLabel"],disabled:w,children:(0,j.jsx)(Bx,{})})]}),t&&(0,j.jsx)(js,{className:"react-flow__controls-fitview",onClick:I,title:E["controls.fitView.ariaLabel"],"aria-label":E["controls.fitView.ariaLabel"],children:(0,j.jsx)(Fx,{})}),r&&(0,j.jsx)(js,{className:"react-flow__controls-interactive",onClick:H,title:E["controls.interactive.ariaLabel"],"aria-label":E["controls.interactive.ariaLabel"],children:g?(0,j.jsx)(Kx,{}):(0,j.jsx)(jx,{})}),f]})}Zp.displayName="Controls";var Qp=(0,B.memo)(Zp);function Ux({id:e,x:n,y:t,width:r,height:o,style:i,color:s,strokeColor:l,strokeWidth:c,className:u,borderRadius:f,shapeRendering:m,selected:p,onClick:h}){let{background:b,backgroundColor:g}=i||{},w=s||b||g;return(0,j.jsx)("rect",{className:Fe(["react-flow__minimap-node",{selected:p},u]),x:n,y:t,rx:f,ry:f,width:r,height:o,style:{fill:w,stroke:l,strokeWidth:c},shapeRendering:m,onClick:h?y=>h(y,e):void 0})}var Yx=(0,B.memo)(Ux),Gx=e=>e.nodes.map(n=>n.id),dc=e=>e instanceof Function?e:()=>e;function Wx({nodeStrokeColor:e,nodeColor:n,nodeClassName:t="",nodeBorderRadius:r=5,nodeStrokeWidth:o,nodeComponent:i=Yx,onClick:s}){let l=Ie(Gx,He),c=dc(n),u=dc(e),f=dc(t),m=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,j.jsx)(j.Fragment,{children:l.map(p=>(0,j.jsx)(Jx,{id:p,nodeColorFunc:c,nodeStrokeColorFunc:u,nodeClassNameFunc:f,nodeBorderRadius:r,nodeStrokeWidth:o,NodeComponent:i,onClick:s,shapeRendering:m},p))})}function Xx({id:e,nodeColorFunc:n,nodeStrokeColorFunc:t,nodeClassNameFunc:r,nodeBorderRadius:o,nodeStrokeWidth:i,shapeRendering:s,NodeComponent:l,onClick:c}){let{node:u,x:f,y:m,width:p,height:h}=Ie(b=>{let g=b.nodeLookup.get(e);if(!g)return{node:void 0,x:0,y:0,width:0,height:0};let w=g.internals.userNode,{x:y,y:E}=g.internals.positionAbsolute,{width:v,height:S}=xt(w);return{node:w,x:y,y:E,width:v,height:S}},He);return!u||u.hidden||!Wl(u)?null:(0,j.jsx)(l,{x:f,y:m,width:p,height:h,style:u.style,selected:!!u.selected,className:r(u),color:n(u),borderRadius:o,strokeColor:t(u),strokeWidth:i,shapeRendering:s,onClick:c,id:u.id})}var Jx=(0,B.memo)(Xx),Zx=(0,B.memo)(Wx),Qx=200,ek=150,tk=e=>!e.hidden,nk=e=>{let n={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},t=!1;for(let r of e.nodeLookup.values())if(!r.hidden){t=!0;break}return{viewBB:n,boundingRect:t?Ul(_r(e.nodeLookup,{filter:tk}),n):n,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},fp=(e,n)=>e.x===n.x&&e.y===n.y&&e.width===n.width&&e.height===n.height,rk=(e,n)=>fp(e.viewBB,n.viewBB)&&fp(e.boundingRect,n.boundingRect)&&e.rfId===n.rfId&&e.panZoom===n.panZoom&&e.translateExtent===n.translateExtent&&e.flowWidth===n.flowWidth&&e.flowHeight===n.flowHeight&&e.ariaLabelConfig===n.ariaLabelConfig,ok="react-flow__minimap-desc";function em({style:e,className:n,nodeStrokeColor:t,nodeColor:r,nodeClassName:o="",nodeBorderRadius:i=5,nodeStrokeWidth:s,nodeComponent:l,bgColor:c,maskColor:u,maskStrokeColor:f,maskStrokeWidth:m,position:p="bottom-right",onClick:h,onNodeClick:b,pannable:g=!1,zoomable:w=!1,ariaLabel:y,inversePan:E,zoomStep:v=1,offsetScale:S=5}){let N=Pe(),M=(0,B.useRef)(null),{boundingRect:O,panZoom:I,viewBB:H,rfId:J,translateExtent:K,flowWidth:X,flowHeight:G,ariaLabelConfig:_}=Ie(nk,rk),P=e?.width??Qx,L=e?.height??ek,z=O.width/P,q=O.height/L,U=Math.max(z,q),Q=U*P,Z=U*L,oe=S*U,he=O.x-(Q-O.width)/2-oe,ie=O.y-(Z-O.height)/2-oe,pe=Q+oe*2,we=Z+oe*2,de=`${ok}-${J}`,W=(0,B.useRef)(0),te=(0,B.useRef)();W.current=U,(0,B.useEffect)(()=>{let be=N.getState().panZoom;if(M.current&&be)return te.current=vf({domNode:M.current,panZoom:be,getTransform:()=>N.getState().transform,getViewScale:()=>W.current}),()=>{te.current?.destroy()}},[I]),(0,B.useEffect)(()=>{te.current?.update({translateExtent:K,width:X,height:G,inversePan:E,pannable:g,zoomStep:v,zoomable:w})},[g,w,E,v,K,X,G]);let fe=h?be=>{let[ke,Ne]=te.current?.pointer(be)||[0,0];h(be,{x:ke,y:Ne})}:void 0,ge=(0,B.useCallback)((be,ke)=>{let Ne=N.getState().nodeLookup.get(ke).internals.userNode;b?.(be,Ne)},[b]),se=b?ge:void 0,ae=y??_["minimap.ariaLabel"];return(0,j.jsx)(Us,{position:p,style:{...e,"--xy-minimap-background-color-props":typeof c=="string"?c:void 0,"--xy-minimap-mask-background-color-props":typeof u=="string"?u:void 0,"--xy-minimap-mask-stroke-color-props":typeof f=="string"?f:void 0,"--xy-minimap-mask-stroke-width-props":typeof m=="number"?m*U:void 0,"--xy-minimap-node-background-color-props":typeof r=="string"?r:void 0,"--xy-minimap-node-stroke-color-props":typeof t=="string"?t:void 0,"--xy-minimap-node-stroke-width-props":typeof s=="number"?s:void 0},className:Fe(["react-flow__minimap",n]),"data-testid":"rf__minimap",children:(0,j.jsxs)("svg",{width:P,height:L,viewBox:`${he} ${ie} ${pe} ${we}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":de,ref:M,onClick:fe,children:[ae&&(0,j.jsx)("title",{id:de,children:ae}),(0,j.jsx)(Zx,{onClick:se,nodeColor:r,nodeStrokeColor:t,nodeBorderRadius:i,nodeClassName:o,nodeStrokeWidth:s,nodeComponent:l}),(0,j.jsx)("path",{className:"react-flow__minimap-mask",d:`M${he-oe},${ie-oe}h${pe+oe*2}v${we+oe*2}h${-pe-oe*2}z
        M${H.x},${H.y}h${H.width}v${H.height}h${-H.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}em.displayName="MiniMap";var FT=(0,B.memo)(em),ik=e=>n=>e?`${Math.max(1/n.transform[2],1)}`:void 0,sk={[En.Line]:"right",[En.Handle]:"bottom-right"};function ak({nodeId:e,position:n,variant:t=En.Handle,className:r,style:o=void 0,children:i,color:s,minWidth:l=10,minHeight:c=10,maxWidth:u=Number.MAX_VALUE,maxHeight:f=Number.MAX_VALUE,keepAspectRatio:m=!1,resizeDirection:p,autoScale:h=!0,shouldResize:b,onResizeStart:g,onResize:w,onResizeEnd:y}){let E=Ep(),v=typeof e=="string"?e:E,S=Pe(),N=(0,B.useRef)(null),M=t===En.Handle,O=Ie((0,B.useCallback)(ik(M&&h),[M,h]),He),I=(0,B.useRef)(null),H=n??sk[t];(0,B.useEffect)(()=>{if(!(!N.current||!v))return I.current||(I.current=Ef({domNode:N.current,nodeId:v,getStoreItems:()=>{let{nodeLookup:K,transform:X,snapGrid:G,snapToGrid:_,nodeOrigin:P,domNode:L}=S.getState();return{nodeLookup:K,transform:X,snapGrid:G,snapToGrid:_,nodeOrigin:P,paneDomNode:L}},onChange:(K,X)=>{let{triggerNodeChanges:G,nodeLookup:_,parentLookup:P,nodeOrigin:L}=S.getState(),z=[],q={x:K.x,y:K.y},U=_.get(v);if(U&&U.expandParent&&U.parentId){let Q=U.origin??L,Z=K.width??U.measured.width??0,oe=K.height??U.measured.height??0,he={id:U.id,parentId:U.parentId,rect:{width:Z,height:oe,...Xl({x:K.x??U.position.x,y:K.y??U.position.y},{width:Z,height:oe},U.parentId,_,Q)}},ie=Hs([he],_,P,L);z.push(...ie),q.x=K.x?Math.max(Q[0]*Z,K.x):void 0,q.y=K.y?Math.max(Q[1]*oe,K.y):void 0}if(q.x!==void 0&&q.y!==void 0){let Q={id:v,type:"position",position:{...q}};z.push(Q)}if(K.width!==void 0&&K.height!==void 0){let Z={id:v,type:"dimensions",resizing:!0,setAttributes:p?p==="horizontal"?"width":"height":!0,dimensions:{width:K.width,height:K.height}};z.push(Z)}for(let Q of X){let Z={...Q,type:"position"};z.push(Z)}G(z)},onEnd:({width:K,height:X})=>{let G={id:v,type:"dimensions",resizing:!1,dimensions:{width:K,height:X}};S.getState().triggerNodeChanges([G])}})),I.current.update({controlPosition:H,boundaries:{minWidth:l,minHeight:c,maxWidth:u,maxHeight:f},keepAspectRatio:m,resizeDirection:p,onResizeStart:g,onResize:w,onResizeEnd:y,shouldResize:b}),()=>{I.current?.destroy()}},[H,l,c,u,f,m,g,w,y,b]);let J=H.split("-");return(0,j.jsx)("div",{className:Fe(["react-flow__resize-control","nodrag",...J,t,r]),ref:N,style:{...o,scale:O,...s&&{[M?"backgroundColor":"borderColor"]:s}},children:i})}var jT=(0,B.memo)(ak);var tm=`/* this gets exported as style.css and can be used for the default theming */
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
`;var nm=`/* DSH Workflow Canvas \u2014 client styles. Colors come from DSH theme tokens (--dsw-alias-*). */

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
`;var rm=["start","end","answer","llm","template-transform","if-else","variable-assigner","code","http","agent","tool","iteration","question-classifier","parameter-extractor","variable-aggregator","document-extractor","list-operator","knowledge-retrieval"],om=["equals","notEquals","contains","notContains","startsWith","endsWith","isEmpty","isNotEmpty","gt","lt","gte","lte"],im=["system","user","assistant"];var sm=["string","number","boolean","array[string]","array[number]","array[object]","array[boolean]"];var am=["string","number","boolean","file"],Fo=["contains","not contains","start with","end with","is","is not","empty","not empty","in","not in"],Ws=["=","\u2260","<",">","\u2265","\u2264"],GT=[...Fo,...Ws],Xs=["name","type","extension","mime_type","url","related_id","transfer_method","size"],lm=["name","extension","mime_type","url","related_id"],gc=["type","transfer_method"],wc=["any","string","number","integer","secret","boolean","object","file","array","array[string]","array[number]","array[object]","array[boolean]","array[file]","array[any]"],cm=50,bc=20,um=["llm","http","code","agent","tool"],yc=["llm","template-transform","variable-assigner","code","http","agent","tool","parameter-extractor","variable-aggregator","document-extractor","list-operator","knowledge-retrieval"],dm=["terminated","continue-on-error","remove-abnormal-output"];var vc=100,fm=["string","number","boolean","object","array[string]","array[number]","array[boolean]","array[object]","array[file]"],zt={maxRetries:3,retryIntervalMs:1e3,backoffMultiplier:2,backoffMaxIntervalMs:1e4},pm=["string","number","integer","boolean","object","file","array[string]","array[number]","array[object]","array[boolean]","array[file]"],mm=["GET","POST","PUT","PATCH","DELETE","HEAD"],uk="0.2.0";function Js(e){if(Array.isArray(e.promptMessages)&&e.promptMessages.length>0)return e.promptMessages.map(r=>({role:r.role,text:r.text,...r.editionType?{editionType:r.editionType}:{},...r.jinja2Text!==void 0?{jinja2Text:r.jinja2Text}:{}}));let n=[];typeof e.systemPrompt=="string"&&e.systemPrompt.trim()!==""&&n.push({role:"system",text:e.systemPrompt});let t=typeof e.prompt=="string"&&e.prompt.trim()!==""?e.prompt:"{{input}}";return n.push({role:"user",text:t}),n}function hm(e){if(typeof e!="string"||e.trim()==="")return[];try{let n=JSON.parse(e);if(n===null||typeof n!="object"||Array.isArray(n))return[];let t=n.properties;return t===null||typeof t!="object"||Array.isArray(t)?[]:Object.keys(t).slice(0,50)}catch{return[]}}function gm(){return{version:uk,kind:"app",app:{mode:"workflow",name:"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:[{id:"start_1",type:"start",position:{x:70,y:190},data:{kind:"start",title:"\u5F00\u59CB",input:"\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E Dify \u4E0E DSH \u7684\u5173\u7CFB\u3002"}},{id:"llm_1",type:"llm",position:{x:390,y:170},data:{kind:"llm",title:"LLM",systemPrompt:"\u4F60\u662F\u4E00\u540D\u4E25\u8C28\u3001\u7B80\u6D01\u7684\u6280\u672F\u52A9\u624B\u3002",prompt:"\u8BF7\u56DE\u7B54\uFF1A{{input}}"}},{id:"end_1",type:"end",position:{x:720,y:190},data:{kind:"end",title:"\u8F93\u51FA"}}],edges:[{id:"edge-start-llm",source:"start_1",target:"llm_1",sourceHandle:"out",targetHandle:"in"},{id:"edge-llm-end",source:"llm_1",target:"end_1",sourceHandle:"out",targetHandle:"in"}]}}}}function xc(e){return e==="llm"||e==="agent"||e==="tool"?[{key:"text",type:"string",value:""}]:e==="http"?[{key:"text",type:"string",value:""},{key:"status",type:"number",value:"0"},{key:"headers",type:"object",value:"{}"}]:[]}var a=require("react/jsx-runtime"),jo="workflowCanvas",Sc="workflow-canvas",ym="application/workflow-canvas-node",vm=JSON.stringify({type:"object",properties:{result:{type:"string",description:"Model result"}},required:["result"],additionalProperties:!1},null,2),xm=um,dk=fm.filter(e=>e!=="array[file]");function Zs(e,n,t,r){let o=Number(e);return e.trim()===""||!Number.isFinite(o)?r:Math.min(t,Math.max(n,Math.round(o)))}function km(e,n,t,r){let o=Number(e);return e.trim()===""||!Number.isFinite(o)?r:Math.min(t,Math.max(n,o))}var fk=/^[A-Za-z_][A-Za-z0-9_]*$/;function dn(e,n,t="MODEL_VAR"){let r=e.replace(/[^A-Za-z0-9_]/g,"_").trim().slice(0,80);r===""&&(r=t),/^[0-9]/.test(r)&&(r=`_${r}`.slice(0,80)),(r===""||!fk.test(r))&&(r=t);let o=r,i=2;for(;n.has(o);)o=`${r}_${i}`,i+=1;return o}function Sm({value:e,onChange:n,ariaLabel:t,placeholder:r}){let o=e.join(`
`),[i,s]=(0,$.useState)(o),l=(0,$.useRef)(o);return(0,$.useEffect)(()=>{o!==l.current&&(l.current=o,s(o))},[o]),(0,a.jsx)("textarea",{value:i,onChange:u=>s(u.target.value),onBlur:()=>{let u=Array.from(new Set(i.split(/[\n,，]/).map(m=>m.trim()).filter(m=>m!==""))).slice(0,50),f=u.join(`
`);s(f),f!==l.current&&(l.current=f,n(u))},rows:2,"aria-label":t,placeholder:r,spellCheck:!1})}function Nc(e,n=""){return e==="string"?Fo:e==="number"?Ws:e==="boolean"?["is","is not"]:gc.includes(n)?["in","not in"]:n==="size"?Ws:lm.includes(n)||n===""?Fo:Fo}function kc(e){let n=e==="file"?"name":"";return{key:n,operator:Nc(e,n)[0],value:e==="boolean"?"false":""}}function pk(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}var mk=/\{\{\s*#\s*context\s*#\s*\}\}/;function hk(e,n,t){let r=/(\{\{[\s\S]*?\}\}|\{%[\s\S]*?%\}|\{#[\s\S]*?#\})/g,o=new RegExp(`\\b${pk(n)}\\b`,"g");return e.replace(r,i=>i.replace(o,t))}var Cm=(0,$.createContext)({}),Ec={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"\u4FDD\u5B58","toolbar.run":"\u8FD0\u884C","toolbar.stop":"\u505C\u6B62","toolbar.monitor":"\u76D1\u63A7","toolbar.knowledge":"\u77E5\u8BC6\u5E93","toolbar.modelVars":"\u6A21\u578B\u53D8\u91CF","toolbar.modelVarsTitle":"\u5DE5\u4F5C\u6D41\u73AF\u5883\u53D8\u91CF\uFF08LLM \u7C7B\u578B\uFF09","toolbar.reload":"\u91CD\u65B0\u52A0\u8F7D","toolbar.untitled":"\u65B0\u5DE5\u4F5C\u6D41","toolbar.dirty":"\u672A\u4FDD\u5B58","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.default":"\u9ED8\u8BA4\u6A21\u677F","toolbar.apps":"\u5DE5\u4F5C\u6D41","toolbar.new":"\u65B0\u5EFA","toolbar.duplicate":"\u590D\u5236","toolbar.duplicateConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u5C06\u590D\u5236\u5DF2\u4FDD\u5B58\u7248\u672C\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F","toolbar.delete":"\u5220\u9664","toolbar.undo":"\u64A4\u9500","toolbar.redo":"\u91CD\u505A","toolbar.deleteConfirm":"\u786E\u5B9A\u5220\u9664\u5F53\u524D\u5DE5\u4F5C\u6D41\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","toolbar.switchConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u5207\u6362\u5DE5\u4F5C\u6D41\uFF1F","toolbar.import":"\u5BFC\u5165 DSL","toolbar.export":"\u5BFC\u51FA DSL","toolbar.importConfirm":"\u5BFC\u5165 Dify DSL \u4F1A\u66FF\u6362\u5F53\u524D\u753B\u5E03\u5185\u5BB9\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5C06\u4E22\u5931\u3002","toolbar.imported":"\u5DF2\u5BFC\u5165 Dify DSL\uFF08\u5C1A\u672A\u4FDD\u5B58\uFF09","toolbar.exported":"\u5DF2\u5BFC\u51FA Dify DSL","toolbar.loading":"\u52A0\u8F7D\u4E2D\u2026","palette.title":"\u8282\u70B9","palette.start":"\u5F00\u59CB","palette.llm":"LLM","palette.agent":"Agent","palette.tool":"\u5DE5\u5177","palette.iteration":"\u8FED\u4EE3","palette.questionClassifier":"\u95EE\u9898\u5206\u7C7B\u5668","palette.parameterExtractor":"\u53C2\u6570\u63D0\u53D6\u5668","palette.aggregator":"\u53D8\u91CF\u805A\u5408\u5668","palette.documentExtractor":"\u6587\u6863\u63D0\u53D6\u5668","palette.listOperator":"\u5217\u8868\u64CD\u4F5C\u7B26","palette.end":"\u8F93\u51FA","palette.answer":"\u56DE\u7B54","palette.startDesc":"\u5DE5\u4F5C\u6D41\u5165\u53E3\u4E0E\u7528\u6237\u8F93\u5165","palette.llmDesc":"\u8C03\u7528 DSH \u6A21\u578B","palette.questionClassifierDesc":"\u7528 LLM \u5C06\u8F93\u5165\u5206\u5230\u9884\u8BBE\u7C7B\u522B","palette.parameterExtractorDesc":"\u4ECE\u8F93\u5165\u4E2D\u63D0\u53D6\u7ED3\u6784\u5316\u53C2\u6570","palette.aggregatorDesc":"\u6309\u987A\u5E8F\u9009\u62E9\u7B2C\u4E00\u4E2A\u53EF\u7528\u53D8\u91CF\uFF0C\u5408\u5E76\u5206\u652F\u7ED3\u679C","palette.documentExtractorDesc":"\u4ECE\u672C\u5730\u6587\u672C/PDF/Office \u6587\u6863\u63D0\u53D6\u6587\u672C","palette.listOperatorDesc":"\u8FC7\u6EE4\u3001\u63D0\u53D6\u3001\u6392\u5E8F\u6216\u622A\u53D6\u6570\u7EC4","palette.endDesc":"\u5C06\u5DE5\u4F5C\u6D41\u7ED3\u679C\u8FD4\u56DE\u7ED9\u8C03\u7528\u8005","palette.answerDesc":"\u7EC8\u7AEF\u8F93\u51FA\u56DE\u7B54\u6587\u672C\uFF08Chatflow \u98CE\u683C\uFF09","palette.hint":"\u70B9\u51FB\u6216\u62D6\u62FD\u8282\u70B9\u5230\u753B\u5E03\uFF0C\u62D6\u62FD\u5706\u70B9\u8FDE\u7EBF\u3002\u9009\u4E2D\u8282\u70B9\u540E\u5728\u53F3\u4FA7\u7F16\u8F91\u3002","palette.clickHint":"\u70B9\u51FB\u6DFB\u52A0\u6216\u62D6\u62FD\u5230\u753B\u5E03","inspector.title":"\u8282\u70B9\u5C5E\u6027","inspector.empty":"\u9009\u62E9\u753B\u5E03\u4E0A\u7684\u8282\u70B9\u4EE5\u7F16\u8F91\u5C5E\u6027\u3002\u4E5F\u53EF\u4EE5\u7528 Backspace / Delete \u5220\u9664\u9009\u4E2D\u7684\u8282\u70B9\u6216\u8FDE\u7EBF\u3002","inspector.titleField":"\u8282\u70B9\u540D\u79F0","inspector.input":"\u7528\u6237\u8F93\u5165","inspector.systemPrompt":"System Prompt\uFF08\u53EF\u9009\uFF09","inspector.prompt":"Prompt \u6A21\u677F","inspector.promptHint":"\u4F7F\u7528 {{input}} \u5F15\u7528\u4E0A\u6E38\u8F93\u51FA\u7684\u6587\u672C\u3002","inspector.promptMessages":"\u63D0\u793A\u6D88\u606F","inspector.promptMessagesHint":"\u6BCF\u6761\u6D88\u606F\u90FD\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u7CFB\u7EDF\u6D88\u606F\u901A\u5E38\u653E\u5728\u6700\u524D\u9762\u3002","inspector.jinja2":"Jinja2","inspector.jinja2ToggleTitle":"\u5207\u6362\u6B64\u6D88\u606F\u7684\u6A21\u677F\u6A21\u5F0F\uFF08\u666E\u901A\u6587\u672C / Jinja2\uFF09","inspector.jinja2ModeHint":"Jinja2 \u6A21\u677F\uFF08Nunjucks \u65B9\u8A00\uFF09\u4F7F\u7528\u6620\u5C04\u7684\u8F93\u5165\u53D8\u91CF\uFF1B\u5F00\u542F\u540E\u672C\u6D88\u606F\u6539\u7528 Jinja2 \u6E32\u67D3\u3002","inspector.jinja2Placeholder":"\u4F8B\u5982\uFF1A{% for item in items %}{{ loop.index }}. {{ item }}{% endfor %}","inspector.jinja2Vars":"Jinja2 \u8F93\u5165\u53D8\u91CF","inspector.jinja2VarsHint":"\u628A\u5DE5\u4F5C\u6D41\u4E2D\u7684\u503C\u6620\u5C04\u4E3A Jinja2 \u53D8\u91CF\uFF0C\u6A21\u677F\u7528 {{ name }} \u5F15\u7528\u3002\u503C\u9700\u662F\u5355\u4E2A\u5F15\u7528\uFF08\u5982 {{input}} \u6216 {{#nodes.<id>.<field>#}}\uFF09\uFF1BJSON \u6570\u7EC4/\u5BF9\u8C61\u4F1A\u81EA\u52A8\u89E3\u6790\u3002\u6A21\u677F\u53EA\u80FD\u770B\u5230\u8FD9\u4E9B\u6620\u5C04\u53D8\u91CF\uFF08\u4E0D\u76F4\u63A5\u63D0\u4F9B input/nodes/vars\uFF09\uFF1B\u91CD\u547D\u540D\u53D8\u91CF\u4F1A\u540C\u6B65\u66FF\u6362\u6A21\u677F\u4E2D\u7684\u53D8\u91CF\u540D\u3002","inspector.jinja2VarName":"\u53D8\u91CF\u540D","inspector.jinja2VarValue":"\u5F15\u7528","inspector.jinja2VarNamePlaceholder":"\u4F8B\u5982 items","inspector.jinja2VarValuePlaceholder":"\u4F8B\u5982 {{input}}","inspector.jinja2AddVar":"+ \u6DFB\u52A0\u8F93\u5165\u53D8\u91CF","inspector.jinja2RemoveVar":"\u5220\u9664","inspector.jinja2NoVars":"\u5C1A\u672A\u6620\u5C04\u8F93\u5165\u53D8\u91CF\uFF1B\u6A21\u677F\u53EA\u80FD\u4F7F\u7528\u5E38\u91CF\u3002","inspector.context":"\u4E0A\u4E0B\u6587","inspector.contextEnabled":"\u542F\u7528\u4E0A\u4E0B\u6587\u53D8\u91CF","inspector.contextVariable":"\u4E0A\u4E0B\u6587\u53D8\u91CF","inspector.contextPlaceholder":"\u4F8B\u5982 {{#nodes.knowledge_1.result#}}","inspector.contextHint":"\u9009\u62E9\u4E00\u4E2A\u4E0A\u6E38\u53D8\u91CF\u4F5C\u4E3A\u4E0A\u4E0B\u6587\uFF08\u5982\u77E5\u8BC6\u68C0\u7D22\u7684 result/text\uFF09\uFF1B\u666E\u901A\u63D0\u793A\u6D88\u606F\u4E2D\u7684 {{#context#}} \u4F1A\u88AB\u66FF\u6362\u4E3A\u8BE5\u503C\u3002Jinja2 \u6D88\u606F\u4E0D\u4F1A\u81EA\u52A8\u66FF\u6362\uFF0C\u8BF7\u5728\u8F93\u5165\u53D8\u91CF\u4E2D\u663E\u5F0F\u6620\u5C04\u3002","inspector.contextInsert":"\u5728\u6700\u540E\u4E00\u6761\u666E\u901A\u7528\u6237\u6D88\u606F\u4E2D\u63D2\u5165 {{#context#}}","inspector.contextNotUsed":"\u5DF2\u542F\u7528\u4E0A\u4E0B\u6587\uFF0C\u4F46\u666E\u901A\u63D0\u793A\u6D88\u606F\u4E2D\u6CA1\u6709 {{#context#}}\uFF1B\u4E0A\u4E0B\u6587\u4E0D\u4F1A\u8FDB\u5165\u63D0\u793A\u8BCD\uFF0C\u5F15\u7528\u6765\u6E90\u4ECD\u4F1A\u8F93\u51FA\u3002","inspector.contextPlaceholderDisabled":"\u63D0\u793A\u8BCD\u5305\u542B {{#context#}}\uFF0C\u4F46\u4E0A\u4E0B\u6587\u672A\u542F\u7528\uFF1B\u6E32\u67D3\u65F6\u4F1A\u66FF\u6362\u4E3A\u7A7A\u6587\u672C\u3002","inspector.contextMissingVariable":"\u5DF2\u542F\u7528\u4E0A\u4E0B\u6587\uFF0C\u4F46\u672A\u586B\u5199\u53D8\u91CF\uFF1B\u5C06\u6309\u7A7A\u4E0A\u4E0B\u6587\u6E32\u67D3\u3002","inspector.contextCitationsHint":"\u82E5\u4E0A\u4E0B\u6587\u5F15\u7528\u77E5\u8BC6\u68C0\u7D22\u8282\u70B9\uFF0C\u5176 sources \u4F1A\u5199\u5165 LLM \u7684 citations \u5B57\u6BB5\uFF0C\u5E76\u5728\u8FD0\u884C\u7ED3\u679C\u4E2D\u663E\u793A\u5F15\u7528\u6765\u6E90\u3002","inspector.vision":"\u89C6\u89C9\uFF08\u56FE\u7247\u8F93\u5165\uFF09","inspector.visionEnabled":"\u542F\u7528\u56FE\u7247\u8F93\u5165\uFF08\u89C6\u89C9\uFF09","inspector.visionPaths":"\u672C\u5730\u56FE\u7247\u8DEF\u5F84\uFF08\u6BCF\u884C\u4E00\u4E2A\uFF09","inspector.visionPlaceholder":"\u4F8B\u5982 C:\\images\\chart.png","inspector.visionHint":"\u8FD0\u884C\u65F6\u8BFB\u53D6\u672C\u5730\u56FE\u7247\u5E76\u4F5C\u4E3A DSH \u56FE\u7247\u5185\u5BB9\u53D1\u9001\uFF1B\u652F\u6301 PNG/JPEG/WebP/GIF\uFF0C\u6700\u591A 8 \u5F20\u3002Dify \u6587\u4EF6\u53D8\u91CF\u4E0D\u8FC1\u79FB\uFF0C\u8FD9\u91CC\u4F7F\u7528\u672C\u5730\u8DEF\u5F84\uFF1B\u6587\u672C\u6A21\u578B\u4F1A\u7531 DSH \u81EA\u52A8\u964D\u7EA7\u4E3A\u5360\u4F4D\u6587\u672C\u3002","inspector.visionEmpty":"\u5DF2\u542F\u7528\u56FE\u7247\u8F93\u5165\uFF0C\u4F46\u672A\u586B\u5199\u56FE\u7247\u8DEF\u5F84\uFF1B\u672C\u6B21\u8FD0\u884C\u4E0D\u4F1A\u53D1\u9001\u56FE\u7247\u3002","inspector.visionDetail":"\u56FE\u7247\u7EC6\u8282","inspector.visionDetailHigh":"\u9AD8","inspector.visionDetailLow":"\u4F4E","inspector.visionDetailHint":"Dify \u517C\u5BB9\u5B57\u6BB5\uFF1B\u5F53\u524D DSH \u7531\u9644\u4EF6\u670D\u52A1\u81EA\u52A8\u5904\u7406\u8BF7\u6C42\u5C3A\u5BF8\uFF0C\u4E0D\u6539\u53D8\u8FD0\u884C\u65F6\u884C\u4E3A\u3002","inspector.messageRole":"\u6D88\u606F\u89D2\u8272","inspector.roleSystem":"\u7CFB\u7EDF","inspector.roleUser":"\u7528\u6237","inspector.roleAssistant":"\u52A9\u624B","inspector.addMessage":"+ \u6DFB\u52A0\u6D88\u606F","inspector.addSystem":"+ \u7CFB\u7EDF","inspector.addUser":"+ \u7528\u6237","inspector.addAssistant":"+ \u52A9\u624B","inspector.moveMessageUp":"\u4E0A\u79FB","inspector.moveMessageDown":"\u4E0B\u79FB","inspector.removeMessage":"\u5220\u9664","inspector.model":"\u6A21\u578B","inspector.modelDefault":"DSH \u9ED8\u8BA4\u6A21\u578B","inspector.modelNone":"\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u6A21\u578B","inspector.endHint":"\u300C\u8F93\u51FA\u300D\u8282\u70B9\u5C06\u914D\u7F6E\u7684\u53D8\u91CF\u5199\u5165\u7ED3\u679C outputs\uFF1B\u672A\u914D\u7F6E\u53D8\u91CF\u65F6\u900F\u4F20\u4E0A\u6E38\u6587\u672C\u3002","inspector.outputs":"\u8F93\u51FA\u53D8\u91CF","inspector.outputsHint":"\u914D\u7F6E\u540E\u8FD0\u884C\u7ED3\u679C\u7684 outputs \u4F1A\u5305\u542B\u8FD9\u4E9B\u952E\uFF1B\u53D8\u91CF\u540D\u5FC5\u987B\u5728\u6574\u4E2A\u5DE5\u4F5C\u6D41\u5185\u552F\u4E00\u3002\u7559\u7A7A\u65F6\u4FDD\u6301\u65E7\u7248\u884C\u4E3A\uFF0C\u76F4\u63A5\u900F\u4F20\u4E0A\u6E38\u6587\u672C\u3002","inspector.outputVariableName":"\u53D8\u91CF\u540D","inspector.outputVariableValue":"\u6570\u636E\u6765\u6E90","inspector.outputVariableType":"\u7C7B\u578B","inspector.outputAddVariable":"+ \u6DFB\u52A0\u8F93\u51FA\u53D8\u91CF","inspector.outputRemoveVariable":"\u5220\u9664","inspector.outputMoveUp":"\u4E0A\u79FB","inspector.outputMoveDown":"\u4E0B\u79FB","inspector.outputEmpty":"\u5C1A\u672A\u914D\u7F6E\u8F93\u51FA\u53D8\u91CF\uFF1B\u8FD0\u884C\u65F6\u900F\u4F20\u4E0A\u6E38\u6587\u672C\u3002","inspector.classifierHint":"\u8FD0\u884C\u65F6\u8C03\u7528\u6A21\u578B\uFF0C\u4ECE\u4E0B\u5217\u5206\u7C7B\u4E2D\u9009\u62E9\u4E00\u4E2A\u5E76\u53EA\u8D70\u8BE5\u5206\u7C7B\u7684\u51FA\u7EBF\u3002\u4E0B\u6E38\u8F93\u5165\u4E3A class_name\uFF1B\u53EF\u7528\u53D8\u91CF\uFF1Aclass_name\u3001class_label\u3001class_id\u3001usage\u3002\u6BCF\u4E2A\u5206\u7C7B\u90FD\u8981\u8FDE\u63A5\u4E00\u6761\u51FA\u7EBF\uFF0C\u672A\u8FDE\u63A5\u65F6\u547D\u4E2D\u4F1A\u62A5\u9519\u3002","inspector.classifierQuery":"\u8F93\u5165\u53D8\u91CF","inspector.classifierQueryHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.classifierInstruction":"\u5206\u7C7B\u6307\u4EE4\uFF08\u53EF\u9009\uFF09","inspector.classifierInstructionHint":"\u8865\u5145\u5224\u65AD\u89C4\u5219\uFF0C\u53EF\u5F15\u7528\u53D8\u91CF\uFF1B\u4F1A\u968F\u5206\u7C7B\u5217\u8868\u4E00\u8D77\u4EA4\u7ED9\u6A21\u578B\u3002","inspector.classifierClasses":"\u5206\u7C7B","inspector.classifierClassesHint":"\u7C7B\u522B\u63CF\u8FF0\u7528\u4E8E\u63D0\u793A\u6A21\u578B\u5E76\u4F5C\u4E3A class_name \u8F93\u51FA\uFF1B\u5206\u652F\u6807\u7B7E\u7528\u4E8E\u754C\u9762\u548C class_label \u8F93\u51FA\u3002\u6BCF\u4E2A\u5206\u7C7B\u7684 id \u662F\u4E00\u6761\u51FA\u7EBF\uFF0C\u5220\u9664\u5206\u7C7B\u4F1A\u540C\u65F6\u5220\u9664\u5176\u8FDE\u7EBF\u3002","inspector.classifierClassLabel":"\u5206\u652F\u6807\u7B7E","inspector.classifierClassLabelPlaceholder":"\u4F8B\u5982\uFF1A\u6570\u5B66","inspector.classifierClassName":"\u7C7B\u522B\u63CF\u8FF0","inspector.classifierClassNamePlaceholder":"\u63CF\u8FF0\u8BE5\u5206\u7C7B\u9002\u7528\u7684\u8F93\u5165\uFF0C\u4F8B\u5982\uFF1A\u6570\u5B66\u8BA1\u7B97\u6216\u903B\u8F91\u95EE\u9898","inspector.classifierAddClass":"+ \u6DFB\u52A0\u5206\u7C7B","inspector.classifierRemoveClass":"\u5220\u9664","inspector.classifierMoveUp":"\u4E0A\u79FB","inspector.classifierMoveDown":"\u4E0B\u79FB","inspector.classifierDefaultLabel":"\u5206\u7C7B","inspector.classifierModelHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u8BBE\u7F6E\u6A21\u578B\u3001\u6E29\u5EA6\u3001\u6700\u5927 Token \u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.extractorHint":"\u8C03\u7528\u6A21\u578B\u4ECE\u8F93\u5165\u4E2D\u63D0\u53D6\u53C2\u6570\u3002\u6BCF\u4E2A\u53C2\u6570\u4F5C\u4E3A\u8F93\u51FA\u5B57\u6BB5\uFF1B\u4E0B\u6E38\u8F93\u5165\u4E3A\u5168\u90E8\u53C2\u6570\u7684 JSON\u3002\u53EF\u7528\u53D8\u91CF\uFF1A\u5404\u53C2\u6570\u540D\u3001__is_success\u3001__reason\u3001__usage\uFF1B\u6210\u529F\u65F6 __is_success \u4E3A 1\u3002","inspector.extractorQuery":"\u8F93\u5165\u53D8\u91CF","inspector.extractorQueryHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.extractorInstruction":"\u6307\u4EE4\uFF08\u53EF\u9009\uFF09","inspector.extractorInstructionHint":"\u8865\u5145\u63D0\u53D6\u89C4\u5219\uFF0C\u53EF\u5F15\u7528\u53D8\u91CF\u3002","inspector.extractorParameters":"\u63D0\u53D6\u53C2\u6570","inspector.extractorParametersHint":"\u540D\u79F0\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u6700\u957F 30 \u5B57\u7B26\uFF1B\u63CF\u8FF0\u4F1A\u968F Schema \u53D1\u7ED9\u6A21\u578B\uFF1B\u5FC5\u586B\u7528\u4E8E\u6A21\u578B\u63D0\u793A\u4E0E\u7ED3\u679C\u6821\u9A8C\u3002","inspector.extractorAddParameter":"+ \u6DFB\u52A0\u63D0\u53D6\u53C2\u6570","inspector.extractorRemoveParameter":"\u5220\u9664","inspector.extractorMoveUp":"\u4E0A\u79FB","inspector.extractorMoveDown":"\u4E0B\u79FB","inspector.extractorParameterName":"\u540D\u79F0","inspector.extractorParameterType":"\u7C7B\u578B","inspector.extractorParameterDescription":"\u63CF\u8FF0","inspector.extractorParameterRequired":"\u5FC5\u586B","inspector.extractorParameterOptions":"\u679A\u4E3E\u9009\u9879\uFF08\u9017\u53F7\u5206\u9694\uFF0C\u53EF\u9009\uFF09","inspector.extractorParameterOptionsHint":"\u4EC5\u5B57\u7B26\u4E32\u7C7B\u578B\u4F7F\u7528\uFF1B\u586B\u5199\u540E\u4F5C\u4E3A\u6A21\u578B\u679A\u4E3E\u7EA6\u675F\u4E0E\u7ED3\u679C\u6821\u9A8C\uFF0C\u5BFC\u51FA\u4E3A select \u7C7B\u578B\u3002","inspector.extractorParameterDescriptionPlaceholder":"\u63CF\u8FF0\u8981\u63D0\u53D6\u7684\u53C2\u6570\uFF0C\u4F8B\u5982\uFF1A\u7528\u6237\u59D3\u540D","inspector.extractorParameterDefaultDescription":"\u8BF7\u63CF\u8FF0\u8981\u63D0\u53D6\u7684\u53C2\u6570","inspector.extractorEmpty":"\u5C1A\u672A\u914D\u7F6E\u63D0\u53D6\u53C2\u6570\uFF1B\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u540E\u624D\u80FD\u4FDD\u5B58\u548C\u8FD0\u884C\u3002","inspector.extractorModelHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u8BBE\u7F6E\u6A21\u578B\u3001\u6E29\u5EA6\u3001\u6700\u5927 Token \u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.aggregatorHint":"\u6309\u53D8\u91CF\u5217\u8868\u987A\u5E8F\u9009\u62E9\u7B2C\u4E00\u4E2A\u5DF2\u6267\u884C\u7684\u53D8\u91CF\uFF0C\u672A\u6267\u884C\u5206\u652F\u7684\u53D8\u91CF\u4F1A\u88AB\u8DF3\u8FC7\u3002\u672A\u5206\u7EC4\u65F6\u8F93\u51FA output\uFF1B\u5F00\u542F\u805A\u5408\u5206\u7EC4\u540E\u8F93\u51FA <\u5206\u7EC4\u540D>.output\uFF0C\u4E3B\u8F93\u51FA\u53D6\u7B2C\u4E00\u4E2A\u547D\u4E2D\u5206\u7EC4\u7684\u503C\u3002\u82E5\u6CA1\u6709\u4EFB\u4F55\u5019\u9009\u53D8\u91CF\u53EF\u7528\uFF0C\u8282\u70B9\u6210\u529F\u4F46\u8F93\u51FA\u4E3A\u7A7A\uFF08\u4E0D\u5199\u5165 output \u5B57\u6BB5\uFF09\u3002","inspector.aggregatorOutputType":"\u8F93\u51FA\u7C7B\u578B\uFF08\u63D0\u793A\uFF09","inspector.aggregatorOutputTypeHint":"\u7528\u4E8E DSL \u4E0E\u7F16\u8F91\u5668\u63D0\u793A\uFF1B\u8FD0\u884C\u65F6\u4FDD\u7559\u6240\u9009\u53D8\u91CF\u7684\u503C\u3002","inspector.aggregatorVariables":"\u53D8\u91CF\uFF08\u6309\u4F18\u5148\u7EA7\u6392\u5E8F\uFF09","inspector.aggregatorVariablesHint":"\u6BCF\u9879\u5FC5\u987B\u662F\u5355\u4E2A\u5F15\u7528\uFF1B\u6309\u987A\u5E8F\u9009\u62E9\u7B2C\u4E00\u4E2A\u53EF\u89E3\u6790\u7684\u5F15\u7528\u3002\u53EF\u7528\u53D8\u91CF\u4F1A\u5728\u4E0B\u65B9\u5217\u51FA\u3002","inspector.aggregatorVariablePlaceholder":"\u4F8B\u5982\uFF1A{{#nodes.tpl_a.text#}}","inspector.aggregatorAddVariable":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.aggregatorRemoveVariable":"\u5220\u9664","inspector.aggregatorMoveUp":"\u4E0A\u79FB","inspector.aggregatorMoveDown":"\u4E0B\u79FB","inspector.aggregatorEmpty":"\u5C1A\u672A\u6DFB\u52A0\u53D8\u91CF\uFF1B\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u540E\u624D\u80FD\u4FDD\u5B58\u548C\u8FD0\u884C\u3002","inspector.aggregatorGroupEnabled":"\u542F\u7528\u805A\u5408\u5206\u7EC4","inspector.aggregatorGroupEnabledHint":"\u5F00\u542F\u540E\u53EF\u540C\u65F6\u805A\u5408\u591A\u7EC4\u53D8\u91CF\uFF1B\u6BCF\u7EC4\u5355\u72EC\u9009\u62E9\u7B2C\u4E00\u4E2A\u53EF\u7528\u8F93\u5165\u3002\u4E0B\u6E38\u5F15\u7528 {{#nodes.<id>.<\u5206\u7EC4\u540D>.output#}}\u3002","inspector.aggregatorGroups":"\u5206\u7EC4","inspector.aggregatorAddGroup":"+ \u6DFB\u52A0\u5206\u7EC4","inspector.aggregatorGroupName":"\u5206\u7EC4\u540D","inspector.aggregatorGroupRemove":"\u5220\u9664\u5206\u7EC4","inspector.aggregatorGroupHint":"\u5206\u7EC4\u540D\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u6700\u957F 30 \u5B57\u7B26\u4E14\u552F\u4E00\uFF1B\u4FEE\u6539\u5206\u7EC4\u540D\u4E0D\u4F1A\u81EA\u52A8\u66F4\u65B0\u4E0B\u6E38\u5F15\u7528\u3002","inspector.documentHint":"\u8BFB\u53D6\u672C\u5730\u6587\u4EF6\u5E76\u63D0\u53D6\u6587\u672C\u3002\u8F93\u5165\u53EF\u89E3\u6790\u4E3A\u5355\u4E2A\u8DEF\u5F84\u6216 JSON \u5B57\u7B26\u4E32\u6570\u7EC4\uFF1BPDF/DOCX/XLSX/PPTX \u7531 DSH \u672C\u5730 Python \u8F85\u52A9\u63D0\u53D6\uFF0C\u6587\u672C\u7C7B\u683C\u5F0F\u5728 Node \u5185\u5904\u7406\u3002\u5355\u6587\u4EF6\u4E0A\u9650 20 MB\uFF1B\u8F93\u5165\u4E3A\u7A7A\u65F6\u8282\u70B9\u6210\u529F\u8FD4\u56DE\u7A7A\u6587\u672C\u3002","inspector.documentSource":"\u8F93\u5165\u53D8\u91CF\uFF08\u672C\u5730\u8DEF\u5F84\u6216 JSON \u6570\u7EC4\uFF09","inspector.documentSourceHint":'\u652F\u6301\u6A21\u677F\uFF0C\u5982 {{input}} \u6216 {{#nodes.start.input#}}\u3002\u7ED3\u679C\u53EF\u4E3A\u5355\u4E2A\u672C\u5730\u8DEF\u5F84\uFF0C\u6216 JSON \u5B57\u7B26\u4E32\u6570\u7EC4\uFF08\u4F8B\u5982 ["C:/docs/a.pdf","C:/docs/b.docx"]\uFF09\uFF1B\u76F8\u5BF9\u8DEF\u5F84\u6309 Host \u8FDB\u7A0B\u5DE5\u4F5C\u76EE\u5F55\u89E3\u6790\u3002',"inspector.documentFormatsHint":"\u652F\u6301 txt/md/html/xml/log/ini/toml/\u4EE3\u7801\u6587\u672C\uFF0C\u4EE5\u53CA json\u3001yaml/yml\u3001csv/tsv\uFF1B\u53E6\u6709 pdf\uFF08pypdf\uFF09\u3001docx\uFF08python-docx\uFF09\u3001xlsx\uFF08openpyxl\uFF09\u3001pptx\uFF08python-pptx\uFF09\u3002\u4E0D\u652F\u6301 doc/xls/ppt/\u56FE\u7247/\u97F3\u89C6\u9891\u3002","inspector.listHint":"\u8F93\u5165\u9700\u89E3\u6790\u4E3A JSON \u6570\u7EC4\u6587\u672C\u3002\u6309 \u8FC7\u6EE4 \u2192 \u53D6\u7B2C N \u9879 \u2192 \u6392\u5E8F \u2192 \u53D6\u524D N \u9879 \u7684\u987A\u5E8F\u5904\u7406\uFF1B\u7A7A\u6570\u7EC4\u4F1A\u8DF3\u8FC7\u5168\u90E8\u64CD\u4F5C\u3002\u5143\u7D20\u7C7B\u578B\u51B3\u5B9A\u4E25\u683C\u6821\u9A8C\u4E0E\u53EF\u7528\u8FD0\u7B97\u7B26\u3002","inspector.listSource":"\u8F93\u5165\u53D8\u91CF\uFF08JSON \u6570\u7EC4\uFF09","inspector.listSourceHint":"\u652F\u6301\u6A21\u677F\uFF0C\u5982 {{input}} \u6216 {{#nodes.<id>.result#}}\uFF1B\u89E3\u6790\u7ED3\u679C\u5FC5\u987B\u662F JSON \u6570\u7EC4\u6587\u672C\u3002","inspector.listItemType":"\u5143\u7D20\u7C7B\u578B","inspector.listItemTypeHint":"\u8FD0\u884C\u65F6\u6309\u8BE5\u7C7B\u578B\u4E25\u683C\u6821\u9A8C\u6570\u7EC4\u5143\u7D20\uFF0C\u4E0D\u5339\u914D\u8FD4\u56DE LIST_SOURCE_TYPE_MISMATCH\u3002","inspector.listFilter":"\u8FC7\u6EE4\u6761\u4EF6","inspector.listFilterEnabled":"\u542F\u7528\u8FC7\u6EE4","inspector.listFilterAdd":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.listFilterRemove":"\u5220\u9664","inspector.listFilterKey":"\u6587\u4EF6\u5B57\u6BB5","inspector.listFilterOperator":"\u8FD0\u7B97\u7B26","inspector.listFilterValue":"\u6BD4\u8F83\u503C","inspector.listFilterEmpty":"\u542F\u7528\u8FC7\u6EE4\u4F46\u672A\u914D\u7F6E\u6761\u4EF6\u65F6\uFF0C\u7ED3\u679C\u4E3A\u7A7A\u6570\u7EC4\uFF08\u4E0E\u53C2\u8003\u5B9E\u73B0\u4E00\u81F4\uFF09\u3002","inspector.listConditionValuePlaceholder":"\u6BD4\u8F83\u503C\uFF08\u652F\u6301\u53D8\u91CF\uFF09","inspector.listFileListPlaceholder":'\u5217\u8868\u503C\uFF0C\u5982 ["image"] \u6216 image,document',"inspector.listExtract":"\u53D6\u7B2C N \u9879","inspector.listExtractEnabled":"\u542F\u7528\u53D6\u7B2C N \u9879","inspector.listExtractSerial":"\u5E8F\u53F7\uFF081 \u8D77\uFF0C\u652F\u6301\u6A21\u677F\uFF09","inspector.listExtractHint":"\u5728\u8FC7\u6EE4\u4E4B\u540E\u3001\u6392\u5E8F/\u622A\u53D6\u4E4B\u524D\u53D6\u5355\u9879\uFF1B\u8D8A\u754C\u6216\u975E\u6CD5\u5E8F\u53F7\u8FD4\u56DE LIST_INVALID_INDEX\u3002","inspector.listOrder":"\u6392\u5E8F","inspector.listOrderEnabled":"\u542F\u7528\u6392\u5E8F","inspector.listOrderDirection":"\u65B9\u5411","inspector.listOrderAsc":"\u5347\u5E8F","inspector.listOrderDesc":"\u964D\u5E8F","inspector.listOrderKey":"\u6587\u4EF6\u5B57\u6BB5","inspector.listOrderHint":"\u5B57\u7B26\u4E32\u6309 Unicode \u7801\u70B9\uFF0C\u6570\u5B57/\u5E03\u5C14\u6309\u503C\uFF1B\u6587\u4EF6\u6570\u7EC4\u6309\u9009\u5B9A\u5B57\u6BB5\u3002","inspector.listLimit":"\u53D6\u524D N \u9879","inspector.listLimitEnabled":"\u542F\u7528\u53D6\u524D N \u9879","inspector.listLimitSize":"\u6570\u91CF","inspector.listLimitHint":"0 \u8FD4\u56DE\u7A7A\u6570\u7EC4\uFF1B\u8D1F\u503C\u4E0D\u9650\u5236\u3002","inspector.listOutputHint":"\u8F93\u51FA\uFF1Aresult\uFF08JSON \u6570\u7EC4\u6587\u672C\uFF0C\u7B49\u4E8E\u4E3B\u8F93\u51FA\uFF09\u3001first_record\u3001last_record\u3001count\u3002\u7A7A\u6570\u7EC4\u7684 first_record/last_record \u4E3A\u7A7A\u5B57\u7B26\u4E32\u3002","inspector.answer":"\u56DE\u7B54\u5185\u5BB9","inspector.answerHint":"\u652F\u6301\u53D8\u91CF\uFF08\u5982 {{input}}\u3001{{#nodes.<id>.text#}}\uFF09\uFF1B\u300C\u56DE\u7B54\u300D\u662F\u7EC8\u7AEF\u8282\u70B9\uFF0C\u6CA1\u6709\u51FA\u7EBF\uFF1B\u53EF\u540C\u65F6\u5B58\u5728\u591A\u4E2A\u56DE\u7B54\u5206\u652F\u3002","inspector.delete":"\u5220\u9664\u8282\u70B9","inspector.runTo":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","inspector.runToHint":"\u4ECE\u300C\u5F00\u59CB\u300D\u6CBF\u5F53\u524D\u6709\u6548\u8DEF\u5F84\u6267\u884C\u5230\u672C\u8282\u70B9\uFF1B\u4E0D\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E5F\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","inspector.runSingle":"\u4EC5\u8FD0\u884C\u8282\u70B9","inspector.runSingleHint":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF0C\u4E0D\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF1B\u624B\u52A8\u63D0\u4F9B\u8F93\u5165\uFF0C\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","run.title":"\u8FD0\u884C\u7ED3\u679C","run.hint":"\u70B9\u51FB\u300C\u8FD0\u884C\u300D\u6267\u884C\u5DE5\u4F5C\u6D41\u3002","run.empty":"\uFF08\u6A21\u578B\u8FD4\u56DE\u4E3A\u7A7A\uFF09","run.clear":"\u6E05\u7A7A","run.history":"\u5386\u53F2","run.historyTitle":"\u8FD0\u884C\u5386\u53F2","run.historyView":"\u5386\u53F2\u8BB0\u5F55","run.historySuccess":"\u6210\u529F","run.historyFailed":"\u5931\u8D25","run.historyEmpty":"\u6682\u65E0\u8FD0\u884C\u5386\u53F2","run.historyStream":"\u6D41\u5F0F","run.clearHistory":"\u6E05\u7A7A\u5386\u53F2","run.clearHistoryConfirm":"\u786E\u5B9A\u6E05\u7A7A\u5F53\u524D\u5DE5\u4F5C\u6D41\u7684\u5168\u90E8\u8FD0\u884C\u5386\u53F2\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","run.backToResult":"\u8FD4\u56DE\u8FD0\u884C\u7ED3\u679C","run.previewOutput":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","run.previewHint":"\u4EC5\u6267\u884C\u5230\u8BE5\u8282\u70B9\uFF08\u672A\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","run.singleOutput":"\u4EC5\u8FD0\u884C\u8282\u70B9","run.singleHint":"\u4EC5\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF08\u672A\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","single.title":"\u4EC5\u8FD0\u884C\u8282\u70B9","single.desc":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF1B\u4E0D\u4F1A\u8FD0\u884C\u4E0A\u6E38\u6216\u4E0B\u6E38\u8282\u70B9\u3002","single.input":"\u8F93\u5165\uFF08\u4F5C\u4E3A\u8BE5\u8282\u70B9\u7684 input\uFF09","single.note":"\u4E0A\u6E38\u8282\u70B9\u8F93\u51FA\u4E0E\u53D8\u91CF\u4E0A\u4E0B\u6587\u4E3A\u7A7A\uFF1B\u5F15\u7528\u4E0A\u6E38\u8282\u70B9\u6216\u53D8\u91CF\u7684\u6A21\u677F\u53EF\u80FD\u62A5\u9519\u3002","single.run":"\u8FD0\u884C","single.cancel":"\u53D6\u6D88","run.stop":"\u505C\u6B62\u8FD0\u884C","run.cancelled":"\u8FD0\u884C\u5DF2\u53D6\u6D88","monitor.title":"\u8FD0\u884C\u76D1\u63A7","monitor.subtitle":"\u57FA\u4E8E\u4FDD\u7559\u7684\u8FD0\u884C\u5386\u53F2","monitor.retention":"\u6BCF\u5DE5\u4F5C\u6D41\u4FDD\u7559\u6700\u8FD1 20 \u6B21\u8FD0\u884C","monitor.refresh":"\u5237\u65B0","monitor.close":"\u5173\u95ED","monitor.loading":"\u6B63\u5728\u52A0\u8F7D\u76D1\u63A7\u6570\u636E\u2026","monitor.error":"\u76D1\u63A7\u6570\u636E\u52A0\u8F7D\u5931\u8D25","monitor.empty":"\u6682\u65E0\u8FD0\u884C\u6570\u636E","monitor.totalRuns":"\u603B\u8FD0\u884C\u6B21\u6570","monitor.successRate":"\u6210\u529F\u7387","monitor.avgDuration":"\u5E73\u5747\u8017\u65F6","monitor.totalTokens":"Token \u603B\u91CF","monitor.success":"\u6210\u529F","monitor.failed":"\u5931\u8D25","monitor.cancelled":"\u5DF2\u53D6\u6D88","monitor.appsWithRuns":"\u6709\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41","monitor.totalDuration":"\u603B\u8017\u65F6","monitor.inputTokens":"\u8F93\u5165","monitor.outputTokens":"\u8F93\u51FA","monitor.byWorkflow":"\u6309\u5DE5\u4F5C\u6D41","monitor.recentRuns":"\u6700\u8FD1\u8FD0\u884C","monitor.appColumn":"\u5DE5\u4F5C\u6D41","monitor.runs":"\u8FD0\u884C","monitor.rate":"\u6210\u529F\u7387","monitor.avg":"\u5E73\u5747\u8017\u65F6","monitor.tokens":"Token","monitor.lastRun":"\u6700\u8FD1\u8FD0\u884C","kb.title":"\u77E5\u8BC6\u5E93","kb.subtitle":"\u672C\u5730\u6587\u6863 \xB7 \u5206\u5757 \xB7 BM25 \u8BCD\u6CD5\u68C0\u7D22\uFF08v1\uFF09","kb.refresh":"\u5237\u65B0","kb.close":"\u5173\u95ED","kb.name":"\u540D\u79F0","kb.description":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","kb.create":"\u65B0\u5EFA\u77E5\u8BC6\u5E93","kb.empty":"\u8FD8\u6CA1\u6709\u77E5\u8BC6\u5E93\uFF0C\u5148\u521B\u5EFA\u4E00\u4E2A\u3002","kb.selectHint":"\u9009\u62E9\u5DE6\u4FA7\u7684\u77E5\u8BC6\u5E93\u67E5\u770B\u6587\u6863\u4E0E\u68C0\u7D22\u6D4B\u8BD5\u3002","kb.documents":"\u6587\u6863","kb.addDoc":"\u6DFB\u52A0\u6587\u6863","kb.docTitle":"\u6587\u6863\u6807\u9898\uFF08\u53EF\u9009\uFF09","kb.docText":"\u6587\u6863\u5185\u5BB9\uFF08\u7EAF\u6587\u672C\uFF09","kb.docTitlePlaceholder":"\u4F8B\u5982\uFF1A\u4EA7\u54C1\u8BF4\u660E","kb.docTextPlaceholder":"\u7C98\u8D34\u8981\u5165\u5E93\u7684\u7EAF\u6587\u672C\u5185\u5BB9\u2026","kb.docAdd":"\u6DFB\u52A0\u6587\u6863","kb.docDelete":"\u5220\u9664","kb.docDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u6587\u6863\uFF1F","kb.kbDelete":"\u5220\u9664\u77E5\u8BC6\u5E93","kb.kbDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u77E5\u8BC6\u5E93\u53CA\u5176\u5168\u90E8\u6587\u6863\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","kb.chunks":"\u5757","kb.noDocs":"\u6682\u65E0\u6587\u6863","kb.testTitle":"\u68C0\u7D22\u6D4B\u8BD5","kb.query":"\u67E5\u8BE2","kb.queryPlaceholder":"\u8F93\u5165\u8981\u68C0\u7D22\u7684\u95EE\u9898\u6216\u5173\u952E\u8BCD\u2026","kb.topK":"Top K","kb.search":"\u68C0\u7D22","kb.searching":"\u68C0\u7D22\u4E2D\u2026","kb.noHits":"\u6CA1\u6709\u547D\u4E2D\u7ED3\u679C","kb.score":"\u5F97\u5206","kb.totalChunks":"\u603B\u5757\u6570","kb.loading":"\u52A0\u8F7D\u4E2D\u2026","kb.nameRequired":"\u8BF7\u8F93\u5165\u77E5\u8BC6\u5E93\u540D\u79F0","kb.textRequired":"\u8BF7\u8F93\u5165\u6587\u6863\u5185\u5BB9","kb.queryRequired":"\u8BF7\u8F93\u5165\u67E5\u8BE2\u5185\u5BB9","kb.pickFile":"\u8BFB\u53D6\u6587\u672C\u6587\u4EF6","kb.pickFileHint":"\u652F\u6301 .txt / .md / .json / .csv / .log\uFF08\u2264300,000 \u5B57\u7B26\uFF09","kb.fileEmpty":"\u6587\u4EF6\u5185\u5BB9\u4E3A\u7A7A","kb.fileTooLarge":"\u6587\u4EF6\u8D85\u8FC7 300,000 \u5B57\u7B26\u4E0A\u9650","kb.fileReadFailed":"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25","run.step":"\u8282\u70B9","run.output":"\u6700\u7EC8\u8F93\u51FA","run.live":"\u5B9E\u65F6\u8F93\u51FA","run.liveWaiting":"\u7B49\u5F85\u6A21\u578B\u8F93\u51FA\u2026","run.reasoning":"\u63A8\u7406\u8FC7\u7A0B","run.citations":"\u5F15\u7528\u6765\u6E90","run.classBranch":"\u5206\u7C7B","run.extractFailed":"\u63D0\u53D6\u6821\u9A8C\u672A\u901A\u8FC7","run.outputs":"\u8F93\u51FA\u53D8\u91CF","run.nodeRunning":"\u6267\u884C\u4E2D\u2026","run.nodeDone":"\u5B8C\u6210","run.nodeError":"\u5F02\u5E38","run.retrying":"\u91CD\u8BD5\u4E2D","run.retries":"\u91CD\u8BD5","run.fallbackDefault":"\u9ED8\u8BA4\u503C","run.fallbackFailBranch":"\u5F02\u5E38\u5206\u652F","run.defaultInput":"\u8BF7\u8F93\u5165\u8981\u5904\u7406\u7684\u5185\u5BB9","run.confirmReload":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u91CD\u65B0\u52A0\u8F7D\uFF1F","status.loading":"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u2026","status.saved":"\u5DF2\u4FDD\u5B58","status.running":"\u6B63\u5728\u8FD0\u884C\u2026","status.runningTo":"\u6B63\u5728\u8FD0\u884C\u5230\u8282\u70B9","status.runningSingle":"\u6B63\u5728\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.done":"\u8FD0\u884C\u5B8C\u6210","status.ranTo":"\u5DF2\u8FD0\u884C\u5230\u8282\u70B9","status.ranSingle":"\u5DF2\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.dirty":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","palette.section.basic":"\u57FA\u7840","palette.section.model":"\u6A21\u578B","palette.section.logic":"\u903B\u8F91\u4E0E\u6570\u636E","palette.template":"\u6A21\u677F","palette.templateDesc":"\u62FC\u88C5\u6587\u672C\u4E0E\u53D8\u91CF","palette.ifElse":"\u6761\u4EF6\u5206\u652F","palette.ifElseDesc":"\u6309\u6761\u4EF6\u8D70 true / false \u5206\u652F","palette.assigner":"\u53D8\u91CF\u8D4B\u503C","palette.assignerDesc":"\u5199\u5165\u5DE5\u4F5C\u6D41\u53D8\u91CF\u4F9B\u4E0B\u6E38\u5F15\u7528","inspector.nodeId":"\u8282\u70B9 ID","inspector.template":"\u6A21\u677F","inspector.templateHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.text#}}\u3001{{#vars.<name>#}}\u3002","inspector.varHint":"\u53D8\u91CF\u5199\u6CD5\uFF1A{{input}} \u4E3A\u4E0A\u6E38\u8F93\u51FA\uFF1B{{#nodes.<id>.text#}} \u5F15\u7528\u8282\u70B9\u8F93\u51FA\uFF1B{{#vars.<name>#}} \u5F15\u7528\u53D8\u91CF\u3002","inspector.ifElseHint":"\u6761\u4EF6\u6210\u7ACB\u8D70 true \u51FA\u53E3\uFF0C\u5426\u5219\u8D70 false \u51FA\u53E3\u3002","inspector.logic":"\u6761\u4EF6\u7EC4\u5408","inspector.logicAnd":"\u5168\u90E8\u6EE1\u8DB3\uFF08AND\uFF09","inspector.logicOr":"\u4EFB\u4E00\u6EE1\u8DB3\uFF08OR\uFF09","inspector.condition":"\u6761\u4EF6","inspector.conditionLeft":"\u5DE6\u503C","inspector.conditionOperator":"\u6BD4\u8F83","inspector.conditionRight":"\u53F3\u503C","inspector.addCondition":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.remove":"\u5220\u9664","inspector.assignments":"\u53D8\u91CF\u8D4B\u503C","inspector.assignmentName":"\u53D8\u91CF\u540D","inspector.assignmentValue":"\u503C","inspector.addAssignment":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.assignerHint":"\u6309\u987A\u5E8F\u8D4B\u503C\uFF0C\u4E0B\u6E38\u53EF\u7528 {{#vars.<name>#}} \u8BFB\u53D6\u3002","operator.equals":"\u7B49\u4E8E","operator.notEquals":"\u4E0D\u7B49\u4E8E","operator.contains":"\u5305\u542B","operator.notContains":"\u4E0D\u5305\u542B","operator.startsWith":"\u5F00\u5934\u662F","operator.endsWith":"\u7ED3\u5C3E\u662F","operator.isEmpty":"\u4E3A\u7A7A","operator.isNotEmpty":"\u4E0D\u4E3A\u7A7A","operator.gt":"\u5927\u4E8E\uFF08\u6570\u5B57\uFF09","operator.lt":"\u5C0F\u4E8E\uFF08\u6570\u5B57\uFF09","operator.gte":"\u5927\u4E8E\u7B49\u4E8E","operator.lte":"\u5C0F\u4E8E\u7B49\u4E8E","run.variables":"\u53D8\u91CF","run.branchTrue":"true \u5206\u652F","run.branchFalse":"false \u5206\u652F","run.iterationItem":"\u8FED\u4EE3","palette.section.code":"\u4EE3\u7801\u4E0E\u7F51\u7EDC","palette.code":"\u4EE3\u7801","palette.codeDesc":"\u8FD0\u884C Python / JavaScript \u7247\u6BB5","palette.http":"HTTP","palette.httpDesc":"\u53D1\u8D77\u53D7\u63A7 HTTP \u8BF7\u6C42","palette.agentDesc":"\u8FD0\u884C\u771F\u5B9E DSH Agent\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09","palette.toolDesc":"\u901A\u8FC7 DSH Agent \u5DE5\u5177\u5FAA\u73AF\u5B8C\u6210\u5DE5\u5177\u4EFB\u52A1","palette.iterationDesc":"\u5BF9\u6570\u7EC4\u7684\u6BCF\u4E2A\u5143\u7D20\u6267\u884C\u987A\u5E8F\u6B65\u9AA4","palette.section.knowledge":"\u77E5\u8BC6\u5E93","palette.knowledge":"\u77E5\u8BC6\u68C0\u7D22","palette.knowledgeDesc":"\u4ECE\u672C\u5730\u77E5\u8BC6\u5E93\u68C0\u7D22\u76F8\u5173\u6587\u6863\u5757","inspector.language":"\u8BED\u8A00","inspector.code":"\u4EE3\u7801","inspector.codeHint":"\u5B9A\u4E49 main(inputs) \u5E76\u8FD4\u56DE JSON \u53EF\u5E8F\u5217\u5316\u5BF9\u8C61\uFF1Binputs \u542B input\uFF08\u4E0A\u6E38\u6587\u672C\uFF09\u3001vars\uFF08\u5DE5\u4F5C\u6D41\u53D8\u91CF\uFF09\u3001nodes\uFF08\u5DF2\u6267\u884C\u8282\u70B9\u8F93\u51FA\uFF09\u3002","inspector.method":"\u65B9\u6CD5","inspector.url":"URL","inspector.headers":"Request Headers","inspector.headerName":"Header \u540D","inspector.headerValue":"\u503C","inspector.addHeader":"+ \u6DFB\u52A0 Header","inspector.body":"\u8BF7\u6C42\u4F53","inspector.timeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.httpHint":"URL / Header / Body \u652F\u6301\u53D8\u91CF\uFF1B\u4E0D\u8DDF\u968F\u91CD\u5B9A\u5411\uFF1B\u7981\u6B62\u8BBF\u95EE\u672C\u673A\u4E0E\u5185\u7F51\u5730\u5740\u3002","inspector.modelDefaultOption":"DSH \u9ED8\u8BA4\u6A21\u578B\uFF08\u8DDF\u968F\u8BBE\u7F6E\uFF09","inspector.modelOverrideHint":"\u7559\u7A7A\u5219\u4F7F\u7528 DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u9009\u62E9\u8282\u70B9\u7EA7\u6A21\u578B\u8986\u76D6\uFF0C\u5E76\u8BBE\u7F6E\u6E29\u5EA6\u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.modelVariableMode":"\u4F7F\u7528\u5DE5\u4F5C\u6D41\u73AF\u5883\u53D8\u91CF\u6A21\u578B\uFF08\u5171\u4EAB\uFF09","inspector.modelVariable":"\u6A21\u578B\u53D8\u91CF","inspector.modelVariableMissingOption":"\u7F3A\u5C11\u53D8\u91CF","inspector.modelVariableMissingHint":"\u5F15\u7528\u7684\u6A21\u578B\u53D8\u91CF\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5728\u300C\u6A21\u578B\u53D8\u91CF\u300D\u9762\u677F\u4E2D\u521B\u5EFA\u6216\u91CD\u65B0\u9009\u62E9\u3002","inspector.modelVariableBound":"\u751F\u6548\u6A21\u578B\uFF1A","inspector.modelVariableParamsOverride":"\u53C2\u6570\u6765\u81EA\u53D8\u91CF","inspector.modelVariableParamsOverrideHint":"\u8BE5\u6A21\u578B\u53D8\u91CF\u5DF2\u914D\u7F6E completion \u53C2\u6570\uFF0C\u8282\u70B9\u7EA7\u6E29\u5EA6/\u6700\u5927 Token/\u63A8\u7406\u5F3A\u5EA6\u5C06\u88AB\u5FFD\u7565\u3002","inspector.modelVariableHint":"\u6A21\u578B\u53D8\u91CF\u7531\u591A\u4E2A LLM \u8282\u70B9\u5171\u4EAB\uFF1B\u4FEE\u6539\u540E\u6240\u6709\u5F15\u7528\u8282\u70B9\u4F1A\u4E00\u8D77\u66F4\u65B0\u3002\u672A\u914D\u7F6E completion \u53C2\u6570\u65F6\uFF0C\u8282\u70B9\u7684\u6E29\u5EA6/Token/\u63A8\u7406\u5F3A\u5EA6\u4ECD\u4F5C\u4E3A\u56DE\u9000\u3002","inspector.manageModelVariables":"\u7BA1\u7406\u6A21\u578B\u53D8\u91CF","inspector.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","inspector.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","inspector.maxTokens":"\u6700\u5927\u8F93\u51FA Token\uFF08\u53EF\u9009\uFF09","inspector.separateReasoning":"\u542F\u7528 <think> \u63A8\u7406\u6807\u7B7E\u5206\u79BB","inspector.separateReasoningHint":"\u5F00\u542F\u540E\uFF0C<think>\u2026</think> \u5185\u5BB9\u4ECE text \u79FB\u5165 reasoning_content\uFF1BDSH \u539F\u751F reasoning \u59CB\u7EC8\u5355\u72EC\u8F93\u51FA\u3002","inspector.llmParamsHint":"DSH LLM \u670D\u52A1\u5F53\u524D\u652F\u6301 temperature\u3001max_tokens\u3001reasoning_effort\uFF1Btop_p\u3001\u9891\u7387\u60E9\u7F5A\u3001\u5B58\u5728\u60E9\u7F5A\u3001stop \u76EE\u524D\u4E0D\u53EF\u7528\u3002","inspector.structuredOutput":"\u542F\u7528\u7ED3\u6784\u5316\u8F93\u51FA","inspector.structuredOutputHint":"DSH \u5F53\u524D\u6CA1\u6709\u539F\u751F response_format\uFF1A\u542F\u7528\u540E\u4F1A\u628A JSON Schema \u52A0\u5165\u63D0\u793A\u8BCD\uFF0C\u5E76\u5BF9\u6A21\u578B\u8F93\u51FA\u505A JSON \u89E3\u6790\u4E0E Schema \u6821\u9A8C\uFF1B\u4E0D\u7B26\u5408\u65F6\u8282\u70B9\u5931\u8D25\u3002","inspector.schemaFields":"\u5B57\u6BB5","inspector.schemaJson":"JSON Schema","inspector.schemaAi":"AI \u751F\u6210","inspector.schemaAiHint":"\u7528\u81EA\u7136\u8BED\u8A00\u63CF\u8FF0\u9700\u8981\u8F93\u51FA\u7684\u5B57\u6BB5\u3001\u7C7B\u578B\u548C\u5FC5\u586B\u9879\uFF0C\u7531\u5F53\u524D LLM \u8282\u70B9\u6A21\u578B\uFF08\u672A\u6307\u5B9A\u5219\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF09\u751F\u6210 JSON Schema\uFF1B\u751F\u6210\u7ED3\u679C\u4F1A\u66FF\u6362\u5F53\u524D Schema\u3002","inspector.schemaAiPlaceholder":"\u4F8B\u5982\uFF1A\u63D0\u53D6\u4EA7\u54C1\u8BC4\u8BBA\u7684\u60C5\u611F\uFF08positive/negative/neutral\uFF09\u3001\u7F6E\u4FE1\u5EA6 0\u20131 \u548C\u7B80\u77ED\u6458\u8981\u3002","inspector.schemaAiDescription":"Schema \u9700\u6C42\u63CF\u8FF0","inspector.schemaAiGenerate":"\u751F\u6210 JSON Schema","inspector.schemaAiGenerating":"\u751F\u6210\u4E2D\u2026","inspector.schemaAiDescriptionRequired":"\u8BF7\u5148\u63CF\u8FF0\u60F3\u8981\u8F93\u51FA\u7684\u5B57\u6BB5","inspector.schemaAiResultHint":"\u751F\u6210\u540E\u4F1A\u81EA\u52A8\u5207\u6362\u5230 JSON Schema \u9875\uFF0C\u53EF\u7EE7\u7EED\u4FEE\u6539\uFF1B\u4E5F\u53EF\u4EE5\u5207\u56DE\u300C\u5B57\u6BB5\u300D\u9875\u8C03\u6574\u9876\u5C42\u5B57\u6BB5\u3002","inspector.schemaAddField":"+ \u6DFB\u52A0\u5B57\u6BB5","inspector.schemaRemoveField":"\u5220\u9664","inspector.schemaFieldName":"\u5B57\u6BB5\u540D","inspector.schemaFieldType":"\u7C7B\u578B","inspector.schemaFieldDescription":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","inspector.schemaFieldRequired":"\u5FC5\u586B","inspector.schemaFieldEnumValues":"\u679A\u4E3E\u503C\uFF08\u9017\u53F7\u5206\u9694\uFF09","inspector.schemaEmpty":"\u5C1A\u672A\u914D\u7F6E Schema","inspector.schemaInvalidPrefix":"Schema \u4E0D\u5408\u6CD5\uFF1A","inspector.schemaMustObject":"Schema \u5FC5\u987B\u662F\u4E00\u4E2A JSON \u5BF9\u8C61","inspector.schemaFieldsUnsupported":"\u5F53\u524D Schema \u65E0\u6CD5\u7528\u5B57\u6BB5\u7F16\u8F91\u5668\u5C55\u793A\uFF08\u6839\u9700\u4E3A object \u4E14 properties \u4E3A\u5BF9\u8C61\uFF09\uFF0C\u8BF7\u5728 JSON Schema \u4E2D\u7F16\u8F91\u3002","inspector.structuredOutputResultHint":"\u8FD0\u884C\u6210\u529F\u540E\uFF0C\u6821\u9A8C\u540E\u7684 JSON \u4F5C\u4E3A text \u4E0E structured_output \u5B57\u6BB5\u8F93\u51FA\uFF1B\u9876\u5C42\u5B57\u6BB5\u53EF\u7528 {{#nodes.<id>.structured_output.<field>#}} \u5F15\u7528\u3002","inspector.errorHandling":"\u5F02\u5E38\u5904\u7406","inspector.errorHandlingHint":"\u91CD\u8BD5\u8017\u5C3D\u540E\u6309\u7B56\u7565\u7EE7\u7EED\uFF1B\u5F02\u5E38\u5206\u652F\u9700\u8981\u4ECE\u8282\u70B9\u4E0B\u65B9\u7684\u300C\u5F02\u5E38\u300D\u51FA\u53E3\u8FDE\u63A5\u5230\u5904\u7406\u8282\u70B9\u3002","inspector.retryOnFailure":"\u5931\u8D25\u65F6\u91CD\u8BD5","inspector.retryMax":"\u6700\u5927\u91CD\u8BD5\u6B21\u6570\uFF081\u201310\uFF09","inspector.retryInterval":"\u91CD\u8BD5\u95F4\u9694\uFF08\u6BEB\u79D2\uFF0C100\u20135000\uFF09","inspector.retryBackoff":"\u6307\u6570\u9000\u907F","inspector.retryBackoffHint":"\u5F00\u542F\u540E\u6BCF\u6B21\u91CD\u8BD5\u7684\u7B49\u5F85\u65F6\u95F4\u6309\u9000\u907F\u4E58\u6570\u9012\u589E\uFF0C\u5E76\u53D7\u6700\u5927\u95F4\u9694\u9650\u5236\uFF1B\u5173\u95ED\u65F6\u4F7F\u7528\u56FA\u5B9A\u95F4\u9694\u3002","inspector.retryMultiplier":"\u9000\u907F\u4E58\u6570\uFF081\u201310\uFF09","inspector.retryMaxInterval":"\u6700\u5927\u9000\u907F\u95F4\u9694\uFF08\u6BEB\u79D2\uFF09","inspector.retryHint":"\u4EC5\u7F51\u7EDC\u3001\u6A21\u578B\u670D\u52A1\u3001\u8D85\u65F6\u4E0E 5xx \u7B49\u77AC\u65F6\u5931\u8D25\u4F1A\u81EA\u52A8\u91CD\u8BD5\uFF1B\u53D6\u6D88\u548C\u786E\u5B9A\u6027\u914D\u7F6E\u9519\u8BEF\u4E0D\u91CD\u8BD5\u3002","inspector.errorStrategy":"\u5F02\u5E38\u5904\u7406\u7B56\u7565","inspector.errorStrategyNone":"\u4E2D\u65AD\u8FD0\u884C\uFF08\u9ED8\u8BA4\uFF09","inspector.errorStrategyDefault":"\u4F7F\u7528\u9ED8\u8BA4\u503C\u7EE7\u7EED","inspector.errorStrategyFailBranch":"\u8D70\u5F02\u5E38\u5206\u652F","inspector.defaultValues":"\u5931\u8D25\u65F6\u7684\u9ED8\u8BA4\u8F93\u51FA","inspector.defaultValuesHint":"\u4EC5\u7B56\u7565\u4E3A\u300C\u4F7F\u7528\u9ED8\u8BA4\u503C\u7EE7\u7EED\u300D\u65F6\u751F\u6548\uFF1Btext \u4F5C\u4E3A\u4E0B\u4E00\u8282\u70B9\u7684\u8F93\u5165\uFF0C\u5176\u5B83\u5B57\u6BB5\u901A\u8FC7 {{#nodes.<id>.<\u5B57\u6BB5>#}} \u5F15\u7528\u3002","inspector.defaultValueAdd":"+ \u6DFB\u52A0\u9ED8\u8BA4\u8F93\u51FA","inspector.defaultValueRemove":"\u5220\u9664","inspector.defaultValueKey":"\u8F93\u51FA\u5B57\u6BB5","inspector.defaultValueType":"\u7C7B\u578B","inspector.defaultValueValue":"\u9ED8\u8BA4\u503C","inspector.defaultValueKeyPlaceholder":"\u5B57\u6BB5\u540D","inspector.failBranchHint":"\u8BF7\u628A\u8282\u70B9\u4E0B\u65B9\u7684\u300C\u5F02\u5E38\u300D\u51FA\u53E3\u8FDE\u63A5\u5230\u5904\u7406\u8282\u70B9\u3002\u53D1\u751F\u5931\u8D25\u65F6\uFF0C\u8BE5\u8282\u70B9\u4F1A\u8F93\u51FA error_message\uFF08\u9519\u8BEF\u4FE1\u606F\uFF09\u548C error_type\uFF08\u9519\u8BEF\u4EE3\u7801\uFF09\uFF0C\u5E76\u6CBF\u5F02\u5E38\u5206\u652F\u7EE7\u7EED\u3002","inspector.defaultValueErrorsHint":"\u5931\u8D25\u65F6\u8FD8\u4F1A\u81EA\u52A8\u8F93\u51FA error_message \u4E0E error_type\uFF1B\u9ED8\u8BA4\u503C\u7684\u7C7B\u578B\u4FE1\u606F\u4F1A\u4FDD\u7559\u5728 Dify DSL \u4E2D\u3002","inspector.vars":"\u53EF\u7528\u53D8\u91CF","inspector.varInput":"\u4E0A\u6E38\u8F93\u51FA","inspector.varPrefix":"\u53D8\u91CF","inspector.copied":"\u5DF2\u590D\u5236\uFF1A","inspector.copyFailed":"\u590D\u5236\u5931\u8D25\uFF08\u526A\u8D34\u677F\u4E0D\u53EF\u7528\uFF09","inspector.copyVar":"\u70B9\u51FB\u590D\u5236\u5F15\u7528","inspector.agentTask":"\u4EFB\u52A1 / Prompt","inspector.agentTaskHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u4F1A\u4F5C\u4E3A\u7528\u6237\u6D88\u606F\u53D1\u9001\u7ED9 DSH Agent\u3002","inspector.agentPreset":"Agent Preset\uFF08\u53EF\u9009\uFF09","inspector.agentPresetHint":"\u7559\u7A7A\u4F7F\u7528\u90E8\u7F72\u9ED8\u8BA4\uFF08standard\uFF09\uFF1B\u4F8B\u5982 standard / minimal / ptc / cordis\uFF08\u4EE5\u672C\u673A preset \u4E3A\u51C6\uFF09\u3002","inspector.agentCwd":"\u5DE5\u4F5C\u76EE\u5F55\uFF08\u53EF\u9009\uFF09","inspector.agentCwdHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u5DE5\u4F5C\u76EE\u5F55\uFF1BAgent \u7684\u5DE5\u5177\u5C06\u5728\u6B64\u76EE\u5F55\u6267\u884C\u3002","inspector.agentTimeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.agentMaxSteps":"\u6700\u5927\u6B65\u6570\uFF08\u53EF\u9009\uFF0C\u8F6F\u4E0A\u9650\uFF09","inspector.agentModelNote":"Agent \u8282\u70B9\u652F\u6301\u8282\u70B9\u7EA7\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6\u8986\u76D6\uFF1B\u672A\u8BBE\u7F6E\u65F6\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\u3002","inspector.agentHint":"\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\u7B49\u5F85\uFF0C\u5728\u8D85\u65F6\u524D\u5230\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u3002","inspector.toolBridgeHint":"DSH \u4E0D\u63D0\u4F9B\u6309\u540D\u79F0\u76F4\u63A5\u6267\u884C\u5DE5\u5177\u7684\u63D2\u4EF6 API\u3002\u5DE5\u5177\u8282\u70B9\u901A\u8FC7 DSH Agent \u7684\u5DE5\u5177\u5FAA\u73AF\u5B8C\u6210\u4EFB\u52A1\uFF1A\u8C03\u7528\u4ECD\u7ECF\u8FC7\u6743\u9650\u3001\u5BA1\u6279\u4E0E\u6C99\u7BB1\uFF1BDify \u7684\u5DE5\u5177\u5E02\u573A\u3001provider/tool_name \u4E0E\u53C2\u6570 Schema \u65E0\u6CD5\u8FC1\u79FB\u3002","inspector.toolHints":"\u5DE5\u5177\u63D0\u793A\uFF08\u53EF\u9009\uFF09","inspector.toolHintsHint":"\u586B\u5165\u5E0C\u671B Agent \u4F18\u5148\u5C1D\u8BD5\u7684\u5DE5\u5177\u540D\uFF08\u9017\u53F7\u6216\u6362\u884C\u5206\u9694\uFF09\u3002\u4EC5\u4F5C\u4E3A\u4EFB\u52A1\u63D0\u793A\uFF0C\u4E0D\u6784\u6210\u5F3A\u5236\u9650\u5236\uFF1B\u5B9E\u9645\u53EF\u7528\u5DE5\u5177\u7531\u6240\u9009 preset \u51B3\u5B9A\u3002","inspector.toolCatalog":"\u5F53\u524D\u5BBF\u4E3B\u4F5C\u7528\u57DF\u53EF\u89C1\u5DE5\u5177\uFF08\u53EA\u8BFB\uFF09","inspector.toolCatalogHint":"\u8FD9\u91CC\u8BFB\u53D6\u7684\u662F\u63D2\u4EF6\u4F5C\u7528\u57DF\u901A\u8FC7 ctx.tools.getAll() \u53EF\u5217\u51FA\u7684\u6761\u76EE\uFF0C\u53EF\u80FD\u4E0D\u542B preset \u8FD0\u884C\u65F6\u6CE8\u5165\u7684\u5185\u7F6E\u5DE5\u5177\uFF1B\u5B9E\u9645\u53EF\u7528\u4EE5\u6240\u9009 preset \u4E3A\u51C6\u3002\u70B9\u51FB\u5DE5\u5177\u540D\u52A0\u5165\u63D0\u793A\uFF0C\u4E0D\u4EE3\u8868\u6388\u6743\u6216\u5F3A\u5236\u9650\u5B9A\u3002","inspector.toolCatalogEmpty":"\u672A\u8BFB\u53D6\u5230\u5BBF\u4E3B\u5DE5\u5177\u6E05\u5355\uFF1BAgent \u4ECD\u53EF\u4F7F\u7528\u5176 preset \u63D0\u4F9B\u7684\u5DE5\u5177\u3002","inspector.toolModelNote":"\u5DE5\u5177\u8282\u70B9\u652F\u6301\u8282\u70B9\u7EA7\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6\u8986\u76D6\uFF1B\u672A\u8BBE\u7F6E\u65F6\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\u3002","inspector.toolHint":"\u5DE5\u5177\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF0C\u7531 Agent \u51B3\u5B9A\u662F\u5426\u4EE5\u53CA\u5982\u4F55\u8C03\u7528\u5DE5\u5177\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\uFF0C\u76F4\u5230\u5728\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u6216\u5728\u8D85\u65F6\u524D\u53D6\u6D88\u3002DSH \u4FA7\u6CA1\u6709 Dify \u7684 provider/\u5DE5\u5177\u53C2\u6570\u7ED1\u5B9A\u3002","inspector.toolOutputHint":"\u8F93\u51FA\uFF1Atext\uFF08\u4E3B\u8F93\u51FA\uFF09\u3001sessionId\u3001provider\u3001model\u3001steps\u3001toolCalls\u3001turnEndReason\uFF0C\u4EE5\u53CA\u53EF\u7528\u65F6\u7684 inputTokens/outputTokens/totalTokens\u3002","inspector.iterationInput":"\u8FED\u4EE3\u8F93\u5165\uFF08JSON \u6570\u7EC4\uFF09","inspector.iterationInputHint":"\u652F\u6301\u6A21\u677F\uFF08\u9ED8\u8BA4 {{input}}\uFF09\uFF1B\u89E3\u6790\u7ED3\u679C\u5FC5\u987B\u662F JSON \u6570\u7EC4\uFF0C\u7A7A\u8F93\u5165\u6309\u7A7A\u6570\u7EC4\u5904\u7406\uFF0C\u6700\u591A 1000 \u9879\u3002","inspector.iterationParallel":"\u5E76\u884C\u6267\u884C","inspector.iterationParallelHint":"\u5F00\u542F\u540E\u6309\u6700\u5927\u5E76\u53D1\u6570\u540C\u65F6\u6267\u884C\u591A\u9879\uFF1B\u8F93\u51FA\u4ECD\u6309\u8F93\u5165\u987A\u5E8F\u6392\u5217\u3002","inspector.iterationParallelNums":"\u6700\u5927\u5E76\u53D1\u6570\uFF081\u2013100\uFF09","inspector.iterationErrorMode":"\u5355\u9879\u5931\u8D25\u5904\u7406","inspector.iterationErrorModeHint":"\u53EA\u5F71\u54CD\u5355\u8F6E\u5B50\u6B65\u9AA4\u5931\u8D25\uFF1B\u53D6\u6D88\u59CB\u7EC8\u7EC8\u6B62\u8FD0\u884C\u3002\u7EE7\u7EED\u6A21\u5F0F\u4EE5 null \u5360\u4F4D\uFF0C\u79FB\u9664\u6A21\u5F0F\u5219\u7701\u7565\u8BE5\u8F6E\u8F93\u51FA\u3002","inspector.iterationErrorTerminated":"\u7EC8\u6B62\u6574\u4E2A\u8FED\u4EE3\uFF08terminated\uFF09","inspector.iterationErrorContinue":"\u7EE7\u7EED\uFF0C\u5931\u8D25\u9879\u8F93\u51FA null\uFF08continue-on-error\uFF09","inspector.iterationErrorRemove":"\u7EE7\u7EED\uFF0C\u79FB\u9664\u5931\u8D25\u9879\u8F93\u51FA\uFF08remove-abnormal-output\uFF09","inspector.iterationFlatten":"\u62CD\u5E73\u6570\u7EC4\u8F93\u51FA","inspector.iterationFlattenHint":"\u5F53\u6BCF\u4E00\u8F6E\u8F93\u51FA\u90FD\u662F JSON \u6570\u7EC4\u65F6\uFF0C\u5C06\u7ED3\u679C\u62CD\u5E73\u4E3A\u4E00\u7EF4\u6570\u7EC4\uFF1B\u5426\u5219\u4FDD\u7559\u6BCF\u8F6E\u5B57\u7B26\u4E32\u6216 null\u3002","inspector.iterationBody":"\u8FED\u4EE3\u4F53\uFF08\u987A\u5E8F\u6B65\u9AA4\uFF09","inspector.iterationBodyHint":"\u5B50\u6B65\u9AA4\u6309\u987A\u5E8F\u6267\u884C\uFF0C\u6BCF\u4E00\u6B65\u7684\u8F93\u51FA\u6210\u4E3A\u4E0B\u4E00\u6B65\u8F93\u5165\u3002\u5F53\u524D\u4EC5\u652F\u6301\u987A\u5E8F\u666E\u901A\u8282\u70B9\uFF0C\u4E0D\u652F\u6301\u6761\u4EF6\u5206\u652F\u3001\u95EE\u9898\u5206\u7C7B\u5668\u3001\u5D4C\u5957\u8FED\u4EE3\u6216\u663E\u5F0F\u5B50\u6D41\u7A0B\u8FDE\u7EBF\u3002","inspector.iterationAddStep":"\u6DFB\u52A0\u6B65\u9AA4\u2026","inspector.iterationNoBody":"\u8FD8\u6CA1\u6709\u5B50\u6B65\u9AA4\uFF1B\u8BF7\u5148\u6DFB\u52A0\u81F3\u5C11\u4E00\u4E2A\u6B65\u9AA4\u3002","inspector.iterationEditStep":"\u7F16\u8F91","inspector.iterationMoveUp":"\u4E0A\u79FB","inspector.iterationMoveDown":"\u4E0B\u79FB","inspector.iterationRemoveStep":"\u79FB\u9664","inspector.iterationOutput":"\u8F93\u51FA\u914D\u7F6E","inspector.iterationOutputHint":"\u6BCF\u8F6E\u53D6\u6240\u9009\u5B50\u8282\u70B9\u5B57\u6BB5\uFF1B\u8FED\u4EE3\u8F93\u51FA\u4E3A\u6570\u7EC4 JSON\uFF0C\u6B65\u9AA4\u5B57\u6BB5\u542B output\u3001iteration_length\u3001failed\u3001succeeded\uFF0C\u6709\u6A21\u578B\u7528\u91CF\u65F6\u8FD8\u542B inputTokens/outputTokens/totalTokens\u3002","inspector.iterationOutputNode":"\u8F93\u51FA\u8282\u70B9","inspector.iterationOutputField":"\u8F93\u51FA\u5B57\u6BB5","inspector.iterationOutputFieldHint":"\u9ED8\u8BA4 text\uFF1B\u4E5F\u53EF\u586B\u5B50\u8282\u70B9\u7684\u5176\u5B83\u5B57\u6BB5\u540D\uFF08\u5982 structured_output\uFF09\u3002","inspector.iterationItemHint":"\u5B50\u6B65\u9AA4\u53EF\u7528\u53D8\u91CF\uFF1A{{#nodes.<\u8FED\u4EE3ID>.item#}} \u5F53\u524D\u9879\u3001{{#nodes.<\u8FED\u4EE3ID>.index#}} 0 \u8D77\u59CB\u7D22\u5F15\uFF1B\u7B2C\u4E00\u6B65\u7684 {{input}} \u4E5F\u662F\u5F53\u524D\u9879\u3002","inspector.iterationBack":"\u8FD4\u56DE\u8FED\u4EE3","inspector.iterationChildHint":"\u6B63\u5728\u7F16\u8F91\u8FED\u4EE3\u5B50\u6B65\u9AA4\uFF1B\u5B50\u6B65\u9AA4\u968F\u8FED\u4EE3\u8282\u70B9\u4E00\u8D77\u4FDD\u5B58\uFF0C\u53EF\u5F15\u7528\u5F53\u524D\u9879\u7684 item/index\u3002","env.title":"\u6A21\u578B\u53D8\u91CF\uFF08\u73AF\u5883\u53D8\u91CF LLM \u7C7B\u578B\uFF09","env.subtitle":"\u591A\u4E2A LLM \u8282\u70B9\u53EF\u5F15\u7528\u540C\u4E00\u4E2A\u53D8\u91CF\uFF1B\u4FEE\u6539\u53D8\u91CF\u540E\u5F15\u7528\u8282\u70B9\u5171\u4EAB\u65B0\u6A21\u578B\u3002\u5F53\u524D\u4EC5\u652F\u6301 LLM \u7C7B\u578B\u3002","env.empty":"\u8FD8\u6CA1\u6709\u6A21\u578B\u53D8\u91CF","env.new":"+ \u65B0\u5EFA\u6A21\u578B\u53D8\u91CF","env.name":"\u53D8\u91CF\u540D","env.namePlaceholder":"\u4F8B\u5982 SHARED_MODEL","env.nameHint":"\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u4EC5\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\uFF1B\u6539\u540D\u4F1A\u81EA\u52A8\u540C\u6B65\u5F15\u7528\u5B83\u7684\u8282\u70B9\u3002","env.model":"\u6A21\u578B\uFF08provider / model\uFF09","env.modelPlaceholder":"\u9009\u62E9 DSH \u6A21\u578B","env.modelMissing":"\u8BF7\u9009\u62E9 provider/model\uFF08\u5F53\u524D\u4E3A\u7A7A\uFF09","env.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","env.maxTokens":"\u6700\u5927\u8F93\u51FA Token\uFF08\u53EF\u9009\uFF09","env.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","env.completionHint":"\u4EFB\u586B\u4E00\u4E2A\u53C2\u6570\u5373\u8986\u76D6\u5F15\u7528\u8282\u70B9\u7684\u6E29\u5EA6/\u6700\u5927 Token/\u63A8\u7406\u5F3A\u5EA6\uFF1B\u5168\u90E8\u7559\u7A7A\u5219\u4F7F\u7528\u5404\u8282\u70B9\u81EA\u5DF1\u7684\u53C2\u6570\u3002","env.description":"\u8BF4\u660E\uFF08\u53EF\u9009\uFF09","env.delete":"\u5220\u9664\u53D8\u91CF","env.deleteHint":"\u5220\u9664\u4F1A\u628A\u5F15\u7528\u8BE5\u53D8\u91CF\u7684 LLM \u8282\u70B9\u5207\u56DE\u8282\u70B9\u6A21\u578B\uFF08\u4E0D\u518D\u5F15\u7528\u53D8\u91CF\uFF09\u3002","env.close":"\u5173\u95ED","inspector.knowledgeBase":"\u77E5\u8BC6\u5E93","inspector.knowledgeNone":"\u672A\u9009\u62E9\u77E5\u8BC6\u5E93","inspector.knowledgeBaseHint":"\u9009\u62E9\u672C\u5730\u77E5\u8BC6\u5E93\uFF1B\u9700\u5148\u5728\u300C\u77E5\u8BC6\u5E93\u300D\u9762\u677F\u521B\u5EFA\u5E76\u6DFB\u52A0\u6587\u6863\u3002","inspector.knowledgeManage":"\u7BA1\u7406\u77E5\u8BC6\u5E93","inspector.knowledgeQuery":"\u67E5\u8BE2\u6A21\u677F","inspector.knowledgeQueryHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.knowledgeTopK":"Top K\uFF081\u201310\uFF09","inspector.knowledgeThreshold":"\u5F97\u5206\u9608\u503C\uFF08\u53EF\u9009\uFF09","inspector.knowledgeHint":"\u6309 [n] \u6807\u9898 (chunk, score) \u4E0E\u6B63\u6587\u683C\u5F0F\u5316\u68C0\u7D22\u7ED3\u679C\u4F5C\u4E3A\u8F93\u51FA\u6587\u672C\uFF1B\u65E0\u547D\u4E2D\u65F6\u8F93\u51FA\u4E3A\u7A7A\u3002\u4E5F\u53EF\u5728\u4E0B\u6E38\u5F15\u7528 sources / count \u5B57\u6BB5\u3002"},gk={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"Save","toolbar.run":"Run","toolbar.stop":"Stop","toolbar.monitor":"Monitor","toolbar.knowledge":"Knowledge","toolbar.modelVars":"Model variables","toolbar.modelVarsTitle":"Workflow environment variables (LLM)","toolbar.reload":"Reload","toolbar.untitled":"New workflow","toolbar.dirty":"Unsaved","toolbar.saved":"Saved","toolbar.default":"Default template","toolbar.apps":"Workflows","toolbar.new":"New","toolbar.duplicate":"Duplicate","toolbar.duplicateConfirm":"There are unsaved changes; the saved version will be duplicated. Continue?","toolbar.delete":"Delete","toolbar.undo":"Undo","toolbar.redo":"Redo","toolbar.deleteConfirm":"Delete the current workflow? This cannot be undone.","toolbar.switchConfirm":"There are unsaved changes. Switch workflows anyway?","toolbar.import":"Import DSL","toolbar.export":"Export DSL","toolbar.importConfirm":"Importing a Dify DSL replaces the current canvas. Unsaved changes will be lost. Continue?","toolbar.imported":"Dify DSL imported (not saved yet)","toolbar.exported":"Dify DSL exported","toolbar.loading":"Loading\u2026","palette.title":"Nodes","palette.start":"Start","palette.llm":"LLM","palette.agent":"Agent","palette.tool":"Tool","palette.iteration":"Iteration","palette.questionClassifier":"Question Classifier","palette.parameterExtractor":"Parameter Extractor","palette.aggregator":"Variable Aggregator","palette.documentExtractor":"Document Extractor","palette.listOperator":"List Operator","palette.end":"Output","palette.answer":"Answer","palette.startDesc":"Workflow entry and user input","palette.llmDesc":"Call a DSH model","palette.questionClassifierDesc":"Classify input into preset categories with an LLM","palette.parameterExtractorDesc":"Extract structured parameters from input","palette.aggregatorDesc":"Pick the first available variable to merge branches","palette.documentExtractorDesc":"Extract text from local text/PDF/Office documents","palette.listOperatorDesc":"Filter, extract, sort or limit arrays","palette.endDesc":"Return workflow results to the caller","palette.answerDesc":"Terminal answer output (Chatflow style)","palette.hint":"Click or drag a node onto the canvas, then connect handles. Select a node to edit it on the right.","palette.clickHint":"Click to add or drag onto the canvas","inspector.title":"Node properties","inspector.empty":"Select a node to edit its properties. Backspace / Delete removes the selected node or edge.","inspector.titleField":"Node name","inspector.input":"User input","inspector.systemPrompt":"System prompt (optional)","inspector.prompt":"Prompt template","inspector.promptHint":"Use {{input}} for the upstream text.","inspector.promptMessages":"Prompt messages","inspector.promptMessagesHint":"Each message supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; system messages usually come first.","inspector.jinja2":"Jinja2","inspector.jinja2ToggleTitle":"Switch this message between plain text and Jinja2","inspector.jinja2ModeHint":"Jinja2 templates (Nunjucks dialect) use mapped input variables; when enabled this message is rendered as Jinja2.","inspector.jinja2Placeholder":"e.g. {% for item in items %}{{ loop.index }}. {{ item }}{% endfor %}","inspector.jinja2Vars":"Jinja2 input variables","inspector.jinja2VarsHint":"Map workflow values to Jinja2 variables; use {{ name }} in the template. Each value must be a single reference (like {{input}} or {{#nodes.<id>.<field>#}}); JSON arrays/objects are parsed automatically. The template only sees these mapped variables (input/nodes/vars are not implicitly available); renaming a variable rewrites its name in templates.","inspector.jinja2VarName":"Variable name","inspector.jinja2VarValue":"Reference","inspector.jinja2VarNamePlaceholder":"e.g. items","inspector.jinja2VarValuePlaceholder":"e.g. {{input}}","inspector.jinja2AddVar":"+ Add input variable","inspector.jinja2RemoveVar":"Remove","inspector.jinja2NoVars":"No input variables mapped yet; the template can only use constants.","inspector.context":"Context","inspector.contextEnabled":"Enable context variable","inspector.contextVariable":"Context variable","inspector.contextPlaceholder":"e.g. {{#nodes.knowledge_1.result#}}","inspector.contextHint":"Choose one upstream variable as context (such as a knowledge-retrieval result/text). {{#context#}} in normal prompt messages is replaced with its value. Jinja2 messages are not substituted automatically; map it explicitly as an input variable.","inspector.contextInsert":"Insert {{#context#}} into the last plain user message","inspector.contextNotUsed":"Context is enabled, but no plain prompt message contains {{#context#}}; it will not enter the prompt, although citations are still emitted.","inspector.contextPlaceholderDisabled":"The prompt contains {{#context#}}, but context is disabled; it will render as empty text.","inspector.contextMissingVariable":"Context is enabled but no variable is selected; it will render as empty context.","inspector.contextCitationsHint":"When context references a knowledge-retrieval node, its sources become the LLM citations field and are shown in the run result.","inspector.vision":"Vision (image input)","inspector.visionEnabled":"Enable image input (vision)","inspector.visionPaths":"Local image paths (one per line)","inspector.visionPlaceholder":"e.g. C:\\images\\chart.png","inspector.visionHint":"Local images are read at run time and sent as DSH image content; PNG/JPEG/WebP/GIF, up to 8 images. Dify file variables are not migrated; this uses local paths. Text-only models receive DSH text placeholders.","inspector.visionEmpty":"Vision is enabled, but no image paths are configured; this run sends no images.","inspector.visionDetail":"Image detail","inspector.visionDetailHigh":"High","inspector.visionDetailLow":"Low","inspector.visionDetailHint":"Dify-compatible field; DSH currently sizes request images through its attachment service, so this does not change runtime behavior.","inspector.messageRole":"Message role","inspector.roleSystem":"System","inspector.roleUser":"User","inspector.roleAssistant":"Assistant","inspector.addMessage":"+ Add message","inspector.addSystem":"+ System","inspector.addUser":"+ User","inspector.addAssistant":"+ Assistant","inspector.moveMessageUp":"Move up","inspector.moveMessageDown":"Move down","inspector.removeMessage":"Remove","inspector.model":"Model","inspector.modelDefault":"DSH default model","inspector.modelNone":"No model available","inspector.endHint":"The Output node writes configured variables into result.outputs; without variables it passes through the upstream text.","inspector.outputs":"Output variables","inspector.outputsHint":"Configured variables are exposed in result.outputs; names must be unique across the workflow. Leave empty to keep the legacy pass-through behavior.","inspector.outputVariableName":"Variable name","inspector.outputVariableValue":"Source","inspector.outputVariableType":"Type","inspector.outputAddVariable":"+ Add output variable","inspector.outputRemoveVariable":"Remove","inspector.outputMoveUp":"Move up","inspector.outputMoveDown":"Move down","inspector.outputEmpty":"No output variables configured; the upstream text is passed through.","inspector.classifierHint":"Runs the model and follows exactly one selected class branch. Downstream input is class_name; available variables: class_name, class_label, class_id, usage. Connect an outgoing edge for every class; a missing edge fails the run when that class is selected.","inspector.classifierQuery":"Input variable","inspector.classifierQueryHint":"Supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; defaults to {{input}}.","inspector.classifierInstruction":"Classification instruction (optional)","inspector.classifierInstructionHint":"Additional rules for the model; variable references are supported and included with the class list.","inspector.classifierClasses":"Classes","inspector.classifierClassesHint":"Category descriptions are shown to the model and returned as class_name. Branch labels appear in the editor/handles and are returned as class_label. Each class id is an outgoing handle; deleting a class removes its edges.","inspector.classifierClassLabel":"Branch label","inspector.classifierClassLabelPlaceholder":"e.g. Math","inspector.classifierClassName":"Category description","inspector.classifierClassNamePlaceholder":"Describe the inputs that belong here, e.g. math or logic questions","inspector.classifierAddClass":"+ Add class","inspector.classifierRemoveClass":"Remove","inspector.classifierMoveUp":"Move up","inspector.classifierMoveDown":"Move down","inspector.classifierDefaultLabel":"Class","inspector.classifierModelHint":"Leave empty to use the DSH default model; model, temperature, max tokens and reasoning effort can be overridden.","inspector.extractorHint":"Uses a model to extract parameters from the input. Each parameter becomes an output field; downstream input is the JSON of all parameters. Available variables: each parameter name, __is_success, __reason, __usage; __is_success is 1 on success.","inspector.extractorQuery":"Input variable","inspector.extractorQueryHint":"Supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; defaults to {{input}}.","inspector.extractorInstruction":"Instruction (optional)","inspector.extractorInstructionHint":"Additional extraction rules; variable references are supported.","inspector.extractorParameters":"Parameters to extract","inspector.extractorParametersHint":"Names start with a letter or underscore and are at most 30 characters. Descriptions are sent to the model in the schema; Required is used for prompting and result validation.","inspector.extractorAddParameter":"+ Add parameter","inspector.extractorRemoveParameter":"Remove","inspector.extractorMoveUp":"Move up","inspector.extractorMoveDown":"Move down","inspector.extractorParameterName":"Name","inspector.extractorParameterType":"Type","inspector.extractorParameterDescription":"Description","inspector.extractorParameterRequired":"Required","inspector.extractorParameterOptions":"Enum options (comma separated, optional)","inspector.extractorParameterOptionsHint":"String parameters only; used as an enum constraint for the model and result validation, exported as the select type.","inspector.extractorParameterDescriptionPlaceholder":"Describe the parameter, e.g. user name","inspector.extractorParameterDefaultDescription":"Describe the parameter to extract","inspector.extractorEmpty":"No parameters configured; add at least one before saving or running.","inspector.extractorModelHint":"Leave empty to use the DSH default model; model, temperature, max tokens and reasoning effort can be overridden.","inspector.aggregatorHint":"Selects the first executed variable in list order; references to unexecuted branches are skipped. Without grouping the output is output; with grouping enabled the outputs are <group>.output and the primary output is the first matched group. If no candidate is available, the node succeeds with an empty output and no output field.","inspector.aggregatorOutputType":"Output type (hint)","inspector.aggregatorOutputTypeHint":"Used for DSL and editor hints; the selected value is preserved at run time.","inspector.aggregatorVariables":"Variables (in priority order)","inspector.aggregatorVariablesHint":"Each entry must be a single reference; the first resolvable reference is selected. Available variables are listed below.","inspector.aggregatorVariablePlaceholder":"e.g. {{#nodes.tpl_a.text#}}","inspector.aggregatorAddVariable":"+ Add variable","inspector.aggregatorRemoveVariable":"Remove","inspector.aggregatorMoveUp":"Move up","inspector.aggregatorMoveDown":"Move down","inspector.aggregatorEmpty":"No variables configured; add at least one before saving or running.","inspector.aggregatorGroupEnabled":"Enable grouping","inspector.aggregatorGroupEnabledHint":"When enabled, multiple groups can be aggregated; each group picks its first available input. Downstream references use {{#nodes.<id>.<group>.output#}}.","inspector.aggregatorGroups":"Groups","inspector.aggregatorAddGroup":"+ Add group","inspector.aggregatorGroupName":"Group name","inspector.aggregatorGroupRemove":"Remove group","inspector.aggregatorGroupHint":"Group names start with a letter or underscore, are unique and at most 30 characters; renaming a group does not update downstream references.","inspector.documentHint":"Reads local files and extracts text. The input may resolve to one path or a JSON array of paths. PDF/DOCX/XLSX/PPTX use the DSH-bundled Python helper; text-like formats are handled in Node. Each file is capped at 20 MB; an empty input succeeds with empty text.","inspector.documentSource":"Input (local path or JSON array)","inspector.documentSourceHint":'Supports templates such as {{input}} or {{#nodes.start.input#}}. The value may be one local path or a JSON string array (for example ["C:/docs/a.pdf","C:/docs/b.docx"]). Relative paths resolve from the Host process working directory.',"inspector.documentFormatsHint":"Supports txt/md/html/xml/log/ini/toml/code text, json, yaml/yml and csv/tsv; plus pdf (pypdf), docx (python-docx), xlsx (openpyxl) and pptx (python-pptx). doc/xls/ppt, images and audio/video are not supported.","inspector.listHint":"The input must resolve to JSON array text. Operations run in the order filter \u2192 extract Nth \u2192 sort \u2192 take first N; an empty array skips all operations. The item type controls strict validation and which operators are available.","inspector.listSource":"Input (JSON array)","inspector.listSourceHint":"Supports templates such as {{input}} or {{#nodes.<id>.result#}}; the resolved value must be JSON array text.","inspector.listItemType":"Item type","inspector.listItemTypeHint":"Elements are strictly validated against this type at run time; mismatches return LIST_SOURCE_TYPE_MISMATCH.","inspector.listFilter":"Filter conditions","inspector.listFilterEnabled":"Enable filter","inspector.listFilterAdd":"+ Add condition","inspector.listFilterRemove":"Remove","inspector.listFilterKey":"File field","inspector.listFilterOperator":"Operator","inspector.listFilterValue":"Value","inspector.listFilterEmpty":"With filtering enabled and no conditions, the result is empty (same as the reference implementation).","inspector.listConditionValuePlaceholder":"Value (variables supported)","inspector.listFileListPlaceholder":'List value, e.g. ["image"] or image,document',"inspector.listExtract":"Extract item","inspector.listExtractEnabled":"Enable extract Nth","inspector.listExtractSerial":"Index (1-based, variables supported)","inspector.listExtractHint":"Runs after filtering and before sorting/limiting; out-of-range or invalid indexes return LIST_INVALID_INDEX.","inspector.listOrder":"Sort","inspector.listOrderEnabled":"Enable sort","inspector.listOrderDirection":"Direction","inspector.listOrderAsc":"Ascending","inspector.listOrderDesc":"Descending","inspector.listOrderKey":"File field","inspector.listOrderHint":"Strings sort by Unicode code point; numbers and booleans by value; file arrays by the selected field.","inspector.listLimit":"Take first N","inspector.listLimitEnabled":"Enable top N","inspector.listLimitSize":"Count","inspector.listLimitHint":"0 returns an empty array; a negative value disables the limit.","inspector.listOutputHint":"Outputs: result (JSON array text, same as primary output), first_record, last_record, count. For an empty array first_record/last_record are empty strings.","inspector.answer":"Answer","inspector.answerHint":"Supports variables (for example {{input}}, {{#nodes.<id>.text#}}); Answer is a terminal node with no outgoing edge. Multiple answer branches are allowed.","inspector.delete":"Delete node","inspector.runTo":"Run to this node","inspector.runToHint":"Execute from Start along the active path up to this node; later nodes are skipped and no run-history entry is written.","inspector.runSingle":"Run node only","inspector.runSingleHint":"Execute only this node (no upstream/downstream); provide input manually and no run-history entry is written.","run.title":"Run result","run.hint":"Click Run to execute the workflow.","run.empty":"(empty model response)","run.clear":"Clear","run.history":"History","run.historyTitle":"Run history","run.historyView":"History","run.historySuccess":"success","run.historyFailed":"failed","run.historyEmpty":"No runs recorded yet","run.historyStream":"stream","run.clearHistory":"Clear history","run.clearHistoryConfirm":"Clear all run history for this workflow? This cannot be undone.","run.backToResult":"Back to result","run.previewOutput":"Stopped at node","run.previewHint":"Executed only up to this node (later nodes skipped; no run-history entry)","run.singleOutput":"Node only","run.singleHint":"Executed only this node (no upstream/downstream; no run-history entry)","single.title":"Run node only","single.desc":"Only the selected node runs; upstream and downstream nodes are skipped.","single.input":"Input (passed as this node's input)","single.note":"Upstream outputs and variables are empty; templates referencing them may fail.","single.run":"Run","single.cancel":"Cancel","run.stop":"Stop run","run.cancelled":"Run cancelled","monitor.title":"Run monitoring","monitor.subtitle":"Based on retained run history","monitor.retention":"Most recent 20 runs per workflow","monitor.refresh":"Refresh","monitor.close":"Close","monitor.loading":"Loading monitoring data\u2026","monitor.error":"Failed to load monitoring data","monitor.empty":"No run data yet","monitor.totalRuns":"Total runs","monitor.successRate":"Success rate","monitor.avgDuration":"Avg duration","monitor.totalTokens":"Total tokens","monitor.success":"success","monitor.failed":"failed","monitor.cancelled":"cancelled","monitor.appsWithRuns":"workflows with runs","monitor.totalDuration":"total time","monitor.inputTokens":"in","monitor.outputTokens":"out","monitor.byWorkflow":"By workflow","monitor.recentRuns":"Recent runs","monitor.appColumn":"Workflow","monitor.runs":"Runs","monitor.rate":"Success","monitor.avg":"Avg","monitor.tokens":"Tokens","monitor.lastRun":"Last run","kb.title":"Knowledge base","kb.subtitle":"Local documents \xB7 chunking \xB7 BM25 lexical retrieval (v1)","kb.refresh":"Refresh","kb.close":"Close","kb.name":"Name","kb.description":"Description (optional)","kb.create":"Create knowledge base","kb.empty":"No knowledge bases yet. Create one first.","kb.selectHint":"Select a knowledge base on the left to manage documents and test retrieval.","kb.documents":"Documents","kb.addDoc":"Add document","kb.docTitle":"Document title (optional)","kb.docText":"Document text (plain text)","kb.docTitlePlaceholder":"e.g. Product notes","kb.docTextPlaceholder":"Paste plain text to ingest\u2026","kb.docAdd":"Add document","kb.docDelete":"Delete","kb.docDeleteConfirm":"Delete this document?","kb.kbDelete":"Delete knowledge base","kb.kbDeleteConfirm":"Delete this knowledge base and all its documents? This cannot be undone.","kb.chunks":"chunks","kb.noDocs":"No documents yet","kb.testTitle":"Retrieval test","kb.query":"Query","kb.queryPlaceholder":"Enter a question or keywords\u2026","kb.topK":"Top K","kb.search":"Search","kb.searching":"Searching\u2026","kb.noHits":"No hits","kb.score":"score","kb.totalChunks":"total chunks","kb.loading":"Loading\u2026","kb.nameRequired":"Enter a knowledge base name.","kb.textRequired":"Enter document text.","kb.queryRequired":"Enter a query.","kb.pickFile":"Read text file","kb.pickFileHint":"Supports .txt / .md / .json / .csv / .log (up to 300,000 chars)","kb.fileEmpty":"The file is empty.","kb.fileTooLarge":"The file exceeds the 300,000 character limit.","kb.fileReadFailed":"Failed to read the file.","run.step":"Node","run.output":"Final output","run.live":"Streaming","run.liveWaiting":"Waiting for model output\u2026","run.reasoning":"Reasoning","run.citations":"Citations","run.classBranch":"Class","run.extractFailed":"Extraction validation failed","run.outputs":"Output variables","run.nodeRunning":"running\u2026","run.nodeDone":"done","run.nodeError":"error","run.retrying":"retrying","run.retries":"retries","run.fallbackDefault":"default value","run.fallbackFailBranch":"fail branch","run.defaultInput":"Enter the text to process","run.confirmReload":"There are unsaved changes. Reload anyway?","status.loading":"Loading workflow\u2026","status.saved":"Saved","status.running":"Running\u2026","status.runningTo":"Running to","status.runningSingle":"Running node only","status.done":"Run finished","status.ranTo":"Stopped at","status.ranSingle":"Ran node only","status.dirty":"Unsaved changes","palette.section.basic":"Basic","palette.section.model":"Model","palette.section.logic":"Logic & data","palette.template":"Template","palette.templateDesc":"Compose text and variables","palette.ifElse":"If / else","palette.ifElseDesc":"Route to true / false branches","palette.assigner":"Variable assigner","palette.assignerDesc":"Write workflow variables for downstream nodes","inspector.nodeId":"Node ID","inspector.template":"Template","inspector.templateHint":"Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}}.","inspector.varHint":"Variables: {{input}} is the upstream text; {{#nodes.<id>.text#}} reads a node output; {{#vars.<name>#}} reads a variable.","inspector.ifElseHint":"When the condition passes, the true outlet is used; otherwise the false outlet.","inspector.logic":"Combine conditions","inspector.logicAnd":"All must match (AND)","inspector.logicOr":"Any may match (OR)","inspector.condition":"Condition","inspector.conditionLeft":"Left value","inspector.conditionOperator":"Operator","inspector.conditionRight":"Right value","inspector.addCondition":"+ Add condition","inspector.remove":"Remove","inspector.assignments":"Variable assignments","inspector.assignmentName":"Variable name","inspector.assignmentValue":"Value","inspector.addAssignment":"+ Add variable","inspector.assignerHint":"Assignments run in order; downstream nodes read them with {{#vars.<name>#}}.","operator.equals":"equals","operator.notEquals":"does not equal","operator.contains":"contains","operator.notContains":"does not contain","operator.startsWith":"starts with","operator.endsWith":"ends with","operator.isEmpty":"is empty","operator.isNotEmpty":"is not empty","operator.gt":"greater than (number)","operator.lt":"less than (number)","operator.gte":"greater than or equal","operator.lte":"less than or equal","run.variables":"Variables","run.branchTrue":"true branch","run.branchFalse":"false branch","run.iterationItem":"Iteration","palette.section.code":"Code & network","palette.code":"Code","palette.codeDesc":"Run a Python / JavaScript snippet","palette.http":"HTTP","palette.httpDesc":"Make a guarded HTTP request","palette.agentDesc":"Run a real DSH agent with a tool loop","palette.toolDesc":"Complete a tool task through a DSH agent tool loop","palette.iterationDesc":"Run ordered steps for each array item","palette.section.knowledge":"Knowledge","palette.knowledge":"Knowledge retrieval","palette.knowledgeDesc":"Retrieve relevant chunks from a local knowledge base","inspector.language":"Language","inspector.code":"Code","inspector.codeHint":"Define main(inputs) returning a JSON-serializable value; inputs contains input, vars and nodes.","inspector.method":"Method","inspector.url":"URL","inspector.headers":"Request headers","inspector.headerName":"Header name","inspector.headerValue":"Value","inspector.addHeader":"+ Add header","inspector.body":"Request body","inspector.timeout":"Timeout (ms)","inspector.httpHint":"Variables work in URL, headers and body; redirects are not followed; private and loopback addresses are blocked.","inspector.modelDefaultOption":"DSH default model (follow settings)","inspector.modelOverrideHint":"Leave empty to use the current DSH default. You can override provider/model per node and set temperature and reasoning effort.","inspector.modelVariableMode":"Use a workflow model variable (shared)","inspector.modelVariable":"Model variable","inspector.modelVariableMissingOption":"missing variable","inspector.modelVariableMissingHint":"The referenced model variable does not exist; create it in the Model variables panel or choose another one.","inspector.modelVariableBound":"Effective model:","inspector.modelVariableParamsOverride":"parameters from variable","inspector.modelVariableParamsOverrideHint":"This model variable sets completion parameters; node temperature, max tokens and reasoning effort are ignored.","inspector.modelVariableHint":"Model variables are shared by LLM nodes; changing one updates every node that references it. If the variable has no completion parameters, node temperature, max tokens and reasoning effort remain the fallback.","inspector.manageModelVariables":"Manage model variables","inspector.temperature":"Temperature (optional, 0\u20132)","inspector.reasoningEffort":"Reasoning effort (optional)","inspector.maxTokens":"Max output tokens (optional)","inspector.separateReasoning":"Separate <think> reasoning tags","inspector.separateReasoningHint":"When enabled, <think>\u2026</think> content moves from text into reasoning_content; native DSH reasoning is always streamed separately.","inspector.llmParamsHint":"The DSH LLM service currently accepts temperature, max_tokens and reasoning_effort; top_p, frequency penalty, presence penalty and stop are not available yet.","inspector.structuredOutput":"Enable structured output","inspector.structuredOutputHint":"DSH has no native response_format: when enabled, the JSON Schema is added to the prompt and the model output is parsed and validated. A non-conforming answer fails the node.","inspector.schemaFields":"Fields","inspector.schemaJson":"JSON Schema","inspector.schemaAi":"AI generate","inspector.schemaAiHint":"Describe the fields, types and required fields in natural language. The current LLM node model (or the DSH default) generates a JSON Schema; the result replaces the current Schema.","inspector.schemaAiPlaceholder":"e.g. Extract the review sentiment (positive/negative/neutral), a confidence score 0\u20131, and a short summary.","inspector.schemaAiDescription":"Schema description","inspector.schemaAiGenerate":"Generate JSON Schema","inspector.schemaAiGenerating":"Generating\u2026","inspector.schemaAiDescriptionRequired":"Describe the fields you want first.","inspector.schemaAiResultHint":"After generation the editor switches to the JSON Schema tab; you can keep editing there or switch back to Fields for top-level changes.","inspector.schemaAddField":"+ Add field","inspector.schemaRemoveField":"Remove","inspector.schemaFieldName":"Field name","inspector.schemaFieldType":"Type","inspector.schemaFieldDescription":"Description (optional)","inspector.schemaFieldRequired":"Required","inspector.schemaFieldEnumValues":"Enum values (comma-separated)","inspector.schemaEmpty":"Schema is empty","inspector.schemaInvalidPrefix":"Invalid schema: ","inspector.schemaMustObject":"Schema must be a JSON object","inspector.schemaFieldsUnsupported":"This schema cannot be shown in the field editor (root must be object with object properties); edit it in JSON Schema.","inspector.structuredOutputResultHint":"On success the validated JSON is output as text and structured_output; top-level fields are available as {{#nodes.<id>.structured_output.<field>#}}.","inspector.errorHandling":"Error handling","inspector.errorHandlingHint":'After retries are exhausted, continue with the configured strategy; a fail branch needs an edge from the "error" outlet below the node.',"inspector.retryOnFailure":"Retry on failure","inspector.retryMax":"Max retries (1\u201310)","inspector.retryInterval":"Retry interval (ms, 100\u20135000)","inspector.retryBackoff":"Exponential backoff","inspector.retryBackoffHint":"When enabled, the wait grows by the backoff multiplier and is capped by the max interval; otherwise a fixed interval is used.","inspector.retryMultiplier":"Backoff multiplier (1\u201310)","inspector.retryMaxInterval":"Max backoff interval (ms)","inspector.retryHint":"Only transient failures such as networks, model services, timeouts and 5xx responses are retried; cancellations and deterministic configuration errors are not.","inspector.errorStrategy":"Fallback strategy","inspector.errorStrategyNone":"Stop the run (default)","inspector.errorStrategyDefault":"Continue with default values","inspector.errorStrategyFailBranch":"Take the fail branch","inspector.defaultValues":"Default outputs on failure","inspector.defaultValuesHint":'Only used with "Continue with default values"; text becomes the next node input, other fields are referenced as {{#nodes.<id>.<field>#}}.',"inspector.defaultValueAdd":"+ Add default output","inspector.defaultValueRemove":"Remove","inspector.defaultValueKey":"Output field","inspector.defaultValueType":"Type","inspector.defaultValueValue":"Default value","inspector.defaultValueKeyPlaceholder":"Field name","inspector.failBranchHint":'Connect the "error" outlet below the node to an error handler. On failure the node exposes error_message and error_type, then continues along the fail branch.',"inspector.defaultValueErrorsHint":"On failure error_message and error_type are always added; default value types are preserved in Dify DSL.","inspector.vars":"Available variables","inspector.varInput":"upstream output","inspector.varPrefix":"variable","inspector.copied":"Copied: ","inspector.copyFailed":"Copy failed (clipboard unavailable)","inspector.copyVar":"Click to copy reference","inspector.agentTask":"Task / prompt","inspector.agentTaskHint":"Supports variables; sent as the user message to the DSH agent.","inspector.agentPreset":"Agent preset (optional)","inspector.agentPresetHint":"Empty uses the deployment default (standard); for example standard / minimal / ptc / cordis, as installed here.","inspector.agentCwd":"Working directory (optional)","inspector.agentCwdHint":"Empty uses the DSH default working directory; the agent runs tools there.","inspector.agentTimeout":"Timeout (ms)","inspector.agentMaxSteps":"Max steps (optional, soft cap)","inspector.agentModelNote":"Agent nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.","inspector.agentHint":"Creates a real DSH agent session with a tool loop. Tool calls that need approval stay paused until approved in that session or the timeout expires.","inspector.toolBridgeHint":"DSH exposes no plugin API that executes a tool by name. The Tool node completes a task through a DSH agent tool loop: calls still pass through permissions, approval and the sandbox. Dify tool marketplaces, provider/tool_name selections and parameter schemas cannot be migrated.","inspector.toolHints":"Tool hints (optional)","inspector.toolHintsHint":"Tool names the agent should try first (comma or newline separated). This is task guidance only, not an enforced limit; the selected preset decides which tools are available.","inspector.toolCatalog":"Tools visible to the host scope (read-only)","inspector.toolCatalogHint":"Lists entries returned by ctx.tools.getAll() in the plugin scope; preset-injected built-in tools may be absent. Actual availability follows the selected preset. Clicking adds a hint only; it grants nothing and does not restrict the agent.","inspector.toolCatalogEmpty":"No host tool catalog was read; the agent can still use the tools provided by its preset.","inspector.toolModelNote":"Tool nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.","inspector.toolHint":"Creates a real DSH agent session and lets the agent decide whether and how to call tools. Tool calls that need approval stay paused until approved in that session or the timeout expires. Dify provider/tool parameter bindings have no DSH equivalent.","inspector.toolOutputHint":"Outputs: text (primary), sessionId, provider, model, steps, toolCalls, turnEndReason, plus inputTokens/outputTokens/totalTokens when available.","inspector.iterationInput":"Iteration input (JSON array)","inspector.iterationInputHint":"Template supporting variables (default {{input}}). It must resolve to a JSON array; empty input means an empty array, up to 1000 items.","inspector.iterationParallel":"Run in parallel","inspector.iterationParallelHint":"Executes multiple items concurrently up to the limit; outputs stay in input order.","inspector.iterationParallelNums":"Maximum parallelism (1\u2013100)","inspector.iterationErrorMode":"Item failure handling","inspector.iterationErrorModeHint":"Applies only to a single item failure; cancellation always stops the run. Continue modes store null for the failed item; remove mode omits its output.","inspector.iterationErrorTerminated":"Stop the iteration (terminated)","inspector.iterationErrorContinue":"Continue with null for the failed item (continue-on-error)","inspector.iterationErrorRemove":"Continue and omit the failed output (remove-abnormal-output)","inspector.iterationFlatten":"Flatten array outputs","inspector.iterationFlattenHint":"When every item output is a JSON array, flatten all elements into one array; otherwise keep per-item strings or null.","inspector.iterationBody":"Body (ordered steps)","inspector.iterationBodyHint":"Steps run in order and each step output becomes the next input. Only linear regular nodes are supported; branches, question classifiers, nested iterations and explicit body edges are not supported yet.","inspector.iterationAddStep":"Add step\u2026","inspector.iterationNoBody":"No body steps yet; add at least one step.","inspector.iterationEditStep":"Edit","inspector.iterationMoveUp":"Up","inspector.iterationMoveDown":"Down","inspector.iterationRemoveStep":"Remove","inspector.iterationOutput":"Output","inspector.iterationOutputHint":"Each round reads the selected field from the selected child; the iteration output is a JSON array and step fields include output, iteration_length, failed and succeeded, plus inputTokens/outputTokens/totalTokens when model usage is present.","inspector.iterationOutputNode":"Output node","inspector.iterationOutputField":"Output field","inspector.iterationOutputFieldHint":"Defaults to text; other child field names (such as structured_output) are allowed.","inspector.iterationItemHint":"Child variables: {{#nodes.<iteration-id>.item#}} current item and {{#nodes.<iteration-id>.index#}} 0-based index; the first step also receives the item as {{input}}.","inspector.iterationBack":"Back to iteration","inspector.iterationChildHint":"Editing an iteration child step; it is saved with its iteration node and can reference the current item/index.","env.title":"Model variables (LLM environment variables)","env.subtitle":"Several LLM nodes can reference the same variable; editing it updates all referencing nodes. Only the LLM type is supported for now.","env.empty":"No model variables yet","env.new":"+ New model variable","env.name":"Variable name","env.namePlaceholder":"e.g. SHARED_MODEL","env.nameHint":"Start with a letter or underscore; use letters, digits and underscores only. Renaming updates referencing nodes automatically.","env.model":"Model (provider / model)","env.modelPlaceholder":"Choose a DSH model","env.modelMissing":"Choose a provider/model (currently empty)","env.temperature":"Temperature (optional, 0\u20132)","env.maxTokens":"Max output tokens (optional)","env.reasoningEffort":"Reasoning effort (optional)","env.completionHint":"Setting any parameter overrides the referencing nodes\u2019 temperature/max tokens/reasoning effort; leave all empty to use each node\u2019s own parameters.","env.description":"Description (optional)","env.delete":"Delete variable","env.deleteHint":"Deleting switches referencing LLM nodes back to node-level model selection.","env.close":"Close","inspector.knowledgeBase":"Knowledge base","inspector.knowledgeNone":"No knowledge base selected","inspector.knowledgeBaseHint":"Select a local knowledge base; create one and add documents in the Knowledge panel first.","inspector.knowledgeManage":"Manage knowledge bases","inspector.knowledgeQuery":"Query template","inspector.knowledgeQueryHint":"Supports variables; defaults to {{input}}.","inspector.knowledgeTopK":"Top K (1\u201310)","inspector.knowledgeThreshold":"Score threshold (optional)","inspector.knowledgeHint":'Formats retrieved chunks as "[n] title (chunk, score)" plus text for the output; empty when nothing matches. Downstream nodes can also reference the sources and count fields.'},wk={llm:"palette.llm","template-transform":"palette.template","variable-assigner":"palette.assigner",code:"palette.code",http:"palette.http",agent:"palette.agent",tool:"palette.tool","parameter-extractor":"palette.parameterExtractor","variable-aggregator":"palette.aggregator","document-extractor":"palette.documentExtractor","list-operator":"palette.listOperator","knowledge-retrieval":"palette.knowledge"},bk={terminated:"inspector.iterationErrorTerminated","continue-on-error":"inspector.iterationErrorContinue","remove-abnormal-output":"inspector.iterationErrorRemove"},Ye=class extends Error{constructor(t,r){super(t);xa(this,"code");this.name="StudioApiError",this.code=r}};function Tm(e){let n=`/workflow-canvas/${e}`;if(typeof document>"u")return n;try{let t=new URL(document.baseURI);return t.protocol!=="http:"&&t.protocol!=="https:"?n:(t.pathname.endsWith("/")||(t.pathname+="/"),t.search="",t.hash="",new URL(`workflow-canvas/${e}`,t).pathname)}catch{return n}}async function je(e,n={},t=12e4){let r=new AbortController,o=setTimeout(()=>r.abort(),t);try{let i;try{i=await fetch(Tm(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:n}),signal:r.signal,credentials:"same-origin"})}catch(c){throw r.signal.aborted?new Ye("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Ye(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${c instanceof Error?c.message:String(c)}`,"CONNECTION")}let s;try{s=await i.json()}catch{throw new Ye(`HTTP ${i.status}`,"PARSE")}let l=s!==null&&typeof s=="object"?s:{};if(!i.ok||l.ok===!1){let c=l.error!==null&&typeof l.error=="object"?l.error:{},u=typeof c.message=="string"?c.message:`HTTP ${i.status}`,f=typeof c.code=="string"?c.code:void 0;throw new Ye(u,f)}if(!("value"in l))throw new Ye("\u54CD\u5E94\u7F3A\u5C11 value","PARSE");return l.value}finally{clearTimeout(o)}}async function yk(e,n,t,r=6e5,o){let i=new AbortController,s=setTimeout(()=>i.abort(),r),l=()=>i.abort();o&&(o.aborted?i.abort():o.addEventListener("abort",l,{once:!0}));try{let c;try{c=await fetch(Tm(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:n}),signal:i.signal,credentials:"same-origin"})}catch(b){throw o?.aborted?new Ye("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new Ye("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Ye(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${b instanceof Error?b.message:String(b)}`,"CONNECTION")}if(!c.ok){let b=`HTTP ${c.status}`,g;try{let w=await c.json();typeof w.error?.message=="string"&&(b=w.error.message),typeof w.error?.code=="string"&&(g=w.error.code)}catch{}throw new Ye(b,g)}if(!(c.headers.get("content-type")??"").includes("ndjson")){let b="\u8FD0\u884C\u63A5\u53E3\u672A\u8FD4\u56DE\u4E8B\u4EF6\u6D41",g;try{let w=await c.json();typeof w.error?.message=="string"&&(b=w.error.message),typeof w.error?.code=="string"&&(g=w.error.code)}catch{}throw new Ye(b,g??"PARSE")}if(!c.body)throw new Ye("\u54CD\u5E94\u6CA1\u6709\u53EF\u8BFB\u6D41","PARSE");let f=c.body.getReader(),m=new TextDecoder,p="",h=b=>{let g=b.trim();if(g==="")return;let w;try{w=JSON.parse(g)}catch{throw new Ye("\u4E8B\u4EF6\u6D41\u5305\u542B\u975E\u6CD5 JSON","PARSE")}if(w!==null&&typeof w=="object"&&w.type==="run-error"){let y=w.error;throw new Ye(typeof y?.message=="string"?y.message:"\u8FD0\u884C\u5931\u8D25",typeof y?.code=="string"?y.code:"RUN_ERROR")}t(w)};for(;;){let{value:b,done:g}=await f.read();if(g)break;p+=m.decode(b,{stream:!0});let w=p.indexOf(`
`);for(;w>=0;){let y=p.slice(0,w);p=p.slice(w+1),h(y),w=p.indexOf(`
`)}}p+=m.decode(),p.trim()!==""&&h(p)}catch(c){throw o?.aborted?new Ye("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new Ye("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):c}finally{clearTimeout(s),o?.removeEventListener("abort",l)}}function Qs(e){try{let n=new Date(e);return Number.isNaN(n.getTime())?e:n.toDateString()===new Date().toDateString()?n.toLocaleTimeString():n.toLocaleString()}catch{return e}}function ea(e){return!Number.isFinite(e)||e<0?"\u2014":e<1e3?`${Math.round(e)} ms`:`${(e/1e3).toFixed(e<1e4?2:1)} s`}function Nm(e){return e===null||!Number.isFinite(e)?"\u2014":`${(e*100).toFixed(1)}%`}function ta(e){return new Intl.NumberFormat().format(Number.isFinite(e)?e:0)}function Em(e){let t=(e.status==="success"?e.result?.output||e.input||"":e.error?.message??"").replace(/\s+/g," ").trim();return t.length>140?`${t.slice(0,140)}\u2026`:t}var vk={start:"var(--dsw-alias-state-success-primary, #3aa675)",end:"var(--dsw-alias-state-idle-primary, #8b93a7)",answer:"var(--dsw-alias-state-success-primary, #3aa675)",llm:"var(--dsw-alias-button-info-fill, #4d7cff)","template-transform":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","if-else":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-assigner":"var(--dsw-alias-state-success-primary, #3aa675)",code:"var(--dsw-alias-button-info-fill, #4d7cff)",http:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)",agent:"var(--dsw-alias-button-info-fill, #4d7cff)",tool:"var(--dsw-alias-state-warn-primary, #d99a2b)",iteration:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","question-classifier":"var(--dsw-alias-state-success-primary, #3aa675)","parameter-extractor":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-aggregator":"var(--dsw-alias-state-success-primary, #3aa675)","document-extractor":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","list-operator":"var(--dsw-alias-button-info-fill, #4d7cff)","knowledge-retrieval":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)"},Mm={start:"START",end:"OUT",answer:"ANSWER",llm:"LLM","template-transform":"TPL","if-else":"IF","variable-assigner":"VAR",code:"CODE",http:"HTTP",agent:"AGENT",tool:"TOOL",iteration:"ITER","question-classifier":"QC","parameter-extractor":"PE","variable-aggregator":"AGG","document-extractor":"DOC","list-operator":"LIST","knowledge-retrieval":"KB"};function _m(e,n,t,r="output"){let o=`node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,i;if(e==="start")i={kind:e,title:t.start,input:t.input};else if(e==="llm")i={kind:e,title:t.llm,promptMessages:[{role:"user",text:"{{input}}"}]};else if(e==="template-transform")i={kind:e,title:t.template,template:"{{input}}"};else if(e==="if-else")i={kind:e,title:t.ifElse,logic:"and",conditions:[{left:"{{input}}",operator:"contains",right:""}]};else if(e==="variable-assigner")i={kind:e,title:t.assigner,assignments:[{name:"var1",value:"{{input}}"}]};else if(e==="code")i={kind:e,title:t.code,language:"python",code:`def main(inputs):
    return {"text": inputs.get("input", "")}
`};else if(e==="http")i={kind:e,title:t.http,method:"GET",url:"https://example.com",headers:[],body:"",timeoutMs:3e4};else if(e==="agent"||e==="tool")i={kind:e,title:e==="agent"?t.agent:t.tool,prompt:"{{input}}",systemPrompt:"",presetId:"",cwd:"",timeoutMs:18e4,...e==="tool"?{allowedTools:[]}:{}};else if(e==="iteration")i={kind:e,title:t.iteration,iteratorSource:"{{input}}",bodyOrder:[],outputNodeId:"",outputField:"text",isParallel:!1,parallelNums:10,errorHandleMode:"terminated",flattenOutput:!0};else if(e==="question-classifier"){let s=t.classLabel;i={kind:e,title:t.classifier,query:"{{input}}",instruction:"",classes:[{id:"class-1",name:`${s} 1`,label:`${s} 1`},{id:"class-2",name:`${s} 2`,label:`${s} 2`}]}}else e==="parameter-extractor"?i={kind:e,title:t.extractor,query:"{{input}}",instruction:"",parameters:[]}:e==="variable-aggregator"?i={kind:e,title:t.aggregator,outputType:"any",variables:[]}:e==="document-extractor"?i={kind:e,title:t.documentExtractor,documentSource:"{{input}}"}:e==="list-operator"?i={kind:e,title:t.listOperator,listSource:"{{input}}",listItemType:"string",listFilter:{enabled:!1,conditions:[]},listExtract:{enabled:!1,serial:"1"},listOrder:{enabled:!1,key:"",direction:"asc"},listLimit:{enabled:!1,size:10}}:e==="answer"?i={kind:e,title:t.answer,answer:"{{input}}"}:e==="knowledge-retrieval"?i={kind:e,title:t.knowledge,knowledgeBaseId:"",query:"{{input}}",topK:3,scoreThreshold:0}:e==="end"?i={kind:e,title:t.end,outputs:[{name:r,value:"{{input}}",type:"string"}]}:i={kind:e,title:t.end};return{id:o,type:e,position:n,data:i}}function xk(e){if(e.kind==="start")return e.input?.trim()||"\u2014";if(e.kind==="end"){let r=e.outputs??[];return r.length>0?r.map(o=>`${o.name} = ${o.value}`).join(`
`):"\u2014"}if(e.kind==="answer")return e.answer?.trim()||"{{input}}";if(e.kind==="question-classifier")return(e.classes??[]).map(o=>o.label||o.name).join(" / ")||"\u2014";if(e.kind==="parameter-extractor"){let r=e.parameters??[];return r.length>0?r.map(o=>`${o.name}: ${o.type}`).join(" \xB7 "):"\u2014"}if(e.kind==="variable-aggregator")return e.advancedSettings?.groupEnabled===!0?e.advancedSettings.groups.map(r=>r.groupName).join(" / ")||"\u2014":(e.variables??[]).join(" | ")||"\u2014";if(e.kind==="document-extractor")return e.documentSource?.trim()||"{{input}}";if(e.kind==="list-operator"){let r=[e.listSource?.trim()||"{{input}}"];return e.listFilter?.enabled&&r.push(`filter ${e.listFilter.conditions.length}`),e.listExtract?.enabled&&r.push(`#${e.listExtract.serial}`),e.listOrder?.enabled&&r.push(e.listOrder.direction==="desc"?"sort \u2193":"sort \u2191"),e.listLimit?.enabled&&r.push(`top ${e.listLimit.size}`),r.join(" \xB7 ")}if(e.kind==="template-transform")return e.template?.trim()||"{{input}}";if(e.kind==="if-else"){let r=e.conditions??[],o=r[0],i=o?`${o.left} ${o.operator} ${o.right}`.trim():"";return`IF / ELSE \xB7 ${e.logic==="or"?"OR":"AND"}${r.length>1?` \xD7 ${r.length}`:""}${i?`
${i}`:""}`}if(e.kind==="variable-assigner"){let r=e.assignments??[];return r.length>0?r.map(o=>`${o.name} = ${o.value}`).join(`
`):"\u2014"}if(e.kind==="code"){let r=e.language==="javascript"?"JavaScript":"Python",o=(e.code??"").split(`
`).find(i=>i.trim()!=="")??"";return o?`${r} \xB7 ${o.trim()}`:r}if(e.kind==="http")return`${e.method??"GET"} ${e.url??""}`.trim();if(e.kind==="agent"||e.kind==="tool"){let r=e.kind==="tool"?"\u5DE5\u5177 \xB7 Agent \u6865\u63A5":"Agent",o=e.kind==="tool"?e.allowedTools??[]:[],i=o.length>0?`
\u63D0\u793A\u5DE5\u5177\uFF1A${o.slice(0,4).join("\u3001")}${o.length>4?" \u7B49":""}`:"";return`${r} \xB7 ${e.presetId||"standard"}
${e.prompt?.trim()||"{{input}}"}${i}`}if(e.kind==="iteration"){let r=e.bodyOrder?.length??0,o=e.isParallel?`\u5E76\u884C ${e.parallelNums??10}`:"\u4E32\u884C";return`\u8FED\u4EE3 \xB7 ${r} \u6B65 \xB7 ${o}
${e.iteratorSource?.trim()||"{{input}}"}`}if(e.kind==="llm"){let o=[...Js(e)].reverse().find(l=>l.role==="user"),i=o?o.editionType==="jinja2"?`Jinja2 \xB7 ${(o.jinja2Text??"").trim()||"\u2014"}`:o.text.trim()||"{{input}}":"{{input}}",s=e.provider&&e.model?`${e.provider} / ${e.model}`:"";return s?`${s}
${i}`:i}if(e.kind==="knowledge-retrieval")return`\u77E5\u8BC6\u68C0\u7D22${e.knowledgeBaseId?"":"\uFF08\u672A\u9009\u62E9\u77E5\u8BC6\u5E93\uFF09"}
${e.query?.trim()||"{{input}}"}
Top K ${e.topK??3}`;let n=e.provider&&e.model?`${e.provider} / ${e.model}`:"",t=e.prompt?.trim()||"{{input}}";return n?`${n}
${t}`:t}var kk=["string","number","integer","boolean","object","array","enum"];function Ko(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Sk(e){if(Array.isArray(e.enum))return"enum";let n=e.type;return n==="number"||n==="integer"||n==="boolean"||n==="object"||n==="array"?n:n==="enum"?"enum":"string"}function oa(e){return e.map(n=>typeof n=="string"?n:JSON.stringify(n)).join(", ")}function Nk(e){return e.split(",").map(n=>n.trim()).filter(n=>n!=="").map(n=>{try{return JSON.parse(n)}catch{return n}})}function Ek(e){if(e.trim()==="")return{error:"empty"};let n;try{n=JSON.parse(e)}catch{return{error:"invalid"}}if(!Ko(n)||n.type!=="object")return{error:"invalid"};let t=n.properties===void 0?{}:n.properties;if(!Ko(t))return{error:"invalid"};let r=new Set(Array.isArray(n.required)?n.required.filter(i=>typeof i=="string"):[]),o=[];for(let[i,s]of Object.entries(t)){if(!Ko(s))return{error:"invalid"};let l=Sk(s);o.push({name:i,type:l,description:typeof s.description=="string"?s.description:"",required:r.has(i),enumText:l==="enum"&&Array.isArray(s.enum)?oa(s.enum):"",raw:s})}return{root:n,fields:o}}function _k(e,n){let t={},r=[];for(let i of n)i.name!==""&&(t[i.name]=i.raw,i.required&&r.push(i.name));let o={...e,type:"object",properties:t,required:r};return JSON.stringify(o,null,2)}function Ck(e,n){let t={...e};return n==="enum"?(delete t.type,delete t.properties,delete t.items,t.enum=Array.isArray(t.enum)&&t.enum.length>0?t.enum:["value"],t):(delete t.enum,t.type=n,n==="object"?(Ko(t.properties)||(t.properties={}),delete t.items):n==="array"?(Ko(t.items)||(t.items={type:"string"}),delete t.properties):(delete t.properties,delete t.items),t)}function Tk({field:e,allNames:n,index:t,onRename:r,onTypeChange:o,onRequiredChange:i,onDescriptionChange:s,onEnumChange:l,onRemove:c,t:u}){let[f,m]=(0,$.useState)(e.name),[p,h]=(0,$.useState)(e.description),[b,g]=(0,$.useState)(e.enumText);(0,$.useEffect)(()=>{m(e.name)},[e.name]),(0,$.useEffect)(()=>{h(e.description)},[e.description]),(0,$.useEffect)(()=>{g(e.enumText)},[e.enumText]);let w=()=>{let S=f.trim();if(S===e.name){m(e.name);return}if(S===""||n.some(N=>N===S)){m(e.name);return}r(t,S)},y=()=>{let S=p.trim();S!==e.description&&s(t,S)},E=()=>{let S=Nk(b);if(S.length===0){g(e.enumText);return}oa(S)!==e.enumText&&l(t,S)},v=S=>N=>{N.key==="Enter"&&(N.preventDefault(),S())};return(0,a.jsxs)("div",{className:"wfc-schema-row",children:[(0,a.jsxs)("div",{className:"wfc-schema-row-main",children:[(0,a.jsx)("input",{value:f,onChange:S=>m(S.target.value),onBlur:w,onKeyDown:v(w),placeholder:u("inspector.schemaFieldName"),"aria-label":u("inspector.schemaFieldName"),spellCheck:!1}),(0,a.jsx)("select",{value:e.type,onChange:S=>o(t,S.target.value),"aria-label":u("inspector.schemaFieldType"),children:kk.map(S=>(0,a.jsx)("option",{value:S,children:S},S))}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-schema-remove",onClick:()=>c(t),title:u("inspector.schemaRemoveField"),children:u("inspector.schemaRemoveField")})]}),(0,a.jsxs)("div",{className:"wfc-schema-row-sub",children:[(0,a.jsxs)("label",{className:"wfc-schema-required",children:[(0,a.jsx)("input",{type:"checkbox",checked:e.required,onChange:S=>i(t,S.target.checked)}),(0,a.jsx)("span",{children:u("inspector.schemaFieldRequired")})]}),(0,a.jsx)("input",{className:"wfc-schema-desc",value:p,onChange:S=>h(S.target.value),onBlur:y,onKeyDown:v(y),placeholder:u("inspector.schemaFieldDescription"),"aria-label":u("inspector.schemaFieldDescription"),spellCheck:!1})]}),e.type==="enum"&&(0,a.jsx)("input",{className:"wfc-schema-enum",value:b,onChange:S=>g(S.target.value),onBlur:E,onKeyDown:v(E),placeholder:u("inspector.schemaFieldEnumValues"),"aria-label":u("inspector.schemaFieldEnumValues"),spellCheck:!1})]})}function Mk({schemaText:e,onChange:n,t}){let r=(0,$.useMemo)(()=>Ek(e),[e]);if(r.error==="empty")return(0,a.jsx)("p",{className:"wfc-schema-unsupported",children:t("inspector.schemaEmpty")});if(r.error!==void 0||!r.root||!r.fields)return(0,a.jsx)("p",{className:"wfc-schema-unsupported",children:t("inspector.schemaFieldsUnsupported")});let o=r.root,i=r.fields,s=i.map(g=>g.name),l=g=>{n(_k(o,g))},c=()=>{let g=i.length+1,w=`field${g}`;for(;s.includes(w);)g+=1,w=`field${g}`;l([...i,{name:w,type:"string",description:"",required:!1,enumText:"",raw:{type:"string"}}])},u=(g,w)=>{l(i.map((y,E)=>E===g?{...y,name:w}:y))},f=(g,w)=>{l(i.map((y,E)=>{if(E!==g)return y;let v=Ck(y.raw,w);return{...y,type:w,raw:v,enumText:w==="enum"?oa(Array.isArray(v.enum)?v.enum:[]):""}}))},m=(g,w)=>{l(i.map((y,E)=>E===g?{...y,required:w}:y))},p=(g,w)=>{l(i.map((y,E)=>{if(E!==g)return y;let v={...y.raw};return w===""?delete v.description:v.description=w,{...y,description:w,raw:v}}))},h=(g,w)=>{l(i.map((y,E)=>{if(E!==g)return y;let v={...y.raw,enum:w};return{...y,raw:v,enumText:oa(w)}}))},b=g=>{l(i.filter((w,y)=>y!==g))};return(0,a.jsxs)("div",{className:"wfc-schema-editor",children:[i.map((g,w)=>(0,a.jsx)(Tk,{field:g,allNames:s,index:w,onRename:u,onTypeChange:f,onRequiredChange:m,onDescriptionChange:p,onEnumChange:h,onRemove:b,t},g.name)),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:c,children:t("inspector.schemaAddField")})})]})}function na(e){if(e==="true")return{stroke:"var(--dsw-alias-state-success-primary, #3aa675)"};if(e==="false")return{stroke:"var(--dsw-alias-state-error-primary, #e5604d)"};if(e==="fail-branch")return{stroke:"var(--dsw-alias-state-warning-primary, #e59a3a)",strokeDasharray:"6 4"}}function ra(e,n,t,r){return{name:e,nodes:n.map(o=>({id:String(o.id),type:o.data.kind,position:{x:o.position?.x??0,y:o.position?.y??0},data:JSON.parse(JSON.stringify(o.data??{})),...o.containerId?{containerId:String(o.containerId)}:{}})),edges:t.map(o=>({id:String(o.id),source:String(o.source),target:String(o.target),sourceHandle:typeof o.sourceHandle=="string"?o.sourceHandle:null,targetHandle:typeof o.targetHandle=="string"?o.targetHandle:null})),environmentVariables:JSON.parse(JSON.stringify(r??[]))}}function Dr(e){return JSON.stringify(e)}function We({id:e,data:n,selected:t}){let r=n,i=(0,$.useContext)(Cm)[e],s=Yp(),l=r.kind==="question-classifier"?(r.classes??[]).map(m=>m.id).join("|"):"";(0,$.useEffect)(()=>{s(e)},[l,e,s]);let c=vk[r.kind]??"var(--dsw-alias-state-idle-primary, #8b93a7)",u=Mm[r.kind]??"NODE",f=xk(r);return(0,a.jsxs)("div",{className:`wfc-node wfc-node-${r.kind}${t?" is-selected":""}${i?` is-${i}`:""}`,style:{"--node-accent":c},children:[r.kind!=="start"&&(0,a.jsx)(Vt,{type:"target",position:ce.Left,id:"in",className:"wfc-handle"}),(0,a.jsxs)("div",{className:"wfc-node-head",children:[(0,a.jsx)("span",{className:"wfc-node-badge",children:u}),(0,a.jsx)("span",{className:"wfc-node-title",children:r.title}),i&&(0,a.jsx)("span",{className:`wfc-node-runmark is-${i}`,"aria-hidden":"true",children:i==="done"?"\u2713":i==="error"?"!":""})]}),(0,a.jsx)("div",{className:"wfc-node-body",children:f}),r.kind==="if-else"&&(0,a.jsxs)("div",{className:"wfc-branch-labels","aria-hidden":"true",children:[(0,a.jsx)("span",{className:"wfc-branch-label is-true",children:"true"}),(0,a.jsx)("span",{className:"wfc-branch-label is-false",children:"false"})]}),r.kind==="question-classifier"&&(0,a.jsx)("div",{className:"wfc-class-branches",children:(r.classes??[]).map((m,p)=>(0,a.jsxs)("div",{className:"wfc-class-branch",children:[(0,a.jsx)("span",{className:"wfc-branch-label",children:m.label||`CLASS ${p+1}`}),(0,a.jsx)(Vt,{type:"source",position:ce.Right,id:m.id,className:"wfc-handle wfc-handle-class"})]},m.id))}),r.kind==="if-else"?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(Vt,{type:"source",position:ce.Right,id:"true",className:"wfc-handle wfc-handle-true"}),(0,a.jsx)(Vt,{type:"source",position:ce.Right,id:"false",className:"wfc-handle wfc-handle-false"})]}):r.kind==="question-classifier"?null:r.kind!=="end"&&r.kind!=="answer"?(0,a.jsx)(Vt,{type:"source",position:ce.Right,id:"out",className:"wfc-handle"}):null,r.errorStrategy==="fail-branch"&&r.kind!=="end"&&r.kind!=="answer"&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(Vt,{type:"source",position:ce.Bottom,id:"fail-branch",className:"wfc-handle wfc-handle-error"}),(0,a.jsx)("span",{className:"wfc-fail-branch-label","aria-hidden":"true",children:"error"})]})]})}var Im={start:We,llm:We,end:We,answer:We,"template-transform":We,"if-else":We,"variable-assigner":We,code:We,http:We,agent:We,tool:We,iteration:We,"question-classifier":We,"parameter-extractor":We,"variable-aggregator":We,"document-extractor":We,"list-operator":We,"knowledge-retrieval":We};function Ik(e){let[n,t]=(0,$.useState)(0);return(0,$.useEffect)(()=>{if(!(!e||typeof e.subscribe!="function"))return e.subscribe(()=>t(r=>r+1))},[e]),n}function Am({locale:e}){let n=Ik(e),t=(0,$.useCallback)(d=>{try{let x=e.bind(jo)(d);if(typeof x=="string")return x}catch{}return d in Ec?Ec[d]:d},[e,n]),[r,o]=(0,$.useState)(""),[i,s]=(0,$.useState)([]),[l,c]=(0,$.useState)("default"),[u,f,m]=Gp([]),[p,h,b]=Wp([]),[g,w]=(0,$.useState)([]),[y,E]=(0,$.useState)(null),[v,S]=(0,$.useState)(!1),[N,M]=(0,$.useState)(null),[O,I]=(0,$.useState)(!1),[H,J]=(0,$.useState)(null),[K,X]=(0,$.useState)(null),[G,_]=(0,$.useState)([]),[P,L]=(0,$.useState)([]),[z,q]=(0,$.useState)("fields"),[U,Q]=(0,$.useState)(""),[Z,oe]=(0,$.useState)(!1),[he,ie]=(0,$.useState)(null),pe=(0,$.useRef)(y),[we,de]=(0,$.useState)(null),[W,te]=(0,$.useState)(null),[fe,ge]=(0,$.useState)(null),[se,ae]=(0,$.useState)(null),[be,ke]=(0,$.useState)([]),[Ne,Re]=(0,$.useState)(!1),[ct,ut]=(0,$.useState)(!1),[ht,nt]=(0,$.useState)(null),[kt,gt]=(0,$.useState)(null),[Qt,Ve]=(0,$.useState)({}),[dt,it]=(0,$.useState)(!1),[St,Wn]=(0,$.useState)(""),[Pr,qo]=(0,$.useState)(!1),[Rr,Cn]=(0,$.useState)(null),[Lr,$r]=(0,$.useState)(!1),[ze,ia]=(0,$.useState)(null),[Uo,Yo]=(0,$.useState)(!1),[Go,Wo]=(0,$.useState)(null),[Hr,Vr]=(0,$.useState)(!1),[Xn,sa]=(0,$.useState)([]),[Xo,Jo]=(0,$.useState)(null),[De,Jn]=(0,$.useState)(null),[Zo,Qo]=(0,$.useState)(!1),[aa,zr]=(0,$.useState)(!1),[qe,wt]=(0,$.useState)(null),[ei,Le]=(0,$.useState)(null),[Br,ti]=(0,$.useState)(""),[Fr,jr]=(0,$.useState)(""),[Zn,Qn]=(0,$.useState)(""),[Kr,qr]=(0,$.useState)(""),[Ur,la]=(0,$.useState)(""),[Yr,ca]=(0,$.useState)(3),[Nt,Tn]=(0,$.useState)(null),[ni,ri]=(0,$.useState)([]),oi=(0,$.useRef)(null),ii=(0,$.useRef)(null),[Gr,$e]=(0,$.useState)(""),{fitView:si,screenToFlowPosition:Mn}=Bo(),ai=(0,$.useRef)(null),In=(0,$.useRef)(null),Bt=(0,$.useRef)({past:[],future:[],current:null}),rt=(0,$.useRef)(null),[,An]=(0,$.useState)(0),Ze=(0,$.useCallback)(d=>{let x=d.app?.name||"\u65B0\u5DE5\u4F5C\u6D41";o(x);let k=(d.workflow?.graph?.nodes??[]).map(C=>({id:C.id,type:C.type,position:C.position,data:{...C.data},...C.containerId?{containerId:C.containerId}:{}})),T=(d.workflow?.graph?.edges??[]).map(C=>({id:C.id,source:C.source,target:C.target,sourceHandle:C.sourceHandle??"out",targetHandle:C.targetHandle??"in",...na(C.sourceHandle)?{style:na(C.sourceHandle)}:{}})),R=JSON.parse(JSON.stringify(d.workflow?.environmentVariables??[]));f(k),h(T),w(R),rt.current!==null&&(window.clearTimeout(rt.current),rt.current=null),Bt.current={past:[],future:[],current:ra(x,k,T,R)},An(C=>C+1),E(null),ge(null),ae(null),Re(!1),nt(null),gt(null),Ve({}),te(null),window.setTimeout(()=>{try{si({padding:.25,duration:200})}catch{}},80)},[si,h,f]);(0,$.useEffect)(()=>{let d=!0;return M("load"),$e(t("status.loading")),je("bootstrap",{},6e4).then(x=>{if(!d)return;Ze(x.workflow);let k=x.apps??[{id:x.activeId??x.appId??"default",name:x.workflow.app?.name||"\u65B0\u5DE5\u4F5C\u6D41",createdAt:null,updatedAt:x.savedAt}];s(k),c(x.activeId??x.appId??k[0]?.id??"default"),J(x.savedAt),X(x.model),_(x.models??[]),L(x.tools??[]),de(x.warning??null),I(!1),S(!0),$e("")}).catch(x=>{d&&(Ze(gm()),s([{id:"default",name:t("toolbar.untitled"),createdAt:null,updatedAt:null}]),c("default"),_([]),S(!0),te(x instanceof Error?x.message:String(x)),$e(""))}).finally(()=>{d&&M(null)}),()=>{d=!1}},[]);let Ee=(0,$.useCallback)(()=>I(!0),[]),ua=(0,$.useCallback)(d=>{m(d),d.some(x=>x?.type==="position"||x?.type==="add"||x?.type==="remove"||x?.type==="replace")&&Ee()},[Ee,m]),li=(0,$.useCallback)(d=>{b(d),d.some(x=>x?.type==="add"||x?.type==="remove"||x?.type==="replace")&&Ee()},[Ee,b]),da=(0,$.useCallback)(d=>{let x=na(d.sourceHandle);h(k=>pc({...d,id:`edge_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,sourceHandle:d.sourceHandle??"out",targetHandle:d.targetHandle??"in",...x?{style:x}:{}},k)),Ee()},[Ee,h]),On=(0,$.useCallback)((d,x)=>{let k=new Set;for(let C of u){let V=C.data;for(let D of V.outputs??[])k.add(D.name)}let T=dn("output",k,"output"),R=_m(d,x,{start:t("palette.start"),llm:t("palette.llm"),end:t("palette.end"),answer:t("palette.answer"),template:t("palette.template"),ifElse:t("palette.ifElse"),assigner:t("palette.assigner"),code:t("palette.code"),http:t("palette.http"),agent:t("palette.agent"),tool:t("palette.tool"),iteration:t("palette.iteration"),classifier:t("palette.questionClassifier"),extractor:t("palette.parameterExtractor"),aggregator:t("palette.aggregator"),documentExtractor:t("palette.documentExtractor"),listOperator:t("palette.listOperator"),classLabel:t("inspector.classifierDefaultLabel"),knowledge:t("palette.knowledge"),input:t("run.defaultInput")},T);f(C=>[...C,R]),E(R.id),Ee()},[Ee,u,f,t]),fa=(0,$.useCallback)(d=>{d.preventDefault();let x=d.dataTransfer.getData(ym);if(!rm.includes(x))return;let k=Mn({x:d.clientX,y:d.clientY});On(x,{x:k.x-100,y:k.y-36})},[On,Mn]),ci=(0,$.useCallback)(d=>{let k=document.querySelector(".wfc-canvas")?.getBoundingClientRect(),T=k?Mn({x:k.left+k.width/2,y:k.top+k.height/2}):{x:240,y:200};On(d,{x:T.x-110+Math.round((Math.random()-.5)*40),y:T.y-40+Math.round((Math.random()-.5)*30)})},[On,Mn]),Wr=(0,$.useCallback)(d=>{d.preventDefault(),d.dataTransfer.dropEffect="move"},[]),Oe=(0,$.useMemo)(()=>y===null?null:u.find(d=>d.id===y)??null,[u,y]),A=Oe?Oe.data:null,Xr=(0,$.useMemo)(()=>Oe?.containerId?u.find(d=>d.id===Oe.containerId)??null:null,[u,Oe]),ui=Xr?Xr.data:null,Dm=(0,$.useMemo)(()=>u.filter(d=>!d.containerId),[u]),Je=(A?.kind==="llm"||A?.kind==="question-classifier"||A?.kind==="parameter-extractor")&&A.modelSelector?.[0]==="env"?g.find(d=>d.name===A.modelSelector[1]):void 0,Pm=(0,$.useCallback)(async d=>{try{await navigator.clipboard.writeText(d),$e(`${t("inspector.copied")}${d}`)}catch{te(t("inspector.copyFailed"))}},[t]),di=(0,$.useMemo)(()=>{if(!A)return[];if(!["llm","template-transform","if-else","variable-assigner","http","agent","tool","iteration","question-classifier","parameter-extractor","variable-aggregator","document-extractor","list-operator","answer","end","knowledge-retrieval"].includes(A.kind))return[];let x=Oe?.containerId,k=[{ref:"{{input}}",label:t("inspector.varInput")}];A.kind==="llm"&&A.context?.enabled&&k.push({ref:"{{#context#}}",label:t("inspector.context")});for(let T of u){if(T.id===y||T.containerId&&(!x||T.containerId!==x))continue;let R=T.data;if(R.kind==="end"||R.kind==="answer")continue;let C=R.title||String(T.id);if(k.push({ref:`{{#nodes.${T.id}.text#}}`,label:`${C} \xB7 text`}),R.kind==="start"&&k.push({ref:`{{#nodes.${T.id}.input#}}`,label:`${C} \xB7 input`}),R.kind==="if-else"&&k.push({ref:`{{#nodes.${T.id}.result#}}`,label:`${C} \xB7 result`}),R.kind==="question-classifier")for(let V of["class_name","class_label","class_id","usage"])k.push({ref:`{{#nodes.${T.id}.${V}#}}`,label:`${C} \xB7 ${V}`});if(R.kind==="parameter-extractor"){for(let V of R.parameters??[])k.push({ref:`{{#nodes.${T.id}.${V.name}#}}`,label:`${C} \xB7 ${V.name}`});for(let V of["__is_success","__reason","__usage"])k.push({ref:`{{#nodes.${T.id}.${V}#}}`,label:`${C} \xB7 ${V}`})}if(R.kind==="variable-aggregator")if(R.advancedSettings?.groupEnabled===!0)for(let V of R.advancedSettings.groups)k.push({ref:`{{#nodes.${T.id}.${V.groupName}.output#}}`,label:`${C} \xB7 ${V.groupName}.output`});else k.push({ref:`{{#nodes.${T.id}.output#}}`,label:`${C} \xB7 output`});if(R.kind==="document-extractor")for(let V of["count","filenames","extractor"])k.push({ref:`{{#nodes.${T.id}.${V}#}}`,label:`${C} \xB7 ${V}`});if(R.kind==="list-operator")for(let V of["result","first_record","last_record","count"])k.push({ref:`{{#nodes.${T.id}.${V}#}}`,label:`${C} \xB7 ${V}`});if(R.kind==="tool")for(let V of["sessionId","provider","model","steps","toolCalls","turnEndReason","preset","inputTokens","outputTokens","totalTokens"])k.push({ref:`{{#nodes.${T.id}.${V}#}}`,label:`${C} \xB7 ${V}`});if(R.kind==="iteration")for(let V of["output","iteration_length","failed","succeeded"])k.push({ref:`{{#nodes.${T.id}.${V}#}}`,label:`${C} \xB7 ${V}`});if(R.kind==="http"&&k.push({ref:`{{#nodes.${T.id}.status#}}`,label:`${C} \xB7 status`}),R.kind==="llm"&&k.push({ref:`{{#nodes.${T.id}.reasoning_content#}}`,label:`${C} \xB7 reasoning_content`}),R.kind==="llm"&&R.context?.enabled&&k.push({ref:`{{#nodes.${T.id}.citations#}}`,label:`${C} \xB7 citations`}),R.kind==="llm"&&R.structuredOutputEnabled===!0){k.push({ref:`{{#nodes.${T.id}.structured_output#}}`,label:`${C} \xB7 structured_output`});for(let V of hm(R.structuredOutputSchema))k.push({ref:`{{#nodes.${T.id}.structured_output.${V}#}}`,label:`${C} \xB7 structured_output.${V}`})}if(xm.includes(R.kind)&&R.errorStrategy&&(k.push({ref:`{{#nodes.${T.id}.error_type#}}`,label:`${C} \xB7 error_type`}),k.push({ref:`{{#nodes.${T.id}.error_message#}}`,label:`${C} \xB7 error_message`})),R.kind==="knowledge-retrieval"&&(k.push({ref:`{{#nodes.${T.id}.result#}}`,label:`${C} \xB7 result`}),k.push({ref:`{{#nodes.${T.id}.count#}}`,label:`${C} \xB7 count`}),k.push({ref:`{{#nodes.${T.id}.sources#}}`,label:`${C} \xB7 sources`})),R.kind==="variable-assigner")for(let V of R.assignments??[])k.push({ref:`{{#vars.${V.name}#}}`,label:`${t("inspector.varPrefix")} ${V.name}`})}if(x){let T=ui?.title||x;k.push({ref:`{{#nodes.${x}.item#}}`,label:`${T} \xB7 item`}),k.push({ref:`{{#nodes.${x}.index#}}`,label:`${T} \xB7 index`})}return k},[u,A,y,ui,Oe,t]),_c=se?[...se.nodes].reverse().find(d=>d.status==="running")??null:null,Cc=se?se.nodes.map(d=>se.tokens[d.nodeId]??"").join(""):"",Tc=se?se.nodes.map(d=>se.reasoning[d.nodeId]??"").join(""):"",Mc=()=>{if(!A)return null;let d=A.provider&&A.model?`${A.provider}\0${A.model}`:"",x=new Map;for(let T of G){let R=x.get(T.provider)??[];R.push(T),x.set(T.provider,R)}let k=G.some(T=>T.provider===A.provider&&T.model===A.model);return(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.model")}),(0,a.jsxs)("select",{value:d,onChange:T=>{let R=T.target.value;if(R===""){re({provider:void 0,model:void 0});return}let[C,...V]=R.split("\0");re({provider:C,model:V.join("\0")})},children:[(0,a.jsx)("option",{value:"",children:t("inspector.modelDefaultOption")}),A.provider&&A.model&&!k&&(0,a.jsxs)("option",{value:d,children:[A.provider," / ",A.model]}),Array.from(x.entries()).map(([T,R])=>(0,a.jsx)("optgroup",{label:T,children:R.map(C=>(0,a.jsx)("option",{value:`${C.provider}\0${C.model}`,children:C.name&&C.name!==C.model?`${C.name} (${C.model})`:C.model},`${C.provider}\0${C.model}`))},T))]}),(0,a.jsx)("small",{children:t("inspector.modelOverrideHint")})]})},re=(0,$.useCallback)(d=>{y!==null&&(f(x=>x.map(k=>k.id===y?{...k,data:{...k.data,...d}}:k)),Ee())},[Ee,y,f]),Ic=(0,$.useCallback)(d=>{re({promptMessages:d,systemPrompt:void 0,prompt:void 0})},[re]),pa=(0,$.useCallback)(()=>{qo(!0),Cn(d=>d!==null&&g.some(x=>x.id===d)?d:g[0]?.id??null)},[g]),Ac=(0,$.useCallback)(()=>{qo(!1),Cn(null)},[]),Rm=(0,$.useCallback)((d,x)=>{w(k=>k.map(T=>T.id===d?{...T,...x}:T)),Ee()},[Ee]),Oc=(0,$.useCallback)((d,x)=>{w(k=>k.map(T=>T.id!==d?T:{...T,value:{...x(T.value),mode:"chat"}})),Ee()},[Ee]),ma=(d,x)=>{Oc(d,k=>{let T={...k.completionParams??{},...x};for(let R of Object.keys(T))T[R]===void 0&&delete T[R];return{...k,completionParams:Object.keys(T).length>0?T:void 0}})},Lm=(0,$.useCallback)(()=>{let d=K?{provider:K.provider,model:K.model}:G[0]?{provider:G[0].provider,model:G[0].model}:{provider:"",model:""},x=new Set(g.map(T=>T.name)),k={id:`env-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,name:dn("MODEL_VAR",x),valueType:"llm",value:{provider:d.provider,model:d.model,mode:"chat"}};w(T=>[...T,k]),Cn(k.id),Ee()},[g,Ee,K,G]),$m=(0,$.useCallback)(d=>{let x=g.find(k=>k.id===d);x&&(w(k=>k.filter(T=>T.id!==d)),f(k=>k.map(T=>{let R=T.data;return(R.kind==="llm"||R.kind==="question-classifier"||R.kind==="parameter-extractor")&&R.modelSelector?.[0]==="env"&&R.modelSelector[1]===x.name?{...T,data:{...T.data,modelSelector:void 0}}:T})),Cn(k=>k===d?g.find(T=>T.id!==d)?.id??null:k),Ee())},[g,Ee,f]),Hm=(0,$.useCallback)((d,x)=>{let k=g.find(C=>C.id===d);if(!k)return;let T=new Set(g.filter(C=>C.id!==d).map(C=>C.name)),R=dn(x,T,k.name);R!==k.name&&(w(C=>C.map(V=>V.id===d?{...V,name:R}:V)),f(C=>C.map(V=>{let D=V.data;return(D.kind==="llm"||D.kind==="question-classifier"||D.kind==="parameter-extractor")&&D.modelSelector?.[0]==="env"&&D.modelSelector[1]===k.name?{...V,data:{...V.data,modelSelector:["env",R]}}:V})),Ee())},[g,Ee,f]),ha=()=>{if(!A||A.kind!=="llm"&&A.kind!=="question-classifier"&&A.kind!=="parameter-extractor")return null;let d=A.modelSelector?.[0]==="env",x=A.modelSelector?.[1]??"",k=Je;return(0,a.jsxs)("div",{className:"wfc-model-source",children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:d,onChange:T=>{if(T.target.checked){let R=g[0];if(!R){pa();return}re({modelSelector:["env",R.name]})}else re({modelSelector:void 0})}}),(0,a.jsx)("span",{children:t("inspector.modelVariableMode")})]}),d?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.modelVariable")}),(0,a.jsxs)("select",{value:x,onChange:T=>{let R=T.target.value;re({modelSelector:R===""?void 0:["env",R]})},children:[x!==""&&!k&&(0,a.jsxs)("option",{value:x,children:[t("inspector.modelVariableMissingOption"),": ",x]}),g.map(T=>(0,a.jsxs)("option",{value:T.name,children:[T.name," \xB7 ",T.value.provider," / ",T.value.model]},T.id))]})]}),k?(0,a.jsxs)("p",{className:"wfc-inspector-hint",children:[t("inspector.modelVariableBound")," ",(0,a.jsxs)("code",{children:[k.value.provider," / ",k.value.model]}),k.value.completionParams?` \xB7 ${t("inspector.modelVariableParamsOverride")}`:""]}):(0,a.jsx)("p",{className:"wfc-schema-error",children:t("inspector.modelVariableMissingHint")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableHint")}),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:pa,children:t("inspector.manageModelVariables")})})]}):Mc()]})},Vm=()=>{if(!A||A.kind!=="llm")return null;let d=A.context?.enabled===!0,x=A.context?.variable??"",k=Js(A),T=k.some(C=>C.editionType!=="jinja2"&&mk.test(C.text)),R=()=>{if(T)return;let C=k.map(D=>({...D})),V=-1;for(let D=C.length-1;D>=0;D-=1)if(C[D].role==="user"&&C[D].editionType!=="jinja2"){V=D;break}if(V>=0){let D=C[V];C[V]={...D,text:`${D.text}${D.text.trim()===""?"":`
`}{{#context#}}`}}else C.push({role:"user",text:"{{#context#}}"});Ic(C)};return(0,a.jsxs)("div",{className:"wfc-context-editor",children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:d,onChange:C=>re({context:{enabled:C.target.checked,...x.trim()!==""?{variable:x}:{}}})}),(0,a.jsx)("span",{children:t("inspector.contextEnabled")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.contextVariable")}),(0,a.jsx)("input",{value:x,onChange:C=>re({context:{enabled:d,...C.target.value!==""?{variable:C.target.value}:{}}}),placeholder:t("inspector.contextPlaceholder"),spellCheck:!1})]}),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:R,disabled:T,children:t("inspector.contextInsert")})}),(0,a.jsx)("small",{children:t("inspector.contextHint")}),(0,a.jsx)("small",{children:t("inspector.contextCitationsHint")}),d&&x.trim()===""&&(0,a.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextMissingVariable")}),d&&!T&&(0,a.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextNotUsed")}),!d&&T&&(0,a.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextPlaceholderDisabled")})]})},ga=()=>{if(!A||A.kind!=="llm"&&A.kind!=="question-classifier"&&A.kind!=="parameter-extractor")return null;let d=A.vision?.enabled===!0,x=A.vision?.imagePaths??[],k=A.vision?.detail??"high",T=C=>{let V=C.enabled??d,D=C.imagePaths??x,F=C.detail??k;if(!V&&D.length===0){re({vision:void 0});return}re({vision:{enabled:V,...D.length>0?{imagePaths:D}:{},detail:F}})},R=C=>{let V=new Set,D=[];for(let F of C.split(/\r?\n/)){let Y=F.trim();if(!(Y===""||V.has(Y))&&(V.add(Y),D.push(Y),D.length>=8))break}return D};return(0,a.jsxs)("div",{className:"wfc-context-editor wfc-vision-editor",children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:d,onChange:C=>T({enabled:C.target.checked})}),(0,a.jsx)("span",{children:t("inspector.visionEnabled")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.visionPaths")}),(0,a.jsx)("textarea",{rows:3,value:x.join(`
`),onChange:C=>T({imagePaths:R(C.target.value)}),placeholder:t("inspector.visionPlaceholder"),spellCheck:!1})]}),d&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.visionDetail")}),(0,a.jsxs)("select",{value:k,onChange:C=>T({detail:C.target.value==="low"?"low":"high"}),children:[(0,a.jsx)("option",{value:"high",children:t("inspector.visionDetailHigh")}),(0,a.jsx)("option",{value:"low",children:t("inspector.visionDetailLow")})]})]}),(0,a.jsx)("small",{children:t("inspector.visionHint")}),d&&(0,a.jsx)("small",{children:t("inspector.visionDetailHint")}),d&&x.length===0&&(0,a.jsx)("small",{className:"wfc-context-warn",children:t("inspector.visionEmpty")})]})},zm=()=>{if(!A||A.kind!=="end")return null;let d=A.outputs??[],x=D=>{let F=new Set;for(let Y of u){if(Y.id===y)continue;let le=Y.data;for(let ve of le.outputs??[])F.add(ve.name)}for(let[Y,le]of d.entries())Y!==D&&F.add(le.name);return F},k=D=>{re({outputs:D.length>0?D:void 0})},T=()=>{let D=dn("output",x(),"output");k([...d,{name:D,value:"{{input}}",type:"string"}])},R=(D,F)=>{k(d.map((Y,le)=>le===D?{...Y,...F}:Y))},C=(D,F)=>{let Y=d[D];if(!Y)return;let le=dn(F,x(D),Y.name);le!==Y.name&&R(D,{name:le})},V=(D,F)=>{let Y=D+F;if(Y<0||Y>=d.length)return;let le=[...d],[ve]=le.splice(D,1);le.splice(Y,0,ve),k(le)};return(0,a.jsxs)("div",{className:"wfc-field wfc-output-editor",children:[(0,a.jsx)("span",{children:t("inspector.outputs")}),d.length===0?(0,a.jsx)("p",{className:"wfc-output-empty",children:t("inspector.outputEmpty")}):(0,a.jsx)("div",{className:"wfc-output-list",children:d.map((D,F)=>(0,a.jsxs)("div",{className:"wfc-output-item",children:[(0,a.jsxs)("div",{className:"wfc-output-head",children:[(0,a.jsx)("input",{value:D.name,onChange:Y=>C(F,Y.target.value),"aria-label":t("inspector.outputVariableName"),placeholder:t("inspector.outputVariableName"),spellCheck:!1}),(0,a.jsx)("select",{value:D.type,onChange:Y=>R(F,{type:Y.target.value}),"aria-label":t("inspector.outputVariableType"),children:pm.map(Y=>(0,a.jsx)("option",{value:Y,children:Y},Y))})]}),(0,a.jsx)("input",{value:D.value,onChange:Y=>R(F,{value:Y.target.value}),placeholder:"{{input}}","aria-label":t("inspector.outputVariableValue"),spellCheck:!1}),(0,a.jsxs)("span",{className:"wfc-output-actions",children:[(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>V(F,-1),disabled:F===0,"aria-label":t("inspector.outputMoveUp"),title:t("inspector.outputMoveUp"),children:"\u2191"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>V(F,1),disabled:F===d.length-1,"aria-label":t("inspector.outputMoveDown"),title:t("inspector.outputMoveDown"),children:"\u2193"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>k(d.filter((Y,le)=>le!==F)),title:t("inspector.outputRemoveVariable"),children:t("inspector.outputRemoveVariable")})]})]},F))}),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:T,children:t("inspector.outputAddVariable")})}),(0,a.jsx)("small",{children:t("inspector.outputsHint")})]})},Bm=()=>{if(!A||A.kind!=="question-classifier")return null;let d=A.classes??[],x=D=>`${t("inspector.classifierDefaultLabel")} ${D}`,k=D=>{re({classes:D})},T=(D,F)=>{k(d.map((Y,le)=>le===D?{...Y,...F}:Y))},R=()=>{if(d.length>=20)return;let D=new Set(d.map(Ue=>Ue.id)),F=d.length+1;for(;D.has(`class-${F}`);)F+=1;let Y=new Set(d.map(Ue=>Ue.label)),le=F;for(;Y.has(x(le));)le+=1;let ve=x(le);k([...d,{id:`class-${F}`,name:ve,label:ve}])},C=D=>{if(d.length<=1)return;let F=d[D];F&&(k(d.filter((Y,le)=>le!==D)),y!==null&&h(Y=>Y.filter(le=>!(le.source===y&&le.sourceHandle===F.id))),Ee())},V=(D,F)=>{let Y=D+F;if(Y<0||Y>=d.length)return;let le=[...d],[ve]=le.splice(D,1);le.splice(Y,0,ve),k(le)};return(0,a.jsxs)("div",{className:"wfc-classifier-editor",children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.classifierHint")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.classifierQuery")}),(0,a.jsx)("input",{value:A.query??"{{input}}",onChange:D=>re({query:D.target.value}),placeholder:"{{input}}",spellCheck:!1}),(0,a.jsx)("small",{children:t("inspector.classifierQueryHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.classifierInstruction")}),(0,a.jsx)("textarea",{value:A.instruction??"",onChange:D=>re({instruction:D.target.value}),rows:3,placeholder:t("inspector.classifierInstructionHint")}),(0,a.jsx)("small",{children:t("inspector.classifierInstructionHint")})]}),(0,a.jsxs)("div",{className:"wfc-field wfc-classifier-classes",children:[(0,a.jsx)("span",{children:t("inspector.classifierClasses")}),(0,a.jsx)("div",{className:"wfc-classifier-list",children:d.map((D,F)=>(0,a.jsxs)("div",{className:"wfc-classifier-item",children:[(0,a.jsxs)("div",{className:"wfc-classifier-head",children:[(0,a.jsxs)("strong",{children:[t("inspector.classifierDefaultLabel")," ",F+1]}),(0,a.jsxs)("span",{className:"wfc-classifier-actions",children:[(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>V(F,-1),disabled:F===0,"aria-label":t("inspector.classifierMoveUp"),title:t("inspector.classifierMoveUp"),children:"\u2191"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>V(F,1),disabled:F===d.length-1,"aria-label":t("inspector.classifierMoveDown"),title:t("inspector.classifierMoveDown"),children:"\u2193"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>C(F),disabled:d.length<=1,title:t("inspector.classifierRemoveClass"),children:t("inspector.classifierRemoveClass")})]})]}),(0,a.jsxs)("label",{className:"wfc-classifier-field",children:[(0,a.jsx)("span",{children:t("inspector.classifierClassLabel")}),(0,a.jsx)("input",{value:D.label,onChange:Y=>T(F,{label:Y.target.value}),placeholder:t("inspector.classifierClassLabelPlaceholder"),spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-classifier-field",children:[(0,a.jsx)("span",{children:t("inspector.classifierClassName")}),(0,a.jsx)("textarea",{value:D.name,onChange:Y=>T(F,{name:Y.target.value}),rows:2,placeholder:t("inspector.classifierClassNamePlaceholder")})]})]},D.id))}),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:R,disabled:d.length>=20,children:t("inspector.classifierAddClass")})}),(0,a.jsx)("small",{children:t("inspector.classifierClassesHint")})]}),ga(),ha(),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.temperature")}),(0,a.jsx)("input",{type:"number",min:0,max:2,step:.1,value:A.temperature??"",onChange:D=>re({temperature:D.target.value===""?void 0:Number(D.target.value)}),disabled:Je?.value.completionParams!==void 0,placeholder:"\u2014"})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,a.jsx)("input",{value:A.reasoningEffort??"",onChange:D=>re({reasoningEffort:D.target.value===""?void 0:D.target.value}),disabled:Je?.value.completionParams!==void 0,placeholder:"off / low / high / max",spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.maxTokens")}),(0,a.jsx)("input",{type:"number",min:1,step:1,value:A.maxTokens??"",onChange:D=>{let F=D.target.value;if(F===""){re({maxTokens:void 0});return}let Y=Number(F);re({maxTokens:Number.isFinite(Y)?Y:void 0})},disabled:Je?.value.completionParams!==void 0,placeholder:"\u2014"})]}),Je?.value.completionParams!==void 0&&(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableParamsOverrideHint")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.classifierModelHint")})]})},Fm=()=>{if(!A||A.kind!=="parameter-extractor")return null;let d=A.parameters??[],x=V=>{re({parameters:V})},k=(V,D)=>{x(d.map((F,Y)=>Y===V?{...F,...D}:F))},T=()=>{if(d.length>=30)return;let V=new Set(d.map(F=>F.name)),D=dn("param",V,"param");x([...d,{name:D,type:"string",description:t("inspector.extractorParameterDefaultDescription"),required:!1}])},R=V=>{d.length<=1||x(d.filter((D,F)=>F!==V))},C=(V,D)=>{let F=V+D;if(F<0||F>=d.length)return;let Y=[...d],[le]=Y.splice(V,1);Y.splice(F,0,le),x(Y)};return(0,a.jsxs)("div",{className:"wfc-extractor-editor",children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.extractorHint")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.extractorQuery")}),(0,a.jsx)("input",{value:A.query??"{{input}}",onChange:V=>re({query:V.target.value}),placeholder:"{{input}}",spellCheck:!1}),(0,a.jsx)("small",{children:t("inspector.extractorQueryHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.extractorInstruction")}),(0,a.jsx)("textarea",{value:A.instruction??"",onChange:V=>re({instruction:V.target.value}),rows:3,placeholder:t("inspector.extractorInstructionHint")}),(0,a.jsx)("small",{children:t("inspector.extractorInstructionHint")})]}),(0,a.jsxs)("div",{className:"wfc-field wfc-extractor-params",children:[(0,a.jsx)("span",{children:t("inspector.extractorParameters")}),d.length===0?(0,a.jsx)("p",{className:"wfc-output-empty",children:t("inspector.extractorEmpty")}):(0,a.jsx)("div",{className:"wfc-extractor-list",children:d.map((V,D)=>(0,a.jsxs)("div",{className:"wfc-extractor-item",children:[(0,a.jsxs)("div",{className:"wfc-extractor-head",children:[(0,a.jsxs)("strong",{children:[t("inspector.extractorParameters")," ",D+1]}),(0,a.jsxs)("span",{className:"wfc-extractor-actions",children:[(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>C(D,-1),disabled:D===0,"aria-label":t("inspector.extractorMoveUp"),title:t("inspector.extractorMoveUp"),children:"\u2191"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>C(D,1),disabled:D===d.length-1,"aria-label":t("inspector.extractorMoveDown"),title:t("inspector.extractorMoveDown"),children:"\u2193"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>R(D),disabled:d.length<=1,title:t("inspector.extractorRemoveParameter"),children:t("inspector.extractorRemoveParameter")})]})]}),(0,a.jsxs)("div",{className:"wfc-extractor-row",children:[(0,a.jsxs)("label",{className:"wfc-extractor-field",children:[(0,a.jsx)("span",{children:t("inspector.extractorParameterName")}),(0,a.jsx)("input",{value:V.name,onChange:F=>k(D,{name:F.target.value}),maxLength:30,placeholder:"param",spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-extractor-field",children:[(0,a.jsx)("span",{children:t("inspector.extractorParameterType")}),(0,a.jsx)("select",{value:V.type,onChange:F=>{let Y=F.target.value;k(D,{type:Y,...Y==="string"?{}:{options:void 0}})},"aria-label":t("inspector.extractorParameterType"),children:sm.map(F=>(0,a.jsx)("option",{value:F,children:F},F))})]})]}),(0,a.jsxs)("label",{className:"wfc-extractor-field",children:[(0,a.jsx)("span",{children:t("inspector.extractorParameterDescription")}),(0,a.jsx)("textarea",{value:V.description,onChange:F=>k(D,{description:F.target.value}),rows:2,placeholder:t("inspector.extractorParameterDescriptionPlaceholder")})]}),(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:V.required===!0,onChange:F=>k(D,{required:F.target.checked})}),(0,a.jsx)("span",{children:t("inspector.extractorParameterRequired")})]}),V.type==="string"&&(0,a.jsxs)("label",{className:"wfc-extractor-field",children:[(0,a.jsx)("span",{children:t("inspector.extractorParameterOptions")}),(0,a.jsx)(Sm,{value:V.options??[],onChange:F=>k(D,{options:F.length>0?F:void 0}),ariaLabel:t("inspector.extractorParameterOptions"),placeholder:t("inspector.extractorParameterOptions")}),(0,a.jsx)("small",{children:t("inspector.extractorParameterOptionsHint")})]})]},D))}),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:T,disabled:d.length>=30,children:t("inspector.extractorAddParameter")})}),(0,a.jsx)("small",{children:t("inspector.extractorParametersHint")})]}),ga(),ha(),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.temperature")}),(0,a.jsx)("input",{type:"number",min:0,max:2,step:.1,value:A.temperature??"",onChange:V=>re({temperature:V.target.value===""?void 0:Number(V.target.value)}),disabled:Je?.value.completionParams!==void 0,placeholder:"\u2014"})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,a.jsx)("input",{value:A.reasoningEffort??"",onChange:V=>re({reasoningEffort:V.target.value===""?void 0:V.target.value}),disabled:Je?.value.completionParams!==void 0,placeholder:"off / low / high / max",spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.maxTokens")}),(0,a.jsx)("input",{type:"number",min:1,step:1,value:A.maxTokens??"",onChange:V=>{let D=V.target.value;if(D===""){re({maxTokens:void 0});return}let F=Number(D);re({maxTokens:Number.isFinite(F)?F:void 0})},disabled:Je?.value.completionParams!==void 0,placeholder:"\u2014"})]}),Je?.value.completionParams!==void 0&&(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableParamsOverrideHint")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.extractorModelHint")})]})},jm=()=>{if(!A||A.kind!=="variable-aggregator")return null;let d=A.advancedSettings,x=d?.groupEnabled===!0,k=d?.groups??[],T=A.variables??[],R=`wfc-agg-refs-${y??"none"}`,C=di,V=ne=>{re({variables:ne})},D=ne=>{re({advancedSettings:{groupEnabled:x,groups:ne}})},F=(ne,me)=>{D(k.map((ee,ye)=>ye===ne?{...ee,...me}:ee))},Y=()=>{if(k.length>=bc)return;let ne=new Set(k.map(Te=>Te.groupName)),me=k.length+1;for(;ne.has(`Group${me}`);)me+=1;let ee=new Set(k.map(Te=>Te.groupId)),ye=`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`;for(;ee.has(ye);)ye=`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`;D([...k,{groupId:ye,groupName:`Group${me}`,outputType:"any",variables:[]}])},le=ne=>{k.length<=1||D(k.filter((me,ee)=>ee!==ne))},ve=ne=>{if(ne){let me=k;me.length===0&&(me=[{groupId:`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,groupName:"Group1",outputType:A.outputType??"any",variables:[...T]}]),re({advancedSettings:{groupEnabled:!0,groups:me}})}else{let me=k[0];re({advancedSettings:{groupEnabled:!1,groups:k},...me!==void 0?{variables:[...me.variables],outputType:me.outputType}:{}})}},Ue=(ne,me,ee)=>(0,a.jsxs)("div",{className:"wfc-agg-var-list",children:[ne.map((ye,Te)=>(0,a.jsxs)("div",{className:"wfc-agg-var-row",children:[(0,a.jsx)("input",{list:R,value:ye,onChange:xe=>me(ne.map((_t,_h)=>_h===Te?xe.target.value:_t)),placeholder:t("inspector.aggregatorVariablePlaceholder"),"aria-label":`${ee} ${Te+1}`,spellCheck:!1}),(0,a.jsxs)("span",{className:"wfc-agg-var-actions",children:[(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>{if(Te===0)return;let xe=[...ne],[_t]=xe.splice(Te,1);xe.splice(Te-1,0,_t),me(xe)},disabled:Te===0,"aria-label":t("inspector.aggregatorMoveUp"),title:t("inspector.aggregatorMoveUp"),children:"\u2191"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>{if(Te>=ne.length-1)return;let xe=[...ne],[_t]=xe.splice(Te,1);xe.splice(Te+1,0,_t),me(xe)},disabled:Te===ne.length-1,"aria-label":t("inspector.aggregatorMoveDown"),title:t("inspector.aggregatorMoveDown"),children:"\u2193"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>me(ne.filter((xe,_t)=>_t!==Te)),disabled:ne.length<=1,"aria-label":t("inspector.aggregatorRemoveVariable"),title:t("inspector.aggregatorRemoveVariable"),children:t("inspector.aggregatorRemoveVariable")})]})]},Te)),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>me([...ne,""]),disabled:ne.length>=cm,children:t("inspector.aggregatorAddVariable")})})]});return(0,a.jsxs)("div",{className:"wfc-aggregator-editor",children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.aggregatorHint")}),(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:x,onChange:ne=>ve(ne.target.checked)}),(0,a.jsx)("span",{children:t("inspector.aggregatorGroupEnabled")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.aggregatorGroupEnabledHint")}),x?(0,a.jsxs)("div",{className:"wfc-field wfc-aggregator-groups",children:[(0,a.jsx)("span",{children:t("inspector.aggregatorGroups")}),k.length===0&&(0,a.jsx)("p",{className:"wfc-output-empty",children:t("inspector.aggregatorEmpty")}),k.map((ne,me)=>(0,a.jsxs)("div",{className:"wfc-aggregator-group",children:[(0,a.jsxs)("div",{className:"wfc-aggregator-group-head",children:[(0,a.jsx)("span",{children:t("inspector.aggregatorGroupName")}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>le(me),disabled:k.length<=1,children:t("inspector.aggregatorGroupRemove")})]}),(0,a.jsx)("input",{value:ne.groupName,onChange:ee=>F(me,{groupName:ee.target.value}),maxLength:30,placeholder:"Group1","aria-label":t("inspector.aggregatorGroupName"),spellCheck:!1}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.aggregatorOutputType")}),(0,a.jsx)("select",{value:ne.outputType,onChange:ee=>F(me,{outputType:ee.target.value}),children:wc.map(ee=>(0,a.jsx)("option",{value:ee,children:ee},ee))})]}),(0,a.jsxs)("div",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.aggregatorVariables")}),ne.variables.length===0&&(0,a.jsx)("p",{className:"wfc-output-empty",children:t("inspector.aggregatorEmpty")}),Ue(ne.variables,ee=>F(me,{variables:ee}),`${t("inspector.aggregatorVariables")} ${ne.groupName}`)]})]},ne.groupId)),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:Y,disabled:k.length>=bc,children:t("inspector.aggregatorAddGroup")})}),(0,a.jsx)("small",{children:t("inspector.aggregatorGroupHint")})]}):(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.aggregatorOutputType")}),(0,a.jsx)("select",{value:A.outputType??"any",onChange:ne=>re({outputType:ne.target.value}),children:wc.map(ne=>(0,a.jsx)("option",{value:ne,children:ne},ne))}),(0,a.jsx)("small",{children:t("inspector.aggregatorOutputTypeHint")})]}),(0,a.jsxs)("div",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.aggregatorVariables")}),T.length===0&&(0,a.jsx)("p",{className:"wfc-output-empty",children:t("inspector.aggregatorEmpty")}),Ue(T,V,t("inspector.aggregatorVariables")),(0,a.jsx)("small",{children:t("inspector.aggregatorVariablesHint")})]})]}),(0,a.jsx)("datalist",{id:R,children:C.map(ne=>(0,a.jsx)("option",{value:ne.ref,children:ne.label},ne.ref))})]})},Km=()=>!A||A.kind!=="document-extractor"?null:(0,a.jsxs)("div",{className:"wfc-document-editor",children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.documentHint")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.documentSource")}),(0,a.jsx)("textarea",{value:A.documentSource??"{{input}}",onChange:d=>re({documentSource:d.target.value}),rows:4,placeholder:"{{input}}",spellCheck:!1}),(0,a.jsx)("small",{children:t("inspector.documentSourceHint")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.documentFormatsHint")})]}),qm=()=>{if(!A||A.kind!=="list-operator")return null;let d=A.listItemType??"string",x=A.listFilter??{enabled:!1,conditions:[]},k=A.listExtract??{enabled:!1,serial:"1"},T=A.listOrder??{enabled:!1,key:"",direction:"asc"},R=A.listLimit??{enabled:!1,size:10},C=x.conditions??[],V=ee=>re({listFilter:ee}),D=ee=>re({listOrder:ee}),F=(ee,ye)=>{V({...x,conditions:C.map((Te,xe)=>xe===ee?{...Te,...ye}:Te)})},Y=(ee,ye)=>{let Te=C[ee];if(!Te)return;let xe=Nc("file",ye);F(ee,{key:ye,...xe.includes(Te.operator)?{}:{operator:xe[0]}})},le=ee=>{let ye=ee==="file"?Xs.includes(T.key)?T.key:"name":"";re({listItemType:ee,listFilter:{enabled:x.enabled,conditions:[kc(ee)]},listOrder:{...T,key:ye}})},ve=ee=>{V({enabled:ee,conditions:ee&&C.length===0?[kc(d)]:C})},Ue=()=>{V({...x,conditions:[...C,kc(d)]})},ne=ee=>{V({...x,conditions:C.filter((ye,Te)=>Te!==ee)})},me=ee=>d==="file"&&gc.includes(ee.key)?t("inspector.listFileListPlaceholder"):d==="number"||d==="file"&&ee.key==="size"?"3":t("inspector.listConditionValuePlaceholder");return(0,a.jsxs)("div",{className:"wfc-list-editor",children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.listHint")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.listSource")}),(0,a.jsx)("input",{value:A.listSource??"{{input}}",onChange:ee=>re({listSource:ee.target.value}),placeholder:"{{input}}",spellCheck:!1}),(0,a.jsx)("small",{children:t("inspector.listSourceHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.listItemType")}),(0,a.jsx)("select",{value:d,onChange:ee=>le(ee.target.value),children:am.map(ee=>(0,a.jsx)("option",{value:ee,children:ee},ee))}),(0,a.jsx)("small",{children:t("inspector.listItemTypeHint")})]}),(0,a.jsxs)("div",{className:"wfc-list-section",children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:x.enabled===!0,onChange:ee=>ve(ee.target.checked)}),(0,a.jsx)("span",{children:t("inspector.listFilterEnabled")})]}),x.enabled&&(0,a.jsxs)(a.Fragment,{children:[C.length===0&&(0,a.jsx)("p",{className:"wfc-output-empty",children:t("inspector.listFilterEmpty")}),(0,a.jsx)("div",{className:"wfc-list-conditions",children:C.map((ee,ye)=>{let Te=Nc(d,ee.key);return(0,a.jsxs)("div",{className:"wfc-list-condition",children:[d==="file"&&(0,a.jsxs)("label",{className:"wfc-field wfc-list-cond-field",children:[(0,a.jsx)("span",{children:t("inspector.listFilterKey")}),(0,a.jsx)("select",{value:ee.key||"name",onChange:xe=>Y(ye,xe.target.value),children:Xs.map(xe=>(0,a.jsx)("option",{value:xe,children:xe},xe))})]}),(0,a.jsxs)("label",{className:"wfc-field wfc-list-cond-field",children:[(0,a.jsx)("span",{children:t("inspector.listFilterOperator")}),(0,a.jsx)("select",{value:ee.operator,onChange:xe=>F(ye,{operator:xe.target.value}),children:Te.map(xe=>(0,a.jsx)("option",{value:xe,children:xe},xe))})]}),(0,a.jsxs)("label",{className:"wfc-field wfc-list-cond-field",children:[(0,a.jsx)("span",{children:t("inspector.listFilterValue")}),d==="boolean"?(0,a.jsxs)("select",{value:ee.value,onChange:xe=>F(ye,{value:xe.target.value}),children:[(0,a.jsx)("option",{value:"true",children:"true"}),(0,a.jsx)("option",{value:"false",children:"false"}),ee.value!=="true"&&ee.value!=="false"&&(0,a.jsx)("option",{value:ee.value,children:ee.value||"\uFF08\u7A7A\uFF09"})]}):(0,a.jsx)("input",{value:ee.value,onChange:xe=>F(ye,{value:xe.target.value}),placeholder:me(ee),spellCheck:!1})]}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action wfc-list-cond-remove",onClick:()=>ne(ye),title:t("inspector.listFilterRemove"),children:t("inspector.listFilterRemove")})]},ye)})}),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:Ue,children:t("inspector.listFilterAdd")})})]})]}),(0,a.jsxs)("div",{className:"wfc-list-section",children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:k.enabled===!0,onChange:ee=>re({listExtract:{...k,enabled:ee.target.checked}})}),(0,a.jsx)("span",{children:t("inspector.listExtractEnabled")})]}),k.enabled&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.listExtractSerial")}),(0,a.jsx)("input",{value:k.serial,onChange:ee=>re({listExtract:{...k,serial:ee.target.value}}),placeholder:"1",spellCheck:!1}),(0,a.jsx)("small",{children:t("inspector.listExtractHint")})]})]}),(0,a.jsxs)("div",{className:"wfc-list-section",children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:T.enabled===!0,onChange:ee=>D({...T,enabled:ee.target.checked})}),(0,a.jsx)("span",{children:t("inspector.listOrderEnabled")})]}),T.enabled&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{className:"wfc-list-order-fields",children:[d==="file"&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.listOrderKey")}),(0,a.jsx)("select",{value:T.key||"name",onChange:ee=>D({...T,key:ee.target.value}),children:Xs.map(ee=>(0,a.jsx)("option",{value:ee,children:ee},ee))})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.listOrderDirection")}),(0,a.jsxs)("select",{value:T.direction,onChange:ee=>D({...T,direction:ee.target.value==="desc"?"desc":"asc"}),children:[(0,a.jsx)("option",{value:"asc",children:t("inspector.listOrderAsc")}),(0,a.jsx)("option",{value:"desc",children:t("inspector.listOrderDesc")})]})]})]}),(0,a.jsx)("small",{className:"wfc-list-hint",children:t("inspector.listOrderHint")})]})]}),(0,a.jsxs)("div",{className:"wfc-list-section",children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:R.enabled===!0,onChange:ee=>re({listLimit:{...R,enabled:ee.target.checked}})}),(0,a.jsx)("span",{children:t("inspector.listLimitEnabled")})]}),R.enabled&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.listLimitSize")}),(0,a.jsx)("input",{type:"number",min:-1,max:1e5,step:1,value:R.size,onChange:ee=>{let ye=ee.target.value,Te=ye===""?10:Number(ye);re({listLimit:{...R,size:Number.isFinite(Te)?Math.floor(Te):10}})}}),(0,a.jsx)("small",{children:t("inspector.listLimitHint")})]})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.listOutputHint")})]})},Um=()=>{if(!A||A.kind!=="iteration")return null;let d=Oe?.id??"",k=(A.bodyOrder??[]).map(C=>u.find(V=>V.id===C)),T=A.errorHandleMode??"terminated",R=t("inspector.iterationItemHint").replace(/<[^>]+>/g,d);return(0,a.jsxs)("div",{className:"wfc-iteration-editor",children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.iterationInputHint")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.iterationInput")}),(0,a.jsx)("textarea",{value:A.iteratorSource??"{{input}}",onChange:C=>re({iteratorSource:C.target.value}),rows:2,placeholder:"{{input}}",spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:A.isParallel===!0,onChange:C=>re({isParallel:C.target.checked})}),(0,a.jsx)("span",{children:t("inspector.iterationParallel")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.iterationParallelHint")}),A.isParallel===!0&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.iterationParallelNums")}),(0,a.jsx)("input",{type:"number",min:1,max:vc,step:1,value:A.parallelNums??10,onChange:C=>re({parallelNums:Math.min(vc,Math.max(1,Math.floor(Number(C.target.value)||1)))})})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.iterationErrorMode")}),(0,a.jsx)("select",{value:T,onChange:C=>re({errorHandleMode:C.target.value}),children:dm.map(C=>(0,a.jsx)("option",{value:C,children:t(bk[C])},C))}),(0,a.jsx)("small",{children:t("inspector.iterationErrorModeHint")})]}),(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:A.flattenOutput!==!1,onChange:C=>re({flattenOutput:C.target.checked})}),(0,a.jsx)("span",{children:t("inspector.iterationFlatten")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.iterationFlattenHint")}),(0,a.jsxs)("div",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.iterationBody")}),(0,a.jsxs)("div",{className:"wfc-iteration-body-list",children:[k.length===0&&(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.iterationNoBody")}),k.map((C,V)=>{if(!C)return null;let D=C.data;return(0,a.jsxs)("div",{className:"wfc-iteration-body-row",children:[(0,a.jsx)("span",{className:"wfc-iteration-step-index",children:V+1}),(0,a.jsx)("span",{className:"wfc-iteration-step-tag",children:Mm[D.kind]}),(0,a.jsx)("span",{className:"wfc-iteration-step-title",title:D.title,children:D.title}),(0,a.jsxs)("span",{className:"wfc-iteration-step-actions",children:[(0,a.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>Dc(d,String(C.id),-1),disabled:V===0,title:t("inspector.iterationMoveUp"),"aria-label":t("inspector.iterationMoveUp"),children:"\u2191"}),(0,a.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>Dc(d,String(C.id),1),disabled:V===k.length-1,title:t("inspector.iterationMoveDown"),"aria-label":t("inspector.iterationMoveDown"),children:"\u2193"}),(0,a.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>E(String(C.id)),children:t("inspector.iterationEditStep")}),(0,a.jsx)("button",{type:"button",className:"wfc-iteration-step-btn is-danger",onClick:()=>nh(d,String(C.id)),children:t("inspector.iterationRemoveStep")})]})]},C.id)})]}),(0,a.jsxs)("select",{className:"wfc-iteration-add",value:"",onChange:C=>{let V=C.target.value;V&&th(d,V)},children:[(0,a.jsx)("option",{value:"",children:t("inspector.iterationAddStep")}),yc.map(C=>(0,a.jsx)("option",{value:C,children:t(wk[C])},C))]}),(0,a.jsx)("small",{children:t("inspector.iterationBodyHint")})]}),(0,a.jsxs)("div",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.iterationOutput")}),(0,a.jsxs)("div",{className:"wfc-iteration-output-row",children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.iterationOutputNode")}),(0,a.jsxs)("select",{value:A.outputNodeId??"",onChange:C=>re({outputNodeId:C.target.value}),disabled:k.length===0,children:[(0,a.jsx)("option",{value:"",children:"\u2014"}),k.map(C=>{if(!C)return null;let V=C.data;return(0,a.jsx)("option",{value:String(C.id),children:V.title},C.id)})]})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.iterationOutputField")}),(0,a.jsx)("input",{value:A.outputField??"text",onChange:C=>re({outputField:C.target.value}),placeholder:"text",spellCheck:!1})]})]}),(0,a.jsx)("small",{children:t("inspector.iterationOutputFieldHint")}),(0,a.jsx)("small",{children:t("inspector.iterationOutputHint")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:R})]})},Ym=d=>t(d==="system"?"inspector.roleSystem":d==="assistant"?"inspector.roleAssistant":"inspector.roleUser"),Gm=()=>{if(!A||A.kind!=="llm")return null;let d=Js(A),x=A.jinja2Variables??[],k=d.some(ne=>ne.editionType==="jinja2"),T=ne=>Ic(ne),R=ne=>{re({jinja2Variables:ne.length>0?ne:void 0})},C=ne=>{T([...d,{role:ne,text:""}])},V=(ne,me)=>{T(d.map((ee,ye)=>ye===ne?{...ee,...me}:ee))},D=ne=>{d.length<=1||T(d.filter((me,ee)=>ee!==ne))},F=(ne,me)=>{let ee=ne+me;if(ee<0||ee>=d.length)return;let ye=[...d],[Te]=ye.splice(ne,1);ye.splice(ee,0,Te),T(ye)},Y=()=>{let ne=new Set(x.map(me=>me.name));R([...x,{name:dn("var",ne,"var"),value:"{{input}}"}])},le=(ne,me)=>{R(x.map((ee,ye)=>ye===ne?{...ee,value:me}:ee))},ve=ne=>{R(x.filter((me,ee)=>ee!==ne))},Ue=(ne,me)=>{let ee=x[ne];if(!ee)return;let ye=new Set(x.filter((xe,_t)=>_t!==ne).map(xe=>xe.name)),Te=dn(me,ye,ee.name);Te!==ee.name&&re({promptMessages:d.map(xe=>xe.editionType!=="jinja2"||xe.jinja2Text===void 0?xe:{...xe,jinja2Text:hk(xe.jinja2Text,ee.name,Te)}),jinja2Variables:x.map((xe,_t)=>_t===ne?{...xe,name:Te}:xe),systemPrompt:void 0,prompt:void 0})};return(0,a.jsxs)("div",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.promptMessages")}),(0,a.jsx)("div",{className:"wfc-msg-list",children:d.map((ne,me)=>{let ee=ne.editionType==="jinja2";return(0,a.jsxs)("div",{className:"wfc-msg",children:[(0,a.jsxs)("div",{className:"wfc-msg-head",children:[(0,a.jsx)("select",{className:"wfc-msg-role",value:ne.role,"aria-label":t("inspector.messageRole"),onChange:ye=>V(me,{role:ye.target.value}),children:im.map(ye=>(0,a.jsx)("option",{value:ye,children:Ym(ye)},ye))}),(0,a.jsx)("button",{type:"button",className:`wfc-btn is-ghost wfc-msg-mode${ee?" is-active":""}`,"aria-pressed":ee,title:t("inspector.jinja2ToggleTitle"),onClick:()=>V(me,ee?{editionType:"text"}:{editionType:"jinja2",jinja2Text:ne.jinja2Text??ne.text}),children:t("inspector.jinja2")}),(0,a.jsxs)("span",{className:"wfc-msg-actions",children:[(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>F(me,-1),disabled:me===0,"aria-label":t("inspector.moveMessageUp"),title:t("inspector.moveMessageUp"),children:"\u2191"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>F(me,1),disabled:me===d.length-1,"aria-label":t("inspector.moveMessageDown"),title:t("inspector.moveMessageDown"),children:"\u2193"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>D(me),disabled:d.length<=1,title:t("inspector.removeMessage"),children:t("inspector.removeMessage")})]})]}),(0,a.jsx)("textarea",{value:ee?ne.jinja2Text??"":ne.text,onChange:ye=>V(me,ee?{jinja2Text:ye.target.value}:{text:ye.target.value}),rows:ne.role==="system"?3:4,placeholder:ee?t("inspector.jinja2Placeholder"):ne.role==="assistant"?t("inspector.roleAssistant"):"{{input}}",spellCheck:!1})]},me)})}),(0,a.jsxs)("div",{className:"wfc-msg-add",children:[(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>C("system"),children:t("inspector.addSystem")}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>C("user"),children:t("inspector.addUser")}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>C("assistant"),children:t("inspector.addAssistant")})]}),(0,a.jsx)("small",{children:t("inspector.promptMessagesHint")}),k&&(0,a.jsxs)("div",{className:"wfc-jinja2",children:[(0,a.jsxs)("div",{className:"wfc-jinja2-head",children:[(0,a.jsx)("strong",{children:t("inspector.jinja2Vars")}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:Y,children:t("inspector.jinja2AddVar")})]}),(0,a.jsx)("small",{children:t("inspector.jinja2ModeHint")}),(0,a.jsx)("small",{children:t("inspector.jinja2VarsHint")}),x.length===0?(0,a.jsx)("div",{className:"wfc-jinja2-empty",children:t("inspector.jinja2NoVars")}):x.map((ne,me)=>(0,a.jsxs)("div",{className:"wfc-jinja2-row",children:[(0,a.jsx)("input",{value:ne.name,onChange:ee=>Ue(me,ee.target.value),placeholder:t("inspector.jinja2VarNamePlaceholder"),"aria-label":t("inspector.jinja2VarName"),spellCheck:!1}),(0,a.jsx)("input",{value:ne.value,onChange:ee=>le(me,ee.target.value),placeholder:t("inspector.jinja2VarValuePlaceholder"),"aria-label":t("inspector.jinja2VarValue"),spellCheck:!1}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-jinja2-remove",onClick:()=>ve(me),title:t("inspector.jinja2RemoveVar"),children:t("inspector.jinja2RemoveVar")})]},me))]})]})},Wm=async()=>{if(!A||A.kind!=="llm"||y===null)return;let d=U.trim();if(d===""){ie(t("inspector.schemaAiDescriptionRequired"));return}let x=y,k=A,T=k.modelSelector?.[0]==="env"?k.modelSelector[1]:void 0,R=T?g.find(ve=>ve.name===T):void 0;if(T&&!R){ie(t("inspector.modelVariableMissingHint"));return}let C=R?.value.completionParams,V=R?.value.provider??k.provider,D=R?.value.model??k.model,F=C?C.reasoningEffort:k.reasoningEffort,Y=C?C.temperature:k.temperature,le=C?C.maxTokens:k.maxTokens;oe(!0),ie(null);try{let ve=await je("generate-schema",{description:d,...V?{provider:V}:{},...D?{model:D}:{},...F?{reasoningEffort:F}:{},...typeof Y=="number"?{temperature:Y}:{},...typeof le=="number"?{maxTokens:le}:{}},18e4);if(typeof ve.schema!="string"||ve.schema.trim()==="")throw new Ye("AI \u672A\u8FD4\u56DE JSON Schema","LLM_SCHEMA_GENERATION_FAILED");f(Ue=>Ue.map(ne=>ne.id===x?{...ne,data:{...ne.data,structuredOutputSchema:ve.schema}}:ne)),Ee(),pe.current===x&&(q("json"),ie(null))}catch(ve){pe.current===x&&ie(_e(ve))}finally{pe.current===x&&oe(!1)}},Xm=()=>{if(!A||A.kind!=="llm")return null;let d=A.structuredOutputEnabled===!0,x=A.structuredOutputSchema??"",k=null;if(x.trim()==="")k=t("inspector.schemaEmpty");else try{let T=JSON.parse(x);(T===null||typeof T!="object"||Array.isArray(T))&&(k=t("inspector.schemaMustObject"))}catch(T){k=`${t("inspector.schemaInvalidPrefix")}${T instanceof Error?T.message:String(T)}`}return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:d,onChange:T=>{let R=T.target.checked;re({structuredOutputEnabled:R?!0:void 0,...R&&x.trim()===""?{structuredOutputSchema:vm}:{}}),R&&q("fields")}}),(0,a.jsx)("span",{children:t("inspector.structuredOutput")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.structuredOutputHint")}),d&&(0,a.jsxs)("div",{className:"wfc-field",children:[(0,a.jsxs)("div",{className:"wfc-schema-tabs",role:"tablist","aria-label":t("inspector.structuredOutput"),children:[(0,a.jsx)("button",{type:"button",role:"tab","aria-selected":z==="fields",className:`wfc-btn is-ghost ${z==="fields"?"is-active":""}`,onClick:()=>q("fields"),children:t("inspector.schemaFields")}),(0,a.jsx)("button",{type:"button",role:"tab","aria-selected":z==="json",className:`wfc-btn is-ghost ${z==="json"?"is-active":""}`,onClick:()=>q("json"),children:t("inspector.schemaJson")}),(0,a.jsx)("button",{type:"button",role:"tab","aria-selected":z==="ai",className:`wfc-btn is-ghost ${z==="ai"?"is-active":""}`,onClick:()=>q("ai"),children:t("inspector.schemaAi")})]}),z==="fields"?(0,a.jsx)(Mk,{schemaText:x,onChange:T=>re({structuredOutputSchema:T}),t}):z==="json"?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("textarea",{className:"wfc-code-input",value:x,onChange:T=>re({structuredOutputSchema:T.target.value}),rows:12,spellCheck:!1,placeholder:vm}),k!==null&&(0,a.jsx)("p",{className:"wfc-schema-error",children:k})]}):(0,a.jsxs)("div",{className:"wfc-schema-ai",children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.schemaAiHint")}),(0,a.jsx)("textarea",{value:U,onChange:T=>Q(T.target.value),rows:4,placeholder:t("inspector.schemaAiPlaceholder"),"aria-label":t("inspector.schemaAiDescription")}),he!==null&&(0,a.jsx)("p",{className:"wfc-schema-error",children:he}),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn",disabled:Z||U.trim()==="",onClick:()=>{Wm()},children:t(Z?"inspector.schemaAiGenerating":"inspector.schemaAiGenerate")})}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.schemaAiResultHint")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.structuredOutputResultHint")})]})]})},Jm=d=>{if(!A||y===null)return;let x=()=>{h(k=>k.filter(T=>!(T.source===y&&T.sourceHandle==="fail-branch")))};if(d==="none"){x(),re({errorStrategy:void 0,defaultValues:void 0});return}if(d==="default-value"){x();let k=A.defaultValues,T=k&&k.length>0?k:xc(A.kind);re({errorStrategy:"default-value",defaultValues:T});return}re({errorStrategy:"fail-branch",defaultValues:void 0})},Jr=d=>{if(!A)return;let x=A.retryConfig??{enabled:!1,maxRetries:zt.maxRetries,retryIntervalMs:zt.retryIntervalMs};re({retryConfig:{...x,...d}})},Zm=()=>{if(!A||!xm.includes(A.kind))return null;let d=A.retryConfig,x=d?.enabled===!0,k=d?.exponentialBackoff,T=A.errorStrategy??"none",R=A.defaultValues,C=R&&R.length>0?R:T==="default-value"?xc(A.kind):[],V=Y=>re({defaultValues:Y}),D=(Y,le)=>{V(C.map((ve,Ue)=>Ue===Y?{...ve,...le}:ve))},F=Y=>{Jr({exponentialBackoff:{enabled:k?.enabled??!0,multiplier:k?.multiplier??zt.backoffMultiplier,maxIntervalMs:k?.maxIntervalMs??zt.backoffMaxIntervalMs,...Y}})};return(0,a.jsxs)("div",{className:"wfc-error-editor",children:[(0,a.jsx)("div",{className:"wfc-error-title",children:t("inspector.errorHandling")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.retryHint")}),(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:x,onChange:Y=>{let le=Y.target.checked;Jr(le?{enabled:!0,maxRetries:d?.maxRetries??zt.maxRetries,retryIntervalMs:d?.retryIntervalMs??zt.retryIntervalMs,...k?{exponentialBackoff:k}:{}}:{enabled:!1})}}),(0,a.jsx)("span",{children:t("inspector.retryOnFailure")})]}),x&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{className:"wfc-error-grid",children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.retryMax")}),(0,a.jsx)("input",{type:"number",min:1,max:10,step:1,value:d?.maxRetries??zt.maxRetries,onChange:Y=>Jr({maxRetries:Zs(Y.target.value,1,10,d?.maxRetries??zt.maxRetries)})})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.retryInterval")}),(0,a.jsx)("input",{type:"number",min:100,max:5e3,step:100,value:d?.retryIntervalMs??zt.retryIntervalMs,onChange:Y=>Jr({retryIntervalMs:Zs(Y.target.value,100,5e3,d?.retryIntervalMs??zt.retryIntervalMs)})})]})]}),(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:k?.enabled===!0,onChange:Y=>F({enabled:Y.target.checked})}),(0,a.jsx)("span",{children:t("inspector.retryBackoff")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.retryBackoffHint")}),k?.enabled===!0&&(0,a.jsxs)("div",{className:"wfc-error-grid",children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.retryMultiplier")}),(0,a.jsx)("input",{type:"number",min:1,max:10,step:.1,value:k.multiplier,onChange:Y=>F({multiplier:km(Y.target.value,1,10,k.multiplier)})})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.retryMaxInterval")}),(0,a.jsx)("input",{type:"number",min:100,max:6e5,step:100,value:k.maxIntervalMs,onChange:Y=>F({maxIntervalMs:Zs(Y.target.value,100,6e5,k.maxIntervalMs)})})]})]})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.errorStrategy")}),(0,a.jsxs)("select",{value:T,onChange:Y=>Jm(Y.target.value),children:[(0,a.jsx)("option",{value:"none",children:t("inspector.errorStrategyNone")}),(0,a.jsx)("option",{value:"default-value",children:t("inspector.errorStrategyDefault")}),(0,a.jsx)("option",{value:"fail-branch",children:t("inspector.errorStrategyFailBranch")})]})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.errorHandlingHint")}),T==="fail-branch"&&(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.failBranchHint")}),T==="default-value"&&(0,a.jsxs)("div",{className:"wfc-error-defaults",children:[(0,a.jsx)("div",{className:"wfc-error-subtitle",children:t("inspector.defaultValues")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.defaultValuesHint")}),C.map((Y,le)=>(0,a.jsxs)("div",{className:"wfc-error-default-row",children:[A.kind==="code"?(0,a.jsx)("input",{value:Y.key,placeholder:t("inspector.defaultValueKeyPlaceholder"),"aria-label":t("inspector.defaultValueKey"),onChange:ve=>D(le,{key:ve.target.value.slice(0,80)})}):(0,a.jsx)("span",{className:"wfc-error-default-key",children:Y.key}),A.kind==="code"?(0,a.jsx)("select",{value:Y.type,"aria-label":t("inspector.defaultValueType"),onChange:ve=>D(le,{type:ve.target.value}),children:dk.map(ve=>(0,a.jsx)("option",{value:ve,children:ve},ve))}):(0,a.jsx)("span",{className:"wfc-error-default-type",children:Y.type}),(0,a.jsx)("input",{value:Y.value,"aria-label":`${t("inspector.defaultValueValue")} ${Y.key}`,onChange:ve=>D(le,{value:ve.target.value.slice(0,2e4)})}),A.kind==="code"&&(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-error-default-remove",onClick:()=>V(C.filter((ve,Ue)=>Ue!==le)),children:t("inspector.defaultValueRemove")})]},`${Y.key}-${le}`)),A.kind==="code"&&(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>V([...C,{key:"",type:"string",value:""}]),children:t("inspector.defaultValueAdd")})}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.defaultValueErrorsHint")})]})]})},Qm=()=>{if(!Pr)return null;let d=Rr!==null&&g.some(C=>C.id===Rr)?Rr:g[0]?.id??null,x=d!==null?g.find(C=>C.id===d)??null:null,k=x&&x.value.provider&&x.value.model?`${x.value.provider}\0${x.value.model}`:"",T=new Map;for(let C of G){let V=T.get(C.provider)??[];V.push(C),T.set(C.provider,V)}let R=x?G.some(C=>C.provider===x.value.provider&&C.model===x.value.model):!1;return(0,a.jsx)("div",{className:"wfc-monitor-backdrop wfc-env-backdrop",role:"presentation",onClick:Ac,children:(0,a.jsxs)("div",{className:"wfc-monitor wfc-env-modal",role:"dialog","aria-modal":"true","aria-label":t("env.title"),onClick:C=>C.stopPropagation(),children:[(0,a.jsxs)("div",{className:"wfc-monitor-head",children:[(0,a.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,a.jsx)("strong",{children:t("env.title")}),(0,a.jsx)("span",{children:t("env.subtitle")})]}),(0,a.jsx)("span",{className:"wfc-monitor-head-actions",children:(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Ac,children:t("env.close")})})]}),(0,a.jsxs)("div",{className:"wfc-env-body",children:[(0,a.jsxs)("aside",{className:"wfc-env-list",children:[g.length===0?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("env.empty")}):g.map(C=>(0,a.jsxs)("button",{type:"button",className:`wfc-env-item${d===C.id?" is-active":""}`,onClick:()=>Cn(C.id),children:[(0,a.jsx)("strong",{children:C.name}),(0,a.jsxs)("small",{children:[C.value.provider," / ",C.value.model]})]},C.id)),(0,a.jsx)("button",{type:"button",className:"wfc-btn",onClick:Lm,children:t("env.new")})]}),(0,a.jsx)("div",{className:"wfc-env-form",children:x?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("env.name")}),(0,a.jsx)("input",{value:x.name,onChange:C=>Hm(x.id,C.target.value),placeholder:t("env.namePlaceholder"),spellCheck:!1}),(0,a.jsx)("small",{children:t("env.nameHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("env.model")}),(0,a.jsxs)("select",{value:k,onChange:C=>{let V=C.target.value;if(V==="")return;let[D,...F]=V.split("\0");Oc(x.id,Y=>({...Y,provider:D,model:F.join("\0")}))},children:[k===""&&(0,a.jsx)("option",{value:"",children:t("env.modelPlaceholder")}),x.value.provider&&x.value.model&&!R&&(0,a.jsxs)("option",{value:k,children:[x.value.provider," / ",x.value.model]}),Array.from(T.entries()).map(([C,V])=>(0,a.jsx)("optgroup",{label:C,children:V.map(D=>(0,a.jsx)("option",{value:`${D.provider}\0${D.model}`,children:D.name&&D.name!==D.model?`${D.name} (${D.model})`:D.model},`${D.provider}\0${D.model}`))},C))]}),k===""&&(0,a.jsx)("small",{className:"wfc-schema-error",children:t("env.modelMissing")})]}),(0,a.jsxs)("div",{className:"wfc-error-grid",children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("env.temperature")}),(0,a.jsx)("input",{type:"number",min:0,max:2,step:.1,value:x.value.completionParams?.temperature??"",onChange:C=>{let V=C.target.value;ma(x.id,{temperature:V===""?void 0:km(V,0,2,x.value.completionParams?.temperature??0)})},placeholder:"\u2014"})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("env.maxTokens")}),(0,a.jsx)("input",{type:"number",min:1,step:1,value:x.value.completionParams?.maxTokens??"",onChange:C=>{let V=C.target.value;ma(x.id,{maxTokens:V===""?void 0:Zs(V,1,1e6,x.value.completionParams?.maxTokens??1)})},placeholder:"\u2014"})]})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("env.reasoningEffort")}),(0,a.jsx)("input",{value:x.value.completionParams?.reasoningEffort??"",onChange:C=>{let V=C.target.value;ma(x.id,{reasoningEffort:V.trim()===""?void 0:V.slice(0,100)})},placeholder:"off / low / high / max",spellCheck:!1})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("env.completionHint")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("env.description")}),(0,a.jsx)("input",{value:x.description??"",onChange:C=>Rm(x.id,{description:C.target.value.slice(0,500)}),maxLength:500})]}),(0,a.jsxs)("div",{className:"wfc-env-danger-row",children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("env.deleteHint")}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-danger",onClick:()=>$m(x.id),children:t("env.delete")})]})]}):(0,a.jsx)("div",{className:"wfc-run-empty",children:t("env.empty")})})]})]})})},Zr=(0,$.useCallback)(d=>{y!==null&&(f(x=>x.map(k=>{if(k.id!==y)return k;let T=k.data;return{...k,data:{...k.data,conditions:d([...T.conditions??[]])}}})),Ee())},[Ee,y,f]),fi=(0,$.useCallback)(d=>{y!==null&&(f(x=>x.map(k=>{if(k.id!==y)return k;let T=k.data;return{...k,data:{...k.data,assignments:d([...T.assignments??[]])}}})),Ee())},[Ee,y,f]),pi=(0,$.useCallback)(d=>{y!==null&&(f(x=>x.map(k=>{if(k.id!==y)return k;let T=k.data;return{...k,data:{...k.data,headers:d([...T.headers??[]])}}})),Ee())},[Ee,y,f]),Qr=(0,$.useCallback)((d,x)=>{let k=new Set(d);for(let T of u)T.containerId&&k.has(String(T.containerId))&&k.add(String(T.id));k.size!==0&&(f(T=>T.filter(R=>!k.has(String(R.id))).map(R=>{let C=R.data;if(C.kind!=="iteration")return R;let V=(C.bodyOrder??[]).filter(F=>!k.has(F)),D=C.outputNodeId??"";return(k.has(D)||!V.includes(D))&&(D=V[V.length-1]??""),{...R,data:{...C,bodyOrder:V,outputNodeId:D}}})),h(T=>T.filter(R=>!k.has(String(R.source))&&!k.has(String(R.target)))),E(T=>T!==null&&k.has(T)?x??null:T),Ee())},[Ee,u,h,f]),eh=(0,$.useCallback)(()=>{y!==null&&Qr([y],Oe?.containerId??null)},[Qr,y,Oe]),th=(0,$.useCallback)((d,x)=>{if(!yc.includes(x))return;let k=u.find(F=>F.id===d),T=k?k.data:null;if(!k||T?.kind!=="iteration")return;let R=new Set;for(let F of u){let Y=F.data;for(let le of Y.outputs??[])R.add(le.name)}let C=dn("output",R,"output"),D={..._m(x,{x:0,y:0},{start:t("palette.start"),llm:t("palette.llm"),end:t("palette.end"),answer:t("palette.answer"),template:t("palette.template"),ifElse:t("palette.ifElse"),assigner:t("palette.assigner"),code:t("palette.code"),http:t("palette.http"),agent:t("palette.agent"),tool:t("palette.tool"),iteration:t("palette.iteration"),classifier:t("palette.questionClassifier"),extractor:t("palette.parameterExtractor"),aggregator:t("palette.aggregator"),documentExtractor:t("palette.documentExtractor"),listOperator:t("palette.listOperator"),classLabel:t("inspector.classifierDefaultLabel"),knowledge:t("palette.knowledge"),input:t("run.defaultInput")},C),containerId:d};f(F=>[...F.map(Y=>{if(Y.id!==d)return Y;let le=Y.data;if(le.kind!=="iteration")return Y;let ve=le.bodyOrder??[],Ue=le.outputNodeId??"",ne=Ue!==""&&ve.includes(Ue)?Ue:D.id;return{...Y,data:{...le,bodyOrder:[...ve,D.id],outputNodeId:ne}}}),D]),Ee()},[Ee,u,f,t]),Dc=(0,$.useCallback)((d,x,k)=>{f(T=>T.map(R=>{if(R.id!==d)return R;let C=R.data;if(C.kind!=="iteration")return R;let V=[...C.bodyOrder??[]],D=V.indexOf(x),F=D+k;if(D<0||F<0||F>=V.length)return R;let[Y]=V.splice(D,1);return V.splice(F,0,Y),{...R,data:{...C,bodyOrder:V}}})),Ee()},[Ee,f]),nh=(0,$.useCallback)((d,x)=>{Qr([x],d)},[Qr]),er=(0,$.useCallback)(()=>({version:"0.2.0",kind:"app",app:{mode:"workflow",name:r.trim()||"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:u.map(d=>({id:String(d.id),type:d.data.kind,position:{x:d.position?.x??0,y:d.position?.y??0},data:{...d.data},...d.containerId?{containerId:String(d.containerId)}:{}})),edges:p.map(d=>({id:String(d.id),source:String(d.source),target:String(d.target),sourceHandle:typeof d.sourceHandle=="string"?d.sourceHandle:null,targetHandle:typeof d.targetHandle=="string"?d.targetHandle:null}))},environmentVariables:JSON.parse(JSON.stringify(g??[]))}}),[p,g,r,u]),_e=(0,$.useCallback)(d=>d instanceof Ye?d.code?`${d.message}\uFF08${d.code}\uFF09`:d.message:d instanceof Error?d.message:String(d),[]),rh=(0,$.useCallback)(async()=>{if(N===null){M("save"),te(null);try{let d=await je("save",{workflow:er(),id:l},6e4);J(d.savedAt),s(d.apps),c(d.id),I(!1),$e(t("status.saved"))}catch(d){te(_e(d))}finally{M(null)}}},[N,l,_e,t,er]),oh=(0,$.useCallback)(async()=>{if(N===null&&!(O&&!window.confirm(t("run.confirmReload")))){M("load"),te(null),$e(t("status.loading"));try{let d=await je("bootstrap",{},6e4);Ze(d.workflow),d.apps&&s(d.apps),(d.activeId??d.appId)&&c(d.activeId??d.appId??"default"),J(d.savedAt),X(d.model),_(d.models??[]),L(d.tools??[]),de(d.warning??null),I(!1),$e("")}catch(d){te(_e(d)),$e("")}finally{M(null)}}},[Ze,N,O,_e,t]),mi=(0,$.useCallback)(async()=>{try{let x=(await je("run-history",{id:l,limit:20},3e4)).runs??[];ke(x),x.length===0&&Re(!1)}catch{}},[l]);(0,$.useEffect)(()=>{if(!v)return;let d=!0;return je("run-history",{id:l,limit:20},3e4).then(x=>{if(!d)return;let k=x.runs??[];ke(k),k.length===0&&Re(!1)}).catch(()=>{d&&ke([])}),()=>{d=!1}},[l,v]),(0,$.useEffect)(()=>{pe.current=y,Q(""),ie(null),oe(!1)},[y]),(0,$.useEffect)(()=>()=>{In.current?.abort()},[]);let tr=(0,$.useCallback)(async(d,x)=>{if(N!==null)return;let k=new AbortController;In.current=k,M("run"),te(null),ge(null),ae(null),Re(!1),nt(null),gt(d??null),Ve({});let T=d?.kind==="single"?"Single":"To";$e(d?`${t(`status.running${T}`)}\u300C${d.title}\u300D`:t("status.running"));try{let R=er(),C=R.workflow.graph.nodes.find(D=>D.type==="start"),V={result:null};if(await yk("run-stream",{workflow:R,id:l,input:x??C?.data.input??"",...d?d.kind==="single"?{onlyNodeId:d.nodeId}:{stopAtNodeId:d.nodeId}:{}},D=>{if(D.type==="run-start")ae({startedAt:D.at,nodes:[],tokens:{},reasoning:{},retries:{}}),Ve({});else if(D.type==="node-start")Ve(F=>({...F,[D.nodeId]:"running"})),ae(F=>{let Y=F??{startedAt:Date.now(),nodes:[],tokens:{},reasoning:{},retries:{}};return{...Y,nodes:[...Y.nodes,{nodeId:D.nodeId,nodeType:D.nodeType,title:D.title,index:D.index,status:"running"}]}});else if(D.type==="node-token")ae(F=>F&&{...F,tokens:{...F.tokens,[D.nodeId]:(F.tokens[D.nodeId]??"")+D.delta}});else if(D.type==="node-reasoning")ae(F=>F&&{...F,reasoning:{...F.reasoning,[D.nodeId]:(F.reasoning[D.nodeId]??"")+D.delta}});else if(D.type==="node-retry")Ve(F=>({...F,[D.nodeId]:"running"})),ae(F=>F&&{...F,tokens:{...F.tokens,[D.nodeId]:""},reasoning:{...F.reasoning,[D.nodeId]:""},retries:{...F.retries??{},[D.nodeId]:{attempt:D.attempt,maxRetries:D.maxRetries,message:D.error.message}}});else if(D.type==="node-end"){let F=D.step.fallback==="fail-branch";Ve(Y=>({...Y,[D.nodeId]:F?"error":"done"})),ae(Y=>{if(!Y)return Y;let le={...Y.tokens};return D.step.fallback==="fail-branch"?le[D.nodeId]="":D.step.fallback==="default-value"&&(le[D.nodeId]=D.step.output),{...Y,...D.step.fallback?{reasoning:{...Y.reasoning,[D.nodeId]:""}}:{},tokens:le,nodes:Y.nodes.map(ve=>ve.nodeId===D.nodeId?{...ve,status:F?"error":"done"}:ve)}})}else D.type==="run-end"&&(V.result=D.result,Ve(F=>{let Y={...F};for(let le of Object.keys(Y))Y[le]==="running"&&(Y[le]="done");return Y}),ge(D.result))},6e5,k.signal),!V.result)throw new Ye("\u8FD0\u884C\u6D41\u610F\u5916\u7ED3\u675F\uFF08\u672A\u6536\u5230 run-end\uFF09","STREAM_INCOMPLETE");$e(d?`${t(`status.ran${T}`)}\u300C${d.title}\u300D`:t("status.done")),ae(null)}catch(R){te(k.signal.aborted?t("run.cancelled"):_e(R)),$e(""),ae(null),Ve(C=>{let V={...C};for(let D of Object.keys(V))V[D]==="running"&&(V[D]="error");return V})}finally{In.current===k&&(In.current=null),M(null),d||(k.signal.aborted?window.setTimeout(()=>{mi()},800):mi())}},[N,l,_e,mi,t,er]),ih=(0,$.useCallback)(()=>{tr()},[tr]),sh=(0,$.useCallback)(()=>{!Oe||!A||N!==null||tr({nodeId:Oe.id,title:A.title||Oe.id,kind:"to"})},[N,tr,A,Oe]),ah=(0,$.useCallback)(()=>{if(!Oe||!A||N!==null)return;let d=u.find(k=>k.data.kind==="start"),x=d?d.data:null;Wn(x?.input??""),it(!0)},[N,u,A,Oe]),Pc=(0,$.useCallback)(()=>it(!1),[]),lh=(0,$.useCallback)(()=>{!Oe||!A||(it(!1),tr({nodeId:Oe.id,title:A.title||Oe.id,kind:"single"},St))},[tr,A,Oe,St]);(0,$.useEffect)(()=>{if(!dt)return;let d=x=>{x.key==="Escape"&&it(!1)};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[dt]);let Rc=(0,$.useCallback)(()=>{In.current?.abort()},[]),wa=(0,$.useCallback)(async()=>{Yo(!0),Wo(null);try{let d=await je("monitor",{limit:20},3e4);ia(d)}catch(d){Wo(_e(d))}finally{Yo(!1)}},[_e]),ch=(0,$.useCallback)(()=>{$r(!0),wa()},[wa]),Lc=(0,$.useCallback)(()=>{$r(!1)},[]);(0,$.useEffect)(()=>{if(!Lr)return;let d=x=>{x.key==="Escape"&&$r(!1)};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[Lr]);let hi=(0,$.useCallback)(async d=>{zr(!0),Le(null);try{let x=await je("knowledge-get",{id:d},3e4);Jn(x.base)}catch(x){Le(_e(x)),Jn(null)}finally{zr(!1)}},[_e]),Et=(0,$.useCallback)(async d=>{Qo(!0),Le(null);try{let k=(await je("knowledge-list",{},3e4)).bases??[];sa(k),ri(k);let T=d&&k.some(R=>R.id===d)?d:k[0]?.id??null;Jo(T),Tn(null),T?await hi(T):(Jn(null),zr(!1))}catch(x){Le(_e(x))}finally{Qo(!1)}},[_e,hi]);(0,$.useEffect)(()=>{if(!v||!y||A?.kind!=="knowledge-retrieval")return;let d=!0;return je("knowledge-list",{},3e4).then(x=>{d&&ri(x.bases??[])}).catch(()=>{}),()=>{d=!1}},[v,y,A?.kind]);let $c=(0,$.useCallback)(()=>{Vr(!0),Le(null),Tn(null),Et()},[Et]),Hc=(0,$.useCallback)(()=>Vr(!1),[]),uh=(0,$.useCallback)(d=>{Jo(d),Tn(null),Le(null),hi(d)},[hi]);(0,$.useEffect)(()=>{if(!Hr)return;let d=x=>{x.key==="Escape"&&Vr(!1)};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[Hr]);let dh=(0,$.useCallback)(async()=>{if(qe)return;let d=Br.trim();if(d===""){Le(t("kb.nameRequired"));return}wt("create"),Le(null);try{let x=await je("knowledge-create",{name:d,description:Fr.trim()},3e4);ti(""),jr(""),await Et(x.base.id)}catch(x){Le(_e(x))}finally{wt(null)}},[_e,qe,Fr,Br,Et,t]),fh=(0,$.useCallback)(async()=>{if(!(!De||qe)&&window.confirm(t("kb.kbDeleteConfirm"))){wt("delete-kb"),Le(null);try{await je("knowledge-delete",{id:De.id},3e4),Jn(null),Tn(null),await Et()}catch(d){Le(_e(d))}finally{wt(null)}}},[_e,qe,De,Et,t]),ph=(0,$.useCallback)(async()=>{if(!De||qe)return;let d=Kr.trim();if(d===""){Le(t("kb.textRequired"));return}wt("add-doc"),Le(null);try{await je("knowledge-add-doc",{kbId:De.id,title:Zn.trim(),text:d},6e4),Qn(""),qr(""),await Et(De.id)}catch(x){Le(_e(x))}finally{wt(null)}},[_e,qe,De,Kr,Zn,Et,t]),mh=(0,$.useCallback)(async d=>{let x=d.target.files?.[0];if(d.target.value="",!!x){Le(null);try{let k=await x.text();if(k.trim()===""){Le(t("kb.fileEmpty"));return}if(k.length>3e5){Le(t("kb.fileTooLarge"));return}Qn(T=>T.trim()!==""?T:x.name.replace(/\.[^.]+$/,"").slice(0,120)),qr(k)}catch{Le(t("kb.fileReadFailed"))}}},[t]),hh=(0,$.useCallback)(async d=>{if(!(!De||qe)&&window.confirm(t("kb.docDeleteConfirm"))){wt("delete-doc"),Le(null);try{await je("knowledge-delete-doc",{kbId:De.id,docId:d},3e4),await Et(De.id)}catch(x){Le(_e(x))}finally{wt(null)}}},[_e,qe,De,Et,t]),gh=(0,$.useCallback)(async()=>{if(!De||qe)return;let d=Ur.trim();if(d===""){Le(t("kb.queryRequired"));return}wt("query"),Le(null);try{let x=Math.min(10,Math.max(1,Math.round(Number(Yr)||3))),k=await je("knowledge-query",{kbId:De.id,query:d,topK:x},6e4);Tn(k.result)}catch(x){Le(_e(x))}finally{wt(null)}},[_e,qe,De,Ur,Yr,t]);(0,$.useEffect)(()=>{Nt&&oi.current?.scrollIntoView({block:"nearest",behavior:"smooth"})},[Nt]);let wh=(0,$.useCallback)(d=>{if(Re(!1),ae(null),gt(null),Ve({}),nt(d.id),$e(`${t("run.historyView")} \xB7 ${Qs(d.startedAt)}`),d.status==="success"&&d.result)ge(d.result),te(null);else{ge(null);let x=d.error?.message??t("run.historyFailed");te(d.error?.code?`${x}\uFF08${d.error.code}\uFF09`:x)}},[t]),bh=(0,$.useCallback)(async()=>{if(!ct&&window.confirm(t("run.clearHistoryConfirm"))){ut(!0);try{let d=await je("run-history",{id:l,limit:20,clear:!0},3e4);ke(d.runs??[]),Re(!1),nt(null)}catch(d){te(_e(d))}finally{ut(!1)}}},[l,_e,ct,t]),yh=(0,$.useCallback)(async d=>{let x=d.target.value;if(!(x===l||N!==null)&&!(O&&!window.confirm(t("toolbar.switchConfirm")))){M("load"),te(null),$e(t("status.loading"));try{let k=await je("bootstrap",{id:x},6e4);Ze(k.workflow),s(k.apps??i),c(k.activeId??x),J(k.savedAt),X(k.model),_(k.models??[]),L(k.tools??[]),de(k.warning??null),I(!1),$e("")}catch(k){te(_e(k)),$e("")}finally{M(null)}}},[i,Ze,N,l,O,_e,t]),vh=(0,$.useCallback)(async()=>{if(N===null&&!(O&&!window.confirm(t("toolbar.switchConfirm")))){M("load"),te(null);try{let d=await je("create",{name:t("toolbar.untitled")},6e4);Ze(d.workflow),s(d.apps),c(d.id),J(d.savedAt),de(null),I(!1),$e("")}catch(d){te(_e(d))}finally{M(null)}}},[Ze,N,O,_e,t]),xh=(0,$.useCallback)(async()=>{if(N===null&&!(O&&!window.confirm(t("toolbar.duplicateConfirm")))){M("load"),te(null);try{let d=await je("duplicate",{id:l},6e4);Ze(d.workflow),s(d.apps),c(d.id),J(d.savedAt),de(null),I(!1),$e("")}catch(d){te(_e(d))}finally{M(null)}}},[Ze,N,l,O,_e,t]),kh=(0,$.useCallback)(async()=>{if(N===null&&window.confirm(t("toolbar.deleteConfirm"))){M("load"),te(null);try{let d=await je("delete",{id:l},6e4);Ze(d.workflow),s(d.apps),c(d.activeId),J(d.savedAt),de(d.warning??null),I(!1),$e("")}catch(d){te(_e(d))}finally{M(null)}}},[Ze,N,l,_e,t]),Sh=(0,$.useCallback)(async d=>{let x=d.target.files?.[0];if(d.target.value="",!(!x||N!==null)&&!(O&&!window.confirm(t("toolbar.importConfirm")))){M("load"),te(null);try{let k=await x.text(),T;try{T=Ja(k)}catch(C){throw new Error(`DSL \u6587\u4EF6\u4E0D\u662F\u5408\u6CD5 YAML/JSON\uFF1A${C instanceof Error?C.message:String(C)}`)}let R=await je("import-dsl",{dsl:T},6e4);Ze(R.workflow),s(C=>C.map(V=>V.id===l?{...V,name:R.workflow.app.name}:V)),de(R.warnings&&R.warnings.length>0?R.warnings.join("\uFF1B"):null),I(!0),$e(t("toolbar.imported"))}catch(k){te(_e(k)),$e("")}finally{M(null)}}},[Ze,N,l,O,_e,t]),Nh=(0,$.useCallback)(async()=>{if(N===null){M("save"),te(null);try{let d=await je("export-dsl",{workflow:er(),saveToFile:!0},6e4);de(d.warnings&&d.warnings.length>0?d.warnings.join("\uFF1B"):null),$e(d.path?`${t("toolbar.exported")} \u2192 ${d.path}`:t("toolbar.exported"))}catch(d){te(_e(d)),$e("")}finally{M(null)}}},[N,_e,t,er]);(0,$.useEffect)(()=>{if(!v)return;let d=ra(r,u,p,g),x=Bt.current;if(!(x.current&&Dr(d)===Dr(x.current)))return rt.current!==null&&window.clearTimeout(rt.current),rt.current=window.setTimeout(()=>{rt.current=null;let k=ra(r,u,p,g),T=Bt.current;if(!T.current){T.current=k,An(R=>R+1);return}Dr(k)!==Dr(T.current)&&(T.past=[...T.past.slice(-49),T.current],T.future=[],T.current=k,An(R=>R+1))},350),()=>{rt.current!==null&&(window.clearTimeout(rt.current),rt.current=null)}},[g,r,u,p,v]);let gi=(0,$.useCallback)(()=>{rt.current!==null&&(window.clearTimeout(rt.current),rt.current=null);let d=ra(r,u,p,g),x=Bt.current;if(!x.current){x.current=d;return}Dr(d)!==Dr(x.current)&&(x.past=[...x.past.slice(-49),x.current],x.future=[],x.current=d)},[g,r,u,p]),wi=(0,$.useCallback)(d=>{o(d.name),f(d.nodes.map(x=>({id:x.id,type:x.type,position:{x:x.position.x,y:x.position.y},data:JSON.parse(JSON.stringify(x.data??{})),...x.containerId?{containerId:x.containerId}:{}}))),h(d.edges.map(x=>{let k=na(x.sourceHandle);return{...x,...k?{style:k}:{}}})),w(JSON.parse(JSON.stringify(d.environmentVariables??[]))),E(null),I(!0),te(null)},[h,f]),ba=(0,$.useCallback)(()=>{if(N!==null)return;gi();let d=Bt.current;if(d.past.length===0)return;let x=d.past[d.past.length-1];d.past=d.past.slice(0,-1),d.current&&(d.future=[d.current,...d.future].slice(0,50)),d.current=x,wi(x),An(k=>k+1)},[wi,N,gi]),ya=(0,$.useCallback)(()=>{if(N!==null)return;gi();let d=Bt.current;if(d.future.length===0)return;let x=d.future[0];d.future=d.future.slice(1),d.current&&(d.past=[...d.past.slice(-49),d.current]),d.current=x,wi(x),An(k=>k+1)},[wi,N,gi]);(0,$.useEffect)(()=>{let d=x=>{if(!v||N!==null)return;let k=x.target,T=k?.tagName?.toLowerCase();if(T==="input"||T==="textarea"||T==="select"||k?.isContentEditable===!0||!(x.ctrlKey||x.metaKey))return;let R=x.key.toLowerCase();R==="z"&&!x.shiftKey?(x.preventDefault(),ba()):(R==="z"&&x.shiftKey||R==="y")&&(x.preventDefault(),ya())};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[N,v,ya,ba]);let Vc=H?`${t("toolbar.saved")} ${(()=>{try{return new Date(H).toLocaleTimeString()}catch{return""}})()}`:"",Eh=[{key:"basic",title:t("palette.section.basic"),items:[{kind:"start",label:t("palette.start"),desc:t("palette.startDesc"),glyph:"\u25B6"},{kind:"end",label:t("palette.end"),desc:t("palette.endDesc"),glyph:"\u25A0"},{kind:"answer",label:t("palette.answer"),desc:t("palette.answerDesc"),glyph:"ANS"}]},{key:"model",title:t("palette.section.model"),items:[{kind:"llm",label:t("palette.llm"),desc:t("palette.llmDesc"),glyph:"AI"},{kind:"agent",label:t("palette.agent"),desc:t("palette.agentDesc"),glyph:"AG"},{kind:"tool",label:t("palette.tool"),desc:t("palette.toolDesc"),glyph:"TOOL"},{kind:"question-classifier",label:t("palette.questionClassifier"),desc:t("palette.questionClassifierDesc"),glyph:"QC"}]},{key:"logic",title:t("palette.section.logic"),items:[{kind:"template-transform",label:t("palette.template"),desc:t("palette.templateDesc"),glyph:"{ }"},{kind:"if-else",label:t("palette.ifElse"),desc:t("palette.ifElseDesc"),glyph:"IF"},{kind:"iteration",label:t("palette.iteration"),desc:t("palette.iterationDesc"),glyph:"ITER"},{kind:"variable-assigner",label:t("palette.assigner"),desc:t("palette.assignerDesc"),glyph:"VAR"},{kind:"variable-aggregator",label:t("palette.aggregator"),desc:t("palette.aggregatorDesc"),glyph:"AGG"},{kind:"document-extractor",label:t("palette.documentExtractor"),desc:t("palette.documentExtractorDesc"),glyph:"DOC"},{kind:"list-operator",label:t("palette.listOperator"),desc:t("palette.listOperatorDesc"),glyph:"LIST"},{kind:"parameter-extractor",label:t("palette.parameterExtractor"),desc:t("palette.parameterExtractorDesc"),glyph:"PE"}]},{key:"knowledge",title:t("palette.section.knowledge"),items:[{kind:"knowledge-retrieval",label:t("palette.knowledge"),desc:t("palette.knowledgeDesc"),glyph:"KB"}]},{key:"code",title:t("palette.section.code"),items:[{kind:"code",label:t("palette.code"),desc:t("palette.codeDesc"),glyph:"</>"},{kind:"http",label:t("palette.http"),desc:t("palette.httpDesc"),glyph:"HTTP"}]}];return(0,a.jsxs)("div",{className:"workflow-canvas",children:[(0,a.jsxs)("header",{className:"wfc-toolbar",children:[(0,a.jsxs)("div",{className:"wfc-brand",children:[(0,a.jsx)("span",{className:"wfc-brand-mark","aria-hidden":"true",children:"W"}),(0,a.jsx)("span",{children:t("brand")}),(0,a.jsx)("span",{className:"wfc-brand-sub",children:t("brandSub")})]}),(0,a.jsxs)("select",{className:"wfc-app-select",value:l,onChange:yh,disabled:N!==null||i.length===0,"aria-label":t("toolbar.apps"),title:t("toolbar.apps"),children:[i.length===0&&(0,a.jsx)("option",{value:l,children:t("toolbar.loading")}),i.map(d=>(0,a.jsx)("option",{value:d.id,children:d.name},d.id))]}),(0,a.jsx)("input",{className:"wfc-name",value:r,onChange:d=>{o(d.target.value),Ee()},placeholder:t("toolbar.untitled"),"aria-label":t("toolbar.untitled"),spellCheck:!1}),(0,a.jsx)("span",{className:"wfc-toolbar-spacer"}),(0,a.jsx)("span",{className:"wfc-status",title:Vc||void 0,children:N==="load"?t("toolbar.loading"):O?t("toolbar.dirty"):Vc||t("toolbar.default")}),(0,a.jsx)("input",{ref:ai,type:"file",accept:".yml,.yaml,.json",style:{display:"none"},onChange:Sh}),(0,a.jsxs)("div",{className:"wfc-history",children:[(0,a.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:ba,disabled:N!==null||!v||Bt.current.past.length===0,title:`${t("toolbar.undo")} (Ctrl+Z)`,"aria-label":t("toolbar.undo"),children:(0,a.jsx)("span",{"aria-hidden":"true",children:"\u21B6"})}),(0,a.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:ya,disabled:N!==null||!v||Bt.current.future.length===0,title:`${t("toolbar.redo")} (Ctrl+Shift+Z / Ctrl+Y)`,"aria-label":t("toolbar.redo"),children:(0,a.jsx)("span",{"aria-hidden":"true",children:"\u21B7"})})]}),(0,a.jsxs)("div",{className:"wfc-toolbar-actions",children:[(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>ai.current?.click(),disabled:N!==null||!v,children:t("toolbar.import")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:Nh,disabled:N!==null||!v,children:t("toolbar.export")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:vh,disabled:N!==null||!v,children:t("toolbar.new")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:xh,disabled:N!==null||!v,children:t("toolbar.duplicate")}),(0,a.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:kh,disabled:N!==null||!v,children:t("toolbar.delete")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:oh,disabled:N!==null,children:t("toolbar.reload")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:rh,disabled:N!==null||!v,children:t("toolbar.save")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:ch,disabled:N!==null||!v,children:t("toolbar.monitor")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:$c,disabled:N!==null||!v,children:t("toolbar.knowledge")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:pa,disabled:N!==null||!v,title:t("toolbar.modelVarsTitle"),children:t("toolbar.modelVars")}),N==="run"?(0,a.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Rc,children:t("toolbar.stop")}):(0,a.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:ih,disabled:N!==null||!v,children:t("toolbar.run")})]})]}),we&&(0,a.jsx)("div",{className:"wfc-banner is-warning",role:"status",children:we}),(0,a.jsxs)("div",{className:"wfc-main",children:[(0,a.jsxs)("aside",{className:"wfc-palette","aria-label":t("palette.title"),children:[(0,a.jsx)("div",{className:"wfc-section-title",children:t("palette.title")}),Eh.map(d=>(0,a.jsxs)($.default.Fragment,{children:[(0,a.jsx)("div",{className:"wfc-section-title wfc-palette-section-title",children:d.title}),d.items.map(x=>(0,a.jsxs)("div",{className:`wfc-palette-item wfc-palette-${x.kind}`,draggable:!0,role:"button",tabIndex:0,onDragStart:k=>{k.dataTransfer.setData(ym,x.kind),k.dataTransfer.effectAllowed="move"},onClick:()=>ci(x.kind),onKeyDown:k=>{(k.key==="Enter"||k.key===" ")&&(k.preventDefault(),ci(x.kind))},title:`${x.desc} \xB7 ${t("palette.clickHint")}`,children:[(0,a.jsx)("span",{className:"wfc-palette-glyph","aria-hidden":"true",children:x.glyph}),(0,a.jsxs)("span",{className:"wfc-palette-text",children:[(0,a.jsx)("strong",{children:x.label}),(0,a.jsx)("small",{children:x.desc})]})]},x.kind))]},d.key)),(0,a.jsx)("p",{className:"wfc-palette-hint",children:t("palette.hint")})]}),(0,a.jsx)("div",{className:"wfc-canvas",onDragOver:Wr,onDrop:fa,"data-testid":"workflow-canvas-canvas",children:(0,a.jsx)(Cm.Provider,{value:Qt,children:(0,a.jsxs)(Up,{nodes:Dm,edges:p,nodeTypes:Im,onNodesChange:ua,onEdgesChange:li,onConnect:da,onNodeClick:(d,x)=>E(x.id),onPaneClick:()=>E(null),onNodesDelete:d=>{Qr(d.map(x=>String(x.id)),null)},fitView:!0,fitViewOptions:{padding:.25},minZoom:.2,maxZoom:1.8,deleteKeyCode:["Backspace","Delete"],defaultEdgeOptions:{type:"default"},colorMode:"system",children:[(0,a.jsx)(Jp,{color:"var(--dsw-alias-border-l2)",gap:18,size:1}),(0,a.jsx)(Qp,{showInteractive:!1})]})})}),(0,a.jsxs)("aside",{className:"wfc-inspector","aria-label":t("inspector.title"),children:[(0,a.jsx)("div",{className:"wfc-section-title",children:t("inspector.title")}),Oe&&A?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{className:"wfc-inspector-head",children:[(0,a.jsx)("span",{className:`wfc-kind-pill wfc-kind-${A.kind}`,children:A.kind.toUpperCase()}),(0,a.jsxs)("span",{className:"wfc-inspector-head-actions",children:[!Oe.containerId&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:sh,disabled:N!==null||!v,title:t("inspector.runToHint"),children:["\u25B6 ",t("inspector.runTo")]}),(0,a.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:ah,disabled:N!==null||!v,title:t("inspector.runSingleHint"),children:["\u25B6 ",t("inspector.runSingle")]})]}),(0,a.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:eh,children:t("inspector.delete")})]})]}),Oe.containerId&&(0,a.jsxs)("div",{className:"wfc-iteration-child-bar",children:[(0,a.jsxs)("button",{className:"wfc-btn",type:"button",onClick:()=>E(Oe.containerId??null),children:["\u2190 ",t("inspector.iterationBack"),ui?.title?`\u300C${ui.title}\u300D`:""]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.iterationChildHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.titleField")}),(0,a.jsx)("input",{value:A.title,onChange:d=>re({title:d.target.value}),maxLength:200})]}),(0,a.jsxs)("div",{className:"wfc-node-id",children:[t("inspector.nodeId"),": ",(0,a.jsx)("code",{children:Oe.id})]}),A.kind==="start"&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.input")}),(0,a.jsx)("textarea",{value:A.input??"",onChange:d=>re({input:d.target.value}),rows:5,placeholder:t("run.defaultInput")})]}),A.kind==="llm"&&(0,a.jsxs)(a.Fragment,{children:[Gm(),Vm(),ga(),ha(),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.temperature")}),(0,a.jsx)("input",{type:"number",min:0,max:2,step:.1,value:A.temperature??"",onChange:d=>re({temperature:d.target.value===""?void 0:Number(d.target.value)}),disabled:Je?.value.completionParams!==void 0,placeholder:"\u2014"})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,a.jsx)("input",{value:A.reasoningEffort??"",onChange:d=>re({reasoningEffort:d.target.value===""?void 0:d.target.value}),disabled:Je?.value.completionParams!==void 0,placeholder:"off / low / high / max",spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.maxTokens")}),(0,a.jsx)("input",{type:"number",min:1,step:1,value:A.maxTokens??"",onChange:d=>{let x=d.target.value;if(x===""){re({maxTokens:void 0});return}let k=Number(x);re({maxTokens:Number.isFinite(k)?k:void 0})},disabled:Je?.value.completionParams!==void 0,placeholder:"\u2014"})]}),Je?.value.completionParams!==void 0&&(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableParamsOverrideHint")}),(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:A.separateReasoning===!0,onChange:d=>re({separateReasoning:d.target.checked?!0:void 0})}),(0,a.jsx)("span",{children:t("inspector.separateReasoning")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.separateReasoningHint")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.llmParamsHint")}),Xm(),(0,a.jsxs)("div",{className:"wfc-model-note",children:[(0,a.jsx)("span",{children:t("inspector.model")}),(0,a.jsx)("strong",{children:Je?`${Je.value.provider} / ${Je.value.model}`:A.provider&&A.model?`${A.provider} / ${A.model}`:K?`${K.provider} / ${K.model}${K.reasoningEffort?` \xB7 ${K.reasoningEffort}`:""}`:t("inspector.modelNone")}),!Je&&!A.provider&&K&&(0,a.jsx)("small",{children:t("inspector.modelDefault")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),A.kind==="question-classifier"&&Bm(),A.kind==="parameter-extractor"&&Fm(),A.kind==="variable-aggregator"&&jm(),A.kind==="document-extractor"&&Km(),A.kind==="list-operator"&&qm(),A.kind==="iteration"&&Um(),A.kind==="template-transform"&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.template")}),(0,a.jsx)("textarea",{value:A.template??"",onChange:d=>re({template:d.target.value}),rows:8,placeholder:"{{input}}"}),(0,a.jsx)("small",{children:t("inspector.templateHint")})]}),A.kind==="if-else"&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.ifElseHint")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.logic")}),(0,a.jsxs)("select",{value:A.logic??"and",onChange:d=>re({logic:d.target.value==="or"?"or":"and"}),children:[(0,a.jsx)("option",{value:"and",children:t("inspector.logicAnd")}),(0,a.jsx)("option",{value:"or",children:t("inspector.logicOr")})]})]}),(A.conditions??[]).map((d,x)=>(0,a.jsxs)("div",{className:"wfc-condition",children:[(0,a.jsxs)("div",{className:"wfc-condition-head",children:[(0,a.jsxs)("span",{children:[t("inspector.condition")," ",x+1]}),(0,a.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>Zr(k=>k.filter((T,R)=>R!==x)),children:t("inspector.remove")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.conditionLeft")}),(0,a.jsx)("input",{value:d.left,onChange:k=>Zr(T=>T.map((R,C)=>C===x?{...R,left:k.target.value}:R)),placeholder:"{{input}}"})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.conditionOperator")}),(0,a.jsx)("select",{value:d.operator,onChange:k=>Zr(T=>T.map((R,C)=>C===x?{...R,operator:k.target.value}:R)),children:om.map(k=>(0,a.jsx)("option",{value:k,children:t(`operator.${k}`)},k))})]}),d.operator!=="isEmpty"&&d.operator!=="isNotEmpty"&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.conditionRight")}),(0,a.jsx)("input",{value:d.right,onChange:k=>Zr(T=>T.map((R,C)=>C===x?{...R,right:k.target.value}:R)),placeholder:"value"})]})]},x)),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Zr(d=>[...d,{left:"{{input}}",operator:"contains",right:""}]),children:t("inspector.addCondition")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),A.kind==="variable-assigner"&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.assignerHint")}),(A.assignments??[]).map((d,x)=>(0,a.jsxs)("div",{className:"wfc-condition",children:[(0,a.jsxs)("div",{className:"wfc-condition-head",children:[(0,a.jsxs)("span",{children:[t("inspector.assignments")," ",x+1]}),(0,a.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>fi(k=>k.filter((T,R)=>R!==x)),children:t("inspector.remove")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.assignmentName")}),(0,a.jsx)("input",{value:d.name,onChange:k=>fi(T=>T.map((R,C)=>C===x?{...R,name:k.target.value}:R)),spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.assignmentValue")}),(0,a.jsx)("input",{value:d.value,onChange:k=>fi(T=>T.map((R,C)=>C===x?{...R,value:k.target.value}:R)),placeholder:"{{input}}"})]})]},x)),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>fi(d=>[...d,{name:`var${d.length+1}`,value:"{{input}}"}]),children:t("inspector.addAssignment")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),(A.kind==="agent"||A.kind==="tool")&&(0,a.jsxs)(a.Fragment,{children:[A.kind==="tool"&&(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.toolBridgeHint")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.agentTask")}),(0,a.jsx)("textarea",{value:A.prompt??"",onChange:d=>re({prompt:d.target.value}),rows:6,placeholder:"{{input}}"}),(0,a.jsx)("small",{children:t("inspector.agentTaskHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.systemPrompt")}),(0,a.jsx)("textarea",{value:A.systemPrompt??"",onChange:d=>re({systemPrompt:d.target.value}),rows:4,placeholder:"You are a helpful coding agent."})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.agentPreset")}),(0,a.jsx)("input",{value:A.presetId??"",onChange:d=>re({presetId:d.target.value}),placeholder:"standard",spellCheck:!1}),(0,a.jsx)("small",{children:t("inspector.agentPresetHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.agentCwd")}),(0,a.jsx)("input",{value:A.cwd??"",onChange:d=>re({cwd:d.target.value}),placeholder:"F:\\\\path\\\\to\\\\repo",spellCheck:!1}),(0,a.jsx)("small",{children:t("inspector.agentCwdHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.agentTimeout")}),(0,a.jsx)("input",{type:"number",min:1e3,max:6e5,step:1e3,value:A.timeoutMs??18e4,onChange:d=>re({timeoutMs:Number(d.target.value)||void 0})})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.agentMaxSteps")}),(0,a.jsx)("input",{type:"number",min:1,max:1e3,step:1,value:A.maxSteps??"",onChange:d=>re({maxSteps:d.target.value===""?void 0:Number(d.target.value)}),placeholder:"\u2014"})]}),Mc(),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,a.jsx)("input",{value:A.reasoningEffort??"",onChange:d=>re({reasoningEffort:d.target.value===""?void 0:d.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,a.jsxs)("div",{className:"wfc-model-note",children:[(0,a.jsx)("span",{children:t("inspector.model")}),(0,a.jsx)("strong",{children:A.provider&&A.model?`${A.provider} / ${A.model}`:K?`${K.provider} / ${K.model}${K.reasoningEffort?` \xB7 ${K.reasoningEffort}`:""}`:t("inspector.modelNone")}),(0,a.jsx)("small",{children:t(A.kind==="tool"?"inspector.toolModelNote":"inspector.agentModelNote")})]}),A.kind==="tool"&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.toolHints")}),(0,a.jsx)(Sm,{value:A.allowedTools??[],onChange:d=>re({allowedTools:d}),ariaLabel:t("inspector.toolHints"),placeholder:"pwsh, read"}),(0,a.jsx)("small",{children:t("inspector.toolHintsHint")})]}),P.length>0?(0,a.jsxs)("div",{className:"wfc-tool-catalog",children:[(0,a.jsx)("span",{children:t("inspector.toolCatalog")}),(0,a.jsx)("div",{className:"wfc-tool-chips",children:P.slice(0,24).map(d=>{let x=(A.allowedTools??[]).includes(d.name);return(0,a.jsxs)("button",{type:"button",className:`wfc-tool-chip${x?" is-active":""}`,"aria-pressed":x,title:d.description||d.name,onClick:()=>{let k=A.allowedTools??[];re({allowedTools:x?k.filter(T=>T!==d.name):[...k,d.name].slice(0,50)})},children:[x?"\u2713 ":"+ ",d.name]},d.name)})}),P.length>24&&(0,a.jsxs)("small",{children:["+",P.length-24]}),(0,a.jsx)("small",{children:t("inspector.toolCatalogHint")})]}):(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.toolCatalogEmpty")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t(A.kind==="tool"?"inspector.toolHint":"inspector.agentHint")}),A.kind==="tool"&&(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.toolOutputHint")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),A.kind==="code"&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.language")}),(0,a.jsxs)("select",{value:A.language??"python",onChange:d=>re({language:d.target.value==="javascript"?"javascript":"python"}),children:[(0,a.jsx)("option",{value:"python",children:"Python"}),(0,a.jsx)("option",{value:"javascript",children:"JavaScript"})]})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.code")}),(0,a.jsx)("textarea",{className:"wfc-code-input",value:A.code??"",onChange:d=>re({code:d.target.value}),rows:14,spellCheck:!1,placeholder:`def main(inputs):
    return {"text": inputs.get("input", "")}`})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.codeHint")})]}),A.kind==="http"&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.method")}),(0,a.jsx)("select",{value:A.method??"GET",onChange:d=>re({method:d.target.value}),children:mm.map(d=>(0,a.jsx)("option",{value:d,children:d},d))})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.url")}),(0,a.jsx)("input",{value:A.url??"",onChange:d=>re({url:d.target.value}),placeholder:"https://example.com/api",spellCheck:!1})]}),(A.headers??[]).map((d,x)=>(0,a.jsxs)("div",{className:"wfc-condition",children:[(0,a.jsxs)("div",{className:"wfc-condition-head",children:[(0,a.jsxs)("span",{children:[t("inspector.headers")," ",x+1]}),(0,a.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>pi(k=>k.filter((T,R)=>R!==x)),children:t("inspector.remove")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.headerName")}),(0,a.jsx)("input",{value:d.name,onChange:k=>pi(T=>T.map((R,C)=>C===x?{...R,name:k.target.value}:R)),placeholder:"Authorization",spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.headerValue")}),(0,a.jsx)("input",{value:d.value,onChange:k=>pi(T=>T.map((R,C)=>C===x?{...R,value:k.target.value}:R)),placeholder:"Bearer {{#vars.token#}}",spellCheck:!1})]})]},x)),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>pi(d=>[...d,{name:"",value:""}]),children:t("inspector.addHeader")}),(A.method??"GET")!=="GET"&&(A.method??"GET")!=="HEAD"&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.body")}),(0,a.jsx)("textarea",{value:A.body??"",onChange:d=>re({body:d.target.value}),rows:5,placeholder:'{"key": "{{input}}"}',spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.timeout")}),(0,a.jsx)("input",{type:"number",min:1e3,max:12e4,step:1e3,value:A.timeoutMs??3e4,onChange:d=>re({timeoutMs:Number(d.target.value)||void 0})})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.httpHint")})]}),di.length>0&&(0,a.jsxs)("details",{className:"wfc-vars",children:[(0,a.jsxs)("summary",{children:[t("inspector.vars")," (",di.length,")"]}),(0,a.jsx)("div",{className:"wfc-vars-list",children:di.map((d,x)=>(0,a.jsxs)("button",{className:"wfc-var-item",type:"button",onClick:()=>Pm(d.ref),title:t("inspector.copyVar"),children:[(0,a.jsx)("code",{children:d.ref}),(0,a.jsx)("span",{children:d.label})]},`${d.ref}-${x}`))})]}),A.kind==="knowledge-retrieval"&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.knowledgeBase")}),(0,a.jsxs)("select",{value:A.knowledgeBaseId??"",onChange:d=>re({knowledgeBaseId:d.target.value===""?void 0:d.target.value}),children:[(0,a.jsx)("option",{value:"",children:t("inspector.knowledgeNone")}),A.knowledgeBaseId&&!ni.some(d=>d.id===A.knowledgeBaseId)&&(0,a.jsx)("option",{value:A.knowledgeBaseId,children:A.knowledgeBaseId}),ni.map(d=>(0,a.jsxs)("option",{value:d.id,children:[d.name," (",d.documentCount," docs \xB7 ",d.chunkCount," ",t("kb.chunks"),")"]},d.id))]}),(0,a.jsx)("small",{children:t("inspector.knowledgeBaseHint")})]}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:$c,children:t("inspector.knowledgeManage")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.knowledgeQuery")}),(0,a.jsx)("textarea",{value:A.query??"",onChange:d=>re({query:d.target.value}),rows:4,placeholder:"{{input}}"}),(0,a.jsx)("small",{children:t("inspector.knowledgeQueryHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.knowledgeTopK")}),(0,a.jsx)("input",{type:"number",min:1,max:10,step:1,value:A.topK??3,onChange:d=>re({topK:d.target.value===""?void 0:Number(d.target.value)})})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.knowledgeThreshold")}),(0,a.jsx)("input",{type:"number",min:0,step:.1,value:A.scoreThreshold??0,onChange:d=>re({scoreThreshold:d.target.value===""?void 0:Number(d.target.value)}),placeholder:"0"})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.knowledgeHint")})]}),A.kind==="answer"&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.answer")}),(0,a.jsx)("textarea",{value:A.answer??"",onChange:d=>re({answer:d.target.value}),rows:6,placeholder:"{{input}}"}),(0,a.jsx)("small",{children:t("inspector.answerHint")})]}),A.kind==="end"&&zm(),Zm()]}):(0,a.jsx)("p",{className:"wfc-inspector-empty",children:t("inspector.empty")})]})]}),(0,a.jsxs)("footer",{className:"wfc-run",children:[(0,a.jsxs)("div",{className:"wfc-run-head",children:[(0,a.jsx)("span",{children:t(Ne?"run.historyTitle":"run.title")}),(0,a.jsxs)("span",{className:"wfc-run-head-actions",children:[Gr&&!Ne&&(0,a.jsx)("span",{className:"wfc-run-status",children:Gr}),N==="run"&&!Ne&&(0,a.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Rc,children:t("run.stop")}),be.length>0&&(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Ne||mi(),Re(d=>!d)},disabled:N!==null,children:Ne?t("run.backToResult"):`${t("run.history")} (${be.length})`}),Ne&&be.length>0&&(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{bh()},disabled:ct,children:t("run.clearHistory")}),!Ne&&fe&&(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{ge(null),$e(""),nt(null),gt(null),Ve({})},children:t("run.clear")})]})]}),(0,a.jsxs)("div",{className:"wfc-run-scroll",children:[W&&!Ne&&(0,a.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:W}),Ne?be.length>0?(0,a.jsx)("div",{className:"wfc-history-list",children:be.map(d=>(0,a.jsxs)("button",{type:"button",className:`wfc-history-item${ht===d.id?" is-active":""}`,onClick:()=>wh(d),title:Em(d),children:[(0,a.jsx)("span",{className:`wfc-history-status is-${d.status}`,children:d.status==="success"?t("run.historySuccess"):t("run.historyFailed")}),(0,a.jsx)("span",{className:"wfc-history-time",children:Qs(d.startedAt)}),(0,a.jsxs)("span",{className:"wfc-history-ms",children:[d.ms," ms",d.source==="stream"?` \xB7 ${t("run.historyStream")}`:""]}),(0,a.jsx)("span",{className:"wfc-history-preview",children:Em(d)||t("run.empty")})]},d.id))}):(0,a.jsx)("div",{className:"wfc-run-empty",children:t("run.historyEmpty")}):fe?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("div",{className:"wfc-run-output-label",children:kt?`${t(kt.kind==="single"?"run.singleOutput":"run.previewOutput")} \xB7 ${kt.title}`:t("run.output")}),kt&&(0,a.jsx)("div",{className:"wfc-preview-note",children:t(kt.kind==="single"?"run.singleHint":"run.previewHint")}),(0,a.jsx)("div",{className:"wfc-run-output",children:fe.output||t("run.empty")}),fe.outputs&&Object.keys(fe.outputs).length>0&&(0,a.jsxs)("div",{className:"wfc-run-outputs",children:[(0,a.jsx)("div",{className:"wfc-run-output-label",children:t("run.outputs")}),(0,a.jsx)("pre",{children:JSON.stringify(fe.outputs,null,2)})]}),(()=>{let d=Array.from(new Set(fe.steps.map(x=>x.fields?.citations?.trim()??"").filter(x=>x!=="")));return d.length>0?(0,a.jsxs)("div",{className:"wfc-run-citations",children:[(0,a.jsx)("span",{children:t("run.citations")}),(0,a.jsx)("div",{children:d.join(" \xB7 ")})]}):null})(),(0,a.jsx)("div",{className:"wfc-steps",children:fe.steps.map((d,x)=>(0,a.jsxs)("details",{className:"wfc-step",children:[(0,a.jsxs)("summary",{children:[(0,a.jsx)("span",{className:`wfc-step-dot wfc-step-${d.nodeType}`}),(0,a.jsx)("span",{children:d.title}),(0,a.jsxs)("span",{className:"wfc-step-meta",children:[d.branch&&(0,a.jsx)("span",{className:`wfc-branch-chip is-${d.branch}`,children:d.branch==="true"?t("run.branchTrue"):t("run.branchFalse")}),d.route&&(0,a.jsx)("span",{className:"wfc-branch-chip is-route",title:t("run.classBranch"),children:d.route}),d.iterationId&&typeof d.iterationIndex=="number"&&(0,a.jsxs)("span",{className:"wfc-branch-chip is-iteration",children:[t("run.iterationItem")," ",d.iterationIndex+1,typeof d.iterationLength=="number"?`/${d.iterationLength}`:""]}),d.nodeType==="parameter-extractor"&&d.fields?.__is_success==="0"&&(0,a.jsx)("span",{className:"wfc-branch-chip is-fallback-fail",title:d.fields.__reason??"",children:t("run.extractFailed")}),d.fallback==="default-value"&&(0,a.jsx)("span",{className:"wfc-branch-chip is-fallback-default",children:t("run.fallbackDefault")}),d.fallback==="fail-branch"&&(0,a.jsx)("span",{className:"wfc-branch-chip is-fallback-fail",children:t("run.fallbackFailBranch")}),(d.retries??0)>0&&(0,a.jsxs)("span",{className:"wfc-branch-chip is-retry",children:[t("run.retries")," ",d.retries]}),d.provider&&d.model?`${d.provider}/${d.model} \xB7 `:"",d.ms," ms"]})]}),(0,a.jsxs)("div",{className:"wfc-step-body",children:[(0,a.jsxs)("div",{children:[(0,a.jsx)("span",{children:"input"}),(0,a.jsx)("pre",{children:d.input||"\u2014"})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)("span",{children:"output"}),(0,a.jsx)("pre",{children:d.output||"\u2014"})]}),d.fields?.citations&&(0,a.jsxs)("div",{children:[(0,a.jsx)("span",{children:t("run.citations")}),(0,a.jsx)("pre",{children:d.fields.citations})]}),d.fields&&Object.entries(d.fields).some(([k,T])=>k!=="citations"&&!(k==="reasoning_content"&&T===""))&&(0,a.jsxs)("div",{children:[(0,a.jsx)("span",{children:"fields"}),(0,a.jsx)("pre",{children:Object.entries(d.fields).filter(([k,T])=>k!=="citations"&&!(k==="reasoning_content"&&T==="")).map(([k,T])=>`${k}=${T}`).join(`
`)})]})]})]},`${d.nodeId}-${x}`))}),fe.variables&&Object.keys(fe.variables).length>0&&(0,a.jsxs)("div",{className:"wfc-usage",children:[t("run.variables"),": ",Object.entries(fe.variables).map(([d,x])=>`${d}=${x}`).join(" \xB7 ")]}),fe.usage&&(0,a.jsxs)("div",{className:"wfc-usage",children:["tokens: ",fe.usage.inputTokens??0," in / ",fe.usage.outputTokens??0," out"]})]}):se?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{className:"wfc-run-output-label",children:[t("run.live"),_c&&(0,a.jsxs)("span",{className:"wfc-run-live-node",children:[" \xB7 ",_c.title]})]}),Tc&&(0,a.jsxs)("div",{className:"wfc-run-reasoning","aria-live":"polite",children:[(0,a.jsx)("div",{className:"wfc-run-reasoning-label",children:t("run.reasoning")}),(0,a.jsx)("pre",{children:Tc})]}),(0,a.jsx)("div",{className:"wfc-run-output wfc-run-live","aria-live":"polite",children:Cc?(0,a.jsxs)(a.Fragment,{children:[Cc,(0,a.jsx)("span",{className:"wfc-caret","aria-hidden":"true"})]}):(0,a.jsx)("span",{className:"wfc-run-waiting",children:t("run.liveWaiting")})}),(0,a.jsx)("div",{className:"wfc-live-nodes",children:se.nodes.map(d=>{let x=se.retries?.[d.nodeId];return(0,a.jsxs)("div",{className:`wfc-live-node is-${d.status}`,title:d.status==="running"&&x?x.message:void 0,children:[(0,a.jsx)("span",{className:`wfc-step-dot wfc-step-${d.nodeType}`}),(0,a.jsx)("span",{children:d.title}),(0,a.jsx)("span",{className:"wfc-live-state",children:d.status==="running"?x?`${t("run.retrying")} ${x.attempt}/${x.maxRetries}`:t("run.nodeRunning"):d.status==="error"?t("run.nodeError"):t("run.nodeDone")})]},`${d.nodeId}-${d.index}`)})})]}):(0,a.jsx)("div",{className:"wfc-run-empty",children:W?"":Gr||t("run.hint")})]})]}),Qm(),Lr&&(0,a.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:Lc,children:(0,a.jsxs)("div",{className:"wfc-monitor",role:"dialog","aria-modal":"true","aria-label":t("monitor.title"),onClick:d=>d.stopPropagation(),children:[(0,a.jsxs)("div",{className:"wfc-monitor-head",children:[(0,a.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,a.jsx)("strong",{children:t("monitor.title")}),(0,a.jsxs)("span",{children:[t("monitor.subtitle")," \xB7 ",t("monitor.retention")]})]}),(0,a.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{wa()},disabled:Uo,children:t("monitor.refresh")}),(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Lc,children:t("monitor.close")})]})]}),(0,a.jsxs)("div",{className:"wfc-monitor-scroll",children:[Go&&(0,a.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:`${t("monitor.error")}\uFF1A${Go}`}),Uo&&!ze?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("monitor.loading")}):ze?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{className:"wfc-monitor-cards",children:[(0,a.jsxs)("div",{className:"wfc-monitor-card",children:[(0,a.jsx)("span",{children:t("monitor.totalRuns")}),(0,a.jsx)("strong",{children:ze.totals.runs}),(0,a.jsxs)("small",{children:[t("monitor.success")," ",ze.totals.success," \xB7 ",t("monitor.failed")," ",ze.totals.error," \xB7 ",t("monitor.cancelled")," ",ze.totals.cancelled]})]}),(0,a.jsxs)("div",{className:"wfc-monitor-card",children:[(0,a.jsx)("span",{children:t("monitor.successRate")}),(0,a.jsx)("strong",{children:Nm(ze.totals.successRate)}),(0,a.jsxs)("small",{children:[ze.totals.appsWithRuns," / ",ze.totals.apps," ",t("monitor.appsWithRuns")]})]}),(0,a.jsxs)("div",{className:"wfc-monitor-card",children:[(0,a.jsx)("span",{children:t("monitor.avgDuration")}),(0,a.jsx)("strong",{children:ze.totals.avgMs===null?"\u2014":ea(ze.totals.avgMs)}),(0,a.jsxs)("small",{children:[t("monitor.totalDuration")," ",ea(ze.totals.totalMs)]})]}),(0,a.jsxs)("div",{className:"wfc-monitor-card",children:[(0,a.jsx)("span",{children:t("monitor.totalTokens")}),(0,a.jsx)("strong",{children:ta(ze.totals.totalTokens)}),(0,a.jsxs)("small",{children:[t("monitor.inputTokens")," ",ta(ze.totals.inputTokens)," \xB7 ",t("monitor.outputTokens")," ",ta(ze.totals.outputTokens)]})]})]}),(0,a.jsxs)("div",{className:"wfc-monitor-section-title",children:[t("monitor.byWorkflow")," (",ze.apps.length,")"]}),(0,a.jsxs)("div",{className:"wfc-monitor-apps",children:[(0,a.jsxs)("div",{className:"wfc-monitor-app-row is-head",children:[(0,a.jsx)("span",{children:t("monitor.appColumn")}),(0,a.jsx)("span",{children:t("monitor.runs")}),(0,a.jsx)("span",{children:t("monitor.rate")}),(0,a.jsx)("span",{children:t("monitor.avg")}),(0,a.jsx)("span",{children:t("monitor.tokens")}),(0,a.jsx)("span",{children:t("monitor.lastRun")})]}),ze.apps.map(d=>(0,a.jsxs)("div",{className:"wfc-monitor-app-row",title:d.appId,children:[(0,a.jsx)("span",{className:"wfc-monitor-app-name",children:d.appName}),(0,a.jsx)("span",{children:d.runs}),(0,a.jsx)("span",{children:Nm(d.successRate)}),(0,a.jsx)("span",{children:d.avgMs===null?"\u2014":ea(d.avgMs)}),(0,a.jsx)("span",{children:ta(d.totalTokens)}),(0,a.jsx)("span",{children:d.lastRunAt?Qs(d.lastRunAt):"\u2014"})]},d.appId))]}),(0,a.jsxs)("div",{className:"wfc-monitor-section-title",children:[t("monitor.recentRuns")," (",ze.recent.length,")"]}),ze.recent.length===0?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("monitor.empty")}):(0,a.jsx)("div",{className:"wfc-monitor-recent",children:ze.recent.map(d=>(0,a.jsxs)("div",{className:"wfc-monitor-recent-row",children:[(0,a.jsx)("span",{className:`wfc-history-status is-${d.status}`,children:d.status==="success"?t("monitor.success"):d.cancelled?t("monitor.cancelled"):t("monitor.failed")}),(0,a.jsx)("span",{className:"wfc-monitor-recent-app",children:d.appName}),(0,a.jsxs)("span",{className:"wfc-monitor-recent-time",children:[Qs(d.startedAt)," \xB7 ",ea(d.ms)]}),(0,a.jsx)("span",{className:"wfc-monitor-recent-preview",title:d.preview||void 0,children:d.preview||t("monitor.empty")})]},`${d.appId}-${d.id}`))})]}):(0,a.jsx)("div",{className:"wfc-run-empty",children:t("monitor.empty")})]})]})}),Hr&&(0,a.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:Hc,children:(0,a.jsxs)("div",{className:"wfc-kb",role:"dialog","aria-modal":"true","aria-label":t("kb.title"),onClick:d=>d.stopPropagation(),children:[(0,a.jsxs)("div",{className:"wfc-monitor-head",children:[(0,a.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,a.jsx)("strong",{children:t("kb.title")}),(0,a.jsx)("span",{children:t("kb.subtitle")})]}),(0,a.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{Et(Xo??void 0)},disabled:Zo||qe!==null,children:t("kb.refresh")}),(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Hc,children:t("kb.close")})]})]}),(0,a.jsxs)("div",{className:"wfc-kb-body",children:[ei&&(0,a.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:ei}),(0,a.jsxs)("div",{className:"wfc-kb-layout",children:[(0,a.jsxs)("aside",{className:"wfc-kb-side",children:[(0,a.jsxs)("div",{className:"wfc-kb-section-title",children:[t("kb.title")," (",Xn.length,")"]}),(0,a.jsxs)("div",{className:"wfc-kb-create",children:[(0,a.jsx)("input",{value:Br,onChange:d=>ti(d.target.value),placeholder:t("kb.name"),"aria-label":t("kb.name")}),(0,a.jsx)("input",{value:Fr,onChange:d=>jr(d.target.value),placeholder:t("kb.description"),"aria-label":t("kb.description")}),(0,a.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{dh()},disabled:qe!==null,children:t("kb.create")})]}),(0,a.jsx)("div",{className:"wfc-kb-list",children:Zo&&Xn.length===0?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("kb.loading")}):Xn.length===0?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("kb.empty")}):Xn.map(d=>(0,a.jsxs)("button",{type:"button",className:`wfc-kb-item${d.id===Xo?" is-active":""}`,onClick:()=>uh(d.id),title:d.description||d.name,children:[(0,a.jsx)("span",{className:"wfc-kb-item-name",children:d.name}),(0,a.jsxs)("span",{className:"wfc-kb-item-meta",children:[d.documentCount," docs \xB7 ",d.chunkCount," ",t("kb.chunks")]})]},d.id))})]}),(0,a.jsx)("section",{className:"wfc-kb-main",children:aa&&!De?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("kb.loading")}):De?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{className:"wfc-kb-detail-head",children:[(0,a.jsxs)("div",{className:"wfc-kb-detail-titles",children:[(0,a.jsx)("strong",{children:De.name}),De.description&&(0,a.jsx)("span",{children:De.description}),(0,a.jsxs)("small",{children:[De.documentCount," docs \xB7 ",De.chunkCount," ",t("kb.chunks")]})]}),(0,a.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:()=>{fh()},disabled:qe!==null,children:t("kb.kbDelete")})]}),(0,a.jsxs)("div",{className:"wfc-kb-section-title",children:[t("kb.documents")," (",De.documents.length,")"]}),(0,a.jsx)("div",{className:"wfc-kb-docs",children:De.documents.length===0?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("kb.noDocs")}):De.documents.map(d=>(0,a.jsxs)("div",{className:"wfc-kb-doc",children:[(0,a.jsxs)("div",{className:"wfc-kb-doc-info",children:[(0,a.jsx)("strong",{children:d.title}),(0,a.jsxs)("small",{children:[d.chars," chars \xB7 ",d.chunks," ",t("kb.chunks")]})]}),(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{hh(d.id)},disabled:qe!==null,children:t("kb.docDelete")})]},d.id))}),(0,a.jsx)("div",{className:"wfc-kb-section-title",children:t("kb.addDoc")}),(0,a.jsxs)("div",{className:"wfc-kb-form",children:[(0,a.jsxs)("div",{className:"wfc-kb-form-tools",children:[(0,a.jsx)("input",{ref:ii,type:"file",accept:".txt,.md,.markdown,.json,.csv,.log",style:{display:"none"},onChange:d=>{mh(d)}}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>ii.current?.click(),disabled:qe!==null,children:t("kb.pickFile")}),(0,a.jsx)("span",{children:t("kb.pickFileHint")})]}),(0,a.jsx)("input",{value:Zn,onChange:d=>Qn(d.target.value),placeholder:t("kb.docTitlePlaceholder"),"aria-label":t("kb.docTitle")}),(0,a.jsx)("textarea",{value:Kr,onChange:d=>qr(d.target.value),placeholder:t("kb.docTextPlaceholder"),"aria-label":t("kb.docText"),rows:5}),(0,a.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{ph()},disabled:qe!==null,children:t("kb.docAdd")})]}),(0,a.jsx)("div",{className:"wfc-kb-section-title",children:t("kb.testTitle")}),(0,a.jsxs)("div",{className:"wfc-kb-query",children:[(0,a.jsx)("input",{value:Ur,onChange:d=>la(d.target.value),placeholder:t("kb.queryPlaceholder"),"aria-label":t("kb.query")}),(0,a.jsxs)("label",{className:"wfc-kb-topk",children:[(0,a.jsx)("span",{children:t("kb.topK")}),(0,a.jsx)("input",{type:"number",min:1,max:10,value:Yr,onChange:d=>ca(Number(d.target.value)||3),"aria-label":t("kb.topK")})]}),(0,a.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{gh()},disabled:qe!==null,children:t(qe==="query"?"kb.searching":"kb.search")})]}),Nt&&(0,a.jsxs)("div",{className:"wfc-kb-results",ref:oi,children:[(0,a.jsxs)("div",{className:"wfc-kb-result-meta",children:[Nt.totalChunks," ",t("kb.totalChunks")," \xB7 Top ",Nt.topK," \xB7 ",Nt.tookMs," ms"]}),Nt.hits.length===0?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("kb.noHits")}):Nt.hits.map((d,x)=>(0,a.jsxs)("div",{className:"wfc-kb-hit",children:[(0,a.jsxs)("div",{className:"wfc-kb-hit-head",children:[(0,a.jsxs)("span",{className:"wfc-kb-hit-rank",children:["#",x+1]}),(0,a.jsx)("strong",{children:d.title}),(0,a.jsxs)("span",{className:"wfc-kb-hit-meta",children:["chunk ",d.chunkIndex+1," \xB7 ",t("kb.score")," ",d.score.toFixed(3)]})]}),(0,a.jsx)("div",{className:"wfc-kb-hit-text",children:d.text})]},`${d.documentId}-${d.chunkIndex}-${x}`))]})]}):(0,a.jsx)("div",{className:"wfc-run-empty",children:t("kb.selectHint")})})]})]})]})}),dt&&Oe&&A&&(0,a.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:Pc,children:(0,a.jsxs)("div",{className:"wfc-single",role:"dialog","aria-modal":"true","aria-label":t("single.title"),onClick:d=>d.stopPropagation(),children:[(0,a.jsxs)("div",{className:"wfc-monitor-head",children:[(0,a.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,a.jsxs)("strong",{children:[t("single.title")," \xB7 ",A.title]}),(0,a.jsx)("span",{children:t("single.desc")})]}),(0,a.jsx)("span",{className:"wfc-monitor-head-actions",children:(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Pc,children:t("single.cancel")})})]}),(0,a.jsxs)("div",{className:"wfc-single-body",children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("single.input")}),(0,a.jsx)("textarea",{value:St,onChange:d=>Wn(d.target.value),rows:5,placeholder:"{{input}}"})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("single.note")}),(0,a.jsx)("div",{className:"wfc-single-actions",children:(0,a.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:lh,disabled:N!==null,children:t("single.run")})})]})]})})]})}function Om(){return(0,a.jsxs)("svg",{viewBox:"0 0 20 20",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"1.4","aria-hidden":"true",children:[(0,a.jsx)("rect",{x:"2.2",y:"7.2",width:"5.6",height:"5.6",rx:"1.6"}),(0,a.jsx)("rect",{x:"12.2",y:"2.6",width:"5.6",height:"5.6",rx:"1.6"}),(0,a.jsx)("rect",{x:"12.2",y:"11.8",width:"5.6",height:"5.6",rx:"1.6"}),(0,a.jsx)("path",{d:"M7.8 10h1.6c1.1 0 1.6-.5 1.6-1.6V5.4h1.2M9.4 10h1.6c1.1 0 1.6.5 1.6 1.6v2.9h-0.4",strokeLinecap:"round",strokeLinejoin:"round"})]})}var Ak=["slots","locale"];function Ok(e){let n=e.locale;e.effect(()=>n.register(jo,{zh:Ec,en:gk}),"workflow-canvas: locale dictionaries"),e.effect(()=>{let o=document.createElement("style");return o.dataset.plugin="dsh-workflow-canvas",o.textContent=`${tm}
${nm}`,document.head.appendChild(o),()=>{o.remove()}},"workflow-canvas: styles");let t=n.bind(jo),r=()=>(0,a.jsx)(hc,{children:(0,a.jsx)(Am,{locale:n})});e.slots.inject("main",()=>e.slots.register({name:"main",key:Sc,locale:jo},r)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:Sc,order:20,locale:jo,label:()=>t("panel")},Om))}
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
