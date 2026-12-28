var module = { exports: {} }; var exports = module.exports;Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
window.__ModuleLoader__.load({ id: "dsh-dify-studio", factory: (require) => {
"use strict";var xp=Object.create;var Ao=Object.defineProperty;var vp=Object.getOwnPropertyDescriptor;var kp=Object.getOwnPropertyNames;var Sp=Object.getPrototypeOf,Np=Object.prototype.hasOwnProperty;var _p=(e,t,n)=>t in e?Ao(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var Rr=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),Ep=(e,t)=>{for(var n in t)Ao(e,n,{get:t[n],enumerable:!0})},Dl=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of kp(t))!Np.call(e,r)&&r!==n&&Ao(e,r,{get:()=>t[r],enumerable:!(o=vp(t,r))||o.enumerable});return e};var Os=(e,t,n)=>(n=e!=null?xp(Sp(e)):{},Dl(t||!e||!e.__esModule?Ao(n,"default",{value:e,enumerable:!0}):n,e)),Cp=e=>Dl(Ao({},"__esModule",{value:!0}),e);var Ps=(e,t,n)=>_p(e,typeof t!="symbol"?t+"":t,n);var bd=Rr(yd=>{"use strict";var ho=require("react");function vb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var kb=typeof Object.is=="function"?Object.is:vb,Sb=ho.useState,Nb=ho.useEffect,_b=ho.useLayoutEffect,Eb=ho.useDebugValue;function Cb(e,t){var n=t(),o=Sb({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return _b(function(){r.value=n,r.getSnapshot=t,vl(r)&&i({inst:r})},[e,n,t]),Nb(function(){return vl(r)&&i({inst:r}),e(function(){vl(r)&&i({inst:r})})},[e]),Eb(n),n}function vl(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!kb(e,n)}catch{return!0}}function Ab(e,t){return t()}var Mb=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?Ab:Cb;yd.useSyncExternalStore=ho.useSyncExternalStore!==void 0?ho.useSyncExternalStore:Mb});var xd=Rr((Q_,wd)=>{"use strict";wd.exports=bd()});var kd=Rr(vd=>{"use strict";var ss=require("react"),Ib=xd();function Tb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Db=typeof Object.is=="function"?Object.is:Tb,Ob=Ib.useSyncExternalStore,Pb=ss.useRef,$b=ss.useEffect,Lb=ss.useMemo,Rb=ss.useDebugValue;vd.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=Pb(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=Lb(function(){function l(m){if(!c){if(c=!0,d=m,m=o(m),r!==void 0&&s.hasValue){var b=s.value;if(r(b,m))return f=b}return f=m}if(b=f,Db(d,m))return b;var g=o(m);return r!==void 0&&r(b,g)?(d=m,b):(d=m,f=g)}var c=!1,d,f,u=n===void 0?null:n;return[function(){return l(t())},u===null?void 0:function(){return l(u())}]},[t,n,o,r]);var a=Ob(e,i[0],i[1]);return $b(function(){s.hasValue=!0,s.value=a},[a]),Rb(a),a}});var Nd=Rr((tE,Sd)=>{"use strict";Sd.exports=kd()});var px={};Ep(px,{PANEL_ID:()=>Ml,StudioIcon:()=>ip,StudioNodeView:()=>wt,StudioPage:()=>rp,apply:()=>fx,inject:()=>dx,nodeTypes:()=>op});module.exports=Cp(px);var V=Os(require("react"),1);var zr=Symbol.for("yaml.alias"),Hr=Symbol.for("yaml.document"),at=Symbol.for("yaml.map"),$s=Symbol.for("yaml.pair"),Xe=Symbol.for("yaml.scalar"),Rt=Symbol.for("yaml.seq"),Ve=Symbol.for("yaml.node.type"),lt=e=>!!e&&typeof e=="object"&&e[Ve]===zr,Nt=e=>!!e&&typeof e=="object"&&e[Ve]===Hr,ct=e=>!!e&&typeof e=="object"&&e[Ve]===at,pe=e=>!!e&&typeof e=="object"&&e[Ve]===$s,de=e=>!!e&&typeof e=="object"&&e[Ve]===Xe,ut=e=>!!e&&typeof e=="object"&&e[Ve]===Rt;function be(e){if(e&&typeof e=="object")switch(e[Ve]){case at:case Rt:return!0}return!1}function he(e){if(e&&typeof e=="object")switch(e[Ve]){case zr:case at:case Xe:case Rt:return!0}return!1}var Br=e=>(de(e)||be(e))&&!!e.anchor;var Ke=Symbol("break visit"),Ol=Symbol("skip children"),_t=Symbol("remove node");function Et(e,t){let n=Pl(t);Nt(e)?zn(null,e.contents,n,Object.freeze([e]))===_t&&(e.contents=null):zn(null,e,n,Object.freeze([]))}Et.BREAK=Ke;Et.SKIP=Ol;Et.REMOVE=_t;function zn(e,t,n,o){let r=$l(e,t,n,o);if(he(r)||pe(r))return Ll(e,o,r),zn(e,r,n,o);if(typeof r!="symbol"){if(be(t)){o=Object.freeze(o.concat(t));for(let i=0;i<t.items.length;++i){let s=zn(i,t.items[i],n,o);if(typeof s=="number")i=s-1;else{if(s===Ke)return Ke;s===_t&&(t.items.splice(i,1),i-=1)}}}else if(pe(t)){o=Object.freeze(o.concat(t));let i=zn("key",t.key,n,o);if(i===Ke)return Ke;i===_t&&(t.key=null);let s=zn("value",t.value,n,o);if(s===Ke)return Ke;s===_t&&(t.value=null)}}return r}async function Vr(e,t){let n=Pl(t);Nt(e)?await Hn(null,e.contents,n,Object.freeze([e]))===_t&&(e.contents=null):await Hn(null,e,n,Object.freeze([]))}Vr.BREAK=Ke;Vr.SKIP=Ol;Vr.REMOVE=_t;async function Hn(e,t,n,o){let r=await $l(e,t,n,o);if(he(r)||pe(r))return Ll(e,o,r),Hn(e,r,n,o);if(typeof r!="symbol"){if(be(t)){o=Object.freeze(o.concat(t));for(let i=0;i<t.items.length;++i){let s=await Hn(i,t.items[i],n,o);if(typeof s=="number")i=s-1;else{if(s===Ke)return Ke;s===_t&&(t.items.splice(i,1),i-=1)}}}else if(pe(t)){o=Object.freeze(o.concat(t));let i=await Hn("key",t.key,n,o);if(i===Ke)return Ke;i===_t&&(t.key=null);let s=await Hn("value",t.value,n,o);if(s===Ke)return Ke;s===_t&&(t.value=null)}}return r}function Pl(e){return typeof e=="object"&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function $l(e,t,n,o){if(typeof n=="function")return n(e,t,o);if(ct(t))return n.Map?.(e,t,o);if(ut(t))return n.Seq?.(e,t,o);if(pe(t))return n.Pair?.(e,t,o);if(de(t))return n.Scalar?.(e,t,o);if(lt(t))return n.Alias?.(e,t,o)}function Ll(e,t,n){let o=t[t.length-1];if(be(o))o.items[e]=n;else if(pe(o))e==="key"?o.key=n:o.value=n;else if(Nt(o))o.contents=n;else{let r=lt(o)?"alias":"scalar";throw new Error(`Cannot replace node with ${r} parent`)}}var Ap={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},Mp=e=>e.replace(/[!,[\]{}]/g,t=>Ap[t]),Ct=class e{constructor(t,n){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,t),this.tags=Object.assign({},e.defaultTags,n)}clone(){let t=new e(this.yaml,this.tags);return t.docStart=this.docStart,t}atDocument(){let t=new e(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},e.defaultTags);break}return t}add(t,n){this.atNextDocument&&(this.yaml={explicit:e.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},e.defaultTags),this.atNextDocument=!1);let o=t.trim().split(/[ \t]+/),r=o.shift();switch(r){case"%TAG":{if(o.length!==2&&(n(0,"%TAG directive should contain exactly two parts"),o.length<2))return!1;let[i,s]=o;return this.tags[i]=s,!0}case"%YAML":{if(this.yaml.explicit=!0,o.length!==1)return n(0,"%YAML directive should contain exactly one part"),!1;let[i]=o;if(i==="1.1"||i==="1.2")return this.yaml.version=i,!0;{let s=/^\d+\.\d+$/.test(i);return n(6,`Unsupported YAML version ${i}`,s),!1}}default:return n(0,`Unknown directive ${r}`,!0),!1}}tagName(t,n){if(t==="!")return"!";if(t[0]!=="!")return n(`Not a valid tag: ${t}`),null;if(t[1]==="<"){let s=t.slice(2,-1);return s==="!"||s==="!!"?(n(`Verbatim tags aren't resolved, so ${t} is invalid.`),null):(t[t.length-1]!==">"&&n("Verbatim tags must end with a >"),s)}let[,o,r]=t.match(/^(.*!)([^!]*)$/s);r||n(`The ${t} tag has no suffix`);let i=this.tags[o];if(i)try{return i+decodeURIComponent(r)}catch(s){return n(String(s)),null}return o==="!"?t:(n(`Could not resolve tag: ${t}`),null)}tagString(t){for(let[n,o]of Object.entries(this.tags))if(t.startsWith(o))return n+Mp(t.substring(o.length));return t[0]==="!"?t:`!<${t}>`}toString(t){let n=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],o=Object.entries(this.tags),r;if(t&&o.length>0&&he(t.contents)){let i={};Et(t.contents,(s,a)=>{he(a)&&a.tag&&(i[a.tag]=!0)}),r=Object.keys(i)}else r=[];for(let[i,s]of o)i==="!!"&&s==="tag:yaml.org,2002:"||(!t||r.some(a=>a.startsWith(s)))&&n.push(`%TAG ${i} ${s}`);return n.join(`
`)}};Ct.defaultYaml={explicit:!1,version:"1.2"};Ct.defaultTags={"!!":"tag:yaml.org,2002:"};function Fr(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let n=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw new Error(n)}return!0}function Ls(e){let t=new Set;return Et(e,{Value(n,o){o.anchor&&t.add(o.anchor)}}),t}function Rs(e,t){for(let n=1;;++n){let o=`${e}${n}`;if(!t.has(o))return o}}function Rl(e,t){let n=[],o=new Map,r=null;return{onAnchor:i=>{n.push(i),r??(r=Ls(e));let s=Rs(t,r);return r.add(s),s},setAnchors:()=>{for(let i of n){let s=o.get(i);if(typeof s=="object"&&s.anchor&&(de(s.node)||be(s.node)))s.node.anchor=s.anchor;else{let a=new Error("Failed to resolve repeated object (this should not happen)");throw a.source=i,a}}},sourceObjects:o}}function Xt(e,t,n,o){if(o&&typeof o=="object")if(Array.isArray(o))for(let r=0,i=o.length;r<i;++r){let s=o[r],a=Xt(e,o,String(r),s);a===void 0?delete o[r]:a!==s&&(o[r]=a)}else if(o instanceof Map)for(let r of Array.from(o.keys())){let i=o.get(r),s=Xt(e,o,r,i);s===void 0?o.delete(r):s!==i&&o.set(r,s)}else if(o instanceof Set)for(let r of Array.from(o)){let i=Xt(e,o,r,r);i===void 0?o.delete(r):i!==r&&(o.delete(r),o.add(i))}else for(let[r,i]of Object.entries(o)){let s=Xt(e,o,r,i);s===void 0?delete o[r]:s!==i&&(o[r]=s)}return e.call(t,n,o)}function Te(e,t,n){if(Array.isArray(e))return e.map((o,r)=>Te(o,String(r),n));if(e&&typeof e.toJSON=="function"){if(!n||!Br(e))return e.toJSON(t,n);let o={aliasCount:0,count:1,res:void 0};n.anchors.set(e,o),n.onCreate=i=>{o.res=i,delete n.onCreate};let r=e.toJSON(t,n);return n.onCreate&&n.onCreate(r),r}return typeof e=="bigint"&&!n?.keep?Number(e):e}var Gt=class{constructor(t){Object.defineProperty(this,Ve,{value:t})}clone(){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(t.range=this.range.slice()),t}toJS(t,{mapAsMap:n,maxAliasCount:o,onAnchor:r,reviver:i}={}){if(!Nt(t))throw new TypeError("A document argument is required");let s={anchors:new Map,doc:t,keep:!0,mapAsMap:n===!0,mapKeyWarned:!1,maxAliasCount:typeof o=="number"?o:100},a=Te(this,"",s);if(typeof r=="function")for(let{count:l,res:c}of s.anchors.values())r(c,l);return typeof i=="function"?Xt(i,{"":a},"",a):a}};var zt=class extends Gt{constructor(t){super(zr),this.source=t,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(t,n){if(n?.maxAliasCount===0)throw new ReferenceError("Alias resolution is disabled");let o;n?.aliasResolveCache?o=n.aliasResolveCache:(o=[],Et(t,{Node:(i,s)=>{(lt(s)||Br(s))&&o.push(s)}}),n&&(n.aliasResolveCache=o));let r;for(let i of o){if(i===this)break;i.anchor===this.source&&(r=i)}if(r&&n){let{anchors:i,doc:s,maxAliasCount:a}=n,l=i.get(r);if(l||(Te(r,null,n),l=i.get(r)),l?.res===void 0){let c="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(c)}if(a>=0&&(l.count+=1,l.aliasCount===0&&(l.aliasCount=Kr(s,r,i)),l.count*l.aliasCount>a)){let c="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(c)}}return r}toJSON(t,n){if(!n)return{source:this.source};let o=this.resolve(n.doc,n);if(!o){let r=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(r)}return n.anchors.get(o).res}toString(t,n,o){let r=`*${this.source}`;if(t){if(Fr(this.source),t.options.verifyAliasOrder&&!t.anchors.has(this.source)){let i=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(i)}if(t.implicitKey)return`${r} `}return r}};function Kr(e,t,n){if(lt(t)){let o=t.resolve(e),r=n&&o&&n.get(o);return r?r.count*r.aliasCount:0}else if(be(t)){let o=0;for(let r of t.items){let i=Kr(e,r,n);i>o&&(o=i)}return o}else if(pe(t)){let o=Kr(e,t.key,n),r=Kr(e,t.value,n);return Math.max(o,r)}return 1}var qr=e=>!e||typeof e!="function"&&typeof e!="object",Q=class extends Gt{constructor(t){super(Xe),this.value=t}toJSON(t,n){return n?.keep?this.value:Te(this.value,t,n)}toString(){return String(this.value)}};Q.BLOCK_FOLDED="BLOCK_FOLDED";Q.BLOCK_LITERAL="BLOCK_LITERAL";Q.PLAIN="PLAIN";Q.QUOTE_DOUBLE="QUOTE_DOUBLE";Q.QUOTE_SINGLE="QUOTE_SINGLE";var Ip="tag:yaml.org,2002:";function Tp(e,t,n){if(t){let o=n.filter(i=>i.tag===t),r=o.find(i=>!i.format)??o[0];if(!r)throw new Error(`Tag ${t} not found`);return r}return n.find(o=>o.identify?.(e)&&!o.format)}function Ht(e,t,n){if(Nt(e)&&(e=e.contents),he(e))return e;if(pe(e)){let f=n.schema[at].createNode?.(n.schema,null,n);return f.items.push(e),f}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<"u"&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:o,onAnchor:r,onTagObj:i,schema:s,sourceObjects:a}=n,l;if(o&&e&&typeof e=="object"){if(l=a.get(e),l)return l.anchor??(l.anchor=r(e)),new zt(l.anchor);l={anchor:null,node:null},a.set(e,l)}t?.startsWith("!!")&&(t=Ip+t.slice(2));let c=Tp(e,t,s.tags);if(!c){if(e&&typeof e.toJSON=="function"&&(e=e.toJSON()),!e||typeof e!="object"){let f=new Q(e);return l&&(l.node=f),f}c=e instanceof Map?s[at]:Symbol.iterator in Object(e)?s[Rt]:s[at]}i&&(i(c),delete n.onTagObj);let d=c?.createNode?c.createNode(n.schema,e,n):typeof c?.nodeClass?.from=="function"?c.nodeClass.from(n.schema,e,n):new Q(e);return t?d.tag=t:c.default||(d.tag=c.tag),l&&(l.node=d),d}function Mo(e,t,n){let o=n;for(let r=t.length-1;r>=0;--r){let i=t[r];if(typeof i=="number"&&Number.isInteger(i)&&i>=0){let s=[];s[i]=o,o=s}else o=new Map([[i,o]])}return Ht(o,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:e,sourceObjects:new Map})}var Vn=e=>e==null||typeof e=="object"&&!!e[Symbol.iterator]().next().done,Bn=class extends Gt{constructor(t,n){super(t),Object.defineProperty(this,"schema",{value:n,configurable:!0,enumerable:!1,writable:!0})}clone(t){let n=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return t&&(n.schema=t),n.items=n.items.map(o=>he(o)||pe(o)?o.clone(t):o),this.range&&(n.range=this.range.slice()),n}addIn(t,n){if(Vn(t))this.add(n);else{let[o,...r]=t,i=this.get(o,!0);if(be(i))i.addIn(r,n);else if(i===void 0&&this.schema)this.set(o,Mo(this.schema,r,n));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}deleteIn(t){let[n,...o]=t;if(o.length===0)return this.delete(n);let r=this.get(n,!0);if(be(r))return r.deleteIn(o);throw new Error(`Expected YAML collection at ${n}. Remaining path: ${o}`)}getIn(t,n){let[o,...r]=t,i=this.get(o,!0);return r.length===0?!n&&de(i)?i.value:i:be(i)?i.getIn(r,n):void 0}hasAllNullValues(t){return this.items.every(n=>{if(!pe(n))return!1;let o=n.value;return o==null||t&&de(o)&&o.value==null&&!o.commentBefore&&!o.comment&&!o.tag})}hasIn(t){let[n,...o]=t;if(o.length===0)return this.has(n);let r=this.get(n,!0);return be(r)?r.hasIn(o):!1}setIn(t,n){let[o,...r]=t;if(r.length===0)this.set(o,n);else{let i=this.get(o,!0);if(be(i))i.setIn(r,n);else if(i===void 0&&this.schema)this.set(o,Mo(this.schema,r,n));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}};var zl=e=>e.replace(/^(?!$)(?: $)?/gm,"#");function ot(e,t){return/^\n+$/.test(e)?e.substring(1):t?e.replace(/^(?! *$)/gm,t):e}var At=(e,t,n)=>e.endsWith(`
`)?ot(n,t):n.includes(`
`)?`
`+ot(n,t):(e.endsWith(" ")?"":" ")+n;var zs="flow",Yr="block",Io="quoted";function To(e,t,n="flow",{indentAtStart:o,lineWidth:r=80,minContentWidth:i=20,onFold:s,onOverflow:a}={}){if(!r||r<0)return e;r<i&&(i=0);let l=Math.max(1+i,1+r-t.length);if(e.length<=l)return e;let c=[],d={},f=r-t.length;typeof o=="number"&&(o>r-Math.max(2,i)?c.push(0):f=r-o);let u,m,b=!1,g=-1,w=-1,x=-1;n===Yr&&(g=Hl(e,g,t.length),g!==-1&&(f=g+l));for(let y;y=e[g+=1];){if(n===Io&&y==="\\"){switch(w=g,e[g+1]){case"x":g+=3;break;case"u":g+=5;break;case"U":g+=9;break;default:g+=1}x=g}if(y===`
`)n===Yr&&(g=Hl(e,g,t.length)),f=g+t.length+l,u=void 0;else{if(y===" "&&m&&m!==" "&&m!==`
`&&m!=="	"){let v=e[g+1];v&&v!==" "&&v!==`
`&&v!=="	"&&(u=g)}if(g>=f)if(u)c.push(u),f=u+l,u=void 0;else if(n===Io){for(;m===" "||m==="	";)m=y,y=e[g+=1],b=!0;let v=g>x+1?g-2:w-1;if(d[v])return e;c.push(v),d[v]=!0,f=v+l,u=void 0}else b=!0}m=y}if(b&&a&&a(),c.length===0)return e;s&&s();let S=e.slice(0,c[0]);for(let y=0;y<c.length;++y){let v=c[y],_=c[y+1]||e.length;v===0?S=`
${t}${e.slice(0,_)}`:(n===Io&&d[v]&&(S+=`${e[v]}\\`),S+=`
${t}${e.slice(v+1,_)}`)}return S}function Hl(e,t,n){let o=t,r=t+1,i=e[r];for(;i===" "||i==="	";)if(t<r+n)i=e[++t];else{do i=e[++t];while(i&&i!==`
`);o=t,r=t+1,i=e[r]}return o}var jr=(e,t)=>({indentAtStart:t?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),Ur=e=>/^(%|---|\.\.\.)/m.test(e);function Dp(e,t,n){if(!t||t<0)return!1;let o=t-n,r=e.length;if(r<=o)return!1;for(let i=0,s=0;i<r;++i)if(e[i]===`
`){if(i-s>o)return!0;if(s=i+1,r-s<=o)return!1}return!0}function Do(e,t){let n=JSON.stringify(e);if(t.options.doubleQuotedAsJSON)return n;let{implicitKey:o}=t,r=t.options.doubleQuotedMinMultiLineLength,i=t.indent||(Ur(e)?"  ":""),s="",a=0;for(let l=0,c=n[l];c;c=n[++l])if(c===" "&&n[l+1]==="\\"&&n[l+2]==="n"&&(s+=n.slice(a,l)+"\\ ",l+=1,a=l,c="\\"),c==="\\")switch(n[l+1]){case"u":{s+=n.slice(a,l);let d=n.substr(l+2,4);switch(d){case"0000":s+="\\0";break;case"0007":s+="\\a";break;case"000b":s+="\\v";break;case"001b":s+="\\e";break;case"0085":s+="\\N";break;case"00a0":s+="\\_";break;case"2028":s+="\\L";break;case"2029":s+="\\P";break;default:d.substr(0,2)==="00"?s+="\\x"+d.substr(2):s+=n.substr(l,6)}l+=5,a=l+1}break;case"n":if(o||n[l+2]==='"'||n.length<r)l+=1;else{for(s+=n.slice(a,l)+`

`;n[l+2]==="\\"&&n[l+3]==="n"&&n[l+4]!=='"';)s+=`
`,l+=2;s+=i,n[l+2]===" "&&(s+="\\"),l+=1,a=l+1}break;default:l+=1}return s=a?s+n.slice(a):n,o?s:To(s,i,Io,jr(t,!1))}function Hs(e,t){if(t.options.singleQuote===!1||t.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return Do(e,t);let n=t.indent||(Ur(e)?"  ":""),o="'"+e.replace(/'/g,"''").replace(/\n+/g,`$&
${n}`)+"'";return t.implicitKey?o:To(o,n,zs,jr(t,!1))}function Fn(e,t){let{singleQuote:n}=t.options,o;if(n===!1)o=Do;else{let r=e.includes('"'),i=e.includes("'");r&&!i?o=Hs:i&&!r?o=Do:o=n?Hs:Do}return o(e,t)}var Bs;try{Bs=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{Bs=/\n+(?!\n|$)/g}function Wr({comment:e,type:t,value:n},o,r,i){let{blockQuote:s,commentString:a,lineWidth:l}=o.options;if(!s||/\n[\t ]+$/.test(n))return Fn(n,o);let c=o.indent||(o.forceBlockIndent||Ur(n)?"  ":""),d=s==="literal"?!0:s==="folded"||t===Q.BLOCK_FOLDED?!1:t===Q.BLOCK_LITERAL?!0:!Dp(n,l,c.length);if(!n)return d?`|
`:`>
`;let f,u;for(u=n.length;u>0;--u){let _=n[u-1];if(_!==`
`&&_!=="	"&&_!==" ")break}let m=n.substring(u),b=m.indexOf(`
`);b===-1?f="-":n===m||b!==m.length-1?(f="+",i&&i()):f="",m&&(n=n.slice(0,-m.length),m[m.length-1]===`
`&&(m=m.slice(0,-1)),m=m.replace(Bs,`$&${c}`));let g=!1,w,x=-1;for(w=0;w<n.length;++w){let _=n[w];if(_===" ")g=!0;else if(_===`
`)x=w;else break}let S=n.substring(0,x<w?x+1:w);S&&(n=n.substring(S.length),S=S.replace(/\n+/g,`$&${c}`));let v=(g?c?"2":"1":"")+f;if(e&&(v+=" "+a(e.replace(/ ?[\r\n]+/g," ")),r&&r()),!d){let _=n.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${c}`),N=!1,A=jr(o,!0);s!=="folded"&&t!==Q.BLOCK_FOLDED&&(A.onOverflow=()=>{N=!0});let E=To(`${S}${_}${m}`,c,Yr,A);if(!N)return`>${v}
${c}${E}`}return n=n.replace(/\n+/g,`$&${c}`),`|${v}
${c}${S}${n}${m}`}function Op(e,t,n,o){let{type:r,value:i}=e,{actualString:s,implicitKey:a,indent:l,indentStep:c,inFlow:d}=t;if(a&&i.includes(`
`)||d&&/[[\]{},]/.test(i))return Fn(i,t);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(i))return a||d||!i.includes(`
`)?Fn(i,t):Wr(e,t,n,o);if(!a&&!d&&r!==Q.PLAIN&&i.includes(`
`))return Wr(e,t,n,o);if(Ur(i)){if(l==="")return t.forceBlockIndent=!0,Wr(e,t,n,o);if(a&&l===c)return Fn(i,t)}let f=i.replace(/\n+/g,`$&
${l}`);if(s){let u=g=>g.default&&g.tag!=="tag:yaml.org,2002:str"&&g.test?.test(f),{compat:m,tags:b}=t.doc.schema;if(b.some(u)||m?.some(u))return Fn(i,t)}return a?f:To(f,l,zs,jr(t,!1))}function mn(e,t,n,o){let{implicitKey:r,inFlow:i}=t,s=typeof e.value=="string"?e:Object.assign({},e,{value:String(e.value)}),{type:a}=e;a!==Q.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(s.value)&&(a=Q.QUOTE_DOUBLE);let l=d=>{switch(d){case Q.BLOCK_FOLDED:case Q.BLOCK_LITERAL:return r||i?Fn(s.value,t):Wr(s,t,n,o);case Q.QUOTE_DOUBLE:return Do(s.value,t);case Q.QUOTE_SINGLE:return Hs(s.value,t);case Q.PLAIN:return Op(s,t,n,o);default:return null}},c=l(a);if(c===null){let{defaultKeyType:d,defaultStringType:f}=t.options,u=r&&d||f;if(c=l(u),c===null)throw new Error(`Unsupported default string type ${u}`)}return c}function Xr(e,t){let n=Object.assign({blockQuote:!0,commentString:zl,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},e.schema.toStringOptions,t),o;switch(n.collectionStyle){case"block":o=!1;break;case"flow":o=!0;break;default:o=null}return{anchors:new Set,doc:e,flowCollectionPadding:n.flowCollectionPadding?" ":"",indent:"",indentStep:typeof n.indent=="number"?" ".repeat(n.indent):"  ",inFlow:o,options:n}}function Pp(e,t){if(t.tag){let r=e.filter(i=>i.tag===t.tag);if(r.length>0)return r.find(i=>i.format===t.format)??r[0]}let n,o;if(de(t)){o=t.value;let r=e.filter(i=>i.identify?.(o));if(r.length>1){let i=r.filter(s=>s.test);i.length>0&&(r=i)}n=r.find(i=>i.format===t.format)??r.find(i=>!i.format)}else o=t,n=e.find(r=>r.nodeClass&&o instanceof r.nodeClass);if(!n){let r=o?.constructor?.name??(o===null?"null":typeof o);throw new Error(`Tag not resolved for ${r} value`)}return n}function $p(e,t,{anchors:n,doc:o}){if(!o.directives)return"";let r=[],i=(de(e)||be(e))&&e.anchor;i&&Fr(i)&&(n.add(i),r.push(`&${i}`));let s=e.tag??(t.default?null:t.tag);return s&&r.push(o.directives.tagString(s)),r.join(" ")}function Bt(e,t,n,o){if(pe(e))return e.toString(t,n,o);if(lt(e)){if(t.doc.directives)return e.toString(t);if(t.resolvedAliases?.has(e))throw new TypeError("Cannot stringify circular structure without alias nodes");t.resolvedAliases?t.resolvedAliases.add(e):t.resolvedAliases=new Set([e]),e=e.resolve(t.doc)}let r,i=he(e)?e:t.doc.createNode(e,{onTagObj:l=>r=l});r??(r=Pp(t.doc.schema.tags,i));let s=$p(i,r,t);s.length>0&&(t.indentAtStart=(t.indentAtStart??0)+s.length+1);let a=typeof r.stringify=="function"?r.stringify(i,t,n,o):de(i)?mn(i,t,n,o):i.toString(t,n,o);return s?de(i)||a[0]==="{"||a[0]==="["?`${s} ${a}`:`${s}
${t.indent}${a}`:a}function Bl({key:e,value:t},n,o,r){let{allNullValues:i,doc:s,indent:a,indentStep:l,options:{commentString:c,indentSeq:d,simpleKeys:f}}=n,u=he(e)&&e.comment||null;if(f){if(u)throw new Error("With simple keys, key nodes cannot have comments");if(be(e)||!he(e)&&typeof e=="object"){let A="With simple keys, collection cannot be used as a key value";throw new Error(A)}}let m=!f&&(!e||u&&t==null&&!n.inFlow||be(e)||(de(e)?e.type===Q.BLOCK_FOLDED||e.type===Q.BLOCK_LITERAL:typeof e=="object"));n=Object.assign({},n,{allNullValues:!1,implicitKey:!m&&(f||!i),indent:a+l});let b=!1,g=!1,w=Bt(e,n,()=>b=!0,()=>g=!0);if(!m&&!n.inFlow&&w.length>1024){if(f)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");m=!0}if(n.inFlow){if(i||t==null)return b&&o&&o(),w===""?"?":m?`? ${w}`:w}else if(i&&!f||t==null&&m)return w=`? ${w}`,u&&!b?w+=At(w,n.indent,c(u)):g&&r&&r(),w;b&&(u=null),m?(u&&(w+=At(w,n.indent,c(u))),w=`? ${w}
${a}:`):(w=`${w}:`,u&&(w+=At(w,n.indent,c(u))));let x,S,y;he(t)?(x=!!t.spaceBefore,S=t.commentBefore,y=t.comment):(x=!1,S=null,y=null,t&&typeof t=="object"&&(t=s.createNode(t))),n.implicitKey=!1,!m&&!u&&de(t)&&(n.indentAtStart=w.length+1),g=!1,!d&&l.length>=2&&!n.inFlow&&!m&&ut(t)&&!t.flow&&!t.tag&&!t.anchor&&(n.indent=n.indent.substring(2));let v=!1,_=Bt(t,n,()=>v=!0,()=>g=!0),N=" ";if(u||x||S){if(N=x?`
`:"",S){let A=c(S);N+=`
${ot(A,n.indent)}`}_===""&&!n.inFlow?N===`
`&&y&&(N=`

`):N+=`
${n.indent}`}else if(!m&&be(t)){let A=_[0],E=_.indexOf(`
`),T=E!==-1,Y=n.inFlow??t.flow??t.items.length===0;if(T||!Y){let R=!1;if(T&&(A==="&"||A==="!")){let H=_.indexOf(" ");A==="&"&&H!==-1&&H<E&&_[H+1]==="!"&&(H=_.indexOf(" ",H+1)),(H===-1||E<H)&&(R=!0)}R||(N=`
${n.indent}`)}}else(_===""||_[0]===`
`)&&(N="");return w+=N+_,n.inFlow?v&&o&&o():y&&!v?w+=At(w,n.indent,c(y)):g&&r&&r(),w}function Gr(e,t){(e==="debug"||e==="warn")&&console.warn(t)}var Zr="<<",dt={identify:e=>e===Zr||typeof e=="symbol"&&e.description===Zr,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new Q(Symbol(Zr)),{addToJSMap:Fs}),stringify:()=>Zr},Vl=(e,t)=>(dt.identify(t)||de(t)&&(!t.type||t.type===Q.PLAIN)&&dt.identify(t.value))&&e?.doc.schema.tags.some(n=>n.tag===dt.tag&&n.default);function Fs(e,t,n){let o=Fl(e,n);if(ut(o))for(let r of o.items)Vs(e,t,r);else if(Array.isArray(o))for(let r of o)Vs(e,t,r);else Vs(e,t,o)}function Vs(e,t,n){let o=Fl(e,n);if(!ct(o))throw new Error("Merge sources must be maps or map aliases");let r=o.toJSON(null,e,Map);for(let[i,s]of r)t instanceof Map?t.has(i)||t.set(i,s):t instanceof Set?t.add(i):Object.prototype.hasOwnProperty.call(t,i)||Object.defineProperty(t,i,{value:s,writable:!0,enumerable:!0,configurable:!0});return t}function Fl(e,t){return e&&lt(t)?t.resolve(e.doc,e):t}function Jr(e,t,{key:n,value:o}){if(he(n)&&n.addToJSMap)n.addToJSMap(e,t,o);else if(Vl(e,n))Fs(e,t,o);else{let r=Te(n,"",e);if(t instanceof Map)t.set(r,Te(o,r,e));else if(t instanceof Set)t.add(r);else{let i=Lp(n,r,e),s=Te(o,i,e);i in t?Object.defineProperty(t,i,{value:s,writable:!0,enumerable:!0,configurable:!0}):t[i]=s}}return t}function Lp(e,t,n){if(t===null)return"";if(typeof t!="object")return String(t);if(he(e)&&n?.doc){let o=Xr(n.doc,{});o.anchors=new Set;for(let i of n.anchors.keys())o.anchors.add(i.anchor);o.inFlow=!0,o.inStringifyKey=!0;let r=e.toString(o);if(!n.mapKeyWarned){let i=JSON.stringify(r);i.length>40&&(i=i.substring(0,36)+'..."'),Gr(n.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${i}. Set mapAsMap: true to use object keys.`),n.mapKeyWarned=!0}return r}return JSON.stringify(t)}function Kn(e,t,n){let o=Ht(e,void 0,n),r=Ht(t,void 0,n);return new _e(o,r)}var _e=class e{constructor(t,n=null){Object.defineProperty(this,Ve,{value:$s}),this.key=t,this.value=n}clone(t){let{key:n,value:o}=this;return he(n)&&(n=n.clone(t)),he(o)&&(o=o.clone(t)),new e(n,o)}toJSON(t,n){let o=n?.mapAsMap?new Map:{};return Jr(n,o,this)}toString(t,n,o){return t?.doc?Bl(this,t,n,o):JSON.stringify(this)}};function ei(e,t,n){return(t.inFlow??e.flow?zp:Rp)(e,t,n)}function Rp({comment:e,items:t},n,{blockItemPrefix:o,flowChars:r,itemIndent:i,onChompKeep:s,onComment:a}){let{indent:l,options:{commentString:c}}=n,d=Object.assign({},n,{indent:i,type:null}),f=!1,u=[];for(let b=0;b<t.length;++b){let g=t[b],w=null;if(he(g))!f&&g.spaceBefore&&u.push(""),Qr(n,u,g.commentBefore,f),g.comment&&(w=g.comment);else if(pe(g)){let S=he(g.key)?g.key:null;S&&(!f&&S.spaceBefore&&u.push(""),Qr(n,u,S.commentBefore,f))}f=!1;let x=Bt(g,d,()=>w=null,()=>f=!0);w&&(x+=At(x,i,c(w))),f&&w&&(f=!1),u.push(o+x)}let m;if(u.length===0)m=r.start+r.end;else{m=u[0];for(let b=1;b<u.length;++b){let g=u[b];m+=g?`
${l}${g}`:`
`}}return e?(m+=`
`+ot(c(e),l),a&&a()):f&&s&&s(),m}function zp({items:e},t,{flowChars:n,itemIndent:o}){let{indent:r,indentStep:i,flowCollectionPadding:s,options:{commentString:a}}=t;o+=i;let l=Object.assign({},t,{indent:o,inFlow:!0,type:null}),c=!1,d=0,f=[];for(let b=0;b<e.length;++b){let g=e[b],w=null;if(he(g))g.spaceBefore&&f.push(""),Qr(t,f,g.commentBefore,!1),g.comment&&(w=g.comment);else if(pe(g)){let S=he(g.key)?g.key:null;S&&(S.spaceBefore&&f.push(""),Qr(t,f,S.commentBefore,!1),S.comment&&(c=!0));let y=he(g.value)?g.value:null;y?(y.comment&&(w=y.comment),y.commentBefore&&(c=!0)):g.value==null&&S?.comment&&(w=S.comment)}w&&(c=!0);let x=Bt(g,l,()=>w=null);c||(c=f.length>d||x.includes(`
`)),b<e.length-1?x+=",":t.options.trailingComma&&(t.options.lineWidth>0&&(c||(c=f.reduce((S,y)=>S+y.length+2,2)+(x.length+2)>t.options.lineWidth)),c&&(x+=",")),w&&(x+=At(x,o,a(w))),f.push(x),d=f.length}let{start:u,end:m}=n;if(f.length===0)return u+m;if(!c){let b=f.reduce((g,w)=>g+w.length+2,2);c=t.options.lineWidth>0&&b>t.options.lineWidth}if(c){let b=u;for(let g of f)b+=g?`
${i}${r}${g}`:`
`;return`${b}
${r}${m}`}else return`${u}${s}${f.join(" ")}${s}${m}`}function Qr({indent:e,options:{commentString:t}},n,o,r){if(o&&r&&(o=o.replace(/^\n+/,"")),o){let i=ot(t(o),e);n.push(i.trimStart())}}function Zt(e,t){let n=de(t)?t.value:t;for(let o of e)if(pe(o)&&(o.key===t||o.key===n||de(o.key)&&o.key.value===n))return o}var Ae=class extends Bn{static get tagName(){return"tag:yaml.org,2002:map"}constructor(t){super(at,t),this.items=[]}static from(t,n,o){let{keepUndefined:r,replacer:i}=o,s=new this(t),a=(l,c)=>{if(typeof i=="function")c=i.call(n,l,c);else if(Array.isArray(i)&&!i.includes(l))return;(c!==void 0||r)&&s.items.push(Kn(l,c,o))};if(n instanceof Map)for(let[l,c]of n)a(l,c);else if(n&&typeof n=="object")for(let l of Object.keys(n))a(l,n[l]);return typeof t.sortMapEntries=="function"&&s.items.sort(t.sortMapEntries),s}add(t,n){let o;pe(t)?o=t:!t||typeof t!="object"||!("key"in t)?o=new _e(t,t?.value):o=new _e(t.key,t.value);let r=Zt(this.items,o.key),i=this.schema?.sortMapEntries;if(r){if(!n)throw new Error(`Key ${o.key} already set`);de(r.value)&&qr(o.value)?r.value.value=o.value:r.value=o.value}else if(i){let s=this.items.findIndex(a=>i(o,a)<0);s===-1?this.items.push(o):this.items.splice(s,0,o)}else this.items.push(o)}delete(t){let n=Zt(this.items,t);return n?this.items.splice(this.items.indexOf(n),1).length>0:!1}get(t,n){let r=Zt(this.items,t)?.value;return(!n&&de(r)?r.value:r)??void 0}has(t){return!!Zt(this.items,t)}set(t,n){this.add(new _e(t,n),!0)}toJSON(t,n,o){let r=o?new o:n?.mapAsMap?new Map:{};n?.onCreate&&n.onCreate(r);for(let i of this.items)Jr(n,r,i);return r}toString(t,n,o){if(!t)return JSON.stringify(this);for(let r of this.items)if(!pe(r))throw new Error(`Map items must all be pairs; found ${JSON.stringify(r)} instead`);return!t.allNullValues&&this.hasAllNullValues(!1)&&(t=Object.assign({},t,{allNullValues:!0})),ei(this,t,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:t.indent||"",onChompKeep:o,onComment:n})}};var ft={collection:"map",default:!0,nodeClass:Ae,tag:"tag:yaml.org,2002:map",resolve(e,t){return ct(e)||t("Expected a mapping for this tag"),e},createNode:(e,t,n)=>Ae.from(e,t,n)};var $e=class extends Bn{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(t){super(Rt,t),this.items=[]}add(t){this.items.push(t)}delete(t){let n=ti(t);return typeof n!="number"?!1:this.items.splice(n,1).length>0}get(t,n){let o=ti(t);if(typeof o!="number")return;let r=this.items[o];return!n&&de(r)?r.value:r}has(t){let n=ti(t);return typeof n=="number"&&n<this.items.length}set(t,n){let o=ti(t);if(typeof o!="number")throw new Error(`Expected a valid index, not ${t}.`);let r=this.items[o];de(r)&&qr(n)?r.value=n:this.items[o]=n}toJSON(t,n){let o=[];n?.onCreate&&n.onCreate(o);let r=0;for(let i of this.items)o.push(Te(i,String(r++),n));return o}toString(t,n,o){return t?ei(this,t,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(t.indent||"")+"  ",onChompKeep:o,onComment:n}):JSON.stringify(this)}static from(t,n,o){let{replacer:r}=o,i=new this(t);if(n&&Symbol.iterator in Object(n)){let s=0;for(let a of n){if(typeof r=="function"){let l=n instanceof Set?a:String(s++);a=r.call(n,l,a)}i.items.push(Ht(a,void 0,o))}}return i}};function ti(e){let t=de(e)?e.value:e;return t&&typeof t=="string"&&(t=Number(t)),typeof t=="number"&&Number.isInteger(t)&&t>=0?t:null}var pt={collection:"seq",default:!0,nodeClass:$e,tag:"tag:yaml.org,2002:seq",resolve(e,t){return ut(e)||t("Expected a sequence for this tag"),e},createNode:(e,t,n)=>$e.from(e,t,n)};var Jt={identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify(e,t,n,o){return t=Object.assign({actualString:!0},t),mn(e,t,n,o)}};var gn={identify:e=>e==null,createNode:()=>new Q(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new Q(null),stringify:({source:e},t)=>typeof e=="string"&&gn.test.test(e)?e:t.options.nullStr};var Oo={identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new Q(e[0]==="t"||e[0]==="T"),stringify({source:e,value:t},n){if(e&&Oo.test.test(e)){let o=e[0]==="t"||e[0]==="T";if(t===o)return e}return t?n.options.trueStr:n.options.falseStr}};function Le({format:e,minFractionDigits:t,tag:n,value:o}){if(typeof o=="bigint")return String(o);let r=typeof o=="number"?o:Number(o);if(!isFinite(r))return isNaN(r)?".nan":r<0?"-.inf":".inf";let i=Object.is(o,-0)?"-0":JSON.stringify(o);if(!e&&t&&(!n||n==="tag:yaml.org,2002:float")&&/^-?\d/.test(i)&&!i.includes("e")){let s=i.indexOf(".");s<0&&(s=i.length,i+=".");let a=t-(i.length-s-1);for(;a-- >0;)i+="0"}return i}var ni={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Le},oi={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():Le(e)}},ri={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let t=new Q(parseFloat(e)),n=e.indexOf(".");return n!==-1&&e[e.length-1]==="0"&&(t.minFractionDigits=e.length-n-1),t},stringify:Le};var ii=e=>typeof e=="bigint"||Number.isInteger(e),Ks=(e,t,n,{intAsBigInt:o})=>o?BigInt(e):parseInt(e.substring(t),n);function Kl(e,t,n){let{value:o}=e;return ii(o)&&o>=0?n+o.toString(t):Le(e)}var si={identify:e=>ii(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(e,t,n)=>Ks(e,2,8,n),stringify:e=>Kl(e,8,"0o")},ai={identify:ii,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(e,t,n)=>Ks(e,0,10,n),stringify:Le},li={identify:e=>ii(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(e,t,n)=>Ks(e,2,16,n),stringify:e=>Kl(e,16,"0x")};var ql=[ft,pt,Jt,gn,Oo,si,ai,li,ni,oi,ri];function Yl(e){return typeof e=="bigint"||Number.isInteger(e)}var ci=({value:e})=>JSON.stringify(e),Hp=[{identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify:ci},{identify:e=>e==null,createNode:()=>new Q(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:ci},{identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:e=>e==="true",stringify:ci},{identify:Yl,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,t,{intAsBigInt:n})=>n?BigInt(e):parseInt(e,10),stringify:({value:e})=>Yl(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:ci}],Bp={default:!0,tag:"",test:/^/,resolve(e,t){return t(`Unresolved plain scalar ${JSON.stringify(e)}`),e}},Wl=[ft,pt].concat(Hp,Bp);var Po={identify:e=>e instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(e,t){if(typeof atob=="function"){let n=atob(e.replace(/[\n\r]/g,"")),o=new Uint8Array(n.length);for(let r=0;r<n.length;++r)o[r]=n.charCodeAt(r);return o}else return t("This environment does not support reading binary tags; either Buffer or atob is required"),e},stringify({comment:e,type:t,value:n},o,r,i){if(!n)return"";let s=n,a;if(typeof btoa=="function"){let l="";for(let c=0;c<s.length;++c)l+=String.fromCharCode(s[c]);a=btoa(l)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(t??(t=Q.BLOCK_LITERAL),t!==Q.QUOTE_DOUBLE){let l=Math.max(o.options.lineWidth-o.indent.length,o.options.minContentWidth),c=Math.ceil(a.length/l),d=new Array(c);for(let f=0,u=0;f<c;++f,u+=l)d[f]=a.substr(u,l);a=d.join(t===Q.BLOCK_LITERAL?`
`:" ")}return mn({comment:e,type:t,value:a},o,r,i)}};function qs(e,t){if(ut(e))for(let n=0;n<e.items.length;++n){let o=e.items[n];if(!pe(o)){if(ct(o)){o.items.length>1&&t("Each pair must have its own sequence indicator");let r=o.items[0]||new _e(new Q(null));if(o.commentBefore&&(r.key.commentBefore=r.key.commentBefore?`${o.commentBefore}
${r.key.commentBefore}`:o.commentBefore),o.comment){let i=r.value??r.key;i.comment=i.comment?`${o.comment}
${i.comment}`:o.comment}o=r}e.items[n]=pe(o)?o:new _e(o)}}else t("Expected a sequence for this tag");return e}function Ys(e,t,n){let{replacer:o}=n,r=new $e(e);r.tag="tag:yaml.org,2002:pairs";let i=0;if(t&&Symbol.iterator in Object(t))for(let s of t){typeof o=="function"&&(s=o.call(t,String(i++),s));let a,l;if(Array.isArray(s))if(s.length===2)a=s[0],l=s[1];else throw new TypeError(`Expected [key, value] tuple: ${s}`);else if(s&&s instanceof Object){let c=Object.keys(s);if(c.length===1)a=c[0],l=s[a];else throw new TypeError(`Expected tuple with one key, not ${c.length} keys`)}else a=s;r.items.push(Kn(a,l,n))}return r}var $o={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:qs,createNode:Ys};var qn=class e extends $e{constructor(){super(),this.add=Ae.prototype.add.bind(this),this.delete=Ae.prototype.delete.bind(this),this.get=Ae.prototype.get.bind(this),this.has=Ae.prototype.has.bind(this),this.set=Ae.prototype.set.bind(this),this.tag=e.tag}toJSON(t,n){if(!n)return super.toJSON(t);let o=new Map;n?.onCreate&&n.onCreate(o);for(let r of this.items){let i,s;if(pe(r)?(i=Te(r.key,"",n),s=Te(r.value,i,n)):i=Te(r,"",n),o.has(i))throw new Error("Ordered maps must not include duplicate keys");o.set(i,s)}return o}static from(t,n,o){let r=Ys(t,n,o),i=new this;return i.items=r.items,i}};qn.tag="tag:yaml.org,2002:omap";var Lo={collection:"seq",identify:e=>e instanceof Map,nodeClass:qn,default:!1,tag:"tag:yaml.org,2002:omap",resolve(e,t){let n=qs(e,t),o=[];for(let{key:r}of n.items)de(r)&&(o.includes(r.value)?t(`Ordered maps must not include duplicate keys: ${r.value}`):o.push(r.value));return Object.assign(new qn,n)},createNode:(e,t,n)=>qn.from(e,t,n)};function jl({value:e,source:t},n){return t&&(e?Ws:js).test.test(t)?t:e?n.options.trueStr:n.options.falseStr}var Ws={identify:e=>e===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new Q(!0),stringify:jl},js={identify:e=>e===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new Q(!1),stringify:jl};var Ul={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Le},Xl={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,"")),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():Le(e)}},Gl={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let t=new Q(parseFloat(e.replace(/_/g,""))),n=e.indexOf(".");if(n!==-1){let o=e.substring(n+1).replace(/_/g,"");o[o.length-1]==="0"&&(t.minFractionDigits=o.length)}return t},stringify:Le};var Ro=e=>typeof e=="bigint"||Number.isInteger(e);function ui(e,t,n,{intAsBigInt:o}){let r=e[0];if((r==="-"||r==="+")&&(t+=1),e=e.substring(t).replace(/_/g,""),o){switch(n){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`;break}let s=BigInt(e);return r==="-"?BigInt(-1)*s:s}let i=parseInt(e,n);return r==="-"?-1*i:i}function Us(e,t,n){let{value:o}=e;if(Ro(o)){let r=o.toString(t);return o<0?"-"+n+r.substr(1):n+r}return Le(e)}var Zl={identify:Ro,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(e,t,n)=>ui(e,2,2,n),stringify:e=>Us(e,2,"0b")},Jl={identify:Ro,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(e,t,n)=>ui(e,1,8,n),stringify:e=>Us(e,8,"0")},Ql={identify:Ro,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,t,n)=>ui(e,0,10,n),stringify:Le},ec={identify:Ro,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,t,n)=>ui(e,2,16,n),stringify:e=>Us(e,16,"0x")};var Yn=class e extends Ae{constructor(t){super(t),this.tag=e.tag}add(t){let n;pe(t)?n=t:t&&typeof t=="object"&&"key"in t&&"value"in t&&t.value===null?n=new _e(t.key,null):n=new _e(t,null),Zt(this.items,n.key)||this.items.push(n)}get(t,n){let o=Zt(this.items,t);return!n&&pe(o)?de(o.key)?o.key.value:o.key:o}set(t,n){if(typeof n!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`);let o=Zt(this.items,t);o&&!n?this.items.splice(this.items.indexOf(o),1):!o&&n&&this.items.push(new _e(t))}toJSON(t,n){return super.toJSON(t,n,Set)}toString(t,n,o){if(!t)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},t,{allNullValues:!0}),n,o);throw new Error("Set items must all have null values")}static from(t,n,o){let{replacer:r}=o,i=new this(t);if(n&&Symbol.iterator in Object(n))for(let s of n)typeof r=="function"&&(s=r.call(n,s,s)),i.items.push(Kn(s,null,o));return i}};Yn.tag="tag:yaml.org,2002:set";var zo={collection:"map",identify:e=>e instanceof Set,nodeClass:Yn,default:!1,tag:"tag:yaml.org,2002:set",createNode:(e,t,n)=>Yn.from(e,t,n),resolve(e,t){if(ct(e)){if(e.hasAllNullValues(!0))return Object.assign(new Yn,e);t("Set items must all have null values")}else t("Expected a mapping for this tag");return e}};function Xs(e,t){let n=e[0],o=n==="-"||n==="+"?e.substring(1):e,r=s=>t?BigInt(s):Number(s),i=o.replace(/_/g,"").split(":").reduce((s,a)=>s*r(60)+r(a),r(0));return n==="-"?r(-1)*i:i}function tc(e){let{value:t}=e,n=s=>s;if(typeof t=="bigint")n=s=>BigInt(s);else if(isNaN(t)||!isFinite(t))return Le(e);let o="";t<0&&(o="-",t*=n(-1));let r=n(60),i=[t%r];return t<60?i.unshift(0):(t=(t-i[0])/r,i.unshift(t%r),t>=60&&(t=(t-i[0])/r,i.unshift(t))),o+i.map(s=>String(s).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}var di={identify:e=>typeof e=="bigint"||Number.isInteger(e),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,t,{intAsBigInt:n})=>Xs(e,n),stringify:tc},fi={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>Xs(e,!1),stringify:tc},Wn={identify:e=>e instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(e){let t=e.match(Wn.test);if(!t)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");let[,n,o,r,i,s,a]=t.map(Number),l=t[7]?Number((t[7]+"00").substr(1,3)):0,c=Date.UTC(n,o-1,r,i||0,s||0,a||0,l),d=t[8];if(d&&d!=="Z"){let f=Xs(d,!1);Math.abs(f)<30&&(f*=60),c-=6e4*f}return new Date(c)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,"")??""};var Gs=[ft,pt,Jt,gn,Ws,js,Zl,Jl,Ql,ec,Ul,Xl,Gl,Po,dt,Lo,$o,zo,di,fi,Wn];var nc=new Map([["core",ql],["failsafe",[ft,pt,Jt]],["json",Wl],["yaml11",Gs],["yaml-1.1",Gs]]),oc={binary:Po,bool:Oo,float:ri,floatExp:oi,floatNaN:ni,floatTime:fi,int:ai,intHex:li,intOct:si,intTime:di,map:ft,merge:dt,null:gn,omap:Lo,pairs:$o,seq:pt,set:zo,timestamp:Wn},rc={"tag:yaml.org,2002:binary":Po,"tag:yaml.org,2002:merge":dt,"tag:yaml.org,2002:omap":Lo,"tag:yaml.org,2002:pairs":$o,"tag:yaml.org,2002:set":zo,"tag:yaml.org,2002:timestamp":Wn};function pi(e,t,n){let o=nc.get(t);if(o&&!e)return n&&!o.includes(dt)?o.concat(dt):o.slice();let r=o;if(!r)if(Array.isArray(e))r=[];else{let i=Array.from(nc.keys()).filter(s=>s!=="yaml11").map(s=>JSON.stringify(s)).join(", ");throw new Error(`Unknown schema "${t}"; use one of ${i} or define customTags array`)}if(Array.isArray(e))for(let i of e)r=r.concat(i);else typeof e=="function"&&(r=e(r.slice()));return n&&(r=r.concat(dt)),r.reduce((i,s)=>{let a=typeof s=="string"?oc[s]:s;if(!a){let l=JSON.stringify(s),c=Object.keys(oc).map(d=>JSON.stringify(d)).join(", ");throw new Error(`Unknown custom tag ${l}; use one of ${c}`)}return i.includes(a)||i.push(a),i},[])}var Vp=(e,t)=>e.key<t.key?-1:e.key>t.key?1:0,Ho=class e{constructor({compat:t,customTags:n,merge:o,resolveKnownTags:r,schema:i,sortMapEntries:s,toStringDefaults:a}){this.compat=Array.isArray(t)?pi(t,"compat"):t?pi(null,t):null,this.name=typeof i=="string"&&i||"core",this.knownTags=r?rc:{},this.tags=pi(n,this.name,o),this.toStringOptions=a??null,Object.defineProperty(this,at,{value:ft}),Object.defineProperty(this,Xe,{value:Jt}),Object.defineProperty(this,Rt,{value:pt}),this.sortMapEntries=typeof s=="function"?s:s===!0?Vp:null}clone(){let t=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return t.tags=this.tags.slice(),t}};function ic(e,t){let n=[],o=t.directives===!0;if(t.directives!==!1&&e.directives){let l=e.directives.toString(e);l?(n.push(l),o=!0):e.directives.docStart&&(o=!0)}o&&n.push("---");let r=Xr(e,t),{commentString:i}=r.options;if(e.commentBefore){n.length!==1&&n.unshift("");let l=i(e.commentBefore);n.unshift(ot(l,""))}let s=!1,a=null;if(e.contents){if(he(e.contents)){if(e.contents.spaceBefore&&o&&n.push(""),e.contents.commentBefore){let d=i(e.contents.commentBefore);n.push(ot(d,""))}r.forceBlockIndent=!!e.comment,a=e.contents.comment}let l=a?void 0:()=>s=!0,c=Bt(e.contents,r,()=>a=null,l);a&&(c+=At(c,"",i(a))),(c[0]==="|"||c[0]===">")&&n[n.length-1]==="---"?n[n.length-1]=`--- ${c}`:n.push(c)}else n.push(Bt(e.contents,r));if(e.directives?.docEnd)if(e.comment){let l=i(e.comment);l.includes(`
`)?(n.push("..."),n.push(ot(l,""))):n.push(`... ${l}`)}else n.push("...");else{let l=e.comment;l&&s&&(l=l.replace(/^\n+/,"")),l&&((!s||a)&&n[n.length-1]!==""&&n.push(""),n.push(ot(i(l),"")))}return n.join(`
`)+`
`}var Qt=class e{constructor(t,n,o){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,Ve,{value:Hr});let r=null;typeof n=="function"||Array.isArray(n)?r=n:o===void 0&&n&&(o=n,n=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},o);this.options=i;let{version:s}=i;o?._directives?(this.directives=o._directives.atDocument(),this.directives.yaml.explicit&&(s=this.directives.yaml.version)):this.directives=new Ct({version:s}),this.setSchema(s,o),this.contents=t===void 0?null:this.createNode(t,r,o)}clone(){let t=Object.create(e.prototype,{[Ve]:{value:Hr}});return t.commentBefore=this.commentBefore,t.comment=this.comment,t.errors=this.errors.slice(),t.warnings=this.warnings.slice(),t.options=Object.assign({},this.options),this.directives&&(t.directives=this.directives.clone()),t.schema=this.schema.clone(),t.contents=he(this.contents)?this.contents.clone(t.schema):this.contents,this.range&&(t.range=this.range.slice()),t}add(t){jn(this.contents)&&this.contents.add(t)}addIn(t,n){jn(this.contents)&&this.contents.addIn(t,n)}createAlias(t,n){if(!t.anchor){let o=Ls(this);t.anchor=!n||o.has(n)?Rs(n||"a",o):n}return new zt(t.anchor)}createNode(t,n,o){let r;if(typeof n=="function")t=n.call({"":t},"",t),r=n;else if(Array.isArray(n)){let w=S=>typeof S=="number"||S instanceof String||S instanceof Number,x=n.filter(w).map(String);x.length>0&&(n=n.concat(x)),r=n}else o===void 0&&n&&(o=n,n=void 0);let{aliasDuplicateObjects:i,anchorPrefix:s,flow:a,keepUndefined:l,onTagObj:c,tag:d}=o??{},{onAnchor:f,setAnchors:u,sourceObjects:m}=Rl(this,s||"a"),b={aliasDuplicateObjects:i??!0,keepUndefined:l??!1,onAnchor:f,onTagObj:c,replacer:r,schema:this.schema,sourceObjects:m},g=Ht(t,d,b);return a&&be(g)&&(g.flow=!0),u(),g}createPair(t,n,o={}){let r=this.createNode(t,null,o),i=this.createNode(n,null,o);return new _e(r,i)}delete(t){return jn(this.contents)?this.contents.delete(t):!1}deleteIn(t){return Vn(t)?this.contents==null?!1:(this.contents=null,!0):jn(this.contents)?this.contents.deleteIn(t):!1}get(t,n){return be(this.contents)?this.contents.get(t,n):void 0}getIn(t,n){return Vn(t)?!n&&de(this.contents)?this.contents.value:this.contents:be(this.contents)?this.contents.getIn(t,n):void 0}has(t){return be(this.contents)?this.contents.has(t):!1}hasIn(t){return Vn(t)?this.contents!==void 0:be(this.contents)?this.contents.hasIn(t):!1}set(t,n){this.contents==null?this.contents=Mo(this.schema,[t],n):jn(this.contents)&&this.contents.set(t,n)}setIn(t,n){Vn(t)?this.contents=n:this.contents==null?this.contents=Mo(this.schema,Array.from(t),n):jn(this.contents)&&this.contents.setIn(t,n)}setSchema(t,n={}){typeof t=="number"&&(t=String(t));let o;switch(t){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new Ct({version:"1.1"}),o={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=t:this.directives=new Ct({version:t}),o={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,o=null;break;default:{let r=JSON.stringify(t);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${r}`)}}if(n.schema instanceof Object)this.schema=n.schema;else if(o)this.schema=new Ho(Object.assign(o,n));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:t,jsonArg:n,mapAsMap:o,maxAliasCount:r,onAnchor:i,reviver:s}={}){let a={anchors:new Map,doc:this,keep:!t,mapAsMap:o===!0,mapKeyWarned:!1,maxAliasCount:typeof r=="number"?r:100},l=Te(this.contents,n??"",a);if(typeof i=="function")for(let{count:c,res:d}of a.anchors.values())i(d,c);return typeof s=="function"?Xt(s,{"":l},"",l):l}toJSON(t,n){return this.toJS({json:!0,jsonArg:t,mapAsMap:!1,onAnchor:n})}toString(t={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in t&&(!Number.isInteger(t.indent)||Number(t.indent)<=0)){let n=JSON.stringify(t.indent);throw new Error(`"indent" option must be a positive integer, not ${n}`)}return ic(this,t)}};function jn(e){if(be(e))return!0;throw new Error("Expected a YAML collection as document contents")}var Bo=class extends Error{constructor(t,n,o,r){super(),this.name=t,this.code=o,this.message=r,this.pos=n}},ht=class extends Bo{constructor(t,n,o){super("YAMLParseError",t,n,o)}},Vo=class extends Bo{constructor(t,n,o){super("YAMLWarning",t,n,o)}},Zs=(e,t)=>n=>{if(n.pos[0]===-1)return;n.linePos=n.pos.map(a=>t.linePos(a));let{line:o,col:r}=n.linePos[0];n.message+=` at line ${o}, column ${r}`;let i=r-1,s=e.substring(t.lineStarts[o-1],t.lineStarts[o]).replace(/[\n\r]+$/,"");if(i>=60&&s.length>80){let a=Math.min(i-39,s.length-79);s="\u2026"+s.substring(a),i-=a-1}if(s.length>80&&(s=s.substring(0,79)+"\u2026"),o>1&&/^ *$/.test(s.substring(0,i))){let a=e.substring(t.lineStarts[o-2],t.lineStarts[o-1]);a.length>80&&(a=a.substring(0,79)+`\u2026
`),s=a+s}if(/[^ ]/.test(s)){let a=1,l=n.linePos[1];l?.line===o&&l.col>r&&(a=Math.max(1,Math.min(l.col-r,80-i)));let c=" ".repeat(i)+"^".repeat(a);n.message+=`:

${s}
${c}
`}};function Mt(e,{flow:t,indicator:n,next:o,offset:r,onError:i,parentIndent:s,startOnNewline:a}){let l=!1,c=a,d=a,f="",u="",m=!1,b=!1,g=null,w=null,x=null,S=null,y=null,v=null,_=null;for(let E of e)switch(b&&(E.type!=="space"&&E.type!=="newline"&&E.type!=="comma"&&i(E.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),b=!1),g&&(c&&E.type!=="comment"&&E.type!=="newline"&&i(g,"TAB_AS_INDENT","Tabs are not allowed as indentation"),g=null),E.type){case"space":!t&&(n!=="doc-start"||o?.type!=="flow-collection")&&E.source.includes("	")&&(g=E),d=!0;break;case"comment":{d||i(E,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let T=E.source.substring(1)||" ";f?f+=u+T:f=T,u="",c=!1;break}case"newline":c?f?f+=E.source:(!v||n!=="seq-item-ind")&&(l=!0):u+=E.source,c=!0,m=!0,(w||x)&&(S=E),d=!0;break;case"anchor":w&&i(E,"MULTIPLE_ANCHORS","A node can have at most one anchor"),E.source.endsWith(":")&&i(E.offset+E.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),w=E,_??(_=E.offset),c=!1,d=!1,b=!0;break;case"tag":{x&&i(E,"MULTIPLE_TAGS","A node can have at most one tag"),x=E,_??(_=E.offset),c=!1,d=!1,b=!0;break}case n:(w||x)&&i(E,"BAD_PROP_ORDER",`Anchors and tags must be after the ${E.source} indicator`),v&&i(E,"UNEXPECTED_TOKEN",`Unexpected ${E.source} in ${t??"collection"}`),v=E,c=n==="seq-item-ind"||n==="explicit-key-ind",d=!1;break;case"comma":if(t){y&&i(E,"UNEXPECTED_TOKEN",`Unexpected , in ${t}`),y=E,c=!1,d=!1;break}default:i(E,"UNEXPECTED_TOKEN",`Unexpected ${E.type} token`),c=!1,d=!1}let N=e[e.length-1],A=N?N.offset+N.source.length:r;return b&&o&&o.type!=="space"&&o.type!=="newline"&&o.type!=="comma"&&(o.type!=="scalar"||o.source!=="")&&i(o.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),g&&(c&&g.indent<=s||o?.type==="block-map"||o?.type==="block-seq")&&i(g,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:y,found:v,spaceBefore:l,comment:f,hasNewline:m,anchor:w,tag:x,newlineAfterProp:S,end:A,start:_??A}}function en(e){if(!e)return null;switch(e.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(e.source.includes(`
`))return!0;if(e.end){for(let t of e.end)if(t.type==="newline")return!0}return!1;case"flow-collection":for(let t of e.items){for(let n of t.start)if(n.type==="newline")return!0;if(t.sep){for(let n of t.sep)if(n.type==="newline")return!0}if(en(t.key)||en(t.value))return!0}return!1;default:return!0}}function Fo(e,t,n){if(t?.type==="flow-collection"){let o=t.end[0];o.indent===e&&(o.source==="]"||o.source==="}")&&en(t)&&n(o,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function hi(e,t,n){let{uniqueKeys:o}=e.options;if(o===!1)return!1;let r=typeof o=="function"?o:(i,s)=>i===s||de(i)&&de(s)&&i.value===s.value;return t.some(i=>r(i.key,n))}var sc="All mapping items must start at the same column";function ac({composeNode:e,composeEmptyNode:t},n,o,r,i){let s=i?.nodeClass??Ae,a=new s(n.schema);n.atRoot&&(n.atRoot=!1);let l=o.offset,c=null;for(let d of o.items){let{start:f,key:u,sep:m,value:b}=d,g=Mt(f,{indicator:"explicit-key-ind",next:u??m?.[0],offset:l,onError:r,parentIndent:o.indent,startOnNewline:!0}),w=!g.found;if(w){if(u&&(u.type==="block-seq"?r(l,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in u&&u.indent!==o.indent&&r(l,"BAD_INDENT",sc)),!g.anchor&&!g.tag&&!m){c=g.end,g.comment&&(a.comment?a.comment+=`
`+g.comment:a.comment=g.comment);continue}(g.newlineAfterProp||en(u))&&r(u??f[f.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else g.found?.indent!==o.indent&&r(l,"BAD_INDENT",sc);n.atKey=!0;let x=g.end,S=u?e(n,u,g,r):t(n,x,f,null,g,r);n.schema.compat&&Fo(o.indent,u,r),n.atKey=!1,hi(n,a.items,S)&&r(x,"DUPLICATE_KEY","Map keys must be unique");let y=Mt(m??[],{indicator:"map-value-ind",next:b,offset:S.range[2],onError:r,parentIndent:o.indent,startOnNewline:!u||u.type==="block-scalar"});if(l=y.end,y.found){w&&(b?.type==="block-map"&&!y.hasNewline&&r(l,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),n.options.strict&&g.start<y.found.offset-1024&&r(S.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));let v=b?e(n,b,y,r):t(n,l,m,null,y,r);n.schema.compat&&Fo(o.indent,b,r),l=v.range[2];let _=new _e(S,v);n.options.keepSourceTokens&&(_.srcToken=d),a.items.push(_)}else{w&&r(S.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),y.comment&&(S.comment?S.comment+=`
`+y.comment:S.comment=y.comment);let v=new _e(S);n.options.keepSourceTokens&&(v.srcToken=d),a.items.push(v)}}return c&&c<l&&r(c,"IMPOSSIBLE","Map comment with trailing content"),a.range=[o.offset,l,c??l],a}function lc({composeNode:e,composeEmptyNode:t},n,o,r,i){let s=i?.nodeClass??$e,a=new s(n.schema);n.atRoot&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let l=o.offset,c=null;for(let{start:d,value:f}of o.items){let u=Mt(d,{indicator:"seq-item-ind",next:f,offset:l,onError:r,parentIndent:o.indent,startOnNewline:!0});if(!u.found)if(u.anchor||u.tag||f)f?.type==="block-seq"?r(u.end,"BAD_INDENT","All sequence items must start at the same column"):r(l,"MISSING_CHAR","Sequence item without - indicator");else{c=u.end,u.comment&&(a.comment=u.comment);continue}let m=f?e(n,f,u,r):t(n,u.end,d,null,u,r);n.schema.compat&&Fo(o.indent,f,r),l=m.range[2],a.items.push(m)}return a.range=[o.offset,l,c??l],a}function It(e,t,n,o){let r="";if(e){let i=!1,s="";for(let a of e){let{source:l,type:c}=a;switch(c){case"space":i=!0;break;case"comment":{n&&!i&&o(a,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let d=l.substring(1)||" ";r?r+=s+d:r=d,s="";break}case"newline":r&&(s+=l),i=!0;break;default:o(a,"UNEXPECTED_TOKEN",`Unexpected ${c} at node end`)}t+=l.length}}return{comment:r,offset:t}}var Js="Block collections are not allowed within flow collections",Qs=e=>e&&(e.type==="block-map"||e.type==="block-seq");function cc({composeNode:e,composeEmptyNode:t},n,o,r,i){let s=o.start.source==="{",a=s?"flow map":"flow sequence",l=i?.nodeClass??(s?Ae:$e),c=new l(n.schema);c.flow=!0;let d=n.atRoot;d&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let f=o.offset+o.start.source.length;for(let w=0;w<o.items.length;++w){let x=o.items[w],{start:S,key:y,sep:v,value:_}=x,N=Mt(S,{flow:a,indicator:"explicit-key-ind",next:y??v?.[0],offset:f,onError:r,parentIndent:o.indent,startOnNewline:!1});if(!N.found){if(!N.anchor&&!N.tag&&!v&&!_){w===0&&N.comma?r(N.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`):w<o.items.length-1&&r(N.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${a}`),N.comment&&(c.comment?c.comment+=`
`+N.comment:c.comment=N.comment),f=N.end;continue}!s&&n.options.strict&&en(y)&&r(y,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(w===0)N.comma&&r(N.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`);else if(N.comma||r(N.start,"MISSING_CHAR",`Missing , between ${a} items`),N.comment){let A="";e:for(let E of S)switch(E.type){case"comma":case"space":break;case"comment":A=E.source.substring(1);break e;default:break e}if(A){let E=c.items[c.items.length-1];pe(E)&&(E=E.value??E.key),E.comment?E.comment+=`
`+A:E.comment=A,N.comment=N.comment.substring(A.length+1)}}if(!s&&!v&&!N.found){let A=_?e(n,_,N,r):t(n,N.end,v,null,N,r);c.items.push(A),f=A.range[2],Qs(_)&&r(A.range,"BLOCK_IN_FLOW",Js)}else{n.atKey=!0;let A=N.end,E=y?e(n,y,N,r):t(n,A,S,null,N,r);Qs(y)&&r(E.range,"BLOCK_IN_FLOW",Js),n.atKey=!1;let T=Mt(v??[],{flow:a,indicator:"map-value-ind",next:_,offset:E.range[2],onError:r,parentIndent:o.indent,startOnNewline:!1});if(T.found){if(!s&&!N.found&&n.options.strict){if(v)for(let H of v){if(H===T.found)break;if(H.type==="newline"){r(H,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}N.start<T.found.offset-1024&&r(T.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else _&&("source"in _&&_.source?.[0]===":"?r(_,"MISSING_CHAR",`Missing space after : in ${a}`):r(T.start,"MISSING_CHAR",`Missing , or : between ${a} items`));let Y=_?e(n,_,T,r):T.found?t(n,T.end,v,null,T,r):null;Y?Qs(_)&&r(Y.range,"BLOCK_IN_FLOW",Js):T.comment&&(E.comment?E.comment+=`
`+T.comment:E.comment=T.comment);let R=new _e(E,Y);if(n.options.keepSourceTokens&&(R.srcToken=x),s){let H=c;hi(n,H.items,E)&&r(A,"DUPLICATE_KEY","Map keys must be unique"),H.items.push(R)}else{let H=new Ae(n.schema);H.flow=!0,H.items.push(R);let B=(Y??E).range;H.range=[E.range[0],B[1],B[2]],c.items.push(H)}f=Y?Y.range[2]:T.end}}let u=s?"}":"]",[m,...b]=o.end,g=f;if(m?.source===u)g=m.offset+m.source.length;else{let w=a[0].toUpperCase()+a.substring(1),x=d?`${w} must end with a ${u}`:`${w} in block collection must be sufficiently indented and end with a ${u}`;r(f,d?"MISSING_CHAR":"BAD_INDENT",x),m&&m.source.length!==1&&b.unshift(m)}if(b.length>0){let w=It(b,g,n.options.strict,r);w.comment&&(c.comment?c.comment+=`
`+w.comment:c.comment=w.comment),c.range=[o.offset,g,w.offset]}else c.range=[o.offset,g,g];return c}function ea(e,t,n,o,r,i){let s=n.type==="block-map"?ac(e,t,n,o,i):n.type==="block-seq"?lc(e,t,n,o,i):cc(e,t,n,o,i),a=s.constructor;return r==="!"||r===a.tagName?(s.tag=a.tagName,s):(r&&(s.tag=r),s)}function uc(e,t,n,o,r){let i=o.tag,s=i?t.directives.tagName(i.source,u=>r(i,"TAG_RESOLVE_FAILED",u)):null;if(n.type==="block-seq"){let{anchor:u,newlineAfterProp:m}=o,b=u&&i?u.offset>i.offset?u:i:u??i;b&&(!m||m.offset<b.offset)&&r(b,"MISSING_CHAR","Missing newline after block sequence props")}let a=n.type==="block-map"?"map":n.type==="block-seq"?"seq":n.start.source==="{"?"map":"seq";if(!i||!s||s==="!"||s===Ae.tagName&&a==="map"||s===$e.tagName&&a==="seq")return ea(e,t,n,r,s);let l=t.schema.tags.find(u=>u.tag===s&&u.collection===a);if(!l){let u=t.schema.knownTags[s];if(u?.collection===a)t.schema.tags.push(Object.assign({},u,{default:!1})),l=u;else return u?r(i,"BAD_COLLECTION_TYPE",`${u.tag} used for ${a} collection, but expects ${u.collection??"scalar"}`,!0):r(i,"TAG_RESOLVE_FAILED",`Unresolved tag: ${s}`,!0),ea(e,t,n,r,s)}let c=ea(e,t,n,r,s,l),d=l.resolve?.(c,u=>r(i,"TAG_RESOLVE_FAILED",u),t.options)??c,f=he(d)?d:new Q(d);return f.range=c.range,f.tag=s,l?.format&&(f.format=l.format),f}function ta(e,t,n){let o=t.offset,r=Fp(t,e.options.strict,n);if(!r)return{value:"",type:null,comment:"",range:[o,o,o]};let i=r.mode===">"?Q.BLOCK_FOLDED:Q.BLOCK_LITERAL,s=t.source?Kp(t.source):[],a=s.length;for(let g=s.length-1;g>=0;--g){let w=s[g][1];if(w===""||w==="\r")a=g;else break}if(a===0){let g=r.chomp==="+"&&s.length>0?`
`.repeat(Math.max(1,s.length-1)):"",w=o+r.length;return t.source&&(w+=t.source.length),{value:g,type:i,comment:r.comment,range:[o,w,w]}}let l=t.indent+r.indent,c=t.offset+r.length,d=0;for(let g=0;g<a;++g){let[w,x]=s[g];if(x===""||x==="\r")r.indent===0&&w.length>l&&(l=w.length);else{w.length<l&&n(c+w.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),r.indent===0&&(l=w.length),d=g,l===0&&!e.atRoot&&n(c,"BAD_INDENT","Block scalar values in collections must be indented");break}c+=w.length+x.length+1}for(let g=s.length-1;g>=a;--g)s[g][0].length>l&&(a=g+1);let f="",u="",m=!1;for(let g=0;g<d;++g)f+=s[g][0].slice(l)+`
`;for(let g=d;g<a;++g){let[w,x]=s[g];c+=w.length+x.length+1;let S=x[x.length-1]==="\r";if(S&&(x=x.slice(0,-1)),x&&w.length<l){let v=`Block scalar lines must not be less indented than their ${r.indent?"explicit indentation indicator":"first line"}`;n(c-x.length-(S?2:1),"BAD_INDENT",v),w=""}i===Q.BLOCK_LITERAL?(f+=u+w.slice(l)+x,u=`
`):w.length>l||x[0]==="	"?(u===" "?u=`
`:!m&&u===`
`&&(u=`

`),f+=u+w.slice(l)+x,u=`
`,m=!0):x===""?u===`
`?f+=`
`:u=`
`:(f+=u+x,u=" ",m=!1)}switch(r.chomp){case"-":break;case"+":for(let g=a;g<s.length;++g)f+=`
`+s[g][0].slice(l);f[f.length-1]!==`
`&&(f+=`
`);break;default:f+=`
`}let b=o+r.length+t.source.length;return{value:f,type:i,comment:r.comment,range:[o,b,b]}}function Fp({offset:e,props:t},n,o){if(t[0].type!=="block-scalar-header")return o(t[0],"IMPOSSIBLE","Block scalar header not found"),null;let{source:r}=t[0],i=r[0],s=0,a="",l=-1;for(let u=1;u<r.length;++u){let m=r[u];if(!a&&(m==="-"||m==="+"))a=m;else{let b=Number(m);!s&&b?s=b:l===-1&&(l=e+u)}}l!==-1&&o(l,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${r}`);let c=!1,d="",f=r.length;for(let u=1;u<t.length;++u){let m=t[u];switch(m.type){case"space":c=!0;case"newline":f+=m.source.length;break;case"comment":n&&!c&&o(m,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),f+=m.source.length,d=m.source.substring(1);break;case"error":o(m,"UNEXPECTED_TOKEN",m.message),f+=m.source.length;break;default:{let b=`Unexpected token in block scalar header: ${m.type}`;o(m,"UNEXPECTED_TOKEN",b);let g=m.source;g&&typeof g=="string"&&(f+=g.length)}}}return{mode:i,indent:s,chomp:a,comment:d,length:f}}function Kp(e){let t=e.split(/\n( *)/),n=t[0],o=n.match(/^( *)/),i=[o?.[1]?[o[1],n.slice(o[1].length)]:["",n]];for(let s=1;s<t.length;s+=2)i.push([t[s],t[s+1]]);return i}function na(e,t,n){let{offset:o,type:r,source:i,end:s}=e,a,l,c=(u,m,b)=>n(o+u,m,b);switch(r){case"scalar":a=Q.PLAIN,l=qp(i,c);break;case"single-quoted-scalar":a=Q.QUOTE_SINGLE,l=Yp(i,c);break;case"double-quoted-scalar":a=Q.QUOTE_DOUBLE,l=Wp(i,c);break;default:return n(e,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${r}`),{value:"",type:null,comment:"",range:[o,o+i.length,o+i.length]}}let d=o+i.length,f=It(s,d,t,n);return{value:l,type:a,comment:f.comment,range:[o,d,f.offset]}}function qp(e,t){let n="";switch(e[0]){case"	":n="a tab character";break;case",":n="flow indicator character ,";break;case"%":n="directive indicator character %";break;case"|":case">":{n=`block scalar indicator ${e[0]}`;break}case"@":case"`":{n=`reserved character ${e[0]}`;break}}return n&&t(0,"BAD_SCALAR_START",`Plain value cannot start with ${n}`),dc(e)}function Yp(e,t){return(e[e.length-1]!=="'"||e.length===1)&&t(e.length,"MISSING_CHAR","Missing closing 'quote"),dc(e.slice(1,-1)).replace(/''/g,"'")}function dc(e){let t=/(.*?)\r?\n/sy,n=t.exec(e);if(!n)return e;let o,r;try{o=new RegExp("(?<![ 	])[ 	]+$"),r=new RegExp("^[ 	]+|(?<![ 	])[ 	]+$","g")}catch{o=/[ \t]+$/,r=/^[ \t]+|[ \t]+$/g}let i=n[1].replace(o,""),s=" ",a=t.lastIndex;for(;n=t.exec(e);){let c=n[1].replace(r,"");c===""?s===`
`?i+=s:s=`
`:(i+=s+c,s=" "),a=t.lastIndex}let l=/[ \t]*(.*)/sy;return l.lastIndex=a,n=l.exec(e),i+s+(n?.[1]??"")}function Wp(e,t){let n="";for(let o=1;o<e.length-1;++o){let r=e[o];if(!(r==="\r"&&e[o+1]===`
`))if(r===`
`){let{fold:i,offset:s}=jp(e,o);n+=i,o=s}else if(r==="\\"){let i=e[++o],s=Up[i];if(s)n+=s;else if(i===`
`)for(i=e[o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="\r"&&e[o+1]===`
`)for(i=e[++o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="x"||i==="u"||i==="U"){let a=i==="x"?2:i==="u"?4:8;n+=Xp(e,o+1,a,t),o+=a}else{let a=e.substr(o-1,2);t(o-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),n+=a}}else if(r===" "||r==="	"){let i=o,s=e[o+1];for(;s===" "||s==="	";)s=e[++o+1];s!==`
`&&!(s==="\r"&&e[o+2]===`
`)&&(n+=o>i?e.slice(i,o+1):r)}else n+=r}return(e[e.length-1]!=='"'||e.length===1)&&t(e.length,"MISSING_CHAR",'Missing closing "quote'),n}function jp(e,t){let n="",o=e[t+1];for(;(o===" "||o==="	"||o===`
`||o==="\r")&&!(o==="\r"&&e[t+2]!==`
`);)o===`
`&&(n+=`
`),t+=1,o=e[t+1];return n||(n=" "),{fold:n,offset:t}}var Up={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"\x85",_:"\xA0",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function Xp(e,t,n,o){let r=e.substr(t,n),s=r.length===n&&/^[0-9a-fA-F]+$/.test(r)?parseInt(r,16):NaN;try{return String.fromCodePoint(s)}catch{let a=e.substr(t-2,n+2);return o(t-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),a}}function oa(e,t,n,o){let{value:r,type:i,comment:s,range:a}=t.type==="block-scalar"?ta(e,t,o):na(t,e.options.strict,o),l=n?e.directives.tagName(n.source,f=>o(n,"TAG_RESOLVE_FAILED",f)):null,c;e.options.stringKeys&&e.atKey?c=e.schema[Xe]:l?c=Gp(e.schema,r,l,n,o):t.type==="scalar"?c=Zp(e,r,t,o):c=e.schema[Xe];let d;try{let f=c.resolve(r,u=>o(n??t,"TAG_RESOLVE_FAILED",u),e.options);d=de(f)?f:new Q(f)}catch(f){let u=f instanceof Error?f.message:String(f);o(n??t,"TAG_RESOLVE_FAILED",u),d=new Q(r)}return d.range=a,d.source=r,i&&(d.type=i),l&&(d.tag=l),c.format&&(d.format=c.format),s&&(d.comment=s),d}function Gp(e,t,n,o,r){if(n==="!")return e[Xe];let i=[];for(let a of e.tags)if(!a.collection&&a.tag===n)if(a.default&&a.test)i.push(a);else return a;for(let a of i)if(a.test?.test(t))return a;let s=e.knownTags[n];return s&&!s.collection?(e.tags.push(Object.assign({},s,{default:!1,test:void 0})),s):(r(o,"TAG_RESOLVE_FAILED",`Unresolved tag: ${n}`,n!=="tag:yaml.org,2002:str"),e[Xe])}function Zp({atKey:e,directives:t,schema:n},o,r,i){let s=n.tags.find(a=>(a.default===!0||e&&a.default==="key")&&a.test?.test(o))||n[Xe];if(n.compat){let a=n.compat.find(l=>l.default&&l.test?.test(o))??n[Xe];if(s.tag!==a.tag){let l=t.tagString(s.tag),c=t.tagString(a.tag),d=`Value may be parsed as either ${l} or ${c}`;i(r,"TAG_RESOLVE_FAILED",d,!0)}}return s}function fc(e,t,n){if(t){n??(n=t.length);for(let o=n-1;o>=0;--o){let r=t[o];switch(r.type){case"space":case"comment":case"newline":e-=r.source.length;continue}for(r=t[++o];r?.type==="space";)e+=r.source.length,r=t[++o];break}}return e}var Jp={composeNode:ra,composeEmptyNode:mi};function ra(e,t,n,o){let r=e.atKey,{spaceBefore:i,comment:s,anchor:a,tag:l}=n,c,d=!0;switch(t.type){case"alias":c=Qp(e,t,o),(a||l)&&o(t,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":c=oa(e,t,l,o),a&&(c.anchor=a.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{c=uc(Jp,e,t,n,o),a&&(c.anchor=a.source.substring(1))}catch(f){let u=f instanceof Error?f.message:String(f);o(t,"RESOURCE_EXHAUSTION",u)}break;default:{let f=t.type==="error"?t.message:`Unsupported token (type: ${t.type})`;o(t,"UNEXPECTED_TOKEN",f),d=!1}}return c??(c=mi(e,t.offset,void 0,null,n,o)),a&&c.anchor===""&&o(a,"BAD_ALIAS","Anchor cannot be an empty string"),r&&e.options.stringKeys&&(!de(c)||typeof c.value!="string"||c.tag&&c.tag!=="tag:yaml.org,2002:str")&&o(l??t,"NON_STRING_KEY","With stringKeys, all keys must be strings"),i&&(c.spaceBefore=!0),s&&(t.type==="scalar"&&t.source===""?c.comment=s:c.commentBefore=s),e.options.keepSourceTokens&&d&&(c.srcToken=t),c}function mi(e,t,n,o,{spaceBefore:r,comment:i,anchor:s,tag:a,end:l},c){let d={type:"scalar",offset:fc(t,n,o),indent:-1,source:""},f=oa(e,d,a,c);return s&&(f.anchor=s.source.substring(1),f.anchor===""&&c(s,"BAD_ALIAS","Anchor cannot be an empty string")),r&&(f.spaceBefore=!0),i&&(f.comment=i,f.range[2]=l),f}function Qp({options:e},{offset:t,source:n,end:o},r){let i=new zt(n.substring(1));i.source===""&&r(t,"BAD_ALIAS","Alias cannot be an empty string"),i.source.endsWith(":")&&r(t+n.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);let s=t+n.length,a=It(o,s,e.strict,r);return i.range=[t,s,a.offset],a.comment&&(i.comment=a.comment),i}function pc(e,t,{offset:n,start:o,value:r,end:i},s){let a=Object.assign({_directives:t},e),l=new Qt(void 0,a),c={atKey:!1,atRoot:!0,directives:l.directives,options:l.options,schema:l.schema},d=Mt(o,{indicator:"doc-start",next:r??i?.[0],offset:n,onError:s,parentIndent:0,startOnNewline:!0});d.found&&(l.directives.docStart=!0,r&&(r.type==="block-map"||r.type==="block-seq")&&!d.hasNewline&&s(d.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),l.contents=r?ra(c,r,d,s):mi(c,d.end,o,null,d,s);let f=l.contents.range[2],u=It(i,f,!1,s);return u.comment&&(l.comment=u.comment),l.range=[n,f,u.offset],l}function Ko(e){if(typeof e=="number")return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:t,source:n}=e;return[t,t+(typeof n=="string"?n.length:1)]}function hc(e){let t="",n=!1,o=!1;for(let r=0;r<e.length;++r){let i=e[r];switch(i[0]){case"#":t+=(t===""?"":o?`

`:`
`)+(i.substring(1)||" "),n=!0,o=!1;break;case"%":e[r+1]?.[0]!=="#"&&(r+=1),n=!1;break;default:n||(o=!0),n=!1}}return{comment:t,afterEmptyLine:o}}var qo=class{constructor(t={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(n,o,r,i)=>{let s=Ko(n);i?this.warnings.push(new Vo(s,o,r)):this.errors.push(new ht(s,o,r))},this.directives=new Ct({version:t.version||"1.2"}),this.options=t}decorate(t,n){let{comment:o,afterEmptyLine:r}=hc(this.prelude);if(o){let i=t.contents;if(n)t.comment=t.comment?`${t.comment}
${o}`:o;else if(r||t.directives.docStart||!i)t.commentBefore=o;else if(be(i)&&!i.flow&&i.items.length>0){let s=i.items[0];pe(s)&&(s=s.key);let a=s.commentBefore;s.commentBefore=a?`${o}
${a}`:o}else{let s=i.commentBefore;i.commentBefore=s?`${o}
${s}`:o}}if(n){for(let i=0;i<this.errors.length;++i)t.errors.push(this.errors[i]);for(let i=0;i<this.warnings.length;++i)t.warnings.push(this.warnings[i])}else t.errors=this.errors,t.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:hc(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(t,n=!1,o=-1){for(let r of t)yield*this.next(r);yield*this.end(n,o)}*next(t){switch(t.type){case"directive":this.directives.add(t.source,(n,o,r)=>{let i=Ko(t);i[0]+=n,this.onError(i,"BAD_DIRECTIVE",o,r)}),this.prelude.push(t.source),this.atDirectives=!0;break;case"document":{let n=pc(this.options,this.directives,t,this.onError);this.atDirectives&&!n.directives.docStart&&this.onError(t,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(n,!1),this.doc&&(yield this.doc),this.doc=n,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(t.source);break;case"error":{let n=t.source?`${t.message}: ${JSON.stringify(t.source)}`:t.message,o=new ht(Ko(t),"UNEXPECTED_TOKEN",n);this.atDirectives||!this.doc?this.errors.push(o):this.doc.errors.push(o);break}case"doc-end":{if(!this.doc){let o="Unexpected doc-end without preceding document";this.errors.push(new ht(Ko(t),"UNEXPECTED_TOKEN",o));break}this.doc.directives.docEnd=!0;let n=It(t.end,t.offset+t.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),n.comment){let o=this.doc.comment;this.doc.comment=o?`${o}
${n.comment}`:n.comment}this.doc.range[2]=n.offset;break}default:this.errors.push(new ht(Ko(t),"UNEXPECTED_TOKEN",`Unsupported token ${t.type}`))}}*end(t=!1,n=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(t){let o=Object.assign({_directives:this.directives},this.options),r=new Qt(void 0,o);this.atDirectives&&this.onError(n,"MISSING_CHAR","Missing directives-end indicator line"),r.range=[0,n,n],this.decorate(r,!1),yield r}}};var ia=Symbol("break visit"),eh=Symbol("skip children"),mc=Symbol("remove item");function yn(e,t){"type"in e&&e.type==="document"&&(e={start:e.start,value:e.value}),gc(Object.freeze([]),e,t)}yn.BREAK=ia;yn.SKIP=eh;yn.REMOVE=mc;yn.itemAtPath=(e,t)=>{let n=e;for(let[o,r]of t){let i=n?.[o];if(i&&"items"in i)n=i.items[r];else return}return n};yn.parentCollection=(e,t)=>{let n=yn.itemAtPath(e,t.slice(0,-1)),o=t[t.length-1][0],r=n?.[o];if(r&&"items"in r)return r;throw new Error("Parent collection not found")};function gc(e,t,n){let o=n(t,e);if(typeof o=="symbol")return o;for(let r of["key","value"]){let i=t[r];if(i&&"items"in i){for(let s=0;s<i.items.length;++s){let a=gc(Object.freeze(e.concat([[r,s]])),i.items[s],n);if(typeof a=="number")s=a-1;else{if(a===ia)return ia;a===mc&&(i.items.splice(s,1),s-=1)}}typeof o=="function"&&r==="key"&&(o=o(t,e))}}return typeof o=="function"?o(t,e):o}var sa="\uFEFF",aa="",la="",gi="";function yc(e){switch(e){case sa:return"byte-order-mark";case aa:return"doc-mode";case la:return"flow-error-end";case gi:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(e[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function mt(e){switch(e){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}var bc=new Set("0123456789ABCDEFabcdef"),nh=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),yi=new Set(",[]{}"),oh=new Set(` ,[]{}
\r	`),ca=e=>!e||oh.has(e),Yo=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(t,n=!1){if(t){if(typeof t!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+t:t,this.lineEndPos=null}this.atEnd=!n;let o=this.next??"stream";for(;o&&(n||this.hasChars(1));)o=yield*this.parseNext(o)}atLineEnd(){let t=this.pos,n=this.buffer[t];for(;n===" "||n==="	";)n=this.buffer[++t];return!n||n==="#"||n===`
`?!0:n==="\r"?this.buffer[t+1]===`
`:!1}charAt(t){return this.buffer[this.pos+t]}continueScalar(t){let n=this.buffer[t];if(this.indentNext>0){let o=0;for(;n===" ";)n=this.buffer[++o+t];if(n==="\r"){let r=this.buffer[o+t+1];if(r===`
`||!r&&!this.atEnd)return t+o+1}return n===`
`||o>=this.indentNext||!n&&!this.atEnd?t+o:-1}if(n==="-"||n==="."){let o=this.buffer.substr(t,3);if((o==="---"||o==="...")&&mt(this.buffer[t+3]))return-1}return t}getLine(){let t=this.lineEndPos;return(typeof t!="number"||t!==-1&&t<this.pos)&&(t=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=t),t===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[t-1]==="\r"&&(t-=1),this.buffer.substring(this.pos,t))}hasChars(t){return this.pos+t<=this.buffer.length}setNext(t){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=t,null}peek(t){return this.buffer.substr(this.pos,t)}*parseNext(t){switch(t){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let t=this.getLine();if(t===null)return this.setNext("stream");if(t[0]===sa&&(yield*this.pushCount(1),t=t.substring(1)),t[0]==="%"){let n=t.length,o=t.indexOf("#");for(;o!==-1;){let i=t[o-1];if(i===" "||i==="	"){n=o-1;break}else o=t.indexOf("#",o+1)}for(;;){let i=t[n-1];if(i===" "||i==="	")n-=1;else break}let r=(yield*this.pushCount(n))+(yield*this.pushSpaces(!0));return yield*this.pushCount(t.length-r),this.pushNewline(),"stream"}if(this.atLineEnd()){let n=yield*this.pushSpaces(!0);return yield*this.pushCount(t.length-n),yield*this.pushNewline(),"stream"}return yield aa,yield*this.parseLineStart()}*parseLineStart(){let t=this.charAt(0);if(!t&&!this.atEnd)return this.setNext("line-start");if(t==="-"||t==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");let n=this.peek(3);if((n==="---"||n==="...")&&mt(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,n==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!mt(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[t,n]=this.peek(2);if(!n&&!this.atEnd)return this.setNext("block-start");if((t==="-"||t==="?"||t===":")&&mt(n)){let o=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=o,"block-start"}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);let t=this.getLine();if(t===null)return this.setNext("doc");let n=yield*this.pushIndicators();switch(t[n]){case"#":yield*this.pushCount(t.length-n);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(ca),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return n+=yield*this.parseBlockScalarHeader(),n+=yield*this.pushSpaces(!0),yield*this.pushCount(t.length-n),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let t,n,o=-1;do t=yield*this.pushNewline(),t>0?(n=yield*this.pushSpaces(!1),this.indentValue=o=n):n=0,n+=yield*this.pushSpaces(!0);while(t+n>0);let r=this.getLine();if(r===null)return this.setNext("flow");if((o!==-1&&o<this.indentNext&&r[0]!=="#"||o===0&&(r.startsWith("---")||r.startsWith("..."))&&mt(r[3]))&&!(o===this.indentNext-1&&this.flowLevel===1&&(r[0]==="]"||r[0]==="}")))return this.flowLevel=0,yield la,yield*this.parseLineStart();let i=0;for(;r[i]===",";)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),r[i]){case void 0:return"flow";case"#":return yield*this.pushCount(r.length-i),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(ca),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{let s=this.charAt(1);if(this.flowKey||mt(s)||s===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let t=this.charAt(0),n=this.buffer.indexOf(t,this.pos+1);if(t==="'")for(;n!==-1&&this.buffer[n+1]==="'";)n=this.buffer.indexOf("'",n+2);else for(;n!==-1;){let i=0;for(;this.buffer[n-1-i]==="\\";)i+=1;if(i%2===0)break;n=this.buffer.indexOf('"',n+1)}let o=this.buffer.substring(0,n),r=o.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){let i=this.continueScalar(r+1);if(i===-1)break;r=o.indexOf(`
`,i)}r!==-1&&(n=r-(o[r-1]==="\r"?2:1))}if(n===-1){if(!this.atEnd)return this.setNext("quoted-scalar");n=this.buffer.length}return yield*this.pushToIndex(n+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let t=this.pos;for(;;){let n=this.buffer[++t];if(n==="+")this.blockScalarKeep=!0;else if(n>"0"&&n<="9")this.blockScalarIndent=Number(n)-1;else if(n!=="-")break}return yield*this.pushUntil(n=>mt(n)||n==="#")}*parseBlockScalar(){let t=this.pos-1,n=0,o;e:for(let i=this.pos;o=this.buffer[i];++i)switch(o){case" ":n+=1;break;case`
`:t=i,n=0;break;case"\r":{let s=this.buffer[i+1];if(!s&&!this.atEnd)return this.setNext("block-scalar");if(s===`
`)break}default:break e}if(!o&&!this.atEnd)return this.setNext("block-scalar");if(n>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=n:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let i=this.continueScalar(t+1);if(i===-1)break;t=this.buffer.indexOf(`
`,i)}while(t!==-1);if(t===-1){if(!this.atEnd)return this.setNext("block-scalar");t=this.buffer.length}}let r=t+1;for(o=this.buffer[r];o===" ";)o=this.buffer[++r];if(o==="	"){for(;o==="	"||o===" "||o==="\r"||o===`
`;)o=this.buffer[++r];t=r-1}else if(!this.blockScalarKeep)do{let i=t-1,s=this.buffer[i];s==="\r"&&(s=this.buffer[--i]);let a=i;for(;s===" ";)s=this.buffer[--i];if(s===`
`&&i>=this.pos&&i+1+n>a)t=i;else break}while(!0);return yield gi,yield*this.pushToIndex(t+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let t=this.flowLevel>0,n=this.pos-1,o=this.pos-1,r;for(;r=this.buffer[++o];)if(r===":"){let i=this.buffer[o+1];if(mt(i)||t&&yi.has(i))break;n=o}else if(mt(r)){let i=this.buffer[o+1];if(r==="\r"&&(i===`
`?(o+=1,r=`
`,i=this.buffer[o+1]):n=o),i==="#"||t&&yi.has(i))break;if(r===`
`){let s=this.continueScalar(o+1);if(s===-1)break;o=Math.max(o,s-2)}}else{if(t&&yi.has(r))break;n=o}return!r&&!this.atEnd?this.setNext("plain-scalar"):(yield gi,yield*this.pushToIndex(n+1,!0),t?"flow":"doc")}*pushCount(t){return t>0?(yield this.buffer.substr(this.pos,t),this.pos+=t,t):0}*pushToIndex(t,n){let o=this.buffer.slice(this.pos,t);return o?(yield o,this.pos+=o.length,o.length):(n&&(yield""),0)}*pushIndicators(){let t=0;e:for(;;){switch(this.charAt(0)){case"!":t+=yield*this.pushTag(),t+=yield*this.pushSpaces(!0);continue e;case"&":t+=yield*this.pushUntil(ca),t+=yield*this.pushSpaces(!0);continue e;case"-":case"?":case":":{let n=this.flowLevel>0,o=this.charAt(1);if(mt(o)||n&&yi.has(o)){n?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,t+=yield*this.pushCount(1),t+=yield*this.pushSpaces(!0);continue e}}}break e}return t}*pushTag(){if(this.charAt(1)==="<"){let t=this.pos+2,n=this.buffer[t];for(;!mt(n)&&n!==">";)n=this.buffer[++t];return yield*this.pushToIndex(n===">"?t+1:t,!1)}else{let t=this.pos+1,n=this.buffer[t];for(;n;)if(nh.has(n))n=this.buffer[++t];else if(n==="%"&&bc.has(this.buffer[t+1])&&bc.has(this.buffer[t+2]))n=this.buffer[t+=3];else break;return yield*this.pushToIndex(t,!1)}}*pushNewline(){let t=this.buffer[this.pos];return t===`
`?yield*this.pushCount(1):t==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(t){let n=this.pos-1,o;do o=this.buffer[++n];while(o===" "||t&&o==="	");let r=n-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=n),r}*pushUntil(t){let n=this.pos,o=this.buffer[n];for(;!t(o);)o=this.buffer[++n];return yield*this.pushToIndex(n,!1)}};var Wo=class{constructor(){this.lineStarts=[],this.addNewLine=t=>this.lineStarts.push(t),this.linePos=t=>{let n=0,o=this.lineStarts.length;for(;n<o;){let i=n+o>>1;this.lineStarts[i]<t?n=i+1:o=i}if(this.lineStarts[n]===t)return{line:n+1,col:1};if(n===0)return{line:0,col:t};let r=this.lineStarts[n-1];return{line:n,col:t-r+1}}}};function tn(e,t){for(let n=0;n<e.length;++n)if(e[n].type===t)return!0;return!1}function wc(e){for(let t=0;t<e.length;++t)switch(e[t].type){case"space":case"comment":case"newline":break;default:return t}return-1}function vc(e){switch(e?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function bi(e){switch(e.type){case"document":return e.start;case"block-map":{let t=e.items[e.items.length-1];return t.sep??t.start}case"block-seq":return e.items[e.items.length-1].start;default:return[]}}function Un(e){if(e.length===0)return[];let t=e.length;e:for(;--t>=0;)switch(e[t].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;e[++t]?.type==="space";);return e.splice(t,e.length)}function wi(e,t){if(t.length<1e5)Array.prototype.push.apply(e,t);else for(let n=0;n<t.length;++n)e.push(t[n])}function xc(e){if(e.start.type==="flow-seq-start")for(let t of e.items)t.sep&&!t.value&&!tn(t.start,"explicit-key-ind")&&!tn(t.sep,"map-value-ind")&&(t.key&&(t.value=t.key),delete t.key,vc(t.value)?t.value.end?wi(t.value.end,t.sep):t.value.end=t.sep:wi(t.start,t.sep),delete t.sep)}var jo=class{constructor(t){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new Yo,this.onNewLine=t}*parse(t,n=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let o of this.lexer.lex(t,n))yield*this.next(o);n||(yield*this.end())}*next(t){if(this.source=t,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=t.length;return}let n=yc(t);if(n)if(n==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=n,yield*this.step(),n){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+t.length);break;case"space":this.atNewLine&&t[0]===" "&&(this.indent+=t.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=t.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=t.length}else{let o=`Not a YAML token: ${t}`;yield*this.pop({type:"error",offset:this.offset,message:o,source:t}),this.offset+=t.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let t=this.peek(1);if(this.type==="doc-end"&&t?.type!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!t)return yield*this.stream();switch(t.type){case"document":return yield*this.document(t);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(t);case"block-scalar":return yield*this.blockScalar(t);case"block-map":return yield*this.blockMap(t);case"block-seq":return yield*this.blockSequence(t);case"flow-collection":return yield*this.flowCollection(t);case"doc-end":return yield*this.documentEnd(t)}yield*this.pop()}peek(t){return this.stack[this.stack.length-t]}*pop(t){let n=t??this.stack.pop();if(!n)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield n;else{let o=this.peek(1);switch(n.type==="block-scalar"?n.indent="indent"in o?o.indent:0:n.type==="flow-collection"&&o.type==="document"&&(n.indent=0),n.type==="flow-collection"&&xc(n),o.type){case"document":o.value=n;break;case"block-scalar":o.props.push(n);break;case"block-map":{let r=o.items[o.items.length-1];if(r.value){o.items.push({start:[],key:n,sep:[]}),this.onKeyLine=!0;return}else if(r.sep)r.value=n;else{Object.assign(r,{key:n,sep:[]}),this.onKeyLine=!r.explicitKey;return}break}case"block-seq":{let r=o.items[o.items.length-1];r.value?o.items.push({start:[],value:n}):r.value=n;break}case"flow-collection":{let r=o.items[o.items.length-1];!r||r.value?o.items.push({start:[],key:n,sep:[]}):r.sep?r.value=n:Object.assign(r,{key:n,sep:[]});return}default:yield*this.pop(),yield*this.pop(n)}if((o.type==="document"||o.type==="block-map"||o.type==="block-seq")&&(n.type==="block-map"||n.type==="block-seq")){let r=n.items[n.items.length-1];r&&!r.sep&&!r.value&&r.start.length>0&&wc(r.start)===-1&&(n.indent===0||r.start.every(i=>i.type!=="comment"||i.indent<n.indent))&&(o.type==="document"?o.end=r.start:o.items.push({start:r.start}),n.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{let t={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&t.start.push(this.sourceToken),this.stack.push(t);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(t){if(t.value)return yield*this.lineEnd(t);switch(this.type){case"doc-start":{wc(t.start)!==-1?(yield*this.pop(),yield*this.step()):t.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":t.start.push(this.sourceToken);return}let n=this.startBlockValue(t);n?this.stack.push(n):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(t){if(this.type==="map-value-ind"){let n=bi(this.peek(2)),o=Un(n),r;t.end?(r=t.end,r.push(this.sourceToken),delete t.end):r=[this.sourceToken];let i={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:o,key:t,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(t)}*blockScalar(t){switch(this.type){case"space":case"comment":case"newline":t.props.push(this.sourceToken);return;case"scalar":if(t.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,n.value){let o="end"in n.value?n.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else if(n.sep)n.sep.push(this.sourceToken);else{if(this.atIndentedComment(n.start,t.indent)){let r=t.items[t.items.length-2]?.value?.end;if(Array.isArray(r)){wi(r,n.start),r.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return}if(this.indent>=t.indent){let o=!this.onKeyLine&&this.indent===t.indent,r=o&&(n.sep||n.explicitKey)&&this.type!=="seq-item-ind",i=[];if(r&&n.sep&&!n.value){let s=[];for(let a=0;a<n.sep.length;++a){let l=n.sep[a];switch(l.type){case"newline":s.push(a);break;case"space":break;case"comment":l.indent>t.indent&&(s.length=0);break;default:s.length=0}}s.length>=2&&(i=n.sep.splice(s[1]))}switch(this.type){case"anchor":case"tag":r||n.value?(i.push(this.sourceToken),t.items.push({start:i}),this.onKeyLine=!0):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"explicit-key-ind":!n.sep&&!n.explicitKey?(n.start.push(this.sourceToken),n.explicitKey=!0):r||n.value?(i.push(this.sourceToken),t.items.push({start:i,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(n.explicitKey)if(n.sep)if(n.value)t.items.push({start:[],key:null,sep:[this.sourceToken]});else if(tn(n.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(vc(n.key)&&!tn(n.sep,"newline")){let s=Un(n.start),a=n.key,l=n.sep;l.push(this.sourceToken),delete n.key,delete n.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:a,sep:l}]})}else i.length>0?n.sep=n.sep.concat(i,this.sourceToken):n.sep.push(this.sourceToken);else if(tn(n.start,"newline"))Object.assign(n,{key:null,sep:[this.sourceToken]});else{let s=Un(n.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:null,sep:[this.sourceToken]}]})}else n.sep?n.value||r?t.items.push({start:i,key:null,sep:[this.sourceToken]}):tn(n.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let s=this.flowScalar(this.type);r||n.value?(t.items.push({start:i,key:s,sep:[]}),this.onKeyLine=!0):n.sep?this.stack.push(s):(Object.assign(n,{key:s,sep:[]}),this.onKeyLine=!0);return}default:{let s=this.startBlockValue(t);if(s){if(s.type==="block-seq"){if(!n.explicitKey&&n.sep&&!tn(n.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else o&&t.items.push({start:i});this.stack.push(s);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(n.value){let o="end"in n.value?n.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(n.start,t.indent)){let r=t.items[t.items.length-2]?.value?.end;if(Array.isArray(r)){wi(r,n.start),r.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return;case"anchor":case"tag":if(n.value||this.indent<=t.indent)break;n.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==t.indent)break;n.value||tn(n.start,"seq-item-ind")?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return}if(this.indent>t.indent){let o=this.startBlockValue(t);if(o){this.stack.push(o);return}}yield*this.pop(),yield*this.step()}*flowCollection(t){let n=t.items[t.items.length-1];if(this.type==="flow-error-end"){let o;do yield*this.pop(),o=this.peek(1);while(o?.type==="flow-collection")}else if(t.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!n||n.sep?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return;case"map-value-ind":!n||n.value?t.items.push({start:[],key:null,sep:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!n||n.value?t.items.push({start:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let r=this.flowScalar(this.type);!n||n.value?t.items.push({start:[],key:r,sep:[]}):n.sep?this.stack.push(r):Object.assign(n,{key:r,sep:[]});return}case"flow-map-end":case"flow-seq-end":t.end.push(this.sourceToken);return}let o=this.startBlockValue(t);o?this.stack.push(o):(yield*this.pop(),yield*this.step())}else{let o=this.peek(2);if(o.type==="block-map"&&(this.type==="map-value-ind"&&o.indent===t.indent||this.type==="newline"&&!o.items[o.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&o.type!=="flow-collection"){let r=bi(o),i=Un(r);xc(t);let s=t.end.splice(1,t.end.length);s.push(this.sourceToken);let a={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:i,key:t,sep:s}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=a}else yield*this.lineEnd(t)}}flowScalar(t){if(this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}return{type:t,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(t){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;let n=bi(t),o=Un(n);return o.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;let n=bi(t),o=Un(n);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(t,n){return this.type!=="comment"||this.indent<=n?!1:t.every(o=>o.type==="newline"||o.type==="space")}*documentEnd(t){this.type!=="doc-mode"&&(t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(t){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function rh(e){let t=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||t&&new Wo||null,prettyErrors:t}}function kc(e,t={}){let{lineCounter:n,prettyErrors:o}=rh(t),r=new jo(n?.addNewLine),i=new qo(t),s=null;for(let a of i.compose(r.parse(e),!0,e.length))if(!s)s=a;else if(s.options.logLevel!=="silent"){s.errors.push(new ht(a.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return o&&n&&(s.errors.forEach(Zs(e,n)),s.warnings.forEach(Zs(e,n))),s}function ua(e,t,n){let o;typeof t=="function"?o=t:n===void 0&&t&&typeof t=="object"&&(n=t);let r=kc(e,n);if(!r)return null;if(r.warnings.forEach(i=>Gr(r.options.logLevel,i)),r.errors.length>0){if(r.options.logLevel!=="silent")throw r.errors[0];r.errors=[]}return r.toJS(Object.assign({reviver:o},n))}var $=require("react/jsx-runtime"),O=require("react");function Ee(e){if(typeof e=="string"||typeof e=="number")return""+e;let t="";if(Array.isArray(e))for(let n=0,o;n<e.length;n++)(o=Ee(e[n]))!==""&&(t+=(t&&" ")+o);else for(let n in e)e[n]&&(t+=(t&&" ")+n);return t}var sh={value:()=>{}};function bn(){for(var e=0,t=arguments.length,n={},o;e<t;++e){if(!(o=arguments[e]+"")||o in n||/[\s.]/.test(o))throw new Error("illegal type: "+o);n[o]=[]}return new xi(n)}function xi(e){this._=e}function ah(e,t){return e.trim().split(/^|\s+/).map(function(n){var o="",r=n.indexOf(".");if(r>=0&&(o=n.slice(r+1),n=n.slice(0,r)),n&&!t.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:o}})}xi.prototype=bn.prototype={constructor:xi,on:function(e,t){var n=this._,o=ah(e+"",n),r,i=-1,s=o.length;if(arguments.length<2){for(;++i<s;)if((r=(e=o[i]).type)&&(r=lh(n[r],e.name)))return r;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++i<s;)if(r=(e=o[i]).type)n[r]=Sc(n[r],e.name,t);else if(t==null)for(r in n)n[r]=Sc(n[r],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new xi(e)},call:function(e,t){if((r=arguments.length-2)>0)for(var n=new Array(r),o=0,r,i;o<r;++o)n[o]=arguments[o+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],o=0,r=i.length;o<r;++o)i[o].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var o=this._[e],r=0,i=o.length;r<i;++r)o[r].value.apply(t,n)}};function lh(e,t){for(var n=0,o=e.length,r;n<o;++n)if((r=e[n]).name===t)return r.value}function Sc(e,t,n){for(var o=0,r=e.length;o<r;++o)if(e[o].name===t){e[o]=sh,e=e.slice(0,o).concat(e.slice(o+1));break}return n!=null&&e.push({name:t,value:n}),e}var da="http://www.w3.org/1999/xhtml",Nc={svg:"http://www.w3.org/2000/svg",xhtml:da,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function Uo(e){var t=e+="",n=t.indexOf(":");return n>=0&&(t=e.slice(0,n))!=="xmlns"&&(e=e.slice(n+1)),Nc.hasOwnProperty(t)?{space:Nc[t],local:e}:e}function ch(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===da&&t.documentElement.namespaceURI===da?t.createElement(e):t.createElementNS(n,e)}}function uh(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function _c(e){var t=Uo(e);return(t.local?uh:ch)(t)}function dh(){}function ki(e){return e==null?dh:function(){return this.querySelector(e)}}function fh(e){typeof e!="function"&&(e=ki(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=new Array(s),l,c,d=0;d<s;++d)(l=i[d])&&(c=e.call(l,l.__data__,d,i))&&("__data__"in l&&(c.__data__=l.__data__),a[d]=c);return new Ge(o,this._parents)}function ph(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function hh(){return[]}function pa(e){return e==null?hh:function(){return this.querySelectorAll(e)}}function mh(e){return function(){return ph(e.apply(this,arguments))}}function gh(e){typeof e=="function"?e=mh(e):e=pa(e);for(var t=this._groups,n=t.length,o=[],r=[],i=0;i<n;++i)for(var s=t[i],a=s.length,l,c=0;c<a;++c)(l=s[c])&&(o.push(e.call(l,l.__data__,c,s)),r.push(l));return new Ge(o,r)}function ha(e){return function(){return this.matches(e)}}function Ec(e){return function(t){return t.matches(e)}}var yh=Array.prototype.find;function bh(e){return function(){return yh.call(this.children,e)}}function wh(){return this.firstElementChild}function xh(e){return this.select(e==null?wh:bh(typeof e=="function"?e:Ec(e)))}var vh=Array.prototype.filter;function kh(){return Array.from(this.children)}function Sh(e){return function(){return vh.call(this.children,e)}}function Nh(e){return this.selectAll(e==null?kh:Sh(typeof e=="function"?e:Ec(e)))}function _h(e){typeof e!="function"&&(e=ha(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=[],l,c=0;c<s;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&a.push(l);return new Ge(o,this._parents)}function Cc(e){return new Array(e.length)}function Eh(){return new Ge(this._enter||this._groups.map(Cc),this._parents)}function vi(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}vi.prototype={constructor:vi,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function Ch(e){return function(){return e}}function Ah(e,t,n,o,r,i){for(var s=0,a,l=t.length,c=i.length;s<c;++s)(a=t[s])?(a.__data__=i[s],o[s]=a):n[s]=new vi(e,i[s]);for(;s<l;++s)(a=t[s])&&(r[s]=a)}function Mh(e,t,n,o,r,i,s){var a,l,c=new Map,d=t.length,f=i.length,u=new Array(d),m;for(a=0;a<d;++a)(l=t[a])&&(u[a]=m=s.call(l,l.__data__,a,t)+"",c.has(m)?r[a]=l:c.set(m,l));for(a=0;a<f;++a)m=s.call(e,i[a],a,i)+"",(l=c.get(m))?(o[a]=l,l.__data__=i[a],c.delete(m)):n[a]=new vi(e,i[a]);for(a=0;a<d;++a)(l=t[a])&&c.get(u[a])===l&&(r[a]=l)}function Ih(e){return e.__data__}function Th(e,t){if(!arguments.length)return Array.from(this,Ih);var n=t?Mh:Ah,o=this._parents,r=this._groups;typeof e!="function"&&(e=Ch(e));for(var i=r.length,s=new Array(i),a=new Array(i),l=new Array(i),c=0;c<i;++c){var d=o[c],f=r[c],u=f.length,m=Dh(e.call(d,d&&d.__data__,c,o)),b=m.length,g=a[c]=new Array(b),w=s[c]=new Array(b),x=l[c]=new Array(u);n(d,f,g,w,x,m,t);for(var S=0,y=0,v,_;S<b;++S)if(v=g[S]){for(S>=y&&(y=S+1);!(_=w[y])&&++y<b;);v._next=_||null}}return s=new Ge(s,o),s._enter=a,s._exit=l,s}function Dh(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function Oh(){return new Ge(this._exit||this._groups.map(Cc),this._parents)}function Ph(e,t,n){var o=this.enter(),r=this,i=this.exit();return typeof e=="function"?(o=e(o),o&&(o=o.selection())):o=o.append(e+""),t!=null&&(r=t(r),r&&(r=r.selection())),n==null?i.remove():n(i),o&&r?o.merge(r).order():r}function $h(e){for(var t=e.selection?e.selection():e,n=this._groups,o=t._groups,r=n.length,i=o.length,s=Math.min(r,i),a=new Array(r),l=0;l<s;++l)for(var c=n[l],d=o[l],f=c.length,u=a[l]=new Array(f),m,b=0;b<f;++b)(m=c[b]||d[b])&&(u[b]=m);for(;l<r;++l)a[l]=n[l];return new Ge(a,this._parents)}function Lh(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var o=e[t],r=o.length-1,i=o[r],s;--r>=0;)(s=o[r])&&(i&&s.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(s,i),i=s);return this}function Rh(e){e||(e=zh);function t(f,u){return f&&u?e(f.__data__,u.__data__):!f-!u}for(var n=this._groups,o=n.length,r=new Array(o),i=0;i<o;++i){for(var s=n[i],a=s.length,l=r[i]=new Array(a),c,d=0;d<a;++d)(c=s[d])&&(l[d]=c);l.sort(t)}return new Ge(r,this._parents).order()}function zh(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function Hh(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function Bh(){return Array.from(this)}function Vh(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,i=o.length;r<i;++r){var s=o[r];if(s)return s}return null}function Fh(){let e=0;for(let t of this)++e;return e}function Kh(){return!this.node()}function qh(e){for(var t=this._groups,n=0,o=t.length;n<o;++n)for(var r=t[n],i=0,s=r.length,a;i<s;++i)(a=r[i])&&e.call(a,a.__data__,i,r);return this}function Yh(e){return function(){this.removeAttribute(e)}}function Wh(e){return function(){this.removeAttributeNS(e.space,e.local)}}function jh(e,t){return function(){this.setAttribute(e,t)}}function Uh(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function Xh(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function Gh(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function Zh(e,t){var n=Uo(e);if(arguments.length<2){var o=this.node();return n.local?o.getAttributeNS(n.space,n.local):o.getAttribute(n)}return this.each((t==null?n.local?Wh:Yh:typeof t=="function"?n.local?Gh:Xh:n.local?Uh:jh)(n,t))}function Ac(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function Jh(e){return function(){this.style.removeProperty(e)}}function Qh(e,t,n){return function(){this.style.setProperty(e,t,n)}}function em(e,t,n){return function(){var o=t.apply(this,arguments);o==null?this.style.removeProperty(e):this.style.setProperty(e,o,n)}}function tm(e,t,n){return arguments.length>1?this.each((t==null?Jh:typeof t=="function"?em:Qh)(e,t,n??"")):wn(this.node(),e)}function wn(e,t){return e.style.getPropertyValue(t)||Ac(e).getComputedStyle(e,null).getPropertyValue(t)}function nm(e){return function(){delete this[e]}}function om(e,t){return function(){this[e]=t}}function rm(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function im(e,t){return arguments.length>1?this.each((t==null?nm:typeof t=="function"?rm:om)(e,t)):this.node()[e]}function Mc(e){return e.trim().split(/^|\s+/)}function ma(e){return e.classList||new Ic(e)}function Ic(e){this._node=e,this._names=Mc(e.getAttribute("class")||"")}Ic.prototype={add:function(e){var t=this._names.indexOf(e);t<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function Tc(e,t){for(var n=ma(e),o=-1,r=t.length;++o<r;)n.add(t[o])}function Dc(e,t){for(var n=ma(e),o=-1,r=t.length;++o<r;)n.remove(t[o])}function sm(e){return function(){Tc(this,e)}}function am(e){return function(){Dc(this,e)}}function lm(e,t){return function(){(t.apply(this,arguments)?Tc:Dc)(this,e)}}function cm(e,t){var n=Mc(e+"");if(arguments.length<2){for(var o=ma(this.node()),r=-1,i=n.length;++r<i;)if(!o.contains(n[r]))return!1;return!0}return this.each((typeof t=="function"?lm:t?sm:am)(n,t))}function um(){this.textContent=""}function dm(e){return function(){this.textContent=e}}function fm(e){return function(){var t=e.apply(this,arguments);this.textContent=t??""}}function pm(e){return arguments.length?this.each(e==null?um:(typeof e=="function"?fm:dm)(e)):this.node().textContent}function hm(){this.innerHTML=""}function mm(e){return function(){this.innerHTML=e}}function gm(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??""}}function ym(e){return arguments.length?this.each(e==null?hm:(typeof e=="function"?gm:mm)(e)):this.node().innerHTML}function bm(){this.nextSibling&&this.parentNode.appendChild(this)}function wm(){return this.each(bm)}function xm(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function vm(){return this.each(xm)}function km(e){var t=typeof e=="function"?e:_c(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function Sm(){return null}function Nm(e,t){var n=typeof e=="function"?e:_c(e),o=t==null?Sm:typeof t=="function"?t:ki(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),o.apply(this,arguments)||null)})}function _m(){var e=this.parentNode;e&&e.removeChild(this)}function Em(){return this.each(_m)}function Cm(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Am(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Mm(e){return this.select(e?Am:Cm)}function Im(e){return arguments.length?this.property("__data__",e):this.node().__data__}function Tm(e){return function(t){e.call(this,t,this.__data__)}}function Dm(e){return e.trim().split(/^|\s+/).map(function(t){var n="",o=t.indexOf(".");return o>=0&&(n=t.slice(o+1),t=t.slice(0,o)),{type:t,name:n}})}function Om(e){return function(){var t=this.__on;if(t){for(var n=0,o=-1,r=t.length,i;n<r;++n)i=t[n],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):t[++o]=i;++o?t.length=o:delete this.__on}}}function Pm(e,t,n){return function(){var o=this.__on,r,i=Tm(t);if(o){for(var s=0,a=o.length;s<a;++s)if((r=o[s]).type===e.type&&r.name===e.name){this.removeEventListener(r.type,r.listener,r.options),this.addEventListener(r.type,r.listener=i,r.options=n),r.value=t;return}}this.addEventListener(e.type,i,n),r={type:e.type,name:e.name,value:t,listener:i,options:n},o?o.push(r):this.__on=[r]}}function $m(e,t,n){var o=Dm(e+""),r,i=o.length,s;if(arguments.length<2){var a=this.node().__on;if(a){for(var l=0,c=a.length,d;l<c;++l)for(r=0,d=a[l];r<i;++r)if((s=o[r]).type===d.type&&s.name===d.name)return d.value}return}for(a=t?Pm:Om,r=0;r<i;++r)this.each(a(o[r],t,n));return this}function Oc(e,t,n){var o=Ac(e),r=o.CustomEvent;typeof r=="function"?r=new r(t,n):(r=o.document.createEvent("Event"),n?(r.initEvent(t,n.bubbles,n.cancelable),r.detail=n.detail):r.initEvent(t,!1,!1)),e.dispatchEvent(r)}function Lm(e,t){return function(){return Oc(this,e,t)}}function Rm(e,t){return function(){return Oc(this,e,t.apply(this,arguments))}}function zm(e,t){return this.each((typeof t=="function"?Rm:Lm)(e,t))}function*Hm(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,i=o.length,s;r<i;++r)(s=o[r])&&(yield s)}var Pc=[null];function Ge(e,t){this._groups=e,this._parents=t}function xn(){return new Ge([[document.documentElement]],Pc)}function Bm(){return this}Ge.prototype=xn.prototype={constructor:Ge,select:fh,selectAll:gh,selectChild:xh,selectChildren:Nh,filter:_h,data:Th,enter:Eh,exit:Oh,join:Ph,merge:$h,selection:Bm,order:Lh,sort:Rh,call:Hh,nodes:Bh,node:Vh,size:Fh,empty:Kh,each:qh,attr:Zh,style:tm,property:im,classed:cm,text:pm,html:ym,raise:wm,lower:vm,append:km,insert:Nm,remove:Em,clone:Mm,datum:Im,on:$m,dispatch:zm,[Symbol.iterator]:Hm};function Re(e){return typeof e=="string"?new Ge([[document.querySelector(e)]],[document.documentElement]):new Ge([[e]],Pc)}var Vm=0;function Fm(){return new fa}function fa(){this._="@"+(++Vm).toString(36)}fa.prototype=Fm.prototype={constructor:fa,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function Km(e){let t;for(;t=e.sourceEvent;)e=t;return e}function qe(e,t){if(e=Km(e),t===void 0&&(t=e.currentTarget),t){var n=t.ownerSVGElement||t;if(n.createSVGPoint){var o=n.createSVGPoint();return o.x=e.clientX,o.y=e.clientY,o=o.matrixTransform(t.getScreenCTM().inverse()),[o.x,o.y]}if(t.getBoundingClientRect){var r=t.getBoundingClientRect();return[e.clientX-r.left-t.clientLeft,e.clientY-r.top-t.clientTop]}}return[e.pageX,e.pageY]}var qm={passive:!1},Xo={capture:!0,passive:!1};function ga(e){e.stopImmediatePropagation()}function Xn(e){e.preventDefault(),e.stopImmediatePropagation()}function ba(e){var t=e.document.documentElement,n=Re(e).on("dragstart.drag",Xn,Xo);"onselectstart"in t?n.on("selectstart.drag",Xn,Xo):(t.__noselect=t.style.MozUserSelect,t.style.MozUserSelect="none")}function wa(e,t){var n=e.document.documentElement,o=Re(e).on("dragstart.drag",null);t&&(o.on("click.drag",Xn,Xo),setTimeout(function(){o.on("click.drag",null)},0)),"onselectstart"in n?o.on("selectstart.drag",null):(n.style.MozUserSelect=n.__noselect,delete n.__noselect)}var Si=e=>()=>e;function ya(e,{sourceEvent:t,subject:n,target:o,identifier:r,active:i,x:s,y:a,dx:l,dy:c,dispatch:d}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},subject:{value:n,enumerable:!0,configurable:!0},target:{value:o,enumerable:!0,configurable:!0},identifier:{value:r,enumerable:!0,configurable:!0},active:{value:i,enumerable:!0,configurable:!0},x:{value:s,enumerable:!0,configurable:!0},y:{value:a,enumerable:!0,configurable:!0},dx:{value:l,enumerable:!0,configurable:!0},dy:{value:c,enumerable:!0,configurable:!0},_:{value:d}})}ya.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function Ym(e){return!e.ctrlKey&&!e.button}function Wm(){return this.parentNode}function jm(e,t){return t??{x:e.x,y:e.y}}function Um(){return navigator.maxTouchPoints||"ontouchstart"in this}function xa(){var e=Ym,t=Wm,n=jm,o=Um,r={},i=bn("start","drag","end"),s=0,a,l,c,d,f=0;function u(v){v.on("mousedown.drag",m).filter(o).on("touchstart.drag",w).on("touchmove.drag",x,qm).on("touchend.drag touchcancel.drag",S).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function m(v,_){if(!(d||!e.call(this,v,_))){var N=y(this,t.call(this,v,_),v,_,"mouse");N&&(Re(v.view).on("mousemove.drag",b,Xo).on("mouseup.drag",g,Xo),ba(v.view),ga(v),c=!1,a=v.clientX,l=v.clientY,N("start",v))}}function b(v){if(Xn(v),!c){var _=v.clientX-a,N=v.clientY-l;c=_*_+N*N>f}r.mouse("drag",v)}function g(v){Re(v.view).on("mousemove.drag mouseup.drag",null),wa(v.view,c),Xn(v),r.mouse("end",v)}function w(v,_){if(e.call(this,v,_)){var N=v.changedTouches,A=t.call(this,v,_),E=N.length,T,Y;for(T=0;T<E;++T)(Y=y(this,A,v,_,N[T].identifier,N[T]))&&(ga(v),Y("start",v,N[T]))}}function x(v){var _=v.changedTouches,N=_.length,A,E;for(A=0;A<N;++A)(E=r[_[A].identifier])&&(Xn(v),E("drag",v,_[A]))}function S(v){var _=v.changedTouches,N=_.length,A,E;for(d&&clearTimeout(d),d=setTimeout(function(){d=null},500),A=0;A<N;++A)(E=r[_[A].identifier])&&(ga(v),E("end",v,_[A]))}function y(v,_,N,A,E,T){var Y=i.copy(),R=qe(T||N,_),H,B,k;if((k=n.call(v,new ya("beforestart",{sourceEvent:N,target:u,identifier:E,active:s,x:R[0],y:R[1],dx:0,dy:0,dispatch:Y}),A))!=null)return H=k.x-R[0]||0,B=k.y-R[1]||0,function I(C,D,L){var P=R,F;switch(C){case"start":r[E]=I,F=s++;break;case"end":delete r[E],--s;case"drag":R=qe(L||D,_),F=s;break}Y.call(C,v,new ya(C,{sourceEvent:D,subject:k,target:u,identifier:E,active:F,x:R[0]+H,y:R[1]+B,dx:R[0]-P[0],dy:R[1]-P[1],dispatch:Y}),A)}}return u.filter=function(v){return arguments.length?(e=typeof v=="function"?v:Si(!!v),u):e},u.container=function(v){return arguments.length?(t=typeof v=="function"?v:Si(v),u):t},u.subject=function(v){return arguments.length?(n=typeof v=="function"?v:Si(v),u):n},u.touchable=function(v){return arguments.length?(o=typeof v=="function"?v:Si(!!v),u):o},u.on=function(){var v=i.on.apply(i,arguments);return v===i?u:v},u.clickDistance=function(v){return arguments.length?(f=(v=+v)*v,u):Math.sqrt(f)},u}function Qn(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function Jo(e,t){var n=Object.create(e.prototype);for(var o in t)n[o]=t[o];return n}function nn(){}var Nn=.7,Jn=1/Nn,Gn="\\s*([+-]?\\d+)\\s*",Go="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Tt="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",Xm=/^#([0-9a-f]{3,8})$/,Gm=new RegExp(`^rgb\\(${Gn},${Gn},${Gn}\\)$`),Zm=new RegExp(`^rgb\\(${Tt},${Tt},${Tt}\\)$`),Jm=new RegExp(`^rgba\\(${Gn},${Gn},${Gn},${Go}\\)$`),Qm=new RegExp(`^rgba\\(${Tt},${Tt},${Tt},${Go}\\)$`),eg=new RegExp(`^hsl\\(${Go},${Tt},${Tt}\\)$`),tg=new RegExp(`^hsla\\(${Go},${Tt},${Tt},${Go}\\)$`),$c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Qn(nn,Ft,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Lc,formatHex:Lc,formatHex8:ng,formatHsl:og,formatRgb:Rc,toString:Rc});function Lc(){return this.rgb().formatHex()}function ng(){return this.rgb().formatHex8()}function og(){return Wc(this).formatHsl()}function Rc(){return this.rgb().formatRgb()}function Ft(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=Xm.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?zc(t):n===3?new Pe(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?Ni(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?Ni(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=Gm.exec(e))?new Pe(t[1],t[2],t[3],1):(t=Zm.exec(e))?new Pe(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=Jm.exec(e))?Ni(t[1],t[2],t[3],t[4]):(t=Qm.exec(e))?Ni(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=eg.exec(e))?Vc(t[1],t[2]/100,t[3]/100,1):(t=tg.exec(e))?Vc(t[1],t[2]/100,t[3]/100,t[4]):$c.hasOwnProperty(e)?zc($c[e]):e==="transparent"?new Pe(NaN,NaN,NaN,0):null}function zc(e){return new Pe(e>>16&255,e>>8&255,e&255,1)}function Ni(e,t,n,o){return o<=0&&(e=t=n=NaN),new Pe(e,t,n,o)}function Ea(e){return e instanceof nn||(e=Ft(e)),e?(e=e.rgb(),new Pe(e.r,e.g,e.b,e.opacity)):new Pe}function Qo(e,t,n,o){return arguments.length===1?Ea(e):new Pe(e,t,n,o??1)}function Pe(e,t,n,o){this.r=+e,this.g=+t,this.b=+n,this.opacity=+o}Qn(Pe,Qo,Jo(nn,{brighter(e){return e=e==null?Jn:Math.pow(Jn,e),new Pe(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?Nn:Math.pow(Nn,e),new Pe(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new Pe(kn(this.r),kn(this.g),kn(this.b),Ei(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Hc,formatHex:Hc,formatHex8:rg,formatRgb:Bc,toString:Bc}));function Hc(){return`#${vn(this.r)}${vn(this.g)}${vn(this.b)}`}function rg(){return`#${vn(this.r)}${vn(this.g)}${vn(this.b)}${vn((isNaN(this.opacity)?1:this.opacity)*255)}`}function Bc(){let e=Ei(this.opacity);return`${e===1?"rgb(":"rgba("}${kn(this.r)}, ${kn(this.g)}, ${kn(this.b)}${e===1?")":`, ${e})`}`}function Ei(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function kn(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function vn(e){return e=kn(e),(e<16?"0":"")+e.toString(16)}function Vc(e,t,n,o){return o<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new gt(e,t,n,o)}function Wc(e){if(e instanceof gt)return new gt(e.h,e.s,e.l,e.opacity);if(e instanceof nn||(e=Ft(e)),!e)return new gt;if(e instanceof gt)return e;e=e.rgb();var t=e.r/255,n=e.g/255,o=e.b/255,r=Math.min(t,n,o),i=Math.max(t,n,o),s=NaN,a=i-r,l=(i+r)/2;return a?(t===i?s=(n-o)/a+(n<o)*6:n===i?s=(o-t)/a+2:s=(t-n)/a+4,a/=l<.5?i+r:2-i-r,s*=60):a=l>0&&l<1?0:s,new gt(s,a,l,e.opacity)}function Ai(e,t,n,o){return arguments.length===1?Wc(e):new gt(e,t,n,o??1)}function gt(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}Qn(gt,Ai,Jo(nn,{brighter(e){return e=e==null?Jn:Math.pow(Jn,e),new gt(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Nn:Math.pow(Nn,e),new gt(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,o=n+(n<.5?n:1-n)*t,r=2*n-o;return new Pe(va(e>=240?e-240:e+120,r,o),va(e,r,o),va(e<120?e+240:e-120,r,o),this.opacity)},clamp(){return new gt(Fc(this.h),_i(this.s),_i(this.l),Ei(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=Ei(this.opacity);return`${e===1?"hsl(":"hsla("}${Fc(this.h)}, ${_i(this.s)*100}%, ${_i(this.l)*100}%${e===1?")":`, ${e})`}`}}));function Fc(e){return e=(e||0)%360,e<0?e+360:e}function _i(e){return Math.max(0,Math.min(1,e||0))}function va(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}var jc=Math.PI/180,Uc=180/Math.PI,Ci=18,Xc=.96422,Gc=1,Zc=.82521,Jc=4/29,Zn=6/29,Qc=3*Zn*Zn,ig=Zn*Zn*Zn;function eu(e){if(e instanceof Dt)return new Dt(e.l,e.a,e.b,e.opacity);if(e instanceof Vt)return nu(e);e instanceof Pe||(e=Ea(e));var t=_a(e.r),n=_a(e.g),o=_a(e.b),r=ka((.2225045*t+.7168786*n+.0606169*o)/Gc),i,s;return t===n&&n===o?i=s=r:(i=ka((.4360747*t+.3850649*n+.1430804*o)/Xc),s=ka((.0139322*t+.0971045*n+.7141733*o)/Zc)),new Dt(116*r-16,500*(i-r),200*(r-s),e.opacity)}function tu(e,t,n,o){return arguments.length===1?eu(e):new Dt(e,t,n,o??1)}function Dt(e,t,n,o){this.l=+e,this.a=+t,this.b=+n,this.opacity=+o}Qn(Dt,tu,Jo(nn,{brighter(e){return new Dt(this.l+Ci*(e??1),this.a,this.b,this.opacity)},darker(e){return new Dt(this.l-Ci*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=Xc*Sa(t),e=Gc*Sa(e),n=Zc*Sa(n),new Pe(Na(3.1338561*t-1.6168667*e-.4906146*n),Na(-.9787684*t+1.9161415*e+.033454*n),Na(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function ka(e){return e>ig?Math.pow(e,1/3):e/Qc+Jc}function Sa(e){return e>Zn?e*e*e:Qc*(e-Jc)}function Na(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function _a(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function sg(e){if(e instanceof Vt)return new Vt(e.h,e.c,e.l,e.opacity);if(e instanceof Dt||(e=eu(e)),e.a===0&&e.b===0)return new Vt(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*Uc;return new Vt(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function Mi(e,t,n,o){return arguments.length===1?sg(e):new Vt(e,t,n,o??1)}function Vt(e,t,n,o){this.h=+e,this.c=+t,this.l=+n,this.opacity=+o}function nu(e){if(isNaN(e.h))return new Dt(e.l,0,0,e.opacity);var t=e.h*jc;return new Dt(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}Qn(Vt,Mi,Jo(nn,{brighter(e){return new Vt(this.h,this.c,this.l+Ci*(e??1),this.opacity)},darker(e){return new Vt(this.h,this.c,this.l-Ci*(e??1),this.opacity)},rgb(){return nu(this).rgb()}}));var ou=-.14861,Ca=1.78277,Aa=-.29227,Ii=-.90649,Zo=1.97294,Kc=Zo*Ii,qc=Zo*Ca,Yc=Ca*Aa-Ii*ou;function ag(e){if(e instanceof Sn)return new Sn(e.h,e.s,e.l,e.opacity);e instanceof Pe||(e=Ea(e));var t=e.r/255,n=e.g/255,o=e.b/255,r=(Yc*o+Kc*t-qc*n)/(Yc+Kc-qc),i=o-r,s=(Zo*(n-r)-Aa*i)/Ii,a=Math.sqrt(s*s+i*i)/(Zo*r*(1-r)),l=a?Math.atan2(s,i)*Uc-120:NaN;return new Sn(l<0?l+360:l,a,r,e.opacity)}function Ti(e,t,n,o){return arguments.length===1?ag(e):new Sn(e,t,n,o??1)}function Sn(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}Qn(Sn,Ti,Jo(nn,{brighter(e){return e=e==null?Jn:Math.pow(Jn,e),new Sn(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Nn:Math.pow(Nn,e),new Sn(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*jc,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),o=Math.cos(e),r=Math.sin(e);return new Pe(255*(t+n*(ou*o+Ca*r)),255*(t+n*(Aa*o+Ii*r)),255*(t+n*(Zo*o)),this.opacity)}}));function su(e,t,n,o,r){var i=e*e,s=i*e;return((1-3*e+3*i-s)*t+(4-6*i+3*s)*n+(1+3*e+3*i-3*s)*o+s*r)/6}function lg(e){var t=e.length-1;return function(n){var o=n<=0?n=0:n>=1?(n=1,t-1):Math.floor(n*t),r=e[o],i=e[o+1],s=o>0?e[o-1]:2*r-i,a=o<t-1?e[o+2]:2*i-r;return su((n-o/t)*t,s,r,i,a)}}function cg(e){var t=e.length;return function(n){var o=Math.floor(((n%=1)<0?++n:n)*t),r=e[(o+t-1)%t],i=e[o%t],s=e[(o+1)%t],a=e[(o+2)%t];return su((n-o/t)*t,r,i,s,a)}}var Oi=e=>()=>e;function au(e,t){return function(n){return e+n*t}}function ug(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(o){return Math.pow(e+o*t,n)}}function Da(e,t){var n=t-e;return n?au(e,n>180||n<-180?n-360*Math.round(n/360):n):Oi(isNaN(e)?t:e)}function dg(e){return(e=+e)==1?Ye:function(t,n){return n-t?ug(t,n,e):Oi(isNaN(t)?n:t)}}function Ye(e,t){var n=t-e;return n?au(e,n):Oi(isNaN(e)?t:e)}var er=(function e(t){var n=dg(t);function o(r,i){var s=n((r=Qo(r)).r,(i=Qo(i)).r),a=n(r.g,i.g),l=n(r.b,i.b),c=Ye(r.opacity,i.opacity);return function(d){return r.r=s(d),r.g=a(d),r.b=l(d),r.opacity=c(d),r+""}}return o.gamma=e,o})(1);function lu(e){return function(t){var n=t.length,o=new Array(n),r=new Array(n),i=new Array(n),s,a;for(s=0;s<n;++s)a=Qo(t[s]),o[s]=a.r||0,r[s]=a.g||0,i[s]=a.b||0;return o=e(o),r=e(r),i=e(i),a.opacity=1,function(l){return a.r=o(l),a.g=r(l),a.b=i(l),a+""}}}var r_=lu(lg),i_=lu(cg);function fg(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,o=t.slice(),r;return function(i){for(r=0;r<n;++r)o[r]=e[r]*(1-i)+t[r]*i;return o}}function pg(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function hg(e,t){var n=t?t.length:0,o=e?Math.min(n,e.length):0,r=new Array(o),i=new Array(n),s;for(s=0;s<o;++s)r[s]=eo(e[s],t[s]);for(;s<n;++s)i[s]=t[s];return function(a){for(s=0;s<o;++s)i[s]=r[s](a);return i}}function mg(e,t){var n=new Date;return e=+e,t=+t,function(o){return n.setTime(e*(1-o)+t*o),n}}function yt(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function gg(e,t){var n={},o={},r;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(r in t)r in e?n[r]=eo(e[r],t[r]):o[r]=t[r];return function(i){for(r in n)o[r]=n[r](i);return o}}var Ia=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Ma=new RegExp(Ia.source,"g");function yg(e){return function(){return e}}function bg(e){return function(t){return e(t)+""}}function Oa(e,t){var n=Ia.lastIndex=Ma.lastIndex=0,o,r,i,s=-1,a=[],l=[];for(e=e+"",t=t+"";(o=Ia.exec(e))&&(r=Ma.exec(t));)(i=r.index)>n&&(i=t.slice(n,i),a[s]?a[s]+=i:a[++s]=i),(o=o[0])===(r=r[0])?a[s]?a[s]+=r:a[++s]=r:(a[++s]=null,l.push({i:s,x:yt(o,r)})),n=Ma.lastIndex;return n<t.length&&(i=t.slice(n),a[s]?a[s]+=i:a[++s]=i),a.length<2?l[0]?bg(l[0].x):yg(t):(t=l.length,function(c){for(var d=0,f;d<t;++d)a[(f=l[d]).i]=f.x(c);return a.join("")})}function eo(e,t){var n=typeof t,o;return t==null||n==="boolean"?Oi(t):(n==="number"?yt:n==="string"?(o=Ft(t))?(t=o,er):Oa:t instanceof Ft?er:t instanceof Date?mg:pg(t)?fg:Array.isArray(t)?hg:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?gg:yt)(e,t)}var ru=180/Math.PI,Ta={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function cu(e,t,n,o,r,i){var s,a,l;return(s=Math.sqrt(e*e+t*t))&&(e/=s,t/=s),(l=e*n+t*o)&&(n-=e*l,o-=t*l),(a=Math.sqrt(n*n+o*o))&&(n/=a,o/=a,l/=a),e*o<t*n&&(e=-e,t=-t,l=-l,s=-s),{translateX:r,translateY:i,rotate:Math.atan2(t,e)*ru,skewX:Math.atan(l)*ru,scaleX:s,scaleY:a}}var Di;function wg(e){let t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?Ta:cu(t.a,t.b,t.c,t.d,t.e,t.f)}function xg(e){return e==null||(Di||(Di=document.createElementNS("http://www.w3.org/2000/svg","g")),Di.setAttribute("transform",e),!(e=Di.transform.baseVal.consolidate()))?Ta:(e=e.matrix,cu(e.a,e.b,e.c,e.d,e.e,e.f))}function uu(e,t,n,o){function r(c){return c.length?c.pop()+" ":""}function i(c,d,f,u,m,b){if(c!==f||d!==u){var g=m.push("translate(",null,t,null,n);b.push({i:g-4,x:yt(c,f)},{i:g-2,x:yt(d,u)})}else(f||u)&&m.push("translate("+f+t+u+n)}function s(c,d,f,u){c!==d?(c-d>180?d+=360:d-c>180&&(c+=360),u.push({i:f.push(r(f)+"rotate(",null,o)-2,x:yt(c,d)})):d&&f.push(r(f)+"rotate("+d+o)}function a(c,d,f,u){c!==d?u.push({i:f.push(r(f)+"skewX(",null,o)-2,x:yt(c,d)}):d&&f.push(r(f)+"skewX("+d+o)}function l(c,d,f,u,m,b){if(c!==f||d!==u){var g=m.push(r(m)+"scale(",null,",",null,")");b.push({i:g-4,x:yt(c,f)},{i:g-2,x:yt(d,u)})}else(f!==1||u!==1)&&m.push(r(m)+"scale("+f+","+u+")")}return function(c,d){var f=[],u=[];return c=e(c),d=e(d),i(c.translateX,c.translateY,d.translateX,d.translateY,f,u),s(c.rotate,d.rotate,f,u),a(c.skewX,d.skewX,f,u),l(c.scaleX,c.scaleY,d.scaleX,d.scaleY,f,u),c=d=null,function(m){for(var b=-1,g=u.length,w;++b<g;)f[(w=u[b]).i]=w.x(m);return f.join("")}}}var du=uu(wg,"px, ","px)","deg)"),fu=uu(xg,", ",")",")"),vg=1e-12;function iu(e){return((e=Math.exp(e))+1/e)/2}function kg(e){return((e=Math.exp(e))-1/e)/2}function Sg(e){return((e=Math.exp(2*e))-1)/(e+1)}var to=(function e(t,n,o){function r(i,s){var a=i[0],l=i[1],c=i[2],d=s[0],f=s[1],u=s[2],m=d-a,b=f-l,g=m*m+b*b,w,x;if(g<vg)x=Math.log(u/c)/t,w=function(A){return[a+A*m,l+A*b,c*Math.exp(t*A*x)]};else{var S=Math.sqrt(g),y=(u*u-c*c+o*g)/(2*c*n*S),v=(u*u-c*c-o*g)/(2*u*n*S),_=Math.log(Math.sqrt(y*y+1)-y),N=Math.log(Math.sqrt(v*v+1)-v);x=(N-_)/t,w=function(A){var E=A*x,T=iu(_),Y=c/(n*S)*(T*Sg(t*E+_)-kg(_));return[a+Y*m,l+Y*b,c*T/iu(t*E+_)]}}return w.duration=Math.abs(x)*1e3*t/Math.SQRT2,w}return r.rho=function(i){var s=Math.max(.001,+i),a=s*s,l=a*a;return e(s,a,l)},r})(Math.SQRT2,2,4);function pu(e){return function(t,n){var o=e((t=Ai(t)).h,(n=Ai(n)).h),r=Ye(t.s,n.s),i=Ye(t.l,n.l),s=Ye(t.opacity,n.opacity);return function(a){return t.h=o(a),t.s=r(a),t.l=i(a),t.opacity=s(a),t+""}}}var s_=pu(Da),a_=pu(Ye);function hu(e){return function(t,n){var o=e((t=Mi(t)).h,(n=Mi(n)).h),r=Ye(t.c,n.c),i=Ye(t.l,n.l),s=Ye(t.opacity,n.opacity);return function(a){return t.h=o(a),t.c=r(a),t.l=i(a),t.opacity=s(a),t+""}}}var l_=hu(Da),c_=hu(Ye);function mu(e){return(function t(n){n=+n;function o(r,i){var s=e((r=Ti(r)).h,(i=Ti(i)).h),a=Ye(r.s,i.s),l=Ye(r.l,i.l),c=Ye(r.opacity,i.opacity);return function(d){return r.h=s(d),r.s=a(d),r.l=l(Math.pow(d,n)),r.opacity=c(d),r+""}}return o.gamma=t,o})(1)}var u_=mu(Da),d_=mu(Ye);var no=0,nr=0,tr=0,yu=1e3,Pi,or,$i=0,_n=0,Ri=0,rr=typeof performance=="object"&&performance.now?performance:Date,bu=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function zi(){return _n||(bu(Ng),_n=rr.now()+Ri)}function Ng(){_n=0}function Li(){this._call=this._time=this._next=null}Li.prototype=$a.prototype={constructor:Li,restart:function(e,t,n){if(typeof e!="function")throw new TypeError("callback is not a function");n=(n==null?zi():+n)+(t==null?0:+t),!this._next&&or!==this&&(or?or._next=this:Pi=this,or=this),this._call=e,this._time=n,Pa()},stop:function(){this._call&&(this._call=null,this._time=1/0,Pa())}};function $a(e,t,n){var o=new Li;return o.restart(e,t,n),o}function _g(){zi(),++no;for(var e=Pi,t;e;)(t=_n-e._time)>=0&&e._call.call(void 0,t),e=e._next;--no}function gu(){_n=($i=rr.now())+Ri,no=nr=0;try{_g()}finally{no=0,Cg(),_n=0}}function Eg(){var e=rr.now(),t=e-$i;t>yu&&(Ri-=t,$i=e)}function Cg(){for(var e,t=Pi,n,o=1/0;t;)t._call?(o>t._time&&(o=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:Pi=n);or=e,Pa(o)}function Pa(e){if(!no){nr&&(nr=clearTimeout(nr));var t=e-_n;t>24?(e<1/0&&(nr=setTimeout(gu,Math.ceil(e-rr.now()-Ri)+1)),tr&&(tr=clearInterval(tr))):(tr||($i=rr.now(),tr=setInterval(Eg,yu)),no=1,bu(gu))}}function La(e,t,n){var o=new Li;return t=t==null?0:+t,o.restart(r=>{o.stop(),e(r+t)},t,n),o}function xu(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var Ra=3,h_=(function e(t){t=+t;function n(o){return Math.pow(o,t)}return n.exponent=e,n})(Ra),m_=(function e(t){t=+t;function n(o){return 1-Math.pow(1-o,t)}return n.exponent=e,n})(Ra),g_=(function e(t){t=+t;function n(o){return((o*=2)<=1?Math.pow(o,t):2-Math.pow(2-o,t))/2}return n.exponent=e,n})(Ra),Ag=Math.PI,y_=Ag/2;function Hi(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var wu=4/11,b_=6/11,w_=8/11,x_=3/4,v_=9/11,k_=10/11,S_=15/16,N_=21/22,__=63/64,E_=1/wu/wu;var za=1.70158,C_=(function e(t){t=+t;function n(o){return(o=+o)*o*(t*(o-1)+o)}return n.overshoot=e,n})(za),A_=(function e(t){t=+t;function n(o){return--o*o*((o+1)*t+o)+1}return n.overshoot=e,n})(za),M_=(function e(t){t=+t;function n(o){return((o*=2)<1?o*o*((t+1)*o-t):(o-=2)*o*((t+1)*o+t)+2)/2}return n.overshoot=e,n})(za),oo=2*Math.PI,Ha=1,Ba=.3,I_=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=oo);function r(i){return t*Hi(- --i)*Math.sin((o-i)/n)}return r.amplitude=function(i){return e(i,n*oo)},r.period=function(i){return e(t,i)},r})(Ha,Ba),T_=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=oo);function r(i){return 1-t*Hi(i=+i)*Math.sin((i+o)/n)}return r.amplitude=function(i){return e(i,n*oo)},r.period=function(i){return e(t,i)},r})(Ha,Ba),D_=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=oo);function r(i){return((i=i*2-1)<0?t*Hi(-i)*Math.sin((o-i)/n):2-t*Hi(i)*Math.sin((o+i)/n))/2}return r.amplitude=function(i){return e(i,n*oo)},r.period=function(i){return e(t,i)},r})(Ha,Ba);var Mg=bn("start","end","cancel","interrupt"),Ig=[],Su=0,vu=1,Va=2,Bi=3,ku=4,Fa=5,Vi=6;function Fi(e,t,n,o,r,i){var s=e.__transition;if(!s)e.__transition={};else if(n in s)return;Tg(e,n,{name:t,index:o,group:r,on:Mg,tween:Ig,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:Su})}function Ka(e,t){var n=bt(e,t);if(n.state>Su)throw new Error("too late; already scheduled");return n}function Ot(e,t){var n=bt(e,t);if(n.state>Bi)throw new Error("too late; already running");return n}function bt(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw new Error("transition not found");return n}function Tg(e,t,n){var o=e.__transition,r;o[t]=n,n.timer=$a(i,0,n.time);function i(c){n.state=vu,n.timer.restart(s,n.delay,n.time),n.delay<=c&&s(c-n.delay)}function s(c){var d,f,u,m;if(n.state!==vu)return l();for(d in o)if(m=o[d],m.name===n.name){if(m.state===Bi)return La(s);m.state===ku?(m.state=Vi,m.timer.stop(),m.on.call("interrupt",e,e.__data__,m.index,m.group),delete o[d]):+d<t&&(m.state=Vi,m.timer.stop(),m.on.call("cancel",e,e.__data__,m.index,m.group),delete o[d])}if(La(function(){n.state===Bi&&(n.state=ku,n.timer.restart(a,n.delay,n.time),a(c))}),n.state=Va,n.on.call("start",e,e.__data__,n.index,n.group),n.state===Va){for(n.state=Bi,r=new Array(u=n.tween.length),d=0,f=-1;d<u;++d)(m=n.tween[d].value.call(e,e.__data__,n.index,n.group))&&(r[++f]=m);r.length=f+1}}function a(c){for(var d=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=Fa,1),f=-1,u=r.length;++f<u;)r[f].call(e,d);n.state===Fa&&(n.on.call("end",e,e.__data__,n.index,n.group),l())}function l(){n.state=Vi,n.timer.stop(),delete o[t];for(var c in o)return;delete e.__transition}}function ir(e,t){var n=e.__transition,o,r,i=!0,s;if(n){t=t==null?null:t+"";for(s in n){if((o=n[s]).name!==t){i=!1;continue}r=o.state>Va&&o.state<Fa,o.state=Vi,o.timer.stop(),o.on.call(r?"interrupt":"cancel",e,e.__data__,o.index,o.group),delete n[s]}i&&delete e.__transition}}function Dg(e){return this.each(function(){ir(this,e)})}function Og(e,t){var n,o;return function(){var r=Ot(this,e),i=r.tween;if(i!==n){o=n=i;for(var s=0,a=o.length;s<a;++s)if(o[s].name===t){o=o.slice(),o.splice(s,1);break}}r.tween=o}}function Pg(e,t,n){var o,r;if(typeof n!="function")throw new Error;return function(){var i=Ot(this,e),s=i.tween;if(s!==o){r=(o=s).slice();for(var a={name:t,value:n},l=0,c=r.length;l<c;++l)if(r[l].name===t){r[l]=a;break}l===c&&r.push(a)}i.tween=r}}function $g(e,t){var n=this._id;if(e+="",arguments.length<2){for(var o=bt(this.node(),n).tween,r=0,i=o.length,s;r<i;++r)if((s=o[r]).name===e)return s.value;return null}return this.each((t==null?Og:Pg)(n,e,t))}function qa(e,t,n){var o=e._id;return e.each(function(){var r=Ot(this,o);(r.value||(r.value={}))[t]=n.apply(this,arguments)}),function(r){return bt(r,o).value[t]}}function Nu(e,t){var n;return(typeof t=="number"?yt:t instanceof Ft?er:(n=Ft(t))?(t=n,er):Oa)(e,t)}function Lg(e){return function(){this.removeAttribute(e)}}function Rg(e){return function(){this.removeAttributeNS(e.space,e.local)}}function zg(e,t,n){var o,r=n+"",i;return function(){var s=this.getAttribute(e);return s===r?null:s===o?i:i=t(o=s,n)}}function Hg(e,t,n){var o,r=n+"",i;return function(){var s=this.getAttributeNS(e.space,e.local);return s===r?null:s===o?i:i=t(o=s,n)}}function Bg(e,t,n){var o,r,i;return function(){var s,a=n(this),l;return a==null?void this.removeAttribute(e):(s=this.getAttribute(e),l=a+"",s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a)))}}function Vg(e,t,n){var o,r,i;return function(){var s,a=n(this),l;return a==null?void this.removeAttributeNS(e.space,e.local):(s=this.getAttributeNS(e.space,e.local),l=a+"",s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a)))}}function Fg(e,t){var n=Uo(e),o=n==="transform"?fu:Nu;return this.attrTween(e,typeof t=="function"?(n.local?Vg:Bg)(n,o,qa(this,"attr."+e,t)):t==null?(n.local?Rg:Lg)(n):(n.local?Hg:zg)(n,o,t))}function Kg(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function qg(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function Yg(e,t){var n,o;function r(){var i=t.apply(this,arguments);return i!==o&&(n=(o=i)&&qg(e,i)),n}return r._value=t,r}function Wg(e,t){var n,o;function r(){var i=t.apply(this,arguments);return i!==o&&(n=(o=i)&&Kg(e,i)),n}return r._value=t,r}function jg(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!="function")throw new Error;var o=Uo(e);return this.tween(n,(o.local?Yg:Wg)(o,t))}function Ug(e,t){return function(){Ka(this,e).delay=+t.apply(this,arguments)}}function Xg(e,t){return t=+t,function(){Ka(this,e).delay=t}}function Gg(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?Ug:Xg)(t,e)):bt(this.node(),t).delay}function Zg(e,t){return function(){Ot(this,e).duration=+t.apply(this,arguments)}}function Jg(e,t){return t=+t,function(){Ot(this,e).duration=t}}function Qg(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?Zg:Jg)(t,e)):bt(this.node(),t).duration}function ey(e,t){if(typeof t!="function")throw new Error;return function(){Ot(this,e).ease=t}}function ty(e){var t=this._id;return arguments.length?this.each(ey(t,e)):bt(this.node(),t).ease}function ny(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!="function")throw new Error;Ot(this,e).ease=n}}function oy(e){if(typeof e!="function")throw new Error;return this.each(ny(this._id,e))}function ry(e){typeof e!="function"&&(e=ha(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=[],l,c=0;c<s;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&a.push(l);return new qt(o,this._parents,this._name,this._id)}function iy(e){if(e._id!==this._id)throw new Error;for(var t=this._groups,n=e._groups,o=t.length,r=n.length,i=Math.min(o,r),s=new Array(o),a=0;a<i;++a)for(var l=t[a],c=n[a],d=l.length,f=s[a]=new Array(d),u,m=0;m<d;++m)(u=l[m]||c[m])&&(f[m]=u);for(;a<o;++a)s[a]=t[a];return new qt(s,this._parents,this._name,this._id)}function sy(e){return(e+"").trim().split(/^|\s+/).every(function(t){var n=t.indexOf(".");return n>=0&&(t=t.slice(0,n)),!t||t==="start"})}function ay(e,t,n){var o,r,i=sy(t)?Ka:Ot;return function(){var s=i(this,e),a=s.on;a!==o&&(r=(o=a).copy()).on(t,n),s.on=r}}function ly(e,t){var n=this._id;return arguments.length<2?bt(this.node(),n).on.on(e):this.each(ay(n,e,t))}function cy(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function uy(){return this.on("end.remove",cy(this._id))}function dy(e){var t=this._name,n=this._id;typeof e!="function"&&(e=ki(e));for(var o=this._groups,r=o.length,i=new Array(r),s=0;s<r;++s)for(var a=o[s],l=a.length,c=i[s]=new Array(l),d,f,u=0;u<l;++u)(d=a[u])&&(f=e.call(d,d.__data__,u,a))&&("__data__"in d&&(f.__data__=d.__data__),c[u]=f,Fi(c[u],t,n,u,c,bt(d,n)));return new qt(i,this._parents,t,n)}function fy(e){var t=this._name,n=this._id;typeof e!="function"&&(e=pa(e));for(var o=this._groups,r=o.length,i=[],s=[],a=0;a<r;++a)for(var l=o[a],c=l.length,d,f=0;f<c;++f)if(d=l[f]){for(var u=e.call(d,d.__data__,f,l),m,b=bt(d,n),g=0,w=u.length;g<w;++g)(m=u[g])&&Fi(m,t,n,g,u,b);i.push(u),s.push(d)}return new qt(i,s,t,n)}var py=xn.prototype.constructor;function hy(){return new py(this._groups,this._parents)}function my(e,t){var n,o,r;return function(){var i=wn(this,e),s=(this.style.removeProperty(e),wn(this,e));return i===s?null:i===n&&s===o?r:r=t(n=i,o=s)}}function _u(e){return function(){this.style.removeProperty(e)}}function gy(e,t,n){var o,r=n+"",i;return function(){var s=wn(this,e);return s===r?null:s===o?i:i=t(o=s,n)}}function yy(e,t,n){var o,r,i;return function(){var s=wn(this,e),a=n(this),l=a+"";return a==null&&(l=a=(this.style.removeProperty(e),wn(this,e))),s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a))}}function by(e,t){var n,o,r,i="style."+t,s="end."+i,a;return function(){var l=Ot(this,e),c=l.on,d=l.value[i]==null?a||(a=_u(t)):void 0;(c!==n||r!==d)&&(o=(n=c).copy()).on(s,r=d),l.on=o}}function wy(e,t,n){var o=(e+="")=="transform"?du:Nu;return t==null?this.styleTween(e,my(e,o)).on("end.style."+e,_u(e)):typeof t=="function"?this.styleTween(e,yy(e,o,qa(this,"style."+e,t))).each(by(this._id,e)):this.styleTween(e,gy(e,o,t),n).on("end.style."+e,null)}function xy(e,t,n){return function(o){this.style.setProperty(e,t.call(this,o),n)}}function vy(e,t,n){var o,r;function i(){var s=t.apply(this,arguments);return s!==r&&(o=(r=s)&&xy(e,s,n)),o}return i._value=t,i}function ky(e,t,n){var o="style."+(e+="");if(arguments.length<2)return(o=this.tween(o))&&o._value;if(t==null)return this.tween(o,null);if(typeof t!="function")throw new Error;return this.tween(o,vy(e,t,n??""))}function Sy(e){return function(){this.textContent=e}}function Ny(e){return function(){var t=e(this);this.textContent=t??""}}function _y(e){return this.tween("text",typeof e=="function"?Ny(qa(this,"text",e)):Sy(e==null?"":e+""))}function Ey(e){return function(t){this.textContent=e.call(this,t)}}function Cy(e){var t,n;function o(){var r=e.apply(this,arguments);return r!==n&&(t=(n=r)&&Ey(r)),t}return o._value=e,o}function Ay(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;return this.tween(t,Cy(e))}function My(){for(var e=this._name,t=this._id,n=Eu(),o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,l,c=0;c<a;++c)if(l=s[c]){var d=bt(l,t);Fi(l,e,n,c,s,{time:d.time+d.delay+d.duration,delay:0,duration:d.duration,ease:d.ease})}return new qt(o,this._parents,e,n)}function Iy(){var e,t,n=this,o=n._id,r=n.size();return new Promise(function(i,s){var a={value:s},l={value:function(){--r===0&&i()}};n.each(function(){var c=Ot(this,o),d=c.on;d!==e&&(t=(e=d).copy(),t._.cancel.push(a),t._.interrupt.push(a),t._.end.push(l)),c.on=t}),r===0&&i()})}var Ty=0;function qt(e,t,n,o){this._groups=e,this._parents=t,this._name=n,this._id=o}function Dy(e){return xn().transition(e)}function Eu(){return++Ty}var Kt=xn.prototype;qt.prototype=Dy.prototype={constructor:qt,select:dy,selectAll:fy,selectChild:Kt.selectChild,selectChildren:Kt.selectChildren,filter:ry,merge:iy,selection:hy,transition:My,call:Kt.call,nodes:Kt.nodes,node:Kt.node,size:Kt.size,empty:Kt.empty,each:Kt.each,on:ly,attr:Fg,attrTween:jg,style:wy,styleTween:ky,text:_y,textTween:Ay,remove:uy,tween:$g,delay:Gg,duration:Qg,ease:ty,easeVarying:oy,end:Iy,[Symbol.iterator]:Kt[Symbol.iterator]};var Oy={time:null,delay:0,duration:250,ease:xu};function Py(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw new Error(`transition ${t} not found`);return n}function $y(e){var t,n;e instanceof qt?(t=e._id,e=e._name):(t=Eu(),(n=Oy).time=zi(),e=e==null?null:e+"");for(var o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,l,c=0;c<a;++c)(l=s[c])&&Fi(l,e,t,c,s,n||Py(l,t));return new qt(o,this._parents,e,t)}xn.prototype.interrupt=Dg;xn.prototype.transition=$y;var Ki=e=>()=>e;function Ly(e,{sourceEvent:t,target:n,transform:o,dispatch:r}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},transform:{value:o,enumerable:!0,configurable:!0},_:{value:r}})}function Yt(e,t,n){this.k=e,this.x=t,this.y=n}Yt.prototype={constructor:Yt,scale:function(e){return e===1?this:new Yt(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new Yt(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var ar=new Yt(1,0,0);Wa.prototype=Yt.prototype;function Wa(e){for(;!e.__zoom;)if(!(e=e.parentNode))return ar;return e.__zoom}function Ya(e){e.stopImmediatePropagation()}function sr(e){e.preventDefault(),e.stopImmediatePropagation()}function Ry(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function zy(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function Cu(){return this.__zoom||ar}function Hy(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function By(){return navigator.maxTouchPoints||"ontouchstart"in this}function Vy(e,t,n){var o=e.invertX(t[0][0])-n[0][0],r=e.invertX(t[1][0])-n[1][0],i=e.invertY(t[0][1])-n[0][1],s=e.invertY(t[1][1])-n[1][1];return e.translate(r>o?(o+r)/2:Math.min(0,o)||Math.max(0,r),s>i?(i+s)/2:Math.min(0,i)||Math.max(0,s))}function ja(){var e=Ry,t=zy,n=Vy,o=Hy,r=By,i=[0,1/0],s=[[-1/0,-1/0],[1/0,1/0]],a=250,l=to,c=bn("start","zoom","end"),d,f,u,m=500,b=150,g=0,w=10;function x(k){k.property("__zoom",Cu).on("wheel.zoom",E,{passive:!1}).on("mousedown.zoom",T).on("dblclick.zoom",Y).filter(r).on("touchstart.zoom",R).on("touchmove.zoom",H).on("touchend.zoom touchcancel.zoom",B).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}x.transform=function(k,I,C,D){var L=k.selection?k.selection():k;L.property("__zoom",Cu),k!==L?_(k,I,C,D):L.interrupt().each(function(){N(this,arguments).event(D).start().zoom(null,typeof I=="function"?I.apply(this,arguments):I).end()})},x.scaleBy=function(k,I,C,D){x.scaleTo(k,function(){var L=this.__zoom.k,P=typeof I=="function"?I.apply(this,arguments):I;return L*P},C,D)},x.scaleTo=function(k,I,C,D){x.transform(k,function(){var L=t.apply(this,arguments),P=this.__zoom,F=C==null?v(L):typeof C=="function"?C.apply(this,arguments):C,q=P.invert(F),W=typeof I=="function"?I.apply(this,arguments):I;return n(y(S(P,W),F,q),L,s)},C,D)},x.translateBy=function(k,I,C,D){x.transform(k,function(){return n(this.__zoom.translate(typeof I=="function"?I.apply(this,arguments):I,typeof C=="function"?C.apply(this,arguments):C),t.apply(this,arguments),s)},null,D)},x.translateTo=function(k,I,C,D,L){x.transform(k,function(){var P=t.apply(this,arguments),F=this.__zoom,q=D==null?v(P):typeof D=="function"?D.apply(this,arguments):D;return n(ar.translate(q[0],q[1]).scale(F.k).translate(typeof I=="function"?-I.apply(this,arguments):-I,typeof C=="function"?-C.apply(this,arguments):-C),P,s)},D,L)};function S(k,I){return I=Math.max(i[0],Math.min(i[1],I)),I===k.k?k:new Yt(I,k.x,k.y)}function y(k,I,C){var D=I[0]-C[0]*k.k,L=I[1]-C[1]*k.k;return D===k.x&&L===k.y?k:new Yt(k.k,D,L)}function v(k){return[(+k[0][0]+ +k[1][0])/2,(+k[0][1]+ +k[1][1])/2]}function _(k,I,C,D){k.on("start.zoom",function(){N(this,arguments).event(D).start()}).on("interrupt.zoom end.zoom",function(){N(this,arguments).event(D).end()}).tween("zoom",function(){var L=this,P=arguments,F=N(L,P).event(D),q=t.apply(L,P),W=C==null?v(q):typeof C=="function"?C.apply(L,P):C,te=Math.max(q[1][0]-q[0][0],q[1][1]-q[0][1]),X=L.__zoom,se=typeof I=="function"?I.apply(L,P):I,ce=l(X.invert(W).concat(te/X.k),se.invert(W).concat(te/se.k));return function(ie){if(ie===1)ie=se;else{var z=ce(ie),Z=te/z[2];ie=new Yt(Z,W[0]-z[0]*Z,W[1]-z[1]*Z)}F.zoom(null,ie)}})}function N(k,I,C){return!C&&k.__zooming||new A(k,I)}function A(k,I){this.that=k,this.args=I,this.active=0,this.sourceEvent=null,this.extent=t.apply(k,I),this.taps=0}A.prototype={event:function(k){return k&&(this.sourceEvent=k),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(k,I){return this.mouse&&k!=="mouse"&&(this.mouse[1]=I.invert(this.mouse[0])),this.touch0&&k!=="touch"&&(this.touch0[1]=I.invert(this.touch0[0])),this.touch1&&k!=="touch"&&(this.touch1[1]=I.invert(this.touch1[0])),this.that.__zoom=I,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(k){var I=Re(this.that).datum();c.call(k,this.that,new Ly(k,{sourceEvent:this.sourceEvent,target:x,transform:this.that.__zoom,dispatch:c}),I)}};function E(k,...I){if(!e.apply(this,arguments))return;var C=N(this,I).event(k),D=this.__zoom,L=Math.max(i[0],Math.min(i[1],D.k*Math.pow(2,o.apply(this,arguments)))),P=qe(k);if(C.wheel)(C.mouse[0][0]!==P[0]||C.mouse[0][1]!==P[1])&&(C.mouse[1]=D.invert(C.mouse[0]=P)),clearTimeout(C.wheel);else{if(D.k===L)return;C.mouse=[P,D.invert(P)],ir(this),C.start()}sr(k),C.wheel=setTimeout(F,b),C.zoom("mouse",n(y(S(D,L),C.mouse[0],C.mouse[1]),C.extent,s));function F(){C.wheel=null,C.end()}}function T(k,...I){if(u||!e.apply(this,arguments))return;var C=k.currentTarget,D=N(this,I,!0).event(k),L=Re(k.view).on("mousemove.zoom",W,!0).on("mouseup.zoom",te,!0),P=qe(k,C),F=k.clientX,q=k.clientY;ba(k.view),Ya(k),D.mouse=[P,this.__zoom.invert(P)],ir(this),D.start();function W(X){if(sr(X),!D.moved){var se=X.clientX-F,ce=X.clientY-q;D.moved=se*se+ce*ce>g}D.event(X).zoom("mouse",n(y(D.that.__zoom,D.mouse[0]=qe(X,C),D.mouse[1]),D.extent,s))}function te(X){L.on("mousemove.zoom mouseup.zoom",null),wa(X.view,D.moved),sr(X),D.event(X).end()}}function Y(k,...I){if(e.apply(this,arguments)){var C=this.__zoom,D=qe(k.changedTouches?k.changedTouches[0]:k,this),L=C.invert(D),P=C.k*(k.shiftKey?.5:2),F=n(y(S(C,P),D,L),t.apply(this,I),s);sr(k),a>0?Re(this).transition().duration(a).call(_,F,D,k):Re(this).call(x.transform,F,D,k)}}function R(k,...I){if(e.apply(this,arguments)){var C=k.touches,D=C.length,L=N(this,I,k.changedTouches.length===D).event(k),P,F,q,W;for(Ya(k),F=0;F<D;++F)q=C[F],W=qe(q,this),W=[W,this.__zoom.invert(W),q.identifier],L.touch0?!L.touch1&&L.touch0[2]!==W[2]&&(L.touch1=W,L.taps=0):(L.touch0=W,P=!0,L.taps=1+!!d);d&&(d=clearTimeout(d)),P&&(L.taps<2&&(f=W[0],d=setTimeout(function(){d=null},m)),ir(this),L.start())}}function H(k,...I){if(this.__zooming){var C=N(this,I).event(k),D=k.changedTouches,L=D.length,P,F,q,W;for(sr(k),P=0;P<L;++P)F=D[P],q=qe(F,this),C.touch0&&C.touch0[2]===F.identifier?C.touch0[0]=q:C.touch1&&C.touch1[2]===F.identifier&&(C.touch1[0]=q);if(F=C.that.__zoom,C.touch1){var te=C.touch0[0],X=C.touch0[1],se=C.touch1[0],ce=C.touch1[1],ie=(ie=se[0]-te[0])*ie+(ie=se[1]-te[1])*ie,z=(z=ce[0]-X[0])*z+(z=ce[1]-X[1])*z;F=S(F,Math.sqrt(ie/z)),q=[(te[0]+se[0])/2,(te[1]+se[1])/2],W=[(X[0]+ce[0])/2,(X[1]+ce[1])/2]}else if(C.touch0)q=C.touch0[0],W=C.touch0[1];else return;C.zoom("touch",n(y(F,q,W),C.extent,s))}}function B(k,...I){if(this.__zooming){var C=N(this,I).event(k),D=k.changedTouches,L=D.length,P,F;for(Ya(k),u&&clearTimeout(u),u=setTimeout(function(){u=null},m),P=0;P<L;++P)F=D[P],C.touch0&&C.touch0[2]===F.identifier?delete C.touch0:C.touch1&&C.touch1[2]===F.identifier&&delete C.touch1;if(C.touch1&&!C.touch0&&(C.touch0=C.touch1,delete C.touch1),C.touch0)C.touch0[1]=this.__zoom.invert(C.touch0[0]);else if(C.end(),C.taps===2&&(F=qe(F,this),Math.hypot(f[0]-F[0],f[1]-F[1])<w)){var q=Re(this).on("dblclick.zoom");q&&q.apply(this,arguments)}}}return x.wheelDelta=function(k){return arguments.length?(o=typeof k=="function"?k:Ki(+k),x):o},x.filter=function(k){return arguments.length?(e=typeof k=="function"?k:Ki(!!k),x):e},x.touchable=function(k){return arguments.length?(r=typeof k=="function"?k:Ki(!!k),x):r},x.extent=function(k){return arguments.length?(t=typeof k=="function"?k:Ki([[+k[0][0],+k[0][1]],[+k[1][0],+k[1][1]]]),x):t},x.scaleExtent=function(k){return arguments.length?(i[0]=+k[0],i[1]=+k[1],x):[i[0],i[1]]},x.translateExtent=function(k){return arguments.length?(s[0][0]=+k[0][0],s[1][0]=+k[1][0],s[0][1]=+k[0][1],s[1][1]=+k[1][1],x):[[s[0][0],s[0][1]],[s[1][0],s[1][1]]]},x.constrain=function(k){return arguments.length?(n=k,x):n},x.duration=function(k){return arguments.length?(a=+k,x):a},x.interpolate=function(k){return arguments.length?(l=k,x):l},x.on=function(){var k=c.on.apply(c,arguments);return k===c?x:k},x.clickDistance=function(k){return arguments.length?(g=(k=+k)*k,x):Math.sqrt(g)},x.tapDistance=function(k){return arguments.length?(w=+k,x):w},x}var Ze={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:t,sourceHandle:n,targetHandle:o})=>`Couldn't create edge for ${e} handle id: "${e==="source"?n:o}", edge id: ${t}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},ao=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],Ja=["Enter"," ","Escape"],Qa={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:t,y:n})=>`Moved selected node ${e}. New position, x: ${t}, y: ${n}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},an;(function(e){e.Strict="strict",e.Loose="loose"})(an||(an={}));var Wt;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(Wt||(Wt={}));var En;(function(e){e.Partial="partial",e.Full="full"})(En||(En={}));var el={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},Pt;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(Pt||(Pt={}));var io;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(io||(io={}));var ee;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(ee||(ee={}));var Au={[ee.Left]:ee.Right,[ee.Right]:ee.Left,[ee.Top]:ee.Bottom,[ee.Bottom]:ee.Top},tl=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,Vu=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),nl=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var cr=(e,t=[0,0])=>{let{width:n,height:o}=st(e),r=e.origin??t,i=n*r[0],s=o*r[1];return{x:e.position.x-i,y:e.position.y-s}},ol=(e,t={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let n=!1,o=e.reduce((r,i)=>{let s=typeof i=="string",a=!t.nodeLookup&&!s?i:void 0;return t.nodeLookup&&(a=s?t.nodeLookup.get(i):nl(i)?i:t.nodeLookup.get(i.id)),a?(n=!0,Xi(r,Wi(a,t.nodeOrigin))):r},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return n?Gi(o):{x:0,y:0,width:0,height:0}},lo=(e,t={})=>{let n={x:1/0,y:1/0,x2:-1/0,y2:-1/0},o=!1;return e.forEach(r=>{(t.filter===void 0||t.filter(r))&&(n=Xi(n,Wi(r)),o=!0)}),o?Gi(n):{x:0,y:0,width:0,height:0}},ji=(e,t,[n,o,r]=[0,0,1],i=!1,s=!1)=>{let a=(t.x-n)/r,l=(t.y-o)/r,c=t.width/r,d=t.height/r,f=[];for(let u of e.values()){let{measured:m,selectable:b=!0,hidden:g=!1}=u;if(s&&!b||g)continue;let w=m.width??u.width??u.initialWidth??0,x=m.height??u.height??u.initialHeight??0,{x:S,y}=u.internals.positionAbsolute,v=Wu(a,l,c,d,S,y,w,x),_=w*x,N=i&&v>0;(!u.internals.handleBounds||N||v>=_||u.dragging)&&f.push(u)}return f},Fu=(e,t)=>{let n=new Set;return e.forEach(o=>{n.add(o.id)}),t.filter(o=>n.has(o.source)||n.has(o.target))};function Fy(e,t){let n=new Map,o=t?.nodes?new Set(t.nodes.map(r=>r.id)):null;return e.forEach(r=>{let i;if(t?.includeHiddenNodes){let{width:s,height:a}=st(r);i=s>0&&a>0}else i=!!(r.measured.width&&r.measured.height&&!r.hidden);i&&(!o||o.has(r.id))&&n.set(r.id,r)}),n}async function Ku({nodes:e,width:t,height:n,panZoom:o,minZoom:r,maxZoom:i},s){if(e.size===0)return!0;let a=Fy(e,s),l=lo(a),c=dr(l,t,n,s?.minZoom??r,s?.maxZoom??i,s?.padding??.1);return await o.setViewport(c,{duration:s?.duration,ease:s?.ease,interpolate:s?.interpolate}),!0}function rl({nodeId:e,nextPosition:t,nodeLookup:n,nodeOrigin:o=[0,0],nodeExtent:r,onError:i}){let s=n.get(e),a=s.parentId?n.get(s.parentId):void 0,{x:l,y:c}=a?a.internals.positionAbsolute:{x:0,y:0},d=s.origin??o,f=s.extent||r;if(s.extent==="parent"&&!s.expandParent)if(!a)i?.("005",Ze.error005());else{let{width:m,height:b}=st(a);m&&b&&(f=[[l,c],[l+m,c+b]])}else a&&Mn(s.extent)&&(f=[[s.extent[0][0]+l,s.extent[0][1]+c],[s.extent[1][0]+l,s.extent[1][1]+c]]);let u=Mn(f)?Cn(t,f,s.measured):t;return(s.measured.width===void 0||s.measured.height===void 0)&&i?.("015",Ze.error015()),{position:{x:u.x-l+(s.measured.width??0)*d[0],y:u.y-c+(s.measured.height??0)*d[1]},positionAbsolute:u}}async function qu({nodesToRemove:e=[],edgesToRemove:t=[],nodes:n,edges:o,onBeforeDelete:r}){let i=new Set(e.map(u=>u.id)),s=[];for(let u of n){if(u.deletable===!1)continue;let m=i.has(u.id),b=!m&&u.parentId&&s.find(g=>g.id===u.parentId);(m||b)&&s.push(u)}let a=new Set(t.map(u=>u.id)),l=o.filter(u=>u.deletable!==!1),d=Fu(s,l);for(let u of l)a.has(u.id)&&!d.find(b=>b.id===u.id)&&d.push(u);if(!r)return{edges:d,nodes:s};let f=await r({nodes:s,edges:d});return typeof f=="boolean"?f?{edges:d,nodes:s}:{edges:[],nodes:[]}:f}var so=(e,t=0,n=1)=>Math.min(Math.max(e,t),n),Cn=(e={x:0,y:0},t,n)=>({x:so(e.x,t[0][0],t[1][0]-(n?.width??0)),y:so(e.y,t[0][1],t[1][1]-(n?.height??0))});function Yu(e,t,n){let{width:o,height:r}=st(n),{x:i,y:s}=n.internals.positionAbsolute;return Cn(e,[[i,s],[i+o,s+r]],t)}var Mu=(e,t,n)=>e<t?so(Math.abs(e-t),1,t)/t:e>n?-so(Math.abs(e-n),1,t)/t:0,Ui=(e,t,n=15,o=40)=>{let r=Mu(e.x,o,t.width-o)*n,i=Mu(e.y,o,t.height-o)*n;return[r,i]},Xi=(e,t)=>({x:Math.min(e.x,t.x),y:Math.min(e.y,t.y),x2:Math.max(e.x2,t.x2),y2:Math.max(e.y2,t.y2)}),Za=({x:e,y:t,width:n,height:o})=>({x:e,y:t,x2:e+n,y2:t+o}),Gi=({x:e,y:t,x2:n,y2:o})=>({x:e,y:t,width:n-e,height:o-t}),co=(e,t=[0,0])=>{let{x:n,y:o}=nl(e)?e.internals.positionAbsolute:cr(e,t);return{x:n,y:o,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},Wi=(e,t=[0,0])=>{let{x:n,y:o}=nl(e)?e.internals.positionAbsolute:cr(e,t);return{x:n,y:o,x2:n+(e.measured?.width??e.width??e.initialWidth??0),y2:o+(e.measured?.height??e.height??e.initialHeight??0)}},il=(e,t)=>Gi(Xi(Za(e),Za(t))),Wu=(e,t,n,o,r,i,s,a)=>{let l=Math.max(0,Math.min(e+n,r+s)-Math.max(e,r)),c=Math.max(0,Math.min(t+o,i+a)-Math.max(t,i));return Math.ceil(l*c)},ur=(e,t)=>Wu(e.x,e.y,e.width,e.height,t.x,t.y,t.width,t.height),sl=e=>rt(e.width)&&rt(e.height)&&rt(e.x)&&rt(e.y),rt=e=>!isNaN(e)&&isFinite(e),al=(e,t)=>(n,o)=>{},uo=(e,t=[1,1])=>({x:t[0]*Math.round(e.x/t[0]),y:t[1]*Math.round(e.y/t[1])}),fo=({x:e,y:t},[n,o,r],i=!1,s=[1,1])=>{let a={x:(e-n)/r,y:(t-o)/r};return i?uo(a,s):a},An=({x:e,y:t},[n,o,r])=>({x:e*r+n,y:t*r+o});function ro(e,t){if(typeof e=="number")return Math.floor((t-t/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(n)}if(typeof e=="string"&&e.endsWith("%")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(t*n*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function Ky(e,t,n){if(typeof e=="string"||typeof e=="number"){let o=ro(e,n),r=ro(e,t);return{top:o,right:r,bottom:o,left:r,x:r*2,y:o*2}}if(typeof e=="object"){let o=ro(e.top??e.y??0,n),r=ro(e.bottom??e.y??0,n),i=ro(e.left??e.x??0,t),s=ro(e.right??e.x??0,t);return{top:o,right:s,bottom:r,left:i,x:i+s,y:o+r}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function qy(e,t,n,o,r,i){let{x:s,y:a}=An(e,[t,n,o]),{x:l,y:c}=An({x:e.x+e.width,y:e.y+e.height},[t,n,o]),d=r-l,f=i-c;return{left:Math.floor(s),top:Math.floor(a),right:Math.floor(d),bottom:Math.floor(f)}}var dr=(e,t,n,o,r,i)=>{let s=Ky(i,t,n),a=(t-s.x)/e.width,l=(n-s.y)/e.height,c=Math.min(a,l),d=so(c,o,r),f=e.x+e.width/2,u=e.y+e.height/2,m=t/2-f*d,b=n/2-u*d,g=qy(e,m,b,d,t,n),w={left:Math.min(g.left-s.left,0),top:Math.min(g.top-s.top,0),right:Math.min(g.right-s.right,0),bottom:Math.min(g.bottom-s.bottom,0)};return{x:m-w.left+w.right,y:b-w.top+w.bottom,zoom:d}},po=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function Mn(e){return e!=null&&e!=="parent"}function st(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function ll(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function cl(e,t={width:0,height:0},n,o,r){let i={...e},s=o.get(n);if(s){let a=s.origin||r;i.x+=s.internals.positionAbsolute.x-(t.width??0)*a[0],i.y+=s.internals.positionAbsolute.y-(t.height??0)*a[1]}return i}function ul(e,t){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}function ju(){let e,t;return{promise:new Promise((o,r)=>{e=o,t=r}),resolve:e,reject:t}}function Uu(e){return{...Qa,...e||{}}}function dl(e){return e===null?null:e?"valid":"invalid"}function lr(e,{snapGrid:t=[0,0],snapToGrid:n=!1,transform:o,containerBounds:r}){let{x:i,y:s}=it(e),a=fo({x:i-(r?.left??0),y:s-(r?.top??0)},o),{x:l,y:c}=n?uo(a,t):a;return{xSnapped:l,ySnapped:c,...a}}var Zi=e=>({width:e.offsetWidth,height:e.offsetHeight}),fl=e=>e?.getRootNode?.()||window?.document,Yy=["INPUT","SELECT","TEXTAREA"];function pl(e){let t=e.composedPath?.()?.[0]||e.target;return t?.nodeType!==1?!1:Yy.includes(t.nodeName)||t.hasAttribute("contenteditable")||!!t.closest(".nokey")}var hl=e=>"clientX"in e,it=(e,t)=>{let n=hl(e),o=n?e.clientX:e.touches?.[0].clientX,r=n?e.clientY:e.touches?.[0].clientY;return{x:o-(t?.left??0),y:r-(t?.top??0)}},Iu=(e,t,n,o,r)=>{let i=t.querySelectorAll(`.${e}`);return!i||!i.length?null:Array.from(i).map(s=>{let a=s.getBoundingClientRect();return{id:s.getAttribute("data-handleid"),type:e,nodeId:r,position:s.getAttribute("data-handlepos"),x:(a.left-n.left)/o,y:(a.top-n.top)/o,...Zi(s)}})};function Ji({sourceX:e,sourceY:t,targetX:n,targetY:o,sourceControlX:r,sourceControlY:i,targetControlX:s,targetControlY:a}){let l=e*.125+r*.375+s*.375+n*.125,c=t*.125+i*.375+a*.375+o*.125,d=Math.abs(l-e),f=Math.abs(c-t);return[l,c,d,f]}function qi(e,t){return e>=0?.5*e:t*25*Math.sqrt(-e)}function Tu({pos:e,x1:t,y1:n,x2:o,y2:r,c:i}){switch(e){case ee.Left:return[t-qi(t-o,i),n];case ee.Right:return[t+qi(o-t,i),n];case ee.Top:return[t,n-qi(n-r,i)];case ee.Bottom:return[t,n+qi(r-n,i)]}}function Qi({sourceX:e,sourceY:t,sourcePosition:n=ee.Bottom,targetX:o,targetY:r,targetPosition:i=ee.Top,curvature:s=.25}){let[a,l]=Tu({pos:n,x1:e,y1:t,x2:o,y2:r,c:s}),[c,d]=Tu({pos:i,x1:o,y1:r,x2:e,y2:t,c:s}),[f,u,m,b]=Ji({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:a,sourceControlY:l,targetControlX:c,targetControlY:d});return[`M${e},${t} C${a},${l} ${c},${d} ${o},${r}`,f,u,m,b]}function ml({sourceX:e,sourceY:t,targetX:n,targetY:o}){let r=Math.abs(n-e)/2,i=n<e?n+r:n-r,s=Math.abs(o-t)/2,a=o<t?o+s:o-s;return[i,a,r,s]}function Xu({sourceNode:e,targetNode:t,selected:n=!1,zIndex:o=0,elevateOnSelect:r=!1,zIndexMode:i="basic"}){if(i==="manual")return o;let s=r&&n?o+1e3:o,a=Math.max(e.parentId||r&&e.selected?e.internals.z:0,t.parentId||r&&t.selected?t.internals.z:0);return s+a}function Gu({sourceNode:e,targetNode:t,width:n,height:o,transform:r}){let i=Xi(Wi(e),Wi(t));i.x===i.x2&&(i.x2+=1),i.y===i.y2&&(i.y2+=1);let s={x:-r[0]/r[2],y:-r[1]/r[2],width:n/r[2],height:o/r[2]};return ur(s,Gi(i))>0}var Wy=({source:e,sourceHandle:t,target:n,targetHandle:o})=>`xy-edge__${e}${t||""}-${n}${o||""}`,jy=(e,t)=>t.some(n=>n.source===e.source&&n.target===e.target&&(n.sourceHandle===e.sourceHandle||!n.sourceHandle&&!e.sourceHandle)&&(n.targetHandle===e.targetHandle||!n.targetHandle&&!e.targetHandle)),Zu=(e,t,n={})=>{if(!e.source||!e.target)return n.onError?.("006",Ze.error006()),t;let o=n.getEdgeId||Wy,r;return tl(e)?r={...e}:r={...e,id:o(e)},jy(r,t)?t:(r.sourceHandle===null&&delete r.sourceHandle,r.targetHandle===null&&delete r.targetHandle,t.concat(r))};function es({sourceX:e,sourceY:t,targetX:n,targetY:o}){let[r,i,s,a]=ml({sourceX:e,sourceY:t,targetX:n,targetY:o});return[`M ${e},${t}L ${n},${o}`,r,i,s,a]}var Du={[ee.Left]:{x:-1,y:0},[ee.Right]:{x:1,y:0},[ee.Top]:{x:0,y:-1},[ee.Bottom]:{x:0,y:1}},Uy=({source:e,sourcePosition:t=ee.Bottom,target:n})=>t===ee.Left||t===ee.Right?e.x<n.x?{x:1,y:0}:{x:-1,y:0}:e.y<n.y?{x:0,y:1}:{x:0,y:-1},Ou=(e,t)=>Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2)),Xy=(e,t,n)=>e.x===t.x&&t.x===n.x&&(t.y-e.y)*(n.y-t.y)>=0||e.y===t.y&&t.y===n.y&&(t.x-e.x)*(n.x-t.x)>=0;function Gy({source:e,sourcePosition:t=ee.Bottom,target:n,targetPosition:o=ee.Top,center:r,offset:i,stepPosition:s}){let a=Du[t],l=Du[o],c={x:e.x+a.x*i,y:e.y+a.y*i},d={x:n.x+l.x*i,y:n.y+l.y*i},f=Uy({source:c,sourcePosition:t,target:d}),u=f.x!==0?"x":"y",m=f[u],b=[],g,w,x={x:0,y:0},S={x:0,y:0},[,,y,v]=ml({sourceX:e.x,sourceY:e.y,targetX:n.x,targetY:n.y});if(a[u]*l[u]===-1){u==="x"?(g=r.x??c.x+(d.x-c.x)*s,w=r.y??(c.y+d.y)/2):(g=r.x??(c.x+d.x)/2,w=r.y??c.y+(d.y-c.y)*s);let E=[{x:g,y:c.y},{x:g,y:d.y}],T=[{x:c.x,y:w},{x:d.x,y:w}];a[u]===m?b=u==="x"?E:T:b=u==="x"?T:E}else{let E=[{x:c.x,y:d.y}],T=[{x:d.x,y:c.y}];if(u==="x"?b=a.x===m?T:E:b=a.y===m?E:T,t===o){let k=Math.abs(e[u]-n[u]);if(k<=i){let I=Math.min(i-1,i-k);a[u]===m?x[u]=(c[u]>e[u]?-1:1)*I:S[u]=(d[u]>n[u]?-1:1)*I}}if(t!==o){let k=u==="x"?"y":"x",I=a[u]===l[k],C=c[k]>d[k],D=c[k]<d[k];(a[u]===1&&(!I&&C||I&&D)||a[u]!==1&&(!I&&D||I&&C))&&(b=u==="x"?E:T)}let Y={x:c.x+x.x,y:c.y+x.y},R={x:d.x+S.x,y:d.y+S.y},H=Math.max(Math.abs(Y.x-b[0].x),Math.abs(R.x-b[0].x)),B=Math.max(Math.abs(Y.y-b[0].y),Math.abs(R.y-b[0].y));H>=B?(g=(Y.x+R.x)/2,w=b[0].y):(g=b[0].x,w=(Y.y+R.y)/2)}let _={x:c.x+x.x,y:c.y+x.y},N={x:d.x+S.x,y:d.y+S.y},A=[];for(let E of[e,_,...b,N,n]){let[T,Y]=A.slice(-2);Y&&Xy(T,Y,E)&&A.pop(),A.push(E)}return[A,g,w,y,v]}function Zy(e,t,n,o){let r=Math.min(Ou(e,t)/2,Ou(t,n)/2,o),{x:i,y:s}=t;if(e.x===i&&i===n.x||e.y===s&&s===n.y)return`L${i} ${s}`;if(e.y===s){let c=e.x<n.x?-1:1,d=e.y<n.y?1:-1;return`L ${i+r*c},${s}Q ${i},${s} ${i},${s+r*d}`}let a=e.x<n.x?1:-1,l=e.y<n.y?-1:1;return`L ${i},${s+r*l}Q ${i},${s} ${i+r*a},${s}`}function fr({sourceX:e,sourceY:t,sourcePosition:n=ee.Bottom,targetX:o,targetY:r,targetPosition:i=ee.Top,borderRadius:s=5,centerX:a,centerY:l,offset:c=20,stepPosition:d=.5}){let[f,u,m,b,g]=Gy({source:{x:e,y:t},sourcePosition:n,target:{x:o,y:r},targetPosition:i,center:{x:a,y:l},offset:c,stepPosition:d}),w=`M${f[0].x} ${f[0].y}`;for(let x=1;x<f.length-1;x++)w+=Zy(f[x-1],f[x],f[x+1],s);return w+=`L${f[f.length-1].x} ${f[f.length-1].y}`,[w,u,m,b,g]}function Pu(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function Ju(e){let{sourceNode:t,targetNode:n}=e;if(!Pu(t)||!Pu(n))return null;let o=t.internals.handleBounds||$u(t.handles),r=n.internals.handleBounds||$u(n.handles),i=Lu(o?.source??[],e.sourceHandle),s=Lu(e.connectionMode===an.Strict?r?.target??[]:(r?.target??[]).concat(r?.source??[]),e.targetHandle);if(!i||!s)return e.onError?.("008",Ze.error008(i?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let a=i?.position||ee.Bottom,l=s?.position||ee.Top,c=ln(t,i,a),d=ln(n,s,l);return{sourceX:c.x,sourceY:c.y,targetX:d.x,targetY:d.y,sourcePosition:a,targetPosition:l}}function $u(e){if(!e)return null;let t=[],n=[];for(let o of e)o.width=o.width??1,o.height=o.height??1,o.type==="source"?t.push(o):o.type==="target"&&n.push(o);return{source:t,target:n}}function ln(e,t,n=ee.Left,o=!1){let r=(t?.x??0)+e.internals.positionAbsolute.x,i=(t?.y??0)+e.internals.positionAbsolute.y,{width:s,height:a}=t??st(e);if(o)return{x:r+s/2,y:i+a/2};switch(t?.position??n){case ee.Top:return{x:r+s/2,y:i};case ee.Right:return{x:r+s,y:i+a/2};case ee.Bottom:return{x:r+s/2,y:i+a};case ee.Left:return{x:r,y:i+a/2}}}function Lu(e,t){return e&&(t?e.find(n=>n.id===t):e[0])||null}function ts(e,t){return e?typeof e=="string"?e:`${t?`${t}__`:""}${Object.keys(e).sort().map(o=>`${o}=${e[o]}`).join("&")}`:""}function Qu(e,{id:t,defaultColor:n,defaultMarkerStart:o,defaultMarkerEnd:r}){let i=new Set;return e.reduce((s,a)=>([a.markerStart||o,a.markerEnd||r].forEach(l=>{if(l&&typeof l=="object"){let c=ts(l,t);i.has(c)||(s.push({id:c,color:l.color||n,...l}),i.add(c))}}),s),[]).sort((s,a)=>s.id.localeCompare(a.id))}var ed=1e3,Jy=10,gl={nodeOrigin:[0,0],nodeExtent:ao,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},Qy={...gl,checkEquality:!0};function yl(e,t){let n={...e};for(let o in t)t[o]!==void 0&&(n[o]=t[o]);return n}function td(e,t,n){let o=yl(gl,n);for(let r of e.values())if(r.parentId)wl(r,e,t,o);else{let i=cr(r,o.nodeOrigin),s=Mn(r.extent)?r.extent:o.nodeExtent,a=Cn(i,s,st(r));r.internals.positionAbsolute=a}}function eb(e,t){if(!e.handles)return e.measured?t?.internals.handleBounds:void 0;let n=[],o=[];for(let r of e.handles){let i={id:r.id,width:r.width??1,height:r.height??1,nodeId:e.id,x:r.x,y:r.y,position:r.position,type:r.type};r.type==="source"?n.push(i):r.type==="target"&&o.push(i)}return{source:n,target:o}}function bl(e){return e==="manual"}function ns(e,t,n,o={}){let r=yl(Qy,o),i={i:0},s=new Map(t),a=r?.elevateNodesOnSelect&&!bl(r.zIndexMode)?ed:0,l=e.length>0,c=!1;t.clear(),n.clear();for(let d of e){let f=s.get(d.id);if(r.checkEquality&&d===f?.internals.userNode)t.set(d.id,f);else{let u=cr(d,r.nodeOrigin),m=Mn(d.extent)?d.extent:r.nodeExtent,b=Cn(u,m,st(d));f={...r.defaults,...d,measured:{width:d.measured?.width,height:d.measured?.height},internals:{positionAbsolute:b,handleBounds:eb(d,f),z:nd(d,a,r.zIndexMode),userNode:d}},t.set(d.id,f)}(f.measured===void 0||f.measured.width===void 0||f.measured.height===void 0)&&!f.hidden&&(l=!1),d.parentId&&wl(f,t,n,o,i),c||(c=d.selected??!1)}return{nodesInitialized:l,hasSelectedNodes:c}}function tb(e,t){if(!e.parentId)return;let n=t.get(e.parentId);n?n.set(e.id,e):t.set(e.parentId,new Map([[e.id,e]]))}function wl(e,t,n,o,r){let{elevateNodesOnSelect:i,nodeOrigin:s,nodeExtent:a,zIndexMode:l}=yl(gl,o),c=e.parentId,d=t.get(c);if(!d){console.warn(`Parent node ${c} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}tb(e,n),r&&!d.parentId&&d.internals.rootParentIndex===void 0&&l==="auto"&&(d.internals.rootParentIndex=++r.i,d.internals.z=d.internals.z+r.i*Jy),r&&d.internals.rootParentIndex!==void 0&&(r.i=d.internals.rootParentIndex);let f=i&&!bl(l)?ed:0,{x:u,y:m,z:b}=nb(e,d,s,a,f,l),{positionAbsolute:g}=e.internals,w=u!==g.x||m!==g.y;(w||b!==e.internals.z)&&t.set(e.id,{...e,internals:{...e.internals,positionAbsolute:w?{x:u,y:m}:g,z:b}})}function nd(e,t,n){let o=rt(e.zIndex)?e.zIndex:0;return bl(n)?o:o+(e.selected?t:0)}function nb(e,t,n,o,r,i){let{x:s,y:a}=t.internals.positionAbsolute,l=st(e),c=cr(e,n),d=Mn(e.extent)?Cn(c,e.extent,l):c,f=Cn({x:s+d.x,y:a+d.y},o,l);e.extent==="parent"&&(f=Yu(f,l,t));let u=nd(e,r,i),m=t.internals.z??0;return{x:f.x,y:f.y,z:m>=u?m+1:u}}function os(e,t,n,o=[0,0]){let r=[],i=new Map;for(let s of e){let a=t.get(s.parentId);if(!a)continue;let l=i.get(s.parentId)?.expandedRect??co(a),c=il(l,s.rect);i.set(s.parentId,{expandedRect:c,parent:a})}return i.size>0&&i.forEach(({expandedRect:s,parent:a},l)=>{let c=a.internals.positionAbsolute,d=st(a),f=a.origin??o,u=s.x<c.x?Math.round(Math.abs(c.x-s.x)):0,m=s.y<c.y?Math.round(Math.abs(c.y-s.y)):0,b=Math.max(d.width,Math.round(s.width)),g=Math.max(d.height,Math.round(s.height)),w=(b-d.width)*f[0],x=(g-d.height)*f[1];(u>0||m>0||w||x)&&(r.push({id:l,type:"position",position:{x:a.position.x-u+w,y:a.position.y-m+x}}),n.get(l)?.forEach(S=>{e.some(y=>y.id===S.id)||r.push({id:S.id,type:"position",position:{x:S.position.x+u,y:S.position.y+m}})})),(d.width<s.width||d.height<s.height||u||m)&&r.push({id:l,type:"dimensions",setAttributes:!0,dimensions:{width:b+(u?f[0]*u-w:0),height:g+(m?f[1]*m-x:0)}})}),r}function od(e,t,n,o,r,i,s){let a=o?.querySelector(".xyflow__viewport"),l=!1;if(!a)return{changes:[],updatedInternals:l};let c=[],d=window.getComputedStyle(a),{m22:f}=new window.DOMMatrixReadOnly(d.transform),u=[];for(let m of e.values()){let b=t.get(m.id);if(!b)continue;if(b.hidden){t.set(b.id,{...b,internals:{...b.internals,handleBounds:void 0}}),l=!0;continue}let g=Zi(m.nodeElement),w=b.measured.width!==g.width||b.measured.height!==g.height;if(!!(g.width&&g.height&&(w||!b.internals.handleBounds||m.force))){let S=m.nodeElement.getBoundingClientRect(),y=Mn(b.extent)?b.extent:i,{positionAbsolute:v}=b.internals;if(b.parentId&&b.extent==="parent"){let N=t.get(b.parentId);N&&(v=Yu(v,g,N))}else y&&(v=Cn(v,y,g));let _={...b,measured:g,internals:{...b.internals,positionAbsolute:v,handleBounds:{source:Iu("source",m.nodeElement,S,f,b.id),target:Iu("target",m.nodeElement,S,f,b.id)}}};t.set(b.id,_),b.parentId&&wl(_,t,n,{nodeOrigin:r,zIndexMode:s}),l=!0,w&&(c.push({id:b.id,type:"dimensions",dimensions:g}),b.expandParent&&b.parentId&&u.push({id:b.id,parentId:b.parentId,rect:co(_,r)}))}}if(u.length>0){let m=os(u,t,n,r);c.push(...m)}return{changes:c,updatedInternals:l}}async function rd({delta:e,panZoom:t,transform:n,translateExtent:o,width:r,height:i}){if(!t||!e.x&&!e.y)return!1;let s=await t.setViewportConstrained({x:n[0]+e.x,y:n[1]+e.y,zoom:n[2]},[[0,0],[r,i]],o);return!!s&&(s.x!==n[0]||s.y!==n[1]||s.k!==n[2])}function Ru(e,t,n,o,r,i){let s=r,a=o.get(s)||new Map;o.set(s,a.set(n,t)),s=`${r}-${e}`;let l=o.get(s)||new Map;if(o.set(s,l.set(n,t)),i){s=`${r}-${e}-${i}`;let c=o.get(s)||new Map;o.set(s,c.set(n,t))}}function xl(e,t,n){e.clear(),t.clear();for(let o of n){let{source:r,target:i,sourceHandle:s=null,targetHandle:a=null}=o,l={edgeId:o.id,source:r,target:i,sourceHandle:s,targetHandle:a},c=`${r}-${s}--${i}-${a}`,d=`${i}-${a}--${r}-${s}`;Ru("source",l,d,e,r,s),Ru("target",l,c,e,i,a),t.set(o.id,o)}}function id(e,t){if(!e.parentId)return!1;let n=t.get(e.parentId);return n?n.selected?!0:id(n,t):!1}function zu(e,t,n){let o=e;do{if(o?.matches?.(t))return!0;if(o===n)return!1;o=o?.parentElement}while(o);return!1}function ob(e,t,n,o,r){let i=new Map;for(let[s,a]of e)if((r?a.id===o:a.selected||a.id===o)&&(r||!a.parentId||!id(a,e))&&(a.draggable||t&&typeof a.draggable>"u")){let c=e.get(s);c&&i.set(s,{id:s,position:c.position||{x:0,y:0},distance:{x:n.x-c.internals.positionAbsolute.x,y:n.y-c.internals.positionAbsolute.y},extent:c.extent,parentId:c.parentId,origin:c.origin,expandParent:c.expandParent,internals:{positionAbsolute:c.internals.positionAbsolute||{x:0,y:0}},measured:{width:c.measured.width??0,height:c.measured.height??0}})}return i}function Ua({nodeId:e,dragItems:t,nodeLookup:n,dragging:o=!0}){let r=[];for(let[s,a]of t){let l=n.get(s)?.internals.userNode;l&&r.push({...l,position:a.position,dragging:o})}if(!e)return[r[0],r];let i=n.get(e)?.internals.userNode;return[i?{...i,position:t.get(e)?.position||i.position,dragging:o}:r[0],r]}function rb({dragItems:e,snapGrid:t,x:n,y:o}){let r=e.values().next().value;if(!r)return null;let i={x:n-r.distance.x,y:o-r.distance.y},s=uo(i,t);return{x:s.x-i.x,y:s.y-i.y}}function sd({onNodeMouseDown:e,getStoreItems:t,onDragStart:n,onDrag:o,onDragStop:r}){let i={x:null,y:null},s=0,a=new Map,l=!1,c={x:0,y:0},d=null,f=!1,u=null,m=!1,b=!1,g=null;function w({noDragClassName:S,handleSelector:y,domNode:v,isSelectable:_,nodeId:N,nodeClickDistance:A=0}){u=Re(v);function E({x:H,y:B}){let{nodeLookup:k,nodeExtent:I,snapGrid:C,snapToGrid:D,nodeOrigin:L,onNodeDrag:P,onSelectionDrag:F,onError:q,updateNodePositions:W}=t();i={x:H,y:B};let te=!1,X=a.size>1,se=X&&I?Za(lo(a)):null,ce=X&&D?rb({dragItems:a,snapGrid:C,x:H,y:B}):null;for(let[ie,z]of a){if(!k.has(ie))continue;let Z={x:H-z.distance.x,y:B-z.distance.y};D&&(Z=ce?{x:Math.round(Z.x+ce.x),y:Math.round(Z.y+ce.y)}:uo(Z,C));let ae=null;if(X&&I&&!z.extent&&se){let{positionAbsolute:oe}=z.internals,ue=oe.x-se.x+I[0][0],re=oe.x+z.measured.width-se.x2+I[1][0],ye=oe.y-se.y+I[0][1],Me=oe.y+z.measured.height-se.y2+I[1][1];ae=[[ue,ye],[re,Me]]}let{position:le,positionAbsolute:J}=rl({nodeId:ie,nextPosition:Z,nodeLookup:k,nodeExtent:ae||I,nodeOrigin:L,onError:q});te=te||z.position.x!==le.x||z.position.y!==le.y,z.position=le,z.internals.positionAbsolute=J}if(b=b||te,!!te&&(W(a,!0),g&&(o||P||!N&&F))){let[ie,z]=Ua({nodeId:N,dragItems:a,nodeLookup:k});o?.(g,a,ie,z),P?.(g,ie,z),N||F?.(g,z)}}async function T(){if(!d)return;let{transform:H,panBy:B,autoPanSpeed:k,autoPanOnNodeDrag:I}=t();if(!I){l=!1,cancelAnimationFrame(s);return}let[C,D]=Ui(c,d,k);(C!==0||D!==0)&&(i.x=(i.x??0)-C/H[2],i.y=(i.y??0)-D/H[2],await B({x:C,y:D})&&E(i)),s=requestAnimationFrame(T)}function Y(H){let{nodeLookup:B,multiSelectionActive:k,nodesDraggable:I,transform:C,snapGrid:D,snapToGrid:L,selectNodesOnDrag:P,onNodeDragStart:F,onSelectionDragStart:q,unselectNodesAndEdges:W}=t();f=!0;let te=!!N&&!k&&!B.get(N)?.selected;(!P||!_)&&!k&&N&&(B.get(N)?.selected||W()),_&&P&&N&&e?.(N);let X=lr(H.sourceEvent,{transform:C,snapGrid:D,snapToGrid:L,containerBounds:d});if(i=X,a=ob(B,I,X,N,te),a.size>0&&(n||F||!N&&q)){let[se,ce]=Ua({nodeId:N,dragItems:a,nodeLookup:B});n?.(H.sourceEvent,a,se,ce),F?.(H.sourceEvent,se,ce),N||q?.(H.sourceEvent,ce)}}let R=xa().clickDistance(A).on("start",H=>{let{domNode:B,nodeDragThreshold:k,transform:I,snapGrid:C,snapToGrid:D}=t();d=B?.getBoundingClientRect()||null,m=!1,b=!1,g=H.sourceEvent,k===0&&Y(H),i=lr(H.sourceEvent,{transform:I,snapGrid:C,snapToGrid:D,containerBounds:d}),c=it(H.sourceEvent,d)}).on("drag",H=>{let{autoPanOnNodeDrag:B,transform:k,snapGrid:I,snapToGrid:C,nodeDragThreshold:D,nodeLookup:L}=t(),P=lr(H.sourceEvent,{transform:k,snapGrid:I,snapToGrid:C,containerBounds:d});if(g=H.sourceEvent,(H.sourceEvent.type==="touchmove"&&H.sourceEvent.touches.length>1||N&&!L.has(N))&&(m=!0),!m){if(!l&&B&&f&&(l=!0,T()),!f){let F=it(H.sourceEvent,d),q=F.x-c.x,W=F.y-c.y;Math.sqrt(q*q+W*W)>D&&Y(H)}(i.x!==P.xSnapped||i.y!==P.ySnapped)&&a&&f&&(c=it(H.sourceEvent,d),E(P))}}).on("end",H=>{if(!f||m){m&&a.size>0&&t().updateNodePositions(a,!1);return}if(l=!1,f=!1,cancelAnimationFrame(s),a.size>0){let{nodeLookup:B,updateNodePositions:k,onNodeDragStop:I,onSelectionDragStop:C}=t();if(b&&(k(a,!1),b=!1),r||I||!N&&C){let[D,L]=Ua({nodeId:N,dragItems:a,nodeLookup:B,dragging:!1});r?.(H.sourceEvent,a,D,L),I?.(H.sourceEvent,D,L),N||C?.(H.sourceEvent,L)}}}).filter(H=>{let B=H.target;return!H.button&&(!S||!zu(B,`.${S}`,v))&&(!y||zu(B,y,v))});u.call(R)}function x(){u?.on(".drag",null)}return{update:w,destroy:x}}function ib(e,t,n){let o=[],r={x:e.x-n,y:e.y-n,width:n*2,height:n*2};for(let i of t.values())ur(r,co(i))>0&&o.push(i);return o}var sb=250;function ab(e,t,n,o){let r=[],i=1/0,s=ib(e,n,t+sb);for(let a of s){let l=[...a.internals.handleBounds?.source??[],...a.internals.handleBounds?.target??[]];for(let c of l){if(o.nodeId===c.nodeId&&o.type===c.type&&o.id===c.id)continue;let{x:d,y:f}=ln(a,c,c.position,!0),u=Math.sqrt(Math.pow(d-e.x,2)+Math.pow(f-e.y,2));u>t||(u<i?(r=[{...c,x:d,y:f}],i=u):u===i&&r.push({...c,x:d,y:f}))}}if(!r.length)return null;if(r.length>1){let a=o.type==="source"?"target":"source";return r.find(l=>l.type===a)??r[0]}return r[0]}function ad(e,t,n,o,r,i=!1){let s=o.get(e);if(!s)return null;let a=r==="strict"?s.internals.handleBounds?.[t]:[...s.internals.handleBounds?.source??[],...s.internals.handleBounds?.target??[]],l=(n?a?.find(c=>c.id===n):a?.[0])??null;return l&&i?{...l,...ln(s,l,l.position,!0)}:l}function ld(e,t){return e||(t?.classList.contains("target")?"target":t?.classList.contains("source")?"source":null)}function lb(e,t){let n=null;return t?n=!0:e&&!t&&(n=!1),n}var cd=()=>!0;function cb(e,{connectionMode:t,connectionRadius:n,handleId:o,nodeId:r,edgeUpdaterType:i,isTarget:s,domNode:a,nodeLookup:l,lib:c,autoPanOnConnect:d,flowId:f,panBy:u,cancelConnection:m,onConnectStart:b,onConnect:g,onConnectEnd:w,isValidConnection:x=cd,onReconnectEnd:S,updateConnection:y,getTransform:v,getFromHandle:_,autoPanSpeed:N,dragThreshold:A=1,handleDomNode:E}){let T=fl(e.target),Y=0,R,{x:H,y:B}=it(e),k=ld(i,E),I=a?.getBoundingClientRect(),C=!1;if(!I||!k)return;let D=ad(r,k,o,l,t);if(!D)return;let L=it(e,I),P=!1,F=null,q=!1,W=null;function te(){if(!d||!I)return;let[le,J]=Ui(L,I,N);u({x:le,y:J}),Y=requestAnimationFrame(te)}let X={...D,nodeId:r,type:k,position:D.position},se=l.get(r),ie={inProgress:!0,isValid:null,from:ln(se,X,ee.Left,!0),fromHandle:X,fromPosition:X.position,fromNode:se,to:L,toHandle:null,toPosition:Au[X.position],toNode:null,pointer:L};function z(){C=!0,y(ie),b?.(e,{nodeId:r,handleId:o,handleType:k})}A===0&&z();function Z(le){if(!C){let{x:Me,y:Je}=it(le),We=Me-H,je=Je-B;if(!(We*We+je*je>A*A))return;z()}if(!_()||!X){ae(le);return}let J=v();L=it(le,I),R=ab(fo(L,J,!1,[1,1]),n,l,X),P||(te(),P=!0);let oe=ud(le,{handle:R,connectionMode:t,fromNodeId:r,fromHandleId:o,fromType:s?"target":"source",isValidConnection:x,doc:T,lib:c,flowId:f,nodeLookup:l});W=oe.handleDomNode,F=oe.connection,q=lb(!!R,oe.isValid);let ue=l.get(r),re=ue?ln(ue,X,ee.Left,!0):ie.from,ye={...ie,from:re,isValid:q,to:oe.toHandle&&q?An({x:oe.toHandle.x,y:oe.toHandle.y},J):L,toHandle:oe.toHandle,toPosition:q&&oe.toHandle?oe.toHandle.position:Au[X.position],toNode:oe.toHandle?l.get(oe.toHandle.nodeId):null,pointer:L};y(ye),ie=ye}function ae(le){if(!("touches"in le&&le.touches.length>0)){if(C){(R||W)&&F&&q&&g?.(F);let{inProgress:J,...oe}=ie,ue={...oe,toPosition:ie.toHandle?ie.toPosition:null};w?.(le,ue),i&&S?.(le,ue)}m(),cancelAnimationFrame(Y),P=!1,q=!1,F=null,W=null,T.removeEventListener("mousemove",Z),T.removeEventListener("mouseup",ae),T.removeEventListener("touchmove",Z),T.removeEventListener("touchend",ae)}}T.addEventListener("mousemove",Z),T.addEventListener("mouseup",ae),T.addEventListener("touchmove",Z),T.addEventListener("touchend",ae)}function ud(e,{handle:t,connectionMode:n,fromNodeId:o,fromHandleId:r,fromType:i,doc:s,lib:a,flowId:l,isValidConnection:c=cd,nodeLookup:d}){let f=i==="target",u=t?s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`):null,{x:m,y:b}=it(e),g=s.elementFromPoint(m,b),w=g?.classList.contains(`${a}-flow__handle`)?g:u,x={handleDomNode:w,isValid:!1,connection:null,toHandle:null};if(w){let S=ld(void 0,w),y=w.getAttribute("data-nodeid"),v=w.getAttribute("data-handleid"),_=w.classList.contains("connectable"),N=w.classList.contains("connectableend");if(!y||!S)return x;let A={source:f?y:o,sourceHandle:f?v:r,target:f?o:y,targetHandle:f?r:v};x.connection=A;let T=_&&N&&(n===an.Strict?f&&S==="source"||!f&&S==="target":y!==o||v!==r);x.isValid=T&&c(A),x.toHandle=ad(y,S,v,d,n,!0)}return x}var rs={onPointerDown:cb,isValid:ud};function dd({domNode:e,panZoom:t,getTransform:n,getViewScale:o}){let r=Re(e);function i({translateExtent:a,width:l,height:c,zoomStep:d=1,pannable:f=!0,zoomable:u=!0,inversePan:m=!1}){let b=y=>{if(y.sourceEvent.type!=="wheel"||!t)return;let v=n(),_=y.sourceEvent.ctrlKey&&po()?10:1,N=-y.sourceEvent.deltaY*(y.sourceEvent.deltaMode===1?.05:y.sourceEvent.deltaMode?1:.002)*d,A=v[2]*Math.pow(2,N*_);t.scaleTo(A)},g=[0,0],w=y=>{(y.sourceEvent.type==="mousedown"||y.sourceEvent.type==="touchstart")&&(g=[y.sourceEvent.clientX??y.sourceEvent.touches[0].clientX,y.sourceEvent.clientY??y.sourceEvent.touches[0].clientY])},x=y=>{let v=n();if(y.sourceEvent.type!=="mousemove"&&y.sourceEvent.type!=="touchmove"||!t)return;let _=[y.sourceEvent.clientX??y.sourceEvent.touches[0].clientX,y.sourceEvent.clientY??y.sourceEvent.touches[0].clientY],N=[_[0]-g[0],_[1]-g[1]];g=_;let A=o()*Math.max(v[2],Math.log(v[2]))*(m?-1:1),E={x:v[0]-N[0]*A,y:v[1]-N[1]*A},T=[[0,0],[l,c]];t.setViewportConstrained({x:E.x,y:E.y,zoom:v[2]},T,a)},S=ja().on("start",w).on("zoom",f?x:null).on("zoom.wheel",u?b:null);r.call(S,{})}function s(){r.on("zoom",null)}return{update:i,destroy:s,pointer:qe}}var is=e=>({x:e.x,y:e.y,zoom:e.k}),Xa=({x:e,y:t,zoom:n})=>ar.translate(e,t).scale(n),sn=(e,t)=>e.target.closest(`.${t}`),fd=(e,t)=>t===2&&Array.isArray(e)&&e.includes(2),ub=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,Ga=(e,t=0,n=ub,o=()=>{})=>{let r=typeof t=="number"&&t>0;return r||o(),r?e.transition().duration(t).ease(n).on("end",o):e},pd=e=>{let t=e.ctrlKey&&po()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*t};function db({zoomPanValues:e,noWheelClassName:t,d3Selection:n,d3Zoom:o,panOnScrollMode:r,panOnScrollSpeed:i,zoomOnPinch:s,onPanZoomStart:a,onPanZoom:l,onPanZoomEnd:c}){return d=>{if(sn(d,t))return d.ctrlKey&&d.preventDefault(),!1;d.preventDefault(),d.stopImmediatePropagation();let f=n.property("__zoom").k||1;if(d.ctrlKey&&s){let w=qe(d),x=pd(d),S=f*Math.pow(2,x);o.scaleTo(n,S,w,d);return}let u=d.deltaMode===1?20:1,m=r===Wt.Vertical?0:d.deltaX*u,b=r===Wt.Horizontal?0:d.deltaY*u;!po()&&d.shiftKey&&r!==Wt.Vertical&&(m=d.deltaY*u,b=0),o.translateBy(n,-(m/f)*i,-(b/f)*i,{internal:!0});let g=is(n.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?l?.(d,g):(e.isPanScrolling=!0,a?.(d,g)),e.panScrollTimeout=setTimeout(()=>{c?.(d,g),e.isPanScrolling=!1},150)}}function fb({noWheelClassName:e,preventScrolling:t,d3ZoomHandler:n}){return function(o,r){let i=o.type==="wheel",s=!t&&i&&!o.ctrlKey,a=sn(o,e);if(o.ctrlKey&&i&&a&&o.preventDefault(),s||a)return null;o.preventDefault(),n.call(this,o,r)}}function pb({zoomPanValues:e,onDraggingChange:t,onPanZoomStart:n}){return o=>{if(o.sourceEvent?.internal)return;let r=is(o.transform);e.mouseButton=o.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=r,o.sourceEvent?.type==="mousedown"&&t(!0),n&&n?.(o.sourceEvent,r)}}function hb({zoomPanValues:e,panOnDrag:t,onPaneContextMenu:n,onTransformChange:o,onPanZoom:r}){return i=>{e.usedRightMouseButton=!!(n&&fd(t,e.mouseButton??0)),i.sourceEvent?.sync||o([i.transform.x,i.transform.y,i.transform.k]),r&&!i.sourceEvent?.internal&&r?.(i.sourceEvent,is(i.transform))}}function mb({zoomPanValues:e,panOnDrag:t,panOnScroll:n,onDraggingChange:o,onPanZoomEnd:r,onPaneContextMenu:i}){return s=>{if(!s.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,i&&fd(t,e.mouseButton??0)&&!e.usedRightMouseButton&&s.sourceEvent&&i(s.sourceEvent),e.usedRightMouseButton=!1,o(!1),r)){let a=is(s.transform);e.prevViewport=a,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{r?.(s.sourceEvent,a)},n?150:0)}}}function gb({panActivationKeyPressed:e,zoomActivationKeyPressed:t,zoomOnScroll:n,zoomOnPinch:o,panOnDrag:r,panOnScroll:i,zoomOnDoubleClick:s,userSelectionActive:a,noWheelClassName:l,noPanClassName:c,lib:d,connectionInProgress:f}){return u=>{let m=t||n,b=o&&u.ctrlKey,g=u.type==="wheel";if(u.button===1&&u.type==="mousedown"&&(sn(u,`${d}-flow__node`)||sn(u,`${d}-flow__edge`)||sn(u,`${d}-flow__selection`)||sn(u,`${d}-flow__nodesselection`)))return!0;if(!r&&!m&&!i&&!s&&!o||a||f&&!g||sn(u,l)&&g||sn(u,c)&&(!g||i&&g&&!t)||!o&&u.ctrlKey&&g)return!1;if(!o&&u.type==="touchstart"&&u.touches?.length>1)return u.preventDefault(),!1;if(!m&&!i&&!b&&g||!r&&(u.type==="mousedown"||u.type==="touchstart")||Array.isArray(r)&&!r.includes(u.button)&&u.type==="mousedown")return!1;let w=Array.isArray(r)&&r.includes(u.button)||!u.button||u.button<=1;return(!u.ctrlKey||g||e)&&w}}function hd({domNode:e,minZoom:t,maxZoom:n,translateExtent:o,viewport:r,onPanZoom:i,onPanZoomStart:s,onPanZoomEnd:a,onDraggingChange:l}){let c={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},d=e.getBoundingClientRect(),f=[[0,0],[d.width,d.height]],u=typeof ResizeObserver<"u"?new ResizeObserver(B=>{let k=B[0];k?.contentRect&&(f=[[0,0],[k.contentRect.width,k.contentRect.height]])}):null;u?.observe(e);let m=ja().extent(()=>f).scaleExtent([t,n]).translateExtent(o),b=Re(e).call(m);v({x:r.x,y:r.y,zoom:so(r.zoom,t,n)},[[0,0],[d.width,d.height]],o);let g=b.on("wheel.zoom"),w=b.on("dblclick.zoom");m.wheelDelta(pd);async function x(B,k){return b?new Promise(I=>{m?.interpolate(k?.interpolate==="linear"?eo:to).transform(Ga(b,k?.duration,k?.ease,()=>I(!0)),B)}):!1}function S({noWheelClassName:B,noPanClassName:k,onPaneContextMenu:I,userSelectionActive:C,panOnScroll:D,panOnDrag:L,panOnScrollMode:P,panOnScrollSpeed:F,preventScrolling:q,zoomOnPinch:W,zoomOnScroll:te,zoomOnDoubleClick:X,panActivationKeyPressed:se=!1,zoomActivationKeyPressed:ce,lib:ie,onTransformChange:z,connectionInProgress:Z,paneClickDistance:ae,selectionOnDrag:le}){C&&!c.isZoomingOrPanning&&m.on("zoom",null);let J=D&&!ce&&!C;m.clickDistance(le?1/0:!rt(ae)||ae<0?0:ae);let oe=J?db({zoomPanValues:c,noWheelClassName:B,d3Selection:b,d3Zoom:m,panOnScrollMode:P,panOnScrollSpeed:F,zoomOnPinch:W,onPanZoomStart:s,onPanZoom:i,onPanZoomEnd:a}):fb({noWheelClassName:B,preventScrolling:q,d3ZoomHandler:g});b.on("wheel.zoom",oe,{passive:!1});let ue=pb({zoomPanValues:c,onDraggingChange:l,onPanZoomStart:s});m.on("start",ue);let re=hb({zoomPanValues:c,panOnDrag:L,onPaneContextMenu:!!I,onPanZoom:i,onTransformChange:z});m.on("zoom",re);let ye=mb({zoomPanValues:c,panOnDrag:L,panOnScroll:D,onPaneContextMenu:I,onPanZoomEnd:a,onDraggingChange:l});m.on("end",ye);let Me=gb({panActivationKeyPressed:se,zoomActivationKeyPressed:ce,panOnDrag:L,zoomOnScroll:te,panOnScroll:D,zoomOnDoubleClick:X,zoomOnPinch:W,userSelectionActive:C,noPanClassName:k,noWheelClassName:B,lib:ie,connectionInProgress:Z});m.filter(Me),X?b.on("dblclick.zoom",w):b.on("dblclick.zoom",null)}function y(){m.on("zoom",null),u?.disconnect()}async function v(B,k,I){let C=Xa(B),D=m?.constrain()(C,k,I);return D&&await x(D),D}async function _(B,k){let I=Xa(B);return await x(I,k),I}function N(B){if(b){let k=Xa(B),I=b.property("__zoom");(I.k!==B.zoom||I.x!==B.x||I.y!==B.y)&&m?.transform(b,k,null,{sync:!0})}}function A(){let B=b?Wa(b.node()):{x:0,y:0,k:1};return{x:B.x,y:B.y,zoom:B.k}}async function E(B,k){return b?new Promise(I=>{m?.interpolate(k?.interpolate==="linear"?eo:to).scaleTo(Ga(b,k?.duration,k?.ease,()=>I(!0)),B)}):!1}async function T(B,k){return b?new Promise(I=>{m?.interpolate(k?.interpolate==="linear"?eo:to).scaleBy(Ga(b,k?.duration,k?.ease,()=>I(!0)),B)}):!1}function Y(B){m?.scaleExtent(B)}function R(B){m?.translateExtent(B)}function H(B){let k=!rt(B)||B<0?0:B;m?.clickDistance(k)}return{update:S,destroy:y,setViewport:_,setViewportConstrained:v,getViewport:A,scaleTo:E,scaleBy:T,setScaleExtent:Y,setTranslateExtent:R,syncViewport:N,setClickDistance:H}}var cn;(function(e){e.Line="line",e.Handle="handle"})(cn||(cn={}));function yb({width:e,prevWidth:t,height:n,prevHeight:o,affectsX:r,affectsY:i}){let s=e-t,a=n-o,l=[s>0?1:s<0?-1:0,a>0?1:a<0?-1:0];return s&&r&&(l[0]=l[0]*-1),a&&i&&(l[1]=l[1]*-1),l}function Hu(e){let t=e.includes("right")||e.includes("left"),n=e.includes("bottom")||e.includes("top"),o=e.includes("left"),r=e.includes("top");return{isHorizontal:t,isVertical:n,affectsX:o,affectsY:r}}function on(e,t){return Math.max(0,t-e)}function rn(e,t){return Math.max(0,e-t)}function Yi(e,t,n){return Math.max(0,t-e,e-n)}function Bu(e,t){return e?!t:t}function bb(e,t,n,o,r,i,s,a){let{affectsX:l,affectsY:c}=t,{isHorizontal:d,isVertical:f}=t,u=d&&f,{xSnapped:m,ySnapped:b}=n,{minWidth:g,maxWidth:w,minHeight:x,maxHeight:S}=o,{x:y,y:v,width:_,height:N,aspectRatio:A}=e,E=Math.floor(d?m-e.pointerX:0),T=Math.floor(f?b-e.pointerY:0),Y=_+(l?-E:E),R=N+(c?-T:T),H=-i[0]*_,B=-i[1]*N,k=Yi(Y,g,w),I=Yi(R,x,S);if(s){let L=0,P=0;l&&E<0?L=on(y+E+H,s[0][0]):!l&&E>0&&(L=rn(y+Y+H,s[1][0])),c&&T<0?P=on(v+T+B,s[0][1]):!c&&T>0&&(P=rn(v+R+B,s[1][1])),k=Math.max(k,L),I=Math.max(I,P)}if(a){let L=0,P=0;l&&E>0?L=rn(y+E,a[0][0]):!l&&E<0&&(L=on(y+Y,a[1][0])),c&&T>0?P=rn(v+T,a[0][1]):!c&&T<0&&(P=on(v+R,a[1][1])),k=Math.max(k,L),I=Math.max(I,P)}if(r){if(d){let L=Yi(Y/A,x,S)*A;if(k=Math.max(k,L),s){let P=0;!l&&!c||l&&!c&&u?P=rn(v+B+Y/A,s[1][1])*A:P=on(v+B+(l?E:-E)/A,s[0][1])*A,k=Math.max(k,P)}if(a){let P=0;!l&&!c||l&&!c&&u?P=on(v+Y/A,a[1][1])*A:P=rn(v+(l?E:-E)/A,a[0][1])*A,k=Math.max(k,P)}}if(f){let L=Yi(R*A,g,w)/A;if(I=Math.max(I,L),s){let P=0;!l&&!c||c&&!l&&u?P=rn(y+R*A+H,s[1][0])/A:P=on(y+(c?T:-T)*A+H,s[0][0])/A,I=Math.max(I,P)}if(a){let P=0;!l&&!c||c&&!l&&u?P=on(y+R*A,a[1][0])/A:P=rn(y+(c?T:-T)*A,a[0][0])/A,I=Math.max(I,P)}}}T=T+(T<0?I:-I),E=E+(E<0?k:-k),r&&(u?Y>R*A?T=(Bu(l,c)?-E:E)/A:E=(Bu(l,c)?-T:T)*A:d?(T=E/A,c=l):(E=T*A,l=c));let C=l?y+E:y,D=c?v+T:v;return{width:_+(l?-E:E),height:N+(c?-T:T),x:i[0]*E*(l?-1:1)+C,y:i[1]*T*(c?-1:1)+D}}var md={width:0,height:0,x:0,y:0},wb={...md,pointerX:0,pointerY:0,aspectRatio:1};function xb(e,t,n){let o=t.position.x+e.position.x,r=t.position.y+e.position.y,i=e.measured.width??0,s=e.measured.height??0,a=n[0]*i,l=n[1]*s;return[[o-a,r-l],[o+i-a,r+s-l]]}function gd({domNode:e,nodeId:t,getStoreItems:n,onChange:o,onEnd:r}){let i=Re(e),s={controlDirection:Hu("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function a({controlPosition:c,boundaries:d,keepAspectRatio:f,resizeDirection:u,onResizeStart:m,onResize:b,onResizeEnd:g,shouldResize:w}){let x={...md},S={...wb};s={boundaries:d,resizeDirection:u,keepAspectRatio:f,controlDirection:Hu(c)};let y,v=null,_=[],N,A,E,T=xa().on("start",Y=>{let{nodeLookup:R,transform:H,snapGrid:B,snapToGrid:k,nodeOrigin:I,paneDomNode:C}=n();if(y=R.get(t),!y)return;v=C?.getBoundingClientRect()??null;let{xSnapped:D,ySnapped:L}=lr(Y.sourceEvent,{transform:H,snapGrid:B,snapToGrid:k,containerBounds:v});x={width:y.measured.width??0,height:y.measured.height??0,x:y.position.x??0,y:y.position.y??0},S={...x,pointerX:D,pointerY:L,aspectRatio:x.width/x.height},N=void 0,A=Mn(y.extent)?y.extent:void 0,y.parentId&&(y.extent==="parent"||y.expandParent)&&(N=R.get(y.parentId)),N&&y.extent==="parent"&&(A=[[0,0],[N.measured.width,N.measured.height]]),_=[],E=void 0;for(let[P,F]of R)if(F.parentId===t&&(_.push({id:P,position:{...F.position},extent:F.extent}),F.extent==="parent"||F.expandParent)){let q=xb(F,y,F.origin??I);E?E=[[Math.min(q[0][0],E[0][0]),Math.min(q[0][1],E[0][1])],[Math.max(q[1][0],E[1][0]),Math.max(q[1][1],E[1][1])]]:E=q}m?.(Y,{...x})}).on("drag",Y=>{let{transform:R,snapGrid:H,snapToGrid:B,nodeOrigin:k}=n(),I=lr(Y.sourceEvent,{transform:R,snapGrid:H,snapToGrid:B,containerBounds:v}),C=[];if(!y)return;let{x:D,y:L,width:P,height:F}=x,q={},W=y.origin??k,{width:te,height:X,x:se,y:ce}=bb(S,s.controlDirection,I,s.boundaries,s.keepAspectRatio,W,A,E),ie=te!==P,z=X!==F,Z=se!==D&&ie,ae=ce!==L&&z;if(!Z&&!ae&&!ie&&!z)return;let le={prevValues:{...x},startX:S.x,startY:S.y,childNodes:_.map(re=>({...re,position:{...re.position}}))};if((Z||ae||W[0]===1||W[1]===1)&&(q.x=Z?se:x.x,q.y=ae?ce:x.y,x.x=q.x,x.y=q.y,_.length>0)){let re=se-D,ye=ce-L;for(let Me of _)Me.position={x:Me.position.x-re+W[0]*(te-P),y:Me.position.y-ye+W[1]*(X-F)},C.push(Me)}if((ie||z)&&(q.width=ie&&(!s.resizeDirection||s.resizeDirection==="horizontal")?te:x.width,q.height=z&&(!s.resizeDirection||s.resizeDirection==="vertical")?X:x.height,x.width=q.width,x.height=q.height),N&&y.expandParent){let re=W[0]*(q.width??0);q.x&&q.x<re&&(x.x=re,S.x=S.x-(q.x-re));let ye=W[1]*(q.height??0);q.y&&q.y<ye&&(x.y=ye,S.y=S.y-(q.y-ye))}let J=yb({width:x.width,prevWidth:P,height:x.height,prevHeight:F,affectsX:s.controlDirection.affectsX,affectsY:s.controlDirection.affectsY}),oe={...x,direction:J};if(w?.(Y,oe)===!1){x=le.prevValues,S.x=le.startX,S.y=le.startY,_.forEach((re,ye)=>{re.position=le.childNodes[ye].position});return}b?.(Y,oe),o(q,C)}).on("end",Y=>{g?.(Y,{...x}),r?.({...x})});i.call(T)}function l(){i.on(".drag",null)}return{update:a,destroy:l}}var Md=Os(require("react"),1),Id=Os(Nd(),1);var Ed={},_d=e=>{let t,n=new Set,o=(d,f)=>{let u=typeof d=="function"?d(t):d;if(!Object.is(u,t)){let m=t;t=f??(typeof u!="object"||u===null)?u:Object.assign({},t,u),n.forEach(b=>b(t,m))}},r=()=>t,l={setState:o,getState:r,getInitialState:()=>c,subscribe:d=>(n.add(d),()=>n.delete(d)),destroy:()=>{(Ed.env?Ed.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},c=t=e(o,r,l);return l},Cd=e=>e?_d(e):_d;var{useDebugValue:zb}=Md.default,{useSyncExternalStoreWithSelector:Hb}=Id.default,Bb=e=>e;function kl(e,t=Bb,n){let o=Hb(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,n);return zb(o),o}var Ad=(e,t)=>{let n=Cd(e),o=(r,i=t)=>kl(n,r,i);return Object.assign(o,n),o},Td=(e,t)=>e?Ad(e,t):Ad;function Se(e,t){if(Object.is(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;if(e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(let[o,r]of e)if(!Object.is(r,t.get(o)))return!1;return!0}if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let o of e)if(!t.has(o))return!1;return!0}let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;for(let o of n)if(!Object.prototype.hasOwnProperty.call(t,o)||!Object.is(e[o],t[o]))return!1;return!0}var Vb=require("react-dom"),us=(0,O.createContext)(null),Fb=us.Provider,rf=Ze.error001("react");function ge(e,t){let n=(0,O.useContext)(us);if(n===null)throw new Error(rf);return kl(n,e,t)}function xe(){let e=(0,O.useContext)(us);if(e===null)throw new Error(rf);return(0,O.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var Dd={display:"none"},Kb={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},sf="react-flow__node-desc",af="react-flow__edge-desc",qb="react-flow__aria-live",Yb=e=>e.ariaLiveMessage,Wb=e=>e.ariaLabelConfig;function jb({rfId:e}){let t=ge(Yb);return(0,$.jsx)("div",{id:`${qb}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:Kb,children:t})}function Ub({rfId:e,disableKeyboardA11y:t}){let n=ge(Wb);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)("div",{id:`${sf}-${e}`,style:Dd,children:t?n["node.a11yDescription.default"]:n["node.a11yDescription.keyboardDisabled"]}),(0,$.jsx)("div",{id:`${af}-${e}`,style:Dd,children:n["edge.a11yDescription.default"]}),!t&&(0,$.jsx)(jb,{rfId:e})]})}var ds=(0,O.forwardRef)(({position:e="top-left",children:t,className:n,style:o,...r},i)=>{let s=`${e}`.split("-");return(0,$.jsx)("div",{className:Ee(["react-flow__panel",n,...s]),style:o,ref:i,...r,children:t})});ds.displayName="Panel";var Od="https://reactflow.dev?utm_source=attribution";function Xb({proOptions:e,position:t="bottom-right"}){return(0,O.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,$.jsx)(ds,{position:t,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${Od}`,children:(0,$.jsx)("a",{href:Od,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var Gb=e=>{let t=[],n=[];for(let[,o]of e.nodeLookup)o.selected&&t.push(o.internals.userNode);for(let[,o]of e.edgeLookup)o.selected&&n.push(o);return{selectedNodes:t,selectedEdges:n}},as=e=>e.id;function Zb(e,t){return Se(e.selectedNodes.map(as),t.selectedNodes.map(as))&&Se(e.selectedEdges.map(as),t.selectedEdges.map(as))}function Jb({onSelectionChange:e}){let t=xe(),{selectedNodes:n,selectedEdges:o}=ge(Gb,Zb);return(0,O.useEffect)(()=>{let r={nodes:n,edges:o};e?.(r),t.getState().onSelectionChangeHandlers.forEach(i=>i(r))},[n,o,e]),null}var Qb=e=>!!e.onSelectionChangeHandlers;function e0({onSelectionChange:e}){let t=ge(Qb);return e||t?(0,$.jsx)(Jb,{onSelectionChange:e}):null}var lf=[0,0],t0={x:0,y:0,zoom:1},n0=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],Pd=[...n0,"rfId"],o0=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),$d={translateExtent:ao,nodeOrigin:lf,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function r0(e){let{setNodes:t,setEdges:n,setMinZoom:o,setMaxZoom:r,setTranslateExtent:i,setNodeExtent:s,reset:a,setDefaultNodesAndEdges:l}=ge(o0,Se),c=xe();(0,O.useEffect)(()=>(l(e.defaultNodes,e.defaultEdges),()=>{d.current=$d,a()}),[]);let d=(0,O.useRef)($d);return(0,O.useEffect)(()=>{for(let f of Pd){let u=e[f],m=d.current[f];u!==m&&(typeof e[f]>"u"||(f==="nodes"?t(u):f==="edges"?n(u):f==="minZoom"?o(u):f==="maxZoom"?r(u):f==="translateExtent"?i(u):f==="nodeExtent"?s(u):f==="ariaLabelConfig"?c.setState({ariaLabelConfig:Uu(u)}):f==="fitView"?c.setState({fitViewQueued:u}):f==="fitViewOptions"?c.setState({fitViewOptions:u}):c.setState({[f]:u})))}d.current=e},Pd.map(f=>e[f])),null}function Ld(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function i0(e){let[t,n]=(0,O.useState)(e==="system"?null:e);return(0,O.useEffect)(()=>{if(e!=="system"){n(e);return}let o=Ld(),r=()=>n(o?.matches?"dark":"light");return r(),o?.addEventListener("change",r),()=>{o?.removeEventListener("change",r)}},[e]),t!==null?t:Ld()?.matches?"dark":"light"}var Rd=typeof document<"u"?document:null;function pr(e=null,t={target:Rd,actInsideInputWithModifier:!0}){let[n,o]=(0,O.useState)(!1),r=(0,O.useRef)(!1),i=(0,O.useRef)(new Set([])),[s,a]=(0,O.useMemo)(()=>{if(e!==null){let c=(Array.isArray(e)?e:[e]).filter(f=>typeof f=="string").map(f=>f.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),d=c.reduce((f,u)=>f.concat(...u),[]);return[c,d]}return[[],[]]},[e]);return(0,O.useEffect)(()=>{let l=t?.target??Rd,c=t?.actInsideInputWithModifier??!0;if(e!==null){let d=m=>{if(r.current=m.ctrlKey||m.metaKey||m.shiftKey||m.altKey,(!r.current||r.current&&!c)&&pl(m))return!1;let g=Hd(m.code,a);if(i.current.add(m[g]),zd(s,i.current,!1)){let w=m.composedPath?.()?.[0]||m.target,x=w?.nodeName==="BUTTON"||w?.nodeName==="A";t.preventDefault!==!1&&(r.current||!x)&&m.preventDefault(),o(!0)}},f=m=>{let b=Hd(m.code,a);zd(s,i.current,!0)?(o(!1),i.current.clear()):i.current.delete(m[b]),m.key==="Meta"&&i.current.clear(),r.current=!1},u=()=>{i.current.clear(),o(!1)};return l?.addEventListener("keydown",d),l?.addEventListener("keyup",f),window.addEventListener("blur",u),window.addEventListener("contextmenu",u),()=>{l?.removeEventListener("keydown",d),l?.removeEventListener("keyup",f),window.removeEventListener("blur",u),window.removeEventListener("contextmenu",u)}}},[e,o]),n}function zd(e,t,n){return e.filter(o=>n||o.length===t.size).some(o=>o.every(r=>t.has(r)))}function Hd(e,t){return t.includes(e)?"code":"key"}var s0=()=>{let e=xe();return(0,O.useMemo)(()=>({zoomIn:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1.2,t):!1},zoomOut:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1/1.2,t):!1},zoomTo:async(t,n)=>{let{panZoom:o}=e.getState();return o?o.scaleTo(t,n):!1},getZoom:()=>e.getState().transform[2],setViewport:async(t,n)=>{let{transform:[o,r,i],panZoom:s}=e.getState();return s?(await s.setViewport({x:t.x??o,y:t.y??r,zoom:t.zoom??i},n),!0):!1},getViewport:()=>{let[t,n,o]=e.getState().transform;return{x:t,y:n,zoom:o}},setCenter:async(t,n,o)=>e.getState().setCenter(t,n,o),fitBounds:async(t,n)=>{let{width:o,height:r,minZoom:i,maxZoom:s,panZoom:a}=e.getState(),l=dr(t,o,r,i,s,n?.padding??.1);return a?(await a.setViewport(l,{duration:n?.duration,ease:n?.ease,interpolate:n?.interpolate}),!0):!1},screenToFlowPosition:(t,n={})=>{let{transform:o,snapGrid:r,snapToGrid:i,domNode:s}=e.getState();if(!s)return t;let{x:a,y:l}=s.getBoundingClientRect(),c={x:t.x-a,y:t.y-l},d=n.snapGrid??r,f=n.snapToGrid??i;return fo(c,o,f,d)},flowToScreenPosition:t=>{let{transform:n,domNode:o}=e.getState();if(!o)return t;let{x:r,y:i}=o.getBoundingClientRect(),s=An(t,n);return{x:s.x+r,y:s.y+i}}}),[])};function cf(e,t){let n=[],o=new Map,r=[];for(let i of e)if(i.type==="add"){r.push(i);continue}else if(i.type==="remove"||i.type==="replace")o.set(i.id,[i]);else{let s=o.get(i.id);s?s.push(i):o.set(i.id,[i])}for(let i of t){let s=o.get(i.id);if(!s){n.push(i);continue}if(s[0].type==="remove")continue;if(s[0].type==="replace"){n.push({...s[0].item});continue}let a={...i};for(let l of s)a0(l,a);n.push(a)}return r.length&&r.forEach(i=>{i.index!==void 0?n.splice(i.index,0,{...i.item}):n.push({...i.item})}),n}function a0(e,t){switch(e.type){case"select":{t.selected=e.selected;break}case"position":{typeof e.position<"u"&&(t.position=e.position),typeof e.dragging<"u"&&(t.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(t.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(t.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(t.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(t.resizing=e.resizing);break}}}function uf(e,t){return cf(e,t)}function df(e,t){return cf(e,t)}function In(e,t){return{id:e,type:"select",selected:t}}function mo(e,t=new Set){let n=[];for(let[o,r]of e){let i=t.has(o);!(r.selected===void 0&&!i)&&r.selected!==i&&n.push(In(r.id,i))}return n}function Bd({items:e=[],lookup:t}){let n=[],o=new Map(e.map(r=>[r.id,r]));for(let[r,i]of e.entries()){let s=t.get(i.id),a=s?.internals?.userNode??s;a!==void 0&&a!==i&&n.push({id:i.id,item:i,type:"replace"}),a===void 0&&n.push({item:i,type:"add",index:r})}for(let[r]of t)o.get(r)===void 0&&n.push({id:r,type:"remove"});return n}function Vd(e){return{id:e.id,type:"remove"}}var l0=al("React Flow","https://reactflow.dev/");function El(e,t,n={}){return Zu(e,t,{...n,onError:n.onError??l0})}var Fd=e=>Vu(e),c0=e=>tl(e);function ff(e){return(0,O.forwardRef)(e)}var pf=typeof window<"u"?O.useLayoutEffect:O.useEffect;function Kd(e){let[t,n]=(0,O.useState)(BigInt(0)),[o]=(0,O.useState)(()=>u0(()=>n(r=>r+BigInt(1))));return pf(()=>{let r=o.get();r.length&&(e(r),o.reset())},[t]),o}function u0(e){let t=[];return{get:()=>t,reset:()=>{t=[]},push:n=>{t.push(n),e()}}}var hf=(0,O.createContext)(null);function d0({children:e}){let t=xe(),n=(0,O.useCallback)(a=>{let{nodes:l=[],setNodes:c,hasDefaultNodes:d,onNodesChange:f,nodeLookup:u,fitViewQueued:m,onNodesChangeMiddlewareMap:b}=t.getState(),g=l;for(let x of a)g=typeof x=="function"?x(g):x;let w=Bd({items:g,lookup:u});for(let x of b.values())w=x(w);d&&c(g),w.length>0?f?.(w):m&&window.requestAnimationFrame(()=>{let{fitViewQueued:x,nodes:S,setNodes:y}=t.getState();x&&y(S)})},[]),o=Kd(n),r=(0,O.useCallback)(a=>{let{edges:l=[],setEdges:c,hasDefaultEdges:d,onEdgesChange:f,edgeLookup:u}=t.getState(),m=l;for(let b of a)m=typeof b=="function"?b(m):b;d?c(m):f&&f(Bd({items:m,lookup:u}))},[]),i=Kd(r),s=(0,O.useMemo)(()=>({nodeQueue:o,edgeQueue:i}),[]);return(0,$.jsx)(hf.Provider,{value:s,children:e})}function f0(){let e=(0,O.useContext)(hf);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var p0=e=>!!e.panZoom;function hr(){let e=s0(),t=xe(),n=f0(),o=ge(p0),r=(0,O.useMemo)(()=>{let i=f=>t.getState().nodeLookup.get(f),s=f=>{n.nodeQueue.push(f)},a=f=>{n.edgeQueue.push(f)},l=f=>{let{nodeLookup:u,nodeOrigin:m}=t.getState(),b=Fd(f)?f:u.get(f.id),g=b.parentId?cl(b.position,b.measured,b.parentId,u,m):b.position,w={...b,position:g,width:b.measured?.width??b.width,height:b.measured?.height??b.height};return co(w,b.parentId?void 0:m)},c=(f,u,m={replace:!1})=>{s(b=>b.map(g=>{if(g.id===f){let w=typeof u=="function"?u(g):u;return m.replace&&Fd(w)?w:{...g,...w}}return g}))},d=(f,u,m={replace:!1})=>{a(b=>b.map(g=>{if(g.id===f){let w=typeof u=="function"?u(g):u;return m.replace&&c0(w)?w:{...g,...w}}return g}))};return{getNodes:()=>t.getState().nodes.map(f=>({...f})),getNode:f=>i(f)?.internals.userNode,getInternalNode:i,getEdges:()=>{let{edges:f=[]}=t.getState();return f.map(u=>({...u}))},getEdge:f=>t.getState().edgeLookup.get(f),setNodes:s,setEdges:a,addNodes:f=>{let u=Array.isArray(f)?f:[f];n.nodeQueue.push(m=>[...m,...u])},addEdges:f=>{let u=Array.isArray(f)?f:[f];n.edgeQueue.push(m=>[...m,...u])},toObject:()=>{let{nodes:f=[],edges:u=[],transform:m}=t.getState(),[b,g,w]=m;return{nodes:f.map(x=>({...x})),edges:u.map(x=>({...x})),viewport:{x:b,y:g,zoom:w}}},deleteElements:async({nodes:f=[],edges:u=[]})=>{let{nodes:m,edges:b,onNodesDelete:g,onEdgesDelete:w,triggerNodeChanges:x,triggerEdgeChanges:S,onDelete:y,onBeforeDelete:v}=t.getState(),{nodes:_,edges:N}=await qu({nodesToRemove:f,edgesToRemove:u,nodes:m,edges:b,onBeforeDelete:v}),A=N.length>0,E=_.length>0;if(A){let T=N.map(Vd);w?.(N),S(T)}if(E){let T=_.map(Vd);g?.(_),x(T)}return(E||A)&&y?.({nodes:_,edges:N}),{deletedNodes:_,deletedEdges:N}},getIntersectingNodes:(f,u=!0,m)=>{let b=sl(f),g=b?f:l(f),w=m!==void 0;if(!g)return[];let{nodeOrigin:x}=t.getState();return(m||t.getState().nodes).filter(S=>{let y=t.getState().nodeLookup.get(S.id);if(y&&!b&&(S.id===f.id||!y.internals.positionAbsolute))return!1;let v=co(w?S:y,x),_=ur(v,g);return u&&_>0||_>=v.width*v.height||_>=g.width*g.height})},isNodeIntersecting:(f,u,m=!0)=>{let g=sl(f)?f:l(f);if(!g)return!1;let w=ur(g,u);return m&&w>0||w>=u.width*u.height||w>=g.width*g.height},updateNode:c,updateNodeData:(f,u,m={replace:!1})=>{c(f,b=>{let g=typeof u=="function"?u(b):u;return m.replace?{...b,data:g}:{...b,data:{...b.data,...g}}},m)},updateEdge:d,updateEdgeData:(f,u,m={replace:!1})=>{d(f,b=>{let g=typeof u=="function"?u(b):u;return m.replace?{...b,data:g}:{...b,data:{...b.data,...g}}},m)},getNodesBounds:f=>{let{nodeLookup:u,nodeOrigin:m}=t.getState();return ol(f,{nodeLookup:u,nodeOrigin:m})},getHandleConnections:({type:f,id:u,nodeId:m})=>Array.from(t.getState().connectionLookup.get(`${m}-${f}${u?`-${u}`:""}`)?.values()??[]),getNodeConnections:({type:f,handleId:u,nodeId:m})=>Array.from(t.getState().connectionLookup.get(`${m}${f?u?`-${f}-${u}`:`-${f}`:""}`)?.values()??[]),fitView:async f=>{let u=t.getState().fitViewResolver??ju();return t.setState({fitViewQueued:!0,fitViewOptions:f,fitViewResolver:u}),n.nodeQueue.push(m=>[...m]),u.promise}}},[]);return(0,O.useMemo)(()=>({...r,...e,viewportInitialized:o}),[o])}var qd=e=>e.selected,h0=typeof window<"u"?window:void 0;function m0({deleteKeyCode:e,multiSelectionKeyCode:t}){let n=xe(),{deleteElements:o}=hr(),r=pr(e,{actInsideInputWithModifier:!1}),i=pr(t,{target:h0});(0,O.useEffect)(()=>{if(r){let{edges:s,nodes:a}=n.getState();o({nodes:a.filter(qd),edges:s.filter(qd)}),n.setState({nodesSelectionActive:!1})}},[r]),(0,O.useEffect)(()=>{n.setState({multiSelectionActive:i})},[i])}function g0(e){let t=xe();(0,O.useEffect)(()=>{let n=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let o=Zi(e.current);(o.height===0||o.width===0)&&t.getState().onError?.("004",Ze.error004()),t.setState({width:o.width||500,height:o.height||500})};if(e.current){n(),window.addEventListener("resize",n);let o=new ResizeObserver(()=>n());return o.observe(e.current),()=>{window.removeEventListener("resize",n),o.disconnect()}}},[])}var fs={position:"absolute",width:"100%",height:"100%",top:0,left:0},y0=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function b0({onPaneContextMenu:e,zoomOnScroll:t=!0,zoomOnPinch:n=!0,panOnScroll:o=!1,panActivationKeyPressed:r,panOnScrollSpeed:i=.5,panOnScrollMode:s=Wt.Free,zoomOnDoubleClick:a=!0,panOnDrag:l=!0,defaultViewport:c,translateExtent:d,minZoom:f,maxZoom:u,zoomActivationKeyCode:m,preventScrolling:b=!0,children:g,noWheelClassName:w,noPanClassName:x,onViewportChange:S,isControlledViewport:y,paneClickDistance:v,selectionOnDrag:_}){let N=xe(),A=(0,O.useRef)(null),{userSelectionActive:E,lib:T,connectionInProgress:Y}=ge(y0,Se),R=pr(m),H=(0,O.useRef)();g0(A);let B=(0,O.useCallback)(k=>{S?.({x:k[0],y:k[1],zoom:k[2]}),y||N.setState({transform:k})},[S,y]);return(0,O.useEffect)(()=>{if(A.current){H.current=hd({domNode:A.current,minZoom:f,maxZoom:u,translateExtent:d,viewport:c,onDraggingChange:D=>N.setState(L=>L.paneDragging===D?L:{paneDragging:D}),onPanZoomStart:(D,L)=>{let{onViewportChangeStart:P,onMoveStart:F}=N.getState();F?.(D,L),P?.(L)},onPanZoom:(D,L)=>{let{onViewportChange:P,onMove:F}=N.getState();F?.(D,L),P?.(L)},onPanZoomEnd:(D,L)=>{let{onViewportChangeEnd:P,onMoveEnd:F}=N.getState();F?.(D,L),P?.(L)}});let{x:k,y:I,zoom:C}=H.current.getViewport();return N.setState({panZoom:H.current,transform:[k,I,C],domNode:A.current.closest(".react-flow")}),()=>{H.current?.destroy()}}},[]),(0,O.useEffect)(()=>{H.current?.update({onPaneContextMenu:e,zoomOnScroll:t,zoomOnPinch:n,panOnScroll:o,panActivationKeyPressed:r,panOnScrollSpeed:i,panOnScrollMode:s,zoomOnDoubleClick:a,panOnDrag:l,zoomActivationKeyPressed:R,preventScrolling:b,noPanClassName:x,userSelectionActive:E,noWheelClassName:w,lib:T,onTransformChange:B,connectionInProgress:Y,selectionOnDrag:_,paneClickDistance:v})},[e,t,n,o,r,i,s,a,l,R,b,x,E,w,T,B,Y,_,v]),(0,$.jsx)("div",{className:"react-flow__renderer",ref:A,style:fs,children:g})}var w0=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function x0(){let{userSelectionActive:e,userSelectionRect:t}=ge(w0,Se);return e&&t?(0,$.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:t.width,height:t.height,transform:`translate(${t.x}px, ${t.y}px)`}}):null}var Sl=(e,t)=>n=>{n.target===t.current&&e?.(n)},v0=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function k0({isSelecting:e,selectionKeyPressed:t,selectionMode:n=En.Full,panOnDrag:o,autoPanOnSelection:r,paneClickDistance:i,selectionOnDrag:s,onSelectionStart:a,onSelectionEnd:l,onPaneClick:c,onPaneContextMenu:d,onPaneScroll:f,onPaneMouseEnter:u,onPaneMouseMove:m,onPaneMouseLeave:b,children:g}){let w=(0,O.useRef)(0),x=xe(),{userSelectionActive:S,elementsSelectable:y,dragging:v,panBy:_,autoPanSpeed:N}=ge(v0,Se),A=y&&(e||S),E=(0,O.useRef)(null),T=(0,O.useRef)(),Y=(0,O.useRef)(new Set),R=(0,O.useRef)(new Set),H=(0,O.useRef)(!1),B=(0,O.useRef)(!1),k=(0,O.useRef)({x:0,y:0}),I=(0,O.useRef)(!1),C=z=>{if(B.current||H.current||x.getState().connection.inProgress){B.current=!1,H.current=!1;return}let{connectionClickStartHandle:Z,connection:ae,onClickConnectEnd:le,resetSelectedElements:J}=x.getState();if(Z){let oe=structuredClone(ae);delete oe.inProgress,oe.toPosition=oe.toHandle?oe.toHandle.position:null,le?.(z.nativeEvent,oe),x.setState({connectionClickStartHandle:null})}c?.(z),J(),x.setState({nodesSelectionActive:!1})},D=z=>{if(Array.isArray(o)&&o?.includes(2)){z.preventDefault();return}d?.(z)},L=f?z=>f(z):void 0,P=z=>{B.current&&(z.stopPropagation(),B.current=!1)},F=z=>{if(z.pointerType==="touch"&&o!==!1&&!t)return;let{domNode:Z,transform:ae}=x.getState();if(T.current=Z?.getBoundingClientRect(),!T.current)return;let le=z.target===E.current;if(!le&&!!z.target.closest(".nokey")||!e||!(s&&le||t)||z.button!==0||!z.isPrimary)return;z.target?.setPointerCapture?.(z.pointerId),B.current=!1;let{x:ue,y:re}=it(z.nativeEvent,T.current),ye=fo({x:ue,y:re},ae);x.setState({userSelectionRect:{width:0,height:0,startX:ye.x,startY:ye.y,x:ue,y:re}}),le||(z.stopPropagation(),z.preventDefault())};function q(z,Z){let{userSelectionRect:ae}=x.getState();if(!ae)return;let{transform:le,nodeLookup:J,edgeLookup:oe,connectionLookup:ue,triggerNodeChanges:re,triggerEdgeChanges:ye,defaultEdgeOptions:Me}=x.getState(),Je={x:ae.startX,y:ae.startY},{x:We,y:je}=An(Je,le),Ue={startX:Je.x,startY:Je.y,x:z<We?z:We,y:Z<je?Z:je,width:Math.abs(z-We),height:Math.abs(Z-je)},$t=Y.current,Qe=R.current;Y.current=new Set(ji(J,Ue,le,n===En.Partial,!0).map(Fe=>Fe.id)),R.current=new Set;let Lt=Me?.selectable??!0;for(let Fe of Y.current){let et=ue.get(Fe);if(et)for(let{edgeId:me}of et.values()){let tt=oe.get(me);tt&&(tt.selectable??Lt)&&R.current.add(me)}}if(!ul($t,Y.current)){let Fe=mo(J,Y.current);re(Fe)}if(!ul(Qe,R.current)){let Fe=mo(oe,R.current);ye(Fe)}x.setState({userSelectionRect:Ue,userSelectionActive:!0,nodesSelectionActive:!1})}function W(){if(!r||!T.current)return;let[z,Z]=Ui(k.current,T.current,N);_({x:z,y:Z}).then(ae=>{if(!B.current||!ae){w.current=requestAnimationFrame(W);return}let{x:le,y:J}=k.current;q(le,J),w.current=requestAnimationFrame(W)})}let te=()=>{cancelAnimationFrame(w.current),w.current=0,I.current=!1};(0,O.useEffect)(()=>()=>te(),[]);let X=z=>{let{userSelectionRect:Z,transform:ae,resetSelectedElements:le}=x.getState();if(!T.current||!Z)return;let{x:J,y:oe}=it(z.nativeEvent,T.current);k.current={x:J,y:oe};let ue=An({x:Z.startX,y:Z.startY},ae);if(!B.current){let re=t?0:i;if(Math.hypot(J-ue.x,oe-ue.y)<=re)return;le(),a?.(z)}B.current=!0,I.current||(W(),I.current=!0),q(J,oe)},se=z=>{if(!A){z.target===E.current&&x.getState().connection.inProgress&&(H.current=!0);return}z.button===0&&(z.target?.releasePointerCapture?.(z.pointerId),!S&&z.target===E.current&&x.getState().userSelectionRect&&C?.(z),x.setState({userSelectionActive:!1,userSelectionRect:null}),B.current&&(l?.(z),x.setState({nodesSelectionActive:Y.current.size>0})),te())},ce=z=>{z.target?.releasePointerCapture?.(z.pointerId),te()},ie=o===!0||Array.isArray(o)&&o.includes(0);return(0,$.jsxs)("div",{className:Ee(["react-flow__pane",{draggable:ie,dragging:v,selection:e}]),onClick:A?void 0:Sl(C,E),onContextMenu:Sl(D,E),onWheel:Sl(L,E),onPointerEnter:A?void 0:u,onPointerMove:A?X:m,onPointerUp:se,onPointerCancel:A?ce:void 0,onPointerDownCapture:A?F:void 0,onClickCapture:A?P:void 0,onPointerLeave:b,ref:E,style:fs,children:[g,(0,$.jsx)(x0,{})]})}function _l({id:e,store:t,unselect:n=!1,nodeRef:o}){let{addSelectedNodes:r,unselectNodesAndEdges:i,multiSelectionActive:s,nodeLookup:a,onError:l}=t.getState(),c=a.get(e);if(!c){l?.("012",Ze.error012(e));return}t.setState({nodesSelectionActive:!1}),c.selected?(n||c.selected&&s)&&(i({nodes:[c],edges:[]}),requestAnimationFrame(()=>o?.current?.blur())):r([e])}function mf({nodeRef:e,disabled:t=!1,noDragClassName:n,handleSelector:o,nodeId:r,isSelectable:i,nodeClickDistance:s}){let a=xe(),[l,c]=(0,O.useState)(!1),d=(0,O.useRef)();return(0,O.useEffect)(()=>{if(!t)return d.current=sd({getStoreItems:()=>a.getState(),onNodeMouseDown:f=>{_l({id:f,store:a,nodeRef:e})},onDragStart:()=>{c(!0)},onDragStop:()=>{c(!1)}}),()=>{d.current?.destroy(),d.current=void 0}},[t,a,e]),(0,O.useEffect)(()=>{t||!e.current||!d.current||d.current.update({noDragClassName:n,handleSelector:o,domNode:e.current,isSelectable:i,nodeId:r,nodeClickDistance:s})},[n,o,t,i,e,r,s]),l}var S0=e=>t=>t.selected&&(t.draggable||e&&typeof t.draggable>"u");function gf(){let e=xe();return(0,O.useCallback)(n=>{let{nodeExtent:o,snapToGrid:r,snapGrid:i,nodesDraggable:s,onError:a,updateNodePositions:l,nodeLookup:c,nodeOrigin:d}=e.getState(),f=new Map,u=S0(s),m=r?i[0]:5,b=r?i[1]:5,g=n.direction.x*m*n.factor,w=n.direction.y*b*n.factor;for(let[,x]of c){if(!u(x))continue;let S={x:x.internals.positionAbsolute.x+g,y:x.internals.positionAbsolute.y+w};r&&(S=uo(S,i));let{position:y,positionAbsolute:v}=rl({nodeId:x.id,nextPosition:S,nodeLookup:c,nodeExtent:o,nodeOrigin:d,onError:a});x.position=y,x.internals.positionAbsolute=v,f.set(x.id,x)}l(f)},[])}var Cl=(0,O.createContext)(null),N0=Cl.Provider;Cl.Consumer;var yf=()=>(0,O.useContext)(Cl),_0=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),bf=(0,O.createContext)(null);function E0({children:e}){let t=ge(_0,Se);return(0,$.jsx)(bf.Provider,{value:t,children:e})}function C0(){let e=(0,O.useContext)(bf);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var A0={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},M0=(e,t,n)=>o=>{let{connectionClickStartHandle:r,connectionMode:i,connection:s}=o,{fromHandle:a,toHandle:l,isValid:c}=s;if(!a&&!r)return A0;let d=l?.nodeId===e&&l?.id===t&&l?.type===n;return{connectingFrom:a?.nodeId===e&&a?.id===t&&a?.type===n,connectingTo:d,clickConnecting:r?.nodeId===e&&r?.id===t&&r?.type===n,isPossibleEndHandle:i===an.Strict?a?.type!==n:e!==a?.nodeId||t!==a?.id,connectionInProcess:!!a,clickConnectionInProcess:!!r,valid:d&&c}};function I0({type:e="source",position:t=ee.Top,isValidConnection:n,isConnectable:o=!0,isConnectableStart:r=!0,isConnectableEnd:i=!0,id:s,onConnect:a,children:l,className:c,onMouseDown:d,onTouchStart:f,...u},m){let b=s||null,g=e==="target",w=xe(),x=yf(),{connectOnClick:S,noPanClassName:y,rfId:v}=C0(),{connectingFrom:_,connectingTo:N,clickConnecting:A,isPossibleEndHandle:E,connectionInProcess:T,clickConnectionInProcess:Y,valid:R}=ge(M0(x,b,e),Se);x||w.getState().onError?.("010",Ze.error010());let H=I=>{let{defaultEdgeOptions:C,onConnect:D,hasDefaultEdges:L}=w.getState(),P={...C,...I};if(L){let{edges:F,setEdges:q,onError:W}=w.getState();q(El(P,F,{onError:W}))}D?.(P),a?.(P)},B=I=>{if(!x)return;let C=hl(I.nativeEvent);if(r&&(C&&I.button===0||!C)){let D=w.getState();rs.onPointerDown(I.nativeEvent,{handleDomNode:I.currentTarget,autoPanOnConnect:D.autoPanOnConnect,connectionMode:D.connectionMode,connectionRadius:D.connectionRadius,domNode:D.domNode,nodeLookup:D.nodeLookup,lib:D.lib,isTarget:g,handleId:b,nodeId:x,flowId:D.rfId,panBy:D.panBy,cancelConnection:D.cancelConnection,onConnectStart:D.onConnectStart,onConnectEnd:(...L)=>w.getState().onConnectEnd?.(...L),updateConnection:D.updateConnection,onConnect:H,isValidConnection:n||((...L)=>w.getState().isValidConnection?.(...L)??!0),getTransform:()=>w.getState().transform,getFromHandle:()=>w.getState().connection.fromHandle,autoPanSpeed:D.autoPanSpeed,dragThreshold:D.connectionDragThreshold})}C?d?.(I):f?.(I)},k=I=>{let{onClickConnectStart:C,onClickConnectEnd:D,connectionClickStartHandle:L,connectionMode:P,isValidConnection:F,lib:q,rfId:W,nodeLookup:te,connection:X}=w.getState();if(!x||!L&&!r)return;if(!L){C?.(I.nativeEvent,{nodeId:x,handleId:b,handleType:e}),w.setState({connectionClickStartHandle:{nodeId:x,type:e,id:b}});return}let se=fl(I.target),ce=n||F,{connection:ie,isValid:z}=rs.isValid(I.nativeEvent,{handle:{nodeId:x,id:b,type:e},connectionMode:P,fromNodeId:L.nodeId,fromHandleId:L.id||null,fromType:L.type,isValidConnection:ce,flowId:W,doc:se,lib:q,nodeLookup:te});z&&ie&&H(ie);let Z=structuredClone(X);delete Z.inProgress,Z.toPosition=Z.toHandle?Z.toHandle.position:null,D?.(I,Z),w.setState({connectionClickStartHandle:null})};return(0,$.jsx)("div",{"data-handleid":b,"data-nodeid":x,"data-handlepos":t,"data-id":`${v}-${x}-${b}-${e}`,className:Ee(["react-flow__handle",`react-flow__handle-${t}`,"nodrag",y,c,{source:!g,target:g,connectable:o,connectablestart:r,connectableend:i,clickconnecting:A,connectingfrom:_,connectingto:N,valid:R,connectionindicator:o&&(!T||E)&&(T||Y?i:r)}]),onMouseDown:B,onTouchStart:B,onClick:S?k:void 0,ref:m,...u,children:l})}var jt=(0,O.memo)(ff(I0));function T0({data:e,isConnectable:t,sourcePosition:n=ee.Bottom}){return(0,$.jsxs)($.Fragment,{children:[e?.label,(0,$.jsx)(jt,{type:"source",position:n,isConnectable:t})]})}function D0({data:e,isConnectable:t,targetPosition:n=ee.Top,sourcePosition:o=ee.Bottom}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(jt,{type:"target",position:n,isConnectable:t}),e?.label,(0,$.jsx)(jt,{type:"source",position:o,isConnectable:t})]})}function O0(){return null}function P0({data:e,isConnectable:t,targetPosition:n=ee.Top}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(jt,{type:"target",position:n,isConnectable:t}),e?.label]})}var cs={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},Yd={input:T0,default:D0,output:P0,group:O0};function $0(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var L0=e=>{let{width:t,height:n,x:o,y:r}=lo(e.nodeLookup,{filter:i=>!!i.selected});return{width:rt(t)?t:null,height:rt(n)?n:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${o}px,${r}px)`}};function R0({onSelectionContextMenu:e,noPanClassName:t,disableKeyboardA11y:n}){let o=xe(),{width:r,height:i,transformString:s,userSelectionActive:a}=ge(L0,Se),l=gf(),c=(0,O.useRef)(null);(0,O.useEffect)(()=>{n||c.current?.focus({preventScroll:!0})},[n]);let d=!a&&r!==null&&i!==null;if(mf({nodeRef:c,disabled:!d}),!d)return null;let f=e?m=>{let b=o.getState().nodes.filter(g=>g.selected);e(m,b)}:void 0,u=m=>{Object.prototype.hasOwnProperty.call(cs,m.key)&&(m.preventDefault(),l({direction:cs[m.key],factor:m.shiftKey?4:1}))};return(0,$.jsx)("div",{className:Ee(["react-flow__nodesselection","react-flow__container",t]),style:{transform:s},children:(0,$.jsx)("div",{ref:c,className:"react-flow__nodesselection-rect",onContextMenu:f,tabIndex:n?void 0:-1,onKeyDown:n?void 0:u,style:{width:r,height:i}})})}var Wd=typeof window<"u"?window:void 0,z0=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function wf({children:e,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,paneClickDistance:a,deleteKeyCode:l,selectionKeyCode:c,selectionOnDrag:d,selectionMode:f,onSelectionStart:u,onSelectionEnd:m,multiSelectionKeyCode:b,panActivationKeyCode:g,zoomActivationKeyCode:w,elementsSelectable:x,zoomOnScroll:S,zoomOnPinch:y,panOnScroll:v,panOnScrollSpeed:_,panOnScrollMode:N,zoomOnDoubleClick:A,panOnDrag:E,autoPanOnSelection:T,defaultViewport:Y,translateExtent:R,minZoom:H,maxZoom:B,preventScrolling:k,onSelectionContextMenu:I,noWheelClassName:C,noPanClassName:D,disableKeyboardA11y:L,onViewportChange:P,isControlledViewport:F}){let{nodesSelectionActive:q,userSelectionActive:W}=ge(z0,Se),te=pr(c,{target:Wd}),X=pr(g,{target:Wd}),se=X||E,ce=X||v,ie=d&&se!==!0,z=te||W||ie;return m0({deleteKeyCode:l,multiSelectionKeyCode:b}),(0,$.jsx)(b0,{onPaneContextMenu:i,elementsSelectable:x,zoomOnScroll:S,zoomOnPinch:y,panOnScroll:ce,panActivationKeyPressed:X,panOnScrollSpeed:_,panOnScrollMode:N,zoomOnDoubleClick:A,panOnDrag:!te&&se,defaultViewport:Y,translateExtent:R,minZoom:H,maxZoom:B,zoomActivationKeyCode:w,preventScrolling:k,noWheelClassName:C,noPanClassName:D,onViewportChange:P,isControlledViewport:F,paneClickDistance:a,selectionOnDrag:ie,children:(0,$.jsxs)(k0,{onSelectionStart:u,onSelectionEnd:m,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,panOnDrag:se,autoPanOnSelection:T,isSelecting:!!z,selectionMode:f,selectionKeyPressed:te,paneClickDistance:a,selectionOnDrag:ie,children:[e,q&&(0,$.jsx)(R0,{onSelectionContextMenu:I,noPanClassName:D,disableKeyboardA11y:L})]})})}wf.displayName="FlowRenderer";var H0=(0,O.memo)(wf),B0=e=>t=>e?ji(t.nodeLookup,{x:0,y:0,width:t.width,height:t.height},t.transform,!0).map(n=>n.id):Array.from(t.nodeLookup.keys());function V0(e){return ge((0,O.useCallback)(B0(e),[e]),Se)}var F0=e=>e.updateNodeInternals;function K0(){let e=ge(F0),[t]=(0,O.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(n=>{let o=new Map;n.forEach(r=>{let i=r.target.getAttribute("data-id");o.set(i,{id:i,nodeElement:r.target,force:!0})}),e(o)}));return(0,O.useEffect)(()=>()=>{t?.disconnect()},[t]),t}function q0({node:e,nodeType:t,hasDimensions:n,resizeObserver:o}){let r=xe(),i=(0,O.useRef)(null),s=(0,O.useRef)(null),a=(0,O.useRef)(e.sourcePosition),l=(0,O.useRef)(e.targetPosition),c=(0,O.useRef)(t),d=n&&!!e.internals.handleBounds;return(0,O.useEffect)(()=>{i.current&&!e.hidden&&(!d||s.current!==i.current)&&(s.current&&o?.unobserve(s.current),o?.observe(i.current),s.current=i.current)},[d,e.hidden]),(0,O.useEffect)(()=>()=>{s.current&&(o?.unobserve(s.current),s.current=null)},[]),(0,O.useEffect)(()=>{if(i.current){let f=c.current!==t,u=a.current!==e.sourcePosition,m=l.current!==e.targetPosition;(f||u||m)&&(c.current=t,a.current=e.sourcePosition,l.current=e.targetPosition,r.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:i.current,force:!0}]])))}},[e.id,t,e.sourcePosition,e.targetPosition]),i}function Y0({id:e,onClick:t,onMouseEnter:n,onMouseMove:o,onMouseLeave:r,onContextMenu:i,onDoubleClick:s,nodesDraggable:a,elementsSelectable:l,nodesConnectable:c,nodesFocusable:d,resizeObserver:f,noDragClassName:u,noPanClassName:m,disableKeyboardA11y:b,rfId:g,nodeTypes:w,nodeClickDistance:x,onError:S}){let{node:y,internals:v,isParent:_}=ge(z=>{let Z=z.nodeLookup.get(e),ae=z.parentLookup.has(e);return{node:Z,internals:Z.internals,isParent:ae}},Se),N=y.type||"default",A=w?.[N]||Yd[N];A===void 0&&(S?.("003",Ze.error003(N)),N="default",A=w?.default||Yd.default);let E=!!(y.draggable||a&&typeof y.draggable>"u"),T=!!(y.selectable||l&&typeof y.selectable>"u"),Y=!!(y.connectable||c&&typeof y.connectable>"u"),R=!!(y.focusable||d&&typeof y.focusable>"u"),H=xe(),B=ll(y),k=q0({node:y,nodeType:N,hasDimensions:B,resizeObserver:f}),I=mf({nodeRef:k,disabled:y.hidden||!E,noDragClassName:u,handleSelector:y.dragHandle,nodeId:e,isSelectable:T,nodeClickDistance:x}),C=gf();if(y.hidden)return null;let D=st(y),L=$0(y),P=T||E||t||n||o||r,F=n?z=>n(z,{...v.userNode}):void 0,q=o?z=>o(z,{...v.userNode}):void 0,W=r?z=>r(z,{...v.userNode}):void 0,te=i?z=>i(z,{...v.userNode}):void 0,X=s?z=>s(z,{...v.userNode}):void 0,se=z=>{let{selectNodesOnDrag:Z,nodeDragThreshold:ae}=H.getState();T&&(!Z||!E||ae>0)&&_l({id:e,store:H,nodeRef:k}),t&&t(z,{...v.userNode})},ce=z=>{if(!(pl(z.nativeEvent)||b)){if(Ja.includes(z.key)&&T){let Z=z.key==="Escape";_l({id:e,store:H,unselect:Z,nodeRef:k})}else if(E&&y.selected&&Object.prototype.hasOwnProperty.call(cs,z.key)){z.preventDefault();let{ariaLabelConfig:Z}=H.getState();H.setState({ariaLiveMessage:Z["node.a11yDescription.ariaLiveMessage"]({direction:z.key.replace("Arrow","").toLowerCase(),x:~~v.positionAbsolute.x,y:~~v.positionAbsolute.y})}),C({direction:cs[z.key],factor:z.shiftKey?4:1})}}},ie=()=>{if(b||!k.current?.matches(":focus-visible"))return;let{transform:z,width:Z,height:ae,autoPanOnNodeFocus:le,setCenter:J}=H.getState();if(!le)return;ji(new Map([[e,y]]),{x:0,y:0,width:Z,height:ae},z,!0).length>0||J(y.position.x+D.width/2,y.position.y+D.height/2,{zoom:z[2]})};return(0,$.jsx)("div",{className:Ee(["react-flow__node",`react-flow__node-${N}`,{[m]:E},y.className,{selected:y.selected,selectable:T,parent:_,draggable:E,dragging:I}]),ref:k,style:{zIndex:v.z,transform:`translate(${v.positionAbsolute.x}px,${v.positionAbsolute.y}px)`,pointerEvents:P?"all":"none",visibility:B?"visible":"hidden",...y.style,...L},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:F,onMouseMove:q,onMouseLeave:W,onContextMenu:te,onClick:se,onDoubleClick:X,onKeyDown:R?ce:void 0,tabIndex:R?0:void 0,onFocus:R?ie:void 0,role:y.ariaRole??(R?"group":void 0),"aria-roledescription":"node","aria-describedby":b?void 0:`${sf}-${g}`,"aria-label":y.ariaLabel,...y.domAttributes,children:(0,$.jsx)(N0,{value:e,children:(0,$.jsx)(A,{id:e,data:y.data,type:N,positionAbsoluteX:v.positionAbsolute.x,positionAbsoluteY:v.positionAbsolute.y,selected:y.selected??!1,selectable:T,draggable:E,deletable:y.deletable??!0,isConnectable:Y,sourcePosition:y.sourcePosition,targetPosition:y.targetPosition,dragging:I,dragHandle:y.dragHandle,zIndex:v.z,parentId:y.parentId,...D})})})}var W0=(0,O.memo)(Y0),j0=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function xf(e){let{nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,onError:r}=ge(j0,Se),i=V0(e.onlyRenderVisibleElements),s=K0();return(0,$.jsx)("div",{className:"react-flow__nodes",style:fs,children:i.map(a=>(0,$.jsx)(W0,{id:a,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:s,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,nodeClickDistance:e.nodeClickDistance,onError:r},a))})}xf.displayName="NodeRenderer";var U0=(0,O.memo)(xf);function X0(e){return ge((0,O.useCallback)(n=>{if(!e)return n.edges.map(r=>r.id);let o=[];if(n.width&&n.height)for(let r of n.edges){let i=n.nodeLookup.get(r.source),s=n.nodeLookup.get(r.target);i&&s&&Gu({sourceNode:i,targetNode:s,width:n.width,height:n.height,transform:n.transform})&&o.push(r.id)}return o},[e]),Se)}var G0=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e}};return(0,$.jsx)("polyline",{className:"arrow",style:n,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},Z0=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e,fill:e}};return(0,$.jsx)("polyline",{className:"arrowclosed",style:n,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},jd={[io.Arrow]:G0,[io.ArrowClosed]:Z0};function J0(e){let t=xe();return(0,O.useMemo)(()=>Object.prototype.hasOwnProperty.call(jd,e)?jd[e]:(t.getState().onError?.("009",Ze.error009(e)),null),[e])}var Q0=({id:e,type:t,color:n,width:o=12.5,height:r=12.5,markerUnits:i="strokeWidth",strokeWidth:s,orient:a="auto-start-reverse"})=>{let l=J0(t);return l?(0,$.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${o}`,markerHeight:`${r}`,viewBox:"-10 -10 20 20",markerUnits:i,orient:a,refX:"0",refY:"0",children:(0,$.jsx)(l,{color:n,strokeWidth:s})}):null},vf=({defaultColor:e,rfId:t})=>{let n=ge(i=>i.edges),o=ge(i=>i.defaultEdgeOptions),r=(0,O.useMemo)(()=>Qu(n,{id:t,defaultColor:e,defaultMarkerStart:o?.markerStart,defaultMarkerEnd:o?.markerEnd}),[n,o,t,e]);return r.length?(0,$.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,$.jsx)("defs",{children:r.map(i=>(0,$.jsx)(Q0,{id:i.id,type:i.type,color:i.color,width:i.width,height:i.height,markerUnits:i.markerUnits,strokeWidth:i.strokeWidth,orient:i.orient},i.id))})}):null};vf.displayName="MarkerDefinitions";var ew=(0,O.memo)(vf);function kf({x:e,y:t,label:n,labelStyle:o,labelShowBg:r=!0,labelBgStyle:i,labelBgPadding:s=[2,4],labelBgBorderRadius:a=2,children:l,className:c,...d}){let[f,u]=(0,O.useState)({x:1,y:0,width:0,height:0}),m=Ee(["react-flow__edge-textwrapper",c]),b=(0,O.useRef)(null);return(0,O.useEffect)(()=>{if(b.current){let g=b.current.getBBox();u({x:g.x,y:g.y,width:g.width,height:g.height})}},[n]),n?(0,$.jsxs)("g",{transform:`translate(${e-f.width/2} ${t-f.height/2})`,className:m,visibility:f.width?"visible":"hidden",...d,children:[r&&(0,$.jsx)("rect",{width:f.width+2*s[0],x:-s[0],y:-s[1],height:f.height+2*s[1],className:"react-flow__edge-textbg",style:i,rx:a,ry:a}),(0,$.jsx)("text",{className:"react-flow__edge-text",y:f.height/2,dy:"0.3em",ref:b,style:o,children:n}),l]}):null}kf.displayName="EdgeText";var tw=(0,O.memo)(kf);function ps({path:e,labelX:t,labelY:n,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:l,interactionWidth:c=20,...d}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)("path",{...d,d:e,fill:"none",className:Ee(["react-flow__edge-path",d.className])}),c?(0,$.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:c,className:"react-flow__edge-interaction"}):null,o&&rt(t)&&rt(n)?(0,$.jsx)(tw,{x:t,y:n,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:l}):null]})}function Ud({pos:e,x1:t,y1:n,x2:o,y2:r}){return e===ee.Left||e===ee.Right?[.5*(t+o),n]:[t,.5*(n+r)]}function Sf({sourceX:e,sourceY:t,sourcePosition:n=ee.Bottom,targetX:o,targetY:r,targetPosition:i=ee.Top}){let[s,a]=Ud({pos:n,x1:e,y1:t,x2:o,y2:r}),[l,c]=Ud({pos:i,x1:o,y1:r,x2:e,y2:t}),[d,f,u,m]=Ji({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:s,sourceControlY:a,targetControlX:l,targetControlY:c});return[`M${e},${t} C${s},${a} ${l},${c} ${o},${r}`,d,f,u,m]}function Nf(e){return(0,O.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,sourcePosition:s,targetPosition:a,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:m,style:b,markerEnd:g,markerStart:w,interactionWidth:x})=>{let[S,y,v]=Sf({sourceX:n,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a}),_=e.isInternal?void 0:t;return(0,$.jsx)(ps,{id:_,path:S,labelX:y,labelY:v,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:m,style:b,markerEnd:g,markerStart:w,interactionWidth:x})})}var nw=Nf({isInternal:!1}),_f=Nf({isInternal:!0});nw.displayName="SimpleBezierEdge";_f.displayName="SimpleBezierEdgeInternal";function Ef(e){return(0,O.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,sourcePosition:m=ee.Bottom,targetPosition:b=ee.Top,markerEnd:g,markerStart:w,pathOptions:x,interactionWidth:S})=>{let[y,v,_]=fr({sourceX:n,sourceY:o,sourcePosition:m,targetX:r,targetY:i,targetPosition:b,borderRadius:x?.borderRadius,offset:x?.offset,stepPosition:x?.stepPosition}),N=e.isInternal?void 0:t;return(0,$.jsx)(ps,{id:N,path:y,labelX:v,labelY:_,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:g,markerStart:w,interactionWidth:S})})}var Cf=Ef({isInternal:!1}),Af=Ef({isInternal:!0});Cf.displayName="SmoothStepEdge";Af.displayName="SmoothStepEdgeInternal";function Mf(e){return(0,O.memo)(({id:t,...n})=>{let o=e.isInternal?void 0:t;return(0,$.jsx)(Cf,{...n,id:o,pathOptions:(0,O.useMemo)(()=>({borderRadius:0,offset:n.pathOptions?.offset}),[n.pathOptions?.offset])})})}var ow=Mf({isInternal:!1}),If=Mf({isInternal:!0});ow.displayName="StepEdge";If.displayName="StepEdgeInternal";function Tf(e){return(0,O.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:m,markerStart:b,interactionWidth:g})=>{let[w,x,S]=es({sourceX:n,sourceY:o,targetX:r,targetY:i}),y=e.isInternal?void 0:t;return(0,$.jsx)(ps,{id:y,path:w,labelX:x,labelY:S,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:m,markerStart:b,interactionWidth:g})})}var rw=Tf({isInternal:!1}),Df=Tf({isInternal:!0});rw.displayName="StraightEdge";Df.displayName="StraightEdgeInternal";function Of(e){return(0,O.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,sourcePosition:s=ee.Bottom,targetPosition:a=ee.Top,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:m,style:b,markerEnd:g,markerStart:w,pathOptions:x,interactionWidth:S})=>{let[y,v,_]=Qi({sourceX:n,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a,curvature:x?.curvature}),N=e.isInternal?void 0:t;return(0,$.jsx)(ps,{id:N,path:y,labelX:v,labelY:_,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:m,style:b,markerEnd:g,markerStart:w,interactionWidth:S})})}var iw=Of({isInternal:!1}),Pf=Of({isInternal:!0});iw.displayName="BezierEdge";Pf.displayName="BezierEdgeInternal";var Xd={default:Pf,straight:Df,step:If,smoothstep:Af,simplebezier:_f},Gd={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},sw=(e,t,n)=>n===ee.Left?e-t:n===ee.Right?e+t:e,aw=(e,t,n)=>n===ee.Top?e-t:n===ee.Bottom?e+t:e,Zd="react-flow__edgeupdater";function Jd({position:e,centerX:t,centerY:n,radius:o=10,onMouseDown:r,onMouseEnter:i,onMouseOut:s,type:a}){return(0,$.jsx)("circle",{onMouseDown:r,onMouseEnter:i,onMouseOut:s,className:Ee([Zd,`${Zd}-${a}`]),cx:sw(t,o,e),cy:aw(n,o,e),r:o,stroke:"transparent",fill:"transparent"})}function lw({isReconnectable:e,reconnectRadius:t,edge:n,sourceX:o,sourceY:r,targetX:i,targetY:s,sourcePosition:a,targetPosition:l,onReconnect:c,onReconnectStart:d,onReconnectEnd:f,setReconnecting:u,setUpdateHover:m}){let b=xe(),g=(v,_)=>{if(v.button!==0)return;let{autoPanOnConnect:N,domNode:A,connectionMode:E,connectionRadius:T,lib:Y,onConnectStart:R,cancelConnection:H,nodeLookup:B,rfId:k,panBy:I,updateConnection:C}=b.getState(),D=_.type==="target",L=(q,W)=>{u(!1),f?.(q,n,_.type,W)},P=q=>c?.(n,q),F=(q,W)=>{u(!0),d?.(v,n,_.type),R?.(q,W)};rs.onPointerDown(v.nativeEvent,{autoPanOnConnect:N,connectionMode:E,connectionRadius:T,domNode:A,handleId:_.id,nodeId:_.nodeId,nodeLookup:B,isTarget:D,edgeUpdaterType:_.type,lib:Y,flowId:k,cancelConnection:H,panBy:I,isValidConnection:(...q)=>b.getState().isValidConnection?.(...q)??!0,onConnect:P,onConnectStart:F,onConnectEnd:(...q)=>b.getState().onConnectEnd?.(...q),onReconnectEnd:L,updateConnection:C,getTransform:()=>b.getState().transform,getFromHandle:()=>b.getState().connection.fromHandle,dragThreshold:b.getState().connectionDragThreshold,handleDomNode:v.currentTarget})},w=v=>g(v,{nodeId:n.target,id:n.targetHandle??null,type:"target"}),x=v=>g(v,{nodeId:n.source,id:n.sourceHandle??null,type:"source"}),S=()=>m(!0),y=()=>m(!1);return(0,$.jsxs)($.Fragment,{children:[(e===!0||e==="source")&&(0,$.jsx)(Jd,{position:a,centerX:o,centerY:r,radius:t,onMouseDown:w,onMouseEnter:S,onMouseOut:y,type:"source"}),(e===!0||e==="target")&&(0,$.jsx)(Jd,{position:l,centerX:i,centerY:s,radius:t,onMouseDown:x,onMouseEnter:S,onMouseOut:y,type:"target"})]})}function cw({id:e,edgesFocusable:t,edgesReconnectable:n,elementsSelectable:o,onClick:r,onDoubleClick:i,onContextMenu:s,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:m,rfId:b,edgeTypes:g,noPanClassName:w,onError:x,disableKeyboardA11y:S}){let y=ge(J=>J.edgeLookup.get(e)),v=ge(J=>J.defaultEdgeOptions);y=v?{...v,...y}:y;let _=y.type||"default",N=g?.[_]||Xd[_];N===void 0&&(x?.("011",Ze.error011(_)),_="default",N=g?.default||Xd.default);let A=!!(y.focusable||t&&typeof y.focusable>"u"),E=typeof f<"u"&&(y.reconnectable||n&&typeof y.reconnectable>"u"),T=!!(y.selectable||o&&typeof y.selectable>"u"),Y=(0,O.useRef)(null),[R,H]=(0,O.useState)(!1),[B,k]=(0,O.useState)(!1),I=xe(),{zIndex:C=y.zIndex,sourceX:D,sourceY:L,targetX:P,targetY:F,sourcePosition:q,targetPosition:W}=ge((0,O.useCallback)(J=>{let oe=J.nodeLookup.get(y.source),ue=J.nodeLookup.get(y.target);if(!oe||!ue)return Gd;let re=Ju({id:e,sourceNode:oe,targetNode:ue,sourceHandle:y.sourceHandle||null,targetHandle:y.targetHandle||null,connectionMode:J.connectionMode,onError:x}),ye=Xu({selected:y.selected,zIndex:y.zIndex,sourceNode:oe,targetNode:ue,elevateOnSelect:J.elevateEdgesOnSelect,zIndexMode:J.zIndexMode});return{...re||Gd,zIndex:ye}},[y.source,y.target,y.sourceHandle,y.targetHandle,y.selected,y.zIndex,x]),Se),te=(0,O.useMemo)(()=>y.markerStart?`url('#${ts(y.markerStart,b)}')`:void 0,[y.markerStart,b]),X=(0,O.useMemo)(()=>y.markerEnd?`url('#${ts(y.markerEnd,b)}')`:void 0,[y.markerEnd,b]);if(y.hidden||D===null||L===null||P===null||F===null)return null;let se=J=>{let{addSelectedEdges:oe,unselectNodesAndEdges:ue,multiSelectionActive:re}=I.getState();T&&(I.setState({nodesSelectionActive:!1}),y.selected&&re?(ue({nodes:[],edges:[y]}),Y.current?.blur()):oe([e])),r&&r(J,y)},ce=i?J=>{i(J,{...y})}:void 0,ie=s?J=>{s(J,{...y})}:void 0,z=a?J=>{a(J,{...y})}:void 0,Z=l?J=>{l(J,{...y})}:void 0,ae=c?J=>{c(J,{...y})}:void 0,le=J=>{if(!S&&Ja.includes(J.key)&&T){let{unselectNodesAndEdges:oe,addSelectedEdges:ue}=I.getState();J.key==="Escape"?(Y.current?.blur(),oe({edges:[y]})):ue([e])}};return(0,$.jsx)("svg",{style:{zIndex:C},children:(0,$.jsxs)("g",{className:Ee(["react-flow__edge",`react-flow__edge-${_}`,y.className,w,{selected:y.selected,animated:y.animated,inactive:!T&&!r,updating:R,selectable:T}]),onClick:se,onDoubleClick:ce,onContextMenu:ie,onMouseEnter:z,onMouseMove:Z,onMouseLeave:ae,onKeyDown:A?le:void 0,tabIndex:A?0:void 0,role:y.ariaRole??(A?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":y.ariaLabel===null?void 0:y.ariaLabel||`Edge from ${y.source} to ${y.target}`,"aria-describedby":A?`${af}-${b}`:void 0,ref:Y,...y.domAttributes,children:[!B&&(0,$.jsx)(N,{id:e,source:y.source,target:y.target,type:y.type,selected:y.selected,animated:y.animated,selectable:T,deletable:y.deletable??!0,label:y.label,labelStyle:y.labelStyle,labelShowBg:y.labelShowBg,labelBgStyle:y.labelBgStyle,labelBgPadding:y.labelBgPadding,labelBgBorderRadius:y.labelBgBorderRadius,sourceX:D,sourceY:L,targetX:P,targetY:F,sourcePosition:q,targetPosition:W,data:y.data,style:y.style,sourceHandleId:y.sourceHandle,targetHandleId:y.targetHandle,markerStart:te,markerEnd:X,pathOptions:"pathOptions"in y?y.pathOptions:void 0,interactionWidth:y.interactionWidth}),E&&(0,$.jsx)(lw,{edge:y,isReconnectable:E,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:m,sourceX:D,sourceY:L,targetX:P,targetY:F,sourcePosition:q,targetPosition:W,setUpdateHover:H,setReconnecting:k})]})})}var uw=(0,O.memo)(cw),dw=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function $f({defaultMarkerColor:e,onlyRenderVisibleElements:t,rfId:n,edgeTypes:o,noPanClassName:r,onReconnect:i,onEdgeContextMenu:s,onEdgeMouseEnter:a,onEdgeMouseMove:l,onEdgeMouseLeave:c,onEdgeClick:d,reconnectRadius:f,onEdgeDoubleClick:u,onReconnectStart:m,onReconnectEnd:b,disableKeyboardA11y:g}){let{edgesFocusable:w,edgesReconnectable:x,elementsSelectable:S,onError:y}=ge(dw,Se),v=X0(t);return(0,$.jsxs)("div",{className:"react-flow__edges",children:[(0,$.jsx)(ew,{defaultColor:e,rfId:n}),v.map(_=>(0,$.jsx)(uw,{id:_,edgesFocusable:w,edgesReconnectable:x,elementsSelectable:S,noPanClassName:r,onReconnect:i,onContextMenu:s,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,onClick:d,reconnectRadius:f,onDoubleClick:u,onReconnectStart:m,onReconnectEnd:b,rfId:n,onError:y,edgeTypes:o,disableKeyboardA11y:g},_))]})}$f.displayName="EdgeRenderer";var fw=(0,O.memo)($f),Qd=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function pw({children:e}){let t=xe(),n=(0,O.useRef)(null),[o]=(0,O.useState)(()=>t.getState().transform);return pf(()=>{let r=null,i=()=>{let s=t.getState().transform;r&&s[0]===r[0]&&s[1]===r[1]&&s[2]===r[2]||(r=s,n.current&&(n.current.style.transform=Qd(s)))};return i(),t.subscribe(i)},[t]),(0,$.jsx)("div",{ref:n,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:Qd(o)},children:e})}function hw(e){let t=hr(),n=(0,O.useRef)(!1);(0,O.useEffect)(()=>{!n.current&&t.viewportInitialized&&e&&(setTimeout(()=>e(t),1),n.current=!0)},[e,t.viewportInitialized])}var mw=e=>e.panZoom?.syncViewport;function gw(e){let t=ge(mw),n=xe();return(0,O.useEffect)(()=>{e&&(t?.(e),n.setState({transform:[e.x,e.y,e.zoom]}))},[e,t]),null}function ef(e){return e.connection.inProgress?{...e.connection,to:fo(e.connection.to,e.transform)}:{...e.connection}}function yw(e){return e?n=>{let o=ef(n);return e(o)}:ef}function bw(e){let t=yw(e);return ge(t,Se)}var ww=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function xw({containerStyle:e,style:t,type:n,component:o}){let{nodesConnectable:r,width:i,height:s,isValid:a,inProgress:l}=ge(ww,Se);return!(i&&r&&l)?null:(0,$.jsx)("svg",{style:e,width:i,height:s,className:"react-flow__connectionline react-flow__container",children:(0,$.jsx)("g",{className:Ee(["react-flow__connection",dl(a)]),children:(0,$.jsx)(Lf,{style:t,type:n,CustomComponent:o,isValid:a})})})}var Lf=({style:e,type:t=Pt.Bezier,CustomComponent:n,isValid:o})=>{let{inProgress:r,from:i,fromNode:s,fromHandle:a,fromPosition:l,to:c,toNode:d,toHandle:f,toPosition:u,pointer:m}=bw();if(!r)return;if(n)return(0,$.jsx)(n,{connectionLineType:t,connectionLineStyle:e,fromNode:s,fromHandle:a,fromX:i.x,fromY:i.y,toX:c.x,toY:c.y,fromPosition:l,toPosition:u,connectionStatus:dl(o),toNode:d,toHandle:f,pointer:m});let b="",g={sourceX:i.x,sourceY:i.y,sourcePosition:l,targetX:c.x,targetY:c.y,targetPosition:u};switch(t){case Pt.Bezier:[b]=Qi(g);break;case Pt.SimpleBezier:[b]=Sf(g);break;case Pt.Step:[b]=fr({...g,borderRadius:0});break;case Pt.SmoothStep:[b]=fr(g);break;default:[b]=es(g)}return(0,$.jsx)("path",{d:b,fill:"none",className:"react-flow__connection-path",style:e})};Lf.displayName="ConnectionLine";var vw={};function tf(e=vw){let t=(0,O.useRef)(e),n=xe();(0,O.useEffect)(()=>{},[e])}function kw(){let e=xe(),t=(0,O.useRef)(!1);(0,O.useEffect)(()=>{},[])}function Rf({nodeTypes:e,edgeTypes:t,onInit:n,onNodeClick:o,onEdgeClick:r,onNodeDoubleClick:i,onEdgeDoubleClick:s,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:d,onSelectionContextMenu:f,onSelectionStart:u,onSelectionEnd:m,connectionLineType:b,connectionLineStyle:g,connectionLineComponent:w,connectionLineContainerStyle:x,selectionKeyCode:S,selectionOnDrag:y,selectionMode:v,multiSelectionKeyCode:_,panActivationKeyCode:N,zoomActivationKeyCode:A,deleteKeyCode:E,onlyRenderVisibleElements:T,elementsSelectable:Y,defaultViewport:R,translateExtent:H,minZoom:B,maxZoom:k,preventScrolling:I,defaultMarkerColor:C,zoomOnScroll:D,zoomOnPinch:L,panOnScroll:P,panOnScrollSpeed:F,panOnScrollMode:q,zoomOnDoubleClick:W,panOnDrag:te,autoPanOnSelection:X,onPaneClick:se,onPaneMouseEnter:ce,onPaneMouseMove:ie,onPaneMouseLeave:z,onPaneScroll:Z,onPaneContextMenu:ae,paneClickDistance:le,nodeClickDistance:J,onEdgeContextMenu:oe,onEdgeMouseEnter:ue,onEdgeMouseMove:re,onEdgeMouseLeave:ye,reconnectRadius:Me,onReconnect:Je,onReconnectStart:We,onReconnectEnd:je,noDragClassName:Ue,noWheelClassName:$t,noPanClassName:Qe,disableKeyboardA11y:Lt,nodeExtent:Fe,rfId:et,viewport:me,onViewportChange:tt,nodesDraggable:Tn}){return tf(e),tf(t),kw(),hw(n),gw(me),(0,$.jsx)(H0,{onPaneClick:se,onPaneMouseEnter:ce,onPaneMouseMove:ie,onPaneMouseLeave:z,onPaneContextMenu:ae,onPaneScroll:Z,paneClickDistance:le,deleteKeyCode:E,selectionKeyCode:S,selectionOnDrag:y,selectionMode:v,onSelectionStart:u,onSelectionEnd:m,multiSelectionKeyCode:_,panActivationKeyCode:N,zoomActivationKeyCode:A,elementsSelectable:Y,zoomOnScroll:D,zoomOnPinch:L,zoomOnDoubleClick:W,panOnScroll:P,panOnScrollSpeed:F,panOnScrollMode:q,panOnDrag:te,autoPanOnSelection:X,defaultViewport:R,translateExtent:H,minZoom:B,maxZoom:k,onSelectionContextMenu:f,preventScrolling:I,noDragClassName:Ue,noWheelClassName:$t,noPanClassName:Qe,disableKeyboardA11y:Lt,onViewportChange:tt,isControlledViewport:!!me,children:(0,$.jsxs)(pw,{children:[(0,$.jsx)(fw,{edgeTypes:t,onEdgeClick:r,onEdgeDoubleClick:s,onReconnect:Je,onReconnectStart:We,onReconnectEnd:je,onlyRenderVisibleElements:T,onEdgeContextMenu:oe,onEdgeMouseEnter:ue,onEdgeMouseMove:re,onEdgeMouseLeave:ye,reconnectRadius:Me,defaultMarkerColor:C,noPanClassName:Qe,disableKeyboardA11y:Lt,rfId:et}),(0,$.jsx)(xw,{style:g,type:b,component:w,containerStyle:x}),(0,$.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,$.jsx)(U0,{nodeTypes:e,onNodeClick:o,onNodeDoubleClick:i,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:d,nodeClickDistance:J,onlyRenderVisibleElements:T,noPanClassName:Qe,noDragClassName:Ue,disableKeyboardA11y:Lt,nodeExtent:Fe,rfId:et,nodesDraggable:Tn}),(0,$.jsx)("div",{className:"react-flow__viewport-portal"})]})})}Rf.displayName="GraphView";var Sw=(0,O.memo)(Rf),Nw=al("React Flow","https://reactflow.dev/"),nf=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l=.5,maxZoom:c=2,nodeOrigin:d,nodeExtent:f,zIndexMode:u="basic"}={})=>{let m=new Map,b=new Map,g=new Map,w=new Map,x=o??t??[],S=n??e??[],y=d??[0,0],v=f??ao;xl(g,w,x);let{nodesInitialized:_}=ns(S,m,b,{nodeOrigin:y,nodeExtent:v,zIndexMode:u}),N=[0,0,1];if(s&&r&&i){let A=lo(m,{filter:R=>!!((R.width||R.initialWidth)&&(R.height||R.initialHeight))}),{x:E,y:T,zoom:Y}=dr(A,r,i,l,c,a?.padding??.1);N=[E,T,Y]}return{rfId:"1",width:r??0,height:i??0,transform:N,nodes:S,nodesInitialized:_,nodeLookup:m,parentLookup:b,edges:x,edgeLookup:w,connectionLookup:g,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:n!==void 0,hasDefaultEdges:o!==void 0,panZoom:null,minZoom:l,maxZoom:c,translateExtent:ao,nodeExtent:v,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:an.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:y,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:s??!1,fitViewOptions:a,fitViewResolver:null,connection:{...el},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:Nw,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:Qa,zIndexMode:u,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},_w=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:d,nodeExtent:f,zIndexMode:u})=>Td((m,b)=>{async function g(){let{nodeLookup:w,panZoom:x,fitViewOptions:S,fitViewResolver:y,width:v,height:_,minZoom:N,maxZoom:A}=b();x&&(await Ku({nodes:w,width:v,height:_,panZoom:x,minZoom:N,maxZoom:A},S),y?.resolve(!0),m({fitViewResolver:null}))}return{...nf({nodes:e,edges:t,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:d,nodeExtent:f,defaultNodes:n,defaultEdges:o,zIndexMode:u}),setNodes:w=>{let{nodeLookup:x,parentLookup:S,nodeOrigin:y,nodeExtent:v,elevateNodesOnSelect:_,fitViewQueued:N,zIndexMode:A,nodesSelectionActive:E}=b(),{nodesInitialized:T,hasSelectedNodes:Y}=ns(w,x,S,{nodeOrigin:y,nodeExtent:v,elevateNodesOnSelect:_,checkEquality:!0,zIndexMode:A}),R=E&&Y;N&&T?(g(),m({nodes:w,nodesInitialized:T,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:R})):m({nodes:w,nodesInitialized:T,nodesSelectionActive:R})},setEdges:w=>{let{connectionLookup:x,edgeLookup:S}=b();xl(x,S,w),m({edges:w})},setDefaultNodesAndEdges:(w,x)=>{if(w){let{setNodes:S}=b();S(w),m({hasDefaultNodes:!0})}if(x){let{setEdges:S}=b();S(x),m({hasDefaultEdges:!0})}},updateNodeInternals:w=>{let{triggerNodeChanges:x,nodeLookup:S,parentLookup:y,domNode:v,nodeOrigin:_,nodeExtent:N,debug:A,fitViewQueued:E,zIndexMode:T}=b(),{changes:Y,updatedInternals:R}=od(w,S,y,v,_,N,T);R&&(td(S,y,{nodeOrigin:_,nodeExtent:N,zIndexMode:T}),E?(g(),m({fitViewQueued:!1,fitViewOptions:void 0})):m({}),Y?.length>0&&(A&&console.log("React Flow: trigger node changes",Y),x?.(Y)))},updateNodePositions:(w,x=!1)=>{let S=[],y=[],{nodeLookup:v,triggerNodeChanges:_,connection:N,updateConnection:A,onNodesChangeMiddlewareMap:E}=b();for(let[T,Y]of w){let R=v.get(T),H=!!(R?.expandParent&&R?.parentId&&Y?.position),B={id:T,type:"position",position:H?{x:Math.max(0,Y.position.x),y:Math.max(0,Y.position.y)}:Y.position,dragging:x};if(R&&N.inProgress&&N.fromNode.id===R.id){let k=ln(R,N.fromHandle,ee.Left,!0);A({...N,from:k})}H&&R.parentId&&S.push({id:T,parentId:R.parentId,rect:{...Y.internals.positionAbsolute,width:Y.measured.width??0,height:Y.measured.height??0}}),y.push(B)}if(S.length>0){let{parentLookup:T,nodeOrigin:Y}=b(),R=os(S,v,T,Y);y.push(...R)}for(let T of E.values())y=T(y);_(y)},triggerNodeChanges:w=>{let{onNodesChange:x,setNodes:S,nodes:y,hasDefaultNodes:v,debug:_}=b();if(w?.length){if(v){let N=uf(w,y);S(N)}_&&console.log("React Flow: trigger node changes",w),x?.(w)}},triggerEdgeChanges:w=>{let{onEdgesChange:x,setEdges:S,edges:y,hasDefaultEdges:v,debug:_}=b();if(w?.length){if(v){let N=df(w,y);S(N)}_&&console.log("React Flow: trigger edge changes",w),x?.(w)}},addSelectedNodes:w=>{let{multiSelectionActive:x,edgeLookup:S,nodeLookup:y,triggerNodeChanges:v,triggerEdgeChanges:_}=b();if(x){let N=w.map(A=>In(A,!0));v(N);return}v(mo(y,new Set([...w]))),_(mo(S))},addSelectedEdges:w=>{let{multiSelectionActive:x,edgeLookup:S,nodeLookup:y,triggerNodeChanges:v,triggerEdgeChanges:_}=b();if(x){let N=w.map(A=>In(A,!0));_(N);return}_(mo(S,new Set([...w]))),v(mo(y,new Set))},unselectNodesAndEdges:({nodes:w,edges:x}={})=>{let{edges:S,nodes:y,nodeLookup:v,triggerNodeChanges:_,triggerEdgeChanges:N}=b(),A=w||y,E=x||S,T=[];for(let R of A)R.selected&&T.push(In(R.id,!1));let Y=[];for(let R of E)R.selected&&Y.push(In(R.id,!1));_(T),N(Y)},setMinZoom:w=>{let{panZoom:x,maxZoom:S}=b();x?.setScaleExtent([w,S]),m({minZoom:w})},setMaxZoom:w=>{let{panZoom:x,minZoom:S}=b();x?.setScaleExtent([S,w]),m({maxZoom:w})},setTranslateExtent:w=>{b().panZoom?.setTranslateExtent(w),m({translateExtent:w})},resetSelectedElements:()=>{let{edges:w,nodes:x,triggerNodeChanges:S,triggerEdgeChanges:y,elementsSelectable:v}=b();if(!v)return;let _=x.reduce((A,E)=>E.selected?[...A,In(E.id,!1)]:A,[]),N=w.reduce((A,E)=>E.selected?[...A,In(E.id,!1)]:A,[]);S(_),y(N)},setNodeExtent:w=>{let{nodes:x,nodeLookup:S,parentLookup:y,nodeOrigin:v,elevateNodesOnSelect:_,nodeExtent:N,zIndexMode:A}=b();w[0][0]===N[0][0]&&w[0][1]===N[0][1]&&w[1][0]===N[1][0]&&w[1][1]===N[1][1]||(ns(x,S,y,{nodeOrigin:v,nodeExtent:w,elevateNodesOnSelect:_,checkEquality:!1,zIndexMode:A}),m({nodeExtent:w}))},panBy:w=>{let{transform:x,width:S,height:y,panZoom:v,translateExtent:_}=b();return rd({delta:w,panZoom:v,transform:x,translateExtent:_,width:S,height:y})},setCenter:async(w,x,S)=>{let{width:y,height:v,maxZoom:_,panZoom:N}=b();if(!N)return!1;let A=typeof S?.zoom<"u"?S.zoom:_;return await N.setViewport({x:y/2-w*A,y:v/2-x*A,zoom:A},{duration:S?.duration,ease:S?.ease,interpolate:S?.interpolate}),!0},cancelConnection:()=>{m({connection:{...el}})},updateConnection:w=>{m({connection:w})},reset:()=>m({...nf()})}},Object.is);function Al({initialNodes:e,initialEdges:t,defaultNodes:n,defaultEdges:o,initialWidth:r,initialHeight:i,initialMinZoom:s,initialMaxZoom:a,initialFitViewOptions:l,fitView:c,nodeOrigin:d,nodeExtent:f,zIndexMode:u,children:m}){let[b]=(0,O.useState)(()=>_w({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:c,minZoom:s,maxZoom:a,fitViewOptions:l,nodeOrigin:d,nodeExtent:f,zIndexMode:u}));return(0,$.jsx)(Fb,{value:b,children:(0,$.jsx)(d0,{children:(0,$.jsx)(E0,{children:m})})})}function Ew({children:e,nodes:t,edges:n,defaultNodes:o,defaultEdges:r,width:i,height:s,fitView:a,fitViewOptions:l,minZoom:c,maxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:m}){return(0,O.useContext)(us)?(0,$.jsx)($.Fragment,{children:e}):(0,$.jsx)(Al,{initialNodes:t,initialEdges:n,defaultNodes:o,defaultEdges:r,initialWidth:i,initialHeight:s,fitView:a,initialFitViewOptions:l,initialMinZoom:c,initialMaxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:m,children:e})}var Cw={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function Aw({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,className:r,nodeTypes:i,edgeTypes:s,onNodeClick:a,onEdgeClick:l,onInit:c,onMove:d,onMoveStart:f,onMoveEnd:u,onConnect:m,onConnectStart:b,onConnectEnd:g,onClickConnectStart:w,onClickConnectEnd:x,onNodeMouseEnter:S,onNodeMouseMove:y,onNodeMouseLeave:v,onNodeContextMenu:_,onNodeDoubleClick:N,onNodeDragStart:A,onNodeDrag:E,onNodeDragStop:T,onNodesDelete:Y,onEdgesDelete:R,onDelete:H,onSelectionChange:B,onSelectionDragStart:k,onSelectionDrag:I,onSelectionDragStop:C,onSelectionContextMenu:D,onSelectionStart:L,onSelectionEnd:P,onBeforeDelete:F,connectionMode:q,connectionLineType:W=Pt.Bezier,connectionLineStyle:te,connectionLineComponent:X,connectionLineContainerStyle:se,deleteKeyCode:ce="Backspace",selectionKeyCode:ie="Shift",selectionOnDrag:z=!1,selectionMode:Z=En.Full,panActivationKeyCode:ae="Space",multiSelectionKeyCode:le=po()?"Meta":"Control",zoomActivationKeyCode:J=po()?"Meta":"Control",snapToGrid:oe,snapGrid:ue,onlyRenderVisibleElements:re=!1,selectNodesOnDrag:ye,nodesDraggable:Me,autoPanOnNodeFocus:Je,nodesConnectable:We,nodesFocusable:je,nodeOrigin:Ue=lf,edgesFocusable:$t,edgesReconnectable:Qe,elementsSelectable:Lt=!0,defaultViewport:Fe=t0,minZoom:et=.5,maxZoom:me=2,translateExtent:tt=ao,preventScrolling:Tn=!0,nodeExtent:Dn,defaultMarkerColor:ws="#b1b1b7",zoomOnScroll:yo=!0,zoomOnPinch:Ie=!0,panOnScroll:nt=!1,panOnScrollSpeed:gr=.5,panOnScrollMode:Ce=Wt.Free,zoomOnDoubleClick:bo=!0,panOnDrag:yr=!0,onPaneClick:wo,onPaneMouseEnter:br,onPaneMouseMove:xo,onPaneMouseLeave:wr,onPaneScroll:vo,onPaneContextMenu:xr,paneClickDistance:ko=1,nodeClickDistance:xs=0,children:So,onReconnect:vs,onReconnectStart:xt,onReconnectEnd:dn,onEdgeContextMenu:vr,onEdgeDoubleClick:No,onEdgeMouseEnter:ve,onEdgeMouseMove:kr,onEdgeMouseLeave:Sr,reconnectRadius:Nr=10,onNodesChange:fn,onEdgesChange:vt,noDragClassName:ze="nodrag",noWheelClassName:pn="nowheel",noPanClassName:He="nopan",fitView:Ne,fitViewOptions:_r,connectOnClick:ks,attributionPosition:Ss,proOptions:Ns,defaultEdgeOptions:_s,elevateNodesOnSelect:kt=!0,elevateEdgesOnSelect:G=!1,disableKeyboardA11y:Er=!1,autoPanOnConnect:_o,autoPanOnNodeDrag:Cr,autoPanOnSelection:Ar=!0,autoPanSpeed:Mr,connectionRadius:we,isValidConnection:hn,onError:On,style:Pn,id:Ir,nodeDragThreshold:Ut,connectionDragThreshold:fe,viewport:Es,onViewportChange:Cs,width:$n,height:Ln,colorMode:As="light",debug:Ms,onScroll:Eo,ariaLabelConfig:Co,zIndexMode:Tr="basic",...Dr},Rn){let Be=Ir||"1",Is=i0(As),Or=(0,O.useCallback)(Pr=>{Pr.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),Eo?.(Pr)},[Eo]);return(0,$.jsx)("div",{"data-testid":"rf__wrapper",...Dr,onScroll:Or,style:{...Pn,...Cw},ref:Rn,className:Ee(["react-flow",r,Is]),id:Ir,role:"application",children:(0,$.jsxs)(Ew,{nodes:e,edges:t,width:$n,height:Ln,fitView:Ne,fitViewOptions:_r,minZoom:et,maxZoom:me,nodeOrigin:Ue,nodeExtent:Dn,zIndexMode:Tr,children:[(0,$.jsx)(r0,{nodes:e,edges:t,defaultNodes:n,defaultEdges:o,onConnect:m,onConnectStart:b,onConnectEnd:g,onClickConnectStart:w,onClickConnectEnd:x,nodesDraggable:Me,autoPanOnNodeFocus:Je,nodesConnectable:We,nodesFocusable:je,edgesFocusable:$t,edgesReconnectable:Qe,elementsSelectable:Lt,elevateNodesOnSelect:kt,elevateEdgesOnSelect:G,minZoom:et,maxZoom:me,nodeExtent:Dn,onNodesChange:fn,onEdgesChange:vt,snapToGrid:oe,snapGrid:ue,connectionMode:q,translateExtent:tt,connectOnClick:ks,defaultEdgeOptions:_s,fitView:Ne,fitViewOptions:_r,onNodesDelete:Y,onEdgesDelete:R,onDelete:H,onNodeDragStart:A,onNodeDrag:E,onNodeDragStop:T,onSelectionDrag:I,onSelectionDragStart:k,onSelectionDragStop:C,onMove:d,onMoveStart:f,onMoveEnd:u,noPanClassName:He,nodeOrigin:Ue,rfId:Be,autoPanOnConnect:_o,autoPanOnNodeDrag:Cr,autoPanSpeed:Mr,onError:On,connectionRadius:we,isValidConnection:hn,selectNodesOnDrag:ye,nodeDragThreshold:Ut,connectionDragThreshold:fe,onBeforeDelete:F,debug:Ms,ariaLabelConfig:Co,zIndexMode:Tr}),(0,$.jsx)(Sw,{onInit:c,onNodeClick:a,onEdgeClick:l,onNodeMouseEnter:S,onNodeMouseMove:y,onNodeMouseLeave:v,onNodeContextMenu:_,onNodeDoubleClick:N,nodeTypes:i,edgeTypes:s,connectionLineType:W,connectionLineStyle:te,connectionLineComponent:X,connectionLineContainerStyle:se,selectionKeyCode:ie,selectionOnDrag:z,selectionMode:Z,deleteKeyCode:ce,multiSelectionKeyCode:le,panActivationKeyCode:ae,zoomActivationKeyCode:J,onlyRenderVisibleElements:re,defaultViewport:Fe,translateExtent:tt,minZoom:et,maxZoom:me,preventScrolling:Tn,zoomOnScroll:yo,zoomOnPinch:Ie,zoomOnDoubleClick:bo,panOnScroll:nt,panOnScrollSpeed:gr,panOnScrollMode:Ce,panOnDrag:yr,autoPanOnSelection:Ar,onPaneClick:wo,onPaneMouseEnter:br,onPaneMouseMove:xo,onPaneMouseLeave:wr,onPaneScroll:vo,onPaneContextMenu:xr,paneClickDistance:ko,nodeClickDistance:xs,onSelectionContextMenu:D,onSelectionStart:L,onSelectionEnd:P,onReconnect:vs,onReconnectStart:xt,onReconnectEnd:dn,onEdgeContextMenu:vr,onEdgeDoubleClick:No,onEdgeMouseEnter:ve,onEdgeMouseMove:kr,onEdgeMouseLeave:Sr,reconnectRadius:Nr,defaultMarkerColor:ws,noDragClassName:ze,noWheelClassName:pn,noPanClassName:He,rfId:Be,disableKeyboardA11y:Er,nodeExtent:Dn,viewport:Es,onViewportChange:Cs,nodesDraggable:Me}),(0,$.jsx)(e0,{onSelectionChange:B}),So,(0,$.jsx)(Xb,{proOptions:Ns,position:Ss}),(0,$.jsx)(Ub,{rfId:Be,disableKeyboardA11y:Er})]})})}var zf=ff(Aw);function Hf(e){let[t,n]=(0,O.useState)(e),o=(0,O.useCallback)(r=>n(i=>uf(r,i)),[]);return[t,n,o]}function Bf(e){let[t,n]=(0,O.useState)(e),o=(0,O.useCallback)(r=>n(i=>df(r,i)),[]);return[t,n,o]}var vE=Ze.error014();function Mw({dimensions:e,lineWidth:t,variant:n,className:o}){return(0,$.jsx)("path",{strokeWidth:t,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:Ee(["react-flow__background-pattern",n,o])})}function Iw({radius:e,className:t}){return(0,$.jsx)("circle",{cx:e,cy:e,r:e,className:Ee(["react-flow__background-pattern","dots",t])})}var un;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(un||(un={}));var Tw={[un.Dots]:1,[un.Lines]:1,[un.Cross]:6},Dw=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function Vf({id:e,variant:t=un.Dots,gap:n=20,size:o,lineWidth:r=1,offset:i=0,color:s,bgColor:a,style:l,className:c,patternClassName:d}){let f=(0,O.useRef)(null),{transform:u,patternId:m}=ge(Dw,Se),b=o||Tw[t],g=t===un.Dots,w=t===un.Cross,x=Array.isArray(n)?n:[n,n],S=[x[0]*u[2]||1,x[1]*u[2]||1],y=b*u[2],v=Array.isArray(i)?i:[i,i],_=w?[y,y]:S,N=[v[0]*u[2]+_[0]/2,v[1]*u[2]+_[1]/2],A=`${m}${e||""}`;return(0,$.jsxs)("svg",{className:Ee(["react-flow__background",c]),style:{...l,...fs,"--xy-background-color-props":a,"--xy-background-pattern-color-props":s},ref:f,"data-testid":"rf__background",children:[(0,$.jsx)("pattern",{id:A,x:u[0]%S[0],y:u[1]%S[1],width:S[0],height:S[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${N[0]},-${N[1]})`,children:g?(0,$.jsx)(Iw,{radius:y/2,className:d}):(0,$.jsx)(Mw,{dimensions:_,lineWidth:r,variant:t,className:d})}),(0,$.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${A})`})]})}Vf.displayName="Background";var Ff=(0,O.memo)(Vf);function Ow(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,$.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function Pw(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,$.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function $w(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,$.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function Lw(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,$.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function Rw(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,$.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function ls({children:e,className:t,...n}){return(0,$.jsx)("button",{type:"button",className:Ee(["react-flow__controls-button",t]),...n,children:e})}var zw=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function Kf({style:e,showZoom:t=!0,showFitView:n=!0,showInteractive:o=!0,fitViewOptions:r,onZoomIn:i,onZoomOut:s,onFitView:a,onInteractiveChange:l,className:c,children:d,position:f="bottom-left",orientation:u="vertical","aria-label":m}){let b=xe(),{isInteractive:g,minZoomReached:w,maxZoomReached:x,ariaLabelConfig:S}=ge(zw,Se),{zoomIn:y,zoomOut:v,fitView:_}=hr(),N=()=>{y(),i?.()},A=()=>{v(),s?.()},E=()=>{_(r),a?.()},T=()=>{b.setState({nodesDraggable:!g,nodesConnectable:!g,elementsSelectable:!g}),l?.(!g)};return(0,$.jsxs)(ds,{className:Ee(["react-flow__controls",u==="horizontal"?"horizontal":"vertical",c]),position:f,style:e,"data-testid":"rf__controls","aria-label":m??S["controls.ariaLabel"],children:[t&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(ls,{onClick:N,className:"react-flow__controls-zoomin",title:S["controls.zoomIn.ariaLabel"],"aria-label":S["controls.zoomIn.ariaLabel"],disabled:x,children:(0,$.jsx)(Ow,{})}),(0,$.jsx)(ls,{onClick:A,className:"react-flow__controls-zoomout",title:S["controls.zoomOut.ariaLabel"],"aria-label":S["controls.zoomOut.ariaLabel"],disabled:w,children:(0,$.jsx)(Pw,{})})]}),n&&(0,$.jsx)(ls,{className:"react-flow__controls-fitview",onClick:E,title:S["controls.fitView.ariaLabel"],"aria-label":S["controls.fitView.ariaLabel"],children:(0,$.jsx)($w,{})}),o&&(0,$.jsx)(ls,{className:"react-flow__controls-interactive",onClick:T,title:S["controls.interactive.ariaLabel"],"aria-label":S["controls.interactive.ariaLabel"],children:g?(0,$.jsx)(Rw,{}):(0,$.jsx)(Lw,{})}),d]})}Kf.displayName="Controls";var qf=(0,O.memo)(Kf);function Hw({id:e,x:t,y:n,width:o,height:r,style:i,color:s,strokeColor:a,strokeWidth:l,className:c,borderRadius:d,shapeRendering:f,selected:u,onClick:m}){let{background:b,backgroundColor:g}=i||{},w=s||b||g;return(0,$.jsx)("rect",{className:Ee(["react-flow__minimap-node",{selected:u},c]),x:t,y:n,rx:d,ry:d,width:o,height:r,style:{fill:w,stroke:a,strokeWidth:l},shapeRendering:f,onClick:m?x=>m(x,e):void 0})}var Bw=(0,O.memo)(Hw),Vw=e=>e.nodes.map(t=>t.id),Nl=e=>e instanceof Function?e:()=>e;function Fw({nodeStrokeColor:e,nodeColor:t,nodeClassName:n="",nodeBorderRadius:o=5,nodeStrokeWidth:r,nodeComponent:i=Bw,onClick:s}){let a=ge(Vw,Se),l=Nl(t),c=Nl(e),d=Nl(n),f=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,$.jsx)($.Fragment,{children:a.map(u=>(0,$.jsx)(qw,{id:u,nodeColorFunc:l,nodeStrokeColorFunc:c,nodeClassNameFunc:d,nodeBorderRadius:o,nodeStrokeWidth:r,NodeComponent:i,onClick:s,shapeRendering:f},u))})}function Kw({id:e,nodeColorFunc:t,nodeStrokeColorFunc:n,nodeClassNameFunc:o,nodeBorderRadius:r,nodeStrokeWidth:i,shapeRendering:s,NodeComponent:a,onClick:l}){let{node:c,x:d,y:f,width:u,height:m}=ge(b=>{let g=b.nodeLookup.get(e);if(!g)return{node:void 0,x:0,y:0,width:0,height:0};let w=g.internals.userNode,{x,y:S}=g.internals.positionAbsolute,{width:y,height:v}=st(w);return{node:w,x,y:S,width:y,height:v}},Se);return!c||c.hidden||!ll(c)?null:(0,$.jsx)(a,{x:d,y:f,width:u,height:m,style:c.style,selected:!!c.selected,className:o(c),color:t(c),borderRadius:r,strokeColor:n(c),strokeWidth:i,shapeRendering:s,onClick:l,id:c.id})}var qw=(0,O.memo)(Kw),Yw=(0,O.memo)(Fw),Ww=200,jw=150,Uw=e=>!e.hidden,Xw=e=>{let t={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},n=!1;for(let o of e.nodeLookup.values())if(!o.hidden){n=!0;break}return{viewBB:t,boundingRect:n?il(lo(e.nodeLookup,{filter:Uw}),t):t,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},of=(e,t)=>e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height,Gw=(e,t)=>of(e.viewBB,t.viewBB)&&of(e.boundingRect,t.boundingRect)&&e.rfId===t.rfId&&e.panZoom===t.panZoom&&e.translateExtent===t.translateExtent&&e.flowWidth===t.flowWidth&&e.flowHeight===t.flowHeight&&e.ariaLabelConfig===t.ariaLabelConfig,Zw="react-flow__minimap-desc";function Yf({style:e,className:t,nodeStrokeColor:n,nodeColor:o,nodeClassName:r="",nodeBorderRadius:i=5,nodeStrokeWidth:s,nodeComponent:a,bgColor:l,maskColor:c,maskStrokeColor:d,maskStrokeWidth:f,position:u="bottom-right",onClick:m,onNodeClick:b,pannable:g=!1,zoomable:w=!1,ariaLabel:x,inversePan:S,zoomStep:y=1,offsetScale:v=5}){let _=xe(),N=(0,O.useRef)(null),{boundingRect:A,panZoom:E,viewBB:T,rfId:Y,translateExtent:R,flowWidth:H,flowHeight:B,ariaLabelConfig:k}=ge(Xw,Gw),I=e?.width??Ww,C=e?.height??jw,D=A.width/I,L=A.height/C,P=Math.max(D,L),F=P*I,q=P*C,W=v*P,te=A.x-(F-A.width)/2-W,X=A.y-(q-A.height)/2-W,se=F+W*2,ce=q+W*2,ie=`${Zw}-${Y}`,z=(0,O.useRef)(0),Z=(0,O.useRef)();z.current=P,(0,O.useEffect)(()=>{let ue=_.getState().panZoom;if(N.current&&ue)return Z.current=dd({domNode:N.current,panZoom:ue,getTransform:()=>_.getState().transform,getViewScale:()=>z.current}),()=>{Z.current?.destroy()}},[E]),(0,O.useEffect)(()=>{Z.current?.update({translateExtent:R,width:H,height:B,inversePan:S,pannable:g,zoomStep:y,zoomable:w})},[g,w,S,y,R,H,B]);let ae=m?ue=>{let[re,ye]=Z.current?.pointer(ue)||[0,0];m(ue,{x:re,y:ye})}:void 0,le=(0,O.useCallback)((ue,re)=>{let ye=_.getState().nodeLookup.get(re).internals.userNode;b?.(ue,ye)},[b]),J=b?le:void 0,oe=x??k["minimap.ariaLabel"];return(0,$.jsx)(ds,{position:u,style:{...e,"--xy-minimap-background-color-props":typeof l=="string"?l:void 0,"--xy-minimap-mask-background-color-props":typeof c=="string"?c:void 0,"--xy-minimap-mask-stroke-color-props":typeof d=="string"?d:void 0,"--xy-minimap-mask-stroke-width-props":typeof f=="number"?f*P:void 0,"--xy-minimap-node-background-color-props":typeof o=="string"?o:void 0,"--xy-minimap-node-stroke-color-props":typeof n=="string"?n:void 0,"--xy-minimap-node-stroke-width-props":typeof s=="number"?s:void 0},className:Ee(["react-flow__minimap",t]),"data-testid":"rf__minimap",children:(0,$.jsxs)("svg",{width:I,height:C,viewBox:`${te} ${X} ${se} ${ce}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":ie,ref:N,onClick:ae,children:[oe&&(0,$.jsx)("title",{id:ie,children:oe}),(0,$.jsx)(Yw,{onClick:J,nodeColor:o,nodeStrokeColor:n,nodeBorderRadius:i,nodeClassName:r,nodeStrokeWidth:s,nodeComponent:a}),(0,$.jsx)("path",{className:"react-flow__minimap-mask",d:`M${te-W},${X-W}h${se+W*2}v${ce+W*2}h${-se-W*2}z
        M${T.x},${T.y}h${T.width}v${T.height}h${-T.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}Yf.displayName="MiniMap";var kE=(0,O.memo)(Yf),Jw=e=>t=>e?`${Math.max(1/t.transform[2],1)}`:void 0,Qw={[cn.Line]:"right",[cn.Handle]:"bottom-right"};function ex({nodeId:e,position:t,variant:n=cn.Handle,className:o,style:r=void 0,children:i,color:s,minWidth:a=10,minHeight:l=10,maxWidth:c=Number.MAX_VALUE,maxHeight:d=Number.MAX_VALUE,keepAspectRatio:f=!1,resizeDirection:u,autoScale:m=!0,shouldResize:b,onResizeStart:g,onResize:w,onResizeEnd:x}){let S=yf(),y=typeof e=="string"?e:S,v=xe(),_=(0,O.useRef)(null),N=n===cn.Handle,A=ge((0,O.useCallback)(Jw(N&&m),[N,m]),Se),E=(0,O.useRef)(null),T=t??Qw[n];(0,O.useEffect)(()=>{if(!(!_.current||!y))return E.current||(E.current=gd({domNode:_.current,nodeId:y,getStoreItems:()=>{let{nodeLookup:R,transform:H,snapGrid:B,snapToGrid:k,nodeOrigin:I,domNode:C}=v.getState();return{nodeLookup:R,transform:H,snapGrid:B,snapToGrid:k,nodeOrigin:I,paneDomNode:C}},onChange:(R,H)=>{let{triggerNodeChanges:B,nodeLookup:k,parentLookup:I,nodeOrigin:C}=v.getState(),D=[],L={x:R.x,y:R.y},P=k.get(y);if(P&&P.expandParent&&P.parentId){let F=P.origin??C,q=R.width??P.measured.width??0,W=R.height??P.measured.height??0,te={id:P.id,parentId:P.parentId,rect:{width:q,height:W,...cl({x:R.x??P.position.x,y:R.y??P.position.y},{width:q,height:W},P.parentId,k,F)}},X=os([te],k,I,C);D.push(...X),L.x=R.x?Math.max(F[0]*q,R.x):void 0,L.y=R.y?Math.max(F[1]*W,R.y):void 0}if(L.x!==void 0&&L.y!==void 0){let F={id:y,type:"position",position:{...L}};D.push(F)}if(R.width!==void 0&&R.height!==void 0){let q={id:y,type:"dimensions",resizing:!0,setAttributes:u?u==="horizontal"?"width":"height":!0,dimensions:{width:R.width,height:R.height}};D.push(q)}for(let F of H){let q={...F,type:"position"};D.push(q)}B(D)},onEnd:({width:R,height:H})=>{let B={id:y,type:"dimensions",resizing:!1,dimensions:{width:R,height:H}};v.getState().triggerNodeChanges([B])}})),E.current.update({controlPosition:T,boundaries:{minWidth:a,minHeight:l,maxWidth:c,maxHeight:d},keepAspectRatio:f,resizeDirection:u,onResizeStart:g,onResize:w,onResizeEnd:x,shouldResize:b}),()=>{E.current?.destroy()}},[T,a,l,c,d,f,g,w,x,b]);let Y=T.split("-");return(0,$.jsx)("div",{className:Ee(["react-flow__resize-control","nodrag",...Y,n,o]),ref:_,style:{...r,scale:A,...s&&{[N?"backgroundColor":"borderColor"]:s}},children:i})}var SE=(0,O.memo)(ex);var Wf=`/* this gets exported as style.css and can be used for the default theming */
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
`;var jf=`/* Dify Studio \u2014 client styles. Colors come from DSH theme tokens (--dsw-alias-*). */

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

.dify-kb {
  width: min(1000px, 96%);
  max-height: 90%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--dify-border-strong);
  border-radius: 14px;
  background: var(--dify-surface);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
}

.dify-kb-body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px 18px;
  overflow: hidden;
}

.dify-kb-layout {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 230px minmax(0, 1fr);
  gap: 14px;
}

.dify-kb-side {
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-right: 12px;
  border-right: 1px solid var(--dify-border);
}

.dify-kb-create {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dify-kb-create input,
.dify-kb-form input,
.dify-kb-form textarea,
.dify-kb-query input {
  padding: 6px 8px;
  border: 1px solid var(--dify-border);
  border-radius: 7px;
  background: var(--dify-surface-2);
  color: var(--dify-text);
  font: inherit;
  font-size: 12px;
  outline: none;
}

.dify-kb-create input:focus,
.dify-kb-form input:focus,
.dify-kb-form textarea:focus,
.dify-kb-query input:focus {
  border-color: var(--dify-accent);
}

.dify-kb-list {
  flex: 1;
  min-height: 0;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dify-kb-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  width: 100%;
  padding: 7px 8px;
  border: 1px solid var(--dify-border);
  border-radius: 7px;
  background: var(--dify-surface-2);
  color: var(--dify-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.dify-kb-item:hover {
  border-color: var(--dify-border-strong);
}

.dify-kb-item.is-active {
  border-color: var(--dify-accent);
}

.dify-kb-item-name {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  font-weight: 600;
}

.dify-kb-item-meta {
  color: var(--dify-muted);
  font-size: 10px;
}

.dify-kb-main {
  min-height: 0;
  overflow: auto;
  padding-right: 2px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dify-kb-detail-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.dify-kb-detail-titles {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.dify-kb-detail-titles strong {
  font-size: 14px;
}

.dify-kb-detail-titles span,
.dify-kb-detail-titles small {
  color: var(--dify-muted);
  font-size: 11px;
}

.dify-kb-section-title {
  margin-top: 4px;
  color: var(--dify-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.dify-kb-docs {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dify-kb-doc {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 8px;
  border: 1px solid var(--dify-border);
  border-radius: 6px;
  background: var(--dify-surface-2);
}

.dify-kb-doc-info {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.dify-kb-doc-info strong {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 11px;
}

.dify-kb-doc-info small {
  color: var(--dify-muted);
  font-size: 10px;
}

.dify-kb-form {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dify-kb-form textarea {
  resize: vertical;
  line-height: 1.5;
}

.dify-kb-form .dify-btn {
  align-self: flex-start;
}

.dify-kb-query {
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
}

.dify-kb-query > input {
  flex: 1;
  min-width: 170px;
}

.dify-kb-topk {
  display: flex;
  align-items: center;
  gap: 5px;
  color: var(--dify-muted);
  font-size: 11px;
}

.dify-kb-topk input {
  width: 58px;
}

.dify-kb-results {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 2px;
}

.dify-kb-result-meta {
  color: var(--dify-muted);
  font-size: 10px;
}

.dify-kb-hit {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 8px 10px;
  border: 1px solid var(--dify-border);
  border-radius: 8px;
  background: var(--dify-surface-2);
}

.dify-kb-hit-head {
  display: flex;
  align-items: center;
  gap: 7px;
}

.dify-kb-hit-rank {
  color: var(--dify-accent);
  font-size: 11px;
  font-weight: 700;
}

.dify-kb-hit-head strong {
  font-size: 12px;
}

.dify-kb-hit-meta {
  margin-left: auto;
  color: var(--dify-muted);
  font-size: 10px;
  white-space: nowrap;
}

.dify-kb-hit-text {
  color: var(--dify-text);
  font-size: 11px;
  line-height: 1.65;
  white-space: pre-wrap;
  word-break: break-word;
}

@container (max-width: 820px) {
  .dify-kb {
    width: 98%;
  }

  .dify-kb-layout {
    grid-template-columns: 190px minmax(0, 1fr);
  }
}
`;var Uf=["start","end","answer","llm","template-transform","if-else","variable-assigner","code","http","agent"],Xf=["equals","notEquals","contains","notContains","startsWith","endsWith","isEmpty","isNotEmpty","gt","lt","gte","lte"],Gf=["GET","POST","PUT","PATCH","DELETE","HEAD"],ox="0.2.0";function Zf(){return{version:ox,kind:"app",app:{mode:"workflow",name:"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:[{id:"start_1",type:"start",position:{x:70,y:190},data:{kind:"start",title:"\u5F00\u59CB",input:"\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E Dify \u4E0E DSH \u7684\u5173\u7CFB\u3002"}},{id:"llm_1",type:"llm",position:{x:390,y:170},data:{kind:"llm",title:"LLM",systemPrompt:"\u4F60\u662F\u4E00\u540D\u4E25\u8C28\u3001\u7B80\u6D01\u7684\u6280\u672F\u52A9\u624B\u3002",prompt:"\u8BF7\u56DE\u7B54\uFF1A{{input}}"}},{id:"end_1",type:"end",position:{x:720,y:190},data:{kind:"end",title:"\u7ED3\u675F"}}],edges:[{id:"edge-start-llm",source:"start_1",target:"llm_1",sourceHandle:"out",targetHandle:"in"},{id:"edge-llm-end",source:"llm_1",target:"end_1",sourceHandle:"out",targetHandle:"in"}]}}}}var p=require("react/jsx-runtime"),mr="difyStudio",Ml="dify-studio",Jf="application/dify-studio-node",tp=(0,V.createContext)({}),Il={panel:"Dify Studio",brand:"Dify Studio",brandSub:"Workflow","toolbar.save":"\u4FDD\u5B58","toolbar.run":"\u8FD0\u884C","toolbar.stop":"\u505C\u6B62","toolbar.monitor":"\u76D1\u63A7","toolbar.knowledge":"\u77E5\u8BC6\u5E93","toolbar.reload":"\u91CD\u65B0\u52A0\u8F7D","toolbar.untitled":"\u65B0\u5DE5\u4F5C\u6D41","toolbar.dirty":"\u672A\u4FDD\u5B58","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.default":"\u9ED8\u8BA4\u6A21\u677F","toolbar.apps":"\u5DE5\u4F5C\u6D41","toolbar.new":"\u65B0\u5EFA","toolbar.delete":"\u5220\u9664","toolbar.undo":"\u64A4\u9500","toolbar.redo":"\u91CD\u505A","toolbar.deleteConfirm":"\u786E\u5B9A\u5220\u9664\u5F53\u524D\u5DE5\u4F5C\u6D41\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","toolbar.switchConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u5207\u6362\u5DE5\u4F5C\u6D41\uFF1F","toolbar.import":"\u5BFC\u5165 DSL","toolbar.export":"\u5BFC\u51FA DSL","toolbar.importConfirm":"\u5BFC\u5165 Dify DSL \u4F1A\u66FF\u6362\u5F53\u524D\u753B\u5E03\u5185\u5BB9\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5C06\u4E22\u5931\u3002","toolbar.imported":"\u5DF2\u5BFC\u5165 Dify DSL\uFF08\u5C1A\u672A\u4FDD\u5B58\uFF09","toolbar.exported":"\u5DF2\u5BFC\u51FA Dify DSL","toolbar.loading":"\u52A0\u8F7D\u4E2D\u2026","palette.title":"\u8282\u70B9","palette.start":"\u5F00\u59CB","palette.llm":"LLM","palette.agent":"Agent","palette.end":"\u7ED3\u675F","palette.answer":"\u56DE\u7B54","palette.startDesc":"\u5DE5\u4F5C\u6D41\u5165\u53E3\u4E0E\u7528\u6237\u8F93\u5165","palette.llmDesc":"\u8C03\u7528 DSH \u6A21\u578B","palette.endDesc":"\u8F93\u51FA\u6700\u7EC8\u7ED3\u679C","palette.answerDesc":"\u7EC8\u7AEF\u8F93\u51FA\u56DE\u7B54\u6587\u672C\uFF08Chatflow \u98CE\u683C\uFF09","palette.hint":"\u62D6\u62FD\u8282\u70B9\u5230\u753B\u5E03\uFF0C\u62D6\u62FD\u5706\u70B9\u8FDE\u7EBF\u3002\u9009\u4E2D\u8282\u70B9\u540E\u5728\u53F3\u4FA7\u7F16\u8F91\u3002","inspector.title":"\u8282\u70B9\u5C5E\u6027","inspector.empty":"\u9009\u62E9\u753B\u5E03\u4E0A\u7684\u8282\u70B9\u4EE5\u7F16\u8F91\u5C5E\u6027\u3002\u4E5F\u53EF\u4EE5\u7528 Backspace / Delete \u5220\u9664\u9009\u4E2D\u7684\u8282\u70B9\u6216\u8FDE\u7EBF\u3002","inspector.titleField":"\u8282\u70B9\u540D\u79F0","inspector.input":"\u7528\u6237\u8F93\u5165","inspector.systemPrompt":"System Prompt\uFF08\u53EF\u9009\uFF09","inspector.prompt":"Prompt \u6A21\u677F","inspector.promptHint":"\u4F7F\u7528 {{input}} \u5F15\u7528\u4E0A\u6E38\u8F93\u51FA\u7684\u6587\u672C\u3002","inspector.model":"\u6A21\u578B","inspector.modelDefault":"DSH \u9ED8\u8BA4\u6A21\u578B","inspector.modelNone":"\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u6A21\u578B","inspector.endHint":"\u300C\u7ED3\u675F\u300D\u8282\u70B9\u4F1A\u628A\u4E0A\u6E38\u8F93\u51FA\u4F5C\u4E3A\u6700\u7EC8\u7ED3\u679C\u3002","inspector.answer":"\u56DE\u7B54\u5185\u5BB9","inspector.answerHint":"\u652F\u6301\u53D8\u91CF\uFF08\u5982 {{input}}\u3001{{#nodes.<id>.text#}}\uFF09\uFF1B\u300C\u56DE\u7B54\u300D\u662F\u7EC8\u7AEF\u8282\u70B9\uFF0C\u6CA1\u6709\u51FA\u7EBF\uFF1B\u53EF\u540C\u65F6\u5B58\u5728\u591A\u4E2A\u56DE\u7B54\u5206\u652F\u3002","inspector.delete":"\u5220\u9664\u8282\u70B9","inspector.runTo":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","inspector.runToHint":"\u4ECE\u300C\u5F00\u59CB\u300D\u6CBF\u5F53\u524D\u6709\u6548\u8DEF\u5F84\u6267\u884C\u5230\u672C\u8282\u70B9\uFF1B\u4E0D\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E5F\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","run.title":"\u8FD0\u884C\u7ED3\u679C","run.hint":"\u70B9\u51FB\u300C\u8FD0\u884C\u300D\u6267\u884C\u5DE5\u4F5C\u6D41\u3002","run.empty":"\uFF08\u6A21\u578B\u8FD4\u56DE\u4E3A\u7A7A\uFF09","run.clear":"\u6E05\u7A7A","run.history":"\u5386\u53F2","run.historyTitle":"\u8FD0\u884C\u5386\u53F2","run.historyView":"\u5386\u53F2\u8BB0\u5F55","run.historySuccess":"\u6210\u529F","run.historyFailed":"\u5931\u8D25","run.historyEmpty":"\u6682\u65E0\u8FD0\u884C\u5386\u53F2","run.historyStream":"\u6D41\u5F0F","run.clearHistory":"\u6E05\u7A7A\u5386\u53F2","run.clearHistoryConfirm":"\u786E\u5B9A\u6E05\u7A7A\u5F53\u524D\u5DE5\u4F5C\u6D41\u7684\u5168\u90E8\u8FD0\u884C\u5386\u53F2\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","run.backToResult":"\u8FD4\u56DE\u8FD0\u884C\u7ED3\u679C","run.previewOutput":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","run.previewHint":"\u4EC5\u6267\u884C\u5230\u8BE5\u8282\u70B9\uFF08\u672A\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","run.stop":"\u505C\u6B62\u8FD0\u884C","run.cancelled":"\u8FD0\u884C\u5DF2\u53D6\u6D88","monitor.title":"\u8FD0\u884C\u76D1\u63A7","monitor.subtitle":"\u57FA\u4E8E\u4FDD\u7559\u7684\u8FD0\u884C\u5386\u53F2","monitor.retention":"\u6BCF\u5DE5\u4F5C\u6D41\u4FDD\u7559\u6700\u8FD1 20 \u6B21\u8FD0\u884C","monitor.refresh":"\u5237\u65B0","monitor.close":"\u5173\u95ED","monitor.loading":"\u6B63\u5728\u52A0\u8F7D\u76D1\u63A7\u6570\u636E\u2026","monitor.error":"\u76D1\u63A7\u6570\u636E\u52A0\u8F7D\u5931\u8D25","monitor.empty":"\u6682\u65E0\u8FD0\u884C\u6570\u636E","monitor.totalRuns":"\u603B\u8FD0\u884C\u6B21\u6570","monitor.successRate":"\u6210\u529F\u7387","monitor.avgDuration":"\u5E73\u5747\u8017\u65F6","monitor.totalTokens":"Token \u603B\u91CF","monitor.success":"\u6210\u529F","monitor.failed":"\u5931\u8D25","monitor.cancelled":"\u5DF2\u53D6\u6D88","monitor.appsWithRuns":"\u6709\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41","monitor.totalDuration":"\u603B\u8017\u65F6","monitor.inputTokens":"\u8F93\u5165","monitor.outputTokens":"\u8F93\u51FA","monitor.byWorkflow":"\u6309\u5DE5\u4F5C\u6D41","monitor.recentRuns":"\u6700\u8FD1\u8FD0\u884C","monitor.appColumn":"\u5DE5\u4F5C\u6D41","monitor.runs":"\u8FD0\u884C","monitor.rate":"\u6210\u529F\u7387","monitor.avg":"\u5E73\u5747\u8017\u65F6","monitor.tokens":"Token","monitor.lastRun":"\u6700\u8FD1\u8FD0\u884C","kb.title":"\u77E5\u8BC6\u5E93","kb.subtitle":"\u672C\u5730\u6587\u6863 \xB7 \u5206\u5757 \xB7 BM25 \u8BCD\u6CD5\u68C0\u7D22\uFF08v1\uFF09","kb.refresh":"\u5237\u65B0","kb.close":"\u5173\u95ED","kb.name":"\u540D\u79F0","kb.description":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","kb.create":"\u65B0\u5EFA\u77E5\u8BC6\u5E93","kb.empty":"\u8FD8\u6CA1\u6709\u77E5\u8BC6\u5E93\uFF0C\u5148\u521B\u5EFA\u4E00\u4E2A\u3002","kb.selectHint":"\u9009\u62E9\u5DE6\u4FA7\u7684\u77E5\u8BC6\u5E93\u67E5\u770B\u6587\u6863\u4E0E\u68C0\u7D22\u6D4B\u8BD5\u3002","kb.documents":"\u6587\u6863","kb.addDoc":"\u6DFB\u52A0\u6587\u6863","kb.docTitle":"\u6587\u6863\u6807\u9898\uFF08\u53EF\u9009\uFF09","kb.docText":"\u6587\u6863\u5185\u5BB9\uFF08\u7EAF\u6587\u672C\uFF09","kb.docTitlePlaceholder":"\u4F8B\u5982\uFF1A\u4EA7\u54C1\u8BF4\u660E","kb.docTextPlaceholder":"\u7C98\u8D34\u8981\u5165\u5E93\u7684\u7EAF\u6587\u672C\u5185\u5BB9\u2026","kb.docAdd":"\u6DFB\u52A0\u6587\u6863","kb.docDelete":"\u5220\u9664","kb.docDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u6587\u6863\uFF1F","kb.kbDelete":"\u5220\u9664\u77E5\u8BC6\u5E93","kb.kbDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u77E5\u8BC6\u5E93\u53CA\u5176\u5168\u90E8\u6587\u6863\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","kb.chunks":"\u5757","kb.noDocs":"\u6682\u65E0\u6587\u6863","kb.testTitle":"\u68C0\u7D22\u6D4B\u8BD5","kb.query":"\u67E5\u8BE2","kb.queryPlaceholder":"\u8F93\u5165\u8981\u68C0\u7D22\u7684\u95EE\u9898\u6216\u5173\u952E\u8BCD\u2026","kb.topK":"Top K","kb.search":"\u68C0\u7D22","kb.searching":"\u68C0\u7D22\u4E2D\u2026","kb.noHits":"\u6CA1\u6709\u547D\u4E2D\u7ED3\u679C","kb.score":"\u5F97\u5206","kb.totalChunks":"\u603B\u5757\u6570","kb.loading":"\u52A0\u8F7D\u4E2D\u2026","kb.nameRequired":"\u8BF7\u8F93\u5165\u77E5\u8BC6\u5E93\u540D\u79F0","kb.textRequired":"\u8BF7\u8F93\u5165\u6587\u6863\u5185\u5BB9","kb.queryRequired":"\u8BF7\u8F93\u5165\u67E5\u8BE2\u5185\u5BB9","run.step":"\u8282\u70B9","run.output":"\u6700\u7EC8\u8F93\u51FA","run.live":"\u5B9E\u65F6\u8F93\u51FA","run.liveWaiting":"\u7B49\u5F85\u6A21\u578B\u8F93\u51FA\u2026","run.nodeRunning":"\u6267\u884C\u4E2D\u2026","run.nodeDone":"\u5B8C\u6210","run.defaultInput":"\u8BF7\u8F93\u5165\u8981\u5904\u7406\u7684\u5185\u5BB9","run.confirmReload":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u91CD\u65B0\u52A0\u8F7D\uFF1F","status.loading":"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u2026","status.saved":"\u5DF2\u4FDD\u5B58","status.running":"\u6B63\u5728\u8FD0\u884C\u2026","status.runningTo":"\u6B63\u5728\u8FD0\u884C\u5230\u8282\u70B9","status.done":"\u8FD0\u884C\u5B8C\u6210","status.ranTo":"\u5DF2\u8FD0\u884C\u5230\u8282\u70B9","status.dirty":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","palette.section.basic":"\u57FA\u7840","palette.section.model":"\u6A21\u578B","palette.section.logic":"\u903B\u8F91\u4E0E\u6570\u636E","palette.template":"\u6A21\u677F","palette.templateDesc":"\u62FC\u88C5\u6587\u672C\u4E0E\u53D8\u91CF","palette.ifElse":"\u6761\u4EF6\u5206\u652F","palette.ifElseDesc":"\u6309\u6761\u4EF6\u8D70 true / false \u5206\u652F","palette.assigner":"\u53D8\u91CF\u8D4B\u503C","palette.assignerDesc":"\u5199\u5165\u5DE5\u4F5C\u6D41\u53D8\u91CF\u4F9B\u4E0B\u6E38\u5F15\u7528","inspector.nodeId":"\u8282\u70B9 ID","inspector.template":"\u6A21\u677F","inspector.templateHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.text#}}\u3001{{#vars.<name>#}}\u3002","inspector.varHint":"\u53D8\u91CF\u5199\u6CD5\uFF1A{{input}} \u4E3A\u4E0A\u6E38\u8F93\u51FA\uFF1B{{#nodes.<id>.text#}} \u5F15\u7528\u8282\u70B9\u8F93\u51FA\uFF1B{{#vars.<name>#}} \u5F15\u7528\u53D8\u91CF\u3002","inspector.ifElseHint":"\u6761\u4EF6\u6210\u7ACB\u8D70 true \u51FA\u53E3\uFF0C\u5426\u5219\u8D70 false \u51FA\u53E3\u3002","inspector.logic":"\u6761\u4EF6\u7EC4\u5408","inspector.logicAnd":"\u5168\u90E8\u6EE1\u8DB3\uFF08AND\uFF09","inspector.logicOr":"\u4EFB\u4E00\u6EE1\u8DB3\uFF08OR\uFF09","inspector.condition":"\u6761\u4EF6","inspector.conditionLeft":"\u5DE6\u503C","inspector.conditionOperator":"\u6BD4\u8F83","inspector.conditionRight":"\u53F3\u503C","inspector.addCondition":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.remove":"\u5220\u9664","inspector.assignments":"\u53D8\u91CF\u8D4B\u503C","inspector.assignmentName":"\u53D8\u91CF\u540D","inspector.assignmentValue":"\u503C","inspector.addAssignment":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.assignerHint":"\u6309\u987A\u5E8F\u8D4B\u503C\uFF0C\u4E0B\u6E38\u53EF\u7528 {{#vars.<name>#}} \u8BFB\u53D6\u3002","operator.equals":"\u7B49\u4E8E","operator.notEquals":"\u4E0D\u7B49\u4E8E","operator.contains":"\u5305\u542B","operator.notContains":"\u4E0D\u5305\u542B","operator.startsWith":"\u5F00\u5934\u662F","operator.endsWith":"\u7ED3\u5C3E\u662F","operator.isEmpty":"\u4E3A\u7A7A","operator.isNotEmpty":"\u4E0D\u4E3A\u7A7A","operator.gt":"\u5927\u4E8E\uFF08\u6570\u5B57\uFF09","operator.lt":"\u5C0F\u4E8E\uFF08\u6570\u5B57\uFF09","operator.gte":"\u5927\u4E8E\u7B49\u4E8E","operator.lte":"\u5C0F\u4E8E\u7B49\u4E8E","run.variables":"\u53D8\u91CF","run.branchTrue":"true \u5206\u652F","run.branchFalse":"false \u5206\u652F","palette.section.code":"\u4EE3\u7801\u4E0E\u7F51\u7EDC","palette.code":"\u4EE3\u7801","palette.codeDesc":"\u8FD0\u884C Python / JavaScript \u7247\u6BB5","palette.http":"HTTP","palette.httpDesc":"\u53D1\u8D77\u53D7\u63A7 HTTP \u8BF7\u6C42","palette.agentDesc":"\u8FD0\u884C\u771F\u5B9E DSH Agent\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09","inspector.language":"\u8BED\u8A00","inspector.code":"\u4EE3\u7801","inspector.codeHint":"\u5B9A\u4E49 main(inputs) \u5E76\u8FD4\u56DE JSON \u53EF\u5E8F\u5217\u5316\u5BF9\u8C61\uFF1Binputs \u542B input\uFF08\u4E0A\u6E38\u6587\u672C\uFF09\u3001vars\uFF08\u5DE5\u4F5C\u6D41\u53D8\u91CF\uFF09\u3001nodes\uFF08\u5DF2\u6267\u884C\u8282\u70B9\u8F93\u51FA\uFF09\u3002","inspector.method":"\u65B9\u6CD5","inspector.url":"URL","inspector.headers":"Request Headers","inspector.headerName":"Header \u540D","inspector.headerValue":"\u503C","inspector.addHeader":"+ \u6DFB\u52A0 Header","inspector.body":"\u8BF7\u6C42\u4F53","inspector.timeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.httpHint":"URL / Header / Body \u652F\u6301\u53D8\u91CF\uFF1B\u4E0D\u8DDF\u968F\u91CD\u5B9A\u5411\uFF1B\u7981\u6B62\u8BBF\u95EE\u672C\u673A\u4E0E\u5185\u7F51\u5730\u5740\u3002","inspector.modelDefaultOption":"DSH \u9ED8\u8BA4\u6A21\u578B\uFF08\u8DDF\u968F\u8BBE\u7F6E\uFF09","inspector.modelOverrideHint":"\u7559\u7A7A\u5219\u4F7F\u7528 DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u9009\u62E9\u8282\u70B9\u7EA7\u6A21\u578B\u8986\u76D6\uFF0C\u5E76\u8BBE\u7F6E\u6E29\u5EA6\u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","inspector.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","inspector.vars":"\u53EF\u7528\u53D8\u91CF","inspector.varInput":"\u4E0A\u6E38\u8F93\u51FA","inspector.varPrefix":"\u53D8\u91CF","inspector.copied":"\u5DF2\u590D\u5236\uFF1A","inspector.copyFailed":"\u590D\u5236\u5931\u8D25\uFF08\u526A\u8D34\u677F\u4E0D\u53EF\u7528\uFF09","inspector.copyVar":"\u70B9\u51FB\u590D\u5236\u5F15\u7528","inspector.agentTask":"\u4EFB\u52A1 / Prompt","inspector.agentTaskHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u4F1A\u4F5C\u4E3A\u7528\u6237\u6D88\u606F\u53D1\u9001\u7ED9 DSH Agent\u3002","inspector.agentPreset":"Agent Preset\uFF08\u53EF\u9009\uFF09","inspector.agentPresetHint":"\u7559\u7A7A\u4F7F\u7528\u90E8\u7F72\u9ED8\u8BA4\uFF08standard\uFF09\uFF1B\u4F8B\u5982 standard / minimal / ptc / cordis\uFF08\u4EE5\u672C\u673A preset \u4E3A\u51C6\uFF09\u3002","inspector.agentCwd":"\u5DE5\u4F5C\u76EE\u5F55\uFF08\u53EF\u9009\uFF09","inspector.agentCwdHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u5DE5\u4F5C\u76EE\u5F55\uFF1BAgent \u7684\u5DE5\u5177\u5C06\u5728\u6B64\u76EE\u5F55\u6267\u884C\u3002","inspector.agentTimeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.agentMaxSteps":"\u6700\u5927\u6B65\u6570\uFF08\u53EF\u9009\uFF0C\u8F6F\u4E0A\u9650\uFF09","inspector.agentModelNote":"Agent \u8282\u70B9\u652F\u6301\u8282\u70B9\u7EA7\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6\u8986\u76D6\uFF1B\u672A\u8BBE\u7F6E\u65F6\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\u3002","inspector.agentHint":"\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\u7B49\u5F85\uFF0C\u5728\u8D85\u65F6\u524D\u5230\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u3002"},rx={panel:"Dify Studio",brand:"Dify Studio",brandSub:"Workflow","toolbar.save":"Save","toolbar.run":"Run","toolbar.stop":"Stop","toolbar.monitor":"Monitor","toolbar.knowledge":"Knowledge","toolbar.reload":"Reload","toolbar.untitled":"New workflow","toolbar.dirty":"Unsaved","toolbar.saved":"Saved","toolbar.default":"Default template","toolbar.apps":"Workflows","toolbar.new":"New","toolbar.delete":"Delete","toolbar.undo":"Undo","toolbar.redo":"Redo","toolbar.deleteConfirm":"Delete the current workflow? This cannot be undone.","toolbar.switchConfirm":"There are unsaved changes. Switch workflows anyway?","toolbar.import":"Import DSL","toolbar.export":"Export DSL","toolbar.importConfirm":"Importing a Dify DSL replaces the current canvas. Unsaved changes will be lost. Continue?","toolbar.imported":"Dify DSL imported (not saved yet)","toolbar.exported":"Dify DSL exported","toolbar.loading":"Loading\u2026","palette.title":"Nodes","palette.start":"Start","palette.llm":"LLM","palette.agent":"Agent","palette.end":"End","palette.answer":"Answer","palette.startDesc":"Workflow entry and user input","palette.llmDesc":"Call a DSH model","palette.endDesc":"Emit the final result","palette.answerDesc":"Terminal answer output (Chatflow style)","palette.hint":"Drag nodes onto the canvas and connect handles. Select a node to edit it on the right.","inspector.title":"Node properties","inspector.empty":"Select a node to edit its properties. Backspace / Delete removes the selected node or edge.","inspector.titleField":"Node name","inspector.input":"User input","inspector.systemPrompt":"System prompt (optional)","inspector.prompt":"Prompt template","inspector.promptHint":"Use {{input}} for the upstream text.","inspector.model":"Model","inspector.modelDefault":"DSH default model","inspector.modelNone":"No model available","inspector.endHint":"The End node emits the upstream output as the final result.","inspector.answer":"Answer","inspector.answerHint":"Supports variables (for example {{input}}, {{#nodes.<id>.text#}}); Answer is a terminal node with no outgoing edge. Multiple answer branches are allowed.","inspector.delete":"Delete node","inspector.runTo":"Run to this node","inspector.runToHint":"Execute from Start along the active path up to this node; later nodes are skipped and no run-history entry is written.","run.title":"Run result","run.hint":"Click Run to execute the workflow.","run.empty":"(empty model response)","run.clear":"Clear","run.history":"History","run.historyTitle":"Run history","run.historyView":"History","run.historySuccess":"success","run.historyFailed":"failed","run.historyEmpty":"No runs recorded yet","run.historyStream":"stream","run.clearHistory":"Clear history","run.clearHistoryConfirm":"Clear all run history for this workflow? This cannot be undone.","run.backToResult":"Back to result","run.previewOutput":"Stopped at node","run.previewHint":"Executed only up to this node (later nodes skipped; no run-history entry)","run.stop":"Stop run","run.cancelled":"Run cancelled","monitor.title":"Run monitoring","monitor.subtitle":"Based on retained run history","monitor.retention":"Most recent 20 runs per workflow","monitor.refresh":"Refresh","monitor.close":"Close","monitor.loading":"Loading monitoring data\u2026","monitor.error":"Failed to load monitoring data","monitor.empty":"No run data yet","monitor.totalRuns":"Total runs","monitor.successRate":"Success rate","monitor.avgDuration":"Avg duration","monitor.totalTokens":"Total tokens","monitor.success":"success","monitor.failed":"failed","monitor.cancelled":"cancelled","monitor.appsWithRuns":"workflows with runs","monitor.totalDuration":"total time","monitor.inputTokens":"in","monitor.outputTokens":"out","monitor.byWorkflow":"By workflow","monitor.recentRuns":"Recent runs","monitor.appColumn":"Workflow","monitor.runs":"Runs","monitor.rate":"Success","monitor.avg":"Avg","monitor.tokens":"Tokens","monitor.lastRun":"Last run","kb.title":"Knowledge base","kb.subtitle":"Local documents \xB7 chunking \xB7 BM25 lexical retrieval (v1)","kb.refresh":"Refresh","kb.close":"Close","kb.name":"Name","kb.description":"Description (optional)","kb.create":"Create knowledge base","kb.empty":"No knowledge bases yet. Create one first.","kb.selectHint":"Select a knowledge base on the left to manage documents and test retrieval.","kb.documents":"Documents","kb.addDoc":"Add document","kb.docTitle":"Document title (optional)","kb.docText":"Document text (plain text)","kb.docTitlePlaceholder":"e.g. Product notes","kb.docTextPlaceholder":"Paste plain text to ingest\u2026","kb.docAdd":"Add document","kb.docDelete":"Delete","kb.docDeleteConfirm":"Delete this document?","kb.kbDelete":"Delete knowledge base","kb.kbDeleteConfirm":"Delete this knowledge base and all its documents? This cannot be undone.","kb.chunks":"chunks","kb.noDocs":"No documents yet","kb.testTitle":"Retrieval test","kb.query":"Query","kb.queryPlaceholder":"Enter a question or keywords\u2026","kb.topK":"Top K","kb.search":"Search","kb.searching":"Searching\u2026","kb.noHits":"No hits","kb.score":"score","kb.totalChunks":"total chunks","kb.loading":"Loading\u2026","kb.nameRequired":"Enter a knowledge base name.","kb.textRequired":"Enter document text.","kb.queryRequired":"Enter a query.","run.step":"Node","run.output":"Final output","run.live":"Streaming","run.liveWaiting":"Waiting for model output\u2026","run.nodeRunning":"running\u2026","run.nodeDone":"done","run.defaultInput":"Enter the text to process","run.confirmReload":"There are unsaved changes. Reload anyway?","status.loading":"Loading workflow\u2026","status.saved":"Saved","status.running":"Running\u2026","status.runningTo":"Running to","status.done":"Run finished","status.ranTo":"Stopped at","status.dirty":"Unsaved changes","palette.section.basic":"Basic","palette.section.model":"Model","palette.section.logic":"Logic & data","palette.template":"Template","palette.templateDesc":"Compose text and variables","palette.ifElse":"If / else","palette.ifElseDesc":"Route to true / false branches","palette.assigner":"Variable assigner","palette.assignerDesc":"Write workflow variables for downstream nodes","inspector.nodeId":"Node ID","inspector.template":"Template","inspector.templateHint":"Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}}.","inspector.varHint":"Variables: {{input}} is the upstream text; {{#nodes.<id>.text#}} reads a node output; {{#vars.<name>#}} reads a variable.","inspector.ifElseHint":"When the condition passes, the true outlet is used; otherwise the false outlet.","inspector.logic":"Combine conditions","inspector.logicAnd":"All must match (AND)","inspector.logicOr":"Any may match (OR)","inspector.condition":"Condition","inspector.conditionLeft":"Left value","inspector.conditionOperator":"Operator","inspector.conditionRight":"Right value","inspector.addCondition":"+ Add condition","inspector.remove":"Remove","inspector.assignments":"Variable assignments","inspector.assignmentName":"Variable name","inspector.assignmentValue":"Value","inspector.addAssignment":"+ Add variable","inspector.assignerHint":"Assignments run in order; downstream nodes read them with {{#vars.<name>#}}.","operator.equals":"equals","operator.notEquals":"does not equal","operator.contains":"contains","operator.notContains":"does not contain","operator.startsWith":"starts with","operator.endsWith":"ends with","operator.isEmpty":"is empty","operator.isNotEmpty":"is not empty","operator.gt":"greater than (number)","operator.lt":"less than (number)","operator.gte":"greater than or equal","operator.lte":"less than or equal","run.variables":"Variables","run.branchTrue":"true branch","run.branchFalse":"false branch","palette.section.code":"Code & network","palette.code":"Code","palette.codeDesc":"Run a Python / JavaScript snippet","palette.http":"HTTP","palette.httpDesc":"Make a guarded HTTP request","palette.agentDesc":"Run a real DSH agent with a tool loop","inspector.language":"Language","inspector.code":"Code","inspector.codeHint":"Define main(inputs) returning a JSON-serializable value; inputs contains input, vars and nodes.","inspector.method":"Method","inspector.url":"URL","inspector.headers":"Request headers","inspector.headerName":"Header name","inspector.headerValue":"Value","inspector.addHeader":"+ Add header","inspector.body":"Request body","inspector.timeout":"Timeout (ms)","inspector.httpHint":"Variables work in URL, headers and body; redirects are not followed; private and loopback addresses are blocked.","inspector.modelDefaultOption":"DSH default model (follow settings)","inspector.modelOverrideHint":"Leave empty to use the current DSH default. You can override provider/model per node and set temperature and reasoning effort.","inspector.temperature":"Temperature (optional, 0\u20132)","inspector.reasoningEffort":"Reasoning effort (optional)","inspector.vars":"Available variables","inspector.varInput":"upstream output","inspector.varPrefix":"variable","inspector.copied":"Copied: ","inspector.copyFailed":"Copy failed (clipboard unavailable)","inspector.copyVar":"Click to copy reference","inspector.agentTask":"Task / prompt","inspector.agentTaskHint":"Supports variables; sent as the user message to the DSH agent.","inspector.agentPreset":"Agent preset (optional)","inspector.agentPresetHint":"Empty uses the deployment default (standard); for example standard / minimal / ptc / cordis, as installed here.","inspector.agentCwd":"Working directory (optional)","inspector.agentCwdHint":"Empty uses the DSH default working directory; the agent runs tools there.","inspector.agentTimeout":"Timeout (ms)","inspector.agentMaxSteps":"Max steps (optional, soft cap)","inspector.agentModelNote":"Agent nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.","inspector.agentHint":"Creates a real DSH agent session with a tool loop. Tool calls that need approval stay paused until approved in that session or the timeout expires."},Oe=class extends Error{constructor(n,o){super(n);Ps(this,"code");this.name="StudioApiError",this.code=o}};function np(e){let t=`/dify-studio/${e}`;if(typeof document>"u")return t;try{let n=new URL(document.baseURI);return n.protocol!=="http:"&&n.protocol!=="https:"?t:(n.pathname.endsWith("/")||(n.pathname+="/"),n.search="",n.hash="",new URL(`dify-studio/${e}`,n).pathname)}catch{return t}}async function De(e,t={},n=12e4){let o=new AbortController,r=setTimeout(()=>o.abort(),n);try{let i;try{i=await fetch(np(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:t}),signal:o.signal,credentials:"same-origin"})}catch(l){throw o.signal.aborted?new Oe("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Oe(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${l instanceof Error?l.message:String(l)}`,"CONNECTION")}let s;try{s=await i.json()}catch{throw new Oe(`HTTP ${i.status}`,"PARSE")}let a=s!==null&&typeof s=="object"?s:{};if(!i.ok||a.ok===!1){let l=a.error!==null&&typeof a.error=="object"?a.error:{},c=typeof l.message=="string"?l.message:`HTTP ${i.status}`,d=typeof l.code=="string"?l.code:void 0;throw new Oe(c,d)}if(!("value"in a))throw new Oe("\u54CD\u5E94\u7F3A\u5C11 value","PARSE");return a.value}finally{clearTimeout(r)}}async function ix(e,t,n,o=6e5,r){let i=new AbortController,s=setTimeout(()=>i.abort(),o),a=()=>i.abort();r&&(r.aborted?i.abort():r.addEventListener("abort",a,{once:!0}));try{let l;try{l=await fetch(np(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:t}),signal:i.signal,credentials:"same-origin"})}catch(b){throw r?.aborted?new Oe("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new Oe("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Oe(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${b instanceof Error?b.message:String(b)}`,"CONNECTION")}if(!l.ok){let b=`HTTP ${l.status}`,g;try{let w=await l.json();typeof w.error?.message=="string"&&(b=w.error.message),typeof w.error?.code=="string"&&(g=w.error.code)}catch{}throw new Oe(b,g)}if(!(l.headers.get("content-type")??"").includes("ndjson")){let b="\u8FD0\u884C\u63A5\u53E3\u672A\u8FD4\u56DE\u4E8B\u4EF6\u6D41",g;try{let w=await l.json();typeof w.error?.message=="string"&&(b=w.error.message),typeof w.error?.code=="string"&&(g=w.error.code)}catch{}throw new Oe(b,g??"PARSE")}if(!l.body)throw new Oe("\u54CD\u5E94\u6CA1\u6709\u53EF\u8BFB\u6D41","PARSE");let d=l.body.getReader(),f=new TextDecoder,u="",m=b=>{let g=b.trim();if(g==="")return;let w;try{w=JSON.parse(g)}catch{throw new Oe("\u4E8B\u4EF6\u6D41\u5305\u542B\u975E\u6CD5 JSON","PARSE")}if(w!==null&&typeof w=="object"&&w.type==="run-error"){let x=w.error;throw new Oe(typeof x?.message=="string"?x.message:"\u8FD0\u884C\u5931\u8D25",typeof x?.code=="string"?x.code:"RUN_ERROR")}n(w)};for(;;){let{value:b,done:g}=await d.read();if(g)break;u+=f.decode(b,{stream:!0});let w=u.indexOf(`
`);for(;w>=0;){let x=u.slice(0,w);u=u.slice(w+1),m(x),w=u.indexOf(`
`)}}u+=f.decode(),u.trim()!==""&&m(u)}catch(l){throw r?.aborted?new Oe("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new Oe("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):l}finally{clearTimeout(s),r?.removeEventListener("abort",a)}}function hs(e){try{let t=new Date(e);return Number.isNaN(t.getTime())?e:t.toDateString()===new Date().toDateString()?t.toLocaleTimeString():t.toLocaleString()}catch{return e}}function ms(e){return!Number.isFinite(e)||e<0?"\u2014":e<1e3?`${Math.round(e)} ms`:`${(e/1e3).toFixed(e<1e4?2:1)} s`}function Qf(e){return e===null||!Number.isFinite(e)?"\u2014":`${(e*100).toFixed(1)}%`}function gs(e){return new Intl.NumberFormat().format(Number.isFinite(e)?e:0)}function ep(e){let n=(e.status==="success"?e.result?.output||e.input||"":e.error?.message??"").replace(/\s+/g," ").trim();return n.length>140?`${n.slice(0,140)}\u2026`:n}var sx={start:"var(--dsw-alias-state-success-primary, #3aa675)",end:"var(--dsw-alias-state-idle-primary, #8b93a7)",answer:"var(--dsw-alias-state-success-primary, #3aa675)",llm:"var(--dsw-alias-button-info-fill, #4d7cff)","template-transform":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","if-else":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-assigner":"var(--dsw-alias-state-success-primary, #3aa675)",code:"var(--dsw-alias-button-info-fill, #4d7cff)",http:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)",agent:"var(--dsw-alias-button-info-fill, #4d7cff)"},ax={start:"START",end:"END",answer:"ANSWER",llm:"LLM","template-transform":"TPL","if-else":"IF","variable-assigner":"VAR",code:"CODE",http:"HTTP",agent:"AGENT"};function lx(e,t,n){let o=`node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,r;return e==="start"?r={kind:e,title:n.start,input:n.input}:e==="llm"?r={kind:e,title:n.llm,systemPrompt:"",prompt:"{{input}}"}:e==="template-transform"?r={kind:e,title:n.template,template:"{{input}}"}:e==="if-else"?r={kind:e,title:n.ifElse,logic:"and",conditions:[{left:"{{input}}",operator:"contains",right:""}]}:e==="variable-assigner"?r={kind:e,title:n.assigner,assignments:[{name:"var1",value:"{{input}}"}]}:e==="code"?r={kind:e,title:n.code,language:"python",code:`def main(inputs):
    return {"text": inputs.get("input", "")}
`}:e==="http"?r={kind:e,title:n.http,method:"GET",url:"https://example.com",headers:[],body:"",timeoutMs:3e4}:e==="agent"?r={kind:e,title:n.agent,prompt:"{{input}}",systemPrompt:"",presetId:"",cwd:"",timeoutMs:18e4}:e==="answer"?r={kind:e,title:n.answer,answer:"{{input}}"}:r={kind:e,title:n.end},{id:o,type:e,position:t,data:r}}function cx(e){if(e.kind==="start")return e.input?.trim()||"\u2014";if(e.kind==="end")return"\u2014";if(e.kind==="answer")return e.answer?.trim()||"{{input}}";if(e.kind==="template-transform")return e.template?.trim()||"{{input}}";if(e.kind==="if-else"){let o=e.conditions??[],r=o[0],i=r?`${r.left} ${r.operator} ${r.right}`.trim():"";return`IF / ELSE \xB7 ${e.logic==="or"?"OR":"AND"}${o.length>1?` \xD7 ${o.length}`:""}${i?`
${i}`:""}`}if(e.kind==="variable-assigner"){let o=e.assignments??[];return o.length>0?o.map(r=>`${r.name} = ${r.value}`).join(`
`):"\u2014"}if(e.kind==="code"){let o=e.language==="javascript"?"JavaScript":"Python",r=(e.code??"").split(`
`).find(i=>i.trim()!=="")??"";return r?`${o} \xB7 ${r.trim()}`:o}if(e.kind==="http")return`${e.method??"GET"} ${e.url??""}`.trim();if(e.kind==="agent")return`Agent \xB7 ${e.presetId||"standard"}
${e.prompt?.trim()||"{{input}}"}`;let t=e.provider&&e.model?`${e.provider} / ${e.model}`:"",n=e.prompt?.trim()||"{{input}}";return t?`${t}
${n}`:n}function ys(e){if(e==="true")return{stroke:"var(--dsw-alias-state-success-primary, #3aa675)"};if(e==="false")return{stroke:"var(--dsw-alias-state-error-primary, #e5604d)"}}function bs(e,t,n){return{name:e,nodes:t.map(o=>({id:String(o.id),type:o.data.kind,position:{x:o.position?.x??0,y:o.position?.y??0},data:JSON.parse(JSON.stringify(o.data??{}))})),edges:n.map(o=>({id:String(o.id),source:String(o.source),target:String(o.target),sourceHandle:typeof o.sourceHandle=="string"?o.sourceHandle:null,targetHandle:typeof o.targetHandle=="string"?o.targetHandle:null}))}}function go(e){return JSON.stringify(e)}function wt({id:e,data:t,selected:n}){let o=t,i=(0,V.useContext)(tp)[e],s=sx[o.kind]??"var(--dsw-alias-state-idle-primary, #8b93a7)",a=ax[o.kind]??"NODE",l=cx(o);return(0,p.jsxs)("div",{className:`dify-node dify-node-${o.kind}${n?" is-selected":""}${i?` is-${i}`:""}`,style:{"--node-accent":s},children:[o.kind!=="start"&&(0,p.jsx)(jt,{type:"target",position:ee.Left,id:"in",className:"dify-handle"}),(0,p.jsxs)("div",{className:"dify-node-head",children:[(0,p.jsx)("span",{className:"dify-node-badge",children:a}),(0,p.jsx)("span",{className:"dify-node-title",children:o.title}),i&&(0,p.jsx)("span",{className:`dify-node-runmark is-${i}`,"aria-hidden":"true",children:i==="done"?"\u2713":i==="error"?"!":""})]}),(0,p.jsx)("div",{className:"dify-node-body",children:l}),o.kind==="if-else"&&(0,p.jsxs)("div",{className:"dify-branch-labels","aria-hidden":"true",children:[(0,p.jsx)("span",{className:"dify-branch-label is-true",children:"true"}),(0,p.jsx)("span",{className:"dify-branch-label is-false",children:"false"})]}),o.kind==="if-else"?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(jt,{type:"source",position:ee.Right,id:"true",className:"dify-handle dify-handle-true"}),(0,p.jsx)(jt,{type:"source",position:ee.Right,id:"false",className:"dify-handle dify-handle-false"})]}):o.kind!=="end"&&o.kind!=="answer"?(0,p.jsx)(jt,{type:"source",position:ee.Right,id:"out",className:"dify-handle"}):null]})}var op={start:wt,llm:wt,end:wt,answer:wt,"template-transform":wt,"if-else":wt,"variable-assigner":wt,code:wt,http:wt,agent:wt};function ux(e){let[t,n]=(0,V.useState)(0);return(0,V.useEffect)(()=>{if(!(!e||typeof e.subscribe!="function"))return e.subscribe(()=>n(o=>o+1))},[e]),t}function rp({locale:e}){let t=ux(e),n=(0,V.useCallback)(h=>{try{let M=e.bind(mr)(h);if(typeof M=="string")return M}catch{}return h in Il?Il[h]:h},[e,t]),[o,r]=(0,V.useState)(""),[i,s]=(0,V.useState)([]),[a,l]=(0,V.useState)("default"),[c,d,f]=Hf([]),[u,m,b]=Bf([]),[g,w]=(0,V.useState)(null),[x,S]=(0,V.useState)(!1),[y,v]=(0,V.useState)(null),[_,N]=(0,V.useState)(!1),[A,E]=(0,V.useState)(null),[T,Y]=(0,V.useState)(null),[R,H]=(0,V.useState)([]),[B,k]=(0,V.useState)(null),[I,C]=(0,V.useState)(null),[D,L]=(0,V.useState)(null),[P,F]=(0,V.useState)(null),[q,W]=(0,V.useState)([]),[te,X]=(0,V.useState)(!1),[se,ce]=(0,V.useState)(!1),[ie,z]=(0,V.useState)(null),[Z,ae]=(0,V.useState)(null),[le,J]=(0,V.useState)({}),[oe,ue]=(0,V.useState)(!1),[re,ye]=(0,V.useState)(null),[Me,Je]=(0,V.useState)(!1),[We,je]=(0,V.useState)(null),[Ue,$t]=(0,V.useState)(!1),[Qe,Lt]=(0,V.useState)([]),[Fe,et]=(0,V.useState)(null),[me,tt]=(0,V.useState)(null),[Tn,Dn]=(0,V.useState)(!1),[ws,yo]=(0,V.useState)(!1),[Ie,nt]=(0,V.useState)(null),[gr,Ce]=(0,V.useState)(null),[bo,yr]=(0,V.useState)(""),[wo,br]=(0,V.useState)(""),[xo,wr]=(0,V.useState)(""),[vo,xr]=(0,V.useState)(""),[ko,xs]=(0,V.useState)(""),[So,vs]=(0,V.useState)(3),[xt,dn]=(0,V.useState)(null),vr=(0,V.useRef)(null),[No,ve]=(0,V.useState)(""),{fitView:kr,screenToFlowPosition:Sr}=hr(),Nr=(0,V.useRef)(null),fn=(0,V.useRef)(null),vt=(0,V.useRef)({past:[],future:[],current:null}),ze=(0,V.useRef)(null),[,pn]=(0,V.useState)(0),He=(0,V.useCallback)(h=>{let M=h.app?.name||"\u65B0\u5DE5\u4F5C\u6D41";r(M);let K=(h.workflow?.graph?.nodes??[]).map(j=>({id:j.id,type:j.type,position:j.position,data:{...j.data}})),U=(h.workflow?.graph?.edges??[]).map(j=>({id:j.id,source:j.source,target:j.target,sourceHandle:j.sourceHandle??"out",targetHandle:j.targetHandle??"in",...ys(j.sourceHandle)?{style:ys(j.sourceHandle)}:{}}));d(K),m(U),ze.current!==null&&(window.clearTimeout(ze.current),ze.current=null),vt.current={past:[],future:[],current:bs(M,K,U)},pn(j=>j+1),w(null),L(null),F(null),X(!1),z(null),ae(null),J({}),C(null),window.setTimeout(()=>{try{kr({padding:.25,duration:200})}catch{}},80)},[kr,m,d]);(0,V.useEffect)(()=>{let h=!0;return v("load"),ve(n("status.loading")),De("bootstrap",{},6e4).then(M=>{if(!h)return;He(M.workflow);let K=M.apps??[{id:M.activeId??M.appId??"default",name:M.workflow.app?.name||"\u65B0\u5DE5\u4F5C\u6D41",createdAt:null,updatedAt:M.savedAt}];s(K),l(M.activeId??M.appId??K[0]?.id??"default"),E(M.savedAt),Y(M.model),H(M.models??[]),k(M.warning??null),N(!1),S(!0),ve("")}).catch(M=>{h&&(He(Zf()),s([{id:"default",name:n("toolbar.untitled"),createdAt:null,updatedAt:null}]),l("default"),H([]),S(!0),C(M instanceof Error?M.message:String(M)),ve(""))}).finally(()=>{h&&v(null)}),()=>{h=!1}},[]);let Ne=(0,V.useCallback)(()=>N(!0),[]),_r=(0,V.useCallback)(h=>{f(h),h.some(M=>M?.type==="position"||M?.type==="add"||M?.type==="remove"||M?.type==="replace")&&Ne()},[Ne,f]),ks=(0,V.useCallback)(h=>{b(h),h.some(M=>M?.type==="add"||M?.type==="remove"||M?.type==="replace")&&Ne()},[Ne,b]),Ss=(0,V.useCallback)(h=>{let M=ys(h.sourceHandle);m(K=>El({...h,id:`edge_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,sourceHandle:h.sourceHandle??"out",targetHandle:h.targetHandle??"in",...M?{style:M}:{}},K)),Ne()},[Ne,m]),Ns=(0,V.useCallback)(h=>{h.preventDefault();let M=h.dataTransfer.getData(Jf);if(!Uf.includes(M))return;let K=Sr({x:h.clientX,y:h.clientY}),U=lx(M,{x:K.x-100,y:K.y-36},{start:n("palette.start"),llm:n("palette.llm"),end:n("palette.end"),answer:n("palette.answer"),template:n("palette.template"),ifElse:n("palette.ifElse"),assigner:n("palette.assigner"),code:n("palette.code"),http:n("palette.http"),agent:n("palette.agent"),input:n("run.defaultInput")});d(j=>[...j,U]),w(U.id),Ne()},[Ne,Sr,d,n]),_s=(0,V.useCallback)(h=>{h.preventDefault(),h.dataTransfer.dropEffect="move"},[]),kt=(0,V.useMemo)(()=>g===null?null:c.find(h=>h.id===g)??null,[c,g]),G=kt?kt.data:null,Er=(0,V.useCallback)(async h=>{try{await navigator.clipboard.writeText(h),ve(`${n("inspector.copied")}${h}`)}catch{C(n("inspector.copyFailed"))}},[n]),_o=(0,V.useMemo)(()=>{if(!G)return[];if(!["llm","template-transform","if-else","variable-assigner","http","agent","answer"].includes(G.kind))return[];let M=[{ref:"{{input}}",label:n("inspector.varInput")}];for(let K of c){if(K.id===g)continue;let U=K.data;if(U.kind==="end"||U.kind==="answer")continue;let j=U.title||String(K.id);if(M.push({ref:`{{#nodes.${K.id}.text#}}`,label:`${j} \xB7 text`}),U.kind==="start"&&M.push({ref:`{{#nodes.${K.id}.input#}}`,label:`${j} \xB7 input`}),U.kind==="if-else"&&M.push({ref:`{{#nodes.${K.id}.result#}}`,label:`${j} \xB7 result`}),U.kind==="http"&&M.push({ref:`{{#nodes.${K.id}.status#}}`,label:`${j} \xB7 status`}),U.kind==="variable-assigner")for(let ne of U.assignments??[])M.push({ref:`{{#vars.${ne.name}#}}`,label:`${n("inspector.varPrefix")} ${ne.name}`})}return M},[c,G,g,n]),Cr=P?[...P.nodes].reverse().find(h=>h.status==="running")??null:null,Ar=P?P.nodes.map(h=>P.tokens[h.nodeId]??"").join(""):"",Mr=()=>{if(!G)return null;let h=G.provider&&G.model?`${G.provider}\0${G.model}`:"",M=new Map;for(let U of R){let j=M.get(U.provider)??[];j.push(U),M.set(U.provider,j)}let K=R.some(U=>U.provider===G.provider&&U.model===G.model);return(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.model")}),(0,p.jsxs)("select",{value:h,onChange:U=>{let j=U.target.value;if(j===""){we({provider:void 0,model:void 0});return}let[ne,...ke]=j.split("\0");we({provider:ne,model:ke.join("\0")})},children:[(0,p.jsx)("option",{value:"",children:n("inspector.modelDefaultOption")}),G.provider&&G.model&&!K&&(0,p.jsxs)("option",{value:h,children:[G.provider," / ",G.model]}),Array.from(M.entries()).map(([U,j])=>(0,p.jsx)("optgroup",{label:U,children:j.map(ne=>(0,p.jsx)("option",{value:`${ne.provider}\0${ne.model}`,children:ne.name&&ne.name!==ne.model?`${ne.name} (${ne.model})`:ne.model},`${ne.provider}\0${ne.model}`))},U))]}),(0,p.jsx)("small",{children:n("inspector.modelOverrideHint")})]})},we=(0,V.useCallback)(h=>{g!==null&&(d(M=>M.map(K=>K.id===g?{...K,data:{...K.data,...h}}:K)),Ne())},[Ne,g,d]),hn=(0,V.useCallback)(h=>{g!==null&&(d(M=>M.map(K=>{if(K.id!==g)return K;let U=K.data;return{...K,data:{...K.data,conditions:h([...U.conditions??[]])}}})),Ne())},[Ne,g,d]),On=(0,V.useCallback)(h=>{g!==null&&(d(M=>M.map(K=>{if(K.id!==g)return K;let U=K.data;return{...K,data:{...K.data,assignments:h([...U.assignments??[]])}}})),Ne())},[Ne,g,d]),Pn=(0,V.useCallback)(h=>{g!==null&&(d(M=>M.map(K=>{if(K.id!==g)return K;let U=K.data;return{...K,data:{...K.data,headers:h([...U.headers??[]])}}})),Ne())},[Ne,g,d]),Ir=(0,V.useCallback)(()=>{g!==null&&(d(h=>h.filter(M=>M.id!==g)),m(h=>h.filter(M=>M.source!==g&&M.target!==g)),w(null),Ne())},[Ne,g,m,d]),Ut=(0,V.useCallback)(()=>({version:"0.2.0",kind:"app",app:{mode:"workflow",name:o.trim()||"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:c.map(h=>({id:String(h.id),type:h.data.kind,position:{x:h.position?.x??0,y:h.position?.y??0},data:{...h.data}})),edges:u.map(h=>({id:String(h.id),source:String(h.source),target:String(h.target),sourceHandle:typeof h.sourceHandle=="string"?h.sourceHandle:null,targetHandle:typeof h.targetHandle=="string"?h.targetHandle:null}))}}}),[u,o,c]),fe=(0,V.useCallback)(h=>h instanceof Oe?h.code?`${h.message}\uFF08${h.code}\uFF09`:h.message:h instanceof Error?h.message:String(h),[]),Es=(0,V.useCallback)(async()=>{if(y===null){v("save"),C(null);try{let h=await De("save",{workflow:Ut(),id:a},6e4);E(h.savedAt),s(h.apps),l(h.id),N(!1),ve(n("status.saved"))}catch(h){C(fe(h))}finally{v(null)}}},[y,a,fe,n,Ut]),Cs=(0,V.useCallback)(async()=>{if(y===null&&!(_&&!window.confirm(n("run.confirmReload")))){v("load"),C(null),ve(n("status.loading"));try{let h=await De("bootstrap",{},6e4);He(h.workflow),h.apps&&s(h.apps),(h.activeId??h.appId)&&l(h.activeId??h.appId??"default"),E(h.savedAt),Y(h.model),H(h.models??[]),k(h.warning??null),N(!1),ve("")}catch(h){C(fe(h)),ve("")}finally{v(null)}}},[He,y,_,fe,n]),$n=(0,V.useCallback)(async()=>{try{let M=(await De("run-history",{id:a,limit:20},3e4)).runs??[];W(M),M.length===0&&X(!1)}catch{}},[a]);(0,V.useEffect)(()=>{if(!x)return;let h=!0;return De("run-history",{id:a,limit:20},3e4).then(M=>{if(!h)return;let K=M.runs??[];W(K),K.length===0&&X(!1)}).catch(()=>{h&&W([])}),()=>{h=!1}},[a,x]),(0,V.useEffect)(()=>()=>{fn.current?.abort()},[]);let Ln=(0,V.useCallback)(async h=>{if(y!==null)return;let M=new AbortController;fn.current=M,v("run"),C(null),L(null),F(null),X(!1),z(null),ae(h??null),J({}),ve(h?`${n("status.runningTo")}\u300C${h.title}\u300D`:n("status.running"));try{let K=Ut(),U=K.workflow.graph.nodes.find(ne=>ne.type==="start"),j={result:null};if(await ix("run-stream",{workflow:K,id:a,input:U?.data.input??"",...h?{stopAtNodeId:h.nodeId}:{}},ne=>{ne.type==="run-start"?(F({startedAt:ne.at,nodes:[],tokens:{}}),J({})):ne.type==="node-start"?(J(ke=>({...ke,[ne.nodeId]:"running"})),F(ke=>{let St=ke??{startedAt:Date.now(),nodes:[],tokens:{}};return{...St,nodes:[...St.nodes,{nodeId:ne.nodeId,nodeType:ne.nodeType,title:ne.title,index:ne.index,status:"running"}]}})):ne.type==="node-token"?F(ke=>ke&&{...ke,tokens:{...ke.tokens,[ne.nodeId]:(ke.tokens[ne.nodeId]??"")+ne.delta}}):ne.type==="node-end"?(J(ke=>({...ke,[ne.nodeId]:"done"})),F(ke=>ke&&{...ke,nodes:ke.nodes.map(St=>St.nodeId===ne.nodeId?{...St,status:"done"}:St)})):ne.type==="run-end"&&(j.result=ne.result,J(ke=>{let St={...ke};for(let wp of Object.keys(St))St[wp]="done";return St}),L(ne.result))},6e5,M.signal),!j.result)throw new Oe("\u8FD0\u884C\u6D41\u610F\u5916\u7ED3\u675F\uFF08\u672A\u6536\u5230 run-end\uFF09","STREAM_INCOMPLETE");ve(h?`${n("status.ranTo")}\u300C${h.title}\u300D`:n("status.done")),F(null)}catch(K){C(M.signal.aborted?n("run.cancelled"):fe(K)),ve(""),F(null),J(U=>{let j={...U};for(let ne of Object.keys(j))j[ne]==="running"&&(j[ne]="error");return j})}finally{fn.current===M&&(fn.current=null),v(null),h||(M.signal.aborted?window.setTimeout(()=>{$n()},800):$n())}},[y,a,fe,$n,n,Ut]),As=(0,V.useCallback)(()=>{Ln()},[Ln]),Ms=(0,V.useCallback)(()=>{!kt||!G||y!==null||Ln({nodeId:kt.id,title:G.title||kt.id})},[y,Ln,G,kt]),Eo=(0,V.useCallback)(()=>{fn.current?.abort()},[]),Co=(0,V.useCallback)(async()=>{Je(!0),je(null);try{let h=await De("monitor",{limit:20},3e4);ye(h)}catch(h){je(fe(h))}finally{Je(!1)}},[fe]),Tr=(0,V.useCallback)(()=>{ue(!0),Co()},[Co]),Dr=(0,V.useCallback)(()=>{ue(!1)},[]);(0,V.useEffect)(()=>{if(!oe)return;let h=M=>{M.key==="Escape"&&ue(!1)};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[oe]);let Rn=(0,V.useCallback)(async h=>{yo(!0),Ce(null);try{let M=await De("knowledge-get",{id:h},3e4);tt(M.base)}catch(M){Ce(fe(M)),tt(null)}finally{yo(!1)}},[fe]),Be=(0,V.useCallback)(async h=>{Dn(!0),Ce(null);try{let K=(await De("knowledge-list",{},3e4)).bases??[];Lt(K);let U=h&&K.some(j=>j.id===h)?h:K[0]?.id??null;et(U),dn(null),U?await Rn(U):(tt(null),yo(!1))}catch(M){Ce(fe(M))}finally{Dn(!1)}},[fe,Rn]),Is=(0,V.useCallback)(()=>{$t(!0),Ce(null),dn(null),Be()},[Be]),Or=(0,V.useCallback)(()=>$t(!1),[]),Pr=(0,V.useCallback)(h=>{et(h),dn(null),Ce(null),Rn(h)},[Rn]);(0,V.useEffect)(()=>{if(!Ue)return;let h=M=>{M.key==="Escape"&&$t(!1)};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[Ue]);let sp=(0,V.useCallback)(async()=>{if(Ie)return;let h=bo.trim();if(h===""){Ce(n("kb.nameRequired"));return}nt("create"),Ce(null);try{let M=await De("knowledge-create",{name:h,description:wo.trim()},3e4);yr(""),br(""),await Be(M.base.id)}catch(M){Ce(fe(M))}finally{nt(null)}},[fe,Ie,wo,bo,Be,n]),ap=(0,V.useCallback)(async()=>{if(!(!me||Ie)&&window.confirm(n("kb.kbDeleteConfirm"))){nt("delete-kb"),Ce(null);try{await De("knowledge-delete",{id:me.id},3e4),tt(null),dn(null),await Be()}catch(h){Ce(fe(h))}finally{nt(null)}}},[fe,Ie,me,Be,n]),lp=(0,V.useCallback)(async()=>{if(!me||Ie)return;let h=vo.trim();if(h===""){Ce(n("kb.textRequired"));return}nt("add-doc"),Ce(null);try{await De("knowledge-add-doc",{kbId:me.id,title:xo.trim(),text:h},6e4),wr(""),xr(""),await Be(me.id)}catch(M){Ce(fe(M))}finally{nt(null)}},[fe,Ie,me,vo,xo,Be,n]),cp=(0,V.useCallback)(async h=>{if(!(!me||Ie)&&window.confirm(n("kb.docDeleteConfirm"))){nt("delete-doc"),Ce(null);try{await De("knowledge-delete-doc",{kbId:me.id,docId:h},3e4),await Be(me.id)}catch(M){Ce(fe(M))}finally{nt(null)}}},[fe,Ie,me,Be,n]),up=(0,V.useCallback)(async()=>{if(!me||Ie)return;let h=ko.trim();if(h===""){Ce(n("kb.queryRequired"));return}nt("query"),Ce(null);try{let M=Math.min(10,Math.max(1,Math.round(Number(So)||3))),K=await De("knowledge-query",{kbId:me.id,query:h,topK:M},6e4);dn(K.result)}catch(M){Ce(fe(M))}finally{nt(null)}},[fe,Ie,me,ko,So,n]);(0,V.useEffect)(()=>{xt&&vr.current?.scrollIntoView({block:"nearest",behavior:"smooth"})},[xt]);let dp=(0,V.useCallback)(h=>{if(X(!1),F(null),ae(null),J({}),z(h.id),ve(`${n("run.historyView")} \xB7 ${hs(h.startedAt)}`),h.status==="success"&&h.result)L(h.result),C(null);else{L(null);let M=h.error?.message??n("run.historyFailed");C(h.error?.code?`${M}\uFF08${h.error.code}\uFF09`:M)}},[n]),fp=(0,V.useCallback)(async()=>{if(!se&&window.confirm(n("run.clearHistoryConfirm"))){ce(!0);try{let h=await De("run-history",{id:a,limit:20,clear:!0},3e4);W(h.runs??[]),X(!1),z(null)}catch(h){C(fe(h))}finally{ce(!1)}}},[a,fe,se,n]),pp=(0,V.useCallback)(async h=>{let M=h.target.value;if(!(M===a||y!==null)&&!(_&&!window.confirm(n("toolbar.switchConfirm")))){v("load"),C(null),ve(n("status.loading"));try{let K=await De("bootstrap",{id:M},6e4);He(K.workflow),s(K.apps??i),l(K.activeId??M),E(K.savedAt),Y(K.model),H(K.models??[]),k(K.warning??null),N(!1),ve("")}catch(K){C(fe(K)),ve("")}finally{v(null)}}},[i,He,y,a,_,fe,n]),hp=(0,V.useCallback)(async()=>{if(y===null&&!(_&&!window.confirm(n("toolbar.switchConfirm")))){v("load"),C(null);try{let h=await De("create",{name:n("toolbar.untitled")},6e4);He(h.workflow),s(h.apps),l(h.id),E(h.savedAt),k(null),N(!1),ve("")}catch(h){C(fe(h))}finally{v(null)}}},[He,y,_,fe,n]),mp=(0,V.useCallback)(async()=>{if(y===null&&window.confirm(n("toolbar.deleteConfirm"))){v("load"),C(null);try{let h=await De("delete",{id:a},6e4);He(h.workflow),s(h.apps),l(h.activeId),E(h.savedAt),k(h.warning??null),N(!1),ve("")}catch(h){C(fe(h))}finally{v(null)}}},[He,y,a,fe,n]),gp=(0,V.useCallback)(async h=>{let M=h.target.files?.[0];if(h.target.value="",!(!M||y!==null)&&!(_&&!window.confirm(n("toolbar.importConfirm")))){v("load"),C(null);try{let K=await M.text(),U;try{U=ua(K)}catch(ne){throw new Error(`DSL \u6587\u4EF6\u4E0D\u662F\u5408\u6CD5 YAML/JSON\uFF1A${ne instanceof Error?ne.message:String(ne)}`)}let j=await De("import-dsl",{dsl:U},6e4);He(j.workflow),s(ne=>ne.map(ke=>ke.id===a?{...ke,name:j.workflow.app.name}:ke)),k(j.warnings&&j.warnings.length>0?j.warnings.join("\uFF1B"):null),N(!0),ve(n("toolbar.imported"))}catch(K){C(fe(K)),ve("")}finally{v(null)}}},[He,y,a,_,fe,n]),yp=(0,V.useCallback)(async()=>{if(y===null){v("save"),C(null);try{let h=await De("export-dsl",{workflow:Ut(),saveToFile:!0},6e4);k(h.warnings&&h.warnings.length>0?h.warnings.join("\uFF1B"):null),ve(h.path?`${n("toolbar.exported")} \u2192 ${h.path}`:n("toolbar.exported"))}catch(h){C(fe(h)),ve("")}finally{v(null)}}},[y,fe,n,Ut]);(0,V.useEffect)(()=>{if(!x)return;let h=bs(o,c,u),M=vt.current;if(!(M.current&&go(h)===go(M.current)))return ze.current!==null&&window.clearTimeout(ze.current),ze.current=window.setTimeout(()=>{ze.current=null;let K=bs(o,c,u),U=vt.current;if(!U.current){U.current=K,pn(j=>j+1);return}go(K)!==go(U.current)&&(U.past=[...U.past.slice(-49),U.current],U.future=[],U.current=K,pn(j=>j+1))},350),()=>{ze.current!==null&&(window.clearTimeout(ze.current),ze.current=null)}},[o,c,u,x]);let $r=(0,V.useCallback)(()=>{ze.current!==null&&(window.clearTimeout(ze.current),ze.current=null);let h=bs(o,c,u),M=vt.current;if(!M.current){M.current=h;return}go(h)!==go(M.current)&&(M.past=[...M.past.slice(-49),M.current],M.future=[],M.current=h)},[o,c,u]),Lr=(0,V.useCallback)(h=>{r(h.name),d(h.nodes.map(M=>({id:M.id,type:M.type,position:{x:M.position.x,y:M.position.y},data:JSON.parse(JSON.stringify(M.data??{}))}))),m(h.edges.map(M=>{let K=ys(M.sourceHandle);return{...M,...K?{style:K}:{}}})),w(null),N(!0),C(null)},[m,d]),Ts=(0,V.useCallback)(()=>{if(y!==null)return;$r();let h=vt.current;if(h.past.length===0)return;let M=h.past[h.past.length-1];h.past=h.past.slice(0,-1),h.current&&(h.future=[h.current,...h.future].slice(0,50)),h.current=M,Lr(M),pn(K=>K+1)},[Lr,y,$r]),Ds=(0,V.useCallback)(()=>{if(y!==null)return;$r();let h=vt.current;if(h.future.length===0)return;let M=h.future[0];h.future=h.future.slice(1),h.current&&(h.past=[...h.past.slice(-49),h.current]),h.current=M,Lr(M),pn(K=>K+1)},[Lr,y,$r]);(0,V.useEffect)(()=>{let h=M=>{if(!x||y!==null)return;let K=M.target,U=K?.tagName?.toLowerCase();if(U==="input"||U==="textarea"||U==="select"||K?.isContentEditable===!0||!(M.ctrlKey||M.metaKey))return;let j=M.key.toLowerCase();j==="z"&&!M.shiftKey?(M.preventDefault(),Ts()):(j==="z"&&M.shiftKey||j==="y")&&(M.preventDefault(),Ds())};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[y,x,Ds,Ts]);let Tl=A?`${n("toolbar.saved")} ${(()=>{try{return new Date(A).toLocaleTimeString()}catch{return""}})()}`:"",bp=[{key:"basic",title:n("palette.section.basic"),items:[{kind:"start",label:n("palette.start"),desc:n("palette.startDesc"),glyph:"\u25B6"},{kind:"end",label:n("palette.end"),desc:n("palette.endDesc"),glyph:"\u25A0"},{kind:"answer",label:n("palette.answer"),desc:n("palette.answerDesc"),glyph:"ANS"}]},{key:"model",title:n("palette.section.model"),items:[{kind:"llm",label:n("palette.llm"),desc:n("palette.llmDesc"),glyph:"AI"},{kind:"agent",label:n("palette.agent"),desc:n("palette.agentDesc"),glyph:"AG"}]},{key:"logic",title:n("palette.section.logic"),items:[{kind:"template-transform",label:n("palette.template"),desc:n("palette.templateDesc"),glyph:"{ }"},{kind:"if-else",label:n("palette.ifElse"),desc:n("palette.ifElseDesc"),glyph:"IF"},{kind:"variable-assigner",label:n("palette.assigner"),desc:n("palette.assignerDesc"),glyph:"VAR"}]},{key:"code",title:n("palette.section.code"),items:[{kind:"code",label:n("palette.code"),desc:n("palette.codeDesc"),glyph:"</>"},{kind:"http",label:n("palette.http"),desc:n("palette.httpDesc"),glyph:"HTTP"}]}];return(0,p.jsxs)("div",{className:"dify-studio",children:[(0,p.jsxs)("header",{className:"dify-toolbar",children:[(0,p.jsxs)("div",{className:"dify-brand",children:[(0,p.jsx)("span",{className:"dify-brand-mark","aria-hidden":"true",children:"D"}),(0,p.jsx)("span",{children:n("brand")}),(0,p.jsx)("span",{className:"dify-brand-sub",children:n("brandSub")})]}),(0,p.jsxs)("select",{className:"dify-app-select",value:a,onChange:pp,disabled:y!==null||i.length===0,"aria-label":n("toolbar.apps"),title:n("toolbar.apps"),children:[i.length===0&&(0,p.jsx)("option",{value:a,children:n("toolbar.loading")}),i.map(h=>(0,p.jsx)("option",{value:h.id,children:h.name},h.id))]}),(0,p.jsx)("input",{className:"dify-name",value:o,onChange:h=>{r(h.target.value),Ne()},placeholder:n("toolbar.untitled"),"aria-label":n("toolbar.untitled"),spellCheck:!1}),(0,p.jsx)("span",{className:"dify-toolbar-spacer"}),(0,p.jsx)("span",{className:"dify-status",title:Tl||void 0,children:y==="load"?n("toolbar.loading"):_?n("toolbar.dirty"):Tl||n("toolbar.default")}),(0,p.jsx)("input",{ref:Nr,type:"file",accept:".yml,.yaml,.json",style:{display:"none"},onChange:gp}),(0,p.jsxs)("div",{className:"dify-history",children:[(0,p.jsx)("button",{className:"dify-btn is-icon",type:"button",onClick:Ts,disabled:y!==null||!x||vt.current.past.length===0,title:`${n("toolbar.undo")} (Ctrl+Z)`,"aria-label":n("toolbar.undo"),children:(0,p.jsx)("span",{"aria-hidden":"true",children:"\u21B6"})}),(0,p.jsx)("button",{className:"dify-btn is-icon",type:"button",onClick:Ds,disabled:y!==null||!x||vt.current.future.length===0,title:`${n("toolbar.redo")} (Ctrl+Shift+Z / Ctrl+Y)`,"aria-label":n("toolbar.redo"),children:(0,p.jsx)("span",{"aria-hidden":"true",children:"\u21B7"})})]}),(0,p.jsxs)("div",{className:"dify-toolbar-actions",children:[(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>Nr.current?.click(),disabled:y!==null||!x,children:n("toolbar.import")}),(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:yp,disabled:y!==null||!x,children:n("toolbar.export")}),(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:hp,disabled:y!==null||!x,children:n("toolbar.new")}),(0,p.jsx)("button",{className:"dify-btn is-danger",type:"button",onClick:mp,disabled:y!==null||!x,children:n("toolbar.delete")}),(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:Cs,disabled:y!==null,children:n("toolbar.reload")}),(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:Es,disabled:y!==null||!x,children:n("toolbar.save")}),(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:Tr,disabled:y!==null||!x,children:n("toolbar.monitor")}),(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:Is,disabled:y!==null||!x,children:n("toolbar.knowledge")}),y==="run"?(0,p.jsx)("button",{className:"dify-btn is-danger",type:"button",onClick:Eo,children:n("toolbar.stop")}):(0,p.jsx)("button",{className:"dify-btn is-primary",type:"button",onClick:As,disabled:y!==null||!x,children:n("toolbar.run")})]})]}),B&&(0,p.jsx)("div",{className:"dify-banner is-warning",role:"status",children:B}),(0,p.jsxs)("div",{className:"dify-main",children:[(0,p.jsxs)("aside",{className:"dify-palette","aria-label":n("palette.title"),children:[(0,p.jsx)("div",{className:"dify-section-title",children:n("palette.title")}),bp.map(h=>(0,p.jsxs)(V.default.Fragment,{children:[(0,p.jsx)("div",{className:"dify-section-title dify-palette-section-title",children:h.title}),h.items.map(M=>(0,p.jsxs)("div",{className:`dify-palette-item dify-palette-${M.kind}`,draggable:!0,onDragStart:K=>{K.dataTransfer.setData(Jf,M.kind),K.dataTransfer.effectAllowed="move"},title:M.desc,children:[(0,p.jsx)("span",{className:"dify-palette-glyph","aria-hidden":"true",children:M.glyph}),(0,p.jsxs)("span",{className:"dify-palette-text",children:[(0,p.jsx)("strong",{children:M.label}),(0,p.jsx)("small",{children:M.desc})]})]},M.kind))]},h.key)),(0,p.jsx)("p",{className:"dify-palette-hint",children:n("palette.hint")})]}),(0,p.jsx)("div",{className:"dify-canvas",onDragOver:_s,onDrop:Ns,"data-testid":"dify-studio-canvas",children:(0,p.jsx)(tp.Provider,{value:le,children:(0,p.jsxs)(zf,{nodes:c,edges:u,nodeTypes:op,onNodesChange:_r,onEdgesChange:ks,onConnect:Ss,onNodeClick:(h,M)=>w(M.id),onPaneClick:()=>w(null),onNodesDelete:h=>{g&&h.some(M=>M.id===g)&&w(null)},fitView:!0,fitViewOptions:{padding:.25},minZoom:.2,maxZoom:1.8,deleteKeyCode:["Backspace","Delete"],defaultEdgeOptions:{type:"default"},colorMode:"system",children:[(0,p.jsx)(Ff,{color:"var(--dsw-alias-border-l2)",gap:18,size:1}),(0,p.jsx)(qf,{showInteractive:!1})]})})}),(0,p.jsxs)("aside",{className:"dify-inspector","aria-label":n("inspector.title"),children:[(0,p.jsx)("div",{className:"dify-section-title",children:n("inspector.title")}),kt&&G?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("div",{className:"dify-inspector-head",children:[(0,p.jsx)("span",{className:`dify-kind-pill dify-kind-${G.kind}`,children:G.kind.toUpperCase()}),(0,p.jsxs)("span",{className:"dify-inspector-head-actions",children:[(0,p.jsxs)("button",{className:"dify-btn dify-btn-run-to",type:"button",onClick:Ms,disabled:y!==null||!x,title:n("inspector.runToHint"),children:["\u25B6 ",n("inspector.runTo")]}),(0,p.jsx)("button",{className:"dify-link-danger",type:"button",onClick:Ir,children:n("inspector.delete")})]})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.titleField")}),(0,p.jsx)("input",{value:G.title,onChange:h=>we({title:h.target.value}),maxLength:200})]}),(0,p.jsxs)("div",{className:"dify-node-id",children:[n("inspector.nodeId"),": ",(0,p.jsx)("code",{children:kt.id})]}),G.kind==="start"&&(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.input")}),(0,p.jsx)("textarea",{value:G.input??"",onChange:h=>we({input:h.target.value}),rows:5,placeholder:n("run.defaultInput")})]}),G.kind==="llm"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.systemPrompt")}),(0,p.jsx)("textarea",{value:G.systemPrompt??"",onChange:h=>we({systemPrompt:h.target.value}),rows:4,placeholder:"You are a helpful assistant."})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.prompt")}),(0,p.jsx)("textarea",{value:G.prompt??"",onChange:h=>we({prompt:h.target.value}),rows:7,placeholder:"{{input}}"}),(0,p.jsx)("small",{children:n("inspector.promptHint")})]}),Mr(),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.temperature")}),(0,p.jsx)("input",{type:"number",min:0,max:2,step:.1,value:G.temperature??"",onChange:h=>we({temperature:h.target.value===""?void 0:Number(h.target.value)}),placeholder:"\u2014"})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.reasoningEffort")}),(0,p.jsx)("input",{value:G.reasoningEffort??"",onChange:h=>we({reasoningEffort:h.target.value===""?void 0:h.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,p.jsxs)("div",{className:"dify-model-note",children:[(0,p.jsx)("span",{children:n("inspector.model")}),(0,p.jsx)("strong",{children:G.provider&&G.model?`${G.provider} / ${G.model}`:T?`${T.provider} / ${T.model}${T.reasoningEffort?` \xB7 ${T.reasoningEffort}`:""}`:n("inspector.modelNone")}),!G.provider&&T&&(0,p.jsx)("small",{children:n("inspector.modelDefault")})]}),(0,p.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.varHint")})]}),G.kind==="template-transform"&&(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.template")}),(0,p.jsx)("textarea",{value:G.template??"",onChange:h=>we({template:h.target.value}),rows:8,placeholder:"{{input}}"}),(0,p.jsx)("small",{children:n("inspector.templateHint")})]}),G.kind==="if-else"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.ifElseHint")}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.logic")}),(0,p.jsxs)("select",{value:G.logic??"and",onChange:h=>we({logic:h.target.value==="or"?"or":"and"}),children:[(0,p.jsx)("option",{value:"and",children:n("inspector.logicAnd")}),(0,p.jsx)("option",{value:"or",children:n("inspector.logicOr")})]})]}),(G.conditions??[]).map((h,M)=>(0,p.jsxs)("div",{className:"dify-condition",children:[(0,p.jsxs)("div",{className:"dify-condition-head",children:[(0,p.jsxs)("span",{children:[n("inspector.condition")," ",M+1]}),(0,p.jsx)("button",{className:"dify-link-danger",type:"button",onClick:()=>hn(K=>K.filter((U,j)=>j!==M)),children:n("inspector.remove")})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.conditionLeft")}),(0,p.jsx)("input",{value:h.left,onChange:K=>hn(U=>U.map((j,ne)=>ne===M?{...j,left:K.target.value}:j)),placeholder:"{{input}}"})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.conditionOperator")}),(0,p.jsx)("select",{value:h.operator,onChange:K=>hn(U=>U.map((j,ne)=>ne===M?{...j,operator:K.target.value}:j)),children:Xf.map(K=>(0,p.jsx)("option",{value:K,children:n(`operator.${K}`)},K))})]}),h.operator!=="isEmpty"&&h.operator!=="isNotEmpty"&&(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.conditionRight")}),(0,p.jsx)("input",{value:h.right,onChange:K=>hn(U=>U.map((j,ne)=>ne===M?{...j,right:K.target.value}:j)),placeholder:"value"})]})]},M)),(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>hn(h=>[...h,{left:"{{input}}",operator:"contains",right:""}]),children:n("inspector.addCondition")}),(0,p.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.varHint")})]}),G.kind==="variable-assigner"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.assignerHint")}),(G.assignments??[]).map((h,M)=>(0,p.jsxs)("div",{className:"dify-condition",children:[(0,p.jsxs)("div",{className:"dify-condition-head",children:[(0,p.jsxs)("span",{children:[n("inspector.assignments")," ",M+1]}),(0,p.jsx)("button",{className:"dify-link-danger",type:"button",onClick:()=>On(K=>K.filter((U,j)=>j!==M)),children:n("inspector.remove")})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.assignmentName")}),(0,p.jsx)("input",{value:h.name,onChange:K=>On(U=>U.map((j,ne)=>ne===M?{...j,name:K.target.value}:j)),spellCheck:!1})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.assignmentValue")}),(0,p.jsx)("input",{value:h.value,onChange:K=>On(U=>U.map((j,ne)=>ne===M?{...j,value:K.target.value}:j)),placeholder:"{{input}}"})]})]},M)),(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>On(h=>[...h,{name:`var${h.length+1}`,value:"{{input}}"}]),children:n("inspector.addAssignment")}),(0,p.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.varHint")})]}),G.kind==="agent"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.agentTask")}),(0,p.jsx)("textarea",{value:G.prompt??"",onChange:h=>we({prompt:h.target.value}),rows:6,placeholder:"{{input}}"}),(0,p.jsx)("small",{children:n("inspector.agentTaskHint")})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.systemPrompt")}),(0,p.jsx)("textarea",{value:G.systemPrompt??"",onChange:h=>we({systemPrompt:h.target.value}),rows:4,placeholder:"You are a helpful coding agent."})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.agentPreset")}),(0,p.jsx)("input",{value:G.presetId??"",onChange:h=>we({presetId:h.target.value}),placeholder:"standard",spellCheck:!1}),(0,p.jsx)("small",{children:n("inspector.agentPresetHint")})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.agentCwd")}),(0,p.jsx)("input",{value:G.cwd??"",onChange:h=>we({cwd:h.target.value}),placeholder:"F:\\\\path\\\\to\\\\repo",spellCheck:!1}),(0,p.jsx)("small",{children:n("inspector.agentCwdHint")})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.agentTimeout")}),(0,p.jsx)("input",{type:"number",min:1e3,max:6e5,step:1e3,value:G.timeoutMs??18e4,onChange:h=>we({timeoutMs:Number(h.target.value)||void 0})})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.agentMaxSteps")}),(0,p.jsx)("input",{type:"number",min:1,max:1e3,step:1,value:G.maxSteps??"",onChange:h=>we({maxSteps:h.target.value===""?void 0:Number(h.target.value)}),placeholder:"\u2014"})]}),Mr(),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.reasoningEffort")}),(0,p.jsx)("input",{value:G.reasoningEffort??"",onChange:h=>we({reasoningEffort:h.target.value===""?void 0:h.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,p.jsxs)("div",{className:"dify-model-note",children:[(0,p.jsx)("span",{children:n("inspector.model")}),(0,p.jsx)("strong",{children:G.provider&&G.model?`${G.provider} / ${G.model}`:T?`${T.provider} / ${T.model}${T.reasoningEffort?` \xB7 ${T.reasoningEffort}`:""}`:n("inspector.modelNone")}),(0,p.jsx)("small",{children:n("inspector.agentModelNote")})]}),(0,p.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.agentHint")}),(0,p.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.varHint")})]}),G.kind==="code"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.language")}),(0,p.jsxs)("select",{value:G.language??"python",onChange:h=>we({language:h.target.value==="javascript"?"javascript":"python"}),children:[(0,p.jsx)("option",{value:"python",children:"Python"}),(0,p.jsx)("option",{value:"javascript",children:"JavaScript"})]})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.code")}),(0,p.jsx)("textarea",{className:"dify-code-input",value:G.code??"",onChange:h=>we({code:h.target.value}),rows:14,spellCheck:!1,placeholder:`def main(inputs):
    return {"text": inputs.get("input", "")}`})]}),(0,p.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.codeHint")})]}),G.kind==="http"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.method")}),(0,p.jsx)("select",{value:G.method??"GET",onChange:h=>we({method:h.target.value}),children:Gf.map(h=>(0,p.jsx)("option",{value:h,children:h},h))})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.url")}),(0,p.jsx)("input",{value:G.url??"",onChange:h=>we({url:h.target.value}),placeholder:"https://example.com/api",spellCheck:!1})]}),(G.headers??[]).map((h,M)=>(0,p.jsxs)("div",{className:"dify-condition",children:[(0,p.jsxs)("div",{className:"dify-condition-head",children:[(0,p.jsxs)("span",{children:[n("inspector.headers")," ",M+1]}),(0,p.jsx)("button",{className:"dify-link-danger",type:"button",onClick:()=>Pn(K=>K.filter((U,j)=>j!==M)),children:n("inspector.remove")})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.headerName")}),(0,p.jsx)("input",{value:h.name,onChange:K=>Pn(U=>U.map((j,ne)=>ne===M?{...j,name:K.target.value}:j)),placeholder:"Authorization",spellCheck:!1})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.headerValue")}),(0,p.jsx)("input",{value:h.value,onChange:K=>Pn(U=>U.map((j,ne)=>ne===M?{...j,value:K.target.value}:j)),placeholder:"Bearer {{#vars.token#}}",spellCheck:!1})]})]},M)),(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>Pn(h=>[...h,{name:"",value:""}]),children:n("inspector.addHeader")}),(G.method??"GET")!=="GET"&&(G.method??"GET")!=="HEAD"&&(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.body")}),(0,p.jsx)("textarea",{value:G.body??"",onChange:h=>we({body:h.target.value}),rows:5,placeholder:'{"key": "{{input}}"}',spellCheck:!1})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.timeout")}),(0,p.jsx)("input",{type:"number",min:1e3,max:12e4,step:1e3,value:G.timeoutMs??3e4,onChange:h=>we({timeoutMs:Number(h.target.value)||void 0})})]}),(0,p.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.httpHint")})]}),_o.length>0&&(0,p.jsxs)("details",{className:"dify-vars",children:[(0,p.jsxs)("summary",{children:[n("inspector.vars")," (",_o.length,")"]}),(0,p.jsx)("div",{className:"dify-vars-list",children:_o.map((h,M)=>(0,p.jsxs)("button",{className:"dify-var-item",type:"button",onClick:()=>Er(h.ref),title:n("inspector.copyVar"),children:[(0,p.jsx)("code",{children:h.ref}),(0,p.jsx)("span",{children:h.label})]},`${h.ref}-${M}`))})]}),G.kind==="answer"&&(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.answer")}),(0,p.jsx)("textarea",{value:G.answer??"",onChange:h=>we({answer:h.target.value}),rows:6,placeholder:"{{input}}"}),(0,p.jsx)("small",{children:n("inspector.answerHint")})]}),G.kind==="end"&&(0,p.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.endHint")})]}):(0,p.jsx)("p",{className:"dify-inspector-empty",children:n("inspector.empty")})]})]}),(0,p.jsxs)("footer",{className:"dify-run",children:[(0,p.jsxs)("div",{className:"dify-run-head",children:[(0,p.jsx)("span",{children:n(te?"run.historyTitle":"run.title")}),(0,p.jsxs)("span",{className:"dify-run-head-actions",children:[No&&!te&&(0,p.jsx)("span",{className:"dify-run-status",children:No}),y==="run"&&!te&&(0,p.jsx)("button",{className:"dify-btn is-danger",type:"button",onClick:Eo,children:n("run.stop")}),q.length>0&&(0,p.jsx)("button",{className:"dify-btn is-ghost",type:"button",onClick:()=>{te||$n(),X(h=>!h)},disabled:y!==null,children:te?n("run.backToResult"):`${n("run.history")} (${q.length})`}),te&&q.length>0&&(0,p.jsx)("button",{className:"dify-btn is-ghost",type:"button",onClick:()=>{fp()},disabled:se,children:n("run.clearHistory")}),!te&&D&&(0,p.jsx)("button",{className:"dify-btn is-ghost",type:"button",onClick:()=>{L(null),ve(""),z(null),ae(null),J({})},children:n("run.clear")})]})]}),(0,p.jsxs)("div",{className:"dify-run-scroll",children:[I&&!te&&(0,p.jsx)("div",{className:"dify-banner is-error",role:"alert",children:I}),te?q.length>0?(0,p.jsx)("div",{className:"dify-history-list",children:q.map(h=>(0,p.jsxs)("button",{type:"button",className:`dify-history-item${ie===h.id?" is-active":""}`,onClick:()=>dp(h),title:ep(h),children:[(0,p.jsx)("span",{className:`dify-history-status is-${h.status}`,children:h.status==="success"?n("run.historySuccess"):n("run.historyFailed")}),(0,p.jsx)("span",{className:"dify-history-time",children:hs(h.startedAt)}),(0,p.jsxs)("span",{className:"dify-history-ms",children:[h.ms," ms",h.source==="stream"?` \xB7 ${n("run.historyStream")}`:""]}),(0,p.jsx)("span",{className:"dify-history-preview",children:ep(h)||n("run.empty")})]},h.id))}):(0,p.jsx)("div",{className:"dify-run-empty",children:n("run.historyEmpty")}):D?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)("div",{className:"dify-run-output-label",children:Z?`${n("run.previewOutput")} \xB7 ${Z.title}`:n("run.output")}),Z&&(0,p.jsx)("div",{className:"dify-preview-note",children:n("run.previewHint")}),(0,p.jsx)("div",{className:"dify-run-output",children:D.output||n("run.empty")}),(0,p.jsx)("div",{className:"dify-steps",children:D.steps.map((h,M)=>(0,p.jsxs)("details",{className:"dify-step",children:[(0,p.jsxs)("summary",{children:[(0,p.jsx)("span",{className:`dify-step-dot dify-step-${h.nodeType}`}),(0,p.jsx)("span",{children:h.title}),(0,p.jsxs)("span",{className:"dify-step-meta",children:[h.branch&&(0,p.jsx)("span",{className:`dify-branch-chip is-${h.branch}`,children:h.branch==="true"?n("run.branchTrue"):n("run.branchFalse")}),h.provider&&h.model?`${h.provider}/${h.model} \xB7 `:"",h.ms," ms"]})]}),(0,p.jsxs)("div",{className:"dify-step-body",children:[(0,p.jsxs)("div",{children:[(0,p.jsx)("span",{children:"input"}),(0,p.jsx)("pre",{children:h.input||"\u2014"})]}),(0,p.jsxs)("div",{children:[(0,p.jsx)("span",{children:"output"}),(0,p.jsx)("pre",{children:h.output||"\u2014"})]}),h.fields&&Object.keys(h.fields).length>0&&(0,p.jsxs)("div",{children:[(0,p.jsx)("span",{children:"fields"}),(0,p.jsx)("pre",{children:Object.entries(h.fields).map(([K,U])=>`${K}=${U}`).join(`
`)})]})]})]},`${h.nodeId}-${M}`))}),D.variables&&Object.keys(D.variables).length>0&&(0,p.jsxs)("div",{className:"dify-usage",children:[n("run.variables"),": ",Object.entries(D.variables).map(([h,M])=>`${h}=${M}`).join(" \xB7 ")]}),D.usage&&(0,p.jsxs)("div",{className:"dify-usage",children:["tokens: ",D.usage.inputTokens??0," in / ",D.usage.outputTokens??0," out"]})]}):P?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("div",{className:"dify-run-output-label",children:[n("run.live"),Cr&&(0,p.jsxs)("span",{className:"dify-run-live-node",children:[" \xB7 ",Cr.title]})]}),(0,p.jsx)("div",{className:"dify-run-output dify-run-live","aria-live":"polite",children:Ar?(0,p.jsxs)(p.Fragment,{children:[Ar,(0,p.jsx)("span",{className:"dify-caret","aria-hidden":"true"})]}):(0,p.jsx)("span",{className:"dify-run-waiting",children:n("run.liveWaiting")})}),(0,p.jsx)("div",{className:"dify-live-nodes",children:P.nodes.map(h=>(0,p.jsxs)("div",{className:`dify-live-node is-${h.status}`,children:[(0,p.jsx)("span",{className:`dify-step-dot dify-step-${h.nodeType}`}),(0,p.jsx)("span",{children:h.title}),(0,p.jsx)("span",{className:"dify-live-state",children:h.status==="running"?n("run.nodeRunning"):n("run.nodeDone")})]},`${h.nodeId}-${h.index}`))})]}):(0,p.jsx)("div",{className:"dify-run-empty",children:I?"":No||n("run.hint")})]})]}),oe&&(0,p.jsx)("div",{className:"dify-monitor-backdrop",role:"presentation",onClick:Dr,children:(0,p.jsxs)("div",{className:"dify-monitor",role:"dialog","aria-modal":"true","aria-label":n("monitor.title"),onClick:h=>h.stopPropagation(),children:[(0,p.jsxs)("div",{className:"dify-monitor-head",children:[(0,p.jsxs)("div",{className:"dify-monitor-titles",children:[(0,p.jsx)("strong",{children:n("monitor.title")}),(0,p.jsxs)("span",{children:[n("monitor.subtitle")," \xB7 ",n("monitor.retention")]})]}),(0,p.jsxs)("span",{className:"dify-monitor-head-actions",children:[(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>{Co()},disabled:Me,children:n("monitor.refresh")}),(0,p.jsx)("button",{className:"dify-btn is-ghost",type:"button",onClick:Dr,children:n("monitor.close")})]})]}),(0,p.jsxs)("div",{className:"dify-monitor-scroll",children:[We&&(0,p.jsx)("div",{className:"dify-banner is-error",role:"alert",children:`${n("monitor.error")}\uFF1A${We}`}),Me&&!re?(0,p.jsx)("div",{className:"dify-run-empty",children:n("monitor.loading")}):re?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("div",{className:"dify-monitor-cards",children:[(0,p.jsxs)("div",{className:"dify-monitor-card",children:[(0,p.jsx)("span",{children:n("monitor.totalRuns")}),(0,p.jsx)("strong",{children:re.totals.runs}),(0,p.jsxs)("small",{children:[n("monitor.success")," ",re.totals.success," \xB7 ",n("monitor.failed")," ",re.totals.error," \xB7 ",n("monitor.cancelled")," ",re.totals.cancelled]})]}),(0,p.jsxs)("div",{className:"dify-monitor-card",children:[(0,p.jsx)("span",{children:n("monitor.successRate")}),(0,p.jsx)("strong",{children:Qf(re.totals.successRate)}),(0,p.jsxs)("small",{children:[re.totals.appsWithRuns," / ",re.totals.apps," ",n("monitor.appsWithRuns")]})]}),(0,p.jsxs)("div",{className:"dify-monitor-card",children:[(0,p.jsx)("span",{children:n("monitor.avgDuration")}),(0,p.jsx)("strong",{children:re.totals.avgMs===null?"\u2014":ms(re.totals.avgMs)}),(0,p.jsxs)("small",{children:[n("monitor.totalDuration")," ",ms(re.totals.totalMs)]})]}),(0,p.jsxs)("div",{className:"dify-monitor-card",children:[(0,p.jsx)("span",{children:n("monitor.totalTokens")}),(0,p.jsx)("strong",{children:gs(re.totals.totalTokens)}),(0,p.jsxs)("small",{children:[n("monitor.inputTokens")," ",gs(re.totals.inputTokens)," \xB7 ",n("monitor.outputTokens")," ",gs(re.totals.outputTokens)]})]})]}),(0,p.jsxs)("div",{className:"dify-monitor-section-title",children:[n("monitor.byWorkflow")," (",re.apps.length,")"]}),(0,p.jsxs)("div",{className:"dify-monitor-apps",children:[(0,p.jsxs)("div",{className:"dify-monitor-app-row is-head",children:[(0,p.jsx)("span",{children:n("monitor.appColumn")}),(0,p.jsx)("span",{children:n("monitor.runs")}),(0,p.jsx)("span",{children:n("monitor.rate")}),(0,p.jsx)("span",{children:n("monitor.avg")}),(0,p.jsx)("span",{children:n("monitor.tokens")}),(0,p.jsx)("span",{children:n("monitor.lastRun")})]}),re.apps.map(h=>(0,p.jsxs)("div",{className:"dify-monitor-app-row",title:h.appId,children:[(0,p.jsx)("span",{className:"dify-monitor-app-name",children:h.appName}),(0,p.jsx)("span",{children:h.runs}),(0,p.jsx)("span",{children:Qf(h.successRate)}),(0,p.jsx)("span",{children:h.avgMs===null?"\u2014":ms(h.avgMs)}),(0,p.jsx)("span",{children:gs(h.totalTokens)}),(0,p.jsx)("span",{children:h.lastRunAt?hs(h.lastRunAt):"\u2014"})]},h.appId))]}),(0,p.jsxs)("div",{className:"dify-monitor-section-title",children:[n("monitor.recentRuns")," (",re.recent.length,")"]}),re.recent.length===0?(0,p.jsx)("div",{className:"dify-run-empty",children:n("monitor.empty")}):(0,p.jsx)("div",{className:"dify-monitor-recent",children:re.recent.map(h=>(0,p.jsxs)("div",{className:"dify-monitor-recent-row",children:[(0,p.jsx)("span",{className:`dify-history-status is-${h.status}`,children:h.status==="success"?n("monitor.success"):h.cancelled?n("monitor.cancelled"):n("monitor.failed")}),(0,p.jsx)("span",{className:"dify-monitor-recent-app",children:h.appName}),(0,p.jsxs)("span",{className:"dify-monitor-recent-time",children:[hs(h.startedAt)," \xB7 ",ms(h.ms)]}),(0,p.jsx)("span",{className:"dify-monitor-recent-preview",title:h.preview||void 0,children:h.preview||n("monitor.empty")})]},`${h.appId}-${h.id}`))})]}):(0,p.jsx)("div",{className:"dify-run-empty",children:n("monitor.empty")})]})]})}),Ue&&(0,p.jsx)("div",{className:"dify-monitor-backdrop",role:"presentation",onClick:Or,children:(0,p.jsxs)("div",{className:"dify-kb",role:"dialog","aria-modal":"true","aria-label":n("kb.title"),onClick:h=>h.stopPropagation(),children:[(0,p.jsxs)("div",{className:"dify-monitor-head",children:[(0,p.jsxs)("div",{className:"dify-monitor-titles",children:[(0,p.jsx)("strong",{children:n("kb.title")}),(0,p.jsx)("span",{children:n("kb.subtitle")})]}),(0,p.jsxs)("span",{className:"dify-monitor-head-actions",children:[(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>{Be(Fe??void 0)},disabled:Tn||Ie!==null,children:n("kb.refresh")}),(0,p.jsx)("button",{className:"dify-btn is-ghost",type:"button",onClick:Or,children:n("kb.close")})]})]}),(0,p.jsxs)("div",{className:"dify-kb-body",children:[gr&&(0,p.jsx)("div",{className:"dify-banner is-error",role:"alert",children:gr}),(0,p.jsxs)("div",{className:"dify-kb-layout",children:[(0,p.jsxs)("aside",{className:"dify-kb-side",children:[(0,p.jsxs)("div",{className:"dify-kb-section-title",children:[n("kb.title")," (",Qe.length,")"]}),(0,p.jsxs)("div",{className:"dify-kb-create",children:[(0,p.jsx)("input",{value:bo,onChange:h=>yr(h.target.value),placeholder:n("kb.name"),"aria-label":n("kb.name")}),(0,p.jsx)("input",{value:wo,onChange:h=>br(h.target.value),placeholder:n("kb.description"),"aria-label":n("kb.description")}),(0,p.jsx)("button",{className:"dify-btn is-primary",type:"button",onClick:()=>{sp()},disabled:Ie!==null,children:n("kb.create")})]}),(0,p.jsx)("div",{className:"dify-kb-list",children:Tn&&Qe.length===0?(0,p.jsx)("div",{className:"dify-run-empty",children:n("kb.loading")}):Qe.length===0?(0,p.jsx)("div",{className:"dify-run-empty",children:n("kb.empty")}):Qe.map(h=>(0,p.jsxs)("button",{type:"button",className:`dify-kb-item${h.id===Fe?" is-active":""}`,onClick:()=>Pr(h.id),title:h.description||h.name,children:[(0,p.jsx)("span",{className:"dify-kb-item-name",children:h.name}),(0,p.jsxs)("span",{className:"dify-kb-item-meta",children:[h.documentCount," docs \xB7 ",h.chunkCount," ",n("kb.chunks")]})]},h.id))})]}),(0,p.jsx)("section",{className:"dify-kb-main",children:ws&&!me?(0,p.jsx)("div",{className:"dify-run-empty",children:n("kb.loading")}):me?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("div",{className:"dify-kb-detail-head",children:[(0,p.jsxs)("div",{className:"dify-kb-detail-titles",children:[(0,p.jsx)("strong",{children:me.name}),me.description&&(0,p.jsx)("span",{children:me.description}),(0,p.jsxs)("small",{children:[me.documentCount," docs \xB7 ",me.chunkCount," ",n("kb.chunks")]})]}),(0,p.jsx)("button",{className:"dify-btn is-danger",type:"button",onClick:()=>{ap()},disabled:Ie!==null,children:n("kb.kbDelete")})]}),(0,p.jsxs)("div",{className:"dify-kb-section-title",children:[n("kb.documents")," (",me.documents.length,")"]}),(0,p.jsx)("div",{className:"dify-kb-docs",children:me.documents.length===0?(0,p.jsx)("div",{className:"dify-run-empty",children:n("kb.noDocs")}):me.documents.map(h=>(0,p.jsxs)("div",{className:"dify-kb-doc",children:[(0,p.jsxs)("div",{className:"dify-kb-doc-info",children:[(0,p.jsx)("strong",{children:h.title}),(0,p.jsxs)("small",{children:[h.chars," chars \xB7 ",h.chunks," ",n("kb.chunks")]})]}),(0,p.jsx)("button",{className:"dify-btn is-ghost",type:"button",onClick:()=>{cp(h.id)},disabled:Ie!==null,children:n("kb.docDelete")})]},h.id))}),(0,p.jsx)("div",{className:"dify-kb-section-title",children:n("kb.addDoc")}),(0,p.jsxs)("div",{className:"dify-kb-form",children:[(0,p.jsx)("input",{value:xo,onChange:h=>wr(h.target.value),placeholder:n("kb.docTitlePlaceholder"),"aria-label":n("kb.docTitle")}),(0,p.jsx)("textarea",{value:vo,onChange:h=>xr(h.target.value),placeholder:n("kb.docTextPlaceholder"),"aria-label":n("kb.docText"),rows:5}),(0,p.jsx)("button",{className:"dify-btn is-primary",type:"button",onClick:()=>{lp()},disabled:Ie!==null,children:n("kb.docAdd")})]}),(0,p.jsx)("div",{className:"dify-kb-section-title",children:n("kb.testTitle")}),(0,p.jsxs)("div",{className:"dify-kb-query",children:[(0,p.jsx)("input",{value:ko,onChange:h=>xs(h.target.value),placeholder:n("kb.queryPlaceholder"),"aria-label":n("kb.query")}),(0,p.jsxs)("label",{className:"dify-kb-topk",children:[(0,p.jsx)("span",{children:n("kb.topK")}),(0,p.jsx)("input",{type:"number",min:1,max:10,value:So,onChange:h=>vs(Number(h.target.value)||3),"aria-label":n("kb.topK")})]}),(0,p.jsx)("button",{className:"dify-btn is-primary",type:"button",onClick:()=>{up()},disabled:Ie!==null,children:n(Ie==="query"?"kb.searching":"kb.search")})]}),xt&&(0,p.jsxs)("div",{className:"dify-kb-results",ref:vr,children:[(0,p.jsxs)("div",{className:"dify-kb-result-meta",children:[xt.totalChunks," ",n("kb.totalChunks")," \xB7 Top ",xt.topK," \xB7 ",xt.tookMs," ms"]}),xt.hits.length===0?(0,p.jsx)("div",{className:"dify-run-empty",children:n("kb.noHits")}):xt.hits.map((h,M)=>(0,p.jsxs)("div",{className:"dify-kb-hit",children:[(0,p.jsxs)("div",{className:"dify-kb-hit-head",children:[(0,p.jsxs)("span",{className:"dify-kb-hit-rank",children:["#",M+1]}),(0,p.jsx)("strong",{children:h.title}),(0,p.jsxs)("span",{className:"dify-kb-hit-meta",children:["chunk ",h.chunkIndex+1," \xB7 ",n("kb.score")," ",h.score.toFixed(3)]})]}),(0,p.jsx)("div",{className:"dify-kb-hit-text",children:h.text})]},`${h.documentId}-${h.chunkIndex}-${M}`))]})]}):(0,p.jsx)("div",{className:"dify-run-empty",children:n("kb.selectHint")})})]})]})]})})]})}function ip(){return(0,p.jsxs)("svg",{viewBox:"0 0 20 20",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"1.4","aria-hidden":"true",children:[(0,p.jsx)("rect",{x:"2.2",y:"7.2",width:"5.6",height:"5.6",rx:"1.6"}),(0,p.jsx)("rect",{x:"12.2",y:"2.6",width:"5.6",height:"5.6",rx:"1.6"}),(0,p.jsx)("rect",{x:"12.2",y:"11.8",width:"5.6",height:"5.6",rx:"1.6"}),(0,p.jsx)("path",{d:"M7.8 10h1.6c1.1 0 1.6-.5 1.6-1.6V5.4h1.2M9.4 10h1.6c1.1 0 1.6.5 1.6 1.6v2.9h-0.4",strokeLinecap:"round",strokeLinejoin:"round"})]})}var dx=["slots","locale"];function fx(e){let t=e.locale;e.effect(()=>t.register(mr,{zh:Il,en:rx}),"dify-studio: locale dictionaries"),e.effect(()=>{let r=document.createElement("style");return r.dataset.plugin="dsh-dify-studio",r.textContent=`${Wf}
${jf}`,document.head.appendChild(r),()=>{r.remove()}},"dify-studio: styles");let n=t.bind(mr),o=()=>(0,p.jsx)(Al,{children:(0,p.jsx)(rp,{locale:t})});e.slots.inject("main",()=>e.slots.register({name:"main",key:Ml,locale:mr},o)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:Ml,order:20,locale:mr,label:()=>n("panel")},ip))}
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
