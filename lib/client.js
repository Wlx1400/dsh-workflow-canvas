var module = { exports: {} }; var exports = module.exports;Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
window.__ModuleLoader__.load({ id: "dsh-workflow-canvas", factory: (require) => {
"use strict";var zm=Object.create;var Go=Object.defineProperty;var Bm=Object.getOwnPropertyDescriptor;var jm=Object.getOwnPropertyNames;var Fm=Object.getPrototypeOf,Km=Object.prototype.hasOwnProperty;var qm=(e,t,n)=>t in e?Go(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var li=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),Um=(e,t)=>{for(var n in t)Go(e,n,{get:t[n],enumerable:!0})},kc=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of jm(t))!Km.call(e,r)&&r!==n&&Go(e,r,{get:()=>t[r],enumerable:!(o=Bm(t,r))||o.enumerable});return e};var ua=(e,t,n)=>(n=e!=null?zm(Fm(e)):{},kc(t||!e||!e.__esModule?Go(n,"default",{value:e,enumerable:!0}):n,e)),Ym=e=>kc(Go({},"__esModule",{value:!0}),e);var da=(e,t,n)=>qm(e,typeof t!="symbol"?t+"":t,n);var cf=li(lf=>{"use strict";var Oo=require("react");function Bb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var jb=typeof Object.is=="function"?Object.is:Bb,Fb=Oo.useState,Kb=Oo.useEffect,qb=Oo.useLayoutEffect,Ub=Oo.useDebugValue;function Yb(e,t){var n=t(),o=Fb({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return qb(function(){r.value=n,r.getSnapshot=t,Zl(r)&&i({inst:r})},[e,n,t]),Kb(function(){return Zl(r)&&i({inst:r}),e(function(){Zl(r)&&i({inst:r})})},[e]),Ub(n),n}function Zl(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!jb(e,n)}catch{return!0}}function Wb(e,t){return t()}var Xb=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?Wb:Yb;lf.useSyncExternalStore=Oo.useSyncExternalStore!==void 0?Oo.useSyncExternalStore:Xb});var df=li((IC,uf)=>{"use strict";uf.exports=cf()});var pf=li(ff=>{"use strict";var Is=require("react"),Jb=df();function Gb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Zb=typeof Object.is=="function"?Object.is:Gb,Qb=Jb.useSyncExternalStore,e0=Is.useRef,t0=Is.useEffect,n0=Is.useMemo,o0=Is.useDebugValue;ff.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=e0(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=n0(function(){function l(g){if(!u){if(u=!0,p=g,g=o(g),r!==void 0&&s.hasValue){var y=s.value;if(r(y,g))return m=y}return m=g}if(y=m,Zb(p,g))return y;var h=o(g);return r!==void 0&&r(y,h)?(p=g,y):(p=g,m=h)}var u=!1,p,m,f=n===void 0?null:n;return[function(){return l(t())},f===null?void 0:function(){return l(f())}]},[t,n,o,r]);var a=Qb(e,i[0],i[1]);return t0(function(){s.hasValue=!0,s.value=a},[a]),o0(a),a}});var hf=li((DC,mf)=>{"use strict";mf.exports=pf()});var qx={};Um(qx,{PANEL_ID:()=>lc,StudioIcon:()=>nm,StudioNodeView:()=>gt,StudioPage:()=>tm,apply:()=>Kx,inject:()=>Fx,nodeTypes:()=>em});module.exports=Ym(qx);var P=ua(require("react"),1);var ci=Symbol.for("yaml.alias"),ui=Symbol.for("yaml.document"),kt=Symbol.for("yaml.map"),fa=Symbol.for("yaml.pair"),at=Symbol.for("yaml.scalar"),Jt=Symbol.for("yaml.seq"),tt=Symbol.for("yaml.node.type"),St=e=>!!e&&typeof e=="object"&&e[tt]===ci,Lt=e=>!!e&&typeof e=="object"&&e[tt]===ui,Nt=e=>!!e&&typeof e=="object"&&e[tt]===kt,be=e=>!!e&&typeof e=="object"&&e[tt]===fa,we=e=>!!e&&typeof e=="object"&&e[tt]===at,_t=e=>!!e&&typeof e=="object"&&e[tt]===Jt;function Ne(e){if(e&&typeof e=="object")switch(e[tt]){case kt:case Jt:return!0}return!1}function ve(e){if(e&&typeof e=="object")switch(e[tt]){case ci:case kt:case at:case Jt:return!0}return!1}var di=e=>(we(e)||Ne(e))&&!!e.anchor;var ot=Symbol("break visit"),Sc=Symbol("skip children"),Ht=Symbol("remove node");function Vt(e,t){let n=Nc(t);Lt(e)?no(null,e.contents,n,Object.freeze([e]))===Ht&&(e.contents=null):no(null,e,n,Object.freeze([]))}Vt.BREAK=ot;Vt.SKIP=Sc;Vt.REMOVE=Ht;function no(e,t,n,o){let r=_c(e,t,n,o);if(ve(r)||be(r))return Ec(e,o,r),no(e,r,n,o);if(typeof r!="symbol"){if(Ne(t)){o=Object.freeze(o.concat(t));for(let i=0;i<t.items.length;++i){let s=no(i,t.items[i],n,o);if(typeof s=="number")i=s-1;else{if(s===ot)return ot;s===Ht&&(t.items.splice(i,1),i-=1)}}}else if(be(t)){o=Object.freeze(o.concat(t));let i=no("key",t.key,n,o);if(i===ot)return ot;i===Ht&&(t.key=null);let s=no("value",t.value,n,o);if(s===ot)return ot;s===Ht&&(t.value=null)}}return r}async function fi(e,t){let n=Nc(t);Lt(e)?await oo(null,e.contents,n,Object.freeze([e]))===Ht&&(e.contents=null):await oo(null,e,n,Object.freeze([]))}fi.BREAK=ot;fi.SKIP=Sc;fi.REMOVE=Ht;async function oo(e,t,n,o){let r=await _c(e,t,n,o);if(ve(r)||be(r))return Ec(e,o,r),oo(e,r,n,o);if(typeof r!="symbol"){if(Ne(t)){o=Object.freeze(o.concat(t));for(let i=0;i<t.items.length;++i){let s=await oo(i,t.items[i],n,o);if(typeof s=="number")i=s-1;else{if(s===ot)return ot;s===Ht&&(t.items.splice(i,1),i-=1)}}}else if(be(t)){o=Object.freeze(o.concat(t));let i=await oo("key",t.key,n,o);if(i===ot)return ot;i===Ht&&(t.key=null);let s=await oo("value",t.value,n,o);if(s===ot)return ot;s===Ht&&(t.value=null)}}return r}function Nc(e){return typeof e=="object"&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function _c(e,t,n,o){if(typeof n=="function")return n(e,t,o);if(Nt(t))return n.Map?.(e,t,o);if(_t(t))return n.Seq?.(e,t,o);if(be(t))return n.Pair?.(e,t,o);if(we(t))return n.Scalar?.(e,t,o);if(St(t))return n.Alias?.(e,t,o)}function Ec(e,t,n){let o=t[t.length-1];if(Ne(o))o.items[e]=n;else if(be(o))e==="key"?o.key=n:o.value=n;else if(Lt(o))o.contents=n;else{let r=St(o)?"alias":"scalar";throw new Error(`Cannot replace node with ${r} parent`)}}var Wm={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},Xm=e=>e.replace(/[!,[\]{}]/g,t=>Wm[t]),zt=class e{constructor(t,n){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,t),this.tags=Object.assign({},e.defaultTags,n)}clone(){let t=new e(this.yaml,this.tags);return t.docStart=this.docStart,t}atDocument(){let t=new e(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},e.defaultTags);break}return t}add(t,n){this.atNextDocument&&(this.yaml={explicit:e.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},e.defaultTags),this.atNextDocument=!1);let o=t.trim().split(/[ \t]+/),r=o.shift();switch(r){case"%TAG":{if(o.length!==2&&(n(0,"%TAG directive should contain exactly two parts"),o.length<2))return!1;let[i,s]=o;return this.tags[i]=s,!0}case"%YAML":{if(this.yaml.explicit=!0,o.length!==1)return n(0,"%YAML directive should contain exactly one part"),!1;let[i]=o;if(i==="1.1"||i==="1.2")return this.yaml.version=i,!0;{let s=/^\d+\.\d+$/.test(i);return n(6,`Unsupported YAML version ${i}`,s),!1}}default:return n(0,`Unknown directive ${r}`,!0),!1}}tagName(t,n){if(t==="!")return"!";if(t[0]!=="!")return n(`Not a valid tag: ${t}`),null;if(t[1]==="<"){let s=t.slice(2,-1);return s==="!"||s==="!!"?(n(`Verbatim tags aren't resolved, so ${t} is invalid.`),null):(t[t.length-1]!==">"&&n("Verbatim tags must end with a >"),s)}let[,o,r]=t.match(/^(.*!)([^!]*)$/s);r||n(`The ${t} tag has no suffix`);let i=this.tags[o];if(i)try{return i+decodeURIComponent(r)}catch(s){return n(String(s)),null}return o==="!"?t:(n(`Could not resolve tag: ${t}`),null)}tagString(t){for(let[n,o]of Object.entries(this.tags))if(t.startsWith(o))return n+Xm(t.substring(o.length));return t[0]==="!"?t:`!<${t}>`}toString(t){let n=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],o=Object.entries(this.tags),r;if(t&&o.length>0&&ve(t.contents)){let i={};Vt(t.contents,(s,a)=>{ve(a)&&a.tag&&(i[a.tag]=!0)}),r=Object.keys(i)}else r=[];for(let[i,s]of o)i==="!!"&&s==="tag:yaml.org,2002:"||(!t||r.some(a=>a.startsWith(s)))&&n.push(`%TAG ${i} ${s}`);return n.join(`
`)}};zt.defaultYaml={explicit:!1,version:"1.2"};zt.defaultTags={"!!":"tag:yaml.org,2002:"};function pi(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let n=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw new Error(n)}return!0}function pa(e){let t=new Set;return Vt(e,{Value(n,o){o.anchor&&t.add(o.anchor)}}),t}function ma(e,t){for(let n=1;;++n){let o=`${e}${n}`;if(!t.has(o))return o}}function Cc(e,t){let n=[],o=new Map,r=null;return{onAnchor:i=>{n.push(i),r??(r=pa(e));let s=ma(t,r);return r.add(s),s},setAnchors:()=>{for(let i of n){let s=o.get(i);if(typeof s=="object"&&s.anchor&&(we(s.node)||Ne(s.node)))s.node.anchor=s.anchor;else{let a=new Error("Failed to resolve repeated object (this should not happen)");throw a.source=i,a}}},sourceObjects:o}}function ln(e,t,n,o){if(o&&typeof o=="object")if(Array.isArray(o))for(let r=0,i=o.length;r<i;++r){let s=o[r],a=ln(e,o,String(r),s);a===void 0?delete o[r]:a!==s&&(o[r]=a)}else if(o instanceof Map)for(let r of Array.from(o.keys())){let i=o.get(r),s=ln(e,o,r,i);s===void 0?o.delete(r):s!==i&&o.set(r,s)}else if(o instanceof Set)for(let r of Array.from(o)){let i=ln(e,o,r,r);i===void 0?o.delete(r):i!==r&&(o.delete(r),o.add(i))}else for(let[r,i]of Object.entries(o)){let s=ln(e,o,r,i);s===void 0?delete o[r]:s!==i&&(o[r]=s)}return e.call(t,n,o)}function je(e,t,n){if(Array.isArray(e))return e.map((o,r)=>je(o,String(r),n));if(e&&typeof e.toJSON=="function"){if(!n||!di(e))return e.toJSON(t,n);let o={aliasCount:0,count:1,res:void 0};n.anchors.set(e,o),n.onCreate=i=>{o.res=i,delete n.onCreate};let r=e.toJSON(t,n);return n.onCreate&&n.onCreate(r),r}return typeof e=="bigint"&&!n?.keep?Number(e):e}var cn=class{constructor(t){Object.defineProperty(this,tt,{value:t})}clone(){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(t.range=this.range.slice()),t}toJS(t,{mapAsMap:n,maxAliasCount:o,onAnchor:r,reviver:i}={}){if(!Lt(t))throw new TypeError("A document argument is required");let s={anchors:new Map,doc:t,keep:!0,mapAsMap:n===!0,mapKeyWarned:!1,maxAliasCount:typeof o=="number"?o:100},a=je(this,"",s);if(typeof r=="function")for(let{count:l,res:u}of s.anchors.values())r(u,l);return typeof i=="function"?ln(i,{"":a},"",a):a}};var Gt=class extends cn{constructor(t){super(ci),this.source=t,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(t,n){if(n?.maxAliasCount===0)throw new ReferenceError("Alias resolution is disabled");let o;n?.aliasResolveCache?o=n.aliasResolveCache:(o=[],Vt(t,{Node:(i,s)=>{(St(s)||di(s))&&o.push(s)}}),n&&(n.aliasResolveCache=o));let r;for(let i of o){if(i===this)break;i.anchor===this.source&&(r=i)}if(r&&n){let{anchors:i,doc:s,maxAliasCount:a}=n,l=i.get(r);if(l||(je(r,null,n),l=i.get(r)),l?.res===void 0){let u="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(u)}if(a>=0&&(l.count+=1,l.aliasCount===0&&(l.aliasCount=mi(s,r,i)),l.count*l.aliasCount>a)){let u="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(u)}}return r}toJSON(t,n){if(!n)return{source:this.source};let o=this.resolve(n.doc,n);if(!o){let r=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(r)}return n.anchors.get(o).res}toString(t,n,o){let r=`*${this.source}`;if(t){if(pi(this.source),t.options.verifyAliasOrder&&!t.anchors.has(this.source)){let i=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(i)}if(t.implicitKey)return`${r} `}return r}};function mi(e,t,n){if(St(t)){let o=t.resolve(e),r=n&&o&&n.get(o);return r?r.count*r.aliasCount:0}else if(Ne(t)){let o=0;for(let r of t.items){let i=mi(e,r,n);i>o&&(o=i)}return o}else if(be(t)){let o=mi(e,t.key,n),r=mi(e,t.value,n);return Math.max(o,r)}return 1}var hi=e=>!e||typeof e!="function"&&typeof e!="object",ne=class extends cn{constructor(t){super(at),this.value=t}toJSON(t,n){return n?.keep?this.value:je(this.value,t,n)}toString(){return String(this.value)}};ne.BLOCK_FOLDED="BLOCK_FOLDED";ne.BLOCK_LITERAL="BLOCK_LITERAL";ne.PLAIN="PLAIN";ne.QUOTE_DOUBLE="QUOTE_DOUBLE";ne.QUOTE_SINGLE="QUOTE_SINGLE";var Jm="tag:yaml.org,2002:";function Gm(e,t,n){if(t){let o=n.filter(i=>i.tag===t),r=o.find(i=>!i.format)??o[0];if(!r)throw new Error(`Tag ${t} not found`);return r}return n.find(o=>o.identify?.(e)&&!o.format)}function Zt(e,t,n){if(Lt(e)&&(e=e.contents),ve(e))return e;if(be(e)){let m=n.schema[kt].createNode?.(n.schema,null,n);return m.items.push(e),m}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<"u"&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:o,onAnchor:r,onTagObj:i,schema:s,sourceObjects:a}=n,l;if(o&&e&&typeof e=="object"){if(l=a.get(e),l)return l.anchor??(l.anchor=r(e)),new Gt(l.anchor);l={anchor:null,node:null},a.set(e,l)}t?.startsWith("!!")&&(t=Jm+t.slice(2));let u=Gm(e,t,s.tags);if(!u){if(e&&typeof e.toJSON=="function"&&(e=e.toJSON()),!e||typeof e!="object"){let m=new ne(e);return l&&(l.node=m),m}u=e instanceof Map?s[kt]:Symbol.iterator in Object(e)?s[Jt]:s[kt]}i&&(i(u),delete n.onTagObj);let p=u?.createNode?u.createNode(n.schema,e,n):typeof u?.nodeClass?.from=="function"?u.nodeClass.from(n.schema,e,n):new ne(e);return t?p.tag=t:u.default||(p.tag=u.tag),l&&(l.node=p),p}function Zo(e,t,n){let o=n;for(let r=t.length-1;r>=0;--r){let i=t[r];if(typeof i=="number"&&Number.isInteger(i)&&i>=0){let s=[];s[i]=o,o=s}else o=new Map([[i,o]])}return Zt(o,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:e,sourceObjects:new Map})}var io=e=>e==null||typeof e=="object"&&!!e[Symbol.iterator]().next().done,ro=class extends cn{constructor(t,n){super(t),Object.defineProperty(this,"schema",{value:n,configurable:!0,enumerable:!1,writable:!0})}clone(t){let n=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return t&&(n.schema=t),n.items=n.items.map(o=>ve(o)||be(o)?o.clone(t):o),this.range&&(n.range=this.range.slice()),n}addIn(t,n){if(io(t))this.add(n);else{let[o,...r]=t,i=this.get(o,!0);if(Ne(i))i.addIn(r,n);else if(i===void 0&&this.schema)this.set(o,Zo(this.schema,r,n));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}deleteIn(t){let[n,...o]=t;if(o.length===0)return this.delete(n);let r=this.get(n,!0);if(Ne(r))return r.deleteIn(o);throw new Error(`Expected YAML collection at ${n}. Remaining path: ${o}`)}getIn(t,n){let[o,...r]=t,i=this.get(o,!0);return r.length===0?!n&&we(i)?i.value:i:Ne(i)?i.getIn(r,n):void 0}hasAllNullValues(t){return this.items.every(n=>{if(!be(n))return!1;let o=n.value;return o==null||t&&we(o)&&o.value==null&&!o.commentBefore&&!o.comment&&!o.tag})}hasIn(t){let[n,...o]=t;if(o.length===0)return this.has(n);let r=this.get(n,!0);return Ne(r)?r.hasIn(o):!1}setIn(t,n){let[o,...r]=t;if(r.length===0)this.set(o,n);else{let i=this.get(o,!0);if(Ne(i))i.setIn(r,n);else if(i===void 0&&this.schema)this.set(o,Zo(this.schema,r,n));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}};var Mc=e=>e.replace(/^(?!$)(?: $)?/gm,"#");function ft(e,t){return/^\n+$/.test(e)?e.substring(1):t?e.replace(/^(?! *$)/gm,t):e}var Bt=(e,t,n)=>e.endsWith(`
`)?ft(n,t):n.includes(`
`)?`
`+ft(n,t):(e.endsWith(" ")?"":" ")+n;var ha="flow",gi="block",Qo="quoted";function er(e,t,n="flow",{indentAtStart:o,lineWidth:r=80,minContentWidth:i=20,onFold:s,onOverflow:a}={}){if(!r||r<0)return e;r<i&&(i=0);let l=Math.max(1+i,1+r-t.length);if(e.length<=l)return e;let u=[],p={},m=r-t.length;typeof o=="number"&&(o>r-Math.max(2,i)?u.push(0):m=r-o);let f,g,y=!1,h=-1,w=-1,b=-1;n===gi&&(h=Tc(e,h,t.length),h!==-1&&(m=h+l));for(let v;v=e[h+=1];){if(n===Qo&&v==="\\"){switch(w=h,e[h+1]){case"x":h+=3;break;case"u":h+=5;break;case"U":h+=9;break;default:h+=1}b=h}if(v===`
`)n===gi&&(h=Tc(e,h,t.length)),m=h+t.length+l,f=void 0;else{if(v===" "&&g&&g!==" "&&g!==`
`&&g!=="	"){let x=e[h+1];x&&x!==" "&&x!==`
`&&x!=="	"&&(f=h)}if(h>=m)if(f)u.push(f),m=f+l,f=void 0;else if(n===Qo){for(;g===" "||g==="	";)g=v,v=e[h+=1],y=!0;let x=h>b+1?h-2:w-1;if(p[x])return e;u.push(x),p[x]=!0,m=x+l,f=void 0}else y=!0}g=v}if(y&&a&&a(),u.length===0)return e;s&&s();let N=e.slice(0,u[0]);for(let v=0;v<u.length;++v){let x=u[v],S=u[v+1]||e.length;x===0?N=`
${t}${e.slice(0,S)}`:(n===Qo&&p[x]&&(N+=`${e[x]}\\`),N+=`
${t}${e.slice(x+1,S)}`)}return N}function Tc(e,t,n){let o=t,r=t+1,i=e[r];for(;i===" "||i==="	";)if(t<r+n)i=e[++t];else{do i=e[++t];while(i&&i!==`
`);o=t,r=t+1,i=e[r]}return o}var yi=(e,t)=>({indentAtStart:t?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),bi=e=>/^(%|---|\.\.\.)/m.test(e);function Zm(e,t,n){if(!t||t<0)return!1;let o=t-n,r=e.length;if(r<=o)return!1;for(let i=0,s=0;i<r;++i)if(e[i]===`
`){if(i-s>o)return!0;if(s=i+1,r-s<=o)return!1}return!0}function tr(e,t){let n=JSON.stringify(e);if(t.options.doubleQuotedAsJSON)return n;let{implicitKey:o}=t,r=t.options.doubleQuotedMinMultiLineLength,i=t.indent||(bi(e)?"  ":""),s="",a=0;for(let l=0,u=n[l];u;u=n[++l])if(u===" "&&n[l+1]==="\\"&&n[l+2]==="n"&&(s+=n.slice(a,l)+"\\ ",l+=1,a=l,u="\\"),u==="\\")switch(n[l+1]){case"u":{s+=n.slice(a,l);let p=n.substr(l+2,4);switch(p){case"0000":s+="\\0";break;case"0007":s+="\\a";break;case"000b":s+="\\v";break;case"001b":s+="\\e";break;case"0085":s+="\\N";break;case"00a0":s+="\\_";break;case"2028":s+="\\L";break;case"2029":s+="\\P";break;default:p.substr(0,2)==="00"?s+="\\x"+p.substr(2):s+=n.substr(l,6)}l+=5,a=l+1}break;case"n":if(o||n[l+2]==='"'||n.length<r)l+=1;else{for(s+=n.slice(a,l)+`

`;n[l+2]==="\\"&&n[l+3]==="n"&&n[l+4]!=='"';)s+=`
`,l+=2;s+=i,n[l+2]===" "&&(s+="\\"),l+=1,a=l+1}break;default:l+=1}return s=a?s+n.slice(a):n,o?s:er(s,i,Qo,yi(t,!1))}function ga(e,t){if(t.options.singleQuote===!1||t.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return tr(e,t);let n=t.indent||(bi(e)?"  ":""),o="'"+e.replace(/'/g,"''").replace(/\n+/g,`$&
${n}`)+"'";return t.implicitKey?o:er(o,n,ha,yi(t,!1))}function so(e,t){let{singleQuote:n}=t.options,o;if(n===!1)o=tr;else{let r=e.includes('"'),i=e.includes("'");r&&!i?o=ga:i&&!r?o=tr:o=n?ga:tr}return o(e,t)}var wa;try{wa=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{wa=/\n+(?!\n|$)/g}function wi({comment:e,type:t,value:n},o,r,i){let{blockQuote:s,commentString:a,lineWidth:l}=o.options;if(!s||/\n[\t ]+$/.test(n))return so(n,o);let u=o.indent||(o.forceBlockIndent||bi(n)?"  ":""),p=s==="literal"?!0:s==="folded"||t===ne.BLOCK_FOLDED?!1:t===ne.BLOCK_LITERAL?!0:!Zm(n,l,u.length);if(!n)return p?`|
`:`>
`;let m,f;for(f=n.length;f>0;--f){let S=n[f-1];if(S!==`
`&&S!=="	"&&S!==" ")break}let g=n.substring(f),y=g.indexOf(`
`);y===-1?m="-":n===g||y!==g.length-1?(m="+",i&&i()):m="",g&&(n=n.slice(0,-g.length),g[g.length-1]===`
`&&(g=g.slice(0,-1)),g=g.replace(wa,`$&${u}`));let h=!1,w,b=-1;for(w=0;w<n.length;++w){let S=n[w];if(S===" ")h=!0;else if(S===`
`)b=w;else break}let N=n.substring(0,b<w?b+1:w);N&&(n=n.substring(N.length),N=N.replace(/\n+/g,`$&${u}`));let x=(h?u?"2":"1":"")+m;if(e&&(x+=" "+a(e.replace(/ ?[\r\n]+/g," ")),r&&r()),!p){let S=n.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${u}`),E=!1,T=yi(o,!0);s!=="folded"&&t!==ne.BLOCK_FOLDED&&(T.onOverflow=()=>{E=!0});let M=er(`${N}${S}${g}`,u,gi,T);if(!E)return`>${x}
${u}${M}`}return n=n.replace(/\n+/g,`$&${u}`),`|${x}
${u}${N}${n}${g}`}function Qm(e,t,n,o){let{type:r,value:i}=e,{actualString:s,implicitKey:a,indent:l,indentStep:u,inFlow:p}=t;if(a&&i.includes(`
`)||p&&/[[\]{},]/.test(i))return so(i,t);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(i))return a||p||!i.includes(`
`)?so(i,t):wi(e,t,n,o);if(!a&&!p&&r!==ne.PLAIN&&i.includes(`
`))return wi(e,t,n,o);if(bi(i)){if(l==="")return t.forceBlockIndent=!0,wi(e,t,n,o);if(a&&l===u)return so(i,t)}let m=i.replace(/\n+/g,`$&
${l}`);if(s){let f=h=>h.default&&h.tag!=="tag:yaml.org,2002:str"&&h.test?.test(m),{compat:g,tags:y}=t.doc.schema;if(y.some(f)||g?.some(f))return so(i,t)}return a?m:er(m,l,ha,yi(t,!1))}function An(e,t,n,o){let{implicitKey:r,inFlow:i}=t,s=typeof e.value=="string"?e:Object.assign({},e,{value:String(e.value)}),{type:a}=e;a!==ne.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(s.value)&&(a=ne.QUOTE_DOUBLE);let l=p=>{switch(p){case ne.BLOCK_FOLDED:case ne.BLOCK_LITERAL:return r||i?so(s.value,t):wi(s,t,n,o);case ne.QUOTE_DOUBLE:return tr(s.value,t);case ne.QUOTE_SINGLE:return ga(s.value,t);case ne.PLAIN:return Qm(s,t,n,o);default:return null}},u=l(a);if(u===null){let{defaultKeyType:p,defaultStringType:m}=t.options,f=r&&p||m;if(u=l(f),u===null)throw new Error(`Unsupported default string type ${f}`)}return u}function vi(e,t){let n=Object.assign({blockQuote:!0,commentString:Mc,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},e.schema.toStringOptions,t),o;switch(n.collectionStyle){case"block":o=!1;break;case"flow":o=!0;break;default:o=null}return{anchors:new Set,doc:e,flowCollectionPadding:n.flowCollectionPadding?" ":"",indent:"",indentStep:typeof n.indent=="number"?" ".repeat(n.indent):"  ",inFlow:o,options:n}}function eh(e,t){if(t.tag){let r=e.filter(i=>i.tag===t.tag);if(r.length>0)return r.find(i=>i.format===t.format)??r[0]}let n,o;if(we(t)){o=t.value;let r=e.filter(i=>i.identify?.(o));if(r.length>1){let i=r.filter(s=>s.test);i.length>0&&(r=i)}n=r.find(i=>i.format===t.format)??r.find(i=>!i.format)}else o=t,n=e.find(r=>r.nodeClass&&o instanceof r.nodeClass);if(!n){let r=o?.constructor?.name??(o===null?"null":typeof o);throw new Error(`Tag not resolved for ${r} value`)}return n}function th(e,t,{anchors:n,doc:o}){if(!o.directives)return"";let r=[],i=(we(e)||Ne(e))&&e.anchor;i&&pi(i)&&(n.add(i),r.push(`&${i}`));let s=e.tag??(t.default?null:t.tag);return s&&r.push(o.directives.tagString(s)),r.join(" ")}function Qt(e,t,n,o){if(be(e))return e.toString(t,n,o);if(St(e)){if(t.doc.directives)return e.toString(t);if(t.resolvedAliases?.has(e))throw new TypeError("Cannot stringify circular structure without alias nodes");t.resolvedAliases?t.resolvedAliases.add(e):t.resolvedAliases=new Set([e]),e=e.resolve(t.doc)}let r,i=ve(e)?e:t.doc.createNode(e,{onTagObj:l=>r=l});r??(r=eh(t.doc.schema.tags,i));let s=th(i,r,t);s.length>0&&(t.indentAtStart=(t.indentAtStart??0)+s.length+1);let a=typeof r.stringify=="function"?r.stringify(i,t,n,o):we(i)?An(i,t,n,o):i.toString(t,n,o);return s?we(i)||a[0]==="{"||a[0]==="["?`${s} ${a}`:`${s}
${t.indent}${a}`:a}function Ac({key:e,value:t},n,o,r){let{allNullValues:i,doc:s,indent:a,indentStep:l,options:{commentString:u,indentSeq:p,simpleKeys:m}}=n,f=ve(e)&&e.comment||null;if(m){if(f)throw new Error("With simple keys, key nodes cannot have comments");if(Ne(e)||!ve(e)&&typeof e=="object"){let T="With simple keys, collection cannot be used as a key value";throw new Error(T)}}let g=!m&&(!e||f&&t==null&&!n.inFlow||Ne(e)||(we(e)?e.type===ne.BLOCK_FOLDED||e.type===ne.BLOCK_LITERAL:typeof e=="object"));n=Object.assign({},n,{allNullValues:!1,implicitKey:!g&&(m||!i),indent:a+l});let y=!1,h=!1,w=Qt(e,n,()=>y=!0,()=>h=!0);if(!g&&!n.inFlow&&w.length>1024){if(m)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");g=!0}if(n.inFlow){if(i||t==null)return y&&o&&o(),w===""?"?":g?`? ${w}`:w}else if(i&&!m||t==null&&g)return w=`? ${w}`,f&&!y?w+=Bt(w,n.indent,u(f)):h&&r&&r(),w;y&&(f=null),g?(f&&(w+=Bt(w,n.indent,u(f))),w=`? ${w}
${a}:`):(w=`${w}:`,f&&(w+=Bt(w,n.indent,u(f))));let b,N,v;ve(t)?(b=!!t.spaceBefore,N=t.commentBefore,v=t.comment):(b=!1,N=null,v=null,t&&typeof t=="object"&&(t=s.createNode(t))),n.implicitKey=!1,!g&&!f&&we(t)&&(n.indentAtStart=w.length+1),h=!1,!p&&l.length>=2&&!n.inFlow&&!g&&_t(t)&&!t.flow&&!t.tag&&!t.anchor&&(n.indent=n.indent.substring(2));let x=!1,S=Qt(t,n,()=>x=!0,()=>h=!0),E=" ";if(f||b||N){if(E=b?`
`:"",N){let T=u(N);E+=`
${ft(T,n.indent)}`}S===""&&!n.inFlow?E===`
`&&v&&(E=`

`):E+=`
${n.indent}`}else if(!g&&Ne(t)){let T=S[0],M=S.indexOf(`
`),D=M!==-1,U=n.inFlow??t.flow??t.items.length===0;if(D||!U){let H=!1;if(D&&(T==="&"||T==="!")){let q=S.indexOf(" ");T==="&"&&q!==-1&&q<M&&S[q+1]==="!"&&(q=S.indexOf(" ",q+1)),(q===-1||M<q)&&(H=!0)}H||(E=`
${n.indent}`)}}else(S===""||S[0]===`
`)&&(E="");return w+=E+S,n.inFlow?x&&o&&o():v&&!x?w+=Bt(w,n.indent,u(v)):h&&r&&r(),w}function xi(e,t){(e==="debug"||e==="warn")&&console.warn(t)}var ki="<<",Et={identify:e=>e===ki||typeof e=="symbol"&&e.description===ki,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new ne(Symbol(ki)),{addToJSMap:ba}),stringify:()=>ki},Ic=(e,t)=>(Et.identify(t)||we(t)&&(!t.type||t.type===ne.PLAIN)&&Et.identify(t.value))&&e?.doc.schema.tags.some(n=>n.tag===Et.tag&&n.default);function ba(e,t,n){let o=Oc(e,n);if(_t(o))for(let r of o.items)ya(e,t,r);else if(Array.isArray(o))for(let r of o)ya(e,t,r);else ya(e,t,o)}function ya(e,t,n){let o=Oc(e,n);if(!Nt(o))throw new Error("Merge sources must be maps or map aliases");let r=o.toJSON(null,e,Map);for(let[i,s]of r)t instanceof Map?t.has(i)||t.set(i,s):t instanceof Set?t.add(i):Object.prototype.hasOwnProperty.call(t,i)||Object.defineProperty(t,i,{value:s,writable:!0,enumerable:!0,configurable:!0});return t}function Oc(e,t){return e&&St(t)?t.resolve(e.doc,e):t}function Si(e,t,{key:n,value:o}){if(ve(n)&&n.addToJSMap)n.addToJSMap(e,t,o);else if(Ic(e,n))ba(e,t,o);else{let r=je(n,"",e);if(t instanceof Map)t.set(r,je(o,r,e));else if(t instanceof Set)t.add(r);else{let i=nh(n,r,e),s=je(o,i,e);i in t?Object.defineProperty(t,i,{value:s,writable:!0,enumerable:!0,configurable:!0}):t[i]=s}}return t}function nh(e,t,n){if(t===null)return"";if(typeof t!="object")return String(t);if(ve(e)&&n?.doc){let o=vi(n.doc,{});o.anchors=new Set;for(let i of n.anchors.keys())o.anchors.add(i.anchor);o.inFlow=!0,o.inStringifyKey=!0;let r=e.toString(o);if(!n.mapKeyWarned){let i=JSON.stringify(r);i.length>40&&(i=i.substring(0,36)+'..."'),xi(n.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${i}. Set mapAsMap: true to use object keys.`),n.mapKeyWarned=!0}return r}return JSON.stringify(t)}function ao(e,t,n){let o=Zt(e,void 0,n),r=Zt(t,void 0,n);return new Pe(o,r)}var Pe=class e{constructor(t,n=null){Object.defineProperty(this,tt,{value:fa}),this.key=t,this.value=n}clone(t){let{key:n,value:o}=this;return ve(n)&&(n=n.clone(t)),ve(o)&&(o=o.clone(t)),new e(n,o)}toJSON(t,n){let o=n?.mapAsMap?new Map:{};return Si(n,o,this)}toString(t,n,o){return t?.doc?Ac(this,t,n,o):JSON.stringify(this)}};function _i(e,t,n){return(t.inFlow??e.flow?rh:oh)(e,t,n)}function oh({comment:e,items:t},n,{blockItemPrefix:o,flowChars:r,itemIndent:i,onChompKeep:s,onComment:a}){let{indent:l,options:{commentString:u}}=n,p=Object.assign({},n,{indent:i,type:null}),m=!1,f=[];for(let y=0;y<t.length;++y){let h=t[y],w=null;if(ve(h))!m&&h.spaceBefore&&f.push(""),Ni(n,f,h.commentBefore,m),h.comment&&(w=h.comment);else if(be(h)){let N=ve(h.key)?h.key:null;N&&(!m&&N.spaceBefore&&f.push(""),Ni(n,f,N.commentBefore,m))}m=!1;let b=Qt(h,p,()=>w=null,()=>m=!0);w&&(b+=Bt(b,i,u(w))),m&&w&&(m=!1),f.push(o+b)}let g;if(f.length===0)g=r.start+r.end;else{g=f[0];for(let y=1;y<f.length;++y){let h=f[y];g+=h?`
${l}${h}`:`
`}}return e?(g+=`
`+ft(u(e),l),a&&a()):m&&s&&s(),g}function rh({items:e},t,{flowChars:n,itemIndent:o}){let{indent:r,indentStep:i,flowCollectionPadding:s,options:{commentString:a}}=t;o+=i;let l=Object.assign({},t,{indent:o,inFlow:!0,type:null}),u=!1,p=0,m=[];for(let y=0;y<e.length;++y){let h=e[y],w=null;if(ve(h))h.spaceBefore&&m.push(""),Ni(t,m,h.commentBefore,!1),h.comment&&(w=h.comment);else if(be(h)){let N=ve(h.key)?h.key:null;N&&(N.spaceBefore&&m.push(""),Ni(t,m,N.commentBefore,!1),N.comment&&(u=!0));let v=ve(h.value)?h.value:null;v?(v.comment&&(w=v.comment),v.commentBefore&&(u=!0)):h.value==null&&N?.comment&&(w=N.comment)}w&&(u=!0);let b=Qt(h,l,()=>w=null);u||(u=m.length>p||b.includes(`
`)),y<e.length-1?b+=",":t.options.trailingComma&&(t.options.lineWidth>0&&(u||(u=m.reduce((N,v)=>N+v.length+2,2)+(b.length+2)>t.options.lineWidth)),u&&(b+=",")),w&&(b+=Bt(b,o,a(w))),m.push(b),p=m.length}let{start:f,end:g}=n;if(m.length===0)return f+g;if(!u){let y=m.reduce((h,w)=>h+w.length+2,2);u=t.options.lineWidth>0&&y>t.options.lineWidth}if(u){let y=f;for(let h of m)y+=h?`
${i}${r}${h}`:`
`;return`${y}
${r}${g}`}else return`${f}${s}${m.join(" ")}${s}${g}`}function Ni({indent:e,options:{commentString:t}},n,o,r){if(o&&r&&(o=o.replace(/^\n+/,"")),o){let i=ft(t(o),e);n.push(i.trimStart())}}function un(e,t){let n=we(t)?t.value:t;for(let o of e)if(be(o)&&(o.key===t||o.key===n||we(o.key)&&o.key.value===n))return o}var He=class extends ro{static get tagName(){return"tag:yaml.org,2002:map"}constructor(t){super(kt,t),this.items=[]}static from(t,n,o){let{keepUndefined:r,replacer:i}=o,s=new this(t),a=(l,u)=>{if(typeof i=="function")u=i.call(n,l,u);else if(Array.isArray(i)&&!i.includes(l))return;(u!==void 0||r)&&s.items.push(ao(l,u,o))};if(n instanceof Map)for(let[l,u]of n)a(l,u);else if(n&&typeof n=="object")for(let l of Object.keys(n))a(l,n[l]);return typeof t.sortMapEntries=="function"&&s.items.sort(t.sortMapEntries),s}add(t,n){let o;be(t)?o=t:!t||typeof t!="object"||!("key"in t)?o=new Pe(t,t?.value):o=new Pe(t.key,t.value);let r=un(this.items,o.key),i=this.schema?.sortMapEntries;if(r){if(!n)throw new Error(`Key ${o.key} already set`);we(r.value)&&hi(o.value)?r.value.value=o.value:r.value=o.value}else if(i){let s=this.items.findIndex(a=>i(o,a)<0);s===-1?this.items.push(o):this.items.splice(s,0,o)}else this.items.push(o)}delete(t){let n=un(this.items,t);return n?this.items.splice(this.items.indexOf(n),1).length>0:!1}get(t,n){let r=un(this.items,t)?.value;return(!n&&we(r)?r.value:r)??void 0}has(t){return!!un(this.items,t)}set(t,n){this.add(new Pe(t,n),!0)}toJSON(t,n,o){let r=o?new o:n?.mapAsMap?new Map:{};n?.onCreate&&n.onCreate(r);for(let i of this.items)Si(n,r,i);return r}toString(t,n,o){if(!t)return JSON.stringify(this);for(let r of this.items)if(!be(r))throw new Error(`Map items must all be pairs; found ${JSON.stringify(r)} instead`);return!t.allNullValues&&this.hasAllNullValues(!1)&&(t=Object.assign({},t,{allNullValues:!0})),_i(this,t,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:t.indent||"",onChompKeep:o,onComment:n})}};var Ct={collection:"map",default:!0,nodeClass:He,tag:"tag:yaml.org,2002:map",resolve(e,t){return Nt(e)||t("Expected a mapping for this tag"),e},createNode:(e,t,n)=>He.from(e,t,n)};var Ge=class extends ro{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(t){super(Jt,t),this.items=[]}add(t){this.items.push(t)}delete(t){let n=Ei(t);return typeof n!="number"?!1:this.items.splice(n,1).length>0}get(t,n){let o=Ei(t);if(typeof o!="number")return;let r=this.items[o];return!n&&we(r)?r.value:r}has(t){let n=Ei(t);return typeof n=="number"&&n<this.items.length}set(t,n){let o=Ei(t);if(typeof o!="number")throw new Error(`Expected a valid index, not ${t}.`);let r=this.items[o];we(r)&&hi(n)?r.value=n:this.items[o]=n}toJSON(t,n){let o=[];n?.onCreate&&n.onCreate(o);let r=0;for(let i of this.items)o.push(je(i,String(r++),n));return o}toString(t,n,o){return t?_i(this,t,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(t.indent||"")+"  ",onChompKeep:o,onComment:n}):JSON.stringify(this)}static from(t,n,o){let{replacer:r}=o,i=new this(t);if(n&&Symbol.iterator in Object(n)){let s=0;for(let a of n){if(typeof r=="function"){let l=n instanceof Set?a:String(s++);a=r.call(n,l,a)}i.items.push(Zt(a,void 0,o))}}return i}};function Ei(e){let t=we(e)?e.value:e;return t&&typeof t=="string"&&(t=Number(t)),typeof t=="number"&&Number.isInteger(t)&&t>=0?t:null}var Mt={collection:"seq",default:!0,nodeClass:Ge,tag:"tag:yaml.org,2002:seq",resolve(e,t){return _t(e)||t("Expected a sequence for this tag"),e},createNode:(e,t,n)=>Ge.from(e,t,n)};var dn={identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify(e,t,n,o){return t=Object.assign({actualString:!0},t),An(e,t,n,o)}};var In={identify:e=>e==null,createNode:()=>new ne(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new ne(null),stringify:({source:e},t)=>typeof e=="string"&&In.test.test(e)?e:t.options.nullStr};var nr={identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new ne(e[0]==="t"||e[0]==="T"),stringify({source:e,value:t},n){if(e&&nr.test.test(e)){let o=e[0]==="t"||e[0]==="T";if(t===o)return e}return t?n.options.trueStr:n.options.falseStr}};function Ze({format:e,minFractionDigits:t,tag:n,value:o}){if(typeof o=="bigint")return String(o);let r=typeof o=="number"?o:Number(o);if(!isFinite(r))return isNaN(r)?".nan":r<0?"-.inf":".inf";let i=Object.is(o,-0)?"-0":JSON.stringify(o);if(!e&&t&&(!n||n==="tag:yaml.org,2002:float")&&/^-?\d/.test(i)&&!i.includes("e")){let s=i.indexOf(".");s<0&&(s=i.length,i+=".");let a=t-(i.length-s-1);for(;a-- >0;)i+="0"}return i}var Ci={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Ze},Mi={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():Ze(e)}},Ti={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let t=new ne(parseFloat(e)),n=e.indexOf(".");return n!==-1&&e[e.length-1]==="0"&&(t.minFractionDigits=e.length-n-1),t},stringify:Ze};var Ai=e=>typeof e=="bigint"||Number.isInteger(e),va=(e,t,n,{intAsBigInt:o})=>o?BigInt(e):parseInt(e.substring(t),n);function Dc(e,t,n){let{value:o}=e;return Ai(o)&&o>=0?n+o.toString(t):Ze(e)}var Ii={identify:e=>Ai(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(e,t,n)=>va(e,2,8,n),stringify:e=>Dc(e,8,"0o")},Oi={identify:Ai,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(e,t,n)=>va(e,0,10,n),stringify:Ze},Di={identify:e=>Ai(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(e,t,n)=>va(e,2,16,n),stringify:e=>Dc(e,16,"0x")};var Pc=[Ct,Mt,dn,In,nr,Ii,Oi,Di,Ci,Mi,Ti];function Rc(e){return typeof e=="bigint"||Number.isInteger(e)}var Pi=({value:e})=>JSON.stringify(e),ih=[{identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify:Pi},{identify:e=>e==null,createNode:()=>new ne(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:Pi},{identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:e=>e==="true",stringify:Pi},{identify:Rc,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,t,{intAsBigInt:n})=>n?BigInt(e):parseInt(e,10),stringify:({value:e})=>Rc(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:Pi}],sh={default:!0,tag:"",test:/^/,resolve(e,t){return t(`Unresolved plain scalar ${JSON.stringify(e)}`),e}},$c=[Ct,Mt].concat(ih,sh);var or={identify:e=>e instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(e,t){if(typeof atob=="function"){let n=atob(e.replace(/[\n\r]/g,"")),o=new Uint8Array(n.length);for(let r=0;r<n.length;++r)o[r]=n.charCodeAt(r);return o}else return t("This environment does not support reading binary tags; either Buffer or atob is required"),e},stringify({comment:e,type:t,value:n},o,r,i){if(!n)return"";let s=n,a;if(typeof btoa=="function"){let l="";for(let u=0;u<s.length;++u)l+=String.fromCharCode(s[u]);a=btoa(l)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(t??(t=ne.BLOCK_LITERAL),t!==ne.QUOTE_DOUBLE){let l=Math.max(o.options.lineWidth-o.indent.length,o.options.minContentWidth),u=Math.ceil(a.length/l),p=new Array(u);for(let m=0,f=0;m<u;++m,f+=l)p[m]=a.substr(f,l);a=p.join(t===ne.BLOCK_LITERAL?`
`:" ")}return An({comment:e,type:t,value:a},o,r,i)}};function xa(e,t){if(_t(e))for(let n=0;n<e.items.length;++n){let o=e.items[n];if(!be(o)){if(Nt(o)){o.items.length>1&&t("Each pair must have its own sequence indicator");let r=o.items[0]||new Pe(new ne(null));if(o.commentBefore&&(r.key.commentBefore=r.key.commentBefore?`${o.commentBefore}
${r.key.commentBefore}`:o.commentBefore),o.comment){let i=r.value??r.key;i.comment=i.comment?`${o.comment}
${i.comment}`:o.comment}o=r}e.items[n]=be(o)?o:new Pe(o)}}else t("Expected a sequence for this tag");return e}function ka(e,t,n){let{replacer:o}=n,r=new Ge(e);r.tag="tag:yaml.org,2002:pairs";let i=0;if(t&&Symbol.iterator in Object(t))for(let s of t){typeof o=="function"&&(s=o.call(t,String(i++),s));let a,l;if(Array.isArray(s))if(s.length===2)a=s[0],l=s[1];else throw new TypeError(`Expected [key, value] tuple: ${s}`);else if(s&&s instanceof Object){let u=Object.keys(s);if(u.length===1)a=u[0],l=s[a];else throw new TypeError(`Expected tuple with one key, not ${u.length} keys`)}else a=s;r.items.push(ao(a,l,n))}return r}var rr={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:xa,createNode:ka};var lo=class e extends Ge{constructor(){super(),this.add=He.prototype.add.bind(this),this.delete=He.prototype.delete.bind(this),this.get=He.prototype.get.bind(this),this.has=He.prototype.has.bind(this),this.set=He.prototype.set.bind(this),this.tag=e.tag}toJSON(t,n){if(!n)return super.toJSON(t);let o=new Map;n?.onCreate&&n.onCreate(o);for(let r of this.items){let i,s;if(be(r)?(i=je(r.key,"",n),s=je(r.value,i,n)):i=je(r,"",n),o.has(i))throw new Error("Ordered maps must not include duplicate keys");o.set(i,s)}return o}static from(t,n,o){let r=ka(t,n,o),i=new this;return i.items=r.items,i}};lo.tag="tag:yaml.org,2002:omap";var ir={collection:"seq",identify:e=>e instanceof Map,nodeClass:lo,default:!1,tag:"tag:yaml.org,2002:omap",resolve(e,t){let n=xa(e,t),o=[];for(let{key:r}of n.items)we(r)&&(o.includes(r.value)?t(`Ordered maps must not include duplicate keys: ${r.value}`):o.push(r.value));return Object.assign(new lo,n)},createNode:(e,t,n)=>lo.from(e,t,n)};function Lc({value:e,source:t},n){return t&&(e?Sa:Na).test.test(t)?t:e?n.options.trueStr:n.options.falseStr}var Sa={identify:e=>e===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new ne(!0),stringify:Lc},Na={identify:e=>e===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new ne(!1),stringify:Lc};var Hc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Ze},Vc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,"")),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():Ze(e)}},zc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let t=new ne(parseFloat(e.replace(/_/g,""))),n=e.indexOf(".");if(n!==-1){let o=e.substring(n+1).replace(/_/g,"");o[o.length-1]==="0"&&(t.minFractionDigits=o.length)}return t},stringify:Ze};var sr=e=>typeof e=="bigint"||Number.isInteger(e);function Ri(e,t,n,{intAsBigInt:o}){let r=e[0];if((r==="-"||r==="+")&&(t+=1),e=e.substring(t).replace(/_/g,""),o){switch(n){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`;break}let s=BigInt(e);return r==="-"?BigInt(-1)*s:s}let i=parseInt(e,n);return r==="-"?-1*i:i}function _a(e,t,n){let{value:o}=e;if(sr(o)){let r=o.toString(t);return o<0?"-"+n+r.substr(1):n+r}return Ze(e)}var Bc={identify:sr,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(e,t,n)=>Ri(e,2,2,n),stringify:e=>_a(e,2,"0b")},jc={identify:sr,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(e,t,n)=>Ri(e,1,8,n),stringify:e=>_a(e,8,"0")},Fc={identify:sr,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,t,n)=>Ri(e,0,10,n),stringify:Ze},Kc={identify:sr,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,t,n)=>Ri(e,2,16,n),stringify:e=>_a(e,16,"0x")};var co=class e extends He{constructor(t){super(t),this.tag=e.tag}add(t){let n;be(t)?n=t:t&&typeof t=="object"&&"key"in t&&"value"in t&&t.value===null?n=new Pe(t.key,null):n=new Pe(t,null),un(this.items,n.key)||this.items.push(n)}get(t,n){let o=un(this.items,t);return!n&&be(o)?we(o.key)?o.key.value:o.key:o}set(t,n){if(typeof n!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`);let o=un(this.items,t);o&&!n?this.items.splice(this.items.indexOf(o),1):!o&&n&&this.items.push(new Pe(t))}toJSON(t,n){return super.toJSON(t,n,Set)}toString(t,n,o){if(!t)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},t,{allNullValues:!0}),n,o);throw new Error("Set items must all have null values")}static from(t,n,o){let{replacer:r}=o,i=new this(t);if(n&&Symbol.iterator in Object(n))for(let s of n)typeof r=="function"&&(s=r.call(n,s,s)),i.items.push(ao(s,null,o));return i}};co.tag="tag:yaml.org,2002:set";var ar={collection:"map",identify:e=>e instanceof Set,nodeClass:co,default:!1,tag:"tag:yaml.org,2002:set",createNode:(e,t,n)=>co.from(e,t,n),resolve(e,t){if(Nt(e)){if(e.hasAllNullValues(!0))return Object.assign(new co,e);t("Set items must all have null values")}else t("Expected a mapping for this tag");return e}};function Ea(e,t){let n=e[0],o=n==="-"||n==="+"?e.substring(1):e,r=s=>t?BigInt(s):Number(s),i=o.replace(/_/g,"").split(":").reduce((s,a)=>s*r(60)+r(a),r(0));return n==="-"?r(-1)*i:i}function qc(e){let{value:t}=e,n=s=>s;if(typeof t=="bigint")n=s=>BigInt(s);else if(isNaN(t)||!isFinite(t))return Ze(e);let o="";t<0&&(o="-",t*=n(-1));let r=n(60),i=[t%r];return t<60?i.unshift(0):(t=(t-i[0])/r,i.unshift(t%r),t>=60&&(t=(t-i[0])/r,i.unshift(t))),o+i.map(s=>String(s).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}var $i={identify:e=>typeof e=="bigint"||Number.isInteger(e),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,t,{intAsBigInt:n})=>Ea(e,n),stringify:qc},Li={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>Ea(e,!1),stringify:qc},uo={identify:e=>e instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(e){let t=e.match(uo.test);if(!t)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");let[,n,o,r,i,s,a]=t.map(Number),l=t[7]?Number((t[7]+"00").substr(1,3)):0,u=Date.UTC(n,o-1,r,i||0,s||0,a||0,l),p=t[8];if(p&&p!=="Z"){let m=Ea(p,!1);Math.abs(m)<30&&(m*=60),u-=6e4*m}return new Date(u)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,"")??""};var Ca=[Ct,Mt,dn,In,Sa,Na,Bc,jc,Fc,Kc,Hc,Vc,zc,or,Et,ir,rr,ar,$i,Li,uo];var Uc=new Map([["core",Pc],["failsafe",[Ct,Mt,dn]],["json",$c],["yaml11",Ca],["yaml-1.1",Ca]]),Yc={binary:or,bool:nr,float:Ti,floatExp:Mi,floatNaN:Ci,floatTime:Li,int:Oi,intHex:Di,intOct:Ii,intTime:$i,map:Ct,merge:Et,null:In,omap:ir,pairs:rr,seq:Mt,set:ar,timestamp:uo},Wc={"tag:yaml.org,2002:binary":or,"tag:yaml.org,2002:merge":Et,"tag:yaml.org,2002:omap":ir,"tag:yaml.org,2002:pairs":rr,"tag:yaml.org,2002:set":ar,"tag:yaml.org,2002:timestamp":uo};function Hi(e,t,n){let o=Uc.get(t);if(o&&!e)return n&&!o.includes(Et)?o.concat(Et):o.slice();let r=o;if(!r)if(Array.isArray(e))r=[];else{let i=Array.from(Uc.keys()).filter(s=>s!=="yaml11").map(s=>JSON.stringify(s)).join(", ");throw new Error(`Unknown schema "${t}"; use one of ${i} or define customTags array`)}if(Array.isArray(e))for(let i of e)r=r.concat(i);else typeof e=="function"&&(r=e(r.slice()));return n&&(r=r.concat(Et)),r.reduce((i,s)=>{let a=typeof s=="string"?Yc[s]:s;if(!a){let l=JSON.stringify(s),u=Object.keys(Yc).map(p=>JSON.stringify(p)).join(", ");throw new Error(`Unknown custom tag ${l}; use one of ${u}`)}return i.includes(a)||i.push(a),i},[])}var ah=(e,t)=>e.key<t.key?-1:e.key>t.key?1:0,lr=class e{constructor({compat:t,customTags:n,merge:o,resolveKnownTags:r,schema:i,sortMapEntries:s,toStringDefaults:a}){this.compat=Array.isArray(t)?Hi(t,"compat"):t?Hi(null,t):null,this.name=typeof i=="string"&&i||"core",this.knownTags=r?Wc:{},this.tags=Hi(n,this.name,o),this.toStringOptions=a??null,Object.defineProperty(this,kt,{value:Ct}),Object.defineProperty(this,at,{value:dn}),Object.defineProperty(this,Jt,{value:Mt}),this.sortMapEntries=typeof s=="function"?s:s===!0?ah:null}clone(){let t=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return t.tags=this.tags.slice(),t}};function Xc(e,t){let n=[],o=t.directives===!0;if(t.directives!==!1&&e.directives){let l=e.directives.toString(e);l?(n.push(l),o=!0):e.directives.docStart&&(o=!0)}o&&n.push("---");let r=vi(e,t),{commentString:i}=r.options;if(e.commentBefore){n.length!==1&&n.unshift("");let l=i(e.commentBefore);n.unshift(ft(l,""))}let s=!1,a=null;if(e.contents){if(ve(e.contents)){if(e.contents.spaceBefore&&o&&n.push(""),e.contents.commentBefore){let p=i(e.contents.commentBefore);n.push(ft(p,""))}r.forceBlockIndent=!!e.comment,a=e.contents.comment}let l=a?void 0:()=>s=!0,u=Qt(e.contents,r,()=>a=null,l);a&&(u+=Bt(u,"",i(a))),(u[0]==="|"||u[0]===">")&&n[n.length-1]==="---"?n[n.length-1]=`--- ${u}`:n.push(u)}else n.push(Qt(e.contents,r));if(e.directives?.docEnd)if(e.comment){let l=i(e.comment);l.includes(`
`)?(n.push("..."),n.push(ft(l,""))):n.push(`... ${l}`)}else n.push("...");else{let l=e.comment;l&&s&&(l=l.replace(/^\n+/,"")),l&&((!s||a)&&n[n.length-1]!==""&&n.push(""),n.push(ft(i(l),"")))}return n.join(`
`)+`
`}var fn=class e{constructor(t,n,o){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,tt,{value:ui});let r=null;typeof n=="function"||Array.isArray(n)?r=n:o===void 0&&n&&(o=n,n=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},o);this.options=i;let{version:s}=i;o?._directives?(this.directives=o._directives.atDocument(),this.directives.yaml.explicit&&(s=this.directives.yaml.version)):this.directives=new zt({version:s}),this.setSchema(s,o),this.contents=t===void 0?null:this.createNode(t,r,o)}clone(){let t=Object.create(e.prototype,{[tt]:{value:ui}});return t.commentBefore=this.commentBefore,t.comment=this.comment,t.errors=this.errors.slice(),t.warnings=this.warnings.slice(),t.options=Object.assign({},this.options),this.directives&&(t.directives=this.directives.clone()),t.schema=this.schema.clone(),t.contents=ve(this.contents)?this.contents.clone(t.schema):this.contents,this.range&&(t.range=this.range.slice()),t}add(t){fo(this.contents)&&this.contents.add(t)}addIn(t,n){fo(this.contents)&&this.contents.addIn(t,n)}createAlias(t,n){if(!t.anchor){let o=pa(this);t.anchor=!n||o.has(n)?ma(n||"a",o):n}return new Gt(t.anchor)}createNode(t,n,o){let r;if(typeof n=="function")t=n.call({"":t},"",t),r=n;else if(Array.isArray(n)){let w=N=>typeof N=="number"||N instanceof String||N instanceof Number,b=n.filter(w).map(String);b.length>0&&(n=n.concat(b)),r=n}else o===void 0&&n&&(o=n,n=void 0);let{aliasDuplicateObjects:i,anchorPrefix:s,flow:a,keepUndefined:l,onTagObj:u,tag:p}=o??{},{onAnchor:m,setAnchors:f,sourceObjects:g}=Cc(this,s||"a"),y={aliasDuplicateObjects:i??!0,keepUndefined:l??!1,onAnchor:m,onTagObj:u,replacer:r,schema:this.schema,sourceObjects:g},h=Zt(t,p,y);return a&&Ne(h)&&(h.flow=!0),f(),h}createPair(t,n,o={}){let r=this.createNode(t,null,o),i=this.createNode(n,null,o);return new Pe(r,i)}delete(t){return fo(this.contents)?this.contents.delete(t):!1}deleteIn(t){return io(t)?this.contents==null?!1:(this.contents=null,!0):fo(this.contents)?this.contents.deleteIn(t):!1}get(t,n){return Ne(this.contents)?this.contents.get(t,n):void 0}getIn(t,n){return io(t)?!n&&we(this.contents)?this.contents.value:this.contents:Ne(this.contents)?this.contents.getIn(t,n):void 0}has(t){return Ne(this.contents)?this.contents.has(t):!1}hasIn(t){return io(t)?this.contents!==void 0:Ne(this.contents)?this.contents.hasIn(t):!1}set(t,n){this.contents==null?this.contents=Zo(this.schema,[t],n):fo(this.contents)&&this.contents.set(t,n)}setIn(t,n){io(t)?this.contents=n:this.contents==null?this.contents=Zo(this.schema,Array.from(t),n):fo(this.contents)&&this.contents.setIn(t,n)}setSchema(t,n={}){typeof t=="number"&&(t=String(t));let o;switch(t){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new zt({version:"1.1"}),o={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=t:this.directives=new zt({version:t}),o={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,o=null;break;default:{let r=JSON.stringify(t);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${r}`)}}if(n.schema instanceof Object)this.schema=n.schema;else if(o)this.schema=new lr(Object.assign(o,n));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:t,jsonArg:n,mapAsMap:o,maxAliasCount:r,onAnchor:i,reviver:s}={}){let a={anchors:new Map,doc:this,keep:!t,mapAsMap:o===!0,mapKeyWarned:!1,maxAliasCount:typeof r=="number"?r:100},l=je(this.contents,n??"",a);if(typeof i=="function")for(let{count:u,res:p}of a.anchors.values())i(p,u);return typeof s=="function"?ln(s,{"":l},"",l):l}toJSON(t,n){return this.toJS({json:!0,jsonArg:t,mapAsMap:!1,onAnchor:n})}toString(t={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in t&&(!Number.isInteger(t.indent)||Number(t.indent)<=0)){let n=JSON.stringify(t.indent);throw new Error(`"indent" option must be a positive integer, not ${n}`)}return Xc(this,t)}};function fo(e){if(Ne(e))return!0;throw new Error("Expected a YAML collection as document contents")}var cr=class extends Error{constructor(t,n,o,r){super(),this.name=t,this.code=o,this.message=r,this.pos=n}},Tt=class extends cr{constructor(t,n,o){super("YAMLParseError",t,n,o)}},ur=class extends cr{constructor(t,n,o){super("YAMLWarning",t,n,o)}},Ma=(e,t)=>n=>{if(n.pos[0]===-1)return;n.linePos=n.pos.map(a=>t.linePos(a));let{line:o,col:r}=n.linePos[0];n.message+=` at line ${o}, column ${r}`;let i=r-1,s=e.substring(t.lineStarts[o-1],t.lineStarts[o]).replace(/[\n\r]+$/,"");if(i>=60&&s.length>80){let a=Math.min(i-39,s.length-79);s="\u2026"+s.substring(a),i-=a-1}if(s.length>80&&(s=s.substring(0,79)+"\u2026"),o>1&&/^ *$/.test(s.substring(0,i))){let a=e.substring(t.lineStarts[o-2],t.lineStarts[o-1]);a.length>80&&(a=a.substring(0,79)+`\u2026
`),s=a+s}if(/[^ ]/.test(s)){let a=1,l=n.linePos[1];l?.line===o&&l.col>r&&(a=Math.max(1,Math.min(l.col-r,80-i)));let u=" ".repeat(i)+"^".repeat(a);n.message+=`:

${s}
${u}
`}};function jt(e,{flow:t,indicator:n,next:o,offset:r,onError:i,parentIndent:s,startOnNewline:a}){let l=!1,u=a,p=a,m="",f="",g=!1,y=!1,h=null,w=null,b=null,N=null,v=null,x=null,S=null;for(let M of e)switch(y&&(M.type!=="space"&&M.type!=="newline"&&M.type!=="comma"&&i(M.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),y=!1),h&&(u&&M.type!=="comment"&&M.type!=="newline"&&i(h,"TAB_AS_INDENT","Tabs are not allowed as indentation"),h=null),M.type){case"space":!t&&(n!=="doc-start"||o?.type!=="flow-collection")&&M.source.includes("	")&&(h=M),p=!0;break;case"comment":{p||i(M,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let D=M.source.substring(1)||" ";m?m+=f+D:m=D,f="",u=!1;break}case"newline":u?m?m+=M.source:(!x||n!=="seq-item-ind")&&(l=!0):f+=M.source,u=!0,g=!0,(w||b)&&(N=M),p=!0;break;case"anchor":w&&i(M,"MULTIPLE_ANCHORS","A node can have at most one anchor"),M.source.endsWith(":")&&i(M.offset+M.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),w=M,S??(S=M.offset),u=!1,p=!1,y=!0;break;case"tag":{b&&i(M,"MULTIPLE_TAGS","A node can have at most one tag"),b=M,S??(S=M.offset),u=!1,p=!1,y=!0;break}case n:(w||b)&&i(M,"BAD_PROP_ORDER",`Anchors and tags must be after the ${M.source} indicator`),x&&i(M,"UNEXPECTED_TOKEN",`Unexpected ${M.source} in ${t??"collection"}`),x=M,u=n==="seq-item-ind"||n==="explicit-key-ind",p=!1;break;case"comma":if(t){v&&i(M,"UNEXPECTED_TOKEN",`Unexpected , in ${t}`),v=M,u=!1,p=!1;break}default:i(M,"UNEXPECTED_TOKEN",`Unexpected ${M.type} token`),u=!1,p=!1}let E=e[e.length-1],T=E?E.offset+E.source.length:r;return y&&o&&o.type!=="space"&&o.type!=="newline"&&o.type!=="comma"&&(o.type!=="scalar"||o.source!=="")&&i(o.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),h&&(u&&h.indent<=s||o?.type==="block-map"||o?.type==="block-seq")&&i(h,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:v,found:x,spaceBefore:l,comment:m,hasNewline:g,anchor:w,tag:b,newlineAfterProp:N,end:T,start:S??T}}function pn(e){if(!e)return null;switch(e.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(e.source.includes(`
`))return!0;if(e.end){for(let t of e.end)if(t.type==="newline")return!0}return!1;case"flow-collection":for(let t of e.items){for(let n of t.start)if(n.type==="newline")return!0;if(t.sep){for(let n of t.sep)if(n.type==="newline")return!0}if(pn(t.key)||pn(t.value))return!0}return!1;default:return!0}}function dr(e,t,n){if(t?.type==="flow-collection"){let o=t.end[0];o.indent===e&&(o.source==="]"||o.source==="}")&&pn(t)&&n(o,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function Vi(e,t,n){let{uniqueKeys:o}=e.options;if(o===!1)return!1;let r=typeof o=="function"?o:(i,s)=>i===s||we(i)&&we(s)&&i.value===s.value;return t.some(i=>r(i.key,n))}var Jc="All mapping items must start at the same column";function Gc({composeNode:e,composeEmptyNode:t},n,o,r,i){let s=i?.nodeClass??He,a=new s(n.schema);n.atRoot&&(n.atRoot=!1);let l=o.offset,u=null;for(let p of o.items){let{start:m,key:f,sep:g,value:y}=p,h=jt(m,{indicator:"explicit-key-ind",next:f??g?.[0],offset:l,onError:r,parentIndent:o.indent,startOnNewline:!0}),w=!h.found;if(w){if(f&&(f.type==="block-seq"?r(l,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in f&&f.indent!==o.indent&&r(l,"BAD_INDENT",Jc)),!h.anchor&&!h.tag&&!g){u=h.end,h.comment&&(a.comment?a.comment+=`
`+h.comment:a.comment=h.comment);continue}(h.newlineAfterProp||pn(f))&&r(f??m[m.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else h.found?.indent!==o.indent&&r(l,"BAD_INDENT",Jc);n.atKey=!0;let b=h.end,N=f?e(n,f,h,r):t(n,b,m,null,h,r);n.schema.compat&&dr(o.indent,f,r),n.atKey=!1,Vi(n,a.items,N)&&r(b,"DUPLICATE_KEY","Map keys must be unique");let v=jt(g??[],{indicator:"map-value-ind",next:y,offset:N.range[2],onError:r,parentIndent:o.indent,startOnNewline:!f||f.type==="block-scalar"});if(l=v.end,v.found){w&&(y?.type==="block-map"&&!v.hasNewline&&r(l,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),n.options.strict&&h.start<v.found.offset-1024&&r(N.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));let x=y?e(n,y,v,r):t(n,l,g,null,v,r);n.schema.compat&&dr(o.indent,y,r),l=x.range[2];let S=new Pe(N,x);n.options.keepSourceTokens&&(S.srcToken=p),a.items.push(S)}else{w&&r(N.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),v.comment&&(N.comment?N.comment+=`
`+v.comment:N.comment=v.comment);let x=new Pe(N);n.options.keepSourceTokens&&(x.srcToken=p),a.items.push(x)}}return u&&u<l&&r(u,"IMPOSSIBLE","Map comment with trailing content"),a.range=[o.offset,l,u??l],a}function Zc({composeNode:e,composeEmptyNode:t},n,o,r,i){let s=i?.nodeClass??Ge,a=new s(n.schema);n.atRoot&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let l=o.offset,u=null;for(let{start:p,value:m}of o.items){let f=jt(p,{indicator:"seq-item-ind",next:m,offset:l,onError:r,parentIndent:o.indent,startOnNewline:!0});if(!f.found)if(f.anchor||f.tag||m)m?.type==="block-seq"?r(f.end,"BAD_INDENT","All sequence items must start at the same column"):r(l,"MISSING_CHAR","Sequence item without - indicator");else{u=f.end,f.comment&&(a.comment=f.comment);continue}let g=m?e(n,m,f,r):t(n,f.end,p,null,f,r);n.schema.compat&&dr(o.indent,m,r),l=g.range[2],a.items.push(g)}return a.range=[o.offset,l,u??l],a}function Ft(e,t,n,o){let r="";if(e){let i=!1,s="";for(let a of e){let{source:l,type:u}=a;switch(u){case"space":i=!0;break;case"comment":{n&&!i&&o(a,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let p=l.substring(1)||" ";r?r+=s+p:r=p,s="";break}case"newline":r&&(s+=l),i=!0;break;default:o(a,"UNEXPECTED_TOKEN",`Unexpected ${u} at node end`)}t+=l.length}}return{comment:r,offset:t}}var Ta="Block collections are not allowed within flow collections",Aa=e=>e&&(e.type==="block-map"||e.type==="block-seq");function Qc({composeNode:e,composeEmptyNode:t},n,o,r,i){let s=o.start.source==="{",a=s?"flow map":"flow sequence",l=i?.nodeClass??(s?He:Ge),u=new l(n.schema);u.flow=!0;let p=n.atRoot;p&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let m=o.offset+o.start.source.length;for(let w=0;w<o.items.length;++w){let b=o.items[w],{start:N,key:v,sep:x,value:S}=b,E=jt(N,{flow:a,indicator:"explicit-key-ind",next:v??x?.[0],offset:m,onError:r,parentIndent:o.indent,startOnNewline:!1});if(!E.found){if(!E.anchor&&!E.tag&&!x&&!S){w===0&&E.comma?r(E.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`):w<o.items.length-1&&r(E.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${a}`),E.comment&&(u.comment?u.comment+=`
`+E.comment:u.comment=E.comment),m=E.end;continue}!s&&n.options.strict&&pn(v)&&r(v,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(w===0)E.comma&&r(E.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`);else if(E.comma||r(E.start,"MISSING_CHAR",`Missing , between ${a} items`),E.comment){let T="";e:for(let M of N)switch(M.type){case"comma":case"space":break;case"comment":T=M.source.substring(1);break e;default:break e}if(T){let M=u.items[u.items.length-1];be(M)&&(M=M.value??M.key),M.comment?M.comment+=`
`+T:M.comment=T,E.comment=E.comment.substring(T.length+1)}}if(!s&&!x&&!E.found){let T=S?e(n,S,E,r):t(n,E.end,x,null,E,r);u.items.push(T),m=T.range[2],Aa(S)&&r(T.range,"BLOCK_IN_FLOW",Ta)}else{n.atKey=!0;let T=E.end,M=v?e(n,v,E,r):t(n,T,N,null,E,r);Aa(v)&&r(M.range,"BLOCK_IN_FLOW",Ta),n.atKey=!1;let D=jt(x??[],{flow:a,indicator:"map-value-ind",next:S,offset:M.range[2],onError:r,parentIndent:o.indent,startOnNewline:!1});if(D.found){if(!s&&!E.found&&n.options.strict){if(x)for(let q of x){if(q===D.found)break;if(q.type==="newline"){r(q,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}E.start<D.found.offset-1024&&r(D.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else S&&("source"in S&&S.source?.[0]===":"?r(S,"MISSING_CHAR",`Missing space after : in ${a}`):r(D.start,"MISSING_CHAR",`Missing , or : between ${a} items`));let U=S?e(n,S,D,r):D.found?t(n,D.end,x,null,D,r):null;U?Aa(S)&&r(U.range,"BLOCK_IN_FLOW",Ta):D.comment&&(M.comment?M.comment+=`
`+D.comment:M.comment=D.comment);let H=new Pe(M,U);if(n.options.keepSourceTokens&&(H.srcToken=b),s){let q=u;Vi(n,q.items,M)&&r(T,"DUPLICATE_KEY","Map keys must be unique"),q.items.push(H)}else{let q=new He(n.schema);q.flow=!0,q.items.push(H);let j=(U??M).range;q.range=[M.range[0],j[1],j[2]],u.items.push(q)}m=U?U.range[2]:D.end}}let f=s?"}":"]",[g,...y]=o.end,h=m;if(g?.source===f)h=g.offset+g.source.length;else{let w=a[0].toUpperCase()+a.substring(1),b=p?`${w} must end with a ${f}`:`${w} in block collection must be sufficiently indented and end with a ${f}`;r(m,p?"MISSING_CHAR":"BAD_INDENT",b),g&&g.source.length!==1&&y.unshift(g)}if(y.length>0){let w=Ft(y,h,n.options.strict,r);w.comment&&(u.comment?u.comment+=`
`+w.comment:u.comment=w.comment),u.range=[o.offset,h,w.offset]}else u.range=[o.offset,h,h];return u}function Ia(e,t,n,o,r,i){let s=n.type==="block-map"?Gc(e,t,n,o,i):n.type==="block-seq"?Zc(e,t,n,o,i):Qc(e,t,n,o,i),a=s.constructor;return r==="!"||r===a.tagName?(s.tag=a.tagName,s):(r&&(s.tag=r),s)}function eu(e,t,n,o,r){let i=o.tag,s=i?t.directives.tagName(i.source,f=>r(i,"TAG_RESOLVE_FAILED",f)):null;if(n.type==="block-seq"){let{anchor:f,newlineAfterProp:g}=o,y=f&&i?f.offset>i.offset?f:i:f??i;y&&(!g||g.offset<y.offset)&&r(y,"MISSING_CHAR","Missing newline after block sequence props")}let a=n.type==="block-map"?"map":n.type==="block-seq"?"seq":n.start.source==="{"?"map":"seq";if(!i||!s||s==="!"||s===He.tagName&&a==="map"||s===Ge.tagName&&a==="seq")return Ia(e,t,n,r,s);let l=t.schema.tags.find(f=>f.tag===s&&f.collection===a);if(!l){let f=t.schema.knownTags[s];if(f?.collection===a)t.schema.tags.push(Object.assign({},f,{default:!1})),l=f;else return f?r(i,"BAD_COLLECTION_TYPE",`${f.tag} used for ${a} collection, but expects ${f.collection??"scalar"}`,!0):r(i,"TAG_RESOLVE_FAILED",`Unresolved tag: ${s}`,!0),Ia(e,t,n,r,s)}let u=Ia(e,t,n,r,s,l),p=l.resolve?.(u,f=>r(i,"TAG_RESOLVE_FAILED",f),t.options)??u,m=ve(p)?p:new ne(p);return m.range=u.range,m.tag=s,l?.format&&(m.format=l.format),m}function Oa(e,t,n){let o=t.offset,r=lh(t,e.options.strict,n);if(!r)return{value:"",type:null,comment:"",range:[o,o,o]};let i=r.mode===">"?ne.BLOCK_FOLDED:ne.BLOCK_LITERAL,s=t.source?ch(t.source):[],a=s.length;for(let h=s.length-1;h>=0;--h){let w=s[h][1];if(w===""||w==="\r")a=h;else break}if(a===0){let h=r.chomp==="+"&&s.length>0?`
`.repeat(Math.max(1,s.length-1)):"",w=o+r.length;return t.source&&(w+=t.source.length),{value:h,type:i,comment:r.comment,range:[o,w,w]}}let l=t.indent+r.indent,u=t.offset+r.length,p=0;for(let h=0;h<a;++h){let[w,b]=s[h];if(b===""||b==="\r")r.indent===0&&w.length>l&&(l=w.length);else{w.length<l&&n(u+w.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),r.indent===0&&(l=w.length),p=h,l===0&&!e.atRoot&&n(u,"BAD_INDENT","Block scalar values in collections must be indented");break}u+=w.length+b.length+1}for(let h=s.length-1;h>=a;--h)s[h][0].length>l&&(a=h+1);let m="",f="",g=!1;for(let h=0;h<p;++h)m+=s[h][0].slice(l)+`
`;for(let h=p;h<a;++h){let[w,b]=s[h];u+=w.length+b.length+1;let N=b[b.length-1]==="\r";if(N&&(b=b.slice(0,-1)),b&&w.length<l){let x=`Block scalar lines must not be less indented than their ${r.indent?"explicit indentation indicator":"first line"}`;n(u-b.length-(N?2:1),"BAD_INDENT",x),w=""}i===ne.BLOCK_LITERAL?(m+=f+w.slice(l)+b,f=`
`):w.length>l||b[0]==="	"?(f===" "?f=`
`:!g&&f===`
`&&(f=`

`),m+=f+w.slice(l)+b,f=`
`,g=!0):b===""?f===`
`?m+=`
`:f=`
`:(m+=f+b,f=" ",g=!1)}switch(r.chomp){case"-":break;case"+":for(let h=a;h<s.length;++h)m+=`
`+s[h][0].slice(l);m[m.length-1]!==`
`&&(m+=`
`);break;default:m+=`
`}let y=o+r.length+t.source.length;return{value:m,type:i,comment:r.comment,range:[o,y,y]}}function lh({offset:e,props:t},n,o){if(t[0].type!=="block-scalar-header")return o(t[0],"IMPOSSIBLE","Block scalar header not found"),null;let{source:r}=t[0],i=r[0],s=0,a="",l=-1;for(let f=1;f<r.length;++f){let g=r[f];if(!a&&(g==="-"||g==="+"))a=g;else{let y=Number(g);!s&&y?s=y:l===-1&&(l=e+f)}}l!==-1&&o(l,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${r}`);let u=!1,p="",m=r.length;for(let f=1;f<t.length;++f){let g=t[f];switch(g.type){case"space":u=!0;case"newline":m+=g.source.length;break;case"comment":n&&!u&&o(g,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),m+=g.source.length,p=g.source.substring(1);break;case"error":o(g,"UNEXPECTED_TOKEN",g.message),m+=g.source.length;break;default:{let y=`Unexpected token in block scalar header: ${g.type}`;o(g,"UNEXPECTED_TOKEN",y);let h=g.source;h&&typeof h=="string"&&(m+=h.length)}}}return{mode:i,indent:s,chomp:a,comment:p,length:m}}function ch(e){let t=e.split(/\n( *)/),n=t[0],o=n.match(/^( *)/),i=[o?.[1]?[o[1],n.slice(o[1].length)]:["",n]];for(let s=1;s<t.length;s+=2)i.push([t[s],t[s+1]]);return i}function Da(e,t,n){let{offset:o,type:r,source:i,end:s}=e,a,l,u=(f,g,y)=>n(o+f,g,y);switch(r){case"scalar":a=ne.PLAIN,l=uh(i,u);break;case"single-quoted-scalar":a=ne.QUOTE_SINGLE,l=dh(i,u);break;case"double-quoted-scalar":a=ne.QUOTE_DOUBLE,l=fh(i,u);break;default:return n(e,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${r}`),{value:"",type:null,comment:"",range:[o,o+i.length,o+i.length]}}let p=o+i.length,m=Ft(s,p,t,n);return{value:l,type:a,comment:m.comment,range:[o,p,m.offset]}}function uh(e,t){let n="";switch(e[0]){case"	":n="a tab character";break;case",":n="flow indicator character ,";break;case"%":n="directive indicator character %";break;case"|":case">":{n=`block scalar indicator ${e[0]}`;break}case"@":case"`":{n=`reserved character ${e[0]}`;break}}return n&&t(0,"BAD_SCALAR_START",`Plain value cannot start with ${n}`),tu(e)}function dh(e,t){return(e[e.length-1]!=="'"||e.length===1)&&t(e.length,"MISSING_CHAR","Missing closing 'quote"),tu(e.slice(1,-1)).replace(/''/g,"'")}function tu(e){let t=/(.*?)\r?\n/sy,n=t.exec(e);if(!n)return e;let o,r;try{o=new RegExp("(?<![ 	])[ 	]+$"),r=new RegExp("^[ 	]+|(?<![ 	])[ 	]+$","g")}catch{o=/[ \t]+$/,r=/^[ \t]+|[ \t]+$/g}let i=n[1].replace(o,""),s=" ",a=t.lastIndex;for(;n=t.exec(e);){let u=n[1].replace(r,"");u===""?s===`
`?i+=s:s=`
`:(i+=s+u,s=" "),a=t.lastIndex}let l=/[ \t]*(.*)/sy;return l.lastIndex=a,n=l.exec(e),i+s+(n?.[1]??"")}function fh(e,t){let n="";for(let o=1;o<e.length-1;++o){let r=e[o];if(!(r==="\r"&&e[o+1]===`
`))if(r===`
`){let{fold:i,offset:s}=ph(e,o);n+=i,o=s}else if(r==="\\"){let i=e[++o],s=mh[i];if(s)n+=s;else if(i===`
`)for(i=e[o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="\r"&&e[o+1]===`
`)for(i=e[++o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="x"||i==="u"||i==="U"){let a=i==="x"?2:i==="u"?4:8;n+=hh(e,o+1,a,t),o+=a}else{let a=e.substr(o-1,2);t(o-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),n+=a}}else if(r===" "||r==="	"){let i=o,s=e[o+1];for(;s===" "||s==="	";)s=e[++o+1];s!==`
`&&!(s==="\r"&&e[o+2]===`
`)&&(n+=o>i?e.slice(i,o+1):r)}else n+=r}return(e[e.length-1]!=='"'||e.length===1)&&t(e.length,"MISSING_CHAR",'Missing closing "quote'),n}function ph(e,t){let n="",o=e[t+1];for(;(o===" "||o==="	"||o===`
`||o==="\r")&&!(o==="\r"&&e[t+2]!==`
`);)o===`
`&&(n+=`
`),t+=1,o=e[t+1];return n||(n=" "),{fold:n,offset:t}}var mh={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"\x85",_:"\xA0",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function hh(e,t,n,o){let r=e.substr(t,n),s=r.length===n&&/^[0-9a-fA-F]+$/.test(r)?parseInt(r,16):NaN;try{return String.fromCodePoint(s)}catch{let a=e.substr(t-2,n+2);return o(t-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),a}}function Pa(e,t,n,o){let{value:r,type:i,comment:s,range:a}=t.type==="block-scalar"?Oa(e,t,o):Da(t,e.options.strict,o),l=n?e.directives.tagName(n.source,m=>o(n,"TAG_RESOLVE_FAILED",m)):null,u;e.options.stringKeys&&e.atKey?u=e.schema[at]:l?u=gh(e.schema,r,l,n,o):t.type==="scalar"?u=wh(e,r,t,o):u=e.schema[at];let p;try{let m=u.resolve(r,f=>o(n??t,"TAG_RESOLVE_FAILED",f),e.options);p=we(m)?m:new ne(m)}catch(m){let f=m instanceof Error?m.message:String(m);o(n??t,"TAG_RESOLVE_FAILED",f),p=new ne(r)}return p.range=a,p.source=r,i&&(p.type=i),l&&(p.tag=l),u.format&&(p.format=u.format),s&&(p.comment=s),p}function gh(e,t,n,o,r){if(n==="!")return e[at];let i=[];for(let a of e.tags)if(!a.collection&&a.tag===n)if(a.default&&a.test)i.push(a);else return a;for(let a of i)if(a.test?.test(t))return a;let s=e.knownTags[n];return s&&!s.collection?(e.tags.push(Object.assign({},s,{default:!1,test:void 0})),s):(r(o,"TAG_RESOLVE_FAILED",`Unresolved tag: ${n}`,n!=="tag:yaml.org,2002:str"),e[at])}function wh({atKey:e,directives:t,schema:n},o,r,i){let s=n.tags.find(a=>(a.default===!0||e&&a.default==="key")&&a.test?.test(o))||n[at];if(n.compat){let a=n.compat.find(l=>l.default&&l.test?.test(o))??n[at];if(s.tag!==a.tag){let l=t.tagString(s.tag),u=t.tagString(a.tag),p=`Value may be parsed as either ${l} or ${u}`;i(r,"TAG_RESOLVE_FAILED",p,!0)}}return s}function nu(e,t,n){if(t){n??(n=t.length);for(let o=n-1;o>=0;--o){let r=t[o];switch(r.type){case"space":case"comment":case"newline":e-=r.source.length;continue}for(r=t[++o];r?.type==="space";)e+=r.source.length,r=t[++o];break}}return e}var yh={composeNode:Ra,composeEmptyNode:zi};function Ra(e,t,n,o){let r=e.atKey,{spaceBefore:i,comment:s,anchor:a,tag:l}=n,u,p=!0;switch(t.type){case"alias":u=bh(e,t,o),(a||l)&&o(t,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":u=Pa(e,t,l,o),a&&(u.anchor=a.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{u=eu(yh,e,t,n,o),a&&(u.anchor=a.source.substring(1))}catch(m){let f=m instanceof Error?m.message:String(m);o(t,"RESOURCE_EXHAUSTION",f)}break;default:{let m=t.type==="error"?t.message:`Unsupported token (type: ${t.type})`;o(t,"UNEXPECTED_TOKEN",m),p=!1}}return u??(u=zi(e,t.offset,void 0,null,n,o)),a&&u.anchor===""&&o(a,"BAD_ALIAS","Anchor cannot be an empty string"),r&&e.options.stringKeys&&(!we(u)||typeof u.value!="string"||u.tag&&u.tag!=="tag:yaml.org,2002:str")&&o(l??t,"NON_STRING_KEY","With stringKeys, all keys must be strings"),i&&(u.spaceBefore=!0),s&&(t.type==="scalar"&&t.source===""?u.comment=s:u.commentBefore=s),e.options.keepSourceTokens&&p&&(u.srcToken=t),u}function zi(e,t,n,o,{spaceBefore:r,comment:i,anchor:s,tag:a,end:l},u){let p={type:"scalar",offset:nu(t,n,o),indent:-1,source:""},m=Pa(e,p,a,u);return s&&(m.anchor=s.source.substring(1),m.anchor===""&&u(s,"BAD_ALIAS","Anchor cannot be an empty string")),r&&(m.spaceBefore=!0),i&&(m.comment=i,m.range[2]=l),m}function bh({options:e},{offset:t,source:n,end:o},r){let i=new Gt(n.substring(1));i.source===""&&r(t,"BAD_ALIAS","Alias cannot be an empty string"),i.source.endsWith(":")&&r(t+n.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);let s=t+n.length,a=Ft(o,s,e.strict,r);return i.range=[t,s,a.offset],a.comment&&(i.comment=a.comment),i}function ou(e,t,{offset:n,start:o,value:r,end:i},s){let a=Object.assign({_directives:t},e),l=new fn(void 0,a),u={atKey:!1,atRoot:!0,directives:l.directives,options:l.options,schema:l.schema},p=jt(o,{indicator:"doc-start",next:r??i?.[0],offset:n,onError:s,parentIndent:0,startOnNewline:!0});p.found&&(l.directives.docStart=!0,r&&(r.type==="block-map"||r.type==="block-seq")&&!p.hasNewline&&s(p.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),l.contents=r?Ra(u,r,p,s):zi(u,p.end,o,null,p,s);let m=l.contents.range[2],f=Ft(i,m,!1,s);return f.comment&&(l.comment=f.comment),l.range=[n,m,f.offset],l}function fr(e){if(typeof e=="number")return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:t,source:n}=e;return[t,t+(typeof n=="string"?n.length:1)]}function ru(e){let t="",n=!1,o=!1;for(let r=0;r<e.length;++r){let i=e[r];switch(i[0]){case"#":t+=(t===""?"":o?`

`:`
`)+(i.substring(1)||" "),n=!0,o=!1;break;case"%":e[r+1]?.[0]!=="#"&&(r+=1),n=!1;break;default:n||(o=!0),n=!1}}return{comment:t,afterEmptyLine:o}}var pr=class{constructor(t={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(n,o,r,i)=>{let s=fr(n);i?this.warnings.push(new ur(s,o,r)):this.errors.push(new Tt(s,o,r))},this.directives=new zt({version:t.version||"1.2"}),this.options=t}decorate(t,n){let{comment:o,afterEmptyLine:r}=ru(this.prelude);if(o){let i=t.contents;if(n)t.comment=t.comment?`${t.comment}
${o}`:o;else if(r||t.directives.docStart||!i)t.commentBefore=o;else if(Ne(i)&&!i.flow&&i.items.length>0){let s=i.items[0];be(s)&&(s=s.key);let a=s.commentBefore;s.commentBefore=a?`${o}
${a}`:o}else{let s=i.commentBefore;i.commentBefore=s?`${o}
${s}`:o}}if(n){for(let i=0;i<this.errors.length;++i)t.errors.push(this.errors[i]);for(let i=0;i<this.warnings.length;++i)t.warnings.push(this.warnings[i])}else t.errors=this.errors,t.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:ru(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(t,n=!1,o=-1){for(let r of t)yield*this.next(r);yield*this.end(n,o)}*next(t){switch(t.type){case"directive":this.directives.add(t.source,(n,o,r)=>{let i=fr(t);i[0]+=n,this.onError(i,"BAD_DIRECTIVE",o,r)}),this.prelude.push(t.source),this.atDirectives=!0;break;case"document":{let n=ou(this.options,this.directives,t,this.onError);this.atDirectives&&!n.directives.docStart&&this.onError(t,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(n,!1),this.doc&&(yield this.doc),this.doc=n,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(t.source);break;case"error":{let n=t.source?`${t.message}: ${JSON.stringify(t.source)}`:t.message,o=new Tt(fr(t),"UNEXPECTED_TOKEN",n);this.atDirectives||!this.doc?this.errors.push(o):this.doc.errors.push(o);break}case"doc-end":{if(!this.doc){let o="Unexpected doc-end without preceding document";this.errors.push(new Tt(fr(t),"UNEXPECTED_TOKEN",o));break}this.doc.directives.docEnd=!0;let n=Ft(t.end,t.offset+t.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),n.comment){let o=this.doc.comment;this.doc.comment=o?`${o}
${n.comment}`:n.comment}this.doc.range[2]=n.offset;break}default:this.errors.push(new Tt(fr(t),"UNEXPECTED_TOKEN",`Unsupported token ${t.type}`))}}*end(t=!1,n=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(t){let o=Object.assign({_directives:this.directives},this.options),r=new fn(void 0,o);this.atDirectives&&this.onError(n,"MISSING_CHAR","Missing directives-end indicator line"),r.range=[0,n,n],this.decorate(r,!1),yield r}}};var $a=Symbol("break visit"),vh=Symbol("skip children"),iu=Symbol("remove item");function On(e,t){"type"in e&&e.type==="document"&&(e={start:e.start,value:e.value}),su(Object.freeze([]),e,t)}On.BREAK=$a;On.SKIP=vh;On.REMOVE=iu;On.itemAtPath=(e,t)=>{let n=e;for(let[o,r]of t){let i=n?.[o];if(i&&"items"in i)n=i.items[r];else return}return n};On.parentCollection=(e,t)=>{let n=On.itemAtPath(e,t.slice(0,-1)),o=t[t.length-1][0],r=n?.[o];if(r&&"items"in r)return r;throw new Error("Parent collection not found")};function su(e,t,n){let o=n(t,e);if(typeof o=="symbol")return o;for(let r of["key","value"]){let i=t[r];if(i&&"items"in i){for(let s=0;s<i.items.length;++s){let a=su(Object.freeze(e.concat([[r,s]])),i.items[s],n);if(typeof a=="number")s=a-1;else{if(a===$a)return $a;a===iu&&(i.items.splice(s,1),s-=1)}}typeof o=="function"&&r==="key"&&(o=o(t,e))}}return typeof o=="function"?o(t,e):o}var La="\uFEFF",Ha="",Va="",Bi="";function au(e){switch(e){case La:return"byte-order-mark";case Ha:return"doc-mode";case Va:return"flow-error-end";case Bi:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(e[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function At(e){switch(e){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}var lu=new Set("0123456789ABCDEFabcdef"),kh=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),ji=new Set(",[]{}"),Sh=new Set(` ,[]{}
\r	`),za=e=>!e||Sh.has(e),mr=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(t,n=!1){if(t){if(typeof t!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+t:t,this.lineEndPos=null}this.atEnd=!n;let o=this.next??"stream";for(;o&&(n||this.hasChars(1));)o=yield*this.parseNext(o)}atLineEnd(){let t=this.pos,n=this.buffer[t];for(;n===" "||n==="	";)n=this.buffer[++t];return!n||n==="#"||n===`
`?!0:n==="\r"?this.buffer[t+1]===`
`:!1}charAt(t){return this.buffer[this.pos+t]}continueScalar(t){let n=this.buffer[t];if(this.indentNext>0){let o=0;for(;n===" ";)n=this.buffer[++o+t];if(n==="\r"){let r=this.buffer[o+t+1];if(r===`
`||!r&&!this.atEnd)return t+o+1}return n===`
`||o>=this.indentNext||!n&&!this.atEnd?t+o:-1}if(n==="-"||n==="."){let o=this.buffer.substr(t,3);if((o==="---"||o==="...")&&At(this.buffer[t+3]))return-1}return t}getLine(){let t=this.lineEndPos;return(typeof t!="number"||t!==-1&&t<this.pos)&&(t=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=t),t===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[t-1]==="\r"&&(t-=1),this.buffer.substring(this.pos,t))}hasChars(t){return this.pos+t<=this.buffer.length}setNext(t){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=t,null}peek(t){return this.buffer.substr(this.pos,t)}*parseNext(t){switch(t){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let t=this.getLine();if(t===null)return this.setNext("stream");if(t[0]===La&&(yield*this.pushCount(1),t=t.substring(1)),t[0]==="%"){let n=t.length,o=t.indexOf("#");for(;o!==-1;){let i=t[o-1];if(i===" "||i==="	"){n=o-1;break}else o=t.indexOf("#",o+1)}for(;;){let i=t[n-1];if(i===" "||i==="	")n-=1;else break}let r=(yield*this.pushCount(n))+(yield*this.pushSpaces(!0));return yield*this.pushCount(t.length-r),this.pushNewline(),"stream"}if(this.atLineEnd()){let n=yield*this.pushSpaces(!0);return yield*this.pushCount(t.length-n),yield*this.pushNewline(),"stream"}return yield Ha,yield*this.parseLineStart()}*parseLineStart(){let t=this.charAt(0);if(!t&&!this.atEnd)return this.setNext("line-start");if(t==="-"||t==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");let n=this.peek(3);if((n==="---"||n==="...")&&At(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,n==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!At(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[t,n]=this.peek(2);if(!n&&!this.atEnd)return this.setNext("block-start");if((t==="-"||t==="?"||t===":")&&At(n)){let o=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=o,"block-start"}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);let t=this.getLine();if(t===null)return this.setNext("doc");let n=yield*this.pushIndicators();switch(t[n]){case"#":yield*this.pushCount(t.length-n);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(za),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return n+=yield*this.parseBlockScalarHeader(),n+=yield*this.pushSpaces(!0),yield*this.pushCount(t.length-n),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let t,n,o=-1;do t=yield*this.pushNewline(),t>0?(n=yield*this.pushSpaces(!1),this.indentValue=o=n):n=0,n+=yield*this.pushSpaces(!0);while(t+n>0);let r=this.getLine();if(r===null)return this.setNext("flow");if((o!==-1&&o<this.indentNext&&r[0]!=="#"||o===0&&(r.startsWith("---")||r.startsWith("..."))&&At(r[3]))&&!(o===this.indentNext-1&&this.flowLevel===1&&(r[0]==="]"||r[0]==="}")))return this.flowLevel=0,yield Va,yield*this.parseLineStart();let i=0;for(;r[i]===",";)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),r[i]){case void 0:return"flow";case"#":return yield*this.pushCount(r.length-i),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(za),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{let s=this.charAt(1);if(this.flowKey||At(s)||s===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let t=this.charAt(0),n=this.buffer.indexOf(t,this.pos+1);if(t==="'")for(;n!==-1&&this.buffer[n+1]==="'";)n=this.buffer.indexOf("'",n+2);else for(;n!==-1;){let i=0;for(;this.buffer[n-1-i]==="\\";)i+=1;if(i%2===0)break;n=this.buffer.indexOf('"',n+1)}let o=this.buffer.substring(0,n),r=o.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){let i=this.continueScalar(r+1);if(i===-1)break;r=o.indexOf(`
`,i)}r!==-1&&(n=r-(o[r-1]==="\r"?2:1))}if(n===-1){if(!this.atEnd)return this.setNext("quoted-scalar");n=this.buffer.length}return yield*this.pushToIndex(n+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let t=this.pos;for(;;){let n=this.buffer[++t];if(n==="+")this.blockScalarKeep=!0;else if(n>"0"&&n<="9")this.blockScalarIndent=Number(n)-1;else if(n!=="-")break}return yield*this.pushUntil(n=>At(n)||n==="#")}*parseBlockScalar(){let t=this.pos-1,n=0,o;e:for(let i=this.pos;o=this.buffer[i];++i)switch(o){case" ":n+=1;break;case`
`:t=i,n=0;break;case"\r":{let s=this.buffer[i+1];if(!s&&!this.atEnd)return this.setNext("block-scalar");if(s===`
`)break}default:break e}if(!o&&!this.atEnd)return this.setNext("block-scalar");if(n>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=n:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let i=this.continueScalar(t+1);if(i===-1)break;t=this.buffer.indexOf(`
`,i)}while(t!==-1);if(t===-1){if(!this.atEnd)return this.setNext("block-scalar");t=this.buffer.length}}let r=t+1;for(o=this.buffer[r];o===" ";)o=this.buffer[++r];if(o==="	"){for(;o==="	"||o===" "||o==="\r"||o===`
`;)o=this.buffer[++r];t=r-1}else if(!this.blockScalarKeep)do{let i=t-1,s=this.buffer[i];s==="\r"&&(s=this.buffer[--i]);let a=i;for(;s===" ";)s=this.buffer[--i];if(s===`
`&&i>=this.pos&&i+1+n>a)t=i;else break}while(!0);return yield Bi,yield*this.pushToIndex(t+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let t=this.flowLevel>0,n=this.pos-1,o=this.pos-1,r;for(;r=this.buffer[++o];)if(r===":"){let i=this.buffer[o+1];if(At(i)||t&&ji.has(i))break;n=o}else if(At(r)){let i=this.buffer[o+1];if(r==="\r"&&(i===`
`?(o+=1,r=`
`,i=this.buffer[o+1]):n=o),i==="#"||t&&ji.has(i))break;if(r===`
`){let s=this.continueScalar(o+1);if(s===-1)break;o=Math.max(o,s-2)}}else{if(t&&ji.has(r))break;n=o}return!r&&!this.atEnd?this.setNext("plain-scalar"):(yield Bi,yield*this.pushToIndex(n+1,!0),t?"flow":"doc")}*pushCount(t){return t>0?(yield this.buffer.substr(this.pos,t),this.pos+=t,t):0}*pushToIndex(t,n){let o=this.buffer.slice(this.pos,t);return o?(yield o,this.pos+=o.length,o.length):(n&&(yield""),0)}*pushIndicators(){let t=0;e:for(;;){switch(this.charAt(0)){case"!":t+=yield*this.pushTag(),t+=yield*this.pushSpaces(!0);continue e;case"&":t+=yield*this.pushUntil(za),t+=yield*this.pushSpaces(!0);continue e;case"-":case"?":case":":{let n=this.flowLevel>0,o=this.charAt(1);if(At(o)||n&&ji.has(o)){n?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,t+=yield*this.pushCount(1),t+=yield*this.pushSpaces(!0);continue e}}}break e}return t}*pushTag(){if(this.charAt(1)==="<"){let t=this.pos+2,n=this.buffer[t];for(;!At(n)&&n!==">";)n=this.buffer[++t];return yield*this.pushToIndex(n===">"?t+1:t,!1)}else{let t=this.pos+1,n=this.buffer[t];for(;n;)if(kh.has(n))n=this.buffer[++t];else if(n==="%"&&lu.has(this.buffer[t+1])&&lu.has(this.buffer[t+2]))n=this.buffer[t+=3];else break;return yield*this.pushToIndex(t,!1)}}*pushNewline(){let t=this.buffer[this.pos];return t===`
`?yield*this.pushCount(1):t==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(t){let n=this.pos-1,o;do o=this.buffer[++n];while(o===" "||t&&o==="	");let r=n-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=n),r}*pushUntil(t){let n=this.pos,o=this.buffer[n];for(;!t(o);)o=this.buffer[++n];return yield*this.pushToIndex(n,!1)}};var hr=class{constructor(){this.lineStarts=[],this.addNewLine=t=>this.lineStarts.push(t),this.linePos=t=>{let n=0,o=this.lineStarts.length;for(;n<o;){let i=n+o>>1;this.lineStarts[i]<t?n=i+1:o=i}if(this.lineStarts[n]===t)return{line:n+1,col:1};if(n===0)return{line:0,col:t};let r=this.lineStarts[n-1];return{line:n,col:t-r+1}}}};function mn(e,t){for(let n=0;n<e.length;++n)if(e[n].type===t)return!0;return!1}function cu(e){for(let t=0;t<e.length;++t)switch(e[t].type){case"space":case"comment":case"newline":break;default:return t}return-1}function du(e){switch(e?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function Fi(e){switch(e.type){case"document":return e.start;case"block-map":{let t=e.items[e.items.length-1];return t.sep??t.start}case"block-seq":return e.items[e.items.length-1].start;default:return[]}}function po(e){if(e.length===0)return[];let t=e.length;e:for(;--t>=0;)switch(e[t].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;e[++t]?.type==="space";);return e.splice(t,e.length)}function Ki(e,t){if(t.length<1e5)Array.prototype.push.apply(e,t);else for(let n=0;n<t.length;++n)e.push(t[n])}function uu(e){if(e.start.type==="flow-seq-start")for(let t of e.items)t.sep&&!t.value&&!mn(t.start,"explicit-key-ind")&&!mn(t.sep,"map-value-ind")&&(t.key&&(t.value=t.key),delete t.key,du(t.value)?t.value.end?Ki(t.value.end,t.sep):t.value.end=t.sep:Ki(t.start,t.sep),delete t.sep)}var gr=class{constructor(t){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new mr,this.onNewLine=t}*parse(t,n=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let o of this.lexer.lex(t,n))yield*this.next(o);n||(yield*this.end())}*next(t){if(this.source=t,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=t.length;return}let n=au(t);if(n)if(n==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=n,yield*this.step(),n){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+t.length);break;case"space":this.atNewLine&&t[0]===" "&&(this.indent+=t.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=t.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=t.length}else{let o=`Not a YAML token: ${t}`;yield*this.pop({type:"error",offset:this.offset,message:o,source:t}),this.offset+=t.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let t=this.peek(1);if(this.type==="doc-end"&&t?.type!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!t)return yield*this.stream();switch(t.type){case"document":return yield*this.document(t);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(t);case"block-scalar":return yield*this.blockScalar(t);case"block-map":return yield*this.blockMap(t);case"block-seq":return yield*this.blockSequence(t);case"flow-collection":return yield*this.flowCollection(t);case"doc-end":return yield*this.documentEnd(t)}yield*this.pop()}peek(t){return this.stack[this.stack.length-t]}*pop(t){let n=t??this.stack.pop();if(!n)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield n;else{let o=this.peek(1);switch(n.type==="block-scalar"?n.indent="indent"in o?o.indent:0:n.type==="flow-collection"&&o.type==="document"&&(n.indent=0),n.type==="flow-collection"&&uu(n),o.type){case"document":o.value=n;break;case"block-scalar":o.props.push(n);break;case"block-map":{let r=o.items[o.items.length-1];if(r.value){o.items.push({start:[],key:n,sep:[]}),this.onKeyLine=!0;return}else if(r.sep)r.value=n;else{Object.assign(r,{key:n,sep:[]}),this.onKeyLine=!r.explicitKey;return}break}case"block-seq":{let r=o.items[o.items.length-1];r.value?o.items.push({start:[],value:n}):r.value=n;break}case"flow-collection":{let r=o.items[o.items.length-1];!r||r.value?o.items.push({start:[],key:n,sep:[]}):r.sep?r.value=n:Object.assign(r,{key:n,sep:[]});return}default:yield*this.pop(),yield*this.pop(n)}if((o.type==="document"||o.type==="block-map"||o.type==="block-seq")&&(n.type==="block-map"||n.type==="block-seq")){let r=n.items[n.items.length-1];r&&!r.sep&&!r.value&&r.start.length>0&&cu(r.start)===-1&&(n.indent===0||r.start.every(i=>i.type!=="comment"||i.indent<n.indent))&&(o.type==="document"?o.end=r.start:o.items.push({start:r.start}),n.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{let t={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&t.start.push(this.sourceToken),this.stack.push(t);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(t){if(t.value)return yield*this.lineEnd(t);switch(this.type){case"doc-start":{cu(t.start)!==-1?(yield*this.pop(),yield*this.step()):t.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":t.start.push(this.sourceToken);return}let n=this.startBlockValue(t);n?this.stack.push(n):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(t){if(this.type==="map-value-ind"){let n=Fi(this.peek(2)),o=po(n),r;t.end?(r=t.end,r.push(this.sourceToken),delete t.end):r=[this.sourceToken];let i={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:o,key:t,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(t)}*blockScalar(t){switch(this.type){case"space":case"comment":case"newline":t.props.push(this.sourceToken);return;case"scalar":if(t.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,n.value){let o="end"in n.value?n.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else if(n.sep)n.sep.push(this.sourceToken);else{if(this.atIndentedComment(n.start,t.indent)){let r=t.items[t.items.length-2]?.value?.end;if(Array.isArray(r)){Ki(r,n.start),r.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return}if(this.indent>=t.indent){let o=!this.onKeyLine&&this.indent===t.indent,r=o&&(n.sep||n.explicitKey)&&this.type!=="seq-item-ind",i=[];if(r&&n.sep&&!n.value){let s=[];for(let a=0;a<n.sep.length;++a){let l=n.sep[a];switch(l.type){case"newline":s.push(a);break;case"space":break;case"comment":l.indent>t.indent&&(s.length=0);break;default:s.length=0}}s.length>=2&&(i=n.sep.splice(s[1]))}switch(this.type){case"anchor":case"tag":r||n.value?(i.push(this.sourceToken),t.items.push({start:i}),this.onKeyLine=!0):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"explicit-key-ind":!n.sep&&!n.explicitKey?(n.start.push(this.sourceToken),n.explicitKey=!0):r||n.value?(i.push(this.sourceToken),t.items.push({start:i,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(n.explicitKey)if(n.sep)if(n.value)t.items.push({start:[],key:null,sep:[this.sourceToken]});else if(mn(n.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(du(n.key)&&!mn(n.sep,"newline")){let s=po(n.start),a=n.key,l=n.sep;l.push(this.sourceToken),delete n.key,delete n.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:a,sep:l}]})}else i.length>0?n.sep=n.sep.concat(i,this.sourceToken):n.sep.push(this.sourceToken);else if(mn(n.start,"newline"))Object.assign(n,{key:null,sep:[this.sourceToken]});else{let s=po(n.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:null,sep:[this.sourceToken]}]})}else n.sep?n.value||r?t.items.push({start:i,key:null,sep:[this.sourceToken]}):mn(n.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let s=this.flowScalar(this.type);r||n.value?(t.items.push({start:i,key:s,sep:[]}),this.onKeyLine=!0):n.sep?this.stack.push(s):(Object.assign(n,{key:s,sep:[]}),this.onKeyLine=!0);return}default:{let s=this.startBlockValue(t);if(s){if(s.type==="block-seq"){if(!n.explicitKey&&n.sep&&!mn(n.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else o&&t.items.push({start:i});this.stack.push(s);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(n.value){let o="end"in n.value?n.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(n.start,t.indent)){let r=t.items[t.items.length-2]?.value?.end;if(Array.isArray(r)){Ki(r,n.start),r.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return;case"anchor":case"tag":if(n.value||this.indent<=t.indent)break;n.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==t.indent)break;n.value||mn(n.start,"seq-item-ind")?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return}if(this.indent>t.indent){let o=this.startBlockValue(t);if(o){this.stack.push(o);return}}yield*this.pop(),yield*this.step()}*flowCollection(t){let n=t.items[t.items.length-1];if(this.type==="flow-error-end"){let o;do yield*this.pop(),o=this.peek(1);while(o?.type==="flow-collection")}else if(t.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!n||n.sep?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return;case"map-value-ind":!n||n.value?t.items.push({start:[],key:null,sep:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!n||n.value?t.items.push({start:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let r=this.flowScalar(this.type);!n||n.value?t.items.push({start:[],key:r,sep:[]}):n.sep?this.stack.push(r):Object.assign(n,{key:r,sep:[]});return}case"flow-map-end":case"flow-seq-end":t.end.push(this.sourceToken);return}let o=this.startBlockValue(t);o?this.stack.push(o):(yield*this.pop(),yield*this.step())}else{let o=this.peek(2);if(o.type==="block-map"&&(this.type==="map-value-ind"&&o.indent===t.indent||this.type==="newline"&&!o.items[o.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&o.type!=="flow-collection"){let r=Fi(o),i=po(r);uu(t);let s=t.end.splice(1,t.end.length);s.push(this.sourceToken);let a={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:i,key:t,sep:s}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=a}else yield*this.lineEnd(t)}}flowScalar(t){if(this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}return{type:t,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(t){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;let n=Fi(t),o=po(n);return o.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;let n=Fi(t),o=po(n);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(t,n){return this.type!=="comment"||this.indent<=n?!1:t.every(o=>o.type==="newline"||o.type==="space")}*documentEnd(t){this.type!=="doc-mode"&&(t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(t){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function Nh(e){let t=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||t&&new hr||null,prettyErrors:t}}function fu(e,t={}){let{lineCounter:n,prettyErrors:o}=Nh(t),r=new gr(n?.addNewLine),i=new pr(t),s=null;for(let a of i.compose(r.parse(e),!0,e.length))if(!s)s=a;else if(s.options.logLevel!=="silent"){s.errors.push(new Tt(a.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return o&&n&&(s.errors.forEach(Ma(e,n)),s.warnings.forEach(Ma(e,n))),s}function Ba(e,t,n){let o;typeof t=="function"?o=t:n===void 0&&t&&typeof t=="object"&&(n=t);let r=fu(e,n);if(!r)return null;if(r.warnings.forEach(i=>xi(r.options.logLevel,i)),r.errors.length>0){if(r.options.logLevel!=="silent")throw r.errors[0];r.errors=[]}return r.toJS(Object.assign({reviver:o},n))}var L=require("react/jsx-runtime"),$=require("react");function Re(e){if(typeof e=="string"||typeof e=="number")return""+e;let t="";if(Array.isArray(e))for(let n=0,o;n<e.length;n++)(o=Re(e[n]))!==""&&(t+=(t&&" ")+o);else for(let n in e)e[n]&&(t+=(t&&" ")+n);return t}var Eh={value:()=>{}};function Dn(){for(var e=0,t=arguments.length,n={},o;e<t;++e){if(!(o=arguments[e]+"")||o in n||/[\s.]/.test(o))throw new Error("illegal type: "+o);n[o]=[]}return new qi(n)}function qi(e){this._=e}function Ch(e,t){return e.trim().split(/^|\s+/).map(function(n){var o="",r=n.indexOf(".");if(r>=0&&(o=n.slice(r+1),n=n.slice(0,r)),n&&!t.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:o}})}qi.prototype=Dn.prototype={constructor:qi,on:function(e,t){var n=this._,o=Ch(e+"",n),r,i=-1,s=o.length;if(arguments.length<2){for(;++i<s;)if((r=(e=o[i]).type)&&(r=Mh(n[r],e.name)))return r;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++i<s;)if(r=(e=o[i]).type)n[r]=pu(n[r],e.name,t);else if(t==null)for(r in n)n[r]=pu(n[r],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new qi(e)},call:function(e,t){if((r=arguments.length-2)>0)for(var n=new Array(r),o=0,r,i;o<r;++o)n[o]=arguments[o+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],o=0,r=i.length;o<r;++o)i[o].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var o=this._[e],r=0,i=o.length;r<i;++r)o[r].value.apply(t,n)}};function Mh(e,t){for(var n=0,o=e.length,r;n<o;++n)if((r=e[n]).name===t)return r.value}function pu(e,t,n){for(var o=0,r=e.length;o<r;++o)if(e[o].name===t){e[o]=Eh,e=e.slice(0,o).concat(e.slice(o+1));break}return n!=null&&e.push({name:t,value:n}),e}var ja="http://www.w3.org/1999/xhtml",mu={svg:"http://www.w3.org/2000/svg",xhtml:ja,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function wr(e){var t=e+="",n=t.indexOf(":");return n>=0&&(t=e.slice(0,n))!=="xmlns"&&(e=e.slice(n+1)),mu.hasOwnProperty(t)?{space:mu[t],local:e}:e}function Th(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===ja&&t.documentElement.namespaceURI===ja?t.createElement(e):t.createElementNS(n,e)}}function Ah(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function hu(e){var t=wr(e);return(t.local?Ah:Th)(t)}function Ih(){}function Yi(e){return e==null?Ih:function(){return this.querySelector(e)}}function Oh(e){typeof e!="function"&&(e=Yi(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=new Array(s),l,u,p=0;p<s;++p)(l=i[p])&&(u=e.call(l,l.__data__,p,i))&&("__data__"in l&&(u.__data__=l.__data__),a[p]=u);return new lt(o,this._parents)}function Dh(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function Ph(){return[]}function Ka(e){return e==null?Ph:function(){return this.querySelectorAll(e)}}function Rh(e){return function(){return Dh(e.apply(this,arguments))}}function $h(e){typeof e=="function"?e=Rh(e):e=Ka(e);for(var t=this._groups,n=t.length,o=[],r=[],i=0;i<n;++i)for(var s=t[i],a=s.length,l,u=0;u<a;++u)(l=s[u])&&(o.push(e.call(l,l.__data__,u,s)),r.push(l));return new lt(o,r)}function qa(e){return function(){return this.matches(e)}}function gu(e){return function(t){return t.matches(e)}}var Lh=Array.prototype.find;function Hh(e){return function(){return Lh.call(this.children,e)}}function Vh(){return this.firstElementChild}function zh(e){return this.select(e==null?Vh:Hh(typeof e=="function"?e:gu(e)))}var Bh=Array.prototype.filter;function jh(){return Array.from(this.children)}function Fh(e){return function(){return Bh.call(this.children,e)}}function Kh(e){return this.selectAll(e==null?jh:Fh(typeof e=="function"?e:gu(e)))}function qh(e){typeof e!="function"&&(e=qa(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=[],l,u=0;u<s;++u)(l=i[u])&&e.call(l,l.__data__,u,i)&&a.push(l);return new lt(o,this._parents)}function wu(e){return new Array(e.length)}function Uh(){return new lt(this._enter||this._groups.map(wu),this._parents)}function Ui(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}Ui.prototype={constructor:Ui,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function Yh(e){return function(){return e}}function Wh(e,t,n,o,r,i){for(var s=0,a,l=t.length,u=i.length;s<u;++s)(a=t[s])?(a.__data__=i[s],o[s]=a):n[s]=new Ui(e,i[s]);for(;s<l;++s)(a=t[s])&&(r[s]=a)}function Xh(e,t,n,o,r,i,s){var a,l,u=new Map,p=t.length,m=i.length,f=new Array(p),g;for(a=0;a<p;++a)(l=t[a])&&(f[a]=g=s.call(l,l.__data__,a,t)+"",u.has(g)?r[a]=l:u.set(g,l));for(a=0;a<m;++a)g=s.call(e,i[a],a,i)+"",(l=u.get(g))?(o[a]=l,l.__data__=i[a],u.delete(g)):n[a]=new Ui(e,i[a]);for(a=0;a<p;++a)(l=t[a])&&u.get(f[a])===l&&(r[a]=l)}function Jh(e){return e.__data__}function Gh(e,t){if(!arguments.length)return Array.from(this,Jh);var n=t?Xh:Wh,o=this._parents,r=this._groups;typeof e!="function"&&(e=Yh(e));for(var i=r.length,s=new Array(i),a=new Array(i),l=new Array(i),u=0;u<i;++u){var p=o[u],m=r[u],f=m.length,g=Zh(e.call(p,p&&p.__data__,u,o)),y=g.length,h=a[u]=new Array(y),w=s[u]=new Array(y),b=l[u]=new Array(f);n(p,m,h,w,b,g,t);for(var N=0,v=0,x,S;N<y;++N)if(x=h[N]){for(N>=v&&(v=N+1);!(S=w[v])&&++v<y;);x._next=S||null}}return s=new lt(s,o),s._enter=a,s._exit=l,s}function Zh(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function Qh(){return new lt(this._exit||this._groups.map(wu),this._parents)}function eg(e,t,n){var o=this.enter(),r=this,i=this.exit();return typeof e=="function"?(o=e(o),o&&(o=o.selection())):o=o.append(e+""),t!=null&&(r=t(r),r&&(r=r.selection())),n==null?i.remove():n(i),o&&r?o.merge(r).order():r}function tg(e){for(var t=e.selection?e.selection():e,n=this._groups,o=t._groups,r=n.length,i=o.length,s=Math.min(r,i),a=new Array(r),l=0;l<s;++l)for(var u=n[l],p=o[l],m=u.length,f=a[l]=new Array(m),g,y=0;y<m;++y)(g=u[y]||p[y])&&(f[y]=g);for(;l<r;++l)a[l]=n[l];return new lt(a,this._parents)}function ng(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var o=e[t],r=o.length-1,i=o[r],s;--r>=0;)(s=o[r])&&(i&&s.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(s,i),i=s);return this}function og(e){e||(e=rg);function t(m,f){return m&&f?e(m.__data__,f.__data__):!m-!f}for(var n=this._groups,o=n.length,r=new Array(o),i=0;i<o;++i){for(var s=n[i],a=s.length,l=r[i]=new Array(a),u,p=0;p<a;++p)(u=s[p])&&(l[p]=u);l.sort(t)}return new lt(r,this._parents).order()}function rg(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function ig(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function sg(){return Array.from(this)}function ag(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,i=o.length;r<i;++r){var s=o[r];if(s)return s}return null}function lg(){let e=0;for(let t of this)++e;return e}function cg(){return!this.node()}function ug(e){for(var t=this._groups,n=0,o=t.length;n<o;++n)for(var r=t[n],i=0,s=r.length,a;i<s;++i)(a=r[i])&&e.call(a,a.__data__,i,r);return this}function dg(e){return function(){this.removeAttribute(e)}}function fg(e){return function(){this.removeAttributeNS(e.space,e.local)}}function pg(e,t){return function(){this.setAttribute(e,t)}}function mg(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function hg(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function gg(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function wg(e,t){var n=wr(e);if(arguments.length<2){var o=this.node();return n.local?o.getAttributeNS(n.space,n.local):o.getAttribute(n)}return this.each((t==null?n.local?fg:dg:typeof t=="function"?n.local?gg:hg:n.local?mg:pg)(n,t))}function yu(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function yg(e){return function(){this.style.removeProperty(e)}}function bg(e,t,n){return function(){this.style.setProperty(e,t,n)}}function vg(e,t,n){return function(){var o=t.apply(this,arguments);o==null?this.style.removeProperty(e):this.style.setProperty(e,o,n)}}function xg(e,t,n){return arguments.length>1?this.each((t==null?yg:typeof t=="function"?vg:bg)(e,t,n??"")):Pn(this.node(),e)}function Pn(e,t){return e.style.getPropertyValue(t)||yu(e).getComputedStyle(e,null).getPropertyValue(t)}function kg(e){return function(){delete this[e]}}function Sg(e,t){return function(){this[e]=t}}function Ng(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function _g(e,t){return arguments.length>1?this.each((t==null?kg:typeof t=="function"?Ng:Sg)(e,t)):this.node()[e]}function bu(e){return e.trim().split(/^|\s+/)}function Ua(e){return e.classList||new vu(e)}function vu(e){this._node=e,this._names=bu(e.getAttribute("class")||"")}vu.prototype={add:function(e){var t=this._names.indexOf(e);t<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function xu(e,t){for(var n=Ua(e),o=-1,r=t.length;++o<r;)n.add(t[o])}function ku(e,t){for(var n=Ua(e),o=-1,r=t.length;++o<r;)n.remove(t[o])}function Eg(e){return function(){xu(this,e)}}function Cg(e){return function(){ku(this,e)}}function Mg(e,t){return function(){(t.apply(this,arguments)?xu:ku)(this,e)}}function Tg(e,t){var n=bu(e+"");if(arguments.length<2){for(var o=Ua(this.node()),r=-1,i=n.length;++r<i;)if(!o.contains(n[r]))return!1;return!0}return this.each((typeof t=="function"?Mg:t?Eg:Cg)(n,t))}function Ag(){this.textContent=""}function Ig(e){return function(){this.textContent=e}}function Og(e){return function(){var t=e.apply(this,arguments);this.textContent=t??""}}function Dg(e){return arguments.length?this.each(e==null?Ag:(typeof e=="function"?Og:Ig)(e)):this.node().textContent}function Pg(){this.innerHTML=""}function Rg(e){return function(){this.innerHTML=e}}function $g(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??""}}function Lg(e){return arguments.length?this.each(e==null?Pg:(typeof e=="function"?$g:Rg)(e)):this.node().innerHTML}function Hg(){this.nextSibling&&this.parentNode.appendChild(this)}function Vg(){return this.each(Hg)}function zg(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function Bg(){return this.each(zg)}function jg(e){var t=typeof e=="function"?e:hu(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function Fg(){return null}function Kg(e,t){var n=typeof e=="function"?e:hu(e),o=t==null?Fg:typeof t=="function"?t:Yi(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),o.apply(this,arguments)||null)})}function qg(){var e=this.parentNode;e&&e.removeChild(this)}function Ug(){return this.each(qg)}function Yg(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Wg(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Xg(e){return this.select(e?Wg:Yg)}function Jg(e){return arguments.length?this.property("__data__",e):this.node().__data__}function Gg(e){return function(t){e.call(this,t,this.__data__)}}function Zg(e){return e.trim().split(/^|\s+/).map(function(t){var n="",o=t.indexOf(".");return o>=0&&(n=t.slice(o+1),t=t.slice(0,o)),{type:t,name:n}})}function Qg(e){return function(){var t=this.__on;if(t){for(var n=0,o=-1,r=t.length,i;n<r;++n)i=t[n],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):t[++o]=i;++o?t.length=o:delete this.__on}}}function ew(e,t,n){return function(){var o=this.__on,r,i=Gg(t);if(o){for(var s=0,a=o.length;s<a;++s)if((r=o[s]).type===e.type&&r.name===e.name){this.removeEventListener(r.type,r.listener,r.options),this.addEventListener(r.type,r.listener=i,r.options=n),r.value=t;return}}this.addEventListener(e.type,i,n),r={type:e.type,name:e.name,value:t,listener:i,options:n},o?o.push(r):this.__on=[r]}}function tw(e,t,n){var o=Zg(e+""),r,i=o.length,s;if(arguments.length<2){var a=this.node().__on;if(a){for(var l=0,u=a.length,p;l<u;++l)for(r=0,p=a[l];r<i;++r)if((s=o[r]).type===p.type&&s.name===p.name)return p.value}return}for(a=t?ew:Qg,r=0;r<i;++r)this.each(a(o[r],t,n));return this}function Su(e,t,n){var o=yu(e),r=o.CustomEvent;typeof r=="function"?r=new r(t,n):(r=o.document.createEvent("Event"),n?(r.initEvent(t,n.bubbles,n.cancelable),r.detail=n.detail):r.initEvent(t,!1,!1)),e.dispatchEvent(r)}function nw(e,t){return function(){return Su(this,e,t)}}function ow(e,t){return function(){return Su(this,e,t.apply(this,arguments))}}function rw(e,t){return this.each((typeof t=="function"?ow:nw)(e,t))}function*iw(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,i=o.length,s;r<i;++r)(s=o[r])&&(yield s)}var Nu=[null];function lt(e,t){this._groups=e,this._parents=t}function Rn(){return new lt([[document.documentElement]],Nu)}function sw(){return this}lt.prototype=Rn.prototype={constructor:lt,select:Oh,selectAll:$h,selectChild:zh,selectChildren:Kh,filter:qh,data:Gh,enter:Uh,exit:Qh,join:eg,merge:tg,selection:sw,order:ng,sort:og,call:ig,nodes:sg,node:ag,size:lg,empty:cg,each:ug,attr:wg,style:xg,property:_g,classed:Tg,text:Dg,html:Lg,raise:Vg,lower:Bg,append:jg,insert:Kg,remove:Ug,clone:Xg,datum:Jg,on:tw,dispatch:rw,[Symbol.iterator]:iw};function Qe(e){return typeof e=="string"?new lt([[document.querySelector(e)]],[document.documentElement]):new lt([[e]],Nu)}var aw=0;function lw(){return new Fa}function Fa(){this._="@"+(++aw).toString(36)}Fa.prototype=lw.prototype={constructor:Fa,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function cw(e){let t;for(;t=e.sourceEvent;)e=t;return e}function rt(e,t){if(e=cw(e),t===void 0&&(t=e.currentTarget),t){var n=t.ownerSVGElement||t;if(n.createSVGPoint){var o=n.createSVGPoint();return o.x=e.clientX,o.y=e.clientY,o=o.matrixTransform(t.getScreenCTM().inverse()),[o.x,o.y]}if(t.getBoundingClientRect){var r=t.getBoundingClientRect();return[e.clientX-r.left-t.clientLeft,e.clientY-r.top-t.clientTop]}}return[e.pageX,e.pageY]}var uw={passive:!1},yr={capture:!0,passive:!1};function Ya(e){e.stopImmediatePropagation()}function mo(e){e.preventDefault(),e.stopImmediatePropagation()}function Xa(e){var t=e.document.documentElement,n=Qe(e).on("dragstart.drag",mo,yr);"onselectstart"in t?n.on("selectstart.drag",mo,yr):(t.__noselect=t.style.MozUserSelect,t.style.MozUserSelect="none")}function Ja(e,t){var n=e.document.documentElement,o=Qe(e).on("dragstart.drag",null);t&&(o.on("click.drag",mo,yr),setTimeout(function(){o.on("click.drag",null)},0)),"onselectstart"in n?o.on("selectstart.drag",null):(n.style.MozUserSelect=n.__noselect,delete n.__noselect)}var Wi=e=>()=>e;function Wa(e,{sourceEvent:t,subject:n,target:o,identifier:r,active:i,x:s,y:a,dx:l,dy:u,dispatch:p}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},subject:{value:n,enumerable:!0,configurable:!0},target:{value:o,enumerable:!0,configurable:!0},identifier:{value:r,enumerable:!0,configurable:!0},active:{value:i,enumerable:!0,configurable:!0},x:{value:s,enumerable:!0,configurable:!0},y:{value:a,enumerable:!0,configurable:!0},dx:{value:l,enumerable:!0,configurable:!0},dy:{value:u,enumerable:!0,configurable:!0},_:{value:p}})}Wa.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function dw(e){return!e.ctrlKey&&!e.button}function fw(){return this.parentNode}function pw(e,t){return t??{x:e.x,y:e.y}}function mw(){return navigator.maxTouchPoints||"ontouchstart"in this}function Ga(){var e=dw,t=fw,n=pw,o=mw,r={},i=Dn("start","drag","end"),s=0,a,l,u,p,m=0;function f(x){x.on("mousedown.drag",g).filter(o).on("touchstart.drag",w).on("touchmove.drag",b,uw).on("touchend.drag touchcancel.drag",N).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function g(x,S){if(!(p||!e.call(this,x,S))){var E=v(this,t.call(this,x,S),x,S,"mouse");E&&(Qe(x.view).on("mousemove.drag",y,yr).on("mouseup.drag",h,yr),Xa(x.view),Ya(x),u=!1,a=x.clientX,l=x.clientY,E("start",x))}}function y(x){if(mo(x),!u){var S=x.clientX-a,E=x.clientY-l;u=S*S+E*E>m}r.mouse("drag",x)}function h(x){Qe(x.view).on("mousemove.drag mouseup.drag",null),Ja(x.view,u),mo(x),r.mouse("end",x)}function w(x,S){if(e.call(this,x,S)){var E=x.changedTouches,T=t.call(this,x,S),M=E.length,D,U;for(D=0;D<M;++D)(U=v(this,T,x,S,E[D].identifier,E[D]))&&(Ya(x),U("start",x,E[D]))}}function b(x){var S=x.changedTouches,E=S.length,T,M;for(T=0;T<E;++T)(M=r[S[T].identifier])&&(mo(x),M("drag",x,S[T]))}function N(x){var S=x.changedTouches,E=S.length,T,M;for(p&&clearTimeout(p),p=setTimeout(function(){p=null},500),T=0;T<E;++T)(M=r[S[T].identifier])&&(Ya(x),M("end",x,S[T]))}function v(x,S,E,T,M,D){var U=i.copy(),H=rt(D||E,S),q,j,_;if((_=n.call(x,new Wa("beforestart",{sourceEvent:E,target:f,identifier:M,active:s,x:H[0],y:H[1],dx:0,dy:0,dispatch:U}),T))!=null)return q=_.x-H[0]||0,j=_.y-H[1]||0,function A(O,R,V){var z=H,Y;switch(O){case"start":r[M]=A,Y=s++;break;case"end":delete r[M],--s;case"drag":H=rt(V||R,S),Y=s;break}U.call(O,x,new Wa(O,{sourceEvent:R,subject:_,target:f,identifier:M,active:Y,x:H[0]+q,y:H[1]+j,dx:H[0]-z[0],dy:H[1]-z[1],dispatch:U}),T)}}return f.filter=function(x){return arguments.length?(e=typeof x=="function"?x:Wi(!!x),f):e},f.container=function(x){return arguments.length?(t=typeof x=="function"?x:Wi(x),f):t},f.subject=function(x){return arguments.length?(n=typeof x=="function"?x:Wi(x),f):n},f.touchable=function(x){return arguments.length?(o=typeof x=="function"?x:Wi(!!x),f):o},f.on=function(){var x=i.on.apply(i,arguments);return x===i?f:x},f.clickDistance=function(x){return arguments.length?(m=(x=+x)*x,f):Math.sqrt(m)},f}function yo(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function xr(e,t){var n=Object.create(e.prototype);for(var o in t)n[o]=t[o];return n}function hn(){}var Vn=.7,wo=1/Vn,ho="\\s*([+-]?\\d+)\\s*",br="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Kt="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",hw=/^#([0-9a-f]{3,8})$/,gw=new RegExp(`^rgb\\(${ho},${ho},${ho}\\)$`),ww=new RegExp(`^rgb\\(${Kt},${Kt},${Kt}\\)$`),yw=new RegExp(`^rgba\\(${ho},${ho},${ho},${br}\\)$`),bw=new RegExp(`^rgba\\(${Kt},${Kt},${Kt},${br}\\)$`),vw=new RegExp(`^hsl\\(${br},${Kt},${Kt}\\)$`),xw=new RegExp(`^hsla\\(${br},${Kt},${Kt},${br}\\)$`),_u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};yo(hn,tn,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Eu,formatHex:Eu,formatHex8:kw,formatHsl:Sw,formatRgb:Cu,toString:Cu});function Eu(){return this.rgb().formatHex()}function kw(){return this.rgb().formatHex8()}function Sw(){return $u(this).formatHsl()}function Cu(){return this.rgb().formatRgb()}function tn(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=hw.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?Mu(t):n===3?new qe(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?Xi(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?Xi(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=gw.exec(e))?new qe(t[1],t[2],t[3],1):(t=ww.exec(e))?new qe(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=yw.exec(e))?Xi(t[1],t[2],t[3],t[4]):(t=bw.exec(e))?Xi(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=vw.exec(e))?Iu(t[1],t[2]/100,t[3]/100,1):(t=xw.exec(e))?Iu(t[1],t[2]/100,t[3]/100,t[4]):_u.hasOwnProperty(e)?Mu(_u[e]):e==="transparent"?new qe(NaN,NaN,NaN,0):null}function Mu(e){return new qe(e>>16&255,e>>8&255,e&255,1)}function Xi(e,t,n,o){return o<=0&&(e=t=n=NaN),new qe(e,t,n,o)}function ol(e){return e instanceof hn||(e=tn(e)),e?(e=e.rgb(),new qe(e.r,e.g,e.b,e.opacity)):new qe}function kr(e,t,n,o){return arguments.length===1?ol(e):new qe(e,t,n,o??1)}function qe(e,t,n,o){this.r=+e,this.g=+t,this.b=+n,this.opacity=+o}yo(qe,kr,xr(hn,{brighter(e){return e=e==null?wo:Math.pow(wo,e),new qe(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?Vn:Math.pow(Vn,e),new qe(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new qe(Ln(this.r),Ln(this.g),Ln(this.b),Gi(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Tu,formatHex:Tu,formatHex8:Nw,formatRgb:Au,toString:Au}));function Tu(){return`#${$n(this.r)}${$n(this.g)}${$n(this.b)}`}function Nw(){return`#${$n(this.r)}${$n(this.g)}${$n(this.b)}${$n((isNaN(this.opacity)?1:this.opacity)*255)}`}function Au(){let e=Gi(this.opacity);return`${e===1?"rgb(":"rgba("}${Ln(this.r)}, ${Ln(this.g)}, ${Ln(this.b)}${e===1?")":`, ${e})`}`}function Gi(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function Ln(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function $n(e){return e=Ln(e),(e<16?"0":"")+e.toString(16)}function Iu(e,t,n,o){return o<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new It(e,t,n,o)}function $u(e){if(e instanceof It)return new It(e.h,e.s,e.l,e.opacity);if(e instanceof hn||(e=tn(e)),!e)return new It;if(e instanceof It)return e;e=e.rgb();var t=e.r/255,n=e.g/255,o=e.b/255,r=Math.min(t,n,o),i=Math.max(t,n,o),s=NaN,a=i-r,l=(i+r)/2;return a?(t===i?s=(n-o)/a+(n<o)*6:n===i?s=(o-t)/a+2:s=(t-n)/a+4,a/=l<.5?i+r:2-i-r,s*=60):a=l>0&&l<1?0:s,new It(s,a,l,e.opacity)}function Qi(e,t,n,o){return arguments.length===1?$u(e):new It(e,t,n,o??1)}function It(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}yo(It,Qi,xr(hn,{brighter(e){return e=e==null?wo:Math.pow(wo,e),new It(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Vn:Math.pow(Vn,e),new It(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,o=n+(n<.5?n:1-n)*t,r=2*n-o;return new qe(Za(e>=240?e-240:e+120,r,o),Za(e,r,o),Za(e<120?e+240:e-120,r,o),this.opacity)},clamp(){return new It(Ou(this.h),Ji(this.s),Ji(this.l),Gi(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=Gi(this.opacity);return`${e===1?"hsl(":"hsla("}${Ou(this.h)}, ${Ji(this.s)*100}%, ${Ji(this.l)*100}%${e===1?")":`, ${e})`}`}}));function Ou(e){return e=(e||0)%360,e<0?e+360:e}function Ji(e){return Math.max(0,Math.min(1,e||0))}function Za(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}var Lu=Math.PI/180,Hu=180/Math.PI,Zi=18,Vu=.96422,zu=1,Bu=.82521,ju=4/29,go=6/29,Fu=3*go*go,_w=go*go*go;function Ku(e){if(e instanceof qt)return new qt(e.l,e.a,e.b,e.opacity);if(e instanceof en)return Uu(e);e instanceof qe||(e=ol(e));var t=nl(e.r),n=nl(e.g),o=nl(e.b),r=Qa((.2225045*t+.7168786*n+.0606169*o)/zu),i,s;return t===n&&n===o?i=s=r:(i=Qa((.4360747*t+.3850649*n+.1430804*o)/Vu),s=Qa((.0139322*t+.0971045*n+.7141733*o)/Bu)),new qt(116*r-16,500*(i-r),200*(r-s),e.opacity)}function qu(e,t,n,o){return arguments.length===1?Ku(e):new qt(e,t,n,o??1)}function qt(e,t,n,o){this.l=+e,this.a=+t,this.b=+n,this.opacity=+o}yo(qt,qu,xr(hn,{brighter(e){return new qt(this.l+Zi*(e??1),this.a,this.b,this.opacity)},darker(e){return new qt(this.l-Zi*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=Vu*el(t),e=zu*el(e),n=Bu*el(n),new qe(tl(3.1338561*t-1.6168667*e-.4906146*n),tl(-.9787684*t+1.9161415*e+.033454*n),tl(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function Qa(e){return e>_w?Math.pow(e,1/3):e/Fu+ju}function el(e){return e>go?e*e*e:Fu*(e-ju)}function tl(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function nl(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function Ew(e){if(e instanceof en)return new en(e.h,e.c,e.l,e.opacity);if(e instanceof qt||(e=Ku(e)),e.a===0&&e.b===0)return new en(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*Hu;return new en(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function es(e,t,n,o){return arguments.length===1?Ew(e):new en(e,t,n,o??1)}function en(e,t,n,o){this.h=+e,this.c=+t,this.l=+n,this.opacity=+o}function Uu(e){if(isNaN(e.h))return new qt(e.l,0,0,e.opacity);var t=e.h*Lu;return new qt(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}yo(en,es,xr(hn,{brighter(e){return new en(this.h,this.c,this.l+Zi*(e??1),this.opacity)},darker(e){return new en(this.h,this.c,this.l-Zi*(e??1),this.opacity)},rgb(){return Uu(this).rgb()}}));var Yu=-.14861,rl=1.78277,il=-.29227,ts=-.90649,vr=1.97294,Du=vr*ts,Pu=vr*rl,Ru=rl*il-ts*Yu;function Cw(e){if(e instanceof Hn)return new Hn(e.h,e.s,e.l,e.opacity);e instanceof qe||(e=ol(e));var t=e.r/255,n=e.g/255,o=e.b/255,r=(Ru*o+Du*t-Pu*n)/(Ru+Du-Pu),i=o-r,s=(vr*(n-r)-il*i)/ts,a=Math.sqrt(s*s+i*i)/(vr*r*(1-r)),l=a?Math.atan2(s,i)*Hu-120:NaN;return new Hn(l<0?l+360:l,a,r,e.opacity)}function ns(e,t,n,o){return arguments.length===1?Cw(e):new Hn(e,t,n,o??1)}function Hn(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}yo(Hn,ns,xr(hn,{brighter(e){return e=e==null?wo:Math.pow(wo,e),new Hn(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Vn:Math.pow(Vn,e),new Hn(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*Lu,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),o=Math.cos(e),r=Math.sin(e);return new qe(255*(t+n*(Yu*o+rl*r)),255*(t+n*(il*o+ts*r)),255*(t+n*(vr*o)),this.opacity)}}));function Ju(e,t,n,o,r){var i=e*e,s=i*e;return((1-3*e+3*i-s)*t+(4-6*i+3*s)*n+(1+3*e+3*i-3*s)*o+s*r)/6}function Mw(e){var t=e.length-1;return function(n){var o=n<=0?n=0:n>=1?(n=1,t-1):Math.floor(n*t),r=e[o],i=e[o+1],s=o>0?e[o-1]:2*r-i,a=o<t-1?e[o+2]:2*i-r;return Ju((n-o/t)*t,s,r,i,a)}}function Tw(e){var t=e.length;return function(n){var o=Math.floor(((n%=1)<0?++n:n)*t),r=e[(o+t-1)%t],i=e[o%t],s=e[(o+1)%t],a=e[(o+2)%t];return Ju((n-o/t)*t,r,i,s,a)}}var rs=e=>()=>e;function Gu(e,t){return function(n){return e+n*t}}function Aw(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(o){return Math.pow(e+o*t,n)}}function cl(e,t){var n=t-e;return n?Gu(e,n>180||n<-180?n-360*Math.round(n/360):n):rs(isNaN(e)?t:e)}function Iw(e){return(e=+e)==1?it:function(t,n){return n-t?Aw(t,n,e):rs(isNaN(t)?n:t)}}function it(e,t){var n=t-e;return n?Gu(e,n):rs(isNaN(e)?t:e)}var Sr=(function e(t){var n=Iw(t);function o(r,i){var s=n((r=kr(r)).r,(i=kr(i)).r),a=n(r.g,i.g),l=n(r.b,i.b),u=it(r.opacity,i.opacity);return function(p){return r.r=s(p),r.g=a(p),r.b=l(p),r.opacity=u(p),r+""}}return o.gamma=e,o})(1);function Zu(e){return function(t){var n=t.length,o=new Array(n),r=new Array(n),i=new Array(n),s,a;for(s=0;s<n;++s)a=kr(t[s]),o[s]=a.r||0,r[s]=a.g||0,i[s]=a.b||0;return o=e(o),r=e(r),i=e(i),a.opacity=1,function(l){return a.r=o(l),a.g=r(l),a.b=i(l),a+""}}}var $E=Zu(Mw),LE=Zu(Tw);function Ow(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,o=t.slice(),r;return function(i){for(r=0;r<n;++r)o[r]=e[r]*(1-i)+t[r]*i;return o}}function Dw(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Pw(e,t){var n=t?t.length:0,o=e?Math.min(n,e.length):0,r=new Array(o),i=new Array(n),s;for(s=0;s<o;++s)r[s]=bo(e[s],t[s]);for(;s<n;++s)i[s]=t[s];return function(a){for(s=0;s<o;++s)i[s]=r[s](a);return i}}function Rw(e,t){var n=new Date;return e=+e,t=+t,function(o){return n.setTime(e*(1-o)+t*o),n}}function Ot(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function $w(e,t){var n={},o={},r;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(r in t)r in e?n[r]=bo(e[r],t[r]):o[r]=t[r];return function(i){for(r in n)o[r]=n[r](i);return o}}var al=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,sl=new RegExp(al.source,"g");function Lw(e){return function(){return e}}function Hw(e){return function(t){return e(t)+""}}function ul(e,t){var n=al.lastIndex=sl.lastIndex=0,o,r,i,s=-1,a=[],l=[];for(e=e+"",t=t+"";(o=al.exec(e))&&(r=sl.exec(t));)(i=r.index)>n&&(i=t.slice(n,i),a[s]?a[s]+=i:a[++s]=i),(o=o[0])===(r=r[0])?a[s]?a[s]+=r:a[++s]=r:(a[++s]=null,l.push({i:s,x:Ot(o,r)})),n=sl.lastIndex;return n<t.length&&(i=t.slice(n),a[s]?a[s]+=i:a[++s]=i),a.length<2?l[0]?Hw(l[0].x):Lw(t):(t=l.length,function(u){for(var p=0,m;p<t;++p)a[(m=l[p]).i]=m.x(u);return a.join("")})}function bo(e,t){var n=typeof t,o;return t==null||n==="boolean"?rs(t):(n==="number"?Ot:n==="string"?(o=tn(t))?(t=o,Sr):ul:t instanceof tn?Sr:t instanceof Date?Rw:Dw(t)?Ow:Array.isArray(t)?Pw:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?$w:Ot)(e,t)}var Wu=180/Math.PI,ll={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function Qu(e,t,n,o,r,i){var s,a,l;return(s=Math.sqrt(e*e+t*t))&&(e/=s,t/=s),(l=e*n+t*o)&&(n-=e*l,o-=t*l),(a=Math.sqrt(n*n+o*o))&&(n/=a,o/=a,l/=a),e*o<t*n&&(e=-e,t=-t,l=-l,s=-s),{translateX:r,translateY:i,rotate:Math.atan2(t,e)*Wu,skewX:Math.atan(l)*Wu,scaleX:s,scaleY:a}}var os;function Vw(e){let t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?ll:Qu(t.a,t.b,t.c,t.d,t.e,t.f)}function zw(e){return e==null||(os||(os=document.createElementNS("http://www.w3.org/2000/svg","g")),os.setAttribute("transform",e),!(e=os.transform.baseVal.consolidate()))?ll:(e=e.matrix,Qu(e.a,e.b,e.c,e.d,e.e,e.f))}function ed(e,t,n,o){function r(u){return u.length?u.pop()+" ":""}function i(u,p,m,f,g,y){if(u!==m||p!==f){var h=g.push("translate(",null,t,null,n);y.push({i:h-4,x:Ot(u,m)},{i:h-2,x:Ot(p,f)})}else(m||f)&&g.push("translate("+m+t+f+n)}function s(u,p,m,f){u!==p?(u-p>180?p+=360:p-u>180&&(u+=360),f.push({i:m.push(r(m)+"rotate(",null,o)-2,x:Ot(u,p)})):p&&m.push(r(m)+"rotate("+p+o)}function a(u,p,m,f){u!==p?f.push({i:m.push(r(m)+"skewX(",null,o)-2,x:Ot(u,p)}):p&&m.push(r(m)+"skewX("+p+o)}function l(u,p,m,f,g,y){if(u!==m||p!==f){var h=g.push(r(g)+"scale(",null,",",null,")");y.push({i:h-4,x:Ot(u,m)},{i:h-2,x:Ot(p,f)})}else(m!==1||f!==1)&&g.push(r(g)+"scale("+m+","+f+")")}return function(u,p){var m=[],f=[];return u=e(u),p=e(p),i(u.translateX,u.translateY,p.translateX,p.translateY,m,f),s(u.rotate,p.rotate,m,f),a(u.skewX,p.skewX,m,f),l(u.scaleX,u.scaleY,p.scaleX,p.scaleY,m,f),u=p=null,function(g){for(var y=-1,h=f.length,w;++y<h;)m[(w=f[y]).i]=w.x(g);return m.join("")}}}var td=ed(Vw,"px, ","px)","deg)"),nd=ed(zw,", ",")",")"),Bw=1e-12;function Xu(e){return((e=Math.exp(e))+1/e)/2}function jw(e){return((e=Math.exp(e))-1/e)/2}function Fw(e){return((e=Math.exp(2*e))-1)/(e+1)}var vo=(function e(t,n,o){function r(i,s){var a=i[0],l=i[1],u=i[2],p=s[0],m=s[1],f=s[2],g=p-a,y=m-l,h=g*g+y*y,w,b;if(h<Bw)b=Math.log(f/u)/t,w=function(T){return[a+T*g,l+T*y,u*Math.exp(t*T*b)]};else{var N=Math.sqrt(h),v=(f*f-u*u+o*h)/(2*u*n*N),x=(f*f-u*u-o*h)/(2*f*n*N),S=Math.log(Math.sqrt(v*v+1)-v),E=Math.log(Math.sqrt(x*x+1)-x);b=(E-S)/t,w=function(T){var M=T*b,D=Xu(S),U=u/(n*N)*(D*Fw(t*M+S)-jw(S));return[a+U*g,l+U*y,u*D/Xu(t*M+S)]}}return w.duration=Math.abs(b)*1e3*t/Math.SQRT2,w}return r.rho=function(i){var s=Math.max(.001,+i),a=s*s,l=a*a;return e(s,a,l)},r})(Math.SQRT2,2,4);function od(e){return function(t,n){var o=e((t=Qi(t)).h,(n=Qi(n)).h),r=it(t.s,n.s),i=it(t.l,n.l),s=it(t.opacity,n.opacity);return function(a){return t.h=o(a),t.s=r(a),t.l=i(a),t.opacity=s(a),t+""}}}var HE=od(cl),VE=od(it);function rd(e){return function(t,n){var o=e((t=es(t)).h,(n=es(n)).h),r=it(t.c,n.c),i=it(t.l,n.l),s=it(t.opacity,n.opacity);return function(a){return t.h=o(a),t.c=r(a),t.l=i(a),t.opacity=s(a),t+""}}}var zE=rd(cl),BE=rd(it);function id(e){return(function t(n){n=+n;function o(r,i){var s=e((r=ns(r)).h,(i=ns(i)).h),a=it(r.s,i.s),l=it(r.l,i.l),u=it(r.opacity,i.opacity);return function(p){return r.h=s(p),r.s=a(p),r.l=l(Math.pow(p,n)),r.opacity=u(p),r+""}}return o.gamma=t,o})(1)}var jE=id(cl),FE=id(it);var xo=0,_r=0,Nr=0,ad=1e3,is,Er,ss=0,zn=0,ls=0,Cr=typeof performance=="object"&&performance.now?performance:Date,ld=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function cs(){return zn||(ld(Kw),zn=Cr.now()+ls)}function Kw(){zn=0}function as(){this._call=this._time=this._next=null}as.prototype=fl.prototype={constructor:as,restart:function(e,t,n){if(typeof e!="function")throw new TypeError("callback is not a function");n=(n==null?cs():+n)+(t==null?0:+t),!this._next&&Er!==this&&(Er?Er._next=this:is=this,Er=this),this._call=e,this._time=n,dl()},stop:function(){this._call&&(this._call=null,this._time=1/0,dl())}};function fl(e,t,n){var o=new as;return o.restart(e,t,n),o}function qw(){cs(),++xo;for(var e=is,t;e;)(t=zn-e._time)>=0&&e._call.call(void 0,t),e=e._next;--xo}function sd(){zn=(ss=Cr.now())+ls,xo=_r=0;try{qw()}finally{xo=0,Yw(),zn=0}}function Uw(){var e=Cr.now(),t=e-ss;t>ad&&(ls-=t,ss=e)}function Yw(){for(var e,t=is,n,o=1/0;t;)t._call?(o>t._time&&(o=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:is=n);Er=e,dl(o)}function dl(e){if(!xo){_r&&(_r=clearTimeout(_r));var t=e-zn;t>24?(e<1/0&&(_r=setTimeout(sd,Math.ceil(e-Cr.now()-ls)+1)),Nr&&(Nr=clearInterval(Nr))):(Nr||(ss=Cr.now(),Nr=setInterval(Uw,ad)),xo=1,ld(sd))}}function pl(e,t,n){var o=new as;return t=t==null?0:+t,o.restart(r=>{o.stop(),e(r+t)},t,n),o}function ud(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var ml=3,UE=(function e(t){t=+t;function n(o){return Math.pow(o,t)}return n.exponent=e,n})(ml),YE=(function e(t){t=+t;function n(o){return 1-Math.pow(1-o,t)}return n.exponent=e,n})(ml),WE=(function e(t){t=+t;function n(o){return((o*=2)<=1?Math.pow(o,t):2-Math.pow(2-o,t))/2}return n.exponent=e,n})(ml),Ww=Math.PI,XE=Ww/2;function us(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var cd=4/11,JE=6/11,GE=8/11,ZE=3/4,QE=9/11,eC=10/11,tC=15/16,nC=21/22,oC=63/64,rC=1/cd/cd;var hl=1.70158,iC=(function e(t){t=+t;function n(o){return(o=+o)*o*(t*(o-1)+o)}return n.overshoot=e,n})(hl),sC=(function e(t){t=+t;function n(o){return--o*o*((o+1)*t+o)+1}return n.overshoot=e,n})(hl),aC=(function e(t){t=+t;function n(o){return((o*=2)<1?o*o*((t+1)*o-t):(o-=2)*o*((t+1)*o+t)+2)/2}return n.overshoot=e,n})(hl),ko=2*Math.PI,gl=1,wl=.3,lC=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=ko);function r(i){return t*us(- --i)*Math.sin((o-i)/n)}return r.amplitude=function(i){return e(i,n*ko)},r.period=function(i){return e(t,i)},r})(gl,wl),cC=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=ko);function r(i){return 1-t*us(i=+i)*Math.sin((i+o)/n)}return r.amplitude=function(i){return e(i,n*ko)},r.period=function(i){return e(t,i)},r})(gl,wl),uC=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=ko);function r(i){return((i=i*2-1)<0?t*us(-i)*Math.sin((o-i)/n):2-t*us(i)*Math.sin((o+i)/n))/2}return r.amplitude=function(i){return e(i,n*ko)},r.period=function(i){return e(t,i)},r})(gl,wl);var Xw=Dn("start","end","cancel","interrupt"),Jw=[],pd=0,dd=1,yl=2,ds=3,fd=4,bl=5,fs=6;function ps(e,t,n,o,r,i){var s=e.__transition;if(!s)e.__transition={};else if(n in s)return;Gw(e,n,{name:t,index:o,group:r,on:Xw,tween:Jw,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:pd})}function vl(e,t){var n=Dt(e,t);if(n.state>pd)throw new Error("too late; already scheduled");return n}function Ut(e,t){var n=Dt(e,t);if(n.state>ds)throw new Error("too late; already running");return n}function Dt(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw new Error("transition not found");return n}function Gw(e,t,n){var o=e.__transition,r;o[t]=n,n.timer=fl(i,0,n.time);function i(u){n.state=dd,n.timer.restart(s,n.delay,n.time),n.delay<=u&&s(u-n.delay)}function s(u){var p,m,f,g;if(n.state!==dd)return l();for(p in o)if(g=o[p],g.name===n.name){if(g.state===ds)return pl(s);g.state===fd?(g.state=fs,g.timer.stop(),g.on.call("interrupt",e,e.__data__,g.index,g.group),delete o[p]):+p<t&&(g.state=fs,g.timer.stop(),g.on.call("cancel",e,e.__data__,g.index,g.group),delete o[p])}if(pl(function(){n.state===ds&&(n.state=fd,n.timer.restart(a,n.delay,n.time),a(u))}),n.state=yl,n.on.call("start",e,e.__data__,n.index,n.group),n.state===yl){for(n.state=ds,r=new Array(f=n.tween.length),p=0,m=-1;p<f;++p)(g=n.tween[p].value.call(e,e.__data__,n.index,n.group))&&(r[++m]=g);r.length=m+1}}function a(u){for(var p=u<n.duration?n.ease.call(null,u/n.duration):(n.timer.restart(l),n.state=bl,1),m=-1,f=r.length;++m<f;)r[m].call(e,p);n.state===bl&&(n.on.call("end",e,e.__data__,n.index,n.group),l())}function l(){n.state=fs,n.timer.stop(),delete o[t];for(var u in o)return;delete e.__transition}}function Mr(e,t){var n=e.__transition,o,r,i=!0,s;if(n){t=t==null?null:t+"";for(s in n){if((o=n[s]).name!==t){i=!1;continue}r=o.state>yl&&o.state<bl,o.state=fs,o.timer.stop(),o.on.call(r?"interrupt":"cancel",e,e.__data__,o.index,o.group),delete n[s]}i&&delete e.__transition}}function Zw(e){return this.each(function(){Mr(this,e)})}function Qw(e,t){var n,o;return function(){var r=Ut(this,e),i=r.tween;if(i!==n){o=n=i;for(var s=0,a=o.length;s<a;++s)if(o[s].name===t){o=o.slice(),o.splice(s,1);break}}r.tween=o}}function ey(e,t,n){var o,r;if(typeof n!="function")throw new Error;return function(){var i=Ut(this,e),s=i.tween;if(s!==o){r=(o=s).slice();for(var a={name:t,value:n},l=0,u=r.length;l<u;++l)if(r[l].name===t){r[l]=a;break}l===u&&r.push(a)}i.tween=r}}function ty(e,t){var n=this._id;if(e+="",arguments.length<2){for(var o=Dt(this.node(),n).tween,r=0,i=o.length,s;r<i;++r)if((s=o[r]).name===e)return s.value;return null}return this.each((t==null?Qw:ey)(n,e,t))}function xl(e,t,n){var o=e._id;return e.each(function(){var r=Ut(this,o);(r.value||(r.value={}))[t]=n.apply(this,arguments)}),function(r){return Dt(r,o).value[t]}}function md(e,t){var n;return(typeof t=="number"?Ot:t instanceof tn?Sr:(n=tn(t))?(t=n,Sr):ul)(e,t)}function ny(e){return function(){this.removeAttribute(e)}}function oy(e){return function(){this.removeAttributeNS(e.space,e.local)}}function ry(e,t,n){var o,r=n+"",i;return function(){var s=this.getAttribute(e);return s===r?null:s===o?i:i=t(o=s,n)}}function iy(e,t,n){var o,r=n+"",i;return function(){var s=this.getAttributeNS(e.space,e.local);return s===r?null:s===o?i:i=t(o=s,n)}}function sy(e,t,n){var o,r,i;return function(){var s,a=n(this),l;return a==null?void this.removeAttribute(e):(s=this.getAttribute(e),l=a+"",s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a)))}}function ay(e,t,n){var o,r,i;return function(){var s,a=n(this),l;return a==null?void this.removeAttributeNS(e.space,e.local):(s=this.getAttributeNS(e.space,e.local),l=a+"",s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a)))}}function ly(e,t){var n=wr(e),o=n==="transform"?nd:md;return this.attrTween(e,typeof t=="function"?(n.local?ay:sy)(n,o,xl(this,"attr."+e,t)):t==null?(n.local?oy:ny)(n):(n.local?iy:ry)(n,o,t))}function cy(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function uy(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function dy(e,t){var n,o;function r(){var i=t.apply(this,arguments);return i!==o&&(n=(o=i)&&uy(e,i)),n}return r._value=t,r}function fy(e,t){var n,o;function r(){var i=t.apply(this,arguments);return i!==o&&(n=(o=i)&&cy(e,i)),n}return r._value=t,r}function py(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!="function")throw new Error;var o=wr(e);return this.tween(n,(o.local?dy:fy)(o,t))}function my(e,t){return function(){vl(this,e).delay=+t.apply(this,arguments)}}function hy(e,t){return t=+t,function(){vl(this,e).delay=t}}function gy(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?my:hy)(t,e)):Dt(this.node(),t).delay}function wy(e,t){return function(){Ut(this,e).duration=+t.apply(this,arguments)}}function yy(e,t){return t=+t,function(){Ut(this,e).duration=t}}function by(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?wy:yy)(t,e)):Dt(this.node(),t).duration}function vy(e,t){if(typeof t!="function")throw new Error;return function(){Ut(this,e).ease=t}}function xy(e){var t=this._id;return arguments.length?this.each(vy(t,e)):Dt(this.node(),t).ease}function ky(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!="function")throw new Error;Ut(this,e).ease=n}}function Sy(e){if(typeof e!="function")throw new Error;return this.each(ky(this._id,e))}function Ny(e){typeof e!="function"&&(e=qa(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=[],l,u=0;u<s;++u)(l=i[u])&&e.call(l,l.__data__,u,i)&&a.push(l);return new on(o,this._parents,this._name,this._id)}function _y(e){if(e._id!==this._id)throw new Error;for(var t=this._groups,n=e._groups,o=t.length,r=n.length,i=Math.min(o,r),s=new Array(o),a=0;a<i;++a)for(var l=t[a],u=n[a],p=l.length,m=s[a]=new Array(p),f,g=0;g<p;++g)(f=l[g]||u[g])&&(m[g]=f);for(;a<o;++a)s[a]=t[a];return new on(s,this._parents,this._name,this._id)}function Ey(e){return(e+"").trim().split(/^|\s+/).every(function(t){var n=t.indexOf(".");return n>=0&&(t=t.slice(0,n)),!t||t==="start"})}function Cy(e,t,n){var o,r,i=Ey(t)?vl:Ut;return function(){var s=i(this,e),a=s.on;a!==o&&(r=(o=a).copy()).on(t,n),s.on=r}}function My(e,t){var n=this._id;return arguments.length<2?Dt(this.node(),n).on.on(e):this.each(Cy(n,e,t))}function Ty(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function Ay(){return this.on("end.remove",Ty(this._id))}function Iy(e){var t=this._name,n=this._id;typeof e!="function"&&(e=Yi(e));for(var o=this._groups,r=o.length,i=new Array(r),s=0;s<r;++s)for(var a=o[s],l=a.length,u=i[s]=new Array(l),p,m,f=0;f<l;++f)(p=a[f])&&(m=e.call(p,p.__data__,f,a))&&("__data__"in p&&(m.__data__=p.__data__),u[f]=m,ps(u[f],t,n,f,u,Dt(p,n)));return new on(i,this._parents,t,n)}function Oy(e){var t=this._name,n=this._id;typeof e!="function"&&(e=Ka(e));for(var o=this._groups,r=o.length,i=[],s=[],a=0;a<r;++a)for(var l=o[a],u=l.length,p,m=0;m<u;++m)if(p=l[m]){for(var f=e.call(p,p.__data__,m,l),g,y=Dt(p,n),h=0,w=f.length;h<w;++h)(g=f[h])&&ps(g,t,n,h,f,y);i.push(f),s.push(p)}return new on(i,s,t,n)}var Dy=Rn.prototype.constructor;function Py(){return new Dy(this._groups,this._parents)}function Ry(e,t){var n,o,r;return function(){var i=Pn(this,e),s=(this.style.removeProperty(e),Pn(this,e));return i===s?null:i===n&&s===o?r:r=t(n=i,o=s)}}function hd(e){return function(){this.style.removeProperty(e)}}function $y(e,t,n){var o,r=n+"",i;return function(){var s=Pn(this,e);return s===r?null:s===o?i:i=t(o=s,n)}}function Ly(e,t,n){var o,r,i;return function(){var s=Pn(this,e),a=n(this),l=a+"";return a==null&&(l=a=(this.style.removeProperty(e),Pn(this,e))),s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a))}}function Hy(e,t){var n,o,r,i="style."+t,s="end."+i,a;return function(){var l=Ut(this,e),u=l.on,p=l.value[i]==null?a||(a=hd(t)):void 0;(u!==n||r!==p)&&(o=(n=u).copy()).on(s,r=p),l.on=o}}function Vy(e,t,n){var o=(e+="")=="transform"?td:md;return t==null?this.styleTween(e,Ry(e,o)).on("end.style."+e,hd(e)):typeof t=="function"?this.styleTween(e,Ly(e,o,xl(this,"style."+e,t))).each(Hy(this._id,e)):this.styleTween(e,$y(e,o,t),n).on("end.style."+e,null)}function zy(e,t,n){return function(o){this.style.setProperty(e,t.call(this,o),n)}}function By(e,t,n){var o,r;function i(){var s=t.apply(this,arguments);return s!==r&&(o=(r=s)&&zy(e,s,n)),o}return i._value=t,i}function jy(e,t,n){var o="style."+(e+="");if(arguments.length<2)return(o=this.tween(o))&&o._value;if(t==null)return this.tween(o,null);if(typeof t!="function")throw new Error;return this.tween(o,By(e,t,n??""))}function Fy(e){return function(){this.textContent=e}}function Ky(e){return function(){var t=e(this);this.textContent=t??""}}function qy(e){return this.tween("text",typeof e=="function"?Ky(xl(this,"text",e)):Fy(e==null?"":e+""))}function Uy(e){return function(t){this.textContent=e.call(this,t)}}function Yy(e){var t,n;function o(){var r=e.apply(this,arguments);return r!==n&&(t=(n=r)&&Uy(r)),t}return o._value=e,o}function Wy(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;return this.tween(t,Yy(e))}function Xy(){for(var e=this._name,t=this._id,n=gd(),o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,l,u=0;u<a;++u)if(l=s[u]){var p=Dt(l,t);ps(l,e,n,u,s,{time:p.time+p.delay+p.duration,delay:0,duration:p.duration,ease:p.ease})}return new on(o,this._parents,e,n)}function Jy(){var e,t,n=this,o=n._id,r=n.size();return new Promise(function(i,s){var a={value:s},l={value:function(){--r===0&&i()}};n.each(function(){var u=Ut(this,o),p=u.on;p!==e&&(t=(e=p).copy(),t._.cancel.push(a),t._.interrupt.push(a),t._.end.push(l)),u.on=t}),r===0&&i()})}var Gy=0;function on(e,t,n,o){this._groups=e,this._parents=t,this._name=n,this._id=o}function Zy(e){return Rn().transition(e)}function gd(){return++Gy}var nn=Rn.prototype;on.prototype=Zy.prototype={constructor:on,select:Iy,selectAll:Oy,selectChild:nn.selectChild,selectChildren:nn.selectChildren,filter:Ny,merge:_y,selection:Py,transition:Xy,call:nn.call,nodes:nn.nodes,node:nn.node,size:nn.size,empty:nn.empty,each:nn.each,on:My,attr:ly,attrTween:py,style:Vy,styleTween:jy,text:qy,textTween:Wy,remove:Ay,tween:ty,delay:gy,duration:by,ease:xy,easeVarying:Sy,end:Jy,[Symbol.iterator]:nn[Symbol.iterator]};var Qy={time:null,delay:0,duration:250,ease:ud};function eb(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw new Error(`transition ${t} not found`);return n}function tb(e){var t,n;e instanceof on?(t=e._id,e=e._name):(t=gd(),(n=Qy).time=cs(),e=e==null?null:e+"");for(var o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,l,u=0;u<a;++u)(l=s[u])&&ps(l,e,t,u,s,n||eb(l,t));return new on(o,this._parents,e,t)}Rn.prototype.interrupt=Zw;Rn.prototype.transition=tb;var ms=e=>()=>e;function nb(e,{sourceEvent:t,target:n,transform:o,dispatch:r}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},transform:{value:o,enumerable:!0,configurable:!0},_:{value:r}})}function rn(e,t,n){this.k=e,this.x=t,this.y=n}rn.prototype={constructor:rn,scale:function(e){return e===1?this:new rn(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new rn(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var Ar=new rn(1,0,0);Sl.prototype=rn.prototype;function Sl(e){for(;!e.__zoom;)if(!(e=e.parentNode))return Ar;return e.__zoom}function kl(e){e.stopImmediatePropagation()}function Tr(e){e.preventDefault(),e.stopImmediatePropagation()}function ob(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function rb(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function wd(){return this.__zoom||Ar}function ib(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function sb(){return navigator.maxTouchPoints||"ontouchstart"in this}function ab(e,t,n){var o=e.invertX(t[0][0])-n[0][0],r=e.invertX(t[1][0])-n[1][0],i=e.invertY(t[0][1])-n[0][1],s=e.invertY(t[1][1])-n[1][1];return e.translate(r>o?(o+r)/2:Math.min(0,o)||Math.max(0,r),s>i?(i+s)/2:Math.min(0,i)||Math.max(0,s))}function Nl(){var e=ob,t=rb,n=ab,o=ib,r=sb,i=[0,1/0],s=[[-1/0,-1/0],[1/0,1/0]],a=250,l=vo,u=Dn("start","zoom","end"),p,m,f,g=500,y=150,h=0,w=10;function b(_){_.property("__zoom",wd).on("wheel.zoom",M,{passive:!1}).on("mousedown.zoom",D).on("dblclick.zoom",U).filter(r).on("touchstart.zoom",H).on("touchmove.zoom",q).on("touchend.zoom touchcancel.zoom",j).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}b.transform=function(_,A,O,R){var V=_.selection?_.selection():_;V.property("__zoom",wd),_!==V?S(_,A,O,R):V.interrupt().each(function(){E(this,arguments).event(R).start().zoom(null,typeof A=="function"?A.apply(this,arguments):A).end()})},b.scaleBy=function(_,A,O,R){b.scaleTo(_,function(){var V=this.__zoom.k,z=typeof A=="function"?A.apply(this,arguments):A;return V*z},O,R)},b.scaleTo=function(_,A,O,R){b.transform(_,function(){var V=t.apply(this,arguments),z=this.__zoom,Y=O==null?x(V):typeof O=="function"?O.apply(this,arguments):O,W=z.invert(Y),J=typeof A=="function"?A.apply(this,arguments):A;return n(v(N(z,J),Y,W),V,s)},O,R)},b.translateBy=function(_,A,O,R){b.transform(_,function(){return n(this.__zoom.translate(typeof A=="function"?A.apply(this,arguments):A,typeof O=="function"?O.apply(this,arguments):O),t.apply(this,arguments),s)},null,R)},b.translateTo=function(_,A,O,R,V){b.transform(_,function(){var z=t.apply(this,arguments),Y=this.__zoom,W=R==null?x(z):typeof R=="function"?R.apply(this,arguments):R;return n(Ar.translate(W[0],W[1]).scale(Y.k).translate(typeof A=="function"?-A.apply(this,arguments):-A,typeof O=="function"?-O.apply(this,arguments):-O),z,s)},R,V)};function N(_,A){return A=Math.max(i[0],Math.min(i[1],A)),A===_.k?_:new rn(A,_.x,_.y)}function v(_,A,O){var R=A[0]-O[0]*_.k,V=A[1]-O[1]*_.k;return R===_.x&&V===_.y?_:new rn(_.k,R,V)}function x(_){return[(+_[0][0]+ +_[1][0])/2,(+_[0][1]+ +_[1][1])/2]}function S(_,A,O,R){_.on("start.zoom",function(){E(this,arguments).event(R).start()}).on("interrupt.zoom end.zoom",function(){E(this,arguments).event(R).end()}).tween("zoom",function(){var V=this,z=arguments,Y=E(V,z).event(R),W=t.apply(V,z),J=O==null?x(W):typeof O=="function"?O.apply(V,z):O,ae=Math.max(W[1][0]-W[0][0],W[1][1]-W[0][1]),ee=V.__zoom,re=typeof A=="function"?A.apply(V,z):A,fe=l(ee.invert(J).concat(ae/ee.k),re.invert(J).concat(ae/re.k));return function(G){if(G===1)G=re;else{var B=fe(G),Z=ae/B[2];G=new rn(Z,J[0]-B[0]*Z,J[1]-B[1]*Z)}Y.zoom(null,G)}})}function E(_,A,O){return!O&&_.__zooming||new T(_,A)}function T(_,A){this.that=_,this.args=A,this.active=0,this.sourceEvent=null,this.extent=t.apply(_,A),this.taps=0}T.prototype={event:function(_){return _&&(this.sourceEvent=_),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(_,A){return this.mouse&&_!=="mouse"&&(this.mouse[1]=A.invert(this.mouse[0])),this.touch0&&_!=="touch"&&(this.touch0[1]=A.invert(this.touch0[0])),this.touch1&&_!=="touch"&&(this.touch1[1]=A.invert(this.touch1[0])),this.that.__zoom=A,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(_){var A=Qe(this.that).datum();u.call(_,this.that,new nb(_,{sourceEvent:this.sourceEvent,target:b,transform:this.that.__zoom,dispatch:u}),A)}};function M(_,...A){if(!e.apply(this,arguments))return;var O=E(this,A).event(_),R=this.__zoom,V=Math.max(i[0],Math.min(i[1],R.k*Math.pow(2,o.apply(this,arguments)))),z=rt(_);if(O.wheel)(O.mouse[0][0]!==z[0]||O.mouse[0][1]!==z[1])&&(O.mouse[1]=R.invert(O.mouse[0]=z)),clearTimeout(O.wheel);else{if(R.k===V)return;O.mouse=[z,R.invert(z)],Mr(this),O.start()}Tr(_),O.wheel=setTimeout(Y,y),O.zoom("mouse",n(v(N(R,V),O.mouse[0],O.mouse[1]),O.extent,s));function Y(){O.wheel=null,O.end()}}function D(_,...A){if(f||!e.apply(this,arguments))return;var O=_.currentTarget,R=E(this,A,!0).event(_),V=Qe(_.view).on("mousemove.zoom",J,!0).on("mouseup.zoom",ae,!0),z=rt(_,O),Y=_.clientX,W=_.clientY;Xa(_.view),kl(_),R.mouse=[z,this.__zoom.invert(z)],Mr(this),R.start();function J(ee){if(Tr(ee),!R.moved){var re=ee.clientX-Y,fe=ee.clientY-W;R.moved=re*re+fe*fe>h}R.event(ee).zoom("mouse",n(v(R.that.__zoom,R.mouse[0]=rt(ee,O),R.mouse[1]),R.extent,s))}function ae(ee){V.on("mousemove.zoom mouseup.zoom",null),Ja(ee.view,R.moved),Tr(ee),R.event(ee).end()}}function U(_,...A){if(e.apply(this,arguments)){var O=this.__zoom,R=rt(_.changedTouches?_.changedTouches[0]:_,this),V=O.invert(R),z=O.k*(_.shiftKey?.5:2),Y=n(v(N(O,z),R,V),t.apply(this,A),s);Tr(_),a>0?Qe(this).transition().duration(a).call(S,Y,R,_):Qe(this).call(b.transform,Y,R,_)}}function H(_,...A){if(e.apply(this,arguments)){var O=_.touches,R=O.length,V=E(this,A,_.changedTouches.length===R).event(_),z,Y,W,J;for(kl(_),Y=0;Y<R;++Y)W=O[Y],J=rt(W,this),J=[J,this.__zoom.invert(J),W.identifier],V.touch0?!V.touch1&&V.touch0[2]!==J[2]&&(V.touch1=J,V.taps=0):(V.touch0=J,z=!0,V.taps=1+!!p);p&&(p=clearTimeout(p)),z&&(V.taps<2&&(m=J[0],p=setTimeout(function(){p=null},g)),Mr(this),V.start())}}function q(_,...A){if(this.__zooming){var O=E(this,A).event(_),R=_.changedTouches,V=R.length,z,Y,W,J;for(Tr(_),z=0;z<V;++z)Y=R[z],W=rt(Y,this),O.touch0&&O.touch0[2]===Y.identifier?O.touch0[0]=W:O.touch1&&O.touch1[2]===Y.identifier&&(O.touch1[0]=W);if(Y=O.that.__zoom,O.touch1){var ae=O.touch0[0],ee=O.touch0[1],re=O.touch1[0],fe=O.touch1[1],G=(G=re[0]-ae[0])*G+(G=re[1]-ae[1])*G,B=(B=fe[0]-ee[0])*B+(B=fe[1]-ee[1])*B;Y=N(Y,Math.sqrt(G/B)),W=[(ae[0]+re[0])/2,(ae[1]+re[1])/2],J=[(ee[0]+fe[0])/2,(ee[1]+fe[1])/2]}else if(O.touch0)W=O.touch0[0],J=O.touch0[1];else return;O.zoom("touch",n(v(Y,W,J),O.extent,s))}}function j(_,...A){if(this.__zooming){var O=E(this,A).event(_),R=_.changedTouches,V=R.length,z,Y;for(kl(_),f&&clearTimeout(f),f=setTimeout(function(){f=null},g),z=0;z<V;++z)Y=R[z],O.touch0&&O.touch0[2]===Y.identifier?delete O.touch0:O.touch1&&O.touch1[2]===Y.identifier&&delete O.touch1;if(O.touch1&&!O.touch0&&(O.touch0=O.touch1,delete O.touch1),O.touch0)O.touch0[1]=this.__zoom.invert(O.touch0[0]);else if(O.end(),O.taps===2&&(Y=rt(Y,this),Math.hypot(m[0]-Y[0],m[1]-Y[1])<w)){var W=Qe(this).on("dblclick.zoom");W&&W.apply(this,arguments)}}}return b.wheelDelta=function(_){return arguments.length?(o=typeof _=="function"?_:ms(+_),b):o},b.filter=function(_){return arguments.length?(e=typeof _=="function"?_:ms(!!_),b):e},b.touchable=function(_){return arguments.length?(r=typeof _=="function"?_:ms(!!_),b):r},b.extent=function(_){return arguments.length?(t=typeof _=="function"?_:ms([[+_[0][0],+_[0][1]],[+_[1][0],+_[1][1]]]),b):t},b.scaleExtent=function(_){return arguments.length?(i[0]=+_[0],i[1]=+_[1],b):[i[0],i[1]]},b.translateExtent=function(_){return arguments.length?(s[0][0]=+_[0][0],s[1][0]=+_[1][0],s[0][1]=+_[0][1],s[1][1]=+_[1][1],b):[[s[0][0],s[0][1]],[s[1][0],s[1][1]]]},b.constrain=function(_){return arguments.length?(n=_,b):n},b.duration=function(_){return arguments.length?(a=+_,b):a},b.interpolate=function(_){return arguments.length?(l=_,b):l},b.on=function(){var _=u.on.apply(u,arguments);return _===u?b:_},b.clickDistance=function(_){return arguments.length?(h=(_=+_)*_,b):Math.sqrt(h)},b.tapDistance=function(_){return arguments.length?(w=+_,b):w},b}var ct={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:t,sourceHandle:n,targetHandle:o})=>`Couldn't create edge for ${e} handle id: "${e==="source"?n:o}", edge id: ${t}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},Eo=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],Tl=["Enter"," ","Escape"],Al={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:t,y:n})=>`Moved selected node ${e}. New position, x: ${t}, y: ${n}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},bn;(function(e){e.Strict="strict",e.Loose="loose"})(bn||(bn={}));var sn;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(sn||(sn={}));var Bn;(function(e){e.Partial="partial",e.Full="full"})(Bn||(Bn={}));var Il={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},Yt;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(Yt||(Yt={}));var No;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(No||(No={}));var oe;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(oe||(oe={}));var yd={[oe.Left]:oe.Right,[oe.Right]:oe.Left,[oe.Top]:oe.Bottom,[oe.Bottom]:oe.Top},Ol=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,Id=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),Dl=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var Or=(e,t=[0,0])=>{let{width:n,height:o}=ht(e),r=e.origin??t,i=n*r[0],s=o*r[1];return{x:e.position.x-i,y:e.position.y-s}},Pl=(e,t={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let n=!1,o=e.reduce((r,i)=>{let s=typeof i=="string",a=!t.nodeLookup&&!s?i:void 0;return t.nodeLookup&&(a=s?t.nodeLookup.get(i):Dl(i)?i:t.nodeLookup.get(i.id)),a?(n=!0,vs(r,ws(a,t.nodeOrigin))):r},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return n?xs(o):{x:0,y:0,width:0,height:0}},Co=(e,t={})=>{let n={x:1/0,y:1/0,x2:-1/0,y2:-1/0},o=!1;return e.forEach(r=>{(t.filter===void 0||t.filter(r))&&(n=vs(n,ws(r)),o=!0)}),o?xs(n):{x:0,y:0,width:0,height:0}},ys=(e,t,[n,o,r]=[0,0,1],i=!1,s=!1)=>{let a=(t.x-n)/r,l=(t.y-o)/r,u=t.width/r,p=t.height/r,m=[];for(let f of e.values()){let{measured:g,selectable:y=!0,hidden:h=!1}=f;if(s&&!y||h)continue;let w=g.width??f.width??f.initialWidth??0,b=g.height??f.height??f.initialHeight??0,{x:N,y:v}=f.internals.positionAbsolute,x=$d(a,l,u,p,N,v,w,b),S=w*b,E=i&&x>0;(!f.internals.handleBounds||E||x>=S||f.dragging)&&m.push(f)}return m},Od=(e,t)=>{let n=new Set;return e.forEach(o=>{n.add(o.id)}),t.filter(o=>n.has(o.source)||n.has(o.target))};function lb(e,t){let n=new Map,o=t?.nodes?new Set(t.nodes.map(r=>r.id)):null;return e.forEach(r=>{let i;if(t?.includeHiddenNodes){let{width:s,height:a}=ht(r);i=s>0&&a>0}else i=!!(r.measured.width&&r.measured.height&&!r.hidden);i&&(!o||o.has(r.id))&&n.set(r.id,r)}),n}async function Dd({nodes:e,width:t,height:n,panZoom:o,minZoom:r,maxZoom:i},s){if(e.size===0)return!0;let a=lb(e,s),l=Co(a),u=Pr(l,t,n,s?.minZoom??r,s?.maxZoom??i,s?.padding??.1);return await o.setViewport(u,{duration:s?.duration,ease:s?.ease,interpolate:s?.interpolate}),!0}function Rl({nodeId:e,nextPosition:t,nodeLookup:n,nodeOrigin:o=[0,0],nodeExtent:r,onError:i}){let s=n.get(e),a=s.parentId?n.get(s.parentId):void 0,{x:l,y:u}=a?a.internals.positionAbsolute:{x:0,y:0},p=s.origin??o,m=s.extent||r;if(s.extent==="parent"&&!s.expandParent)if(!a)i?.("005",ct.error005());else{let{width:g,height:y}=ht(a);g&&y&&(m=[[l,u],[l+g,u+y]])}else a&&Kn(s.extent)&&(m=[[s.extent[0][0]+l,s.extent[0][1]+u],[s.extent[1][0]+l,s.extent[1][1]+u]]);let f=Kn(m)?jn(t,m,s.measured):t;return(s.measured.width===void 0||s.measured.height===void 0)&&i?.("015",ct.error015()),{position:{x:f.x-l+(s.measured.width??0)*p[0],y:f.y-u+(s.measured.height??0)*p[1]},positionAbsolute:f}}async function Pd({nodesToRemove:e=[],edgesToRemove:t=[],nodes:n,edges:o,onBeforeDelete:r}){let i=new Set(e.map(f=>f.id)),s=[];for(let f of n){if(f.deletable===!1)continue;let g=i.has(f.id),y=!g&&f.parentId&&s.find(h=>h.id===f.parentId);(g||y)&&s.push(f)}let a=new Set(t.map(f=>f.id)),l=o.filter(f=>f.deletable!==!1),p=Od(s,l);for(let f of l)a.has(f.id)&&!p.find(y=>y.id===f.id)&&p.push(f);if(!r)return{edges:p,nodes:s};let m=await r({nodes:s,edges:p});return typeof m=="boolean"?m?{edges:p,nodes:s}:{edges:[],nodes:[]}:m}var _o=(e,t=0,n=1)=>Math.min(Math.max(e,t),n),jn=(e={x:0,y:0},t,n)=>({x:_o(e.x,t[0][0],t[1][0]-(n?.width??0)),y:_o(e.y,t[0][1],t[1][1]-(n?.height??0))});function Rd(e,t,n){let{width:o,height:r}=ht(n),{x:i,y:s}=n.internals.positionAbsolute;return jn(e,[[i,s],[i+o,s+r]],t)}var bd=(e,t,n)=>e<t?_o(Math.abs(e-t),1,t)/t:e>n?-_o(Math.abs(e-n),1,t)/t:0,bs=(e,t,n=15,o=40)=>{let r=bd(e.x,o,t.width-o)*n,i=bd(e.y,o,t.height-o)*n;return[r,i]},vs=(e,t)=>({x:Math.min(e.x,t.x),y:Math.min(e.y,t.y),x2:Math.max(e.x2,t.x2),y2:Math.max(e.y2,t.y2)}),Ml=({x:e,y:t,width:n,height:o})=>({x:e,y:t,x2:e+n,y2:t+o}),xs=({x:e,y:t,x2:n,y2:o})=>({x:e,y:t,width:n-e,height:o-t}),Mo=(e,t=[0,0])=>{let{x:n,y:o}=Dl(e)?e.internals.positionAbsolute:Or(e,t);return{x:n,y:o,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},ws=(e,t=[0,0])=>{let{x:n,y:o}=Dl(e)?e.internals.positionAbsolute:Or(e,t);return{x:n,y:o,x2:n+(e.measured?.width??e.width??e.initialWidth??0),y2:o+(e.measured?.height??e.height??e.initialHeight??0)}},$l=(e,t)=>xs(vs(Ml(e),Ml(t))),$d=(e,t,n,o,r,i,s,a)=>{let l=Math.max(0,Math.min(e+n,r+s)-Math.max(e,r)),u=Math.max(0,Math.min(t+o,i+a)-Math.max(t,i));return Math.ceil(l*u)},Dr=(e,t)=>$d(e.x,e.y,e.width,e.height,t.x,t.y,t.width,t.height),Ll=e=>pt(e.width)&&pt(e.height)&&pt(e.x)&&pt(e.y),pt=e=>!isNaN(e)&&isFinite(e),Hl=(e,t)=>(n,o)=>{},To=(e,t=[1,1])=>({x:t[0]*Math.round(e.x/t[0]),y:t[1]*Math.round(e.y/t[1])}),Ao=({x:e,y:t},[n,o,r],i=!1,s=[1,1])=>{let a={x:(e-n)/r,y:(t-o)/r};return i?To(a,s):a},Fn=({x:e,y:t},[n,o,r])=>({x:e*r+n,y:t*r+o});function So(e,t){if(typeof e=="number")return Math.floor((t-t/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(n)}if(typeof e=="string"&&e.endsWith("%")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(t*n*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function cb(e,t,n){if(typeof e=="string"||typeof e=="number"){let o=So(e,n),r=So(e,t);return{top:o,right:r,bottom:o,left:r,x:r*2,y:o*2}}if(typeof e=="object"){let o=So(e.top??e.y??0,n),r=So(e.bottom??e.y??0,n),i=So(e.left??e.x??0,t),s=So(e.right??e.x??0,t);return{top:o,right:s,bottom:r,left:i,x:i+s,y:o+r}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function ub(e,t,n,o,r,i){let{x:s,y:a}=Fn(e,[t,n,o]),{x:l,y:u}=Fn({x:e.x+e.width,y:e.y+e.height},[t,n,o]),p=r-l,m=i-u;return{left:Math.floor(s),top:Math.floor(a),right:Math.floor(p),bottom:Math.floor(m)}}var Pr=(e,t,n,o,r,i)=>{let s=cb(i,t,n),a=(t-s.x)/e.width,l=(n-s.y)/e.height,u=Math.min(a,l),p=_o(u,o,r),m=e.x+e.width/2,f=e.y+e.height/2,g=t/2-m*p,y=n/2-f*p,h=ub(e,g,y,p,t,n),w={left:Math.min(h.left-s.left,0),top:Math.min(h.top-s.top,0),right:Math.min(h.right-s.right,0),bottom:Math.min(h.bottom-s.bottom,0)};return{x:g-w.left+w.right,y:y-w.top+w.bottom,zoom:p}},Io=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function Kn(e){return e!=null&&e!=="parent"}function ht(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function Vl(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function zl(e,t={width:0,height:0},n,o,r){let i={...e},s=o.get(n);if(s){let a=s.origin||r;i.x+=s.internals.positionAbsolute.x-(t.width??0)*a[0],i.y+=s.internals.positionAbsolute.y-(t.height??0)*a[1]}return i}function Bl(e,t){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}function Ld(){let e,t;return{promise:new Promise((o,r)=>{e=o,t=r}),resolve:e,reject:t}}function Hd(e){return{...Al,...e||{}}}function jl(e){return e===null?null:e?"valid":"invalid"}function Ir(e,{snapGrid:t=[0,0],snapToGrid:n=!1,transform:o,containerBounds:r}){let{x:i,y:s}=mt(e),a=Ao({x:i-(r?.left??0),y:s-(r?.top??0)},o),{x:l,y:u}=n?To(a,t):a;return{xSnapped:l,ySnapped:u,...a}}var ks=e=>({width:e.offsetWidth,height:e.offsetHeight}),Fl=e=>e?.getRootNode?.()||window?.document,db=["INPUT","SELECT","TEXTAREA"];function Kl(e){let t=e.composedPath?.()?.[0]||e.target;return t?.nodeType!==1?!1:db.includes(t.nodeName)||t.hasAttribute("contenteditable")||!!t.closest(".nokey")}var ql=e=>"clientX"in e,mt=(e,t)=>{let n=ql(e),o=n?e.clientX:e.touches?.[0].clientX,r=n?e.clientY:e.touches?.[0].clientY;return{x:o-(t?.left??0),y:r-(t?.top??0)}},vd=(e,t,n,o,r)=>{let i=t.querySelectorAll(`.${e}`);return!i||!i.length?null:Array.from(i).map(s=>{let a=s.getBoundingClientRect();return{id:s.getAttribute("data-handleid"),type:e,nodeId:r,position:s.getAttribute("data-handlepos"),x:(a.left-n.left)/o,y:(a.top-n.top)/o,...ks(s)}})};function Ss({sourceX:e,sourceY:t,targetX:n,targetY:o,sourceControlX:r,sourceControlY:i,targetControlX:s,targetControlY:a}){let l=e*.125+r*.375+s*.375+n*.125,u=t*.125+i*.375+a*.375+o*.125,p=Math.abs(l-e),m=Math.abs(u-t);return[l,u,p,m]}function hs(e,t){return e>=0?.5*e:t*25*Math.sqrt(-e)}function xd({pos:e,x1:t,y1:n,x2:o,y2:r,c:i}){switch(e){case oe.Left:return[t-hs(t-o,i),n];case oe.Right:return[t+hs(o-t,i),n];case oe.Top:return[t,n-hs(n-r,i)];case oe.Bottom:return[t,n+hs(r-n,i)]}}function Ns({sourceX:e,sourceY:t,sourcePosition:n=oe.Bottom,targetX:o,targetY:r,targetPosition:i=oe.Top,curvature:s=.25}){let[a,l]=xd({pos:n,x1:e,y1:t,x2:o,y2:r,c:s}),[u,p]=xd({pos:i,x1:o,y1:r,x2:e,y2:t,c:s}),[m,f,g,y]=Ss({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:a,sourceControlY:l,targetControlX:u,targetControlY:p});return[`M${e},${t} C${a},${l} ${u},${p} ${o},${r}`,m,f,g,y]}function Ul({sourceX:e,sourceY:t,targetX:n,targetY:o}){let r=Math.abs(n-e)/2,i=n<e?n+r:n-r,s=Math.abs(o-t)/2,a=o<t?o+s:o-s;return[i,a,r,s]}function Vd({sourceNode:e,targetNode:t,selected:n=!1,zIndex:o=0,elevateOnSelect:r=!1,zIndexMode:i="basic"}){if(i==="manual")return o;let s=r&&n?o+1e3:o,a=Math.max(e.parentId||r&&e.selected?e.internals.z:0,t.parentId||r&&t.selected?t.internals.z:0);return s+a}function zd({sourceNode:e,targetNode:t,width:n,height:o,transform:r}){let i=vs(ws(e),ws(t));i.x===i.x2&&(i.x2+=1),i.y===i.y2&&(i.y2+=1);let s={x:-r[0]/r[2],y:-r[1]/r[2],width:n/r[2],height:o/r[2]};return Dr(s,xs(i))>0}var fb=({source:e,sourceHandle:t,target:n,targetHandle:o})=>`xy-edge__${e}${t||""}-${n}${o||""}`,pb=(e,t)=>t.some(n=>n.source===e.source&&n.target===e.target&&(n.sourceHandle===e.sourceHandle||!n.sourceHandle&&!e.sourceHandle)&&(n.targetHandle===e.targetHandle||!n.targetHandle&&!e.targetHandle)),Bd=(e,t,n={})=>{if(!e.source||!e.target)return n.onError?.("006",ct.error006()),t;let o=n.getEdgeId||fb,r;return Ol(e)?r={...e}:r={...e,id:o(e)},pb(r,t)?t:(r.sourceHandle===null&&delete r.sourceHandle,r.targetHandle===null&&delete r.targetHandle,t.concat(r))};function _s({sourceX:e,sourceY:t,targetX:n,targetY:o}){let[r,i,s,a]=Ul({sourceX:e,sourceY:t,targetX:n,targetY:o});return[`M ${e},${t}L ${n},${o}`,r,i,s,a]}var kd={[oe.Left]:{x:-1,y:0},[oe.Right]:{x:1,y:0},[oe.Top]:{x:0,y:-1},[oe.Bottom]:{x:0,y:1}},mb=({source:e,sourcePosition:t=oe.Bottom,target:n})=>t===oe.Left||t===oe.Right?e.x<n.x?{x:1,y:0}:{x:-1,y:0}:e.y<n.y?{x:0,y:1}:{x:0,y:-1},Sd=(e,t)=>Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2)),hb=(e,t,n)=>e.x===t.x&&t.x===n.x&&(t.y-e.y)*(n.y-t.y)>=0||e.y===t.y&&t.y===n.y&&(t.x-e.x)*(n.x-t.x)>=0;function gb({source:e,sourcePosition:t=oe.Bottom,target:n,targetPosition:o=oe.Top,center:r,offset:i,stepPosition:s}){let a=kd[t],l=kd[o],u={x:e.x+a.x*i,y:e.y+a.y*i},p={x:n.x+l.x*i,y:n.y+l.y*i},m=mb({source:u,sourcePosition:t,target:p}),f=m.x!==0?"x":"y",g=m[f],y=[],h,w,b={x:0,y:0},N={x:0,y:0},[,,v,x]=Ul({sourceX:e.x,sourceY:e.y,targetX:n.x,targetY:n.y});if(a[f]*l[f]===-1){f==="x"?(h=r.x??u.x+(p.x-u.x)*s,w=r.y??(u.y+p.y)/2):(h=r.x??(u.x+p.x)/2,w=r.y??u.y+(p.y-u.y)*s);let M=[{x:h,y:u.y},{x:h,y:p.y}],D=[{x:u.x,y:w},{x:p.x,y:w}];a[f]===g?y=f==="x"?M:D:y=f==="x"?D:M}else{let M=[{x:u.x,y:p.y}],D=[{x:p.x,y:u.y}];if(f==="x"?y=a.x===g?D:M:y=a.y===g?M:D,t===o){let _=Math.abs(e[f]-n[f]);if(_<=i){let A=Math.min(i-1,i-_);a[f]===g?b[f]=(u[f]>e[f]?-1:1)*A:N[f]=(p[f]>n[f]?-1:1)*A}}if(t!==o){let _=f==="x"?"y":"x",A=a[f]===l[_],O=u[_]>p[_],R=u[_]<p[_];(a[f]===1&&(!A&&O||A&&R)||a[f]!==1&&(!A&&R||A&&O))&&(y=f==="x"?M:D)}let U={x:u.x+b.x,y:u.y+b.y},H={x:p.x+N.x,y:p.y+N.y},q=Math.max(Math.abs(U.x-y[0].x),Math.abs(H.x-y[0].x)),j=Math.max(Math.abs(U.y-y[0].y),Math.abs(H.y-y[0].y));q>=j?(h=(U.x+H.x)/2,w=y[0].y):(h=y[0].x,w=(U.y+H.y)/2)}let S={x:u.x+b.x,y:u.y+b.y},E={x:p.x+N.x,y:p.y+N.y},T=[];for(let M of[e,S,...y,E,n]){let[D,U]=T.slice(-2);U&&hb(D,U,M)&&T.pop(),T.push(M)}return[T,h,w,v,x]}function wb(e,t,n,o){let r=Math.min(Sd(e,t)/2,Sd(t,n)/2,o),{x:i,y:s}=t;if(e.x===i&&i===n.x||e.y===s&&s===n.y)return`L${i} ${s}`;if(e.y===s){let u=e.x<n.x?-1:1,p=e.y<n.y?1:-1;return`L ${i+r*u},${s}Q ${i},${s} ${i},${s+r*p}`}let a=e.x<n.x?1:-1,l=e.y<n.y?-1:1;return`L ${i},${s+r*l}Q ${i},${s} ${i+r*a},${s}`}function Rr({sourceX:e,sourceY:t,sourcePosition:n=oe.Bottom,targetX:o,targetY:r,targetPosition:i=oe.Top,borderRadius:s=5,centerX:a,centerY:l,offset:u=20,stepPosition:p=.5}){let[m,f,g,y,h]=gb({source:{x:e,y:t},sourcePosition:n,target:{x:o,y:r},targetPosition:i,center:{x:a,y:l},offset:u,stepPosition:p}),w=`M${m[0].x} ${m[0].y}`;for(let b=1;b<m.length-1;b++)w+=wb(m[b-1],m[b],m[b+1],s);return w+=`L${m[m.length-1].x} ${m[m.length-1].y}`,[w,f,g,y,h]}function Nd(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function jd(e){let{sourceNode:t,targetNode:n}=e;if(!Nd(t)||!Nd(n))return null;let o=t.internals.handleBounds||_d(t.handles),r=n.internals.handleBounds||_d(n.handles),i=Ed(o?.source??[],e.sourceHandle),s=Ed(e.connectionMode===bn.Strict?r?.target??[]:(r?.target??[]).concat(r?.source??[]),e.targetHandle);if(!i||!s)return e.onError?.("008",ct.error008(i?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let a=i?.position||oe.Bottom,l=s?.position||oe.Top,u=vn(t,i,a),p=vn(n,s,l);return{sourceX:u.x,sourceY:u.y,targetX:p.x,targetY:p.y,sourcePosition:a,targetPosition:l}}function _d(e){if(!e)return null;let t=[],n=[];for(let o of e)o.width=o.width??1,o.height=o.height??1,o.type==="source"?t.push(o):o.type==="target"&&n.push(o);return{source:t,target:n}}function vn(e,t,n=oe.Left,o=!1){let r=(t?.x??0)+e.internals.positionAbsolute.x,i=(t?.y??0)+e.internals.positionAbsolute.y,{width:s,height:a}=t??ht(e);if(o)return{x:r+s/2,y:i+a/2};switch(t?.position??n){case oe.Top:return{x:r+s/2,y:i};case oe.Right:return{x:r+s,y:i+a/2};case oe.Bottom:return{x:r+s/2,y:i+a};case oe.Left:return{x:r,y:i+a/2}}}function Ed(e,t){return e&&(t?e.find(n=>n.id===t):e[0])||null}function Es(e,t){return e?typeof e=="string"?e:`${t?`${t}__`:""}${Object.keys(e).sort().map(o=>`${o}=${e[o]}`).join("&")}`:""}function Fd(e,{id:t,defaultColor:n,defaultMarkerStart:o,defaultMarkerEnd:r}){let i=new Set;return e.reduce((s,a)=>([a.markerStart||o,a.markerEnd||r].forEach(l=>{if(l&&typeof l=="object"){let u=Es(l,t);i.has(u)||(s.push({id:u,color:l.color||n,...l}),i.add(u))}}),s),[]).sort((s,a)=>s.id.localeCompare(a.id))}var Kd=1e3,yb=10,Yl={nodeOrigin:[0,0],nodeExtent:Eo,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},bb={...Yl,checkEquality:!0};function Wl(e,t){let n={...e};for(let o in t)t[o]!==void 0&&(n[o]=t[o]);return n}function qd(e,t,n){let o=Wl(Yl,n);for(let r of e.values())if(r.parentId)Jl(r,e,t,o);else{let i=Or(r,o.nodeOrigin),s=Kn(r.extent)?r.extent:o.nodeExtent,a=jn(i,s,ht(r));r.internals.positionAbsolute=a}}function vb(e,t){if(!e.handles)return e.measured?t?.internals.handleBounds:void 0;let n=[],o=[];for(let r of e.handles){let i={id:r.id,width:r.width??1,height:r.height??1,nodeId:e.id,x:r.x,y:r.y,position:r.position,type:r.type};r.type==="source"?n.push(i):r.type==="target"&&o.push(i)}return{source:n,target:o}}function Xl(e){return e==="manual"}function Cs(e,t,n,o={}){let r=Wl(bb,o),i={i:0},s=new Map(t),a=r?.elevateNodesOnSelect&&!Xl(r.zIndexMode)?Kd:0,l=e.length>0,u=!1;t.clear(),n.clear();for(let p of e){let m=s.get(p.id);if(r.checkEquality&&p===m?.internals.userNode)t.set(p.id,m);else{let f=Or(p,r.nodeOrigin),g=Kn(p.extent)?p.extent:r.nodeExtent,y=jn(f,g,ht(p));m={...r.defaults,...p,measured:{width:p.measured?.width,height:p.measured?.height},internals:{positionAbsolute:y,handleBounds:vb(p,m),z:Ud(p,a,r.zIndexMode),userNode:p}},t.set(p.id,m)}(m.measured===void 0||m.measured.width===void 0||m.measured.height===void 0)&&!m.hidden&&(l=!1),p.parentId&&Jl(m,t,n,o,i),u||(u=p.selected??!1)}return{nodesInitialized:l,hasSelectedNodes:u}}function xb(e,t){if(!e.parentId)return;let n=t.get(e.parentId);n?n.set(e.id,e):t.set(e.parentId,new Map([[e.id,e]]))}function Jl(e,t,n,o,r){let{elevateNodesOnSelect:i,nodeOrigin:s,nodeExtent:a,zIndexMode:l}=Wl(Yl,o),u=e.parentId,p=t.get(u);if(!p){console.warn(`Parent node ${u} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}xb(e,n),r&&!p.parentId&&p.internals.rootParentIndex===void 0&&l==="auto"&&(p.internals.rootParentIndex=++r.i,p.internals.z=p.internals.z+r.i*yb),r&&p.internals.rootParentIndex!==void 0&&(r.i=p.internals.rootParentIndex);let m=i&&!Xl(l)?Kd:0,{x:f,y:g,z:y}=kb(e,p,s,a,m,l),{positionAbsolute:h}=e.internals,w=f!==h.x||g!==h.y;(w||y!==e.internals.z)&&t.set(e.id,{...e,internals:{...e.internals,positionAbsolute:w?{x:f,y:g}:h,z:y}})}function Ud(e,t,n){let o=pt(e.zIndex)?e.zIndex:0;return Xl(n)?o:o+(e.selected?t:0)}function kb(e,t,n,o,r,i){let{x:s,y:a}=t.internals.positionAbsolute,l=ht(e),u=Or(e,n),p=Kn(e.extent)?jn(u,e.extent,l):u,m=jn({x:s+p.x,y:a+p.y},o,l);e.extent==="parent"&&(m=Rd(m,l,t));let f=Ud(e,r,i),g=t.internals.z??0;return{x:m.x,y:m.y,z:g>=f?g+1:f}}function Ms(e,t,n,o=[0,0]){let r=[],i=new Map;for(let s of e){let a=t.get(s.parentId);if(!a)continue;let l=i.get(s.parentId)?.expandedRect??Mo(a),u=$l(l,s.rect);i.set(s.parentId,{expandedRect:u,parent:a})}return i.size>0&&i.forEach(({expandedRect:s,parent:a},l)=>{let u=a.internals.positionAbsolute,p=ht(a),m=a.origin??o,f=s.x<u.x?Math.round(Math.abs(u.x-s.x)):0,g=s.y<u.y?Math.round(Math.abs(u.y-s.y)):0,y=Math.max(p.width,Math.round(s.width)),h=Math.max(p.height,Math.round(s.height)),w=(y-p.width)*m[0],b=(h-p.height)*m[1];(f>0||g>0||w||b)&&(r.push({id:l,type:"position",position:{x:a.position.x-f+w,y:a.position.y-g+b}}),n.get(l)?.forEach(N=>{e.some(v=>v.id===N.id)||r.push({id:N.id,type:"position",position:{x:N.position.x+f,y:N.position.y+g}})})),(p.width<s.width||p.height<s.height||f||g)&&r.push({id:l,type:"dimensions",setAttributes:!0,dimensions:{width:y+(f?m[0]*f-w:0),height:h+(g?m[1]*g-b:0)}})}),r}function Yd(e,t,n,o,r,i,s){let a=o?.querySelector(".xyflow__viewport"),l=!1;if(!a)return{changes:[],updatedInternals:l};let u=[],p=window.getComputedStyle(a),{m22:m}=new window.DOMMatrixReadOnly(p.transform),f=[];for(let g of e.values()){let y=t.get(g.id);if(!y)continue;if(y.hidden){t.set(y.id,{...y,internals:{...y.internals,handleBounds:void 0}}),l=!0;continue}let h=ks(g.nodeElement),w=y.measured.width!==h.width||y.measured.height!==h.height;if(!!(h.width&&h.height&&(w||!y.internals.handleBounds||g.force))){let N=g.nodeElement.getBoundingClientRect(),v=Kn(y.extent)?y.extent:i,{positionAbsolute:x}=y.internals;if(y.parentId&&y.extent==="parent"){let E=t.get(y.parentId);E&&(x=Rd(x,h,E))}else v&&(x=jn(x,v,h));let S={...y,measured:h,internals:{...y.internals,positionAbsolute:x,handleBounds:{source:vd("source",g.nodeElement,N,m,y.id),target:vd("target",g.nodeElement,N,m,y.id)}}};t.set(y.id,S),y.parentId&&Jl(S,t,n,{nodeOrigin:r,zIndexMode:s}),l=!0,w&&(u.push({id:y.id,type:"dimensions",dimensions:h}),y.expandParent&&y.parentId&&f.push({id:y.id,parentId:y.parentId,rect:Mo(S,r)}))}}if(f.length>0){let g=Ms(f,t,n,r);u.push(...g)}return{changes:u,updatedInternals:l}}async function Wd({delta:e,panZoom:t,transform:n,translateExtent:o,width:r,height:i}){if(!t||!e.x&&!e.y)return!1;let s=await t.setViewportConstrained({x:n[0]+e.x,y:n[1]+e.y,zoom:n[2]},[[0,0],[r,i]],o);return!!s&&(s.x!==n[0]||s.y!==n[1]||s.k!==n[2])}function Cd(e,t,n,o,r,i){let s=r,a=o.get(s)||new Map;o.set(s,a.set(n,t)),s=`${r}-${e}`;let l=o.get(s)||new Map;if(o.set(s,l.set(n,t)),i){s=`${r}-${e}-${i}`;let u=o.get(s)||new Map;o.set(s,u.set(n,t))}}function Gl(e,t,n){e.clear(),t.clear();for(let o of n){let{source:r,target:i,sourceHandle:s=null,targetHandle:a=null}=o,l={edgeId:o.id,source:r,target:i,sourceHandle:s,targetHandle:a},u=`${r}-${s}--${i}-${a}`,p=`${i}-${a}--${r}-${s}`;Cd("source",l,p,e,r,s),Cd("target",l,u,e,i,a),t.set(o.id,o)}}function Xd(e,t){if(!e.parentId)return!1;let n=t.get(e.parentId);return n?n.selected?!0:Xd(n,t):!1}function Md(e,t,n){let o=e;do{if(o?.matches?.(t))return!0;if(o===n)return!1;o=o?.parentElement}while(o);return!1}function Sb(e,t,n,o,r){let i=new Map;for(let[s,a]of e)if((r?a.id===o:a.selected||a.id===o)&&(r||!a.parentId||!Xd(a,e))&&(a.draggable||t&&typeof a.draggable>"u")){let u=e.get(s);u&&i.set(s,{id:s,position:u.position||{x:0,y:0},distance:{x:n.x-u.internals.positionAbsolute.x,y:n.y-u.internals.positionAbsolute.y},extent:u.extent,parentId:u.parentId,origin:u.origin,expandParent:u.expandParent,internals:{positionAbsolute:u.internals.positionAbsolute||{x:0,y:0}},measured:{width:u.measured.width??0,height:u.measured.height??0}})}return i}function _l({nodeId:e,dragItems:t,nodeLookup:n,dragging:o=!0}){let r=[];for(let[s,a]of t){let l=n.get(s)?.internals.userNode;l&&r.push({...l,position:a.position,dragging:o})}if(!e)return[r[0],r];let i=n.get(e)?.internals.userNode;return[i?{...i,position:t.get(e)?.position||i.position,dragging:o}:r[0],r]}function Nb({dragItems:e,snapGrid:t,x:n,y:o}){let r=e.values().next().value;if(!r)return null;let i={x:n-r.distance.x,y:o-r.distance.y},s=To(i,t);return{x:s.x-i.x,y:s.y-i.y}}function Jd({onNodeMouseDown:e,getStoreItems:t,onDragStart:n,onDrag:o,onDragStop:r}){let i={x:null,y:null},s=0,a=new Map,l=!1,u={x:0,y:0},p=null,m=!1,f=null,g=!1,y=!1,h=null;function w({noDragClassName:N,handleSelector:v,domNode:x,isSelectable:S,nodeId:E,nodeClickDistance:T=0}){f=Qe(x);function M({x:q,y:j}){let{nodeLookup:_,nodeExtent:A,snapGrid:O,snapToGrid:R,nodeOrigin:V,onNodeDrag:z,onSelectionDrag:Y,onError:W,updateNodePositions:J}=t();i={x:q,y:j};let ae=!1,ee=a.size>1,re=ee&&A?Ml(Co(a)):null,fe=ee&&R?Nb({dragItems:a,snapGrid:O,x:q,y:j}):null;for(let[G,B]of a){if(!_.has(G))continue;let Z={x:q-B.distance.x,y:j-B.distance.y};R&&(Z=fe?{x:Math.round(Z.x+fe.x),y:Math.round(Z.y+fe.y)}:To(Z,O));let le=null;if(ee&&A&&!B.extent&&re){let{positionAbsolute:ie}=B.internals,de=ie.x-re.x+A[0][0],pe=ie.x+B.measured.width-re.x2+A[1][0],xe=ie.y-re.y+A[0][1],Ve=ie.y+B.measured.height-re.y2+A[1][1];le=[[de,xe],[pe,Ve]]}let{position:se,positionAbsolute:te}=Rl({nodeId:G,nextPosition:Z,nodeLookup:_,nodeExtent:le||A,nodeOrigin:V,onError:W});ae=ae||B.position.x!==se.x||B.position.y!==se.y,B.position=se,B.internals.positionAbsolute=te}if(y=y||ae,!!ae&&(J(a,!0),h&&(o||z||!E&&Y))){let[G,B]=_l({nodeId:E,dragItems:a,nodeLookup:_});o?.(h,a,G,B),z?.(h,G,B),E||Y?.(h,B)}}async function D(){if(!p)return;let{transform:q,panBy:j,autoPanSpeed:_,autoPanOnNodeDrag:A}=t();if(!A){l=!1,cancelAnimationFrame(s);return}let[O,R]=bs(u,p,_);(O!==0||R!==0)&&(i.x=(i.x??0)-O/q[2],i.y=(i.y??0)-R/q[2],await j({x:O,y:R})&&M(i)),s=requestAnimationFrame(D)}function U(q){let{nodeLookup:j,multiSelectionActive:_,nodesDraggable:A,transform:O,snapGrid:R,snapToGrid:V,selectNodesOnDrag:z,onNodeDragStart:Y,onSelectionDragStart:W,unselectNodesAndEdges:J}=t();m=!0;let ae=!!E&&!_&&!j.get(E)?.selected;(!z||!S)&&!_&&E&&(j.get(E)?.selected||J()),S&&z&&E&&e?.(E);let ee=Ir(q.sourceEvent,{transform:O,snapGrid:R,snapToGrid:V,containerBounds:p});if(i=ee,a=Sb(j,A,ee,E,ae),a.size>0&&(n||Y||!E&&W)){let[re,fe]=_l({nodeId:E,dragItems:a,nodeLookup:j});n?.(q.sourceEvent,a,re,fe),Y?.(q.sourceEvent,re,fe),E||W?.(q.sourceEvent,fe)}}let H=Ga().clickDistance(T).on("start",q=>{let{domNode:j,nodeDragThreshold:_,transform:A,snapGrid:O,snapToGrid:R}=t();p=j?.getBoundingClientRect()||null,g=!1,y=!1,h=q.sourceEvent,_===0&&U(q),i=Ir(q.sourceEvent,{transform:A,snapGrid:O,snapToGrid:R,containerBounds:p}),u=mt(q.sourceEvent,p)}).on("drag",q=>{let{autoPanOnNodeDrag:j,transform:_,snapGrid:A,snapToGrid:O,nodeDragThreshold:R,nodeLookup:V}=t(),z=Ir(q.sourceEvent,{transform:_,snapGrid:A,snapToGrid:O,containerBounds:p});if(h=q.sourceEvent,(q.sourceEvent.type==="touchmove"&&q.sourceEvent.touches.length>1||E&&!V.has(E))&&(g=!0),!g){if(!l&&j&&m&&(l=!0,D()),!m){let Y=mt(q.sourceEvent,p),W=Y.x-u.x,J=Y.y-u.y;Math.sqrt(W*W+J*J)>R&&U(q)}(i.x!==z.xSnapped||i.y!==z.ySnapped)&&a&&m&&(u=mt(q.sourceEvent,p),M(z))}}).on("end",q=>{if(!m||g){g&&a.size>0&&t().updateNodePositions(a,!1);return}if(l=!1,m=!1,cancelAnimationFrame(s),a.size>0){let{nodeLookup:j,updateNodePositions:_,onNodeDragStop:A,onSelectionDragStop:O}=t();if(y&&(_(a,!1),y=!1),r||A||!E&&O){let[R,V]=_l({nodeId:E,dragItems:a,nodeLookup:j,dragging:!1});r?.(q.sourceEvent,a,R,V),A?.(q.sourceEvent,R,V),E||O?.(q.sourceEvent,V)}}}).filter(q=>{let j=q.target;return!q.button&&(!N||!Md(j,`.${N}`,x))&&(!v||Md(j,v,x))});f.call(H)}function b(){f?.on(".drag",null)}return{update:w,destroy:b}}function _b(e,t,n){let o=[],r={x:e.x-n,y:e.y-n,width:n*2,height:n*2};for(let i of t.values())Dr(r,Mo(i))>0&&o.push(i);return o}var Eb=250;function Cb(e,t,n,o){let r=[],i=1/0,s=_b(e,n,t+Eb);for(let a of s){let l=[...a.internals.handleBounds?.source??[],...a.internals.handleBounds?.target??[]];for(let u of l){if(o.nodeId===u.nodeId&&o.type===u.type&&o.id===u.id)continue;let{x:p,y:m}=vn(a,u,u.position,!0),f=Math.sqrt(Math.pow(p-e.x,2)+Math.pow(m-e.y,2));f>t||(f<i?(r=[{...u,x:p,y:m}],i=f):f===i&&r.push({...u,x:p,y:m}))}}if(!r.length)return null;if(r.length>1){let a=o.type==="source"?"target":"source";return r.find(l=>l.type===a)??r[0]}return r[0]}function Gd(e,t,n,o,r,i=!1){let s=o.get(e);if(!s)return null;let a=r==="strict"?s.internals.handleBounds?.[t]:[...s.internals.handleBounds?.source??[],...s.internals.handleBounds?.target??[]],l=(n?a?.find(u=>u.id===n):a?.[0])??null;return l&&i?{...l,...vn(s,l,l.position,!0)}:l}function Zd(e,t){return e||(t?.classList.contains("target")?"target":t?.classList.contains("source")?"source":null)}function Mb(e,t){let n=null;return t?n=!0:e&&!t&&(n=!1),n}var Qd=()=>!0;function Tb(e,{connectionMode:t,connectionRadius:n,handleId:o,nodeId:r,edgeUpdaterType:i,isTarget:s,domNode:a,nodeLookup:l,lib:u,autoPanOnConnect:p,flowId:m,panBy:f,cancelConnection:g,onConnectStart:y,onConnect:h,onConnectEnd:w,isValidConnection:b=Qd,onReconnectEnd:N,updateConnection:v,getTransform:x,getFromHandle:S,autoPanSpeed:E,dragThreshold:T=1,handleDomNode:M}){let D=Fl(e.target),U=0,H,{x:q,y:j}=mt(e),_=Zd(i,M),A=a?.getBoundingClientRect(),O=!1;if(!A||!_)return;let R=Gd(r,_,o,l,t);if(!R)return;let V=mt(e,A),z=!1,Y=null,W=!1,J=null;function ae(){if(!p||!A)return;let[se,te]=bs(V,A,E);f({x:se,y:te}),U=requestAnimationFrame(ae)}let ee={...R,nodeId:r,type:_,position:R.position},re=l.get(r),G={inProgress:!0,isValid:null,from:vn(re,ee,oe.Left,!0),fromHandle:ee,fromPosition:ee.position,fromNode:re,to:V,toHandle:null,toPosition:yd[ee.position],toNode:null,pointer:V};function B(){O=!0,v(G),y?.(e,{nodeId:r,handleId:o,handleType:_})}T===0&&B();function Z(se){if(!O){let{x:Ve,y:wt}=mt(se),Ye=Ve-q,We=wt-j;if(!(Ye*Ye+We*We>T*T))return;B()}if(!S()||!ee){le(se);return}let te=x();V=mt(se,A),H=Cb(Ao(V,te,!1,[1,1]),n,l,ee),z||(ae(),z=!0);let ie=ef(se,{handle:H,connectionMode:t,fromNodeId:r,fromHandleId:o,fromType:s?"target":"source",isValidConnection:b,doc:D,lib:u,flowId:m,nodeLookup:l});J=ie.handleDomNode,Y=ie.connection,W=Mb(!!H,ie.isValid);let de=l.get(r),pe=de?vn(de,ee,oe.Left,!0):G.from,xe={...G,from:pe,isValid:W,to:ie.toHandle&&W?Fn({x:ie.toHandle.x,y:ie.toHandle.y},te):V,toHandle:ie.toHandle,toPosition:W&&ie.toHandle?ie.toHandle.position:yd[ee.position],toNode:ie.toHandle?l.get(ie.toHandle.nodeId):null,pointer:V};v(xe),G=xe}function le(se){if(!("touches"in se&&se.touches.length>0)){if(O){(H||J)&&Y&&W&&h?.(Y);let{inProgress:te,...ie}=G,de={...ie,toPosition:G.toHandle?G.toPosition:null};w?.(se,de),i&&N?.(se,de)}g(),cancelAnimationFrame(U),z=!1,W=!1,Y=null,J=null,D.removeEventListener("mousemove",Z),D.removeEventListener("mouseup",le),D.removeEventListener("touchmove",Z),D.removeEventListener("touchend",le)}}D.addEventListener("mousemove",Z),D.addEventListener("mouseup",le),D.addEventListener("touchmove",Z),D.addEventListener("touchend",le)}function ef(e,{handle:t,connectionMode:n,fromNodeId:o,fromHandleId:r,fromType:i,doc:s,lib:a,flowId:l,isValidConnection:u=Qd,nodeLookup:p}){let m=i==="target",f=t?s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`):null,{x:g,y}=mt(e),h=s.elementFromPoint(g,y),w=h?.classList.contains(`${a}-flow__handle`)?h:f,b={handleDomNode:w,isValid:!1,connection:null,toHandle:null};if(w){let N=Zd(void 0,w),v=w.getAttribute("data-nodeid"),x=w.getAttribute("data-handleid"),S=w.classList.contains("connectable"),E=w.classList.contains("connectableend");if(!v||!N)return b;let T={source:m?v:o,sourceHandle:m?x:r,target:m?o:v,targetHandle:m?r:x};b.connection=T;let D=S&&E&&(n===bn.Strict?m&&N==="source"||!m&&N==="target":v!==o||x!==r);b.isValid=D&&u(T),b.toHandle=Gd(v,N,x,p,n,!0)}return b}var Ts={onPointerDown:Tb,isValid:ef};function tf({domNode:e,panZoom:t,getTransform:n,getViewScale:o}){let r=Qe(e);function i({translateExtent:a,width:l,height:u,zoomStep:p=1,pannable:m=!0,zoomable:f=!0,inversePan:g=!1}){let y=v=>{if(v.sourceEvent.type!=="wheel"||!t)return;let x=n(),S=v.sourceEvent.ctrlKey&&Io()?10:1,E=-v.sourceEvent.deltaY*(v.sourceEvent.deltaMode===1?.05:v.sourceEvent.deltaMode?1:.002)*p,T=x[2]*Math.pow(2,E*S);t.scaleTo(T)},h=[0,0],w=v=>{(v.sourceEvent.type==="mousedown"||v.sourceEvent.type==="touchstart")&&(h=[v.sourceEvent.clientX??v.sourceEvent.touches[0].clientX,v.sourceEvent.clientY??v.sourceEvent.touches[0].clientY])},b=v=>{let x=n();if(v.sourceEvent.type!=="mousemove"&&v.sourceEvent.type!=="touchmove"||!t)return;let S=[v.sourceEvent.clientX??v.sourceEvent.touches[0].clientX,v.sourceEvent.clientY??v.sourceEvent.touches[0].clientY],E=[S[0]-h[0],S[1]-h[1]];h=S;let T=o()*Math.max(x[2],Math.log(x[2]))*(g?-1:1),M={x:x[0]-E[0]*T,y:x[1]-E[1]*T},D=[[0,0],[l,u]];t.setViewportConstrained({x:M.x,y:M.y,zoom:x[2]},D,a)},N=Nl().on("start",w).on("zoom",m?b:null).on("zoom.wheel",f?y:null);r.call(N,{})}function s(){r.on("zoom",null)}return{update:i,destroy:s,pointer:rt}}var As=e=>({x:e.x,y:e.y,zoom:e.k}),El=({x:e,y:t,zoom:n})=>Ar.translate(e,t).scale(n),yn=(e,t)=>e.target.closest(`.${t}`),nf=(e,t)=>t===2&&Array.isArray(e)&&e.includes(2),Ab=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,Cl=(e,t=0,n=Ab,o=()=>{})=>{let r=typeof t=="number"&&t>0;return r||o(),r?e.transition().duration(t).ease(n).on("end",o):e},of=e=>{let t=e.ctrlKey&&Io()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*t};function Ib({zoomPanValues:e,noWheelClassName:t,d3Selection:n,d3Zoom:o,panOnScrollMode:r,panOnScrollSpeed:i,zoomOnPinch:s,onPanZoomStart:a,onPanZoom:l,onPanZoomEnd:u}){return p=>{if(yn(p,t))return p.ctrlKey&&p.preventDefault(),!1;p.preventDefault(),p.stopImmediatePropagation();let m=n.property("__zoom").k||1;if(p.ctrlKey&&s){let w=rt(p),b=of(p),N=m*Math.pow(2,b);o.scaleTo(n,N,w,p);return}let f=p.deltaMode===1?20:1,g=r===sn.Vertical?0:p.deltaX*f,y=r===sn.Horizontal?0:p.deltaY*f;!Io()&&p.shiftKey&&r!==sn.Vertical&&(g=p.deltaY*f,y=0),o.translateBy(n,-(g/m)*i,-(y/m)*i,{internal:!0});let h=As(n.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?l?.(p,h):(e.isPanScrolling=!0,a?.(p,h)),e.panScrollTimeout=setTimeout(()=>{u?.(p,h),e.isPanScrolling=!1},150)}}function Ob({noWheelClassName:e,preventScrolling:t,d3ZoomHandler:n}){return function(o,r){let i=o.type==="wheel",s=!t&&i&&!o.ctrlKey,a=yn(o,e);if(o.ctrlKey&&i&&a&&o.preventDefault(),s||a)return null;o.preventDefault(),n.call(this,o,r)}}function Db({zoomPanValues:e,onDraggingChange:t,onPanZoomStart:n}){return o=>{if(o.sourceEvent?.internal)return;let r=As(o.transform);e.mouseButton=o.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=r,o.sourceEvent?.type==="mousedown"&&t(!0),n&&n?.(o.sourceEvent,r)}}function Pb({zoomPanValues:e,panOnDrag:t,onPaneContextMenu:n,onTransformChange:o,onPanZoom:r}){return i=>{e.usedRightMouseButton=!!(n&&nf(t,e.mouseButton??0)),i.sourceEvent?.sync||o([i.transform.x,i.transform.y,i.transform.k]),r&&!i.sourceEvent?.internal&&r?.(i.sourceEvent,As(i.transform))}}function Rb({zoomPanValues:e,panOnDrag:t,panOnScroll:n,onDraggingChange:o,onPanZoomEnd:r,onPaneContextMenu:i}){return s=>{if(!s.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,i&&nf(t,e.mouseButton??0)&&!e.usedRightMouseButton&&s.sourceEvent&&i(s.sourceEvent),e.usedRightMouseButton=!1,o(!1),r)){let a=As(s.transform);e.prevViewport=a,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{r?.(s.sourceEvent,a)},n?150:0)}}}function $b({panActivationKeyPressed:e,zoomActivationKeyPressed:t,zoomOnScroll:n,zoomOnPinch:o,panOnDrag:r,panOnScroll:i,zoomOnDoubleClick:s,userSelectionActive:a,noWheelClassName:l,noPanClassName:u,lib:p,connectionInProgress:m}){return f=>{let g=t||n,y=o&&f.ctrlKey,h=f.type==="wheel";if(f.button===1&&f.type==="mousedown"&&(yn(f,`${p}-flow__node`)||yn(f,`${p}-flow__edge`)||yn(f,`${p}-flow__selection`)||yn(f,`${p}-flow__nodesselection`)))return!0;if(!r&&!g&&!i&&!s&&!o||a||m&&!h||yn(f,l)&&h||yn(f,u)&&(!h||i&&h&&!t)||!o&&f.ctrlKey&&h)return!1;if(!o&&f.type==="touchstart"&&f.touches?.length>1)return f.preventDefault(),!1;if(!g&&!i&&!y&&h||!r&&(f.type==="mousedown"||f.type==="touchstart")||Array.isArray(r)&&!r.includes(f.button)&&f.type==="mousedown")return!1;let w=Array.isArray(r)&&r.includes(f.button)||!f.button||f.button<=1;return(!f.ctrlKey||h||e)&&w}}function rf({domNode:e,minZoom:t,maxZoom:n,translateExtent:o,viewport:r,onPanZoom:i,onPanZoomStart:s,onPanZoomEnd:a,onDraggingChange:l}){let u={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},p=e.getBoundingClientRect(),m=[[0,0],[p.width,p.height]],f=typeof ResizeObserver<"u"?new ResizeObserver(j=>{let _=j[0];_?.contentRect&&(m=[[0,0],[_.contentRect.width,_.contentRect.height]])}):null;f?.observe(e);let g=Nl().extent(()=>m).scaleExtent([t,n]).translateExtent(o),y=Qe(e).call(g);x({x:r.x,y:r.y,zoom:_o(r.zoom,t,n)},[[0,0],[p.width,p.height]],o);let h=y.on("wheel.zoom"),w=y.on("dblclick.zoom");g.wheelDelta(of);async function b(j,_){return y?new Promise(A=>{g?.interpolate(_?.interpolate==="linear"?bo:vo).transform(Cl(y,_?.duration,_?.ease,()=>A(!0)),j)}):!1}function N({noWheelClassName:j,noPanClassName:_,onPaneContextMenu:A,userSelectionActive:O,panOnScroll:R,panOnDrag:V,panOnScrollMode:z,panOnScrollSpeed:Y,preventScrolling:W,zoomOnPinch:J,zoomOnScroll:ae,zoomOnDoubleClick:ee,panActivationKeyPressed:re=!1,zoomActivationKeyPressed:fe,lib:G,onTransformChange:B,connectionInProgress:Z,paneClickDistance:le,selectionOnDrag:se}){O&&!u.isZoomingOrPanning&&g.on("zoom",null);let te=R&&!fe&&!O;g.clickDistance(se?1/0:!pt(le)||le<0?0:le);let ie=te?Ib({zoomPanValues:u,noWheelClassName:j,d3Selection:y,d3Zoom:g,panOnScrollMode:z,panOnScrollSpeed:Y,zoomOnPinch:J,onPanZoomStart:s,onPanZoom:i,onPanZoomEnd:a}):Ob({noWheelClassName:j,preventScrolling:W,d3ZoomHandler:h});y.on("wheel.zoom",ie,{passive:!1});let de=Db({zoomPanValues:u,onDraggingChange:l,onPanZoomStart:s});g.on("start",de);let pe=Pb({zoomPanValues:u,panOnDrag:V,onPaneContextMenu:!!A,onPanZoom:i,onTransformChange:B});g.on("zoom",pe);let xe=Rb({zoomPanValues:u,panOnDrag:V,panOnScroll:R,onPaneContextMenu:A,onPanZoomEnd:a,onDraggingChange:l});g.on("end",xe);let Ve=$b({panActivationKeyPressed:re,zoomActivationKeyPressed:fe,panOnDrag:V,zoomOnScroll:ae,panOnScroll:R,zoomOnDoubleClick:ee,zoomOnPinch:J,userSelectionActive:O,noPanClassName:_,noWheelClassName:j,lib:G,connectionInProgress:Z});g.filter(Ve),ee?y.on("dblclick.zoom",w):y.on("dblclick.zoom",null)}function v(){g.on("zoom",null),f?.disconnect()}async function x(j,_,A){let O=El(j),R=g?.constrain()(O,_,A);return R&&await b(R),R}async function S(j,_){let A=El(j);return await b(A,_),A}function E(j){if(y){let _=El(j),A=y.property("__zoom");(A.k!==j.zoom||A.x!==j.x||A.y!==j.y)&&g?.transform(y,_,null,{sync:!0})}}function T(){let j=y?Sl(y.node()):{x:0,y:0,k:1};return{x:j.x,y:j.y,zoom:j.k}}async function M(j,_){return y?new Promise(A=>{g?.interpolate(_?.interpolate==="linear"?bo:vo).scaleTo(Cl(y,_?.duration,_?.ease,()=>A(!0)),j)}):!1}async function D(j,_){return y?new Promise(A=>{g?.interpolate(_?.interpolate==="linear"?bo:vo).scaleBy(Cl(y,_?.duration,_?.ease,()=>A(!0)),j)}):!1}function U(j){g?.scaleExtent(j)}function H(j){g?.translateExtent(j)}function q(j){let _=!pt(j)||j<0?0:j;g?.clickDistance(_)}return{update:N,destroy:v,setViewport:S,setViewportConstrained:x,getViewport:T,scaleTo:M,scaleBy:D,setScaleExtent:U,setTranslateExtent:H,syncViewport:E,setClickDistance:q}}var xn;(function(e){e.Line="line",e.Handle="handle"})(xn||(xn={}));function Lb({width:e,prevWidth:t,height:n,prevHeight:o,affectsX:r,affectsY:i}){let s=e-t,a=n-o,l=[s>0?1:s<0?-1:0,a>0?1:a<0?-1:0];return s&&r&&(l[0]=l[0]*-1),a&&i&&(l[1]=l[1]*-1),l}function Td(e){let t=e.includes("right")||e.includes("left"),n=e.includes("bottom")||e.includes("top"),o=e.includes("left"),r=e.includes("top");return{isHorizontal:t,isVertical:n,affectsX:o,affectsY:r}}function gn(e,t){return Math.max(0,t-e)}function wn(e,t){return Math.max(0,e-t)}function gs(e,t,n){return Math.max(0,t-e,e-n)}function Ad(e,t){return e?!t:t}function Hb(e,t,n,o,r,i,s,a){let{affectsX:l,affectsY:u}=t,{isHorizontal:p,isVertical:m}=t,f=p&&m,{xSnapped:g,ySnapped:y}=n,{minWidth:h,maxWidth:w,minHeight:b,maxHeight:N}=o,{x:v,y:x,width:S,height:E,aspectRatio:T}=e,M=Math.floor(p?g-e.pointerX:0),D=Math.floor(m?y-e.pointerY:0),U=S+(l?-M:M),H=E+(u?-D:D),q=-i[0]*S,j=-i[1]*E,_=gs(U,h,w),A=gs(H,b,N);if(s){let V=0,z=0;l&&M<0?V=gn(v+M+q,s[0][0]):!l&&M>0&&(V=wn(v+U+q,s[1][0])),u&&D<0?z=gn(x+D+j,s[0][1]):!u&&D>0&&(z=wn(x+H+j,s[1][1])),_=Math.max(_,V),A=Math.max(A,z)}if(a){let V=0,z=0;l&&M>0?V=wn(v+M,a[0][0]):!l&&M<0&&(V=gn(v+U,a[1][0])),u&&D>0?z=wn(x+D,a[0][1]):!u&&D<0&&(z=gn(x+H,a[1][1])),_=Math.max(_,V),A=Math.max(A,z)}if(r){if(p){let V=gs(U/T,b,N)*T;if(_=Math.max(_,V),s){let z=0;!l&&!u||l&&!u&&f?z=wn(x+j+U/T,s[1][1])*T:z=gn(x+j+(l?M:-M)/T,s[0][1])*T,_=Math.max(_,z)}if(a){let z=0;!l&&!u||l&&!u&&f?z=gn(x+U/T,a[1][1])*T:z=wn(x+(l?M:-M)/T,a[0][1])*T,_=Math.max(_,z)}}if(m){let V=gs(H*T,h,w)/T;if(A=Math.max(A,V),s){let z=0;!l&&!u||u&&!l&&f?z=wn(v+H*T+q,s[1][0])/T:z=gn(v+(u?D:-D)*T+q,s[0][0])/T,A=Math.max(A,z)}if(a){let z=0;!l&&!u||u&&!l&&f?z=gn(v+H*T,a[1][0])/T:z=wn(v+(u?D:-D)*T,a[0][0])/T,A=Math.max(A,z)}}}D=D+(D<0?A:-A),M=M+(M<0?_:-_),r&&(f?U>H*T?D=(Ad(l,u)?-M:M)/T:M=(Ad(l,u)?-D:D)*T:p?(D=M/T,u=l):(M=D*T,l=u));let O=l?v+M:v,R=u?x+D:x;return{width:S+(l?-M:M),height:E+(u?-D:D),x:i[0]*M*(l?-1:1)+O,y:i[1]*D*(u?-1:1)+R}}var sf={width:0,height:0,x:0,y:0},Vb={...sf,pointerX:0,pointerY:0,aspectRatio:1};function zb(e,t,n){let o=t.position.x+e.position.x,r=t.position.y+e.position.y,i=e.measured.width??0,s=e.measured.height??0,a=n[0]*i,l=n[1]*s;return[[o-a,r-l],[o+i-a,r+s-l]]}function af({domNode:e,nodeId:t,getStoreItems:n,onChange:o,onEnd:r}){let i=Qe(e),s={controlDirection:Td("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function a({controlPosition:u,boundaries:p,keepAspectRatio:m,resizeDirection:f,onResizeStart:g,onResize:y,onResizeEnd:h,shouldResize:w}){let b={...sf},N={...Vb};s={boundaries:p,resizeDirection:f,keepAspectRatio:m,controlDirection:Td(u)};let v,x=null,S=[],E,T,M,D=Ga().on("start",U=>{let{nodeLookup:H,transform:q,snapGrid:j,snapToGrid:_,nodeOrigin:A,paneDomNode:O}=n();if(v=H.get(t),!v)return;x=O?.getBoundingClientRect()??null;let{xSnapped:R,ySnapped:V}=Ir(U.sourceEvent,{transform:q,snapGrid:j,snapToGrid:_,containerBounds:x});b={width:v.measured.width??0,height:v.measured.height??0,x:v.position.x??0,y:v.position.y??0},N={...b,pointerX:R,pointerY:V,aspectRatio:b.width/b.height},E=void 0,T=Kn(v.extent)?v.extent:void 0,v.parentId&&(v.extent==="parent"||v.expandParent)&&(E=H.get(v.parentId)),E&&v.extent==="parent"&&(T=[[0,0],[E.measured.width,E.measured.height]]),S=[],M=void 0;for(let[z,Y]of H)if(Y.parentId===t&&(S.push({id:z,position:{...Y.position},extent:Y.extent}),Y.extent==="parent"||Y.expandParent)){let W=zb(Y,v,Y.origin??A);M?M=[[Math.min(W[0][0],M[0][0]),Math.min(W[0][1],M[0][1])],[Math.max(W[1][0],M[1][0]),Math.max(W[1][1],M[1][1])]]:M=W}g?.(U,{...b})}).on("drag",U=>{let{transform:H,snapGrid:q,snapToGrid:j,nodeOrigin:_}=n(),A=Ir(U.sourceEvent,{transform:H,snapGrid:q,snapToGrid:j,containerBounds:x}),O=[];if(!v)return;let{x:R,y:V,width:z,height:Y}=b,W={},J=v.origin??_,{width:ae,height:ee,x:re,y:fe}=Hb(N,s.controlDirection,A,s.boundaries,s.keepAspectRatio,J,T,M),G=ae!==z,B=ee!==Y,Z=re!==R&&G,le=fe!==V&&B;if(!Z&&!le&&!G&&!B)return;let se={prevValues:{...b},startX:N.x,startY:N.y,childNodes:S.map(pe=>({...pe,position:{...pe.position}}))};if((Z||le||J[0]===1||J[1]===1)&&(W.x=Z?re:b.x,W.y=le?fe:b.y,b.x=W.x,b.y=W.y,S.length>0)){let pe=re-R,xe=fe-V;for(let Ve of S)Ve.position={x:Ve.position.x-pe+J[0]*(ae-z),y:Ve.position.y-xe+J[1]*(ee-Y)},O.push(Ve)}if((G||B)&&(W.width=G&&(!s.resizeDirection||s.resizeDirection==="horizontal")?ae:b.width,W.height=B&&(!s.resizeDirection||s.resizeDirection==="vertical")?ee:b.height,b.width=W.width,b.height=W.height),E&&v.expandParent){let pe=J[0]*(W.width??0);W.x&&W.x<pe&&(b.x=pe,N.x=N.x-(W.x-pe));let xe=J[1]*(W.height??0);W.y&&W.y<xe&&(b.y=xe,N.y=N.y-(W.y-xe))}let te=Lb({width:b.width,prevWidth:z,height:b.height,prevHeight:Y,affectsX:s.controlDirection.affectsX,affectsY:s.controlDirection.affectsY}),ie={...b,direction:te};if(w?.(U,ie)===!1){b=se.prevValues,N.x=se.startX,N.y=se.startY,S.forEach((pe,xe)=>{pe.position=se.childNodes[xe].position});return}y?.(U,ie),o(W,O)}).on("end",U=>{h?.(U,{...b}),r?.({...b})});i.call(D)}function l(){i.on(".drag",null)}return{update:a,destroy:l}}var vf=ua(require("react"),1),xf=ua(hf(),1);var wf={},gf=e=>{let t,n=new Set,o=(p,m)=>{let f=typeof p=="function"?p(t):p;if(!Object.is(f,t)){let g=t;t=m??(typeof f!="object"||f===null)?f:Object.assign({},t,f),n.forEach(y=>y(t,g))}},r=()=>t,l={setState:o,getState:r,getInitialState:()=>u,subscribe:p=>(n.add(p),()=>n.delete(p)),destroy:()=>{(wf.env?wf.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},u=t=e(o,r,l);return l},yf=e=>e?gf(e):gf;var{useDebugValue:r0}=vf.default,{useSyncExternalStoreWithSelector:i0}=xf.default,s0=e=>e;function Ql(e,t=s0,n){let o=i0(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,n);return r0(o),o}var bf=(e,t)=>{let n=yf(e),o=(r,i=t)=>Ql(n,r,i);return Object.assign(o,n),o},kf=(e,t)=>e?bf(e,t):bf;function Oe(e,t){if(Object.is(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;if(e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(let[o,r]of e)if(!Object.is(r,t.get(o)))return!1;return!0}if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let o of e)if(!t.has(o))return!1;return!0}let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;for(let o of n)if(!Object.prototype.hasOwnProperty.call(t,o)||!Object.is(e[o],t[o]))return!1;return!0}var a0=require("react-dom"),Rs=(0,$.createContext)(null),l0=Rs.Provider,Xf=ct.error001("react");function ke(e,t){let n=(0,$.useContext)(Rs);if(n===null)throw new Error(Xf);return Ql(n,e,t)}function Ie(){let e=(0,$.useContext)(Rs);if(e===null)throw new Error(Xf);return(0,$.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var Sf={display:"none"},c0={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},Jf="react-flow__node-desc",Gf="react-flow__edge-desc",u0="react-flow__aria-live",d0=e=>e.ariaLiveMessage,f0=e=>e.ariaLabelConfig;function p0({rfId:e}){let t=ke(d0);return(0,L.jsx)("div",{id:`${u0}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:c0,children:t})}function m0({rfId:e,disableKeyboardA11y:t}){let n=ke(f0);return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("div",{id:`${Jf}-${e}`,style:Sf,children:t?n["node.a11yDescription.default"]:n["node.a11yDescription.keyboardDisabled"]}),(0,L.jsx)("div",{id:`${Gf}-${e}`,style:Sf,children:n["edge.a11yDescription.default"]}),!t&&(0,L.jsx)(p0,{rfId:e})]})}var $s=(0,$.forwardRef)(({position:e="top-left",children:t,className:n,style:o,...r},i)=>{let s=`${e}`.split("-");return(0,L.jsx)("div",{className:Re(["react-flow__panel",n,...s]),style:o,ref:i,...r,children:t})});$s.displayName="Panel";var Nf="https://reactflow.dev?utm_source=attribution";function h0({proOptions:e,position:t="bottom-right"}){return(0,$.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,L.jsx)($s,{position:t,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${Nf}`,children:(0,L.jsx)("a",{href:Nf,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var g0=e=>{let t=[],n=[];for(let[,o]of e.nodeLookup)o.selected&&t.push(o.internals.userNode);for(let[,o]of e.edgeLookup)o.selected&&n.push(o);return{selectedNodes:t,selectedEdges:n}},Os=e=>e.id;function w0(e,t){return Oe(e.selectedNodes.map(Os),t.selectedNodes.map(Os))&&Oe(e.selectedEdges.map(Os),t.selectedEdges.map(Os))}function y0({onSelectionChange:e}){let t=Ie(),{selectedNodes:n,selectedEdges:o}=ke(g0,w0);return(0,$.useEffect)(()=>{let r={nodes:n,edges:o};e?.(r),t.getState().onSelectionChangeHandlers.forEach(i=>i(r))},[n,o,e]),null}var b0=e=>!!e.onSelectionChangeHandlers;function v0({onSelectionChange:e}){let t=ke(b0);return e||t?(0,L.jsx)(y0,{onSelectionChange:e}):null}var Zf=[0,0],x0={x:0,y:0,zoom:1},k0=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],_f=[...k0,"rfId"],S0=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),Ef={translateExtent:Eo,nodeOrigin:Zf,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function N0(e){let{setNodes:t,setEdges:n,setMinZoom:o,setMaxZoom:r,setTranslateExtent:i,setNodeExtent:s,reset:a,setDefaultNodesAndEdges:l}=ke(S0,Oe),u=Ie();(0,$.useEffect)(()=>(l(e.defaultNodes,e.defaultEdges),()=>{p.current=Ef,a()}),[]);let p=(0,$.useRef)(Ef);return(0,$.useEffect)(()=>{for(let m of _f){let f=e[m],g=p.current[m];f!==g&&(typeof e[m]>"u"||(m==="nodes"?t(f):m==="edges"?n(f):m==="minZoom"?o(f):m==="maxZoom"?r(f):m==="translateExtent"?i(f):m==="nodeExtent"?s(f):m==="ariaLabelConfig"?u.setState({ariaLabelConfig:Hd(f)}):m==="fitView"?u.setState({fitViewQueued:f}):m==="fitViewOptions"?u.setState({fitViewOptions:f}):u.setState({[m]:f})))}p.current=e},_f.map(m=>e[m])),null}function Cf(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function _0(e){let[t,n]=(0,$.useState)(e==="system"?null:e);return(0,$.useEffect)(()=>{if(e!=="system"){n(e);return}let o=Cf(),r=()=>n(o?.matches?"dark":"light");return r(),o?.addEventListener("change",r),()=>{o?.removeEventListener("change",r)}},[e]),t!==null?t:Cf()?.matches?"dark":"light"}var Mf=typeof document<"u"?document:null;function $r(e=null,t={target:Mf,actInsideInputWithModifier:!0}){let[n,o]=(0,$.useState)(!1),r=(0,$.useRef)(!1),i=(0,$.useRef)(new Set([])),[s,a]=(0,$.useMemo)(()=>{if(e!==null){let u=(Array.isArray(e)?e:[e]).filter(m=>typeof m=="string").map(m=>m.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),p=u.reduce((m,f)=>m.concat(...f),[]);return[u,p]}return[[],[]]},[e]);return(0,$.useEffect)(()=>{let l=t?.target??Mf,u=t?.actInsideInputWithModifier??!0;if(e!==null){let p=g=>{if(r.current=g.ctrlKey||g.metaKey||g.shiftKey||g.altKey,(!r.current||r.current&&!u)&&Kl(g))return!1;let h=Af(g.code,a);if(i.current.add(g[h]),Tf(s,i.current,!1)){let w=g.composedPath?.()?.[0]||g.target,b=w?.nodeName==="BUTTON"||w?.nodeName==="A";t.preventDefault!==!1&&(r.current||!b)&&g.preventDefault(),o(!0)}},m=g=>{let y=Af(g.code,a);Tf(s,i.current,!0)?(o(!1),i.current.clear()):i.current.delete(g[y]),g.key==="Meta"&&i.current.clear(),r.current=!1},f=()=>{i.current.clear(),o(!1)};return l?.addEventListener("keydown",p),l?.addEventListener("keyup",m),window.addEventListener("blur",f),window.addEventListener("contextmenu",f),()=>{l?.removeEventListener("keydown",p),l?.removeEventListener("keyup",m),window.removeEventListener("blur",f),window.removeEventListener("contextmenu",f)}}},[e,o]),n}function Tf(e,t,n){return e.filter(o=>n||o.length===t.size).some(o=>o.every(r=>t.has(r)))}function Af(e,t){return t.includes(e)?"code":"key"}var E0=()=>{let e=Ie();return(0,$.useMemo)(()=>({zoomIn:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1.2,t):!1},zoomOut:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1/1.2,t):!1},zoomTo:async(t,n)=>{let{panZoom:o}=e.getState();return o?o.scaleTo(t,n):!1},getZoom:()=>e.getState().transform[2],setViewport:async(t,n)=>{let{transform:[o,r,i],panZoom:s}=e.getState();return s?(await s.setViewport({x:t.x??o,y:t.y??r,zoom:t.zoom??i},n),!0):!1},getViewport:()=>{let[t,n,o]=e.getState().transform;return{x:t,y:n,zoom:o}},setCenter:async(t,n,o)=>e.getState().setCenter(t,n,o),fitBounds:async(t,n)=>{let{width:o,height:r,minZoom:i,maxZoom:s,panZoom:a}=e.getState(),l=Pr(t,o,r,i,s,n?.padding??.1);return a?(await a.setViewport(l,{duration:n?.duration,ease:n?.ease,interpolate:n?.interpolate}),!0):!1},screenToFlowPosition:(t,n={})=>{let{transform:o,snapGrid:r,snapToGrid:i,domNode:s}=e.getState();if(!s)return t;let{x:a,y:l}=s.getBoundingClientRect(),u={x:t.x-a,y:t.y-l},p=n.snapGrid??r,m=n.snapToGrid??i;return Ao(u,o,m,p)},flowToScreenPosition:t=>{let{transform:n,domNode:o}=e.getState();if(!o)return t;let{x:r,y:i}=o.getBoundingClientRect(),s=Fn(t,n);return{x:s.x+r,y:s.y+i}}}),[])};function Qf(e,t){let n=[],o=new Map,r=[];for(let i of e)if(i.type==="add"){r.push(i);continue}else if(i.type==="remove"||i.type==="replace")o.set(i.id,[i]);else{let s=o.get(i.id);s?s.push(i):o.set(i.id,[i])}for(let i of t){let s=o.get(i.id);if(!s){n.push(i);continue}if(s[0].type==="remove")continue;if(s[0].type==="replace"){n.push({...s[0].item});continue}let a={...i};for(let l of s)C0(l,a);n.push(a)}return r.length&&r.forEach(i=>{i.index!==void 0?n.splice(i.index,0,{...i.item}):n.push({...i.item})}),n}function C0(e,t){switch(e.type){case"select":{t.selected=e.selected;break}case"position":{typeof e.position<"u"&&(t.position=e.position),typeof e.dragging<"u"&&(t.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(t.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(t.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(t.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(t.resizing=e.resizing);break}}}function ep(e,t){return Qf(e,t)}function tp(e,t){return Qf(e,t)}function qn(e,t){return{id:e,type:"select",selected:t}}function Do(e,t=new Set){let n=[];for(let[o,r]of e){let i=t.has(o);!(r.selected===void 0&&!i)&&r.selected!==i&&n.push(qn(r.id,i))}return n}function If({items:e=[],lookup:t}){let n=[],o=new Map(e.map(r=>[r.id,r]));for(let[r,i]of e.entries()){let s=t.get(i.id),a=s?.internals?.userNode??s;a!==void 0&&a!==i&&n.push({id:i.id,item:i,type:"replace"}),a===void 0&&n.push({item:i,type:"add",index:r})}for(let[r]of t)o.get(r)===void 0&&n.push({id:r,type:"remove"});return n}function Of(e){return{id:e.id,type:"remove"}}var M0=Hl("React Flow","https://reactflow.dev/");function oc(e,t,n={}){return Bd(e,t,{...n,onError:n.onError??M0})}var Df=e=>Id(e),T0=e=>Ol(e);function np(e){return(0,$.forwardRef)(e)}var op=typeof window<"u"?$.useLayoutEffect:$.useEffect;function Pf(e){let[t,n]=(0,$.useState)(BigInt(0)),[o]=(0,$.useState)(()=>A0(()=>n(r=>r+BigInt(1))));return op(()=>{let r=o.get();r.length&&(e(r),o.reset())},[t]),o}function A0(e){let t=[];return{get:()=>t,reset:()=>{t=[]},push:n=>{t.push(n),e()}}}var rp=(0,$.createContext)(null);function I0({children:e}){let t=Ie(),n=(0,$.useCallback)(a=>{let{nodes:l=[],setNodes:u,hasDefaultNodes:p,onNodesChange:m,nodeLookup:f,fitViewQueued:g,onNodesChangeMiddlewareMap:y}=t.getState(),h=l;for(let b of a)h=typeof b=="function"?b(h):b;let w=If({items:h,lookup:f});for(let b of y.values())w=b(w);p&&u(h),w.length>0?m?.(w):g&&window.requestAnimationFrame(()=>{let{fitViewQueued:b,nodes:N,setNodes:v}=t.getState();b&&v(N)})},[]),o=Pf(n),r=(0,$.useCallback)(a=>{let{edges:l=[],setEdges:u,hasDefaultEdges:p,onEdgesChange:m,edgeLookup:f}=t.getState(),g=l;for(let y of a)g=typeof y=="function"?y(g):y;p?u(g):m&&m(If({items:g,lookup:f}))},[]),i=Pf(r),s=(0,$.useMemo)(()=>({nodeQueue:o,edgeQueue:i}),[]);return(0,L.jsx)(rp.Provider,{value:s,children:e})}function O0(){let e=(0,$.useContext)(rp);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var D0=e=>!!e.panZoom;function Lr(){let e=E0(),t=Ie(),n=O0(),o=ke(D0),r=(0,$.useMemo)(()=>{let i=m=>t.getState().nodeLookup.get(m),s=m=>{n.nodeQueue.push(m)},a=m=>{n.edgeQueue.push(m)},l=m=>{let{nodeLookup:f,nodeOrigin:g}=t.getState(),y=Df(m)?m:f.get(m.id),h=y.parentId?zl(y.position,y.measured,y.parentId,f,g):y.position,w={...y,position:h,width:y.measured?.width??y.width,height:y.measured?.height??y.height};return Mo(w,y.parentId?void 0:g)},u=(m,f,g={replace:!1})=>{s(y=>y.map(h=>{if(h.id===m){let w=typeof f=="function"?f(h):f;return g.replace&&Df(w)?w:{...h,...w}}return h}))},p=(m,f,g={replace:!1})=>{a(y=>y.map(h=>{if(h.id===m){let w=typeof f=="function"?f(h):f;return g.replace&&T0(w)?w:{...h,...w}}return h}))};return{getNodes:()=>t.getState().nodes.map(m=>({...m})),getNode:m=>i(m)?.internals.userNode,getInternalNode:i,getEdges:()=>{let{edges:m=[]}=t.getState();return m.map(f=>({...f}))},getEdge:m=>t.getState().edgeLookup.get(m),setNodes:s,setEdges:a,addNodes:m=>{let f=Array.isArray(m)?m:[m];n.nodeQueue.push(g=>[...g,...f])},addEdges:m=>{let f=Array.isArray(m)?m:[m];n.edgeQueue.push(g=>[...g,...f])},toObject:()=>{let{nodes:m=[],edges:f=[],transform:g}=t.getState(),[y,h,w]=g;return{nodes:m.map(b=>({...b})),edges:f.map(b=>({...b})),viewport:{x:y,y:h,zoom:w}}},deleteElements:async({nodes:m=[],edges:f=[]})=>{let{nodes:g,edges:y,onNodesDelete:h,onEdgesDelete:w,triggerNodeChanges:b,triggerEdgeChanges:N,onDelete:v,onBeforeDelete:x}=t.getState(),{nodes:S,edges:E}=await Pd({nodesToRemove:m,edgesToRemove:f,nodes:g,edges:y,onBeforeDelete:x}),T=E.length>0,M=S.length>0;if(T){let D=E.map(Of);w?.(E),N(D)}if(M){let D=S.map(Of);h?.(S),b(D)}return(M||T)&&v?.({nodes:S,edges:E}),{deletedNodes:S,deletedEdges:E}},getIntersectingNodes:(m,f=!0,g)=>{let y=Ll(m),h=y?m:l(m),w=g!==void 0;if(!h)return[];let{nodeOrigin:b}=t.getState();return(g||t.getState().nodes).filter(N=>{let v=t.getState().nodeLookup.get(N.id);if(v&&!y&&(N.id===m.id||!v.internals.positionAbsolute))return!1;let x=Mo(w?N:v,b),S=Dr(x,h);return f&&S>0||S>=x.width*x.height||S>=h.width*h.height})},isNodeIntersecting:(m,f,g=!0)=>{let h=Ll(m)?m:l(m);if(!h)return!1;let w=Dr(h,f);return g&&w>0||w>=f.width*f.height||w>=h.width*h.height},updateNode:u,updateNodeData:(m,f,g={replace:!1})=>{u(m,y=>{let h=typeof f=="function"?f(y):f;return g.replace?{...y,data:h}:{...y,data:{...y.data,...h}}},g)},updateEdge:p,updateEdgeData:(m,f,g={replace:!1})=>{p(m,y=>{let h=typeof f=="function"?f(y):f;return g.replace?{...y,data:h}:{...y,data:{...y.data,...h}}},g)},getNodesBounds:m=>{let{nodeLookup:f,nodeOrigin:g}=t.getState();return Pl(m,{nodeLookup:f,nodeOrigin:g})},getHandleConnections:({type:m,id:f,nodeId:g})=>Array.from(t.getState().connectionLookup.get(`${g}-${m}${f?`-${f}`:""}`)?.values()??[]),getNodeConnections:({type:m,handleId:f,nodeId:g})=>Array.from(t.getState().connectionLookup.get(`${g}${m?f?`-${m}-${f}`:`-${m}`:""}`)?.values()??[]),fitView:async m=>{let f=t.getState().fitViewResolver??Ld();return t.setState({fitViewQueued:!0,fitViewOptions:m,fitViewResolver:f}),n.nodeQueue.push(g=>[...g]),f.promise}}},[]);return(0,$.useMemo)(()=>({...r,...e,viewportInitialized:o}),[o])}var Rf=e=>e.selected,P0=typeof window<"u"?window:void 0;function R0({deleteKeyCode:e,multiSelectionKeyCode:t}){let n=Ie(),{deleteElements:o}=Lr(),r=$r(e,{actInsideInputWithModifier:!1}),i=$r(t,{target:P0});(0,$.useEffect)(()=>{if(r){let{edges:s,nodes:a}=n.getState();o({nodes:a.filter(Rf),edges:s.filter(Rf)}),n.setState({nodesSelectionActive:!1})}},[r]),(0,$.useEffect)(()=>{n.setState({multiSelectionActive:i})},[i])}function $0(e){let t=Ie();(0,$.useEffect)(()=>{let n=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let o=ks(e.current);(o.height===0||o.width===0)&&t.getState().onError?.("004",ct.error004()),t.setState({width:o.width||500,height:o.height||500})};if(e.current){n(),window.addEventListener("resize",n);let o=new ResizeObserver(()=>n());return o.observe(e.current),()=>{window.removeEventListener("resize",n),o.disconnect()}}},[])}var Ls={position:"absolute",width:"100%",height:"100%",top:0,left:0},L0=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function H0({onPaneContextMenu:e,zoomOnScroll:t=!0,zoomOnPinch:n=!0,panOnScroll:o=!1,panActivationKeyPressed:r,panOnScrollSpeed:i=.5,panOnScrollMode:s=sn.Free,zoomOnDoubleClick:a=!0,panOnDrag:l=!0,defaultViewport:u,translateExtent:p,minZoom:m,maxZoom:f,zoomActivationKeyCode:g,preventScrolling:y=!0,children:h,noWheelClassName:w,noPanClassName:b,onViewportChange:N,isControlledViewport:v,paneClickDistance:x,selectionOnDrag:S}){let E=Ie(),T=(0,$.useRef)(null),{userSelectionActive:M,lib:D,connectionInProgress:U}=ke(L0,Oe),H=$r(g),q=(0,$.useRef)();$0(T);let j=(0,$.useCallback)(_=>{N?.({x:_[0],y:_[1],zoom:_[2]}),v||E.setState({transform:_})},[N,v]);return(0,$.useEffect)(()=>{if(T.current){q.current=rf({domNode:T.current,minZoom:m,maxZoom:f,translateExtent:p,viewport:u,onDraggingChange:R=>E.setState(V=>V.paneDragging===R?V:{paneDragging:R}),onPanZoomStart:(R,V)=>{let{onViewportChangeStart:z,onMoveStart:Y}=E.getState();Y?.(R,V),z?.(V)},onPanZoom:(R,V)=>{let{onViewportChange:z,onMove:Y}=E.getState();Y?.(R,V),z?.(V)},onPanZoomEnd:(R,V)=>{let{onViewportChangeEnd:z,onMoveEnd:Y}=E.getState();Y?.(R,V),z?.(V)}});let{x:_,y:A,zoom:O}=q.current.getViewport();return E.setState({panZoom:q.current,transform:[_,A,O],domNode:T.current.closest(".react-flow")}),()=>{q.current?.destroy()}}},[]),(0,$.useEffect)(()=>{q.current?.update({onPaneContextMenu:e,zoomOnScroll:t,zoomOnPinch:n,panOnScroll:o,panActivationKeyPressed:r,panOnScrollSpeed:i,panOnScrollMode:s,zoomOnDoubleClick:a,panOnDrag:l,zoomActivationKeyPressed:H,preventScrolling:y,noPanClassName:b,userSelectionActive:M,noWheelClassName:w,lib:D,onTransformChange:j,connectionInProgress:U,selectionOnDrag:S,paneClickDistance:x})},[e,t,n,o,r,i,s,a,l,H,y,b,M,w,D,j,U,S,x]),(0,L.jsx)("div",{className:"react-flow__renderer",ref:T,style:Ls,children:h})}var V0=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function z0(){let{userSelectionActive:e,userSelectionRect:t}=ke(V0,Oe);return e&&t?(0,L.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:t.width,height:t.height,transform:`translate(${t.x}px, ${t.y}px)`}}):null}var ec=(e,t)=>n=>{n.target===t.current&&e?.(n)},B0=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function j0({isSelecting:e,selectionKeyPressed:t,selectionMode:n=Bn.Full,panOnDrag:o,autoPanOnSelection:r,paneClickDistance:i,selectionOnDrag:s,onSelectionStart:a,onSelectionEnd:l,onPaneClick:u,onPaneContextMenu:p,onPaneScroll:m,onPaneMouseEnter:f,onPaneMouseMove:g,onPaneMouseLeave:y,children:h}){let w=(0,$.useRef)(0),b=Ie(),{userSelectionActive:N,elementsSelectable:v,dragging:x,panBy:S,autoPanSpeed:E}=ke(B0,Oe),T=v&&(e||N),M=(0,$.useRef)(null),D=(0,$.useRef)(),U=(0,$.useRef)(new Set),H=(0,$.useRef)(new Set),q=(0,$.useRef)(!1),j=(0,$.useRef)(!1),_=(0,$.useRef)({x:0,y:0}),A=(0,$.useRef)(!1),O=B=>{if(j.current||q.current||b.getState().connection.inProgress){j.current=!1,q.current=!1;return}let{connectionClickStartHandle:Z,connection:le,onClickConnectEnd:se,resetSelectedElements:te}=b.getState();if(Z){let ie=structuredClone(le);delete ie.inProgress,ie.toPosition=ie.toHandle?ie.toHandle.position:null,se?.(B.nativeEvent,ie),b.setState({connectionClickStartHandle:null})}u?.(B),te(),b.setState({nodesSelectionActive:!1})},R=B=>{if(Array.isArray(o)&&o?.includes(2)){B.preventDefault();return}p?.(B)},V=m?B=>m(B):void 0,z=B=>{j.current&&(B.stopPropagation(),j.current=!1)},Y=B=>{if(B.pointerType==="touch"&&o!==!1&&!t)return;let{domNode:Z,transform:le}=b.getState();if(D.current=Z?.getBoundingClientRect(),!D.current)return;let se=B.target===M.current;if(!se&&!!B.target.closest(".nokey")||!e||!(s&&se||t)||B.button!==0||!B.isPrimary)return;B.target?.setPointerCapture?.(B.pointerId),j.current=!1;let{x:de,y:pe}=mt(B.nativeEvent,D.current),xe=Ao({x:de,y:pe},le);b.setState({userSelectionRect:{width:0,height:0,startX:xe.x,startY:xe.y,x:de,y:pe}}),se||(B.stopPropagation(),B.preventDefault())};function W(B,Z){let{userSelectionRect:le}=b.getState();if(!le)return;let{transform:se,nodeLookup:te,edgeLookup:ie,connectionLookup:de,triggerNodeChanges:pe,triggerEdgeChanges:xe,defaultEdgeOptions:Ve}=b.getState(),wt={x:le.startX,y:le.startY},{x:Ye,y:We}=Fn(wt,se),nt={startX:wt.x,startY:wt.y,x:B<Ye?B:Ye,y:Z<We?Z:We,width:Math.abs(B-Ye),height:Math.abs(Z-We)},Sn=U.current,Fe=H.current;U.current=new Set(ys(te,nt,se,n===Bn.Partial,!0).map(Xe=>Xe.id)),H.current=new Set;let yt=Ve?.selectable??!0;for(let Xe of U.current){let st=de.get(Xe);if(st)for(let{edgeId:ut}of st.values()){let Xt=ie.get(ut);Xt&&(Xt.selectable??yt)&&H.current.add(ut)}}if(!Bl(Sn,U.current)){let Xe=Do(te,U.current);pe(Xe)}if(!Bl(Fe,H.current)){let Xe=Do(ie,H.current);xe(Xe)}b.setState({userSelectionRect:nt,userSelectionActive:!0,nodesSelectionActive:!1})}function J(){if(!r||!D.current)return;let[B,Z]=bs(_.current,D.current,E);S({x:B,y:Z}).then(le=>{if(!j.current||!le){w.current=requestAnimationFrame(J);return}let{x:se,y:te}=_.current;W(se,te),w.current=requestAnimationFrame(J)})}let ae=()=>{cancelAnimationFrame(w.current),w.current=0,A.current=!1};(0,$.useEffect)(()=>()=>ae(),[]);let ee=B=>{let{userSelectionRect:Z,transform:le,resetSelectedElements:se}=b.getState();if(!D.current||!Z)return;let{x:te,y:ie}=mt(B.nativeEvent,D.current);_.current={x:te,y:ie};let de=Fn({x:Z.startX,y:Z.startY},le);if(!j.current){let pe=t?0:i;if(Math.hypot(te-de.x,ie-de.y)<=pe)return;se(),a?.(B)}j.current=!0,A.current||(J(),A.current=!0),W(te,ie)},re=B=>{if(!T){B.target===M.current&&b.getState().connection.inProgress&&(q.current=!0);return}B.button===0&&(B.target?.releasePointerCapture?.(B.pointerId),!N&&B.target===M.current&&b.getState().userSelectionRect&&O?.(B),b.setState({userSelectionActive:!1,userSelectionRect:null}),j.current&&(l?.(B),b.setState({nodesSelectionActive:U.current.size>0})),ae())},fe=B=>{B.target?.releasePointerCapture?.(B.pointerId),ae()},G=o===!0||Array.isArray(o)&&o.includes(0);return(0,L.jsxs)("div",{className:Re(["react-flow__pane",{draggable:G,dragging:x,selection:e}]),onClick:T?void 0:ec(O,M),onContextMenu:ec(R,M),onWheel:ec(V,M),onPointerEnter:T?void 0:f,onPointerMove:T?ee:g,onPointerUp:re,onPointerCancel:T?fe:void 0,onPointerDownCapture:T?Y:void 0,onClickCapture:T?z:void 0,onPointerLeave:y,ref:M,style:Ls,children:[h,(0,L.jsx)(z0,{})]})}function nc({id:e,store:t,unselect:n=!1,nodeRef:o}){let{addSelectedNodes:r,unselectNodesAndEdges:i,multiSelectionActive:s,nodeLookup:a,onError:l}=t.getState(),u=a.get(e);if(!u){l?.("012",ct.error012(e));return}t.setState({nodesSelectionActive:!1}),u.selected?(n||u.selected&&s)&&(i({nodes:[u],edges:[]}),requestAnimationFrame(()=>o?.current?.blur())):r([e])}function ip({nodeRef:e,disabled:t=!1,noDragClassName:n,handleSelector:o,nodeId:r,isSelectable:i,nodeClickDistance:s}){let a=Ie(),[l,u]=(0,$.useState)(!1),p=(0,$.useRef)();return(0,$.useEffect)(()=>{if(!t)return p.current=Jd({getStoreItems:()=>a.getState(),onNodeMouseDown:m=>{nc({id:m,store:a,nodeRef:e})},onDragStart:()=>{u(!0)},onDragStop:()=>{u(!1)}}),()=>{p.current?.destroy(),p.current=void 0}},[t,a,e]),(0,$.useEffect)(()=>{t||!e.current||!p.current||p.current.update({noDragClassName:n,handleSelector:o,domNode:e.current,isSelectable:i,nodeId:r,nodeClickDistance:s})},[n,o,t,i,e,r,s]),l}var F0=e=>t=>t.selected&&(t.draggable||e&&typeof t.draggable>"u");function sp(){let e=Ie();return(0,$.useCallback)(n=>{let{nodeExtent:o,snapToGrid:r,snapGrid:i,nodesDraggable:s,onError:a,updateNodePositions:l,nodeLookup:u,nodeOrigin:p}=e.getState(),m=new Map,f=F0(s),g=r?i[0]:5,y=r?i[1]:5,h=n.direction.x*g*n.factor,w=n.direction.y*y*n.factor;for(let[,b]of u){if(!f(b))continue;let N={x:b.internals.positionAbsolute.x+h,y:b.internals.positionAbsolute.y+w};r&&(N=To(N,i));let{position:v,positionAbsolute:x}=Rl({nodeId:b.id,nextPosition:N,nodeLookup:u,nodeExtent:o,nodeOrigin:p,onError:a});b.position=v,b.internals.positionAbsolute=x,m.set(b.id,b)}l(m)},[])}var rc=(0,$.createContext)(null),K0=rc.Provider;rc.Consumer;var ap=()=>(0,$.useContext)(rc),q0=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),lp=(0,$.createContext)(null);function U0({children:e}){let t=ke(q0,Oe);return(0,L.jsx)(lp.Provider,{value:t,children:e})}function Y0(){let e=(0,$.useContext)(lp);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var W0={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},X0=(e,t,n)=>o=>{let{connectionClickStartHandle:r,connectionMode:i,connection:s}=o,{fromHandle:a,toHandle:l,isValid:u}=s;if(!a&&!r)return W0;let p=l?.nodeId===e&&l?.id===t&&l?.type===n;return{connectingFrom:a?.nodeId===e&&a?.id===t&&a?.type===n,connectingTo:p,clickConnecting:r?.nodeId===e&&r?.id===t&&r?.type===n,isPossibleEndHandle:i===bn.Strict?a?.type!==n:e!==a?.nodeId||t!==a?.id,connectionInProcess:!!a,clickConnectionInProcess:!!r,valid:p&&u}};function J0({type:e="source",position:t=oe.Top,isValidConnection:n,isConnectable:o=!0,isConnectableStart:r=!0,isConnectableEnd:i=!0,id:s,onConnect:a,children:l,className:u,onMouseDown:p,onTouchStart:m,...f},g){let y=s||null,h=e==="target",w=Ie(),b=ap(),{connectOnClick:N,noPanClassName:v,rfId:x}=Y0(),{connectingFrom:S,connectingTo:E,clickConnecting:T,isPossibleEndHandle:M,connectionInProcess:D,clickConnectionInProcess:U,valid:H}=ke(X0(b,y,e),Oe);b||w.getState().onError?.("010",ct.error010());let q=A=>{let{defaultEdgeOptions:O,onConnect:R,hasDefaultEdges:V}=w.getState(),z={...O,...A};if(V){let{edges:Y,setEdges:W,onError:J}=w.getState();W(oc(z,Y,{onError:J}))}R?.(z),a?.(z)},j=A=>{if(!b)return;let O=ql(A.nativeEvent);if(r&&(O&&A.button===0||!O)){let R=w.getState();Ts.onPointerDown(A.nativeEvent,{handleDomNode:A.currentTarget,autoPanOnConnect:R.autoPanOnConnect,connectionMode:R.connectionMode,connectionRadius:R.connectionRadius,domNode:R.domNode,nodeLookup:R.nodeLookup,lib:R.lib,isTarget:h,handleId:y,nodeId:b,flowId:R.rfId,panBy:R.panBy,cancelConnection:R.cancelConnection,onConnectStart:R.onConnectStart,onConnectEnd:(...V)=>w.getState().onConnectEnd?.(...V),updateConnection:R.updateConnection,onConnect:q,isValidConnection:n||((...V)=>w.getState().isValidConnection?.(...V)??!0),getTransform:()=>w.getState().transform,getFromHandle:()=>w.getState().connection.fromHandle,autoPanSpeed:R.autoPanSpeed,dragThreshold:R.connectionDragThreshold})}O?p?.(A):m?.(A)},_=A=>{let{onClickConnectStart:O,onClickConnectEnd:R,connectionClickStartHandle:V,connectionMode:z,isValidConnection:Y,lib:W,rfId:J,nodeLookup:ae,connection:ee}=w.getState();if(!b||!V&&!r)return;if(!V){O?.(A.nativeEvent,{nodeId:b,handleId:y,handleType:e}),w.setState({connectionClickStartHandle:{nodeId:b,type:e,id:y}});return}let re=Fl(A.target),fe=n||Y,{connection:G,isValid:B}=Ts.isValid(A.nativeEvent,{handle:{nodeId:b,id:y,type:e},connectionMode:z,fromNodeId:V.nodeId,fromHandleId:V.id||null,fromType:V.type,isValidConnection:fe,flowId:J,doc:re,lib:W,nodeLookup:ae});B&&G&&q(G);let Z=structuredClone(ee);delete Z.inProgress,Z.toPosition=Z.toHandle?Z.toHandle.position:null,R?.(A,Z),w.setState({connectionClickStartHandle:null})};return(0,L.jsx)("div",{"data-handleid":y,"data-nodeid":b,"data-handlepos":t,"data-id":`${x}-${b}-${y}-${e}`,className:Re(["react-flow__handle",`react-flow__handle-${t}`,"nodrag",v,u,{source:!h,target:h,connectable:o,connectablestart:r,connectableend:i,clickconnecting:T,connectingfrom:S,connectingto:E,valid:H,connectionindicator:o&&(!D||M)&&(D||U?i:r)}]),onMouseDown:j,onTouchStart:j,onClick:N?_:void 0,ref:g,...f,children:l})}var Wt=(0,$.memo)(np(J0));function G0({data:e,isConnectable:t,sourcePosition:n=oe.Bottom}){return(0,L.jsxs)(L.Fragment,{children:[e?.label,(0,L.jsx)(Wt,{type:"source",position:n,isConnectable:t})]})}function Z0({data:e,isConnectable:t,targetPosition:n=oe.Top,sourcePosition:o=oe.Bottom}){return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(Wt,{type:"target",position:n,isConnectable:t}),e?.label,(0,L.jsx)(Wt,{type:"source",position:o,isConnectable:t})]})}function Q0(){return null}function ev({data:e,isConnectable:t,targetPosition:n=oe.Top}){return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(Wt,{type:"target",position:n,isConnectable:t}),e?.label]})}var Ps={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},$f={input:G0,default:Z0,output:ev,group:Q0};function tv(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var nv=e=>{let{width:t,height:n,x:o,y:r}=Co(e.nodeLookup,{filter:i=>!!i.selected});return{width:pt(t)?t:null,height:pt(n)?n:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${o}px,${r}px)`}};function ov({onSelectionContextMenu:e,noPanClassName:t,disableKeyboardA11y:n}){let o=Ie(),{width:r,height:i,transformString:s,userSelectionActive:a}=ke(nv,Oe),l=sp(),u=(0,$.useRef)(null);(0,$.useEffect)(()=>{n||u.current?.focus({preventScroll:!0})},[n]);let p=!a&&r!==null&&i!==null;if(ip({nodeRef:u,disabled:!p}),!p)return null;let m=e?g=>{let y=o.getState().nodes.filter(h=>h.selected);e(g,y)}:void 0,f=g=>{Object.prototype.hasOwnProperty.call(Ps,g.key)&&(g.preventDefault(),l({direction:Ps[g.key],factor:g.shiftKey?4:1}))};return(0,L.jsx)("div",{className:Re(["react-flow__nodesselection","react-flow__container",t]),style:{transform:s},children:(0,L.jsx)("div",{ref:u,className:"react-flow__nodesselection-rect",onContextMenu:m,tabIndex:n?void 0:-1,onKeyDown:n?void 0:f,style:{width:r,height:i}})})}var Lf=typeof window<"u"?window:void 0,rv=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function cp({children:e,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,paneClickDistance:a,deleteKeyCode:l,selectionKeyCode:u,selectionOnDrag:p,selectionMode:m,onSelectionStart:f,onSelectionEnd:g,multiSelectionKeyCode:y,panActivationKeyCode:h,zoomActivationKeyCode:w,elementsSelectable:b,zoomOnScroll:N,zoomOnPinch:v,panOnScroll:x,panOnScrollSpeed:S,panOnScrollMode:E,zoomOnDoubleClick:T,panOnDrag:M,autoPanOnSelection:D,defaultViewport:U,translateExtent:H,minZoom:q,maxZoom:j,preventScrolling:_,onSelectionContextMenu:A,noWheelClassName:O,noPanClassName:R,disableKeyboardA11y:V,onViewportChange:z,isControlledViewport:Y}){let{nodesSelectionActive:W,userSelectionActive:J}=ke(rv,Oe),ae=$r(u,{target:Lf}),ee=$r(h,{target:Lf}),re=ee||M,fe=ee||x,G=p&&re!==!0,B=ae||J||G;return R0({deleteKeyCode:l,multiSelectionKeyCode:y}),(0,L.jsx)(H0,{onPaneContextMenu:i,elementsSelectable:b,zoomOnScroll:N,zoomOnPinch:v,panOnScroll:fe,panActivationKeyPressed:ee,panOnScrollSpeed:S,panOnScrollMode:E,zoomOnDoubleClick:T,panOnDrag:!ae&&re,defaultViewport:U,translateExtent:H,minZoom:q,maxZoom:j,zoomActivationKeyCode:w,preventScrolling:_,noWheelClassName:O,noPanClassName:R,onViewportChange:z,isControlledViewport:Y,paneClickDistance:a,selectionOnDrag:G,children:(0,L.jsxs)(j0,{onSelectionStart:f,onSelectionEnd:g,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,panOnDrag:re,autoPanOnSelection:D,isSelecting:!!B,selectionMode:m,selectionKeyPressed:ae,paneClickDistance:a,selectionOnDrag:G,children:[e,W&&(0,L.jsx)(ov,{onSelectionContextMenu:A,noPanClassName:R,disableKeyboardA11y:V})]})})}cp.displayName="FlowRenderer";var iv=(0,$.memo)(cp),sv=e=>t=>e?ys(t.nodeLookup,{x:0,y:0,width:t.width,height:t.height},t.transform,!0).map(n=>n.id):Array.from(t.nodeLookup.keys());function av(e){return ke((0,$.useCallback)(sv(e),[e]),Oe)}var lv=e=>e.updateNodeInternals;function cv(){let e=ke(lv),[t]=(0,$.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(n=>{let o=new Map;n.forEach(r=>{let i=r.target.getAttribute("data-id");o.set(i,{id:i,nodeElement:r.target,force:!0})}),e(o)}));return(0,$.useEffect)(()=>()=>{t?.disconnect()},[t]),t}function uv({node:e,nodeType:t,hasDimensions:n,resizeObserver:o}){let r=Ie(),i=(0,$.useRef)(null),s=(0,$.useRef)(null),a=(0,$.useRef)(e.sourcePosition),l=(0,$.useRef)(e.targetPosition),u=(0,$.useRef)(t),p=n&&!!e.internals.handleBounds;return(0,$.useEffect)(()=>{i.current&&!e.hidden&&(!p||s.current!==i.current)&&(s.current&&o?.unobserve(s.current),o?.observe(i.current),s.current=i.current)},[p,e.hidden]),(0,$.useEffect)(()=>()=>{s.current&&(o?.unobserve(s.current),s.current=null)},[]),(0,$.useEffect)(()=>{if(i.current){let m=u.current!==t,f=a.current!==e.sourcePosition,g=l.current!==e.targetPosition;(m||f||g)&&(u.current=t,a.current=e.sourcePosition,l.current=e.targetPosition,r.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:i.current,force:!0}]])))}},[e.id,t,e.sourcePosition,e.targetPosition]),i}function dv({id:e,onClick:t,onMouseEnter:n,onMouseMove:o,onMouseLeave:r,onContextMenu:i,onDoubleClick:s,nodesDraggable:a,elementsSelectable:l,nodesConnectable:u,nodesFocusable:p,resizeObserver:m,noDragClassName:f,noPanClassName:g,disableKeyboardA11y:y,rfId:h,nodeTypes:w,nodeClickDistance:b,onError:N}){let{node:v,internals:x,isParent:S}=ke(B=>{let Z=B.nodeLookup.get(e),le=B.parentLookup.has(e);return{node:Z,internals:Z.internals,isParent:le}},Oe),E=v.type||"default",T=w?.[E]||$f[E];T===void 0&&(N?.("003",ct.error003(E)),E="default",T=w?.default||$f.default);let M=!!(v.draggable||a&&typeof v.draggable>"u"),D=!!(v.selectable||l&&typeof v.selectable>"u"),U=!!(v.connectable||u&&typeof v.connectable>"u"),H=!!(v.focusable||p&&typeof v.focusable>"u"),q=Ie(),j=Vl(v),_=uv({node:v,nodeType:E,hasDimensions:j,resizeObserver:m}),A=ip({nodeRef:_,disabled:v.hidden||!M,noDragClassName:f,handleSelector:v.dragHandle,nodeId:e,isSelectable:D,nodeClickDistance:b}),O=sp();if(v.hidden)return null;let R=ht(v),V=tv(v),z=D||M||t||n||o||r,Y=n?B=>n(B,{...x.userNode}):void 0,W=o?B=>o(B,{...x.userNode}):void 0,J=r?B=>r(B,{...x.userNode}):void 0,ae=i?B=>i(B,{...x.userNode}):void 0,ee=s?B=>s(B,{...x.userNode}):void 0,re=B=>{let{selectNodesOnDrag:Z,nodeDragThreshold:le}=q.getState();D&&(!Z||!M||le>0)&&nc({id:e,store:q,nodeRef:_}),t&&t(B,{...x.userNode})},fe=B=>{if(!(Kl(B.nativeEvent)||y)){if(Tl.includes(B.key)&&D){let Z=B.key==="Escape";nc({id:e,store:q,unselect:Z,nodeRef:_})}else if(M&&v.selected&&Object.prototype.hasOwnProperty.call(Ps,B.key)){B.preventDefault();let{ariaLabelConfig:Z}=q.getState();q.setState({ariaLiveMessage:Z["node.a11yDescription.ariaLiveMessage"]({direction:B.key.replace("Arrow","").toLowerCase(),x:~~x.positionAbsolute.x,y:~~x.positionAbsolute.y})}),O({direction:Ps[B.key],factor:B.shiftKey?4:1})}}},G=()=>{if(y||!_.current?.matches(":focus-visible"))return;let{transform:B,width:Z,height:le,autoPanOnNodeFocus:se,setCenter:te}=q.getState();if(!se)return;ys(new Map([[e,v]]),{x:0,y:0,width:Z,height:le},B,!0).length>0||te(v.position.x+R.width/2,v.position.y+R.height/2,{zoom:B[2]})};return(0,L.jsx)("div",{className:Re(["react-flow__node",`react-flow__node-${E}`,{[g]:M},v.className,{selected:v.selected,selectable:D,parent:S,draggable:M,dragging:A}]),ref:_,style:{zIndex:x.z,transform:`translate(${x.positionAbsolute.x}px,${x.positionAbsolute.y}px)`,pointerEvents:z?"all":"none",visibility:j?"visible":"hidden",...v.style,...V},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:Y,onMouseMove:W,onMouseLeave:J,onContextMenu:ae,onClick:re,onDoubleClick:ee,onKeyDown:H?fe:void 0,tabIndex:H?0:void 0,onFocus:H?G:void 0,role:v.ariaRole??(H?"group":void 0),"aria-roledescription":"node","aria-describedby":y?void 0:`${Jf}-${h}`,"aria-label":v.ariaLabel,...v.domAttributes,children:(0,L.jsx)(K0,{value:e,children:(0,L.jsx)(T,{id:e,data:v.data,type:E,positionAbsoluteX:x.positionAbsolute.x,positionAbsoluteY:x.positionAbsolute.y,selected:v.selected??!1,selectable:D,draggable:M,deletable:v.deletable??!0,isConnectable:U,sourcePosition:v.sourcePosition,targetPosition:v.targetPosition,dragging:A,dragHandle:v.dragHandle,zIndex:x.z,parentId:v.parentId,...R})})})}var fv=(0,$.memo)(dv),pv=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function up(e){let{nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,onError:r}=ke(pv,Oe),i=av(e.onlyRenderVisibleElements),s=cv();return(0,L.jsx)("div",{className:"react-flow__nodes",style:Ls,children:i.map(a=>(0,L.jsx)(fv,{id:a,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:s,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,nodeClickDistance:e.nodeClickDistance,onError:r},a))})}up.displayName="NodeRenderer";var mv=(0,$.memo)(up);function hv(e){return ke((0,$.useCallback)(n=>{if(!e)return n.edges.map(r=>r.id);let o=[];if(n.width&&n.height)for(let r of n.edges){let i=n.nodeLookup.get(r.source),s=n.nodeLookup.get(r.target);i&&s&&zd({sourceNode:i,targetNode:s,width:n.width,height:n.height,transform:n.transform})&&o.push(r.id)}return o},[e]),Oe)}var gv=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e}};return(0,L.jsx)("polyline",{className:"arrow",style:n,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},wv=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e,fill:e}};return(0,L.jsx)("polyline",{className:"arrowclosed",style:n,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},Hf={[No.Arrow]:gv,[No.ArrowClosed]:wv};function yv(e){let t=Ie();return(0,$.useMemo)(()=>Object.prototype.hasOwnProperty.call(Hf,e)?Hf[e]:(t.getState().onError?.("009",ct.error009(e)),null),[e])}var bv=({id:e,type:t,color:n,width:o=12.5,height:r=12.5,markerUnits:i="strokeWidth",strokeWidth:s,orient:a="auto-start-reverse"})=>{let l=yv(t);return l?(0,L.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${o}`,markerHeight:`${r}`,viewBox:"-10 -10 20 20",markerUnits:i,orient:a,refX:"0",refY:"0",children:(0,L.jsx)(l,{color:n,strokeWidth:s})}):null},dp=({defaultColor:e,rfId:t})=>{let n=ke(i=>i.edges),o=ke(i=>i.defaultEdgeOptions),r=(0,$.useMemo)(()=>Fd(n,{id:t,defaultColor:e,defaultMarkerStart:o?.markerStart,defaultMarkerEnd:o?.markerEnd}),[n,o,t,e]);return r.length?(0,L.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,L.jsx)("defs",{children:r.map(i=>(0,L.jsx)(bv,{id:i.id,type:i.type,color:i.color,width:i.width,height:i.height,markerUnits:i.markerUnits,strokeWidth:i.strokeWidth,orient:i.orient},i.id))})}):null};dp.displayName="MarkerDefinitions";var vv=(0,$.memo)(dp);function fp({x:e,y:t,label:n,labelStyle:o,labelShowBg:r=!0,labelBgStyle:i,labelBgPadding:s=[2,4],labelBgBorderRadius:a=2,children:l,className:u,...p}){let[m,f]=(0,$.useState)({x:1,y:0,width:0,height:0}),g=Re(["react-flow__edge-textwrapper",u]),y=(0,$.useRef)(null);return(0,$.useEffect)(()=>{if(y.current){let h=y.current.getBBox();f({x:h.x,y:h.y,width:h.width,height:h.height})}},[n]),n?(0,L.jsxs)("g",{transform:`translate(${e-m.width/2} ${t-m.height/2})`,className:g,visibility:m.width?"visible":"hidden",...p,children:[r&&(0,L.jsx)("rect",{width:m.width+2*s[0],x:-s[0],y:-s[1],height:m.height+2*s[1],className:"react-flow__edge-textbg",style:i,rx:a,ry:a}),(0,L.jsx)("text",{className:"react-flow__edge-text",y:m.height/2,dy:"0.3em",ref:y,style:o,children:n}),l]}):null}fp.displayName="EdgeText";var xv=(0,$.memo)(fp);function Hs({path:e,labelX:t,labelY:n,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:l,interactionWidth:u=20,...p}){return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("path",{...p,d:e,fill:"none",className:Re(["react-flow__edge-path",p.className])}),u?(0,L.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:u,className:"react-flow__edge-interaction"}):null,o&&pt(t)&&pt(n)?(0,L.jsx)(xv,{x:t,y:n,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:l}):null]})}function Vf({pos:e,x1:t,y1:n,x2:o,y2:r}){return e===oe.Left||e===oe.Right?[.5*(t+o),n]:[t,.5*(n+r)]}function pp({sourceX:e,sourceY:t,sourcePosition:n=oe.Bottom,targetX:o,targetY:r,targetPosition:i=oe.Top}){let[s,a]=Vf({pos:n,x1:e,y1:t,x2:o,y2:r}),[l,u]=Vf({pos:i,x1:o,y1:r,x2:e,y2:t}),[p,m,f,g]=Ss({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:s,sourceControlY:a,targetControlX:l,targetControlY:u});return[`M${e},${t} C${s},${a} ${l},${u} ${o},${r}`,p,m,f,g]}function mp(e){return(0,$.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,sourcePosition:s,targetPosition:a,label:l,labelStyle:u,labelShowBg:p,labelBgStyle:m,labelBgPadding:f,labelBgBorderRadius:g,style:y,markerEnd:h,markerStart:w,interactionWidth:b})=>{let[N,v,x]=pp({sourceX:n,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a}),S=e.isInternal?void 0:t;return(0,L.jsx)(Hs,{id:S,path:N,labelX:v,labelY:x,label:l,labelStyle:u,labelShowBg:p,labelBgStyle:m,labelBgPadding:f,labelBgBorderRadius:g,style:y,markerEnd:h,markerStart:w,interactionWidth:b})})}var kv=mp({isInternal:!1}),hp=mp({isInternal:!0});kv.displayName="SimpleBezierEdge";hp.displayName="SimpleBezierEdgeInternal";function gp(e){return(0,$.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:u,labelBgPadding:p,labelBgBorderRadius:m,style:f,sourcePosition:g=oe.Bottom,targetPosition:y=oe.Top,markerEnd:h,markerStart:w,pathOptions:b,interactionWidth:N})=>{let[v,x,S]=Rr({sourceX:n,sourceY:o,sourcePosition:g,targetX:r,targetY:i,targetPosition:y,borderRadius:b?.borderRadius,offset:b?.offset,stepPosition:b?.stepPosition}),E=e.isInternal?void 0:t;return(0,L.jsx)(Hs,{id:E,path:v,labelX:x,labelY:S,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:u,labelBgPadding:p,labelBgBorderRadius:m,style:f,markerEnd:h,markerStart:w,interactionWidth:N})})}var wp=gp({isInternal:!1}),yp=gp({isInternal:!0});wp.displayName="SmoothStepEdge";yp.displayName="SmoothStepEdgeInternal";function bp(e){return(0,$.memo)(({id:t,...n})=>{let o=e.isInternal?void 0:t;return(0,L.jsx)(wp,{...n,id:o,pathOptions:(0,$.useMemo)(()=>({borderRadius:0,offset:n.pathOptions?.offset}),[n.pathOptions?.offset])})})}var Sv=bp({isInternal:!1}),vp=bp({isInternal:!0});Sv.displayName="StepEdge";vp.displayName="StepEdgeInternal";function xp(e){return(0,$.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:u,labelBgPadding:p,labelBgBorderRadius:m,style:f,markerEnd:g,markerStart:y,interactionWidth:h})=>{let[w,b,N]=_s({sourceX:n,sourceY:o,targetX:r,targetY:i}),v=e.isInternal?void 0:t;return(0,L.jsx)(Hs,{id:v,path:w,labelX:b,labelY:N,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:u,labelBgPadding:p,labelBgBorderRadius:m,style:f,markerEnd:g,markerStart:y,interactionWidth:h})})}var Nv=xp({isInternal:!1}),kp=xp({isInternal:!0});Nv.displayName="StraightEdge";kp.displayName="StraightEdgeInternal";function Sp(e){return(0,$.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,sourcePosition:s=oe.Bottom,targetPosition:a=oe.Top,label:l,labelStyle:u,labelShowBg:p,labelBgStyle:m,labelBgPadding:f,labelBgBorderRadius:g,style:y,markerEnd:h,markerStart:w,pathOptions:b,interactionWidth:N})=>{let[v,x,S]=Ns({sourceX:n,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a,curvature:b?.curvature}),E=e.isInternal?void 0:t;return(0,L.jsx)(Hs,{id:E,path:v,labelX:x,labelY:S,label:l,labelStyle:u,labelShowBg:p,labelBgStyle:m,labelBgPadding:f,labelBgBorderRadius:g,style:y,markerEnd:h,markerStart:w,interactionWidth:N})})}var _v=Sp({isInternal:!1}),Np=Sp({isInternal:!0});_v.displayName="BezierEdge";Np.displayName="BezierEdgeInternal";var zf={default:Np,straight:kp,step:vp,smoothstep:yp,simplebezier:hp},Bf={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},Ev=(e,t,n)=>n===oe.Left?e-t:n===oe.Right?e+t:e,Cv=(e,t,n)=>n===oe.Top?e-t:n===oe.Bottom?e+t:e,jf="react-flow__edgeupdater";function Ff({position:e,centerX:t,centerY:n,radius:o=10,onMouseDown:r,onMouseEnter:i,onMouseOut:s,type:a}){return(0,L.jsx)("circle",{onMouseDown:r,onMouseEnter:i,onMouseOut:s,className:Re([jf,`${jf}-${a}`]),cx:Ev(t,o,e),cy:Cv(n,o,e),r:o,stroke:"transparent",fill:"transparent"})}function Mv({isReconnectable:e,reconnectRadius:t,edge:n,sourceX:o,sourceY:r,targetX:i,targetY:s,sourcePosition:a,targetPosition:l,onReconnect:u,onReconnectStart:p,onReconnectEnd:m,setReconnecting:f,setUpdateHover:g}){let y=Ie(),h=(x,S)=>{if(x.button!==0)return;let{autoPanOnConnect:E,domNode:T,connectionMode:M,connectionRadius:D,lib:U,onConnectStart:H,cancelConnection:q,nodeLookup:j,rfId:_,panBy:A,updateConnection:O}=y.getState(),R=S.type==="target",V=(W,J)=>{f(!1),m?.(W,n,S.type,J)},z=W=>u?.(n,W),Y=(W,J)=>{f(!0),p?.(x,n,S.type),H?.(W,J)};Ts.onPointerDown(x.nativeEvent,{autoPanOnConnect:E,connectionMode:M,connectionRadius:D,domNode:T,handleId:S.id,nodeId:S.nodeId,nodeLookup:j,isTarget:R,edgeUpdaterType:S.type,lib:U,flowId:_,cancelConnection:q,panBy:A,isValidConnection:(...W)=>y.getState().isValidConnection?.(...W)??!0,onConnect:z,onConnectStart:Y,onConnectEnd:(...W)=>y.getState().onConnectEnd?.(...W),onReconnectEnd:V,updateConnection:O,getTransform:()=>y.getState().transform,getFromHandle:()=>y.getState().connection.fromHandle,dragThreshold:y.getState().connectionDragThreshold,handleDomNode:x.currentTarget})},w=x=>h(x,{nodeId:n.target,id:n.targetHandle??null,type:"target"}),b=x=>h(x,{nodeId:n.source,id:n.sourceHandle??null,type:"source"}),N=()=>g(!0),v=()=>g(!1);return(0,L.jsxs)(L.Fragment,{children:[(e===!0||e==="source")&&(0,L.jsx)(Ff,{position:a,centerX:o,centerY:r,radius:t,onMouseDown:w,onMouseEnter:N,onMouseOut:v,type:"source"}),(e===!0||e==="target")&&(0,L.jsx)(Ff,{position:l,centerX:i,centerY:s,radius:t,onMouseDown:b,onMouseEnter:N,onMouseOut:v,type:"target"})]})}function Tv({id:e,edgesFocusable:t,edgesReconnectable:n,elementsSelectable:o,onClick:r,onDoubleClick:i,onContextMenu:s,onMouseEnter:a,onMouseMove:l,onMouseLeave:u,reconnectRadius:p,onReconnect:m,onReconnectStart:f,onReconnectEnd:g,rfId:y,edgeTypes:h,noPanClassName:w,onError:b,disableKeyboardA11y:N}){let v=ke(te=>te.edgeLookup.get(e)),x=ke(te=>te.defaultEdgeOptions);v=x?{...x,...v}:v;let S=v.type||"default",E=h?.[S]||zf[S];E===void 0&&(b?.("011",ct.error011(S)),S="default",E=h?.default||zf.default);let T=!!(v.focusable||t&&typeof v.focusable>"u"),M=typeof m<"u"&&(v.reconnectable||n&&typeof v.reconnectable>"u"),D=!!(v.selectable||o&&typeof v.selectable>"u"),U=(0,$.useRef)(null),[H,q]=(0,$.useState)(!1),[j,_]=(0,$.useState)(!1),A=Ie(),{zIndex:O=v.zIndex,sourceX:R,sourceY:V,targetX:z,targetY:Y,sourcePosition:W,targetPosition:J}=ke((0,$.useCallback)(te=>{let ie=te.nodeLookup.get(v.source),de=te.nodeLookup.get(v.target);if(!ie||!de)return Bf;let pe=jd({id:e,sourceNode:ie,targetNode:de,sourceHandle:v.sourceHandle||null,targetHandle:v.targetHandle||null,connectionMode:te.connectionMode,onError:b}),xe=Vd({selected:v.selected,zIndex:v.zIndex,sourceNode:ie,targetNode:de,elevateOnSelect:te.elevateEdgesOnSelect,zIndexMode:te.zIndexMode});return{...pe||Bf,zIndex:xe}},[v.source,v.target,v.sourceHandle,v.targetHandle,v.selected,v.zIndex,b]),Oe),ae=(0,$.useMemo)(()=>v.markerStart?`url('#${Es(v.markerStart,y)}')`:void 0,[v.markerStart,y]),ee=(0,$.useMemo)(()=>v.markerEnd?`url('#${Es(v.markerEnd,y)}')`:void 0,[v.markerEnd,y]);if(v.hidden||R===null||V===null||z===null||Y===null)return null;let re=te=>{let{addSelectedEdges:ie,unselectNodesAndEdges:de,multiSelectionActive:pe}=A.getState();D&&(A.setState({nodesSelectionActive:!1}),v.selected&&pe?(de({nodes:[],edges:[v]}),U.current?.blur()):ie([e])),r&&r(te,v)},fe=i?te=>{i(te,{...v})}:void 0,G=s?te=>{s(te,{...v})}:void 0,B=a?te=>{a(te,{...v})}:void 0,Z=l?te=>{l(te,{...v})}:void 0,le=u?te=>{u(te,{...v})}:void 0,se=te=>{if(!N&&Tl.includes(te.key)&&D){let{unselectNodesAndEdges:ie,addSelectedEdges:de}=A.getState();te.key==="Escape"?(U.current?.blur(),ie({edges:[v]})):de([e])}};return(0,L.jsx)("svg",{style:{zIndex:O},children:(0,L.jsxs)("g",{className:Re(["react-flow__edge",`react-flow__edge-${S}`,v.className,w,{selected:v.selected,animated:v.animated,inactive:!D&&!r,updating:H,selectable:D}]),onClick:re,onDoubleClick:fe,onContextMenu:G,onMouseEnter:B,onMouseMove:Z,onMouseLeave:le,onKeyDown:T?se:void 0,tabIndex:T?0:void 0,role:v.ariaRole??(T?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":v.ariaLabel===null?void 0:v.ariaLabel||`Edge from ${v.source} to ${v.target}`,"aria-describedby":T?`${Gf}-${y}`:void 0,ref:U,...v.domAttributes,children:[!j&&(0,L.jsx)(E,{id:e,source:v.source,target:v.target,type:v.type,selected:v.selected,animated:v.animated,selectable:D,deletable:v.deletable??!0,label:v.label,labelStyle:v.labelStyle,labelShowBg:v.labelShowBg,labelBgStyle:v.labelBgStyle,labelBgPadding:v.labelBgPadding,labelBgBorderRadius:v.labelBgBorderRadius,sourceX:R,sourceY:V,targetX:z,targetY:Y,sourcePosition:W,targetPosition:J,data:v.data,style:v.style,sourceHandleId:v.sourceHandle,targetHandleId:v.targetHandle,markerStart:ae,markerEnd:ee,pathOptions:"pathOptions"in v?v.pathOptions:void 0,interactionWidth:v.interactionWidth}),M&&(0,L.jsx)(Mv,{edge:v,isReconnectable:M,reconnectRadius:p,onReconnect:m,onReconnectStart:f,onReconnectEnd:g,sourceX:R,sourceY:V,targetX:z,targetY:Y,sourcePosition:W,targetPosition:J,setUpdateHover:q,setReconnecting:_})]})})}var Av=(0,$.memo)(Tv),Iv=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function _p({defaultMarkerColor:e,onlyRenderVisibleElements:t,rfId:n,edgeTypes:o,noPanClassName:r,onReconnect:i,onEdgeContextMenu:s,onEdgeMouseEnter:a,onEdgeMouseMove:l,onEdgeMouseLeave:u,onEdgeClick:p,reconnectRadius:m,onEdgeDoubleClick:f,onReconnectStart:g,onReconnectEnd:y,disableKeyboardA11y:h}){let{edgesFocusable:w,edgesReconnectable:b,elementsSelectable:N,onError:v}=ke(Iv,Oe),x=hv(t);return(0,L.jsxs)("div",{className:"react-flow__edges",children:[(0,L.jsx)(vv,{defaultColor:e,rfId:n}),x.map(S=>(0,L.jsx)(Av,{id:S,edgesFocusable:w,edgesReconnectable:b,elementsSelectable:N,noPanClassName:r,onReconnect:i,onContextMenu:s,onMouseEnter:a,onMouseMove:l,onMouseLeave:u,onClick:p,reconnectRadius:m,onDoubleClick:f,onReconnectStart:g,onReconnectEnd:y,rfId:n,onError:v,edgeTypes:o,disableKeyboardA11y:h},S))]})}_p.displayName="EdgeRenderer";var Ov=(0,$.memo)(_p),Kf=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function Dv({children:e}){let t=Ie(),n=(0,$.useRef)(null),[o]=(0,$.useState)(()=>t.getState().transform);return op(()=>{let r=null,i=()=>{let s=t.getState().transform;r&&s[0]===r[0]&&s[1]===r[1]&&s[2]===r[2]||(r=s,n.current&&(n.current.style.transform=Kf(s)))};return i(),t.subscribe(i)},[t]),(0,L.jsx)("div",{ref:n,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:Kf(o)},children:e})}function Pv(e){let t=Lr(),n=(0,$.useRef)(!1);(0,$.useEffect)(()=>{!n.current&&t.viewportInitialized&&e&&(setTimeout(()=>e(t),1),n.current=!0)},[e,t.viewportInitialized])}var Rv=e=>e.panZoom?.syncViewport;function $v(e){let t=ke(Rv),n=Ie();return(0,$.useEffect)(()=>{e&&(t?.(e),n.setState({transform:[e.x,e.y,e.zoom]}))},[e,t]),null}function qf(e){return e.connection.inProgress?{...e.connection,to:Ao(e.connection.to,e.transform)}:{...e.connection}}function Lv(e){return e?n=>{let o=qf(n);return e(o)}:qf}function Hv(e){let t=Lv(e);return ke(t,Oe)}var Vv=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function zv({containerStyle:e,style:t,type:n,component:o}){let{nodesConnectable:r,width:i,height:s,isValid:a,inProgress:l}=ke(Vv,Oe);return!(i&&r&&l)?null:(0,L.jsx)("svg",{style:e,width:i,height:s,className:"react-flow__connectionline react-flow__container",children:(0,L.jsx)("g",{className:Re(["react-flow__connection",jl(a)]),children:(0,L.jsx)(Ep,{style:t,type:n,CustomComponent:o,isValid:a})})})}var Ep=({style:e,type:t=Yt.Bezier,CustomComponent:n,isValid:o})=>{let{inProgress:r,from:i,fromNode:s,fromHandle:a,fromPosition:l,to:u,toNode:p,toHandle:m,toPosition:f,pointer:g}=Hv();if(!r)return;if(n)return(0,L.jsx)(n,{connectionLineType:t,connectionLineStyle:e,fromNode:s,fromHandle:a,fromX:i.x,fromY:i.y,toX:u.x,toY:u.y,fromPosition:l,toPosition:f,connectionStatus:jl(o),toNode:p,toHandle:m,pointer:g});let y="",h={sourceX:i.x,sourceY:i.y,sourcePosition:l,targetX:u.x,targetY:u.y,targetPosition:f};switch(t){case Yt.Bezier:[y]=Ns(h);break;case Yt.SimpleBezier:[y]=pp(h);break;case Yt.Step:[y]=Rr({...h,borderRadius:0});break;case Yt.SmoothStep:[y]=Rr(h);break;default:[y]=_s(h)}return(0,L.jsx)("path",{d:y,fill:"none",className:"react-flow__connection-path",style:e})};Ep.displayName="ConnectionLine";var Bv={};function Uf(e=Bv){let t=(0,$.useRef)(e),n=Ie();(0,$.useEffect)(()=>{},[e])}function jv(){let e=Ie(),t=(0,$.useRef)(!1);(0,$.useEffect)(()=>{},[])}function Cp({nodeTypes:e,edgeTypes:t,onInit:n,onNodeClick:o,onEdgeClick:r,onNodeDoubleClick:i,onEdgeDoubleClick:s,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:u,onNodeContextMenu:p,onSelectionContextMenu:m,onSelectionStart:f,onSelectionEnd:g,connectionLineType:y,connectionLineStyle:h,connectionLineComponent:w,connectionLineContainerStyle:b,selectionKeyCode:N,selectionOnDrag:v,selectionMode:x,multiSelectionKeyCode:S,panActivationKeyCode:E,zoomActivationKeyCode:T,deleteKeyCode:M,onlyRenderVisibleElements:D,elementsSelectable:U,defaultViewport:H,translateExtent:q,minZoom:j,maxZoom:_,preventScrolling:A,defaultMarkerColor:O,zoomOnScroll:R,zoomOnPinch:V,panOnScroll:z,panOnScrollSpeed:Y,panOnScrollMode:W,zoomOnDoubleClick:J,panOnDrag:ae,autoPanOnSelection:ee,onPaneClick:re,onPaneMouseEnter:fe,onPaneMouseMove:G,onPaneMouseLeave:B,onPaneScroll:Z,onPaneContextMenu:le,paneClickDistance:se,nodeClickDistance:te,onEdgeContextMenu:ie,onEdgeMouseEnter:de,onEdgeMouseMove:pe,onEdgeMouseLeave:xe,reconnectRadius:Ve,onReconnect:wt,onReconnectStart:Ye,onReconnectEnd:We,noDragClassName:nt,noWheelClassName:Sn,noPanClassName:Fe,disableKeyboardA11y:yt,nodeExtent:Xe,rfId:st,viewport:ut,onViewportChange:Xt,nodesDraggable:Un}){return Uf(e),Uf(t),jv(),Pv(n),$v(ut),(0,L.jsx)(iv,{onPaneClick:re,onPaneMouseEnter:fe,onPaneMouseMove:G,onPaneMouseLeave:B,onPaneContextMenu:le,onPaneScroll:Z,paneClickDistance:se,deleteKeyCode:M,selectionKeyCode:N,selectionOnDrag:v,selectionMode:x,onSelectionStart:f,onSelectionEnd:g,multiSelectionKeyCode:S,panActivationKeyCode:E,zoomActivationKeyCode:T,elementsSelectable:U,zoomOnScroll:R,zoomOnPinch:V,zoomOnDoubleClick:J,panOnScroll:z,panOnScrollSpeed:Y,panOnScrollMode:W,panOnDrag:ae,autoPanOnSelection:ee,defaultViewport:H,translateExtent:q,minZoom:j,maxZoom:_,onSelectionContextMenu:m,preventScrolling:A,noDragClassName:nt,noWheelClassName:Sn,noPanClassName:Fe,disableKeyboardA11y:yt,onViewportChange:Xt,isControlledViewport:!!ut,children:(0,L.jsxs)(Dv,{children:[(0,L.jsx)(Ov,{edgeTypes:t,onEdgeClick:r,onEdgeDoubleClick:s,onReconnect:wt,onReconnectStart:Ye,onReconnectEnd:We,onlyRenderVisibleElements:D,onEdgeContextMenu:ie,onEdgeMouseEnter:de,onEdgeMouseMove:pe,onEdgeMouseLeave:xe,reconnectRadius:Ve,defaultMarkerColor:O,noPanClassName:Fe,disableKeyboardA11y:yt,rfId:st}),(0,L.jsx)(zv,{style:h,type:y,component:w,containerStyle:b}),(0,L.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,L.jsx)(mv,{nodeTypes:e,onNodeClick:o,onNodeDoubleClick:i,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:u,onNodeContextMenu:p,nodeClickDistance:te,onlyRenderVisibleElements:D,noPanClassName:Fe,noDragClassName:nt,disableKeyboardA11y:yt,nodeExtent:Xe,rfId:st,nodesDraggable:Un}),(0,L.jsx)("div",{className:"react-flow__viewport-portal"})]})})}Cp.displayName="GraphView";var Fv=(0,$.memo)(Cp),Kv=Hl("React Flow","https://reactflow.dev/"),Yf=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l=.5,maxZoom:u=2,nodeOrigin:p,nodeExtent:m,zIndexMode:f="basic"}={})=>{let g=new Map,y=new Map,h=new Map,w=new Map,b=o??t??[],N=n??e??[],v=p??[0,0],x=m??Eo;Gl(h,w,b);let{nodesInitialized:S}=Cs(N,g,y,{nodeOrigin:v,nodeExtent:x,zIndexMode:f}),E=[0,0,1];if(s&&r&&i){let T=Co(g,{filter:H=>!!((H.width||H.initialWidth)&&(H.height||H.initialHeight))}),{x:M,y:D,zoom:U}=Pr(T,r,i,l,u,a?.padding??.1);E=[M,D,U]}return{rfId:"1",width:r??0,height:i??0,transform:E,nodes:N,nodesInitialized:S,nodeLookup:g,parentLookup:y,edges:b,edgeLookup:w,connectionLookup:h,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:n!==void 0,hasDefaultEdges:o!==void 0,panZoom:null,minZoom:l,maxZoom:u,translateExtent:Eo,nodeExtent:x,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:bn.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:v,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:s??!1,fitViewOptions:a,fitViewResolver:null,connection:{...Il},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:Kv,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:Al,zIndexMode:f,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},qv=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l,maxZoom:u,nodeOrigin:p,nodeExtent:m,zIndexMode:f})=>kf((g,y)=>{async function h(){let{nodeLookup:w,panZoom:b,fitViewOptions:N,fitViewResolver:v,width:x,height:S,minZoom:E,maxZoom:T}=y();b&&(await Dd({nodes:w,width:x,height:S,panZoom:b,minZoom:E,maxZoom:T},N),v?.resolve(!0),g({fitViewResolver:null}))}return{...Yf({nodes:e,edges:t,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l,maxZoom:u,nodeOrigin:p,nodeExtent:m,defaultNodes:n,defaultEdges:o,zIndexMode:f}),setNodes:w=>{let{nodeLookup:b,parentLookup:N,nodeOrigin:v,nodeExtent:x,elevateNodesOnSelect:S,fitViewQueued:E,zIndexMode:T,nodesSelectionActive:M}=y(),{nodesInitialized:D,hasSelectedNodes:U}=Cs(w,b,N,{nodeOrigin:v,nodeExtent:x,elevateNodesOnSelect:S,checkEquality:!0,zIndexMode:T}),H=M&&U;E&&D?(h(),g({nodes:w,nodesInitialized:D,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:H})):g({nodes:w,nodesInitialized:D,nodesSelectionActive:H})},setEdges:w=>{let{connectionLookup:b,edgeLookup:N}=y();Gl(b,N,w),g({edges:w})},setDefaultNodesAndEdges:(w,b)=>{if(w){let{setNodes:N}=y();N(w),g({hasDefaultNodes:!0})}if(b){let{setEdges:N}=y();N(b),g({hasDefaultEdges:!0})}},updateNodeInternals:w=>{let{triggerNodeChanges:b,nodeLookup:N,parentLookup:v,domNode:x,nodeOrigin:S,nodeExtent:E,debug:T,fitViewQueued:M,zIndexMode:D}=y(),{changes:U,updatedInternals:H}=Yd(w,N,v,x,S,E,D);H&&(qd(N,v,{nodeOrigin:S,nodeExtent:E,zIndexMode:D}),M?(h(),g({fitViewQueued:!1,fitViewOptions:void 0})):g({}),U?.length>0&&(T&&console.log("React Flow: trigger node changes",U),b?.(U)))},updateNodePositions:(w,b=!1)=>{let N=[],v=[],{nodeLookup:x,triggerNodeChanges:S,connection:E,updateConnection:T,onNodesChangeMiddlewareMap:M}=y();for(let[D,U]of w){let H=x.get(D),q=!!(H?.expandParent&&H?.parentId&&U?.position),j={id:D,type:"position",position:q?{x:Math.max(0,U.position.x),y:Math.max(0,U.position.y)}:U.position,dragging:b};if(H&&E.inProgress&&E.fromNode.id===H.id){let _=vn(H,E.fromHandle,oe.Left,!0);T({...E,from:_})}q&&H.parentId&&N.push({id:D,parentId:H.parentId,rect:{...U.internals.positionAbsolute,width:U.measured.width??0,height:U.measured.height??0}}),v.push(j)}if(N.length>0){let{parentLookup:D,nodeOrigin:U}=y(),H=Ms(N,x,D,U);v.push(...H)}for(let D of M.values())v=D(v);S(v)},triggerNodeChanges:w=>{let{onNodesChange:b,setNodes:N,nodes:v,hasDefaultNodes:x,debug:S}=y();if(w?.length){if(x){let E=ep(w,v);N(E)}S&&console.log("React Flow: trigger node changes",w),b?.(w)}},triggerEdgeChanges:w=>{let{onEdgesChange:b,setEdges:N,edges:v,hasDefaultEdges:x,debug:S}=y();if(w?.length){if(x){let E=tp(w,v);N(E)}S&&console.log("React Flow: trigger edge changes",w),b?.(w)}},addSelectedNodes:w=>{let{multiSelectionActive:b,edgeLookup:N,nodeLookup:v,triggerNodeChanges:x,triggerEdgeChanges:S}=y();if(b){let E=w.map(T=>qn(T,!0));x(E);return}x(Do(v,new Set([...w]))),S(Do(N))},addSelectedEdges:w=>{let{multiSelectionActive:b,edgeLookup:N,nodeLookup:v,triggerNodeChanges:x,triggerEdgeChanges:S}=y();if(b){let E=w.map(T=>qn(T,!0));S(E);return}S(Do(N,new Set([...w]))),x(Do(v,new Set))},unselectNodesAndEdges:({nodes:w,edges:b}={})=>{let{edges:N,nodes:v,nodeLookup:x,triggerNodeChanges:S,triggerEdgeChanges:E}=y(),T=w||v,M=b||N,D=[];for(let H of T)H.selected&&D.push(qn(H.id,!1));let U=[];for(let H of M)H.selected&&U.push(qn(H.id,!1));S(D),E(U)},setMinZoom:w=>{let{panZoom:b,maxZoom:N}=y();b?.setScaleExtent([w,N]),g({minZoom:w})},setMaxZoom:w=>{let{panZoom:b,minZoom:N}=y();b?.setScaleExtent([N,w]),g({maxZoom:w})},setTranslateExtent:w=>{y().panZoom?.setTranslateExtent(w),g({translateExtent:w})},resetSelectedElements:()=>{let{edges:w,nodes:b,triggerNodeChanges:N,triggerEdgeChanges:v,elementsSelectable:x}=y();if(!x)return;let S=b.reduce((T,M)=>M.selected?[...T,qn(M.id,!1)]:T,[]),E=w.reduce((T,M)=>M.selected?[...T,qn(M.id,!1)]:T,[]);N(S),v(E)},setNodeExtent:w=>{let{nodes:b,nodeLookup:N,parentLookup:v,nodeOrigin:x,elevateNodesOnSelect:S,nodeExtent:E,zIndexMode:T}=y();w[0][0]===E[0][0]&&w[0][1]===E[0][1]&&w[1][0]===E[1][0]&&w[1][1]===E[1][1]||(Cs(b,N,v,{nodeOrigin:x,nodeExtent:w,elevateNodesOnSelect:S,checkEquality:!1,zIndexMode:T}),g({nodeExtent:w}))},panBy:w=>{let{transform:b,width:N,height:v,panZoom:x,translateExtent:S}=y();return Wd({delta:w,panZoom:x,transform:b,translateExtent:S,width:N,height:v})},setCenter:async(w,b,N)=>{let{width:v,height:x,maxZoom:S,panZoom:E}=y();if(!E)return!1;let T=typeof N?.zoom<"u"?N.zoom:S;return await E.setViewport({x:v/2-w*T,y:x/2-b*T,zoom:T},{duration:N?.duration,ease:N?.ease,interpolate:N?.interpolate}),!0},cancelConnection:()=>{g({connection:{...Il}})},updateConnection:w=>{g({connection:w})},reset:()=>g({...Yf()})}},Object.is);function ic({initialNodes:e,initialEdges:t,defaultNodes:n,defaultEdges:o,initialWidth:r,initialHeight:i,initialMinZoom:s,initialMaxZoom:a,initialFitViewOptions:l,fitView:u,nodeOrigin:p,nodeExtent:m,zIndexMode:f,children:g}){let[y]=(0,$.useState)(()=>qv({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:u,minZoom:s,maxZoom:a,fitViewOptions:l,nodeOrigin:p,nodeExtent:m,zIndexMode:f}));return(0,L.jsx)(l0,{value:y,children:(0,L.jsx)(I0,{children:(0,L.jsx)(U0,{children:g})})})}function Uv({children:e,nodes:t,edges:n,defaultNodes:o,defaultEdges:r,width:i,height:s,fitView:a,fitViewOptions:l,minZoom:u,maxZoom:p,nodeOrigin:m,nodeExtent:f,zIndexMode:g}){return(0,$.useContext)(Rs)?(0,L.jsx)(L.Fragment,{children:e}):(0,L.jsx)(ic,{initialNodes:t,initialEdges:n,defaultNodes:o,defaultEdges:r,initialWidth:i,initialHeight:s,fitView:a,initialFitViewOptions:l,initialMinZoom:u,initialMaxZoom:p,nodeOrigin:m,nodeExtent:f,zIndexMode:g,children:e})}var Yv={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function Wv({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,className:r,nodeTypes:i,edgeTypes:s,onNodeClick:a,onEdgeClick:l,onInit:u,onMove:p,onMoveStart:m,onMoveEnd:f,onConnect:g,onConnectStart:y,onConnectEnd:h,onClickConnectStart:w,onClickConnectEnd:b,onNodeMouseEnter:N,onNodeMouseMove:v,onNodeMouseLeave:x,onNodeContextMenu:S,onNodeDoubleClick:E,onNodeDragStart:T,onNodeDrag:M,onNodeDragStop:D,onNodesDelete:U,onEdgesDelete:H,onDelete:q,onSelectionChange:j,onSelectionDragStart:_,onSelectionDrag:A,onSelectionDragStop:O,onSelectionContextMenu:R,onSelectionStart:V,onSelectionEnd:z,onBeforeDelete:Y,connectionMode:W,connectionLineType:J=Yt.Bezier,connectionLineStyle:ae,connectionLineComponent:ee,connectionLineContainerStyle:re,deleteKeyCode:fe="Backspace",selectionKeyCode:G="Shift",selectionOnDrag:B=!1,selectionMode:Z=Bn.Full,panActivationKeyCode:le="Space",multiSelectionKeyCode:se=Io()?"Meta":"Control",zoomActivationKeyCode:te=Io()?"Meta":"Control",snapToGrid:ie,snapGrid:de,onlyRenderVisibleElements:pe=!1,selectNodesOnDrag:xe,nodesDraggable:Ve,autoPanOnNodeFocus:wt,nodesConnectable:Ye,nodesFocusable:We,nodeOrigin:nt=Zf,edgesFocusable:Sn,edgesReconnectable:Fe,elementsSelectable:yt=!0,defaultViewport:Xe=x0,minZoom:st=.5,maxZoom:ut=2,translateExtent:Xt=Eo,preventScrolling:Un=!0,nodeExtent:Nn,defaultMarkerColor:_n="#b1b1b7",zoomOnScroll:Ro=!0,zoomOnPinch:$o=!0,panOnScroll:De=!1,panOnScrollSpeed:Ys=.5,panOnScrollMode:zr=sn.Free,zoomOnDoubleClick:Br=!0,panOnDrag:jr=!0,onPaneClick:Fr,onPaneMouseEnter:Lo,onPaneMouseMove:Ho,onPaneMouseLeave:Yn,onPaneScroll:Ws,onPaneContextMenu:Kr,paneClickDistance:qr=1,nodeClickDistance:Ce=0,children:Wn,onReconnect:Ur,onReconnectStart:Yr,onReconnectEnd:Xs,onEdgeContextMenu:Vo,onEdgeDoubleClick:ze,onEdgeMouseEnter:dt,onEdgeMouseMove:Wr,onEdgeMouseLeave:Te,reconnectRadius:zo=10,onNodesChange:Xr,onEdgesChange:Bo,noDragClassName:Jr="nodrag",noWheelClassName:jo="nowheel",noPanClassName:Xn="nopan",fitView:Jn,fitViewOptions:Gn,connectOnClick:Fo,attributionPosition:Js,proOptions:Ko,defaultEdgeOptions:Gs,elevateNodesOnSelect:Rt=!0,elevateEdgesOnSelect:En=!1,disableKeyboardA11y:qo=!1,autoPanOnConnect:Gr,autoPanOnNodeDrag:Zr,autoPanOnSelection:Qr=!0,autoPanSpeed:Uo,connectionRadius:Ae,isValidConnection:ei,onError:Zn,style:ti,id:an,nodeDragThreshold:$t,connectionDragThreshold:et,viewport:Cn,onViewportChange:Je,width:Se,height:Zs,colorMode:Qs="light",debug:ea,onScroll:Mn,ariaLabelConfig:ta,zIndexMode:Yo="basic",...na},Ue){let F=an||"1",bt=_0(Qs),oa=(0,$.useCallback)(Qn=>{Qn.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),Mn?.(Qn)},[Mn]);return(0,L.jsx)("div",{"data-testid":"rf__wrapper",...na,onScroll:oa,style:{...ti,...Yv},ref:Ue,className:Re(["react-flow",r,bt]),id:an,role:"application",children:(0,L.jsxs)(Uv,{nodes:e,edges:t,width:Se,height:Zs,fitView:Jn,fitViewOptions:Gn,minZoom:st,maxZoom:ut,nodeOrigin:nt,nodeExtent:Nn,zIndexMode:Yo,children:[(0,L.jsx)(N0,{nodes:e,edges:t,defaultNodes:n,defaultEdges:o,onConnect:g,onConnectStart:y,onConnectEnd:h,onClickConnectStart:w,onClickConnectEnd:b,nodesDraggable:Ve,autoPanOnNodeFocus:wt,nodesConnectable:Ye,nodesFocusable:We,edgesFocusable:Sn,edgesReconnectable:Fe,elementsSelectable:yt,elevateNodesOnSelect:Rt,elevateEdgesOnSelect:En,minZoom:st,maxZoom:ut,nodeExtent:Nn,onNodesChange:Xr,onEdgesChange:Bo,snapToGrid:ie,snapGrid:de,connectionMode:W,translateExtent:Xt,connectOnClick:Fo,defaultEdgeOptions:Gs,fitView:Jn,fitViewOptions:Gn,onNodesDelete:U,onEdgesDelete:H,onDelete:q,onNodeDragStart:T,onNodeDrag:M,onNodeDragStop:D,onSelectionDrag:A,onSelectionDragStart:_,onSelectionDragStop:O,onMove:p,onMoveStart:m,onMoveEnd:f,noPanClassName:Xn,nodeOrigin:nt,rfId:F,autoPanOnConnect:Gr,autoPanOnNodeDrag:Zr,autoPanSpeed:Uo,onError:Zn,connectionRadius:Ae,isValidConnection:ei,selectNodesOnDrag:xe,nodeDragThreshold:$t,connectionDragThreshold:et,onBeforeDelete:Y,debug:ea,ariaLabelConfig:ta,zIndexMode:Yo}),(0,L.jsx)(Fv,{onInit:u,onNodeClick:a,onEdgeClick:l,onNodeMouseEnter:N,onNodeMouseMove:v,onNodeMouseLeave:x,onNodeContextMenu:S,onNodeDoubleClick:E,nodeTypes:i,edgeTypes:s,connectionLineType:J,connectionLineStyle:ae,connectionLineComponent:ee,connectionLineContainerStyle:re,selectionKeyCode:G,selectionOnDrag:B,selectionMode:Z,deleteKeyCode:fe,multiSelectionKeyCode:se,panActivationKeyCode:le,zoomActivationKeyCode:te,onlyRenderVisibleElements:pe,defaultViewport:Xe,translateExtent:Xt,minZoom:st,maxZoom:ut,preventScrolling:Un,zoomOnScroll:Ro,zoomOnPinch:$o,zoomOnDoubleClick:Br,panOnScroll:De,panOnScrollSpeed:Ys,panOnScrollMode:zr,panOnDrag:jr,autoPanOnSelection:Qr,onPaneClick:Fr,onPaneMouseEnter:Lo,onPaneMouseMove:Ho,onPaneMouseLeave:Yn,onPaneScroll:Ws,onPaneContextMenu:Kr,paneClickDistance:qr,nodeClickDistance:Ce,onSelectionContextMenu:R,onSelectionStart:V,onSelectionEnd:z,onReconnect:Ur,onReconnectStart:Yr,onReconnectEnd:Xs,onEdgeContextMenu:Vo,onEdgeDoubleClick:ze,onEdgeMouseEnter:dt,onEdgeMouseMove:Wr,onEdgeMouseLeave:Te,reconnectRadius:zo,defaultMarkerColor:_n,noDragClassName:Jr,noWheelClassName:jo,noPanClassName:Xn,rfId:F,disableKeyboardA11y:qo,nodeExtent:Nn,viewport:Cn,onViewportChange:Je,nodesDraggable:Ve}),(0,L.jsx)(v0,{onSelectionChange:j}),Wn,(0,L.jsx)(h0,{proOptions:Ko,position:Js}),(0,L.jsx)(m0,{rfId:F,disableKeyboardA11y:qo})]})})}var Mp=np(Wv);function Tp(e){let[t,n]=(0,$.useState)(e),o=(0,$.useCallback)(r=>n(i=>ep(r,i)),[]);return[t,n,o]}function Ap(e){let[t,n]=(0,$.useState)(e),o=(0,$.useCallback)(r=>n(i=>tp(r,i)),[]);return[t,n,o]}var QC=ct.error014();function Xv({dimensions:e,lineWidth:t,variant:n,className:o}){return(0,L.jsx)("path",{strokeWidth:t,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:Re(["react-flow__background-pattern",n,o])})}function Jv({radius:e,className:t}){return(0,L.jsx)("circle",{cx:e,cy:e,r:e,className:Re(["react-flow__background-pattern","dots",t])})}var kn;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(kn||(kn={}));var Gv={[kn.Dots]:1,[kn.Lines]:1,[kn.Cross]:6},Zv=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function Ip({id:e,variant:t=kn.Dots,gap:n=20,size:o,lineWidth:r=1,offset:i=0,color:s,bgColor:a,style:l,className:u,patternClassName:p}){let m=(0,$.useRef)(null),{transform:f,patternId:g}=ke(Zv,Oe),y=o||Gv[t],h=t===kn.Dots,w=t===kn.Cross,b=Array.isArray(n)?n:[n,n],N=[b[0]*f[2]||1,b[1]*f[2]||1],v=y*f[2],x=Array.isArray(i)?i:[i,i],S=w?[v,v]:N,E=[x[0]*f[2]+S[0]/2,x[1]*f[2]+S[1]/2],T=`${g}${e||""}`;return(0,L.jsxs)("svg",{className:Re(["react-flow__background",u]),style:{...l,...Ls,"--xy-background-color-props":a,"--xy-background-pattern-color-props":s},ref:m,"data-testid":"rf__background",children:[(0,L.jsx)("pattern",{id:T,x:f[0]%N[0],y:f[1]%N[1],width:N[0],height:N[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${E[0]},-${E[1]})`,children:h?(0,L.jsx)(Jv,{radius:v/2,className:p}):(0,L.jsx)(Xv,{dimensions:S,lineWidth:r,variant:t,className:p})}),(0,L.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${T})`})]})}Ip.displayName="Background";var Op=(0,$.memo)(Ip);function Qv(){return(0,L.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,L.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function ex(){return(0,L.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,L.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function tx(){return(0,L.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,L.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function nx(){return(0,L.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,L.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function ox(){return(0,L.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,L.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function Ds({children:e,className:t,...n}){return(0,L.jsx)("button",{type:"button",className:Re(["react-flow__controls-button",t]),...n,children:e})}var rx=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function Dp({style:e,showZoom:t=!0,showFitView:n=!0,showInteractive:o=!0,fitViewOptions:r,onZoomIn:i,onZoomOut:s,onFitView:a,onInteractiveChange:l,className:u,children:p,position:m="bottom-left",orientation:f="vertical","aria-label":g}){let y=Ie(),{isInteractive:h,minZoomReached:w,maxZoomReached:b,ariaLabelConfig:N}=ke(rx,Oe),{zoomIn:v,zoomOut:x,fitView:S}=Lr(),E=()=>{v(),i?.()},T=()=>{x(),s?.()},M=()=>{S(r),a?.()},D=()=>{y.setState({nodesDraggable:!h,nodesConnectable:!h,elementsSelectable:!h}),l?.(!h)};return(0,L.jsxs)($s,{className:Re(["react-flow__controls",f==="horizontal"?"horizontal":"vertical",u]),position:m,style:e,"data-testid":"rf__controls","aria-label":g??N["controls.ariaLabel"],children:[t&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(Ds,{onClick:E,className:"react-flow__controls-zoomin",title:N["controls.zoomIn.ariaLabel"],"aria-label":N["controls.zoomIn.ariaLabel"],disabled:b,children:(0,L.jsx)(Qv,{})}),(0,L.jsx)(Ds,{onClick:T,className:"react-flow__controls-zoomout",title:N["controls.zoomOut.ariaLabel"],"aria-label":N["controls.zoomOut.ariaLabel"],disabled:w,children:(0,L.jsx)(ex,{})})]}),n&&(0,L.jsx)(Ds,{className:"react-flow__controls-fitview",onClick:M,title:N["controls.fitView.ariaLabel"],"aria-label":N["controls.fitView.ariaLabel"],children:(0,L.jsx)(tx,{})}),o&&(0,L.jsx)(Ds,{className:"react-flow__controls-interactive",onClick:D,title:N["controls.interactive.ariaLabel"],"aria-label":N["controls.interactive.ariaLabel"],children:h?(0,L.jsx)(ox,{}):(0,L.jsx)(nx,{})}),p]})}Dp.displayName="Controls";var Pp=(0,$.memo)(Dp);function ix({id:e,x:t,y:n,width:o,height:r,style:i,color:s,strokeColor:a,strokeWidth:l,className:u,borderRadius:p,shapeRendering:m,selected:f,onClick:g}){let{background:y,backgroundColor:h}=i||{},w=s||y||h;return(0,L.jsx)("rect",{className:Re(["react-flow__minimap-node",{selected:f},u]),x:t,y:n,rx:p,ry:p,width:o,height:r,style:{fill:w,stroke:a,strokeWidth:l},shapeRendering:m,onClick:g?b=>g(b,e):void 0})}var sx=(0,$.memo)(ix),ax=e=>e.nodes.map(t=>t.id),tc=e=>e instanceof Function?e:()=>e;function lx({nodeStrokeColor:e,nodeColor:t,nodeClassName:n="",nodeBorderRadius:o=5,nodeStrokeWidth:r,nodeComponent:i=sx,onClick:s}){let a=ke(ax,Oe),l=tc(t),u=tc(e),p=tc(n),m=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,L.jsx)(L.Fragment,{children:a.map(f=>(0,L.jsx)(ux,{id:f,nodeColorFunc:l,nodeStrokeColorFunc:u,nodeClassNameFunc:p,nodeBorderRadius:o,nodeStrokeWidth:r,NodeComponent:i,onClick:s,shapeRendering:m},f))})}function cx({id:e,nodeColorFunc:t,nodeStrokeColorFunc:n,nodeClassNameFunc:o,nodeBorderRadius:r,nodeStrokeWidth:i,shapeRendering:s,NodeComponent:a,onClick:l}){let{node:u,x:p,y:m,width:f,height:g}=ke(y=>{let h=y.nodeLookup.get(e);if(!h)return{node:void 0,x:0,y:0,width:0,height:0};let w=h.internals.userNode,{x:b,y:N}=h.internals.positionAbsolute,{width:v,height:x}=ht(w);return{node:w,x:b,y:N,width:v,height:x}},Oe);return!u||u.hidden||!Vl(u)?null:(0,L.jsx)(a,{x:p,y:m,width:f,height:g,style:u.style,selected:!!u.selected,className:o(u),color:t(u),borderRadius:r,strokeColor:n(u),strokeWidth:i,shapeRendering:s,onClick:l,id:u.id})}var ux=(0,$.memo)(cx),dx=(0,$.memo)(lx),fx=200,px=150,mx=e=>!e.hidden,hx=e=>{let t={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},n=!1;for(let o of e.nodeLookup.values())if(!o.hidden){n=!0;break}return{viewBB:t,boundingRect:n?$l(Co(e.nodeLookup,{filter:mx}),t):t,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},Wf=(e,t)=>e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height,gx=(e,t)=>Wf(e.viewBB,t.viewBB)&&Wf(e.boundingRect,t.boundingRect)&&e.rfId===t.rfId&&e.panZoom===t.panZoom&&e.translateExtent===t.translateExtent&&e.flowWidth===t.flowWidth&&e.flowHeight===t.flowHeight&&e.ariaLabelConfig===t.ariaLabelConfig,wx="react-flow__minimap-desc";function Rp({style:e,className:t,nodeStrokeColor:n,nodeColor:o,nodeClassName:r="",nodeBorderRadius:i=5,nodeStrokeWidth:s,nodeComponent:a,bgColor:l,maskColor:u,maskStrokeColor:p,maskStrokeWidth:m,position:f="bottom-right",onClick:g,onNodeClick:y,pannable:h=!1,zoomable:w=!1,ariaLabel:b,inversePan:N,zoomStep:v=1,offsetScale:x=5}){let S=Ie(),E=(0,$.useRef)(null),{boundingRect:T,panZoom:M,viewBB:D,rfId:U,translateExtent:H,flowWidth:q,flowHeight:j,ariaLabelConfig:_}=ke(hx,gx),A=e?.width??fx,O=e?.height??px,R=T.width/A,V=T.height/O,z=Math.max(R,V),Y=z*A,W=z*O,J=x*z,ae=T.x-(Y-T.width)/2-J,ee=T.y-(W-T.height)/2-J,re=Y+J*2,fe=W+J*2,G=`${wx}-${U}`,B=(0,$.useRef)(0),Z=(0,$.useRef)();B.current=z,(0,$.useEffect)(()=>{let de=S.getState().panZoom;if(E.current&&de)return Z.current=tf({domNode:E.current,panZoom:de,getTransform:()=>S.getState().transform,getViewScale:()=>B.current}),()=>{Z.current?.destroy()}},[M]),(0,$.useEffect)(()=>{Z.current?.update({translateExtent:H,width:q,height:j,inversePan:N,pannable:h,zoomStep:v,zoomable:w})},[h,w,N,v,H,q,j]);let le=g?de=>{let[pe,xe]=Z.current?.pointer(de)||[0,0];g(de,{x:pe,y:xe})}:void 0,se=(0,$.useCallback)((de,pe)=>{let xe=S.getState().nodeLookup.get(pe).internals.userNode;y?.(de,xe)},[y]),te=y?se:void 0,ie=b??_["minimap.ariaLabel"];return(0,L.jsx)($s,{position:f,style:{...e,"--xy-minimap-background-color-props":typeof l=="string"?l:void 0,"--xy-minimap-mask-background-color-props":typeof u=="string"?u:void 0,"--xy-minimap-mask-stroke-color-props":typeof p=="string"?p:void 0,"--xy-minimap-mask-stroke-width-props":typeof m=="number"?m*z:void 0,"--xy-minimap-node-background-color-props":typeof o=="string"?o:void 0,"--xy-minimap-node-stroke-color-props":typeof n=="string"?n:void 0,"--xy-minimap-node-stroke-width-props":typeof s=="number"?s:void 0},className:Re(["react-flow__minimap",t]),"data-testid":"rf__minimap",children:(0,L.jsxs)("svg",{width:A,height:O,viewBox:`${ae} ${ee} ${re} ${fe}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":G,ref:E,onClick:le,children:[ie&&(0,L.jsx)("title",{id:G,children:ie}),(0,L.jsx)(dx,{onClick:te,nodeColor:o,nodeStrokeColor:n,nodeBorderRadius:i,nodeClassName:r,nodeStrokeWidth:s,nodeComponent:a}),(0,L.jsx)("path",{className:"react-flow__minimap-mask",d:`M${ae-J},${ee-J}h${re+J*2}v${fe+J*2}h${-re-J*2}z
        M${D.x},${D.y}h${D.width}v${D.height}h${-D.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}Rp.displayName="MiniMap";var e2=(0,$.memo)(Rp),yx=e=>t=>e?`${Math.max(1/t.transform[2],1)}`:void 0,bx={[xn.Line]:"right",[xn.Handle]:"bottom-right"};function vx({nodeId:e,position:t,variant:n=xn.Handle,className:o,style:r=void 0,children:i,color:s,minWidth:a=10,minHeight:l=10,maxWidth:u=Number.MAX_VALUE,maxHeight:p=Number.MAX_VALUE,keepAspectRatio:m=!1,resizeDirection:f,autoScale:g=!0,shouldResize:y,onResizeStart:h,onResize:w,onResizeEnd:b}){let N=ap(),v=typeof e=="string"?e:N,x=Ie(),S=(0,$.useRef)(null),E=n===xn.Handle,T=ke((0,$.useCallback)(yx(E&&g),[E,g]),Oe),M=(0,$.useRef)(null),D=t??bx[n];(0,$.useEffect)(()=>{if(!(!S.current||!v))return M.current||(M.current=af({domNode:S.current,nodeId:v,getStoreItems:()=>{let{nodeLookup:H,transform:q,snapGrid:j,snapToGrid:_,nodeOrigin:A,domNode:O}=x.getState();return{nodeLookup:H,transform:q,snapGrid:j,snapToGrid:_,nodeOrigin:A,paneDomNode:O}},onChange:(H,q)=>{let{triggerNodeChanges:j,nodeLookup:_,parentLookup:A,nodeOrigin:O}=x.getState(),R=[],V={x:H.x,y:H.y},z=_.get(v);if(z&&z.expandParent&&z.parentId){let Y=z.origin??O,W=H.width??z.measured.width??0,J=H.height??z.measured.height??0,ae={id:z.id,parentId:z.parentId,rect:{width:W,height:J,...zl({x:H.x??z.position.x,y:H.y??z.position.y},{width:W,height:J},z.parentId,_,Y)}},ee=Ms([ae],_,A,O);R.push(...ee),V.x=H.x?Math.max(Y[0]*W,H.x):void 0,V.y=H.y?Math.max(Y[1]*J,H.y):void 0}if(V.x!==void 0&&V.y!==void 0){let Y={id:v,type:"position",position:{...V}};R.push(Y)}if(H.width!==void 0&&H.height!==void 0){let W={id:v,type:"dimensions",resizing:!0,setAttributes:f?f==="horizontal"?"width":"height":!0,dimensions:{width:H.width,height:H.height}};R.push(W)}for(let Y of q){let W={...Y,type:"position"};R.push(W)}j(R)},onEnd:({width:H,height:q})=>{let j={id:v,type:"dimensions",resizing:!1,dimensions:{width:H,height:q}};x.getState().triggerNodeChanges([j])}})),M.current.update({controlPosition:D,boundaries:{minWidth:a,minHeight:l,maxWidth:u,maxHeight:p},keepAspectRatio:m,resizeDirection:f,onResizeStart:h,onResize:w,onResizeEnd:b,shouldResize:y}),()=>{M.current?.destroy()}},[D,a,l,u,p,m,h,w,b,y]);let U=D.split("-");return(0,L.jsx)("div",{className:Re(["react-flow__resize-control","nodrag",...U,n,o]),ref:S,style:{...r,scale:T,...s&&{[E?"backgroundColor":"borderColor"]:s}},children:i})}var t2=(0,$.memo)(vx);var $p=`/* this gets exported as style.css and can be used for the default theming */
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
`;var Lp=`/* DSH Workflow Canvas \u2014 client styles. Colors come from DSH theme tokens (--dsw-alias-*). */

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
`;var Hp=["start","end","answer","llm","template-transform","if-else","variable-assigner","code","http","agent","knowledge-retrieval"],Vp=["equals","notEquals","contains","notContains","startsWith","endsWith","isEmpty","isNotEmpty","gt","lt","gte","lte"],zp=["system","user","assistant"],Bp=["llm","http","code","agent"],jp=["string","number","boolean","object","array[string]","array[number]","array[boolean]","array[object]","array[file]"],Pt={maxRetries:3,retryIntervalMs:1e3,backoffMultiplier:2,backoffMaxIntervalMs:1e4},Fp=["GET","POST","PUT","PATCH","DELETE","HEAD"],Sx="0.2.0";function sc(e){if(Array.isArray(e.promptMessages)&&e.promptMessages.length>0)return e.promptMessages.map(o=>({role:o.role,text:o.text,...o.editionType?{editionType:o.editionType}:{},...o.jinja2Text!==void 0?{jinja2Text:o.jinja2Text}:{}}));let t=[];typeof e.systemPrompt=="string"&&e.systemPrompt.trim()!==""&&t.push({role:"system",text:e.systemPrompt});let n=typeof e.prompt=="string"&&e.prompt.trim()!==""?e.prompt:"{{input}}";return t.push({role:"user",text:n}),t}function Kp(e){if(typeof e!="string"||e.trim()==="")return[];try{let t=JSON.parse(e);if(t===null||typeof t!="object"||Array.isArray(t))return[];let n=t.properties;return n===null||typeof n!="object"||Array.isArray(n)?[]:Object.keys(n).slice(0,50)}catch{return[]}}function qp(){return{version:Sx,kind:"app",app:{mode:"workflow",name:"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:[{id:"start_1",type:"start",position:{x:70,y:190},data:{kind:"start",title:"\u5F00\u59CB",input:"\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E Dify \u4E0E DSH \u7684\u5173\u7CFB\u3002"}},{id:"llm_1",type:"llm",position:{x:390,y:170},data:{kind:"llm",title:"LLM",systemPrompt:"\u4F60\u662F\u4E00\u540D\u4E25\u8C28\u3001\u7B80\u6D01\u7684\u6280\u672F\u52A9\u624B\u3002",prompt:"\u8BF7\u56DE\u7B54\uFF1A{{input}}"}},{id:"end_1",type:"end",position:{x:720,y:190},data:{kind:"end",title:"\u7ED3\u675F"}}],edges:[{id:"edge-start-llm",source:"start_1",target:"llm_1",sourceHandle:"out",targetHandle:"in"},{id:"edge-llm-end",source:"llm_1",target:"end_1",sourceHandle:"out",targetHandle:"in"}]}}}}function ac(e){return e==="llm"||e==="agent"?[{key:"text",type:"string",value:""}]:e==="http"?[{key:"text",type:"string",value:""},{key:"status",type:"number",value:"0"},{key:"headers",type:"object",value:"{}"}]:[]}var c=require("react/jsx-runtime"),Hr="workflowCanvas",lc="workflow-canvas",Up="application/workflow-canvas-node",Yp=JSON.stringify({type:"object",properties:{result:{type:"string",description:"Model result"}},required:["result"],additionalProperties:!1},null,2),Wp=Bp,Nx=jp.filter(e=>e!=="array[file]");function Vs(e,t,n,o){let r=Number(e);return e.trim()===""||!Number.isFinite(r)?o:Math.min(n,Math.max(t,Math.round(r)))}function Xp(e,t,n,o){let r=Number(e);return e.trim()===""||!Number.isFinite(r)?o:Math.min(n,Math.max(t,r))}var _x=/^[A-Za-z_][A-Za-z0-9_]*$/;function zs(e,t,n="MODEL_VAR"){let o=e.replace(/[^A-Za-z0-9_]/g,"_").trim().slice(0,80);o===""&&(o=n),/^[0-9]/.test(o)&&(o=`_${o}`.slice(0,80)),(o===""||!_x.test(o))&&(o=n);let r=o,i=2;for(;t.has(r);)r=`${o}_${i}`,i+=1;return r}function Ex(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Cx(e,t,n){let o=/(\{\{[\s\S]*?\}\}|\{%[\s\S]*?%\}|\{#[\s\S]*?#\})/g,r=new RegExp(`\\b${Ex(t)}\\b`,"g");return e.replace(o,i=>i.replace(r,n))}var Zp=(0,P.createContext)({}),cc={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"\u4FDD\u5B58","toolbar.run":"\u8FD0\u884C","toolbar.stop":"\u505C\u6B62","toolbar.monitor":"\u76D1\u63A7","toolbar.knowledge":"\u77E5\u8BC6\u5E93","toolbar.modelVars":"\u6A21\u578B\u53D8\u91CF","toolbar.modelVarsTitle":"\u5DE5\u4F5C\u6D41\u73AF\u5883\u53D8\u91CF\uFF08LLM \u7C7B\u578B\uFF09","toolbar.reload":"\u91CD\u65B0\u52A0\u8F7D","toolbar.untitled":"\u65B0\u5DE5\u4F5C\u6D41","toolbar.dirty":"\u672A\u4FDD\u5B58","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.default":"\u9ED8\u8BA4\u6A21\u677F","toolbar.apps":"\u5DE5\u4F5C\u6D41","toolbar.new":"\u65B0\u5EFA","toolbar.duplicate":"\u590D\u5236","toolbar.duplicateConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u5C06\u590D\u5236\u5DF2\u4FDD\u5B58\u7248\u672C\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F","toolbar.delete":"\u5220\u9664","toolbar.undo":"\u64A4\u9500","toolbar.redo":"\u91CD\u505A","toolbar.deleteConfirm":"\u786E\u5B9A\u5220\u9664\u5F53\u524D\u5DE5\u4F5C\u6D41\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","toolbar.switchConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u5207\u6362\u5DE5\u4F5C\u6D41\uFF1F","toolbar.import":"\u5BFC\u5165 DSL","toolbar.export":"\u5BFC\u51FA DSL","toolbar.importConfirm":"\u5BFC\u5165 Dify DSL \u4F1A\u66FF\u6362\u5F53\u524D\u753B\u5E03\u5185\u5BB9\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5C06\u4E22\u5931\u3002","toolbar.imported":"\u5DF2\u5BFC\u5165 Dify DSL\uFF08\u5C1A\u672A\u4FDD\u5B58\uFF09","toolbar.exported":"\u5DF2\u5BFC\u51FA Dify DSL","toolbar.loading":"\u52A0\u8F7D\u4E2D\u2026","palette.title":"\u8282\u70B9","palette.start":"\u5F00\u59CB","palette.llm":"LLM","palette.agent":"Agent","palette.end":"\u7ED3\u675F","palette.answer":"\u56DE\u7B54","palette.startDesc":"\u5DE5\u4F5C\u6D41\u5165\u53E3\u4E0E\u7528\u6237\u8F93\u5165","palette.llmDesc":"\u8C03\u7528 DSH \u6A21\u578B","palette.endDesc":"\u8F93\u51FA\u6700\u7EC8\u7ED3\u679C","palette.answerDesc":"\u7EC8\u7AEF\u8F93\u51FA\u56DE\u7B54\u6587\u672C\uFF08Chatflow \u98CE\u683C\uFF09","palette.hint":"\u70B9\u51FB\u6216\u62D6\u62FD\u8282\u70B9\u5230\u753B\u5E03\uFF0C\u62D6\u62FD\u5706\u70B9\u8FDE\u7EBF\u3002\u9009\u4E2D\u8282\u70B9\u540E\u5728\u53F3\u4FA7\u7F16\u8F91\u3002","palette.clickHint":"\u70B9\u51FB\u6DFB\u52A0\u6216\u62D6\u62FD\u5230\u753B\u5E03","inspector.title":"\u8282\u70B9\u5C5E\u6027","inspector.empty":"\u9009\u62E9\u753B\u5E03\u4E0A\u7684\u8282\u70B9\u4EE5\u7F16\u8F91\u5C5E\u6027\u3002\u4E5F\u53EF\u4EE5\u7528 Backspace / Delete \u5220\u9664\u9009\u4E2D\u7684\u8282\u70B9\u6216\u8FDE\u7EBF\u3002","inspector.titleField":"\u8282\u70B9\u540D\u79F0","inspector.input":"\u7528\u6237\u8F93\u5165","inspector.systemPrompt":"System Prompt\uFF08\u53EF\u9009\uFF09","inspector.prompt":"Prompt \u6A21\u677F","inspector.promptHint":"\u4F7F\u7528 {{input}} \u5F15\u7528\u4E0A\u6E38\u8F93\u51FA\u7684\u6587\u672C\u3002","inspector.promptMessages":"\u63D0\u793A\u6D88\u606F","inspector.promptMessagesHint":"\u6BCF\u6761\u6D88\u606F\u90FD\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u7CFB\u7EDF\u6D88\u606F\u901A\u5E38\u653E\u5728\u6700\u524D\u9762\u3002","inspector.jinja2":"Jinja2","inspector.jinja2ToggleTitle":"\u5207\u6362\u6B64\u6D88\u606F\u7684\u6A21\u677F\u6A21\u5F0F\uFF08\u666E\u901A\u6587\u672C / Jinja2\uFF09","inspector.jinja2ModeHint":"Jinja2 \u6A21\u677F\uFF08Nunjucks \u65B9\u8A00\uFF09\u4F7F\u7528\u6620\u5C04\u7684\u8F93\u5165\u53D8\u91CF\uFF1B\u5F00\u542F\u540E\u672C\u6D88\u606F\u6539\u7528 Jinja2 \u6E32\u67D3\u3002","inspector.jinja2Placeholder":"\u4F8B\u5982\uFF1A{% for item in items %}{{ loop.index }}. {{ item }}{% endfor %}","inspector.jinja2Vars":"Jinja2 \u8F93\u5165\u53D8\u91CF","inspector.jinja2VarsHint":"\u628A\u5DE5\u4F5C\u6D41\u4E2D\u7684\u503C\u6620\u5C04\u4E3A Jinja2 \u53D8\u91CF\uFF0C\u6A21\u677F\u7528 {{ name }} \u5F15\u7528\u3002\u503C\u9700\u662F\u5355\u4E2A\u5F15\u7528\uFF08\u5982 {{input}} \u6216 {{#nodes.<id>.<field>#}}\uFF09\uFF1BJSON \u6570\u7EC4/\u5BF9\u8C61\u4F1A\u81EA\u52A8\u89E3\u6790\u3002\u6A21\u677F\u53EA\u80FD\u770B\u5230\u8FD9\u4E9B\u6620\u5C04\u53D8\u91CF\uFF08\u4E0D\u76F4\u63A5\u63D0\u4F9B input/nodes/vars\uFF09\uFF1B\u91CD\u547D\u540D\u53D8\u91CF\u4F1A\u540C\u6B65\u66FF\u6362\u6A21\u677F\u4E2D\u7684\u53D8\u91CF\u540D\u3002","inspector.jinja2VarName":"\u53D8\u91CF\u540D","inspector.jinja2VarValue":"\u5F15\u7528","inspector.jinja2VarNamePlaceholder":"\u4F8B\u5982 items","inspector.jinja2VarValuePlaceholder":"\u4F8B\u5982 {{input}}","inspector.jinja2AddVar":"+ \u6DFB\u52A0\u8F93\u5165\u53D8\u91CF","inspector.jinja2RemoveVar":"\u5220\u9664","inspector.jinja2NoVars":"\u5C1A\u672A\u6620\u5C04\u8F93\u5165\u53D8\u91CF\uFF1B\u6A21\u677F\u53EA\u80FD\u4F7F\u7528\u5E38\u91CF\u3002","inspector.messageRole":"\u6D88\u606F\u89D2\u8272","inspector.roleSystem":"\u7CFB\u7EDF","inspector.roleUser":"\u7528\u6237","inspector.roleAssistant":"\u52A9\u624B","inspector.addMessage":"+ \u6DFB\u52A0\u6D88\u606F","inspector.addSystem":"+ \u7CFB\u7EDF","inspector.addUser":"+ \u7528\u6237","inspector.addAssistant":"+ \u52A9\u624B","inspector.moveMessageUp":"\u4E0A\u79FB","inspector.moveMessageDown":"\u4E0B\u79FB","inspector.removeMessage":"\u5220\u9664","inspector.model":"\u6A21\u578B","inspector.modelDefault":"DSH \u9ED8\u8BA4\u6A21\u578B","inspector.modelNone":"\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u6A21\u578B","inspector.endHint":"\u300C\u7ED3\u675F\u300D\u8282\u70B9\u4F1A\u628A\u4E0A\u6E38\u8F93\u51FA\u4F5C\u4E3A\u6700\u7EC8\u7ED3\u679C\u3002","inspector.answer":"\u56DE\u7B54\u5185\u5BB9","inspector.answerHint":"\u652F\u6301\u53D8\u91CF\uFF08\u5982 {{input}}\u3001{{#nodes.<id>.text#}}\uFF09\uFF1B\u300C\u56DE\u7B54\u300D\u662F\u7EC8\u7AEF\u8282\u70B9\uFF0C\u6CA1\u6709\u51FA\u7EBF\uFF1B\u53EF\u540C\u65F6\u5B58\u5728\u591A\u4E2A\u56DE\u7B54\u5206\u652F\u3002","inspector.delete":"\u5220\u9664\u8282\u70B9","inspector.runTo":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","inspector.runToHint":"\u4ECE\u300C\u5F00\u59CB\u300D\u6CBF\u5F53\u524D\u6709\u6548\u8DEF\u5F84\u6267\u884C\u5230\u672C\u8282\u70B9\uFF1B\u4E0D\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E5F\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","inspector.runSingle":"\u4EC5\u8FD0\u884C\u8282\u70B9","inspector.runSingleHint":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF0C\u4E0D\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF1B\u624B\u52A8\u63D0\u4F9B\u8F93\u5165\uFF0C\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","run.title":"\u8FD0\u884C\u7ED3\u679C","run.hint":"\u70B9\u51FB\u300C\u8FD0\u884C\u300D\u6267\u884C\u5DE5\u4F5C\u6D41\u3002","run.empty":"\uFF08\u6A21\u578B\u8FD4\u56DE\u4E3A\u7A7A\uFF09","run.clear":"\u6E05\u7A7A","run.history":"\u5386\u53F2","run.historyTitle":"\u8FD0\u884C\u5386\u53F2","run.historyView":"\u5386\u53F2\u8BB0\u5F55","run.historySuccess":"\u6210\u529F","run.historyFailed":"\u5931\u8D25","run.historyEmpty":"\u6682\u65E0\u8FD0\u884C\u5386\u53F2","run.historyStream":"\u6D41\u5F0F","run.clearHistory":"\u6E05\u7A7A\u5386\u53F2","run.clearHistoryConfirm":"\u786E\u5B9A\u6E05\u7A7A\u5F53\u524D\u5DE5\u4F5C\u6D41\u7684\u5168\u90E8\u8FD0\u884C\u5386\u53F2\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","run.backToResult":"\u8FD4\u56DE\u8FD0\u884C\u7ED3\u679C","run.previewOutput":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","run.previewHint":"\u4EC5\u6267\u884C\u5230\u8BE5\u8282\u70B9\uFF08\u672A\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","run.singleOutput":"\u4EC5\u8FD0\u884C\u8282\u70B9","run.singleHint":"\u4EC5\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF08\u672A\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","single.title":"\u4EC5\u8FD0\u884C\u8282\u70B9","single.desc":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF1B\u4E0D\u4F1A\u8FD0\u884C\u4E0A\u6E38\u6216\u4E0B\u6E38\u8282\u70B9\u3002","single.input":"\u8F93\u5165\uFF08\u4F5C\u4E3A\u8BE5\u8282\u70B9\u7684 input\uFF09","single.note":"\u4E0A\u6E38\u8282\u70B9\u8F93\u51FA\u4E0E\u53D8\u91CF\u4E0A\u4E0B\u6587\u4E3A\u7A7A\uFF1B\u5F15\u7528\u4E0A\u6E38\u8282\u70B9\u6216\u53D8\u91CF\u7684\u6A21\u677F\u53EF\u80FD\u62A5\u9519\u3002","single.run":"\u8FD0\u884C","single.cancel":"\u53D6\u6D88","run.stop":"\u505C\u6B62\u8FD0\u884C","run.cancelled":"\u8FD0\u884C\u5DF2\u53D6\u6D88","monitor.title":"\u8FD0\u884C\u76D1\u63A7","monitor.subtitle":"\u57FA\u4E8E\u4FDD\u7559\u7684\u8FD0\u884C\u5386\u53F2","monitor.retention":"\u6BCF\u5DE5\u4F5C\u6D41\u4FDD\u7559\u6700\u8FD1 20 \u6B21\u8FD0\u884C","monitor.refresh":"\u5237\u65B0","monitor.close":"\u5173\u95ED","monitor.loading":"\u6B63\u5728\u52A0\u8F7D\u76D1\u63A7\u6570\u636E\u2026","monitor.error":"\u76D1\u63A7\u6570\u636E\u52A0\u8F7D\u5931\u8D25","monitor.empty":"\u6682\u65E0\u8FD0\u884C\u6570\u636E","monitor.totalRuns":"\u603B\u8FD0\u884C\u6B21\u6570","monitor.successRate":"\u6210\u529F\u7387","monitor.avgDuration":"\u5E73\u5747\u8017\u65F6","monitor.totalTokens":"Token \u603B\u91CF","monitor.success":"\u6210\u529F","monitor.failed":"\u5931\u8D25","monitor.cancelled":"\u5DF2\u53D6\u6D88","monitor.appsWithRuns":"\u6709\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41","monitor.totalDuration":"\u603B\u8017\u65F6","monitor.inputTokens":"\u8F93\u5165","monitor.outputTokens":"\u8F93\u51FA","monitor.byWorkflow":"\u6309\u5DE5\u4F5C\u6D41","monitor.recentRuns":"\u6700\u8FD1\u8FD0\u884C","monitor.appColumn":"\u5DE5\u4F5C\u6D41","monitor.runs":"\u8FD0\u884C","monitor.rate":"\u6210\u529F\u7387","monitor.avg":"\u5E73\u5747\u8017\u65F6","monitor.tokens":"Token","monitor.lastRun":"\u6700\u8FD1\u8FD0\u884C","kb.title":"\u77E5\u8BC6\u5E93","kb.subtitle":"\u672C\u5730\u6587\u6863 \xB7 \u5206\u5757 \xB7 BM25 \u8BCD\u6CD5\u68C0\u7D22\uFF08v1\uFF09","kb.refresh":"\u5237\u65B0","kb.close":"\u5173\u95ED","kb.name":"\u540D\u79F0","kb.description":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","kb.create":"\u65B0\u5EFA\u77E5\u8BC6\u5E93","kb.empty":"\u8FD8\u6CA1\u6709\u77E5\u8BC6\u5E93\uFF0C\u5148\u521B\u5EFA\u4E00\u4E2A\u3002","kb.selectHint":"\u9009\u62E9\u5DE6\u4FA7\u7684\u77E5\u8BC6\u5E93\u67E5\u770B\u6587\u6863\u4E0E\u68C0\u7D22\u6D4B\u8BD5\u3002","kb.documents":"\u6587\u6863","kb.addDoc":"\u6DFB\u52A0\u6587\u6863","kb.docTitle":"\u6587\u6863\u6807\u9898\uFF08\u53EF\u9009\uFF09","kb.docText":"\u6587\u6863\u5185\u5BB9\uFF08\u7EAF\u6587\u672C\uFF09","kb.docTitlePlaceholder":"\u4F8B\u5982\uFF1A\u4EA7\u54C1\u8BF4\u660E","kb.docTextPlaceholder":"\u7C98\u8D34\u8981\u5165\u5E93\u7684\u7EAF\u6587\u672C\u5185\u5BB9\u2026","kb.docAdd":"\u6DFB\u52A0\u6587\u6863","kb.docDelete":"\u5220\u9664","kb.docDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u6587\u6863\uFF1F","kb.kbDelete":"\u5220\u9664\u77E5\u8BC6\u5E93","kb.kbDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u77E5\u8BC6\u5E93\u53CA\u5176\u5168\u90E8\u6587\u6863\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","kb.chunks":"\u5757","kb.noDocs":"\u6682\u65E0\u6587\u6863","kb.testTitle":"\u68C0\u7D22\u6D4B\u8BD5","kb.query":"\u67E5\u8BE2","kb.queryPlaceholder":"\u8F93\u5165\u8981\u68C0\u7D22\u7684\u95EE\u9898\u6216\u5173\u952E\u8BCD\u2026","kb.topK":"Top K","kb.search":"\u68C0\u7D22","kb.searching":"\u68C0\u7D22\u4E2D\u2026","kb.noHits":"\u6CA1\u6709\u547D\u4E2D\u7ED3\u679C","kb.score":"\u5F97\u5206","kb.totalChunks":"\u603B\u5757\u6570","kb.loading":"\u52A0\u8F7D\u4E2D\u2026","kb.nameRequired":"\u8BF7\u8F93\u5165\u77E5\u8BC6\u5E93\u540D\u79F0","kb.textRequired":"\u8BF7\u8F93\u5165\u6587\u6863\u5185\u5BB9","kb.queryRequired":"\u8BF7\u8F93\u5165\u67E5\u8BE2\u5185\u5BB9","kb.pickFile":"\u8BFB\u53D6\u6587\u672C\u6587\u4EF6","kb.pickFileHint":"\u652F\u6301 .txt / .md / .json / .csv / .log\uFF08\u2264300,000 \u5B57\u7B26\uFF09","kb.fileEmpty":"\u6587\u4EF6\u5185\u5BB9\u4E3A\u7A7A","kb.fileTooLarge":"\u6587\u4EF6\u8D85\u8FC7 300,000 \u5B57\u7B26\u4E0A\u9650","kb.fileReadFailed":"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25","run.step":"\u8282\u70B9","run.output":"\u6700\u7EC8\u8F93\u51FA","run.live":"\u5B9E\u65F6\u8F93\u51FA","run.liveWaiting":"\u7B49\u5F85\u6A21\u578B\u8F93\u51FA\u2026","run.reasoning":"\u63A8\u7406\u8FC7\u7A0B","run.nodeRunning":"\u6267\u884C\u4E2D\u2026","run.nodeDone":"\u5B8C\u6210","run.nodeError":"\u5F02\u5E38","run.retrying":"\u91CD\u8BD5\u4E2D","run.retries":"\u91CD\u8BD5","run.fallbackDefault":"\u9ED8\u8BA4\u503C","run.fallbackFailBranch":"\u5F02\u5E38\u5206\u652F","run.defaultInput":"\u8BF7\u8F93\u5165\u8981\u5904\u7406\u7684\u5185\u5BB9","run.confirmReload":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u91CD\u65B0\u52A0\u8F7D\uFF1F","status.loading":"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u2026","status.saved":"\u5DF2\u4FDD\u5B58","status.running":"\u6B63\u5728\u8FD0\u884C\u2026","status.runningTo":"\u6B63\u5728\u8FD0\u884C\u5230\u8282\u70B9","status.runningSingle":"\u6B63\u5728\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.done":"\u8FD0\u884C\u5B8C\u6210","status.ranTo":"\u5DF2\u8FD0\u884C\u5230\u8282\u70B9","status.ranSingle":"\u5DF2\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.dirty":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","palette.section.basic":"\u57FA\u7840","palette.section.model":"\u6A21\u578B","palette.section.logic":"\u903B\u8F91\u4E0E\u6570\u636E","palette.template":"\u6A21\u677F","palette.templateDesc":"\u62FC\u88C5\u6587\u672C\u4E0E\u53D8\u91CF","palette.ifElse":"\u6761\u4EF6\u5206\u652F","palette.ifElseDesc":"\u6309\u6761\u4EF6\u8D70 true / false \u5206\u652F","palette.assigner":"\u53D8\u91CF\u8D4B\u503C","palette.assignerDesc":"\u5199\u5165\u5DE5\u4F5C\u6D41\u53D8\u91CF\u4F9B\u4E0B\u6E38\u5F15\u7528","inspector.nodeId":"\u8282\u70B9 ID","inspector.template":"\u6A21\u677F","inspector.templateHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.text#}}\u3001{{#vars.<name>#}}\u3002","inspector.varHint":"\u53D8\u91CF\u5199\u6CD5\uFF1A{{input}} \u4E3A\u4E0A\u6E38\u8F93\u51FA\uFF1B{{#nodes.<id>.text#}} \u5F15\u7528\u8282\u70B9\u8F93\u51FA\uFF1B{{#vars.<name>#}} \u5F15\u7528\u53D8\u91CF\u3002","inspector.ifElseHint":"\u6761\u4EF6\u6210\u7ACB\u8D70 true \u51FA\u53E3\uFF0C\u5426\u5219\u8D70 false \u51FA\u53E3\u3002","inspector.logic":"\u6761\u4EF6\u7EC4\u5408","inspector.logicAnd":"\u5168\u90E8\u6EE1\u8DB3\uFF08AND\uFF09","inspector.logicOr":"\u4EFB\u4E00\u6EE1\u8DB3\uFF08OR\uFF09","inspector.condition":"\u6761\u4EF6","inspector.conditionLeft":"\u5DE6\u503C","inspector.conditionOperator":"\u6BD4\u8F83","inspector.conditionRight":"\u53F3\u503C","inspector.addCondition":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.remove":"\u5220\u9664","inspector.assignments":"\u53D8\u91CF\u8D4B\u503C","inspector.assignmentName":"\u53D8\u91CF\u540D","inspector.assignmentValue":"\u503C","inspector.addAssignment":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.assignerHint":"\u6309\u987A\u5E8F\u8D4B\u503C\uFF0C\u4E0B\u6E38\u53EF\u7528 {{#vars.<name>#}} \u8BFB\u53D6\u3002","operator.equals":"\u7B49\u4E8E","operator.notEquals":"\u4E0D\u7B49\u4E8E","operator.contains":"\u5305\u542B","operator.notContains":"\u4E0D\u5305\u542B","operator.startsWith":"\u5F00\u5934\u662F","operator.endsWith":"\u7ED3\u5C3E\u662F","operator.isEmpty":"\u4E3A\u7A7A","operator.isNotEmpty":"\u4E0D\u4E3A\u7A7A","operator.gt":"\u5927\u4E8E\uFF08\u6570\u5B57\uFF09","operator.lt":"\u5C0F\u4E8E\uFF08\u6570\u5B57\uFF09","operator.gte":"\u5927\u4E8E\u7B49\u4E8E","operator.lte":"\u5C0F\u4E8E\u7B49\u4E8E","run.variables":"\u53D8\u91CF","run.branchTrue":"true \u5206\u652F","run.branchFalse":"false \u5206\u652F","palette.section.code":"\u4EE3\u7801\u4E0E\u7F51\u7EDC","palette.code":"\u4EE3\u7801","palette.codeDesc":"\u8FD0\u884C Python / JavaScript \u7247\u6BB5","palette.http":"HTTP","palette.httpDesc":"\u53D1\u8D77\u53D7\u63A7 HTTP \u8BF7\u6C42","palette.agentDesc":"\u8FD0\u884C\u771F\u5B9E DSH Agent\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09","palette.section.knowledge":"\u77E5\u8BC6\u5E93","palette.knowledge":"\u77E5\u8BC6\u68C0\u7D22","palette.knowledgeDesc":"\u4ECE\u672C\u5730\u77E5\u8BC6\u5E93\u68C0\u7D22\u76F8\u5173\u6587\u6863\u5757","inspector.language":"\u8BED\u8A00","inspector.code":"\u4EE3\u7801","inspector.codeHint":"\u5B9A\u4E49 main(inputs) \u5E76\u8FD4\u56DE JSON \u53EF\u5E8F\u5217\u5316\u5BF9\u8C61\uFF1Binputs \u542B input\uFF08\u4E0A\u6E38\u6587\u672C\uFF09\u3001vars\uFF08\u5DE5\u4F5C\u6D41\u53D8\u91CF\uFF09\u3001nodes\uFF08\u5DF2\u6267\u884C\u8282\u70B9\u8F93\u51FA\uFF09\u3002","inspector.method":"\u65B9\u6CD5","inspector.url":"URL","inspector.headers":"Request Headers","inspector.headerName":"Header \u540D","inspector.headerValue":"\u503C","inspector.addHeader":"+ \u6DFB\u52A0 Header","inspector.body":"\u8BF7\u6C42\u4F53","inspector.timeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.httpHint":"URL / Header / Body \u652F\u6301\u53D8\u91CF\uFF1B\u4E0D\u8DDF\u968F\u91CD\u5B9A\u5411\uFF1B\u7981\u6B62\u8BBF\u95EE\u672C\u673A\u4E0E\u5185\u7F51\u5730\u5740\u3002","inspector.modelDefaultOption":"DSH \u9ED8\u8BA4\u6A21\u578B\uFF08\u8DDF\u968F\u8BBE\u7F6E\uFF09","inspector.modelOverrideHint":"\u7559\u7A7A\u5219\u4F7F\u7528 DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u9009\u62E9\u8282\u70B9\u7EA7\u6A21\u578B\u8986\u76D6\uFF0C\u5E76\u8BBE\u7F6E\u6E29\u5EA6\u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.modelVariableMode":"\u4F7F\u7528\u5DE5\u4F5C\u6D41\u73AF\u5883\u53D8\u91CF\u6A21\u578B\uFF08\u5171\u4EAB\uFF09","inspector.modelVariable":"\u6A21\u578B\u53D8\u91CF","inspector.modelVariableMissingOption":"\u7F3A\u5C11\u53D8\u91CF","inspector.modelVariableMissingHint":"\u5F15\u7528\u7684\u6A21\u578B\u53D8\u91CF\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5728\u300C\u6A21\u578B\u53D8\u91CF\u300D\u9762\u677F\u4E2D\u521B\u5EFA\u6216\u91CD\u65B0\u9009\u62E9\u3002","inspector.modelVariableBound":"\u751F\u6548\u6A21\u578B\uFF1A","inspector.modelVariableParamsOverride":"\u53C2\u6570\u6765\u81EA\u53D8\u91CF","inspector.modelVariableParamsOverrideHint":"\u8BE5\u6A21\u578B\u53D8\u91CF\u5DF2\u914D\u7F6E completion \u53C2\u6570\uFF0C\u8282\u70B9\u7EA7\u6E29\u5EA6/\u6700\u5927 Token/\u63A8\u7406\u5F3A\u5EA6\u5C06\u88AB\u5FFD\u7565\u3002","inspector.modelVariableHint":"\u6A21\u578B\u53D8\u91CF\u7531\u591A\u4E2A LLM \u8282\u70B9\u5171\u4EAB\uFF1B\u4FEE\u6539\u540E\u6240\u6709\u5F15\u7528\u8282\u70B9\u4F1A\u4E00\u8D77\u66F4\u65B0\u3002\u672A\u914D\u7F6E completion \u53C2\u6570\u65F6\uFF0C\u8282\u70B9\u7684\u6E29\u5EA6/Token/\u63A8\u7406\u5F3A\u5EA6\u4ECD\u4F5C\u4E3A\u56DE\u9000\u3002","inspector.manageModelVariables":"\u7BA1\u7406\u6A21\u578B\u53D8\u91CF","inspector.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","inspector.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","inspector.maxTokens":"\u6700\u5927\u8F93\u51FA Token\uFF08\u53EF\u9009\uFF09","inspector.separateReasoning":"\u542F\u7528 <think> \u63A8\u7406\u6807\u7B7E\u5206\u79BB","inspector.separateReasoningHint":"\u5F00\u542F\u540E\uFF0C<think>\u2026</think> \u5185\u5BB9\u4ECE text \u79FB\u5165 reasoning_content\uFF1BDSH \u539F\u751F reasoning \u59CB\u7EC8\u5355\u72EC\u8F93\u51FA\u3002","inspector.llmParamsHint":"DSH LLM \u670D\u52A1\u5F53\u524D\u652F\u6301 temperature\u3001max_tokens\u3001reasoning_effort\uFF1Btop_p\u3001\u9891\u7387\u60E9\u7F5A\u3001\u5B58\u5728\u60E9\u7F5A\u3001stop \u76EE\u524D\u4E0D\u53EF\u7528\u3002","inspector.structuredOutput":"\u542F\u7528\u7ED3\u6784\u5316\u8F93\u51FA","inspector.structuredOutputHint":"DSH \u5F53\u524D\u6CA1\u6709\u539F\u751F response_format\uFF1A\u542F\u7528\u540E\u4F1A\u628A JSON Schema \u52A0\u5165\u63D0\u793A\u8BCD\uFF0C\u5E76\u5BF9\u6A21\u578B\u8F93\u51FA\u505A JSON \u89E3\u6790\u4E0E Schema \u6821\u9A8C\uFF1B\u4E0D\u7B26\u5408\u65F6\u8282\u70B9\u5931\u8D25\u3002","inspector.schemaFields":"\u5B57\u6BB5","inspector.schemaJson":"JSON Schema","inspector.schemaAi":"AI \u751F\u6210","inspector.schemaAiHint":"\u7528\u81EA\u7136\u8BED\u8A00\u63CF\u8FF0\u9700\u8981\u8F93\u51FA\u7684\u5B57\u6BB5\u3001\u7C7B\u578B\u548C\u5FC5\u586B\u9879\uFF0C\u7531\u5F53\u524D LLM \u8282\u70B9\u6A21\u578B\uFF08\u672A\u6307\u5B9A\u5219\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF09\u751F\u6210 JSON Schema\uFF1B\u751F\u6210\u7ED3\u679C\u4F1A\u66FF\u6362\u5F53\u524D Schema\u3002","inspector.schemaAiPlaceholder":"\u4F8B\u5982\uFF1A\u63D0\u53D6\u4EA7\u54C1\u8BC4\u8BBA\u7684\u60C5\u611F\uFF08positive/negative/neutral\uFF09\u3001\u7F6E\u4FE1\u5EA6 0\u20131 \u548C\u7B80\u77ED\u6458\u8981\u3002","inspector.schemaAiDescription":"Schema \u9700\u6C42\u63CF\u8FF0","inspector.schemaAiGenerate":"\u751F\u6210 JSON Schema","inspector.schemaAiGenerating":"\u751F\u6210\u4E2D\u2026","inspector.schemaAiDescriptionRequired":"\u8BF7\u5148\u63CF\u8FF0\u60F3\u8981\u8F93\u51FA\u7684\u5B57\u6BB5","inspector.schemaAiResultHint":"\u751F\u6210\u540E\u4F1A\u81EA\u52A8\u5207\u6362\u5230 JSON Schema \u9875\uFF0C\u53EF\u7EE7\u7EED\u4FEE\u6539\uFF1B\u4E5F\u53EF\u4EE5\u5207\u56DE\u300C\u5B57\u6BB5\u300D\u9875\u8C03\u6574\u9876\u5C42\u5B57\u6BB5\u3002","inspector.schemaAddField":"+ \u6DFB\u52A0\u5B57\u6BB5","inspector.schemaRemoveField":"\u5220\u9664","inspector.schemaFieldName":"\u5B57\u6BB5\u540D","inspector.schemaFieldType":"\u7C7B\u578B","inspector.schemaFieldDescription":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","inspector.schemaFieldRequired":"\u5FC5\u586B","inspector.schemaFieldEnumValues":"\u679A\u4E3E\u503C\uFF08\u9017\u53F7\u5206\u9694\uFF09","inspector.schemaEmpty":"\u5C1A\u672A\u914D\u7F6E Schema","inspector.schemaInvalidPrefix":"Schema \u4E0D\u5408\u6CD5\uFF1A","inspector.schemaMustObject":"Schema \u5FC5\u987B\u662F\u4E00\u4E2A JSON \u5BF9\u8C61","inspector.schemaFieldsUnsupported":"\u5F53\u524D Schema \u65E0\u6CD5\u7528\u5B57\u6BB5\u7F16\u8F91\u5668\u5C55\u793A\uFF08\u6839\u9700\u4E3A object \u4E14 properties \u4E3A\u5BF9\u8C61\uFF09\uFF0C\u8BF7\u5728 JSON Schema \u4E2D\u7F16\u8F91\u3002","inspector.structuredOutputResultHint":"\u8FD0\u884C\u6210\u529F\u540E\uFF0C\u6821\u9A8C\u540E\u7684 JSON \u4F5C\u4E3A text \u4E0E structured_output \u5B57\u6BB5\u8F93\u51FA\uFF1B\u9876\u5C42\u5B57\u6BB5\u53EF\u7528 {{#nodes.<id>.structured_output.<field>#}} \u5F15\u7528\u3002","inspector.errorHandling":"\u5F02\u5E38\u5904\u7406","inspector.errorHandlingHint":"\u91CD\u8BD5\u8017\u5C3D\u540E\u6309\u7B56\u7565\u7EE7\u7EED\uFF1B\u5F02\u5E38\u5206\u652F\u9700\u8981\u4ECE\u8282\u70B9\u4E0B\u65B9\u7684\u300C\u5F02\u5E38\u300D\u51FA\u53E3\u8FDE\u63A5\u5230\u5904\u7406\u8282\u70B9\u3002","inspector.retryOnFailure":"\u5931\u8D25\u65F6\u91CD\u8BD5","inspector.retryMax":"\u6700\u5927\u91CD\u8BD5\u6B21\u6570\uFF081\u201310\uFF09","inspector.retryInterval":"\u91CD\u8BD5\u95F4\u9694\uFF08\u6BEB\u79D2\uFF0C100\u20135000\uFF09","inspector.retryBackoff":"\u6307\u6570\u9000\u907F","inspector.retryBackoffHint":"\u5F00\u542F\u540E\u6BCF\u6B21\u91CD\u8BD5\u7684\u7B49\u5F85\u65F6\u95F4\u6309\u9000\u907F\u4E58\u6570\u9012\u589E\uFF0C\u5E76\u53D7\u6700\u5927\u95F4\u9694\u9650\u5236\uFF1B\u5173\u95ED\u65F6\u4F7F\u7528\u56FA\u5B9A\u95F4\u9694\u3002","inspector.retryMultiplier":"\u9000\u907F\u4E58\u6570\uFF081\u201310\uFF09","inspector.retryMaxInterval":"\u6700\u5927\u9000\u907F\u95F4\u9694\uFF08\u6BEB\u79D2\uFF09","inspector.retryHint":"\u4EC5\u7F51\u7EDC\u3001\u6A21\u578B\u670D\u52A1\u3001\u8D85\u65F6\u4E0E 5xx \u7B49\u77AC\u65F6\u5931\u8D25\u4F1A\u81EA\u52A8\u91CD\u8BD5\uFF1B\u53D6\u6D88\u548C\u786E\u5B9A\u6027\u914D\u7F6E\u9519\u8BEF\u4E0D\u91CD\u8BD5\u3002","inspector.errorStrategy":"\u5F02\u5E38\u5904\u7406\u7B56\u7565","inspector.errorStrategyNone":"\u4E2D\u65AD\u8FD0\u884C\uFF08\u9ED8\u8BA4\uFF09","inspector.errorStrategyDefault":"\u4F7F\u7528\u9ED8\u8BA4\u503C\u7EE7\u7EED","inspector.errorStrategyFailBranch":"\u8D70\u5F02\u5E38\u5206\u652F","inspector.defaultValues":"\u5931\u8D25\u65F6\u7684\u9ED8\u8BA4\u8F93\u51FA","inspector.defaultValuesHint":"\u4EC5\u7B56\u7565\u4E3A\u300C\u4F7F\u7528\u9ED8\u8BA4\u503C\u7EE7\u7EED\u300D\u65F6\u751F\u6548\uFF1Btext \u4F5C\u4E3A\u4E0B\u4E00\u8282\u70B9\u7684\u8F93\u5165\uFF0C\u5176\u5B83\u5B57\u6BB5\u901A\u8FC7 {{#nodes.<id>.<\u5B57\u6BB5>#}} \u5F15\u7528\u3002","inspector.defaultValueAdd":"+ \u6DFB\u52A0\u9ED8\u8BA4\u8F93\u51FA","inspector.defaultValueRemove":"\u5220\u9664","inspector.defaultValueKey":"\u8F93\u51FA\u5B57\u6BB5","inspector.defaultValueType":"\u7C7B\u578B","inspector.defaultValueValue":"\u9ED8\u8BA4\u503C","inspector.defaultValueKeyPlaceholder":"\u5B57\u6BB5\u540D","inspector.failBranchHint":"\u8BF7\u628A\u8282\u70B9\u4E0B\u65B9\u7684\u300C\u5F02\u5E38\u300D\u51FA\u53E3\u8FDE\u63A5\u5230\u5904\u7406\u8282\u70B9\u3002\u53D1\u751F\u5931\u8D25\u65F6\uFF0C\u8BE5\u8282\u70B9\u4F1A\u8F93\u51FA error_message\uFF08\u9519\u8BEF\u4FE1\u606F\uFF09\u548C error_type\uFF08\u9519\u8BEF\u4EE3\u7801\uFF09\uFF0C\u5E76\u6CBF\u5F02\u5E38\u5206\u652F\u7EE7\u7EED\u3002","inspector.defaultValueErrorsHint":"\u5931\u8D25\u65F6\u8FD8\u4F1A\u81EA\u52A8\u8F93\u51FA error_message \u4E0E error_type\uFF1B\u9ED8\u8BA4\u503C\u7684\u7C7B\u578B\u4FE1\u606F\u4F1A\u4FDD\u7559\u5728 Dify DSL \u4E2D\u3002","inspector.vars":"\u53EF\u7528\u53D8\u91CF","inspector.varInput":"\u4E0A\u6E38\u8F93\u51FA","inspector.varPrefix":"\u53D8\u91CF","inspector.copied":"\u5DF2\u590D\u5236\uFF1A","inspector.copyFailed":"\u590D\u5236\u5931\u8D25\uFF08\u526A\u8D34\u677F\u4E0D\u53EF\u7528\uFF09","inspector.copyVar":"\u70B9\u51FB\u590D\u5236\u5F15\u7528","inspector.agentTask":"\u4EFB\u52A1 / Prompt","inspector.agentTaskHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u4F1A\u4F5C\u4E3A\u7528\u6237\u6D88\u606F\u53D1\u9001\u7ED9 DSH Agent\u3002","inspector.agentPreset":"Agent Preset\uFF08\u53EF\u9009\uFF09","inspector.agentPresetHint":"\u7559\u7A7A\u4F7F\u7528\u90E8\u7F72\u9ED8\u8BA4\uFF08standard\uFF09\uFF1B\u4F8B\u5982 standard / minimal / ptc / cordis\uFF08\u4EE5\u672C\u673A preset \u4E3A\u51C6\uFF09\u3002","inspector.agentCwd":"\u5DE5\u4F5C\u76EE\u5F55\uFF08\u53EF\u9009\uFF09","inspector.agentCwdHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u5DE5\u4F5C\u76EE\u5F55\uFF1BAgent \u7684\u5DE5\u5177\u5C06\u5728\u6B64\u76EE\u5F55\u6267\u884C\u3002","inspector.agentTimeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.agentMaxSteps":"\u6700\u5927\u6B65\u6570\uFF08\u53EF\u9009\uFF0C\u8F6F\u4E0A\u9650\uFF09","inspector.agentModelNote":"Agent \u8282\u70B9\u652F\u6301\u8282\u70B9\u7EA7\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6\u8986\u76D6\uFF1B\u672A\u8BBE\u7F6E\u65F6\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\u3002","inspector.agentHint":"\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\u7B49\u5F85\uFF0C\u5728\u8D85\u65F6\u524D\u5230\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u3002","env.title":"\u6A21\u578B\u53D8\u91CF\uFF08\u73AF\u5883\u53D8\u91CF LLM \u7C7B\u578B\uFF09","env.subtitle":"\u591A\u4E2A LLM \u8282\u70B9\u53EF\u5F15\u7528\u540C\u4E00\u4E2A\u53D8\u91CF\uFF1B\u4FEE\u6539\u53D8\u91CF\u540E\u5F15\u7528\u8282\u70B9\u5171\u4EAB\u65B0\u6A21\u578B\u3002\u5F53\u524D\u4EC5\u652F\u6301 LLM \u7C7B\u578B\u3002","env.empty":"\u8FD8\u6CA1\u6709\u6A21\u578B\u53D8\u91CF","env.new":"+ \u65B0\u5EFA\u6A21\u578B\u53D8\u91CF","env.name":"\u53D8\u91CF\u540D","env.namePlaceholder":"\u4F8B\u5982 SHARED_MODEL","env.nameHint":"\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u4EC5\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\uFF1B\u6539\u540D\u4F1A\u81EA\u52A8\u540C\u6B65\u5F15\u7528\u5B83\u7684\u8282\u70B9\u3002","env.model":"\u6A21\u578B\uFF08provider / model\uFF09","env.modelPlaceholder":"\u9009\u62E9 DSH \u6A21\u578B","env.modelMissing":"\u8BF7\u9009\u62E9 provider/model\uFF08\u5F53\u524D\u4E3A\u7A7A\uFF09","env.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","env.maxTokens":"\u6700\u5927\u8F93\u51FA Token\uFF08\u53EF\u9009\uFF09","env.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","env.completionHint":"\u4EFB\u586B\u4E00\u4E2A\u53C2\u6570\u5373\u8986\u76D6\u5F15\u7528\u8282\u70B9\u7684\u6E29\u5EA6/\u6700\u5927 Token/\u63A8\u7406\u5F3A\u5EA6\uFF1B\u5168\u90E8\u7559\u7A7A\u5219\u4F7F\u7528\u5404\u8282\u70B9\u81EA\u5DF1\u7684\u53C2\u6570\u3002","env.description":"\u8BF4\u660E\uFF08\u53EF\u9009\uFF09","env.delete":"\u5220\u9664\u53D8\u91CF","env.deleteHint":"\u5220\u9664\u4F1A\u628A\u5F15\u7528\u8BE5\u53D8\u91CF\u7684 LLM \u8282\u70B9\u5207\u56DE\u8282\u70B9\u6A21\u578B\uFF08\u4E0D\u518D\u5F15\u7528\u53D8\u91CF\uFF09\u3002","env.close":"\u5173\u95ED","inspector.knowledgeBase":"\u77E5\u8BC6\u5E93","inspector.knowledgeNone":"\u672A\u9009\u62E9\u77E5\u8BC6\u5E93","inspector.knowledgeBaseHint":"\u9009\u62E9\u672C\u5730\u77E5\u8BC6\u5E93\uFF1B\u9700\u5148\u5728\u300C\u77E5\u8BC6\u5E93\u300D\u9762\u677F\u521B\u5EFA\u5E76\u6DFB\u52A0\u6587\u6863\u3002","inspector.knowledgeManage":"\u7BA1\u7406\u77E5\u8BC6\u5E93","inspector.knowledgeQuery":"\u67E5\u8BE2\u6A21\u677F","inspector.knowledgeQueryHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.knowledgeTopK":"Top K\uFF081\u201310\uFF09","inspector.knowledgeThreshold":"\u5F97\u5206\u9608\u503C\uFF08\u53EF\u9009\uFF09","inspector.knowledgeHint":"\u6309 [n] \u6807\u9898 (chunk, score) \u4E0E\u6B63\u6587\u683C\u5F0F\u5316\u68C0\u7D22\u7ED3\u679C\u4F5C\u4E3A\u8F93\u51FA\u6587\u672C\uFF1B\u65E0\u547D\u4E2D\u65F6\u8F93\u51FA\u4E3A\u7A7A\u3002\u4E5F\u53EF\u5728\u4E0B\u6E38\u5F15\u7528 sources / count \u5B57\u6BB5\u3002"},Mx={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"Save","toolbar.run":"Run","toolbar.stop":"Stop","toolbar.monitor":"Monitor","toolbar.knowledge":"Knowledge","toolbar.modelVars":"Model variables","toolbar.modelVarsTitle":"Workflow environment variables (LLM)","toolbar.reload":"Reload","toolbar.untitled":"New workflow","toolbar.dirty":"Unsaved","toolbar.saved":"Saved","toolbar.default":"Default template","toolbar.apps":"Workflows","toolbar.new":"New","toolbar.duplicate":"Duplicate","toolbar.duplicateConfirm":"There are unsaved changes; the saved version will be duplicated. Continue?","toolbar.delete":"Delete","toolbar.undo":"Undo","toolbar.redo":"Redo","toolbar.deleteConfirm":"Delete the current workflow? This cannot be undone.","toolbar.switchConfirm":"There are unsaved changes. Switch workflows anyway?","toolbar.import":"Import DSL","toolbar.export":"Export DSL","toolbar.importConfirm":"Importing a Dify DSL replaces the current canvas. Unsaved changes will be lost. Continue?","toolbar.imported":"Dify DSL imported (not saved yet)","toolbar.exported":"Dify DSL exported","toolbar.loading":"Loading\u2026","palette.title":"Nodes","palette.start":"Start","palette.llm":"LLM","palette.agent":"Agent","palette.end":"End","palette.answer":"Answer","palette.startDesc":"Workflow entry and user input","palette.llmDesc":"Call a DSH model","palette.endDesc":"Emit the final result","palette.answerDesc":"Terminal answer output (Chatflow style)","palette.hint":"Click or drag a node onto the canvas, then connect handles. Select a node to edit it on the right.","palette.clickHint":"Click to add or drag onto the canvas","inspector.title":"Node properties","inspector.empty":"Select a node to edit its properties. Backspace / Delete removes the selected node or edge.","inspector.titleField":"Node name","inspector.input":"User input","inspector.systemPrompt":"System prompt (optional)","inspector.prompt":"Prompt template","inspector.promptHint":"Use {{input}} for the upstream text.","inspector.promptMessages":"Prompt messages","inspector.promptMessagesHint":"Each message supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; system messages usually come first.","inspector.jinja2":"Jinja2","inspector.jinja2ToggleTitle":"Switch this message between plain text and Jinja2","inspector.jinja2ModeHint":"Jinja2 templates (Nunjucks dialect) use mapped input variables; when enabled this message is rendered as Jinja2.","inspector.jinja2Placeholder":"e.g. {% for item in items %}{{ loop.index }}. {{ item }}{% endfor %}","inspector.jinja2Vars":"Jinja2 input variables","inspector.jinja2VarsHint":"Map workflow values to Jinja2 variables; use {{ name }} in the template. Each value must be a single reference (like {{input}} or {{#nodes.<id>.<field>#}}); JSON arrays/objects are parsed automatically. The template only sees these mapped variables (input/nodes/vars are not implicitly available); renaming a variable rewrites its name in templates.","inspector.jinja2VarName":"Variable name","inspector.jinja2VarValue":"Reference","inspector.jinja2VarNamePlaceholder":"e.g. items","inspector.jinja2VarValuePlaceholder":"e.g. {{input}}","inspector.jinja2AddVar":"+ Add input variable","inspector.jinja2RemoveVar":"Remove","inspector.jinja2NoVars":"No input variables mapped yet; the template can only use constants.","inspector.messageRole":"Message role","inspector.roleSystem":"System","inspector.roleUser":"User","inspector.roleAssistant":"Assistant","inspector.addMessage":"+ Add message","inspector.addSystem":"+ System","inspector.addUser":"+ User","inspector.addAssistant":"+ Assistant","inspector.moveMessageUp":"Move up","inspector.moveMessageDown":"Move down","inspector.removeMessage":"Remove","inspector.model":"Model","inspector.modelDefault":"DSH default model","inspector.modelNone":"No model available","inspector.endHint":"The End node emits the upstream output as the final result.","inspector.answer":"Answer","inspector.answerHint":"Supports variables (for example {{input}}, {{#nodes.<id>.text#}}); Answer is a terminal node with no outgoing edge. Multiple answer branches are allowed.","inspector.delete":"Delete node","inspector.runTo":"Run to this node","inspector.runToHint":"Execute from Start along the active path up to this node; later nodes are skipped and no run-history entry is written.","inspector.runSingle":"Run node only","inspector.runSingleHint":"Execute only this node (no upstream/downstream); provide input manually and no run-history entry is written.","run.title":"Run result","run.hint":"Click Run to execute the workflow.","run.empty":"(empty model response)","run.clear":"Clear","run.history":"History","run.historyTitle":"Run history","run.historyView":"History","run.historySuccess":"success","run.historyFailed":"failed","run.historyEmpty":"No runs recorded yet","run.historyStream":"stream","run.clearHistory":"Clear history","run.clearHistoryConfirm":"Clear all run history for this workflow? This cannot be undone.","run.backToResult":"Back to result","run.previewOutput":"Stopped at node","run.previewHint":"Executed only up to this node (later nodes skipped; no run-history entry)","run.singleOutput":"Node only","run.singleHint":"Executed only this node (no upstream/downstream; no run-history entry)","single.title":"Run node only","single.desc":"Only the selected node runs; upstream and downstream nodes are skipped.","single.input":"Input (passed as this node's input)","single.note":"Upstream outputs and variables are empty; templates referencing them may fail.","single.run":"Run","single.cancel":"Cancel","run.stop":"Stop run","run.cancelled":"Run cancelled","monitor.title":"Run monitoring","monitor.subtitle":"Based on retained run history","monitor.retention":"Most recent 20 runs per workflow","monitor.refresh":"Refresh","monitor.close":"Close","monitor.loading":"Loading monitoring data\u2026","monitor.error":"Failed to load monitoring data","monitor.empty":"No run data yet","monitor.totalRuns":"Total runs","monitor.successRate":"Success rate","monitor.avgDuration":"Avg duration","monitor.totalTokens":"Total tokens","monitor.success":"success","monitor.failed":"failed","monitor.cancelled":"cancelled","monitor.appsWithRuns":"workflows with runs","monitor.totalDuration":"total time","monitor.inputTokens":"in","monitor.outputTokens":"out","monitor.byWorkflow":"By workflow","monitor.recentRuns":"Recent runs","monitor.appColumn":"Workflow","monitor.runs":"Runs","monitor.rate":"Success","monitor.avg":"Avg","monitor.tokens":"Tokens","monitor.lastRun":"Last run","kb.title":"Knowledge base","kb.subtitle":"Local documents \xB7 chunking \xB7 BM25 lexical retrieval (v1)","kb.refresh":"Refresh","kb.close":"Close","kb.name":"Name","kb.description":"Description (optional)","kb.create":"Create knowledge base","kb.empty":"No knowledge bases yet. Create one first.","kb.selectHint":"Select a knowledge base on the left to manage documents and test retrieval.","kb.documents":"Documents","kb.addDoc":"Add document","kb.docTitle":"Document title (optional)","kb.docText":"Document text (plain text)","kb.docTitlePlaceholder":"e.g. Product notes","kb.docTextPlaceholder":"Paste plain text to ingest\u2026","kb.docAdd":"Add document","kb.docDelete":"Delete","kb.docDeleteConfirm":"Delete this document?","kb.kbDelete":"Delete knowledge base","kb.kbDeleteConfirm":"Delete this knowledge base and all its documents? This cannot be undone.","kb.chunks":"chunks","kb.noDocs":"No documents yet","kb.testTitle":"Retrieval test","kb.query":"Query","kb.queryPlaceholder":"Enter a question or keywords\u2026","kb.topK":"Top K","kb.search":"Search","kb.searching":"Searching\u2026","kb.noHits":"No hits","kb.score":"score","kb.totalChunks":"total chunks","kb.loading":"Loading\u2026","kb.nameRequired":"Enter a knowledge base name.","kb.textRequired":"Enter document text.","kb.queryRequired":"Enter a query.","kb.pickFile":"Read text file","kb.pickFileHint":"Supports .txt / .md / .json / .csv / .log (up to 300,000 chars)","kb.fileEmpty":"The file is empty.","kb.fileTooLarge":"The file exceeds the 300,000 character limit.","kb.fileReadFailed":"Failed to read the file.","run.step":"Node","run.output":"Final output","run.live":"Streaming","run.liveWaiting":"Waiting for model output\u2026","run.reasoning":"Reasoning","run.nodeRunning":"running\u2026","run.nodeDone":"done","run.nodeError":"error","run.retrying":"retrying","run.retries":"retries","run.fallbackDefault":"default value","run.fallbackFailBranch":"fail branch","run.defaultInput":"Enter the text to process","run.confirmReload":"There are unsaved changes. Reload anyway?","status.loading":"Loading workflow\u2026","status.saved":"Saved","status.running":"Running\u2026","status.runningTo":"Running to","status.runningSingle":"Running node only","status.done":"Run finished","status.ranTo":"Stopped at","status.ranSingle":"Ran node only","status.dirty":"Unsaved changes","palette.section.basic":"Basic","palette.section.model":"Model","palette.section.logic":"Logic & data","palette.template":"Template","palette.templateDesc":"Compose text and variables","palette.ifElse":"If / else","palette.ifElseDesc":"Route to true / false branches","palette.assigner":"Variable assigner","palette.assignerDesc":"Write workflow variables for downstream nodes","inspector.nodeId":"Node ID","inspector.template":"Template","inspector.templateHint":"Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}}.","inspector.varHint":"Variables: {{input}} is the upstream text; {{#nodes.<id>.text#}} reads a node output; {{#vars.<name>#}} reads a variable.","inspector.ifElseHint":"When the condition passes, the true outlet is used; otherwise the false outlet.","inspector.logic":"Combine conditions","inspector.logicAnd":"All must match (AND)","inspector.logicOr":"Any may match (OR)","inspector.condition":"Condition","inspector.conditionLeft":"Left value","inspector.conditionOperator":"Operator","inspector.conditionRight":"Right value","inspector.addCondition":"+ Add condition","inspector.remove":"Remove","inspector.assignments":"Variable assignments","inspector.assignmentName":"Variable name","inspector.assignmentValue":"Value","inspector.addAssignment":"+ Add variable","inspector.assignerHint":"Assignments run in order; downstream nodes read them with {{#vars.<name>#}}.","operator.equals":"equals","operator.notEquals":"does not equal","operator.contains":"contains","operator.notContains":"does not contain","operator.startsWith":"starts with","operator.endsWith":"ends with","operator.isEmpty":"is empty","operator.isNotEmpty":"is not empty","operator.gt":"greater than (number)","operator.lt":"less than (number)","operator.gte":"greater than or equal","operator.lte":"less than or equal","run.variables":"Variables","run.branchTrue":"true branch","run.branchFalse":"false branch","palette.section.code":"Code & network","palette.code":"Code","palette.codeDesc":"Run a Python / JavaScript snippet","palette.http":"HTTP","palette.httpDesc":"Make a guarded HTTP request","palette.agentDesc":"Run a real DSH agent with a tool loop","palette.section.knowledge":"Knowledge","palette.knowledge":"Knowledge retrieval","palette.knowledgeDesc":"Retrieve relevant chunks from a local knowledge base","inspector.language":"Language","inspector.code":"Code","inspector.codeHint":"Define main(inputs) returning a JSON-serializable value; inputs contains input, vars and nodes.","inspector.method":"Method","inspector.url":"URL","inspector.headers":"Request headers","inspector.headerName":"Header name","inspector.headerValue":"Value","inspector.addHeader":"+ Add header","inspector.body":"Request body","inspector.timeout":"Timeout (ms)","inspector.httpHint":"Variables work in URL, headers and body; redirects are not followed; private and loopback addresses are blocked.","inspector.modelDefaultOption":"DSH default model (follow settings)","inspector.modelOverrideHint":"Leave empty to use the current DSH default. You can override provider/model per node and set temperature and reasoning effort.","inspector.modelVariableMode":"Use a workflow model variable (shared)","inspector.modelVariable":"Model variable","inspector.modelVariableMissingOption":"missing variable","inspector.modelVariableMissingHint":"The referenced model variable does not exist; create it in the Model variables panel or choose another one.","inspector.modelVariableBound":"Effective model:","inspector.modelVariableParamsOverride":"parameters from variable","inspector.modelVariableParamsOverrideHint":"This model variable sets completion parameters; node temperature, max tokens and reasoning effort are ignored.","inspector.modelVariableHint":"Model variables are shared by LLM nodes; changing one updates every node that references it. If the variable has no completion parameters, node temperature, max tokens and reasoning effort remain the fallback.","inspector.manageModelVariables":"Manage model variables","inspector.temperature":"Temperature (optional, 0\u20132)","inspector.reasoningEffort":"Reasoning effort (optional)","inspector.maxTokens":"Max output tokens (optional)","inspector.separateReasoning":"Separate <think> reasoning tags","inspector.separateReasoningHint":"When enabled, <think>\u2026</think> content moves from text into reasoning_content; native DSH reasoning is always streamed separately.","inspector.llmParamsHint":"The DSH LLM service currently accepts temperature, max_tokens and reasoning_effort; top_p, frequency penalty, presence penalty and stop are not available yet.","inspector.structuredOutput":"Enable structured output","inspector.structuredOutputHint":"DSH has no native response_format: when enabled, the JSON Schema is added to the prompt and the model output is parsed and validated. A non-conforming answer fails the node.","inspector.schemaFields":"Fields","inspector.schemaJson":"JSON Schema","inspector.schemaAi":"AI generate","inspector.schemaAiHint":"Describe the fields, types and required fields in natural language. The current LLM node model (or the DSH default) generates a JSON Schema; the result replaces the current Schema.","inspector.schemaAiPlaceholder":"e.g. Extract the review sentiment (positive/negative/neutral), a confidence score 0\u20131, and a short summary.","inspector.schemaAiDescription":"Schema description","inspector.schemaAiGenerate":"Generate JSON Schema","inspector.schemaAiGenerating":"Generating\u2026","inspector.schemaAiDescriptionRequired":"Describe the fields you want first.","inspector.schemaAiResultHint":"After generation the editor switches to the JSON Schema tab; you can keep editing there or switch back to Fields for top-level changes.","inspector.schemaAddField":"+ Add field","inspector.schemaRemoveField":"Remove","inspector.schemaFieldName":"Field name","inspector.schemaFieldType":"Type","inspector.schemaFieldDescription":"Description (optional)","inspector.schemaFieldRequired":"Required","inspector.schemaFieldEnumValues":"Enum values (comma-separated)","inspector.schemaEmpty":"Schema is empty","inspector.schemaInvalidPrefix":"Invalid schema: ","inspector.schemaMustObject":"Schema must be a JSON object","inspector.schemaFieldsUnsupported":"This schema cannot be shown in the field editor (root must be object with object properties); edit it in JSON Schema.","inspector.structuredOutputResultHint":"On success the validated JSON is output as text and structured_output; top-level fields are available as {{#nodes.<id>.structured_output.<field>#}}.","inspector.errorHandling":"Error handling","inspector.errorHandlingHint":'After retries are exhausted, continue with the configured strategy; a fail branch needs an edge from the "error" outlet below the node.',"inspector.retryOnFailure":"Retry on failure","inspector.retryMax":"Max retries (1\u201310)","inspector.retryInterval":"Retry interval (ms, 100\u20135000)","inspector.retryBackoff":"Exponential backoff","inspector.retryBackoffHint":"When enabled, the wait grows by the backoff multiplier and is capped by the max interval; otherwise a fixed interval is used.","inspector.retryMultiplier":"Backoff multiplier (1\u201310)","inspector.retryMaxInterval":"Max backoff interval (ms)","inspector.retryHint":"Only transient failures such as networks, model services, timeouts and 5xx responses are retried; cancellations and deterministic configuration errors are not.","inspector.errorStrategy":"Fallback strategy","inspector.errorStrategyNone":"Stop the run (default)","inspector.errorStrategyDefault":"Continue with default values","inspector.errorStrategyFailBranch":"Take the fail branch","inspector.defaultValues":"Default outputs on failure","inspector.defaultValuesHint":'Only used with "Continue with default values"; text becomes the next node input, other fields are referenced as {{#nodes.<id>.<field>#}}.',"inspector.defaultValueAdd":"+ Add default output","inspector.defaultValueRemove":"Remove","inspector.defaultValueKey":"Output field","inspector.defaultValueType":"Type","inspector.defaultValueValue":"Default value","inspector.defaultValueKeyPlaceholder":"Field name","inspector.failBranchHint":'Connect the "error" outlet below the node to an error handler. On failure the node exposes error_message and error_type, then continues along the fail branch.',"inspector.defaultValueErrorsHint":"On failure error_message and error_type are always added; default value types are preserved in Dify DSL.","inspector.vars":"Available variables","inspector.varInput":"upstream output","inspector.varPrefix":"variable","inspector.copied":"Copied: ","inspector.copyFailed":"Copy failed (clipboard unavailable)","inspector.copyVar":"Click to copy reference","inspector.agentTask":"Task / prompt","inspector.agentTaskHint":"Supports variables; sent as the user message to the DSH agent.","inspector.agentPreset":"Agent preset (optional)","inspector.agentPresetHint":"Empty uses the deployment default (standard); for example standard / minimal / ptc / cordis, as installed here.","inspector.agentCwd":"Working directory (optional)","inspector.agentCwdHint":"Empty uses the DSH default working directory; the agent runs tools there.","inspector.agentTimeout":"Timeout (ms)","inspector.agentMaxSteps":"Max steps (optional, soft cap)","inspector.agentModelNote":"Agent nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.","inspector.agentHint":"Creates a real DSH agent session with a tool loop. Tool calls that need approval stay paused until approved in that session or the timeout expires.","env.title":"Model variables (LLM environment variables)","env.subtitle":"Several LLM nodes can reference the same variable; editing it updates all referencing nodes. Only the LLM type is supported for now.","env.empty":"No model variables yet","env.new":"+ New model variable","env.name":"Variable name","env.namePlaceholder":"e.g. SHARED_MODEL","env.nameHint":"Start with a letter or underscore; use letters, digits and underscores only. Renaming updates referencing nodes automatically.","env.model":"Model (provider / model)","env.modelPlaceholder":"Choose a DSH model","env.modelMissing":"Choose a provider/model (currently empty)","env.temperature":"Temperature (optional, 0\u20132)","env.maxTokens":"Max output tokens (optional)","env.reasoningEffort":"Reasoning effort (optional)","env.completionHint":"Setting any parameter overrides the referencing nodes\u2019 temperature/max tokens/reasoning effort; leave all empty to use each node\u2019s own parameters.","env.description":"Description (optional)","env.delete":"Delete variable","env.deleteHint":"Deleting switches referencing LLM nodes back to node-level model selection.","env.close":"Close","inspector.knowledgeBase":"Knowledge base","inspector.knowledgeNone":"No knowledge base selected","inspector.knowledgeBaseHint":"Select a local knowledge base; create one and add documents in the Knowledge panel first.","inspector.knowledgeManage":"Manage knowledge bases","inspector.knowledgeQuery":"Query template","inspector.knowledgeQueryHint":"Supports variables; defaults to {{input}}.","inspector.knowledgeTopK":"Top K (1\u201310)","inspector.knowledgeThreshold":"Score threshold (optional)","inspector.knowledgeHint":'Formats retrieved chunks as "[n] title (chunk, score)" plus text for the output; empty when nothing matches. Downstream nodes can also reference the sources and count fields.'},Be=class extends Error{constructor(n,o){super(n);da(this,"code");this.name="StudioApiError",this.code=o}};function Qp(e){let t=`/workflow-canvas/${e}`;if(typeof document>"u")return t;try{let n=new URL(document.baseURI);return n.protocol!=="http:"&&n.protocol!=="https:"?t:(n.pathname.endsWith("/")||(n.pathname+="/"),n.search="",n.hash="",new URL(`workflow-canvas/${e}`,n).pathname)}catch{return t}}async function $e(e,t={},n=12e4){let o=new AbortController,r=setTimeout(()=>o.abort(),n);try{let i;try{i=await fetch(Qp(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:t}),signal:o.signal,credentials:"same-origin"})}catch(l){throw o.signal.aborted?new Be("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Be(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${l instanceof Error?l.message:String(l)}`,"CONNECTION")}let s;try{s=await i.json()}catch{throw new Be(`HTTP ${i.status}`,"PARSE")}let a=s!==null&&typeof s=="object"?s:{};if(!i.ok||a.ok===!1){let l=a.error!==null&&typeof a.error=="object"?a.error:{},u=typeof l.message=="string"?l.message:`HTTP ${i.status}`,p=typeof l.code=="string"?l.code:void 0;throw new Be(u,p)}if(!("value"in a))throw new Be("\u54CD\u5E94\u7F3A\u5C11 value","PARSE");return a.value}finally{clearTimeout(r)}}async function Tx(e,t,n,o=6e5,r){let i=new AbortController,s=setTimeout(()=>i.abort(),o),a=()=>i.abort();r&&(r.aborted?i.abort():r.addEventListener("abort",a,{once:!0}));try{let l;try{l=await fetch(Qp(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:t}),signal:i.signal,credentials:"same-origin"})}catch(y){throw r?.aborted?new Be("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new Be("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Be(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${y instanceof Error?y.message:String(y)}`,"CONNECTION")}if(!l.ok){let y=`HTTP ${l.status}`,h;try{let w=await l.json();typeof w.error?.message=="string"&&(y=w.error.message),typeof w.error?.code=="string"&&(h=w.error.code)}catch{}throw new Be(y,h)}if(!(l.headers.get("content-type")??"").includes("ndjson")){let y="\u8FD0\u884C\u63A5\u53E3\u672A\u8FD4\u56DE\u4E8B\u4EF6\u6D41",h;try{let w=await l.json();typeof w.error?.message=="string"&&(y=w.error.message),typeof w.error?.code=="string"&&(h=w.error.code)}catch{}throw new Be(y,h??"PARSE")}if(!l.body)throw new Be("\u54CD\u5E94\u6CA1\u6709\u53EF\u8BFB\u6D41","PARSE");let p=l.body.getReader(),m=new TextDecoder,f="",g=y=>{let h=y.trim();if(h==="")return;let w;try{w=JSON.parse(h)}catch{throw new Be("\u4E8B\u4EF6\u6D41\u5305\u542B\u975E\u6CD5 JSON","PARSE")}if(w!==null&&typeof w=="object"&&w.type==="run-error"){let b=w.error;throw new Be(typeof b?.message=="string"?b.message:"\u8FD0\u884C\u5931\u8D25",typeof b?.code=="string"?b.code:"RUN_ERROR")}n(w)};for(;;){let{value:y,done:h}=await p.read();if(h)break;f+=m.decode(y,{stream:!0});let w=f.indexOf(`
`);for(;w>=0;){let b=f.slice(0,w);f=f.slice(w+1),g(b),w=f.indexOf(`
`)}}f+=m.decode(),f.trim()!==""&&g(f)}catch(l){throw r?.aborted?new Be("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new Be("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):l}finally{clearTimeout(s),r?.removeEventListener("abort",a)}}function Bs(e){try{let t=new Date(e);return Number.isNaN(t.getTime())?e:t.toDateString()===new Date().toDateString()?t.toLocaleTimeString():t.toLocaleString()}catch{return e}}function js(e){return!Number.isFinite(e)||e<0?"\u2014":e<1e3?`${Math.round(e)} ms`:`${(e/1e3).toFixed(e<1e4?2:1)} s`}function Jp(e){return e===null||!Number.isFinite(e)?"\u2014":`${(e*100).toFixed(1)}%`}function Fs(e){return new Intl.NumberFormat().format(Number.isFinite(e)?e:0)}function Gp(e){let n=(e.status==="success"?e.result?.output||e.input||"":e.error?.message??"").replace(/\s+/g," ").trim();return n.length>140?`${n.slice(0,140)}\u2026`:n}var Ax={start:"var(--dsw-alias-state-success-primary, #3aa675)",end:"var(--dsw-alias-state-idle-primary, #8b93a7)",answer:"var(--dsw-alias-state-success-primary, #3aa675)",llm:"var(--dsw-alias-button-info-fill, #4d7cff)","template-transform":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","if-else":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-assigner":"var(--dsw-alias-state-success-primary, #3aa675)",code:"var(--dsw-alias-button-info-fill, #4d7cff)",http:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)",agent:"var(--dsw-alias-button-info-fill, #4d7cff)","knowledge-retrieval":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)"},Ix={start:"START",end:"END",answer:"ANSWER",llm:"LLM","template-transform":"TPL","if-else":"IF","variable-assigner":"VAR",code:"CODE",http:"HTTP",agent:"AGENT","knowledge-retrieval":"KB"};function Ox(e,t,n){let o=`node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,r;return e==="start"?r={kind:e,title:n.start,input:n.input}:e==="llm"?r={kind:e,title:n.llm,promptMessages:[{role:"user",text:"{{input}}"}]}:e==="template-transform"?r={kind:e,title:n.template,template:"{{input}}"}:e==="if-else"?r={kind:e,title:n.ifElse,logic:"and",conditions:[{left:"{{input}}",operator:"contains",right:""}]}:e==="variable-assigner"?r={kind:e,title:n.assigner,assignments:[{name:"var1",value:"{{input}}"}]}:e==="code"?r={kind:e,title:n.code,language:"python",code:`def main(inputs):
    return {"text": inputs.get("input", "")}
`}:e==="http"?r={kind:e,title:n.http,method:"GET",url:"https://example.com",headers:[],body:"",timeoutMs:3e4}:e==="agent"?r={kind:e,title:n.agent,prompt:"{{input}}",systemPrompt:"",presetId:"",cwd:"",timeoutMs:18e4}:e==="answer"?r={kind:e,title:n.answer,answer:"{{input}}"}:e==="knowledge-retrieval"?r={kind:e,title:n.knowledge,knowledgeBaseId:"",query:"{{input}}",topK:3,scoreThreshold:0}:r={kind:e,title:n.end},{id:o,type:e,position:t,data:r}}function Dx(e){if(e.kind==="start")return e.input?.trim()||"\u2014";if(e.kind==="end")return"\u2014";if(e.kind==="answer")return e.answer?.trim()||"{{input}}";if(e.kind==="template-transform")return e.template?.trim()||"{{input}}";if(e.kind==="if-else"){let o=e.conditions??[],r=o[0],i=r?`${r.left} ${r.operator} ${r.right}`.trim():"";return`IF / ELSE \xB7 ${e.logic==="or"?"OR":"AND"}${o.length>1?` \xD7 ${o.length}`:""}${i?`
${i}`:""}`}if(e.kind==="variable-assigner"){let o=e.assignments??[];return o.length>0?o.map(r=>`${r.name} = ${r.value}`).join(`
`):"\u2014"}if(e.kind==="code"){let o=e.language==="javascript"?"JavaScript":"Python",r=(e.code??"").split(`
`).find(i=>i.trim()!=="")??"";return r?`${o} \xB7 ${r.trim()}`:o}if(e.kind==="http")return`${e.method??"GET"} ${e.url??""}`.trim();if(e.kind==="agent")return`Agent \xB7 ${e.presetId||"standard"}
${e.prompt?.trim()||"{{input}}"}`;if(e.kind==="llm"){let r=[...sc(e)].reverse().find(a=>a.role==="user"),i=r?r.editionType==="jinja2"?`Jinja2 \xB7 ${(r.jinja2Text??"").trim()||"\u2014"}`:r.text.trim()||"{{input}}":"{{input}}",s=e.provider&&e.model?`${e.provider} / ${e.model}`:"";return s?`${s}
${i}`:i}if(e.kind==="knowledge-retrieval")return`\u77E5\u8BC6\u68C0\u7D22${e.knowledgeBaseId?"":"\uFF08\u672A\u9009\u62E9\u77E5\u8BC6\u5E93\uFF09"}
${e.query?.trim()||"{{input}}"}
Top K ${e.topK??3}`;let t=e.provider&&e.model?`${e.provider} / ${e.model}`:"",n=e.prompt?.trim()||"{{input}}";return t?`${t}
${n}`:n}var Px=["string","number","integer","boolean","object","array","enum"];function Vr(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Rx(e){if(Array.isArray(e.enum))return"enum";let t=e.type;return t==="number"||t==="integer"||t==="boolean"||t==="object"||t==="array"?t:t==="enum"?"enum":"string"}function Us(e){return e.map(t=>typeof t=="string"?t:JSON.stringify(t)).join(", ")}function $x(e){return e.split(",").map(t=>t.trim()).filter(t=>t!=="").map(t=>{try{return JSON.parse(t)}catch{return t}})}function Lx(e){if(e.trim()==="")return{error:"empty"};let t;try{t=JSON.parse(e)}catch{return{error:"invalid"}}if(!Vr(t)||t.type!=="object")return{error:"invalid"};let n=t.properties===void 0?{}:t.properties;if(!Vr(n))return{error:"invalid"};let o=new Set(Array.isArray(t.required)?t.required.filter(i=>typeof i=="string"):[]),r=[];for(let[i,s]of Object.entries(n)){if(!Vr(s))return{error:"invalid"};let a=Rx(s);r.push({name:i,type:a,description:typeof s.description=="string"?s.description:"",required:o.has(i),enumText:a==="enum"&&Array.isArray(s.enum)?Us(s.enum):"",raw:s})}return{root:t,fields:r}}function Hx(e,t){let n={},o=[];for(let i of t)i.name!==""&&(n[i.name]=i.raw,i.required&&o.push(i.name));let r={...e,type:"object",properties:n,required:o};return JSON.stringify(r,null,2)}function Vx(e,t){let n={...e};return t==="enum"?(delete n.type,delete n.properties,delete n.items,n.enum=Array.isArray(n.enum)&&n.enum.length>0?n.enum:["value"],n):(delete n.enum,n.type=t,t==="object"?(Vr(n.properties)||(n.properties={}),delete n.items):t==="array"?(Vr(n.items)||(n.items={type:"string"}),delete n.properties):(delete n.properties,delete n.items),n)}function zx({field:e,allNames:t,index:n,onRename:o,onTypeChange:r,onRequiredChange:i,onDescriptionChange:s,onEnumChange:a,onRemove:l,t:u}){let[p,m]=(0,P.useState)(e.name),[f,g]=(0,P.useState)(e.description),[y,h]=(0,P.useState)(e.enumText);(0,P.useEffect)(()=>{m(e.name)},[e.name]),(0,P.useEffect)(()=>{g(e.description)},[e.description]),(0,P.useEffect)(()=>{h(e.enumText)},[e.enumText]);let w=()=>{let x=p.trim();if(x===e.name){m(e.name);return}if(x===""||t.some(S=>S===x)){m(e.name);return}o(n,x)},b=()=>{let x=f.trim();x!==e.description&&s(n,x)},N=()=>{let x=$x(y);if(x.length===0){h(e.enumText);return}Us(x)!==e.enumText&&a(n,x)},v=x=>S=>{S.key==="Enter"&&(S.preventDefault(),x())};return(0,c.jsxs)("div",{className:"wfc-schema-row",children:[(0,c.jsxs)("div",{className:"wfc-schema-row-main",children:[(0,c.jsx)("input",{value:p,onChange:x=>m(x.target.value),onBlur:w,onKeyDown:v(w),placeholder:u("inspector.schemaFieldName"),"aria-label":u("inspector.schemaFieldName"),spellCheck:!1}),(0,c.jsx)("select",{value:e.type,onChange:x=>r(n,x.target.value),"aria-label":u("inspector.schemaFieldType"),children:Px.map(x=>(0,c.jsx)("option",{value:x,children:x},x))}),(0,c.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-schema-remove",onClick:()=>l(n),title:u("inspector.schemaRemoveField"),children:u("inspector.schemaRemoveField")})]}),(0,c.jsxs)("div",{className:"wfc-schema-row-sub",children:[(0,c.jsxs)("label",{className:"wfc-schema-required",children:[(0,c.jsx)("input",{type:"checkbox",checked:e.required,onChange:x=>i(n,x.target.checked)}),(0,c.jsx)("span",{children:u("inspector.schemaFieldRequired")})]}),(0,c.jsx)("input",{className:"wfc-schema-desc",value:f,onChange:x=>g(x.target.value),onBlur:b,onKeyDown:v(b),placeholder:u("inspector.schemaFieldDescription"),"aria-label":u("inspector.schemaFieldDescription"),spellCheck:!1})]}),e.type==="enum"&&(0,c.jsx)("input",{className:"wfc-schema-enum",value:y,onChange:x=>h(x.target.value),onBlur:N,onKeyDown:v(N),placeholder:u("inspector.schemaFieldEnumValues"),"aria-label":u("inspector.schemaFieldEnumValues"),spellCheck:!1})]})}function Bx({schemaText:e,onChange:t,t:n}){let o=(0,P.useMemo)(()=>Lx(e),[e]);if(o.error==="empty")return(0,c.jsx)("p",{className:"wfc-schema-unsupported",children:n("inspector.schemaEmpty")});if(o.error!==void 0||!o.root||!o.fields)return(0,c.jsx)("p",{className:"wfc-schema-unsupported",children:n("inspector.schemaFieldsUnsupported")});let r=o.root,i=o.fields,s=i.map(h=>h.name),a=h=>{t(Hx(r,h))},l=()=>{let h=i.length+1,w=`field${h}`;for(;s.includes(w);)h+=1,w=`field${h}`;a([...i,{name:w,type:"string",description:"",required:!1,enumText:"",raw:{type:"string"}}])},u=(h,w)=>{a(i.map((b,N)=>N===h?{...b,name:w}:b))},p=(h,w)=>{a(i.map((b,N)=>{if(N!==h)return b;let v=Vx(b.raw,w);return{...b,type:w,raw:v,enumText:w==="enum"?Us(Array.isArray(v.enum)?v.enum:[]):""}}))},m=(h,w)=>{a(i.map((b,N)=>N===h?{...b,required:w}:b))},f=(h,w)=>{a(i.map((b,N)=>{if(N!==h)return b;let v={...b.raw};return w===""?delete v.description:v.description=w,{...b,description:w,raw:v}}))},g=(h,w)=>{a(i.map((b,N)=>{if(N!==h)return b;let v={...b.raw,enum:w};return{...b,raw:v,enumText:Us(w)}}))},y=h=>{a(i.filter((w,b)=>b!==h))};return(0,c.jsxs)("div",{className:"wfc-schema-editor",children:[i.map((h,w)=>(0,c.jsx)(zx,{field:h,allNames:s,index:w,onRename:u,onTypeChange:p,onRequiredChange:m,onDescriptionChange:f,onEnumChange:g,onRemove:y,t:n},h.name)),(0,c.jsx)("div",{className:"wfc-msg-add",children:(0,c.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:l,children:n("inspector.schemaAddField")})})]})}function Ks(e){if(e==="true")return{stroke:"var(--dsw-alias-state-success-primary, #3aa675)"};if(e==="false")return{stroke:"var(--dsw-alias-state-error-primary, #e5604d)"};if(e==="fail-branch")return{stroke:"var(--dsw-alias-state-warning-primary, #e59a3a)",strokeDasharray:"6 4"}}function qs(e,t,n,o){return{name:e,nodes:t.map(r=>({id:String(r.id),type:r.data.kind,position:{x:r.position?.x??0,y:r.position?.y??0},data:JSON.parse(JSON.stringify(r.data??{}))})),edges:n.map(r=>({id:String(r.id),source:String(r.source),target:String(r.target),sourceHandle:typeof r.sourceHandle=="string"?r.sourceHandle:null,targetHandle:typeof r.targetHandle=="string"?r.targetHandle:null})),environmentVariables:JSON.parse(JSON.stringify(o??[]))}}function Po(e){return JSON.stringify(e)}function gt({id:e,data:t,selected:n}){let o=t,i=(0,P.useContext)(Zp)[e],s=Ax[o.kind]??"var(--dsw-alias-state-idle-primary, #8b93a7)",a=Ix[o.kind]??"NODE",l=Dx(o);return(0,c.jsxs)("div",{className:`wfc-node wfc-node-${o.kind}${n?" is-selected":""}${i?` is-${i}`:""}`,style:{"--node-accent":s},children:[o.kind!=="start"&&(0,c.jsx)(Wt,{type:"target",position:oe.Left,id:"in",className:"wfc-handle"}),(0,c.jsxs)("div",{className:"wfc-node-head",children:[(0,c.jsx)("span",{className:"wfc-node-badge",children:a}),(0,c.jsx)("span",{className:"wfc-node-title",children:o.title}),i&&(0,c.jsx)("span",{className:`wfc-node-runmark is-${i}`,"aria-hidden":"true",children:i==="done"?"\u2713":i==="error"?"!":""})]}),(0,c.jsx)("div",{className:"wfc-node-body",children:l}),o.kind==="if-else"&&(0,c.jsxs)("div",{className:"wfc-branch-labels","aria-hidden":"true",children:[(0,c.jsx)("span",{className:"wfc-branch-label is-true",children:"true"}),(0,c.jsx)("span",{className:"wfc-branch-label is-false",children:"false"})]}),o.kind==="if-else"?(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(Wt,{type:"source",position:oe.Right,id:"true",className:"wfc-handle wfc-handle-true"}),(0,c.jsx)(Wt,{type:"source",position:oe.Right,id:"false",className:"wfc-handle wfc-handle-false"})]}):o.kind!=="end"&&o.kind!=="answer"?(0,c.jsx)(Wt,{type:"source",position:oe.Right,id:"out",className:"wfc-handle"}):null,o.errorStrategy==="fail-branch"&&o.kind!=="end"&&o.kind!=="answer"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(Wt,{type:"source",position:oe.Bottom,id:"fail-branch",className:"wfc-handle wfc-handle-error"}),(0,c.jsx)("span",{className:"wfc-fail-branch-label","aria-hidden":"true",children:"error"})]})]})}var em={start:gt,llm:gt,end:gt,answer:gt,"template-transform":gt,"if-else":gt,"variable-assigner":gt,code:gt,http:gt,agent:gt,"knowledge-retrieval":gt};function jx(e){let[t,n]=(0,P.useState)(0);return(0,P.useEffect)(()=>{if(!(!e||typeof e.subscribe!="function"))return e.subscribe(()=>n(o=>o+1))},[e]),t}function tm({locale:e}){let t=jx(e),n=(0,P.useCallback)(d=>{try{let k=e.bind(Hr)(d);if(typeof k=="string")return k}catch{}return d in cc?cc[d]:d},[e,t]),[o,r]=(0,P.useState)(""),[i,s]=(0,P.useState)([]),[a,l]=(0,P.useState)("default"),[u,p,m]=Tp([]),[f,g,y]=Ap([]),[h,w]=(0,P.useState)([]),[b,N]=(0,P.useState)(null),[v,x]=(0,P.useState)(!1),[S,E]=(0,P.useState)(null),[T,M]=(0,P.useState)(!1),[D,U]=(0,P.useState)(null),[H,q]=(0,P.useState)(null),[j,_]=(0,P.useState)([]),[A,O]=(0,P.useState)("fields"),[R,V]=(0,P.useState)(""),[z,Y]=(0,P.useState)(!1),[W,J]=(0,P.useState)(null),ae=(0,P.useRef)(b),[ee,re]=(0,P.useState)(null),[fe,G]=(0,P.useState)(null),[B,Z]=(0,P.useState)(null),[le,se]=(0,P.useState)(null),[te,ie]=(0,P.useState)([]),[de,pe]=(0,P.useState)(!1),[xe,Ve]=(0,P.useState)(!1),[wt,Ye]=(0,P.useState)(null),[We,nt]=(0,P.useState)(null),[Sn,Fe]=(0,P.useState)({}),[yt,Xe]=(0,P.useState)(!1),[st,ut]=(0,P.useState)(""),[Xt,Un]=(0,P.useState)(!1),[Nn,_n]=(0,P.useState)(null),[Ro,$o]=(0,P.useState)(!1),[De,Ys]=(0,P.useState)(null),[zr,Br]=(0,P.useState)(!1),[jr,Fr]=(0,P.useState)(null),[Lo,Ho]=(0,P.useState)(!1),[Yn,Ws]=(0,P.useState)([]),[Kr,qr]=(0,P.useState)(null),[Ce,Wn]=(0,P.useState)(null),[Ur,Yr]=(0,P.useState)(!1),[Xs,Vo]=(0,P.useState)(!1),[ze,dt]=(0,P.useState)(null),[Wr,Te]=(0,P.useState)(null),[zo,Xr]=(0,P.useState)(""),[Bo,Jr]=(0,P.useState)(""),[jo,Xn]=(0,P.useState)(""),[Jn,Gn]=(0,P.useState)(""),[Fo,Js]=(0,P.useState)(""),[Ko,Gs]=(0,P.useState)(3),[Rt,En]=(0,P.useState)(null),[qo,Gr]=(0,P.useState)([]),Zr=(0,P.useRef)(null),Qr=(0,P.useRef)(null),[Uo,Ae]=(0,P.useState)(""),{fitView:ei,screenToFlowPosition:Zn}=Lr(),ti=(0,P.useRef)(null),an=(0,P.useRef)(null),$t=(0,P.useRef)({past:[],future:[],current:null}),et=(0,P.useRef)(null),[,Cn]=(0,P.useState)(0),Je=(0,P.useCallback)(d=>{let k=d.app?.name||"\u65B0\u5DE5\u4F5C\u6D41";r(k);let C=(d.workflow?.graph?.nodes??[]).map(K=>({id:K.id,type:K.type,position:K.position,data:{...K.data}})),I=(d.workflow?.graph?.edges??[]).map(K=>({id:K.id,source:K.source,target:K.target,sourceHandle:K.sourceHandle??"out",targetHandle:K.targetHandle??"in",...Ks(K.sourceHandle)?{style:Ks(K.sourceHandle)}:{}})),X=JSON.parse(JSON.stringify(d.workflow?.environmentVariables??[]));p(C),g(I),w(X),et.current!==null&&(window.clearTimeout(et.current),et.current=null),$t.current={past:[],future:[],current:qs(k,C,I,X)},Cn(K=>K+1),N(null),Z(null),se(null),pe(!1),Ye(null),nt(null),Fe({}),G(null),window.setTimeout(()=>{try{ei({padding:.25,duration:200})}catch{}},80)},[ei,g,p]);(0,P.useEffect)(()=>{let d=!0;return E("load"),Ae(n("status.loading")),$e("bootstrap",{},6e4).then(k=>{if(!d)return;Je(k.workflow);let C=k.apps??[{id:k.activeId??k.appId??"default",name:k.workflow.app?.name||"\u65B0\u5DE5\u4F5C\u6D41",createdAt:null,updatedAt:k.savedAt}];s(C),l(k.activeId??k.appId??C[0]?.id??"default"),U(k.savedAt),q(k.model),_(k.models??[]),re(k.warning??null),M(!1),x(!0),Ae("")}).catch(k=>{d&&(Je(qp()),s([{id:"default",name:n("toolbar.untitled"),createdAt:null,updatedAt:null}]),l("default"),_([]),x(!0),G(k instanceof Error?k.message:String(k)),Ae(""))}).finally(()=>{d&&E(null)}),()=>{d=!1}},[]);let Se=(0,P.useCallback)(()=>M(!0),[]),Zs=(0,P.useCallback)(d=>{m(d),d.some(k=>k?.type==="position"||k?.type==="add"||k?.type==="remove"||k?.type==="replace")&&Se()},[Se,m]),Qs=(0,P.useCallback)(d=>{y(d),d.some(k=>k?.type==="add"||k?.type==="remove"||k?.type==="replace")&&Se()},[Se,y]),ea=(0,P.useCallback)(d=>{let k=Ks(d.sourceHandle);g(C=>oc({...d,id:`edge_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,sourceHandle:d.sourceHandle??"out",targetHandle:d.targetHandle??"in",...k?{style:k}:{}},C)),Se()},[Se,g]),Mn=(0,P.useCallback)((d,k)=>{let C=Ox(d,k,{start:n("palette.start"),llm:n("palette.llm"),end:n("palette.end"),answer:n("palette.answer"),template:n("palette.template"),ifElse:n("palette.ifElse"),assigner:n("palette.assigner"),code:n("palette.code"),http:n("palette.http"),agent:n("palette.agent"),knowledge:n("palette.knowledge"),input:n("run.defaultInput")});p(I=>[...I,C]),N(C.id),Se()},[Se,p,n]),ta=(0,P.useCallback)(d=>{d.preventDefault();let k=d.dataTransfer.getData(Up);if(!Hp.includes(k))return;let C=Zn({x:d.clientX,y:d.clientY});Mn(k,{x:C.x-100,y:C.y-36})},[Mn,Zn]),Yo=(0,P.useCallback)(d=>{let C=document.querySelector(".wfc-canvas")?.getBoundingClientRect(),I=C?Zn({x:C.left+C.width/2,y:C.top+C.height/2}):{x:240,y:200};Mn(d,{x:I.x-110+Math.round((Math.random()-.5)*40),y:I.y-40+Math.round((Math.random()-.5)*30)})},[Mn,Zn]),na=(0,P.useCallback)(d=>{d.preventDefault(),d.dataTransfer.dropEffect="move"},[]),Ue=(0,P.useMemo)(()=>b===null?null:u.find(d=>d.id===b)??null,[u,b]),F=Ue?Ue.data:null,bt=F?.kind==="llm"&&F.modelSelector?.[0]==="env"?h.find(d=>d.name===F.modelSelector[1]):void 0,oa=(0,P.useCallback)(async d=>{try{await navigator.clipboard.writeText(d),Ae(`${n("inspector.copied")}${d}`)}catch{G(n("inspector.copyFailed"))}},[n]),Qn=(0,P.useMemo)(()=>{if(!F)return[];if(!["llm","template-transform","if-else","variable-assigner","http","agent","answer","knowledge-retrieval"].includes(F.kind))return[];let k=[{ref:"{{input}}",label:n("inspector.varInput")}];for(let C of u){if(C.id===b)continue;let I=C.data;if(I.kind==="end"||I.kind==="answer")continue;let X=I.title||String(C.id);if(k.push({ref:`{{#nodes.${C.id}.text#}}`,label:`${X} \xB7 text`}),I.kind==="start"&&k.push({ref:`{{#nodes.${C.id}.input#}}`,label:`${X} \xB7 input`}),I.kind==="if-else"&&k.push({ref:`{{#nodes.${C.id}.result#}}`,label:`${X} \xB7 result`}),I.kind==="http"&&k.push({ref:`{{#nodes.${C.id}.status#}}`,label:`${X} \xB7 status`}),I.kind==="llm"&&k.push({ref:`{{#nodes.${C.id}.reasoning_content#}}`,label:`${X} \xB7 reasoning_content`}),I.kind==="llm"&&I.structuredOutputEnabled===!0){k.push({ref:`{{#nodes.${C.id}.structured_output#}}`,label:`${X} \xB7 structured_output`});for(let K of Kp(I.structuredOutputSchema))k.push({ref:`{{#nodes.${C.id}.structured_output.${K}#}}`,label:`${X} \xB7 structured_output.${K}`})}if(Wp.includes(I.kind)&&I.errorStrategy&&(k.push({ref:`{{#nodes.${C.id}.error_type#}}`,label:`${X} \xB7 error_type`}),k.push({ref:`{{#nodes.${C.id}.error_message#}}`,label:`${X} \xB7 error_message`})),I.kind==="knowledge-retrieval"&&(k.push({ref:`{{#nodes.${C.id}.count#}}`,label:`${X} \xB7 count`}),k.push({ref:`{{#nodes.${C.id}.sources#}}`,label:`${X} \xB7 sources`})),I.kind==="variable-assigner")for(let K of I.assignments??[])k.push({ref:`{{#vars.${K.name}#}}`,label:`${n("inspector.varPrefix")} ${K.name}`})}return k},[u,F,b,n]),uc=le?[...le.nodes].reverse().find(d=>d.status==="running")??null:null,dc=le?le.nodes.map(d=>le.tokens[d.nodeId]??"").join(""):"",fc=le?le.nodes.map(d=>le.reasoning[d.nodeId]??"").join(""):"",pc=()=>{if(!F)return null;let d=F.provider&&F.model?`${F.provider}\0${F.model}`:"",k=new Map;for(let I of j){let X=k.get(I.provider)??[];X.push(I),k.set(I.provider,X)}let C=j.some(I=>I.provider===F.provider&&I.model===F.model);return(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.model")}),(0,c.jsxs)("select",{value:d,onChange:I=>{let X=I.target.value;if(X===""){me({provider:void 0,model:void 0});return}let[K,...ue]=X.split("\0");me({provider:K,model:ue.join("\0")})},children:[(0,c.jsx)("option",{value:"",children:n("inspector.modelDefaultOption")}),F.provider&&F.model&&!C&&(0,c.jsxs)("option",{value:d,children:[F.provider," / ",F.model]}),Array.from(k.entries()).map(([I,X])=>(0,c.jsx)("optgroup",{label:I,children:X.map(K=>(0,c.jsx)("option",{value:`${K.provider}\0${K.model}`,children:K.name&&K.name!==K.model?`${K.name} (${K.model})`:K.model},`${K.provider}\0${K.model}`))},I))]}),(0,c.jsx)("small",{children:n("inspector.modelOverrideHint")})]})},me=(0,P.useCallback)(d=>{b!==null&&(p(k=>k.map(C=>C.id===b?{...C,data:{...C.data,...d}}:C)),Se())},[Se,b,p]),om=(0,P.useCallback)(d=>{me({promptMessages:d,systemPrompt:void 0,prompt:void 0})},[me]),ra=(0,P.useCallback)(()=>{Un(!0),_n(d=>d!==null&&h.some(k=>k.id===d)?d:h[0]?.id??null)},[h]),mc=(0,P.useCallback)(()=>{Un(!1),_n(null)},[]),rm=(0,P.useCallback)((d,k)=>{w(C=>C.map(I=>I.id===d?{...I,...k}:I)),Se()},[Se]),hc=(0,P.useCallback)((d,k)=>{w(C=>C.map(I=>I.id!==d?I:{...I,value:{...k(I.value),mode:"chat"}})),Se()},[Se]),ia=(d,k)=>{hc(d,C=>{let I={...C.completionParams??{},...k};for(let X of Object.keys(I))I[X]===void 0&&delete I[X];return{...C,completionParams:Object.keys(I).length>0?I:void 0}})},im=(0,P.useCallback)(()=>{let d=H?{provider:H.provider,model:H.model}:j[0]?{provider:j[0].provider,model:j[0].model}:{provider:"",model:""},k=new Set(h.map(I=>I.name)),C={id:`env-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,name:zs("MODEL_VAR",k),valueType:"llm",value:{provider:d.provider,model:d.model,mode:"chat"}};w(I=>[...I,C]),_n(C.id),Se()},[h,Se,H,j]),sm=(0,P.useCallback)(d=>{let k=h.find(C=>C.id===d);k&&(w(C=>C.filter(I=>I.id!==d)),p(C=>C.map(I=>{let X=I.data;return X.kind==="llm"&&X.modelSelector?.[0]==="env"&&X.modelSelector[1]===k.name?{...I,data:{...I.data,modelSelector:void 0}}:I})),_n(C=>C===d?h.find(I=>I.id!==d)?.id??null:C),Se())},[h,Se,p]),am=(0,P.useCallback)((d,k)=>{let C=h.find(K=>K.id===d);if(!C)return;let I=new Set(h.filter(K=>K.id!==d).map(K=>K.name)),X=zs(k,I,C.name);X!==C.name&&(w(K=>K.map(ue=>ue.id===d?{...ue,name:X}:ue)),p(K=>K.map(ue=>{let Q=ue.data;return Q.kind==="llm"&&Q.modelSelector?.[0]==="env"&&Q.modelSelector[1]===C.name?{...ue,data:{...ue.data,modelSelector:["env",X]}}:ue})),Se())},[h,Se,p]),lm=()=>{if(!F||F.kind!=="llm")return null;let d=F.modelSelector?.[0]==="env",k=F.modelSelector?.[1]??"",C=bt;return(0,c.jsxs)("div",{className:"wfc-model-source",children:[(0,c.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,c.jsx)("input",{type:"checkbox",checked:d,onChange:I=>{if(I.target.checked){let X=h[0];if(!X){ra();return}me({modelSelector:["env",X.name]})}else me({modelSelector:void 0})}}),(0,c.jsx)("span",{children:n("inspector.modelVariableMode")})]}),d?(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.modelVariable")}),(0,c.jsxs)("select",{value:k,onChange:I=>{let X=I.target.value;me({modelSelector:X===""?void 0:["env",X]})},children:[k!==""&&!C&&(0,c.jsxs)("option",{value:k,children:[n("inspector.modelVariableMissingOption"),": ",k]}),h.map(I=>(0,c.jsxs)("option",{value:I.name,children:[I.name," \xB7 ",I.value.provider," / ",I.value.model]},I.id))]})]}),C?(0,c.jsxs)("p",{className:"wfc-inspector-hint",children:[n("inspector.modelVariableBound")," ",(0,c.jsxs)("code",{children:[C.value.provider," / ",C.value.model]}),C.value.completionParams?` \xB7 ${n("inspector.modelVariableParamsOverride")}`:""]}):(0,c.jsx)("p",{className:"wfc-schema-error",children:n("inspector.modelVariableMissingHint")}),(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.modelVariableHint")}),(0,c.jsx)("div",{className:"wfc-msg-add",children:(0,c.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:ra,children:n("inspector.manageModelVariables")})})]}):pc()]})},cm=d=>n(d==="system"?"inspector.roleSystem":d==="assistant"?"inspector.roleAssistant":"inspector.roleUser"),um=()=>{if(!F||F.kind!=="llm")return null;let d=sc(F),k=F.jinja2Variables??[],C=d.some(he=>he.editionType==="jinja2"),I=he=>om(he),X=he=>{me({jinja2Variables:he.length>0?he:void 0})},K=he=>{I([...d,{role:he,text:""}])},ue=(he,Me)=>{I(d.map((_e,Ke)=>Ke===he?{..._e,...Me}:_e))},Q=he=>{d.length<=1||I(d.filter((Me,_e)=>_e!==he))},ge=(he,Me)=>{let _e=he+Me;if(_e<0||_e>=d.length)return;let Ke=[...d],[Jo]=Ke.splice(he,1);Ke.splice(_e,0,Jo),I(Ke)},ce=()=>{let he=new Set(k.map(Me=>Me.name));X([...k,{name:zs("var",he,"var"),value:"{{input}}"}])},Le=(he,Me)=>{X(k.map((_e,Ke)=>Ke===he?{..._e,value:Me}:_e))},Ee=he=>{X(k.filter((Me,_e)=>_e!==he))},Tn=(he,Me)=>{let _e=k[he];if(!_e)return;let Ke=new Set(k.filter((xt,ca)=>ca!==he).map(xt=>xt.name)),Jo=zs(Me,Ke,_e.name);Jo!==_e.name&&me({promptMessages:d.map(xt=>xt.editionType!=="jinja2"||xt.jinja2Text===void 0?xt:{...xt,jinja2Text:Cx(xt.jinja2Text,_e.name,Jo)}),jinja2Variables:k.map((xt,ca)=>ca===he?{...xt,name:Jo}:xt),systemPrompt:void 0,prompt:void 0})};return(0,c.jsxs)("div",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.promptMessages")}),(0,c.jsx)("div",{className:"wfc-msg-list",children:d.map((he,Me)=>{let _e=he.editionType==="jinja2";return(0,c.jsxs)("div",{className:"wfc-msg",children:[(0,c.jsxs)("div",{className:"wfc-msg-head",children:[(0,c.jsx)("select",{className:"wfc-msg-role",value:he.role,"aria-label":n("inspector.messageRole"),onChange:Ke=>ue(Me,{role:Ke.target.value}),children:zp.map(Ke=>(0,c.jsx)("option",{value:Ke,children:cm(Ke)},Ke))}),(0,c.jsx)("button",{type:"button",className:`wfc-btn is-ghost wfc-msg-mode${_e?" is-active":""}`,"aria-pressed":_e,title:n("inspector.jinja2ToggleTitle"),onClick:()=>ue(Me,_e?{editionType:"text"}:{editionType:"jinja2",jinja2Text:he.jinja2Text??he.text}),children:n("inspector.jinja2")}),(0,c.jsxs)("span",{className:"wfc-msg-actions",children:[(0,c.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>ge(Me,-1),disabled:Me===0,"aria-label":n("inspector.moveMessageUp"),title:n("inspector.moveMessageUp"),children:"\u2191"}),(0,c.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>ge(Me,1),disabled:Me===d.length-1,"aria-label":n("inspector.moveMessageDown"),title:n("inspector.moveMessageDown"),children:"\u2193"}),(0,c.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>Q(Me),disabled:d.length<=1,title:n("inspector.removeMessage"),children:n("inspector.removeMessage")})]})]}),(0,c.jsx)("textarea",{value:_e?he.jinja2Text??"":he.text,onChange:Ke=>ue(Me,_e?{jinja2Text:Ke.target.value}:{text:Ke.target.value}),rows:he.role==="system"?3:4,placeholder:_e?n("inspector.jinja2Placeholder"):he.role==="assistant"?n("inspector.roleAssistant"):"{{input}}",spellCheck:!1})]},Me)})}),(0,c.jsxs)("div",{className:"wfc-msg-add",children:[(0,c.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>K("system"),children:n("inspector.addSystem")}),(0,c.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>K("user"),children:n("inspector.addUser")}),(0,c.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>K("assistant"),children:n("inspector.addAssistant")})]}),(0,c.jsx)("small",{children:n("inspector.promptMessagesHint")}),C&&(0,c.jsxs)("div",{className:"wfc-jinja2",children:[(0,c.jsxs)("div",{className:"wfc-jinja2-head",children:[(0,c.jsx)("strong",{children:n("inspector.jinja2Vars")}),(0,c.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:ce,children:n("inspector.jinja2AddVar")})]}),(0,c.jsx)("small",{children:n("inspector.jinja2ModeHint")}),(0,c.jsx)("small",{children:n("inspector.jinja2VarsHint")}),k.length===0?(0,c.jsx)("div",{className:"wfc-jinja2-empty",children:n("inspector.jinja2NoVars")}):k.map((he,Me)=>(0,c.jsxs)("div",{className:"wfc-jinja2-row",children:[(0,c.jsx)("input",{value:he.name,onChange:_e=>Tn(Me,_e.target.value),placeholder:n("inspector.jinja2VarNamePlaceholder"),"aria-label":n("inspector.jinja2VarName"),spellCheck:!1}),(0,c.jsx)("input",{value:he.value,onChange:_e=>Le(Me,_e.target.value),placeholder:n("inspector.jinja2VarValuePlaceholder"),"aria-label":n("inspector.jinja2VarValue"),spellCheck:!1}),(0,c.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-jinja2-remove",onClick:()=>Ee(Me),title:n("inspector.jinja2RemoveVar"),children:n("inspector.jinja2RemoveVar")})]},Me))]})]})},dm=async()=>{if(!F||F.kind!=="llm"||b===null)return;let d=R.trim();if(d===""){J(n("inspector.schemaAiDescriptionRequired"));return}let k=b,C=F,I=C.modelSelector?.[0]==="env"?C.modelSelector[1]:void 0,X=I?h.find(Ee=>Ee.name===I):void 0;if(I&&!X){J(n("inspector.modelVariableMissingHint"));return}let K=X?.value.completionParams,ue=X?.value.provider??C.provider,Q=X?.value.model??C.model,ge=K?K.reasoningEffort:C.reasoningEffort,ce=K?K.temperature:C.temperature,Le=K?K.maxTokens:C.maxTokens;Y(!0),J(null);try{let Ee=await $e("generate-schema",{description:d,...ue?{provider:ue}:{},...Q?{model:Q}:{},...ge?{reasoningEffort:ge}:{},...typeof ce=="number"?{temperature:ce}:{},...typeof Le=="number"?{maxTokens:Le}:{}},18e4);if(typeof Ee.schema!="string"||Ee.schema.trim()==="")throw new Be("AI \u672A\u8FD4\u56DE JSON Schema","LLM_SCHEMA_GENERATION_FAILED");p(Tn=>Tn.map(he=>he.id===k?{...he,data:{...he.data,structuredOutputSchema:Ee.schema}}:he)),Se(),ae.current===k&&(O("json"),J(null))}catch(Ee){ae.current===k&&J(ye(Ee))}finally{ae.current===k&&Y(!1)}},fm=()=>{if(!F||F.kind!=="llm")return null;let d=F.structuredOutputEnabled===!0,k=F.structuredOutputSchema??"",C=null;if(k.trim()==="")C=n("inspector.schemaEmpty");else try{let I=JSON.parse(k);(I===null||typeof I!="object"||Array.isArray(I))&&(C=n("inspector.schemaMustObject"))}catch(I){C=`${n("inspector.schemaInvalidPrefix")}${I instanceof Error?I.message:String(I)}`}return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,c.jsx)("input",{type:"checkbox",checked:d,onChange:I=>{let X=I.target.checked;me({structuredOutputEnabled:X?!0:void 0,...X&&k.trim()===""?{structuredOutputSchema:Yp}:{}}),X&&O("fields")}}),(0,c.jsx)("span",{children:n("inspector.structuredOutput")})]}),(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.structuredOutputHint")}),d&&(0,c.jsxs)("div",{className:"wfc-field",children:[(0,c.jsxs)("div",{className:"wfc-schema-tabs",role:"tablist","aria-label":n("inspector.structuredOutput"),children:[(0,c.jsx)("button",{type:"button",role:"tab","aria-selected":A==="fields",className:`wfc-btn is-ghost ${A==="fields"?"is-active":""}`,onClick:()=>O("fields"),children:n("inspector.schemaFields")}),(0,c.jsx)("button",{type:"button",role:"tab","aria-selected":A==="json",className:`wfc-btn is-ghost ${A==="json"?"is-active":""}`,onClick:()=>O("json"),children:n("inspector.schemaJson")}),(0,c.jsx)("button",{type:"button",role:"tab","aria-selected":A==="ai",className:`wfc-btn is-ghost ${A==="ai"?"is-active":""}`,onClick:()=>O("ai"),children:n("inspector.schemaAi")})]}),A==="fields"?(0,c.jsx)(Bx,{schemaText:k,onChange:I=>me({structuredOutputSchema:I}),t:n}):A==="json"?(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("textarea",{className:"wfc-code-input",value:k,onChange:I=>me({structuredOutputSchema:I.target.value}),rows:12,spellCheck:!1,placeholder:Yp}),C!==null&&(0,c.jsx)("p",{className:"wfc-schema-error",children:C})]}):(0,c.jsxs)("div",{className:"wfc-schema-ai",children:[(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.schemaAiHint")}),(0,c.jsx)("textarea",{value:R,onChange:I=>V(I.target.value),rows:4,placeholder:n("inspector.schemaAiPlaceholder"),"aria-label":n("inspector.schemaAiDescription")}),W!==null&&(0,c.jsx)("p",{className:"wfc-schema-error",children:W}),(0,c.jsx)("div",{className:"wfc-msg-add",children:(0,c.jsx)("button",{type:"button",className:"wfc-btn",disabled:z||R.trim()==="",onClick:()=>{dm()},children:n(z?"inspector.schemaAiGenerating":"inspector.schemaAiGenerate")})}),(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.schemaAiResultHint")})]}),(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.structuredOutputResultHint")})]})]})},pm=d=>{if(!F||b===null)return;let k=()=>{g(C=>C.filter(I=>!(I.source===b&&I.sourceHandle==="fail-branch")))};if(d==="none"){k(),me({errorStrategy:void 0,defaultValues:void 0});return}if(d==="default-value"){k();let C=F.defaultValues,I=C&&C.length>0?C:ac(F.kind);me({errorStrategy:"default-value",defaultValues:I});return}me({errorStrategy:"fail-branch",defaultValues:void 0})},Wo=d=>{if(!F)return;let k=F.retryConfig??{enabled:!1,maxRetries:Pt.maxRetries,retryIntervalMs:Pt.retryIntervalMs};me({retryConfig:{...k,...d}})},mm=()=>{if(!F||!Wp.includes(F.kind))return null;let d=F.retryConfig,k=d?.enabled===!0,C=d?.exponentialBackoff,I=F.errorStrategy??"none",X=F.defaultValues,K=X&&X.length>0?X:I==="default-value"?ac(F.kind):[],ue=ce=>me({defaultValues:ce}),Q=(ce,Le)=>{ue(K.map((Ee,Tn)=>Tn===ce?{...Ee,...Le}:Ee))},ge=ce=>{Wo({exponentialBackoff:{enabled:C?.enabled??!0,multiplier:C?.multiplier??Pt.backoffMultiplier,maxIntervalMs:C?.maxIntervalMs??Pt.backoffMaxIntervalMs,...ce}})};return(0,c.jsxs)("div",{className:"wfc-error-editor",children:[(0,c.jsx)("div",{className:"wfc-error-title",children:n("inspector.errorHandling")}),(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.retryHint")}),(0,c.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,c.jsx)("input",{type:"checkbox",checked:k,onChange:ce=>{let Le=ce.target.checked;Wo(Le?{enabled:!0,maxRetries:d?.maxRetries??Pt.maxRetries,retryIntervalMs:d?.retryIntervalMs??Pt.retryIntervalMs,...C?{exponentialBackoff:C}:{}}:{enabled:!1})}}),(0,c.jsx)("span",{children:n("inspector.retryOnFailure")})]}),k&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("div",{className:"wfc-error-grid",children:[(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.retryMax")}),(0,c.jsx)("input",{type:"number",min:1,max:10,step:1,value:d?.maxRetries??Pt.maxRetries,onChange:ce=>Wo({maxRetries:Vs(ce.target.value,1,10,d?.maxRetries??Pt.maxRetries)})})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.retryInterval")}),(0,c.jsx)("input",{type:"number",min:100,max:5e3,step:100,value:d?.retryIntervalMs??Pt.retryIntervalMs,onChange:ce=>Wo({retryIntervalMs:Vs(ce.target.value,100,5e3,d?.retryIntervalMs??Pt.retryIntervalMs)})})]})]}),(0,c.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,c.jsx)("input",{type:"checkbox",checked:C?.enabled===!0,onChange:ce=>ge({enabled:ce.target.checked})}),(0,c.jsx)("span",{children:n("inspector.retryBackoff")})]}),(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.retryBackoffHint")}),C?.enabled===!0&&(0,c.jsxs)("div",{className:"wfc-error-grid",children:[(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.retryMultiplier")}),(0,c.jsx)("input",{type:"number",min:1,max:10,step:.1,value:C.multiplier,onChange:ce=>ge({multiplier:Xp(ce.target.value,1,10,C.multiplier)})})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.retryMaxInterval")}),(0,c.jsx)("input",{type:"number",min:100,max:6e5,step:100,value:C.maxIntervalMs,onChange:ce=>ge({maxIntervalMs:Vs(ce.target.value,100,6e5,C.maxIntervalMs)})})]})]})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.errorStrategy")}),(0,c.jsxs)("select",{value:I,onChange:ce=>pm(ce.target.value),children:[(0,c.jsx)("option",{value:"none",children:n("inspector.errorStrategyNone")}),(0,c.jsx)("option",{value:"default-value",children:n("inspector.errorStrategyDefault")}),(0,c.jsx)("option",{value:"fail-branch",children:n("inspector.errorStrategyFailBranch")})]})]}),(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.errorHandlingHint")}),I==="fail-branch"&&(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.failBranchHint")}),I==="default-value"&&(0,c.jsxs)("div",{className:"wfc-error-defaults",children:[(0,c.jsx)("div",{className:"wfc-error-subtitle",children:n("inspector.defaultValues")}),(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.defaultValuesHint")}),K.map((ce,Le)=>(0,c.jsxs)("div",{className:"wfc-error-default-row",children:[F.kind==="code"?(0,c.jsx)("input",{value:ce.key,placeholder:n("inspector.defaultValueKeyPlaceholder"),"aria-label":n("inspector.defaultValueKey"),onChange:Ee=>Q(Le,{key:Ee.target.value.slice(0,80)})}):(0,c.jsx)("span",{className:"wfc-error-default-key",children:ce.key}),F.kind==="code"?(0,c.jsx)("select",{value:ce.type,"aria-label":n("inspector.defaultValueType"),onChange:Ee=>Q(Le,{type:Ee.target.value}),children:Nx.map(Ee=>(0,c.jsx)("option",{value:Ee,children:Ee},Ee))}):(0,c.jsx)("span",{className:"wfc-error-default-type",children:ce.type}),(0,c.jsx)("input",{value:ce.value,"aria-label":`${n("inspector.defaultValueValue")} ${ce.key}`,onChange:Ee=>Q(Le,{value:Ee.target.value.slice(0,2e4)})}),F.kind==="code"&&(0,c.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-error-default-remove",onClick:()=>ue(K.filter((Ee,Tn)=>Tn!==Le)),children:n("inspector.defaultValueRemove")})]},`${ce.key}-${Le}`)),F.kind==="code"&&(0,c.jsx)("div",{className:"wfc-msg-add",children:(0,c.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>ue([...K,{key:"",type:"string",value:""}]),children:n("inspector.defaultValueAdd")})}),(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.defaultValueErrorsHint")})]})]})},hm=()=>{if(!Xt)return null;let d=Nn!==null&&h.some(K=>K.id===Nn)?Nn:h[0]?.id??null,k=d!==null?h.find(K=>K.id===d)??null:null,C=k&&k.value.provider&&k.value.model?`${k.value.provider}\0${k.value.model}`:"",I=new Map;for(let K of j){let ue=I.get(K.provider)??[];ue.push(K),I.set(K.provider,ue)}let X=k?j.some(K=>K.provider===k.value.provider&&K.model===k.value.model):!1;return(0,c.jsx)("div",{className:"wfc-monitor-backdrop wfc-env-backdrop",role:"presentation",onClick:mc,children:(0,c.jsxs)("div",{className:"wfc-monitor wfc-env-modal",role:"dialog","aria-modal":"true","aria-label":n("env.title"),onClick:K=>K.stopPropagation(),children:[(0,c.jsxs)("div",{className:"wfc-monitor-head",children:[(0,c.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,c.jsx)("strong",{children:n("env.title")}),(0,c.jsx)("span",{children:n("env.subtitle")})]}),(0,c.jsx)("span",{className:"wfc-monitor-head-actions",children:(0,c.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:mc,children:n("env.close")})})]}),(0,c.jsxs)("div",{className:"wfc-env-body",children:[(0,c.jsxs)("aside",{className:"wfc-env-list",children:[h.length===0?(0,c.jsx)("div",{className:"wfc-run-empty",children:n("env.empty")}):h.map(K=>(0,c.jsxs)("button",{type:"button",className:`wfc-env-item${d===K.id?" is-active":""}`,onClick:()=>_n(K.id),children:[(0,c.jsx)("strong",{children:K.name}),(0,c.jsxs)("small",{children:[K.value.provider," / ",K.value.model]})]},K.id)),(0,c.jsx)("button",{type:"button",className:"wfc-btn",onClick:im,children:n("env.new")})]}),(0,c.jsx)("div",{className:"wfc-env-form",children:k?(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("env.name")}),(0,c.jsx)("input",{value:k.name,onChange:K=>am(k.id,K.target.value),placeholder:n("env.namePlaceholder"),spellCheck:!1}),(0,c.jsx)("small",{children:n("env.nameHint")})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("env.model")}),(0,c.jsxs)("select",{value:C,onChange:K=>{let ue=K.target.value;if(ue==="")return;let[Q,...ge]=ue.split("\0");hc(k.id,ce=>({...ce,provider:Q,model:ge.join("\0")}))},children:[C===""&&(0,c.jsx)("option",{value:"",children:n("env.modelPlaceholder")}),k.value.provider&&k.value.model&&!X&&(0,c.jsxs)("option",{value:C,children:[k.value.provider," / ",k.value.model]}),Array.from(I.entries()).map(([K,ue])=>(0,c.jsx)("optgroup",{label:K,children:ue.map(Q=>(0,c.jsx)("option",{value:`${Q.provider}\0${Q.model}`,children:Q.name&&Q.name!==Q.model?`${Q.name} (${Q.model})`:Q.model},`${Q.provider}\0${Q.model}`))},K))]}),C===""&&(0,c.jsx)("small",{className:"wfc-schema-error",children:n("env.modelMissing")})]}),(0,c.jsxs)("div",{className:"wfc-error-grid",children:[(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("env.temperature")}),(0,c.jsx)("input",{type:"number",min:0,max:2,step:.1,value:k.value.completionParams?.temperature??"",onChange:K=>{let ue=K.target.value;ia(k.id,{temperature:ue===""?void 0:Xp(ue,0,2,k.value.completionParams?.temperature??0)})},placeholder:"\u2014"})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("env.maxTokens")}),(0,c.jsx)("input",{type:"number",min:1,step:1,value:k.value.completionParams?.maxTokens??"",onChange:K=>{let ue=K.target.value;ia(k.id,{maxTokens:ue===""?void 0:Vs(ue,1,1e6,k.value.completionParams?.maxTokens??1)})},placeholder:"\u2014"})]})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("env.reasoningEffort")}),(0,c.jsx)("input",{value:k.value.completionParams?.reasoningEffort??"",onChange:K=>{let ue=K.target.value;ia(k.id,{reasoningEffort:ue.trim()===""?void 0:ue.slice(0,100)})},placeholder:"off / low / high / max",spellCheck:!1})]}),(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("env.completionHint")}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("env.description")}),(0,c.jsx)("input",{value:k.description??"",onChange:K=>rm(k.id,{description:K.target.value.slice(0,500)}),maxLength:500})]}),(0,c.jsxs)("div",{className:"wfc-env-danger-row",children:[(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("env.deleteHint")}),(0,c.jsx)("button",{type:"button",className:"wfc-btn is-danger",onClick:()=>sm(k.id),children:n("env.delete")})]})]}):(0,c.jsx)("div",{className:"wfc-run-empty",children:n("env.empty")})})]})]})})},Xo=(0,P.useCallback)(d=>{b!==null&&(p(k=>k.map(C=>{if(C.id!==b)return C;let I=C.data;return{...C,data:{...C.data,conditions:d([...I.conditions??[]])}}})),Se())},[Se,b,p]),ni=(0,P.useCallback)(d=>{b!==null&&(p(k=>k.map(C=>{if(C.id!==b)return C;let I=C.data;return{...C,data:{...C.data,assignments:d([...I.assignments??[]])}}})),Se())},[Se,b,p]),oi=(0,P.useCallback)(d=>{b!==null&&(p(k=>k.map(C=>{if(C.id!==b)return C;let I=C.data;return{...C,data:{...C.data,headers:d([...I.headers??[]])}}})),Se())},[Se,b,p]),gm=(0,P.useCallback)(()=>{b!==null&&(p(d=>d.filter(k=>k.id!==b)),g(d=>d.filter(k=>k.source!==b&&k.target!==b)),N(null),Se())},[Se,b,g,p]),eo=(0,P.useCallback)(()=>({version:"0.2.0",kind:"app",app:{mode:"workflow",name:o.trim()||"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:u.map(d=>({id:String(d.id),type:d.data.kind,position:{x:d.position?.x??0,y:d.position?.y??0},data:{...d.data}})),edges:f.map(d=>({id:String(d.id),source:String(d.source),target:String(d.target),sourceHandle:typeof d.sourceHandle=="string"?d.sourceHandle:null,targetHandle:typeof d.targetHandle=="string"?d.targetHandle:null}))},environmentVariables:JSON.parse(JSON.stringify(h??[]))}}),[f,h,o,u]),ye=(0,P.useCallback)(d=>d instanceof Be?d.code?`${d.message}\uFF08${d.code}\uFF09`:d.message:d instanceof Error?d.message:String(d),[]),wm=(0,P.useCallback)(async()=>{if(S===null){E("save"),G(null);try{let d=await $e("save",{workflow:eo(),id:a},6e4);U(d.savedAt),s(d.apps),l(d.id),M(!1),Ae(n("status.saved"))}catch(d){G(ye(d))}finally{E(null)}}},[S,a,ye,n,eo]),ym=(0,P.useCallback)(async()=>{if(S===null&&!(T&&!window.confirm(n("run.confirmReload")))){E("load"),G(null),Ae(n("status.loading"));try{let d=await $e("bootstrap",{},6e4);Je(d.workflow),d.apps&&s(d.apps),(d.activeId??d.appId)&&l(d.activeId??d.appId??"default"),U(d.savedAt),q(d.model),_(d.models??[]),re(d.warning??null),M(!1),Ae("")}catch(d){G(ye(d)),Ae("")}finally{E(null)}}},[Je,S,T,ye,n]),ri=(0,P.useCallback)(async()=>{try{let k=(await $e("run-history",{id:a,limit:20},3e4)).runs??[];ie(k),k.length===0&&pe(!1)}catch{}},[a]);(0,P.useEffect)(()=>{if(!v)return;let d=!0;return $e("run-history",{id:a,limit:20},3e4).then(k=>{if(!d)return;let C=k.runs??[];ie(C),C.length===0&&pe(!1)}).catch(()=>{d&&ie([])}),()=>{d=!1}},[a,v]),(0,P.useEffect)(()=>{ae.current=b,V(""),J(null),Y(!1)},[b]),(0,P.useEffect)(()=>()=>{an.current?.abort()},[]);let to=(0,P.useCallback)(async(d,k)=>{if(S!==null)return;let C=new AbortController;an.current=C,E("run"),G(null),Z(null),se(null),pe(!1),Ye(null),nt(d??null),Fe({});let I=d?.kind==="single"?"Single":"To";Ae(d?`${n(`status.running${I}`)}\u300C${d.title}\u300D`:n("status.running"));try{let X=eo(),K=X.workflow.graph.nodes.find(Q=>Q.type==="start"),ue={result:null};if(await Tx("run-stream",{workflow:X,id:a,input:k??K?.data.input??"",...d?d.kind==="single"?{onlyNodeId:d.nodeId}:{stopAtNodeId:d.nodeId}:{}},Q=>{if(Q.type==="run-start")se({startedAt:Q.at,nodes:[],tokens:{},reasoning:{},retries:{}}),Fe({});else if(Q.type==="node-start")Fe(ge=>({...ge,[Q.nodeId]:"running"})),se(ge=>{let ce=ge??{startedAt:Date.now(),nodes:[],tokens:{},reasoning:{},retries:{}};return{...ce,nodes:[...ce.nodes,{nodeId:Q.nodeId,nodeType:Q.nodeType,title:Q.title,index:Q.index,status:"running"}]}});else if(Q.type==="node-token")se(ge=>ge&&{...ge,tokens:{...ge.tokens,[Q.nodeId]:(ge.tokens[Q.nodeId]??"")+Q.delta}});else if(Q.type==="node-reasoning")se(ge=>ge&&{...ge,reasoning:{...ge.reasoning,[Q.nodeId]:(ge.reasoning[Q.nodeId]??"")+Q.delta}});else if(Q.type==="node-retry")Fe(ge=>({...ge,[Q.nodeId]:"running"})),se(ge=>ge&&{...ge,tokens:{...ge.tokens,[Q.nodeId]:""},reasoning:{...ge.reasoning,[Q.nodeId]:""},retries:{...ge.retries??{},[Q.nodeId]:{attempt:Q.attempt,maxRetries:Q.maxRetries,message:Q.error.message}}});else if(Q.type==="node-end"){let ge=Q.step.fallback==="fail-branch";Fe(ce=>({...ce,[Q.nodeId]:ge?"error":"done"})),se(ce=>{if(!ce)return ce;let Le={...ce.tokens};return Q.step.fallback==="fail-branch"?Le[Q.nodeId]="":Q.step.fallback==="default-value"&&(Le[Q.nodeId]=Q.step.output),{...ce,...Q.step.fallback?{reasoning:{...ce.reasoning,[Q.nodeId]:""}}:{},tokens:Le,nodes:ce.nodes.map(Ee=>Ee.nodeId===Q.nodeId?{...Ee,status:ge?"error":"done"}:Ee)}})}else Q.type==="run-end"&&(ue.result=Q.result,Fe(ge=>{let ce={...ge};for(let Le of Object.keys(ce))ce[Le]==="running"&&(ce[Le]="done");return ce}),Z(Q.result))},6e5,C.signal),!ue.result)throw new Be("\u8FD0\u884C\u6D41\u610F\u5916\u7ED3\u675F\uFF08\u672A\u6536\u5230 run-end\uFF09","STREAM_INCOMPLETE");Ae(d?`${n(`status.ran${I}`)}\u300C${d.title}\u300D`:n("status.done")),se(null)}catch(X){G(C.signal.aborted?n("run.cancelled"):ye(X)),Ae(""),se(null),Fe(K=>{let ue={...K};for(let Q of Object.keys(ue))ue[Q]==="running"&&(ue[Q]="error");return ue})}finally{an.current===C&&(an.current=null),E(null),d||(C.signal.aborted?window.setTimeout(()=>{ri()},800):ri())}},[S,a,ye,ri,n,eo]),bm=(0,P.useCallback)(()=>{to()},[to]),vm=(0,P.useCallback)(()=>{!Ue||!F||S!==null||to({nodeId:Ue.id,title:F.title||Ue.id,kind:"to"})},[S,to,F,Ue]),xm=(0,P.useCallback)(()=>{if(!Ue||!F||S!==null)return;let d=u.find(C=>C.data.kind==="start"),k=d?d.data:null;ut(k?.input??""),Xe(!0)},[S,u,F,Ue]),gc=(0,P.useCallback)(()=>Xe(!1),[]),km=(0,P.useCallback)(()=>{!Ue||!F||(Xe(!1),to({nodeId:Ue.id,title:F.title||Ue.id,kind:"single"},st))},[to,F,Ue,st]);(0,P.useEffect)(()=>{if(!yt)return;let d=k=>{k.key==="Escape"&&Xe(!1)};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[yt]);let wc=(0,P.useCallback)(()=>{an.current?.abort()},[]),sa=(0,P.useCallback)(async()=>{Br(!0),Fr(null);try{let d=await $e("monitor",{limit:20},3e4);Ys(d)}catch(d){Fr(ye(d))}finally{Br(!1)}},[ye]),Sm=(0,P.useCallback)(()=>{$o(!0),sa()},[sa]),yc=(0,P.useCallback)(()=>{$o(!1)},[]);(0,P.useEffect)(()=>{if(!Ro)return;let d=k=>{k.key==="Escape"&&$o(!1)};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[Ro]);let ii=(0,P.useCallback)(async d=>{Vo(!0),Te(null);try{let k=await $e("knowledge-get",{id:d},3e4);Wn(k.base)}catch(k){Te(ye(k)),Wn(null)}finally{Vo(!1)}},[ye]),vt=(0,P.useCallback)(async d=>{Yr(!0),Te(null);try{let C=(await $e("knowledge-list",{},3e4)).bases??[];Ws(C),Gr(C);let I=d&&C.some(X=>X.id===d)?d:C[0]?.id??null;qr(I),En(null),I?await ii(I):(Wn(null),Vo(!1))}catch(k){Te(ye(k))}finally{Yr(!1)}},[ye,ii]);(0,P.useEffect)(()=>{if(!v||!b||F?.kind!=="knowledge-retrieval")return;let d=!0;return $e("knowledge-list",{},3e4).then(k=>{d&&Gr(k.bases??[])}).catch(()=>{}),()=>{d=!1}},[v,b,F?.kind]);let bc=(0,P.useCallback)(()=>{Ho(!0),Te(null),En(null),vt()},[vt]),vc=(0,P.useCallback)(()=>Ho(!1),[]),Nm=(0,P.useCallback)(d=>{qr(d),En(null),Te(null),ii(d)},[ii]);(0,P.useEffect)(()=>{if(!Lo)return;let d=k=>{k.key==="Escape"&&Ho(!1)};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[Lo]);let _m=(0,P.useCallback)(async()=>{if(ze)return;let d=zo.trim();if(d===""){Te(n("kb.nameRequired"));return}dt("create"),Te(null);try{let k=await $e("knowledge-create",{name:d,description:Bo.trim()},3e4);Xr(""),Jr(""),await vt(k.base.id)}catch(k){Te(ye(k))}finally{dt(null)}},[ye,ze,Bo,zo,vt,n]),Em=(0,P.useCallback)(async()=>{if(!(!Ce||ze)&&window.confirm(n("kb.kbDeleteConfirm"))){dt("delete-kb"),Te(null);try{await $e("knowledge-delete",{id:Ce.id},3e4),Wn(null),En(null),await vt()}catch(d){Te(ye(d))}finally{dt(null)}}},[ye,ze,Ce,vt,n]),Cm=(0,P.useCallback)(async()=>{if(!Ce||ze)return;let d=Jn.trim();if(d===""){Te(n("kb.textRequired"));return}dt("add-doc"),Te(null);try{await $e("knowledge-add-doc",{kbId:Ce.id,title:jo.trim(),text:d},6e4),Xn(""),Gn(""),await vt(Ce.id)}catch(k){Te(ye(k))}finally{dt(null)}},[ye,ze,Ce,Jn,jo,vt,n]),Mm=(0,P.useCallback)(async d=>{let k=d.target.files?.[0];if(d.target.value="",!!k){Te(null);try{let C=await k.text();if(C.trim()===""){Te(n("kb.fileEmpty"));return}if(C.length>3e5){Te(n("kb.fileTooLarge"));return}Xn(I=>I.trim()!==""?I:k.name.replace(/\.[^.]+$/,"").slice(0,120)),Gn(C)}catch{Te(n("kb.fileReadFailed"))}}},[n]),Tm=(0,P.useCallback)(async d=>{if(!(!Ce||ze)&&window.confirm(n("kb.docDeleteConfirm"))){dt("delete-doc"),Te(null);try{await $e("knowledge-delete-doc",{kbId:Ce.id,docId:d},3e4),await vt(Ce.id)}catch(k){Te(ye(k))}finally{dt(null)}}},[ye,ze,Ce,vt,n]),Am=(0,P.useCallback)(async()=>{if(!Ce||ze)return;let d=Fo.trim();if(d===""){Te(n("kb.queryRequired"));return}dt("query"),Te(null);try{let k=Math.min(10,Math.max(1,Math.round(Number(Ko)||3))),C=await $e("knowledge-query",{kbId:Ce.id,query:d,topK:k},6e4);En(C.result)}catch(k){Te(ye(k))}finally{dt(null)}},[ye,ze,Ce,Fo,Ko,n]);(0,P.useEffect)(()=>{Rt&&Zr.current?.scrollIntoView({block:"nearest",behavior:"smooth"})},[Rt]);let Im=(0,P.useCallback)(d=>{if(pe(!1),se(null),nt(null),Fe({}),Ye(d.id),Ae(`${n("run.historyView")} \xB7 ${Bs(d.startedAt)}`),d.status==="success"&&d.result)Z(d.result),G(null);else{Z(null);let k=d.error?.message??n("run.historyFailed");G(d.error?.code?`${k}\uFF08${d.error.code}\uFF09`:k)}},[n]),Om=(0,P.useCallback)(async()=>{if(!xe&&window.confirm(n("run.clearHistoryConfirm"))){Ve(!0);try{let d=await $e("run-history",{id:a,limit:20,clear:!0},3e4);ie(d.runs??[]),pe(!1),Ye(null)}catch(d){G(ye(d))}finally{Ve(!1)}}},[a,ye,xe,n]),Dm=(0,P.useCallback)(async d=>{let k=d.target.value;if(!(k===a||S!==null)&&!(T&&!window.confirm(n("toolbar.switchConfirm")))){E("load"),G(null),Ae(n("status.loading"));try{let C=await $e("bootstrap",{id:k},6e4);Je(C.workflow),s(C.apps??i),l(C.activeId??k),U(C.savedAt),q(C.model),_(C.models??[]),re(C.warning??null),M(!1),Ae("")}catch(C){G(ye(C)),Ae("")}finally{E(null)}}},[i,Je,S,a,T,ye,n]),Pm=(0,P.useCallback)(async()=>{if(S===null&&!(T&&!window.confirm(n("toolbar.switchConfirm")))){E("load"),G(null);try{let d=await $e("create",{name:n("toolbar.untitled")},6e4);Je(d.workflow),s(d.apps),l(d.id),U(d.savedAt),re(null),M(!1),Ae("")}catch(d){G(ye(d))}finally{E(null)}}},[Je,S,T,ye,n]),Rm=(0,P.useCallback)(async()=>{if(S===null&&!(T&&!window.confirm(n("toolbar.duplicateConfirm")))){E("load"),G(null);try{let d=await $e("duplicate",{id:a},6e4);Je(d.workflow),s(d.apps),l(d.id),U(d.savedAt),re(null),M(!1),Ae("")}catch(d){G(ye(d))}finally{E(null)}}},[Je,S,a,T,ye,n]),$m=(0,P.useCallback)(async()=>{if(S===null&&window.confirm(n("toolbar.deleteConfirm"))){E("load"),G(null);try{let d=await $e("delete",{id:a},6e4);Je(d.workflow),s(d.apps),l(d.activeId),U(d.savedAt),re(d.warning??null),M(!1),Ae("")}catch(d){G(ye(d))}finally{E(null)}}},[Je,S,a,ye,n]),Lm=(0,P.useCallback)(async d=>{let k=d.target.files?.[0];if(d.target.value="",!(!k||S!==null)&&!(T&&!window.confirm(n("toolbar.importConfirm")))){E("load"),G(null);try{let C=await k.text(),I;try{I=Ba(C)}catch(K){throw new Error(`DSL \u6587\u4EF6\u4E0D\u662F\u5408\u6CD5 YAML/JSON\uFF1A${K instanceof Error?K.message:String(K)}`)}let X=await $e("import-dsl",{dsl:I},6e4);Je(X.workflow),s(K=>K.map(ue=>ue.id===a?{...ue,name:X.workflow.app.name}:ue)),re(X.warnings&&X.warnings.length>0?X.warnings.join("\uFF1B"):null),M(!0),Ae(n("toolbar.imported"))}catch(C){G(ye(C)),Ae("")}finally{E(null)}}},[Je,S,a,T,ye,n]),Hm=(0,P.useCallback)(async()=>{if(S===null){E("save"),G(null);try{let d=await $e("export-dsl",{workflow:eo(),saveToFile:!0},6e4);re(d.warnings&&d.warnings.length>0?d.warnings.join("\uFF1B"):null),Ae(d.path?`${n("toolbar.exported")} \u2192 ${d.path}`:n("toolbar.exported"))}catch(d){G(ye(d)),Ae("")}finally{E(null)}}},[S,ye,n,eo]);(0,P.useEffect)(()=>{if(!v)return;let d=qs(o,u,f,h),k=$t.current;if(!(k.current&&Po(d)===Po(k.current)))return et.current!==null&&window.clearTimeout(et.current),et.current=window.setTimeout(()=>{et.current=null;let C=qs(o,u,f,h),I=$t.current;if(!I.current){I.current=C,Cn(X=>X+1);return}Po(C)!==Po(I.current)&&(I.past=[...I.past.slice(-49),I.current],I.future=[],I.current=C,Cn(X=>X+1))},350),()=>{et.current!==null&&(window.clearTimeout(et.current),et.current=null)}},[h,o,u,f,v]);let si=(0,P.useCallback)(()=>{et.current!==null&&(window.clearTimeout(et.current),et.current=null);let d=qs(o,u,f,h),k=$t.current;if(!k.current){k.current=d;return}Po(d)!==Po(k.current)&&(k.past=[...k.past.slice(-49),k.current],k.future=[],k.current=d)},[h,o,u,f]),ai=(0,P.useCallback)(d=>{r(d.name),p(d.nodes.map(k=>({id:k.id,type:k.type,position:{x:k.position.x,y:k.position.y},data:JSON.parse(JSON.stringify(k.data??{}))}))),g(d.edges.map(k=>{let C=Ks(k.sourceHandle);return{...k,...C?{style:C}:{}}})),w(JSON.parse(JSON.stringify(d.environmentVariables??[]))),N(null),M(!0),G(null)},[g,p]),aa=(0,P.useCallback)(()=>{if(S!==null)return;si();let d=$t.current;if(d.past.length===0)return;let k=d.past[d.past.length-1];d.past=d.past.slice(0,-1),d.current&&(d.future=[d.current,...d.future].slice(0,50)),d.current=k,ai(k),Cn(C=>C+1)},[ai,S,si]),la=(0,P.useCallback)(()=>{if(S!==null)return;si();let d=$t.current;if(d.future.length===0)return;let k=d.future[0];d.future=d.future.slice(1),d.current&&(d.past=[...d.past.slice(-49),d.current]),d.current=k,ai(k),Cn(C=>C+1)},[ai,S,si]);(0,P.useEffect)(()=>{let d=k=>{if(!v||S!==null)return;let C=k.target,I=C?.tagName?.toLowerCase();if(I==="input"||I==="textarea"||I==="select"||C?.isContentEditable===!0||!(k.ctrlKey||k.metaKey))return;let X=k.key.toLowerCase();X==="z"&&!k.shiftKey?(k.preventDefault(),aa()):(X==="z"&&k.shiftKey||X==="y")&&(k.preventDefault(),la())};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[S,v,la,aa]);let xc=D?`${n("toolbar.saved")} ${(()=>{try{return new Date(D).toLocaleTimeString()}catch{return""}})()}`:"",Vm=[{key:"basic",title:n("palette.section.basic"),items:[{kind:"start",label:n("palette.start"),desc:n("palette.startDesc"),glyph:"\u25B6"},{kind:"end",label:n("palette.end"),desc:n("palette.endDesc"),glyph:"\u25A0"},{kind:"answer",label:n("palette.answer"),desc:n("palette.answerDesc"),glyph:"ANS"}]},{key:"model",title:n("palette.section.model"),items:[{kind:"llm",label:n("palette.llm"),desc:n("palette.llmDesc"),glyph:"AI"},{kind:"agent",label:n("palette.agent"),desc:n("palette.agentDesc"),glyph:"AG"}]},{key:"logic",title:n("palette.section.logic"),items:[{kind:"template-transform",label:n("palette.template"),desc:n("palette.templateDesc"),glyph:"{ }"},{kind:"if-else",label:n("palette.ifElse"),desc:n("palette.ifElseDesc"),glyph:"IF"},{kind:"variable-assigner",label:n("palette.assigner"),desc:n("palette.assignerDesc"),glyph:"VAR"}]},{key:"knowledge",title:n("palette.section.knowledge"),items:[{kind:"knowledge-retrieval",label:n("palette.knowledge"),desc:n("palette.knowledgeDesc"),glyph:"KB"}]},{key:"code",title:n("palette.section.code"),items:[{kind:"code",label:n("palette.code"),desc:n("palette.codeDesc"),glyph:"</>"},{kind:"http",label:n("palette.http"),desc:n("palette.httpDesc"),glyph:"HTTP"}]}];return(0,c.jsxs)("div",{className:"workflow-canvas",children:[(0,c.jsxs)("header",{className:"wfc-toolbar",children:[(0,c.jsxs)("div",{className:"wfc-brand",children:[(0,c.jsx)("span",{className:"wfc-brand-mark","aria-hidden":"true",children:"W"}),(0,c.jsx)("span",{children:n("brand")}),(0,c.jsx)("span",{className:"wfc-brand-sub",children:n("brandSub")})]}),(0,c.jsxs)("select",{className:"wfc-app-select",value:a,onChange:Dm,disabled:S!==null||i.length===0,"aria-label":n("toolbar.apps"),title:n("toolbar.apps"),children:[i.length===0&&(0,c.jsx)("option",{value:a,children:n("toolbar.loading")}),i.map(d=>(0,c.jsx)("option",{value:d.id,children:d.name},d.id))]}),(0,c.jsx)("input",{className:"wfc-name",value:o,onChange:d=>{r(d.target.value),Se()},placeholder:n("toolbar.untitled"),"aria-label":n("toolbar.untitled"),spellCheck:!1}),(0,c.jsx)("span",{className:"wfc-toolbar-spacer"}),(0,c.jsx)("span",{className:"wfc-status",title:xc||void 0,children:S==="load"?n("toolbar.loading"):T?n("toolbar.dirty"):xc||n("toolbar.default")}),(0,c.jsx)("input",{ref:ti,type:"file",accept:".yml,.yaml,.json",style:{display:"none"},onChange:Lm}),(0,c.jsxs)("div",{className:"wfc-history",children:[(0,c.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:aa,disabled:S!==null||!v||$t.current.past.length===0,title:`${n("toolbar.undo")} (Ctrl+Z)`,"aria-label":n("toolbar.undo"),children:(0,c.jsx)("span",{"aria-hidden":"true",children:"\u21B6"})}),(0,c.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:la,disabled:S!==null||!v||$t.current.future.length===0,title:`${n("toolbar.redo")} (Ctrl+Shift+Z / Ctrl+Y)`,"aria-label":n("toolbar.redo"),children:(0,c.jsx)("span",{"aria-hidden":"true",children:"\u21B7"})})]}),(0,c.jsxs)("div",{className:"wfc-toolbar-actions",children:[(0,c.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>ti.current?.click(),disabled:S!==null||!v,children:n("toolbar.import")}),(0,c.jsx)("button",{className:"wfc-btn",type:"button",onClick:Hm,disabled:S!==null||!v,children:n("toolbar.export")}),(0,c.jsx)("button",{className:"wfc-btn",type:"button",onClick:Pm,disabled:S!==null||!v,children:n("toolbar.new")}),(0,c.jsx)("button",{className:"wfc-btn",type:"button",onClick:Rm,disabled:S!==null||!v,children:n("toolbar.duplicate")}),(0,c.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:$m,disabled:S!==null||!v,children:n("toolbar.delete")}),(0,c.jsx)("button",{className:"wfc-btn",type:"button",onClick:ym,disabled:S!==null,children:n("toolbar.reload")}),(0,c.jsx)("button",{className:"wfc-btn",type:"button",onClick:wm,disabled:S!==null||!v,children:n("toolbar.save")}),(0,c.jsx)("button",{className:"wfc-btn",type:"button",onClick:Sm,disabled:S!==null||!v,children:n("toolbar.monitor")}),(0,c.jsx)("button",{className:"wfc-btn",type:"button",onClick:bc,disabled:S!==null||!v,children:n("toolbar.knowledge")}),(0,c.jsx)("button",{className:"wfc-btn",type:"button",onClick:ra,disabled:S!==null||!v,title:n("toolbar.modelVarsTitle"),children:n("toolbar.modelVars")}),S==="run"?(0,c.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:wc,children:n("toolbar.stop")}):(0,c.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:bm,disabled:S!==null||!v,children:n("toolbar.run")})]})]}),ee&&(0,c.jsx)("div",{className:"wfc-banner is-warning",role:"status",children:ee}),(0,c.jsxs)("div",{className:"wfc-main",children:[(0,c.jsxs)("aside",{className:"wfc-palette","aria-label":n("palette.title"),children:[(0,c.jsx)("div",{className:"wfc-section-title",children:n("palette.title")}),Vm.map(d=>(0,c.jsxs)(P.default.Fragment,{children:[(0,c.jsx)("div",{className:"wfc-section-title wfc-palette-section-title",children:d.title}),d.items.map(k=>(0,c.jsxs)("div",{className:`wfc-palette-item wfc-palette-${k.kind}`,draggable:!0,role:"button",tabIndex:0,onDragStart:C=>{C.dataTransfer.setData(Up,k.kind),C.dataTransfer.effectAllowed="move"},onClick:()=>Yo(k.kind),onKeyDown:C=>{(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),Yo(k.kind))},title:`${k.desc} \xB7 ${n("palette.clickHint")}`,children:[(0,c.jsx)("span",{className:"wfc-palette-glyph","aria-hidden":"true",children:k.glyph}),(0,c.jsxs)("span",{className:"wfc-palette-text",children:[(0,c.jsx)("strong",{children:k.label}),(0,c.jsx)("small",{children:k.desc})]})]},k.kind))]},d.key)),(0,c.jsx)("p",{className:"wfc-palette-hint",children:n("palette.hint")})]}),(0,c.jsx)("div",{className:"wfc-canvas",onDragOver:na,onDrop:ta,"data-testid":"workflow-canvas-canvas",children:(0,c.jsx)(Zp.Provider,{value:Sn,children:(0,c.jsxs)(Mp,{nodes:u,edges:f,nodeTypes:em,onNodesChange:Zs,onEdgesChange:Qs,onConnect:ea,onNodeClick:(d,k)=>N(k.id),onPaneClick:()=>N(null),onNodesDelete:d=>{b&&d.some(k=>k.id===b)&&N(null)},fitView:!0,fitViewOptions:{padding:.25},minZoom:.2,maxZoom:1.8,deleteKeyCode:["Backspace","Delete"],defaultEdgeOptions:{type:"default"},colorMode:"system",children:[(0,c.jsx)(Op,{color:"var(--dsw-alias-border-l2)",gap:18,size:1}),(0,c.jsx)(Pp,{showInteractive:!1})]})})}),(0,c.jsxs)("aside",{className:"wfc-inspector","aria-label":n("inspector.title"),children:[(0,c.jsx)("div",{className:"wfc-section-title",children:n("inspector.title")}),Ue&&F?(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("div",{className:"wfc-inspector-head",children:[(0,c.jsx)("span",{className:`wfc-kind-pill wfc-kind-${F.kind}`,children:F.kind.toUpperCase()}),(0,c.jsxs)("span",{className:"wfc-inspector-head-actions",children:[(0,c.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:vm,disabled:S!==null||!v,title:n("inspector.runToHint"),children:["\u25B6 ",n("inspector.runTo")]}),(0,c.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:xm,disabled:S!==null||!v,title:n("inspector.runSingleHint"),children:["\u25B6 ",n("inspector.runSingle")]}),(0,c.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:gm,children:n("inspector.delete")})]})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.titleField")}),(0,c.jsx)("input",{value:F.title,onChange:d=>me({title:d.target.value}),maxLength:200})]}),(0,c.jsxs)("div",{className:"wfc-node-id",children:[n("inspector.nodeId"),": ",(0,c.jsx)("code",{children:Ue.id})]}),F.kind==="start"&&(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.input")}),(0,c.jsx)("textarea",{value:F.input??"",onChange:d=>me({input:d.target.value}),rows:5,placeholder:n("run.defaultInput")})]}),F.kind==="llm"&&(0,c.jsxs)(c.Fragment,{children:[um(),lm(),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.temperature")}),(0,c.jsx)("input",{type:"number",min:0,max:2,step:.1,value:F.temperature??"",onChange:d=>me({temperature:d.target.value===""?void 0:Number(d.target.value)}),disabled:bt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.reasoningEffort")}),(0,c.jsx)("input",{value:F.reasoningEffort??"",onChange:d=>me({reasoningEffort:d.target.value===""?void 0:d.target.value}),disabled:bt?.value.completionParams!==void 0,placeholder:"off / low / high / max",spellCheck:!1})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.maxTokens")}),(0,c.jsx)("input",{type:"number",min:1,step:1,value:F.maxTokens??"",onChange:d=>{let k=d.target.value;if(k===""){me({maxTokens:void 0});return}let C=Number(k);me({maxTokens:Number.isFinite(C)?C:void 0})},disabled:bt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),bt?.value.completionParams!==void 0&&(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.modelVariableParamsOverrideHint")}),(0,c.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,c.jsx)("input",{type:"checkbox",checked:F.separateReasoning===!0,onChange:d=>me({separateReasoning:d.target.checked?!0:void 0})}),(0,c.jsx)("span",{children:n("inspector.separateReasoning")})]}),(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.separateReasoningHint")}),(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.llmParamsHint")}),fm(),(0,c.jsxs)("div",{className:"wfc-model-note",children:[(0,c.jsx)("span",{children:n("inspector.model")}),(0,c.jsx)("strong",{children:bt?`${bt.value.provider} / ${bt.value.model}`:F.provider&&F.model?`${F.provider} / ${F.model}`:H?`${H.provider} / ${H.model}${H.reasoningEffort?` \xB7 ${H.reasoningEffort}`:""}`:n("inspector.modelNone")}),!bt&&!F.provider&&H&&(0,c.jsx)("small",{children:n("inspector.modelDefault")})]}),(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),F.kind==="template-transform"&&(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.template")}),(0,c.jsx)("textarea",{value:F.template??"",onChange:d=>me({template:d.target.value}),rows:8,placeholder:"{{input}}"}),(0,c.jsx)("small",{children:n("inspector.templateHint")})]}),F.kind==="if-else"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.ifElseHint")}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.logic")}),(0,c.jsxs)("select",{value:F.logic??"and",onChange:d=>me({logic:d.target.value==="or"?"or":"and"}),children:[(0,c.jsx)("option",{value:"and",children:n("inspector.logicAnd")}),(0,c.jsx)("option",{value:"or",children:n("inspector.logicOr")})]})]}),(F.conditions??[]).map((d,k)=>(0,c.jsxs)("div",{className:"wfc-condition",children:[(0,c.jsxs)("div",{className:"wfc-condition-head",children:[(0,c.jsxs)("span",{children:[n("inspector.condition")," ",k+1]}),(0,c.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>Xo(C=>C.filter((I,X)=>X!==k)),children:n("inspector.remove")})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.conditionLeft")}),(0,c.jsx)("input",{value:d.left,onChange:C=>Xo(I=>I.map((X,K)=>K===k?{...X,left:C.target.value}:X)),placeholder:"{{input}}"})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.conditionOperator")}),(0,c.jsx)("select",{value:d.operator,onChange:C=>Xo(I=>I.map((X,K)=>K===k?{...X,operator:C.target.value}:X)),children:Vp.map(C=>(0,c.jsx)("option",{value:C,children:n(`operator.${C}`)},C))})]}),d.operator!=="isEmpty"&&d.operator!=="isNotEmpty"&&(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.conditionRight")}),(0,c.jsx)("input",{value:d.right,onChange:C=>Xo(I=>I.map((X,K)=>K===k?{...X,right:C.target.value}:X)),placeholder:"value"})]})]},k)),(0,c.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Xo(d=>[...d,{left:"{{input}}",operator:"contains",right:""}]),children:n("inspector.addCondition")}),(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),F.kind==="variable-assigner"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.assignerHint")}),(F.assignments??[]).map((d,k)=>(0,c.jsxs)("div",{className:"wfc-condition",children:[(0,c.jsxs)("div",{className:"wfc-condition-head",children:[(0,c.jsxs)("span",{children:[n("inspector.assignments")," ",k+1]}),(0,c.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>ni(C=>C.filter((I,X)=>X!==k)),children:n("inspector.remove")})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.assignmentName")}),(0,c.jsx)("input",{value:d.name,onChange:C=>ni(I=>I.map((X,K)=>K===k?{...X,name:C.target.value}:X)),spellCheck:!1})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.assignmentValue")}),(0,c.jsx)("input",{value:d.value,onChange:C=>ni(I=>I.map((X,K)=>K===k?{...X,value:C.target.value}:X)),placeholder:"{{input}}"})]})]},k)),(0,c.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>ni(d=>[...d,{name:`var${d.length+1}`,value:"{{input}}"}]),children:n("inspector.addAssignment")}),(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),F.kind==="agent"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.agentTask")}),(0,c.jsx)("textarea",{value:F.prompt??"",onChange:d=>me({prompt:d.target.value}),rows:6,placeholder:"{{input}}"}),(0,c.jsx)("small",{children:n("inspector.agentTaskHint")})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.systemPrompt")}),(0,c.jsx)("textarea",{value:F.systemPrompt??"",onChange:d=>me({systemPrompt:d.target.value}),rows:4,placeholder:"You are a helpful coding agent."})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.agentPreset")}),(0,c.jsx)("input",{value:F.presetId??"",onChange:d=>me({presetId:d.target.value}),placeholder:"standard",spellCheck:!1}),(0,c.jsx)("small",{children:n("inspector.agentPresetHint")})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.agentCwd")}),(0,c.jsx)("input",{value:F.cwd??"",onChange:d=>me({cwd:d.target.value}),placeholder:"F:\\\\path\\\\to\\\\repo",spellCheck:!1}),(0,c.jsx)("small",{children:n("inspector.agentCwdHint")})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.agentTimeout")}),(0,c.jsx)("input",{type:"number",min:1e3,max:6e5,step:1e3,value:F.timeoutMs??18e4,onChange:d=>me({timeoutMs:Number(d.target.value)||void 0})})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.agentMaxSteps")}),(0,c.jsx)("input",{type:"number",min:1,max:1e3,step:1,value:F.maxSteps??"",onChange:d=>me({maxSteps:d.target.value===""?void 0:Number(d.target.value)}),placeholder:"\u2014"})]}),pc(),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.reasoningEffort")}),(0,c.jsx)("input",{value:F.reasoningEffort??"",onChange:d=>me({reasoningEffort:d.target.value===""?void 0:d.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,c.jsxs)("div",{className:"wfc-model-note",children:[(0,c.jsx)("span",{children:n("inspector.model")}),(0,c.jsx)("strong",{children:F.provider&&F.model?`${F.provider} / ${F.model}`:H?`${H.provider} / ${H.model}${H.reasoningEffort?` \xB7 ${H.reasoningEffort}`:""}`:n("inspector.modelNone")}),(0,c.jsx)("small",{children:n("inspector.agentModelNote")})]}),(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.agentHint")}),(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),F.kind==="code"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.language")}),(0,c.jsxs)("select",{value:F.language??"python",onChange:d=>me({language:d.target.value==="javascript"?"javascript":"python"}),children:[(0,c.jsx)("option",{value:"python",children:"Python"}),(0,c.jsx)("option",{value:"javascript",children:"JavaScript"})]})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.code")}),(0,c.jsx)("textarea",{className:"wfc-code-input",value:F.code??"",onChange:d=>me({code:d.target.value}),rows:14,spellCheck:!1,placeholder:`def main(inputs):
    return {"text": inputs.get("input", "")}`})]}),(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.codeHint")})]}),F.kind==="http"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.method")}),(0,c.jsx)("select",{value:F.method??"GET",onChange:d=>me({method:d.target.value}),children:Fp.map(d=>(0,c.jsx)("option",{value:d,children:d},d))})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.url")}),(0,c.jsx)("input",{value:F.url??"",onChange:d=>me({url:d.target.value}),placeholder:"https://example.com/api",spellCheck:!1})]}),(F.headers??[]).map((d,k)=>(0,c.jsxs)("div",{className:"wfc-condition",children:[(0,c.jsxs)("div",{className:"wfc-condition-head",children:[(0,c.jsxs)("span",{children:[n("inspector.headers")," ",k+1]}),(0,c.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>oi(C=>C.filter((I,X)=>X!==k)),children:n("inspector.remove")})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.headerName")}),(0,c.jsx)("input",{value:d.name,onChange:C=>oi(I=>I.map((X,K)=>K===k?{...X,name:C.target.value}:X)),placeholder:"Authorization",spellCheck:!1})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.headerValue")}),(0,c.jsx)("input",{value:d.value,onChange:C=>oi(I=>I.map((X,K)=>K===k?{...X,value:C.target.value}:X)),placeholder:"Bearer {{#vars.token#}}",spellCheck:!1})]})]},k)),(0,c.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>oi(d=>[...d,{name:"",value:""}]),children:n("inspector.addHeader")}),(F.method??"GET")!=="GET"&&(F.method??"GET")!=="HEAD"&&(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.body")}),(0,c.jsx)("textarea",{value:F.body??"",onChange:d=>me({body:d.target.value}),rows:5,placeholder:'{"key": "{{input}}"}',spellCheck:!1})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.timeout")}),(0,c.jsx)("input",{type:"number",min:1e3,max:12e4,step:1e3,value:F.timeoutMs??3e4,onChange:d=>me({timeoutMs:Number(d.target.value)||void 0})})]}),(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.httpHint")})]}),Qn.length>0&&(0,c.jsxs)("details",{className:"wfc-vars",children:[(0,c.jsxs)("summary",{children:[n("inspector.vars")," (",Qn.length,")"]}),(0,c.jsx)("div",{className:"wfc-vars-list",children:Qn.map((d,k)=>(0,c.jsxs)("button",{className:"wfc-var-item",type:"button",onClick:()=>oa(d.ref),title:n("inspector.copyVar"),children:[(0,c.jsx)("code",{children:d.ref}),(0,c.jsx)("span",{children:d.label})]},`${d.ref}-${k}`))})]}),F.kind==="knowledge-retrieval"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.knowledgeBase")}),(0,c.jsxs)("select",{value:F.knowledgeBaseId??"",onChange:d=>me({knowledgeBaseId:d.target.value===""?void 0:d.target.value}),children:[(0,c.jsx)("option",{value:"",children:n("inspector.knowledgeNone")}),F.knowledgeBaseId&&!qo.some(d=>d.id===F.knowledgeBaseId)&&(0,c.jsx)("option",{value:F.knowledgeBaseId,children:F.knowledgeBaseId}),qo.map(d=>(0,c.jsxs)("option",{value:d.id,children:[d.name," (",d.documentCount," docs \xB7 ",d.chunkCount," ",n("kb.chunks"),")"]},d.id))]}),(0,c.jsx)("small",{children:n("inspector.knowledgeBaseHint")})]}),(0,c.jsx)("button",{className:"wfc-btn",type:"button",onClick:bc,children:n("inspector.knowledgeManage")}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.knowledgeQuery")}),(0,c.jsx)("textarea",{value:F.query??"",onChange:d=>me({query:d.target.value}),rows:4,placeholder:"{{input}}"}),(0,c.jsx)("small",{children:n("inspector.knowledgeQueryHint")})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.knowledgeTopK")}),(0,c.jsx)("input",{type:"number",min:1,max:10,step:1,value:F.topK??3,onChange:d=>me({topK:d.target.value===""?void 0:Number(d.target.value)})})]}),(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.knowledgeThreshold")}),(0,c.jsx)("input",{type:"number",min:0,step:.1,value:F.scoreThreshold??0,onChange:d=>me({scoreThreshold:d.target.value===""?void 0:Number(d.target.value)}),placeholder:"0"})]}),(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.knowledgeHint")})]}),F.kind==="answer"&&(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("inspector.answer")}),(0,c.jsx)("textarea",{value:F.answer??"",onChange:d=>me({answer:d.target.value}),rows:6,placeholder:"{{input}}"}),(0,c.jsx)("small",{children:n("inspector.answerHint")})]}),F.kind==="end"&&(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.endHint")}),mm()]}):(0,c.jsx)("p",{className:"wfc-inspector-empty",children:n("inspector.empty")})]})]}),(0,c.jsxs)("footer",{className:"wfc-run",children:[(0,c.jsxs)("div",{className:"wfc-run-head",children:[(0,c.jsx)("span",{children:n(de?"run.historyTitle":"run.title")}),(0,c.jsxs)("span",{className:"wfc-run-head-actions",children:[Uo&&!de&&(0,c.jsx)("span",{className:"wfc-run-status",children:Uo}),S==="run"&&!de&&(0,c.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:wc,children:n("run.stop")}),te.length>0&&(0,c.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{de||ri(),pe(d=>!d)},disabled:S!==null,children:de?n("run.backToResult"):`${n("run.history")} (${te.length})`}),de&&te.length>0&&(0,c.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Om()},disabled:xe,children:n("run.clearHistory")}),!de&&B&&(0,c.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Z(null),Ae(""),Ye(null),nt(null),Fe({})},children:n("run.clear")})]})]}),(0,c.jsxs)("div",{className:"wfc-run-scroll",children:[fe&&!de&&(0,c.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:fe}),de?te.length>0?(0,c.jsx)("div",{className:"wfc-history-list",children:te.map(d=>(0,c.jsxs)("button",{type:"button",className:`wfc-history-item${wt===d.id?" is-active":""}`,onClick:()=>Im(d),title:Gp(d),children:[(0,c.jsx)("span",{className:`wfc-history-status is-${d.status}`,children:d.status==="success"?n("run.historySuccess"):n("run.historyFailed")}),(0,c.jsx)("span",{className:"wfc-history-time",children:Bs(d.startedAt)}),(0,c.jsxs)("span",{className:"wfc-history-ms",children:[d.ms," ms",d.source==="stream"?` \xB7 ${n("run.historyStream")}`:""]}),(0,c.jsx)("span",{className:"wfc-history-preview",children:Gp(d)||n("run.empty")})]},d.id))}):(0,c.jsx)("div",{className:"wfc-run-empty",children:n("run.historyEmpty")}):B?(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("div",{className:"wfc-run-output-label",children:We?`${n(We.kind==="single"?"run.singleOutput":"run.previewOutput")} \xB7 ${We.title}`:n("run.output")}),We&&(0,c.jsx)("div",{className:"wfc-preview-note",children:n(We.kind==="single"?"run.singleHint":"run.previewHint")}),(0,c.jsx)("div",{className:"wfc-run-output",children:B.output||n("run.empty")}),(0,c.jsx)("div",{className:"wfc-steps",children:B.steps.map((d,k)=>(0,c.jsxs)("details",{className:"wfc-step",children:[(0,c.jsxs)("summary",{children:[(0,c.jsx)("span",{className:`wfc-step-dot wfc-step-${d.nodeType}`}),(0,c.jsx)("span",{children:d.title}),(0,c.jsxs)("span",{className:"wfc-step-meta",children:[d.branch&&(0,c.jsx)("span",{className:`wfc-branch-chip is-${d.branch}`,children:d.branch==="true"?n("run.branchTrue"):n("run.branchFalse")}),d.fallback==="default-value"&&(0,c.jsx)("span",{className:"wfc-branch-chip is-fallback-default",children:n("run.fallbackDefault")}),d.fallback==="fail-branch"&&(0,c.jsx)("span",{className:"wfc-branch-chip is-fallback-fail",children:n("run.fallbackFailBranch")}),(d.retries??0)>0&&(0,c.jsxs)("span",{className:"wfc-branch-chip is-retry",children:[n("run.retries")," ",d.retries]}),d.provider&&d.model?`${d.provider}/${d.model} \xB7 `:"",d.ms," ms"]})]}),(0,c.jsxs)("div",{className:"wfc-step-body",children:[(0,c.jsxs)("div",{children:[(0,c.jsx)("span",{children:"input"}),(0,c.jsx)("pre",{children:d.input||"\u2014"})]}),(0,c.jsxs)("div",{children:[(0,c.jsx)("span",{children:"output"}),(0,c.jsx)("pre",{children:d.output||"\u2014"})]}),d.fields&&Object.entries(d.fields).some(([C,I])=>!(C==="reasoning_content"&&I===""))&&(0,c.jsxs)("div",{children:[(0,c.jsx)("span",{children:"fields"}),(0,c.jsx)("pre",{children:Object.entries(d.fields).filter(([C,I])=>!(C==="reasoning_content"&&I==="")).map(([C,I])=>`${C}=${I}`).join(`
`)})]})]})]},`${d.nodeId}-${k}`))}),B.variables&&Object.keys(B.variables).length>0&&(0,c.jsxs)("div",{className:"wfc-usage",children:[n("run.variables"),": ",Object.entries(B.variables).map(([d,k])=>`${d}=${k}`).join(" \xB7 ")]}),B.usage&&(0,c.jsxs)("div",{className:"wfc-usage",children:["tokens: ",B.usage.inputTokens??0," in / ",B.usage.outputTokens??0," out"]})]}):le?(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("div",{className:"wfc-run-output-label",children:[n("run.live"),uc&&(0,c.jsxs)("span",{className:"wfc-run-live-node",children:[" \xB7 ",uc.title]})]}),fc&&(0,c.jsxs)("div",{className:"wfc-run-reasoning","aria-live":"polite",children:[(0,c.jsx)("div",{className:"wfc-run-reasoning-label",children:n("run.reasoning")}),(0,c.jsx)("pre",{children:fc})]}),(0,c.jsx)("div",{className:"wfc-run-output wfc-run-live","aria-live":"polite",children:dc?(0,c.jsxs)(c.Fragment,{children:[dc,(0,c.jsx)("span",{className:"wfc-caret","aria-hidden":"true"})]}):(0,c.jsx)("span",{className:"wfc-run-waiting",children:n("run.liveWaiting")})}),(0,c.jsx)("div",{className:"wfc-live-nodes",children:le.nodes.map(d=>{let k=le.retries?.[d.nodeId];return(0,c.jsxs)("div",{className:`wfc-live-node is-${d.status}`,title:d.status==="running"&&k?k.message:void 0,children:[(0,c.jsx)("span",{className:`wfc-step-dot wfc-step-${d.nodeType}`}),(0,c.jsx)("span",{children:d.title}),(0,c.jsx)("span",{className:"wfc-live-state",children:d.status==="running"?k?`${n("run.retrying")} ${k.attempt}/${k.maxRetries}`:n("run.nodeRunning"):d.status==="error"?n("run.nodeError"):n("run.nodeDone")})]},`${d.nodeId}-${d.index}`)})})]}):(0,c.jsx)("div",{className:"wfc-run-empty",children:fe?"":Uo||n("run.hint")})]})]}),hm(),Ro&&(0,c.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:yc,children:(0,c.jsxs)("div",{className:"wfc-monitor",role:"dialog","aria-modal":"true","aria-label":n("monitor.title"),onClick:d=>d.stopPropagation(),children:[(0,c.jsxs)("div",{className:"wfc-monitor-head",children:[(0,c.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,c.jsx)("strong",{children:n("monitor.title")}),(0,c.jsxs)("span",{children:[n("monitor.subtitle")," \xB7 ",n("monitor.retention")]})]}),(0,c.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,c.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{sa()},disabled:zr,children:n("monitor.refresh")}),(0,c.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:yc,children:n("monitor.close")})]})]}),(0,c.jsxs)("div",{className:"wfc-monitor-scroll",children:[jr&&(0,c.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:`${n("monitor.error")}\uFF1A${jr}`}),zr&&!De?(0,c.jsx)("div",{className:"wfc-run-empty",children:n("monitor.loading")}):De?(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("div",{className:"wfc-monitor-cards",children:[(0,c.jsxs)("div",{className:"wfc-monitor-card",children:[(0,c.jsx)("span",{children:n("monitor.totalRuns")}),(0,c.jsx)("strong",{children:De.totals.runs}),(0,c.jsxs)("small",{children:[n("monitor.success")," ",De.totals.success," \xB7 ",n("monitor.failed")," ",De.totals.error," \xB7 ",n("monitor.cancelled")," ",De.totals.cancelled]})]}),(0,c.jsxs)("div",{className:"wfc-monitor-card",children:[(0,c.jsx)("span",{children:n("monitor.successRate")}),(0,c.jsx)("strong",{children:Jp(De.totals.successRate)}),(0,c.jsxs)("small",{children:[De.totals.appsWithRuns," / ",De.totals.apps," ",n("monitor.appsWithRuns")]})]}),(0,c.jsxs)("div",{className:"wfc-monitor-card",children:[(0,c.jsx)("span",{children:n("monitor.avgDuration")}),(0,c.jsx)("strong",{children:De.totals.avgMs===null?"\u2014":js(De.totals.avgMs)}),(0,c.jsxs)("small",{children:[n("monitor.totalDuration")," ",js(De.totals.totalMs)]})]}),(0,c.jsxs)("div",{className:"wfc-monitor-card",children:[(0,c.jsx)("span",{children:n("monitor.totalTokens")}),(0,c.jsx)("strong",{children:Fs(De.totals.totalTokens)}),(0,c.jsxs)("small",{children:[n("monitor.inputTokens")," ",Fs(De.totals.inputTokens)," \xB7 ",n("monitor.outputTokens")," ",Fs(De.totals.outputTokens)]})]})]}),(0,c.jsxs)("div",{className:"wfc-monitor-section-title",children:[n("monitor.byWorkflow")," (",De.apps.length,")"]}),(0,c.jsxs)("div",{className:"wfc-monitor-apps",children:[(0,c.jsxs)("div",{className:"wfc-monitor-app-row is-head",children:[(0,c.jsx)("span",{children:n("monitor.appColumn")}),(0,c.jsx)("span",{children:n("monitor.runs")}),(0,c.jsx)("span",{children:n("monitor.rate")}),(0,c.jsx)("span",{children:n("monitor.avg")}),(0,c.jsx)("span",{children:n("monitor.tokens")}),(0,c.jsx)("span",{children:n("monitor.lastRun")})]}),De.apps.map(d=>(0,c.jsxs)("div",{className:"wfc-monitor-app-row",title:d.appId,children:[(0,c.jsx)("span",{className:"wfc-monitor-app-name",children:d.appName}),(0,c.jsx)("span",{children:d.runs}),(0,c.jsx)("span",{children:Jp(d.successRate)}),(0,c.jsx)("span",{children:d.avgMs===null?"\u2014":js(d.avgMs)}),(0,c.jsx)("span",{children:Fs(d.totalTokens)}),(0,c.jsx)("span",{children:d.lastRunAt?Bs(d.lastRunAt):"\u2014"})]},d.appId))]}),(0,c.jsxs)("div",{className:"wfc-monitor-section-title",children:[n("monitor.recentRuns")," (",De.recent.length,")"]}),De.recent.length===0?(0,c.jsx)("div",{className:"wfc-run-empty",children:n("monitor.empty")}):(0,c.jsx)("div",{className:"wfc-monitor-recent",children:De.recent.map(d=>(0,c.jsxs)("div",{className:"wfc-monitor-recent-row",children:[(0,c.jsx)("span",{className:`wfc-history-status is-${d.status}`,children:d.status==="success"?n("monitor.success"):d.cancelled?n("monitor.cancelled"):n("monitor.failed")}),(0,c.jsx)("span",{className:"wfc-monitor-recent-app",children:d.appName}),(0,c.jsxs)("span",{className:"wfc-monitor-recent-time",children:[Bs(d.startedAt)," \xB7 ",js(d.ms)]}),(0,c.jsx)("span",{className:"wfc-monitor-recent-preview",title:d.preview||void 0,children:d.preview||n("monitor.empty")})]},`${d.appId}-${d.id}`))})]}):(0,c.jsx)("div",{className:"wfc-run-empty",children:n("monitor.empty")})]})]})}),Lo&&(0,c.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:vc,children:(0,c.jsxs)("div",{className:"wfc-kb",role:"dialog","aria-modal":"true","aria-label":n("kb.title"),onClick:d=>d.stopPropagation(),children:[(0,c.jsxs)("div",{className:"wfc-monitor-head",children:[(0,c.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,c.jsx)("strong",{children:n("kb.title")}),(0,c.jsx)("span",{children:n("kb.subtitle")})]}),(0,c.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,c.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{vt(Kr??void 0)},disabled:Ur||ze!==null,children:n("kb.refresh")}),(0,c.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:vc,children:n("kb.close")})]})]}),(0,c.jsxs)("div",{className:"wfc-kb-body",children:[Wr&&(0,c.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:Wr}),(0,c.jsxs)("div",{className:"wfc-kb-layout",children:[(0,c.jsxs)("aside",{className:"wfc-kb-side",children:[(0,c.jsxs)("div",{className:"wfc-kb-section-title",children:[n("kb.title")," (",Yn.length,")"]}),(0,c.jsxs)("div",{className:"wfc-kb-create",children:[(0,c.jsx)("input",{value:zo,onChange:d=>Xr(d.target.value),placeholder:n("kb.name"),"aria-label":n("kb.name")}),(0,c.jsx)("input",{value:Bo,onChange:d=>Jr(d.target.value),placeholder:n("kb.description"),"aria-label":n("kb.description")}),(0,c.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{_m()},disabled:ze!==null,children:n("kb.create")})]}),(0,c.jsx)("div",{className:"wfc-kb-list",children:Ur&&Yn.length===0?(0,c.jsx)("div",{className:"wfc-run-empty",children:n("kb.loading")}):Yn.length===0?(0,c.jsx)("div",{className:"wfc-run-empty",children:n("kb.empty")}):Yn.map(d=>(0,c.jsxs)("button",{type:"button",className:`wfc-kb-item${d.id===Kr?" is-active":""}`,onClick:()=>Nm(d.id),title:d.description||d.name,children:[(0,c.jsx)("span",{className:"wfc-kb-item-name",children:d.name}),(0,c.jsxs)("span",{className:"wfc-kb-item-meta",children:[d.documentCount," docs \xB7 ",d.chunkCount," ",n("kb.chunks")]})]},d.id))})]}),(0,c.jsx)("section",{className:"wfc-kb-main",children:Xs&&!Ce?(0,c.jsx)("div",{className:"wfc-run-empty",children:n("kb.loading")}):Ce?(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("div",{className:"wfc-kb-detail-head",children:[(0,c.jsxs)("div",{className:"wfc-kb-detail-titles",children:[(0,c.jsx)("strong",{children:Ce.name}),Ce.description&&(0,c.jsx)("span",{children:Ce.description}),(0,c.jsxs)("small",{children:[Ce.documentCount," docs \xB7 ",Ce.chunkCount," ",n("kb.chunks")]})]}),(0,c.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:()=>{Em()},disabled:ze!==null,children:n("kb.kbDelete")})]}),(0,c.jsxs)("div",{className:"wfc-kb-section-title",children:[n("kb.documents")," (",Ce.documents.length,")"]}),(0,c.jsx)("div",{className:"wfc-kb-docs",children:Ce.documents.length===0?(0,c.jsx)("div",{className:"wfc-run-empty",children:n("kb.noDocs")}):Ce.documents.map(d=>(0,c.jsxs)("div",{className:"wfc-kb-doc",children:[(0,c.jsxs)("div",{className:"wfc-kb-doc-info",children:[(0,c.jsx)("strong",{children:d.title}),(0,c.jsxs)("small",{children:[d.chars," chars \xB7 ",d.chunks," ",n("kb.chunks")]})]}),(0,c.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Tm(d.id)},disabled:ze!==null,children:n("kb.docDelete")})]},d.id))}),(0,c.jsx)("div",{className:"wfc-kb-section-title",children:n("kb.addDoc")}),(0,c.jsxs)("div",{className:"wfc-kb-form",children:[(0,c.jsxs)("div",{className:"wfc-kb-form-tools",children:[(0,c.jsx)("input",{ref:Qr,type:"file",accept:".txt,.md,.markdown,.json,.csv,.log",style:{display:"none"},onChange:d=>{Mm(d)}}),(0,c.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Qr.current?.click(),disabled:ze!==null,children:n("kb.pickFile")}),(0,c.jsx)("span",{children:n("kb.pickFileHint")})]}),(0,c.jsx)("input",{value:jo,onChange:d=>Xn(d.target.value),placeholder:n("kb.docTitlePlaceholder"),"aria-label":n("kb.docTitle")}),(0,c.jsx)("textarea",{value:Jn,onChange:d=>Gn(d.target.value),placeholder:n("kb.docTextPlaceholder"),"aria-label":n("kb.docText"),rows:5}),(0,c.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{Cm()},disabled:ze!==null,children:n("kb.docAdd")})]}),(0,c.jsx)("div",{className:"wfc-kb-section-title",children:n("kb.testTitle")}),(0,c.jsxs)("div",{className:"wfc-kb-query",children:[(0,c.jsx)("input",{value:Fo,onChange:d=>Js(d.target.value),placeholder:n("kb.queryPlaceholder"),"aria-label":n("kb.query")}),(0,c.jsxs)("label",{className:"wfc-kb-topk",children:[(0,c.jsx)("span",{children:n("kb.topK")}),(0,c.jsx)("input",{type:"number",min:1,max:10,value:Ko,onChange:d=>Gs(Number(d.target.value)||3),"aria-label":n("kb.topK")})]}),(0,c.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{Am()},disabled:ze!==null,children:n(ze==="query"?"kb.searching":"kb.search")})]}),Rt&&(0,c.jsxs)("div",{className:"wfc-kb-results",ref:Zr,children:[(0,c.jsxs)("div",{className:"wfc-kb-result-meta",children:[Rt.totalChunks," ",n("kb.totalChunks")," \xB7 Top ",Rt.topK," \xB7 ",Rt.tookMs," ms"]}),Rt.hits.length===0?(0,c.jsx)("div",{className:"wfc-run-empty",children:n("kb.noHits")}):Rt.hits.map((d,k)=>(0,c.jsxs)("div",{className:"wfc-kb-hit",children:[(0,c.jsxs)("div",{className:"wfc-kb-hit-head",children:[(0,c.jsxs)("span",{className:"wfc-kb-hit-rank",children:["#",k+1]}),(0,c.jsx)("strong",{children:d.title}),(0,c.jsxs)("span",{className:"wfc-kb-hit-meta",children:["chunk ",d.chunkIndex+1," \xB7 ",n("kb.score")," ",d.score.toFixed(3)]})]}),(0,c.jsx)("div",{className:"wfc-kb-hit-text",children:d.text})]},`${d.documentId}-${d.chunkIndex}-${k}`))]})]}):(0,c.jsx)("div",{className:"wfc-run-empty",children:n("kb.selectHint")})})]})]})]})}),yt&&Ue&&F&&(0,c.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:gc,children:(0,c.jsxs)("div",{className:"wfc-single",role:"dialog","aria-modal":"true","aria-label":n("single.title"),onClick:d=>d.stopPropagation(),children:[(0,c.jsxs)("div",{className:"wfc-monitor-head",children:[(0,c.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,c.jsxs)("strong",{children:[n("single.title")," \xB7 ",F.title]}),(0,c.jsx)("span",{children:n("single.desc")})]}),(0,c.jsx)("span",{className:"wfc-monitor-head-actions",children:(0,c.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:gc,children:n("single.cancel")})})]}),(0,c.jsxs)("div",{className:"wfc-single-body",children:[(0,c.jsxs)("label",{className:"wfc-field",children:[(0,c.jsx)("span",{children:n("single.input")}),(0,c.jsx)("textarea",{value:st,onChange:d=>ut(d.target.value),rows:5,placeholder:"{{input}}"})]}),(0,c.jsx)("p",{className:"wfc-inspector-hint",children:n("single.note")}),(0,c.jsx)("div",{className:"wfc-single-actions",children:(0,c.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:km,disabled:S!==null,children:n("single.run")})})]})]})})]})}function nm(){return(0,c.jsxs)("svg",{viewBox:"0 0 20 20",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"1.4","aria-hidden":"true",children:[(0,c.jsx)("rect",{x:"2.2",y:"7.2",width:"5.6",height:"5.6",rx:"1.6"}),(0,c.jsx)("rect",{x:"12.2",y:"2.6",width:"5.6",height:"5.6",rx:"1.6"}),(0,c.jsx)("rect",{x:"12.2",y:"11.8",width:"5.6",height:"5.6",rx:"1.6"}),(0,c.jsx)("path",{d:"M7.8 10h1.6c1.1 0 1.6-.5 1.6-1.6V5.4h1.2M9.4 10h1.6c1.1 0 1.6.5 1.6 1.6v2.9h-0.4",strokeLinecap:"round",strokeLinejoin:"round"})]})}var Fx=["slots","locale"];function Kx(e){let t=e.locale;e.effect(()=>t.register(Hr,{zh:cc,en:Mx}),"workflow-canvas: locale dictionaries"),e.effect(()=>{let r=document.createElement("style");return r.dataset.plugin="dsh-workflow-canvas",r.textContent=`${$p}
${Lp}`,document.head.appendChild(r),()=>{r.remove()}},"workflow-canvas: styles");let n=t.bind(Hr),o=()=>(0,c.jsx)(ic,{children:(0,c.jsx)(tm,{locale:t})});e.slots.inject("main",()=>e.slots.register({name:"main",key:lc,locale:Hr},o)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:lc,order:20,locale:Hr,label:()=>n("panel")},nm))}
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
