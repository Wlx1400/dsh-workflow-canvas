var module = { exports: {} }; var exports = module.exports;Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
window.__ModuleLoader__.load({ id: "dsh-workflow-canvas", factory: (require) => {
"use strict";var jm=Object.create;var Go=Object.defineProperty;var Fm=Object.getOwnPropertyDescriptor;var Km=Object.getOwnPropertyNames;var qm=Object.getPrototypeOf,Um=Object.prototype.hasOwnProperty;var Wm=(e,n,t)=>n in e?Go(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var li=(e,n)=>()=>(n||e((n={exports:{}}).exports,n),n.exports),Ym=(e,n)=>{for(var t in n)Go(e,t,{get:n[t],enumerable:!0})},Sc=(e,n,t,o)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of Km(n))!Um.call(e,r)&&r!==t&&Go(e,r,{get:()=>n[r],enumerable:!(o=Fm(n,r))||o.enumerable});return e};var da=(e,n,t)=>(t=e!=null?jm(qm(e)):{},Sc(n||!e||!e.__esModule?Go(t,"default",{value:e,enumerable:!0}):t,e)),Jm=e=>Sc(Go({},"__esModule",{value:!0}),e);var fa=(e,n,t)=>Wm(e,typeof n!="symbol"?n+"":n,t);var uf=li(cf=>{"use strict";var Do=require("react");function Fb(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Kb=typeof Object.is=="function"?Object.is:Fb,qb=Do.useState,Ub=Do.useEffect,Wb=Do.useLayoutEffect,Yb=Do.useDebugValue;function Jb(e,n){var t=n(),o=qb({inst:{value:t,getSnapshot:n}}),r=o[0].inst,i=o[1];return Wb(function(){r.value=t,r.getSnapshot=n,Ql(r)&&i({inst:r})},[e,t,n]),Ub(function(){return Ql(r)&&i({inst:r}),e(function(){Ql(r)&&i({inst:r})})},[e]),Yb(t),t}function Ql(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Kb(e,t)}catch{return!0}}function Xb(e,n){return n()}var Gb=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?Xb:Jb;cf.useSyncExternalStore=Do.useSyncExternalStore!==void 0?Do.useSyncExternalStore:Gb});var ff=li((PC,df)=>{"use strict";df.exports=uf()});var mf=li(pf=>{"use strict";var Is=require("react"),Zb=ff();function Qb(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var e0=typeof Object.is=="function"?Object.is:Qb,t0=Zb.useSyncExternalStore,n0=Is.useRef,o0=Is.useEffect,r0=Is.useMemo,i0=Is.useDebugValue;pf.useSyncExternalStoreWithSelector=function(e,n,t,o,r){var i=n0(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=r0(function(){function c(g){if(!u){if(u=!0,p=g,g=o(g),r!==void 0&&s.hasValue){var y=s.value;if(r(y,g))return m=y}return m=g}if(y=m,e0(p,g))return y;var h=o(g);return r!==void 0&&r(y,h)?(p=g,y):(p=g,m=h)}var u=!1,p,m,f=t===void 0?null:t;return[function(){return c(n())},f===null?void 0:function(){return c(f())}]},[n,t,o,r]);var a=t0(e,i[0],i[1]);return o0(function(){s.hasValue=!0,s.value=a},[a]),i0(a),a}});var gf=li(($C,hf)=>{"use strict";hf.exports=mf()});var Yx={};Ym(Yx,{PANEL_ID:()=>lc,StudioIcon:()=>om,StudioNodeView:()=>gt,StudioPage:()=>nm,apply:()=>Wx,inject:()=>Ux,nodeTypes:()=>tm});module.exports=Jm(Yx);var P=da(require("react"),1);var ci=Symbol.for("yaml.alias"),ui=Symbol.for("yaml.document"),kt=Symbol.for("yaml.map"),pa=Symbol.for("yaml.pair"),at=Symbol.for("yaml.scalar"),Xt=Symbol.for("yaml.seq"),tt=Symbol.for("yaml.node.type"),St=e=>!!e&&typeof e=="object"&&e[tt]===ci,Lt=e=>!!e&&typeof e=="object"&&e[tt]===ui,Nt=e=>!!e&&typeof e=="object"&&e[tt]===kt,be=e=>!!e&&typeof e=="object"&&e[tt]===pa,we=e=>!!e&&typeof e=="object"&&e[tt]===at,_t=e=>!!e&&typeof e=="object"&&e[tt]===Xt;function Ne(e){if(e&&typeof e=="object")switch(e[tt]){case kt:case Xt:return!0}return!1}function ve(e){if(e&&typeof e=="object")switch(e[tt]){case ci:case kt:case at:case Xt:return!0}return!1}var di=e=>(we(e)||Ne(e))&&!!e.anchor;var ot=Symbol("break visit"),Nc=Symbol("skip children"),Ht=Symbol("remove node");function Vt(e,n){let t=_c(n);Lt(e)?no(null,e.contents,t,Object.freeze([e]))===Ht&&(e.contents=null):no(null,e,t,Object.freeze([]))}Vt.BREAK=ot;Vt.SKIP=Nc;Vt.REMOVE=Ht;function no(e,n,t,o){let r=Ec(e,n,t,o);if(ve(r)||be(r))return Cc(e,o,r),no(e,r,t,o);if(typeof r!="symbol"){if(Ne(n)){o=Object.freeze(o.concat(n));for(let i=0;i<n.items.length;++i){let s=no(i,n.items[i],t,o);if(typeof s=="number")i=s-1;else{if(s===ot)return ot;s===Ht&&(n.items.splice(i,1),i-=1)}}}else if(be(n)){o=Object.freeze(o.concat(n));let i=no("key",n.key,t,o);if(i===ot)return ot;i===Ht&&(n.key=null);let s=no("value",n.value,t,o);if(s===ot)return ot;s===Ht&&(n.value=null)}}return r}async function fi(e,n){let t=_c(n);Lt(e)?await oo(null,e.contents,t,Object.freeze([e]))===Ht&&(e.contents=null):await oo(null,e,t,Object.freeze([]))}fi.BREAK=ot;fi.SKIP=Nc;fi.REMOVE=Ht;async function oo(e,n,t,o){let r=await Ec(e,n,t,o);if(ve(r)||be(r))return Cc(e,o,r),oo(e,r,t,o);if(typeof r!="symbol"){if(Ne(n)){o=Object.freeze(o.concat(n));for(let i=0;i<n.items.length;++i){let s=await oo(i,n.items[i],t,o);if(typeof s=="number")i=s-1;else{if(s===ot)return ot;s===Ht&&(n.items.splice(i,1),i-=1)}}}else if(be(n)){o=Object.freeze(o.concat(n));let i=await oo("key",n.key,t,o);if(i===ot)return ot;i===Ht&&(n.key=null);let s=await oo("value",n.value,t,o);if(s===ot)return ot;s===Ht&&(n.value=null)}}return r}function _c(e){return typeof e=="object"&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function Ec(e,n,t,o){if(typeof t=="function")return t(e,n,o);if(Nt(n))return t.Map?.(e,n,o);if(_t(n))return t.Seq?.(e,n,o);if(be(n))return t.Pair?.(e,n,o);if(we(n))return t.Scalar?.(e,n,o);if(St(n))return t.Alias?.(e,n,o)}function Cc(e,n,t){let o=n[n.length-1];if(Ne(o))o.items[e]=t;else if(be(o))e==="key"?o.key=t:o.value=t;else if(Lt(o))o.contents=t;else{let r=St(o)?"alias":"scalar";throw new Error(`Cannot replace node with ${r} parent`)}}var Xm={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},Gm=e=>e.replace(/[!,[\]{}]/g,n=>Xm[n]),zt=class e{constructor(n,t){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,n),this.tags=Object.assign({},e.defaultTags,t)}clone(){let n=new e(this.yaml,this.tags);return n.docStart=this.docStart,n}atDocument(){let n=new e(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},e.defaultTags);break}return n}add(n,t){this.atNextDocument&&(this.yaml={explicit:e.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},e.defaultTags),this.atNextDocument=!1);let o=n.trim().split(/[ \t]+/),r=o.shift();switch(r){case"%TAG":{if(o.length!==2&&(t(0,"%TAG directive should contain exactly two parts"),o.length<2))return!1;let[i,s]=o;return this.tags[i]=s,!0}case"%YAML":{if(this.yaml.explicit=!0,o.length!==1)return t(0,"%YAML directive should contain exactly one part"),!1;let[i]=o;if(i==="1.1"||i==="1.2")return this.yaml.version=i,!0;{let s=/^\d+\.\d+$/.test(i);return t(6,`Unsupported YAML version ${i}`,s),!1}}default:return t(0,`Unknown directive ${r}`,!0),!1}}tagName(n,t){if(n==="!")return"!";if(n[0]!=="!")return t(`Not a valid tag: ${n}`),null;if(n[1]==="<"){let s=n.slice(2,-1);return s==="!"||s==="!!"?(t(`Verbatim tags aren't resolved, so ${n} is invalid.`),null):(n[n.length-1]!==">"&&t("Verbatim tags must end with a >"),s)}let[,o,r]=n.match(/^(.*!)([^!]*)$/s);r||t(`The ${n} tag has no suffix`);let i=this.tags[o];if(i)try{return i+decodeURIComponent(r)}catch(s){return t(String(s)),null}return o==="!"?n:(t(`Could not resolve tag: ${n}`),null)}tagString(n){for(let[t,o]of Object.entries(this.tags))if(n.startsWith(o))return t+Gm(n.substring(o.length));return n[0]==="!"?n:`!<${n}>`}toString(n){let t=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],o=Object.entries(this.tags),r;if(n&&o.length>0&&ve(n.contents)){let i={};Vt(n.contents,(s,a)=>{ve(a)&&a.tag&&(i[a.tag]=!0)}),r=Object.keys(i)}else r=[];for(let[i,s]of o)i==="!!"&&s==="tag:yaml.org,2002:"||(!n||r.some(a=>a.startsWith(s)))&&t.push(`%TAG ${i} ${s}`);return t.join(`
`)}};zt.defaultYaml={explicit:!1,version:"1.2"};zt.defaultTags={"!!":"tag:yaml.org,2002:"};function pi(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let t=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw new Error(t)}return!0}function ma(e){let n=new Set;return Vt(e,{Value(t,o){o.anchor&&n.add(o.anchor)}}),n}function ha(e,n){for(let t=1;;++t){let o=`${e}${t}`;if(!n.has(o))return o}}function Mc(e,n){let t=[],o=new Map,r=null;return{onAnchor:i=>{t.push(i),r??(r=ma(e));let s=ha(n,r);return r.add(s),s},setAnchors:()=>{for(let i of t){let s=o.get(i);if(typeof s=="object"&&s.anchor&&(we(s.node)||Ne(s.node)))s.node.anchor=s.anchor;else{let a=new Error("Failed to resolve repeated object (this should not happen)");throw a.source=i,a}}},sourceObjects:o}}function ln(e,n,t,o){if(o&&typeof o=="object")if(Array.isArray(o))for(let r=0,i=o.length;r<i;++r){let s=o[r],a=ln(e,o,String(r),s);a===void 0?delete o[r]:a!==s&&(o[r]=a)}else if(o instanceof Map)for(let r of Array.from(o.keys())){let i=o.get(r),s=ln(e,o,r,i);s===void 0?o.delete(r):s!==i&&o.set(r,s)}else if(o instanceof Set)for(let r of Array.from(o)){let i=ln(e,o,r,r);i===void 0?o.delete(r):i!==r&&(o.delete(r),o.add(i))}else for(let[r,i]of Object.entries(o)){let s=ln(e,o,r,i);s===void 0?delete o[r]:s!==i&&(o[r]=s)}return e.call(n,t,o)}function je(e,n,t){if(Array.isArray(e))return e.map((o,r)=>je(o,String(r),t));if(e&&typeof e.toJSON=="function"){if(!t||!di(e))return e.toJSON(n,t);let o={aliasCount:0,count:1,res:void 0};t.anchors.set(e,o),t.onCreate=i=>{o.res=i,delete t.onCreate};let r=e.toJSON(n,t);return t.onCreate&&t.onCreate(r),r}return typeof e=="bigint"&&!t?.keep?Number(e):e}var cn=class{constructor(n){Object.defineProperty(this,tt,{value:n})}clone(){let n=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(n.range=this.range.slice()),n}toJS(n,{mapAsMap:t,maxAliasCount:o,onAnchor:r,reviver:i}={}){if(!Lt(n))throw new TypeError("A document argument is required");let s={anchors:new Map,doc:n,keep:!0,mapAsMap:t===!0,mapKeyWarned:!1,maxAliasCount:typeof o=="number"?o:100},a=je(this,"",s);if(typeof r=="function")for(let{count:c,res:u}of s.anchors.values())r(u,c);return typeof i=="function"?ln(i,{"":a},"",a):a}};var Gt=class extends cn{constructor(n){super(ci),this.source=n,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(n,t){if(t?.maxAliasCount===0)throw new ReferenceError("Alias resolution is disabled");let o;t?.aliasResolveCache?o=t.aliasResolveCache:(o=[],Vt(n,{Node:(i,s)=>{(St(s)||di(s))&&o.push(s)}}),t&&(t.aliasResolveCache=o));let r;for(let i of o){if(i===this)break;i.anchor===this.source&&(r=i)}if(r&&t){let{anchors:i,doc:s,maxAliasCount:a}=t,c=i.get(r);if(c||(je(r,null,t),c=i.get(r)),c?.res===void 0){let u="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(u)}if(a>=0&&(c.count+=1,c.aliasCount===0&&(c.aliasCount=mi(s,r,i)),c.count*c.aliasCount>a)){let u="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(u)}}return r}toJSON(n,t){if(!t)return{source:this.source};let o=this.resolve(t.doc,t);if(!o){let r=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(r)}return t.anchors.get(o).res}toString(n,t,o){let r=`*${this.source}`;if(n){if(pi(this.source),n.options.verifyAliasOrder&&!n.anchors.has(this.source)){let i=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(i)}if(n.implicitKey)return`${r} `}return r}};function mi(e,n,t){if(St(n)){let o=n.resolve(e),r=t&&o&&t.get(o);return r?r.count*r.aliasCount:0}else if(Ne(n)){let o=0;for(let r of n.items){let i=mi(e,r,t);i>o&&(o=i)}return o}else if(be(n)){let o=mi(e,n.key,t),r=mi(e,n.value,t);return Math.max(o,r)}return 1}var hi=e=>!e||typeof e!="function"&&typeof e!="object",ne=class extends cn{constructor(n){super(at),this.value=n}toJSON(n,t){return t?.keep?this.value:je(this.value,n,t)}toString(){return String(this.value)}};ne.BLOCK_FOLDED="BLOCK_FOLDED";ne.BLOCK_LITERAL="BLOCK_LITERAL";ne.PLAIN="PLAIN";ne.QUOTE_DOUBLE="QUOTE_DOUBLE";ne.QUOTE_SINGLE="QUOTE_SINGLE";var Zm="tag:yaml.org,2002:";function Qm(e,n,t){if(n){let o=t.filter(i=>i.tag===n),r=o.find(i=>!i.format)??o[0];if(!r)throw new Error(`Tag ${n} not found`);return r}return t.find(o=>o.identify?.(e)&&!o.format)}function Zt(e,n,t){if(Lt(e)&&(e=e.contents),ve(e))return e;if(be(e)){let m=t.schema[kt].createNode?.(t.schema,null,t);return m.items.push(e),m}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<"u"&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:o,onAnchor:r,onTagObj:i,schema:s,sourceObjects:a}=t,c;if(o&&e&&typeof e=="object"){if(c=a.get(e),c)return c.anchor??(c.anchor=r(e)),new Gt(c.anchor);c={anchor:null,node:null},a.set(e,c)}n?.startsWith("!!")&&(n=Zm+n.slice(2));let u=Qm(e,n,s.tags);if(!u){if(e&&typeof e.toJSON=="function"&&(e=e.toJSON()),!e||typeof e!="object"){let m=new ne(e);return c&&(c.node=m),m}u=e instanceof Map?s[kt]:Symbol.iterator in Object(e)?s[Xt]:s[kt]}i&&(i(u),delete t.onTagObj);let p=u?.createNode?u.createNode(t.schema,e,t):typeof u?.nodeClass?.from=="function"?u.nodeClass.from(t.schema,e,t):new ne(e);return n?p.tag=n:u.default||(p.tag=u.tag),c&&(c.node=p),p}function Zo(e,n,t){let o=t;for(let r=n.length-1;r>=0;--r){let i=n[r];if(typeof i=="number"&&Number.isInteger(i)&&i>=0){let s=[];s[i]=o,o=s}else o=new Map([[i,o]])}return Zt(o,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:e,sourceObjects:new Map})}var io=e=>e==null||typeof e=="object"&&!!e[Symbol.iterator]().next().done,ro=class extends cn{constructor(n,t){super(n),Object.defineProperty(this,"schema",{value:t,configurable:!0,enumerable:!1,writable:!0})}clone(n){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return n&&(t.schema=n),t.items=t.items.map(o=>ve(o)||be(o)?o.clone(n):o),this.range&&(t.range=this.range.slice()),t}addIn(n,t){if(io(n))this.add(t);else{let[o,...r]=n,i=this.get(o,!0);if(Ne(i))i.addIn(r,t);else if(i===void 0&&this.schema)this.set(o,Zo(this.schema,r,t));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}deleteIn(n){let[t,...o]=n;if(o.length===0)return this.delete(t);let r=this.get(t,!0);if(Ne(r))return r.deleteIn(o);throw new Error(`Expected YAML collection at ${t}. Remaining path: ${o}`)}getIn(n,t){let[o,...r]=n,i=this.get(o,!0);return r.length===0?!t&&we(i)?i.value:i:Ne(i)?i.getIn(r,t):void 0}hasAllNullValues(n){return this.items.every(t=>{if(!be(t))return!1;let o=t.value;return o==null||n&&we(o)&&o.value==null&&!o.commentBefore&&!o.comment&&!o.tag})}hasIn(n){let[t,...o]=n;if(o.length===0)return this.has(t);let r=this.get(t,!0);return Ne(r)?r.hasIn(o):!1}setIn(n,t){let[o,...r]=n;if(r.length===0)this.set(o,t);else{let i=this.get(o,!0);if(Ne(i))i.setIn(r,t);else if(i===void 0&&this.schema)this.set(o,Zo(this.schema,r,t));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}};var Tc=e=>e.replace(/^(?!$)(?: $)?/gm,"#");function ft(e,n){return/^\n+$/.test(e)?e.substring(1):n?e.replace(/^(?! *$)/gm,n):e}var Bt=(e,n,t)=>e.endsWith(`
`)?ft(t,n):t.includes(`
`)?`
`+ft(t,n):(e.endsWith(" ")?"":" ")+t;var ga="flow",gi="block",Qo="quoted";function er(e,n,t="flow",{indentAtStart:o,lineWidth:r=80,minContentWidth:i=20,onFold:s,onOverflow:a}={}){if(!r||r<0)return e;r<i&&(i=0);let c=Math.max(1+i,1+r-n.length);if(e.length<=c)return e;let u=[],p={},m=r-n.length;typeof o=="number"&&(o>r-Math.max(2,i)?u.push(0):m=r-o);let f,g,y=!1,h=-1,w=-1,b=-1;t===gi&&(h=Ac(e,h,n.length),h!==-1&&(m=h+c));for(let v;v=e[h+=1];){if(t===Qo&&v==="\\"){switch(w=h,e[h+1]){case"x":h+=3;break;case"u":h+=5;break;case"U":h+=9;break;default:h+=1}b=h}if(v===`
`)t===gi&&(h=Ac(e,h,n.length)),m=h+n.length+c,f=void 0;else{if(v===" "&&g&&g!==" "&&g!==`
`&&g!=="	"){let k=e[h+1];k&&k!==" "&&k!==`
`&&k!=="	"&&(f=h)}if(h>=m)if(f)u.push(f),m=f+c,f=void 0;else if(t===Qo){for(;g===" "||g==="	";)g=v,v=e[h+=1],y=!0;let k=h>b+1?h-2:w-1;if(p[k])return e;u.push(k),p[k]=!0,m=k+c,f=void 0}else y=!0}g=v}if(y&&a&&a(),u.length===0)return e;s&&s();let N=e.slice(0,u[0]);for(let v=0;v<u.length;++v){let k=u[v],S=u[v+1]||e.length;k===0?N=`
${n}${e.slice(0,S)}`:(t===Qo&&p[k]&&(N+=`${e[k]}\\`),N+=`
${n}${e.slice(k+1,S)}`)}return N}function Ac(e,n,t){let o=n,r=n+1,i=e[r];for(;i===" "||i==="	";)if(n<r+t)i=e[++n];else{do i=e[++n];while(i&&i!==`
`);o=n,r=n+1,i=e[r]}return o}var yi=(e,n)=>({indentAtStart:n?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),bi=e=>/^(%|---|\.\.\.)/m.test(e);function eh(e,n,t){if(!n||n<0)return!1;let o=n-t,r=e.length;if(r<=o)return!1;for(let i=0,s=0;i<r;++i)if(e[i]===`
`){if(i-s>o)return!0;if(s=i+1,r-s<=o)return!1}return!0}function tr(e,n){let t=JSON.stringify(e);if(n.options.doubleQuotedAsJSON)return t;let{implicitKey:o}=n,r=n.options.doubleQuotedMinMultiLineLength,i=n.indent||(bi(e)?"  ":""),s="",a=0;for(let c=0,u=t[c];u;u=t[++c])if(u===" "&&t[c+1]==="\\"&&t[c+2]==="n"&&(s+=t.slice(a,c)+"\\ ",c+=1,a=c,u="\\"),u==="\\")switch(t[c+1]){case"u":{s+=t.slice(a,c);let p=t.substr(c+2,4);switch(p){case"0000":s+="\\0";break;case"0007":s+="\\a";break;case"000b":s+="\\v";break;case"001b":s+="\\e";break;case"0085":s+="\\N";break;case"00a0":s+="\\_";break;case"2028":s+="\\L";break;case"2029":s+="\\P";break;default:p.substr(0,2)==="00"?s+="\\x"+p.substr(2):s+=t.substr(c,6)}c+=5,a=c+1}break;case"n":if(o||t[c+2]==='"'||t.length<r)c+=1;else{for(s+=t.slice(a,c)+`

`;t[c+2]==="\\"&&t[c+3]==="n"&&t[c+4]!=='"';)s+=`
`,c+=2;s+=i,t[c+2]===" "&&(s+="\\"),c+=1,a=c+1}break;default:c+=1}return s=a?s+t.slice(a):t,o?s:er(s,i,Qo,yi(n,!1))}function wa(e,n){if(n.options.singleQuote===!1||n.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return tr(e,n);let t=n.indent||(bi(e)?"  ":""),o="'"+e.replace(/'/g,"''").replace(/\n+/g,`$&
${t}`)+"'";return n.implicitKey?o:er(o,t,ga,yi(n,!1))}function so(e,n){let{singleQuote:t}=n.options,o;if(t===!1)o=tr;else{let r=e.includes('"'),i=e.includes("'");r&&!i?o=wa:i&&!r?o=tr:o=t?wa:tr}return o(e,n)}var ya;try{ya=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{ya=/\n+(?!\n|$)/g}function wi({comment:e,type:n,value:t},o,r,i){let{blockQuote:s,commentString:a,lineWidth:c}=o.options;if(!s||/\n[\t ]+$/.test(t))return so(t,o);let u=o.indent||(o.forceBlockIndent||bi(t)?"  ":""),p=s==="literal"?!0:s==="folded"||n===ne.BLOCK_FOLDED?!1:n===ne.BLOCK_LITERAL?!0:!eh(t,c,u.length);if(!t)return p?`|
`:`>
`;let m,f;for(f=t.length;f>0;--f){let S=t[f-1];if(S!==`
`&&S!=="	"&&S!==" ")break}let g=t.substring(f),y=g.indexOf(`
`);y===-1?m="-":t===g||y!==g.length-1?(m="+",i&&i()):m="",g&&(t=t.slice(0,-g.length),g[g.length-1]===`
`&&(g=g.slice(0,-1)),g=g.replace(ya,`$&${u}`));let h=!1,w,b=-1;for(w=0;w<t.length;++w){let S=t[w];if(S===" ")h=!0;else if(S===`
`)b=w;else break}let N=t.substring(0,b<w?b+1:w);N&&(t=t.substring(N.length),N=N.replace(/\n+/g,`$&${u}`));let k=(h?u?"2":"1":"")+m;if(e&&(k+=" "+a(e.replace(/ ?[\r\n]+/g," ")),r&&r()),!p){let S=t.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${u}`),E=!1,T=yi(o,!0);s!=="folded"&&n!==ne.BLOCK_FOLDED&&(T.onOverflow=()=>{E=!0});let M=er(`${N}${S}${g}`,u,gi,T);if(!E)return`>${k}
${u}${M}`}return t=t.replace(/\n+/g,`$&${u}`),`|${k}
${u}${N}${t}${g}`}function th(e,n,t,o){let{type:r,value:i}=e,{actualString:s,implicitKey:a,indent:c,indentStep:u,inFlow:p}=n;if(a&&i.includes(`
`)||p&&/[[\]{},]/.test(i))return so(i,n);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(i))return a||p||!i.includes(`
`)?so(i,n):wi(e,n,t,o);if(!a&&!p&&r!==ne.PLAIN&&i.includes(`
`))return wi(e,n,t,o);if(bi(i)){if(c==="")return n.forceBlockIndent=!0,wi(e,n,t,o);if(a&&c===u)return so(i,n)}let m=i.replace(/\n+/g,`$&
${c}`);if(s){let f=h=>h.default&&h.tag!=="tag:yaml.org,2002:str"&&h.test?.test(m),{compat:g,tags:y}=n.doc.schema;if(y.some(f)||g?.some(f))return so(i,n)}return a?m:er(m,c,ga,yi(n,!1))}function An(e,n,t,o){let{implicitKey:r,inFlow:i}=n,s=typeof e.value=="string"?e:Object.assign({},e,{value:String(e.value)}),{type:a}=e;a!==ne.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(s.value)&&(a=ne.QUOTE_DOUBLE);let c=p=>{switch(p){case ne.BLOCK_FOLDED:case ne.BLOCK_LITERAL:return r||i?so(s.value,n):wi(s,n,t,o);case ne.QUOTE_DOUBLE:return tr(s.value,n);case ne.QUOTE_SINGLE:return wa(s.value,n);case ne.PLAIN:return th(s,n,t,o);default:return null}},u=c(a);if(u===null){let{defaultKeyType:p,defaultStringType:m}=n.options,f=r&&p||m;if(u=c(f),u===null)throw new Error(`Unsupported default string type ${f}`)}return u}function vi(e,n){let t=Object.assign({blockQuote:!0,commentString:Tc,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},e.schema.toStringOptions,n),o;switch(t.collectionStyle){case"block":o=!1;break;case"flow":o=!0;break;default:o=null}return{anchors:new Set,doc:e,flowCollectionPadding:t.flowCollectionPadding?" ":"",indent:"",indentStep:typeof t.indent=="number"?" ".repeat(t.indent):"  ",inFlow:o,options:t}}function nh(e,n){if(n.tag){let r=e.filter(i=>i.tag===n.tag);if(r.length>0)return r.find(i=>i.format===n.format)??r[0]}let t,o;if(we(n)){o=n.value;let r=e.filter(i=>i.identify?.(o));if(r.length>1){let i=r.filter(s=>s.test);i.length>0&&(r=i)}t=r.find(i=>i.format===n.format)??r.find(i=>!i.format)}else o=n,t=e.find(r=>r.nodeClass&&o instanceof r.nodeClass);if(!t){let r=o?.constructor?.name??(o===null?"null":typeof o);throw new Error(`Tag not resolved for ${r} value`)}return t}function oh(e,n,{anchors:t,doc:o}){if(!o.directives)return"";let r=[],i=(we(e)||Ne(e))&&e.anchor;i&&pi(i)&&(t.add(i),r.push(`&${i}`));let s=e.tag??(n.default?null:n.tag);return s&&r.push(o.directives.tagString(s)),r.join(" ")}function Qt(e,n,t,o){if(be(e))return e.toString(n,t,o);if(St(e)){if(n.doc.directives)return e.toString(n);if(n.resolvedAliases?.has(e))throw new TypeError("Cannot stringify circular structure without alias nodes");n.resolvedAliases?n.resolvedAliases.add(e):n.resolvedAliases=new Set([e]),e=e.resolve(n.doc)}let r,i=ve(e)?e:n.doc.createNode(e,{onTagObj:c=>r=c});r??(r=nh(n.doc.schema.tags,i));let s=oh(i,r,n);s.length>0&&(n.indentAtStart=(n.indentAtStart??0)+s.length+1);let a=typeof r.stringify=="function"?r.stringify(i,n,t,o):we(i)?An(i,n,t,o):i.toString(n,t,o);return s?we(i)||a[0]==="{"||a[0]==="["?`${s} ${a}`:`${s}
${n.indent}${a}`:a}function Ic({key:e,value:n},t,o,r){let{allNullValues:i,doc:s,indent:a,indentStep:c,options:{commentString:u,indentSeq:p,simpleKeys:m}}=t,f=ve(e)&&e.comment||null;if(m){if(f)throw new Error("With simple keys, key nodes cannot have comments");if(Ne(e)||!ve(e)&&typeof e=="object"){let T="With simple keys, collection cannot be used as a key value";throw new Error(T)}}let g=!m&&(!e||f&&n==null&&!t.inFlow||Ne(e)||(we(e)?e.type===ne.BLOCK_FOLDED||e.type===ne.BLOCK_LITERAL:typeof e=="object"));t=Object.assign({},t,{allNullValues:!1,implicitKey:!g&&(m||!i),indent:a+c});let y=!1,h=!1,w=Qt(e,t,()=>y=!0,()=>h=!0);if(!g&&!t.inFlow&&w.length>1024){if(m)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");g=!0}if(t.inFlow){if(i||n==null)return y&&o&&o(),w===""?"?":g?`? ${w}`:w}else if(i&&!m||n==null&&g)return w=`? ${w}`,f&&!y?w+=Bt(w,t.indent,u(f)):h&&r&&r(),w;y&&(f=null),g?(f&&(w+=Bt(w,t.indent,u(f))),w=`? ${w}
${a}:`):(w=`${w}:`,f&&(w+=Bt(w,t.indent,u(f))));let b,N,v;ve(n)?(b=!!n.spaceBefore,N=n.commentBefore,v=n.comment):(b=!1,N=null,v=null,n&&typeof n=="object"&&(n=s.createNode(n))),t.implicitKey=!1,!g&&!f&&we(n)&&(t.indentAtStart=w.length+1),h=!1,!p&&c.length>=2&&!t.inFlow&&!g&&_t(n)&&!n.flow&&!n.tag&&!n.anchor&&(t.indent=t.indent.substring(2));let k=!1,S=Qt(n,t,()=>k=!0,()=>h=!0),E=" ";if(f||b||N){if(E=b?`
`:"",N){let T=u(N);E+=`
${ft(T,t.indent)}`}S===""&&!t.inFlow?E===`
`&&v&&(E=`

`):E+=`
${t.indent}`}else if(!g&&Ne(n)){let T=S[0],M=S.indexOf(`
`),O=M!==-1,U=t.inFlow??n.flow??n.items.length===0;if(O||!U){let V=!1;if(O&&(T==="&"||T==="!")){let q=S.indexOf(" ");T==="&"&&q!==-1&&q<M&&S[q+1]==="!"&&(q=S.indexOf(" ",q+1)),(q===-1||M<q)&&(V=!0)}V||(E=`
${t.indent}`)}}else(S===""||S[0]===`
`)&&(E="");return w+=E+S,t.inFlow?k&&o&&o():v&&!k?w+=Bt(w,t.indent,u(v)):h&&r&&r(),w}function xi(e,n){(e==="debug"||e==="warn")&&console.warn(n)}var ki="<<",Et={identify:e=>e===ki||typeof e=="symbol"&&e.description===ki,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new ne(Symbol(ki)),{addToJSMap:va}),stringify:()=>ki},Dc=(e,n)=>(Et.identify(n)||we(n)&&(!n.type||n.type===ne.PLAIN)&&Et.identify(n.value))&&e?.doc.schema.tags.some(t=>t.tag===Et.tag&&t.default);function va(e,n,t){let o=Oc(e,t);if(_t(o))for(let r of o.items)ba(e,n,r);else if(Array.isArray(o))for(let r of o)ba(e,n,r);else ba(e,n,o)}function ba(e,n,t){let o=Oc(e,t);if(!Nt(o))throw new Error("Merge sources must be maps or map aliases");let r=o.toJSON(null,e,Map);for(let[i,s]of r)n instanceof Map?n.has(i)||n.set(i,s):n instanceof Set?n.add(i):Object.prototype.hasOwnProperty.call(n,i)||Object.defineProperty(n,i,{value:s,writable:!0,enumerable:!0,configurable:!0});return n}function Oc(e,n){return e&&St(n)?n.resolve(e.doc,e):n}function Si(e,n,{key:t,value:o}){if(ve(t)&&t.addToJSMap)t.addToJSMap(e,n,o);else if(Dc(e,t))va(e,n,o);else{let r=je(t,"",e);if(n instanceof Map)n.set(r,je(o,r,e));else if(n instanceof Set)n.add(r);else{let i=rh(t,r,e),s=je(o,i,e);i in n?Object.defineProperty(n,i,{value:s,writable:!0,enumerable:!0,configurable:!0}):n[i]=s}}return n}function rh(e,n,t){if(n===null)return"";if(typeof n!="object")return String(n);if(ve(e)&&t?.doc){let o=vi(t.doc,{});o.anchors=new Set;for(let i of t.anchors.keys())o.anchors.add(i.anchor);o.inFlow=!0,o.inStringifyKey=!0;let r=e.toString(o);if(!t.mapKeyWarned){let i=JSON.stringify(r);i.length>40&&(i=i.substring(0,36)+'..."'),xi(t.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${i}. Set mapAsMap: true to use object keys.`),t.mapKeyWarned=!0}return r}return JSON.stringify(n)}function ao(e,n,t){let o=Zt(e,void 0,t),r=Zt(n,void 0,t);return new Pe(o,r)}var Pe=class e{constructor(n,t=null){Object.defineProperty(this,tt,{value:pa}),this.key=n,this.value=t}clone(n){let{key:t,value:o}=this;return ve(t)&&(t=t.clone(n)),ve(o)&&(o=o.clone(n)),new e(t,o)}toJSON(n,t){let o=t?.mapAsMap?new Map:{};return Si(t,o,this)}toString(n,t,o){return n?.doc?Ic(this,n,t,o):JSON.stringify(this)}};function _i(e,n,t){return(n.inFlow??e.flow?sh:ih)(e,n,t)}function ih({comment:e,items:n},t,{blockItemPrefix:o,flowChars:r,itemIndent:i,onChompKeep:s,onComment:a}){let{indent:c,options:{commentString:u}}=t,p=Object.assign({},t,{indent:i,type:null}),m=!1,f=[];for(let y=0;y<n.length;++y){let h=n[y],w=null;if(ve(h))!m&&h.spaceBefore&&f.push(""),Ni(t,f,h.commentBefore,m),h.comment&&(w=h.comment);else if(be(h)){let N=ve(h.key)?h.key:null;N&&(!m&&N.spaceBefore&&f.push(""),Ni(t,f,N.commentBefore,m))}m=!1;let b=Qt(h,p,()=>w=null,()=>m=!0);w&&(b+=Bt(b,i,u(w))),m&&w&&(m=!1),f.push(o+b)}let g;if(f.length===0)g=r.start+r.end;else{g=f[0];for(let y=1;y<f.length;++y){let h=f[y];g+=h?`
${c}${h}`:`
`}}return e?(g+=`
`+ft(u(e),c),a&&a()):m&&s&&s(),g}function sh({items:e},n,{flowChars:t,itemIndent:o}){let{indent:r,indentStep:i,flowCollectionPadding:s,options:{commentString:a}}=n;o+=i;let c=Object.assign({},n,{indent:o,inFlow:!0,type:null}),u=!1,p=0,m=[];for(let y=0;y<e.length;++y){let h=e[y],w=null;if(ve(h))h.spaceBefore&&m.push(""),Ni(n,m,h.commentBefore,!1),h.comment&&(w=h.comment);else if(be(h)){let N=ve(h.key)?h.key:null;N&&(N.spaceBefore&&m.push(""),Ni(n,m,N.commentBefore,!1),N.comment&&(u=!0));let v=ve(h.value)?h.value:null;v?(v.comment&&(w=v.comment),v.commentBefore&&(u=!0)):h.value==null&&N?.comment&&(w=N.comment)}w&&(u=!0);let b=Qt(h,c,()=>w=null);u||(u=m.length>p||b.includes(`
`)),y<e.length-1?b+=",":n.options.trailingComma&&(n.options.lineWidth>0&&(u||(u=m.reduce((N,v)=>N+v.length+2,2)+(b.length+2)>n.options.lineWidth)),u&&(b+=",")),w&&(b+=Bt(b,o,a(w))),m.push(b),p=m.length}let{start:f,end:g}=t;if(m.length===0)return f+g;if(!u){let y=m.reduce((h,w)=>h+w.length+2,2);u=n.options.lineWidth>0&&y>n.options.lineWidth}if(u){let y=f;for(let h of m)y+=h?`
${i}${r}${h}`:`
`;return`${y}
${r}${g}`}else return`${f}${s}${m.join(" ")}${s}${g}`}function Ni({indent:e,options:{commentString:n}},t,o,r){if(o&&r&&(o=o.replace(/^\n+/,"")),o){let i=ft(n(o),e);t.push(i.trimStart())}}function un(e,n){let t=we(n)?n.value:n;for(let o of e)if(be(o)&&(o.key===n||o.key===t||we(o.key)&&o.key.value===t))return o}var He=class extends ro{static get tagName(){return"tag:yaml.org,2002:map"}constructor(n){super(kt,n),this.items=[]}static from(n,t,o){let{keepUndefined:r,replacer:i}=o,s=new this(n),a=(c,u)=>{if(typeof i=="function")u=i.call(t,c,u);else if(Array.isArray(i)&&!i.includes(c))return;(u!==void 0||r)&&s.items.push(ao(c,u,o))};if(t instanceof Map)for(let[c,u]of t)a(c,u);else if(t&&typeof t=="object")for(let c of Object.keys(t))a(c,t[c]);return typeof n.sortMapEntries=="function"&&s.items.sort(n.sortMapEntries),s}add(n,t){let o;be(n)?o=n:!n||typeof n!="object"||!("key"in n)?o=new Pe(n,n?.value):o=new Pe(n.key,n.value);let r=un(this.items,o.key),i=this.schema?.sortMapEntries;if(r){if(!t)throw new Error(`Key ${o.key} already set`);we(r.value)&&hi(o.value)?r.value.value=o.value:r.value=o.value}else if(i){let s=this.items.findIndex(a=>i(o,a)<0);s===-1?this.items.push(o):this.items.splice(s,0,o)}else this.items.push(o)}delete(n){let t=un(this.items,n);return t?this.items.splice(this.items.indexOf(t),1).length>0:!1}get(n,t){let r=un(this.items,n)?.value;return(!t&&we(r)?r.value:r)??void 0}has(n){return!!un(this.items,n)}set(n,t){this.add(new Pe(n,t),!0)}toJSON(n,t,o){let r=o?new o:t?.mapAsMap?new Map:{};t?.onCreate&&t.onCreate(r);for(let i of this.items)Si(t,r,i);return r}toString(n,t,o){if(!n)return JSON.stringify(this);for(let r of this.items)if(!be(r))throw new Error(`Map items must all be pairs; found ${JSON.stringify(r)} instead`);return!n.allNullValues&&this.hasAllNullValues(!1)&&(n=Object.assign({},n,{allNullValues:!0})),_i(this,n,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:n.indent||"",onChompKeep:o,onComment:t})}};var Ct={collection:"map",default:!0,nodeClass:He,tag:"tag:yaml.org,2002:map",resolve(e,n){return Nt(e)||n("Expected a mapping for this tag"),e},createNode:(e,n,t)=>He.from(e,n,t)};var Ge=class extends ro{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(n){super(Xt,n),this.items=[]}add(n){this.items.push(n)}delete(n){let t=Ei(n);return typeof t!="number"?!1:this.items.splice(t,1).length>0}get(n,t){let o=Ei(n);if(typeof o!="number")return;let r=this.items[o];return!t&&we(r)?r.value:r}has(n){let t=Ei(n);return typeof t=="number"&&t<this.items.length}set(n,t){let o=Ei(n);if(typeof o!="number")throw new Error(`Expected a valid index, not ${n}.`);let r=this.items[o];we(r)&&hi(t)?r.value=t:this.items[o]=t}toJSON(n,t){let o=[];t?.onCreate&&t.onCreate(o);let r=0;for(let i of this.items)o.push(je(i,String(r++),t));return o}toString(n,t,o){return n?_i(this,n,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(n.indent||"")+"  ",onChompKeep:o,onComment:t}):JSON.stringify(this)}static from(n,t,o){let{replacer:r}=o,i=new this(n);if(t&&Symbol.iterator in Object(t)){let s=0;for(let a of t){if(typeof r=="function"){let c=t instanceof Set?a:String(s++);a=r.call(t,c,a)}i.items.push(Zt(a,void 0,o))}}return i}};function Ei(e){let n=we(e)?e.value:e;return n&&typeof n=="string"&&(n=Number(n)),typeof n=="number"&&Number.isInteger(n)&&n>=0?n:null}var Mt={collection:"seq",default:!0,nodeClass:Ge,tag:"tag:yaml.org,2002:seq",resolve(e,n){return _t(e)||n("Expected a sequence for this tag"),e},createNode:(e,n,t)=>Ge.from(e,n,t)};var dn={identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify(e,n,t,o){return n=Object.assign({actualString:!0},n),An(e,n,t,o)}};var In={identify:e=>e==null,createNode:()=>new ne(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new ne(null),stringify:({source:e},n)=>typeof e=="string"&&In.test.test(e)?e:n.options.nullStr};var nr={identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new ne(e[0]==="t"||e[0]==="T"),stringify({source:e,value:n},t){if(e&&nr.test.test(e)){let o=e[0]==="t"||e[0]==="T";if(n===o)return e}return n?t.options.trueStr:t.options.falseStr}};function Ze({format:e,minFractionDigits:n,tag:t,value:o}){if(typeof o=="bigint")return String(o);let r=typeof o=="number"?o:Number(o);if(!isFinite(r))return isNaN(r)?".nan":r<0?"-.inf":".inf";let i=Object.is(o,-0)?"-0":JSON.stringify(o);if(!e&&n&&(!t||t==="tag:yaml.org,2002:float")&&/^-?\d/.test(i)&&!i.includes("e")){let s=i.indexOf(".");s<0&&(s=i.length,i+=".");let a=n-(i.length-s-1);for(;a-- >0;)i+="0"}return i}var Ci={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Ze},Mi={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let n=Number(e.value);return isFinite(n)?n.toExponential():Ze(e)}},Ti={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let n=new ne(parseFloat(e)),t=e.indexOf(".");return t!==-1&&e[e.length-1]==="0"&&(n.minFractionDigits=e.length-t-1),n},stringify:Ze};var Ai=e=>typeof e=="bigint"||Number.isInteger(e),xa=(e,n,t,{intAsBigInt:o})=>o?BigInt(e):parseInt(e.substring(n),t);function Pc(e,n,t){let{value:o}=e;return Ai(o)&&o>=0?t+o.toString(n):Ze(e)}var Ii={identify:e=>Ai(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(e,n,t)=>xa(e,2,8,t),stringify:e=>Pc(e,8,"0o")},Di={identify:Ai,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(e,n,t)=>xa(e,0,10,t),stringify:Ze},Oi={identify:e=>Ai(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(e,n,t)=>xa(e,2,16,t),stringify:e=>Pc(e,16,"0x")};var Rc=[Ct,Mt,dn,In,nr,Ii,Di,Oi,Ci,Mi,Ti];function $c(e){return typeof e=="bigint"||Number.isInteger(e)}var Pi=({value:e})=>JSON.stringify(e),ah=[{identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify:Pi},{identify:e=>e==null,createNode:()=>new ne(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:Pi},{identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:e=>e==="true",stringify:Pi},{identify:$c,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,n,{intAsBigInt:t})=>t?BigInt(e):parseInt(e,10),stringify:({value:e})=>$c(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:Pi}],lh={default:!0,tag:"",test:/^/,resolve(e,n){return n(`Unresolved plain scalar ${JSON.stringify(e)}`),e}},Lc=[Ct,Mt].concat(ah,lh);var or={identify:e=>e instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(e,n){if(typeof atob=="function"){let t=atob(e.replace(/[\n\r]/g,"")),o=new Uint8Array(t.length);for(let r=0;r<t.length;++r)o[r]=t.charCodeAt(r);return o}else return n("This environment does not support reading binary tags; either Buffer or atob is required"),e},stringify({comment:e,type:n,value:t},o,r,i){if(!t)return"";let s=t,a;if(typeof btoa=="function"){let c="";for(let u=0;u<s.length;++u)c+=String.fromCharCode(s[u]);a=btoa(c)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(n??(n=ne.BLOCK_LITERAL),n!==ne.QUOTE_DOUBLE){let c=Math.max(o.options.lineWidth-o.indent.length,o.options.minContentWidth),u=Math.ceil(a.length/c),p=new Array(u);for(let m=0,f=0;m<u;++m,f+=c)p[m]=a.substr(f,c);a=p.join(n===ne.BLOCK_LITERAL?`
`:" ")}return An({comment:e,type:n,value:a},o,r,i)}};function ka(e,n){if(_t(e))for(let t=0;t<e.items.length;++t){let o=e.items[t];if(!be(o)){if(Nt(o)){o.items.length>1&&n("Each pair must have its own sequence indicator");let r=o.items[0]||new Pe(new ne(null));if(o.commentBefore&&(r.key.commentBefore=r.key.commentBefore?`${o.commentBefore}
${r.key.commentBefore}`:o.commentBefore),o.comment){let i=r.value??r.key;i.comment=i.comment?`${o.comment}
${i.comment}`:o.comment}o=r}e.items[t]=be(o)?o:new Pe(o)}}else n("Expected a sequence for this tag");return e}function Sa(e,n,t){let{replacer:o}=t,r=new Ge(e);r.tag="tag:yaml.org,2002:pairs";let i=0;if(n&&Symbol.iterator in Object(n))for(let s of n){typeof o=="function"&&(s=o.call(n,String(i++),s));let a,c;if(Array.isArray(s))if(s.length===2)a=s[0],c=s[1];else throw new TypeError(`Expected [key, value] tuple: ${s}`);else if(s&&s instanceof Object){let u=Object.keys(s);if(u.length===1)a=u[0],c=s[a];else throw new TypeError(`Expected tuple with one key, not ${u.length} keys`)}else a=s;r.items.push(ao(a,c,t))}return r}var rr={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:ka,createNode:Sa};var lo=class e extends Ge{constructor(){super(),this.add=He.prototype.add.bind(this),this.delete=He.prototype.delete.bind(this),this.get=He.prototype.get.bind(this),this.has=He.prototype.has.bind(this),this.set=He.prototype.set.bind(this),this.tag=e.tag}toJSON(n,t){if(!t)return super.toJSON(n);let o=new Map;t?.onCreate&&t.onCreate(o);for(let r of this.items){let i,s;if(be(r)?(i=je(r.key,"",t),s=je(r.value,i,t)):i=je(r,"",t),o.has(i))throw new Error("Ordered maps must not include duplicate keys");o.set(i,s)}return o}static from(n,t,o){let r=Sa(n,t,o),i=new this;return i.items=r.items,i}};lo.tag="tag:yaml.org,2002:omap";var ir={collection:"seq",identify:e=>e instanceof Map,nodeClass:lo,default:!1,tag:"tag:yaml.org,2002:omap",resolve(e,n){let t=ka(e,n),o=[];for(let{key:r}of t.items)we(r)&&(o.includes(r.value)?n(`Ordered maps must not include duplicate keys: ${r.value}`):o.push(r.value));return Object.assign(new lo,t)},createNode:(e,n,t)=>lo.from(e,n,t)};function Hc({value:e,source:n},t){return n&&(e?Na:_a).test.test(n)?n:e?t.options.trueStr:t.options.falseStr}var Na={identify:e=>e===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new ne(!0),stringify:Hc},_a={identify:e=>e===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new ne(!1),stringify:Hc};var Vc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Ze},zc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,"")),stringify(e){let n=Number(e.value);return isFinite(n)?n.toExponential():Ze(e)}},Bc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let n=new ne(parseFloat(e.replace(/_/g,""))),t=e.indexOf(".");if(t!==-1){let o=e.substring(t+1).replace(/_/g,"");o[o.length-1]==="0"&&(n.minFractionDigits=o.length)}return n},stringify:Ze};var sr=e=>typeof e=="bigint"||Number.isInteger(e);function Ri(e,n,t,{intAsBigInt:o}){let r=e[0];if((r==="-"||r==="+")&&(n+=1),e=e.substring(n).replace(/_/g,""),o){switch(t){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`;break}let s=BigInt(e);return r==="-"?BigInt(-1)*s:s}let i=parseInt(e,t);return r==="-"?-1*i:i}function Ea(e,n,t){let{value:o}=e;if(sr(o)){let r=o.toString(n);return o<0?"-"+t+r.substr(1):t+r}return Ze(e)}var jc={identify:sr,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(e,n,t)=>Ri(e,2,2,t),stringify:e=>Ea(e,2,"0b")},Fc={identify:sr,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(e,n,t)=>Ri(e,1,8,t),stringify:e=>Ea(e,8,"0")},Kc={identify:sr,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,n,t)=>Ri(e,0,10,t),stringify:Ze},qc={identify:sr,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,n,t)=>Ri(e,2,16,t),stringify:e=>Ea(e,16,"0x")};var co=class e extends He{constructor(n){super(n),this.tag=e.tag}add(n){let t;be(n)?t=n:n&&typeof n=="object"&&"key"in n&&"value"in n&&n.value===null?t=new Pe(n.key,null):t=new Pe(n,null),un(this.items,t.key)||this.items.push(t)}get(n,t){let o=un(this.items,n);return!t&&be(o)?we(o.key)?o.key.value:o.key:o}set(n,t){if(typeof t!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);let o=un(this.items,n);o&&!t?this.items.splice(this.items.indexOf(o),1):!o&&t&&this.items.push(new Pe(n))}toJSON(n,t){return super.toJSON(n,t,Set)}toString(n,t,o){if(!n)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},n,{allNullValues:!0}),t,o);throw new Error("Set items must all have null values")}static from(n,t,o){let{replacer:r}=o,i=new this(n);if(t&&Symbol.iterator in Object(t))for(let s of t)typeof r=="function"&&(s=r.call(t,s,s)),i.items.push(ao(s,null,o));return i}};co.tag="tag:yaml.org,2002:set";var ar={collection:"map",identify:e=>e instanceof Set,nodeClass:co,default:!1,tag:"tag:yaml.org,2002:set",createNode:(e,n,t)=>co.from(e,n,t),resolve(e,n){if(Nt(e)){if(e.hasAllNullValues(!0))return Object.assign(new co,e);n("Set items must all have null values")}else n("Expected a mapping for this tag");return e}};function Ca(e,n){let t=e[0],o=t==="-"||t==="+"?e.substring(1):e,r=s=>n?BigInt(s):Number(s),i=o.replace(/_/g,"").split(":").reduce((s,a)=>s*r(60)+r(a),r(0));return t==="-"?r(-1)*i:i}function Uc(e){let{value:n}=e,t=s=>s;if(typeof n=="bigint")t=s=>BigInt(s);else if(isNaN(n)||!isFinite(n))return Ze(e);let o="";n<0&&(o="-",n*=t(-1));let r=t(60),i=[n%r];return n<60?i.unshift(0):(n=(n-i[0])/r,i.unshift(n%r),n>=60&&(n=(n-i[0])/r,i.unshift(n))),o+i.map(s=>String(s).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}var $i={identify:e=>typeof e=="bigint"||Number.isInteger(e),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,n,{intAsBigInt:t})=>Ca(e,t),stringify:Uc},Li={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>Ca(e,!1),stringify:Uc},uo={identify:e=>e instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(e){let n=e.match(uo.test);if(!n)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");let[,t,o,r,i,s,a]=n.map(Number),c=n[7]?Number((n[7]+"00").substr(1,3)):0,u=Date.UTC(t,o-1,r,i||0,s||0,a||0,c),p=n[8];if(p&&p!=="Z"){let m=Ca(p,!1);Math.abs(m)<30&&(m*=60),u-=6e4*m}return new Date(u)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,"")??""};var Ma=[Ct,Mt,dn,In,Na,_a,jc,Fc,Kc,qc,Vc,zc,Bc,or,Et,ir,rr,ar,$i,Li,uo];var Wc=new Map([["core",Rc],["failsafe",[Ct,Mt,dn]],["json",Lc],["yaml11",Ma],["yaml-1.1",Ma]]),Yc={binary:or,bool:nr,float:Ti,floatExp:Mi,floatNaN:Ci,floatTime:Li,int:Di,intHex:Oi,intOct:Ii,intTime:$i,map:Ct,merge:Et,null:In,omap:ir,pairs:rr,seq:Mt,set:ar,timestamp:uo},Jc={"tag:yaml.org,2002:binary":or,"tag:yaml.org,2002:merge":Et,"tag:yaml.org,2002:omap":ir,"tag:yaml.org,2002:pairs":rr,"tag:yaml.org,2002:set":ar,"tag:yaml.org,2002:timestamp":uo};function Hi(e,n,t){let o=Wc.get(n);if(o&&!e)return t&&!o.includes(Et)?o.concat(Et):o.slice();let r=o;if(!r)if(Array.isArray(e))r=[];else{let i=Array.from(Wc.keys()).filter(s=>s!=="yaml11").map(s=>JSON.stringify(s)).join(", ");throw new Error(`Unknown schema "${n}"; use one of ${i} or define customTags array`)}if(Array.isArray(e))for(let i of e)r=r.concat(i);else typeof e=="function"&&(r=e(r.slice()));return t&&(r=r.concat(Et)),r.reduce((i,s)=>{let a=typeof s=="string"?Yc[s]:s;if(!a){let c=JSON.stringify(s),u=Object.keys(Yc).map(p=>JSON.stringify(p)).join(", ");throw new Error(`Unknown custom tag ${c}; use one of ${u}`)}return i.includes(a)||i.push(a),i},[])}var ch=(e,n)=>e.key<n.key?-1:e.key>n.key?1:0,lr=class e{constructor({compat:n,customTags:t,merge:o,resolveKnownTags:r,schema:i,sortMapEntries:s,toStringDefaults:a}){this.compat=Array.isArray(n)?Hi(n,"compat"):n?Hi(null,n):null,this.name=typeof i=="string"&&i||"core",this.knownTags=r?Jc:{},this.tags=Hi(t,this.name,o),this.toStringOptions=a??null,Object.defineProperty(this,kt,{value:Ct}),Object.defineProperty(this,at,{value:dn}),Object.defineProperty(this,Xt,{value:Mt}),this.sortMapEntries=typeof s=="function"?s:s===!0?ch:null}clone(){let n=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return n.tags=this.tags.slice(),n}};function Xc(e,n){let t=[],o=n.directives===!0;if(n.directives!==!1&&e.directives){let c=e.directives.toString(e);c?(t.push(c),o=!0):e.directives.docStart&&(o=!0)}o&&t.push("---");let r=vi(e,n),{commentString:i}=r.options;if(e.commentBefore){t.length!==1&&t.unshift("");let c=i(e.commentBefore);t.unshift(ft(c,""))}let s=!1,a=null;if(e.contents){if(ve(e.contents)){if(e.contents.spaceBefore&&o&&t.push(""),e.contents.commentBefore){let p=i(e.contents.commentBefore);t.push(ft(p,""))}r.forceBlockIndent=!!e.comment,a=e.contents.comment}let c=a?void 0:()=>s=!0,u=Qt(e.contents,r,()=>a=null,c);a&&(u+=Bt(u,"",i(a))),(u[0]==="|"||u[0]===">")&&t[t.length-1]==="---"?t[t.length-1]=`--- ${u}`:t.push(u)}else t.push(Qt(e.contents,r));if(e.directives?.docEnd)if(e.comment){let c=i(e.comment);c.includes(`
`)?(t.push("..."),t.push(ft(c,""))):t.push(`... ${c}`)}else t.push("...");else{let c=e.comment;c&&s&&(c=c.replace(/^\n+/,"")),c&&((!s||a)&&t[t.length-1]!==""&&t.push(""),t.push(ft(i(c),"")))}return t.join(`
`)+`
`}var fn=class e{constructor(n,t,o){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,tt,{value:ui});let r=null;typeof t=="function"||Array.isArray(t)?r=t:o===void 0&&t&&(o=t,t=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},o);this.options=i;let{version:s}=i;o?._directives?(this.directives=o._directives.atDocument(),this.directives.yaml.explicit&&(s=this.directives.yaml.version)):this.directives=new zt({version:s}),this.setSchema(s,o),this.contents=n===void 0?null:this.createNode(n,r,o)}clone(){let n=Object.create(e.prototype,{[tt]:{value:ui}});return n.commentBefore=this.commentBefore,n.comment=this.comment,n.errors=this.errors.slice(),n.warnings=this.warnings.slice(),n.options=Object.assign({},this.options),this.directives&&(n.directives=this.directives.clone()),n.schema=this.schema.clone(),n.contents=ve(this.contents)?this.contents.clone(n.schema):this.contents,this.range&&(n.range=this.range.slice()),n}add(n){fo(this.contents)&&this.contents.add(n)}addIn(n,t){fo(this.contents)&&this.contents.addIn(n,t)}createAlias(n,t){if(!n.anchor){let o=ma(this);n.anchor=!t||o.has(t)?ha(t||"a",o):t}return new Gt(n.anchor)}createNode(n,t,o){let r;if(typeof t=="function")n=t.call({"":n},"",n),r=t;else if(Array.isArray(t)){let w=N=>typeof N=="number"||N instanceof String||N instanceof Number,b=t.filter(w).map(String);b.length>0&&(t=t.concat(b)),r=t}else o===void 0&&t&&(o=t,t=void 0);let{aliasDuplicateObjects:i,anchorPrefix:s,flow:a,keepUndefined:c,onTagObj:u,tag:p}=o??{},{onAnchor:m,setAnchors:f,sourceObjects:g}=Mc(this,s||"a"),y={aliasDuplicateObjects:i??!0,keepUndefined:c??!1,onAnchor:m,onTagObj:u,replacer:r,schema:this.schema,sourceObjects:g},h=Zt(n,p,y);return a&&Ne(h)&&(h.flow=!0),f(),h}createPair(n,t,o={}){let r=this.createNode(n,null,o),i=this.createNode(t,null,o);return new Pe(r,i)}delete(n){return fo(this.contents)?this.contents.delete(n):!1}deleteIn(n){return io(n)?this.contents==null?!1:(this.contents=null,!0):fo(this.contents)?this.contents.deleteIn(n):!1}get(n,t){return Ne(this.contents)?this.contents.get(n,t):void 0}getIn(n,t){return io(n)?!t&&we(this.contents)?this.contents.value:this.contents:Ne(this.contents)?this.contents.getIn(n,t):void 0}has(n){return Ne(this.contents)?this.contents.has(n):!1}hasIn(n){return io(n)?this.contents!==void 0:Ne(this.contents)?this.contents.hasIn(n):!1}set(n,t){this.contents==null?this.contents=Zo(this.schema,[n],t):fo(this.contents)&&this.contents.set(n,t)}setIn(n,t){io(n)?this.contents=t:this.contents==null?this.contents=Zo(this.schema,Array.from(n),t):fo(this.contents)&&this.contents.setIn(n,t)}setSchema(n,t={}){typeof n=="number"&&(n=String(n));let o;switch(n){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new zt({version:"1.1"}),o={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=n:this.directives=new zt({version:n}),o={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,o=null;break;default:{let r=JSON.stringify(n);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${r}`)}}if(t.schema instanceof Object)this.schema=t.schema;else if(o)this.schema=new lr(Object.assign(o,t));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:n,jsonArg:t,mapAsMap:o,maxAliasCount:r,onAnchor:i,reviver:s}={}){let a={anchors:new Map,doc:this,keep:!n,mapAsMap:o===!0,mapKeyWarned:!1,maxAliasCount:typeof r=="number"?r:100},c=je(this.contents,t??"",a);if(typeof i=="function")for(let{count:u,res:p}of a.anchors.values())i(p,u);return typeof s=="function"?ln(s,{"":c},"",c):c}toJSON(n,t){return this.toJS({json:!0,jsonArg:n,mapAsMap:!1,onAnchor:t})}toString(n={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in n&&(!Number.isInteger(n.indent)||Number(n.indent)<=0)){let t=JSON.stringify(n.indent);throw new Error(`"indent" option must be a positive integer, not ${t}`)}return Xc(this,n)}};function fo(e){if(Ne(e))return!0;throw new Error("Expected a YAML collection as document contents")}var cr=class extends Error{constructor(n,t,o,r){super(),this.name=n,this.code=o,this.message=r,this.pos=t}},Tt=class extends cr{constructor(n,t,o){super("YAMLParseError",n,t,o)}},ur=class extends cr{constructor(n,t,o){super("YAMLWarning",n,t,o)}},Ta=(e,n)=>t=>{if(t.pos[0]===-1)return;t.linePos=t.pos.map(a=>n.linePos(a));let{line:o,col:r}=t.linePos[0];t.message+=` at line ${o}, column ${r}`;let i=r-1,s=e.substring(n.lineStarts[o-1],n.lineStarts[o]).replace(/[\n\r]+$/,"");if(i>=60&&s.length>80){let a=Math.min(i-39,s.length-79);s="\u2026"+s.substring(a),i-=a-1}if(s.length>80&&(s=s.substring(0,79)+"\u2026"),o>1&&/^ *$/.test(s.substring(0,i))){let a=e.substring(n.lineStarts[o-2],n.lineStarts[o-1]);a.length>80&&(a=a.substring(0,79)+`\u2026
`),s=a+s}if(/[^ ]/.test(s)){let a=1,c=t.linePos[1];c?.line===o&&c.col>r&&(a=Math.max(1,Math.min(c.col-r,80-i)));let u=" ".repeat(i)+"^".repeat(a);t.message+=`:

${s}
${u}
`}};function jt(e,{flow:n,indicator:t,next:o,offset:r,onError:i,parentIndent:s,startOnNewline:a}){let c=!1,u=a,p=a,m="",f="",g=!1,y=!1,h=null,w=null,b=null,N=null,v=null,k=null,S=null;for(let M of e)switch(y&&(M.type!=="space"&&M.type!=="newline"&&M.type!=="comma"&&i(M.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),y=!1),h&&(u&&M.type!=="comment"&&M.type!=="newline"&&i(h,"TAB_AS_INDENT","Tabs are not allowed as indentation"),h=null),M.type){case"space":!n&&(t!=="doc-start"||o?.type!=="flow-collection")&&M.source.includes("	")&&(h=M),p=!0;break;case"comment":{p||i(M,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let O=M.source.substring(1)||" ";m?m+=f+O:m=O,f="",u=!1;break}case"newline":u?m?m+=M.source:(!k||t!=="seq-item-ind")&&(c=!0):f+=M.source,u=!0,g=!0,(w||b)&&(N=M),p=!0;break;case"anchor":w&&i(M,"MULTIPLE_ANCHORS","A node can have at most one anchor"),M.source.endsWith(":")&&i(M.offset+M.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),w=M,S??(S=M.offset),u=!1,p=!1,y=!0;break;case"tag":{b&&i(M,"MULTIPLE_TAGS","A node can have at most one tag"),b=M,S??(S=M.offset),u=!1,p=!1,y=!0;break}case t:(w||b)&&i(M,"BAD_PROP_ORDER",`Anchors and tags must be after the ${M.source} indicator`),k&&i(M,"UNEXPECTED_TOKEN",`Unexpected ${M.source} in ${n??"collection"}`),k=M,u=t==="seq-item-ind"||t==="explicit-key-ind",p=!1;break;case"comma":if(n){v&&i(M,"UNEXPECTED_TOKEN",`Unexpected , in ${n}`),v=M,u=!1,p=!1;break}default:i(M,"UNEXPECTED_TOKEN",`Unexpected ${M.type} token`),u=!1,p=!1}let E=e[e.length-1],T=E?E.offset+E.source.length:r;return y&&o&&o.type!=="space"&&o.type!=="newline"&&o.type!=="comma"&&(o.type!=="scalar"||o.source!=="")&&i(o.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),h&&(u&&h.indent<=s||o?.type==="block-map"||o?.type==="block-seq")&&i(h,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:v,found:k,spaceBefore:c,comment:m,hasNewline:g,anchor:w,tag:b,newlineAfterProp:N,end:T,start:S??T}}function pn(e){if(!e)return null;switch(e.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(e.source.includes(`
`))return!0;if(e.end){for(let n of e.end)if(n.type==="newline")return!0}return!1;case"flow-collection":for(let n of e.items){for(let t of n.start)if(t.type==="newline")return!0;if(n.sep){for(let t of n.sep)if(t.type==="newline")return!0}if(pn(n.key)||pn(n.value))return!0}return!1;default:return!0}}function dr(e,n,t){if(n?.type==="flow-collection"){let o=n.end[0];o.indent===e&&(o.source==="]"||o.source==="}")&&pn(n)&&t(o,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function Vi(e,n,t){let{uniqueKeys:o}=e.options;if(o===!1)return!1;let r=typeof o=="function"?o:(i,s)=>i===s||we(i)&&we(s)&&i.value===s.value;return n.some(i=>r(i.key,t))}var Gc="All mapping items must start at the same column";function Zc({composeNode:e,composeEmptyNode:n},t,o,r,i){let s=i?.nodeClass??He,a=new s(t.schema);t.atRoot&&(t.atRoot=!1);let c=o.offset,u=null;for(let p of o.items){let{start:m,key:f,sep:g,value:y}=p,h=jt(m,{indicator:"explicit-key-ind",next:f??g?.[0],offset:c,onError:r,parentIndent:o.indent,startOnNewline:!0}),w=!h.found;if(w){if(f&&(f.type==="block-seq"?r(c,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in f&&f.indent!==o.indent&&r(c,"BAD_INDENT",Gc)),!h.anchor&&!h.tag&&!g){u=h.end,h.comment&&(a.comment?a.comment+=`
`+h.comment:a.comment=h.comment);continue}(h.newlineAfterProp||pn(f))&&r(f??m[m.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else h.found?.indent!==o.indent&&r(c,"BAD_INDENT",Gc);t.atKey=!0;let b=h.end,N=f?e(t,f,h,r):n(t,b,m,null,h,r);t.schema.compat&&dr(o.indent,f,r),t.atKey=!1,Vi(t,a.items,N)&&r(b,"DUPLICATE_KEY","Map keys must be unique");let v=jt(g??[],{indicator:"map-value-ind",next:y,offset:N.range[2],onError:r,parentIndent:o.indent,startOnNewline:!f||f.type==="block-scalar"});if(c=v.end,v.found){w&&(y?.type==="block-map"&&!v.hasNewline&&r(c,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),t.options.strict&&h.start<v.found.offset-1024&&r(N.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));let k=y?e(t,y,v,r):n(t,c,g,null,v,r);t.schema.compat&&dr(o.indent,y,r),c=k.range[2];let S=new Pe(N,k);t.options.keepSourceTokens&&(S.srcToken=p),a.items.push(S)}else{w&&r(N.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),v.comment&&(N.comment?N.comment+=`
`+v.comment:N.comment=v.comment);let k=new Pe(N);t.options.keepSourceTokens&&(k.srcToken=p),a.items.push(k)}}return u&&u<c&&r(u,"IMPOSSIBLE","Map comment with trailing content"),a.range=[o.offset,c,u??c],a}function Qc({composeNode:e,composeEmptyNode:n},t,o,r,i){let s=i?.nodeClass??Ge,a=new s(t.schema);t.atRoot&&(t.atRoot=!1),t.atKey&&(t.atKey=!1);let c=o.offset,u=null;for(let{start:p,value:m}of o.items){let f=jt(p,{indicator:"seq-item-ind",next:m,offset:c,onError:r,parentIndent:o.indent,startOnNewline:!0});if(!f.found)if(f.anchor||f.tag||m)m?.type==="block-seq"?r(f.end,"BAD_INDENT","All sequence items must start at the same column"):r(c,"MISSING_CHAR","Sequence item without - indicator");else{u=f.end,f.comment&&(a.comment=f.comment);continue}let g=m?e(t,m,f,r):n(t,f.end,p,null,f,r);t.schema.compat&&dr(o.indent,m,r),c=g.range[2],a.items.push(g)}return a.range=[o.offset,c,u??c],a}function Ft(e,n,t,o){let r="";if(e){let i=!1,s="";for(let a of e){let{source:c,type:u}=a;switch(u){case"space":i=!0;break;case"comment":{t&&!i&&o(a,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let p=c.substring(1)||" ";r?r+=s+p:r=p,s="";break}case"newline":r&&(s+=c),i=!0;break;default:o(a,"UNEXPECTED_TOKEN",`Unexpected ${u} at node end`)}n+=c.length}}return{comment:r,offset:n}}var Aa="Block collections are not allowed within flow collections",Ia=e=>e&&(e.type==="block-map"||e.type==="block-seq");function eu({composeNode:e,composeEmptyNode:n},t,o,r,i){let s=o.start.source==="{",a=s?"flow map":"flow sequence",c=i?.nodeClass??(s?He:Ge),u=new c(t.schema);u.flow=!0;let p=t.atRoot;p&&(t.atRoot=!1),t.atKey&&(t.atKey=!1);let m=o.offset+o.start.source.length;for(let w=0;w<o.items.length;++w){let b=o.items[w],{start:N,key:v,sep:k,value:S}=b,E=jt(N,{flow:a,indicator:"explicit-key-ind",next:v??k?.[0],offset:m,onError:r,parentIndent:o.indent,startOnNewline:!1});if(!E.found){if(!E.anchor&&!E.tag&&!k&&!S){w===0&&E.comma?r(E.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`):w<o.items.length-1&&r(E.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${a}`),E.comment&&(u.comment?u.comment+=`
`+E.comment:u.comment=E.comment),m=E.end;continue}!s&&t.options.strict&&pn(v)&&r(v,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(w===0)E.comma&&r(E.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`);else if(E.comma||r(E.start,"MISSING_CHAR",`Missing , between ${a} items`),E.comment){let T="";e:for(let M of N)switch(M.type){case"comma":case"space":break;case"comment":T=M.source.substring(1);break e;default:break e}if(T){let M=u.items[u.items.length-1];be(M)&&(M=M.value??M.key),M.comment?M.comment+=`
`+T:M.comment=T,E.comment=E.comment.substring(T.length+1)}}if(!s&&!k&&!E.found){let T=S?e(t,S,E,r):n(t,E.end,k,null,E,r);u.items.push(T),m=T.range[2],Ia(S)&&r(T.range,"BLOCK_IN_FLOW",Aa)}else{t.atKey=!0;let T=E.end,M=v?e(t,v,E,r):n(t,T,N,null,E,r);Ia(v)&&r(M.range,"BLOCK_IN_FLOW",Aa),t.atKey=!1;let O=jt(k??[],{flow:a,indicator:"map-value-ind",next:S,offset:M.range[2],onError:r,parentIndent:o.indent,startOnNewline:!1});if(O.found){if(!s&&!E.found&&t.options.strict){if(k)for(let q of k){if(q===O.found)break;if(q.type==="newline"){r(q,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}E.start<O.found.offset-1024&&r(O.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else S&&("source"in S&&S.source?.[0]===":"?r(S,"MISSING_CHAR",`Missing space after : in ${a}`):r(O.start,"MISSING_CHAR",`Missing , or : between ${a} items`));let U=S?e(t,S,O,r):O.found?n(t,O.end,k,null,O,r):null;U?Ia(S)&&r(U.range,"BLOCK_IN_FLOW",Aa):O.comment&&(M.comment?M.comment+=`
`+O.comment:M.comment=O.comment);let V=new Pe(M,U);if(t.options.keepSourceTokens&&(V.srcToken=b),s){let q=u;Vi(t,q.items,M)&&r(T,"DUPLICATE_KEY","Map keys must be unique"),q.items.push(V)}else{let q=new He(t.schema);q.flow=!0,q.items.push(V);let K=(U??M).range;q.range=[M.range[0],K[1],K[2]],u.items.push(q)}m=U?U.range[2]:O.end}}let f=s?"}":"]",[g,...y]=o.end,h=m;if(g?.source===f)h=g.offset+g.source.length;else{let w=a[0].toUpperCase()+a.substring(1),b=p?`${w} must end with a ${f}`:`${w} in block collection must be sufficiently indented and end with a ${f}`;r(m,p?"MISSING_CHAR":"BAD_INDENT",b),g&&g.source.length!==1&&y.unshift(g)}if(y.length>0){let w=Ft(y,h,t.options.strict,r);w.comment&&(u.comment?u.comment+=`
`+w.comment:u.comment=w.comment),u.range=[o.offset,h,w.offset]}else u.range=[o.offset,h,h];return u}function Da(e,n,t,o,r,i){let s=t.type==="block-map"?Zc(e,n,t,o,i):t.type==="block-seq"?Qc(e,n,t,o,i):eu(e,n,t,o,i),a=s.constructor;return r==="!"||r===a.tagName?(s.tag=a.tagName,s):(r&&(s.tag=r),s)}function tu(e,n,t,o,r){let i=o.tag,s=i?n.directives.tagName(i.source,f=>r(i,"TAG_RESOLVE_FAILED",f)):null;if(t.type==="block-seq"){let{anchor:f,newlineAfterProp:g}=o,y=f&&i?f.offset>i.offset?f:i:f??i;y&&(!g||g.offset<y.offset)&&r(y,"MISSING_CHAR","Missing newline after block sequence props")}let a=t.type==="block-map"?"map":t.type==="block-seq"?"seq":t.start.source==="{"?"map":"seq";if(!i||!s||s==="!"||s===He.tagName&&a==="map"||s===Ge.tagName&&a==="seq")return Da(e,n,t,r,s);let c=n.schema.tags.find(f=>f.tag===s&&f.collection===a);if(!c){let f=n.schema.knownTags[s];if(f?.collection===a)n.schema.tags.push(Object.assign({},f,{default:!1})),c=f;else return f?r(i,"BAD_COLLECTION_TYPE",`${f.tag} used for ${a} collection, but expects ${f.collection??"scalar"}`,!0):r(i,"TAG_RESOLVE_FAILED",`Unresolved tag: ${s}`,!0),Da(e,n,t,r,s)}let u=Da(e,n,t,r,s,c),p=c.resolve?.(u,f=>r(i,"TAG_RESOLVE_FAILED",f),n.options)??u,m=ve(p)?p:new ne(p);return m.range=u.range,m.tag=s,c?.format&&(m.format=c.format),m}function Oa(e,n,t){let o=n.offset,r=uh(n,e.options.strict,t);if(!r)return{value:"",type:null,comment:"",range:[o,o,o]};let i=r.mode===">"?ne.BLOCK_FOLDED:ne.BLOCK_LITERAL,s=n.source?dh(n.source):[],a=s.length;for(let h=s.length-1;h>=0;--h){let w=s[h][1];if(w===""||w==="\r")a=h;else break}if(a===0){let h=r.chomp==="+"&&s.length>0?`
`.repeat(Math.max(1,s.length-1)):"",w=o+r.length;return n.source&&(w+=n.source.length),{value:h,type:i,comment:r.comment,range:[o,w,w]}}let c=n.indent+r.indent,u=n.offset+r.length,p=0;for(let h=0;h<a;++h){let[w,b]=s[h];if(b===""||b==="\r")r.indent===0&&w.length>c&&(c=w.length);else{w.length<c&&t(u+w.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),r.indent===0&&(c=w.length),p=h,c===0&&!e.atRoot&&t(u,"BAD_INDENT","Block scalar values in collections must be indented");break}u+=w.length+b.length+1}for(let h=s.length-1;h>=a;--h)s[h][0].length>c&&(a=h+1);let m="",f="",g=!1;for(let h=0;h<p;++h)m+=s[h][0].slice(c)+`
`;for(let h=p;h<a;++h){let[w,b]=s[h];u+=w.length+b.length+1;let N=b[b.length-1]==="\r";if(N&&(b=b.slice(0,-1)),b&&w.length<c){let k=`Block scalar lines must not be less indented than their ${r.indent?"explicit indentation indicator":"first line"}`;t(u-b.length-(N?2:1),"BAD_INDENT",k),w=""}i===ne.BLOCK_LITERAL?(m+=f+w.slice(c)+b,f=`
`):w.length>c||b[0]==="	"?(f===" "?f=`
`:!g&&f===`
`&&(f=`

`),m+=f+w.slice(c)+b,f=`
`,g=!0):b===""?f===`
`?m+=`
`:f=`
`:(m+=f+b,f=" ",g=!1)}switch(r.chomp){case"-":break;case"+":for(let h=a;h<s.length;++h)m+=`
`+s[h][0].slice(c);m[m.length-1]!==`
`&&(m+=`
`);break;default:m+=`
`}let y=o+r.length+n.source.length;return{value:m,type:i,comment:r.comment,range:[o,y,y]}}function uh({offset:e,props:n},t,o){if(n[0].type!=="block-scalar-header")return o(n[0],"IMPOSSIBLE","Block scalar header not found"),null;let{source:r}=n[0],i=r[0],s=0,a="",c=-1;for(let f=1;f<r.length;++f){let g=r[f];if(!a&&(g==="-"||g==="+"))a=g;else{let y=Number(g);!s&&y?s=y:c===-1&&(c=e+f)}}c!==-1&&o(c,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${r}`);let u=!1,p="",m=r.length;for(let f=1;f<n.length;++f){let g=n[f];switch(g.type){case"space":u=!0;case"newline":m+=g.source.length;break;case"comment":t&&!u&&o(g,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),m+=g.source.length,p=g.source.substring(1);break;case"error":o(g,"UNEXPECTED_TOKEN",g.message),m+=g.source.length;break;default:{let y=`Unexpected token in block scalar header: ${g.type}`;o(g,"UNEXPECTED_TOKEN",y);let h=g.source;h&&typeof h=="string"&&(m+=h.length)}}}return{mode:i,indent:s,chomp:a,comment:p,length:m}}function dh(e){let n=e.split(/\n( *)/),t=n[0],o=t.match(/^( *)/),i=[o?.[1]?[o[1],t.slice(o[1].length)]:["",t]];for(let s=1;s<n.length;s+=2)i.push([n[s],n[s+1]]);return i}function Pa(e,n,t){let{offset:o,type:r,source:i,end:s}=e,a,c,u=(f,g,y)=>t(o+f,g,y);switch(r){case"scalar":a=ne.PLAIN,c=fh(i,u);break;case"single-quoted-scalar":a=ne.QUOTE_SINGLE,c=ph(i,u);break;case"double-quoted-scalar":a=ne.QUOTE_DOUBLE,c=mh(i,u);break;default:return t(e,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${r}`),{value:"",type:null,comment:"",range:[o,o+i.length,o+i.length]}}let p=o+i.length,m=Ft(s,p,n,t);return{value:c,type:a,comment:m.comment,range:[o,p,m.offset]}}function fh(e,n){let t="";switch(e[0]){case"	":t="a tab character";break;case",":t="flow indicator character ,";break;case"%":t="directive indicator character %";break;case"|":case">":{t=`block scalar indicator ${e[0]}`;break}case"@":case"`":{t=`reserved character ${e[0]}`;break}}return t&&n(0,"BAD_SCALAR_START",`Plain value cannot start with ${t}`),nu(e)}function ph(e,n){return(e[e.length-1]!=="'"||e.length===1)&&n(e.length,"MISSING_CHAR","Missing closing 'quote"),nu(e.slice(1,-1)).replace(/''/g,"'")}function nu(e){let n=/(.*?)\r?\n/sy,t=n.exec(e);if(!t)return e;let o,r;try{o=new RegExp("(?<![ 	])[ 	]+$"),r=new RegExp("^[ 	]+|(?<![ 	])[ 	]+$","g")}catch{o=/[ \t]+$/,r=/^[ \t]+|[ \t]+$/g}let i=t[1].replace(o,""),s=" ",a=n.lastIndex;for(;t=n.exec(e);){let u=t[1].replace(r,"");u===""?s===`
`?i+=s:s=`
`:(i+=s+u,s=" "),a=n.lastIndex}let c=/[ \t]*(.*)/sy;return c.lastIndex=a,t=c.exec(e),i+s+(t?.[1]??"")}function mh(e,n){let t="";for(let o=1;o<e.length-1;++o){let r=e[o];if(!(r==="\r"&&e[o+1]===`
`))if(r===`
`){let{fold:i,offset:s}=hh(e,o);t+=i,o=s}else if(r==="\\"){let i=e[++o],s=gh[i];if(s)t+=s;else if(i===`
`)for(i=e[o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="\r"&&e[o+1]===`
`)for(i=e[++o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="x"||i==="u"||i==="U"){let a=i==="x"?2:i==="u"?4:8;t+=wh(e,o+1,a,n),o+=a}else{let a=e.substr(o-1,2);n(o-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),t+=a}}else if(r===" "||r==="	"){let i=o,s=e[o+1];for(;s===" "||s==="	";)s=e[++o+1];s!==`
`&&!(s==="\r"&&e[o+2]===`
`)&&(t+=o>i?e.slice(i,o+1):r)}else t+=r}return(e[e.length-1]!=='"'||e.length===1)&&n(e.length,"MISSING_CHAR",'Missing closing "quote'),t}function hh(e,n){let t="",o=e[n+1];for(;(o===" "||o==="	"||o===`
`||o==="\r")&&!(o==="\r"&&e[n+2]!==`
`);)o===`
`&&(t+=`
`),n+=1,o=e[n+1];return t||(t=" "),{fold:t,offset:n}}var gh={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"\x85",_:"\xA0",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function wh(e,n,t,o){let r=e.substr(n,t),s=r.length===t&&/^[0-9a-fA-F]+$/.test(r)?parseInt(r,16):NaN;try{return String.fromCodePoint(s)}catch{let a=e.substr(n-2,t+2);return o(n-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),a}}function Ra(e,n,t,o){let{value:r,type:i,comment:s,range:a}=n.type==="block-scalar"?Oa(e,n,o):Pa(n,e.options.strict,o),c=t?e.directives.tagName(t.source,m=>o(t,"TAG_RESOLVE_FAILED",m)):null,u;e.options.stringKeys&&e.atKey?u=e.schema[at]:c?u=yh(e.schema,r,c,t,o):n.type==="scalar"?u=bh(e,r,n,o):u=e.schema[at];let p;try{let m=u.resolve(r,f=>o(t??n,"TAG_RESOLVE_FAILED",f),e.options);p=we(m)?m:new ne(m)}catch(m){let f=m instanceof Error?m.message:String(m);o(t??n,"TAG_RESOLVE_FAILED",f),p=new ne(r)}return p.range=a,p.source=r,i&&(p.type=i),c&&(p.tag=c),u.format&&(p.format=u.format),s&&(p.comment=s),p}function yh(e,n,t,o,r){if(t==="!")return e[at];let i=[];for(let a of e.tags)if(!a.collection&&a.tag===t)if(a.default&&a.test)i.push(a);else return a;for(let a of i)if(a.test?.test(n))return a;let s=e.knownTags[t];return s&&!s.collection?(e.tags.push(Object.assign({},s,{default:!1,test:void 0})),s):(r(o,"TAG_RESOLVE_FAILED",`Unresolved tag: ${t}`,t!=="tag:yaml.org,2002:str"),e[at])}function bh({atKey:e,directives:n,schema:t},o,r,i){let s=t.tags.find(a=>(a.default===!0||e&&a.default==="key")&&a.test?.test(o))||t[at];if(t.compat){let a=t.compat.find(c=>c.default&&c.test?.test(o))??t[at];if(s.tag!==a.tag){let c=n.tagString(s.tag),u=n.tagString(a.tag),p=`Value may be parsed as either ${c} or ${u}`;i(r,"TAG_RESOLVE_FAILED",p,!0)}}return s}function ou(e,n,t){if(n){t??(t=n.length);for(let o=t-1;o>=0;--o){let r=n[o];switch(r.type){case"space":case"comment":case"newline":e-=r.source.length;continue}for(r=n[++o];r?.type==="space";)e+=r.source.length,r=n[++o];break}}return e}var vh={composeNode:$a,composeEmptyNode:zi};function $a(e,n,t,o){let r=e.atKey,{spaceBefore:i,comment:s,anchor:a,tag:c}=t,u,p=!0;switch(n.type){case"alias":u=xh(e,n,o),(a||c)&&o(n,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":u=Ra(e,n,c,o),a&&(u.anchor=a.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{u=tu(vh,e,n,t,o),a&&(u.anchor=a.source.substring(1))}catch(m){let f=m instanceof Error?m.message:String(m);o(n,"RESOURCE_EXHAUSTION",f)}break;default:{let m=n.type==="error"?n.message:`Unsupported token (type: ${n.type})`;o(n,"UNEXPECTED_TOKEN",m),p=!1}}return u??(u=zi(e,n.offset,void 0,null,t,o)),a&&u.anchor===""&&o(a,"BAD_ALIAS","Anchor cannot be an empty string"),r&&e.options.stringKeys&&(!we(u)||typeof u.value!="string"||u.tag&&u.tag!=="tag:yaml.org,2002:str")&&o(c??n,"NON_STRING_KEY","With stringKeys, all keys must be strings"),i&&(u.spaceBefore=!0),s&&(n.type==="scalar"&&n.source===""?u.comment=s:u.commentBefore=s),e.options.keepSourceTokens&&p&&(u.srcToken=n),u}function zi(e,n,t,o,{spaceBefore:r,comment:i,anchor:s,tag:a,end:c},u){let p={type:"scalar",offset:ou(n,t,o),indent:-1,source:""},m=Ra(e,p,a,u);return s&&(m.anchor=s.source.substring(1),m.anchor===""&&u(s,"BAD_ALIAS","Anchor cannot be an empty string")),r&&(m.spaceBefore=!0),i&&(m.comment=i,m.range[2]=c),m}function xh({options:e},{offset:n,source:t,end:o},r){let i=new Gt(t.substring(1));i.source===""&&r(n,"BAD_ALIAS","Alias cannot be an empty string"),i.source.endsWith(":")&&r(n+t.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);let s=n+t.length,a=Ft(o,s,e.strict,r);return i.range=[n,s,a.offset],a.comment&&(i.comment=a.comment),i}function ru(e,n,{offset:t,start:o,value:r,end:i},s){let a=Object.assign({_directives:n},e),c=new fn(void 0,a),u={atKey:!1,atRoot:!0,directives:c.directives,options:c.options,schema:c.schema},p=jt(o,{indicator:"doc-start",next:r??i?.[0],offset:t,onError:s,parentIndent:0,startOnNewline:!0});p.found&&(c.directives.docStart=!0,r&&(r.type==="block-map"||r.type==="block-seq")&&!p.hasNewline&&s(p.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),c.contents=r?$a(u,r,p,s):zi(u,p.end,o,null,p,s);let m=c.contents.range[2],f=Ft(i,m,!1,s);return f.comment&&(c.comment=f.comment),c.range=[t,m,f.offset],c}function fr(e){if(typeof e=="number")return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:n,source:t}=e;return[n,n+(typeof t=="string"?t.length:1)]}function iu(e){let n="",t=!1,o=!1;for(let r=0;r<e.length;++r){let i=e[r];switch(i[0]){case"#":n+=(n===""?"":o?`

`:`
`)+(i.substring(1)||" "),t=!0,o=!1;break;case"%":e[r+1]?.[0]!=="#"&&(r+=1),t=!1;break;default:t||(o=!0),t=!1}}return{comment:n,afterEmptyLine:o}}var pr=class{constructor(n={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(t,o,r,i)=>{let s=fr(t);i?this.warnings.push(new ur(s,o,r)):this.errors.push(new Tt(s,o,r))},this.directives=new zt({version:n.version||"1.2"}),this.options=n}decorate(n,t){let{comment:o,afterEmptyLine:r}=iu(this.prelude);if(o){let i=n.contents;if(t)n.comment=n.comment?`${n.comment}
${o}`:o;else if(r||n.directives.docStart||!i)n.commentBefore=o;else if(Ne(i)&&!i.flow&&i.items.length>0){let s=i.items[0];be(s)&&(s=s.key);let a=s.commentBefore;s.commentBefore=a?`${o}
${a}`:o}else{let s=i.commentBefore;i.commentBefore=s?`${o}
${s}`:o}}if(t){for(let i=0;i<this.errors.length;++i)n.errors.push(this.errors[i]);for(let i=0;i<this.warnings.length;++i)n.warnings.push(this.warnings[i])}else n.errors=this.errors,n.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:iu(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(n,t=!1,o=-1){for(let r of n)yield*this.next(r);yield*this.end(t,o)}*next(n){switch(n.type){case"directive":this.directives.add(n.source,(t,o,r)=>{let i=fr(n);i[0]+=t,this.onError(i,"BAD_DIRECTIVE",o,r)}),this.prelude.push(n.source),this.atDirectives=!0;break;case"document":{let t=ru(this.options,this.directives,n,this.onError);this.atDirectives&&!t.directives.docStart&&this.onError(n,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(t,!1),this.doc&&(yield this.doc),this.doc=t,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(n.source);break;case"error":{let t=n.source?`${n.message}: ${JSON.stringify(n.source)}`:n.message,o=new Tt(fr(n),"UNEXPECTED_TOKEN",t);this.atDirectives||!this.doc?this.errors.push(o):this.doc.errors.push(o);break}case"doc-end":{if(!this.doc){let o="Unexpected doc-end without preceding document";this.errors.push(new Tt(fr(n),"UNEXPECTED_TOKEN",o));break}this.doc.directives.docEnd=!0;let t=Ft(n.end,n.offset+n.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),t.comment){let o=this.doc.comment;this.doc.comment=o?`${o}
${t.comment}`:t.comment}this.doc.range[2]=t.offset;break}default:this.errors.push(new Tt(fr(n),"UNEXPECTED_TOKEN",`Unsupported token ${n.type}`))}}*end(n=!1,t=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(n){let o=Object.assign({_directives:this.directives},this.options),r=new fn(void 0,o);this.atDirectives&&this.onError(t,"MISSING_CHAR","Missing directives-end indicator line"),r.range=[0,t,t],this.decorate(r,!1),yield r}}};var La=Symbol("break visit"),kh=Symbol("skip children"),su=Symbol("remove item");function Dn(e,n){"type"in e&&e.type==="document"&&(e={start:e.start,value:e.value}),au(Object.freeze([]),e,n)}Dn.BREAK=La;Dn.SKIP=kh;Dn.REMOVE=su;Dn.itemAtPath=(e,n)=>{let t=e;for(let[o,r]of n){let i=t?.[o];if(i&&"items"in i)t=i.items[r];else return}return t};Dn.parentCollection=(e,n)=>{let t=Dn.itemAtPath(e,n.slice(0,-1)),o=n[n.length-1][0],r=t?.[o];if(r&&"items"in r)return r;throw new Error("Parent collection not found")};function au(e,n,t){let o=t(n,e);if(typeof o=="symbol")return o;for(let r of["key","value"]){let i=n[r];if(i&&"items"in i){for(let s=0;s<i.items.length;++s){let a=au(Object.freeze(e.concat([[r,s]])),i.items[s],t);if(typeof a=="number")s=a-1;else{if(a===La)return La;a===su&&(i.items.splice(s,1),s-=1)}}typeof o=="function"&&r==="key"&&(o=o(n,e))}}return typeof o=="function"?o(n,e):o}var Ha="\uFEFF",Va="",za="",Bi="";function lu(e){switch(e){case Ha:return"byte-order-mark";case Va:return"doc-mode";case za:return"flow-error-end";case Bi:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(e[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function At(e){switch(e){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}var cu=new Set("0123456789ABCDEFabcdef"),Nh=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),ji=new Set(",[]{}"),_h=new Set(` ,[]{}
\r	`),Ba=e=>!e||_h.has(e),mr=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(n,t=!1){if(n){if(typeof n!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+n:n,this.lineEndPos=null}this.atEnd=!t;let o=this.next??"stream";for(;o&&(t||this.hasChars(1));)o=yield*this.parseNext(o)}atLineEnd(){let n=this.pos,t=this.buffer[n];for(;t===" "||t==="	";)t=this.buffer[++n];return!t||t==="#"||t===`
`?!0:t==="\r"?this.buffer[n+1]===`
`:!1}charAt(n){return this.buffer[this.pos+n]}continueScalar(n){let t=this.buffer[n];if(this.indentNext>0){let o=0;for(;t===" ";)t=this.buffer[++o+n];if(t==="\r"){let r=this.buffer[o+n+1];if(r===`
`||!r&&!this.atEnd)return n+o+1}return t===`
`||o>=this.indentNext||!t&&!this.atEnd?n+o:-1}if(t==="-"||t==="."){let o=this.buffer.substr(n,3);if((o==="---"||o==="...")&&At(this.buffer[n+3]))return-1}return n}getLine(){let n=this.lineEndPos;return(typeof n!="number"||n!==-1&&n<this.pos)&&(n=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=n),n===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[n-1]==="\r"&&(n-=1),this.buffer.substring(this.pos,n))}hasChars(n){return this.pos+n<=this.buffer.length}setNext(n){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=n,null}peek(n){return this.buffer.substr(this.pos,n)}*parseNext(n){switch(n){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let n=this.getLine();if(n===null)return this.setNext("stream");if(n[0]===Ha&&(yield*this.pushCount(1),n=n.substring(1)),n[0]==="%"){let t=n.length,o=n.indexOf("#");for(;o!==-1;){let i=n[o-1];if(i===" "||i==="	"){t=o-1;break}else o=n.indexOf("#",o+1)}for(;;){let i=n[t-1];if(i===" "||i==="	")t-=1;else break}let r=(yield*this.pushCount(t))+(yield*this.pushSpaces(!0));return yield*this.pushCount(n.length-r),this.pushNewline(),"stream"}if(this.atLineEnd()){let t=yield*this.pushSpaces(!0);return yield*this.pushCount(n.length-t),yield*this.pushNewline(),"stream"}return yield Va,yield*this.parseLineStart()}*parseLineStart(){let n=this.charAt(0);if(!n&&!this.atEnd)return this.setNext("line-start");if(n==="-"||n==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");let t=this.peek(3);if((t==="---"||t==="...")&&At(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,t==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!At(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[n,t]=this.peek(2);if(!t&&!this.atEnd)return this.setNext("block-start");if((n==="-"||n==="?"||n===":")&&At(t)){let o=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=o,"block-start"}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);let n=this.getLine();if(n===null)return this.setNext("doc");let t=yield*this.pushIndicators();switch(n[t]){case"#":yield*this.pushCount(n.length-t);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(Ba),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return t+=yield*this.parseBlockScalarHeader(),t+=yield*this.pushSpaces(!0),yield*this.pushCount(n.length-t),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let n,t,o=-1;do n=yield*this.pushNewline(),n>0?(t=yield*this.pushSpaces(!1),this.indentValue=o=t):t=0,t+=yield*this.pushSpaces(!0);while(n+t>0);let r=this.getLine();if(r===null)return this.setNext("flow");if((o!==-1&&o<this.indentNext&&r[0]!=="#"||o===0&&(r.startsWith("---")||r.startsWith("..."))&&At(r[3]))&&!(o===this.indentNext-1&&this.flowLevel===1&&(r[0]==="]"||r[0]==="}")))return this.flowLevel=0,yield za,yield*this.parseLineStart();let i=0;for(;r[i]===",";)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),r[i]){case void 0:return"flow";case"#":return yield*this.pushCount(r.length-i),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(Ba),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{let s=this.charAt(1);if(this.flowKey||At(s)||s===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let n=this.charAt(0),t=this.buffer.indexOf(n,this.pos+1);if(n==="'")for(;t!==-1&&this.buffer[t+1]==="'";)t=this.buffer.indexOf("'",t+2);else for(;t!==-1;){let i=0;for(;this.buffer[t-1-i]==="\\";)i+=1;if(i%2===0)break;t=this.buffer.indexOf('"',t+1)}let o=this.buffer.substring(0,t),r=o.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){let i=this.continueScalar(r+1);if(i===-1)break;r=o.indexOf(`
`,i)}r!==-1&&(t=r-(o[r-1]==="\r"?2:1))}if(t===-1){if(!this.atEnd)return this.setNext("quoted-scalar");t=this.buffer.length}return yield*this.pushToIndex(t+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let n=this.pos;for(;;){let t=this.buffer[++n];if(t==="+")this.blockScalarKeep=!0;else if(t>"0"&&t<="9")this.blockScalarIndent=Number(t)-1;else if(t!=="-")break}return yield*this.pushUntil(t=>At(t)||t==="#")}*parseBlockScalar(){let n=this.pos-1,t=0,o;e:for(let i=this.pos;o=this.buffer[i];++i)switch(o){case" ":t+=1;break;case`
`:n=i,t=0;break;case"\r":{let s=this.buffer[i+1];if(!s&&!this.atEnd)return this.setNext("block-scalar");if(s===`
`)break}default:break e}if(!o&&!this.atEnd)return this.setNext("block-scalar");if(t>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=t:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let i=this.continueScalar(n+1);if(i===-1)break;n=this.buffer.indexOf(`
`,i)}while(n!==-1);if(n===-1){if(!this.atEnd)return this.setNext("block-scalar");n=this.buffer.length}}let r=n+1;for(o=this.buffer[r];o===" ";)o=this.buffer[++r];if(o==="	"){for(;o==="	"||o===" "||o==="\r"||o===`
`;)o=this.buffer[++r];n=r-1}else if(!this.blockScalarKeep)do{let i=n-1,s=this.buffer[i];s==="\r"&&(s=this.buffer[--i]);let a=i;for(;s===" ";)s=this.buffer[--i];if(s===`
`&&i>=this.pos&&i+1+t>a)n=i;else break}while(!0);return yield Bi,yield*this.pushToIndex(n+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let n=this.flowLevel>0,t=this.pos-1,o=this.pos-1,r;for(;r=this.buffer[++o];)if(r===":"){let i=this.buffer[o+1];if(At(i)||n&&ji.has(i))break;t=o}else if(At(r)){let i=this.buffer[o+1];if(r==="\r"&&(i===`
`?(o+=1,r=`
`,i=this.buffer[o+1]):t=o),i==="#"||n&&ji.has(i))break;if(r===`
`){let s=this.continueScalar(o+1);if(s===-1)break;o=Math.max(o,s-2)}}else{if(n&&ji.has(r))break;t=o}return!r&&!this.atEnd?this.setNext("plain-scalar"):(yield Bi,yield*this.pushToIndex(t+1,!0),n?"flow":"doc")}*pushCount(n){return n>0?(yield this.buffer.substr(this.pos,n),this.pos+=n,n):0}*pushToIndex(n,t){let o=this.buffer.slice(this.pos,n);return o?(yield o,this.pos+=o.length,o.length):(t&&(yield""),0)}*pushIndicators(){let n=0;e:for(;;){switch(this.charAt(0)){case"!":n+=yield*this.pushTag(),n+=yield*this.pushSpaces(!0);continue e;case"&":n+=yield*this.pushUntil(Ba),n+=yield*this.pushSpaces(!0);continue e;case"-":case"?":case":":{let t=this.flowLevel>0,o=this.charAt(1);if(At(o)||t&&ji.has(o)){t?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,n+=yield*this.pushCount(1),n+=yield*this.pushSpaces(!0);continue e}}}break e}return n}*pushTag(){if(this.charAt(1)==="<"){let n=this.pos+2,t=this.buffer[n];for(;!At(t)&&t!==">";)t=this.buffer[++n];return yield*this.pushToIndex(t===">"?n+1:n,!1)}else{let n=this.pos+1,t=this.buffer[n];for(;t;)if(Nh.has(t))t=this.buffer[++n];else if(t==="%"&&cu.has(this.buffer[n+1])&&cu.has(this.buffer[n+2]))t=this.buffer[n+=3];else break;return yield*this.pushToIndex(n,!1)}}*pushNewline(){let n=this.buffer[this.pos];return n===`
`?yield*this.pushCount(1):n==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(n){let t=this.pos-1,o;do o=this.buffer[++t];while(o===" "||n&&o==="	");let r=t-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=t),r}*pushUntil(n){let t=this.pos,o=this.buffer[t];for(;!n(o);)o=this.buffer[++t];return yield*this.pushToIndex(t,!1)}};var hr=class{constructor(){this.lineStarts=[],this.addNewLine=n=>this.lineStarts.push(n),this.linePos=n=>{let t=0,o=this.lineStarts.length;for(;t<o;){let i=t+o>>1;this.lineStarts[i]<n?t=i+1:o=i}if(this.lineStarts[t]===n)return{line:t+1,col:1};if(t===0)return{line:0,col:n};let r=this.lineStarts[t-1];return{line:t,col:n-r+1}}}};function mn(e,n){for(let t=0;t<e.length;++t)if(e[t].type===n)return!0;return!1}function uu(e){for(let n=0;n<e.length;++n)switch(e[n].type){case"space":case"comment":case"newline":break;default:return n}return-1}function fu(e){switch(e?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function Fi(e){switch(e.type){case"document":return e.start;case"block-map":{let n=e.items[e.items.length-1];return n.sep??n.start}case"block-seq":return e.items[e.items.length-1].start;default:return[]}}function po(e){if(e.length===0)return[];let n=e.length;e:for(;--n>=0;)switch(e[n].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;e[++n]?.type==="space";);return e.splice(n,e.length)}function Ki(e,n){if(n.length<1e5)Array.prototype.push.apply(e,n);else for(let t=0;t<n.length;++t)e.push(n[t])}function du(e){if(e.start.type==="flow-seq-start")for(let n of e.items)n.sep&&!n.value&&!mn(n.start,"explicit-key-ind")&&!mn(n.sep,"map-value-ind")&&(n.key&&(n.value=n.key),delete n.key,fu(n.value)?n.value.end?Ki(n.value.end,n.sep):n.value.end=n.sep:Ki(n.start,n.sep),delete n.sep)}var gr=class{constructor(n){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new mr,this.onNewLine=n}*parse(n,t=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let o of this.lexer.lex(n,t))yield*this.next(o);t||(yield*this.end())}*next(n){if(this.source=n,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=n.length;return}let t=lu(n);if(t)if(t==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=t,yield*this.step(),t){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+n.length);break;case"space":this.atNewLine&&n[0]===" "&&(this.indent+=n.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=n.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=n.length}else{let o=`Not a YAML token: ${n}`;yield*this.pop({type:"error",offset:this.offset,message:o,source:n}),this.offset+=n.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let n=this.peek(1);if(this.type==="doc-end"&&n?.type!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!n)return yield*this.stream();switch(n.type){case"document":return yield*this.document(n);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(n);case"block-scalar":return yield*this.blockScalar(n);case"block-map":return yield*this.blockMap(n);case"block-seq":return yield*this.blockSequence(n);case"flow-collection":return yield*this.flowCollection(n);case"doc-end":return yield*this.documentEnd(n)}yield*this.pop()}peek(n){return this.stack[this.stack.length-n]}*pop(n){let t=n??this.stack.pop();if(!t)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield t;else{let o=this.peek(1);switch(t.type==="block-scalar"?t.indent="indent"in o?o.indent:0:t.type==="flow-collection"&&o.type==="document"&&(t.indent=0),t.type==="flow-collection"&&du(t),o.type){case"document":o.value=t;break;case"block-scalar":o.props.push(t);break;case"block-map":{let r=o.items[o.items.length-1];if(r.value){o.items.push({start:[],key:t,sep:[]}),this.onKeyLine=!0;return}else if(r.sep)r.value=t;else{Object.assign(r,{key:t,sep:[]}),this.onKeyLine=!r.explicitKey;return}break}case"block-seq":{let r=o.items[o.items.length-1];r.value?o.items.push({start:[],value:t}):r.value=t;break}case"flow-collection":{let r=o.items[o.items.length-1];!r||r.value?o.items.push({start:[],key:t,sep:[]}):r.sep?r.value=t:Object.assign(r,{key:t,sep:[]});return}default:yield*this.pop(),yield*this.pop(t)}if((o.type==="document"||o.type==="block-map"||o.type==="block-seq")&&(t.type==="block-map"||t.type==="block-seq")){let r=t.items[t.items.length-1];r&&!r.sep&&!r.value&&r.start.length>0&&uu(r.start)===-1&&(t.indent===0||r.start.every(i=>i.type!=="comment"||i.indent<t.indent))&&(o.type==="document"?o.end=r.start:o.items.push({start:r.start}),t.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{let n={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&n.start.push(this.sourceToken),this.stack.push(n);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(n){if(n.value)return yield*this.lineEnd(n);switch(this.type){case"doc-start":{uu(n.start)!==-1?(yield*this.pop(),yield*this.step()):n.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":n.start.push(this.sourceToken);return}let t=this.startBlockValue(n);t?this.stack.push(t):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(n){if(this.type==="map-value-ind"){let t=Fi(this.peek(2)),o=po(t),r;n.end?(r=n.end,r.push(this.sourceToken),delete n.end):r=[this.sourceToken];let i={type:"block-map",offset:n.offset,indent:n.indent,items:[{start:o,key:n,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(n)}*blockScalar(n){switch(this.type){case"space":case"comment":case"newline":n.props.push(this.sourceToken);return;case"scalar":if(n.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let t=this.source.indexOf(`
`)+1;for(;t!==0;)this.onNewLine(this.offset+t),t=this.source.indexOf(`
`,t)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(n){let t=n.items[n.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,t.value){let o="end"in t.value?t.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):n.items.push({start:[this.sourceToken]})}else t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"space":case"comment":if(t.value)n.items.push({start:[this.sourceToken]});else if(t.sep)t.sep.push(this.sourceToken);else{if(this.atIndentedComment(t.start,n.indent)){let r=n.items[n.items.length-2]?.value?.end;if(Array.isArray(r)){Ki(r,t.start),r.push(this.sourceToken),n.items.pop();return}}t.start.push(this.sourceToken)}return}if(this.indent>=n.indent){let o=!this.onKeyLine&&this.indent===n.indent,r=o&&(t.sep||t.explicitKey)&&this.type!=="seq-item-ind",i=[];if(r&&t.sep&&!t.value){let s=[];for(let a=0;a<t.sep.length;++a){let c=t.sep[a];switch(c.type){case"newline":s.push(a);break;case"space":break;case"comment":c.indent>n.indent&&(s.length=0);break;default:s.length=0}}s.length>=2&&(i=t.sep.splice(s[1]))}switch(this.type){case"anchor":case"tag":r||t.value?(i.push(this.sourceToken),n.items.push({start:i}),this.onKeyLine=!0):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"explicit-key-ind":!t.sep&&!t.explicitKey?(t.start.push(this.sourceToken),t.explicitKey=!0):r||t.value?(i.push(this.sourceToken),n.items.push({start:i,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(t.explicitKey)if(t.sep)if(t.value)n.items.push({start:[],key:null,sep:[this.sourceToken]});else if(mn(t.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(fu(t.key)&&!mn(t.sep,"newline")){let s=po(t.start),a=t.key,c=t.sep;c.push(this.sourceToken),delete t.key,delete t.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:a,sep:c}]})}else i.length>0?t.sep=t.sep.concat(i,this.sourceToken):t.sep.push(this.sourceToken);else if(mn(t.start,"newline"))Object.assign(t,{key:null,sep:[this.sourceToken]});else{let s=po(t.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:null,sep:[this.sourceToken]}]})}else t.sep?t.value||r?n.items.push({start:i,key:null,sep:[this.sourceToken]}):mn(t.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let s=this.flowScalar(this.type);r||t.value?(n.items.push({start:i,key:s,sep:[]}),this.onKeyLine=!0):t.sep?this.stack.push(s):(Object.assign(t,{key:s,sep:[]}),this.onKeyLine=!0);return}default:{let s=this.startBlockValue(n);if(s){if(s.type==="block-seq"){if(!t.explicitKey&&t.sep&&!mn(t.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else o&&n.items.push({start:i});this.stack.push(s);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(n){let t=n.items[n.items.length-1];switch(this.type){case"newline":if(t.value){let o="end"in t.value?t.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):n.items.push({start:[this.sourceToken]})}else t.start.push(this.sourceToken);return;case"space":case"comment":if(t.value)n.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(t.start,n.indent)){let r=n.items[n.items.length-2]?.value?.end;if(Array.isArray(r)){Ki(r,t.start),r.push(this.sourceToken),n.items.pop();return}}t.start.push(this.sourceToken)}return;case"anchor":case"tag":if(t.value||this.indent<=n.indent)break;t.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==n.indent)break;t.value||mn(t.start,"seq-item-ind")?n.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return}if(this.indent>n.indent){let o=this.startBlockValue(n);if(o){this.stack.push(o);return}}yield*this.pop(),yield*this.step()}*flowCollection(n){let t=n.items[n.items.length-1];if(this.type==="flow-error-end"){let o;do yield*this.pop(),o=this.peek(1);while(o?.type==="flow-collection")}else if(n.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!t||t.sep?n.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return;case"map-value-ind":!t||t.value?n.items.push({start:[],key:null,sep:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!t||t.value?n.items.push({start:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let r=this.flowScalar(this.type);!t||t.value?n.items.push({start:[],key:r,sep:[]}):t.sep?this.stack.push(r):Object.assign(t,{key:r,sep:[]});return}case"flow-map-end":case"flow-seq-end":n.end.push(this.sourceToken);return}let o=this.startBlockValue(n);o?this.stack.push(o):(yield*this.pop(),yield*this.step())}else{let o=this.peek(2);if(o.type==="block-map"&&(this.type==="map-value-ind"&&o.indent===n.indent||this.type==="newline"&&!o.items[o.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&o.type!=="flow-collection"){let r=Fi(o),i=po(r);du(n);let s=n.end.splice(1,n.end.length);s.push(this.sourceToken);let a={type:"block-map",offset:n.offset,indent:n.indent,items:[{start:i,key:n,sep:s}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=a}else yield*this.lineEnd(n)}}flowScalar(n){if(this.onNewLine){let t=this.source.indexOf(`
`)+1;for(;t!==0;)this.onNewLine(this.offset+t),t=this.source.indexOf(`
`,t)+1}return{type:n,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(n){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;let t=Fi(n),o=po(t);return o.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;let t=Fi(n),o=po(t);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(n,t){return this.type!=="comment"||this.indent<=t?!1:n.every(o=>o.type==="newline"||o.type==="space")}*documentEnd(n){this.type!=="doc-mode"&&(n.end?n.end.push(this.sourceToken):n.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(n){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:n.end?n.end.push(this.sourceToken):n.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function Eh(e){let n=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||n&&new hr||null,prettyErrors:n}}function pu(e,n={}){let{lineCounter:t,prettyErrors:o}=Eh(n),r=new gr(t?.addNewLine),i=new pr(n),s=null;for(let a of i.compose(r.parse(e),!0,e.length))if(!s)s=a;else if(s.options.logLevel!=="silent"){s.errors.push(new Tt(a.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return o&&t&&(s.errors.forEach(Ta(e,t)),s.warnings.forEach(Ta(e,t))),s}function ja(e,n,t){let o;typeof n=="function"?o=n:t===void 0&&n&&typeof n=="object"&&(t=n);let r=pu(e,t);if(!r)return null;if(r.warnings.forEach(i=>xi(r.options.logLevel,i)),r.errors.length>0){if(r.options.logLevel!=="silent")throw r.errors[0];r.errors=[]}return r.toJS(Object.assign({reviver:o},t))}var H=require("react/jsx-runtime"),L=require("react");function Re(e){if(typeof e=="string"||typeof e=="number")return""+e;let n="";if(Array.isArray(e))for(let t=0,o;t<e.length;t++)(o=Re(e[t]))!==""&&(n+=(n&&" ")+o);else for(let t in e)e[t]&&(n+=(n&&" ")+t);return n}var Mh={value:()=>{}};function On(){for(var e=0,n=arguments.length,t={},o;e<n;++e){if(!(o=arguments[e]+"")||o in t||/[\s.]/.test(o))throw new Error("illegal type: "+o);t[o]=[]}return new qi(t)}function qi(e){this._=e}function Th(e,n){return e.trim().split(/^|\s+/).map(function(t){var o="",r=t.indexOf(".");if(r>=0&&(o=t.slice(r+1),t=t.slice(0,r)),t&&!n.hasOwnProperty(t))throw new Error("unknown type: "+t);return{type:t,name:o}})}qi.prototype=On.prototype={constructor:qi,on:function(e,n){var t=this._,o=Th(e+"",t),r,i=-1,s=o.length;if(arguments.length<2){for(;++i<s;)if((r=(e=o[i]).type)&&(r=Ah(t[r],e.name)))return r;return}if(n!=null&&typeof n!="function")throw new Error("invalid callback: "+n);for(;++i<s;)if(r=(e=o[i]).type)t[r]=mu(t[r],e.name,n);else if(n==null)for(r in t)t[r]=mu(t[r],e.name,null);return this},copy:function(){var e={},n=this._;for(var t in n)e[t]=n[t].slice();return new qi(e)},call:function(e,n){if((r=arguments.length-2)>0)for(var t=new Array(r),o=0,r,i;o<r;++o)t[o]=arguments[o+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],o=0,r=i.length;o<r;++o)i[o].value.apply(n,t)},apply:function(e,n,t){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var o=this._[e],r=0,i=o.length;r<i;++r)o[r].value.apply(n,t)}};function Ah(e,n){for(var t=0,o=e.length,r;t<o;++t)if((r=e[t]).name===n)return r.value}function mu(e,n,t){for(var o=0,r=e.length;o<r;++o)if(e[o].name===n){e[o]=Mh,e=e.slice(0,o).concat(e.slice(o+1));break}return t!=null&&e.push({name:n,value:t}),e}var Fa="http://www.w3.org/1999/xhtml",hu={svg:"http://www.w3.org/2000/svg",xhtml:Fa,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function wr(e){var n=e+="",t=n.indexOf(":");return t>=0&&(n=e.slice(0,t))!=="xmlns"&&(e=e.slice(t+1)),hu.hasOwnProperty(n)?{space:hu[n],local:e}:e}function Ih(e){return function(){var n=this.ownerDocument,t=this.namespaceURI;return t===Fa&&n.documentElement.namespaceURI===Fa?n.createElement(e):n.createElementNS(t,e)}}function Dh(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function gu(e){var n=wr(e);return(n.local?Dh:Ih)(n)}function Oh(){}function Wi(e){return e==null?Oh:function(){return this.querySelector(e)}}function Ph(e){typeof e!="function"&&(e=Wi(e));for(var n=this._groups,t=n.length,o=new Array(t),r=0;r<t;++r)for(var i=n[r],s=i.length,a=o[r]=new Array(s),c,u,p=0;p<s;++p)(c=i[p])&&(u=e.call(c,c.__data__,p,i))&&("__data__"in c&&(u.__data__=c.__data__),a[p]=u);return new lt(o,this._parents)}function Rh(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function $h(){return[]}function qa(e){return e==null?$h:function(){return this.querySelectorAll(e)}}function Lh(e){return function(){return Rh(e.apply(this,arguments))}}function Hh(e){typeof e=="function"?e=Lh(e):e=qa(e);for(var n=this._groups,t=n.length,o=[],r=[],i=0;i<t;++i)for(var s=n[i],a=s.length,c,u=0;u<a;++u)(c=s[u])&&(o.push(e.call(c,c.__data__,u,s)),r.push(c));return new lt(o,r)}function Ua(e){return function(){return this.matches(e)}}function wu(e){return function(n){return n.matches(e)}}var Vh=Array.prototype.find;function zh(e){return function(){return Vh.call(this.children,e)}}function Bh(){return this.firstElementChild}function jh(e){return this.select(e==null?Bh:zh(typeof e=="function"?e:wu(e)))}var Fh=Array.prototype.filter;function Kh(){return Array.from(this.children)}function qh(e){return function(){return Fh.call(this.children,e)}}function Uh(e){return this.selectAll(e==null?Kh:qh(typeof e=="function"?e:wu(e)))}function Wh(e){typeof e!="function"&&(e=Ua(e));for(var n=this._groups,t=n.length,o=new Array(t),r=0;r<t;++r)for(var i=n[r],s=i.length,a=o[r]=[],c,u=0;u<s;++u)(c=i[u])&&e.call(c,c.__data__,u,i)&&a.push(c);return new lt(o,this._parents)}function yu(e){return new Array(e.length)}function Yh(){return new lt(this._enter||this._groups.map(yu),this._parents)}function Ui(e,n){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=n}Ui.prototype={constructor:Ui,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,n){return this._parent.insertBefore(e,n)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function Jh(e){return function(){return e}}function Xh(e,n,t,o,r,i){for(var s=0,a,c=n.length,u=i.length;s<u;++s)(a=n[s])?(a.__data__=i[s],o[s]=a):t[s]=new Ui(e,i[s]);for(;s<c;++s)(a=n[s])&&(r[s]=a)}function Gh(e,n,t,o,r,i,s){var a,c,u=new Map,p=n.length,m=i.length,f=new Array(p),g;for(a=0;a<p;++a)(c=n[a])&&(f[a]=g=s.call(c,c.__data__,a,n)+"",u.has(g)?r[a]=c:u.set(g,c));for(a=0;a<m;++a)g=s.call(e,i[a],a,i)+"",(c=u.get(g))?(o[a]=c,c.__data__=i[a],u.delete(g)):t[a]=new Ui(e,i[a]);for(a=0;a<p;++a)(c=n[a])&&u.get(f[a])===c&&(r[a]=c)}function Zh(e){return e.__data__}function Qh(e,n){if(!arguments.length)return Array.from(this,Zh);var t=n?Gh:Xh,o=this._parents,r=this._groups;typeof e!="function"&&(e=Jh(e));for(var i=r.length,s=new Array(i),a=new Array(i),c=new Array(i),u=0;u<i;++u){var p=o[u],m=r[u],f=m.length,g=eg(e.call(p,p&&p.__data__,u,o)),y=g.length,h=a[u]=new Array(y),w=s[u]=new Array(y),b=c[u]=new Array(f);t(p,m,h,w,b,g,n);for(var N=0,v=0,k,S;N<y;++N)if(k=h[N]){for(N>=v&&(v=N+1);!(S=w[v])&&++v<y;);k._next=S||null}}return s=new lt(s,o),s._enter=a,s._exit=c,s}function eg(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function tg(){return new lt(this._exit||this._groups.map(yu),this._parents)}function ng(e,n,t){var o=this.enter(),r=this,i=this.exit();return typeof e=="function"?(o=e(o),o&&(o=o.selection())):o=o.append(e+""),n!=null&&(r=n(r),r&&(r=r.selection())),t==null?i.remove():t(i),o&&r?o.merge(r).order():r}function og(e){for(var n=e.selection?e.selection():e,t=this._groups,o=n._groups,r=t.length,i=o.length,s=Math.min(r,i),a=new Array(r),c=0;c<s;++c)for(var u=t[c],p=o[c],m=u.length,f=a[c]=new Array(m),g,y=0;y<m;++y)(g=u[y]||p[y])&&(f[y]=g);for(;c<r;++c)a[c]=t[c];return new lt(a,this._parents)}function rg(){for(var e=this._groups,n=-1,t=e.length;++n<t;)for(var o=e[n],r=o.length-1,i=o[r],s;--r>=0;)(s=o[r])&&(i&&s.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(s,i),i=s);return this}function ig(e){e||(e=sg);function n(m,f){return m&&f?e(m.__data__,f.__data__):!m-!f}for(var t=this._groups,o=t.length,r=new Array(o),i=0;i<o;++i){for(var s=t[i],a=s.length,c=r[i]=new Array(a),u,p=0;p<a;++p)(u=s[p])&&(c[p]=u);c.sort(n)}return new lt(r,this._parents).order()}function sg(e,n){return e<n?-1:e>n?1:e>=n?0:NaN}function ag(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function lg(){return Array.from(this)}function cg(){for(var e=this._groups,n=0,t=e.length;n<t;++n)for(var o=e[n],r=0,i=o.length;r<i;++r){var s=o[r];if(s)return s}return null}function ug(){let e=0;for(let n of this)++e;return e}function dg(){return!this.node()}function fg(e){for(var n=this._groups,t=0,o=n.length;t<o;++t)for(var r=n[t],i=0,s=r.length,a;i<s;++i)(a=r[i])&&e.call(a,a.__data__,i,r);return this}function pg(e){return function(){this.removeAttribute(e)}}function mg(e){return function(){this.removeAttributeNS(e.space,e.local)}}function hg(e,n){return function(){this.setAttribute(e,n)}}function gg(e,n){return function(){this.setAttributeNS(e.space,e.local,n)}}function wg(e,n){return function(){var t=n.apply(this,arguments);t==null?this.removeAttribute(e):this.setAttribute(e,t)}}function yg(e,n){return function(){var t=n.apply(this,arguments);t==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,t)}}function bg(e,n){var t=wr(e);if(arguments.length<2){var o=this.node();return t.local?o.getAttributeNS(t.space,t.local):o.getAttribute(t)}return this.each((n==null?t.local?mg:pg:typeof n=="function"?t.local?yg:wg:t.local?gg:hg)(t,n))}function bu(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function vg(e){return function(){this.style.removeProperty(e)}}function xg(e,n,t){return function(){this.style.setProperty(e,n,t)}}function kg(e,n,t){return function(){var o=n.apply(this,arguments);o==null?this.style.removeProperty(e):this.style.setProperty(e,o,t)}}function Sg(e,n,t){return arguments.length>1?this.each((n==null?vg:typeof n=="function"?kg:xg)(e,n,t??"")):Pn(this.node(),e)}function Pn(e,n){return e.style.getPropertyValue(n)||bu(e).getComputedStyle(e,null).getPropertyValue(n)}function Ng(e){return function(){delete this[e]}}function _g(e,n){return function(){this[e]=n}}function Eg(e,n){return function(){var t=n.apply(this,arguments);t==null?delete this[e]:this[e]=t}}function Cg(e,n){return arguments.length>1?this.each((n==null?Ng:typeof n=="function"?Eg:_g)(e,n)):this.node()[e]}function vu(e){return e.trim().split(/^|\s+/)}function Wa(e){return e.classList||new xu(e)}function xu(e){this._node=e,this._names=vu(e.getAttribute("class")||"")}xu.prototype={add:function(e){var n=this._names.indexOf(e);n<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var n=this._names.indexOf(e);n>=0&&(this._names.splice(n,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function ku(e,n){for(var t=Wa(e),o=-1,r=n.length;++o<r;)t.add(n[o])}function Su(e,n){for(var t=Wa(e),o=-1,r=n.length;++o<r;)t.remove(n[o])}function Mg(e){return function(){ku(this,e)}}function Tg(e){return function(){Su(this,e)}}function Ag(e,n){return function(){(n.apply(this,arguments)?ku:Su)(this,e)}}function Ig(e,n){var t=vu(e+"");if(arguments.length<2){for(var o=Wa(this.node()),r=-1,i=t.length;++r<i;)if(!o.contains(t[r]))return!1;return!0}return this.each((typeof n=="function"?Ag:n?Mg:Tg)(t,n))}function Dg(){this.textContent=""}function Og(e){return function(){this.textContent=e}}function Pg(e){return function(){var n=e.apply(this,arguments);this.textContent=n??""}}function Rg(e){return arguments.length?this.each(e==null?Dg:(typeof e=="function"?Pg:Og)(e)):this.node().textContent}function $g(){this.innerHTML=""}function Lg(e){return function(){this.innerHTML=e}}function Hg(e){return function(){var n=e.apply(this,arguments);this.innerHTML=n??""}}function Vg(e){return arguments.length?this.each(e==null?$g:(typeof e=="function"?Hg:Lg)(e)):this.node().innerHTML}function zg(){this.nextSibling&&this.parentNode.appendChild(this)}function Bg(){return this.each(zg)}function jg(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function Fg(){return this.each(jg)}function Kg(e){var n=typeof e=="function"?e:gu(e);return this.select(function(){return this.appendChild(n.apply(this,arguments))})}function qg(){return null}function Ug(e,n){var t=typeof e=="function"?e:gu(e),o=n==null?qg:typeof n=="function"?n:Wi(n);return this.select(function(){return this.insertBefore(t.apply(this,arguments),o.apply(this,arguments)||null)})}function Wg(){var e=this.parentNode;e&&e.removeChild(this)}function Yg(){return this.each(Wg)}function Jg(){var e=this.cloneNode(!1),n=this.parentNode;return n?n.insertBefore(e,this.nextSibling):e}function Xg(){var e=this.cloneNode(!0),n=this.parentNode;return n?n.insertBefore(e,this.nextSibling):e}function Gg(e){return this.select(e?Xg:Jg)}function Zg(e){return arguments.length?this.property("__data__",e):this.node().__data__}function Qg(e){return function(n){e.call(this,n,this.__data__)}}function ew(e){return e.trim().split(/^|\s+/).map(function(n){var t="",o=n.indexOf(".");return o>=0&&(t=n.slice(o+1),n=n.slice(0,o)),{type:n,name:t}})}function tw(e){return function(){var n=this.__on;if(n){for(var t=0,o=-1,r=n.length,i;t<r;++t)i=n[t],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):n[++o]=i;++o?n.length=o:delete this.__on}}}function nw(e,n,t){return function(){var o=this.__on,r,i=Qg(n);if(o){for(var s=0,a=o.length;s<a;++s)if((r=o[s]).type===e.type&&r.name===e.name){this.removeEventListener(r.type,r.listener,r.options),this.addEventListener(r.type,r.listener=i,r.options=t),r.value=n;return}}this.addEventListener(e.type,i,t),r={type:e.type,name:e.name,value:n,listener:i,options:t},o?o.push(r):this.__on=[r]}}function ow(e,n,t){var o=ew(e+""),r,i=o.length,s;if(arguments.length<2){var a=this.node().__on;if(a){for(var c=0,u=a.length,p;c<u;++c)for(r=0,p=a[c];r<i;++r)if((s=o[r]).type===p.type&&s.name===p.name)return p.value}return}for(a=n?nw:tw,r=0;r<i;++r)this.each(a(o[r],n,t));return this}function Nu(e,n,t){var o=bu(e),r=o.CustomEvent;typeof r=="function"?r=new r(n,t):(r=o.document.createEvent("Event"),t?(r.initEvent(n,t.bubbles,t.cancelable),r.detail=t.detail):r.initEvent(n,!1,!1)),e.dispatchEvent(r)}function rw(e,n){return function(){return Nu(this,e,n)}}function iw(e,n){return function(){return Nu(this,e,n.apply(this,arguments))}}function sw(e,n){return this.each((typeof n=="function"?iw:rw)(e,n))}function*aw(){for(var e=this._groups,n=0,t=e.length;n<t;++n)for(var o=e[n],r=0,i=o.length,s;r<i;++r)(s=o[r])&&(yield s)}var _u=[null];function lt(e,n){this._groups=e,this._parents=n}function Rn(){return new lt([[document.documentElement]],_u)}function lw(){return this}lt.prototype=Rn.prototype={constructor:lt,select:Ph,selectAll:Hh,selectChild:jh,selectChildren:Uh,filter:Wh,data:Qh,enter:Yh,exit:tg,join:ng,merge:og,selection:lw,order:rg,sort:ig,call:ag,nodes:lg,node:cg,size:ug,empty:dg,each:fg,attr:bg,style:Sg,property:Cg,classed:Ig,text:Rg,html:Vg,raise:Bg,lower:Fg,append:Kg,insert:Ug,remove:Yg,clone:Gg,datum:Zg,on:ow,dispatch:sw,[Symbol.iterator]:aw};function Qe(e){return typeof e=="string"?new lt([[document.querySelector(e)]],[document.documentElement]):new lt([[e]],_u)}var cw=0;function uw(){return new Ka}function Ka(){this._="@"+(++cw).toString(36)}Ka.prototype=uw.prototype={constructor:Ka,get:function(e){for(var n=this._;!(n in e);)if(!(e=e.parentNode))return;return e[n]},set:function(e,n){return e[this._]=n},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function dw(e){let n;for(;n=e.sourceEvent;)e=n;return e}function rt(e,n){if(e=dw(e),n===void 0&&(n=e.currentTarget),n){var t=n.ownerSVGElement||n;if(t.createSVGPoint){var o=t.createSVGPoint();return o.x=e.clientX,o.y=e.clientY,o=o.matrixTransform(n.getScreenCTM().inverse()),[o.x,o.y]}if(n.getBoundingClientRect){var r=n.getBoundingClientRect();return[e.clientX-r.left-n.clientLeft,e.clientY-r.top-n.clientTop]}}return[e.pageX,e.pageY]}var fw={passive:!1},yr={capture:!0,passive:!1};function Ya(e){e.stopImmediatePropagation()}function mo(e){e.preventDefault(),e.stopImmediatePropagation()}function Xa(e){var n=e.document.documentElement,t=Qe(e).on("dragstart.drag",mo,yr);"onselectstart"in n?t.on("selectstart.drag",mo,yr):(n.__noselect=n.style.MozUserSelect,n.style.MozUserSelect="none")}function Ga(e,n){var t=e.document.documentElement,o=Qe(e).on("dragstart.drag",null);n&&(o.on("click.drag",mo,yr),setTimeout(function(){o.on("click.drag",null)},0)),"onselectstart"in t?o.on("selectstart.drag",null):(t.style.MozUserSelect=t.__noselect,delete t.__noselect)}var Yi=e=>()=>e;function Ja(e,{sourceEvent:n,subject:t,target:o,identifier:r,active:i,x:s,y:a,dx:c,dy:u,dispatch:p}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:n,enumerable:!0,configurable:!0},subject:{value:t,enumerable:!0,configurable:!0},target:{value:o,enumerable:!0,configurable:!0},identifier:{value:r,enumerable:!0,configurable:!0},active:{value:i,enumerable:!0,configurable:!0},x:{value:s,enumerable:!0,configurable:!0},y:{value:a,enumerable:!0,configurable:!0},dx:{value:c,enumerable:!0,configurable:!0},dy:{value:u,enumerable:!0,configurable:!0},_:{value:p}})}Ja.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function pw(e){return!e.ctrlKey&&!e.button}function mw(){return this.parentNode}function hw(e,n){return n??{x:e.x,y:e.y}}function gw(){return navigator.maxTouchPoints||"ontouchstart"in this}function Za(){var e=pw,n=mw,t=hw,o=gw,r={},i=On("start","drag","end"),s=0,a,c,u,p,m=0;function f(k){k.on("mousedown.drag",g).filter(o).on("touchstart.drag",w).on("touchmove.drag",b,fw).on("touchend.drag touchcancel.drag",N).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function g(k,S){if(!(p||!e.call(this,k,S))){var E=v(this,n.call(this,k,S),k,S,"mouse");E&&(Qe(k.view).on("mousemove.drag",y,yr).on("mouseup.drag",h,yr),Xa(k.view),Ya(k),u=!1,a=k.clientX,c=k.clientY,E("start",k))}}function y(k){if(mo(k),!u){var S=k.clientX-a,E=k.clientY-c;u=S*S+E*E>m}r.mouse("drag",k)}function h(k){Qe(k.view).on("mousemove.drag mouseup.drag",null),Ga(k.view,u),mo(k),r.mouse("end",k)}function w(k,S){if(e.call(this,k,S)){var E=k.changedTouches,T=n.call(this,k,S),M=E.length,O,U;for(O=0;O<M;++O)(U=v(this,T,k,S,E[O].identifier,E[O]))&&(Ya(k),U("start",k,E[O]))}}function b(k){var S=k.changedTouches,E=S.length,T,M;for(T=0;T<E;++T)(M=r[S[T].identifier])&&(mo(k),M("drag",k,S[T]))}function N(k){var S=k.changedTouches,E=S.length,T,M;for(p&&clearTimeout(p),p=setTimeout(function(){p=null},500),T=0;T<E;++T)(M=r[S[T].identifier])&&(Ya(k),M("end",k,S[T]))}function v(k,S,E,T,M,O){var U=i.copy(),V=rt(O||E,S),q,K,_;if((_=t.call(k,new Ja("beforestart",{sourceEvent:E,target:f,identifier:M,active:s,x:V[0],y:V[1],dx:0,dy:0,dispatch:U}),T))!=null)return q=_.x-V[0]||0,K=_.y-V[1]||0,function I(D,R,z){var B=V,Y;switch(D){case"start":r[M]=I,Y=s++;break;case"end":delete r[M],--s;case"drag":V=rt(z||R,S),Y=s;break}U.call(D,k,new Ja(D,{sourceEvent:R,subject:_,target:f,identifier:M,active:Y,x:V[0]+q,y:V[1]+K,dx:V[0]-B[0],dy:V[1]-B[1],dispatch:U}),T)}}return f.filter=function(k){return arguments.length?(e=typeof k=="function"?k:Yi(!!k),f):e},f.container=function(k){return arguments.length?(n=typeof k=="function"?k:Yi(k),f):n},f.subject=function(k){return arguments.length?(t=typeof k=="function"?k:Yi(k),f):t},f.touchable=function(k){return arguments.length?(o=typeof k=="function"?k:Yi(!!k),f):o},f.on=function(){var k=i.on.apply(i,arguments);return k===i?f:k},f.clickDistance=function(k){return arguments.length?(m=(k=+k)*k,f):Math.sqrt(m)},f}function yo(e,n,t){e.prototype=n.prototype=t,t.constructor=e}function xr(e,n){var t=Object.create(e.prototype);for(var o in n)t[o]=n[o];return t}function hn(){}var Vn=.7,wo=1/Vn,ho="\\s*([+-]?\\d+)\\s*",br="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Kt="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",ww=/^#([0-9a-f]{3,8})$/,yw=new RegExp(`^rgb\\(${ho},${ho},${ho}\\)$`),bw=new RegExp(`^rgb\\(${Kt},${Kt},${Kt}\\)$`),vw=new RegExp(`^rgba\\(${ho},${ho},${ho},${br}\\)$`),xw=new RegExp(`^rgba\\(${Kt},${Kt},${Kt},${br}\\)$`),kw=new RegExp(`^hsl\\(${br},${Kt},${Kt}\\)$`),Sw=new RegExp(`^hsla\\(${br},${Kt},${Kt},${br}\\)$`),Eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};yo(hn,tn,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Cu,formatHex:Cu,formatHex8:Nw,formatHsl:_w,formatRgb:Mu,toString:Mu});function Cu(){return this.rgb().formatHex()}function Nw(){return this.rgb().formatHex8()}function _w(){return Lu(this).formatHsl()}function Mu(){return this.rgb().formatRgb()}function tn(e){var n,t;return e=(e+"").trim().toLowerCase(),(n=ww.exec(e))?(t=n[1].length,n=parseInt(n[1],16),t===6?Tu(n):t===3?new qe(n>>8&15|n>>4&240,n>>4&15|n&240,(n&15)<<4|n&15,1):t===8?Ji(n>>24&255,n>>16&255,n>>8&255,(n&255)/255):t===4?Ji(n>>12&15|n>>8&240,n>>8&15|n>>4&240,n>>4&15|n&240,((n&15)<<4|n&15)/255):null):(n=yw.exec(e))?new qe(n[1],n[2],n[3],1):(n=bw.exec(e))?new qe(n[1]*255/100,n[2]*255/100,n[3]*255/100,1):(n=vw.exec(e))?Ji(n[1],n[2],n[3],n[4]):(n=xw.exec(e))?Ji(n[1]*255/100,n[2]*255/100,n[3]*255/100,n[4]):(n=kw.exec(e))?Du(n[1],n[2]/100,n[3]/100,1):(n=Sw.exec(e))?Du(n[1],n[2]/100,n[3]/100,n[4]):Eu.hasOwnProperty(e)?Tu(Eu[e]):e==="transparent"?new qe(NaN,NaN,NaN,0):null}function Tu(e){return new qe(e>>16&255,e>>8&255,e&255,1)}function Ji(e,n,t,o){return o<=0&&(e=n=t=NaN),new qe(e,n,t,o)}function rl(e){return e instanceof hn||(e=tn(e)),e?(e=e.rgb(),new qe(e.r,e.g,e.b,e.opacity)):new qe}function kr(e,n,t,o){return arguments.length===1?rl(e):new qe(e,n,t,o??1)}function qe(e,n,t,o){this.r=+e,this.g=+n,this.b=+t,this.opacity=+o}yo(qe,kr,xr(hn,{brighter(e){return e=e==null?wo:Math.pow(wo,e),new qe(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?Vn:Math.pow(Vn,e),new qe(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new qe(Ln(this.r),Ln(this.g),Ln(this.b),Gi(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Au,formatHex:Au,formatHex8:Ew,formatRgb:Iu,toString:Iu}));function Au(){return`#${$n(this.r)}${$n(this.g)}${$n(this.b)}`}function Ew(){return`#${$n(this.r)}${$n(this.g)}${$n(this.b)}${$n((isNaN(this.opacity)?1:this.opacity)*255)}`}function Iu(){let e=Gi(this.opacity);return`${e===1?"rgb(":"rgba("}${Ln(this.r)}, ${Ln(this.g)}, ${Ln(this.b)}${e===1?")":`, ${e})`}`}function Gi(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function Ln(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function $n(e){return e=Ln(e),(e<16?"0":"")+e.toString(16)}function Du(e,n,t,o){return o<=0?e=n=t=NaN:t<=0||t>=1?e=n=NaN:n<=0&&(e=NaN),new It(e,n,t,o)}function Lu(e){if(e instanceof It)return new It(e.h,e.s,e.l,e.opacity);if(e instanceof hn||(e=tn(e)),!e)return new It;if(e instanceof It)return e;e=e.rgb();var n=e.r/255,t=e.g/255,o=e.b/255,r=Math.min(n,t,o),i=Math.max(n,t,o),s=NaN,a=i-r,c=(i+r)/2;return a?(n===i?s=(t-o)/a+(t<o)*6:t===i?s=(o-n)/a+2:s=(n-t)/a+4,a/=c<.5?i+r:2-i-r,s*=60):a=c>0&&c<1?0:s,new It(s,a,c,e.opacity)}function Qi(e,n,t,o){return arguments.length===1?Lu(e):new It(e,n,t,o??1)}function It(e,n,t,o){this.h=+e,this.s=+n,this.l=+t,this.opacity=+o}yo(It,Qi,xr(hn,{brighter(e){return e=e==null?wo:Math.pow(wo,e),new It(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Vn:Math.pow(Vn,e),new It(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,n=isNaN(e)||isNaN(this.s)?0:this.s,t=this.l,o=t+(t<.5?t:1-t)*n,r=2*t-o;return new qe(Qa(e>=240?e-240:e+120,r,o),Qa(e,r,o),Qa(e<120?e+240:e-120,r,o),this.opacity)},clamp(){return new It(Ou(this.h),Xi(this.s),Xi(this.l),Gi(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=Gi(this.opacity);return`${e===1?"hsl(":"hsla("}${Ou(this.h)}, ${Xi(this.s)*100}%, ${Xi(this.l)*100}%${e===1?")":`, ${e})`}`}}));function Ou(e){return e=(e||0)%360,e<0?e+360:e}function Xi(e){return Math.max(0,Math.min(1,e||0))}function Qa(e,n,t){return(e<60?n+(t-n)*e/60:e<180?t:e<240?n+(t-n)*(240-e)/60:n)*255}var Hu=Math.PI/180,Vu=180/Math.PI,Zi=18,zu=.96422,Bu=1,ju=.82521,Fu=4/29,go=6/29,Ku=3*go*go,Cw=go*go*go;function qu(e){if(e instanceof qt)return new qt(e.l,e.a,e.b,e.opacity);if(e instanceof en)return Wu(e);e instanceof qe||(e=rl(e));var n=ol(e.r),t=ol(e.g),o=ol(e.b),r=el((.2225045*n+.7168786*t+.0606169*o)/Bu),i,s;return n===t&&t===o?i=s=r:(i=el((.4360747*n+.3850649*t+.1430804*o)/zu),s=el((.0139322*n+.0971045*t+.7141733*o)/ju)),new qt(116*r-16,500*(i-r),200*(r-s),e.opacity)}function Uu(e,n,t,o){return arguments.length===1?qu(e):new qt(e,n,t,o??1)}function qt(e,n,t,o){this.l=+e,this.a=+n,this.b=+t,this.opacity=+o}yo(qt,Uu,xr(hn,{brighter(e){return new qt(this.l+Zi*(e??1),this.a,this.b,this.opacity)},darker(e){return new qt(this.l-Zi*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,n=isNaN(this.a)?e:e+this.a/500,t=isNaN(this.b)?e:e-this.b/200;return n=zu*tl(n),e=Bu*tl(e),t=ju*tl(t),new qe(nl(3.1338561*n-1.6168667*e-.4906146*t),nl(-.9787684*n+1.9161415*e+.033454*t),nl(.0719453*n-.2289914*e+1.4052427*t),this.opacity)}}));function el(e){return e>Cw?Math.pow(e,1/3):e/Ku+Fu}function tl(e){return e>go?e*e*e:Ku*(e-Fu)}function nl(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function ol(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function Mw(e){if(e instanceof en)return new en(e.h,e.c,e.l,e.opacity);if(e instanceof qt||(e=qu(e)),e.a===0&&e.b===0)return new en(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var n=Math.atan2(e.b,e.a)*Vu;return new en(n<0?n+360:n,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function es(e,n,t,o){return arguments.length===1?Mw(e):new en(e,n,t,o??1)}function en(e,n,t,o){this.h=+e,this.c=+n,this.l=+t,this.opacity=+o}function Wu(e){if(isNaN(e.h))return new qt(e.l,0,0,e.opacity);var n=e.h*Hu;return new qt(e.l,Math.cos(n)*e.c,Math.sin(n)*e.c,e.opacity)}yo(en,es,xr(hn,{brighter(e){return new en(this.h,this.c,this.l+Zi*(e??1),this.opacity)},darker(e){return new en(this.h,this.c,this.l-Zi*(e??1),this.opacity)},rgb(){return Wu(this).rgb()}}));var Yu=-.14861,il=1.78277,sl=-.29227,ts=-.90649,vr=1.97294,Pu=vr*ts,Ru=vr*il,$u=il*sl-ts*Yu;function Tw(e){if(e instanceof Hn)return new Hn(e.h,e.s,e.l,e.opacity);e instanceof qe||(e=rl(e));var n=e.r/255,t=e.g/255,o=e.b/255,r=($u*o+Pu*n-Ru*t)/($u+Pu-Ru),i=o-r,s=(vr*(t-r)-sl*i)/ts,a=Math.sqrt(s*s+i*i)/(vr*r*(1-r)),c=a?Math.atan2(s,i)*Vu-120:NaN;return new Hn(c<0?c+360:c,a,r,e.opacity)}function ns(e,n,t,o){return arguments.length===1?Tw(e):new Hn(e,n,t,o??1)}function Hn(e,n,t,o){this.h=+e,this.s=+n,this.l=+t,this.opacity=+o}yo(Hn,ns,xr(hn,{brighter(e){return e=e==null?wo:Math.pow(wo,e),new Hn(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Vn:Math.pow(Vn,e),new Hn(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*Hu,n=+this.l,t=isNaN(this.s)?0:this.s*n*(1-n),o=Math.cos(e),r=Math.sin(e);return new qe(255*(n+t*(Yu*o+il*r)),255*(n+t*(sl*o+ts*r)),255*(n+t*(vr*o)),this.opacity)}}));function Gu(e,n,t,o,r){var i=e*e,s=i*e;return((1-3*e+3*i-s)*n+(4-6*i+3*s)*t+(1+3*e+3*i-3*s)*o+s*r)/6}function Aw(e){var n=e.length-1;return function(t){var o=t<=0?t=0:t>=1?(t=1,n-1):Math.floor(t*n),r=e[o],i=e[o+1],s=o>0?e[o-1]:2*r-i,a=o<n-1?e[o+2]:2*i-r;return Gu((t-o/n)*n,s,r,i,a)}}function Iw(e){var n=e.length;return function(t){var o=Math.floor(((t%=1)<0?++t:t)*n),r=e[(o+n-1)%n],i=e[o%n],s=e[(o+1)%n],a=e[(o+2)%n];return Gu((t-o/n)*n,r,i,s,a)}}var rs=e=>()=>e;function Zu(e,n){return function(t){return e+t*n}}function Dw(e,n,t){return e=Math.pow(e,t),n=Math.pow(n,t)-e,t=1/t,function(o){return Math.pow(e+o*n,t)}}function ul(e,n){var t=n-e;return t?Zu(e,t>180||t<-180?t-360*Math.round(t/360):t):rs(isNaN(e)?n:e)}function Ow(e){return(e=+e)==1?it:function(n,t){return t-n?Dw(n,t,e):rs(isNaN(n)?t:n)}}function it(e,n){var t=n-e;return t?Zu(e,t):rs(isNaN(e)?n:e)}var Sr=(function e(n){var t=Ow(n);function o(r,i){var s=t((r=kr(r)).r,(i=kr(i)).r),a=t(r.g,i.g),c=t(r.b,i.b),u=it(r.opacity,i.opacity);return function(p){return r.r=s(p),r.g=a(p),r.b=c(p),r.opacity=u(p),r+""}}return o.gamma=e,o})(1);function Qu(e){return function(n){var t=n.length,o=new Array(t),r=new Array(t),i=new Array(t),s,a;for(s=0;s<t;++s)a=kr(n[s]),o[s]=a.r||0,r[s]=a.g||0,i[s]=a.b||0;return o=e(o),r=e(r),i=e(i),a.opacity=1,function(c){return a.r=o(c),a.g=r(c),a.b=i(c),a+""}}}var VE=Qu(Aw),zE=Qu(Iw);function Pw(e,n){n||(n=[]);var t=e?Math.min(n.length,e.length):0,o=n.slice(),r;return function(i){for(r=0;r<t;++r)o[r]=e[r]*(1-i)+n[r]*i;return o}}function Rw(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function $w(e,n){var t=n?n.length:0,o=e?Math.min(t,e.length):0,r=new Array(o),i=new Array(t),s;for(s=0;s<o;++s)r[s]=bo(e[s],n[s]);for(;s<t;++s)i[s]=n[s];return function(a){for(s=0;s<o;++s)i[s]=r[s](a);return i}}function Lw(e,n){var t=new Date;return e=+e,n=+n,function(o){return t.setTime(e*(1-o)+n*o),t}}function Dt(e,n){return e=+e,n=+n,function(t){return e*(1-t)+n*t}}function Hw(e,n){var t={},o={},r;(e===null||typeof e!="object")&&(e={}),(n===null||typeof n!="object")&&(n={});for(r in n)r in e?t[r]=bo(e[r],n[r]):o[r]=n[r];return function(i){for(r in t)o[r]=t[r](i);return o}}var ll=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,al=new RegExp(ll.source,"g");function Vw(e){return function(){return e}}function zw(e){return function(n){return e(n)+""}}function dl(e,n){var t=ll.lastIndex=al.lastIndex=0,o,r,i,s=-1,a=[],c=[];for(e=e+"",n=n+"";(o=ll.exec(e))&&(r=al.exec(n));)(i=r.index)>t&&(i=n.slice(t,i),a[s]?a[s]+=i:a[++s]=i),(o=o[0])===(r=r[0])?a[s]?a[s]+=r:a[++s]=r:(a[++s]=null,c.push({i:s,x:Dt(o,r)})),t=al.lastIndex;return t<n.length&&(i=n.slice(t),a[s]?a[s]+=i:a[++s]=i),a.length<2?c[0]?zw(c[0].x):Vw(n):(n=c.length,function(u){for(var p=0,m;p<n;++p)a[(m=c[p]).i]=m.x(u);return a.join("")})}function bo(e,n){var t=typeof n,o;return n==null||t==="boolean"?rs(n):(t==="number"?Dt:t==="string"?(o=tn(n))?(n=o,Sr):dl:n instanceof tn?Sr:n instanceof Date?Lw:Rw(n)?Pw:Array.isArray(n)?$w:typeof n.valueOf!="function"&&typeof n.toString!="function"||isNaN(n)?Hw:Dt)(e,n)}var Ju=180/Math.PI,cl={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function ed(e,n,t,o,r,i){var s,a,c;return(s=Math.sqrt(e*e+n*n))&&(e/=s,n/=s),(c=e*t+n*o)&&(t-=e*c,o-=n*c),(a=Math.sqrt(t*t+o*o))&&(t/=a,o/=a,c/=a),e*o<n*t&&(e=-e,n=-n,c=-c,s=-s),{translateX:r,translateY:i,rotate:Math.atan2(n,e)*Ju,skewX:Math.atan(c)*Ju,scaleX:s,scaleY:a}}var os;function Bw(e){let n=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return n.isIdentity?cl:ed(n.a,n.b,n.c,n.d,n.e,n.f)}function jw(e){return e==null||(os||(os=document.createElementNS("http://www.w3.org/2000/svg","g")),os.setAttribute("transform",e),!(e=os.transform.baseVal.consolidate()))?cl:(e=e.matrix,ed(e.a,e.b,e.c,e.d,e.e,e.f))}function td(e,n,t,o){function r(u){return u.length?u.pop()+" ":""}function i(u,p,m,f,g,y){if(u!==m||p!==f){var h=g.push("translate(",null,n,null,t);y.push({i:h-4,x:Dt(u,m)},{i:h-2,x:Dt(p,f)})}else(m||f)&&g.push("translate("+m+n+f+t)}function s(u,p,m,f){u!==p?(u-p>180?p+=360:p-u>180&&(u+=360),f.push({i:m.push(r(m)+"rotate(",null,o)-2,x:Dt(u,p)})):p&&m.push(r(m)+"rotate("+p+o)}function a(u,p,m,f){u!==p?f.push({i:m.push(r(m)+"skewX(",null,o)-2,x:Dt(u,p)}):p&&m.push(r(m)+"skewX("+p+o)}function c(u,p,m,f,g,y){if(u!==m||p!==f){var h=g.push(r(g)+"scale(",null,",",null,")");y.push({i:h-4,x:Dt(u,m)},{i:h-2,x:Dt(p,f)})}else(m!==1||f!==1)&&g.push(r(g)+"scale("+m+","+f+")")}return function(u,p){var m=[],f=[];return u=e(u),p=e(p),i(u.translateX,u.translateY,p.translateX,p.translateY,m,f),s(u.rotate,p.rotate,m,f),a(u.skewX,p.skewX,m,f),c(u.scaleX,u.scaleY,p.scaleX,p.scaleY,m,f),u=p=null,function(g){for(var y=-1,h=f.length,w;++y<h;)m[(w=f[y]).i]=w.x(g);return m.join("")}}}var nd=td(Bw,"px, ","px)","deg)"),od=td(jw,", ",")",")"),Fw=1e-12;function Xu(e){return((e=Math.exp(e))+1/e)/2}function Kw(e){return((e=Math.exp(e))-1/e)/2}function qw(e){return((e=Math.exp(2*e))-1)/(e+1)}var vo=(function e(n,t,o){function r(i,s){var a=i[0],c=i[1],u=i[2],p=s[0],m=s[1],f=s[2],g=p-a,y=m-c,h=g*g+y*y,w,b;if(h<Fw)b=Math.log(f/u)/n,w=function(T){return[a+T*g,c+T*y,u*Math.exp(n*T*b)]};else{var N=Math.sqrt(h),v=(f*f-u*u+o*h)/(2*u*t*N),k=(f*f-u*u-o*h)/(2*f*t*N),S=Math.log(Math.sqrt(v*v+1)-v),E=Math.log(Math.sqrt(k*k+1)-k);b=(E-S)/n,w=function(T){var M=T*b,O=Xu(S),U=u/(t*N)*(O*qw(n*M+S)-Kw(S));return[a+U*g,c+U*y,u*O/Xu(n*M+S)]}}return w.duration=Math.abs(b)*1e3*n/Math.SQRT2,w}return r.rho=function(i){var s=Math.max(.001,+i),a=s*s,c=a*a;return e(s,a,c)},r})(Math.SQRT2,2,4);function rd(e){return function(n,t){var o=e((n=Qi(n)).h,(t=Qi(t)).h),r=it(n.s,t.s),i=it(n.l,t.l),s=it(n.opacity,t.opacity);return function(a){return n.h=o(a),n.s=r(a),n.l=i(a),n.opacity=s(a),n+""}}}var BE=rd(ul),jE=rd(it);function id(e){return function(n,t){var o=e((n=es(n)).h,(t=es(t)).h),r=it(n.c,t.c),i=it(n.l,t.l),s=it(n.opacity,t.opacity);return function(a){return n.h=o(a),n.c=r(a),n.l=i(a),n.opacity=s(a),n+""}}}var FE=id(ul),KE=id(it);function sd(e){return(function n(t){t=+t;function o(r,i){var s=e((r=ns(r)).h,(i=ns(i)).h),a=it(r.s,i.s),c=it(r.l,i.l),u=it(r.opacity,i.opacity);return function(p){return r.h=s(p),r.s=a(p),r.l=c(Math.pow(p,t)),r.opacity=u(p),r+""}}return o.gamma=n,o})(1)}var qE=sd(ul),UE=sd(it);var xo=0,_r=0,Nr=0,ld=1e3,is,Er,ss=0,zn=0,ls=0,Cr=typeof performance=="object"&&performance.now?performance:Date,cd=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function cs(){return zn||(cd(Uw),zn=Cr.now()+ls)}function Uw(){zn=0}function as(){this._call=this._time=this._next=null}as.prototype=pl.prototype={constructor:as,restart:function(e,n,t){if(typeof e!="function")throw new TypeError("callback is not a function");t=(t==null?cs():+t)+(n==null?0:+n),!this._next&&Er!==this&&(Er?Er._next=this:is=this,Er=this),this._call=e,this._time=t,fl()},stop:function(){this._call&&(this._call=null,this._time=1/0,fl())}};function pl(e,n,t){var o=new as;return o.restart(e,n,t),o}function Ww(){cs(),++xo;for(var e=is,n;e;)(n=zn-e._time)>=0&&e._call.call(void 0,n),e=e._next;--xo}function ad(){zn=(ss=Cr.now())+ls,xo=_r=0;try{Ww()}finally{xo=0,Jw(),zn=0}}function Yw(){var e=Cr.now(),n=e-ss;n>ld&&(ls-=n,ss=e)}function Jw(){for(var e,n=is,t,o=1/0;n;)n._call?(o>n._time&&(o=n._time),e=n,n=n._next):(t=n._next,n._next=null,n=e?e._next=t:is=t);Er=e,fl(o)}function fl(e){if(!xo){_r&&(_r=clearTimeout(_r));var n=e-zn;n>24?(e<1/0&&(_r=setTimeout(ad,Math.ceil(e-Cr.now()-ls)+1)),Nr&&(Nr=clearInterval(Nr))):(Nr||(ss=Cr.now(),Nr=setInterval(Yw,ld)),xo=1,cd(ad))}}function ml(e,n,t){var o=new as;return n=n==null?0:+n,o.restart(r=>{o.stop(),e(r+n)},n,t),o}function dd(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var hl=3,JE=(function e(n){n=+n;function t(o){return Math.pow(o,n)}return t.exponent=e,t})(hl),XE=(function e(n){n=+n;function t(o){return 1-Math.pow(1-o,n)}return t.exponent=e,t})(hl),GE=(function e(n){n=+n;function t(o){return((o*=2)<=1?Math.pow(o,n):2-Math.pow(2-o,n))/2}return t.exponent=e,t})(hl),Xw=Math.PI,ZE=Xw/2;function us(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var ud=4/11,QE=6/11,eC=8/11,tC=3/4,nC=9/11,oC=10/11,rC=15/16,iC=21/22,sC=63/64,aC=1/ud/ud;var gl=1.70158,lC=(function e(n){n=+n;function t(o){return(o=+o)*o*(n*(o-1)+o)}return t.overshoot=e,t})(gl),cC=(function e(n){n=+n;function t(o){return--o*o*((o+1)*n+o)+1}return t.overshoot=e,t})(gl),uC=(function e(n){n=+n;function t(o){return((o*=2)<1?o*o*((n+1)*o-n):(o-=2)*o*((n+1)*o+n)+2)/2}return t.overshoot=e,t})(gl),ko=2*Math.PI,wl=1,yl=.3,dC=(function e(n,t){var o=Math.asin(1/(n=Math.max(1,n)))*(t/=ko);function r(i){return n*us(- --i)*Math.sin((o-i)/t)}return r.amplitude=function(i){return e(i,t*ko)},r.period=function(i){return e(n,i)},r})(wl,yl),fC=(function e(n,t){var o=Math.asin(1/(n=Math.max(1,n)))*(t/=ko);function r(i){return 1-n*us(i=+i)*Math.sin((i+o)/t)}return r.amplitude=function(i){return e(i,t*ko)},r.period=function(i){return e(n,i)},r})(wl,yl),pC=(function e(n,t){var o=Math.asin(1/(n=Math.max(1,n)))*(t/=ko);function r(i){return((i=i*2-1)<0?n*us(-i)*Math.sin((o-i)/t):2-n*us(i)*Math.sin((o+i)/t))/2}return r.amplitude=function(i){return e(i,t*ko)},r.period=function(i){return e(n,i)},r})(wl,yl);var Gw=On("start","end","cancel","interrupt"),Zw=[],md=0,fd=1,bl=2,ds=3,pd=4,vl=5,fs=6;function ps(e,n,t,o,r,i){var s=e.__transition;if(!s)e.__transition={};else if(t in s)return;Qw(e,t,{name:n,index:o,group:r,on:Gw,tween:Zw,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:md})}function xl(e,n){var t=Ot(e,n);if(t.state>md)throw new Error("too late; already scheduled");return t}function Ut(e,n){var t=Ot(e,n);if(t.state>ds)throw new Error("too late; already running");return t}function Ot(e,n){var t=e.__transition;if(!t||!(t=t[n]))throw new Error("transition not found");return t}function Qw(e,n,t){var o=e.__transition,r;o[n]=t,t.timer=pl(i,0,t.time);function i(u){t.state=fd,t.timer.restart(s,t.delay,t.time),t.delay<=u&&s(u-t.delay)}function s(u){var p,m,f,g;if(t.state!==fd)return c();for(p in o)if(g=o[p],g.name===t.name){if(g.state===ds)return ml(s);g.state===pd?(g.state=fs,g.timer.stop(),g.on.call("interrupt",e,e.__data__,g.index,g.group),delete o[p]):+p<n&&(g.state=fs,g.timer.stop(),g.on.call("cancel",e,e.__data__,g.index,g.group),delete o[p])}if(ml(function(){t.state===ds&&(t.state=pd,t.timer.restart(a,t.delay,t.time),a(u))}),t.state=bl,t.on.call("start",e,e.__data__,t.index,t.group),t.state===bl){for(t.state=ds,r=new Array(f=t.tween.length),p=0,m=-1;p<f;++p)(g=t.tween[p].value.call(e,e.__data__,t.index,t.group))&&(r[++m]=g);r.length=m+1}}function a(u){for(var p=u<t.duration?t.ease.call(null,u/t.duration):(t.timer.restart(c),t.state=vl,1),m=-1,f=r.length;++m<f;)r[m].call(e,p);t.state===vl&&(t.on.call("end",e,e.__data__,t.index,t.group),c())}function c(){t.state=fs,t.timer.stop(),delete o[n];for(var u in o)return;delete e.__transition}}function Mr(e,n){var t=e.__transition,o,r,i=!0,s;if(t){n=n==null?null:n+"";for(s in t){if((o=t[s]).name!==n){i=!1;continue}r=o.state>bl&&o.state<vl,o.state=fs,o.timer.stop(),o.on.call(r?"interrupt":"cancel",e,e.__data__,o.index,o.group),delete t[s]}i&&delete e.__transition}}function ey(e){return this.each(function(){Mr(this,e)})}function ty(e,n){var t,o;return function(){var r=Ut(this,e),i=r.tween;if(i!==t){o=t=i;for(var s=0,a=o.length;s<a;++s)if(o[s].name===n){o=o.slice(),o.splice(s,1);break}}r.tween=o}}function ny(e,n,t){var o,r;if(typeof t!="function")throw new Error;return function(){var i=Ut(this,e),s=i.tween;if(s!==o){r=(o=s).slice();for(var a={name:n,value:t},c=0,u=r.length;c<u;++c)if(r[c].name===n){r[c]=a;break}c===u&&r.push(a)}i.tween=r}}function oy(e,n){var t=this._id;if(e+="",arguments.length<2){for(var o=Ot(this.node(),t).tween,r=0,i=o.length,s;r<i;++r)if((s=o[r]).name===e)return s.value;return null}return this.each((n==null?ty:ny)(t,e,n))}function kl(e,n,t){var o=e._id;return e.each(function(){var r=Ut(this,o);(r.value||(r.value={}))[n]=t.apply(this,arguments)}),function(r){return Ot(r,o).value[n]}}function hd(e,n){var t;return(typeof n=="number"?Dt:n instanceof tn?Sr:(t=tn(n))?(n=t,Sr):dl)(e,n)}function ry(e){return function(){this.removeAttribute(e)}}function iy(e){return function(){this.removeAttributeNS(e.space,e.local)}}function sy(e,n,t){var o,r=t+"",i;return function(){var s=this.getAttribute(e);return s===r?null:s===o?i:i=n(o=s,t)}}function ay(e,n,t){var o,r=t+"",i;return function(){var s=this.getAttributeNS(e.space,e.local);return s===r?null:s===o?i:i=n(o=s,t)}}function ly(e,n,t){var o,r,i;return function(){var s,a=t(this),c;return a==null?void this.removeAttribute(e):(s=this.getAttribute(e),c=a+"",s===c?null:s===o&&c===r?i:(r=c,i=n(o=s,a)))}}function cy(e,n,t){var o,r,i;return function(){var s,a=t(this),c;return a==null?void this.removeAttributeNS(e.space,e.local):(s=this.getAttributeNS(e.space,e.local),c=a+"",s===c?null:s===o&&c===r?i:(r=c,i=n(o=s,a)))}}function uy(e,n){var t=wr(e),o=t==="transform"?od:hd;return this.attrTween(e,typeof n=="function"?(t.local?cy:ly)(t,o,kl(this,"attr."+e,n)):n==null?(t.local?iy:ry)(t):(t.local?ay:sy)(t,o,n))}function dy(e,n){return function(t){this.setAttribute(e,n.call(this,t))}}function fy(e,n){return function(t){this.setAttributeNS(e.space,e.local,n.call(this,t))}}function py(e,n){var t,o;function r(){var i=n.apply(this,arguments);return i!==o&&(t=(o=i)&&fy(e,i)),t}return r._value=n,r}function my(e,n){var t,o;function r(){var i=n.apply(this,arguments);return i!==o&&(t=(o=i)&&dy(e,i)),t}return r._value=n,r}function hy(e,n){var t="attr."+e;if(arguments.length<2)return(t=this.tween(t))&&t._value;if(n==null)return this.tween(t,null);if(typeof n!="function")throw new Error;var o=wr(e);return this.tween(t,(o.local?py:my)(o,n))}function gy(e,n){return function(){xl(this,e).delay=+n.apply(this,arguments)}}function wy(e,n){return n=+n,function(){xl(this,e).delay=n}}function yy(e){var n=this._id;return arguments.length?this.each((typeof e=="function"?gy:wy)(n,e)):Ot(this.node(),n).delay}function by(e,n){return function(){Ut(this,e).duration=+n.apply(this,arguments)}}function vy(e,n){return n=+n,function(){Ut(this,e).duration=n}}function xy(e){var n=this._id;return arguments.length?this.each((typeof e=="function"?by:vy)(n,e)):Ot(this.node(),n).duration}function ky(e,n){if(typeof n!="function")throw new Error;return function(){Ut(this,e).ease=n}}function Sy(e){var n=this._id;return arguments.length?this.each(ky(n,e)):Ot(this.node(),n).ease}function Ny(e,n){return function(){var t=n.apply(this,arguments);if(typeof t!="function")throw new Error;Ut(this,e).ease=t}}function _y(e){if(typeof e!="function")throw new Error;return this.each(Ny(this._id,e))}function Ey(e){typeof e!="function"&&(e=Ua(e));for(var n=this._groups,t=n.length,o=new Array(t),r=0;r<t;++r)for(var i=n[r],s=i.length,a=o[r]=[],c,u=0;u<s;++u)(c=i[u])&&e.call(c,c.__data__,u,i)&&a.push(c);return new on(o,this._parents,this._name,this._id)}function Cy(e){if(e._id!==this._id)throw new Error;for(var n=this._groups,t=e._groups,o=n.length,r=t.length,i=Math.min(o,r),s=new Array(o),a=0;a<i;++a)for(var c=n[a],u=t[a],p=c.length,m=s[a]=new Array(p),f,g=0;g<p;++g)(f=c[g]||u[g])&&(m[g]=f);for(;a<o;++a)s[a]=n[a];return new on(s,this._parents,this._name,this._id)}function My(e){return(e+"").trim().split(/^|\s+/).every(function(n){var t=n.indexOf(".");return t>=0&&(n=n.slice(0,t)),!n||n==="start"})}function Ty(e,n,t){var o,r,i=My(n)?xl:Ut;return function(){var s=i(this,e),a=s.on;a!==o&&(r=(o=a).copy()).on(n,t),s.on=r}}function Ay(e,n){var t=this._id;return arguments.length<2?Ot(this.node(),t).on.on(e):this.each(Ty(t,e,n))}function Iy(e){return function(){var n=this.parentNode;for(var t in this.__transition)if(+t!==e)return;n&&n.removeChild(this)}}function Dy(){return this.on("end.remove",Iy(this._id))}function Oy(e){var n=this._name,t=this._id;typeof e!="function"&&(e=Wi(e));for(var o=this._groups,r=o.length,i=new Array(r),s=0;s<r;++s)for(var a=o[s],c=a.length,u=i[s]=new Array(c),p,m,f=0;f<c;++f)(p=a[f])&&(m=e.call(p,p.__data__,f,a))&&("__data__"in p&&(m.__data__=p.__data__),u[f]=m,ps(u[f],n,t,f,u,Ot(p,t)));return new on(i,this._parents,n,t)}function Py(e){var n=this._name,t=this._id;typeof e!="function"&&(e=qa(e));for(var o=this._groups,r=o.length,i=[],s=[],a=0;a<r;++a)for(var c=o[a],u=c.length,p,m=0;m<u;++m)if(p=c[m]){for(var f=e.call(p,p.__data__,m,c),g,y=Ot(p,t),h=0,w=f.length;h<w;++h)(g=f[h])&&ps(g,n,t,h,f,y);i.push(f),s.push(p)}return new on(i,s,n,t)}var Ry=Rn.prototype.constructor;function $y(){return new Ry(this._groups,this._parents)}function Ly(e,n){var t,o,r;return function(){var i=Pn(this,e),s=(this.style.removeProperty(e),Pn(this,e));return i===s?null:i===t&&s===o?r:r=n(t=i,o=s)}}function gd(e){return function(){this.style.removeProperty(e)}}function Hy(e,n,t){var o,r=t+"",i;return function(){var s=Pn(this,e);return s===r?null:s===o?i:i=n(o=s,t)}}function Vy(e,n,t){var o,r,i;return function(){var s=Pn(this,e),a=t(this),c=a+"";return a==null&&(c=a=(this.style.removeProperty(e),Pn(this,e))),s===c?null:s===o&&c===r?i:(r=c,i=n(o=s,a))}}function zy(e,n){var t,o,r,i="style."+n,s="end."+i,a;return function(){var c=Ut(this,e),u=c.on,p=c.value[i]==null?a||(a=gd(n)):void 0;(u!==t||r!==p)&&(o=(t=u).copy()).on(s,r=p),c.on=o}}function By(e,n,t){var o=(e+="")=="transform"?nd:hd;return n==null?this.styleTween(e,Ly(e,o)).on("end.style."+e,gd(e)):typeof n=="function"?this.styleTween(e,Vy(e,o,kl(this,"style."+e,n))).each(zy(this._id,e)):this.styleTween(e,Hy(e,o,n),t).on("end.style."+e,null)}function jy(e,n,t){return function(o){this.style.setProperty(e,n.call(this,o),t)}}function Fy(e,n,t){var o,r;function i(){var s=n.apply(this,arguments);return s!==r&&(o=(r=s)&&jy(e,s,t)),o}return i._value=n,i}function Ky(e,n,t){var o="style."+(e+="");if(arguments.length<2)return(o=this.tween(o))&&o._value;if(n==null)return this.tween(o,null);if(typeof n!="function")throw new Error;return this.tween(o,Fy(e,n,t??""))}function qy(e){return function(){this.textContent=e}}function Uy(e){return function(){var n=e(this);this.textContent=n??""}}function Wy(e){return this.tween("text",typeof e=="function"?Uy(kl(this,"text",e)):qy(e==null?"":e+""))}function Yy(e){return function(n){this.textContent=e.call(this,n)}}function Jy(e){var n,t;function o(){var r=e.apply(this,arguments);return r!==t&&(n=(t=r)&&Yy(r)),n}return o._value=e,o}function Xy(e){var n="text";if(arguments.length<1)return(n=this.tween(n))&&n._value;if(e==null)return this.tween(n,null);if(typeof e!="function")throw new Error;return this.tween(n,Jy(e))}function Gy(){for(var e=this._name,n=this._id,t=wd(),o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,c,u=0;u<a;++u)if(c=s[u]){var p=Ot(c,n);ps(c,e,t,u,s,{time:p.time+p.delay+p.duration,delay:0,duration:p.duration,ease:p.ease})}return new on(o,this._parents,e,t)}function Zy(){var e,n,t=this,o=t._id,r=t.size();return new Promise(function(i,s){var a={value:s},c={value:function(){--r===0&&i()}};t.each(function(){var u=Ut(this,o),p=u.on;p!==e&&(n=(e=p).copy(),n._.cancel.push(a),n._.interrupt.push(a),n._.end.push(c)),u.on=n}),r===0&&i()})}var Qy=0;function on(e,n,t,o){this._groups=e,this._parents=n,this._name=t,this._id=o}function eb(e){return Rn().transition(e)}function wd(){return++Qy}var nn=Rn.prototype;on.prototype=eb.prototype={constructor:on,select:Oy,selectAll:Py,selectChild:nn.selectChild,selectChildren:nn.selectChildren,filter:Ey,merge:Cy,selection:$y,transition:Gy,call:nn.call,nodes:nn.nodes,node:nn.node,size:nn.size,empty:nn.empty,each:nn.each,on:Ay,attr:uy,attrTween:hy,style:By,styleTween:Ky,text:Wy,textTween:Xy,remove:Dy,tween:oy,delay:yy,duration:xy,ease:Sy,easeVarying:_y,end:Zy,[Symbol.iterator]:nn[Symbol.iterator]};var tb={time:null,delay:0,duration:250,ease:dd};function nb(e,n){for(var t;!(t=e.__transition)||!(t=t[n]);)if(!(e=e.parentNode))throw new Error(`transition ${n} not found`);return t}function ob(e){var n,t;e instanceof on?(n=e._id,e=e._name):(n=wd(),(t=tb).time=cs(),e=e==null?null:e+"");for(var o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,c,u=0;u<a;++u)(c=s[u])&&ps(c,e,n,u,s,t||nb(c,n));return new on(o,this._parents,e,n)}Rn.prototype.interrupt=ey;Rn.prototype.transition=ob;var ms=e=>()=>e;function rb(e,{sourceEvent:n,target:t,transform:o,dispatch:r}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:n,enumerable:!0,configurable:!0},target:{value:t,enumerable:!0,configurable:!0},transform:{value:o,enumerable:!0,configurable:!0},_:{value:r}})}function rn(e,n,t){this.k=e,this.x=n,this.y=t}rn.prototype={constructor:rn,scale:function(e){return e===1?this:new rn(this.k*e,this.x,this.y)},translate:function(e,n){return e===0&n===0?this:new rn(this.k,this.x+this.k*e,this.y+this.k*n)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var Ar=new rn(1,0,0);Nl.prototype=rn.prototype;function Nl(e){for(;!e.__zoom;)if(!(e=e.parentNode))return Ar;return e.__zoom}function Sl(e){e.stopImmediatePropagation()}function Tr(e){e.preventDefault(),e.stopImmediatePropagation()}function ib(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function sb(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function yd(){return this.__zoom||Ar}function ab(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function lb(){return navigator.maxTouchPoints||"ontouchstart"in this}function cb(e,n,t){var o=e.invertX(n[0][0])-t[0][0],r=e.invertX(n[1][0])-t[1][0],i=e.invertY(n[0][1])-t[0][1],s=e.invertY(n[1][1])-t[1][1];return e.translate(r>o?(o+r)/2:Math.min(0,o)||Math.max(0,r),s>i?(i+s)/2:Math.min(0,i)||Math.max(0,s))}function _l(){var e=ib,n=sb,t=cb,o=ab,r=lb,i=[0,1/0],s=[[-1/0,-1/0],[1/0,1/0]],a=250,c=vo,u=On("start","zoom","end"),p,m,f,g=500,y=150,h=0,w=10;function b(_){_.property("__zoom",yd).on("wheel.zoom",M,{passive:!1}).on("mousedown.zoom",O).on("dblclick.zoom",U).filter(r).on("touchstart.zoom",V).on("touchmove.zoom",q).on("touchend.zoom touchcancel.zoom",K).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}b.transform=function(_,I,D,R){var z=_.selection?_.selection():_;z.property("__zoom",yd),_!==z?S(_,I,D,R):z.interrupt().each(function(){E(this,arguments).event(R).start().zoom(null,typeof I=="function"?I.apply(this,arguments):I).end()})},b.scaleBy=function(_,I,D,R){b.scaleTo(_,function(){var z=this.__zoom.k,B=typeof I=="function"?I.apply(this,arguments):I;return z*B},D,R)},b.scaleTo=function(_,I,D,R){b.transform(_,function(){var z=n.apply(this,arguments),B=this.__zoom,Y=D==null?k(z):typeof D=="function"?D.apply(this,arguments):D,J=B.invert(Y),G=typeof I=="function"?I.apply(this,arguments):I;return t(v(N(B,G),Y,J),z,s)},D,R)},b.translateBy=function(_,I,D,R){b.transform(_,function(){return t(this.__zoom.translate(typeof I=="function"?I.apply(this,arguments):I,typeof D=="function"?D.apply(this,arguments):D),n.apply(this,arguments),s)},null,R)},b.translateTo=function(_,I,D,R,z){b.transform(_,function(){var B=n.apply(this,arguments),Y=this.__zoom,J=R==null?k(B):typeof R=="function"?R.apply(this,arguments):R;return t(Ar.translate(J[0],J[1]).scale(Y.k).translate(typeof I=="function"?-I.apply(this,arguments):-I,typeof D=="function"?-D.apply(this,arguments):-D),B,s)},R,z)};function N(_,I){return I=Math.max(i[0],Math.min(i[1],I)),I===_.k?_:new rn(I,_.x,_.y)}function v(_,I,D){var R=I[0]-D[0]*_.k,z=I[1]-D[1]*_.k;return R===_.x&&z===_.y?_:new rn(_.k,R,z)}function k(_){return[(+_[0][0]+ +_[1][0])/2,(+_[0][1]+ +_[1][1])/2]}function S(_,I,D,R){_.on("start.zoom",function(){E(this,arguments).event(R).start()}).on("interrupt.zoom end.zoom",function(){E(this,arguments).event(R).end()}).tween("zoom",function(){var z=this,B=arguments,Y=E(z,B).event(R),J=n.apply(z,B),G=D==null?k(J):typeof D=="function"?D.apply(z,B):D,ce=Math.max(J[1][0]-J[0][0],J[1][1]-J[0][1]),ee=z.__zoom,ie=typeof I=="function"?I.apply(z,B):I,pe=c(ee.invert(G).concat(ce/ee.k),ie.invert(G).concat(ce/ie.k));return function(Z){if(Z===1)Z=ie;else{var F=pe(Z),Q=ce/F[2];Z=new rn(Q,G[0]-F[0]*Q,G[1]-F[1]*Q)}Y.zoom(null,Z)}})}function E(_,I,D){return!D&&_.__zooming||new T(_,I)}function T(_,I){this.that=_,this.args=I,this.active=0,this.sourceEvent=null,this.extent=n.apply(_,I),this.taps=0}T.prototype={event:function(_){return _&&(this.sourceEvent=_),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(_,I){return this.mouse&&_!=="mouse"&&(this.mouse[1]=I.invert(this.mouse[0])),this.touch0&&_!=="touch"&&(this.touch0[1]=I.invert(this.touch0[0])),this.touch1&&_!=="touch"&&(this.touch1[1]=I.invert(this.touch1[0])),this.that.__zoom=I,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(_){var I=Qe(this.that).datum();u.call(_,this.that,new rb(_,{sourceEvent:this.sourceEvent,target:b,transform:this.that.__zoom,dispatch:u}),I)}};function M(_,...I){if(!e.apply(this,arguments))return;var D=E(this,I).event(_),R=this.__zoom,z=Math.max(i[0],Math.min(i[1],R.k*Math.pow(2,o.apply(this,arguments)))),B=rt(_);if(D.wheel)(D.mouse[0][0]!==B[0]||D.mouse[0][1]!==B[1])&&(D.mouse[1]=R.invert(D.mouse[0]=B)),clearTimeout(D.wheel);else{if(R.k===z)return;D.mouse=[B,R.invert(B)],Mr(this),D.start()}Tr(_),D.wheel=setTimeout(Y,y),D.zoom("mouse",t(v(N(R,z),D.mouse[0],D.mouse[1]),D.extent,s));function Y(){D.wheel=null,D.end()}}function O(_,...I){if(f||!e.apply(this,arguments))return;var D=_.currentTarget,R=E(this,I,!0).event(_),z=Qe(_.view).on("mousemove.zoom",G,!0).on("mouseup.zoom",ce,!0),B=rt(_,D),Y=_.clientX,J=_.clientY;Xa(_.view),Sl(_),R.mouse=[B,this.__zoom.invert(B)],Mr(this),R.start();function G(ee){if(Tr(ee),!R.moved){var ie=ee.clientX-Y,pe=ee.clientY-J;R.moved=ie*ie+pe*pe>h}R.event(ee).zoom("mouse",t(v(R.that.__zoom,R.mouse[0]=rt(ee,D),R.mouse[1]),R.extent,s))}function ce(ee){z.on("mousemove.zoom mouseup.zoom",null),Ga(ee.view,R.moved),Tr(ee),R.event(ee).end()}}function U(_,...I){if(e.apply(this,arguments)){var D=this.__zoom,R=rt(_.changedTouches?_.changedTouches[0]:_,this),z=D.invert(R),B=D.k*(_.shiftKey?.5:2),Y=t(v(N(D,B),R,z),n.apply(this,I),s);Tr(_),a>0?Qe(this).transition().duration(a).call(S,Y,R,_):Qe(this).call(b.transform,Y,R,_)}}function V(_,...I){if(e.apply(this,arguments)){var D=_.touches,R=D.length,z=E(this,I,_.changedTouches.length===R).event(_),B,Y,J,G;for(Sl(_),Y=0;Y<R;++Y)J=D[Y],G=rt(J,this),G=[G,this.__zoom.invert(G),J.identifier],z.touch0?!z.touch1&&z.touch0[2]!==G[2]&&(z.touch1=G,z.taps=0):(z.touch0=G,B=!0,z.taps=1+!!p);p&&(p=clearTimeout(p)),B&&(z.taps<2&&(m=G[0],p=setTimeout(function(){p=null},g)),Mr(this),z.start())}}function q(_,...I){if(this.__zooming){var D=E(this,I).event(_),R=_.changedTouches,z=R.length,B,Y,J,G;for(Tr(_),B=0;B<z;++B)Y=R[B],J=rt(Y,this),D.touch0&&D.touch0[2]===Y.identifier?D.touch0[0]=J:D.touch1&&D.touch1[2]===Y.identifier&&(D.touch1[0]=J);if(Y=D.that.__zoom,D.touch1){var ce=D.touch0[0],ee=D.touch0[1],ie=D.touch1[0],pe=D.touch1[1],Z=(Z=ie[0]-ce[0])*Z+(Z=ie[1]-ce[1])*Z,F=(F=pe[0]-ee[0])*F+(F=pe[1]-ee[1])*F;Y=N(Y,Math.sqrt(Z/F)),J=[(ce[0]+ie[0])/2,(ce[1]+ie[1])/2],G=[(ee[0]+pe[0])/2,(ee[1]+pe[1])/2]}else if(D.touch0)J=D.touch0[0],G=D.touch0[1];else return;D.zoom("touch",t(v(Y,J,G),D.extent,s))}}function K(_,...I){if(this.__zooming){var D=E(this,I).event(_),R=_.changedTouches,z=R.length,B,Y;for(Sl(_),f&&clearTimeout(f),f=setTimeout(function(){f=null},g),B=0;B<z;++B)Y=R[B],D.touch0&&D.touch0[2]===Y.identifier?delete D.touch0:D.touch1&&D.touch1[2]===Y.identifier&&delete D.touch1;if(D.touch1&&!D.touch0&&(D.touch0=D.touch1,delete D.touch1),D.touch0)D.touch0[1]=this.__zoom.invert(D.touch0[0]);else if(D.end(),D.taps===2&&(Y=rt(Y,this),Math.hypot(m[0]-Y[0],m[1]-Y[1])<w)){var J=Qe(this).on("dblclick.zoom");J&&J.apply(this,arguments)}}}return b.wheelDelta=function(_){return arguments.length?(o=typeof _=="function"?_:ms(+_),b):o},b.filter=function(_){return arguments.length?(e=typeof _=="function"?_:ms(!!_),b):e},b.touchable=function(_){return arguments.length?(r=typeof _=="function"?_:ms(!!_),b):r},b.extent=function(_){return arguments.length?(n=typeof _=="function"?_:ms([[+_[0][0],+_[0][1]],[+_[1][0],+_[1][1]]]),b):n},b.scaleExtent=function(_){return arguments.length?(i[0]=+_[0],i[1]=+_[1],b):[i[0],i[1]]},b.translateExtent=function(_){return arguments.length?(s[0][0]=+_[0][0],s[1][0]=+_[1][0],s[0][1]=+_[0][1],s[1][1]=+_[1][1],b):[[s[0][0],s[0][1]],[s[1][0],s[1][1]]]},b.constrain=function(_){return arguments.length?(t=_,b):t},b.duration=function(_){return arguments.length?(a=+_,b):a},b.interpolate=function(_){return arguments.length?(c=_,b):c},b.on=function(){var _=u.on.apply(u,arguments);return _===u?b:_},b.clickDistance=function(_){return arguments.length?(h=(_=+_)*_,b):Math.sqrt(h)},b.tapDistance=function(_){return arguments.length?(w=+_,b):w},b}var ct={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:n,sourceHandle:t,targetHandle:o})=>`Couldn't create edge for ${e} handle id: "${e==="source"?t:o}", edge id: ${n}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},Eo=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],Al=["Enter"," ","Escape"],Il={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:n,y:t})=>`Moved selected node ${e}. New position, x: ${n}, y: ${t}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},bn;(function(e){e.Strict="strict",e.Loose="loose"})(bn||(bn={}));var sn;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(sn||(sn={}));var Bn;(function(e){e.Partial="partial",e.Full="full"})(Bn||(Bn={}));var Dl={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},Wt;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(Wt||(Wt={}));var No;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(No||(No={}));var oe;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(oe||(oe={}));var bd={[oe.Left]:oe.Right,[oe.Right]:oe.Left,[oe.Top]:oe.Bottom,[oe.Bottom]:oe.Top},Ol=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,Dd=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),Pl=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var Dr=(e,n=[0,0])=>{let{width:t,height:o}=ht(e),r=e.origin??n,i=t*r[0],s=o*r[1];return{x:e.position.x-i,y:e.position.y-s}},Rl=(e,n={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let t=!1,o=e.reduce((r,i)=>{let s=typeof i=="string",a=!n.nodeLookup&&!s?i:void 0;return n.nodeLookup&&(a=s?n.nodeLookup.get(i):Pl(i)?i:n.nodeLookup.get(i.id)),a?(t=!0,vs(r,ws(a,n.nodeOrigin))):r},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return t?xs(o):{x:0,y:0,width:0,height:0}},Co=(e,n={})=>{let t={x:1/0,y:1/0,x2:-1/0,y2:-1/0},o=!1;return e.forEach(r=>{(n.filter===void 0||n.filter(r))&&(t=vs(t,ws(r)),o=!0)}),o?xs(t):{x:0,y:0,width:0,height:0}},ys=(e,n,[t,o,r]=[0,0,1],i=!1,s=!1)=>{let a=(n.x-t)/r,c=(n.y-o)/r,u=n.width/r,p=n.height/r,m=[];for(let f of e.values()){let{measured:g,selectable:y=!0,hidden:h=!1}=f;if(s&&!y||h)continue;let w=g.width??f.width??f.initialWidth??0,b=g.height??f.height??f.initialHeight??0,{x:N,y:v}=f.internals.positionAbsolute,k=Ld(a,c,u,p,N,v,w,b),S=w*b,E=i&&k>0;(!f.internals.handleBounds||E||k>=S||f.dragging)&&m.push(f)}return m},Od=(e,n)=>{let t=new Set;return e.forEach(o=>{t.add(o.id)}),n.filter(o=>t.has(o.source)||t.has(o.target))};function ub(e,n){let t=new Map,o=n?.nodes?new Set(n.nodes.map(r=>r.id)):null;return e.forEach(r=>{let i;if(n?.includeHiddenNodes){let{width:s,height:a}=ht(r);i=s>0&&a>0}else i=!!(r.measured.width&&r.measured.height&&!r.hidden);i&&(!o||o.has(r.id))&&t.set(r.id,r)}),t}async function Pd({nodes:e,width:n,height:t,panZoom:o,minZoom:r,maxZoom:i},s){if(e.size===0)return!0;let a=ub(e,s),c=Co(a),u=Pr(c,n,t,s?.minZoom??r,s?.maxZoom??i,s?.padding??.1);return await o.setViewport(u,{duration:s?.duration,ease:s?.ease,interpolate:s?.interpolate}),!0}function $l({nodeId:e,nextPosition:n,nodeLookup:t,nodeOrigin:o=[0,0],nodeExtent:r,onError:i}){let s=t.get(e),a=s.parentId?t.get(s.parentId):void 0,{x:c,y:u}=a?a.internals.positionAbsolute:{x:0,y:0},p=s.origin??o,m=s.extent||r;if(s.extent==="parent"&&!s.expandParent)if(!a)i?.("005",ct.error005());else{let{width:g,height:y}=ht(a);g&&y&&(m=[[c,u],[c+g,u+y]])}else a&&Kn(s.extent)&&(m=[[s.extent[0][0]+c,s.extent[0][1]+u],[s.extent[1][0]+c,s.extent[1][1]+u]]);let f=Kn(m)?jn(n,m,s.measured):n;return(s.measured.width===void 0||s.measured.height===void 0)&&i?.("015",ct.error015()),{position:{x:f.x-c+(s.measured.width??0)*p[0],y:f.y-u+(s.measured.height??0)*p[1]},positionAbsolute:f}}async function Rd({nodesToRemove:e=[],edgesToRemove:n=[],nodes:t,edges:o,onBeforeDelete:r}){let i=new Set(e.map(f=>f.id)),s=[];for(let f of t){if(f.deletable===!1)continue;let g=i.has(f.id),y=!g&&f.parentId&&s.find(h=>h.id===f.parentId);(g||y)&&s.push(f)}let a=new Set(n.map(f=>f.id)),c=o.filter(f=>f.deletable!==!1),p=Od(s,c);for(let f of c)a.has(f.id)&&!p.find(y=>y.id===f.id)&&p.push(f);if(!r)return{edges:p,nodes:s};let m=await r({nodes:s,edges:p});return typeof m=="boolean"?m?{edges:p,nodes:s}:{edges:[],nodes:[]}:m}var _o=(e,n=0,t=1)=>Math.min(Math.max(e,n),t),jn=(e={x:0,y:0},n,t)=>({x:_o(e.x,n[0][0],n[1][0]-(t?.width??0)),y:_o(e.y,n[0][1],n[1][1]-(t?.height??0))});function $d(e,n,t){let{width:o,height:r}=ht(t),{x:i,y:s}=t.internals.positionAbsolute;return jn(e,[[i,s],[i+o,s+r]],n)}var vd=(e,n,t)=>e<n?_o(Math.abs(e-n),1,n)/n:e>t?-_o(Math.abs(e-t),1,n)/n:0,bs=(e,n,t=15,o=40)=>{let r=vd(e.x,o,n.width-o)*t,i=vd(e.y,o,n.height-o)*t;return[r,i]},vs=(e,n)=>({x:Math.min(e.x,n.x),y:Math.min(e.y,n.y),x2:Math.max(e.x2,n.x2),y2:Math.max(e.y2,n.y2)}),Tl=({x:e,y:n,width:t,height:o})=>({x:e,y:n,x2:e+t,y2:n+o}),xs=({x:e,y:n,x2:t,y2:o})=>({x:e,y:n,width:t-e,height:o-n}),Mo=(e,n=[0,0])=>{let{x:t,y:o}=Pl(e)?e.internals.positionAbsolute:Dr(e,n);return{x:t,y:o,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},ws=(e,n=[0,0])=>{let{x:t,y:o}=Pl(e)?e.internals.positionAbsolute:Dr(e,n);return{x:t,y:o,x2:t+(e.measured?.width??e.width??e.initialWidth??0),y2:o+(e.measured?.height??e.height??e.initialHeight??0)}},Ll=(e,n)=>xs(vs(Tl(e),Tl(n))),Ld=(e,n,t,o,r,i,s,a)=>{let c=Math.max(0,Math.min(e+t,r+s)-Math.max(e,r)),u=Math.max(0,Math.min(n+o,i+a)-Math.max(n,i));return Math.ceil(c*u)},Or=(e,n)=>Ld(e.x,e.y,e.width,e.height,n.x,n.y,n.width,n.height),Hl=e=>pt(e.width)&&pt(e.height)&&pt(e.x)&&pt(e.y),pt=e=>!isNaN(e)&&isFinite(e),Vl=(e,n)=>(t,o)=>{},To=(e,n=[1,1])=>({x:n[0]*Math.round(e.x/n[0]),y:n[1]*Math.round(e.y/n[1])}),Ao=({x:e,y:n},[t,o,r],i=!1,s=[1,1])=>{let a={x:(e-t)/r,y:(n-o)/r};return i?To(a,s):a},Fn=({x:e,y:n},[t,o,r])=>({x:e*r+t,y:n*r+o});function So(e,n){if(typeof e=="number")return Math.floor((n-n/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let t=parseFloat(e);if(!Number.isNaN(t))return Math.floor(t)}if(typeof e=="string"&&e.endsWith("%")){let t=parseFloat(e);if(!Number.isNaN(t))return Math.floor(n*t*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function db(e,n,t){if(typeof e=="string"||typeof e=="number"){let o=So(e,t),r=So(e,n);return{top:o,right:r,bottom:o,left:r,x:r*2,y:o*2}}if(typeof e=="object"){let o=So(e.top??e.y??0,t),r=So(e.bottom??e.y??0,t),i=So(e.left??e.x??0,n),s=So(e.right??e.x??0,n);return{top:o,right:s,bottom:r,left:i,x:i+s,y:o+r}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function fb(e,n,t,o,r,i){let{x:s,y:a}=Fn(e,[n,t,o]),{x:c,y:u}=Fn({x:e.x+e.width,y:e.y+e.height},[n,t,o]),p=r-c,m=i-u;return{left:Math.floor(s),top:Math.floor(a),right:Math.floor(p),bottom:Math.floor(m)}}var Pr=(e,n,t,o,r,i)=>{let s=db(i,n,t),a=(n-s.x)/e.width,c=(t-s.y)/e.height,u=Math.min(a,c),p=_o(u,o,r),m=e.x+e.width/2,f=e.y+e.height/2,g=n/2-m*p,y=t/2-f*p,h=fb(e,g,y,p,n,t),w={left:Math.min(h.left-s.left,0),top:Math.min(h.top-s.top,0),right:Math.min(h.right-s.right,0),bottom:Math.min(h.bottom-s.bottom,0)};return{x:g-w.left+w.right,y:y-w.top+w.bottom,zoom:p}},Io=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function Kn(e){return e!=null&&e!=="parent"}function ht(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function zl(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function Bl(e,n={width:0,height:0},t,o,r){let i={...e},s=o.get(t);if(s){let a=s.origin||r;i.x+=s.internals.positionAbsolute.x-(n.width??0)*a[0],i.y+=s.internals.positionAbsolute.y-(n.height??0)*a[1]}return i}function jl(e,n){if(e.size!==n.size)return!1;for(let t of e)if(!n.has(t))return!1;return!0}function Hd(){let e,n;return{promise:new Promise((o,r)=>{e=o,n=r}),resolve:e,reject:n}}function Vd(e){return{...Il,...e||{}}}function Fl(e){return e===null?null:e?"valid":"invalid"}function Ir(e,{snapGrid:n=[0,0],snapToGrid:t=!1,transform:o,containerBounds:r}){let{x:i,y:s}=mt(e),a=Ao({x:i-(r?.left??0),y:s-(r?.top??0)},o),{x:c,y:u}=t?To(a,n):a;return{xSnapped:c,ySnapped:u,...a}}var ks=e=>({width:e.offsetWidth,height:e.offsetHeight}),Kl=e=>e?.getRootNode?.()||window?.document,pb=["INPUT","SELECT","TEXTAREA"];function ql(e){let n=e.composedPath?.()?.[0]||e.target;return n?.nodeType!==1?!1:pb.includes(n.nodeName)||n.hasAttribute("contenteditable")||!!n.closest(".nokey")}var Ul=e=>"clientX"in e,mt=(e,n)=>{let t=Ul(e),o=t?e.clientX:e.touches?.[0].clientX,r=t?e.clientY:e.touches?.[0].clientY;return{x:o-(n?.left??0),y:r-(n?.top??0)}},xd=(e,n,t,o,r)=>{let i=n.querySelectorAll(`.${e}`);return!i||!i.length?null:Array.from(i).map(s=>{let a=s.getBoundingClientRect();return{id:s.getAttribute("data-handleid"),type:e,nodeId:r,position:s.getAttribute("data-handlepos"),x:(a.left-t.left)/o,y:(a.top-t.top)/o,...ks(s)}})};function Ss({sourceX:e,sourceY:n,targetX:t,targetY:o,sourceControlX:r,sourceControlY:i,targetControlX:s,targetControlY:a}){let c=e*.125+r*.375+s*.375+t*.125,u=n*.125+i*.375+a*.375+o*.125,p=Math.abs(c-e),m=Math.abs(u-n);return[c,u,p,m]}function hs(e,n){return e>=0?.5*e:n*25*Math.sqrt(-e)}function kd({pos:e,x1:n,y1:t,x2:o,y2:r,c:i}){switch(e){case oe.Left:return[n-hs(n-o,i),t];case oe.Right:return[n+hs(o-n,i),t];case oe.Top:return[n,t-hs(t-r,i)];case oe.Bottom:return[n,t+hs(r-t,i)]}}function Ns({sourceX:e,sourceY:n,sourcePosition:t=oe.Bottom,targetX:o,targetY:r,targetPosition:i=oe.Top,curvature:s=.25}){let[a,c]=kd({pos:t,x1:e,y1:n,x2:o,y2:r,c:s}),[u,p]=kd({pos:i,x1:o,y1:r,x2:e,y2:n,c:s}),[m,f,g,y]=Ss({sourceX:e,sourceY:n,targetX:o,targetY:r,sourceControlX:a,sourceControlY:c,targetControlX:u,targetControlY:p});return[`M${e},${n} C${a},${c} ${u},${p} ${o},${r}`,m,f,g,y]}function Wl({sourceX:e,sourceY:n,targetX:t,targetY:o}){let r=Math.abs(t-e)/2,i=t<e?t+r:t-r,s=Math.abs(o-n)/2,a=o<n?o+s:o-s;return[i,a,r,s]}function zd({sourceNode:e,targetNode:n,selected:t=!1,zIndex:o=0,elevateOnSelect:r=!1,zIndexMode:i="basic"}){if(i==="manual")return o;let s=r&&t?o+1e3:o,a=Math.max(e.parentId||r&&e.selected?e.internals.z:0,n.parentId||r&&n.selected?n.internals.z:0);return s+a}function Bd({sourceNode:e,targetNode:n,width:t,height:o,transform:r}){let i=vs(ws(e),ws(n));i.x===i.x2&&(i.x2+=1),i.y===i.y2&&(i.y2+=1);let s={x:-r[0]/r[2],y:-r[1]/r[2],width:t/r[2],height:o/r[2]};return Or(s,xs(i))>0}var mb=({source:e,sourceHandle:n,target:t,targetHandle:o})=>`xy-edge__${e}${n||""}-${t}${o||""}`,hb=(e,n)=>n.some(t=>t.source===e.source&&t.target===e.target&&(t.sourceHandle===e.sourceHandle||!t.sourceHandle&&!e.sourceHandle)&&(t.targetHandle===e.targetHandle||!t.targetHandle&&!e.targetHandle)),jd=(e,n,t={})=>{if(!e.source||!e.target)return t.onError?.("006",ct.error006()),n;let o=t.getEdgeId||mb,r;return Ol(e)?r={...e}:r={...e,id:o(e)},hb(r,n)?n:(r.sourceHandle===null&&delete r.sourceHandle,r.targetHandle===null&&delete r.targetHandle,n.concat(r))};function _s({sourceX:e,sourceY:n,targetX:t,targetY:o}){let[r,i,s,a]=Wl({sourceX:e,sourceY:n,targetX:t,targetY:o});return[`M ${e},${n}L ${t},${o}`,r,i,s,a]}var Sd={[oe.Left]:{x:-1,y:0},[oe.Right]:{x:1,y:0},[oe.Top]:{x:0,y:-1},[oe.Bottom]:{x:0,y:1}},gb=({source:e,sourcePosition:n=oe.Bottom,target:t})=>n===oe.Left||n===oe.Right?e.x<t.x?{x:1,y:0}:{x:-1,y:0}:e.y<t.y?{x:0,y:1}:{x:0,y:-1},Nd=(e,n)=>Math.sqrt(Math.pow(n.x-e.x,2)+Math.pow(n.y-e.y,2)),wb=(e,n,t)=>e.x===n.x&&n.x===t.x&&(n.y-e.y)*(t.y-n.y)>=0||e.y===n.y&&n.y===t.y&&(n.x-e.x)*(t.x-n.x)>=0;function yb({source:e,sourcePosition:n=oe.Bottom,target:t,targetPosition:o=oe.Top,center:r,offset:i,stepPosition:s}){let a=Sd[n],c=Sd[o],u={x:e.x+a.x*i,y:e.y+a.y*i},p={x:t.x+c.x*i,y:t.y+c.y*i},m=gb({source:u,sourcePosition:n,target:p}),f=m.x!==0?"x":"y",g=m[f],y=[],h,w,b={x:0,y:0},N={x:0,y:0},[,,v,k]=Wl({sourceX:e.x,sourceY:e.y,targetX:t.x,targetY:t.y});if(a[f]*c[f]===-1){f==="x"?(h=r.x??u.x+(p.x-u.x)*s,w=r.y??(u.y+p.y)/2):(h=r.x??(u.x+p.x)/2,w=r.y??u.y+(p.y-u.y)*s);let M=[{x:h,y:u.y},{x:h,y:p.y}],O=[{x:u.x,y:w},{x:p.x,y:w}];a[f]===g?y=f==="x"?M:O:y=f==="x"?O:M}else{let M=[{x:u.x,y:p.y}],O=[{x:p.x,y:u.y}];if(f==="x"?y=a.x===g?O:M:y=a.y===g?M:O,n===o){let _=Math.abs(e[f]-t[f]);if(_<=i){let I=Math.min(i-1,i-_);a[f]===g?b[f]=(u[f]>e[f]?-1:1)*I:N[f]=(p[f]>t[f]?-1:1)*I}}if(n!==o){let _=f==="x"?"y":"x",I=a[f]===c[_],D=u[_]>p[_],R=u[_]<p[_];(a[f]===1&&(!I&&D||I&&R)||a[f]!==1&&(!I&&R||I&&D))&&(y=f==="x"?M:O)}let U={x:u.x+b.x,y:u.y+b.y},V={x:p.x+N.x,y:p.y+N.y},q=Math.max(Math.abs(U.x-y[0].x),Math.abs(V.x-y[0].x)),K=Math.max(Math.abs(U.y-y[0].y),Math.abs(V.y-y[0].y));q>=K?(h=(U.x+V.x)/2,w=y[0].y):(h=y[0].x,w=(U.y+V.y)/2)}let S={x:u.x+b.x,y:u.y+b.y},E={x:p.x+N.x,y:p.y+N.y},T=[];for(let M of[e,S,...y,E,t]){let[O,U]=T.slice(-2);U&&wb(O,U,M)&&T.pop(),T.push(M)}return[T,h,w,v,k]}function bb(e,n,t,o){let r=Math.min(Nd(e,n)/2,Nd(n,t)/2,o),{x:i,y:s}=n;if(e.x===i&&i===t.x||e.y===s&&s===t.y)return`L${i} ${s}`;if(e.y===s){let u=e.x<t.x?-1:1,p=e.y<t.y?1:-1;return`L ${i+r*u},${s}Q ${i},${s} ${i},${s+r*p}`}let a=e.x<t.x?1:-1,c=e.y<t.y?-1:1;return`L ${i},${s+r*c}Q ${i},${s} ${i+r*a},${s}`}function Rr({sourceX:e,sourceY:n,sourcePosition:t=oe.Bottom,targetX:o,targetY:r,targetPosition:i=oe.Top,borderRadius:s=5,centerX:a,centerY:c,offset:u=20,stepPosition:p=.5}){let[m,f,g,y,h]=yb({source:{x:e,y:n},sourcePosition:t,target:{x:o,y:r},targetPosition:i,center:{x:a,y:c},offset:u,stepPosition:p}),w=`M${m[0].x} ${m[0].y}`;for(let b=1;b<m.length-1;b++)w+=bb(m[b-1],m[b],m[b+1],s);return w+=`L${m[m.length-1].x} ${m[m.length-1].y}`,[w,f,g,y,h]}function _d(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function Fd(e){let{sourceNode:n,targetNode:t}=e;if(!_d(n)||!_d(t))return null;let o=n.internals.handleBounds||Ed(n.handles),r=t.internals.handleBounds||Ed(t.handles),i=Cd(o?.source??[],e.sourceHandle),s=Cd(e.connectionMode===bn.Strict?r?.target??[]:(r?.target??[]).concat(r?.source??[]),e.targetHandle);if(!i||!s)return e.onError?.("008",ct.error008(i?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let a=i?.position||oe.Bottom,c=s?.position||oe.Top,u=vn(n,i,a),p=vn(t,s,c);return{sourceX:u.x,sourceY:u.y,targetX:p.x,targetY:p.y,sourcePosition:a,targetPosition:c}}function Ed(e){if(!e)return null;let n=[],t=[];for(let o of e)o.width=o.width??1,o.height=o.height??1,o.type==="source"?n.push(o):o.type==="target"&&t.push(o);return{source:n,target:t}}function vn(e,n,t=oe.Left,o=!1){let r=(n?.x??0)+e.internals.positionAbsolute.x,i=(n?.y??0)+e.internals.positionAbsolute.y,{width:s,height:a}=n??ht(e);if(o)return{x:r+s/2,y:i+a/2};switch(n?.position??t){case oe.Top:return{x:r+s/2,y:i};case oe.Right:return{x:r+s,y:i+a/2};case oe.Bottom:return{x:r+s/2,y:i+a};case oe.Left:return{x:r,y:i+a/2}}}function Cd(e,n){return e&&(n?e.find(t=>t.id===n):e[0])||null}function Es(e,n){return e?typeof e=="string"?e:`${n?`${n}__`:""}${Object.keys(e).sort().map(o=>`${o}=${e[o]}`).join("&")}`:""}function Kd(e,{id:n,defaultColor:t,defaultMarkerStart:o,defaultMarkerEnd:r}){let i=new Set;return e.reduce((s,a)=>([a.markerStart||o,a.markerEnd||r].forEach(c=>{if(c&&typeof c=="object"){let u=Es(c,n);i.has(u)||(s.push({id:u,color:c.color||t,...c}),i.add(u))}}),s),[]).sort((s,a)=>s.id.localeCompare(a.id))}var qd=1e3,vb=10,Yl={nodeOrigin:[0,0],nodeExtent:Eo,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},xb={...Yl,checkEquality:!0};function Jl(e,n){let t={...e};for(let o in n)n[o]!==void 0&&(t[o]=n[o]);return t}function Ud(e,n,t){let o=Jl(Yl,t);for(let r of e.values())if(r.parentId)Gl(r,e,n,o);else{let i=Dr(r,o.nodeOrigin),s=Kn(r.extent)?r.extent:o.nodeExtent,a=jn(i,s,ht(r));r.internals.positionAbsolute=a}}function kb(e,n){if(!e.handles)return e.measured?n?.internals.handleBounds:void 0;let t=[],o=[];for(let r of e.handles){let i={id:r.id,width:r.width??1,height:r.height??1,nodeId:e.id,x:r.x,y:r.y,position:r.position,type:r.type};r.type==="source"?t.push(i):r.type==="target"&&o.push(i)}return{source:t,target:o}}function Xl(e){return e==="manual"}function Cs(e,n,t,o={}){let r=Jl(xb,o),i={i:0},s=new Map(n),a=r?.elevateNodesOnSelect&&!Xl(r.zIndexMode)?qd:0,c=e.length>0,u=!1;n.clear(),t.clear();for(let p of e){let m=s.get(p.id);if(r.checkEquality&&p===m?.internals.userNode)n.set(p.id,m);else{let f=Dr(p,r.nodeOrigin),g=Kn(p.extent)?p.extent:r.nodeExtent,y=jn(f,g,ht(p));m={...r.defaults,...p,measured:{width:p.measured?.width,height:p.measured?.height},internals:{positionAbsolute:y,handleBounds:kb(p,m),z:Wd(p,a,r.zIndexMode),userNode:p}},n.set(p.id,m)}(m.measured===void 0||m.measured.width===void 0||m.measured.height===void 0)&&!m.hidden&&(c=!1),p.parentId&&Gl(m,n,t,o,i),u||(u=p.selected??!1)}return{nodesInitialized:c,hasSelectedNodes:u}}function Sb(e,n){if(!e.parentId)return;let t=n.get(e.parentId);t?t.set(e.id,e):n.set(e.parentId,new Map([[e.id,e]]))}function Gl(e,n,t,o,r){let{elevateNodesOnSelect:i,nodeOrigin:s,nodeExtent:a,zIndexMode:c}=Jl(Yl,o),u=e.parentId,p=n.get(u);if(!p){console.warn(`Parent node ${u} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}Sb(e,t),r&&!p.parentId&&p.internals.rootParentIndex===void 0&&c==="auto"&&(p.internals.rootParentIndex=++r.i,p.internals.z=p.internals.z+r.i*vb),r&&p.internals.rootParentIndex!==void 0&&(r.i=p.internals.rootParentIndex);let m=i&&!Xl(c)?qd:0,{x:f,y:g,z:y}=Nb(e,p,s,a,m,c),{positionAbsolute:h}=e.internals,w=f!==h.x||g!==h.y;(w||y!==e.internals.z)&&n.set(e.id,{...e,internals:{...e.internals,positionAbsolute:w?{x:f,y:g}:h,z:y}})}function Wd(e,n,t){let o=pt(e.zIndex)?e.zIndex:0;return Xl(t)?o:o+(e.selected?n:0)}function Nb(e,n,t,o,r,i){let{x:s,y:a}=n.internals.positionAbsolute,c=ht(e),u=Dr(e,t),p=Kn(e.extent)?jn(u,e.extent,c):u,m=jn({x:s+p.x,y:a+p.y},o,c);e.extent==="parent"&&(m=$d(m,c,n));let f=Wd(e,r,i),g=n.internals.z??0;return{x:m.x,y:m.y,z:g>=f?g+1:f}}function Ms(e,n,t,o=[0,0]){let r=[],i=new Map;for(let s of e){let a=n.get(s.parentId);if(!a)continue;let c=i.get(s.parentId)?.expandedRect??Mo(a),u=Ll(c,s.rect);i.set(s.parentId,{expandedRect:u,parent:a})}return i.size>0&&i.forEach(({expandedRect:s,parent:a},c)=>{let u=a.internals.positionAbsolute,p=ht(a),m=a.origin??o,f=s.x<u.x?Math.round(Math.abs(u.x-s.x)):0,g=s.y<u.y?Math.round(Math.abs(u.y-s.y)):0,y=Math.max(p.width,Math.round(s.width)),h=Math.max(p.height,Math.round(s.height)),w=(y-p.width)*m[0],b=(h-p.height)*m[1];(f>0||g>0||w||b)&&(r.push({id:c,type:"position",position:{x:a.position.x-f+w,y:a.position.y-g+b}}),t.get(c)?.forEach(N=>{e.some(v=>v.id===N.id)||r.push({id:N.id,type:"position",position:{x:N.position.x+f,y:N.position.y+g}})})),(p.width<s.width||p.height<s.height||f||g)&&r.push({id:c,type:"dimensions",setAttributes:!0,dimensions:{width:y+(f?m[0]*f-w:0),height:h+(g?m[1]*g-b:0)}})}),r}function Yd(e,n,t,o,r,i,s){let a=o?.querySelector(".xyflow__viewport"),c=!1;if(!a)return{changes:[],updatedInternals:c};let u=[],p=window.getComputedStyle(a),{m22:m}=new window.DOMMatrixReadOnly(p.transform),f=[];for(let g of e.values()){let y=n.get(g.id);if(!y)continue;if(y.hidden){n.set(y.id,{...y,internals:{...y.internals,handleBounds:void 0}}),c=!0;continue}let h=ks(g.nodeElement),w=y.measured.width!==h.width||y.measured.height!==h.height;if(!!(h.width&&h.height&&(w||!y.internals.handleBounds||g.force))){let N=g.nodeElement.getBoundingClientRect(),v=Kn(y.extent)?y.extent:i,{positionAbsolute:k}=y.internals;if(y.parentId&&y.extent==="parent"){let E=n.get(y.parentId);E&&(k=$d(k,h,E))}else v&&(k=jn(k,v,h));let S={...y,measured:h,internals:{...y.internals,positionAbsolute:k,handleBounds:{source:xd("source",g.nodeElement,N,m,y.id),target:xd("target",g.nodeElement,N,m,y.id)}}};n.set(y.id,S),y.parentId&&Gl(S,n,t,{nodeOrigin:r,zIndexMode:s}),c=!0,w&&(u.push({id:y.id,type:"dimensions",dimensions:h}),y.expandParent&&y.parentId&&f.push({id:y.id,parentId:y.parentId,rect:Mo(S,r)}))}}if(f.length>0){let g=Ms(f,n,t,r);u.push(...g)}return{changes:u,updatedInternals:c}}async function Jd({delta:e,panZoom:n,transform:t,translateExtent:o,width:r,height:i}){if(!n||!e.x&&!e.y)return!1;let s=await n.setViewportConstrained({x:t[0]+e.x,y:t[1]+e.y,zoom:t[2]},[[0,0],[r,i]],o);return!!s&&(s.x!==t[0]||s.y!==t[1]||s.k!==t[2])}function Md(e,n,t,o,r,i){let s=r,a=o.get(s)||new Map;o.set(s,a.set(t,n)),s=`${r}-${e}`;let c=o.get(s)||new Map;if(o.set(s,c.set(t,n)),i){s=`${r}-${e}-${i}`;let u=o.get(s)||new Map;o.set(s,u.set(t,n))}}function Zl(e,n,t){e.clear(),n.clear();for(let o of t){let{source:r,target:i,sourceHandle:s=null,targetHandle:a=null}=o,c={edgeId:o.id,source:r,target:i,sourceHandle:s,targetHandle:a},u=`${r}-${s}--${i}-${a}`,p=`${i}-${a}--${r}-${s}`;Md("source",c,p,e,r,s),Md("target",c,u,e,i,a),n.set(o.id,o)}}function Xd(e,n){if(!e.parentId)return!1;let t=n.get(e.parentId);return t?t.selected?!0:Xd(t,n):!1}function Td(e,n,t){let o=e;do{if(o?.matches?.(n))return!0;if(o===t)return!1;o=o?.parentElement}while(o);return!1}function _b(e,n,t,o,r){let i=new Map;for(let[s,a]of e)if((r?a.id===o:a.selected||a.id===o)&&(r||!a.parentId||!Xd(a,e))&&(a.draggable||n&&typeof a.draggable>"u")){let u=e.get(s);u&&i.set(s,{id:s,position:u.position||{x:0,y:0},distance:{x:t.x-u.internals.positionAbsolute.x,y:t.y-u.internals.positionAbsolute.y},extent:u.extent,parentId:u.parentId,origin:u.origin,expandParent:u.expandParent,internals:{positionAbsolute:u.internals.positionAbsolute||{x:0,y:0}},measured:{width:u.measured.width??0,height:u.measured.height??0}})}return i}function El({nodeId:e,dragItems:n,nodeLookup:t,dragging:o=!0}){let r=[];for(let[s,a]of n){let c=t.get(s)?.internals.userNode;c&&r.push({...c,position:a.position,dragging:o})}if(!e)return[r[0],r];let i=t.get(e)?.internals.userNode;return[i?{...i,position:n.get(e)?.position||i.position,dragging:o}:r[0],r]}function Eb({dragItems:e,snapGrid:n,x:t,y:o}){let r=e.values().next().value;if(!r)return null;let i={x:t-r.distance.x,y:o-r.distance.y},s=To(i,n);return{x:s.x-i.x,y:s.y-i.y}}function Gd({onNodeMouseDown:e,getStoreItems:n,onDragStart:t,onDrag:o,onDragStop:r}){let i={x:null,y:null},s=0,a=new Map,c=!1,u={x:0,y:0},p=null,m=!1,f=null,g=!1,y=!1,h=null;function w({noDragClassName:N,handleSelector:v,domNode:k,isSelectable:S,nodeId:E,nodeClickDistance:T=0}){f=Qe(k);function M({x:q,y:K}){let{nodeLookup:_,nodeExtent:I,snapGrid:D,snapToGrid:R,nodeOrigin:z,onNodeDrag:B,onSelectionDrag:Y,onError:J,updateNodePositions:G}=n();i={x:q,y:K};let ce=!1,ee=a.size>1,ie=ee&&I?Tl(Co(a)):null,pe=ee&&R?Eb({dragItems:a,snapGrid:D,x:q,y:K}):null;for(let[Z,F]of a){if(!_.has(Z))continue;let Q={x:q-F.distance.x,y:K-F.distance.y};R&&(Q=pe?{x:Math.round(Q.x+pe.x),y:Math.round(Q.y+pe.y)}:To(Q,D));let ue=null;if(ee&&I&&!F.extent&&ie){let{positionAbsolute:se}=F.internals,de=se.x-ie.x+I[0][0],he=se.x+F.measured.width-ie.x2+I[1][0],xe=se.y-ie.y+I[0][1],Ve=se.y+F.measured.height-ie.y2+I[1][1];ue=[[de,xe],[he,Ve]]}let{position:ae,positionAbsolute:te}=$l({nodeId:Z,nextPosition:Q,nodeLookup:_,nodeExtent:ue||I,nodeOrigin:z,onError:J});ce=ce||F.position.x!==ae.x||F.position.y!==ae.y,F.position=ae,F.internals.positionAbsolute=te}if(y=y||ce,!!ce&&(G(a,!0),h&&(o||B||!E&&Y))){let[Z,F]=El({nodeId:E,dragItems:a,nodeLookup:_});o?.(h,a,Z,F),B?.(h,Z,F),E||Y?.(h,F)}}async function O(){if(!p)return;let{transform:q,panBy:K,autoPanSpeed:_,autoPanOnNodeDrag:I}=n();if(!I){c=!1,cancelAnimationFrame(s);return}let[D,R]=bs(u,p,_);(D!==0||R!==0)&&(i.x=(i.x??0)-D/q[2],i.y=(i.y??0)-R/q[2],await K({x:D,y:R})&&M(i)),s=requestAnimationFrame(O)}function U(q){let{nodeLookup:K,multiSelectionActive:_,nodesDraggable:I,transform:D,snapGrid:R,snapToGrid:z,selectNodesOnDrag:B,onNodeDragStart:Y,onSelectionDragStart:J,unselectNodesAndEdges:G}=n();m=!0;let ce=!!E&&!_&&!K.get(E)?.selected;(!B||!S)&&!_&&E&&(K.get(E)?.selected||G()),S&&B&&E&&e?.(E);let ee=Ir(q.sourceEvent,{transform:D,snapGrid:R,snapToGrid:z,containerBounds:p});if(i=ee,a=_b(K,I,ee,E,ce),a.size>0&&(t||Y||!E&&J)){let[ie,pe]=El({nodeId:E,dragItems:a,nodeLookup:K});t?.(q.sourceEvent,a,ie,pe),Y?.(q.sourceEvent,ie,pe),E||J?.(q.sourceEvent,pe)}}let V=Za().clickDistance(T).on("start",q=>{let{domNode:K,nodeDragThreshold:_,transform:I,snapGrid:D,snapToGrid:R}=n();p=K?.getBoundingClientRect()||null,g=!1,y=!1,h=q.sourceEvent,_===0&&U(q),i=Ir(q.sourceEvent,{transform:I,snapGrid:D,snapToGrid:R,containerBounds:p}),u=mt(q.sourceEvent,p)}).on("drag",q=>{let{autoPanOnNodeDrag:K,transform:_,snapGrid:I,snapToGrid:D,nodeDragThreshold:R,nodeLookup:z}=n(),B=Ir(q.sourceEvent,{transform:_,snapGrid:I,snapToGrid:D,containerBounds:p});if(h=q.sourceEvent,(q.sourceEvent.type==="touchmove"&&q.sourceEvent.touches.length>1||E&&!z.has(E))&&(g=!0),!g){if(!c&&K&&m&&(c=!0,O()),!m){let Y=mt(q.sourceEvent,p),J=Y.x-u.x,G=Y.y-u.y;Math.sqrt(J*J+G*G)>R&&U(q)}(i.x!==B.xSnapped||i.y!==B.ySnapped)&&a&&m&&(u=mt(q.sourceEvent,p),M(B))}}).on("end",q=>{if(!m||g){g&&a.size>0&&n().updateNodePositions(a,!1);return}if(c=!1,m=!1,cancelAnimationFrame(s),a.size>0){let{nodeLookup:K,updateNodePositions:_,onNodeDragStop:I,onSelectionDragStop:D}=n();if(y&&(_(a,!1),y=!1),r||I||!E&&D){let[R,z]=El({nodeId:E,dragItems:a,nodeLookup:K,dragging:!1});r?.(q.sourceEvent,a,R,z),I?.(q.sourceEvent,R,z),E||D?.(q.sourceEvent,z)}}}).filter(q=>{let K=q.target;return!q.button&&(!N||!Td(K,`.${N}`,k))&&(!v||Td(K,v,k))});f.call(V)}function b(){f?.on(".drag",null)}return{update:w,destroy:b}}function Cb(e,n,t){let o=[],r={x:e.x-t,y:e.y-t,width:t*2,height:t*2};for(let i of n.values())Or(r,Mo(i))>0&&o.push(i);return o}var Mb=250;function Tb(e,n,t,o){let r=[],i=1/0,s=Cb(e,t,n+Mb);for(let a of s){let c=[...a.internals.handleBounds?.source??[],...a.internals.handleBounds?.target??[]];for(let u of c){if(o.nodeId===u.nodeId&&o.type===u.type&&o.id===u.id)continue;let{x:p,y:m}=vn(a,u,u.position,!0),f=Math.sqrt(Math.pow(p-e.x,2)+Math.pow(m-e.y,2));f>n||(f<i?(r=[{...u,x:p,y:m}],i=f):f===i&&r.push({...u,x:p,y:m}))}}if(!r.length)return null;if(r.length>1){let a=o.type==="source"?"target":"source";return r.find(c=>c.type===a)??r[0]}return r[0]}function Zd(e,n,t,o,r,i=!1){let s=o.get(e);if(!s)return null;let a=r==="strict"?s.internals.handleBounds?.[n]:[...s.internals.handleBounds?.source??[],...s.internals.handleBounds?.target??[]],c=(t?a?.find(u=>u.id===t):a?.[0])??null;return c&&i?{...c,...vn(s,c,c.position,!0)}:c}function Qd(e,n){return e||(n?.classList.contains("target")?"target":n?.classList.contains("source")?"source":null)}function Ab(e,n){let t=null;return n?t=!0:e&&!n&&(t=!1),t}var ef=()=>!0;function Ib(e,{connectionMode:n,connectionRadius:t,handleId:o,nodeId:r,edgeUpdaterType:i,isTarget:s,domNode:a,nodeLookup:c,lib:u,autoPanOnConnect:p,flowId:m,panBy:f,cancelConnection:g,onConnectStart:y,onConnect:h,onConnectEnd:w,isValidConnection:b=ef,onReconnectEnd:N,updateConnection:v,getTransform:k,getFromHandle:S,autoPanSpeed:E,dragThreshold:T=1,handleDomNode:M}){let O=Kl(e.target),U=0,V,{x:q,y:K}=mt(e),_=Qd(i,M),I=a?.getBoundingClientRect(),D=!1;if(!I||!_)return;let R=Zd(r,_,o,c,n);if(!R)return;let z=mt(e,I),B=!1,Y=null,J=!1,G=null;function ce(){if(!p||!I)return;let[ae,te]=bs(z,I,E);f({x:ae,y:te}),U=requestAnimationFrame(ce)}let ee={...R,nodeId:r,type:_,position:R.position},ie=c.get(r),Z={inProgress:!0,isValid:null,from:vn(ie,ee,oe.Left,!0),fromHandle:ee,fromPosition:ee.position,fromNode:ie,to:z,toHandle:null,toPosition:bd[ee.position],toNode:null,pointer:z};function F(){D=!0,v(Z),y?.(e,{nodeId:r,handleId:o,handleType:_})}T===0&&F();function Q(ae){if(!D){let{x:Ve,y:wt}=mt(ae),We=Ve-q,Ye=wt-K;if(!(We*We+Ye*Ye>T*T))return;F()}if(!S()||!ee){ue(ae);return}let te=k();z=mt(ae,I),V=Tb(Ao(z,te,!1,[1,1]),t,c,ee),B||(ce(),B=!0);let se=tf(ae,{handle:V,connectionMode:n,fromNodeId:r,fromHandleId:o,fromType:s?"target":"source",isValidConnection:b,doc:O,lib:u,flowId:m,nodeLookup:c});G=se.handleDomNode,Y=se.connection,J=Ab(!!V,se.isValid);let de=c.get(r),he=de?vn(de,ee,oe.Left,!0):Z.from,xe={...Z,from:he,isValid:J,to:se.toHandle&&J?Fn({x:se.toHandle.x,y:se.toHandle.y},te):z,toHandle:se.toHandle,toPosition:J&&se.toHandle?se.toHandle.position:bd[ee.position],toNode:se.toHandle?c.get(se.toHandle.nodeId):null,pointer:z};v(xe),Z=xe}function ue(ae){if(!("touches"in ae&&ae.touches.length>0)){if(D){(V||G)&&Y&&J&&h?.(Y);let{inProgress:te,...se}=Z,de={...se,toPosition:Z.toHandle?Z.toPosition:null};w?.(ae,de),i&&N?.(ae,de)}g(),cancelAnimationFrame(U),B=!1,J=!1,Y=null,G=null,O.removeEventListener("mousemove",Q),O.removeEventListener("mouseup",ue),O.removeEventListener("touchmove",Q),O.removeEventListener("touchend",ue)}}O.addEventListener("mousemove",Q),O.addEventListener("mouseup",ue),O.addEventListener("touchmove",Q),O.addEventListener("touchend",ue)}function tf(e,{handle:n,connectionMode:t,fromNodeId:o,fromHandleId:r,fromType:i,doc:s,lib:a,flowId:c,isValidConnection:u=ef,nodeLookup:p}){let m=i==="target",f=n?s.querySelector(`.${a}-flow__handle[data-id="${c}-${n?.nodeId}-${n?.id}-${n?.type}"]`):null,{x:g,y}=mt(e),h=s.elementFromPoint(g,y),w=h?.classList.contains(`${a}-flow__handle`)?h:f,b={handleDomNode:w,isValid:!1,connection:null,toHandle:null};if(w){let N=Qd(void 0,w),v=w.getAttribute("data-nodeid"),k=w.getAttribute("data-handleid"),S=w.classList.contains("connectable"),E=w.classList.contains("connectableend");if(!v||!N)return b;let T={source:m?v:o,sourceHandle:m?k:r,target:m?o:v,targetHandle:m?r:k};b.connection=T;let O=S&&E&&(t===bn.Strict?m&&N==="source"||!m&&N==="target":v!==o||k!==r);b.isValid=O&&u(T),b.toHandle=Zd(v,N,k,p,t,!0)}return b}var Ts={onPointerDown:Ib,isValid:tf};function nf({domNode:e,panZoom:n,getTransform:t,getViewScale:o}){let r=Qe(e);function i({translateExtent:a,width:c,height:u,zoomStep:p=1,pannable:m=!0,zoomable:f=!0,inversePan:g=!1}){let y=v=>{if(v.sourceEvent.type!=="wheel"||!n)return;let k=t(),S=v.sourceEvent.ctrlKey&&Io()?10:1,E=-v.sourceEvent.deltaY*(v.sourceEvent.deltaMode===1?.05:v.sourceEvent.deltaMode?1:.002)*p,T=k[2]*Math.pow(2,E*S);n.scaleTo(T)},h=[0,0],w=v=>{(v.sourceEvent.type==="mousedown"||v.sourceEvent.type==="touchstart")&&(h=[v.sourceEvent.clientX??v.sourceEvent.touches[0].clientX,v.sourceEvent.clientY??v.sourceEvent.touches[0].clientY])},b=v=>{let k=t();if(v.sourceEvent.type!=="mousemove"&&v.sourceEvent.type!=="touchmove"||!n)return;let S=[v.sourceEvent.clientX??v.sourceEvent.touches[0].clientX,v.sourceEvent.clientY??v.sourceEvent.touches[0].clientY],E=[S[0]-h[0],S[1]-h[1]];h=S;let T=o()*Math.max(k[2],Math.log(k[2]))*(g?-1:1),M={x:k[0]-E[0]*T,y:k[1]-E[1]*T},O=[[0,0],[c,u]];n.setViewportConstrained({x:M.x,y:M.y,zoom:k[2]},O,a)},N=_l().on("start",w).on("zoom",m?b:null).on("zoom.wheel",f?y:null);r.call(N,{})}function s(){r.on("zoom",null)}return{update:i,destroy:s,pointer:rt}}var As=e=>({x:e.x,y:e.y,zoom:e.k}),Cl=({x:e,y:n,zoom:t})=>Ar.translate(e,n).scale(t),yn=(e,n)=>e.target.closest(`.${n}`),of=(e,n)=>n===2&&Array.isArray(e)&&e.includes(2),Db=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,Ml=(e,n=0,t=Db,o=()=>{})=>{let r=typeof n=="number"&&n>0;return r||o(),r?e.transition().duration(n).ease(t).on("end",o):e},rf=e=>{let n=e.ctrlKey&&Io()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*n};function Ob({zoomPanValues:e,noWheelClassName:n,d3Selection:t,d3Zoom:o,panOnScrollMode:r,panOnScrollSpeed:i,zoomOnPinch:s,onPanZoomStart:a,onPanZoom:c,onPanZoomEnd:u}){return p=>{if(yn(p,n))return p.ctrlKey&&p.preventDefault(),!1;p.preventDefault(),p.stopImmediatePropagation();let m=t.property("__zoom").k||1;if(p.ctrlKey&&s){let w=rt(p),b=rf(p),N=m*Math.pow(2,b);o.scaleTo(t,N,w,p);return}let f=p.deltaMode===1?20:1,g=r===sn.Vertical?0:p.deltaX*f,y=r===sn.Horizontal?0:p.deltaY*f;!Io()&&p.shiftKey&&r!==sn.Vertical&&(g=p.deltaY*f,y=0),o.translateBy(t,-(g/m)*i,-(y/m)*i,{internal:!0});let h=As(t.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?c?.(p,h):(e.isPanScrolling=!0,a?.(p,h)),e.panScrollTimeout=setTimeout(()=>{u?.(p,h),e.isPanScrolling=!1},150)}}function Pb({noWheelClassName:e,preventScrolling:n,d3ZoomHandler:t}){return function(o,r){let i=o.type==="wheel",s=!n&&i&&!o.ctrlKey,a=yn(o,e);if(o.ctrlKey&&i&&a&&o.preventDefault(),s||a)return null;o.preventDefault(),t.call(this,o,r)}}function Rb({zoomPanValues:e,onDraggingChange:n,onPanZoomStart:t}){return o=>{if(o.sourceEvent?.internal)return;let r=As(o.transform);e.mouseButton=o.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=r,o.sourceEvent?.type==="mousedown"&&n(!0),t&&t?.(o.sourceEvent,r)}}function $b({zoomPanValues:e,panOnDrag:n,onPaneContextMenu:t,onTransformChange:o,onPanZoom:r}){return i=>{e.usedRightMouseButton=!!(t&&of(n,e.mouseButton??0)),i.sourceEvent?.sync||o([i.transform.x,i.transform.y,i.transform.k]),r&&!i.sourceEvent?.internal&&r?.(i.sourceEvent,As(i.transform))}}function Lb({zoomPanValues:e,panOnDrag:n,panOnScroll:t,onDraggingChange:o,onPanZoomEnd:r,onPaneContextMenu:i}){return s=>{if(!s.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,i&&of(n,e.mouseButton??0)&&!e.usedRightMouseButton&&s.sourceEvent&&i(s.sourceEvent),e.usedRightMouseButton=!1,o(!1),r)){let a=As(s.transform);e.prevViewport=a,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{r?.(s.sourceEvent,a)},t?150:0)}}}function Hb({panActivationKeyPressed:e,zoomActivationKeyPressed:n,zoomOnScroll:t,zoomOnPinch:o,panOnDrag:r,panOnScroll:i,zoomOnDoubleClick:s,userSelectionActive:a,noWheelClassName:c,noPanClassName:u,lib:p,connectionInProgress:m}){return f=>{let g=n||t,y=o&&f.ctrlKey,h=f.type==="wheel";if(f.button===1&&f.type==="mousedown"&&(yn(f,`${p}-flow__node`)||yn(f,`${p}-flow__edge`)||yn(f,`${p}-flow__selection`)||yn(f,`${p}-flow__nodesselection`)))return!0;if(!r&&!g&&!i&&!s&&!o||a||m&&!h||yn(f,c)&&h||yn(f,u)&&(!h||i&&h&&!n)||!o&&f.ctrlKey&&h)return!1;if(!o&&f.type==="touchstart"&&f.touches?.length>1)return f.preventDefault(),!1;if(!g&&!i&&!y&&h||!r&&(f.type==="mousedown"||f.type==="touchstart")||Array.isArray(r)&&!r.includes(f.button)&&f.type==="mousedown")return!1;let w=Array.isArray(r)&&r.includes(f.button)||!f.button||f.button<=1;return(!f.ctrlKey||h||e)&&w}}function sf({domNode:e,minZoom:n,maxZoom:t,translateExtent:o,viewport:r,onPanZoom:i,onPanZoomStart:s,onPanZoomEnd:a,onDraggingChange:c}){let u={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},p=e.getBoundingClientRect(),m=[[0,0],[p.width,p.height]],f=typeof ResizeObserver<"u"?new ResizeObserver(K=>{let _=K[0];_?.contentRect&&(m=[[0,0],[_.contentRect.width,_.contentRect.height]])}):null;f?.observe(e);let g=_l().extent(()=>m).scaleExtent([n,t]).translateExtent(o),y=Qe(e).call(g);k({x:r.x,y:r.y,zoom:_o(r.zoom,n,t)},[[0,0],[p.width,p.height]],o);let h=y.on("wheel.zoom"),w=y.on("dblclick.zoom");g.wheelDelta(rf);async function b(K,_){return y?new Promise(I=>{g?.interpolate(_?.interpolate==="linear"?bo:vo).transform(Ml(y,_?.duration,_?.ease,()=>I(!0)),K)}):!1}function N({noWheelClassName:K,noPanClassName:_,onPaneContextMenu:I,userSelectionActive:D,panOnScroll:R,panOnDrag:z,panOnScrollMode:B,panOnScrollSpeed:Y,preventScrolling:J,zoomOnPinch:G,zoomOnScroll:ce,zoomOnDoubleClick:ee,panActivationKeyPressed:ie=!1,zoomActivationKeyPressed:pe,lib:Z,onTransformChange:F,connectionInProgress:Q,paneClickDistance:ue,selectionOnDrag:ae}){D&&!u.isZoomingOrPanning&&g.on("zoom",null);let te=R&&!pe&&!D;g.clickDistance(ae?1/0:!pt(ue)||ue<0?0:ue);let se=te?Ob({zoomPanValues:u,noWheelClassName:K,d3Selection:y,d3Zoom:g,panOnScrollMode:B,panOnScrollSpeed:Y,zoomOnPinch:G,onPanZoomStart:s,onPanZoom:i,onPanZoomEnd:a}):Pb({noWheelClassName:K,preventScrolling:J,d3ZoomHandler:h});y.on("wheel.zoom",se,{passive:!1});let de=Rb({zoomPanValues:u,onDraggingChange:c,onPanZoomStart:s});g.on("start",de);let he=$b({zoomPanValues:u,panOnDrag:z,onPaneContextMenu:!!I,onPanZoom:i,onTransformChange:F});g.on("zoom",he);let xe=Lb({zoomPanValues:u,panOnDrag:z,panOnScroll:R,onPaneContextMenu:I,onPanZoomEnd:a,onDraggingChange:c});g.on("end",xe);let Ve=Hb({panActivationKeyPressed:ie,zoomActivationKeyPressed:pe,panOnDrag:z,zoomOnScroll:ce,panOnScroll:R,zoomOnDoubleClick:ee,zoomOnPinch:G,userSelectionActive:D,noPanClassName:_,noWheelClassName:K,lib:Z,connectionInProgress:Q});g.filter(Ve),ee?y.on("dblclick.zoom",w):y.on("dblclick.zoom",null)}function v(){g.on("zoom",null),f?.disconnect()}async function k(K,_,I){let D=Cl(K),R=g?.constrain()(D,_,I);return R&&await b(R),R}async function S(K,_){let I=Cl(K);return await b(I,_),I}function E(K){if(y){let _=Cl(K),I=y.property("__zoom");(I.k!==K.zoom||I.x!==K.x||I.y!==K.y)&&g?.transform(y,_,null,{sync:!0})}}function T(){let K=y?Nl(y.node()):{x:0,y:0,k:1};return{x:K.x,y:K.y,zoom:K.k}}async function M(K,_){return y?new Promise(I=>{g?.interpolate(_?.interpolate==="linear"?bo:vo).scaleTo(Ml(y,_?.duration,_?.ease,()=>I(!0)),K)}):!1}async function O(K,_){return y?new Promise(I=>{g?.interpolate(_?.interpolate==="linear"?bo:vo).scaleBy(Ml(y,_?.duration,_?.ease,()=>I(!0)),K)}):!1}function U(K){g?.scaleExtent(K)}function V(K){g?.translateExtent(K)}function q(K){let _=!pt(K)||K<0?0:K;g?.clickDistance(_)}return{update:N,destroy:v,setViewport:S,setViewportConstrained:k,getViewport:T,scaleTo:M,scaleBy:O,setScaleExtent:U,setTranslateExtent:V,syncViewport:E,setClickDistance:q}}var xn;(function(e){e.Line="line",e.Handle="handle"})(xn||(xn={}));function Vb({width:e,prevWidth:n,height:t,prevHeight:o,affectsX:r,affectsY:i}){let s=e-n,a=t-o,c=[s>0?1:s<0?-1:0,a>0?1:a<0?-1:0];return s&&r&&(c[0]=c[0]*-1),a&&i&&(c[1]=c[1]*-1),c}function Ad(e){let n=e.includes("right")||e.includes("left"),t=e.includes("bottom")||e.includes("top"),o=e.includes("left"),r=e.includes("top");return{isHorizontal:n,isVertical:t,affectsX:o,affectsY:r}}function gn(e,n){return Math.max(0,n-e)}function wn(e,n){return Math.max(0,e-n)}function gs(e,n,t){return Math.max(0,n-e,e-t)}function Id(e,n){return e?!n:n}function zb(e,n,t,o,r,i,s,a){let{affectsX:c,affectsY:u}=n,{isHorizontal:p,isVertical:m}=n,f=p&&m,{xSnapped:g,ySnapped:y}=t,{minWidth:h,maxWidth:w,minHeight:b,maxHeight:N}=o,{x:v,y:k,width:S,height:E,aspectRatio:T}=e,M=Math.floor(p?g-e.pointerX:0),O=Math.floor(m?y-e.pointerY:0),U=S+(c?-M:M),V=E+(u?-O:O),q=-i[0]*S,K=-i[1]*E,_=gs(U,h,w),I=gs(V,b,N);if(s){let z=0,B=0;c&&M<0?z=gn(v+M+q,s[0][0]):!c&&M>0&&(z=wn(v+U+q,s[1][0])),u&&O<0?B=gn(k+O+K,s[0][1]):!u&&O>0&&(B=wn(k+V+K,s[1][1])),_=Math.max(_,z),I=Math.max(I,B)}if(a){let z=0,B=0;c&&M>0?z=wn(v+M,a[0][0]):!c&&M<0&&(z=gn(v+U,a[1][0])),u&&O>0?B=wn(k+O,a[0][1]):!u&&O<0&&(B=gn(k+V,a[1][1])),_=Math.max(_,z),I=Math.max(I,B)}if(r){if(p){let z=gs(U/T,b,N)*T;if(_=Math.max(_,z),s){let B=0;!c&&!u||c&&!u&&f?B=wn(k+K+U/T,s[1][1])*T:B=gn(k+K+(c?M:-M)/T,s[0][1])*T,_=Math.max(_,B)}if(a){let B=0;!c&&!u||c&&!u&&f?B=gn(k+U/T,a[1][1])*T:B=wn(k+(c?M:-M)/T,a[0][1])*T,_=Math.max(_,B)}}if(m){let z=gs(V*T,h,w)/T;if(I=Math.max(I,z),s){let B=0;!c&&!u||u&&!c&&f?B=wn(v+V*T+q,s[1][0])/T:B=gn(v+(u?O:-O)*T+q,s[0][0])/T,I=Math.max(I,B)}if(a){let B=0;!c&&!u||u&&!c&&f?B=gn(v+V*T,a[1][0])/T:B=wn(v+(u?O:-O)*T,a[0][0])/T,I=Math.max(I,B)}}}O=O+(O<0?I:-I),M=M+(M<0?_:-_),r&&(f?U>V*T?O=(Id(c,u)?-M:M)/T:M=(Id(c,u)?-O:O)*T:p?(O=M/T,u=c):(M=O*T,c=u));let D=c?v+M:v,R=u?k+O:k;return{width:S+(c?-M:M),height:E+(u?-O:O),x:i[0]*M*(c?-1:1)+D,y:i[1]*O*(u?-1:1)+R}}var af={width:0,height:0,x:0,y:0},Bb={...af,pointerX:0,pointerY:0,aspectRatio:1};function jb(e,n,t){let o=n.position.x+e.position.x,r=n.position.y+e.position.y,i=e.measured.width??0,s=e.measured.height??0,a=t[0]*i,c=t[1]*s;return[[o-a,r-c],[o+i-a,r+s-c]]}function lf({domNode:e,nodeId:n,getStoreItems:t,onChange:o,onEnd:r}){let i=Qe(e),s={controlDirection:Ad("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function a({controlPosition:u,boundaries:p,keepAspectRatio:m,resizeDirection:f,onResizeStart:g,onResize:y,onResizeEnd:h,shouldResize:w}){let b={...af},N={...Bb};s={boundaries:p,resizeDirection:f,keepAspectRatio:m,controlDirection:Ad(u)};let v,k=null,S=[],E,T,M,O=Za().on("start",U=>{let{nodeLookup:V,transform:q,snapGrid:K,snapToGrid:_,nodeOrigin:I,paneDomNode:D}=t();if(v=V.get(n),!v)return;k=D?.getBoundingClientRect()??null;let{xSnapped:R,ySnapped:z}=Ir(U.sourceEvent,{transform:q,snapGrid:K,snapToGrid:_,containerBounds:k});b={width:v.measured.width??0,height:v.measured.height??0,x:v.position.x??0,y:v.position.y??0},N={...b,pointerX:R,pointerY:z,aspectRatio:b.width/b.height},E=void 0,T=Kn(v.extent)?v.extent:void 0,v.parentId&&(v.extent==="parent"||v.expandParent)&&(E=V.get(v.parentId)),E&&v.extent==="parent"&&(T=[[0,0],[E.measured.width,E.measured.height]]),S=[],M=void 0;for(let[B,Y]of V)if(Y.parentId===n&&(S.push({id:B,position:{...Y.position},extent:Y.extent}),Y.extent==="parent"||Y.expandParent)){let J=jb(Y,v,Y.origin??I);M?M=[[Math.min(J[0][0],M[0][0]),Math.min(J[0][1],M[0][1])],[Math.max(J[1][0],M[1][0]),Math.max(J[1][1],M[1][1])]]:M=J}g?.(U,{...b})}).on("drag",U=>{let{transform:V,snapGrid:q,snapToGrid:K,nodeOrigin:_}=t(),I=Ir(U.sourceEvent,{transform:V,snapGrid:q,snapToGrid:K,containerBounds:k}),D=[];if(!v)return;let{x:R,y:z,width:B,height:Y}=b,J={},G=v.origin??_,{width:ce,height:ee,x:ie,y:pe}=zb(N,s.controlDirection,I,s.boundaries,s.keepAspectRatio,G,T,M),Z=ce!==B,F=ee!==Y,Q=ie!==R&&Z,ue=pe!==z&&F;if(!Q&&!ue&&!Z&&!F)return;let ae={prevValues:{...b},startX:N.x,startY:N.y,childNodes:S.map(he=>({...he,position:{...he.position}}))};if((Q||ue||G[0]===1||G[1]===1)&&(J.x=Q?ie:b.x,J.y=ue?pe:b.y,b.x=J.x,b.y=J.y,S.length>0)){let he=ie-R,xe=pe-z;for(let Ve of S)Ve.position={x:Ve.position.x-he+G[0]*(ce-B),y:Ve.position.y-xe+G[1]*(ee-Y)},D.push(Ve)}if((Z||F)&&(J.width=Z&&(!s.resizeDirection||s.resizeDirection==="horizontal")?ce:b.width,J.height=F&&(!s.resizeDirection||s.resizeDirection==="vertical")?ee:b.height,b.width=J.width,b.height=J.height),E&&v.expandParent){let he=G[0]*(J.width??0);J.x&&J.x<he&&(b.x=he,N.x=N.x-(J.x-he));let xe=G[1]*(J.height??0);J.y&&J.y<xe&&(b.y=xe,N.y=N.y-(J.y-xe))}let te=Vb({width:b.width,prevWidth:B,height:b.height,prevHeight:Y,affectsX:s.controlDirection.affectsX,affectsY:s.controlDirection.affectsY}),se={...b,direction:te};if(w?.(U,se)===!1){b=ae.prevValues,N.x=ae.startX,N.y=ae.startY,S.forEach((he,xe)=>{he.position=ae.childNodes[xe].position});return}y?.(U,se),o(J,D)}).on("end",U=>{h?.(U,{...b}),r?.({...b})});i.call(O)}function c(){i.on(".drag",null)}return{update:a,destroy:c}}var xf=da(require("react"),1),kf=da(gf(),1);var yf={},wf=e=>{let n,t=new Set,o=(p,m)=>{let f=typeof p=="function"?p(n):p;if(!Object.is(f,n)){let g=n;n=m??(typeof f!="object"||f===null)?f:Object.assign({},n,f),t.forEach(y=>y(n,g))}},r=()=>n,c={setState:o,getState:r,getInitialState:()=>u,subscribe:p=>(t.add(p),()=>t.delete(p)),destroy:()=>{(yf.env?yf.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),t.clear()}},u=n=e(o,r,c);return c},bf=e=>e?wf(e):wf;var{useDebugValue:s0}=xf.default,{useSyncExternalStoreWithSelector:a0}=kf.default,l0=e=>e;function ec(e,n=l0,t){let o=a0(e.subscribe,e.getState,e.getServerState||e.getInitialState,n,t);return s0(o),o}var vf=(e,n)=>{let t=bf(e),o=(r,i=n)=>ec(t,r,i);return Object.assign(o,t),o},Sf=(e,n)=>e?vf(e,n):vf;function De(e,n){if(Object.is(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;if(e instanceof Map&&n instanceof Map){if(e.size!==n.size)return!1;for(let[o,r]of e)if(!Object.is(r,n.get(o)))return!1;return!0}if(e instanceof Set&&n instanceof Set){if(e.size!==n.size)return!1;for(let o of e)if(!n.has(o))return!1;return!0}let t=Object.keys(e);if(t.length!==Object.keys(n).length)return!1;for(let o of t)if(!Object.prototype.hasOwnProperty.call(n,o)||!Object.is(e[o],n[o]))return!1;return!0}var c0=require("react-dom"),Rs=(0,L.createContext)(null),u0=Rs.Provider,Xf=ct.error001("react");function ke(e,n){let t=(0,L.useContext)(Rs);if(t===null)throw new Error(Xf);return ec(t,e,n)}function Ie(){let e=(0,L.useContext)(Rs);if(e===null)throw new Error(Xf);return(0,L.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var Nf={display:"none"},d0={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},Gf="react-flow__node-desc",Zf="react-flow__edge-desc",f0="react-flow__aria-live",p0=e=>e.ariaLiveMessage,m0=e=>e.ariaLabelConfig;function h0({rfId:e}){let n=ke(p0);return(0,H.jsx)("div",{id:`${f0}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:d0,children:n})}function g0({rfId:e,disableKeyboardA11y:n}){let t=ke(m0);return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)("div",{id:`${Gf}-${e}`,style:Nf,children:n?t["node.a11yDescription.default"]:t["node.a11yDescription.keyboardDisabled"]}),(0,H.jsx)("div",{id:`${Zf}-${e}`,style:Nf,children:t["edge.a11yDescription.default"]}),!n&&(0,H.jsx)(h0,{rfId:e})]})}var $s=(0,L.forwardRef)(({position:e="top-left",children:n,className:t,style:o,...r},i)=>{let s=`${e}`.split("-");return(0,H.jsx)("div",{className:Re(["react-flow__panel",t,...s]),style:o,ref:i,...r,children:n})});$s.displayName="Panel";var _f="https://reactflow.dev?utm_source=attribution";function w0({proOptions:e,position:n="bottom-right"}){return(0,L.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,H.jsx)($s,{position:n,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${_f}`,children:(0,H.jsx)("a",{href:_f,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var y0=e=>{let n=[],t=[];for(let[,o]of e.nodeLookup)o.selected&&n.push(o.internals.userNode);for(let[,o]of e.edgeLookup)o.selected&&t.push(o);return{selectedNodes:n,selectedEdges:t}},Ds=e=>e.id;function b0(e,n){return De(e.selectedNodes.map(Ds),n.selectedNodes.map(Ds))&&De(e.selectedEdges.map(Ds),n.selectedEdges.map(Ds))}function v0({onSelectionChange:e}){let n=Ie(),{selectedNodes:t,selectedEdges:o}=ke(y0,b0);return(0,L.useEffect)(()=>{let r={nodes:t,edges:o};e?.(r),n.getState().onSelectionChangeHandlers.forEach(i=>i(r))},[t,o,e]),null}var x0=e=>!!e.onSelectionChangeHandlers;function k0({onSelectionChange:e}){let n=ke(x0);return e||n?(0,H.jsx)(v0,{onSelectionChange:e}):null}var Qf=[0,0],S0={x:0,y:0,zoom:1},N0=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],Ef=[...N0,"rfId"],_0=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),Cf={translateExtent:Eo,nodeOrigin:Qf,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function E0(e){let{setNodes:n,setEdges:t,setMinZoom:o,setMaxZoom:r,setTranslateExtent:i,setNodeExtent:s,reset:a,setDefaultNodesAndEdges:c}=ke(_0,De),u=Ie();(0,L.useEffect)(()=>(c(e.defaultNodes,e.defaultEdges),()=>{p.current=Cf,a()}),[]);let p=(0,L.useRef)(Cf);return(0,L.useEffect)(()=>{for(let m of Ef){let f=e[m],g=p.current[m];f!==g&&(typeof e[m]>"u"||(m==="nodes"?n(f):m==="edges"?t(f):m==="minZoom"?o(f):m==="maxZoom"?r(f):m==="translateExtent"?i(f):m==="nodeExtent"?s(f):m==="ariaLabelConfig"?u.setState({ariaLabelConfig:Vd(f)}):m==="fitView"?u.setState({fitViewQueued:f}):m==="fitViewOptions"?u.setState({fitViewOptions:f}):u.setState({[m]:f})))}p.current=e},Ef.map(m=>e[m])),null}function Mf(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function C0(e){let[n,t]=(0,L.useState)(e==="system"?null:e);return(0,L.useEffect)(()=>{if(e!=="system"){t(e);return}let o=Mf(),r=()=>t(o?.matches?"dark":"light");return r(),o?.addEventListener("change",r),()=>{o?.removeEventListener("change",r)}},[e]),n!==null?n:Mf()?.matches?"dark":"light"}var Tf=typeof document<"u"?document:null;function $r(e=null,n={target:Tf,actInsideInputWithModifier:!0}){let[t,o]=(0,L.useState)(!1),r=(0,L.useRef)(!1),i=(0,L.useRef)(new Set([])),[s,a]=(0,L.useMemo)(()=>{if(e!==null){let u=(Array.isArray(e)?e:[e]).filter(m=>typeof m=="string").map(m=>m.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),p=u.reduce((m,f)=>m.concat(...f),[]);return[u,p]}return[[],[]]},[e]);return(0,L.useEffect)(()=>{let c=n?.target??Tf,u=n?.actInsideInputWithModifier??!0;if(e!==null){let p=g=>{if(r.current=g.ctrlKey||g.metaKey||g.shiftKey||g.altKey,(!r.current||r.current&&!u)&&ql(g))return!1;let h=If(g.code,a);if(i.current.add(g[h]),Af(s,i.current,!1)){let w=g.composedPath?.()?.[0]||g.target,b=w?.nodeName==="BUTTON"||w?.nodeName==="A";n.preventDefault!==!1&&(r.current||!b)&&g.preventDefault(),o(!0)}},m=g=>{let y=If(g.code,a);Af(s,i.current,!0)?(o(!1),i.current.clear()):i.current.delete(g[y]),g.key==="Meta"&&i.current.clear(),r.current=!1},f=()=>{i.current.clear(),o(!1)};return c?.addEventListener("keydown",p),c?.addEventListener("keyup",m),window.addEventListener("blur",f),window.addEventListener("contextmenu",f),()=>{c?.removeEventListener("keydown",p),c?.removeEventListener("keyup",m),window.removeEventListener("blur",f),window.removeEventListener("contextmenu",f)}}},[e,o]),t}function Af(e,n,t){return e.filter(o=>t||o.length===n.size).some(o=>o.every(r=>n.has(r)))}function If(e,n){return n.includes(e)?"code":"key"}var M0=()=>{let e=Ie();return(0,L.useMemo)(()=>({zoomIn:async n=>{let{panZoom:t}=e.getState();return t?t.scaleBy(1.2,n):!1},zoomOut:async n=>{let{panZoom:t}=e.getState();return t?t.scaleBy(1/1.2,n):!1},zoomTo:async(n,t)=>{let{panZoom:o}=e.getState();return o?o.scaleTo(n,t):!1},getZoom:()=>e.getState().transform[2],setViewport:async(n,t)=>{let{transform:[o,r,i],panZoom:s}=e.getState();return s?(await s.setViewport({x:n.x??o,y:n.y??r,zoom:n.zoom??i},t),!0):!1},getViewport:()=>{let[n,t,o]=e.getState().transform;return{x:n,y:t,zoom:o}},setCenter:async(n,t,o)=>e.getState().setCenter(n,t,o),fitBounds:async(n,t)=>{let{width:o,height:r,minZoom:i,maxZoom:s,panZoom:a}=e.getState(),c=Pr(n,o,r,i,s,t?.padding??.1);return a?(await a.setViewport(c,{duration:t?.duration,ease:t?.ease,interpolate:t?.interpolate}),!0):!1},screenToFlowPosition:(n,t={})=>{let{transform:o,snapGrid:r,snapToGrid:i,domNode:s}=e.getState();if(!s)return n;let{x:a,y:c}=s.getBoundingClientRect(),u={x:n.x-a,y:n.y-c},p=t.snapGrid??r,m=t.snapToGrid??i;return Ao(u,o,m,p)},flowToScreenPosition:n=>{let{transform:t,domNode:o}=e.getState();if(!o)return n;let{x:r,y:i}=o.getBoundingClientRect(),s=Fn(n,t);return{x:s.x+r,y:s.y+i}}}),[])};function ep(e,n){let t=[],o=new Map,r=[];for(let i of e)if(i.type==="add"){r.push(i);continue}else if(i.type==="remove"||i.type==="replace")o.set(i.id,[i]);else{let s=o.get(i.id);s?s.push(i):o.set(i.id,[i])}for(let i of n){let s=o.get(i.id);if(!s){t.push(i);continue}if(s[0].type==="remove")continue;if(s[0].type==="replace"){t.push({...s[0].item});continue}let a={...i};for(let c of s)T0(c,a);t.push(a)}return r.length&&r.forEach(i=>{i.index!==void 0?t.splice(i.index,0,{...i.item}):t.push({...i.item})}),t}function T0(e,n){switch(e.type){case"select":{n.selected=e.selected;break}case"position":{typeof e.position<"u"&&(n.position=e.position),typeof e.dragging<"u"&&(n.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(n.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(n.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(n.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(n.resizing=e.resizing);break}}}function tp(e,n){return ep(e,n)}function np(e,n){return ep(e,n)}function qn(e,n){return{id:e,type:"select",selected:n}}function Oo(e,n=new Set){let t=[];for(let[o,r]of e){let i=n.has(o);!(r.selected===void 0&&!i)&&r.selected!==i&&t.push(qn(r.id,i))}return t}function Df({items:e=[],lookup:n}){let t=[],o=new Map(e.map(r=>[r.id,r]));for(let[r,i]of e.entries()){let s=n.get(i.id),a=s?.internals?.userNode??s;a!==void 0&&a!==i&&t.push({id:i.id,item:i,type:"replace"}),a===void 0&&t.push({item:i,type:"add",index:r})}for(let[r]of n)o.get(r)===void 0&&t.push({id:r,type:"remove"});return t}function Of(e){return{id:e.id,type:"remove"}}var A0=Vl("React Flow","https://reactflow.dev/");function rc(e,n,t={}){return jd(e,n,{...t,onError:t.onError??A0})}var Pf=e=>Dd(e),I0=e=>Ol(e);function op(e){return(0,L.forwardRef)(e)}var rp=typeof window<"u"?L.useLayoutEffect:L.useEffect;function Rf(e){let[n,t]=(0,L.useState)(BigInt(0)),[o]=(0,L.useState)(()=>D0(()=>t(r=>r+BigInt(1))));return rp(()=>{let r=o.get();r.length&&(e(r),o.reset())},[n]),o}function D0(e){let n=[];return{get:()=>n,reset:()=>{n=[]},push:t=>{n.push(t),e()}}}var ip=(0,L.createContext)(null);function O0({children:e}){let n=Ie(),t=(0,L.useCallback)(a=>{let{nodes:c=[],setNodes:u,hasDefaultNodes:p,onNodesChange:m,nodeLookup:f,fitViewQueued:g,onNodesChangeMiddlewareMap:y}=n.getState(),h=c;for(let b of a)h=typeof b=="function"?b(h):b;let w=Df({items:h,lookup:f});for(let b of y.values())w=b(w);p&&u(h),w.length>0?m?.(w):g&&window.requestAnimationFrame(()=>{let{fitViewQueued:b,nodes:N,setNodes:v}=n.getState();b&&v(N)})},[]),o=Rf(t),r=(0,L.useCallback)(a=>{let{edges:c=[],setEdges:u,hasDefaultEdges:p,onEdgesChange:m,edgeLookup:f}=n.getState(),g=c;for(let y of a)g=typeof y=="function"?y(g):y;p?u(g):m&&m(Df({items:g,lookup:f}))},[]),i=Rf(r),s=(0,L.useMemo)(()=>({nodeQueue:o,edgeQueue:i}),[]);return(0,H.jsx)(ip.Provider,{value:s,children:e})}function P0(){let e=(0,L.useContext)(ip);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var R0=e=>!!e.panZoom;function Lr(){let e=M0(),n=Ie(),t=P0(),o=ke(R0),r=(0,L.useMemo)(()=>{let i=m=>n.getState().nodeLookup.get(m),s=m=>{t.nodeQueue.push(m)},a=m=>{t.edgeQueue.push(m)},c=m=>{let{nodeLookup:f,nodeOrigin:g}=n.getState(),y=Pf(m)?m:f.get(m.id),h=y.parentId?Bl(y.position,y.measured,y.parentId,f,g):y.position,w={...y,position:h,width:y.measured?.width??y.width,height:y.measured?.height??y.height};return Mo(w,y.parentId?void 0:g)},u=(m,f,g={replace:!1})=>{s(y=>y.map(h=>{if(h.id===m){let w=typeof f=="function"?f(h):f;return g.replace&&Pf(w)?w:{...h,...w}}return h}))},p=(m,f,g={replace:!1})=>{a(y=>y.map(h=>{if(h.id===m){let w=typeof f=="function"?f(h):f;return g.replace&&I0(w)?w:{...h,...w}}return h}))};return{getNodes:()=>n.getState().nodes.map(m=>({...m})),getNode:m=>i(m)?.internals.userNode,getInternalNode:i,getEdges:()=>{let{edges:m=[]}=n.getState();return m.map(f=>({...f}))},getEdge:m=>n.getState().edgeLookup.get(m),setNodes:s,setEdges:a,addNodes:m=>{let f=Array.isArray(m)?m:[m];t.nodeQueue.push(g=>[...g,...f])},addEdges:m=>{let f=Array.isArray(m)?m:[m];t.edgeQueue.push(g=>[...g,...f])},toObject:()=>{let{nodes:m=[],edges:f=[],transform:g}=n.getState(),[y,h,w]=g;return{nodes:m.map(b=>({...b})),edges:f.map(b=>({...b})),viewport:{x:y,y:h,zoom:w}}},deleteElements:async({nodes:m=[],edges:f=[]})=>{let{nodes:g,edges:y,onNodesDelete:h,onEdgesDelete:w,triggerNodeChanges:b,triggerEdgeChanges:N,onDelete:v,onBeforeDelete:k}=n.getState(),{nodes:S,edges:E}=await Rd({nodesToRemove:m,edgesToRemove:f,nodes:g,edges:y,onBeforeDelete:k}),T=E.length>0,M=S.length>0;if(T){let O=E.map(Of);w?.(E),N(O)}if(M){let O=S.map(Of);h?.(S),b(O)}return(M||T)&&v?.({nodes:S,edges:E}),{deletedNodes:S,deletedEdges:E}},getIntersectingNodes:(m,f=!0,g)=>{let y=Hl(m),h=y?m:c(m),w=g!==void 0;if(!h)return[];let{nodeOrigin:b}=n.getState();return(g||n.getState().nodes).filter(N=>{let v=n.getState().nodeLookup.get(N.id);if(v&&!y&&(N.id===m.id||!v.internals.positionAbsolute))return!1;let k=Mo(w?N:v,b),S=Or(k,h);return f&&S>0||S>=k.width*k.height||S>=h.width*h.height})},isNodeIntersecting:(m,f,g=!0)=>{let h=Hl(m)?m:c(m);if(!h)return!1;let w=Or(h,f);return g&&w>0||w>=f.width*f.height||w>=h.width*h.height},updateNode:u,updateNodeData:(m,f,g={replace:!1})=>{u(m,y=>{let h=typeof f=="function"?f(y):f;return g.replace?{...y,data:h}:{...y,data:{...y.data,...h}}},g)},updateEdge:p,updateEdgeData:(m,f,g={replace:!1})=>{p(m,y=>{let h=typeof f=="function"?f(y):f;return g.replace?{...y,data:h}:{...y,data:{...y.data,...h}}},g)},getNodesBounds:m=>{let{nodeLookup:f,nodeOrigin:g}=n.getState();return Rl(m,{nodeLookup:f,nodeOrigin:g})},getHandleConnections:({type:m,id:f,nodeId:g})=>Array.from(n.getState().connectionLookup.get(`${g}-${m}${f?`-${f}`:""}`)?.values()??[]),getNodeConnections:({type:m,handleId:f,nodeId:g})=>Array.from(n.getState().connectionLookup.get(`${g}${m?f?`-${m}-${f}`:`-${m}`:""}`)?.values()??[]),fitView:async m=>{let f=n.getState().fitViewResolver??Hd();return n.setState({fitViewQueued:!0,fitViewOptions:m,fitViewResolver:f}),t.nodeQueue.push(g=>[...g]),f.promise}}},[]);return(0,L.useMemo)(()=>({...r,...e,viewportInitialized:o}),[o])}var $f=e=>e.selected,$0=typeof window<"u"?window:void 0;function L0({deleteKeyCode:e,multiSelectionKeyCode:n}){let t=Ie(),{deleteElements:o}=Lr(),r=$r(e,{actInsideInputWithModifier:!1}),i=$r(n,{target:$0});(0,L.useEffect)(()=>{if(r){let{edges:s,nodes:a}=t.getState();o({nodes:a.filter($f),edges:s.filter($f)}),t.setState({nodesSelectionActive:!1})}},[r]),(0,L.useEffect)(()=>{t.setState({multiSelectionActive:i})},[i])}function H0(e){let n=Ie();(0,L.useEffect)(()=>{let t=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let o=ks(e.current);(o.height===0||o.width===0)&&n.getState().onError?.("004",ct.error004()),n.setState({width:o.width||500,height:o.height||500})};if(e.current){t(),window.addEventListener("resize",t);let o=new ResizeObserver(()=>t());return o.observe(e.current),()=>{window.removeEventListener("resize",t),o.disconnect()}}},[])}var Ls={position:"absolute",width:"100%",height:"100%",top:0,left:0},V0=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function z0({onPaneContextMenu:e,zoomOnScroll:n=!0,zoomOnPinch:t=!0,panOnScroll:o=!1,panActivationKeyPressed:r,panOnScrollSpeed:i=.5,panOnScrollMode:s=sn.Free,zoomOnDoubleClick:a=!0,panOnDrag:c=!0,defaultViewport:u,translateExtent:p,minZoom:m,maxZoom:f,zoomActivationKeyCode:g,preventScrolling:y=!0,children:h,noWheelClassName:w,noPanClassName:b,onViewportChange:N,isControlledViewport:v,paneClickDistance:k,selectionOnDrag:S}){let E=Ie(),T=(0,L.useRef)(null),{userSelectionActive:M,lib:O,connectionInProgress:U}=ke(V0,De),V=$r(g),q=(0,L.useRef)();H0(T);let K=(0,L.useCallback)(_=>{N?.({x:_[0],y:_[1],zoom:_[2]}),v||E.setState({transform:_})},[N,v]);return(0,L.useEffect)(()=>{if(T.current){q.current=sf({domNode:T.current,minZoom:m,maxZoom:f,translateExtent:p,viewport:u,onDraggingChange:R=>E.setState(z=>z.paneDragging===R?z:{paneDragging:R}),onPanZoomStart:(R,z)=>{let{onViewportChangeStart:B,onMoveStart:Y}=E.getState();Y?.(R,z),B?.(z)},onPanZoom:(R,z)=>{let{onViewportChange:B,onMove:Y}=E.getState();Y?.(R,z),B?.(z)},onPanZoomEnd:(R,z)=>{let{onViewportChangeEnd:B,onMoveEnd:Y}=E.getState();Y?.(R,z),B?.(z)}});let{x:_,y:I,zoom:D}=q.current.getViewport();return E.setState({panZoom:q.current,transform:[_,I,D],domNode:T.current.closest(".react-flow")}),()=>{q.current?.destroy()}}},[]),(0,L.useEffect)(()=>{q.current?.update({onPaneContextMenu:e,zoomOnScroll:n,zoomOnPinch:t,panOnScroll:o,panActivationKeyPressed:r,panOnScrollSpeed:i,panOnScrollMode:s,zoomOnDoubleClick:a,panOnDrag:c,zoomActivationKeyPressed:V,preventScrolling:y,noPanClassName:b,userSelectionActive:M,noWheelClassName:w,lib:O,onTransformChange:K,connectionInProgress:U,selectionOnDrag:S,paneClickDistance:k})},[e,n,t,o,r,i,s,a,c,V,y,b,M,w,O,K,U,S,k]),(0,H.jsx)("div",{className:"react-flow__renderer",ref:T,style:Ls,children:h})}var B0=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function j0(){let{userSelectionActive:e,userSelectionRect:n}=ke(B0,De);return e&&n?(0,H.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:n.width,height:n.height,transform:`translate(${n.x}px, ${n.y}px)`}}):null}var tc=(e,n)=>t=>{t.target===n.current&&e?.(t)},F0=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function K0({isSelecting:e,selectionKeyPressed:n,selectionMode:t=Bn.Full,panOnDrag:o,autoPanOnSelection:r,paneClickDistance:i,selectionOnDrag:s,onSelectionStart:a,onSelectionEnd:c,onPaneClick:u,onPaneContextMenu:p,onPaneScroll:m,onPaneMouseEnter:f,onPaneMouseMove:g,onPaneMouseLeave:y,children:h}){let w=(0,L.useRef)(0),b=Ie(),{userSelectionActive:N,elementsSelectable:v,dragging:k,panBy:S,autoPanSpeed:E}=ke(F0,De),T=v&&(e||N),M=(0,L.useRef)(null),O=(0,L.useRef)(),U=(0,L.useRef)(new Set),V=(0,L.useRef)(new Set),q=(0,L.useRef)(!1),K=(0,L.useRef)(!1),_=(0,L.useRef)({x:0,y:0}),I=(0,L.useRef)(!1),D=F=>{if(K.current||q.current||b.getState().connection.inProgress){K.current=!1,q.current=!1;return}let{connectionClickStartHandle:Q,connection:ue,onClickConnectEnd:ae,resetSelectedElements:te}=b.getState();if(Q){let se=structuredClone(ue);delete se.inProgress,se.toPosition=se.toHandle?se.toHandle.position:null,ae?.(F.nativeEvent,se),b.setState({connectionClickStartHandle:null})}u?.(F),te(),b.setState({nodesSelectionActive:!1})},R=F=>{if(Array.isArray(o)&&o?.includes(2)){F.preventDefault();return}p?.(F)},z=m?F=>m(F):void 0,B=F=>{K.current&&(F.stopPropagation(),K.current=!1)},Y=F=>{if(F.pointerType==="touch"&&o!==!1&&!n)return;let{domNode:Q,transform:ue}=b.getState();if(O.current=Q?.getBoundingClientRect(),!O.current)return;let ae=F.target===M.current;if(!ae&&!!F.target.closest(".nokey")||!e||!(s&&ae||n)||F.button!==0||!F.isPrimary)return;F.target?.setPointerCapture?.(F.pointerId),K.current=!1;let{x:de,y:he}=mt(F.nativeEvent,O.current),xe=Ao({x:de,y:he},ue);b.setState({userSelectionRect:{width:0,height:0,startX:xe.x,startY:xe.y,x:de,y:he}}),ae||(F.stopPropagation(),F.preventDefault())};function J(F,Q){let{userSelectionRect:ue}=b.getState();if(!ue)return;let{transform:ae,nodeLookup:te,edgeLookup:se,connectionLookup:de,triggerNodeChanges:he,triggerEdgeChanges:xe,defaultEdgeOptions:Ve}=b.getState(),wt={x:ue.startX,y:ue.startY},{x:We,y:Ye}=Fn(wt,ae),nt={startX:wt.x,startY:wt.y,x:F<We?F:We,y:Q<Ye?Q:Ye,width:Math.abs(F-We),height:Math.abs(Q-Ye)},Sn=U.current,Fe=V.current;U.current=new Set(ys(te,nt,ae,t===Bn.Partial,!0).map(Je=>Je.id)),V.current=new Set;let yt=Ve?.selectable??!0;for(let Je of U.current){let st=de.get(Je);if(st)for(let{edgeId:ut}of st.values()){let Jt=se.get(ut);Jt&&(Jt.selectable??yt)&&V.current.add(ut)}}if(!jl(Sn,U.current)){let Je=Oo(te,U.current);he(Je)}if(!jl(Fe,V.current)){let Je=Oo(se,V.current);xe(Je)}b.setState({userSelectionRect:nt,userSelectionActive:!0,nodesSelectionActive:!1})}function G(){if(!r||!O.current)return;let[F,Q]=bs(_.current,O.current,E);S({x:F,y:Q}).then(ue=>{if(!K.current||!ue){w.current=requestAnimationFrame(G);return}let{x:ae,y:te}=_.current;J(ae,te),w.current=requestAnimationFrame(G)})}let ce=()=>{cancelAnimationFrame(w.current),w.current=0,I.current=!1};(0,L.useEffect)(()=>()=>ce(),[]);let ee=F=>{let{userSelectionRect:Q,transform:ue,resetSelectedElements:ae}=b.getState();if(!O.current||!Q)return;let{x:te,y:se}=mt(F.nativeEvent,O.current);_.current={x:te,y:se};let de=Fn({x:Q.startX,y:Q.startY},ue);if(!K.current){let he=n?0:i;if(Math.hypot(te-de.x,se-de.y)<=he)return;ae(),a?.(F)}K.current=!0,I.current||(G(),I.current=!0),J(te,se)},ie=F=>{if(!T){F.target===M.current&&b.getState().connection.inProgress&&(q.current=!0);return}F.button===0&&(F.target?.releasePointerCapture?.(F.pointerId),!N&&F.target===M.current&&b.getState().userSelectionRect&&D?.(F),b.setState({userSelectionActive:!1,userSelectionRect:null}),K.current&&(c?.(F),b.setState({nodesSelectionActive:U.current.size>0})),ce())},pe=F=>{F.target?.releasePointerCapture?.(F.pointerId),ce()},Z=o===!0||Array.isArray(o)&&o.includes(0);return(0,H.jsxs)("div",{className:Re(["react-flow__pane",{draggable:Z,dragging:k,selection:e}]),onClick:T?void 0:tc(D,M),onContextMenu:tc(R,M),onWheel:tc(z,M),onPointerEnter:T?void 0:f,onPointerMove:T?ee:g,onPointerUp:ie,onPointerCancel:T?pe:void 0,onPointerDownCapture:T?Y:void 0,onClickCapture:T?B:void 0,onPointerLeave:y,ref:M,style:Ls,children:[h,(0,H.jsx)(j0,{})]})}function oc({id:e,store:n,unselect:t=!1,nodeRef:o}){let{addSelectedNodes:r,unselectNodesAndEdges:i,multiSelectionActive:s,nodeLookup:a,onError:c}=n.getState(),u=a.get(e);if(!u){c?.("012",ct.error012(e));return}n.setState({nodesSelectionActive:!1}),u.selected?(t||u.selected&&s)&&(i({nodes:[u],edges:[]}),requestAnimationFrame(()=>o?.current?.blur())):r([e])}function sp({nodeRef:e,disabled:n=!1,noDragClassName:t,handleSelector:o,nodeId:r,isSelectable:i,nodeClickDistance:s}){let a=Ie(),[c,u]=(0,L.useState)(!1),p=(0,L.useRef)();return(0,L.useEffect)(()=>{if(!n)return p.current=Gd({getStoreItems:()=>a.getState(),onNodeMouseDown:m=>{oc({id:m,store:a,nodeRef:e})},onDragStart:()=>{u(!0)},onDragStop:()=>{u(!1)}}),()=>{p.current?.destroy(),p.current=void 0}},[n,a,e]),(0,L.useEffect)(()=>{n||!e.current||!p.current||p.current.update({noDragClassName:t,handleSelector:o,domNode:e.current,isSelectable:i,nodeId:r,nodeClickDistance:s})},[t,o,n,i,e,r,s]),c}var q0=e=>n=>n.selected&&(n.draggable||e&&typeof n.draggable>"u");function ap(){let e=Ie();return(0,L.useCallback)(t=>{let{nodeExtent:o,snapToGrid:r,snapGrid:i,nodesDraggable:s,onError:a,updateNodePositions:c,nodeLookup:u,nodeOrigin:p}=e.getState(),m=new Map,f=q0(s),g=r?i[0]:5,y=r?i[1]:5,h=t.direction.x*g*t.factor,w=t.direction.y*y*t.factor;for(let[,b]of u){if(!f(b))continue;let N={x:b.internals.positionAbsolute.x+h,y:b.internals.positionAbsolute.y+w};r&&(N=To(N,i));let{position:v,positionAbsolute:k}=$l({nodeId:b.id,nextPosition:N,nodeLookup:u,nodeExtent:o,nodeOrigin:p,onError:a});b.position=v,b.internals.positionAbsolute=k,m.set(b.id,b)}c(m)},[])}var ic=(0,L.createContext)(null),U0=ic.Provider;ic.Consumer;var lp=()=>(0,L.useContext)(ic),W0=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),cp=(0,L.createContext)(null);function Y0({children:e}){let n=ke(W0,De);return(0,H.jsx)(cp.Provider,{value:n,children:e})}function J0(){let e=(0,L.useContext)(cp);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var X0={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},G0=(e,n,t)=>o=>{let{connectionClickStartHandle:r,connectionMode:i,connection:s}=o,{fromHandle:a,toHandle:c,isValid:u}=s;if(!a&&!r)return X0;let p=c?.nodeId===e&&c?.id===n&&c?.type===t;return{connectingFrom:a?.nodeId===e&&a?.id===n&&a?.type===t,connectingTo:p,clickConnecting:r?.nodeId===e&&r?.id===n&&r?.type===t,isPossibleEndHandle:i===bn.Strict?a?.type!==t:e!==a?.nodeId||n!==a?.id,connectionInProcess:!!a,clickConnectionInProcess:!!r,valid:p&&u}};function Z0({type:e="source",position:n=oe.Top,isValidConnection:t,isConnectable:o=!0,isConnectableStart:r=!0,isConnectableEnd:i=!0,id:s,onConnect:a,children:c,className:u,onMouseDown:p,onTouchStart:m,...f},g){let y=s||null,h=e==="target",w=Ie(),b=lp(),{connectOnClick:N,noPanClassName:v,rfId:k}=J0(),{connectingFrom:S,connectingTo:E,clickConnecting:T,isPossibleEndHandle:M,connectionInProcess:O,clickConnectionInProcess:U,valid:V}=ke(G0(b,y,e),De);b||w.getState().onError?.("010",ct.error010());let q=I=>{let{defaultEdgeOptions:D,onConnect:R,hasDefaultEdges:z}=w.getState(),B={...D,...I};if(z){let{edges:Y,setEdges:J,onError:G}=w.getState();J(rc(B,Y,{onError:G}))}R?.(B),a?.(B)},K=I=>{if(!b)return;let D=Ul(I.nativeEvent);if(r&&(D&&I.button===0||!D)){let R=w.getState();Ts.onPointerDown(I.nativeEvent,{handleDomNode:I.currentTarget,autoPanOnConnect:R.autoPanOnConnect,connectionMode:R.connectionMode,connectionRadius:R.connectionRadius,domNode:R.domNode,nodeLookup:R.nodeLookup,lib:R.lib,isTarget:h,handleId:y,nodeId:b,flowId:R.rfId,panBy:R.panBy,cancelConnection:R.cancelConnection,onConnectStart:R.onConnectStart,onConnectEnd:(...z)=>w.getState().onConnectEnd?.(...z),updateConnection:R.updateConnection,onConnect:q,isValidConnection:t||((...z)=>w.getState().isValidConnection?.(...z)??!0),getTransform:()=>w.getState().transform,getFromHandle:()=>w.getState().connection.fromHandle,autoPanSpeed:R.autoPanSpeed,dragThreshold:R.connectionDragThreshold})}D?p?.(I):m?.(I)},_=I=>{let{onClickConnectStart:D,onClickConnectEnd:R,connectionClickStartHandle:z,connectionMode:B,isValidConnection:Y,lib:J,rfId:G,nodeLookup:ce,connection:ee}=w.getState();if(!b||!z&&!r)return;if(!z){D?.(I.nativeEvent,{nodeId:b,handleId:y,handleType:e}),w.setState({connectionClickStartHandle:{nodeId:b,type:e,id:y}});return}let ie=Kl(I.target),pe=t||Y,{connection:Z,isValid:F}=Ts.isValid(I.nativeEvent,{handle:{nodeId:b,id:y,type:e},connectionMode:B,fromNodeId:z.nodeId,fromHandleId:z.id||null,fromType:z.type,isValidConnection:pe,flowId:G,doc:ie,lib:J,nodeLookup:ce});F&&Z&&q(Z);let Q=structuredClone(ee);delete Q.inProgress,Q.toPosition=Q.toHandle?Q.toHandle.position:null,R?.(I,Q),w.setState({connectionClickStartHandle:null})};return(0,H.jsx)("div",{"data-handleid":y,"data-nodeid":b,"data-handlepos":n,"data-id":`${k}-${b}-${y}-${e}`,className:Re(["react-flow__handle",`react-flow__handle-${n}`,"nodrag",v,u,{source:!h,target:h,connectable:o,connectablestart:r,connectableend:i,clickconnecting:T,connectingfrom:S,connectingto:E,valid:V,connectionindicator:o&&(!O||M)&&(O||U?i:r)}]),onMouseDown:K,onTouchStart:K,onClick:N?_:void 0,ref:g,...f,children:c})}var Yt=(0,L.memo)(op(Z0));function Q0({data:e,isConnectable:n,sourcePosition:t=oe.Bottom}){return(0,H.jsxs)(H.Fragment,{children:[e?.label,(0,H.jsx)(Yt,{type:"source",position:t,isConnectable:n})]})}function ev({data:e,isConnectable:n,targetPosition:t=oe.Top,sourcePosition:o=oe.Bottom}){return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(Yt,{type:"target",position:t,isConnectable:n}),e?.label,(0,H.jsx)(Yt,{type:"source",position:o,isConnectable:n})]})}function tv(){return null}function nv({data:e,isConnectable:n,targetPosition:t=oe.Top}){return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(Yt,{type:"target",position:t,isConnectable:n}),e?.label]})}var Ps={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},Lf={input:Q0,default:ev,output:nv,group:tv};function ov(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var rv=e=>{let{width:n,height:t,x:o,y:r}=Co(e.nodeLookup,{filter:i=>!!i.selected});return{width:pt(n)?n:null,height:pt(t)?t:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${o}px,${r}px)`}};function iv({onSelectionContextMenu:e,noPanClassName:n,disableKeyboardA11y:t}){let o=Ie(),{width:r,height:i,transformString:s,userSelectionActive:a}=ke(rv,De),c=ap(),u=(0,L.useRef)(null);(0,L.useEffect)(()=>{t||u.current?.focus({preventScroll:!0})},[t]);let p=!a&&r!==null&&i!==null;if(sp({nodeRef:u,disabled:!p}),!p)return null;let m=e?g=>{let y=o.getState().nodes.filter(h=>h.selected);e(g,y)}:void 0,f=g=>{Object.prototype.hasOwnProperty.call(Ps,g.key)&&(g.preventDefault(),c({direction:Ps[g.key],factor:g.shiftKey?4:1}))};return(0,H.jsx)("div",{className:Re(["react-flow__nodesselection","react-flow__container",n]),style:{transform:s},children:(0,H.jsx)("div",{ref:u,className:"react-flow__nodesselection-rect",onContextMenu:m,tabIndex:t?void 0:-1,onKeyDown:t?void 0:f,style:{width:r,height:i}})})}var Hf=typeof window<"u"?window:void 0,sv=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function up({children:e,onPaneClick:n,onPaneMouseEnter:t,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,paneClickDistance:a,deleteKeyCode:c,selectionKeyCode:u,selectionOnDrag:p,selectionMode:m,onSelectionStart:f,onSelectionEnd:g,multiSelectionKeyCode:y,panActivationKeyCode:h,zoomActivationKeyCode:w,elementsSelectable:b,zoomOnScroll:N,zoomOnPinch:v,panOnScroll:k,panOnScrollSpeed:S,panOnScrollMode:E,zoomOnDoubleClick:T,panOnDrag:M,autoPanOnSelection:O,defaultViewport:U,translateExtent:V,minZoom:q,maxZoom:K,preventScrolling:_,onSelectionContextMenu:I,noWheelClassName:D,noPanClassName:R,disableKeyboardA11y:z,onViewportChange:B,isControlledViewport:Y}){let{nodesSelectionActive:J,userSelectionActive:G}=ke(sv,De),ce=$r(u,{target:Hf}),ee=$r(h,{target:Hf}),ie=ee||M,pe=ee||k,Z=p&&ie!==!0,F=ce||G||Z;return L0({deleteKeyCode:c,multiSelectionKeyCode:y}),(0,H.jsx)(z0,{onPaneContextMenu:i,elementsSelectable:b,zoomOnScroll:N,zoomOnPinch:v,panOnScroll:pe,panActivationKeyPressed:ee,panOnScrollSpeed:S,panOnScrollMode:E,zoomOnDoubleClick:T,panOnDrag:!ce&&ie,defaultViewport:U,translateExtent:V,minZoom:q,maxZoom:K,zoomActivationKeyCode:w,preventScrolling:_,noWheelClassName:D,noPanClassName:R,onViewportChange:B,isControlledViewport:Y,paneClickDistance:a,selectionOnDrag:Z,children:(0,H.jsxs)(K0,{onSelectionStart:f,onSelectionEnd:g,onPaneClick:n,onPaneMouseEnter:t,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,panOnDrag:ie,autoPanOnSelection:O,isSelecting:!!F,selectionMode:m,selectionKeyPressed:ce,paneClickDistance:a,selectionOnDrag:Z,children:[e,J&&(0,H.jsx)(iv,{onSelectionContextMenu:I,noPanClassName:R,disableKeyboardA11y:z})]})})}up.displayName="FlowRenderer";var av=(0,L.memo)(up),lv=e=>n=>e?ys(n.nodeLookup,{x:0,y:0,width:n.width,height:n.height},n.transform,!0).map(t=>t.id):Array.from(n.nodeLookup.keys());function cv(e){return ke((0,L.useCallback)(lv(e),[e]),De)}var uv=e=>e.updateNodeInternals;function dv(){let e=ke(uv),[n]=(0,L.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(t=>{let o=new Map;t.forEach(r=>{let i=r.target.getAttribute("data-id");o.set(i,{id:i,nodeElement:r.target,force:!0})}),e(o)}));return(0,L.useEffect)(()=>()=>{n?.disconnect()},[n]),n}function fv({node:e,nodeType:n,hasDimensions:t,resizeObserver:o}){let r=Ie(),i=(0,L.useRef)(null),s=(0,L.useRef)(null),a=(0,L.useRef)(e.sourcePosition),c=(0,L.useRef)(e.targetPosition),u=(0,L.useRef)(n),p=t&&!!e.internals.handleBounds;return(0,L.useEffect)(()=>{i.current&&!e.hidden&&(!p||s.current!==i.current)&&(s.current&&o?.unobserve(s.current),o?.observe(i.current),s.current=i.current)},[p,e.hidden]),(0,L.useEffect)(()=>()=>{s.current&&(o?.unobserve(s.current),s.current=null)},[]),(0,L.useEffect)(()=>{if(i.current){let m=u.current!==n,f=a.current!==e.sourcePosition,g=c.current!==e.targetPosition;(m||f||g)&&(u.current=n,a.current=e.sourcePosition,c.current=e.targetPosition,r.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:i.current,force:!0}]])))}},[e.id,n,e.sourcePosition,e.targetPosition]),i}function pv({id:e,onClick:n,onMouseEnter:t,onMouseMove:o,onMouseLeave:r,onContextMenu:i,onDoubleClick:s,nodesDraggable:a,elementsSelectable:c,nodesConnectable:u,nodesFocusable:p,resizeObserver:m,noDragClassName:f,noPanClassName:g,disableKeyboardA11y:y,rfId:h,nodeTypes:w,nodeClickDistance:b,onError:N}){let{node:v,internals:k,isParent:S}=ke(F=>{let Q=F.nodeLookup.get(e),ue=F.parentLookup.has(e);return{node:Q,internals:Q.internals,isParent:ue}},De),E=v.type||"default",T=w?.[E]||Lf[E];T===void 0&&(N?.("003",ct.error003(E)),E="default",T=w?.default||Lf.default);let M=!!(v.draggable||a&&typeof v.draggable>"u"),O=!!(v.selectable||c&&typeof v.selectable>"u"),U=!!(v.connectable||u&&typeof v.connectable>"u"),V=!!(v.focusable||p&&typeof v.focusable>"u"),q=Ie(),K=zl(v),_=fv({node:v,nodeType:E,hasDimensions:K,resizeObserver:m}),I=sp({nodeRef:_,disabled:v.hidden||!M,noDragClassName:f,handleSelector:v.dragHandle,nodeId:e,isSelectable:O,nodeClickDistance:b}),D=ap();if(v.hidden)return null;let R=ht(v),z=ov(v),B=O||M||n||t||o||r,Y=t?F=>t(F,{...k.userNode}):void 0,J=o?F=>o(F,{...k.userNode}):void 0,G=r?F=>r(F,{...k.userNode}):void 0,ce=i?F=>i(F,{...k.userNode}):void 0,ee=s?F=>s(F,{...k.userNode}):void 0,ie=F=>{let{selectNodesOnDrag:Q,nodeDragThreshold:ue}=q.getState();O&&(!Q||!M||ue>0)&&oc({id:e,store:q,nodeRef:_}),n&&n(F,{...k.userNode})},pe=F=>{if(!(ql(F.nativeEvent)||y)){if(Al.includes(F.key)&&O){let Q=F.key==="Escape";oc({id:e,store:q,unselect:Q,nodeRef:_})}else if(M&&v.selected&&Object.prototype.hasOwnProperty.call(Ps,F.key)){F.preventDefault();let{ariaLabelConfig:Q}=q.getState();q.setState({ariaLiveMessage:Q["node.a11yDescription.ariaLiveMessage"]({direction:F.key.replace("Arrow","").toLowerCase(),x:~~k.positionAbsolute.x,y:~~k.positionAbsolute.y})}),D({direction:Ps[F.key],factor:F.shiftKey?4:1})}}},Z=()=>{if(y||!_.current?.matches(":focus-visible"))return;let{transform:F,width:Q,height:ue,autoPanOnNodeFocus:ae,setCenter:te}=q.getState();if(!ae)return;ys(new Map([[e,v]]),{x:0,y:0,width:Q,height:ue},F,!0).length>0||te(v.position.x+R.width/2,v.position.y+R.height/2,{zoom:F[2]})};return(0,H.jsx)("div",{className:Re(["react-flow__node",`react-flow__node-${E}`,{[g]:M},v.className,{selected:v.selected,selectable:O,parent:S,draggable:M,dragging:I}]),ref:_,style:{zIndex:k.z,transform:`translate(${k.positionAbsolute.x}px,${k.positionAbsolute.y}px)`,pointerEvents:B?"all":"none",visibility:K?"visible":"hidden",...v.style,...z},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:Y,onMouseMove:J,onMouseLeave:G,onContextMenu:ce,onClick:ie,onDoubleClick:ee,onKeyDown:V?pe:void 0,tabIndex:V?0:void 0,onFocus:V?Z:void 0,role:v.ariaRole??(V?"group":void 0),"aria-roledescription":"node","aria-describedby":y?void 0:`${Gf}-${h}`,"aria-label":v.ariaLabel,...v.domAttributes,children:(0,H.jsx)(U0,{value:e,children:(0,H.jsx)(T,{id:e,data:v.data,type:E,positionAbsoluteX:k.positionAbsolute.x,positionAbsoluteY:k.positionAbsolute.y,selected:v.selected??!1,selectable:O,draggable:M,deletable:v.deletable??!0,isConnectable:U,sourcePosition:v.sourcePosition,targetPosition:v.targetPosition,dragging:I,dragHandle:v.dragHandle,zIndex:k.z,parentId:v.parentId,...R})})})}var mv=(0,L.memo)(pv),hv=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function dp(e){let{nodesConnectable:n,nodesFocusable:t,elementsSelectable:o,onError:r}=ke(hv,De),i=cv(e.onlyRenderVisibleElements),s=dv();return(0,H.jsx)("div",{className:"react-flow__nodes",style:Ls,children:i.map(a=>(0,H.jsx)(mv,{id:a,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:s,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:n,nodesFocusable:t,elementsSelectable:o,nodeClickDistance:e.nodeClickDistance,onError:r},a))})}dp.displayName="NodeRenderer";var gv=(0,L.memo)(dp);function wv(e){return ke((0,L.useCallback)(t=>{if(!e)return t.edges.map(r=>r.id);let o=[];if(t.width&&t.height)for(let r of t.edges){let i=t.nodeLookup.get(r.source),s=t.nodeLookup.get(r.target);i&&s&&Bd({sourceNode:i,targetNode:s,width:t.width,height:t.height,transform:t.transform})&&o.push(r.id)}return o},[e]),De)}var yv=({color:e="none",strokeWidth:n=1})=>{let t={strokeWidth:n,...e&&{stroke:e}};return(0,H.jsx)("polyline",{className:"arrow",style:t,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},bv=({color:e="none",strokeWidth:n=1})=>{let t={strokeWidth:n,...e&&{stroke:e,fill:e}};return(0,H.jsx)("polyline",{className:"arrowclosed",style:t,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},Vf={[No.Arrow]:yv,[No.ArrowClosed]:bv};function vv(e){let n=Ie();return(0,L.useMemo)(()=>Object.prototype.hasOwnProperty.call(Vf,e)?Vf[e]:(n.getState().onError?.("009",ct.error009(e)),null),[e])}var xv=({id:e,type:n,color:t,width:o=12.5,height:r=12.5,markerUnits:i="strokeWidth",strokeWidth:s,orient:a="auto-start-reverse"})=>{let c=vv(n);return c?(0,H.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${o}`,markerHeight:`${r}`,viewBox:"-10 -10 20 20",markerUnits:i,orient:a,refX:"0",refY:"0",children:(0,H.jsx)(c,{color:t,strokeWidth:s})}):null},fp=({defaultColor:e,rfId:n})=>{let t=ke(i=>i.edges),o=ke(i=>i.defaultEdgeOptions),r=(0,L.useMemo)(()=>Kd(t,{id:n,defaultColor:e,defaultMarkerStart:o?.markerStart,defaultMarkerEnd:o?.markerEnd}),[t,o,n,e]);return r.length?(0,H.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,H.jsx)("defs",{children:r.map(i=>(0,H.jsx)(xv,{id:i.id,type:i.type,color:i.color,width:i.width,height:i.height,markerUnits:i.markerUnits,strokeWidth:i.strokeWidth,orient:i.orient},i.id))})}):null};fp.displayName="MarkerDefinitions";var kv=(0,L.memo)(fp);function pp({x:e,y:n,label:t,labelStyle:o,labelShowBg:r=!0,labelBgStyle:i,labelBgPadding:s=[2,4],labelBgBorderRadius:a=2,children:c,className:u,...p}){let[m,f]=(0,L.useState)({x:1,y:0,width:0,height:0}),g=Re(["react-flow__edge-textwrapper",u]),y=(0,L.useRef)(null);return(0,L.useEffect)(()=>{if(y.current){let h=y.current.getBBox();f({x:h.x,y:h.y,width:h.width,height:h.height})}},[t]),t?(0,H.jsxs)("g",{transform:`translate(${e-m.width/2} ${n-m.height/2})`,className:g,visibility:m.width?"visible":"hidden",...p,children:[r&&(0,H.jsx)("rect",{width:m.width+2*s[0],x:-s[0],y:-s[1],height:m.height+2*s[1],className:"react-flow__edge-textbg",style:i,rx:a,ry:a}),(0,H.jsx)("text",{className:"react-flow__edge-text",y:m.height/2,dy:"0.3em",ref:y,style:o,children:t}),c]}):null}pp.displayName="EdgeText";var Sv=(0,L.memo)(pp);function Hs({path:e,labelX:n,labelY:t,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:c,interactionWidth:u=20,...p}){return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)("path",{...p,d:e,fill:"none",className:Re(["react-flow__edge-path",p.className])}),u?(0,H.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:u,className:"react-flow__edge-interaction"}):null,o&&pt(n)&&pt(t)?(0,H.jsx)(Sv,{x:n,y:t,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:c}):null]})}function zf({pos:e,x1:n,y1:t,x2:o,y2:r}){return e===oe.Left||e===oe.Right?[.5*(n+o),t]:[n,.5*(t+r)]}function mp({sourceX:e,sourceY:n,sourcePosition:t=oe.Bottom,targetX:o,targetY:r,targetPosition:i=oe.Top}){let[s,a]=zf({pos:t,x1:e,y1:n,x2:o,y2:r}),[c,u]=zf({pos:i,x1:o,y1:r,x2:e,y2:n}),[p,m,f,g]=Ss({sourceX:e,sourceY:n,targetX:o,targetY:r,sourceControlX:s,sourceControlY:a,targetControlX:c,targetControlY:u});return[`M${e},${n} C${s},${a} ${c},${u} ${o},${r}`,p,m,f,g]}function hp(e){return(0,L.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,sourcePosition:s,targetPosition:a,label:c,labelStyle:u,labelShowBg:p,labelBgStyle:m,labelBgPadding:f,labelBgBorderRadius:g,style:y,markerEnd:h,markerStart:w,interactionWidth:b})=>{let[N,v,k]=mp({sourceX:t,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a}),S=e.isInternal?void 0:n;return(0,H.jsx)(Hs,{id:S,path:N,labelX:v,labelY:k,label:c,labelStyle:u,labelShowBg:p,labelBgStyle:m,labelBgPadding:f,labelBgBorderRadius:g,style:y,markerEnd:h,markerStart:w,interactionWidth:b})})}var Nv=hp({isInternal:!1}),gp=hp({isInternal:!0});Nv.displayName="SimpleBezierEdge";gp.displayName="SimpleBezierEdgeInternal";function wp(e){return(0,L.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:c,labelBgStyle:u,labelBgPadding:p,labelBgBorderRadius:m,style:f,sourcePosition:g=oe.Bottom,targetPosition:y=oe.Top,markerEnd:h,markerStart:w,pathOptions:b,interactionWidth:N})=>{let[v,k,S]=Rr({sourceX:t,sourceY:o,sourcePosition:g,targetX:r,targetY:i,targetPosition:y,borderRadius:b?.borderRadius,offset:b?.offset,stepPosition:b?.stepPosition}),E=e.isInternal?void 0:n;return(0,H.jsx)(Hs,{id:E,path:v,labelX:k,labelY:S,label:s,labelStyle:a,labelShowBg:c,labelBgStyle:u,labelBgPadding:p,labelBgBorderRadius:m,style:f,markerEnd:h,markerStart:w,interactionWidth:N})})}var yp=wp({isInternal:!1}),bp=wp({isInternal:!0});yp.displayName="SmoothStepEdge";bp.displayName="SmoothStepEdgeInternal";function vp(e){return(0,L.memo)(({id:n,...t})=>{let o=e.isInternal?void 0:n;return(0,H.jsx)(yp,{...t,id:o,pathOptions:(0,L.useMemo)(()=>({borderRadius:0,offset:t.pathOptions?.offset}),[t.pathOptions?.offset])})})}var _v=vp({isInternal:!1}),xp=vp({isInternal:!0});_v.displayName="StepEdge";xp.displayName="StepEdgeInternal";function kp(e){return(0,L.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:c,labelBgStyle:u,labelBgPadding:p,labelBgBorderRadius:m,style:f,markerEnd:g,markerStart:y,interactionWidth:h})=>{let[w,b,N]=_s({sourceX:t,sourceY:o,targetX:r,targetY:i}),v=e.isInternal?void 0:n;return(0,H.jsx)(Hs,{id:v,path:w,labelX:b,labelY:N,label:s,labelStyle:a,labelShowBg:c,labelBgStyle:u,labelBgPadding:p,labelBgBorderRadius:m,style:f,markerEnd:g,markerStart:y,interactionWidth:h})})}var Ev=kp({isInternal:!1}),Sp=kp({isInternal:!0});Ev.displayName="StraightEdge";Sp.displayName="StraightEdgeInternal";function Np(e){return(0,L.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,sourcePosition:s=oe.Bottom,targetPosition:a=oe.Top,label:c,labelStyle:u,labelShowBg:p,labelBgStyle:m,labelBgPadding:f,labelBgBorderRadius:g,style:y,markerEnd:h,markerStart:w,pathOptions:b,interactionWidth:N})=>{let[v,k,S]=Ns({sourceX:t,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a,curvature:b?.curvature}),E=e.isInternal?void 0:n;return(0,H.jsx)(Hs,{id:E,path:v,labelX:k,labelY:S,label:c,labelStyle:u,labelShowBg:p,labelBgStyle:m,labelBgPadding:f,labelBgBorderRadius:g,style:y,markerEnd:h,markerStart:w,interactionWidth:N})})}var Cv=Np({isInternal:!1}),_p=Np({isInternal:!0});Cv.displayName="BezierEdge";_p.displayName="BezierEdgeInternal";var Bf={default:_p,straight:Sp,step:xp,smoothstep:bp,simplebezier:gp},jf={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},Mv=(e,n,t)=>t===oe.Left?e-n:t===oe.Right?e+n:e,Tv=(e,n,t)=>t===oe.Top?e-n:t===oe.Bottom?e+n:e,Ff="react-flow__edgeupdater";function Kf({position:e,centerX:n,centerY:t,radius:o=10,onMouseDown:r,onMouseEnter:i,onMouseOut:s,type:a}){return(0,H.jsx)("circle",{onMouseDown:r,onMouseEnter:i,onMouseOut:s,className:Re([Ff,`${Ff}-${a}`]),cx:Mv(n,o,e),cy:Tv(t,o,e),r:o,stroke:"transparent",fill:"transparent"})}function Av({isReconnectable:e,reconnectRadius:n,edge:t,sourceX:o,sourceY:r,targetX:i,targetY:s,sourcePosition:a,targetPosition:c,onReconnect:u,onReconnectStart:p,onReconnectEnd:m,setReconnecting:f,setUpdateHover:g}){let y=Ie(),h=(k,S)=>{if(k.button!==0)return;let{autoPanOnConnect:E,domNode:T,connectionMode:M,connectionRadius:O,lib:U,onConnectStart:V,cancelConnection:q,nodeLookup:K,rfId:_,panBy:I,updateConnection:D}=y.getState(),R=S.type==="target",z=(J,G)=>{f(!1),m?.(J,t,S.type,G)},B=J=>u?.(t,J),Y=(J,G)=>{f(!0),p?.(k,t,S.type),V?.(J,G)};Ts.onPointerDown(k.nativeEvent,{autoPanOnConnect:E,connectionMode:M,connectionRadius:O,domNode:T,handleId:S.id,nodeId:S.nodeId,nodeLookup:K,isTarget:R,edgeUpdaterType:S.type,lib:U,flowId:_,cancelConnection:q,panBy:I,isValidConnection:(...J)=>y.getState().isValidConnection?.(...J)??!0,onConnect:B,onConnectStart:Y,onConnectEnd:(...J)=>y.getState().onConnectEnd?.(...J),onReconnectEnd:z,updateConnection:D,getTransform:()=>y.getState().transform,getFromHandle:()=>y.getState().connection.fromHandle,dragThreshold:y.getState().connectionDragThreshold,handleDomNode:k.currentTarget})},w=k=>h(k,{nodeId:t.target,id:t.targetHandle??null,type:"target"}),b=k=>h(k,{nodeId:t.source,id:t.sourceHandle??null,type:"source"}),N=()=>g(!0),v=()=>g(!1);return(0,H.jsxs)(H.Fragment,{children:[(e===!0||e==="source")&&(0,H.jsx)(Kf,{position:a,centerX:o,centerY:r,radius:n,onMouseDown:w,onMouseEnter:N,onMouseOut:v,type:"source"}),(e===!0||e==="target")&&(0,H.jsx)(Kf,{position:c,centerX:i,centerY:s,radius:n,onMouseDown:b,onMouseEnter:N,onMouseOut:v,type:"target"})]})}function Iv({id:e,edgesFocusable:n,edgesReconnectable:t,elementsSelectable:o,onClick:r,onDoubleClick:i,onContextMenu:s,onMouseEnter:a,onMouseMove:c,onMouseLeave:u,reconnectRadius:p,onReconnect:m,onReconnectStart:f,onReconnectEnd:g,rfId:y,edgeTypes:h,noPanClassName:w,onError:b,disableKeyboardA11y:N}){let v=ke(te=>te.edgeLookup.get(e)),k=ke(te=>te.defaultEdgeOptions);v=k?{...k,...v}:v;let S=v.type||"default",E=h?.[S]||Bf[S];E===void 0&&(b?.("011",ct.error011(S)),S="default",E=h?.default||Bf.default);let T=!!(v.focusable||n&&typeof v.focusable>"u"),M=typeof m<"u"&&(v.reconnectable||t&&typeof v.reconnectable>"u"),O=!!(v.selectable||o&&typeof v.selectable>"u"),U=(0,L.useRef)(null),[V,q]=(0,L.useState)(!1),[K,_]=(0,L.useState)(!1),I=Ie(),{zIndex:D=v.zIndex,sourceX:R,sourceY:z,targetX:B,targetY:Y,sourcePosition:J,targetPosition:G}=ke((0,L.useCallback)(te=>{let se=te.nodeLookup.get(v.source),de=te.nodeLookup.get(v.target);if(!se||!de)return jf;let he=Fd({id:e,sourceNode:se,targetNode:de,sourceHandle:v.sourceHandle||null,targetHandle:v.targetHandle||null,connectionMode:te.connectionMode,onError:b}),xe=zd({selected:v.selected,zIndex:v.zIndex,sourceNode:se,targetNode:de,elevateOnSelect:te.elevateEdgesOnSelect,zIndexMode:te.zIndexMode});return{...he||jf,zIndex:xe}},[v.source,v.target,v.sourceHandle,v.targetHandle,v.selected,v.zIndex,b]),De),ce=(0,L.useMemo)(()=>v.markerStart?`url('#${Es(v.markerStart,y)}')`:void 0,[v.markerStart,y]),ee=(0,L.useMemo)(()=>v.markerEnd?`url('#${Es(v.markerEnd,y)}')`:void 0,[v.markerEnd,y]);if(v.hidden||R===null||z===null||B===null||Y===null)return null;let ie=te=>{let{addSelectedEdges:se,unselectNodesAndEdges:de,multiSelectionActive:he}=I.getState();O&&(I.setState({nodesSelectionActive:!1}),v.selected&&he?(de({nodes:[],edges:[v]}),U.current?.blur()):se([e])),r&&r(te,v)},pe=i?te=>{i(te,{...v})}:void 0,Z=s?te=>{s(te,{...v})}:void 0,F=a?te=>{a(te,{...v})}:void 0,Q=c?te=>{c(te,{...v})}:void 0,ue=u?te=>{u(te,{...v})}:void 0,ae=te=>{if(!N&&Al.includes(te.key)&&O){let{unselectNodesAndEdges:se,addSelectedEdges:de}=I.getState();te.key==="Escape"?(U.current?.blur(),se({edges:[v]})):de([e])}};return(0,H.jsx)("svg",{style:{zIndex:D},children:(0,H.jsxs)("g",{className:Re(["react-flow__edge",`react-flow__edge-${S}`,v.className,w,{selected:v.selected,animated:v.animated,inactive:!O&&!r,updating:V,selectable:O}]),onClick:ie,onDoubleClick:pe,onContextMenu:Z,onMouseEnter:F,onMouseMove:Q,onMouseLeave:ue,onKeyDown:T?ae:void 0,tabIndex:T?0:void 0,role:v.ariaRole??(T?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":v.ariaLabel===null?void 0:v.ariaLabel||`Edge from ${v.source} to ${v.target}`,"aria-describedby":T?`${Zf}-${y}`:void 0,ref:U,...v.domAttributes,children:[!K&&(0,H.jsx)(E,{id:e,source:v.source,target:v.target,type:v.type,selected:v.selected,animated:v.animated,selectable:O,deletable:v.deletable??!0,label:v.label,labelStyle:v.labelStyle,labelShowBg:v.labelShowBg,labelBgStyle:v.labelBgStyle,labelBgPadding:v.labelBgPadding,labelBgBorderRadius:v.labelBgBorderRadius,sourceX:R,sourceY:z,targetX:B,targetY:Y,sourcePosition:J,targetPosition:G,data:v.data,style:v.style,sourceHandleId:v.sourceHandle,targetHandleId:v.targetHandle,markerStart:ce,markerEnd:ee,pathOptions:"pathOptions"in v?v.pathOptions:void 0,interactionWidth:v.interactionWidth}),M&&(0,H.jsx)(Av,{edge:v,isReconnectable:M,reconnectRadius:p,onReconnect:m,onReconnectStart:f,onReconnectEnd:g,sourceX:R,sourceY:z,targetX:B,targetY:Y,sourcePosition:J,targetPosition:G,setUpdateHover:q,setReconnecting:_})]})})}var Dv=(0,L.memo)(Iv),Ov=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function Ep({defaultMarkerColor:e,onlyRenderVisibleElements:n,rfId:t,edgeTypes:o,noPanClassName:r,onReconnect:i,onEdgeContextMenu:s,onEdgeMouseEnter:a,onEdgeMouseMove:c,onEdgeMouseLeave:u,onEdgeClick:p,reconnectRadius:m,onEdgeDoubleClick:f,onReconnectStart:g,onReconnectEnd:y,disableKeyboardA11y:h}){let{edgesFocusable:w,edgesReconnectable:b,elementsSelectable:N,onError:v}=ke(Ov,De),k=wv(n);return(0,H.jsxs)("div",{className:"react-flow__edges",children:[(0,H.jsx)(kv,{defaultColor:e,rfId:t}),k.map(S=>(0,H.jsx)(Dv,{id:S,edgesFocusable:w,edgesReconnectable:b,elementsSelectable:N,noPanClassName:r,onReconnect:i,onContextMenu:s,onMouseEnter:a,onMouseMove:c,onMouseLeave:u,onClick:p,reconnectRadius:m,onDoubleClick:f,onReconnectStart:g,onReconnectEnd:y,rfId:t,onError:v,edgeTypes:o,disableKeyboardA11y:h},S))]})}Ep.displayName="EdgeRenderer";var Pv=(0,L.memo)(Ep),qf=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function Rv({children:e}){let n=Ie(),t=(0,L.useRef)(null),[o]=(0,L.useState)(()=>n.getState().transform);return rp(()=>{let r=null,i=()=>{let s=n.getState().transform;r&&s[0]===r[0]&&s[1]===r[1]&&s[2]===r[2]||(r=s,t.current&&(t.current.style.transform=qf(s)))};return i(),n.subscribe(i)},[n]),(0,H.jsx)("div",{ref:t,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:qf(o)},children:e})}function $v(e){let n=Lr(),t=(0,L.useRef)(!1);(0,L.useEffect)(()=>{!t.current&&n.viewportInitialized&&e&&(setTimeout(()=>e(n),1),t.current=!0)},[e,n.viewportInitialized])}var Lv=e=>e.panZoom?.syncViewport;function Hv(e){let n=ke(Lv),t=Ie();return(0,L.useEffect)(()=>{e&&(n?.(e),t.setState({transform:[e.x,e.y,e.zoom]}))},[e,n]),null}function Uf(e){return e.connection.inProgress?{...e.connection,to:Ao(e.connection.to,e.transform)}:{...e.connection}}function Vv(e){return e?t=>{let o=Uf(t);return e(o)}:Uf}function zv(e){let n=Vv(e);return ke(n,De)}var Bv=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function jv({containerStyle:e,style:n,type:t,component:o}){let{nodesConnectable:r,width:i,height:s,isValid:a,inProgress:c}=ke(Bv,De);return!(i&&r&&c)?null:(0,H.jsx)("svg",{style:e,width:i,height:s,className:"react-flow__connectionline react-flow__container",children:(0,H.jsx)("g",{className:Re(["react-flow__connection",Fl(a)]),children:(0,H.jsx)(Cp,{style:n,type:t,CustomComponent:o,isValid:a})})})}var Cp=({style:e,type:n=Wt.Bezier,CustomComponent:t,isValid:o})=>{let{inProgress:r,from:i,fromNode:s,fromHandle:a,fromPosition:c,to:u,toNode:p,toHandle:m,toPosition:f,pointer:g}=zv();if(!r)return;if(t)return(0,H.jsx)(t,{connectionLineType:n,connectionLineStyle:e,fromNode:s,fromHandle:a,fromX:i.x,fromY:i.y,toX:u.x,toY:u.y,fromPosition:c,toPosition:f,connectionStatus:Fl(o),toNode:p,toHandle:m,pointer:g});let y="",h={sourceX:i.x,sourceY:i.y,sourcePosition:c,targetX:u.x,targetY:u.y,targetPosition:f};switch(n){case Wt.Bezier:[y]=Ns(h);break;case Wt.SimpleBezier:[y]=mp(h);break;case Wt.Step:[y]=Rr({...h,borderRadius:0});break;case Wt.SmoothStep:[y]=Rr(h);break;default:[y]=_s(h)}return(0,H.jsx)("path",{d:y,fill:"none",className:"react-flow__connection-path",style:e})};Cp.displayName="ConnectionLine";var Fv={};function Wf(e=Fv){let n=(0,L.useRef)(e),t=Ie();(0,L.useEffect)(()=>{},[e])}function Kv(){let e=Ie(),n=(0,L.useRef)(!1);(0,L.useEffect)(()=>{},[])}function Mp({nodeTypes:e,edgeTypes:n,onInit:t,onNodeClick:o,onEdgeClick:r,onNodeDoubleClick:i,onEdgeDoubleClick:s,onNodeMouseEnter:a,onNodeMouseMove:c,onNodeMouseLeave:u,onNodeContextMenu:p,onSelectionContextMenu:m,onSelectionStart:f,onSelectionEnd:g,connectionLineType:y,connectionLineStyle:h,connectionLineComponent:w,connectionLineContainerStyle:b,selectionKeyCode:N,selectionOnDrag:v,selectionMode:k,multiSelectionKeyCode:S,panActivationKeyCode:E,zoomActivationKeyCode:T,deleteKeyCode:M,onlyRenderVisibleElements:O,elementsSelectable:U,defaultViewport:V,translateExtent:q,minZoom:K,maxZoom:_,preventScrolling:I,defaultMarkerColor:D,zoomOnScroll:R,zoomOnPinch:z,panOnScroll:B,panOnScrollSpeed:Y,panOnScrollMode:J,zoomOnDoubleClick:G,panOnDrag:ce,autoPanOnSelection:ee,onPaneClick:ie,onPaneMouseEnter:pe,onPaneMouseMove:Z,onPaneMouseLeave:F,onPaneScroll:Q,onPaneContextMenu:ue,paneClickDistance:ae,nodeClickDistance:te,onEdgeContextMenu:se,onEdgeMouseEnter:de,onEdgeMouseMove:he,onEdgeMouseLeave:xe,reconnectRadius:Ve,onReconnect:wt,onReconnectStart:We,onReconnectEnd:Ye,noDragClassName:nt,noWheelClassName:Sn,noPanClassName:Fe,disableKeyboardA11y:yt,nodeExtent:Je,rfId:st,viewport:ut,onViewportChange:Jt,nodesDraggable:Un}){return Wf(e),Wf(n),Kv(),$v(t),Hv(ut),(0,H.jsx)(av,{onPaneClick:ie,onPaneMouseEnter:pe,onPaneMouseMove:Z,onPaneMouseLeave:F,onPaneContextMenu:ue,onPaneScroll:Q,paneClickDistance:ae,deleteKeyCode:M,selectionKeyCode:N,selectionOnDrag:v,selectionMode:k,onSelectionStart:f,onSelectionEnd:g,multiSelectionKeyCode:S,panActivationKeyCode:E,zoomActivationKeyCode:T,elementsSelectable:U,zoomOnScroll:R,zoomOnPinch:z,zoomOnDoubleClick:G,panOnScroll:B,panOnScrollSpeed:Y,panOnScrollMode:J,panOnDrag:ce,autoPanOnSelection:ee,defaultViewport:V,translateExtent:q,minZoom:K,maxZoom:_,onSelectionContextMenu:m,preventScrolling:I,noDragClassName:nt,noWheelClassName:Sn,noPanClassName:Fe,disableKeyboardA11y:yt,onViewportChange:Jt,isControlledViewport:!!ut,children:(0,H.jsxs)(Rv,{children:[(0,H.jsx)(Pv,{edgeTypes:n,onEdgeClick:r,onEdgeDoubleClick:s,onReconnect:wt,onReconnectStart:We,onReconnectEnd:Ye,onlyRenderVisibleElements:O,onEdgeContextMenu:se,onEdgeMouseEnter:de,onEdgeMouseMove:he,onEdgeMouseLeave:xe,reconnectRadius:Ve,defaultMarkerColor:D,noPanClassName:Fe,disableKeyboardA11y:yt,rfId:st}),(0,H.jsx)(jv,{style:h,type:y,component:w,containerStyle:b}),(0,H.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,H.jsx)(gv,{nodeTypes:e,onNodeClick:o,onNodeDoubleClick:i,onNodeMouseEnter:a,onNodeMouseMove:c,onNodeMouseLeave:u,onNodeContextMenu:p,nodeClickDistance:te,onlyRenderVisibleElements:O,noPanClassName:Fe,noDragClassName:nt,disableKeyboardA11y:yt,nodeExtent:Je,rfId:st,nodesDraggable:Un}),(0,H.jsx)("div",{className:"react-flow__viewport-portal"})]})})}Mp.displayName="GraphView";var qv=(0,L.memo)(Mp),Uv=Vl("React Flow","https://reactflow.dev/"),Yf=({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:c=.5,maxZoom:u=2,nodeOrigin:p,nodeExtent:m,zIndexMode:f="basic"}={})=>{let g=new Map,y=new Map,h=new Map,w=new Map,b=o??n??[],N=t??e??[],v=p??[0,0],k=m??Eo;Zl(h,w,b);let{nodesInitialized:S}=Cs(N,g,y,{nodeOrigin:v,nodeExtent:k,zIndexMode:f}),E=[0,0,1];if(s&&r&&i){let T=Co(g,{filter:V=>!!((V.width||V.initialWidth)&&(V.height||V.initialHeight))}),{x:M,y:O,zoom:U}=Pr(T,r,i,c,u,a?.padding??.1);E=[M,O,U]}return{rfId:"1",width:r??0,height:i??0,transform:E,nodes:N,nodesInitialized:S,nodeLookup:g,parentLookup:y,edges:b,edgeLookup:w,connectionLookup:h,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:t!==void 0,hasDefaultEdges:o!==void 0,panZoom:null,minZoom:c,maxZoom:u,translateExtent:Eo,nodeExtent:k,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:bn.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:v,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:s??!1,fitViewOptions:a,fitViewResolver:null,connection:{...Dl},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:Uv,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:Il,zIndexMode:f,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},Wv=({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:c,maxZoom:u,nodeOrigin:p,nodeExtent:m,zIndexMode:f})=>Sf((g,y)=>{async function h(){let{nodeLookup:w,panZoom:b,fitViewOptions:N,fitViewResolver:v,width:k,height:S,minZoom:E,maxZoom:T}=y();b&&(await Pd({nodes:w,width:k,height:S,panZoom:b,minZoom:E,maxZoom:T},N),v?.resolve(!0),g({fitViewResolver:null}))}return{...Yf({nodes:e,edges:n,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:c,maxZoom:u,nodeOrigin:p,nodeExtent:m,defaultNodes:t,defaultEdges:o,zIndexMode:f}),setNodes:w=>{let{nodeLookup:b,parentLookup:N,nodeOrigin:v,nodeExtent:k,elevateNodesOnSelect:S,fitViewQueued:E,zIndexMode:T,nodesSelectionActive:M}=y(),{nodesInitialized:O,hasSelectedNodes:U}=Cs(w,b,N,{nodeOrigin:v,nodeExtent:k,elevateNodesOnSelect:S,checkEquality:!0,zIndexMode:T}),V=M&&U;E&&O?(h(),g({nodes:w,nodesInitialized:O,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:V})):g({nodes:w,nodesInitialized:O,nodesSelectionActive:V})},setEdges:w=>{let{connectionLookup:b,edgeLookup:N}=y();Zl(b,N,w),g({edges:w})},setDefaultNodesAndEdges:(w,b)=>{if(w){let{setNodes:N}=y();N(w),g({hasDefaultNodes:!0})}if(b){let{setEdges:N}=y();N(b),g({hasDefaultEdges:!0})}},updateNodeInternals:w=>{let{triggerNodeChanges:b,nodeLookup:N,parentLookup:v,domNode:k,nodeOrigin:S,nodeExtent:E,debug:T,fitViewQueued:M,zIndexMode:O}=y(),{changes:U,updatedInternals:V}=Yd(w,N,v,k,S,E,O);V&&(Ud(N,v,{nodeOrigin:S,nodeExtent:E,zIndexMode:O}),M?(h(),g({fitViewQueued:!1,fitViewOptions:void 0})):g({}),U?.length>0&&(T&&console.log("React Flow: trigger node changes",U),b?.(U)))},updateNodePositions:(w,b=!1)=>{let N=[],v=[],{nodeLookup:k,triggerNodeChanges:S,connection:E,updateConnection:T,onNodesChangeMiddlewareMap:M}=y();for(let[O,U]of w){let V=k.get(O),q=!!(V?.expandParent&&V?.parentId&&U?.position),K={id:O,type:"position",position:q?{x:Math.max(0,U.position.x),y:Math.max(0,U.position.y)}:U.position,dragging:b};if(V&&E.inProgress&&E.fromNode.id===V.id){let _=vn(V,E.fromHandle,oe.Left,!0);T({...E,from:_})}q&&V.parentId&&N.push({id:O,parentId:V.parentId,rect:{...U.internals.positionAbsolute,width:U.measured.width??0,height:U.measured.height??0}}),v.push(K)}if(N.length>0){let{parentLookup:O,nodeOrigin:U}=y(),V=Ms(N,k,O,U);v.push(...V)}for(let O of M.values())v=O(v);S(v)},triggerNodeChanges:w=>{let{onNodesChange:b,setNodes:N,nodes:v,hasDefaultNodes:k,debug:S}=y();if(w?.length){if(k){let E=tp(w,v);N(E)}S&&console.log("React Flow: trigger node changes",w),b?.(w)}},triggerEdgeChanges:w=>{let{onEdgesChange:b,setEdges:N,edges:v,hasDefaultEdges:k,debug:S}=y();if(w?.length){if(k){let E=np(w,v);N(E)}S&&console.log("React Flow: trigger edge changes",w),b?.(w)}},addSelectedNodes:w=>{let{multiSelectionActive:b,edgeLookup:N,nodeLookup:v,triggerNodeChanges:k,triggerEdgeChanges:S}=y();if(b){let E=w.map(T=>qn(T,!0));k(E);return}k(Oo(v,new Set([...w]))),S(Oo(N))},addSelectedEdges:w=>{let{multiSelectionActive:b,edgeLookup:N,nodeLookup:v,triggerNodeChanges:k,triggerEdgeChanges:S}=y();if(b){let E=w.map(T=>qn(T,!0));S(E);return}S(Oo(N,new Set([...w]))),k(Oo(v,new Set))},unselectNodesAndEdges:({nodes:w,edges:b}={})=>{let{edges:N,nodes:v,nodeLookup:k,triggerNodeChanges:S,triggerEdgeChanges:E}=y(),T=w||v,M=b||N,O=[];for(let V of T)V.selected&&O.push(qn(V.id,!1));let U=[];for(let V of M)V.selected&&U.push(qn(V.id,!1));S(O),E(U)},setMinZoom:w=>{let{panZoom:b,maxZoom:N}=y();b?.setScaleExtent([w,N]),g({minZoom:w})},setMaxZoom:w=>{let{panZoom:b,minZoom:N}=y();b?.setScaleExtent([N,w]),g({maxZoom:w})},setTranslateExtent:w=>{y().panZoom?.setTranslateExtent(w),g({translateExtent:w})},resetSelectedElements:()=>{let{edges:w,nodes:b,triggerNodeChanges:N,triggerEdgeChanges:v,elementsSelectable:k}=y();if(!k)return;let S=b.reduce((T,M)=>M.selected?[...T,qn(M.id,!1)]:T,[]),E=w.reduce((T,M)=>M.selected?[...T,qn(M.id,!1)]:T,[]);N(S),v(E)},setNodeExtent:w=>{let{nodes:b,nodeLookup:N,parentLookup:v,nodeOrigin:k,elevateNodesOnSelect:S,nodeExtent:E,zIndexMode:T}=y();w[0][0]===E[0][0]&&w[0][1]===E[0][1]&&w[1][0]===E[1][0]&&w[1][1]===E[1][1]||(Cs(b,N,v,{nodeOrigin:k,nodeExtent:w,elevateNodesOnSelect:S,checkEquality:!1,zIndexMode:T}),g({nodeExtent:w}))},panBy:w=>{let{transform:b,width:N,height:v,panZoom:k,translateExtent:S}=y();return Jd({delta:w,panZoom:k,transform:b,translateExtent:S,width:N,height:v})},setCenter:async(w,b,N)=>{let{width:v,height:k,maxZoom:S,panZoom:E}=y();if(!E)return!1;let T=typeof N?.zoom<"u"?N.zoom:S;return await E.setViewport({x:v/2-w*T,y:k/2-b*T,zoom:T},{duration:N?.duration,ease:N?.ease,interpolate:N?.interpolate}),!0},cancelConnection:()=>{g({connection:{...Dl}})},updateConnection:w=>{g({connection:w})},reset:()=>g({...Yf()})}},Object.is);function sc({initialNodes:e,initialEdges:n,defaultNodes:t,defaultEdges:o,initialWidth:r,initialHeight:i,initialMinZoom:s,initialMaxZoom:a,initialFitViewOptions:c,fitView:u,nodeOrigin:p,nodeExtent:m,zIndexMode:f,children:g}){let[y]=(0,L.useState)(()=>Wv({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,width:r,height:i,fitView:u,minZoom:s,maxZoom:a,fitViewOptions:c,nodeOrigin:p,nodeExtent:m,zIndexMode:f}));return(0,H.jsx)(u0,{value:y,children:(0,H.jsx)(O0,{children:(0,H.jsx)(Y0,{children:g})})})}function Yv({children:e,nodes:n,edges:t,defaultNodes:o,defaultEdges:r,width:i,height:s,fitView:a,fitViewOptions:c,minZoom:u,maxZoom:p,nodeOrigin:m,nodeExtent:f,zIndexMode:g}){return(0,L.useContext)(Rs)?(0,H.jsx)(H.Fragment,{children:e}):(0,H.jsx)(sc,{initialNodes:n,initialEdges:t,defaultNodes:o,defaultEdges:r,initialWidth:i,initialHeight:s,fitView:a,initialFitViewOptions:c,initialMinZoom:u,initialMaxZoom:p,nodeOrigin:m,nodeExtent:f,zIndexMode:g,children:e})}var Jv={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function Xv({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,className:r,nodeTypes:i,edgeTypes:s,onNodeClick:a,onEdgeClick:c,onInit:u,onMove:p,onMoveStart:m,onMoveEnd:f,onConnect:g,onConnectStart:y,onConnectEnd:h,onClickConnectStart:w,onClickConnectEnd:b,onNodeMouseEnter:N,onNodeMouseMove:v,onNodeMouseLeave:k,onNodeContextMenu:S,onNodeDoubleClick:E,onNodeDragStart:T,onNodeDrag:M,onNodeDragStop:O,onNodesDelete:U,onEdgesDelete:V,onDelete:q,onSelectionChange:K,onSelectionDragStart:_,onSelectionDrag:I,onSelectionDragStop:D,onSelectionContextMenu:R,onSelectionStart:z,onSelectionEnd:B,onBeforeDelete:Y,connectionMode:J,connectionLineType:G=Wt.Bezier,connectionLineStyle:ce,connectionLineComponent:ee,connectionLineContainerStyle:ie,deleteKeyCode:pe="Backspace",selectionKeyCode:Z="Shift",selectionOnDrag:F=!1,selectionMode:Q=Bn.Full,panActivationKeyCode:ue="Space",multiSelectionKeyCode:ae=Io()?"Meta":"Control",zoomActivationKeyCode:te=Io()?"Meta":"Control",snapToGrid:se,snapGrid:de,onlyRenderVisibleElements:he=!1,selectNodesOnDrag:xe,nodesDraggable:Ve,autoPanOnNodeFocus:wt,nodesConnectable:We,nodesFocusable:Ye,nodeOrigin:nt=Qf,edgesFocusable:Sn,edgesReconnectable:Fe,elementsSelectable:yt=!0,defaultViewport:Je=S0,minZoom:st=.5,maxZoom:ut=2,translateExtent:Jt=Eo,preventScrolling:Un=!0,nodeExtent:Nn,defaultMarkerColor:_n="#b1b1b7",zoomOnScroll:Ro=!0,zoomOnPinch:$o=!0,panOnScroll:Oe=!1,panOnScrollSpeed:Ys=.5,panOnScrollMode:zr=sn.Free,zoomOnDoubleClick:Br=!0,panOnDrag:jr=!0,onPaneClick:Fr,onPaneMouseEnter:Lo,onPaneMouseMove:Ho,onPaneMouseLeave:Wn,onPaneScroll:Js,onPaneContextMenu:Kr,paneClickDistance:qr=1,nodeClickDistance:Ce=0,children:Yn,onReconnect:Ur,onReconnectStart:Wr,onReconnectEnd:Xs,onEdgeContextMenu:Vo,onEdgeDoubleClick:ze,onEdgeMouseEnter:dt,onEdgeMouseMove:Yr,onEdgeMouseLeave:Te,reconnectRadius:zo=10,onNodesChange:Jr,onEdgesChange:Bo,noDragClassName:Xr="nodrag",noWheelClassName:jo="nowheel",noPanClassName:Jn="nopan",fitView:Xn,fitViewOptions:Gn,connectOnClick:Fo,attributionPosition:Gs,proOptions:Ko,defaultEdgeOptions:Zs,elevateNodesOnSelect:Rt=!0,elevateEdgesOnSelect:En=!1,disableKeyboardA11y:qo=!1,autoPanOnConnect:Gr,autoPanOnNodeDrag:Zr,autoPanOnSelection:Qr=!0,autoPanSpeed:Uo,connectionRadius:Ae,isValidConnection:ei,onError:Zn,style:ti,id:an,nodeDragThreshold:$t,connectionDragThreshold:et,viewport:Cn,onViewportChange:Xe,width:Se,height:Qs,colorMode:ea="light",debug:ta,onScroll:Mn,ariaLabelConfig:na,zIndexMode:Wo="basic",...oa},Ue){let j=an||"1",bt=C0(ea),ra=(0,L.useCallback)(Qn=>{Qn.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),Mn?.(Qn)},[Mn]);return(0,H.jsx)("div",{"data-testid":"rf__wrapper",...oa,onScroll:ra,style:{...ti,...Jv},ref:Ue,className:Re(["react-flow",r,bt]),id:an,role:"application",children:(0,H.jsxs)(Yv,{nodes:e,edges:n,width:Se,height:Qs,fitView:Xn,fitViewOptions:Gn,minZoom:st,maxZoom:ut,nodeOrigin:nt,nodeExtent:Nn,zIndexMode:Wo,children:[(0,H.jsx)(E0,{nodes:e,edges:n,defaultNodes:t,defaultEdges:o,onConnect:g,onConnectStart:y,onConnectEnd:h,onClickConnectStart:w,onClickConnectEnd:b,nodesDraggable:Ve,autoPanOnNodeFocus:wt,nodesConnectable:We,nodesFocusable:Ye,edgesFocusable:Sn,edgesReconnectable:Fe,elementsSelectable:yt,elevateNodesOnSelect:Rt,elevateEdgesOnSelect:En,minZoom:st,maxZoom:ut,nodeExtent:Nn,onNodesChange:Jr,onEdgesChange:Bo,snapToGrid:se,snapGrid:de,connectionMode:J,translateExtent:Jt,connectOnClick:Fo,defaultEdgeOptions:Zs,fitView:Xn,fitViewOptions:Gn,onNodesDelete:U,onEdgesDelete:V,onDelete:q,onNodeDragStart:T,onNodeDrag:M,onNodeDragStop:O,onSelectionDrag:I,onSelectionDragStart:_,onSelectionDragStop:D,onMove:p,onMoveStart:m,onMoveEnd:f,noPanClassName:Jn,nodeOrigin:nt,rfId:j,autoPanOnConnect:Gr,autoPanOnNodeDrag:Zr,autoPanSpeed:Uo,onError:Zn,connectionRadius:Ae,isValidConnection:ei,selectNodesOnDrag:xe,nodeDragThreshold:$t,connectionDragThreshold:et,onBeforeDelete:Y,debug:ta,ariaLabelConfig:na,zIndexMode:Wo}),(0,H.jsx)(qv,{onInit:u,onNodeClick:a,onEdgeClick:c,onNodeMouseEnter:N,onNodeMouseMove:v,onNodeMouseLeave:k,onNodeContextMenu:S,onNodeDoubleClick:E,nodeTypes:i,edgeTypes:s,connectionLineType:G,connectionLineStyle:ce,connectionLineComponent:ee,connectionLineContainerStyle:ie,selectionKeyCode:Z,selectionOnDrag:F,selectionMode:Q,deleteKeyCode:pe,multiSelectionKeyCode:ae,panActivationKeyCode:ue,zoomActivationKeyCode:te,onlyRenderVisibleElements:he,defaultViewport:Je,translateExtent:Jt,minZoom:st,maxZoom:ut,preventScrolling:Un,zoomOnScroll:Ro,zoomOnPinch:$o,zoomOnDoubleClick:Br,panOnScroll:Oe,panOnScrollSpeed:Ys,panOnScrollMode:zr,panOnDrag:jr,autoPanOnSelection:Qr,onPaneClick:Fr,onPaneMouseEnter:Lo,onPaneMouseMove:Ho,onPaneMouseLeave:Wn,onPaneScroll:Js,onPaneContextMenu:Kr,paneClickDistance:qr,nodeClickDistance:Ce,onSelectionContextMenu:R,onSelectionStart:z,onSelectionEnd:B,onReconnect:Ur,onReconnectStart:Wr,onReconnectEnd:Xs,onEdgeContextMenu:Vo,onEdgeDoubleClick:ze,onEdgeMouseEnter:dt,onEdgeMouseMove:Yr,onEdgeMouseLeave:Te,reconnectRadius:zo,defaultMarkerColor:_n,noDragClassName:Xr,noWheelClassName:jo,noPanClassName:Jn,rfId:j,disableKeyboardA11y:qo,nodeExtent:Nn,viewport:Cn,onViewportChange:Xe,nodesDraggable:Ve}),(0,H.jsx)(k0,{onSelectionChange:K}),Yn,(0,H.jsx)(w0,{proOptions:Ko,position:Gs}),(0,H.jsx)(g0,{rfId:j,disableKeyboardA11y:qo})]})})}var Tp=op(Xv);function Ap(e){let[n,t]=(0,L.useState)(e),o=(0,L.useCallback)(r=>t(i=>tp(r,i)),[]);return[n,t,o]}function Ip(e){let[n,t]=(0,L.useState)(e),o=(0,L.useCallback)(r=>t(i=>np(r,i)),[]);return[n,t,o]}var n2=ct.error014();function Gv({dimensions:e,lineWidth:n,variant:t,className:o}){return(0,H.jsx)("path",{strokeWidth:n,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:Re(["react-flow__background-pattern",t,o])})}function Zv({radius:e,className:n}){return(0,H.jsx)("circle",{cx:e,cy:e,r:e,className:Re(["react-flow__background-pattern","dots",n])})}var kn;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(kn||(kn={}));var Qv={[kn.Dots]:1,[kn.Lines]:1,[kn.Cross]:6},ex=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function Dp({id:e,variant:n=kn.Dots,gap:t=20,size:o,lineWidth:r=1,offset:i=0,color:s,bgColor:a,style:c,className:u,patternClassName:p}){let m=(0,L.useRef)(null),{transform:f,patternId:g}=ke(ex,De),y=o||Qv[n],h=n===kn.Dots,w=n===kn.Cross,b=Array.isArray(t)?t:[t,t],N=[b[0]*f[2]||1,b[1]*f[2]||1],v=y*f[2],k=Array.isArray(i)?i:[i,i],S=w?[v,v]:N,E=[k[0]*f[2]+S[0]/2,k[1]*f[2]+S[1]/2],T=`${g}${e||""}`;return(0,H.jsxs)("svg",{className:Re(["react-flow__background",u]),style:{...c,...Ls,"--xy-background-color-props":a,"--xy-background-pattern-color-props":s},ref:m,"data-testid":"rf__background",children:[(0,H.jsx)("pattern",{id:T,x:f[0]%N[0],y:f[1]%N[1],width:N[0],height:N[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${E[0]},-${E[1]})`,children:h?(0,H.jsx)(Zv,{radius:v/2,className:p}):(0,H.jsx)(Gv,{dimensions:S,lineWidth:r,variant:n,className:p})}),(0,H.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${T})`})]})}Dp.displayName="Background";var Op=(0,L.memo)(Dp);function tx(){return(0,H.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,H.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function nx(){return(0,H.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,H.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function ox(){return(0,H.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,H.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function rx(){return(0,H.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,H.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function ix(){return(0,H.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,H.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function Os({children:e,className:n,...t}){return(0,H.jsx)("button",{type:"button",className:Re(["react-flow__controls-button",n]),...t,children:e})}var sx=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function Pp({style:e,showZoom:n=!0,showFitView:t=!0,showInteractive:o=!0,fitViewOptions:r,onZoomIn:i,onZoomOut:s,onFitView:a,onInteractiveChange:c,className:u,children:p,position:m="bottom-left",orientation:f="vertical","aria-label":g}){let y=Ie(),{isInteractive:h,minZoomReached:w,maxZoomReached:b,ariaLabelConfig:N}=ke(sx,De),{zoomIn:v,zoomOut:k,fitView:S}=Lr(),E=()=>{v(),i?.()},T=()=>{k(),s?.()},M=()=>{S(r),a?.()},O=()=>{y.setState({nodesDraggable:!h,nodesConnectable:!h,elementsSelectable:!h}),c?.(!h)};return(0,H.jsxs)($s,{className:Re(["react-flow__controls",f==="horizontal"?"horizontal":"vertical",u]),position:m,style:e,"data-testid":"rf__controls","aria-label":g??N["controls.ariaLabel"],children:[n&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(Os,{onClick:E,className:"react-flow__controls-zoomin",title:N["controls.zoomIn.ariaLabel"],"aria-label":N["controls.zoomIn.ariaLabel"],disabled:b,children:(0,H.jsx)(tx,{})}),(0,H.jsx)(Os,{onClick:T,className:"react-flow__controls-zoomout",title:N["controls.zoomOut.ariaLabel"],"aria-label":N["controls.zoomOut.ariaLabel"],disabled:w,children:(0,H.jsx)(nx,{})})]}),t&&(0,H.jsx)(Os,{className:"react-flow__controls-fitview",onClick:M,title:N["controls.fitView.ariaLabel"],"aria-label":N["controls.fitView.ariaLabel"],children:(0,H.jsx)(ox,{})}),o&&(0,H.jsx)(Os,{className:"react-flow__controls-interactive",onClick:O,title:N["controls.interactive.ariaLabel"],"aria-label":N["controls.interactive.ariaLabel"],children:h?(0,H.jsx)(ix,{}):(0,H.jsx)(rx,{})}),p]})}Pp.displayName="Controls";var Rp=(0,L.memo)(Pp);function ax({id:e,x:n,y:t,width:o,height:r,style:i,color:s,strokeColor:a,strokeWidth:c,className:u,borderRadius:p,shapeRendering:m,selected:f,onClick:g}){let{background:y,backgroundColor:h}=i||{},w=s||y||h;return(0,H.jsx)("rect",{className:Re(["react-flow__minimap-node",{selected:f},u]),x:n,y:t,rx:p,ry:p,width:o,height:r,style:{fill:w,stroke:a,strokeWidth:c},shapeRendering:m,onClick:g?b=>g(b,e):void 0})}var lx=(0,L.memo)(ax),cx=e=>e.nodes.map(n=>n.id),nc=e=>e instanceof Function?e:()=>e;function ux({nodeStrokeColor:e,nodeColor:n,nodeClassName:t="",nodeBorderRadius:o=5,nodeStrokeWidth:r,nodeComponent:i=lx,onClick:s}){let a=ke(cx,De),c=nc(n),u=nc(e),p=nc(t),m=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,H.jsx)(H.Fragment,{children:a.map(f=>(0,H.jsx)(fx,{id:f,nodeColorFunc:c,nodeStrokeColorFunc:u,nodeClassNameFunc:p,nodeBorderRadius:o,nodeStrokeWidth:r,NodeComponent:i,onClick:s,shapeRendering:m},f))})}function dx({id:e,nodeColorFunc:n,nodeStrokeColorFunc:t,nodeClassNameFunc:o,nodeBorderRadius:r,nodeStrokeWidth:i,shapeRendering:s,NodeComponent:a,onClick:c}){let{node:u,x:p,y:m,width:f,height:g}=ke(y=>{let h=y.nodeLookup.get(e);if(!h)return{node:void 0,x:0,y:0,width:0,height:0};let w=h.internals.userNode,{x:b,y:N}=h.internals.positionAbsolute,{width:v,height:k}=ht(w);return{node:w,x:b,y:N,width:v,height:k}},De);return!u||u.hidden||!zl(u)?null:(0,H.jsx)(a,{x:p,y:m,width:f,height:g,style:u.style,selected:!!u.selected,className:o(u),color:n(u),borderRadius:r,strokeColor:t(u),strokeWidth:i,shapeRendering:s,onClick:c,id:u.id})}var fx=(0,L.memo)(dx),px=(0,L.memo)(ux),mx=200,hx=150,gx=e=>!e.hidden,wx=e=>{let n={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},t=!1;for(let o of e.nodeLookup.values())if(!o.hidden){t=!0;break}return{viewBB:n,boundingRect:t?Ll(Co(e.nodeLookup,{filter:gx}),n):n,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},Jf=(e,n)=>e.x===n.x&&e.y===n.y&&e.width===n.width&&e.height===n.height,yx=(e,n)=>Jf(e.viewBB,n.viewBB)&&Jf(e.boundingRect,n.boundingRect)&&e.rfId===n.rfId&&e.panZoom===n.panZoom&&e.translateExtent===n.translateExtent&&e.flowWidth===n.flowWidth&&e.flowHeight===n.flowHeight&&e.ariaLabelConfig===n.ariaLabelConfig,bx="react-flow__minimap-desc";function $p({style:e,className:n,nodeStrokeColor:t,nodeColor:o,nodeClassName:r="",nodeBorderRadius:i=5,nodeStrokeWidth:s,nodeComponent:a,bgColor:c,maskColor:u,maskStrokeColor:p,maskStrokeWidth:m,position:f="bottom-right",onClick:g,onNodeClick:y,pannable:h=!1,zoomable:w=!1,ariaLabel:b,inversePan:N,zoomStep:v=1,offsetScale:k=5}){let S=Ie(),E=(0,L.useRef)(null),{boundingRect:T,panZoom:M,viewBB:O,rfId:U,translateExtent:V,flowWidth:q,flowHeight:K,ariaLabelConfig:_}=ke(wx,yx),I=e?.width??mx,D=e?.height??hx,R=T.width/I,z=T.height/D,B=Math.max(R,z),Y=B*I,J=B*D,G=k*B,ce=T.x-(Y-T.width)/2-G,ee=T.y-(J-T.height)/2-G,ie=Y+G*2,pe=J+G*2,Z=`${bx}-${U}`,F=(0,L.useRef)(0),Q=(0,L.useRef)();F.current=B,(0,L.useEffect)(()=>{let de=S.getState().panZoom;if(E.current&&de)return Q.current=nf({domNode:E.current,panZoom:de,getTransform:()=>S.getState().transform,getViewScale:()=>F.current}),()=>{Q.current?.destroy()}},[M]),(0,L.useEffect)(()=>{Q.current?.update({translateExtent:V,width:q,height:K,inversePan:N,pannable:h,zoomStep:v,zoomable:w})},[h,w,N,v,V,q,K]);let ue=g?de=>{let[he,xe]=Q.current?.pointer(de)||[0,0];g(de,{x:he,y:xe})}:void 0,ae=(0,L.useCallback)((de,he)=>{let xe=S.getState().nodeLookup.get(he).internals.userNode;y?.(de,xe)},[y]),te=y?ae:void 0,se=b??_["minimap.ariaLabel"];return(0,H.jsx)($s,{position:f,style:{...e,"--xy-minimap-background-color-props":typeof c=="string"?c:void 0,"--xy-minimap-mask-background-color-props":typeof u=="string"?u:void 0,"--xy-minimap-mask-stroke-color-props":typeof p=="string"?p:void 0,"--xy-minimap-mask-stroke-width-props":typeof m=="number"?m*B:void 0,"--xy-minimap-node-background-color-props":typeof o=="string"?o:void 0,"--xy-minimap-node-stroke-color-props":typeof t=="string"?t:void 0,"--xy-minimap-node-stroke-width-props":typeof s=="number"?s:void 0},className:Re(["react-flow__minimap",n]),"data-testid":"rf__minimap",children:(0,H.jsxs)("svg",{width:I,height:D,viewBox:`${ce} ${ee} ${ie} ${pe}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":Z,ref:E,onClick:ue,children:[se&&(0,H.jsx)("title",{id:Z,children:se}),(0,H.jsx)(px,{onClick:te,nodeColor:o,nodeStrokeColor:t,nodeBorderRadius:i,nodeClassName:r,nodeStrokeWidth:s,nodeComponent:a}),(0,H.jsx)("path",{className:"react-flow__minimap-mask",d:`M${ce-G},${ee-G}h${ie+G*2}v${pe+G*2}h${-ie-G*2}z
        M${O.x},${O.y}h${O.width}v${O.height}h${-O.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}$p.displayName="MiniMap";var o2=(0,L.memo)($p),vx=e=>n=>e?`${Math.max(1/n.transform[2],1)}`:void 0,xx={[xn.Line]:"right",[xn.Handle]:"bottom-right"};function kx({nodeId:e,position:n,variant:t=xn.Handle,className:o,style:r=void 0,children:i,color:s,minWidth:a=10,minHeight:c=10,maxWidth:u=Number.MAX_VALUE,maxHeight:p=Number.MAX_VALUE,keepAspectRatio:m=!1,resizeDirection:f,autoScale:g=!0,shouldResize:y,onResizeStart:h,onResize:w,onResizeEnd:b}){let N=lp(),v=typeof e=="string"?e:N,k=Ie(),S=(0,L.useRef)(null),E=t===xn.Handle,T=ke((0,L.useCallback)(vx(E&&g),[E,g]),De),M=(0,L.useRef)(null),O=n??xx[t];(0,L.useEffect)(()=>{if(!(!S.current||!v))return M.current||(M.current=lf({domNode:S.current,nodeId:v,getStoreItems:()=>{let{nodeLookup:V,transform:q,snapGrid:K,snapToGrid:_,nodeOrigin:I,domNode:D}=k.getState();return{nodeLookup:V,transform:q,snapGrid:K,snapToGrid:_,nodeOrigin:I,paneDomNode:D}},onChange:(V,q)=>{let{triggerNodeChanges:K,nodeLookup:_,parentLookup:I,nodeOrigin:D}=k.getState(),R=[],z={x:V.x,y:V.y},B=_.get(v);if(B&&B.expandParent&&B.parentId){let Y=B.origin??D,J=V.width??B.measured.width??0,G=V.height??B.measured.height??0,ce={id:B.id,parentId:B.parentId,rect:{width:J,height:G,...Bl({x:V.x??B.position.x,y:V.y??B.position.y},{width:J,height:G},B.parentId,_,Y)}},ee=Ms([ce],_,I,D);R.push(...ee),z.x=V.x?Math.max(Y[0]*J,V.x):void 0,z.y=V.y?Math.max(Y[1]*G,V.y):void 0}if(z.x!==void 0&&z.y!==void 0){let Y={id:v,type:"position",position:{...z}};R.push(Y)}if(V.width!==void 0&&V.height!==void 0){let J={id:v,type:"dimensions",resizing:!0,setAttributes:f?f==="horizontal"?"width":"height":!0,dimensions:{width:V.width,height:V.height}};R.push(J)}for(let Y of q){let J={...Y,type:"position"};R.push(J)}K(R)},onEnd:({width:V,height:q})=>{let K={id:v,type:"dimensions",resizing:!1,dimensions:{width:V,height:q}};k.getState().triggerNodeChanges([K])}})),M.current.update({controlPosition:O,boundaries:{minWidth:a,minHeight:c,maxWidth:u,maxHeight:p},keepAspectRatio:m,resizeDirection:f,onResizeStart:h,onResize:w,onResizeEnd:b,shouldResize:y}),()=>{M.current?.destroy()}},[O,a,c,u,p,m,h,w,b,y]);let U=O.split("-");return(0,H.jsx)("div",{className:Re(["react-flow__resize-control","nodrag",...U,t,o]),ref:S,style:{...r,scale:T,...s&&{[E?"backgroundColor":"borderColor"]:s}},children:i})}var r2=(0,L.memo)(kx);var Lp=`/* this gets exported as style.css and can be used for the default theming */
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
`;var Hp=`/* DSH Workflow Canvas \u2014 client styles. Colors come from DSH theme tokens (--dsw-alias-*). */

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
`;var Vp=["start","end","answer","llm","template-transform","if-else","variable-assigner","code","http","agent","knowledge-retrieval"],zp=["equals","notEquals","contains","notContains","startsWith","endsWith","isEmpty","isNotEmpty","gt","lt","gte","lte"],Bp=["system","user","assistant"],jp=["llm","http","code","agent"],Fp=["string","number","boolean","object","array[string]","array[number]","array[boolean]","array[object]","array[file]"],Pt={maxRetries:3,retryIntervalMs:1e3,backoffMultiplier:2,backoffMaxIntervalMs:1e4},Kp=["GET","POST","PUT","PATCH","DELETE","HEAD"],_x="0.2.0";function Vs(e){if(Array.isArray(e.promptMessages)&&e.promptMessages.length>0)return e.promptMessages.map(o=>({role:o.role,text:o.text,...o.editionType?{editionType:o.editionType}:{},...o.jinja2Text!==void 0?{jinja2Text:o.jinja2Text}:{}}));let n=[];typeof e.systemPrompt=="string"&&e.systemPrompt.trim()!==""&&n.push({role:"system",text:e.systemPrompt});let t=typeof e.prompt=="string"&&e.prompt.trim()!==""?e.prompt:"{{input}}";return n.push({role:"user",text:t}),n}function qp(e){if(typeof e!="string"||e.trim()==="")return[];try{let n=JSON.parse(e);if(n===null||typeof n!="object"||Array.isArray(n))return[];let t=n.properties;return t===null||typeof t!="object"||Array.isArray(t)?[]:Object.keys(t).slice(0,50)}catch{return[]}}function Up(){return{version:_x,kind:"app",app:{mode:"workflow",name:"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:[{id:"start_1",type:"start",position:{x:70,y:190},data:{kind:"start",title:"\u5F00\u59CB",input:"\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E Dify \u4E0E DSH \u7684\u5173\u7CFB\u3002"}},{id:"llm_1",type:"llm",position:{x:390,y:170},data:{kind:"llm",title:"LLM",systemPrompt:"\u4F60\u662F\u4E00\u540D\u4E25\u8C28\u3001\u7B80\u6D01\u7684\u6280\u672F\u52A9\u624B\u3002",prompt:"\u8BF7\u56DE\u7B54\uFF1A{{input}}"}},{id:"end_1",type:"end",position:{x:720,y:190},data:{kind:"end",title:"\u7ED3\u675F"}}],edges:[{id:"edge-start-llm",source:"start_1",target:"llm_1",sourceHandle:"out",targetHandle:"in"},{id:"edge-llm-end",source:"llm_1",target:"end_1",sourceHandle:"out",targetHandle:"in"}]}}}}function ac(e){return e==="llm"||e==="agent"?[{key:"text",type:"string",value:""}]:e==="http"?[{key:"text",type:"string",value:""},{key:"status",type:"number",value:"0"},{key:"headers",type:"object",value:"{}"}]:[]}var l=require("react/jsx-runtime"),Hr="workflowCanvas",lc="workflow-canvas",Wp="application/workflow-canvas-node",Yp=JSON.stringify({type:"object",properties:{result:{type:"string",description:"Model result"}},required:["result"],additionalProperties:!1},null,2),Jp=jp,Ex=Fp.filter(e=>e!=="array[file]");function zs(e,n,t,o){let r=Number(e);return e.trim()===""||!Number.isFinite(r)?o:Math.min(t,Math.max(n,Math.round(r)))}function Xp(e,n,t,o){let r=Number(e);return e.trim()===""||!Number.isFinite(r)?o:Math.min(t,Math.max(n,r))}var Cx=/^[A-Za-z_][A-Za-z0-9_]*$/;function Bs(e,n,t="MODEL_VAR"){let o=e.replace(/[^A-Za-z0-9_]/g,"_").trim().slice(0,80);o===""&&(o=t),/^[0-9]/.test(o)&&(o=`_${o}`.slice(0,80)),(o===""||!Cx.test(o))&&(o=t);let r=o,i=2;for(;n.has(r);)r=`${o}_${i}`,i+=1;return r}function Mx(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}var Tx=/\{\{\s*#\s*context\s*#\s*\}\}/;function Ax(e,n,t){let o=/(\{\{[\s\S]*?\}\}|\{%[\s\S]*?%\}|\{#[\s\S]*?#\})/g,r=new RegExp(`\\b${Mx(n)}\\b`,"g");return e.replace(o,i=>i.replace(r,t))}var Qp=(0,P.createContext)({}),cc={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"\u4FDD\u5B58","toolbar.run":"\u8FD0\u884C","toolbar.stop":"\u505C\u6B62","toolbar.monitor":"\u76D1\u63A7","toolbar.knowledge":"\u77E5\u8BC6\u5E93","toolbar.modelVars":"\u6A21\u578B\u53D8\u91CF","toolbar.modelVarsTitle":"\u5DE5\u4F5C\u6D41\u73AF\u5883\u53D8\u91CF\uFF08LLM \u7C7B\u578B\uFF09","toolbar.reload":"\u91CD\u65B0\u52A0\u8F7D","toolbar.untitled":"\u65B0\u5DE5\u4F5C\u6D41","toolbar.dirty":"\u672A\u4FDD\u5B58","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.default":"\u9ED8\u8BA4\u6A21\u677F","toolbar.apps":"\u5DE5\u4F5C\u6D41","toolbar.new":"\u65B0\u5EFA","toolbar.duplicate":"\u590D\u5236","toolbar.duplicateConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u5C06\u590D\u5236\u5DF2\u4FDD\u5B58\u7248\u672C\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F","toolbar.delete":"\u5220\u9664","toolbar.undo":"\u64A4\u9500","toolbar.redo":"\u91CD\u505A","toolbar.deleteConfirm":"\u786E\u5B9A\u5220\u9664\u5F53\u524D\u5DE5\u4F5C\u6D41\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","toolbar.switchConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u5207\u6362\u5DE5\u4F5C\u6D41\uFF1F","toolbar.import":"\u5BFC\u5165 DSL","toolbar.export":"\u5BFC\u51FA DSL","toolbar.importConfirm":"\u5BFC\u5165 Dify DSL \u4F1A\u66FF\u6362\u5F53\u524D\u753B\u5E03\u5185\u5BB9\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5C06\u4E22\u5931\u3002","toolbar.imported":"\u5DF2\u5BFC\u5165 Dify DSL\uFF08\u5C1A\u672A\u4FDD\u5B58\uFF09","toolbar.exported":"\u5DF2\u5BFC\u51FA Dify DSL","toolbar.loading":"\u52A0\u8F7D\u4E2D\u2026","palette.title":"\u8282\u70B9","palette.start":"\u5F00\u59CB","palette.llm":"LLM","palette.agent":"Agent","palette.end":"\u7ED3\u675F","palette.answer":"\u56DE\u7B54","palette.startDesc":"\u5DE5\u4F5C\u6D41\u5165\u53E3\u4E0E\u7528\u6237\u8F93\u5165","palette.llmDesc":"\u8C03\u7528 DSH \u6A21\u578B","palette.endDesc":"\u8F93\u51FA\u6700\u7EC8\u7ED3\u679C","palette.answerDesc":"\u7EC8\u7AEF\u8F93\u51FA\u56DE\u7B54\u6587\u672C\uFF08Chatflow \u98CE\u683C\uFF09","palette.hint":"\u70B9\u51FB\u6216\u62D6\u62FD\u8282\u70B9\u5230\u753B\u5E03\uFF0C\u62D6\u62FD\u5706\u70B9\u8FDE\u7EBF\u3002\u9009\u4E2D\u8282\u70B9\u540E\u5728\u53F3\u4FA7\u7F16\u8F91\u3002","palette.clickHint":"\u70B9\u51FB\u6DFB\u52A0\u6216\u62D6\u62FD\u5230\u753B\u5E03","inspector.title":"\u8282\u70B9\u5C5E\u6027","inspector.empty":"\u9009\u62E9\u753B\u5E03\u4E0A\u7684\u8282\u70B9\u4EE5\u7F16\u8F91\u5C5E\u6027\u3002\u4E5F\u53EF\u4EE5\u7528 Backspace / Delete \u5220\u9664\u9009\u4E2D\u7684\u8282\u70B9\u6216\u8FDE\u7EBF\u3002","inspector.titleField":"\u8282\u70B9\u540D\u79F0","inspector.input":"\u7528\u6237\u8F93\u5165","inspector.systemPrompt":"System Prompt\uFF08\u53EF\u9009\uFF09","inspector.prompt":"Prompt \u6A21\u677F","inspector.promptHint":"\u4F7F\u7528 {{input}} \u5F15\u7528\u4E0A\u6E38\u8F93\u51FA\u7684\u6587\u672C\u3002","inspector.promptMessages":"\u63D0\u793A\u6D88\u606F","inspector.promptMessagesHint":"\u6BCF\u6761\u6D88\u606F\u90FD\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u7CFB\u7EDF\u6D88\u606F\u901A\u5E38\u653E\u5728\u6700\u524D\u9762\u3002","inspector.jinja2":"Jinja2","inspector.jinja2ToggleTitle":"\u5207\u6362\u6B64\u6D88\u606F\u7684\u6A21\u677F\u6A21\u5F0F\uFF08\u666E\u901A\u6587\u672C / Jinja2\uFF09","inspector.jinja2ModeHint":"Jinja2 \u6A21\u677F\uFF08Nunjucks \u65B9\u8A00\uFF09\u4F7F\u7528\u6620\u5C04\u7684\u8F93\u5165\u53D8\u91CF\uFF1B\u5F00\u542F\u540E\u672C\u6D88\u606F\u6539\u7528 Jinja2 \u6E32\u67D3\u3002","inspector.jinja2Placeholder":"\u4F8B\u5982\uFF1A{% for item in items %}{{ loop.index }}. {{ item }}{% endfor %}","inspector.jinja2Vars":"Jinja2 \u8F93\u5165\u53D8\u91CF","inspector.jinja2VarsHint":"\u628A\u5DE5\u4F5C\u6D41\u4E2D\u7684\u503C\u6620\u5C04\u4E3A Jinja2 \u53D8\u91CF\uFF0C\u6A21\u677F\u7528 {{ name }} \u5F15\u7528\u3002\u503C\u9700\u662F\u5355\u4E2A\u5F15\u7528\uFF08\u5982 {{input}} \u6216 {{#nodes.<id>.<field>#}}\uFF09\uFF1BJSON \u6570\u7EC4/\u5BF9\u8C61\u4F1A\u81EA\u52A8\u89E3\u6790\u3002\u6A21\u677F\u53EA\u80FD\u770B\u5230\u8FD9\u4E9B\u6620\u5C04\u53D8\u91CF\uFF08\u4E0D\u76F4\u63A5\u63D0\u4F9B input/nodes/vars\uFF09\uFF1B\u91CD\u547D\u540D\u53D8\u91CF\u4F1A\u540C\u6B65\u66FF\u6362\u6A21\u677F\u4E2D\u7684\u53D8\u91CF\u540D\u3002","inspector.jinja2VarName":"\u53D8\u91CF\u540D","inspector.jinja2VarValue":"\u5F15\u7528","inspector.jinja2VarNamePlaceholder":"\u4F8B\u5982 items","inspector.jinja2VarValuePlaceholder":"\u4F8B\u5982 {{input}}","inspector.jinja2AddVar":"+ \u6DFB\u52A0\u8F93\u5165\u53D8\u91CF","inspector.jinja2RemoveVar":"\u5220\u9664","inspector.jinja2NoVars":"\u5C1A\u672A\u6620\u5C04\u8F93\u5165\u53D8\u91CF\uFF1B\u6A21\u677F\u53EA\u80FD\u4F7F\u7528\u5E38\u91CF\u3002","inspector.context":"\u4E0A\u4E0B\u6587","inspector.contextEnabled":"\u542F\u7528\u4E0A\u4E0B\u6587\u53D8\u91CF","inspector.contextVariable":"\u4E0A\u4E0B\u6587\u53D8\u91CF","inspector.contextPlaceholder":"\u4F8B\u5982 {{#nodes.knowledge_1.result#}}","inspector.contextHint":"\u9009\u62E9\u4E00\u4E2A\u4E0A\u6E38\u53D8\u91CF\u4F5C\u4E3A\u4E0A\u4E0B\u6587\uFF08\u5982\u77E5\u8BC6\u68C0\u7D22\u7684 result/text\uFF09\uFF1B\u666E\u901A\u63D0\u793A\u6D88\u606F\u4E2D\u7684 {{#context#}} \u4F1A\u88AB\u66FF\u6362\u4E3A\u8BE5\u503C\u3002Jinja2 \u6D88\u606F\u4E0D\u4F1A\u81EA\u52A8\u66FF\u6362\uFF0C\u8BF7\u5728\u8F93\u5165\u53D8\u91CF\u4E2D\u663E\u5F0F\u6620\u5C04\u3002","inspector.contextInsert":"\u5728\u6700\u540E\u4E00\u6761\u666E\u901A\u7528\u6237\u6D88\u606F\u4E2D\u63D2\u5165 {{#context#}}","inspector.contextNotUsed":"\u5DF2\u542F\u7528\u4E0A\u4E0B\u6587\uFF0C\u4F46\u666E\u901A\u63D0\u793A\u6D88\u606F\u4E2D\u6CA1\u6709 {{#context#}}\uFF1B\u4E0A\u4E0B\u6587\u4E0D\u4F1A\u8FDB\u5165\u63D0\u793A\u8BCD\uFF0C\u5F15\u7528\u6765\u6E90\u4ECD\u4F1A\u8F93\u51FA\u3002","inspector.contextPlaceholderDisabled":"\u63D0\u793A\u8BCD\u5305\u542B {{#context#}}\uFF0C\u4F46\u4E0A\u4E0B\u6587\u672A\u542F\u7528\uFF1B\u6E32\u67D3\u65F6\u4F1A\u66FF\u6362\u4E3A\u7A7A\u6587\u672C\u3002","inspector.contextMissingVariable":"\u5DF2\u542F\u7528\u4E0A\u4E0B\u6587\uFF0C\u4F46\u672A\u586B\u5199\u53D8\u91CF\uFF1B\u5C06\u6309\u7A7A\u4E0A\u4E0B\u6587\u6E32\u67D3\u3002","inspector.contextCitationsHint":"\u82E5\u4E0A\u4E0B\u6587\u5F15\u7528\u77E5\u8BC6\u68C0\u7D22\u8282\u70B9\uFF0C\u5176 sources \u4F1A\u5199\u5165 LLM \u7684 citations \u5B57\u6BB5\uFF0C\u5E76\u5728\u8FD0\u884C\u7ED3\u679C\u4E2D\u663E\u793A\u5F15\u7528\u6765\u6E90\u3002","inspector.vision":"\u89C6\u89C9\uFF08\u56FE\u7247\u8F93\u5165\uFF09","inspector.visionEnabled":"\u542F\u7528\u56FE\u7247\u8F93\u5165\uFF08\u89C6\u89C9\uFF09","inspector.visionPaths":"\u672C\u5730\u56FE\u7247\u8DEF\u5F84\uFF08\u6BCF\u884C\u4E00\u4E2A\uFF09","inspector.visionPlaceholder":"\u4F8B\u5982 C:\\images\\chart.png","inspector.visionHint":"\u8FD0\u884C\u65F6\u8BFB\u53D6\u672C\u5730\u56FE\u7247\u5E76\u4F5C\u4E3A DSH \u56FE\u7247\u5185\u5BB9\u53D1\u9001\uFF1B\u652F\u6301 PNG/JPEG/WebP/GIF\uFF0C\u6700\u591A 8 \u5F20\u3002Dify \u6587\u4EF6\u53D8\u91CF\u4E0D\u8FC1\u79FB\uFF0C\u8FD9\u91CC\u4F7F\u7528\u672C\u5730\u8DEF\u5F84\uFF1B\u6587\u672C\u6A21\u578B\u4F1A\u7531 DSH \u81EA\u52A8\u964D\u7EA7\u4E3A\u5360\u4F4D\u6587\u672C\u3002","inspector.visionEmpty":"\u5DF2\u542F\u7528\u56FE\u7247\u8F93\u5165\uFF0C\u4F46\u672A\u586B\u5199\u56FE\u7247\u8DEF\u5F84\uFF1B\u672C\u6B21\u8FD0\u884C\u4E0D\u4F1A\u53D1\u9001\u56FE\u7247\u3002","inspector.visionDetail":"\u56FE\u7247\u7EC6\u8282","inspector.visionDetailHigh":"\u9AD8","inspector.visionDetailLow":"\u4F4E","inspector.visionDetailHint":"Dify \u517C\u5BB9\u5B57\u6BB5\uFF1B\u5F53\u524D DSH \u7531\u9644\u4EF6\u670D\u52A1\u81EA\u52A8\u5904\u7406\u8BF7\u6C42\u5C3A\u5BF8\uFF0C\u4E0D\u6539\u53D8\u8FD0\u884C\u65F6\u884C\u4E3A\u3002","inspector.messageRole":"\u6D88\u606F\u89D2\u8272","inspector.roleSystem":"\u7CFB\u7EDF","inspector.roleUser":"\u7528\u6237","inspector.roleAssistant":"\u52A9\u624B","inspector.addMessage":"+ \u6DFB\u52A0\u6D88\u606F","inspector.addSystem":"+ \u7CFB\u7EDF","inspector.addUser":"+ \u7528\u6237","inspector.addAssistant":"+ \u52A9\u624B","inspector.moveMessageUp":"\u4E0A\u79FB","inspector.moveMessageDown":"\u4E0B\u79FB","inspector.removeMessage":"\u5220\u9664","inspector.model":"\u6A21\u578B","inspector.modelDefault":"DSH \u9ED8\u8BA4\u6A21\u578B","inspector.modelNone":"\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u6A21\u578B","inspector.endHint":"\u300C\u7ED3\u675F\u300D\u8282\u70B9\u4F1A\u628A\u4E0A\u6E38\u8F93\u51FA\u4F5C\u4E3A\u6700\u7EC8\u7ED3\u679C\u3002","inspector.answer":"\u56DE\u7B54\u5185\u5BB9","inspector.answerHint":"\u652F\u6301\u53D8\u91CF\uFF08\u5982 {{input}}\u3001{{#nodes.<id>.text#}}\uFF09\uFF1B\u300C\u56DE\u7B54\u300D\u662F\u7EC8\u7AEF\u8282\u70B9\uFF0C\u6CA1\u6709\u51FA\u7EBF\uFF1B\u53EF\u540C\u65F6\u5B58\u5728\u591A\u4E2A\u56DE\u7B54\u5206\u652F\u3002","inspector.delete":"\u5220\u9664\u8282\u70B9","inspector.runTo":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","inspector.runToHint":"\u4ECE\u300C\u5F00\u59CB\u300D\u6CBF\u5F53\u524D\u6709\u6548\u8DEF\u5F84\u6267\u884C\u5230\u672C\u8282\u70B9\uFF1B\u4E0D\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E5F\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","inspector.runSingle":"\u4EC5\u8FD0\u884C\u8282\u70B9","inspector.runSingleHint":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF0C\u4E0D\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF1B\u624B\u52A8\u63D0\u4F9B\u8F93\u5165\uFF0C\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","run.title":"\u8FD0\u884C\u7ED3\u679C","run.hint":"\u70B9\u51FB\u300C\u8FD0\u884C\u300D\u6267\u884C\u5DE5\u4F5C\u6D41\u3002","run.empty":"\uFF08\u6A21\u578B\u8FD4\u56DE\u4E3A\u7A7A\uFF09","run.clear":"\u6E05\u7A7A","run.history":"\u5386\u53F2","run.historyTitle":"\u8FD0\u884C\u5386\u53F2","run.historyView":"\u5386\u53F2\u8BB0\u5F55","run.historySuccess":"\u6210\u529F","run.historyFailed":"\u5931\u8D25","run.historyEmpty":"\u6682\u65E0\u8FD0\u884C\u5386\u53F2","run.historyStream":"\u6D41\u5F0F","run.clearHistory":"\u6E05\u7A7A\u5386\u53F2","run.clearHistoryConfirm":"\u786E\u5B9A\u6E05\u7A7A\u5F53\u524D\u5DE5\u4F5C\u6D41\u7684\u5168\u90E8\u8FD0\u884C\u5386\u53F2\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","run.backToResult":"\u8FD4\u56DE\u8FD0\u884C\u7ED3\u679C","run.previewOutput":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","run.previewHint":"\u4EC5\u6267\u884C\u5230\u8BE5\u8282\u70B9\uFF08\u672A\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","run.singleOutput":"\u4EC5\u8FD0\u884C\u8282\u70B9","run.singleHint":"\u4EC5\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF08\u672A\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","single.title":"\u4EC5\u8FD0\u884C\u8282\u70B9","single.desc":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF1B\u4E0D\u4F1A\u8FD0\u884C\u4E0A\u6E38\u6216\u4E0B\u6E38\u8282\u70B9\u3002","single.input":"\u8F93\u5165\uFF08\u4F5C\u4E3A\u8BE5\u8282\u70B9\u7684 input\uFF09","single.note":"\u4E0A\u6E38\u8282\u70B9\u8F93\u51FA\u4E0E\u53D8\u91CF\u4E0A\u4E0B\u6587\u4E3A\u7A7A\uFF1B\u5F15\u7528\u4E0A\u6E38\u8282\u70B9\u6216\u53D8\u91CF\u7684\u6A21\u677F\u53EF\u80FD\u62A5\u9519\u3002","single.run":"\u8FD0\u884C","single.cancel":"\u53D6\u6D88","run.stop":"\u505C\u6B62\u8FD0\u884C","run.cancelled":"\u8FD0\u884C\u5DF2\u53D6\u6D88","monitor.title":"\u8FD0\u884C\u76D1\u63A7","monitor.subtitle":"\u57FA\u4E8E\u4FDD\u7559\u7684\u8FD0\u884C\u5386\u53F2","monitor.retention":"\u6BCF\u5DE5\u4F5C\u6D41\u4FDD\u7559\u6700\u8FD1 20 \u6B21\u8FD0\u884C","monitor.refresh":"\u5237\u65B0","monitor.close":"\u5173\u95ED","monitor.loading":"\u6B63\u5728\u52A0\u8F7D\u76D1\u63A7\u6570\u636E\u2026","monitor.error":"\u76D1\u63A7\u6570\u636E\u52A0\u8F7D\u5931\u8D25","monitor.empty":"\u6682\u65E0\u8FD0\u884C\u6570\u636E","monitor.totalRuns":"\u603B\u8FD0\u884C\u6B21\u6570","monitor.successRate":"\u6210\u529F\u7387","monitor.avgDuration":"\u5E73\u5747\u8017\u65F6","monitor.totalTokens":"Token \u603B\u91CF","monitor.success":"\u6210\u529F","monitor.failed":"\u5931\u8D25","monitor.cancelled":"\u5DF2\u53D6\u6D88","monitor.appsWithRuns":"\u6709\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41","monitor.totalDuration":"\u603B\u8017\u65F6","monitor.inputTokens":"\u8F93\u5165","monitor.outputTokens":"\u8F93\u51FA","monitor.byWorkflow":"\u6309\u5DE5\u4F5C\u6D41","monitor.recentRuns":"\u6700\u8FD1\u8FD0\u884C","monitor.appColumn":"\u5DE5\u4F5C\u6D41","monitor.runs":"\u8FD0\u884C","monitor.rate":"\u6210\u529F\u7387","monitor.avg":"\u5E73\u5747\u8017\u65F6","monitor.tokens":"Token","monitor.lastRun":"\u6700\u8FD1\u8FD0\u884C","kb.title":"\u77E5\u8BC6\u5E93","kb.subtitle":"\u672C\u5730\u6587\u6863 \xB7 \u5206\u5757 \xB7 BM25 \u8BCD\u6CD5\u68C0\u7D22\uFF08v1\uFF09","kb.refresh":"\u5237\u65B0","kb.close":"\u5173\u95ED","kb.name":"\u540D\u79F0","kb.description":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","kb.create":"\u65B0\u5EFA\u77E5\u8BC6\u5E93","kb.empty":"\u8FD8\u6CA1\u6709\u77E5\u8BC6\u5E93\uFF0C\u5148\u521B\u5EFA\u4E00\u4E2A\u3002","kb.selectHint":"\u9009\u62E9\u5DE6\u4FA7\u7684\u77E5\u8BC6\u5E93\u67E5\u770B\u6587\u6863\u4E0E\u68C0\u7D22\u6D4B\u8BD5\u3002","kb.documents":"\u6587\u6863","kb.addDoc":"\u6DFB\u52A0\u6587\u6863","kb.docTitle":"\u6587\u6863\u6807\u9898\uFF08\u53EF\u9009\uFF09","kb.docText":"\u6587\u6863\u5185\u5BB9\uFF08\u7EAF\u6587\u672C\uFF09","kb.docTitlePlaceholder":"\u4F8B\u5982\uFF1A\u4EA7\u54C1\u8BF4\u660E","kb.docTextPlaceholder":"\u7C98\u8D34\u8981\u5165\u5E93\u7684\u7EAF\u6587\u672C\u5185\u5BB9\u2026","kb.docAdd":"\u6DFB\u52A0\u6587\u6863","kb.docDelete":"\u5220\u9664","kb.docDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u6587\u6863\uFF1F","kb.kbDelete":"\u5220\u9664\u77E5\u8BC6\u5E93","kb.kbDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u77E5\u8BC6\u5E93\u53CA\u5176\u5168\u90E8\u6587\u6863\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","kb.chunks":"\u5757","kb.noDocs":"\u6682\u65E0\u6587\u6863","kb.testTitle":"\u68C0\u7D22\u6D4B\u8BD5","kb.query":"\u67E5\u8BE2","kb.queryPlaceholder":"\u8F93\u5165\u8981\u68C0\u7D22\u7684\u95EE\u9898\u6216\u5173\u952E\u8BCD\u2026","kb.topK":"Top K","kb.search":"\u68C0\u7D22","kb.searching":"\u68C0\u7D22\u4E2D\u2026","kb.noHits":"\u6CA1\u6709\u547D\u4E2D\u7ED3\u679C","kb.score":"\u5F97\u5206","kb.totalChunks":"\u603B\u5757\u6570","kb.loading":"\u52A0\u8F7D\u4E2D\u2026","kb.nameRequired":"\u8BF7\u8F93\u5165\u77E5\u8BC6\u5E93\u540D\u79F0","kb.textRequired":"\u8BF7\u8F93\u5165\u6587\u6863\u5185\u5BB9","kb.queryRequired":"\u8BF7\u8F93\u5165\u67E5\u8BE2\u5185\u5BB9","kb.pickFile":"\u8BFB\u53D6\u6587\u672C\u6587\u4EF6","kb.pickFileHint":"\u652F\u6301 .txt / .md / .json / .csv / .log\uFF08\u2264300,000 \u5B57\u7B26\uFF09","kb.fileEmpty":"\u6587\u4EF6\u5185\u5BB9\u4E3A\u7A7A","kb.fileTooLarge":"\u6587\u4EF6\u8D85\u8FC7 300,000 \u5B57\u7B26\u4E0A\u9650","kb.fileReadFailed":"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25","run.step":"\u8282\u70B9","run.output":"\u6700\u7EC8\u8F93\u51FA","run.live":"\u5B9E\u65F6\u8F93\u51FA","run.liveWaiting":"\u7B49\u5F85\u6A21\u578B\u8F93\u51FA\u2026","run.reasoning":"\u63A8\u7406\u8FC7\u7A0B","run.citations":"\u5F15\u7528\u6765\u6E90","run.nodeRunning":"\u6267\u884C\u4E2D\u2026","run.nodeDone":"\u5B8C\u6210","run.nodeError":"\u5F02\u5E38","run.retrying":"\u91CD\u8BD5\u4E2D","run.retries":"\u91CD\u8BD5","run.fallbackDefault":"\u9ED8\u8BA4\u503C","run.fallbackFailBranch":"\u5F02\u5E38\u5206\u652F","run.defaultInput":"\u8BF7\u8F93\u5165\u8981\u5904\u7406\u7684\u5185\u5BB9","run.confirmReload":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u91CD\u65B0\u52A0\u8F7D\uFF1F","status.loading":"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u2026","status.saved":"\u5DF2\u4FDD\u5B58","status.running":"\u6B63\u5728\u8FD0\u884C\u2026","status.runningTo":"\u6B63\u5728\u8FD0\u884C\u5230\u8282\u70B9","status.runningSingle":"\u6B63\u5728\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.done":"\u8FD0\u884C\u5B8C\u6210","status.ranTo":"\u5DF2\u8FD0\u884C\u5230\u8282\u70B9","status.ranSingle":"\u5DF2\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.dirty":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","palette.section.basic":"\u57FA\u7840","palette.section.model":"\u6A21\u578B","palette.section.logic":"\u903B\u8F91\u4E0E\u6570\u636E","palette.template":"\u6A21\u677F","palette.templateDesc":"\u62FC\u88C5\u6587\u672C\u4E0E\u53D8\u91CF","palette.ifElse":"\u6761\u4EF6\u5206\u652F","palette.ifElseDesc":"\u6309\u6761\u4EF6\u8D70 true / false \u5206\u652F","palette.assigner":"\u53D8\u91CF\u8D4B\u503C","palette.assignerDesc":"\u5199\u5165\u5DE5\u4F5C\u6D41\u53D8\u91CF\u4F9B\u4E0B\u6E38\u5F15\u7528","inspector.nodeId":"\u8282\u70B9 ID","inspector.template":"\u6A21\u677F","inspector.templateHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.text#}}\u3001{{#vars.<name>#}}\u3002","inspector.varHint":"\u53D8\u91CF\u5199\u6CD5\uFF1A{{input}} \u4E3A\u4E0A\u6E38\u8F93\u51FA\uFF1B{{#nodes.<id>.text#}} \u5F15\u7528\u8282\u70B9\u8F93\u51FA\uFF1B{{#vars.<name>#}} \u5F15\u7528\u53D8\u91CF\u3002","inspector.ifElseHint":"\u6761\u4EF6\u6210\u7ACB\u8D70 true \u51FA\u53E3\uFF0C\u5426\u5219\u8D70 false \u51FA\u53E3\u3002","inspector.logic":"\u6761\u4EF6\u7EC4\u5408","inspector.logicAnd":"\u5168\u90E8\u6EE1\u8DB3\uFF08AND\uFF09","inspector.logicOr":"\u4EFB\u4E00\u6EE1\u8DB3\uFF08OR\uFF09","inspector.condition":"\u6761\u4EF6","inspector.conditionLeft":"\u5DE6\u503C","inspector.conditionOperator":"\u6BD4\u8F83","inspector.conditionRight":"\u53F3\u503C","inspector.addCondition":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.remove":"\u5220\u9664","inspector.assignments":"\u53D8\u91CF\u8D4B\u503C","inspector.assignmentName":"\u53D8\u91CF\u540D","inspector.assignmentValue":"\u503C","inspector.addAssignment":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.assignerHint":"\u6309\u987A\u5E8F\u8D4B\u503C\uFF0C\u4E0B\u6E38\u53EF\u7528 {{#vars.<name>#}} \u8BFB\u53D6\u3002","operator.equals":"\u7B49\u4E8E","operator.notEquals":"\u4E0D\u7B49\u4E8E","operator.contains":"\u5305\u542B","operator.notContains":"\u4E0D\u5305\u542B","operator.startsWith":"\u5F00\u5934\u662F","operator.endsWith":"\u7ED3\u5C3E\u662F","operator.isEmpty":"\u4E3A\u7A7A","operator.isNotEmpty":"\u4E0D\u4E3A\u7A7A","operator.gt":"\u5927\u4E8E\uFF08\u6570\u5B57\uFF09","operator.lt":"\u5C0F\u4E8E\uFF08\u6570\u5B57\uFF09","operator.gte":"\u5927\u4E8E\u7B49\u4E8E","operator.lte":"\u5C0F\u4E8E\u7B49\u4E8E","run.variables":"\u53D8\u91CF","run.branchTrue":"true \u5206\u652F","run.branchFalse":"false \u5206\u652F","palette.section.code":"\u4EE3\u7801\u4E0E\u7F51\u7EDC","palette.code":"\u4EE3\u7801","palette.codeDesc":"\u8FD0\u884C Python / JavaScript \u7247\u6BB5","palette.http":"HTTP","palette.httpDesc":"\u53D1\u8D77\u53D7\u63A7 HTTP \u8BF7\u6C42","palette.agentDesc":"\u8FD0\u884C\u771F\u5B9E DSH Agent\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09","palette.section.knowledge":"\u77E5\u8BC6\u5E93","palette.knowledge":"\u77E5\u8BC6\u68C0\u7D22","palette.knowledgeDesc":"\u4ECE\u672C\u5730\u77E5\u8BC6\u5E93\u68C0\u7D22\u76F8\u5173\u6587\u6863\u5757","inspector.language":"\u8BED\u8A00","inspector.code":"\u4EE3\u7801","inspector.codeHint":"\u5B9A\u4E49 main(inputs) \u5E76\u8FD4\u56DE JSON \u53EF\u5E8F\u5217\u5316\u5BF9\u8C61\uFF1Binputs \u542B input\uFF08\u4E0A\u6E38\u6587\u672C\uFF09\u3001vars\uFF08\u5DE5\u4F5C\u6D41\u53D8\u91CF\uFF09\u3001nodes\uFF08\u5DF2\u6267\u884C\u8282\u70B9\u8F93\u51FA\uFF09\u3002","inspector.method":"\u65B9\u6CD5","inspector.url":"URL","inspector.headers":"Request Headers","inspector.headerName":"Header \u540D","inspector.headerValue":"\u503C","inspector.addHeader":"+ \u6DFB\u52A0 Header","inspector.body":"\u8BF7\u6C42\u4F53","inspector.timeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.httpHint":"URL / Header / Body \u652F\u6301\u53D8\u91CF\uFF1B\u4E0D\u8DDF\u968F\u91CD\u5B9A\u5411\uFF1B\u7981\u6B62\u8BBF\u95EE\u672C\u673A\u4E0E\u5185\u7F51\u5730\u5740\u3002","inspector.modelDefaultOption":"DSH \u9ED8\u8BA4\u6A21\u578B\uFF08\u8DDF\u968F\u8BBE\u7F6E\uFF09","inspector.modelOverrideHint":"\u7559\u7A7A\u5219\u4F7F\u7528 DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u9009\u62E9\u8282\u70B9\u7EA7\u6A21\u578B\u8986\u76D6\uFF0C\u5E76\u8BBE\u7F6E\u6E29\u5EA6\u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.modelVariableMode":"\u4F7F\u7528\u5DE5\u4F5C\u6D41\u73AF\u5883\u53D8\u91CF\u6A21\u578B\uFF08\u5171\u4EAB\uFF09","inspector.modelVariable":"\u6A21\u578B\u53D8\u91CF","inspector.modelVariableMissingOption":"\u7F3A\u5C11\u53D8\u91CF","inspector.modelVariableMissingHint":"\u5F15\u7528\u7684\u6A21\u578B\u53D8\u91CF\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5728\u300C\u6A21\u578B\u53D8\u91CF\u300D\u9762\u677F\u4E2D\u521B\u5EFA\u6216\u91CD\u65B0\u9009\u62E9\u3002","inspector.modelVariableBound":"\u751F\u6548\u6A21\u578B\uFF1A","inspector.modelVariableParamsOverride":"\u53C2\u6570\u6765\u81EA\u53D8\u91CF","inspector.modelVariableParamsOverrideHint":"\u8BE5\u6A21\u578B\u53D8\u91CF\u5DF2\u914D\u7F6E completion \u53C2\u6570\uFF0C\u8282\u70B9\u7EA7\u6E29\u5EA6/\u6700\u5927 Token/\u63A8\u7406\u5F3A\u5EA6\u5C06\u88AB\u5FFD\u7565\u3002","inspector.modelVariableHint":"\u6A21\u578B\u53D8\u91CF\u7531\u591A\u4E2A LLM \u8282\u70B9\u5171\u4EAB\uFF1B\u4FEE\u6539\u540E\u6240\u6709\u5F15\u7528\u8282\u70B9\u4F1A\u4E00\u8D77\u66F4\u65B0\u3002\u672A\u914D\u7F6E completion \u53C2\u6570\u65F6\uFF0C\u8282\u70B9\u7684\u6E29\u5EA6/Token/\u63A8\u7406\u5F3A\u5EA6\u4ECD\u4F5C\u4E3A\u56DE\u9000\u3002","inspector.manageModelVariables":"\u7BA1\u7406\u6A21\u578B\u53D8\u91CF","inspector.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","inspector.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","inspector.maxTokens":"\u6700\u5927\u8F93\u51FA Token\uFF08\u53EF\u9009\uFF09","inspector.separateReasoning":"\u542F\u7528 <think> \u63A8\u7406\u6807\u7B7E\u5206\u79BB","inspector.separateReasoningHint":"\u5F00\u542F\u540E\uFF0C<think>\u2026</think> \u5185\u5BB9\u4ECE text \u79FB\u5165 reasoning_content\uFF1BDSH \u539F\u751F reasoning \u59CB\u7EC8\u5355\u72EC\u8F93\u51FA\u3002","inspector.llmParamsHint":"DSH LLM \u670D\u52A1\u5F53\u524D\u652F\u6301 temperature\u3001max_tokens\u3001reasoning_effort\uFF1Btop_p\u3001\u9891\u7387\u60E9\u7F5A\u3001\u5B58\u5728\u60E9\u7F5A\u3001stop \u76EE\u524D\u4E0D\u53EF\u7528\u3002","inspector.structuredOutput":"\u542F\u7528\u7ED3\u6784\u5316\u8F93\u51FA","inspector.structuredOutputHint":"DSH \u5F53\u524D\u6CA1\u6709\u539F\u751F response_format\uFF1A\u542F\u7528\u540E\u4F1A\u628A JSON Schema \u52A0\u5165\u63D0\u793A\u8BCD\uFF0C\u5E76\u5BF9\u6A21\u578B\u8F93\u51FA\u505A JSON \u89E3\u6790\u4E0E Schema \u6821\u9A8C\uFF1B\u4E0D\u7B26\u5408\u65F6\u8282\u70B9\u5931\u8D25\u3002","inspector.schemaFields":"\u5B57\u6BB5","inspector.schemaJson":"JSON Schema","inspector.schemaAi":"AI \u751F\u6210","inspector.schemaAiHint":"\u7528\u81EA\u7136\u8BED\u8A00\u63CF\u8FF0\u9700\u8981\u8F93\u51FA\u7684\u5B57\u6BB5\u3001\u7C7B\u578B\u548C\u5FC5\u586B\u9879\uFF0C\u7531\u5F53\u524D LLM \u8282\u70B9\u6A21\u578B\uFF08\u672A\u6307\u5B9A\u5219\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF09\u751F\u6210 JSON Schema\uFF1B\u751F\u6210\u7ED3\u679C\u4F1A\u66FF\u6362\u5F53\u524D Schema\u3002","inspector.schemaAiPlaceholder":"\u4F8B\u5982\uFF1A\u63D0\u53D6\u4EA7\u54C1\u8BC4\u8BBA\u7684\u60C5\u611F\uFF08positive/negative/neutral\uFF09\u3001\u7F6E\u4FE1\u5EA6 0\u20131 \u548C\u7B80\u77ED\u6458\u8981\u3002","inspector.schemaAiDescription":"Schema \u9700\u6C42\u63CF\u8FF0","inspector.schemaAiGenerate":"\u751F\u6210 JSON Schema","inspector.schemaAiGenerating":"\u751F\u6210\u4E2D\u2026","inspector.schemaAiDescriptionRequired":"\u8BF7\u5148\u63CF\u8FF0\u60F3\u8981\u8F93\u51FA\u7684\u5B57\u6BB5","inspector.schemaAiResultHint":"\u751F\u6210\u540E\u4F1A\u81EA\u52A8\u5207\u6362\u5230 JSON Schema \u9875\uFF0C\u53EF\u7EE7\u7EED\u4FEE\u6539\uFF1B\u4E5F\u53EF\u4EE5\u5207\u56DE\u300C\u5B57\u6BB5\u300D\u9875\u8C03\u6574\u9876\u5C42\u5B57\u6BB5\u3002","inspector.schemaAddField":"+ \u6DFB\u52A0\u5B57\u6BB5","inspector.schemaRemoveField":"\u5220\u9664","inspector.schemaFieldName":"\u5B57\u6BB5\u540D","inspector.schemaFieldType":"\u7C7B\u578B","inspector.schemaFieldDescription":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","inspector.schemaFieldRequired":"\u5FC5\u586B","inspector.schemaFieldEnumValues":"\u679A\u4E3E\u503C\uFF08\u9017\u53F7\u5206\u9694\uFF09","inspector.schemaEmpty":"\u5C1A\u672A\u914D\u7F6E Schema","inspector.schemaInvalidPrefix":"Schema \u4E0D\u5408\u6CD5\uFF1A","inspector.schemaMustObject":"Schema \u5FC5\u987B\u662F\u4E00\u4E2A JSON \u5BF9\u8C61","inspector.schemaFieldsUnsupported":"\u5F53\u524D Schema \u65E0\u6CD5\u7528\u5B57\u6BB5\u7F16\u8F91\u5668\u5C55\u793A\uFF08\u6839\u9700\u4E3A object \u4E14 properties \u4E3A\u5BF9\u8C61\uFF09\uFF0C\u8BF7\u5728 JSON Schema \u4E2D\u7F16\u8F91\u3002","inspector.structuredOutputResultHint":"\u8FD0\u884C\u6210\u529F\u540E\uFF0C\u6821\u9A8C\u540E\u7684 JSON \u4F5C\u4E3A text \u4E0E structured_output \u5B57\u6BB5\u8F93\u51FA\uFF1B\u9876\u5C42\u5B57\u6BB5\u53EF\u7528 {{#nodes.<id>.structured_output.<field>#}} \u5F15\u7528\u3002","inspector.errorHandling":"\u5F02\u5E38\u5904\u7406","inspector.errorHandlingHint":"\u91CD\u8BD5\u8017\u5C3D\u540E\u6309\u7B56\u7565\u7EE7\u7EED\uFF1B\u5F02\u5E38\u5206\u652F\u9700\u8981\u4ECE\u8282\u70B9\u4E0B\u65B9\u7684\u300C\u5F02\u5E38\u300D\u51FA\u53E3\u8FDE\u63A5\u5230\u5904\u7406\u8282\u70B9\u3002","inspector.retryOnFailure":"\u5931\u8D25\u65F6\u91CD\u8BD5","inspector.retryMax":"\u6700\u5927\u91CD\u8BD5\u6B21\u6570\uFF081\u201310\uFF09","inspector.retryInterval":"\u91CD\u8BD5\u95F4\u9694\uFF08\u6BEB\u79D2\uFF0C100\u20135000\uFF09","inspector.retryBackoff":"\u6307\u6570\u9000\u907F","inspector.retryBackoffHint":"\u5F00\u542F\u540E\u6BCF\u6B21\u91CD\u8BD5\u7684\u7B49\u5F85\u65F6\u95F4\u6309\u9000\u907F\u4E58\u6570\u9012\u589E\uFF0C\u5E76\u53D7\u6700\u5927\u95F4\u9694\u9650\u5236\uFF1B\u5173\u95ED\u65F6\u4F7F\u7528\u56FA\u5B9A\u95F4\u9694\u3002","inspector.retryMultiplier":"\u9000\u907F\u4E58\u6570\uFF081\u201310\uFF09","inspector.retryMaxInterval":"\u6700\u5927\u9000\u907F\u95F4\u9694\uFF08\u6BEB\u79D2\uFF09","inspector.retryHint":"\u4EC5\u7F51\u7EDC\u3001\u6A21\u578B\u670D\u52A1\u3001\u8D85\u65F6\u4E0E 5xx \u7B49\u77AC\u65F6\u5931\u8D25\u4F1A\u81EA\u52A8\u91CD\u8BD5\uFF1B\u53D6\u6D88\u548C\u786E\u5B9A\u6027\u914D\u7F6E\u9519\u8BEF\u4E0D\u91CD\u8BD5\u3002","inspector.errorStrategy":"\u5F02\u5E38\u5904\u7406\u7B56\u7565","inspector.errorStrategyNone":"\u4E2D\u65AD\u8FD0\u884C\uFF08\u9ED8\u8BA4\uFF09","inspector.errorStrategyDefault":"\u4F7F\u7528\u9ED8\u8BA4\u503C\u7EE7\u7EED","inspector.errorStrategyFailBranch":"\u8D70\u5F02\u5E38\u5206\u652F","inspector.defaultValues":"\u5931\u8D25\u65F6\u7684\u9ED8\u8BA4\u8F93\u51FA","inspector.defaultValuesHint":"\u4EC5\u7B56\u7565\u4E3A\u300C\u4F7F\u7528\u9ED8\u8BA4\u503C\u7EE7\u7EED\u300D\u65F6\u751F\u6548\uFF1Btext \u4F5C\u4E3A\u4E0B\u4E00\u8282\u70B9\u7684\u8F93\u5165\uFF0C\u5176\u5B83\u5B57\u6BB5\u901A\u8FC7 {{#nodes.<id>.<\u5B57\u6BB5>#}} \u5F15\u7528\u3002","inspector.defaultValueAdd":"+ \u6DFB\u52A0\u9ED8\u8BA4\u8F93\u51FA","inspector.defaultValueRemove":"\u5220\u9664","inspector.defaultValueKey":"\u8F93\u51FA\u5B57\u6BB5","inspector.defaultValueType":"\u7C7B\u578B","inspector.defaultValueValue":"\u9ED8\u8BA4\u503C","inspector.defaultValueKeyPlaceholder":"\u5B57\u6BB5\u540D","inspector.failBranchHint":"\u8BF7\u628A\u8282\u70B9\u4E0B\u65B9\u7684\u300C\u5F02\u5E38\u300D\u51FA\u53E3\u8FDE\u63A5\u5230\u5904\u7406\u8282\u70B9\u3002\u53D1\u751F\u5931\u8D25\u65F6\uFF0C\u8BE5\u8282\u70B9\u4F1A\u8F93\u51FA error_message\uFF08\u9519\u8BEF\u4FE1\u606F\uFF09\u548C error_type\uFF08\u9519\u8BEF\u4EE3\u7801\uFF09\uFF0C\u5E76\u6CBF\u5F02\u5E38\u5206\u652F\u7EE7\u7EED\u3002","inspector.defaultValueErrorsHint":"\u5931\u8D25\u65F6\u8FD8\u4F1A\u81EA\u52A8\u8F93\u51FA error_message \u4E0E error_type\uFF1B\u9ED8\u8BA4\u503C\u7684\u7C7B\u578B\u4FE1\u606F\u4F1A\u4FDD\u7559\u5728 Dify DSL \u4E2D\u3002","inspector.vars":"\u53EF\u7528\u53D8\u91CF","inspector.varInput":"\u4E0A\u6E38\u8F93\u51FA","inspector.varPrefix":"\u53D8\u91CF","inspector.copied":"\u5DF2\u590D\u5236\uFF1A","inspector.copyFailed":"\u590D\u5236\u5931\u8D25\uFF08\u526A\u8D34\u677F\u4E0D\u53EF\u7528\uFF09","inspector.copyVar":"\u70B9\u51FB\u590D\u5236\u5F15\u7528","inspector.agentTask":"\u4EFB\u52A1 / Prompt","inspector.agentTaskHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u4F1A\u4F5C\u4E3A\u7528\u6237\u6D88\u606F\u53D1\u9001\u7ED9 DSH Agent\u3002","inspector.agentPreset":"Agent Preset\uFF08\u53EF\u9009\uFF09","inspector.agentPresetHint":"\u7559\u7A7A\u4F7F\u7528\u90E8\u7F72\u9ED8\u8BA4\uFF08standard\uFF09\uFF1B\u4F8B\u5982 standard / minimal / ptc / cordis\uFF08\u4EE5\u672C\u673A preset \u4E3A\u51C6\uFF09\u3002","inspector.agentCwd":"\u5DE5\u4F5C\u76EE\u5F55\uFF08\u53EF\u9009\uFF09","inspector.agentCwdHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u5DE5\u4F5C\u76EE\u5F55\uFF1BAgent \u7684\u5DE5\u5177\u5C06\u5728\u6B64\u76EE\u5F55\u6267\u884C\u3002","inspector.agentTimeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.agentMaxSteps":"\u6700\u5927\u6B65\u6570\uFF08\u53EF\u9009\uFF0C\u8F6F\u4E0A\u9650\uFF09","inspector.agentModelNote":"Agent \u8282\u70B9\u652F\u6301\u8282\u70B9\u7EA7\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6\u8986\u76D6\uFF1B\u672A\u8BBE\u7F6E\u65F6\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\u3002","inspector.agentHint":"\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\u7B49\u5F85\uFF0C\u5728\u8D85\u65F6\u524D\u5230\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u3002","env.title":"\u6A21\u578B\u53D8\u91CF\uFF08\u73AF\u5883\u53D8\u91CF LLM \u7C7B\u578B\uFF09","env.subtitle":"\u591A\u4E2A LLM \u8282\u70B9\u53EF\u5F15\u7528\u540C\u4E00\u4E2A\u53D8\u91CF\uFF1B\u4FEE\u6539\u53D8\u91CF\u540E\u5F15\u7528\u8282\u70B9\u5171\u4EAB\u65B0\u6A21\u578B\u3002\u5F53\u524D\u4EC5\u652F\u6301 LLM \u7C7B\u578B\u3002","env.empty":"\u8FD8\u6CA1\u6709\u6A21\u578B\u53D8\u91CF","env.new":"+ \u65B0\u5EFA\u6A21\u578B\u53D8\u91CF","env.name":"\u53D8\u91CF\u540D","env.namePlaceholder":"\u4F8B\u5982 SHARED_MODEL","env.nameHint":"\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u4EC5\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\uFF1B\u6539\u540D\u4F1A\u81EA\u52A8\u540C\u6B65\u5F15\u7528\u5B83\u7684\u8282\u70B9\u3002","env.model":"\u6A21\u578B\uFF08provider / model\uFF09","env.modelPlaceholder":"\u9009\u62E9 DSH \u6A21\u578B","env.modelMissing":"\u8BF7\u9009\u62E9 provider/model\uFF08\u5F53\u524D\u4E3A\u7A7A\uFF09","env.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","env.maxTokens":"\u6700\u5927\u8F93\u51FA Token\uFF08\u53EF\u9009\uFF09","env.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","env.completionHint":"\u4EFB\u586B\u4E00\u4E2A\u53C2\u6570\u5373\u8986\u76D6\u5F15\u7528\u8282\u70B9\u7684\u6E29\u5EA6/\u6700\u5927 Token/\u63A8\u7406\u5F3A\u5EA6\uFF1B\u5168\u90E8\u7559\u7A7A\u5219\u4F7F\u7528\u5404\u8282\u70B9\u81EA\u5DF1\u7684\u53C2\u6570\u3002","env.description":"\u8BF4\u660E\uFF08\u53EF\u9009\uFF09","env.delete":"\u5220\u9664\u53D8\u91CF","env.deleteHint":"\u5220\u9664\u4F1A\u628A\u5F15\u7528\u8BE5\u53D8\u91CF\u7684 LLM \u8282\u70B9\u5207\u56DE\u8282\u70B9\u6A21\u578B\uFF08\u4E0D\u518D\u5F15\u7528\u53D8\u91CF\uFF09\u3002","env.close":"\u5173\u95ED","inspector.knowledgeBase":"\u77E5\u8BC6\u5E93","inspector.knowledgeNone":"\u672A\u9009\u62E9\u77E5\u8BC6\u5E93","inspector.knowledgeBaseHint":"\u9009\u62E9\u672C\u5730\u77E5\u8BC6\u5E93\uFF1B\u9700\u5148\u5728\u300C\u77E5\u8BC6\u5E93\u300D\u9762\u677F\u521B\u5EFA\u5E76\u6DFB\u52A0\u6587\u6863\u3002","inspector.knowledgeManage":"\u7BA1\u7406\u77E5\u8BC6\u5E93","inspector.knowledgeQuery":"\u67E5\u8BE2\u6A21\u677F","inspector.knowledgeQueryHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.knowledgeTopK":"Top K\uFF081\u201310\uFF09","inspector.knowledgeThreshold":"\u5F97\u5206\u9608\u503C\uFF08\u53EF\u9009\uFF09","inspector.knowledgeHint":"\u6309 [n] \u6807\u9898 (chunk, score) \u4E0E\u6B63\u6587\u683C\u5F0F\u5316\u68C0\u7D22\u7ED3\u679C\u4F5C\u4E3A\u8F93\u51FA\u6587\u672C\uFF1B\u65E0\u547D\u4E2D\u65F6\u8F93\u51FA\u4E3A\u7A7A\u3002\u4E5F\u53EF\u5728\u4E0B\u6E38\u5F15\u7528 sources / count \u5B57\u6BB5\u3002"},Ix={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"Save","toolbar.run":"Run","toolbar.stop":"Stop","toolbar.monitor":"Monitor","toolbar.knowledge":"Knowledge","toolbar.modelVars":"Model variables","toolbar.modelVarsTitle":"Workflow environment variables (LLM)","toolbar.reload":"Reload","toolbar.untitled":"New workflow","toolbar.dirty":"Unsaved","toolbar.saved":"Saved","toolbar.default":"Default template","toolbar.apps":"Workflows","toolbar.new":"New","toolbar.duplicate":"Duplicate","toolbar.duplicateConfirm":"There are unsaved changes; the saved version will be duplicated. Continue?","toolbar.delete":"Delete","toolbar.undo":"Undo","toolbar.redo":"Redo","toolbar.deleteConfirm":"Delete the current workflow? This cannot be undone.","toolbar.switchConfirm":"There are unsaved changes. Switch workflows anyway?","toolbar.import":"Import DSL","toolbar.export":"Export DSL","toolbar.importConfirm":"Importing a Dify DSL replaces the current canvas. Unsaved changes will be lost. Continue?","toolbar.imported":"Dify DSL imported (not saved yet)","toolbar.exported":"Dify DSL exported","toolbar.loading":"Loading\u2026","palette.title":"Nodes","palette.start":"Start","palette.llm":"LLM","palette.agent":"Agent","palette.end":"End","palette.answer":"Answer","palette.startDesc":"Workflow entry and user input","palette.llmDesc":"Call a DSH model","palette.endDesc":"Emit the final result","palette.answerDesc":"Terminal answer output (Chatflow style)","palette.hint":"Click or drag a node onto the canvas, then connect handles. Select a node to edit it on the right.","palette.clickHint":"Click to add or drag onto the canvas","inspector.title":"Node properties","inspector.empty":"Select a node to edit its properties. Backspace / Delete removes the selected node or edge.","inspector.titleField":"Node name","inspector.input":"User input","inspector.systemPrompt":"System prompt (optional)","inspector.prompt":"Prompt template","inspector.promptHint":"Use {{input}} for the upstream text.","inspector.promptMessages":"Prompt messages","inspector.promptMessagesHint":"Each message supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; system messages usually come first.","inspector.jinja2":"Jinja2","inspector.jinja2ToggleTitle":"Switch this message between plain text and Jinja2","inspector.jinja2ModeHint":"Jinja2 templates (Nunjucks dialect) use mapped input variables; when enabled this message is rendered as Jinja2.","inspector.jinja2Placeholder":"e.g. {% for item in items %}{{ loop.index }}. {{ item }}{% endfor %}","inspector.jinja2Vars":"Jinja2 input variables","inspector.jinja2VarsHint":"Map workflow values to Jinja2 variables; use {{ name }} in the template. Each value must be a single reference (like {{input}} or {{#nodes.<id>.<field>#}}); JSON arrays/objects are parsed automatically. The template only sees these mapped variables (input/nodes/vars are not implicitly available); renaming a variable rewrites its name in templates.","inspector.jinja2VarName":"Variable name","inspector.jinja2VarValue":"Reference","inspector.jinja2VarNamePlaceholder":"e.g. items","inspector.jinja2VarValuePlaceholder":"e.g. {{input}}","inspector.jinja2AddVar":"+ Add input variable","inspector.jinja2RemoveVar":"Remove","inspector.jinja2NoVars":"No input variables mapped yet; the template can only use constants.","inspector.context":"Context","inspector.contextEnabled":"Enable context variable","inspector.contextVariable":"Context variable","inspector.contextPlaceholder":"e.g. {{#nodes.knowledge_1.result#}}","inspector.contextHint":"Choose one upstream variable as context (such as a knowledge-retrieval result/text). {{#context#}} in normal prompt messages is replaced with its value. Jinja2 messages are not substituted automatically; map it explicitly as an input variable.","inspector.contextInsert":"Insert {{#context#}} into the last plain user message","inspector.contextNotUsed":"Context is enabled, but no plain prompt message contains {{#context#}}; it will not enter the prompt, although citations are still emitted.","inspector.contextPlaceholderDisabled":"The prompt contains {{#context#}}, but context is disabled; it will render as empty text.","inspector.contextMissingVariable":"Context is enabled but no variable is selected; it will render as empty context.","inspector.contextCitationsHint":"When context references a knowledge-retrieval node, its sources become the LLM citations field and are shown in the run result.","inspector.vision":"Vision (image input)","inspector.visionEnabled":"Enable image input (vision)","inspector.visionPaths":"Local image paths (one per line)","inspector.visionPlaceholder":"e.g. C:\\images\\chart.png","inspector.visionHint":"Local images are read at run time and sent as DSH image content; PNG/JPEG/WebP/GIF, up to 8 images. Dify file variables are not migrated; this uses local paths. Text-only models receive DSH text placeholders.","inspector.visionEmpty":"Vision is enabled, but no image paths are configured; this run sends no images.","inspector.visionDetail":"Image detail","inspector.visionDetailHigh":"High","inspector.visionDetailLow":"Low","inspector.visionDetailHint":"Dify-compatible field; DSH currently sizes request images through its attachment service, so this does not change runtime behavior.","inspector.messageRole":"Message role","inspector.roleSystem":"System","inspector.roleUser":"User","inspector.roleAssistant":"Assistant","inspector.addMessage":"+ Add message","inspector.addSystem":"+ System","inspector.addUser":"+ User","inspector.addAssistant":"+ Assistant","inspector.moveMessageUp":"Move up","inspector.moveMessageDown":"Move down","inspector.removeMessage":"Remove","inspector.model":"Model","inspector.modelDefault":"DSH default model","inspector.modelNone":"No model available","inspector.endHint":"The End node emits the upstream output as the final result.","inspector.answer":"Answer","inspector.answerHint":"Supports variables (for example {{input}}, {{#nodes.<id>.text#}}); Answer is a terminal node with no outgoing edge. Multiple answer branches are allowed.","inspector.delete":"Delete node","inspector.runTo":"Run to this node","inspector.runToHint":"Execute from Start along the active path up to this node; later nodes are skipped and no run-history entry is written.","inspector.runSingle":"Run node only","inspector.runSingleHint":"Execute only this node (no upstream/downstream); provide input manually and no run-history entry is written.","run.title":"Run result","run.hint":"Click Run to execute the workflow.","run.empty":"(empty model response)","run.clear":"Clear","run.history":"History","run.historyTitle":"Run history","run.historyView":"History","run.historySuccess":"success","run.historyFailed":"failed","run.historyEmpty":"No runs recorded yet","run.historyStream":"stream","run.clearHistory":"Clear history","run.clearHistoryConfirm":"Clear all run history for this workflow? This cannot be undone.","run.backToResult":"Back to result","run.previewOutput":"Stopped at node","run.previewHint":"Executed only up to this node (later nodes skipped; no run-history entry)","run.singleOutput":"Node only","run.singleHint":"Executed only this node (no upstream/downstream; no run-history entry)","single.title":"Run node only","single.desc":"Only the selected node runs; upstream and downstream nodes are skipped.","single.input":"Input (passed as this node's input)","single.note":"Upstream outputs and variables are empty; templates referencing them may fail.","single.run":"Run","single.cancel":"Cancel","run.stop":"Stop run","run.cancelled":"Run cancelled","monitor.title":"Run monitoring","monitor.subtitle":"Based on retained run history","monitor.retention":"Most recent 20 runs per workflow","monitor.refresh":"Refresh","monitor.close":"Close","monitor.loading":"Loading monitoring data\u2026","monitor.error":"Failed to load monitoring data","monitor.empty":"No run data yet","monitor.totalRuns":"Total runs","monitor.successRate":"Success rate","monitor.avgDuration":"Avg duration","monitor.totalTokens":"Total tokens","monitor.success":"success","monitor.failed":"failed","monitor.cancelled":"cancelled","monitor.appsWithRuns":"workflows with runs","monitor.totalDuration":"total time","monitor.inputTokens":"in","monitor.outputTokens":"out","monitor.byWorkflow":"By workflow","monitor.recentRuns":"Recent runs","monitor.appColumn":"Workflow","monitor.runs":"Runs","monitor.rate":"Success","monitor.avg":"Avg","monitor.tokens":"Tokens","monitor.lastRun":"Last run","kb.title":"Knowledge base","kb.subtitle":"Local documents \xB7 chunking \xB7 BM25 lexical retrieval (v1)","kb.refresh":"Refresh","kb.close":"Close","kb.name":"Name","kb.description":"Description (optional)","kb.create":"Create knowledge base","kb.empty":"No knowledge bases yet. Create one first.","kb.selectHint":"Select a knowledge base on the left to manage documents and test retrieval.","kb.documents":"Documents","kb.addDoc":"Add document","kb.docTitle":"Document title (optional)","kb.docText":"Document text (plain text)","kb.docTitlePlaceholder":"e.g. Product notes","kb.docTextPlaceholder":"Paste plain text to ingest\u2026","kb.docAdd":"Add document","kb.docDelete":"Delete","kb.docDeleteConfirm":"Delete this document?","kb.kbDelete":"Delete knowledge base","kb.kbDeleteConfirm":"Delete this knowledge base and all its documents? This cannot be undone.","kb.chunks":"chunks","kb.noDocs":"No documents yet","kb.testTitle":"Retrieval test","kb.query":"Query","kb.queryPlaceholder":"Enter a question or keywords\u2026","kb.topK":"Top K","kb.search":"Search","kb.searching":"Searching\u2026","kb.noHits":"No hits","kb.score":"score","kb.totalChunks":"total chunks","kb.loading":"Loading\u2026","kb.nameRequired":"Enter a knowledge base name.","kb.textRequired":"Enter document text.","kb.queryRequired":"Enter a query.","kb.pickFile":"Read text file","kb.pickFileHint":"Supports .txt / .md / .json / .csv / .log (up to 300,000 chars)","kb.fileEmpty":"The file is empty.","kb.fileTooLarge":"The file exceeds the 300,000 character limit.","kb.fileReadFailed":"Failed to read the file.","run.step":"Node","run.output":"Final output","run.live":"Streaming","run.liveWaiting":"Waiting for model output\u2026","run.reasoning":"Reasoning","run.citations":"Citations","run.nodeRunning":"running\u2026","run.nodeDone":"done","run.nodeError":"error","run.retrying":"retrying","run.retries":"retries","run.fallbackDefault":"default value","run.fallbackFailBranch":"fail branch","run.defaultInput":"Enter the text to process","run.confirmReload":"There are unsaved changes. Reload anyway?","status.loading":"Loading workflow\u2026","status.saved":"Saved","status.running":"Running\u2026","status.runningTo":"Running to","status.runningSingle":"Running node only","status.done":"Run finished","status.ranTo":"Stopped at","status.ranSingle":"Ran node only","status.dirty":"Unsaved changes","palette.section.basic":"Basic","palette.section.model":"Model","palette.section.logic":"Logic & data","palette.template":"Template","palette.templateDesc":"Compose text and variables","palette.ifElse":"If / else","palette.ifElseDesc":"Route to true / false branches","palette.assigner":"Variable assigner","palette.assignerDesc":"Write workflow variables for downstream nodes","inspector.nodeId":"Node ID","inspector.template":"Template","inspector.templateHint":"Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}}.","inspector.varHint":"Variables: {{input}} is the upstream text; {{#nodes.<id>.text#}} reads a node output; {{#vars.<name>#}} reads a variable.","inspector.ifElseHint":"When the condition passes, the true outlet is used; otherwise the false outlet.","inspector.logic":"Combine conditions","inspector.logicAnd":"All must match (AND)","inspector.logicOr":"Any may match (OR)","inspector.condition":"Condition","inspector.conditionLeft":"Left value","inspector.conditionOperator":"Operator","inspector.conditionRight":"Right value","inspector.addCondition":"+ Add condition","inspector.remove":"Remove","inspector.assignments":"Variable assignments","inspector.assignmentName":"Variable name","inspector.assignmentValue":"Value","inspector.addAssignment":"+ Add variable","inspector.assignerHint":"Assignments run in order; downstream nodes read them with {{#vars.<name>#}}.","operator.equals":"equals","operator.notEquals":"does not equal","operator.contains":"contains","operator.notContains":"does not contain","operator.startsWith":"starts with","operator.endsWith":"ends with","operator.isEmpty":"is empty","operator.isNotEmpty":"is not empty","operator.gt":"greater than (number)","operator.lt":"less than (number)","operator.gte":"greater than or equal","operator.lte":"less than or equal","run.variables":"Variables","run.branchTrue":"true branch","run.branchFalse":"false branch","palette.section.code":"Code & network","palette.code":"Code","palette.codeDesc":"Run a Python / JavaScript snippet","palette.http":"HTTP","palette.httpDesc":"Make a guarded HTTP request","palette.agentDesc":"Run a real DSH agent with a tool loop","palette.section.knowledge":"Knowledge","palette.knowledge":"Knowledge retrieval","palette.knowledgeDesc":"Retrieve relevant chunks from a local knowledge base","inspector.language":"Language","inspector.code":"Code","inspector.codeHint":"Define main(inputs) returning a JSON-serializable value; inputs contains input, vars and nodes.","inspector.method":"Method","inspector.url":"URL","inspector.headers":"Request headers","inspector.headerName":"Header name","inspector.headerValue":"Value","inspector.addHeader":"+ Add header","inspector.body":"Request body","inspector.timeout":"Timeout (ms)","inspector.httpHint":"Variables work in URL, headers and body; redirects are not followed; private and loopback addresses are blocked.","inspector.modelDefaultOption":"DSH default model (follow settings)","inspector.modelOverrideHint":"Leave empty to use the current DSH default. You can override provider/model per node and set temperature and reasoning effort.","inspector.modelVariableMode":"Use a workflow model variable (shared)","inspector.modelVariable":"Model variable","inspector.modelVariableMissingOption":"missing variable","inspector.modelVariableMissingHint":"The referenced model variable does not exist; create it in the Model variables panel or choose another one.","inspector.modelVariableBound":"Effective model:","inspector.modelVariableParamsOverride":"parameters from variable","inspector.modelVariableParamsOverrideHint":"This model variable sets completion parameters; node temperature, max tokens and reasoning effort are ignored.","inspector.modelVariableHint":"Model variables are shared by LLM nodes; changing one updates every node that references it. If the variable has no completion parameters, node temperature, max tokens and reasoning effort remain the fallback.","inspector.manageModelVariables":"Manage model variables","inspector.temperature":"Temperature (optional, 0\u20132)","inspector.reasoningEffort":"Reasoning effort (optional)","inspector.maxTokens":"Max output tokens (optional)","inspector.separateReasoning":"Separate <think> reasoning tags","inspector.separateReasoningHint":"When enabled, <think>\u2026</think> content moves from text into reasoning_content; native DSH reasoning is always streamed separately.","inspector.llmParamsHint":"The DSH LLM service currently accepts temperature, max_tokens and reasoning_effort; top_p, frequency penalty, presence penalty and stop are not available yet.","inspector.structuredOutput":"Enable structured output","inspector.structuredOutputHint":"DSH has no native response_format: when enabled, the JSON Schema is added to the prompt and the model output is parsed and validated. A non-conforming answer fails the node.","inspector.schemaFields":"Fields","inspector.schemaJson":"JSON Schema","inspector.schemaAi":"AI generate","inspector.schemaAiHint":"Describe the fields, types and required fields in natural language. The current LLM node model (or the DSH default) generates a JSON Schema; the result replaces the current Schema.","inspector.schemaAiPlaceholder":"e.g. Extract the review sentiment (positive/negative/neutral), a confidence score 0\u20131, and a short summary.","inspector.schemaAiDescription":"Schema description","inspector.schemaAiGenerate":"Generate JSON Schema","inspector.schemaAiGenerating":"Generating\u2026","inspector.schemaAiDescriptionRequired":"Describe the fields you want first.","inspector.schemaAiResultHint":"After generation the editor switches to the JSON Schema tab; you can keep editing there or switch back to Fields for top-level changes.","inspector.schemaAddField":"+ Add field","inspector.schemaRemoveField":"Remove","inspector.schemaFieldName":"Field name","inspector.schemaFieldType":"Type","inspector.schemaFieldDescription":"Description (optional)","inspector.schemaFieldRequired":"Required","inspector.schemaFieldEnumValues":"Enum values (comma-separated)","inspector.schemaEmpty":"Schema is empty","inspector.schemaInvalidPrefix":"Invalid schema: ","inspector.schemaMustObject":"Schema must be a JSON object","inspector.schemaFieldsUnsupported":"This schema cannot be shown in the field editor (root must be object with object properties); edit it in JSON Schema.","inspector.structuredOutputResultHint":"On success the validated JSON is output as text and structured_output; top-level fields are available as {{#nodes.<id>.structured_output.<field>#}}.","inspector.errorHandling":"Error handling","inspector.errorHandlingHint":'After retries are exhausted, continue with the configured strategy; a fail branch needs an edge from the "error" outlet below the node.',"inspector.retryOnFailure":"Retry on failure","inspector.retryMax":"Max retries (1\u201310)","inspector.retryInterval":"Retry interval (ms, 100\u20135000)","inspector.retryBackoff":"Exponential backoff","inspector.retryBackoffHint":"When enabled, the wait grows by the backoff multiplier and is capped by the max interval; otherwise a fixed interval is used.","inspector.retryMultiplier":"Backoff multiplier (1\u201310)","inspector.retryMaxInterval":"Max backoff interval (ms)","inspector.retryHint":"Only transient failures such as networks, model services, timeouts and 5xx responses are retried; cancellations and deterministic configuration errors are not.","inspector.errorStrategy":"Fallback strategy","inspector.errorStrategyNone":"Stop the run (default)","inspector.errorStrategyDefault":"Continue with default values","inspector.errorStrategyFailBranch":"Take the fail branch","inspector.defaultValues":"Default outputs on failure","inspector.defaultValuesHint":'Only used with "Continue with default values"; text becomes the next node input, other fields are referenced as {{#nodes.<id>.<field>#}}.',"inspector.defaultValueAdd":"+ Add default output","inspector.defaultValueRemove":"Remove","inspector.defaultValueKey":"Output field","inspector.defaultValueType":"Type","inspector.defaultValueValue":"Default value","inspector.defaultValueKeyPlaceholder":"Field name","inspector.failBranchHint":'Connect the "error" outlet below the node to an error handler. On failure the node exposes error_message and error_type, then continues along the fail branch.',"inspector.defaultValueErrorsHint":"On failure error_message and error_type are always added; default value types are preserved in Dify DSL.","inspector.vars":"Available variables","inspector.varInput":"upstream output","inspector.varPrefix":"variable","inspector.copied":"Copied: ","inspector.copyFailed":"Copy failed (clipboard unavailable)","inspector.copyVar":"Click to copy reference","inspector.agentTask":"Task / prompt","inspector.agentTaskHint":"Supports variables; sent as the user message to the DSH agent.","inspector.agentPreset":"Agent preset (optional)","inspector.agentPresetHint":"Empty uses the deployment default (standard); for example standard / minimal / ptc / cordis, as installed here.","inspector.agentCwd":"Working directory (optional)","inspector.agentCwdHint":"Empty uses the DSH default working directory; the agent runs tools there.","inspector.agentTimeout":"Timeout (ms)","inspector.agentMaxSteps":"Max steps (optional, soft cap)","inspector.agentModelNote":"Agent nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.","inspector.agentHint":"Creates a real DSH agent session with a tool loop. Tool calls that need approval stay paused until approved in that session or the timeout expires.","env.title":"Model variables (LLM environment variables)","env.subtitle":"Several LLM nodes can reference the same variable; editing it updates all referencing nodes. Only the LLM type is supported for now.","env.empty":"No model variables yet","env.new":"+ New model variable","env.name":"Variable name","env.namePlaceholder":"e.g. SHARED_MODEL","env.nameHint":"Start with a letter or underscore; use letters, digits and underscores only. Renaming updates referencing nodes automatically.","env.model":"Model (provider / model)","env.modelPlaceholder":"Choose a DSH model","env.modelMissing":"Choose a provider/model (currently empty)","env.temperature":"Temperature (optional, 0\u20132)","env.maxTokens":"Max output tokens (optional)","env.reasoningEffort":"Reasoning effort (optional)","env.completionHint":"Setting any parameter overrides the referencing nodes\u2019 temperature/max tokens/reasoning effort; leave all empty to use each node\u2019s own parameters.","env.description":"Description (optional)","env.delete":"Delete variable","env.deleteHint":"Deleting switches referencing LLM nodes back to node-level model selection.","env.close":"Close","inspector.knowledgeBase":"Knowledge base","inspector.knowledgeNone":"No knowledge base selected","inspector.knowledgeBaseHint":"Select a local knowledge base; create one and add documents in the Knowledge panel first.","inspector.knowledgeManage":"Manage knowledge bases","inspector.knowledgeQuery":"Query template","inspector.knowledgeQueryHint":"Supports variables; defaults to {{input}}.","inspector.knowledgeTopK":"Top K (1\u201310)","inspector.knowledgeThreshold":"Score threshold (optional)","inspector.knowledgeHint":'Formats retrieved chunks as "[n] title (chunk, score)" plus text for the output; empty when nothing matches. Downstream nodes can also reference the sources and count fields.'},Be=class extends Error{constructor(t,o){super(t);fa(this,"code");this.name="StudioApiError",this.code=o}};function em(e){let n=`/workflow-canvas/${e}`;if(typeof document>"u")return n;try{let t=new URL(document.baseURI);return t.protocol!=="http:"&&t.protocol!=="https:"?n:(t.pathname.endsWith("/")||(t.pathname+="/"),t.search="",t.hash="",new URL(`workflow-canvas/${e}`,t).pathname)}catch{return n}}async function $e(e,n={},t=12e4){let o=new AbortController,r=setTimeout(()=>o.abort(),t);try{let i;try{i=await fetch(em(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:n}),signal:o.signal,credentials:"same-origin"})}catch(c){throw o.signal.aborted?new Be("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Be(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${c instanceof Error?c.message:String(c)}`,"CONNECTION")}let s;try{s=await i.json()}catch{throw new Be(`HTTP ${i.status}`,"PARSE")}let a=s!==null&&typeof s=="object"?s:{};if(!i.ok||a.ok===!1){let c=a.error!==null&&typeof a.error=="object"?a.error:{},u=typeof c.message=="string"?c.message:`HTTP ${i.status}`,p=typeof c.code=="string"?c.code:void 0;throw new Be(u,p)}if(!("value"in a))throw new Be("\u54CD\u5E94\u7F3A\u5C11 value","PARSE");return a.value}finally{clearTimeout(r)}}async function Dx(e,n,t,o=6e5,r){let i=new AbortController,s=setTimeout(()=>i.abort(),o),a=()=>i.abort();r&&(r.aborted?i.abort():r.addEventListener("abort",a,{once:!0}));try{let c;try{c=await fetch(em(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:n}),signal:i.signal,credentials:"same-origin"})}catch(y){throw r?.aborted?new Be("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new Be("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Be(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${y instanceof Error?y.message:String(y)}`,"CONNECTION")}if(!c.ok){let y=`HTTP ${c.status}`,h;try{let w=await c.json();typeof w.error?.message=="string"&&(y=w.error.message),typeof w.error?.code=="string"&&(h=w.error.code)}catch{}throw new Be(y,h)}if(!(c.headers.get("content-type")??"").includes("ndjson")){let y="\u8FD0\u884C\u63A5\u53E3\u672A\u8FD4\u56DE\u4E8B\u4EF6\u6D41",h;try{let w=await c.json();typeof w.error?.message=="string"&&(y=w.error.message),typeof w.error?.code=="string"&&(h=w.error.code)}catch{}throw new Be(y,h??"PARSE")}if(!c.body)throw new Be("\u54CD\u5E94\u6CA1\u6709\u53EF\u8BFB\u6D41","PARSE");let p=c.body.getReader(),m=new TextDecoder,f="",g=y=>{let h=y.trim();if(h==="")return;let w;try{w=JSON.parse(h)}catch{throw new Be("\u4E8B\u4EF6\u6D41\u5305\u542B\u975E\u6CD5 JSON","PARSE")}if(w!==null&&typeof w=="object"&&w.type==="run-error"){let b=w.error;throw new Be(typeof b?.message=="string"?b.message:"\u8FD0\u884C\u5931\u8D25",typeof b?.code=="string"?b.code:"RUN_ERROR")}t(w)};for(;;){let{value:y,done:h}=await p.read();if(h)break;f+=m.decode(y,{stream:!0});let w=f.indexOf(`
`);for(;w>=0;){let b=f.slice(0,w);f=f.slice(w+1),g(b),w=f.indexOf(`
`)}}f+=m.decode(),f.trim()!==""&&g(f)}catch(c){throw r?.aborted?new Be("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new Be("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):c}finally{clearTimeout(s),r?.removeEventListener("abort",a)}}function js(e){try{let n=new Date(e);return Number.isNaN(n.getTime())?e:n.toDateString()===new Date().toDateString()?n.toLocaleTimeString():n.toLocaleString()}catch{return e}}function Fs(e){return!Number.isFinite(e)||e<0?"\u2014":e<1e3?`${Math.round(e)} ms`:`${(e/1e3).toFixed(e<1e4?2:1)} s`}function Gp(e){return e===null||!Number.isFinite(e)?"\u2014":`${(e*100).toFixed(1)}%`}function Ks(e){return new Intl.NumberFormat().format(Number.isFinite(e)?e:0)}function Zp(e){let t=(e.status==="success"?e.result?.output||e.input||"":e.error?.message??"").replace(/\s+/g," ").trim();return t.length>140?`${t.slice(0,140)}\u2026`:t}var Ox={start:"var(--dsw-alias-state-success-primary, #3aa675)",end:"var(--dsw-alias-state-idle-primary, #8b93a7)",answer:"var(--dsw-alias-state-success-primary, #3aa675)",llm:"var(--dsw-alias-button-info-fill, #4d7cff)","template-transform":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","if-else":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-assigner":"var(--dsw-alias-state-success-primary, #3aa675)",code:"var(--dsw-alias-button-info-fill, #4d7cff)",http:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)",agent:"var(--dsw-alias-button-info-fill, #4d7cff)","knowledge-retrieval":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)"},Px={start:"START",end:"END",answer:"ANSWER",llm:"LLM","template-transform":"TPL","if-else":"IF","variable-assigner":"VAR",code:"CODE",http:"HTTP",agent:"AGENT","knowledge-retrieval":"KB"};function Rx(e,n,t){let o=`node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,r;return e==="start"?r={kind:e,title:t.start,input:t.input}:e==="llm"?r={kind:e,title:t.llm,promptMessages:[{role:"user",text:"{{input}}"}]}:e==="template-transform"?r={kind:e,title:t.template,template:"{{input}}"}:e==="if-else"?r={kind:e,title:t.ifElse,logic:"and",conditions:[{left:"{{input}}",operator:"contains",right:""}]}:e==="variable-assigner"?r={kind:e,title:t.assigner,assignments:[{name:"var1",value:"{{input}}"}]}:e==="code"?r={kind:e,title:t.code,language:"python",code:`def main(inputs):
    return {"text": inputs.get("input", "")}
`}:e==="http"?r={kind:e,title:t.http,method:"GET",url:"https://example.com",headers:[],body:"",timeoutMs:3e4}:e==="agent"?r={kind:e,title:t.agent,prompt:"{{input}}",systemPrompt:"",presetId:"",cwd:"",timeoutMs:18e4}:e==="answer"?r={kind:e,title:t.answer,answer:"{{input}}"}:e==="knowledge-retrieval"?r={kind:e,title:t.knowledge,knowledgeBaseId:"",query:"{{input}}",topK:3,scoreThreshold:0}:r={kind:e,title:t.end},{id:o,type:e,position:n,data:r}}function $x(e){if(e.kind==="start")return e.input?.trim()||"\u2014";if(e.kind==="end")return"\u2014";if(e.kind==="answer")return e.answer?.trim()||"{{input}}";if(e.kind==="template-transform")return e.template?.trim()||"{{input}}";if(e.kind==="if-else"){let o=e.conditions??[],r=o[0],i=r?`${r.left} ${r.operator} ${r.right}`.trim():"";return`IF / ELSE \xB7 ${e.logic==="or"?"OR":"AND"}${o.length>1?` \xD7 ${o.length}`:""}${i?`
${i}`:""}`}if(e.kind==="variable-assigner"){let o=e.assignments??[];return o.length>0?o.map(r=>`${r.name} = ${r.value}`).join(`
`):"\u2014"}if(e.kind==="code"){let o=e.language==="javascript"?"JavaScript":"Python",r=(e.code??"").split(`
`).find(i=>i.trim()!=="")??"";return r?`${o} \xB7 ${r.trim()}`:o}if(e.kind==="http")return`${e.method??"GET"} ${e.url??""}`.trim();if(e.kind==="agent")return`Agent \xB7 ${e.presetId||"standard"}
${e.prompt?.trim()||"{{input}}"}`;if(e.kind==="llm"){let r=[...Vs(e)].reverse().find(a=>a.role==="user"),i=r?r.editionType==="jinja2"?`Jinja2 \xB7 ${(r.jinja2Text??"").trim()||"\u2014"}`:r.text.trim()||"{{input}}":"{{input}}",s=e.provider&&e.model?`${e.provider} / ${e.model}`:"";return s?`${s}
${i}`:i}if(e.kind==="knowledge-retrieval")return`\u77E5\u8BC6\u68C0\u7D22${e.knowledgeBaseId?"":"\uFF08\u672A\u9009\u62E9\u77E5\u8BC6\u5E93\uFF09"}
${e.query?.trim()||"{{input}}"}
Top K ${e.topK??3}`;let n=e.provider&&e.model?`${e.provider} / ${e.model}`:"",t=e.prompt?.trim()||"{{input}}";return n?`${n}
${t}`:t}var Lx=["string","number","integer","boolean","object","array","enum"];function Vr(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Hx(e){if(Array.isArray(e.enum))return"enum";let n=e.type;return n==="number"||n==="integer"||n==="boolean"||n==="object"||n==="array"?n:n==="enum"?"enum":"string"}function Ws(e){return e.map(n=>typeof n=="string"?n:JSON.stringify(n)).join(", ")}function Vx(e){return e.split(",").map(n=>n.trim()).filter(n=>n!=="").map(n=>{try{return JSON.parse(n)}catch{return n}})}function zx(e){if(e.trim()==="")return{error:"empty"};let n;try{n=JSON.parse(e)}catch{return{error:"invalid"}}if(!Vr(n)||n.type!=="object")return{error:"invalid"};let t=n.properties===void 0?{}:n.properties;if(!Vr(t))return{error:"invalid"};let o=new Set(Array.isArray(n.required)?n.required.filter(i=>typeof i=="string"):[]),r=[];for(let[i,s]of Object.entries(t)){if(!Vr(s))return{error:"invalid"};let a=Hx(s);r.push({name:i,type:a,description:typeof s.description=="string"?s.description:"",required:o.has(i),enumText:a==="enum"&&Array.isArray(s.enum)?Ws(s.enum):"",raw:s})}return{root:n,fields:r}}function Bx(e,n){let t={},o=[];for(let i of n)i.name!==""&&(t[i.name]=i.raw,i.required&&o.push(i.name));let r={...e,type:"object",properties:t,required:o};return JSON.stringify(r,null,2)}function jx(e,n){let t={...e};return n==="enum"?(delete t.type,delete t.properties,delete t.items,t.enum=Array.isArray(t.enum)&&t.enum.length>0?t.enum:["value"],t):(delete t.enum,t.type=n,n==="object"?(Vr(t.properties)||(t.properties={}),delete t.items):n==="array"?(Vr(t.items)||(t.items={type:"string"}),delete t.properties):(delete t.properties,delete t.items),t)}function Fx({field:e,allNames:n,index:t,onRename:o,onTypeChange:r,onRequiredChange:i,onDescriptionChange:s,onEnumChange:a,onRemove:c,t:u}){let[p,m]=(0,P.useState)(e.name),[f,g]=(0,P.useState)(e.description),[y,h]=(0,P.useState)(e.enumText);(0,P.useEffect)(()=>{m(e.name)},[e.name]),(0,P.useEffect)(()=>{g(e.description)},[e.description]),(0,P.useEffect)(()=>{h(e.enumText)},[e.enumText]);let w=()=>{let k=p.trim();if(k===e.name){m(e.name);return}if(k===""||n.some(S=>S===k)){m(e.name);return}o(t,k)},b=()=>{let k=f.trim();k!==e.description&&s(t,k)},N=()=>{let k=Vx(y);if(k.length===0){h(e.enumText);return}Ws(k)!==e.enumText&&a(t,k)},v=k=>S=>{S.key==="Enter"&&(S.preventDefault(),k())};return(0,l.jsxs)("div",{className:"wfc-schema-row",children:[(0,l.jsxs)("div",{className:"wfc-schema-row-main",children:[(0,l.jsx)("input",{value:p,onChange:k=>m(k.target.value),onBlur:w,onKeyDown:v(w),placeholder:u("inspector.schemaFieldName"),"aria-label":u("inspector.schemaFieldName"),spellCheck:!1}),(0,l.jsx)("select",{value:e.type,onChange:k=>r(t,k.target.value),"aria-label":u("inspector.schemaFieldType"),children:Lx.map(k=>(0,l.jsx)("option",{value:k,children:k},k))}),(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-schema-remove",onClick:()=>c(t),title:u("inspector.schemaRemoveField"),children:u("inspector.schemaRemoveField")})]}),(0,l.jsxs)("div",{className:"wfc-schema-row-sub",children:[(0,l.jsxs)("label",{className:"wfc-schema-required",children:[(0,l.jsx)("input",{type:"checkbox",checked:e.required,onChange:k=>i(t,k.target.checked)}),(0,l.jsx)("span",{children:u("inspector.schemaFieldRequired")})]}),(0,l.jsx)("input",{className:"wfc-schema-desc",value:f,onChange:k=>g(k.target.value),onBlur:b,onKeyDown:v(b),placeholder:u("inspector.schemaFieldDescription"),"aria-label":u("inspector.schemaFieldDescription"),spellCheck:!1})]}),e.type==="enum"&&(0,l.jsx)("input",{className:"wfc-schema-enum",value:y,onChange:k=>h(k.target.value),onBlur:N,onKeyDown:v(N),placeholder:u("inspector.schemaFieldEnumValues"),"aria-label":u("inspector.schemaFieldEnumValues"),spellCheck:!1})]})}function Kx({schemaText:e,onChange:n,t}){let o=(0,P.useMemo)(()=>zx(e),[e]);if(o.error==="empty")return(0,l.jsx)("p",{className:"wfc-schema-unsupported",children:t("inspector.schemaEmpty")});if(o.error!==void 0||!o.root||!o.fields)return(0,l.jsx)("p",{className:"wfc-schema-unsupported",children:t("inspector.schemaFieldsUnsupported")});let r=o.root,i=o.fields,s=i.map(h=>h.name),a=h=>{n(Bx(r,h))},c=()=>{let h=i.length+1,w=`field${h}`;for(;s.includes(w);)h+=1,w=`field${h}`;a([...i,{name:w,type:"string",description:"",required:!1,enumText:"",raw:{type:"string"}}])},u=(h,w)=>{a(i.map((b,N)=>N===h?{...b,name:w}:b))},p=(h,w)=>{a(i.map((b,N)=>{if(N!==h)return b;let v=jx(b.raw,w);return{...b,type:w,raw:v,enumText:w==="enum"?Ws(Array.isArray(v.enum)?v.enum:[]):""}}))},m=(h,w)=>{a(i.map((b,N)=>N===h?{...b,required:w}:b))},f=(h,w)=>{a(i.map((b,N)=>{if(N!==h)return b;let v={...b.raw};return w===""?delete v.description:v.description=w,{...b,description:w,raw:v}}))},g=(h,w)=>{a(i.map((b,N)=>{if(N!==h)return b;let v={...b.raw,enum:w};return{...b,raw:v,enumText:Ws(w)}}))},y=h=>{a(i.filter((w,b)=>b!==h))};return(0,l.jsxs)("div",{className:"wfc-schema-editor",children:[i.map((h,w)=>(0,l.jsx)(Fx,{field:h,allNames:s,index:w,onRename:u,onTypeChange:p,onRequiredChange:m,onDescriptionChange:f,onEnumChange:g,onRemove:y,t},h.name)),(0,l.jsx)("div",{className:"wfc-msg-add",children:(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:c,children:t("inspector.schemaAddField")})})]})}function qs(e){if(e==="true")return{stroke:"var(--dsw-alias-state-success-primary, #3aa675)"};if(e==="false")return{stroke:"var(--dsw-alias-state-error-primary, #e5604d)"};if(e==="fail-branch")return{stroke:"var(--dsw-alias-state-warning-primary, #e59a3a)",strokeDasharray:"6 4"}}function Us(e,n,t,o){return{name:e,nodes:n.map(r=>({id:String(r.id),type:r.data.kind,position:{x:r.position?.x??0,y:r.position?.y??0},data:JSON.parse(JSON.stringify(r.data??{}))})),edges:t.map(r=>({id:String(r.id),source:String(r.source),target:String(r.target),sourceHandle:typeof r.sourceHandle=="string"?r.sourceHandle:null,targetHandle:typeof r.targetHandle=="string"?r.targetHandle:null})),environmentVariables:JSON.parse(JSON.stringify(o??[]))}}function Po(e){return JSON.stringify(e)}function gt({id:e,data:n,selected:t}){let o=n,i=(0,P.useContext)(Qp)[e],s=Ox[o.kind]??"var(--dsw-alias-state-idle-primary, #8b93a7)",a=Px[o.kind]??"NODE",c=$x(o);return(0,l.jsxs)("div",{className:`wfc-node wfc-node-${o.kind}${t?" is-selected":""}${i?` is-${i}`:""}`,style:{"--node-accent":s},children:[o.kind!=="start"&&(0,l.jsx)(Yt,{type:"target",position:oe.Left,id:"in",className:"wfc-handle"}),(0,l.jsxs)("div",{className:"wfc-node-head",children:[(0,l.jsx)("span",{className:"wfc-node-badge",children:a}),(0,l.jsx)("span",{className:"wfc-node-title",children:o.title}),i&&(0,l.jsx)("span",{className:`wfc-node-runmark is-${i}`,"aria-hidden":"true",children:i==="done"?"\u2713":i==="error"?"!":""})]}),(0,l.jsx)("div",{className:"wfc-node-body",children:c}),o.kind==="if-else"&&(0,l.jsxs)("div",{className:"wfc-branch-labels","aria-hidden":"true",children:[(0,l.jsx)("span",{className:"wfc-branch-label is-true",children:"true"}),(0,l.jsx)("span",{className:"wfc-branch-label is-false",children:"false"})]}),o.kind==="if-else"?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(Yt,{type:"source",position:oe.Right,id:"true",className:"wfc-handle wfc-handle-true"}),(0,l.jsx)(Yt,{type:"source",position:oe.Right,id:"false",className:"wfc-handle wfc-handle-false"})]}):o.kind!=="end"&&o.kind!=="answer"?(0,l.jsx)(Yt,{type:"source",position:oe.Right,id:"out",className:"wfc-handle"}):null,o.errorStrategy==="fail-branch"&&o.kind!=="end"&&o.kind!=="answer"&&(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(Yt,{type:"source",position:oe.Bottom,id:"fail-branch",className:"wfc-handle wfc-handle-error"}),(0,l.jsx)("span",{className:"wfc-fail-branch-label","aria-hidden":"true",children:"error"})]})]})}var tm={start:gt,llm:gt,end:gt,answer:gt,"template-transform":gt,"if-else":gt,"variable-assigner":gt,code:gt,http:gt,agent:gt,"knowledge-retrieval":gt};function qx(e){let[n,t]=(0,P.useState)(0);return(0,P.useEffect)(()=>{if(!(!e||typeof e.subscribe!="function"))return e.subscribe(()=>t(o=>o+1))},[e]),n}function nm({locale:e}){let n=qx(e),t=(0,P.useCallback)(d=>{try{let x=e.bind(Hr)(d);if(typeof x=="string")return x}catch{}return d in cc?cc[d]:d},[e,n]),[o,r]=(0,P.useState)(""),[i,s]=(0,P.useState)([]),[a,c]=(0,P.useState)("default"),[u,p,m]=Ap([]),[f,g,y]=Ip([]),[h,w]=(0,P.useState)([]),[b,N]=(0,P.useState)(null),[v,k]=(0,P.useState)(!1),[S,E]=(0,P.useState)(null),[T,M]=(0,P.useState)(!1),[O,U]=(0,P.useState)(null),[V,q]=(0,P.useState)(null),[K,_]=(0,P.useState)([]),[I,D]=(0,P.useState)("fields"),[R,z]=(0,P.useState)(""),[B,Y]=(0,P.useState)(!1),[J,G]=(0,P.useState)(null),ce=(0,P.useRef)(b),[ee,ie]=(0,P.useState)(null),[pe,Z]=(0,P.useState)(null),[F,Q]=(0,P.useState)(null),[ue,ae]=(0,P.useState)(null),[te,se]=(0,P.useState)([]),[de,he]=(0,P.useState)(!1),[xe,Ve]=(0,P.useState)(!1),[wt,We]=(0,P.useState)(null),[Ye,nt]=(0,P.useState)(null),[Sn,Fe]=(0,P.useState)({}),[yt,Je]=(0,P.useState)(!1),[st,ut]=(0,P.useState)(""),[Jt,Un]=(0,P.useState)(!1),[Nn,_n]=(0,P.useState)(null),[Ro,$o]=(0,P.useState)(!1),[Oe,Ys]=(0,P.useState)(null),[zr,Br]=(0,P.useState)(!1),[jr,Fr]=(0,P.useState)(null),[Lo,Ho]=(0,P.useState)(!1),[Wn,Js]=(0,P.useState)([]),[Kr,qr]=(0,P.useState)(null),[Ce,Yn]=(0,P.useState)(null),[Ur,Wr]=(0,P.useState)(!1),[Xs,Vo]=(0,P.useState)(!1),[ze,dt]=(0,P.useState)(null),[Yr,Te]=(0,P.useState)(null),[zo,Jr]=(0,P.useState)(""),[Bo,Xr]=(0,P.useState)(""),[jo,Jn]=(0,P.useState)(""),[Xn,Gn]=(0,P.useState)(""),[Fo,Gs]=(0,P.useState)(""),[Ko,Zs]=(0,P.useState)(3),[Rt,En]=(0,P.useState)(null),[qo,Gr]=(0,P.useState)([]),Zr=(0,P.useRef)(null),Qr=(0,P.useRef)(null),[Uo,Ae]=(0,P.useState)(""),{fitView:ei,screenToFlowPosition:Zn}=Lr(),ti=(0,P.useRef)(null),an=(0,P.useRef)(null),$t=(0,P.useRef)({past:[],future:[],current:null}),et=(0,P.useRef)(null),[,Cn]=(0,P.useState)(0),Xe=(0,P.useCallback)(d=>{let x=d.app?.name||"\u65B0\u5DE5\u4F5C\u6D41";r(x);let C=(d.workflow?.graph?.nodes??[]).map($=>({id:$.id,type:$.type,position:$.position,data:{...$.data}})),A=(d.workflow?.graph?.edges??[]).map($=>({id:$.id,source:$.source,target:$.target,sourceHandle:$.sourceHandle??"out",targetHandle:$.targetHandle??"in",...qs($.sourceHandle)?{style:qs($.sourceHandle)}:{}})),W=JSON.parse(JSON.stringify(d.workflow?.environmentVariables??[]));p(C),g(A),w(W),et.current!==null&&(window.clearTimeout(et.current),et.current=null),$t.current={past:[],future:[],current:Us(x,C,A,W)},Cn($=>$+1),N(null),Q(null),ae(null),he(!1),We(null),nt(null),Fe({}),Z(null),window.setTimeout(()=>{try{ei({padding:.25,duration:200})}catch{}},80)},[ei,g,p]);(0,P.useEffect)(()=>{let d=!0;return E("load"),Ae(t("status.loading")),$e("bootstrap",{},6e4).then(x=>{if(!d)return;Xe(x.workflow);let C=x.apps??[{id:x.activeId??x.appId??"default",name:x.workflow.app?.name||"\u65B0\u5DE5\u4F5C\u6D41",createdAt:null,updatedAt:x.savedAt}];s(C),c(x.activeId??x.appId??C[0]?.id??"default"),U(x.savedAt),q(x.model),_(x.models??[]),ie(x.warning??null),M(!1),k(!0),Ae("")}).catch(x=>{d&&(Xe(Up()),s([{id:"default",name:t("toolbar.untitled"),createdAt:null,updatedAt:null}]),c("default"),_([]),k(!0),Z(x instanceof Error?x.message:String(x)),Ae(""))}).finally(()=>{d&&E(null)}),()=>{d=!1}},[]);let Se=(0,P.useCallback)(()=>M(!0),[]),Qs=(0,P.useCallback)(d=>{m(d),d.some(x=>x?.type==="position"||x?.type==="add"||x?.type==="remove"||x?.type==="replace")&&Se()},[Se,m]),ea=(0,P.useCallback)(d=>{y(d),d.some(x=>x?.type==="add"||x?.type==="remove"||x?.type==="replace")&&Se()},[Se,y]),ta=(0,P.useCallback)(d=>{let x=qs(d.sourceHandle);g(C=>rc({...d,id:`edge_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,sourceHandle:d.sourceHandle??"out",targetHandle:d.targetHandle??"in",...x?{style:x}:{}},C)),Se()},[Se,g]),Mn=(0,P.useCallback)((d,x)=>{let C=Rx(d,x,{start:t("palette.start"),llm:t("palette.llm"),end:t("palette.end"),answer:t("palette.answer"),template:t("palette.template"),ifElse:t("palette.ifElse"),assigner:t("palette.assigner"),code:t("palette.code"),http:t("palette.http"),agent:t("palette.agent"),knowledge:t("palette.knowledge"),input:t("run.defaultInput")});p(A=>[...A,C]),N(C.id),Se()},[Se,p,t]),na=(0,P.useCallback)(d=>{d.preventDefault();let x=d.dataTransfer.getData(Wp);if(!Vp.includes(x))return;let C=Zn({x:d.clientX,y:d.clientY});Mn(x,{x:C.x-100,y:C.y-36})},[Mn,Zn]),Wo=(0,P.useCallback)(d=>{let C=document.querySelector(".wfc-canvas")?.getBoundingClientRect(),A=C?Zn({x:C.left+C.width/2,y:C.top+C.height/2}):{x:240,y:200};Mn(d,{x:A.x-110+Math.round((Math.random()-.5)*40),y:A.y-40+Math.round((Math.random()-.5)*30)})},[Mn,Zn]),oa=(0,P.useCallback)(d=>{d.preventDefault(),d.dataTransfer.dropEffect="move"},[]),Ue=(0,P.useMemo)(()=>b===null?null:u.find(d=>d.id===b)??null,[u,b]),j=Ue?Ue.data:null,bt=j?.kind==="llm"&&j.modelSelector?.[0]==="env"?h.find(d=>d.name===j.modelSelector[1]):void 0,ra=(0,P.useCallback)(async d=>{try{await navigator.clipboard.writeText(d),Ae(`${t("inspector.copied")}${d}`)}catch{Z(t("inspector.copyFailed"))}},[t]),Qn=(0,P.useMemo)(()=>{if(!j)return[];if(!["llm","template-transform","if-else","variable-assigner","http","agent","answer","knowledge-retrieval"].includes(j.kind))return[];let x=[{ref:"{{input}}",label:t("inspector.varInput")}];j.kind==="llm"&&j.context?.enabled&&x.push({ref:"{{#context#}}",label:t("inspector.context")});for(let C of u){if(C.id===b)continue;let A=C.data;if(A.kind==="end"||A.kind==="answer")continue;let W=A.title||String(C.id);if(x.push({ref:`{{#nodes.${C.id}.text#}}`,label:`${W} \xB7 text`}),A.kind==="start"&&x.push({ref:`{{#nodes.${C.id}.input#}}`,label:`${W} \xB7 input`}),A.kind==="if-else"&&x.push({ref:`{{#nodes.${C.id}.result#}}`,label:`${W} \xB7 result`}),A.kind==="http"&&x.push({ref:`{{#nodes.${C.id}.status#}}`,label:`${W} \xB7 status`}),A.kind==="llm"&&x.push({ref:`{{#nodes.${C.id}.reasoning_content#}}`,label:`${W} \xB7 reasoning_content`}),A.kind==="llm"&&A.context?.enabled&&x.push({ref:`{{#nodes.${C.id}.citations#}}`,label:`${W} \xB7 citations`}),A.kind==="llm"&&A.structuredOutputEnabled===!0){x.push({ref:`{{#nodes.${C.id}.structured_output#}}`,label:`${W} \xB7 structured_output`});for(let $ of qp(A.structuredOutputSchema))x.push({ref:`{{#nodes.${C.id}.structured_output.${$}#}}`,label:`${W} \xB7 structured_output.${$}`})}if(Jp.includes(A.kind)&&A.errorStrategy&&(x.push({ref:`{{#nodes.${C.id}.error_type#}}`,label:`${W} \xB7 error_type`}),x.push({ref:`{{#nodes.${C.id}.error_message#}}`,label:`${W} \xB7 error_message`})),A.kind==="knowledge-retrieval"&&(x.push({ref:`{{#nodes.${C.id}.result#}}`,label:`${W} \xB7 result`}),x.push({ref:`{{#nodes.${C.id}.count#}}`,label:`${W} \xB7 count`}),x.push({ref:`{{#nodes.${C.id}.sources#}}`,label:`${W} \xB7 sources`})),A.kind==="variable-assigner")for(let $ of A.assignments??[])x.push({ref:`{{#vars.${$.name}#}}`,label:`${t("inspector.varPrefix")} ${$.name}`})}return x},[u,j,b,t]),uc=ue?[...ue.nodes].reverse().find(d=>d.status==="running")??null:null,dc=ue?ue.nodes.map(d=>ue.tokens[d.nodeId]??"").join(""):"",fc=ue?ue.nodes.map(d=>ue.reasoning[d.nodeId]??"").join(""):"",pc=()=>{if(!j)return null;let d=j.provider&&j.model?`${j.provider}\0${j.model}`:"",x=new Map;for(let A of K){let W=x.get(A.provider)??[];W.push(A),x.set(A.provider,W)}let C=K.some(A=>A.provider===j.provider&&A.model===j.model);return(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.model")}),(0,l.jsxs)("select",{value:d,onChange:A=>{let W=A.target.value;if(W===""){fe({provider:void 0,model:void 0});return}let[$,...re]=W.split("\0");fe({provider:$,model:re.join("\0")})},children:[(0,l.jsx)("option",{value:"",children:t("inspector.modelDefaultOption")}),j.provider&&j.model&&!C&&(0,l.jsxs)("option",{value:d,children:[j.provider," / ",j.model]}),Array.from(x.entries()).map(([A,W])=>(0,l.jsx)("optgroup",{label:A,children:W.map($=>(0,l.jsx)("option",{value:`${$.provider}\0${$.model}`,children:$.name&&$.name!==$.model?`${$.name} (${$.model})`:$.model},`${$.provider}\0${$.model}`))},A))]}),(0,l.jsx)("small",{children:t("inspector.modelOverrideHint")})]})},fe=(0,P.useCallback)(d=>{b!==null&&(p(x=>x.map(C=>C.id===b?{...C,data:{...C.data,...d}}:C)),Se())},[Se,b,p]),mc=(0,P.useCallback)(d=>{fe({promptMessages:d,systemPrompt:void 0,prompt:void 0})},[fe]),ia=(0,P.useCallback)(()=>{Un(!0),_n(d=>d!==null&&h.some(x=>x.id===d)?d:h[0]?.id??null)},[h]),hc=(0,P.useCallback)(()=>{Un(!1),_n(null)},[]),rm=(0,P.useCallback)((d,x)=>{w(C=>C.map(A=>A.id===d?{...A,...x}:A)),Se()},[Se]),gc=(0,P.useCallback)((d,x)=>{w(C=>C.map(A=>A.id!==d?A:{...A,value:{...x(A.value),mode:"chat"}})),Se()},[Se]),sa=(d,x)=>{gc(d,C=>{let A={...C.completionParams??{},...x};for(let W of Object.keys(A))A[W]===void 0&&delete A[W];return{...C,completionParams:Object.keys(A).length>0?A:void 0}})},im=(0,P.useCallback)(()=>{let d=V?{provider:V.provider,model:V.model}:K[0]?{provider:K[0].provider,model:K[0].model}:{provider:"",model:""},x=new Set(h.map(A=>A.name)),C={id:`env-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,name:Bs("MODEL_VAR",x),valueType:"llm",value:{provider:d.provider,model:d.model,mode:"chat"}};w(A=>[...A,C]),_n(C.id),Se()},[h,Se,V,K]),sm=(0,P.useCallback)(d=>{let x=h.find(C=>C.id===d);x&&(w(C=>C.filter(A=>A.id!==d)),p(C=>C.map(A=>{let W=A.data;return W.kind==="llm"&&W.modelSelector?.[0]==="env"&&W.modelSelector[1]===x.name?{...A,data:{...A.data,modelSelector:void 0}}:A})),_n(C=>C===d?h.find(A=>A.id!==d)?.id??null:C),Se())},[h,Se,p]),am=(0,P.useCallback)((d,x)=>{let C=h.find($=>$.id===d);if(!C)return;let A=new Set(h.filter($=>$.id!==d).map($=>$.name)),W=Bs(x,A,C.name);W!==C.name&&(w($=>$.map(re=>re.id===d?{...re,name:W}:re)),p($=>$.map(re=>{let X=re.data;return X.kind==="llm"&&X.modelSelector?.[0]==="env"&&X.modelSelector[1]===C.name?{...re,data:{...re.data,modelSelector:["env",W]}}:re})),Se())},[h,Se,p]),lm=()=>{if(!j||j.kind!=="llm")return null;let d=j.modelSelector?.[0]==="env",x=j.modelSelector?.[1]??"",C=bt;return(0,l.jsxs)("div",{className:"wfc-model-source",children:[(0,l.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,l.jsx)("input",{type:"checkbox",checked:d,onChange:A=>{if(A.target.checked){let W=h[0];if(!W){ia();return}fe({modelSelector:["env",W.name]})}else fe({modelSelector:void 0})}}),(0,l.jsx)("span",{children:t("inspector.modelVariableMode")})]}),d?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.modelVariable")}),(0,l.jsxs)("select",{value:x,onChange:A=>{let W=A.target.value;fe({modelSelector:W===""?void 0:["env",W]})},children:[x!==""&&!C&&(0,l.jsxs)("option",{value:x,children:[t("inspector.modelVariableMissingOption"),": ",x]}),h.map(A=>(0,l.jsxs)("option",{value:A.name,children:[A.name," \xB7 ",A.value.provider," / ",A.value.model]},A.id))]})]}),C?(0,l.jsxs)("p",{className:"wfc-inspector-hint",children:[t("inspector.modelVariableBound")," ",(0,l.jsxs)("code",{children:[C.value.provider," / ",C.value.model]}),C.value.completionParams?` \xB7 ${t("inspector.modelVariableParamsOverride")}`:""]}):(0,l.jsx)("p",{className:"wfc-schema-error",children:t("inspector.modelVariableMissingHint")}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableHint")}),(0,l.jsx)("div",{className:"wfc-msg-add",children:(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:ia,children:t("inspector.manageModelVariables")})})]}):pc()]})},cm=()=>{if(!j||j.kind!=="llm")return null;let d=j.context?.enabled===!0,x=j.context?.variable??"",C=Vs(j),A=C.some($=>$.editionType!=="jinja2"&&Tx.test($.text)),W=()=>{if(A)return;let $=C.map(X=>({...X})),re=-1;for(let X=$.length-1;X>=0;X-=1)if($[X].role==="user"&&$[X].editionType!=="jinja2"){re=X;break}if(re>=0){let X=$[re];$[re]={...X,text:`${X.text}${X.text.trim()===""?"":`
`}{{#context#}}`}}else $.push({role:"user",text:"{{#context#}}"});mc($)};return(0,l.jsxs)("div",{className:"wfc-context-editor",children:[(0,l.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,l.jsx)("input",{type:"checkbox",checked:d,onChange:$=>fe({context:{enabled:$.target.checked,...x.trim()!==""?{variable:x}:{}}})}),(0,l.jsx)("span",{children:t("inspector.contextEnabled")})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.contextVariable")}),(0,l.jsx)("input",{value:x,onChange:$=>fe({context:{enabled:d,...$.target.value!==""?{variable:$.target.value}:{}}}),placeholder:t("inspector.contextPlaceholder"),spellCheck:!1})]}),(0,l.jsx)("div",{className:"wfc-msg-add",children:(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:W,disabled:A,children:t("inspector.contextInsert")})}),(0,l.jsx)("small",{children:t("inspector.contextHint")}),(0,l.jsx)("small",{children:t("inspector.contextCitationsHint")}),d&&x.trim()===""&&(0,l.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextMissingVariable")}),d&&!A&&(0,l.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextNotUsed")}),!d&&A&&(0,l.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextPlaceholderDisabled")})]})},um=()=>{if(!j||j.kind!=="llm")return null;let d=j.vision?.enabled===!0,x=j.vision?.imagePaths??[],C=j.vision?.detail??"high",A=$=>{let re=$.enabled??d,X=$.imagePaths??x,me=$.detail??C;if(!re&&X.length===0){fe({vision:void 0});return}fe({vision:{enabled:re,...X.length>0?{imagePaths:X}:{},detail:me}})},W=$=>{let re=new Set,X=[];for(let me of $.split(/\r?\n/)){let le=me.trim();if(!(le===""||re.has(le))&&(re.add(le),X.push(le),X.length>=8))break}return X};return(0,l.jsxs)("div",{className:"wfc-context-editor wfc-vision-editor",children:[(0,l.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,l.jsx)("input",{type:"checkbox",checked:d,onChange:$=>A({enabled:$.target.checked})}),(0,l.jsx)("span",{children:t("inspector.visionEnabled")})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.visionPaths")}),(0,l.jsx)("textarea",{rows:3,value:x.join(`
`),onChange:$=>A({imagePaths:W($.target.value)}),placeholder:t("inspector.visionPlaceholder"),spellCheck:!1})]}),d&&(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.visionDetail")}),(0,l.jsxs)("select",{value:C,onChange:$=>A({detail:$.target.value==="low"?"low":"high"}),children:[(0,l.jsx)("option",{value:"high",children:t("inspector.visionDetailHigh")}),(0,l.jsx)("option",{value:"low",children:t("inspector.visionDetailLow")})]})]}),(0,l.jsx)("small",{children:t("inspector.visionHint")}),d&&(0,l.jsx)("small",{children:t("inspector.visionDetailHint")}),d&&x.length===0&&(0,l.jsx)("small",{className:"wfc-context-warn",children:t("inspector.visionEmpty")})]})},dm=d=>t(d==="system"?"inspector.roleSystem":d==="assistant"?"inspector.roleAssistant":"inspector.roleUser"),fm=()=>{if(!j||j.kind!=="llm")return null;let d=Vs(j),x=j.jinja2Variables??[],C=d.some(ge=>ge.editionType==="jinja2"),A=ge=>mc(ge),W=ge=>{fe({jinja2Variables:ge.length>0?ge:void 0})},$=ge=>{A([...d,{role:ge,text:""}])},re=(ge,Me)=>{A(d.map((_e,Ke)=>Ke===ge?{..._e,...Me}:_e))},X=ge=>{d.length<=1||A(d.filter((Me,_e)=>_e!==ge))},me=(ge,Me)=>{let _e=ge+Me;if(_e<0||_e>=d.length)return;let Ke=[...d],[Xo]=Ke.splice(ge,1);Ke.splice(_e,0,Xo),A(Ke)},le=()=>{let ge=new Set(x.map(Me=>Me.name));W([...x,{name:Bs("var",ge,"var"),value:"{{input}}"}])},Le=(ge,Me)=>{W(x.map((_e,Ke)=>Ke===ge?{..._e,value:Me}:_e))},Ee=ge=>{W(x.filter((Me,_e)=>_e!==ge))},Tn=(ge,Me)=>{let _e=x[ge];if(!_e)return;let Ke=new Set(x.filter((xt,ua)=>ua!==ge).map(xt=>xt.name)),Xo=Bs(Me,Ke,_e.name);Xo!==_e.name&&fe({promptMessages:d.map(xt=>xt.editionType!=="jinja2"||xt.jinja2Text===void 0?xt:{...xt,jinja2Text:Ax(xt.jinja2Text,_e.name,Xo)}),jinja2Variables:x.map((xt,ua)=>ua===ge?{...xt,name:Xo}:xt),systemPrompt:void 0,prompt:void 0})};return(0,l.jsxs)("div",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.promptMessages")}),(0,l.jsx)("div",{className:"wfc-msg-list",children:d.map((ge,Me)=>{let _e=ge.editionType==="jinja2";return(0,l.jsxs)("div",{className:"wfc-msg",children:[(0,l.jsxs)("div",{className:"wfc-msg-head",children:[(0,l.jsx)("select",{className:"wfc-msg-role",value:ge.role,"aria-label":t("inspector.messageRole"),onChange:Ke=>re(Me,{role:Ke.target.value}),children:Bp.map(Ke=>(0,l.jsx)("option",{value:Ke,children:dm(Ke)},Ke))}),(0,l.jsx)("button",{type:"button",className:`wfc-btn is-ghost wfc-msg-mode${_e?" is-active":""}`,"aria-pressed":_e,title:t("inspector.jinja2ToggleTitle"),onClick:()=>re(Me,_e?{editionType:"text"}:{editionType:"jinja2",jinja2Text:ge.jinja2Text??ge.text}),children:t("inspector.jinja2")}),(0,l.jsxs)("span",{className:"wfc-msg-actions",children:[(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>me(Me,-1),disabled:Me===0,"aria-label":t("inspector.moveMessageUp"),title:t("inspector.moveMessageUp"),children:"\u2191"}),(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>me(Me,1),disabled:Me===d.length-1,"aria-label":t("inspector.moveMessageDown"),title:t("inspector.moveMessageDown"),children:"\u2193"}),(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>X(Me),disabled:d.length<=1,title:t("inspector.removeMessage"),children:t("inspector.removeMessage")})]})]}),(0,l.jsx)("textarea",{value:_e?ge.jinja2Text??"":ge.text,onChange:Ke=>re(Me,_e?{jinja2Text:Ke.target.value}:{text:Ke.target.value}),rows:ge.role==="system"?3:4,placeholder:_e?t("inspector.jinja2Placeholder"):ge.role==="assistant"?t("inspector.roleAssistant"):"{{input}}",spellCheck:!1})]},Me)})}),(0,l.jsxs)("div",{className:"wfc-msg-add",children:[(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>$("system"),children:t("inspector.addSystem")}),(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>$("user"),children:t("inspector.addUser")}),(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>$("assistant"),children:t("inspector.addAssistant")})]}),(0,l.jsx)("small",{children:t("inspector.promptMessagesHint")}),C&&(0,l.jsxs)("div",{className:"wfc-jinja2",children:[(0,l.jsxs)("div",{className:"wfc-jinja2-head",children:[(0,l.jsx)("strong",{children:t("inspector.jinja2Vars")}),(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:le,children:t("inspector.jinja2AddVar")})]}),(0,l.jsx)("small",{children:t("inspector.jinja2ModeHint")}),(0,l.jsx)("small",{children:t("inspector.jinja2VarsHint")}),x.length===0?(0,l.jsx)("div",{className:"wfc-jinja2-empty",children:t("inspector.jinja2NoVars")}):x.map((ge,Me)=>(0,l.jsxs)("div",{className:"wfc-jinja2-row",children:[(0,l.jsx)("input",{value:ge.name,onChange:_e=>Tn(Me,_e.target.value),placeholder:t("inspector.jinja2VarNamePlaceholder"),"aria-label":t("inspector.jinja2VarName"),spellCheck:!1}),(0,l.jsx)("input",{value:ge.value,onChange:_e=>Le(Me,_e.target.value),placeholder:t("inspector.jinja2VarValuePlaceholder"),"aria-label":t("inspector.jinja2VarValue"),spellCheck:!1}),(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-jinja2-remove",onClick:()=>Ee(Me),title:t("inspector.jinja2RemoveVar"),children:t("inspector.jinja2RemoveVar")})]},Me))]})]})},pm=async()=>{if(!j||j.kind!=="llm"||b===null)return;let d=R.trim();if(d===""){G(t("inspector.schemaAiDescriptionRequired"));return}let x=b,C=j,A=C.modelSelector?.[0]==="env"?C.modelSelector[1]:void 0,W=A?h.find(Ee=>Ee.name===A):void 0;if(A&&!W){G(t("inspector.modelVariableMissingHint"));return}let $=W?.value.completionParams,re=W?.value.provider??C.provider,X=W?.value.model??C.model,me=$?$.reasoningEffort:C.reasoningEffort,le=$?$.temperature:C.temperature,Le=$?$.maxTokens:C.maxTokens;Y(!0),G(null);try{let Ee=await $e("generate-schema",{description:d,...re?{provider:re}:{},...X?{model:X}:{},...me?{reasoningEffort:me}:{},...typeof le=="number"?{temperature:le}:{},...typeof Le=="number"?{maxTokens:Le}:{}},18e4);if(typeof Ee.schema!="string"||Ee.schema.trim()==="")throw new Be("AI \u672A\u8FD4\u56DE JSON Schema","LLM_SCHEMA_GENERATION_FAILED");p(Tn=>Tn.map(ge=>ge.id===x?{...ge,data:{...ge.data,structuredOutputSchema:Ee.schema}}:ge)),Se(),ce.current===x&&(D("json"),G(null))}catch(Ee){ce.current===x&&G(ye(Ee))}finally{ce.current===x&&Y(!1)}},mm=()=>{if(!j||j.kind!=="llm")return null;let d=j.structuredOutputEnabled===!0,x=j.structuredOutputSchema??"",C=null;if(x.trim()==="")C=t("inspector.schemaEmpty");else try{let A=JSON.parse(x);(A===null||typeof A!="object"||Array.isArray(A))&&(C=t("inspector.schemaMustObject"))}catch(A){C=`${t("inspector.schemaInvalidPrefix")}${A instanceof Error?A.message:String(A)}`}return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,l.jsx)("input",{type:"checkbox",checked:d,onChange:A=>{let W=A.target.checked;fe({structuredOutputEnabled:W?!0:void 0,...W&&x.trim()===""?{structuredOutputSchema:Yp}:{}}),W&&D("fields")}}),(0,l.jsx)("span",{children:t("inspector.structuredOutput")})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.structuredOutputHint")}),d&&(0,l.jsxs)("div",{className:"wfc-field",children:[(0,l.jsxs)("div",{className:"wfc-schema-tabs",role:"tablist","aria-label":t("inspector.structuredOutput"),children:[(0,l.jsx)("button",{type:"button",role:"tab","aria-selected":I==="fields",className:`wfc-btn is-ghost ${I==="fields"?"is-active":""}`,onClick:()=>D("fields"),children:t("inspector.schemaFields")}),(0,l.jsx)("button",{type:"button",role:"tab","aria-selected":I==="json",className:`wfc-btn is-ghost ${I==="json"?"is-active":""}`,onClick:()=>D("json"),children:t("inspector.schemaJson")}),(0,l.jsx)("button",{type:"button",role:"tab","aria-selected":I==="ai",className:`wfc-btn is-ghost ${I==="ai"?"is-active":""}`,onClick:()=>D("ai"),children:t("inspector.schemaAi")})]}),I==="fields"?(0,l.jsx)(Kx,{schemaText:x,onChange:A=>fe({structuredOutputSchema:A}),t}):I==="json"?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("textarea",{className:"wfc-code-input",value:x,onChange:A=>fe({structuredOutputSchema:A.target.value}),rows:12,spellCheck:!1,placeholder:Yp}),C!==null&&(0,l.jsx)("p",{className:"wfc-schema-error",children:C})]}):(0,l.jsxs)("div",{className:"wfc-schema-ai",children:[(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.schemaAiHint")}),(0,l.jsx)("textarea",{value:R,onChange:A=>z(A.target.value),rows:4,placeholder:t("inspector.schemaAiPlaceholder"),"aria-label":t("inspector.schemaAiDescription")}),J!==null&&(0,l.jsx)("p",{className:"wfc-schema-error",children:J}),(0,l.jsx)("div",{className:"wfc-msg-add",children:(0,l.jsx)("button",{type:"button",className:"wfc-btn",disabled:B||R.trim()==="",onClick:()=>{pm()},children:t(B?"inspector.schemaAiGenerating":"inspector.schemaAiGenerate")})}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.schemaAiResultHint")})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.structuredOutputResultHint")})]})]})},hm=d=>{if(!j||b===null)return;let x=()=>{g(C=>C.filter(A=>!(A.source===b&&A.sourceHandle==="fail-branch")))};if(d==="none"){x(),fe({errorStrategy:void 0,defaultValues:void 0});return}if(d==="default-value"){x();let C=j.defaultValues,A=C&&C.length>0?C:ac(j.kind);fe({errorStrategy:"default-value",defaultValues:A});return}fe({errorStrategy:"fail-branch",defaultValues:void 0})},Yo=d=>{if(!j)return;let x=j.retryConfig??{enabled:!1,maxRetries:Pt.maxRetries,retryIntervalMs:Pt.retryIntervalMs};fe({retryConfig:{...x,...d}})},gm=()=>{if(!j||!Jp.includes(j.kind))return null;let d=j.retryConfig,x=d?.enabled===!0,C=d?.exponentialBackoff,A=j.errorStrategy??"none",W=j.defaultValues,$=W&&W.length>0?W:A==="default-value"?ac(j.kind):[],re=le=>fe({defaultValues:le}),X=(le,Le)=>{re($.map((Ee,Tn)=>Tn===le?{...Ee,...Le}:Ee))},me=le=>{Yo({exponentialBackoff:{enabled:C?.enabled??!0,multiplier:C?.multiplier??Pt.backoffMultiplier,maxIntervalMs:C?.maxIntervalMs??Pt.backoffMaxIntervalMs,...le}})};return(0,l.jsxs)("div",{className:"wfc-error-editor",children:[(0,l.jsx)("div",{className:"wfc-error-title",children:t("inspector.errorHandling")}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.retryHint")}),(0,l.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,l.jsx)("input",{type:"checkbox",checked:x,onChange:le=>{let Le=le.target.checked;Yo(Le?{enabled:!0,maxRetries:d?.maxRetries??Pt.maxRetries,retryIntervalMs:d?.retryIntervalMs??Pt.retryIntervalMs,...C?{exponentialBackoff:C}:{}}:{enabled:!1})}}),(0,l.jsx)("span",{children:t("inspector.retryOnFailure")})]}),x&&(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("div",{className:"wfc-error-grid",children:[(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.retryMax")}),(0,l.jsx)("input",{type:"number",min:1,max:10,step:1,value:d?.maxRetries??Pt.maxRetries,onChange:le=>Yo({maxRetries:zs(le.target.value,1,10,d?.maxRetries??Pt.maxRetries)})})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.retryInterval")}),(0,l.jsx)("input",{type:"number",min:100,max:5e3,step:100,value:d?.retryIntervalMs??Pt.retryIntervalMs,onChange:le=>Yo({retryIntervalMs:zs(le.target.value,100,5e3,d?.retryIntervalMs??Pt.retryIntervalMs)})})]})]}),(0,l.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,l.jsx)("input",{type:"checkbox",checked:C?.enabled===!0,onChange:le=>me({enabled:le.target.checked})}),(0,l.jsx)("span",{children:t("inspector.retryBackoff")})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.retryBackoffHint")}),C?.enabled===!0&&(0,l.jsxs)("div",{className:"wfc-error-grid",children:[(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.retryMultiplier")}),(0,l.jsx)("input",{type:"number",min:1,max:10,step:.1,value:C.multiplier,onChange:le=>me({multiplier:Xp(le.target.value,1,10,C.multiplier)})})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.retryMaxInterval")}),(0,l.jsx)("input",{type:"number",min:100,max:6e5,step:100,value:C.maxIntervalMs,onChange:le=>me({maxIntervalMs:zs(le.target.value,100,6e5,C.maxIntervalMs)})})]})]})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.errorStrategy")}),(0,l.jsxs)("select",{value:A,onChange:le=>hm(le.target.value),children:[(0,l.jsx)("option",{value:"none",children:t("inspector.errorStrategyNone")}),(0,l.jsx)("option",{value:"default-value",children:t("inspector.errorStrategyDefault")}),(0,l.jsx)("option",{value:"fail-branch",children:t("inspector.errorStrategyFailBranch")})]})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.errorHandlingHint")}),A==="fail-branch"&&(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.failBranchHint")}),A==="default-value"&&(0,l.jsxs)("div",{className:"wfc-error-defaults",children:[(0,l.jsx)("div",{className:"wfc-error-subtitle",children:t("inspector.defaultValues")}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.defaultValuesHint")}),$.map((le,Le)=>(0,l.jsxs)("div",{className:"wfc-error-default-row",children:[j.kind==="code"?(0,l.jsx)("input",{value:le.key,placeholder:t("inspector.defaultValueKeyPlaceholder"),"aria-label":t("inspector.defaultValueKey"),onChange:Ee=>X(Le,{key:Ee.target.value.slice(0,80)})}):(0,l.jsx)("span",{className:"wfc-error-default-key",children:le.key}),j.kind==="code"?(0,l.jsx)("select",{value:le.type,"aria-label":t("inspector.defaultValueType"),onChange:Ee=>X(Le,{type:Ee.target.value}),children:Ex.map(Ee=>(0,l.jsx)("option",{value:Ee,children:Ee},Ee))}):(0,l.jsx)("span",{className:"wfc-error-default-type",children:le.type}),(0,l.jsx)("input",{value:le.value,"aria-label":`${t("inspector.defaultValueValue")} ${le.key}`,onChange:Ee=>X(Le,{value:Ee.target.value.slice(0,2e4)})}),j.kind==="code"&&(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-error-default-remove",onClick:()=>re($.filter((Ee,Tn)=>Tn!==Le)),children:t("inspector.defaultValueRemove")})]},`${le.key}-${Le}`)),j.kind==="code"&&(0,l.jsx)("div",{className:"wfc-msg-add",children:(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>re([...$,{key:"",type:"string",value:""}]),children:t("inspector.defaultValueAdd")})}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.defaultValueErrorsHint")})]})]})},wm=()=>{if(!Jt)return null;let d=Nn!==null&&h.some($=>$.id===Nn)?Nn:h[0]?.id??null,x=d!==null?h.find($=>$.id===d)??null:null,C=x&&x.value.provider&&x.value.model?`${x.value.provider}\0${x.value.model}`:"",A=new Map;for(let $ of K){let re=A.get($.provider)??[];re.push($),A.set($.provider,re)}let W=x?K.some($=>$.provider===x.value.provider&&$.model===x.value.model):!1;return(0,l.jsx)("div",{className:"wfc-monitor-backdrop wfc-env-backdrop",role:"presentation",onClick:hc,children:(0,l.jsxs)("div",{className:"wfc-monitor wfc-env-modal",role:"dialog","aria-modal":"true","aria-label":t("env.title"),onClick:$=>$.stopPropagation(),children:[(0,l.jsxs)("div",{className:"wfc-monitor-head",children:[(0,l.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,l.jsx)("strong",{children:t("env.title")}),(0,l.jsx)("span",{children:t("env.subtitle")})]}),(0,l.jsx)("span",{className:"wfc-monitor-head-actions",children:(0,l.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:hc,children:t("env.close")})})]}),(0,l.jsxs)("div",{className:"wfc-env-body",children:[(0,l.jsxs)("aside",{className:"wfc-env-list",children:[h.length===0?(0,l.jsx)("div",{className:"wfc-run-empty",children:t("env.empty")}):h.map($=>(0,l.jsxs)("button",{type:"button",className:`wfc-env-item${d===$.id?" is-active":""}`,onClick:()=>_n($.id),children:[(0,l.jsx)("strong",{children:$.name}),(0,l.jsxs)("small",{children:[$.value.provider," / ",$.value.model]})]},$.id)),(0,l.jsx)("button",{type:"button",className:"wfc-btn",onClick:im,children:t("env.new")})]}),(0,l.jsx)("div",{className:"wfc-env-form",children:x?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("env.name")}),(0,l.jsx)("input",{value:x.name,onChange:$=>am(x.id,$.target.value),placeholder:t("env.namePlaceholder"),spellCheck:!1}),(0,l.jsx)("small",{children:t("env.nameHint")})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("env.model")}),(0,l.jsxs)("select",{value:C,onChange:$=>{let re=$.target.value;if(re==="")return;let[X,...me]=re.split("\0");gc(x.id,le=>({...le,provider:X,model:me.join("\0")}))},children:[C===""&&(0,l.jsx)("option",{value:"",children:t("env.modelPlaceholder")}),x.value.provider&&x.value.model&&!W&&(0,l.jsxs)("option",{value:C,children:[x.value.provider," / ",x.value.model]}),Array.from(A.entries()).map(([$,re])=>(0,l.jsx)("optgroup",{label:$,children:re.map(X=>(0,l.jsx)("option",{value:`${X.provider}\0${X.model}`,children:X.name&&X.name!==X.model?`${X.name} (${X.model})`:X.model},`${X.provider}\0${X.model}`))},$))]}),C===""&&(0,l.jsx)("small",{className:"wfc-schema-error",children:t("env.modelMissing")})]}),(0,l.jsxs)("div",{className:"wfc-error-grid",children:[(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("env.temperature")}),(0,l.jsx)("input",{type:"number",min:0,max:2,step:.1,value:x.value.completionParams?.temperature??"",onChange:$=>{let re=$.target.value;sa(x.id,{temperature:re===""?void 0:Xp(re,0,2,x.value.completionParams?.temperature??0)})},placeholder:"\u2014"})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("env.maxTokens")}),(0,l.jsx)("input",{type:"number",min:1,step:1,value:x.value.completionParams?.maxTokens??"",onChange:$=>{let re=$.target.value;sa(x.id,{maxTokens:re===""?void 0:zs(re,1,1e6,x.value.completionParams?.maxTokens??1)})},placeholder:"\u2014"})]})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("env.reasoningEffort")}),(0,l.jsx)("input",{value:x.value.completionParams?.reasoningEffort??"",onChange:$=>{let re=$.target.value;sa(x.id,{reasoningEffort:re.trim()===""?void 0:re.slice(0,100)})},placeholder:"off / low / high / max",spellCheck:!1})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("env.completionHint")}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("env.description")}),(0,l.jsx)("input",{value:x.description??"",onChange:$=>rm(x.id,{description:$.target.value.slice(0,500)}),maxLength:500})]}),(0,l.jsxs)("div",{className:"wfc-env-danger-row",children:[(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("env.deleteHint")}),(0,l.jsx)("button",{type:"button",className:"wfc-btn is-danger",onClick:()=>sm(x.id),children:t("env.delete")})]})]}):(0,l.jsx)("div",{className:"wfc-run-empty",children:t("env.empty")})})]})]})})},Jo=(0,P.useCallback)(d=>{b!==null&&(p(x=>x.map(C=>{if(C.id!==b)return C;let A=C.data;return{...C,data:{...C.data,conditions:d([...A.conditions??[]])}}})),Se())},[Se,b,p]),ni=(0,P.useCallback)(d=>{b!==null&&(p(x=>x.map(C=>{if(C.id!==b)return C;let A=C.data;return{...C,data:{...C.data,assignments:d([...A.assignments??[]])}}})),Se())},[Se,b,p]),oi=(0,P.useCallback)(d=>{b!==null&&(p(x=>x.map(C=>{if(C.id!==b)return C;let A=C.data;return{...C,data:{...C.data,headers:d([...A.headers??[]])}}})),Se())},[Se,b,p]),ym=(0,P.useCallback)(()=>{b!==null&&(p(d=>d.filter(x=>x.id!==b)),g(d=>d.filter(x=>x.source!==b&&x.target!==b)),N(null),Se())},[Se,b,g,p]),eo=(0,P.useCallback)(()=>({version:"0.2.0",kind:"app",app:{mode:"workflow",name:o.trim()||"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:u.map(d=>({id:String(d.id),type:d.data.kind,position:{x:d.position?.x??0,y:d.position?.y??0},data:{...d.data}})),edges:f.map(d=>({id:String(d.id),source:String(d.source),target:String(d.target),sourceHandle:typeof d.sourceHandle=="string"?d.sourceHandle:null,targetHandle:typeof d.targetHandle=="string"?d.targetHandle:null}))},environmentVariables:JSON.parse(JSON.stringify(h??[]))}}),[f,h,o,u]),ye=(0,P.useCallback)(d=>d instanceof Be?d.code?`${d.message}\uFF08${d.code}\uFF09`:d.message:d instanceof Error?d.message:String(d),[]),bm=(0,P.useCallback)(async()=>{if(S===null){E("save"),Z(null);try{let d=await $e("save",{workflow:eo(),id:a},6e4);U(d.savedAt),s(d.apps),c(d.id),M(!1),Ae(t("status.saved"))}catch(d){Z(ye(d))}finally{E(null)}}},[S,a,ye,t,eo]),vm=(0,P.useCallback)(async()=>{if(S===null&&!(T&&!window.confirm(t("run.confirmReload")))){E("load"),Z(null),Ae(t("status.loading"));try{let d=await $e("bootstrap",{},6e4);Xe(d.workflow),d.apps&&s(d.apps),(d.activeId??d.appId)&&c(d.activeId??d.appId??"default"),U(d.savedAt),q(d.model),_(d.models??[]),ie(d.warning??null),M(!1),Ae("")}catch(d){Z(ye(d)),Ae("")}finally{E(null)}}},[Xe,S,T,ye,t]),ri=(0,P.useCallback)(async()=>{try{let x=(await $e("run-history",{id:a,limit:20},3e4)).runs??[];se(x),x.length===0&&he(!1)}catch{}},[a]);(0,P.useEffect)(()=>{if(!v)return;let d=!0;return $e("run-history",{id:a,limit:20},3e4).then(x=>{if(!d)return;let C=x.runs??[];se(C),C.length===0&&he(!1)}).catch(()=>{d&&se([])}),()=>{d=!1}},[a,v]),(0,P.useEffect)(()=>{ce.current=b,z(""),G(null),Y(!1)},[b]),(0,P.useEffect)(()=>()=>{an.current?.abort()},[]);let to=(0,P.useCallback)(async(d,x)=>{if(S!==null)return;let C=new AbortController;an.current=C,E("run"),Z(null),Q(null),ae(null),he(!1),We(null),nt(d??null),Fe({});let A=d?.kind==="single"?"Single":"To";Ae(d?`${t(`status.running${A}`)}\u300C${d.title}\u300D`:t("status.running"));try{let W=eo(),$=W.workflow.graph.nodes.find(X=>X.type==="start"),re={result:null};if(await Dx("run-stream",{workflow:W,id:a,input:x??$?.data.input??"",...d?d.kind==="single"?{onlyNodeId:d.nodeId}:{stopAtNodeId:d.nodeId}:{}},X=>{if(X.type==="run-start")ae({startedAt:X.at,nodes:[],tokens:{},reasoning:{},retries:{}}),Fe({});else if(X.type==="node-start")Fe(me=>({...me,[X.nodeId]:"running"})),ae(me=>{let le=me??{startedAt:Date.now(),nodes:[],tokens:{},reasoning:{},retries:{}};return{...le,nodes:[...le.nodes,{nodeId:X.nodeId,nodeType:X.nodeType,title:X.title,index:X.index,status:"running"}]}});else if(X.type==="node-token")ae(me=>me&&{...me,tokens:{...me.tokens,[X.nodeId]:(me.tokens[X.nodeId]??"")+X.delta}});else if(X.type==="node-reasoning")ae(me=>me&&{...me,reasoning:{...me.reasoning,[X.nodeId]:(me.reasoning[X.nodeId]??"")+X.delta}});else if(X.type==="node-retry")Fe(me=>({...me,[X.nodeId]:"running"})),ae(me=>me&&{...me,tokens:{...me.tokens,[X.nodeId]:""},reasoning:{...me.reasoning,[X.nodeId]:""},retries:{...me.retries??{},[X.nodeId]:{attempt:X.attempt,maxRetries:X.maxRetries,message:X.error.message}}});else if(X.type==="node-end"){let me=X.step.fallback==="fail-branch";Fe(le=>({...le,[X.nodeId]:me?"error":"done"})),ae(le=>{if(!le)return le;let Le={...le.tokens};return X.step.fallback==="fail-branch"?Le[X.nodeId]="":X.step.fallback==="default-value"&&(Le[X.nodeId]=X.step.output),{...le,...X.step.fallback?{reasoning:{...le.reasoning,[X.nodeId]:""}}:{},tokens:Le,nodes:le.nodes.map(Ee=>Ee.nodeId===X.nodeId?{...Ee,status:me?"error":"done"}:Ee)}})}else X.type==="run-end"&&(re.result=X.result,Fe(me=>{let le={...me};for(let Le of Object.keys(le))le[Le]==="running"&&(le[Le]="done");return le}),Q(X.result))},6e5,C.signal),!re.result)throw new Be("\u8FD0\u884C\u6D41\u610F\u5916\u7ED3\u675F\uFF08\u672A\u6536\u5230 run-end\uFF09","STREAM_INCOMPLETE");Ae(d?`${t(`status.ran${A}`)}\u300C${d.title}\u300D`:t("status.done")),ae(null)}catch(W){Z(C.signal.aborted?t("run.cancelled"):ye(W)),Ae(""),ae(null),Fe($=>{let re={...$};for(let X of Object.keys(re))re[X]==="running"&&(re[X]="error");return re})}finally{an.current===C&&(an.current=null),E(null),d||(C.signal.aborted?window.setTimeout(()=>{ri()},800):ri())}},[S,a,ye,ri,t,eo]),xm=(0,P.useCallback)(()=>{to()},[to]),km=(0,P.useCallback)(()=>{!Ue||!j||S!==null||to({nodeId:Ue.id,title:j.title||Ue.id,kind:"to"})},[S,to,j,Ue]),Sm=(0,P.useCallback)(()=>{if(!Ue||!j||S!==null)return;let d=u.find(C=>C.data.kind==="start"),x=d?d.data:null;ut(x?.input??""),Je(!0)},[S,u,j,Ue]),wc=(0,P.useCallback)(()=>Je(!1),[]),Nm=(0,P.useCallback)(()=>{!Ue||!j||(Je(!1),to({nodeId:Ue.id,title:j.title||Ue.id,kind:"single"},st))},[to,j,Ue,st]);(0,P.useEffect)(()=>{if(!yt)return;let d=x=>{x.key==="Escape"&&Je(!1)};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[yt]);let yc=(0,P.useCallback)(()=>{an.current?.abort()},[]),aa=(0,P.useCallback)(async()=>{Br(!0),Fr(null);try{let d=await $e("monitor",{limit:20},3e4);Ys(d)}catch(d){Fr(ye(d))}finally{Br(!1)}},[ye]),_m=(0,P.useCallback)(()=>{$o(!0),aa()},[aa]),bc=(0,P.useCallback)(()=>{$o(!1)},[]);(0,P.useEffect)(()=>{if(!Ro)return;let d=x=>{x.key==="Escape"&&$o(!1)};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[Ro]);let ii=(0,P.useCallback)(async d=>{Vo(!0),Te(null);try{let x=await $e("knowledge-get",{id:d},3e4);Yn(x.base)}catch(x){Te(ye(x)),Yn(null)}finally{Vo(!1)}},[ye]),vt=(0,P.useCallback)(async d=>{Wr(!0),Te(null);try{let C=(await $e("knowledge-list",{},3e4)).bases??[];Js(C),Gr(C);let A=d&&C.some(W=>W.id===d)?d:C[0]?.id??null;qr(A),En(null),A?await ii(A):(Yn(null),Vo(!1))}catch(x){Te(ye(x))}finally{Wr(!1)}},[ye,ii]);(0,P.useEffect)(()=>{if(!v||!b||j?.kind!=="knowledge-retrieval")return;let d=!0;return $e("knowledge-list",{},3e4).then(x=>{d&&Gr(x.bases??[])}).catch(()=>{}),()=>{d=!1}},[v,b,j?.kind]);let vc=(0,P.useCallback)(()=>{Ho(!0),Te(null),En(null),vt()},[vt]),xc=(0,P.useCallback)(()=>Ho(!1),[]),Em=(0,P.useCallback)(d=>{qr(d),En(null),Te(null),ii(d)},[ii]);(0,P.useEffect)(()=>{if(!Lo)return;let d=x=>{x.key==="Escape"&&Ho(!1)};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[Lo]);let Cm=(0,P.useCallback)(async()=>{if(ze)return;let d=zo.trim();if(d===""){Te(t("kb.nameRequired"));return}dt("create"),Te(null);try{let x=await $e("knowledge-create",{name:d,description:Bo.trim()},3e4);Jr(""),Xr(""),await vt(x.base.id)}catch(x){Te(ye(x))}finally{dt(null)}},[ye,ze,Bo,zo,vt,t]),Mm=(0,P.useCallback)(async()=>{if(!(!Ce||ze)&&window.confirm(t("kb.kbDeleteConfirm"))){dt("delete-kb"),Te(null);try{await $e("knowledge-delete",{id:Ce.id},3e4),Yn(null),En(null),await vt()}catch(d){Te(ye(d))}finally{dt(null)}}},[ye,ze,Ce,vt,t]),Tm=(0,P.useCallback)(async()=>{if(!Ce||ze)return;let d=Xn.trim();if(d===""){Te(t("kb.textRequired"));return}dt("add-doc"),Te(null);try{await $e("knowledge-add-doc",{kbId:Ce.id,title:jo.trim(),text:d},6e4),Jn(""),Gn(""),await vt(Ce.id)}catch(x){Te(ye(x))}finally{dt(null)}},[ye,ze,Ce,Xn,jo,vt,t]),Am=(0,P.useCallback)(async d=>{let x=d.target.files?.[0];if(d.target.value="",!!x){Te(null);try{let C=await x.text();if(C.trim()===""){Te(t("kb.fileEmpty"));return}if(C.length>3e5){Te(t("kb.fileTooLarge"));return}Jn(A=>A.trim()!==""?A:x.name.replace(/\.[^.]+$/,"").slice(0,120)),Gn(C)}catch{Te(t("kb.fileReadFailed"))}}},[t]),Im=(0,P.useCallback)(async d=>{if(!(!Ce||ze)&&window.confirm(t("kb.docDeleteConfirm"))){dt("delete-doc"),Te(null);try{await $e("knowledge-delete-doc",{kbId:Ce.id,docId:d},3e4),await vt(Ce.id)}catch(x){Te(ye(x))}finally{dt(null)}}},[ye,ze,Ce,vt,t]),Dm=(0,P.useCallback)(async()=>{if(!Ce||ze)return;let d=Fo.trim();if(d===""){Te(t("kb.queryRequired"));return}dt("query"),Te(null);try{let x=Math.min(10,Math.max(1,Math.round(Number(Ko)||3))),C=await $e("knowledge-query",{kbId:Ce.id,query:d,topK:x},6e4);En(C.result)}catch(x){Te(ye(x))}finally{dt(null)}},[ye,ze,Ce,Fo,Ko,t]);(0,P.useEffect)(()=>{Rt&&Zr.current?.scrollIntoView({block:"nearest",behavior:"smooth"})},[Rt]);let Om=(0,P.useCallback)(d=>{if(he(!1),ae(null),nt(null),Fe({}),We(d.id),Ae(`${t("run.historyView")} \xB7 ${js(d.startedAt)}`),d.status==="success"&&d.result)Q(d.result),Z(null);else{Q(null);let x=d.error?.message??t("run.historyFailed");Z(d.error?.code?`${x}\uFF08${d.error.code}\uFF09`:x)}},[t]),Pm=(0,P.useCallback)(async()=>{if(!xe&&window.confirm(t("run.clearHistoryConfirm"))){Ve(!0);try{let d=await $e("run-history",{id:a,limit:20,clear:!0},3e4);se(d.runs??[]),he(!1),We(null)}catch(d){Z(ye(d))}finally{Ve(!1)}}},[a,ye,xe,t]),Rm=(0,P.useCallback)(async d=>{let x=d.target.value;if(!(x===a||S!==null)&&!(T&&!window.confirm(t("toolbar.switchConfirm")))){E("load"),Z(null),Ae(t("status.loading"));try{let C=await $e("bootstrap",{id:x},6e4);Xe(C.workflow),s(C.apps??i),c(C.activeId??x),U(C.savedAt),q(C.model),_(C.models??[]),ie(C.warning??null),M(!1),Ae("")}catch(C){Z(ye(C)),Ae("")}finally{E(null)}}},[i,Xe,S,a,T,ye,t]),$m=(0,P.useCallback)(async()=>{if(S===null&&!(T&&!window.confirm(t("toolbar.switchConfirm")))){E("load"),Z(null);try{let d=await $e("create",{name:t("toolbar.untitled")},6e4);Xe(d.workflow),s(d.apps),c(d.id),U(d.savedAt),ie(null),M(!1),Ae("")}catch(d){Z(ye(d))}finally{E(null)}}},[Xe,S,T,ye,t]),Lm=(0,P.useCallback)(async()=>{if(S===null&&!(T&&!window.confirm(t("toolbar.duplicateConfirm")))){E("load"),Z(null);try{let d=await $e("duplicate",{id:a},6e4);Xe(d.workflow),s(d.apps),c(d.id),U(d.savedAt),ie(null),M(!1),Ae("")}catch(d){Z(ye(d))}finally{E(null)}}},[Xe,S,a,T,ye,t]),Hm=(0,P.useCallback)(async()=>{if(S===null&&window.confirm(t("toolbar.deleteConfirm"))){E("load"),Z(null);try{let d=await $e("delete",{id:a},6e4);Xe(d.workflow),s(d.apps),c(d.activeId),U(d.savedAt),ie(d.warning??null),M(!1),Ae("")}catch(d){Z(ye(d))}finally{E(null)}}},[Xe,S,a,ye,t]),Vm=(0,P.useCallback)(async d=>{let x=d.target.files?.[0];if(d.target.value="",!(!x||S!==null)&&!(T&&!window.confirm(t("toolbar.importConfirm")))){E("load"),Z(null);try{let C=await x.text(),A;try{A=ja(C)}catch($){throw new Error(`DSL \u6587\u4EF6\u4E0D\u662F\u5408\u6CD5 YAML/JSON\uFF1A${$ instanceof Error?$.message:String($)}`)}let W=await $e("import-dsl",{dsl:A},6e4);Xe(W.workflow),s($=>$.map(re=>re.id===a?{...re,name:W.workflow.app.name}:re)),ie(W.warnings&&W.warnings.length>0?W.warnings.join("\uFF1B"):null),M(!0),Ae(t("toolbar.imported"))}catch(C){Z(ye(C)),Ae("")}finally{E(null)}}},[Xe,S,a,T,ye,t]),zm=(0,P.useCallback)(async()=>{if(S===null){E("save"),Z(null);try{let d=await $e("export-dsl",{workflow:eo(),saveToFile:!0},6e4);ie(d.warnings&&d.warnings.length>0?d.warnings.join("\uFF1B"):null),Ae(d.path?`${t("toolbar.exported")} \u2192 ${d.path}`:t("toolbar.exported"))}catch(d){Z(ye(d)),Ae("")}finally{E(null)}}},[S,ye,t,eo]);(0,P.useEffect)(()=>{if(!v)return;let d=Us(o,u,f,h),x=$t.current;if(!(x.current&&Po(d)===Po(x.current)))return et.current!==null&&window.clearTimeout(et.current),et.current=window.setTimeout(()=>{et.current=null;let C=Us(o,u,f,h),A=$t.current;if(!A.current){A.current=C,Cn(W=>W+1);return}Po(C)!==Po(A.current)&&(A.past=[...A.past.slice(-49),A.current],A.future=[],A.current=C,Cn(W=>W+1))},350),()=>{et.current!==null&&(window.clearTimeout(et.current),et.current=null)}},[h,o,u,f,v]);let si=(0,P.useCallback)(()=>{et.current!==null&&(window.clearTimeout(et.current),et.current=null);let d=Us(o,u,f,h),x=$t.current;if(!x.current){x.current=d;return}Po(d)!==Po(x.current)&&(x.past=[...x.past.slice(-49),x.current],x.future=[],x.current=d)},[h,o,u,f]),ai=(0,P.useCallback)(d=>{r(d.name),p(d.nodes.map(x=>({id:x.id,type:x.type,position:{x:x.position.x,y:x.position.y},data:JSON.parse(JSON.stringify(x.data??{}))}))),g(d.edges.map(x=>{let C=qs(x.sourceHandle);return{...x,...C?{style:C}:{}}})),w(JSON.parse(JSON.stringify(d.environmentVariables??[]))),N(null),M(!0),Z(null)},[g,p]),la=(0,P.useCallback)(()=>{if(S!==null)return;si();let d=$t.current;if(d.past.length===0)return;let x=d.past[d.past.length-1];d.past=d.past.slice(0,-1),d.current&&(d.future=[d.current,...d.future].slice(0,50)),d.current=x,ai(x),Cn(C=>C+1)},[ai,S,si]),ca=(0,P.useCallback)(()=>{if(S!==null)return;si();let d=$t.current;if(d.future.length===0)return;let x=d.future[0];d.future=d.future.slice(1),d.current&&(d.past=[...d.past.slice(-49),d.current]),d.current=x,ai(x),Cn(C=>C+1)},[ai,S,si]);(0,P.useEffect)(()=>{let d=x=>{if(!v||S!==null)return;let C=x.target,A=C?.tagName?.toLowerCase();if(A==="input"||A==="textarea"||A==="select"||C?.isContentEditable===!0||!(x.ctrlKey||x.metaKey))return;let W=x.key.toLowerCase();W==="z"&&!x.shiftKey?(x.preventDefault(),la()):(W==="z"&&x.shiftKey||W==="y")&&(x.preventDefault(),ca())};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[S,v,ca,la]);let kc=O?`${t("toolbar.saved")} ${(()=>{try{return new Date(O).toLocaleTimeString()}catch{return""}})()}`:"",Bm=[{key:"basic",title:t("palette.section.basic"),items:[{kind:"start",label:t("palette.start"),desc:t("palette.startDesc"),glyph:"\u25B6"},{kind:"end",label:t("palette.end"),desc:t("palette.endDesc"),glyph:"\u25A0"},{kind:"answer",label:t("palette.answer"),desc:t("palette.answerDesc"),glyph:"ANS"}]},{key:"model",title:t("palette.section.model"),items:[{kind:"llm",label:t("palette.llm"),desc:t("palette.llmDesc"),glyph:"AI"},{kind:"agent",label:t("palette.agent"),desc:t("palette.agentDesc"),glyph:"AG"}]},{key:"logic",title:t("palette.section.logic"),items:[{kind:"template-transform",label:t("palette.template"),desc:t("palette.templateDesc"),glyph:"{ }"},{kind:"if-else",label:t("palette.ifElse"),desc:t("palette.ifElseDesc"),glyph:"IF"},{kind:"variable-assigner",label:t("palette.assigner"),desc:t("palette.assignerDesc"),glyph:"VAR"}]},{key:"knowledge",title:t("palette.section.knowledge"),items:[{kind:"knowledge-retrieval",label:t("palette.knowledge"),desc:t("palette.knowledgeDesc"),glyph:"KB"}]},{key:"code",title:t("palette.section.code"),items:[{kind:"code",label:t("palette.code"),desc:t("palette.codeDesc"),glyph:"</>"},{kind:"http",label:t("palette.http"),desc:t("palette.httpDesc"),glyph:"HTTP"}]}];return(0,l.jsxs)("div",{className:"workflow-canvas",children:[(0,l.jsxs)("header",{className:"wfc-toolbar",children:[(0,l.jsxs)("div",{className:"wfc-brand",children:[(0,l.jsx)("span",{className:"wfc-brand-mark","aria-hidden":"true",children:"W"}),(0,l.jsx)("span",{children:t("brand")}),(0,l.jsx)("span",{className:"wfc-brand-sub",children:t("brandSub")})]}),(0,l.jsxs)("select",{className:"wfc-app-select",value:a,onChange:Rm,disabled:S!==null||i.length===0,"aria-label":t("toolbar.apps"),title:t("toolbar.apps"),children:[i.length===0&&(0,l.jsx)("option",{value:a,children:t("toolbar.loading")}),i.map(d=>(0,l.jsx)("option",{value:d.id,children:d.name},d.id))]}),(0,l.jsx)("input",{className:"wfc-name",value:o,onChange:d=>{r(d.target.value),Se()},placeholder:t("toolbar.untitled"),"aria-label":t("toolbar.untitled"),spellCheck:!1}),(0,l.jsx)("span",{className:"wfc-toolbar-spacer"}),(0,l.jsx)("span",{className:"wfc-status",title:kc||void 0,children:S==="load"?t("toolbar.loading"):T?t("toolbar.dirty"):kc||t("toolbar.default")}),(0,l.jsx)("input",{ref:ti,type:"file",accept:".yml,.yaml,.json",style:{display:"none"},onChange:Vm}),(0,l.jsxs)("div",{className:"wfc-history",children:[(0,l.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:la,disabled:S!==null||!v||$t.current.past.length===0,title:`${t("toolbar.undo")} (Ctrl+Z)`,"aria-label":t("toolbar.undo"),children:(0,l.jsx)("span",{"aria-hidden":"true",children:"\u21B6"})}),(0,l.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:ca,disabled:S!==null||!v||$t.current.future.length===0,title:`${t("toolbar.redo")} (Ctrl+Shift+Z / Ctrl+Y)`,"aria-label":t("toolbar.redo"),children:(0,l.jsx)("span",{"aria-hidden":"true",children:"\u21B7"})})]}),(0,l.jsxs)("div",{className:"wfc-toolbar-actions",children:[(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>ti.current?.click(),disabled:S!==null||!v,children:t("toolbar.import")}),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:zm,disabled:S!==null||!v,children:t("toolbar.export")}),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:$m,disabled:S!==null||!v,children:t("toolbar.new")}),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:Lm,disabled:S!==null||!v,children:t("toolbar.duplicate")}),(0,l.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Hm,disabled:S!==null||!v,children:t("toolbar.delete")}),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:vm,disabled:S!==null,children:t("toolbar.reload")}),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:bm,disabled:S!==null||!v,children:t("toolbar.save")}),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:_m,disabled:S!==null||!v,children:t("toolbar.monitor")}),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:vc,disabled:S!==null||!v,children:t("toolbar.knowledge")}),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:ia,disabled:S!==null||!v,title:t("toolbar.modelVarsTitle"),children:t("toolbar.modelVars")}),S==="run"?(0,l.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:yc,children:t("toolbar.stop")}):(0,l.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:xm,disabled:S!==null||!v,children:t("toolbar.run")})]})]}),ee&&(0,l.jsx)("div",{className:"wfc-banner is-warning",role:"status",children:ee}),(0,l.jsxs)("div",{className:"wfc-main",children:[(0,l.jsxs)("aside",{className:"wfc-palette","aria-label":t("palette.title"),children:[(0,l.jsx)("div",{className:"wfc-section-title",children:t("palette.title")}),Bm.map(d=>(0,l.jsxs)(P.default.Fragment,{children:[(0,l.jsx)("div",{className:"wfc-section-title wfc-palette-section-title",children:d.title}),d.items.map(x=>(0,l.jsxs)("div",{className:`wfc-palette-item wfc-palette-${x.kind}`,draggable:!0,role:"button",tabIndex:0,onDragStart:C=>{C.dataTransfer.setData(Wp,x.kind),C.dataTransfer.effectAllowed="move"},onClick:()=>Wo(x.kind),onKeyDown:C=>{(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),Wo(x.kind))},title:`${x.desc} \xB7 ${t("palette.clickHint")}`,children:[(0,l.jsx)("span",{className:"wfc-palette-glyph","aria-hidden":"true",children:x.glyph}),(0,l.jsxs)("span",{className:"wfc-palette-text",children:[(0,l.jsx)("strong",{children:x.label}),(0,l.jsx)("small",{children:x.desc})]})]},x.kind))]},d.key)),(0,l.jsx)("p",{className:"wfc-palette-hint",children:t("palette.hint")})]}),(0,l.jsx)("div",{className:"wfc-canvas",onDragOver:oa,onDrop:na,"data-testid":"workflow-canvas-canvas",children:(0,l.jsx)(Qp.Provider,{value:Sn,children:(0,l.jsxs)(Tp,{nodes:u,edges:f,nodeTypes:tm,onNodesChange:Qs,onEdgesChange:ea,onConnect:ta,onNodeClick:(d,x)=>N(x.id),onPaneClick:()=>N(null),onNodesDelete:d=>{b&&d.some(x=>x.id===b)&&N(null)},fitView:!0,fitViewOptions:{padding:.25},minZoom:.2,maxZoom:1.8,deleteKeyCode:["Backspace","Delete"],defaultEdgeOptions:{type:"default"},colorMode:"system",children:[(0,l.jsx)(Op,{color:"var(--dsw-alias-border-l2)",gap:18,size:1}),(0,l.jsx)(Rp,{showInteractive:!1})]})})}),(0,l.jsxs)("aside",{className:"wfc-inspector","aria-label":t("inspector.title"),children:[(0,l.jsx)("div",{className:"wfc-section-title",children:t("inspector.title")}),Ue&&j?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("div",{className:"wfc-inspector-head",children:[(0,l.jsx)("span",{className:`wfc-kind-pill wfc-kind-${j.kind}`,children:j.kind.toUpperCase()}),(0,l.jsxs)("span",{className:"wfc-inspector-head-actions",children:[(0,l.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:km,disabled:S!==null||!v,title:t("inspector.runToHint"),children:["\u25B6 ",t("inspector.runTo")]}),(0,l.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:Sm,disabled:S!==null||!v,title:t("inspector.runSingleHint"),children:["\u25B6 ",t("inspector.runSingle")]}),(0,l.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:ym,children:t("inspector.delete")})]})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.titleField")}),(0,l.jsx)("input",{value:j.title,onChange:d=>fe({title:d.target.value}),maxLength:200})]}),(0,l.jsxs)("div",{className:"wfc-node-id",children:[t("inspector.nodeId"),": ",(0,l.jsx)("code",{children:Ue.id})]}),j.kind==="start"&&(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.input")}),(0,l.jsx)("textarea",{value:j.input??"",onChange:d=>fe({input:d.target.value}),rows:5,placeholder:t("run.defaultInput")})]}),j.kind==="llm"&&(0,l.jsxs)(l.Fragment,{children:[fm(),cm(),um(),lm(),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.temperature")}),(0,l.jsx)("input",{type:"number",min:0,max:2,step:.1,value:j.temperature??"",onChange:d=>fe({temperature:d.target.value===""?void 0:Number(d.target.value)}),disabled:bt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,l.jsx)("input",{value:j.reasoningEffort??"",onChange:d=>fe({reasoningEffort:d.target.value===""?void 0:d.target.value}),disabled:bt?.value.completionParams!==void 0,placeholder:"off / low / high / max",spellCheck:!1})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.maxTokens")}),(0,l.jsx)("input",{type:"number",min:1,step:1,value:j.maxTokens??"",onChange:d=>{let x=d.target.value;if(x===""){fe({maxTokens:void 0});return}let C=Number(x);fe({maxTokens:Number.isFinite(C)?C:void 0})},disabled:bt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),bt?.value.completionParams!==void 0&&(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableParamsOverrideHint")}),(0,l.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,l.jsx)("input",{type:"checkbox",checked:j.separateReasoning===!0,onChange:d=>fe({separateReasoning:d.target.checked?!0:void 0})}),(0,l.jsx)("span",{children:t("inspector.separateReasoning")})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.separateReasoningHint")}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.llmParamsHint")}),mm(),(0,l.jsxs)("div",{className:"wfc-model-note",children:[(0,l.jsx)("span",{children:t("inspector.model")}),(0,l.jsx)("strong",{children:bt?`${bt.value.provider} / ${bt.value.model}`:j.provider&&j.model?`${j.provider} / ${j.model}`:V?`${V.provider} / ${V.model}${V.reasoningEffort?` \xB7 ${V.reasoningEffort}`:""}`:t("inspector.modelNone")}),!bt&&!j.provider&&V&&(0,l.jsx)("small",{children:t("inspector.modelDefault")})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),j.kind==="template-transform"&&(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.template")}),(0,l.jsx)("textarea",{value:j.template??"",onChange:d=>fe({template:d.target.value}),rows:8,placeholder:"{{input}}"}),(0,l.jsx)("small",{children:t("inspector.templateHint")})]}),j.kind==="if-else"&&(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.ifElseHint")}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.logic")}),(0,l.jsxs)("select",{value:j.logic??"and",onChange:d=>fe({logic:d.target.value==="or"?"or":"and"}),children:[(0,l.jsx)("option",{value:"and",children:t("inspector.logicAnd")}),(0,l.jsx)("option",{value:"or",children:t("inspector.logicOr")})]})]}),(j.conditions??[]).map((d,x)=>(0,l.jsxs)("div",{className:"wfc-condition",children:[(0,l.jsxs)("div",{className:"wfc-condition-head",children:[(0,l.jsxs)("span",{children:[t("inspector.condition")," ",x+1]}),(0,l.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>Jo(C=>C.filter((A,W)=>W!==x)),children:t("inspector.remove")})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.conditionLeft")}),(0,l.jsx)("input",{value:d.left,onChange:C=>Jo(A=>A.map((W,$)=>$===x?{...W,left:C.target.value}:W)),placeholder:"{{input}}"})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.conditionOperator")}),(0,l.jsx)("select",{value:d.operator,onChange:C=>Jo(A=>A.map((W,$)=>$===x?{...W,operator:C.target.value}:W)),children:zp.map(C=>(0,l.jsx)("option",{value:C,children:t(`operator.${C}`)},C))})]}),d.operator!=="isEmpty"&&d.operator!=="isNotEmpty"&&(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.conditionRight")}),(0,l.jsx)("input",{value:d.right,onChange:C=>Jo(A=>A.map((W,$)=>$===x?{...W,right:C.target.value}:W)),placeholder:"value"})]})]},x)),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Jo(d=>[...d,{left:"{{input}}",operator:"contains",right:""}]),children:t("inspector.addCondition")}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),j.kind==="variable-assigner"&&(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.assignerHint")}),(j.assignments??[]).map((d,x)=>(0,l.jsxs)("div",{className:"wfc-condition",children:[(0,l.jsxs)("div",{className:"wfc-condition-head",children:[(0,l.jsxs)("span",{children:[t("inspector.assignments")," ",x+1]}),(0,l.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>ni(C=>C.filter((A,W)=>W!==x)),children:t("inspector.remove")})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.assignmentName")}),(0,l.jsx)("input",{value:d.name,onChange:C=>ni(A=>A.map((W,$)=>$===x?{...W,name:C.target.value}:W)),spellCheck:!1})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.assignmentValue")}),(0,l.jsx)("input",{value:d.value,onChange:C=>ni(A=>A.map((W,$)=>$===x?{...W,value:C.target.value}:W)),placeholder:"{{input}}"})]})]},x)),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>ni(d=>[...d,{name:`var${d.length+1}`,value:"{{input}}"}]),children:t("inspector.addAssignment")}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),j.kind==="agent"&&(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.agentTask")}),(0,l.jsx)("textarea",{value:j.prompt??"",onChange:d=>fe({prompt:d.target.value}),rows:6,placeholder:"{{input}}"}),(0,l.jsx)("small",{children:t("inspector.agentTaskHint")})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.systemPrompt")}),(0,l.jsx)("textarea",{value:j.systemPrompt??"",onChange:d=>fe({systemPrompt:d.target.value}),rows:4,placeholder:"You are a helpful coding agent."})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.agentPreset")}),(0,l.jsx)("input",{value:j.presetId??"",onChange:d=>fe({presetId:d.target.value}),placeholder:"standard",spellCheck:!1}),(0,l.jsx)("small",{children:t("inspector.agentPresetHint")})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.agentCwd")}),(0,l.jsx)("input",{value:j.cwd??"",onChange:d=>fe({cwd:d.target.value}),placeholder:"F:\\\\path\\\\to\\\\repo",spellCheck:!1}),(0,l.jsx)("small",{children:t("inspector.agentCwdHint")})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.agentTimeout")}),(0,l.jsx)("input",{type:"number",min:1e3,max:6e5,step:1e3,value:j.timeoutMs??18e4,onChange:d=>fe({timeoutMs:Number(d.target.value)||void 0})})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.agentMaxSteps")}),(0,l.jsx)("input",{type:"number",min:1,max:1e3,step:1,value:j.maxSteps??"",onChange:d=>fe({maxSteps:d.target.value===""?void 0:Number(d.target.value)}),placeholder:"\u2014"})]}),pc(),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,l.jsx)("input",{value:j.reasoningEffort??"",onChange:d=>fe({reasoningEffort:d.target.value===""?void 0:d.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,l.jsxs)("div",{className:"wfc-model-note",children:[(0,l.jsx)("span",{children:t("inspector.model")}),(0,l.jsx)("strong",{children:j.provider&&j.model?`${j.provider} / ${j.model}`:V?`${V.provider} / ${V.model}${V.reasoningEffort?` \xB7 ${V.reasoningEffort}`:""}`:t("inspector.modelNone")}),(0,l.jsx)("small",{children:t("inspector.agentModelNote")})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.agentHint")}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),j.kind==="code"&&(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.language")}),(0,l.jsxs)("select",{value:j.language??"python",onChange:d=>fe({language:d.target.value==="javascript"?"javascript":"python"}),children:[(0,l.jsx)("option",{value:"python",children:"Python"}),(0,l.jsx)("option",{value:"javascript",children:"JavaScript"})]})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.code")}),(0,l.jsx)("textarea",{className:"wfc-code-input",value:j.code??"",onChange:d=>fe({code:d.target.value}),rows:14,spellCheck:!1,placeholder:`def main(inputs):
    return {"text": inputs.get("input", "")}`})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.codeHint")})]}),j.kind==="http"&&(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.method")}),(0,l.jsx)("select",{value:j.method??"GET",onChange:d=>fe({method:d.target.value}),children:Kp.map(d=>(0,l.jsx)("option",{value:d,children:d},d))})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.url")}),(0,l.jsx)("input",{value:j.url??"",onChange:d=>fe({url:d.target.value}),placeholder:"https://example.com/api",spellCheck:!1})]}),(j.headers??[]).map((d,x)=>(0,l.jsxs)("div",{className:"wfc-condition",children:[(0,l.jsxs)("div",{className:"wfc-condition-head",children:[(0,l.jsxs)("span",{children:[t("inspector.headers")," ",x+1]}),(0,l.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>oi(C=>C.filter((A,W)=>W!==x)),children:t("inspector.remove")})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.headerName")}),(0,l.jsx)("input",{value:d.name,onChange:C=>oi(A=>A.map((W,$)=>$===x?{...W,name:C.target.value}:W)),placeholder:"Authorization",spellCheck:!1})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.headerValue")}),(0,l.jsx)("input",{value:d.value,onChange:C=>oi(A=>A.map((W,$)=>$===x?{...W,value:C.target.value}:W)),placeholder:"Bearer {{#vars.token#}}",spellCheck:!1})]})]},x)),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>oi(d=>[...d,{name:"",value:""}]),children:t("inspector.addHeader")}),(j.method??"GET")!=="GET"&&(j.method??"GET")!=="HEAD"&&(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.body")}),(0,l.jsx)("textarea",{value:j.body??"",onChange:d=>fe({body:d.target.value}),rows:5,placeholder:'{"key": "{{input}}"}',spellCheck:!1})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.timeout")}),(0,l.jsx)("input",{type:"number",min:1e3,max:12e4,step:1e3,value:j.timeoutMs??3e4,onChange:d=>fe({timeoutMs:Number(d.target.value)||void 0})})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.httpHint")})]}),Qn.length>0&&(0,l.jsxs)("details",{className:"wfc-vars",children:[(0,l.jsxs)("summary",{children:[t("inspector.vars")," (",Qn.length,")"]}),(0,l.jsx)("div",{className:"wfc-vars-list",children:Qn.map((d,x)=>(0,l.jsxs)("button",{className:"wfc-var-item",type:"button",onClick:()=>ra(d.ref),title:t("inspector.copyVar"),children:[(0,l.jsx)("code",{children:d.ref}),(0,l.jsx)("span",{children:d.label})]},`${d.ref}-${x}`))})]}),j.kind==="knowledge-retrieval"&&(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.knowledgeBase")}),(0,l.jsxs)("select",{value:j.knowledgeBaseId??"",onChange:d=>fe({knowledgeBaseId:d.target.value===""?void 0:d.target.value}),children:[(0,l.jsx)("option",{value:"",children:t("inspector.knowledgeNone")}),j.knowledgeBaseId&&!qo.some(d=>d.id===j.knowledgeBaseId)&&(0,l.jsx)("option",{value:j.knowledgeBaseId,children:j.knowledgeBaseId}),qo.map(d=>(0,l.jsxs)("option",{value:d.id,children:[d.name," (",d.documentCount," docs \xB7 ",d.chunkCount," ",t("kb.chunks"),")"]},d.id))]}),(0,l.jsx)("small",{children:t("inspector.knowledgeBaseHint")})]}),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:vc,children:t("inspector.knowledgeManage")}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.knowledgeQuery")}),(0,l.jsx)("textarea",{value:j.query??"",onChange:d=>fe({query:d.target.value}),rows:4,placeholder:"{{input}}"}),(0,l.jsx)("small",{children:t("inspector.knowledgeQueryHint")})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.knowledgeTopK")}),(0,l.jsx)("input",{type:"number",min:1,max:10,step:1,value:j.topK??3,onChange:d=>fe({topK:d.target.value===""?void 0:Number(d.target.value)})})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.knowledgeThreshold")}),(0,l.jsx)("input",{type:"number",min:0,step:.1,value:j.scoreThreshold??0,onChange:d=>fe({scoreThreshold:d.target.value===""?void 0:Number(d.target.value)}),placeholder:"0"})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.knowledgeHint")})]}),j.kind==="answer"&&(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.answer")}),(0,l.jsx)("textarea",{value:j.answer??"",onChange:d=>fe({answer:d.target.value}),rows:6,placeholder:"{{input}}"}),(0,l.jsx)("small",{children:t("inspector.answerHint")})]}),j.kind==="end"&&(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.endHint")}),gm()]}):(0,l.jsx)("p",{className:"wfc-inspector-empty",children:t("inspector.empty")})]})]}),(0,l.jsxs)("footer",{className:"wfc-run",children:[(0,l.jsxs)("div",{className:"wfc-run-head",children:[(0,l.jsx)("span",{children:t(de?"run.historyTitle":"run.title")}),(0,l.jsxs)("span",{className:"wfc-run-head-actions",children:[Uo&&!de&&(0,l.jsx)("span",{className:"wfc-run-status",children:Uo}),S==="run"&&!de&&(0,l.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:yc,children:t("run.stop")}),te.length>0&&(0,l.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{de||ri(),he(d=>!d)},disabled:S!==null,children:de?t("run.backToResult"):`${t("run.history")} (${te.length})`}),de&&te.length>0&&(0,l.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Pm()},disabled:xe,children:t("run.clearHistory")}),!de&&F&&(0,l.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Q(null),Ae(""),We(null),nt(null),Fe({})},children:t("run.clear")})]})]}),(0,l.jsxs)("div",{className:"wfc-run-scroll",children:[pe&&!de&&(0,l.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:pe}),de?te.length>0?(0,l.jsx)("div",{className:"wfc-history-list",children:te.map(d=>(0,l.jsxs)("button",{type:"button",className:`wfc-history-item${wt===d.id?" is-active":""}`,onClick:()=>Om(d),title:Zp(d),children:[(0,l.jsx)("span",{className:`wfc-history-status is-${d.status}`,children:d.status==="success"?t("run.historySuccess"):t("run.historyFailed")}),(0,l.jsx)("span",{className:"wfc-history-time",children:js(d.startedAt)}),(0,l.jsxs)("span",{className:"wfc-history-ms",children:[d.ms," ms",d.source==="stream"?` \xB7 ${t("run.historyStream")}`:""]}),(0,l.jsx)("span",{className:"wfc-history-preview",children:Zp(d)||t("run.empty")})]},d.id))}):(0,l.jsx)("div",{className:"wfc-run-empty",children:t("run.historyEmpty")}):F?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("div",{className:"wfc-run-output-label",children:Ye?`${t(Ye.kind==="single"?"run.singleOutput":"run.previewOutput")} \xB7 ${Ye.title}`:t("run.output")}),Ye&&(0,l.jsx)("div",{className:"wfc-preview-note",children:t(Ye.kind==="single"?"run.singleHint":"run.previewHint")}),(0,l.jsx)("div",{className:"wfc-run-output",children:F.output||t("run.empty")}),(()=>{let d=Array.from(new Set(F.steps.map(x=>x.fields?.citations?.trim()??"").filter(x=>x!=="")));return d.length>0?(0,l.jsxs)("div",{className:"wfc-run-citations",children:[(0,l.jsx)("span",{children:t("run.citations")}),(0,l.jsx)("div",{children:d.join(" \xB7 ")})]}):null})(),(0,l.jsx)("div",{className:"wfc-steps",children:F.steps.map((d,x)=>(0,l.jsxs)("details",{className:"wfc-step",children:[(0,l.jsxs)("summary",{children:[(0,l.jsx)("span",{className:`wfc-step-dot wfc-step-${d.nodeType}`}),(0,l.jsx)("span",{children:d.title}),(0,l.jsxs)("span",{className:"wfc-step-meta",children:[d.branch&&(0,l.jsx)("span",{className:`wfc-branch-chip is-${d.branch}`,children:d.branch==="true"?t("run.branchTrue"):t("run.branchFalse")}),d.fallback==="default-value"&&(0,l.jsx)("span",{className:"wfc-branch-chip is-fallback-default",children:t("run.fallbackDefault")}),d.fallback==="fail-branch"&&(0,l.jsx)("span",{className:"wfc-branch-chip is-fallback-fail",children:t("run.fallbackFailBranch")}),(d.retries??0)>0&&(0,l.jsxs)("span",{className:"wfc-branch-chip is-retry",children:[t("run.retries")," ",d.retries]}),d.provider&&d.model?`${d.provider}/${d.model} \xB7 `:"",d.ms," ms"]})]}),(0,l.jsxs)("div",{className:"wfc-step-body",children:[(0,l.jsxs)("div",{children:[(0,l.jsx)("span",{children:"input"}),(0,l.jsx)("pre",{children:d.input||"\u2014"})]}),(0,l.jsxs)("div",{children:[(0,l.jsx)("span",{children:"output"}),(0,l.jsx)("pre",{children:d.output||"\u2014"})]}),d.fields?.citations&&(0,l.jsxs)("div",{children:[(0,l.jsx)("span",{children:t("run.citations")}),(0,l.jsx)("pre",{children:d.fields.citations})]}),d.fields&&Object.entries(d.fields).some(([C,A])=>C!=="citations"&&!(C==="reasoning_content"&&A===""))&&(0,l.jsxs)("div",{children:[(0,l.jsx)("span",{children:"fields"}),(0,l.jsx)("pre",{children:Object.entries(d.fields).filter(([C,A])=>C!=="citations"&&!(C==="reasoning_content"&&A==="")).map(([C,A])=>`${C}=${A}`).join(`
`)})]})]})]},`${d.nodeId}-${x}`))}),F.variables&&Object.keys(F.variables).length>0&&(0,l.jsxs)("div",{className:"wfc-usage",children:[t("run.variables"),": ",Object.entries(F.variables).map(([d,x])=>`${d}=${x}`).join(" \xB7 ")]}),F.usage&&(0,l.jsxs)("div",{className:"wfc-usage",children:["tokens: ",F.usage.inputTokens??0," in / ",F.usage.outputTokens??0," out"]})]}):ue?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("div",{className:"wfc-run-output-label",children:[t("run.live"),uc&&(0,l.jsxs)("span",{className:"wfc-run-live-node",children:[" \xB7 ",uc.title]})]}),fc&&(0,l.jsxs)("div",{className:"wfc-run-reasoning","aria-live":"polite",children:[(0,l.jsx)("div",{className:"wfc-run-reasoning-label",children:t("run.reasoning")}),(0,l.jsx)("pre",{children:fc})]}),(0,l.jsx)("div",{className:"wfc-run-output wfc-run-live","aria-live":"polite",children:dc?(0,l.jsxs)(l.Fragment,{children:[dc,(0,l.jsx)("span",{className:"wfc-caret","aria-hidden":"true"})]}):(0,l.jsx)("span",{className:"wfc-run-waiting",children:t("run.liveWaiting")})}),(0,l.jsx)("div",{className:"wfc-live-nodes",children:ue.nodes.map(d=>{let x=ue.retries?.[d.nodeId];return(0,l.jsxs)("div",{className:`wfc-live-node is-${d.status}`,title:d.status==="running"&&x?x.message:void 0,children:[(0,l.jsx)("span",{className:`wfc-step-dot wfc-step-${d.nodeType}`}),(0,l.jsx)("span",{children:d.title}),(0,l.jsx)("span",{className:"wfc-live-state",children:d.status==="running"?x?`${t("run.retrying")} ${x.attempt}/${x.maxRetries}`:t("run.nodeRunning"):d.status==="error"?t("run.nodeError"):t("run.nodeDone")})]},`${d.nodeId}-${d.index}`)})})]}):(0,l.jsx)("div",{className:"wfc-run-empty",children:pe?"":Uo||t("run.hint")})]})]}),wm(),Ro&&(0,l.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:bc,children:(0,l.jsxs)("div",{className:"wfc-monitor",role:"dialog","aria-modal":"true","aria-label":t("monitor.title"),onClick:d=>d.stopPropagation(),children:[(0,l.jsxs)("div",{className:"wfc-monitor-head",children:[(0,l.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,l.jsx)("strong",{children:t("monitor.title")}),(0,l.jsxs)("span",{children:[t("monitor.subtitle")," \xB7 ",t("monitor.retention")]})]}),(0,l.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{aa()},disabled:zr,children:t("monitor.refresh")}),(0,l.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:bc,children:t("monitor.close")})]})]}),(0,l.jsxs)("div",{className:"wfc-monitor-scroll",children:[jr&&(0,l.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:`${t("monitor.error")}\uFF1A${jr}`}),zr&&!Oe?(0,l.jsx)("div",{className:"wfc-run-empty",children:t("monitor.loading")}):Oe?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("div",{className:"wfc-monitor-cards",children:[(0,l.jsxs)("div",{className:"wfc-monitor-card",children:[(0,l.jsx)("span",{children:t("monitor.totalRuns")}),(0,l.jsx)("strong",{children:Oe.totals.runs}),(0,l.jsxs)("small",{children:[t("monitor.success")," ",Oe.totals.success," \xB7 ",t("monitor.failed")," ",Oe.totals.error," \xB7 ",t("monitor.cancelled")," ",Oe.totals.cancelled]})]}),(0,l.jsxs)("div",{className:"wfc-monitor-card",children:[(0,l.jsx)("span",{children:t("monitor.successRate")}),(0,l.jsx)("strong",{children:Gp(Oe.totals.successRate)}),(0,l.jsxs)("small",{children:[Oe.totals.appsWithRuns," / ",Oe.totals.apps," ",t("monitor.appsWithRuns")]})]}),(0,l.jsxs)("div",{className:"wfc-monitor-card",children:[(0,l.jsx)("span",{children:t("monitor.avgDuration")}),(0,l.jsx)("strong",{children:Oe.totals.avgMs===null?"\u2014":Fs(Oe.totals.avgMs)}),(0,l.jsxs)("small",{children:[t("monitor.totalDuration")," ",Fs(Oe.totals.totalMs)]})]}),(0,l.jsxs)("div",{className:"wfc-monitor-card",children:[(0,l.jsx)("span",{children:t("monitor.totalTokens")}),(0,l.jsx)("strong",{children:Ks(Oe.totals.totalTokens)}),(0,l.jsxs)("small",{children:[t("monitor.inputTokens")," ",Ks(Oe.totals.inputTokens)," \xB7 ",t("monitor.outputTokens")," ",Ks(Oe.totals.outputTokens)]})]})]}),(0,l.jsxs)("div",{className:"wfc-monitor-section-title",children:[t("monitor.byWorkflow")," (",Oe.apps.length,")"]}),(0,l.jsxs)("div",{className:"wfc-monitor-apps",children:[(0,l.jsxs)("div",{className:"wfc-monitor-app-row is-head",children:[(0,l.jsx)("span",{children:t("monitor.appColumn")}),(0,l.jsx)("span",{children:t("monitor.runs")}),(0,l.jsx)("span",{children:t("monitor.rate")}),(0,l.jsx)("span",{children:t("monitor.avg")}),(0,l.jsx)("span",{children:t("monitor.tokens")}),(0,l.jsx)("span",{children:t("monitor.lastRun")})]}),Oe.apps.map(d=>(0,l.jsxs)("div",{className:"wfc-monitor-app-row",title:d.appId,children:[(0,l.jsx)("span",{className:"wfc-monitor-app-name",children:d.appName}),(0,l.jsx)("span",{children:d.runs}),(0,l.jsx)("span",{children:Gp(d.successRate)}),(0,l.jsx)("span",{children:d.avgMs===null?"\u2014":Fs(d.avgMs)}),(0,l.jsx)("span",{children:Ks(d.totalTokens)}),(0,l.jsx)("span",{children:d.lastRunAt?js(d.lastRunAt):"\u2014"})]},d.appId))]}),(0,l.jsxs)("div",{className:"wfc-monitor-section-title",children:[t("monitor.recentRuns")," (",Oe.recent.length,")"]}),Oe.recent.length===0?(0,l.jsx)("div",{className:"wfc-run-empty",children:t("monitor.empty")}):(0,l.jsx)("div",{className:"wfc-monitor-recent",children:Oe.recent.map(d=>(0,l.jsxs)("div",{className:"wfc-monitor-recent-row",children:[(0,l.jsx)("span",{className:`wfc-history-status is-${d.status}`,children:d.status==="success"?t("monitor.success"):d.cancelled?t("monitor.cancelled"):t("monitor.failed")}),(0,l.jsx)("span",{className:"wfc-monitor-recent-app",children:d.appName}),(0,l.jsxs)("span",{className:"wfc-monitor-recent-time",children:[js(d.startedAt)," \xB7 ",Fs(d.ms)]}),(0,l.jsx)("span",{className:"wfc-monitor-recent-preview",title:d.preview||void 0,children:d.preview||t("monitor.empty")})]},`${d.appId}-${d.id}`))})]}):(0,l.jsx)("div",{className:"wfc-run-empty",children:t("monitor.empty")})]})]})}),Lo&&(0,l.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:xc,children:(0,l.jsxs)("div",{className:"wfc-kb",role:"dialog","aria-modal":"true","aria-label":t("kb.title"),onClick:d=>d.stopPropagation(),children:[(0,l.jsxs)("div",{className:"wfc-monitor-head",children:[(0,l.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,l.jsx)("strong",{children:t("kb.title")}),(0,l.jsx)("span",{children:t("kb.subtitle")})]}),(0,l.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{vt(Kr??void 0)},disabled:Ur||ze!==null,children:t("kb.refresh")}),(0,l.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:xc,children:t("kb.close")})]})]}),(0,l.jsxs)("div",{className:"wfc-kb-body",children:[Yr&&(0,l.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:Yr}),(0,l.jsxs)("div",{className:"wfc-kb-layout",children:[(0,l.jsxs)("aside",{className:"wfc-kb-side",children:[(0,l.jsxs)("div",{className:"wfc-kb-section-title",children:[t("kb.title")," (",Wn.length,")"]}),(0,l.jsxs)("div",{className:"wfc-kb-create",children:[(0,l.jsx)("input",{value:zo,onChange:d=>Jr(d.target.value),placeholder:t("kb.name"),"aria-label":t("kb.name")}),(0,l.jsx)("input",{value:Bo,onChange:d=>Xr(d.target.value),placeholder:t("kb.description"),"aria-label":t("kb.description")}),(0,l.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{Cm()},disabled:ze!==null,children:t("kb.create")})]}),(0,l.jsx)("div",{className:"wfc-kb-list",children:Ur&&Wn.length===0?(0,l.jsx)("div",{className:"wfc-run-empty",children:t("kb.loading")}):Wn.length===0?(0,l.jsx)("div",{className:"wfc-run-empty",children:t("kb.empty")}):Wn.map(d=>(0,l.jsxs)("button",{type:"button",className:`wfc-kb-item${d.id===Kr?" is-active":""}`,onClick:()=>Em(d.id),title:d.description||d.name,children:[(0,l.jsx)("span",{className:"wfc-kb-item-name",children:d.name}),(0,l.jsxs)("span",{className:"wfc-kb-item-meta",children:[d.documentCount," docs \xB7 ",d.chunkCount," ",t("kb.chunks")]})]},d.id))})]}),(0,l.jsx)("section",{className:"wfc-kb-main",children:Xs&&!Ce?(0,l.jsx)("div",{className:"wfc-run-empty",children:t("kb.loading")}):Ce?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("div",{className:"wfc-kb-detail-head",children:[(0,l.jsxs)("div",{className:"wfc-kb-detail-titles",children:[(0,l.jsx)("strong",{children:Ce.name}),Ce.description&&(0,l.jsx)("span",{children:Ce.description}),(0,l.jsxs)("small",{children:[Ce.documentCount," docs \xB7 ",Ce.chunkCount," ",t("kb.chunks")]})]}),(0,l.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:()=>{Mm()},disabled:ze!==null,children:t("kb.kbDelete")})]}),(0,l.jsxs)("div",{className:"wfc-kb-section-title",children:[t("kb.documents")," (",Ce.documents.length,")"]}),(0,l.jsx)("div",{className:"wfc-kb-docs",children:Ce.documents.length===0?(0,l.jsx)("div",{className:"wfc-run-empty",children:t("kb.noDocs")}):Ce.documents.map(d=>(0,l.jsxs)("div",{className:"wfc-kb-doc",children:[(0,l.jsxs)("div",{className:"wfc-kb-doc-info",children:[(0,l.jsx)("strong",{children:d.title}),(0,l.jsxs)("small",{children:[d.chars," chars \xB7 ",d.chunks," ",t("kb.chunks")]})]}),(0,l.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Im(d.id)},disabled:ze!==null,children:t("kb.docDelete")})]},d.id))}),(0,l.jsx)("div",{className:"wfc-kb-section-title",children:t("kb.addDoc")}),(0,l.jsxs)("div",{className:"wfc-kb-form",children:[(0,l.jsxs)("div",{className:"wfc-kb-form-tools",children:[(0,l.jsx)("input",{ref:Qr,type:"file",accept:".txt,.md,.markdown,.json,.csv,.log",style:{display:"none"},onChange:d=>{Am(d)}}),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Qr.current?.click(),disabled:ze!==null,children:t("kb.pickFile")}),(0,l.jsx)("span",{children:t("kb.pickFileHint")})]}),(0,l.jsx)("input",{value:jo,onChange:d=>Jn(d.target.value),placeholder:t("kb.docTitlePlaceholder"),"aria-label":t("kb.docTitle")}),(0,l.jsx)("textarea",{value:Xn,onChange:d=>Gn(d.target.value),placeholder:t("kb.docTextPlaceholder"),"aria-label":t("kb.docText"),rows:5}),(0,l.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{Tm()},disabled:ze!==null,children:t("kb.docAdd")})]}),(0,l.jsx)("div",{className:"wfc-kb-section-title",children:t("kb.testTitle")}),(0,l.jsxs)("div",{className:"wfc-kb-query",children:[(0,l.jsx)("input",{value:Fo,onChange:d=>Gs(d.target.value),placeholder:t("kb.queryPlaceholder"),"aria-label":t("kb.query")}),(0,l.jsxs)("label",{className:"wfc-kb-topk",children:[(0,l.jsx)("span",{children:t("kb.topK")}),(0,l.jsx)("input",{type:"number",min:1,max:10,value:Ko,onChange:d=>Zs(Number(d.target.value)||3),"aria-label":t("kb.topK")})]}),(0,l.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{Dm()},disabled:ze!==null,children:t(ze==="query"?"kb.searching":"kb.search")})]}),Rt&&(0,l.jsxs)("div",{className:"wfc-kb-results",ref:Zr,children:[(0,l.jsxs)("div",{className:"wfc-kb-result-meta",children:[Rt.totalChunks," ",t("kb.totalChunks")," \xB7 Top ",Rt.topK," \xB7 ",Rt.tookMs," ms"]}),Rt.hits.length===0?(0,l.jsx)("div",{className:"wfc-run-empty",children:t("kb.noHits")}):Rt.hits.map((d,x)=>(0,l.jsxs)("div",{className:"wfc-kb-hit",children:[(0,l.jsxs)("div",{className:"wfc-kb-hit-head",children:[(0,l.jsxs)("span",{className:"wfc-kb-hit-rank",children:["#",x+1]}),(0,l.jsx)("strong",{children:d.title}),(0,l.jsxs)("span",{className:"wfc-kb-hit-meta",children:["chunk ",d.chunkIndex+1," \xB7 ",t("kb.score")," ",d.score.toFixed(3)]})]}),(0,l.jsx)("div",{className:"wfc-kb-hit-text",children:d.text})]},`${d.documentId}-${d.chunkIndex}-${x}`))]})]}):(0,l.jsx)("div",{className:"wfc-run-empty",children:t("kb.selectHint")})})]})]})]})}),yt&&Ue&&j&&(0,l.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:wc,children:(0,l.jsxs)("div",{className:"wfc-single",role:"dialog","aria-modal":"true","aria-label":t("single.title"),onClick:d=>d.stopPropagation(),children:[(0,l.jsxs)("div",{className:"wfc-monitor-head",children:[(0,l.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,l.jsxs)("strong",{children:[t("single.title")," \xB7 ",j.title]}),(0,l.jsx)("span",{children:t("single.desc")})]}),(0,l.jsx)("span",{className:"wfc-monitor-head-actions",children:(0,l.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:wc,children:t("single.cancel")})})]}),(0,l.jsxs)("div",{className:"wfc-single-body",children:[(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("single.input")}),(0,l.jsx)("textarea",{value:st,onChange:d=>ut(d.target.value),rows:5,placeholder:"{{input}}"})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("single.note")}),(0,l.jsx)("div",{className:"wfc-single-actions",children:(0,l.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:Nm,disabled:S!==null,children:t("single.run")})})]})]})})]})}function om(){return(0,l.jsxs)("svg",{viewBox:"0 0 20 20",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"1.4","aria-hidden":"true",children:[(0,l.jsx)("rect",{x:"2.2",y:"7.2",width:"5.6",height:"5.6",rx:"1.6"}),(0,l.jsx)("rect",{x:"12.2",y:"2.6",width:"5.6",height:"5.6",rx:"1.6"}),(0,l.jsx)("rect",{x:"12.2",y:"11.8",width:"5.6",height:"5.6",rx:"1.6"}),(0,l.jsx)("path",{d:"M7.8 10h1.6c1.1 0 1.6-.5 1.6-1.6V5.4h1.2M9.4 10h1.6c1.1 0 1.6.5 1.6 1.6v2.9h-0.4",strokeLinecap:"round",strokeLinejoin:"round"})]})}var Ux=["slots","locale"];function Wx(e){let n=e.locale;e.effect(()=>n.register(Hr,{zh:cc,en:Ix}),"workflow-canvas: locale dictionaries"),e.effect(()=>{let r=document.createElement("style");return r.dataset.plugin="dsh-workflow-canvas",r.textContent=`${Lp}
${Hp}`,document.head.appendChild(r),()=>{r.remove()}},"workflow-canvas: styles");let t=n.bind(Hr),o=()=>(0,l.jsx)(sc,{children:(0,l.jsx)(nm,{locale:n})});e.slots.inject("main",()=>e.slots.register({name:"main",key:lc,locale:Hr},o)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:lc,order:20,locale:Hr,label:()=>t("panel")},om))}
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
