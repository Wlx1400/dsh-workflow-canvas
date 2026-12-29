var module = { exports: {} }; var exports = module.exports;Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
window.__ModuleLoader__.load({ id: "dsh-workflow-canvas", factory: (require) => {
"use strict";var Kp=Object.create;var Po=Object.defineProperty;var Fp=Object.getOwnPropertyDescriptor;var qp=Object.getOwnPropertyNames;var Wp=Object.getPrototypeOf,Yp=Object.prototype.hasOwnProperty;var Up=(e,t,n)=>t in e?Po(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var qr=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),jp=(e,t)=>{for(var n in t)Po(e,n,{get:t[n],enumerable:!0})},Yl=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of qp(t))!Yp.call(e,r)&&r!==n&&Po(e,r,{get:()=>t[r],enumerable:!(o=Fp(t,r))||o.enumerable});return e};var Vi=(e,t,n)=>(n=e!=null?Kp(Wp(e)):{},Yl(t||!e||!e.__esModule?Po(n,"default",{value:e,enumerable:!0}):n,e)),Xp=e=>Yl(Po({},"__esModule",{value:!0}),e);var Ki=(e,t,n)=>Up(e,typeof t!="symbol"?t+"":t,n);var Dd=qr(Id=>{"use strict";var yo=require("react");function Fy(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var qy=typeof Object.is=="function"?Object.is:Fy,Wy=yo.useState,Yy=yo.useEffect,Uy=yo.useLayoutEffect,jy=yo.useDebugValue;function Xy(e,t){var n=t(),o=Wy({inst:{value:n,getSnapshot:t}}),r=o[0].inst,s=o[1];return Uy(function(){r.value=n,r.getSnapshot=t,Al(r)&&s({inst:r})},[e,n,t]),Yy(function(){return Al(r)&&s({inst:r}),e(function(){Al(r)&&s({inst:r})})},[e]),jy(n),n}function Al(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!qy(e,n)}catch{return!0}}function Gy(e,t){return t()}var Zy=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?Gy:Xy;Id.useSyncExternalStore=yo.useSyncExternalStore!==void 0?yo.useSyncExternalStore:Zy});var Pd=qr((vE,Od)=>{"use strict";Od.exports=Dd()});var Ld=qr($d=>{"use strict";var pi=require("react"),Qy=Pd();function Jy(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var eb=typeof Object.is=="function"?Object.is:Jy,tb=Qy.useSyncExternalStore,nb=pi.useRef,ob=pi.useEffect,rb=pi.useMemo,sb=pi.useDebugValue;$d.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var s=nb(null);if(s.current===null){var i={hasValue:!1,value:null};s.current=i}else i=s.current;s=rb(function(){function l(m){if(!c){if(c=!0,d=m,m=o(m),r!==void 0&&i.hasValue){var y=i.value;if(r(y,m))return f=y}return f=m}if(y=f,eb(d,m))return y;var g=o(m);return r!==void 0&&r(y,g)?(d=m,y):(d=m,f=g)}var c=!1,d,f,u=n===void 0?null:n;return[function(){return l(t())},u===null?void 0:function(){return l(u())}]},[t,n,o,r]);var a=tb(e,s[0],s[1]);return ob(function(){i.hasValue=!0,i.value=a},[a]),sb(a),a}});var Hd=qr((SE,Rd)=>{"use strict";Rd.exports=Ld()});var $x={};jp($x,{PANEL_ID:()=>Hl,StudioIcon:()=>xp,StudioNodeView:()=>ct,StudioPage:()=>bp,apply:()=>Px,inject:()=>Ox,nodeTypes:()=>yp});module.exports=Xp($x);var H=Vi(require("react"),1);var Wr=Symbol.for("yaml.alias"),Yr=Symbol.for("yaml.document"),dt=Symbol.for("yaml.map"),Fi=Symbol.for("yaml.pair"),Je=Symbol.for("yaml.scalar"),Bt=Symbol.for("yaml.seq"),Ye=Symbol.for("yaml.node.type"),ft=e=>!!e&&typeof e=="object"&&e[Ye]===Wr,Mt=e=>!!e&&typeof e=="object"&&e[Ye]===Yr,pt=e=>!!e&&typeof e=="object"&&e[Ye]===dt,me=e=>!!e&&typeof e=="object"&&e[Ye]===Fi,fe=e=>!!e&&typeof e=="object"&&e[Ye]===Je,ht=e=>!!e&&typeof e=="object"&&e[Ye]===Bt;function ve(e){if(e&&typeof e=="object")switch(e[Ye]){case dt:case Bt:return!0}return!1}function ge(e){if(e&&typeof e=="object")switch(e[Ye]){case Wr:case dt:case Je:case Bt:return!0}return!1}var Ur=e=>(fe(e)||ve(e))&&!!e.anchor;var je=Symbol("break visit"),Ul=Symbol("skip children"),At=Symbol("remove node");function Tt(e,t){let n=jl(t);Mt(e)?Kn(null,e.contents,n,Object.freeze([e]))===At&&(e.contents=null):Kn(null,e,n,Object.freeze([]))}Tt.BREAK=je;Tt.SKIP=Ul;Tt.REMOVE=At;function Kn(e,t,n,o){let r=Xl(e,t,n,o);if(ge(r)||me(r))return Gl(e,o,r),Kn(e,r,n,o);if(typeof r!="symbol"){if(ve(t)){o=Object.freeze(o.concat(t));for(let s=0;s<t.items.length;++s){let i=Kn(s,t.items[s],n,o);if(typeof i=="number")s=i-1;else{if(i===je)return je;i===At&&(t.items.splice(s,1),s-=1)}}}else if(me(t)){o=Object.freeze(o.concat(t));let s=Kn("key",t.key,n,o);if(s===je)return je;s===At&&(t.key=null);let i=Kn("value",t.value,n,o);if(i===je)return je;i===At&&(t.value=null)}}return r}async function jr(e,t){let n=jl(t);Mt(e)?await Fn(null,e.contents,n,Object.freeze([e]))===At&&(e.contents=null):await Fn(null,e,n,Object.freeze([]))}jr.BREAK=je;jr.SKIP=Ul;jr.REMOVE=At;async function Fn(e,t,n,o){let r=await Xl(e,t,n,o);if(ge(r)||me(r))return Gl(e,o,r),Fn(e,r,n,o);if(typeof r!="symbol"){if(ve(t)){o=Object.freeze(o.concat(t));for(let s=0;s<t.items.length;++s){let i=await Fn(s,t.items[s],n,o);if(typeof i=="number")s=i-1;else{if(i===je)return je;i===At&&(t.items.splice(s,1),s-=1)}}}else if(me(t)){o=Object.freeze(o.concat(t));let s=await Fn("key",t.key,n,o);if(s===je)return je;s===At&&(t.key=null);let i=await Fn("value",t.value,n,o);if(i===je)return je;i===At&&(t.value=null)}}return r}function jl(e){return typeof e=="object"&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function Xl(e,t,n,o){if(typeof n=="function")return n(e,t,o);if(pt(t))return n.Map?.(e,t,o);if(ht(t))return n.Seq?.(e,t,o);if(me(t))return n.Pair?.(e,t,o);if(fe(t))return n.Scalar?.(e,t,o);if(ft(t))return n.Alias?.(e,t,o)}function Gl(e,t,n){let o=t[t.length-1];if(ve(o))o.items[e]=n;else if(me(o))e==="key"?o.key=n:o.value=n;else if(Mt(o))o.contents=n;else{let r=ft(o)?"alias":"scalar";throw new Error(`Cannot replace node with ${r} parent`)}}var Gp={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},Zp=e=>e.replace(/[!,[\]{}]/g,t=>Gp[t]),It=class e{constructor(t,n){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,t),this.tags=Object.assign({},e.defaultTags,n)}clone(){let t=new e(this.yaml,this.tags);return t.docStart=this.docStart,t}atDocument(){let t=new e(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},e.defaultTags);break}return t}add(t,n){this.atNextDocument&&(this.yaml={explicit:e.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},e.defaultTags),this.atNextDocument=!1);let o=t.trim().split(/[ \t]+/),r=o.shift();switch(r){case"%TAG":{if(o.length!==2&&(n(0,"%TAG directive should contain exactly two parts"),o.length<2))return!1;let[s,i]=o;return this.tags[s]=i,!0}case"%YAML":{if(this.yaml.explicit=!0,o.length!==1)return n(0,"%YAML directive should contain exactly one part"),!1;let[s]=o;if(s==="1.1"||s==="1.2")return this.yaml.version=s,!0;{let i=/^\d+\.\d+$/.test(s);return n(6,`Unsupported YAML version ${s}`,i),!1}}default:return n(0,`Unknown directive ${r}`,!0),!1}}tagName(t,n){if(t==="!")return"!";if(t[0]!=="!")return n(`Not a valid tag: ${t}`),null;if(t[1]==="<"){let i=t.slice(2,-1);return i==="!"||i==="!!"?(n(`Verbatim tags aren't resolved, so ${t} is invalid.`),null):(t[t.length-1]!==">"&&n("Verbatim tags must end with a >"),i)}let[,o,r]=t.match(/^(.*!)([^!]*)$/s);r||n(`The ${t} tag has no suffix`);let s=this.tags[o];if(s)try{return s+decodeURIComponent(r)}catch(i){return n(String(i)),null}return o==="!"?t:(n(`Could not resolve tag: ${t}`),null)}tagString(t){for(let[n,o]of Object.entries(this.tags))if(t.startsWith(o))return n+Zp(t.substring(o.length));return t[0]==="!"?t:`!<${t}>`}toString(t){let n=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],o=Object.entries(this.tags),r;if(t&&o.length>0&&ge(t.contents)){let s={};Tt(t.contents,(i,a)=>{ge(a)&&a.tag&&(s[a.tag]=!0)}),r=Object.keys(s)}else r=[];for(let[s,i]of o)s==="!!"&&i==="tag:yaml.org,2002:"||(!t||r.some(a=>a.startsWith(i)))&&n.push(`%TAG ${s} ${i}`);return n.join(`
`)}};It.defaultYaml={explicit:!1,version:"1.2"};It.defaultTags={"!!":"tag:yaml.org,2002:"};function Xr(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let n=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw new Error(n)}return!0}function qi(e){let t=new Set;return Tt(e,{Value(n,o){o.anchor&&t.add(o.anchor)}}),t}function Wi(e,t){for(let n=1;;++n){let o=`${e}${n}`;if(!t.has(o))return o}}function Zl(e,t){let n=[],o=new Map,r=null;return{onAnchor:s=>{n.push(s),r??(r=qi(e));let i=Wi(t,r);return r.add(i),i},setAnchors:()=>{for(let s of n){let i=o.get(s);if(typeof i=="object"&&i.anchor&&(fe(i.node)||ve(i.node)))i.node.anchor=i.anchor;else{let a=new Error("Failed to resolve repeated object (this should not happen)");throw a.source=s,a}}},sourceObjects:o}}function Qt(e,t,n,o){if(o&&typeof o=="object")if(Array.isArray(o))for(let r=0,s=o.length;r<s;++r){let i=o[r],a=Qt(e,o,String(r),i);a===void 0?delete o[r]:a!==i&&(o[r]=a)}else if(o instanceof Map)for(let r of Array.from(o.keys())){let s=o.get(r),i=Qt(e,o,r,s);i===void 0?o.delete(r):i!==s&&o.set(r,i)}else if(o instanceof Set)for(let r of Array.from(o)){let s=Qt(e,o,r,r);s===void 0?o.delete(r):s!==r&&(o.delete(r),o.add(s))}else for(let[r,s]of Object.entries(o)){let i=Qt(e,o,r,s);i===void 0?delete o[r]:i!==s&&(o[r]=i)}return e.call(t,n,o)}function $e(e,t,n){if(Array.isArray(e))return e.map((o,r)=>$e(o,String(r),n));if(e&&typeof e.toJSON=="function"){if(!n||!Ur(e))return e.toJSON(t,n);let o={aliasCount:0,count:1,res:void 0};n.anchors.set(e,o),n.onCreate=s=>{o.res=s,delete n.onCreate};let r=e.toJSON(t,n);return n.onCreate&&n.onCreate(r),r}return typeof e=="bigint"&&!n?.keep?Number(e):e}var Jt=class{constructor(t){Object.defineProperty(this,Ye,{value:t})}clone(){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(t.range=this.range.slice()),t}toJS(t,{mapAsMap:n,maxAliasCount:o,onAnchor:r,reviver:s}={}){if(!Mt(t))throw new TypeError("A document argument is required");let i={anchors:new Map,doc:t,keep:!0,mapAsMap:n===!0,mapKeyWarned:!1,maxAliasCount:typeof o=="number"?o:100},a=$e(this,"",i);if(typeof r=="function")for(let{count:l,res:c}of i.anchors.values())r(c,l);return typeof s=="function"?Qt(s,{"":a},"",a):a}};var Vt=class extends Jt{constructor(t){super(Wr),this.source=t,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(t,n){if(n?.maxAliasCount===0)throw new ReferenceError("Alias resolution is disabled");let o;n?.aliasResolveCache?o=n.aliasResolveCache:(o=[],Tt(t,{Node:(s,i)=>{(ft(i)||Ur(i))&&o.push(i)}}),n&&(n.aliasResolveCache=o));let r;for(let s of o){if(s===this)break;s.anchor===this.source&&(r=s)}if(r&&n){let{anchors:s,doc:i,maxAliasCount:a}=n,l=s.get(r);if(l||($e(r,null,n),l=s.get(r)),l?.res===void 0){let c="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(c)}if(a>=0&&(l.count+=1,l.aliasCount===0&&(l.aliasCount=Gr(i,r,s)),l.count*l.aliasCount>a)){let c="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(c)}}return r}toJSON(t,n){if(!n)return{source:this.source};let o=this.resolve(n.doc,n);if(!o){let r=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(r)}return n.anchors.get(o).res}toString(t,n,o){let r=`*${this.source}`;if(t){if(Xr(this.source),t.options.verifyAliasOrder&&!t.anchors.has(this.source)){let s=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(s)}if(t.implicitKey)return`${r} `}return r}};function Gr(e,t,n){if(ft(t)){let o=t.resolve(e),r=n&&o&&n.get(o);return r?r.count*r.aliasCount:0}else if(ve(t)){let o=0;for(let r of t.items){let s=Gr(e,r,n);s>o&&(o=s)}return o}else if(me(t)){let o=Gr(e,t.key,n),r=Gr(e,t.value,n);return Math.max(o,r)}return 1}var Zr=e=>!e||typeof e!="function"&&typeof e!="object",J=class extends Jt{constructor(t){super(Je),this.value=t}toJSON(t,n){return n?.keep?this.value:$e(this.value,t,n)}toString(){return String(this.value)}};J.BLOCK_FOLDED="BLOCK_FOLDED";J.BLOCK_LITERAL="BLOCK_LITERAL";J.PLAIN="PLAIN";J.QUOTE_DOUBLE="QUOTE_DOUBLE";J.QUOTE_SINGLE="QUOTE_SINGLE";var Qp="tag:yaml.org,2002:";function Jp(e,t,n){if(t){let o=n.filter(s=>s.tag===t),r=o.find(s=>!s.format)??o[0];if(!r)throw new Error(`Tag ${t} not found`);return r}return n.find(o=>o.identify?.(e)&&!o.format)}function Kt(e,t,n){if(Mt(e)&&(e=e.contents),ge(e))return e;if(me(e)){let f=n.schema[dt].createNode?.(n.schema,null,n);return f.items.push(e),f}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<"u"&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:o,onAnchor:r,onTagObj:s,schema:i,sourceObjects:a}=n,l;if(o&&e&&typeof e=="object"){if(l=a.get(e),l)return l.anchor??(l.anchor=r(e)),new Vt(l.anchor);l={anchor:null,node:null},a.set(e,l)}t?.startsWith("!!")&&(t=Qp+t.slice(2));let c=Jp(e,t,i.tags);if(!c){if(e&&typeof e.toJSON=="function"&&(e=e.toJSON()),!e||typeof e!="object"){let f=new J(e);return l&&(l.node=f),f}c=e instanceof Map?i[dt]:Symbol.iterator in Object(e)?i[Bt]:i[dt]}s&&(s(c),delete n.onTagObj);let d=c?.createNode?c.createNode(n.schema,e,n):typeof c?.nodeClass?.from=="function"?c.nodeClass.from(n.schema,e,n):new J(e);return t?d.tag=t:c.default||(d.tag=c.tag),l&&(l.node=d),d}function $o(e,t,n){let o=n;for(let r=t.length-1;r>=0;--r){let s=t[r];if(typeof s=="number"&&Number.isInteger(s)&&s>=0){let i=[];i[s]=o,o=i}else o=new Map([[s,o]])}return Kt(o,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:e,sourceObjects:new Map})}var Wn=e=>e==null||typeof e=="object"&&!!e[Symbol.iterator]().next().done,qn=class extends Jt{constructor(t,n){super(t),Object.defineProperty(this,"schema",{value:n,configurable:!0,enumerable:!1,writable:!0})}clone(t){let n=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return t&&(n.schema=t),n.items=n.items.map(o=>ge(o)||me(o)?o.clone(t):o),this.range&&(n.range=this.range.slice()),n}addIn(t,n){if(Wn(t))this.add(n);else{let[o,...r]=t,s=this.get(o,!0);if(ve(s))s.addIn(r,n);else if(s===void 0&&this.schema)this.set(o,$o(this.schema,r,n));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}deleteIn(t){let[n,...o]=t;if(o.length===0)return this.delete(n);let r=this.get(n,!0);if(ve(r))return r.deleteIn(o);throw new Error(`Expected YAML collection at ${n}. Remaining path: ${o}`)}getIn(t,n){let[o,...r]=t,s=this.get(o,!0);return r.length===0?!n&&fe(s)?s.value:s:ve(s)?s.getIn(r,n):void 0}hasAllNullValues(t){return this.items.every(n=>{if(!me(n))return!1;let o=n.value;return o==null||t&&fe(o)&&o.value==null&&!o.commentBefore&&!o.comment&&!o.tag})}hasIn(t){let[n,...o]=t;if(o.length===0)return this.has(n);let r=this.get(n,!0);return ve(r)?r.hasIn(o):!1}setIn(t,n){let[o,...r]=t;if(r.length===0)this.set(o,n);else{let s=this.get(o,!0);if(ve(s))s.setIn(r,n);else if(s===void 0&&this.schema)this.set(o,$o(this.schema,r,n));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}};var Ql=e=>e.replace(/^(?!$)(?: $)?/gm,"#");function st(e,t){return/^\n+$/.test(e)?e.substring(1):t?e.replace(/^(?! *$)/gm,t):e}var Dt=(e,t,n)=>e.endsWith(`
`)?st(n,t):n.includes(`
`)?`
`+st(n,t):(e.endsWith(" ")?"":" ")+n;var Yi="flow",Qr="block",Lo="quoted";function Ro(e,t,n="flow",{indentAtStart:o,lineWidth:r=80,minContentWidth:s=20,onFold:i,onOverflow:a}={}){if(!r||r<0)return e;r<s&&(s=0);let l=Math.max(1+s,1+r-t.length);if(e.length<=l)return e;let c=[],d={},f=r-t.length;typeof o=="number"&&(o>r-Math.max(2,s)?c.push(0):f=r-o);let u,m,y=!1,g=-1,b=-1,x=-1;n===Qr&&(g=Jl(e,g,t.length),g!==-1&&(f=g+l));for(let w;w=e[g+=1];){if(n===Lo&&w==="\\"){switch(b=g,e[g+1]){case"x":g+=3;break;case"u":g+=5;break;case"U":g+=9;break;default:g+=1}x=g}if(w===`
`)n===Qr&&(g=Jl(e,g,t.length)),f=g+t.length+l,u=void 0;else{if(w===" "&&m&&m!==" "&&m!==`
`&&m!=="	"){let v=e[g+1];v&&v!==" "&&v!==`
`&&v!=="	"&&(u=g)}if(g>=f)if(u)c.push(u),f=u+l,u=void 0;else if(n===Lo){for(;m===" "||m==="	";)m=w,w=e[g+=1],y=!0;let v=g>x+1?g-2:b-1;if(d[v])return e;c.push(v),d[v]=!0,f=v+l,u=void 0}else y=!0}m=w}if(y&&a&&a(),c.length===0)return e;i&&i();let S=e.slice(0,c[0]);for(let w=0;w<c.length;++w){let v=c[w],_=c[w+1]||e.length;v===0?S=`
${t}${e.slice(0,_)}`:(n===Lo&&d[v]&&(S+=`${e[v]}\\`),S+=`
${t}${e.slice(v+1,_)}`)}return S}function Jl(e,t,n){let o=t,r=t+1,s=e[r];for(;s===" "||s==="	";)if(t<r+n)s=e[++t];else{do s=e[++t];while(s&&s!==`
`);o=t,r=t+1,s=e[r]}return o}var es=(e,t)=>({indentAtStart:t?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),ts=e=>/^(%|---|\.\.\.)/m.test(e);function eh(e,t,n){if(!t||t<0)return!1;let o=t-n,r=e.length;if(r<=o)return!1;for(let s=0,i=0;s<r;++s)if(e[s]===`
`){if(s-i>o)return!0;if(i=s+1,r-i<=o)return!1}return!0}function Ho(e,t){let n=JSON.stringify(e);if(t.options.doubleQuotedAsJSON)return n;let{implicitKey:o}=t,r=t.options.doubleQuotedMinMultiLineLength,s=t.indent||(ts(e)?"  ":""),i="",a=0;for(let l=0,c=n[l];c;c=n[++l])if(c===" "&&n[l+1]==="\\"&&n[l+2]==="n"&&(i+=n.slice(a,l)+"\\ ",l+=1,a=l,c="\\"),c==="\\")switch(n[l+1]){case"u":{i+=n.slice(a,l);let d=n.substr(l+2,4);switch(d){case"0000":i+="\\0";break;case"0007":i+="\\a";break;case"000b":i+="\\v";break;case"001b":i+="\\e";break;case"0085":i+="\\N";break;case"00a0":i+="\\_";break;case"2028":i+="\\L";break;case"2029":i+="\\P";break;default:d.substr(0,2)==="00"?i+="\\x"+d.substr(2):i+=n.substr(l,6)}l+=5,a=l+1}break;case"n":if(o||n[l+2]==='"'||n.length<r)l+=1;else{for(i+=n.slice(a,l)+`

`;n[l+2]==="\\"&&n[l+3]==="n"&&n[l+4]!=='"';)i+=`
`,l+=2;i+=s,n[l+2]===" "&&(i+="\\"),l+=1,a=l+1}break;default:l+=1}return i=a?i+n.slice(a):n,o?i:Ro(i,s,Lo,es(t,!1))}function Ui(e,t){if(t.options.singleQuote===!1||t.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return Ho(e,t);let n=t.indent||(ts(e)?"  ":""),o="'"+e.replace(/'/g,"''").replace(/\n+/g,`$&
${n}`)+"'";return t.implicitKey?o:Ro(o,n,Yi,es(t,!1))}function Yn(e,t){let{singleQuote:n}=t.options,o;if(n===!1)o=Ho;else{let r=e.includes('"'),s=e.includes("'");r&&!s?o=Ui:s&&!r?o=Ho:o=n?Ui:Ho}return o(e,t)}var ji;try{ji=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{ji=/\n+(?!\n|$)/g}function Jr({comment:e,type:t,value:n},o,r,s){let{blockQuote:i,commentString:a,lineWidth:l}=o.options;if(!i||/\n[\t ]+$/.test(n))return Yn(n,o);let c=o.indent||(o.forceBlockIndent||ts(n)?"  ":""),d=i==="literal"?!0:i==="folded"||t===J.BLOCK_FOLDED?!1:t===J.BLOCK_LITERAL?!0:!eh(n,l,c.length);if(!n)return d?`|
`:`>
`;let f,u;for(u=n.length;u>0;--u){let _=n[u-1];if(_!==`
`&&_!=="	"&&_!==" ")break}let m=n.substring(u),y=m.indexOf(`
`);y===-1?f="-":n===m||y!==m.length-1?(f="+",s&&s()):f="",m&&(n=n.slice(0,-m.length),m[m.length-1]===`
`&&(m=m.slice(0,-1)),m=m.replace(ji,`$&${c}`));let g=!1,b,x=-1;for(b=0;b<n.length;++b){let _=n[b];if(_===" ")g=!0;else if(_===`
`)x=b;else break}let S=n.substring(0,x<b?x+1:b);S&&(n=n.substring(S.length),S=S.replace(/\n+/g,`$&${c}`));let v=(g?c?"2":"1":"")+f;if(e&&(v+=" "+a(e.replace(/ ?[\r\n]+/g," ")),r&&r()),!d){let _=n.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${c}`),N=!1,A=es(o,!0);i!=="folded"&&t!==J.BLOCK_FOLDED&&(A.onOverflow=()=>{N=!0});let C=Ro(`${S}${_}${m}`,c,Qr,A);if(!N)return`>${v}
${c}${C}`}return n=n.replace(/\n+/g,`$&${c}`),`|${v}
${c}${S}${n}${m}`}function th(e,t,n,o){let{type:r,value:s}=e,{actualString:i,implicitKey:a,indent:l,indentStep:c,inFlow:d}=t;if(a&&s.includes(`
`)||d&&/[[\]{},]/.test(s))return Yn(s,t);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(s))return a||d||!s.includes(`
`)?Yn(s,t):Jr(e,t,n,o);if(!a&&!d&&r!==J.PLAIN&&s.includes(`
`))return Jr(e,t,n,o);if(ts(s)){if(l==="")return t.forceBlockIndent=!0,Jr(e,t,n,o);if(a&&l===c)return Yn(s,t)}let f=s.replace(/\n+/g,`$&
${l}`);if(i){let u=g=>g.default&&g.tag!=="tag:yaml.org,2002:str"&&g.test?.test(f),{compat:m,tags:y}=t.doc.schema;if(y.some(u)||m?.some(u))return Yn(s,t)}return a?f:Ro(f,l,Yi,es(t,!1))}function xn(e,t,n,o){let{implicitKey:r,inFlow:s}=t,i=typeof e.value=="string"?e:Object.assign({},e,{value:String(e.value)}),{type:a}=e;a!==J.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(i.value)&&(a=J.QUOTE_DOUBLE);let l=d=>{switch(d){case J.BLOCK_FOLDED:case J.BLOCK_LITERAL:return r||s?Yn(i.value,t):Jr(i,t,n,o);case J.QUOTE_DOUBLE:return Ho(i.value,t);case J.QUOTE_SINGLE:return Ui(i.value,t);case J.PLAIN:return th(i,t,n,o);default:return null}},c=l(a);if(c===null){let{defaultKeyType:d,defaultStringType:f}=t.options,u=r&&d||f;if(c=l(u),c===null)throw new Error(`Unsupported default string type ${u}`)}return c}function ns(e,t){let n=Object.assign({blockQuote:!0,commentString:Ql,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},e.schema.toStringOptions,t),o;switch(n.collectionStyle){case"block":o=!1;break;case"flow":o=!0;break;default:o=null}return{anchors:new Set,doc:e,flowCollectionPadding:n.flowCollectionPadding?" ":"",indent:"",indentStep:typeof n.indent=="number"?" ".repeat(n.indent):"  ",inFlow:o,options:n}}function nh(e,t){if(t.tag){let r=e.filter(s=>s.tag===t.tag);if(r.length>0)return r.find(s=>s.format===t.format)??r[0]}let n,o;if(fe(t)){o=t.value;let r=e.filter(s=>s.identify?.(o));if(r.length>1){let s=r.filter(i=>i.test);s.length>0&&(r=s)}n=r.find(s=>s.format===t.format)??r.find(s=>!s.format)}else o=t,n=e.find(r=>r.nodeClass&&o instanceof r.nodeClass);if(!n){let r=o?.constructor?.name??(o===null?"null":typeof o);throw new Error(`Tag not resolved for ${r} value`)}return n}function oh(e,t,{anchors:n,doc:o}){if(!o.directives)return"";let r=[],s=(fe(e)||ve(e))&&e.anchor;s&&Xr(s)&&(n.add(s),r.push(`&${s}`));let i=e.tag??(t.default?null:t.tag);return i&&r.push(o.directives.tagString(i)),r.join(" ")}function Ft(e,t,n,o){if(me(e))return e.toString(t,n,o);if(ft(e)){if(t.doc.directives)return e.toString(t);if(t.resolvedAliases?.has(e))throw new TypeError("Cannot stringify circular structure without alias nodes");t.resolvedAliases?t.resolvedAliases.add(e):t.resolvedAliases=new Set([e]),e=e.resolve(t.doc)}let r,s=ge(e)?e:t.doc.createNode(e,{onTagObj:l=>r=l});r??(r=nh(t.doc.schema.tags,s));let i=oh(s,r,t);i.length>0&&(t.indentAtStart=(t.indentAtStart??0)+i.length+1);let a=typeof r.stringify=="function"?r.stringify(s,t,n,o):fe(s)?xn(s,t,n,o):s.toString(t,n,o);return i?fe(s)||a[0]==="{"||a[0]==="["?`${i} ${a}`:`${i}
${t.indent}${a}`:a}function ec({key:e,value:t},n,o,r){let{allNullValues:s,doc:i,indent:a,indentStep:l,options:{commentString:c,indentSeq:d,simpleKeys:f}}=n,u=ge(e)&&e.comment||null;if(f){if(u)throw new Error("With simple keys, key nodes cannot have comments");if(ve(e)||!ge(e)&&typeof e=="object"){let A="With simple keys, collection cannot be used as a key value";throw new Error(A)}}let m=!f&&(!e||u&&t==null&&!n.inFlow||ve(e)||(fe(e)?e.type===J.BLOCK_FOLDED||e.type===J.BLOCK_LITERAL:typeof e=="object"));n=Object.assign({},n,{allNullValues:!1,implicitKey:!m&&(f||!s),indent:a+l});let y=!1,g=!1,b=Ft(e,n,()=>y=!0,()=>g=!0);if(!m&&!n.inFlow&&b.length>1024){if(f)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");m=!0}if(n.inFlow){if(s||t==null)return y&&o&&o(),b===""?"?":m?`? ${b}`:b}else if(s&&!f||t==null&&m)return b=`? ${b}`,u&&!y?b+=Dt(b,n.indent,c(u)):g&&r&&r(),b;y&&(u=null),m?(u&&(b+=Dt(b,n.indent,c(u))),b=`? ${b}
${a}:`):(b=`${b}:`,u&&(b+=Dt(b,n.indent,c(u))));let x,S,w;ge(t)?(x=!!t.spaceBefore,S=t.commentBefore,w=t.comment):(x=!1,S=null,w=null,t&&typeof t=="object"&&(t=i.createNode(t))),n.implicitKey=!1,!m&&!u&&fe(t)&&(n.indentAtStart=b.length+1),g=!1,!d&&l.length>=2&&!n.inFlow&&!m&&ht(t)&&!t.flow&&!t.tag&&!t.anchor&&(n.indent=n.indent.substring(2));let v=!1,_=Ft(t,n,()=>v=!0,()=>g=!0),N=" ";if(u||x||S){if(N=x?`
`:"",S){let A=c(S);N+=`
${st(A,n.indent)}`}_===""&&!n.inFlow?N===`
`&&w&&(N=`

`):N+=`
${n.indent}`}else if(!m&&ve(t)){let A=_[0],C=_.indexOf(`
`),I=C!==-1,W=n.inFlow??t.flow??t.items.length===0;if(I||!W){let z=!1;if(I&&(A==="&"||A==="!")){let V=_.indexOf(" ");A==="&"&&V!==-1&&V<C&&_[V+1]==="!"&&(V=_.indexOf(" ",V+1)),(V===-1||C<V)&&(z=!0)}z||(N=`
${n.indent}`)}}else(_===""||_[0]===`
`)&&(N="");return b+=N+_,n.inFlow?v&&o&&o():w&&!v?b+=Dt(b,n.indent,c(w)):g&&r&&r(),b}function os(e,t){(e==="debug"||e==="warn")&&console.warn(t)}var rs="<<",mt={identify:e=>e===rs||typeof e=="symbol"&&e.description===rs,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new J(Symbol(rs)),{addToJSMap:Gi}),stringify:()=>rs},tc=(e,t)=>(mt.identify(t)||fe(t)&&(!t.type||t.type===J.PLAIN)&&mt.identify(t.value))&&e?.doc.schema.tags.some(n=>n.tag===mt.tag&&n.default);function Gi(e,t,n){let o=nc(e,n);if(ht(o))for(let r of o.items)Xi(e,t,r);else if(Array.isArray(o))for(let r of o)Xi(e,t,r);else Xi(e,t,o)}function Xi(e,t,n){let o=nc(e,n);if(!pt(o))throw new Error("Merge sources must be maps or map aliases");let r=o.toJSON(null,e,Map);for(let[s,i]of r)t instanceof Map?t.has(s)||t.set(s,i):t instanceof Set?t.add(s):Object.prototype.hasOwnProperty.call(t,s)||Object.defineProperty(t,s,{value:i,writable:!0,enumerable:!0,configurable:!0});return t}function nc(e,t){return e&&ft(t)?t.resolve(e.doc,e):t}function ss(e,t,{key:n,value:o}){if(ge(n)&&n.addToJSMap)n.addToJSMap(e,t,o);else if(tc(e,n))Gi(e,t,o);else{let r=$e(n,"",e);if(t instanceof Map)t.set(r,$e(o,r,e));else if(t instanceof Set)t.add(r);else{let s=rh(n,r,e),i=$e(o,s,e);s in t?Object.defineProperty(t,s,{value:i,writable:!0,enumerable:!0,configurable:!0}):t[s]=i}}return t}function rh(e,t,n){if(t===null)return"";if(typeof t!="object")return String(t);if(ge(e)&&n?.doc){let o=ns(n.doc,{});o.anchors=new Set;for(let s of n.anchors.keys())o.anchors.add(s.anchor);o.inFlow=!0,o.inStringifyKey=!0;let r=e.toString(o);if(!n.mapKeyWarned){let s=JSON.stringify(r);s.length>40&&(s=s.substring(0,36)+'..."'),os(n.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${s}. Set mapAsMap: true to use object keys.`),n.mapKeyWarned=!0}return r}return JSON.stringify(t)}function Un(e,t,n){let o=Kt(e,void 0,n),r=Kt(t,void 0,n);return new Me(o,r)}var Me=class e{constructor(t,n=null){Object.defineProperty(this,Ye,{value:Fi}),this.key=t,this.value=n}clone(t){let{key:n,value:o}=this;return ge(n)&&(n=n.clone(t)),ge(o)&&(o=o.clone(t)),new e(n,o)}toJSON(t,n){let o=n?.mapAsMap?new Map:{};return ss(n,o,this)}toString(t,n,o){return t?.doc?ec(this,t,n,o):JSON.stringify(this)}};function as(e,t,n){return(t.inFlow??e.flow?ih:sh)(e,t,n)}function sh({comment:e,items:t},n,{blockItemPrefix:o,flowChars:r,itemIndent:s,onChompKeep:i,onComment:a}){let{indent:l,options:{commentString:c}}=n,d=Object.assign({},n,{indent:s,type:null}),f=!1,u=[];for(let y=0;y<t.length;++y){let g=t[y],b=null;if(ge(g))!f&&g.spaceBefore&&u.push(""),is(n,u,g.commentBefore,f),g.comment&&(b=g.comment);else if(me(g)){let S=ge(g.key)?g.key:null;S&&(!f&&S.spaceBefore&&u.push(""),is(n,u,S.commentBefore,f))}f=!1;let x=Ft(g,d,()=>b=null,()=>f=!0);b&&(x+=Dt(x,s,c(b))),f&&b&&(f=!1),u.push(o+x)}let m;if(u.length===0)m=r.start+r.end;else{m=u[0];for(let y=1;y<u.length;++y){let g=u[y];m+=g?`
${l}${g}`:`
`}}return e?(m+=`
`+st(c(e),l),a&&a()):f&&i&&i(),m}function ih({items:e},t,{flowChars:n,itemIndent:o}){let{indent:r,indentStep:s,flowCollectionPadding:i,options:{commentString:a}}=t;o+=s;let l=Object.assign({},t,{indent:o,inFlow:!0,type:null}),c=!1,d=0,f=[];for(let y=0;y<e.length;++y){let g=e[y],b=null;if(ge(g))g.spaceBefore&&f.push(""),is(t,f,g.commentBefore,!1),g.comment&&(b=g.comment);else if(me(g)){let S=ge(g.key)?g.key:null;S&&(S.spaceBefore&&f.push(""),is(t,f,S.commentBefore,!1),S.comment&&(c=!0));let w=ge(g.value)?g.value:null;w?(w.comment&&(b=w.comment),w.commentBefore&&(c=!0)):g.value==null&&S?.comment&&(b=S.comment)}b&&(c=!0);let x=Ft(g,l,()=>b=null);c||(c=f.length>d||x.includes(`
`)),y<e.length-1?x+=",":t.options.trailingComma&&(t.options.lineWidth>0&&(c||(c=f.reduce((S,w)=>S+w.length+2,2)+(x.length+2)>t.options.lineWidth)),c&&(x+=",")),b&&(x+=Dt(x,o,a(b))),f.push(x),d=f.length}let{start:u,end:m}=n;if(f.length===0)return u+m;if(!c){let y=f.reduce((g,b)=>g+b.length+2,2);c=t.options.lineWidth>0&&y>t.options.lineWidth}if(c){let y=u;for(let g of f)y+=g?`
${s}${r}${g}`:`
`;return`${y}
${r}${m}`}else return`${u}${i}${f.join(" ")}${i}${m}`}function is({indent:e,options:{commentString:t}},n,o,r){if(o&&r&&(o=o.replace(/^\n+/,"")),o){let s=st(t(o),e);n.push(s.trimStart())}}function en(e,t){let n=fe(t)?t.value:t;for(let o of e)if(me(o)&&(o.key===t||o.key===n||fe(o.key)&&o.key.value===n))return o}var De=class extends qn{static get tagName(){return"tag:yaml.org,2002:map"}constructor(t){super(dt,t),this.items=[]}static from(t,n,o){let{keepUndefined:r,replacer:s}=o,i=new this(t),a=(l,c)=>{if(typeof s=="function")c=s.call(n,l,c);else if(Array.isArray(s)&&!s.includes(l))return;(c!==void 0||r)&&i.items.push(Un(l,c,o))};if(n instanceof Map)for(let[l,c]of n)a(l,c);else if(n&&typeof n=="object")for(let l of Object.keys(n))a(l,n[l]);return typeof t.sortMapEntries=="function"&&i.items.sort(t.sortMapEntries),i}add(t,n){let o;me(t)?o=t:!t||typeof t!="object"||!("key"in t)?o=new Me(t,t?.value):o=new Me(t.key,t.value);let r=en(this.items,o.key),s=this.schema?.sortMapEntries;if(r){if(!n)throw new Error(`Key ${o.key} already set`);fe(r.value)&&Zr(o.value)?r.value.value=o.value:r.value=o.value}else if(s){let i=this.items.findIndex(a=>s(o,a)<0);i===-1?this.items.push(o):this.items.splice(i,0,o)}else this.items.push(o)}delete(t){let n=en(this.items,t);return n?this.items.splice(this.items.indexOf(n),1).length>0:!1}get(t,n){let r=en(this.items,t)?.value;return(!n&&fe(r)?r.value:r)??void 0}has(t){return!!en(this.items,t)}set(t,n){this.add(new Me(t,n),!0)}toJSON(t,n,o){let r=o?new o:n?.mapAsMap?new Map:{};n?.onCreate&&n.onCreate(r);for(let s of this.items)ss(n,r,s);return r}toString(t,n,o){if(!t)return JSON.stringify(this);for(let r of this.items)if(!me(r))throw new Error(`Map items must all be pairs; found ${JSON.stringify(r)} instead`);return!t.allNullValues&&this.hasAllNullValues(!1)&&(t=Object.assign({},t,{allNullValues:!0})),as(this,t,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:t.indent||"",onChompKeep:o,onComment:n})}};var gt={collection:"map",default:!0,nodeClass:De,tag:"tag:yaml.org,2002:map",resolve(e,t){return pt(e)||t("Expected a mapping for this tag"),e},createNode:(e,t,n)=>De.from(e,t,n)};var Ve=class extends qn{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(t){super(Bt,t),this.items=[]}add(t){this.items.push(t)}delete(t){let n=ls(t);return typeof n!="number"?!1:this.items.splice(n,1).length>0}get(t,n){let o=ls(t);if(typeof o!="number")return;let r=this.items[o];return!n&&fe(r)?r.value:r}has(t){let n=ls(t);return typeof n=="number"&&n<this.items.length}set(t,n){let o=ls(t);if(typeof o!="number")throw new Error(`Expected a valid index, not ${t}.`);let r=this.items[o];fe(r)&&Zr(n)?r.value=n:this.items[o]=n}toJSON(t,n){let o=[];n?.onCreate&&n.onCreate(o);let r=0;for(let s of this.items)o.push($e(s,String(r++),n));return o}toString(t,n,o){return t?as(this,t,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(t.indent||"")+"  ",onChompKeep:o,onComment:n}):JSON.stringify(this)}static from(t,n,o){let{replacer:r}=o,s=new this(t);if(n&&Symbol.iterator in Object(n)){let i=0;for(let a of n){if(typeof r=="function"){let l=n instanceof Set?a:String(i++);a=r.call(n,l,a)}s.items.push(Kt(a,void 0,o))}}return s}};function ls(e){let t=fe(e)?e.value:e;return t&&typeof t=="string"&&(t=Number(t)),typeof t=="number"&&Number.isInteger(t)&&t>=0?t:null}var wt={collection:"seq",default:!0,nodeClass:Ve,tag:"tag:yaml.org,2002:seq",resolve(e,t){return ht(e)||t("Expected a sequence for this tag"),e},createNode:(e,t,n)=>Ve.from(e,t,n)};var tn={identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify(e,t,n,o){return t=Object.assign({actualString:!0},t),xn(e,t,n,o)}};var vn={identify:e=>e==null,createNode:()=>new J(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new J(null),stringify:({source:e},t)=>typeof e=="string"&&vn.test.test(e)?e:t.options.nullStr};var zo={identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new J(e[0]==="t"||e[0]==="T"),stringify({source:e,value:t},n){if(e&&zo.test.test(e)){let o=e[0]==="t"||e[0]==="T";if(t===o)return e}return t?n.options.trueStr:n.options.falseStr}};function Ke({format:e,minFractionDigits:t,tag:n,value:o}){if(typeof o=="bigint")return String(o);let r=typeof o=="number"?o:Number(o);if(!isFinite(r))return isNaN(r)?".nan":r<0?"-.inf":".inf";let s=Object.is(o,-0)?"-0":JSON.stringify(o);if(!e&&t&&(!n||n==="tag:yaml.org,2002:float")&&/^-?\d/.test(s)&&!s.includes("e")){let i=s.indexOf(".");i<0&&(i=s.length,s+=".");let a=t-(s.length-i-1);for(;a-- >0;)s+="0"}return s}var cs={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Ke},us={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():Ke(e)}},ds={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let t=new J(parseFloat(e)),n=e.indexOf(".");return n!==-1&&e[e.length-1]==="0"&&(t.minFractionDigits=e.length-n-1),t},stringify:Ke};var fs=e=>typeof e=="bigint"||Number.isInteger(e),Zi=(e,t,n,{intAsBigInt:o})=>o?BigInt(e):parseInt(e.substring(t),n);function oc(e,t,n){let{value:o}=e;return fs(o)&&o>=0?n+o.toString(t):Ke(e)}var ps={identify:e=>fs(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(e,t,n)=>Zi(e,2,8,n),stringify:e=>oc(e,8,"0o")},hs={identify:fs,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(e,t,n)=>Zi(e,0,10,n),stringify:Ke},ms={identify:e=>fs(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(e,t,n)=>Zi(e,2,16,n),stringify:e=>oc(e,16,"0x")};var rc=[gt,wt,tn,vn,zo,ps,hs,ms,cs,us,ds];function sc(e){return typeof e=="bigint"||Number.isInteger(e)}var gs=({value:e})=>JSON.stringify(e),ah=[{identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify:gs},{identify:e=>e==null,createNode:()=>new J(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:gs},{identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:e=>e==="true",stringify:gs},{identify:sc,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,t,{intAsBigInt:n})=>n?BigInt(e):parseInt(e,10),stringify:({value:e})=>sc(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:gs}],lh={default:!0,tag:"",test:/^/,resolve(e,t){return t(`Unresolved plain scalar ${JSON.stringify(e)}`),e}},ic=[gt,wt].concat(ah,lh);var Bo={identify:e=>e instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(e,t){if(typeof atob=="function"){let n=atob(e.replace(/[\n\r]/g,"")),o=new Uint8Array(n.length);for(let r=0;r<n.length;++r)o[r]=n.charCodeAt(r);return o}else return t("This environment does not support reading binary tags; either Buffer or atob is required"),e},stringify({comment:e,type:t,value:n},o,r,s){if(!n)return"";let i=n,a;if(typeof btoa=="function"){let l="";for(let c=0;c<i.length;++c)l+=String.fromCharCode(i[c]);a=btoa(l)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(t??(t=J.BLOCK_LITERAL),t!==J.QUOTE_DOUBLE){let l=Math.max(o.options.lineWidth-o.indent.length,o.options.minContentWidth),c=Math.ceil(a.length/l),d=new Array(c);for(let f=0,u=0;f<c;++f,u+=l)d[f]=a.substr(u,l);a=d.join(t===J.BLOCK_LITERAL?`
`:" ")}return xn({comment:e,type:t,value:a},o,r,s)}};function Qi(e,t){if(ht(e))for(let n=0;n<e.items.length;++n){let o=e.items[n];if(!me(o)){if(pt(o)){o.items.length>1&&t("Each pair must have its own sequence indicator");let r=o.items[0]||new Me(new J(null));if(o.commentBefore&&(r.key.commentBefore=r.key.commentBefore?`${o.commentBefore}
${r.key.commentBefore}`:o.commentBefore),o.comment){let s=r.value??r.key;s.comment=s.comment?`${o.comment}
${s.comment}`:o.comment}o=r}e.items[n]=me(o)?o:new Me(o)}}else t("Expected a sequence for this tag");return e}function Ji(e,t,n){let{replacer:o}=n,r=new Ve(e);r.tag="tag:yaml.org,2002:pairs";let s=0;if(t&&Symbol.iterator in Object(t))for(let i of t){typeof o=="function"&&(i=o.call(t,String(s++),i));let a,l;if(Array.isArray(i))if(i.length===2)a=i[0],l=i[1];else throw new TypeError(`Expected [key, value] tuple: ${i}`);else if(i&&i instanceof Object){let c=Object.keys(i);if(c.length===1)a=c[0],l=i[a];else throw new TypeError(`Expected tuple with one key, not ${c.length} keys`)}else a=i;r.items.push(Un(a,l,n))}return r}var Vo={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:Qi,createNode:Ji};var jn=class e extends Ve{constructor(){super(),this.add=De.prototype.add.bind(this),this.delete=De.prototype.delete.bind(this),this.get=De.prototype.get.bind(this),this.has=De.prototype.has.bind(this),this.set=De.prototype.set.bind(this),this.tag=e.tag}toJSON(t,n){if(!n)return super.toJSON(t);let o=new Map;n?.onCreate&&n.onCreate(o);for(let r of this.items){let s,i;if(me(r)?(s=$e(r.key,"",n),i=$e(r.value,s,n)):s=$e(r,"",n),o.has(s))throw new Error("Ordered maps must not include duplicate keys");o.set(s,i)}return o}static from(t,n,o){let r=Ji(t,n,o),s=new this;return s.items=r.items,s}};jn.tag="tag:yaml.org,2002:omap";var Ko={collection:"seq",identify:e=>e instanceof Map,nodeClass:jn,default:!1,tag:"tag:yaml.org,2002:omap",resolve(e,t){let n=Qi(e,t),o=[];for(let{key:r}of n.items)fe(r)&&(o.includes(r.value)?t(`Ordered maps must not include duplicate keys: ${r.value}`):o.push(r.value));return Object.assign(new jn,n)},createNode:(e,t,n)=>jn.from(e,t,n)};function ac({value:e,source:t},n){return t&&(e?ea:ta).test.test(t)?t:e?n.options.trueStr:n.options.falseStr}var ea={identify:e=>e===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new J(!0),stringify:ac},ta={identify:e=>e===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new J(!1),stringify:ac};var lc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Ke},cc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,"")),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():Ke(e)}},uc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let t=new J(parseFloat(e.replace(/_/g,""))),n=e.indexOf(".");if(n!==-1){let o=e.substring(n+1).replace(/_/g,"");o[o.length-1]==="0"&&(t.minFractionDigits=o.length)}return t},stringify:Ke};var Fo=e=>typeof e=="bigint"||Number.isInteger(e);function ws(e,t,n,{intAsBigInt:o}){let r=e[0];if((r==="-"||r==="+")&&(t+=1),e=e.substring(t).replace(/_/g,""),o){switch(n){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`;break}let i=BigInt(e);return r==="-"?BigInt(-1)*i:i}let s=parseInt(e,n);return r==="-"?-1*s:s}function na(e,t,n){let{value:o}=e;if(Fo(o)){let r=o.toString(t);return o<0?"-"+n+r.substr(1):n+r}return Ke(e)}var dc={identify:Fo,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(e,t,n)=>ws(e,2,2,n),stringify:e=>na(e,2,"0b")},fc={identify:Fo,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(e,t,n)=>ws(e,1,8,n),stringify:e=>na(e,8,"0")},pc={identify:Fo,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,t,n)=>ws(e,0,10,n),stringify:Ke},hc={identify:Fo,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,t,n)=>ws(e,2,16,n),stringify:e=>na(e,16,"0x")};var Xn=class e extends De{constructor(t){super(t),this.tag=e.tag}add(t){let n;me(t)?n=t:t&&typeof t=="object"&&"key"in t&&"value"in t&&t.value===null?n=new Me(t.key,null):n=new Me(t,null),en(this.items,n.key)||this.items.push(n)}get(t,n){let o=en(this.items,t);return!n&&me(o)?fe(o.key)?o.key.value:o.key:o}set(t,n){if(typeof n!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`);let o=en(this.items,t);o&&!n?this.items.splice(this.items.indexOf(o),1):!o&&n&&this.items.push(new Me(t))}toJSON(t,n){return super.toJSON(t,n,Set)}toString(t,n,o){if(!t)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},t,{allNullValues:!0}),n,o);throw new Error("Set items must all have null values")}static from(t,n,o){let{replacer:r}=o,s=new this(t);if(n&&Symbol.iterator in Object(n))for(let i of n)typeof r=="function"&&(i=r.call(n,i,i)),s.items.push(Un(i,null,o));return s}};Xn.tag="tag:yaml.org,2002:set";var qo={collection:"map",identify:e=>e instanceof Set,nodeClass:Xn,default:!1,tag:"tag:yaml.org,2002:set",createNode:(e,t,n)=>Xn.from(e,t,n),resolve(e,t){if(pt(e)){if(e.hasAllNullValues(!0))return Object.assign(new Xn,e);t("Set items must all have null values")}else t("Expected a mapping for this tag");return e}};function oa(e,t){let n=e[0],o=n==="-"||n==="+"?e.substring(1):e,r=i=>t?BigInt(i):Number(i),s=o.replace(/_/g,"").split(":").reduce((i,a)=>i*r(60)+r(a),r(0));return n==="-"?r(-1)*s:s}function mc(e){let{value:t}=e,n=i=>i;if(typeof t=="bigint")n=i=>BigInt(i);else if(isNaN(t)||!isFinite(t))return Ke(e);let o="";t<0&&(o="-",t*=n(-1));let r=n(60),s=[t%r];return t<60?s.unshift(0):(t=(t-s[0])/r,s.unshift(t%r),t>=60&&(t=(t-s[0])/r,s.unshift(t))),o+s.map(i=>String(i).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}var ys={identify:e=>typeof e=="bigint"||Number.isInteger(e),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,t,{intAsBigInt:n})=>oa(e,n),stringify:mc},bs={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>oa(e,!1),stringify:mc},Gn={identify:e=>e instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(e){let t=e.match(Gn.test);if(!t)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");let[,n,o,r,s,i,a]=t.map(Number),l=t[7]?Number((t[7]+"00").substr(1,3)):0,c=Date.UTC(n,o-1,r,s||0,i||0,a||0,l),d=t[8];if(d&&d!=="Z"){let f=oa(d,!1);Math.abs(f)<30&&(f*=60),c-=6e4*f}return new Date(c)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,"")??""};var ra=[gt,wt,tn,vn,ea,ta,dc,fc,pc,hc,lc,cc,uc,Bo,mt,Ko,Vo,qo,ys,bs,Gn];var gc=new Map([["core",rc],["failsafe",[gt,wt,tn]],["json",ic],["yaml11",ra],["yaml-1.1",ra]]),wc={binary:Bo,bool:zo,float:ds,floatExp:us,floatNaN:cs,floatTime:bs,int:hs,intHex:ms,intOct:ps,intTime:ys,map:gt,merge:mt,null:vn,omap:Ko,pairs:Vo,seq:wt,set:qo,timestamp:Gn},yc={"tag:yaml.org,2002:binary":Bo,"tag:yaml.org,2002:merge":mt,"tag:yaml.org,2002:omap":Ko,"tag:yaml.org,2002:pairs":Vo,"tag:yaml.org,2002:set":qo,"tag:yaml.org,2002:timestamp":Gn};function xs(e,t,n){let o=gc.get(t);if(o&&!e)return n&&!o.includes(mt)?o.concat(mt):o.slice();let r=o;if(!r)if(Array.isArray(e))r=[];else{let s=Array.from(gc.keys()).filter(i=>i!=="yaml11").map(i=>JSON.stringify(i)).join(", ");throw new Error(`Unknown schema "${t}"; use one of ${s} or define customTags array`)}if(Array.isArray(e))for(let s of e)r=r.concat(s);else typeof e=="function"&&(r=e(r.slice()));return n&&(r=r.concat(mt)),r.reduce((s,i)=>{let a=typeof i=="string"?wc[i]:i;if(!a){let l=JSON.stringify(i),c=Object.keys(wc).map(d=>JSON.stringify(d)).join(", ");throw new Error(`Unknown custom tag ${l}; use one of ${c}`)}return s.includes(a)||s.push(a),s},[])}var ch=(e,t)=>e.key<t.key?-1:e.key>t.key?1:0,Wo=class e{constructor({compat:t,customTags:n,merge:o,resolveKnownTags:r,schema:s,sortMapEntries:i,toStringDefaults:a}){this.compat=Array.isArray(t)?xs(t,"compat"):t?xs(null,t):null,this.name=typeof s=="string"&&s||"core",this.knownTags=r?yc:{},this.tags=xs(n,this.name,o),this.toStringOptions=a??null,Object.defineProperty(this,dt,{value:gt}),Object.defineProperty(this,Je,{value:tn}),Object.defineProperty(this,Bt,{value:wt}),this.sortMapEntries=typeof i=="function"?i:i===!0?ch:null}clone(){let t=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return t.tags=this.tags.slice(),t}};function bc(e,t){let n=[],o=t.directives===!0;if(t.directives!==!1&&e.directives){let l=e.directives.toString(e);l?(n.push(l),o=!0):e.directives.docStart&&(o=!0)}o&&n.push("---");let r=ns(e,t),{commentString:s}=r.options;if(e.commentBefore){n.length!==1&&n.unshift("");let l=s(e.commentBefore);n.unshift(st(l,""))}let i=!1,a=null;if(e.contents){if(ge(e.contents)){if(e.contents.spaceBefore&&o&&n.push(""),e.contents.commentBefore){let d=s(e.contents.commentBefore);n.push(st(d,""))}r.forceBlockIndent=!!e.comment,a=e.contents.comment}let l=a?void 0:()=>i=!0,c=Ft(e.contents,r,()=>a=null,l);a&&(c+=Dt(c,"",s(a))),(c[0]==="|"||c[0]===">")&&n[n.length-1]==="---"?n[n.length-1]=`--- ${c}`:n.push(c)}else n.push(Ft(e.contents,r));if(e.directives?.docEnd)if(e.comment){let l=s(e.comment);l.includes(`
`)?(n.push("..."),n.push(st(l,""))):n.push(`... ${l}`)}else n.push("...");else{let l=e.comment;l&&i&&(l=l.replace(/^\n+/,"")),l&&((!i||a)&&n[n.length-1]!==""&&n.push(""),n.push(st(s(l),"")))}return n.join(`
`)+`
`}var nn=class e{constructor(t,n,o){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,Ye,{value:Yr});let r=null;typeof n=="function"||Array.isArray(n)?r=n:o===void 0&&n&&(o=n,n=void 0);let s=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},o);this.options=s;let{version:i}=s;o?._directives?(this.directives=o._directives.atDocument(),this.directives.yaml.explicit&&(i=this.directives.yaml.version)):this.directives=new It({version:i}),this.setSchema(i,o),this.contents=t===void 0?null:this.createNode(t,r,o)}clone(){let t=Object.create(e.prototype,{[Ye]:{value:Yr}});return t.commentBefore=this.commentBefore,t.comment=this.comment,t.errors=this.errors.slice(),t.warnings=this.warnings.slice(),t.options=Object.assign({},this.options),this.directives&&(t.directives=this.directives.clone()),t.schema=this.schema.clone(),t.contents=ge(this.contents)?this.contents.clone(t.schema):this.contents,this.range&&(t.range=this.range.slice()),t}add(t){Zn(this.contents)&&this.contents.add(t)}addIn(t,n){Zn(this.contents)&&this.contents.addIn(t,n)}createAlias(t,n){if(!t.anchor){let o=qi(this);t.anchor=!n||o.has(n)?Wi(n||"a",o):n}return new Vt(t.anchor)}createNode(t,n,o){let r;if(typeof n=="function")t=n.call({"":t},"",t),r=n;else if(Array.isArray(n)){let b=S=>typeof S=="number"||S instanceof String||S instanceof Number,x=n.filter(b).map(String);x.length>0&&(n=n.concat(x)),r=n}else o===void 0&&n&&(o=n,n=void 0);let{aliasDuplicateObjects:s,anchorPrefix:i,flow:a,keepUndefined:l,onTagObj:c,tag:d}=o??{},{onAnchor:f,setAnchors:u,sourceObjects:m}=Zl(this,i||"a"),y={aliasDuplicateObjects:s??!0,keepUndefined:l??!1,onAnchor:f,onTagObj:c,replacer:r,schema:this.schema,sourceObjects:m},g=Kt(t,d,y);return a&&ve(g)&&(g.flow=!0),u(),g}createPair(t,n,o={}){let r=this.createNode(t,null,o),s=this.createNode(n,null,o);return new Me(r,s)}delete(t){return Zn(this.contents)?this.contents.delete(t):!1}deleteIn(t){return Wn(t)?this.contents==null?!1:(this.contents=null,!0):Zn(this.contents)?this.contents.deleteIn(t):!1}get(t,n){return ve(this.contents)?this.contents.get(t,n):void 0}getIn(t,n){return Wn(t)?!n&&fe(this.contents)?this.contents.value:this.contents:ve(this.contents)?this.contents.getIn(t,n):void 0}has(t){return ve(this.contents)?this.contents.has(t):!1}hasIn(t){return Wn(t)?this.contents!==void 0:ve(this.contents)?this.contents.hasIn(t):!1}set(t,n){this.contents==null?this.contents=$o(this.schema,[t],n):Zn(this.contents)&&this.contents.set(t,n)}setIn(t,n){Wn(t)?this.contents=n:this.contents==null?this.contents=$o(this.schema,Array.from(t),n):Zn(this.contents)&&this.contents.setIn(t,n)}setSchema(t,n={}){typeof t=="number"&&(t=String(t));let o;switch(t){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new It({version:"1.1"}),o={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=t:this.directives=new It({version:t}),o={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,o=null;break;default:{let r=JSON.stringify(t);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${r}`)}}if(n.schema instanceof Object)this.schema=n.schema;else if(o)this.schema=new Wo(Object.assign(o,n));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:t,jsonArg:n,mapAsMap:o,maxAliasCount:r,onAnchor:s,reviver:i}={}){let a={anchors:new Map,doc:this,keep:!t,mapAsMap:o===!0,mapKeyWarned:!1,maxAliasCount:typeof r=="number"?r:100},l=$e(this.contents,n??"",a);if(typeof s=="function")for(let{count:c,res:d}of a.anchors.values())s(d,c);return typeof i=="function"?Qt(i,{"":l},"",l):l}toJSON(t,n){return this.toJS({json:!0,jsonArg:t,mapAsMap:!1,onAnchor:n})}toString(t={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in t&&(!Number.isInteger(t.indent)||Number(t.indent)<=0)){let n=JSON.stringify(t.indent);throw new Error(`"indent" option must be a positive integer, not ${n}`)}return bc(this,t)}};function Zn(e){if(ve(e))return!0;throw new Error("Expected a YAML collection as document contents")}var Yo=class extends Error{constructor(t,n,o,r){super(),this.name=t,this.code=o,this.message=r,this.pos=n}},yt=class extends Yo{constructor(t,n,o){super("YAMLParseError",t,n,o)}},Uo=class extends Yo{constructor(t,n,o){super("YAMLWarning",t,n,o)}},sa=(e,t)=>n=>{if(n.pos[0]===-1)return;n.linePos=n.pos.map(a=>t.linePos(a));let{line:o,col:r}=n.linePos[0];n.message+=` at line ${o}, column ${r}`;let s=r-1,i=e.substring(t.lineStarts[o-1],t.lineStarts[o]).replace(/[\n\r]+$/,"");if(s>=60&&i.length>80){let a=Math.min(s-39,i.length-79);i="\u2026"+i.substring(a),s-=a-1}if(i.length>80&&(i=i.substring(0,79)+"\u2026"),o>1&&/^ *$/.test(i.substring(0,s))){let a=e.substring(t.lineStarts[o-2],t.lineStarts[o-1]);a.length>80&&(a=a.substring(0,79)+`\u2026
`),i=a+i}if(/[^ ]/.test(i)){let a=1,l=n.linePos[1];l?.line===o&&l.col>r&&(a=Math.max(1,Math.min(l.col-r,80-s)));let c=" ".repeat(s)+"^".repeat(a);n.message+=`:

${i}
${c}
`}};function Ot(e,{flow:t,indicator:n,next:o,offset:r,onError:s,parentIndent:i,startOnNewline:a}){let l=!1,c=a,d=a,f="",u="",m=!1,y=!1,g=null,b=null,x=null,S=null,w=null,v=null,_=null;for(let C of e)switch(y&&(C.type!=="space"&&C.type!=="newline"&&C.type!=="comma"&&s(C.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),y=!1),g&&(c&&C.type!=="comment"&&C.type!=="newline"&&s(g,"TAB_AS_INDENT","Tabs are not allowed as indentation"),g=null),C.type){case"space":!t&&(n!=="doc-start"||o?.type!=="flow-collection")&&C.source.includes("	")&&(g=C),d=!0;break;case"comment":{d||s(C,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let I=C.source.substring(1)||" ";f?f+=u+I:f=I,u="",c=!1;break}case"newline":c?f?f+=C.source:(!v||n!=="seq-item-ind")&&(l=!0):u+=C.source,c=!0,m=!0,(b||x)&&(S=C),d=!0;break;case"anchor":b&&s(C,"MULTIPLE_ANCHORS","A node can have at most one anchor"),C.source.endsWith(":")&&s(C.offset+C.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),b=C,_??(_=C.offset),c=!1,d=!1,y=!0;break;case"tag":{x&&s(C,"MULTIPLE_TAGS","A node can have at most one tag"),x=C,_??(_=C.offset),c=!1,d=!1,y=!0;break}case n:(b||x)&&s(C,"BAD_PROP_ORDER",`Anchors and tags must be after the ${C.source} indicator`),v&&s(C,"UNEXPECTED_TOKEN",`Unexpected ${C.source} in ${t??"collection"}`),v=C,c=n==="seq-item-ind"||n==="explicit-key-ind",d=!1;break;case"comma":if(t){w&&s(C,"UNEXPECTED_TOKEN",`Unexpected , in ${t}`),w=C,c=!1,d=!1;break}default:s(C,"UNEXPECTED_TOKEN",`Unexpected ${C.type} token`),c=!1,d=!1}let N=e[e.length-1],A=N?N.offset+N.source.length:r;return y&&o&&o.type!=="space"&&o.type!=="newline"&&o.type!=="comma"&&(o.type!=="scalar"||o.source!=="")&&s(o.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),g&&(c&&g.indent<=i||o?.type==="block-map"||o?.type==="block-seq")&&s(g,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:w,found:v,spaceBefore:l,comment:f,hasNewline:m,anchor:b,tag:x,newlineAfterProp:S,end:A,start:_??A}}function on(e){if(!e)return null;switch(e.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(e.source.includes(`
`))return!0;if(e.end){for(let t of e.end)if(t.type==="newline")return!0}return!1;case"flow-collection":for(let t of e.items){for(let n of t.start)if(n.type==="newline")return!0;if(t.sep){for(let n of t.sep)if(n.type==="newline")return!0}if(on(t.key)||on(t.value))return!0}return!1;default:return!0}}function jo(e,t,n){if(t?.type==="flow-collection"){let o=t.end[0];o.indent===e&&(o.source==="]"||o.source==="}")&&on(t)&&n(o,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function vs(e,t,n){let{uniqueKeys:o}=e.options;if(o===!1)return!1;let r=typeof o=="function"?o:(s,i)=>s===i||fe(s)&&fe(i)&&s.value===i.value;return t.some(s=>r(s.key,n))}var xc="All mapping items must start at the same column";function vc({composeNode:e,composeEmptyNode:t},n,o,r,s){let i=s?.nodeClass??De,a=new i(n.schema);n.atRoot&&(n.atRoot=!1);let l=o.offset,c=null;for(let d of o.items){let{start:f,key:u,sep:m,value:y}=d,g=Ot(f,{indicator:"explicit-key-ind",next:u??m?.[0],offset:l,onError:r,parentIndent:o.indent,startOnNewline:!0}),b=!g.found;if(b){if(u&&(u.type==="block-seq"?r(l,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in u&&u.indent!==o.indent&&r(l,"BAD_INDENT",xc)),!g.anchor&&!g.tag&&!m){c=g.end,g.comment&&(a.comment?a.comment+=`
`+g.comment:a.comment=g.comment);continue}(g.newlineAfterProp||on(u))&&r(u??f[f.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else g.found?.indent!==o.indent&&r(l,"BAD_INDENT",xc);n.atKey=!0;let x=g.end,S=u?e(n,u,g,r):t(n,x,f,null,g,r);n.schema.compat&&jo(o.indent,u,r),n.atKey=!1,vs(n,a.items,S)&&r(x,"DUPLICATE_KEY","Map keys must be unique");let w=Ot(m??[],{indicator:"map-value-ind",next:y,offset:S.range[2],onError:r,parentIndent:o.indent,startOnNewline:!u||u.type==="block-scalar"});if(l=w.end,w.found){b&&(y?.type==="block-map"&&!w.hasNewline&&r(l,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),n.options.strict&&g.start<w.found.offset-1024&&r(S.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));let v=y?e(n,y,w,r):t(n,l,m,null,w,r);n.schema.compat&&jo(o.indent,y,r),l=v.range[2];let _=new Me(S,v);n.options.keepSourceTokens&&(_.srcToken=d),a.items.push(_)}else{b&&r(S.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),w.comment&&(S.comment?S.comment+=`
`+w.comment:S.comment=w.comment);let v=new Me(S);n.options.keepSourceTokens&&(v.srcToken=d),a.items.push(v)}}return c&&c<l&&r(c,"IMPOSSIBLE","Map comment with trailing content"),a.range=[o.offset,l,c??l],a}function kc({composeNode:e,composeEmptyNode:t},n,o,r,s){let i=s?.nodeClass??Ve,a=new i(n.schema);n.atRoot&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let l=o.offset,c=null;for(let{start:d,value:f}of o.items){let u=Ot(d,{indicator:"seq-item-ind",next:f,offset:l,onError:r,parentIndent:o.indent,startOnNewline:!0});if(!u.found)if(u.anchor||u.tag||f)f?.type==="block-seq"?r(u.end,"BAD_INDENT","All sequence items must start at the same column"):r(l,"MISSING_CHAR","Sequence item without - indicator");else{c=u.end,u.comment&&(a.comment=u.comment);continue}let m=f?e(n,f,u,r):t(n,u.end,d,null,u,r);n.schema.compat&&jo(o.indent,f,r),l=m.range[2],a.items.push(m)}return a.range=[o.offset,l,c??l],a}function Pt(e,t,n,o){let r="";if(e){let s=!1,i="";for(let a of e){let{source:l,type:c}=a;switch(c){case"space":s=!0;break;case"comment":{n&&!s&&o(a,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let d=l.substring(1)||" ";r?r+=i+d:r=d,i="";break}case"newline":r&&(i+=l),s=!0;break;default:o(a,"UNEXPECTED_TOKEN",`Unexpected ${c} at node end`)}t+=l.length}}return{comment:r,offset:t}}var ia="Block collections are not allowed within flow collections",aa=e=>e&&(e.type==="block-map"||e.type==="block-seq");function Sc({composeNode:e,composeEmptyNode:t},n,o,r,s){let i=o.start.source==="{",a=i?"flow map":"flow sequence",l=s?.nodeClass??(i?De:Ve),c=new l(n.schema);c.flow=!0;let d=n.atRoot;d&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let f=o.offset+o.start.source.length;for(let b=0;b<o.items.length;++b){let x=o.items[b],{start:S,key:w,sep:v,value:_}=x,N=Ot(S,{flow:a,indicator:"explicit-key-ind",next:w??v?.[0],offset:f,onError:r,parentIndent:o.indent,startOnNewline:!1});if(!N.found){if(!N.anchor&&!N.tag&&!v&&!_){b===0&&N.comma?r(N.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`):b<o.items.length-1&&r(N.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${a}`),N.comment&&(c.comment?c.comment+=`
`+N.comment:c.comment=N.comment),f=N.end;continue}!i&&n.options.strict&&on(w)&&r(w,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(b===0)N.comma&&r(N.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`);else if(N.comma||r(N.start,"MISSING_CHAR",`Missing , between ${a} items`),N.comment){let A="";e:for(let C of S)switch(C.type){case"comma":case"space":break;case"comment":A=C.source.substring(1);break e;default:break e}if(A){let C=c.items[c.items.length-1];me(C)&&(C=C.value??C.key),C.comment?C.comment+=`
`+A:C.comment=A,N.comment=N.comment.substring(A.length+1)}}if(!i&&!v&&!N.found){let A=_?e(n,_,N,r):t(n,N.end,v,null,N,r);c.items.push(A),f=A.range[2],aa(_)&&r(A.range,"BLOCK_IN_FLOW",ia)}else{n.atKey=!0;let A=N.end,C=w?e(n,w,N,r):t(n,A,S,null,N,r);aa(w)&&r(C.range,"BLOCK_IN_FLOW",ia),n.atKey=!1;let I=Ot(v??[],{flow:a,indicator:"map-value-ind",next:_,offset:C.range[2],onError:r,parentIndent:o.indent,startOnNewline:!1});if(I.found){if(!i&&!N.found&&n.options.strict){if(v)for(let V of v){if(V===I.found)break;if(V.type==="newline"){r(V,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}N.start<I.found.offset-1024&&r(I.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else _&&("source"in _&&_.source?.[0]===":"?r(_,"MISSING_CHAR",`Missing space after : in ${a}`):r(I.start,"MISSING_CHAR",`Missing , or : between ${a} items`));let W=_?e(n,_,I,r):I.found?t(n,I.end,v,null,I,r):null;W?aa(_)&&r(W.range,"BLOCK_IN_FLOW",ia):I.comment&&(C.comment?C.comment+=`
`+I.comment:C.comment=I.comment);let z=new Me(C,W);if(n.options.keepSourceTokens&&(z.srcToken=x),i){let V=c;vs(n,V.items,C)&&r(A,"DUPLICATE_KEY","Map keys must be unique"),V.items.push(z)}else{let V=new De(n.schema);V.flow=!0,V.items.push(z);let K=(W??C).range;V.range=[C.range[0],K[1],K[2]],c.items.push(V)}f=W?W.range[2]:I.end}}let u=i?"}":"]",[m,...y]=o.end,g=f;if(m?.source===u)g=m.offset+m.source.length;else{let b=a[0].toUpperCase()+a.substring(1),x=d?`${b} must end with a ${u}`:`${b} in block collection must be sufficiently indented and end with a ${u}`;r(f,d?"MISSING_CHAR":"BAD_INDENT",x),m&&m.source.length!==1&&y.unshift(m)}if(y.length>0){let b=Pt(y,g,n.options.strict,r);b.comment&&(c.comment?c.comment+=`
`+b.comment:c.comment=b.comment),c.range=[o.offset,g,b.offset]}else c.range=[o.offset,g,g];return c}function la(e,t,n,o,r,s){let i=n.type==="block-map"?vc(e,t,n,o,s):n.type==="block-seq"?kc(e,t,n,o,s):Sc(e,t,n,o,s),a=i.constructor;return r==="!"||r===a.tagName?(i.tag=a.tagName,i):(r&&(i.tag=r),i)}function Nc(e,t,n,o,r){let s=o.tag,i=s?t.directives.tagName(s.source,u=>r(s,"TAG_RESOLVE_FAILED",u)):null;if(n.type==="block-seq"){let{anchor:u,newlineAfterProp:m}=o,y=u&&s?u.offset>s.offset?u:s:u??s;y&&(!m||m.offset<y.offset)&&r(y,"MISSING_CHAR","Missing newline after block sequence props")}let a=n.type==="block-map"?"map":n.type==="block-seq"?"seq":n.start.source==="{"?"map":"seq";if(!s||!i||i==="!"||i===De.tagName&&a==="map"||i===Ve.tagName&&a==="seq")return la(e,t,n,r,i);let l=t.schema.tags.find(u=>u.tag===i&&u.collection===a);if(!l){let u=t.schema.knownTags[i];if(u?.collection===a)t.schema.tags.push(Object.assign({},u,{default:!1})),l=u;else return u?r(s,"BAD_COLLECTION_TYPE",`${u.tag} used for ${a} collection, but expects ${u.collection??"scalar"}`,!0):r(s,"TAG_RESOLVE_FAILED",`Unresolved tag: ${i}`,!0),la(e,t,n,r,i)}let c=la(e,t,n,r,i,l),d=l.resolve?.(c,u=>r(s,"TAG_RESOLVE_FAILED",u),t.options)??c,f=ge(d)?d:new J(d);return f.range=c.range,f.tag=i,l?.format&&(f.format=l.format),f}function ca(e,t,n){let o=t.offset,r=uh(t,e.options.strict,n);if(!r)return{value:"",type:null,comment:"",range:[o,o,o]};let s=r.mode===">"?J.BLOCK_FOLDED:J.BLOCK_LITERAL,i=t.source?dh(t.source):[],a=i.length;for(let g=i.length-1;g>=0;--g){let b=i[g][1];if(b===""||b==="\r")a=g;else break}if(a===0){let g=r.chomp==="+"&&i.length>0?`
`.repeat(Math.max(1,i.length-1)):"",b=o+r.length;return t.source&&(b+=t.source.length),{value:g,type:s,comment:r.comment,range:[o,b,b]}}let l=t.indent+r.indent,c=t.offset+r.length,d=0;for(let g=0;g<a;++g){let[b,x]=i[g];if(x===""||x==="\r")r.indent===0&&b.length>l&&(l=b.length);else{b.length<l&&n(c+b.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),r.indent===0&&(l=b.length),d=g,l===0&&!e.atRoot&&n(c,"BAD_INDENT","Block scalar values in collections must be indented");break}c+=b.length+x.length+1}for(let g=i.length-1;g>=a;--g)i[g][0].length>l&&(a=g+1);let f="",u="",m=!1;for(let g=0;g<d;++g)f+=i[g][0].slice(l)+`
`;for(let g=d;g<a;++g){let[b,x]=i[g];c+=b.length+x.length+1;let S=x[x.length-1]==="\r";if(S&&(x=x.slice(0,-1)),x&&b.length<l){let v=`Block scalar lines must not be less indented than their ${r.indent?"explicit indentation indicator":"first line"}`;n(c-x.length-(S?2:1),"BAD_INDENT",v),b=""}s===J.BLOCK_LITERAL?(f+=u+b.slice(l)+x,u=`
`):b.length>l||x[0]==="	"?(u===" "?u=`
`:!m&&u===`
`&&(u=`

`),f+=u+b.slice(l)+x,u=`
`,m=!0):x===""?u===`
`?f+=`
`:u=`
`:(f+=u+x,u=" ",m=!1)}switch(r.chomp){case"-":break;case"+":for(let g=a;g<i.length;++g)f+=`
`+i[g][0].slice(l);f[f.length-1]!==`
`&&(f+=`
`);break;default:f+=`
`}let y=o+r.length+t.source.length;return{value:f,type:s,comment:r.comment,range:[o,y,y]}}function uh({offset:e,props:t},n,o){if(t[0].type!=="block-scalar-header")return o(t[0],"IMPOSSIBLE","Block scalar header not found"),null;let{source:r}=t[0],s=r[0],i=0,a="",l=-1;for(let u=1;u<r.length;++u){let m=r[u];if(!a&&(m==="-"||m==="+"))a=m;else{let y=Number(m);!i&&y?i=y:l===-1&&(l=e+u)}}l!==-1&&o(l,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${r}`);let c=!1,d="",f=r.length;for(let u=1;u<t.length;++u){let m=t[u];switch(m.type){case"space":c=!0;case"newline":f+=m.source.length;break;case"comment":n&&!c&&o(m,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),f+=m.source.length,d=m.source.substring(1);break;case"error":o(m,"UNEXPECTED_TOKEN",m.message),f+=m.source.length;break;default:{let y=`Unexpected token in block scalar header: ${m.type}`;o(m,"UNEXPECTED_TOKEN",y);let g=m.source;g&&typeof g=="string"&&(f+=g.length)}}}return{mode:s,indent:i,chomp:a,comment:d,length:f}}function dh(e){let t=e.split(/\n( *)/),n=t[0],o=n.match(/^( *)/),s=[o?.[1]?[o[1],n.slice(o[1].length)]:["",n]];for(let i=1;i<t.length;i+=2)s.push([t[i],t[i+1]]);return s}function ua(e,t,n){let{offset:o,type:r,source:s,end:i}=e,a,l,c=(u,m,y)=>n(o+u,m,y);switch(r){case"scalar":a=J.PLAIN,l=fh(s,c);break;case"single-quoted-scalar":a=J.QUOTE_SINGLE,l=ph(s,c);break;case"double-quoted-scalar":a=J.QUOTE_DOUBLE,l=hh(s,c);break;default:return n(e,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${r}`),{value:"",type:null,comment:"",range:[o,o+s.length,o+s.length]}}let d=o+s.length,f=Pt(i,d,t,n);return{value:l,type:a,comment:f.comment,range:[o,d,f.offset]}}function fh(e,t){let n="";switch(e[0]){case"	":n="a tab character";break;case",":n="flow indicator character ,";break;case"%":n="directive indicator character %";break;case"|":case">":{n=`block scalar indicator ${e[0]}`;break}case"@":case"`":{n=`reserved character ${e[0]}`;break}}return n&&t(0,"BAD_SCALAR_START",`Plain value cannot start with ${n}`),_c(e)}function ph(e,t){return(e[e.length-1]!=="'"||e.length===1)&&t(e.length,"MISSING_CHAR","Missing closing 'quote"),_c(e.slice(1,-1)).replace(/''/g,"'")}function _c(e){let t=/(.*?)\r?\n/sy,n=t.exec(e);if(!n)return e;let o,r;try{o=new RegExp("(?<![ 	])[ 	]+$"),r=new RegExp("^[ 	]+|(?<![ 	])[ 	]+$","g")}catch{o=/[ \t]+$/,r=/^[ \t]+|[ \t]+$/g}let s=n[1].replace(o,""),i=" ",a=t.lastIndex;for(;n=t.exec(e);){let c=n[1].replace(r,"");c===""?i===`
`?s+=i:i=`
`:(s+=i+c,i=" "),a=t.lastIndex}let l=/[ \t]*(.*)/sy;return l.lastIndex=a,n=l.exec(e),s+i+(n?.[1]??"")}function hh(e,t){let n="";for(let o=1;o<e.length-1;++o){let r=e[o];if(!(r==="\r"&&e[o+1]===`
`))if(r===`
`){let{fold:s,offset:i}=mh(e,o);n+=s,o=i}else if(r==="\\"){let s=e[++o],i=gh[s];if(i)n+=i;else if(s===`
`)for(s=e[o+1];s===" "||s==="	";)s=e[++o+1];else if(s==="\r"&&e[o+1]===`
`)for(s=e[++o+1];s===" "||s==="	";)s=e[++o+1];else if(s==="x"||s==="u"||s==="U"){let a=s==="x"?2:s==="u"?4:8;n+=wh(e,o+1,a,t),o+=a}else{let a=e.substr(o-1,2);t(o-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),n+=a}}else if(r===" "||r==="	"){let s=o,i=e[o+1];for(;i===" "||i==="	";)i=e[++o+1];i!==`
`&&!(i==="\r"&&e[o+2]===`
`)&&(n+=o>s?e.slice(s,o+1):r)}else n+=r}return(e[e.length-1]!=='"'||e.length===1)&&t(e.length,"MISSING_CHAR",'Missing closing "quote'),n}function mh(e,t){let n="",o=e[t+1];for(;(o===" "||o==="	"||o===`
`||o==="\r")&&!(o==="\r"&&e[t+2]!==`
`);)o===`
`&&(n+=`
`),t+=1,o=e[t+1];return n||(n=" "),{fold:n,offset:t}}var gh={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"\x85",_:"\xA0",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function wh(e,t,n,o){let r=e.substr(t,n),i=r.length===n&&/^[0-9a-fA-F]+$/.test(r)?parseInt(r,16):NaN;try{return String.fromCodePoint(i)}catch{let a=e.substr(t-2,n+2);return o(t-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),a}}function da(e,t,n,o){let{value:r,type:s,comment:i,range:a}=t.type==="block-scalar"?ca(e,t,o):ua(t,e.options.strict,o),l=n?e.directives.tagName(n.source,f=>o(n,"TAG_RESOLVE_FAILED",f)):null,c;e.options.stringKeys&&e.atKey?c=e.schema[Je]:l?c=yh(e.schema,r,l,n,o):t.type==="scalar"?c=bh(e,r,t,o):c=e.schema[Je];let d;try{let f=c.resolve(r,u=>o(n??t,"TAG_RESOLVE_FAILED",u),e.options);d=fe(f)?f:new J(f)}catch(f){let u=f instanceof Error?f.message:String(f);o(n??t,"TAG_RESOLVE_FAILED",u),d=new J(r)}return d.range=a,d.source=r,s&&(d.type=s),l&&(d.tag=l),c.format&&(d.format=c.format),i&&(d.comment=i),d}function yh(e,t,n,o,r){if(n==="!")return e[Je];let s=[];for(let a of e.tags)if(!a.collection&&a.tag===n)if(a.default&&a.test)s.push(a);else return a;for(let a of s)if(a.test?.test(t))return a;let i=e.knownTags[n];return i&&!i.collection?(e.tags.push(Object.assign({},i,{default:!1,test:void 0})),i):(r(o,"TAG_RESOLVE_FAILED",`Unresolved tag: ${n}`,n!=="tag:yaml.org,2002:str"),e[Je])}function bh({atKey:e,directives:t,schema:n},o,r,s){let i=n.tags.find(a=>(a.default===!0||e&&a.default==="key")&&a.test?.test(o))||n[Je];if(n.compat){let a=n.compat.find(l=>l.default&&l.test?.test(o))??n[Je];if(i.tag!==a.tag){let l=t.tagString(i.tag),c=t.tagString(a.tag),d=`Value may be parsed as either ${l} or ${c}`;s(r,"TAG_RESOLVE_FAILED",d,!0)}}return i}function Ec(e,t,n){if(t){n??(n=t.length);for(let o=n-1;o>=0;--o){let r=t[o];switch(r.type){case"space":case"comment":case"newline":e-=r.source.length;continue}for(r=t[++o];r?.type==="space";)e+=r.source.length,r=t[++o];break}}return e}var xh={composeNode:fa,composeEmptyNode:ks};function fa(e,t,n,o){let r=e.atKey,{spaceBefore:s,comment:i,anchor:a,tag:l}=n,c,d=!0;switch(t.type){case"alias":c=vh(e,t,o),(a||l)&&o(t,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":c=da(e,t,l,o),a&&(c.anchor=a.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{c=Nc(xh,e,t,n,o),a&&(c.anchor=a.source.substring(1))}catch(f){let u=f instanceof Error?f.message:String(f);o(t,"RESOURCE_EXHAUSTION",u)}break;default:{let f=t.type==="error"?t.message:`Unsupported token (type: ${t.type})`;o(t,"UNEXPECTED_TOKEN",f),d=!1}}return c??(c=ks(e,t.offset,void 0,null,n,o)),a&&c.anchor===""&&o(a,"BAD_ALIAS","Anchor cannot be an empty string"),r&&e.options.stringKeys&&(!fe(c)||typeof c.value!="string"||c.tag&&c.tag!=="tag:yaml.org,2002:str")&&o(l??t,"NON_STRING_KEY","With stringKeys, all keys must be strings"),s&&(c.spaceBefore=!0),i&&(t.type==="scalar"&&t.source===""?c.comment=i:c.commentBefore=i),e.options.keepSourceTokens&&d&&(c.srcToken=t),c}function ks(e,t,n,o,{spaceBefore:r,comment:s,anchor:i,tag:a,end:l},c){let d={type:"scalar",offset:Ec(t,n,o),indent:-1,source:""},f=da(e,d,a,c);return i&&(f.anchor=i.source.substring(1),f.anchor===""&&c(i,"BAD_ALIAS","Anchor cannot be an empty string")),r&&(f.spaceBefore=!0),s&&(f.comment=s,f.range[2]=l),f}function vh({options:e},{offset:t,source:n,end:o},r){let s=new Vt(n.substring(1));s.source===""&&r(t,"BAD_ALIAS","Alias cannot be an empty string"),s.source.endsWith(":")&&r(t+n.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);let i=t+n.length,a=Pt(o,i,e.strict,r);return s.range=[t,i,a.offset],a.comment&&(s.comment=a.comment),s}function Cc(e,t,{offset:n,start:o,value:r,end:s},i){let a=Object.assign({_directives:t},e),l=new nn(void 0,a),c={atKey:!1,atRoot:!0,directives:l.directives,options:l.options,schema:l.schema},d=Ot(o,{indicator:"doc-start",next:r??s?.[0],offset:n,onError:i,parentIndent:0,startOnNewline:!0});d.found&&(l.directives.docStart=!0,r&&(r.type==="block-map"||r.type==="block-seq")&&!d.hasNewline&&i(d.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),l.contents=r?fa(c,r,d,i):ks(c,d.end,o,null,d,i);let f=l.contents.range[2],u=Pt(s,f,!1,i);return u.comment&&(l.comment=u.comment),l.range=[n,f,u.offset],l}function Xo(e){if(typeof e=="number")return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:t,source:n}=e;return[t,t+(typeof n=="string"?n.length:1)]}function Mc(e){let t="",n=!1,o=!1;for(let r=0;r<e.length;++r){let s=e[r];switch(s[0]){case"#":t+=(t===""?"":o?`

`:`
`)+(s.substring(1)||" "),n=!0,o=!1;break;case"%":e[r+1]?.[0]!=="#"&&(r+=1),n=!1;break;default:n||(o=!0),n=!1}}return{comment:t,afterEmptyLine:o}}var Go=class{constructor(t={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(n,o,r,s)=>{let i=Xo(n);s?this.warnings.push(new Uo(i,o,r)):this.errors.push(new yt(i,o,r))},this.directives=new It({version:t.version||"1.2"}),this.options=t}decorate(t,n){let{comment:o,afterEmptyLine:r}=Mc(this.prelude);if(o){let s=t.contents;if(n)t.comment=t.comment?`${t.comment}
${o}`:o;else if(r||t.directives.docStart||!s)t.commentBefore=o;else if(ve(s)&&!s.flow&&s.items.length>0){let i=s.items[0];me(i)&&(i=i.key);let a=i.commentBefore;i.commentBefore=a?`${o}
${a}`:o}else{let i=s.commentBefore;s.commentBefore=i?`${o}
${i}`:o}}if(n){for(let s=0;s<this.errors.length;++s)t.errors.push(this.errors[s]);for(let s=0;s<this.warnings.length;++s)t.warnings.push(this.warnings[s])}else t.errors=this.errors,t.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:Mc(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(t,n=!1,o=-1){for(let r of t)yield*this.next(r);yield*this.end(n,o)}*next(t){switch(t.type){case"directive":this.directives.add(t.source,(n,o,r)=>{let s=Xo(t);s[0]+=n,this.onError(s,"BAD_DIRECTIVE",o,r)}),this.prelude.push(t.source),this.atDirectives=!0;break;case"document":{let n=Cc(this.options,this.directives,t,this.onError);this.atDirectives&&!n.directives.docStart&&this.onError(t,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(n,!1),this.doc&&(yield this.doc),this.doc=n,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(t.source);break;case"error":{let n=t.source?`${t.message}: ${JSON.stringify(t.source)}`:t.message,o=new yt(Xo(t),"UNEXPECTED_TOKEN",n);this.atDirectives||!this.doc?this.errors.push(o):this.doc.errors.push(o);break}case"doc-end":{if(!this.doc){let o="Unexpected doc-end without preceding document";this.errors.push(new yt(Xo(t),"UNEXPECTED_TOKEN",o));break}this.doc.directives.docEnd=!0;let n=Pt(t.end,t.offset+t.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),n.comment){let o=this.doc.comment;this.doc.comment=o?`${o}
${n.comment}`:n.comment}this.doc.range[2]=n.offset;break}default:this.errors.push(new yt(Xo(t),"UNEXPECTED_TOKEN",`Unsupported token ${t.type}`))}}*end(t=!1,n=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(t){let o=Object.assign({_directives:this.directives},this.options),r=new nn(void 0,o);this.atDirectives&&this.onError(n,"MISSING_CHAR","Missing directives-end indicator line"),r.range=[0,n,n],this.decorate(r,!1),yield r}}};var pa=Symbol("break visit"),kh=Symbol("skip children"),Ac=Symbol("remove item");function kn(e,t){"type"in e&&e.type==="document"&&(e={start:e.start,value:e.value}),Tc(Object.freeze([]),e,t)}kn.BREAK=pa;kn.SKIP=kh;kn.REMOVE=Ac;kn.itemAtPath=(e,t)=>{let n=e;for(let[o,r]of t){let s=n?.[o];if(s&&"items"in s)n=s.items[r];else return}return n};kn.parentCollection=(e,t)=>{let n=kn.itemAtPath(e,t.slice(0,-1)),o=t[t.length-1][0],r=n?.[o];if(r&&"items"in r)return r;throw new Error("Parent collection not found")};function Tc(e,t,n){let o=n(t,e);if(typeof o=="symbol")return o;for(let r of["key","value"]){let s=t[r];if(s&&"items"in s){for(let i=0;i<s.items.length;++i){let a=Tc(Object.freeze(e.concat([[r,i]])),s.items[i],n);if(typeof a=="number")i=a-1;else{if(a===pa)return pa;a===Ac&&(s.items.splice(i,1),i-=1)}}typeof o=="function"&&r==="key"&&(o=o(t,e))}}return typeof o=="function"?o(t,e):o}var ha="\uFEFF",ma="",ga="",Ss="";function Ic(e){switch(e){case ha:return"byte-order-mark";case ma:return"doc-mode";case ga:return"flow-error-end";case Ss:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(e[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function bt(e){switch(e){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}var Dc=new Set("0123456789ABCDEFabcdef"),Nh=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),Ns=new Set(",[]{}"),_h=new Set(` ,[]{}
\r	`),wa=e=>!e||_h.has(e),Zo=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(t,n=!1){if(t){if(typeof t!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+t:t,this.lineEndPos=null}this.atEnd=!n;let o=this.next??"stream";for(;o&&(n||this.hasChars(1));)o=yield*this.parseNext(o)}atLineEnd(){let t=this.pos,n=this.buffer[t];for(;n===" "||n==="	";)n=this.buffer[++t];return!n||n==="#"||n===`
`?!0:n==="\r"?this.buffer[t+1]===`
`:!1}charAt(t){return this.buffer[this.pos+t]}continueScalar(t){let n=this.buffer[t];if(this.indentNext>0){let o=0;for(;n===" ";)n=this.buffer[++o+t];if(n==="\r"){let r=this.buffer[o+t+1];if(r===`
`||!r&&!this.atEnd)return t+o+1}return n===`
`||o>=this.indentNext||!n&&!this.atEnd?t+o:-1}if(n==="-"||n==="."){let o=this.buffer.substr(t,3);if((o==="---"||o==="...")&&bt(this.buffer[t+3]))return-1}return t}getLine(){let t=this.lineEndPos;return(typeof t!="number"||t!==-1&&t<this.pos)&&(t=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=t),t===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[t-1]==="\r"&&(t-=1),this.buffer.substring(this.pos,t))}hasChars(t){return this.pos+t<=this.buffer.length}setNext(t){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=t,null}peek(t){return this.buffer.substr(this.pos,t)}*parseNext(t){switch(t){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let t=this.getLine();if(t===null)return this.setNext("stream");if(t[0]===ha&&(yield*this.pushCount(1),t=t.substring(1)),t[0]==="%"){let n=t.length,o=t.indexOf("#");for(;o!==-1;){let s=t[o-1];if(s===" "||s==="	"){n=o-1;break}else o=t.indexOf("#",o+1)}for(;;){let s=t[n-1];if(s===" "||s==="	")n-=1;else break}let r=(yield*this.pushCount(n))+(yield*this.pushSpaces(!0));return yield*this.pushCount(t.length-r),this.pushNewline(),"stream"}if(this.atLineEnd()){let n=yield*this.pushSpaces(!0);return yield*this.pushCount(t.length-n),yield*this.pushNewline(),"stream"}return yield ma,yield*this.parseLineStart()}*parseLineStart(){let t=this.charAt(0);if(!t&&!this.atEnd)return this.setNext("line-start");if(t==="-"||t==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");let n=this.peek(3);if((n==="---"||n==="...")&&bt(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,n==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!bt(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[t,n]=this.peek(2);if(!n&&!this.atEnd)return this.setNext("block-start");if((t==="-"||t==="?"||t===":")&&bt(n)){let o=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=o,"block-start"}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);let t=this.getLine();if(t===null)return this.setNext("doc");let n=yield*this.pushIndicators();switch(t[n]){case"#":yield*this.pushCount(t.length-n);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(wa),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return n+=yield*this.parseBlockScalarHeader(),n+=yield*this.pushSpaces(!0),yield*this.pushCount(t.length-n),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let t,n,o=-1;do t=yield*this.pushNewline(),t>0?(n=yield*this.pushSpaces(!1),this.indentValue=o=n):n=0,n+=yield*this.pushSpaces(!0);while(t+n>0);let r=this.getLine();if(r===null)return this.setNext("flow");if((o!==-1&&o<this.indentNext&&r[0]!=="#"||o===0&&(r.startsWith("---")||r.startsWith("..."))&&bt(r[3]))&&!(o===this.indentNext-1&&this.flowLevel===1&&(r[0]==="]"||r[0]==="}")))return this.flowLevel=0,yield ga,yield*this.parseLineStart();let s=0;for(;r[s]===",";)s+=yield*this.pushCount(1),s+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(s+=yield*this.pushIndicators(),r[s]){case void 0:return"flow";case"#":return yield*this.pushCount(r.length-s),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(wa),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{let i=this.charAt(1);if(this.flowKey||bt(i)||i===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let t=this.charAt(0),n=this.buffer.indexOf(t,this.pos+1);if(t==="'")for(;n!==-1&&this.buffer[n+1]==="'";)n=this.buffer.indexOf("'",n+2);else for(;n!==-1;){let s=0;for(;this.buffer[n-1-s]==="\\";)s+=1;if(s%2===0)break;n=this.buffer.indexOf('"',n+1)}let o=this.buffer.substring(0,n),r=o.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){let s=this.continueScalar(r+1);if(s===-1)break;r=o.indexOf(`
`,s)}r!==-1&&(n=r-(o[r-1]==="\r"?2:1))}if(n===-1){if(!this.atEnd)return this.setNext("quoted-scalar");n=this.buffer.length}return yield*this.pushToIndex(n+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let t=this.pos;for(;;){let n=this.buffer[++t];if(n==="+")this.blockScalarKeep=!0;else if(n>"0"&&n<="9")this.blockScalarIndent=Number(n)-1;else if(n!=="-")break}return yield*this.pushUntil(n=>bt(n)||n==="#")}*parseBlockScalar(){let t=this.pos-1,n=0,o;e:for(let s=this.pos;o=this.buffer[s];++s)switch(o){case" ":n+=1;break;case`
`:t=s,n=0;break;case"\r":{let i=this.buffer[s+1];if(!i&&!this.atEnd)return this.setNext("block-scalar");if(i===`
`)break}default:break e}if(!o&&!this.atEnd)return this.setNext("block-scalar");if(n>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=n:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let s=this.continueScalar(t+1);if(s===-1)break;t=this.buffer.indexOf(`
`,s)}while(t!==-1);if(t===-1){if(!this.atEnd)return this.setNext("block-scalar");t=this.buffer.length}}let r=t+1;for(o=this.buffer[r];o===" ";)o=this.buffer[++r];if(o==="	"){for(;o==="	"||o===" "||o==="\r"||o===`
`;)o=this.buffer[++r];t=r-1}else if(!this.blockScalarKeep)do{let s=t-1,i=this.buffer[s];i==="\r"&&(i=this.buffer[--s]);let a=s;for(;i===" ";)i=this.buffer[--s];if(i===`
`&&s>=this.pos&&s+1+n>a)t=s;else break}while(!0);return yield Ss,yield*this.pushToIndex(t+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let t=this.flowLevel>0,n=this.pos-1,o=this.pos-1,r;for(;r=this.buffer[++o];)if(r===":"){let s=this.buffer[o+1];if(bt(s)||t&&Ns.has(s))break;n=o}else if(bt(r)){let s=this.buffer[o+1];if(r==="\r"&&(s===`
`?(o+=1,r=`
`,s=this.buffer[o+1]):n=o),s==="#"||t&&Ns.has(s))break;if(r===`
`){let i=this.continueScalar(o+1);if(i===-1)break;o=Math.max(o,i-2)}}else{if(t&&Ns.has(r))break;n=o}return!r&&!this.atEnd?this.setNext("plain-scalar"):(yield Ss,yield*this.pushToIndex(n+1,!0),t?"flow":"doc")}*pushCount(t){return t>0?(yield this.buffer.substr(this.pos,t),this.pos+=t,t):0}*pushToIndex(t,n){let o=this.buffer.slice(this.pos,t);return o?(yield o,this.pos+=o.length,o.length):(n&&(yield""),0)}*pushIndicators(){let t=0;e:for(;;){switch(this.charAt(0)){case"!":t+=yield*this.pushTag(),t+=yield*this.pushSpaces(!0);continue e;case"&":t+=yield*this.pushUntil(wa),t+=yield*this.pushSpaces(!0);continue e;case"-":case"?":case":":{let n=this.flowLevel>0,o=this.charAt(1);if(bt(o)||n&&Ns.has(o)){n?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,t+=yield*this.pushCount(1),t+=yield*this.pushSpaces(!0);continue e}}}break e}return t}*pushTag(){if(this.charAt(1)==="<"){let t=this.pos+2,n=this.buffer[t];for(;!bt(n)&&n!==">";)n=this.buffer[++t];return yield*this.pushToIndex(n===">"?t+1:t,!1)}else{let t=this.pos+1,n=this.buffer[t];for(;n;)if(Nh.has(n))n=this.buffer[++t];else if(n==="%"&&Dc.has(this.buffer[t+1])&&Dc.has(this.buffer[t+2]))n=this.buffer[t+=3];else break;return yield*this.pushToIndex(t,!1)}}*pushNewline(){let t=this.buffer[this.pos];return t===`
`?yield*this.pushCount(1):t==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(t){let n=this.pos-1,o;do o=this.buffer[++n];while(o===" "||t&&o==="	");let r=n-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=n),r}*pushUntil(t){let n=this.pos,o=this.buffer[n];for(;!t(o);)o=this.buffer[++n];return yield*this.pushToIndex(n,!1)}};var Qo=class{constructor(){this.lineStarts=[],this.addNewLine=t=>this.lineStarts.push(t),this.linePos=t=>{let n=0,o=this.lineStarts.length;for(;n<o;){let s=n+o>>1;this.lineStarts[s]<t?n=s+1:o=s}if(this.lineStarts[n]===t)return{line:n+1,col:1};if(n===0)return{line:0,col:t};let r=this.lineStarts[n-1];return{line:n,col:t-r+1}}}};function rn(e,t){for(let n=0;n<e.length;++n)if(e[n].type===t)return!0;return!1}function Oc(e){for(let t=0;t<e.length;++t)switch(e[t].type){case"space":case"comment":case"newline":break;default:return t}return-1}function $c(e){switch(e?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function _s(e){switch(e.type){case"document":return e.start;case"block-map":{let t=e.items[e.items.length-1];return t.sep??t.start}case"block-seq":return e.items[e.items.length-1].start;default:return[]}}function Qn(e){if(e.length===0)return[];let t=e.length;e:for(;--t>=0;)switch(e[t].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;e[++t]?.type==="space";);return e.splice(t,e.length)}function Es(e,t){if(t.length<1e5)Array.prototype.push.apply(e,t);else for(let n=0;n<t.length;++n)e.push(t[n])}function Pc(e){if(e.start.type==="flow-seq-start")for(let t of e.items)t.sep&&!t.value&&!rn(t.start,"explicit-key-ind")&&!rn(t.sep,"map-value-ind")&&(t.key&&(t.value=t.key),delete t.key,$c(t.value)?t.value.end?Es(t.value.end,t.sep):t.value.end=t.sep:Es(t.start,t.sep),delete t.sep)}var Jo=class{constructor(t){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new Zo,this.onNewLine=t}*parse(t,n=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let o of this.lexer.lex(t,n))yield*this.next(o);n||(yield*this.end())}*next(t){if(this.source=t,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=t.length;return}let n=Ic(t);if(n)if(n==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=n,yield*this.step(),n){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+t.length);break;case"space":this.atNewLine&&t[0]===" "&&(this.indent+=t.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=t.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=t.length}else{let o=`Not a YAML token: ${t}`;yield*this.pop({type:"error",offset:this.offset,message:o,source:t}),this.offset+=t.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let t=this.peek(1);if(this.type==="doc-end"&&t?.type!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!t)return yield*this.stream();switch(t.type){case"document":return yield*this.document(t);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(t);case"block-scalar":return yield*this.blockScalar(t);case"block-map":return yield*this.blockMap(t);case"block-seq":return yield*this.blockSequence(t);case"flow-collection":return yield*this.flowCollection(t);case"doc-end":return yield*this.documentEnd(t)}yield*this.pop()}peek(t){return this.stack[this.stack.length-t]}*pop(t){let n=t??this.stack.pop();if(!n)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield n;else{let o=this.peek(1);switch(n.type==="block-scalar"?n.indent="indent"in o?o.indent:0:n.type==="flow-collection"&&o.type==="document"&&(n.indent=0),n.type==="flow-collection"&&Pc(n),o.type){case"document":o.value=n;break;case"block-scalar":o.props.push(n);break;case"block-map":{let r=o.items[o.items.length-1];if(r.value){o.items.push({start:[],key:n,sep:[]}),this.onKeyLine=!0;return}else if(r.sep)r.value=n;else{Object.assign(r,{key:n,sep:[]}),this.onKeyLine=!r.explicitKey;return}break}case"block-seq":{let r=o.items[o.items.length-1];r.value?o.items.push({start:[],value:n}):r.value=n;break}case"flow-collection":{let r=o.items[o.items.length-1];!r||r.value?o.items.push({start:[],key:n,sep:[]}):r.sep?r.value=n:Object.assign(r,{key:n,sep:[]});return}default:yield*this.pop(),yield*this.pop(n)}if((o.type==="document"||o.type==="block-map"||o.type==="block-seq")&&(n.type==="block-map"||n.type==="block-seq")){let r=n.items[n.items.length-1];r&&!r.sep&&!r.value&&r.start.length>0&&Oc(r.start)===-1&&(n.indent===0||r.start.every(s=>s.type!=="comment"||s.indent<n.indent))&&(o.type==="document"?o.end=r.start:o.items.push({start:r.start}),n.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{let t={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&t.start.push(this.sourceToken),this.stack.push(t);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(t){if(t.value)return yield*this.lineEnd(t);switch(this.type){case"doc-start":{Oc(t.start)!==-1?(yield*this.pop(),yield*this.step()):t.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":t.start.push(this.sourceToken);return}let n=this.startBlockValue(t);n?this.stack.push(n):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(t){if(this.type==="map-value-ind"){let n=_s(this.peek(2)),o=Qn(n),r;t.end?(r=t.end,r.push(this.sourceToken),delete t.end):r=[this.sourceToken];let s={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:o,key:t,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=s}else yield*this.lineEnd(t)}*blockScalar(t){switch(this.type){case"space":case"comment":case"newline":t.props.push(this.sourceToken);return;case"scalar":if(t.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,n.value){let o="end"in n.value?n.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else if(n.sep)n.sep.push(this.sourceToken);else{if(this.atIndentedComment(n.start,t.indent)){let r=t.items[t.items.length-2]?.value?.end;if(Array.isArray(r)){Es(r,n.start),r.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return}if(this.indent>=t.indent){let o=!this.onKeyLine&&this.indent===t.indent,r=o&&(n.sep||n.explicitKey)&&this.type!=="seq-item-ind",s=[];if(r&&n.sep&&!n.value){let i=[];for(let a=0;a<n.sep.length;++a){let l=n.sep[a];switch(l.type){case"newline":i.push(a);break;case"space":break;case"comment":l.indent>t.indent&&(i.length=0);break;default:i.length=0}}i.length>=2&&(s=n.sep.splice(i[1]))}switch(this.type){case"anchor":case"tag":r||n.value?(s.push(this.sourceToken),t.items.push({start:s}),this.onKeyLine=!0):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"explicit-key-ind":!n.sep&&!n.explicitKey?(n.start.push(this.sourceToken),n.explicitKey=!0):r||n.value?(s.push(this.sourceToken),t.items.push({start:s,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(n.explicitKey)if(n.sep)if(n.value)t.items.push({start:[],key:null,sep:[this.sourceToken]});else if(rn(n.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:null,sep:[this.sourceToken]}]});else if($c(n.key)&&!rn(n.sep,"newline")){let i=Qn(n.start),a=n.key,l=n.sep;l.push(this.sourceToken),delete n.key,delete n.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:a,sep:l}]})}else s.length>0?n.sep=n.sep.concat(s,this.sourceToken):n.sep.push(this.sourceToken);else if(rn(n.start,"newline"))Object.assign(n,{key:null,sep:[this.sourceToken]});else{let i=Qn(n.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]})}else n.sep?n.value||r?t.items.push({start:s,key:null,sep:[this.sourceToken]}):rn(n.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let i=this.flowScalar(this.type);r||n.value?(t.items.push({start:s,key:i,sep:[]}),this.onKeyLine=!0):n.sep?this.stack.push(i):(Object.assign(n,{key:i,sep:[]}),this.onKeyLine=!0);return}default:{let i=this.startBlockValue(t);if(i){if(i.type==="block-seq"){if(!n.explicitKey&&n.sep&&!rn(n.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else o&&t.items.push({start:s});this.stack.push(i);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(n.value){let o="end"in n.value?n.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(n.start,t.indent)){let r=t.items[t.items.length-2]?.value?.end;if(Array.isArray(r)){Es(r,n.start),r.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return;case"anchor":case"tag":if(n.value||this.indent<=t.indent)break;n.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==t.indent)break;n.value||rn(n.start,"seq-item-ind")?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return}if(this.indent>t.indent){let o=this.startBlockValue(t);if(o){this.stack.push(o);return}}yield*this.pop(),yield*this.step()}*flowCollection(t){let n=t.items[t.items.length-1];if(this.type==="flow-error-end"){let o;do yield*this.pop(),o=this.peek(1);while(o?.type==="flow-collection")}else if(t.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!n||n.sep?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return;case"map-value-ind":!n||n.value?t.items.push({start:[],key:null,sep:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!n||n.value?t.items.push({start:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let r=this.flowScalar(this.type);!n||n.value?t.items.push({start:[],key:r,sep:[]}):n.sep?this.stack.push(r):Object.assign(n,{key:r,sep:[]});return}case"flow-map-end":case"flow-seq-end":t.end.push(this.sourceToken);return}let o=this.startBlockValue(t);o?this.stack.push(o):(yield*this.pop(),yield*this.step())}else{let o=this.peek(2);if(o.type==="block-map"&&(this.type==="map-value-ind"&&o.indent===t.indent||this.type==="newline"&&!o.items[o.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&o.type!=="flow-collection"){let r=_s(o),s=Qn(r);Pc(t);let i=t.end.splice(1,t.end.length);i.push(this.sourceToken);let a={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:s,key:t,sep:i}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=a}else yield*this.lineEnd(t)}}flowScalar(t){if(this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}return{type:t,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(t){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;let n=_s(t),o=Qn(n);return o.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;let n=_s(t),o=Qn(n);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(t,n){return this.type!=="comment"||this.indent<=n?!1:t.every(o=>o.type==="newline"||o.type==="space")}*documentEnd(t){this.type!=="doc-mode"&&(t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(t){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function Eh(e){let t=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||t&&new Qo||null,prettyErrors:t}}function Lc(e,t={}){let{lineCounter:n,prettyErrors:o}=Eh(t),r=new Jo(n?.addNewLine),s=new Go(t),i=null;for(let a of s.compose(r.parse(e),!0,e.length))if(!i)i=a;else if(i.options.logLevel!=="silent"){i.errors.push(new yt(a.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return o&&n&&(i.errors.forEach(sa(e,n)),i.warnings.forEach(sa(e,n))),i}function ya(e,t,n){let o;typeof t=="function"?o=t:n===void 0&&t&&typeof t=="object"&&(n=t);let r=Lc(e,n);if(!r)return null;if(r.warnings.forEach(s=>os(r.options.logLevel,s)),r.errors.length>0){if(r.options.logLevel!=="silent")throw r.errors[0];r.errors=[]}return r.toJS(Object.assign({reviver:o},n))}var L=require("react/jsx-runtime"),$=require("react");function Ae(e){if(typeof e=="string"||typeof e=="number")return""+e;let t="";if(Array.isArray(e))for(let n=0,o;n<e.length;n++)(o=Ae(e[n]))!==""&&(t+=(t&&" ")+o);else for(let n in e)e[n]&&(t+=(t&&" ")+n);return t}var Mh={value:()=>{}};function Sn(){for(var e=0,t=arguments.length,n={},o;e<t;++e){if(!(o=arguments[e]+"")||o in n||/[\s.]/.test(o))throw new Error("illegal type: "+o);n[o]=[]}return new Cs(n)}function Cs(e){this._=e}function Ah(e,t){return e.trim().split(/^|\s+/).map(function(n){var o="",r=n.indexOf(".");if(r>=0&&(o=n.slice(r+1),n=n.slice(0,r)),n&&!t.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:o}})}Cs.prototype=Sn.prototype={constructor:Cs,on:function(e,t){var n=this._,o=Ah(e+"",n),r,s=-1,i=o.length;if(arguments.length<2){for(;++s<i;)if((r=(e=o[s]).type)&&(r=Th(n[r],e.name)))return r;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++s<i;)if(r=(e=o[s]).type)n[r]=Rc(n[r],e.name,t);else if(t==null)for(r in n)n[r]=Rc(n[r],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new Cs(e)},call:function(e,t){if((r=arguments.length-2)>0)for(var n=new Array(r),o=0,r,s;o<r;++o)n[o]=arguments[o+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(s=this._[e],o=0,r=s.length;o<r;++o)s[o].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var o=this._[e],r=0,s=o.length;r<s;++r)o[r].value.apply(t,n)}};function Th(e,t){for(var n=0,o=e.length,r;n<o;++n)if((r=e[n]).name===t)return r.value}function Rc(e,t,n){for(var o=0,r=e.length;o<r;++o)if(e[o].name===t){e[o]=Mh,e=e.slice(0,o).concat(e.slice(o+1));break}return n!=null&&e.push({name:t,value:n}),e}var ba="http://www.w3.org/1999/xhtml",Hc={svg:"http://www.w3.org/2000/svg",xhtml:ba,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function er(e){var t=e+="",n=t.indexOf(":");return n>=0&&(t=e.slice(0,n))!=="xmlns"&&(e=e.slice(n+1)),Hc.hasOwnProperty(t)?{space:Hc[t],local:e}:e}function Ih(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===ba&&t.documentElement.namespaceURI===ba?t.createElement(e):t.createElementNS(n,e)}}function Dh(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function zc(e){var t=er(e);return(t.local?Dh:Ih)(t)}function Oh(){}function As(e){return e==null?Oh:function(){return this.querySelector(e)}}function Ph(e){typeof e!="function"&&(e=As(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var s=t[r],i=s.length,a=o[r]=new Array(i),l,c,d=0;d<i;++d)(l=s[d])&&(c=e.call(l,l.__data__,d,s))&&("__data__"in l&&(c.__data__=l.__data__),a[d]=c);return new et(o,this._parents)}function $h(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function Lh(){return[]}function va(e){return e==null?Lh:function(){return this.querySelectorAll(e)}}function Rh(e){return function(){return $h(e.apply(this,arguments))}}function Hh(e){typeof e=="function"?e=Rh(e):e=va(e);for(var t=this._groups,n=t.length,o=[],r=[],s=0;s<n;++s)for(var i=t[s],a=i.length,l,c=0;c<a;++c)(l=i[c])&&(o.push(e.call(l,l.__data__,c,i)),r.push(l));return new et(o,r)}function ka(e){return function(){return this.matches(e)}}function Bc(e){return function(t){return t.matches(e)}}var zh=Array.prototype.find;function Bh(e){return function(){return zh.call(this.children,e)}}function Vh(){return this.firstElementChild}function Kh(e){return this.select(e==null?Vh:Bh(typeof e=="function"?e:Bc(e)))}var Fh=Array.prototype.filter;function qh(){return Array.from(this.children)}function Wh(e){return function(){return Fh.call(this.children,e)}}function Yh(e){return this.selectAll(e==null?qh:Wh(typeof e=="function"?e:Bc(e)))}function Uh(e){typeof e!="function"&&(e=ka(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var s=t[r],i=s.length,a=o[r]=[],l,c=0;c<i;++c)(l=s[c])&&e.call(l,l.__data__,c,s)&&a.push(l);return new et(o,this._parents)}function Vc(e){return new Array(e.length)}function jh(){return new et(this._enter||this._groups.map(Vc),this._parents)}function Ms(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}Ms.prototype={constructor:Ms,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function Xh(e){return function(){return e}}function Gh(e,t,n,o,r,s){for(var i=0,a,l=t.length,c=s.length;i<c;++i)(a=t[i])?(a.__data__=s[i],o[i]=a):n[i]=new Ms(e,s[i]);for(;i<l;++i)(a=t[i])&&(r[i]=a)}function Zh(e,t,n,o,r,s,i){var a,l,c=new Map,d=t.length,f=s.length,u=new Array(d),m;for(a=0;a<d;++a)(l=t[a])&&(u[a]=m=i.call(l,l.__data__,a,t)+"",c.has(m)?r[a]=l:c.set(m,l));for(a=0;a<f;++a)m=i.call(e,s[a],a,s)+"",(l=c.get(m))?(o[a]=l,l.__data__=s[a],c.delete(m)):n[a]=new Ms(e,s[a]);for(a=0;a<d;++a)(l=t[a])&&c.get(u[a])===l&&(r[a]=l)}function Qh(e){return e.__data__}function Jh(e,t){if(!arguments.length)return Array.from(this,Qh);var n=t?Zh:Gh,o=this._parents,r=this._groups;typeof e!="function"&&(e=Xh(e));for(var s=r.length,i=new Array(s),a=new Array(s),l=new Array(s),c=0;c<s;++c){var d=o[c],f=r[c],u=f.length,m=em(e.call(d,d&&d.__data__,c,o)),y=m.length,g=a[c]=new Array(y),b=i[c]=new Array(y),x=l[c]=new Array(u);n(d,f,g,b,x,m,t);for(var S=0,w=0,v,_;S<y;++S)if(v=g[S]){for(S>=w&&(w=S+1);!(_=b[w])&&++w<y;);v._next=_||null}}return i=new et(i,o),i._enter=a,i._exit=l,i}function em(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function tm(){return new et(this._exit||this._groups.map(Vc),this._parents)}function nm(e,t,n){var o=this.enter(),r=this,s=this.exit();return typeof e=="function"?(o=e(o),o&&(o=o.selection())):o=o.append(e+""),t!=null&&(r=t(r),r&&(r=r.selection())),n==null?s.remove():n(s),o&&r?o.merge(r).order():r}function om(e){for(var t=e.selection?e.selection():e,n=this._groups,o=t._groups,r=n.length,s=o.length,i=Math.min(r,s),a=new Array(r),l=0;l<i;++l)for(var c=n[l],d=o[l],f=c.length,u=a[l]=new Array(f),m,y=0;y<f;++y)(m=c[y]||d[y])&&(u[y]=m);for(;l<r;++l)a[l]=n[l];return new et(a,this._parents)}function rm(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var o=e[t],r=o.length-1,s=o[r],i;--r>=0;)(i=o[r])&&(s&&i.compareDocumentPosition(s)^4&&s.parentNode.insertBefore(i,s),s=i);return this}function sm(e){e||(e=im);function t(f,u){return f&&u?e(f.__data__,u.__data__):!f-!u}for(var n=this._groups,o=n.length,r=new Array(o),s=0;s<o;++s){for(var i=n[s],a=i.length,l=r[s]=new Array(a),c,d=0;d<a;++d)(c=i[d])&&(l[d]=c);l.sort(t)}return new et(r,this._parents).order()}function im(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function am(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function lm(){return Array.from(this)}function cm(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,s=o.length;r<s;++r){var i=o[r];if(i)return i}return null}function um(){let e=0;for(let t of this)++e;return e}function dm(){return!this.node()}function fm(e){for(var t=this._groups,n=0,o=t.length;n<o;++n)for(var r=t[n],s=0,i=r.length,a;s<i;++s)(a=r[s])&&e.call(a,a.__data__,s,r);return this}function pm(e){return function(){this.removeAttribute(e)}}function hm(e){return function(){this.removeAttributeNS(e.space,e.local)}}function mm(e,t){return function(){this.setAttribute(e,t)}}function gm(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function wm(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function ym(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function bm(e,t){var n=er(e);if(arguments.length<2){var o=this.node();return n.local?o.getAttributeNS(n.space,n.local):o.getAttribute(n)}return this.each((t==null?n.local?hm:pm:typeof t=="function"?n.local?ym:wm:n.local?gm:mm)(n,t))}function Kc(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function xm(e){return function(){this.style.removeProperty(e)}}function vm(e,t,n){return function(){this.style.setProperty(e,t,n)}}function km(e,t,n){return function(){var o=t.apply(this,arguments);o==null?this.style.removeProperty(e):this.style.setProperty(e,o,n)}}function Sm(e,t,n){return arguments.length>1?this.each((t==null?xm:typeof t=="function"?km:vm)(e,t,n??"")):Nn(this.node(),e)}function Nn(e,t){return e.style.getPropertyValue(t)||Kc(e).getComputedStyle(e,null).getPropertyValue(t)}function Nm(e){return function(){delete this[e]}}function _m(e,t){return function(){this[e]=t}}function Em(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function Cm(e,t){return arguments.length>1?this.each((t==null?Nm:typeof t=="function"?Em:_m)(e,t)):this.node()[e]}function Fc(e){return e.trim().split(/^|\s+/)}function Sa(e){return e.classList||new qc(e)}function qc(e){this._node=e,this._names=Fc(e.getAttribute("class")||"")}qc.prototype={add:function(e){var t=this._names.indexOf(e);t<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function Wc(e,t){for(var n=Sa(e),o=-1,r=t.length;++o<r;)n.add(t[o])}function Yc(e,t){for(var n=Sa(e),o=-1,r=t.length;++o<r;)n.remove(t[o])}function Mm(e){return function(){Wc(this,e)}}function Am(e){return function(){Yc(this,e)}}function Tm(e,t){return function(){(t.apply(this,arguments)?Wc:Yc)(this,e)}}function Im(e,t){var n=Fc(e+"");if(arguments.length<2){for(var o=Sa(this.node()),r=-1,s=n.length;++r<s;)if(!o.contains(n[r]))return!1;return!0}return this.each((typeof t=="function"?Tm:t?Mm:Am)(n,t))}function Dm(){this.textContent=""}function Om(e){return function(){this.textContent=e}}function Pm(e){return function(){var t=e.apply(this,arguments);this.textContent=t??""}}function $m(e){return arguments.length?this.each(e==null?Dm:(typeof e=="function"?Pm:Om)(e)):this.node().textContent}function Lm(){this.innerHTML=""}function Rm(e){return function(){this.innerHTML=e}}function Hm(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??""}}function zm(e){return arguments.length?this.each(e==null?Lm:(typeof e=="function"?Hm:Rm)(e)):this.node().innerHTML}function Bm(){this.nextSibling&&this.parentNode.appendChild(this)}function Vm(){return this.each(Bm)}function Km(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function Fm(){return this.each(Km)}function qm(e){var t=typeof e=="function"?e:zc(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function Wm(){return null}function Ym(e,t){var n=typeof e=="function"?e:zc(e),o=t==null?Wm:typeof t=="function"?t:As(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),o.apply(this,arguments)||null)})}function Um(){var e=this.parentNode;e&&e.removeChild(this)}function jm(){return this.each(Um)}function Xm(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Gm(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Zm(e){return this.select(e?Gm:Xm)}function Qm(e){return arguments.length?this.property("__data__",e):this.node().__data__}function Jm(e){return function(t){e.call(this,t,this.__data__)}}function eg(e){return e.trim().split(/^|\s+/).map(function(t){var n="",o=t.indexOf(".");return o>=0&&(n=t.slice(o+1),t=t.slice(0,o)),{type:t,name:n}})}function tg(e){return function(){var t=this.__on;if(t){for(var n=0,o=-1,r=t.length,s;n<r;++n)s=t[n],(!e.type||s.type===e.type)&&s.name===e.name?this.removeEventListener(s.type,s.listener,s.options):t[++o]=s;++o?t.length=o:delete this.__on}}}function ng(e,t,n){return function(){var o=this.__on,r,s=Jm(t);if(o){for(var i=0,a=o.length;i<a;++i)if((r=o[i]).type===e.type&&r.name===e.name){this.removeEventListener(r.type,r.listener,r.options),this.addEventListener(r.type,r.listener=s,r.options=n),r.value=t;return}}this.addEventListener(e.type,s,n),r={type:e.type,name:e.name,value:t,listener:s,options:n},o?o.push(r):this.__on=[r]}}function og(e,t,n){var o=eg(e+""),r,s=o.length,i;if(arguments.length<2){var a=this.node().__on;if(a){for(var l=0,c=a.length,d;l<c;++l)for(r=0,d=a[l];r<s;++r)if((i=o[r]).type===d.type&&i.name===d.name)return d.value}return}for(a=t?ng:tg,r=0;r<s;++r)this.each(a(o[r],t,n));return this}function Uc(e,t,n){var o=Kc(e),r=o.CustomEvent;typeof r=="function"?r=new r(t,n):(r=o.document.createEvent("Event"),n?(r.initEvent(t,n.bubbles,n.cancelable),r.detail=n.detail):r.initEvent(t,!1,!1)),e.dispatchEvent(r)}function rg(e,t){return function(){return Uc(this,e,t)}}function sg(e,t){return function(){return Uc(this,e,t.apply(this,arguments))}}function ig(e,t){return this.each((typeof t=="function"?sg:rg)(e,t))}function*ag(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,s=o.length,i;r<s;++r)(i=o[r])&&(yield i)}var jc=[null];function et(e,t){this._groups=e,this._parents=t}function _n(){return new et([[document.documentElement]],jc)}function lg(){return this}et.prototype=_n.prototype={constructor:et,select:Ph,selectAll:Hh,selectChild:Kh,selectChildren:Yh,filter:Uh,data:Jh,enter:jh,exit:tm,join:nm,merge:om,selection:lg,order:rm,sort:sm,call:am,nodes:lm,node:cm,size:um,empty:dm,each:fm,attr:bm,style:Sm,property:Cm,classed:Im,text:$m,html:zm,raise:Vm,lower:Fm,append:qm,insert:Ym,remove:jm,clone:Zm,datum:Qm,on:og,dispatch:ig,[Symbol.iterator]:ag};function Fe(e){return typeof e=="string"?new et([[document.querySelector(e)]],[document.documentElement]):new et([[e]],jc)}var cg=0;function ug(){return new xa}function xa(){this._="@"+(++cg).toString(36)}xa.prototype=ug.prototype={constructor:xa,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function dg(e){let t;for(;t=e.sourceEvent;)e=t;return e}function Xe(e,t){if(e=dg(e),t===void 0&&(t=e.currentTarget),t){var n=t.ownerSVGElement||t;if(n.createSVGPoint){var o=n.createSVGPoint();return o.x=e.clientX,o.y=e.clientY,o=o.matrixTransform(t.getScreenCTM().inverse()),[o.x,o.y]}if(t.getBoundingClientRect){var r=t.getBoundingClientRect();return[e.clientX-r.left-t.clientLeft,e.clientY-r.top-t.clientTop]}}return[e.pageX,e.pageY]}var fg={passive:!1},tr={capture:!0,passive:!1};function Na(e){e.stopImmediatePropagation()}function Jn(e){e.preventDefault(),e.stopImmediatePropagation()}function Ea(e){var t=e.document.documentElement,n=Fe(e).on("dragstart.drag",Jn,tr);"onselectstart"in t?n.on("selectstart.drag",Jn,tr):(t.__noselect=t.style.MozUserSelect,t.style.MozUserSelect="none")}function Ca(e,t){var n=e.document.documentElement,o=Fe(e).on("dragstart.drag",null);t&&(o.on("click.drag",Jn,tr),setTimeout(function(){o.on("click.drag",null)},0)),"onselectstart"in n?o.on("selectstart.drag",null):(n.style.MozUserSelect=n.__noselect,delete n.__noselect)}var Ts=e=>()=>e;function _a(e,{sourceEvent:t,subject:n,target:o,identifier:r,active:s,x:i,y:a,dx:l,dy:c,dispatch:d}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},subject:{value:n,enumerable:!0,configurable:!0},target:{value:o,enumerable:!0,configurable:!0},identifier:{value:r,enumerable:!0,configurable:!0},active:{value:s,enumerable:!0,configurable:!0},x:{value:i,enumerable:!0,configurable:!0},y:{value:a,enumerable:!0,configurable:!0},dx:{value:l,enumerable:!0,configurable:!0},dy:{value:c,enumerable:!0,configurable:!0},_:{value:d}})}_a.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function pg(e){return!e.ctrlKey&&!e.button}function hg(){return this.parentNode}function mg(e,t){return t??{x:e.x,y:e.y}}function gg(){return navigator.maxTouchPoints||"ontouchstart"in this}function Ma(){var e=pg,t=hg,n=mg,o=gg,r={},s=Sn("start","drag","end"),i=0,a,l,c,d,f=0;function u(v){v.on("mousedown.drag",m).filter(o).on("touchstart.drag",b).on("touchmove.drag",x,fg).on("touchend.drag touchcancel.drag",S).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function m(v,_){if(!(d||!e.call(this,v,_))){var N=w(this,t.call(this,v,_),v,_,"mouse");N&&(Fe(v.view).on("mousemove.drag",y,tr).on("mouseup.drag",g,tr),Ea(v.view),Na(v),c=!1,a=v.clientX,l=v.clientY,N("start",v))}}function y(v){if(Jn(v),!c){var _=v.clientX-a,N=v.clientY-l;c=_*_+N*N>f}r.mouse("drag",v)}function g(v){Fe(v.view).on("mousemove.drag mouseup.drag",null),Ca(v.view,c),Jn(v),r.mouse("end",v)}function b(v,_){if(e.call(this,v,_)){var N=v.changedTouches,A=t.call(this,v,_),C=N.length,I,W;for(I=0;I<C;++I)(W=w(this,A,v,_,N[I].identifier,N[I]))&&(Na(v),W("start",v,N[I]))}}function x(v){var _=v.changedTouches,N=_.length,A,C;for(A=0;A<N;++A)(C=r[_[A].identifier])&&(Jn(v),C("drag",v,_[A]))}function S(v){var _=v.changedTouches,N=_.length,A,C;for(d&&clearTimeout(d),d=setTimeout(function(){d=null},500),A=0;A<N;++A)(C=r[_[A].identifier])&&(Na(v),C("end",v,_[A]))}function w(v,_,N,A,C,I){var W=s.copy(),z=Xe(I||N,_),V,K,k;if((k=n.call(v,new _a("beforestart",{sourceEvent:N,target:u,identifier:C,active:i,x:z[0],y:z[1],dx:0,dy:0,dispatch:W}),A))!=null)return V=k.x-z[0]||0,K=k.y-z[1]||0,function T(M,D,R){var P=z,F;switch(M){case"start":r[C]=T,F=i++;break;case"end":delete r[C],--i;case"drag":z=Xe(R||D,_),F=i;break}W.call(M,v,new _a(M,{sourceEvent:D,subject:k,target:u,identifier:C,active:F,x:z[0]+V,y:z[1]+K,dx:z[0]-P[0],dy:z[1]-P[1],dispatch:W}),A)}}return u.filter=function(v){return arguments.length?(e=typeof v=="function"?v:Ts(!!v),u):e},u.container=function(v){return arguments.length?(t=typeof v=="function"?v:Ts(v),u):t},u.subject=function(v){return arguments.length?(n=typeof v=="function"?v:Ts(v),u):n},u.touchable=function(v){return arguments.length?(o=typeof v=="function"?v:Ts(!!v),u):o},u.on=function(){var v=s.on.apply(s,arguments);return v===s?u:v},u.clickDistance=function(v){return arguments.length?(f=(v=+v)*v,u):Math.sqrt(f)},u}function oo(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function rr(e,t){var n=Object.create(e.prototype);for(var o in t)n[o]=t[o];return n}function sn(){}var An=.7,no=1/An,eo="\\s*([+-]?\\d+)\\s*",nr="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",$t="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",wg=/^#([0-9a-f]{3,8})$/,yg=new RegExp(`^rgb\\(${eo},${eo},${eo}\\)$`),bg=new RegExp(`^rgb\\(${$t},${$t},${$t}\\)$`),xg=new RegExp(`^rgba\\(${eo},${eo},${eo},${nr}\\)$`),vg=new RegExp(`^rgba\\(${$t},${$t},${$t},${nr}\\)$`),kg=new RegExp(`^hsl\\(${nr},${$t},${$t}\\)$`),Sg=new RegExp(`^hsla\\(${nr},${$t},${$t},${nr}\\)$`),Xc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};oo(sn,Wt,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Gc,formatHex:Gc,formatHex8:Ng,formatHsl:_g,formatRgb:Zc,toString:Zc});function Gc(){return this.rgb().formatHex()}function Ng(){return this.rgb().formatHex8()}function _g(){return iu(this).formatHsl()}function Zc(){return this.rgb().formatRgb()}function Wt(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=wg.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?Qc(t):n===3?new Re(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?Is(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?Is(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=yg.exec(e))?new Re(t[1],t[2],t[3],1):(t=bg.exec(e))?new Re(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=xg.exec(e))?Is(t[1],t[2],t[3],t[4]):(t=vg.exec(e))?Is(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=kg.exec(e))?tu(t[1],t[2]/100,t[3]/100,1):(t=Sg.exec(e))?tu(t[1],t[2]/100,t[3]/100,t[4]):Xc.hasOwnProperty(e)?Qc(Xc[e]):e==="transparent"?new Re(NaN,NaN,NaN,0):null}function Qc(e){return new Re(e>>16&255,e>>8&255,e&255,1)}function Is(e,t,n,o){return o<=0&&(e=t=n=NaN),new Re(e,t,n,o)}function Pa(e){return e instanceof sn||(e=Wt(e)),e?(e=e.rgb(),new Re(e.r,e.g,e.b,e.opacity)):new Re}function sr(e,t,n,o){return arguments.length===1?Pa(e):new Re(e,t,n,o??1)}function Re(e,t,n,o){this.r=+e,this.g=+t,this.b=+n,this.opacity=+o}oo(Re,sr,rr(sn,{brighter(e){return e=e==null?no:Math.pow(no,e),new Re(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?An:Math.pow(An,e),new Re(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new Re(Cn(this.r),Cn(this.g),Cn(this.b),Os(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Jc,formatHex:Jc,formatHex8:Eg,formatRgb:eu,toString:eu}));function Jc(){return`#${En(this.r)}${En(this.g)}${En(this.b)}`}function Eg(){return`#${En(this.r)}${En(this.g)}${En(this.b)}${En((isNaN(this.opacity)?1:this.opacity)*255)}`}function eu(){let e=Os(this.opacity);return`${e===1?"rgb(":"rgba("}${Cn(this.r)}, ${Cn(this.g)}, ${Cn(this.b)}${e===1?")":`, ${e})`}`}function Os(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function Cn(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function En(e){return e=Cn(e),(e<16?"0":"")+e.toString(16)}function tu(e,t,n,o){return o<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new xt(e,t,n,o)}function iu(e){if(e instanceof xt)return new xt(e.h,e.s,e.l,e.opacity);if(e instanceof sn||(e=Wt(e)),!e)return new xt;if(e instanceof xt)return e;e=e.rgb();var t=e.r/255,n=e.g/255,o=e.b/255,r=Math.min(t,n,o),s=Math.max(t,n,o),i=NaN,a=s-r,l=(s+r)/2;return a?(t===s?i=(n-o)/a+(n<o)*6:n===s?i=(o-t)/a+2:i=(t-n)/a+4,a/=l<.5?s+r:2-s-r,i*=60):a=l>0&&l<1?0:i,new xt(i,a,l,e.opacity)}function $s(e,t,n,o){return arguments.length===1?iu(e):new xt(e,t,n,o??1)}function xt(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}oo(xt,$s,rr(sn,{brighter(e){return e=e==null?no:Math.pow(no,e),new xt(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?An:Math.pow(An,e),new xt(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,o=n+(n<.5?n:1-n)*t,r=2*n-o;return new Re(Aa(e>=240?e-240:e+120,r,o),Aa(e,r,o),Aa(e<120?e+240:e-120,r,o),this.opacity)},clamp(){return new xt(nu(this.h),Ds(this.s),Ds(this.l),Os(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=Os(this.opacity);return`${e===1?"hsl(":"hsla("}${nu(this.h)}, ${Ds(this.s)*100}%, ${Ds(this.l)*100}%${e===1?")":`, ${e})`}`}}));function nu(e){return e=(e||0)%360,e<0?e+360:e}function Ds(e){return Math.max(0,Math.min(1,e||0))}function Aa(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}var au=Math.PI/180,lu=180/Math.PI,Ps=18,cu=.96422,uu=1,du=.82521,fu=4/29,to=6/29,pu=3*to*to,Cg=to*to*to;function hu(e){if(e instanceof Lt)return new Lt(e.l,e.a,e.b,e.opacity);if(e instanceof qt)return gu(e);e instanceof Re||(e=Pa(e));var t=Oa(e.r),n=Oa(e.g),o=Oa(e.b),r=Ta((.2225045*t+.7168786*n+.0606169*o)/uu),s,i;return t===n&&n===o?s=i=r:(s=Ta((.4360747*t+.3850649*n+.1430804*o)/cu),i=Ta((.0139322*t+.0971045*n+.7141733*o)/du)),new Lt(116*r-16,500*(s-r),200*(r-i),e.opacity)}function mu(e,t,n,o){return arguments.length===1?hu(e):new Lt(e,t,n,o??1)}function Lt(e,t,n,o){this.l=+e,this.a=+t,this.b=+n,this.opacity=+o}oo(Lt,mu,rr(sn,{brighter(e){return new Lt(this.l+Ps*(e??1),this.a,this.b,this.opacity)},darker(e){return new Lt(this.l-Ps*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=cu*Ia(t),e=uu*Ia(e),n=du*Ia(n),new Re(Da(3.1338561*t-1.6168667*e-.4906146*n),Da(-.9787684*t+1.9161415*e+.033454*n),Da(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function Ta(e){return e>Cg?Math.pow(e,1/3):e/pu+fu}function Ia(e){return e>to?e*e*e:pu*(e-fu)}function Da(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function Oa(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function Mg(e){if(e instanceof qt)return new qt(e.h,e.c,e.l,e.opacity);if(e instanceof Lt||(e=hu(e)),e.a===0&&e.b===0)return new qt(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*lu;return new qt(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function Ls(e,t,n,o){return arguments.length===1?Mg(e):new qt(e,t,n,o??1)}function qt(e,t,n,o){this.h=+e,this.c=+t,this.l=+n,this.opacity=+o}function gu(e){if(isNaN(e.h))return new Lt(e.l,0,0,e.opacity);var t=e.h*au;return new Lt(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}oo(qt,Ls,rr(sn,{brighter(e){return new qt(this.h,this.c,this.l+Ps*(e??1),this.opacity)},darker(e){return new qt(this.h,this.c,this.l-Ps*(e??1),this.opacity)},rgb(){return gu(this).rgb()}}));var wu=-.14861,$a=1.78277,La=-.29227,Rs=-.90649,or=1.97294,ou=or*Rs,ru=or*$a,su=$a*La-Rs*wu;function Ag(e){if(e instanceof Mn)return new Mn(e.h,e.s,e.l,e.opacity);e instanceof Re||(e=Pa(e));var t=e.r/255,n=e.g/255,o=e.b/255,r=(su*o+ou*t-ru*n)/(su+ou-ru),s=o-r,i=(or*(n-r)-La*s)/Rs,a=Math.sqrt(i*i+s*s)/(or*r*(1-r)),l=a?Math.atan2(i,s)*lu-120:NaN;return new Mn(l<0?l+360:l,a,r,e.opacity)}function Hs(e,t,n,o){return arguments.length===1?Ag(e):new Mn(e,t,n,o??1)}function Mn(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}oo(Mn,Hs,rr(sn,{brighter(e){return e=e==null?no:Math.pow(no,e),new Mn(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?An:Math.pow(An,e),new Mn(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*au,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),o=Math.cos(e),r=Math.sin(e);return new Re(255*(t+n*(wu*o+$a*r)),255*(t+n*(La*o+Rs*r)),255*(t+n*(or*o)),this.opacity)}}));function xu(e,t,n,o,r){var s=e*e,i=s*e;return((1-3*e+3*s-i)*t+(4-6*s+3*i)*n+(1+3*e+3*s-3*i)*o+i*r)/6}function Tg(e){var t=e.length-1;return function(n){var o=n<=0?n=0:n>=1?(n=1,t-1):Math.floor(n*t),r=e[o],s=e[o+1],i=o>0?e[o-1]:2*r-s,a=o<t-1?e[o+2]:2*s-r;return xu((n-o/t)*t,i,r,s,a)}}function Ig(e){var t=e.length;return function(n){var o=Math.floor(((n%=1)<0?++n:n)*t),r=e[(o+t-1)%t],s=e[o%t],i=e[(o+1)%t],a=e[(o+2)%t];return xu((n-o/t)*t,r,s,i,a)}}var Bs=e=>()=>e;function vu(e,t){return function(n){return e+n*t}}function Dg(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(o){return Math.pow(e+o*t,n)}}function Ba(e,t){var n=t-e;return n?vu(e,n>180||n<-180?n-360*Math.round(n/360):n):Bs(isNaN(e)?t:e)}function Og(e){return(e=+e)==1?Ge:function(t,n){return n-t?Dg(t,n,e):Bs(isNaN(t)?n:t)}}function Ge(e,t){var n=t-e;return n?vu(e,n):Bs(isNaN(e)?t:e)}var ir=(function e(t){var n=Og(t);function o(r,s){var i=n((r=sr(r)).r,(s=sr(s)).r),a=n(r.g,s.g),l=n(r.b,s.b),c=Ge(r.opacity,s.opacity);return function(d){return r.r=i(d),r.g=a(d),r.b=l(d),r.opacity=c(d),r+""}}return o.gamma=e,o})(1);function ku(e){return function(t){var n=t.length,o=new Array(n),r=new Array(n),s=new Array(n),i,a;for(i=0;i<n;++i)a=sr(t[i]),o[i]=a.r||0,r[i]=a.g||0,s[i]=a.b||0;return o=e(o),r=e(r),s=e(s),a.opacity=1,function(l){return a.r=o(l),a.g=r(l),a.b=s(l),a+""}}}var E_=ku(Tg),C_=ku(Ig);function Pg(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,o=t.slice(),r;return function(s){for(r=0;r<n;++r)o[r]=e[r]*(1-s)+t[r]*s;return o}}function $g(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Lg(e,t){var n=t?t.length:0,o=e?Math.min(n,e.length):0,r=new Array(o),s=new Array(n),i;for(i=0;i<o;++i)r[i]=ro(e[i],t[i]);for(;i<n;++i)s[i]=t[i];return function(a){for(i=0;i<o;++i)s[i]=r[i](a);return s}}function Rg(e,t){var n=new Date;return e=+e,t=+t,function(o){return n.setTime(e*(1-o)+t*o),n}}function vt(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function Hg(e,t){var n={},o={},r;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(r in t)r in e?n[r]=ro(e[r],t[r]):o[r]=t[r];return function(s){for(r in n)o[r]=n[r](s);return o}}var Ha=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Ra=new RegExp(Ha.source,"g");function zg(e){return function(){return e}}function Bg(e){return function(t){return e(t)+""}}function Va(e,t){var n=Ha.lastIndex=Ra.lastIndex=0,o,r,s,i=-1,a=[],l=[];for(e=e+"",t=t+"";(o=Ha.exec(e))&&(r=Ra.exec(t));)(s=r.index)>n&&(s=t.slice(n,s),a[i]?a[i]+=s:a[++i]=s),(o=o[0])===(r=r[0])?a[i]?a[i]+=r:a[++i]=r:(a[++i]=null,l.push({i,x:vt(o,r)})),n=Ra.lastIndex;return n<t.length&&(s=t.slice(n),a[i]?a[i]+=s:a[++i]=s),a.length<2?l[0]?Bg(l[0].x):zg(t):(t=l.length,function(c){for(var d=0,f;d<t;++d)a[(f=l[d]).i]=f.x(c);return a.join("")})}function ro(e,t){var n=typeof t,o;return t==null||n==="boolean"?Bs(t):(n==="number"?vt:n==="string"?(o=Wt(t))?(t=o,ir):Va:t instanceof Wt?ir:t instanceof Date?Rg:$g(t)?Pg:Array.isArray(t)?Lg:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?Hg:vt)(e,t)}var yu=180/Math.PI,za={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function Su(e,t,n,o,r,s){var i,a,l;return(i=Math.sqrt(e*e+t*t))&&(e/=i,t/=i),(l=e*n+t*o)&&(n-=e*l,o-=t*l),(a=Math.sqrt(n*n+o*o))&&(n/=a,o/=a,l/=a),e*o<t*n&&(e=-e,t=-t,l=-l,i=-i),{translateX:r,translateY:s,rotate:Math.atan2(t,e)*yu,skewX:Math.atan(l)*yu,scaleX:i,scaleY:a}}var zs;function Vg(e){let t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?za:Su(t.a,t.b,t.c,t.d,t.e,t.f)}function Kg(e){return e==null||(zs||(zs=document.createElementNS("http://www.w3.org/2000/svg","g")),zs.setAttribute("transform",e),!(e=zs.transform.baseVal.consolidate()))?za:(e=e.matrix,Su(e.a,e.b,e.c,e.d,e.e,e.f))}function Nu(e,t,n,o){function r(c){return c.length?c.pop()+" ":""}function s(c,d,f,u,m,y){if(c!==f||d!==u){var g=m.push("translate(",null,t,null,n);y.push({i:g-4,x:vt(c,f)},{i:g-2,x:vt(d,u)})}else(f||u)&&m.push("translate("+f+t+u+n)}function i(c,d,f,u){c!==d?(c-d>180?d+=360:d-c>180&&(c+=360),u.push({i:f.push(r(f)+"rotate(",null,o)-2,x:vt(c,d)})):d&&f.push(r(f)+"rotate("+d+o)}function a(c,d,f,u){c!==d?u.push({i:f.push(r(f)+"skewX(",null,o)-2,x:vt(c,d)}):d&&f.push(r(f)+"skewX("+d+o)}function l(c,d,f,u,m,y){if(c!==f||d!==u){var g=m.push(r(m)+"scale(",null,",",null,")");y.push({i:g-4,x:vt(c,f)},{i:g-2,x:vt(d,u)})}else(f!==1||u!==1)&&m.push(r(m)+"scale("+f+","+u+")")}return function(c,d){var f=[],u=[];return c=e(c),d=e(d),s(c.translateX,c.translateY,d.translateX,d.translateY,f,u),i(c.rotate,d.rotate,f,u),a(c.skewX,d.skewX,f,u),l(c.scaleX,c.scaleY,d.scaleX,d.scaleY,f,u),c=d=null,function(m){for(var y=-1,g=u.length,b;++y<g;)f[(b=u[y]).i]=b.x(m);return f.join("")}}}var _u=Nu(Vg,"px, ","px)","deg)"),Eu=Nu(Kg,", ",")",")"),Fg=1e-12;function bu(e){return((e=Math.exp(e))+1/e)/2}function qg(e){return((e=Math.exp(e))-1/e)/2}function Wg(e){return((e=Math.exp(2*e))-1)/(e+1)}var so=(function e(t,n,o){function r(s,i){var a=s[0],l=s[1],c=s[2],d=i[0],f=i[1],u=i[2],m=d-a,y=f-l,g=m*m+y*y,b,x;if(g<Fg)x=Math.log(u/c)/t,b=function(A){return[a+A*m,l+A*y,c*Math.exp(t*A*x)]};else{var S=Math.sqrt(g),w=(u*u-c*c+o*g)/(2*c*n*S),v=(u*u-c*c-o*g)/(2*u*n*S),_=Math.log(Math.sqrt(w*w+1)-w),N=Math.log(Math.sqrt(v*v+1)-v);x=(N-_)/t,b=function(A){var C=A*x,I=bu(_),W=c/(n*S)*(I*Wg(t*C+_)-qg(_));return[a+W*m,l+W*y,c*I/bu(t*C+_)]}}return b.duration=Math.abs(x)*1e3*t/Math.SQRT2,b}return r.rho=function(s){var i=Math.max(.001,+s),a=i*i,l=a*a;return e(i,a,l)},r})(Math.SQRT2,2,4);function Cu(e){return function(t,n){var o=e((t=$s(t)).h,(n=$s(n)).h),r=Ge(t.s,n.s),s=Ge(t.l,n.l),i=Ge(t.opacity,n.opacity);return function(a){return t.h=o(a),t.s=r(a),t.l=s(a),t.opacity=i(a),t+""}}}var M_=Cu(Ba),A_=Cu(Ge);function Mu(e){return function(t,n){var o=e((t=Ls(t)).h,(n=Ls(n)).h),r=Ge(t.c,n.c),s=Ge(t.l,n.l),i=Ge(t.opacity,n.opacity);return function(a){return t.h=o(a),t.c=r(a),t.l=s(a),t.opacity=i(a),t+""}}}var T_=Mu(Ba),I_=Mu(Ge);function Au(e){return(function t(n){n=+n;function o(r,s){var i=e((r=Hs(r)).h,(s=Hs(s)).h),a=Ge(r.s,s.s),l=Ge(r.l,s.l),c=Ge(r.opacity,s.opacity);return function(d){return r.h=i(d),r.s=a(d),r.l=l(Math.pow(d,n)),r.opacity=c(d),r+""}}return o.gamma=t,o})(1)}var D_=Au(Ba),O_=Au(Ge);var io=0,lr=0,ar=0,Iu=1e3,Vs,cr,Ks=0,Tn=0,qs=0,ur=typeof performance=="object"&&performance.now?performance:Date,Du=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function Ws(){return Tn||(Du(Yg),Tn=ur.now()+qs)}function Yg(){Tn=0}function Fs(){this._call=this._time=this._next=null}Fs.prototype=Fa.prototype={constructor:Fs,restart:function(e,t,n){if(typeof e!="function")throw new TypeError("callback is not a function");n=(n==null?Ws():+n)+(t==null?0:+t),!this._next&&cr!==this&&(cr?cr._next=this:Vs=this,cr=this),this._call=e,this._time=n,Ka()},stop:function(){this._call&&(this._call=null,this._time=1/0,Ka())}};function Fa(e,t,n){var o=new Fs;return o.restart(e,t,n),o}function Ug(){Ws(),++io;for(var e=Vs,t;e;)(t=Tn-e._time)>=0&&e._call.call(void 0,t),e=e._next;--io}function Tu(){Tn=(Ks=ur.now())+qs,io=lr=0;try{Ug()}finally{io=0,Xg(),Tn=0}}function jg(){var e=ur.now(),t=e-Ks;t>Iu&&(qs-=t,Ks=e)}function Xg(){for(var e,t=Vs,n,o=1/0;t;)t._call?(o>t._time&&(o=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:Vs=n);cr=e,Ka(o)}function Ka(e){if(!io){lr&&(lr=clearTimeout(lr));var t=e-Tn;t>24?(e<1/0&&(lr=setTimeout(Tu,Math.ceil(e-ur.now()-qs)+1)),ar&&(ar=clearInterval(ar))):(ar||(Ks=ur.now(),ar=setInterval(jg,Iu)),io=1,Du(Tu))}}function qa(e,t,n){var o=new Fs;return t=t==null?0:+t,o.restart(r=>{o.stop(),e(r+t)},t,n),o}function Pu(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var Wa=3,L_=(function e(t){t=+t;function n(o){return Math.pow(o,t)}return n.exponent=e,n})(Wa),R_=(function e(t){t=+t;function n(o){return 1-Math.pow(1-o,t)}return n.exponent=e,n})(Wa),H_=(function e(t){t=+t;function n(o){return((o*=2)<=1?Math.pow(o,t):2-Math.pow(2-o,t))/2}return n.exponent=e,n})(Wa),Gg=Math.PI,z_=Gg/2;function Ys(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var Ou=4/11,B_=6/11,V_=8/11,K_=3/4,F_=9/11,q_=10/11,W_=15/16,Y_=21/22,U_=63/64,j_=1/Ou/Ou;var Ya=1.70158,X_=(function e(t){t=+t;function n(o){return(o=+o)*o*(t*(o-1)+o)}return n.overshoot=e,n})(Ya),G_=(function e(t){t=+t;function n(o){return--o*o*((o+1)*t+o)+1}return n.overshoot=e,n})(Ya),Z_=(function e(t){t=+t;function n(o){return((o*=2)<1?o*o*((t+1)*o-t):(o-=2)*o*((t+1)*o+t)+2)/2}return n.overshoot=e,n})(Ya),ao=2*Math.PI,Ua=1,ja=.3,Q_=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=ao);function r(s){return t*Ys(- --s)*Math.sin((o-s)/n)}return r.amplitude=function(s){return e(s,n*ao)},r.period=function(s){return e(t,s)},r})(Ua,ja),J_=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=ao);function r(s){return 1-t*Ys(s=+s)*Math.sin((s+o)/n)}return r.amplitude=function(s){return e(s,n*ao)},r.period=function(s){return e(t,s)},r})(Ua,ja),eE=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=ao);function r(s){return((s=s*2-1)<0?t*Ys(-s)*Math.sin((o-s)/n):2-t*Ys(s)*Math.sin((o+s)/n))/2}return r.amplitude=function(s){return e(s,n*ao)},r.period=function(s){return e(t,s)},r})(Ua,ja);var Zg=Sn("start","end","cancel","interrupt"),Qg=[],Ru=0,$u=1,Xa=2,Us=3,Lu=4,Ga=5,js=6;function Xs(e,t,n,o,r,s){var i=e.__transition;if(!i)e.__transition={};else if(n in i)return;Jg(e,n,{name:t,index:o,group:r,on:Zg,tween:Qg,time:s.time,delay:s.delay,duration:s.duration,ease:s.ease,timer:null,state:Ru})}function Za(e,t){var n=kt(e,t);if(n.state>Ru)throw new Error("too late; already scheduled");return n}function Rt(e,t){var n=kt(e,t);if(n.state>Us)throw new Error("too late; already running");return n}function kt(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw new Error("transition not found");return n}function Jg(e,t,n){var o=e.__transition,r;o[t]=n,n.timer=Fa(s,0,n.time);function s(c){n.state=$u,n.timer.restart(i,n.delay,n.time),n.delay<=c&&i(c-n.delay)}function i(c){var d,f,u,m;if(n.state!==$u)return l();for(d in o)if(m=o[d],m.name===n.name){if(m.state===Us)return qa(i);m.state===Lu?(m.state=js,m.timer.stop(),m.on.call("interrupt",e,e.__data__,m.index,m.group),delete o[d]):+d<t&&(m.state=js,m.timer.stop(),m.on.call("cancel",e,e.__data__,m.index,m.group),delete o[d])}if(qa(function(){n.state===Us&&(n.state=Lu,n.timer.restart(a,n.delay,n.time),a(c))}),n.state=Xa,n.on.call("start",e,e.__data__,n.index,n.group),n.state===Xa){for(n.state=Us,r=new Array(u=n.tween.length),d=0,f=-1;d<u;++d)(m=n.tween[d].value.call(e,e.__data__,n.index,n.group))&&(r[++f]=m);r.length=f+1}}function a(c){for(var d=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=Ga,1),f=-1,u=r.length;++f<u;)r[f].call(e,d);n.state===Ga&&(n.on.call("end",e,e.__data__,n.index,n.group),l())}function l(){n.state=js,n.timer.stop(),delete o[t];for(var c in o)return;delete e.__transition}}function dr(e,t){var n=e.__transition,o,r,s=!0,i;if(n){t=t==null?null:t+"";for(i in n){if((o=n[i]).name!==t){s=!1;continue}r=o.state>Xa&&o.state<Ga,o.state=js,o.timer.stop(),o.on.call(r?"interrupt":"cancel",e,e.__data__,o.index,o.group),delete n[i]}s&&delete e.__transition}}function ew(e){return this.each(function(){dr(this,e)})}function tw(e,t){var n,o;return function(){var r=Rt(this,e),s=r.tween;if(s!==n){o=n=s;for(var i=0,a=o.length;i<a;++i)if(o[i].name===t){o=o.slice(),o.splice(i,1);break}}r.tween=o}}function nw(e,t,n){var o,r;if(typeof n!="function")throw new Error;return function(){var s=Rt(this,e),i=s.tween;if(i!==o){r=(o=i).slice();for(var a={name:t,value:n},l=0,c=r.length;l<c;++l)if(r[l].name===t){r[l]=a;break}l===c&&r.push(a)}s.tween=r}}function ow(e,t){var n=this._id;if(e+="",arguments.length<2){for(var o=kt(this.node(),n).tween,r=0,s=o.length,i;r<s;++r)if((i=o[r]).name===e)return i.value;return null}return this.each((t==null?tw:nw)(n,e,t))}function Qa(e,t,n){var o=e._id;return e.each(function(){var r=Rt(this,o);(r.value||(r.value={}))[t]=n.apply(this,arguments)}),function(r){return kt(r,o).value[t]}}function Hu(e,t){var n;return(typeof t=="number"?vt:t instanceof Wt?ir:(n=Wt(t))?(t=n,ir):Va)(e,t)}function rw(e){return function(){this.removeAttribute(e)}}function sw(e){return function(){this.removeAttributeNS(e.space,e.local)}}function iw(e,t,n){var o,r=n+"",s;return function(){var i=this.getAttribute(e);return i===r?null:i===o?s:s=t(o=i,n)}}function aw(e,t,n){var o,r=n+"",s;return function(){var i=this.getAttributeNS(e.space,e.local);return i===r?null:i===o?s:s=t(o=i,n)}}function lw(e,t,n){var o,r,s;return function(){var i,a=n(this),l;return a==null?void this.removeAttribute(e):(i=this.getAttribute(e),l=a+"",i===l?null:i===o&&l===r?s:(r=l,s=t(o=i,a)))}}function cw(e,t,n){var o,r,s;return function(){var i,a=n(this),l;return a==null?void this.removeAttributeNS(e.space,e.local):(i=this.getAttributeNS(e.space,e.local),l=a+"",i===l?null:i===o&&l===r?s:(r=l,s=t(o=i,a)))}}function uw(e,t){var n=er(e),o=n==="transform"?Eu:Hu;return this.attrTween(e,typeof t=="function"?(n.local?cw:lw)(n,o,Qa(this,"attr."+e,t)):t==null?(n.local?sw:rw)(n):(n.local?aw:iw)(n,o,t))}function dw(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function fw(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function pw(e,t){var n,o;function r(){var s=t.apply(this,arguments);return s!==o&&(n=(o=s)&&fw(e,s)),n}return r._value=t,r}function hw(e,t){var n,o;function r(){var s=t.apply(this,arguments);return s!==o&&(n=(o=s)&&dw(e,s)),n}return r._value=t,r}function mw(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!="function")throw new Error;var o=er(e);return this.tween(n,(o.local?pw:hw)(o,t))}function gw(e,t){return function(){Za(this,e).delay=+t.apply(this,arguments)}}function ww(e,t){return t=+t,function(){Za(this,e).delay=t}}function yw(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?gw:ww)(t,e)):kt(this.node(),t).delay}function bw(e,t){return function(){Rt(this,e).duration=+t.apply(this,arguments)}}function xw(e,t){return t=+t,function(){Rt(this,e).duration=t}}function vw(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?bw:xw)(t,e)):kt(this.node(),t).duration}function kw(e,t){if(typeof t!="function")throw new Error;return function(){Rt(this,e).ease=t}}function Sw(e){var t=this._id;return arguments.length?this.each(kw(t,e)):kt(this.node(),t).ease}function Nw(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!="function")throw new Error;Rt(this,e).ease=n}}function _w(e){if(typeof e!="function")throw new Error;return this.each(Nw(this._id,e))}function Ew(e){typeof e!="function"&&(e=ka(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var s=t[r],i=s.length,a=o[r]=[],l,c=0;c<i;++c)(l=s[c])&&e.call(l,l.__data__,c,s)&&a.push(l);return new Ut(o,this._parents,this._name,this._id)}function Cw(e){if(e._id!==this._id)throw new Error;for(var t=this._groups,n=e._groups,o=t.length,r=n.length,s=Math.min(o,r),i=new Array(o),a=0;a<s;++a)for(var l=t[a],c=n[a],d=l.length,f=i[a]=new Array(d),u,m=0;m<d;++m)(u=l[m]||c[m])&&(f[m]=u);for(;a<o;++a)i[a]=t[a];return new Ut(i,this._parents,this._name,this._id)}function Mw(e){return(e+"").trim().split(/^|\s+/).every(function(t){var n=t.indexOf(".");return n>=0&&(t=t.slice(0,n)),!t||t==="start"})}function Aw(e,t,n){var o,r,s=Mw(t)?Za:Rt;return function(){var i=s(this,e),a=i.on;a!==o&&(r=(o=a).copy()).on(t,n),i.on=r}}function Tw(e,t){var n=this._id;return arguments.length<2?kt(this.node(),n).on.on(e):this.each(Aw(n,e,t))}function Iw(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function Dw(){return this.on("end.remove",Iw(this._id))}function Ow(e){var t=this._name,n=this._id;typeof e!="function"&&(e=As(e));for(var o=this._groups,r=o.length,s=new Array(r),i=0;i<r;++i)for(var a=o[i],l=a.length,c=s[i]=new Array(l),d,f,u=0;u<l;++u)(d=a[u])&&(f=e.call(d,d.__data__,u,a))&&("__data__"in d&&(f.__data__=d.__data__),c[u]=f,Xs(c[u],t,n,u,c,kt(d,n)));return new Ut(s,this._parents,t,n)}function Pw(e){var t=this._name,n=this._id;typeof e!="function"&&(e=va(e));for(var o=this._groups,r=o.length,s=[],i=[],a=0;a<r;++a)for(var l=o[a],c=l.length,d,f=0;f<c;++f)if(d=l[f]){for(var u=e.call(d,d.__data__,f,l),m,y=kt(d,n),g=0,b=u.length;g<b;++g)(m=u[g])&&Xs(m,t,n,g,u,y);s.push(u),i.push(d)}return new Ut(s,i,t,n)}var $w=_n.prototype.constructor;function Lw(){return new $w(this._groups,this._parents)}function Rw(e,t){var n,o,r;return function(){var s=Nn(this,e),i=(this.style.removeProperty(e),Nn(this,e));return s===i?null:s===n&&i===o?r:r=t(n=s,o=i)}}function zu(e){return function(){this.style.removeProperty(e)}}function Hw(e,t,n){var o,r=n+"",s;return function(){var i=Nn(this,e);return i===r?null:i===o?s:s=t(o=i,n)}}function zw(e,t,n){var o,r,s;return function(){var i=Nn(this,e),a=n(this),l=a+"";return a==null&&(l=a=(this.style.removeProperty(e),Nn(this,e))),i===l?null:i===o&&l===r?s:(r=l,s=t(o=i,a))}}function Bw(e,t){var n,o,r,s="style."+t,i="end."+s,a;return function(){var l=Rt(this,e),c=l.on,d=l.value[s]==null?a||(a=zu(t)):void 0;(c!==n||r!==d)&&(o=(n=c).copy()).on(i,r=d),l.on=o}}function Vw(e,t,n){var o=(e+="")=="transform"?_u:Hu;return t==null?this.styleTween(e,Rw(e,o)).on("end.style."+e,zu(e)):typeof t=="function"?this.styleTween(e,zw(e,o,Qa(this,"style."+e,t))).each(Bw(this._id,e)):this.styleTween(e,Hw(e,o,t),n).on("end.style."+e,null)}function Kw(e,t,n){return function(o){this.style.setProperty(e,t.call(this,o),n)}}function Fw(e,t,n){var o,r;function s(){var i=t.apply(this,arguments);return i!==r&&(o=(r=i)&&Kw(e,i,n)),o}return s._value=t,s}function qw(e,t,n){var o="style."+(e+="");if(arguments.length<2)return(o=this.tween(o))&&o._value;if(t==null)return this.tween(o,null);if(typeof t!="function")throw new Error;return this.tween(o,Fw(e,t,n??""))}function Ww(e){return function(){this.textContent=e}}function Yw(e){return function(){var t=e(this);this.textContent=t??""}}function Uw(e){return this.tween("text",typeof e=="function"?Yw(Qa(this,"text",e)):Ww(e==null?"":e+""))}function jw(e){return function(t){this.textContent=e.call(this,t)}}function Xw(e){var t,n;function o(){var r=e.apply(this,arguments);return r!==n&&(t=(n=r)&&jw(r)),t}return o._value=e,o}function Gw(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;return this.tween(t,Xw(e))}function Zw(){for(var e=this._name,t=this._id,n=Bu(),o=this._groups,r=o.length,s=0;s<r;++s)for(var i=o[s],a=i.length,l,c=0;c<a;++c)if(l=i[c]){var d=kt(l,t);Xs(l,e,n,c,i,{time:d.time+d.delay+d.duration,delay:0,duration:d.duration,ease:d.ease})}return new Ut(o,this._parents,e,n)}function Qw(){var e,t,n=this,o=n._id,r=n.size();return new Promise(function(s,i){var a={value:i},l={value:function(){--r===0&&s()}};n.each(function(){var c=Rt(this,o),d=c.on;d!==e&&(t=(e=d).copy(),t._.cancel.push(a),t._.interrupt.push(a),t._.end.push(l)),c.on=t}),r===0&&s()})}var Jw=0;function Ut(e,t,n,o){this._groups=e,this._parents=t,this._name=n,this._id=o}function ey(e){return _n().transition(e)}function Bu(){return++Jw}var Yt=_n.prototype;Ut.prototype=ey.prototype={constructor:Ut,select:Ow,selectAll:Pw,selectChild:Yt.selectChild,selectChildren:Yt.selectChildren,filter:Ew,merge:Cw,selection:Lw,transition:Zw,call:Yt.call,nodes:Yt.nodes,node:Yt.node,size:Yt.size,empty:Yt.empty,each:Yt.each,on:Tw,attr:uw,attrTween:mw,style:Vw,styleTween:qw,text:Uw,textTween:Gw,remove:Dw,tween:ow,delay:yw,duration:vw,ease:Sw,easeVarying:_w,end:Qw,[Symbol.iterator]:Yt[Symbol.iterator]};var ty={time:null,delay:0,duration:250,ease:Pu};function ny(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw new Error(`transition ${t} not found`);return n}function oy(e){var t,n;e instanceof Ut?(t=e._id,e=e._name):(t=Bu(),(n=ty).time=Ws(),e=e==null?null:e+"");for(var o=this._groups,r=o.length,s=0;s<r;++s)for(var i=o[s],a=i.length,l,c=0;c<a;++c)(l=i[c])&&Xs(l,e,t,c,i,n||ny(l,t));return new Ut(o,this._parents,e,t)}_n.prototype.interrupt=ew;_n.prototype.transition=oy;var Gs=e=>()=>e;function ry(e,{sourceEvent:t,target:n,transform:o,dispatch:r}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},transform:{value:o,enumerable:!0,configurable:!0},_:{value:r}})}function jt(e,t,n){this.k=e,this.x=t,this.y=n}jt.prototype={constructor:jt,scale:function(e){return e===1?this:new jt(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new jt(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var pr=new jt(1,0,0);el.prototype=jt.prototype;function el(e){for(;!e.__zoom;)if(!(e=e.parentNode))return pr;return e.__zoom}function Ja(e){e.stopImmediatePropagation()}function fr(e){e.preventDefault(),e.stopImmediatePropagation()}function sy(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function iy(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function Vu(){return this.__zoom||pr}function ay(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function ly(){return navigator.maxTouchPoints||"ontouchstart"in this}function cy(e,t,n){var o=e.invertX(t[0][0])-n[0][0],r=e.invertX(t[1][0])-n[1][0],s=e.invertY(t[0][1])-n[0][1],i=e.invertY(t[1][1])-n[1][1];return e.translate(r>o?(o+r)/2:Math.min(0,o)||Math.max(0,r),i>s?(s+i)/2:Math.min(0,s)||Math.max(0,i))}function tl(){var e=sy,t=iy,n=cy,o=ay,r=ly,s=[0,1/0],i=[[-1/0,-1/0],[1/0,1/0]],a=250,l=so,c=Sn("start","zoom","end"),d,f,u,m=500,y=150,g=0,b=10;function x(k){k.property("__zoom",Vu).on("wheel.zoom",C,{passive:!1}).on("mousedown.zoom",I).on("dblclick.zoom",W).filter(r).on("touchstart.zoom",z).on("touchmove.zoom",V).on("touchend.zoom touchcancel.zoom",K).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}x.transform=function(k,T,M,D){var R=k.selection?k.selection():k;R.property("__zoom",Vu),k!==R?_(k,T,M,D):R.interrupt().each(function(){N(this,arguments).event(D).start().zoom(null,typeof T=="function"?T.apply(this,arguments):T).end()})},x.scaleBy=function(k,T,M,D){x.scaleTo(k,function(){var R=this.__zoom.k,P=typeof T=="function"?T.apply(this,arguments):T;return R*P},M,D)},x.scaleTo=function(k,T,M,D){x.transform(k,function(){var R=t.apply(this,arguments),P=this.__zoom,F=M==null?v(R):typeof M=="function"?M.apply(this,arguments):M,q=P.invert(F),j=typeof T=="function"?T.apply(this,arguments):T;return n(w(S(P,j),F,q),R,i)},M,D)},x.translateBy=function(k,T,M,D){x.transform(k,function(){return n(this.__zoom.translate(typeof T=="function"?T.apply(this,arguments):T,typeof M=="function"?M.apply(this,arguments):M),t.apply(this,arguments),i)},null,D)},x.translateTo=function(k,T,M,D,R){x.transform(k,function(){var P=t.apply(this,arguments),F=this.__zoom,q=D==null?v(P):typeof D=="function"?D.apply(this,arguments):D;return n(pr.translate(q[0],q[1]).scale(F.k).translate(typeof T=="function"?-T.apply(this,arguments):-T,typeof M=="function"?-M.apply(this,arguments):-M),P,i)},D,R)};function S(k,T){return T=Math.max(s[0],Math.min(s[1],T)),T===k.k?k:new jt(T,k.x,k.y)}function w(k,T,M){var D=T[0]-M[0]*k.k,R=T[1]-M[1]*k.k;return D===k.x&&R===k.y?k:new jt(k.k,D,R)}function v(k){return[(+k[0][0]+ +k[1][0])/2,(+k[0][1]+ +k[1][1])/2]}function _(k,T,M,D){k.on("start.zoom",function(){N(this,arguments).event(D).start()}).on("interrupt.zoom end.zoom",function(){N(this,arguments).event(D).end()}).tween("zoom",function(){var R=this,P=arguments,F=N(R,P).event(D),q=t.apply(R,P),j=M==null?v(q):typeof M=="function"?M.apply(R,P):M,te=Math.max(q[1][0]-q[0][0],q[1][1]-q[0][1]),G=R.__zoom,re=typeof T=="function"?T.apply(R,P):T,ae=l(G.invert(j).concat(te/G.k),re.invert(j).concat(te/re.k));return function(oe){if(oe===1)oe=re;else{var B=ae(oe),Z=te/B[2];oe=new jt(Z,j[0]-B[0]*Z,j[1]-B[1]*Z)}F.zoom(null,oe)}})}function N(k,T,M){return!M&&k.__zooming||new A(k,T)}function A(k,T){this.that=k,this.args=T,this.active=0,this.sourceEvent=null,this.extent=t.apply(k,T),this.taps=0}A.prototype={event:function(k){return k&&(this.sourceEvent=k),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(k,T){return this.mouse&&k!=="mouse"&&(this.mouse[1]=T.invert(this.mouse[0])),this.touch0&&k!=="touch"&&(this.touch0[1]=T.invert(this.touch0[0])),this.touch1&&k!=="touch"&&(this.touch1[1]=T.invert(this.touch1[0])),this.that.__zoom=T,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(k){var T=Fe(this.that).datum();c.call(k,this.that,new ry(k,{sourceEvent:this.sourceEvent,target:x,transform:this.that.__zoom,dispatch:c}),T)}};function C(k,...T){if(!e.apply(this,arguments))return;var M=N(this,T).event(k),D=this.__zoom,R=Math.max(s[0],Math.min(s[1],D.k*Math.pow(2,o.apply(this,arguments)))),P=Xe(k);if(M.wheel)(M.mouse[0][0]!==P[0]||M.mouse[0][1]!==P[1])&&(M.mouse[1]=D.invert(M.mouse[0]=P)),clearTimeout(M.wheel);else{if(D.k===R)return;M.mouse=[P,D.invert(P)],dr(this),M.start()}fr(k),M.wheel=setTimeout(F,y),M.zoom("mouse",n(w(S(D,R),M.mouse[0],M.mouse[1]),M.extent,i));function F(){M.wheel=null,M.end()}}function I(k,...T){if(u||!e.apply(this,arguments))return;var M=k.currentTarget,D=N(this,T,!0).event(k),R=Fe(k.view).on("mousemove.zoom",j,!0).on("mouseup.zoom",te,!0),P=Xe(k,M),F=k.clientX,q=k.clientY;Ea(k.view),Ja(k),D.mouse=[P,this.__zoom.invert(P)],dr(this),D.start();function j(G){if(fr(G),!D.moved){var re=G.clientX-F,ae=G.clientY-q;D.moved=re*re+ae*ae>g}D.event(G).zoom("mouse",n(w(D.that.__zoom,D.mouse[0]=Xe(G,M),D.mouse[1]),D.extent,i))}function te(G){R.on("mousemove.zoom mouseup.zoom",null),Ca(G.view,D.moved),fr(G),D.event(G).end()}}function W(k,...T){if(e.apply(this,arguments)){var M=this.__zoom,D=Xe(k.changedTouches?k.changedTouches[0]:k,this),R=M.invert(D),P=M.k*(k.shiftKey?.5:2),F=n(w(S(M,P),D,R),t.apply(this,T),i);fr(k),a>0?Fe(this).transition().duration(a).call(_,F,D,k):Fe(this).call(x.transform,F,D,k)}}function z(k,...T){if(e.apply(this,arguments)){var M=k.touches,D=M.length,R=N(this,T,k.changedTouches.length===D).event(k),P,F,q,j;for(Ja(k),F=0;F<D;++F)q=M[F],j=Xe(q,this),j=[j,this.__zoom.invert(j),q.identifier],R.touch0?!R.touch1&&R.touch0[2]!==j[2]&&(R.touch1=j,R.taps=0):(R.touch0=j,P=!0,R.taps=1+!!d);d&&(d=clearTimeout(d)),P&&(R.taps<2&&(f=j[0],d=setTimeout(function(){d=null},m)),dr(this),R.start())}}function V(k,...T){if(this.__zooming){var M=N(this,T).event(k),D=k.changedTouches,R=D.length,P,F,q,j;for(fr(k),P=0;P<R;++P)F=D[P],q=Xe(F,this),M.touch0&&M.touch0[2]===F.identifier?M.touch0[0]=q:M.touch1&&M.touch1[2]===F.identifier&&(M.touch1[0]=q);if(F=M.that.__zoom,M.touch1){var te=M.touch0[0],G=M.touch0[1],re=M.touch1[0],ae=M.touch1[1],oe=(oe=re[0]-te[0])*oe+(oe=re[1]-te[1])*oe,B=(B=ae[0]-G[0])*B+(B=ae[1]-G[1])*B;F=S(F,Math.sqrt(oe/B)),q=[(te[0]+re[0])/2,(te[1]+re[1])/2],j=[(G[0]+ae[0])/2,(G[1]+ae[1])/2]}else if(M.touch0)q=M.touch0[0],j=M.touch0[1];else return;M.zoom("touch",n(w(F,q,j),M.extent,i))}}function K(k,...T){if(this.__zooming){var M=N(this,T).event(k),D=k.changedTouches,R=D.length,P,F;for(Ja(k),u&&clearTimeout(u),u=setTimeout(function(){u=null},m),P=0;P<R;++P)F=D[P],M.touch0&&M.touch0[2]===F.identifier?delete M.touch0:M.touch1&&M.touch1[2]===F.identifier&&delete M.touch1;if(M.touch1&&!M.touch0&&(M.touch0=M.touch1,delete M.touch1),M.touch0)M.touch0[1]=this.__zoom.invert(M.touch0[0]);else if(M.end(),M.taps===2&&(F=Xe(F,this),Math.hypot(f[0]-F[0],f[1]-F[1])<b)){var q=Fe(this).on("dblclick.zoom");q&&q.apply(this,arguments)}}}return x.wheelDelta=function(k){return arguments.length?(o=typeof k=="function"?k:Gs(+k),x):o},x.filter=function(k){return arguments.length?(e=typeof k=="function"?k:Gs(!!k),x):e},x.touchable=function(k){return arguments.length?(r=typeof k=="function"?k:Gs(!!k),x):r},x.extent=function(k){return arguments.length?(t=typeof k=="function"?k:Gs([[+k[0][0],+k[0][1]],[+k[1][0],+k[1][1]]]),x):t},x.scaleExtent=function(k){return arguments.length?(s[0]=+k[0],s[1]=+k[1],x):[s[0],s[1]]},x.translateExtent=function(k){return arguments.length?(i[0][0]=+k[0][0],i[1][0]=+k[1][0],i[0][1]=+k[0][1],i[1][1]=+k[1][1],x):[[i[0][0],i[0][1]],[i[1][0],i[1][1]]]},x.constrain=function(k){return arguments.length?(n=k,x):n},x.duration=function(k){return arguments.length?(a=+k,x):a},x.interpolate=function(k){return arguments.length?(l=k,x):l},x.on=function(){var k=c.on.apply(c,arguments);return k===c?x:k},x.clickDistance=function(k){return arguments.length?(g=(k=+k)*k,x):Math.sqrt(g)},x.tapDistance=function(k){return arguments.length?(b=+k,x):b},x}var tt={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:t,sourceHandle:n,targetHandle:o})=>`Couldn't create edge for ${e} handle id: "${e==="source"?n:o}", edge id: ${t}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},fo=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],il=["Enter"," ","Escape"],al={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:t,y:n})=>`Moved selected node ${e}. New position, x: ${t}, y: ${n}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},un;(function(e){e.Strict="strict",e.Loose="loose"})(un||(un={}));var Xt;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(Xt||(Xt={}));var In;(function(e){e.Partial="partial",e.Full="full"})(In||(In={}));var ll={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},Ht;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(Ht||(Ht={}));var co;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(co||(co={}));var ee;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(ee||(ee={}));var Ku={[ee.Left]:ee.Right,[ee.Right]:ee.Left,[ee.Top]:ee.Bottom,[ee.Bottom]:ee.Top},cl=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,td=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),ul=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var mr=(e,t=[0,0])=>{let{width:n,height:o}=lt(e),r=e.origin??t,s=n*r[0],i=o*r[1];return{x:e.position.x-s,y:e.position.y-i}},dl=(e,t={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let n=!1,o=e.reduce((r,s)=>{let i=typeof s=="string",a=!t.nodeLookup&&!i?s:void 0;return t.nodeLookup&&(a=i?t.nodeLookup.get(s):ul(s)?s:t.nodeLookup.get(s.id)),a?(n=!0,ni(r,Js(a,t.nodeOrigin))):r},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return n?oi(o):{x:0,y:0,width:0,height:0}},po=(e,t={})=>{let n={x:1/0,y:1/0,x2:-1/0,y2:-1/0},o=!1;return e.forEach(r=>{(t.filter===void 0||t.filter(r))&&(n=ni(n,Js(r)),o=!0)}),o?oi(n):{x:0,y:0,width:0,height:0}},ei=(e,t,[n,o,r]=[0,0,1],s=!1,i=!1)=>{let a=(t.x-n)/r,l=(t.y-o)/r,c=t.width/r,d=t.height/r,f=[];for(let u of e.values()){let{measured:m,selectable:y=!0,hidden:g=!1}=u;if(i&&!y||g)continue;let b=m.width??u.width??u.initialWidth??0,x=m.height??u.height??u.initialHeight??0,{x:S,y:w}=u.internals.positionAbsolute,v=id(a,l,c,d,S,w,b,x),_=b*x,N=s&&v>0;(!u.internals.handleBounds||N||v>=_||u.dragging)&&f.push(u)}return f},nd=(e,t)=>{let n=new Set;return e.forEach(o=>{n.add(o.id)}),t.filter(o=>n.has(o.source)||n.has(o.target))};function uy(e,t){let n=new Map,o=t?.nodes?new Set(t.nodes.map(r=>r.id)):null;return e.forEach(r=>{let s;if(t?.includeHiddenNodes){let{width:i,height:a}=lt(r);s=i>0&&a>0}else s=!!(r.measured.width&&r.measured.height&&!r.hidden);s&&(!o||o.has(r.id))&&n.set(r.id,r)}),n}async function od({nodes:e,width:t,height:n,panZoom:o,minZoom:r,maxZoom:s},i){if(e.size===0)return!0;let a=uy(e,i),l=po(a),c=wr(l,t,n,i?.minZoom??r,i?.maxZoom??s,i?.padding??.1);return await o.setViewport(c,{duration:i?.duration,ease:i?.ease,interpolate:i?.interpolate}),!0}function fl({nodeId:e,nextPosition:t,nodeLookup:n,nodeOrigin:o=[0,0],nodeExtent:r,onError:s}){let i=n.get(e),a=i.parentId?n.get(i.parentId):void 0,{x:l,y:c}=a?a.internals.positionAbsolute:{x:0,y:0},d=i.origin??o,f=i.extent||r;if(i.extent==="parent"&&!i.expandParent)if(!a)s?.("005",tt.error005());else{let{width:m,height:y}=lt(a);m&&y&&(f=[[l,c],[l+m,c+y]])}else a&&Pn(i.extent)&&(f=[[i.extent[0][0]+l,i.extent[0][1]+c],[i.extent[1][0]+l,i.extent[1][1]+c]]);let u=Pn(f)?Dn(t,f,i.measured):t;return(i.measured.width===void 0||i.measured.height===void 0)&&s?.("015",tt.error015()),{position:{x:u.x-l+(i.measured.width??0)*d[0],y:u.y-c+(i.measured.height??0)*d[1]},positionAbsolute:u}}async function rd({nodesToRemove:e=[],edgesToRemove:t=[],nodes:n,edges:o,onBeforeDelete:r}){let s=new Set(e.map(u=>u.id)),i=[];for(let u of n){if(u.deletable===!1)continue;let m=s.has(u.id),y=!m&&u.parentId&&i.find(g=>g.id===u.parentId);(m||y)&&i.push(u)}let a=new Set(t.map(u=>u.id)),l=o.filter(u=>u.deletable!==!1),d=nd(i,l);for(let u of l)a.has(u.id)&&!d.find(y=>y.id===u.id)&&d.push(u);if(!r)return{edges:d,nodes:i};let f=await r({nodes:i,edges:d});return typeof f=="boolean"?f?{edges:d,nodes:i}:{edges:[],nodes:[]}:f}var uo=(e,t=0,n=1)=>Math.min(Math.max(e,t),n),Dn=(e={x:0,y:0},t,n)=>({x:uo(e.x,t[0][0],t[1][0]-(n?.width??0)),y:uo(e.y,t[0][1],t[1][1]-(n?.height??0))});function sd(e,t,n){let{width:o,height:r}=lt(n),{x:s,y:i}=n.internals.positionAbsolute;return Dn(e,[[s,i],[s+o,i+r]],t)}var Fu=(e,t,n)=>e<t?uo(Math.abs(e-t),1,t)/t:e>n?-uo(Math.abs(e-n),1,t)/t:0,ti=(e,t,n=15,o=40)=>{let r=Fu(e.x,o,t.width-o)*n,s=Fu(e.y,o,t.height-o)*n;return[r,s]},ni=(e,t)=>({x:Math.min(e.x,t.x),y:Math.min(e.y,t.y),x2:Math.max(e.x2,t.x2),y2:Math.max(e.y2,t.y2)}),sl=({x:e,y:t,width:n,height:o})=>({x:e,y:t,x2:e+n,y2:t+o}),oi=({x:e,y:t,x2:n,y2:o})=>({x:e,y:t,width:n-e,height:o-t}),ho=(e,t=[0,0])=>{let{x:n,y:o}=ul(e)?e.internals.positionAbsolute:mr(e,t);return{x:n,y:o,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},Js=(e,t=[0,0])=>{let{x:n,y:o}=ul(e)?e.internals.positionAbsolute:mr(e,t);return{x:n,y:o,x2:n+(e.measured?.width??e.width??e.initialWidth??0),y2:o+(e.measured?.height??e.height??e.initialHeight??0)}},pl=(e,t)=>oi(ni(sl(e),sl(t))),id=(e,t,n,o,r,s,i,a)=>{let l=Math.max(0,Math.min(e+n,r+i)-Math.max(e,r)),c=Math.max(0,Math.min(t+o,s+a)-Math.max(t,s));return Math.ceil(l*c)},gr=(e,t)=>id(e.x,e.y,e.width,e.height,t.x,t.y,t.width,t.height),hl=e=>it(e.width)&&it(e.height)&&it(e.x)&&it(e.y),it=e=>!isNaN(e)&&isFinite(e),ml=(e,t)=>(n,o)=>{},mo=(e,t=[1,1])=>({x:t[0]*Math.round(e.x/t[0]),y:t[1]*Math.round(e.y/t[1])}),go=({x:e,y:t},[n,o,r],s=!1,i=[1,1])=>{let a={x:(e-n)/r,y:(t-o)/r};return s?mo(a,i):a},On=({x:e,y:t},[n,o,r])=>({x:e*r+n,y:t*r+o});function lo(e,t){if(typeof e=="number")return Math.floor((t-t/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(n)}if(typeof e=="string"&&e.endsWith("%")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(t*n*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function dy(e,t,n){if(typeof e=="string"||typeof e=="number"){let o=lo(e,n),r=lo(e,t);return{top:o,right:r,bottom:o,left:r,x:r*2,y:o*2}}if(typeof e=="object"){let o=lo(e.top??e.y??0,n),r=lo(e.bottom??e.y??0,n),s=lo(e.left??e.x??0,t),i=lo(e.right??e.x??0,t);return{top:o,right:i,bottom:r,left:s,x:s+i,y:o+r}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function fy(e,t,n,o,r,s){let{x:i,y:a}=On(e,[t,n,o]),{x:l,y:c}=On({x:e.x+e.width,y:e.y+e.height},[t,n,o]),d=r-l,f=s-c;return{left:Math.floor(i),top:Math.floor(a),right:Math.floor(d),bottom:Math.floor(f)}}var wr=(e,t,n,o,r,s)=>{let i=dy(s,t,n),a=(t-i.x)/e.width,l=(n-i.y)/e.height,c=Math.min(a,l),d=uo(c,o,r),f=e.x+e.width/2,u=e.y+e.height/2,m=t/2-f*d,y=n/2-u*d,g=fy(e,m,y,d,t,n),b={left:Math.min(g.left-i.left,0),top:Math.min(g.top-i.top,0),right:Math.min(g.right-i.right,0),bottom:Math.min(g.bottom-i.bottom,0)};return{x:m-b.left+b.right,y:y-b.top+b.bottom,zoom:d}},wo=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function Pn(e){return e!=null&&e!=="parent"}function lt(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function gl(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function wl(e,t={width:0,height:0},n,o,r){let s={...e},i=o.get(n);if(i){let a=i.origin||r;s.x+=i.internals.positionAbsolute.x-(t.width??0)*a[0],s.y+=i.internals.positionAbsolute.y-(t.height??0)*a[1]}return s}function yl(e,t){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}function ad(){let e,t;return{promise:new Promise((o,r)=>{e=o,t=r}),resolve:e,reject:t}}function ld(e){return{...al,...e||{}}}function bl(e){return e===null?null:e?"valid":"invalid"}function hr(e,{snapGrid:t=[0,0],snapToGrid:n=!1,transform:o,containerBounds:r}){let{x:s,y:i}=at(e),a=go({x:s-(r?.left??0),y:i-(r?.top??0)},o),{x:l,y:c}=n?mo(a,t):a;return{xSnapped:l,ySnapped:c,...a}}var ri=e=>({width:e.offsetWidth,height:e.offsetHeight}),xl=e=>e?.getRootNode?.()||window?.document,py=["INPUT","SELECT","TEXTAREA"];function vl(e){let t=e.composedPath?.()?.[0]||e.target;return t?.nodeType!==1?!1:py.includes(t.nodeName)||t.hasAttribute("contenteditable")||!!t.closest(".nokey")}var kl=e=>"clientX"in e,at=(e,t)=>{let n=kl(e),o=n?e.clientX:e.touches?.[0].clientX,r=n?e.clientY:e.touches?.[0].clientY;return{x:o-(t?.left??0),y:r-(t?.top??0)}},qu=(e,t,n,o,r)=>{let s=t.querySelectorAll(`.${e}`);return!s||!s.length?null:Array.from(s).map(i=>{let a=i.getBoundingClientRect();return{id:i.getAttribute("data-handleid"),type:e,nodeId:r,position:i.getAttribute("data-handlepos"),x:(a.left-n.left)/o,y:(a.top-n.top)/o,...ri(i)}})};function si({sourceX:e,sourceY:t,targetX:n,targetY:o,sourceControlX:r,sourceControlY:s,targetControlX:i,targetControlY:a}){let l=e*.125+r*.375+i*.375+n*.125,c=t*.125+s*.375+a*.375+o*.125,d=Math.abs(l-e),f=Math.abs(c-t);return[l,c,d,f]}function Zs(e,t){return e>=0?.5*e:t*25*Math.sqrt(-e)}function Wu({pos:e,x1:t,y1:n,x2:o,y2:r,c:s}){switch(e){case ee.Left:return[t-Zs(t-o,s),n];case ee.Right:return[t+Zs(o-t,s),n];case ee.Top:return[t,n-Zs(n-r,s)];case ee.Bottom:return[t,n+Zs(r-n,s)]}}function ii({sourceX:e,sourceY:t,sourcePosition:n=ee.Bottom,targetX:o,targetY:r,targetPosition:s=ee.Top,curvature:i=.25}){let[a,l]=Wu({pos:n,x1:e,y1:t,x2:o,y2:r,c:i}),[c,d]=Wu({pos:s,x1:o,y1:r,x2:e,y2:t,c:i}),[f,u,m,y]=si({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:a,sourceControlY:l,targetControlX:c,targetControlY:d});return[`M${e},${t} C${a},${l} ${c},${d} ${o},${r}`,f,u,m,y]}function Sl({sourceX:e,sourceY:t,targetX:n,targetY:o}){let r=Math.abs(n-e)/2,s=n<e?n+r:n-r,i=Math.abs(o-t)/2,a=o<t?o+i:o-i;return[s,a,r,i]}function cd({sourceNode:e,targetNode:t,selected:n=!1,zIndex:o=0,elevateOnSelect:r=!1,zIndexMode:s="basic"}){if(s==="manual")return o;let i=r&&n?o+1e3:o,a=Math.max(e.parentId||r&&e.selected?e.internals.z:0,t.parentId||r&&t.selected?t.internals.z:0);return i+a}function ud({sourceNode:e,targetNode:t,width:n,height:o,transform:r}){let s=ni(Js(e),Js(t));s.x===s.x2&&(s.x2+=1),s.y===s.y2&&(s.y2+=1);let i={x:-r[0]/r[2],y:-r[1]/r[2],width:n/r[2],height:o/r[2]};return gr(i,oi(s))>0}var hy=({source:e,sourceHandle:t,target:n,targetHandle:o})=>`xy-edge__${e}${t||""}-${n}${o||""}`,my=(e,t)=>t.some(n=>n.source===e.source&&n.target===e.target&&(n.sourceHandle===e.sourceHandle||!n.sourceHandle&&!e.sourceHandle)&&(n.targetHandle===e.targetHandle||!n.targetHandle&&!e.targetHandle)),dd=(e,t,n={})=>{if(!e.source||!e.target)return n.onError?.("006",tt.error006()),t;let o=n.getEdgeId||hy,r;return cl(e)?r={...e}:r={...e,id:o(e)},my(r,t)?t:(r.sourceHandle===null&&delete r.sourceHandle,r.targetHandle===null&&delete r.targetHandle,t.concat(r))};function ai({sourceX:e,sourceY:t,targetX:n,targetY:o}){let[r,s,i,a]=Sl({sourceX:e,sourceY:t,targetX:n,targetY:o});return[`M ${e},${t}L ${n},${o}`,r,s,i,a]}var Yu={[ee.Left]:{x:-1,y:0},[ee.Right]:{x:1,y:0},[ee.Top]:{x:0,y:-1},[ee.Bottom]:{x:0,y:1}},gy=({source:e,sourcePosition:t=ee.Bottom,target:n})=>t===ee.Left||t===ee.Right?e.x<n.x?{x:1,y:0}:{x:-1,y:0}:e.y<n.y?{x:0,y:1}:{x:0,y:-1},Uu=(e,t)=>Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2)),wy=(e,t,n)=>e.x===t.x&&t.x===n.x&&(t.y-e.y)*(n.y-t.y)>=0||e.y===t.y&&t.y===n.y&&(t.x-e.x)*(n.x-t.x)>=0;function yy({source:e,sourcePosition:t=ee.Bottom,target:n,targetPosition:o=ee.Top,center:r,offset:s,stepPosition:i}){let a=Yu[t],l=Yu[o],c={x:e.x+a.x*s,y:e.y+a.y*s},d={x:n.x+l.x*s,y:n.y+l.y*s},f=gy({source:c,sourcePosition:t,target:d}),u=f.x!==0?"x":"y",m=f[u],y=[],g,b,x={x:0,y:0},S={x:0,y:0},[,,w,v]=Sl({sourceX:e.x,sourceY:e.y,targetX:n.x,targetY:n.y});if(a[u]*l[u]===-1){u==="x"?(g=r.x??c.x+(d.x-c.x)*i,b=r.y??(c.y+d.y)/2):(g=r.x??(c.x+d.x)/2,b=r.y??c.y+(d.y-c.y)*i);let C=[{x:g,y:c.y},{x:g,y:d.y}],I=[{x:c.x,y:b},{x:d.x,y:b}];a[u]===m?y=u==="x"?C:I:y=u==="x"?I:C}else{let C=[{x:c.x,y:d.y}],I=[{x:d.x,y:c.y}];if(u==="x"?y=a.x===m?I:C:y=a.y===m?C:I,t===o){let k=Math.abs(e[u]-n[u]);if(k<=s){let T=Math.min(s-1,s-k);a[u]===m?x[u]=(c[u]>e[u]?-1:1)*T:S[u]=(d[u]>n[u]?-1:1)*T}}if(t!==o){let k=u==="x"?"y":"x",T=a[u]===l[k],M=c[k]>d[k],D=c[k]<d[k];(a[u]===1&&(!T&&M||T&&D)||a[u]!==1&&(!T&&D||T&&M))&&(y=u==="x"?C:I)}let W={x:c.x+x.x,y:c.y+x.y},z={x:d.x+S.x,y:d.y+S.y},V=Math.max(Math.abs(W.x-y[0].x),Math.abs(z.x-y[0].x)),K=Math.max(Math.abs(W.y-y[0].y),Math.abs(z.y-y[0].y));V>=K?(g=(W.x+z.x)/2,b=y[0].y):(g=y[0].x,b=(W.y+z.y)/2)}let _={x:c.x+x.x,y:c.y+x.y},N={x:d.x+S.x,y:d.y+S.y},A=[];for(let C of[e,_,...y,N,n]){let[I,W]=A.slice(-2);W&&wy(I,W,C)&&A.pop(),A.push(C)}return[A,g,b,w,v]}function by(e,t,n,o){let r=Math.min(Uu(e,t)/2,Uu(t,n)/2,o),{x:s,y:i}=t;if(e.x===s&&s===n.x||e.y===i&&i===n.y)return`L${s} ${i}`;if(e.y===i){let c=e.x<n.x?-1:1,d=e.y<n.y?1:-1;return`L ${s+r*c},${i}Q ${s},${i} ${s},${i+r*d}`}let a=e.x<n.x?1:-1,l=e.y<n.y?-1:1;return`L ${s},${i+r*l}Q ${s},${i} ${s+r*a},${i}`}function yr({sourceX:e,sourceY:t,sourcePosition:n=ee.Bottom,targetX:o,targetY:r,targetPosition:s=ee.Top,borderRadius:i=5,centerX:a,centerY:l,offset:c=20,stepPosition:d=.5}){let[f,u,m,y,g]=yy({source:{x:e,y:t},sourcePosition:n,target:{x:o,y:r},targetPosition:s,center:{x:a,y:l},offset:c,stepPosition:d}),b=`M${f[0].x} ${f[0].y}`;for(let x=1;x<f.length-1;x++)b+=by(f[x-1],f[x],f[x+1],i);return b+=`L${f[f.length-1].x} ${f[f.length-1].y}`,[b,u,m,y,g]}function ju(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function fd(e){let{sourceNode:t,targetNode:n}=e;if(!ju(t)||!ju(n))return null;let o=t.internals.handleBounds||Xu(t.handles),r=n.internals.handleBounds||Xu(n.handles),s=Gu(o?.source??[],e.sourceHandle),i=Gu(e.connectionMode===un.Strict?r?.target??[]:(r?.target??[]).concat(r?.source??[]),e.targetHandle);if(!s||!i)return e.onError?.("008",tt.error008(s?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let a=s?.position||ee.Bottom,l=i?.position||ee.Top,c=dn(t,s,a),d=dn(n,i,l);return{sourceX:c.x,sourceY:c.y,targetX:d.x,targetY:d.y,sourcePosition:a,targetPosition:l}}function Xu(e){if(!e)return null;let t=[],n=[];for(let o of e)o.width=o.width??1,o.height=o.height??1,o.type==="source"?t.push(o):o.type==="target"&&n.push(o);return{source:t,target:n}}function dn(e,t,n=ee.Left,o=!1){let r=(t?.x??0)+e.internals.positionAbsolute.x,s=(t?.y??0)+e.internals.positionAbsolute.y,{width:i,height:a}=t??lt(e);if(o)return{x:r+i/2,y:s+a/2};switch(t?.position??n){case ee.Top:return{x:r+i/2,y:s};case ee.Right:return{x:r+i,y:s+a/2};case ee.Bottom:return{x:r+i/2,y:s+a};case ee.Left:return{x:r,y:s+a/2}}}function Gu(e,t){return e&&(t?e.find(n=>n.id===t):e[0])||null}function li(e,t){return e?typeof e=="string"?e:`${t?`${t}__`:""}${Object.keys(e).sort().map(o=>`${o}=${e[o]}`).join("&")}`:""}function pd(e,{id:t,defaultColor:n,defaultMarkerStart:o,defaultMarkerEnd:r}){let s=new Set;return e.reduce((i,a)=>([a.markerStart||o,a.markerEnd||r].forEach(l=>{if(l&&typeof l=="object"){let c=li(l,t);s.has(c)||(i.push({id:c,color:l.color||n,...l}),s.add(c))}}),i),[]).sort((i,a)=>i.id.localeCompare(a.id))}var hd=1e3,xy=10,Nl={nodeOrigin:[0,0],nodeExtent:fo,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},vy={...Nl,checkEquality:!0};function _l(e,t){let n={...e};for(let o in t)t[o]!==void 0&&(n[o]=t[o]);return n}function md(e,t,n){let o=_l(Nl,n);for(let r of e.values())if(r.parentId)Cl(r,e,t,o);else{let s=mr(r,o.nodeOrigin),i=Pn(r.extent)?r.extent:o.nodeExtent,a=Dn(s,i,lt(r));r.internals.positionAbsolute=a}}function ky(e,t){if(!e.handles)return e.measured?t?.internals.handleBounds:void 0;let n=[],o=[];for(let r of e.handles){let s={id:r.id,width:r.width??1,height:r.height??1,nodeId:e.id,x:r.x,y:r.y,position:r.position,type:r.type};r.type==="source"?n.push(s):r.type==="target"&&o.push(s)}return{source:n,target:o}}function El(e){return e==="manual"}function ci(e,t,n,o={}){let r=_l(vy,o),s={i:0},i=new Map(t),a=r?.elevateNodesOnSelect&&!El(r.zIndexMode)?hd:0,l=e.length>0,c=!1;t.clear(),n.clear();for(let d of e){let f=i.get(d.id);if(r.checkEquality&&d===f?.internals.userNode)t.set(d.id,f);else{let u=mr(d,r.nodeOrigin),m=Pn(d.extent)?d.extent:r.nodeExtent,y=Dn(u,m,lt(d));f={...r.defaults,...d,measured:{width:d.measured?.width,height:d.measured?.height},internals:{positionAbsolute:y,handleBounds:ky(d,f),z:gd(d,a,r.zIndexMode),userNode:d}},t.set(d.id,f)}(f.measured===void 0||f.measured.width===void 0||f.measured.height===void 0)&&!f.hidden&&(l=!1),d.parentId&&Cl(f,t,n,o,s),c||(c=d.selected??!1)}return{nodesInitialized:l,hasSelectedNodes:c}}function Sy(e,t){if(!e.parentId)return;let n=t.get(e.parentId);n?n.set(e.id,e):t.set(e.parentId,new Map([[e.id,e]]))}function Cl(e,t,n,o,r){let{elevateNodesOnSelect:s,nodeOrigin:i,nodeExtent:a,zIndexMode:l}=_l(Nl,o),c=e.parentId,d=t.get(c);if(!d){console.warn(`Parent node ${c} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}Sy(e,n),r&&!d.parentId&&d.internals.rootParentIndex===void 0&&l==="auto"&&(d.internals.rootParentIndex=++r.i,d.internals.z=d.internals.z+r.i*xy),r&&d.internals.rootParentIndex!==void 0&&(r.i=d.internals.rootParentIndex);let f=s&&!El(l)?hd:0,{x:u,y:m,z:y}=Ny(e,d,i,a,f,l),{positionAbsolute:g}=e.internals,b=u!==g.x||m!==g.y;(b||y!==e.internals.z)&&t.set(e.id,{...e,internals:{...e.internals,positionAbsolute:b?{x:u,y:m}:g,z:y}})}function gd(e,t,n){let o=it(e.zIndex)?e.zIndex:0;return El(n)?o:o+(e.selected?t:0)}function Ny(e,t,n,o,r,s){let{x:i,y:a}=t.internals.positionAbsolute,l=lt(e),c=mr(e,n),d=Pn(e.extent)?Dn(c,e.extent,l):c,f=Dn({x:i+d.x,y:a+d.y},o,l);e.extent==="parent"&&(f=sd(f,l,t));let u=gd(e,r,s),m=t.internals.z??0;return{x:f.x,y:f.y,z:m>=u?m+1:u}}function ui(e,t,n,o=[0,0]){let r=[],s=new Map;for(let i of e){let a=t.get(i.parentId);if(!a)continue;let l=s.get(i.parentId)?.expandedRect??ho(a),c=pl(l,i.rect);s.set(i.parentId,{expandedRect:c,parent:a})}return s.size>0&&s.forEach(({expandedRect:i,parent:a},l)=>{let c=a.internals.positionAbsolute,d=lt(a),f=a.origin??o,u=i.x<c.x?Math.round(Math.abs(c.x-i.x)):0,m=i.y<c.y?Math.round(Math.abs(c.y-i.y)):0,y=Math.max(d.width,Math.round(i.width)),g=Math.max(d.height,Math.round(i.height)),b=(y-d.width)*f[0],x=(g-d.height)*f[1];(u>0||m>0||b||x)&&(r.push({id:l,type:"position",position:{x:a.position.x-u+b,y:a.position.y-m+x}}),n.get(l)?.forEach(S=>{e.some(w=>w.id===S.id)||r.push({id:S.id,type:"position",position:{x:S.position.x+u,y:S.position.y+m}})})),(d.width<i.width||d.height<i.height||u||m)&&r.push({id:l,type:"dimensions",setAttributes:!0,dimensions:{width:y+(u?f[0]*u-b:0),height:g+(m?f[1]*m-x:0)}})}),r}function wd(e,t,n,o,r,s,i){let a=o?.querySelector(".xyflow__viewport"),l=!1;if(!a)return{changes:[],updatedInternals:l};let c=[],d=window.getComputedStyle(a),{m22:f}=new window.DOMMatrixReadOnly(d.transform),u=[];for(let m of e.values()){let y=t.get(m.id);if(!y)continue;if(y.hidden){t.set(y.id,{...y,internals:{...y.internals,handleBounds:void 0}}),l=!0;continue}let g=ri(m.nodeElement),b=y.measured.width!==g.width||y.measured.height!==g.height;if(!!(g.width&&g.height&&(b||!y.internals.handleBounds||m.force))){let S=m.nodeElement.getBoundingClientRect(),w=Pn(y.extent)?y.extent:s,{positionAbsolute:v}=y.internals;if(y.parentId&&y.extent==="parent"){let N=t.get(y.parentId);N&&(v=sd(v,g,N))}else w&&(v=Dn(v,w,g));let _={...y,measured:g,internals:{...y.internals,positionAbsolute:v,handleBounds:{source:qu("source",m.nodeElement,S,f,y.id),target:qu("target",m.nodeElement,S,f,y.id)}}};t.set(y.id,_),y.parentId&&Cl(_,t,n,{nodeOrigin:r,zIndexMode:i}),l=!0,b&&(c.push({id:y.id,type:"dimensions",dimensions:g}),y.expandParent&&y.parentId&&u.push({id:y.id,parentId:y.parentId,rect:ho(_,r)}))}}if(u.length>0){let m=ui(u,t,n,r);c.push(...m)}return{changes:c,updatedInternals:l}}async function yd({delta:e,panZoom:t,transform:n,translateExtent:o,width:r,height:s}){if(!t||!e.x&&!e.y)return!1;let i=await t.setViewportConstrained({x:n[0]+e.x,y:n[1]+e.y,zoom:n[2]},[[0,0],[r,s]],o);return!!i&&(i.x!==n[0]||i.y!==n[1]||i.k!==n[2])}function Zu(e,t,n,o,r,s){let i=r,a=o.get(i)||new Map;o.set(i,a.set(n,t)),i=`${r}-${e}`;let l=o.get(i)||new Map;if(o.set(i,l.set(n,t)),s){i=`${r}-${e}-${s}`;let c=o.get(i)||new Map;o.set(i,c.set(n,t))}}function Ml(e,t,n){e.clear(),t.clear();for(let o of n){let{source:r,target:s,sourceHandle:i=null,targetHandle:a=null}=o,l={edgeId:o.id,source:r,target:s,sourceHandle:i,targetHandle:a},c=`${r}-${i}--${s}-${a}`,d=`${s}-${a}--${r}-${i}`;Zu("source",l,d,e,r,i),Zu("target",l,c,e,s,a),t.set(o.id,o)}}function bd(e,t){if(!e.parentId)return!1;let n=t.get(e.parentId);return n?n.selected?!0:bd(n,t):!1}function Qu(e,t,n){let o=e;do{if(o?.matches?.(t))return!0;if(o===n)return!1;o=o?.parentElement}while(o);return!1}function _y(e,t,n,o,r){let s=new Map;for(let[i,a]of e)if((r?a.id===o:a.selected||a.id===o)&&(r||!a.parentId||!bd(a,e))&&(a.draggable||t&&typeof a.draggable>"u")){let c=e.get(i);c&&s.set(i,{id:i,position:c.position||{x:0,y:0},distance:{x:n.x-c.internals.positionAbsolute.x,y:n.y-c.internals.positionAbsolute.y},extent:c.extent,parentId:c.parentId,origin:c.origin,expandParent:c.expandParent,internals:{positionAbsolute:c.internals.positionAbsolute||{x:0,y:0}},measured:{width:c.measured.width??0,height:c.measured.height??0}})}return s}function nl({nodeId:e,dragItems:t,nodeLookup:n,dragging:o=!0}){let r=[];for(let[i,a]of t){let l=n.get(i)?.internals.userNode;l&&r.push({...l,position:a.position,dragging:o})}if(!e)return[r[0],r];let s=n.get(e)?.internals.userNode;return[s?{...s,position:t.get(e)?.position||s.position,dragging:o}:r[0],r]}function Ey({dragItems:e,snapGrid:t,x:n,y:o}){let r=e.values().next().value;if(!r)return null;let s={x:n-r.distance.x,y:o-r.distance.y},i=mo(s,t);return{x:i.x-s.x,y:i.y-s.y}}function xd({onNodeMouseDown:e,getStoreItems:t,onDragStart:n,onDrag:o,onDragStop:r}){let s={x:null,y:null},i=0,a=new Map,l=!1,c={x:0,y:0},d=null,f=!1,u=null,m=!1,y=!1,g=null;function b({noDragClassName:S,handleSelector:w,domNode:v,isSelectable:_,nodeId:N,nodeClickDistance:A=0}){u=Fe(v);function C({x:V,y:K}){let{nodeLookup:k,nodeExtent:T,snapGrid:M,snapToGrid:D,nodeOrigin:R,onNodeDrag:P,onSelectionDrag:F,onError:q,updateNodePositions:j}=t();s={x:V,y:K};let te=!1,G=a.size>1,re=G&&T?sl(po(a)):null,ae=G&&D?Ey({dragItems:a,snapGrid:M,x:V,y:K}):null;for(let[oe,B]of a){if(!k.has(oe))continue;let Z={x:V-B.distance.x,y:K-B.distance.y};D&&(Z=ae?{x:Math.round(Z.x+ae.x),y:Math.round(Z.y+ae.y)}:mo(Z,M));let se=null;if(G&&T&&!B.extent&&re){let{positionAbsolute:ne}=B.internals,le=ne.x-re.x+T[0][0],pe=ne.x+B.measured.width-re.x2+T[1][0],we=ne.y-re.y+T[0][1],Te=ne.y+B.measured.height-re.y2+T[1][1];se=[[le,we],[pe,Te]]}let{position:ie,positionAbsolute:Q}=fl({nodeId:oe,nextPosition:Z,nodeLookup:k,nodeExtent:se||T,nodeOrigin:R,onError:q});te=te||B.position.x!==ie.x||B.position.y!==ie.y,B.position=ie,B.internals.positionAbsolute=Q}if(y=y||te,!!te&&(j(a,!0),g&&(o||P||!N&&F))){let[oe,B]=nl({nodeId:N,dragItems:a,nodeLookup:k});o?.(g,a,oe,B),P?.(g,oe,B),N||F?.(g,B)}}async function I(){if(!d)return;let{transform:V,panBy:K,autoPanSpeed:k,autoPanOnNodeDrag:T}=t();if(!T){l=!1,cancelAnimationFrame(i);return}let[M,D]=ti(c,d,k);(M!==0||D!==0)&&(s.x=(s.x??0)-M/V[2],s.y=(s.y??0)-D/V[2],await K({x:M,y:D})&&C(s)),i=requestAnimationFrame(I)}function W(V){let{nodeLookup:K,multiSelectionActive:k,nodesDraggable:T,transform:M,snapGrid:D,snapToGrid:R,selectNodesOnDrag:P,onNodeDragStart:F,onSelectionDragStart:q,unselectNodesAndEdges:j}=t();f=!0;let te=!!N&&!k&&!K.get(N)?.selected;(!P||!_)&&!k&&N&&(K.get(N)?.selected||j()),_&&P&&N&&e?.(N);let G=hr(V.sourceEvent,{transform:M,snapGrid:D,snapToGrid:R,containerBounds:d});if(s=G,a=_y(K,T,G,N,te),a.size>0&&(n||F||!N&&q)){let[re,ae]=nl({nodeId:N,dragItems:a,nodeLookup:K});n?.(V.sourceEvent,a,re,ae),F?.(V.sourceEvent,re,ae),N||q?.(V.sourceEvent,ae)}}let z=Ma().clickDistance(A).on("start",V=>{let{domNode:K,nodeDragThreshold:k,transform:T,snapGrid:M,snapToGrid:D}=t();d=K?.getBoundingClientRect()||null,m=!1,y=!1,g=V.sourceEvent,k===0&&W(V),s=hr(V.sourceEvent,{transform:T,snapGrid:M,snapToGrid:D,containerBounds:d}),c=at(V.sourceEvent,d)}).on("drag",V=>{let{autoPanOnNodeDrag:K,transform:k,snapGrid:T,snapToGrid:M,nodeDragThreshold:D,nodeLookup:R}=t(),P=hr(V.sourceEvent,{transform:k,snapGrid:T,snapToGrid:M,containerBounds:d});if(g=V.sourceEvent,(V.sourceEvent.type==="touchmove"&&V.sourceEvent.touches.length>1||N&&!R.has(N))&&(m=!0),!m){if(!l&&K&&f&&(l=!0,I()),!f){let F=at(V.sourceEvent,d),q=F.x-c.x,j=F.y-c.y;Math.sqrt(q*q+j*j)>D&&W(V)}(s.x!==P.xSnapped||s.y!==P.ySnapped)&&a&&f&&(c=at(V.sourceEvent,d),C(P))}}).on("end",V=>{if(!f||m){m&&a.size>0&&t().updateNodePositions(a,!1);return}if(l=!1,f=!1,cancelAnimationFrame(i),a.size>0){let{nodeLookup:K,updateNodePositions:k,onNodeDragStop:T,onSelectionDragStop:M}=t();if(y&&(k(a,!1),y=!1),r||T||!N&&M){let[D,R]=nl({nodeId:N,dragItems:a,nodeLookup:K,dragging:!1});r?.(V.sourceEvent,a,D,R),T?.(V.sourceEvent,D,R),N||M?.(V.sourceEvent,R)}}}).filter(V=>{let K=V.target;return!V.button&&(!S||!Qu(K,`.${S}`,v))&&(!w||Qu(K,w,v))});u.call(z)}function x(){u?.on(".drag",null)}return{update:b,destroy:x}}function Cy(e,t,n){let o=[],r={x:e.x-n,y:e.y-n,width:n*2,height:n*2};for(let s of t.values())gr(r,ho(s))>0&&o.push(s);return o}var My=250;function Ay(e,t,n,o){let r=[],s=1/0,i=Cy(e,n,t+My);for(let a of i){let l=[...a.internals.handleBounds?.source??[],...a.internals.handleBounds?.target??[]];for(let c of l){if(o.nodeId===c.nodeId&&o.type===c.type&&o.id===c.id)continue;let{x:d,y:f}=dn(a,c,c.position,!0),u=Math.sqrt(Math.pow(d-e.x,2)+Math.pow(f-e.y,2));u>t||(u<s?(r=[{...c,x:d,y:f}],s=u):u===s&&r.push({...c,x:d,y:f}))}}if(!r.length)return null;if(r.length>1){let a=o.type==="source"?"target":"source";return r.find(l=>l.type===a)??r[0]}return r[0]}function vd(e,t,n,o,r,s=!1){let i=o.get(e);if(!i)return null;let a=r==="strict"?i.internals.handleBounds?.[t]:[...i.internals.handleBounds?.source??[],...i.internals.handleBounds?.target??[]],l=(n?a?.find(c=>c.id===n):a?.[0])??null;return l&&s?{...l,...dn(i,l,l.position,!0)}:l}function kd(e,t){return e||(t?.classList.contains("target")?"target":t?.classList.contains("source")?"source":null)}function Ty(e,t){let n=null;return t?n=!0:e&&!t&&(n=!1),n}var Sd=()=>!0;function Iy(e,{connectionMode:t,connectionRadius:n,handleId:o,nodeId:r,edgeUpdaterType:s,isTarget:i,domNode:a,nodeLookup:l,lib:c,autoPanOnConnect:d,flowId:f,panBy:u,cancelConnection:m,onConnectStart:y,onConnect:g,onConnectEnd:b,isValidConnection:x=Sd,onReconnectEnd:S,updateConnection:w,getTransform:v,getFromHandle:_,autoPanSpeed:N,dragThreshold:A=1,handleDomNode:C}){let I=xl(e.target),W=0,z,{x:V,y:K}=at(e),k=kd(s,C),T=a?.getBoundingClientRect(),M=!1;if(!T||!k)return;let D=vd(r,k,o,l,t);if(!D)return;let R=at(e,T),P=!1,F=null,q=!1,j=null;function te(){if(!d||!T)return;let[ie,Q]=ti(R,T,N);u({x:ie,y:Q}),W=requestAnimationFrame(te)}let G={...D,nodeId:r,type:k,position:D.position},re=l.get(r),oe={inProgress:!0,isValid:null,from:dn(re,G,ee.Left,!0),fromHandle:G,fromPosition:G.position,fromNode:re,to:R,toHandle:null,toPosition:Ku[G.position],toNode:null,pointer:R};function B(){M=!0,w(oe),y?.(e,{nodeId:r,handleId:o,handleType:k})}A===0&&B();function Z(ie){if(!M){let{x:Te,y:Ze}=at(ie),xe=Te-V,nt=Ze-K;if(!(xe*xe+nt*nt>A*A))return;B()}if(!_()||!G){se(ie);return}let Q=v();R=at(ie,T),z=Ay(go(R,Q,!1,[1,1]),n,l,G),P||(te(),P=!0);let ne=Nd(ie,{handle:z,connectionMode:t,fromNodeId:r,fromHandleId:o,fromType:i?"target":"source",isValidConnection:x,doc:I,lib:c,flowId:f,nodeLookup:l});j=ne.handleDomNode,F=ne.connection,q=Ty(!!z,ne.isValid);let le=l.get(r),pe=le?dn(le,G,ee.Left,!0):oe.from,we={...oe,from:pe,isValid:q,to:ne.toHandle&&q?On({x:ne.toHandle.x,y:ne.toHandle.y},Q):R,toHandle:ne.toHandle,toPosition:q&&ne.toHandle?ne.toHandle.position:Ku[G.position],toNode:ne.toHandle?l.get(ne.toHandle.nodeId):null,pointer:R};w(we),oe=we}function se(ie){if(!("touches"in ie&&ie.touches.length>0)){if(M){(z||j)&&F&&q&&g?.(F);let{inProgress:Q,...ne}=oe,le={...ne,toPosition:oe.toHandle?oe.toPosition:null};b?.(ie,le),s&&S?.(ie,le)}m(),cancelAnimationFrame(W),P=!1,q=!1,F=null,j=null,I.removeEventListener("mousemove",Z),I.removeEventListener("mouseup",se),I.removeEventListener("touchmove",Z),I.removeEventListener("touchend",se)}}I.addEventListener("mousemove",Z),I.addEventListener("mouseup",se),I.addEventListener("touchmove",Z),I.addEventListener("touchend",se)}function Nd(e,{handle:t,connectionMode:n,fromNodeId:o,fromHandleId:r,fromType:s,doc:i,lib:a,flowId:l,isValidConnection:c=Sd,nodeLookup:d}){let f=s==="target",u=t?i.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`):null,{x:m,y}=at(e),g=i.elementFromPoint(m,y),b=g?.classList.contains(`${a}-flow__handle`)?g:u,x={handleDomNode:b,isValid:!1,connection:null,toHandle:null};if(b){let S=kd(void 0,b),w=b.getAttribute("data-nodeid"),v=b.getAttribute("data-handleid"),_=b.classList.contains("connectable"),N=b.classList.contains("connectableend");if(!w||!S)return x;let A={source:f?w:o,sourceHandle:f?v:r,target:f?o:w,targetHandle:f?r:v};x.connection=A;let I=_&&N&&(n===un.Strict?f&&S==="source"||!f&&S==="target":w!==o||v!==r);x.isValid=I&&c(A),x.toHandle=vd(w,S,v,d,n,!0)}return x}var di={onPointerDown:Iy,isValid:Nd};function _d({domNode:e,panZoom:t,getTransform:n,getViewScale:o}){let r=Fe(e);function s({translateExtent:a,width:l,height:c,zoomStep:d=1,pannable:f=!0,zoomable:u=!0,inversePan:m=!1}){let y=w=>{if(w.sourceEvent.type!=="wheel"||!t)return;let v=n(),_=w.sourceEvent.ctrlKey&&wo()?10:1,N=-w.sourceEvent.deltaY*(w.sourceEvent.deltaMode===1?.05:w.sourceEvent.deltaMode?1:.002)*d,A=v[2]*Math.pow(2,N*_);t.scaleTo(A)},g=[0,0],b=w=>{(w.sourceEvent.type==="mousedown"||w.sourceEvent.type==="touchstart")&&(g=[w.sourceEvent.clientX??w.sourceEvent.touches[0].clientX,w.sourceEvent.clientY??w.sourceEvent.touches[0].clientY])},x=w=>{let v=n();if(w.sourceEvent.type!=="mousemove"&&w.sourceEvent.type!=="touchmove"||!t)return;let _=[w.sourceEvent.clientX??w.sourceEvent.touches[0].clientX,w.sourceEvent.clientY??w.sourceEvent.touches[0].clientY],N=[_[0]-g[0],_[1]-g[1]];g=_;let A=o()*Math.max(v[2],Math.log(v[2]))*(m?-1:1),C={x:v[0]-N[0]*A,y:v[1]-N[1]*A},I=[[0,0],[l,c]];t.setViewportConstrained({x:C.x,y:C.y,zoom:v[2]},I,a)},S=tl().on("start",b).on("zoom",f?x:null).on("zoom.wheel",u?y:null);r.call(S,{})}function i(){r.on("zoom",null)}return{update:s,destroy:i,pointer:Xe}}var fi=e=>({x:e.x,y:e.y,zoom:e.k}),ol=({x:e,y:t,zoom:n})=>pr.translate(e,t).scale(n),cn=(e,t)=>e.target.closest(`.${t}`),Ed=(e,t)=>t===2&&Array.isArray(e)&&e.includes(2),Dy=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,rl=(e,t=0,n=Dy,o=()=>{})=>{let r=typeof t=="number"&&t>0;return r||o(),r?e.transition().duration(t).ease(n).on("end",o):e},Cd=e=>{let t=e.ctrlKey&&wo()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*t};function Oy({zoomPanValues:e,noWheelClassName:t,d3Selection:n,d3Zoom:o,panOnScrollMode:r,panOnScrollSpeed:s,zoomOnPinch:i,onPanZoomStart:a,onPanZoom:l,onPanZoomEnd:c}){return d=>{if(cn(d,t))return d.ctrlKey&&d.preventDefault(),!1;d.preventDefault(),d.stopImmediatePropagation();let f=n.property("__zoom").k||1;if(d.ctrlKey&&i){let b=Xe(d),x=Cd(d),S=f*Math.pow(2,x);o.scaleTo(n,S,b,d);return}let u=d.deltaMode===1?20:1,m=r===Xt.Vertical?0:d.deltaX*u,y=r===Xt.Horizontal?0:d.deltaY*u;!wo()&&d.shiftKey&&r!==Xt.Vertical&&(m=d.deltaY*u,y=0),o.translateBy(n,-(m/f)*s,-(y/f)*s,{internal:!0});let g=fi(n.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?l?.(d,g):(e.isPanScrolling=!0,a?.(d,g)),e.panScrollTimeout=setTimeout(()=>{c?.(d,g),e.isPanScrolling=!1},150)}}function Py({noWheelClassName:e,preventScrolling:t,d3ZoomHandler:n}){return function(o,r){let s=o.type==="wheel",i=!t&&s&&!o.ctrlKey,a=cn(o,e);if(o.ctrlKey&&s&&a&&o.preventDefault(),i||a)return null;o.preventDefault(),n.call(this,o,r)}}function $y({zoomPanValues:e,onDraggingChange:t,onPanZoomStart:n}){return o=>{if(o.sourceEvent?.internal)return;let r=fi(o.transform);e.mouseButton=o.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=r,o.sourceEvent?.type==="mousedown"&&t(!0),n&&n?.(o.sourceEvent,r)}}function Ly({zoomPanValues:e,panOnDrag:t,onPaneContextMenu:n,onTransformChange:o,onPanZoom:r}){return s=>{e.usedRightMouseButton=!!(n&&Ed(t,e.mouseButton??0)),s.sourceEvent?.sync||o([s.transform.x,s.transform.y,s.transform.k]),r&&!s.sourceEvent?.internal&&r?.(s.sourceEvent,fi(s.transform))}}function Ry({zoomPanValues:e,panOnDrag:t,panOnScroll:n,onDraggingChange:o,onPanZoomEnd:r,onPaneContextMenu:s}){return i=>{if(!i.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,s&&Ed(t,e.mouseButton??0)&&!e.usedRightMouseButton&&i.sourceEvent&&s(i.sourceEvent),e.usedRightMouseButton=!1,o(!1),r)){let a=fi(i.transform);e.prevViewport=a,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{r?.(i.sourceEvent,a)},n?150:0)}}}function Hy({panActivationKeyPressed:e,zoomActivationKeyPressed:t,zoomOnScroll:n,zoomOnPinch:o,panOnDrag:r,panOnScroll:s,zoomOnDoubleClick:i,userSelectionActive:a,noWheelClassName:l,noPanClassName:c,lib:d,connectionInProgress:f}){return u=>{let m=t||n,y=o&&u.ctrlKey,g=u.type==="wheel";if(u.button===1&&u.type==="mousedown"&&(cn(u,`${d}-flow__node`)||cn(u,`${d}-flow__edge`)||cn(u,`${d}-flow__selection`)||cn(u,`${d}-flow__nodesselection`)))return!0;if(!r&&!m&&!s&&!i&&!o||a||f&&!g||cn(u,l)&&g||cn(u,c)&&(!g||s&&g&&!t)||!o&&u.ctrlKey&&g)return!1;if(!o&&u.type==="touchstart"&&u.touches?.length>1)return u.preventDefault(),!1;if(!m&&!s&&!y&&g||!r&&(u.type==="mousedown"||u.type==="touchstart")||Array.isArray(r)&&!r.includes(u.button)&&u.type==="mousedown")return!1;let b=Array.isArray(r)&&r.includes(u.button)||!u.button||u.button<=1;return(!u.ctrlKey||g||e)&&b}}function Md({domNode:e,minZoom:t,maxZoom:n,translateExtent:o,viewport:r,onPanZoom:s,onPanZoomStart:i,onPanZoomEnd:a,onDraggingChange:l}){let c={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},d=e.getBoundingClientRect(),f=[[0,0],[d.width,d.height]],u=typeof ResizeObserver<"u"?new ResizeObserver(K=>{let k=K[0];k?.contentRect&&(f=[[0,0],[k.contentRect.width,k.contentRect.height]])}):null;u?.observe(e);let m=tl().extent(()=>f).scaleExtent([t,n]).translateExtent(o),y=Fe(e).call(m);v({x:r.x,y:r.y,zoom:uo(r.zoom,t,n)},[[0,0],[d.width,d.height]],o);let g=y.on("wheel.zoom"),b=y.on("dblclick.zoom");m.wheelDelta(Cd);async function x(K,k){return y?new Promise(T=>{m?.interpolate(k?.interpolate==="linear"?ro:so).transform(rl(y,k?.duration,k?.ease,()=>T(!0)),K)}):!1}function S({noWheelClassName:K,noPanClassName:k,onPaneContextMenu:T,userSelectionActive:M,panOnScroll:D,panOnDrag:R,panOnScrollMode:P,panOnScrollSpeed:F,preventScrolling:q,zoomOnPinch:j,zoomOnScroll:te,zoomOnDoubleClick:G,panActivationKeyPressed:re=!1,zoomActivationKeyPressed:ae,lib:oe,onTransformChange:B,connectionInProgress:Z,paneClickDistance:se,selectionOnDrag:ie}){M&&!c.isZoomingOrPanning&&m.on("zoom",null);let Q=D&&!ae&&!M;m.clickDistance(ie?1/0:!it(se)||se<0?0:se);let ne=Q?Oy({zoomPanValues:c,noWheelClassName:K,d3Selection:y,d3Zoom:m,panOnScrollMode:P,panOnScrollSpeed:F,zoomOnPinch:j,onPanZoomStart:i,onPanZoom:s,onPanZoomEnd:a}):Py({noWheelClassName:K,preventScrolling:q,d3ZoomHandler:g});y.on("wheel.zoom",ne,{passive:!1});let le=$y({zoomPanValues:c,onDraggingChange:l,onPanZoomStart:i});m.on("start",le);let pe=Ly({zoomPanValues:c,panOnDrag:R,onPaneContextMenu:!!T,onPanZoom:s,onTransformChange:B});m.on("zoom",pe);let we=Ry({zoomPanValues:c,panOnDrag:R,panOnScroll:D,onPaneContextMenu:T,onPanZoomEnd:a,onDraggingChange:l});m.on("end",we);let Te=Hy({panActivationKeyPressed:re,zoomActivationKeyPressed:ae,panOnDrag:R,zoomOnScroll:te,panOnScroll:D,zoomOnDoubleClick:G,zoomOnPinch:j,userSelectionActive:M,noPanClassName:k,noWheelClassName:K,lib:oe,connectionInProgress:Z});m.filter(Te),G?y.on("dblclick.zoom",b):y.on("dblclick.zoom",null)}function w(){m.on("zoom",null),u?.disconnect()}async function v(K,k,T){let M=ol(K),D=m?.constrain()(M,k,T);return D&&await x(D),D}async function _(K,k){let T=ol(K);return await x(T,k),T}function N(K){if(y){let k=ol(K),T=y.property("__zoom");(T.k!==K.zoom||T.x!==K.x||T.y!==K.y)&&m?.transform(y,k,null,{sync:!0})}}function A(){let K=y?el(y.node()):{x:0,y:0,k:1};return{x:K.x,y:K.y,zoom:K.k}}async function C(K,k){return y?new Promise(T=>{m?.interpolate(k?.interpolate==="linear"?ro:so).scaleTo(rl(y,k?.duration,k?.ease,()=>T(!0)),K)}):!1}async function I(K,k){return y?new Promise(T=>{m?.interpolate(k?.interpolate==="linear"?ro:so).scaleBy(rl(y,k?.duration,k?.ease,()=>T(!0)),K)}):!1}function W(K){m?.scaleExtent(K)}function z(K){m?.translateExtent(K)}function V(K){let k=!it(K)||K<0?0:K;m?.clickDistance(k)}return{update:S,destroy:w,setViewport:_,setViewportConstrained:v,getViewport:A,scaleTo:C,scaleBy:I,setScaleExtent:W,setTranslateExtent:z,syncViewport:N,setClickDistance:V}}var fn;(function(e){e.Line="line",e.Handle="handle"})(fn||(fn={}));function zy({width:e,prevWidth:t,height:n,prevHeight:o,affectsX:r,affectsY:s}){let i=e-t,a=n-o,l=[i>0?1:i<0?-1:0,a>0?1:a<0?-1:0];return i&&r&&(l[0]=l[0]*-1),a&&s&&(l[1]=l[1]*-1),l}function Ju(e){let t=e.includes("right")||e.includes("left"),n=e.includes("bottom")||e.includes("top"),o=e.includes("left"),r=e.includes("top");return{isHorizontal:t,isVertical:n,affectsX:o,affectsY:r}}function an(e,t){return Math.max(0,t-e)}function ln(e,t){return Math.max(0,e-t)}function Qs(e,t,n){return Math.max(0,t-e,e-n)}function ed(e,t){return e?!t:t}function By(e,t,n,o,r,s,i,a){let{affectsX:l,affectsY:c}=t,{isHorizontal:d,isVertical:f}=t,u=d&&f,{xSnapped:m,ySnapped:y}=n,{minWidth:g,maxWidth:b,minHeight:x,maxHeight:S}=o,{x:w,y:v,width:_,height:N,aspectRatio:A}=e,C=Math.floor(d?m-e.pointerX:0),I=Math.floor(f?y-e.pointerY:0),W=_+(l?-C:C),z=N+(c?-I:I),V=-s[0]*_,K=-s[1]*N,k=Qs(W,g,b),T=Qs(z,x,S);if(i){let R=0,P=0;l&&C<0?R=an(w+C+V,i[0][0]):!l&&C>0&&(R=ln(w+W+V,i[1][0])),c&&I<0?P=an(v+I+K,i[0][1]):!c&&I>0&&(P=ln(v+z+K,i[1][1])),k=Math.max(k,R),T=Math.max(T,P)}if(a){let R=0,P=0;l&&C>0?R=ln(w+C,a[0][0]):!l&&C<0&&(R=an(w+W,a[1][0])),c&&I>0?P=ln(v+I,a[0][1]):!c&&I<0&&(P=an(v+z,a[1][1])),k=Math.max(k,R),T=Math.max(T,P)}if(r){if(d){let R=Qs(W/A,x,S)*A;if(k=Math.max(k,R),i){let P=0;!l&&!c||l&&!c&&u?P=ln(v+K+W/A,i[1][1])*A:P=an(v+K+(l?C:-C)/A,i[0][1])*A,k=Math.max(k,P)}if(a){let P=0;!l&&!c||l&&!c&&u?P=an(v+W/A,a[1][1])*A:P=ln(v+(l?C:-C)/A,a[0][1])*A,k=Math.max(k,P)}}if(f){let R=Qs(z*A,g,b)/A;if(T=Math.max(T,R),i){let P=0;!l&&!c||c&&!l&&u?P=ln(w+z*A+V,i[1][0])/A:P=an(w+(c?I:-I)*A+V,i[0][0])/A,T=Math.max(T,P)}if(a){let P=0;!l&&!c||c&&!l&&u?P=an(w+z*A,a[1][0])/A:P=ln(w+(c?I:-I)*A,a[0][0])/A,T=Math.max(T,P)}}}I=I+(I<0?T:-T),C=C+(C<0?k:-k),r&&(u?W>z*A?I=(ed(l,c)?-C:C)/A:C=(ed(l,c)?-I:I)*A:d?(I=C/A,c=l):(C=I*A,l=c));let M=l?w+C:w,D=c?v+I:v;return{width:_+(l?-C:C),height:N+(c?-I:I),x:s[0]*C*(l?-1:1)+M,y:s[1]*I*(c?-1:1)+D}}var Ad={width:0,height:0,x:0,y:0},Vy={...Ad,pointerX:0,pointerY:0,aspectRatio:1};function Ky(e,t,n){let o=t.position.x+e.position.x,r=t.position.y+e.position.y,s=e.measured.width??0,i=e.measured.height??0,a=n[0]*s,l=n[1]*i;return[[o-a,r-l],[o+s-a,r+i-l]]}function Td({domNode:e,nodeId:t,getStoreItems:n,onChange:o,onEnd:r}){let s=Fe(e),i={controlDirection:Ju("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function a({controlPosition:c,boundaries:d,keepAspectRatio:f,resizeDirection:u,onResizeStart:m,onResize:y,onResizeEnd:g,shouldResize:b}){let x={...Ad},S={...Vy};i={boundaries:d,resizeDirection:u,keepAspectRatio:f,controlDirection:Ju(c)};let w,v=null,_=[],N,A,C,I=Ma().on("start",W=>{let{nodeLookup:z,transform:V,snapGrid:K,snapToGrid:k,nodeOrigin:T,paneDomNode:M}=n();if(w=z.get(t),!w)return;v=M?.getBoundingClientRect()??null;let{xSnapped:D,ySnapped:R}=hr(W.sourceEvent,{transform:V,snapGrid:K,snapToGrid:k,containerBounds:v});x={width:w.measured.width??0,height:w.measured.height??0,x:w.position.x??0,y:w.position.y??0},S={...x,pointerX:D,pointerY:R,aspectRatio:x.width/x.height},N=void 0,A=Pn(w.extent)?w.extent:void 0,w.parentId&&(w.extent==="parent"||w.expandParent)&&(N=z.get(w.parentId)),N&&w.extent==="parent"&&(A=[[0,0],[N.measured.width,N.measured.height]]),_=[],C=void 0;for(let[P,F]of z)if(F.parentId===t&&(_.push({id:P,position:{...F.position},extent:F.extent}),F.extent==="parent"||F.expandParent)){let q=Ky(F,w,F.origin??T);C?C=[[Math.min(q[0][0],C[0][0]),Math.min(q[0][1],C[0][1])],[Math.max(q[1][0],C[1][0]),Math.max(q[1][1],C[1][1])]]:C=q}m?.(W,{...x})}).on("drag",W=>{let{transform:z,snapGrid:V,snapToGrid:K,nodeOrigin:k}=n(),T=hr(W.sourceEvent,{transform:z,snapGrid:V,snapToGrid:K,containerBounds:v}),M=[];if(!w)return;let{x:D,y:R,width:P,height:F}=x,q={},j=w.origin??k,{width:te,height:G,x:re,y:ae}=By(S,i.controlDirection,T,i.boundaries,i.keepAspectRatio,j,A,C),oe=te!==P,B=G!==F,Z=re!==D&&oe,se=ae!==R&&B;if(!Z&&!se&&!oe&&!B)return;let ie={prevValues:{...x},startX:S.x,startY:S.y,childNodes:_.map(pe=>({...pe,position:{...pe.position}}))};if((Z||se||j[0]===1||j[1]===1)&&(q.x=Z?re:x.x,q.y=se?ae:x.y,x.x=q.x,x.y=q.y,_.length>0)){let pe=re-D,we=ae-R;for(let Te of _)Te.position={x:Te.position.x-pe+j[0]*(te-P),y:Te.position.y-we+j[1]*(G-F)},M.push(Te)}if((oe||B)&&(q.width=oe&&(!i.resizeDirection||i.resizeDirection==="horizontal")?te:x.width,q.height=B&&(!i.resizeDirection||i.resizeDirection==="vertical")?G:x.height,x.width=q.width,x.height=q.height),N&&w.expandParent){let pe=j[0]*(q.width??0);q.x&&q.x<pe&&(x.x=pe,S.x=S.x-(q.x-pe));let we=j[1]*(q.height??0);q.y&&q.y<we&&(x.y=we,S.y=S.y-(q.y-we))}let Q=zy({width:x.width,prevWidth:P,height:x.height,prevHeight:F,affectsX:i.controlDirection.affectsX,affectsY:i.controlDirection.affectsY}),ne={...x,direction:Q};if(b?.(W,ne)===!1){x=ie.prevValues,S.x=ie.startX,S.y=ie.startY,_.forEach((pe,we)=>{pe.position=ie.childNodes[we].position});return}y?.(W,ne),o(q,M)}).on("end",W=>{g?.(W,{...x}),r?.({...x})});s.call(I)}function l(){s.on(".drag",null)}return{update:a,destroy:l}}var Fd=Vi(require("react"),1),qd=Vi(Hd(),1);var Bd={},zd=e=>{let t,n=new Set,o=(d,f)=>{let u=typeof d=="function"?d(t):d;if(!Object.is(u,t)){let m=t;t=f??(typeof u!="object"||u===null)?u:Object.assign({},t,u),n.forEach(y=>y(t,m))}},r=()=>t,l={setState:o,getState:r,getInitialState:()=>c,subscribe:d=>(n.add(d),()=>n.delete(d)),destroy:()=>{(Bd.env?Bd.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},c=t=e(o,r,l);return l},Vd=e=>e?zd(e):zd;var{useDebugValue:ib}=Fd.default,{useSyncExternalStoreWithSelector:ab}=qd.default,lb=e=>e;function Tl(e,t=lb,n){let o=ab(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,n);return ib(o),o}var Kd=(e,t)=>{let n=Vd(e),o=(r,s=t)=>Tl(n,r,s);return Object.assign(o,n),o},Wd=(e,t)=>e?Kd(e,t):Kd;function Ce(e,t){if(Object.is(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;if(e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(let[o,r]of e)if(!Object.is(r,t.get(o)))return!1;return!0}if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let o of e)if(!t.has(o))return!1;return!0}let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;for(let o of n)if(!Object.prototype.hasOwnProperty.call(t,o)||!Object.is(e[o],t[o]))return!1;return!0}var cb=require("react-dom"),wi=(0,$.createContext)(null),ub=wi.Provider,bf=tt.error001("react");function be(e,t){let n=(0,$.useContext)(wi);if(n===null)throw new Error(bf);return Tl(n,e,t)}function Ee(){let e=(0,$.useContext)(wi);if(e===null)throw new Error(bf);return(0,$.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var Yd={display:"none"},db={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},xf="react-flow__node-desc",vf="react-flow__edge-desc",fb="react-flow__aria-live",pb=e=>e.ariaLiveMessage,hb=e=>e.ariaLabelConfig;function mb({rfId:e}){let t=be(pb);return(0,L.jsx)("div",{id:`${fb}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:db,children:t})}function gb({rfId:e,disableKeyboardA11y:t}){let n=be(hb);return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("div",{id:`${xf}-${e}`,style:Yd,children:t?n["node.a11yDescription.default"]:n["node.a11yDescription.keyboardDisabled"]}),(0,L.jsx)("div",{id:`${vf}-${e}`,style:Yd,children:n["edge.a11yDescription.default"]}),!t&&(0,L.jsx)(mb,{rfId:e})]})}var yi=(0,$.forwardRef)(({position:e="top-left",children:t,className:n,style:o,...r},s)=>{let i=`${e}`.split("-");return(0,L.jsx)("div",{className:Ae(["react-flow__panel",n,...i]),style:o,ref:s,...r,children:t})});yi.displayName="Panel";var Ud="https://reactflow.dev?utm_source=attribution";function wb({proOptions:e,position:t="bottom-right"}){return(0,$.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,L.jsx)(yi,{position:t,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${Ud}`,children:(0,L.jsx)("a",{href:Ud,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var yb=e=>{let t=[],n=[];for(let[,o]of e.nodeLookup)o.selected&&t.push(o.internals.userNode);for(let[,o]of e.edgeLookup)o.selected&&n.push(o);return{selectedNodes:t,selectedEdges:n}},hi=e=>e.id;function bb(e,t){return Ce(e.selectedNodes.map(hi),t.selectedNodes.map(hi))&&Ce(e.selectedEdges.map(hi),t.selectedEdges.map(hi))}function xb({onSelectionChange:e}){let t=Ee(),{selectedNodes:n,selectedEdges:o}=be(yb,bb);return(0,$.useEffect)(()=>{let r={nodes:n,edges:o};e?.(r),t.getState().onSelectionChangeHandlers.forEach(s=>s(r))},[n,o,e]),null}var vb=e=>!!e.onSelectionChangeHandlers;function kb({onSelectionChange:e}){let t=be(vb);return e||t?(0,L.jsx)(xb,{onSelectionChange:e}):null}var kf=[0,0],Sb={x:0,y:0,zoom:1},Nb=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],jd=[...Nb,"rfId"],_b=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),Xd={translateExtent:fo,nodeOrigin:kf,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function Eb(e){let{setNodes:t,setEdges:n,setMinZoom:o,setMaxZoom:r,setTranslateExtent:s,setNodeExtent:i,reset:a,setDefaultNodesAndEdges:l}=be(_b,Ce),c=Ee();(0,$.useEffect)(()=>(l(e.defaultNodes,e.defaultEdges),()=>{d.current=Xd,a()}),[]);let d=(0,$.useRef)(Xd);return(0,$.useEffect)(()=>{for(let f of jd){let u=e[f],m=d.current[f];u!==m&&(typeof e[f]>"u"||(f==="nodes"?t(u):f==="edges"?n(u):f==="minZoom"?o(u):f==="maxZoom"?r(u):f==="translateExtent"?s(u):f==="nodeExtent"?i(u):f==="ariaLabelConfig"?c.setState({ariaLabelConfig:ld(u)}):f==="fitView"?c.setState({fitViewQueued:u}):f==="fitViewOptions"?c.setState({fitViewOptions:u}):c.setState({[f]:u})))}d.current=e},jd.map(f=>e[f])),null}function Gd(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function Cb(e){let[t,n]=(0,$.useState)(e==="system"?null:e);return(0,$.useEffect)(()=>{if(e!=="system"){n(e);return}let o=Gd(),r=()=>n(o?.matches?"dark":"light");return r(),o?.addEventListener("change",r),()=>{o?.removeEventListener("change",r)}},[e]),t!==null?t:Gd()?.matches?"dark":"light"}var Zd=typeof document<"u"?document:null;function br(e=null,t={target:Zd,actInsideInputWithModifier:!0}){let[n,o]=(0,$.useState)(!1),r=(0,$.useRef)(!1),s=(0,$.useRef)(new Set([])),[i,a]=(0,$.useMemo)(()=>{if(e!==null){let c=(Array.isArray(e)?e:[e]).filter(f=>typeof f=="string").map(f=>f.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),d=c.reduce((f,u)=>f.concat(...u),[]);return[c,d]}return[[],[]]},[e]);return(0,$.useEffect)(()=>{let l=t?.target??Zd,c=t?.actInsideInputWithModifier??!0;if(e!==null){let d=m=>{if(r.current=m.ctrlKey||m.metaKey||m.shiftKey||m.altKey,(!r.current||r.current&&!c)&&vl(m))return!1;let g=Jd(m.code,a);if(s.current.add(m[g]),Qd(i,s.current,!1)){let b=m.composedPath?.()?.[0]||m.target,x=b?.nodeName==="BUTTON"||b?.nodeName==="A";t.preventDefault!==!1&&(r.current||!x)&&m.preventDefault(),o(!0)}},f=m=>{let y=Jd(m.code,a);Qd(i,s.current,!0)?(o(!1),s.current.clear()):s.current.delete(m[y]),m.key==="Meta"&&s.current.clear(),r.current=!1},u=()=>{s.current.clear(),o(!1)};return l?.addEventListener("keydown",d),l?.addEventListener("keyup",f),window.addEventListener("blur",u),window.addEventListener("contextmenu",u),()=>{l?.removeEventListener("keydown",d),l?.removeEventListener("keyup",f),window.removeEventListener("blur",u),window.removeEventListener("contextmenu",u)}}},[e,o]),n}function Qd(e,t,n){return e.filter(o=>n||o.length===t.size).some(o=>o.every(r=>t.has(r)))}function Jd(e,t){return t.includes(e)?"code":"key"}var Mb=()=>{let e=Ee();return(0,$.useMemo)(()=>({zoomIn:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1.2,t):!1},zoomOut:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1/1.2,t):!1},zoomTo:async(t,n)=>{let{panZoom:o}=e.getState();return o?o.scaleTo(t,n):!1},getZoom:()=>e.getState().transform[2],setViewport:async(t,n)=>{let{transform:[o,r,s],panZoom:i}=e.getState();return i?(await i.setViewport({x:t.x??o,y:t.y??r,zoom:t.zoom??s},n),!0):!1},getViewport:()=>{let[t,n,o]=e.getState().transform;return{x:t,y:n,zoom:o}},setCenter:async(t,n,o)=>e.getState().setCenter(t,n,o),fitBounds:async(t,n)=>{let{width:o,height:r,minZoom:s,maxZoom:i,panZoom:a}=e.getState(),l=wr(t,o,r,s,i,n?.padding??.1);return a?(await a.setViewport(l,{duration:n?.duration,ease:n?.ease,interpolate:n?.interpolate}),!0):!1},screenToFlowPosition:(t,n={})=>{let{transform:o,snapGrid:r,snapToGrid:s,domNode:i}=e.getState();if(!i)return t;let{x:a,y:l}=i.getBoundingClientRect(),c={x:t.x-a,y:t.y-l},d=n.snapGrid??r,f=n.snapToGrid??s;return go(c,o,f,d)},flowToScreenPosition:t=>{let{transform:n,domNode:o}=e.getState();if(!o)return t;let{x:r,y:s}=o.getBoundingClientRect(),i=On(t,n);return{x:i.x+r,y:i.y+s}}}),[])};function Sf(e,t){let n=[],o=new Map,r=[];for(let s of e)if(s.type==="add"){r.push(s);continue}else if(s.type==="remove"||s.type==="replace")o.set(s.id,[s]);else{let i=o.get(s.id);i?i.push(s):o.set(s.id,[s])}for(let s of t){let i=o.get(s.id);if(!i){n.push(s);continue}if(i[0].type==="remove")continue;if(i[0].type==="replace"){n.push({...i[0].item});continue}let a={...s};for(let l of i)Ab(l,a);n.push(a)}return r.length&&r.forEach(s=>{s.index!==void 0?n.splice(s.index,0,{...s.item}):n.push({...s.item})}),n}function Ab(e,t){switch(e.type){case"select":{t.selected=e.selected;break}case"position":{typeof e.position<"u"&&(t.position=e.position),typeof e.dragging<"u"&&(t.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(t.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(t.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(t.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(t.resizing=e.resizing);break}}}function Nf(e,t){return Sf(e,t)}function _f(e,t){return Sf(e,t)}function $n(e,t){return{id:e,type:"select",selected:t}}function bo(e,t=new Set){let n=[];for(let[o,r]of e){let s=t.has(o);!(r.selected===void 0&&!s)&&r.selected!==s&&n.push($n(r.id,s))}return n}function ef({items:e=[],lookup:t}){let n=[],o=new Map(e.map(r=>[r.id,r]));for(let[r,s]of e.entries()){let i=t.get(s.id),a=i?.internals?.userNode??i;a!==void 0&&a!==s&&n.push({id:s.id,item:s,type:"replace"}),a===void 0&&n.push({item:s,type:"add",index:r})}for(let[r]of t)o.get(r)===void 0&&n.push({id:r,type:"remove"});return n}function tf(e){return{id:e.id,type:"remove"}}var Tb=ml("React Flow","https://reactflow.dev/");function Pl(e,t,n={}){return dd(e,t,{...n,onError:n.onError??Tb})}var nf=e=>td(e),Ib=e=>cl(e);function Ef(e){return(0,$.forwardRef)(e)}var Cf=typeof window<"u"?$.useLayoutEffect:$.useEffect;function of(e){let[t,n]=(0,$.useState)(BigInt(0)),[o]=(0,$.useState)(()=>Db(()=>n(r=>r+BigInt(1))));return Cf(()=>{let r=o.get();r.length&&(e(r),o.reset())},[t]),o}function Db(e){let t=[];return{get:()=>t,reset:()=>{t=[]},push:n=>{t.push(n),e()}}}var Mf=(0,$.createContext)(null);function Ob({children:e}){let t=Ee(),n=(0,$.useCallback)(a=>{let{nodes:l=[],setNodes:c,hasDefaultNodes:d,onNodesChange:f,nodeLookup:u,fitViewQueued:m,onNodesChangeMiddlewareMap:y}=t.getState(),g=l;for(let x of a)g=typeof x=="function"?x(g):x;let b=ef({items:g,lookup:u});for(let x of y.values())b=x(b);d&&c(g),b.length>0?f?.(b):m&&window.requestAnimationFrame(()=>{let{fitViewQueued:x,nodes:S,setNodes:w}=t.getState();x&&w(S)})},[]),o=of(n),r=(0,$.useCallback)(a=>{let{edges:l=[],setEdges:c,hasDefaultEdges:d,onEdgesChange:f,edgeLookup:u}=t.getState(),m=l;for(let y of a)m=typeof y=="function"?y(m):y;d?c(m):f&&f(ef({items:m,lookup:u}))},[]),s=of(r),i=(0,$.useMemo)(()=>({nodeQueue:o,edgeQueue:s}),[]);return(0,L.jsx)(Mf.Provider,{value:i,children:e})}function Pb(){let e=(0,$.useContext)(Mf);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var $b=e=>!!e.panZoom;function xr(){let e=Mb(),t=Ee(),n=Pb(),o=be($b),r=(0,$.useMemo)(()=>{let s=f=>t.getState().nodeLookup.get(f),i=f=>{n.nodeQueue.push(f)},a=f=>{n.edgeQueue.push(f)},l=f=>{let{nodeLookup:u,nodeOrigin:m}=t.getState(),y=nf(f)?f:u.get(f.id),g=y.parentId?wl(y.position,y.measured,y.parentId,u,m):y.position,b={...y,position:g,width:y.measured?.width??y.width,height:y.measured?.height??y.height};return ho(b,y.parentId?void 0:m)},c=(f,u,m={replace:!1})=>{i(y=>y.map(g=>{if(g.id===f){let b=typeof u=="function"?u(g):u;return m.replace&&nf(b)?b:{...g,...b}}return g}))},d=(f,u,m={replace:!1})=>{a(y=>y.map(g=>{if(g.id===f){let b=typeof u=="function"?u(g):u;return m.replace&&Ib(b)?b:{...g,...b}}return g}))};return{getNodes:()=>t.getState().nodes.map(f=>({...f})),getNode:f=>s(f)?.internals.userNode,getInternalNode:s,getEdges:()=>{let{edges:f=[]}=t.getState();return f.map(u=>({...u}))},getEdge:f=>t.getState().edgeLookup.get(f),setNodes:i,setEdges:a,addNodes:f=>{let u=Array.isArray(f)?f:[f];n.nodeQueue.push(m=>[...m,...u])},addEdges:f=>{let u=Array.isArray(f)?f:[f];n.edgeQueue.push(m=>[...m,...u])},toObject:()=>{let{nodes:f=[],edges:u=[],transform:m}=t.getState(),[y,g,b]=m;return{nodes:f.map(x=>({...x})),edges:u.map(x=>({...x})),viewport:{x:y,y:g,zoom:b}}},deleteElements:async({nodes:f=[],edges:u=[]})=>{let{nodes:m,edges:y,onNodesDelete:g,onEdgesDelete:b,triggerNodeChanges:x,triggerEdgeChanges:S,onDelete:w,onBeforeDelete:v}=t.getState(),{nodes:_,edges:N}=await rd({nodesToRemove:f,edgesToRemove:u,nodes:m,edges:y,onBeforeDelete:v}),A=N.length>0,C=_.length>0;if(A){let I=N.map(tf);b?.(N),S(I)}if(C){let I=_.map(tf);g?.(_),x(I)}return(C||A)&&w?.({nodes:_,edges:N}),{deletedNodes:_,deletedEdges:N}},getIntersectingNodes:(f,u=!0,m)=>{let y=hl(f),g=y?f:l(f),b=m!==void 0;if(!g)return[];let{nodeOrigin:x}=t.getState();return(m||t.getState().nodes).filter(S=>{let w=t.getState().nodeLookup.get(S.id);if(w&&!y&&(S.id===f.id||!w.internals.positionAbsolute))return!1;let v=ho(b?S:w,x),_=gr(v,g);return u&&_>0||_>=v.width*v.height||_>=g.width*g.height})},isNodeIntersecting:(f,u,m=!0)=>{let g=hl(f)?f:l(f);if(!g)return!1;let b=gr(g,u);return m&&b>0||b>=u.width*u.height||b>=g.width*g.height},updateNode:c,updateNodeData:(f,u,m={replace:!1})=>{c(f,y=>{let g=typeof u=="function"?u(y):u;return m.replace?{...y,data:g}:{...y,data:{...y.data,...g}}},m)},updateEdge:d,updateEdgeData:(f,u,m={replace:!1})=>{d(f,y=>{let g=typeof u=="function"?u(y):u;return m.replace?{...y,data:g}:{...y,data:{...y.data,...g}}},m)},getNodesBounds:f=>{let{nodeLookup:u,nodeOrigin:m}=t.getState();return dl(f,{nodeLookup:u,nodeOrigin:m})},getHandleConnections:({type:f,id:u,nodeId:m})=>Array.from(t.getState().connectionLookup.get(`${m}-${f}${u?`-${u}`:""}`)?.values()??[]),getNodeConnections:({type:f,handleId:u,nodeId:m})=>Array.from(t.getState().connectionLookup.get(`${m}${f?u?`-${f}-${u}`:`-${f}`:""}`)?.values()??[]),fitView:async f=>{let u=t.getState().fitViewResolver??ad();return t.setState({fitViewQueued:!0,fitViewOptions:f,fitViewResolver:u}),n.nodeQueue.push(m=>[...m]),u.promise}}},[]);return(0,$.useMemo)(()=>({...r,...e,viewportInitialized:o}),[o])}var rf=e=>e.selected,Lb=typeof window<"u"?window:void 0;function Rb({deleteKeyCode:e,multiSelectionKeyCode:t}){let n=Ee(),{deleteElements:o}=xr(),r=br(e,{actInsideInputWithModifier:!1}),s=br(t,{target:Lb});(0,$.useEffect)(()=>{if(r){let{edges:i,nodes:a}=n.getState();o({nodes:a.filter(rf),edges:i.filter(rf)}),n.setState({nodesSelectionActive:!1})}},[r]),(0,$.useEffect)(()=>{n.setState({multiSelectionActive:s})},[s])}function Hb(e){let t=Ee();(0,$.useEffect)(()=>{let n=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let o=ri(e.current);(o.height===0||o.width===0)&&t.getState().onError?.("004",tt.error004()),t.setState({width:o.width||500,height:o.height||500})};if(e.current){n(),window.addEventListener("resize",n);let o=new ResizeObserver(()=>n());return o.observe(e.current),()=>{window.removeEventListener("resize",n),o.disconnect()}}},[])}var bi={position:"absolute",width:"100%",height:"100%",top:0,left:0},zb=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function Bb({onPaneContextMenu:e,zoomOnScroll:t=!0,zoomOnPinch:n=!0,panOnScroll:o=!1,panActivationKeyPressed:r,panOnScrollSpeed:s=.5,panOnScrollMode:i=Xt.Free,zoomOnDoubleClick:a=!0,panOnDrag:l=!0,defaultViewport:c,translateExtent:d,minZoom:f,maxZoom:u,zoomActivationKeyCode:m,preventScrolling:y=!0,children:g,noWheelClassName:b,noPanClassName:x,onViewportChange:S,isControlledViewport:w,paneClickDistance:v,selectionOnDrag:_}){let N=Ee(),A=(0,$.useRef)(null),{userSelectionActive:C,lib:I,connectionInProgress:W}=be(zb,Ce),z=br(m),V=(0,$.useRef)();Hb(A);let K=(0,$.useCallback)(k=>{S?.({x:k[0],y:k[1],zoom:k[2]}),w||N.setState({transform:k})},[S,w]);return(0,$.useEffect)(()=>{if(A.current){V.current=Md({domNode:A.current,minZoom:f,maxZoom:u,translateExtent:d,viewport:c,onDraggingChange:D=>N.setState(R=>R.paneDragging===D?R:{paneDragging:D}),onPanZoomStart:(D,R)=>{let{onViewportChangeStart:P,onMoveStart:F}=N.getState();F?.(D,R),P?.(R)},onPanZoom:(D,R)=>{let{onViewportChange:P,onMove:F}=N.getState();F?.(D,R),P?.(R)},onPanZoomEnd:(D,R)=>{let{onViewportChangeEnd:P,onMoveEnd:F}=N.getState();F?.(D,R),P?.(R)}});let{x:k,y:T,zoom:M}=V.current.getViewport();return N.setState({panZoom:V.current,transform:[k,T,M],domNode:A.current.closest(".react-flow")}),()=>{V.current?.destroy()}}},[]),(0,$.useEffect)(()=>{V.current?.update({onPaneContextMenu:e,zoomOnScroll:t,zoomOnPinch:n,panOnScroll:o,panActivationKeyPressed:r,panOnScrollSpeed:s,panOnScrollMode:i,zoomOnDoubleClick:a,panOnDrag:l,zoomActivationKeyPressed:z,preventScrolling:y,noPanClassName:x,userSelectionActive:C,noWheelClassName:b,lib:I,onTransformChange:K,connectionInProgress:W,selectionOnDrag:_,paneClickDistance:v})},[e,t,n,o,r,s,i,a,l,z,y,x,C,b,I,K,W,_,v]),(0,L.jsx)("div",{className:"react-flow__renderer",ref:A,style:bi,children:g})}var Vb=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function Kb(){let{userSelectionActive:e,userSelectionRect:t}=be(Vb,Ce);return e&&t?(0,L.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:t.width,height:t.height,transform:`translate(${t.x}px, ${t.y}px)`}}):null}var Il=(e,t)=>n=>{n.target===t.current&&e?.(n)},Fb=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function qb({isSelecting:e,selectionKeyPressed:t,selectionMode:n=In.Full,panOnDrag:o,autoPanOnSelection:r,paneClickDistance:s,selectionOnDrag:i,onSelectionStart:a,onSelectionEnd:l,onPaneClick:c,onPaneContextMenu:d,onPaneScroll:f,onPaneMouseEnter:u,onPaneMouseMove:m,onPaneMouseLeave:y,children:g}){let b=(0,$.useRef)(0),x=Ee(),{userSelectionActive:S,elementsSelectable:w,dragging:v,panBy:_,autoPanSpeed:N}=be(Fb,Ce),A=w&&(e||S),C=(0,$.useRef)(null),I=(0,$.useRef)(),W=(0,$.useRef)(new Set),z=(0,$.useRef)(new Set),V=(0,$.useRef)(!1),K=(0,$.useRef)(!1),k=(0,$.useRef)({x:0,y:0}),T=(0,$.useRef)(!1),M=B=>{if(K.current||V.current||x.getState().connection.inProgress){K.current=!1,V.current=!1;return}let{connectionClickStartHandle:Z,connection:se,onClickConnectEnd:ie,resetSelectedElements:Q}=x.getState();if(Z){let ne=structuredClone(se);delete ne.inProgress,ne.toPosition=ne.toHandle?ne.toHandle.position:null,ie?.(B.nativeEvent,ne),x.setState({connectionClickStartHandle:null})}c?.(B),Q(),x.setState({nodesSelectionActive:!1})},D=B=>{if(Array.isArray(o)&&o?.includes(2)){B.preventDefault();return}d?.(B)},R=f?B=>f(B):void 0,P=B=>{K.current&&(B.stopPropagation(),K.current=!1)},F=B=>{if(B.pointerType==="touch"&&o!==!1&&!t)return;let{domNode:Z,transform:se}=x.getState();if(I.current=Z?.getBoundingClientRect(),!I.current)return;let ie=B.target===C.current;if(!ie&&!!B.target.closest(".nokey")||!e||!(i&&ie||t)||B.button!==0||!B.isPrimary)return;B.target?.setPointerCapture?.(B.pointerId),K.current=!1;let{x:le,y:pe}=at(B.nativeEvent,I.current),we=go({x:le,y:pe},se);x.setState({userSelectionRect:{width:0,height:0,startX:we.x,startY:we.y,x:le,y:pe}}),ie||(B.stopPropagation(),B.preventDefault())};function q(B,Z){let{userSelectionRect:se}=x.getState();if(!se)return;let{transform:ie,nodeLookup:Q,edgeLookup:ne,connectionLookup:le,triggerNodeChanges:pe,triggerEdgeChanges:we,defaultEdgeOptions:Te}=x.getState(),Ze={x:se.startX,y:se.startY},{x:xe,y:nt}=On(Ze,ie),ot={startX:Ze.x,startY:Ze.y,x:B<xe?B:xe,y:Z<nt?Z:nt,width:Math.abs(B-xe),height:Math.abs(Z-nt)},Zt=W.current,St=z.current;W.current=new Set(ei(Q,ot,ie,n===In.Partial,!0).map(qe=>qe.id)),z.current=new Set;let Nt=Te?.selectable??!0;for(let qe of W.current){let Qe=le.get(qe);if(Qe)for(let{edgeId:Ue}of Qe.values()){let zt=ne.get(Ue);zt&&(zt.selectable??Nt)&&z.current.add(Ue)}}if(!yl(Zt,W.current)){let qe=bo(Q,W.current);pe(qe)}if(!yl(St,z.current)){let qe=bo(ne,z.current);we(qe)}x.setState({userSelectionRect:ot,userSelectionActive:!0,nodesSelectionActive:!1})}function j(){if(!r||!I.current)return;let[B,Z]=ti(k.current,I.current,N);_({x:B,y:Z}).then(se=>{if(!K.current||!se){b.current=requestAnimationFrame(j);return}let{x:ie,y:Q}=k.current;q(ie,Q),b.current=requestAnimationFrame(j)})}let te=()=>{cancelAnimationFrame(b.current),b.current=0,T.current=!1};(0,$.useEffect)(()=>()=>te(),[]);let G=B=>{let{userSelectionRect:Z,transform:se,resetSelectedElements:ie}=x.getState();if(!I.current||!Z)return;let{x:Q,y:ne}=at(B.nativeEvent,I.current);k.current={x:Q,y:ne};let le=On({x:Z.startX,y:Z.startY},se);if(!K.current){let pe=t?0:s;if(Math.hypot(Q-le.x,ne-le.y)<=pe)return;ie(),a?.(B)}K.current=!0,T.current||(j(),T.current=!0),q(Q,ne)},re=B=>{if(!A){B.target===C.current&&x.getState().connection.inProgress&&(V.current=!0);return}B.button===0&&(B.target?.releasePointerCapture?.(B.pointerId),!S&&B.target===C.current&&x.getState().userSelectionRect&&M?.(B),x.setState({userSelectionActive:!1,userSelectionRect:null}),K.current&&(l?.(B),x.setState({nodesSelectionActive:W.current.size>0})),te())},ae=B=>{B.target?.releasePointerCapture?.(B.pointerId),te()},oe=o===!0||Array.isArray(o)&&o.includes(0);return(0,L.jsxs)("div",{className:Ae(["react-flow__pane",{draggable:oe,dragging:v,selection:e}]),onClick:A?void 0:Il(M,C),onContextMenu:Il(D,C),onWheel:Il(R,C),onPointerEnter:A?void 0:u,onPointerMove:A?G:m,onPointerUp:re,onPointerCancel:A?ae:void 0,onPointerDownCapture:A?F:void 0,onClickCapture:A?P:void 0,onPointerLeave:y,ref:C,style:bi,children:[g,(0,L.jsx)(Kb,{})]})}function Ol({id:e,store:t,unselect:n=!1,nodeRef:o}){let{addSelectedNodes:r,unselectNodesAndEdges:s,multiSelectionActive:i,nodeLookup:a,onError:l}=t.getState(),c=a.get(e);if(!c){l?.("012",tt.error012(e));return}t.setState({nodesSelectionActive:!1}),c.selected?(n||c.selected&&i)&&(s({nodes:[c],edges:[]}),requestAnimationFrame(()=>o?.current?.blur())):r([e])}function Af({nodeRef:e,disabled:t=!1,noDragClassName:n,handleSelector:o,nodeId:r,isSelectable:s,nodeClickDistance:i}){let a=Ee(),[l,c]=(0,$.useState)(!1),d=(0,$.useRef)();return(0,$.useEffect)(()=>{if(!t)return d.current=xd({getStoreItems:()=>a.getState(),onNodeMouseDown:f=>{Ol({id:f,store:a,nodeRef:e})},onDragStart:()=>{c(!0)},onDragStop:()=>{c(!1)}}),()=>{d.current?.destroy(),d.current=void 0}},[t,a,e]),(0,$.useEffect)(()=>{t||!e.current||!d.current||d.current.update({noDragClassName:n,handleSelector:o,domNode:e.current,isSelectable:s,nodeId:r,nodeClickDistance:i})},[n,o,t,s,e,r,i]),l}var Wb=e=>t=>t.selected&&(t.draggable||e&&typeof t.draggable>"u");function Tf(){let e=Ee();return(0,$.useCallback)(n=>{let{nodeExtent:o,snapToGrid:r,snapGrid:s,nodesDraggable:i,onError:a,updateNodePositions:l,nodeLookup:c,nodeOrigin:d}=e.getState(),f=new Map,u=Wb(i),m=r?s[0]:5,y=r?s[1]:5,g=n.direction.x*m*n.factor,b=n.direction.y*y*n.factor;for(let[,x]of c){if(!u(x))continue;let S={x:x.internals.positionAbsolute.x+g,y:x.internals.positionAbsolute.y+b};r&&(S=mo(S,s));let{position:w,positionAbsolute:v}=fl({nodeId:x.id,nextPosition:S,nodeLookup:c,nodeExtent:o,nodeOrigin:d,onError:a});x.position=w,x.internals.positionAbsolute=v,f.set(x.id,x)}l(f)},[])}var $l=(0,$.createContext)(null),Yb=$l.Provider;$l.Consumer;var If=()=>(0,$.useContext)($l),Ub=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),Df=(0,$.createContext)(null);function jb({children:e}){let t=be(Ub,Ce);return(0,L.jsx)(Df.Provider,{value:t,children:e})}function Xb(){let e=(0,$.useContext)(Df);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var Gb={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},Zb=(e,t,n)=>o=>{let{connectionClickStartHandle:r,connectionMode:s,connection:i}=o,{fromHandle:a,toHandle:l,isValid:c}=i;if(!a&&!r)return Gb;let d=l?.nodeId===e&&l?.id===t&&l?.type===n;return{connectingFrom:a?.nodeId===e&&a?.id===t&&a?.type===n,connectingTo:d,clickConnecting:r?.nodeId===e&&r?.id===t&&r?.type===n,isPossibleEndHandle:s===un.Strict?a?.type!==n:e!==a?.nodeId||t!==a?.id,connectionInProcess:!!a,clickConnectionInProcess:!!r,valid:d&&c}};function Qb({type:e="source",position:t=ee.Top,isValidConnection:n,isConnectable:o=!0,isConnectableStart:r=!0,isConnectableEnd:s=!0,id:i,onConnect:a,children:l,className:c,onMouseDown:d,onTouchStart:f,...u},m){let y=i||null,g=e==="target",b=Ee(),x=If(),{connectOnClick:S,noPanClassName:w,rfId:v}=Xb(),{connectingFrom:_,connectingTo:N,clickConnecting:A,isPossibleEndHandle:C,connectionInProcess:I,clickConnectionInProcess:W,valid:z}=be(Zb(x,y,e),Ce);x||b.getState().onError?.("010",tt.error010());let V=T=>{let{defaultEdgeOptions:M,onConnect:D,hasDefaultEdges:R}=b.getState(),P={...M,...T};if(R){let{edges:F,setEdges:q,onError:j}=b.getState();q(Pl(P,F,{onError:j}))}D?.(P),a?.(P)},K=T=>{if(!x)return;let M=kl(T.nativeEvent);if(r&&(M&&T.button===0||!M)){let D=b.getState();di.onPointerDown(T.nativeEvent,{handleDomNode:T.currentTarget,autoPanOnConnect:D.autoPanOnConnect,connectionMode:D.connectionMode,connectionRadius:D.connectionRadius,domNode:D.domNode,nodeLookup:D.nodeLookup,lib:D.lib,isTarget:g,handleId:y,nodeId:x,flowId:D.rfId,panBy:D.panBy,cancelConnection:D.cancelConnection,onConnectStart:D.onConnectStart,onConnectEnd:(...R)=>b.getState().onConnectEnd?.(...R),updateConnection:D.updateConnection,onConnect:V,isValidConnection:n||((...R)=>b.getState().isValidConnection?.(...R)??!0),getTransform:()=>b.getState().transform,getFromHandle:()=>b.getState().connection.fromHandle,autoPanSpeed:D.autoPanSpeed,dragThreshold:D.connectionDragThreshold})}M?d?.(T):f?.(T)},k=T=>{let{onClickConnectStart:M,onClickConnectEnd:D,connectionClickStartHandle:R,connectionMode:P,isValidConnection:F,lib:q,rfId:j,nodeLookup:te,connection:G}=b.getState();if(!x||!R&&!r)return;if(!R){M?.(T.nativeEvent,{nodeId:x,handleId:y,handleType:e}),b.setState({connectionClickStartHandle:{nodeId:x,type:e,id:y}});return}let re=xl(T.target),ae=n||F,{connection:oe,isValid:B}=di.isValid(T.nativeEvent,{handle:{nodeId:x,id:y,type:e},connectionMode:P,fromNodeId:R.nodeId,fromHandleId:R.id||null,fromType:R.type,isValidConnection:ae,flowId:j,doc:re,lib:q,nodeLookup:te});B&&oe&&V(oe);let Z=structuredClone(G);delete Z.inProgress,Z.toPosition=Z.toHandle?Z.toHandle.position:null,D?.(T,Z),b.setState({connectionClickStartHandle:null})};return(0,L.jsx)("div",{"data-handleid":y,"data-nodeid":x,"data-handlepos":t,"data-id":`${v}-${x}-${y}-${e}`,className:Ae(["react-flow__handle",`react-flow__handle-${t}`,"nodrag",w,c,{source:!g,target:g,connectable:o,connectablestart:r,connectableend:s,clickconnecting:A,connectingfrom:_,connectingto:N,valid:z,connectionindicator:o&&(!I||C)&&(I||W?s:r)}]),onMouseDown:K,onTouchStart:K,onClick:S?k:void 0,ref:m,...u,children:l})}var Gt=(0,$.memo)(Ef(Qb));function Jb({data:e,isConnectable:t,sourcePosition:n=ee.Bottom}){return(0,L.jsxs)(L.Fragment,{children:[e?.label,(0,L.jsx)(Gt,{type:"source",position:n,isConnectable:t})]})}function e0({data:e,isConnectable:t,targetPosition:n=ee.Top,sourcePosition:o=ee.Bottom}){return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(Gt,{type:"target",position:n,isConnectable:t}),e?.label,(0,L.jsx)(Gt,{type:"source",position:o,isConnectable:t})]})}function t0(){return null}function n0({data:e,isConnectable:t,targetPosition:n=ee.Top}){return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(Gt,{type:"target",position:n,isConnectable:t}),e?.label]})}var gi={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},sf={input:Jb,default:e0,output:n0,group:t0};function o0(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var r0=e=>{let{width:t,height:n,x:o,y:r}=po(e.nodeLookup,{filter:s=>!!s.selected});return{width:it(t)?t:null,height:it(n)?n:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${o}px,${r}px)`}};function s0({onSelectionContextMenu:e,noPanClassName:t,disableKeyboardA11y:n}){let o=Ee(),{width:r,height:s,transformString:i,userSelectionActive:a}=be(r0,Ce),l=Tf(),c=(0,$.useRef)(null);(0,$.useEffect)(()=>{n||c.current?.focus({preventScroll:!0})},[n]);let d=!a&&r!==null&&s!==null;if(Af({nodeRef:c,disabled:!d}),!d)return null;let f=e?m=>{let y=o.getState().nodes.filter(g=>g.selected);e(m,y)}:void 0,u=m=>{Object.prototype.hasOwnProperty.call(gi,m.key)&&(m.preventDefault(),l({direction:gi[m.key],factor:m.shiftKey?4:1}))};return(0,L.jsx)("div",{className:Ae(["react-flow__nodesselection","react-flow__container",t]),style:{transform:i},children:(0,L.jsx)("div",{ref:c,className:"react-flow__nodesselection-rect",onContextMenu:f,tabIndex:n?void 0:-1,onKeyDown:n?void 0:u,style:{width:r,height:s}})})}var af=typeof window<"u"?window:void 0,i0=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function Of({children:e,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:s,onPaneScroll:i,paneClickDistance:a,deleteKeyCode:l,selectionKeyCode:c,selectionOnDrag:d,selectionMode:f,onSelectionStart:u,onSelectionEnd:m,multiSelectionKeyCode:y,panActivationKeyCode:g,zoomActivationKeyCode:b,elementsSelectable:x,zoomOnScroll:S,zoomOnPinch:w,panOnScroll:v,panOnScrollSpeed:_,panOnScrollMode:N,zoomOnDoubleClick:A,panOnDrag:C,autoPanOnSelection:I,defaultViewport:W,translateExtent:z,minZoom:V,maxZoom:K,preventScrolling:k,onSelectionContextMenu:T,noWheelClassName:M,noPanClassName:D,disableKeyboardA11y:R,onViewportChange:P,isControlledViewport:F}){let{nodesSelectionActive:q,userSelectionActive:j}=be(i0,Ce),te=br(c,{target:af}),G=br(g,{target:af}),re=G||C,ae=G||v,oe=d&&re!==!0,B=te||j||oe;return Rb({deleteKeyCode:l,multiSelectionKeyCode:y}),(0,L.jsx)(Bb,{onPaneContextMenu:s,elementsSelectable:x,zoomOnScroll:S,zoomOnPinch:w,panOnScroll:ae,panActivationKeyPressed:G,panOnScrollSpeed:_,panOnScrollMode:N,zoomOnDoubleClick:A,panOnDrag:!te&&re,defaultViewport:W,translateExtent:z,minZoom:V,maxZoom:K,zoomActivationKeyCode:b,preventScrolling:k,noWheelClassName:M,noPanClassName:D,onViewportChange:P,isControlledViewport:F,paneClickDistance:a,selectionOnDrag:oe,children:(0,L.jsxs)(qb,{onSelectionStart:u,onSelectionEnd:m,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:s,onPaneScroll:i,panOnDrag:re,autoPanOnSelection:I,isSelecting:!!B,selectionMode:f,selectionKeyPressed:te,paneClickDistance:a,selectionOnDrag:oe,children:[e,q&&(0,L.jsx)(s0,{onSelectionContextMenu:T,noPanClassName:D,disableKeyboardA11y:R})]})})}Of.displayName="FlowRenderer";var a0=(0,$.memo)(Of),l0=e=>t=>e?ei(t.nodeLookup,{x:0,y:0,width:t.width,height:t.height},t.transform,!0).map(n=>n.id):Array.from(t.nodeLookup.keys());function c0(e){return be((0,$.useCallback)(l0(e),[e]),Ce)}var u0=e=>e.updateNodeInternals;function d0(){let e=be(u0),[t]=(0,$.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(n=>{let o=new Map;n.forEach(r=>{let s=r.target.getAttribute("data-id");o.set(s,{id:s,nodeElement:r.target,force:!0})}),e(o)}));return(0,$.useEffect)(()=>()=>{t?.disconnect()},[t]),t}function f0({node:e,nodeType:t,hasDimensions:n,resizeObserver:o}){let r=Ee(),s=(0,$.useRef)(null),i=(0,$.useRef)(null),a=(0,$.useRef)(e.sourcePosition),l=(0,$.useRef)(e.targetPosition),c=(0,$.useRef)(t),d=n&&!!e.internals.handleBounds;return(0,$.useEffect)(()=>{s.current&&!e.hidden&&(!d||i.current!==s.current)&&(i.current&&o?.unobserve(i.current),o?.observe(s.current),i.current=s.current)},[d,e.hidden]),(0,$.useEffect)(()=>()=>{i.current&&(o?.unobserve(i.current),i.current=null)},[]),(0,$.useEffect)(()=>{if(s.current){let f=c.current!==t,u=a.current!==e.sourcePosition,m=l.current!==e.targetPosition;(f||u||m)&&(c.current=t,a.current=e.sourcePosition,l.current=e.targetPosition,r.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:s.current,force:!0}]])))}},[e.id,t,e.sourcePosition,e.targetPosition]),s}function p0({id:e,onClick:t,onMouseEnter:n,onMouseMove:o,onMouseLeave:r,onContextMenu:s,onDoubleClick:i,nodesDraggable:a,elementsSelectable:l,nodesConnectable:c,nodesFocusable:d,resizeObserver:f,noDragClassName:u,noPanClassName:m,disableKeyboardA11y:y,rfId:g,nodeTypes:b,nodeClickDistance:x,onError:S}){let{node:w,internals:v,isParent:_}=be(B=>{let Z=B.nodeLookup.get(e),se=B.parentLookup.has(e);return{node:Z,internals:Z.internals,isParent:se}},Ce),N=w.type||"default",A=b?.[N]||sf[N];A===void 0&&(S?.("003",tt.error003(N)),N="default",A=b?.default||sf.default);let C=!!(w.draggable||a&&typeof w.draggable>"u"),I=!!(w.selectable||l&&typeof w.selectable>"u"),W=!!(w.connectable||c&&typeof w.connectable>"u"),z=!!(w.focusable||d&&typeof w.focusable>"u"),V=Ee(),K=gl(w),k=f0({node:w,nodeType:N,hasDimensions:K,resizeObserver:f}),T=Af({nodeRef:k,disabled:w.hidden||!C,noDragClassName:u,handleSelector:w.dragHandle,nodeId:e,isSelectable:I,nodeClickDistance:x}),M=Tf();if(w.hidden)return null;let D=lt(w),R=o0(w),P=I||C||t||n||o||r,F=n?B=>n(B,{...v.userNode}):void 0,q=o?B=>o(B,{...v.userNode}):void 0,j=r?B=>r(B,{...v.userNode}):void 0,te=s?B=>s(B,{...v.userNode}):void 0,G=i?B=>i(B,{...v.userNode}):void 0,re=B=>{let{selectNodesOnDrag:Z,nodeDragThreshold:se}=V.getState();I&&(!Z||!C||se>0)&&Ol({id:e,store:V,nodeRef:k}),t&&t(B,{...v.userNode})},ae=B=>{if(!(vl(B.nativeEvent)||y)){if(il.includes(B.key)&&I){let Z=B.key==="Escape";Ol({id:e,store:V,unselect:Z,nodeRef:k})}else if(C&&w.selected&&Object.prototype.hasOwnProperty.call(gi,B.key)){B.preventDefault();let{ariaLabelConfig:Z}=V.getState();V.setState({ariaLiveMessage:Z["node.a11yDescription.ariaLiveMessage"]({direction:B.key.replace("Arrow","").toLowerCase(),x:~~v.positionAbsolute.x,y:~~v.positionAbsolute.y})}),M({direction:gi[B.key],factor:B.shiftKey?4:1})}}},oe=()=>{if(y||!k.current?.matches(":focus-visible"))return;let{transform:B,width:Z,height:se,autoPanOnNodeFocus:ie,setCenter:Q}=V.getState();if(!ie)return;ei(new Map([[e,w]]),{x:0,y:0,width:Z,height:se},B,!0).length>0||Q(w.position.x+D.width/2,w.position.y+D.height/2,{zoom:B[2]})};return(0,L.jsx)("div",{className:Ae(["react-flow__node",`react-flow__node-${N}`,{[m]:C},w.className,{selected:w.selected,selectable:I,parent:_,draggable:C,dragging:T}]),ref:k,style:{zIndex:v.z,transform:`translate(${v.positionAbsolute.x}px,${v.positionAbsolute.y}px)`,pointerEvents:P?"all":"none",visibility:K?"visible":"hidden",...w.style,...R},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:F,onMouseMove:q,onMouseLeave:j,onContextMenu:te,onClick:re,onDoubleClick:G,onKeyDown:z?ae:void 0,tabIndex:z?0:void 0,onFocus:z?oe:void 0,role:w.ariaRole??(z?"group":void 0),"aria-roledescription":"node","aria-describedby":y?void 0:`${xf}-${g}`,"aria-label":w.ariaLabel,...w.domAttributes,children:(0,L.jsx)(Yb,{value:e,children:(0,L.jsx)(A,{id:e,data:w.data,type:N,positionAbsoluteX:v.positionAbsolute.x,positionAbsoluteY:v.positionAbsolute.y,selected:w.selected??!1,selectable:I,draggable:C,deletable:w.deletable??!0,isConnectable:W,sourcePosition:w.sourcePosition,targetPosition:w.targetPosition,dragging:T,dragHandle:w.dragHandle,zIndex:v.z,parentId:w.parentId,...D})})})}var h0=(0,$.memo)(p0),m0=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function Pf(e){let{nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,onError:r}=be(m0,Ce),s=c0(e.onlyRenderVisibleElements),i=d0();return(0,L.jsx)("div",{className:"react-flow__nodes",style:bi,children:s.map(a=>(0,L.jsx)(h0,{id:a,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:i,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,nodeClickDistance:e.nodeClickDistance,onError:r},a))})}Pf.displayName="NodeRenderer";var g0=(0,$.memo)(Pf);function w0(e){return be((0,$.useCallback)(n=>{if(!e)return n.edges.map(r=>r.id);let o=[];if(n.width&&n.height)for(let r of n.edges){let s=n.nodeLookup.get(r.source),i=n.nodeLookup.get(r.target);s&&i&&ud({sourceNode:s,targetNode:i,width:n.width,height:n.height,transform:n.transform})&&o.push(r.id)}return o},[e]),Ce)}var y0=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e}};return(0,L.jsx)("polyline",{className:"arrow",style:n,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},b0=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e,fill:e}};return(0,L.jsx)("polyline",{className:"arrowclosed",style:n,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},lf={[co.Arrow]:y0,[co.ArrowClosed]:b0};function x0(e){let t=Ee();return(0,$.useMemo)(()=>Object.prototype.hasOwnProperty.call(lf,e)?lf[e]:(t.getState().onError?.("009",tt.error009(e)),null),[e])}var v0=({id:e,type:t,color:n,width:o=12.5,height:r=12.5,markerUnits:s="strokeWidth",strokeWidth:i,orient:a="auto-start-reverse"})=>{let l=x0(t);return l?(0,L.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${o}`,markerHeight:`${r}`,viewBox:"-10 -10 20 20",markerUnits:s,orient:a,refX:"0",refY:"0",children:(0,L.jsx)(l,{color:n,strokeWidth:i})}):null},$f=({defaultColor:e,rfId:t})=>{let n=be(s=>s.edges),o=be(s=>s.defaultEdgeOptions),r=(0,$.useMemo)(()=>pd(n,{id:t,defaultColor:e,defaultMarkerStart:o?.markerStart,defaultMarkerEnd:o?.markerEnd}),[n,o,t,e]);return r.length?(0,L.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,L.jsx)("defs",{children:r.map(s=>(0,L.jsx)(v0,{id:s.id,type:s.type,color:s.color,width:s.width,height:s.height,markerUnits:s.markerUnits,strokeWidth:s.strokeWidth,orient:s.orient},s.id))})}):null};$f.displayName="MarkerDefinitions";var k0=(0,$.memo)($f);function Lf({x:e,y:t,label:n,labelStyle:o,labelShowBg:r=!0,labelBgStyle:s,labelBgPadding:i=[2,4],labelBgBorderRadius:a=2,children:l,className:c,...d}){let[f,u]=(0,$.useState)({x:1,y:0,width:0,height:0}),m=Ae(["react-flow__edge-textwrapper",c]),y=(0,$.useRef)(null);return(0,$.useEffect)(()=>{if(y.current){let g=y.current.getBBox();u({x:g.x,y:g.y,width:g.width,height:g.height})}},[n]),n?(0,L.jsxs)("g",{transform:`translate(${e-f.width/2} ${t-f.height/2})`,className:m,visibility:f.width?"visible":"hidden",...d,children:[r&&(0,L.jsx)("rect",{width:f.width+2*i[0],x:-i[0],y:-i[1],height:f.height+2*i[1],className:"react-flow__edge-textbg",style:s,rx:a,ry:a}),(0,L.jsx)("text",{className:"react-flow__edge-text",y:f.height/2,dy:"0.3em",ref:y,style:o,children:n}),l]}):null}Lf.displayName="EdgeText";var S0=(0,$.memo)(Lf);function xi({path:e,labelX:t,labelY:n,label:o,labelStyle:r,labelShowBg:s,labelBgStyle:i,labelBgPadding:a,labelBgBorderRadius:l,interactionWidth:c=20,...d}){return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("path",{...d,d:e,fill:"none",className:Ae(["react-flow__edge-path",d.className])}),c?(0,L.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:c,className:"react-flow__edge-interaction"}):null,o&&it(t)&&it(n)?(0,L.jsx)(S0,{x:t,y:n,label:o,labelStyle:r,labelShowBg:s,labelBgStyle:i,labelBgPadding:a,labelBgBorderRadius:l}):null]})}function cf({pos:e,x1:t,y1:n,x2:o,y2:r}){return e===ee.Left||e===ee.Right?[.5*(t+o),n]:[t,.5*(n+r)]}function Rf({sourceX:e,sourceY:t,sourcePosition:n=ee.Bottom,targetX:o,targetY:r,targetPosition:s=ee.Top}){let[i,a]=cf({pos:n,x1:e,y1:t,x2:o,y2:r}),[l,c]=cf({pos:s,x1:o,y1:r,x2:e,y2:t}),[d,f,u,m]=si({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:i,sourceControlY:a,targetControlX:l,targetControlY:c});return[`M${e},${t} C${i},${a} ${l},${c} ${o},${r}`,d,f,u,m]}function Hf(e){return(0,$.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:s,sourcePosition:i,targetPosition:a,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:m,style:y,markerEnd:g,markerStart:b,interactionWidth:x})=>{let[S,w,v]=Rf({sourceX:n,sourceY:o,sourcePosition:i,targetX:r,targetY:s,targetPosition:a}),_=e.isInternal?void 0:t;return(0,L.jsx)(xi,{id:_,path:S,labelX:w,labelY:v,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:m,style:y,markerEnd:g,markerStart:b,interactionWidth:x})})}var N0=Hf({isInternal:!1}),zf=Hf({isInternal:!0});N0.displayName="SimpleBezierEdge";zf.displayName="SimpleBezierEdgeInternal";function Bf(e){return(0,$.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:s,label:i,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,sourcePosition:m=ee.Bottom,targetPosition:y=ee.Top,markerEnd:g,markerStart:b,pathOptions:x,interactionWidth:S})=>{let[w,v,_]=yr({sourceX:n,sourceY:o,sourcePosition:m,targetX:r,targetY:s,targetPosition:y,borderRadius:x?.borderRadius,offset:x?.offset,stepPosition:x?.stepPosition}),N=e.isInternal?void 0:t;return(0,L.jsx)(xi,{id:N,path:w,labelX:v,labelY:_,label:i,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:g,markerStart:b,interactionWidth:S})})}var Vf=Bf({isInternal:!1}),Kf=Bf({isInternal:!0});Vf.displayName="SmoothStepEdge";Kf.displayName="SmoothStepEdgeInternal";function Ff(e){return(0,$.memo)(({id:t,...n})=>{let o=e.isInternal?void 0:t;return(0,L.jsx)(Vf,{...n,id:o,pathOptions:(0,$.useMemo)(()=>({borderRadius:0,offset:n.pathOptions?.offset}),[n.pathOptions?.offset])})})}var _0=Ff({isInternal:!1}),qf=Ff({isInternal:!0});_0.displayName="StepEdge";qf.displayName="StepEdgeInternal";function Wf(e){return(0,$.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:s,label:i,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:m,markerStart:y,interactionWidth:g})=>{let[b,x,S]=ai({sourceX:n,sourceY:o,targetX:r,targetY:s}),w=e.isInternal?void 0:t;return(0,L.jsx)(xi,{id:w,path:b,labelX:x,labelY:S,label:i,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:m,markerStart:y,interactionWidth:g})})}var E0=Wf({isInternal:!1}),Yf=Wf({isInternal:!0});E0.displayName="StraightEdge";Yf.displayName="StraightEdgeInternal";function Uf(e){return(0,$.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:s,sourcePosition:i=ee.Bottom,targetPosition:a=ee.Top,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:m,style:y,markerEnd:g,markerStart:b,pathOptions:x,interactionWidth:S})=>{let[w,v,_]=ii({sourceX:n,sourceY:o,sourcePosition:i,targetX:r,targetY:s,targetPosition:a,curvature:x?.curvature}),N=e.isInternal?void 0:t;return(0,L.jsx)(xi,{id:N,path:w,labelX:v,labelY:_,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:m,style:y,markerEnd:g,markerStart:b,interactionWidth:S})})}var C0=Uf({isInternal:!1}),jf=Uf({isInternal:!0});C0.displayName="BezierEdge";jf.displayName="BezierEdgeInternal";var uf={default:jf,straight:Yf,step:qf,smoothstep:Kf,simplebezier:zf},df={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},M0=(e,t,n)=>n===ee.Left?e-t:n===ee.Right?e+t:e,A0=(e,t,n)=>n===ee.Top?e-t:n===ee.Bottom?e+t:e,ff="react-flow__edgeupdater";function pf({position:e,centerX:t,centerY:n,radius:o=10,onMouseDown:r,onMouseEnter:s,onMouseOut:i,type:a}){return(0,L.jsx)("circle",{onMouseDown:r,onMouseEnter:s,onMouseOut:i,className:Ae([ff,`${ff}-${a}`]),cx:M0(t,o,e),cy:A0(n,o,e),r:o,stroke:"transparent",fill:"transparent"})}function T0({isReconnectable:e,reconnectRadius:t,edge:n,sourceX:o,sourceY:r,targetX:s,targetY:i,sourcePosition:a,targetPosition:l,onReconnect:c,onReconnectStart:d,onReconnectEnd:f,setReconnecting:u,setUpdateHover:m}){let y=Ee(),g=(v,_)=>{if(v.button!==0)return;let{autoPanOnConnect:N,domNode:A,connectionMode:C,connectionRadius:I,lib:W,onConnectStart:z,cancelConnection:V,nodeLookup:K,rfId:k,panBy:T,updateConnection:M}=y.getState(),D=_.type==="target",R=(q,j)=>{u(!1),f?.(q,n,_.type,j)},P=q=>c?.(n,q),F=(q,j)=>{u(!0),d?.(v,n,_.type),z?.(q,j)};di.onPointerDown(v.nativeEvent,{autoPanOnConnect:N,connectionMode:C,connectionRadius:I,domNode:A,handleId:_.id,nodeId:_.nodeId,nodeLookup:K,isTarget:D,edgeUpdaterType:_.type,lib:W,flowId:k,cancelConnection:V,panBy:T,isValidConnection:(...q)=>y.getState().isValidConnection?.(...q)??!0,onConnect:P,onConnectStart:F,onConnectEnd:(...q)=>y.getState().onConnectEnd?.(...q),onReconnectEnd:R,updateConnection:M,getTransform:()=>y.getState().transform,getFromHandle:()=>y.getState().connection.fromHandle,dragThreshold:y.getState().connectionDragThreshold,handleDomNode:v.currentTarget})},b=v=>g(v,{nodeId:n.target,id:n.targetHandle??null,type:"target"}),x=v=>g(v,{nodeId:n.source,id:n.sourceHandle??null,type:"source"}),S=()=>m(!0),w=()=>m(!1);return(0,L.jsxs)(L.Fragment,{children:[(e===!0||e==="source")&&(0,L.jsx)(pf,{position:a,centerX:o,centerY:r,radius:t,onMouseDown:b,onMouseEnter:S,onMouseOut:w,type:"source"}),(e===!0||e==="target")&&(0,L.jsx)(pf,{position:l,centerX:s,centerY:i,radius:t,onMouseDown:x,onMouseEnter:S,onMouseOut:w,type:"target"})]})}function I0({id:e,edgesFocusable:t,edgesReconnectable:n,elementsSelectable:o,onClick:r,onDoubleClick:s,onContextMenu:i,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:m,rfId:y,edgeTypes:g,noPanClassName:b,onError:x,disableKeyboardA11y:S}){let w=be(Q=>Q.edgeLookup.get(e)),v=be(Q=>Q.defaultEdgeOptions);w=v?{...v,...w}:w;let _=w.type||"default",N=g?.[_]||uf[_];N===void 0&&(x?.("011",tt.error011(_)),_="default",N=g?.default||uf.default);let A=!!(w.focusable||t&&typeof w.focusable>"u"),C=typeof f<"u"&&(w.reconnectable||n&&typeof w.reconnectable>"u"),I=!!(w.selectable||o&&typeof w.selectable>"u"),W=(0,$.useRef)(null),[z,V]=(0,$.useState)(!1),[K,k]=(0,$.useState)(!1),T=Ee(),{zIndex:M=w.zIndex,sourceX:D,sourceY:R,targetX:P,targetY:F,sourcePosition:q,targetPosition:j}=be((0,$.useCallback)(Q=>{let ne=Q.nodeLookup.get(w.source),le=Q.nodeLookup.get(w.target);if(!ne||!le)return df;let pe=fd({id:e,sourceNode:ne,targetNode:le,sourceHandle:w.sourceHandle||null,targetHandle:w.targetHandle||null,connectionMode:Q.connectionMode,onError:x}),we=cd({selected:w.selected,zIndex:w.zIndex,sourceNode:ne,targetNode:le,elevateOnSelect:Q.elevateEdgesOnSelect,zIndexMode:Q.zIndexMode});return{...pe||df,zIndex:we}},[w.source,w.target,w.sourceHandle,w.targetHandle,w.selected,w.zIndex,x]),Ce),te=(0,$.useMemo)(()=>w.markerStart?`url('#${li(w.markerStart,y)}')`:void 0,[w.markerStart,y]),G=(0,$.useMemo)(()=>w.markerEnd?`url('#${li(w.markerEnd,y)}')`:void 0,[w.markerEnd,y]);if(w.hidden||D===null||R===null||P===null||F===null)return null;let re=Q=>{let{addSelectedEdges:ne,unselectNodesAndEdges:le,multiSelectionActive:pe}=T.getState();I&&(T.setState({nodesSelectionActive:!1}),w.selected&&pe?(le({nodes:[],edges:[w]}),W.current?.blur()):ne([e])),r&&r(Q,w)},ae=s?Q=>{s(Q,{...w})}:void 0,oe=i?Q=>{i(Q,{...w})}:void 0,B=a?Q=>{a(Q,{...w})}:void 0,Z=l?Q=>{l(Q,{...w})}:void 0,se=c?Q=>{c(Q,{...w})}:void 0,ie=Q=>{if(!S&&il.includes(Q.key)&&I){let{unselectNodesAndEdges:ne,addSelectedEdges:le}=T.getState();Q.key==="Escape"?(W.current?.blur(),ne({edges:[w]})):le([e])}};return(0,L.jsx)("svg",{style:{zIndex:M},children:(0,L.jsxs)("g",{className:Ae(["react-flow__edge",`react-flow__edge-${_}`,w.className,b,{selected:w.selected,animated:w.animated,inactive:!I&&!r,updating:z,selectable:I}]),onClick:re,onDoubleClick:ae,onContextMenu:oe,onMouseEnter:B,onMouseMove:Z,onMouseLeave:se,onKeyDown:A?ie:void 0,tabIndex:A?0:void 0,role:w.ariaRole??(A?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":w.ariaLabel===null?void 0:w.ariaLabel||`Edge from ${w.source} to ${w.target}`,"aria-describedby":A?`${vf}-${y}`:void 0,ref:W,...w.domAttributes,children:[!K&&(0,L.jsx)(N,{id:e,source:w.source,target:w.target,type:w.type,selected:w.selected,animated:w.animated,selectable:I,deletable:w.deletable??!0,label:w.label,labelStyle:w.labelStyle,labelShowBg:w.labelShowBg,labelBgStyle:w.labelBgStyle,labelBgPadding:w.labelBgPadding,labelBgBorderRadius:w.labelBgBorderRadius,sourceX:D,sourceY:R,targetX:P,targetY:F,sourcePosition:q,targetPosition:j,data:w.data,style:w.style,sourceHandleId:w.sourceHandle,targetHandleId:w.targetHandle,markerStart:te,markerEnd:G,pathOptions:"pathOptions"in w?w.pathOptions:void 0,interactionWidth:w.interactionWidth}),C&&(0,L.jsx)(T0,{edge:w,isReconnectable:C,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:m,sourceX:D,sourceY:R,targetX:P,targetY:F,sourcePosition:q,targetPosition:j,setUpdateHover:V,setReconnecting:k})]})})}var D0=(0,$.memo)(I0),O0=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function Xf({defaultMarkerColor:e,onlyRenderVisibleElements:t,rfId:n,edgeTypes:o,noPanClassName:r,onReconnect:s,onEdgeContextMenu:i,onEdgeMouseEnter:a,onEdgeMouseMove:l,onEdgeMouseLeave:c,onEdgeClick:d,reconnectRadius:f,onEdgeDoubleClick:u,onReconnectStart:m,onReconnectEnd:y,disableKeyboardA11y:g}){let{edgesFocusable:b,edgesReconnectable:x,elementsSelectable:S,onError:w}=be(O0,Ce),v=w0(t);return(0,L.jsxs)("div",{className:"react-flow__edges",children:[(0,L.jsx)(k0,{defaultColor:e,rfId:n}),v.map(_=>(0,L.jsx)(D0,{id:_,edgesFocusable:b,edgesReconnectable:x,elementsSelectable:S,noPanClassName:r,onReconnect:s,onContextMenu:i,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,onClick:d,reconnectRadius:f,onDoubleClick:u,onReconnectStart:m,onReconnectEnd:y,rfId:n,onError:w,edgeTypes:o,disableKeyboardA11y:g},_))]})}Xf.displayName="EdgeRenderer";var P0=(0,$.memo)(Xf),hf=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function $0({children:e}){let t=Ee(),n=(0,$.useRef)(null),[o]=(0,$.useState)(()=>t.getState().transform);return Cf(()=>{let r=null,s=()=>{let i=t.getState().transform;r&&i[0]===r[0]&&i[1]===r[1]&&i[2]===r[2]||(r=i,n.current&&(n.current.style.transform=hf(i)))};return s(),t.subscribe(s)},[t]),(0,L.jsx)("div",{ref:n,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:hf(o)},children:e})}function L0(e){let t=xr(),n=(0,$.useRef)(!1);(0,$.useEffect)(()=>{!n.current&&t.viewportInitialized&&e&&(setTimeout(()=>e(t),1),n.current=!0)},[e,t.viewportInitialized])}var R0=e=>e.panZoom?.syncViewport;function H0(e){let t=be(R0),n=Ee();return(0,$.useEffect)(()=>{e&&(t?.(e),n.setState({transform:[e.x,e.y,e.zoom]}))},[e,t]),null}function mf(e){return e.connection.inProgress?{...e.connection,to:go(e.connection.to,e.transform)}:{...e.connection}}function z0(e){return e?n=>{let o=mf(n);return e(o)}:mf}function B0(e){let t=z0(e);return be(t,Ce)}var V0=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function K0({containerStyle:e,style:t,type:n,component:o}){let{nodesConnectable:r,width:s,height:i,isValid:a,inProgress:l}=be(V0,Ce);return!(s&&r&&l)?null:(0,L.jsx)("svg",{style:e,width:s,height:i,className:"react-flow__connectionline react-flow__container",children:(0,L.jsx)("g",{className:Ae(["react-flow__connection",bl(a)]),children:(0,L.jsx)(Gf,{style:t,type:n,CustomComponent:o,isValid:a})})})}var Gf=({style:e,type:t=Ht.Bezier,CustomComponent:n,isValid:o})=>{let{inProgress:r,from:s,fromNode:i,fromHandle:a,fromPosition:l,to:c,toNode:d,toHandle:f,toPosition:u,pointer:m}=B0();if(!r)return;if(n)return(0,L.jsx)(n,{connectionLineType:t,connectionLineStyle:e,fromNode:i,fromHandle:a,fromX:s.x,fromY:s.y,toX:c.x,toY:c.y,fromPosition:l,toPosition:u,connectionStatus:bl(o),toNode:d,toHandle:f,pointer:m});let y="",g={sourceX:s.x,sourceY:s.y,sourcePosition:l,targetX:c.x,targetY:c.y,targetPosition:u};switch(t){case Ht.Bezier:[y]=ii(g);break;case Ht.SimpleBezier:[y]=Rf(g);break;case Ht.Step:[y]=yr({...g,borderRadius:0});break;case Ht.SmoothStep:[y]=yr(g);break;default:[y]=ai(g)}return(0,L.jsx)("path",{d:y,fill:"none",className:"react-flow__connection-path",style:e})};Gf.displayName="ConnectionLine";var F0={};function gf(e=F0){let t=(0,$.useRef)(e),n=Ee();(0,$.useEffect)(()=>{},[e])}function q0(){let e=Ee(),t=(0,$.useRef)(!1);(0,$.useEffect)(()=>{},[])}function Zf({nodeTypes:e,edgeTypes:t,onInit:n,onNodeClick:o,onEdgeClick:r,onNodeDoubleClick:s,onEdgeDoubleClick:i,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:d,onSelectionContextMenu:f,onSelectionStart:u,onSelectionEnd:m,connectionLineType:y,connectionLineStyle:g,connectionLineComponent:b,connectionLineContainerStyle:x,selectionKeyCode:S,selectionOnDrag:w,selectionMode:v,multiSelectionKeyCode:_,panActivationKeyCode:N,zoomActivationKeyCode:A,deleteKeyCode:C,onlyRenderVisibleElements:I,elementsSelectable:W,defaultViewport:z,translateExtent:V,minZoom:K,maxZoom:k,preventScrolling:T,defaultMarkerColor:M,zoomOnScroll:D,zoomOnPinch:R,panOnScroll:P,panOnScrollSpeed:F,panOnScrollMode:q,zoomOnDoubleClick:j,panOnDrag:te,autoPanOnSelection:G,onPaneClick:re,onPaneMouseEnter:ae,onPaneMouseMove:oe,onPaneMouseLeave:B,onPaneScroll:Z,onPaneContextMenu:se,paneClickDistance:ie,nodeClickDistance:Q,onEdgeContextMenu:ne,onEdgeMouseEnter:le,onEdgeMouseMove:pe,onEdgeMouseLeave:we,reconnectRadius:Te,onReconnect:Ze,onReconnectStart:xe,onReconnectEnd:nt,noDragClassName:ot,noWheelClassName:Zt,noPanClassName:St,disableKeyboardA11y:Nt,nodeExtent:qe,rfId:Qe,viewport:Ue,onViewportChange:zt,nodesDraggable:Ln}){return gf(e),gf(t),q0(),L0(n),H0(Ue),(0,L.jsx)(a0,{onPaneClick:re,onPaneMouseEnter:ae,onPaneMouseMove:oe,onPaneMouseLeave:B,onPaneContextMenu:se,onPaneScroll:Z,paneClickDistance:ie,deleteKeyCode:C,selectionKeyCode:S,selectionOnDrag:w,selectionMode:v,onSelectionStart:u,onSelectionEnd:m,multiSelectionKeyCode:_,panActivationKeyCode:N,zoomActivationKeyCode:A,elementsSelectable:W,zoomOnScroll:D,zoomOnPinch:R,zoomOnDoubleClick:j,panOnScroll:P,panOnScrollSpeed:F,panOnScrollMode:q,panOnDrag:te,autoPanOnSelection:G,defaultViewport:z,translateExtent:V,minZoom:K,maxZoom:k,onSelectionContextMenu:f,preventScrolling:T,noDragClassName:ot,noWheelClassName:Zt,noPanClassName:St,disableKeyboardA11y:Nt,onViewportChange:zt,isControlledViewport:!!Ue,children:(0,L.jsxs)($0,{children:[(0,L.jsx)(P0,{edgeTypes:t,onEdgeClick:r,onEdgeDoubleClick:i,onReconnect:Ze,onReconnectStart:xe,onReconnectEnd:nt,onlyRenderVisibleElements:I,onEdgeContextMenu:ne,onEdgeMouseEnter:le,onEdgeMouseMove:pe,onEdgeMouseLeave:we,reconnectRadius:Te,defaultMarkerColor:M,noPanClassName:St,disableKeyboardA11y:Nt,rfId:Qe}),(0,L.jsx)(K0,{style:g,type:y,component:b,containerStyle:x}),(0,L.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,L.jsx)(g0,{nodeTypes:e,onNodeClick:o,onNodeDoubleClick:s,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:d,nodeClickDistance:Q,onlyRenderVisibleElements:I,noPanClassName:St,noDragClassName:ot,disableKeyboardA11y:Nt,nodeExtent:qe,rfId:Qe,nodesDraggable:Ln}),(0,L.jsx)("div",{className:"react-flow__viewport-portal"})]})})}Zf.displayName="GraphView";var W0=(0,$.memo)(Zf),Y0=ml("React Flow","https://reactflow.dev/"),wf=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:s,fitView:i,fitViewOptions:a,minZoom:l=.5,maxZoom:c=2,nodeOrigin:d,nodeExtent:f,zIndexMode:u="basic"}={})=>{let m=new Map,y=new Map,g=new Map,b=new Map,x=o??t??[],S=n??e??[],w=d??[0,0],v=f??fo;Ml(g,b,x);let{nodesInitialized:_}=ci(S,m,y,{nodeOrigin:w,nodeExtent:v,zIndexMode:u}),N=[0,0,1];if(i&&r&&s){let A=po(m,{filter:z=>!!((z.width||z.initialWidth)&&(z.height||z.initialHeight))}),{x:C,y:I,zoom:W}=wr(A,r,s,l,c,a?.padding??.1);N=[C,I,W]}return{rfId:"1",width:r??0,height:s??0,transform:N,nodes:S,nodesInitialized:_,nodeLookup:m,parentLookup:y,edges:x,edgeLookup:b,connectionLookup:g,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:n!==void 0,hasDefaultEdges:o!==void 0,panZoom:null,minZoom:l,maxZoom:c,translateExtent:fo,nodeExtent:v,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:un.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:w,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:i??!1,fitViewOptions:a,fitViewResolver:null,connection:{...ll},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:Y0,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:al,zIndexMode:u,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},U0=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:s,fitView:i,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:d,nodeExtent:f,zIndexMode:u})=>Wd((m,y)=>{async function g(){let{nodeLookup:b,panZoom:x,fitViewOptions:S,fitViewResolver:w,width:v,height:_,minZoom:N,maxZoom:A}=y();x&&(await od({nodes:b,width:v,height:_,panZoom:x,minZoom:N,maxZoom:A},S),w?.resolve(!0),m({fitViewResolver:null}))}return{...wf({nodes:e,edges:t,width:r,height:s,fitView:i,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:d,nodeExtent:f,defaultNodes:n,defaultEdges:o,zIndexMode:u}),setNodes:b=>{let{nodeLookup:x,parentLookup:S,nodeOrigin:w,nodeExtent:v,elevateNodesOnSelect:_,fitViewQueued:N,zIndexMode:A,nodesSelectionActive:C}=y(),{nodesInitialized:I,hasSelectedNodes:W}=ci(b,x,S,{nodeOrigin:w,nodeExtent:v,elevateNodesOnSelect:_,checkEquality:!0,zIndexMode:A}),z=C&&W;N&&I?(g(),m({nodes:b,nodesInitialized:I,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:z})):m({nodes:b,nodesInitialized:I,nodesSelectionActive:z})},setEdges:b=>{let{connectionLookup:x,edgeLookup:S}=y();Ml(x,S,b),m({edges:b})},setDefaultNodesAndEdges:(b,x)=>{if(b){let{setNodes:S}=y();S(b),m({hasDefaultNodes:!0})}if(x){let{setEdges:S}=y();S(x),m({hasDefaultEdges:!0})}},updateNodeInternals:b=>{let{triggerNodeChanges:x,nodeLookup:S,parentLookup:w,domNode:v,nodeOrigin:_,nodeExtent:N,debug:A,fitViewQueued:C,zIndexMode:I}=y(),{changes:W,updatedInternals:z}=wd(b,S,w,v,_,N,I);z&&(md(S,w,{nodeOrigin:_,nodeExtent:N,zIndexMode:I}),C?(g(),m({fitViewQueued:!1,fitViewOptions:void 0})):m({}),W?.length>0&&(A&&console.log("React Flow: trigger node changes",W),x?.(W)))},updateNodePositions:(b,x=!1)=>{let S=[],w=[],{nodeLookup:v,triggerNodeChanges:_,connection:N,updateConnection:A,onNodesChangeMiddlewareMap:C}=y();for(let[I,W]of b){let z=v.get(I),V=!!(z?.expandParent&&z?.parentId&&W?.position),K={id:I,type:"position",position:V?{x:Math.max(0,W.position.x),y:Math.max(0,W.position.y)}:W.position,dragging:x};if(z&&N.inProgress&&N.fromNode.id===z.id){let k=dn(z,N.fromHandle,ee.Left,!0);A({...N,from:k})}V&&z.parentId&&S.push({id:I,parentId:z.parentId,rect:{...W.internals.positionAbsolute,width:W.measured.width??0,height:W.measured.height??0}}),w.push(K)}if(S.length>0){let{parentLookup:I,nodeOrigin:W}=y(),z=ui(S,v,I,W);w.push(...z)}for(let I of C.values())w=I(w);_(w)},triggerNodeChanges:b=>{let{onNodesChange:x,setNodes:S,nodes:w,hasDefaultNodes:v,debug:_}=y();if(b?.length){if(v){let N=Nf(b,w);S(N)}_&&console.log("React Flow: trigger node changes",b),x?.(b)}},triggerEdgeChanges:b=>{let{onEdgesChange:x,setEdges:S,edges:w,hasDefaultEdges:v,debug:_}=y();if(b?.length){if(v){let N=_f(b,w);S(N)}_&&console.log("React Flow: trigger edge changes",b),x?.(b)}},addSelectedNodes:b=>{let{multiSelectionActive:x,edgeLookup:S,nodeLookup:w,triggerNodeChanges:v,triggerEdgeChanges:_}=y();if(x){let N=b.map(A=>$n(A,!0));v(N);return}v(bo(w,new Set([...b]))),_(bo(S))},addSelectedEdges:b=>{let{multiSelectionActive:x,edgeLookup:S,nodeLookup:w,triggerNodeChanges:v,triggerEdgeChanges:_}=y();if(x){let N=b.map(A=>$n(A,!0));_(N);return}_(bo(S,new Set([...b]))),v(bo(w,new Set))},unselectNodesAndEdges:({nodes:b,edges:x}={})=>{let{edges:S,nodes:w,nodeLookup:v,triggerNodeChanges:_,triggerEdgeChanges:N}=y(),A=b||w,C=x||S,I=[];for(let z of A)z.selected&&I.push($n(z.id,!1));let W=[];for(let z of C)z.selected&&W.push($n(z.id,!1));_(I),N(W)},setMinZoom:b=>{let{panZoom:x,maxZoom:S}=y();x?.setScaleExtent([b,S]),m({minZoom:b})},setMaxZoom:b=>{let{panZoom:x,minZoom:S}=y();x?.setScaleExtent([S,b]),m({maxZoom:b})},setTranslateExtent:b=>{y().panZoom?.setTranslateExtent(b),m({translateExtent:b})},resetSelectedElements:()=>{let{edges:b,nodes:x,triggerNodeChanges:S,triggerEdgeChanges:w,elementsSelectable:v}=y();if(!v)return;let _=x.reduce((A,C)=>C.selected?[...A,$n(C.id,!1)]:A,[]),N=b.reduce((A,C)=>C.selected?[...A,$n(C.id,!1)]:A,[]);S(_),w(N)},setNodeExtent:b=>{let{nodes:x,nodeLookup:S,parentLookup:w,nodeOrigin:v,elevateNodesOnSelect:_,nodeExtent:N,zIndexMode:A}=y();b[0][0]===N[0][0]&&b[0][1]===N[0][1]&&b[1][0]===N[1][0]&&b[1][1]===N[1][1]||(ci(x,S,w,{nodeOrigin:v,nodeExtent:b,elevateNodesOnSelect:_,checkEquality:!1,zIndexMode:A}),m({nodeExtent:b}))},panBy:b=>{let{transform:x,width:S,height:w,panZoom:v,translateExtent:_}=y();return yd({delta:b,panZoom:v,transform:x,translateExtent:_,width:S,height:w})},setCenter:async(b,x,S)=>{let{width:w,height:v,maxZoom:_,panZoom:N}=y();if(!N)return!1;let A=typeof S?.zoom<"u"?S.zoom:_;return await N.setViewport({x:w/2-b*A,y:v/2-x*A,zoom:A},{duration:S?.duration,ease:S?.ease,interpolate:S?.interpolate}),!0},cancelConnection:()=>{m({connection:{...ll}})},updateConnection:b=>{m({connection:b})},reset:()=>m({...wf()})}},Object.is);function Ll({initialNodes:e,initialEdges:t,defaultNodes:n,defaultEdges:o,initialWidth:r,initialHeight:s,initialMinZoom:i,initialMaxZoom:a,initialFitViewOptions:l,fitView:c,nodeOrigin:d,nodeExtent:f,zIndexMode:u,children:m}){let[y]=(0,$.useState)(()=>U0({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:s,fitView:c,minZoom:i,maxZoom:a,fitViewOptions:l,nodeOrigin:d,nodeExtent:f,zIndexMode:u}));return(0,L.jsx)(ub,{value:y,children:(0,L.jsx)(Ob,{children:(0,L.jsx)(jb,{children:m})})})}function j0({children:e,nodes:t,edges:n,defaultNodes:o,defaultEdges:r,width:s,height:i,fitView:a,fitViewOptions:l,minZoom:c,maxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:m}){return(0,$.useContext)(wi)?(0,L.jsx)(L.Fragment,{children:e}):(0,L.jsx)(Ll,{initialNodes:t,initialEdges:n,defaultNodes:o,defaultEdges:r,initialWidth:s,initialHeight:i,fitView:a,initialFitViewOptions:l,initialMinZoom:c,initialMaxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:m,children:e})}var X0={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function G0({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,className:r,nodeTypes:s,edgeTypes:i,onNodeClick:a,onEdgeClick:l,onInit:c,onMove:d,onMoveStart:f,onMoveEnd:u,onConnect:m,onConnectStart:y,onConnectEnd:g,onClickConnectStart:b,onClickConnectEnd:x,onNodeMouseEnter:S,onNodeMouseMove:w,onNodeMouseLeave:v,onNodeContextMenu:_,onNodeDoubleClick:N,onNodeDragStart:A,onNodeDrag:C,onNodeDragStop:I,onNodesDelete:W,onEdgesDelete:z,onDelete:V,onSelectionChange:K,onSelectionDragStart:k,onSelectionDrag:T,onSelectionDragStop:M,onSelectionContextMenu:D,onSelectionStart:R,onSelectionEnd:P,onBeforeDelete:F,connectionMode:q,connectionLineType:j=Ht.Bezier,connectionLineStyle:te,connectionLineComponent:G,connectionLineContainerStyle:re,deleteKeyCode:ae="Backspace",selectionKeyCode:oe="Shift",selectionOnDrag:B=!1,selectionMode:Z=In.Full,panActivationKeyCode:se="Space",multiSelectionKeyCode:ie=wo()?"Meta":"Control",zoomActivationKeyCode:Q=wo()?"Meta":"Control",snapToGrid:ne,snapGrid:le,onlyRenderVisibleElements:pe=!1,selectNodesOnDrag:we,nodesDraggable:Te,autoPanOnNodeFocus:Ze,nodesConnectable:xe,nodesFocusable:nt,nodeOrigin:ot=kf,edgesFocusable:Zt,edgesReconnectable:St,elementsSelectable:Nt=!0,defaultViewport:qe=Sb,minZoom:Qe=.5,maxZoom:Ue=2,translateExtent:zt=fo,preventScrolling:Ln=!0,nodeExtent:Rn,defaultMarkerColor:Se="#b1b1b7",zoomOnScroll:Hn=!0,zoomOnPinch:kr=!0,panOnScroll:Sr=!1,panOnScrollSpeed:Ei=.5,panOnScrollMode:vo=Xt.Free,zoomOnDoubleClick:Pe=!0,panOnDrag:rt=!0,onPaneClick:Nr,onPaneMouseEnter:Ne,onPaneMouseMove:ko,onPaneMouseLeave:_r,onPaneScroll:So,onPaneContextMenu:Er,paneClickDistance:No=1,nodeClickDistance:_o=0,children:Eo,onReconnect:Co,onReconnectStart:Mo,onReconnectEnd:Ci,onEdgeContextMenu:Ao,onEdgeDoubleClick:Mi,onEdgeMouseEnter:_t,onEdgeMouseMove:hn,onEdgeMouseLeave:Cr,reconnectRadius:Mr=10,onNodesChange:Ar,onEdgesChange:Tr,noDragClassName:To="nodrag",noWheelClassName:_e="nowheel",noPanClassName:Io="nopan",fitView:mn,fitViewOptions:Do,connectOnClick:gn,attributionPosition:Et,proOptions:We,defaultEdgeOptions:wn,elevateNodesOnSelect:ze=!0,elevateEdgesOnSelect:Ie=!1,disableKeyboardA11y:Ir=!1,autoPanOnConnect:Ai,autoPanOnNodeDrag:Ti,autoPanOnSelection:zn=!0,autoPanSpeed:Ii,connectionRadius:Dr,isValidConnection:Di,onError:He,style:Y,id:Or,nodeDragThreshold:Oo,connectionDragThreshold:Pr,viewport:$r,onViewportChange:Lr,width:Rr,height:ye,colorMode:Oi="light",debug:Pi,onScroll:Hr,ariaLabelConfig:yn,zIndexMode:bn="basic",...Bn},$i){let Ct=Or||"1",he=Cb(Oi),Li=(0,$.useCallback)(zr=>{zr.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),Hr?.(zr)},[Hr]);return(0,L.jsx)("div",{"data-testid":"rf__wrapper",...Bn,onScroll:Li,style:{...Y,...X0},ref:$i,className:Ae(["react-flow",r,he]),id:Or,role:"application",children:(0,L.jsxs)(j0,{nodes:e,edges:t,width:Rr,height:ye,fitView:mn,fitViewOptions:Do,minZoom:Qe,maxZoom:Ue,nodeOrigin:ot,nodeExtent:Rn,zIndexMode:bn,children:[(0,L.jsx)(Eb,{nodes:e,edges:t,defaultNodes:n,defaultEdges:o,onConnect:m,onConnectStart:y,onConnectEnd:g,onClickConnectStart:b,onClickConnectEnd:x,nodesDraggable:Te,autoPanOnNodeFocus:Ze,nodesConnectable:xe,nodesFocusable:nt,edgesFocusable:Zt,edgesReconnectable:St,elementsSelectable:Nt,elevateNodesOnSelect:ze,elevateEdgesOnSelect:Ie,minZoom:Qe,maxZoom:Ue,nodeExtent:Rn,onNodesChange:Ar,onEdgesChange:Tr,snapToGrid:ne,snapGrid:le,connectionMode:q,translateExtent:zt,connectOnClick:gn,defaultEdgeOptions:wn,fitView:mn,fitViewOptions:Do,onNodesDelete:W,onEdgesDelete:z,onDelete:V,onNodeDragStart:A,onNodeDrag:C,onNodeDragStop:I,onSelectionDrag:T,onSelectionDragStart:k,onSelectionDragStop:M,onMove:d,onMoveStart:f,onMoveEnd:u,noPanClassName:Io,nodeOrigin:ot,rfId:Ct,autoPanOnConnect:Ai,autoPanOnNodeDrag:Ti,autoPanSpeed:Ii,onError:He,connectionRadius:Dr,isValidConnection:Di,selectNodesOnDrag:we,nodeDragThreshold:Oo,connectionDragThreshold:Pr,onBeforeDelete:F,debug:Pi,ariaLabelConfig:yn,zIndexMode:bn}),(0,L.jsx)(W0,{onInit:c,onNodeClick:a,onEdgeClick:l,onNodeMouseEnter:S,onNodeMouseMove:w,onNodeMouseLeave:v,onNodeContextMenu:_,onNodeDoubleClick:N,nodeTypes:s,edgeTypes:i,connectionLineType:j,connectionLineStyle:te,connectionLineComponent:G,connectionLineContainerStyle:re,selectionKeyCode:oe,selectionOnDrag:B,selectionMode:Z,deleteKeyCode:ae,multiSelectionKeyCode:ie,panActivationKeyCode:se,zoomActivationKeyCode:Q,onlyRenderVisibleElements:pe,defaultViewport:qe,translateExtent:zt,minZoom:Qe,maxZoom:Ue,preventScrolling:Ln,zoomOnScroll:Hn,zoomOnPinch:kr,zoomOnDoubleClick:Pe,panOnScroll:Sr,panOnScrollSpeed:Ei,panOnScrollMode:vo,panOnDrag:rt,autoPanOnSelection:zn,onPaneClick:Nr,onPaneMouseEnter:Ne,onPaneMouseMove:ko,onPaneMouseLeave:_r,onPaneScroll:So,onPaneContextMenu:Er,paneClickDistance:No,nodeClickDistance:_o,onSelectionContextMenu:D,onSelectionStart:R,onSelectionEnd:P,onReconnect:Co,onReconnectStart:Mo,onReconnectEnd:Ci,onEdgeContextMenu:Ao,onEdgeDoubleClick:Mi,onEdgeMouseEnter:_t,onEdgeMouseMove:hn,onEdgeMouseLeave:Cr,reconnectRadius:Mr,defaultMarkerColor:Se,noDragClassName:To,noWheelClassName:_e,noPanClassName:Io,rfId:Ct,disableKeyboardA11y:Ir,nodeExtent:Rn,viewport:$r,onViewportChange:Lr,nodesDraggable:Te}),(0,L.jsx)(kb,{onSelectionChange:K}),Eo,(0,L.jsx)(wb,{proOptions:We,position:Et}),(0,L.jsx)(gb,{rfId:Ct,disableKeyboardA11y:Ir})]})})}var Qf=Ef(G0);function Jf(e){let[t,n]=(0,$.useState)(e),o=(0,$.useCallback)(r=>n(s=>Nf(r,s)),[]);return[t,n,o]}function ep(e){let[t,n]=(0,$.useState)(e),o=(0,$.useCallback)(r=>n(s=>_f(r,s)),[]);return[t,n,o]}var FE=tt.error014();function Z0({dimensions:e,lineWidth:t,variant:n,className:o}){return(0,L.jsx)("path",{strokeWidth:t,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:Ae(["react-flow__background-pattern",n,o])})}function Q0({radius:e,className:t}){return(0,L.jsx)("circle",{cx:e,cy:e,r:e,className:Ae(["react-flow__background-pattern","dots",t])})}var pn;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(pn||(pn={}));var J0={[pn.Dots]:1,[pn.Lines]:1,[pn.Cross]:6},ex=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function tp({id:e,variant:t=pn.Dots,gap:n=20,size:o,lineWidth:r=1,offset:s=0,color:i,bgColor:a,style:l,className:c,patternClassName:d}){let f=(0,$.useRef)(null),{transform:u,patternId:m}=be(ex,Ce),y=o||J0[t],g=t===pn.Dots,b=t===pn.Cross,x=Array.isArray(n)?n:[n,n],S=[x[0]*u[2]||1,x[1]*u[2]||1],w=y*u[2],v=Array.isArray(s)?s:[s,s],_=b?[w,w]:S,N=[v[0]*u[2]+_[0]/2,v[1]*u[2]+_[1]/2],A=`${m}${e||""}`;return(0,L.jsxs)("svg",{className:Ae(["react-flow__background",c]),style:{...l,...bi,"--xy-background-color-props":a,"--xy-background-pattern-color-props":i},ref:f,"data-testid":"rf__background",children:[(0,L.jsx)("pattern",{id:A,x:u[0]%S[0],y:u[1]%S[1],width:S[0],height:S[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${N[0]},-${N[1]})`,children:g?(0,L.jsx)(Q0,{radius:w/2,className:d}):(0,L.jsx)(Z0,{dimensions:_,lineWidth:r,variant:t,className:d})}),(0,L.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${A})`})]})}tp.displayName="Background";var np=(0,$.memo)(tp);function tx(){return(0,L.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,L.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function nx(){return(0,L.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,L.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function ox(){return(0,L.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,L.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function rx(){return(0,L.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,L.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function sx(){return(0,L.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,L.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function mi({children:e,className:t,...n}){return(0,L.jsx)("button",{type:"button",className:Ae(["react-flow__controls-button",t]),...n,children:e})}var ix=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function op({style:e,showZoom:t=!0,showFitView:n=!0,showInteractive:o=!0,fitViewOptions:r,onZoomIn:s,onZoomOut:i,onFitView:a,onInteractiveChange:l,className:c,children:d,position:f="bottom-left",orientation:u="vertical","aria-label":m}){let y=Ee(),{isInteractive:g,minZoomReached:b,maxZoomReached:x,ariaLabelConfig:S}=be(ix,Ce),{zoomIn:w,zoomOut:v,fitView:_}=xr(),N=()=>{w(),s?.()},A=()=>{v(),i?.()},C=()=>{_(r),a?.()},I=()=>{y.setState({nodesDraggable:!g,nodesConnectable:!g,elementsSelectable:!g}),l?.(!g)};return(0,L.jsxs)(yi,{className:Ae(["react-flow__controls",u==="horizontal"?"horizontal":"vertical",c]),position:f,style:e,"data-testid":"rf__controls","aria-label":m??S["controls.ariaLabel"],children:[t&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(mi,{onClick:N,className:"react-flow__controls-zoomin",title:S["controls.zoomIn.ariaLabel"],"aria-label":S["controls.zoomIn.ariaLabel"],disabled:x,children:(0,L.jsx)(tx,{})}),(0,L.jsx)(mi,{onClick:A,className:"react-flow__controls-zoomout",title:S["controls.zoomOut.ariaLabel"],"aria-label":S["controls.zoomOut.ariaLabel"],disabled:b,children:(0,L.jsx)(nx,{})})]}),n&&(0,L.jsx)(mi,{className:"react-flow__controls-fitview",onClick:C,title:S["controls.fitView.ariaLabel"],"aria-label":S["controls.fitView.ariaLabel"],children:(0,L.jsx)(ox,{})}),o&&(0,L.jsx)(mi,{className:"react-flow__controls-interactive",onClick:I,title:S["controls.interactive.ariaLabel"],"aria-label":S["controls.interactive.ariaLabel"],children:g?(0,L.jsx)(sx,{}):(0,L.jsx)(rx,{})}),d]})}op.displayName="Controls";var rp=(0,$.memo)(op);function ax({id:e,x:t,y:n,width:o,height:r,style:s,color:i,strokeColor:a,strokeWidth:l,className:c,borderRadius:d,shapeRendering:f,selected:u,onClick:m}){let{background:y,backgroundColor:g}=s||{},b=i||y||g;return(0,L.jsx)("rect",{className:Ae(["react-flow__minimap-node",{selected:u},c]),x:t,y:n,rx:d,ry:d,width:o,height:r,style:{fill:b,stroke:a,strokeWidth:l},shapeRendering:f,onClick:m?x=>m(x,e):void 0})}var lx=(0,$.memo)(ax),cx=e=>e.nodes.map(t=>t.id),Dl=e=>e instanceof Function?e:()=>e;function ux({nodeStrokeColor:e,nodeColor:t,nodeClassName:n="",nodeBorderRadius:o=5,nodeStrokeWidth:r,nodeComponent:s=lx,onClick:i}){let a=be(cx,Ce),l=Dl(t),c=Dl(e),d=Dl(n),f=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,L.jsx)(L.Fragment,{children:a.map(u=>(0,L.jsx)(fx,{id:u,nodeColorFunc:l,nodeStrokeColorFunc:c,nodeClassNameFunc:d,nodeBorderRadius:o,nodeStrokeWidth:r,NodeComponent:s,onClick:i,shapeRendering:f},u))})}function dx({id:e,nodeColorFunc:t,nodeStrokeColorFunc:n,nodeClassNameFunc:o,nodeBorderRadius:r,nodeStrokeWidth:s,shapeRendering:i,NodeComponent:a,onClick:l}){let{node:c,x:d,y:f,width:u,height:m}=be(y=>{let g=y.nodeLookup.get(e);if(!g)return{node:void 0,x:0,y:0,width:0,height:0};let b=g.internals.userNode,{x,y:S}=g.internals.positionAbsolute,{width:w,height:v}=lt(b);return{node:b,x,y:S,width:w,height:v}},Ce);return!c||c.hidden||!gl(c)?null:(0,L.jsx)(a,{x:d,y:f,width:u,height:m,style:c.style,selected:!!c.selected,className:o(c),color:t(c),borderRadius:r,strokeColor:n(c),strokeWidth:s,shapeRendering:i,onClick:l,id:c.id})}var fx=(0,$.memo)(dx),px=(0,$.memo)(ux),hx=200,mx=150,gx=e=>!e.hidden,wx=e=>{let t={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},n=!1;for(let o of e.nodeLookup.values())if(!o.hidden){n=!0;break}return{viewBB:t,boundingRect:n?pl(po(e.nodeLookup,{filter:gx}),t):t,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},yf=(e,t)=>e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height,yx=(e,t)=>yf(e.viewBB,t.viewBB)&&yf(e.boundingRect,t.boundingRect)&&e.rfId===t.rfId&&e.panZoom===t.panZoom&&e.translateExtent===t.translateExtent&&e.flowWidth===t.flowWidth&&e.flowHeight===t.flowHeight&&e.ariaLabelConfig===t.ariaLabelConfig,bx="react-flow__minimap-desc";function sp({style:e,className:t,nodeStrokeColor:n,nodeColor:o,nodeClassName:r="",nodeBorderRadius:s=5,nodeStrokeWidth:i,nodeComponent:a,bgColor:l,maskColor:c,maskStrokeColor:d,maskStrokeWidth:f,position:u="bottom-right",onClick:m,onNodeClick:y,pannable:g=!1,zoomable:b=!1,ariaLabel:x,inversePan:S,zoomStep:w=1,offsetScale:v=5}){let _=Ee(),N=(0,$.useRef)(null),{boundingRect:A,panZoom:C,viewBB:I,rfId:W,translateExtent:z,flowWidth:V,flowHeight:K,ariaLabelConfig:k}=be(wx,yx),T=e?.width??hx,M=e?.height??mx,D=A.width/T,R=A.height/M,P=Math.max(D,R),F=P*T,q=P*M,j=v*P,te=A.x-(F-A.width)/2-j,G=A.y-(q-A.height)/2-j,re=F+j*2,ae=q+j*2,oe=`${bx}-${W}`,B=(0,$.useRef)(0),Z=(0,$.useRef)();B.current=P,(0,$.useEffect)(()=>{let le=_.getState().panZoom;if(N.current&&le)return Z.current=_d({domNode:N.current,panZoom:le,getTransform:()=>_.getState().transform,getViewScale:()=>B.current}),()=>{Z.current?.destroy()}},[C]),(0,$.useEffect)(()=>{Z.current?.update({translateExtent:z,width:V,height:K,inversePan:S,pannable:g,zoomStep:w,zoomable:b})},[g,b,S,w,z,V,K]);let se=m?le=>{let[pe,we]=Z.current?.pointer(le)||[0,0];m(le,{x:pe,y:we})}:void 0,ie=(0,$.useCallback)((le,pe)=>{let we=_.getState().nodeLookup.get(pe).internals.userNode;y?.(le,we)},[y]),Q=y?ie:void 0,ne=x??k["minimap.ariaLabel"];return(0,L.jsx)(yi,{position:u,style:{...e,"--xy-minimap-background-color-props":typeof l=="string"?l:void 0,"--xy-minimap-mask-background-color-props":typeof c=="string"?c:void 0,"--xy-minimap-mask-stroke-color-props":typeof d=="string"?d:void 0,"--xy-minimap-mask-stroke-width-props":typeof f=="number"?f*P:void 0,"--xy-minimap-node-background-color-props":typeof o=="string"?o:void 0,"--xy-minimap-node-stroke-color-props":typeof n=="string"?n:void 0,"--xy-minimap-node-stroke-width-props":typeof i=="number"?i:void 0},className:Ae(["react-flow__minimap",t]),"data-testid":"rf__minimap",children:(0,L.jsxs)("svg",{width:T,height:M,viewBox:`${te} ${G} ${re} ${ae}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":oe,ref:N,onClick:se,children:[ne&&(0,L.jsx)("title",{id:oe,children:ne}),(0,L.jsx)(px,{onClick:Q,nodeColor:o,nodeStrokeColor:n,nodeBorderRadius:s,nodeClassName:r,nodeStrokeWidth:i,nodeComponent:a}),(0,L.jsx)("path",{className:"react-flow__minimap-mask",d:`M${te-j},${G-j}h${re+j*2}v${ae+j*2}h${-re-j*2}z
        M${I.x},${I.y}h${I.width}v${I.height}h${-I.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}sp.displayName="MiniMap";var qE=(0,$.memo)(sp),xx=e=>t=>e?`${Math.max(1/t.transform[2],1)}`:void 0,vx={[fn.Line]:"right",[fn.Handle]:"bottom-right"};function kx({nodeId:e,position:t,variant:n=fn.Handle,className:o,style:r=void 0,children:s,color:i,minWidth:a=10,minHeight:l=10,maxWidth:c=Number.MAX_VALUE,maxHeight:d=Number.MAX_VALUE,keepAspectRatio:f=!1,resizeDirection:u,autoScale:m=!0,shouldResize:y,onResizeStart:g,onResize:b,onResizeEnd:x}){let S=If(),w=typeof e=="string"?e:S,v=Ee(),_=(0,$.useRef)(null),N=n===fn.Handle,A=be((0,$.useCallback)(xx(N&&m),[N,m]),Ce),C=(0,$.useRef)(null),I=t??vx[n];(0,$.useEffect)(()=>{if(!(!_.current||!w))return C.current||(C.current=Td({domNode:_.current,nodeId:w,getStoreItems:()=>{let{nodeLookup:z,transform:V,snapGrid:K,snapToGrid:k,nodeOrigin:T,domNode:M}=v.getState();return{nodeLookup:z,transform:V,snapGrid:K,snapToGrid:k,nodeOrigin:T,paneDomNode:M}},onChange:(z,V)=>{let{triggerNodeChanges:K,nodeLookup:k,parentLookup:T,nodeOrigin:M}=v.getState(),D=[],R={x:z.x,y:z.y},P=k.get(w);if(P&&P.expandParent&&P.parentId){let F=P.origin??M,q=z.width??P.measured.width??0,j=z.height??P.measured.height??0,te={id:P.id,parentId:P.parentId,rect:{width:q,height:j,...wl({x:z.x??P.position.x,y:z.y??P.position.y},{width:q,height:j},P.parentId,k,F)}},G=ui([te],k,T,M);D.push(...G),R.x=z.x?Math.max(F[0]*q,z.x):void 0,R.y=z.y?Math.max(F[1]*j,z.y):void 0}if(R.x!==void 0&&R.y!==void 0){let F={id:w,type:"position",position:{...R}};D.push(F)}if(z.width!==void 0&&z.height!==void 0){let q={id:w,type:"dimensions",resizing:!0,setAttributes:u?u==="horizontal"?"width":"height":!0,dimensions:{width:z.width,height:z.height}};D.push(q)}for(let F of V){let q={...F,type:"position"};D.push(q)}K(D)},onEnd:({width:z,height:V})=>{let K={id:w,type:"dimensions",resizing:!1,dimensions:{width:z,height:V}};v.getState().triggerNodeChanges([K])}})),C.current.update({controlPosition:I,boundaries:{minWidth:a,minHeight:l,maxWidth:c,maxHeight:d},keepAspectRatio:f,resizeDirection:u,onResizeStart:g,onResize:b,onResizeEnd:x,shouldResize:y}),()=>{C.current?.destroy()}},[I,a,l,c,d,f,g,b,x,y]);let W=I.split("-");return(0,L.jsx)("div",{className:Ae(["react-flow__resize-control","nodrag",...W,n,o]),ref:_,style:{...r,scale:A,...i&&{[N?"backgroundColor":"borderColor"]:i}},children:s})}var WE=(0,$.memo)(kx);var ip=`/* this gets exported as style.css and can be used for the default theming */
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
`;var ap=`/* DSH Workflow Canvas \u2014 client styles. Colors come from DSH theme tokens (--dsw-alias-*). */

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
`;var lp=["start","end","answer","llm","template-transform","if-else","variable-assigner","code","http","agent","knowledge-retrieval"],cp=["equals","notEquals","contains","notContains","startsWith","endsWith","isEmpty","isNotEmpty","gt","lt","gte","lte"],up=["system","user","assistant"],dp=["GET","POST","PUT","PATCH","DELETE","HEAD"],_x="0.2.0";function Rl(e){if(Array.isArray(e.promptMessages)&&e.promptMessages.length>0)return e.promptMessages.map(o=>({role:o.role,text:o.text}));let t=[];typeof e.systemPrompt=="string"&&e.systemPrompt.trim()!==""&&t.push({role:"system",text:e.systemPrompt});let n=typeof e.prompt=="string"&&e.prompt.trim()!==""?e.prompt:"{{input}}";return t.push({role:"user",text:n}),t}function fp(){return{version:_x,kind:"app",app:{mode:"workflow",name:"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:[{id:"start_1",type:"start",position:{x:70,y:190},data:{kind:"start",title:"\u5F00\u59CB",input:"\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E Dify \u4E0E DSH \u7684\u5173\u7CFB\u3002"}},{id:"llm_1",type:"llm",position:{x:390,y:170},data:{kind:"llm",title:"LLM",systemPrompt:"\u4F60\u662F\u4E00\u540D\u4E25\u8C28\u3001\u7B80\u6D01\u7684\u6280\u672F\u52A9\u624B\u3002",prompt:"\u8BF7\u56DE\u7B54\uFF1A{{input}}"}},{id:"end_1",type:"end",position:{x:720,y:190},data:{kind:"end",title:"\u7ED3\u675F"}}],edges:[{id:"edge-start-llm",source:"start_1",target:"llm_1",sourceHandle:"out",targetHandle:"in"},{id:"edge-llm-end",source:"llm_1",target:"end_1",sourceHandle:"out",targetHandle:"in"}]}}}}var p=require("react/jsx-runtime"),vr="workflowCanvas",Hl="workflow-canvas",pp="application/workflow-canvas-node",gp=(0,H.createContext)({}),zl={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"\u4FDD\u5B58","toolbar.run":"\u8FD0\u884C","toolbar.stop":"\u505C\u6B62","toolbar.monitor":"\u76D1\u63A7","toolbar.knowledge":"\u77E5\u8BC6\u5E93","toolbar.reload":"\u91CD\u65B0\u52A0\u8F7D","toolbar.untitled":"\u65B0\u5DE5\u4F5C\u6D41","toolbar.dirty":"\u672A\u4FDD\u5B58","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.default":"\u9ED8\u8BA4\u6A21\u677F","toolbar.apps":"\u5DE5\u4F5C\u6D41","toolbar.new":"\u65B0\u5EFA","toolbar.duplicate":"\u590D\u5236","toolbar.duplicateConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u5C06\u590D\u5236\u5DF2\u4FDD\u5B58\u7248\u672C\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F","toolbar.delete":"\u5220\u9664","toolbar.undo":"\u64A4\u9500","toolbar.redo":"\u91CD\u505A","toolbar.deleteConfirm":"\u786E\u5B9A\u5220\u9664\u5F53\u524D\u5DE5\u4F5C\u6D41\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","toolbar.switchConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u5207\u6362\u5DE5\u4F5C\u6D41\uFF1F","toolbar.import":"\u5BFC\u5165 DSL","toolbar.export":"\u5BFC\u51FA DSL","toolbar.importConfirm":"\u5BFC\u5165 Dify DSL \u4F1A\u66FF\u6362\u5F53\u524D\u753B\u5E03\u5185\u5BB9\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5C06\u4E22\u5931\u3002","toolbar.imported":"\u5DF2\u5BFC\u5165 Dify DSL\uFF08\u5C1A\u672A\u4FDD\u5B58\uFF09","toolbar.exported":"\u5DF2\u5BFC\u51FA Dify DSL","toolbar.loading":"\u52A0\u8F7D\u4E2D\u2026","palette.title":"\u8282\u70B9","palette.start":"\u5F00\u59CB","palette.llm":"LLM","palette.agent":"Agent","palette.end":"\u7ED3\u675F","palette.answer":"\u56DE\u7B54","palette.startDesc":"\u5DE5\u4F5C\u6D41\u5165\u53E3\u4E0E\u7528\u6237\u8F93\u5165","palette.llmDesc":"\u8C03\u7528 DSH \u6A21\u578B","palette.endDesc":"\u8F93\u51FA\u6700\u7EC8\u7ED3\u679C","palette.answerDesc":"\u7EC8\u7AEF\u8F93\u51FA\u56DE\u7B54\u6587\u672C\uFF08Chatflow \u98CE\u683C\uFF09","palette.hint":"\u70B9\u51FB\u6216\u62D6\u62FD\u8282\u70B9\u5230\u753B\u5E03\uFF0C\u62D6\u62FD\u5706\u70B9\u8FDE\u7EBF\u3002\u9009\u4E2D\u8282\u70B9\u540E\u5728\u53F3\u4FA7\u7F16\u8F91\u3002","palette.clickHint":"\u70B9\u51FB\u6DFB\u52A0\u6216\u62D6\u62FD\u5230\u753B\u5E03","inspector.title":"\u8282\u70B9\u5C5E\u6027","inspector.empty":"\u9009\u62E9\u753B\u5E03\u4E0A\u7684\u8282\u70B9\u4EE5\u7F16\u8F91\u5C5E\u6027\u3002\u4E5F\u53EF\u4EE5\u7528 Backspace / Delete \u5220\u9664\u9009\u4E2D\u7684\u8282\u70B9\u6216\u8FDE\u7EBF\u3002","inspector.titleField":"\u8282\u70B9\u540D\u79F0","inspector.input":"\u7528\u6237\u8F93\u5165","inspector.systemPrompt":"System Prompt\uFF08\u53EF\u9009\uFF09","inspector.prompt":"Prompt \u6A21\u677F","inspector.promptHint":"\u4F7F\u7528 {{input}} \u5F15\u7528\u4E0A\u6E38\u8F93\u51FA\u7684\u6587\u672C\u3002","inspector.promptMessages":"\u63D0\u793A\u6D88\u606F","inspector.promptMessagesHint":"\u6BCF\u6761\u6D88\u606F\u90FD\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u7CFB\u7EDF\u6D88\u606F\u901A\u5E38\u653E\u5728\u6700\u524D\u9762\u3002","inspector.messageRole":"\u6D88\u606F\u89D2\u8272","inspector.roleSystem":"\u7CFB\u7EDF","inspector.roleUser":"\u7528\u6237","inspector.roleAssistant":"\u52A9\u624B","inspector.addMessage":"+ \u6DFB\u52A0\u6D88\u606F","inspector.addSystem":"+ \u7CFB\u7EDF","inspector.addUser":"+ \u7528\u6237","inspector.addAssistant":"+ \u52A9\u624B","inspector.moveMessageUp":"\u4E0A\u79FB","inspector.moveMessageDown":"\u4E0B\u79FB","inspector.removeMessage":"\u5220\u9664","inspector.model":"\u6A21\u578B","inspector.modelDefault":"DSH \u9ED8\u8BA4\u6A21\u578B","inspector.modelNone":"\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u6A21\u578B","inspector.endHint":"\u300C\u7ED3\u675F\u300D\u8282\u70B9\u4F1A\u628A\u4E0A\u6E38\u8F93\u51FA\u4F5C\u4E3A\u6700\u7EC8\u7ED3\u679C\u3002","inspector.answer":"\u56DE\u7B54\u5185\u5BB9","inspector.answerHint":"\u652F\u6301\u53D8\u91CF\uFF08\u5982 {{input}}\u3001{{#nodes.<id>.text#}}\uFF09\uFF1B\u300C\u56DE\u7B54\u300D\u662F\u7EC8\u7AEF\u8282\u70B9\uFF0C\u6CA1\u6709\u51FA\u7EBF\uFF1B\u53EF\u540C\u65F6\u5B58\u5728\u591A\u4E2A\u56DE\u7B54\u5206\u652F\u3002","inspector.delete":"\u5220\u9664\u8282\u70B9","inspector.runTo":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","inspector.runToHint":"\u4ECE\u300C\u5F00\u59CB\u300D\u6CBF\u5F53\u524D\u6709\u6548\u8DEF\u5F84\u6267\u884C\u5230\u672C\u8282\u70B9\uFF1B\u4E0D\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E5F\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","inspector.runSingle":"\u4EC5\u8FD0\u884C\u8282\u70B9","inspector.runSingleHint":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF0C\u4E0D\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF1B\u624B\u52A8\u63D0\u4F9B\u8F93\u5165\uFF0C\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","run.title":"\u8FD0\u884C\u7ED3\u679C","run.hint":"\u70B9\u51FB\u300C\u8FD0\u884C\u300D\u6267\u884C\u5DE5\u4F5C\u6D41\u3002","run.empty":"\uFF08\u6A21\u578B\u8FD4\u56DE\u4E3A\u7A7A\uFF09","run.clear":"\u6E05\u7A7A","run.history":"\u5386\u53F2","run.historyTitle":"\u8FD0\u884C\u5386\u53F2","run.historyView":"\u5386\u53F2\u8BB0\u5F55","run.historySuccess":"\u6210\u529F","run.historyFailed":"\u5931\u8D25","run.historyEmpty":"\u6682\u65E0\u8FD0\u884C\u5386\u53F2","run.historyStream":"\u6D41\u5F0F","run.clearHistory":"\u6E05\u7A7A\u5386\u53F2","run.clearHistoryConfirm":"\u786E\u5B9A\u6E05\u7A7A\u5F53\u524D\u5DE5\u4F5C\u6D41\u7684\u5168\u90E8\u8FD0\u884C\u5386\u53F2\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","run.backToResult":"\u8FD4\u56DE\u8FD0\u884C\u7ED3\u679C","run.previewOutput":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","run.previewHint":"\u4EC5\u6267\u884C\u5230\u8BE5\u8282\u70B9\uFF08\u672A\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","run.singleOutput":"\u4EC5\u8FD0\u884C\u8282\u70B9","run.singleHint":"\u4EC5\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF08\u672A\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","single.title":"\u4EC5\u8FD0\u884C\u8282\u70B9","single.desc":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF1B\u4E0D\u4F1A\u8FD0\u884C\u4E0A\u6E38\u6216\u4E0B\u6E38\u8282\u70B9\u3002","single.input":"\u8F93\u5165\uFF08\u4F5C\u4E3A\u8BE5\u8282\u70B9\u7684 input\uFF09","single.note":"\u4E0A\u6E38\u8282\u70B9\u8F93\u51FA\u4E0E\u53D8\u91CF\u4E0A\u4E0B\u6587\u4E3A\u7A7A\uFF1B\u5F15\u7528\u4E0A\u6E38\u8282\u70B9\u6216\u53D8\u91CF\u7684\u6A21\u677F\u53EF\u80FD\u62A5\u9519\u3002","single.run":"\u8FD0\u884C","single.cancel":"\u53D6\u6D88","run.stop":"\u505C\u6B62\u8FD0\u884C","run.cancelled":"\u8FD0\u884C\u5DF2\u53D6\u6D88","monitor.title":"\u8FD0\u884C\u76D1\u63A7","monitor.subtitle":"\u57FA\u4E8E\u4FDD\u7559\u7684\u8FD0\u884C\u5386\u53F2","monitor.retention":"\u6BCF\u5DE5\u4F5C\u6D41\u4FDD\u7559\u6700\u8FD1 20 \u6B21\u8FD0\u884C","monitor.refresh":"\u5237\u65B0","monitor.close":"\u5173\u95ED","monitor.loading":"\u6B63\u5728\u52A0\u8F7D\u76D1\u63A7\u6570\u636E\u2026","monitor.error":"\u76D1\u63A7\u6570\u636E\u52A0\u8F7D\u5931\u8D25","monitor.empty":"\u6682\u65E0\u8FD0\u884C\u6570\u636E","monitor.totalRuns":"\u603B\u8FD0\u884C\u6B21\u6570","monitor.successRate":"\u6210\u529F\u7387","monitor.avgDuration":"\u5E73\u5747\u8017\u65F6","monitor.totalTokens":"Token \u603B\u91CF","monitor.success":"\u6210\u529F","monitor.failed":"\u5931\u8D25","monitor.cancelled":"\u5DF2\u53D6\u6D88","monitor.appsWithRuns":"\u6709\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41","monitor.totalDuration":"\u603B\u8017\u65F6","monitor.inputTokens":"\u8F93\u5165","monitor.outputTokens":"\u8F93\u51FA","monitor.byWorkflow":"\u6309\u5DE5\u4F5C\u6D41","monitor.recentRuns":"\u6700\u8FD1\u8FD0\u884C","monitor.appColumn":"\u5DE5\u4F5C\u6D41","monitor.runs":"\u8FD0\u884C","monitor.rate":"\u6210\u529F\u7387","monitor.avg":"\u5E73\u5747\u8017\u65F6","monitor.tokens":"Token","monitor.lastRun":"\u6700\u8FD1\u8FD0\u884C","kb.title":"\u77E5\u8BC6\u5E93","kb.subtitle":"\u672C\u5730\u6587\u6863 \xB7 \u5206\u5757 \xB7 BM25 \u8BCD\u6CD5\u68C0\u7D22\uFF08v1\uFF09","kb.refresh":"\u5237\u65B0","kb.close":"\u5173\u95ED","kb.name":"\u540D\u79F0","kb.description":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","kb.create":"\u65B0\u5EFA\u77E5\u8BC6\u5E93","kb.empty":"\u8FD8\u6CA1\u6709\u77E5\u8BC6\u5E93\uFF0C\u5148\u521B\u5EFA\u4E00\u4E2A\u3002","kb.selectHint":"\u9009\u62E9\u5DE6\u4FA7\u7684\u77E5\u8BC6\u5E93\u67E5\u770B\u6587\u6863\u4E0E\u68C0\u7D22\u6D4B\u8BD5\u3002","kb.documents":"\u6587\u6863","kb.addDoc":"\u6DFB\u52A0\u6587\u6863","kb.docTitle":"\u6587\u6863\u6807\u9898\uFF08\u53EF\u9009\uFF09","kb.docText":"\u6587\u6863\u5185\u5BB9\uFF08\u7EAF\u6587\u672C\uFF09","kb.docTitlePlaceholder":"\u4F8B\u5982\uFF1A\u4EA7\u54C1\u8BF4\u660E","kb.docTextPlaceholder":"\u7C98\u8D34\u8981\u5165\u5E93\u7684\u7EAF\u6587\u672C\u5185\u5BB9\u2026","kb.docAdd":"\u6DFB\u52A0\u6587\u6863","kb.docDelete":"\u5220\u9664","kb.docDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u6587\u6863\uFF1F","kb.kbDelete":"\u5220\u9664\u77E5\u8BC6\u5E93","kb.kbDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u77E5\u8BC6\u5E93\u53CA\u5176\u5168\u90E8\u6587\u6863\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","kb.chunks":"\u5757","kb.noDocs":"\u6682\u65E0\u6587\u6863","kb.testTitle":"\u68C0\u7D22\u6D4B\u8BD5","kb.query":"\u67E5\u8BE2","kb.queryPlaceholder":"\u8F93\u5165\u8981\u68C0\u7D22\u7684\u95EE\u9898\u6216\u5173\u952E\u8BCD\u2026","kb.topK":"Top K","kb.search":"\u68C0\u7D22","kb.searching":"\u68C0\u7D22\u4E2D\u2026","kb.noHits":"\u6CA1\u6709\u547D\u4E2D\u7ED3\u679C","kb.score":"\u5F97\u5206","kb.totalChunks":"\u603B\u5757\u6570","kb.loading":"\u52A0\u8F7D\u4E2D\u2026","kb.nameRequired":"\u8BF7\u8F93\u5165\u77E5\u8BC6\u5E93\u540D\u79F0","kb.textRequired":"\u8BF7\u8F93\u5165\u6587\u6863\u5185\u5BB9","kb.queryRequired":"\u8BF7\u8F93\u5165\u67E5\u8BE2\u5185\u5BB9","kb.pickFile":"\u8BFB\u53D6\u6587\u672C\u6587\u4EF6","kb.pickFileHint":"\u652F\u6301 .txt / .md / .json / .csv / .log\uFF08\u2264300,000 \u5B57\u7B26\uFF09","kb.fileEmpty":"\u6587\u4EF6\u5185\u5BB9\u4E3A\u7A7A","kb.fileTooLarge":"\u6587\u4EF6\u8D85\u8FC7 300,000 \u5B57\u7B26\u4E0A\u9650","kb.fileReadFailed":"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25","run.step":"\u8282\u70B9","run.output":"\u6700\u7EC8\u8F93\u51FA","run.live":"\u5B9E\u65F6\u8F93\u51FA","run.liveWaiting":"\u7B49\u5F85\u6A21\u578B\u8F93\u51FA\u2026","run.reasoning":"\u63A8\u7406\u8FC7\u7A0B","run.nodeRunning":"\u6267\u884C\u4E2D\u2026","run.nodeDone":"\u5B8C\u6210","run.defaultInput":"\u8BF7\u8F93\u5165\u8981\u5904\u7406\u7684\u5185\u5BB9","run.confirmReload":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u91CD\u65B0\u52A0\u8F7D\uFF1F","status.loading":"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u2026","status.saved":"\u5DF2\u4FDD\u5B58","status.running":"\u6B63\u5728\u8FD0\u884C\u2026","status.runningTo":"\u6B63\u5728\u8FD0\u884C\u5230\u8282\u70B9","status.runningSingle":"\u6B63\u5728\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.done":"\u8FD0\u884C\u5B8C\u6210","status.ranTo":"\u5DF2\u8FD0\u884C\u5230\u8282\u70B9","status.ranSingle":"\u5DF2\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.dirty":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","palette.section.basic":"\u57FA\u7840","palette.section.model":"\u6A21\u578B","palette.section.logic":"\u903B\u8F91\u4E0E\u6570\u636E","palette.template":"\u6A21\u677F","palette.templateDesc":"\u62FC\u88C5\u6587\u672C\u4E0E\u53D8\u91CF","palette.ifElse":"\u6761\u4EF6\u5206\u652F","palette.ifElseDesc":"\u6309\u6761\u4EF6\u8D70 true / false \u5206\u652F","palette.assigner":"\u53D8\u91CF\u8D4B\u503C","palette.assignerDesc":"\u5199\u5165\u5DE5\u4F5C\u6D41\u53D8\u91CF\u4F9B\u4E0B\u6E38\u5F15\u7528","inspector.nodeId":"\u8282\u70B9 ID","inspector.template":"\u6A21\u677F","inspector.templateHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.text#}}\u3001{{#vars.<name>#}}\u3002","inspector.varHint":"\u53D8\u91CF\u5199\u6CD5\uFF1A{{input}} \u4E3A\u4E0A\u6E38\u8F93\u51FA\uFF1B{{#nodes.<id>.text#}} \u5F15\u7528\u8282\u70B9\u8F93\u51FA\uFF1B{{#vars.<name>#}} \u5F15\u7528\u53D8\u91CF\u3002","inspector.ifElseHint":"\u6761\u4EF6\u6210\u7ACB\u8D70 true \u51FA\u53E3\uFF0C\u5426\u5219\u8D70 false \u51FA\u53E3\u3002","inspector.logic":"\u6761\u4EF6\u7EC4\u5408","inspector.logicAnd":"\u5168\u90E8\u6EE1\u8DB3\uFF08AND\uFF09","inspector.logicOr":"\u4EFB\u4E00\u6EE1\u8DB3\uFF08OR\uFF09","inspector.condition":"\u6761\u4EF6","inspector.conditionLeft":"\u5DE6\u503C","inspector.conditionOperator":"\u6BD4\u8F83","inspector.conditionRight":"\u53F3\u503C","inspector.addCondition":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.remove":"\u5220\u9664","inspector.assignments":"\u53D8\u91CF\u8D4B\u503C","inspector.assignmentName":"\u53D8\u91CF\u540D","inspector.assignmentValue":"\u503C","inspector.addAssignment":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.assignerHint":"\u6309\u987A\u5E8F\u8D4B\u503C\uFF0C\u4E0B\u6E38\u53EF\u7528 {{#vars.<name>#}} \u8BFB\u53D6\u3002","operator.equals":"\u7B49\u4E8E","operator.notEquals":"\u4E0D\u7B49\u4E8E","operator.contains":"\u5305\u542B","operator.notContains":"\u4E0D\u5305\u542B","operator.startsWith":"\u5F00\u5934\u662F","operator.endsWith":"\u7ED3\u5C3E\u662F","operator.isEmpty":"\u4E3A\u7A7A","operator.isNotEmpty":"\u4E0D\u4E3A\u7A7A","operator.gt":"\u5927\u4E8E\uFF08\u6570\u5B57\uFF09","operator.lt":"\u5C0F\u4E8E\uFF08\u6570\u5B57\uFF09","operator.gte":"\u5927\u4E8E\u7B49\u4E8E","operator.lte":"\u5C0F\u4E8E\u7B49\u4E8E","run.variables":"\u53D8\u91CF","run.branchTrue":"true \u5206\u652F","run.branchFalse":"false \u5206\u652F","palette.section.code":"\u4EE3\u7801\u4E0E\u7F51\u7EDC","palette.code":"\u4EE3\u7801","palette.codeDesc":"\u8FD0\u884C Python / JavaScript \u7247\u6BB5","palette.http":"HTTP","palette.httpDesc":"\u53D1\u8D77\u53D7\u63A7 HTTP \u8BF7\u6C42","palette.agentDesc":"\u8FD0\u884C\u771F\u5B9E DSH Agent\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09","palette.section.knowledge":"\u77E5\u8BC6\u5E93","palette.knowledge":"\u77E5\u8BC6\u68C0\u7D22","palette.knowledgeDesc":"\u4ECE\u672C\u5730\u77E5\u8BC6\u5E93\u68C0\u7D22\u76F8\u5173\u6587\u6863\u5757","inspector.language":"\u8BED\u8A00","inspector.code":"\u4EE3\u7801","inspector.codeHint":"\u5B9A\u4E49 main(inputs) \u5E76\u8FD4\u56DE JSON \u53EF\u5E8F\u5217\u5316\u5BF9\u8C61\uFF1Binputs \u542B input\uFF08\u4E0A\u6E38\u6587\u672C\uFF09\u3001vars\uFF08\u5DE5\u4F5C\u6D41\u53D8\u91CF\uFF09\u3001nodes\uFF08\u5DF2\u6267\u884C\u8282\u70B9\u8F93\u51FA\uFF09\u3002","inspector.method":"\u65B9\u6CD5","inspector.url":"URL","inspector.headers":"Request Headers","inspector.headerName":"Header \u540D","inspector.headerValue":"\u503C","inspector.addHeader":"+ \u6DFB\u52A0 Header","inspector.body":"\u8BF7\u6C42\u4F53","inspector.timeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.httpHint":"URL / Header / Body \u652F\u6301\u53D8\u91CF\uFF1B\u4E0D\u8DDF\u968F\u91CD\u5B9A\u5411\uFF1B\u7981\u6B62\u8BBF\u95EE\u672C\u673A\u4E0E\u5185\u7F51\u5730\u5740\u3002","inspector.modelDefaultOption":"DSH \u9ED8\u8BA4\u6A21\u578B\uFF08\u8DDF\u968F\u8BBE\u7F6E\uFF09","inspector.modelOverrideHint":"\u7559\u7A7A\u5219\u4F7F\u7528 DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u9009\u62E9\u8282\u70B9\u7EA7\u6A21\u578B\u8986\u76D6\uFF0C\u5E76\u8BBE\u7F6E\u6E29\u5EA6\u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","inspector.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","inspector.maxTokens":"\u6700\u5927\u8F93\u51FA Token\uFF08\u53EF\u9009\uFF09","inspector.separateReasoning":"\u542F\u7528 <think> \u63A8\u7406\u6807\u7B7E\u5206\u79BB","inspector.separateReasoningHint":"\u5F00\u542F\u540E\uFF0C<think>\u2026</think> \u5185\u5BB9\u4ECE text \u79FB\u5165 reasoning_content\uFF1BDSH \u539F\u751F reasoning \u59CB\u7EC8\u5355\u72EC\u8F93\u51FA\u3002","inspector.llmParamsHint":"DSH LLM \u670D\u52A1\u5F53\u524D\u652F\u6301 temperature\u3001max_tokens\u3001reasoning_effort\uFF1Btop_p\u3001\u9891\u7387\u60E9\u7F5A\u3001\u5B58\u5728\u60E9\u7F5A\u3001stop \u76EE\u524D\u4E0D\u53EF\u7528\u3002","inspector.vars":"\u53EF\u7528\u53D8\u91CF","inspector.varInput":"\u4E0A\u6E38\u8F93\u51FA","inspector.varPrefix":"\u53D8\u91CF","inspector.copied":"\u5DF2\u590D\u5236\uFF1A","inspector.copyFailed":"\u590D\u5236\u5931\u8D25\uFF08\u526A\u8D34\u677F\u4E0D\u53EF\u7528\uFF09","inspector.copyVar":"\u70B9\u51FB\u590D\u5236\u5F15\u7528","inspector.agentTask":"\u4EFB\u52A1 / Prompt","inspector.agentTaskHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u4F1A\u4F5C\u4E3A\u7528\u6237\u6D88\u606F\u53D1\u9001\u7ED9 DSH Agent\u3002","inspector.agentPreset":"Agent Preset\uFF08\u53EF\u9009\uFF09","inspector.agentPresetHint":"\u7559\u7A7A\u4F7F\u7528\u90E8\u7F72\u9ED8\u8BA4\uFF08standard\uFF09\uFF1B\u4F8B\u5982 standard / minimal / ptc / cordis\uFF08\u4EE5\u672C\u673A preset \u4E3A\u51C6\uFF09\u3002","inspector.agentCwd":"\u5DE5\u4F5C\u76EE\u5F55\uFF08\u53EF\u9009\uFF09","inspector.agentCwdHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u5DE5\u4F5C\u76EE\u5F55\uFF1BAgent \u7684\u5DE5\u5177\u5C06\u5728\u6B64\u76EE\u5F55\u6267\u884C\u3002","inspector.agentTimeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.agentMaxSteps":"\u6700\u5927\u6B65\u6570\uFF08\u53EF\u9009\uFF0C\u8F6F\u4E0A\u9650\uFF09","inspector.agentModelNote":"Agent \u8282\u70B9\u652F\u6301\u8282\u70B9\u7EA7\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6\u8986\u76D6\uFF1B\u672A\u8BBE\u7F6E\u65F6\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\u3002","inspector.agentHint":"\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\u7B49\u5F85\uFF0C\u5728\u8D85\u65F6\u524D\u5230\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u3002","inspector.knowledgeBase":"\u77E5\u8BC6\u5E93","inspector.knowledgeNone":"\u672A\u9009\u62E9\u77E5\u8BC6\u5E93","inspector.knowledgeBaseHint":"\u9009\u62E9\u672C\u5730\u77E5\u8BC6\u5E93\uFF1B\u9700\u5148\u5728\u300C\u77E5\u8BC6\u5E93\u300D\u9762\u677F\u521B\u5EFA\u5E76\u6DFB\u52A0\u6587\u6863\u3002","inspector.knowledgeManage":"\u7BA1\u7406\u77E5\u8BC6\u5E93","inspector.knowledgeQuery":"\u67E5\u8BE2\u6A21\u677F","inspector.knowledgeQueryHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.knowledgeTopK":"Top K\uFF081\u201310\uFF09","inspector.knowledgeThreshold":"\u5F97\u5206\u9608\u503C\uFF08\u53EF\u9009\uFF09","inspector.knowledgeHint":"\u6309 [n] \u6807\u9898 (chunk, score) \u4E0E\u6B63\u6587\u683C\u5F0F\u5316\u68C0\u7D22\u7ED3\u679C\u4F5C\u4E3A\u8F93\u51FA\u6587\u672C\uFF1B\u65E0\u547D\u4E2D\u65F6\u8F93\u51FA\u4E3A\u7A7A\u3002\u4E5F\u53EF\u5728\u4E0B\u6E38\u5F15\u7528 sources / count \u5B57\u6BB5\u3002"},Ex={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"Save","toolbar.run":"Run","toolbar.stop":"Stop","toolbar.monitor":"Monitor","toolbar.knowledge":"Knowledge","toolbar.reload":"Reload","toolbar.untitled":"New workflow","toolbar.dirty":"Unsaved","toolbar.saved":"Saved","toolbar.default":"Default template","toolbar.apps":"Workflows","toolbar.new":"New","toolbar.duplicate":"Duplicate","toolbar.duplicateConfirm":"There are unsaved changes; the saved version will be duplicated. Continue?","toolbar.delete":"Delete","toolbar.undo":"Undo","toolbar.redo":"Redo","toolbar.deleteConfirm":"Delete the current workflow? This cannot be undone.","toolbar.switchConfirm":"There are unsaved changes. Switch workflows anyway?","toolbar.import":"Import DSL","toolbar.export":"Export DSL","toolbar.importConfirm":"Importing a Dify DSL replaces the current canvas. Unsaved changes will be lost. Continue?","toolbar.imported":"Dify DSL imported (not saved yet)","toolbar.exported":"Dify DSL exported","toolbar.loading":"Loading\u2026","palette.title":"Nodes","palette.start":"Start","palette.llm":"LLM","palette.agent":"Agent","palette.end":"End","palette.answer":"Answer","palette.startDesc":"Workflow entry and user input","palette.llmDesc":"Call a DSH model","palette.endDesc":"Emit the final result","palette.answerDesc":"Terminal answer output (Chatflow style)","palette.hint":"Click or drag a node onto the canvas, then connect handles. Select a node to edit it on the right.","palette.clickHint":"Click to add or drag onto the canvas","inspector.title":"Node properties","inspector.empty":"Select a node to edit its properties. Backspace / Delete removes the selected node or edge.","inspector.titleField":"Node name","inspector.input":"User input","inspector.systemPrompt":"System prompt (optional)","inspector.prompt":"Prompt template","inspector.promptHint":"Use {{input}} for the upstream text.","inspector.promptMessages":"Prompt messages","inspector.promptMessagesHint":"Each message supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; system messages usually come first.","inspector.messageRole":"Message role","inspector.roleSystem":"System","inspector.roleUser":"User","inspector.roleAssistant":"Assistant","inspector.addMessage":"+ Add message","inspector.addSystem":"+ System","inspector.addUser":"+ User","inspector.addAssistant":"+ Assistant","inspector.moveMessageUp":"Move up","inspector.moveMessageDown":"Move down","inspector.removeMessage":"Remove","inspector.model":"Model","inspector.modelDefault":"DSH default model","inspector.modelNone":"No model available","inspector.endHint":"The End node emits the upstream output as the final result.","inspector.answer":"Answer","inspector.answerHint":"Supports variables (for example {{input}}, {{#nodes.<id>.text#}}); Answer is a terminal node with no outgoing edge. Multiple answer branches are allowed.","inspector.delete":"Delete node","inspector.runTo":"Run to this node","inspector.runToHint":"Execute from Start along the active path up to this node; later nodes are skipped and no run-history entry is written.","inspector.runSingle":"Run node only","inspector.runSingleHint":"Execute only this node (no upstream/downstream); provide input manually and no run-history entry is written.","run.title":"Run result","run.hint":"Click Run to execute the workflow.","run.empty":"(empty model response)","run.clear":"Clear","run.history":"History","run.historyTitle":"Run history","run.historyView":"History","run.historySuccess":"success","run.historyFailed":"failed","run.historyEmpty":"No runs recorded yet","run.historyStream":"stream","run.clearHistory":"Clear history","run.clearHistoryConfirm":"Clear all run history for this workflow? This cannot be undone.","run.backToResult":"Back to result","run.previewOutput":"Stopped at node","run.previewHint":"Executed only up to this node (later nodes skipped; no run-history entry)","run.singleOutput":"Node only","run.singleHint":"Executed only this node (no upstream/downstream; no run-history entry)","single.title":"Run node only","single.desc":"Only the selected node runs; upstream and downstream nodes are skipped.","single.input":"Input (passed as this node's input)","single.note":"Upstream outputs and variables are empty; templates referencing them may fail.","single.run":"Run","single.cancel":"Cancel","run.stop":"Stop run","run.cancelled":"Run cancelled","monitor.title":"Run monitoring","monitor.subtitle":"Based on retained run history","monitor.retention":"Most recent 20 runs per workflow","monitor.refresh":"Refresh","monitor.close":"Close","monitor.loading":"Loading monitoring data\u2026","monitor.error":"Failed to load monitoring data","monitor.empty":"No run data yet","monitor.totalRuns":"Total runs","monitor.successRate":"Success rate","monitor.avgDuration":"Avg duration","monitor.totalTokens":"Total tokens","monitor.success":"success","monitor.failed":"failed","monitor.cancelled":"cancelled","monitor.appsWithRuns":"workflows with runs","monitor.totalDuration":"total time","monitor.inputTokens":"in","monitor.outputTokens":"out","monitor.byWorkflow":"By workflow","monitor.recentRuns":"Recent runs","monitor.appColumn":"Workflow","monitor.runs":"Runs","monitor.rate":"Success","monitor.avg":"Avg","monitor.tokens":"Tokens","monitor.lastRun":"Last run","kb.title":"Knowledge base","kb.subtitle":"Local documents \xB7 chunking \xB7 BM25 lexical retrieval (v1)","kb.refresh":"Refresh","kb.close":"Close","kb.name":"Name","kb.description":"Description (optional)","kb.create":"Create knowledge base","kb.empty":"No knowledge bases yet. Create one first.","kb.selectHint":"Select a knowledge base on the left to manage documents and test retrieval.","kb.documents":"Documents","kb.addDoc":"Add document","kb.docTitle":"Document title (optional)","kb.docText":"Document text (plain text)","kb.docTitlePlaceholder":"e.g. Product notes","kb.docTextPlaceholder":"Paste plain text to ingest\u2026","kb.docAdd":"Add document","kb.docDelete":"Delete","kb.docDeleteConfirm":"Delete this document?","kb.kbDelete":"Delete knowledge base","kb.kbDeleteConfirm":"Delete this knowledge base and all its documents? This cannot be undone.","kb.chunks":"chunks","kb.noDocs":"No documents yet","kb.testTitle":"Retrieval test","kb.query":"Query","kb.queryPlaceholder":"Enter a question or keywords\u2026","kb.topK":"Top K","kb.search":"Search","kb.searching":"Searching\u2026","kb.noHits":"No hits","kb.score":"score","kb.totalChunks":"total chunks","kb.loading":"Loading\u2026","kb.nameRequired":"Enter a knowledge base name.","kb.textRequired":"Enter document text.","kb.queryRequired":"Enter a query.","kb.pickFile":"Read text file","kb.pickFileHint":"Supports .txt / .md / .json / .csv / .log (up to 300,000 chars)","kb.fileEmpty":"The file is empty.","kb.fileTooLarge":"The file exceeds the 300,000 character limit.","kb.fileReadFailed":"Failed to read the file.","run.step":"Node","run.output":"Final output","run.live":"Streaming","run.liveWaiting":"Waiting for model output\u2026","run.reasoning":"Reasoning","run.nodeRunning":"running\u2026","run.nodeDone":"done","run.defaultInput":"Enter the text to process","run.confirmReload":"There are unsaved changes. Reload anyway?","status.loading":"Loading workflow\u2026","status.saved":"Saved","status.running":"Running\u2026","status.runningTo":"Running to","status.runningSingle":"Running node only","status.done":"Run finished","status.ranTo":"Stopped at","status.ranSingle":"Ran node only","status.dirty":"Unsaved changes","palette.section.basic":"Basic","palette.section.model":"Model","palette.section.logic":"Logic & data","palette.template":"Template","palette.templateDesc":"Compose text and variables","palette.ifElse":"If / else","palette.ifElseDesc":"Route to true / false branches","palette.assigner":"Variable assigner","palette.assignerDesc":"Write workflow variables for downstream nodes","inspector.nodeId":"Node ID","inspector.template":"Template","inspector.templateHint":"Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}}.","inspector.varHint":"Variables: {{input}} is the upstream text; {{#nodes.<id>.text#}} reads a node output; {{#vars.<name>#}} reads a variable.","inspector.ifElseHint":"When the condition passes, the true outlet is used; otherwise the false outlet.","inspector.logic":"Combine conditions","inspector.logicAnd":"All must match (AND)","inspector.logicOr":"Any may match (OR)","inspector.condition":"Condition","inspector.conditionLeft":"Left value","inspector.conditionOperator":"Operator","inspector.conditionRight":"Right value","inspector.addCondition":"+ Add condition","inspector.remove":"Remove","inspector.assignments":"Variable assignments","inspector.assignmentName":"Variable name","inspector.assignmentValue":"Value","inspector.addAssignment":"+ Add variable","inspector.assignerHint":"Assignments run in order; downstream nodes read them with {{#vars.<name>#}}.","operator.equals":"equals","operator.notEquals":"does not equal","operator.contains":"contains","operator.notContains":"does not contain","operator.startsWith":"starts with","operator.endsWith":"ends with","operator.isEmpty":"is empty","operator.isNotEmpty":"is not empty","operator.gt":"greater than (number)","operator.lt":"less than (number)","operator.gte":"greater than or equal","operator.lte":"less than or equal","run.variables":"Variables","run.branchTrue":"true branch","run.branchFalse":"false branch","palette.section.code":"Code & network","palette.code":"Code","palette.codeDesc":"Run a Python / JavaScript snippet","palette.http":"HTTP","palette.httpDesc":"Make a guarded HTTP request","palette.agentDesc":"Run a real DSH agent with a tool loop","palette.section.knowledge":"Knowledge","palette.knowledge":"Knowledge retrieval","palette.knowledgeDesc":"Retrieve relevant chunks from a local knowledge base","inspector.language":"Language","inspector.code":"Code","inspector.codeHint":"Define main(inputs) returning a JSON-serializable value; inputs contains input, vars and nodes.","inspector.method":"Method","inspector.url":"URL","inspector.headers":"Request headers","inspector.headerName":"Header name","inspector.headerValue":"Value","inspector.addHeader":"+ Add header","inspector.body":"Request body","inspector.timeout":"Timeout (ms)","inspector.httpHint":"Variables work in URL, headers and body; redirects are not followed; private and loopback addresses are blocked.","inspector.modelDefaultOption":"DSH default model (follow settings)","inspector.modelOverrideHint":"Leave empty to use the current DSH default. You can override provider/model per node and set temperature and reasoning effort.","inspector.temperature":"Temperature (optional, 0\u20132)","inspector.reasoningEffort":"Reasoning effort (optional)","inspector.maxTokens":"Max output tokens (optional)","inspector.separateReasoning":"Separate <think> reasoning tags","inspector.separateReasoningHint":"When enabled, <think>\u2026</think> content moves from text into reasoning_content; native DSH reasoning is always streamed separately.","inspector.llmParamsHint":"The DSH LLM service currently accepts temperature, max_tokens and reasoning_effort; top_p, frequency penalty, presence penalty and stop are not available yet.","inspector.vars":"Available variables","inspector.varInput":"upstream output","inspector.varPrefix":"variable","inspector.copied":"Copied: ","inspector.copyFailed":"Copy failed (clipboard unavailable)","inspector.copyVar":"Click to copy reference","inspector.agentTask":"Task / prompt","inspector.agentTaskHint":"Supports variables; sent as the user message to the DSH agent.","inspector.agentPreset":"Agent preset (optional)","inspector.agentPresetHint":"Empty uses the deployment default (standard); for example standard / minimal / ptc / cordis, as installed here.","inspector.agentCwd":"Working directory (optional)","inspector.agentCwdHint":"Empty uses the DSH default working directory; the agent runs tools there.","inspector.agentTimeout":"Timeout (ms)","inspector.agentMaxSteps":"Max steps (optional, soft cap)","inspector.agentModelNote":"Agent nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.","inspector.agentHint":"Creates a real DSH agent session with a tool loop. Tool calls that need approval stay paused until approved in that session or the timeout expires.","inspector.knowledgeBase":"Knowledge base","inspector.knowledgeNone":"No knowledge base selected","inspector.knowledgeBaseHint":"Select a local knowledge base; create one and add documents in the Knowledge panel first.","inspector.knowledgeManage":"Manage knowledge bases","inspector.knowledgeQuery":"Query template","inspector.knowledgeQueryHint":"Supports variables; defaults to {{input}}.","inspector.knowledgeTopK":"Top K (1\u201310)","inspector.knowledgeThreshold":"Score threshold (optional)","inspector.knowledgeHint":'Formats retrieved chunks as "[n] title (chunk, score)" plus text for the output; empty when nothing matches. Downstream nodes can also reference the sources and count fields.'},Le=class extends Error{constructor(n,o){super(n);Ki(this,"code");this.name="StudioApiError",this.code=o}};function wp(e){let t=`/workflow-canvas/${e}`;if(typeof document>"u")return t;try{let n=new URL(document.baseURI);return n.protocol!=="http:"&&n.protocol!=="https:"?t:(n.pathname.endsWith("/")||(n.pathname+="/"),n.search="",n.hash="",new URL(`workflow-canvas/${e}`,n).pathname)}catch{return t}}async function Oe(e,t={},n=12e4){let o=new AbortController,r=setTimeout(()=>o.abort(),n);try{let s;try{s=await fetch(wp(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:t}),signal:o.signal,credentials:"same-origin"})}catch(l){throw o.signal.aborted?new Le("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Le(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${l instanceof Error?l.message:String(l)}`,"CONNECTION")}let i;try{i=await s.json()}catch{throw new Le(`HTTP ${s.status}`,"PARSE")}let a=i!==null&&typeof i=="object"?i:{};if(!s.ok||a.ok===!1){let l=a.error!==null&&typeof a.error=="object"?a.error:{},c=typeof l.message=="string"?l.message:`HTTP ${s.status}`,d=typeof l.code=="string"?l.code:void 0;throw new Le(c,d)}if(!("value"in a))throw new Le("\u54CD\u5E94\u7F3A\u5C11 value","PARSE");return a.value}finally{clearTimeout(r)}}async function Cx(e,t,n,o=6e5,r){let s=new AbortController,i=setTimeout(()=>s.abort(),o),a=()=>s.abort();r&&(r.aborted?s.abort():r.addEventListener("abort",a,{once:!0}));try{let l;try{l=await fetch(wp(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:t}),signal:s.signal,credentials:"same-origin"})}catch(y){throw r?.aborted?new Le("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):s.signal.aborted?new Le("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Le(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${y instanceof Error?y.message:String(y)}`,"CONNECTION")}if(!l.ok){let y=`HTTP ${l.status}`,g;try{let b=await l.json();typeof b.error?.message=="string"&&(y=b.error.message),typeof b.error?.code=="string"&&(g=b.error.code)}catch{}throw new Le(y,g)}if(!(l.headers.get("content-type")??"").includes("ndjson")){let y="\u8FD0\u884C\u63A5\u53E3\u672A\u8FD4\u56DE\u4E8B\u4EF6\u6D41",g;try{let b=await l.json();typeof b.error?.message=="string"&&(y=b.error.message),typeof b.error?.code=="string"&&(g=b.error.code)}catch{}throw new Le(y,g??"PARSE")}if(!l.body)throw new Le("\u54CD\u5E94\u6CA1\u6709\u53EF\u8BFB\u6D41","PARSE");let d=l.body.getReader(),f=new TextDecoder,u="",m=y=>{let g=y.trim();if(g==="")return;let b;try{b=JSON.parse(g)}catch{throw new Le("\u4E8B\u4EF6\u6D41\u5305\u542B\u975E\u6CD5 JSON","PARSE")}if(b!==null&&typeof b=="object"&&b.type==="run-error"){let x=b.error;throw new Le(typeof x?.message=="string"?x.message:"\u8FD0\u884C\u5931\u8D25",typeof x?.code=="string"?x.code:"RUN_ERROR")}n(b)};for(;;){let{value:y,done:g}=await d.read();if(g)break;u+=f.decode(y,{stream:!0});let b=u.indexOf(`
`);for(;b>=0;){let x=u.slice(0,b);u=u.slice(b+1),m(x),b=u.indexOf(`
`)}}u+=f.decode(),u.trim()!==""&&m(u)}catch(l){throw r?.aborted?new Le("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):s.signal.aborted?new Le("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):l}finally{clearTimeout(i),r?.removeEventListener("abort",a)}}function vi(e){try{let t=new Date(e);return Number.isNaN(t.getTime())?e:t.toDateString()===new Date().toDateString()?t.toLocaleTimeString():t.toLocaleString()}catch{return e}}function ki(e){return!Number.isFinite(e)||e<0?"\u2014":e<1e3?`${Math.round(e)} ms`:`${(e/1e3).toFixed(e<1e4?2:1)} s`}function hp(e){return e===null||!Number.isFinite(e)?"\u2014":`${(e*100).toFixed(1)}%`}function Si(e){return new Intl.NumberFormat().format(Number.isFinite(e)?e:0)}function mp(e){let n=(e.status==="success"?e.result?.output||e.input||"":e.error?.message??"").replace(/\s+/g," ").trim();return n.length>140?`${n.slice(0,140)}\u2026`:n}var Mx={start:"var(--dsw-alias-state-success-primary, #3aa675)",end:"var(--dsw-alias-state-idle-primary, #8b93a7)",answer:"var(--dsw-alias-state-success-primary, #3aa675)",llm:"var(--dsw-alias-button-info-fill, #4d7cff)","template-transform":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","if-else":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-assigner":"var(--dsw-alias-state-success-primary, #3aa675)",code:"var(--dsw-alias-button-info-fill, #4d7cff)",http:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)",agent:"var(--dsw-alias-button-info-fill, #4d7cff)","knowledge-retrieval":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)"},Ax={start:"START",end:"END",answer:"ANSWER",llm:"LLM","template-transform":"TPL","if-else":"IF","variable-assigner":"VAR",code:"CODE",http:"HTTP",agent:"AGENT","knowledge-retrieval":"KB"};function Tx(e,t,n){let o=`node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,r;return e==="start"?r={kind:e,title:n.start,input:n.input}:e==="llm"?r={kind:e,title:n.llm,promptMessages:[{role:"user",text:"{{input}}"}]}:e==="template-transform"?r={kind:e,title:n.template,template:"{{input}}"}:e==="if-else"?r={kind:e,title:n.ifElse,logic:"and",conditions:[{left:"{{input}}",operator:"contains",right:""}]}:e==="variable-assigner"?r={kind:e,title:n.assigner,assignments:[{name:"var1",value:"{{input}}"}]}:e==="code"?r={kind:e,title:n.code,language:"python",code:`def main(inputs):
    return {"text": inputs.get("input", "")}
`}:e==="http"?r={kind:e,title:n.http,method:"GET",url:"https://example.com",headers:[],body:"",timeoutMs:3e4}:e==="agent"?r={kind:e,title:n.agent,prompt:"{{input}}",systemPrompt:"",presetId:"",cwd:"",timeoutMs:18e4}:e==="answer"?r={kind:e,title:n.answer,answer:"{{input}}"}:e==="knowledge-retrieval"?r={kind:e,title:n.knowledge,knowledgeBaseId:"",query:"{{input}}",topK:3,scoreThreshold:0}:r={kind:e,title:n.end},{id:o,type:e,position:t,data:r}}function Ix(e){if(e.kind==="start")return e.input?.trim()||"\u2014";if(e.kind==="end")return"\u2014";if(e.kind==="answer")return e.answer?.trim()||"{{input}}";if(e.kind==="template-transform")return e.template?.trim()||"{{input}}";if(e.kind==="if-else"){let o=e.conditions??[],r=o[0],s=r?`${r.left} ${r.operator} ${r.right}`.trim():"";return`IF / ELSE \xB7 ${e.logic==="or"?"OR":"AND"}${o.length>1?` \xD7 ${o.length}`:""}${s?`
${s}`:""}`}if(e.kind==="variable-assigner"){let o=e.assignments??[];return o.length>0?o.map(r=>`${r.name} = ${r.value}`).join(`
`):"\u2014"}if(e.kind==="code"){let o=e.language==="javascript"?"JavaScript":"Python",r=(e.code??"").split(`
`).find(s=>s.trim()!=="")??"";return r?`${o} \xB7 ${r.trim()}`:o}if(e.kind==="http")return`${e.method??"GET"} ${e.url??""}`.trim();if(e.kind==="agent")return`Agent \xB7 ${e.presetId||"standard"}
${e.prompt?.trim()||"{{input}}"}`;if(e.kind==="llm"){let r=[...Rl(e)].reverse().find(i=>i.role==="user")?.text.trim()||"{{input}}",s=e.provider&&e.model?`${e.provider} / ${e.model}`:"";return s?`${s}
${r}`:r}if(e.kind==="knowledge-retrieval")return`\u77E5\u8BC6\u68C0\u7D22${e.knowledgeBaseId?"":"\uFF08\u672A\u9009\u62E9\u77E5\u8BC6\u5E93\uFF09"}
${e.query?.trim()||"{{input}}"}
Top K ${e.topK??3}`;let t=e.provider&&e.model?`${e.provider} / ${e.model}`:"",n=e.prompt?.trim()||"{{input}}";return t?`${t}
${n}`:n}function Ni(e){if(e==="true")return{stroke:"var(--dsw-alias-state-success-primary, #3aa675)"};if(e==="false")return{stroke:"var(--dsw-alias-state-error-primary, #e5604d)"}}function _i(e,t,n){return{name:e,nodes:t.map(o=>({id:String(o.id),type:o.data.kind,position:{x:o.position?.x??0,y:o.position?.y??0},data:JSON.parse(JSON.stringify(o.data??{}))})),edges:n.map(o=>({id:String(o.id),source:String(o.source),target:String(o.target),sourceHandle:typeof o.sourceHandle=="string"?o.sourceHandle:null,targetHandle:typeof o.targetHandle=="string"?o.targetHandle:null}))}}function xo(e){return JSON.stringify(e)}function ct({id:e,data:t,selected:n}){let o=t,s=(0,H.useContext)(gp)[e],i=Mx[o.kind]??"var(--dsw-alias-state-idle-primary, #8b93a7)",a=Ax[o.kind]??"NODE",l=Ix(o);return(0,p.jsxs)("div",{className:`wfc-node wfc-node-${o.kind}${n?" is-selected":""}${s?` is-${s}`:""}`,style:{"--node-accent":i},children:[o.kind!=="start"&&(0,p.jsx)(Gt,{type:"target",position:ee.Left,id:"in",className:"wfc-handle"}),(0,p.jsxs)("div",{className:"wfc-node-head",children:[(0,p.jsx)("span",{className:"wfc-node-badge",children:a}),(0,p.jsx)("span",{className:"wfc-node-title",children:o.title}),s&&(0,p.jsx)("span",{className:`wfc-node-runmark is-${s}`,"aria-hidden":"true",children:s==="done"?"\u2713":s==="error"?"!":""})]}),(0,p.jsx)("div",{className:"wfc-node-body",children:l}),o.kind==="if-else"&&(0,p.jsxs)("div",{className:"wfc-branch-labels","aria-hidden":"true",children:[(0,p.jsx)("span",{className:"wfc-branch-label is-true",children:"true"}),(0,p.jsx)("span",{className:"wfc-branch-label is-false",children:"false"})]}),o.kind==="if-else"?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(Gt,{type:"source",position:ee.Right,id:"true",className:"wfc-handle wfc-handle-true"}),(0,p.jsx)(Gt,{type:"source",position:ee.Right,id:"false",className:"wfc-handle wfc-handle-false"})]}):o.kind!=="end"&&o.kind!=="answer"?(0,p.jsx)(Gt,{type:"source",position:ee.Right,id:"out",className:"wfc-handle"}):null]})}var yp={start:ct,llm:ct,end:ct,answer:ct,"template-transform":ct,"if-else":ct,"variable-assigner":ct,code:ct,http:ct,agent:ct,"knowledge-retrieval":ct};function Dx(e){let[t,n]=(0,H.useState)(0);return(0,H.useEffect)(()=>{if(!(!e||typeof e.subscribe!="function"))return e.subscribe(()=>n(o=>o+1))},[e]),t}function bp({locale:e}){let t=Dx(e),n=(0,H.useCallback)(h=>{try{let E=e.bind(vr)(h);if(typeof E=="string")return E}catch{}return h in zl?zl[h]:h},[e,t]),[o,r]=(0,H.useState)(""),[s,i]=(0,H.useState)([]),[a,l]=(0,H.useState)("default"),[c,d,f]=Jf([]),[u,m,y]=ep([]),[g,b]=(0,H.useState)(null),[x,S]=(0,H.useState)(!1),[w,v]=(0,H.useState)(null),[_,N]=(0,H.useState)(!1),[A,C]=(0,H.useState)(null),[I,W]=(0,H.useState)(null),[z,V]=(0,H.useState)([]),[K,k]=(0,H.useState)(null),[T,M]=(0,H.useState)(null),[D,R]=(0,H.useState)(null),[P,F]=(0,H.useState)(null),[q,j]=(0,H.useState)([]),[te,G]=(0,H.useState)(!1),[re,ae]=(0,H.useState)(!1),[oe,B]=(0,H.useState)(null),[Z,se]=(0,H.useState)(null),[ie,Q]=(0,H.useState)({}),[ne,le]=(0,H.useState)(!1),[pe,we]=(0,H.useState)(""),[Te,Ze]=(0,H.useState)(!1),[xe,nt]=(0,H.useState)(null),[ot,Zt]=(0,H.useState)(!1),[St,Nt]=(0,H.useState)(null),[qe,Qe]=(0,H.useState)(!1),[Ue,zt]=(0,H.useState)([]),[Ln,Rn]=(0,H.useState)(null),[Se,Hn]=(0,H.useState)(null),[kr,Sr]=(0,H.useState)(!1),[Ei,vo]=(0,H.useState)(!1),[Pe,rt]=(0,H.useState)(null),[Nr,Ne]=(0,H.useState)(null),[ko,_r]=(0,H.useState)(""),[So,Er]=(0,H.useState)(""),[No,_o]=(0,H.useState)(""),[Eo,Co]=(0,H.useState)(""),[Mo,Ci]=(0,H.useState)(""),[Ao,Mi]=(0,H.useState)(3),[_t,hn]=(0,H.useState)(null),[Cr,Mr]=(0,H.useState)([]),Ar=(0,H.useRef)(null),Tr=(0,H.useRef)(null),[To,_e]=(0,H.useState)(""),{fitView:Io,screenToFlowPosition:mn}=xr(),Do=(0,H.useRef)(null),gn=(0,H.useRef)(null),Et=(0,H.useRef)({past:[],future:[],current:null}),We=(0,H.useRef)(null),[,wn]=(0,H.useState)(0),ze=(0,H.useCallback)(h=>{let E=h.app?.name||"\u65B0\u5DE5\u4F5C\u6D41";r(E);let O=(h.workflow?.graph?.nodes??[]).map(X=>({id:X.id,type:X.type,position:X.position,data:{...X.data}})),U=(h.workflow?.graph?.edges??[]).map(X=>({id:X.id,source:X.source,target:X.target,sourceHandle:X.sourceHandle??"out",targetHandle:X.targetHandle??"in",...Ni(X.sourceHandle)?{style:Ni(X.sourceHandle)}:{}}));d(O),m(U),We.current!==null&&(window.clearTimeout(We.current),We.current=null),Et.current={past:[],future:[],current:_i(E,O,U)},wn(X=>X+1),b(null),R(null),F(null),G(!1),B(null),se(null),Q({}),M(null),window.setTimeout(()=>{try{Io({padding:.25,duration:200})}catch{}},80)},[Io,m,d]);(0,H.useEffect)(()=>{let h=!0;return v("load"),_e(n("status.loading")),Oe("bootstrap",{},6e4).then(E=>{if(!h)return;ze(E.workflow);let O=E.apps??[{id:E.activeId??E.appId??"default",name:E.workflow.app?.name||"\u65B0\u5DE5\u4F5C\u6D41",createdAt:null,updatedAt:E.savedAt}];i(O),l(E.activeId??E.appId??O[0]?.id??"default"),C(E.savedAt),W(E.model),V(E.models??[]),k(E.warning??null),N(!1),S(!0),_e("")}).catch(E=>{h&&(ze(fp()),i([{id:"default",name:n("toolbar.untitled"),createdAt:null,updatedAt:null}]),l("default"),V([]),S(!0),M(E instanceof Error?E.message:String(E)),_e(""))}).finally(()=>{h&&v(null)}),()=>{h=!1}},[]);let Ie=(0,H.useCallback)(()=>N(!0),[]),Ir=(0,H.useCallback)(h=>{f(h),h.some(E=>E?.type==="position"||E?.type==="add"||E?.type==="remove"||E?.type==="replace")&&Ie()},[Ie,f]),Ai=(0,H.useCallback)(h=>{y(h),h.some(E=>E?.type==="add"||E?.type==="remove"||E?.type==="replace")&&Ie()},[Ie,y]),Ti=(0,H.useCallback)(h=>{let E=Ni(h.sourceHandle);m(O=>Pl({...h,id:`edge_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,sourceHandle:h.sourceHandle??"out",targetHandle:h.targetHandle??"in",...E?{style:E}:{}},O)),Ie()},[Ie,m]),zn=(0,H.useCallback)((h,E)=>{let O=Tx(h,E,{start:n("palette.start"),llm:n("palette.llm"),end:n("palette.end"),answer:n("palette.answer"),template:n("palette.template"),ifElse:n("palette.ifElse"),assigner:n("palette.assigner"),code:n("palette.code"),http:n("palette.http"),agent:n("palette.agent"),knowledge:n("palette.knowledge"),input:n("run.defaultInput")});d(U=>[...U,O]),b(O.id),Ie()},[Ie,d,n]),Ii=(0,H.useCallback)(h=>{h.preventDefault();let E=h.dataTransfer.getData(pp);if(!lp.includes(E))return;let O=mn({x:h.clientX,y:h.clientY});zn(E,{x:O.x-100,y:O.y-36})},[zn,mn]),Dr=(0,H.useCallback)(h=>{let O=document.querySelector(".wfc-canvas")?.getBoundingClientRect(),U=O?mn({x:O.left+O.width/2,y:O.top+O.height/2}):{x:240,y:200};zn(h,{x:U.x-110+Math.round((Math.random()-.5)*40),y:U.y-40+Math.round((Math.random()-.5)*30)})},[zn,mn]),Di=(0,H.useCallback)(h=>{h.preventDefault(),h.dataTransfer.dropEffect="move"},[]),He=(0,H.useMemo)(()=>g===null?null:c.find(h=>h.id===g)??null,[c,g]),Y=He?He.data:null,Or=(0,H.useCallback)(async h=>{try{await navigator.clipboard.writeText(h),_e(`${n("inspector.copied")}${h}`)}catch{M(n("inspector.copyFailed"))}},[n]),Oo=(0,H.useMemo)(()=>{if(!Y)return[];if(!["llm","template-transform","if-else","variable-assigner","http","agent","answer","knowledge-retrieval"].includes(Y.kind))return[];let E=[{ref:"{{input}}",label:n("inspector.varInput")}];for(let O of c){if(O.id===g)continue;let U=O.data;if(U.kind==="end"||U.kind==="answer")continue;let X=U.title||String(O.id);if(E.push({ref:`{{#nodes.${O.id}.text#}}`,label:`${X} \xB7 text`}),U.kind==="start"&&E.push({ref:`{{#nodes.${O.id}.input#}}`,label:`${X} \xB7 input`}),U.kind==="if-else"&&E.push({ref:`{{#nodes.${O.id}.result#}}`,label:`${X} \xB7 result`}),U.kind==="http"&&E.push({ref:`{{#nodes.${O.id}.status#}}`,label:`${X} \xB7 status`}),U.kind==="llm"&&E.push({ref:`{{#nodes.${O.id}.reasoning_content#}}`,label:`${X} \xB7 reasoning_content`}),U.kind==="knowledge-retrieval"&&(E.push({ref:`{{#nodes.${O.id}.count#}}`,label:`${X} \xB7 count`}),E.push({ref:`{{#nodes.${O.id}.sources#}}`,label:`${X} \xB7 sources`})),U.kind==="variable-assigner")for(let ce of U.assignments??[])E.push({ref:`{{#vars.${ce.name}#}}`,label:`${n("inspector.varPrefix")} ${ce.name}`})}return E},[c,Y,g,n]),Pr=P?[...P.nodes].reverse().find(h=>h.status==="running")??null:null,$r=P?P.nodes.map(h=>P.tokens[h.nodeId]??"").join(""):"",Lr=P?P.nodes.map(h=>P.reasoning[h.nodeId]??"").join(""):"",Rr=()=>{if(!Y)return null;let h=Y.provider&&Y.model?`${Y.provider}\0${Y.model}`:"",E=new Map;for(let U of z){let X=E.get(U.provider)??[];X.push(U),E.set(U.provider,X)}let O=z.some(U=>U.provider===Y.provider&&U.model===Y.model);return(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.model")}),(0,p.jsxs)("select",{value:h,onChange:U=>{let X=U.target.value;if(X===""){ye({provider:void 0,model:void 0});return}let[ce,...ke]=X.split("\0");ye({provider:ce,model:ke.join("\0")})},children:[(0,p.jsx)("option",{value:"",children:n("inspector.modelDefaultOption")}),Y.provider&&Y.model&&!O&&(0,p.jsxs)("option",{value:h,children:[Y.provider," / ",Y.model]}),Array.from(E.entries()).map(([U,X])=>(0,p.jsx)("optgroup",{label:U,children:X.map(ce=>(0,p.jsx)("option",{value:`${ce.provider}\0${ce.model}`,children:ce.name&&ce.name!==ce.model?`${ce.name} (${ce.model})`:ce.model},`${ce.provider}\0${ce.model}`))},U))]}),(0,p.jsx)("small",{children:n("inspector.modelOverrideHint")})]})},ye=(0,H.useCallback)(h=>{g!==null&&(d(E=>E.map(O=>O.id===g?{...O,data:{...O.data,...h}}:O)),Ie())},[Ie,g,d]),Oi=(0,H.useCallback)(h=>{ye({promptMessages:h,systemPrompt:void 0,prompt:void 0})},[ye]),Pi=h=>n(h==="system"?"inspector.roleSystem":h==="assistant"?"inspector.roleAssistant":"inspector.roleUser"),Hr=()=>{if(!Y||Y.kind!=="llm")return null;let h=Rl(Y),E=ke=>Oi(ke),O=ke=>{E([...h,{role:ke,text:""}])},U=(ke,ue)=>{E(h.map((de,Be)=>Be===ke?{...de,...ue}:de))},X=ke=>{h.length<=1||E(h.filter((ue,de)=>de!==ke))},ce=(ke,ue)=>{let de=ke+ue;if(de<0||de>=h.length)return;let Be=[...h],[Bi]=Be.splice(ke,1);Be.splice(de,0,Bi),E(Be)};return(0,p.jsxs)("div",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.promptMessages")}),(0,p.jsx)("div",{className:"wfc-msg-list",children:h.map((ke,ue)=>(0,p.jsxs)("div",{className:"wfc-msg",children:[(0,p.jsxs)("div",{className:"wfc-msg-head",children:[(0,p.jsx)("select",{className:"wfc-msg-role",value:ke.role,"aria-label":n("inspector.messageRole"),onChange:de=>U(ue,{role:de.target.value}),children:up.map(de=>(0,p.jsx)("option",{value:de,children:Pi(de)},de))}),(0,p.jsxs)("span",{className:"wfc-msg-actions",children:[(0,p.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>ce(ue,-1),disabled:ue===0,"aria-label":n("inspector.moveMessageUp"),title:n("inspector.moveMessageUp"),children:"\u2191"}),(0,p.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>ce(ue,1),disabled:ue===h.length-1,"aria-label":n("inspector.moveMessageDown"),title:n("inspector.moveMessageDown"),children:"\u2193"}),(0,p.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>X(ue),disabled:h.length<=1,title:n("inspector.removeMessage"),children:n("inspector.removeMessage")})]})]}),(0,p.jsx)("textarea",{value:ke.text,onChange:de=>U(ue,{text:de.target.value}),rows:ke.role==="system"?3:4,placeholder:ke.role==="assistant"?n("inspector.roleAssistant"):"{{input}}"})]},ue))}),(0,p.jsxs)("div",{className:"wfc-msg-add",children:[(0,p.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>O("system"),children:n("inspector.addSystem")}),(0,p.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>O("user"),children:n("inspector.addUser")}),(0,p.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>O("assistant"),children:n("inspector.addAssistant")})]}),(0,p.jsx)("small",{children:n("inspector.promptMessagesHint")})]})},yn=(0,H.useCallback)(h=>{g!==null&&(d(E=>E.map(O=>{if(O.id!==g)return O;let U=O.data;return{...O,data:{...O.data,conditions:h([...U.conditions??[]])}}})),Ie())},[Ie,g,d]),bn=(0,H.useCallback)(h=>{g!==null&&(d(E=>E.map(O=>{if(O.id!==g)return O;let U=O.data;return{...O,data:{...O.data,assignments:h([...U.assignments??[]])}}})),Ie())},[Ie,g,d]),Bn=(0,H.useCallback)(h=>{g!==null&&(d(E=>E.map(O=>{if(O.id!==g)return O;let U=O.data;return{...O,data:{...O.data,headers:h([...U.headers??[]])}}})),Ie())},[Ie,g,d]),$i=(0,H.useCallback)(()=>{g!==null&&(d(h=>h.filter(E=>E.id!==g)),m(h=>h.filter(E=>E.source!==g&&E.target!==g)),b(null),Ie())},[Ie,g,m,d]),Ct=(0,H.useCallback)(()=>({version:"0.2.0",kind:"app",app:{mode:"workflow",name:o.trim()||"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:c.map(h=>({id:String(h.id),type:h.data.kind,position:{x:h.position?.x??0,y:h.position?.y??0},data:{...h.data}})),edges:u.map(h=>({id:String(h.id),source:String(h.source),target:String(h.target),sourceHandle:typeof h.sourceHandle=="string"?h.sourceHandle:null,targetHandle:typeof h.targetHandle=="string"?h.targetHandle:null}))}}}),[u,o,c]),he=(0,H.useCallback)(h=>h instanceof Le?h.code?`${h.message}\uFF08${h.code}\uFF09`:h.message:h instanceof Error?h.message:String(h),[]),Li=(0,H.useCallback)(async()=>{if(w===null){v("save"),M(null);try{let h=await Oe("save",{workflow:Ct(),id:a},6e4);C(h.savedAt),i(h.apps),l(h.id),N(!1),_e(n("status.saved"))}catch(h){M(he(h))}finally{v(null)}}},[w,a,he,n,Ct]),zr=(0,H.useCallback)(async()=>{if(w===null&&!(_&&!window.confirm(n("run.confirmReload")))){v("load"),M(null),_e(n("status.loading"));try{let h=await Oe("bootstrap",{},6e4);ze(h.workflow),h.apps&&i(h.apps),(h.activeId??h.appId)&&l(h.activeId??h.appId??"default"),C(h.savedAt),W(h.model),V(h.models??[]),k(h.warning??null),N(!1),_e("")}catch(h){M(he(h)),_e("")}finally{v(null)}}},[ze,w,_,he,n]),Br=(0,H.useCallback)(async()=>{try{let E=(await Oe("run-history",{id:a,limit:20},3e4)).runs??[];j(E),E.length===0&&G(!1)}catch{}},[a]);(0,H.useEffect)(()=>{if(!x)return;let h=!0;return Oe("run-history",{id:a,limit:20},3e4).then(E=>{if(!h)return;let O=E.runs??[];j(O),O.length===0&&G(!1)}).catch(()=>{h&&j([])}),()=>{h=!1}},[a,x]),(0,H.useEffect)(()=>()=>{gn.current?.abort()},[]);let Vn=(0,H.useCallback)(async(h,E)=>{if(w!==null)return;let O=new AbortController;gn.current=O,v("run"),M(null),R(null),F(null),G(!1),B(null),se(h??null),Q({});let U=h?.kind==="single"?"Single":"To";_e(h?`${n(`status.running${U}`)}\u300C${h.title}\u300D`:n("status.running"));try{let X=Ct(),ce=X.workflow.graph.nodes.find(ue=>ue.type==="start"),ke={result:null};if(await Cx("run-stream",{workflow:X,id:a,input:E??ce?.data.input??"",...h?h.kind==="single"?{onlyNodeId:h.nodeId}:{stopAtNodeId:h.nodeId}:{}},ue=>{ue.type==="run-start"?(F({startedAt:ue.at,nodes:[],tokens:{},reasoning:{}}),Q({})):ue.type==="node-start"?(Q(de=>({...de,[ue.nodeId]:"running"})),F(de=>{let Be=de??{startedAt:Date.now(),nodes:[],tokens:{},reasoning:{}};return{...Be,nodes:[...Be.nodes,{nodeId:ue.nodeId,nodeType:ue.nodeType,title:ue.title,index:ue.index,status:"running"}]}})):ue.type==="node-token"?F(de=>de&&{...de,tokens:{...de.tokens,[ue.nodeId]:(de.tokens[ue.nodeId]??"")+ue.delta}}):ue.type==="node-reasoning"?F(de=>de&&{...de,reasoning:{...de.reasoning,[ue.nodeId]:(de.reasoning[ue.nodeId]??"")+ue.delta}}):ue.type==="node-end"?(Q(de=>({...de,[ue.nodeId]:"done"})),F(de=>de&&{...de,nodes:de.nodes.map(Be=>Be.nodeId===ue.nodeId?{...Be,status:"done"}:Be)})):ue.type==="run-end"&&(ke.result=ue.result,Q(de=>{let Be={...de};for(let Bi of Object.keys(Be))Be[Bi]="done";return Be}),R(ue.result))},6e5,O.signal),!ke.result)throw new Le("\u8FD0\u884C\u6D41\u610F\u5916\u7ED3\u675F\uFF08\u672A\u6536\u5230 run-end\uFF09","STREAM_INCOMPLETE");_e(h?`${n(`status.ran${U}`)}\u300C${h.title}\u300D`:n("status.done")),F(null)}catch(X){M(O.signal.aborted?n("run.cancelled"):he(X)),_e(""),F(null),Q(ce=>{let ke={...ce};for(let ue of Object.keys(ke))ke[ue]==="running"&&(ke[ue]="error");return ke})}finally{gn.current===O&&(gn.current=null),v(null),h||(O.signal.aborted?window.setTimeout(()=>{Br()},800):Br())}},[w,a,he,Br,n,Ct]),vp=(0,H.useCallback)(()=>{Vn()},[Vn]),kp=(0,H.useCallback)(()=>{!He||!Y||w!==null||Vn({nodeId:He.id,title:Y.title||He.id,kind:"to"})},[w,Vn,Y,He]),Sp=(0,H.useCallback)(()=>{if(!He||!Y||w!==null)return;let h=c.find(O=>O.data.kind==="start"),E=h?h.data:null;we(E?.input??""),le(!0)},[w,c,Y,He]),Bl=(0,H.useCallback)(()=>le(!1),[]),Np=(0,H.useCallback)(()=>{!He||!Y||(le(!1),Vn({nodeId:He.id,title:Y.title||He.id,kind:"single"},pe))},[Vn,Y,He,pe]);(0,H.useEffect)(()=>{if(!ne)return;let h=E=>{E.key==="Escape"&&le(!1)};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[ne]);let Vl=(0,H.useCallback)(()=>{gn.current?.abort()},[]),Ri=(0,H.useCallback)(async()=>{Zt(!0),Nt(null);try{let h=await Oe("monitor",{limit:20},3e4);nt(h)}catch(h){Nt(he(h))}finally{Zt(!1)}},[he]),_p=(0,H.useCallback)(()=>{Ze(!0),Ri()},[Ri]),Kl=(0,H.useCallback)(()=>{Ze(!1)},[]);(0,H.useEffect)(()=>{if(!Te)return;let h=E=>{E.key==="Escape"&&Ze(!1)};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[Te]);let Vr=(0,H.useCallback)(async h=>{vo(!0),Ne(null);try{let E=await Oe("knowledge-get",{id:h},3e4);Hn(E.base)}catch(E){Ne(he(E)),Hn(null)}finally{vo(!1)}},[he]),ut=(0,H.useCallback)(async h=>{Sr(!0),Ne(null);try{let O=(await Oe("knowledge-list",{},3e4)).bases??[];zt(O),Mr(O);let U=h&&O.some(X=>X.id===h)?h:O[0]?.id??null;Rn(U),hn(null),U?await Vr(U):(Hn(null),vo(!1))}catch(E){Ne(he(E))}finally{Sr(!1)}},[he,Vr]);(0,H.useEffect)(()=>{if(!x||!g||Y?.kind!=="knowledge-retrieval")return;let h=!0;return Oe("knowledge-list",{},3e4).then(E=>{h&&Mr(E.bases??[])}).catch(()=>{}),()=>{h=!1}},[x,g,Y?.kind]);let Fl=(0,H.useCallback)(()=>{Qe(!0),Ne(null),hn(null),ut()},[ut]),ql=(0,H.useCallback)(()=>Qe(!1),[]),Ep=(0,H.useCallback)(h=>{Rn(h),hn(null),Ne(null),Vr(h)},[Vr]);(0,H.useEffect)(()=>{if(!qe)return;let h=E=>{E.key==="Escape"&&Qe(!1)};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[qe]);let Cp=(0,H.useCallback)(async()=>{if(Pe)return;let h=ko.trim();if(h===""){Ne(n("kb.nameRequired"));return}rt("create"),Ne(null);try{let E=await Oe("knowledge-create",{name:h,description:So.trim()},3e4);_r(""),Er(""),await ut(E.base.id)}catch(E){Ne(he(E))}finally{rt(null)}},[he,Pe,So,ko,ut,n]),Mp=(0,H.useCallback)(async()=>{if(!(!Se||Pe)&&window.confirm(n("kb.kbDeleteConfirm"))){rt("delete-kb"),Ne(null);try{await Oe("knowledge-delete",{id:Se.id},3e4),Hn(null),hn(null),await ut()}catch(h){Ne(he(h))}finally{rt(null)}}},[he,Pe,Se,ut,n]),Ap=(0,H.useCallback)(async()=>{if(!Se||Pe)return;let h=Eo.trim();if(h===""){Ne(n("kb.textRequired"));return}rt("add-doc"),Ne(null);try{await Oe("knowledge-add-doc",{kbId:Se.id,title:No.trim(),text:h},6e4),_o(""),Co(""),await ut(Se.id)}catch(E){Ne(he(E))}finally{rt(null)}},[he,Pe,Se,Eo,No,ut,n]),Tp=(0,H.useCallback)(async h=>{let E=h.target.files?.[0];if(h.target.value="",!!E){Ne(null);try{let O=await E.text();if(O.trim()===""){Ne(n("kb.fileEmpty"));return}if(O.length>3e5){Ne(n("kb.fileTooLarge"));return}_o(U=>U.trim()!==""?U:E.name.replace(/\.[^.]+$/,"").slice(0,120)),Co(O)}catch{Ne(n("kb.fileReadFailed"))}}},[n]),Ip=(0,H.useCallback)(async h=>{if(!(!Se||Pe)&&window.confirm(n("kb.docDeleteConfirm"))){rt("delete-doc"),Ne(null);try{await Oe("knowledge-delete-doc",{kbId:Se.id,docId:h},3e4),await ut(Se.id)}catch(E){Ne(he(E))}finally{rt(null)}}},[he,Pe,Se,ut,n]),Dp=(0,H.useCallback)(async()=>{if(!Se||Pe)return;let h=Mo.trim();if(h===""){Ne(n("kb.queryRequired"));return}rt("query"),Ne(null);try{let E=Math.min(10,Math.max(1,Math.round(Number(Ao)||3))),O=await Oe("knowledge-query",{kbId:Se.id,query:h,topK:E},6e4);hn(O.result)}catch(E){Ne(he(E))}finally{rt(null)}},[he,Pe,Se,Mo,Ao,n]);(0,H.useEffect)(()=>{_t&&Ar.current?.scrollIntoView({block:"nearest",behavior:"smooth"})},[_t]);let Op=(0,H.useCallback)(h=>{if(G(!1),F(null),se(null),Q({}),B(h.id),_e(`${n("run.historyView")} \xB7 ${vi(h.startedAt)}`),h.status==="success"&&h.result)R(h.result),M(null);else{R(null);let E=h.error?.message??n("run.historyFailed");M(h.error?.code?`${E}\uFF08${h.error.code}\uFF09`:E)}},[n]),Pp=(0,H.useCallback)(async()=>{if(!re&&window.confirm(n("run.clearHistoryConfirm"))){ae(!0);try{let h=await Oe("run-history",{id:a,limit:20,clear:!0},3e4);j(h.runs??[]),G(!1),B(null)}catch(h){M(he(h))}finally{ae(!1)}}},[a,he,re,n]),$p=(0,H.useCallback)(async h=>{let E=h.target.value;if(!(E===a||w!==null)&&!(_&&!window.confirm(n("toolbar.switchConfirm")))){v("load"),M(null),_e(n("status.loading"));try{let O=await Oe("bootstrap",{id:E},6e4);ze(O.workflow),i(O.apps??s),l(O.activeId??E),C(O.savedAt),W(O.model),V(O.models??[]),k(O.warning??null),N(!1),_e("")}catch(O){M(he(O)),_e("")}finally{v(null)}}},[s,ze,w,a,_,he,n]),Lp=(0,H.useCallback)(async()=>{if(w===null&&!(_&&!window.confirm(n("toolbar.switchConfirm")))){v("load"),M(null);try{let h=await Oe("create",{name:n("toolbar.untitled")},6e4);ze(h.workflow),i(h.apps),l(h.id),C(h.savedAt),k(null),N(!1),_e("")}catch(h){M(he(h))}finally{v(null)}}},[ze,w,_,he,n]),Rp=(0,H.useCallback)(async()=>{if(w===null&&!(_&&!window.confirm(n("toolbar.duplicateConfirm")))){v("load"),M(null);try{let h=await Oe("duplicate",{id:a},6e4);ze(h.workflow),i(h.apps),l(h.id),C(h.savedAt),k(null),N(!1),_e("")}catch(h){M(he(h))}finally{v(null)}}},[ze,w,a,_,he,n]),Hp=(0,H.useCallback)(async()=>{if(w===null&&window.confirm(n("toolbar.deleteConfirm"))){v("load"),M(null);try{let h=await Oe("delete",{id:a},6e4);ze(h.workflow),i(h.apps),l(h.activeId),C(h.savedAt),k(h.warning??null),N(!1),_e("")}catch(h){M(he(h))}finally{v(null)}}},[ze,w,a,he,n]),zp=(0,H.useCallback)(async h=>{let E=h.target.files?.[0];if(h.target.value="",!(!E||w!==null)&&!(_&&!window.confirm(n("toolbar.importConfirm")))){v("load"),M(null);try{let O=await E.text(),U;try{U=ya(O)}catch(ce){throw new Error(`DSL \u6587\u4EF6\u4E0D\u662F\u5408\u6CD5 YAML/JSON\uFF1A${ce instanceof Error?ce.message:String(ce)}`)}let X=await Oe("import-dsl",{dsl:U},6e4);ze(X.workflow),i(ce=>ce.map(ke=>ke.id===a?{...ke,name:X.workflow.app.name}:ke)),k(X.warnings&&X.warnings.length>0?X.warnings.join("\uFF1B"):null),N(!0),_e(n("toolbar.imported"))}catch(O){M(he(O)),_e("")}finally{v(null)}}},[ze,w,a,_,he,n]),Bp=(0,H.useCallback)(async()=>{if(w===null){v("save"),M(null);try{let h=await Oe("export-dsl",{workflow:Ct(),saveToFile:!0},6e4);k(h.warnings&&h.warnings.length>0?h.warnings.join("\uFF1B"):null),_e(h.path?`${n("toolbar.exported")} \u2192 ${h.path}`:n("toolbar.exported"))}catch(h){M(he(h)),_e("")}finally{v(null)}}},[w,he,n,Ct]);(0,H.useEffect)(()=>{if(!x)return;let h=_i(o,c,u),E=Et.current;if(!(E.current&&xo(h)===xo(E.current)))return We.current!==null&&window.clearTimeout(We.current),We.current=window.setTimeout(()=>{We.current=null;let O=_i(o,c,u),U=Et.current;if(!U.current){U.current=O,wn(X=>X+1);return}xo(O)!==xo(U.current)&&(U.past=[...U.past.slice(-49),U.current],U.future=[],U.current=O,wn(X=>X+1))},350),()=>{We.current!==null&&(window.clearTimeout(We.current),We.current=null)}},[o,c,u,x]);let Kr=(0,H.useCallback)(()=>{We.current!==null&&(window.clearTimeout(We.current),We.current=null);let h=_i(o,c,u),E=Et.current;if(!E.current){E.current=h;return}xo(h)!==xo(E.current)&&(E.past=[...E.past.slice(-49),E.current],E.future=[],E.current=h)},[o,c,u]),Fr=(0,H.useCallback)(h=>{r(h.name),d(h.nodes.map(E=>({id:E.id,type:E.type,position:{x:E.position.x,y:E.position.y},data:JSON.parse(JSON.stringify(E.data??{}))}))),m(h.edges.map(E=>{let O=Ni(E.sourceHandle);return{...E,...O?{style:O}:{}}})),b(null),N(!0),M(null)},[m,d]),Hi=(0,H.useCallback)(()=>{if(w!==null)return;Kr();let h=Et.current;if(h.past.length===0)return;let E=h.past[h.past.length-1];h.past=h.past.slice(0,-1),h.current&&(h.future=[h.current,...h.future].slice(0,50)),h.current=E,Fr(E),wn(O=>O+1)},[Fr,w,Kr]),zi=(0,H.useCallback)(()=>{if(w!==null)return;Kr();let h=Et.current;if(h.future.length===0)return;let E=h.future[0];h.future=h.future.slice(1),h.current&&(h.past=[...h.past.slice(-49),h.current]),h.current=E,Fr(E),wn(O=>O+1)},[Fr,w,Kr]);(0,H.useEffect)(()=>{let h=E=>{if(!x||w!==null)return;let O=E.target,U=O?.tagName?.toLowerCase();if(U==="input"||U==="textarea"||U==="select"||O?.isContentEditable===!0||!(E.ctrlKey||E.metaKey))return;let X=E.key.toLowerCase();X==="z"&&!E.shiftKey?(E.preventDefault(),Hi()):(X==="z"&&E.shiftKey||X==="y")&&(E.preventDefault(),zi())};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[w,x,zi,Hi]);let Wl=A?`${n("toolbar.saved")} ${(()=>{try{return new Date(A).toLocaleTimeString()}catch{return""}})()}`:"",Vp=[{key:"basic",title:n("palette.section.basic"),items:[{kind:"start",label:n("palette.start"),desc:n("palette.startDesc"),glyph:"\u25B6"},{kind:"end",label:n("palette.end"),desc:n("palette.endDesc"),glyph:"\u25A0"},{kind:"answer",label:n("palette.answer"),desc:n("palette.answerDesc"),glyph:"ANS"}]},{key:"model",title:n("palette.section.model"),items:[{kind:"llm",label:n("palette.llm"),desc:n("palette.llmDesc"),glyph:"AI"},{kind:"agent",label:n("palette.agent"),desc:n("palette.agentDesc"),glyph:"AG"}]},{key:"logic",title:n("palette.section.logic"),items:[{kind:"template-transform",label:n("palette.template"),desc:n("palette.templateDesc"),glyph:"{ }"},{kind:"if-else",label:n("palette.ifElse"),desc:n("palette.ifElseDesc"),glyph:"IF"},{kind:"variable-assigner",label:n("palette.assigner"),desc:n("palette.assignerDesc"),glyph:"VAR"}]},{key:"knowledge",title:n("palette.section.knowledge"),items:[{kind:"knowledge-retrieval",label:n("palette.knowledge"),desc:n("palette.knowledgeDesc"),glyph:"KB"}]},{key:"code",title:n("palette.section.code"),items:[{kind:"code",label:n("palette.code"),desc:n("palette.codeDesc"),glyph:"</>"},{kind:"http",label:n("palette.http"),desc:n("palette.httpDesc"),glyph:"HTTP"}]}];return(0,p.jsxs)("div",{className:"workflow-canvas",children:[(0,p.jsxs)("header",{className:"wfc-toolbar",children:[(0,p.jsxs)("div",{className:"wfc-brand",children:[(0,p.jsx)("span",{className:"wfc-brand-mark","aria-hidden":"true",children:"W"}),(0,p.jsx)("span",{children:n("brand")}),(0,p.jsx)("span",{className:"wfc-brand-sub",children:n("brandSub")})]}),(0,p.jsxs)("select",{className:"wfc-app-select",value:a,onChange:$p,disabled:w!==null||s.length===0,"aria-label":n("toolbar.apps"),title:n("toolbar.apps"),children:[s.length===0&&(0,p.jsx)("option",{value:a,children:n("toolbar.loading")}),s.map(h=>(0,p.jsx)("option",{value:h.id,children:h.name},h.id))]}),(0,p.jsx)("input",{className:"wfc-name",value:o,onChange:h=>{r(h.target.value),Ie()},placeholder:n("toolbar.untitled"),"aria-label":n("toolbar.untitled"),spellCheck:!1}),(0,p.jsx)("span",{className:"wfc-toolbar-spacer"}),(0,p.jsx)("span",{className:"wfc-status",title:Wl||void 0,children:w==="load"?n("toolbar.loading"):_?n("toolbar.dirty"):Wl||n("toolbar.default")}),(0,p.jsx)("input",{ref:Do,type:"file",accept:".yml,.yaml,.json",style:{display:"none"},onChange:zp}),(0,p.jsxs)("div",{className:"wfc-history",children:[(0,p.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:Hi,disabled:w!==null||!x||Et.current.past.length===0,title:`${n("toolbar.undo")} (Ctrl+Z)`,"aria-label":n("toolbar.undo"),children:(0,p.jsx)("span",{"aria-hidden":"true",children:"\u21B6"})}),(0,p.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:zi,disabled:w!==null||!x||Et.current.future.length===0,title:`${n("toolbar.redo")} (Ctrl+Shift+Z / Ctrl+Y)`,"aria-label":n("toolbar.redo"),children:(0,p.jsx)("span",{"aria-hidden":"true",children:"\u21B7"})})]}),(0,p.jsxs)("div",{className:"wfc-toolbar-actions",children:[(0,p.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Do.current?.click(),disabled:w!==null||!x,children:n("toolbar.import")}),(0,p.jsx)("button",{className:"wfc-btn",type:"button",onClick:Bp,disabled:w!==null||!x,children:n("toolbar.export")}),(0,p.jsx)("button",{className:"wfc-btn",type:"button",onClick:Lp,disabled:w!==null||!x,children:n("toolbar.new")}),(0,p.jsx)("button",{className:"wfc-btn",type:"button",onClick:Rp,disabled:w!==null||!x,children:n("toolbar.duplicate")}),(0,p.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Hp,disabled:w!==null||!x,children:n("toolbar.delete")}),(0,p.jsx)("button",{className:"wfc-btn",type:"button",onClick:zr,disabled:w!==null,children:n("toolbar.reload")}),(0,p.jsx)("button",{className:"wfc-btn",type:"button",onClick:Li,disabled:w!==null||!x,children:n("toolbar.save")}),(0,p.jsx)("button",{className:"wfc-btn",type:"button",onClick:_p,disabled:w!==null||!x,children:n("toolbar.monitor")}),(0,p.jsx)("button",{className:"wfc-btn",type:"button",onClick:Fl,disabled:w!==null||!x,children:n("toolbar.knowledge")}),w==="run"?(0,p.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Vl,children:n("toolbar.stop")}):(0,p.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:vp,disabled:w!==null||!x,children:n("toolbar.run")})]})]}),K&&(0,p.jsx)("div",{className:"wfc-banner is-warning",role:"status",children:K}),(0,p.jsxs)("div",{className:"wfc-main",children:[(0,p.jsxs)("aside",{className:"wfc-palette","aria-label":n("palette.title"),children:[(0,p.jsx)("div",{className:"wfc-section-title",children:n("palette.title")}),Vp.map(h=>(0,p.jsxs)(H.default.Fragment,{children:[(0,p.jsx)("div",{className:"wfc-section-title wfc-palette-section-title",children:h.title}),h.items.map(E=>(0,p.jsxs)("div",{className:`wfc-palette-item wfc-palette-${E.kind}`,draggable:!0,role:"button",tabIndex:0,onDragStart:O=>{O.dataTransfer.setData(pp,E.kind),O.dataTransfer.effectAllowed="move"},onClick:()=>Dr(E.kind),onKeyDown:O=>{(O.key==="Enter"||O.key===" ")&&(O.preventDefault(),Dr(E.kind))},title:`${E.desc} \xB7 ${n("palette.clickHint")}`,children:[(0,p.jsx)("span",{className:"wfc-palette-glyph","aria-hidden":"true",children:E.glyph}),(0,p.jsxs)("span",{className:"wfc-palette-text",children:[(0,p.jsx)("strong",{children:E.label}),(0,p.jsx)("small",{children:E.desc})]})]},E.kind))]},h.key)),(0,p.jsx)("p",{className:"wfc-palette-hint",children:n("palette.hint")})]}),(0,p.jsx)("div",{className:"wfc-canvas",onDragOver:Di,onDrop:Ii,"data-testid":"workflow-canvas-canvas",children:(0,p.jsx)(gp.Provider,{value:ie,children:(0,p.jsxs)(Qf,{nodes:c,edges:u,nodeTypes:yp,onNodesChange:Ir,onEdgesChange:Ai,onConnect:Ti,onNodeClick:(h,E)=>b(E.id),onPaneClick:()=>b(null),onNodesDelete:h=>{g&&h.some(E=>E.id===g)&&b(null)},fitView:!0,fitViewOptions:{padding:.25},minZoom:.2,maxZoom:1.8,deleteKeyCode:["Backspace","Delete"],defaultEdgeOptions:{type:"default"},colorMode:"system",children:[(0,p.jsx)(np,{color:"var(--dsw-alias-border-l2)",gap:18,size:1}),(0,p.jsx)(rp,{showInteractive:!1})]})})}),(0,p.jsxs)("aside",{className:"wfc-inspector","aria-label":n("inspector.title"),children:[(0,p.jsx)("div",{className:"wfc-section-title",children:n("inspector.title")}),He&&Y?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("div",{className:"wfc-inspector-head",children:[(0,p.jsx)("span",{className:`wfc-kind-pill wfc-kind-${Y.kind}`,children:Y.kind.toUpperCase()}),(0,p.jsxs)("span",{className:"wfc-inspector-head-actions",children:[(0,p.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:kp,disabled:w!==null||!x,title:n("inspector.runToHint"),children:["\u25B6 ",n("inspector.runTo")]}),(0,p.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:Sp,disabled:w!==null||!x,title:n("inspector.runSingleHint"),children:["\u25B6 ",n("inspector.runSingle")]}),(0,p.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:$i,children:n("inspector.delete")})]})]}),(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.titleField")}),(0,p.jsx)("input",{value:Y.title,onChange:h=>ye({title:h.target.value}),maxLength:200})]}),(0,p.jsxs)("div",{className:"wfc-node-id",children:[n("inspector.nodeId"),": ",(0,p.jsx)("code",{children:He.id})]}),Y.kind==="start"&&(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.input")}),(0,p.jsx)("textarea",{value:Y.input??"",onChange:h=>ye({input:h.target.value}),rows:5,placeholder:n("run.defaultInput")})]}),Y.kind==="llm"&&(0,p.jsxs)(p.Fragment,{children:[Hr(),Rr(),(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.temperature")}),(0,p.jsx)("input",{type:"number",min:0,max:2,step:.1,value:Y.temperature??"",onChange:h=>ye({temperature:h.target.value===""?void 0:Number(h.target.value)}),placeholder:"\u2014"})]}),(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.reasoningEffort")}),(0,p.jsx)("input",{value:Y.reasoningEffort??"",onChange:h=>ye({reasoningEffort:h.target.value===""?void 0:h.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.maxTokens")}),(0,p.jsx)("input",{type:"number",min:1,step:1,value:Y.maxTokens??"",onChange:h=>{let E=h.target.value;if(E===""){ye({maxTokens:void 0});return}let O=Number(E);ye({maxTokens:Number.isFinite(O)?O:void 0})},placeholder:"\u2014"})]}),(0,p.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,p.jsx)("input",{type:"checkbox",checked:Y.separateReasoning===!0,onChange:h=>ye({separateReasoning:h.target.checked?!0:void 0})}),(0,p.jsx)("span",{children:n("inspector.separateReasoning")})]}),(0,p.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.separateReasoningHint")}),(0,p.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.llmParamsHint")}),(0,p.jsxs)("div",{className:"wfc-model-note",children:[(0,p.jsx)("span",{children:n("inspector.model")}),(0,p.jsx)("strong",{children:Y.provider&&Y.model?`${Y.provider} / ${Y.model}`:I?`${I.provider} / ${I.model}${I.reasoningEffort?` \xB7 ${I.reasoningEffort}`:""}`:n("inspector.modelNone")}),!Y.provider&&I&&(0,p.jsx)("small",{children:n("inspector.modelDefault")})]}),(0,p.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),Y.kind==="template-transform"&&(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.template")}),(0,p.jsx)("textarea",{value:Y.template??"",onChange:h=>ye({template:h.target.value}),rows:8,placeholder:"{{input}}"}),(0,p.jsx)("small",{children:n("inspector.templateHint")})]}),Y.kind==="if-else"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.ifElseHint")}),(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.logic")}),(0,p.jsxs)("select",{value:Y.logic??"and",onChange:h=>ye({logic:h.target.value==="or"?"or":"and"}),children:[(0,p.jsx)("option",{value:"and",children:n("inspector.logicAnd")}),(0,p.jsx)("option",{value:"or",children:n("inspector.logicOr")})]})]}),(Y.conditions??[]).map((h,E)=>(0,p.jsxs)("div",{className:"wfc-condition",children:[(0,p.jsxs)("div",{className:"wfc-condition-head",children:[(0,p.jsxs)("span",{children:[n("inspector.condition")," ",E+1]}),(0,p.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>yn(O=>O.filter((U,X)=>X!==E)),children:n("inspector.remove")})]}),(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.conditionLeft")}),(0,p.jsx)("input",{value:h.left,onChange:O=>yn(U=>U.map((X,ce)=>ce===E?{...X,left:O.target.value}:X)),placeholder:"{{input}}"})]}),(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.conditionOperator")}),(0,p.jsx)("select",{value:h.operator,onChange:O=>yn(U=>U.map((X,ce)=>ce===E?{...X,operator:O.target.value}:X)),children:cp.map(O=>(0,p.jsx)("option",{value:O,children:n(`operator.${O}`)},O))})]}),h.operator!=="isEmpty"&&h.operator!=="isNotEmpty"&&(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.conditionRight")}),(0,p.jsx)("input",{value:h.right,onChange:O=>yn(U=>U.map((X,ce)=>ce===E?{...X,right:O.target.value}:X)),placeholder:"value"})]})]},E)),(0,p.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>yn(h=>[...h,{left:"{{input}}",operator:"contains",right:""}]),children:n("inspector.addCondition")}),(0,p.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),Y.kind==="variable-assigner"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.assignerHint")}),(Y.assignments??[]).map((h,E)=>(0,p.jsxs)("div",{className:"wfc-condition",children:[(0,p.jsxs)("div",{className:"wfc-condition-head",children:[(0,p.jsxs)("span",{children:[n("inspector.assignments")," ",E+1]}),(0,p.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>bn(O=>O.filter((U,X)=>X!==E)),children:n("inspector.remove")})]}),(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.assignmentName")}),(0,p.jsx)("input",{value:h.name,onChange:O=>bn(U=>U.map((X,ce)=>ce===E?{...X,name:O.target.value}:X)),spellCheck:!1})]}),(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.assignmentValue")}),(0,p.jsx)("input",{value:h.value,onChange:O=>bn(U=>U.map((X,ce)=>ce===E?{...X,value:O.target.value}:X)),placeholder:"{{input}}"})]})]},E)),(0,p.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>bn(h=>[...h,{name:`var${h.length+1}`,value:"{{input}}"}]),children:n("inspector.addAssignment")}),(0,p.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),Y.kind==="agent"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.agentTask")}),(0,p.jsx)("textarea",{value:Y.prompt??"",onChange:h=>ye({prompt:h.target.value}),rows:6,placeholder:"{{input}}"}),(0,p.jsx)("small",{children:n("inspector.agentTaskHint")})]}),(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.systemPrompt")}),(0,p.jsx)("textarea",{value:Y.systemPrompt??"",onChange:h=>ye({systemPrompt:h.target.value}),rows:4,placeholder:"You are a helpful coding agent."})]}),(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.agentPreset")}),(0,p.jsx)("input",{value:Y.presetId??"",onChange:h=>ye({presetId:h.target.value}),placeholder:"standard",spellCheck:!1}),(0,p.jsx)("small",{children:n("inspector.agentPresetHint")})]}),(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.agentCwd")}),(0,p.jsx)("input",{value:Y.cwd??"",onChange:h=>ye({cwd:h.target.value}),placeholder:"F:\\\\path\\\\to\\\\repo",spellCheck:!1}),(0,p.jsx)("small",{children:n("inspector.agentCwdHint")})]}),(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.agentTimeout")}),(0,p.jsx)("input",{type:"number",min:1e3,max:6e5,step:1e3,value:Y.timeoutMs??18e4,onChange:h=>ye({timeoutMs:Number(h.target.value)||void 0})})]}),(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.agentMaxSteps")}),(0,p.jsx)("input",{type:"number",min:1,max:1e3,step:1,value:Y.maxSteps??"",onChange:h=>ye({maxSteps:h.target.value===""?void 0:Number(h.target.value)}),placeholder:"\u2014"})]}),Rr(),(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.reasoningEffort")}),(0,p.jsx)("input",{value:Y.reasoningEffort??"",onChange:h=>ye({reasoningEffort:h.target.value===""?void 0:h.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,p.jsxs)("div",{className:"wfc-model-note",children:[(0,p.jsx)("span",{children:n("inspector.model")}),(0,p.jsx)("strong",{children:Y.provider&&Y.model?`${Y.provider} / ${Y.model}`:I?`${I.provider} / ${I.model}${I.reasoningEffort?` \xB7 ${I.reasoningEffort}`:""}`:n("inspector.modelNone")}),(0,p.jsx)("small",{children:n("inspector.agentModelNote")})]}),(0,p.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.agentHint")}),(0,p.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),Y.kind==="code"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.language")}),(0,p.jsxs)("select",{value:Y.language??"python",onChange:h=>ye({language:h.target.value==="javascript"?"javascript":"python"}),children:[(0,p.jsx)("option",{value:"python",children:"Python"}),(0,p.jsx)("option",{value:"javascript",children:"JavaScript"})]})]}),(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.code")}),(0,p.jsx)("textarea",{className:"wfc-code-input",value:Y.code??"",onChange:h=>ye({code:h.target.value}),rows:14,spellCheck:!1,placeholder:`def main(inputs):
    return {"text": inputs.get("input", "")}`})]}),(0,p.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.codeHint")})]}),Y.kind==="http"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.method")}),(0,p.jsx)("select",{value:Y.method??"GET",onChange:h=>ye({method:h.target.value}),children:dp.map(h=>(0,p.jsx)("option",{value:h,children:h},h))})]}),(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.url")}),(0,p.jsx)("input",{value:Y.url??"",onChange:h=>ye({url:h.target.value}),placeholder:"https://example.com/api",spellCheck:!1})]}),(Y.headers??[]).map((h,E)=>(0,p.jsxs)("div",{className:"wfc-condition",children:[(0,p.jsxs)("div",{className:"wfc-condition-head",children:[(0,p.jsxs)("span",{children:[n("inspector.headers")," ",E+1]}),(0,p.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>Bn(O=>O.filter((U,X)=>X!==E)),children:n("inspector.remove")})]}),(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.headerName")}),(0,p.jsx)("input",{value:h.name,onChange:O=>Bn(U=>U.map((X,ce)=>ce===E?{...X,name:O.target.value}:X)),placeholder:"Authorization",spellCheck:!1})]}),(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.headerValue")}),(0,p.jsx)("input",{value:h.value,onChange:O=>Bn(U=>U.map((X,ce)=>ce===E?{...X,value:O.target.value}:X)),placeholder:"Bearer {{#vars.token#}}",spellCheck:!1})]})]},E)),(0,p.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Bn(h=>[...h,{name:"",value:""}]),children:n("inspector.addHeader")}),(Y.method??"GET")!=="GET"&&(Y.method??"GET")!=="HEAD"&&(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.body")}),(0,p.jsx)("textarea",{value:Y.body??"",onChange:h=>ye({body:h.target.value}),rows:5,placeholder:'{"key": "{{input}}"}',spellCheck:!1})]}),(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.timeout")}),(0,p.jsx)("input",{type:"number",min:1e3,max:12e4,step:1e3,value:Y.timeoutMs??3e4,onChange:h=>ye({timeoutMs:Number(h.target.value)||void 0})})]}),(0,p.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.httpHint")})]}),Oo.length>0&&(0,p.jsxs)("details",{className:"wfc-vars",children:[(0,p.jsxs)("summary",{children:[n("inspector.vars")," (",Oo.length,")"]}),(0,p.jsx)("div",{className:"wfc-vars-list",children:Oo.map((h,E)=>(0,p.jsxs)("button",{className:"wfc-var-item",type:"button",onClick:()=>Or(h.ref),title:n("inspector.copyVar"),children:[(0,p.jsx)("code",{children:h.ref}),(0,p.jsx)("span",{children:h.label})]},`${h.ref}-${E}`))})]}),Y.kind==="knowledge-retrieval"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.knowledgeBase")}),(0,p.jsxs)("select",{value:Y.knowledgeBaseId??"",onChange:h=>ye({knowledgeBaseId:h.target.value===""?void 0:h.target.value}),children:[(0,p.jsx)("option",{value:"",children:n("inspector.knowledgeNone")}),Y.knowledgeBaseId&&!Cr.some(h=>h.id===Y.knowledgeBaseId)&&(0,p.jsx)("option",{value:Y.knowledgeBaseId,children:Y.knowledgeBaseId}),Cr.map(h=>(0,p.jsxs)("option",{value:h.id,children:[h.name," (",h.documentCount," docs \xB7 ",h.chunkCount," ",n("kb.chunks"),")"]},h.id))]}),(0,p.jsx)("small",{children:n("inspector.knowledgeBaseHint")})]}),(0,p.jsx)("button",{className:"wfc-btn",type:"button",onClick:Fl,children:n("inspector.knowledgeManage")}),(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.knowledgeQuery")}),(0,p.jsx)("textarea",{value:Y.query??"",onChange:h=>ye({query:h.target.value}),rows:4,placeholder:"{{input}}"}),(0,p.jsx)("small",{children:n("inspector.knowledgeQueryHint")})]}),(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.knowledgeTopK")}),(0,p.jsx)("input",{type:"number",min:1,max:10,step:1,value:Y.topK??3,onChange:h=>ye({topK:h.target.value===""?void 0:Number(h.target.value)})})]}),(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.knowledgeThreshold")}),(0,p.jsx)("input",{type:"number",min:0,step:.1,value:Y.scoreThreshold??0,onChange:h=>ye({scoreThreshold:h.target.value===""?void 0:Number(h.target.value)}),placeholder:"0"})]}),(0,p.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.knowledgeHint")})]}),Y.kind==="answer"&&(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("inspector.answer")}),(0,p.jsx)("textarea",{value:Y.answer??"",onChange:h=>ye({answer:h.target.value}),rows:6,placeholder:"{{input}}"}),(0,p.jsx)("small",{children:n("inspector.answerHint")})]}),Y.kind==="end"&&(0,p.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.endHint")})]}):(0,p.jsx)("p",{className:"wfc-inspector-empty",children:n("inspector.empty")})]})]}),(0,p.jsxs)("footer",{className:"wfc-run",children:[(0,p.jsxs)("div",{className:"wfc-run-head",children:[(0,p.jsx)("span",{children:n(te?"run.historyTitle":"run.title")}),(0,p.jsxs)("span",{className:"wfc-run-head-actions",children:[To&&!te&&(0,p.jsx)("span",{className:"wfc-run-status",children:To}),w==="run"&&!te&&(0,p.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Vl,children:n("run.stop")}),q.length>0&&(0,p.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{te||Br(),G(h=>!h)},disabled:w!==null,children:te?n("run.backToResult"):`${n("run.history")} (${q.length})`}),te&&q.length>0&&(0,p.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Pp()},disabled:re,children:n("run.clearHistory")}),!te&&D&&(0,p.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{R(null),_e(""),B(null),se(null),Q({})},children:n("run.clear")})]})]}),(0,p.jsxs)("div",{className:"wfc-run-scroll",children:[T&&!te&&(0,p.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:T}),te?q.length>0?(0,p.jsx)("div",{className:"wfc-history-list",children:q.map(h=>(0,p.jsxs)("button",{type:"button",className:`wfc-history-item${oe===h.id?" is-active":""}`,onClick:()=>Op(h),title:mp(h),children:[(0,p.jsx)("span",{className:`wfc-history-status is-${h.status}`,children:h.status==="success"?n("run.historySuccess"):n("run.historyFailed")}),(0,p.jsx)("span",{className:"wfc-history-time",children:vi(h.startedAt)}),(0,p.jsxs)("span",{className:"wfc-history-ms",children:[h.ms," ms",h.source==="stream"?` \xB7 ${n("run.historyStream")}`:""]}),(0,p.jsx)("span",{className:"wfc-history-preview",children:mp(h)||n("run.empty")})]},h.id))}):(0,p.jsx)("div",{className:"wfc-run-empty",children:n("run.historyEmpty")}):D?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)("div",{className:"wfc-run-output-label",children:Z?`${n(Z.kind==="single"?"run.singleOutput":"run.previewOutput")} \xB7 ${Z.title}`:n("run.output")}),Z&&(0,p.jsx)("div",{className:"wfc-preview-note",children:n(Z.kind==="single"?"run.singleHint":"run.previewHint")}),(0,p.jsx)("div",{className:"wfc-run-output",children:D.output||n("run.empty")}),(0,p.jsx)("div",{className:"wfc-steps",children:D.steps.map((h,E)=>(0,p.jsxs)("details",{className:"wfc-step",children:[(0,p.jsxs)("summary",{children:[(0,p.jsx)("span",{className:`wfc-step-dot wfc-step-${h.nodeType}`}),(0,p.jsx)("span",{children:h.title}),(0,p.jsxs)("span",{className:"wfc-step-meta",children:[h.branch&&(0,p.jsx)("span",{className:`wfc-branch-chip is-${h.branch}`,children:h.branch==="true"?n("run.branchTrue"):n("run.branchFalse")}),h.provider&&h.model?`${h.provider}/${h.model} \xB7 `:"",h.ms," ms"]})]}),(0,p.jsxs)("div",{className:"wfc-step-body",children:[(0,p.jsxs)("div",{children:[(0,p.jsx)("span",{children:"input"}),(0,p.jsx)("pre",{children:h.input||"\u2014"})]}),(0,p.jsxs)("div",{children:[(0,p.jsx)("span",{children:"output"}),(0,p.jsx)("pre",{children:h.output||"\u2014"})]}),h.fields&&Object.entries(h.fields).some(([O,U])=>!(O==="reasoning_content"&&U===""))&&(0,p.jsxs)("div",{children:[(0,p.jsx)("span",{children:"fields"}),(0,p.jsx)("pre",{children:Object.entries(h.fields).filter(([O,U])=>!(O==="reasoning_content"&&U==="")).map(([O,U])=>`${O}=${U}`).join(`
`)})]})]})]},`${h.nodeId}-${E}`))}),D.variables&&Object.keys(D.variables).length>0&&(0,p.jsxs)("div",{className:"wfc-usage",children:[n("run.variables"),": ",Object.entries(D.variables).map(([h,E])=>`${h}=${E}`).join(" \xB7 ")]}),D.usage&&(0,p.jsxs)("div",{className:"wfc-usage",children:["tokens: ",D.usage.inputTokens??0," in / ",D.usage.outputTokens??0," out"]})]}):P?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("div",{className:"wfc-run-output-label",children:[n("run.live"),Pr&&(0,p.jsxs)("span",{className:"wfc-run-live-node",children:[" \xB7 ",Pr.title]})]}),Lr&&(0,p.jsxs)("div",{className:"wfc-run-reasoning","aria-live":"polite",children:[(0,p.jsx)("div",{className:"wfc-run-reasoning-label",children:n("run.reasoning")}),(0,p.jsx)("pre",{children:Lr})]}),(0,p.jsx)("div",{className:"wfc-run-output wfc-run-live","aria-live":"polite",children:$r?(0,p.jsxs)(p.Fragment,{children:[$r,(0,p.jsx)("span",{className:"wfc-caret","aria-hidden":"true"})]}):(0,p.jsx)("span",{className:"wfc-run-waiting",children:n("run.liveWaiting")})}),(0,p.jsx)("div",{className:"wfc-live-nodes",children:P.nodes.map(h=>(0,p.jsxs)("div",{className:`wfc-live-node is-${h.status}`,children:[(0,p.jsx)("span",{className:`wfc-step-dot wfc-step-${h.nodeType}`}),(0,p.jsx)("span",{children:h.title}),(0,p.jsx)("span",{className:"wfc-live-state",children:h.status==="running"?n("run.nodeRunning"):n("run.nodeDone")})]},`${h.nodeId}-${h.index}`))})]}):(0,p.jsx)("div",{className:"wfc-run-empty",children:T?"":To||n("run.hint")})]})]}),Te&&(0,p.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:Kl,children:(0,p.jsxs)("div",{className:"wfc-monitor",role:"dialog","aria-modal":"true","aria-label":n("monitor.title"),onClick:h=>h.stopPropagation(),children:[(0,p.jsxs)("div",{className:"wfc-monitor-head",children:[(0,p.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,p.jsx)("strong",{children:n("monitor.title")}),(0,p.jsxs)("span",{children:[n("monitor.subtitle")," \xB7 ",n("monitor.retention")]})]}),(0,p.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,p.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{Ri()},disabled:ot,children:n("monitor.refresh")}),(0,p.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Kl,children:n("monitor.close")})]})]}),(0,p.jsxs)("div",{className:"wfc-monitor-scroll",children:[St&&(0,p.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:`${n("monitor.error")}\uFF1A${St}`}),ot&&!xe?(0,p.jsx)("div",{className:"wfc-run-empty",children:n("monitor.loading")}):xe?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("div",{className:"wfc-monitor-cards",children:[(0,p.jsxs)("div",{className:"wfc-monitor-card",children:[(0,p.jsx)("span",{children:n("monitor.totalRuns")}),(0,p.jsx)("strong",{children:xe.totals.runs}),(0,p.jsxs)("small",{children:[n("monitor.success")," ",xe.totals.success," \xB7 ",n("monitor.failed")," ",xe.totals.error," \xB7 ",n("monitor.cancelled")," ",xe.totals.cancelled]})]}),(0,p.jsxs)("div",{className:"wfc-monitor-card",children:[(0,p.jsx)("span",{children:n("monitor.successRate")}),(0,p.jsx)("strong",{children:hp(xe.totals.successRate)}),(0,p.jsxs)("small",{children:[xe.totals.appsWithRuns," / ",xe.totals.apps," ",n("monitor.appsWithRuns")]})]}),(0,p.jsxs)("div",{className:"wfc-monitor-card",children:[(0,p.jsx)("span",{children:n("monitor.avgDuration")}),(0,p.jsx)("strong",{children:xe.totals.avgMs===null?"\u2014":ki(xe.totals.avgMs)}),(0,p.jsxs)("small",{children:[n("monitor.totalDuration")," ",ki(xe.totals.totalMs)]})]}),(0,p.jsxs)("div",{className:"wfc-monitor-card",children:[(0,p.jsx)("span",{children:n("monitor.totalTokens")}),(0,p.jsx)("strong",{children:Si(xe.totals.totalTokens)}),(0,p.jsxs)("small",{children:[n("monitor.inputTokens")," ",Si(xe.totals.inputTokens)," \xB7 ",n("monitor.outputTokens")," ",Si(xe.totals.outputTokens)]})]})]}),(0,p.jsxs)("div",{className:"wfc-monitor-section-title",children:[n("monitor.byWorkflow")," (",xe.apps.length,")"]}),(0,p.jsxs)("div",{className:"wfc-monitor-apps",children:[(0,p.jsxs)("div",{className:"wfc-monitor-app-row is-head",children:[(0,p.jsx)("span",{children:n("monitor.appColumn")}),(0,p.jsx)("span",{children:n("monitor.runs")}),(0,p.jsx)("span",{children:n("monitor.rate")}),(0,p.jsx)("span",{children:n("monitor.avg")}),(0,p.jsx)("span",{children:n("monitor.tokens")}),(0,p.jsx)("span",{children:n("monitor.lastRun")})]}),xe.apps.map(h=>(0,p.jsxs)("div",{className:"wfc-monitor-app-row",title:h.appId,children:[(0,p.jsx)("span",{className:"wfc-monitor-app-name",children:h.appName}),(0,p.jsx)("span",{children:h.runs}),(0,p.jsx)("span",{children:hp(h.successRate)}),(0,p.jsx)("span",{children:h.avgMs===null?"\u2014":ki(h.avgMs)}),(0,p.jsx)("span",{children:Si(h.totalTokens)}),(0,p.jsx)("span",{children:h.lastRunAt?vi(h.lastRunAt):"\u2014"})]},h.appId))]}),(0,p.jsxs)("div",{className:"wfc-monitor-section-title",children:[n("monitor.recentRuns")," (",xe.recent.length,")"]}),xe.recent.length===0?(0,p.jsx)("div",{className:"wfc-run-empty",children:n("monitor.empty")}):(0,p.jsx)("div",{className:"wfc-monitor-recent",children:xe.recent.map(h=>(0,p.jsxs)("div",{className:"wfc-monitor-recent-row",children:[(0,p.jsx)("span",{className:`wfc-history-status is-${h.status}`,children:h.status==="success"?n("monitor.success"):h.cancelled?n("monitor.cancelled"):n("monitor.failed")}),(0,p.jsx)("span",{className:"wfc-monitor-recent-app",children:h.appName}),(0,p.jsxs)("span",{className:"wfc-monitor-recent-time",children:[vi(h.startedAt)," \xB7 ",ki(h.ms)]}),(0,p.jsx)("span",{className:"wfc-monitor-recent-preview",title:h.preview||void 0,children:h.preview||n("monitor.empty")})]},`${h.appId}-${h.id}`))})]}):(0,p.jsx)("div",{className:"wfc-run-empty",children:n("monitor.empty")})]})]})}),qe&&(0,p.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:ql,children:(0,p.jsxs)("div",{className:"wfc-kb",role:"dialog","aria-modal":"true","aria-label":n("kb.title"),onClick:h=>h.stopPropagation(),children:[(0,p.jsxs)("div",{className:"wfc-monitor-head",children:[(0,p.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,p.jsx)("strong",{children:n("kb.title")}),(0,p.jsx)("span",{children:n("kb.subtitle")})]}),(0,p.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,p.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{ut(Ln??void 0)},disabled:kr||Pe!==null,children:n("kb.refresh")}),(0,p.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:ql,children:n("kb.close")})]})]}),(0,p.jsxs)("div",{className:"wfc-kb-body",children:[Nr&&(0,p.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:Nr}),(0,p.jsxs)("div",{className:"wfc-kb-layout",children:[(0,p.jsxs)("aside",{className:"wfc-kb-side",children:[(0,p.jsxs)("div",{className:"wfc-kb-section-title",children:[n("kb.title")," (",Ue.length,")"]}),(0,p.jsxs)("div",{className:"wfc-kb-create",children:[(0,p.jsx)("input",{value:ko,onChange:h=>_r(h.target.value),placeholder:n("kb.name"),"aria-label":n("kb.name")}),(0,p.jsx)("input",{value:So,onChange:h=>Er(h.target.value),placeholder:n("kb.description"),"aria-label":n("kb.description")}),(0,p.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{Cp()},disabled:Pe!==null,children:n("kb.create")})]}),(0,p.jsx)("div",{className:"wfc-kb-list",children:kr&&Ue.length===0?(0,p.jsx)("div",{className:"wfc-run-empty",children:n("kb.loading")}):Ue.length===0?(0,p.jsx)("div",{className:"wfc-run-empty",children:n("kb.empty")}):Ue.map(h=>(0,p.jsxs)("button",{type:"button",className:`wfc-kb-item${h.id===Ln?" is-active":""}`,onClick:()=>Ep(h.id),title:h.description||h.name,children:[(0,p.jsx)("span",{className:"wfc-kb-item-name",children:h.name}),(0,p.jsxs)("span",{className:"wfc-kb-item-meta",children:[h.documentCount," docs \xB7 ",h.chunkCount," ",n("kb.chunks")]})]},h.id))})]}),(0,p.jsx)("section",{className:"wfc-kb-main",children:Ei&&!Se?(0,p.jsx)("div",{className:"wfc-run-empty",children:n("kb.loading")}):Se?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("div",{className:"wfc-kb-detail-head",children:[(0,p.jsxs)("div",{className:"wfc-kb-detail-titles",children:[(0,p.jsx)("strong",{children:Se.name}),Se.description&&(0,p.jsx)("span",{children:Se.description}),(0,p.jsxs)("small",{children:[Se.documentCount," docs \xB7 ",Se.chunkCount," ",n("kb.chunks")]})]}),(0,p.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:()=>{Mp()},disabled:Pe!==null,children:n("kb.kbDelete")})]}),(0,p.jsxs)("div",{className:"wfc-kb-section-title",children:[n("kb.documents")," (",Se.documents.length,")"]}),(0,p.jsx)("div",{className:"wfc-kb-docs",children:Se.documents.length===0?(0,p.jsx)("div",{className:"wfc-run-empty",children:n("kb.noDocs")}):Se.documents.map(h=>(0,p.jsxs)("div",{className:"wfc-kb-doc",children:[(0,p.jsxs)("div",{className:"wfc-kb-doc-info",children:[(0,p.jsx)("strong",{children:h.title}),(0,p.jsxs)("small",{children:[h.chars," chars \xB7 ",h.chunks," ",n("kb.chunks")]})]}),(0,p.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Ip(h.id)},disabled:Pe!==null,children:n("kb.docDelete")})]},h.id))}),(0,p.jsx)("div",{className:"wfc-kb-section-title",children:n("kb.addDoc")}),(0,p.jsxs)("div",{className:"wfc-kb-form",children:[(0,p.jsxs)("div",{className:"wfc-kb-form-tools",children:[(0,p.jsx)("input",{ref:Tr,type:"file",accept:".txt,.md,.markdown,.json,.csv,.log",style:{display:"none"},onChange:h=>{Tp(h)}}),(0,p.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Tr.current?.click(),disabled:Pe!==null,children:n("kb.pickFile")}),(0,p.jsx)("span",{children:n("kb.pickFileHint")})]}),(0,p.jsx)("input",{value:No,onChange:h=>_o(h.target.value),placeholder:n("kb.docTitlePlaceholder"),"aria-label":n("kb.docTitle")}),(0,p.jsx)("textarea",{value:Eo,onChange:h=>Co(h.target.value),placeholder:n("kb.docTextPlaceholder"),"aria-label":n("kb.docText"),rows:5}),(0,p.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{Ap()},disabled:Pe!==null,children:n("kb.docAdd")})]}),(0,p.jsx)("div",{className:"wfc-kb-section-title",children:n("kb.testTitle")}),(0,p.jsxs)("div",{className:"wfc-kb-query",children:[(0,p.jsx)("input",{value:Mo,onChange:h=>Ci(h.target.value),placeholder:n("kb.queryPlaceholder"),"aria-label":n("kb.query")}),(0,p.jsxs)("label",{className:"wfc-kb-topk",children:[(0,p.jsx)("span",{children:n("kb.topK")}),(0,p.jsx)("input",{type:"number",min:1,max:10,value:Ao,onChange:h=>Mi(Number(h.target.value)||3),"aria-label":n("kb.topK")})]}),(0,p.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{Dp()},disabled:Pe!==null,children:n(Pe==="query"?"kb.searching":"kb.search")})]}),_t&&(0,p.jsxs)("div",{className:"wfc-kb-results",ref:Ar,children:[(0,p.jsxs)("div",{className:"wfc-kb-result-meta",children:[_t.totalChunks," ",n("kb.totalChunks")," \xB7 Top ",_t.topK," \xB7 ",_t.tookMs," ms"]}),_t.hits.length===0?(0,p.jsx)("div",{className:"wfc-run-empty",children:n("kb.noHits")}):_t.hits.map((h,E)=>(0,p.jsxs)("div",{className:"wfc-kb-hit",children:[(0,p.jsxs)("div",{className:"wfc-kb-hit-head",children:[(0,p.jsxs)("span",{className:"wfc-kb-hit-rank",children:["#",E+1]}),(0,p.jsx)("strong",{children:h.title}),(0,p.jsxs)("span",{className:"wfc-kb-hit-meta",children:["chunk ",h.chunkIndex+1," \xB7 ",n("kb.score")," ",h.score.toFixed(3)]})]}),(0,p.jsx)("div",{className:"wfc-kb-hit-text",children:h.text})]},`${h.documentId}-${h.chunkIndex}-${E}`))]})]}):(0,p.jsx)("div",{className:"wfc-run-empty",children:n("kb.selectHint")})})]})]})]})}),ne&&He&&Y&&(0,p.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:Bl,children:(0,p.jsxs)("div",{className:"wfc-single",role:"dialog","aria-modal":"true","aria-label":n("single.title"),onClick:h=>h.stopPropagation(),children:[(0,p.jsxs)("div",{className:"wfc-monitor-head",children:[(0,p.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,p.jsxs)("strong",{children:[n("single.title")," \xB7 ",Y.title]}),(0,p.jsx)("span",{children:n("single.desc")})]}),(0,p.jsx)("span",{className:"wfc-monitor-head-actions",children:(0,p.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Bl,children:n("single.cancel")})})]}),(0,p.jsxs)("div",{className:"wfc-single-body",children:[(0,p.jsxs)("label",{className:"wfc-field",children:[(0,p.jsx)("span",{children:n("single.input")}),(0,p.jsx)("textarea",{value:pe,onChange:h=>we(h.target.value),rows:5,placeholder:"{{input}}"})]}),(0,p.jsx)("p",{className:"wfc-inspector-hint",children:n("single.note")}),(0,p.jsx)("div",{className:"wfc-single-actions",children:(0,p.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:Np,disabled:w!==null,children:n("single.run")})})]})]})})]})}function xp(){return(0,p.jsxs)("svg",{viewBox:"0 0 20 20",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"1.4","aria-hidden":"true",children:[(0,p.jsx)("rect",{x:"2.2",y:"7.2",width:"5.6",height:"5.6",rx:"1.6"}),(0,p.jsx)("rect",{x:"12.2",y:"2.6",width:"5.6",height:"5.6",rx:"1.6"}),(0,p.jsx)("rect",{x:"12.2",y:"11.8",width:"5.6",height:"5.6",rx:"1.6"}),(0,p.jsx)("path",{d:"M7.8 10h1.6c1.1 0 1.6-.5 1.6-1.6V5.4h1.2M9.4 10h1.6c1.1 0 1.6.5 1.6 1.6v2.9h-0.4",strokeLinecap:"round",strokeLinejoin:"round"})]})}var Ox=["slots","locale"];function Px(e){let t=e.locale;e.effect(()=>t.register(vr,{zh:zl,en:Ex}),"workflow-canvas: locale dictionaries"),e.effect(()=>{let r=document.createElement("style");return r.dataset.plugin="dsh-workflow-canvas",r.textContent=`${ip}
${ap}`,document.head.appendChild(r),()=>{r.remove()}},"workflow-canvas: styles");let n=t.bind(vr),o=()=>(0,p.jsx)(Ll,{children:(0,p.jsx)(bp,{locale:t})});e.slots.inject("main",()=>e.slots.register({name:"main",key:Hl,locale:vr},o)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:Hl,order:20,locale:vr,label:()=>n("panel")},xp))}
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
