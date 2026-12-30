var module = { exports: {} }; var exports = module.exports;Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
window.__ModuleLoader__.load({ id: "dsh-workflow-canvas", factory: (require) => {
"use strict";var mh=Object.create;var Zr=Object.defineProperty;var hh=Object.getOwnPropertyDescriptor;var gh=Object.getOwnPropertyNames;var wh=Object.getPrototypeOf,bh=Object.prototype.hasOwnProperty;var yh=(e,n,t)=>n in e?Zr(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var hi=(e,n)=>()=>(n||e((n={exports:{}}).exports,n),n.exports),vh=(e,n)=>{for(var t in n)Zr(e,t,{get:n[t],enumerable:!0})},Pc=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of gh(n))!bh.call(e,o)&&o!==t&&Zr(e,o,{get:()=>n[o],enumerable:!(r=hh(n,o))||r.enumerable});return e};var wa=(e,n,t)=>(t=e!=null?mh(wh(e)):{},Pc(n||!e||!e.__esModule?Zr(t,"default",{value:e,enumerable:!0}):t,e)),xh=e=>Pc(Zr({},"__esModule",{value:!0}),e);var ba=(e,n,t)=>yh(e,typeof n!="symbol"?n+"":n,t);var xf=hi(vf=>{"use strict";var Or=require("react");function h0(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var g0=typeof Object.is=="function"?Object.is:h0,w0=Or.useState,b0=Or.useEffect,y0=Or.useLayoutEffect,v0=Or.useDebugValue;function x0(e,n){var t=n(),r=w0({inst:{value:t,getSnapshot:n}}),o=r[0].inst,i=r[1];return y0(function(){o.value=t,o.getSnapshot=n,ic(o)&&i({inst:o})},[e,t,n]),b0(function(){return ic(o)&&i({inst:o}),e(function(){ic(o)&&i({inst:o})})},[e]),v0(t),t}function ic(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!g0(e,t)}catch{return!0}}function k0(e,n){return n()}var S0=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?k0:x0;vf.useSyncExternalStore=Or.useSyncExternalStore!==void 0?Or.useSyncExternalStore:S0});var Sf=hi((sT,kf)=>{"use strict";kf.exports=xf()});var Ef=hi(Nf=>{"use strict";var Hs=require("react"),N0=Sf();function E0(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var _0=typeof Object.is=="function"?Object.is:E0,C0=N0.useSyncExternalStore,T0=Hs.useRef,M0=Hs.useEffect,A0=Hs.useMemo,O0=Hs.useDebugValue;Nf.useSyncExternalStoreWithSelector=function(e,n,t,r,o){var i=T0(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=A0(function(){function c(h){if(!u){if(u=!0,p=h,h=r(h),o!==void 0&&s.hasValue){var y=s.value;if(o(y,h))return m=y}return m=h}if(y=m,_0(p,h))return y;var g=r(h);return o!==void 0&&o(y,g)?(p=h,y):(p=h,m=g)}var u=!1,p,m,f=t===void 0?null:t;return[function(){return c(n())},f===null?void 0:function(){return c(f())}]},[n,t,r,o]);var l=C0(e,i[0],i[1]);return M0(function(){s.hasValue=!0,s.value=l},[l]),O0(l),l}});var Cf=hi((lT,_f)=>{"use strict";_f.exports=Ef()});var vk={};vh(vk,{PANEL_ID:()=>bc,StudioIcon:()=>Sm,StudioNodeView:()=>We,StudioPage:()=>km,apply:()=>yk,inject:()=>bk,nodeTypes:()=>xm});module.exports=xh(vk);var $=wa(require("react"),1);var gi=Symbol.for("yaml.alias"),wi=Symbol.for("yaml.document"),Ct=Symbol.for("yaml.map"),ya=Symbol.for("yaml.pair"),ft=Symbol.for("yaml.scalar"),en=Symbol.for("yaml.seq"),ot=Symbol.for("yaml.node.type"),Tt=e=>!!e&&typeof e=="object"&&e[ot]===gi,Ft=e=>!!e&&typeof e=="object"&&e[ot]===wi,Mt=e=>!!e&&typeof e=="object"&&e[ot]===Ct,_e=e=>!!e&&typeof e=="object"&&e[ot]===ya,ke=e=>!!e&&typeof e=="object"&&e[ot]===ft,At=e=>!!e&&typeof e=="object"&&e[ot]===en;function Oe(e){if(e&&typeof e=="object")switch(e[ot]){case Ct:case en:return!0}return!1}function Te(e){if(e&&typeof e=="object")switch(e[ot]){case gi:case Ct:case ft:case en:return!0}return!1}var bi=e=>(ke(e)||Oe(e))&&!!e.anchor;var st=Symbol("break visit"),Lc=Symbol("skip children"),jt=Symbol("remove node");function Kt(e,n){let t=Rc(n);Ft(e)?nr(null,e.contents,t,Object.freeze([e]))===jt&&(e.contents=null):nr(null,e,t,Object.freeze([]))}Kt.BREAK=st;Kt.SKIP=Lc;Kt.REMOVE=jt;function nr(e,n,t,r){let o=$c(e,n,t,r);if(Te(o)||_e(o))return Hc(e,r,o),nr(e,o,t,r);if(typeof o!="symbol"){if(Oe(n)){r=Object.freeze(r.concat(n));for(let i=0;i<n.items.length;++i){let s=nr(i,n.items[i],t,r);if(typeof s=="number")i=s-1;else{if(s===st)return st;s===jt&&(n.items.splice(i,1),i-=1)}}}else if(_e(n)){r=Object.freeze(r.concat(n));let i=nr("key",n.key,t,r);if(i===st)return st;i===jt&&(n.key=null);let s=nr("value",n.value,t,r);if(s===st)return st;s===jt&&(n.value=null)}}return o}async function yi(e,n){let t=Rc(n);Ft(e)?await rr(null,e.contents,t,Object.freeze([e]))===jt&&(e.contents=null):await rr(null,e,t,Object.freeze([]))}yi.BREAK=st;yi.SKIP=Lc;yi.REMOVE=jt;async function rr(e,n,t,r){let o=await $c(e,n,t,r);if(Te(o)||_e(o))return Hc(e,r,o),rr(e,o,t,r);if(typeof o!="symbol"){if(Oe(n)){r=Object.freeze(r.concat(n));for(let i=0;i<n.items.length;++i){let s=await rr(i,n.items[i],t,r);if(typeof s=="number")i=s-1;else{if(s===st)return st;s===jt&&(n.items.splice(i,1),i-=1)}}}else if(_e(n)){r=Object.freeze(r.concat(n));let i=await rr("key",n.key,t,r);if(i===st)return st;i===jt&&(n.key=null);let s=await rr("value",n.value,t,r);if(s===st)return st;s===jt&&(n.value=null)}}return o}function Rc(e){return typeof e=="object"&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function $c(e,n,t,r){if(typeof t=="function")return t(e,n,r);if(Mt(n))return t.Map?.(e,n,r);if(At(n))return t.Seq?.(e,n,r);if(_e(n))return t.Pair?.(e,n,r);if(ke(n))return t.Scalar?.(e,n,r);if(Tt(n))return t.Alias?.(e,n,r)}function Hc(e,n,t){let r=n[n.length-1];if(Oe(r))r.items[e]=t;else if(_e(r))e==="key"?r.key=t:r.value=t;else if(Ft(r))r.contents=t;else{let o=Tt(r)?"alias":"scalar";throw new Error(`Cannot replace node with ${o} parent`)}}var kh={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},Sh=e=>e.replace(/[!,[\]{}]/g,n=>kh[n]),qt=class e{constructor(n,t){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,n),this.tags=Object.assign({},e.defaultTags,t)}clone(){let n=new e(this.yaml,this.tags);return n.docStart=this.docStart,n}atDocument(){let n=new e(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},e.defaultTags);break}return n}add(n,t){this.atNextDocument&&(this.yaml={explicit:e.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},e.defaultTags),this.atNextDocument=!1);let r=n.trim().split(/[ \t]+/),o=r.shift();switch(o){case"%TAG":{if(r.length!==2&&(t(0,"%TAG directive should contain exactly two parts"),r.length<2))return!1;let[i,s]=r;return this.tags[i]=s,!0}case"%YAML":{if(this.yaml.explicit=!0,r.length!==1)return t(0,"%YAML directive should contain exactly one part"),!1;let[i]=r;if(i==="1.1"||i==="1.2")return this.yaml.version=i,!0;{let s=/^\d+\.\d+$/.test(i);return t(6,`Unsupported YAML version ${i}`,s),!1}}default:return t(0,`Unknown directive ${o}`,!0),!1}}tagName(n,t){if(n==="!")return"!";if(n[0]!=="!")return t(`Not a valid tag: ${n}`),null;if(n[1]==="<"){let s=n.slice(2,-1);return s==="!"||s==="!!"?(t(`Verbatim tags aren't resolved, so ${n} is invalid.`),null):(n[n.length-1]!==">"&&t("Verbatim tags must end with a >"),s)}let[,r,o]=n.match(/^(.*!)([^!]*)$/s);o||t(`The ${n} tag has no suffix`);let i=this.tags[r];if(i)try{return i+decodeURIComponent(o)}catch(s){return t(String(s)),null}return r==="!"?n:(t(`Could not resolve tag: ${n}`),null)}tagString(n){for(let[t,r]of Object.entries(this.tags))if(n.startsWith(r))return t+Sh(n.substring(r.length));return n[0]==="!"?n:`!<${n}>`}toString(n){let t=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],r=Object.entries(this.tags),o;if(n&&r.length>0&&Te(n.contents)){let i={};Kt(n.contents,(s,l)=>{Te(l)&&l.tag&&(i[l.tag]=!0)}),o=Object.keys(i)}else o=[];for(let[i,s]of r)i==="!!"&&s==="tag:yaml.org,2002:"||(!n||o.some(l=>l.startsWith(s)))&&t.push(`%TAG ${i} ${s}`);return t.join(`
`)}};qt.defaultYaml={explicit:!1,version:"1.2"};qt.defaultTags={"!!":"tag:yaml.org,2002:"};function vi(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let t=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw new Error(t)}return!0}function va(e){let n=new Set;return Kt(e,{Value(t,r){r.anchor&&n.add(r.anchor)}}),n}function xa(e,n){for(let t=1;;++t){let r=`${e}${t}`;if(!n.has(r))return r}}function Vc(e,n){let t=[],r=new Map,o=null;return{onAnchor:i=>{t.push(i),o??(o=va(e));let s=xa(n,o);return o.add(s),s},setAnchors:()=>{for(let i of t){let s=r.get(i);if(typeof s=="object"&&s.anchor&&(ke(s.node)||Oe(s.node)))s.node.anchor=s.anchor;else{let l=new Error("Failed to resolve repeated object (this should not happen)");throw l.source=i,l}}},sourceObjects:r}}function dn(e,n,t,r){if(r&&typeof r=="object")if(Array.isArray(r))for(let o=0,i=r.length;o<i;++o){let s=r[o],l=dn(e,r,String(o),s);l===void 0?delete r[o]:l!==s&&(r[o]=l)}else if(r instanceof Map)for(let o of Array.from(r.keys())){let i=r.get(o),s=dn(e,r,o,i);s===void 0?r.delete(o):s!==i&&r.set(o,s)}else if(r instanceof Set)for(let o of Array.from(r)){let i=dn(e,r,o,o);i===void 0?r.delete(o):i!==o&&(r.delete(o),r.add(i))}else for(let[o,i]of Object.entries(r)){let s=dn(e,r,o,i);s===void 0?delete r[o]:s!==i&&(r[o]=s)}return e.call(n,t,r)}function Ye(e,n,t){if(Array.isArray(e))return e.map((r,o)=>Ye(r,String(o),t));if(e&&typeof e.toJSON=="function"){if(!t||!bi(e))return e.toJSON(n,t);let r={aliasCount:0,count:1,res:void 0};t.anchors.set(e,r),t.onCreate=i=>{r.res=i,delete t.onCreate};let o=e.toJSON(n,t);return t.onCreate&&t.onCreate(o),o}return typeof e=="bigint"&&!t?.keep?Number(e):e}var fn=class{constructor(n){Object.defineProperty(this,ot,{value:n})}clone(){let n=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(n.range=this.range.slice()),n}toJS(n,{mapAsMap:t,maxAliasCount:r,onAnchor:o,reviver:i}={}){if(!Ft(n))throw new TypeError("A document argument is required");let s={anchors:new Map,doc:n,keep:!0,mapAsMap:t===!0,mapKeyWarned:!1,maxAliasCount:typeof r=="number"?r:100},l=Ye(this,"",s);if(typeof o=="function")for(let{count:c,res:u}of s.anchors.values())o(u,c);return typeof i=="function"?dn(i,{"":l},"",l):l}};var tn=class extends fn{constructor(n){super(gi),this.source=n,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(n,t){if(t?.maxAliasCount===0)throw new ReferenceError("Alias resolution is disabled");let r;t?.aliasResolveCache?r=t.aliasResolveCache:(r=[],Kt(n,{Node:(i,s)=>{(Tt(s)||bi(s))&&r.push(s)}}),t&&(t.aliasResolveCache=r));let o;for(let i of r){if(i===this)break;i.anchor===this.source&&(o=i)}if(o&&t){let{anchors:i,doc:s,maxAliasCount:l}=t,c=i.get(o);if(c||(Ye(o,null,t),c=i.get(o)),c?.res===void 0){let u="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(u)}if(l>=0&&(c.count+=1,c.aliasCount===0&&(c.aliasCount=xi(s,o,i)),c.count*c.aliasCount>l)){let u="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(u)}}return o}toJSON(n,t){if(!t)return{source:this.source};let r=this.resolve(t.doc,t);if(!r){let o=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(o)}return t.anchors.get(r).res}toString(n,t,r){let o=`*${this.source}`;if(n){if(vi(this.source),n.options.verifyAliasOrder&&!n.anchors.has(this.source)){let i=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(i)}if(n.implicitKey)return`${o} `}return o}};function xi(e,n,t){if(Tt(n)){let r=n.resolve(e),o=t&&r&&t.get(r);return o?o.count*o.aliasCount:0}else if(Oe(n)){let r=0;for(let o of n.items){let i=xi(e,o,t);i>r&&(r=i)}return r}else if(_e(n)){let r=xi(e,n.key,t),o=xi(e,n.value,t);return Math.max(r,o)}return 1}var ki=e=>!e||typeof e!="function"&&typeof e!="object",ce=class extends fn{constructor(n){super(ft),this.value=n}toJSON(n,t){return t?.keep?this.value:Ye(this.value,n,t)}toString(){return String(this.value)}};ce.BLOCK_FOLDED="BLOCK_FOLDED";ce.BLOCK_LITERAL="BLOCK_LITERAL";ce.PLAIN="PLAIN";ce.QUOTE_DOUBLE="QUOTE_DOUBLE";ce.QUOTE_SINGLE="QUOTE_SINGLE";var Nh="tag:yaml.org,2002:";function Eh(e,n,t){if(n){let r=t.filter(i=>i.tag===n),o=r.find(i=>!i.format)??r[0];if(!o)throw new Error(`Tag ${n} not found`);return o}return t.find(r=>r.identify?.(e)&&!r.format)}function nn(e,n,t){if(Ft(e)&&(e=e.contents),Te(e))return e;if(_e(e)){let m=t.schema[Ct].createNode?.(t.schema,null,t);return m.items.push(e),m}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<"u"&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:r,onAnchor:o,onTagObj:i,schema:s,sourceObjects:l}=t,c;if(r&&e&&typeof e=="object"){if(c=l.get(e),c)return c.anchor??(c.anchor=o(e)),new tn(c.anchor);c={anchor:null,node:null},l.set(e,c)}n?.startsWith("!!")&&(n=Nh+n.slice(2));let u=Eh(e,n,s.tags);if(!u){if(e&&typeof e.toJSON=="function"&&(e=e.toJSON()),!e||typeof e!="object"){let m=new ce(e);return c&&(c.node=m),m}u=e instanceof Map?s[Ct]:Symbol.iterator in Object(e)?s[en]:s[Ct]}i&&(i(u),delete t.onTagObj);let p=u?.createNode?u.createNode(t.schema,e,t):typeof u?.nodeClass?.from=="function"?u.nodeClass.from(t.schema,e,t):new ce(e);return n?p.tag=n:u.default||(p.tag=u.tag),c&&(c.node=p),p}function Qr(e,n,t){let r=t;for(let o=n.length-1;o>=0;--o){let i=n[o];if(typeof i=="number"&&Number.isInteger(i)&&i>=0){let s=[];s[i]=r,r=s}else r=new Map([[i,r]])}return nn(r,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:e,sourceObjects:new Map})}var ir=e=>e==null||typeof e=="object"&&!!e[Symbol.iterator]().next().done,or=class extends fn{constructor(n,t){super(n),Object.defineProperty(this,"schema",{value:t,configurable:!0,enumerable:!1,writable:!0})}clone(n){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return n&&(t.schema=n),t.items=t.items.map(r=>Te(r)||_e(r)?r.clone(n):r),this.range&&(t.range=this.range.slice()),t}addIn(n,t){if(ir(n))this.add(t);else{let[r,...o]=n,i=this.get(r,!0);if(Oe(i))i.addIn(o,t);else if(i===void 0&&this.schema)this.set(r,Qr(this.schema,o,t));else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${o}`)}}deleteIn(n){let[t,...r]=n;if(r.length===0)return this.delete(t);let o=this.get(t,!0);if(Oe(o))return o.deleteIn(r);throw new Error(`Expected YAML collection at ${t}. Remaining path: ${r}`)}getIn(n,t){let[r,...o]=n,i=this.get(r,!0);return o.length===0?!t&&ke(i)?i.value:i:Oe(i)?i.getIn(o,t):void 0}hasAllNullValues(n){return this.items.every(t=>{if(!_e(t))return!1;let r=t.value;return r==null||n&&ke(r)&&r.value==null&&!r.commentBefore&&!r.comment&&!r.tag})}hasIn(n){let[t,...r]=n;if(r.length===0)return this.has(t);let o=this.get(t,!0);return Oe(o)?o.hasIn(r):!1}setIn(n,t){let[r,...o]=n;if(o.length===0)this.set(r,t);else{let i=this.get(r,!0);if(Oe(i))i.setIn(o,t);else if(i===void 0&&this.schema)this.set(r,Qr(this.schema,o,t));else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${o}`)}}};var zc=e=>e.replace(/^(?!$)(?: $)?/gm,"#");function bt(e,n){return/^\n+$/.test(e)?e.substring(1):n?e.replace(/^(?! *$)/gm,n):e}var Ut=(e,n,t)=>e.endsWith(`
`)?bt(t,n):t.includes(`
`)?`
`+bt(t,n):(e.endsWith(" ")?"":" ")+t;var ka="flow",Si="block",eo="quoted";function to(e,n,t="flow",{indentAtStart:r,lineWidth:o=80,minContentWidth:i=20,onFold:s,onOverflow:l}={}){if(!o||o<0)return e;o<i&&(i=0);let c=Math.max(1+i,1+o-n.length);if(e.length<=c)return e;let u=[],p={},m=o-n.length;typeof r=="number"&&(r>o-Math.max(2,i)?u.push(0):m=o-r);let f,h,y=!1,g=-1,w=-1,b=-1;t===Si&&(g=Bc(e,g,n.length),g!==-1&&(m=g+c));for(let v;v=e[g+=1];){if(t===eo&&v==="\\"){switch(w=g,e[g+1]){case"x":g+=3;break;case"u":g+=5;break;case"U":g+=9;break;default:g+=1}b=g}if(v===`
`)t===Si&&(g=Bc(e,g,n.length)),m=g+n.length+c,f=void 0;else{if(v===" "&&h&&h!==" "&&h!==`
`&&h!=="	"){let k=e[g+1];k&&k!==" "&&k!==`
`&&k!=="	"&&(f=g)}if(g>=m)if(f)u.push(f),m=f+c,f=void 0;else if(t===eo){for(;h===" "||h==="	";)h=v,v=e[g+=1],y=!0;let k=g>b+1?g-2:w-1;if(p[k])return e;u.push(k),p[k]=!0,m=k+c,f=void 0}else y=!0}h=v}if(y&&l&&l(),u.length===0)return e;s&&s();let E=e.slice(0,u[0]);for(let v=0;v<u.length;++v){let k=u[v],N=u[v+1]||e.length;k===0?E=`
${n}${e.slice(0,N)}`:(t===eo&&p[k]&&(E+=`${e[k]}\\`),E+=`
${n}${e.slice(k+1,N)}`)}return E}function Bc(e,n,t){let r=n,o=n+1,i=e[o];for(;i===" "||i==="	";)if(n<o+t)i=e[++n];else{do i=e[++n];while(i&&i!==`
`);r=n,o=n+1,i=e[o]}return r}var Ei=(e,n)=>({indentAtStart:n?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),_i=e=>/^(%|---|\.\.\.)/m.test(e);function _h(e,n,t){if(!n||n<0)return!1;let r=n-t,o=e.length;if(o<=r)return!1;for(let i=0,s=0;i<o;++i)if(e[i]===`
`){if(i-s>r)return!0;if(s=i+1,o-s<=r)return!1}return!0}function no(e,n){let t=JSON.stringify(e);if(n.options.doubleQuotedAsJSON)return t;let{implicitKey:r}=n,o=n.options.doubleQuotedMinMultiLineLength,i=n.indent||(_i(e)?"  ":""),s="",l=0;for(let c=0,u=t[c];u;u=t[++c])if(u===" "&&t[c+1]==="\\"&&t[c+2]==="n"&&(s+=t.slice(l,c)+"\\ ",c+=1,l=c,u="\\"),u==="\\")switch(t[c+1]){case"u":{s+=t.slice(l,c);let p=t.substr(c+2,4);switch(p){case"0000":s+="\\0";break;case"0007":s+="\\a";break;case"000b":s+="\\v";break;case"001b":s+="\\e";break;case"0085":s+="\\N";break;case"00a0":s+="\\_";break;case"2028":s+="\\L";break;case"2029":s+="\\P";break;default:p.substr(0,2)==="00"?s+="\\x"+p.substr(2):s+=t.substr(c,6)}c+=5,l=c+1}break;case"n":if(r||t[c+2]==='"'||t.length<o)c+=1;else{for(s+=t.slice(l,c)+`

`;t[c+2]==="\\"&&t[c+3]==="n"&&t[c+4]!=='"';)s+=`
`,c+=2;s+=i,t[c+2]===" "&&(s+="\\"),c+=1,l=c+1}break;default:c+=1}return s=l?s+t.slice(l):t,r?s:to(s,i,eo,Ei(n,!1))}function Sa(e,n){if(n.options.singleQuote===!1||n.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return no(e,n);let t=n.indent||(_i(e)?"  ":""),r="'"+e.replace(/'/g,"''").replace(/\n+/g,`$&
${t}`)+"'";return n.implicitKey?r:to(r,t,ka,Ei(n,!1))}function sr(e,n){let{singleQuote:t}=n.options,r;if(t===!1)r=no;else{let o=e.includes('"'),i=e.includes("'");o&&!i?r=Sa:i&&!o?r=no:r=t?Sa:no}return r(e,n)}var Na;try{Na=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{Na=/\n+(?!\n|$)/g}function Ni({comment:e,type:n,value:t},r,o,i){let{blockQuote:s,commentString:l,lineWidth:c}=r.options;if(!s||/\n[\t ]+$/.test(t))return sr(t,r);let u=r.indent||(r.forceBlockIndent||_i(t)?"  ":""),p=s==="literal"?!0:s==="folded"||n===ce.BLOCK_FOLDED?!1:n===ce.BLOCK_LITERAL?!0:!_h(t,c,u.length);if(!t)return p?`|
`:`>
`;let m,f;for(f=t.length;f>0;--f){let N=t[f-1];if(N!==`
`&&N!=="	"&&N!==" ")break}let h=t.substring(f),y=h.indexOf(`
`);y===-1?m="-":t===h||y!==h.length-1?(m="+",i&&i()):m="",h&&(t=t.slice(0,-h.length),h[h.length-1]===`
`&&(h=h.slice(0,-1)),h=h.replace(Na,`$&${u}`));let g=!1,w,b=-1;for(w=0;w<t.length;++w){let N=t[w];if(N===" ")g=!0;else if(N===`
`)b=w;else break}let E=t.substring(0,b<w?b+1:w);E&&(t=t.substring(E.length),E=E.replace(/\n+/g,`$&${u}`));let k=(g?u?"2":"1":"")+m;if(e&&(k+=" "+l(e.replace(/ ?[\r\n]+/g," ")),o&&o()),!p){let N=t.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${u}`),C=!1,A=Ei(r,!0);s!=="folded"&&n!==ce.BLOCK_FOLDED&&(A.onOverflow=()=>{C=!0});let M=to(`${E}${N}${h}`,u,Si,A);if(!C)return`>${k}
${u}${M}`}return t=t.replace(/\n+/g,`$&${u}`),`|${k}
${u}${E}${t}${h}`}function Ch(e,n,t,r){let{type:o,value:i}=e,{actualString:s,implicitKey:l,indent:c,indentStep:u,inFlow:p}=n;if(l&&i.includes(`
`)||p&&/[[\]{},]/.test(i))return sr(i,n);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(i))return l||p||!i.includes(`
`)?sr(i,n):Ni(e,n,t,r);if(!l&&!p&&o!==ce.PLAIN&&i.includes(`
`))return Ni(e,n,t,r);if(_i(i)){if(c==="")return n.forceBlockIndent=!0,Ni(e,n,t,r);if(l&&c===u)return sr(i,n)}let m=i.replace(/\n+/g,`$&
${c}`);if(s){let f=g=>g.default&&g.tag!=="tag:yaml.org,2002:str"&&g.test?.test(m),{compat:h,tags:y}=n.doc.schema;if(y.some(f)||h?.some(f))return sr(i,n)}return l?m:to(m,c,ka,Ei(n,!1))}function Dn(e,n,t,r){let{implicitKey:o,inFlow:i}=n,s=typeof e.value=="string"?e:Object.assign({},e,{value:String(e.value)}),{type:l}=e;l!==ce.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(s.value)&&(l=ce.QUOTE_DOUBLE);let c=p=>{switch(p){case ce.BLOCK_FOLDED:case ce.BLOCK_LITERAL:return o||i?sr(s.value,n):Ni(s,n,t,r);case ce.QUOTE_DOUBLE:return no(s.value,n);case ce.QUOTE_SINGLE:return Sa(s.value,n);case ce.PLAIN:return Ch(s,n,t,r);default:return null}},u=c(l);if(u===null){let{defaultKeyType:p,defaultStringType:m}=n.options,f=o&&p||m;if(u=c(f),u===null)throw new Error(`Unsupported default string type ${f}`)}return u}function Ci(e,n){let t=Object.assign({blockQuote:!0,commentString:zc,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},e.schema.toStringOptions,n),r;switch(t.collectionStyle){case"block":r=!1;break;case"flow":r=!0;break;default:r=null}return{anchors:new Set,doc:e,flowCollectionPadding:t.flowCollectionPadding?" ":"",indent:"",indentStep:typeof t.indent=="number"?" ".repeat(t.indent):"  ",inFlow:r,options:t}}function Th(e,n){if(n.tag){let o=e.filter(i=>i.tag===n.tag);if(o.length>0)return o.find(i=>i.format===n.format)??o[0]}let t,r;if(ke(n)){r=n.value;let o=e.filter(i=>i.identify?.(r));if(o.length>1){let i=o.filter(s=>s.test);i.length>0&&(o=i)}t=o.find(i=>i.format===n.format)??o.find(i=>!i.format)}else r=n,t=e.find(o=>o.nodeClass&&r instanceof o.nodeClass);if(!t){let o=r?.constructor?.name??(r===null?"null":typeof r);throw new Error(`Tag not resolved for ${o} value`)}return t}function Mh(e,n,{anchors:t,doc:r}){if(!r.directives)return"";let o=[],i=(ke(e)||Oe(e))&&e.anchor;i&&vi(i)&&(t.add(i),o.push(`&${i}`));let s=e.tag??(n.default?null:n.tag);return s&&o.push(r.directives.tagString(s)),o.join(" ")}function rn(e,n,t,r){if(_e(e))return e.toString(n,t,r);if(Tt(e)){if(n.doc.directives)return e.toString(n);if(n.resolvedAliases?.has(e))throw new TypeError("Cannot stringify circular structure without alias nodes");n.resolvedAliases?n.resolvedAliases.add(e):n.resolvedAliases=new Set([e]),e=e.resolve(n.doc)}let o,i=Te(e)?e:n.doc.createNode(e,{onTagObj:c=>o=c});o??(o=Th(n.doc.schema.tags,i));let s=Mh(i,o,n);s.length>0&&(n.indentAtStart=(n.indentAtStart??0)+s.length+1);let l=typeof o.stringify=="function"?o.stringify(i,n,t,r):ke(i)?Dn(i,n,t,r):i.toString(n,t,r);return s?ke(i)||l[0]==="{"||l[0]==="["?`${s} ${l}`:`${s}
${n.indent}${l}`:l}function Fc({key:e,value:n},t,r,o){let{allNullValues:i,doc:s,indent:l,indentStep:c,options:{commentString:u,indentSeq:p,simpleKeys:m}}=t,f=Te(e)&&e.comment||null;if(m){if(f)throw new Error("With simple keys, key nodes cannot have comments");if(Oe(e)||!Te(e)&&typeof e=="object"){let A="With simple keys, collection cannot be used as a key value";throw new Error(A)}}let h=!m&&(!e||f&&n==null&&!t.inFlow||Oe(e)||(ke(e)?e.type===ce.BLOCK_FOLDED||e.type===ce.BLOCK_LITERAL:typeof e=="object"));t=Object.assign({},t,{allNullValues:!1,implicitKey:!h&&(m||!i),indent:l+c});let y=!1,g=!1,w=rn(e,t,()=>y=!0,()=>g=!0);if(!h&&!t.inFlow&&w.length>1024){if(m)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");h=!0}if(t.inFlow){if(i||n==null)return y&&r&&r(),w===""?"?":h?`? ${w}`:w}else if(i&&!m||n==null&&h)return w=`? ${w}`,f&&!y?w+=Ut(w,t.indent,u(f)):g&&o&&o(),w;y&&(f=null),h?(f&&(w+=Ut(w,t.indent,u(f))),w=`? ${w}
${l}:`):(w=`${w}:`,f&&(w+=Ut(w,t.indent,u(f))));let b,E,v;Te(n)?(b=!!n.spaceBefore,E=n.commentBefore,v=n.comment):(b=!1,E=null,v=null,n&&typeof n=="object"&&(n=s.createNode(n))),t.implicitKey=!1,!h&&!f&&ke(n)&&(t.indentAtStart=w.length+1),g=!1,!p&&c.length>=2&&!t.inFlow&&!h&&At(n)&&!n.flow&&!n.tag&&!n.anchor&&(t.indent=t.indent.substring(2));let k=!1,N=rn(n,t,()=>k=!0,()=>g=!0),C=" ";if(f||b||E){if(C=b?`
`:"",E){let A=u(E);C+=`
${bt(A,t.indent)}`}N===""&&!t.inFlow?C===`
`&&v&&(C=`

`):C+=`
${t.indent}`}else if(!h&&Oe(n)){let A=N[0],M=N.indexOf(`
`),R=M!==-1,X=t.inFlow??n.flow??n.items.length===0;if(R||!X){let F=!1;if(R&&(A==="&"||A==="!")){let G=N.indexOf(" ");A==="&"&&G!==-1&&G<M&&N[G+1]==="!"&&(G=N.indexOf(" ",G+1)),(G===-1||M<G)&&(F=!0)}F||(C=`
${t.indent}`)}}else(N===""||N[0]===`
`)&&(C="");return w+=C+N,t.inFlow?k&&r&&r():v&&!k?w+=Ut(w,t.indent,u(v)):g&&o&&o(),w}function Ti(e,n){(e==="debug"||e==="warn")&&console.warn(n)}var Mi="<<",Ot={identify:e=>e===Mi||typeof e=="symbol"&&e.description===Mi,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new ce(Symbol(Mi)),{addToJSMap:_a}),stringify:()=>Mi},jc=(e,n)=>(Ot.identify(n)||ke(n)&&(!n.type||n.type===ce.PLAIN)&&Ot.identify(n.value))&&e?.doc.schema.tags.some(t=>t.tag===Ot.tag&&t.default);function _a(e,n,t){let r=Kc(e,t);if(At(r))for(let o of r.items)Ea(e,n,o);else if(Array.isArray(r))for(let o of r)Ea(e,n,o);else Ea(e,n,r)}function Ea(e,n,t){let r=Kc(e,t);if(!Mt(r))throw new Error("Merge sources must be maps or map aliases");let o=r.toJSON(null,e,Map);for(let[i,s]of o)n instanceof Map?n.has(i)||n.set(i,s):n instanceof Set?n.add(i):Object.prototype.hasOwnProperty.call(n,i)||Object.defineProperty(n,i,{value:s,writable:!0,enumerable:!0,configurable:!0});return n}function Kc(e,n){return e&&Tt(n)?n.resolve(e.doc,e):n}function Ai(e,n,{key:t,value:r}){if(Te(t)&&t.addToJSMap)t.addToJSMap(e,n,r);else if(jc(e,t))_a(e,n,r);else{let o=Ye(t,"",e);if(n instanceof Map)n.set(o,Ye(r,o,e));else if(n instanceof Set)n.add(o);else{let i=Ah(t,o,e),s=Ye(r,i,e);i in n?Object.defineProperty(n,i,{value:s,writable:!0,enumerable:!0,configurable:!0}):n[i]=s}}return n}function Ah(e,n,t){if(n===null)return"";if(typeof n!="object")return String(n);if(Te(e)&&t?.doc){let r=Ci(t.doc,{});r.anchors=new Set;for(let i of t.anchors.keys())r.anchors.add(i.anchor);r.inFlow=!0,r.inStringifyKey=!0;let o=e.toString(r);if(!t.mapKeyWarned){let i=JSON.stringify(o);i.length>40&&(i=i.substring(0,36)+'..."'),Ti(t.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${i}. Set mapAsMap: true to use object keys.`),t.mapKeyWarned=!0}return o}return JSON.stringify(n)}function ar(e,n,t){let r=nn(e,void 0,t),o=nn(n,void 0,t);return new ze(r,o)}var ze=class e{constructor(n,t=null){Object.defineProperty(this,ot,{value:ya}),this.key=n,this.value=t}clone(n){let{key:t,value:r}=this;return Te(t)&&(t=t.clone(n)),Te(r)&&(r=r.clone(n)),new e(t,r)}toJSON(n,t){let r=t?.mapAsMap?new Map:{};return Ai(t,r,this)}toString(n,t,r){return n?.doc?Fc(this,n,t,r):JSON.stringify(this)}};function Ii(e,n,t){return(n.inFlow??e.flow?Ih:Oh)(e,n,t)}function Oh({comment:e,items:n},t,{blockItemPrefix:r,flowChars:o,itemIndent:i,onChompKeep:s,onComment:l}){let{indent:c,options:{commentString:u}}=t,p=Object.assign({},t,{indent:i,type:null}),m=!1,f=[];for(let y=0;y<n.length;++y){let g=n[y],w=null;if(Te(g))!m&&g.spaceBefore&&f.push(""),Oi(t,f,g.commentBefore,m),g.comment&&(w=g.comment);else if(_e(g)){let E=Te(g.key)?g.key:null;E&&(!m&&E.spaceBefore&&f.push(""),Oi(t,f,E.commentBefore,m))}m=!1;let b=rn(g,p,()=>w=null,()=>m=!0);w&&(b+=Ut(b,i,u(w))),m&&w&&(m=!1),f.push(r+b)}let h;if(f.length===0)h=o.start+o.end;else{h=f[0];for(let y=1;y<f.length;++y){let g=f[y];h+=g?`
${c}${g}`:`
`}}return e?(h+=`
`+bt(u(e),c),l&&l()):m&&s&&s(),h}function Ih({items:e},n,{flowChars:t,itemIndent:r}){let{indent:o,indentStep:i,flowCollectionPadding:s,options:{commentString:l}}=n;r+=i;let c=Object.assign({},n,{indent:r,inFlow:!0,type:null}),u=!1,p=0,m=[];for(let y=0;y<e.length;++y){let g=e[y],w=null;if(Te(g))g.spaceBefore&&m.push(""),Oi(n,m,g.commentBefore,!1),g.comment&&(w=g.comment);else if(_e(g)){let E=Te(g.key)?g.key:null;E&&(E.spaceBefore&&m.push(""),Oi(n,m,E.commentBefore,!1),E.comment&&(u=!0));let v=Te(g.value)?g.value:null;v?(v.comment&&(w=v.comment),v.commentBefore&&(u=!0)):g.value==null&&E?.comment&&(w=E.comment)}w&&(u=!0);let b=rn(g,c,()=>w=null);u||(u=m.length>p||b.includes(`
`)),y<e.length-1?b+=",":n.options.trailingComma&&(n.options.lineWidth>0&&(u||(u=m.reduce((E,v)=>E+v.length+2,2)+(b.length+2)>n.options.lineWidth)),u&&(b+=",")),w&&(b+=Ut(b,r,l(w))),m.push(b),p=m.length}let{start:f,end:h}=t;if(m.length===0)return f+h;if(!u){let y=m.reduce((g,w)=>g+w.length+2,2);u=n.options.lineWidth>0&&y>n.options.lineWidth}if(u){let y=f;for(let g of m)y+=g?`
${i}${o}${g}`:`
`;return`${y}
${o}${h}`}else return`${f}${s}${m.join(" ")}${s}${h}`}function Oi({indent:e,options:{commentString:n}},t,r,o){if(r&&o&&(r=r.replace(/^\n+/,"")),r){let i=bt(n(r),e);t.push(i.trimStart())}}function pn(e,n){let t=ke(n)?n.value:n;for(let r of e)if(_e(r)&&(r.key===n||r.key===t||ke(r.key)&&r.key.value===t))return r}var je=class extends or{static get tagName(){return"tag:yaml.org,2002:map"}constructor(n){super(Ct,n),this.items=[]}static from(n,t,r){let{keepUndefined:o,replacer:i}=r,s=new this(n),l=(c,u)=>{if(typeof i=="function")u=i.call(t,c,u);else if(Array.isArray(i)&&!i.includes(c))return;(u!==void 0||o)&&s.items.push(ar(c,u,r))};if(t instanceof Map)for(let[c,u]of t)l(c,u);else if(t&&typeof t=="object")for(let c of Object.keys(t))l(c,t[c]);return typeof n.sortMapEntries=="function"&&s.items.sort(n.sortMapEntries),s}add(n,t){let r;_e(n)?r=n:!n||typeof n!="object"||!("key"in n)?r=new ze(n,n?.value):r=new ze(n.key,n.value);let o=pn(this.items,r.key),i=this.schema?.sortMapEntries;if(o){if(!t)throw new Error(`Key ${r.key} already set`);ke(o.value)&&ki(r.value)?o.value.value=r.value:o.value=r.value}else if(i){let s=this.items.findIndex(l=>i(r,l)<0);s===-1?this.items.push(r):this.items.splice(s,0,r)}else this.items.push(r)}delete(n){let t=pn(this.items,n);return t?this.items.splice(this.items.indexOf(t),1).length>0:!1}get(n,t){let o=pn(this.items,n)?.value;return(!t&&ke(o)?o.value:o)??void 0}has(n){return!!pn(this.items,n)}set(n,t){this.add(new ze(n,t),!0)}toJSON(n,t,r){let o=r?new r:t?.mapAsMap?new Map:{};t?.onCreate&&t.onCreate(o);for(let i of this.items)Ai(t,o,i);return o}toString(n,t,r){if(!n)return JSON.stringify(this);for(let o of this.items)if(!_e(o))throw new Error(`Map items must all be pairs; found ${JSON.stringify(o)} instead`);return!n.allNullValues&&this.hasAllNullValues(!1)&&(n=Object.assign({},n,{allNullValues:!0})),Ii(this,n,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:n.indent||"",onChompKeep:r,onComment:t})}};var It={collection:"map",default:!0,nodeClass:je,tag:"tag:yaml.org,2002:map",resolve(e,n){return Mt(e)||n("Expected a mapping for this tag"),e},createNode:(e,n,t)=>je.from(e,n,t)};var Qe=class extends or{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(n){super(en,n),this.items=[]}add(n){this.items.push(n)}delete(n){let t=Di(n);return typeof t!="number"?!1:this.items.splice(t,1).length>0}get(n,t){let r=Di(n);if(typeof r!="number")return;let o=this.items[r];return!t&&ke(o)?o.value:o}has(n){let t=Di(n);return typeof t=="number"&&t<this.items.length}set(n,t){let r=Di(n);if(typeof r!="number")throw new Error(`Expected a valid index, not ${n}.`);let o=this.items[r];ke(o)&&ki(t)?o.value=t:this.items[r]=t}toJSON(n,t){let r=[];t?.onCreate&&t.onCreate(r);let o=0;for(let i of this.items)r.push(Ye(i,String(o++),t));return r}toString(n,t,r){return n?Ii(this,n,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(n.indent||"")+"  ",onChompKeep:r,onComment:t}):JSON.stringify(this)}static from(n,t,r){let{replacer:o}=r,i=new this(n);if(t&&Symbol.iterator in Object(t)){let s=0;for(let l of t){if(typeof o=="function"){let c=t instanceof Set?l:String(s++);l=o.call(t,c,l)}i.items.push(nn(l,void 0,r))}}return i}};function Di(e){let n=ke(e)?e.value:e;return n&&typeof n=="string"&&(n=Number(n)),typeof n=="number"&&Number.isInteger(n)&&n>=0?n:null}var Dt={collection:"seq",default:!0,nodeClass:Qe,tag:"tag:yaml.org,2002:seq",resolve(e,n){return At(e)||n("Expected a sequence for this tag"),e},createNode:(e,n,t)=>Qe.from(e,n,t)};var mn={identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify(e,n,t,r){return n=Object.assign({actualString:!0},n),Dn(e,n,t,r)}};var Pn={identify:e=>e==null,createNode:()=>new ce(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new ce(null),stringify:({source:e},n)=>typeof e=="string"&&Pn.test.test(e)?e:n.options.nullStr};var ro={identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new ce(e[0]==="t"||e[0]==="T"),stringify({source:e,value:n},t){if(e&&ro.test.test(e)){let r=e[0]==="t"||e[0]==="T";if(n===r)return e}return n?t.options.trueStr:t.options.falseStr}};function et({format:e,minFractionDigits:n,tag:t,value:r}){if(typeof r=="bigint")return String(r);let o=typeof r=="number"?r:Number(r);if(!isFinite(o))return isNaN(o)?".nan":o<0?"-.inf":".inf";let i=Object.is(r,-0)?"-0":JSON.stringify(r);if(!e&&n&&(!t||t==="tag:yaml.org,2002:float")&&/^-?\d/.test(i)&&!i.includes("e")){let s=i.indexOf(".");s<0&&(s=i.length,i+=".");let l=n-(i.length-s-1);for(;l-- >0;)i+="0"}return i}var Pi={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:et},Li={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let n=Number(e.value);return isFinite(n)?n.toExponential():et(e)}},Ri={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let n=new ce(parseFloat(e)),t=e.indexOf(".");return t!==-1&&e[e.length-1]==="0"&&(n.minFractionDigits=e.length-t-1),n},stringify:et};var $i=e=>typeof e=="bigint"||Number.isInteger(e),Ca=(e,n,t,{intAsBigInt:r})=>r?BigInt(e):parseInt(e.substring(n),t);function qc(e,n,t){let{value:r}=e;return $i(r)&&r>=0?t+r.toString(n):et(e)}var Hi={identify:e=>$i(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(e,n,t)=>Ca(e,2,8,t),stringify:e=>qc(e,8,"0o")},Vi={identify:$i,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(e,n,t)=>Ca(e,0,10,t),stringify:et},zi={identify:e=>$i(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(e,n,t)=>Ca(e,2,16,t),stringify:e=>qc(e,16,"0x")};var Uc=[It,Dt,mn,Pn,ro,Hi,Vi,zi,Pi,Li,Ri];function Yc(e){return typeof e=="bigint"||Number.isInteger(e)}var Bi=({value:e})=>JSON.stringify(e),Dh=[{identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify:Bi},{identify:e=>e==null,createNode:()=>new ce(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:Bi},{identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:e=>e==="true",stringify:Bi},{identify:Yc,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,n,{intAsBigInt:t})=>t?BigInt(e):parseInt(e,10),stringify:({value:e})=>Yc(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:Bi}],Ph={default:!0,tag:"",test:/^/,resolve(e,n){return n(`Unresolved plain scalar ${JSON.stringify(e)}`),e}},Gc=[It,Dt].concat(Dh,Ph);var oo={identify:e=>e instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(e,n){if(typeof atob=="function"){let t=atob(e.replace(/[\n\r]/g,"")),r=new Uint8Array(t.length);for(let o=0;o<t.length;++o)r[o]=t.charCodeAt(o);return r}else return n("This environment does not support reading binary tags; either Buffer or atob is required"),e},stringify({comment:e,type:n,value:t},r,o,i){if(!t)return"";let s=t,l;if(typeof btoa=="function"){let c="";for(let u=0;u<s.length;++u)c+=String.fromCharCode(s[u]);l=btoa(c)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(n??(n=ce.BLOCK_LITERAL),n!==ce.QUOTE_DOUBLE){let c=Math.max(r.options.lineWidth-r.indent.length,r.options.minContentWidth),u=Math.ceil(l.length/c),p=new Array(u);for(let m=0,f=0;m<u;++m,f+=c)p[m]=l.substr(f,c);l=p.join(n===ce.BLOCK_LITERAL?`
`:" ")}return Dn({comment:e,type:n,value:l},r,o,i)}};function Ta(e,n){if(At(e))for(let t=0;t<e.items.length;++t){let r=e.items[t];if(!_e(r)){if(Mt(r)){r.items.length>1&&n("Each pair must have its own sequence indicator");let o=r.items[0]||new ze(new ce(null));if(r.commentBefore&&(o.key.commentBefore=o.key.commentBefore?`${r.commentBefore}
${o.key.commentBefore}`:r.commentBefore),r.comment){let i=o.value??o.key;i.comment=i.comment?`${r.comment}
${i.comment}`:r.comment}r=o}e.items[t]=_e(r)?r:new ze(r)}}else n("Expected a sequence for this tag");return e}function Ma(e,n,t){let{replacer:r}=t,o=new Qe(e);o.tag="tag:yaml.org,2002:pairs";let i=0;if(n&&Symbol.iterator in Object(n))for(let s of n){typeof r=="function"&&(s=r.call(n,String(i++),s));let l,c;if(Array.isArray(s))if(s.length===2)l=s[0],c=s[1];else throw new TypeError(`Expected [key, value] tuple: ${s}`);else if(s&&s instanceof Object){let u=Object.keys(s);if(u.length===1)l=u[0],c=s[l];else throw new TypeError(`Expected tuple with one key, not ${u.length} keys`)}else l=s;o.items.push(ar(l,c,t))}return o}var io={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:Ta,createNode:Ma};var lr=class e extends Qe{constructor(){super(),this.add=je.prototype.add.bind(this),this.delete=je.prototype.delete.bind(this),this.get=je.prototype.get.bind(this),this.has=je.prototype.has.bind(this),this.set=je.prototype.set.bind(this),this.tag=e.tag}toJSON(n,t){if(!t)return super.toJSON(n);let r=new Map;t?.onCreate&&t.onCreate(r);for(let o of this.items){let i,s;if(_e(o)?(i=Ye(o.key,"",t),s=Ye(o.value,i,t)):i=Ye(o,"",t),r.has(i))throw new Error("Ordered maps must not include duplicate keys");r.set(i,s)}return r}static from(n,t,r){let o=Ma(n,t,r),i=new this;return i.items=o.items,i}};lr.tag="tag:yaml.org,2002:omap";var so={collection:"seq",identify:e=>e instanceof Map,nodeClass:lr,default:!1,tag:"tag:yaml.org,2002:omap",resolve(e,n){let t=Ta(e,n),r=[];for(let{key:o}of t.items)ke(o)&&(r.includes(o.value)?n(`Ordered maps must not include duplicate keys: ${o.value}`):r.push(o.value));return Object.assign(new lr,t)},createNode:(e,n,t)=>lr.from(e,n,t)};function Wc({value:e,source:n},t){return n&&(e?Aa:Oa).test.test(n)?n:e?t.options.trueStr:t.options.falseStr}var Aa={identify:e=>e===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new ce(!0),stringify:Wc},Oa={identify:e=>e===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new ce(!1),stringify:Wc};var Xc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:et},Jc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,"")),stringify(e){let n=Number(e.value);return isFinite(n)?n.toExponential():et(e)}},Zc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let n=new ce(parseFloat(e.replace(/_/g,""))),t=e.indexOf(".");if(t!==-1){let r=e.substring(t+1).replace(/_/g,"");r[r.length-1]==="0"&&(n.minFractionDigits=r.length)}return n},stringify:et};var ao=e=>typeof e=="bigint"||Number.isInteger(e);function Fi(e,n,t,{intAsBigInt:r}){let o=e[0];if((o==="-"||o==="+")&&(n+=1),e=e.substring(n).replace(/_/g,""),r){switch(t){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`;break}let s=BigInt(e);return o==="-"?BigInt(-1)*s:s}let i=parseInt(e,t);return o==="-"?-1*i:i}function Ia(e,n,t){let{value:r}=e;if(ao(r)){let o=r.toString(n);return r<0?"-"+t+o.substr(1):t+o}return et(e)}var Qc={identify:ao,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(e,n,t)=>Fi(e,2,2,t),stringify:e=>Ia(e,2,"0b")},eu={identify:ao,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(e,n,t)=>Fi(e,1,8,t),stringify:e=>Ia(e,8,"0")},tu={identify:ao,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,n,t)=>Fi(e,0,10,t),stringify:et},nu={identify:ao,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,n,t)=>Fi(e,2,16,t),stringify:e=>Ia(e,16,"0x")};var cr=class e extends je{constructor(n){super(n),this.tag=e.tag}add(n){let t;_e(n)?t=n:n&&typeof n=="object"&&"key"in n&&"value"in n&&n.value===null?t=new ze(n.key,null):t=new ze(n,null),pn(this.items,t.key)||this.items.push(t)}get(n,t){let r=pn(this.items,n);return!t&&_e(r)?ke(r.key)?r.key.value:r.key:r}set(n,t){if(typeof t!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);let r=pn(this.items,n);r&&!t?this.items.splice(this.items.indexOf(r),1):!r&&t&&this.items.push(new ze(n))}toJSON(n,t){return super.toJSON(n,t,Set)}toString(n,t,r){if(!n)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},n,{allNullValues:!0}),t,r);throw new Error("Set items must all have null values")}static from(n,t,r){let{replacer:o}=r,i=new this(n);if(t&&Symbol.iterator in Object(t))for(let s of t)typeof o=="function"&&(s=o.call(t,s,s)),i.items.push(ar(s,null,r));return i}};cr.tag="tag:yaml.org,2002:set";var lo={collection:"map",identify:e=>e instanceof Set,nodeClass:cr,default:!1,tag:"tag:yaml.org,2002:set",createNode:(e,n,t)=>cr.from(e,n,t),resolve(e,n){if(Mt(e)){if(e.hasAllNullValues(!0))return Object.assign(new cr,e);n("Set items must all have null values")}else n("Expected a mapping for this tag");return e}};function Da(e,n){let t=e[0],r=t==="-"||t==="+"?e.substring(1):e,o=s=>n?BigInt(s):Number(s),i=r.replace(/_/g,"").split(":").reduce((s,l)=>s*o(60)+o(l),o(0));return t==="-"?o(-1)*i:i}function ru(e){let{value:n}=e,t=s=>s;if(typeof n=="bigint")t=s=>BigInt(s);else if(isNaN(n)||!isFinite(n))return et(e);let r="";n<0&&(r="-",n*=t(-1));let o=t(60),i=[n%o];return n<60?i.unshift(0):(n=(n-i[0])/o,i.unshift(n%o),n>=60&&(n=(n-i[0])/o,i.unshift(n))),r+i.map(s=>String(s).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}var ji={identify:e=>typeof e=="bigint"||Number.isInteger(e),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,n,{intAsBigInt:t})=>Da(e,t),stringify:ru},Ki={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>Da(e,!1),stringify:ru},ur={identify:e=>e instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(e){let n=e.match(ur.test);if(!n)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");let[,t,r,o,i,s,l]=n.map(Number),c=n[7]?Number((n[7]+"00").substr(1,3)):0,u=Date.UTC(t,r-1,o,i||0,s||0,l||0,c),p=n[8];if(p&&p!=="Z"){let m=Da(p,!1);Math.abs(m)<30&&(m*=60),u-=6e4*m}return new Date(u)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,"")??""};var Pa=[It,Dt,mn,Pn,Aa,Oa,Qc,eu,tu,nu,Xc,Jc,Zc,oo,Ot,so,io,lo,ji,Ki,ur];var ou=new Map([["core",Uc],["failsafe",[It,Dt,mn]],["json",Gc],["yaml11",Pa],["yaml-1.1",Pa]]),iu={binary:oo,bool:ro,float:Ri,floatExp:Li,floatNaN:Pi,floatTime:Ki,int:Vi,intHex:zi,intOct:Hi,intTime:ji,map:It,merge:Ot,null:Pn,omap:so,pairs:io,seq:Dt,set:lo,timestamp:ur},su={"tag:yaml.org,2002:binary":oo,"tag:yaml.org,2002:merge":Ot,"tag:yaml.org,2002:omap":so,"tag:yaml.org,2002:pairs":io,"tag:yaml.org,2002:set":lo,"tag:yaml.org,2002:timestamp":ur};function qi(e,n,t){let r=ou.get(n);if(r&&!e)return t&&!r.includes(Ot)?r.concat(Ot):r.slice();let o=r;if(!o)if(Array.isArray(e))o=[];else{let i=Array.from(ou.keys()).filter(s=>s!=="yaml11").map(s=>JSON.stringify(s)).join(", ");throw new Error(`Unknown schema "${n}"; use one of ${i} or define customTags array`)}if(Array.isArray(e))for(let i of e)o=o.concat(i);else typeof e=="function"&&(o=e(o.slice()));return t&&(o=o.concat(Ot)),o.reduce((i,s)=>{let l=typeof s=="string"?iu[s]:s;if(!l){let c=JSON.stringify(s),u=Object.keys(iu).map(p=>JSON.stringify(p)).join(", ");throw new Error(`Unknown custom tag ${c}; use one of ${u}`)}return i.includes(l)||i.push(l),i},[])}var Lh=(e,n)=>e.key<n.key?-1:e.key>n.key?1:0,co=class e{constructor({compat:n,customTags:t,merge:r,resolveKnownTags:o,schema:i,sortMapEntries:s,toStringDefaults:l}){this.compat=Array.isArray(n)?qi(n,"compat"):n?qi(null,n):null,this.name=typeof i=="string"&&i||"core",this.knownTags=o?su:{},this.tags=qi(t,this.name,r),this.toStringOptions=l??null,Object.defineProperty(this,Ct,{value:It}),Object.defineProperty(this,ft,{value:mn}),Object.defineProperty(this,en,{value:Dt}),this.sortMapEntries=typeof s=="function"?s:s===!0?Lh:null}clone(){let n=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return n.tags=this.tags.slice(),n}};function au(e,n){let t=[],r=n.directives===!0;if(n.directives!==!1&&e.directives){let c=e.directives.toString(e);c?(t.push(c),r=!0):e.directives.docStart&&(r=!0)}r&&t.push("---");let o=Ci(e,n),{commentString:i}=o.options;if(e.commentBefore){t.length!==1&&t.unshift("");let c=i(e.commentBefore);t.unshift(bt(c,""))}let s=!1,l=null;if(e.contents){if(Te(e.contents)){if(e.contents.spaceBefore&&r&&t.push(""),e.contents.commentBefore){let p=i(e.contents.commentBefore);t.push(bt(p,""))}o.forceBlockIndent=!!e.comment,l=e.contents.comment}let c=l?void 0:()=>s=!0,u=rn(e.contents,o,()=>l=null,c);l&&(u+=Ut(u,"",i(l))),(u[0]==="|"||u[0]===">")&&t[t.length-1]==="---"?t[t.length-1]=`--- ${u}`:t.push(u)}else t.push(rn(e.contents,o));if(e.directives?.docEnd)if(e.comment){let c=i(e.comment);c.includes(`
`)?(t.push("..."),t.push(bt(c,""))):t.push(`... ${c}`)}else t.push("...");else{let c=e.comment;c&&s&&(c=c.replace(/^\n+/,"")),c&&((!s||l)&&t[t.length-1]!==""&&t.push(""),t.push(bt(i(c),"")))}return t.join(`
`)+`
`}var hn=class e{constructor(n,t,r){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,ot,{value:wi});let o=null;typeof t=="function"||Array.isArray(t)?o=t:r===void 0&&t&&(r=t,t=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},r);this.options=i;let{version:s}=i;r?._directives?(this.directives=r._directives.atDocument(),this.directives.yaml.explicit&&(s=this.directives.yaml.version)):this.directives=new qt({version:s}),this.setSchema(s,r),this.contents=n===void 0?null:this.createNode(n,o,r)}clone(){let n=Object.create(e.prototype,{[ot]:{value:wi}});return n.commentBefore=this.commentBefore,n.comment=this.comment,n.errors=this.errors.slice(),n.warnings=this.warnings.slice(),n.options=Object.assign({},this.options),this.directives&&(n.directives=this.directives.clone()),n.schema=this.schema.clone(),n.contents=Te(this.contents)?this.contents.clone(n.schema):this.contents,this.range&&(n.range=this.range.slice()),n}add(n){dr(this.contents)&&this.contents.add(n)}addIn(n,t){dr(this.contents)&&this.contents.addIn(n,t)}createAlias(n,t){if(!n.anchor){let r=va(this);n.anchor=!t||r.has(t)?xa(t||"a",r):t}return new tn(n.anchor)}createNode(n,t,r){let o;if(typeof t=="function")n=t.call({"":n},"",n),o=t;else if(Array.isArray(t)){let w=E=>typeof E=="number"||E instanceof String||E instanceof Number,b=t.filter(w).map(String);b.length>0&&(t=t.concat(b)),o=t}else r===void 0&&t&&(r=t,t=void 0);let{aliasDuplicateObjects:i,anchorPrefix:s,flow:l,keepUndefined:c,onTagObj:u,tag:p}=r??{},{onAnchor:m,setAnchors:f,sourceObjects:h}=Vc(this,s||"a"),y={aliasDuplicateObjects:i??!0,keepUndefined:c??!1,onAnchor:m,onTagObj:u,replacer:o,schema:this.schema,sourceObjects:h},g=nn(n,p,y);return l&&Oe(g)&&(g.flow=!0),f(),g}createPair(n,t,r={}){let o=this.createNode(n,null,r),i=this.createNode(t,null,r);return new ze(o,i)}delete(n){return dr(this.contents)?this.contents.delete(n):!1}deleteIn(n){return ir(n)?this.contents==null?!1:(this.contents=null,!0):dr(this.contents)?this.contents.deleteIn(n):!1}get(n,t){return Oe(this.contents)?this.contents.get(n,t):void 0}getIn(n,t){return ir(n)?!t&&ke(this.contents)?this.contents.value:this.contents:Oe(this.contents)?this.contents.getIn(n,t):void 0}has(n){return Oe(this.contents)?this.contents.has(n):!1}hasIn(n){return ir(n)?this.contents!==void 0:Oe(this.contents)?this.contents.hasIn(n):!1}set(n,t){this.contents==null?this.contents=Qr(this.schema,[n],t):dr(this.contents)&&this.contents.set(n,t)}setIn(n,t){ir(n)?this.contents=t:this.contents==null?this.contents=Qr(this.schema,Array.from(n),t):dr(this.contents)&&this.contents.setIn(n,t)}setSchema(n,t={}){typeof n=="number"&&(n=String(n));let r;switch(n){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new qt({version:"1.1"}),r={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=n:this.directives=new qt({version:n}),r={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,r=null;break;default:{let o=JSON.stringify(n);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${o}`)}}if(t.schema instanceof Object)this.schema=t.schema;else if(r)this.schema=new co(Object.assign(r,t));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:n,jsonArg:t,mapAsMap:r,maxAliasCount:o,onAnchor:i,reviver:s}={}){let l={anchors:new Map,doc:this,keep:!n,mapAsMap:r===!0,mapKeyWarned:!1,maxAliasCount:typeof o=="number"?o:100},c=Ye(this.contents,t??"",l);if(typeof i=="function")for(let{count:u,res:p}of l.anchors.values())i(p,u);return typeof s=="function"?dn(s,{"":c},"",c):c}toJSON(n,t){return this.toJS({json:!0,jsonArg:n,mapAsMap:!1,onAnchor:t})}toString(n={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in n&&(!Number.isInteger(n.indent)||Number(n.indent)<=0)){let t=JSON.stringify(n.indent);throw new Error(`"indent" option must be a positive integer, not ${t}`)}return au(this,n)}};function dr(e){if(Oe(e))return!0;throw new Error("Expected a YAML collection as document contents")}var uo=class extends Error{constructor(n,t,r,o){super(),this.name=n,this.code=r,this.message=o,this.pos=t}},Pt=class extends uo{constructor(n,t,r){super("YAMLParseError",n,t,r)}},fo=class extends uo{constructor(n,t,r){super("YAMLWarning",n,t,r)}},La=(e,n)=>t=>{if(t.pos[0]===-1)return;t.linePos=t.pos.map(l=>n.linePos(l));let{line:r,col:o}=t.linePos[0];t.message+=` at line ${r}, column ${o}`;let i=o-1,s=e.substring(n.lineStarts[r-1],n.lineStarts[r]).replace(/[\n\r]+$/,"");if(i>=60&&s.length>80){let l=Math.min(i-39,s.length-79);s="\u2026"+s.substring(l),i-=l-1}if(s.length>80&&(s=s.substring(0,79)+"\u2026"),r>1&&/^ *$/.test(s.substring(0,i))){let l=e.substring(n.lineStarts[r-2],n.lineStarts[r-1]);l.length>80&&(l=l.substring(0,79)+`\u2026
`),s=l+s}if(/[^ ]/.test(s)){let l=1,c=t.linePos[1];c?.line===r&&c.col>o&&(l=Math.max(1,Math.min(c.col-o,80-i)));let u=" ".repeat(i)+"^".repeat(l);t.message+=`:

${s}
${u}
`}};function Yt(e,{flow:n,indicator:t,next:r,offset:o,onError:i,parentIndent:s,startOnNewline:l}){let c=!1,u=l,p=l,m="",f="",h=!1,y=!1,g=null,w=null,b=null,E=null,v=null,k=null,N=null;for(let M of e)switch(y&&(M.type!=="space"&&M.type!=="newline"&&M.type!=="comma"&&i(M.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),y=!1),g&&(u&&M.type!=="comment"&&M.type!=="newline"&&i(g,"TAB_AS_INDENT","Tabs are not allowed as indentation"),g=null),M.type){case"space":!n&&(t!=="doc-start"||r?.type!=="flow-collection")&&M.source.includes("	")&&(g=M),p=!0;break;case"comment":{p||i(M,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let R=M.source.substring(1)||" ";m?m+=f+R:m=R,f="",u=!1;break}case"newline":u?m?m+=M.source:(!k||t!=="seq-item-ind")&&(c=!0):f+=M.source,u=!0,h=!0,(w||b)&&(E=M),p=!0;break;case"anchor":w&&i(M,"MULTIPLE_ANCHORS","A node can have at most one anchor"),M.source.endsWith(":")&&i(M.offset+M.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),w=M,N??(N=M.offset),u=!1,p=!1,y=!0;break;case"tag":{b&&i(M,"MULTIPLE_TAGS","A node can have at most one tag"),b=M,N??(N=M.offset),u=!1,p=!1,y=!0;break}case t:(w||b)&&i(M,"BAD_PROP_ORDER",`Anchors and tags must be after the ${M.source} indicator`),k&&i(M,"UNEXPECTED_TOKEN",`Unexpected ${M.source} in ${n??"collection"}`),k=M,u=t==="seq-item-ind"||t==="explicit-key-ind",p=!1;break;case"comma":if(n){v&&i(M,"UNEXPECTED_TOKEN",`Unexpected , in ${n}`),v=M,u=!1,p=!1;break}default:i(M,"UNEXPECTED_TOKEN",`Unexpected ${M.type} token`),u=!1,p=!1}let C=e[e.length-1],A=C?C.offset+C.source.length:o;return y&&r&&r.type!=="space"&&r.type!=="newline"&&r.type!=="comma"&&(r.type!=="scalar"||r.source!=="")&&i(r.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),g&&(u&&g.indent<=s||r?.type==="block-map"||r?.type==="block-seq")&&i(g,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:v,found:k,spaceBefore:c,comment:m,hasNewline:h,anchor:w,tag:b,newlineAfterProp:E,end:A,start:N??A}}function gn(e){if(!e)return null;switch(e.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(e.source.includes(`
`))return!0;if(e.end){for(let n of e.end)if(n.type==="newline")return!0}return!1;case"flow-collection":for(let n of e.items){for(let t of n.start)if(t.type==="newline")return!0;if(n.sep){for(let t of n.sep)if(t.type==="newline")return!0}if(gn(n.key)||gn(n.value))return!0}return!1;default:return!0}}function po(e,n,t){if(n?.type==="flow-collection"){let r=n.end[0];r.indent===e&&(r.source==="]"||r.source==="}")&&gn(n)&&t(r,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function Ui(e,n,t){let{uniqueKeys:r}=e.options;if(r===!1)return!1;let o=typeof r=="function"?r:(i,s)=>i===s||ke(i)&&ke(s)&&i.value===s.value;return n.some(i=>o(i.key,t))}var lu="All mapping items must start at the same column";function cu({composeNode:e,composeEmptyNode:n},t,r,o,i){let s=i?.nodeClass??je,l=new s(t.schema);t.atRoot&&(t.atRoot=!1);let c=r.offset,u=null;for(let p of r.items){let{start:m,key:f,sep:h,value:y}=p,g=Yt(m,{indicator:"explicit-key-ind",next:f??h?.[0],offset:c,onError:o,parentIndent:r.indent,startOnNewline:!0}),w=!g.found;if(w){if(f&&(f.type==="block-seq"?o(c,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in f&&f.indent!==r.indent&&o(c,"BAD_INDENT",lu)),!g.anchor&&!g.tag&&!h){u=g.end,g.comment&&(l.comment?l.comment+=`
`+g.comment:l.comment=g.comment);continue}(g.newlineAfterProp||gn(f))&&o(f??m[m.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else g.found?.indent!==r.indent&&o(c,"BAD_INDENT",lu);t.atKey=!0;let b=g.end,E=f?e(t,f,g,o):n(t,b,m,null,g,o);t.schema.compat&&po(r.indent,f,o),t.atKey=!1,Ui(t,l.items,E)&&o(b,"DUPLICATE_KEY","Map keys must be unique");let v=Yt(h??[],{indicator:"map-value-ind",next:y,offset:E.range[2],onError:o,parentIndent:r.indent,startOnNewline:!f||f.type==="block-scalar"});if(c=v.end,v.found){w&&(y?.type==="block-map"&&!v.hasNewline&&o(c,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),t.options.strict&&g.start<v.found.offset-1024&&o(E.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));let k=y?e(t,y,v,o):n(t,c,h,null,v,o);t.schema.compat&&po(r.indent,y,o),c=k.range[2];let N=new ze(E,k);t.options.keepSourceTokens&&(N.srcToken=p),l.items.push(N)}else{w&&o(E.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),v.comment&&(E.comment?E.comment+=`
`+v.comment:E.comment=v.comment);let k=new ze(E);t.options.keepSourceTokens&&(k.srcToken=p),l.items.push(k)}}return u&&u<c&&o(u,"IMPOSSIBLE","Map comment with trailing content"),l.range=[r.offset,c,u??c],l}function uu({composeNode:e,composeEmptyNode:n},t,r,o,i){let s=i?.nodeClass??Qe,l=new s(t.schema);t.atRoot&&(t.atRoot=!1),t.atKey&&(t.atKey=!1);let c=r.offset,u=null;for(let{start:p,value:m}of r.items){let f=Yt(p,{indicator:"seq-item-ind",next:m,offset:c,onError:o,parentIndent:r.indent,startOnNewline:!0});if(!f.found)if(f.anchor||f.tag||m)m?.type==="block-seq"?o(f.end,"BAD_INDENT","All sequence items must start at the same column"):o(c,"MISSING_CHAR","Sequence item without - indicator");else{u=f.end,f.comment&&(l.comment=f.comment);continue}let h=m?e(t,m,f,o):n(t,f.end,p,null,f,o);t.schema.compat&&po(r.indent,m,o),c=h.range[2],l.items.push(h)}return l.range=[r.offset,c,u??c],l}function Gt(e,n,t,r){let o="";if(e){let i=!1,s="";for(let l of e){let{source:c,type:u}=l;switch(u){case"space":i=!0;break;case"comment":{t&&!i&&r(l,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let p=c.substring(1)||" ";o?o+=s+p:o=p,s="";break}case"newline":o&&(s+=c),i=!0;break;default:r(l,"UNEXPECTED_TOKEN",`Unexpected ${u} at node end`)}n+=c.length}}return{comment:o,offset:n}}var Ra="Block collections are not allowed within flow collections",$a=e=>e&&(e.type==="block-map"||e.type==="block-seq");function du({composeNode:e,composeEmptyNode:n},t,r,o,i){let s=r.start.source==="{",l=s?"flow map":"flow sequence",c=i?.nodeClass??(s?je:Qe),u=new c(t.schema);u.flow=!0;let p=t.atRoot;p&&(t.atRoot=!1),t.atKey&&(t.atKey=!1);let m=r.offset+r.start.source.length;for(let w=0;w<r.items.length;++w){let b=r.items[w],{start:E,key:v,sep:k,value:N}=b,C=Yt(E,{flow:l,indicator:"explicit-key-ind",next:v??k?.[0],offset:m,onError:o,parentIndent:r.indent,startOnNewline:!1});if(!C.found){if(!C.anchor&&!C.tag&&!k&&!N){w===0&&C.comma?o(C.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${l}`):w<r.items.length-1&&o(C.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${l}`),C.comment&&(u.comment?u.comment+=`
`+C.comment:u.comment=C.comment),m=C.end;continue}!s&&t.options.strict&&gn(v)&&o(v,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(w===0)C.comma&&o(C.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${l}`);else if(C.comma||o(C.start,"MISSING_CHAR",`Missing , between ${l} items`),C.comment){let A="";e:for(let M of E)switch(M.type){case"comma":case"space":break;case"comment":A=M.source.substring(1);break e;default:break e}if(A){let M=u.items[u.items.length-1];_e(M)&&(M=M.value??M.key),M.comment?M.comment+=`
`+A:M.comment=A,C.comment=C.comment.substring(A.length+1)}}if(!s&&!k&&!C.found){let A=N?e(t,N,C,o):n(t,C.end,k,null,C,o);u.items.push(A),m=A.range[2],$a(N)&&o(A.range,"BLOCK_IN_FLOW",Ra)}else{t.atKey=!0;let A=C.end,M=v?e(t,v,C,o):n(t,A,E,null,C,o);$a(v)&&o(M.range,"BLOCK_IN_FLOW",Ra),t.atKey=!1;let R=Yt(k??[],{flow:l,indicator:"map-value-ind",next:N,offset:M.range[2],onError:o,parentIndent:r.indent,startOnNewline:!1});if(R.found){if(!s&&!C.found&&t.options.strict){if(k)for(let G of k){if(G===R.found)break;if(G.type==="newline"){o(G,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}C.start<R.found.offset-1024&&o(R.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else N&&("source"in N&&N.source?.[0]===":"?o(N,"MISSING_CHAR",`Missing space after : in ${l}`):o(R.start,"MISSING_CHAR",`Missing , or : between ${l} items`));let X=N?e(t,N,R,o):R.found?n(t,R.end,k,null,R,o):null;X?$a(N)&&o(X.range,"BLOCK_IN_FLOW",Ra):R.comment&&(M.comment?M.comment+=`
`+R.comment:M.comment=R.comment);let F=new ze(M,X);if(t.options.keepSourceTokens&&(F.srcToken=b),s){let G=u;Ui(t,G.items,M)&&o(A,"DUPLICATE_KEY","Map keys must be unique"),G.items.push(F)}else{let G=new je(t.schema);G.flow=!0,G.items.push(F);let U=(X??M).range;G.range=[M.range[0],U[1],U[2]],u.items.push(G)}m=X?X.range[2]:R.end}}let f=s?"}":"]",[h,...y]=r.end,g=m;if(h?.source===f)g=h.offset+h.source.length;else{let w=l[0].toUpperCase()+l.substring(1),b=p?`${w} must end with a ${f}`:`${w} in block collection must be sufficiently indented and end with a ${f}`;o(m,p?"MISSING_CHAR":"BAD_INDENT",b),h&&h.source.length!==1&&y.unshift(h)}if(y.length>0){let w=Gt(y,g,t.options.strict,o);w.comment&&(u.comment?u.comment+=`
`+w.comment:u.comment=w.comment),u.range=[r.offset,g,w.offset]}else u.range=[r.offset,g,g];return u}function Ha(e,n,t,r,o,i){let s=t.type==="block-map"?cu(e,n,t,r,i):t.type==="block-seq"?uu(e,n,t,r,i):du(e,n,t,r,i),l=s.constructor;return o==="!"||o===l.tagName?(s.tag=l.tagName,s):(o&&(s.tag=o),s)}function fu(e,n,t,r,o){let i=r.tag,s=i?n.directives.tagName(i.source,f=>o(i,"TAG_RESOLVE_FAILED",f)):null;if(t.type==="block-seq"){let{anchor:f,newlineAfterProp:h}=r,y=f&&i?f.offset>i.offset?f:i:f??i;y&&(!h||h.offset<y.offset)&&o(y,"MISSING_CHAR","Missing newline after block sequence props")}let l=t.type==="block-map"?"map":t.type==="block-seq"?"seq":t.start.source==="{"?"map":"seq";if(!i||!s||s==="!"||s===je.tagName&&l==="map"||s===Qe.tagName&&l==="seq")return Ha(e,n,t,o,s);let c=n.schema.tags.find(f=>f.tag===s&&f.collection===l);if(!c){let f=n.schema.knownTags[s];if(f?.collection===l)n.schema.tags.push(Object.assign({},f,{default:!1})),c=f;else return f?o(i,"BAD_COLLECTION_TYPE",`${f.tag} used for ${l} collection, but expects ${f.collection??"scalar"}`,!0):o(i,"TAG_RESOLVE_FAILED",`Unresolved tag: ${s}`,!0),Ha(e,n,t,o,s)}let u=Ha(e,n,t,o,s,c),p=c.resolve?.(u,f=>o(i,"TAG_RESOLVE_FAILED",f),n.options)??u,m=Te(p)?p:new ce(p);return m.range=u.range,m.tag=s,c?.format&&(m.format=c.format),m}function Va(e,n,t){let r=n.offset,o=Rh(n,e.options.strict,t);if(!o)return{value:"",type:null,comment:"",range:[r,r,r]};let i=o.mode===">"?ce.BLOCK_FOLDED:ce.BLOCK_LITERAL,s=n.source?$h(n.source):[],l=s.length;for(let g=s.length-1;g>=0;--g){let w=s[g][1];if(w===""||w==="\r")l=g;else break}if(l===0){let g=o.chomp==="+"&&s.length>0?`
`.repeat(Math.max(1,s.length-1)):"",w=r+o.length;return n.source&&(w+=n.source.length),{value:g,type:i,comment:o.comment,range:[r,w,w]}}let c=n.indent+o.indent,u=n.offset+o.length,p=0;for(let g=0;g<l;++g){let[w,b]=s[g];if(b===""||b==="\r")o.indent===0&&w.length>c&&(c=w.length);else{w.length<c&&t(u+w.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),o.indent===0&&(c=w.length),p=g,c===0&&!e.atRoot&&t(u,"BAD_INDENT","Block scalar values in collections must be indented");break}u+=w.length+b.length+1}for(let g=s.length-1;g>=l;--g)s[g][0].length>c&&(l=g+1);let m="",f="",h=!1;for(let g=0;g<p;++g)m+=s[g][0].slice(c)+`
`;for(let g=p;g<l;++g){let[w,b]=s[g];u+=w.length+b.length+1;let E=b[b.length-1]==="\r";if(E&&(b=b.slice(0,-1)),b&&w.length<c){let k=`Block scalar lines must not be less indented than their ${o.indent?"explicit indentation indicator":"first line"}`;t(u-b.length-(E?2:1),"BAD_INDENT",k),w=""}i===ce.BLOCK_LITERAL?(m+=f+w.slice(c)+b,f=`
`):w.length>c||b[0]==="	"?(f===" "?f=`
`:!h&&f===`
`&&(f=`

`),m+=f+w.slice(c)+b,f=`
`,h=!0):b===""?f===`
`?m+=`
`:f=`
`:(m+=f+b,f=" ",h=!1)}switch(o.chomp){case"-":break;case"+":for(let g=l;g<s.length;++g)m+=`
`+s[g][0].slice(c);m[m.length-1]!==`
`&&(m+=`
`);break;default:m+=`
`}let y=r+o.length+n.source.length;return{value:m,type:i,comment:o.comment,range:[r,y,y]}}function Rh({offset:e,props:n},t,r){if(n[0].type!=="block-scalar-header")return r(n[0],"IMPOSSIBLE","Block scalar header not found"),null;let{source:o}=n[0],i=o[0],s=0,l="",c=-1;for(let f=1;f<o.length;++f){let h=o[f];if(!l&&(h==="-"||h==="+"))l=h;else{let y=Number(h);!s&&y?s=y:c===-1&&(c=e+f)}}c!==-1&&r(c,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${o}`);let u=!1,p="",m=o.length;for(let f=1;f<n.length;++f){let h=n[f];switch(h.type){case"space":u=!0;case"newline":m+=h.source.length;break;case"comment":t&&!u&&r(h,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),m+=h.source.length,p=h.source.substring(1);break;case"error":r(h,"UNEXPECTED_TOKEN",h.message),m+=h.source.length;break;default:{let y=`Unexpected token in block scalar header: ${h.type}`;r(h,"UNEXPECTED_TOKEN",y);let g=h.source;g&&typeof g=="string"&&(m+=g.length)}}}return{mode:i,indent:s,chomp:l,comment:p,length:m}}function $h(e){let n=e.split(/\n( *)/),t=n[0],r=t.match(/^( *)/),i=[r?.[1]?[r[1],t.slice(r[1].length)]:["",t]];for(let s=1;s<n.length;s+=2)i.push([n[s],n[s+1]]);return i}function za(e,n,t){let{offset:r,type:o,source:i,end:s}=e,l,c,u=(f,h,y)=>t(r+f,h,y);switch(o){case"scalar":l=ce.PLAIN,c=Hh(i,u);break;case"single-quoted-scalar":l=ce.QUOTE_SINGLE,c=Vh(i,u);break;case"double-quoted-scalar":l=ce.QUOTE_DOUBLE,c=zh(i,u);break;default:return t(e,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${o}`),{value:"",type:null,comment:"",range:[r,r+i.length,r+i.length]}}let p=r+i.length,m=Gt(s,p,n,t);return{value:c,type:l,comment:m.comment,range:[r,p,m.offset]}}function Hh(e,n){let t="";switch(e[0]){case"	":t="a tab character";break;case",":t="flow indicator character ,";break;case"%":t="directive indicator character %";break;case"|":case">":{t=`block scalar indicator ${e[0]}`;break}case"@":case"`":{t=`reserved character ${e[0]}`;break}}return t&&n(0,"BAD_SCALAR_START",`Plain value cannot start with ${t}`),pu(e)}function Vh(e,n){return(e[e.length-1]!=="'"||e.length===1)&&n(e.length,"MISSING_CHAR","Missing closing 'quote"),pu(e.slice(1,-1)).replace(/''/g,"'")}function pu(e){let n=/(.*?)\r?\n/sy,t=n.exec(e);if(!t)return e;let r,o;try{r=new RegExp("(?<![ 	])[ 	]+$"),o=new RegExp("^[ 	]+|(?<![ 	])[ 	]+$","g")}catch{r=/[ \t]+$/,o=/^[ \t]+|[ \t]+$/g}let i=t[1].replace(r,""),s=" ",l=n.lastIndex;for(;t=n.exec(e);){let u=t[1].replace(o,"");u===""?s===`
`?i+=s:s=`
`:(i+=s+u,s=" "),l=n.lastIndex}let c=/[ \t]*(.*)/sy;return c.lastIndex=l,t=c.exec(e),i+s+(t?.[1]??"")}function zh(e,n){let t="";for(let r=1;r<e.length-1;++r){let o=e[r];if(!(o==="\r"&&e[r+1]===`
`))if(o===`
`){let{fold:i,offset:s}=Bh(e,r);t+=i,r=s}else if(o==="\\"){let i=e[++r],s=Fh[i];if(s)t+=s;else if(i===`
`)for(i=e[r+1];i===" "||i==="	";)i=e[++r+1];else if(i==="\r"&&e[r+1]===`
`)for(i=e[++r+1];i===" "||i==="	";)i=e[++r+1];else if(i==="x"||i==="u"||i==="U"){let l=i==="x"?2:i==="u"?4:8;t+=jh(e,r+1,l,n),r+=l}else{let l=e.substr(r-1,2);n(r-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${l}`),t+=l}}else if(o===" "||o==="	"){let i=r,s=e[r+1];for(;s===" "||s==="	";)s=e[++r+1];s!==`
`&&!(s==="\r"&&e[r+2]===`
`)&&(t+=r>i?e.slice(i,r+1):o)}else t+=o}return(e[e.length-1]!=='"'||e.length===1)&&n(e.length,"MISSING_CHAR",'Missing closing "quote'),t}function Bh(e,n){let t="",r=e[n+1];for(;(r===" "||r==="	"||r===`
`||r==="\r")&&!(r==="\r"&&e[n+2]!==`
`);)r===`
`&&(t+=`
`),n+=1,r=e[n+1];return t||(t=" "),{fold:t,offset:n}}var Fh={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"\x85",_:"\xA0",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function jh(e,n,t,r){let o=e.substr(n,t),s=o.length===t&&/^[0-9a-fA-F]+$/.test(o)?parseInt(o,16):NaN;try{return String.fromCodePoint(s)}catch{let l=e.substr(n-2,t+2);return r(n-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${l}`),l}}function Ba(e,n,t,r){let{value:o,type:i,comment:s,range:l}=n.type==="block-scalar"?Va(e,n,r):za(n,e.options.strict,r),c=t?e.directives.tagName(t.source,m=>r(t,"TAG_RESOLVE_FAILED",m)):null,u;e.options.stringKeys&&e.atKey?u=e.schema[ft]:c?u=Kh(e.schema,o,c,t,r):n.type==="scalar"?u=qh(e,o,n,r):u=e.schema[ft];let p;try{let m=u.resolve(o,f=>r(t??n,"TAG_RESOLVE_FAILED",f),e.options);p=ke(m)?m:new ce(m)}catch(m){let f=m instanceof Error?m.message:String(m);r(t??n,"TAG_RESOLVE_FAILED",f),p=new ce(o)}return p.range=l,p.source=o,i&&(p.type=i),c&&(p.tag=c),u.format&&(p.format=u.format),s&&(p.comment=s),p}function Kh(e,n,t,r,o){if(t==="!")return e[ft];let i=[];for(let l of e.tags)if(!l.collection&&l.tag===t)if(l.default&&l.test)i.push(l);else return l;for(let l of i)if(l.test?.test(n))return l;let s=e.knownTags[t];return s&&!s.collection?(e.tags.push(Object.assign({},s,{default:!1,test:void 0})),s):(o(r,"TAG_RESOLVE_FAILED",`Unresolved tag: ${t}`,t!=="tag:yaml.org,2002:str"),e[ft])}function qh({atKey:e,directives:n,schema:t},r,o,i){let s=t.tags.find(l=>(l.default===!0||e&&l.default==="key")&&l.test?.test(r))||t[ft];if(t.compat){let l=t.compat.find(c=>c.default&&c.test?.test(r))??t[ft];if(s.tag!==l.tag){let c=n.tagString(s.tag),u=n.tagString(l.tag),p=`Value may be parsed as either ${c} or ${u}`;i(o,"TAG_RESOLVE_FAILED",p,!0)}}return s}function mu(e,n,t){if(n){t??(t=n.length);for(let r=t-1;r>=0;--r){let o=n[r];switch(o.type){case"space":case"comment":case"newline":e-=o.source.length;continue}for(o=n[++r];o?.type==="space";)e+=o.source.length,o=n[++r];break}}return e}var Uh={composeNode:Fa,composeEmptyNode:Yi};function Fa(e,n,t,r){let o=e.atKey,{spaceBefore:i,comment:s,anchor:l,tag:c}=t,u,p=!0;switch(n.type){case"alias":u=Yh(e,n,r),(l||c)&&r(n,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":u=Ba(e,n,c,r),l&&(u.anchor=l.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{u=fu(Uh,e,n,t,r),l&&(u.anchor=l.source.substring(1))}catch(m){let f=m instanceof Error?m.message:String(m);r(n,"RESOURCE_EXHAUSTION",f)}break;default:{let m=n.type==="error"?n.message:`Unsupported token (type: ${n.type})`;r(n,"UNEXPECTED_TOKEN",m),p=!1}}return u??(u=Yi(e,n.offset,void 0,null,t,r)),l&&u.anchor===""&&r(l,"BAD_ALIAS","Anchor cannot be an empty string"),o&&e.options.stringKeys&&(!ke(u)||typeof u.value!="string"||u.tag&&u.tag!=="tag:yaml.org,2002:str")&&r(c??n,"NON_STRING_KEY","With stringKeys, all keys must be strings"),i&&(u.spaceBefore=!0),s&&(n.type==="scalar"&&n.source===""?u.comment=s:u.commentBefore=s),e.options.keepSourceTokens&&p&&(u.srcToken=n),u}function Yi(e,n,t,r,{spaceBefore:o,comment:i,anchor:s,tag:l,end:c},u){let p={type:"scalar",offset:mu(n,t,r),indent:-1,source:""},m=Ba(e,p,l,u);return s&&(m.anchor=s.source.substring(1),m.anchor===""&&u(s,"BAD_ALIAS","Anchor cannot be an empty string")),o&&(m.spaceBefore=!0),i&&(m.comment=i,m.range[2]=c),m}function Yh({options:e},{offset:n,source:t,end:r},o){let i=new tn(t.substring(1));i.source===""&&o(n,"BAD_ALIAS","Alias cannot be an empty string"),i.source.endsWith(":")&&o(n+t.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);let s=n+t.length,l=Gt(r,s,e.strict,o);return i.range=[n,s,l.offset],l.comment&&(i.comment=l.comment),i}function hu(e,n,{offset:t,start:r,value:o,end:i},s){let l=Object.assign({_directives:n},e),c=new hn(void 0,l),u={atKey:!1,atRoot:!0,directives:c.directives,options:c.options,schema:c.schema},p=Yt(r,{indicator:"doc-start",next:o??i?.[0],offset:t,onError:s,parentIndent:0,startOnNewline:!0});p.found&&(c.directives.docStart=!0,o&&(o.type==="block-map"||o.type==="block-seq")&&!p.hasNewline&&s(p.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),c.contents=o?Fa(u,o,p,s):Yi(u,p.end,r,null,p,s);let m=c.contents.range[2],f=Gt(i,m,!1,s);return f.comment&&(c.comment=f.comment),c.range=[t,m,f.offset],c}function mo(e){if(typeof e=="number")return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:n,source:t}=e;return[n,n+(typeof t=="string"?t.length:1)]}function gu(e){let n="",t=!1,r=!1;for(let o=0;o<e.length;++o){let i=e[o];switch(i[0]){case"#":n+=(n===""?"":r?`

`:`
`)+(i.substring(1)||" "),t=!0,r=!1;break;case"%":e[o+1]?.[0]!=="#"&&(o+=1),t=!1;break;default:t||(r=!0),t=!1}}return{comment:n,afterEmptyLine:r}}var ho=class{constructor(n={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(t,r,o,i)=>{let s=mo(t);i?this.warnings.push(new fo(s,r,o)):this.errors.push(new Pt(s,r,o))},this.directives=new qt({version:n.version||"1.2"}),this.options=n}decorate(n,t){let{comment:r,afterEmptyLine:o}=gu(this.prelude);if(r){let i=n.contents;if(t)n.comment=n.comment?`${n.comment}
${r}`:r;else if(o||n.directives.docStart||!i)n.commentBefore=r;else if(Oe(i)&&!i.flow&&i.items.length>0){let s=i.items[0];_e(s)&&(s=s.key);let l=s.commentBefore;s.commentBefore=l?`${r}
${l}`:r}else{let s=i.commentBefore;i.commentBefore=s?`${r}
${s}`:r}}if(t){for(let i=0;i<this.errors.length;++i)n.errors.push(this.errors[i]);for(let i=0;i<this.warnings.length;++i)n.warnings.push(this.warnings[i])}else n.errors=this.errors,n.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:gu(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(n,t=!1,r=-1){for(let o of n)yield*this.next(o);yield*this.end(t,r)}*next(n){switch(n.type){case"directive":this.directives.add(n.source,(t,r,o)=>{let i=mo(n);i[0]+=t,this.onError(i,"BAD_DIRECTIVE",r,o)}),this.prelude.push(n.source),this.atDirectives=!0;break;case"document":{let t=hu(this.options,this.directives,n,this.onError);this.atDirectives&&!t.directives.docStart&&this.onError(n,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(t,!1),this.doc&&(yield this.doc),this.doc=t,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(n.source);break;case"error":{let t=n.source?`${n.message}: ${JSON.stringify(n.source)}`:n.message,r=new Pt(mo(n),"UNEXPECTED_TOKEN",t);this.atDirectives||!this.doc?this.errors.push(r):this.doc.errors.push(r);break}case"doc-end":{if(!this.doc){let r="Unexpected doc-end without preceding document";this.errors.push(new Pt(mo(n),"UNEXPECTED_TOKEN",r));break}this.doc.directives.docEnd=!0;let t=Gt(n.end,n.offset+n.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),t.comment){let r=this.doc.comment;this.doc.comment=r?`${r}
${t.comment}`:t.comment}this.doc.range[2]=t.offset;break}default:this.errors.push(new Pt(mo(n),"UNEXPECTED_TOKEN",`Unsupported token ${n.type}`))}}*end(n=!1,t=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(n){let r=Object.assign({_directives:this.directives},this.options),o=new hn(void 0,r);this.atDirectives&&this.onError(t,"MISSING_CHAR","Missing directives-end indicator line"),o.range=[0,t,t],this.decorate(o,!1),yield o}}};var ja=Symbol("break visit"),Gh=Symbol("skip children"),wu=Symbol("remove item");function Ln(e,n){"type"in e&&e.type==="document"&&(e={start:e.start,value:e.value}),bu(Object.freeze([]),e,n)}Ln.BREAK=ja;Ln.SKIP=Gh;Ln.REMOVE=wu;Ln.itemAtPath=(e,n)=>{let t=e;for(let[r,o]of n){let i=t?.[r];if(i&&"items"in i)t=i.items[o];else return}return t};Ln.parentCollection=(e,n)=>{let t=Ln.itemAtPath(e,n.slice(0,-1)),r=n[n.length-1][0],o=t?.[r];if(o&&"items"in o)return o;throw new Error("Parent collection not found")};function bu(e,n,t){let r=t(n,e);if(typeof r=="symbol")return r;for(let o of["key","value"]){let i=n[o];if(i&&"items"in i){for(let s=0;s<i.items.length;++s){let l=bu(Object.freeze(e.concat([[o,s]])),i.items[s],t);if(typeof l=="number")s=l-1;else{if(l===ja)return ja;l===wu&&(i.items.splice(s,1),s-=1)}}typeof r=="function"&&o==="key"&&(r=r(n,e))}}return typeof r=="function"?r(n,e):r}var Ka="\uFEFF",qa="",Ua="",Gi="";function yu(e){switch(e){case Ka:return"byte-order-mark";case qa:return"doc-mode";case Ua:return"flow-error-end";case Gi:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(e[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function Lt(e){switch(e){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}var vu=new Set("0123456789ABCDEFabcdef"),Xh=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),Wi=new Set(",[]{}"),Jh=new Set(` ,[]{}
\r	`),Ya=e=>!e||Jh.has(e),go=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(n,t=!1){if(n){if(typeof n!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+n:n,this.lineEndPos=null}this.atEnd=!t;let r=this.next??"stream";for(;r&&(t||this.hasChars(1));)r=yield*this.parseNext(r)}atLineEnd(){let n=this.pos,t=this.buffer[n];for(;t===" "||t==="	";)t=this.buffer[++n];return!t||t==="#"||t===`
`?!0:t==="\r"?this.buffer[n+1]===`
`:!1}charAt(n){return this.buffer[this.pos+n]}continueScalar(n){let t=this.buffer[n];if(this.indentNext>0){let r=0;for(;t===" ";)t=this.buffer[++r+n];if(t==="\r"){let o=this.buffer[r+n+1];if(o===`
`||!o&&!this.atEnd)return n+r+1}return t===`
`||r>=this.indentNext||!t&&!this.atEnd?n+r:-1}if(t==="-"||t==="."){let r=this.buffer.substr(n,3);if((r==="---"||r==="...")&&Lt(this.buffer[n+3]))return-1}return n}getLine(){let n=this.lineEndPos;return(typeof n!="number"||n!==-1&&n<this.pos)&&(n=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=n),n===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[n-1]==="\r"&&(n-=1),this.buffer.substring(this.pos,n))}hasChars(n){return this.pos+n<=this.buffer.length}setNext(n){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=n,null}peek(n){return this.buffer.substr(this.pos,n)}*parseNext(n){switch(n){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let n=this.getLine();if(n===null)return this.setNext("stream");if(n[0]===Ka&&(yield*this.pushCount(1),n=n.substring(1)),n[0]==="%"){let t=n.length,r=n.indexOf("#");for(;r!==-1;){let i=n[r-1];if(i===" "||i==="	"){t=r-1;break}else r=n.indexOf("#",r+1)}for(;;){let i=n[t-1];if(i===" "||i==="	")t-=1;else break}let o=(yield*this.pushCount(t))+(yield*this.pushSpaces(!0));return yield*this.pushCount(n.length-o),this.pushNewline(),"stream"}if(this.atLineEnd()){let t=yield*this.pushSpaces(!0);return yield*this.pushCount(n.length-t),yield*this.pushNewline(),"stream"}return yield qa,yield*this.parseLineStart()}*parseLineStart(){let n=this.charAt(0);if(!n&&!this.atEnd)return this.setNext("line-start");if(n==="-"||n==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");let t=this.peek(3);if((t==="---"||t==="...")&&Lt(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,t==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!Lt(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[n,t]=this.peek(2);if(!t&&!this.atEnd)return this.setNext("block-start");if((n==="-"||n==="?"||n===":")&&Lt(t)){let r=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=r,"block-start"}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);let n=this.getLine();if(n===null)return this.setNext("doc");let t=yield*this.pushIndicators();switch(n[t]){case"#":yield*this.pushCount(n.length-t);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(Ya),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return t+=yield*this.parseBlockScalarHeader(),t+=yield*this.pushSpaces(!0),yield*this.pushCount(n.length-t),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let n,t,r=-1;do n=yield*this.pushNewline(),n>0?(t=yield*this.pushSpaces(!1),this.indentValue=r=t):t=0,t+=yield*this.pushSpaces(!0);while(n+t>0);let o=this.getLine();if(o===null)return this.setNext("flow");if((r!==-1&&r<this.indentNext&&o[0]!=="#"||r===0&&(o.startsWith("---")||o.startsWith("..."))&&Lt(o[3]))&&!(r===this.indentNext-1&&this.flowLevel===1&&(o[0]==="]"||o[0]==="}")))return this.flowLevel=0,yield Ua,yield*this.parseLineStart();let i=0;for(;o[i]===",";)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),o[i]){case void 0:return"flow";case"#":return yield*this.pushCount(o.length-i),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(Ya),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{let s=this.charAt(1);if(this.flowKey||Lt(s)||s===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let n=this.charAt(0),t=this.buffer.indexOf(n,this.pos+1);if(n==="'")for(;t!==-1&&this.buffer[t+1]==="'";)t=this.buffer.indexOf("'",t+2);else for(;t!==-1;){let i=0;for(;this.buffer[t-1-i]==="\\";)i+=1;if(i%2===0)break;t=this.buffer.indexOf('"',t+1)}let r=this.buffer.substring(0,t),o=r.indexOf(`
`,this.pos);if(o!==-1){for(;o!==-1;){let i=this.continueScalar(o+1);if(i===-1)break;o=r.indexOf(`
`,i)}o!==-1&&(t=o-(r[o-1]==="\r"?2:1))}if(t===-1){if(!this.atEnd)return this.setNext("quoted-scalar");t=this.buffer.length}return yield*this.pushToIndex(t+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let n=this.pos;for(;;){let t=this.buffer[++n];if(t==="+")this.blockScalarKeep=!0;else if(t>"0"&&t<="9")this.blockScalarIndent=Number(t)-1;else if(t!=="-")break}return yield*this.pushUntil(t=>Lt(t)||t==="#")}*parseBlockScalar(){let n=this.pos-1,t=0,r;e:for(let i=this.pos;r=this.buffer[i];++i)switch(r){case" ":t+=1;break;case`
`:n=i,t=0;break;case"\r":{let s=this.buffer[i+1];if(!s&&!this.atEnd)return this.setNext("block-scalar");if(s===`
`)break}default:break e}if(!r&&!this.atEnd)return this.setNext("block-scalar");if(t>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=t:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let i=this.continueScalar(n+1);if(i===-1)break;n=this.buffer.indexOf(`
`,i)}while(n!==-1);if(n===-1){if(!this.atEnd)return this.setNext("block-scalar");n=this.buffer.length}}let o=n+1;for(r=this.buffer[o];r===" ";)r=this.buffer[++o];if(r==="	"){for(;r==="	"||r===" "||r==="\r"||r===`
`;)r=this.buffer[++o];n=o-1}else if(!this.blockScalarKeep)do{let i=n-1,s=this.buffer[i];s==="\r"&&(s=this.buffer[--i]);let l=i;for(;s===" ";)s=this.buffer[--i];if(s===`
`&&i>=this.pos&&i+1+t>l)n=i;else break}while(!0);return yield Gi,yield*this.pushToIndex(n+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let n=this.flowLevel>0,t=this.pos-1,r=this.pos-1,o;for(;o=this.buffer[++r];)if(o===":"){let i=this.buffer[r+1];if(Lt(i)||n&&Wi.has(i))break;t=r}else if(Lt(o)){let i=this.buffer[r+1];if(o==="\r"&&(i===`
`?(r+=1,o=`
`,i=this.buffer[r+1]):t=r),i==="#"||n&&Wi.has(i))break;if(o===`
`){let s=this.continueScalar(r+1);if(s===-1)break;r=Math.max(r,s-2)}}else{if(n&&Wi.has(o))break;t=r}return!o&&!this.atEnd?this.setNext("plain-scalar"):(yield Gi,yield*this.pushToIndex(t+1,!0),n?"flow":"doc")}*pushCount(n){return n>0?(yield this.buffer.substr(this.pos,n),this.pos+=n,n):0}*pushToIndex(n,t){let r=this.buffer.slice(this.pos,n);return r?(yield r,this.pos+=r.length,r.length):(t&&(yield""),0)}*pushIndicators(){let n=0;e:for(;;){switch(this.charAt(0)){case"!":n+=yield*this.pushTag(),n+=yield*this.pushSpaces(!0);continue e;case"&":n+=yield*this.pushUntil(Ya),n+=yield*this.pushSpaces(!0);continue e;case"-":case"?":case":":{let t=this.flowLevel>0,r=this.charAt(1);if(Lt(r)||t&&Wi.has(r)){t?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,n+=yield*this.pushCount(1),n+=yield*this.pushSpaces(!0);continue e}}}break e}return n}*pushTag(){if(this.charAt(1)==="<"){let n=this.pos+2,t=this.buffer[n];for(;!Lt(t)&&t!==">";)t=this.buffer[++n];return yield*this.pushToIndex(t===">"?n+1:n,!1)}else{let n=this.pos+1,t=this.buffer[n];for(;t;)if(Xh.has(t))t=this.buffer[++n];else if(t==="%"&&vu.has(this.buffer[n+1])&&vu.has(this.buffer[n+2]))t=this.buffer[n+=3];else break;return yield*this.pushToIndex(n,!1)}}*pushNewline(){let n=this.buffer[this.pos];return n===`
`?yield*this.pushCount(1):n==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(n){let t=this.pos-1,r;do r=this.buffer[++t];while(r===" "||n&&r==="	");let o=t-this.pos;return o>0&&(yield this.buffer.substr(this.pos,o),this.pos=t),o}*pushUntil(n){let t=this.pos,r=this.buffer[t];for(;!n(r);)r=this.buffer[++t];return yield*this.pushToIndex(t,!1)}};var wo=class{constructor(){this.lineStarts=[],this.addNewLine=n=>this.lineStarts.push(n),this.linePos=n=>{let t=0,r=this.lineStarts.length;for(;t<r;){let i=t+r>>1;this.lineStarts[i]<n?t=i+1:r=i}if(this.lineStarts[t]===n)return{line:t+1,col:1};if(t===0)return{line:0,col:n};let o=this.lineStarts[t-1];return{line:t,col:n-o+1}}}};function wn(e,n){for(let t=0;t<e.length;++t)if(e[t].type===n)return!0;return!1}function xu(e){for(let n=0;n<e.length;++n)switch(e[n].type){case"space":case"comment":case"newline":break;default:return n}return-1}function Su(e){switch(e?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function Xi(e){switch(e.type){case"document":return e.start;case"block-map":{let n=e.items[e.items.length-1];return n.sep??n.start}case"block-seq":return e.items[e.items.length-1].start;default:return[]}}function fr(e){if(e.length===0)return[];let n=e.length;e:for(;--n>=0;)switch(e[n].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;e[++n]?.type==="space";);return e.splice(n,e.length)}function Ji(e,n){if(n.length<1e5)Array.prototype.push.apply(e,n);else for(let t=0;t<n.length;++t)e.push(n[t])}function ku(e){if(e.start.type==="flow-seq-start")for(let n of e.items)n.sep&&!n.value&&!wn(n.start,"explicit-key-ind")&&!wn(n.sep,"map-value-ind")&&(n.key&&(n.value=n.key),delete n.key,Su(n.value)?n.value.end?Ji(n.value.end,n.sep):n.value.end=n.sep:Ji(n.start,n.sep),delete n.sep)}var bo=class{constructor(n){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new go,this.onNewLine=n}*parse(n,t=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let r of this.lexer.lex(n,t))yield*this.next(r);t||(yield*this.end())}*next(n){if(this.source=n,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=n.length;return}let t=yu(n);if(t)if(t==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=t,yield*this.step(),t){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+n.length);break;case"space":this.atNewLine&&n[0]===" "&&(this.indent+=n.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=n.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=n.length}else{let r=`Not a YAML token: ${n}`;yield*this.pop({type:"error",offset:this.offset,message:r,source:n}),this.offset+=n.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let n=this.peek(1);if(this.type==="doc-end"&&n?.type!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!n)return yield*this.stream();switch(n.type){case"document":return yield*this.document(n);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(n);case"block-scalar":return yield*this.blockScalar(n);case"block-map":return yield*this.blockMap(n);case"block-seq":return yield*this.blockSequence(n);case"flow-collection":return yield*this.flowCollection(n);case"doc-end":return yield*this.documentEnd(n)}yield*this.pop()}peek(n){return this.stack[this.stack.length-n]}*pop(n){let t=n??this.stack.pop();if(!t)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield t;else{let r=this.peek(1);switch(t.type==="block-scalar"?t.indent="indent"in r?r.indent:0:t.type==="flow-collection"&&r.type==="document"&&(t.indent=0),t.type==="flow-collection"&&ku(t),r.type){case"document":r.value=t;break;case"block-scalar":r.props.push(t);break;case"block-map":{let o=r.items[r.items.length-1];if(o.value){r.items.push({start:[],key:t,sep:[]}),this.onKeyLine=!0;return}else if(o.sep)o.value=t;else{Object.assign(o,{key:t,sep:[]}),this.onKeyLine=!o.explicitKey;return}break}case"block-seq":{let o=r.items[r.items.length-1];o.value?r.items.push({start:[],value:t}):o.value=t;break}case"flow-collection":{let o=r.items[r.items.length-1];!o||o.value?r.items.push({start:[],key:t,sep:[]}):o.sep?o.value=t:Object.assign(o,{key:t,sep:[]});return}default:yield*this.pop(),yield*this.pop(t)}if((r.type==="document"||r.type==="block-map"||r.type==="block-seq")&&(t.type==="block-map"||t.type==="block-seq")){let o=t.items[t.items.length-1];o&&!o.sep&&!o.value&&o.start.length>0&&xu(o.start)===-1&&(t.indent===0||o.start.every(i=>i.type!=="comment"||i.indent<t.indent))&&(r.type==="document"?r.end=o.start:r.items.push({start:o.start}),t.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{let n={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&n.start.push(this.sourceToken),this.stack.push(n);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(n){if(n.value)return yield*this.lineEnd(n);switch(this.type){case"doc-start":{xu(n.start)!==-1?(yield*this.pop(),yield*this.step()):n.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":n.start.push(this.sourceToken);return}let t=this.startBlockValue(n);t?this.stack.push(t):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(n){if(this.type==="map-value-ind"){let t=Xi(this.peek(2)),r=fr(t),o;n.end?(o=n.end,o.push(this.sourceToken),delete n.end):o=[this.sourceToken];let i={type:"block-map",offset:n.offset,indent:n.indent,items:[{start:r,key:n,sep:o}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(n)}*blockScalar(n){switch(this.type){case"space":case"comment":case"newline":n.props.push(this.sourceToken);return;case"scalar":if(n.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let t=this.source.indexOf(`
`)+1;for(;t!==0;)this.onNewLine(this.offset+t),t=this.source.indexOf(`
`,t)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(n){let t=n.items[n.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,t.value){let r="end"in t.value?t.value.end:void 0;(Array.isArray(r)?r[r.length-1]:void 0)?.type==="comment"?r?.push(this.sourceToken):n.items.push({start:[this.sourceToken]})}else t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"space":case"comment":if(t.value)n.items.push({start:[this.sourceToken]});else if(t.sep)t.sep.push(this.sourceToken);else{if(this.atIndentedComment(t.start,n.indent)){let o=n.items[n.items.length-2]?.value?.end;if(Array.isArray(o)){Ji(o,t.start),o.push(this.sourceToken),n.items.pop();return}}t.start.push(this.sourceToken)}return}if(this.indent>=n.indent){let r=!this.onKeyLine&&this.indent===n.indent,o=r&&(t.sep||t.explicitKey)&&this.type!=="seq-item-ind",i=[];if(o&&t.sep&&!t.value){let s=[];for(let l=0;l<t.sep.length;++l){let c=t.sep[l];switch(c.type){case"newline":s.push(l);break;case"space":break;case"comment":c.indent>n.indent&&(s.length=0);break;default:s.length=0}}s.length>=2&&(i=t.sep.splice(s[1]))}switch(this.type){case"anchor":case"tag":o||t.value?(i.push(this.sourceToken),n.items.push({start:i}),this.onKeyLine=!0):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"explicit-key-ind":!t.sep&&!t.explicitKey?(t.start.push(this.sourceToken),t.explicitKey=!0):o||t.value?(i.push(this.sourceToken),n.items.push({start:i,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(t.explicitKey)if(t.sep)if(t.value)n.items.push({start:[],key:null,sep:[this.sourceToken]});else if(wn(t.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(Su(t.key)&&!wn(t.sep,"newline")){let s=fr(t.start),l=t.key,c=t.sep;c.push(this.sourceToken),delete t.key,delete t.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:l,sep:c}]})}else i.length>0?t.sep=t.sep.concat(i,this.sourceToken):t.sep.push(this.sourceToken);else if(wn(t.start,"newline"))Object.assign(t,{key:null,sep:[this.sourceToken]});else{let s=fr(t.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:null,sep:[this.sourceToken]}]})}else t.sep?t.value||o?n.items.push({start:i,key:null,sep:[this.sourceToken]}):wn(t.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let s=this.flowScalar(this.type);o||t.value?(n.items.push({start:i,key:s,sep:[]}),this.onKeyLine=!0):t.sep?this.stack.push(s):(Object.assign(t,{key:s,sep:[]}),this.onKeyLine=!0);return}default:{let s=this.startBlockValue(n);if(s){if(s.type==="block-seq"){if(!t.explicitKey&&t.sep&&!wn(t.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else r&&n.items.push({start:i});this.stack.push(s);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(n){let t=n.items[n.items.length-1];switch(this.type){case"newline":if(t.value){let r="end"in t.value?t.value.end:void 0;(Array.isArray(r)?r[r.length-1]:void 0)?.type==="comment"?r?.push(this.sourceToken):n.items.push({start:[this.sourceToken]})}else t.start.push(this.sourceToken);return;case"space":case"comment":if(t.value)n.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(t.start,n.indent)){let o=n.items[n.items.length-2]?.value?.end;if(Array.isArray(o)){Ji(o,t.start),o.push(this.sourceToken),n.items.pop();return}}t.start.push(this.sourceToken)}return;case"anchor":case"tag":if(t.value||this.indent<=n.indent)break;t.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==n.indent)break;t.value||wn(t.start,"seq-item-ind")?n.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return}if(this.indent>n.indent){let r=this.startBlockValue(n);if(r){this.stack.push(r);return}}yield*this.pop(),yield*this.step()}*flowCollection(n){let t=n.items[n.items.length-1];if(this.type==="flow-error-end"){let r;do yield*this.pop(),r=this.peek(1);while(r?.type==="flow-collection")}else if(n.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!t||t.sep?n.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return;case"map-value-ind":!t||t.value?n.items.push({start:[],key:null,sep:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!t||t.value?n.items.push({start:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let o=this.flowScalar(this.type);!t||t.value?n.items.push({start:[],key:o,sep:[]}):t.sep?this.stack.push(o):Object.assign(t,{key:o,sep:[]});return}case"flow-map-end":case"flow-seq-end":n.end.push(this.sourceToken);return}let r=this.startBlockValue(n);r?this.stack.push(r):(yield*this.pop(),yield*this.step())}else{let r=this.peek(2);if(r.type==="block-map"&&(this.type==="map-value-ind"&&r.indent===n.indent||this.type==="newline"&&!r.items[r.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&r.type!=="flow-collection"){let o=Xi(r),i=fr(o);ku(n);let s=n.end.splice(1,n.end.length);s.push(this.sourceToken);let l={type:"block-map",offset:n.offset,indent:n.indent,items:[{start:i,key:n,sep:s}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=l}else yield*this.lineEnd(n)}}flowScalar(n){if(this.onNewLine){let t=this.source.indexOf(`
`)+1;for(;t!==0;)this.onNewLine(this.offset+t),t=this.source.indexOf(`
`,t)+1}return{type:n,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(n){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;let t=Xi(n),r=fr(t);return r.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:r,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;let t=Xi(n),r=fr(t);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:r,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(n,t){return this.type!=="comment"||this.indent<=t?!1:n.every(r=>r.type==="newline"||r.type==="space")}*documentEnd(n){this.type!=="doc-mode"&&(n.end?n.end.push(this.sourceToken):n.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(n){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:n.end?n.end.push(this.sourceToken):n.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function Zh(e){let n=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||n&&new wo||null,prettyErrors:n}}function Nu(e,n={}){let{lineCounter:t,prettyErrors:r}=Zh(n),o=new bo(t?.addNewLine),i=new ho(n),s=null;for(let l of i.compose(o.parse(e),!0,e.length))if(!s)s=l;else if(s.options.logLevel!=="silent"){s.errors.push(new Pt(l.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return r&&t&&(s.errors.forEach(La(e,t)),s.warnings.forEach(La(e,t))),s}function Ga(e,n,t){let r;typeof n=="function"?r=n:t===void 0&&n&&typeof n=="object"&&(t=n);let o=Nu(e,t);if(!o)return null;if(o.warnings.forEach(i=>Ti(o.options.logLevel,i)),o.errors.length>0){if(o.options.logLevel!=="silent")throw o.errors[0];o.errors=[]}return o.toJS(Object.assign({reviver:r},t))}var B=require("react/jsx-runtime"),z=require("react");function Be(e){if(typeof e=="string"||typeof e=="number")return""+e;let n="";if(Array.isArray(e))for(let t=0,r;t<e.length;t++)(r=Be(e[t]))!==""&&(n+=(n&&" ")+r);else for(let t in e)e[t]&&(n+=(n&&" ")+t);return n}var eg={value:()=>{}};function Rn(){for(var e=0,n=arguments.length,t={},r;e<n;++e){if(!(r=arguments[e]+"")||r in t||/[\s.]/.test(r))throw new Error("illegal type: "+r);t[r]=[]}return new Zi(t)}function Zi(e){this._=e}function tg(e,n){return e.trim().split(/^|\s+/).map(function(t){var r="",o=t.indexOf(".");if(o>=0&&(r=t.slice(o+1),t=t.slice(0,o)),t&&!n.hasOwnProperty(t))throw new Error("unknown type: "+t);return{type:t,name:r}})}Zi.prototype=Rn.prototype={constructor:Zi,on:function(e,n){var t=this._,r=tg(e+"",t),o,i=-1,s=r.length;if(arguments.length<2){for(;++i<s;)if((o=(e=r[i]).type)&&(o=ng(t[o],e.name)))return o;return}if(n!=null&&typeof n!="function")throw new Error("invalid callback: "+n);for(;++i<s;)if(o=(e=r[i]).type)t[o]=Eu(t[o],e.name,n);else if(n==null)for(o in t)t[o]=Eu(t[o],e.name,null);return this},copy:function(){var e={},n=this._;for(var t in n)e[t]=n[t].slice();return new Zi(e)},call:function(e,n){if((o=arguments.length-2)>0)for(var t=new Array(o),r=0,o,i;r<o;++r)t[r]=arguments[r+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],r=0,o=i.length;r<o;++r)i[r].value.apply(n,t)},apply:function(e,n,t){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var r=this._[e],o=0,i=r.length;o<i;++o)r[o].value.apply(n,t)}};function ng(e,n){for(var t=0,r=e.length,o;t<r;++t)if((o=e[t]).name===n)return o.value}function Eu(e,n,t){for(var r=0,o=e.length;r<o;++r)if(e[r].name===n){e[r]=eg,e=e.slice(0,r).concat(e.slice(r+1));break}return t!=null&&e.push({name:n,value:t}),e}var Wa="http://www.w3.org/1999/xhtml",_u={svg:"http://www.w3.org/2000/svg",xhtml:Wa,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function yo(e){var n=e+="",t=n.indexOf(":");return t>=0&&(n=e.slice(0,t))!=="xmlns"&&(e=e.slice(t+1)),_u.hasOwnProperty(n)?{space:_u[n],local:e}:e}function rg(e){return function(){var n=this.ownerDocument,t=this.namespaceURI;return t===Wa&&n.documentElement.namespaceURI===Wa?n.createElement(e):n.createElementNS(t,e)}}function og(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function Cu(e){var n=yo(e);return(n.local?og:rg)(n)}function ig(){}function es(e){return e==null?ig:function(){return this.querySelector(e)}}function sg(e){typeof e!="function"&&(e=es(e));for(var n=this._groups,t=n.length,r=new Array(t),o=0;o<t;++o)for(var i=n[o],s=i.length,l=r[o]=new Array(s),c,u,p=0;p<s;++p)(c=i[p])&&(u=e.call(c,c.__data__,p,i))&&("__data__"in c&&(u.__data__=c.__data__),l[p]=u);return new pt(r,this._parents)}function ag(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function lg(){return[]}function Ja(e){return e==null?lg:function(){return this.querySelectorAll(e)}}function cg(e){return function(){return ag(e.apply(this,arguments))}}function ug(e){typeof e=="function"?e=cg(e):e=Ja(e);for(var n=this._groups,t=n.length,r=[],o=[],i=0;i<t;++i)for(var s=n[i],l=s.length,c,u=0;u<l;++u)(c=s[u])&&(r.push(e.call(c,c.__data__,u,s)),o.push(c));return new pt(r,o)}function Za(e){return function(){return this.matches(e)}}function Tu(e){return function(n){return n.matches(e)}}var dg=Array.prototype.find;function fg(e){return function(){return dg.call(this.children,e)}}function pg(){return this.firstElementChild}function mg(e){return this.select(e==null?pg:fg(typeof e=="function"?e:Tu(e)))}var hg=Array.prototype.filter;function gg(){return Array.from(this.children)}function wg(e){return function(){return hg.call(this.children,e)}}function bg(e){return this.selectAll(e==null?gg:wg(typeof e=="function"?e:Tu(e)))}function yg(e){typeof e!="function"&&(e=Za(e));for(var n=this._groups,t=n.length,r=new Array(t),o=0;o<t;++o)for(var i=n[o],s=i.length,l=r[o]=[],c,u=0;u<s;++u)(c=i[u])&&e.call(c,c.__data__,u,i)&&l.push(c);return new pt(r,this._parents)}function Mu(e){return new Array(e.length)}function vg(){return new pt(this._enter||this._groups.map(Mu),this._parents)}function Qi(e,n){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=n}Qi.prototype={constructor:Qi,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,n){return this._parent.insertBefore(e,n)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function xg(e){return function(){return e}}function kg(e,n,t,r,o,i){for(var s=0,l,c=n.length,u=i.length;s<u;++s)(l=n[s])?(l.__data__=i[s],r[s]=l):t[s]=new Qi(e,i[s]);for(;s<c;++s)(l=n[s])&&(o[s]=l)}function Sg(e,n,t,r,o,i,s){var l,c,u=new Map,p=n.length,m=i.length,f=new Array(p),h;for(l=0;l<p;++l)(c=n[l])&&(f[l]=h=s.call(c,c.__data__,l,n)+"",u.has(h)?o[l]=c:u.set(h,c));for(l=0;l<m;++l)h=s.call(e,i[l],l,i)+"",(c=u.get(h))?(r[l]=c,c.__data__=i[l],u.delete(h)):t[l]=new Qi(e,i[l]);for(l=0;l<p;++l)(c=n[l])&&u.get(f[l])===c&&(o[l]=c)}function Ng(e){return e.__data__}function Eg(e,n){if(!arguments.length)return Array.from(this,Ng);var t=n?Sg:kg,r=this._parents,o=this._groups;typeof e!="function"&&(e=xg(e));for(var i=o.length,s=new Array(i),l=new Array(i),c=new Array(i),u=0;u<i;++u){var p=r[u],m=o[u],f=m.length,h=_g(e.call(p,p&&p.__data__,u,r)),y=h.length,g=l[u]=new Array(y),w=s[u]=new Array(y),b=c[u]=new Array(f);t(p,m,g,w,b,h,n);for(var E=0,v=0,k,N;E<y;++E)if(k=g[E]){for(E>=v&&(v=E+1);!(N=w[v])&&++v<y;);k._next=N||null}}return s=new pt(s,r),s._enter=l,s._exit=c,s}function _g(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function Cg(){return new pt(this._exit||this._groups.map(Mu),this._parents)}function Tg(e,n,t){var r=this.enter(),o=this,i=this.exit();return typeof e=="function"?(r=e(r),r&&(r=r.selection())):r=r.append(e+""),n!=null&&(o=n(o),o&&(o=o.selection())),t==null?i.remove():t(i),r&&o?r.merge(o).order():o}function Mg(e){for(var n=e.selection?e.selection():e,t=this._groups,r=n._groups,o=t.length,i=r.length,s=Math.min(o,i),l=new Array(o),c=0;c<s;++c)for(var u=t[c],p=r[c],m=u.length,f=l[c]=new Array(m),h,y=0;y<m;++y)(h=u[y]||p[y])&&(f[y]=h);for(;c<o;++c)l[c]=t[c];return new pt(l,this._parents)}function Ag(){for(var e=this._groups,n=-1,t=e.length;++n<t;)for(var r=e[n],o=r.length-1,i=r[o],s;--o>=0;)(s=r[o])&&(i&&s.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(s,i),i=s);return this}function Og(e){e||(e=Ig);function n(m,f){return m&&f?e(m.__data__,f.__data__):!m-!f}for(var t=this._groups,r=t.length,o=new Array(r),i=0;i<r;++i){for(var s=t[i],l=s.length,c=o[i]=new Array(l),u,p=0;p<l;++p)(u=s[p])&&(c[p]=u);c.sort(n)}return new pt(o,this._parents).order()}function Ig(e,n){return e<n?-1:e>n?1:e>=n?0:NaN}function Dg(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function Pg(){return Array.from(this)}function Lg(){for(var e=this._groups,n=0,t=e.length;n<t;++n)for(var r=e[n],o=0,i=r.length;o<i;++o){var s=r[o];if(s)return s}return null}function Rg(){let e=0;for(let n of this)++e;return e}function $g(){return!this.node()}function Hg(e){for(var n=this._groups,t=0,r=n.length;t<r;++t)for(var o=n[t],i=0,s=o.length,l;i<s;++i)(l=o[i])&&e.call(l,l.__data__,i,o);return this}function Vg(e){return function(){this.removeAttribute(e)}}function zg(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Bg(e,n){return function(){this.setAttribute(e,n)}}function Fg(e,n){return function(){this.setAttributeNS(e.space,e.local,n)}}function jg(e,n){return function(){var t=n.apply(this,arguments);t==null?this.removeAttribute(e):this.setAttribute(e,t)}}function Kg(e,n){return function(){var t=n.apply(this,arguments);t==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,t)}}function qg(e,n){var t=yo(e);if(arguments.length<2){var r=this.node();return t.local?r.getAttributeNS(t.space,t.local):r.getAttribute(t)}return this.each((n==null?t.local?zg:Vg:typeof n=="function"?t.local?Kg:jg:t.local?Fg:Bg)(t,n))}function Au(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function Ug(e){return function(){this.style.removeProperty(e)}}function Yg(e,n,t){return function(){this.style.setProperty(e,n,t)}}function Gg(e,n,t){return function(){var r=n.apply(this,arguments);r==null?this.style.removeProperty(e):this.style.setProperty(e,r,t)}}function Wg(e,n,t){return arguments.length>1?this.each((n==null?Ug:typeof n=="function"?Gg:Yg)(e,n,t??"")):$n(this.node(),e)}function $n(e,n){return e.style.getPropertyValue(n)||Au(e).getComputedStyle(e,null).getPropertyValue(n)}function Xg(e){return function(){delete this[e]}}function Jg(e,n){return function(){this[e]=n}}function Zg(e,n){return function(){var t=n.apply(this,arguments);t==null?delete this[e]:this[e]=t}}function Qg(e,n){return arguments.length>1?this.each((n==null?Xg:typeof n=="function"?Zg:Jg)(e,n)):this.node()[e]}function Ou(e){return e.trim().split(/^|\s+/)}function Qa(e){return e.classList||new Iu(e)}function Iu(e){this._node=e,this._names=Ou(e.getAttribute("class")||"")}Iu.prototype={add:function(e){var n=this._names.indexOf(e);n<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var n=this._names.indexOf(e);n>=0&&(this._names.splice(n,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function Du(e,n){for(var t=Qa(e),r=-1,o=n.length;++r<o;)t.add(n[r])}function Pu(e,n){for(var t=Qa(e),r=-1,o=n.length;++r<o;)t.remove(n[r])}function ew(e){return function(){Du(this,e)}}function tw(e){return function(){Pu(this,e)}}function nw(e,n){return function(){(n.apply(this,arguments)?Du:Pu)(this,e)}}function rw(e,n){var t=Ou(e+"");if(arguments.length<2){for(var r=Qa(this.node()),o=-1,i=t.length;++o<i;)if(!r.contains(t[o]))return!1;return!0}return this.each((typeof n=="function"?nw:n?ew:tw)(t,n))}function ow(){this.textContent=""}function iw(e){return function(){this.textContent=e}}function sw(e){return function(){var n=e.apply(this,arguments);this.textContent=n??""}}function aw(e){return arguments.length?this.each(e==null?ow:(typeof e=="function"?sw:iw)(e)):this.node().textContent}function lw(){this.innerHTML=""}function cw(e){return function(){this.innerHTML=e}}function uw(e){return function(){var n=e.apply(this,arguments);this.innerHTML=n??""}}function dw(e){return arguments.length?this.each(e==null?lw:(typeof e=="function"?uw:cw)(e)):this.node().innerHTML}function fw(){this.nextSibling&&this.parentNode.appendChild(this)}function pw(){return this.each(fw)}function mw(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function hw(){return this.each(mw)}function gw(e){var n=typeof e=="function"?e:Cu(e);return this.select(function(){return this.appendChild(n.apply(this,arguments))})}function ww(){return null}function bw(e,n){var t=typeof e=="function"?e:Cu(e),r=n==null?ww:typeof n=="function"?n:es(n);return this.select(function(){return this.insertBefore(t.apply(this,arguments),r.apply(this,arguments)||null)})}function yw(){var e=this.parentNode;e&&e.removeChild(this)}function vw(){return this.each(yw)}function xw(){var e=this.cloneNode(!1),n=this.parentNode;return n?n.insertBefore(e,this.nextSibling):e}function kw(){var e=this.cloneNode(!0),n=this.parentNode;return n?n.insertBefore(e,this.nextSibling):e}function Sw(e){return this.select(e?kw:xw)}function Nw(e){return arguments.length?this.property("__data__",e):this.node().__data__}function Ew(e){return function(n){e.call(this,n,this.__data__)}}function _w(e){return e.trim().split(/^|\s+/).map(function(n){var t="",r=n.indexOf(".");return r>=0&&(t=n.slice(r+1),n=n.slice(0,r)),{type:n,name:t}})}function Cw(e){return function(){var n=this.__on;if(n){for(var t=0,r=-1,o=n.length,i;t<o;++t)i=n[t],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):n[++r]=i;++r?n.length=r:delete this.__on}}}function Tw(e,n,t){return function(){var r=this.__on,o,i=Ew(n);if(r){for(var s=0,l=r.length;s<l;++s)if((o=r[s]).type===e.type&&o.name===e.name){this.removeEventListener(o.type,o.listener,o.options),this.addEventListener(o.type,o.listener=i,o.options=t),o.value=n;return}}this.addEventListener(e.type,i,t),o={type:e.type,name:e.name,value:n,listener:i,options:t},r?r.push(o):this.__on=[o]}}function Mw(e,n,t){var r=_w(e+""),o,i=r.length,s;if(arguments.length<2){var l=this.node().__on;if(l){for(var c=0,u=l.length,p;c<u;++c)for(o=0,p=l[c];o<i;++o)if((s=r[o]).type===p.type&&s.name===p.name)return p.value}return}for(l=n?Tw:Cw,o=0;o<i;++o)this.each(l(r[o],n,t));return this}function Lu(e,n,t){var r=Au(e),o=r.CustomEvent;typeof o=="function"?o=new o(n,t):(o=r.document.createEvent("Event"),t?(o.initEvent(n,t.bubbles,t.cancelable),o.detail=t.detail):o.initEvent(n,!1,!1)),e.dispatchEvent(o)}function Aw(e,n){return function(){return Lu(this,e,n)}}function Ow(e,n){return function(){return Lu(this,e,n.apply(this,arguments))}}function Iw(e,n){return this.each((typeof n=="function"?Ow:Aw)(e,n))}function*Dw(){for(var e=this._groups,n=0,t=e.length;n<t;++n)for(var r=e[n],o=0,i=r.length,s;o<i;++o)(s=r[o])&&(yield s)}var Ru=[null];function pt(e,n){this._groups=e,this._parents=n}function Hn(){return new pt([[document.documentElement]],Ru)}function Pw(){return this}pt.prototype=Hn.prototype={constructor:pt,select:sg,selectAll:ug,selectChild:mg,selectChildren:bg,filter:yg,data:Eg,enter:vg,exit:Cg,join:Tg,merge:Mg,selection:Pw,order:Ag,sort:Og,call:Dg,nodes:Pg,node:Lg,size:Rg,empty:$g,each:Hg,attr:qg,style:Wg,property:Qg,classed:rw,text:aw,html:dw,raise:pw,lower:hw,append:gw,insert:bw,remove:vw,clone:Sw,datum:Nw,on:Mw,dispatch:Iw,[Symbol.iterator]:Dw};function tt(e){return typeof e=="string"?new pt([[document.querySelector(e)]],[document.documentElement]):new pt([[e]],Ru)}var Lw=0;function Rw(){return new Xa}function Xa(){this._="@"+(++Lw).toString(36)}Xa.prototype=Rw.prototype={constructor:Xa,get:function(e){for(var n=this._;!(n in e);)if(!(e=e.parentNode))return;return e[n]},set:function(e,n){return e[this._]=n},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function $w(e){let n;for(;n=e.sourceEvent;)e=n;return e}function at(e,n){if(e=$w(e),n===void 0&&(n=e.currentTarget),n){var t=n.ownerSVGElement||n;if(t.createSVGPoint){var r=t.createSVGPoint();return r.x=e.clientX,r.y=e.clientY,r=r.matrixTransform(n.getScreenCTM().inverse()),[r.x,r.y]}if(n.getBoundingClientRect){var o=n.getBoundingClientRect();return[e.clientX-o.left-n.clientLeft,e.clientY-o.top-n.clientTop]}}return[e.pageX,e.pageY]}var Hw={passive:!1},vo={capture:!0,passive:!1};function el(e){e.stopImmediatePropagation()}function pr(e){e.preventDefault(),e.stopImmediatePropagation()}function nl(e){var n=e.document.documentElement,t=tt(e).on("dragstart.drag",pr,vo);"onselectstart"in n?t.on("selectstart.drag",pr,vo):(n.__noselect=n.style.MozUserSelect,n.style.MozUserSelect="none")}function rl(e,n){var t=e.document.documentElement,r=tt(e).on("dragstart.drag",null);n&&(r.on("click.drag",pr,vo),setTimeout(function(){r.on("click.drag",null)},0)),"onselectstart"in t?r.on("selectstart.drag",null):(t.style.MozUserSelect=t.__noselect,delete t.__noselect)}var ts=e=>()=>e;function tl(e,{sourceEvent:n,subject:t,target:r,identifier:o,active:i,x:s,y:l,dx:c,dy:u,dispatch:p}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:n,enumerable:!0,configurable:!0},subject:{value:t,enumerable:!0,configurable:!0},target:{value:r,enumerable:!0,configurable:!0},identifier:{value:o,enumerable:!0,configurable:!0},active:{value:i,enumerable:!0,configurable:!0},x:{value:s,enumerable:!0,configurable:!0},y:{value:l,enumerable:!0,configurable:!0},dx:{value:c,enumerable:!0,configurable:!0},dy:{value:u,enumerable:!0,configurable:!0},_:{value:p}})}tl.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function Vw(e){return!e.ctrlKey&&!e.button}function zw(){return this.parentNode}function Bw(e,n){return n??{x:e.x,y:e.y}}function Fw(){return navigator.maxTouchPoints||"ontouchstart"in this}function ol(){var e=Vw,n=zw,t=Bw,r=Fw,o={},i=Rn("start","drag","end"),s=0,l,c,u,p,m=0;function f(k){k.on("mousedown.drag",h).filter(r).on("touchstart.drag",w).on("touchmove.drag",b,Hw).on("touchend.drag touchcancel.drag",E).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function h(k,N){if(!(p||!e.call(this,k,N))){var C=v(this,n.call(this,k,N),k,N,"mouse");C&&(tt(k.view).on("mousemove.drag",y,vo).on("mouseup.drag",g,vo),nl(k.view),el(k),u=!1,l=k.clientX,c=k.clientY,C("start",k))}}function y(k){if(pr(k),!u){var N=k.clientX-l,C=k.clientY-c;u=N*N+C*C>m}o.mouse("drag",k)}function g(k){tt(k.view).on("mousemove.drag mouseup.drag",null),rl(k.view,u),pr(k),o.mouse("end",k)}function w(k,N){if(e.call(this,k,N)){var C=k.changedTouches,A=n.call(this,k,N),M=C.length,R,X;for(R=0;R<M;++R)(X=v(this,A,k,N,C[R].identifier,C[R]))&&(el(k),X("start",k,C[R]))}}function b(k){var N=k.changedTouches,C=N.length,A,M;for(A=0;A<C;++A)(M=o[N[A].identifier])&&(pr(k),M("drag",k,N[A]))}function E(k){var N=k.changedTouches,C=N.length,A,M;for(p&&clearTimeout(p),p=setTimeout(function(){p=null},500),A=0;A<C;++A)(M=o[N[A].identifier])&&(el(k),M("end",k,N[A]))}function v(k,N,C,A,M,R){var X=i.copy(),F=at(R||C,N),G,U,_;if((_=t.call(k,new tl("beforestart",{sourceEvent:C,target:f,identifier:M,active:s,x:F[0],y:F[1],dx:0,dy:0,dispatch:X}),A))!=null)return G=_.x-F[0]||0,U=_.y-F[1]||0,function D(L,H,j){var K=F,Z;switch(L){case"start":o[M]=D,Z=s++;break;case"end":delete o[M],--s;case"drag":F=at(j||H,N),Z=s;break}X.call(L,k,new tl(L,{sourceEvent:H,subject:_,target:f,identifier:M,active:Z,x:F[0]+G,y:F[1]+U,dx:F[0]-K[0],dy:F[1]-K[1],dispatch:X}),A)}}return f.filter=function(k){return arguments.length?(e=typeof k=="function"?k:ts(!!k),f):e},f.container=function(k){return arguments.length?(n=typeof k=="function"?k:ts(k),f):n},f.subject=function(k){return arguments.length?(t=typeof k=="function"?k:ts(k),f):t},f.touchable=function(k){return arguments.length?(r=typeof k=="function"?k:ts(!!k),f):r},f.on=function(){var k=i.on.apply(i,arguments);return k===i?f:k},f.clickDistance=function(k){return arguments.length?(m=(k=+k)*k,f):Math.sqrt(m)},f}function wr(e,n,t){e.prototype=n.prototype=t,t.constructor=e}function So(e,n){var t=Object.create(e.prototype);for(var r in n)t[r]=n[r];return t}function bn(){}var Fn=.7,gr=1/Fn,mr="\\s*([+-]?\\d+)\\s*",xo="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Wt="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",jw=/^#([0-9a-f]{3,8})$/,Kw=new RegExp(`^rgb\\(${mr},${mr},${mr}\\)$`),qw=new RegExp(`^rgb\\(${Wt},${Wt},${Wt}\\)$`),Uw=new RegExp(`^rgba\\(${mr},${mr},${mr},${xo}\\)$`),Yw=new RegExp(`^rgba\\(${Wt},${Wt},${Wt},${xo}\\)$`),Gw=new RegExp(`^hsl\\(${xo},${Wt},${Wt}\\)$`),Ww=new RegExp(`^hsla\\(${xo},${Wt},${Wt},${xo}\\)$`),$u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};wr(bn,sn,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Hu,formatHex:Hu,formatHex8:Xw,formatHsl:Jw,formatRgb:Vu,toString:Vu});function Hu(){return this.rgb().formatHex()}function Xw(){return this.rgb().formatHex8()}function Jw(){return Gu(this).formatHsl()}function Vu(){return this.rgb().formatRgb()}function sn(e){var n,t;return e=(e+"").trim().toLowerCase(),(n=jw.exec(e))?(t=n[1].length,n=parseInt(n[1],16),t===6?zu(n):t===3?new Ge(n>>8&15|n>>4&240,n>>4&15|n&240,(n&15)<<4|n&15,1):t===8?ns(n>>24&255,n>>16&255,n>>8&255,(n&255)/255):t===4?ns(n>>12&15|n>>8&240,n>>8&15|n>>4&240,n>>4&15|n&240,((n&15)<<4|n&15)/255):null):(n=Kw.exec(e))?new Ge(n[1],n[2],n[3],1):(n=qw.exec(e))?new Ge(n[1]*255/100,n[2]*255/100,n[3]*255/100,1):(n=Uw.exec(e))?ns(n[1],n[2],n[3],n[4]):(n=Yw.exec(e))?ns(n[1]*255/100,n[2]*255/100,n[3]*255/100,n[4]):(n=Gw.exec(e))?ju(n[1],n[2]/100,n[3]/100,1):(n=Ww.exec(e))?ju(n[1],n[2]/100,n[3]/100,n[4]):$u.hasOwnProperty(e)?zu($u[e]):e==="transparent"?new Ge(NaN,NaN,NaN,0):null}function zu(e){return new Ge(e>>16&255,e>>8&255,e&255,1)}function ns(e,n,t,r){return r<=0&&(e=n=t=NaN),new Ge(e,n,t,r)}function ul(e){return e instanceof bn||(e=sn(e)),e?(e=e.rgb(),new Ge(e.r,e.g,e.b,e.opacity)):new Ge}function No(e,n,t,r){return arguments.length===1?ul(e):new Ge(e,n,t,r??1)}function Ge(e,n,t,r){this.r=+e,this.g=+n,this.b=+t,this.opacity=+r}wr(Ge,No,So(bn,{brighter(e){return e=e==null?gr:Math.pow(gr,e),new Ge(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?Fn:Math.pow(Fn,e),new Ge(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new Ge(zn(this.r),zn(this.g),zn(this.b),os(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Bu,formatHex:Bu,formatHex8:Zw,formatRgb:Fu,toString:Fu}));function Bu(){return`#${Vn(this.r)}${Vn(this.g)}${Vn(this.b)}`}function Zw(){return`#${Vn(this.r)}${Vn(this.g)}${Vn(this.b)}${Vn((isNaN(this.opacity)?1:this.opacity)*255)}`}function Fu(){let e=os(this.opacity);return`${e===1?"rgb(":"rgba("}${zn(this.r)}, ${zn(this.g)}, ${zn(this.b)}${e===1?")":`, ${e})`}`}function os(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function zn(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function Vn(e){return e=zn(e),(e<16?"0":"")+e.toString(16)}function ju(e,n,t,r){return r<=0?e=n=t=NaN:t<=0||t>=1?e=n=NaN:n<=0&&(e=NaN),new Rt(e,n,t,r)}function Gu(e){if(e instanceof Rt)return new Rt(e.h,e.s,e.l,e.opacity);if(e instanceof bn||(e=sn(e)),!e)return new Rt;if(e instanceof Rt)return e;e=e.rgb();var n=e.r/255,t=e.g/255,r=e.b/255,o=Math.min(n,t,r),i=Math.max(n,t,r),s=NaN,l=i-o,c=(i+o)/2;return l?(n===i?s=(t-r)/l+(t<r)*6:t===i?s=(r-n)/l+2:s=(n-t)/l+4,l/=c<.5?i+o:2-i-o,s*=60):l=c>0&&c<1?0:s,new Rt(s,l,c,e.opacity)}function ss(e,n,t,r){return arguments.length===1?Gu(e):new Rt(e,n,t,r??1)}function Rt(e,n,t,r){this.h=+e,this.s=+n,this.l=+t,this.opacity=+r}wr(Rt,ss,So(bn,{brighter(e){return e=e==null?gr:Math.pow(gr,e),new Rt(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Fn:Math.pow(Fn,e),new Rt(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,n=isNaN(e)||isNaN(this.s)?0:this.s,t=this.l,r=t+(t<.5?t:1-t)*n,o=2*t-r;return new Ge(il(e>=240?e-240:e+120,o,r),il(e,o,r),il(e<120?e+240:e-120,o,r),this.opacity)},clamp(){return new Rt(Ku(this.h),rs(this.s),rs(this.l),os(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=os(this.opacity);return`${e===1?"hsl(":"hsla("}${Ku(this.h)}, ${rs(this.s)*100}%, ${rs(this.l)*100}%${e===1?")":`, ${e})`}`}}));function Ku(e){return e=(e||0)%360,e<0?e+360:e}function rs(e){return Math.max(0,Math.min(1,e||0))}function il(e,n,t){return(e<60?n+(t-n)*e/60:e<180?t:e<240?n+(t-n)*(240-e)/60:n)*255}var Wu=Math.PI/180,Xu=180/Math.PI,is=18,Ju=.96422,Zu=1,Qu=.82521,ed=4/29,hr=6/29,td=3*hr*hr,Qw=hr*hr*hr;function nd(e){if(e instanceof Xt)return new Xt(e.l,e.a,e.b,e.opacity);if(e instanceof on)return od(e);e instanceof Ge||(e=ul(e));var n=cl(e.r),t=cl(e.g),r=cl(e.b),o=sl((.2225045*n+.7168786*t+.0606169*r)/Zu),i,s;return n===t&&t===r?i=s=o:(i=sl((.4360747*n+.3850649*t+.1430804*r)/Ju),s=sl((.0139322*n+.0971045*t+.7141733*r)/Qu)),new Xt(116*o-16,500*(i-o),200*(o-s),e.opacity)}function rd(e,n,t,r){return arguments.length===1?nd(e):new Xt(e,n,t,r??1)}function Xt(e,n,t,r){this.l=+e,this.a=+n,this.b=+t,this.opacity=+r}wr(Xt,rd,So(bn,{brighter(e){return new Xt(this.l+is*(e??1),this.a,this.b,this.opacity)},darker(e){return new Xt(this.l-is*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,n=isNaN(this.a)?e:e+this.a/500,t=isNaN(this.b)?e:e-this.b/200;return n=Ju*al(n),e=Zu*al(e),t=Qu*al(t),new Ge(ll(3.1338561*n-1.6168667*e-.4906146*t),ll(-.9787684*n+1.9161415*e+.033454*t),ll(.0719453*n-.2289914*e+1.4052427*t),this.opacity)}}));function sl(e){return e>Qw?Math.pow(e,1/3):e/td+ed}function al(e){return e>hr?e*e*e:td*(e-ed)}function ll(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function cl(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function eb(e){if(e instanceof on)return new on(e.h,e.c,e.l,e.opacity);if(e instanceof Xt||(e=nd(e)),e.a===0&&e.b===0)return new on(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var n=Math.atan2(e.b,e.a)*Xu;return new on(n<0?n+360:n,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function as(e,n,t,r){return arguments.length===1?eb(e):new on(e,n,t,r??1)}function on(e,n,t,r){this.h=+e,this.c=+n,this.l=+t,this.opacity=+r}function od(e){if(isNaN(e.h))return new Xt(e.l,0,0,e.opacity);var n=e.h*Wu;return new Xt(e.l,Math.cos(n)*e.c,Math.sin(n)*e.c,e.opacity)}wr(on,as,So(bn,{brighter(e){return new on(this.h,this.c,this.l+is*(e??1),this.opacity)},darker(e){return new on(this.h,this.c,this.l-is*(e??1),this.opacity)},rgb(){return od(this).rgb()}}));var id=-.14861,dl=1.78277,fl=-.29227,ls=-.90649,ko=1.97294,qu=ko*ls,Uu=ko*dl,Yu=dl*fl-ls*id;function tb(e){if(e instanceof Bn)return new Bn(e.h,e.s,e.l,e.opacity);e instanceof Ge||(e=ul(e));var n=e.r/255,t=e.g/255,r=e.b/255,o=(Yu*r+qu*n-Uu*t)/(Yu+qu-Uu),i=r-o,s=(ko*(t-o)-fl*i)/ls,l=Math.sqrt(s*s+i*i)/(ko*o*(1-o)),c=l?Math.atan2(s,i)*Xu-120:NaN;return new Bn(c<0?c+360:c,l,o,e.opacity)}function cs(e,n,t,r){return arguments.length===1?tb(e):new Bn(e,n,t,r??1)}function Bn(e,n,t,r){this.h=+e,this.s=+n,this.l=+t,this.opacity=+r}wr(Bn,cs,So(bn,{brighter(e){return e=e==null?gr:Math.pow(gr,e),new Bn(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Fn:Math.pow(Fn,e),new Bn(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*Wu,n=+this.l,t=isNaN(this.s)?0:this.s*n*(1-n),r=Math.cos(e),o=Math.sin(e);return new Ge(255*(n+t*(id*r+dl*o)),255*(n+t*(fl*r+ls*o)),255*(n+t*(ko*r)),this.opacity)}}));function ld(e,n,t,r,o){var i=e*e,s=i*e;return((1-3*e+3*i-s)*n+(4-6*i+3*s)*t+(1+3*e+3*i-3*s)*r+s*o)/6}function nb(e){var n=e.length-1;return function(t){var r=t<=0?t=0:t>=1?(t=1,n-1):Math.floor(t*n),o=e[r],i=e[r+1],s=r>0?e[r-1]:2*o-i,l=r<n-1?e[r+2]:2*i-o;return ld((t-r/n)*n,s,o,i,l)}}function rb(e){var n=e.length;return function(t){var r=Math.floor(((t%=1)<0?++t:t)*n),o=e[(r+n-1)%n],i=e[r%n],s=e[(r+1)%n],l=e[(r+2)%n];return ld((t-r/n)*n,o,i,s,l)}}var ds=e=>()=>e;function cd(e,n){return function(t){return e+t*n}}function ob(e,n,t){return e=Math.pow(e,t),n=Math.pow(n,t)-e,t=1/t,function(r){return Math.pow(e+r*n,t)}}function gl(e,n){var t=n-e;return t?cd(e,t>180||t<-180?t-360*Math.round(t/360):t):ds(isNaN(e)?n:e)}function ib(e){return(e=+e)==1?lt:function(n,t){return t-n?ob(n,t,e):ds(isNaN(n)?t:n)}}function lt(e,n){var t=n-e;return t?cd(e,t):ds(isNaN(e)?n:e)}var Eo=(function e(n){var t=ib(n);function r(o,i){var s=t((o=No(o)).r,(i=No(i)).r),l=t(o.g,i.g),c=t(o.b,i.b),u=lt(o.opacity,i.opacity);return function(p){return o.r=s(p),o.g=l(p),o.b=c(p),o.opacity=u(p),o+""}}return r.gamma=e,r})(1);function ud(e){return function(n){var t=n.length,r=new Array(t),o=new Array(t),i=new Array(t),s,l;for(s=0;s<t;++s)l=No(n[s]),r[s]=l.r||0,o[s]=l.g||0,i[s]=l.b||0;return r=e(r),o=e(o),i=e(i),l.opacity=1,function(c){return l.r=r(c),l.g=o(c),l.b=i(c),l+""}}}var dC=ud(nb),fC=ud(rb);function sb(e,n){n||(n=[]);var t=e?Math.min(n.length,e.length):0,r=n.slice(),o;return function(i){for(o=0;o<t;++o)r[o]=e[o]*(1-i)+n[o]*i;return r}}function ab(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function lb(e,n){var t=n?n.length:0,r=e?Math.min(t,e.length):0,o=new Array(r),i=new Array(t),s;for(s=0;s<r;++s)o[s]=br(e[s],n[s]);for(;s<t;++s)i[s]=n[s];return function(l){for(s=0;s<r;++s)i[s]=o[s](l);return i}}function cb(e,n){var t=new Date;return e=+e,n=+n,function(r){return t.setTime(e*(1-r)+n*r),t}}function $t(e,n){return e=+e,n=+n,function(t){return e*(1-t)+n*t}}function ub(e,n){var t={},r={},o;(e===null||typeof e!="object")&&(e={}),(n===null||typeof n!="object")&&(n={});for(o in n)o in e?t[o]=br(e[o],n[o]):r[o]=n[o];return function(i){for(o in t)r[o]=t[o](i);return r}}var ml=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,pl=new RegExp(ml.source,"g");function db(e){return function(){return e}}function fb(e){return function(n){return e(n)+""}}function wl(e,n){var t=ml.lastIndex=pl.lastIndex=0,r,o,i,s=-1,l=[],c=[];for(e=e+"",n=n+"";(r=ml.exec(e))&&(o=pl.exec(n));)(i=o.index)>t&&(i=n.slice(t,i),l[s]?l[s]+=i:l[++s]=i),(r=r[0])===(o=o[0])?l[s]?l[s]+=o:l[++s]=o:(l[++s]=null,c.push({i:s,x:$t(r,o)})),t=pl.lastIndex;return t<n.length&&(i=n.slice(t),l[s]?l[s]+=i:l[++s]=i),l.length<2?c[0]?fb(c[0].x):db(n):(n=c.length,function(u){for(var p=0,m;p<n;++p)l[(m=c[p]).i]=m.x(u);return l.join("")})}function br(e,n){var t=typeof n,r;return n==null||t==="boolean"?ds(n):(t==="number"?$t:t==="string"?(r=sn(n))?(n=r,Eo):wl:n instanceof sn?Eo:n instanceof Date?cb:ab(n)?sb:Array.isArray(n)?lb:typeof n.valueOf!="function"&&typeof n.toString!="function"||isNaN(n)?ub:$t)(e,n)}var sd=180/Math.PI,hl={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function dd(e,n,t,r,o,i){var s,l,c;return(s=Math.sqrt(e*e+n*n))&&(e/=s,n/=s),(c=e*t+n*r)&&(t-=e*c,r-=n*c),(l=Math.sqrt(t*t+r*r))&&(t/=l,r/=l,c/=l),e*r<n*t&&(e=-e,n=-n,c=-c,s=-s),{translateX:o,translateY:i,rotate:Math.atan2(n,e)*sd,skewX:Math.atan(c)*sd,scaleX:s,scaleY:l}}var us;function pb(e){let n=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return n.isIdentity?hl:dd(n.a,n.b,n.c,n.d,n.e,n.f)}function mb(e){return e==null||(us||(us=document.createElementNS("http://www.w3.org/2000/svg","g")),us.setAttribute("transform",e),!(e=us.transform.baseVal.consolidate()))?hl:(e=e.matrix,dd(e.a,e.b,e.c,e.d,e.e,e.f))}function fd(e,n,t,r){function o(u){return u.length?u.pop()+" ":""}function i(u,p,m,f,h,y){if(u!==m||p!==f){var g=h.push("translate(",null,n,null,t);y.push({i:g-4,x:$t(u,m)},{i:g-2,x:$t(p,f)})}else(m||f)&&h.push("translate("+m+n+f+t)}function s(u,p,m,f){u!==p?(u-p>180?p+=360:p-u>180&&(u+=360),f.push({i:m.push(o(m)+"rotate(",null,r)-2,x:$t(u,p)})):p&&m.push(o(m)+"rotate("+p+r)}function l(u,p,m,f){u!==p?f.push({i:m.push(o(m)+"skewX(",null,r)-2,x:$t(u,p)}):p&&m.push(o(m)+"skewX("+p+r)}function c(u,p,m,f,h,y){if(u!==m||p!==f){var g=h.push(o(h)+"scale(",null,",",null,")");y.push({i:g-4,x:$t(u,m)},{i:g-2,x:$t(p,f)})}else(m!==1||f!==1)&&h.push(o(h)+"scale("+m+","+f+")")}return function(u,p){var m=[],f=[];return u=e(u),p=e(p),i(u.translateX,u.translateY,p.translateX,p.translateY,m,f),s(u.rotate,p.rotate,m,f),l(u.skewX,p.skewX,m,f),c(u.scaleX,u.scaleY,p.scaleX,p.scaleY,m,f),u=p=null,function(h){for(var y=-1,g=f.length,w;++y<g;)m[(w=f[y]).i]=w.x(h);return m.join("")}}}var pd=fd(pb,"px, ","px)","deg)"),md=fd(mb,", ",")",")"),hb=1e-12;function ad(e){return((e=Math.exp(e))+1/e)/2}function gb(e){return((e=Math.exp(e))-1/e)/2}function wb(e){return((e=Math.exp(2*e))-1)/(e+1)}var yr=(function e(n,t,r){function o(i,s){var l=i[0],c=i[1],u=i[2],p=s[0],m=s[1],f=s[2],h=p-l,y=m-c,g=h*h+y*y,w,b;if(g<hb)b=Math.log(f/u)/n,w=function(A){return[l+A*h,c+A*y,u*Math.exp(n*A*b)]};else{var E=Math.sqrt(g),v=(f*f-u*u+r*g)/(2*u*t*E),k=(f*f-u*u-r*g)/(2*f*t*E),N=Math.log(Math.sqrt(v*v+1)-v),C=Math.log(Math.sqrt(k*k+1)-k);b=(C-N)/n,w=function(A){var M=A*b,R=ad(N),X=u/(t*E)*(R*wb(n*M+N)-gb(N));return[l+X*h,c+X*y,u*R/ad(n*M+N)]}}return w.duration=Math.abs(b)*1e3*n/Math.SQRT2,w}return o.rho=function(i){var s=Math.max(.001,+i),l=s*s,c=l*l;return e(s,l,c)},o})(Math.SQRT2,2,4);function hd(e){return function(n,t){var r=e((n=ss(n)).h,(t=ss(t)).h),o=lt(n.s,t.s),i=lt(n.l,t.l),s=lt(n.opacity,t.opacity);return function(l){return n.h=r(l),n.s=o(l),n.l=i(l),n.opacity=s(l),n+""}}}var pC=hd(gl),mC=hd(lt);function gd(e){return function(n,t){var r=e((n=as(n)).h,(t=as(t)).h),o=lt(n.c,t.c),i=lt(n.l,t.l),s=lt(n.opacity,t.opacity);return function(l){return n.h=r(l),n.c=o(l),n.l=i(l),n.opacity=s(l),n+""}}}var hC=gd(gl),gC=gd(lt);function wd(e){return(function n(t){t=+t;function r(o,i){var s=e((o=cs(o)).h,(i=cs(i)).h),l=lt(o.s,i.s),c=lt(o.l,i.l),u=lt(o.opacity,i.opacity);return function(p){return o.h=s(p),o.s=l(p),o.l=c(Math.pow(p,t)),o.opacity=u(p),o+""}}return r.gamma=n,r})(1)}var wC=wd(gl),bC=wd(lt);var vr=0,Co=0,_o=0,yd=1e3,fs,To,ps=0,jn=0,hs=0,Mo=typeof performance=="object"&&performance.now?performance:Date,vd=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function gs(){return jn||(vd(bb),jn=Mo.now()+hs)}function bb(){jn=0}function ms(){this._call=this._time=this._next=null}ms.prototype=yl.prototype={constructor:ms,restart:function(e,n,t){if(typeof e!="function")throw new TypeError("callback is not a function");t=(t==null?gs():+t)+(n==null?0:+n),!this._next&&To!==this&&(To?To._next=this:fs=this,To=this),this._call=e,this._time=t,bl()},stop:function(){this._call&&(this._call=null,this._time=1/0,bl())}};function yl(e,n,t){var r=new ms;return r.restart(e,n,t),r}function yb(){gs(),++vr;for(var e=fs,n;e;)(n=jn-e._time)>=0&&e._call.call(void 0,n),e=e._next;--vr}function bd(){jn=(ps=Mo.now())+hs,vr=Co=0;try{yb()}finally{vr=0,xb(),jn=0}}function vb(){var e=Mo.now(),n=e-ps;n>yd&&(hs-=n,ps=e)}function xb(){for(var e,n=fs,t,r=1/0;n;)n._call?(r>n._time&&(r=n._time),e=n,n=n._next):(t=n._next,n._next=null,n=e?e._next=t:fs=t);To=e,bl(r)}function bl(e){if(!vr){Co&&(Co=clearTimeout(Co));var n=e-jn;n>24?(e<1/0&&(Co=setTimeout(bd,Math.ceil(e-Mo.now()-hs)+1)),_o&&(_o=clearInterval(_o))):(_o||(ps=Mo.now(),_o=setInterval(vb,yd)),vr=1,vd(bd))}}function vl(e,n,t){var r=new ms;return n=n==null?0:+n,r.restart(o=>{r.stop(),e(o+n)},n,t),r}function kd(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var xl=3,xC=(function e(n){n=+n;function t(r){return Math.pow(r,n)}return t.exponent=e,t})(xl),kC=(function e(n){n=+n;function t(r){return 1-Math.pow(1-r,n)}return t.exponent=e,t})(xl),SC=(function e(n){n=+n;function t(r){return((r*=2)<=1?Math.pow(r,n):2-Math.pow(2-r,n))/2}return t.exponent=e,t})(xl),kb=Math.PI,NC=kb/2;function ws(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var xd=4/11,EC=6/11,_C=8/11,CC=3/4,TC=9/11,MC=10/11,AC=15/16,OC=21/22,IC=63/64,DC=1/xd/xd;var kl=1.70158,PC=(function e(n){n=+n;function t(r){return(r=+r)*r*(n*(r-1)+r)}return t.overshoot=e,t})(kl),LC=(function e(n){n=+n;function t(r){return--r*r*((r+1)*n+r)+1}return t.overshoot=e,t})(kl),RC=(function e(n){n=+n;function t(r){return((r*=2)<1?r*r*((n+1)*r-n):(r-=2)*r*((n+1)*r+n)+2)/2}return t.overshoot=e,t})(kl),xr=2*Math.PI,Sl=1,Nl=.3,$C=(function e(n,t){var r=Math.asin(1/(n=Math.max(1,n)))*(t/=xr);function o(i){return n*ws(- --i)*Math.sin((r-i)/t)}return o.amplitude=function(i){return e(i,t*xr)},o.period=function(i){return e(n,i)},o})(Sl,Nl),HC=(function e(n,t){var r=Math.asin(1/(n=Math.max(1,n)))*(t/=xr);function o(i){return 1-n*ws(i=+i)*Math.sin((i+r)/t)}return o.amplitude=function(i){return e(i,t*xr)},o.period=function(i){return e(n,i)},o})(Sl,Nl),VC=(function e(n,t){var r=Math.asin(1/(n=Math.max(1,n)))*(t/=xr);function o(i){return((i=i*2-1)<0?n*ws(-i)*Math.sin((r-i)/t):2-n*ws(i)*Math.sin((r+i)/t))/2}return o.amplitude=function(i){return e(i,t*xr)},o.period=function(i){return e(n,i)},o})(Sl,Nl);var Sb=Rn("start","end","cancel","interrupt"),Nb=[],Ed=0,Sd=1,El=2,bs=3,Nd=4,_l=5,ys=6;function vs(e,n,t,r,o,i){var s=e.__transition;if(!s)e.__transition={};else if(t in s)return;Eb(e,t,{name:n,index:r,group:o,on:Sb,tween:Nb,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:Ed})}function Cl(e,n){var t=Ht(e,n);if(t.state>Ed)throw new Error("too late; already scheduled");return t}function Jt(e,n){var t=Ht(e,n);if(t.state>bs)throw new Error("too late; already running");return t}function Ht(e,n){var t=e.__transition;if(!t||!(t=t[n]))throw new Error("transition not found");return t}function Eb(e,n,t){var r=e.__transition,o;r[n]=t,t.timer=yl(i,0,t.time);function i(u){t.state=Sd,t.timer.restart(s,t.delay,t.time),t.delay<=u&&s(u-t.delay)}function s(u){var p,m,f,h;if(t.state!==Sd)return c();for(p in r)if(h=r[p],h.name===t.name){if(h.state===bs)return vl(s);h.state===Nd?(h.state=ys,h.timer.stop(),h.on.call("interrupt",e,e.__data__,h.index,h.group),delete r[p]):+p<n&&(h.state=ys,h.timer.stop(),h.on.call("cancel",e,e.__data__,h.index,h.group),delete r[p])}if(vl(function(){t.state===bs&&(t.state=Nd,t.timer.restart(l,t.delay,t.time),l(u))}),t.state=El,t.on.call("start",e,e.__data__,t.index,t.group),t.state===El){for(t.state=bs,o=new Array(f=t.tween.length),p=0,m=-1;p<f;++p)(h=t.tween[p].value.call(e,e.__data__,t.index,t.group))&&(o[++m]=h);o.length=m+1}}function l(u){for(var p=u<t.duration?t.ease.call(null,u/t.duration):(t.timer.restart(c),t.state=_l,1),m=-1,f=o.length;++m<f;)o[m].call(e,p);t.state===_l&&(t.on.call("end",e,e.__data__,t.index,t.group),c())}function c(){t.state=ys,t.timer.stop(),delete r[n];for(var u in r)return;delete e.__transition}}function Ao(e,n){var t=e.__transition,r,o,i=!0,s;if(t){n=n==null?null:n+"";for(s in t){if((r=t[s]).name!==n){i=!1;continue}o=r.state>El&&r.state<_l,r.state=ys,r.timer.stop(),r.on.call(o?"interrupt":"cancel",e,e.__data__,r.index,r.group),delete t[s]}i&&delete e.__transition}}function _b(e){return this.each(function(){Ao(this,e)})}function Cb(e,n){var t,r;return function(){var o=Jt(this,e),i=o.tween;if(i!==t){r=t=i;for(var s=0,l=r.length;s<l;++s)if(r[s].name===n){r=r.slice(),r.splice(s,1);break}}o.tween=r}}function Tb(e,n,t){var r,o;if(typeof t!="function")throw new Error;return function(){var i=Jt(this,e),s=i.tween;if(s!==r){o=(r=s).slice();for(var l={name:n,value:t},c=0,u=o.length;c<u;++c)if(o[c].name===n){o[c]=l;break}c===u&&o.push(l)}i.tween=o}}function Mb(e,n){var t=this._id;if(e+="",arguments.length<2){for(var r=Ht(this.node(),t).tween,o=0,i=r.length,s;o<i;++o)if((s=r[o]).name===e)return s.value;return null}return this.each((n==null?Cb:Tb)(t,e,n))}function Tl(e,n,t){var r=e._id;return e.each(function(){var o=Jt(this,r);(o.value||(o.value={}))[n]=t.apply(this,arguments)}),function(o){return Ht(o,r).value[n]}}function _d(e,n){var t;return(typeof n=="number"?$t:n instanceof sn?Eo:(t=sn(n))?(n=t,Eo):wl)(e,n)}function Ab(e){return function(){this.removeAttribute(e)}}function Ob(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Ib(e,n,t){var r,o=t+"",i;return function(){var s=this.getAttribute(e);return s===o?null:s===r?i:i=n(r=s,t)}}function Db(e,n,t){var r,o=t+"",i;return function(){var s=this.getAttributeNS(e.space,e.local);return s===o?null:s===r?i:i=n(r=s,t)}}function Pb(e,n,t){var r,o,i;return function(){var s,l=t(this),c;return l==null?void this.removeAttribute(e):(s=this.getAttribute(e),c=l+"",s===c?null:s===r&&c===o?i:(o=c,i=n(r=s,l)))}}function Lb(e,n,t){var r,o,i;return function(){var s,l=t(this),c;return l==null?void this.removeAttributeNS(e.space,e.local):(s=this.getAttributeNS(e.space,e.local),c=l+"",s===c?null:s===r&&c===o?i:(o=c,i=n(r=s,l)))}}function Rb(e,n){var t=yo(e),r=t==="transform"?md:_d;return this.attrTween(e,typeof n=="function"?(t.local?Lb:Pb)(t,r,Tl(this,"attr."+e,n)):n==null?(t.local?Ob:Ab)(t):(t.local?Db:Ib)(t,r,n))}function $b(e,n){return function(t){this.setAttribute(e,n.call(this,t))}}function Hb(e,n){return function(t){this.setAttributeNS(e.space,e.local,n.call(this,t))}}function Vb(e,n){var t,r;function o(){var i=n.apply(this,arguments);return i!==r&&(t=(r=i)&&Hb(e,i)),t}return o._value=n,o}function zb(e,n){var t,r;function o(){var i=n.apply(this,arguments);return i!==r&&(t=(r=i)&&$b(e,i)),t}return o._value=n,o}function Bb(e,n){var t="attr."+e;if(arguments.length<2)return(t=this.tween(t))&&t._value;if(n==null)return this.tween(t,null);if(typeof n!="function")throw new Error;var r=yo(e);return this.tween(t,(r.local?Vb:zb)(r,n))}function Fb(e,n){return function(){Cl(this,e).delay=+n.apply(this,arguments)}}function jb(e,n){return n=+n,function(){Cl(this,e).delay=n}}function Kb(e){var n=this._id;return arguments.length?this.each((typeof e=="function"?Fb:jb)(n,e)):Ht(this.node(),n).delay}function qb(e,n){return function(){Jt(this,e).duration=+n.apply(this,arguments)}}function Ub(e,n){return n=+n,function(){Jt(this,e).duration=n}}function Yb(e){var n=this._id;return arguments.length?this.each((typeof e=="function"?qb:Ub)(n,e)):Ht(this.node(),n).duration}function Gb(e,n){if(typeof n!="function")throw new Error;return function(){Jt(this,e).ease=n}}function Wb(e){var n=this._id;return arguments.length?this.each(Gb(n,e)):Ht(this.node(),n).ease}function Xb(e,n){return function(){var t=n.apply(this,arguments);if(typeof t!="function")throw new Error;Jt(this,e).ease=t}}function Jb(e){if(typeof e!="function")throw new Error;return this.each(Xb(this._id,e))}function Zb(e){typeof e!="function"&&(e=Za(e));for(var n=this._groups,t=n.length,r=new Array(t),o=0;o<t;++o)for(var i=n[o],s=i.length,l=r[o]=[],c,u=0;u<s;++u)(c=i[u])&&e.call(c,c.__data__,u,i)&&l.push(c);return new ln(r,this._parents,this._name,this._id)}function Qb(e){if(e._id!==this._id)throw new Error;for(var n=this._groups,t=e._groups,r=n.length,o=t.length,i=Math.min(r,o),s=new Array(r),l=0;l<i;++l)for(var c=n[l],u=t[l],p=c.length,m=s[l]=new Array(p),f,h=0;h<p;++h)(f=c[h]||u[h])&&(m[h]=f);for(;l<r;++l)s[l]=n[l];return new ln(s,this._parents,this._name,this._id)}function ey(e){return(e+"").trim().split(/^|\s+/).every(function(n){var t=n.indexOf(".");return t>=0&&(n=n.slice(0,t)),!n||n==="start"})}function ty(e,n,t){var r,o,i=ey(n)?Cl:Jt;return function(){var s=i(this,e),l=s.on;l!==r&&(o=(r=l).copy()).on(n,t),s.on=o}}function ny(e,n){var t=this._id;return arguments.length<2?Ht(this.node(),t).on.on(e):this.each(ty(t,e,n))}function ry(e){return function(){var n=this.parentNode;for(var t in this.__transition)if(+t!==e)return;n&&n.removeChild(this)}}function oy(){return this.on("end.remove",ry(this._id))}function iy(e){var n=this._name,t=this._id;typeof e!="function"&&(e=es(e));for(var r=this._groups,o=r.length,i=new Array(o),s=0;s<o;++s)for(var l=r[s],c=l.length,u=i[s]=new Array(c),p,m,f=0;f<c;++f)(p=l[f])&&(m=e.call(p,p.__data__,f,l))&&("__data__"in p&&(m.__data__=p.__data__),u[f]=m,vs(u[f],n,t,f,u,Ht(p,t)));return new ln(i,this._parents,n,t)}function sy(e){var n=this._name,t=this._id;typeof e!="function"&&(e=Ja(e));for(var r=this._groups,o=r.length,i=[],s=[],l=0;l<o;++l)for(var c=r[l],u=c.length,p,m=0;m<u;++m)if(p=c[m]){for(var f=e.call(p,p.__data__,m,c),h,y=Ht(p,t),g=0,w=f.length;g<w;++g)(h=f[g])&&vs(h,n,t,g,f,y);i.push(f),s.push(p)}return new ln(i,s,n,t)}var ay=Hn.prototype.constructor;function ly(){return new ay(this._groups,this._parents)}function cy(e,n){var t,r,o;return function(){var i=$n(this,e),s=(this.style.removeProperty(e),$n(this,e));return i===s?null:i===t&&s===r?o:o=n(t=i,r=s)}}function Cd(e){return function(){this.style.removeProperty(e)}}function uy(e,n,t){var r,o=t+"",i;return function(){var s=$n(this,e);return s===o?null:s===r?i:i=n(r=s,t)}}function dy(e,n,t){var r,o,i;return function(){var s=$n(this,e),l=t(this),c=l+"";return l==null&&(c=l=(this.style.removeProperty(e),$n(this,e))),s===c?null:s===r&&c===o?i:(o=c,i=n(r=s,l))}}function fy(e,n){var t,r,o,i="style."+n,s="end."+i,l;return function(){var c=Jt(this,e),u=c.on,p=c.value[i]==null?l||(l=Cd(n)):void 0;(u!==t||o!==p)&&(r=(t=u).copy()).on(s,o=p),c.on=r}}function py(e,n,t){var r=(e+="")=="transform"?pd:_d;return n==null?this.styleTween(e,cy(e,r)).on("end.style."+e,Cd(e)):typeof n=="function"?this.styleTween(e,dy(e,r,Tl(this,"style."+e,n))).each(fy(this._id,e)):this.styleTween(e,uy(e,r,n),t).on("end.style."+e,null)}function my(e,n,t){return function(r){this.style.setProperty(e,n.call(this,r),t)}}function hy(e,n,t){var r,o;function i(){var s=n.apply(this,arguments);return s!==o&&(r=(o=s)&&my(e,s,t)),r}return i._value=n,i}function gy(e,n,t){var r="style."+(e+="");if(arguments.length<2)return(r=this.tween(r))&&r._value;if(n==null)return this.tween(r,null);if(typeof n!="function")throw new Error;return this.tween(r,hy(e,n,t??""))}function wy(e){return function(){this.textContent=e}}function by(e){return function(){var n=e(this);this.textContent=n??""}}function yy(e){return this.tween("text",typeof e=="function"?by(Tl(this,"text",e)):wy(e==null?"":e+""))}function vy(e){return function(n){this.textContent=e.call(this,n)}}function xy(e){var n,t;function r(){var o=e.apply(this,arguments);return o!==t&&(n=(t=o)&&vy(o)),n}return r._value=e,r}function ky(e){var n="text";if(arguments.length<1)return(n=this.tween(n))&&n._value;if(e==null)return this.tween(n,null);if(typeof e!="function")throw new Error;return this.tween(n,xy(e))}function Sy(){for(var e=this._name,n=this._id,t=Td(),r=this._groups,o=r.length,i=0;i<o;++i)for(var s=r[i],l=s.length,c,u=0;u<l;++u)if(c=s[u]){var p=Ht(c,n);vs(c,e,t,u,s,{time:p.time+p.delay+p.duration,delay:0,duration:p.duration,ease:p.ease})}return new ln(r,this._parents,e,t)}function Ny(){var e,n,t=this,r=t._id,o=t.size();return new Promise(function(i,s){var l={value:s},c={value:function(){--o===0&&i()}};t.each(function(){var u=Jt(this,r),p=u.on;p!==e&&(n=(e=p).copy(),n._.cancel.push(l),n._.interrupt.push(l),n._.end.push(c)),u.on=n}),o===0&&i()})}var Ey=0;function ln(e,n,t,r){this._groups=e,this._parents=n,this._name=t,this._id=r}function _y(e){return Hn().transition(e)}function Td(){return++Ey}var an=Hn.prototype;ln.prototype=_y.prototype={constructor:ln,select:iy,selectAll:sy,selectChild:an.selectChild,selectChildren:an.selectChildren,filter:Zb,merge:Qb,selection:ly,transition:Sy,call:an.call,nodes:an.nodes,node:an.node,size:an.size,empty:an.empty,each:an.each,on:ny,attr:Rb,attrTween:Bb,style:py,styleTween:gy,text:yy,textTween:ky,remove:oy,tween:Mb,delay:Kb,duration:Yb,ease:Wb,easeVarying:Jb,end:Ny,[Symbol.iterator]:an[Symbol.iterator]};var Cy={time:null,delay:0,duration:250,ease:kd};function Ty(e,n){for(var t;!(t=e.__transition)||!(t=t[n]);)if(!(e=e.parentNode))throw new Error(`transition ${n} not found`);return t}function My(e){var n,t;e instanceof ln?(n=e._id,e=e._name):(n=Td(),(t=Cy).time=gs(),e=e==null?null:e+"");for(var r=this._groups,o=r.length,i=0;i<o;++i)for(var s=r[i],l=s.length,c,u=0;u<l;++u)(c=s[u])&&vs(c,e,n,u,s,t||Ty(c,n));return new ln(r,this._parents,e,n)}Hn.prototype.interrupt=_b;Hn.prototype.transition=My;var xs=e=>()=>e;function Ay(e,{sourceEvent:n,target:t,transform:r,dispatch:o}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:n,enumerable:!0,configurable:!0},target:{value:t,enumerable:!0,configurable:!0},transform:{value:r,enumerable:!0,configurable:!0},_:{value:o}})}function cn(e,n,t){this.k=e,this.x=n,this.y=t}cn.prototype={constructor:cn,scale:function(e){return e===1?this:new cn(this.k*e,this.x,this.y)},translate:function(e,n){return e===0&n===0?this:new cn(this.k,this.x+this.k*e,this.y+this.k*n)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var Io=new cn(1,0,0);Al.prototype=cn.prototype;function Al(e){for(;!e.__zoom;)if(!(e=e.parentNode))return Io;return e.__zoom}function Ml(e){e.stopImmediatePropagation()}function Oo(e){e.preventDefault(),e.stopImmediatePropagation()}function Oy(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function Iy(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function Md(){return this.__zoom||Io}function Dy(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function Py(){return navigator.maxTouchPoints||"ontouchstart"in this}function Ly(e,n,t){var r=e.invertX(n[0][0])-t[0][0],o=e.invertX(n[1][0])-t[1][0],i=e.invertY(n[0][1])-t[0][1],s=e.invertY(n[1][1])-t[1][1];return e.translate(o>r?(r+o)/2:Math.min(0,r)||Math.max(0,o),s>i?(i+s)/2:Math.min(0,i)||Math.max(0,s))}function Ol(){var e=Oy,n=Iy,t=Ly,r=Dy,o=Py,i=[0,1/0],s=[[-1/0,-1/0],[1/0,1/0]],l=250,c=yr,u=Rn("start","zoom","end"),p,m,f,h=500,y=150,g=0,w=10;function b(_){_.property("__zoom",Md).on("wheel.zoom",M,{passive:!1}).on("mousedown.zoom",R).on("dblclick.zoom",X).filter(o).on("touchstart.zoom",F).on("touchmove.zoom",G).on("touchend.zoom touchcancel.zoom",U).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}b.transform=function(_,D,L,H){var j=_.selection?_.selection():_;j.property("__zoom",Md),_!==j?N(_,D,L,H):j.interrupt().each(function(){C(this,arguments).event(H).start().zoom(null,typeof D=="function"?D.apply(this,arguments):D).end()})},b.scaleBy=function(_,D,L,H){b.scaleTo(_,function(){var j=this.__zoom.k,K=typeof D=="function"?D.apply(this,arguments):D;return j*K},L,H)},b.scaleTo=function(_,D,L,H){b.transform(_,function(){var j=n.apply(this,arguments),K=this.__zoom,Z=L==null?k(j):typeof L=="function"?L.apply(this,arguments):L,J=K.invert(Z),re=typeof D=="function"?D.apply(this,arguments):D;return t(v(E(K,re),Z,J),j,s)},L,H)},b.translateBy=function(_,D,L,H){b.transform(_,function(){return t(this.__zoom.translate(typeof D=="function"?D.apply(this,arguments):D,typeof L=="function"?L.apply(this,arguments):L),n.apply(this,arguments),s)},null,H)},b.translateTo=function(_,D,L,H,j){b.transform(_,function(){var K=n.apply(this,arguments),Z=this.__zoom,J=H==null?k(K):typeof H=="function"?H.apply(this,arguments):H;return t(Io.translate(J[0],J[1]).scale(Z.k).translate(typeof D=="function"?-D.apply(this,arguments):-D,typeof L=="function"?-L.apply(this,arguments):-L),K,s)},H,j)};function E(_,D){return D=Math.max(i[0],Math.min(i[1],D)),D===_.k?_:new cn(D,_.x,_.y)}function v(_,D,L){var H=D[0]-L[0]*_.k,j=D[1]-L[1]*_.k;return H===_.x&&j===_.y?_:new cn(_.k,H,j)}function k(_){return[(+_[0][0]+ +_[1][0])/2,(+_[0][1]+ +_[1][1])/2]}function N(_,D,L,H){_.on("start.zoom",function(){C(this,arguments).event(H).start()}).on("interrupt.zoom end.zoom",function(){C(this,arguments).event(H).end()}).tween("zoom",function(){var j=this,K=arguments,Z=C(j,K).event(H),J=n.apply(j,K),re=L==null?k(J):typeof L=="function"?L.apply(j,K):L,he=Math.max(J[1][0]-J[0][0],J[1][1]-J[0][1]),ie=j.__zoom,pe=typeof D=="function"?D.apply(j,K):D,we=c(ie.invert(re).concat(he/ie.k),pe.invert(re).concat(he/pe.k));return function(ue){if(ue===1)ue=pe;else{var Y=we(ue),te=he/Y[2];ue=new cn(te,re[0]-Y[0]*te,re[1]-Y[1]*te)}Z.zoom(null,ue)}})}function C(_,D,L){return!L&&_.__zooming||new A(_,D)}function A(_,D){this.that=_,this.args=D,this.active=0,this.sourceEvent=null,this.extent=n.apply(_,D),this.taps=0}A.prototype={event:function(_){return _&&(this.sourceEvent=_),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(_,D){return this.mouse&&_!=="mouse"&&(this.mouse[1]=D.invert(this.mouse[0])),this.touch0&&_!=="touch"&&(this.touch0[1]=D.invert(this.touch0[0])),this.touch1&&_!=="touch"&&(this.touch1[1]=D.invert(this.touch1[0])),this.that.__zoom=D,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(_){var D=tt(this.that).datum();u.call(_,this.that,new Ay(_,{sourceEvent:this.sourceEvent,target:b,transform:this.that.__zoom,dispatch:u}),D)}};function M(_,...D){if(!e.apply(this,arguments))return;var L=C(this,D).event(_),H=this.__zoom,j=Math.max(i[0],Math.min(i[1],H.k*Math.pow(2,r.apply(this,arguments)))),K=at(_);if(L.wheel)(L.mouse[0][0]!==K[0]||L.mouse[0][1]!==K[1])&&(L.mouse[1]=H.invert(L.mouse[0]=K)),clearTimeout(L.wheel);else{if(H.k===j)return;L.mouse=[K,H.invert(K)],Ao(this),L.start()}Oo(_),L.wheel=setTimeout(Z,y),L.zoom("mouse",t(v(E(H,j),L.mouse[0],L.mouse[1]),L.extent,s));function Z(){L.wheel=null,L.end()}}function R(_,...D){if(f||!e.apply(this,arguments))return;var L=_.currentTarget,H=C(this,D,!0).event(_),j=tt(_.view).on("mousemove.zoom",re,!0).on("mouseup.zoom",he,!0),K=at(_,L),Z=_.clientX,J=_.clientY;nl(_.view),Ml(_),H.mouse=[K,this.__zoom.invert(K)],Ao(this),H.start();function re(ie){if(Oo(ie),!H.moved){var pe=ie.clientX-Z,we=ie.clientY-J;H.moved=pe*pe+we*we>g}H.event(ie).zoom("mouse",t(v(H.that.__zoom,H.mouse[0]=at(ie,L),H.mouse[1]),H.extent,s))}function he(ie){j.on("mousemove.zoom mouseup.zoom",null),rl(ie.view,H.moved),Oo(ie),H.event(ie).end()}}function X(_,...D){if(e.apply(this,arguments)){var L=this.__zoom,H=at(_.changedTouches?_.changedTouches[0]:_,this),j=L.invert(H),K=L.k*(_.shiftKey?.5:2),Z=t(v(E(L,K),H,j),n.apply(this,D),s);Oo(_),l>0?tt(this).transition().duration(l).call(N,Z,H,_):tt(this).call(b.transform,Z,H,_)}}function F(_,...D){if(e.apply(this,arguments)){var L=_.touches,H=L.length,j=C(this,D,_.changedTouches.length===H).event(_),K,Z,J,re;for(Ml(_),Z=0;Z<H;++Z)J=L[Z],re=at(J,this),re=[re,this.__zoom.invert(re),J.identifier],j.touch0?!j.touch1&&j.touch0[2]!==re[2]&&(j.touch1=re,j.taps=0):(j.touch0=re,K=!0,j.taps=1+!!p);p&&(p=clearTimeout(p)),K&&(j.taps<2&&(m=re[0],p=setTimeout(function(){p=null},h)),Ao(this),j.start())}}function G(_,...D){if(this.__zooming){var L=C(this,D).event(_),H=_.changedTouches,j=H.length,K,Z,J,re;for(Oo(_),K=0;K<j;++K)Z=H[K],J=at(Z,this),L.touch0&&L.touch0[2]===Z.identifier?L.touch0[0]=J:L.touch1&&L.touch1[2]===Z.identifier&&(L.touch1[0]=J);if(Z=L.that.__zoom,L.touch1){var he=L.touch0[0],ie=L.touch0[1],pe=L.touch1[0],we=L.touch1[1],ue=(ue=pe[0]-he[0])*ue+(ue=pe[1]-he[1])*ue,Y=(Y=we[0]-ie[0])*Y+(Y=we[1]-ie[1])*Y;Z=E(Z,Math.sqrt(ue/Y)),J=[(he[0]+pe[0])/2,(he[1]+pe[1])/2],re=[(ie[0]+we[0])/2,(ie[1]+we[1])/2]}else if(L.touch0)J=L.touch0[0],re=L.touch0[1];else return;L.zoom("touch",t(v(Z,J,re),L.extent,s))}}function U(_,...D){if(this.__zooming){var L=C(this,D).event(_),H=_.changedTouches,j=H.length,K,Z;for(Ml(_),f&&clearTimeout(f),f=setTimeout(function(){f=null},h),K=0;K<j;++K)Z=H[K],L.touch0&&L.touch0[2]===Z.identifier?delete L.touch0:L.touch1&&L.touch1[2]===Z.identifier&&delete L.touch1;if(L.touch1&&!L.touch0&&(L.touch0=L.touch1,delete L.touch1),L.touch0)L.touch0[1]=this.__zoom.invert(L.touch0[0]);else if(L.end(),L.taps===2&&(Z=at(Z,this),Math.hypot(m[0]-Z[0],m[1]-Z[1])<w)){var J=tt(this).on("dblclick.zoom");J&&J.apply(this,arguments)}}}return b.wheelDelta=function(_){return arguments.length?(r=typeof _=="function"?_:xs(+_),b):r},b.filter=function(_){return arguments.length?(e=typeof _=="function"?_:xs(!!_),b):e},b.touchable=function(_){return arguments.length?(o=typeof _=="function"?_:xs(!!_),b):o},b.extent=function(_){return arguments.length?(n=typeof _=="function"?_:xs([[+_[0][0],+_[0][1]],[+_[1][0],+_[1][1]]]),b):n},b.scaleExtent=function(_){return arguments.length?(i[0]=+_[0],i[1]=+_[1],b):[i[0],i[1]]},b.translateExtent=function(_){return arguments.length?(s[0][0]=+_[0][0],s[1][0]=+_[1][0],s[0][1]=+_[0][1],s[1][1]=+_[1][1],b):[[s[0][0],s[0][1]],[s[1][0],s[1][1]]]},b.constrain=function(_){return arguments.length?(t=_,b):t},b.duration=function(_){return arguments.length?(l=+_,b):l},b.interpolate=function(_){return arguments.length?(c=_,b):c},b.on=function(){var _=u.on.apply(u,arguments);return _===u?b:_},b.clickDistance=function(_){return arguments.length?(g=(_=+_)*_,b):Math.sqrt(g)},b.tapDistance=function(_){return arguments.length?(w=+_,b):w},b}var mt={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:n,sourceHandle:t,targetHandle:r})=>`Couldn't create edge for ${e} handle id: "${e==="source"?t:r}", edge id: ${n}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},Er=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],Rl=["Enter"," ","Escape"],$l={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:n,y:t})=>`Moved selected node ${e}. New position, x: ${n}, y: ${t}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},kn;(function(e){e.Strict="strict",e.Loose="loose"})(kn||(kn={}));var un;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(un||(un={}));var Kn;(function(e){e.Partial="partial",e.Full="full"})(Kn||(Kn={}));var Hl={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},Zt;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(Zt||(Zt={}));var Sr;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(Sr||(Sr={}));var le;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(le||(le={}));var Ad={[le.Left]:le.Right,[le.Right]:le.Left,[le.Top]:le.Bottom,[le.Bottom]:le.Top},Vl=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,jd=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),zl=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var Po=(e,n=[0,0])=>{let{width:t,height:r}=xt(e),o=e.origin??n,i=t*o[0],s=r*o[1];return{x:e.position.x-i,y:e.position.y-s}},Bl=(e,n={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let t=!1,r=e.reduce((o,i)=>{let s=typeof i=="string",l=!n.nodeLookup&&!s?i:void 0;return n.nodeLookup&&(l=s?n.nodeLookup.get(i):zl(i)?i:n.nodeLookup.get(i.id)),l?(t=!0,Cs(o,Ns(l,n.nodeOrigin))):o},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return t?Ts(r):{x:0,y:0,width:0,height:0}},_r=(e,n={})=>{let t={x:1/0,y:1/0,x2:-1/0,y2:-1/0},r=!1;return e.forEach(o=>{(n.filter===void 0||n.filter(o))&&(t=Cs(t,Ns(o)),r=!0)}),r?Ts(t):{x:0,y:0,width:0,height:0}},Es=(e,n,[t,r,o]=[0,0,1],i=!1,s=!1)=>{let l=(n.x-t)/o,c=(n.y-r)/o,u=n.width/o,p=n.height/o,m=[];for(let f of e.values()){let{measured:h,selectable:y=!0,hidden:g=!1}=f;if(s&&!y||g)continue;let w=h.width??f.width??f.initialWidth??0,b=h.height??f.height??f.initialHeight??0,{x:E,y:v}=f.internals.positionAbsolute,k=Gd(l,c,u,p,E,v,w,b),N=w*b,C=i&&k>0;(!f.internals.handleBounds||C||k>=N||f.dragging)&&m.push(f)}return m},Kd=(e,n)=>{let t=new Set;return e.forEach(r=>{t.add(r.id)}),n.filter(r=>t.has(r.source)||t.has(r.target))};function Ry(e,n){let t=new Map,r=n?.nodes?new Set(n.nodes.map(o=>o.id)):null;return e.forEach(o=>{let i;if(n?.includeHiddenNodes){let{width:s,height:l}=xt(o);i=s>0&&l>0}else i=!!(o.measured.width&&o.measured.height&&!o.hidden);i&&(!r||r.has(o.id))&&t.set(o.id,o)}),t}async function qd({nodes:e,width:n,height:t,panZoom:r,minZoom:o,maxZoom:i},s){if(e.size===0)return!0;let l=Ry(e,s),c=_r(l),u=Ro(c,n,t,s?.minZoom??o,s?.maxZoom??i,s?.padding??.1);return await r.setViewport(u,{duration:s?.duration,ease:s?.ease,interpolate:s?.interpolate}),!0}function Fl({nodeId:e,nextPosition:n,nodeLookup:t,nodeOrigin:r=[0,0],nodeExtent:o,onError:i}){let s=t.get(e),l=s.parentId?t.get(s.parentId):void 0,{x:c,y:u}=l?l.internals.positionAbsolute:{x:0,y:0},p=s.origin??r,m=s.extent||o;if(s.extent==="parent"&&!s.expandParent)if(!l)i?.("005",mt.error005());else{let{width:h,height:y}=xt(l);h&&y&&(m=[[c,u],[c+h,u+y]])}else l&&Yn(s.extent)&&(m=[[s.extent[0][0]+c,s.extent[0][1]+u],[s.extent[1][0]+c,s.extent[1][1]+u]]);let f=Yn(m)?qn(n,m,s.measured):n;return(s.measured.width===void 0||s.measured.height===void 0)&&i?.("015",mt.error015()),{position:{x:f.x-c+(s.measured.width??0)*p[0],y:f.y-u+(s.measured.height??0)*p[1]},positionAbsolute:f}}async function Ud({nodesToRemove:e=[],edgesToRemove:n=[],nodes:t,edges:r,onBeforeDelete:o}){let i=new Set(e.map(f=>f.id)),s=[];for(let f of t){if(f.deletable===!1)continue;let h=i.has(f.id),y=!h&&f.parentId&&s.find(g=>g.id===f.parentId);(h||y)&&s.push(f)}let l=new Set(n.map(f=>f.id)),c=r.filter(f=>f.deletable!==!1),p=Kd(s,c);for(let f of c)l.has(f.id)&&!p.find(y=>y.id===f.id)&&p.push(f);if(!o)return{edges:p,nodes:s};let m=await o({nodes:s,edges:p});return typeof m=="boolean"?m?{edges:p,nodes:s}:{edges:[],nodes:[]}:m}var Nr=(e,n=0,t=1)=>Math.min(Math.max(e,n),t),qn=(e={x:0,y:0},n,t)=>({x:Nr(e.x,n[0][0],n[1][0]-(t?.width??0)),y:Nr(e.y,n[0][1],n[1][1]-(t?.height??0))});function Yd(e,n,t){let{width:r,height:o}=xt(t),{x:i,y:s}=t.internals.positionAbsolute;return qn(e,[[i,s],[i+r,s+o]],n)}var Od=(e,n,t)=>e<n?Nr(Math.abs(e-n),1,n)/n:e>t?-Nr(Math.abs(e-t),1,n)/n:0,_s=(e,n,t=15,r=40)=>{let o=Od(e.x,r,n.width-r)*t,i=Od(e.y,r,n.height-r)*t;return[o,i]},Cs=(e,n)=>({x:Math.min(e.x,n.x),y:Math.min(e.y,n.y),x2:Math.max(e.x2,n.x2),y2:Math.max(e.y2,n.y2)}),Ll=({x:e,y:n,width:t,height:r})=>({x:e,y:n,x2:e+t,y2:n+r}),Ts=({x:e,y:n,x2:t,y2:r})=>({x:e,y:n,width:t-e,height:r-n}),Cr=(e,n=[0,0])=>{let{x:t,y:r}=zl(e)?e.internals.positionAbsolute:Po(e,n);return{x:t,y:r,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},Ns=(e,n=[0,0])=>{let{x:t,y:r}=zl(e)?e.internals.positionAbsolute:Po(e,n);return{x:t,y:r,x2:t+(e.measured?.width??e.width??e.initialWidth??0),y2:r+(e.measured?.height??e.height??e.initialHeight??0)}},jl=(e,n)=>Ts(Cs(Ll(e),Ll(n))),Gd=(e,n,t,r,o,i,s,l)=>{let c=Math.max(0,Math.min(e+t,o+s)-Math.max(e,o)),u=Math.max(0,Math.min(n+r,i+l)-Math.max(n,i));return Math.ceil(c*u)},Lo=(e,n)=>Gd(e.x,e.y,e.width,e.height,n.x,n.y,n.width,n.height),Kl=e=>yt(e.width)&&yt(e.height)&&yt(e.x)&&yt(e.y),yt=e=>!isNaN(e)&&isFinite(e),ql=(e,n)=>(t,r)=>{},Tr=(e,n=[1,1])=>({x:n[0]*Math.round(e.x/n[0]),y:n[1]*Math.round(e.y/n[1])}),Mr=({x:e,y:n},[t,r,o],i=!1,s=[1,1])=>{let l={x:(e-t)/o,y:(n-r)/o};return i?Tr(l,s):l},Un=({x:e,y:n},[t,r,o])=>({x:e*o+t,y:n*o+r});function kr(e,n){if(typeof e=="number")return Math.floor((n-n/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let t=parseFloat(e);if(!Number.isNaN(t))return Math.floor(t)}if(typeof e=="string"&&e.endsWith("%")){let t=parseFloat(e);if(!Number.isNaN(t))return Math.floor(n*t*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function $y(e,n,t){if(typeof e=="string"||typeof e=="number"){let r=kr(e,t),o=kr(e,n);return{top:r,right:o,bottom:r,left:o,x:o*2,y:r*2}}if(typeof e=="object"){let r=kr(e.top??e.y??0,t),o=kr(e.bottom??e.y??0,t),i=kr(e.left??e.x??0,n),s=kr(e.right??e.x??0,n);return{top:r,right:s,bottom:o,left:i,x:i+s,y:r+o}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function Hy(e,n,t,r,o,i){let{x:s,y:l}=Un(e,[n,t,r]),{x:c,y:u}=Un({x:e.x+e.width,y:e.y+e.height},[n,t,r]),p=o-c,m=i-u;return{left:Math.floor(s),top:Math.floor(l),right:Math.floor(p),bottom:Math.floor(m)}}var Ro=(e,n,t,r,o,i)=>{let s=$y(i,n,t),l=(n-s.x)/e.width,c=(t-s.y)/e.height,u=Math.min(l,c),p=Nr(u,r,o),m=e.x+e.width/2,f=e.y+e.height/2,h=n/2-m*p,y=t/2-f*p,g=Hy(e,h,y,p,n,t),w={left:Math.min(g.left-s.left,0),top:Math.min(g.top-s.top,0),right:Math.min(g.right-s.right,0),bottom:Math.min(g.bottom-s.bottom,0)};return{x:h-w.left+w.right,y:y-w.top+w.bottom,zoom:p}},Ar=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function Yn(e){return e!=null&&e!=="parent"}function xt(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function Ul(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function Yl(e,n={width:0,height:0},t,r,o){let i={...e},s=r.get(t);if(s){let l=s.origin||o;i.x+=s.internals.positionAbsolute.x-(n.width??0)*l[0],i.y+=s.internals.positionAbsolute.y-(n.height??0)*l[1]}return i}function Gl(e,n){if(e.size!==n.size)return!1;for(let t of e)if(!n.has(t))return!1;return!0}function Wd(){let e,n;return{promise:new Promise((r,o)=>{e=r,n=o}),resolve:e,reject:n}}function Xd(e){return{...$l,...e||{}}}function Wl(e){return e===null?null:e?"valid":"invalid"}function Do(e,{snapGrid:n=[0,0],snapToGrid:t=!1,transform:r,containerBounds:o}){let{x:i,y:s}=vt(e),l=Mr({x:i-(o?.left??0),y:s-(o?.top??0)},r),{x:c,y:u}=t?Tr(l,n):l;return{xSnapped:c,ySnapped:u,...l}}var Ms=e=>({width:e.offsetWidth,height:e.offsetHeight}),Xl=e=>e?.getRootNode?.()||window?.document,Vy=["INPUT","SELECT","TEXTAREA"];function Jl(e){let n=e.composedPath?.()?.[0]||e.target;return n?.nodeType!==1?!1:Vy.includes(n.nodeName)||n.hasAttribute("contenteditable")||!!n.closest(".nokey")}var Zl=e=>"clientX"in e,vt=(e,n)=>{let t=Zl(e),r=t?e.clientX:e.touches?.[0].clientX,o=t?e.clientY:e.touches?.[0].clientY;return{x:r-(n?.left??0),y:o-(n?.top??0)}},Id=(e,n,t,r,o)=>{let i=n.querySelectorAll(`.${e}`);return!i||!i.length?null:Array.from(i).map(s=>{let l=s.getBoundingClientRect();return{id:s.getAttribute("data-handleid"),type:e,nodeId:o,position:s.getAttribute("data-handlepos"),x:(l.left-t.left)/r,y:(l.top-t.top)/r,...Ms(s)}})};function As({sourceX:e,sourceY:n,targetX:t,targetY:r,sourceControlX:o,sourceControlY:i,targetControlX:s,targetControlY:l}){let c=e*.125+o*.375+s*.375+t*.125,u=n*.125+i*.375+l*.375+r*.125,p=Math.abs(c-e),m=Math.abs(u-n);return[c,u,p,m]}function ks(e,n){return e>=0?.5*e:n*25*Math.sqrt(-e)}function Dd({pos:e,x1:n,y1:t,x2:r,y2:o,c:i}){switch(e){case le.Left:return[n-ks(n-r,i),t];case le.Right:return[n+ks(r-n,i),t];case le.Top:return[n,t-ks(t-o,i)];case le.Bottom:return[n,t+ks(o-t,i)]}}function Os({sourceX:e,sourceY:n,sourcePosition:t=le.Bottom,targetX:r,targetY:o,targetPosition:i=le.Top,curvature:s=.25}){let[l,c]=Dd({pos:t,x1:e,y1:n,x2:r,y2:o,c:s}),[u,p]=Dd({pos:i,x1:r,y1:o,x2:e,y2:n,c:s}),[m,f,h,y]=As({sourceX:e,sourceY:n,targetX:r,targetY:o,sourceControlX:l,sourceControlY:c,targetControlX:u,targetControlY:p});return[`M${e},${n} C${l},${c} ${u},${p} ${r},${o}`,m,f,h,y]}function Ql({sourceX:e,sourceY:n,targetX:t,targetY:r}){let o=Math.abs(t-e)/2,i=t<e?t+o:t-o,s=Math.abs(r-n)/2,l=r<n?r+s:r-s;return[i,l,o,s]}function Jd({sourceNode:e,targetNode:n,selected:t=!1,zIndex:r=0,elevateOnSelect:o=!1,zIndexMode:i="basic"}){if(i==="manual")return r;let s=o&&t?r+1e3:r,l=Math.max(e.parentId||o&&e.selected?e.internals.z:0,n.parentId||o&&n.selected?n.internals.z:0);return s+l}function Zd({sourceNode:e,targetNode:n,width:t,height:r,transform:o}){let i=Cs(Ns(e),Ns(n));i.x===i.x2&&(i.x2+=1),i.y===i.y2&&(i.y2+=1);let s={x:-o[0]/o[2],y:-o[1]/o[2],width:t/o[2],height:r/o[2]};return Lo(s,Ts(i))>0}var zy=({source:e,sourceHandle:n,target:t,targetHandle:r})=>`xy-edge__${e}${n||""}-${t}${r||""}`,By=(e,n)=>n.some(t=>t.source===e.source&&t.target===e.target&&(t.sourceHandle===e.sourceHandle||!t.sourceHandle&&!e.sourceHandle)&&(t.targetHandle===e.targetHandle||!t.targetHandle&&!e.targetHandle)),Qd=(e,n,t={})=>{if(!e.source||!e.target)return t.onError?.("006",mt.error006()),n;let r=t.getEdgeId||zy,o;return Vl(e)?o={...e}:o={...e,id:r(e)},By(o,n)?n:(o.sourceHandle===null&&delete o.sourceHandle,o.targetHandle===null&&delete o.targetHandle,n.concat(o))};function Is({sourceX:e,sourceY:n,targetX:t,targetY:r}){let[o,i,s,l]=Ql({sourceX:e,sourceY:n,targetX:t,targetY:r});return[`M ${e},${n}L ${t},${r}`,o,i,s,l]}var Pd={[le.Left]:{x:-1,y:0},[le.Right]:{x:1,y:0},[le.Top]:{x:0,y:-1},[le.Bottom]:{x:0,y:1}},Fy=({source:e,sourcePosition:n=le.Bottom,target:t})=>n===le.Left||n===le.Right?e.x<t.x?{x:1,y:0}:{x:-1,y:0}:e.y<t.y?{x:0,y:1}:{x:0,y:-1},Ld=(e,n)=>Math.sqrt(Math.pow(n.x-e.x,2)+Math.pow(n.y-e.y,2)),jy=(e,n,t)=>e.x===n.x&&n.x===t.x&&(n.y-e.y)*(t.y-n.y)>=0||e.y===n.y&&n.y===t.y&&(n.x-e.x)*(t.x-n.x)>=0;function Ky({source:e,sourcePosition:n=le.Bottom,target:t,targetPosition:r=le.Top,center:o,offset:i,stepPosition:s}){let l=Pd[n],c=Pd[r],u={x:e.x+l.x*i,y:e.y+l.y*i},p={x:t.x+c.x*i,y:t.y+c.y*i},m=Fy({source:u,sourcePosition:n,target:p}),f=m.x!==0?"x":"y",h=m[f],y=[],g,w,b={x:0,y:0},E={x:0,y:0},[,,v,k]=Ql({sourceX:e.x,sourceY:e.y,targetX:t.x,targetY:t.y});if(l[f]*c[f]===-1){f==="x"?(g=o.x??u.x+(p.x-u.x)*s,w=o.y??(u.y+p.y)/2):(g=o.x??(u.x+p.x)/2,w=o.y??u.y+(p.y-u.y)*s);let M=[{x:g,y:u.y},{x:g,y:p.y}],R=[{x:u.x,y:w},{x:p.x,y:w}];l[f]===h?y=f==="x"?M:R:y=f==="x"?R:M}else{let M=[{x:u.x,y:p.y}],R=[{x:p.x,y:u.y}];if(f==="x"?y=l.x===h?R:M:y=l.y===h?M:R,n===r){let _=Math.abs(e[f]-t[f]);if(_<=i){let D=Math.min(i-1,i-_);l[f]===h?b[f]=(u[f]>e[f]?-1:1)*D:E[f]=(p[f]>t[f]?-1:1)*D}}if(n!==r){let _=f==="x"?"y":"x",D=l[f]===c[_],L=u[_]>p[_],H=u[_]<p[_];(l[f]===1&&(!D&&L||D&&H)||l[f]!==1&&(!D&&H||D&&L))&&(y=f==="x"?M:R)}let X={x:u.x+b.x,y:u.y+b.y},F={x:p.x+E.x,y:p.y+E.y},G=Math.max(Math.abs(X.x-y[0].x),Math.abs(F.x-y[0].x)),U=Math.max(Math.abs(X.y-y[0].y),Math.abs(F.y-y[0].y));G>=U?(g=(X.x+F.x)/2,w=y[0].y):(g=y[0].x,w=(X.y+F.y)/2)}let N={x:u.x+b.x,y:u.y+b.y},C={x:p.x+E.x,y:p.y+E.y},A=[];for(let M of[e,N,...y,C,t]){let[R,X]=A.slice(-2);X&&jy(R,X,M)&&A.pop(),A.push(M)}return[A,g,w,v,k]}function qy(e,n,t,r){let o=Math.min(Ld(e,n)/2,Ld(n,t)/2,r),{x:i,y:s}=n;if(e.x===i&&i===t.x||e.y===s&&s===t.y)return`L${i} ${s}`;if(e.y===s){let u=e.x<t.x?-1:1,p=e.y<t.y?1:-1;return`L ${i+o*u},${s}Q ${i},${s} ${i},${s+o*p}`}let l=e.x<t.x?1:-1,c=e.y<t.y?-1:1;return`L ${i},${s+o*c}Q ${i},${s} ${i+o*l},${s}`}function $o({sourceX:e,sourceY:n,sourcePosition:t=le.Bottom,targetX:r,targetY:o,targetPosition:i=le.Top,borderRadius:s=5,centerX:l,centerY:c,offset:u=20,stepPosition:p=.5}){let[m,f,h,y,g]=Ky({source:{x:e,y:n},sourcePosition:t,target:{x:r,y:o},targetPosition:i,center:{x:l,y:c},offset:u,stepPosition:p}),w=`M${m[0].x} ${m[0].y}`;for(let b=1;b<m.length-1;b++)w+=qy(m[b-1],m[b],m[b+1],s);return w+=`L${m[m.length-1].x} ${m[m.length-1].y}`,[w,f,h,y,g]}function Rd(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function ef(e){let{sourceNode:n,targetNode:t}=e;if(!Rd(n)||!Rd(t))return null;let r=n.internals.handleBounds||$d(n.handles),o=t.internals.handleBounds||$d(t.handles),i=Hd(r?.source??[],e.sourceHandle),s=Hd(e.connectionMode===kn.Strict?o?.target??[]:(o?.target??[]).concat(o?.source??[]),e.targetHandle);if(!i||!s)return e.onError?.("008",mt.error008(i?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let l=i?.position||le.Bottom,c=s?.position||le.Top,u=Sn(n,i,l),p=Sn(t,s,c);return{sourceX:u.x,sourceY:u.y,targetX:p.x,targetY:p.y,sourcePosition:l,targetPosition:c}}function $d(e){if(!e)return null;let n=[],t=[];for(let r of e)r.width=r.width??1,r.height=r.height??1,r.type==="source"?n.push(r):r.type==="target"&&t.push(r);return{source:n,target:t}}function Sn(e,n,t=le.Left,r=!1){let o=(n?.x??0)+e.internals.positionAbsolute.x,i=(n?.y??0)+e.internals.positionAbsolute.y,{width:s,height:l}=n??xt(e);if(r)return{x:o+s/2,y:i+l/2};switch(n?.position??t){case le.Top:return{x:o+s/2,y:i};case le.Right:return{x:o+s,y:i+l/2};case le.Bottom:return{x:o+s/2,y:i+l};case le.Left:return{x:o,y:i+l/2}}}function Hd(e,n){return e&&(n?e.find(t=>t.id===n):e[0])||null}function Ds(e,n){return e?typeof e=="string"?e:`${n?`${n}__`:""}${Object.keys(e).sort().map(r=>`${r}=${e[r]}`).join("&")}`:""}function tf(e,{id:n,defaultColor:t,defaultMarkerStart:r,defaultMarkerEnd:o}){let i=new Set;return e.reduce((s,l)=>([l.markerStart||r,l.markerEnd||o].forEach(c=>{if(c&&typeof c=="object"){let u=Ds(c,n);i.has(u)||(s.push({id:u,color:c.color||t,...c}),i.add(u))}}),s),[]).sort((s,l)=>s.id.localeCompare(l.id))}var nf=1e3,Uy=10,ec={nodeOrigin:[0,0],nodeExtent:Er,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},Yy={...ec,checkEquality:!0};function tc(e,n){let t={...e};for(let r in n)n[r]!==void 0&&(t[r]=n[r]);return t}function rf(e,n,t){let r=tc(ec,t);for(let o of e.values())if(o.parentId)rc(o,e,n,r);else{let i=Po(o,r.nodeOrigin),s=Yn(o.extent)?o.extent:r.nodeExtent,l=qn(i,s,xt(o));o.internals.positionAbsolute=l}}function Gy(e,n){if(!e.handles)return e.measured?n?.internals.handleBounds:void 0;let t=[],r=[];for(let o of e.handles){let i={id:o.id,width:o.width??1,height:o.height??1,nodeId:e.id,x:o.x,y:o.y,position:o.position,type:o.type};o.type==="source"?t.push(i):o.type==="target"&&r.push(i)}return{source:t,target:r}}function nc(e){return e==="manual"}function Ps(e,n,t,r={}){let o=tc(Yy,r),i={i:0},s=new Map(n),l=o?.elevateNodesOnSelect&&!nc(o.zIndexMode)?nf:0,c=e.length>0,u=!1;n.clear(),t.clear();for(let p of e){let m=s.get(p.id);if(o.checkEquality&&p===m?.internals.userNode)n.set(p.id,m);else{let f=Po(p,o.nodeOrigin),h=Yn(p.extent)?p.extent:o.nodeExtent,y=qn(f,h,xt(p));m={...o.defaults,...p,measured:{width:p.measured?.width,height:p.measured?.height},internals:{positionAbsolute:y,handleBounds:Gy(p,m),z:of(p,l,o.zIndexMode),userNode:p}},n.set(p.id,m)}(m.measured===void 0||m.measured.width===void 0||m.measured.height===void 0)&&!m.hidden&&(c=!1),p.parentId&&rc(m,n,t,r,i),u||(u=p.selected??!1)}return{nodesInitialized:c,hasSelectedNodes:u}}function Wy(e,n){if(!e.parentId)return;let t=n.get(e.parentId);t?t.set(e.id,e):n.set(e.parentId,new Map([[e.id,e]]))}function rc(e,n,t,r,o){let{elevateNodesOnSelect:i,nodeOrigin:s,nodeExtent:l,zIndexMode:c}=tc(ec,r),u=e.parentId,p=n.get(u);if(!p){console.warn(`Parent node ${u} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}Wy(e,t),o&&!p.parentId&&p.internals.rootParentIndex===void 0&&c==="auto"&&(p.internals.rootParentIndex=++o.i,p.internals.z=p.internals.z+o.i*Uy),o&&p.internals.rootParentIndex!==void 0&&(o.i=p.internals.rootParentIndex);let m=i&&!nc(c)?nf:0,{x:f,y:h,z:y}=Xy(e,p,s,l,m,c),{positionAbsolute:g}=e.internals,w=f!==g.x||h!==g.y;(w||y!==e.internals.z)&&n.set(e.id,{...e,internals:{...e.internals,positionAbsolute:w?{x:f,y:h}:g,z:y}})}function of(e,n,t){let r=yt(e.zIndex)?e.zIndex:0;return nc(t)?r:r+(e.selected?n:0)}function Xy(e,n,t,r,o,i){let{x:s,y:l}=n.internals.positionAbsolute,c=xt(e),u=Po(e,t),p=Yn(e.extent)?qn(u,e.extent,c):u,m=qn({x:s+p.x,y:l+p.y},r,c);e.extent==="parent"&&(m=Yd(m,c,n));let f=of(e,o,i),h=n.internals.z??0;return{x:m.x,y:m.y,z:h>=f?h+1:f}}function Ls(e,n,t,r=[0,0]){let o=[],i=new Map;for(let s of e){let l=n.get(s.parentId);if(!l)continue;let c=i.get(s.parentId)?.expandedRect??Cr(l),u=jl(c,s.rect);i.set(s.parentId,{expandedRect:u,parent:l})}return i.size>0&&i.forEach(({expandedRect:s,parent:l},c)=>{let u=l.internals.positionAbsolute,p=xt(l),m=l.origin??r,f=s.x<u.x?Math.round(Math.abs(u.x-s.x)):0,h=s.y<u.y?Math.round(Math.abs(u.y-s.y)):0,y=Math.max(p.width,Math.round(s.width)),g=Math.max(p.height,Math.round(s.height)),w=(y-p.width)*m[0],b=(g-p.height)*m[1];(f>0||h>0||w||b)&&(o.push({id:c,type:"position",position:{x:l.position.x-f+w,y:l.position.y-h+b}}),t.get(c)?.forEach(E=>{e.some(v=>v.id===E.id)||o.push({id:E.id,type:"position",position:{x:E.position.x+f,y:E.position.y+h}})})),(p.width<s.width||p.height<s.height||f||h)&&o.push({id:c,type:"dimensions",setAttributes:!0,dimensions:{width:y+(f?m[0]*f-w:0),height:g+(h?m[1]*h-b:0)}})}),o}function sf(e,n,t,r,o,i,s){let l=r?.querySelector(".xyflow__viewport"),c=!1;if(!l)return{changes:[],updatedInternals:c};let u=[],p=window.getComputedStyle(l),{m22:m}=new window.DOMMatrixReadOnly(p.transform),f=[];for(let h of e.values()){let y=n.get(h.id);if(!y)continue;if(y.hidden){n.set(y.id,{...y,internals:{...y.internals,handleBounds:void 0}}),c=!0;continue}let g=Ms(h.nodeElement),w=y.measured.width!==g.width||y.measured.height!==g.height;if(!!(g.width&&g.height&&(w||!y.internals.handleBounds||h.force))){let E=h.nodeElement.getBoundingClientRect(),v=Yn(y.extent)?y.extent:i,{positionAbsolute:k}=y.internals;if(y.parentId&&y.extent==="parent"){let C=n.get(y.parentId);C&&(k=Yd(k,g,C))}else v&&(k=qn(k,v,g));let N={...y,measured:g,internals:{...y.internals,positionAbsolute:k,handleBounds:{source:Id("source",h.nodeElement,E,m,y.id),target:Id("target",h.nodeElement,E,m,y.id)}}};n.set(y.id,N),y.parentId&&rc(N,n,t,{nodeOrigin:o,zIndexMode:s}),c=!0,w&&(u.push({id:y.id,type:"dimensions",dimensions:g}),y.expandParent&&y.parentId&&f.push({id:y.id,parentId:y.parentId,rect:Cr(N,o)}))}}if(f.length>0){let h=Ls(f,n,t,o);u.push(...h)}return{changes:u,updatedInternals:c}}async function af({delta:e,panZoom:n,transform:t,translateExtent:r,width:o,height:i}){if(!n||!e.x&&!e.y)return!1;let s=await n.setViewportConstrained({x:t[0]+e.x,y:t[1]+e.y,zoom:t[2]},[[0,0],[o,i]],r);return!!s&&(s.x!==t[0]||s.y!==t[1]||s.k!==t[2])}function Vd(e,n,t,r,o,i){let s=o,l=r.get(s)||new Map;r.set(s,l.set(t,n)),s=`${o}-${e}`;let c=r.get(s)||new Map;if(r.set(s,c.set(t,n)),i){s=`${o}-${e}-${i}`;let u=r.get(s)||new Map;r.set(s,u.set(t,n))}}function oc(e,n,t){e.clear(),n.clear();for(let r of t){let{source:o,target:i,sourceHandle:s=null,targetHandle:l=null}=r,c={edgeId:r.id,source:o,target:i,sourceHandle:s,targetHandle:l},u=`${o}-${s}--${i}-${l}`,p=`${i}-${l}--${o}-${s}`;Vd("source",c,p,e,o,s),Vd("target",c,u,e,i,l),n.set(r.id,r)}}function lf(e,n){if(!e.parentId)return!1;let t=n.get(e.parentId);return t?t.selected?!0:lf(t,n):!1}function zd(e,n,t){let r=e;do{if(r?.matches?.(n))return!0;if(r===t)return!1;r=r?.parentElement}while(r);return!1}function Jy(e,n,t,r,o){let i=new Map;for(let[s,l]of e)if((o?l.id===r:l.selected||l.id===r)&&(o||!l.parentId||!lf(l,e))&&(l.draggable||n&&typeof l.draggable>"u")){let u=e.get(s);u&&i.set(s,{id:s,position:u.position||{x:0,y:0},distance:{x:t.x-u.internals.positionAbsolute.x,y:t.y-u.internals.positionAbsolute.y},extent:u.extent,parentId:u.parentId,origin:u.origin,expandParent:u.expandParent,internals:{positionAbsolute:u.internals.positionAbsolute||{x:0,y:0}},measured:{width:u.measured.width??0,height:u.measured.height??0}})}return i}function Il({nodeId:e,dragItems:n,nodeLookup:t,dragging:r=!0}){let o=[];for(let[s,l]of n){let c=t.get(s)?.internals.userNode;c&&o.push({...c,position:l.position,dragging:r})}if(!e)return[o[0],o];let i=t.get(e)?.internals.userNode;return[i?{...i,position:n.get(e)?.position||i.position,dragging:r}:o[0],o]}function Zy({dragItems:e,snapGrid:n,x:t,y:r}){let o=e.values().next().value;if(!o)return null;let i={x:t-o.distance.x,y:r-o.distance.y},s=Tr(i,n);return{x:s.x-i.x,y:s.y-i.y}}function cf({onNodeMouseDown:e,getStoreItems:n,onDragStart:t,onDrag:r,onDragStop:o}){let i={x:null,y:null},s=0,l=new Map,c=!1,u={x:0,y:0},p=null,m=!1,f=null,h=!1,y=!1,g=null;function w({noDragClassName:E,handleSelector:v,domNode:k,isSelectable:N,nodeId:C,nodeClickDistance:A=0}){f=tt(k);function M({x:G,y:U}){let{nodeLookup:_,nodeExtent:D,snapGrid:L,snapToGrid:H,nodeOrigin:j,onNodeDrag:K,onSelectionDrag:Z,onError:J,updateNodePositions:re}=n();i={x:G,y:U};let he=!1,ie=l.size>1,pe=ie&&D?Ll(_r(l)):null,we=ie&&H?Zy({dragItems:l,snapGrid:L,x:G,y:U}):null;for(let[ue,Y]of l){if(!_.has(ue))continue;let te={x:G-Y.distance.x,y:U-Y.distance.y};H&&(te=we?{x:Math.round(te.x+we.x),y:Math.round(te.y+we.y)}:Tr(te,L));let de=null;if(ie&&D&&!Y.extent&&pe){let{positionAbsolute:ae}=Y.internals,be=ae.x-pe.x+D[0][0],xe=ae.x+Y.measured.width-pe.x2+D[1][0],Se=ae.y-pe.y+D[0][1],Pe=ae.y+Y.measured.height-pe.y2+D[1][1];de=[[be,Se],[xe,Pe]]}let{position:ge,positionAbsolute:se}=Fl({nodeId:ue,nextPosition:te,nodeLookup:_,nodeExtent:de||D,nodeOrigin:j,onError:J});he=he||Y.position.x!==ge.x||Y.position.y!==ge.y,Y.position=ge,Y.internals.positionAbsolute=se}if(y=y||he,!!he&&(re(l,!0),g&&(r||K||!C&&Z))){let[ue,Y]=Il({nodeId:C,dragItems:l,nodeLookup:_});r?.(g,l,ue,Y),K?.(g,ue,Y),C||Z?.(g,Y)}}async function R(){if(!p)return;let{transform:G,panBy:U,autoPanSpeed:_,autoPanOnNodeDrag:D}=n();if(!D){c=!1,cancelAnimationFrame(s);return}let[L,H]=_s(u,p,_);(L!==0||H!==0)&&(i.x=(i.x??0)-L/G[2],i.y=(i.y??0)-H/G[2],await U({x:L,y:H})&&M(i)),s=requestAnimationFrame(R)}function X(G){let{nodeLookup:U,multiSelectionActive:_,nodesDraggable:D,transform:L,snapGrid:H,snapToGrid:j,selectNodesOnDrag:K,onNodeDragStart:Z,onSelectionDragStart:J,unselectNodesAndEdges:re}=n();m=!0;let he=!!C&&!_&&!U.get(C)?.selected;(!K||!N)&&!_&&C&&(U.get(C)?.selected||re()),N&&K&&C&&e?.(C);let ie=Do(G.sourceEvent,{transform:L,snapGrid:H,snapToGrid:j,containerBounds:p});if(i=ie,l=Jy(U,D,ie,C,he),l.size>0&&(t||Z||!C&&J)){let[pe,we]=Il({nodeId:C,dragItems:l,nodeLookup:U});t?.(G.sourceEvent,l,pe,we),Z?.(G.sourceEvent,pe,we),C||J?.(G.sourceEvent,we)}}let F=ol().clickDistance(A).on("start",G=>{let{domNode:U,nodeDragThreshold:_,transform:D,snapGrid:L,snapToGrid:H}=n();p=U?.getBoundingClientRect()||null,h=!1,y=!1,g=G.sourceEvent,_===0&&X(G),i=Do(G.sourceEvent,{transform:D,snapGrid:L,snapToGrid:H,containerBounds:p}),u=vt(G.sourceEvent,p)}).on("drag",G=>{let{autoPanOnNodeDrag:U,transform:_,snapGrid:D,snapToGrid:L,nodeDragThreshold:H,nodeLookup:j}=n(),K=Do(G.sourceEvent,{transform:_,snapGrid:D,snapToGrid:L,containerBounds:p});if(g=G.sourceEvent,(G.sourceEvent.type==="touchmove"&&G.sourceEvent.touches.length>1||C&&!j.has(C))&&(h=!0),!h){if(!c&&U&&m&&(c=!0,R()),!m){let Z=vt(G.sourceEvent,p),J=Z.x-u.x,re=Z.y-u.y;Math.sqrt(J*J+re*re)>H&&X(G)}(i.x!==K.xSnapped||i.y!==K.ySnapped)&&l&&m&&(u=vt(G.sourceEvent,p),M(K))}}).on("end",G=>{if(!m||h){h&&l.size>0&&n().updateNodePositions(l,!1);return}if(c=!1,m=!1,cancelAnimationFrame(s),l.size>0){let{nodeLookup:U,updateNodePositions:_,onNodeDragStop:D,onSelectionDragStop:L}=n();if(y&&(_(l,!1),y=!1),o||D||!C&&L){let[H,j]=Il({nodeId:C,dragItems:l,nodeLookup:U,dragging:!1});o?.(G.sourceEvent,l,H,j),D?.(G.sourceEvent,H,j),C||L?.(G.sourceEvent,j)}}}).filter(G=>{let U=G.target;return!G.button&&(!E||!zd(U,`.${E}`,k))&&(!v||zd(U,v,k))});f.call(F)}function b(){f?.on(".drag",null)}return{update:w,destroy:b}}function Qy(e,n,t){let r=[],o={x:e.x-t,y:e.y-t,width:t*2,height:t*2};for(let i of n.values())Lo(o,Cr(i))>0&&r.push(i);return r}var e0=250;function t0(e,n,t,r){let o=[],i=1/0,s=Qy(e,t,n+e0);for(let l of s){let c=[...l.internals.handleBounds?.source??[],...l.internals.handleBounds?.target??[]];for(let u of c){if(r.nodeId===u.nodeId&&r.type===u.type&&r.id===u.id)continue;let{x:p,y:m}=Sn(l,u,u.position,!0),f=Math.sqrt(Math.pow(p-e.x,2)+Math.pow(m-e.y,2));f>n||(f<i?(o=[{...u,x:p,y:m}],i=f):f===i&&o.push({...u,x:p,y:m}))}}if(!o.length)return null;if(o.length>1){let l=r.type==="source"?"target":"source";return o.find(c=>c.type===l)??o[0]}return o[0]}function uf(e,n,t,r,o,i=!1){let s=r.get(e);if(!s)return null;let l=o==="strict"?s.internals.handleBounds?.[n]:[...s.internals.handleBounds?.source??[],...s.internals.handleBounds?.target??[]],c=(t?l?.find(u=>u.id===t):l?.[0])??null;return c&&i?{...c,...Sn(s,c,c.position,!0)}:c}function df(e,n){return e||(n?.classList.contains("target")?"target":n?.classList.contains("source")?"source":null)}function n0(e,n){let t=null;return n?t=!0:e&&!n&&(t=!1),t}var ff=()=>!0;function r0(e,{connectionMode:n,connectionRadius:t,handleId:r,nodeId:o,edgeUpdaterType:i,isTarget:s,domNode:l,nodeLookup:c,lib:u,autoPanOnConnect:p,flowId:m,panBy:f,cancelConnection:h,onConnectStart:y,onConnect:g,onConnectEnd:w,isValidConnection:b=ff,onReconnectEnd:E,updateConnection:v,getTransform:k,getFromHandle:N,autoPanSpeed:C,dragThreshold:A=1,handleDomNode:M}){let R=Xl(e.target),X=0,F,{x:G,y:U}=vt(e),_=df(i,M),D=l?.getBoundingClientRect(),L=!1;if(!D||!_)return;let H=uf(o,_,r,c,n);if(!H)return;let j=vt(e,D),K=!1,Z=null,J=!1,re=null;function he(){if(!p||!D)return;let[ge,se]=_s(j,D,C);f({x:ge,y:se}),X=requestAnimationFrame(he)}let ie={...H,nodeId:o,type:_,position:H.position},pe=c.get(o),ue={inProgress:!0,isValid:null,from:Sn(pe,ie,le.Left,!0),fromHandle:ie,fromPosition:ie.position,fromNode:pe,to:j,toHandle:null,toPosition:Ad[ie.position],toNode:null,pointer:j};function Y(){L=!0,v(ue),y?.(e,{nodeId:o,handleId:r,handleType:_})}A===0&&Y();function te(ge){if(!L){let{x:Pe,y:ct}=vt(ge),ut=Pe-G,ht=ct-U;if(!(ut*ut+ht*ht>A*A))return;Y()}if(!N()||!ie){de(ge);return}let se=k();j=vt(ge,D),F=t0(Mr(j,se,!1,[1,1]),t,c,ie),K||(he(),K=!0);let ae=pf(ge,{handle:F,connectionMode:n,fromNodeId:o,fromHandleId:r,fromType:s?"target":"source",isValidConnection:b,doc:R,lib:u,flowId:m,nodeLookup:c});re=ae.handleDomNode,Z=ae.connection,J=n0(!!F,ae.isValid);let be=c.get(o),xe=be?Sn(be,ie,le.Left,!0):ue.from,Se={...ue,from:xe,isValid:J,to:ae.toHandle&&J?Un({x:ae.toHandle.x,y:ae.toHandle.y},se):j,toHandle:ae.toHandle,toPosition:J&&ae.toHandle?ae.toHandle.position:Ad[ie.position],toNode:ae.toHandle?c.get(ae.toHandle.nodeId):null,pointer:j};v(Se),ue=Se}function de(ge){if(!("touches"in ge&&ge.touches.length>0)){if(L){(F||re)&&Z&&J&&g?.(Z);let{inProgress:se,...ae}=ue,be={...ae,toPosition:ue.toHandle?ue.toPosition:null};w?.(ge,be),i&&E?.(ge,be)}h(),cancelAnimationFrame(X),K=!1,J=!1,Z=null,re=null,R.removeEventListener("mousemove",te),R.removeEventListener("mouseup",de),R.removeEventListener("touchmove",te),R.removeEventListener("touchend",de)}}R.addEventListener("mousemove",te),R.addEventListener("mouseup",de),R.addEventListener("touchmove",te),R.addEventListener("touchend",de)}function pf(e,{handle:n,connectionMode:t,fromNodeId:r,fromHandleId:o,fromType:i,doc:s,lib:l,flowId:c,isValidConnection:u=ff,nodeLookup:p}){let m=i==="target",f=n?s.querySelector(`.${l}-flow__handle[data-id="${c}-${n?.nodeId}-${n?.id}-${n?.type}"]`):null,{x:h,y}=vt(e),g=s.elementFromPoint(h,y),w=g?.classList.contains(`${l}-flow__handle`)?g:f,b={handleDomNode:w,isValid:!1,connection:null,toHandle:null};if(w){let E=df(void 0,w),v=w.getAttribute("data-nodeid"),k=w.getAttribute("data-handleid"),N=w.classList.contains("connectable"),C=w.classList.contains("connectableend");if(!v||!E)return b;let A={source:m?v:r,sourceHandle:m?k:o,target:m?r:v,targetHandle:m?o:k};b.connection=A;let R=N&&C&&(t===kn.Strict?m&&E==="source"||!m&&E==="target":v!==r||k!==o);b.isValid=R&&u(A),b.toHandle=uf(v,E,k,p,t,!0)}return b}var Rs={onPointerDown:r0,isValid:pf};function mf({domNode:e,panZoom:n,getTransform:t,getViewScale:r}){let o=tt(e);function i({translateExtent:l,width:c,height:u,zoomStep:p=1,pannable:m=!0,zoomable:f=!0,inversePan:h=!1}){let y=v=>{if(v.sourceEvent.type!=="wheel"||!n)return;let k=t(),N=v.sourceEvent.ctrlKey&&Ar()?10:1,C=-v.sourceEvent.deltaY*(v.sourceEvent.deltaMode===1?.05:v.sourceEvent.deltaMode?1:.002)*p,A=k[2]*Math.pow(2,C*N);n.scaleTo(A)},g=[0,0],w=v=>{(v.sourceEvent.type==="mousedown"||v.sourceEvent.type==="touchstart")&&(g=[v.sourceEvent.clientX??v.sourceEvent.touches[0].clientX,v.sourceEvent.clientY??v.sourceEvent.touches[0].clientY])},b=v=>{let k=t();if(v.sourceEvent.type!=="mousemove"&&v.sourceEvent.type!=="touchmove"||!n)return;let N=[v.sourceEvent.clientX??v.sourceEvent.touches[0].clientX,v.sourceEvent.clientY??v.sourceEvent.touches[0].clientY],C=[N[0]-g[0],N[1]-g[1]];g=N;let A=r()*Math.max(k[2],Math.log(k[2]))*(h?-1:1),M={x:k[0]-C[0]*A,y:k[1]-C[1]*A},R=[[0,0],[c,u]];n.setViewportConstrained({x:M.x,y:M.y,zoom:k[2]},R,l)},E=Ol().on("start",w).on("zoom",m?b:null).on("zoom.wheel",f?y:null);o.call(E,{})}function s(){o.on("zoom",null)}return{update:i,destroy:s,pointer:at}}var $s=e=>({x:e.x,y:e.y,zoom:e.k}),Dl=({x:e,y:n,zoom:t})=>Io.translate(e,n).scale(t),xn=(e,n)=>e.target.closest(`.${n}`),hf=(e,n)=>n===2&&Array.isArray(e)&&e.includes(2),o0=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,Pl=(e,n=0,t=o0,r=()=>{})=>{let o=typeof n=="number"&&n>0;return o||r(),o?e.transition().duration(n).ease(t).on("end",r):e},gf=e=>{let n=e.ctrlKey&&Ar()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*n};function i0({zoomPanValues:e,noWheelClassName:n,d3Selection:t,d3Zoom:r,panOnScrollMode:o,panOnScrollSpeed:i,zoomOnPinch:s,onPanZoomStart:l,onPanZoom:c,onPanZoomEnd:u}){return p=>{if(xn(p,n))return p.ctrlKey&&p.preventDefault(),!1;p.preventDefault(),p.stopImmediatePropagation();let m=t.property("__zoom").k||1;if(p.ctrlKey&&s){let w=at(p),b=gf(p),E=m*Math.pow(2,b);r.scaleTo(t,E,w,p);return}let f=p.deltaMode===1?20:1,h=o===un.Vertical?0:p.deltaX*f,y=o===un.Horizontal?0:p.deltaY*f;!Ar()&&p.shiftKey&&o!==un.Vertical&&(h=p.deltaY*f,y=0),r.translateBy(t,-(h/m)*i,-(y/m)*i,{internal:!0});let g=$s(t.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?c?.(p,g):(e.isPanScrolling=!0,l?.(p,g)),e.panScrollTimeout=setTimeout(()=>{u?.(p,g),e.isPanScrolling=!1},150)}}function s0({noWheelClassName:e,preventScrolling:n,d3ZoomHandler:t}){return function(r,o){let i=r.type==="wheel",s=!n&&i&&!r.ctrlKey,l=xn(r,e);if(r.ctrlKey&&i&&l&&r.preventDefault(),s||l)return null;r.preventDefault(),t.call(this,r,o)}}function a0({zoomPanValues:e,onDraggingChange:n,onPanZoomStart:t}){return r=>{if(r.sourceEvent?.internal)return;let o=$s(r.transform);e.mouseButton=r.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=o,r.sourceEvent?.type==="mousedown"&&n(!0),t&&t?.(r.sourceEvent,o)}}function l0({zoomPanValues:e,panOnDrag:n,onPaneContextMenu:t,onTransformChange:r,onPanZoom:o}){return i=>{e.usedRightMouseButton=!!(t&&hf(n,e.mouseButton??0)),i.sourceEvent?.sync||r([i.transform.x,i.transform.y,i.transform.k]),o&&!i.sourceEvent?.internal&&o?.(i.sourceEvent,$s(i.transform))}}function c0({zoomPanValues:e,panOnDrag:n,panOnScroll:t,onDraggingChange:r,onPanZoomEnd:o,onPaneContextMenu:i}){return s=>{if(!s.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,i&&hf(n,e.mouseButton??0)&&!e.usedRightMouseButton&&s.sourceEvent&&i(s.sourceEvent),e.usedRightMouseButton=!1,r(!1),o)){let l=$s(s.transform);e.prevViewport=l,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{o?.(s.sourceEvent,l)},t?150:0)}}}function u0({panActivationKeyPressed:e,zoomActivationKeyPressed:n,zoomOnScroll:t,zoomOnPinch:r,panOnDrag:o,panOnScroll:i,zoomOnDoubleClick:s,userSelectionActive:l,noWheelClassName:c,noPanClassName:u,lib:p,connectionInProgress:m}){return f=>{let h=n||t,y=r&&f.ctrlKey,g=f.type==="wheel";if(f.button===1&&f.type==="mousedown"&&(xn(f,`${p}-flow__node`)||xn(f,`${p}-flow__edge`)||xn(f,`${p}-flow__selection`)||xn(f,`${p}-flow__nodesselection`)))return!0;if(!o&&!h&&!i&&!s&&!r||l||m&&!g||xn(f,c)&&g||xn(f,u)&&(!g||i&&g&&!n)||!r&&f.ctrlKey&&g)return!1;if(!r&&f.type==="touchstart"&&f.touches?.length>1)return f.preventDefault(),!1;if(!h&&!i&&!y&&g||!o&&(f.type==="mousedown"||f.type==="touchstart")||Array.isArray(o)&&!o.includes(f.button)&&f.type==="mousedown")return!1;let w=Array.isArray(o)&&o.includes(f.button)||!f.button||f.button<=1;return(!f.ctrlKey||g||e)&&w}}function wf({domNode:e,minZoom:n,maxZoom:t,translateExtent:r,viewport:o,onPanZoom:i,onPanZoomStart:s,onPanZoomEnd:l,onDraggingChange:c}){let u={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},p=e.getBoundingClientRect(),m=[[0,0],[p.width,p.height]],f=typeof ResizeObserver<"u"?new ResizeObserver(U=>{let _=U[0];_?.contentRect&&(m=[[0,0],[_.contentRect.width,_.contentRect.height]])}):null;f?.observe(e);let h=Ol().extent(()=>m).scaleExtent([n,t]).translateExtent(r),y=tt(e).call(h);k({x:o.x,y:o.y,zoom:Nr(o.zoom,n,t)},[[0,0],[p.width,p.height]],r);let g=y.on("wheel.zoom"),w=y.on("dblclick.zoom");h.wheelDelta(gf);async function b(U,_){return y?new Promise(D=>{h?.interpolate(_?.interpolate==="linear"?br:yr).transform(Pl(y,_?.duration,_?.ease,()=>D(!0)),U)}):!1}function E({noWheelClassName:U,noPanClassName:_,onPaneContextMenu:D,userSelectionActive:L,panOnScroll:H,panOnDrag:j,panOnScrollMode:K,panOnScrollSpeed:Z,preventScrolling:J,zoomOnPinch:re,zoomOnScroll:he,zoomOnDoubleClick:ie,panActivationKeyPressed:pe=!1,zoomActivationKeyPressed:we,lib:ue,onTransformChange:Y,connectionInProgress:te,paneClickDistance:de,selectionOnDrag:ge}){L&&!u.isZoomingOrPanning&&h.on("zoom",null);let se=H&&!we&&!L;h.clickDistance(ge?1/0:!yt(de)||de<0?0:de);let ae=se?i0({zoomPanValues:u,noWheelClassName:U,d3Selection:y,d3Zoom:h,panOnScrollMode:K,panOnScrollSpeed:Z,zoomOnPinch:re,onPanZoomStart:s,onPanZoom:i,onPanZoomEnd:l}):s0({noWheelClassName:U,preventScrolling:J,d3ZoomHandler:g});y.on("wheel.zoom",ae,{passive:!1});let be=a0({zoomPanValues:u,onDraggingChange:c,onPanZoomStart:s});h.on("start",be);let xe=l0({zoomPanValues:u,panOnDrag:j,onPaneContextMenu:!!D,onPanZoom:i,onTransformChange:Y});h.on("zoom",xe);let Se=c0({zoomPanValues:u,panOnDrag:j,panOnScroll:H,onPaneContextMenu:D,onPanZoomEnd:l,onDraggingChange:c});h.on("end",Se);let Pe=u0({panActivationKeyPressed:pe,zoomActivationKeyPressed:we,panOnDrag:j,zoomOnScroll:he,panOnScroll:H,zoomOnDoubleClick:ie,zoomOnPinch:re,userSelectionActive:L,noPanClassName:_,noWheelClassName:U,lib:ue,connectionInProgress:te});h.filter(Pe),ie?y.on("dblclick.zoom",w):y.on("dblclick.zoom",null)}function v(){h.on("zoom",null),f?.disconnect()}async function k(U,_,D){let L=Dl(U),H=h?.constrain()(L,_,D);return H&&await b(H),H}async function N(U,_){let D=Dl(U);return await b(D,_),D}function C(U){if(y){let _=Dl(U),D=y.property("__zoom");(D.k!==U.zoom||D.x!==U.x||D.y!==U.y)&&h?.transform(y,_,null,{sync:!0})}}function A(){let U=y?Al(y.node()):{x:0,y:0,k:1};return{x:U.x,y:U.y,zoom:U.k}}async function M(U,_){return y?new Promise(D=>{h?.interpolate(_?.interpolate==="linear"?br:yr).scaleTo(Pl(y,_?.duration,_?.ease,()=>D(!0)),U)}):!1}async function R(U,_){return y?new Promise(D=>{h?.interpolate(_?.interpolate==="linear"?br:yr).scaleBy(Pl(y,_?.duration,_?.ease,()=>D(!0)),U)}):!1}function X(U){h?.scaleExtent(U)}function F(U){h?.translateExtent(U)}function G(U){let _=!yt(U)||U<0?0:U;h?.clickDistance(_)}return{update:E,destroy:v,setViewport:N,setViewportConstrained:k,getViewport:A,scaleTo:M,scaleBy:R,setScaleExtent:X,setTranslateExtent:F,syncViewport:C,setClickDistance:G}}var Nn;(function(e){e.Line="line",e.Handle="handle"})(Nn||(Nn={}));function d0({width:e,prevWidth:n,height:t,prevHeight:r,affectsX:o,affectsY:i}){let s=e-n,l=t-r,c=[s>0?1:s<0?-1:0,l>0?1:l<0?-1:0];return s&&o&&(c[0]=c[0]*-1),l&&i&&(c[1]=c[1]*-1),c}function Bd(e){let n=e.includes("right")||e.includes("left"),t=e.includes("bottom")||e.includes("top"),r=e.includes("left"),o=e.includes("top");return{isHorizontal:n,isVertical:t,affectsX:r,affectsY:o}}function yn(e,n){return Math.max(0,n-e)}function vn(e,n){return Math.max(0,e-n)}function Ss(e,n,t){return Math.max(0,n-e,e-t)}function Fd(e,n){return e?!n:n}function f0(e,n,t,r,o,i,s,l){let{affectsX:c,affectsY:u}=n,{isHorizontal:p,isVertical:m}=n,f=p&&m,{xSnapped:h,ySnapped:y}=t,{minWidth:g,maxWidth:w,minHeight:b,maxHeight:E}=r,{x:v,y:k,width:N,height:C,aspectRatio:A}=e,M=Math.floor(p?h-e.pointerX:0),R=Math.floor(m?y-e.pointerY:0),X=N+(c?-M:M),F=C+(u?-R:R),G=-i[0]*N,U=-i[1]*C,_=Ss(X,g,w),D=Ss(F,b,E);if(s){let j=0,K=0;c&&M<0?j=yn(v+M+G,s[0][0]):!c&&M>0&&(j=vn(v+X+G,s[1][0])),u&&R<0?K=yn(k+R+U,s[0][1]):!u&&R>0&&(K=vn(k+F+U,s[1][1])),_=Math.max(_,j),D=Math.max(D,K)}if(l){let j=0,K=0;c&&M>0?j=vn(v+M,l[0][0]):!c&&M<0&&(j=yn(v+X,l[1][0])),u&&R>0?K=vn(k+R,l[0][1]):!u&&R<0&&(K=yn(k+F,l[1][1])),_=Math.max(_,j),D=Math.max(D,K)}if(o){if(p){let j=Ss(X/A,b,E)*A;if(_=Math.max(_,j),s){let K=0;!c&&!u||c&&!u&&f?K=vn(k+U+X/A,s[1][1])*A:K=yn(k+U+(c?M:-M)/A,s[0][1])*A,_=Math.max(_,K)}if(l){let K=0;!c&&!u||c&&!u&&f?K=yn(k+X/A,l[1][1])*A:K=vn(k+(c?M:-M)/A,l[0][1])*A,_=Math.max(_,K)}}if(m){let j=Ss(F*A,g,w)/A;if(D=Math.max(D,j),s){let K=0;!c&&!u||u&&!c&&f?K=vn(v+F*A+G,s[1][0])/A:K=yn(v+(u?R:-R)*A+G,s[0][0])/A,D=Math.max(D,K)}if(l){let K=0;!c&&!u||u&&!c&&f?K=yn(v+F*A,l[1][0])/A:K=vn(v+(u?R:-R)*A,l[0][0])/A,D=Math.max(D,K)}}}R=R+(R<0?D:-D),M=M+(M<0?_:-_),o&&(f?X>F*A?R=(Fd(c,u)?-M:M)/A:M=(Fd(c,u)?-R:R)*A:p?(R=M/A,u=c):(M=R*A,c=u));let L=c?v+M:v,H=u?k+R:k;return{width:N+(c?-M:M),height:C+(u?-R:R),x:i[0]*M*(c?-1:1)+L,y:i[1]*R*(u?-1:1)+H}}var bf={width:0,height:0,x:0,y:0},p0={...bf,pointerX:0,pointerY:0,aspectRatio:1};function m0(e,n,t){let r=n.position.x+e.position.x,o=n.position.y+e.position.y,i=e.measured.width??0,s=e.measured.height??0,l=t[0]*i,c=t[1]*s;return[[r-l,o-c],[r+i-l,o+s-c]]}function yf({domNode:e,nodeId:n,getStoreItems:t,onChange:r,onEnd:o}){let i=tt(e),s={controlDirection:Bd("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function l({controlPosition:u,boundaries:p,keepAspectRatio:m,resizeDirection:f,onResizeStart:h,onResize:y,onResizeEnd:g,shouldResize:w}){let b={...bf},E={...p0};s={boundaries:p,resizeDirection:f,keepAspectRatio:m,controlDirection:Bd(u)};let v,k=null,N=[],C,A,M,R=ol().on("start",X=>{let{nodeLookup:F,transform:G,snapGrid:U,snapToGrid:_,nodeOrigin:D,paneDomNode:L}=t();if(v=F.get(n),!v)return;k=L?.getBoundingClientRect()??null;let{xSnapped:H,ySnapped:j}=Do(X.sourceEvent,{transform:G,snapGrid:U,snapToGrid:_,containerBounds:k});b={width:v.measured.width??0,height:v.measured.height??0,x:v.position.x??0,y:v.position.y??0},E={...b,pointerX:H,pointerY:j,aspectRatio:b.width/b.height},C=void 0,A=Yn(v.extent)?v.extent:void 0,v.parentId&&(v.extent==="parent"||v.expandParent)&&(C=F.get(v.parentId)),C&&v.extent==="parent"&&(A=[[0,0],[C.measured.width,C.measured.height]]),N=[],M=void 0;for(let[K,Z]of F)if(Z.parentId===n&&(N.push({id:K,position:{...Z.position},extent:Z.extent}),Z.extent==="parent"||Z.expandParent)){let J=m0(Z,v,Z.origin??D);M?M=[[Math.min(J[0][0],M[0][0]),Math.min(J[0][1],M[0][1])],[Math.max(J[1][0],M[1][0]),Math.max(J[1][1],M[1][1])]]:M=J}h?.(X,{...b})}).on("drag",X=>{let{transform:F,snapGrid:G,snapToGrid:U,nodeOrigin:_}=t(),D=Do(X.sourceEvent,{transform:F,snapGrid:G,snapToGrid:U,containerBounds:k}),L=[];if(!v)return;let{x:H,y:j,width:K,height:Z}=b,J={},re=v.origin??_,{width:he,height:ie,x:pe,y:we}=f0(E,s.controlDirection,D,s.boundaries,s.keepAspectRatio,re,A,M),ue=he!==K,Y=ie!==Z,te=pe!==H&&ue,de=we!==j&&Y;if(!te&&!de&&!ue&&!Y)return;let ge={prevValues:{...b},startX:E.x,startY:E.y,childNodes:N.map(xe=>({...xe,position:{...xe.position}}))};if((te||de||re[0]===1||re[1]===1)&&(J.x=te?pe:b.x,J.y=de?we:b.y,b.x=J.x,b.y=J.y,N.length>0)){let xe=pe-H,Se=we-j;for(let Pe of N)Pe.position={x:Pe.position.x-xe+re[0]*(he-K),y:Pe.position.y-Se+re[1]*(ie-Z)},L.push(Pe)}if((ue||Y)&&(J.width=ue&&(!s.resizeDirection||s.resizeDirection==="horizontal")?he:b.width,J.height=Y&&(!s.resizeDirection||s.resizeDirection==="vertical")?ie:b.height,b.width=J.width,b.height=J.height),C&&v.expandParent){let xe=re[0]*(J.width??0);J.x&&J.x<xe&&(b.x=xe,E.x=E.x-(J.x-xe));let Se=re[1]*(J.height??0);J.y&&J.y<Se&&(b.y=Se,E.y=E.y-(J.y-Se))}let se=d0({width:b.width,prevWidth:K,height:b.height,prevHeight:Z,affectsX:s.controlDirection.affectsX,affectsY:s.controlDirection.affectsY}),ae={...b,direction:se};if(w?.(X,ae)===!1){b=ge.prevValues,E.x=ge.startX,E.y=ge.startY,N.forEach((xe,Se)=>{xe.position=ge.childNodes[Se].position});return}y?.(X,ae),r(J,L)}).on("end",X=>{g?.(X,{...b}),o?.({...b})});i.call(R)}function c(){i.on(".drag",null)}return{update:l,destroy:c}}var If=wa(require("react"),1),Df=wa(Cf(),1);var Mf={},Tf=e=>{let n,t=new Set,r=(p,m)=>{let f=typeof p=="function"?p(n):p;if(!Object.is(f,n)){let h=n;n=m??(typeof f!="object"||f===null)?f:Object.assign({},n,f),t.forEach(y=>y(n,h))}},o=()=>n,c={setState:r,getState:o,getInitialState:()=>u,subscribe:p=>(t.add(p),()=>t.delete(p)),destroy:()=>{(Mf.env?Mf.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),t.clear()}},u=n=e(r,o,c);return c},Af=e=>e?Tf(e):Tf;var{useDebugValue:I0}=If.default,{useSyncExternalStoreWithSelector:D0}=Df.default,P0=e=>e;function sc(e,n=P0,t){let r=D0(e.subscribe,e.getState,e.getServerState||e.getInitialState,n,t);return I0(r),r}var Of=(e,n)=>{let t=Af(e),r=(o,i=n)=>sc(t,o,i);return Object.assign(r,t),r},Pf=(e,n)=>e?Of(e,n):Of;function $e(e,n){if(Object.is(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;if(e instanceof Map&&n instanceof Map){if(e.size!==n.size)return!1;for(let[r,o]of e)if(!Object.is(o,n.get(r)))return!1;return!0}if(e instanceof Set&&n instanceof Set){if(e.size!==n.size)return!1;for(let r of e)if(!n.has(r))return!1;return!0}let t=Object.keys(e);if(t.length!==Object.keys(n).length)return!1;for(let r of t)if(!Object.prototype.hasOwnProperty.call(n,r)||!Object.is(e[r],n[r]))return!1;return!0}var L0=require("react-dom"),Fs=(0,z.createContext)(null),R0=Fs.Provider,ap=mt.error001("react");function Ae(e,n){let t=(0,z.useContext)(Fs);if(t===null)throw new Error(ap);return sc(t,e,n)}function De(){let e=(0,z.useContext)(Fs);if(e===null)throw new Error(ap);return(0,z.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var Lf={display:"none"},$0={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},lp="react-flow__node-desc",cp="react-flow__edge-desc",H0="react-flow__aria-live",V0=e=>e.ariaLiveMessage,z0=e=>e.ariaLabelConfig;function B0({rfId:e}){let n=Ae(V0);return(0,B.jsx)("div",{id:`${H0}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:$0,children:n})}function F0({rfId:e,disableKeyboardA11y:n}){let t=Ae(z0);return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)("div",{id:`${lp}-${e}`,style:Lf,children:n?t["node.a11yDescription.default"]:t["node.a11yDescription.keyboardDisabled"]}),(0,B.jsx)("div",{id:`${cp}-${e}`,style:Lf,children:t["edge.a11yDescription.default"]}),!n&&(0,B.jsx)(B0,{rfId:e})]})}var js=(0,z.forwardRef)(({position:e="top-left",children:n,className:t,style:r,...o},i)=>{let s=`${e}`.split("-");return(0,B.jsx)("div",{className:Be(["react-flow__panel",t,...s]),style:r,ref:i,...o,children:n})});js.displayName="Panel";var Rf="https://reactflow.dev?utm_source=attribution";function j0({proOptions:e,position:n="bottom-right"}){return(0,z.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,B.jsx)(js,{position:n,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${Rf}`,children:(0,B.jsx)("a",{href:Rf,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var K0=e=>{let n=[],t=[];for(let[,r]of e.nodeLookup)r.selected&&n.push(r.internals.userNode);for(let[,r]of e.edgeLookup)r.selected&&t.push(r);return{selectedNodes:n,selectedEdges:t}},Vs=e=>e.id;function q0(e,n){return $e(e.selectedNodes.map(Vs),n.selectedNodes.map(Vs))&&$e(e.selectedEdges.map(Vs),n.selectedEdges.map(Vs))}function U0({onSelectionChange:e}){let n=De(),{selectedNodes:t,selectedEdges:r}=Ae(K0,q0);return(0,z.useEffect)(()=>{let o={nodes:t,edges:r};e?.(o),n.getState().onSelectionChangeHandlers.forEach(i=>i(o))},[t,r,e]),null}var Y0=e=>!!e.onSelectionChangeHandlers;function G0({onSelectionChange:e}){let n=Ae(Y0);return e||n?(0,B.jsx)(U0,{onSelectionChange:e}):null}var up=[0,0],W0={x:0,y:0,zoom:1},X0=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],$f=[...X0,"rfId"],J0=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),Hf={translateExtent:Er,nodeOrigin:up,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function Z0(e){let{setNodes:n,setEdges:t,setMinZoom:r,setMaxZoom:o,setTranslateExtent:i,setNodeExtent:s,reset:l,setDefaultNodesAndEdges:c}=Ae(J0,$e),u=De();(0,z.useEffect)(()=>(c(e.defaultNodes,e.defaultEdges),()=>{p.current=Hf,l()}),[]);let p=(0,z.useRef)(Hf);return(0,z.useEffect)(()=>{for(let m of $f){let f=e[m],h=p.current[m];f!==h&&(typeof e[m]>"u"||(m==="nodes"?n(f):m==="edges"?t(f):m==="minZoom"?r(f):m==="maxZoom"?o(f):m==="translateExtent"?i(f):m==="nodeExtent"?s(f):m==="ariaLabelConfig"?u.setState({ariaLabelConfig:Xd(f)}):m==="fitView"?u.setState({fitViewQueued:f}):m==="fitViewOptions"?u.setState({fitViewOptions:f}):u.setState({[m]:f})))}p.current=e},$f.map(m=>e[m])),null}function Vf(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function Q0(e){let[n,t]=(0,z.useState)(e==="system"?null:e);return(0,z.useEffect)(()=>{if(e!=="system"){t(e);return}let r=Vf(),o=()=>t(r?.matches?"dark":"light");return o(),r?.addEventListener("change",o),()=>{r?.removeEventListener("change",o)}},[e]),n!==null?n:Vf()?.matches?"dark":"light"}var zf=typeof document<"u"?document:null;function Ho(e=null,n={target:zf,actInsideInputWithModifier:!0}){let[t,r]=(0,z.useState)(!1),o=(0,z.useRef)(!1),i=(0,z.useRef)(new Set([])),[s,l]=(0,z.useMemo)(()=>{if(e!==null){let u=(Array.isArray(e)?e:[e]).filter(m=>typeof m=="string").map(m=>m.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),p=u.reduce((m,f)=>m.concat(...f),[]);return[u,p]}return[[],[]]},[e]);return(0,z.useEffect)(()=>{let c=n?.target??zf,u=n?.actInsideInputWithModifier??!0;if(e!==null){let p=h=>{if(o.current=h.ctrlKey||h.metaKey||h.shiftKey||h.altKey,(!o.current||o.current&&!u)&&Jl(h))return!1;let g=Ff(h.code,l);if(i.current.add(h[g]),Bf(s,i.current,!1)){let w=h.composedPath?.()?.[0]||h.target,b=w?.nodeName==="BUTTON"||w?.nodeName==="A";n.preventDefault!==!1&&(o.current||!b)&&h.preventDefault(),r(!0)}},m=h=>{let y=Ff(h.code,l);Bf(s,i.current,!0)?(r(!1),i.current.clear()):i.current.delete(h[y]),h.key==="Meta"&&i.current.clear(),o.current=!1},f=()=>{i.current.clear(),r(!1)};return c?.addEventListener("keydown",p),c?.addEventListener("keyup",m),window.addEventListener("blur",f),window.addEventListener("contextmenu",f),()=>{c?.removeEventListener("keydown",p),c?.removeEventListener("keyup",m),window.removeEventListener("blur",f),window.removeEventListener("contextmenu",f)}}},[e,r]),t}function Bf(e,n,t){return e.filter(r=>t||r.length===n.size).some(r=>r.every(o=>n.has(o)))}function Ff(e,n){return n.includes(e)?"code":"key"}var ev=()=>{let e=De();return(0,z.useMemo)(()=>({zoomIn:async n=>{let{panZoom:t}=e.getState();return t?t.scaleBy(1.2,n):!1},zoomOut:async n=>{let{panZoom:t}=e.getState();return t?t.scaleBy(1/1.2,n):!1},zoomTo:async(n,t)=>{let{panZoom:r}=e.getState();return r?r.scaleTo(n,t):!1},getZoom:()=>e.getState().transform[2],setViewport:async(n,t)=>{let{transform:[r,o,i],panZoom:s}=e.getState();return s?(await s.setViewport({x:n.x??r,y:n.y??o,zoom:n.zoom??i},t),!0):!1},getViewport:()=>{let[n,t,r]=e.getState().transform;return{x:n,y:t,zoom:r}},setCenter:async(n,t,r)=>e.getState().setCenter(n,t,r),fitBounds:async(n,t)=>{let{width:r,height:o,minZoom:i,maxZoom:s,panZoom:l}=e.getState(),c=Ro(n,r,o,i,s,t?.padding??.1);return l?(await l.setViewport(c,{duration:t?.duration,ease:t?.ease,interpolate:t?.interpolate}),!0):!1},screenToFlowPosition:(n,t={})=>{let{transform:r,snapGrid:o,snapToGrid:i,domNode:s}=e.getState();if(!s)return n;let{x:l,y:c}=s.getBoundingClientRect(),u={x:n.x-l,y:n.y-c},p=t.snapGrid??o,m=t.snapToGrid??i;return Mr(u,r,m,p)},flowToScreenPosition:n=>{let{transform:t,domNode:r}=e.getState();if(!r)return n;let{x:o,y:i}=r.getBoundingClientRect(),s=Un(n,t);return{x:s.x+o,y:s.y+i}}}),[])};function dp(e,n){let t=[],r=new Map,o=[];for(let i of e)if(i.type==="add"){o.push(i);continue}else if(i.type==="remove"||i.type==="replace")r.set(i.id,[i]);else{let s=r.get(i.id);s?s.push(i):r.set(i.id,[i])}for(let i of n){let s=r.get(i.id);if(!s){t.push(i);continue}if(s[0].type==="remove")continue;if(s[0].type==="replace"){t.push({...s[0].item});continue}let l={...i};for(let c of s)tv(c,l);t.push(l)}return o.length&&o.forEach(i=>{i.index!==void 0?t.splice(i.index,0,{...i.item}):t.push({...i.item})}),t}function tv(e,n){switch(e.type){case"select":{n.selected=e.selected;break}case"position":{typeof e.position<"u"&&(n.position=e.position),typeof e.dragging<"u"&&(n.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(n.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(n.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(n.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(n.resizing=e.resizing);break}}}function fp(e,n){return dp(e,n)}function pp(e,n){return dp(e,n)}function Gn(e,n){return{id:e,type:"select",selected:n}}function Ir(e,n=new Set){let t=[];for(let[r,o]of e){let i=n.has(r);!(o.selected===void 0&&!i)&&o.selected!==i&&t.push(Gn(o.id,i))}return t}function jf({items:e=[],lookup:n}){let t=[],r=new Map(e.map(o=>[o.id,o]));for(let[o,i]of e.entries()){let s=n.get(i.id),l=s?.internals?.userNode??s;l!==void 0&&l!==i&&t.push({id:i.id,item:i,type:"replace"}),l===void 0&&t.push({item:i,type:"add",index:o})}for(let[o]of n)r.get(o)===void 0&&t.push({id:o,type:"remove"});return t}function Kf(e){return{id:e.id,type:"remove"}}var nv=ql("React Flow","https://reactflow.dev/");function uc(e,n,t={}){return Qd(e,n,{...t,onError:t.onError??nv})}var qf=e=>jd(e),rv=e=>Vl(e);function mp(e){return(0,z.forwardRef)(e)}var hp=typeof window<"u"?z.useLayoutEffect:z.useEffect;function Uf(e){let[n,t]=(0,z.useState)(BigInt(0)),[r]=(0,z.useState)(()=>ov(()=>t(o=>o+BigInt(1))));return hp(()=>{let o=r.get();o.length&&(e(o),r.reset())},[n]),r}function ov(e){let n=[];return{get:()=>n,reset:()=>{n=[]},push:t=>{n.push(t),e()}}}var gp=(0,z.createContext)(null);function iv({children:e}){let n=De(),t=(0,z.useCallback)(l=>{let{nodes:c=[],setNodes:u,hasDefaultNodes:p,onNodesChange:m,nodeLookup:f,fitViewQueued:h,onNodesChangeMiddlewareMap:y}=n.getState(),g=c;for(let b of l)g=typeof b=="function"?b(g):b;let w=jf({items:g,lookup:f});for(let b of y.values())w=b(w);p&&u(g),w.length>0?m?.(w):h&&window.requestAnimationFrame(()=>{let{fitViewQueued:b,nodes:E,setNodes:v}=n.getState();b&&v(E)})},[]),r=Uf(t),o=(0,z.useCallback)(l=>{let{edges:c=[],setEdges:u,hasDefaultEdges:p,onEdgesChange:m,edgeLookup:f}=n.getState(),h=c;for(let y of l)h=typeof y=="function"?y(h):y;p?u(h):m&&m(jf({items:h,lookup:f}))},[]),i=Uf(o),s=(0,z.useMemo)(()=>({nodeQueue:r,edgeQueue:i}),[]);return(0,B.jsx)(gp.Provider,{value:s,children:e})}function sv(){let e=(0,z.useContext)(gp);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var av=e=>!!e.panZoom;function Vo(){let e=ev(),n=De(),t=sv(),r=Ae(av),o=(0,z.useMemo)(()=>{let i=m=>n.getState().nodeLookup.get(m),s=m=>{t.nodeQueue.push(m)},l=m=>{t.edgeQueue.push(m)},c=m=>{let{nodeLookup:f,nodeOrigin:h}=n.getState(),y=qf(m)?m:f.get(m.id),g=y.parentId?Yl(y.position,y.measured,y.parentId,f,h):y.position,w={...y,position:g,width:y.measured?.width??y.width,height:y.measured?.height??y.height};return Cr(w,y.parentId?void 0:h)},u=(m,f,h={replace:!1})=>{s(y=>y.map(g=>{if(g.id===m){let w=typeof f=="function"?f(g):f;return h.replace&&qf(w)?w:{...g,...w}}return g}))},p=(m,f,h={replace:!1})=>{l(y=>y.map(g=>{if(g.id===m){let w=typeof f=="function"?f(g):f;return h.replace&&rv(w)?w:{...g,...w}}return g}))};return{getNodes:()=>n.getState().nodes.map(m=>({...m})),getNode:m=>i(m)?.internals.userNode,getInternalNode:i,getEdges:()=>{let{edges:m=[]}=n.getState();return m.map(f=>({...f}))},getEdge:m=>n.getState().edgeLookup.get(m),setNodes:s,setEdges:l,addNodes:m=>{let f=Array.isArray(m)?m:[m];t.nodeQueue.push(h=>[...h,...f])},addEdges:m=>{let f=Array.isArray(m)?m:[m];t.edgeQueue.push(h=>[...h,...f])},toObject:()=>{let{nodes:m=[],edges:f=[],transform:h}=n.getState(),[y,g,w]=h;return{nodes:m.map(b=>({...b})),edges:f.map(b=>({...b})),viewport:{x:y,y:g,zoom:w}}},deleteElements:async({nodes:m=[],edges:f=[]})=>{let{nodes:h,edges:y,onNodesDelete:g,onEdgesDelete:w,triggerNodeChanges:b,triggerEdgeChanges:E,onDelete:v,onBeforeDelete:k}=n.getState(),{nodes:N,edges:C}=await Ud({nodesToRemove:m,edgesToRemove:f,nodes:h,edges:y,onBeforeDelete:k}),A=C.length>0,M=N.length>0;if(A){let R=C.map(Kf);w?.(C),E(R)}if(M){let R=N.map(Kf);g?.(N),b(R)}return(M||A)&&v?.({nodes:N,edges:C}),{deletedNodes:N,deletedEdges:C}},getIntersectingNodes:(m,f=!0,h)=>{let y=Kl(m),g=y?m:c(m),w=h!==void 0;if(!g)return[];let{nodeOrigin:b}=n.getState();return(h||n.getState().nodes).filter(E=>{let v=n.getState().nodeLookup.get(E.id);if(v&&!y&&(E.id===m.id||!v.internals.positionAbsolute))return!1;let k=Cr(w?E:v,b),N=Lo(k,g);return f&&N>0||N>=k.width*k.height||N>=g.width*g.height})},isNodeIntersecting:(m,f,h=!0)=>{let g=Kl(m)?m:c(m);if(!g)return!1;let w=Lo(g,f);return h&&w>0||w>=f.width*f.height||w>=g.width*g.height},updateNode:u,updateNodeData:(m,f,h={replace:!1})=>{u(m,y=>{let g=typeof f=="function"?f(y):f;return h.replace?{...y,data:g}:{...y,data:{...y.data,...g}}},h)},updateEdge:p,updateEdgeData:(m,f,h={replace:!1})=>{p(m,y=>{let g=typeof f=="function"?f(y):f;return h.replace?{...y,data:g}:{...y,data:{...y.data,...g}}},h)},getNodesBounds:m=>{let{nodeLookup:f,nodeOrigin:h}=n.getState();return Bl(m,{nodeLookup:f,nodeOrigin:h})},getHandleConnections:({type:m,id:f,nodeId:h})=>Array.from(n.getState().connectionLookup.get(`${h}-${m}${f?`-${f}`:""}`)?.values()??[]),getNodeConnections:({type:m,handleId:f,nodeId:h})=>Array.from(n.getState().connectionLookup.get(`${h}${m?f?`-${m}-${f}`:`-${m}`:""}`)?.values()??[]),fitView:async m=>{let f=n.getState().fitViewResolver??Wd();return n.setState({fitViewQueued:!0,fitViewOptions:m,fitViewResolver:f}),t.nodeQueue.push(h=>[...h]),f.promise}}},[]);return(0,z.useMemo)(()=>({...o,...e,viewportInitialized:r}),[r])}var Yf=e=>e.selected,lv=typeof window<"u"?window:void 0;function cv({deleteKeyCode:e,multiSelectionKeyCode:n}){let t=De(),{deleteElements:r}=Vo(),o=Ho(e,{actInsideInputWithModifier:!1}),i=Ho(n,{target:lv});(0,z.useEffect)(()=>{if(o){let{edges:s,nodes:l}=t.getState();r({nodes:l.filter(Yf),edges:s.filter(Yf)}),t.setState({nodesSelectionActive:!1})}},[o]),(0,z.useEffect)(()=>{t.setState({multiSelectionActive:i})},[i])}function uv(e){let n=De();(0,z.useEffect)(()=>{let t=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let r=Ms(e.current);(r.height===0||r.width===0)&&n.getState().onError?.("004",mt.error004()),n.setState({width:r.width||500,height:r.height||500})};if(e.current){t(),window.addEventListener("resize",t);let r=new ResizeObserver(()=>t());return r.observe(e.current),()=>{window.removeEventListener("resize",t),r.disconnect()}}},[])}var Ks={position:"absolute",width:"100%",height:"100%",top:0,left:0},dv=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function fv({onPaneContextMenu:e,zoomOnScroll:n=!0,zoomOnPinch:t=!0,panOnScroll:r=!1,panActivationKeyPressed:o,panOnScrollSpeed:i=.5,panOnScrollMode:s=un.Free,zoomOnDoubleClick:l=!0,panOnDrag:c=!0,defaultViewport:u,translateExtent:p,minZoom:m,maxZoom:f,zoomActivationKeyCode:h,preventScrolling:y=!0,children:g,noWheelClassName:w,noPanClassName:b,onViewportChange:E,isControlledViewport:v,paneClickDistance:k,selectionOnDrag:N}){let C=De(),A=(0,z.useRef)(null),{userSelectionActive:M,lib:R,connectionInProgress:X}=Ae(dv,$e),F=Ho(h),G=(0,z.useRef)();uv(A);let U=(0,z.useCallback)(_=>{E?.({x:_[0],y:_[1],zoom:_[2]}),v||C.setState({transform:_})},[E,v]);return(0,z.useEffect)(()=>{if(A.current){G.current=wf({domNode:A.current,minZoom:m,maxZoom:f,translateExtent:p,viewport:u,onDraggingChange:H=>C.setState(j=>j.paneDragging===H?j:{paneDragging:H}),onPanZoomStart:(H,j)=>{let{onViewportChangeStart:K,onMoveStart:Z}=C.getState();Z?.(H,j),K?.(j)},onPanZoom:(H,j)=>{let{onViewportChange:K,onMove:Z}=C.getState();Z?.(H,j),K?.(j)},onPanZoomEnd:(H,j)=>{let{onViewportChangeEnd:K,onMoveEnd:Z}=C.getState();Z?.(H,j),K?.(j)}});let{x:_,y:D,zoom:L}=G.current.getViewport();return C.setState({panZoom:G.current,transform:[_,D,L],domNode:A.current.closest(".react-flow")}),()=>{G.current?.destroy()}}},[]),(0,z.useEffect)(()=>{G.current?.update({onPaneContextMenu:e,zoomOnScroll:n,zoomOnPinch:t,panOnScroll:r,panActivationKeyPressed:o,panOnScrollSpeed:i,panOnScrollMode:s,zoomOnDoubleClick:l,panOnDrag:c,zoomActivationKeyPressed:F,preventScrolling:y,noPanClassName:b,userSelectionActive:M,noWheelClassName:w,lib:R,onTransformChange:U,connectionInProgress:X,selectionOnDrag:N,paneClickDistance:k})},[e,n,t,r,o,i,s,l,c,F,y,b,M,w,R,U,X,N,k]),(0,B.jsx)("div",{className:"react-flow__renderer",ref:A,style:Ks,children:g})}var pv=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function mv(){let{userSelectionActive:e,userSelectionRect:n}=Ae(pv,$e);return e&&n?(0,B.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:n.width,height:n.height,transform:`translate(${n.x}px, ${n.y}px)`}}):null}var ac=(e,n)=>t=>{t.target===n.current&&e?.(t)},hv=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function gv({isSelecting:e,selectionKeyPressed:n,selectionMode:t=Kn.Full,panOnDrag:r,autoPanOnSelection:o,paneClickDistance:i,selectionOnDrag:s,onSelectionStart:l,onSelectionEnd:c,onPaneClick:u,onPaneContextMenu:p,onPaneScroll:m,onPaneMouseEnter:f,onPaneMouseMove:h,onPaneMouseLeave:y,children:g}){let w=(0,z.useRef)(0),b=De(),{userSelectionActive:E,elementsSelectable:v,dragging:k,panBy:N,autoPanSpeed:C}=Ae(hv,$e),A=v&&(e||E),M=(0,z.useRef)(null),R=(0,z.useRef)(),X=(0,z.useRef)(new Set),F=(0,z.useRef)(new Set),G=(0,z.useRef)(!1),U=(0,z.useRef)(!1),_=(0,z.useRef)({x:0,y:0}),D=(0,z.useRef)(!1),L=Y=>{if(U.current||G.current||b.getState().connection.inProgress){U.current=!1,G.current=!1;return}let{connectionClickStartHandle:te,connection:de,onClickConnectEnd:ge,resetSelectedElements:se}=b.getState();if(te){let ae=structuredClone(de);delete ae.inProgress,ae.toPosition=ae.toHandle?ae.toHandle.position:null,ge?.(Y.nativeEvent,ae),b.setState({connectionClickStartHandle:null})}u?.(Y),se(),b.setState({nodesSelectionActive:!1})},H=Y=>{if(Array.isArray(r)&&r?.includes(2)){Y.preventDefault();return}p?.(Y)},j=m?Y=>m(Y):void 0,K=Y=>{U.current&&(Y.stopPropagation(),U.current=!1)},Z=Y=>{if(Y.pointerType==="touch"&&r!==!1&&!n)return;let{domNode:te,transform:de}=b.getState();if(R.current=te?.getBoundingClientRect(),!R.current)return;let ge=Y.target===M.current;if(!ge&&!!Y.target.closest(".nokey")||!e||!(s&&ge||n)||Y.button!==0||!Y.isPrimary)return;Y.target?.setPointerCapture?.(Y.pointerId),U.current=!1;let{x:be,y:xe}=vt(Y.nativeEvent,R.current),Se=Mr({x:be,y:xe},de);b.setState({userSelectionRect:{width:0,height:0,startX:Se.x,startY:Se.y,x:be,y:xe}}),ge||(Y.stopPropagation(),Y.preventDefault())};function J(Y,te){let{userSelectionRect:de}=b.getState();if(!de)return;let{transform:ge,nodeLookup:se,edgeLookup:ae,connectionLookup:be,triggerNodeChanges:xe,triggerEdgeChanges:Se,defaultEdgeOptions:Pe}=b.getState(),ct={x:de.startX,y:de.startY},{x:ut,y:ht}=Un(ct,ge),nt={startX:ct.x,startY:ct.y,x:Y<ut?Y:ut,y:te<ht?te:ht,width:Math.abs(Y-ut),height:Math.abs(te-ht)},kt=X.current,gt=F.current;X.current=new Set(Es(se,nt,ge,t===Kn.Partial,!0).map(He=>He.id)),F.current=new Set;let Qt=Pe?.selectable??!0;for(let He of X.current){let dt=be.get(He);if(dt)for(let{edgeId:it}of dt.values()){let St=ae.get(it);St&&(St.selectable??Qt)&&F.current.add(it)}}if(!Gl(kt,X.current)){let He=Ir(se,X.current);xe(He)}if(!Gl(gt,F.current)){let He=Ir(ae,F.current);Se(He)}b.setState({userSelectionRect:nt,userSelectionActive:!0,nodesSelectionActive:!1})}function re(){if(!o||!R.current)return;let[Y,te]=_s(_.current,R.current,C);N({x:Y,y:te}).then(de=>{if(!U.current||!de){w.current=requestAnimationFrame(re);return}let{x:ge,y:se}=_.current;J(ge,se),w.current=requestAnimationFrame(re)})}let he=()=>{cancelAnimationFrame(w.current),w.current=0,D.current=!1};(0,z.useEffect)(()=>()=>he(),[]);let ie=Y=>{let{userSelectionRect:te,transform:de,resetSelectedElements:ge}=b.getState();if(!R.current||!te)return;let{x:se,y:ae}=vt(Y.nativeEvent,R.current);_.current={x:se,y:ae};let be=Un({x:te.startX,y:te.startY},de);if(!U.current){let xe=n?0:i;if(Math.hypot(se-be.x,ae-be.y)<=xe)return;ge(),l?.(Y)}U.current=!0,D.current||(re(),D.current=!0),J(se,ae)},pe=Y=>{if(!A){Y.target===M.current&&b.getState().connection.inProgress&&(G.current=!0);return}Y.button===0&&(Y.target?.releasePointerCapture?.(Y.pointerId),!E&&Y.target===M.current&&b.getState().userSelectionRect&&L?.(Y),b.setState({userSelectionActive:!1,userSelectionRect:null}),U.current&&(c?.(Y),b.setState({nodesSelectionActive:X.current.size>0})),he())},we=Y=>{Y.target?.releasePointerCapture?.(Y.pointerId),he()},ue=r===!0||Array.isArray(r)&&r.includes(0);return(0,B.jsxs)("div",{className:Be(["react-flow__pane",{draggable:ue,dragging:k,selection:e}]),onClick:A?void 0:ac(L,M),onContextMenu:ac(H,M),onWheel:ac(j,M),onPointerEnter:A?void 0:f,onPointerMove:A?ie:h,onPointerUp:pe,onPointerCancel:A?we:void 0,onPointerDownCapture:A?Z:void 0,onClickCapture:A?K:void 0,onPointerLeave:y,ref:M,style:Ks,children:[g,(0,B.jsx)(mv,{})]})}function cc({id:e,store:n,unselect:t=!1,nodeRef:r}){let{addSelectedNodes:o,unselectNodesAndEdges:i,multiSelectionActive:s,nodeLookup:l,onError:c}=n.getState(),u=l.get(e);if(!u){c?.("012",mt.error012(e));return}n.setState({nodesSelectionActive:!1}),u.selected?(t||u.selected&&s)&&(i({nodes:[u],edges:[]}),requestAnimationFrame(()=>r?.current?.blur())):o([e])}function wp({nodeRef:e,disabled:n=!1,noDragClassName:t,handleSelector:r,nodeId:o,isSelectable:i,nodeClickDistance:s}){let l=De(),[c,u]=(0,z.useState)(!1),p=(0,z.useRef)();return(0,z.useEffect)(()=>{if(!n)return p.current=cf({getStoreItems:()=>l.getState(),onNodeMouseDown:m=>{cc({id:m,store:l,nodeRef:e})},onDragStart:()=>{u(!0)},onDragStop:()=>{u(!1)}}),()=>{p.current?.destroy(),p.current=void 0}},[n,l,e]),(0,z.useEffect)(()=>{n||!e.current||!p.current||p.current.update({noDragClassName:t,handleSelector:r,domNode:e.current,isSelectable:i,nodeId:o,nodeClickDistance:s})},[t,r,n,i,e,o,s]),c}var wv=e=>n=>n.selected&&(n.draggable||e&&typeof n.draggable>"u");function bp(){let e=De();return(0,z.useCallback)(t=>{let{nodeExtent:r,snapToGrid:o,snapGrid:i,nodesDraggable:s,onError:l,updateNodePositions:c,nodeLookup:u,nodeOrigin:p}=e.getState(),m=new Map,f=wv(s),h=o?i[0]:5,y=o?i[1]:5,g=t.direction.x*h*t.factor,w=t.direction.y*y*t.factor;for(let[,b]of u){if(!f(b))continue;let E={x:b.internals.positionAbsolute.x+g,y:b.internals.positionAbsolute.y+w};o&&(E=Tr(E,i));let{position:v,positionAbsolute:k}=Fl({nodeId:b.id,nextPosition:E,nodeLookup:u,nodeExtent:r,nodeOrigin:p,onError:l});b.position=v,b.internals.positionAbsolute=k,m.set(b.id,b)}c(m)},[])}var dc=(0,z.createContext)(null),bv=dc.Provider;dc.Consumer;var yp=()=>(0,z.useContext)(dc),yv=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),vp=(0,z.createContext)(null);function vv({children:e}){let n=Ae(yv,$e);return(0,B.jsx)(vp.Provider,{value:n,children:e})}function xv(){let e=(0,z.useContext)(vp);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var kv={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},Sv=(e,n,t)=>r=>{let{connectionClickStartHandle:o,connectionMode:i,connection:s}=r,{fromHandle:l,toHandle:c,isValid:u}=s;if(!l&&!o)return kv;let p=c?.nodeId===e&&c?.id===n&&c?.type===t;return{connectingFrom:l?.nodeId===e&&l?.id===n&&l?.type===t,connectingTo:p,clickConnecting:o?.nodeId===e&&o?.id===n&&o?.type===t,isPossibleEndHandle:i===kn.Strict?l?.type!==t:e!==l?.nodeId||n!==l?.id,connectionInProcess:!!l,clickConnectionInProcess:!!o,valid:p&&u}};function Nv({type:e="source",position:n=le.Top,isValidConnection:t,isConnectable:r=!0,isConnectableStart:o=!0,isConnectableEnd:i=!0,id:s,onConnect:l,children:c,className:u,onMouseDown:p,onTouchStart:m,...f},h){let y=s||null,g=e==="target",w=De(),b=yp(),{connectOnClick:E,noPanClassName:v,rfId:k}=xv(),{connectingFrom:N,connectingTo:C,clickConnecting:A,isPossibleEndHandle:M,connectionInProcess:R,clickConnectionInProcess:X,valid:F}=Ae(Sv(b,y,e),$e);b||w.getState().onError?.("010",mt.error010());let G=D=>{let{defaultEdgeOptions:L,onConnect:H,hasDefaultEdges:j}=w.getState(),K={...L,...D};if(j){let{edges:Z,setEdges:J,onError:re}=w.getState();J(uc(K,Z,{onError:re}))}H?.(K),l?.(K)},U=D=>{if(!b)return;let L=Zl(D.nativeEvent);if(o&&(L&&D.button===0||!L)){let H=w.getState();Rs.onPointerDown(D.nativeEvent,{handleDomNode:D.currentTarget,autoPanOnConnect:H.autoPanOnConnect,connectionMode:H.connectionMode,connectionRadius:H.connectionRadius,domNode:H.domNode,nodeLookup:H.nodeLookup,lib:H.lib,isTarget:g,handleId:y,nodeId:b,flowId:H.rfId,panBy:H.panBy,cancelConnection:H.cancelConnection,onConnectStart:H.onConnectStart,onConnectEnd:(...j)=>w.getState().onConnectEnd?.(...j),updateConnection:H.updateConnection,onConnect:G,isValidConnection:t||((...j)=>w.getState().isValidConnection?.(...j)??!0),getTransform:()=>w.getState().transform,getFromHandle:()=>w.getState().connection.fromHandle,autoPanSpeed:H.autoPanSpeed,dragThreshold:H.connectionDragThreshold})}L?p?.(D):m?.(D)},_=D=>{let{onClickConnectStart:L,onClickConnectEnd:H,connectionClickStartHandle:j,connectionMode:K,isValidConnection:Z,lib:J,rfId:re,nodeLookup:he,connection:ie}=w.getState();if(!b||!j&&!o)return;if(!j){L?.(D.nativeEvent,{nodeId:b,handleId:y,handleType:e}),w.setState({connectionClickStartHandle:{nodeId:b,type:e,id:y}});return}let pe=Xl(D.target),we=t||Z,{connection:ue,isValid:Y}=Rs.isValid(D.nativeEvent,{handle:{nodeId:b,id:y,type:e},connectionMode:K,fromNodeId:j.nodeId,fromHandleId:j.id||null,fromType:j.type,isValidConnection:we,flowId:re,doc:pe,lib:J,nodeLookup:he});Y&&ue&&G(ue);let te=structuredClone(ie);delete te.inProgress,te.toPosition=te.toHandle?te.toHandle.position:null,H?.(D,te),w.setState({connectionClickStartHandle:null})};return(0,B.jsx)("div",{"data-handleid":y,"data-nodeid":b,"data-handlepos":n,"data-id":`${k}-${b}-${y}-${e}`,className:Be(["react-flow__handle",`react-flow__handle-${n}`,"nodrag",v,u,{source:!g,target:g,connectable:r,connectablestart:o,connectableend:i,clickconnecting:A,connectingfrom:N,connectingto:C,valid:F,connectionindicator:r&&(!R||M)&&(R||X?i:o)}]),onMouseDown:U,onTouchStart:U,onClick:E?_:void 0,ref:h,...f,children:c})}var Vt=(0,z.memo)(mp(Nv));function Ev({data:e,isConnectable:n,sourcePosition:t=le.Bottom}){return(0,B.jsxs)(B.Fragment,{children:[e?.label,(0,B.jsx)(Vt,{type:"source",position:t,isConnectable:n})]})}function _v({data:e,isConnectable:n,targetPosition:t=le.Top,sourcePosition:r=le.Bottom}){return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(Vt,{type:"target",position:t,isConnectable:n}),e?.label,(0,B.jsx)(Vt,{type:"source",position:r,isConnectable:n})]})}function Cv(){return null}function Tv({data:e,isConnectable:n,targetPosition:t=le.Top}){return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(Vt,{type:"target",position:t,isConnectable:n}),e?.label]})}var Bs={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},Gf={input:Ev,default:_v,output:Tv,group:Cv};function Mv(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var Av=e=>{let{width:n,height:t,x:r,y:o}=_r(e.nodeLookup,{filter:i=>!!i.selected});return{width:yt(n)?n:null,height:yt(t)?t:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${r}px,${o}px)`}};function Ov({onSelectionContextMenu:e,noPanClassName:n,disableKeyboardA11y:t}){let r=De(),{width:o,height:i,transformString:s,userSelectionActive:l}=Ae(Av,$e),c=bp(),u=(0,z.useRef)(null);(0,z.useEffect)(()=>{t||u.current?.focus({preventScroll:!0})},[t]);let p=!l&&o!==null&&i!==null;if(wp({nodeRef:u,disabled:!p}),!p)return null;let m=e?h=>{let y=r.getState().nodes.filter(g=>g.selected);e(h,y)}:void 0,f=h=>{Object.prototype.hasOwnProperty.call(Bs,h.key)&&(h.preventDefault(),c({direction:Bs[h.key],factor:h.shiftKey?4:1}))};return(0,B.jsx)("div",{className:Be(["react-flow__nodesselection","react-flow__container",n]),style:{transform:s},children:(0,B.jsx)("div",{ref:u,className:"react-flow__nodesselection-rect",onContextMenu:m,tabIndex:t?void 0:-1,onKeyDown:t?void 0:f,style:{width:o,height:i}})})}var Wf=typeof window<"u"?window:void 0,Iv=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function xp({children:e,onPaneClick:n,onPaneMouseEnter:t,onPaneMouseMove:r,onPaneMouseLeave:o,onPaneContextMenu:i,onPaneScroll:s,paneClickDistance:l,deleteKeyCode:c,selectionKeyCode:u,selectionOnDrag:p,selectionMode:m,onSelectionStart:f,onSelectionEnd:h,multiSelectionKeyCode:y,panActivationKeyCode:g,zoomActivationKeyCode:w,elementsSelectable:b,zoomOnScroll:E,zoomOnPinch:v,panOnScroll:k,panOnScrollSpeed:N,panOnScrollMode:C,zoomOnDoubleClick:A,panOnDrag:M,autoPanOnSelection:R,defaultViewport:X,translateExtent:F,minZoom:G,maxZoom:U,preventScrolling:_,onSelectionContextMenu:D,noWheelClassName:L,noPanClassName:H,disableKeyboardA11y:j,onViewportChange:K,isControlledViewport:Z}){let{nodesSelectionActive:J,userSelectionActive:re}=Ae(Iv,$e),he=Ho(u,{target:Wf}),ie=Ho(g,{target:Wf}),pe=ie||M,we=ie||k,ue=p&&pe!==!0,Y=he||re||ue;return cv({deleteKeyCode:c,multiSelectionKeyCode:y}),(0,B.jsx)(fv,{onPaneContextMenu:i,elementsSelectable:b,zoomOnScroll:E,zoomOnPinch:v,panOnScroll:we,panActivationKeyPressed:ie,panOnScrollSpeed:N,panOnScrollMode:C,zoomOnDoubleClick:A,panOnDrag:!he&&pe,defaultViewport:X,translateExtent:F,minZoom:G,maxZoom:U,zoomActivationKeyCode:w,preventScrolling:_,noWheelClassName:L,noPanClassName:H,onViewportChange:K,isControlledViewport:Z,paneClickDistance:l,selectionOnDrag:ue,children:(0,B.jsxs)(gv,{onSelectionStart:f,onSelectionEnd:h,onPaneClick:n,onPaneMouseEnter:t,onPaneMouseMove:r,onPaneMouseLeave:o,onPaneContextMenu:i,onPaneScroll:s,panOnDrag:pe,autoPanOnSelection:R,isSelecting:!!Y,selectionMode:m,selectionKeyPressed:he,paneClickDistance:l,selectionOnDrag:ue,children:[e,J&&(0,B.jsx)(Ov,{onSelectionContextMenu:D,noPanClassName:H,disableKeyboardA11y:j})]})})}xp.displayName="FlowRenderer";var Dv=(0,z.memo)(xp),Pv=e=>n=>e?Es(n.nodeLookup,{x:0,y:0,width:n.width,height:n.height},n.transform,!0).map(t=>t.id):Array.from(n.nodeLookup.keys());function Lv(e){return Ae((0,z.useCallback)(Pv(e),[e]),$e)}var Rv=e=>e.updateNodeInternals;function $v(){let e=Ae(Rv),[n]=(0,z.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(t=>{let r=new Map;t.forEach(o=>{let i=o.target.getAttribute("data-id");r.set(i,{id:i,nodeElement:o.target,force:!0})}),e(r)}));return(0,z.useEffect)(()=>()=>{n?.disconnect()},[n]),n}function Hv({node:e,nodeType:n,hasDimensions:t,resizeObserver:r}){let o=De(),i=(0,z.useRef)(null),s=(0,z.useRef)(null),l=(0,z.useRef)(e.sourcePosition),c=(0,z.useRef)(e.targetPosition),u=(0,z.useRef)(n),p=t&&!!e.internals.handleBounds;return(0,z.useEffect)(()=>{i.current&&!e.hidden&&(!p||s.current!==i.current)&&(s.current&&r?.unobserve(s.current),r?.observe(i.current),s.current=i.current)},[p,e.hidden]),(0,z.useEffect)(()=>()=>{s.current&&(r?.unobserve(s.current),s.current=null)},[]),(0,z.useEffect)(()=>{if(i.current){let m=u.current!==n,f=l.current!==e.sourcePosition,h=c.current!==e.targetPosition;(m||f||h)&&(u.current=n,l.current=e.sourcePosition,c.current=e.targetPosition,o.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:i.current,force:!0}]])))}},[e.id,n,e.sourcePosition,e.targetPosition]),i}function Vv({id:e,onClick:n,onMouseEnter:t,onMouseMove:r,onMouseLeave:o,onContextMenu:i,onDoubleClick:s,nodesDraggable:l,elementsSelectable:c,nodesConnectable:u,nodesFocusable:p,resizeObserver:m,noDragClassName:f,noPanClassName:h,disableKeyboardA11y:y,rfId:g,nodeTypes:w,nodeClickDistance:b,onError:E}){let{node:v,internals:k,isParent:N}=Ae(Y=>{let te=Y.nodeLookup.get(e),de=Y.parentLookup.has(e);return{node:te,internals:te.internals,isParent:de}},$e),C=v.type||"default",A=w?.[C]||Gf[C];A===void 0&&(E?.("003",mt.error003(C)),C="default",A=w?.default||Gf.default);let M=!!(v.draggable||l&&typeof v.draggable>"u"),R=!!(v.selectable||c&&typeof v.selectable>"u"),X=!!(v.connectable||u&&typeof v.connectable>"u"),F=!!(v.focusable||p&&typeof v.focusable>"u"),G=De(),U=Ul(v),_=Hv({node:v,nodeType:C,hasDimensions:U,resizeObserver:m}),D=wp({nodeRef:_,disabled:v.hidden||!M,noDragClassName:f,handleSelector:v.dragHandle,nodeId:e,isSelectable:R,nodeClickDistance:b}),L=bp();if(v.hidden)return null;let H=xt(v),j=Mv(v),K=R||M||n||t||r||o,Z=t?Y=>t(Y,{...k.userNode}):void 0,J=r?Y=>r(Y,{...k.userNode}):void 0,re=o?Y=>o(Y,{...k.userNode}):void 0,he=i?Y=>i(Y,{...k.userNode}):void 0,ie=s?Y=>s(Y,{...k.userNode}):void 0,pe=Y=>{let{selectNodesOnDrag:te,nodeDragThreshold:de}=G.getState();R&&(!te||!M||de>0)&&cc({id:e,store:G,nodeRef:_}),n&&n(Y,{...k.userNode})},we=Y=>{if(!(Jl(Y.nativeEvent)||y)){if(Rl.includes(Y.key)&&R){let te=Y.key==="Escape";cc({id:e,store:G,unselect:te,nodeRef:_})}else if(M&&v.selected&&Object.prototype.hasOwnProperty.call(Bs,Y.key)){Y.preventDefault();let{ariaLabelConfig:te}=G.getState();G.setState({ariaLiveMessage:te["node.a11yDescription.ariaLiveMessage"]({direction:Y.key.replace("Arrow","").toLowerCase(),x:~~k.positionAbsolute.x,y:~~k.positionAbsolute.y})}),L({direction:Bs[Y.key],factor:Y.shiftKey?4:1})}}},ue=()=>{if(y||!_.current?.matches(":focus-visible"))return;let{transform:Y,width:te,height:de,autoPanOnNodeFocus:ge,setCenter:se}=G.getState();if(!ge)return;Es(new Map([[e,v]]),{x:0,y:0,width:te,height:de},Y,!0).length>0||se(v.position.x+H.width/2,v.position.y+H.height/2,{zoom:Y[2]})};return(0,B.jsx)("div",{className:Be(["react-flow__node",`react-flow__node-${C}`,{[h]:M},v.className,{selected:v.selected,selectable:R,parent:N,draggable:M,dragging:D}]),ref:_,style:{zIndex:k.z,transform:`translate(${k.positionAbsolute.x}px,${k.positionAbsolute.y}px)`,pointerEvents:K?"all":"none",visibility:U?"visible":"hidden",...v.style,...j},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:Z,onMouseMove:J,onMouseLeave:re,onContextMenu:he,onClick:pe,onDoubleClick:ie,onKeyDown:F?we:void 0,tabIndex:F?0:void 0,onFocus:F?ue:void 0,role:v.ariaRole??(F?"group":void 0),"aria-roledescription":"node","aria-describedby":y?void 0:`${lp}-${g}`,"aria-label":v.ariaLabel,...v.domAttributes,children:(0,B.jsx)(bv,{value:e,children:(0,B.jsx)(A,{id:e,data:v.data,type:C,positionAbsoluteX:k.positionAbsolute.x,positionAbsoluteY:k.positionAbsolute.y,selected:v.selected??!1,selectable:R,draggable:M,deletable:v.deletable??!0,isConnectable:X,sourcePosition:v.sourcePosition,targetPosition:v.targetPosition,dragging:D,dragHandle:v.dragHandle,zIndex:k.z,parentId:v.parentId,...H})})})}var zv=(0,z.memo)(Vv),Bv=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function kp(e){let{nodesConnectable:n,nodesFocusable:t,elementsSelectable:r,onError:o}=Ae(Bv,$e),i=Lv(e.onlyRenderVisibleElements),s=$v();return(0,B.jsx)("div",{className:"react-flow__nodes",style:Ks,children:i.map(l=>(0,B.jsx)(zv,{id:l,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:s,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:n,nodesFocusable:t,elementsSelectable:r,nodeClickDistance:e.nodeClickDistance,onError:o},l))})}kp.displayName="NodeRenderer";var Fv=(0,z.memo)(kp);function jv(e){return Ae((0,z.useCallback)(t=>{if(!e)return t.edges.map(o=>o.id);let r=[];if(t.width&&t.height)for(let o of t.edges){let i=t.nodeLookup.get(o.source),s=t.nodeLookup.get(o.target);i&&s&&Zd({sourceNode:i,targetNode:s,width:t.width,height:t.height,transform:t.transform})&&r.push(o.id)}return r},[e]),$e)}var Kv=({color:e="none",strokeWidth:n=1})=>{let t={strokeWidth:n,...e&&{stroke:e}};return(0,B.jsx)("polyline",{className:"arrow",style:t,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},qv=({color:e="none",strokeWidth:n=1})=>{let t={strokeWidth:n,...e&&{stroke:e,fill:e}};return(0,B.jsx)("polyline",{className:"arrowclosed",style:t,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},Xf={[Sr.Arrow]:Kv,[Sr.ArrowClosed]:qv};function Uv(e){let n=De();return(0,z.useMemo)(()=>Object.prototype.hasOwnProperty.call(Xf,e)?Xf[e]:(n.getState().onError?.("009",mt.error009(e)),null),[e])}var Yv=({id:e,type:n,color:t,width:r=12.5,height:o=12.5,markerUnits:i="strokeWidth",strokeWidth:s,orient:l="auto-start-reverse"})=>{let c=Uv(n);return c?(0,B.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${r}`,markerHeight:`${o}`,viewBox:"-10 -10 20 20",markerUnits:i,orient:l,refX:"0",refY:"0",children:(0,B.jsx)(c,{color:t,strokeWidth:s})}):null},Sp=({defaultColor:e,rfId:n})=>{let t=Ae(i=>i.edges),r=Ae(i=>i.defaultEdgeOptions),o=(0,z.useMemo)(()=>tf(t,{id:n,defaultColor:e,defaultMarkerStart:r?.markerStart,defaultMarkerEnd:r?.markerEnd}),[t,r,n,e]);return o.length?(0,B.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,B.jsx)("defs",{children:o.map(i=>(0,B.jsx)(Yv,{id:i.id,type:i.type,color:i.color,width:i.width,height:i.height,markerUnits:i.markerUnits,strokeWidth:i.strokeWidth,orient:i.orient},i.id))})}):null};Sp.displayName="MarkerDefinitions";var Gv=(0,z.memo)(Sp);function Np({x:e,y:n,label:t,labelStyle:r,labelShowBg:o=!0,labelBgStyle:i,labelBgPadding:s=[2,4],labelBgBorderRadius:l=2,children:c,className:u,...p}){let[m,f]=(0,z.useState)({x:1,y:0,width:0,height:0}),h=Be(["react-flow__edge-textwrapper",u]),y=(0,z.useRef)(null);return(0,z.useEffect)(()=>{if(y.current){let g=y.current.getBBox();f({x:g.x,y:g.y,width:g.width,height:g.height})}},[t]),t?(0,B.jsxs)("g",{transform:`translate(${e-m.width/2} ${n-m.height/2})`,className:h,visibility:m.width?"visible":"hidden",...p,children:[o&&(0,B.jsx)("rect",{width:m.width+2*s[0],x:-s[0],y:-s[1],height:m.height+2*s[1],className:"react-flow__edge-textbg",style:i,rx:l,ry:l}),(0,B.jsx)("text",{className:"react-flow__edge-text",y:m.height/2,dy:"0.3em",ref:y,style:r,children:t}),c]}):null}Np.displayName="EdgeText";var Wv=(0,z.memo)(Np);function qs({path:e,labelX:n,labelY:t,label:r,labelStyle:o,labelShowBg:i,labelBgStyle:s,labelBgPadding:l,labelBgBorderRadius:c,interactionWidth:u=20,...p}){return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)("path",{...p,d:e,fill:"none",className:Be(["react-flow__edge-path",p.className])}),u?(0,B.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:u,className:"react-flow__edge-interaction"}):null,r&&yt(n)&&yt(t)?(0,B.jsx)(Wv,{x:n,y:t,label:r,labelStyle:o,labelShowBg:i,labelBgStyle:s,labelBgPadding:l,labelBgBorderRadius:c}):null]})}function Jf({pos:e,x1:n,y1:t,x2:r,y2:o}){return e===le.Left||e===le.Right?[.5*(n+r),t]:[n,.5*(t+o)]}function Ep({sourceX:e,sourceY:n,sourcePosition:t=le.Bottom,targetX:r,targetY:o,targetPosition:i=le.Top}){let[s,l]=Jf({pos:t,x1:e,y1:n,x2:r,y2:o}),[c,u]=Jf({pos:i,x1:r,y1:o,x2:e,y2:n}),[p,m,f,h]=As({sourceX:e,sourceY:n,targetX:r,targetY:o,sourceControlX:s,sourceControlY:l,targetControlX:c,targetControlY:u});return[`M${e},${n} C${s},${l} ${c},${u} ${r},${o}`,p,m,f,h]}function _p(e){return(0,z.memo)(({id:n,sourceX:t,sourceY:r,targetX:o,targetY:i,sourcePosition:s,targetPosition:l,label:c,labelStyle:u,labelShowBg:p,labelBgStyle:m,labelBgPadding:f,labelBgBorderRadius:h,style:y,markerEnd:g,markerStart:w,interactionWidth:b})=>{let[E,v,k]=Ep({sourceX:t,sourceY:r,sourcePosition:s,targetX:o,targetY:i,targetPosition:l}),N=e.isInternal?void 0:n;return(0,B.jsx)(qs,{id:N,path:E,labelX:v,labelY:k,label:c,labelStyle:u,labelShowBg:p,labelBgStyle:m,labelBgPadding:f,labelBgBorderRadius:h,style:y,markerEnd:g,markerStart:w,interactionWidth:b})})}var Xv=_p({isInternal:!1}),Cp=_p({isInternal:!0});Xv.displayName="SimpleBezierEdge";Cp.displayName="SimpleBezierEdgeInternal";function Tp(e){return(0,z.memo)(({id:n,sourceX:t,sourceY:r,targetX:o,targetY:i,label:s,labelStyle:l,labelShowBg:c,labelBgStyle:u,labelBgPadding:p,labelBgBorderRadius:m,style:f,sourcePosition:h=le.Bottom,targetPosition:y=le.Top,markerEnd:g,markerStart:w,pathOptions:b,interactionWidth:E})=>{let[v,k,N]=$o({sourceX:t,sourceY:r,sourcePosition:h,targetX:o,targetY:i,targetPosition:y,borderRadius:b?.borderRadius,offset:b?.offset,stepPosition:b?.stepPosition}),C=e.isInternal?void 0:n;return(0,B.jsx)(qs,{id:C,path:v,labelX:k,labelY:N,label:s,labelStyle:l,labelShowBg:c,labelBgStyle:u,labelBgPadding:p,labelBgBorderRadius:m,style:f,markerEnd:g,markerStart:w,interactionWidth:E})})}var Mp=Tp({isInternal:!1}),Ap=Tp({isInternal:!0});Mp.displayName="SmoothStepEdge";Ap.displayName="SmoothStepEdgeInternal";function Op(e){return(0,z.memo)(({id:n,...t})=>{let r=e.isInternal?void 0:n;return(0,B.jsx)(Mp,{...t,id:r,pathOptions:(0,z.useMemo)(()=>({borderRadius:0,offset:t.pathOptions?.offset}),[t.pathOptions?.offset])})})}var Jv=Op({isInternal:!1}),Ip=Op({isInternal:!0});Jv.displayName="StepEdge";Ip.displayName="StepEdgeInternal";function Dp(e){return(0,z.memo)(({id:n,sourceX:t,sourceY:r,targetX:o,targetY:i,label:s,labelStyle:l,labelShowBg:c,labelBgStyle:u,labelBgPadding:p,labelBgBorderRadius:m,style:f,markerEnd:h,markerStart:y,interactionWidth:g})=>{let[w,b,E]=Is({sourceX:t,sourceY:r,targetX:o,targetY:i}),v=e.isInternal?void 0:n;return(0,B.jsx)(qs,{id:v,path:w,labelX:b,labelY:E,label:s,labelStyle:l,labelShowBg:c,labelBgStyle:u,labelBgPadding:p,labelBgBorderRadius:m,style:f,markerEnd:h,markerStart:y,interactionWidth:g})})}var Zv=Dp({isInternal:!1}),Pp=Dp({isInternal:!0});Zv.displayName="StraightEdge";Pp.displayName="StraightEdgeInternal";function Lp(e){return(0,z.memo)(({id:n,sourceX:t,sourceY:r,targetX:o,targetY:i,sourcePosition:s=le.Bottom,targetPosition:l=le.Top,label:c,labelStyle:u,labelShowBg:p,labelBgStyle:m,labelBgPadding:f,labelBgBorderRadius:h,style:y,markerEnd:g,markerStart:w,pathOptions:b,interactionWidth:E})=>{let[v,k,N]=Os({sourceX:t,sourceY:r,sourcePosition:s,targetX:o,targetY:i,targetPosition:l,curvature:b?.curvature}),C=e.isInternal?void 0:n;return(0,B.jsx)(qs,{id:C,path:v,labelX:k,labelY:N,label:c,labelStyle:u,labelShowBg:p,labelBgStyle:m,labelBgPadding:f,labelBgBorderRadius:h,style:y,markerEnd:g,markerStart:w,interactionWidth:E})})}var Qv=Lp({isInternal:!1}),Rp=Lp({isInternal:!0});Qv.displayName="BezierEdge";Rp.displayName="BezierEdgeInternal";var Zf={default:Rp,straight:Pp,step:Ip,smoothstep:Ap,simplebezier:Cp},Qf={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},ex=(e,n,t)=>t===le.Left?e-n:t===le.Right?e+n:e,tx=(e,n,t)=>t===le.Top?e-n:t===le.Bottom?e+n:e,ep="react-flow__edgeupdater";function tp({position:e,centerX:n,centerY:t,radius:r=10,onMouseDown:o,onMouseEnter:i,onMouseOut:s,type:l}){return(0,B.jsx)("circle",{onMouseDown:o,onMouseEnter:i,onMouseOut:s,className:Be([ep,`${ep}-${l}`]),cx:ex(n,r,e),cy:tx(t,r,e),r,stroke:"transparent",fill:"transparent"})}function nx({isReconnectable:e,reconnectRadius:n,edge:t,sourceX:r,sourceY:o,targetX:i,targetY:s,sourcePosition:l,targetPosition:c,onReconnect:u,onReconnectStart:p,onReconnectEnd:m,setReconnecting:f,setUpdateHover:h}){let y=De(),g=(k,N)=>{if(k.button!==0)return;let{autoPanOnConnect:C,domNode:A,connectionMode:M,connectionRadius:R,lib:X,onConnectStart:F,cancelConnection:G,nodeLookup:U,rfId:_,panBy:D,updateConnection:L}=y.getState(),H=N.type==="target",j=(J,re)=>{f(!1),m?.(J,t,N.type,re)},K=J=>u?.(t,J),Z=(J,re)=>{f(!0),p?.(k,t,N.type),F?.(J,re)};Rs.onPointerDown(k.nativeEvent,{autoPanOnConnect:C,connectionMode:M,connectionRadius:R,domNode:A,handleId:N.id,nodeId:N.nodeId,nodeLookup:U,isTarget:H,edgeUpdaterType:N.type,lib:X,flowId:_,cancelConnection:G,panBy:D,isValidConnection:(...J)=>y.getState().isValidConnection?.(...J)??!0,onConnect:K,onConnectStart:Z,onConnectEnd:(...J)=>y.getState().onConnectEnd?.(...J),onReconnectEnd:j,updateConnection:L,getTransform:()=>y.getState().transform,getFromHandle:()=>y.getState().connection.fromHandle,dragThreshold:y.getState().connectionDragThreshold,handleDomNode:k.currentTarget})},w=k=>g(k,{nodeId:t.target,id:t.targetHandle??null,type:"target"}),b=k=>g(k,{nodeId:t.source,id:t.sourceHandle??null,type:"source"}),E=()=>h(!0),v=()=>h(!1);return(0,B.jsxs)(B.Fragment,{children:[(e===!0||e==="source")&&(0,B.jsx)(tp,{position:l,centerX:r,centerY:o,radius:n,onMouseDown:w,onMouseEnter:E,onMouseOut:v,type:"source"}),(e===!0||e==="target")&&(0,B.jsx)(tp,{position:c,centerX:i,centerY:s,radius:n,onMouseDown:b,onMouseEnter:E,onMouseOut:v,type:"target"})]})}function rx({id:e,edgesFocusable:n,edgesReconnectable:t,elementsSelectable:r,onClick:o,onDoubleClick:i,onContextMenu:s,onMouseEnter:l,onMouseMove:c,onMouseLeave:u,reconnectRadius:p,onReconnect:m,onReconnectStart:f,onReconnectEnd:h,rfId:y,edgeTypes:g,noPanClassName:w,onError:b,disableKeyboardA11y:E}){let v=Ae(se=>se.edgeLookup.get(e)),k=Ae(se=>se.defaultEdgeOptions);v=k?{...k,...v}:v;let N=v.type||"default",C=g?.[N]||Zf[N];C===void 0&&(b?.("011",mt.error011(N)),N="default",C=g?.default||Zf.default);let A=!!(v.focusable||n&&typeof v.focusable>"u"),M=typeof m<"u"&&(v.reconnectable||t&&typeof v.reconnectable>"u"),R=!!(v.selectable||r&&typeof v.selectable>"u"),X=(0,z.useRef)(null),[F,G]=(0,z.useState)(!1),[U,_]=(0,z.useState)(!1),D=De(),{zIndex:L=v.zIndex,sourceX:H,sourceY:j,targetX:K,targetY:Z,sourcePosition:J,targetPosition:re}=Ae((0,z.useCallback)(se=>{let ae=se.nodeLookup.get(v.source),be=se.nodeLookup.get(v.target);if(!ae||!be)return Qf;let xe=ef({id:e,sourceNode:ae,targetNode:be,sourceHandle:v.sourceHandle||null,targetHandle:v.targetHandle||null,connectionMode:se.connectionMode,onError:b}),Se=Jd({selected:v.selected,zIndex:v.zIndex,sourceNode:ae,targetNode:be,elevateOnSelect:se.elevateEdgesOnSelect,zIndexMode:se.zIndexMode});return{...xe||Qf,zIndex:Se}},[v.source,v.target,v.sourceHandle,v.targetHandle,v.selected,v.zIndex,b]),$e),he=(0,z.useMemo)(()=>v.markerStart?`url('#${Ds(v.markerStart,y)}')`:void 0,[v.markerStart,y]),ie=(0,z.useMemo)(()=>v.markerEnd?`url('#${Ds(v.markerEnd,y)}')`:void 0,[v.markerEnd,y]);if(v.hidden||H===null||j===null||K===null||Z===null)return null;let pe=se=>{let{addSelectedEdges:ae,unselectNodesAndEdges:be,multiSelectionActive:xe}=D.getState();R&&(D.setState({nodesSelectionActive:!1}),v.selected&&xe?(be({nodes:[],edges:[v]}),X.current?.blur()):ae([e])),o&&o(se,v)},we=i?se=>{i(se,{...v})}:void 0,ue=s?se=>{s(se,{...v})}:void 0,Y=l?se=>{l(se,{...v})}:void 0,te=c?se=>{c(se,{...v})}:void 0,de=u?se=>{u(se,{...v})}:void 0,ge=se=>{if(!E&&Rl.includes(se.key)&&R){let{unselectNodesAndEdges:ae,addSelectedEdges:be}=D.getState();se.key==="Escape"?(X.current?.blur(),ae({edges:[v]})):be([e])}};return(0,B.jsx)("svg",{style:{zIndex:L},children:(0,B.jsxs)("g",{className:Be(["react-flow__edge",`react-flow__edge-${N}`,v.className,w,{selected:v.selected,animated:v.animated,inactive:!R&&!o,updating:F,selectable:R}]),onClick:pe,onDoubleClick:we,onContextMenu:ue,onMouseEnter:Y,onMouseMove:te,onMouseLeave:de,onKeyDown:A?ge:void 0,tabIndex:A?0:void 0,role:v.ariaRole??(A?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":v.ariaLabel===null?void 0:v.ariaLabel||`Edge from ${v.source} to ${v.target}`,"aria-describedby":A?`${cp}-${y}`:void 0,ref:X,...v.domAttributes,children:[!U&&(0,B.jsx)(C,{id:e,source:v.source,target:v.target,type:v.type,selected:v.selected,animated:v.animated,selectable:R,deletable:v.deletable??!0,label:v.label,labelStyle:v.labelStyle,labelShowBg:v.labelShowBg,labelBgStyle:v.labelBgStyle,labelBgPadding:v.labelBgPadding,labelBgBorderRadius:v.labelBgBorderRadius,sourceX:H,sourceY:j,targetX:K,targetY:Z,sourcePosition:J,targetPosition:re,data:v.data,style:v.style,sourceHandleId:v.sourceHandle,targetHandleId:v.targetHandle,markerStart:he,markerEnd:ie,pathOptions:"pathOptions"in v?v.pathOptions:void 0,interactionWidth:v.interactionWidth}),M&&(0,B.jsx)(nx,{edge:v,isReconnectable:M,reconnectRadius:p,onReconnect:m,onReconnectStart:f,onReconnectEnd:h,sourceX:H,sourceY:j,targetX:K,targetY:Z,sourcePosition:J,targetPosition:re,setUpdateHover:G,setReconnecting:_})]})})}var ox=(0,z.memo)(rx),ix=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function $p({defaultMarkerColor:e,onlyRenderVisibleElements:n,rfId:t,edgeTypes:r,noPanClassName:o,onReconnect:i,onEdgeContextMenu:s,onEdgeMouseEnter:l,onEdgeMouseMove:c,onEdgeMouseLeave:u,onEdgeClick:p,reconnectRadius:m,onEdgeDoubleClick:f,onReconnectStart:h,onReconnectEnd:y,disableKeyboardA11y:g}){let{edgesFocusable:w,edgesReconnectable:b,elementsSelectable:E,onError:v}=Ae(ix,$e),k=jv(n);return(0,B.jsxs)("div",{className:"react-flow__edges",children:[(0,B.jsx)(Gv,{defaultColor:e,rfId:t}),k.map(N=>(0,B.jsx)(ox,{id:N,edgesFocusable:w,edgesReconnectable:b,elementsSelectable:E,noPanClassName:o,onReconnect:i,onContextMenu:s,onMouseEnter:l,onMouseMove:c,onMouseLeave:u,onClick:p,reconnectRadius:m,onDoubleClick:f,onReconnectStart:h,onReconnectEnd:y,rfId:t,onError:v,edgeTypes:r,disableKeyboardA11y:g},N))]})}$p.displayName="EdgeRenderer";var sx=(0,z.memo)($p),np=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function ax({children:e}){let n=De(),t=(0,z.useRef)(null),[r]=(0,z.useState)(()=>n.getState().transform);return hp(()=>{let o=null,i=()=>{let s=n.getState().transform;o&&s[0]===o[0]&&s[1]===o[1]&&s[2]===o[2]||(o=s,t.current&&(t.current.style.transform=np(s)))};return i(),n.subscribe(i)},[n]),(0,B.jsx)("div",{ref:t,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:np(r)},children:e})}function lx(e){let n=Vo(),t=(0,z.useRef)(!1);(0,z.useEffect)(()=>{!t.current&&n.viewportInitialized&&e&&(setTimeout(()=>e(n),1),t.current=!0)},[e,n.viewportInitialized])}var cx=e=>e.panZoom?.syncViewport;function ux(e){let n=Ae(cx),t=De();return(0,z.useEffect)(()=>{e&&(n?.(e),t.setState({transform:[e.x,e.y,e.zoom]}))},[e,n]),null}function rp(e){return e.connection.inProgress?{...e.connection,to:Mr(e.connection.to,e.transform)}:{...e.connection}}function dx(e){return e?t=>{let r=rp(t);return e(r)}:rp}function fx(e){let n=dx(e);return Ae(n,$e)}var px=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function mx({containerStyle:e,style:n,type:t,component:r}){let{nodesConnectable:o,width:i,height:s,isValid:l,inProgress:c}=Ae(px,$e);return!(i&&o&&c)?null:(0,B.jsx)("svg",{style:e,width:i,height:s,className:"react-flow__connectionline react-flow__container",children:(0,B.jsx)("g",{className:Be(["react-flow__connection",Wl(l)]),children:(0,B.jsx)(Hp,{style:n,type:t,CustomComponent:r,isValid:l})})})}var Hp=({style:e,type:n=Zt.Bezier,CustomComponent:t,isValid:r})=>{let{inProgress:o,from:i,fromNode:s,fromHandle:l,fromPosition:c,to:u,toNode:p,toHandle:m,toPosition:f,pointer:h}=fx();if(!o)return;if(t)return(0,B.jsx)(t,{connectionLineType:n,connectionLineStyle:e,fromNode:s,fromHandle:l,fromX:i.x,fromY:i.y,toX:u.x,toY:u.y,fromPosition:c,toPosition:f,connectionStatus:Wl(r),toNode:p,toHandle:m,pointer:h});let y="",g={sourceX:i.x,sourceY:i.y,sourcePosition:c,targetX:u.x,targetY:u.y,targetPosition:f};switch(n){case Zt.Bezier:[y]=Os(g);break;case Zt.SimpleBezier:[y]=Ep(g);break;case Zt.Step:[y]=$o({...g,borderRadius:0});break;case Zt.SmoothStep:[y]=$o(g);break;default:[y]=Is(g)}return(0,B.jsx)("path",{d:y,fill:"none",className:"react-flow__connection-path",style:e})};Hp.displayName="ConnectionLine";var hx={};function op(e=hx){let n=(0,z.useRef)(e),t=De();(0,z.useEffect)(()=>{},[e])}function gx(){let e=De(),n=(0,z.useRef)(!1);(0,z.useEffect)(()=>{},[])}function Vp({nodeTypes:e,edgeTypes:n,onInit:t,onNodeClick:r,onEdgeClick:o,onNodeDoubleClick:i,onEdgeDoubleClick:s,onNodeMouseEnter:l,onNodeMouseMove:c,onNodeMouseLeave:u,onNodeContextMenu:p,onSelectionContextMenu:m,onSelectionStart:f,onSelectionEnd:h,connectionLineType:y,connectionLineStyle:g,connectionLineComponent:w,connectionLineContainerStyle:b,selectionKeyCode:E,selectionOnDrag:v,selectionMode:k,multiSelectionKeyCode:N,panActivationKeyCode:C,zoomActivationKeyCode:A,deleteKeyCode:M,onlyRenderVisibleElements:R,elementsSelectable:X,defaultViewport:F,translateExtent:G,minZoom:U,maxZoom:_,preventScrolling:D,defaultMarkerColor:L,zoomOnScroll:H,zoomOnPinch:j,panOnScroll:K,panOnScrollSpeed:Z,panOnScrollMode:J,zoomOnDoubleClick:re,panOnDrag:he,autoPanOnSelection:ie,onPaneClick:pe,onPaneMouseEnter:we,onPaneMouseMove:ue,onPaneMouseLeave:Y,onPaneScroll:te,onPaneContextMenu:de,paneClickDistance:ge,nodeClickDistance:se,onEdgeContextMenu:ae,onEdgeMouseEnter:be,onEdgeMouseMove:xe,onEdgeMouseLeave:Se,reconnectRadius:Pe,onReconnect:ct,onReconnectStart:ut,onReconnectEnd:ht,noDragClassName:nt,noWheelClassName:kt,noPanClassName:gt,disableKeyboardA11y:Qt,nodeExtent:He,rfId:dt,viewport:it,onViewportChange:St,nodesDraggable:Wn}){return op(e),op(n),gx(),lx(t),ux(it),(0,B.jsx)(Dv,{onPaneClick:pe,onPaneMouseEnter:we,onPaneMouseMove:ue,onPaneMouseLeave:Y,onPaneContextMenu:de,onPaneScroll:te,paneClickDistance:ge,deleteKeyCode:M,selectionKeyCode:E,selectionOnDrag:v,selectionMode:k,onSelectionStart:f,onSelectionEnd:h,multiSelectionKeyCode:N,panActivationKeyCode:C,zoomActivationKeyCode:A,elementsSelectable:X,zoomOnScroll:H,zoomOnPinch:j,zoomOnDoubleClick:re,panOnScroll:K,panOnScrollSpeed:Z,panOnScrollMode:J,panOnDrag:he,autoPanOnSelection:ie,defaultViewport:F,translateExtent:G,minZoom:U,maxZoom:_,onSelectionContextMenu:m,preventScrolling:D,noDragClassName:nt,noWheelClassName:kt,noPanClassName:gt,disableKeyboardA11y:Qt,onViewportChange:St,isControlledViewport:!!it,children:(0,B.jsxs)(ax,{children:[(0,B.jsx)(sx,{edgeTypes:n,onEdgeClick:o,onEdgeDoubleClick:s,onReconnect:ct,onReconnectStart:ut,onReconnectEnd:ht,onlyRenderVisibleElements:R,onEdgeContextMenu:ae,onEdgeMouseEnter:be,onEdgeMouseMove:xe,onEdgeMouseLeave:Se,reconnectRadius:Pe,defaultMarkerColor:L,noPanClassName:gt,disableKeyboardA11y:Qt,rfId:dt}),(0,B.jsx)(mx,{style:g,type:y,component:w,containerStyle:b}),(0,B.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,B.jsx)(Fv,{nodeTypes:e,onNodeClick:r,onNodeDoubleClick:i,onNodeMouseEnter:l,onNodeMouseMove:c,onNodeMouseLeave:u,onNodeContextMenu:p,nodeClickDistance:se,onlyRenderVisibleElements:R,noPanClassName:gt,noDragClassName:nt,disableKeyboardA11y:Qt,nodeExtent:He,rfId:dt,nodesDraggable:Wn}),(0,B.jsx)("div",{className:"react-flow__viewport-portal"})]})})}Vp.displayName="GraphView";var wx=(0,z.memo)(Vp),bx=ql("React Flow","https://reactflow.dev/"),ip=({nodes:e,edges:n,defaultNodes:t,defaultEdges:r,width:o,height:i,fitView:s,fitViewOptions:l,minZoom:c=.5,maxZoom:u=2,nodeOrigin:p,nodeExtent:m,zIndexMode:f="basic"}={})=>{let h=new Map,y=new Map,g=new Map,w=new Map,b=r??n??[],E=t??e??[],v=p??[0,0],k=m??Er;oc(g,w,b);let{nodesInitialized:N}=Ps(E,h,y,{nodeOrigin:v,nodeExtent:k,zIndexMode:f}),C=[0,0,1];if(s&&o&&i){let A=_r(h,{filter:F=>!!((F.width||F.initialWidth)&&(F.height||F.initialHeight))}),{x:M,y:R,zoom:X}=Ro(A,o,i,c,u,l?.padding??.1);C=[M,R,X]}return{rfId:"1",width:o??0,height:i??0,transform:C,nodes:E,nodesInitialized:N,nodeLookup:h,parentLookup:y,edges:b,edgeLookup:w,connectionLookup:g,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:t!==void 0,hasDefaultEdges:r!==void 0,panZoom:null,minZoom:c,maxZoom:u,translateExtent:Er,nodeExtent:k,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:kn.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:v,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:s??!1,fitViewOptions:l,fitViewResolver:null,connection:{...Hl},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:bx,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:$l,zIndexMode:f,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},yx=({nodes:e,edges:n,defaultNodes:t,defaultEdges:r,width:o,height:i,fitView:s,fitViewOptions:l,minZoom:c,maxZoom:u,nodeOrigin:p,nodeExtent:m,zIndexMode:f})=>Pf((h,y)=>{async function g(){let{nodeLookup:w,panZoom:b,fitViewOptions:E,fitViewResolver:v,width:k,height:N,minZoom:C,maxZoom:A}=y();b&&(await qd({nodes:w,width:k,height:N,panZoom:b,minZoom:C,maxZoom:A},E),v?.resolve(!0),h({fitViewResolver:null}))}return{...ip({nodes:e,edges:n,width:o,height:i,fitView:s,fitViewOptions:l,minZoom:c,maxZoom:u,nodeOrigin:p,nodeExtent:m,defaultNodes:t,defaultEdges:r,zIndexMode:f}),setNodes:w=>{let{nodeLookup:b,parentLookup:E,nodeOrigin:v,nodeExtent:k,elevateNodesOnSelect:N,fitViewQueued:C,zIndexMode:A,nodesSelectionActive:M}=y(),{nodesInitialized:R,hasSelectedNodes:X}=Ps(w,b,E,{nodeOrigin:v,nodeExtent:k,elevateNodesOnSelect:N,checkEquality:!0,zIndexMode:A}),F=M&&X;C&&R?(g(),h({nodes:w,nodesInitialized:R,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:F})):h({nodes:w,nodesInitialized:R,nodesSelectionActive:F})},setEdges:w=>{let{connectionLookup:b,edgeLookup:E}=y();oc(b,E,w),h({edges:w})},setDefaultNodesAndEdges:(w,b)=>{if(w){let{setNodes:E}=y();E(w),h({hasDefaultNodes:!0})}if(b){let{setEdges:E}=y();E(b),h({hasDefaultEdges:!0})}},updateNodeInternals:w=>{let{triggerNodeChanges:b,nodeLookup:E,parentLookup:v,domNode:k,nodeOrigin:N,nodeExtent:C,debug:A,fitViewQueued:M,zIndexMode:R}=y(),{changes:X,updatedInternals:F}=sf(w,E,v,k,N,C,R);F&&(rf(E,v,{nodeOrigin:N,nodeExtent:C,zIndexMode:R}),M?(g(),h({fitViewQueued:!1,fitViewOptions:void 0})):h({}),X?.length>0&&(A&&console.log("React Flow: trigger node changes",X),b?.(X)))},updateNodePositions:(w,b=!1)=>{let E=[],v=[],{nodeLookup:k,triggerNodeChanges:N,connection:C,updateConnection:A,onNodesChangeMiddlewareMap:M}=y();for(let[R,X]of w){let F=k.get(R),G=!!(F?.expandParent&&F?.parentId&&X?.position),U={id:R,type:"position",position:G?{x:Math.max(0,X.position.x),y:Math.max(0,X.position.y)}:X.position,dragging:b};if(F&&C.inProgress&&C.fromNode.id===F.id){let _=Sn(F,C.fromHandle,le.Left,!0);A({...C,from:_})}G&&F.parentId&&E.push({id:R,parentId:F.parentId,rect:{...X.internals.positionAbsolute,width:X.measured.width??0,height:X.measured.height??0}}),v.push(U)}if(E.length>0){let{parentLookup:R,nodeOrigin:X}=y(),F=Ls(E,k,R,X);v.push(...F)}for(let R of M.values())v=R(v);N(v)},triggerNodeChanges:w=>{let{onNodesChange:b,setNodes:E,nodes:v,hasDefaultNodes:k,debug:N}=y();if(w?.length){if(k){let C=fp(w,v);E(C)}N&&console.log("React Flow: trigger node changes",w),b?.(w)}},triggerEdgeChanges:w=>{let{onEdgesChange:b,setEdges:E,edges:v,hasDefaultEdges:k,debug:N}=y();if(w?.length){if(k){let C=pp(w,v);E(C)}N&&console.log("React Flow: trigger edge changes",w),b?.(w)}},addSelectedNodes:w=>{let{multiSelectionActive:b,edgeLookup:E,nodeLookup:v,triggerNodeChanges:k,triggerEdgeChanges:N}=y();if(b){let C=w.map(A=>Gn(A,!0));k(C);return}k(Ir(v,new Set([...w]))),N(Ir(E))},addSelectedEdges:w=>{let{multiSelectionActive:b,edgeLookup:E,nodeLookup:v,triggerNodeChanges:k,triggerEdgeChanges:N}=y();if(b){let C=w.map(A=>Gn(A,!0));N(C);return}N(Ir(E,new Set([...w]))),k(Ir(v,new Set))},unselectNodesAndEdges:({nodes:w,edges:b}={})=>{let{edges:E,nodes:v,nodeLookup:k,triggerNodeChanges:N,triggerEdgeChanges:C}=y(),A=w||v,M=b||E,R=[];for(let F of A)F.selected&&R.push(Gn(F.id,!1));let X=[];for(let F of M)F.selected&&X.push(Gn(F.id,!1));N(R),C(X)},setMinZoom:w=>{let{panZoom:b,maxZoom:E}=y();b?.setScaleExtent([w,E]),h({minZoom:w})},setMaxZoom:w=>{let{panZoom:b,minZoom:E}=y();b?.setScaleExtent([E,w]),h({maxZoom:w})},setTranslateExtent:w=>{y().panZoom?.setTranslateExtent(w),h({translateExtent:w})},resetSelectedElements:()=>{let{edges:w,nodes:b,triggerNodeChanges:E,triggerEdgeChanges:v,elementsSelectable:k}=y();if(!k)return;let N=b.reduce((A,M)=>M.selected?[...A,Gn(M.id,!1)]:A,[]),C=w.reduce((A,M)=>M.selected?[...A,Gn(M.id,!1)]:A,[]);E(N),v(C)},setNodeExtent:w=>{let{nodes:b,nodeLookup:E,parentLookup:v,nodeOrigin:k,elevateNodesOnSelect:N,nodeExtent:C,zIndexMode:A}=y();w[0][0]===C[0][0]&&w[0][1]===C[0][1]&&w[1][0]===C[1][0]&&w[1][1]===C[1][1]||(Ps(b,E,v,{nodeOrigin:k,nodeExtent:w,elevateNodesOnSelect:N,checkEquality:!1,zIndexMode:A}),h({nodeExtent:w}))},panBy:w=>{let{transform:b,width:E,height:v,panZoom:k,translateExtent:N}=y();return af({delta:w,panZoom:k,transform:b,translateExtent:N,width:E,height:v})},setCenter:async(w,b,E)=>{let{width:v,height:k,maxZoom:N,panZoom:C}=y();if(!C)return!1;let A=typeof E?.zoom<"u"?E.zoom:N;return await C.setViewport({x:v/2-w*A,y:k/2-b*A,zoom:A},{duration:E?.duration,ease:E?.ease,interpolate:E?.interpolate}),!0},cancelConnection:()=>{h({connection:{...Hl}})},updateConnection:w=>{h({connection:w})},reset:()=>h({...ip()})}},Object.is);function fc({initialNodes:e,initialEdges:n,defaultNodes:t,defaultEdges:r,initialWidth:o,initialHeight:i,initialMinZoom:s,initialMaxZoom:l,initialFitViewOptions:c,fitView:u,nodeOrigin:p,nodeExtent:m,zIndexMode:f,children:h}){let[y]=(0,z.useState)(()=>yx({nodes:e,edges:n,defaultNodes:t,defaultEdges:r,width:o,height:i,fitView:u,minZoom:s,maxZoom:l,fitViewOptions:c,nodeOrigin:p,nodeExtent:m,zIndexMode:f}));return(0,B.jsx)(R0,{value:y,children:(0,B.jsx)(iv,{children:(0,B.jsx)(vv,{children:h})})})}function vx({children:e,nodes:n,edges:t,defaultNodes:r,defaultEdges:o,width:i,height:s,fitView:l,fitViewOptions:c,minZoom:u,maxZoom:p,nodeOrigin:m,nodeExtent:f,zIndexMode:h}){return(0,z.useContext)(Fs)?(0,B.jsx)(B.Fragment,{children:e}):(0,B.jsx)(fc,{initialNodes:n,initialEdges:t,defaultNodes:r,defaultEdges:o,initialWidth:i,initialHeight:s,fitView:l,initialFitViewOptions:c,initialMinZoom:u,initialMaxZoom:p,nodeOrigin:m,nodeExtent:f,zIndexMode:h,children:e})}var xx={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function kx({nodes:e,edges:n,defaultNodes:t,defaultEdges:r,className:o,nodeTypes:i,edgeTypes:s,onNodeClick:l,onEdgeClick:c,onInit:u,onMove:p,onMoveStart:m,onMoveEnd:f,onConnect:h,onConnectStart:y,onConnectEnd:g,onClickConnectStart:w,onClickConnectEnd:b,onNodeMouseEnter:E,onNodeMouseMove:v,onNodeMouseLeave:k,onNodeContextMenu:N,onNodeDoubleClick:C,onNodeDragStart:A,onNodeDrag:M,onNodeDragStop:R,onNodesDelete:X,onEdgesDelete:F,onDelete:G,onSelectionChange:U,onSelectionDragStart:_,onSelectionDrag:D,onSelectionDragStop:L,onSelectionContextMenu:H,onSelectionStart:j,onSelectionEnd:K,onBeforeDelete:Z,connectionMode:J,connectionLineType:re=Zt.Bezier,connectionLineStyle:he,connectionLineComponent:ie,connectionLineContainerStyle:pe,deleteKeyCode:we="Backspace",selectionKeyCode:ue="Shift",selectionOnDrag:Y=!1,selectionMode:te=Kn.Full,panActivationKeyCode:de="Space",multiSelectionKeyCode:ge=Ar()?"Meta":"Control",zoomActivationKeyCode:se=Ar()?"Meta":"Control",snapToGrid:ae,snapGrid:be,onlyRenderVisibleElements:xe=!1,selectNodesOnDrag:Se,nodesDraggable:Pe,autoPanOnNodeFocus:ct,nodesConnectable:ut,nodesFocusable:ht,nodeOrigin:nt=up,edgesFocusable:kt,edgesReconnectable:gt,elementsSelectable:Qt=!0,defaultViewport:He=W0,minZoom:dt=.5,maxZoom:it=2,translateExtent:St=Er,preventScrolling:Wn=!0,nodeExtent:Pr,defaultMarkerColor:jo="#b1b1b7",zoomOnScroll:Lr=!0,zoomOnPinch:Cn=!0,panOnScroll:Rr=!1,panOnScrollSpeed:$r=.5,panOnScrollMode:Ve=un.Free,zoomOnDoubleClick:na=!0,panOnDrag:Ko=!0,onPaneClick:qo,onPaneMouseEnter:Uo,onPaneMouseMove:Yo,onPaneMouseLeave:Hr,onPaneScroll:Vr,onPaneContextMenu:Xn,paneClickDistance:ra=1,nodeClickDistance:Go=0,children:Wo,onReconnect:Ie,onReconnectStart:Jn,onReconnectEnd:Xo,onEdgeContextMenu:Jo,onEdgeDoubleClick:oa,onEdgeMouseEnter:zr,onEdgeMouseMove:Ke,onEdgeMouseLeave:wt,reconnectRadius:Zo=10,onNodesChange:Le,onEdgesChange:Br,noDragClassName:Qo="nodrag",noWheelClassName:Fr="nowheel",noPanClassName:jr="nopan",fitView:Zn,fitViewOptions:Qn,connectOnClick:Kr,attributionPosition:qr,proOptions:Ur,defaultEdgeOptions:ia,elevateNodesOnSelect:Yr=!0,elevateEdgesOnSelect:sa=!1,disableKeyboardA11y:Nt=!1,autoPanOnConnect:Tn,autoPanOnNodeDrag:ei,autoPanOnSelection:ti=!0,autoPanSpeed:ni,connectionRadius:ri,isValidConnection:Gr,onError:Re,style:oi,id:Mn,nodeDragThreshold:ii,connectionDragThreshold:An,viewport:Bt,onViewportChange:rt,width:On,height:Je,colorMode:Me="light",debug:aa,onScroll:si,ariaLabelConfig:la,zIndexMode:In="basic",...ca},ai){let Wr=Mn||"1",Xe=Q0(Me),I=(0,z.useCallback)(qe=>{qe.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),si?.(qe)},[si]);return(0,B.jsx)("div",{"data-testid":"rf__wrapper",...ca,onScroll:I,style:{...oi,...xx},ref:ai,className:Be(["react-flow",o,Xe]),id:Mn,role:"application",children:(0,B.jsxs)(vx,{nodes:e,edges:n,width:On,height:Je,fitView:Zn,fitViewOptions:Qn,minZoom:dt,maxZoom:it,nodeOrigin:nt,nodeExtent:Pr,zIndexMode:In,children:[(0,B.jsx)(Z0,{nodes:e,edges:n,defaultNodes:t,defaultEdges:r,onConnect:h,onConnectStart:y,onConnectEnd:g,onClickConnectStart:w,onClickConnectEnd:b,nodesDraggable:Pe,autoPanOnNodeFocus:ct,nodesConnectable:ut,nodesFocusable:ht,edgesFocusable:kt,edgesReconnectable:gt,elementsSelectable:Qt,elevateNodesOnSelect:Yr,elevateEdgesOnSelect:sa,minZoom:dt,maxZoom:it,nodeExtent:Pr,onNodesChange:Le,onEdgesChange:Br,snapToGrid:ae,snapGrid:be,connectionMode:J,translateExtent:St,connectOnClick:Kr,defaultEdgeOptions:ia,fitView:Zn,fitViewOptions:Qn,onNodesDelete:X,onEdgesDelete:F,onDelete:G,onNodeDragStart:A,onNodeDrag:M,onNodeDragStop:R,onSelectionDrag:D,onSelectionDragStart:_,onSelectionDragStop:L,onMove:p,onMoveStart:m,onMoveEnd:f,noPanClassName:jr,nodeOrigin:nt,rfId:Wr,autoPanOnConnect:Tn,autoPanOnNodeDrag:ei,autoPanSpeed:ni,onError:Re,connectionRadius:ri,isValidConnection:Gr,selectNodesOnDrag:Se,nodeDragThreshold:ii,connectionDragThreshold:An,onBeforeDelete:Z,debug:aa,ariaLabelConfig:la,zIndexMode:In}),(0,B.jsx)(wx,{onInit:u,onNodeClick:l,onEdgeClick:c,onNodeMouseEnter:E,onNodeMouseMove:v,onNodeMouseLeave:k,onNodeContextMenu:N,onNodeDoubleClick:C,nodeTypes:i,edgeTypes:s,connectionLineType:re,connectionLineStyle:he,connectionLineComponent:ie,connectionLineContainerStyle:pe,selectionKeyCode:ue,selectionOnDrag:Y,selectionMode:te,deleteKeyCode:we,multiSelectionKeyCode:ge,panActivationKeyCode:de,zoomActivationKeyCode:se,onlyRenderVisibleElements:xe,defaultViewport:He,translateExtent:St,minZoom:dt,maxZoom:it,preventScrolling:Wn,zoomOnScroll:Lr,zoomOnPinch:Cn,zoomOnDoubleClick:na,panOnScroll:Rr,panOnScrollSpeed:$r,panOnScrollMode:Ve,panOnDrag:Ko,autoPanOnSelection:ti,onPaneClick:qo,onPaneMouseEnter:Uo,onPaneMouseMove:Yo,onPaneMouseLeave:Hr,onPaneScroll:Vr,onPaneContextMenu:Xn,paneClickDistance:ra,nodeClickDistance:Go,onSelectionContextMenu:H,onSelectionStart:j,onSelectionEnd:K,onReconnect:Ie,onReconnectStart:Jn,onReconnectEnd:Xo,onEdgeContextMenu:Jo,onEdgeDoubleClick:oa,onEdgeMouseEnter:zr,onEdgeMouseMove:Ke,onEdgeMouseLeave:wt,reconnectRadius:Zo,defaultMarkerColor:jo,noDragClassName:Qo,noWheelClassName:Fr,noPanClassName:jr,rfId:Wr,disableKeyboardA11y:Nt,nodeExtent:Pr,viewport:Bt,onViewportChange:rt,nodesDraggable:Pe}),(0,B.jsx)(G0,{onSelectionChange:U}),Wo,(0,B.jsx)(j0,{proOptions:Ur,position:qr}),(0,B.jsx)(F0,{rfId:Wr,disableKeyboardA11y:Nt})]})})}var zp=mp(kx);function Bp(){let e=De();return(0,z.useCallback)(n=>{let{domNode:t,updateNodeInternals:r}=e.getState(),o=Array.isArray(n)?n:[n],i=new Map;o.forEach(s=>{let l=t?.querySelector(`.react-flow__node[data-id="${s}"]`);l&&i.set(s,{id:s,nodeElement:l,force:!0})}),requestAnimationFrame(()=>r(i,{triggerFitView:!1}))},[])}function Fp(e){let[n,t]=(0,z.useState)(e),r=(0,z.useCallback)(o=>t(i=>fp(o,i)),[]);return[n,t,r]}function jp(e){let[n,t]=(0,z.useState)(e),r=(0,z.useCallback)(o=>t(i=>pp(o,i)),[]);return[n,t,r]}var TT=mt.error014();function Sx({dimensions:e,lineWidth:n,variant:t,className:r}){return(0,B.jsx)("path",{strokeWidth:n,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:Be(["react-flow__background-pattern",t,r])})}function Nx({radius:e,className:n}){return(0,B.jsx)("circle",{cx:e,cy:e,r:e,className:Be(["react-flow__background-pattern","dots",n])})}var En;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(En||(En={}));var Ex={[En.Dots]:1,[En.Lines]:1,[En.Cross]:6},_x=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function Kp({id:e,variant:n=En.Dots,gap:t=20,size:r,lineWidth:o=1,offset:i=0,color:s,bgColor:l,style:c,className:u,patternClassName:p}){let m=(0,z.useRef)(null),{transform:f,patternId:h}=Ae(_x,$e),y=r||Ex[n],g=n===En.Dots,w=n===En.Cross,b=Array.isArray(t)?t:[t,t],E=[b[0]*f[2]||1,b[1]*f[2]||1],v=y*f[2],k=Array.isArray(i)?i:[i,i],N=w?[v,v]:E,C=[k[0]*f[2]+N[0]/2,k[1]*f[2]+N[1]/2],A=`${h}${e||""}`;return(0,B.jsxs)("svg",{className:Be(["react-flow__background",u]),style:{...c,...Ks,"--xy-background-color-props":l,"--xy-background-pattern-color-props":s},ref:m,"data-testid":"rf__background",children:[(0,B.jsx)("pattern",{id:A,x:f[0]%E[0],y:f[1]%E[1],width:E[0],height:E[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${C[0]},-${C[1]})`,children:g?(0,B.jsx)(Nx,{radius:v/2,className:p}):(0,B.jsx)(Sx,{dimensions:N,lineWidth:o,variant:n,className:p})}),(0,B.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${A})`})]})}Kp.displayName="Background";var qp=(0,z.memo)(Kp);function Cx(){return(0,B.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,B.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function Tx(){return(0,B.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,B.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function Mx(){return(0,B.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,B.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function Ax(){return(0,B.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,B.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function Ox(){return(0,B.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,B.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function zs({children:e,className:n,...t}){return(0,B.jsx)("button",{type:"button",className:Be(["react-flow__controls-button",n]),...t,children:e})}var Ix=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function Up({style:e,showZoom:n=!0,showFitView:t=!0,showInteractive:r=!0,fitViewOptions:o,onZoomIn:i,onZoomOut:s,onFitView:l,onInteractiveChange:c,className:u,children:p,position:m="bottom-left",orientation:f="vertical","aria-label":h}){let y=De(),{isInteractive:g,minZoomReached:w,maxZoomReached:b,ariaLabelConfig:E}=Ae(Ix,$e),{zoomIn:v,zoomOut:k,fitView:N}=Vo(),C=()=>{v(),i?.()},A=()=>{k(),s?.()},M=()=>{N(o),l?.()},R=()=>{y.setState({nodesDraggable:!g,nodesConnectable:!g,elementsSelectable:!g}),c?.(!g)};return(0,B.jsxs)(js,{className:Be(["react-flow__controls",f==="horizontal"?"horizontal":"vertical",u]),position:m,style:e,"data-testid":"rf__controls","aria-label":h??E["controls.ariaLabel"],children:[n&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(zs,{onClick:C,className:"react-flow__controls-zoomin",title:E["controls.zoomIn.ariaLabel"],"aria-label":E["controls.zoomIn.ariaLabel"],disabled:b,children:(0,B.jsx)(Cx,{})}),(0,B.jsx)(zs,{onClick:A,className:"react-flow__controls-zoomout",title:E["controls.zoomOut.ariaLabel"],"aria-label":E["controls.zoomOut.ariaLabel"],disabled:w,children:(0,B.jsx)(Tx,{})})]}),t&&(0,B.jsx)(zs,{className:"react-flow__controls-fitview",onClick:M,title:E["controls.fitView.ariaLabel"],"aria-label":E["controls.fitView.ariaLabel"],children:(0,B.jsx)(Mx,{})}),r&&(0,B.jsx)(zs,{className:"react-flow__controls-interactive",onClick:R,title:E["controls.interactive.ariaLabel"],"aria-label":E["controls.interactive.ariaLabel"],children:g?(0,B.jsx)(Ox,{}):(0,B.jsx)(Ax,{})}),p]})}Up.displayName="Controls";var Yp=(0,z.memo)(Up);function Dx({id:e,x:n,y:t,width:r,height:o,style:i,color:s,strokeColor:l,strokeWidth:c,className:u,borderRadius:p,shapeRendering:m,selected:f,onClick:h}){let{background:y,backgroundColor:g}=i||{},w=s||y||g;return(0,B.jsx)("rect",{className:Be(["react-flow__minimap-node",{selected:f},u]),x:n,y:t,rx:p,ry:p,width:r,height:o,style:{fill:w,stroke:l,strokeWidth:c},shapeRendering:m,onClick:h?b=>h(b,e):void 0})}var Px=(0,z.memo)(Dx),Lx=e=>e.nodes.map(n=>n.id),lc=e=>e instanceof Function?e:()=>e;function Rx({nodeStrokeColor:e,nodeColor:n,nodeClassName:t="",nodeBorderRadius:r=5,nodeStrokeWidth:o,nodeComponent:i=Px,onClick:s}){let l=Ae(Lx,$e),c=lc(n),u=lc(e),p=lc(t),m=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,B.jsx)(B.Fragment,{children:l.map(f=>(0,B.jsx)(Hx,{id:f,nodeColorFunc:c,nodeStrokeColorFunc:u,nodeClassNameFunc:p,nodeBorderRadius:r,nodeStrokeWidth:o,NodeComponent:i,onClick:s,shapeRendering:m},f))})}function $x({id:e,nodeColorFunc:n,nodeStrokeColorFunc:t,nodeClassNameFunc:r,nodeBorderRadius:o,nodeStrokeWidth:i,shapeRendering:s,NodeComponent:l,onClick:c}){let{node:u,x:p,y:m,width:f,height:h}=Ae(y=>{let g=y.nodeLookup.get(e);if(!g)return{node:void 0,x:0,y:0,width:0,height:0};let w=g.internals.userNode,{x:b,y:E}=g.internals.positionAbsolute,{width:v,height:k}=xt(w);return{node:w,x:b,y:E,width:v,height:k}},$e);return!u||u.hidden||!Ul(u)?null:(0,B.jsx)(l,{x:p,y:m,width:f,height:h,style:u.style,selected:!!u.selected,className:r(u),color:n(u),borderRadius:o,strokeColor:t(u),strokeWidth:i,shapeRendering:s,onClick:c,id:u.id})}var Hx=(0,z.memo)($x),Vx=(0,z.memo)(Rx),zx=200,Bx=150,Fx=e=>!e.hidden,jx=e=>{let n={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},t=!1;for(let r of e.nodeLookup.values())if(!r.hidden){t=!0;break}return{viewBB:n,boundingRect:t?jl(_r(e.nodeLookup,{filter:Fx}),n):n,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},sp=(e,n)=>e.x===n.x&&e.y===n.y&&e.width===n.width&&e.height===n.height,Kx=(e,n)=>sp(e.viewBB,n.viewBB)&&sp(e.boundingRect,n.boundingRect)&&e.rfId===n.rfId&&e.panZoom===n.panZoom&&e.translateExtent===n.translateExtent&&e.flowWidth===n.flowWidth&&e.flowHeight===n.flowHeight&&e.ariaLabelConfig===n.ariaLabelConfig,qx="react-flow__minimap-desc";function Gp({style:e,className:n,nodeStrokeColor:t,nodeColor:r,nodeClassName:o="",nodeBorderRadius:i=5,nodeStrokeWidth:s,nodeComponent:l,bgColor:c,maskColor:u,maskStrokeColor:p,maskStrokeWidth:m,position:f="bottom-right",onClick:h,onNodeClick:y,pannable:g=!1,zoomable:w=!1,ariaLabel:b,inversePan:E,zoomStep:v=1,offsetScale:k=5}){let N=De(),C=(0,z.useRef)(null),{boundingRect:A,panZoom:M,viewBB:R,rfId:X,translateExtent:F,flowWidth:G,flowHeight:U,ariaLabelConfig:_}=Ae(jx,Kx),D=e?.width??zx,L=e?.height??Bx,H=A.width/D,j=A.height/L,K=Math.max(H,j),Z=K*D,J=K*L,re=k*K,he=A.x-(Z-A.width)/2-re,ie=A.y-(J-A.height)/2-re,pe=Z+re*2,we=J+re*2,ue=`${qx}-${X}`,Y=(0,z.useRef)(0),te=(0,z.useRef)();Y.current=K,(0,z.useEffect)(()=>{let be=N.getState().panZoom;if(C.current&&be)return te.current=mf({domNode:C.current,panZoom:be,getTransform:()=>N.getState().transform,getViewScale:()=>Y.current}),()=>{te.current?.destroy()}},[M]),(0,z.useEffect)(()=>{te.current?.update({translateExtent:F,width:G,height:U,inversePan:E,pannable:g,zoomStep:v,zoomable:w})},[g,w,E,v,F,G,U]);let de=h?be=>{let[xe,Se]=te.current?.pointer(be)||[0,0];h(be,{x:xe,y:Se})}:void 0,ge=(0,z.useCallback)((be,xe)=>{let Se=N.getState().nodeLookup.get(xe).internals.userNode;y?.(be,Se)},[y]),se=y?ge:void 0,ae=b??_["minimap.ariaLabel"];return(0,B.jsx)(js,{position:f,style:{...e,"--xy-minimap-background-color-props":typeof c=="string"?c:void 0,"--xy-minimap-mask-background-color-props":typeof u=="string"?u:void 0,"--xy-minimap-mask-stroke-color-props":typeof p=="string"?p:void 0,"--xy-minimap-mask-stroke-width-props":typeof m=="number"?m*K:void 0,"--xy-minimap-node-background-color-props":typeof r=="string"?r:void 0,"--xy-minimap-node-stroke-color-props":typeof t=="string"?t:void 0,"--xy-minimap-node-stroke-width-props":typeof s=="number"?s:void 0},className:Be(["react-flow__minimap",n]),"data-testid":"rf__minimap",children:(0,B.jsxs)("svg",{width:D,height:L,viewBox:`${he} ${ie} ${pe} ${we}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":ue,ref:C,onClick:de,children:[ae&&(0,B.jsx)("title",{id:ue,children:ae}),(0,B.jsx)(Vx,{onClick:se,nodeColor:r,nodeStrokeColor:t,nodeBorderRadius:i,nodeClassName:o,nodeStrokeWidth:s,nodeComponent:l}),(0,B.jsx)("path",{className:"react-flow__minimap-mask",d:`M${he-re},${ie-re}h${pe+re*2}v${we+re*2}h${-pe-re*2}z
        M${R.x},${R.y}h${R.width}v${R.height}h${-R.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}Gp.displayName="MiniMap";var MT=(0,z.memo)(Gp),Ux=e=>n=>e?`${Math.max(1/n.transform[2],1)}`:void 0,Yx={[Nn.Line]:"right",[Nn.Handle]:"bottom-right"};function Gx({nodeId:e,position:n,variant:t=Nn.Handle,className:r,style:o=void 0,children:i,color:s,minWidth:l=10,minHeight:c=10,maxWidth:u=Number.MAX_VALUE,maxHeight:p=Number.MAX_VALUE,keepAspectRatio:m=!1,resizeDirection:f,autoScale:h=!0,shouldResize:y,onResizeStart:g,onResize:w,onResizeEnd:b}){let E=yp(),v=typeof e=="string"?e:E,k=De(),N=(0,z.useRef)(null),C=t===Nn.Handle,A=Ae((0,z.useCallback)(Ux(C&&h),[C,h]),$e),M=(0,z.useRef)(null),R=n??Yx[t];(0,z.useEffect)(()=>{if(!(!N.current||!v))return M.current||(M.current=yf({domNode:N.current,nodeId:v,getStoreItems:()=>{let{nodeLookup:F,transform:G,snapGrid:U,snapToGrid:_,nodeOrigin:D,domNode:L}=k.getState();return{nodeLookup:F,transform:G,snapGrid:U,snapToGrid:_,nodeOrigin:D,paneDomNode:L}},onChange:(F,G)=>{let{triggerNodeChanges:U,nodeLookup:_,parentLookup:D,nodeOrigin:L}=k.getState(),H=[],j={x:F.x,y:F.y},K=_.get(v);if(K&&K.expandParent&&K.parentId){let Z=K.origin??L,J=F.width??K.measured.width??0,re=F.height??K.measured.height??0,he={id:K.id,parentId:K.parentId,rect:{width:J,height:re,...Yl({x:F.x??K.position.x,y:F.y??K.position.y},{width:J,height:re},K.parentId,_,Z)}},ie=Ls([he],_,D,L);H.push(...ie),j.x=F.x?Math.max(Z[0]*J,F.x):void 0,j.y=F.y?Math.max(Z[1]*re,F.y):void 0}if(j.x!==void 0&&j.y!==void 0){let Z={id:v,type:"position",position:{...j}};H.push(Z)}if(F.width!==void 0&&F.height!==void 0){let J={id:v,type:"dimensions",resizing:!0,setAttributes:f?f==="horizontal"?"width":"height":!0,dimensions:{width:F.width,height:F.height}};H.push(J)}for(let Z of G){let J={...Z,type:"position"};H.push(J)}U(H)},onEnd:({width:F,height:G})=>{let U={id:v,type:"dimensions",resizing:!1,dimensions:{width:F,height:G}};k.getState().triggerNodeChanges([U])}})),M.current.update({controlPosition:R,boundaries:{minWidth:l,minHeight:c,maxWidth:u,maxHeight:p},keepAspectRatio:m,resizeDirection:f,onResizeStart:g,onResize:w,onResizeEnd:b,shouldResize:y}),()=>{M.current?.destroy()}},[R,l,c,u,p,m,g,w,b,y]);let X=R.split("-");return(0,B.jsx)("div",{className:Be(["react-flow__resize-control","nodrag",...X,t,r]),ref:N,style:{...o,scale:A,...s&&{[C?"backgroundColor":"borderColor"]:s}},children:i})}var AT=(0,z.memo)(Gx);var Wp=`/* this gets exported as style.css and can be used for the default theming */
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
`;var Xp=`/* DSH Workflow Canvas \u2014 client styles. Colors come from DSH theme tokens (--dsw-alias-*). */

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
`;var Jp=["start","end","answer","llm","template-transform","if-else","variable-assigner","code","http","agent","tool","question-classifier","parameter-extractor","variable-aggregator","document-extractor","list-operator","knowledge-retrieval"],Zp=["equals","notEquals","contains","notContains","startsWith","endsWith","isEmpty","isNotEmpty","gt","lt","gte","lte"],Qp=["system","user","assistant"];var em=["string","number","boolean","array[string]","array[number]","array[object]","array[boolean]"];var tm=["string","number","boolean","file"],zo=["contains","not contains","start with","end with","is","is not","empty","not empty","in","not in"],Us=["=","\u2260","<",">","\u2265","\u2264"],LT=[...zo,...Us],Ys=["name","type","extension","mime_type","url","related_id","transfer_method","size"],nm=["name","extension","mime_type","url","related_id"],pc=["type","transfer_method"],mc=["any","string","number","integer","secret","boolean","object","file","array","array[string]","array[number]","array[object]","array[boolean]","array[file]","array[any]"],rm=50,hc=20,om=["llm","http","code","agent","tool"],im=["string","number","boolean","object","array[string]","array[number]","array[boolean]","array[object]","array[file]"],zt={maxRetries:3,retryIntervalMs:1e3,backoffMultiplier:2,backoffMaxIntervalMs:1e4},sm=["string","number","integer","boolean","object","file","array[string]","array[number]","array[object]","array[boolean]","array[file]"],am=["GET","POST","PUT","PATCH","DELETE","HEAD"],Jx="0.2.0";function Gs(e){if(Array.isArray(e.promptMessages)&&e.promptMessages.length>0)return e.promptMessages.map(r=>({role:r.role,text:r.text,...r.editionType?{editionType:r.editionType}:{},...r.jinja2Text!==void 0?{jinja2Text:r.jinja2Text}:{}}));let n=[];typeof e.systemPrompt=="string"&&e.systemPrompt.trim()!==""&&n.push({role:"system",text:e.systemPrompt});let t=typeof e.prompt=="string"&&e.prompt.trim()!==""?e.prompt:"{{input}}";return n.push({role:"user",text:t}),n}function lm(e){if(typeof e!="string"||e.trim()==="")return[];try{let n=JSON.parse(e);if(n===null||typeof n!="object"||Array.isArray(n))return[];let t=n.properties;return t===null||typeof t!="object"||Array.isArray(t)?[]:Object.keys(t).slice(0,50)}catch{return[]}}function cm(){return{version:Jx,kind:"app",app:{mode:"workflow",name:"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:[{id:"start_1",type:"start",position:{x:70,y:190},data:{kind:"start",title:"\u5F00\u59CB",input:"\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E Dify \u4E0E DSH \u7684\u5173\u7CFB\u3002"}},{id:"llm_1",type:"llm",position:{x:390,y:170},data:{kind:"llm",title:"LLM",systemPrompt:"\u4F60\u662F\u4E00\u540D\u4E25\u8C28\u3001\u7B80\u6D01\u7684\u6280\u672F\u52A9\u624B\u3002",prompt:"\u8BF7\u56DE\u7B54\uFF1A{{input}}"}},{id:"end_1",type:"end",position:{x:720,y:190},data:{kind:"end",title:"\u8F93\u51FA"}}],edges:[{id:"edge-start-llm",source:"start_1",target:"llm_1",sourceHandle:"out",targetHandle:"in"},{id:"edge-llm-end",source:"llm_1",target:"end_1",sourceHandle:"out",targetHandle:"in"}]}}}}function gc(e){return e==="llm"||e==="agent"||e==="tool"?[{key:"text",type:"string",value:""}]:e==="http"?[{key:"text",type:"string",value:""},{key:"status",type:"number",value:"0"},{key:"headers",type:"object",value:"{}"}]:[]}var a=require("react/jsx-runtime"),Bo="workflowCanvas",bc="workflow-canvas",fm="application/workflow-canvas-node",pm=JSON.stringify({type:"object",properties:{result:{type:"string",description:"Model result"}},required:["result"],additionalProperties:!1},null,2),mm=om,Zx=im.filter(e=>e!=="array[file]");function Ws(e,n,t,r){let o=Number(e);return e.trim()===""||!Number.isFinite(o)?r:Math.min(t,Math.max(n,Math.round(o)))}function hm(e,n,t,r){let o=Number(e);return e.trim()===""||!Number.isFinite(o)?r:Math.min(t,Math.max(n,o))}var Qx=/^[A-Za-z_][A-Za-z0-9_]*$/;function _n(e,n,t="MODEL_VAR"){let r=e.replace(/[^A-Za-z0-9_]/g,"_").trim().slice(0,80);r===""&&(r=t),/^[0-9]/.test(r)&&(r=`_${r}`.slice(0,80)),(r===""||!Qx.test(r))&&(r=t);let o=r,i=2;for(;n.has(o);)o=`${r}_${i}`,i+=1;return o}function gm({value:e,onChange:n,ariaLabel:t,placeholder:r}){let o=e.join(`
`),[i,s]=(0,$.useState)(o),l=(0,$.useRef)(o);return(0,$.useEffect)(()=>{o!==l.current&&(l.current=o,s(o))},[o]),(0,a.jsx)("textarea",{value:i,onChange:u=>s(u.target.value),onBlur:()=>{let u=Array.from(new Set(i.split(/[\n,，]/).map(m=>m.trim()).filter(m=>m!==""))).slice(0,50),p=u.join(`
`);s(p),p!==l.current&&(l.current=p,n(u))},rows:2,"aria-label":t,placeholder:r,spellCheck:!1})}function yc(e,n=""){return e==="string"?zo:e==="number"?Us:e==="boolean"?["is","is not"]:pc.includes(n)?["in","not in"]:n==="size"?Us:nm.includes(n)||n===""?zo:zo}function wc(e){let n=e==="file"?"name":"";return{key:n,operator:yc(e,n)[0],value:e==="boolean"?"false":""}}function ek(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}var tk=/\{\{\s*#\s*context\s*#\s*\}\}/;function nk(e,n,t){let r=/(\{\{[\s\S]*?\}\}|\{%[\s\S]*?%\}|\{#[\s\S]*?#\})/g,o=new RegExp(`\\b${ek(n)}\\b`,"g");return e.replace(r,i=>i.replace(o,t))}var ym=(0,$.createContext)({}),vc={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"\u4FDD\u5B58","toolbar.run":"\u8FD0\u884C","toolbar.stop":"\u505C\u6B62","toolbar.monitor":"\u76D1\u63A7","toolbar.knowledge":"\u77E5\u8BC6\u5E93","toolbar.modelVars":"\u6A21\u578B\u53D8\u91CF","toolbar.modelVarsTitle":"\u5DE5\u4F5C\u6D41\u73AF\u5883\u53D8\u91CF\uFF08LLM \u7C7B\u578B\uFF09","toolbar.reload":"\u91CD\u65B0\u52A0\u8F7D","toolbar.untitled":"\u65B0\u5DE5\u4F5C\u6D41","toolbar.dirty":"\u672A\u4FDD\u5B58","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.default":"\u9ED8\u8BA4\u6A21\u677F","toolbar.apps":"\u5DE5\u4F5C\u6D41","toolbar.new":"\u65B0\u5EFA","toolbar.duplicate":"\u590D\u5236","toolbar.duplicateConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u5C06\u590D\u5236\u5DF2\u4FDD\u5B58\u7248\u672C\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F","toolbar.delete":"\u5220\u9664","toolbar.undo":"\u64A4\u9500","toolbar.redo":"\u91CD\u505A","toolbar.deleteConfirm":"\u786E\u5B9A\u5220\u9664\u5F53\u524D\u5DE5\u4F5C\u6D41\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","toolbar.switchConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u5207\u6362\u5DE5\u4F5C\u6D41\uFF1F","toolbar.import":"\u5BFC\u5165 DSL","toolbar.export":"\u5BFC\u51FA DSL","toolbar.importConfirm":"\u5BFC\u5165 Dify DSL \u4F1A\u66FF\u6362\u5F53\u524D\u753B\u5E03\u5185\u5BB9\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5C06\u4E22\u5931\u3002","toolbar.imported":"\u5DF2\u5BFC\u5165 Dify DSL\uFF08\u5C1A\u672A\u4FDD\u5B58\uFF09","toolbar.exported":"\u5DF2\u5BFC\u51FA Dify DSL","toolbar.loading":"\u52A0\u8F7D\u4E2D\u2026","palette.title":"\u8282\u70B9","palette.start":"\u5F00\u59CB","palette.llm":"LLM","palette.agent":"Agent","palette.tool":"\u5DE5\u5177","palette.questionClassifier":"\u95EE\u9898\u5206\u7C7B\u5668","palette.parameterExtractor":"\u53C2\u6570\u63D0\u53D6\u5668","palette.aggregator":"\u53D8\u91CF\u805A\u5408\u5668","palette.documentExtractor":"\u6587\u6863\u63D0\u53D6\u5668","palette.listOperator":"\u5217\u8868\u64CD\u4F5C\u7B26","palette.end":"\u8F93\u51FA","palette.answer":"\u56DE\u7B54","palette.startDesc":"\u5DE5\u4F5C\u6D41\u5165\u53E3\u4E0E\u7528\u6237\u8F93\u5165","palette.llmDesc":"\u8C03\u7528 DSH \u6A21\u578B","palette.questionClassifierDesc":"\u7528 LLM \u5C06\u8F93\u5165\u5206\u5230\u9884\u8BBE\u7C7B\u522B","palette.parameterExtractorDesc":"\u4ECE\u8F93\u5165\u4E2D\u63D0\u53D6\u7ED3\u6784\u5316\u53C2\u6570","palette.aggregatorDesc":"\u6309\u987A\u5E8F\u9009\u62E9\u7B2C\u4E00\u4E2A\u53EF\u7528\u53D8\u91CF\uFF0C\u5408\u5E76\u5206\u652F\u7ED3\u679C","palette.documentExtractorDesc":"\u4ECE\u672C\u5730\u6587\u672C/PDF/Office \u6587\u6863\u63D0\u53D6\u6587\u672C","palette.listOperatorDesc":"\u8FC7\u6EE4\u3001\u63D0\u53D6\u3001\u6392\u5E8F\u6216\u622A\u53D6\u6570\u7EC4","palette.endDesc":"\u5C06\u5DE5\u4F5C\u6D41\u7ED3\u679C\u8FD4\u56DE\u7ED9\u8C03\u7528\u8005","palette.answerDesc":"\u7EC8\u7AEF\u8F93\u51FA\u56DE\u7B54\u6587\u672C\uFF08Chatflow \u98CE\u683C\uFF09","palette.hint":"\u70B9\u51FB\u6216\u62D6\u62FD\u8282\u70B9\u5230\u753B\u5E03\uFF0C\u62D6\u62FD\u5706\u70B9\u8FDE\u7EBF\u3002\u9009\u4E2D\u8282\u70B9\u540E\u5728\u53F3\u4FA7\u7F16\u8F91\u3002","palette.clickHint":"\u70B9\u51FB\u6DFB\u52A0\u6216\u62D6\u62FD\u5230\u753B\u5E03","inspector.title":"\u8282\u70B9\u5C5E\u6027","inspector.empty":"\u9009\u62E9\u753B\u5E03\u4E0A\u7684\u8282\u70B9\u4EE5\u7F16\u8F91\u5C5E\u6027\u3002\u4E5F\u53EF\u4EE5\u7528 Backspace / Delete \u5220\u9664\u9009\u4E2D\u7684\u8282\u70B9\u6216\u8FDE\u7EBF\u3002","inspector.titleField":"\u8282\u70B9\u540D\u79F0","inspector.input":"\u7528\u6237\u8F93\u5165","inspector.systemPrompt":"System Prompt\uFF08\u53EF\u9009\uFF09","inspector.prompt":"Prompt \u6A21\u677F","inspector.promptHint":"\u4F7F\u7528 {{input}} \u5F15\u7528\u4E0A\u6E38\u8F93\u51FA\u7684\u6587\u672C\u3002","inspector.promptMessages":"\u63D0\u793A\u6D88\u606F","inspector.promptMessagesHint":"\u6BCF\u6761\u6D88\u606F\u90FD\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u7CFB\u7EDF\u6D88\u606F\u901A\u5E38\u653E\u5728\u6700\u524D\u9762\u3002","inspector.jinja2":"Jinja2","inspector.jinja2ToggleTitle":"\u5207\u6362\u6B64\u6D88\u606F\u7684\u6A21\u677F\u6A21\u5F0F\uFF08\u666E\u901A\u6587\u672C / Jinja2\uFF09","inspector.jinja2ModeHint":"Jinja2 \u6A21\u677F\uFF08Nunjucks \u65B9\u8A00\uFF09\u4F7F\u7528\u6620\u5C04\u7684\u8F93\u5165\u53D8\u91CF\uFF1B\u5F00\u542F\u540E\u672C\u6D88\u606F\u6539\u7528 Jinja2 \u6E32\u67D3\u3002","inspector.jinja2Placeholder":"\u4F8B\u5982\uFF1A{% for item in items %}{{ loop.index }}. {{ item }}{% endfor %}","inspector.jinja2Vars":"Jinja2 \u8F93\u5165\u53D8\u91CF","inspector.jinja2VarsHint":"\u628A\u5DE5\u4F5C\u6D41\u4E2D\u7684\u503C\u6620\u5C04\u4E3A Jinja2 \u53D8\u91CF\uFF0C\u6A21\u677F\u7528 {{ name }} \u5F15\u7528\u3002\u503C\u9700\u662F\u5355\u4E2A\u5F15\u7528\uFF08\u5982 {{input}} \u6216 {{#nodes.<id>.<field>#}}\uFF09\uFF1BJSON \u6570\u7EC4/\u5BF9\u8C61\u4F1A\u81EA\u52A8\u89E3\u6790\u3002\u6A21\u677F\u53EA\u80FD\u770B\u5230\u8FD9\u4E9B\u6620\u5C04\u53D8\u91CF\uFF08\u4E0D\u76F4\u63A5\u63D0\u4F9B input/nodes/vars\uFF09\uFF1B\u91CD\u547D\u540D\u53D8\u91CF\u4F1A\u540C\u6B65\u66FF\u6362\u6A21\u677F\u4E2D\u7684\u53D8\u91CF\u540D\u3002","inspector.jinja2VarName":"\u53D8\u91CF\u540D","inspector.jinja2VarValue":"\u5F15\u7528","inspector.jinja2VarNamePlaceholder":"\u4F8B\u5982 items","inspector.jinja2VarValuePlaceholder":"\u4F8B\u5982 {{input}}","inspector.jinja2AddVar":"+ \u6DFB\u52A0\u8F93\u5165\u53D8\u91CF","inspector.jinja2RemoveVar":"\u5220\u9664","inspector.jinja2NoVars":"\u5C1A\u672A\u6620\u5C04\u8F93\u5165\u53D8\u91CF\uFF1B\u6A21\u677F\u53EA\u80FD\u4F7F\u7528\u5E38\u91CF\u3002","inspector.context":"\u4E0A\u4E0B\u6587","inspector.contextEnabled":"\u542F\u7528\u4E0A\u4E0B\u6587\u53D8\u91CF","inspector.contextVariable":"\u4E0A\u4E0B\u6587\u53D8\u91CF","inspector.contextPlaceholder":"\u4F8B\u5982 {{#nodes.knowledge_1.result#}}","inspector.contextHint":"\u9009\u62E9\u4E00\u4E2A\u4E0A\u6E38\u53D8\u91CF\u4F5C\u4E3A\u4E0A\u4E0B\u6587\uFF08\u5982\u77E5\u8BC6\u68C0\u7D22\u7684 result/text\uFF09\uFF1B\u666E\u901A\u63D0\u793A\u6D88\u606F\u4E2D\u7684 {{#context#}} \u4F1A\u88AB\u66FF\u6362\u4E3A\u8BE5\u503C\u3002Jinja2 \u6D88\u606F\u4E0D\u4F1A\u81EA\u52A8\u66FF\u6362\uFF0C\u8BF7\u5728\u8F93\u5165\u53D8\u91CF\u4E2D\u663E\u5F0F\u6620\u5C04\u3002","inspector.contextInsert":"\u5728\u6700\u540E\u4E00\u6761\u666E\u901A\u7528\u6237\u6D88\u606F\u4E2D\u63D2\u5165 {{#context#}}","inspector.contextNotUsed":"\u5DF2\u542F\u7528\u4E0A\u4E0B\u6587\uFF0C\u4F46\u666E\u901A\u63D0\u793A\u6D88\u606F\u4E2D\u6CA1\u6709 {{#context#}}\uFF1B\u4E0A\u4E0B\u6587\u4E0D\u4F1A\u8FDB\u5165\u63D0\u793A\u8BCD\uFF0C\u5F15\u7528\u6765\u6E90\u4ECD\u4F1A\u8F93\u51FA\u3002","inspector.contextPlaceholderDisabled":"\u63D0\u793A\u8BCD\u5305\u542B {{#context#}}\uFF0C\u4F46\u4E0A\u4E0B\u6587\u672A\u542F\u7528\uFF1B\u6E32\u67D3\u65F6\u4F1A\u66FF\u6362\u4E3A\u7A7A\u6587\u672C\u3002","inspector.contextMissingVariable":"\u5DF2\u542F\u7528\u4E0A\u4E0B\u6587\uFF0C\u4F46\u672A\u586B\u5199\u53D8\u91CF\uFF1B\u5C06\u6309\u7A7A\u4E0A\u4E0B\u6587\u6E32\u67D3\u3002","inspector.contextCitationsHint":"\u82E5\u4E0A\u4E0B\u6587\u5F15\u7528\u77E5\u8BC6\u68C0\u7D22\u8282\u70B9\uFF0C\u5176 sources \u4F1A\u5199\u5165 LLM \u7684 citations \u5B57\u6BB5\uFF0C\u5E76\u5728\u8FD0\u884C\u7ED3\u679C\u4E2D\u663E\u793A\u5F15\u7528\u6765\u6E90\u3002","inspector.vision":"\u89C6\u89C9\uFF08\u56FE\u7247\u8F93\u5165\uFF09","inspector.visionEnabled":"\u542F\u7528\u56FE\u7247\u8F93\u5165\uFF08\u89C6\u89C9\uFF09","inspector.visionPaths":"\u672C\u5730\u56FE\u7247\u8DEF\u5F84\uFF08\u6BCF\u884C\u4E00\u4E2A\uFF09","inspector.visionPlaceholder":"\u4F8B\u5982 C:\\images\\chart.png","inspector.visionHint":"\u8FD0\u884C\u65F6\u8BFB\u53D6\u672C\u5730\u56FE\u7247\u5E76\u4F5C\u4E3A DSH \u56FE\u7247\u5185\u5BB9\u53D1\u9001\uFF1B\u652F\u6301 PNG/JPEG/WebP/GIF\uFF0C\u6700\u591A 8 \u5F20\u3002Dify \u6587\u4EF6\u53D8\u91CF\u4E0D\u8FC1\u79FB\uFF0C\u8FD9\u91CC\u4F7F\u7528\u672C\u5730\u8DEF\u5F84\uFF1B\u6587\u672C\u6A21\u578B\u4F1A\u7531 DSH \u81EA\u52A8\u964D\u7EA7\u4E3A\u5360\u4F4D\u6587\u672C\u3002","inspector.visionEmpty":"\u5DF2\u542F\u7528\u56FE\u7247\u8F93\u5165\uFF0C\u4F46\u672A\u586B\u5199\u56FE\u7247\u8DEF\u5F84\uFF1B\u672C\u6B21\u8FD0\u884C\u4E0D\u4F1A\u53D1\u9001\u56FE\u7247\u3002","inspector.visionDetail":"\u56FE\u7247\u7EC6\u8282","inspector.visionDetailHigh":"\u9AD8","inspector.visionDetailLow":"\u4F4E","inspector.visionDetailHint":"Dify \u517C\u5BB9\u5B57\u6BB5\uFF1B\u5F53\u524D DSH \u7531\u9644\u4EF6\u670D\u52A1\u81EA\u52A8\u5904\u7406\u8BF7\u6C42\u5C3A\u5BF8\uFF0C\u4E0D\u6539\u53D8\u8FD0\u884C\u65F6\u884C\u4E3A\u3002","inspector.messageRole":"\u6D88\u606F\u89D2\u8272","inspector.roleSystem":"\u7CFB\u7EDF","inspector.roleUser":"\u7528\u6237","inspector.roleAssistant":"\u52A9\u624B","inspector.addMessage":"+ \u6DFB\u52A0\u6D88\u606F","inspector.addSystem":"+ \u7CFB\u7EDF","inspector.addUser":"+ \u7528\u6237","inspector.addAssistant":"+ \u52A9\u624B","inspector.moveMessageUp":"\u4E0A\u79FB","inspector.moveMessageDown":"\u4E0B\u79FB","inspector.removeMessage":"\u5220\u9664","inspector.model":"\u6A21\u578B","inspector.modelDefault":"DSH \u9ED8\u8BA4\u6A21\u578B","inspector.modelNone":"\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u6A21\u578B","inspector.endHint":"\u300C\u8F93\u51FA\u300D\u8282\u70B9\u5C06\u914D\u7F6E\u7684\u53D8\u91CF\u5199\u5165\u7ED3\u679C outputs\uFF1B\u672A\u914D\u7F6E\u53D8\u91CF\u65F6\u900F\u4F20\u4E0A\u6E38\u6587\u672C\u3002","inspector.outputs":"\u8F93\u51FA\u53D8\u91CF","inspector.outputsHint":"\u914D\u7F6E\u540E\u8FD0\u884C\u7ED3\u679C\u7684 outputs \u4F1A\u5305\u542B\u8FD9\u4E9B\u952E\uFF1B\u53D8\u91CF\u540D\u5FC5\u987B\u5728\u6574\u4E2A\u5DE5\u4F5C\u6D41\u5185\u552F\u4E00\u3002\u7559\u7A7A\u65F6\u4FDD\u6301\u65E7\u7248\u884C\u4E3A\uFF0C\u76F4\u63A5\u900F\u4F20\u4E0A\u6E38\u6587\u672C\u3002","inspector.outputVariableName":"\u53D8\u91CF\u540D","inspector.outputVariableValue":"\u6570\u636E\u6765\u6E90","inspector.outputVariableType":"\u7C7B\u578B","inspector.outputAddVariable":"+ \u6DFB\u52A0\u8F93\u51FA\u53D8\u91CF","inspector.outputRemoveVariable":"\u5220\u9664","inspector.outputMoveUp":"\u4E0A\u79FB","inspector.outputMoveDown":"\u4E0B\u79FB","inspector.outputEmpty":"\u5C1A\u672A\u914D\u7F6E\u8F93\u51FA\u53D8\u91CF\uFF1B\u8FD0\u884C\u65F6\u900F\u4F20\u4E0A\u6E38\u6587\u672C\u3002","inspector.classifierHint":"\u8FD0\u884C\u65F6\u8C03\u7528\u6A21\u578B\uFF0C\u4ECE\u4E0B\u5217\u5206\u7C7B\u4E2D\u9009\u62E9\u4E00\u4E2A\u5E76\u53EA\u8D70\u8BE5\u5206\u7C7B\u7684\u51FA\u7EBF\u3002\u4E0B\u6E38\u8F93\u5165\u4E3A class_name\uFF1B\u53EF\u7528\u53D8\u91CF\uFF1Aclass_name\u3001class_label\u3001class_id\u3001usage\u3002\u6BCF\u4E2A\u5206\u7C7B\u90FD\u8981\u8FDE\u63A5\u4E00\u6761\u51FA\u7EBF\uFF0C\u672A\u8FDE\u63A5\u65F6\u547D\u4E2D\u4F1A\u62A5\u9519\u3002","inspector.classifierQuery":"\u8F93\u5165\u53D8\u91CF","inspector.classifierQueryHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.classifierInstruction":"\u5206\u7C7B\u6307\u4EE4\uFF08\u53EF\u9009\uFF09","inspector.classifierInstructionHint":"\u8865\u5145\u5224\u65AD\u89C4\u5219\uFF0C\u53EF\u5F15\u7528\u53D8\u91CF\uFF1B\u4F1A\u968F\u5206\u7C7B\u5217\u8868\u4E00\u8D77\u4EA4\u7ED9\u6A21\u578B\u3002","inspector.classifierClasses":"\u5206\u7C7B","inspector.classifierClassesHint":"\u7C7B\u522B\u63CF\u8FF0\u7528\u4E8E\u63D0\u793A\u6A21\u578B\u5E76\u4F5C\u4E3A class_name \u8F93\u51FA\uFF1B\u5206\u652F\u6807\u7B7E\u7528\u4E8E\u754C\u9762\u548C class_label \u8F93\u51FA\u3002\u6BCF\u4E2A\u5206\u7C7B\u7684 id \u662F\u4E00\u6761\u51FA\u7EBF\uFF0C\u5220\u9664\u5206\u7C7B\u4F1A\u540C\u65F6\u5220\u9664\u5176\u8FDE\u7EBF\u3002","inspector.classifierClassLabel":"\u5206\u652F\u6807\u7B7E","inspector.classifierClassLabelPlaceholder":"\u4F8B\u5982\uFF1A\u6570\u5B66","inspector.classifierClassName":"\u7C7B\u522B\u63CF\u8FF0","inspector.classifierClassNamePlaceholder":"\u63CF\u8FF0\u8BE5\u5206\u7C7B\u9002\u7528\u7684\u8F93\u5165\uFF0C\u4F8B\u5982\uFF1A\u6570\u5B66\u8BA1\u7B97\u6216\u903B\u8F91\u95EE\u9898","inspector.classifierAddClass":"+ \u6DFB\u52A0\u5206\u7C7B","inspector.classifierRemoveClass":"\u5220\u9664","inspector.classifierMoveUp":"\u4E0A\u79FB","inspector.classifierMoveDown":"\u4E0B\u79FB","inspector.classifierDefaultLabel":"\u5206\u7C7B","inspector.classifierModelHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u8BBE\u7F6E\u6A21\u578B\u3001\u6E29\u5EA6\u3001\u6700\u5927 Token \u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.extractorHint":"\u8C03\u7528\u6A21\u578B\u4ECE\u8F93\u5165\u4E2D\u63D0\u53D6\u53C2\u6570\u3002\u6BCF\u4E2A\u53C2\u6570\u4F5C\u4E3A\u8F93\u51FA\u5B57\u6BB5\uFF1B\u4E0B\u6E38\u8F93\u5165\u4E3A\u5168\u90E8\u53C2\u6570\u7684 JSON\u3002\u53EF\u7528\u53D8\u91CF\uFF1A\u5404\u53C2\u6570\u540D\u3001__is_success\u3001__reason\u3001__usage\uFF1B\u6210\u529F\u65F6 __is_success \u4E3A 1\u3002","inspector.extractorQuery":"\u8F93\u5165\u53D8\u91CF","inspector.extractorQueryHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.extractorInstruction":"\u6307\u4EE4\uFF08\u53EF\u9009\uFF09","inspector.extractorInstructionHint":"\u8865\u5145\u63D0\u53D6\u89C4\u5219\uFF0C\u53EF\u5F15\u7528\u53D8\u91CF\u3002","inspector.extractorParameters":"\u63D0\u53D6\u53C2\u6570","inspector.extractorParametersHint":"\u540D\u79F0\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u6700\u957F 30 \u5B57\u7B26\uFF1B\u63CF\u8FF0\u4F1A\u968F Schema \u53D1\u7ED9\u6A21\u578B\uFF1B\u5FC5\u586B\u7528\u4E8E\u6A21\u578B\u63D0\u793A\u4E0E\u7ED3\u679C\u6821\u9A8C\u3002","inspector.extractorAddParameter":"+ \u6DFB\u52A0\u63D0\u53D6\u53C2\u6570","inspector.extractorRemoveParameter":"\u5220\u9664","inspector.extractorMoveUp":"\u4E0A\u79FB","inspector.extractorMoveDown":"\u4E0B\u79FB","inspector.extractorParameterName":"\u540D\u79F0","inspector.extractorParameterType":"\u7C7B\u578B","inspector.extractorParameterDescription":"\u63CF\u8FF0","inspector.extractorParameterRequired":"\u5FC5\u586B","inspector.extractorParameterOptions":"\u679A\u4E3E\u9009\u9879\uFF08\u9017\u53F7\u5206\u9694\uFF0C\u53EF\u9009\uFF09","inspector.extractorParameterOptionsHint":"\u4EC5\u5B57\u7B26\u4E32\u7C7B\u578B\u4F7F\u7528\uFF1B\u586B\u5199\u540E\u4F5C\u4E3A\u6A21\u578B\u679A\u4E3E\u7EA6\u675F\u4E0E\u7ED3\u679C\u6821\u9A8C\uFF0C\u5BFC\u51FA\u4E3A select \u7C7B\u578B\u3002","inspector.extractorParameterDescriptionPlaceholder":"\u63CF\u8FF0\u8981\u63D0\u53D6\u7684\u53C2\u6570\uFF0C\u4F8B\u5982\uFF1A\u7528\u6237\u59D3\u540D","inspector.extractorParameterDefaultDescription":"\u8BF7\u63CF\u8FF0\u8981\u63D0\u53D6\u7684\u53C2\u6570","inspector.extractorEmpty":"\u5C1A\u672A\u914D\u7F6E\u63D0\u53D6\u53C2\u6570\uFF1B\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u540E\u624D\u80FD\u4FDD\u5B58\u548C\u8FD0\u884C\u3002","inspector.extractorModelHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u8BBE\u7F6E\u6A21\u578B\u3001\u6E29\u5EA6\u3001\u6700\u5927 Token \u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.aggregatorHint":"\u6309\u53D8\u91CF\u5217\u8868\u987A\u5E8F\u9009\u62E9\u7B2C\u4E00\u4E2A\u5DF2\u6267\u884C\u7684\u53D8\u91CF\uFF0C\u672A\u6267\u884C\u5206\u652F\u7684\u53D8\u91CF\u4F1A\u88AB\u8DF3\u8FC7\u3002\u672A\u5206\u7EC4\u65F6\u8F93\u51FA output\uFF1B\u5F00\u542F\u805A\u5408\u5206\u7EC4\u540E\u8F93\u51FA <\u5206\u7EC4\u540D>.output\uFF0C\u4E3B\u8F93\u51FA\u53D6\u7B2C\u4E00\u4E2A\u547D\u4E2D\u5206\u7EC4\u7684\u503C\u3002\u82E5\u6CA1\u6709\u4EFB\u4F55\u5019\u9009\u53D8\u91CF\u53EF\u7528\uFF0C\u8282\u70B9\u6210\u529F\u4F46\u8F93\u51FA\u4E3A\u7A7A\uFF08\u4E0D\u5199\u5165 output \u5B57\u6BB5\uFF09\u3002","inspector.aggregatorOutputType":"\u8F93\u51FA\u7C7B\u578B\uFF08\u63D0\u793A\uFF09","inspector.aggregatorOutputTypeHint":"\u7528\u4E8E DSL \u4E0E\u7F16\u8F91\u5668\u63D0\u793A\uFF1B\u8FD0\u884C\u65F6\u4FDD\u7559\u6240\u9009\u53D8\u91CF\u7684\u503C\u3002","inspector.aggregatorVariables":"\u53D8\u91CF\uFF08\u6309\u4F18\u5148\u7EA7\u6392\u5E8F\uFF09","inspector.aggregatorVariablesHint":"\u6BCF\u9879\u5FC5\u987B\u662F\u5355\u4E2A\u5F15\u7528\uFF1B\u6309\u987A\u5E8F\u9009\u62E9\u7B2C\u4E00\u4E2A\u53EF\u89E3\u6790\u7684\u5F15\u7528\u3002\u53EF\u7528\u53D8\u91CF\u4F1A\u5728\u4E0B\u65B9\u5217\u51FA\u3002","inspector.aggregatorVariablePlaceholder":"\u4F8B\u5982\uFF1A{{#nodes.tpl_a.text#}}","inspector.aggregatorAddVariable":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.aggregatorRemoveVariable":"\u5220\u9664","inspector.aggregatorMoveUp":"\u4E0A\u79FB","inspector.aggregatorMoveDown":"\u4E0B\u79FB","inspector.aggregatorEmpty":"\u5C1A\u672A\u6DFB\u52A0\u53D8\u91CF\uFF1B\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u540E\u624D\u80FD\u4FDD\u5B58\u548C\u8FD0\u884C\u3002","inspector.aggregatorGroupEnabled":"\u542F\u7528\u805A\u5408\u5206\u7EC4","inspector.aggregatorGroupEnabledHint":"\u5F00\u542F\u540E\u53EF\u540C\u65F6\u805A\u5408\u591A\u7EC4\u53D8\u91CF\uFF1B\u6BCF\u7EC4\u5355\u72EC\u9009\u62E9\u7B2C\u4E00\u4E2A\u53EF\u7528\u8F93\u5165\u3002\u4E0B\u6E38\u5F15\u7528 {{#nodes.<id>.<\u5206\u7EC4\u540D>.output#}}\u3002","inspector.aggregatorGroups":"\u5206\u7EC4","inspector.aggregatorAddGroup":"+ \u6DFB\u52A0\u5206\u7EC4","inspector.aggregatorGroupName":"\u5206\u7EC4\u540D","inspector.aggregatorGroupRemove":"\u5220\u9664\u5206\u7EC4","inspector.aggregatorGroupHint":"\u5206\u7EC4\u540D\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u6700\u957F 30 \u5B57\u7B26\u4E14\u552F\u4E00\uFF1B\u4FEE\u6539\u5206\u7EC4\u540D\u4E0D\u4F1A\u81EA\u52A8\u66F4\u65B0\u4E0B\u6E38\u5F15\u7528\u3002","inspector.documentHint":"\u8BFB\u53D6\u672C\u5730\u6587\u4EF6\u5E76\u63D0\u53D6\u6587\u672C\u3002\u8F93\u5165\u53EF\u89E3\u6790\u4E3A\u5355\u4E2A\u8DEF\u5F84\u6216 JSON \u5B57\u7B26\u4E32\u6570\u7EC4\uFF1BPDF/DOCX/XLSX/PPTX \u7531 DSH \u672C\u5730 Python \u8F85\u52A9\u63D0\u53D6\uFF0C\u6587\u672C\u7C7B\u683C\u5F0F\u5728 Node \u5185\u5904\u7406\u3002\u5355\u6587\u4EF6\u4E0A\u9650 20 MB\uFF1B\u8F93\u5165\u4E3A\u7A7A\u65F6\u8282\u70B9\u6210\u529F\u8FD4\u56DE\u7A7A\u6587\u672C\u3002","inspector.documentSource":"\u8F93\u5165\u53D8\u91CF\uFF08\u672C\u5730\u8DEF\u5F84\u6216 JSON \u6570\u7EC4\uFF09","inspector.documentSourceHint":'\u652F\u6301\u6A21\u677F\uFF0C\u5982 {{input}} \u6216 {{#nodes.start.input#}}\u3002\u7ED3\u679C\u53EF\u4E3A\u5355\u4E2A\u672C\u5730\u8DEF\u5F84\uFF0C\u6216 JSON \u5B57\u7B26\u4E32\u6570\u7EC4\uFF08\u4F8B\u5982 ["C:/docs/a.pdf","C:/docs/b.docx"]\uFF09\uFF1B\u76F8\u5BF9\u8DEF\u5F84\u6309 Host \u8FDB\u7A0B\u5DE5\u4F5C\u76EE\u5F55\u89E3\u6790\u3002',"inspector.documentFormatsHint":"\u652F\u6301 txt/md/html/xml/log/ini/toml/\u4EE3\u7801\u6587\u672C\uFF0C\u4EE5\u53CA json\u3001yaml/yml\u3001csv/tsv\uFF1B\u53E6\u6709 pdf\uFF08pypdf\uFF09\u3001docx\uFF08python-docx\uFF09\u3001xlsx\uFF08openpyxl\uFF09\u3001pptx\uFF08python-pptx\uFF09\u3002\u4E0D\u652F\u6301 doc/xls/ppt/\u56FE\u7247/\u97F3\u89C6\u9891\u3002","inspector.listHint":"\u8F93\u5165\u9700\u89E3\u6790\u4E3A JSON \u6570\u7EC4\u6587\u672C\u3002\u6309 \u8FC7\u6EE4 \u2192 \u53D6\u7B2C N \u9879 \u2192 \u6392\u5E8F \u2192 \u53D6\u524D N \u9879 \u7684\u987A\u5E8F\u5904\u7406\uFF1B\u7A7A\u6570\u7EC4\u4F1A\u8DF3\u8FC7\u5168\u90E8\u64CD\u4F5C\u3002\u5143\u7D20\u7C7B\u578B\u51B3\u5B9A\u4E25\u683C\u6821\u9A8C\u4E0E\u53EF\u7528\u8FD0\u7B97\u7B26\u3002","inspector.listSource":"\u8F93\u5165\u53D8\u91CF\uFF08JSON \u6570\u7EC4\uFF09","inspector.listSourceHint":"\u652F\u6301\u6A21\u677F\uFF0C\u5982 {{input}} \u6216 {{#nodes.<id>.result#}}\uFF1B\u89E3\u6790\u7ED3\u679C\u5FC5\u987B\u662F JSON \u6570\u7EC4\u6587\u672C\u3002","inspector.listItemType":"\u5143\u7D20\u7C7B\u578B","inspector.listItemTypeHint":"\u8FD0\u884C\u65F6\u6309\u8BE5\u7C7B\u578B\u4E25\u683C\u6821\u9A8C\u6570\u7EC4\u5143\u7D20\uFF0C\u4E0D\u5339\u914D\u8FD4\u56DE LIST_SOURCE_TYPE_MISMATCH\u3002","inspector.listFilter":"\u8FC7\u6EE4\u6761\u4EF6","inspector.listFilterEnabled":"\u542F\u7528\u8FC7\u6EE4","inspector.listFilterAdd":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.listFilterRemove":"\u5220\u9664","inspector.listFilterKey":"\u6587\u4EF6\u5B57\u6BB5","inspector.listFilterOperator":"\u8FD0\u7B97\u7B26","inspector.listFilterValue":"\u6BD4\u8F83\u503C","inspector.listFilterEmpty":"\u542F\u7528\u8FC7\u6EE4\u4F46\u672A\u914D\u7F6E\u6761\u4EF6\u65F6\uFF0C\u7ED3\u679C\u4E3A\u7A7A\u6570\u7EC4\uFF08\u4E0E\u53C2\u8003\u5B9E\u73B0\u4E00\u81F4\uFF09\u3002","inspector.listConditionValuePlaceholder":"\u6BD4\u8F83\u503C\uFF08\u652F\u6301\u53D8\u91CF\uFF09","inspector.listFileListPlaceholder":'\u5217\u8868\u503C\uFF0C\u5982 ["image"] \u6216 image,document',"inspector.listExtract":"\u53D6\u7B2C N \u9879","inspector.listExtractEnabled":"\u542F\u7528\u53D6\u7B2C N \u9879","inspector.listExtractSerial":"\u5E8F\u53F7\uFF081 \u8D77\uFF0C\u652F\u6301\u6A21\u677F\uFF09","inspector.listExtractHint":"\u5728\u8FC7\u6EE4\u4E4B\u540E\u3001\u6392\u5E8F/\u622A\u53D6\u4E4B\u524D\u53D6\u5355\u9879\uFF1B\u8D8A\u754C\u6216\u975E\u6CD5\u5E8F\u53F7\u8FD4\u56DE LIST_INVALID_INDEX\u3002","inspector.listOrder":"\u6392\u5E8F","inspector.listOrderEnabled":"\u542F\u7528\u6392\u5E8F","inspector.listOrderDirection":"\u65B9\u5411","inspector.listOrderAsc":"\u5347\u5E8F","inspector.listOrderDesc":"\u964D\u5E8F","inspector.listOrderKey":"\u6587\u4EF6\u5B57\u6BB5","inspector.listOrderHint":"\u5B57\u7B26\u4E32\u6309 Unicode \u7801\u70B9\uFF0C\u6570\u5B57/\u5E03\u5C14\u6309\u503C\uFF1B\u6587\u4EF6\u6570\u7EC4\u6309\u9009\u5B9A\u5B57\u6BB5\u3002","inspector.listLimit":"\u53D6\u524D N \u9879","inspector.listLimitEnabled":"\u542F\u7528\u53D6\u524D N \u9879","inspector.listLimitSize":"\u6570\u91CF","inspector.listLimitHint":"0 \u8FD4\u56DE\u7A7A\u6570\u7EC4\uFF1B\u8D1F\u503C\u4E0D\u9650\u5236\u3002","inspector.listOutputHint":"\u8F93\u51FA\uFF1Aresult\uFF08JSON \u6570\u7EC4\u6587\u672C\uFF0C\u7B49\u4E8E\u4E3B\u8F93\u51FA\uFF09\u3001first_record\u3001last_record\u3001count\u3002\u7A7A\u6570\u7EC4\u7684 first_record/last_record \u4E3A\u7A7A\u5B57\u7B26\u4E32\u3002","inspector.answer":"\u56DE\u7B54\u5185\u5BB9","inspector.answerHint":"\u652F\u6301\u53D8\u91CF\uFF08\u5982 {{input}}\u3001{{#nodes.<id>.text#}}\uFF09\uFF1B\u300C\u56DE\u7B54\u300D\u662F\u7EC8\u7AEF\u8282\u70B9\uFF0C\u6CA1\u6709\u51FA\u7EBF\uFF1B\u53EF\u540C\u65F6\u5B58\u5728\u591A\u4E2A\u56DE\u7B54\u5206\u652F\u3002","inspector.delete":"\u5220\u9664\u8282\u70B9","inspector.runTo":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","inspector.runToHint":"\u4ECE\u300C\u5F00\u59CB\u300D\u6CBF\u5F53\u524D\u6709\u6548\u8DEF\u5F84\u6267\u884C\u5230\u672C\u8282\u70B9\uFF1B\u4E0D\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E5F\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","inspector.runSingle":"\u4EC5\u8FD0\u884C\u8282\u70B9","inspector.runSingleHint":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF0C\u4E0D\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF1B\u624B\u52A8\u63D0\u4F9B\u8F93\u5165\uFF0C\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","run.title":"\u8FD0\u884C\u7ED3\u679C","run.hint":"\u70B9\u51FB\u300C\u8FD0\u884C\u300D\u6267\u884C\u5DE5\u4F5C\u6D41\u3002","run.empty":"\uFF08\u6A21\u578B\u8FD4\u56DE\u4E3A\u7A7A\uFF09","run.clear":"\u6E05\u7A7A","run.history":"\u5386\u53F2","run.historyTitle":"\u8FD0\u884C\u5386\u53F2","run.historyView":"\u5386\u53F2\u8BB0\u5F55","run.historySuccess":"\u6210\u529F","run.historyFailed":"\u5931\u8D25","run.historyEmpty":"\u6682\u65E0\u8FD0\u884C\u5386\u53F2","run.historyStream":"\u6D41\u5F0F","run.clearHistory":"\u6E05\u7A7A\u5386\u53F2","run.clearHistoryConfirm":"\u786E\u5B9A\u6E05\u7A7A\u5F53\u524D\u5DE5\u4F5C\u6D41\u7684\u5168\u90E8\u8FD0\u884C\u5386\u53F2\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","run.backToResult":"\u8FD4\u56DE\u8FD0\u884C\u7ED3\u679C","run.previewOutput":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","run.previewHint":"\u4EC5\u6267\u884C\u5230\u8BE5\u8282\u70B9\uFF08\u672A\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","run.singleOutput":"\u4EC5\u8FD0\u884C\u8282\u70B9","run.singleHint":"\u4EC5\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF08\u672A\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","single.title":"\u4EC5\u8FD0\u884C\u8282\u70B9","single.desc":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF1B\u4E0D\u4F1A\u8FD0\u884C\u4E0A\u6E38\u6216\u4E0B\u6E38\u8282\u70B9\u3002","single.input":"\u8F93\u5165\uFF08\u4F5C\u4E3A\u8BE5\u8282\u70B9\u7684 input\uFF09","single.note":"\u4E0A\u6E38\u8282\u70B9\u8F93\u51FA\u4E0E\u53D8\u91CF\u4E0A\u4E0B\u6587\u4E3A\u7A7A\uFF1B\u5F15\u7528\u4E0A\u6E38\u8282\u70B9\u6216\u53D8\u91CF\u7684\u6A21\u677F\u53EF\u80FD\u62A5\u9519\u3002","single.run":"\u8FD0\u884C","single.cancel":"\u53D6\u6D88","run.stop":"\u505C\u6B62\u8FD0\u884C","run.cancelled":"\u8FD0\u884C\u5DF2\u53D6\u6D88","monitor.title":"\u8FD0\u884C\u76D1\u63A7","monitor.subtitle":"\u57FA\u4E8E\u4FDD\u7559\u7684\u8FD0\u884C\u5386\u53F2","monitor.retention":"\u6BCF\u5DE5\u4F5C\u6D41\u4FDD\u7559\u6700\u8FD1 20 \u6B21\u8FD0\u884C","monitor.refresh":"\u5237\u65B0","monitor.close":"\u5173\u95ED","monitor.loading":"\u6B63\u5728\u52A0\u8F7D\u76D1\u63A7\u6570\u636E\u2026","monitor.error":"\u76D1\u63A7\u6570\u636E\u52A0\u8F7D\u5931\u8D25","monitor.empty":"\u6682\u65E0\u8FD0\u884C\u6570\u636E","monitor.totalRuns":"\u603B\u8FD0\u884C\u6B21\u6570","monitor.successRate":"\u6210\u529F\u7387","monitor.avgDuration":"\u5E73\u5747\u8017\u65F6","monitor.totalTokens":"Token \u603B\u91CF","monitor.success":"\u6210\u529F","monitor.failed":"\u5931\u8D25","monitor.cancelled":"\u5DF2\u53D6\u6D88","monitor.appsWithRuns":"\u6709\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41","monitor.totalDuration":"\u603B\u8017\u65F6","monitor.inputTokens":"\u8F93\u5165","monitor.outputTokens":"\u8F93\u51FA","monitor.byWorkflow":"\u6309\u5DE5\u4F5C\u6D41","monitor.recentRuns":"\u6700\u8FD1\u8FD0\u884C","monitor.appColumn":"\u5DE5\u4F5C\u6D41","monitor.runs":"\u8FD0\u884C","monitor.rate":"\u6210\u529F\u7387","monitor.avg":"\u5E73\u5747\u8017\u65F6","monitor.tokens":"Token","monitor.lastRun":"\u6700\u8FD1\u8FD0\u884C","kb.title":"\u77E5\u8BC6\u5E93","kb.subtitle":"\u672C\u5730\u6587\u6863 \xB7 \u5206\u5757 \xB7 BM25 \u8BCD\u6CD5\u68C0\u7D22\uFF08v1\uFF09","kb.refresh":"\u5237\u65B0","kb.close":"\u5173\u95ED","kb.name":"\u540D\u79F0","kb.description":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","kb.create":"\u65B0\u5EFA\u77E5\u8BC6\u5E93","kb.empty":"\u8FD8\u6CA1\u6709\u77E5\u8BC6\u5E93\uFF0C\u5148\u521B\u5EFA\u4E00\u4E2A\u3002","kb.selectHint":"\u9009\u62E9\u5DE6\u4FA7\u7684\u77E5\u8BC6\u5E93\u67E5\u770B\u6587\u6863\u4E0E\u68C0\u7D22\u6D4B\u8BD5\u3002","kb.documents":"\u6587\u6863","kb.addDoc":"\u6DFB\u52A0\u6587\u6863","kb.docTitle":"\u6587\u6863\u6807\u9898\uFF08\u53EF\u9009\uFF09","kb.docText":"\u6587\u6863\u5185\u5BB9\uFF08\u7EAF\u6587\u672C\uFF09","kb.docTitlePlaceholder":"\u4F8B\u5982\uFF1A\u4EA7\u54C1\u8BF4\u660E","kb.docTextPlaceholder":"\u7C98\u8D34\u8981\u5165\u5E93\u7684\u7EAF\u6587\u672C\u5185\u5BB9\u2026","kb.docAdd":"\u6DFB\u52A0\u6587\u6863","kb.docDelete":"\u5220\u9664","kb.docDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u6587\u6863\uFF1F","kb.kbDelete":"\u5220\u9664\u77E5\u8BC6\u5E93","kb.kbDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u77E5\u8BC6\u5E93\u53CA\u5176\u5168\u90E8\u6587\u6863\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","kb.chunks":"\u5757","kb.noDocs":"\u6682\u65E0\u6587\u6863","kb.testTitle":"\u68C0\u7D22\u6D4B\u8BD5","kb.query":"\u67E5\u8BE2","kb.queryPlaceholder":"\u8F93\u5165\u8981\u68C0\u7D22\u7684\u95EE\u9898\u6216\u5173\u952E\u8BCD\u2026","kb.topK":"Top K","kb.search":"\u68C0\u7D22","kb.searching":"\u68C0\u7D22\u4E2D\u2026","kb.noHits":"\u6CA1\u6709\u547D\u4E2D\u7ED3\u679C","kb.score":"\u5F97\u5206","kb.totalChunks":"\u603B\u5757\u6570","kb.loading":"\u52A0\u8F7D\u4E2D\u2026","kb.nameRequired":"\u8BF7\u8F93\u5165\u77E5\u8BC6\u5E93\u540D\u79F0","kb.textRequired":"\u8BF7\u8F93\u5165\u6587\u6863\u5185\u5BB9","kb.queryRequired":"\u8BF7\u8F93\u5165\u67E5\u8BE2\u5185\u5BB9","kb.pickFile":"\u8BFB\u53D6\u6587\u672C\u6587\u4EF6","kb.pickFileHint":"\u652F\u6301 .txt / .md / .json / .csv / .log\uFF08\u2264300,000 \u5B57\u7B26\uFF09","kb.fileEmpty":"\u6587\u4EF6\u5185\u5BB9\u4E3A\u7A7A","kb.fileTooLarge":"\u6587\u4EF6\u8D85\u8FC7 300,000 \u5B57\u7B26\u4E0A\u9650","kb.fileReadFailed":"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25","run.step":"\u8282\u70B9","run.output":"\u6700\u7EC8\u8F93\u51FA","run.live":"\u5B9E\u65F6\u8F93\u51FA","run.liveWaiting":"\u7B49\u5F85\u6A21\u578B\u8F93\u51FA\u2026","run.reasoning":"\u63A8\u7406\u8FC7\u7A0B","run.citations":"\u5F15\u7528\u6765\u6E90","run.classBranch":"\u5206\u7C7B","run.extractFailed":"\u63D0\u53D6\u6821\u9A8C\u672A\u901A\u8FC7","run.outputs":"\u8F93\u51FA\u53D8\u91CF","run.nodeRunning":"\u6267\u884C\u4E2D\u2026","run.nodeDone":"\u5B8C\u6210","run.nodeError":"\u5F02\u5E38","run.retrying":"\u91CD\u8BD5\u4E2D","run.retries":"\u91CD\u8BD5","run.fallbackDefault":"\u9ED8\u8BA4\u503C","run.fallbackFailBranch":"\u5F02\u5E38\u5206\u652F","run.defaultInput":"\u8BF7\u8F93\u5165\u8981\u5904\u7406\u7684\u5185\u5BB9","run.confirmReload":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u91CD\u65B0\u52A0\u8F7D\uFF1F","status.loading":"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u2026","status.saved":"\u5DF2\u4FDD\u5B58","status.running":"\u6B63\u5728\u8FD0\u884C\u2026","status.runningTo":"\u6B63\u5728\u8FD0\u884C\u5230\u8282\u70B9","status.runningSingle":"\u6B63\u5728\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.done":"\u8FD0\u884C\u5B8C\u6210","status.ranTo":"\u5DF2\u8FD0\u884C\u5230\u8282\u70B9","status.ranSingle":"\u5DF2\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.dirty":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","palette.section.basic":"\u57FA\u7840","palette.section.model":"\u6A21\u578B","palette.section.logic":"\u903B\u8F91\u4E0E\u6570\u636E","palette.template":"\u6A21\u677F","palette.templateDesc":"\u62FC\u88C5\u6587\u672C\u4E0E\u53D8\u91CF","palette.ifElse":"\u6761\u4EF6\u5206\u652F","palette.ifElseDesc":"\u6309\u6761\u4EF6\u8D70 true / false \u5206\u652F","palette.assigner":"\u53D8\u91CF\u8D4B\u503C","palette.assignerDesc":"\u5199\u5165\u5DE5\u4F5C\u6D41\u53D8\u91CF\u4F9B\u4E0B\u6E38\u5F15\u7528","inspector.nodeId":"\u8282\u70B9 ID","inspector.template":"\u6A21\u677F","inspector.templateHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.text#}}\u3001{{#vars.<name>#}}\u3002","inspector.varHint":"\u53D8\u91CF\u5199\u6CD5\uFF1A{{input}} \u4E3A\u4E0A\u6E38\u8F93\u51FA\uFF1B{{#nodes.<id>.text#}} \u5F15\u7528\u8282\u70B9\u8F93\u51FA\uFF1B{{#vars.<name>#}} \u5F15\u7528\u53D8\u91CF\u3002","inspector.ifElseHint":"\u6761\u4EF6\u6210\u7ACB\u8D70 true \u51FA\u53E3\uFF0C\u5426\u5219\u8D70 false \u51FA\u53E3\u3002","inspector.logic":"\u6761\u4EF6\u7EC4\u5408","inspector.logicAnd":"\u5168\u90E8\u6EE1\u8DB3\uFF08AND\uFF09","inspector.logicOr":"\u4EFB\u4E00\u6EE1\u8DB3\uFF08OR\uFF09","inspector.condition":"\u6761\u4EF6","inspector.conditionLeft":"\u5DE6\u503C","inspector.conditionOperator":"\u6BD4\u8F83","inspector.conditionRight":"\u53F3\u503C","inspector.addCondition":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.remove":"\u5220\u9664","inspector.assignments":"\u53D8\u91CF\u8D4B\u503C","inspector.assignmentName":"\u53D8\u91CF\u540D","inspector.assignmentValue":"\u503C","inspector.addAssignment":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.assignerHint":"\u6309\u987A\u5E8F\u8D4B\u503C\uFF0C\u4E0B\u6E38\u53EF\u7528 {{#vars.<name>#}} \u8BFB\u53D6\u3002","operator.equals":"\u7B49\u4E8E","operator.notEquals":"\u4E0D\u7B49\u4E8E","operator.contains":"\u5305\u542B","operator.notContains":"\u4E0D\u5305\u542B","operator.startsWith":"\u5F00\u5934\u662F","operator.endsWith":"\u7ED3\u5C3E\u662F","operator.isEmpty":"\u4E3A\u7A7A","operator.isNotEmpty":"\u4E0D\u4E3A\u7A7A","operator.gt":"\u5927\u4E8E\uFF08\u6570\u5B57\uFF09","operator.lt":"\u5C0F\u4E8E\uFF08\u6570\u5B57\uFF09","operator.gte":"\u5927\u4E8E\u7B49\u4E8E","operator.lte":"\u5C0F\u4E8E\u7B49\u4E8E","run.variables":"\u53D8\u91CF","run.branchTrue":"true \u5206\u652F","run.branchFalse":"false \u5206\u652F","palette.section.code":"\u4EE3\u7801\u4E0E\u7F51\u7EDC","palette.code":"\u4EE3\u7801","palette.codeDesc":"\u8FD0\u884C Python / JavaScript \u7247\u6BB5","palette.http":"HTTP","palette.httpDesc":"\u53D1\u8D77\u53D7\u63A7 HTTP \u8BF7\u6C42","palette.agentDesc":"\u8FD0\u884C\u771F\u5B9E DSH Agent\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09","palette.toolDesc":"\u901A\u8FC7 DSH Agent \u5DE5\u5177\u5FAA\u73AF\u5B8C\u6210\u5DE5\u5177\u4EFB\u52A1","palette.section.knowledge":"\u77E5\u8BC6\u5E93","palette.knowledge":"\u77E5\u8BC6\u68C0\u7D22","palette.knowledgeDesc":"\u4ECE\u672C\u5730\u77E5\u8BC6\u5E93\u68C0\u7D22\u76F8\u5173\u6587\u6863\u5757","inspector.language":"\u8BED\u8A00","inspector.code":"\u4EE3\u7801","inspector.codeHint":"\u5B9A\u4E49 main(inputs) \u5E76\u8FD4\u56DE JSON \u53EF\u5E8F\u5217\u5316\u5BF9\u8C61\uFF1Binputs \u542B input\uFF08\u4E0A\u6E38\u6587\u672C\uFF09\u3001vars\uFF08\u5DE5\u4F5C\u6D41\u53D8\u91CF\uFF09\u3001nodes\uFF08\u5DF2\u6267\u884C\u8282\u70B9\u8F93\u51FA\uFF09\u3002","inspector.method":"\u65B9\u6CD5","inspector.url":"URL","inspector.headers":"Request Headers","inspector.headerName":"Header \u540D","inspector.headerValue":"\u503C","inspector.addHeader":"+ \u6DFB\u52A0 Header","inspector.body":"\u8BF7\u6C42\u4F53","inspector.timeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.httpHint":"URL / Header / Body \u652F\u6301\u53D8\u91CF\uFF1B\u4E0D\u8DDF\u968F\u91CD\u5B9A\u5411\uFF1B\u7981\u6B62\u8BBF\u95EE\u672C\u673A\u4E0E\u5185\u7F51\u5730\u5740\u3002","inspector.modelDefaultOption":"DSH \u9ED8\u8BA4\u6A21\u578B\uFF08\u8DDF\u968F\u8BBE\u7F6E\uFF09","inspector.modelOverrideHint":"\u7559\u7A7A\u5219\u4F7F\u7528 DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u9009\u62E9\u8282\u70B9\u7EA7\u6A21\u578B\u8986\u76D6\uFF0C\u5E76\u8BBE\u7F6E\u6E29\u5EA6\u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.modelVariableMode":"\u4F7F\u7528\u5DE5\u4F5C\u6D41\u73AF\u5883\u53D8\u91CF\u6A21\u578B\uFF08\u5171\u4EAB\uFF09","inspector.modelVariable":"\u6A21\u578B\u53D8\u91CF","inspector.modelVariableMissingOption":"\u7F3A\u5C11\u53D8\u91CF","inspector.modelVariableMissingHint":"\u5F15\u7528\u7684\u6A21\u578B\u53D8\u91CF\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5728\u300C\u6A21\u578B\u53D8\u91CF\u300D\u9762\u677F\u4E2D\u521B\u5EFA\u6216\u91CD\u65B0\u9009\u62E9\u3002","inspector.modelVariableBound":"\u751F\u6548\u6A21\u578B\uFF1A","inspector.modelVariableParamsOverride":"\u53C2\u6570\u6765\u81EA\u53D8\u91CF","inspector.modelVariableParamsOverrideHint":"\u8BE5\u6A21\u578B\u53D8\u91CF\u5DF2\u914D\u7F6E completion \u53C2\u6570\uFF0C\u8282\u70B9\u7EA7\u6E29\u5EA6/\u6700\u5927 Token/\u63A8\u7406\u5F3A\u5EA6\u5C06\u88AB\u5FFD\u7565\u3002","inspector.modelVariableHint":"\u6A21\u578B\u53D8\u91CF\u7531\u591A\u4E2A LLM \u8282\u70B9\u5171\u4EAB\uFF1B\u4FEE\u6539\u540E\u6240\u6709\u5F15\u7528\u8282\u70B9\u4F1A\u4E00\u8D77\u66F4\u65B0\u3002\u672A\u914D\u7F6E completion \u53C2\u6570\u65F6\uFF0C\u8282\u70B9\u7684\u6E29\u5EA6/Token/\u63A8\u7406\u5F3A\u5EA6\u4ECD\u4F5C\u4E3A\u56DE\u9000\u3002","inspector.manageModelVariables":"\u7BA1\u7406\u6A21\u578B\u53D8\u91CF","inspector.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","inspector.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","inspector.maxTokens":"\u6700\u5927\u8F93\u51FA Token\uFF08\u53EF\u9009\uFF09","inspector.separateReasoning":"\u542F\u7528 <think> \u63A8\u7406\u6807\u7B7E\u5206\u79BB","inspector.separateReasoningHint":"\u5F00\u542F\u540E\uFF0C<think>\u2026</think> \u5185\u5BB9\u4ECE text \u79FB\u5165 reasoning_content\uFF1BDSH \u539F\u751F reasoning \u59CB\u7EC8\u5355\u72EC\u8F93\u51FA\u3002","inspector.llmParamsHint":"DSH LLM \u670D\u52A1\u5F53\u524D\u652F\u6301 temperature\u3001max_tokens\u3001reasoning_effort\uFF1Btop_p\u3001\u9891\u7387\u60E9\u7F5A\u3001\u5B58\u5728\u60E9\u7F5A\u3001stop \u76EE\u524D\u4E0D\u53EF\u7528\u3002","inspector.structuredOutput":"\u542F\u7528\u7ED3\u6784\u5316\u8F93\u51FA","inspector.structuredOutputHint":"DSH \u5F53\u524D\u6CA1\u6709\u539F\u751F response_format\uFF1A\u542F\u7528\u540E\u4F1A\u628A JSON Schema \u52A0\u5165\u63D0\u793A\u8BCD\uFF0C\u5E76\u5BF9\u6A21\u578B\u8F93\u51FA\u505A JSON \u89E3\u6790\u4E0E Schema \u6821\u9A8C\uFF1B\u4E0D\u7B26\u5408\u65F6\u8282\u70B9\u5931\u8D25\u3002","inspector.schemaFields":"\u5B57\u6BB5","inspector.schemaJson":"JSON Schema","inspector.schemaAi":"AI \u751F\u6210","inspector.schemaAiHint":"\u7528\u81EA\u7136\u8BED\u8A00\u63CF\u8FF0\u9700\u8981\u8F93\u51FA\u7684\u5B57\u6BB5\u3001\u7C7B\u578B\u548C\u5FC5\u586B\u9879\uFF0C\u7531\u5F53\u524D LLM \u8282\u70B9\u6A21\u578B\uFF08\u672A\u6307\u5B9A\u5219\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF09\u751F\u6210 JSON Schema\uFF1B\u751F\u6210\u7ED3\u679C\u4F1A\u66FF\u6362\u5F53\u524D Schema\u3002","inspector.schemaAiPlaceholder":"\u4F8B\u5982\uFF1A\u63D0\u53D6\u4EA7\u54C1\u8BC4\u8BBA\u7684\u60C5\u611F\uFF08positive/negative/neutral\uFF09\u3001\u7F6E\u4FE1\u5EA6 0\u20131 \u548C\u7B80\u77ED\u6458\u8981\u3002","inspector.schemaAiDescription":"Schema \u9700\u6C42\u63CF\u8FF0","inspector.schemaAiGenerate":"\u751F\u6210 JSON Schema","inspector.schemaAiGenerating":"\u751F\u6210\u4E2D\u2026","inspector.schemaAiDescriptionRequired":"\u8BF7\u5148\u63CF\u8FF0\u60F3\u8981\u8F93\u51FA\u7684\u5B57\u6BB5","inspector.schemaAiResultHint":"\u751F\u6210\u540E\u4F1A\u81EA\u52A8\u5207\u6362\u5230 JSON Schema \u9875\uFF0C\u53EF\u7EE7\u7EED\u4FEE\u6539\uFF1B\u4E5F\u53EF\u4EE5\u5207\u56DE\u300C\u5B57\u6BB5\u300D\u9875\u8C03\u6574\u9876\u5C42\u5B57\u6BB5\u3002","inspector.schemaAddField":"+ \u6DFB\u52A0\u5B57\u6BB5","inspector.schemaRemoveField":"\u5220\u9664","inspector.schemaFieldName":"\u5B57\u6BB5\u540D","inspector.schemaFieldType":"\u7C7B\u578B","inspector.schemaFieldDescription":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","inspector.schemaFieldRequired":"\u5FC5\u586B","inspector.schemaFieldEnumValues":"\u679A\u4E3E\u503C\uFF08\u9017\u53F7\u5206\u9694\uFF09","inspector.schemaEmpty":"\u5C1A\u672A\u914D\u7F6E Schema","inspector.schemaInvalidPrefix":"Schema \u4E0D\u5408\u6CD5\uFF1A","inspector.schemaMustObject":"Schema \u5FC5\u987B\u662F\u4E00\u4E2A JSON \u5BF9\u8C61","inspector.schemaFieldsUnsupported":"\u5F53\u524D Schema \u65E0\u6CD5\u7528\u5B57\u6BB5\u7F16\u8F91\u5668\u5C55\u793A\uFF08\u6839\u9700\u4E3A object \u4E14 properties \u4E3A\u5BF9\u8C61\uFF09\uFF0C\u8BF7\u5728 JSON Schema \u4E2D\u7F16\u8F91\u3002","inspector.structuredOutputResultHint":"\u8FD0\u884C\u6210\u529F\u540E\uFF0C\u6821\u9A8C\u540E\u7684 JSON \u4F5C\u4E3A text \u4E0E structured_output \u5B57\u6BB5\u8F93\u51FA\uFF1B\u9876\u5C42\u5B57\u6BB5\u53EF\u7528 {{#nodes.<id>.structured_output.<field>#}} \u5F15\u7528\u3002","inspector.errorHandling":"\u5F02\u5E38\u5904\u7406","inspector.errorHandlingHint":"\u91CD\u8BD5\u8017\u5C3D\u540E\u6309\u7B56\u7565\u7EE7\u7EED\uFF1B\u5F02\u5E38\u5206\u652F\u9700\u8981\u4ECE\u8282\u70B9\u4E0B\u65B9\u7684\u300C\u5F02\u5E38\u300D\u51FA\u53E3\u8FDE\u63A5\u5230\u5904\u7406\u8282\u70B9\u3002","inspector.retryOnFailure":"\u5931\u8D25\u65F6\u91CD\u8BD5","inspector.retryMax":"\u6700\u5927\u91CD\u8BD5\u6B21\u6570\uFF081\u201310\uFF09","inspector.retryInterval":"\u91CD\u8BD5\u95F4\u9694\uFF08\u6BEB\u79D2\uFF0C100\u20135000\uFF09","inspector.retryBackoff":"\u6307\u6570\u9000\u907F","inspector.retryBackoffHint":"\u5F00\u542F\u540E\u6BCF\u6B21\u91CD\u8BD5\u7684\u7B49\u5F85\u65F6\u95F4\u6309\u9000\u907F\u4E58\u6570\u9012\u589E\uFF0C\u5E76\u53D7\u6700\u5927\u95F4\u9694\u9650\u5236\uFF1B\u5173\u95ED\u65F6\u4F7F\u7528\u56FA\u5B9A\u95F4\u9694\u3002","inspector.retryMultiplier":"\u9000\u907F\u4E58\u6570\uFF081\u201310\uFF09","inspector.retryMaxInterval":"\u6700\u5927\u9000\u907F\u95F4\u9694\uFF08\u6BEB\u79D2\uFF09","inspector.retryHint":"\u4EC5\u7F51\u7EDC\u3001\u6A21\u578B\u670D\u52A1\u3001\u8D85\u65F6\u4E0E 5xx \u7B49\u77AC\u65F6\u5931\u8D25\u4F1A\u81EA\u52A8\u91CD\u8BD5\uFF1B\u53D6\u6D88\u548C\u786E\u5B9A\u6027\u914D\u7F6E\u9519\u8BEF\u4E0D\u91CD\u8BD5\u3002","inspector.errorStrategy":"\u5F02\u5E38\u5904\u7406\u7B56\u7565","inspector.errorStrategyNone":"\u4E2D\u65AD\u8FD0\u884C\uFF08\u9ED8\u8BA4\uFF09","inspector.errorStrategyDefault":"\u4F7F\u7528\u9ED8\u8BA4\u503C\u7EE7\u7EED","inspector.errorStrategyFailBranch":"\u8D70\u5F02\u5E38\u5206\u652F","inspector.defaultValues":"\u5931\u8D25\u65F6\u7684\u9ED8\u8BA4\u8F93\u51FA","inspector.defaultValuesHint":"\u4EC5\u7B56\u7565\u4E3A\u300C\u4F7F\u7528\u9ED8\u8BA4\u503C\u7EE7\u7EED\u300D\u65F6\u751F\u6548\uFF1Btext \u4F5C\u4E3A\u4E0B\u4E00\u8282\u70B9\u7684\u8F93\u5165\uFF0C\u5176\u5B83\u5B57\u6BB5\u901A\u8FC7 {{#nodes.<id>.<\u5B57\u6BB5>#}} \u5F15\u7528\u3002","inspector.defaultValueAdd":"+ \u6DFB\u52A0\u9ED8\u8BA4\u8F93\u51FA","inspector.defaultValueRemove":"\u5220\u9664","inspector.defaultValueKey":"\u8F93\u51FA\u5B57\u6BB5","inspector.defaultValueType":"\u7C7B\u578B","inspector.defaultValueValue":"\u9ED8\u8BA4\u503C","inspector.defaultValueKeyPlaceholder":"\u5B57\u6BB5\u540D","inspector.failBranchHint":"\u8BF7\u628A\u8282\u70B9\u4E0B\u65B9\u7684\u300C\u5F02\u5E38\u300D\u51FA\u53E3\u8FDE\u63A5\u5230\u5904\u7406\u8282\u70B9\u3002\u53D1\u751F\u5931\u8D25\u65F6\uFF0C\u8BE5\u8282\u70B9\u4F1A\u8F93\u51FA error_message\uFF08\u9519\u8BEF\u4FE1\u606F\uFF09\u548C error_type\uFF08\u9519\u8BEF\u4EE3\u7801\uFF09\uFF0C\u5E76\u6CBF\u5F02\u5E38\u5206\u652F\u7EE7\u7EED\u3002","inspector.defaultValueErrorsHint":"\u5931\u8D25\u65F6\u8FD8\u4F1A\u81EA\u52A8\u8F93\u51FA error_message \u4E0E error_type\uFF1B\u9ED8\u8BA4\u503C\u7684\u7C7B\u578B\u4FE1\u606F\u4F1A\u4FDD\u7559\u5728 Dify DSL \u4E2D\u3002","inspector.vars":"\u53EF\u7528\u53D8\u91CF","inspector.varInput":"\u4E0A\u6E38\u8F93\u51FA","inspector.varPrefix":"\u53D8\u91CF","inspector.copied":"\u5DF2\u590D\u5236\uFF1A","inspector.copyFailed":"\u590D\u5236\u5931\u8D25\uFF08\u526A\u8D34\u677F\u4E0D\u53EF\u7528\uFF09","inspector.copyVar":"\u70B9\u51FB\u590D\u5236\u5F15\u7528","inspector.agentTask":"\u4EFB\u52A1 / Prompt","inspector.agentTaskHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u4F1A\u4F5C\u4E3A\u7528\u6237\u6D88\u606F\u53D1\u9001\u7ED9 DSH Agent\u3002","inspector.agentPreset":"Agent Preset\uFF08\u53EF\u9009\uFF09","inspector.agentPresetHint":"\u7559\u7A7A\u4F7F\u7528\u90E8\u7F72\u9ED8\u8BA4\uFF08standard\uFF09\uFF1B\u4F8B\u5982 standard / minimal / ptc / cordis\uFF08\u4EE5\u672C\u673A preset \u4E3A\u51C6\uFF09\u3002","inspector.agentCwd":"\u5DE5\u4F5C\u76EE\u5F55\uFF08\u53EF\u9009\uFF09","inspector.agentCwdHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u5DE5\u4F5C\u76EE\u5F55\uFF1BAgent \u7684\u5DE5\u5177\u5C06\u5728\u6B64\u76EE\u5F55\u6267\u884C\u3002","inspector.agentTimeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.agentMaxSteps":"\u6700\u5927\u6B65\u6570\uFF08\u53EF\u9009\uFF0C\u8F6F\u4E0A\u9650\uFF09","inspector.agentModelNote":"Agent \u8282\u70B9\u652F\u6301\u8282\u70B9\u7EA7\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6\u8986\u76D6\uFF1B\u672A\u8BBE\u7F6E\u65F6\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\u3002","inspector.agentHint":"\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\u7B49\u5F85\uFF0C\u5728\u8D85\u65F6\u524D\u5230\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u3002","inspector.toolBridgeHint":"DSH \u4E0D\u63D0\u4F9B\u6309\u540D\u79F0\u76F4\u63A5\u6267\u884C\u5DE5\u5177\u7684\u63D2\u4EF6 API\u3002\u5DE5\u5177\u8282\u70B9\u901A\u8FC7 DSH Agent \u7684\u5DE5\u5177\u5FAA\u73AF\u5B8C\u6210\u4EFB\u52A1\uFF1A\u8C03\u7528\u4ECD\u7ECF\u8FC7\u6743\u9650\u3001\u5BA1\u6279\u4E0E\u6C99\u7BB1\uFF1BDify \u7684\u5DE5\u5177\u5E02\u573A\u3001provider/tool_name \u4E0E\u53C2\u6570 Schema \u65E0\u6CD5\u8FC1\u79FB\u3002","inspector.toolHints":"\u5DE5\u5177\u63D0\u793A\uFF08\u53EF\u9009\uFF09","inspector.toolHintsHint":"\u586B\u5165\u5E0C\u671B Agent \u4F18\u5148\u5C1D\u8BD5\u7684\u5DE5\u5177\u540D\uFF08\u9017\u53F7\u6216\u6362\u884C\u5206\u9694\uFF09\u3002\u4EC5\u4F5C\u4E3A\u4EFB\u52A1\u63D0\u793A\uFF0C\u4E0D\u6784\u6210\u5F3A\u5236\u9650\u5236\uFF1B\u5B9E\u9645\u53EF\u7528\u5DE5\u5177\u7531\u6240\u9009 preset \u51B3\u5B9A\u3002","inspector.toolCatalog":"\u5F53\u524D\u5BBF\u4E3B\u4F5C\u7528\u57DF\u53EF\u89C1\u5DE5\u5177\uFF08\u53EA\u8BFB\uFF09","inspector.toolCatalogHint":"\u8FD9\u91CC\u8BFB\u53D6\u7684\u662F\u63D2\u4EF6\u4F5C\u7528\u57DF\u901A\u8FC7 ctx.tools.getAll() \u53EF\u5217\u51FA\u7684\u6761\u76EE\uFF0C\u53EF\u80FD\u4E0D\u542B preset \u8FD0\u884C\u65F6\u6CE8\u5165\u7684\u5185\u7F6E\u5DE5\u5177\uFF1B\u5B9E\u9645\u53EF\u7528\u4EE5\u6240\u9009 preset \u4E3A\u51C6\u3002\u70B9\u51FB\u5DE5\u5177\u540D\u52A0\u5165\u63D0\u793A\uFF0C\u4E0D\u4EE3\u8868\u6388\u6743\u6216\u5F3A\u5236\u9650\u5B9A\u3002","inspector.toolCatalogEmpty":"\u672A\u8BFB\u53D6\u5230\u5BBF\u4E3B\u5DE5\u5177\u6E05\u5355\uFF1BAgent \u4ECD\u53EF\u4F7F\u7528\u5176 preset \u63D0\u4F9B\u7684\u5DE5\u5177\u3002","inspector.toolModelNote":"\u5DE5\u5177\u8282\u70B9\u652F\u6301\u8282\u70B9\u7EA7\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6\u8986\u76D6\uFF1B\u672A\u8BBE\u7F6E\u65F6\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\u3002","inspector.toolHint":"\u5DE5\u5177\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF0C\u7531 Agent \u51B3\u5B9A\u662F\u5426\u4EE5\u53CA\u5982\u4F55\u8C03\u7528\u5DE5\u5177\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\uFF0C\u76F4\u5230\u5728\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u6216\u5728\u8D85\u65F6\u524D\u53D6\u6D88\u3002DSH \u4FA7\u6CA1\u6709 Dify \u7684 provider/\u5DE5\u5177\u53C2\u6570\u7ED1\u5B9A\u3002","inspector.toolOutputHint":"\u8F93\u51FA\uFF1Atext\uFF08\u4E3B\u8F93\u51FA\uFF09\u3001sessionId\u3001provider\u3001model\u3001steps\u3001toolCalls\u3001turnEndReason\uFF0C\u4EE5\u53CA\u53EF\u7528\u65F6\u7684 inputTokens/outputTokens/totalTokens\u3002","env.title":"\u6A21\u578B\u53D8\u91CF\uFF08\u73AF\u5883\u53D8\u91CF LLM \u7C7B\u578B\uFF09","env.subtitle":"\u591A\u4E2A LLM \u8282\u70B9\u53EF\u5F15\u7528\u540C\u4E00\u4E2A\u53D8\u91CF\uFF1B\u4FEE\u6539\u53D8\u91CF\u540E\u5F15\u7528\u8282\u70B9\u5171\u4EAB\u65B0\u6A21\u578B\u3002\u5F53\u524D\u4EC5\u652F\u6301 LLM \u7C7B\u578B\u3002","env.empty":"\u8FD8\u6CA1\u6709\u6A21\u578B\u53D8\u91CF","env.new":"+ \u65B0\u5EFA\u6A21\u578B\u53D8\u91CF","env.name":"\u53D8\u91CF\u540D","env.namePlaceholder":"\u4F8B\u5982 SHARED_MODEL","env.nameHint":"\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u4EC5\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\uFF1B\u6539\u540D\u4F1A\u81EA\u52A8\u540C\u6B65\u5F15\u7528\u5B83\u7684\u8282\u70B9\u3002","env.model":"\u6A21\u578B\uFF08provider / model\uFF09","env.modelPlaceholder":"\u9009\u62E9 DSH \u6A21\u578B","env.modelMissing":"\u8BF7\u9009\u62E9 provider/model\uFF08\u5F53\u524D\u4E3A\u7A7A\uFF09","env.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","env.maxTokens":"\u6700\u5927\u8F93\u51FA Token\uFF08\u53EF\u9009\uFF09","env.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","env.completionHint":"\u4EFB\u586B\u4E00\u4E2A\u53C2\u6570\u5373\u8986\u76D6\u5F15\u7528\u8282\u70B9\u7684\u6E29\u5EA6/\u6700\u5927 Token/\u63A8\u7406\u5F3A\u5EA6\uFF1B\u5168\u90E8\u7559\u7A7A\u5219\u4F7F\u7528\u5404\u8282\u70B9\u81EA\u5DF1\u7684\u53C2\u6570\u3002","env.description":"\u8BF4\u660E\uFF08\u53EF\u9009\uFF09","env.delete":"\u5220\u9664\u53D8\u91CF","env.deleteHint":"\u5220\u9664\u4F1A\u628A\u5F15\u7528\u8BE5\u53D8\u91CF\u7684 LLM \u8282\u70B9\u5207\u56DE\u8282\u70B9\u6A21\u578B\uFF08\u4E0D\u518D\u5F15\u7528\u53D8\u91CF\uFF09\u3002","env.close":"\u5173\u95ED","inspector.knowledgeBase":"\u77E5\u8BC6\u5E93","inspector.knowledgeNone":"\u672A\u9009\u62E9\u77E5\u8BC6\u5E93","inspector.knowledgeBaseHint":"\u9009\u62E9\u672C\u5730\u77E5\u8BC6\u5E93\uFF1B\u9700\u5148\u5728\u300C\u77E5\u8BC6\u5E93\u300D\u9762\u677F\u521B\u5EFA\u5E76\u6DFB\u52A0\u6587\u6863\u3002","inspector.knowledgeManage":"\u7BA1\u7406\u77E5\u8BC6\u5E93","inspector.knowledgeQuery":"\u67E5\u8BE2\u6A21\u677F","inspector.knowledgeQueryHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.knowledgeTopK":"Top K\uFF081\u201310\uFF09","inspector.knowledgeThreshold":"\u5F97\u5206\u9608\u503C\uFF08\u53EF\u9009\uFF09","inspector.knowledgeHint":"\u6309 [n] \u6807\u9898 (chunk, score) \u4E0E\u6B63\u6587\u683C\u5F0F\u5316\u68C0\u7D22\u7ED3\u679C\u4F5C\u4E3A\u8F93\u51FA\u6587\u672C\uFF1B\u65E0\u547D\u4E2D\u65F6\u8F93\u51FA\u4E3A\u7A7A\u3002\u4E5F\u53EF\u5728\u4E0B\u6E38\u5F15\u7528 sources / count \u5B57\u6BB5\u3002"},rk={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"Save","toolbar.run":"Run","toolbar.stop":"Stop","toolbar.monitor":"Monitor","toolbar.knowledge":"Knowledge","toolbar.modelVars":"Model variables","toolbar.modelVarsTitle":"Workflow environment variables (LLM)","toolbar.reload":"Reload","toolbar.untitled":"New workflow","toolbar.dirty":"Unsaved","toolbar.saved":"Saved","toolbar.default":"Default template","toolbar.apps":"Workflows","toolbar.new":"New","toolbar.duplicate":"Duplicate","toolbar.duplicateConfirm":"There are unsaved changes; the saved version will be duplicated. Continue?","toolbar.delete":"Delete","toolbar.undo":"Undo","toolbar.redo":"Redo","toolbar.deleteConfirm":"Delete the current workflow? This cannot be undone.","toolbar.switchConfirm":"There are unsaved changes. Switch workflows anyway?","toolbar.import":"Import DSL","toolbar.export":"Export DSL","toolbar.importConfirm":"Importing a Dify DSL replaces the current canvas. Unsaved changes will be lost. Continue?","toolbar.imported":"Dify DSL imported (not saved yet)","toolbar.exported":"Dify DSL exported","toolbar.loading":"Loading\u2026","palette.title":"Nodes","palette.start":"Start","palette.llm":"LLM","palette.agent":"Agent","palette.tool":"Tool","palette.questionClassifier":"Question Classifier","palette.parameterExtractor":"Parameter Extractor","palette.aggregator":"Variable Aggregator","palette.documentExtractor":"Document Extractor","palette.listOperator":"List Operator","palette.end":"Output","palette.answer":"Answer","palette.startDesc":"Workflow entry and user input","palette.llmDesc":"Call a DSH model","palette.questionClassifierDesc":"Classify input into preset categories with an LLM","palette.parameterExtractorDesc":"Extract structured parameters from input","palette.aggregatorDesc":"Pick the first available variable to merge branches","palette.documentExtractorDesc":"Extract text from local text/PDF/Office documents","palette.listOperatorDesc":"Filter, extract, sort or limit arrays","palette.endDesc":"Return workflow results to the caller","palette.answerDesc":"Terminal answer output (Chatflow style)","palette.hint":"Click or drag a node onto the canvas, then connect handles. Select a node to edit it on the right.","palette.clickHint":"Click to add or drag onto the canvas","inspector.title":"Node properties","inspector.empty":"Select a node to edit its properties. Backspace / Delete removes the selected node or edge.","inspector.titleField":"Node name","inspector.input":"User input","inspector.systemPrompt":"System prompt (optional)","inspector.prompt":"Prompt template","inspector.promptHint":"Use {{input}} for the upstream text.","inspector.promptMessages":"Prompt messages","inspector.promptMessagesHint":"Each message supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; system messages usually come first.","inspector.jinja2":"Jinja2","inspector.jinja2ToggleTitle":"Switch this message between plain text and Jinja2","inspector.jinja2ModeHint":"Jinja2 templates (Nunjucks dialect) use mapped input variables; when enabled this message is rendered as Jinja2.","inspector.jinja2Placeholder":"e.g. {% for item in items %}{{ loop.index }}. {{ item }}{% endfor %}","inspector.jinja2Vars":"Jinja2 input variables","inspector.jinja2VarsHint":"Map workflow values to Jinja2 variables; use {{ name }} in the template. Each value must be a single reference (like {{input}} or {{#nodes.<id>.<field>#}}); JSON arrays/objects are parsed automatically. The template only sees these mapped variables (input/nodes/vars are not implicitly available); renaming a variable rewrites its name in templates.","inspector.jinja2VarName":"Variable name","inspector.jinja2VarValue":"Reference","inspector.jinja2VarNamePlaceholder":"e.g. items","inspector.jinja2VarValuePlaceholder":"e.g. {{input}}","inspector.jinja2AddVar":"+ Add input variable","inspector.jinja2RemoveVar":"Remove","inspector.jinja2NoVars":"No input variables mapped yet; the template can only use constants.","inspector.context":"Context","inspector.contextEnabled":"Enable context variable","inspector.contextVariable":"Context variable","inspector.contextPlaceholder":"e.g. {{#nodes.knowledge_1.result#}}","inspector.contextHint":"Choose one upstream variable as context (such as a knowledge-retrieval result/text). {{#context#}} in normal prompt messages is replaced with its value. Jinja2 messages are not substituted automatically; map it explicitly as an input variable.","inspector.contextInsert":"Insert {{#context#}} into the last plain user message","inspector.contextNotUsed":"Context is enabled, but no plain prompt message contains {{#context#}}; it will not enter the prompt, although citations are still emitted.","inspector.contextPlaceholderDisabled":"The prompt contains {{#context#}}, but context is disabled; it will render as empty text.","inspector.contextMissingVariable":"Context is enabled but no variable is selected; it will render as empty context.","inspector.contextCitationsHint":"When context references a knowledge-retrieval node, its sources become the LLM citations field and are shown in the run result.","inspector.vision":"Vision (image input)","inspector.visionEnabled":"Enable image input (vision)","inspector.visionPaths":"Local image paths (one per line)","inspector.visionPlaceholder":"e.g. C:\\images\\chart.png","inspector.visionHint":"Local images are read at run time and sent as DSH image content; PNG/JPEG/WebP/GIF, up to 8 images. Dify file variables are not migrated; this uses local paths. Text-only models receive DSH text placeholders.","inspector.visionEmpty":"Vision is enabled, but no image paths are configured; this run sends no images.","inspector.visionDetail":"Image detail","inspector.visionDetailHigh":"High","inspector.visionDetailLow":"Low","inspector.visionDetailHint":"Dify-compatible field; DSH currently sizes request images through its attachment service, so this does not change runtime behavior.","inspector.messageRole":"Message role","inspector.roleSystem":"System","inspector.roleUser":"User","inspector.roleAssistant":"Assistant","inspector.addMessage":"+ Add message","inspector.addSystem":"+ System","inspector.addUser":"+ User","inspector.addAssistant":"+ Assistant","inspector.moveMessageUp":"Move up","inspector.moveMessageDown":"Move down","inspector.removeMessage":"Remove","inspector.model":"Model","inspector.modelDefault":"DSH default model","inspector.modelNone":"No model available","inspector.endHint":"The Output node writes configured variables into result.outputs; without variables it passes through the upstream text.","inspector.outputs":"Output variables","inspector.outputsHint":"Configured variables are exposed in result.outputs; names must be unique across the workflow. Leave empty to keep the legacy pass-through behavior.","inspector.outputVariableName":"Variable name","inspector.outputVariableValue":"Source","inspector.outputVariableType":"Type","inspector.outputAddVariable":"+ Add output variable","inspector.outputRemoveVariable":"Remove","inspector.outputMoveUp":"Move up","inspector.outputMoveDown":"Move down","inspector.outputEmpty":"No output variables configured; the upstream text is passed through.","inspector.classifierHint":"Runs the model and follows exactly one selected class branch. Downstream input is class_name; available variables: class_name, class_label, class_id, usage. Connect an outgoing edge for every class; a missing edge fails the run when that class is selected.","inspector.classifierQuery":"Input variable","inspector.classifierQueryHint":"Supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; defaults to {{input}}.","inspector.classifierInstruction":"Classification instruction (optional)","inspector.classifierInstructionHint":"Additional rules for the model; variable references are supported and included with the class list.","inspector.classifierClasses":"Classes","inspector.classifierClassesHint":"Category descriptions are shown to the model and returned as class_name. Branch labels appear in the editor/handles and are returned as class_label. Each class id is an outgoing handle; deleting a class removes its edges.","inspector.classifierClassLabel":"Branch label","inspector.classifierClassLabelPlaceholder":"e.g. Math","inspector.classifierClassName":"Category description","inspector.classifierClassNamePlaceholder":"Describe the inputs that belong here, e.g. math or logic questions","inspector.classifierAddClass":"+ Add class","inspector.classifierRemoveClass":"Remove","inspector.classifierMoveUp":"Move up","inspector.classifierMoveDown":"Move down","inspector.classifierDefaultLabel":"Class","inspector.classifierModelHint":"Leave empty to use the DSH default model; model, temperature, max tokens and reasoning effort can be overridden.","inspector.extractorHint":"Uses a model to extract parameters from the input. Each parameter becomes an output field; downstream input is the JSON of all parameters. Available variables: each parameter name, __is_success, __reason, __usage; __is_success is 1 on success.","inspector.extractorQuery":"Input variable","inspector.extractorQueryHint":"Supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; defaults to {{input}}.","inspector.extractorInstruction":"Instruction (optional)","inspector.extractorInstructionHint":"Additional extraction rules; variable references are supported.","inspector.extractorParameters":"Parameters to extract","inspector.extractorParametersHint":"Names start with a letter or underscore and are at most 30 characters. Descriptions are sent to the model in the schema; Required is used for prompting and result validation.","inspector.extractorAddParameter":"+ Add parameter","inspector.extractorRemoveParameter":"Remove","inspector.extractorMoveUp":"Move up","inspector.extractorMoveDown":"Move down","inspector.extractorParameterName":"Name","inspector.extractorParameterType":"Type","inspector.extractorParameterDescription":"Description","inspector.extractorParameterRequired":"Required","inspector.extractorParameterOptions":"Enum options (comma separated, optional)","inspector.extractorParameterOptionsHint":"String parameters only; used as an enum constraint for the model and result validation, exported as the select type.","inspector.extractorParameterDescriptionPlaceholder":"Describe the parameter, e.g. user name","inspector.extractorParameterDefaultDescription":"Describe the parameter to extract","inspector.extractorEmpty":"No parameters configured; add at least one before saving or running.","inspector.extractorModelHint":"Leave empty to use the DSH default model; model, temperature, max tokens and reasoning effort can be overridden.","inspector.aggregatorHint":"Selects the first executed variable in list order; references to unexecuted branches are skipped. Without grouping the output is output; with grouping enabled the outputs are <group>.output and the primary output is the first matched group. If no candidate is available, the node succeeds with an empty output and no output field.","inspector.aggregatorOutputType":"Output type (hint)","inspector.aggregatorOutputTypeHint":"Used for DSL and editor hints; the selected value is preserved at run time.","inspector.aggregatorVariables":"Variables (in priority order)","inspector.aggregatorVariablesHint":"Each entry must be a single reference; the first resolvable reference is selected. Available variables are listed below.","inspector.aggregatorVariablePlaceholder":"e.g. {{#nodes.tpl_a.text#}}","inspector.aggregatorAddVariable":"+ Add variable","inspector.aggregatorRemoveVariable":"Remove","inspector.aggregatorMoveUp":"Move up","inspector.aggregatorMoveDown":"Move down","inspector.aggregatorEmpty":"No variables configured; add at least one before saving or running.","inspector.aggregatorGroupEnabled":"Enable grouping","inspector.aggregatorGroupEnabledHint":"When enabled, multiple groups can be aggregated; each group picks its first available input. Downstream references use {{#nodes.<id>.<group>.output#}}.","inspector.aggregatorGroups":"Groups","inspector.aggregatorAddGroup":"+ Add group","inspector.aggregatorGroupName":"Group name","inspector.aggregatorGroupRemove":"Remove group","inspector.aggregatorGroupHint":"Group names start with a letter or underscore, are unique and at most 30 characters; renaming a group does not update downstream references.","inspector.documentHint":"Reads local files and extracts text. The input may resolve to one path or a JSON array of paths. PDF/DOCX/XLSX/PPTX use the DSH-bundled Python helper; text-like formats are handled in Node. Each file is capped at 20 MB; an empty input succeeds with empty text.","inspector.documentSource":"Input (local path or JSON array)","inspector.documentSourceHint":'Supports templates such as {{input}} or {{#nodes.start.input#}}. The value may be one local path or a JSON string array (for example ["C:/docs/a.pdf","C:/docs/b.docx"]). Relative paths resolve from the Host process working directory.',"inspector.documentFormatsHint":"Supports txt/md/html/xml/log/ini/toml/code text, json, yaml/yml and csv/tsv; plus pdf (pypdf), docx (python-docx), xlsx (openpyxl) and pptx (python-pptx). doc/xls/ppt, images and audio/video are not supported.","inspector.listHint":"The input must resolve to JSON array text. Operations run in the order filter \u2192 extract Nth \u2192 sort \u2192 take first N; an empty array skips all operations. The item type controls strict validation and which operators are available.","inspector.listSource":"Input (JSON array)","inspector.listSourceHint":"Supports templates such as {{input}} or {{#nodes.<id>.result#}}; the resolved value must be JSON array text.","inspector.listItemType":"Item type","inspector.listItemTypeHint":"Elements are strictly validated against this type at run time; mismatches return LIST_SOURCE_TYPE_MISMATCH.","inspector.listFilter":"Filter conditions","inspector.listFilterEnabled":"Enable filter","inspector.listFilterAdd":"+ Add condition","inspector.listFilterRemove":"Remove","inspector.listFilterKey":"File field","inspector.listFilterOperator":"Operator","inspector.listFilterValue":"Value","inspector.listFilterEmpty":"With filtering enabled and no conditions, the result is empty (same as the reference implementation).","inspector.listConditionValuePlaceholder":"Value (variables supported)","inspector.listFileListPlaceholder":'List value, e.g. ["image"] or image,document',"inspector.listExtract":"Extract item","inspector.listExtractEnabled":"Enable extract Nth","inspector.listExtractSerial":"Index (1-based, variables supported)","inspector.listExtractHint":"Runs after filtering and before sorting/limiting; out-of-range or invalid indexes return LIST_INVALID_INDEX.","inspector.listOrder":"Sort","inspector.listOrderEnabled":"Enable sort","inspector.listOrderDirection":"Direction","inspector.listOrderAsc":"Ascending","inspector.listOrderDesc":"Descending","inspector.listOrderKey":"File field","inspector.listOrderHint":"Strings sort by Unicode code point; numbers and booleans by value; file arrays by the selected field.","inspector.listLimit":"Take first N","inspector.listLimitEnabled":"Enable top N","inspector.listLimitSize":"Count","inspector.listLimitHint":"0 returns an empty array; a negative value disables the limit.","inspector.listOutputHint":"Outputs: result (JSON array text, same as primary output), first_record, last_record, count. For an empty array first_record/last_record are empty strings.","inspector.answer":"Answer","inspector.answerHint":"Supports variables (for example {{input}}, {{#nodes.<id>.text#}}); Answer is a terminal node with no outgoing edge. Multiple answer branches are allowed.","inspector.delete":"Delete node","inspector.runTo":"Run to this node","inspector.runToHint":"Execute from Start along the active path up to this node; later nodes are skipped and no run-history entry is written.","inspector.runSingle":"Run node only","inspector.runSingleHint":"Execute only this node (no upstream/downstream); provide input manually and no run-history entry is written.","run.title":"Run result","run.hint":"Click Run to execute the workflow.","run.empty":"(empty model response)","run.clear":"Clear","run.history":"History","run.historyTitle":"Run history","run.historyView":"History","run.historySuccess":"success","run.historyFailed":"failed","run.historyEmpty":"No runs recorded yet","run.historyStream":"stream","run.clearHistory":"Clear history","run.clearHistoryConfirm":"Clear all run history for this workflow? This cannot be undone.","run.backToResult":"Back to result","run.previewOutput":"Stopped at node","run.previewHint":"Executed only up to this node (later nodes skipped; no run-history entry)","run.singleOutput":"Node only","run.singleHint":"Executed only this node (no upstream/downstream; no run-history entry)","single.title":"Run node only","single.desc":"Only the selected node runs; upstream and downstream nodes are skipped.","single.input":"Input (passed as this node's input)","single.note":"Upstream outputs and variables are empty; templates referencing them may fail.","single.run":"Run","single.cancel":"Cancel","run.stop":"Stop run","run.cancelled":"Run cancelled","monitor.title":"Run monitoring","monitor.subtitle":"Based on retained run history","monitor.retention":"Most recent 20 runs per workflow","monitor.refresh":"Refresh","monitor.close":"Close","monitor.loading":"Loading monitoring data\u2026","monitor.error":"Failed to load monitoring data","monitor.empty":"No run data yet","monitor.totalRuns":"Total runs","monitor.successRate":"Success rate","monitor.avgDuration":"Avg duration","monitor.totalTokens":"Total tokens","monitor.success":"success","monitor.failed":"failed","monitor.cancelled":"cancelled","monitor.appsWithRuns":"workflows with runs","monitor.totalDuration":"total time","monitor.inputTokens":"in","monitor.outputTokens":"out","monitor.byWorkflow":"By workflow","monitor.recentRuns":"Recent runs","monitor.appColumn":"Workflow","monitor.runs":"Runs","monitor.rate":"Success","monitor.avg":"Avg","monitor.tokens":"Tokens","monitor.lastRun":"Last run","kb.title":"Knowledge base","kb.subtitle":"Local documents \xB7 chunking \xB7 BM25 lexical retrieval (v1)","kb.refresh":"Refresh","kb.close":"Close","kb.name":"Name","kb.description":"Description (optional)","kb.create":"Create knowledge base","kb.empty":"No knowledge bases yet. Create one first.","kb.selectHint":"Select a knowledge base on the left to manage documents and test retrieval.","kb.documents":"Documents","kb.addDoc":"Add document","kb.docTitle":"Document title (optional)","kb.docText":"Document text (plain text)","kb.docTitlePlaceholder":"e.g. Product notes","kb.docTextPlaceholder":"Paste plain text to ingest\u2026","kb.docAdd":"Add document","kb.docDelete":"Delete","kb.docDeleteConfirm":"Delete this document?","kb.kbDelete":"Delete knowledge base","kb.kbDeleteConfirm":"Delete this knowledge base and all its documents? This cannot be undone.","kb.chunks":"chunks","kb.noDocs":"No documents yet","kb.testTitle":"Retrieval test","kb.query":"Query","kb.queryPlaceholder":"Enter a question or keywords\u2026","kb.topK":"Top K","kb.search":"Search","kb.searching":"Searching\u2026","kb.noHits":"No hits","kb.score":"score","kb.totalChunks":"total chunks","kb.loading":"Loading\u2026","kb.nameRequired":"Enter a knowledge base name.","kb.textRequired":"Enter document text.","kb.queryRequired":"Enter a query.","kb.pickFile":"Read text file","kb.pickFileHint":"Supports .txt / .md / .json / .csv / .log (up to 300,000 chars)","kb.fileEmpty":"The file is empty.","kb.fileTooLarge":"The file exceeds the 300,000 character limit.","kb.fileReadFailed":"Failed to read the file.","run.step":"Node","run.output":"Final output","run.live":"Streaming","run.liveWaiting":"Waiting for model output\u2026","run.reasoning":"Reasoning","run.citations":"Citations","run.classBranch":"Class","run.extractFailed":"Extraction validation failed","run.outputs":"Output variables","run.nodeRunning":"running\u2026","run.nodeDone":"done","run.nodeError":"error","run.retrying":"retrying","run.retries":"retries","run.fallbackDefault":"default value","run.fallbackFailBranch":"fail branch","run.defaultInput":"Enter the text to process","run.confirmReload":"There are unsaved changes. Reload anyway?","status.loading":"Loading workflow\u2026","status.saved":"Saved","status.running":"Running\u2026","status.runningTo":"Running to","status.runningSingle":"Running node only","status.done":"Run finished","status.ranTo":"Stopped at","status.ranSingle":"Ran node only","status.dirty":"Unsaved changes","palette.section.basic":"Basic","palette.section.model":"Model","palette.section.logic":"Logic & data","palette.template":"Template","palette.templateDesc":"Compose text and variables","palette.ifElse":"If / else","palette.ifElseDesc":"Route to true / false branches","palette.assigner":"Variable assigner","palette.assignerDesc":"Write workflow variables for downstream nodes","inspector.nodeId":"Node ID","inspector.template":"Template","inspector.templateHint":"Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}}.","inspector.varHint":"Variables: {{input}} is the upstream text; {{#nodes.<id>.text#}} reads a node output; {{#vars.<name>#}} reads a variable.","inspector.ifElseHint":"When the condition passes, the true outlet is used; otherwise the false outlet.","inspector.logic":"Combine conditions","inspector.logicAnd":"All must match (AND)","inspector.logicOr":"Any may match (OR)","inspector.condition":"Condition","inspector.conditionLeft":"Left value","inspector.conditionOperator":"Operator","inspector.conditionRight":"Right value","inspector.addCondition":"+ Add condition","inspector.remove":"Remove","inspector.assignments":"Variable assignments","inspector.assignmentName":"Variable name","inspector.assignmentValue":"Value","inspector.addAssignment":"+ Add variable","inspector.assignerHint":"Assignments run in order; downstream nodes read them with {{#vars.<name>#}}.","operator.equals":"equals","operator.notEquals":"does not equal","operator.contains":"contains","operator.notContains":"does not contain","operator.startsWith":"starts with","operator.endsWith":"ends with","operator.isEmpty":"is empty","operator.isNotEmpty":"is not empty","operator.gt":"greater than (number)","operator.lt":"less than (number)","operator.gte":"greater than or equal","operator.lte":"less than or equal","run.variables":"Variables","run.branchTrue":"true branch","run.branchFalse":"false branch","palette.section.code":"Code & network","palette.code":"Code","palette.codeDesc":"Run a Python / JavaScript snippet","palette.http":"HTTP","palette.httpDesc":"Make a guarded HTTP request","palette.agentDesc":"Run a real DSH agent with a tool loop","palette.toolDesc":"Complete a tool task through a DSH agent tool loop","palette.section.knowledge":"Knowledge","palette.knowledge":"Knowledge retrieval","palette.knowledgeDesc":"Retrieve relevant chunks from a local knowledge base","inspector.language":"Language","inspector.code":"Code","inspector.codeHint":"Define main(inputs) returning a JSON-serializable value; inputs contains input, vars and nodes.","inspector.method":"Method","inspector.url":"URL","inspector.headers":"Request headers","inspector.headerName":"Header name","inspector.headerValue":"Value","inspector.addHeader":"+ Add header","inspector.body":"Request body","inspector.timeout":"Timeout (ms)","inspector.httpHint":"Variables work in URL, headers and body; redirects are not followed; private and loopback addresses are blocked.","inspector.modelDefaultOption":"DSH default model (follow settings)","inspector.modelOverrideHint":"Leave empty to use the current DSH default. You can override provider/model per node and set temperature and reasoning effort.","inspector.modelVariableMode":"Use a workflow model variable (shared)","inspector.modelVariable":"Model variable","inspector.modelVariableMissingOption":"missing variable","inspector.modelVariableMissingHint":"The referenced model variable does not exist; create it in the Model variables panel or choose another one.","inspector.modelVariableBound":"Effective model:","inspector.modelVariableParamsOverride":"parameters from variable","inspector.modelVariableParamsOverrideHint":"This model variable sets completion parameters; node temperature, max tokens and reasoning effort are ignored.","inspector.modelVariableHint":"Model variables are shared by LLM nodes; changing one updates every node that references it. If the variable has no completion parameters, node temperature, max tokens and reasoning effort remain the fallback.","inspector.manageModelVariables":"Manage model variables","inspector.temperature":"Temperature (optional, 0\u20132)","inspector.reasoningEffort":"Reasoning effort (optional)","inspector.maxTokens":"Max output tokens (optional)","inspector.separateReasoning":"Separate <think> reasoning tags","inspector.separateReasoningHint":"When enabled, <think>\u2026</think> content moves from text into reasoning_content; native DSH reasoning is always streamed separately.","inspector.llmParamsHint":"The DSH LLM service currently accepts temperature, max_tokens and reasoning_effort; top_p, frequency penalty, presence penalty and stop are not available yet.","inspector.structuredOutput":"Enable structured output","inspector.structuredOutputHint":"DSH has no native response_format: when enabled, the JSON Schema is added to the prompt and the model output is parsed and validated. A non-conforming answer fails the node.","inspector.schemaFields":"Fields","inspector.schemaJson":"JSON Schema","inspector.schemaAi":"AI generate","inspector.schemaAiHint":"Describe the fields, types and required fields in natural language. The current LLM node model (or the DSH default) generates a JSON Schema; the result replaces the current Schema.","inspector.schemaAiPlaceholder":"e.g. Extract the review sentiment (positive/negative/neutral), a confidence score 0\u20131, and a short summary.","inspector.schemaAiDescription":"Schema description","inspector.schemaAiGenerate":"Generate JSON Schema","inspector.schemaAiGenerating":"Generating\u2026","inspector.schemaAiDescriptionRequired":"Describe the fields you want first.","inspector.schemaAiResultHint":"After generation the editor switches to the JSON Schema tab; you can keep editing there or switch back to Fields for top-level changes.","inspector.schemaAddField":"+ Add field","inspector.schemaRemoveField":"Remove","inspector.schemaFieldName":"Field name","inspector.schemaFieldType":"Type","inspector.schemaFieldDescription":"Description (optional)","inspector.schemaFieldRequired":"Required","inspector.schemaFieldEnumValues":"Enum values (comma-separated)","inspector.schemaEmpty":"Schema is empty","inspector.schemaInvalidPrefix":"Invalid schema: ","inspector.schemaMustObject":"Schema must be a JSON object","inspector.schemaFieldsUnsupported":"This schema cannot be shown in the field editor (root must be object with object properties); edit it in JSON Schema.","inspector.structuredOutputResultHint":"On success the validated JSON is output as text and structured_output; top-level fields are available as {{#nodes.<id>.structured_output.<field>#}}.","inspector.errorHandling":"Error handling","inspector.errorHandlingHint":'After retries are exhausted, continue with the configured strategy; a fail branch needs an edge from the "error" outlet below the node.',"inspector.retryOnFailure":"Retry on failure","inspector.retryMax":"Max retries (1\u201310)","inspector.retryInterval":"Retry interval (ms, 100\u20135000)","inspector.retryBackoff":"Exponential backoff","inspector.retryBackoffHint":"When enabled, the wait grows by the backoff multiplier and is capped by the max interval; otherwise a fixed interval is used.","inspector.retryMultiplier":"Backoff multiplier (1\u201310)","inspector.retryMaxInterval":"Max backoff interval (ms)","inspector.retryHint":"Only transient failures such as networks, model services, timeouts and 5xx responses are retried; cancellations and deterministic configuration errors are not.","inspector.errorStrategy":"Fallback strategy","inspector.errorStrategyNone":"Stop the run (default)","inspector.errorStrategyDefault":"Continue with default values","inspector.errorStrategyFailBranch":"Take the fail branch","inspector.defaultValues":"Default outputs on failure","inspector.defaultValuesHint":'Only used with "Continue with default values"; text becomes the next node input, other fields are referenced as {{#nodes.<id>.<field>#}}.',"inspector.defaultValueAdd":"+ Add default output","inspector.defaultValueRemove":"Remove","inspector.defaultValueKey":"Output field","inspector.defaultValueType":"Type","inspector.defaultValueValue":"Default value","inspector.defaultValueKeyPlaceholder":"Field name","inspector.failBranchHint":'Connect the "error" outlet below the node to an error handler. On failure the node exposes error_message and error_type, then continues along the fail branch.',"inspector.defaultValueErrorsHint":"On failure error_message and error_type are always added; default value types are preserved in Dify DSL.","inspector.vars":"Available variables","inspector.varInput":"upstream output","inspector.varPrefix":"variable","inspector.copied":"Copied: ","inspector.copyFailed":"Copy failed (clipboard unavailable)","inspector.copyVar":"Click to copy reference","inspector.agentTask":"Task / prompt","inspector.agentTaskHint":"Supports variables; sent as the user message to the DSH agent.","inspector.agentPreset":"Agent preset (optional)","inspector.agentPresetHint":"Empty uses the deployment default (standard); for example standard / minimal / ptc / cordis, as installed here.","inspector.agentCwd":"Working directory (optional)","inspector.agentCwdHint":"Empty uses the DSH default working directory; the agent runs tools there.","inspector.agentTimeout":"Timeout (ms)","inspector.agentMaxSteps":"Max steps (optional, soft cap)","inspector.agentModelNote":"Agent nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.","inspector.agentHint":"Creates a real DSH agent session with a tool loop. Tool calls that need approval stay paused until approved in that session or the timeout expires.","inspector.toolBridgeHint":"DSH exposes no plugin API that executes a tool by name. The Tool node completes a task through a DSH agent tool loop: calls still pass through permissions, approval and the sandbox. Dify tool marketplaces, provider/tool_name selections and parameter schemas cannot be migrated.","inspector.toolHints":"Tool hints (optional)","inspector.toolHintsHint":"Tool names the agent should try first (comma or newline separated). This is task guidance only, not an enforced limit; the selected preset decides which tools are available.","inspector.toolCatalog":"Tools visible to the host scope (read-only)","inspector.toolCatalogHint":"Lists entries returned by ctx.tools.getAll() in the plugin scope; preset-injected built-in tools may be absent. Actual availability follows the selected preset. Clicking adds a hint only; it grants nothing and does not restrict the agent.","inspector.toolCatalogEmpty":"No host tool catalog was read; the agent can still use the tools provided by its preset.","inspector.toolModelNote":"Tool nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.","inspector.toolHint":"Creates a real DSH agent session and lets the agent decide whether and how to call tools. Tool calls that need approval stay paused until approved in that session or the timeout expires. Dify provider/tool parameter bindings have no DSH equivalent.","inspector.toolOutputHint":"Outputs: text (primary), sessionId, provider, model, steps, toolCalls, turnEndReason, plus inputTokens/outputTokens/totalTokens when available.","env.title":"Model variables (LLM environment variables)","env.subtitle":"Several LLM nodes can reference the same variable; editing it updates all referencing nodes. Only the LLM type is supported for now.","env.empty":"No model variables yet","env.new":"+ New model variable","env.name":"Variable name","env.namePlaceholder":"e.g. SHARED_MODEL","env.nameHint":"Start with a letter or underscore; use letters, digits and underscores only. Renaming updates referencing nodes automatically.","env.model":"Model (provider / model)","env.modelPlaceholder":"Choose a DSH model","env.modelMissing":"Choose a provider/model (currently empty)","env.temperature":"Temperature (optional, 0\u20132)","env.maxTokens":"Max output tokens (optional)","env.reasoningEffort":"Reasoning effort (optional)","env.completionHint":"Setting any parameter overrides the referencing nodes\u2019 temperature/max tokens/reasoning effort; leave all empty to use each node\u2019s own parameters.","env.description":"Description (optional)","env.delete":"Delete variable","env.deleteHint":"Deleting switches referencing LLM nodes back to node-level model selection.","env.close":"Close","inspector.knowledgeBase":"Knowledge base","inspector.knowledgeNone":"No knowledge base selected","inspector.knowledgeBaseHint":"Select a local knowledge base; create one and add documents in the Knowledge panel first.","inspector.knowledgeManage":"Manage knowledge bases","inspector.knowledgeQuery":"Query template","inspector.knowledgeQueryHint":"Supports variables; defaults to {{input}}.","inspector.knowledgeTopK":"Top K (1\u201310)","inspector.knowledgeThreshold":"Score threshold (optional)","inspector.knowledgeHint":'Formats retrieved chunks as "[n] title (chunk, score)" plus text for the output; empty when nothing matches. Downstream nodes can also reference the sources and count fields.'},Ue=class extends Error{constructor(t,r){super(t);ba(this,"code");this.name="StudioApiError",this.code=r}};function vm(e){let n=`/workflow-canvas/${e}`;if(typeof document>"u")return n;try{let t=new URL(document.baseURI);return t.protocol!=="http:"&&t.protocol!=="https:"?n:(t.pathname.endsWith("/")||(t.pathname+="/"),t.search="",t.hash="",new URL(`workflow-canvas/${e}`,t).pathname)}catch{return n}}async function Fe(e,n={},t=12e4){let r=new AbortController,o=setTimeout(()=>r.abort(),t);try{let i;try{i=await fetch(vm(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:n}),signal:r.signal,credentials:"same-origin"})}catch(c){throw r.signal.aborted?new Ue("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Ue(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${c instanceof Error?c.message:String(c)}`,"CONNECTION")}let s;try{s=await i.json()}catch{throw new Ue(`HTTP ${i.status}`,"PARSE")}let l=s!==null&&typeof s=="object"?s:{};if(!i.ok||l.ok===!1){let c=l.error!==null&&typeof l.error=="object"?l.error:{},u=typeof c.message=="string"?c.message:`HTTP ${i.status}`,p=typeof c.code=="string"?c.code:void 0;throw new Ue(u,p)}if(!("value"in l))throw new Ue("\u54CD\u5E94\u7F3A\u5C11 value","PARSE");return l.value}finally{clearTimeout(o)}}async function ok(e,n,t,r=6e5,o){let i=new AbortController,s=setTimeout(()=>i.abort(),r),l=()=>i.abort();o&&(o.aborted?i.abort():o.addEventListener("abort",l,{once:!0}));try{let c;try{c=await fetch(vm(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:n}),signal:i.signal,credentials:"same-origin"})}catch(y){throw o?.aborted?new Ue("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new Ue("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Ue(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${y instanceof Error?y.message:String(y)}`,"CONNECTION")}if(!c.ok){let y=`HTTP ${c.status}`,g;try{let w=await c.json();typeof w.error?.message=="string"&&(y=w.error.message),typeof w.error?.code=="string"&&(g=w.error.code)}catch{}throw new Ue(y,g)}if(!(c.headers.get("content-type")??"").includes("ndjson")){let y="\u8FD0\u884C\u63A5\u53E3\u672A\u8FD4\u56DE\u4E8B\u4EF6\u6D41",g;try{let w=await c.json();typeof w.error?.message=="string"&&(y=w.error.message),typeof w.error?.code=="string"&&(g=w.error.code)}catch{}throw new Ue(y,g??"PARSE")}if(!c.body)throw new Ue("\u54CD\u5E94\u6CA1\u6709\u53EF\u8BFB\u6D41","PARSE");let p=c.body.getReader(),m=new TextDecoder,f="",h=y=>{let g=y.trim();if(g==="")return;let w;try{w=JSON.parse(g)}catch{throw new Ue("\u4E8B\u4EF6\u6D41\u5305\u542B\u975E\u6CD5 JSON","PARSE")}if(w!==null&&typeof w=="object"&&w.type==="run-error"){let b=w.error;throw new Ue(typeof b?.message=="string"?b.message:"\u8FD0\u884C\u5931\u8D25",typeof b?.code=="string"?b.code:"RUN_ERROR")}t(w)};for(;;){let{value:y,done:g}=await p.read();if(g)break;f+=m.decode(y,{stream:!0});let w=f.indexOf(`
`);for(;w>=0;){let b=f.slice(0,w);f=f.slice(w+1),h(b),w=f.indexOf(`
`)}}f+=m.decode(),f.trim()!==""&&h(f)}catch(c){throw o?.aborted?new Ue("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new Ue("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):c}finally{clearTimeout(s),o?.removeEventListener("abort",l)}}function Xs(e){try{let n=new Date(e);return Number.isNaN(n.getTime())?e:n.toDateString()===new Date().toDateString()?n.toLocaleTimeString():n.toLocaleString()}catch{return e}}function Js(e){return!Number.isFinite(e)||e<0?"\u2014":e<1e3?`${Math.round(e)} ms`:`${(e/1e3).toFixed(e<1e4?2:1)} s`}function wm(e){return e===null||!Number.isFinite(e)?"\u2014":`${(e*100).toFixed(1)}%`}function Zs(e){return new Intl.NumberFormat().format(Number.isFinite(e)?e:0)}function bm(e){let t=(e.status==="success"?e.result?.output||e.input||"":e.error?.message??"").replace(/\s+/g," ").trim();return t.length>140?`${t.slice(0,140)}\u2026`:t}var ik={start:"var(--dsw-alias-state-success-primary, #3aa675)",end:"var(--dsw-alias-state-idle-primary, #8b93a7)",answer:"var(--dsw-alias-state-success-primary, #3aa675)",llm:"var(--dsw-alias-button-info-fill, #4d7cff)","template-transform":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","if-else":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-assigner":"var(--dsw-alias-state-success-primary, #3aa675)",code:"var(--dsw-alias-button-info-fill, #4d7cff)",http:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)",agent:"var(--dsw-alias-button-info-fill, #4d7cff)",tool:"var(--dsw-alias-state-warn-primary, #d99a2b)","question-classifier":"var(--dsw-alias-state-success-primary, #3aa675)","parameter-extractor":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-aggregator":"var(--dsw-alias-state-success-primary, #3aa675)","document-extractor":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","list-operator":"var(--dsw-alias-button-info-fill, #4d7cff)","knowledge-retrieval":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)"},sk={start:"START",end:"OUT",answer:"ANSWER",llm:"LLM","template-transform":"TPL","if-else":"IF","variable-assigner":"VAR",code:"CODE",http:"HTTP",agent:"AGENT",tool:"TOOL","question-classifier":"QC","parameter-extractor":"PE","variable-aggregator":"AGG","document-extractor":"DOC","list-operator":"LIST","knowledge-retrieval":"KB"};function ak(e,n,t,r="output"){let o=`node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,i;if(e==="start")i={kind:e,title:t.start,input:t.input};else if(e==="llm")i={kind:e,title:t.llm,promptMessages:[{role:"user",text:"{{input}}"}]};else if(e==="template-transform")i={kind:e,title:t.template,template:"{{input}}"};else if(e==="if-else")i={kind:e,title:t.ifElse,logic:"and",conditions:[{left:"{{input}}",operator:"contains",right:""}]};else if(e==="variable-assigner")i={kind:e,title:t.assigner,assignments:[{name:"var1",value:"{{input}}"}]};else if(e==="code")i={kind:e,title:t.code,language:"python",code:`def main(inputs):
    return {"text": inputs.get("input", "")}
`};else if(e==="http")i={kind:e,title:t.http,method:"GET",url:"https://example.com",headers:[],body:"",timeoutMs:3e4};else if(e==="agent"||e==="tool")i={kind:e,title:e==="agent"?t.agent:t.tool,prompt:"{{input}}",systemPrompt:"",presetId:"",cwd:"",timeoutMs:18e4,...e==="tool"?{allowedTools:[]}:{}};else if(e==="question-classifier"){let s=t.classLabel;i={kind:e,title:t.classifier,query:"{{input}}",instruction:"",classes:[{id:"class-1",name:`${s} 1`,label:`${s} 1`},{id:"class-2",name:`${s} 2`,label:`${s} 2`}]}}else e==="parameter-extractor"?i={kind:e,title:t.extractor,query:"{{input}}",instruction:"",parameters:[]}:e==="variable-aggregator"?i={kind:e,title:t.aggregator,outputType:"any",variables:[]}:e==="document-extractor"?i={kind:e,title:t.documentExtractor,documentSource:"{{input}}"}:e==="list-operator"?i={kind:e,title:t.listOperator,listSource:"{{input}}",listItemType:"string",listFilter:{enabled:!1,conditions:[]},listExtract:{enabled:!1,serial:"1"},listOrder:{enabled:!1,key:"",direction:"asc"},listLimit:{enabled:!1,size:10}}:e==="answer"?i={kind:e,title:t.answer,answer:"{{input}}"}:e==="knowledge-retrieval"?i={kind:e,title:t.knowledge,knowledgeBaseId:"",query:"{{input}}",topK:3,scoreThreshold:0}:e==="end"?i={kind:e,title:t.end,outputs:[{name:r,value:"{{input}}",type:"string"}]}:i={kind:e,title:t.end};return{id:o,type:e,position:n,data:i}}function lk(e){if(e.kind==="start")return e.input?.trim()||"\u2014";if(e.kind==="end"){let r=e.outputs??[];return r.length>0?r.map(o=>`${o.name} = ${o.value}`).join(`
`):"\u2014"}if(e.kind==="answer")return e.answer?.trim()||"{{input}}";if(e.kind==="question-classifier")return(e.classes??[]).map(o=>o.label||o.name).join(" / ")||"\u2014";if(e.kind==="parameter-extractor"){let r=e.parameters??[];return r.length>0?r.map(o=>`${o.name}: ${o.type}`).join(" \xB7 "):"\u2014"}if(e.kind==="variable-aggregator")return e.advancedSettings?.groupEnabled===!0?e.advancedSettings.groups.map(r=>r.groupName).join(" / ")||"\u2014":(e.variables??[]).join(" | ")||"\u2014";if(e.kind==="document-extractor")return e.documentSource?.trim()||"{{input}}";if(e.kind==="list-operator"){let r=[e.listSource?.trim()||"{{input}}"];return e.listFilter?.enabled&&r.push(`filter ${e.listFilter.conditions.length}`),e.listExtract?.enabled&&r.push(`#${e.listExtract.serial}`),e.listOrder?.enabled&&r.push(e.listOrder.direction==="desc"?"sort \u2193":"sort \u2191"),e.listLimit?.enabled&&r.push(`top ${e.listLimit.size}`),r.join(" \xB7 ")}if(e.kind==="template-transform")return e.template?.trim()||"{{input}}";if(e.kind==="if-else"){let r=e.conditions??[],o=r[0],i=o?`${o.left} ${o.operator} ${o.right}`.trim():"";return`IF / ELSE \xB7 ${e.logic==="or"?"OR":"AND"}${r.length>1?` \xD7 ${r.length}`:""}${i?`
${i}`:""}`}if(e.kind==="variable-assigner"){let r=e.assignments??[];return r.length>0?r.map(o=>`${o.name} = ${o.value}`).join(`
`):"\u2014"}if(e.kind==="code"){let r=e.language==="javascript"?"JavaScript":"Python",o=(e.code??"").split(`
`).find(i=>i.trim()!=="")??"";return o?`${r} \xB7 ${o.trim()}`:r}if(e.kind==="http")return`${e.method??"GET"} ${e.url??""}`.trim();if(e.kind==="agent"||e.kind==="tool"){let r=e.kind==="tool"?"\u5DE5\u5177 \xB7 Agent \u6865\u63A5":"Agent",o=e.kind==="tool"?e.allowedTools??[]:[],i=o.length>0?`
\u63D0\u793A\u5DE5\u5177\uFF1A${o.slice(0,4).join("\u3001")}${o.length>4?" \u7B49":""}`:"";return`${r} \xB7 ${e.presetId||"standard"}
${e.prompt?.trim()||"{{input}}"}${i}`}if(e.kind==="llm"){let o=[...Gs(e)].reverse().find(l=>l.role==="user"),i=o?o.editionType==="jinja2"?`Jinja2 \xB7 ${(o.jinja2Text??"").trim()||"\u2014"}`:o.text.trim()||"{{input}}":"{{input}}",s=e.provider&&e.model?`${e.provider} / ${e.model}`:"";return s?`${s}
${i}`:i}if(e.kind==="knowledge-retrieval")return`\u77E5\u8BC6\u68C0\u7D22${e.knowledgeBaseId?"":"\uFF08\u672A\u9009\u62E9\u77E5\u8BC6\u5E93\uFF09"}
${e.query?.trim()||"{{input}}"}
Top K ${e.topK??3}`;let n=e.provider&&e.model?`${e.provider} / ${e.model}`:"",t=e.prompt?.trim()||"{{input}}";return n?`${n}
${t}`:t}var ck=["string","number","integer","boolean","object","array","enum"];function Fo(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function uk(e){if(Array.isArray(e.enum))return"enum";let n=e.type;return n==="number"||n==="integer"||n==="boolean"||n==="object"||n==="array"?n:n==="enum"?"enum":"string"}function ta(e){return e.map(n=>typeof n=="string"?n:JSON.stringify(n)).join(", ")}function dk(e){return e.split(",").map(n=>n.trim()).filter(n=>n!=="").map(n=>{try{return JSON.parse(n)}catch{return n}})}function fk(e){if(e.trim()==="")return{error:"empty"};let n;try{n=JSON.parse(e)}catch{return{error:"invalid"}}if(!Fo(n)||n.type!=="object")return{error:"invalid"};let t=n.properties===void 0?{}:n.properties;if(!Fo(t))return{error:"invalid"};let r=new Set(Array.isArray(n.required)?n.required.filter(i=>typeof i=="string"):[]),o=[];for(let[i,s]of Object.entries(t)){if(!Fo(s))return{error:"invalid"};let l=uk(s);o.push({name:i,type:l,description:typeof s.description=="string"?s.description:"",required:r.has(i),enumText:l==="enum"&&Array.isArray(s.enum)?ta(s.enum):"",raw:s})}return{root:n,fields:o}}function pk(e,n){let t={},r=[];for(let i of n)i.name!==""&&(t[i.name]=i.raw,i.required&&r.push(i.name));let o={...e,type:"object",properties:t,required:r};return JSON.stringify(o,null,2)}function mk(e,n){let t={...e};return n==="enum"?(delete t.type,delete t.properties,delete t.items,t.enum=Array.isArray(t.enum)&&t.enum.length>0?t.enum:["value"],t):(delete t.enum,t.type=n,n==="object"?(Fo(t.properties)||(t.properties={}),delete t.items):n==="array"?(Fo(t.items)||(t.items={type:"string"}),delete t.properties):(delete t.properties,delete t.items),t)}function hk({field:e,allNames:n,index:t,onRename:r,onTypeChange:o,onRequiredChange:i,onDescriptionChange:s,onEnumChange:l,onRemove:c,t:u}){let[p,m]=(0,$.useState)(e.name),[f,h]=(0,$.useState)(e.description),[y,g]=(0,$.useState)(e.enumText);(0,$.useEffect)(()=>{m(e.name)},[e.name]),(0,$.useEffect)(()=>{h(e.description)},[e.description]),(0,$.useEffect)(()=>{g(e.enumText)},[e.enumText]);let w=()=>{let k=p.trim();if(k===e.name){m(e.name);return}if(k===""||n.some(N=>N===k)){m(e.name);return}r(t,k)},b=()=>{let k=f.trim();k!==e.description&&s(t,k)},E=()=>{let k=dk(y);if(k.length===0){g(e.enumText);return}ta(k)!==e.enumText&&l(t,k)},v=k=>N=>{N.key==="Enter"&&(N.preventDefault(),k())};return(0,a.jsxs)("div",{className:"wfc-schema-row",children:[(0,a.jsxs)("div",{className:"wfc-schema-row-main",children:[(0,a.jsx)("input",{value:p,onChange:k=>m(k.target.value),onBlur:w,onKeyDown:v(w),placeholder:u("inspector.schemaFieldName"),"aria-label":u("inspector.schemaFieldName"),spellCheck:!1}),(0,a.jsx)("select",{value:e.type,onChange:k=>o(t,k.target.value),"aria-label":u("inspector.schemaFieldType"),children:ck.map(k=>(0,a.jsx)("option",{value:k,children:k},k))}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-schema-remove",onClick:()=>c(t),title:u("inspector.schemaRemoveField"),children:u("inspector.schemaRemoveField")})]}),(0,a.jsxs)("div",{className:"wfc-schema-row-sub",children:[(0,a.jsxs)("label",{className:"wfc-schema-required",children:[(0,a.jsx)("input",{type:"checkbox",checked:e.required,onChange:k=>i(t,k.target.checked)}),(0,a.jsx)("span",{children:u("inspector.schemaFieldRequired")})]}),(0,a.jsx)("input",{className:"wfc-schema-desc",value:f,onChange:k=>h(k.target.value),onBlur:b,onKeyDown:v(b),placeholder:u("inspector.schemaFieldDescription"),"aria-label":u("inspector.schemaFieldDescription"),spellCheck:!1})]}),e.type==="enum"&&(0,a.jsx)("input",{className:"wfc-schema-enum",value:y,onChange:k=>g(k.target.value),onBlur:E,onKeyDown:v(E),placeholder:u("inspector.schemaFieldEnumValues"),"aria-label":u("inspector.schemaFieldEnumValues"),spellCheck:!1})]})}function gk({schemaText:e,onChange:n,t}){let r=(0,$.useMemo)(()=>fk(e),[e]);if(r.error==="empty")return(0,a.jsx)("p",{className:"wfc-schema-unsupported",children:t("inspector.schemaEmpty")});if(r.error!==void 0||!r.root||!r.fields)return(0,a.jsx)("p",{className:"wfc-schema-unsupported",children:t("inspector.schemaFieldsUnsupported")});let o=r.root,i=r.fields,s=i.map(g=>g.name),l=g=>{n(pk(o,g))},c=()=>{let g=i.length+1,w=`field${g}`;for(;s.includes(w);)g+=1,w=`field${g}`;l([...i,{name:w,type:"string",description:"",required:!1,enumText:"",raw:{type:"string"}}])},u=(g,w)=>{l(i.map((b,E)=>E===g?{...b,name:w}:b))},p=(g,w)=>{l(i.map((b,E)=>{if(E!==g)return b;let v=mk(b.raw,w);return{...b,type:w,raw:v,enumText:w==="enum"?ta(Array.isArray(v.enum)?v.enum:[]):""}}))},m=(g,w)=>{l(i.map((b,E)=>E===g?{...b,required:w}:b))},f=(g,w)=>{l(i.map((b,E)=>{if(E!==g)return b;let v={...b.raw};return w===""?delete v.description:v.description=w,{...b,description:w,raw:v}}))},h=(g,w)=>{l(i.map((b,E)=>{if(E!==g)return b;let v={...b.raw,enum:w};return{...b,raw:v,enumText:ta(w)}}))},y=g=>{l(i.filter((w,b)=>b!==g))};return(0,a.jsxs)("div",{className:"wfc-schema-editor",children:[i.map((g,w)=>(0,a.jsx)(hk,{field:g,allNames:s,index:w,onRename:u,onTypeChange:p,onRequiredChange:m,onDescriptionChange:f,onEnumChange:h,onRemove:y,t},g.name)),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:c,children:t("inspector.schemaAddField")})})]})}function Qs(e){if(e==="true")return{stroke:"var(--dsw-alias-state-success-primary, #3aa675)"};if(e==="false")return{stroke:"var(--dsw-alias-state-error-primary, #e5604d)"};if(e==="fail-branch")return{stroke:"var(--dsw-alias-state-warning-primary, #e59a3a)",strokeDasharray:"6 4"}}function ea(e,n,t,r){return{name:e,nodes:n.map(o=>({id:String(o.id),type:o.data.kind,position:{x:o.position?.x??0,y:o.position?.y??0},data:JSON.parse(JSON.stringify(o.data??{}))})),edges:t.map(o=>({id:String(o.id),source:String(o.source),target:String(o.target),sourceHandle:typeof o.sourceHandle=="string"?o.sourceHandle:null,targetHandle:typeof o.targetHandle=="string"?o.targetHandle:null})),environmentVariables:JSON.parse(JSON.stringify(r??[]))}}function Dr(e){return JSON.stringify(e)}function We({id:e,data:n,selected:t}){let r=n,i=(0,$.useContext)(ym)[e],s=Bp(),l=r.kind==="question-classifier"?(r.classes??[]).map(m=>m.id).join("|"):"";(0,$.useEffect)(()=>{s(e)},[l,e,s]);let c=ik[r.kind]??"var(--dsw-alias-state-idle-primary, #8b93a7)",u=sk[r.kind]??"NODE",p=lk(r);return(0,a.jsxs)("div",{className:`wfc-node wfc-node-${r.kind}${t?" is-selected":""}${i?` is-${i}`:""}`,style:{"--node-accent":c},children:[r.kind!=="start"&&(0,a.jsx)(Vt,{type:"target",position:le.Left,id:"in",className:"wfc-handle"}),(0,a.jsxs)("div",{className:"wfc-node-head",children:[(0,a.jsx)("span",{className:"wfc-node-badge",children:u}),(0,a.jsx)("span",{className:"wfc-node-title",children:r.title}),i&&(0,a.jsx)("span",{className:`wfc-node-runmark is-${i}`,"aria-hidden":"true",children:i==="done"?"\u2713":i==="error"?"!":""})]}),(0,a.jsx)("div",{className:"wfc-node-body",children:p}),r.kind==="if-else"&&(0,a.jsxs)("div",{className:"wfc-branch-labels","aria-hidden":"true",children:[(0,a.jsx)("span",{className:"wfc-branch-label is-true",children:"true"}),(0,a.jsx)("span",{className:"wfc-branch-label is-false",children:"false"})]}),r.kind==="question-classifier"&&(0,a.jsx)("div",{className:"wfc-class-branches",children:(r.classes??[]).map((m,f)=>(0,a.jsxs)("div",{className:"wfc-class-branch",children:[(0,a.jsx)("span",{className:"wfc-branch-label",children:m.label||`CLASS ${f+1}`}),(0,a.jsx)(Vt,{type:"source",position:le.Right,id:m.id,className:"wfc-handle wfc-handle-class"})]},m.id))}),r.kind==="if-else"?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(Vt,{type:"source",position:le.Right,id:"true",className:"wfc-handle wfc-handle-true"}),(0,a.jsx)(Vt,{type:"source",position:le.Right,id:"false",className:"wfc-handle wfc-handle-false"})]}):r.kind==="question-classifier"?null:r.kind!=="end"&&r.kind!=="answer"?(0,a.jsx)(Vt,{type:"source",position:le.Right,id:"out",className:"wfc-handle"}):null,r.errorStrategy==="fail-branch"&&r.kind!=="end"&&r.kind!=="answer"&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(Vt,{type:"source",position:le.Bottom,id:"fail-branch",className:"wfc-handle wfc-handle-error"}),(0,a.jsx)("span",{className:"wfc-fail-branch-label","aria-hidden":"true",children:"error"})]})]})}var xm={start:We,llm:We,end:We,answer:We,"template-transform":We,"if-else":We,"variable-assigner":We,code:We,http:We,agent:We,tool:We,"question-classifier":We,"parameter-extractor":We,"variable-aggregator":We,"document-extractor":We,"list-operator":We,"knowledge-retrieval":We};function wk(e){let[n,t]=(0,$.useState)(0);return(0,$.useEffect)(()=>{if(!(!e||typeof e.subscribe!="function"))return e.subscribe(()=>t(r=>r+1))},[e]),n}function km({locale:e}){let n=wk(e),t=(0,$.useCallback)(d=>{try{let x=e.bind(Bo)(d);if(typeof x=="string")return x}catch{}return d in vc?vc[d]:d},[e,n]),[r,o]=(0,$.useState)(""),[i,s]=(0,$.useState)([]),[l,c]=(0,$.useState)("default"),[u,p,m]=Fp([]),[f,h,y]=jp([]),[g,w]=(0,$.useState)([]),[b,E]=(0,$.useState)(null),[v,k]=(0,$.useState)(!1),[N,C]=(0,$.useState)(null),[A,M]=(0,$.useState)(!1),[R,X]=(0,$.useState)(null),[F,G]=(0,$.useState)(null),[U,_]=(0,$.useState)([]),[D,L]=(0,$.useState)([]),[H,j]=(0,$.useState)("fields"),[K,Z]=(0,$.useState)(""),[J,re]=(0,$.useState)(!1),[he,ie]=(0,$.useState)(null),pe=(0,$.useRef)(b),[we,ue]=(0,$.useState)(null),[Y,te]=(0,$.useState)(null),[de,ge]=(0,$.useState)(null),[se,ae]=(0,$.useState)(null),[be,xe]=(0,$.useState)([]),[Se,Pe]=(0,$.useState)(!1),[ct,ut]=(0,$.useState)(!1),[ht,nt]=(0,$.useState)(null),[kt,gt]=(0,$.useState)(null),[Qt,He]=(0,$.useState)({}),[dt,it]=(0,$.useState)(!1),[St,Wn]=(0,$.useState)(""),[Pr,jo]=(0,$.useState)(!1),[Lr,Cn]=(0,$.useState)(null),[Rr,$r]=(0,$.useState)(!1),[Ve,na]=(0,$.useState)(null),[Ko,qo]=(0,$.useState)(!1),[Uo,Yo]=(0,$.useState)(null),[Hr,Vr]=(0,$.useState)(!1),[Xn,ra]=(0,$.useState)([]),[Go,Wo]=(0,$.useState)(null),[Ie,Jn]=(0,$.useState)(null),[Xo,Jo]=(0,$.useState)(!1),[oa,zr]=(0,$.useState)(!1),[Ke,wt]=(0,$.useState)(null),[Zo,Le]=(0,$.useState)(null),[Br,Qo]=(0,$.useState)(""),[Fr,jr]=(0,$.useState)(""),[Zn,Qn]=(0,$.useState)(""),[Kr,qr]=(0,$.useState)(""),[Ur,ia]=(0,$.useState)(""),[Yr,sa]=(0,$.useState)(3),[Nt,Tn]=(0,$.useState)(null),[ei,ti]=(0,$.useState)([]),ni=(0,$.useRef)(null),ri=(0,$.useRef)(null),[Gr,Re]=(0,$.useState)(""),{fitView:oi,screenToFlowPosition:Mn}=Vo(),ii=(0,$.useRef)(null),An=(0,$.useRef)(null),Bt=(0,$.useRef)({past:[],future:[],current:null}),rt=(0,$.useRef)(null),[,On]=(0,$.useState)(0),Je=(0,$.useCallback)(d=>{let x=d.app?.name||"\u65B0\u5DE5\u4F5C\u6D41";o(x);let S=(d.workflow?.graph?.nodes??[]).map(O=>({id:O.id,type:O.type,position:O.position,data:{...O.data}})),T=(d.workflow?.graph?.edges??[]).map(O=>({id:O.id,source:O.source,target:O.target,sourceHandle:O.sourceHandle??"out",targetHandle:O.targetHandle??"in",...Qs(O.sourceHandle)?{style:Qs(O.sourceHandle)}:{}})),V=JSON.parse(JSON.stringify(d.workflow?.environmentVariables??[]));p(S),h(T),w(V),rt.current!==null&&(window.clearTimeout(rt.current),rt.current=null),Bt.current={past:[],future:[],current:ea(x,S,T,V)},On(O=>O+1),E(null),ge(null),ae(null),Pe(!1),nt(null),gt(null),He({}),te(null),window.setTimeout(()=>{try{oi({padding:.25,duration:200})}catch{}},80)},[oi,h,p]);(0,$.useEffect)(()=>{let d=!0;return C("load"),Re(t("status.loading")),Fe("bootstrap",{},6e4).then(x=>{if(!d)return;Je(x.workflow);let S=x.apps??[{id:x.activeId??x.appId??"default",name:x.workflow.app?.name||"\u65B0\u5DE5\u4F5C\u6D41",createdAt:null,updatedAt:x.savedAt}];s(S),c(x.activeId??x.appId??S[0]?.id??"default"),X(x.savedAt),G(x.model),_(x.models??[]),L(x.tools??[]),ue(x.warning??null),M(!1),k(!0),Re("")}).catch(x=>{d&&(Je(cm()),s([{id:"default",name:t("toolbar.untitled"),createdAt:null,updatedAt:null}]),c("default"),_([]),k(!0),te(x instanceof Error?x.message:String(x)),Re(""))}).finally(()=>{d&&C(null)}),()=>{d=!1}},[]);let Me=(0,$.useCallback)(()=>M(!0),[]),aa=(0,$.useCallback)(d=>{m(d),d.some(x=>x?.type==="position"||x?.type==="add"||x?.type==="remove"||x?.type==="replace")&&Me()},[Me,m]),si=(0,$.useCallback)(d=>{y(d),d.some(x=>x?.type==="add"||x?.type==="remove"||x?.type==="replace")&&Me()},[Me,y]),la=(0,$.useCallback)(d=>{let x=Qs(d.sourceHandle);h(S=>uc({...d,id:`edge_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,sourceHandle:d.sourceHandle??"out",targetHandle:d.targetHandle??"in",...x?{style:x}:{}},S)),Me()},[Me,h]),In=(0,$.useCallback)((d,x)=>{let S=new Set;for(let O of u){let ee=O.data;for(let P of ee.outputs??[])S.add(P.name)}let T=_n("output",S,"output"),V=ak(d,x,{start:t("palette.start"),llm:t("palette.llm"),end:t("palette.end"),answer:t("palette.answer"),template:t("palette.template"),ifElse:t("palette.ifElse"),assigner:t("palette.assigner"),code:t("palette.code"),http:t("palette.http"),agent:t("palette.agent"),tool:t("palette.tool"),classifier:t("palette.questionClassifier"),extractor:t("palette.parameterExtractor"),aggregator:t("palette.aggregator"),documentExtractor:t("palette.documentExtractor"),listOperator:t("palette.listOperator"),classLabel:t("inspector.classifierDefaultLabel"),knowledge:t("palette.knowledge"),input:t("run.defaultInput")},T);p(O=>[...O,V]),E(V.id),Me()},[Me,u,p,t]),ca=(0,$.useCallback)(d=>{d.preventDefault();let x=d.dataTransfer.getData(fm);if(!Jp.includes(x))return;let S=Mn({x:d.clientX,y:d.clientY});In(x,{x:S.x-100,y:S.y-36})},[In,Mn]),ai=(0,$.useCallback)(d=>{let S=document.querySelector(".wfc-canvas")?.getBoundingClientRect(),T=S?Mn({x:S.left+S.width/2,y:S.top+S.height/2}):{x:240,y:200};In(d,{x:T.x-110+Math.round((Math.random()-.5)*40),y:T.y-40+Math.round((Math.random()-.5)*30)})},[In,Mn]),Wr=(0,$.useCallback)(d=>{d.preventDefault(),d.dataTransfer.dropEffect="move"},[]),Xe=(0,$.useMemo)(()=>b===null?null:u.find(d=>d.id===b)??null,[u,b]),I=Xe?Xe.data:null,qe=(I?.kind==="llm"||I?.kind==="question-classifier"||I?.kind==="parameter-extractor")&&I.modelSelector?.[0]==="env"?g.find(d=>d.name===I.modelSelector[1]):void 0,Nm=(0,$.useCallback)(async d=>{try{await navigator.clipboard.writeText(d),Re(`${t("inspector.copied")}${d}`)}catch{te(t("inspector.copyFailed"))}},[t]),li=(0,$.useMemo)(()=>{if(!I)return[];if(!["llm","template-transform","if-else","variable-assigner","http","agent","tool","question-classifier","parameter-extractor","variable-aggregator","document-extractor","list-operator","answer","end","knowledge-retrieval"].includes(I.kind))return[];let x=[{ref:"{{input}}",label:t("inspector.varInput")}];I.kind==="llm"&&I.context?.enabled&&x.push({ref:"{{#context#}}",label:t("inspector.context")});for(let S of u){if(S.id===b)continue;let T=S.data;if(T.kind==="end"||T.kind==="answer")continue;let V=T.title||String(S.id);if(x.push({ref:`{{#nodes.${S.id}.text#}}`,label:`${V} \xB7 text`}),T.kind==="start"&&x.push({ref:`{{#nodes.${S.id}.input#}}`,label:`${V} \xB7 input`}),T.kind==="if-else"&&x.push({ref:`{{#nodes.${S.id}.result#}}`,label:`${V} \xB7 result`}),T.kind==="question-classifier")for(let O of["class_name","class_label","class_id","usage"])x.push({ref:`{{#nodes.${S.id}.${O}#}}`,label:`${V} \xB7 ${O}`});if(T.kind==="parameter-extractor"){for(let O of T.parameters??[])x.push({ref:`{{#nodes.${S.id}.${O.name}#}}`,label:`${V} \xB7 ${O.name}`});for(let O of["__is_success","__reason","__usage"])x.push({ref:`{{#nodes.${S.id}.${O}#}}`,label:`${V} \xB7 ${O}`})}if(T.kind==="variable-aggregator")if(T.advancedSettings?.groupEnabled===!0)for(let O of T.advancedSettings.groups)x.push({ref:`{{#nodes.${S.id}.${O.groupName}.output#}}`,label:`${V} \xB7 ${O.groupName}.output`});else x.push({ref:`{{#nodes.${S.id}.output#}}`,label:`${V} \xB7 output`});if(T.kind==="document-extractor")for(let O of["count","filenames","extractor"])x.push({ref:`{{#nodes.${S.id}.${O}#}}`,label:`${V} \xB7 ${O}`});if(T.kind==="list-operator")for(let O of["result","first_record","last_record","count"])x.push({ref:`{{#nodes.${S.id}.${O}#}}`,label:`${V} \xB7 ${O}`});if(T.kind==="tool")for(let O of["sessionId","provider","model","steps","toolCalls","turnEndReason","preset","inputTokens","outputTokens","totalTokens"])x.push({ref:`{{#nodes.${S.id}.${O}#}}`,label:`${V} \xB7 ${O}`});if(T.kind==="http"&&x.push({ref:`{{#nodes.${S.id}.status#}}`,label:`${V} \xB7 status`}),T.kind==="llm"&&x.push({ref:`{{#nodes.${S.id}.reasoning_content#}}`,label:`${V} \xB7 reasoning_content`}),T.kind==="llm"&&T.context?.enabled&&x.push({ref:`{{#nodes.${S.id}.citations#}}`,label:`${V} \xB7 citations`}),T.kind==="llm"&&T.structuredOutputEnabled===!0){x.push({ref:`{{#nodes.${S.id}.structured_output#}}`,label:`${V} \xB7 structured_output`});for(let O of lm(T.structuredOutputSchema))x.push({ref:`{{#nodes.${S.id}.structured_output.${O}#}}`,label:`${V} \xB7 structured_output.${O}`})}if(mm.includes(T.kind)&&T.errorStrategy&&(x.push({ref:`{{#nodes.${S.id}.error_type#}}`,label:`${V} \xB7 error_type`}),x.push({ref:`{{#nodes.${S.id}.error_message#}}`,label:`${V} \xB7 error_message`})),T.kind==="knowledge-retrieval"&&(x.push({ref:`{{#nodes.${S.id}.result#}}`,label:`${V} \xB7 result`}),x.push({ref:`{{#nodes.${S.id}.count#}}`,label:`${V} \xB7 count`}),x.push({ref:`{{#nodes.${S.id}.sources#}}`,label:`${V} \xB7 sources`})),T.kind==="variable-assigner")for(let O of T.assignments??[])x.push({ref:`{{#vars.${O.name}#}}`,label:`${t("inspector.varPrefix")} ${O.name}`})}return x},[u,I,b,t]),xc=se?[...se.nodes].reverse().find(d=>d.status==="running")??null:null,kc=se?se.nodes.map(d=>se.tokens[d.nodeId]??"").join(""):"",Sc=se?se.nodes.map(d=>se.reasoning[d.nodeId]??"").join(""):"",Nc=()=>{if(!I)return null;let d=I.provider&&I.model?`${I.provider}\0${I.model}`:"",x=new Map;for(let T of U){let V=x.get(T.provider)??[];V.push(T),x.set(T.provider,V)}let S=U.some(T=>T.provider===I.provider&&T.model===I.model);return(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.model")}),(0,a.jsxs)("select",{value:d,onChange:T=>{let V=T.target.value;if(V===""){oe({provider:void 0,model:void 0});return}let[O,...ee]=V.split("\0");oe({provider:O,model:ee.join("\0")})},children:[(0,a.jsx)("option",{value:"",children:t("inspector.modelDefaultOption")}),I.provider&&I.model&&!S&&(0,a.jsxs)("option",{value:d,children:[I.provider," / ",I.model]}),Array.from(x.entries()).map(([T,V])=>(0,a.jsx)("optgroup",{label:T,children:V.map(O=>(0,a.jsx)("option",{value:`${O.provider}\0${O.model}`,children:O.name&&O.name!==O.model?`${O.name} (${O.model})`:O.model},`${O.provider}\0${O.model}`))},T))]}),(0,a.jsx)("small",{children:t("inspector.modelOverrideHint")})]})},oe=(0,$.useCallback)(d=>{b!==null&&(p(x=>x.map(S=>S.id===b?{...S,data:{...S.data,...d}}:S)),Me())},[Me,b,p]),Ec=(0,$.useCallback)(d=>{oe({promptMessages:d,systemPrompt:void 0,prompt:void 0})},[oe]),ua=(0,$.useCallback)(()=>{jo(!0),Cn(d=>d!==null&&g.some(x=>x.id===d)?d:g[0]?.id??null)},[g]),_c=(0,$.useCallback)(()=>{jo(!1),Cn(null)},[]),Em=(0,$.useCallback)((d,x)=>{w(S=>S.map(T=>T.id===d?{...T,...x}:T)),Me()},[Me]),Cc=(0,$.useCallback)((d,x)=>{w(S=>S.map(T=>T.id!==d?T:{...T,value:{...x(T.value),mode:"chat"}})),Me()},[Me]),da=(d,x)=>{Cc(d,S=>{let T={...S.completionParams??{},...x};for(let V of Object.keys(T))T[V]===void 0&&delete T[V];return{...S,completionParams:Object.keys(T).length>0?T:void 0}})},_m=(0,$.useCallback)(()=>{let d=F?{provider:F.provider,model:F.model}:U[0]?{provider:U[0].provider,model:U[0].model}:{provider:"",model:""},x=new Set(g.map(T=>T.name)),S={id:`env-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,name:_n("MODEL_VAR",x),valueType:"llm",value:{provider:d.provider,model:d.model,mode:"chat"}};w(T=>[...T,S]),Cn(S.id),Me()},[g,Me,F,U]),Cm=(0,$.useCallback)(d=>{let x=g.find(S=>S.id===d);x&&(w(S=>S.filter(T=>T.id!==d)),p(S=>S.map(T=>{let V=T.data;return(V.kind==="llm"||V.kind==="question-classifier"||V.kind==="parameter-extractor")&&V.modelSelector?.[0]==="env"&&V.modelSelector[1]===x.name?{...T,data:{...T.data,modelSelector:void 0}}:T})),Cn(S=>S===d?g.find(T=>T.id!==d)?.id??null:S),Me())},[g,Me,p]),Tm=(0,$.useCallback)((d,x)=>{let S=g.find(O=>O.id===d);if(!S)return;let T=new Set(g.filter(O=>O.id!==d).map(O=>O.name)),V=_n(x,T,S.name);V!==S.name&&(w(O=>O.map(ee=>ee.id===d?{...ee,name:V}:ee)),p(O=>O.map(ee=>{let P=ee.data;return(P.kind==="llm"||P.kind==="question-classifier"||P.kind==="parameter-extractor")&&P.modelSelector?.[0]==="env"&&P.modelSelector[1]===S.name?{...ee,data:{...ee.data,modelSelector:["env",V]}}:ee})),Me())},[g,Me,p]),fa=()=>{if(!I||I.kind!=="llm"&&I.kind!=="question-classifier"&&I.kind!=="parameter-extractor")return null;let d=I.modelSelector?.[0]==="env",x=I.modelSelector?.[1]??"",S=qe;return(0,a.jsxs)("div",{className:"wfc-model-source",children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:d,onChange:T=>{if(T.target.checked){let V=g[0];if(!V){ua();return}oe({modelSelector:["env",V.name]})}else oe({modelSelector:void 0})}}),(0,a.jsx)("span",{children:t("inspector.modelVariableMode")})]}),d?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.modelVariable")}),(0,a.jsxs)("select",{value:x,onChange:T=>{let V=T.target.value;oe({modelSelector:V===""?void 0:["env",V]})},children:[x!==""&&!S&&(0,a.jsxs)("option",{value:x,children:[t("inspector.modelVariableMissingOption"),": ",x]}),g.map(T=>(0,a.jsxs)("option",{value:T.name,children:[T.name," \xB7 ",T.value.provider," / ",T.value.model]},T.id))]})]}),S?(0,a.jsxs)("p",{className:"wfc-inspector-hint",children:[t("inspector.modelVariableBound")," ",(0,a.jsxs)("code",{children:[S.value.provider," / ",S.value.model]}),S.value.completionParams?` \xB7 ${t("inspector.modelVariableParamsOverride")}`:""]}):(0,a.jsx)("p",{className:"wfc-schema-error",children:t("inspector.modelVariableMissingHint")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableHint")}),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:ua,children:t("inspector.manageModelVariables")})})]}):Nc()]})},Mm=()=>{if(!I||I.kind!=="llm")return null;let d=I.context?.enabled===!0,x=I.context?.variable??"",S=Gs(I),T=S.some(O=>O.editionType!=="jinja2"&&tk.test(O.text)),V=()=>{if(T)return;let O=S.map(P=>({...P})),ee=-1;for(let P=O.length-1;P>=0;P-=1)if(O[P].role==="user"&&O[P].editionType!=="jinja2"){ee=P;break}if(ee>=0){let P=O[ee];O[ee]={...P,text:`${P.text}${P.text.trim()===""?"":`
`}{{#context#}}`}}else O.push({role:"user",text:"{{#context#}}"});Ec(O)};return(0,a.jsxs)("div",{className:"wfc-context-editor",children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:d,onChange:O=>oe({context:{enabled:O.target.checked,...x.trim()!==""?{variable:x}:{}}})}),(0,a.jsx)("span",{children:t("inspector.contextEnabled")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.contextVariable")}),(0,a.jsx)("input",{value:x,onChange:O=>oe({context:{enabled:d,...O.target.value!==""?{variable:O.target.value}:{}}}),placeholder:t("inspector.contextPlaceholder"),spellCheck:!1})]}),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:V,disabled:T,children:t("inspector.contextInsert")})}),(0,a.jsx)("small",{children:t("inspector.contextHint")}),(0,a.jsx)("small",{children:t("inspector.contextCitationsHint")}),d&&x.trim()===""&&(0,a.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextMissingVariable")}),d&&!T&&(0,a.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextNotUsed")}),!d&&T&&(0,a.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextPlaceholderDisabled")})]})},pa=()=>{if(!I||I.kind!=="llm"&&I.kind!=="question-classifier"&&I.kind!=="parameter-extractor")return null;let d=I.vision?.enabled===!0,x=I.vision?.imagePaths??[],S=I.vision?.detail??"high",T=O=>{let ee=O.enabled??d,P=O.imagePaths??x,q=O.detail??S;if(!ee&&P.length===0){oe({vision:void 0});return}oe({vision:{enabled:ee,...P.length>0?{imagePaths:P}:{},detail:q}})},V=O=>{let ee=new Set,P=[];for(let q of O.split(/\r?\n/)){let W=q.trim();if(!(W===""||ee.has(W))&&(ee.add(W),P.push(W),P.length>=8))break}return P};return(0,a.jsxs)("div",{className:"wfc-context-editor wfc-vision-editor",children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:d,onChange:O=>T({enabled:O.target.checked})}),(0,a.jsx)("span",{children:t("inspector.visionEnabled")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.visionPaths")}),(0,a.jsx)("textarea",{rows:3,value:x.join(`
`),onChange:O=>T({imagePaths:V(O.target.value)}),placeholder:t("inspector.visionPlaceholder"),spellCheck:!1})]}),d&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.visionDetail")}),(0,a.jsxs)("select",{value:S,onChange:O=>T({detail:O.target.value==="low"?"low":"high"}),children:[(0,a.jsx)("option",{value:"high",children:t("inspector.visionDetailHigh")}),(0,a.jsx)("option",{value:"low",children:t("inspector.visionDetailLow")})]})]}),(0,a.jsx)("small",{children:t("inspector.visionHint")}),d&&(0,a.jsx)("small",{children:t("inspector.visionDetailHint")}),d&&x.length===0&&(0,a.jsx)("small",{className:"wfc-context-warn",children:t("inspector.visionEmpty")})]})},Am=()=>{if(!I||I.kind!=="end")return null;let d=I.outputs??[],x=P=>{let q=new Set;for(let W of u){if(W.id===b)continue;let fe=W.data;for(let Ne of fe.outputs??[])q.add(Ne.name)}for(let[W,fe]of d.entries())W!==P&&q.add(fe.name);return q},S=P=>{oe({outputs:P.length>0?P:void 0})},T=()=>{let P=_n("output",x(),"output");S([...d,{name:P,value:"{{input}}",type:"string"}])},V=(P,q)=>{S(d.map((W,fe)=>fe===P?{...W,...q}:W))},O=(P,q)=>{let W=d[P];if(!W)return;let fe=_n(q,x(P),W.name);fe!==W.name&&V(P,{name:fe})},ee=(P,q)=>{let W=P+q;if(W<0||W>=d.length)return;let fe=[...d],[Ne]=fe.splice(P,1);fe.splice(W,0,Ne),S(fe)};return(0,a.jsxs)("div",{className:"wfc-field wfc-output-editor",children:[(0,a.jsx)("span",{children:t("inspector.outputs")}),d.length===0?(0,a.jsx)("p",{className:"wfc-output-empty",children:t("inspector.outputEmpty")}):(0,a.jsx)("div",{className:"wfc-output-list",children:d.map((P,q)=>(0,a.jsxs)("div",{className:"wfc-output-item",children:[(0,a.jsxs)("div",{className:"wfc-output-head",children:[(0,a.jsx)("input",{value:P.name,onChange:W=>O(q,W.target.value),"aria-label":t("inspector.outputVariableName"),placeholder:t("inspector.outputVariableName"),spellCheck:!1}),(0,a.jsx)("select",{value:P.type,onChange:W=>V(q,{type:W.target.value}),"aria-label":t("inspector.outputVariableType"),children:sm.map(W=>(0,a.jsx)("option",{value:W,children:W},W))})]}),(0,a.jsx)("input",{value:P.value,onChange:W=>V(q,{value:W.target.value}),placeholder:"{{input}}","aria-label":t("inspector.outputVariableValue"),spellCheck:!1}),(0,a.jsxs)("span",{className:"wfc-output-actions",children:[(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>ee(q,-1),disabled:q===0,"aria-label":t("inspector.outputMoveUp"),title:t("inspector.outputMoveUp"),children:"\u2191"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>ee(q,1),disabled:q===d.length-1,"aria-label":t("inspector.outputMoveDown"),title:t("inspector.outputMoveDown"),children:"\u2193"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>S(d.filter((W,fe)=>fe!==q)),title:t("inspector.outputRemoveVariable"),children:t("inspector.outputRemoveVariable")})]})]},q))}),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:T,children:t("inspector.outputAddVariable")})}),(0,a.jsx)("small",{children:t("inspector.outputsHint")})]})},Om=()=>{if(!I||I.kind!=="question-classifier")return null;let d=I.classes??[],x=P=>`${t("inspector.classifierDefaultLabel")} ${P}`,S=P=>{oe({classes:P})},T=(P,q)=>{S(d.map((W,fe)=>fe===P?{...W,...q}:W))},V=()=>{if(d.length>=20)return;let P=new Set(d.map(Ze=>Ze.id)),q=d.length+1;for(;P.has(`class-${q}`);)q+=1;let W=new Set(d.map(Ze=>Ze.label)),fe=q;for(;W.has(x(fe));)fe+=1;let Ne=x(fe);S([...d,{id:`class-${q}`,name:Ne,label:Ne}])},O=P=>{if(d.length<=1)return;let q=d[P];q&&(S(d.filter((W,fe)=>fe!==P)),b!==null&&h(W=>W.filter(fe=>!(fe.source===b&&fe.sourceHandle===q.id))),Me())},ee=(P,q)=>{let W=P+q;if(W<0||W>=d.length)return;let fe=[...d],[Ne]=fe.splice(P,1);fe.splice(W,0,Ne),S(fe)};return(0,a.jsxs)("div",{className:"wfc-classifier-editor",children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.classifierHint")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.classifierQuery")}),(0,a.jsx)("input",{value:I.query??"{{input}}",onChange:P=>oe({query:P.target.value}),placeholder:"{{input}}",spellCheck:!1}),(0,a.jsx)("small",{children:t("inspector.classifierQueryHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.classifierInstruction")}),(0,a.jsx)("textarea",{value:I.instruction??"",onChange:P=>oe({instruction:P.target.value}),rows:3,placeholder:t("inspector.classifierInstructionHint")}),(0,a.jsx)("small",{children:t("inspector.classifierInstructionHint")})]}),(0,a.jsxs)("div",{className:"wfc-field wfc-classifier-classes",children:[(0,a.jsx)("span",{children:t("inspector.classifierClasses")}),(0,a.jsx)("div",{className:"wfc-classifier-list",children:d.map((P,q)=>(0,a.jsxs)("div",{className:"wfc-classifier-item",children:[(0,a.jsxs)("div",{className:"wfc-classifier-head",children:[(0,a.jsxs)("strong",{children:[t("inspector.classifierDefaultLabel")," ",q+1]}),(0,a.jsxs)("span",{className:"wfc-classifier-actions",children:[(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>ee(q,-1),disabled:q===0,"aria-label":t("inspector.classifierMoveUp"),title:t("inspector.classifierMoveUp"),children:"\u2191"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>ee(q,1),disabled:q===d.length-1,"aria-label":t("inspector.classifierMoveDown"),title:t("inspector.classifierMoveDown"),children:"\u2193"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>O(q),disabled:d.length<=1,title:t("inspector.classifierRemoveClass"),children:t("inspector.classifierRemoveClass")})]})]}),(0,a.jsxs)("label",{className:"wfc-classifier-field",children:[(0,a.jsx)("span",{children:t("inspector.classifierClassLabel")}),(0,a.jsx)("input",{value:P.label,onChange:W=>T(q,{label:W.target.value}),placeholder:t("inspector.classifierClassLabelPlaceholder"),spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-classifier-field",children:[(0,a.jsx)("span",{children:t("inspector.classifierClassName")}),(0,a.jsx)("textarea",{value:P.name,onChange:W=>T(q,{name:W.target.value}),rows:2,placeholder:t("inspector.classifierClassNamePlaceholder")})]})]},P.id))}),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:V,disabled:d.length>=20,children:t("inspector.classifierAddClass")})}),(0,a.jsx)("small",{children:t("inspector.classifierClassesHint")})]}),pa(),fa(),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.temperature")}),(0,a.jsx)("input",{type:"number",min:0,max:2,step:.1,value:I.temperature??"",onChange:P=>oe({temperature:P.target.value===""?void 0:Number(P.target.value)}),disabled:qe?.value.completionParams!==void 0,placeholder:"\u2014"})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,a.jsx)("input",{value:I.reasoningEffort??"",onChange:P=>oe({reasoningEffort:P.target.value===""?void 0:P.target.value}),disabled:qe?.value.completionParams!==void 0,placeholder:"off / low / high / max",spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.maxTokens")}),(0,a.jsx)("input",{type:"number",min:1,step:1,value:I.maxTokens??"",onChange:P=>{let q=P.target.value;if(q===""){oe({maxTokens:void 0});return}let W=Number(q);oe({maxTokens:Number.isFinite(W)?W:void 0})},disabled:qe?.value.completionParams!==void 0,placeholder:"\u2014"})]}),qe?.value.completionParams!==void 0&&(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableParamsOverrideHint")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.classifierModelHint")})]})},Im=()=>{if(!I||I.kind!=="parameter-extractor")return null;let d=I.parameters??[],x=ee=>{oe({parameters:ee})},S=(ee,P)=>{x(d.map((q,W)=>W===ee?{...q,...P}:q))},T=()=>{if(d.length>=30)return;let ee=new Set(d.map(q=>q.name)),P=_n("param",ee,"param");x([...d,{name:P,type:"string",description:t("inspector.extractorParameterDefaultDescription"),required:!1}])},V=ee=>{d.length<=1||x(d.filter((P,q)=>q!==ee))},O=(ee,P)=>{let q=ee+P;if(q<0||q>=d.length)return;let W=[...d],[fe]=W.splice(ee,1);W.splice(q,0,fe),x(W)};return(0,a.jsxs)("div",{className:"wfc-extractor-editor",children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.extractorHint")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.extractorQuery")}),(0,a.jsx)("input",{value:I.query??"{{input}}",onChange:ee=>oe({query:ee.target.value}),placeholder:"{{input}}",spellCheck:!1}),(0,a.jsx)("small",{children:t("inspector.extractorQueryHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.extractorInstruction")}),(0,a.jsx)("textarea",{value:I.instruction??"",onChange:ee=>oe({instruction:ee.target.value}),rows:3,placeholder:t("inspector.extractorInstructionHint")}),(0,a.jsx)("small",{children:t("inspector.extractorInstructionHint")})]}),(0,a.jsxs)("div",{className:"wfc-field wfc-extractor-params",children:[(0,a.jsx)("span",{children:t("inspector.extractorParameters")}),d.length===0?(0,a.jsx)("p",{className:"wfc-output-empty",children:t("inspector.extractorEmpty")}):(0,a.jsx)("div",{className:"wfc-extractor-list",children:d.map((ee,P)=>(0,a.jsxs)("div",{className:"wfc-extractor-item",children:[(0,a.jsxs)("div",{className:"wfc-extractor-head",children:[(0,a.jsxs)("strong",{children:[t("inspector.extractorParameters")," ",P+1]}),(0,a.jsxs)("span",{className:"wfc-extractor-actions",children:[(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>O(P,-1),disabled:P===0,"aria-label":t("inspector.extractorMoveUp"),title:t("inspector.extractorMoveUp"),children:"\u2191"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>O(P,1),disabled:P===d.length-1,"aria-label":t("inspector.extractorMoveDown"),title:t("inspector.extractorMoveDown"),children:"\u2193"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>V(P),disabled:d.length<=1,title:t("inspector.extractorRemoveParameter"),children:t("inspector.extractorRemoveParameter")})]})]}),(0,a.jsxs)("div",{className:"wfc-extractor-row",children:[(0,a.jsxs)("label",{className:"wfc-extractor-field",children:[(0,a.jsx)("span",{children:t("inspector.extractorParameterName")}),(0,a.jsx)("input",{value:ee.name,onChange:q=>S(P,{name:q.target.value}),maxLength:30,placeholder:"param",spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-extractor-field",children:[(0,a.jsx)("span",{children:t("inspector.extractorParameterType")}),(0,a.jsx)("select",{value:ee.type,onChange:q=>{let W=q.target.value;S(P,{type:W,...W==="string"?{}:{options:void 0}})},"aria-label":t("inspector.extractorParameterType"),children:em.map(q=>(0,a.jsx)("option",{value:q,children:q},q))})]})]}),(0,a.jsxs)("label",{className:"wfc-extractor-field",children:[(0,a.jsx)("span",{children:t("inspector.extractorParameterDescription")}),(0,a.jsx)("textarea",{value:ee.description,onChange:q=>S(P,{description:q.target.value}),rows:2,placeholder:t("inspector.extractorParameterDescriptionPlaceholder")})]}),(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:ee.required===!0,onChange:q=>S(P,{required:q.target.checked})}),(0,a.jsx)("span",{children:t("inspector.extractorParameterRequired")})]}),ee.type==="string"&&(0,a.jsxs)("label",{className:"wfc-extractor-field",children:[(0,a.jsx)("span",{children:t("inspector.extractorParameterOptions")}),(0,a.jsx)(gm,{value:ee.options??[],onChange:q=>S(P,{options:q.length>0?q:void 0}),ariaLabel:t("inspector.extractorParameterOptions"),placeholder:t("inspector.extractorParameterOptions")}),(0,a.jsx)("small",{children:t("inspector.extractorParameterOptionsHint")})]})]},P))}),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:T,disabled:d.length>=30,children:t("inspector.extractorAddParameter")})}),(0,a.jsx)("small",{children:t("inspector.extractorParametersHint")})]}),pa(),fa(),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.temperature")}),(0,a.jsx)("input",{type:"number",min:0,max:2,step:.1,value:I.temperature??"",onChange:ee=>oe({temperature:ee.target.value===""?void 0:Number(ee.target.value)}),disabled:qe?.value.completionParams!==void 0,placeholder:"\u2014"})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,a.jsx)("input",{value:I.reasoningEffort??"",onChange:ee=>oe({reasoningEffort:ee.target.value===""?void 0:ee.target.value}),disabled:qe?.value.completionParams!==void 0,placeholder:"off / low / high / max",spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.maxTokens")}),(0,a.jsx)("input",{type:"number",min:1,step:1,value:I.maxTokens??"",onChange:ee=>{let P=ee.target.value;if(P===""){oe({maxTokens:void 0});return}let q=Number(P);oe({maxTokens:Number.isFinite(q)?q:void 0})},disabled:qe?.value.completionParams!==void 0,placeholder:"\u2014"})]}),qe?.value.completionParams!==void 0&&(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableParamsOverrideHint")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.extractorModelHint")})]})},Dm=()=>{if(!I||I.kind!=="variable-aggregator")return null;let d=I.advancedSettings,x=d?.groupEnabled===!0,S=d?.groups??[],T=I.variables??[],V=`wfc-agg-refs-${b??"none"}`,O=li,ee=ne=>{oe({variables:ne})},P=ne=>{oe({advancedSettings:{groupEnabled:x,groups:ne}})},q=(ne,me)=>{P(S.map((Q,ye)=>ye===ne?{...Q,...me}:Q))},W=()=>{if(S.length>=hc)return;let ne=new Set(S.map(Ce=>Ce.groupName)),me=S.length+1;for(;ne.has(`Group${me}`);)me+=1;let Q=new Set(S.map(Ce=>Ce.groupId)),ye=`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`;for(;Q.has(ye);)ye=`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`;P([...S,{groupId:ye,groupName:`Group${me}`,outputType:"any",variables:[]}])},fe=ne=>{S.length<=1||P(S.filter((me,Q)=>Q!==ne))},Ne=ne=>{if(ne){let me=S;me.length===0&&(me=[{groupId:`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,groupName:"Group1",outputType:I.outputType??"any",variables:[...T]}]),oe({advancedSettings:{groupEnabled:!0,groups:me}})}else{let me=S[0];oe({advancedSettings:{groupEnabled:!1,groups:S},...me!==void 0?{variables:[...me.variables],outputType:me.outputType}:{}})}},Ze=(ne,me,Q)=>(0,a.jsxs)("div",{className:"wfc-agg-var-list",children:[ne.map((ye,Ce)=>(0,a.jsxs)("div",{className:"wfc-agg-var-row",children:[(0,a.jsx)("input",{list:V,value:ye,onChange:ve=>me(ne.map((_t,ph)=>ph===Ce?ve.target.value:_t)),placeholder:t("inspector.aggregatorVariablePlaceholder"),"aria-label":`${Q} ${Ce+1}`,spellCheck:!1}),(0,a.jsxs)("span",{className:"wfc-agg-var-actions",children:[(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>{if(Ce===0)return;let ve=[...ne],[_t]=ve.splice(Ce,1);ve.splice(Ce-1,0,_t),me(ve)},disabled:Ce===0,"aria-label":t("inspector.aggregatorMoveUp"),title:t("inspector.aggregatorMoveUp"),children:"\u2191"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>{if(Ce>=ne.length-1)return;let ve=[...ne],[_t]=ve.splice(Ce,1);ve.splice(Ce+1,0,_t),me(ve)},disabled:Ce===ne.length-1,"aria-label":t("inspector.aggregatorMoveDown"),title:t("inspector.aggregatorMoveDown"),children:"\u2193"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>me(ne.filter((ve,_t)=>_t!==Ce)),disabled:ne.length<=1,"aria-label":t("inspector.aggregatorRemoveVariable"),title:t("inspector.aggregatorRemoveVariable"),children:t("inspector.aggregatorRemoveVariable")})]})]},Ce)),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>me([...ne,""]),disabled:ne.length>=rm,children:t("inspector.aggregatorAddVariable")})})]});return(0,a.jsxs)("div",{className:"wfc-aggregator-editor",children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.aggregatorHint")}),(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:x,onChange:ne=>Ne(ne.target.checked)}),(0,a.jsx)("span",{children:t("inspector.aggregatorGroupEnabled")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.aggregatorGroupEnabledHint")}),x?(0,a.jsxs)("div",{className:"wfc-field wfc-aggregator-groups",children:[(0,a.jsx)("span",{children:t("inspector.aggregatorGroups")}),S.length===0&&(0,a.jsx)("p",{className:"wfc-output-empty",children:t("inspector.aggregatorEmpty")}),S.map((ne,me)=>(0,a.jsxs)("div",{className:"wfc-aggregator-group",children:[(0,a.jsxs)("div",{className:"wfc-aggregator-group-head",children:[(0,a.jsx)("span",{children:t("inspector.aggregatorGroupName")}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>fe(me),disabled:S.length<=1,children:t("inspector.aggregatorGroupRemove")})]}),(0,a.jsx)("input",{value:ne.groupName,onChange:Q=>q(me,{groupName:Q.target.value}),maxLength:30,placeholder:"Group1","aria-label":t("inspector.aggregatorGroupName"),spellCheck:!1}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.aggregatorOutputType")}),(0,a.jsx)("select",{value:ne.outputType,onChange:Q=>q(me,{outputType:Q.target.value}),children:mc.map(Q=>(0,a.jsx)("option",{value:Q,children:Q},Q))})]}),(0,a.jsxs)("div",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.aggregatorVariables")}),ne.variables.length===0&&(0,a.jsx)("p",{className:"wfc-output-empty",children:t("inspector.aggregatorEmpty")}),Ze(ne.variables,Q=>q(me,{variables:Q}),`${t("inspector.aggregatorVariables")} ${ne.groupName}`)]})]},ne.groupId)),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:W,disabled:S.length>=hc,children:t("inspector.aggregatorAddGroup")})}),(0,a.jsx)("small",{children:t("inspector.aggregatorGroupHint")})]}):(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.aggregatorOutputType")}),(0,a.jsx)("select",{value:I.outputType??"any",onChange:ne=>oe({outputType:ne.target.value}),children:mc.map(ne=>(0,a.jsx)("option",{value:ne,children:ne},ne))}),(0,a.jsx)("small",{children:t("inspector.aggregatorOutputTypeHint")})]}),(0,a.jsxs)("div",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.aggregatorVariables")}),T.length===0&&(0,a.jsx)("p",{className:"wfc-output-empty",children:t("inspector.aggregatorEmpty")}),Ze(T,ee,t("inspector.aggregatorVariables")),(0,a.jsx)("small",{children:t("inspector.aggregatorVariablesHint")})]})]}),(0,a.jsx)("datalist",{id:V,children:O.map(ne=>(0,a.jsx)("option",{value:ne.ref,children:ne.label},ne.ref))})]})},Pm=()=>!I||I.kind!=="document-extractor"?null:(0,a.jsxs)("div",{className:"wfc-document-editor",children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.documentHint")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.documentSource")}),(0,a.jsx)("textarea",{value:I.documentSource??"{{input}}",onChange:d=>oe({documentSource:d.target.value}),rows:4,placeholder:"{{input}}",spellCheck:!1}),(0,a.jsx)("small",{children:t("inspector.documentSourceHint")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.documentFormatsHint")})]}),Lm=()=>{if(!I||I.kind!=="list-operator")return null;let d=I.listItemType??"string",x=I.listFilter??{enabled:!1,conditions:[]},S=I.listExtract??{enabled:!1,serial:"1"},T=I.listOrder??{enabled:!1,key:"",direction:"asc"},V=I.listLimit??{enabled:!1,size:10},O=x.conditions??[],ee=Q=>oe({listFilter:Q}),P=Q=>oe({listOrder:Q}),q=(Q,ye)=>{ee({...x,conditions:O.map((Ce,ve)=>ve===Q?{...Ce,...ye}:Ce)})},W=(Q,ye)=>{let Ce=O[Q];if(!Ce)return;let ve=yc("file",ye);q(Q,{key:ye,...ve.includes(Ce.operator)?{}:{operator:ve[0]}})},fe=Q=>{let ye=Q==="file"?Ys.includes(T.key)?T.key:"name":"";oe({listItemType:Q,listFilter:{enabled:x.enabled,conditions:[wc(Q)]},listOrder:{...T,key:ye}})},Ne=Q=>{ee({enabled:Q,conditions:Q&&O.length===0?[wc(d)]:O})},Ze=()=>{ee({...x,conditions:[...O,wc(d)]})},ne=Q=>{ee({...x,conditions:O.filter((ye,Ce)=>Ce!==Q)})},me=Q=>d==="file"&&pc.includes(Q.key)?t("inspector.listFileListPlaceholder"):d==="number"||d==="file"&&Q.key==="size"?"3":t("inspector.listConditionValuePlaceholder");return(0,a.jsxs)("div",{className:"wfc-list-editor",children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.listHint")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.listSource")}),(0,a.jsx)("input",{value:I.listSource??"{{input}}",onChange:Q=>oe({listSource:Q.target.value}),placeholder:"{{input}}",spellCheck:!1}),(0,a.jsx)("small",{children:t("inspector.listSourceHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.listItemType")}),(0,a.jsx)("select",{value:d,onChange:Q=>fe(Q.target.value),children:tm.map(Q=>(0,a.jsx)("option",{value:Q,children:Q},Q))}),(0,a.jsx)("small",{children:t("inspector.listItemTypeHint")})]}),(0,a.jsxs)("div",{className:"wfc-list-section",children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:x.enabled===!0,onChange:Q=>Ne(Q.target.checked)}),(0,a.jsx)("span",{children:t("inspector.listFilterEnabled")})]}),x.enabled&&(0,a.jsxs)(a.Fragment,{children:[O.length===0&&(0,a.jsx)("p",{className:"wfc-output-empty",children:t("inspector.listFilterEmpty")}),(0,a.jsx)("div",{className:"wfc-list-conditions",children:O.map((Q,ye)=>{let Ce=yc(d,Q.key);return(0,a.jsxs)("div",{className:"wfc-list-condition",children:[d==="file"&&(0,a.jsxs)("label",{className:"wfc-field wfc-list-cond-field",children:[(0,a.jsx)("span",{children:t("inspector.listFilterKey")}),(0,a.jsx)("select",{value:Q.key||"name",onChange:ve=>W(ye,ve.target.value),children:Ys.map(ve=>(0,a.jsx)("option",{value:ve,children:ve},ve))})]}),(0,a.jsxs)("label",{className:"wfc-field wfc-list-cond-field",children:[(0,a.jsx)("span",{children:t("inspector.listFilterOperator")}),(0,a.jsx)("select",{value:Q.operator,onChange:ve=>q(ye,{operator:ve.target.value}),children:Ce.map(ve=>(0,a.jsx)("option",{value:ve,children:ve},ve))})]}),(0,a.jsxs)("label",{className:"wfc-field wfc-list-cond-field",children:[(0,a.jsx)("span",{children:t("inspector.listFilterValue")}),d==="boolean"?(0,a.jsxs)("select",{value:Q.value,onChange:ve=>q(ye,{value:ve.target.value}),children:[(0,a.jsx)("option",{value:"true",children:"true"}),(0,a.jsx)("option",{value:"false",children:"false"}),Q.value!=="true"&&Q.value!=="false"&&(0,a.jsx)("option",{value:Q.value,children:Q.value||"\uFF08\u7A7A\uFF09"})]}):(0,a.jsx)("input",{value:Q.value,onChange:ve=>q(ye,{value:ve.target.value}),placeholder:me(Q),spellCheck:!1})]}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action wfc-list-cond-remove",onClick:()=>ne(ye),title:t("inspector.listFilterRemove"),children:t("inspector.listFilterRemove")})]},ye)})}),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:Ze,children:t("inspector.listFilterAdd")})})]})]}),(0,a.jsxs)("div",{className:"wfc-list-section",children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:S.enabled===!0,onChange:Q=>oe({listExtract:{...S,enabled:Q.target.checked}})}),(0,a.jsx)("span",{children:t("inspector.listExtractEnabled")})]}),S.enabled&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.listExtractSerial")}),(0,a.jsx)("input",{value:S.serial,onChange:Q=>oe({listExtract:{...S,serial:Q.target.value}}),placeholder:"1",spellCheck:!1}),(0,a.jsx)("small",{children:t("inspector.listExtractHint")})]})]}),(0,a.jsxs)("div",{className:"wfc-list-section",children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:T.enabled===!0,onChange:Q=>P({...T,enabled:Q.target.checked})}),(0,a.jsx)("span",{children:t("inspector.listOrderEnabled")})]}),T.enabled&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{className:"wfc-list-order-fields",children:[d==="file"&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.listOrderKey")}),(0,a.jsx)("select",{value:T.key||"name",onChange:Q=>P({...T,key:Q.target.value}),children:Ys.map(Q=>(0,a.jsx)("option",{value:Q,children:Q},Q))})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.listOrderDirection")}),(0,a.jsxs)("select",{value:T.direction,onChange:Q=>P({...T,direction:Q.target.value==="desc"?"desc":"asc"}),children:[(0,a.jsx)("option",{value:"asc",children:t("inspector.listOrderAsc")}),(0,a.jsx)("option",{value:"desc",children:t("inspector.listOrderDesc")})]})]})]}),(0,a.jsx)("small",{className:"wfc-list-hint",children:t("inspector.listOrderHint")})]})]}),(0,a.jsxs)("div",{className:"wfc-list-section",children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:V.enabled===!0,onChange:Q=>oe({listLimit:{...V,enabled:Q.target.checked}})}),(0,a.jsx)("span",{children:t("inspector.listLimitEnabled")})]}),V.enabled&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.listLimitSize")}),(0,a.jsx)("input",{type:"number",min:-1,max:1e5,step:1,value:V.size,onChange:Q=>{let ye=Q.target.value,Ce=ye===""?10:Number(ye);oe({listLimit:{...V,size:Number.isFinite(Ce)?Math.floor(Ce):10}})}}),(0,a.jsx)("small",{children:t("inspector.listLimitHint")})]})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.listOutputHint")})]})},Rm=d=>t(d==="system"?"inspector.roleSystem":d==="assistant"?"inspector.roleAssistant":"inspector.roleUser"),$m=()=>{if(!I||I.kind!=="llm")return null;let d=Gs(I),x=I.jinja2Variables??[],S=d.some(ne=>ne.editionType==="jinja2"),T=ne=>Ec(ne),V=ne=>{oe({jinja2Variables:ne.length>0?ne:void 0})},O=ne=>{T([...d,{role:ne,text:""}])},ee=(ne,me)=>{T(d.map((Q,ye)=>ye===ne?{...Q,...me}:Q))},P=ne=>{d.length<=1||T(d.filter((me,Q)=>Q!==ne))},q=(ne,me)=>{let Q=ne+me;if(Q<0||Q>=d.length)return;let ye=[...d],[Ce]=ye.splice(ne,1);ye.splice(Q,0,Ce),T(ye)},W=()=>{let ne=new Set(x.map(me=>me.name));V([...x,{name:_n("var",ne,"var"),value:"{{input}}"}])},fe=(ne,me)=>{V(x.map((Q,ye)=>ye===ne?{...Q,value:me}:Q))},Ne=ne=>{V(x.filter((me,Q)=>Q!==ne))},Ze=(ne,me)=>{let Q=x[ne];if(!Q)return;let ye=new Set(x.filter((ve,_t)=>_t!==ne).map(ve=>ve.name)),Ce=_n(me,ye,Q.name);Ce!==Q.name&&oe({promptMessages:d.map(ve=>ve.editionType!=="jinja2"||ve.jinja2Text===void 0?ve:{...ve,jinja2Text:nk(ve.jinja2Text,Q.name,Ce)}),jinja2Variables:x.map((ve,_t)=>_t===ne?{...ve,name:Ce}:ve),systemPrompt:void 0,prompt:void 0})};return(0,a.jsxs)("div",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.promptMessages")}),(0,a.jsx)("div",{className:"wfc-msg-list",children:d.map((ne,me)=>{let Q=ne.editionType==="jinja2";return(0,a.jsxs)("div",{className:"wfc-msg",children:[(0,a.jsxs)("div",{className:"wfc-msg-head",children:[(0,a.jsx)("select",{className:"wfc-msg-role",value:ne.role,"aria-label":t("inspector.messageRole"),onChange:ye=>ee(me,{role:ye.target.value}),children:Qp.map(ye=>(0,a.jsx)("option",{value:ye,children:Rm(ye)},ye))}),(0,a.jsx)("button",{type:"button",className:`wfc-btn is-ghost wfc-msg-mode${Q?" is-active":""}`,"aria-pressed":Q,title:t("inspector.jinja2ToggleTitle"),onClick:()=>ee(me,Q?{editionType:"text"}:{editionType:"jinja2",jinja2Text:ne.jinja2Text??ne.text}),children:t("inspector.jinja2")}),(0,a.jsxs)("span",{className:"wfc-msg-actions",children:[(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>q(me,-1),disabled:me===0,"aria-label":t("inspector.moveMessageUp"),title:t("inspector.moveMessageUp"),children:"\u2191"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>q(me,1),disabled:me===d.length-1,"aria-label":t("inspector.moveMessageDown"),title:t("inspector.moveMessageDown"),children:"\u2193"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>P(me),disabled:d.length<=1,title:t("inspector.removeMessage"),children:t("inspector.removeMessage")})]})]}),(0,a.jsx)("textarea",{value:Q?ne.jinja2Text??"":ne.text,onChange:ye=>ee(me,Q?{jinja2Text:ye.target.value}:{text:ye.target.value}),rows:ne.role==="system"?3:4,placeholder:Q?t("inspector.jinja2Placeholder"):ne.role==="assistant"?t("inspector.roleAssistant"):"{{input}}",spellCheck:!1})]},me)})}),(0,a.jsxs)("div",{className:"wfc-msg-add",children:[(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>O("system"),children:t("inspector.addSystem")}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>O("user"),children:t("inspector.addUser")}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>O("assistant"),children:t("inspector.addAssistant")})]}),(0,a.jsx)("small",{children:t("inspector.promptMessagesHint")}),S&&(0,a.jsxs)("div",{className:"wfc-jinja2",children:[(0,a.jsxs)("div",{className:"wfc-jinja2-head",children:[(0,a.jsx)("strong",{children:t("inspector.jinja2Vars")}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:W,children:t("inspector.jinja2AddVar")})]}),(0,a.jsx)("small",{children:t("inspector.jinja2ModeHint")}),(0,a.jsx)("small",{children:t("inspector.jinja2VarsHint")}),x.length===0?(0,a.jsx)("div",{className:"wfc-jinja2-empty",children:t("inspector.jinja2NoVars")}):x.map((ne,me)=>(0,a.jsxs)("div",{className:"wfc-jinja2-row",children:[(0,a.jsx)("input",{value:ne.name,onChange:Q=>Ze(me,Q.target.value),placeholder:t("inspector.jinja2VarNamePlaceholder"),"aria-label":t("inspector.jinja2VarName"),spellCheck:!1}),(0,a.jsx)("input",{value:ne.value,onChange:Q=>fe(me,Q.target.value),placeholder:t("inspector.jinja2VarValuePlaceholder"),"aria-label":t("inspector.jinja2VarValue"),spellCheck:!1}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-jinja2-remove",onClick:()=>Ne(me),title:t("inspector.jinja2RemoveVar"),children:t("inspector.jinja2RemoveVar")})]},me))]})]})},Hm=async()=>{if(!I||I.kind!=="llm"||b===null)return;let d=K.trim();if(d===""){ie(t("inspector.schemaAiDescriptionRequired"));return}let x=b,S=I,T=S.modelSelector?.[0]==="env"?S.modelSelector[1]:void 0,V=T?g.find(Ne=>Ne.name===T):void 0;if(T&&!V){ie(t("inspector.modelVariableMissingHint"));return}let O=V?.value.completionParams,ee=V?.value.provider??S.provider,P=V?.value.model??S.model,q=O?O.reasoningEffort:S.reasoningEffort,W=O?O.temperature:S.temperature,fe=O?O.maxTokens:S.maxTokens;re(!0),ie(null);try{let Ne=await Fe("generate-schema",{description:d,...ee?{provider:ee}:{},...P?{model:P}:{},...q?{reasoningEffort:q}:{},...typeof W=="number"?{temperature:W}:{},...typeof fe=="number"?{maxTokens:fe}:{}},18e4);if(typeof Ne.schema!="string"||Ne.schema.trim()==="")throw new Ue("AI \u672A\u8FD4\u56DE JSON Schema","LLM_SCHEMA_GENERATION_FAILED");p(Ze=>Ze.map(ne=>ne.id===x?{...ne,data:{...ne.data,structuredOutputSchema:Ne.schema}}:ne)),Me(),pe.current===x&&(j("json"),ie(null))}catch(Ne){pe.current===x&&ie(Ee(Ne))}finally{pe.current===x&&re(!1)}},Vm=()=>{if(!I||I.kind!=="llm")return null;let d=I.structuredOutputEnabled===!0,x=I.structuredOutputSchema??"",S=null;if(x.trim()==="")S=t("inspector.schemaEmpty");else try{let T=JSON.parse(x);(T===null||typeof T!="object"||Array.isArray(T))&&(S=t("inspector.schemaMustObject"))}catch(T){S=`${t("inspector.schemaInvalidPrefix")}${T instanceof Error?T.message:String(T)}`}return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:d,onChange:T=>{let V=T.target.checked;oe({structuredOutputEnabled:V?!0:void 0,...V&&x.trim()===""?{structuredOutputSchema:pm}:{}}),V&&j("fields")}}),(0,a.jsx)("span",{children:t("inspector.structuredOutput")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.structuredOutputHint")}),d&&(0,a.jsxs)("div",{className:"wfc-field",children:[(0,a.jsxs)("div",{className:"wfc-schema-tabs",role:"tablist","aria-label":t("inspector.structuredOutput"),children:[(0,a.jsx)("button",{type:"button",role:"tab","aria-selected":H==="fields",className:`wfc-btn is-ghost ${H==="fields"?"is-active":""}`,onClick:()=>j("fields"),children:t("inspector.schemaFields")}),(0,a.jsx)("button",{type:"button",role:"tab","aria-selected":H==="json",className:`wfc-btn is-ghost ${H==="json"?"is-active":""}`,onClick:()=>j("json"),children:t("inspector.schemaJson")}),(0,a.jsx)("button",{type:"button",role:"tab","aria-selected":H==="ai",className:`wfc-btn is-ghost ${H==="ai"?"is-active":""}`,onClick:()=>j("ai"),children:t("inspector.schemaAi")})]}),H==="fields"?(0,a.jsx)(gk,{schemaText:x,onChange:T=>oe({structuredOutputSchema:T}),t}):H==="json"?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("textarea",{className:"wfc-code-input",value:x,onChange:T=>oe({structuredOutputSchema:T.target.value}),rows:12,spellCheck:!1,placeholder:pm}),S!==null&&(0,a.jsx)("p",{className:"wfc-schema-error",children:S})]}):(0,a.jsxs)("div",{className:"wfc-schema-ai",children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.schemaAiHint")}),(0,a.jsx)("textarea",{value:K,onChange:T=>Z(T.target.value),rows:4,placeholder:t("inspector.schemaAiPlaceholder"),"aria-label":t("inspector.schemaAiDescription")}),he!==null&&(0,a.jsx)("p",{className:"wfc-schema-error",children:he}),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn",disabled:J||K.trim()==="",onClick:()=>{Hm()},children:t(J?"inspector.schemaAiGenerating":"inspector.schemaAiGenerate")})}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.schemaAiResultHint")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.structuredOutputResultHint")})]})]})},zm=d=>{if(!I||b===null)return;let x=()=>{h(S=>S.filter(T=>!(T.source===b&&T.sourceHandle==="fail-branch")))};if(d==="none"){x(),oe({errorStrategy:void 0,defaultValues:void 0});return}if(d==="default-value"){x();let S=I.defaultValues,T=S&&S.length>0?S:gc(I.kind);oe({errorStrategy:"default-value",defaultValues:T});return}oe({errorStrategy:"fail-branch",defaultValues:void 0})},Xr=d=>{if(!I)return;let x=I.retryConfig??{enabled:!1,maxRetries:zt.maxRetries,retryIntervalMs:zt.retryIntervalMs};oe({retryConfig:{...x,...d}})},Bm=()=>{if(!I||!mm.includes(I.kind))return null;let d=I.retryConfig,x=d?.enabled===!0,S=d?.exponentialBackoff,T=I.errorStrategy??"none",V=I.defaultValues,O=V&&V.length>0?V:T==="default-value"?gc(I.kind):[],ee=W=>oe({defaultValues:W}),P=(W,fe)=>{ee(O.map((Ne,Ze)=>Ze===W?{...Ne,...fe}:Ne))},q=W=>{Xr({exponentialBackoff:{enabled:S?.enabled??!0,multiplier:S?.multiplier??zt.backoffMultiplier,maxIntervalMs:S?.maxIntervalMs??zt.backoffMaxIntervalMs,...W}})};return(0,a.jsxs)("div",{className:"wfc-error-editor",children:[(0,a.jsx)("div",{className:"wfc-error-title",children:t("inspector.errorHandling")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.retryHint")}),(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:x,onChange:W=>{let fe=W.target.checked;Xr(fe?{enabled:!0,maxRetries:d?.maxRetries??zt.maxRetries,retryIntervalMs:d?.retryIntervalMs??zt.retryIntervalMs,...S?{exponentialBackoff:S}:{}}:{enabled:!1})}}),(0,a.jsx)("span",{children:t("inspector.retryOnFailure")})]}),x&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{className:"wfc-error-grid",children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.retryMax")}),(0,a.jsx)("input",{type:"number",min:1,max:10,step:1,value:d?.maxRetries??zt.maxRetries,onChange:W=>Xr({maxRetries:Ws(W.target.value,1,10,d?.maxRetries??zt.maxRetries)})})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.retryInterval")}),(0,a.jsx)("input",{type:"number",min:100,max:5e3,step:100,value:d?.retryIntervalMs??zt.retryIntervalMs,onChange:W=>Xr({retryIntervalMs:Ws(W.target.value,100,5e3,d?.retryIntervalMs??zt.retryIntervalMs)})})]})]}),(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:S?.enabled===!0,onChange:W=>q({enabled:W.target.checked})}),(0,a.jsx)("span",{children:t("inspector.retryBackoff")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.retryBackoffHint")}),S?.enabled===!0&&(0,a.jsxs)("div",{className:"wfc-error-grid",children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.retryMultiplier")}),(0,a.jsx)("input",{type:"number",min:1,max:10,step:.1,value:S.multiplier,onChange:W=>q({multiplier:hm(W.target.value,1,10,S.multiplier)})})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.retryMaxInterval")}),(0,a.jsx)("input",{type:"number",min:100,max:6e5,step:100,value:S.maxIntervalMs,onChange:W=>q({maxIntervalMs:Ws(W.target.value,100,6e5,S.maxIntervalMs)})})]})]})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.errorStrategy")}),(0,a.jsxs)("select",{value:T,onChange:W=>zm(W.target.value),children:[(0,a.jsx)("option",{value:"none",children:t("inspector.errorStrategyNone")}),(0,a.jsx)("option",{value:"default-value",children:t("inspector.errorStrategyDefault")}),(0,a.jsx)("option",{value:"fail-branch",children:t("inspector.errorStrategyFailBranch")})]})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.errorHandlingHint")}),T==="fail-branch"&&(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.failBranchHint")}),T==="default-value"&&(0,a.jsxs)("div",{className:"wfc-error-defaults",children:[(0,a.jsx)("div",{className:"wfc-error-subtitle",children:t("inspector.defaultValues")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.defaultValuesHint")}),O.map((W,fe)=>(0,a.jsxs)("div",{className:"wfc-error-default-row",children:[I.kind==="code"?(0,a.jsx)("input",{value:W.key,placeholder:t("inspector.defaultValueKeyPlaceholder"),"aria-label":t("inspector.defaultValueKey"),onChange:Ne=>P(fe,{key:Ne.target.value.slice(0,80)})}):(0,a.jsx)("span",{className:"wfc-error-default-key",children:W.key}),I.kind==="code"?(0,a.jsx)("select",{value:W.type,"aria-label":t("inspector.defaultValueType"),onChange:Ne=>P(fe,{type:Ne.target.value}),children:Zx.map(Ne=>(0,a.jsx)("option",{value:Ne,children:Ne},Ne))}):(0,a.jsx)("span",{className:"wfc-error-default-type",children:W.type}),(0,a.jsx)("input",{value:W.value,"aria-label":`${t("inspector.defaultValueValue")} ${W.key}`,onChange:Ne=>P(fe,{value:Ne.target.value.slice(0,2e4)})}),I.kind==="code"&&(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-error-default-remove",onClick:()=>ee(O.filter((Ne,Ze)=>Ze!==fe)),children:t("inspector.defaultValueRemove")})]},`${W.key}-${fe}`)),I.kind==="code"&&(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>ee([...O,{key:"",type:"string",value:""}]),children:t("inspector.defaultValueAdd")})}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.defaultValueErrorsHint")})]})]})},Fm=()=>{if(!Pr)return null;let d=Lr!==null&&g.some(O=>O.id===Lr)?Lr:g[0]?.id??null,x=d!==null?g.find(O=>O.id===d)??null:null,S=x&&x.value.provider&&x.value.model?`${x.value.provider}\0${x.value.model}`:"",T=new Map;for(let O of U){let ee=T.get(O.provider)??[];ee.push(O),T.set(O.provider,ee)}let V=x?U.some(O=>O.provider===x.value.provider&&O.model===x.value.model):!1;return(0,a.jsx)("div",{className:"wfc-monitor-backdrop wfc-env-backdrop",role:"presentation",onClick:_c,children:(0,a.jsxs)("div",{className:"wfc-monitor wfc-env-modal",role:"dialog","aria-modal":"true","aria-label":t("env.title"),onClick:O=>O.stopPropagation(),children:[(0,a.jsxs)("div",{className:"wfc-monitor-head",children:[(0,a.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,a.jsx)("strong",{children:t("env.title")}),(0,a.jsx)("span",{children:t("env.subtitle")})]}),(0,a.jsx)("span",{className:"wfc-monitor-head-actions",children:(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:_c,children:t("env.close")})})]}),(0,a.jsxs)("div",{className:"wfc-env-body",children:[(0,a.jsxs)("aside",{className:"wfc-env-list",children:[g.length===0?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("env.empty")}):g.map(O=>(0,a.jsxs)("button",{type:"button",className:`wfc-env-item${d===O.id?" is-active":""}`,onClick:()=>Cn(O.id),children:[(0,a.jsx)("strong",{children:O.name}),(0,a.jsxs)("small",{children:[O.value.provider," / ",O.value.model]})]},O.id)),(0,a.jsx)("button",{type:"button",className:"wfc-btn",onClick:_m,children:t("env.new")})]}),(0,a.jsx)("div",{className:"wfc-env-form",children:x?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("env.name")}),(0,a.jsx)("input",{value:x.name,onChange:O=>Tm(x.id,O.target.value),placeholder:t("env.namePlaceholder"),spellCheck:!1}),(0,a.jsx)("small",{children:t("env.nameHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("env.model")}),(0,a.jsxs)("select",{value:S,onChange:O=>{let ee=O.target.value;if(ee==="")return;let[P,...q]=ee.split("\0");Cc(x.id,W=>({...W,provider:P,model:q.join("\0")}))},children:[S===""&&(0,a.jsx)("option",{value:"",children:t("env.modelPlaceholder")}),x.value.provider&&x.value.model&&!V&&(0,a.jsxs)("option",{value:S,children:[x.value.provider," / ",x.value.model]}),Array.from(T.entries()).map(([O,ee])=>(0,a.jsx)("optgroup",{label:O,children:ee.map(P=>(0,a.jsx)("option",{value:`${P.provider}\0${P.model}`,children:P.name&&P.name!==P.model?`${P.name} (${P.model})`:P.model},`${P.provider}\0${P.model}`))},O))]}),S===""&&(0,a.jsx)("small",{className:"wfc-schema-error",children:t("env.modelMissing")})]}),(0,a.jsxs)("div",{className:"wfc-error-grid",children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("env.temperature")}),(0,a.jsx)("input",{type:"number",min:0,max:2,step:.1,value:x.value.completionParams?.temperature??"",onChange:O=>{let ee=O.target.value;da(x.id,{temperature:ee===""?void 0:hm(ee,0,2,x.value.completionParams?.temperature??0)})},placeholder:"\u2014"})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("env.maxTokens")}),(0,a.jsx)("input",{type:"number",min:1,step:1,value:x.value.completionParams?.maxTokens??"",onChange:O=>{let ee=O.target.value;da(x.id,{maxTokens:ee===""?void 0:Ws(ee,1,1e6,x.value.completionParams?.maxTokens??1)})},placeholder:"\u2014"})]})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("env.reasoningEffort")}),(0,a.jsx)("input",{value:x.value.completionParams?.reasoningEffort??"",onChange:O=>{let ee=O.target.value;da(x.id,{reasoningEffort:ee.trim()===""?void 0:ee.slice(0,100)})},placeholder:"off / low / high / max",spellCheck:!1})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("env.completionHint")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("env.description")}),(0,a.jsx)("input",{value:x.description??"",onChange:O=>Em(x.id,{description:O.target.value.slice(0,500)}),maxLength:500})]}),(0,a.jsxs)("div",{className:"wfc-env-danger-row",children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("env.deleteHint")}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-danger",onClick:()=>Cm(x.id),children:t("env.delete")})]})]}):(0,a.jsx)("div",{className:"wfc-run-empty",children:t("env.empty")})})]})]})})},Jr=(0,$.useCallback)(d=>{b!==null&&(p(x=>x.map(S=>{if(S.id!==b)return S;let T=S.data;return{...S,data:{...S.data,conditions:d([...T.conditions??[]])}}})),Me())},[Me,b,p]),ci=(0,$.useCallback)(d=>{b!==null&&(p(x=>x.map(S=>{if(S.id!==b)return S;let T=S.data;return{...S,data:{...S.data,assignments:d([...T.assignments??[]])}}})),Me())},[Me,b,p]),ui=(0,$.useCallback)(d=>{b!==null&&(p(x=>x.map(S=>{if(S.id!==b)return S;let T=S.data;return{...S,data:{...S.data,headers:d([...T.headers??[]])}}})),Me())},[Me,b,p]),jm=(0,$.useCallback)(()=>{b!==null&&(p(d=>d.filter(x=>x.id!==b)),h(d=>d.filter(x=>x.source!==b&&x.target!==b)),E(null),Me())},[Me,b,h,p]),er=(0,$.useCallback)(()=>({version:"0.2.0",kind:"app",app:{mode:"workflow",name:r.trim()||"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:u.map(d=>({id:String(d.id),type:d.data.kind,position:{x:d.position?.x??0,y:d.position?.y??0},data:{...d.data}})),edges:f.map(d=>({id:String(d.id),source:String(d.source),target:String(d.target),sourceHandle:typeof d.sourceHandle=="string"?d.sourceHandle:null,targetHandle:typeof d.targetHandle=="string"?d.targetHandle:null}))},environmentVariables:JSON.parse(JSON.stringify(g??[]))}}),[f,g,r,u]),Ee=(0,$.useCallback)(d=>d instanceof Ue?d.code?`${d.message}\uFF08${d.code}\uFF09`:d.message:d instanceof Error?d.message:String(d),[]),Km=(0,$.useCallback)(async()=>{if(N===null){C("save"),te(null);try{let d=await Fe("save",{workflow:er(),id:l},6e4);X(d.savedAt),s(d.apps),c(d.id),M(!1),Re(t("status.saved"))}catch(d){te(Ee(d))}finally{C(null)}}},[N,l,Ee,t,er]),qm=(0,$.useCallback)(async()=>{if(N===null&&!(A&&!window.confirm(t("run.confirmReload")))){C("load"),te(null),Re(t("status.loading"));try{let d=await Fe("bootstrap",{},6e4);Je(d.workflow),d.apps&&s(d.apps),(d.activeId??d.appId)&&c(d.activeId??d.appId??"default"),X(d.savedAt),G(d.model),_(d.models??[]),L(d.tools??[]),ue(d.warning??null),M(!1),Re("")}catch(d){te(Ee(d)),Re("")}finally{C(null)}}},[Je,N,A,Ee,t]),di=(0,$.useCallback)(async()=>{try{let x=(await Fe("run-history",{id:l,limit:20},3e4)).runs??[];xe(x),x.length===0&&Pe(!1)}catch{}},[l]);(0,$.useEffect)(()=>{if(!v)return;let d=!0;return Fe("run-history",{id:l,limit:20},3e4).then(x=>{if(!d)return;let S=x.runs??[];xe(S),S.length===0&&Pe(!1)}).catch(()=>{d&&xe([])}),()=>{d=!1}},[l,v]),(0,$.useEffect)(()=>{pe.current=b,Z(""),ie(null),re(!1)},[b]),(0,$.useEffect)(()=>()=>{An.current?.abort()},[]);let tr=(0,$.useCallback)(async(d,x)=>{if(N!==null)return;let S=new AbortController;An.current=S,C("run"),te(null),ge(null),ae(null),Pe(!1),nt(null),gt(d??null),He({});let T=d?.kind==="single"?"Single":"To";Re(d?`${t(`status.running${T}`)}\u300C${d.title}\u300D`:t("status.running"));try{let V=er(),O=V.workflow.graph.nodes.find(P=>P.type==="start"),ee={result:null};if(await ok("run-stream",{workflow:V,id:l,input:x??O?.data.input??"",...d?d.kind==="single"?{onlyNodeId:d.nodeId}:{stopAtNodeId:d.nodeId}:{}},P=>{if(P.type==="run-start")ae({startedAt:P.at,nodes:[],tokens:{},reasoning:{},retries:{}}),He({});else if(P.type==="node-start")He(q=>({...q,[P.nodeId]:"running"})),ae(q=>{let W=q??{startedAt:Date.now(),nodes:[],tokens:{},reasoning:{},retries:{}};return{...W,nodes:[...W.nodes,{nodeId:P.nodeId,nodeType:P.nodeType,title:P.title,index:P.index,status:"running"}]}});else if(P.type==="node-token")ae(q=>q&&{...q,tokens:{...q.tokens,[P.nodeId]:(q.tokens[P.nodeId]??"")+P.delta}});else if(P.type==="node-reasoning")ae(q=>q&&{...q,reasoning:{...q.reasoning,[P.nodeId]:(q.reasoning[P.nodeId]??"")+P.delta}});else if(P.type==="node-retry")He(q=>({...q,[P.nodeId]:"running"})),ae(q=>q&&{...q,tokens:{...q.tokens,[P.nodeId]:""},reasoning:{...q.reasoning,[P.nodeId]:""},retries:{...q.retries??{},[P.nodeId]:{attempt:P.attempt,maxRetries:P.maxRetries,message:P.error.message}}});else if(P.type==="node-end"){let q=P.step.fallback==="fail-branch";He(W=>({...W,[P.nodeId]:q?"error":"done"})),ae(W=>{if(!W)return W;let fe={...W.tokens};return P.step.fallback==="fail-branch"?fe[P.nodeId]="":P.step.fallback==="default-value"&&(fe[P.nodeId]=P.step.output),{...W,...P.step.fallback?{reasoning:{...W.reasoning,[P.nodeId]:""}}:{},tokens:fe,nodes:W.nodes.map(Ne=>Ne.nodeId===P.nodeId?{...Ne,status:q?"error":"done"}:Ne)}})}else P.type==="run-end"&&(ee.result=P.result,He(q=>{let W={...q};for(let fe of Object.keys(W))W[fe]==="running"&&(W[fe]="done");return W}),ge(P.result))},6e5,S.signal),!ee.result)throw new Ue("\u8FD0\u884C\u6D41\u610F\u5916\u7ED3\u675F\uFF08\u672A\u6536\u5230 run-end\uFF09","STREAM_INCOMPLETE");Re(d?`${t(`status.ran${T}`)}\u300C${d.title}\u300D`:t("status.done")),ae(null)}catch(V){te(S.signal.aborted?t("run.cancelled"):Ee(V)),Re(""),ae(null),He(O=>{let ee={...O};for(let P of Object.keys(ee))ee[P]==="running"&&(ee[P]="error");return ee})}finally{An.current===S&&(An.current=null),C(null),d||(S.signal.aborted?window.setTimeout(()=>{di()},800):di())}},[N,l,Ee,di,t,er]),Um=(0,$.useCallback)(()=>{tr()},[tr]),Ym=(0,$.useCallback)(()=>{!Xe||!I||N!==null||tr({nodeId:Xe.id,title:I.title||Xe.id,kind:"to"})},[N,tr,I,Xe]),Gm=(0,$.useCallback)(()=>{if(!Xe||!I||N!==null)return;let d=u.find(S=>S.data.kind==="start"),x=d?d.data:null;Wn(x?.input??""),it(!0)},[N,u,I,Xe]),Tc=(0,$.useCallback)(()=>it(!1),[]),Wm=(0,$.useCallback)(()=>{!Xe||!I||(it(!1),tr({nodeId:Xe.id,title:I.title||Xe.id,kind:"single"},St))},[tr,I,Xe,St]);(0,$.useEffect)(()=>{if(!dt)return;let d=x=>{x.key==="Escape"&&it(!1)};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[dt]);let Mc=(0,$.useCallback)(()=>{An.current?.abort()},[]),ma=(0,$.useCallback)(async()=>{qo(!0),Yo(null);try{let d=await Fe("monitor",{limit:20},3e4);na(d)}catch(d){Yo(Ee(d))}finally{qo(!1)}},[Ee]),Xm=(0,$.useCallback)(()=>{$r(!0),ma()},[ma]),Ac=(0,$.useCallback)(()=>{$r(!1)},[]);(0,$.useEffect)(()=>{if(!Rr)return;let d=x=>{x.key==="Escape"&&$r(!1)};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[Rr]);let fi=(0,$.useCallback)(async d=>{zr(!0),Le(null);try{let x=await Fe("knowledge-get",{id:d},3e4);Jn(x.base)}catch(x){Le(Ee(x)),Jn(null)}finally{zr(!1)}},[Ee]),Et=(0,$.useCallback)(async d=>{Jo(!0),Le(null);try{let S=(await Fe("knowledge-list",{},3e4)).bases??[];ra(S),ti(S);let T=d&&S.some(V=>V.id===d)?d:S[0]?.id??null;Wo(T),Tn(null),T?await fi(T):(Jn(null),zr(!1))}catch(x){Le(Ee(x))}finally{Jo(!1)}},[Ee,fi]);(0,$.useEffect)(()=>{if(!v||!b||I?.kind!=="knowledge-retrieval")return;let d=!0;return Fe("knowledge-list",{},3e4).then(x=>{d&&ti(x.bases??[])}).catch(()=>{}),()=>{d=!1}},[v,b,I?.kind]);let Oc=(0,$.useCallback)(()=>{Vr(!0),Le(null),Tn(null),Et()},[Et]),Ic=(0,$.useCallback)(()=>Vr(!1),[]),Jm=(0,$.useCallback)(d=>{Wo(d),Tn(null),Le(null),fi(d)},[fi]);(0,$.useEffect)(()=>{if(!Hr)return;let d=x=>{x.key==="Escape"&&Vr(!1)};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[Hr]);let Zm=(0,$.useCallback)(async()=>{if(Ke)return;let d=Br.trim();if(d===""){Le(t("kb.nameRequired"));return}wt("create"),Le(null);try{let x=await Fe("knowledge-create",{name:d,description:Fr.trim()},3e4);Qo(""),jr(""),await Et(x.base.id)}catch(x){Le(Ee(x))}finally{wt(null)}},[Ee,Ke,Fr,Br,Et,t]),Qm=(0,$.useCallback)(async()=>{if(!(!Ie||Ke)&&window.confirm(t("kb.kbDeleteConfirm"))){wt("delete-kb"),Le(null);try{await Fe("knowledge-delete",{id:Ie.id},3e4),Jn(null),Tn(null),await Et()}catch(d){Le(Ee(d))}finally{wt(null)}}},[Ee,Ke,Ie,Et,t]),eh=(0,$.useCallback)(async()=>{if(!Ie||Ke)return;let d=Kr.trim();if(d===""){Le(t("kb.textRequired"));return}wt("add-doc"),Le(null);try{await Fe("knowledge-add-doc",{kbId:Ie.id,title:Zn.trim(),text:d},6e4),Qn(""),qr(""),await Et(Ie.id)}catch(x){Le(Ee(x))}finally{wt(null)}},[Ee,Ke,Ie,Kr,Zn,Et,t]),th=(0,$.useCallback)(async d=>{let x=d.target.files?.[0];if(d.target.value="",!!x){Le(null);try{let S=await x.text();if(S.trim()===""){Le(t("kb.fileEmpty"));return}if(S.length>3e5){Le(t("kb.fileTooLarge"));return}Qn(T=>T.trim()!==""?T:x.name.replace(/\.[^.]+$/,"").slice(0,120)),qr(S)}catch{Le(t("kb.fileReadFailed"))}}},[t]),nh=(0,$.useCallback)(async d=>{if(!(!Ie||Ke)&&window.confirm(t("kb.docDeleteConfirm"))){wt("delete-doc"),Le(null);try{await Fe("knowledge-delete-doc",{kbId:Ie.id,docId:d},3e4),await Et(Ie.id)}catch(x){Le(Ee(x))}finally{wt(null)}}},[Ee,Ke,Ie,Et,t]),rh=(0,$.useCallback)(async()=>{if(!Ie||Ke)return;let d=Ur.trim();if(d===""){Le(t("kb.queryRequired"));return}wt("query"),Le(null);try{let x=Math.min(10,Math.max(1,Math.round(Number(Yr)||3))),S=await Fe("knowledge-query",{kbId:Ie.id,query:d,topK:x},6e4);Tn(S.result)}catch(x){Le(Ee(x))}finally{wt(null)}},[Ee,Ke,Ie,Ur,Yr,t]);(0,$.useEffect)(()=>{Nt&&ni.current?.scrollIntoView({block:"nearest",behavior:"smooth"})},[Nt]);let oh=(0,$.useCallback)(d=>{if(Pe(!1),ae(null),gt(null),He({}),nt(d.id),Re(`${t("run.historyView")} \xB7 ${Xs(d.startedAt)}`),d.status==="success"&&d.result)ge(d.result),te(null);else{ge(null);let x=d.error?.message??t("run.historyFailed");te(d.error?.code?`${x}\uFF08${d.error.code}\uFF09`:x)}},[t]),ih=(0,$.useCallback)(async()=>{if(!ct&&window.confirm(t("run.clearHistoryConfirm"))){ut(!0);try{let d=await Fe("run-history",{id:l,limit:20,clear:!0},3e4);xe(d.runs??[]),Pe(!1),nt(null)}catch(d){te(Ee(d))}finally{ut(!1)}}},[l,Ee,ct,t]),sh=(0,$.useCallback)(async d=>{let x=d.target.value;if(!(x===l||N!==null)&&!(A&&!window.confirm(t("toolbar.switchConfirm")))){C("load"),te(null),Re(t("status.loading"));try{let S=await Fe("bootstrap",{id:x},6e4);Je(S.workflow),s(S.apps??i),c(S.activeId??x),X(S.savedAt),G(S.model),_(S.models??[]),L(S.tools??[]),ue(S.warning??null),M(!1),Re("")}catch(S){te(Ee(S)),Re("")}finally{C(null)}}},[i,Je,N,l,A,Ee,t]),ah=(0,$.useCallback)(async()=>{if(N===null&&!(A&&!window.confirm(t("toolbar.switchConfirm")))){C("load"),te(null);try{let d=await Fe("create",{name:t("toolbar.untitled")},6e4);Je(d.workflow),s(d.apps),c(d.id),X(d.savedAt),ue(null),M(!1),Re("")}catch(d){te(Ee(d))}finally{C(null)}}},[Je,N,A,Ee,t]),lh=(0,$.useCallback)(async()=>{if(N===null&&!(A&&!window.confirm(t("toolbar.duplicateConfirm")))){C("load"),te(null);try{let d=await Fe("duplicate",{id:l},6e4);Je(d.workflow),s(d.apps),c(d.id),X(d.savedAt),ue(null),M(!1),Re("")}catch(d){te(Ee(d))}finally{C(null)}}},[Je,N,l,A,Ee,t]),ch=(0,$.useCallback)(async()=>{if(N===null&&window.confirm(t("toolbar.deleteConfirm"))){C("load"),te(null);try{let d=await Fe("delete",{id:l},6e4);Je(d.workflow),s(d.apps),c(d.activeId),X(d.savedAt),ue(d.warning??null),M(!1),Re("")}catch(d){te(Ee(d))}finally{C(null)}}},[Je,N,l,Ee,t]),uh=(0,$.useCallback)(async d=>{let x=d.target.files?.[0];if(d.target.value="",!(!x||N!==null)&&!(A&&!window.confirm(t("toolbar.importConfirm")))){C("load"),te(null);try{let S=await x.text(),T;try{T=Ga(S)}catch(O){throw new Error(`DSL \u6587\u4EF6\u4E0D\u662F\u5408\u6CD5 YAML/JSON\uFF1A${O instanceof Error?O.message:String(O)}`)}let V=await Fe("import-dsl",{dsl:T},6e4);Je(V.workflow),s(O=>O.map(ee=>ee.id===l?{...ee,name:V.workflow.app.name}:ee)),ue(V.warnings&&V.warnings.length>0?V.warnings.join("\uFF1B"):null),M(!0),Re(t("toolbar.imported"))}catch(S){te(Ee(S)),Re("")}finally{C(null)}}},[Je,N,l,A,Ee,t]),dh=(0,$.useCallback)(async()=>{if(N===null){C("save"),te(null);try{let d=await Fe("export-dsl",{workflow:er(),saveToFile:!0},6e4);ue(d.warnings&&d.warnings.length>0?d.warnings.join("\uFF1B"):null),Re(d.path?`${t("toolbar.exported")} \u2192 ${d.path}`:t("toolbar.exported"))}catch(d){te(Ee(d)),Re("")}finally{C(null)}}},[N,Ee,t,er]);(0,$.useEffect)(()=>{if(!v)return;let d=ea(r,u,f,g),x=Bt.current;if(!(x.current&&Dr(d)===Dr(x.current)))return rt.current!==null&&window.clearTimeout(rt.current),rt.current=window.setTimeout(()=>{rt.current=null;let S=ea(r,u,f,g),T=Bt.current;if(!T.current){T.current=S,On(V=>V+1);return}Dr(S)!==Dr(T.current)&&(T.past=[...T.past.slice(-49),T.current],T.future=[],T.current=S,On(V=>V+1))},350),()=>{rt.current!==null&&(window.clearTimeout(rt.current),rt.current=null)}},[g,r,u,f,v]);let pi=(0,$.useCallback)(()=>{rt.current!==null&&(window.clearTimeout(rt.current),rt.current=null);let d=ea(r,u,f,g),x=Bt.current;if(!x.current){x.current=d;return}Dr(d)!==Dr(x.current)&&(x.past=[...x.past.slice(-49),x.current],x.future=[],x.current=d)},[g,r,u,f]),mi=(0,$.useCallback)(d=>{o(d.name),p(d.nodes.map(x=>({id:x.id,type:x.type,position:{x:x.position.x,y:x.position.y},data:JSON.parse(JSON.stringify(x.data??{}))}))),h(d.edges.map(x=>{let S=Qs(x.sourceHandle);return{...x,...S?{style:S}:{}}})),w(JSON.parse(JSON.stringify(d.environmentVariables??[]))),E(null),M(!0),te(null)},[h,p]),ha=(0,$.useCallback)(()=>{if(N!==null)return;pi();let d=Bt.current;if(d.past.length===0)return;let x=d.past[d.past.length-1];d.past=d.past.slice(0,-1),d.current&&(d.future=[d.current,...d.future].slice(0,50)),d.current=x,mi(x),On(S=>S+1)},[mi,N,pi]),ga=(0,$.useCallback)(()=>{if(N!==null)return;pi();let d=Bt.current;if(d.future.length===0)return;let x=d.future[0];d.future=d.future.slice(1),d.current&&(d.past=[...d.past.slice(-49),d.current]),d.current=x,mi(x),On(S=>S+1)},[mi,N,pi]);(0,$.useEffect)(()=>{let d=x=>{if(!v||N!==null)return;let S=x.target,T=S?.tagName?.toLowerCase();if(T==="input"||T==="textarea"||T==="select"||S?.isContentEditable===!0||!(x.ctrlKey||x.metaKey))return;let V=x.key.toLowerCase();V==="z"&&!x.shiftKey?(x.preventDefault(),ha()):(V==="z"&&x.shiftKey||V==="y")&&(x.preventDefault(),ga())};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[N,v,ga,ha]);let Dc=R?`${t("toolbar.saved")} ${(()=>{try{return new Date(R).toLocaleTimeString()}catch{return""}})()}`:"",fh=[{key:"basic",title:t("palette.section.basic"),items:[{kind:"start",label:t("palette.start"),desc:t("palette.startDesc"),glyph:"\u25B6"},{kind:"end",label:t("palette.end"),desc:t("palette.endDesc"),glyph:"\u25A0"},{kind:"answer",label:t("palette.answer"),desc:t("palette.answerDesc"),glyph:"ANS"}]},{key:"model",title:t("palette.section.model"),items:[{kind:"llm",label:t("palette.llm"),desc:t("palette.llmDesc"),glyph:"AI"},{kind:"agent",label:t("palette.agent"),desc:t("palette.agentDesc"),glyph:"AG"},{kind:"tool",label:t("palette.tool"),desc:t("palette.toolDesc"),glyph:"TOOL"},{kind:"question-classifier",label:t("palette.questionClassifier"),desc:t("palette.questionClassifierDesc"),glyph:"QC"}]},{key:"logic",title:t("palette.section.logic"),items:[{kind:"template-transform",label:t("palette.template"),desc:t("palette.templateDesc"),glyph:"{ }"},{kind:"if-else",label:t("palette.ifElse"),desc:t("palette.ifElseDesc"),glyph:"IF"},{kind:"variable-assigner",label:t("palette.assigner"),desc:t("palette.assignerDesc"),glyph:"VAR"},{kind:"variable-aggregator",label:t("palette.aggregator"),desc:t("palette.aggregatorDesc"),glyph:"AGG"},{kind:"document-extractor",label:t("palette.documentExtractor"),desc:t("palette.documentExtractorDesc"),glyph:"DOC"},{kind:"list-operator",label:t("palette.listOperator"),desc:t("palette.listOperatorDesc"),glyph:"LIST"},{kind:"parameter-extractor",label:t("palette.parameterExtractor"),desc:t("palette.parameterExtractorDesc"),glyph:"PE"}]},{key:"knowledge",title:t("palette.section.knowledge"),items:[{kind:"knowledge-retrieval",label:t("palette.knowledge"),desc:t("palette.knowledgeDesc"),glyph:"KB"}]},{key:"code",title:t("palette.section.code"),items:[{kind:"code",label:t("palette.code"),desc:t("palette.codeDesc"),glyph:"</>"},{kind:"http",label:t("palette.http"),desc:t("palette.httpDesc"),glyph:"HTTP"}]}];return(0,a.jsxs)("div",{className:"workflow-canvas",children:[(0,a.jsxs)("header",{className:"wfc-toolbar",children:[(0,a.jsxs)("div",{className:"wfc-brand",children:[(0,a.jsx)("span",{className:"wfc-brand-mark","aria-hidden":"true",children:"W"}),(0,a.jsx)("span",{children:t("brand")}),(0,a.jsx)("span",{className:"wfc-brand-sub",children:t("brandSub")})]}),(0,a.jsxs)("select",{className:"wfc-app-select",value:l,onChange:sh,disabled:N!==null||i.length===0,"aria-label":t("toolbar.apps"),title:t("toolbar.apps"),children:[i.length===0&&(0,a.jsx)("option",{value:l,children:t("toolbar.loading")}),i.map(d=>(0,a.jsx)("option",{value:d.id,children:d.name},d.id))]}),(0,a.jsx)("input",{className:"wfc-name",value:r,onChange:d=>{o(d.target.value),Me()},placeholder:t("toolbar.untitled"),"aria-label":t("toolbar.untitled"),spellCheck:!1}),(0,a.jsx)("span",{className:"wfc-toolbar-spacer"}),(0,a.jsx)("span",{className:"wfc-status",title:Dc||void 0,children:N==="load"?t("toolbar.loading"):A?t("toolbar.dirty"):Dc||t("toolbar.default")}),(0,a.jsx)("input",{ref:ii,type:"file",accept:".yml,.yaml,.json",style:{display:"none"},onChange:uh}),(0,a.jsxs)("div",{className:"wfc-history",children:[(0,a.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:ha,disabled:N!==null||!v||Bt.current.past.length===0,title:`${t("toolbar.undo")} (Ctrl+Z)`,"aria-label":t("toolbar.undo"),children:(0,a.jsx)("span",{"aria-hidden":"true",children:"\u21B6"})}),(0,a.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:ga,disabled:N!==null||!v||Bt.current.future.length===0,title:`${t("toolbar.redo")} (Ctrl+Shift+Z / Ctrl+Y)`,"aria-label":t("toolbar.redo"),children:(0,a.jsx)("span",{"aria-hidden":"true",children:"\u21B7"})})]}),(0,a.jsxs)("div",{className:"wfc-toolbar-actions",children:[(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>ii.current?.click(),disabled:N!==null||!v,children:t("toolbar.import")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:dh,disabled:N!==null||!v,children:t("toolbar.export")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:ah,disabled:N!==null||!v,children:t("toolbar.new")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:lh,disabled:N!==null||!v,children:t("toolbar.duplicate")}),(0,a.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:ch,disabled:N!==null||!v,children:t("toolbar.delete")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:qm,disabled:N!==null,children:t("toolbar.reload")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:Km,disabled:N!==null||!v,children:t("toolbar.save")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:Xm,disabled:N!==null||!v,children:t("toolbar.monitor")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:Oc,disabled:N!==null||!v,children:t("toolbar.knowledge")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:ua,disabled:N!==null||!v,title:t("toolbar.modelVarsTitle"),children:t("toolbar.modelVars")}),N==="run"?(0,a.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Mc,children:t("toolbar.stop")}):(0,a.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:Um,disabled:N!==null||!v,children:t("toolbar.run")})]})]}),we&&(0,a.jsx)("div",{className:"wfc-banner is-warning",role:"status",children:we}),(0,a.jsxs)("div",{className:"wfc-main",children:[(0,a.jsxs)("aside",{className:"wfc-palette","aria-label":t("palette.title"),children:[(0,a.jsx)("div",{className:"wfc-section-title",children:t("palette.title")}),fh.map(d=>(0,a.jsxs)($.default.Fragment,{children:[(0,a.jsx)("div",{className:"wfc-section-title wfc-palette-section-title",children:d.title}),d.items.map(x=>(0,a.jsxs)("div",{className:`wfc-palette-item wfc-palette-${x.kind}`,draggable:!0,role:"button",tabIndex:0,onDragStart:S=>{S.dataTransfer.setData(fm,x.kind),S.dataTransfer.effectAllowed="move"},onClick:()=>ai(x.kind),onKeyDown:S=>{(S.key==="Enter"||S.key===" ")&&(S.preventDefault(),ai(x.kind))},title:`${x.desc} \xB7 ${t("palette.clickHint")}`,children:[(0,a.jsx)("span",{className:"wfc-palette-glyph","aria-hidden":"true",children:x.glyph}),(0,a.jsxs)("span",{className:"wfc-palette-text",children:[(0,a.jsx)("strong",{children:x.label}),(0,a.jsx)("small",{children:x.desc})]})]},x.kind))]},d.key)),(0,a.jsx)("p",{className:"wfc-palette-hint",children:t("palette.hint")})]}),(0,a.jsx)("div",{className:"wfc-canvas",onDragOver:Wr,onDrop:ca,"data-testid":"workflow-canvas-canvas",children:(0,a.jsx)(ym.Provider,{value:Qt,children:(0,a.jsxs)(zp,{nodes:u,edges:f,nodeTypes:xm,onNodesChange:aa,onEdgesChange:si,onConnect:la,onNodeClick:(d,x)=>E(x.id),onPaneClick:()=>E(null),onNodesDelete:d=>{b&&d.some(x=>x.id===b)&&E(null)},fitView:!0,fitViewOptions:{padding:.25},minZoom:.2,maxZoom:1.8,deleteKeyCode:["Backspace","Delete"],defaultEdgeOptions:{type:"default"},colorMode:"system",children:[(0,a.jsx)(qp,{color:"var(--dsw-alias-border-l2)",gap:18,size:1}),(0,a.jsx)(Yp,{showInteractive:!1})]})})}),(0,a.jsxs)("aside",{className:"wfc-inspector","aria-label":t("inspector.title"),children:[(0,a.jsx)("div",{className:"wfc-section-title",children:t("inspector.title")}),Xe&&I?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{className:"wfc-inspector-head",children:[(0,a.jsx)("span",{className:`wfc-kind-pill wfc-kind-${I.kind}`,children:I.kind.toUpperCase()}),(0,a.jsxs)("span",{className:"wfc-inspector-head-actions",children:[(0,a.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:Ym,disabled:N!==null||!v,title:t("inspector.runToHint"),children:["\u25B6 ",t("inspector.runTo")]}),(0,a.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:Gm,disabled:N!==null||!v,title:t("inspector.runSingleHint"),children:["\u25B6 ",t("inspector.runSingle")]}),(0,a.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:jm,children:t("inspector.delete")})]})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.titleField")}),(0,a.jsx)("input",{value:I.title,onChange:d=>oe({title:d.target.value}),maxLength:200})]}),(0,a.jsxs)("div",{className:"wfc-node-id",children:[t("inspector.nodeId"),": ",(0,a.jsx)("code",{children:Xe.id})]}),I.kind==="start"&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.input")}),(0,a.jsx)("textarea",{value:I.input??"",onChange:d=>oe({input:d.target.value}),rows:5,placeholder:t("run.defaultInput")})]}),I.kind==="llm"&&(0,a.jsxs)(a.Fragment,{children:[$m(),Mm(),pa(),fa(),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.temperature")}),(0,a.jsx)("input",{type:"number",min:0,max:2,step:.1,value:I.temperature??"",onChange:d=>oe({temperature:d.target.value===""?void 0:Number(d.target.value)}),disabled:qe?.value.completionParams!==void 0,placeholder:"\u2014"})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,a.jsx)("input",{value:I.reasoningEffort??"",onChange:d=>oe({reasoningEffort:d.target.value===""?void 0:d.target.value}),disabled:qe?.value.completionParams!==void 0,placeholder:"off / low / high / max",spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.maxTokens")}),(0,a.jsx)("input",{type:"number",min:1,step:1,value:I.maxTokens??"",onChange:d=>{let x=d.target.value;if(x===""){oe({maxTokens:void 0});return}let S=Number(x);oe({maxTokens:Number.isFinite(S)?S:void 0})},disabled:qe?.value.completionParams!==void 0,placeholder:"\u2014"})]}),qe?.value.completionParams!==void 0&&(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableParamsOverrideHint")}),(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:I.separateReasoning===!0,onChange:d=>oe({separateReasoning:d.target.checked?!0:void 0})}),(0,a.jsx)("span",{children:t("inspector.separateReasoning")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.separateReasoningHint")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.llmParamsHint")}),Vm(),(0,a.jsxs)("div",{className:"wfc-model-note",children:[(0,a.jsx)("span",{children:t("inspector.model")}),(0,a.jsx)("strong",{children:qe?`${qe.value.provider} / ${qe.value.model}`:I.provider&&I.model?`${I.provider} / ${I.model}`:F?`${F.provider} / ${F.model}${F.reasoningEffort?` \xB7 ${F.reasoningEffort}`:""}`:t("inspector.modelNone")}),!qe&&!I.provider&&F&&(0,a.jsx)("small",{children:t("inspector.modelDefault")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),I.kind==="question-classifier"&&Om(),I.kind==="parameter-extractor"&&Im(),I.kind==="variable-aggregator"&&Dm(),I.kind==="document-extractor"&&Pm(),I.kind==="list-operator"&&Lm(),I.kind==="template-transform"&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.template")}),(0,a.jsx)("textarea",{value:I.template??"",onChange:d=>oe({template:d.target.value}),rows:8,placeholder:"{{input}}"}),(0,a.jsx)("small",{children:t("inspector.templateHint")})]}),I.kind==="if-else"&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.ifElseHint")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.logic")}),(0,a.jsxs)("select",{value:I.logic??"and",onChange:d=>oe({logic:d.target.value==="or"?"or":"and"}),children:[(0,a.jsx)("option",{value:"and",children:t("inspector.logicAnd")}),(0,a.jsx)("option",{value:"or",children:t("inspector.logicOr")})]})]}),(I.conditions??[]).map((d,x)=>(0,a.jsxs)("div",{className:"wfc-condition",children:[(0,a.jsxs)("div",{className:"wfc-condition-head",children:[(0,a.jsxs)("span",{children:[t("inspector.condition")," ",x+1]}),(0,a.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>Jr(S=>S.filter((T,V)=>V!==x)),children:t("inspector.remove")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.conditionLeft")}),(0,a.jsx)("input",{value:d.left,onChange:S=>Jr(T=>T.map((V,O)=>O===x?{...V,left:S.target.value}:V)),placeholder:"{{input}}"})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.conditionOperator")}),(0,a.jsx)("select",{value:d.operator,onChange:S=>Jr(T=>T.map((V,O)=>O===x?{...V,operator:S.target.value}:V)),children:Zp.map(S=>(0,a.jsx)("option",{value:S,children:t(`operator.${S}`)},S))})]}),d.operator!=="isEmpty"&&d.operator!=="isNotEmpty"&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.conditionRight")}),(0,a.jsx)("input",{value:d.right,onChange:S=>Jr(T=>T.map((V,O)=>O===x?{...V,right:S.target.value}:V)),placeholder:"value"})]})]},x)),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Jr(d=>[...d,{left:"{{input}}",operator:"contains",right:""}]),children:t("inspector.addCondition")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),I.kind==="variable-assigner"&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.assignerHint")}),(I.assignments??[]).map((d,x)=>(0,a.jsxs)("div",{className:"wfc-condition",children:[(0,a.jsxs)("div",{className:"wfc-condition-head",children:[(0,a.jsxs)("span",{children:[t("inspector.assignments")," ",x+1]}),(0,a.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>ci(S=>S.filter((T,V)=>V!==x)),children:t("inspector.remove")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.assignmentName")}),(0,a.jsx)("input",{value:d.name,onChange:S=>ci(T=>T.map((V,O)=>O===x?{...V,name:S.target.value}:V)),spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.assignmentValue")}),(0,a.jsx)("input",{value:d.value,onChange:S=>ci(T=>T.map((V,O)=>O===x?{...V,value:S.target.value}:V)),placeholder:"{{input}}"})]})]},x)),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>ci(d=>[...d,{name:`var${d.length+1}`,value:"{{input}}"}]),children:t("inspector.addAssignment")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),(I.kind==="agent"||I.kind==="tool")&&(0,a.jsxs)(a.Fragment,{children:[I.kind==="tool"&&(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.toolBridgeHint")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.agentTask")}),(0,a.jsx)("textarea",{value:I.prompt??"",onChange:d=>oe({prompt:d.target.value}),rows:6,placeholder:"{{input}}"}),(0,a.jsx)("small",{children:t("inspector.agentTaskHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.systemPrompt")}),(0,a.jsx)("textarea",{value:I.systemPrompt??"",onChange:d=>oe({systemPrompt:d.target.value}),rows:4,placeholder:"You are a helpful coding agent."})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.agentPreset")}),(0,a.jsx)("input",{value:I.presetId??"",onChange:d=>oe({presetId:d.target.value}),placeholder:"standard",spellCheck:!1}),(0,a.jsx)("small",{children:t("inspector.agentPresetHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.agentCwd")}),(0,a.jsx)("input",{value:I.cwd??"",onChange:d=>oe({cwd:d.target.value}),placeholder:"F:\\\\path\\\\to\\\\repo",spellCheck:!1}),(0,a.jsx)("small",{children:t("inspector.agentCwdHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.agentTimeout")}),(0,a.jsx)("input",{type:"number",min:1e3,max:6e5,step:1e3,value:I.timeoutMs??18e4,onChange:d=>oe({timeoutMs:Number(d.target.value)||void 0})})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.agentMaxSteps")}),(0,a.jsx)("input",{type:"number",min:1,max:1e3,step:1,value:I.maxSteps??"",onChange:d=>oe({maxSteps:d.target.value===""?void 0:Number(d.target.value)}),placeholder:"\u2014"})]}),Nc(),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,a.jsx)("input",{value:I.reasoningEffort??"",onChange:d=>oe({reasoningEffort:d.target.value===""?void 0:d.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,a.jsxs)("div",{className:"wfc-model-note",children:[(0,a.jsx)("span",{children:t("inspector.model")}),(0,a.jsx)("strong",{children:I.provider&&I.model?`${I.provider} / ${I.model}`:F?`${F.provider} / ${F.model}${F.reasoningEffort?` \xB7 ${F.reasoningEffort}`:""}`:t("inspector.modelNone")}),(0,a.jsx)("small",{children:t(I.kind==="tool"?"inspector.toolModelNote":"inspector.agentModelNote")})]}),I.kind==="tool"&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.toolHints")}),(0,a.jsx)(gm,{value:I.allowedTools??[],onChange:d=>oe({allowedTools:d}),ariaLabel:t("inspector.toolHints"),placeholder:"pwsh, read"}),(0,a.jsx)("small",{children:t("inspector.toolHintsHint")})]}),D.length>0?(0,a.jsxs)("div",{className:"wfc-tool-catalog",children:[(0,a.jsx)("span",{children:t("inspector.toolCatalog")}),(0,a.jsx)("div",{className:"wfc-tool-chips",children:D.slice(0,24).map(d=>{let x=(I.allowedTools??[]).includes(d.name);return(0,a.jsxs)("button",{type:"button",className:`wfc-tool-chip${x?" is-active":""}`,"aria-pressed":x,title:d.description||d.name,onClick:()=>{let S=I.allowedTools??[];oe({allowedTools:x?S.filter(T=>T!==d.name):[...S,d.name].slice(0,50)})},children:[x?"\u2713 ":"+ ",d.name]},d.name)})}),D.length>24&&(0,a.jsxs)("small",{children:["+",D.length-24]}),(0,a.jsx)("small",{children:t("inspector.toolCatalogHint")})]}):(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.toolCatalogEmpty")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t(I.kind==="tool"?"inspector.toolHint":"inspector.agentHint")}),I.kind==="tool"&&(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.toolOutputHint")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),I.kind==="code"&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.language")}),(0,a.jsxs)("select",{value:I.language??"python",onChange:d=>oe({language:d.target.value==="javascript"?"javascript":"python"}),children:[(0,a.jsx)("option",{value:"python",children:"Python"}),(0,a.jsx)("option",{value:"javascript",children:"JavaScript"})]})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.code")}),(0,a.jsx)("textarea",{className:"wfc-code-input",value:I.code??"",onChange:d=>oe({code:d.target.value}),rows:14,spellCheck:!1,placeholder:`def main(inputs):
    return {"text": inputs.get("input", "")}`})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.codeHint")})]}),I.kind==="http"&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.method")}),(0,a.jsx)("select",{value:I.method??"GET",onChange:d=>oe({method:d.target.value}),children:am.map(d=>(0,a.jsx)("option",{value:d,children:d},d))})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.url")}),(0,a.jsx)("input",{value:I.url??"",onChange:d=>oe({url:d.target.value}),placeholder:"https://example.com/api",spellCheck:!1})]}),(I.headers??[]).map((d,x)=>(0,a.jsxs)("div",{className:"wfc-condition",children:[(0,a.jsxs)("div",{className:"wfc-condition-head",children:[(0,a.jsxs)("span",{children:[t("inspector.headers")," ",x+1]}),(0,a.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>ui(S=>S.filter((T,V)=>V!==x)),children:t("inspector.remove")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.headerName")}),(0,a.jsx)("input",{value:d.name,onChange:S=>ui(T=>T.map((V,O)=>O===x?{...V,name:S.target.value}:V)),placeholder:"Authorization",spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.headerValue")}),(0,a.jsx)("input",{value:d.value,onChange:S=>ui(T=>T.map((V,O)=>O===x?{...V,value:S.target.value}:V)),placeholder:"Bearer {{#vars.token#}}",spellCheck:!1})]})]},x)),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>ui(d=>[...d,{name:"",value:""}]),children:t("inspector.addHeader")}),(I.method??"GET")!=="GET"&&(I.method??"GET")!=="HEAD"&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.body")}),(0,a.jsx)("textarea",{value:I.body??"",onChange:d=>oe({body:d.target.value}),rows:5,placeholder:'{"key": "{{input}}"}',spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.timeout")}),(0,a.jsx)("input",{type:"number",min:1e3,max:12e4,step:1e3,value:I.timeoutMs??3e4,onChange:d=>oe({timeoutMs:Number(d.target.value)||void 0})})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.httpHint")})]}),li.length>0&&(0,a.jsxs)("details",{className:"wfc-vars",children:[(0,a.jsxs)("summary",{children:[t("inspector.vars")," (",li.length,")"]}),(0,a.jsx)("div",{className:"wfc-vars-list",children:li.map((d,x)=>(0,a.jsxs)("button",{className:"wfc-var-item",type:"button",onClick:()=>Nm(d.ref),title:t("inspector.copyVar"),children:[(0,a.jsx)("code",{children:d.ref}),(0,a.jsx)("span",{children:d.label})]},`${d.ref}-${x}`))})]}),I.kind==="knowledge-retrieval"&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.knowledgeBase")}),(0,a.jsxs)("select",{value:I.knowledgeBaseId??"",onChange:d=>oe({knowledgeBaseId:d.target.value===""?void 0:d.target.value}),children:[(0,a.jsx)("option",{value:"",children:t("inspector.knowledgeNone")}),I.knowledgeBaseId&&!ei.some(d=>d.id===I.knowledgeBaseId)&&(0,a.jsx)("option",{value:I.knowledgeBaseId,children:I.knowledgeBaseId}),ei.map(d=>(0,a.jsxs)("option",{value:d.id,children:[d.name," (",d.documentCount," docs \xB7 ",d.chunkCount," ",t("kb.chunks"),")"]},d.id))]}),(0,a.jsx)("small",{children:t("inspector.knowledgeBaseHint")})]}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:Oc,children:t("inspector.knowledgeManage")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.knowledgeQuery")}),(0,a.jsx)("textarea",{value:I.query??"",onChange:d=>oe({query:d.target.value}),rows:4,placeholder:"{{input}}"}),(0,a.jsx)("small",{children:t("inspector.knowledgeQueryHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.knowledgeTopK")}),(0,a.jsx)("input",{type:"number",min:1,max:10,step:1,value:I.topK??3,onChange:d=>oe({topK:d.target.value===""?void 0:Number(d.target.value)})})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.knowledgeThreshold")}),(0,a.jsx)("input",{type:"number",min:0,step:.1,value:I.scoreThreshold??0,onChange:d=>oe({scoreThreshold:d.target.value===""?void 0:Number(d.target.value)}),placeholder:"0"})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.knowledgeHint")})]}),I.kind==="answer"&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.answer")}),(0,a.jsx)("textarea",{value:I.answer??"",onChange:d=>oe({answer:d.target.value}),rows:6,placeholder:"{{input}}"}),(0,a.jsx)("small",{children:t("inspector.answerHint")})]}),I.kind==="end"&&Am(),Bm()]}):(0,a.jsx)("p",{className:"wfc-inspector-empty",children:t("inspector.empty")})]})]}),(0,a.jsxs)("footer",{className:"wfc-run",children:[(0,a.jsxs)("div",{className:"wfc-run-head",children:[(0,a.jsx)("span",{children:t(Se?"run.historyTitle":"run.title")}),(0,a.jsxs)("span",{className:"wfc-run-head-actions",children:[Gr&&!Se&&(0,a.jsx)("span",{className:"wfc-run-status",children:Gr}),N==="run"&&!Se&&(0,a.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Mc,children:t("run.stop")}),be.length>0&&(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Se||di(),Pe(d=>!d)},disabled:N!==null,children:Se?t("run.backToResult"):`${t("run.history")} (${be.length})`}),Se&&be.length>0&&(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{ih()},disabled:ct,children:t("run.clearHistory")}),!Se&&de&&(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{ge(null),Re(""),nt(null),gt(null),He({})},children:t("run.clear")})]})]}),(0,a.jsxs)("div",{className:"wfc-run-scroll",children:[Y&&!Se&&(0,a.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:Y}),Se?be.length>0?(0,a.jsx)("div",{className:"wfc-history-list",children:be.map(d=>(0,a.jsxs)("button",{type:"button",className:`wfc-history-item${ht===d.id?" is-active":""}`,onClick:()=>oh(d),title:bm(d),children:[(0,a.jsx)("span",{className:`wfc-history-status is-${d.status}`,children:d.status==="success"?t("run.historySuccess"):t("run.historyFailed")}),(0,a.jsx)("span",{className:"wfc-history-time",children:Xs(d.startedAt)}),(0,a.jsxs)("span",{className:"wfc-history-ms",children:[d.ms," ms",d.source==="stream"?` \xB7 ${t("run.historyStream")}`:""]}),(0,a.jsx)("span",{className:"wfc-history-preview",children:bm(d)||t("run.empty")})]},d.id))}):(0,a.jsx)("div",{className:"wfc-run-empty",children:t("run.historyEmpty")}):de?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("div",{className:"wfc-run-output-label",children:kt?`${t(kt.kind==="single"?"run.singleOutput":"run.previewOutput")} \xB7 ${kt.title}`:t("run.output")}),kt&&(0,a.jsx)("div",{className:"wfc-preview-note",children:t(kt.kind==="single"?"run.singleHint":"run.previewHint")}),(0,a.jsx)("div",{className:"wfc-run-output",children:de.output||t("run.empty")}),de.outputs&&Object.keys(de.outputs).length>0&&(0,a.jsxs)("div",{className:"wfc-run-outputs",children:[(0,a.jsx)("div",{className:"wfc-run-output-label",children:t("run.outputs")}),(0,a.jsx)("pre",{children:JSON.stringify(de.outputs,null,2)})]}),(()=>{let d=Array.from(new Set(de.steps.map(x=>x.fields?.citations?.trim()??"").filter(x=>x!=="")));return d.length>0?(0,a.jsxs)("div",{className:"wfc-run-citations",children:[(0,a.jsx)("span",{children:t("run.citations")}),(0,a.jsx)("div",{children:d.join(" \xB7 ")})]}):null})(),(0,a.jsx)("div",{className:"wfc-steps",children:de.steps.map((d,x)=>(0,a.jsxs)("details",{className:"wfc-step",children:[(0,a.jsxs)("summary",{children:[(0,a.jsx)("span",{className:`wfc-step-dot wfc-step-${d.nodeType}`}),(0,a.jsx)("span",{children:d.title}),(0,a.jsxs)("span",{className:"wfc-step-meta",children:[d.branch&&(0,a.jsx)("span",{className:`wfc-branch-chip is-${d.branch}`,children:d.branch==="true"?t("run.branchTrue"):t("run.branchFalse")}),d.route&&(0,a.jsx)("span",{className:"wfc-branch-chip is-route",title:t("run.classBranch"),children:d.route}),d.nodeType==="parameter-extractor"&&d.fields?.__is_success==="0"&&(0,a.jsx)("span",{className:"wfc-branch-chip is-fallback-fail",title:d.fields.__reason??"",children:t("run.extractFailed")}),d.fallback==="default-value"&&(0,a.jsx)("span",{className:"wfc-branch-chip is-fallback-default",children:t("run.fallbackDefault")}),d.fallback==="fail-branch"&&(0,a.jsx)("span",{className:"wfc-branch-chip is-fallback-fail",children:t("run.fallbackFailBranch")}),(d.retries??0)>0&&(0,a.jsxs)("span",{className:"wfc-branch-chip is-retry",children:[t("run.retries")," ",d.retries]}),d.provider&&d.model?`${d.provider}/${d.model} \xB7 `:"",d.ms," ms"]})]}),(0,a.jsxs)("div",{className:"wfc-step-body",children:[(0,a.jsxs)("div",{children:[(0,a.jsx)("span",{children:"input"}),(0,a.jsx)("pre",{children:d.input||"\u2014"})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)("span",{children:"output"}),(0,a.jsx)("pre",{children:d.output||"\u2014"})]}),d.fields?.citations&&(0,a.jsxs)("div",{children:[(0,a.jsx)("span",{children:t("run.citations")}),(0,a.jsx)("pre",{children:d.fields.citations})]}),d.fields&&Object.entries(d.fields).some(([S,T])=>S!=="citations"&&!(S==="reasoning_content"&&T===""))&&(0,a.jsxs)("div",{children:[(0,a.jsx)("span",{children:"fields"}),(0,a.jsx)("pre",{children:Object.entries(d.fields).filter(([S,T])=>S!=="citations"&&!(S==="reasoning_content"&&T==="")).map(([S,T])=>`${S}=${T}`).join(`
`)})]})]})]},`${d.nodeId}-${x}`))}),de.variables&&Object.keys(de.variables).length>0&&(0,a.jsxs)("div",{className:"wfc-usage",children:[t("run.variables"),": ",Object.entries(de.variables).map(([d,x])=>`${d}=${x}`).join(" \xB7 ")]}),de.usage&&(0,a.jsxs)("div",{className:"wfc-usage",children:["tokens: ",de.usage.inputTokens??0," in / ",de.usage.outputTokens??0," out"]})]}):se?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{className:"wfc-run-output-label",children:[t("run.live"),xc&&(0,a.jsxs)("span",{className:"wfc-run-live-node",children:[" \xB7 ",xc.title]})]}),Sc&&(0,a.jsxs)("div",{className:"wfc-run-reasoning","aria-live":"polite",children:[(0,a.jsx)("div",{className:"wfc-run-reasoning-label",children:t("run.reasoning")}),(0,a.jsx)("pre",{children:Sc})]}),(0,a.jsx)("div",{className:"wfc-run-output wfc-run-live","aria-live":"polite",children:kc?(0,a.jsxs)(a.Fragment,{children:[kc,(0,a.jsx)("span",{className:"wfc-caret","aria-hidden":"true"})]}):(0,a.jsx)("span",{className:"wfc-run-waiting",children:t("run.liveWaiting")})}),(0,a.jsx)("div",{className:"wfc-live-nodes",children:se.nodes.map(d=>{let x=se.retries?.[d.nodeId];return(0,a.jsxs)("div",{className:`wfc-live-node is-${d.status}`,title:d.status==="running"&&x?x.message:void 0,children:[(0,a.jsx)("span",{className:`wfc-step-dot wfc-step-${d.nodeType}`}),(0,a.jsx)("span",{children:d.title}),(0,a.jsx)("span",{className:"wfc-live-state",children:d.status==="running"?x?`${t("run.retrying")} ${x.attempt}/${x.maxRetries}`:t("run.nodeRunning"):d.status==="error"?t("run.nodeError"):t("run.nodeDone")})]},`${d.nodeId}-${d.index}`)})})]}):(0,a.jsx)("div",{className:"wfc-run-empty",children:Y?"":Gr||t("run.hint")})]})]}),Fm(),Rr&&(0,a.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:Ac,children:(0,a.jsxs)("div",{className:"wfc-monitor",role:"dialog","aria-modal":"true","aria-label":t("monitor.title"),onClick:d=>d.stopPropagation(),children:[(0,a.jsxs)("div",{className:"wfc-monitor-head",children:[(0,a.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,a.jsx)("strong",{children:t("monitor.title")}),(0,a.jsxs)("span",{children:[t("monitor.subtitle")," \xB7 ",t("monitor.retention")]})]}),(0,a.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{ma()},disabled:Ko,children:t("monitor.refresh")}),(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Ac,children:t("monitor.close")})]})]}),(0,a.jsxs)("div",{className:"wfc-monitor-scroll",children:[Uo&&(0,a.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:`${t("monitor.error")}\uFF1A${Uo}`}),Ko&&!Ve?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("monitor.loading")}):Ve?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{className:"wfc-monitor-cards",children:[(0,a.jsxs)("div",{className:"wfc-monitor-card",children:[(0,a.jsx)("span",{children:t("monitor.totalRuns")}),(0,a.jsx)("strong",{children:Ve.totals.runs}),(0,a.jsxs)("small",{children:[t("monitor.success")," ",Ve.totals.success," \xB7 ",t("monitor.failed")," ",Ve.totals.error," \xB7 ",t("monitor.cancelled")," ",Ve.totals.cancelled]})]}),(0,a.jsxs)("div",{className:"wfc-monitor-card",children:[(0,a.jsx)("span",{children:t("monitor.successRate")}),(0,a.jsx)("strong",{children:wm(Ve.totals.successRate)}),(0,a.jsxs)("small",{children:[Ve.totals.appsWithRuns," / ",Ve.totals.apps," ",t("monitor.appsWithRuns")]})]}),(0,a.jsxs)("div",{className:"wfc-monitor-card",children:[(0,a.jsx)("span",{children:t("monitor.avgDuration")}),(0,a.jsx)("strong",{children:Ve.totals.avgMs===null?"\u2014":Js(Ve.totals.avgMs)}),(0,a.jsxs)("small",{children:[t("monitor.totalDuration")," ",Js(Ve.totals.totalMs)]})]}),(0,a.jsxs)("div",{className:"wfc-monitor-card",children:[(0,a.jsx)("span",{children:t("monitor.totalTokens")}),(0,a.jsx)("strong",{children:Zs(Ve.totals.totalTokens)}),(0,a.jsxs)("small",{children:[t("monitor.inputTokens")," ",Zs(Ve.totals.inputTokens)," \xB7 ",t("monitor.outputTokens")," ",Zs(Ve.totals.outputTokens)]})]})]}),(0,a.jsxs)("div",{className:"wfc-monitor-section-title",children:[t("monitor.byWorkflow")," (",Ve.apps.length,")"]}),(0,a.jsxs)("div",{className:"wfc-monitor-apps",children:[(0,a.jsxs)("div",{className:"wfc-monitor-app-row is-head",children:[(0,a.jsx)("span",{children:t("monitor.appColumn")}),(0,a.jsx)("span",{children:t("monitor.runs")}),(0,a.jsx)("span",{children:t("monitor.rate")}),(0,a.jsx)("span",{children:t("monitor.avg")}),(0,a.jsx)("span",{children:t("monitor.tokens")}),(0,a.jsx)("span",{children:t("monitor.lastRun")})]}),Ve.apps.map(d=>(0,a.jsxs)("div",{className:"wfc-monitor-app-row",title:d.appId,children:[(0,a.jsx)("span",{className:"wfc-monitor-app-name",children:d.appName}),(0,a.jsx)("span",{children:d.runs}),(0,a.jsx)("span",{children:wm(d.successRate)}),(0,a.jsx)("span",{children:d.avgMs===null?"\u2014":Js(d.avgMs)}),(0,a.jsx)("span",{children:Zs(d.totalTokens)}),(0,a.jsx)("span",{children:d.lastRunAt?Xs(d.lastRunAt):"\u2014"})]},d.appId))]}),(0,a.jsxs)("div",{className:"wfc-monitor-section-title",children:[t("monitor.recentRuns")," (",Ve.recent.length,")"]}),Ve.recent.length===0?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("monitor.empty")}):(0,a.jsx)("div",{className:"wfc-monitor-recent",children:Ve.recent.map(d=>(0,a.jsxs)("div",{className:"wfc-monitor-recent-row",children:[(0,a.jsx)("span",{className:`wfc-history-status is-${d.status}`,children:d.status==="success"?t("monitor.success"):d.cancelled?t("monitor.cancelled"):t("monitor.failed")}),(0,a.jsx)("span",{className:"wfc-monitor-recent-app",children:d.appName}),(0,a.jsxs)("span",{className:"wfc-monitor-recent-time",children:[Xs(d.startedAt)," \xB7 ",Js(d.ms)]}),(0,a.jsx)("span",{className:"wfc-monitor-recent-preview",title:d.preview||void 0,children:d.preview||t("monitor.empty")})]},`${d.appId}-${d.id}`))})]}):(0,a.jsx)("div",{className:"wfc-run-empty",children:t("monitor.empty")})]})]})}),Hr&&(0,a.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:Ic,children:(0,a.jsxs)("div",{className:"wfc-kb",role:"dialog","aria-modal":"true","aria-label":t("kb.title"),onClick:d=>d.stopPropagation(),children:[(0,a.jsxs)("div",{className:"wfc-monitor-head",children:[(0,a.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,a.jsx)("strong",{children:t("kb.title")}),(0,a.jsx)("span",{children:t("kb.subtitle")})]}),(0,a.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{Et(Go??void 0)},disabled:Xo||Ke!==null,children:t("kb.refresh")}),(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Ic,children:t("kb.close")})]})]}),(0,a.jsxs)("div",{className:"wfc-kb-body",children:[Zo&&(0,a.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:Zo}),(0,a.jsxs)("div",{className:"wfc-kb-layout",children:[(0,a.jsxs)("aside",{className:"wfc-kb-side",children:[(0,a.jsxs)("div",{className:"wfc-kb-section-title",children:[t("kb.title")," (",Xn.length,")"]}),(0,a.jsxs)("div",{className:"wfc-kb-create",children:[(0,a.jsx)("input",{value:Br,onChange:d=>Qo(d.target.value),placeholder:t("kb.name"),"aria-label":t("kb.name")}),(0,a.jsx)("input",{value:Fr,onChange:d=>jr(d.target.value),placeholder:t("kb.description"),"aria-label":t("kb.description")}),(0,a.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{Zm()},disabled:Ke!==null,children:t("kb.create")})]}),(0,a.jsx)("div",{className:"wfc-kb-list",children:Xo&&Xn.length===0?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("kb.loading")}):Xn.length===0?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("kb.empty")}):Xn.map(d=>(0,a.jsxs)("button",{type:"button",className:`wfc-kb-item${d.id===Go?" is-active":""}`,onClick:()=>Jm(d.id),title:d.description||d.name,children:[(0,a.jsx)("span",{className:"wfc-kb-item-name",children:d.name}),(0,a.jsxs)("span",{className:"wfc-kb-item-meta",children:[d.documentCount," docs \xB7 ",d.chunkCount," ",t("kb.chunks")]})]},d.id))})]}),(0,a.jsx)("section",{className:"wfc-kb-main",children:oa&&!Ie?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("kb.loading")}):Ie?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{className:"wfc-kb-detail-head",children:[(0,a.jsxs)("div",{className:"wfc-kb-detail-titles",children:[(0,a.jsx)("strong",{children:Ie.name}),Ie.description&&(0,a.jsx)("span",{children:Ie.description}),(0,a.jsxs)("small",{children:[Ie.documentCount," docs \xB7 ",Ie.chunkCount," ",t("kb.chunks")]})]}),(0,a.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:()=>{Qm()},disabled:Ke!==null,children:t("kb.kbDelete")})]}),(0,a.jsxs)("div",{className:"wfc-kb-section-title",children:[t("kb.documents")," (",Ie.documents.length,")"]}),(0,a.jsx)("div",{className:"wfc-kb-docs",children:Ie.documents.length===0?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("kb.noDocs")}):Ie.documents.map(d=>(0,a.jsxs)("div",{className:"wfc-kb-doc",children:[(0,a.jsxs)("div",{className:"wfc-kb-doc-info",children:[(0,a.jsx)("strong",{children:d.title}),(0,a.jsxs)("small",{children:[d.chars," chars \xB7 ",d.chunks," ",t("kb.chunks")]})]}),(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{nh(d.id)},disabled:Ke!==null,children:t("kb.docDelete")})]},d.id))}),(0,a.jsx)("div",{className:"wfc-kb-section-title",children:t("kb.addDoc")}),(0,a.jsxs)("div",{className:"wfc-kb-form",children:[(0,a.jsxs)("div",{className:"wfc-kb-form-tools",children:[(0,a.jsx)("input",{ref:ri,type:"file",accept:".txt,.md,.markdown,.json,.csv,.log",style:{display:"none"},onChange:d=>{th(d)}}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>ri.current?.click(),disabled:Ke!==null,children:t("kb.pickFile")}),(0,a.jsx)("span",{children:t("kb.pickFileHint")})]}),(0,a.jsx)("input",{value:Zn,onChange:d=>Qn(d.target.value),placeholder:t("kb.docTitlePlaceholder"),"aria-label":t("kb.docTitle")}),(0,a.jsx)("textarea",{value:Kr,onChange:d=>qr(d.target.value),placeholder:t("kb.docTextPlaceholder"),"aria-label":t("kb.docText"),rows:5}),(0,a.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{eh()},disabled:Ke!==null,children:t("kb.docAdd")})]}),(0,a.jsx)("div",{className:"wfc-kb-section-title",children:t("kb.testTitle")}),(0,a.jsxs)("div",{className:"wfc-kb-query",children:[(0,a.jsx)("input",{value:Ur,onChange:d=>ia(d.target.value),placeholder:t("kb.queryPlaceholder"),"aria-label":t("kb.query")}),(0,a.jsxs)("label",{className:"wfc-kb-topk",children:[(0,a.jsx)("span",{children:t("kb.topK")}),(0,a.jsx)("input",{type:"number",min:1,max:10,value:Yr,onChange:d=>sa(Number(d.target.value)||3),"aria-label":t("kb.topK")})]}),(0,a.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{rh()},disabled:Ke!==null,children:t(Ke==="query"?"kb.searching":"kb.search")})]}),Nt&&(0,a.jsxs)("div",{className:"wfc-kb-results",ref:ni,children:[(0,a.jsxs)("div",{className:"wfc-kb-result-meta",children:[Nt.totalChunks," ",t("kb.totalChunks")," \xB7 Top ",Nt.topK," \xB7 ",Nt.tookMs," ms"]}),Nt.hits.length===0?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("kb.noHits")}):Nt.hits.map((d,x)=>(0,a.jsxs)("div",{className:"wfc-kb-hit",children:[(0,a.jsxs)("div",{className:"wfc-kb-hit-head",children:[(0,a.jsxs)("span",{className:"wfc-kb-hit-rank",children:["#",x+1]}),(0,a.jsx)("strong",{children:d.title}),(0,a.jsxs)("span",{className:"wfc-kb-hit-meta",children:["chunk ",d.chunkIndex+1," \xB7 ",t("kb.score")," ",d.score.toFixed(3)]})]}),(0,a.jsx)("div",{className:"wfc-kb-hit-text",children:d.text})]},`${d.documentId}-${d.chunkIndex}-${x}`))]})]}):(0,a.jsx)("div",{className:"wfc-run-empty",children:t("kb.selectHint")})})]})]})]})}),dt&&Xe&&I&&(0,a.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:Tc,children:(0,a.jsxs)("div",{className:"wfc-single",role:"dialog","aria-modal":"true","aria-label":t("single.title"),onClick:d=>d.stopPropagation(),children:[(0,a.jsxs)("div",{className:"wfc-monitor-head",children:[(0,a.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,a.jsxs)("strong",{children:[t("single.title")," \xB7 ",I.title]}),(0,a.jsx)("span",{children:t("single.desc")})]}),(0,a.jsx)("span",{className:"wfc-monitor-head-actions",children:(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Tc,children:t("single.cancel")})})]}),(0,a.jsxs)("div",{className:"wfc-single-body",children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("single.input")}),(0,a.jsx)("textarea",{value:St,onChange:d=>Wn(d.target.value),rows:5,placeholder:"{{input}}"})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("single.note")}),(0,a.jsx)("div",{className:"wfc-single-actions",children:(0,a.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:Wm,disabled:N!==null,children:t("single.run")})})]})]})})]})}function Sm(){return(0,a.jsxs)("svg",{viewBox:"0 0 20 20",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"1.4","aria-hidden":"true",children:[(0,a.jsx)("rect",{x:"2.2",y:"7.2",width:"5.6",height:"5.6",rx:"1.6"}),(0,a.jsx)("rect",{x:"12.2",y:"2.6",width:"5.6",height:"5.6",rx:"1.6"}),(0,a.jsx)("rect",{x:"12.2",y:"11.8",width:"5.6",height:"5.6",rx:"1.6"}),(0,a.jsx)("path",{d:"M7.8 10h1.6c1.1 0 1.6-.5 1.6-1.6V5.4h1.2M9.4 10h1.6c1.1 0 1.6.5 1.6 1.6v2.9h-0.4",strokeLinecap:"round",strokeLinejoin:"round"})]})}var bk=["slots","locale"];function yk(e){let n=e.locale;e.effect(()=>n.register(Bo,{zh:vc,en:rk}),"workflow-canvas: locale dictionaries"),e.effect(()=>{let o=document.createElement("style");return o.dataset.plugin="dsh-workflow-canvas",o.textContent=`${Wp}
${Xp}`,document.head.appendChild(o),()=>{o.remove()}},"workflow-canvas: styles");let t=n.bind(Bo),r=()=>(0,a.jsx)(fc,{children:(0,a.jsx)(km,{locale:n})});e.slots.inject("main",()=>e.slots.register({name:"main",key:bc,locale:Bo},r)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:bc,order:20,locale:Bo,label:()=>t("panel")},Sm))}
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
