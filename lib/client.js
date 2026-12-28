var module = { exports: {} }; var exports = module.exports;Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
window.__ModuleLoader__.load({ id: "dsh-dify-studio", factory: (require) => {
"use strict";var Kf=Object.create;var oo=Object.defineProperty;var qf=Object.getOwnPropertyDescriptor;var Yf=Object.getOwnPropertyNames;var Wf=Object.getPrototypeOf,Uf=Object.prototype.hasOwnProperty;var jf=(e,t,n)=>t in e?oo(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var jo=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),Xf=(e,t)=>{for(var n in t)oo(e,n,{get:t[n],enumerable:!0})},qa=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Yf(t))!Uf.call(e,r)&&r!==n&&oo(e,r,{get:()=>t[r],enumerable:!(o=qf(t,r))||o.enumerable});return e};var Vi=(e,t,n)=>(n=e!=null?Kf(Wf(e)):{},qa(t||!e||!e.__esModule?oo(n,"default",{value:e,enumerable:!0}):n,e)),Gf=e=>qa(oo({},"__esModule",{value:!0}),e);var Fi=(e,t,n)=>jf(e,typeof t!="symbol"?t+"":t,n);var Iu=jo(Mu=>{"use strict";var Zn=require("react");function qy(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Yy=typeof Object.is=="function"?Object.is:qy,Wy=Zn.useState,Uy=Zn.useEffect,jy=Zn.useLayoutEffect,Xy=Zn.useDebugValue;function Gy(e,t){var n=t(),o=Wy({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return jy(function(){r.value=n,r.getSnapshot=t,Ma(r)&&i({inst:r})},[e,n,t]),Uy(function(){return Ma(r)&&i({inst:r}),e(function(){Ma(r)&&i({inst:r})})},[e]),Xy(n),n}function Ma(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Yy(e,n)}catch{return!0}}function Zy(e,t){return t()}var Jy=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?Zy:Gy;Mu.useSyncExternalStore=Zn.useSyncExternalStore!==void 0?Zn.useSyncExternalStore:Jy});var Ou=jo((S_,Tu)=>{"use strict";Tu.exports=Iu()});var Pu=jo(Du=>{"use strict";var yi=require("react"),Qy=Ou();function e0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var t0=typeof Object.is=="function"?Object.is:e0,n0=Qy.useSyncExternalStore,o0=yi.useRef,r0=yi.useEffect,i0=yi.useMemo,s0=yi.useDebugValue;Du.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=o0(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=i0(function(){function l(p){if(!c){if(c=!0,d=p,p=o(p),r!==void 0&&s.hasValue){var m=s.value;if(r(m,p))return f=m}return f=p}if(m=f,t0(d,p))return m;var h=o(p);return r!==void 0&&r(m,h)?(d=p,m):(d=p,f=h)}var c=!1,d,f,u=n===void 0?null:n;return[function(){return l(t())},u===null?void 0:function(){return l(u())}]},[t,n,o,r]);var a=n0(e,i[0],i[1]);return r0(function(){s.hasValue=!0,s.value=a},[a]),s0(a),a}});var Lu=jo((N_,$u)=>{"use strict";$u.exports=Pu()});var Lw={};Xf(Lw,{PANEL_ID:()=>Ra,StudioIcon:()=>gf,StudioNodeView:()=>wt,StudioPage:()=>mf,apply:()=>$w,inject:()=>Pw,nodeTypes:()=>hf});module.exports=Gf(Lw);var G=Vi(require("react"),1);var Xo=Symbol.for("yaml.alias"),Go=Symbol.for("yaml.document"),Xe=Symbol.for("yaml.map"),Ki=Symbol.for("yaml.pair"),Ve=Symbol.for("yaml.scalar"),kt=Symbol.for("yaml.seq"),$e=Symbol.for("yaml.node.type"),Ge=e=>!!e&&typeof e=="object"&&e[$e]===Xo,lt=e=>!!e&&typeof e=="object"&&e[$e]===Go,Ze=e=>!!e&&typeof e=="object"&&e[$e]===Xe,pe=e=>!!e&&typeof e=="object"&&e[$e]===Ki,ue=e=>!!e&&typeof e=="object"&&e[$e]===Ve,Je=e=>!!e&&typeof e=="object"&&e[$e]===kt;function ye(e){if(e&&typeof e=="object")switch(e[$e]){case Xe:case kt:return!0}return!1}function he(e){if(e&&typeof e=="object")switch(e[$e]){case Xo:case Xe:case Ve:case kt:return!0}return!1}var Zo=e=>(ue(e)||ye(e))&&!!e.anchor;var Re=Symbol("break visit"),Ya=Symbol("skip children"),ct=Symbol("remove node");function ut(e,t){let n=Wa(t);lt(e)?Sn(null,e.contents,n,Object.freeze([e]))===ct&&(e.contents=null):Sn(null,e,n,Object.freeze([]))}ut.BREAK=Re;ut.SKIP=Ya;ut.REMOVE=ct;function Sn(e,t,n,o){let r=Ua(e,t,n,o);if(he(r)||pe(r))return ja(e,o,r),Sn(e,r,n,o);if(typeof r!="symbol"){if(ye(t)){o=Object.freeze(o.concat(t));for(let i=0;i<t.items.length;++i){let s=Sn(i,t.items[i],n,o);if(typeof s=="number")i=s-1;else{if(s===Re)return Re;s===ct&&(t.items.splice(i,1),i-=1)}}}else if(pe(t)){o=Object.freeze(o.concat(t));let i=Sn("key",t.key,n,o);if(i===Re)return Re;i===ct&&(t.key=null);let s=Sn("value",t.value,n,o);if(s===Re)return Re;s===ct&&(t.value=null)}}return r}async function Jo(e,t){let n=Wa(t);lt(e)?await kn(null,e.contents,n,Object.freeze([e]))===ct&&(e.contents=null):await kn(null,e,n,Object.freeze([]))}Jo.BREAK=Re;Jo.SKIP=Ya;Jo.REMOVE=ct;async function kn(e,t,n,o){let r=await Ua(e,t,n,o);if(he(r)||pe(r))return ja(e,o,r),kn(e,r,n,o);if(typeof r!="symbol"){if(ye(t)){o=Object.freeze(o.concat(t));for(let i=0;i<t.items.length;++i){let s=await kn(i,t.items[i],n,o);if(typeof s=="number")i=s-1;else{if(s===Re)return Re;s===ct&&(t.items.splice(i,1),i-=1)}}}else if(pe(t)){o=Object.freeze(o.concat(t));let i=await kn("key",t.key,n,o);if(i===Re)return Re;i===ct&&(t.key=null);let s=await kn("value",t.value,n,o);if(s===Re)return Re;s===ct&&(t.value=null)}}return r}function Wa(e){return typeof e=="object"&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function Ua(e,t,n,o){if(typeof n=="function")return n(e,t,o);if(Ze(t))return n.Map?.(e,t,o);if(Je(t))return n.Seq?.(e,t,o);if(pe(t))return n.Pair?.(e,t,o);if(ue(t))return n.Scalar?.(e,t,o);if(Ge(t))return n.Alias?.(e,t,o)}function ja(e,t,n){let o=t[t.length-1];if(ye(o))o.items[e]=n;else if(pe(o))e==="key"?o.key=n:o.value=n;else if(lt(o))o.contents=n;else{let r=Ge(o)?"alias":"scalar";throw new Error(`Cannot replace node with ${r} parent`)}}var Zf={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},Jf=e=>e.replace(/[!,[\]{}]/g,t=>Zf[t]),dt=class e{constructor(t,n){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,t),this.tags=Object.assign({},e.defaultTags,n)}clone(){let t=new e(this.yaml,this.tags);return t.docStart=this.docStart,t}atDocument(){let t=new e(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},e.defaultTags);break}return t}add(t,n){this.atNextDocument&&(this.yaml={explicit:e.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},e.defaultTags),this.atNextDocument=!1);let o=t.trim().split(/[ \t]+/),r=o.shift();switch(r){case"%TAG":{if(o.length!==2&&(n(0,"%TAG directive should contain exactly two parts"),o.length<2))return!1;let[i,s]=o;return this.tags[i]=s,!0}case"%YAML":{if(this.yaml.explicit=!0,o.length!==1)return n(0,"%YAML directive should contain exactly one part"),!1;let[i]=o;if(i==="1.1"||i==="1.2")return this.yaml.version=i,!0;{let s=/^\d+\.\d+$/.test(i);return n(6,`Unsupported YAML version ${i}`,s),!1}}default:return n(0,`Unknown directive ${r}`,!0),!1}}tagName(t,n){if(t==="!")return"!";if(t[0]!=="!")return n(`Not a valid tag: ${t}`),null;if(t[1]==="<"){let s=t.slice(2,-1);return s==="!"||s==="!!"?(n(`Verbatim tags aren't resolved, so ${t} is invalid.`),null):(t[t.length-1]!==">"&&n("Verbatim tags must end with a >"),s)}let[,o,r]=t.match(/^(.*!)([^!]*)$/s);r||n(`The ${t} tag has no suffix`);let i=this.tags[o];if(i)try{return i+decodeURIComponent(r)}catch(s){return n(String(s)),null}return o==="!"?t:(n(`Could not resolve tag: ${t}`),null)}tagString(t){for(let[n,o]of Object.entries(this.tags))if(t.startsWith(o))return n+Jf(t.substring(o.length));return t[0]==="!"?t:`!<${t}>`}toString(t){let n=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],o=Object.entries(this.tags),r;if(t&&o.length>0&&he(t.contents)){let i={};ut(t.contents,(s,a)=>{he(a)&&a.tag&&(i[a.tag]=!0)}),r=Object.keys(i)}else r=[];for(let[i,s]of o)i==="!!"&&s==="tag:yaml.org,2002:"||(!t||r.some(a=>a.startsWith(s)))&&n.push(`%TAG ${i} ${s}`);return n.join(`
`)}};dt.defaultYaml={explicit:!1,version:"1.2"};dt.defaultTags={"!!":"tag:yaml.org,2002:"};function Qo(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let n=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw new Error(n)}return!0}function qi(e){let t=new Set;return ut(e,{Value(n,o){o.anchor&&t.add(o.anchor)}}),t}function Yi(e,t){for(let n=1;;++n){let o=`${e}${n}`;if(!t.has(o))return o}}function Xa(e,t){let n=[],o=new Map,r=null;return{onAnchor:i=>{n.push(i),r??(r=qi(e));let s=Yi(t,r);return r.add(s),s},setAnchors:()=>{for(let i of n){let s=o.get(i);if(typeof s=="object"&&s.anchor&&(ue(s.node)||ye(s.node)))s.node.anchor=s.anchor;else{let a=new Error("Failed to resolve repeated object (this should not happen)");throw a.source=i,a}}},sourceObjects:o}}function $t(e,t,n,o){if(o&&typeof o=="object")if(Array.isArray(o))for(let r=0,i=o.length;r<i;++r){let s=o[r],a=$t(e,o,String(r),s);a===void 0?delete o[r]:a!==s&&(o[r]=a)}else if(o instanceof Map)for(let r of Array.from(o.keys())){let i=o.get(r),s=$t(e,o,r,i);s===void 0?o.delete(r):s!==i&&o.set(r,s)}else if(o instanceof Set)for(let r of Array.from(o)){let i=$t(e,o,r,r);i===void 0?o.delete(r):i!==r&&(o.delete(r),o.add(i))}else for(let[r,i]of Object.entries(o)){let s=$t(e,o,r,i);s===void 0?delete o[r]:s!==i&&(o[r]=s)}return e.call(t,n,o)}function Ce(e,t,n){if(Array.isArray(e))return e.map((o,r)=>Ce(o,String(r),n));if(e&&typeof e.toJSON=="function"){if(!n||!Zo(e))return e.toJSON(t,n);let o={aliasCount:0,count:1,res:void 0};n.anchors.set(e,o),n.onCreate=i=>{o.res=i,delete n.onCreate};let r=e.toJSON(t,n);return n.onCreate&&n.onCreate(r),r}return typeof e=="bigint"&&!n?.keep?Number(e):e}var Lt=class{constructor(t){Object.defineProperty(this,$e,{value:t})}clone(){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(t.range=this.range.slice()),t}toJS(t,{mapAsMap:n,maxAliasCount:o,onAnchor:r,reviver:i}={}){if(!lt(t))throw new TypeError("A document argument is required");let s={anchors:new Map,doc:t,keep:!0,mapAsMap:n===!0,mapKeyWarned:!1,maxAliasCount:typeof o=="number"?o:100},a=Ce(this,"",s);if(typeof r=="function")for(let{count:l,res:c}of s.anchors.values())r(c,l);return typeof i=="function"?$t(i,{"":a},"",a):a}};var Nt=class extends Lt{constructor(t){super(Xo),this.source=t,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(t,n){if(n?.maxAliasCount===0)throw new ReferenceError("Alias resolution is disabled");let o;n?.aliasResolveCache?o=n.aliasResolveCache:(o=[],ut(t,{Node:(i,s)=>{(Ge(s)||Zo(s))&&o.push(s)}}),n&&(n.aliasResolveCache=o));let r;for(let i of o){if(i===this)break;i.anchor===this.source&&(r=i)}if(r&&n){let{anchors:i,doc:s,maxAliasCount:a}=n,l=i.get(r);if(l||(Ce(r,null,n),l=i.get(r)),l?.res===void 0){let c="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(c)}if(a>=0&&(l.count+=1,l.aliasCount===0&&(l.aliasCount=er(s,r,i)),l.count*l.aliasCount>a)){let c="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(c)}}return r}toJSON(t,n){if(!n)return{source:this.source};let o=this.resolve(n.doc,n);if(!o){let r=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(r)}return n.anchors.get(o).res}toString(t,n,o){let r=`*${this.source}`;if(t){if(Qo(this.source),t.options.verifyAliasOrder&&!t.anchors.has(this.source)){let i=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(i)}if(t.implicitKey)return`${r} `}return r}};function er(e,t,n){if(Ge(t)){let o=t.resolve(e),r=n&&o&&n.get(o);return r?r.count*r.aliasCount:0}else if(ye(t)){let o=0;for(let r of t.items){let i=er(e,r,n);i>o&&(o=i)}return o}else if(pe(t)){let o=er(e,t.key,n),r=er(e,t.value,n);return Math.max(o,r)}return 1}var tr=e=>!e||typeof e!="function"&&typeof e!="object",Q=class extends Lt{constructor(t){super(Ve),this.value=t}toJSON(t,n){return n?.keep?this.value:Ce(this.value,t,n)}toString(){return String(this.value)}};Q.BLOCK_FOLDED="BLOCK_FOLDED";Q.BLOCK_LITERAL="BLOCK_LITERAL";Q.PLAIN="PLAIN";Q.QUOTE_DOUBLE="QUOTE_DOUBLE";Q.QUOTE_SINGLE="QUOTE_SINGLE";var Qf="tag:yaml.org,2002:";function ep(e,t,n){if(t){let o=n.filter(i=>i.tag===t),r=o.find(i=>!i.format)??o[0];if(!r)throw new Error(`Tag ${t} not found`);return r}return n.find(o=>o.identify?.(e)&&!o.format)}function _t(e,t,n){if(lt(e)&&(e=e.contents),he(e))return e;if(pe(e)){let f=n.schema[Xe].createNode?.(n.schema,null,n);return f.items.push(e),f}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<"u"&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:o,onAnchor:r,onTagObj:i,schema:s,sourceObjects:a}=n,l;if(o&&e&&typeof e=="object"){if(l=a.get(e),l)return l.anchor??(l.anchor=r(e)),new Nt(l.anchor);l={anchor:null,node:null},a.set(e,l)}t?.startsWith("!!")&&(t=Qf+t.slice(2));let c=ep(e,t,s.tags);if(!c){if(e&&typeof e.toJSON=="function"&&(e=e.toJSON()),!e||typeof e!="object"){let f=new Q(e);return l&&(l.node=f),f}c=e instanceof Map?s[Xe]:Symbol.iterator in Object(e)?s[kt]:s[Xe]}i&&(i(c),delete n.onTagObj);let d=c?.createNode?c.createNode(n.schema,e,n):typeof c?.nodeClass?.from=="function"?c.nodeClass.from(n.schema,e,n):new Q(e);return t?d.tag=t:c.default||(d.tag=c.tag),l&&(l.node=d),d}function ro(e,t,n){let o=n;for(let r=t.length-1;r>=0;--r){let i=t[r];if(typeof i=="number"&&Number.isInteger(i)&&i>=0){let s=[];s[i]=o,o=s}else o=new Map([[i,o]])}return _t(o,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:e,sourceObjects:new Map})}var _n=e=>e==null||typeof e=="object"&&!!e[Symbol.iterator]().next().done,Nn=class extends Lt{constructor(t,n){super(t),Object.defineProperty(this,"schema",{value:n,configurable:!0,enumerable:!1,writable:!0})}clone(t){let n=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return t&&(n.schema=t),n.items=n.items.map(o=>he(o)||pe(o)?o.clone(t):o),this.range&&(n.range=this.range.slice()),n}addIn(t,n){if(_n(t))this.add(n);else{let[o,...r]=t,i=this.get(o,!0);if(ye(i))i.addIn(r,n);else if(i===void 0&&this.schema)this.set(o,ro(this.schema,r,n));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}deleteIn(t){let[n,...o]=t;if(o.length===0)return this.delete(n);let r=this.get(n,!0);if(ye(r))return r.deleteIn(o);throw new Error(`Expected YAML collection at ${n}. Remaining path: ${o}`)}getIn(t,n){let[o,...r]=t,i=this.get(o,!0);return r.length===0?!n&&ue(i)?i.value:i:ye(i)?i.getIn(r,n):void 0}hasAllNullValues(t){return this.items.every(n=>{if(!pe(n))return!1;let o=n.value;return o==null||t&&ue(o)&&o.value==null&&!o.commentBefore&&!o.comment&&!o.tag})}hasIn(t){let[n,...o]=t;if(o.length===0)return this.has(n);let r=this.get(n,!0);return ye(r)?r.hasIn(o):!1}setIn(t,n){let[o,...r]=t;if(r.length===0)this.set(o,n);else{let i=this.get(o,!0);if(ye(i))i.setIn(r,n);else if(i===void 0&&this.schema)this.set(o,ro(this.schema,r,n));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}};var Ga=e=>e.replace(/^(?!$)(?: $)?/gm,"#");function qe(e,t){return/^\n+$/.test(e)?e.substring(1):t?e.replace(/^(?! *$)/gm,t):e}var ft=(e,t,n)=>e.endsWith(`
`)?qe(n,t):n.includes(`
`)?`
`+qe(n,t):(e.endsWith(" ")?"":" ")+n;var Wi="flow",nr="block",io="quoted";function so(e,t,n="flow",{indentAtStart:o,lineWidth:r=80,minContentWidth:i=20,onFold:s,onOverflow:a}={}){if(!r||r<0)return e;r<i&&(i=0);let l=Math.max(1+i,1+r-t.length);if(e.length<=l)return e;let c=[],d={},f=r-t.length;typeof o=="number"&&(o>r-Math.max(2,i)?c.push(0):f=r-o);let u,p,m=!1,h=-1,y=-1,b=-1;n===nr&&(h=Za(e,h,t.length),h!==-1&&(f=h+l));for(let g;g=e[h+=1];){if(n===io&&g==="\\"){switch(y=h,e[h+1]){case"x":h+=3;break;case"u":h+=5;break;case"U":h+=9;break;default:h+=1}b=h}if(g===`
`)n===nr&&(h=Za(e,h,t.length)),f=h+t.length+l,u=void 0;else{if(g===" "&&p&&p!==" "&&p!==`
`&&p!=="	"){let v=e[h+1];v&&v!==" "&&v!==`
`&&v!=="	"&&(u=h)}if(h>=f)if(u)c.push(u),f=u+l,u=void 0;else if(n===io){for(;p===" "||p==="	";)p=g,g=e[h+=1],m=!0;let v=h>b+1?h-2:y-1;if(d[v])return e;c.push(v),d[v]=!0,f=v+l,u=void 0}else m=!0}p=g}if(m&&a&&a(),c.length===0)return e;s&&s();let k=e.slice(0,c[0]);for(let g=0;g<c.length;++g){let v=c[g],_=c[g+1]||e.length;v===0?k=`
${t}${e.slice(0,_)}`:(n===io&&d[v]&&(k+=`${e[v]}\\`),k+=`
${t}${e.slice(v+1,_)}`)}return k}function Za(e,t,n){let o=t,r=t+1,i=e[r];for(;i===" "||i==="	";)if(t<r+n)i=e[++t];else{do i=e[++t];while(i&&i!==`
`);o=t,r=t+1,i=e[r]}return o}var rr=(e,t)=>({indentAtStart:t?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),ir=e=>/^(%|---|\.\.\.)/m.test(e);function tp(e,t,n){if(!t||t<0)return!1;let o=t-n,r=e.length;if(r<=o)return!1;for(let i=0,s=0;i<r;++i)if(e[i]===`
`){if(i-s>o)return!0;if(s=i+1,r-s<=o)return!1}return!0}function ao(e,t){let n=JSON.stringify(e);if(t.options.doubleQuotedAsJSON)return n;let{implicitKey:o}=t,r=t.options.doubleQuotedMinMultiLineLength,i=t.indent||(ir(e)?"  ":""),s="",a=0;for(let l=0,c=n[l];c;c=n[++l])if(c===" "&&n[l+1]==="\\"&&n[l+2]==="n"&&(s+=n.slice(a,l)+"\\ ",l+=1,a=l,c="\\"),c==="\\")switch(n[l+1]){case"u":{s+=n.slice(a,l);let d=n.substr(l+2,4);switch(d){case"0000":s+="\\0";break;case"0007":s+="\\a";break;case"000b":s+="\\v";break;case"001b":s+="\\e";break;case"0085":s+="\\N";break;case"00a0":s+="\\_";break;case"2028":s+="\\L";break;case"2029":s+="\\P";break;default:d.substr(0,2)==="00"?s+="\\x"+d.substr(2):s+=n.substr(l,6)}l+=5,a=l+1}break;case"n":if(o||n[l+2]==='"'||n.length<r)l+=1;else{for(s+=n.slice(a,l)+`

`;n[l+2]==="\\"&&n[l+3]==="n"&&n[l+4]!=='"';)s+=`
`,l+=2;s+=i,n[l+2]===" "&&(s+="\\"),l+=1,a=l+1}break;default:l+=1}return s=a?s+n.slice(a):n,o?s:so(s,i,io,rr(t,!1))}function Ui(e,t){if(t.options.singleQuote===!1||t.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return ao(e,t);let n=t.indent||(ir(e)?"  ":""),o="'"+e.replace(/'/g,"''").replace(/\n+/g,`$&
${n}`)+"'";return t.implicitKey?o:so(o,n,Wi,rr(t,!1))}function En(e,t){let{singleQuote:n}=t.options,o;if(n===!1)o=ao;else{let r=e.includes('"'),i=e.includes("'");r&&!i?o=Ui:i&&!r?o=ao:o=n?Ui:ao}return o(e,t)}var ji;try{ji=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{ji=/\n+(?!\n|$)/g}function or({comment:e,type:t,value:n},o,r,i){let{blockQuote:s,commentString:a,lineWidth:l}=o.options;if(!s||/\n[\t ]+$/.test(n))return En(n,o);let c=o.indent||(o.forceBlockIndent||ir(n)?"  ":""),d=s==="literal"?!0:s==="folded"||t===Q.BLOCK_FOLDED?!1:t===Q.BLOCK_LITERAL?!0:!tp(n,l,c.length);if(!n)return d?`|
`:`>
`;let f,u;for(u=n.length;u>0;--u){let _=n[u-1];if(_!==`
`&&_!=="	"&&_!==" ")break}let p=n.substring(u),m=p.indexOf(`
`);m===-1?f="-":n===p||m!==p.length-1?(f="+",i&&i()):f="",p&&(n=n.slice(0,-p.length),p[p.length-1]===`
`&&(p=p.slice(0,-1)),p=p.replace(ji,`$&${c}`));let h=!1,y,b=-1;for(y=0;y<n.length;++y){let _=n[y];if(_===" ")h=!0;else if(_===`
`)b=y;else break}let k=n.substring(0,b<y?b+1:y);k&&(n=n.substring(k.length),k=k.replace(/\n+/g,`$&${c}`));let v=(h?c?"2":"1":"")+f;if(e&&(v+=" "+a(e.replace(/ ?[\r\n]+/g," ")),r&&r()),!d){let _=n.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${c}`),N=!1,A=rr(o,!0);s!=="folded"&&t!==Q.BLOCK_FOLDED&&(A.onOverflow=()=>{N=!0});let E=so(`${k}${_}${p}`,c,nr,A);if(!N)return`>${v}
${c}${E}`}return n=n.replace(/\n+/g,`$&${c}`),`|${v}
${c}${k}${n}${p}`}function np(e,t,n,o){let{type:r,value:i}=e,{actualString:s,implicitKey:a,indent:l,indentStep:c,inFlow:d}=t;if(a&&i.includes(`
`)||d&&/[[\]{},]/.test(i))return En(i,t);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(i))return a||d||!i.includes(`
`)?En(i,t):or(e,t,n,o);if(!a&&!d&&r!==Q.PLAIN&&i.includes(`
`))return or(e,t,n,o);if(ir(i)){if(l==="")return t.forceBlockIndent=!0,or(e,t,n,o);if(a&&l===c)return En(i,t)}let f=i.replace(/\n+/g,`$&
${l}`);if(s){let u=h=>h.default&&h.tag!=="tag:yaml.org,2002:str"&&h.test?.test(f),{compat:p,tags:m}=t.doc.schema;if(m.some(u)||p?.some(u))return En(i,t)}return a?f:so(f,l,Wi,rr(t,!1))}function Qt(e,t,n,o){let{implicitKey:r,inFlow:i}=t,s=typeof e.value=="string"?e:Object.assign({},e,{value:String(e.value)}),{type:a}=e;a!==Q.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(s.value)&&(a=Q.QUOTE_DOUBLE);let l=d=>{switch(d){case Q.BLOCK_FOLDED:case Q.BLOCK_LITERAL:return r||i?En(s.value,t):or(s,t,n,o);case Q.QUOTE_DOUBLE:return ao(s.value,t);case Q.QUOTE_SINGLE:return Ui(s.value,t);case Q.PLAIN:return np(s,t,n,o);default:return null}},c=l(a);if(c===null){let{defaultKeyType:d,defaultStringType:f}=t.options,u=r&&d||f;if(c=l(u),c===null)throw new Error(`Unsupported default string type ${u}`)}return c}function sr(e,t){let n=Object.assign({blockQuote:!0,commentString:Ga,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},e.schema.toStringOptions,t),o;switch(n.collectionStyle){case"block":o=!1;break;case"flow":o=!0;break;default:o=null}return{anchors:new Set,doc:e,flowCollectionPadding:n.flowCollectionPadding?" ":"",indent:"",indentStep:typeof n.indent=="number"?" ".repeat(n.indent):"  ",inFlow:o,options:n}}function op(e,t){if(t.tag){let r=e.filter(i=>i.tag===t.tag);if(r.length>0)return r.find(i=>i.format===t.format)??r[0]}let n,o;if(ue(t)){o=t.value;let r=e.filter(i=>i.identify?.(o));if(r.length>1){let i=r.filter(s=>s.test);i.length>0&&(r=i)}n=r.find(i=>i.format===t.format)??r.find(i=>!i.format)}else o=t,n=e.find(r=>r.nodeClass&&o instanceof r.nodeClass);if(!n){let r=o?.constructor?.name??(o===null?"null":typeof o);throw new Error(`Tag not resolved for ${r} value`)}return n}function rp(e,t,{anchors:n,doc:o}){if(!o.directives)return"";let r=[],i=(ue(e)||ye(e))&&e.anchor;i&&Qo(i)&&(n.add(i),r.push(`&${i}`));let s=e.tag??(t.default?null:t.tag);return s&&r.push(o.directives.tagString(s)),r.join(" ")}function Et(e,t,n,o){if(pe(e))return e.toString(t,n,o);if(Ge(e)){if(t.doc.directives)return e.toString(t);if(t.resolvedAliases?.has(e))throw new TypeError("Cannot stringify circular structure without alias nodes");t.resolvedAliases?t.resolvedAliases.add(e):t.resolvedAliases=new Set([e]),e=e.resolve(t.doc)}let r,i=he(e)?e:t.doc.createNode(e,{onTagObj:l=>r=l});r??(r=op(t.doc.schema.tags,i));let s=rp(i,r,t);s.length>0&&(t.indentAtStart=(t.indentAtStart??0)+s.length+1);let a=typeof r.stringify=="function"?r.stringify(i,t,n,o):ue(i)?Qt(i,t,n,o):i.toString(t,n,o);return s?ue(i)||a[0]==="{"||a[0]==="["?`${s} ${a}`:`${s}
${t.indent}${a}`:a}function Ja({key:e,value:t},n,o,r){let{allNullValues:i,doc:s,indent:a,indentStep:l,options:{commentString:c,indentSeq:d,simpleKeys:f}}=n,u=he(e)&&e.comment||null;if(f){if(u)throw new Error("With simple keys, key nodes cannot have comments");if(ye(e)||!he(e)&&typeof e=="object"){let A="With simple keys, collection cannot be used as a key value";throw new Error(A)}}let p=!f&&(!e||u&&t==null&&!n.inFlow||ye(e)||(ue(e)?e.type===Q.BLOCK_FOLDED||e.type===Q.BLOCK_LITERAL:typeof e=="object"));n=Object.assign({},n,{allNullValues:!1,implicitKey:!p&&(f||!i),indent:a+l});let m=!1,h=!1,y=Et(e,n,()=>m=!0,()=>h=!0);if(!p&&!n.inFlow&&y.length>1024){if(f)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");p=!0}if(n.inFlow){if(i||t==null)return m&&o&&o(),y===""?"?":p?`? ${y}`:y}else if(i&&!f||t==null&&p)return y=`? ${y}`,u&&!m?y+=ft(y,n.indent,c(u)):h&&r&&r(),y;m&&(u=null),p?(u&&(y+=ft(y,n.indent,c(u))),y=`? ${y}
${a}:`):(y=`${y}:`,u&&(y+=ft(y,n.indent,c(u))));let b,k,g;he(t)?(b=!!t.spaceBefore,k=t.commentBefore,g=t.comment):(b=!1,k=null,g=null,t&&typeof t=="object"&&(t=s.createNode(t))),n.implicitKey=!1,!p&&!u&&ue(t)&&(n.indentAtStart=y.length+1),h=!1,!d&&l.length>=2&&!n.inFlow&&!p&&Je(t)&&!t.flow&&!t.tag&&!t.anchor&&(n.indent=n.indent.substring(2));let v=!1,_=Et(t,n,()=>v=!0,()=>h=!0),N=" ";if(u||b||k){if(N=b?`
`:"",k){let A=c(k);N+=`
${qe(A,n.indent)}`}_===""&&!n.inFlow?N===`
`&&g&&(N=`

`):N+=`
${n.indent}`}else if(!p&&ye(t)){let A=_[0],E=_.indexOf(`
`),I=E!==-1,K=n.inFlow??t.flow??t.items.length===0;if(I||!K){let R=!1;if(I&&(A==="&"||A==="!")){let z=_.indexOf(" ");A==="&"&&z!==-1&&z<E&&_[z+1]==="!"&&(z=_.indexOf(" ",z+1)),(z===-1||E<z)&&(R=!0)}R||(N=`
${n.indent}`)}}else(_===""||_[0]===`
`)&&(N="");return y+=N+_,n.inFlow?v&&o&&o():g&&!v?y+=ft(y,n.indent,c(g)):h&&r&&r(),y}function ar(e,t){(e==="debug"||e==="warn")&&console.warn(t)}var lr="<<",Qe={identify:e=>e===lr||typeof e=="symbol"&&e.description===lr,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new Q(Symbol(lr)),{addToJSMap:Gi}),stringify:()=>lr},Qa=(e,t)=>(Qe.identify(t)||ue(t)&&(!t.type||t.type===Q.PLAIN)&&Qe.identify(t.value))&&e?.doc.schema.tags.some(n=>n.tag===Qe.tag&&n.default);function Gi(e,t,n){let o=el(e,n);if(Je(o))for(let r of o.items)Xi(e,t,r);else if(Array.isArray(o))for(let r of o)Xi(e,t,r);else Xi(e,t,o)}function Xi(e,t,n){let o=el(e,n);if(!Ze(o))throw new Error("Merge sources must be maps or map aliases");let r=o.toJSON(null,e,Map);for(let[i,s]of r)t instanceof Map?t.has(i)||t.set(i,s):t instanceof Set?t.add(i):Object.prototype.hasOwnProperty.call(t,i)||Object.defineProperty(t,i,{value:s,writable:!0,enumerable:!0,configurable:!0});return t}function el(e,t){return e&&Ge(t)?t.resolve(e.doc,e):t}function cr(e,t,{key:n,value:o}){if(he(n)&&n.addToJSMap)n.addToJSMap(e,t,o);else if(Qa(e,n))Gi(e,t,o);else{let r=Ce(n,"",e);if(t instanceof Map)t.set(r,Ce(o,r,e));else if(t instanceof Set)t.add(r);else{let i=ip(n,r,e),s=Ce(o,i,e);i in t?Object.defineProperty(t,i,{value:s,writable:!0,enumerable:!0,configurable:!0}):t[i]=s}}return t}function ip(e,t,n){if(t===null)return"";if(typeof t!="object")return String(t);if(he(e)&&n?.doc){let o=sr(n.doc,{});o.anchors=new Set;for(let i of n.anchors.keys())o.anchors.add(i.anchor);o.inFlow=!0,o.inStringifyKey=!0;let r=e.toString(o);if(!n.mapKeyWarned){let i=JSON.stringify(r);i.length>40&&(i=i.substring(0,36)+'..."'),ar(n.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${i}. Set mapAsMap: true to use object keys.`),n.mapKeyWarned=!0}return r}return JSON.stringify(t)}function Cn(e,t,n){let o=_t(e,void 0,n),r=_t(t,void 0,n);return new ke(o,r)}var ke=class e{constructor(t,n=null){Object.defineProperty(this,$e,{value:Ki}),this.key=t,this.value=n}clone(t){let{key:n,value:o}=this;return he(n)&&(n=n.clone(t)),he(o)&&(o=o.clone(t)),new e(n,o)}toJSON(t,n){let o=n?.mapAsMap?new Map:{};return cr(n,o,this)}toString(t,n,o){return t?.doc?Ja(this,t,n,o):JSON.stringify(this)}};function dr(e,t,n){return(t.inFlow??e.flow?ap:sp)(e,t,n)}function sp({comment:e,items:t},n,{blockItemPrefix:o,flowChars:r,itemIndent:i,onChompKeep:s,onComment:a}){let{indent:l,options:{commentString:c}}=n,d=Object.assign({},n,{indent:i,type:null}),f=!1,u=[];for(let m=0;m<t.length;++m){let h=t[m],y=null;if(he(h))!f&&h.spaceBefore&&u.push(""),ur(n,u,h.commentBefore,f),h.comment&&(y=h.comment);else if(pe(h)){let k=he(h.key)?h.key:null;k&&(!f&&k.spaceBefore&&u.push(""),ur(n,u,k.commentBefore,f))}f=!1;let b=Et(h,d,()=>y=null,()=>f=!0);y&&(b+=ft(b,i,c(y))),f&&y&&(f=!1),u.push(o+b)}let p;if(u.length===0)p=r.start+r.end;else{p=u[0];for(let m=1;m<u.length;++m){let h=u[m];p+=h?`
${l}${h}`:`
`}}return e?(p+=`
`+qe(c(e),l),a&&a()):f&&s&&s(),p}function ap({items:e},t,{flowChars:n,itemIndent:o}){let{indent:r,indentStep:i,flowCollectionPadding:s,options:{commentString:a}}=t;o+=i;let l=Object.assign({},t,{indent:o,inFlow:!0,type:null}),c=!1,d=0,f=[];for(let m=0;m<e.length;++m){let h=e[m],y=null;if(he(h))h.spaceBefore&&f.push(""),ur(t,f,h.commentBefore,!1),h.comment&&(y=h.comment);else if(pe(h)){let k=he(h.key)?h.key:null;k&&(k.spaceBefore&&f.push(""),ur(t,f,k.commentBefore,!1),k.comment&&(c=!0));let g=he(h.value)?h.value:null;g?(g.comment&&(y=g.comment),g.commentBefore&&(c=!0)):h.value==null&&k?.comment&&(y=k.comment)}y&&(c=!0);let b=Et(h,l,()=>y=null);c||(c=f.length>d||b.includes(`
`)),m<e.length-1?b+=",":t.options.trailingComma&&(t.options.lineWidth>0&&(c||(c=f.reduce((k,g)=>k+g.length+2,2)+(b.length+2)>t.options.lineWidth)),c&&(b+=",")),y&&(b+=ft(b,o,a(y))),f.push(b),d=f.length}let{start:u,end:p}=n;if(f.length===0)return u+p;if(!c){let m=f.reduce((h,y)=>h+y.length+2,2);c=t.options.lineWidth>0&&m>t.options.lineWidth}if(c){let m=u;for(let h of f)m+=h?`
${i}${r}${h}`:`
`;return`${m}
${r}${p}`}else return`${u}${s}${f.join(" ")}${s}${p}`}function ur({indent:e,options:{commentString:t}},n,o,r){if(o&&r&&(o=o.replace(/^\n+/,"")),o){let i=qe(t(o),e);n.push(i.trimStart())}}function Rt(e,t){let n=ue(t)?t.value:t;for(let o of e)if(pe(o)&&(o.key===t||o.key===n||ue(o.key)&&o.key.value===n))return o}var _e=class extends Nn{static get tagName(){return"tag:yaml.org,2002:map"}constructor(t){super(Xe,t),this.items=[]}static from(t,n,o){let{keepUndefined:r,replacer:i}=o,s=new this(t),a=(l,c)=>{if(typeof i=="function")c=i.call(n,l,c);else if(Array.isArray(i)&&!i.includes(l))return;(c!==void 0||r)&&s.items.push(Cn(l,c,o))};if(n instanceof Map)for(let[l,c]of n)a(l,c);else if(n&&typeof n=="object")for(let l of Object.keys(n))a(l,n[l]);return typeof t.sortMapEntries=="function"&&s.items.sort(t.sortMapEntries),s}add(t,n){let o;pe(t)?o=t:!t||typeof t!="object"||!("key"in t)?o=new ke(t,t?.value):o=new ke(t.key,t.value);let r=Rt(this.items,o.key),i=this.schema?.sortMapEntries;if(r){if(!n)throw new Error(`Key ${o.key} already set`);ue(r.value)&&tr(o.value)?r.value.value=o.value:r.value=o.value}else if(i){let s=this.items.findIndex(a=>i(o,a)<0);s===-1?this.items.push(o):this.items.splice(s,0,o)}else this.items.push(o)}delete(t){let n=Rt(this.items,t);return n?this.items.splice(this.items.indexOf(n),1).length>0:!1}get(t,n){let r=Rt(this.items,t)?.value;return(!n&&ue(r)?r.value:r)??void 0}has(t){return!!Rt(this.items,t)}set(t,n){this.add(new ke(t,n),!0)}toJSON(t,n,o){let r=o?new o:n?.mapAsMap?new Map:{};n?.onCreate&&n.onCreate(r);for(let i of this.items)cr(n,r,i);return r}toString(t,n,o){if(!t)return JSON.stringify(this);for(let r of this.items)if(!pe(r))throw new Error(`Map items must all be pairs; found ${JSON.stringify(r)} instead`);return!t.allNullValues&&this.hasAllNullValues(!1)&&(t=Object.assign({},t,{allNullValues:!0})),dr(this,t,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:t.indent||"",onChompKeep:o,onComment:n})}};var et={collection:"map",default:!0,nodeClass:_e,tag:"tag:yaml.org,2002:map",resolve(e,t){return Ze(e)||t("Expected a mapping for this tag"),e},createNode:(e,t,n)=>_e.from(e,t,n)};var Te=class extends Nn{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(t){super(kt,t),this.items=[]}add(t){this.items.push(t)}delete(t){let n=fr(t);return typeof n!="number"?!1:this.items.splice(n,1).length>0}get(t,n){let o=fr(t);if(typeof o!="number")return;let r=this.items[o];return!n&&ue(r)?r.value:r}has(t){let n=fr(t);return typeof n=="number"&&n<this.items.length}set(t,n){let o=fr(t);if(typeof o!="number")throw new Error(`Expected a valid index, not ${t}.`);let r=this.items[o];ue(r)&&tr(n)?r.value=n:this.items[o]=n}toJSON(t,n){let o=[];n?.onCreate&&n.onCreate(o);let r=0;for(let i of this.items)o.push(Ce(i,String(r++),n));return o}toString(t,n,o){return t?dr(this,t,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(t.indent||"")+"  ",onChompKeep:o,onComment:n}):JSON.stringify(this)}static from(t,n,o){let{replacer:r}=o,i=new this(t);if(n&&Symbol.iterator in Object(n)){let s=0;for(let a of n){if(typeof r=="function"){let l=n instanceof Set?a:String(s++);a=r.call(n,l,a)}i.items.push(_t(a,void 0,o))}}return i}};function fr(e){let t=ue(e)?e.value:e;return t&&typeof t=="string"&&(t=Number(t)),typeof t=="number"&&Number.isInteger(t)&&t>=0?t:null}var tt={collection:"seq",default:!0,nodeClass:Te,tag:"tag:yaml.org,2002:seq",resolve(e,t){return Je(e)||t("Expected a sequence for this tag"),e},createNode:(e,t,n)=>Te.from(e,t,n)};var Ht={identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify(e,t,n,o){return t=Object.assign({actualString:!0},t),Qt(e,t,n,o)}};var en={identify:e=>e==null,createNode:()=>new Q(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new Q(null),stringify:({source:e},t)=>typeof e=="string"&&en.test.test(e)?e:t.options.nullStr};var lo={identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new Q(e[0]==="t"||e[0]==="T"),stringify({source:e,value:t},n){if(e&&lo.test.test(e)){let o=e[0]==="t"||e[0]==="T";if(t===o)return e}return t?n.options.trueStr:n.options.falseStr}};function Oe({format:e,minFractionDigits:t,tag:n,value:o}){if(typeof o=="bigint")return String(o);let r=typeof o=="number"?o:Number(o);if(!isFinite(r))return isNaN(r)?".nan":r<0?"-.inf":".inf";let i=Object.is(o,-0)?"-0":JSON.stringify(o);if(!e&&t&&(!n||n==="tag:yaml.org,2002:float")&&/^-?\d/.test(i)&&!i.includes("e")){let s=i.indexOf(".");s<0&&(s=i.length,i+=".");let a=t-(i.length-s-1);for(;a-- >0;)i+="0"}return i}var pr={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Oe},hr={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():Oe(e)}},mr={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let t=new Q(parseFloat(e)),n=e.indexOf(".");return n!==-1&&e[e.length-1]==="0"&&(t.minFractionDigits=e.length-n-1),t},stringify:Oe};var gr=e=>typeof e=="bigint"||Number.isInteger(e),Zi=(e,t,n,{intAsBigInt:o})=>o?BigInt(e):parseInt(e.substring(t),n);function tl(e,t,n){let{value:o}=e;return gr(o)&&o>=0?n+o.toString(t):Oe(e)}var yr={identify:e=>gr(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(e,t,n)=>Zi(e,2,8,n),stringify:e=>tl(e,8,"0o")},br={identify:gr,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(e,t,n)=>Zi(e,0,10,n),stringify:Oe},wr={identify:e=>gr(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(e,t,n)=>Zi(e,2,16,n),stringify:e=>tl(e,16,"0x")};var nl=[et,tt,Ht,en,lo,yr,br,wr,pr,hr,mr];function ol(e){return typeof e=="bigint"||Number.isInteger(e)}var xr=({value:e})=>JSON.stringify(e),lp=[{identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify:xr},{identify:e=>e==null,createNode:()=>new Q(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:xr},{identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:e=>e==="true",stringify:xr},{identify:ol,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,t,{intAsBigInt:n})=>n?BigInt(e):parseInt(e,10),stringify:({value:e})=>ol(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:xr}],cp={default:!0,tag:"",test:/^/,resolve(e,t){return t(`Unresolved plain scalar ${JSON.stringify(e)}`),e}},rl=[et,tt].concat(lp,cp);var co={identify:e=>e instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(e,t){if(typeof atob=="function"){let n=atob(e.replace(/[\n\r]/g,"")),o=new Uint8Array(n.length);for(let r=0;r<n.length;++r)o[r]=n.charCodeAt(r);return o}else return t("This environment does not support reading binary tags; either Buffer or atob is required"),e},stringify({comment:e,type:t,value:n},o,r,i){if(!n)return"";let s=n,a;if(typeof btoa=="function"){let l="";for(let c=0;c<s.length;++c)l+=String.fromCharCode(s[c]);a=btoa(l)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(t??(t=Q.BLOCK_LITERAL),t!==Q.QUOTE_DOUBLE){let l=Math.max(o.options.lineWidth-o.indent.length,o.options.minContentWidth),c=Math.ceil(a.length/l),d=new Array(c);for(let f=0,u=0;f<c;++f,u+=l)d[f]=a.substr(u,l);a=d.join(t===Q.BLOCK_LITERAL?`
`:" ")}return Qt({comment:e,type:t,value:a},o,r,i)}};function Ji(e,t){if(Je(e))for(let n=0;n<e.items.length;++n){let o=e.items[n];if(!pe(o)){if(Ze(o)){o.items.length>1&&t("Each pair must have its own sequence indicator");let r=o.items[0]||new ke(new Q(null));if(o.commentBefore&&(r.key.commentBefore=r.key.commentBefore?`${o.commentBefore}
${r.key.commentBefore}`:o.commentBefore),o.comment){let i=r.value??r.key;i.comment=i.comment?`${o.comment}
${i.comment}`:o.comment}o=r}e.items[n]=pe(o)?o:new ke(o)}}else t("Expected a sequence for this tag");return e}function Qi(e,t,n){let{replacer:o}=n,r=new Te(e);r.tag="tag:yaml.org,2002:pairs";let i=0;if(t&&Symbol.iterator in Object(t))for(let s of t){typeof o=="function"&&(s=o.call(t,String(i++),s));let a,l;if(Array.isArray(s))if(s.length===2)a=s[0],l=s[1];else throw new TypeError(`Expected [key, value] tuple: ${s}`);else if(s&&s instanceof Object){let c=Object.keys(s);if(c.length===1)a=c[0],l=s[a];else throw new TypeError(`Expected tuple with one key, not ${c.length} keys`)}else a=s;r.items.push(Cn(a,l,n))}return r}var uo={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:Ji,createNode:Qi};var An=class e extends Te{constructor(){super(),this.add=_e.prototype.add.bind(this),this.delete=_e.prototype.delete.bind(this),this.get=_e.prototype.get.bind(this),this.has=_e.prototype.has.bind(this),this.set=_e.prototype.set.bind(this),this.tag=e.tag}toJSON(t,n){if(!n)return super.toJSON(t);let o=new Map;n?.onCreate&&n.onCreate(o);for(let r of this.items){let i,s;if(pe(r)?(i=Ce(r.key,"",n),s=Ce(r.value,i,n)):i=Ce(r,"",n),o.has(i))throw new Error("Ordered maps must not include duplicate keys");o.set(i,s)}return o}static from(t,n,o){let r=Qi(t,n,o),i=new this;return i.items=r.items,i}};An.tag="tag:yaml.org,2002:omap";var fo={collection:"seq",identify:e=>e instanceof Map,nodeClass:An,default:!1,tag:"tag:yaml.org,2002:omap",resolve(e,t){let n=Ji(e,t),o=[];for(let{key:r}of n.items)ue(r)&&(o.includes(r.value)?t(`Ordered maps must not include duplicate keys: ${r.value}`):o.push(r.value));return Object.assign(new An,n)},createNode:(e,t,n)=>An.from(e,t,n)};function il({value:e,source:t},n){return t&&(e?es:ts).test.test(t)?t:e?n.options.trueStr:n.options.falseStr}var es={identify:e=>e===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new Q(!0),stringify:il},ts={identify:e=>e===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new Q(!1),stringify:il};var sl={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Oe},al={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,"")),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():Oe(e)}},ll={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let t=new Q(parseFloat(e.replace(/_/g,""))),n=e.indexOf(".");if(n!==-1){let o=e.substring(n+1).replace(/_/g,"");o[o.length-1]==="0"&&(t.minFractionDigits=o.length)}return t},stringify:Oe};var po=e=>typeof e=="bigint"||Number.isInteger(e);function vr(e,t,n,{intAsBigInt:o}){let r=e[0];if((r==="-"||r==="+")&&(t+=1),e=e.substring(t).replace(/_/g,""),o){switch(n){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`;break}let s=BigInt(e);return r==="-"?BigInt(-1)*s:s}let i=parseInt(e,n);return r==="-"?-1*i:i}function ns(e,t,n){let{value:o}=e;if(po(o)){let r=o.toString(t);return o<0?"-"+n+r.substr(1):n+r}return Oe(e)}var cl={identify:po,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(e,t,n)=>vr(e,2,2,n),stringify:e=>ns(e,2,"0b")},ul={identify:po,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(e,t,n)=>vr(e,1,8,n),stringify:e=>ns(e,8,"0")},dl={identify:po,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,t,n)=>vr(e,0,10,n),stringify:Oe},fl={identify:po,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,t,n)=>vr(e,2,16,n),stringify:e=>ns(e,16,"0x")};var Mn=class e extends _e{constructor(t){super(t),this.tag=e.tag}add(t){let n;pe(t)?n=t:t&&typeof t=="object"&&"key"in t&&"value"in t&&t.value===null?n=new ke(t.key,null):n=new ke(t,null),Rt(this.items,n.key)||this.items.push(n)}get(t,n){let o=Rt(this.items,t);return!n&&pe(o)?ue(o.key)?o.key.value:o.key:o}set(t,n){if(typeof n!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`);let o=Rt(this.items,t);o&&!n?this.items.splice(this.items.indexOf(o),1):!o&&n&&this.items.push(new ke(t))}toJSON(t,n){return super.toJSON(t,n,Set)}toString(t,n,o){if(!t)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},t,{allNullValues:!0}),n,o);throw new Error("Set items must all have null values")}static from(t,n,o){let{replacer:r}=o,i=new this(t);if(n&&Symbol.iterator in Object(n))for(let s of n)typeof r=="function"&&(s=r.call(n,s,s)),i.items.push(Cn(s,null,o));return i}};Mn.tag="tag:yaml.org,2002:set";var ho={collection:"map",identify:e=>e instanceof Set,nodeClass:Mn,default:!1,tag:"tag:yaml.org,2002:set",createNode:(e,t,n)=>Mn.from(e,t,n),resolve(e,t){if(Ze(e)){if(e.hasAllNullValues(!0))return Object.assign(new Mn,e);t("Set items must all have null values")}else t("Expected a mapping for this tag");return e}};function os(e,t){let n=e[0],o=n==="-"||n==="+"?e.substring(1):e,r=s=>t?BigInt(s):Number(s),i=o.replace(/_/g,"").split(":").reduce((s,a)=>s*r(60)+r(a),r(0));return n==="-"?r(-1)*i:i}function pl(e){let{value:t}=e,n=s=>s;if(typeof t=="bigint")n=s=>BigInt(s);else if(isNaN(t)||!isFinite(t))return Oe(e);let o="";t<0&&(o="-",t*=n(-1));let r=n(60),i=[t%r];return t<60?i.unshift(0):(t=(t-i[0])/r,i.unshift(t%r),t>=60&&(t=(t-i[0])/r,i.unshift(t))),o+i.map(s=>String(s).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}var Sr={identify:e=>typeof e=="bigint"||Number.isInteger(e),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,t,{intAsBigInt:n})=>os(e,n),stringify:pl},kr={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>os(e,!1),stringify:pl},In={identify:e=>e instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(e){let t=e.match(In.test);if(!t)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");let[,n,o,r,i,s,a]=t.map(Number),l=t[7]?Number((t[7]+"00").substr(1,3)):0,c=Date.UTC(n,o-1,r,i||0,s||0,a||0,l),d=t[8];if(d&&d!=="Z"){let f=os(d,!1);Math.abs(f)<30&&(f*=60),c-=6e4*f}return new Date(c)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,"")??""};var rs=[et,tt,Ht,en,es,ts,cl,ul,dl,fl,sl,al,ll,co,Qe,fo,uo,ho,Sr,kr,In];var hl=new Map([["core",nl],["failsafe",[et,tt,Ht]],["json",rl],["yaml11",rs],["yaml-1.1",rs]]),ml={binary:co,bool:lo,float:mr,floatExp:hr,floatNaN:pr,floatTime:kr,int:br,intHex:wr,intOct:yr,intTime:Sr,map:et,merge:Qe,null:en,omap:fo,pairs:uo,seq:tt,set:ho,timestamp:In},gl={"tag:yaml.org,2002:binary":co,"tag:yaml.org,2002:merge":Qe,"tag:yaml.org,2002:omap":fo,"tag:yaml.org,2002:pairs":uo,"tag:yaml.org,2002:set":ho,"tag:yaml.org,2002:timestamp":In};function Nr(e,t,n){let o=hl.get(t);if(o&&!e)return n&&!o.includes(Qe)?o.concat(Qe):o.slice();let r=o;if(!r)if(Array.isArray(e))r=[];else{let i=Array.from(hl.keys()).filter(s=>s!=="yaml11").map(s=>JSON.stringify(s)).join(", ");throw new Error(`Unknown schema "${t}"; use one of ${i} or define customTags array`)}if(Array.isArray(e))for(let i of e)r=r.concat(i);else typeof e=="function"&&(r=e(r.slice()));return n&&(r=r.concat(Qe)),r.reduce((i,s)=>{let a=typeof s=="string"?ml[s]:s;if(!a){let l=JSON.stringify(s),c=Object.keys(ml).map(d=>JSON.stringify(d)).join(", ");throw new Error(`Unknown custom tag ${l}; use one of ${c}`)}return i.includes(a)||i.push(a),i},[])}var up=(e,t)=>e.key<t.key?-1:e.key>t.key?1:0,mo=class e{constructor({compat:t,customTags:n,merge:o,resolveKnownTags:r,schema:i,sortMapEntries:s,toStringDefaults:a}){this.compat=Array.isArray(t)?Nr(t,"compat"):t?Nr(null,t):null,this.name=typeof i=="string"&&i||"core",this.knownTags=r?gl:{},this.tags=Nr(n,this.name,o),this.toStringOptions=a??null,Object.defineProperty(this,Xe,{value:et}),Object.defineProperty(this,Ve,{value:Ht}),Object.defineProperty(this,kt,{value:tt}),this.sortMapEntries=typeof s=="function"?s:s===!0?up:null}clone(){let t=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return t.tags=this.tags.slice(),t}};function yl(e,t){let n=[],o=t.directives===!0;if(t.directives!==!1&&e.directives){let l=e.directives.toString(e);l?(n.push(l),o=!0):e.directives.docStart&&(o=!0)}o&&n.push("---");let r=sr(e,t),{commentString:i}=r.options;if(e.commentBefore){n.length!==1&&n.unshift("");let l=i(e.commentBefore);n.unshift(qe(l,""))}let s=!1,a=null;if(e.contents){if(he(e.contents)){if(e.contents.spaceBefore&&o&&n.push(""),e.contents.commentBefore){let d=i(e.contents.commentBefore);n.push(qe(d,""))}r.forceBlockIndent=!!e.comment,a=e.contents.comment}let l=a?void 0:()=>s=!0,c=Et(e.contents,r,()=>a=null,l);a&&(c+=ft(c,"",i(a))),(c[0]==="|"||c[0]===">")&&n[n.length-1]==="---"?n[n.length-1]=`--- ${c}`:n.push(c)}else n.push(Et(e.contents,r));if(e.directives?.docEnd)if(e.comment){let l=i(e.comment);l.includes(`
`)?(n.push("..."),n.push(qe(l,""))):n.push(`... ${l}`)}else n.push("...");else{let l=e.comment;l&&s&&(l=l.replace(/^\n+/,"")),l&&((!s||a)&&n[n.length-1]!==""&&n.push(""),n.push(qe(i(l),"")))}return n.join(`
`)+`
`}var zt=class e{constructor(t,n,o){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,$e,{value:Go});let r=null;typeof n=="function"||Array.isArray(n)?r=n:o===void 0&&n&&(o=n,n=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},o);this.options=i;let{version:s}=i;o?._directives?(this.directives=o._directives.atDocument(),this.directives.yaml.explicit&&(s=this.directives.yaml.version)):this.directives=new dt({version:s}),this.setSchema(s,o),this.contents=t===void 0?null:this.createNode(t,r,o)}clone(){let t=Object.create(e.prototype,{[$e]:{value:Go}});return t.commentBefore=this.commentBefore,t.comment=this.comment,t.errors=this.errors.slice(),t.warnings=this.warnings.slice(),t.options=Object.assign({},this.options),this.directives&&(t.directives=this.directives.clone()),t.schema=this.schema.clone(),t.contents=he(this.contents)?this.contents.clone(t.schema):this.contents,this.range&&(t.range=this.range.slice()),t}add(t){Tn(this.contents)&&this.contents.add(t)}addIn(t,n){Tn(this.contents)&&this.contents.addIn(t,n)}createAlias(t,n){if(!t.anchor){let o=qi(this);t.anchor=!n||o.has(n)?Yi(n||"a",o):n}return new Nt(t.anchor)}createNode(t,n,o){let r;if(typeof n=="function")t=n.call({"":t},"",t),r=n;else if(Array.isArray(n)){let y=k=>typeof k=="number"||k instanceof String||k instanceof Number,b=n.filter(y).map(String);b.length>0&&(n=n.concat(b)),r=n}else o===void 0&&n&&(o=n,n=void 0);let{aliasDuplicateObjects:i,anchorPrefix:s,flow:a,keepUndefined:l,onTagObj:c,tag:d}=o??{},{onAnchor:f,setAnchors:u,sourceObjects:p}=Xa(this,s||"a"),m={aliasDuplicateObjects:i??!0,keepUndefined:l??!1,onAnchor:f,onTagObj:c,replacer:r,schema:this.schema,sourceObjects:p},h=_t(t,d,m);return a&&ye(h)&&(h.flow=!0),u(),h}createPair(t,n,o={}){let r=this.createNode(t,null,o),i=this.createNode(n,null,o);return new ke(r,i)}delete(t){return Tn(this.contents)?this.contents.delete(t):!1}deleteIn(t){return _n(t)?this.contents==null?!1:(this.contents=null,!0):Tn(this.contents)?this.contents.deleteIn(t):!1}get(t,n){return ye(this.contents)?this.contents.get(t,n):void 0}getIn(t,n){return _n(t)?!n&&ue(this.contents)?this.contents.value:this.contents:ye(this.contents)?this.contents.getIn(t,n):void 0}has(t){return ye(this.contents)?this.contents.has(t):!1}hasIn(t){return _n(t)?this.contents!==void 0:ye(this.contents)?this.contents.hasIn(t):!1}set(t,n){this.contents==null?this.contents=ro(this.schema,[t],n):Tn(this.contents)&&this.contents.set(t,n)}setIn(t,n){_n(t)?this.contents=n:this.contents==null?this.contents=ro(this.schema,Array.from(t),n):Tn(this.contents)&&this.contents.setIn(t,n)}setSchema(t,n={}){typeof t=="number"&&(t=String(t));let o;switch(t){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new dt({version:"1.1"}),o={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=t:this.directives=new dt({version:t}),o={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,o=null;break;default:{let r=JSON.stringify(t);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${r}`)}}if(n.schema instanceof Object)this.schema=n.schema;else if(o)this.schema=new mo(Object.assign(o,n));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:t,jsonArg:n,mapAsMap:o,maxAliasCount:r,onAnchor:i,reviver:s}={}){let a={anchors:new Map,doc:this,keep:!t,mapAsMap:o===!0,mapKeyWarned:!1,maxAliasCount:typeof r=="number"?r:100},l=Ce(this.contents,n??"",a);if(typeof i=="function")for(let{count:c,res:d}of a.anchors.values())i(d,c);return typeof s=="function"?$t(s,{"":l},"",l):l}toJSON(t,n){return this.toJS({json:!0,jsonArg:t,mapAsMap:!1,onAnchor:n})}toString(t={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in t&&(!Number.isInteger(t.indent)||Number(t.indent)<=0)){let n=JSON.stringify(t.indent);throw new Error(`"indent" option must be a positive integer, not ${n}`)}return yl(this,t)}};function Tn(e){if(ye(e))return!0;throw new Error("Expected a YAML collection as document contents")}var go=class extends Error{constructor(t,n,o,r){super(),this.name=t,this.code=o,this.message=r,this.pos=n}},nt=class extends go{constructor(t,n,o){super("YAMLParseError",t,n,o)}},yo=class extends go{constructor(t,n,o){super("YAMLWarning",t,n,o)}},is=(e,t)=>n=>{if(n.pos[0]===-1)return;n.linePos=n.pos.map(a=>t.linePos(a));let{line:o,col:r}=n.linePos[0];n.message+=` at line ${o}, column ${r}`;let i=r-1,s=e.substring(t.lineStarts[o-1],t.lineStarts[o]).replace(/[\n\r]+$/,"");if(i>=60&&s.length>80){let a=Math.min(i-39,s.length-79);s="\u2026"+s.substring(a),i-=a-1}if(s.length>80&&(s=s.substring(0,79)+"\u2026"),o>1&&/^ *$/.test(s.substring(0,i))){let a=e.substring(t.lineStarts[o-2],t.lineStarts[o-1]);a.length>80&&(a=a.substring(0,79)+`\u2026
`),s=a+s}if(/[^ ]/.test(s)){let a=1,l=n.linePos[1];l?.line===o&&l.col>r&&(a=Math.max(1,Math.min(l.col-r,80-i)));let c=" ".repeat(i)+"^".repeat(a);n.message+=`:

${s}
${c}
`}};function pt(e,{flow:t,indicator:n,next:o,offset:r,onError:i,parentIndent:s,startOnNewline:a}){let l=!1,c=a,d=a,f="",u="",p=!1,m=!1,h=null,y=null,b=null,k=null,g=null,v=null,_=null;for(let E of e)switch(m&&(E.type!=="space"&&E.type!=="newline"&&E.type!=="comma"&&i(E.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),m=!1),h&&(c&&E.type!=="comment"&&E.type!=="newline"&&i(h,"TAB_AS_INDENT","Tabs are not allowed as indentation"),h=null),E.type){case"space":!t&&(n!=="doc-start"||o?.type!=="flow-collection")&&E.source.includes("	")&&(h=E),d=!0;break;case"comment":{d||i(E,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let I=E.source.substring(1)||" ";f?f+=u+I:f=I,u="",c=!1;break}case"newline":c?f?f+=E.source:(!v||n!=="seq-item-ind")&&(l=!0):u+=E.source,c=!0,p=!0,(y||b)&&(k=E),d=!0;break;case"anchor":y&&i(E,"MULTIPLE_ANCHORS","A node can have at most one anchor"),E.source.endsWith(":")&&i(E.offset+E.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),y=E,_??(_=E.offset),c=!1,d=!1,m=!0;break;case"tag":{b&&i(E,"MULTIPLE_TAGS","A node can have at most one tag"),b=E,_??(_=E.offset),c=!1,d=!1,m=!0;break}case n:(y||b)&&i(E,"BAD_PROP_ORDER",`Anchors and tags must be after the ${E.source} indicator`),v&&i(E,"UNEXPECTED_TOKEN",`Unexpected ${E.source} in ${t??"collection"}`),v=E,c=n==="seq-item-ind"||n==="explicit-key-ind",d=!1;break;case"comma":if(t){g&&i(E,"UNEXPECTED_TOKEN",`Unexpected , in ${t}`),g=E,c=!1,d=!1;break}default:i(E,"UNEXPECTED_TOKEN",`Unexpected ${E.type} token`),c=!1,d=!1}let N=e[e.length-1],A=N?N.offset+N.source.length:r;return m&&o&&o.type!=="space"&&o.type!=="newline"&&o.type!=="comma"&&(o.type!=="scalar"||o.source!=="")&&i(o.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),h&&(c&&h.indent<=s||o?.type==="block-map"||o?.type==="block-seq")&&i(h,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:g,found:v,spaceBefore:l,comment:f,hasNewline:p,anchor:y,tag:b,newlineAfterProp:k,end:A,start:_??A}}function Bt(e){if(!e)return null;switch(e.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(e.source.includes(`
`))return!0;if(e.end){for(let t of e.end)if(t.type==="newline")return!0}return!1;case"flow-collection":for(let t of e.items){for(let n of t.start)if(n.type==="newline")return!0;if(t.sep){for(let n of t.sep)if(n.type==="newline")return!0}if(Bt(t.key)||Bt(t.value))return!0}return!1;default:return!0}}function bo(e,t,n){if(t?.type==="flow-collection"){let o=t.end[0];o.indent===e&&(o.source==="]"||o.source==="}")&&Bt(t)&&n(o,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function _r(e,t,n){let{uniqueKeys:o}=e.options;if(o===!1)return!1;let r=typeof o=="function"?o:(i,s)=>i===s||ue(i)&&ue(s)&&i.value===s.value;return t.some(i=>r(i.key,n))}var bl="All mapping items must start at the same column";function wl({composeNode:e,composeEmptyNode:t},n,o,r,i){let s=i?.nodeClass??_e,a=new s(n.schema);n.atRoot&&(n.atRoot=!1);let l=o.offset,c=null;for(let d of o.items){let{start:f,key:u,sep:p,value:m}=d,h=pt(f,{indicator:"explicit-key-ind",next:u??p?.[0],offset:l,onError:r,parentIndent:o.indent,startOnNewline:!0}),y=!h.found;if(y){if(u&&(u.type==="block-seq"?r(l,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in u&&u.indent!==o.indent&&r(l,"BAD_INDENT",bl)),!h.anchor&&!h.tag&&!p){c=h.end,h.comment&&(a.comment?a.comment+=`
`+h.comment:a.comment=h.comment);continue}(h.newlineAfterProp||Bt(u))&&r(u??f[f.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else h.found?.indent!==o.indent&&r(l,"BAD_INDENT",bl);n.atKey=!0;let b=h.end,k=u?e(n,u,h,r):t(n,b,f,null,h,r);n.schema.compat&&bo(o.indent,u,r),n.atKey=!1,_r(n,a.items,k)&&r(b,"DUPLICATE_KEY","Map keys must be unique");let g=pt(p??[],{indicator:"map-value-ind",next:m,offset:k.range[2],onError:r,parentIndent:o.indent,startOnNewline:!u||u.type==="block-scalar"});if(l=g.end,g.found){y&&(m?.type==="block-map"&&!g.hasNewline&&r(l,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),n.options.strict&&h.start<g.found.offset-1024&&r(k.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));let v=m?e(n,m,g,r):t(n,l,p,null,g,r);n.schema.compat&&bo(o.indent,m,r),l=v.range[2];let _=new ke(k,v);n.options.keepSourceTokens&&(_.srcToken=d),a.items.push(_)}else{y&&r(k.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),g.comment&&(k.comment?k.comment+=`
`+g.comment:k.comment=g.comment);let v=new ke(k);n.options.keepSourceTokens&&(v.srcToken=d),a.items.push(v)}}return c&&c<l&&r(c,"IMPOSSIBLE","Map comment with trailing content"),a.range=[o.offset,l,c??l],a}function xl({composeNode:e,composeEmptyNode:t},n,o,r,i){let s=i?.nodeClass??Te,a=new s(n.schema);n.atRoot&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let l=o.offset,c=null;for(let{start:d,value:f}of o.items){let u=pt(d,{indicator:"seq-item-ind",next:f,offset:l,onError:r,parentIndent:o.indent,startOnNewline:!0});if(!u.found)if(u.anchor||u.tag||f)f?.type==="block-seq"?r(u.end,"BAD_INDENT","All sequence items must start at the same column"):r(l,"MISSING_CHAR","Sequence item without - indicator");else{c=u.end,u.comment&&(a.comment=u.comment);continue}let p=f?e(n,f,u,r):t(n,u.end,d,null,u,r);n.schema.compat&&bo(o.indent,f,r),l=p.range[2],a.items.push(p)}return a.range=[o.offset,l,c??l],a}function ht(e,t,n,o){let r="";if(e){let i=!1,s="";for(let a of e){let{source:l,type:c}=a;switch(c){case"space":i=!0;break;case"comment":{n&&!i&&o(a,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let d=l.substring(1)||" ";r?r+=s+d:r=d,s="";break}case"newline":r&&(s+=l),i=!0;break;default:o(a,"UNEXPECTED_TOKEN",`Unexpected ${c} at node end`)}t+=l.length}}return{comment:r,offset:t}}var ss="Block collections are not allowed within flow collections",as=e=>e&&(e.type==="block-map"||e.type==="block-seq");function vl({composeNode:e,composeEmptyNode:t},n,o,r,i){let s=o.start.source==="{",a=s?"flow map":"flow sequence",l=i?.nodeClass??(s?_e:Te),c=new l(n.schema);c.flow=!0;let d=n.atRoot;d&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let f=o.offset+o.start.source.length;for(let y=0;y<o.items.length;++y){let b=o.items[y],{start:k,key:g,sep:v,value:_}=b,N=pt(k,{flow:a,indicator:"explicit-key-ind",next:g??v?.[0],offset:f,onError:r,parentIndent:o.indent,startOnNewline:!1});if(!N.found){if(!N.anchor&&!N.tag&&!v&&!_){y===0&&N.comma?r(N.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`):y<o.items.length-1&&r(N.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${a}`),N.comment&&(c.comment?c.comment+=`
`+N.comment:c.comment=N.comment),f=N.end;continue}!s&&n.options.strict&&Bt(g)&&r(g,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(y===0)N.comma&&r(N.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`);else if(N.comma||r(N.start,"MISSING_CHAR",`Missing , between ${a} items`),N.comment){let A="";e:for(let E of k)switch(E.type){case"comma":case"space":break;case"comment":A=E.source.substring(1);break e;default:break e}if(A){let E=c.items[c.items.length-1];pe(E)&&(E=E.value??E.key),E.comment?E.comment+=`
`+A:E.comment=A,N.comment=N.comment.substring(A.length+1)}}if(!s&&!v&&!N.found){let A=_?e(n,_,N,r):t(n,N.end,v,null,N,r);c.items.push(A),f=A.range[2],as(_)&&r(A.range,"BLOCK_IN_FLOW",ss)}else{n.atKey=!0;let A=N.end,E=g?e(n,g,N,r):t(n,A,k,null,N,r);as(g)&&r(E.range,"BLOCK_IN_FLOW",ss),n.atKey=!1;let I=pt(v??[],{flow:a,indicator:"map-value-ind",next:_,offset:E.range[2],onError:r,parentIndent:o.indent,startOnNewline:!1});if(I.found){if(!s&&!N.found&&n.options.strict){if(v)for(let z of v){if(z===I.found)break;if(z.type==="newline"){r(z,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}N.start<I.found.offset-1024&&r(I.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else _&&("source"in _&&_.source?.[0]===":"?r(_,"MISSING_CHAR",`Missing space after : in ${a}`):r(I.start,"MISSING_CHAR",`Missing , or : between ${a} items`));let K=_?e(n,_,I,r):I.found?t(n,I.end,v,null,I,r):null;K?as(_)&&r(K.range,"BLOCK_IN_FLOW",ss):I.comment&&(E.comment?E.comment+=`
`+I.comment:E.comment=I.comment);let R=new ke(E,K);if(n.options.keepSourceTokens&&(R.srcToken=b),s){let z=c;_r(n,z.items,E)&&r(A,"DUPLICATE_KEY","Map keys must be unique"),z.items.push(R)}else{let z=new _e(n.schema);z.flow=!0,z.items.push(R);let B=(K??E).range;z.range=[E.range[0],B[1],B[2]],c.items.push(z)}f=K?K.range[2]:I.end}}let u=s?"}":"]",[p,...m]=o.end,h=f;if(p?.source===u)h=p.offset+p.source.length;else{let y=a[0].toUpperCase()+a.substring(1),b=d?`${y} must end with a ${u}`:`${y} in block collection must be sufficiently indented and end with a ${u}`;r(f,d?"MISSING_CHAR":"BAD_INDENT",b),p&&p.source.length!==1&&m.unshift(p)}if(m.length>0){let y=ht(m,h,n.options.strict,r);y.comment&&(c.comment?c.comment+=`
`+y.comment:c.comment=y.comment),c.range=[o.offset,h,y.offset]}else c.range=[o.offset,h,h];return c}function ls(e,t,n,o,r,i){let s=n.type==="block-map"?wl(e,t,n,o,i):n.type==="block-seq"?xl(e,t,n,o,i):vl(e,t,n,o,i),a=s.constructor;return r==="!"||r===a.tagName?(s.tag=a.tagName,s):(r&&(s.tag=r),s)}function Sl(e,t,n,o,r){let i=o.tag,s=i?t.directives.tagName(i.source,u=>r(i,"TAG_RESOLVE_FAILED",u)):null;if(n.type==="block-seq"){let{anchor:u,newlineAfterProp:p}=o,m=u&&i?u.offset>i.offset?u:i:u??i;m&&(!p||p.offset<m.offset)&&r(m,"MISSING_CHAR","Missing newline after block sequence props")}let a=n.type==="block-map"?"map":n.type==="block-seq"?"seq":n.start.source==="{"?"map":"seq";if(!i||!s||s==="!"||s===_e.tagName&&a==="map"||s===Te.tagName&&a==="seq")return ls(e,t,n,r,s);let l=t.schema.tags.find(u=>u.tag===s&&u.collection===a);if(!l){let u=t.schema.knownTags[s];if(u?.collection===a)t.schema.tags.push(Object.assign({},u,{default:!1})),l=u;else return u?r(i,"BAD_COLLECTION_TYPE",`${u.tag} used for ${a} collection, but expects ${u.collection??"scalar"}`,!0):r(i,"TAG_RESOLVE_FAILED",`Unresolved tag: ${s}`,!0),ls(e,t,n,r,s)}let c=ls(e,t,n,r,s,l),d=l.resolve?.(c,u=>r(i,"TAG_RESOLVE_FAILED",u),t.options)??c,f=he(d)?d:new Q(d);return f.range=c.range,f.tag=s,l?.format&&(f.format=l.format),f}function cs(e,t,n){let o=t.offset,r=dp(t,e.options.strict,n);if(!r)return{value:"",type:null,comment:"",range:[o,o,o]};let i=r.mode===">"?Q.BLOCK_FOLDED:Q.BLOCK_LITERAL,s=t.source?fp(t.source):[],a=s.length;for(let h=s.length-1;h>=0;--h){let y=s[h][1];if(y===""||y==="\r")a=h;else break}if(a===0){let h=r.chomp==="+"&&s.length>0?`
`.repeat(Math.max(1,s.length-1)):"",y=o+r.length;return t.source&&(y+=t.source.length),{value:h,type:i,comment:r.comment,range:[o,y,y]}}let l=t.indent+r.indent,c=t.offset+r.length,d=0;for(let h=0;h<a;++h){let[y,b]=s[h];if(b===""||b==="\r")r.indent===0&&y.length>l&&(l=y.length);else{y.length<l&&n(c+y.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),r.indent===0&&(l=y.length),d=h,l===0&&!e.atRoot&&n(c,"BAD_INDENT","Block scalar values in collections must be indented");break}c+=y.length+b.length+1}for(let h=s.length-1;h>=a;--h)s[h][0].length>l&&(a=h+1);let f="",u="",p=!1;for(let h=0;h<d;++h)f+=s[h][0].slice(l)+`
`;for(let h=d;h<a;++h){let[y,b]=s[h];c+=y.length+b.length+1;let k=b[b.length-1]==="\r";if(k&&(b=b.slice(0,-1)),b&&y.length<l){let v=`Block scalar lines must not be less indented than their ${r.indent?"explicit indentation indicator":"first line"}`;n(c-b.length-(k?2:1),"BAD_INDENT",v),y=""}i===Q.BLOCK_LITERAL?(f+=u+y.slice(l)+b,u=`
`):y.length>l||b[0]==="	"?(u===" "?u=`
`:!p&&u===`
`&&(u=`

`),f+=u+y.slice(l)+b,u=`
`,p=!0):b===""?u===`
`?f+=`
`:u=`
`:(f+=u+b,u=" ",p=!1)}switch(r.chomp){case"-":break;case"+":for(let h=a;h<s.length;++h)f+=`
`+s[h][0].slice(l);f[f.length-1]!==`
`&&(f+=`
`);break;default:f+=`
`}let m=o+r.length+t.source.length;return{value:f,type:i,comment:r.comment,range:[o,m,m]}}function dp({offset:e,props:t},n,o){if(t[0].type!=="block-scalar-header")return o(t[0],"IMPOSSIBLE","Block scalar header not found"),null;let{source:r}=t[0],i=r[0],s=0,a="",l=-1;for(let u=1;u<r.length;++u){let p=r[u];if(!a&&(p==="-"||p==="+"))a=p;else{let m=Number(p);!s&&m?s=m:l===-1&&(l=e+u)}}l!==-1&&o(l,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${r}`);let c=!1,d="",f=r.length;for(let u=1;u<t.length;++u){let p=t[u];switch(p.type){case"space":c=!0;case"newline":f+=p.source.length;break;case"comment":n&&!c&&o(p,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),f+=p.source.length,d=p.source.substring(1);break;case"error":o(p,"UNEXPECTED_TOKEN",p.message),f+=p.source.length;break;default:{let m=`Unexpected token in block scalar header: ${p.type}`;o(p,"UNEXPECTED_TOKEN",m);let h=p.source;h&&typeof h=="string"&&(f+=h.length)}}}return{mode:i,indent:s,chomp:a,comment:d,length:f}}function fp(e){let t=e.split(/\n( *)/),n=t[0],o=n.match(/^( *)/),i=[o?.[1]?[o[1],n.slice(o[1].length)]:["",n]];for(let s=1;s<t.length;s+=2)i.push([t[s],t[s+1]]);return i}function us(e,t,n){let{offset:o,type:r,source:i,end:s}=e,a,l,c=(u,p,m)=>n(o+u,p,m);switch(r){case"scalar":a=Q.PLAIN,l=pp(i,c);break;case"single-quoted-scalar":a=Q.QUOTE_SINGLE,l=hp(i,c);break;case"double-quoted-scalar":a=Q.QUOTE_DOUBLE,l=mp(i,c);break;default:return n(e,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${r}`),{value:"",type:null,comment:"",range:[o,o+i.length,o+i.length]}}let d=o+i.length,f=ht(s,d,t,n);return{value:l,type:a,comment:f.comment,range:[o,d,f.offset]}}function pp(e,t){let n="";switch(e[0]){case"	":n="a tab character";break;case",":n="flow indicator character ,";break;case"%":n="directive indicator character %";break;case"|":case">":{n=`block scalar indicator ${e[0]}`;break}case"@":case"`":{n=`reserved character ${e[0]}`;break}}return n&&t(0,"BAD_SCALAR_START",`Plain value cannot start with ${n}`),kl(e)}function hp(e,t){return(e[e.length-1]!=="'"||e.length===1)&&t(e.length,"MISSING_CHAR","Missing closing 'quote"),kl(e.slice(1,-1)).replace(/''/g,"'")}function kl(e){let t=/(.*?)\r?\n/sy,n=t.exec(e);if(!n)return e;let o,r;try{o=new RegExp("(?<![ 	])[ 	]+$"),r=new RegExp("^[ 	]+|(?<![ 	])[ 	]+$","g")}catch{o=/[ \t]+$/,r=/^[ \t]+|[ \t]+$/g}let i=n[1].replace(o,""),s=" ",a=t.lastIndex;for(;n=t.exec(e);){let c=n[1].replace(r,"");c===""?s===`
`?i+=s:s=`
`:(i+=s+c,s=" "),a=t.lastIndex}let l=/[ \t]*(.*)/sy;return l.lastIndex=a,n=l.exec(e),i+s+(n?.[1]??"")}function mp(e,t){let n="";for(let o=1;o<e.length-1;++o){let r=e[o];if(!(r==="\r"&&e[o+1]===`
`))if(r===`
`){let{fold:i,offset:s}=gp(e,o);n+=i,o=s}else if(r==="\\"){let i=e[++o],s=yp[i];if(s)n+=s;else if(i===`
`)for(i=e[o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="\r"&&e[o+1]===`
`)for(i=e[++o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="x"||i==="u"||i==="U"){let a=i==="x"?2:i==="u"?4:8;n+=bp(e,o+1,a,t),o+=a}else{let a=e.substr(o-1,2);t(o-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),n+=a}}else if(r===" "||r==="	"){let i=o,s=e[o+1];for(;s===" "||s==="	";)s=e[++o+1];s!==`
`&&!(s==="\r"&&e[o+2]===`
`)&&(n+=o>i?e.slice(i,o+1):r)}else n+=r}return(e[e.length-1]!=='"'||e.length===1)&&t(e.length,"MISSING_CHAR",'Missing closing "quote'),n}function gp(e,t){let n="",o=e[t+1];for(;(o===" "||o==="	"||o===`
`||o==="\r")&&!(o==="\r"&&e[t+2]!==`
`);)o===`
`&&(n+=`
`),t+=1,o=e[t+1];return n||(n=" "),{fold:n,offset:t}}var yp={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"\x85",_:"\xA0",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function bp(e,t,n,o){let r=e.substr(t,n),s=r.length===n&&/^[0-9a-fA-F]+$/.test(r)?parseInt(r,16):NaN;try{return String.fromCodePoint(s)}catch{let a=e.substr(t-2,n+2);return o(t-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),a}}function ds(e,t,n,o){let{value:r,type:i,comment:s,range:a}=t.type==="block-scalar"?cs(e,t,o):us(t,e.options.strict,o),l=n?e.directives.tagName(n.source,f=>o(n,"TAG_RESOLVE_FAILED",f)):null,c;e.options.stringKeys&&e.atKey?c=e.schema[Ve]:l?c=wp(e.schema,r,l,n,o):t.type==="scalar"?c=xp(e,r,t,o):c=e.schema[Ve];let d;try{let f=c.resolve(r,u=>o(n??t,"TAG_RESOLVE_FAILED",u),e.options);d=ue(f)?f:new Q(f)}catch(f){let u=f instanceof Error?f.message:String(f);o(n??t,"TAG_RESOLVE_FAILED",u),d=new Q(r)}return d.range=a,d.source=r,i&&(d.type=i),l&&(d.tag=l),c.format&&(d.format=c.format),s&&(d.comment=s),d}function wp(e,t,n,o,r){if(n==="!")return e[Ve];let i=[];for(let a of e.tags)if(!a.collection&&a.tag===n)if(a.default&&a.test)i.push(a);else return a;for(let a of i)if(a.test?.test(t))return a;let s=e.knownTags[n];return s&&!s.collection?(e.tags.push(Object.assign({},s,{default:!1,test:void 0})),s):(r(o,"TAG_RESOLVE_FAILED",`Unresolved tag: ${n}`,n!=="tag:yaml.org,2002:str"),e[Ve])}function xp({atKey:e,directives:t,schema:n},o,r,i){let s=n.tags.find(a=>(a.default===!0||e&&a.default==="key")&&a.test?.test(o))||n[Ve];if(n.compat){let a=n.compat.find(l=>l.default&&l.test?.test(o))??n[Ve];if(s.tag!==a.tag){let l=t.tagString(s.tag),c=t.tagString(a.tag),d=`Value may be parsed as either ${l} or ${c}`;i(r,"TAG_RESOLVE_FAILED",d,!0)}}return s}function Nl(e,t,n){if(t){n??(n=t.length);for(let o=n-1;o>=0;--o){let r=t[o];switch(r.type){case"space":case"comment":case"newline":e-=r.source.length;continue}for(r=t[++o];r?.type==="space";)e+=r.source.length,r=t[++o];break}}return e}var vp={composeNode:fs,composeEmptyNode:Er};function fs(e,t,n,o){let r=e.atKey,{spaceBefore:i,comment:s,anchor:a,tag:l}=n,c,d=!0;switch(t.type){case"alias":c=Sp(e,t,o),(a||l)&&o(t,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":c=ds(e,t,l,o),a&&(c.anchor=a.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{c=Sl(vp,e,t,n,o),a&&(c.anchor=a.source.substring(1))}catch(f){let u=f instanceof Error?f.message:String(f);o(t,"RESOURCE_EXHAUSTION",u)}break;default:{let f=t.type==="error"?t.message:`Unsupported token (type: ${t.type})`;o(t,"UNEXPECTED_TOKEN",f),d=!1}}return c??(c=Er(e,t.offset,void 0,null,n,o)),a&&c.anchor===""&&o(a,"BAD_ALIAS","Anchor cannot be an empty string"),r&&e.options.stringKeys&&(!ue(c)||typeof c.value!="string"||c.tag&&c.tag!=="tag:yaml.org,2002:str")&&o(l??t,"NON_STRING_KEY","With stringKeys, all keys must be strings"),i&&(c.spaceBefore=!0),s&&(t.type==="scalar"&&t.source===""?c.comment=s:c.commentBefore=s),e.options.keepSourceTokens&&d&&(c.srcToken=t),c}function Er(e,t,n,o,{spaceBefore:r,comment:i,anchor:s,tag:a,end:l},c){let d={type:"scalar",offset:Nl(t,n,o),indent:-1,source:""},f=ds(e,d,a,c);return s&&(f.anchor=s.source.substring(1),f.anchor===""&&c(s,"BAD_ALIAS","Anchor cannot be an empty string")),r&&(f.spaceBefore=!0),i&&(f.comment=i,f.range[2]=l),f}function Sp({options:e},{offset:t,source:n,end:o},r){let i=new Nt(n.substring(1));i.source===""&&r(t,"BAD_ALIAS","Alias cannot be an empty string"),i.source.endsWith(":")&&r(t+n.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);let s=t+n.length,a=ht(o,s,e.strict,r);return i.range=[t,s,a.offset],a.comment&&(i.comment=a.comment),i}function _l(e,t,{offset:n,start:o,value:r,end:i},s){let a=Object.assign({_directives:t},e),l=new zt(void 0,a),c={atKey:!1,atRoot:!0,directives:l.directives,options:l.options,schema:l.schema},d=pt(o,{indicator:"doc-start",next:r??i?.[0],offset:n,onError:s,parentIndent:0,startOnNewline:!0});d.found&&(l.directives.docStart=!0,r&&(r.type==="block-map"||r.type==="block-seq")&&!d.hasNewline&&s(d.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),l.contents=r?fs(c,r,d,s):Er(c,d.end,o,null,d,s);let f=l.contents.range[2],u=ht(i,f,!1,s);return u.comment&&(l.comment=u.comment),l.range=[n,f,u.offset],l}function wo(e){if(typeof e=="number")return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:t,source:n}=e;return[t,t+(typeof n=="string"?n.length:1)]}function El(e){let t="",n=!1,o=!1;for(let r=0;r<e.length;++r){let i=e[r];switch(i[0]){case"#":t+=(t===""?"":o?`

`:`
`)+(i.substring(1)||" "),n=!0,o=!1;break;case"%":e[r+1]?.[0]!=="#"&&(r+=1),n=!1;break;default:n||(o=!0),n=!1}}return{comment:t,afterEmptyLine:o}}var xo=class{constructor(t={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(n,o,r,i)=>{let s=wo(n);i?this.warnings.push(new yo(s,o,r)):this.errors.push(new nt(s,o,r))},this.directives=new dt({version:t.version||"1.2"}),this.options=t}decorate(t,n){let{comment:o,afterEmptyLine:r}=El(this.prelude);if(o){let i=t.contents;if(n)t.comment=t.comment?`${t.comment}
${o}`:o;else if(r||t.directives.docStart||!i)t.commentBefore=o;else if(ye(i)&&!i.flow&&i.items.length>0){let s=i.items[0];pe(s)&&(s=s.key);let a=s.commentBefore;s.commentBefore=a?`${o}
${a}`:o}else{let s=i.commentBefore;i.commentBefore=s?`${o}
${s}`:o}}if(n){for(let i=0;i<this.errors.length;++i)t.errors.push(this.errors[i]);for(let i=0;i<this.warnings.length;++i)t.warnings.push(this.warnings[i])}else t.errors=this.errors,t.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:El(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(t,n=!1,o=-1){for(let r of t)yield*this.next(r);yield*this.end(n,o)}*next(t){switch(t.type){case"directive":this.directives.add(t.source,(n,o,r)=>{let i=wo(t);i[0]+=n,this.onError(i,"BAD_DIRECTIVE",o,r)}),this.prelude.push(t.source),this.atDirectives=!0;break;case"document":{let n=_l(this.options,this.directives,t,this.onError);this.atDirectives&&!n.directives.docStart&&this.onError(t,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(n,!1),this.doc&&(yield this.doc),this.doc=n,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(t.source);break;case"error":{let n=t.source?`${t.message}: ${JSON.stringify(t.source)}`:t.message,o=new nt(wo(t),"UNEXPECTED_TOKEN",n);this.atDirectives||!this.doc?this.errors.push(o):this.doc.errors.push(o);break}case"doc-end":{if(!this.doc){let o="Unexpected doc-end without preceding document";this.errors.push(new nt(wo(t),"UNEXPECTED_TOKEN",o));break}this.doc.directives.docEnd=!0;let n=ht(t.end,t.offset+t.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),n.comment){let o=this.doc.comment;this.doc.comment=o?`${o}
${n.comment}`:n.comment}this.doc.range[2]=n.offset;break}default:this.errors.push(new nt(wo(t),"UNEXPECTED_TOKEN",`Unsupported token ${t.type}`))}}*end(t=!1,n=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(t){let o=Object.assign({_directives:this.directives},this.options),r=new zt(void 0,o);this.atDirectives&&this.onError(n,"MISSING_CHAR","Missing directives-end indicator line"),r.range=[0,n,n],this.decorate(r,!1),yield r}}};var ps=Symbol("break visit"),kp=Symbol("skip children"),Cl=Symbol("remove item");function tn(e,t){"type"in e&&e.type==="document"&&(e={start:e.start,value:e.value}),Al(Object.freeze([]),e,t)}tn.BREAK=ps;tn.SKIP=kp;tn.REMOVE=Cl;tn.itemAtPath=(e,t)=>{let n=e;for(let[o,r]of t){let i=n?.[o];if(i&&"items"in i)n=i.items[r];else return}return n};tn.parentCollection=(e,t)=>{let n=tn.itemAtPath(e,t.slice(0,-1)),o=t[t.length-1][0],r=n?.[o];if(r&&"items"in r)return r;throw new Error("Parent collection not found")};function Al(e,t,n){let o=n(t,e);if(typeof o=="symbol")return o;for(let r of["key","value"]){let i=t[r];if(i&&"items"in i){for(let s=0;s<i.items.length;++s){let a=Al(Object.freeze(e.concat([[r,s]])),i.items[s],n);if(typeof a=="number")s=a-1;else{if(a===ps)return ps;a===Cl&&(i.items.splice(s,1),s-=1)}}typeof o=="function"&&r==="key"&&(o=o(t,e))}}return typeof o=="function"?o(t,e):o}var hs="\uFEFF",ms="",gs="",Cr="";function Ml(e){switch(e){case hs:return"byte-order-mark";case ms:return"doc-mode";case gs:return"flow-error-end";case Cr:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(e[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function ot(e){switch(e){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}var Il=new Set("0123456789ABCDEFabcdef"),_p=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),Ar=new Set(",[]{}"),Ep=new Set(` ,[]{}
\r	`),ys=e=>!e||Ep.has(e),vo=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(t,n=!1){if(t){if(typeof t!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+t:t,this.lineEndPos=null}this.atEnd=!n;let o=this.next??"stream";for(;o&&(n||this.hasChars(1));)o=yield*this.parseNext(o)}atLineEnd(){let t=this.pos,n=this.buffer[t];for(;n===" "||n==="	";)n=this.buffer[++t];return!n||n==="#"||n===`
`?!0:n==="\r"?this.buffer[t+1]===`
`:!1}charAt(t){return this.buffer[this.pos+t]}continueScalar(t){let n=this.buffer[t];if(this.indentNext>0){let o=0;for(;n===" ";)n=this.buffer[++o+t];if(n==="\r"){let r=this.buffer[o+t+1];if(r===`
`||!r&&!this.atEnd)return t+o+1}return n===`
`||o>=this.indentNext||!n&&!this.atEnd?t+o:-1}if(n==="-"||n==="."){let o=this.buffer.substr(t,3);if((o==="---"||o==="...")&&ot(this.buffer[t+3]))return-1}return t}getLine(){let t=this.lineEndPos;return(typeof t!="number"||t!==-1&&t<this.pos)&&(t=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=t),t===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[t-1]==="\r"&&(t-=1),this.buffer.substring(this.pos,t))}hasChars(t){return this.pos+t<=this.buffer.length}setNext(t){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=t,null}peek(t){return this.buffer.substr(this.pos,t)}*parseNext(t){switch(t){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let t=this.getLine();if(t===null)return this.setNext("stream");if(t[0]===hs&&(yield*this.pushCount(1),t=t.substring(1)),t[0]==="%"){let n=t.length,o=t.indexOf("#");for(;o!==-1;){let i=t[o-1];if(i===" "||i==="	"){n=o-1;break}else o=t.indexOf("#",o+1)}for(;;){let i=t[n-1];if(i===" "||i==="	")n-=1;else break}let r=(yield*this.pushCount(n))+(yield*this.pushSpaces(!0));return yield*this.pushCount(t.length-r),this.pushNewline(),"stream"}if(this.atLineEnd()){let n=yield*this.pushSpaces(!0);return yield*this.pushCount(t.length-n),yield*this.pushNewline(),"stream"}return yield ms,yield*this.parseLineStart()}*parseLineStart(){let t=this.charAt(0);if(!t&&!this.atEnd)return this.setNext("line-start");if(t==="-"||t==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");let n=this.peek(3);if((n==="---"||n==="...")&&ot(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,n==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!ot(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[t,n]=this.peek(2);if(!n&&!this.atEnd)return this.setNext("block-start");if((t==="-"||t==="?"||t===":")&&ot(n)){let o=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=o,"block-start"}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);let t=this.getLine();if(t===null)return this.setNext("doc");let n=yield*this.pushIndicators();switch(t[n]){case"#":yield*this.pushCount(t.length-n);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(ys),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return n+=yield*this.parseBlockScalarHeader(),n+=yield*this.pushSpaces(!0),yield*this.pushCount(t.length-n),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let t,n,o=-1;do t=yield*this.pushNewline(),t>0?(n=yield*this.pushSpaces(!1),this.indentValue=o=n):n=0,n+=yield*this.pushSpaces(!0);while(t+n>0);let r=this.getLine();if(r===null)return this.setNext("flow");if((o!==-1&&o<this.indentNext&&r[0]!=="#"||o===0&&(r.startsWith("---")||r.startsWith("..."))&&ot(r[3]))&&!(o===this.indentNext-1&&this.flowLevel===1&&(r[0]==="]"||r[0]==="}")))return this.flowLevel=0,yield gs,yield*this.parseLineStart();let i=0;for(;r[i]===",";)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),r[i]){case void 0:return"flow";case"#":return yield*this.pushCount(r.length-i),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(ys),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{let s=this.charAt(1);if(this.flowKey||ot(s)||s===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let t=this.charAt(0),n=this.buffer.indexOf(t,this.pos+1);if(t==="'")for(;n!==-1&&this.buffer[n+1]==="'";)n=this.buffer.indexOf("'",n+2);else for(;n!==-1;){let i=0;for(;this.buffer[n-1-i]==="\\";)i+=1;if(i%2===0)break;n=this.buffer.indexOf('"',n+1)}let o=this.buffer.substring(0,n),r=o.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){let i=this.continueScalar(r+1);if(i===-1)break;r=o.indexOf(`
`,i)}r!==-1&&(n=r-(o[r-1]==="\r"?2:1))}if(n===-1){if(!this.atEnd)return this.setNext("quoted-scalar");n=this.buffer.length}return yield*this.pushToIndex(n+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let t=this.pos;for(;;){let n=this.buffer[++t];if(n==="+")this.blockScalarKeep=!0;else if(n>"0"&&n<="9")this.blockScalarIndent=Number(n)-1;else if(n!=="-")break}return yield*this.pushUntil(n=>ot(n)||n==="#")}*parseBlockScalar(){let t=this.pos-1,n=0,o;e:for(let i=this.pos;o=this.buffer[i];++i)switch(o){case" ":n+=1;break;case`
`:t=i,n=0;break;case"\r":{let s=this.buffer[i+1];if(!s&&!this.atEnd)return this.setNext("block-scalar");if(s===`
`)break}default:break e}if(!o&&!this.atEnd)return this.setNext("block-scalar");if(n>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=n:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let i=this.continueScalar(t+1);if(i===-1)break;t=this.buffer.indexOf(`
`,i)}while(t!==-1);if(t===-1){if(!this.atEnd)return this.setNext("block-scalar");t=this.buffer.length}}let r=t+1;for(o=this.buffer[r];o===" ";)o=this.buffer[++r];if(o==="	"){for(;o==="	"||o===" "||o==="\r"||o===`
`;)o=this.buffer[++r];t=r-1}else if(!this.blockScalarKeep)do{let i=t-1,s=this.buffer[i];s==="\r"&&(s=this.buffer[--i]);let a=i;for(;s===" ";)s=this.buffer[--i];if(s===`
`&&i>=this.pos&&i+1+n>a)t=i;else break}while(!0);return yield Cr,yield*this.pushToIndex(t+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let t=this.flowLevel>0,n=this.pos-1,o=this.pos-1,r;for(;r=this.buffer[++o];)if(r===":"){let i=this.buffer[o+1];if(ot(i)||t&&Ar.has(i))break;n=o}else if(ot(r)){let i=this.buffer[o+1];if(r==="\r"&&(i===`
`?(o+=1,r=`
`,i=this.buffer[o+1]):n=o),i==="#"||t&&Ar.has(i))break;if(r===`
`){let s=this.continueScalar(o+1);if(s===-1)break;o=Math.max(o,s-2)}}else{if(t&&Ar.has(r))break;n=o}return!r&&!this.atEnd?this.setNext("plain-scalar"):(yield Cr,yield*this.pushToIndex(n+1,!0),t?"flow":"doc")}*pushCount(t){return t>0?(yield this.buffer.substr(this.pos,t),this.pos+=t,t):0}*pushToIndex(t,n){let o=this.buffer.slice(this.pos,t);return o?(yield o,this.pos+=o.length,o.length):(n&&(yield""),0)}*pushIndicators(){let t=0;e:for(;;){switch(this.charAt(0)){case"!":t+=yield*this.pushTag(),t+=yield*this.pushSpaces(!0);continue e;case"&":t+=yield*this.pushUntil(ys),t+=yield*this.pushSpaces(!0);continue e;case"-":case"?":case":":{let n=this.flowLevel>0,o=this.charAt(1);if(ot(o)||n&&Ar.has(o)){n?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,t+=yield*this.pushCount(1),t+=yield*this.pushSpaces(!0);continue e}}}break e}return t}*pushTag(){if(this.charAt(1)==="<"){let t=this.pos+2,n=this.buffer[t];for(;!ot(n)&&n!==">";)n=this.buffer[++t];return yield*this.pushToIndex(n===">"?t+1:t,!1)}else{let t=this.pos+1,n=this.buffer[t];for(;n;)if(_p.has(n))n=this.buffer[++t];else if(n==="%"&&Il.has(this.buffer[t+1])&&Il.has(this.buffer[t+2]))n=this.buffer[t+=3];else break;return yield*this.pushToIndex(t,!1)}}*pushNewline(){let t=this.buffer[this.pos];return t===`
`?yield*this.pushCount(1):t==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(t){let n=this.pos-1,o;do o=this.buffer[++n];while(o===" "||t&&o==="	");let r=n-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=n),r}*pushUntil(t){let n=this.pos,o=this.buffer[n];for(;!t(o);)o=this.buffer[++n];return yield*this.pushToIndex(n,!1)}};var So=class{constructor(){this.lineStarts=[],this.addNewLine=t=>this.lineStarts.push(t),this.linePos=t=>{let n=0,o=this.lineStarts.length;for(;n<o;){let i=n+o>>1;this.lineStarts[i]<t?n=i+1:o=i}if(this.lineStarts[n]===t)return{line:n+1,col:1};if(n===0)return{line:0,col:t};let r=this.lineStarts[n-1];return{line:n,col:t-r+1}}}};function Vt(e,t){for(let n=0;n<e.length;++n)if(e[n].type===t)return!0;return!1}function Tl(e){for(let t=0;t<e.length;++t)switch(e[t].type){case"space":case"comment":case"newline":break;default:return t}return-1}function Dl(e){switch(e?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function Mr(e){switch(e.type){case"document":return e.start;case"block-map":{let t=e.items[e.items.length-1];return t.sep??t.start}case"block-seq":return e.items[e.items.length-1].start;default:return[]}}function On(e){if(e.length===0)return[];let t=e.length;e:for(;--t>=0;)switch(e[t].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;e[++t]?.type==="space";);return e.splice(t,e.length)}function Ir(e,t){if(t.length<1e5)Array.prototype.push.apply(e,t);else for(let n=0;n<t.length;++n)e.push(t[n])}function Ol(e){if(e.start.type==="flow-seq-start")for(let t of e.items)t.sep&&!t.value&&!Vt(t.start,"explicit-key-ind")&&!Vt(t.sep,"map-value-ind")&&(t.key&&(t.value=t.key),delete t.key,Dl(t.value)?t.value.end?Ir(t.value.end,t.sep):t.value.end=t.sep:Ir(t.start,t.sep),delete t.sep)}var ko=class{constructor(t){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new vo,this.onNewLine=t}*parse(t,n=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let o of this.lexer.lex(t,n))yield*this.next(o);n||(yield*this.end())}*next(t){if(this.source=t,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=t.length;return}let n=Ml(t);if(n)if(n==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=n,yield*this.step(),n){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+t.length);break;case"space":this.atNewLine&&t[0]===" "&&(this.indent+=t.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=t.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=t.length}else{let o=`Not a YAML token: ${t}`;yield*this.pop({type:"error",offset:this.offset,message:o,source:t}),this.offset+=t.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let t=this.peek(1);if(this.type==="doc-end"&&t?.type!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!t)return yield*this.stream();switch(t.type){case"document":return yield*this.document(t);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(t);case"block-scalar":return yield*this.blockScalar(t);case"block-map":return yield*this.blockMap(t);case"block-seq":return yield*this.blockSequence(t);case"flow-collection":return yield*this.flowCollection(t);case"doc-end":return yield*this.documentEnd(t)}yield*this.pop()}peek(t){return this.stack[this.stack.length-t]}*pop(t){let n=t??this.stack.pop();if(!n)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield n;else{let o=this.peek(1);switch(n.type==="block-scalar"?n.indent="indent"in o?o.indent:0:n.type==="flow-collection"&&o.type==="document"&&(n.indent=0),n.type==="flow-collection"&&Ol(n),o.type){case"document":o.value=n;break;case"block-scalar":o.props.push(n);break;case"block-map":{let r=o.items[o.items.length-1];if(r.value){o.items.push({start:[],key:n,sep:[]}),this.onKeyLine=!0;return}else if(r.sep)r.value=n;else{Object.assign(r,{key:n,sep:[]}),this.onKeyLine=!r.explicitKey;return}break}case"block-seq":{let r=o.items[o.items.length-1];r.value?o.items.push({start:[],value:n}):r.value=n;break}case"flow-collection":{let r=o.items[o.items.length-1];!r||r.value?o.items.push({start:[],key:n,sep:[]}):r.sep?r.value=n:Object.assign(r,{key:n,sep:[]});return}default:yield*this.pop(),yield*this.pop(n)}if((o.type==="document"||o.type==="block-map"||o.type==="block-seq")&&(n.type==="block-map"||n.type==="block-seq")){let r=n.items[n.items.length-1];r&&!r.sep&&!r.value&&r.start.length>0&&Tl(r.start)===-1&&(n.indent===0||r.start.every(i=>i.type!=="comment"||i.indent<n.indent))&&(o.type==="document"?o.end=r.start:o.items.push({start:r.start}),n.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{let t={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&t.start.push(this.sourceToken),this.stack.push(t);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(t){if(t.value)return yield*this.lineEnd(t);switch(this.type){case"doc-start":{Tl(t.start)!==-1?(yield*this.pop(),yield*this.step()):t.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":t.start.push(this.sourceToken);return}let n=this.startBlockValue(t);n?this.stack.push(n):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(t){if(this.type==="map-value-ind"){let n=Mr(this.peek(2)),o=On(n),r;t.end?(r=t.end,r.push(this.sourceToken),delete t.end):r=[this.sourceToken];let i={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:o,key:t,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(t)}*blockScalar(t){switch(this.type){case"space":case"comment":case"newline":t.props.push(this.sourceToken);return;case"scalar":if(t.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,n.value){let o="end"in n.value?n.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else if(n.sep)n.sep.push(this.sourceToken);else{if(this.atIndentedComment(n.start,t.indent)){let r=t.items[t.items.length-2]?.value?.end;if(Array.isArray(r)){Ir(r,n.start),r.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return}if(this.indent>=t.indent){let o=!this.onKeyLine&&this.indent===t.indent,r=o&&(n.sep||n.explicitKey)&&this.type!=="seq-item-ind",i=[];if(r&&n.sep&&!n.value){let s=[];for(let a=0;a<n.sep.length;++a){let l=n.sep[a];switch(l.type){case"newline":s.push(a);break;case"space":break;case"comment":l.indent>t.indent&&(s.length=0);break;default:s.length=0}}s.length>=2&&(i=n.sep.splice(s[1]))}switch(this.type){case"anchor":case"tag":r||n.value?(i.push(this.sourceToken),t.items.push({start:i}),this.onKeyLine=!0):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"explicit-key-ind":!n.sep&&!n.explicitKey?(n.start.push(this.sourceToken),n.explicitKey=!0):r||n.value?(i.push(this.sourceToken),t.items.push({start:i,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(n.explicitKey)if(n.sep)if(n.value)t.items.push({start:[],key:null,sep:[this.sourceToken]});else if(Vt(n.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(Dl(n.key)&&!Vt(n.sep,"newline")){let s=On(n.start),a=n.key,l=n.sep;l.push(this.sourceToken),delete n.key,delete n.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:a,sep:l}]})}else i.length>0?n.sep=n.sep.concat(i,this.sourceToken):n.sep.push(this.sourceToken);else if(Vt(n.start,"newline"))Object.assign(n,{key:null,sep:[this.sourceToken]});else{let s=On(n.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:null,sep:[this.sourceToken]}]})}else n.sep?n.value||r?t.items.push({start:i,key:null,sep:[this.sourceToken]}):Vt(n.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let s=this.flowScalar(this.type);r||n.value?(t.items.push({start:i,key:s,sep:[]}),this.onKeyLine=!0):n.sep?this.stack.push(s):(Object.assign(n,{key:s,sep:[]}),this.onKeyLine=!0);return}default:{let s=this.startBlockValue(t);if(s){if(s.type==="block-seq"){if(!n.explicitKey&&n.sep&&!Vt(n.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else o&&t.items.push({start:i});this.stack.push(s);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(n.value){let o="end"in n.value?n.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(n.start,t.indent)){let r=t.items[t.items.length-2]?.value?.end;if(Array.isArray(r)){Ir(r,n.start),r.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return;case"anchor":case"tag":if(n.value||this.indent<=t.indent)break;n.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==t.indent)break;n.value||Vt(n.start,"seq-item-ind")?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return}if(this.indent>t.indent){let o=this.startBlockValue(t);if(o){this.stack.push(o);return}}yield*this.pop(),yield*this.step()}*flowCollection(t){let n=t.items[t.items.length-1];if(this.type==="flow-error-end"){let o;do yield*this.pop(),o=this.peek(1);while(o?.type==="flow-collection")}else if(t.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!n||n.sep?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return;case"map-value-ind":!n||n.value?t.items.push({start:[],key:null,sep:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!n||n.value?t.items.push({start:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let r=this.flowScalar(this.type);!n||n.value?t.items.push({start:[],key:r,sep:[]}):n.sep?this.stack.push(r):Object.assign(n,{key:r,sep:[]});return}case"flow-map-end":case"flow-seq-end":t.end.push(this.sourceToken);return}let o=this.startBlockValue(t);o?this.stack.push(o):(yield*this.pop(),yield*this.step())}else{let o=this.peek(2);if(o.type==="block-map"&&(this.type==="map-value-ind"&&o.indent===t.indent||this.type==="newline"&&!o.items[o.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&o.type!=="flow-collection"){let r=Mr(o),i=On(r);Ol(t);let s=t.end.splice(1,t.end.length);s.push(this.sourceToken);let a={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:i,key:t,sep:s}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=a}else yield*this.lineEnd(t)}}flowScalar(t){if(this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}return{type:t,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(t){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;let n=Mr(t),o=On(n);return o.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;let n=Mr(t),o=On(n);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(t,n){return this.type!=="comment"||this.indent<=n?!1:t.every(o=>o.type==="newline"||o.type==="space")}*documentEnd(t){this.type!=="doc-mode"&&(t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(t){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function Cp(e){let t=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||t&&new So||null,prettyErrors:t}}function Pl(e,t={}){let{lineCounter:n,prettyErrors:o}=Cp(t),r=new ko(n?.addNewLine),i=new xo(t),s=null;for(let a of i.compose(r.parse(e),!0,e.length))if(!s)s=a;else if(s.options.logLevel!=="silent"){s.errors.push(new nt(a.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return o&&n&&(s.errors.forEach(is(e,n)),s.warnings.forEach(is(e,n))),s}function bs(e,t,n){let o;typeof t=="function"?o=t:n===void 0&&t&&typeof t=="object"&&(n=t);let r=Pl(e,n);if(!r)return null;if(r.warnings.forEach(i=>ar(r.options.logLevel,i)),r.errors.length>0){if(r.options.logLevel!=="silent")throw r.errors[0];r.errors=[]}return r.toJS(Object.assign({reviver:o},n))}var $=require("react/jsx-runtime"),D=require("react");function Ne(e){if(typeof e=="string"||typeof e=="number")return""+e;let t="";if(Array.isArray(e))for(let n=0,o;n<e.length;n++)(o=Ne(e[n]))!==""&&(t+=(t&&" ")+o);else for(let n in e)e[n]&&(t+=(t&&" ")+n);return t}var Mp={value:()=>{}};function nn(){for(var e=0,t=arguments.length,n={},o;e<t;++e){if(!(o=arguments[e]+"")||o in n||/[\s.]/.test(o))throw new Error("illegal type: "+o);n[o]=[]}return new Tr(n)}function Tr(e){this._=e}function Ip(e,t){return e.trim().split(/^|\s+/).map(function(n){var o="",r=n.indexOf(".");if(r>=0&&(o=n.slice(r+1),n=n.slice(0,r)),n&&!t.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:o}})}Tr.prototype=nn.prototype={constructor:Tr,on:function(e,t){var n=this._,o=Ip(e+"",n),r,i=-1,s=o.length;if(arguments.length<2){for(;++i<s;)if((r=(e=o[i]).type)&&(r=Tp(n[r],e.name)))return r;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++i<s;)if(r=(e=o[i]).type)n[r]=$l(n[r],e.name,t);else if(t==null)for(r in n)n[r]=$l(n[r],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new Tr(e)},call:function(e,t){if((r=arguments.length-2)>0)for(var n=new Array(r),o=0,r,i;o<r;++o)n[o]=arguments[o+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],o=0,r=i.length;o<r;++o)i[o].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var o=this._[e],r=0,i=o.length;r<i;++r)o[r].value.apply(t,n)}};function Tp(e,t){for(var n=0,o=e.length,r;n<o;++n)if((r=e[n]).name===t)return r.value}function $l(e,t,n){for(var o=0,r=e.length;o<r;++o)if(e[o].name===t){e[o]=Mp,e=e.slice(0,o).concat(e.slice(o+1));break}return n!=null&&e.push({name:t,value:n}),e}var ws="http://www.w3.org/1999/xhtml",Ll={svg:"http://www.w3.org/2000/svg",xhtml:ws,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function No(e){var t=e+="",n=t.indexOf(":");return n>=0&&(t=e.slice(0,n))!=="xmlns"&&(e=e.slice(n+1)),Ll.hasOwnProperty(t)?{space:Ll[t],local:e}:e}function Op(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===ws&&t.documentElement.namespaceURI===ws?t.createElement(e):t.createElementNS(n,e)}}function Dp(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function Rl(e){var t=No(e);return(t.local?Dp:Op)(t)}function Pp(){}function Dr(e){return e==null?Pp:function(){return this.querySelector(e)}}function $p(e){typeof e!="function"&&(e=Dr(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=new Array(s),l,c,d=0;d<s;++d)(l=i[d])&&(c=e.call(l,l.__data__,d,i))&&("__data__"in l&&(c.__data__=l.__data__),a[d]=c);return new Fe(o,this._parents)}function Lp(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function Rp(){return[]}function vs(e){return e==null?Rp:function(){return this.querySelectorAll(e)}}function Hp(e){return function(){return Lp(e.apply(this,arguments))}}function zp(e){typeof e=="function"?e=Hp(e):e=vs(e);for(var t=this._groups,n=t.length,o=[],r=[],i=0;i<n;++i)for(var s=t[i],a=s.length,l,c=0;c<a;++c)(l=s[c])&&(o.push(e.call(l,l.__data__,c,s)),r.push(l));return new Fe(o,r)}function Ss(e){return function(){return this.matches(e)}}function Hl(e){return function(t){return t.matches(e)}}var Bp=Array.prototype.find;function Vp(e){return function(){return Bp.call(this.children,e)}}function Fp(){return this.firstElementChild}function Kp(e){return this.select(e==null?Fp:Vp(typeof e=="function"?e:Hl(e)))}var qp=Array.prototype.filter;function Yp(){return Array.from(this.children)}function Wp(e){return function(){return qp.call(this.children,e)}}function Up(e){return this.selectAll(e==null?Yp:Wp(typeof e=="function"?e:Hl(e)))}function jp(e){typeof e!="function"&&(e=Ss(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=[],l,c=0;c<s;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&a.push(l);return new Fe(o,this._parents)}function zl(e){return new Array(e.length)}function Xp(){return new Fe(this._enter||this._groups.map(zl),this._parents)}function Or(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}Or.prototype={constructor:Or,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function Gp(e){return function(){return e}}function Zp(e,t,n,o,r,i){for(var s=0,a,l=t.length,c=i.length;s<c;++s)(a=t[s])?(a.__data__=i[s],o[s]=a):n[s]=new Or(e,i[s]);for(;s<l;++s)(a=t[s])&&(r[s]=a)}function Jp(e,t,n,o,r,i,s){var a,l,c=new Map,d=t.length,f=i.length,u=new Array(d),p;for(a=0;a<d;++a)(l=t[a])&&(u[a]=p=s.call(l,l.__data__,a,t)+"",c.has(p)?r[a]=l:c.set(p,l));for(a=0;a<f;++a)p=s.call(e,i[a],a,i)+"",(l=c.get(p))?(o[a]=l,l.__data__=i[a],c.delete(p)):n[a]=new Or(e,i[a]);for(a=0;a<d;++a)(l=t[a])&&c.get(u[a])===l&&(r[a]=l)}function Qp(e){return e.__data__}function eh(e,t){if(!arguments.length)return Array.from(this,Qp);var n=t?Jp:Zp,o=this._parents,r=this._groups;typeof e!="function"&&(e=Gp(e));for(var i=r.length,s=new Array(i),a=new Array(i),l=new Array(i),c=0;c<i;++c){var d=o[c],f=r[c],u=f.length,p=th(e.call(d,d&&d.__data__,c,o)),m=p.length,h=a[c]=new Array(m),y=s[c]=new Array(m),b=l[c]=new Array(u);n(d,f,h,y,b,p,t);for(var k=0,g=0,v,_;k<m;++k)if(v=h[k]){for(k>=g&&(g=k+1);!(_=y[g])&&++g<m;);v._next=_||null}}return s=new Fe(s,o),s._enter=a,s._exit=l,s}function th(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function nh(){return new Fe(this._exit||this._groups.map(zl),this._parents)}function oh(e,t,n){var o=this.enter(),r=this,i=this.exit();return typeof e=="function"?(o=e(o),o&&(o=o.selection())):o=o.append(e+""),t!=null&&(r=t(r),r&&(r=r.selection())),n==null?i.remove():n(i),o&&r?o.merge(r).order():r}function rh(e){for(var t=e.selection?e.selection():e,n=this._groups,o=t._groups,r=n.length,i=o.length,s=Math.min(r,i),a=new Array(r),l=0;l<s;++l)for(var c=n[l],d=o[l],f=c.length,u=a[l]=new Array(f),p,m=0;m<f;++m)(p=c[m]||d[m])&&(u[m]=p);for(;l<r;++l)a[l]=n[l];return new Fe(a,this._parents)}function ih(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var o=e[t],r=o.length-1,i=o[r],s;--r>=0;)(s=o[r])&&(i&&s.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(s,i),i=s);return this}function sh(e){e||(e=ah);function t(f,u){return f&&u?e(f.__data__,u.__data__):!f-!u}for(var n=this._groups,o=n.length,r=new Array(o),i=0;i<o;++i){for(var s=n[i],a=s.length,l=r[i]=new Array(a),c,d=0;d<a;++d)(c=s[d])&&(l[d]=c);l.sort(t)}return new Fe(r,this._parents).order()}function ah(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function lh(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function ch(){return Array.from(this)}function uh(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,i=o.length;r<i;++r){var s=o[r];if(s)return s}return null}function dh(){let e=0;for(let t of this)++e;return e}function fh(){return!this.node()}function ph(e){for(var t=this._groups,n=0,o=t.length;n<o;++n)for(var r=t[n],i=0,s=r.length,a;i<s;++i)(a=r[i])&&e.call(a,a.__data__,i,r);return this}function hh(e){return function(){this.removeAttribute(e)}}function mh(e){return function(){this.removeAttributeNS(e.space,e.local)}}function gh(e,t){return function(){this.setAttribute(e,t)}}function yh(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function bh(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function wh(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function xh(e,t){var n=No(e);if(arguments.length<2){var o=this.node();return n.local?o.getAttributeNS(n.space,n.local):o.getAttribute(n)}return this.each((t==null?n.local?mh:hh:typeof t=="function"?n.local?wh:bh:n.local?yh:gh)(n,t))}function Bl(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function vh(e){return function(){this.style.removeProperty(e)}}function Sh(e,t,n){return function(){this.style.setProperty(e,t,n)}}function kh(e,t,n){return function(){var o=t.apply(this,arguments);o==null?this.style.removeProperty(e):this.style.setProperty(e,o,n)}}function Nh(e,t,n){return arguments.length>1?this.each((t==null?vh:typeof t=="function"?kh:Sh)(e,t,n??"")):on(this.node(),e)}function on(e,t){return e.style.getPropertyValue(t)||Bl(e).getComputedStyle(e,null).getPropertyValue(t)}function _h(e){return function(){delete this[e]}}function Eh(e,t){return function(){this[e]=t}}function Ch(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function Ah(e,t){return arguments.length>1?this.each((t==null?_h:typeof t=="function"?Ch:Eh)(e,t)):this.node()[e]}function Vl(e){return e.trim().split(/^|\s+/)}function ks(e){return e.classList||new Fl(e)}function Fl(e){this._node=e,this._names=Vl(e.getAttribute("class")||"")}Fl.prototype={add:function(e){var t=this._names.indexOf(e);t<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function Kl(e,t){for(var n=ks(e),o=-1,r=t.length;++o<r;)n.add(t[o])}function ql(e,t){for(var n=ks(e),o=-1,r=t.length;++o<r;)n.remove(t[o])}function Mh(e){return function(){Kl(this,e)}}function Ih(e){return function(){ql(this,e)}}function Th(e,t){return function(){(t.apply(this,arguments)?Kl:ql)(this,e)}}function Oh(e,t){var n=Vl(e+"");if(arguments.length<2){for(var o=ks(this.node()),r=-1,i=n.length;++r<i;)if(!o.contains(n[r]))return!1;return!0}return this.each((typeof t=="function"?Th:t?Mh:Ih)(n,t))}function Dh(){this.textContent=""}function Ph(e){return function(){this.textContent=e}}function $h(e){return function(){var t=e.apply(this,arguments);this.textContent=t??""}}function Lh(e){return arguments.length?this.each(e==null?Dh:(typeof e=="function"?$h:Ph)(e)):this.node().textContent}function Rh(){this.innerHTML=""}function Hh(e){return function(){this.innerHTML=e}}function zh(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??""}}function Bh(e){return arguments.length?this.each(e==null?Rh:(typeof e=="function"?zh:Hh)(e)):this.node().innerHTML}function Vh(){this.nextSibling&&this.parentNode.appendChild(this)}function Fh(){return this.each(Vh)}function Kh(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function qh(){return this.each(Kh)}function Yh(e){var t=typeof e=="function"?e:Rl(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function Wh(){return null}function Uh(e,t){var n=typeof e=="function"?e:Rl(e),o=t==null?Wh:typeof t=="function"?t:Dr(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),o.apply(this,arguments)||null)})}function jh(){var e=this.parentNode;e&&e.removeChild(this)}function Xh(){return this.each(jh)}function Gh(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Zh(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Jh(e){return this.select(e?Zh:Gh)}function Qh(e){return arguments.length?this.property("__data__",e):this.node().__data__}function em(e){return function(t){e.call(this,t,this.__data__)}}function tm(e){return e.trim().split(/^|\s+/).map(function(t){var n="",o=t.indexOf(".");return o>=0&&(n=t.slice(o+1),t=t.slice(0,o)),{type:t,name:n}})}function nm(e){return function(){var t=this.__on;if(t){for(var n=0,o=-1,r=t.length,i;n<r;++n)i=t[n],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):t[++o]=i;++o?t.length=o:delete this.__on}}}function om(e,t,n){return function(){var o=this.__on,r,i=em(t);if(o){for(var s=0,a=o.length;s<a;++s)if((r=o[s]).type===e.type&&r.name===e.name){this.removeEventListener(r.type,r.listener,r.options),this.addEventListener(r.type,r.listener=i,r.options=n),r.value=t;return}}this.addEventListener(e.type,i,n),r={type:e.type,name:e.name,value:t,listener:i,options:n},o?o.push(r):this.__on=[r]}}function rm(e,t,n){var o=tm(e+""),r,i=o.length,s;if(arguments.length<2){var a=this.node().__on;if(a){for(var l=0,c=a.length,d;l<c;++l)for(r=0,d=a[l];r<i;++r)if((s=o[r]).type===d.type&&s.name===d.name)return d.value}return}for(a=t?om:nm,r=0;r<i;++r)this.each(a(o[r],t,n));return this}function Yl(e,t,n){var o=Bl(e),r=o.CustomEvent;typeof r=="function"?r=new r(t,n):(r=o.document.createEvent("Event"),n?(r.initEvent(t,n.bubbles,n.cancelable),r.detail=n.detail):r.initEvent(t,!1,!1)),e.dispatchEvent(r)}function im(e,t){return function(){return Yl(this,e,t)}}function sm(e,t){return function(){return Yl(this,e,t.apply(this,arguments))}}function am(e,t){return this.each((typeof t=="function"?sm:im)(e,t))}function*lm(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,i=o.length,s;r<i;++r)(s=o[r])&&(yield s)}var Wl=[null];function Fe(e,t){this._groups=e,this._parents=t}function rn(){return new Fe([[document.documentElement]],Wl)}function cm(){return this}Fe.prototype=rn.prototype={constructor:Fe,select:$p,selectAll:zp,selectChild:Kp,selectChildren:Up,filter:jp,data:eh,enter:Xp,exit:nh,join:oh,merge:rh,selection:cm,order:ih,sort:sh,call:lh,nodes:ch,node:uh,size:dh,empty:fh,each:ph,attr:xh,style:Nh,property:Ah,classed:Oh,text:Lh,html:Bh,raise:Fh,lower:qh,append:Yh,insert:Uh,remove:Xh,clone:Jh,datum:Qh,on:rm,dispatch:am,[Symbol.iterator]:lm};function De(e){return typeof e=="string"?new Fe([[document.querySelector(e)]],[document.documentElement]):new Fe([[e]],Wl)}var um=0;function dm(){return new xs}function xs(){this._="@"+(++um).toString(36)}xs.prototype=dm.prototype={constructor:xs,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function fm(e){let t;for(;t=e.sourceEvent;)e=t;return e}function He(e,t){if(e=fm(e),t===void 0&&(t=e.currentTarget),t){var n=t.ownerSVGElement||t;if(n.createSVGPoint){var o=n.createSVGPoint();return o.x=e.clientX,o.y=e.clientY,o=o.matrixTransform(t.getScreenCTM().inverse()),[o.x,o.y]}if(t.getBoundingClientRect){var r=t.getBoundingClientRect();return[e.clientX-r.left-t.clientLeft,e.clientY-r.top-t.clientTop]}}return[e.pageX,e.pageY]}var pm={passive:!1},_o={capture:!0,passive:!1};function Ns(e){e.stopImmediatePropagation()}function Dn(e){e.preventDefault(),e.stopImmediatePropagation()}function Es(e){var t=e.document.documentElement,n=De(e).on("dragstart.drag",Dn,_o);"onselectstart"in t?n.on("selectstart.drag",Dn,_o):(t.__noselect=t.style.MozUserSelect,t.style.MozUserSelect="none")}function Cs(e,t){var n=e.document.documentElement,o=De(e).on("dragstart.drag",null);t&&(o.on("click.drag",Dn,_o),setTimeout(function(){o.on("click.drag",null)},0)),"onselectstart"in n?o.on("selectstart.drag",null):(n.style.MozUserSelect=n.__noselect,delete n.__noselect)}var Pr=e=>()=>e;function _s(e,{sourceEvent:t,subject:n,target:o,identifier:r,active:i,x:s,y:a,dx:l,dy:c,dispatch:d}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},subject:{value:n,enumerable:!0,configurable:!0},target:{value:o,enumerable:!0,configurable:!0},identifier:{value:r,enumerable:!0,configurable:!0},active:{value:i,enumerable:!0,configurable:!0},x:{value:s,enumerable:!0,configurable:!0},y:{value:a,enumerable:!0,configurable:!0},dx:{value:l,enumerable:!0,configurable:!0},dy:{value:c,enumerable:!0,configurable:!0},_:{value:d}})}_s.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function hm(e){return!e.ctrlKey&&!e.button}function mm(){return this.parentNode}function gm(e,t){return t??{x:e.x,y:e.y}}function ym(){return navigator.maxTouchPoints||"ontouchstart"in this}function As(){var e=hm,t=mm,n=gm,o=ym,r={},i=nn("start","drag","end"),s=0,a,l,c,d,f=0;function u(v){v.on("mousedown.drag",p).filter(o).on("touchstart.drag",y).on("touchmove.drag",b,pm).on("touchend.drag touchcancel.drag",k).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function p(v,_){if(!(d||!e.call(this,v,_))){var N=g(this,t.call(this,v,_),v,_,"mouse");N&&(De(v.view).on("mousemove.drag",m,_o).on("mouseup.drag",h,_o),Es(v.view),Ns(v),c=!1,a=v.clientX,l=v.clientY,N("start",v))}}function m(v){if(Dn(v),!c){var _=v.clientX-a,N=v.clientY-l;c=_*_+N*N>f}r.mouse("drag",v)}function h(v){De(v.view).on("mousemove.drag mouseup.drag",null),Cs(v.view,c),Dn(v),r.mouse("end",v)}function y(v,_){if(e.call(this,v,_)){var N=v.changedTouches,A=t.call(this,v,_),E=N.length,I,K;for(I=0;I<E;++I)(K=g(this,A,v,_,N[I].identifier,N[I]))&&(Ns(v),K("start",v,N[I]))}}function b(v){var _=v.changedTouches,N=_.length,A,E;for(A=0;A<N;++A)(E=r[_[A].identifier])&&(Dn(v),E("drag",v,_[A]))}function k(v){var _=v.changedTouches,N=_.length,A,E;for(d&&clearTimeout(d),d=setTimeout(function(){d=null},500),A=0;A<N;++A)(E=r[_[A].identifier])&&(Ns(v),E("end",v,_[A]))}function g(v,_,N,A,E,I){var K=i.copy(),R=He(I||N,_),z,B,S;if((S=n.call(v,new _s("beforestart",{sourceEvent:N,target:u,identifier:E,active:s,x:R[0],y:R[1],dx:0,dy:0,dispatch:K}),A))!=null)return z=S.x-R[0]||0,B=S.y-R[1]||0,function M(C,T,L){var P=R,V;switch(C){case"start":r[E]=M,V=s++;break;case"end":delete r[E],--s;case"drag":R=He(L||T,_),V=s;break}K.call(C,v,new _s(C,{sourceEvent:T,subject:S,target:u,identifier:E,active:V,x:R[0]+z,y:R[1]+B,dx:R[0]-P[0],dy:R[1]-P[1],dispatch:K}),A)}}return u.filter=function(v){return arguments.length?(e=typeof v=="function"?v:Pr(!!v),u):e},u.container=function(v){return arguments.length?(t=typeof v=="function"?v:Pr(v),u):t},u.subject=function(v){return arguments.length?(n=typeof v=="function"?v:Pr(v),u):n},u.touchable=function(v){return arguments.length?(o=typeof v=="function"?v:Pr(!!v),u):o},u.on=function(){var v=i.on.apply(i,arguments);return v===i?u:v},u.clickDistance=function(v){return arguments.length?(f=(v=+v)*v,u):Math.sqrt(f)},u}function Rn(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function Ao(e,t){var n=Object.create(e.prototype);for(var o in t)n[o]=t[o];return n}function Ft(){}var cn=.7,Ln=1/cn,Pn="\\s*([+-]?\\d+)\\s*",Eo="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",mt="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",bm=/^#([0-9a-f]{3,8})$/,wm=new RegExp(`^rgb\\(${Pn},${Pn},${Pn}\\)$`),xm=new RegExp(`^rgb\\(${mt},${mt},${mt}\\)$`),vm=new RegExp(`^rgba\\(${Pn},${Pn},${Pn},${Eo}\\)$`),Sm=new RegExp(`^rgba\\(${mt},${mt},${mt},${Eo}\\)$`),km=new RegExp(`^hsl\\(${Eo},${mt},${mt}\\)$`),Nm=new RegExp(`^hsla\\(${Eo},${mt},${mt},${Eo}\\)$`),Ul={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Rn(Ft,At,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:jl,formatHex:jl,formatHex8:_m,formatHsl:Em,formatRgb:Xl,toString:Xl});function jl(){return this.rgb().formatHex()}function _m(){return this.rgb().formatHex8()}function Em(){return rc(this).formatHsl()}function Xl(){return this.rgb().formatRgb()}function At(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=bm.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?Gl(t):n===3?new Me(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?$r(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?$r(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=wm.exec(e))?new Me(t[1],t[2],t[3],1):(t=xm.exec(e))?new Me(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=vm.exec(e))?$r(t[1],t[2],t[3],t[4]):(t=Sm.exec(e))?$r(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=km.exec(e))?Ql(t[1],t[2]/100,t[3]/100,1):(t=Nm.exec(e))?Ql(t[1],t[2]/100,t[3]/100,t[4]):Ul.hasOwnProperty(e)?Gl(Ul[e]):e==="transparent"?new Me(NaN,NaN,NaN,0):null}function Gl(e){return new Me(e>>16&255,e>>8&255,e&255,1)}function $r(e,t,n,o){return o<=0&&(e=t=n=NaN),new Me(e,t,n,o)}function Ps(e){return e instanceof Ft||(e=At(e)),e?(e=e.rgb(),new Me(e.r,e.g,e.b,e.opacity)):new Me}function Mo(e,t,n,o){return arguments.length===1?Ps(e):new Me(e,t,n,o??1)}function Me(e,t,n,o){this.r=+e,this.g=+t,this.b=+n,this.opacity=+o}Rn(Me,Mo,Ao(Ft,{brighter(e){return e=e==null?Ln:Math.pow(Ln,e),new Me(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?cn:Math.pow(cn,e),new Me(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new Me(an(this.r),an(this.g),an(this.b),Rr(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Zl,formatHex:Zl,formatHex8:Cm,formatRgb:Jl,toString:Jl}));function Zl(){return`#${sn(this.r)}${sn(this.g)}${sn(this.b)}`}function Cm(){return`#${sn(this.r)}${sn(this.g)}${sn(this.b)}${sn((isNaN(this.opacity)?1:this.opacity)*255)}`}function Jl(){let e=Rr(this.opacity);return`${e===1?"rgb(":"rgba("}${an(this.r)}, ${an(this.g)}, ${an(this.b)}${e===1?")":`, ${e})`}`}function Rr(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function an(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function sn(e){return e=an(e),(e<16?"0":"")+e.toString(16)}function Ql(e,t,n,o){return o<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new rt(e,t,n,o)}function rc(e){if(e instanceof rt)return new rt(e.h,e.s,e.l,e.opacity);if(e instanceof Ft||(e=At(e)),!e)return new rt;if(e instanceof rt)return e;e=e.rgb();var t=e.r/255,n=e.g/255,o=e.b/255,r=Math.min(t,n,o),i=Math.max(t,n,o),s=NaN,a=i-r,l=(i+r)/2;return a?(t===i?s=(n-o)/a+(n<o)*6:n===i?s=(o-t)/a+2:s=(t-n)/a+4,a/=l<.5?i+r:2-i-r,s*=60):a=l>0&&l<1?0:s,new rt(s,a,l,e.opacity)}function zr(e,t,n,o){return arguments.length===1?rc(e):new rt(e,t,n,o??1)}function rt(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}Rn(rt,zr,Ao(Ft,{brighter(e){return e=e==null?Ln:Math.pow(Ln,e),new rt(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?cn:Math.pow(cn,e),new rt(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,o=n+(n<.5?n:1-n)*t,r=2*n-o;return new Me(Ms(e>=240?e-240:e+120,r,o),Ms(e,r,o),Ms(e<120?e+240:e-120,r,o),this.opacity)},clamp(){return new rt(ec(this.h),Lr(this.s),Lr(this.l),Rr(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=Rr(this.opacity);return`${e===1?"hsl(":"hsla("}${ec(this.h)}, ${Lr(this.s)*100}%, ${Lr(this.l)*100}%${e===1?")":`, ${e})`}`}}));function ec(e){return e=(e||0)%360,e<0?e+360:e}function Lr(e){return Math.max(0,Math.min(1,e||0))}function Ms(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}var ic=Math.PI/180,sc=180/Math.PI,Hr=18,ac=.96422,lc=1,cc=.82521,uc=4/29,$n=6/29,dc=3*$n*$n,Am=$n*$n*$n;function fc(e){if(e instanceof gt)return new gt(e.l,e.a,e.b,e.opacity);if(e instanceof Ct)return hc(e);e instanceof Me||(e=Ps(e));var t=Ds(e.r),n=Ds(e.g),o=Ds(e.b),r=Is((.2225045*t+.7168786*n+.0606169*o)/lc),i,s;return t===n&&n===o?i=s=r:(i=Is((.4360747*t+.3850649*n+.1430804*o)/ac),s=Is((.0139322*t+.0971045*n+.7141733*o)/cc)),new gt(116*r-16,500*(i-r),200*(r-s),e.opacity)}function pc(e,t,n,o){return arguments.length===1?fc(e):new gt(e,t,n,o??1)}function gt(e,t,n,o){this.l=+e,this.a=+t,this.b=+n,this.opacity=+o}Rn(gt,pc,Ao(Ft,{brighter(e){return new gt(this.l+Hr*(e??1),this.a,this.b,this.opacity)},darker(e){return new gt(this.l-Hr*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=ac*Ts(t),e=lc*Ts(e),n=cc*Ts(n),new Me(Os(3.1338561*t-1.6168667*e-.4906146*n),Os(-.9787684*t+1.9161415*e+.033454*n),Os(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function Is(e){return e>Am?Math.pow(e,1/3):e/dc+uc}function Ts(e){return e>$n?e*e*e:dc*(e-uc)}function Os(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function Ds(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function Mm(e){if(e instanceof Ct)return new Ct(e.h,e.c,e.l,e.opacity);if(e instanceof gt||(e=fc(e)),e.a===0&&e.b===0)return new Ct(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*sc;return new Ct(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function Br(e,t,n,o){return arguments.length===1?Mm(e):new Ct(e,t,n,o??1)}function Ct(e,t,n,o){this.h=+e,this.c=+t,this.l=+n,this.opacity=+o}function hc(e){if(isNaN(e.h))return new gt(e.l,0,0,e.opacity);var t=e.h*ic;return new gt(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}Rn(Ct,Br,Ao(Ft,{brighter(e){return new Ct(this.h,this.c,this.l+Hr*(e??1),this.opacity)},darker(e){return new Ct(this.h,this.c,this.l-Hr*(e??1),this.opacity)},rgb(){return hc(this).rgb()}}));var mc=-.14861,$s=1.78277,Ls=-.29227,Vr=-.90649,Co=1.97294,tc=Co*Vr,nc=Co*$s,oc=$s*Ls-Vr*mc;function Im(e){if(e instanceof ln)return new ln(e.h,e.s,e.l,e.opacity);e instanceof Me||(e=Ps(e));var t=e.r/255,n=e.g/255,o=e.b/255,r=(oc*o+tc*t-nc*n)/(oc+tc-nc),i=o-r,s=(Co*(n-r)-Ls*i)/Vr,a=Math.sqrt(s*s+i*i)/(Co*r*(1-r)),l=a?Math.atan2(s,i)*sc-120:NaN;return new ln(l<0?l+360:l,a,r,e.opacity)}function Fr(e,t,n,o){return arguments.length===1?Im(e):new ln(e,t,n,o??1)}function ln(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}Rn(ln,Fr,Ao(Ft,{brighter(e){return e=e==null?Ln:Math.pow(Ln,e),new ln(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?cn:Math.pow(cn,e),new ln(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*ic,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),o=Math.cos(e),r=Math.sin(e);return new Me(255*(t+n*(mc*o+$s*r)),255*(t+n*(Ls*o+Vr*r)),255*(t+n*(Co*o)),this.opacity)}}));function bc(e,t,n,o,r){var i=e*e,s=i*e;return((1-3*e+3*i-s)*t+(4-6*i+3*s)*n+(1+3*e+3*i-3*s)*o+s*r)/6}function Tm(e){var t=e.length-1;return function(n){var o=n<=0?n=0:n>=1?(n=1,t-1):Math.floor(n*t),r=e[o],i=e[o+1],s=o>0?e[o-1]:2*r-i,a=o<t-1?e[o+2]:2*i-r;return bc((n-o/t)*t,s,r,i,a)}}function Om(e){var t=e.length;return function(n){var o=Math.floor(((n%=1)<0?++n:n)*t),r=e[(o+t-1)%t],i=e[o%t],s=e[(o+1)%t],a=e[(o+2)%t];return bc((n-o/t)*t,r,i,s,a)}}var qr=e=>()=>e;function wc(e,t){return function(n){return e+n*t}}function Dm(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(o){return Math.pow(e+o*t,n)}}function Bs(e,t){var n=t-e;return n?wc(e,n>180||n<-180?n-360*Math.round(n/360):n):qr(isNaN(e)?t:e)}function Pm(e){return(e=+e)==1?ze:function(t,n){return n-t?Dm(t,n,e):qr(isNaN(t)?n:t)}}function ze(e,t){var n=t-e;return n?wc(e,n):qr(isNaN(e)?t:e)}var Io=(function e(t){var n=Pm(t);function o(r,i){var s=n((r=Mo(r)).r,(i=Mo(i)).r),a=n(r.g,i.g),l=n(r.b,i.b),c=ze(r.opacity,i.opacity);return function(d){return r.r=s(d),r.g=a(d),r.b=l(d),r.opacity=c(d),r+""}}return o.gamma=e,o})(1);function xc(e){return function(t){var n=t.length,o=new Array(n),r=new Array(n),i=new Array(n),s,a;for(s=0;s<n;++s)a=Mo(t[s]),o[s]=a.r||0,r[s]=a.g||0,i[s]=a.b||0;return o=e(o),r=e(r),i=e(i),a.opacity=1,function(l){return a.r=o(l),a.g=r(l),a.b=i(l),a+""}}}var CN=xc(Tm),AN=xc(Om);function $m(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,o=t.slice(),r;return function(i){for(r=0;r<n;++r)o[r]=e[r]*(1-i)+t[r]*i;return o}}function Lm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Rm(e,t){var n=t?t.length:0,o=e?Math.min(n,e.length):0,r=new Array(o),i=new Array(n),s;for(s=0;s<o;++s)r[s]=Hn(e[s],t[s]);for(;s<n;++s)i[s]=t[s];return function(a){for(s=0;s<o;++s)i[s]=r[s](a);return i}}function Hm(e,t){var n=new Date;return e=+e,t=+t,function(o){return n.setTime(e*(1-o)+t*o),n}}function it(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function zm(e,t){var n={},o={},r;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(r in t)r in e?n[r]=Hn(e[r],t[r]):o[r]=t[r];return function(i){for(r in n)o[r]=n[r](i);return o}}var Hs=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Rs=new RegExp(Hs.source,"g");function Bm(e){return function(){return e}}function Vm(e){return function(t){return e(t)+""}}function Vs(e,t){var n=Hs.lastIndex=Rs.lastIndex=0,o,r,i,s=-1,a=[],l=[];for(e=e+"",t=t+"";(o=Hs.exec(e))&&(r=Rs.exec(t));)(i=r.index)>n&&(i=t.slice(n,i),a[s]?a[s]+=i:a[++s]=i),(o=o[0])===(r=r[0])?a[s]?a[s]+=r:a[++s]=r:(a[++s]=null,l.push({i:s,x:it(o,r)})),n=Rs.lastIndex;return n<t.length&&(i=t.slice(n),a[s]?a[s]+=i:a[++s]=i),a.length<2?l[0]?Vm(l[0].x):Bm(t):(t=l.length,function(c){for(var d=0,f;d<t;++d)a[(f=l[d]).i]=f.x(c);return a.join("")})}function Hn(e,t){var n=typeof t,o;return t==null||n==="boolean"?qr(t):(n==="number"?it:n==="string"?(o=At(t))?(t=o,Io):Vs:t instanceof At?Io:t instanceof Date?Hm:Lm(t)?$m:Array.isArray(t)?Rm:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?zm:it)(e,t)}var gc=180/Math.PI,zs={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function vc(e,t,n,o,r,i){var s,a,l;return(s=Math.sqrt(e*e+t*t))&&(e/=s,t/=s),(l=e*n+t*o)&&(n-=e*l,o-=t*l),(a=Math.sqrt(n*n+o*o))&&(n/=a,o/=a,l/=a),e*o<t*n&&(e=-e,t=-t,l=-l,s=-s),{translateX:r,translateY:i,rotate:Math.atan2(t,e)*gc,skewX:Math.atan(l)*gc,scaleX:s,scaleY:a}}var Kr;function Fm(e){let t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?zs:vc(t.a,t.b,t.c,t.d,t.e,t.f)}function Km(e){return e==null||(Kr||(Kr=document.createElementNS("http://www.w3.org/2000/svg","g")),Kr.setAttribute("transform",e),!(e=Kr.transform.baseVal.consolidate()))?zs:(e=e.matrix,vc(e.a,e.b,e.c,e.d,e.e,e.f))}function Sc(e,t,n,o){function r(c){return c.length?c.pop()+" ":""}function i(c,d,f,u,p,m){if(c!==f||d!==u){var h=p.push("translate(",null,t,null,n);m.push({i:h-4,x:it(c,f)},{i:h-2,x:it(d,u)})}else(f||u)&&p.push("translate("+f+t+u+n)}function s(c,d,f,u){c!==d?(c-d>180?d+=360:d-c>180&&(c+=360),u.push({i:f.push(r(f)+"rotate(",null,o)-2,x:it(c,d)})):d&&f.push(r(f)+"rotate("+d+o)}function a(c,d,f,u){c!==d?u.push({i:f.push(r(f)+"skewX(",null,o)-2,x:it(c,d)}):d&&f.push(r(f)+"skewX("+d+o)}function l(c,d,f,u,p,m){if(c!==f||d!==u){var h=p.push(r(p)+"scale(",null,",",null,")");m.push({i:h-4,x:it(c,f)},{i:h-2,x:it(d,u)})}else(f!==1||u!==1)&&p.push(r(p)+"scale("+f+","+u+")")}return function(c,d){var f=[],u=[];return c=e(c),d=e(d),i(c.translateX,c.translateY,d.translateX,d.translateY,f,u),s(c.rotate,d.rotate,f,u),a(c.skewX,d.skewX,f,u),l(c.scaleX,c.scaleY,d.scaleX,d.scaleY,f,u),c=d=null,function(p){for(var m=-1,h=u.length,y;++m<h;)f[(y=u[m]).i]=y.x(p);return f.join("")}}}var kc=Sc(Fm,"px, ","px)","deg)"),Nc=Sc(Km,", ",")",")"),qm=1e-12;function yc(e){return((e=Math.exp(e))+1/e)/2}function Ym(e){return((e=Math.exp(e))-1/e)/2}function Wm(e){return((e=Math.exp(2*e))-1)/(e+1)}var zn=(function e(t,n,o){function r(i,s){var a=i[0],l=i[1],c=i[2],d=s[0],f=s[1],u=s[2],p=d-a,m=f-l,h=p*p+m*m,y,b;if(h<qm)b=Math.log(u/c)/t,y=function(A){return[a+A*p,l+A*m,c*Math.exp(t*A*b)]};else{var k=Math.sqrt(h),g=(u*u-c*c+o*h)/(2*c*n*k),v=(u*u-c*c-o*h)/(2*u*n*k),_=Math.log(Math.sqrt(g*g+1)-g),N=Math.log(Math.sqrt(v*v+1)-v);b=(N-_)/t,y=function(A){var E=A*b,I=yc(_),K=c/(n*k)*(I*Wm(t*E+_)-Ym(_));return[a+K*p,l+K*m,c*I/yc(t*E+_)]}}return y.duration=Math.abs(b)*1e3*t/Math.SQRT2,y}return r.rho=function(i){var s=Math.max(.001,+i),a=s*s,l=a*a;return e(s,a,l)},r})(Math.SQRT2,2,4);function _c(e){return function(t,n){var o=e((t=zr(t)).h,(n=zr(n)).h),r=ze(t.s,n.s),i=ze(t.l,n.l),s=ze(t.opacity,n.opacity);return function(a){return t.h=o(a),t.s=r(a),t.l=i(a),t.opacity=s(a),t+""}}}var MN=_c(Bs),IN=_c(ze);function Ec(e){return function(t,n){var o=e((t=Br(t)).h,(n=Br(n)).h),r=ze(t.c,n.c),i=ze(t.l,n.l),s=ze(t.opacity,n.opacity);return function(a){return t.h=o(a),t.c=r(a),t.l=i(a),t.opacity=s(a),t+""}}}var TN=Ec(Bs),ON=Ec(ze);function Cc(e){return(function t(n){n=+n;function o(r,i){var s=e((r=Fr(r)).h,(i=Fr(i)).h),a=ze(r.s,i.s),l=ze(r.l,i.l),c=ze(r.opacity,i.opacity);return function(d){return r.h=s(d),r.s=a(d),r.l=l(Math.pow(d,n)),r.opacity=c(d),r+""}}return o.gamma=t,o})(1)}var DN=Cc(Bs),PN=Cc(ze);var Bn=0,Oo=0,To=0,Mc=1e3,Yr,Do,Wr=0,un=0,jr=0,Po=typeof performance=="object"&&performance.now?performance:Date,Ic=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function Xr(){return un||(Ic(Um),un=Po.now()+jr)}function Um(){un=0}function Ur(){this._call=this._time=this._next=null}Ur.prototype=Ks.prototype={constructor:Ur,restart:function(e,t,n){if(typeof e!="function")throw new TypeError("callback is not a function");n=(n==null?Xr():+n)+(t==null?0:+t),!this._next&&Do!==this&&(Do?Do._next=this:Yr=this,Do=this),this._call=e,this._time=n,Fs()},stop:function(){this._call&&(this._call=null,this._time=1/0,Fs())}};function Ks(e,t,n){var o=new Ur;return o.restart(e,t,n),o}function jm(){Xr(),++Bn;for(var e=Yr,t;e;)(t=un-e._time)>=0&&e._call.call(void 0,t),e=e._next;--Bn}function Ac(){un=(Wr=Po.now())+jr,Bn=Oo=0;try{jm()}finally{Bn=0,Gm(),un=0}}function Xm(){var e=Po.now(),t=e-Wr;t>Mc&&(jr-=t,Wr=e)}function Gm(){for(var e,t=Yr,n,o=1/0;t;)t._call?(o>t._time&&(o=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:Yr=n);Do=e,Fs(o)}function Fs(e){if(!Bn){Oo&&(Oo=clearTimeout(Oo));var t=e-un;t>24?(e<1/0&&(Oo=setTimeout(Ac,Math.ceil(e-Po.now()-jr)+1)),To&&(To=clearInterval(To))):(To||(Wr=Po.now(),To=setInterval(Xm,Mc)),Bn=1,Ic(Ac))}}function qs(e,t,n){var o=new Ur;return t=t==null?0:+t,o.restart(r=>{o.stop(),e(r+t)},t,n),o}function Oc(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var Ys=3,RN=(function e(t){t=+t;function n(o){return Math.pow(o,t)}return n.exponent=e,n})(Ys),HN=(function e(t){t=+t;function n(o){return 1-Math.pow(1-o,t)}return n.exponent=e,n})(Ys),zN=(function e(t){t=+t;function n(o){return((o*=2)<=1?Math.pow(o,t):2-Math.pow(2-o,t))/2}return n.exponent=e,n})(Ys),Zm=Math.PI,BN=Zm/2;function Gr(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var Tc=4/11,VN=6/11,FN=8/11,KN=3/4,qN=9/11,YN=10/11,WN=15/16,UN=21/22,jN=63/64,XN=1/Tc/Tc;var Ws=1.70158,GN=(function e(t){t=+t;function n(o){return(o=+o)*o*(t*(o-1)+o)}return n.overshoot=e,n})(Ws),ZN=(function e(t){t=+t;function n(o){return--o*o*((o+1)*t+o)+1}return n.overshoot=e,n})(Ws),JN=(function e(t){t=+t;function n(o){return((o*=2)<1?o*o*((t+1)*o-t):(o-=2)*o*((t+1)*o+t)+2)/2}return n.overshoot=e,n})(Ws),Vn=2*Math.PI,Us=1,js=.3,QN=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=Vn);function r(i){return t*Gr(- --i)*Math.sin((o-i)/n)}return r.amplitude=function(i){return e(i,n*Vn)},r.period=function(i){return e(t,i)},r})(Us,js),e_=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=Vn);function r(i){return 1-t*Gr(i=+i)*Math.sin((i+o)/n)}return r.amplitude=function(i){return e(i,n*Vn)},r.period=function(i){return e(t,i)},r})(Us,js),t_=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=Vn);function r(i){return((i=i*2-1)<0?t*Gr(-i)*Math.sin((o-i)/n):2-t*Gr(i)*Math.sin((o+i)/n))/2}return r.amplitude=function(i){return e(i,n*Vn)},r.period=function(i){return e(t,i)},r})(Us,js);var Jm=nn("start","end","cancel","interrupt"),Qm=[],$c=0,Dc=1,Xs=2,Zr=3,Pc=4,Gs=5,Jr=6;function Qr(e,t,n,o,r,i){var s=e.__transition;if(!s)e.__transition={};else if(n in s)return;eg(e,n,{name:t,index:o,group:r,on:Jm,tween:Qm,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:$c})}function Zs(e,t){var n=st(e,t);if(n.state>$c)throw new Error("too late; already scheduled");return n}function yt(e,t){var n=st(e,t);if(n.state>Zr)throw new Error("too late; already running");return n}function st(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw new Error("transition not found");return n}function eg(e,t,n){var o=e.__transition,r;o[t]=n,n.timer=Ks(i,0,n.time);function i(c){n.state=Dc,n.timer.restart(s,n.delay,n.time),n.delay<=c&&s(c-n.delay)}function s(c){var d,f,u,p;if(n.state!==Dc)return l();for(d in o)if(p=o[d],p.name===n.name){if(p.state===Zr)return qs(s);p.state===Pc?(p.state=Jr,p.timer.stop(),p.on.call("interrupt",e,e.__data__,p.index,p.group),delete o[d]):+d<t&&(p.state=Jr,p.timer.stop(),p.on.call("cancel",e,e.__data__,p.index,p.group),delete o[d])}if(qs(function(){n.state===Zr&&(n.state=Pc,n.timer.restart(a,n.delay,n.time),a(c))}),n.state=Xs,n.on.call("start",e,e.__data__,n.index,n.group),n.state===Xs){for(n.state=Zr,r=new Array(u=n.tween.length),d=0,f=-1;d<u;++d)(p=n.tween[d].value.call(e,e.__data__,n.index,n.group))&&(r[++f]=p);r.length=f+1}}function a(c){for(var d=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=Gs,1),f=-1,u=r.length;++f<u;)r[f].call(e,d);n.state===Gs&&(n.on.call("end",e,e.__data__,n.index,n.group),l())}function l(){n.state=Jr,n.timer.stop(),delete o[t];for(var c in o)return;delete e.__transition}}function $o(e,t){var n=e.__transition,o,r,i=!0,s;if(n){t=t==null?null:t+"";for(s in n){if((o=n[s]).name!==t){i=!1;continue}r=o.state>Xs&&o.state<Gs,o.state=Jr,o.timer.stop(),o.on.call(r?"interrupt":"cancel",e,e.__data__,o.index,o.group),delete n[s]}i&&delete e.__transition}}function tg(e){return this.each(function(){$o(this,e)})}function ng(e,t){var n,o;return function(){var r=yt(this,e),i=r.tween;if(i!==n){o=n=i;for(var s=0,a=o.length;s<a;++s)if(o[s].name===t){o=o.slice(),o.splice(s,1);break}}r.tween=o}}function og(e,t,n){var o,r;if(typeof n!="function")throw new Error;return function(){var i=yt(this,e),s=i.tween;if(s!==o){r=(o=s).slice();for(var a={name:t,value:n},l=0,c=r.length;l<c;++l)if(r[l].name===t){r[l]=a;break}l===c&&r.push(a)}i.tween=r}}function rg(e,t){var n=this._id;if(e+="",arguments.length<2){for(var o=st(this.node(),n).tween,r=0,i=o.length,s;r<i;++r)if((s=o[r]).name===e)return s.value;return null}return this.each((t==null?ng:og)(n,e,t))}function Js(e,t,n){var o=e._id;return e.each(function(){var r=yt(this,o);(r.value||(r.value={}))[t]=n.apply(this,arguments)}),function(r){return st(r,o).value[t]}}function Lc(e,t){var n;return(typeof t=="number"?it:t instanceof At?Io:(n=At(t))?(t=n,Io):Vs)(e,t)}function ig(e){return function(){this.removeAttribute(e)}}function sg(e){return function(){this.removeAttributeNS(e.space,e.local)}}function ag(e,t,n){var o,r=n+"",i;return function(){var s=this.getAttribute(e);return s===r?null:s===o?i:i=t(o=s,n)}}function lg(e,t,n){var o,r=n+"",i;return function(){var s=this.getAttributeNS(e.space,e.local);return s===r?null:s===o?i:i=t(o=s,n)}}function cg(e,t,n){var o,r,i;return function(){var s,a=n(this),l;return a==null?void this.removeAttribute(e):(s=this.getAttribute(e),l=a+"",s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a)))}}function ug(e,t,n){var o,r,i;return function(){var s,a=n(this),l;return a==null?void this.removeAttributeNS(e.space,e.local):(s=this.getAttributeNS(e.space,e.local),l=a+"",s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a)))}}function dg(e,t){var n=No(e),o=n==="transform"?Nc:Lc;return this.attrTween(e,typeof t=="function"?(n.local?ug:cg)(n,o,Js(this,"attr."+e,t)):t==null?(n.local?sg:ig)(n):(n.local?lg:ag)(n,o,t))}function fg(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function pg(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function hg(e,t){var n,o;function r(){var i=t.apply(this,arguments);return i!==o&&(n=(o=i)&&pg(e,i)),n}return r._value=t,r}function mg(e,t){var n,o;function r(){var i=t.apply(this,arguments);return i!==o&&(n=(o=i)&&fg(e,i)),n}return r._value=t,r}function gg(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!="function")throw new Error;var o=No(e);return this.tween(n,(o.local?hg:mg)(o,t))}function yg(e,t){return function(){Zs(this,e).delay=+t.apply(this,arguments)}}function bg(e,t){return t=+t,function(){Zs(this,e).delay=t}}function wg(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?yg:bg)(t,e)):st(this.node(),t).delay}function xg(e,t){return function(){yt(this,e).duration=+t.apply(this,arguments)}}function vg(e,t){return t=+t,function(){yt(this,e).duration=t}}function Sg(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?xg:vg)(t,e)):st(this.node(),t).duration}function kg(e,t){if(typeof t!="function")throw new Error;return function(){yt(this,e).ease=t}}function Ng(e){var t=this._id;return arguments.length?this.each(kg(t,e)):st(this.node(),t).ease}function _g(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!="function")throw new Error;yt(this,e).ease=n}}function Eg(e){if(typeof e!="function")throw new Error;return this.each(_g(this._id,e))}function Cg(e){typeof e!="function"&&(e=Ss(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=[],l,c=0;c<s;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&a.push(l);return new It(o,this._parents,this._name,this._id)}function Ag(e){if(e._id!==this._id)throw new Error;for(var t=this._groups,n=e._groups,o=t.length,r=n.length,i=Math.min(o,r),s=new Array(o),a=0;a<i;++a)for(var l=t[a],c=n[a],d=l.length,f=s[a]=new Array(d),u,p=0;p<d;++p)(u=l[p]||c[p])&&(f[p]=u);for(;a<o;++a)s[a]=t[a];return new It(s,this._parents,this._name,this._id)}function Mg(e){return(e+"").trim().split(/^|\s+/).every(function(t){var n=t.indexOf(".");return n>=0&&(t=t.slice(0,n)),!t||t==="start"})}function Ig(e,t,n){var o,r,i=Mg(t)?Zs:yt;return function(){var s=i(this,e),a=s.on;a!==o&&(r=(o=a).copy()).on(t,n),s.on=r}}function Tg(e,t){var n=this._id;return arguments.length<2?st(this.node(),n).on.on(e):this.each(Ig(n,e,t))}function Og(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function Dg(){return this.on("end.remove",Og(this._id))}function Pg(e){var t=this._name,n=this._id;typeof e!="function"&&(e=Dr(e));for(var o=this._groups,r=o.length,i=new Array(r),s=0;s<r;++s)for(var a=o[s],l=a.length,c=i[s]=new Array(l),d,f,u=0;u<l;++u)(d=a[u])&&(f=e.call(d,d.__data__,u,a))&&("__data__"in d&&(f.__data__=d.__data__),c[u]=f,Qr(c[u],t,n,u,c,st(d,n)));return new It(i,this._parents,t,n)}function $g(e){var t=this._name,n=this._id;typeof e!="function"&&(e=vs(e));for(var o=this._groups,r=o.length,i=[],s=[],a=0;a<r;++a)for(var l=o[a],c=l.length,d,f=0;f<c;++f)if(d=l[f]){for(var u=e.call(d,d.__data__,f,l),p,m=st(d,n),h=0,y=u.length;h<y;++h)(p=u[h])&&Qr(p,t,n,h,u,m);i.push(u),s.push(d)}return new It(i,s,t,n)}var Lg=rn.prototype.constructor;function Rg(){return new Lg(this._groups,this._parents)}function Hg(e,t){var n,o,r;return function(){var i=on(this,e),s=(this.style.removeProperty(e),on(this,e));return i===s?null:i===n&&s===o?r:r=t(n=i,o=s)}}function Rc(e){return function(){this.style.removeProperty(e)}}function zg(e,t,n){var o,r=n+"",i;return function(){var s=on(this,e);return s===r?null:s===o?i:i=t(o=s,n)}}function Bg(e,t,n){var o,r,i;return function(){var s=on(this,e),a=n(this),l=a+"";return a==null&&(l=a=(this.style.removeProperty(e),on(this,e))),s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a))}}function Vg(e,t){var n,o,r,i="style."+t,s="end."+i,a;return function(){var l=yt(this,e),c=l.on,d=l.value[i]==null?a||(a=Rc(t)):void 0;(c!==n||r!==d)&&(o=(n=c).copy()).on(s,r=d),l.on=o}}function Fg(e,t,n){var o=(e+="")=="transform"?kc:Lc;return t==null?this.styleTween(e,Hg(e,o)).on("end.style."+e,Rc(e)):typeof t=="function"?this.styleTween(e,Bg(e,o,Js(this,"style."+e,t))).each(Vg(this._id,e)):this.styleTween(e,zg(e,o,t),n).on("end.style."+e,null)}function Kg(e,t,n){return function(o){this.style.setProperty(e,t.call(this,o),n)}}function qg(e,t,n){var o,r;function i(){var s=t.apply(this,arguments);return s!==r&&(o=(r=s)&&Kg(e,s,n)),o}return i._value=t,i}function Yg(e,t,n){var o="style."+(e+="");if(arguments.length<2)return(o=this.tween(o))&&o._value;if(t==null)return this.tween(o,null);if(typeof t!="function")throw new Error;return this.tween(o,qg(e,t,n??""))}function Wg(e){return function(){this.textContent=e}}function Ug(e){return function(){var t=e(this);this.textContent=t??""}}function jg(e){return this.tween("text",typeof e=="function"?Ug(Js(this,"text",e)):Wg(e==null?"":e+""))}function Xg(e){return function(t){this.textContent=e.call(this,t)}}function Gg(e){var t,n;function o(){var r=e.apply(this,arguments);return r!==n&&(t=(n=r)&&Xg(r)),t}return o._value=e,o}function Zg(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;return this.tween(t,Gg(e))}function Jg(){for(var e=this._name,t=this._id,n=Hc(),o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,l,c=0;c<a;++c)if(l=s[c]){var d=st(l,t);Qr(l,e,n,c,s,{time:d.time+d.delay+d.duration,delay:0,duration:d.duration,ease:d.ease})}return new It(o,this._parents,e,n)}function Qg(){var e,t,n=this,o=n._id,r=n.size();return new Promise(function(i,s){var a={value:s},l={value:function(){--r===0&&i()}};n.each(function(){var c=yt(this,o),d=c.on;d!==e&&(t=(e=d).copy(),t._.cancel.push(a),t._.interrupt.push(a),t._.end.push(l)),c.on=t}),r===0&&i()})}var ey=0;function It(e,t,n,o){this._groups=e,this._parents=t,this._name=n,this._id=o}function ty(e){return rn().transition(e)}function Hc(){return++ey}var Mt=rn.prototype;It.prototype=ty.prototype={constructor:It,select:Pg,selectAll:$g,selectChild:Mt.selectChild,selectChildren:Mt.selectChildren,filter:Cg,merge:Ag,selection:Rg,transition:Jg,call:Mt.call,nodes:Mt.nodes,node:Mt.node,size:Mt.size,empty:Mt.empty,each:Mt.each,on:Tg,attr:dg,attrTween:gg,style:Fg,styleTween:Yg,text:jg,textTween:Zg,remove:Dg,tween:rg,delay:wg,duration:Sg,ease:Ng,easeVarying:Eg,end:Qg,[Symbol.iterator]:Mt[Symbol.iterator]};var ny={time:null,delay:0,duration:250,ease:Oc};function oy(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw new Error(`transition ${t} not found`);return n}function ry(e){var t,n;e instanceof It?(t=e._id,e=e._name):(t=Hc(),(n=ny).time=Xr(),e=e==null?null:e+"");for(var o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,l,c=0;c<a;++c)(l=s[c])&&Qr(l,e,t,c,s,n||oy(l,t));return new It(o,this._parents,e,t)}rn.prototype.interrupt=tg;rn.prototype.transition=ry;var ei=e=>()=>e;function iy(e,{sourceEvent:t,target:n,transform:o,dispatch:r}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},transform:{value:o,enumerable:!0,configurable:!0},_:{value:r}})}function Tt(e,t,n){this.k=e,this.x=t,this.y=n}Tt.prototype={constructor:Tt,scale:function(e){return e===1?this:new Tt(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new Tt(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var Ro=new Tt(1,0,0);ea.prototype=Tt.prototype;function ea(e){for(;!e.__zoom;)if(!(e=e.parentNode))return Ro;return e.__zoom}function Qs(e){e.stopImmediatePropagation()}function Lo(e){e.preventDefault(),e.stopImmediatePropagation()}function sy(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function ay(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function zc(){return this.__zoom||Ro}function ly(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function cy(){return navigator.maxTouchPoints||"ontouchstart"in this}function uy(e,t,n){var o=e.invertX(t[0][0])-n[0][0],r=e.invertX(t[1][0])-n[1][0],i=e.invertY(t[0][1])-n[0][1],s=e.invertY(t[1][1])-n[1][1];return e.translate(r>o?(o+r)/2:Math.min(0,o)||Math.max(0,r),s>i?(i+s)/2:Math.min(0,i)||Math.max(0,s))}function ta(){var e=sy,t=ay,n=uy,o=ly,r=cy,i=[0,1/0],s=[[-1/0,-1/0],[1/0,1/0]],a=250,l=zn,c=nn("start","zoom","end"),d,f,u,p=500,m=150,h=0,y=10;function b(S){S.property("__zoom",zc).on("wheel.zoom",E,{passive:!1}).on("mousedown.zoom",I).on("dblclick.zoom",K).filter(r).on("touchstart.zoom",R).on("touchmove.zoom",z).on("touchend.zoom touchcancel.zoom",B).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}b.transform=function(S,M,C,T){var L=S.selection?S.selection():S;L.property("__zoom",zc),S!==L?_(S,M,C,T):L.interrupt().each(function(){N(this,arguments).event(T).start().zoom(null,typeof M=="function"?M.apply(this,arguments):M).end()})},b.scaleBy=function(S,M,C,T){b.scaleTo(S,function(){var L=this.__zoom.k,P=typeof M=="function"?M.apply(this,arguments):M;return L*P},C,T)},b.scaleTo=function(S,M,C,T){b.transform(S,function(){var L=t.apply(this,arguments),P=this.__zoom,V=C==null?v(L):typeof C=="function"?C.apply(this,arguments):C,F=P.invert(V),W=typeof M=="function"?M.apply(this,arguments):M;return n(g(k(P,W),V,F),L,s)},C,T)},b.translateBy=function(S,M,C,T){b.transform(S,function(){return n(this.__zoom.translate(typeof M=="function"?M.apply(this,arguments):M,typeof C=="function"?C.apply(this,arguments):C),t.apply(this,arguments),s)},null,T)},b.translateTo=function(S,M,C,T,L){b.transform(S,function(){var P=t.apply(this,arguments),V=this.__zoom,F=T==null?v(P):typeof T=="function"?T.apply(this,arguments):T;return n(Ro.translate(F[0],F[1]).scale(V.k).translate(typeof M=="function"?-M.apply(this,arguments):-M,typeof C=="function"?-C.apply(this,arguments):-C),P,s)},T,L)};function k(S,M){return M=Math.max(i[0],Math.min(i[1],M)),M===S.k?S:new Tt(M,S.x,S.y)}function g(S,M,C){var T=M[0]-C[0]*S.k,L=M[1]-C[1]*S.k;return T===S.x&&L===S.y?S:new Tt(S.k,T,L)}function v(S){return[(+S[0][0]+ +S[1][0])/2,(+S[0][1]+ +S[1][1])/2]}function _(S,M,C,T){S.on("start.zoom",function(){N(this,arguments).event(T).start()}).on("interrupt.zoom end.zoom",function(){N(this,arguments).event(T).end()}).tween("zoom",function(){var L=this,P=arguments,V=N(L,P).event(T),F=t.apply(L,P),W=C==null?v(F):typeof C=="function"?C.apply(L,P):C,te=Math.max(F[1][0]-F[0][0],F[1][1]-F[0][1]),Z=L.__zoom,re=typeof M=="function"?M.apply(L,P):M,le=l(Z.invert(W).concat(te/Z.k),re.invert(W).concat(te/re.k));return function(oe){if(oe===1)oe=re;else{var H=le(oe),J=te/H[2];oe=new Tt(J,W[0]-H[0]*J,W[1]-H[1]*J)}V.zoom(null,oe)}})}function N(S,M,C){return!C&&S.__zooming||new A(S,M)}function A(S,M){this.that=S,this.args=M,this.active=0,this.sourceEvent=null,this.extent=t.apply(S,M),this.taps=0}A.prototype={event:function(S){return S&&(this.sourceEvent=S),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(S,M){return this.mouse&&S!=="mouse"&&(this.mouse[1]=M.invert(this.mouse[0])),this.touch0&&S!=="touch"&&(this.touch0[1]=M.invert(this.touch0[0])),this.touch1&&S!=="touch"&&(this.touch1[1]=M.invert(this.touch1[0])),this.that.__zoom=M,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(S){var M=De(this.that).datum();c.call(S,this.that,new iy(S,{sourceEvent:this.sourceEvent,target:b,transform:this.that.__zoom,dispatch:c}),M)}};function E(S,...M){if(!e.apply(this,arguments))return;var C=N(this,M).event(S),T=this.__zoom,L=Math.max(i[0],Math.min(i[1],T.k*Math.pow(2,o.apply(this,arguments)))),P=He(S);if(C.wheel)(C.mouse[0][0]!==P[0]||C.mouse[0][1]!==P[1])&&(C.mouse[1]=T.invert(C.mouse[0]=P)),clearTimeout(C.wheel);else{if(T.k===L)return;C.mouse=[P,T.invert(P)],$o(this),C.start()}Lo(S),C.wheel=setTimeout(V,m),C.zoom("mouse",n(g(k(T,L),C.mouse[0],C.mouse[1]),C.extent,s));function V(){C.wheel=null,C.end()}}function I(S,...M){if(u||!e.apply(this,arguments))return;var C=S.currentTarget,T=N(this,M,!0).event(S),L=De(S.view).on("mousemove.zoom",W,!0).on("mouseup.zoom",te,!0),P=He(S,C),V=S.clientX,F=S.clientY;Es(S.view),Qs(S),T.mouse=[P,this.__zoom.invert(P)],$o(this),T.start();function W(Z){if(Lo(Z),!T.moved){var re=Z.clientX-V,le=Z.clientY-F;T.moved=re*re+le*le>h}T.event(Z).zoom("mouse",n(g(T.that.__zoom,T.mouse[0]=He(Z,C),T.mouse[1]),T.extent,s))}function te(Z){L.on("mousemove.zoom mouseup.zoom",null),Cs(Z.view,T.moved),Lo(Z),T.event(Z).end()}}function K(S,...M){if(e.apply(this,arguments)){var C=this.__zoom,T=He(S.changedTouches?S.changedTouches[0]:S,this),L=C.invert(T),P=C.k*(S.shiftKey?.5:2),V=n(g(k(C,P),T,L),t.apply(this,M),s);Lo(S),a>0?De(this).transition().duration(a).call(_,V,T,S):De(this).call(b.transform,V,T,S)}}function R(S,...M){if(e.apply(this,arguments)){var C=S.touches,T=C.length,L=N(this,M,S.changedTouches.length===T).event(S),P,V,F,W;for(Qs(S),V=0;V<T;++V)F=C[V],W=He(F,this),W=[W,this.__zoom.invert(W),F.identifier],L.touch0?!L.touch1&&L.touch0[2]!==W[2]&&(L.touch1=W,L.taps=0):(L.touch0=W,P=!0,L.taps=1+!!d);d&&(d=clearTimeout(d)),P&&(L.taps<2&&(f=W[0],d=setTimeout(function(){d=null},p)),$o(this),L.start())}}function z(S,...M){if(this.__zooming){var C=N(this,M).event(S),T=S.changedTouches,L=T.length,P,V,F,W;for(Lo(S),P=0;P<L;++P)V=T[P],F=He(V,this),C.touch0&&C.touch0[2]===V.identifier?C.touch0[0]=F:C.touch1&&C.touch1[2]===V.identifier&&(C.touch1[0]=F);if(V=C.that.__zoom,C.touch1){var te=C.touch0[0],Z=C.touch0[1],re=C.touch1[0],le=C.touch1[1],oe=(oe=re[0]-te[0])*oe+(oe=re[1]-te[1])*oe,H=(H=le[0]-Z[0])*H+(H=le[1]-Z[1])*H;V=k(V,Math.sqrt(oe/H)),F=[(te[0]+re[0])/2,(te[1]+re[1])/2],W=[(Z[0]+le[0])/2,(Z[1]+le[1])/2]}else if(C.touch0)F=C.touch0[0],W=C.touch0[1];else return;C.zoom("touch",n(g(V,F,W),C.extent,s))}}function B(S,...M){if(this.__zooming){var C=N(this,M).event(S),T=S.changedTouches,L=T.length,P,V;for(Qs(S),u&&clearTimeout(u),u=setTimeout(function(){u=null},p),P=0;P<L;++P)V=T[P],C.touch0&&C.touch0[2]===V.identifier?delete C.touch0:C.touch1&&C.touch1[2]===V.identifier&&delete C.touch1;if(C.touch1&&!C.touch0&&(C.touch0=C.touch1,delete C.touch1),C.touch0)C.touch0[1]=this.__zoom.invert(C.touch0[0]);else if(C.end(),C.taps===2&&(V=He(V,this),Math.hypot(f[0]-V[0],f[1]-V[1])<y)){var F=De(this).on("dblclick.zoom");F&&F.apply(this,arguments)}}}return b.wheelDelta=function(S){return arguments.length?(o=typeof S=="function"?S:ei(+S),b):o},b.filter=function(S){return arguments.length?(e=typeof S=="function"?S:ei(!!S),b):e},b.touchable=function(S){return arguments.length?(r=typeof S=="function"?S:ei(!!S),b):r},b.extent=function(S){return arguments.length?(t=typeof S=="function"?S:ei([[+S[0][0],+S[0][1]],[+S[1][0],+S[1][1]]]),b):t},b.scaleExtent=function(S){return arguments.length?(i[0]=+S[0],i[1]=+S[1],b):[i[0],i[1]]},b.translateExtent=function(S){return arguments.length?(s[0][0]=+S[0][0],s[1][0]=+S[1][0],s[0][1]=+S[0][1],s[1][1]=+S[1][1],b):[[s[0][0],s[0][1]],[s[1][0],s[1][1]]]},b.constrain=function(S){return arguments.length?(n=S,b):n},b.duration=function(S){return arguments.length?(a=+S,b):a},b.interpolate=function(S){return arguments.length?(l=S,b):l},b.on=function(){var S=c.on.apply(c,arguments);return S===c?b:S},b.clickDistance=function(S){return arguments.length?(h=(S=+S)*S,b):Math.sqrt(h)},b.tapDistance=function(S){return arguments.length?(y=+S,b):y},b}var Ke={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:t,sourceHandle:n,targetHandle:o})=>`Couldn't create edge for ${e} handle id: "${e==="source"?n:o}", edge id: ${t}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},Yn=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],sa=["Enter"," ","Escape"],aa={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:t,y:n})=>`Moved selected node ${e}. New position, x: ${t}, y: ${n}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},Wt;(function(e){e.Strict="strict",e.Loose="loose"})(Wt||(Wt={}));var Ot;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(Ot||(Ot={}));var dn;(function(e){e.Partial="partial",e.Full="full"})(dn||(dn={}));var la={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},bt;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(bt||(bt={}));var Kn;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(Kn||(Kn={}));var ee;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(ee||(ee={}));var Bc={[ee.Left]:ee.Right,[ee.Right]:ee.Left,[ee.Top]:ee.Bottom,[ee.Bottom]:ee.Top},ca=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,Qc=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),ua=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var zo=(e,t=[0,0])=>{let{width:n,height:o}=Ue(e),r=e.origin??t,i=n*r[0],s=o*r[1];return{x:e.position.x-i,y:e.position.y-s}},da=(e,t={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let n=!1,o=e.reduce((r,i)=>{let s=typeof i=="string",a=!t.nodeLookup&&!s?i:void 0;return t.nodeLookup&&(a=s?t.nodeLookup.get(i):ua(i)?i:t.nodeLookup.get(i.id)),a?(n=!0,si(r,oi(a,t.nodeOrigin))):r},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return n?ai(o):{x:0,y:0,width:0,height:0}},Wn=(e,t={})=>{let n={x:1/0,y:1/0,x2:-1/0,y2:-1/0},o=!1;return e.forEach(r=>{(t.filter===void 0||t.filter(r))&&(n=si(n,oi(r)),o=!0)}),o?ai(n):{x:0,y:0,width:0,height:0}},ri=(e,t,[n,o,r]=[0,0,1],i=!1,s=!1)=>{let a=(t.x-n)/r,l=(t.y-o)/r,c=t.width/r,d=t.height/r,f=[];for(let u of e.values()){let{measured:p,selectable:m=!0,hidden:h=!1}=u;if(s&&!m||h)continue;let y=p.width??u.width??u.initialWidth??0,b=p.height??u.height??u.initialHeight??0,{x:k,y:g}=u.internals.positionAbsolute,v=ru(a,l,c,d,k,g,y,b),_=y*b,N=i&&v>0;(!u.internals.handleBounds||N||v>=_||u.dragging)&&f.push(u)}return f},eu=(e,t)=>{let n=new Set;return e.forEach(o=>{n.add(o.id)}),t.filter(o=>n.has(o.source)||n.has(o.target))};function dy(e,t){let n=new Map,o=t?.nodes?new Set(t.nodes.map(r=>r.id)):null;return e.forEach(r=>{let i;if(t?.includeHiddenNodes){let{width:s,height:a}=Ue(r);i=s>0&&a>0}else i=!!(r.measured.width&&r.measured.height&&!r.hidden);i&&(!o||o.has(r.id))&&n.set(r.id,r)}),n}async function tu({nodes:e,width:t,height:n,panZoom:o,minZoom:r,maxZoom:i},s){if(e.size===0)return!0;let a=dy(e,s),l=Wn(a),c=Vo(l,t,n,s?.minZoom??r,s?.maxZoom??i,s?.padding??.1);return await o.setViewport(c,{duration:s?.duration,ease:s?.ease,interpolate:s?.interpolate}),!0}function fa({nodeId:e,nextPosition:t,nodeLookup:n,nodeOrigin:o=[0,0],nodeExtent:r,onError:i}){let s=n.get(e),a=s.parentId?n.get(s.parentId):void 0,{x:l,y:c}=a?a.internals.positionAbsolute:{x:0,y:0},d=s.origin??o,f=s.extent||r;if(s.extent==="parent"&&!s.expandParent)if(!a)i?.("005",Ke.error005());else{let{width:p,height:m}=Ue(a);p&&m&&(f=[[l,c],[l+p,c+m]])}else a&&hn(s.extent)&&(f=[[s.extent[0][0]+l,s.extent[0][1]+c],[s.extent[1][0]+l,s.extent[1][1]+c]]);let u=hn(f)?fn(t,f,s.measured):t;return(s.measured.width===void 0||s.measured.height===void 0)&&i?.("015",Ke.error015()),{position:{x:u.x-l+(s.measured.width??0)*d[0],y:u.y-c+(s.measured.height??0)*d[1]},positionAbsolute:u}}async function nu({nodesToRemove:e=[],edgesToRemove:t=[],nodes:n,edges:o,onBeforeDelete:r}){let i=new Set(e.map(u=>u.id)),s=[];for(let u of n){if(u.deletable===!1)continue;let p=i.has(u.id),m=!p&&u.parentId&&s.find(h=>h.id===u.parentId);(p||m)&&s.push(u)}let a=new Set(t.map(u=>u.id)),l=o.filter(u=>u.deletable!==!1),d=eu(s,l);for(let u of l)a.has(u.id)&&!d.find(m=>m.id===u.id)&&d.push(u);if(!r)return{edges:d,nodes:s};let f=await r({nodes:s,edges:d});return typeof f=="boolean"?f?{edges:d,nodes:s}:{edges:[],nodes:[]}:f}var qn=(e,t=0,n=1)=>Math.min(Math.max(e,t),n),fn=(e={x:0,y:0},t,n)=>({x:qn(e.x,t[0][0],t[1][0]-(n?.width??0)),y:qn(e.y,t[0][1],t[1][1]-(n?.height??0))});function ou(e,t,n){let{width:o,height:r}=Ue(n),{x:i,y:s}=n.internals.positionAbsolute;return fn(e,[[i,s],[i+o,s+r]],t)}var Vc=(e,t,n)=>e<t?qn(Math.abs(e-t),1,t)/t:e>n?-qn(Math.abs(e-n),1,t)/t:0,ii=(e,t,n=15,o=40)=>{let r=Vc(e.x,o,t.width-o)*n,i=Vc(e.y,o,t.height-o)*n;return[r,i]},si=(e,t)=>({x:Math.min(e.x,t.x),y:Math.min(e.y,t.y),x2:Math.max(e.x2,t.x2),y2:Math.max(e.y2,t.y2)}),ia=({x:e,y:t,width:n,height:o})=>({x:e,y:t,x2:e+n,y2:t+o}),ai=({x:e,y:t,x2:n,y2:o})=>({x:e,y:t,width:n-e,height:o-t}),Un=(e,t=[0,0])=>{let{x:n,y:o}=ua(e)?e.internals.positionAbsolute:zo(e,t);return{x:n,y:o,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},oi=(e,t=[0,0])=>{let{x:n,y:o}=ua(e)?e.internals.positionAbsolute:zo(e,t);return{x:n,y:o,x2:n+(e.measured?.width??e.width??e.initialWidth??0),y2:o+(e.measured?.height??e.height??e.initialHeight??0)}},pa=(e,t)=>ai(si(ia(e),ia(t))),ru=(e,t,n,o,r,i,s,a)=>{let l=Math.max(0,Math.min(e+n,r+s)-Math.max(e,r)),c=Math.max(0,Math.min(t+o,i+a)-Math.max(t,i));return Math.ceil(l*c)},Bo=(e,t)=>ru(e.x,e.y,e.width,e.height,t.x,t.y,t.width,t.height),ha=e=>Ye(e.width)&&Ye(e.height)&&Ye(e.x)&&Ye(e.y),Ye=e=>!isNaN(e)&&isFinite(e),ma=(e,t)=>(n,o)=>{},jn=(e,t=[1,1])=>({x:t[0]*Math.round(e.x/t[0]),y:t[1]*Math.round(e.y/t[1])}),Xn=({x:e,y:t},[n,o,r],i=!1,s=[1,1])=>{let a={x:(e-n)/r,y:(t-o)/r};return i?jn(a,s):a},pn=({x:e,y:t},[n,o,r])=>({x:e*r+n,y:t*r+o});function Fn(e,t){if(typeof e=="number")return Math.floor((t-t/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(n)}if(typeof e=="string"&&e.endsWith("%")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(t*n*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function fy(e,t,n){if(typeof e=="string"||typeof e=="number"){let o=Fn(e,n),r=Fn(e,t);return{top:o,right:r,bottom:o,left:r,x:r*2,y:o*2}}if(typeof e=="object"){let o=Fn(e.top??e.y??0,n),r=Fn(e.bottom??e.y??0,n),i=Fn(e.left??e.x??0,t),s=Fn(e.right??e.x??0,t);return{top:o,right:s,bottom:r,left:i,x:i+s,y:o+r}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function py(e,t,n,o,r,i){let{x:s,y:a}=pn(e,[t,n,o]),{x:l,y:c}=pn({x:e.x+e.width,y:e.y+e.height},[t,n,o]),d=r-l,f=i-c;return{left:Math.floor(s),top:Math.floor(a),right:Math.floor(d),bottom:Math.floor(f)}}var Vo=(e,t,n,o,r,i)=>{let s=fy(i,t,n),a=(t-s.x)/e.width,l=(n-s.y)/e.height,c=Math.min(a,l),d=qn(c,o,r),f=e.x+e.width/2,u=e.y+e.height/2,p=t/2-f*d,m=n/2-u*d,h=py(e,p,m,d,t,n),y={left:Math.min(h.left-s.left,0),top:Math.min(h.top-s.top,0),right:Math.min(h.right-s.right,0),bottom:Math.min(h.bottom-s.bottom,0)};return{x:p-y.left+y.right,y:m-y.top+y.bottom,zoom:d}},Gn=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function hn(e){return e!=null&&e!=="parent"}function Ue(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function ga(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function ya(e,t={width:0,height:0},n,o,r){let i={...e},s=o.get(n);if(s){let a=s.origin||r;i.x+=s.internals.positionAbsolute.x-(t.width??0)*a[0],i.y+=s.internals.positionAbsolute.y-(t.height??0)*a[1]}return i}function ba(e,t){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}function iu(){let e,t;return{promise:new Promise((o,r)=>{e=o,t=r}),resolve:e,reject:t}}function su(e){return{...aa,...e||{}}}function wa(e){return e===null?null:e?"valid":"invalid"}function Ho(e,{snapGrid:t=[0,0],snapToGrid:n=!1,transform:o,containerBounds:r}){let{x:i,y:s}=We(e),a=Xn({x:i-(r?.left??0),y:s-(r?.top??0)},o),{x:l,y:c}=n?jn(a,t):a;return{xSnapped:l,ySnapped:c,...a}}var li=e=>({width:e.offsetWidth,height:e.offsetHeight}),xa=e=>e?.getRootNode?.()||window?.document,hy=["INPUT","SELECT","TEXTAREA"];function va(e){let t=e.composedPath?.()?.[0]||e.target;return t?.nodeType!==1?!1:hy.includes(t.nodeName)||t.hasAttribute("contenteditable")||!!t.closest(".nokey")}var Sa=e=>"clientX"in e,We=(e,t)=>{let n=Sa(e),o=n?e.clientX:e.touches?.[0].clientX,r=n?e.clientY:e.touches?.[0].clientY;return{x:o-(t?.left??0),y:r-(t?.top??0)}},Fc=(e,t,n,o,r)=>{let i=t.querySelectorAll(`.${e}`);return!i||!i.length?null:Array.from(i).map(s=>{let a=s.getBoundingClientRect();return{id:s.getAttribute("data-handleid"),type:e,nodeId:r,position:s.getAttribute("data-handlepos"),x:(a.left-n.left)/o,y:(a.top-n.top)/o,...li(s)}})};function ci({sourceX:e,sourceY:t,targetX:n,targetY:o,sourceControlX:r,sourceControlY:i,targetControlX:s,targetControlY:a}){let l=e*.125+r*.375+s*.375+n*.125,c=t*.125+i*.375+a*.375+o*.125,d=Math.abs(l-e),f=Math.abs(c-t);return[l,c,d,f]}function ti(e,t){return e>=0?.5*e:t*25*Math.sqrt(-e)}function Kc({pos:e,x1:t,y1:n,x2:o,y2:r,c:i}){switch(e){case ee.Left:return[t-ti(t-o,i),n];case ee.Right:return[t+ti(o-t,i),n];case ee.Top:return[t,n-ti(n-r,i)];case ee.Bottom:return[t,n+ti(r-n,i)]}}function ui({sourceX:e,sourceY:t,sourcePosition:n=ee.Bottom,targetX:o,targetY:r,targetPosition:i=ee.Top,curvature:s=.25}){let[a,l]=Kc({pos:n,x1:e,y1:t,x2:o,y2:r,c:s}),[c,d]=Kc({pos:i,x1:o,y1:r,x2:e,y2:t,c:s}),[f,u,p,m]=ci({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:a,sourceControlY:l,targetControlX:c,targetControlY:d});return[`M${e},${t} C${a},${l} ${c},${d} ${o},${r}`,f,u,p,m]}function ka({sourceX:e,sourceY:t,targetX:n,targetY:o}){let r=Math.abs(n-e)/2,i=n<e?n+r:n-r,s=Math.abs(o-t)/2,a=o<t?o+s:o-s;return[i,a,r,s]}function au({sourceNode:e,targetNode:t,selected:n=!1,zIndex:o=0,elevateOnSelect:r=!1,zIndexMode:i="basic"}){if(i==="manual")return o;let s=r&&n?o+1e3:o,a=Math.max(e.parentId||r&&e.selected?e.internals.z:0,t.parentId||r&&t.selected?t.internals.z:0);return s+a}function lu({sourceNode:e,targetNode:t,width:n,height:o,transform:r}){let i=si(oi(e),oi(t));i.x===i.x2&&(i.x2+=1),i.y===i.y2&&(i.y2+=1);let s={x:-r[0]/r[2],y:-r[1]/r[2],width:n/r[2],height:o/r[2]};return Bo(s,ai(i))>0}var my=({source:e,sourceHandle:t,target:n,targetHandle:o})=>`xy-edge__${e}${t||""}-${n}${o||""}`,gy=(e,t)=>t.some(n=>n.source===e.source&&n.target===e.target&&(n.sourceHandle===e.sourceHandle||!n.sourceHandle&&!e.sourceHandle)&&(n.targetHandle===e.targetHandle||!n.targetHandle&&!e.targetHandle)),cu=(e,t,n={})=>{if(!e.source||!e.target)return n.onError?.("006",Ke.error006()),t;let o=n.getEdgeId||my,r;return ca(e)?r={...e}:r={...e,id:o(e)},gy(r,t)?t:(r.sourceHandle===null&&delete r.sourceHandle,r.targetHandle===null&&delete r.targetHandle,t.concat(r))};function di({sourceX:e,sourceY:t,targetX:n,targetY:o}){let[r,i,s,a]=ka({sourceX:e,sourceY:t,targetX:n,targetY:o});return[`M ${e},${t}L ${n},${o}`,r,i,s,a]}var qc={[ee.Left]:{x:-1,y:0},[ee.Right]:{x:1,y:0},[ee.Top]:{x:0,y:-1},[ee.Bottom]:{x:0,y:1}},yy=({source:e,sourcePosition:t=ee.Bottom,target:n})=>t===ee.Left||t===ee.Right?e.x<n.x?{x:1,y:0}:{x:-1,y:0}:e.y<n.y?{x:0,y:1}:{x:0,y:-1},Yc=(e,t)=>Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2)),by=(e,t,n)=>e.x===t.x&&t.x===n.x&&(t.y-e.y)*(n.y-t.y)>=0||e.y===t.y&&t.y===n.y&&(t.x-e.x)*(n.x-t.x)>=0;function wy({source:e,sourcePosition:t=ee.Bottom,target:n,targetPosition:o=ee.Top,center:r,offset:i,stepPosition:s}){let a=qc[t],l=qc[o],c={x:e.x+a.x*i,y:e.y+a.y*i},d={x:n.x+l.x*i,y:n.y+l.y*i},f=yy({source:c,sourcePosition:t,target:d}),u=f.x!==0?"x":"y",p=f[u],m=[],h,y,b={x:0,y:0},k={x:0,y:0},[,,g,v]=ka({sourceX:e.x,sourceY:e.y,targetX:n.x,targetY:n.y});if(a[u]*l[u]===-1){u==="x"?(h=r.x??c.x+(d.x-c.x)*s,y=r.y??(c.y+d.y)/2):(h=r.x??(c.x+d.x)/2,y=r.y??c.y+(d.y-c.y)*s);let E=[{x:h,y:c.y},{x:h,y:d.y}],I=[{x:c.x,y},{x:d.x,y}];a[u]===p?m=u==="x"?E:I:m=u==="x"?I:E}else{let E=[{x:c.x,y:d.y}],I=[{x:d.x,y:c.y}];if(u==="x"?m=a.x===p?I:E:m=a.y===p?E:I,t===o){let S=Math.abs(e[u]-n[u]);if(S<=i){let M=Math.min(i-1,i-S);a[u]===p?b[u]=(c[u]>e[u]?-1:1)*M:k[u]=(d[u]>n[u]?-1:1)*M}}if(t!==o){let S=u==="x"?"y":"x",M=a[u]===l[S],C=c[S]>d[S],T=c[S]<d[S];(a[u]===1&&(!M&&C||M&&T)||a[u]!==1&&(!M&&T||M&&C))&&(m=u==="x"?E:I)}let K={x:c.x+b.x,y:c.y+b.y},R={x:d.x+k.x,y:d.y+k.y},z=Math.max(Math.abs(K.x-m[0].x),Math.abs(R.x-m[0].x)),B=Math.max(Math.abs(K.y-m[0].y),Math.abs(R.y-m[0].y));z>=B?(h=(K.x+R.x)/2,y=m[0].y):(h=m[0].x,y=(K.y+R.y)/2)}let _={x:c.x+b.x,y:c.y+b.y},N={x:d.x+k.x,y:d.y+k.y},A=[];for(let E of[e,_,...m,N,n]){let[I,K]=A.slice(-2);K&&by(I,K,E)&&A.pop(),A.push(E)}return[A,h,y,g,v]}function xy(e,t,n,o){let r=Math.min(Yc(e,t)/2,Yc(t,n)/2,o),{x:i,y:s}=t;if(e.x===i&&i===n.x||e.y===s&&s===n.y)return`L${i} ${s}`;if(e.y===s){let c=e.x<n.x?-1:1,d=e.y<n.y?1:-1;return`L ${i+r*c},${s}Q ${i},${s} ${i},${s+r*d}`}let a=e.x<n.x?1:-1,l=e.y<n.y?-1:1;return`L ${i},${s+r*l}Q ${i},${s} ${i+r*a},${s}`}function Fo({sourceX:e,sourceY:t,sourcePosition:n=ee.Bottom,targetX:o,targetY:r,targetPosition:i=ee.Top,borderRadius:s=5,centerX:a,centerY:l,offset:c=20,stepPosition:d=.5}){let[f,u,p,m,h]=wy({source:{x:e,y:t},sourcePosition:n,target:{x:o,y:r},targetPosition:i,center:{x:a,y:l},offset:c,stepPosition:d}),y=`M${f[0].x} ${f[0].y}`;for(let b=1;b<f.length-1;b++)y+=xy(f[b-1],f[b],f[b+1],s);return y+=`L${f[f.length-1].x} ${f[f.length-1].y}`,[y,u,p,m,h]}function Wc(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function uu(e){let{sourceNode:t,targetNode:n}=e;if(!Wc(t)||!Wc(n))return null;let o=t.internals.handleBounds||Uc(t.handles),r=n.internals.handleBounds||Uc(n.handles),i=jc(o?.source??[],e.sourceHandle),s=jc(e.connectionMode===Wt.Strict?r?.target??[]:(r?.target??[]).concat(r?.source??[]),e.targetHandle);if(!i||!s)return e.onError?.("008",Ke.error008(i?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let a=i?.position||ee.Bottom,l=s?.position||ee.Top,c=Ut(t,i,a),d=Ut(n,s,l);return{sourceX:c.x,sourceY:c.y,targetX:d.x,targetY:d.y,sourcePosition:a,targetPosition:l}}function Uc(e){if(!e)return null;let t=[],n=[];for(let o of e)o.width=o.width??1,o.height=o.height??1,o.type==="source"?t.push(o):o.type==="target"&&n.push(o);return{source:t,target:n}}function Ut(e,t,n=ee.Left,o=!1){let r=(t?.x??0)+e.internals.positionAbsolute.x,i=(t?.y??0)+e.internals.positionAbsolute.y,{width:s,height:a}=t??Ue(e);if(o)return{x:r+s/2,y:i+a/2};switch(t?.position??n){case ee.Top:return{x:r+s/2,y:i};case ee.Right:return{x:r+s,y:i+a/2};case ee.Bottom:return{x:r+s/2,y:i+a};case ee.Left:return{x:r,y:i+a/2}}}function jc(e,t){return e&&(t?e.find(n=>n.id===t):e[0])||null}function fi(e,t){return e?typeof e=="string"?e:`${t?`${t}__`:""}${Object.keys(e).sort().map(o=>`${o}=${e[o]}`).join("&")}`:""}function du(e,{id:t,defaultColor:n,defaultMarkerStart:o,defaultMarkerEnd:r}){let i=new Set;return e.reduce((s,a)=>([a.markerStart||o,a.markerEnd||r].forEach(l=>{if(l&&typeof l=="object"){let c=fi(l,t);i.has(c)||(s.push({id:c,color:l.color||n,...l}),i.add(c))}}),s),[]).sort((s,a)=>s.id.localeCompare(a.id))}var fu=1e3,vy=10,Na={nodeOrigin:[0,0],nodeExtent:Yn,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},Sy={...Na,checkEquality:!0};function _a(e,t){let n={...e};for(let o in t)t[o]!==void 0&&(n[o]=t[o]);return n}function pu(e,t,n){let o=_a(Na,n);for(let r of e.values())if(r.parentId)Ca(r,e,t,o);else{let i=zo(r,o.nodeOrigin),s=hn(r.extent)?r.extent:o.nodeExtent,a=fn(i,s,Ue(r));r.internals.positionAbsolute=a}}function ky(e,t){if(!e.handles)return e.measured?t?.internals.handleBounds:void 0;let n=[],o=[];for(let r of e.handles){let i={id:r.id,width:r.width??1,height:r.height??1,nodeId:e.id,x:r.x,y:r.y,position:r.position,type:r.type};r.type==="source"?n.push(i):r.type==="target"&&o.push(i)}return{source:n,target:o}}function Ea(e){return e==="manual"}function pi(e,t,n,o={}){let r=_a(Sy,o),i={i:0},s=new Map(t),a=r?.elevateNodesOnSelect&&!Ea(r.zIndexMode)?fu:0,l=e.length>0,c=!1;t.clear(),n.clear();for(let d of e){let f=s.get(d.id);if(r.checkEquality&&d===f?.internals.userNode)t.set(d.id,f);else{let u=zo(d,r.nodeOrigin),p=hn(d.extent)?d.extent:r.nodeExtent,m=fn(u,p,Ue(d));f={...r.defaults,...d,measured:{width:d.measured?.width,height:d.measured?.height},internals:{positionAbsolute:m,handleBounds:ky(d,f),z:hu(d,a,r.zIndexMode),userNode:d}},t.set(d.id,f)}(f.measured===void 0||f.measured.width===void 0||f.measured.height===void 0)&&!f.hidden&&(l=!1),d.parentId&&Ca(f,t,n,o,i),c||(c=d.selected??!1)}return{nodesInitialized:l,hasSelectedNodes:c}}function Ny(e,t){if(!e.parentId)return;let n=t.get(e.parentId);n?n.set(e.id,e):t.set(e.parentId,new Map([[e.id,e]]))}function Ca(e,t,n,o,r){let{elevateNodesOnSelect:i,nodeOrigin:s,nodeExtent:a,zIndexMode:l}=_a(Na,o),c=e.parentId,d=t.get(c);if(!d){console.warn(`Parent node ${c} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}Ny(e,n),r&&!d.parentId&&d.internals.rootParentIndex===void 0&&l==="auto"&&(d.internals.rootParentIndex=++r.i,d.internals.z=d.internals.z+r.i*vy),r&&d.internals.rootParentIndex!==void 0&&(r.i=d.internals.rootParentIndex);let f=i&&!Ea(l)?fu:0,{x:u,y:p,z:m}=_y(e,d,s,a,f,l),{positionAbsolute:h}=e.internals,y=u!==h.x||p!==h.y;(y||m!==e.internals.z)&&t.set(e.id,{...e,internals:{...e.internals,positionAbsolute:y?{x:u,y:p}:h,z:m}})}function hu(e,t,n){let o=Ye(e.zIndex)?e.zIndex:0;return Ea(n)?o:o+(e.selected?t:0)}function _y(e,t,n,o,r,i){let{x:s,y:a}=t.internals.positionAbsolute,l=Ue(e),c=zo(e,n),d=hn(e.extent)?fn(c,e.extent,l):c,f=fn({x:s+d.x,y:a+d.y},o,l);e.extent==="parent"&&(f=ou(f,l,t));let u=hu(e,r,i),p=t.internals.z??0;return{x:f.x,y:f.y,z:p>=u?p+1:u}}function hi(e,t,n,o=[0,0]){let r=[],i=new Map;for(let s of e){let a=t.get(s.parentId);if(!a)continue;let l=i.get(s.parentId)?.expandedRect??Un(a),c=pa(l,s.rect);i.set(s.parentId,{expandedRect:c,parent:a})}return i.size>0&&i.forEach(({expandedRect:s,parent:a},l)=>{let c=a.internals.positionAbsolute,d=Ue(a),f=a.origin??o,u=s.x<c.x?Math.round(Math.abs(c.x-s.x)):0,p=s.y<c.y?Math.round(Math.abs(c.y-s.y)):0,m=Math.max(d.width,Math.round(s.width)),h=Math.max(d.height,Math.round(s.height)),y=(m-d.width)*f[0],b=(h-d.height)*f[1];(u>0||p>0||y||b)&&(r.push({id:l,type:"position",position:{x:a.position.x-u+y,y:a.position.y-p+b}}),n.get(l)?.forEach(k=>{e.some(g=>g.id===k.id)||r.push({id:k.id,type:"position",position:{x:k.position.x+u,y:k.position.y+p}})})),(d.width<s.width||d.height<s.height||u||p)&&r.push({id:l,type:"dimensions",setAttributes:!0,dimensions:{width:m+(u?f[0]*u-y:0),height:h+(p?f[1]*p-b:0)}})}),r}function mu(e,t,n,o,r,i,s){let a=o?.querySelector(".xyflow__viewport"),l=!1;if(!a)return{changes:[],updatedInternals:l};let c=[],d=window.getComputedStyle(a),{m22:f}=new window.DOMMatrixReadOnly(d.transform),u=[];for(let p of e.values()){let m=t.get(p.id);if(!m)continue;if(m.hidden){t.set(m.id,{...m,internals:{...m.internals,handleBounds:void 0}}),l=!0;continue}let h=li(p.nodeElement),y=m.measured.width!==h.width||m.measured.height!==h.height;if(!!(h.width&&h.height&&(y||!m.internals.handleBounds||p.force))){let k=p.nodeElement.getBoundingClientRect(),g=hn(m.extent)?m.extent:i,{positionAbsolute:v}=m.internals;if(m.parentId&&m.extent==="parent"){let N=t.get(m.parentId);N&&(v=ou(v,h,N))}else g&&(v=fn(v,g,h));let _={...m,measured:h,internals:{...m.internals,positionAbsolute:v,handleBounds:{source:Fc("source",p.nodeElement,k,f,m.id),target:Fc("target",p.nodeElement,k,f,m.id)}}};t.set(m.id,_),m.parentId&&Ca(_,t,n,{nodeOrigin:r,zIndexMode:s}),l=!0,y&&(c.push({id:m.id,type:"dimensions",dimensions:h}),m.expandParent&&m.parentId&&u.push({id:m.id,parentId:m.parentId,rect:Un(_,r)}))}}if(u.length>0){let p=hi(u,t,n,r);c.push(...p)}return{changes:c,updatedInternals:l}}async function gu({delta:e,panZoom:t,transform:n,translateExtent:o,width:r,height:i}){if(!t||!e.x&&!e.y)return!1;let s=await t.setViewportConstrained({x:n[0]+e.x,y:n[1]+e.y,zoom:n[2]},[[0,0],[r,i]],o);return!!s&&(s.x!==n[0]||s.y!==n[1]||s.k!==n[2])}function Xc(e,t,n,o,r,i){let s=r,a=o.get(s)||new Map;o.set(s,a.set(n,t)),s=`${r}-${e}`;let l=o.get(s)||new Map;if(o.set(s,l.set(n,t)),i){s=`${r}-${e}-${i}`;let c=o.get(s)||new Map;o.set(s,c.set(n,t))}}function Aa(e,t,n){e.clear(),t.clear();for(let o of n){let{source:r,target:i,sourceHandle:s=null,targetHandle:a=null}=o,l={edgeId:o.id,source:r,target:i,sourceHandle:s,targetHandle:a},c=`${r}-${s}--${i}-${a}`,d=`${i}-${a}--${r}-${s}`;Xc("source",l,d,e,r,s),Xc("target",l,c,e,i,a),t.set(o.id,o)}}function yu(e,t){if(!e.parentId)return!1;let n=t.get(e.parentId);return n?n.selected?!0:yu(n,t):!1}function Gc(e,t,n){let o=e;do{if(o?.matches?.(t))return!0;if(o===n)return!1;o=o?.parentElement}while(o);return!1}function Ey(e,t,n,o,r){let i=new Map;for(let[s,a]of e)if((r?a.id===o:a.selected||a.id===o)&&(r||!a.parentId||!yu(a,e))&&(a.draggable||t&&typeof a.draggable>"u")){let c=e.get(s);c&&i.set(s,{id:s,position:c.position||{x:0,y:0},distance:{x:n.x-c.internals.positionAbsolute.x,y:n.y-c.internals.positionAbsolute.y},extent:c.extent,parentId:c.parentId,origin:c.origin,expandParent:c.expandParent,internals:{positionAbsolute:c.internals.positionAbsolute||{x:0,y:0}},measured:{width:c.measured.width??0,height:c.measured.height??0}})}return i}function na({nodeId:e,dragItems:t,nodeLookup:n,dragging:o=!0}){let r=[];for(let[s,a]of t){let l=n.get(s)?.internals.userNode;l&&r.push({...l,position:a.position,dragging:o})}if(!e)return[r[0],r];let i=n.get(e)?.internals.userNode;return[i?{...i,position:t.get(e)?.position||i.position,dragging:o}:r[0],r]}function Cy({dragItems:e,snapGrid:t,x:n,y:o}){let r=e.values().next().value;if(!r)return null;let i={x:n-r.distance.x,y:o-r.distance.y},s=jn(i,t);return{x:s.x-i.x,y:s.y-i.y}}function bu({onNodeMouseDown:e,getStoreItems:t,onDragStart:n,onDrag:o,onDragStop:r}){let i={x:null,y:null},s=0,a=new Map,l=!1,c={x:0,y:0},d=null,f=!1,u=null,p=!1,m=!1,h=null;function y({noDragClassName:k,handleSelector:g,domNode:v,isSelectable:_,nodeId:N,nodeClickDistance:A=0}){u=De(v);function E({x:z,y:B}){let{nodeLookup:S,nodeExtent:M,snapGrid:C,snapToGrid:T,nodeOrigin:L,onNodeDrag:P,onSelectionDrag:V,onError:F,updateNodePositions:W}=t();i={x:z,y:B};let te=!1,Z=a.size>1,re=Z&&M?ia(Wn(a)):null,le=Z&&T?Cy({dragItems:a,snapGrid:C,x:z,y:B}):null;for(let[oe,H]of a){if(!S.has(oe))continue;let J={x:z-H.distance.x,y:B-H.distance.y};T&&(J=le?{x:Math.round(J.x+le.x),y:Math.round(J.y+le.y)}:jn(J,C));let ae=null;if(Z&&M&&!H.extent&&re){let{positionAbsolute:ne}=H.internals,ce=ne.x-re.x+M[0][0],de=ne.x+H.measured.width-re.x2+M[1][0],fe=ne.y-re.y+M[0][1],ge=ne.y+H.measured.height-re.y2+M[1][1];ae=[[ce,fe],[de,ge]]}let{position:se,positionAbsolute:U}=fa({nodeId:oe,nextPosition:J,nodeLookup:S,nodeExtent:ae||M,nodeOrigin:L,onError:F});te=te||H.position.x!==se.x||H.position.y!==se.y,H.position=se,H.internals.positionAbsolute=U}if(m=m||te,!!te&&(W(a,!0),h&&(o||P||!N&&V))){let[oe,H]=na({nodeId:N,dragItems:a,nodeLookup:S});o?.(h,a,oe,H),P?.(h,oe,H),N||V?.(h,H)}}async function I(){if(!d)return;let{transform:z,panBy:B,autoPanSpeed:S,autoPanOnNodeDrag:M}=t();if(!M){l=!1,cancelAnimationFrame(s);return}let[C,T]=ii(c,d,S);(C!==0||T!==0)&&(i.x=(i.x??0)-C/z[2],i.y=(i.y??0)-T/z[2],await B({x:C,y:T})&&E(i)),s=requestAnimationFrame(I)}function K(z){let{nodeLookup:B,multiSelectionActive:S,nodesDraggable:M,transform:C,snapGrid:T,snapToGrid:L,selectNodesOnDrag:P,onNodeDragStart:V,onSelectionDragStart:F,unselectNodesAndEdges:W}=t();f=!0;let te=!!N&&!S&&!B.get(N)?.selected;(!P||!_)&&!S&&N&&(B.get(N)?.selected||W()),_&&P&&N&&e?.(N);let Z=Ho(z.sourceEvent,{transform:C,snapGrid:T,snapToGrid:L,containerBounds:d});if(i=Z,a=Ey(B,M,Z,N,te),a.size>0&&(n||V||!N&&F)){let[re,le]=na({nodeId:N,dragItems:a,nodeLookup:B});n?.(z.sourceEvent,a,re,le),V?.(z.sourceEvent,re,le),N||F?.(z.sourceEvent,le)}}let R=As().clickDistance(A).on("start",z=>{let{domNode:B,nodeDragThreshold:S,transform:M,snapGrid:C,snapToGrid:T}=t();d=B?.getBoundingClientRect()||null,p=!1,m=!1,h=z.sourceEvent,S===0&&K(z),i=Ho(z.sourceEvent,{transform:M,snapGrid:C,snapToGrid:T,containerBounds:d}),c=We(z.sourceEvent,d)}).on("drag",z=>{let{autoPanOnNodeDrag:B,transform:S,snapGrid:M,snapToGrid:C,nodeDragThreshold:T,nodeLookup:L}=t(),P=Ho(z.sourceEvent,{transform:S,snapGrid:M,snapToGrid:C,containerBounds:d});if(h=z.sourceEvent,(z.sourceEvent.type==="touchmove"&&z.sourceEvent.touches.length>1||N&&!L.has(N))&&(p=!0),!p){if(!l&&B&&f&&(l=!0,I()),!f){let V=We(z.sourceEvent,d),F=V.x-c.x,W=V.y-c.y;Math.sqrt(F*F+W*W)>T&&K(z)}(i.x!==P.xSnapped||i.y!==P.ySnapped)&&a&&f&&(c=We(z.sourceEvent,d),E(P))}}).on("end",z=>{if(!f||p){p&&a.size>0&&t().updateNodePositions(a,!1);return}if(l=!1,f=!1,cancelAnimationFrame(s),a.size>0){let{nodeLookup:B,updateNodePositions:S,onNodeDragStop:M,onSelectionDragStop:C}=t();if(m&&(S(a,!1),m=!1),r||M||!N&&C){let[T,L]=na({nodeId:N,dragItems:a,nodeLookup:B,dragging:!1});r?.(z.sourceEvent,a,T,L),M?.(z.sourceEvent,T,L),N||C?.(z.sourceEvent,L)}}}).filter(z=>{let B=z.target;return!z.button&&(!k||!Gc(B,`.${k}`,v))&&(!g||Gc(B,g,v))});u.call(R)}function b(){u?.on(".drag",null)}return{update:y,destroy:b}}function Ay(e,t,n){let o=[],r={x:e.x-n,y:e.y-n,width:n*2,height:n*2};for(let i of t.values())Bo(r,Un(i))>0&&o.push(i);return o}var My=250;function Iy(e,t,n,o){let r=[],i=1/0,s=Ay(e,n,t+My);for(let a of s){let l=[...a.internals.handleBounds?.source??[],...a.internals.handleBounds?.target??[]];for(let c of l){if(o.nodeId===c.nodeId&&o.type===c.type&&o.id===c.id)continue;let{x:d,y:f}=Ut(a,c,c.position,!0),u=Math.sqrt(Math.pow(d-e.x,2)+Math.pow(f-e.y,2));u>t||(u<i?(r=[{...c,x:d,y:f}],i=u):u===i&&r.push({...c,x:d,y:f}))}}if(!r.length)return null;if(r.length>1){let a=o.type==="source"?"target":"source";return r.find(l=>l.type===a)??r[0]}return r[0]}function wu(e,t,n,o,r,i=!1){let s=o.get(e);if(!s)return null;let a=r==="strict"?s.internals.handleBounds?.[t]:[...s.internals.handleBounds?.source??[],...s.internals.handleBounds?.target??[]],l=(n?a?.find(c=>c.id===n):a?.[0])??null;return l&&i?{...l,...Ut(s,l,l.position,!0)}:l}function xu(e,t){return e||(t?.classList.contains("target")?"target":t?.classList.contains("source")?"source":null)}function Ty(e,t){let n=null;return t?n=!0:e&&!t&&(n=!1),n}var vu=()=>!0;function Oy(e,{connectionMode:t,connectionRadius:n,handleId:o,nodeId:r,edgeUpdaterType:i,isTarget:s,domNode:a,nodeLookup:l,lib:c,autoPanOnConnect:d,flowId:f,panBy:u,cancelConnection:p,onConnectStart:m,onConnect:h,onConnectEnd:y,isValidConnection:b=vu,onReconnectEnd:k,updateConnection:g,getTransform:v,getFromHandle:_,autoPanSpeed:N,dragThreshold:A=1,handleDomNode:E}){let I=xa(e.target),K=0,R,{x:z,y:B}=We(e),S=xu(i,E),M=a?.getBoundingClientRect(),C=!1;if(!M||!S)return;let T=wu(r,S,o,l,t);if(!T)return;let L=We(e,M),P=!1,V=null,F=!1,W=null;function te(){if(!d||!M)return;let[se,U]=ii(L,M,N);u({x:se,y:U}),K=requestAnimationFrame(te)}let Z={...T,nodeId:r,type:S,position:T.position},re=l.get(r),oe={inProgress:!0,isValid:null,from:Ut(re,Z,ee.Left,!0),fromHandle:Z,fromPosition:Z.position,fromNode:re,to:L,toHandle:null,toPosition:Bc[Z.position],toNode:null,pointer:L};function H(){C=!0,g(oe),m?.(e,{nodeId:r,handleId:o,handleType:S})}A===0&&H();function J(se){if(!C){let{x:ge,y:Pe}=We(se),Se=ge-z,be=Pe-B;if(!(Se*Se+be*be>A*A))return;H()}if(!_()||!Z){ae(se);return}let U=v();L=We(se,M),R=Iy(Xn(L,U,!1,[1,1]),n,l,Z),P||(te(),P=!0);let ne=Su(se,{handle:R,connectionMode:t,fromNodeId:r,fromHandleId:o,fromType:s?"target":"source",isValidConnection:b,doc:I,lib:c,flowId:f,nodeLookup:l});W=ne.handleDomNode,V=ne.connection,F=Ty(!!R,ne.isValid);let ce=l.get(r),de=ce?Ut(ce,Z,ee.Left,!0):oe.from,fe={...oe,from:de,isValid:F,to:ne.toHandle&&F?pn({x:ne.toHandle.x,y:ne.toHandle.y},U):L,toHandle:ne.toHandle,toPosition:F&&ne.toHandle?ne.toHandle.position:Bc[Z.position],toNode:ne.toHandle?l.get(ne.toHandle.nodeId):null,pointer:L};g(fe),oe=fe}function ae(se){if(!("touches"in se&&se.touches.length>0)){if(C){(R||W)&&V&&F&&h?.(V);let{inProgress:U,...ne}=oe,ce={...ne,toPosition:oe.toHandle?oe.toPosition:null};y?.(se,ce),i&&k?.(se,ce)}p(),cancelAnimationFrame(K),P=!1,F=!1,V=null,W=null,I.removeEventListener("mousemove",J),I.removeEventListener("mouseup",ae),I.removeEventListener("touchmove",J),I.removeEventListener("touchend",ae)}}I.addEventListener("mousemove",J),I.addEventListener("mouseup",ae),I.addEventListener("touchmove",J),I.addEventListener("touchend",ae)}function Su(e,{handle:t,connectionMode:n,fromNodeId:o,fromHandleId:r,fromType:i,doc:s,lib:a,flowId:l,isValidConnection:c=vu,nodeLookup:d}){let f=i==="target",u=t?s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`):null,{x:p,y:m}=We(e),h=s.elementFromPoint(p,m),y=h?.classList.contains(`${a}-flow__handle`)?h:u,b={handleDomNode:y,isValid:!1,connection:null,toHandle:null};if(y){let k=xu(void 0,y),g=y.getAttribute("data-nodeid"),v=y.getAttribute("data-handleid"),_=y.classList.contains("connectable"),N=y.classList.contains("connectableend");if(!g||!k)return b;let A={source:f?g:o,sourceHandle:f?v:r,target:f?o:g,targetHandle:f?r:v};b.connection=A;let I=_&&N&&(n===Wt.Strict?f&&k==="source"||!f&&k==="target":g!==o||v!==r);b.isValid=I&&c(A),b.toHandle=wu(g,k,v,d,n,!0)}return b}var mi={onPointerDown:Oy,isValid:Su};function ku({domNode:e,panZoom:t,getTransform:n,getViewScale:o}){let r=De(e);function i({translateExtent:a,width:l,height:c,zoomStep:d=1,pannable:f=!0,zoomable:u=!0,inversePan:p=!1}){let m=g=>{if(g.sourceEvent.type!=="wheel"||!t)return;let v=n(),_=g.sourceEvent.ctrlKey&&Gn()?10:1,N=-g.sourceEvent.deltaY*(g.sourceEvent.deltaMode===1?.05:g.sourceEvent.deltaMode?1:.002)*d,A=v[2]*Math.pow(2,N*_);t.scaleTo(A)},h=[0,0],y=g=>{(g.sourceEvent.type==="mousedown"||g.sourceEvent.type==="touchstart")&&(h=[g.sourceEvent.clientX??g.sourceEvent.touches[0].clientX,g.sourceEvent.clientY??g.sourceEvent.touches[0].clientY])},b=g=>{let v=n();if(g.sourceEvent.type!=="mousemove"&&g.sourceEvent.type!=="touchmove"||!t)return;let _=[g.sourceEvent.clientX??g.sourceEvent.touches[0].clientX,g.sourceEvent.clientY??g.sourceEvent.touches[0].clientY],N=[_[0]-h[0],_[1]-h[1]];h=_;let A=o()*Math.max(v[2],Math.log(v[2]))*(p?-1:1),E={x:v[0]-N[0]*A,y:v[1]-N[1]*A},I=[[0,0],[l,c]];t.setViewportConstrained({x:E.x,y:E.y,zoom:v[2]},I,a)},k=ta().on("start",y).on("zoom",f?b:null).on("zoom.wheel",u?m:null);r.call(k,{})}function s(){r.on("zoom",null)}return{update:i,destroy:s,pointer:He}}var gi=e=>({x:e.x,y:e.y,zoom:e.k}),oa=({x:e,y:t,zoom:n})=>Ro.translate(e,t).scale(n),Yt=(e,t)=>e.target.closest(`.${t}`),Nu=(e,t)=>t===2&&Array.isArray(e)&&e.includes(2),Dy=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,ra=(e,t=0,n=Dy,o=()=>{})=>{let r=typeof t=="number"&&t>0;return r||o(),r?e.transition().duration(t).ease(n).on("end",o):e},_u=e=>{let t=e.ctrlKey&&Gn()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*t};function Py({zoomPanValues:e,noWheelClassName:t,d3Selection:n,d3Zoom:o,panOnScrollMode:r,panOnScrollSpeed:i,zoomOnPinch:s,onPanZoomStart:a,onPanZoom:l,onPanZoomEnd:c}){return d=>{if(Yt(d,t))return d.ctrlKey&&d.preventDefault(),!1;d.preventDefault(),d.stopImmediatePropagation();let f=n.property("__zoom").k||1;if(d.ctrlKey&&s){let y=He(d),b=_u(d),k=f*Math.pow(2,b);o.scaleTo(n,k,y,d);return}let u=d.deltaMode===1?20:1,p=r===Ot.Vertical?0:d.deltaX*u,m=r===Ot.Horizontal?0:d.deltaY*u;!Gn()&&d.shiftKey&&r!==Ot.Vertical&&(p=d.deltaY*u,m=0),o.translateBy(n,-(p/f)*i,-(m/f)*i,{internal:!0});let h=gi(n.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?l?.(d,h):(e.isPanScrolling=!0,a?.(d,h)),e.panScrollTimeout=setTimeout(()=>{c?.(d,h),e.isPanScrolling=!1},150)}}function $y({noWheelClassName:e,preventScrolling:t,d3ZoomHandler:n}){return function(o,r){let i=o.type==="wheel",s=!t&&i&&!o.ctrlKey,a=Yt(o,e);if(o.ctrlKey&&i&&a&&o.preventDefault(),s||a)return null;o.preventDefault(),n.call(this,o,r)}}function Ly({zoomPanValues:e,onDraggingChange:t,onPanZoomStart:n}){return o=>{if(o.sourceEvent?.internal)return;let r=gi(o.transform);e.mouseButton=o.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=r,o.sourceEvent?.type==="mousedown"&&t(!0),n&&n?.(o.sourceEvent,r)}}function Ry({zoomPanValues:e,panOnDrag:t,onPaneContextMenu:n,onTransformChange:o,onPanZoom:r}){return i=>{e.usedRightMouseButton=!!(n&&Nu(t,e.mouseButton??0)),i.sourceEvent?.sync||o([i.transform.x,i.transform.y,i.transform.k]),r&&!i.sourceEvent?.internal&&r?.(i.sourceEvent,gi(i.transform))}}function Hy({zoomPanValues:e,panOnDrag:t,panOnScroll:n,onDraggingChange:o,onPanZoomEnd:r,onPaneContextMenu:i}){return s=>{if(!s.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,i&&Nu(t,e.mouseButton??0)&&!e.usedRightMouseButton&&s.sourceEvent&&i(s.sourceEvent),e.usedRightMouseButton=!1,o(!1),r)){let a=gi(s.transform);e.prevViewport=a,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{r?.(s.sourceEvent,a)},n?150:0)}}}function zy({panActivationKeyPressed:e,zoomActivationKeyPressed:t,zoomOnScroll:n,zoomOnPinch:o,panOnDrag:r,panOnScroll:i,zoomOnDoubleClick:s,userSelectionActive:a,noWheelClassName:l,noPanClassName:c,lib:d,connectionInProgress:f}){return u=>{let p=t||n,m=o&&u.ctrlKey,h=u.type==="wheel";if(u.button===1&&u.type==="mousedown"&&(Yt(u,`${d}-flow__node`)||Yt(u,`${d}-flow__edge`)||Yt(u,`${d}-flow__selection`)||Yt(u,`${d}-flow__nodesselection`)))return!0;if(!r&&!p&&!i&&!s&&!o||a||f&&!h||Yt(u,l)&&h||Yt(u,c)&&(!h||i&&h&&!t)||!o&&u.ctrlKey&&h)return!1;if(!o&&u.type==="touchstart"&&u.touches?.length>1)return u.preventDefault(),!1;if(!p&&!i&&!m&&h||!r&&(u.type==="mousedown"||u.type==="touchstart")||Array.isArray(r)&&!r.includes(u.button)&&u.type==="mousedown")return!1;let y=Array.isArray(r)&&r.includes(u.button)||!u.button||u.button<=1;return(!u.ctrlKey||h||e)&&y}}function Eu({domNode:e,minZoom:t,maxZoom:n,translateExtent:o,viewport:r,onPanZoom:i,onPanZoomStart:s,onPanZoomEnd:a,onDraggingChange:l}){let c={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},d=e.getBoundingClientRect(),f=[[0,0],[d.width,d.height]],u=typeof ResizeObserver<"u"?new ResizeObserver(B=>{let S=B[0];S?.contentRect&&(f=[[0,0],[S.contentRect.width,S.contentRect.height]])}):null;u?.observe(e);let p=ta().extent(()=>f).scaleExtent([t,n]).translateExtent(o),m=De(e).call(p);v({x:r.x,y:r.y,zoom:qn(r.zoom,t,n)},[[0,0],[d.width,d.height]],o);let h=m.on("wheel.zoom"),y=m.on("dblclick.zoom");p.wheelDelta(_u);async function b(B,S){return m?new Promise(M=>{p?.interpolate(S?.interpolate==="linear"?Hn:zn).transform(ra(m,S?.duration,S?.ease,()=>M(!0)),B)}):!1}function k({noWheelClassName:B,noPanClassName:S,onPaneContextMenu:M,userSelectionActive:C,panOnScroll:T,panOnDrag:L,panOnScrollMode:P,panOnScrollSpeed:V,preventScrolling:F,zoomOnPinch:W,zoomOnScroll:te,zoomOnDoubleClick:Z,panActivationKeyPressed:re=!1,zoomActivationKeyPressed:le,lib:oe,onTransformChange:H,connectionInProgress:J,paneClickDistance:ae,selectionOnDrag:se}){C&&!c.isZoomingOrPanning&&p.on("zoom",null);let U=T&&!le&&!C;p.clickDistance(se?1/0:!Ye(ae)||ae<0?0:ae);let ne=U?Py({zoomPanValues:c,noWheelClassName:B,d3Selection:m,d3Zoom:p,panOnScrollMode:P,panOnScrollSpeed:V,zoomOnPinch:W,onPanZoomStart:s,onPanZoom:i,onPanZoomEnd:a}):$y({noWheelClassName:B,preventScrolling:F,d3ZoomHandler:h});m.on("wheel.zoom",ne,{passive:!1});let ce=Ly({zoomPanValues:c,onDraggingChange:l,onPanZoomStart:s});p.on("start",ce);let de=Ry({zoomPanValues:c,panOnDrag:L,onPaneContextMenu:!!M,onPanZoom:i,onTransformChange:H});p.on("zoom",de);let fe=Hy({zoomPanValues:c,panOnDrag:L,panOnScroll:T,onPaneContextMenu:M,onPanZoomEnd:a,onDraggingChange:l});p.on("end",fe);let ge=zy({panActivationKeyPressed:re,zoomActivationKeyPressed:le,panOnDrag:L,zoomOnScroll:te,panOnScroll:T,zoomOnDoubleClick:Z,zoomOnPinch:W,userSelectionActive:C,noPanClassName:S,noWheelClassName:B,lib:oe,connectionInProgress:J});p.filter(ge),Z?m.on("dblclick.zoom",y):m.on("dblclick.zoom",null)}function g(){p.on("zoom",null),u?.disconnect()}async function v(B,S,M){let C=oa(B),T=p?.constrain()(C,S,M);return T&&await b(T),T}async function _(B,S){let M=oa(B);return await b(M,S),M}function N(B){if(m){let S=oa(B),M=m.property("__zoom");(M.k!==B.zoom||M.x!==B.x||M.y!==B.y)&&p?.transform(m,S,null,{sync:!0})}}function A(){let B=m?ea(m.node()):{x:0,y:0,k:1};return{x:B.x,y:B.y,zoom:B.k}}async function E(B,S){return m?new Promise(M=>{p?.interpolate(S?.interpolate==="linear"?Hn:zn).scaleTo(ra(m,S?.duration,S?.ease,()=>M(!0)),B)}):!1}async function I(B,S){return m?new Promise(M=>{p?.interpolate(S?.interpolate==="linear"?Hn:zn).scaleBy(ra(m,S?.duration,S?.ease,()=>M(!0)),B)}):!1}function K(B){p?.scaleExtent(B)}function R(B){p?.translateExtent(B)}function z(B){let S=!Ye(B)||B<0?0:B;p?.clickDistance(S)}return{update:k,destroy:g,setViewport:_,setViewportConstrained:v,getViewport:A,scaleTo:E,scaleBy:I,setScaleExtent:K,setTranslateExtent:R,syncViewport:N,setClickDistance:z}}var jt;(function(e){e.Line="line",e.Handle="handle"})(jt||(jt={}));function By({width:e,prevWidth:t,height:n,prevHeight:o,affectsX:r,affectsY:i}){let s=e-t,a=n-o,l=[s>0?1:s<0?-1:0,a>0?1:a<0?-1:0];return s&&r&&(l[0]=l[0]*-1),a&&i&&(l[1]=l[1]*-1),l}function Zc(e){let t=e.includes("right")||e.includes("left"),n=e.includes("bottom")||e.includes("top"),o=e.includes("left"),r=e.includes("top");return{isHorizontal:t,isVertical:n,affectsX:o,affectsY:r}}function Kt(e,t){return Math.max(0,t-e)}function qt(e,t){return Math.max(0,e-t)}function ni(e,t,n){return Math.max(0,t-e,e-n)}function Jc(e,t){return e?!t:t}function Vy(e,t,n,o,r,i,s,a){let{affectsX:l,affectsY:c}=t,{isHorizontal:d,isVertical:f}=t,u=d&&f,{xSnapped:p,ySnapped:m}=n,{minWidth:h,maxWidth:y,minHeight:b,maxHeight:k}=o,{x:g,y:v,width:_,height:N,aspectRatio:A}=e,E=Math.floor(d?p-e.pointerX:0),I=Math.floor(f?m-e.pointerY:0),K=_+(l?-E:E),R=N+(c?-I:I),z=-i[0]*_,B=-i[1]*N,S=ni(K,h,y),M=ni(R,b,k);if(s){let L=0,P=0;l&&E<0?L=Kt(g+E+z,s[0][0]):!l&&E>0&&(L=qt(g+K+z,s[1][0])),c&&I<0?P=Kt(v+I+B,s[0][1]):!c&&I>0&&(P=qt(v+R+B,s[1][1])),S=Math.max(S,L),M=Math.max(M,P)}if(a){let L=0,P=0;l&&E>0?L=qt(g+E,a[0][0]):!l&&E<0&&(L=Kt(g+K,a[1][0])),c&&I>0?P=qt(v+I,a[0][1]):!c&&I<0&&(P=Kt(v+R,a[1][1])),S=Math.max(S,L),M=Math.max(M,P)}if(r){if(d){let L=ni(K/A,b,k)*A;if(S=Math.max(S,L),s){let P=0;!l&&!c||l&&!c&&u?P=qt(v+B+K/A,s[1][1])*A:P=Kt(v+B+(l?E:-E)/A,s[0][1])*A,S=Math.max(S,P)}if(a){let P=0;!l&&!c||l&&!c&&u?P=Kt(v+K/A,a[1][1])*A:P=qt(v+(l?E:-E)/A,a[0][1])*A,S=Math.max(S,P)}}if(f){let L=ni(R*A,h,y)/A;if(M=Math.max(M,L),s){let P=0;!l&&!c||c&&!l&&u?P=qt(g+R*A+z,s[1][0])/A:P=Kt(g+(c?I:-I)*A+z,s[0][0])/A,M=Math.max(M,P)}if(a){let P=0;!l&&!c||c&&!l&&u?P=Kt(g+R*A,a[1][0])/A:P=qt(g+(c?I:-I)*A,a[0][0])/A,M=Math.max(M,P)}}}I=I+(I<0?M:-M),E=E+(E<0?S:-S),r&&(u?K>R*A?I=(Jc(l,c)?-E:E)/A:E=(Jc(l,c)?-I:I)*A:d?(I=E/A,c=l):(E=I*A,l=c));let C=l?g+E:g,T=c?v+I:v;return{width:_+(l?-E:E),height:N+(c?-I:I),x:i[0]*E*(l?-1:1)+C,y:i[1]*I*(c?-1:1)+T}}var Cu={width:0,height:0,x:0,y:0},Fy={...Cu,pointerX:0,pointerY:0,aspectRatio:1};function Ky(e,t,n){let o=t.position.x+e.position.x,r=t.position.y+e.position.y,i=e.measured.width??0,s=e.measured.height??0,a=n[0]*i,l=n[1]*s;return[[o-a,r-l],[o+i-a,r+s-l]]}function Au({domNode:e,nodeId:t,getStoreItems:n,onChange:o,onEnd:r}){let i=De(e),s={controlDirection:Zc("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function a({controlPosition:c,boundaries:d,keepAspectRatio:f,resizeDirection:u,onResizeStart:p,onResize:m,onResizeEnd:h,shouldResize:y}){let b={...Cu},k={...Fy};s={boundaries:d,resizeDirection:u,keepAspectRatio:f,controlDirection:Zc(c)};let g,v=null,_=[],N,A,E,I=As().on("start",K=>{let{nodeLookup:R,transform:z,snapGrid:B,snapToGrid:S,nodeOrigin:M,paneDomNode:C}=n();if(g=R.get(t),!g)return;v=C?.getBoundingClientRect()??null;let{xSnapped:T,ySnapped:L}=Ho(K.sourceEvent,{transform:z,snapGrid:B,snapToGrid:S,containerBounds:v});b={width:g.measured.width??0,height:g.measured.height??0,x:g.position.x??0,y:g.position.y??0},k={...b,pointerX:T,pointerY:L,aspectRatio:b.width/b.height},N=void 0,A=hn(g.extent)?g.extent:void 0,g.parentId&&(g.extent==="parent"||g.expandParent)&&(N=R.get(g.parentId)),N&&g.extent==="parent"&&(A=[[0,0],[N.measured.width,N.measured.height]]),_=[],E=void 0;for(let[P,V]of R)if(V.parentId===t&&(_.push({id:P,position:{...V.position},extent:V.extent}),V.extent==="parent"||V.expandParent)){let F=Ky(V,g,V.origin??M);E?E=[[Math.min(F[0][0],E[0][0]),Math.min(F[0][1],E[0][1])],[Math.max(F[1][0],E[1][0]),Math.max(F[1][1],E[1][1])]]:E=F}p?.(K,{...b})}).on("drag",K=>{let{transform:R,snapGrid:z,snapToGrid:B,nodeOrigin:S}=n(),M=Ho(K.sourceEvent,{transform:R,snapGrid:z,snapToGrid:B,containerBounds:v}),C=[];if(!g)return;let{x:T,y:L,width:P,height:V}=b,F={},W=g.origin??S,{width:te,height:Z,x:re,y:le}=Vy(k,s.controlDirection,M,s.boundaries,s.keepAspectRatio,W,A,E),oe=te!==P,H=Z!==V,J=re!==T&&oe,ae=le!==L&&H;if(!J&&!ae&&!oe&&!H)return;let se={prevValues:{...b},startX:k.x,startY:k.y,childNodes:_.map(de=>({...de,position:{...de.position}}))};if((J||ae||W[0]===1||W[1]===1)&&(F.x=J?re:b.x,F.y=ae?le:b.y,b.x=F.x,b.y=F.y,_.length>0)){let de=re-T,fe=le-L;for(let ge of _)ge.position={x:ge.position.x-de+W[0]*(te-P),y:ge.position.y-fe+W[1]*(Z-V)},C.push(ge)}if((oe||H)&&(F.width=oe&&(!s.resizeDirection||s.resizeDirection==="horizontal")?te:b.width,F.height=H&&(!s.resizeDirection||s.resizeDirection==="vertical")?Z:b.height,b.width=F.width,b.height=F.height),N&&g.expandParent){let de=W[0]*(F.width??0);F.x&&F.x<de&&(b.x=de,k.x=k.x-(F.x-de));let fe=W[1]*(F.height??0);F.y&&F.y<fe&&(b.y=fe,k.y=k.y-(F.y-fe))}let U=By({width:b.width,prevWidth:P,height:b.height,prevHeight:V,affectsX:s.controlDirection.affectsX,affectsY:s.controlDirection.affectsY}),ne={...b,direction:U};if(y?.(K,ne)===!1){b=se.prevValues,k.x=se.startX,k.y=se.startY,_.forEach((de,fe)=>{de.position=se.childNodes[fe].position});return}m?.(K,ne),o(F,C)}).on("end",K=>{h?.(K,{...b}),r?.({...b})});i.call(I)}function l(){i.on(".drag",null)}return{update:a,destroy:l}}var Vu=Vi(require("react"),1),Fu=Vi(Lu(),1);var Hu={},Ru=e=>{let t,n=new Set,o=(d,f)=>{let u=typeof d=="function"?d(t):d;if(!Object.is(u,t)){let p=t;t=f??(typeof u!="object"||u===null)?u:Object.assign({},t,u),n.forEach(m=>m(t,p))}},r=()=>t,l={setState:o,getState:r,getInitialState:()=>c,subscribe:d=>(n.add(d),()=>n.delete(d)),destroy:()=>{(Hu.env?Hu.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},c=t=e(o,r,l);return l},zu=e=>e?Ru(e):Ru;var{useDebugValue:a0}=Vu.default,{useSyncExternalStoreWithSelector:l0}=Fu.default,c0=e=>e;function Ia(e,t=c0,n){let o=l0(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,n);return a0(o),o}var Bu=(e,t)=>{let n=zu(e),o=(r,i=t)=>Ia(n,r,i);return Object.assign(o,n),o},Ku=(e,t)=>e?Bu(e,t):Bu;function ve(e,t){if(Object.is(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;if(e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(let[o,r]of e)if(!Object.is(r,t.get(o)))return!1;return!0}if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let o of e)if(!t.has(o))return!1;return!0}let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;for(let o of n)if(!Object.prototype.hasOwnProperty.call(t,o)||!Object.is(e[o],t[o]))return!1;return!0}var u0=require("react-dom"),vi=(0,D.createContext)(null),d0=vi.Provider,gd=Ke.error001("react");function me(e,t){let n=(0,D.useContext)(vi);if(n===null)throw new Error(gd);return Ia(n,e,t)}function we(){let e=(0,D.useContext)(vi);if(e===null)throw new Error(gd);return(0,D.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var qu={display:"none"},f0={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},yd="react-flow__node-desc",bd="react-flow__edge-desc",p0="react-flow__aria-live",h0=e=>e.ariaLiveMessage,m0=e=>e.ariaLabelConfig;function g0({rfId:e}){let t=me(h0);return(0,$.jsx)("div",{id:`${p0}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:f0,children:t})}function y0({rfId:e,disableKeyboardA11y:t}){let n=me(m0);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)("div",{id:`${yd}-${e}`,style:qu,children:t?n["node.a11yDescription.default"]:n["node.a11yDescription.keyboardDisabled"]}),(0,$.jsx)("div",{id:`${bd}-${e}`,style:qu,children:n["edge.a11yDescription.default"]}),!t&&(0,$.jsx)(g0,{rfId:e})]})}var Si=(0,D.forwardRef)(({position:e="top-left",children:t,className:n,style:o,...r},i)=>{let s=`${e}`.split("-");return(0,$.jsx)("div",{className:Ne(["react-flow__panel",n,...s]),style:o,ref:i,...r,children:t})});Si.displayName="Panel";var Yu="https://reactflow.dev?utm_source=attribution";function b0({proOptions:e,position:t="bottom-right"}){return(0,D.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,$.jsx)(Si,{position:t,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${Yu}`,children:(0,$.jsx)("a",{href:Yu,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var w0=e=>{let t=[],n=[];for(let[,o]of e.nodeLookup)o.selected&&t.push(o.internals.userNode);for(let[,o]of e.edgeLookup)o.selected&&n.push(o);return{selectedNodes:t,selectedEdges:n}},bi=e=>e.id;function x0(e,t){return ve(e.selectedNodes.map(bi),t.selectedNodes.map(bi))&&ve(e.selectedEdges.map(bi),t.selectedEdges.map(bi))}function v0({onSelectionChange:e}){let t=we(),{selectedNodes:n,selectedEdges:o}=me(w0,x0);return(0,D.useEffect)(()=>{let r={nodes:n,edges:o};e?.(r),t.getState().onSelectionChangeHandlers.forEach(i=>i(r))},[n,o,e]),null}var S0=e=>!!e.onSelectionChangeHandlers;function k0({onSelectionChange:e}){let t=me(S0);return e||t?(0,$.jsx)(v0,{onSelectionChange:e}):null}var wd=[0,0],N0={x:0,y:0,zoom:1},_0=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],Wu=[..._0,"rfId"],E0=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),Uu={translateExtent:Yn,nodeOrigin:wd,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function C0(e){let{setNodes:t,setEdges:n,setMinZoom:o,setMaxZoom:r,setTranslateExtent:i,setNodeExtent:s,reset:a,setDefaultNodesAndEdges:l}=me(E0,ve),c=we();(0,D.useEffect)(()=>(l(e.defaultNodes,e.defaultEdges),()=>{d.current=Uu,a()}),[]);let d=(0,D.useRef)(Uu);return(0,D.useEffect)(()=>{for(let f of Wu){let u=e[f],p=d.current[f];u!==p&&(typeof e[f]>"u"||(f==="nodes"?t(u):f==="edges"?n(u):f==="minZoom"?o(u):f==="maxZoom"?r(u):f==="translateExtent"?i(u):f==="nodeExtent"?s(u):f==="ariaLabelConfig"?c.setState({ariaLabelConfig:su(u)}):f==="fitView"?c.setState({fitViewQueued:u}):f==="fitViewOptions"?c.setState({fitViewOptions:u}):c.setState({[f]:u})))}d.current=e},Wu.map(f=>e[f])),null}function ju(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function A0(e){let[t,n]=(0,D.useState)(e==="system"?null:e);return(0,D.useEffect)(()=>{if(e!=="system"){n(e);return}let o=ju(),r=()=>n(o?.matches?"dark":"light");return r(),o?.addEventListener("change",r),()=>{o?.removeEventListener("change",r)}},[e]),t!==null?t:ju()?.matches?"dark":"light"}var Xu=typeof document<"u"?document:null;function Ko(e=null,t={target:Xu,actInsideInputWithModifier:!0}){let[n,o]=(0,D.useState)(!1),r=(0,D.useRef)(!1),i=(0,D.useRef)(new Set([])),[s,a]=(0,D.useMemo)(()=>{if(e!==null){let c=(Array.isArray(e)?e:[e]).filter(f=>typeof f=="string").map(f=>f.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),d=c.reduce((f,u)=>f.concat(...u),[]);return[c,d]}return[[],[]]},[e]);return(0,D.useEffect)(()=>{let l=t?.target??Xu,c=t?.actInsideInputWithModifier??!0;if(e!==null){let d=p=>{if(r.current=p.ctrlKey||p.metaKey||p.shiftKey||p.altKey,(!r.current||r.current&&!c)&&va(p))return!1;let h=Zu(p.code,a);if(i.current.add(p[h]),Gu(s,i.current,!1)){let y=p.composedPath?.()?.[0]||p.target,b=y?.nodeName==="BUTTON"||y?.nodeName==="A";t.preventDefault!==!1&&(r.current||!b)&&p.preventDefault(),o(!0)}},f=p=>{let m=Zu(p.code,a);Gu(s,i.current,!0)?(o(!1),i.current.clear()):i.current.delete(p[m]),p.key==="Meta"&&i.current.clear(),r.current=!1},u=()=>{i.current.clear(),o(!1)};return l?.addEventListener("keydown",d),l?.addEventListener("keyup",f),window.addEventListener("blur",u),window.addEventListener("contextmenu",u),()=>{l?.removeEventListener("keydown",d),l?.removeEventListener("keyup",f),window.removeEventListener("blur",u),window.removeEventListener("contextmenu",u)}}},[e,o]),n}function Gu(e,t,n){return e.filter(o=>n||o.length===t.size).some(o=>o.every(r=>t.has(r)))}function Zu(e,t){return t.includes(e)?"code":"key"}var M0=()=>{let e=we();return(0,D.useMemo)(()=>({zoomIn:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1.2,t):!1},zoomOut:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1/1.2,t):!1},zoomTo:async(t,n)=>{let{panZoom:o}=e.getState();return o?o.scaleTo(t,n):!1},getZoom:()=>e.getState().transform[2],setViewport:async(t,n)=>{let{transform:[o,r,i],panZoom:s}=e.getState();return s?(await s.setViewport({x:t.x??o,y:t.y??r,zoom:t.zoom??i},n),!0):!1},getViewport:()=>{let[t,n,o]=e.getState().transform;return{x:t,y:n,zoom:o}},setCenter:async(t,n,o)=>e.getState().setCenter(t,n,o),fitBounds:async(t,n)=>{let{width:o,height:r,minZoom:i,maxZoom:s,panZoom:a}=e.getState(),l=Vo(t,o,r,i,s,n?.padding??.1);return a?(await a.setViewport(l,{duration:n?.duration,ease:n?.ease,interpolate:n?.interpolate}),!0):!1},screenToFlowPosition:(t,n={})=>{let{transform:o,snapGrid:r,snapToGrid:i,domNode:s}=e.getState();if(!s)return t;let{x:a,y:l}=s.getBoundingClientRect(),c={x:t.x-a,y:t.y-l},d=n.snapGrid??r,f=n.snapToGrid??i;return Xn(c,o,f,d)},flowToScreenPosition:t=>{let{transform:n,domNode:o}=e.getState();if(!o)return t;let{x:r,y:i}=o.getBoundingClientRect(),s=pn(t,n);return{x:s.x+r,y:s.y+i}}}),[])};function xd(e,t){let n=[],o=new Map,r=[];for(let i of e)if(i.type==="add"){r.push(i);continue}else if(i.type==="remove"||i.type==="replace")o.set(i.id,[i]);else{let s=o.get(i.id);s?s.push(i):o.set(i.id,[i])}for(let i of t){let s=o.get(i.id);if(!s){n.push(i);continue}if(s[0].type==="remove")continue;if(s[0].type==="replace"){n.push({...s[0].item});continue}let a={...i};for(let l of s)I0(l,a);n.push(a)}return r.length&&r.forEach(i=>{i.index!==void 0?n.splice(i.index,0,{...i.item}):n.push({...i.item})}),n}function I0(e,t){switch(e.type){case"select":{t.selected=e.selected;break}case"position":{typeof e.position<"u"&&(t.position=e.position),typeof e.dragging<"u"&&(t.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(t.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(t.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(t.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(t.resizing=e.resizing);break}}}function vd(e,t){return xd(e,t)}function Sd(e,t){return xd(e,t)}function mn(e,t){return{id:e,type:"select",selected:t}}function Jn(e,t=new Set){let n=[];for(let[o,r]of e){let i=t.has(o);!(r.selected===void 0&&!i)&&r.selected!==i&&n.push(mn(r.id,i))}return n}function Ju({items:e=[],lookup:t}){let n=[],o=new Map(e.map(r=>[r.id,r]));for(let[r,i]of e.entries()){let s=t.get(i.id),a=s?.internals?.userNode??s;a!==void 0&&a!==i&&n.push({id:i.id,item:i,type:"replace"}),a===void 0&&n.push({item:i,type:"add",index:r})}for(let[r]of t)o.get(r)===void 0&&n.push({id:r,type:"remove"});return n}function Qu(e){return{id:e.id,type:"remove"}}var T0=ma("React Flow","https://reactflow.dev/");function Pa(e,t,n={}){return cu(e,t,{...n,onError:n.onError??T0})}var ed=e=>Qc(e),O0=e=>ca(e);function kd(e){return(0,D.forwardRef)(e)}var Nd=typeof window<"u"?D.useLayoutEffect:D.useEffect;function td(e){let[t,n]=(0,D.useState)(BigInt(0)),[o]=(0,D.useState)(()=>D0(()=>n(r=>r+BigInt(1))));return Nd(()=>{let r=o.get();r.length&&(e(r),o.reset())},[t]),o}function D0(e){let t=[];return{get:()=>t,reset:()=>{t=[]},push:n=>{t.push(n),e()}}}var _d=(0,D.createContext)(null);function P0({children:e}){let t=we(),n=(0,D.useCallback)(a=>{let{nodes:l=[],setNodes:c,hasDefaultNodes:d,onNodesChange:f,nodeLookup:u,fitViewQueued:p,onNodesChangeMiddlewareMap:m}=t.getState(),h=l;for(let b of a)h=typeof b=="function"?b(h):b;let y=Ju({items:h,lookup:u});for(let b of m.values())y=b(y);d&&c(h),y.length>0?f?.(y):p&&window.requestAnimationFrame(()=>{let{fitViewQueued:b,nodes:k,setNodes:g}=t.getState();b&&g(k)})},[]),o=td(n),r=(0,D.useCallback)(a=>{let{edges:l=[],setEdges:c,hasDefaultEdges:d,onEdgesChange:f,edgeLookup:u}=t.getState(),p=l;for(let m of a)p=typeof m=="function"?m(p):m;d?c(p):f&&f(Ju({items:p,lookup:u}))},[]),i=td(r),s=(0,D.useMemo)(()=>({nodeQueue:o,edgeQueue:i}),[]);return(0,$.jsx)(_d.Provider,{value:s,children:e})}function $0(){let e=(0,D.useContext)(_d);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var L0=e=>!!e.panZoom;function qo(){let e=M0(),t=we(),n=$0(),o=me(L0),r=(0,D.useMemo)(()=>{let i=f=>t.getState().nodeLookup.get(f),s=f=>{n.nodeQueue.push(f)},a=f=>{n.edgeQueue.push(f)},l=f=>{let{nodeLookup:u,nodeOrigin:p}=t.getState(),m=ed(f)?f:u.get(f.id),h=m.parentId?ya(m.position,m.measured,m.parentId,u,p):m.position,y={...m,position:h,width:m.measured?.width??m.width,height:m.measured?.height??m.height};return Un(y,m.parentId?void 0:p)},c=(f,u,p={replace:!1})=>{s(m=>m.map(h=>{if(h.id===f){let y=typeof u=="function"?u(h):u;return p.replace&&ed(y)?y:{...h,...y}}return h}))},d=(f,u,p={replace:!1})=>{a(m=>m.map(h=>{if(h.id===f){let y=typeof u=="function"?u(h):u;return p.replace&&O0(y)?y:{...h,...y}}return h}))};return{getNodes:()=>t.getState().nodes.map(f=>({...f})),getNode:f=>i(f)?.internals.userNode,getInternalNode:i,getEdges:()=>{let{edges:f=[]}=t.getState();return f.map(u=>({...u}))},getEdge:f=>t.getState().edgeLookup.get(f),setNodes:s,setEdges:a,addNodes:f=>{let u=Array.isArray(f)?f:[f];n.nodeQueue.push(p=>[...p,...u])},addEdges:f=>{let u=Array.isArray(f)?f:[f];n.edgeQueue.push(p=>[...p,...u])},toObject:()=>{let{nodes:f=[],edges:u=[],transform:p}=t.getState(),[m,h,y]=p;return{nodes:f.map(b=>({...b})),edges:u.map(b=>({...b})),viewport:{x:m,y:h,zoom:y}}},deleteElements:async({nodes:f=[],edges:u=[]})=>{let{nodes:p,edges:m,onNodesDelete:h,onEdgesDelete:y,triggerNodeChanges:b,triggerEdgeChanges:k,onDelete:g,onBeforeDelete:v}=t.getState(),{nodes:_,edges:N}=await nu({nodesToRemove:f,edgesToRemove:u,nodes:p,edges:m,onBeforeDelete:v}),A=N.length>0,E=_.length>0;if(A){let I=N.map(Qu);y?.(N),k(I)}if(E){let I=_.map(Qu);h?.(_),b(I)}return(E||A)&&g?.({nodes:_,edges:N}),{deletedNodes:_,deletedEdges:N}},getIntersectingNodes:(f,u=!0,p)=>{let m=ha(f),h=m?f:l(f),y=p!==void 0;if(!h)return[];let{nodeOrigin:b}=t.getState();return(p||t.getState().nodes).filter(k=>{let g=t.getState().nodeLookup.get(k.id);if(g&&!m&&(k.id===f.id||!g.internals.positionAbsolute))return!1;let v=Un(y?k:g,b),_=Bo(v,h);return u&&_>0||_>=v.width*v.height||_>=h.width*h.height})},isNodeIntersecting:(f,u,p=!0)=>{let h=ha(f)?f:l(f);if(!h)return!1;let y=Bo(h,u);return p&&y>0||y>=u.width*u.height||y>=h.width*h.height},updateNode:c,updateNodeData:(f,u,p={replace:!1})=>{c(f,m=>{let h=typeof u=="function"?u(m):u;return p.replace?{...m,data:h}:{...m,data:{...m.data,...h}}},p)},updateEdge:d,updateEdgeData:(f,u,p={replace:!1})=>{d(f,m=>{let h=typeof u=="function"?u(m):u;return p.replace?{...m,data:h}:{...m,data:{...m.data,...h}}},p)},getNodesBounds:f=>{let{nodeLookup:u,nodeOrigin:p}=t.getState();return da(f,{nodeLookup:u,nodeOrigin:p})},getHandleConnections:({type:f,id:u,nodeId:p})=>Array.from(t.getState().connectionLookup.get(`${p}-${f}${u?`-${u}`:""}`)?.values()??[]),getNodeConnections:({type:f,handleId:u,nodeId:p})=>Array.from(t.getState().connectionLookup.get(`${p}${f?u?`-${f}-${u}`:`-${f}`:""}`)?.values()??[]),fitView:async f=>{let u=t.getState().fitViewResolver??iu();return t.setState({fitViewQueued:!0,fitViewOptions:f,fitViewResolver:u}),n.nodeQueue.push(p=>[...p]),u.promise}}},[]);return(0,D.useMemo)(()=>({...r,...e,viewportInitialized:o}),[o])}var nd=e=>e.selected,R0=typeof window<"u"?window:void 0;function H0({deleteKeyCode:e,multiSelectionKeyCode:t}){let n=we(),{deleteElements:o}=qo(),r=Ko(e,{actInsideInputWithModifier:!1}),i=Ko(t,{target:R0});(0,D.useEffect)(()=>{if(r){let{edges:s,nodes:a}=n.getState();o({nodes:a.filter(nd),edges:s.filter(nd)}),n.setState({nodesSelectionActive:!1})}},[r]),(0,D.useEffect)(()=>{n.setState({multiSelectionActive:i})},[i])}function z0(e){let t=we();(0,D.useEffect)(()=>{let n=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let o=li(e.current);(o.height===0||o.width===0)&&t.getState().onError?.("004",Ke.error004()),t.setState({width:o.width||500,height:o.height||500})};if(e.current){n(),window.addEventListener("resize",n);let o=new ResizeObserver(()=>n());return o.observe(e.current),()=>{window.removeEventListener("resize",n),o.disconnect()}}},[])}var ki={position:"absolute",width:"100%",height:"100%",top:0,left:0},B0=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function V0({onPaneContextMenu:e,zoomOnScroll:t=!0,zoomOnPinch:n=!0,panOnScroll:o=!1,panActivationKeyPressed:r,panOnScrollSpeed:i=.5,panOnScrollMode:s=Ot.Free,zoomOnDoubleClick:a=!0,panOnDrag:l=!0,defaultViewport:c,translateExtent:d,minZoom:f,maxZoom:u,zoomActivationKeyCode:p,preventScrolling:m=!0,children:h,noWheelClassName:y,noPanClassName:b,onViewportChange:k,isControlledViewport:g,paneClickDistance:v,selectionOnDrag:_}){let N=we(),A=(0,D.useRef)(null),{userSelectionActive:E,lib:I,connectionInProgress:K}=me(B0,ve),R=Ko(p),z=(0,D.useRef)();z0(A);let B=(0,D.useCallback)(S=>{k?.({x:S[0],y:S[1],zoom:S[2]}),g||N.setState({transform:S})},[k,g]);return(0,D.useEffect)(()=>{if(A.current){z.current=Eu({domNode:A.current,minZoom:f,maxZoom:u,translateExtent:d,viewport:c,onDraggingChange:T=>N.setState(L=>L.paneDragging===T?L:{paneDragging:T}),onPanZoomStart:(T,L)=>{let{onViewportChangeStart:P,onMoveStart:V}=N.getState();V?.(T,L),P?.(L)},onPanZoom:(T,L)=>{let{onViewportChange:P,onMove:V}=N.getState();V?.(T,L),P?.(L)},onPanZoomEnd:(T,L)=>{let{onViewportChangeEnd:P,onMoveEnd:V}=N.getState();V?.(T,L),P?.(L)}});let{x:S,y:M,zoom:C}=z.current.getViewport();return N.setState({panZoom:z.current,transform:[S,M,C],domNode:A.current.closest(".react-flow")}),()=>{z.current?.destroy()}}},[]),(0,D.useEffect)(()=>{z.current?.update({onPaneContextMenu:e,zoomOnScroll:t,zoomOnPinch:n,panOnScroll:o,panActivationKeyPressed:r,panOnScrollSpeed:i,panOnScrollMode:s,zoomOnDoubleClick:a,panOnDrag:l,zoomActivationKeyPressed:R,preventScrolling:m,noPanClassName:b,userSelectionActive:E,noWheelClassName:y,lib:I,onTransformChange:B,connectionInProgress:K,selectionOnDrag:_,paneClickDistance:v})},[e,t,n,o,r,i,s,a,l,R,m,b,E,y,I,B,K,_,v]),(0,$.jsx)("div",{className:"react-flow__renderer",ref:A,style:ki,children:h})}var F0=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function K0(){let{userSelectionActive:e,userSelectionRect:t}=me(F0,ve);return e&&t?(0,$.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:t.width,height:t.height,transform:`translate(${t.x}px, ${t.y}px)`}}):null}var Ta=(e,t)=>n=>{n.target===t.current&&e?.(n)},q0=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function Y0({isSelecting:e,selectionKeyPressed:t,selectionMode:n=dn.Full,panOnDrag:o,autoPanOnSelection:r,paneClickDistance:i,selectionOnDrag:s,onSelectionStart:a,onSelectionEnd:l,onPaneClick:c,onPaneContextMenu:d,onPaneScroll:f,onPaneMouseEnter:u,onPaneMouseMove:p,onPaneMouseLeave:m,children:h}){let y=(0,D.useRef)(0),b=we(),{userSelectionActive:k,elementsSelectable:g,dragging:v,panBy:_,autoPanSpeed:N}=me(q0,ve),A=g&&(e||k),E=(0,D.useRef)(null),I=(0,D.useRef)(),K=(0,D.useRef)(new Set),R=(0,D.useRef)(new Set),z=(0,D.useRef)(!1),B=(0,D.useRef)(!1),S=(0,D.useRef)({x:0,y:0}),M=(0,D.useRef)(!1),C=H=>{if(B.current||z.current||b.getState().connection.inProgress){B.current=!1,z.current=!1;return}let{connectionClickStartHandle:J,connection:ae,onClickConnectEnd:se,resetSelectedElements:U}=b.getState();if(J){let ne=structuredClone(ae);delete ne.inProgress,ne.toPosition=ne.toHandle?ne.toHandle.position:null,se?.(H.nativeEvent,ne),b.setState({connectionClickStartHandle:null})}c?.(H),U(),b.setState({nodesSelectionActive:!1})},T=H=>{if(Array.isArray(o)&&o?.includes(2)){H.preventDefault();return}d?.(H)},L=f?H=>f(H):void 0,P=H=>{B.current&&(H.stopPropagation(),B.current=!1)},V=H=>{if(H.pointerType==="touch"&&o!==!1&&!t)return;let{domNode:J,transform:ae}=b.getState();if(I.current=J?.getBoundingClientRect(),!I.current)return;let se=H.target===E.current;if(!se&&!!H.target.closest(".nokey")||!e||!(s&&se||t)||H.button!==0||!H.isPrimary)return;H.target?.setPointerCapture?.(H.pointerId),B.current=!1;let{x:ce,y:de}=We(H.nativeEvent,I.current),fe=Xn({x:ce,y:de},ae);b.setState({userSelectionRect:{width:0,height:0,startX:fe.x,startY:fe.y,x:ce,y:de}}),se||(H.stopPropagation(),H.preventDefault())};function F(H,J){let{userSelectionRect:ae}=b.getState();if(!ae)return;let{transform:se,nodeLookup:U,edgeLookup:ne,connectionLookup:ce,triggerNodeChanges:de,triggerEdgeChanges:fe,defaultEdgeOptions:ge}=b.getState(),Pe={x:ae.startX,y:ae.startY},{x:Se,y:be}=pn(Pe,se),je={startX:Pe.x,startY:Pe.y,x:H<Se?H:Se,y:J<be?J:be,width:Math.abs(H-Se),height:Math.abs(J-be)},Gt=K.current,xt=R.current;K.current=new Set(ri(U,je,se,n===dn.Partial,!0).map(Be=>Be.id)),R.current=new Set;let vt=ge?.selectable??!0;for(let Be of K.current){let Ae=ce.get(Be);if(Ae)for(let{edgeId:j}of Ae.values()){let St=ne.get(j);St&&(St.selectable??vt)&&R.current.add(j)}}if(!ba(Gt,K.current)){let Be=Jn(U,K.current);de(Be)}if(!ba(xt,R.current)){let Be=Jn(ne,R.current);fe(Be)}b.setState({userSelectionRect:je,userSelectionActive:!0,nodesSelectionActive:!1})}function W(){if(!r||!I.current)return;let[H,J]=ii(S.current,I.current,N);_({x:H,y:J}).then(ae=>{if(!B.current||!ae){y.current=requestAnimationFrame(W);return}let{x:se,y:U}=S.current;F(se,U),y.current=requestAnimationFrame(W)})}let te=()=>{cancelAnimationFrame(y.current),y.current=0,M.current=!1};(0,D.useEffect)(()=>()=>te(),[]);let Z=H=>{let{userSelectionRect:J,transform:ae,resetSelectedElements:se}=b.getState();if(!I.current||!J)return;let{x:U,y:ne}=We(H.nativeEvent,I.current);S.current={x:U,y:ne};let ce=pn({x:J.startX,y:J.startY},ae);if(!B.current){let de=t?0:i;if(Math.hypot(U-ce.x,ne-ce.y)<=de)return;se(),a?.(H)}B.current=!0,M.current||(W(),M.current=!0),F(U,ne)},re=H=>{if(!A){H.target===E.current&&b.getState().connection.inProgress&&(z.current=!0);return}H.button===0&&(H.target?.releasePointerCapture?.(H.pointerId),!k&&H.target===E.current&&b.getState().userSelectionRect&&C?.(H),b.setState({userSelectionActive:!1,userSelectionRect:null}),B.current&&(l?.(H),b.setState({nodesSelectionActive:K.current.size>0})),te())},le=H=>{H.target?.releasePointerCapture?.(H.pointerId),te()},oe=o===!0||Array.isArray(o)&&o.includes(0);return(0,$.jsxs)("div",{className:Ne(["react-flow__pane",{draggable:oe,dragging:v,selection:e}]),onClick:A?void 0:Ta(C,E),onContextMenu:Ta(T,E),onWheel:Ta(L,E),onPointerEnter:A?void 0:u,onPointerMove:A?Z:p,onPointerUp:re,onPointerCancel:A?le:void 0,onPointerDownCapture:A?V:void 0,onClickCapture:A?P:void 0,onPointerLeave:m,ref:E,style:ki,children:[h,(0,$.jsx)(K0,{})]})}function Da({id:e,store:t,unselect:n=!1,nodeRef:o}){let{addSelectedNodes:r,unselectNodesAndEdges:i,multiSelectionActive:s,nodeLookup:a,onError:l}=t.getState(),c=a.get(e);if(!c){l?.("012",Ke.error012(e));return}t.setState({nodesSelectionActive:!1}),c.selected?(n||c.selected&&s)&&(i({nodes:[c],edges:[]}),requestAnimationFrame(()=>o?.current?.blur())):r([e])}function Ed({nodeRef:e,disabled:t=!1,noDragClassName:n,handleSelector:o,nodeId:r,isSelectable:i,nodeClickDistance:s}){let a=we(),[l,c]=(0,D.useState)(!1),d=(0,D.useRef)();return(0,D.useEffect)(()=>{if(!t)return d.current=bu({getStoreItems:()=>a.getState(),onNodeMouseDown:f=>{Da({id:f,store:a,nodeRef:e})},onDragStart:()=>{c(!0)},onDragStop:()=>{c(!1)}}),()=>{d.current?.destroy(),d.current=void 0}},[t,a,e]),(0,D.useEffect)(()=>{t||!e.current||!d.current||d.current.update({noDragClassName:n,handleSelector:o,domNode:e.current,isSelectable:i,nodeId:r,nodeClickDistance:s})},[n,o,t,i,e,r,s]),l}var W0=e=>t=>t.selected&&(t.draggable||e&&typeof t.draggable>"u");function Cd(){let e=we();return(0,D.useCallback)(n=>{let{nodeExtent:o,snapToGrid:r,snapGrid:i,nodesDraggable:s,onError:a,updateNodePositions:l,nodeLookup:c,nodeOrigin:d}=e.getState(),f=new Map,u=W0(s),p=r?i[0]:5,m=r?i[1]:5,h=n.direction.x*p*n.factor,y=n.direction.y*m*n.factor;for(let[,b]of c){if(!u(b))continue;let k={x:b.internals.positionAbsolute.x+h,y:b.internals.positionAbsolute.y+y};r&&(k=jn(k,i));let{position:g,positionAbsolute:v}=fa({nodeId:b.id,nextPosition:k,nodeLookup:c,nodeExtent:o,nodeOrigin:d,onError:a});b.position=g,b.internals.positionAbsolute=v,f.set(b.id,b)}l(f)},[])}var $a=(0,D.createContext)(null),U0=$a.Provider;$a.Consumer;var Ad=()=>(0,D.useContext)($a),j0=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),Md=(0,D.createContext)(null);function X0({children:e}){let t=me(j0,ve);return(0,$.jsx)(Md.Provider,{value:t,children:e})}function G0(){let e=(0,D.useContext)(Md);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var Z0={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},J0=(e,t,n)=>o=>{let{connectionClickStartHandle:r,connectionMode:i,connection:s}=o,{fromHandle:a,toHandle:l,isValid:c}=s;if(!a&&!r)return Z0;let d=l?.nodeId===e&&l?.id===t&&l?.type===n;return{connectingFrom:a?.nodeId===e&&a?.id===t&&a?.type===n,connectingTo:d,clickConnecting:r?.nodeId===e&&r?.id===t&&r?.type===n,isPossibleEndHandle:i===Wt.Strict?a?.type!==n:e!==a?.nodeId||t!==a?.id,connectionInProcess:!!a,clickConnectionInProcess:!!r,valid:d&&c}};function Q0({type:e="source",position:t=ee.Top,isValidConnection:n,isConnectable:o=!0,isConnectableStart:r=!0,isConnectableEnd:i=!0,id:s,onConnect:a,children:l,className:c,onMouseDown:d,onTouchStart:f,...u},p){let m=s||null,h=e==="target",y=we(),b=Ad(),{connectOnClick:k,noPanClassName:g,rfId:v}=G0(),{connectingFrom:_,connectingTo:N,clickConnecting:A,isPossibleEndHandle:E,connectionInProcess:I,clickConnectionInProcess:K,valid:R}=me(J0(b,m,e),ve);b||y.getState().onError?.("010",Ke.error010());let z=M=>{let{defaultEdgeOptions:C,onConnect:T,hasDefaultEdges:L}=y.getState(),P={...C,...M};if(L){let{edges:V,setEdges:F,onError:W}=y.getState();F(Pa(P,V,{onError:W}))}T?.(P),a?.(P)},B=M=>{if(!b)return;let C=Sa(M.nativeEvent);if(r&&(C&&M.button===0||!C)){let T=y.getState();mi.onPointerDown(M.nativeEvent,{handleDomNode:M.currentTarget,autoPanOnConnect:T.autoPanOnConnect,connectionMode:T.connectionMode,connectionRadius:T.connectionRadius,domNode:T.domNode,nodeLookup:T.nodeLookup,lib:T.lib,isTarget:h,handleId:m,nodeId:b,flowId:T.rfId,panBy:T.panBy,cancelConnection:T.cancelConnection,onConnectStart:T.onConnectStart,onConnectEnd:(...L)=>y.getState().onConnectEnd?.(...L),updateConnection:T.updateConnection,onConnect:z,isValidConnection:n||((...L)=>y.getState().isValidConnection?.(...L)??!0),getTransform:()=>y.getState().transform,getFromHandle:()=>y.getState().connection.fromHandle,autoPanSpeed:T.autoPanSpeed,dragThreshold:T.connectionDragThreshold})}C?d?.(M):f?.(M)},S=M=>{let{onClickConnectStart:C,onClickConnectEnd:T,connectionClickStartHandle:L,connectionMode:P,isValidConnection:V,lib:F,rfId:W,nodeLookup:te,connection:Z}=y.getState();if(!b||!L&&!r)return;if(!L){C?.(M.nativeEvent,{nodeId:b,handleId:m,handleType:e}),y.setState({connectionClickStartHandle:{nodeId:b,type:e,id:m}});return}let re=xa(M.target),le=n||V,{connection:oe,isValid:H}=mi.isValid(M.nativeEvent,{handle:{nodeId:b,id:m,type:e},connectionMode:P,fromNodeId:L.nodeId,fromHandleId:L.id||null,fromType:L.type,isValidConnection:le,flowId:W,doc:re,lib:F,nodeLookup:te});H&&oe&&z(oe);let J=structuredClone(Z);delete J.inProgress,J.toPosition=J.toHandle?J.toHandle.position:null,T?.(M,J),y.setState({connectionClickStartHandle:null})};return(0,$.jsx)("div",{"data-handleid":m,"data-nodeid":b,"data-handlepos":t,"data-id":`${v}-${b}-${m}-${e}`,className:Ne(["react-flow__handle",`react-flow__handle-${t}`,"nodrag",g,c,{source:!h,target:h,connectable:o,connectablestart:r,connectableend:i,clickconnecting:A,connectingfrom:_,connectingto:N,valid:R,connectionindicator:o&&(!I||E)&&(I||K?i:r)}]),onMouseDown:B,onTouchStart:B,onClick:k?S:void 0,ref:p,...u,children:l})}var Dt=(0,D.memo)(kd(Q0));function eb({data:e,isConnectable:t,sourcePosition:n=ee.Bottom}){return(0,$.jsxs)($.Fragment,{children:[e?.label,(0,$.jsx)(Dt,{type:"source",position:n,isConnectable:t})]})}function tb({data:e,isConnectable:t,targetPosition:n=ee.Top,sourcePosition:o=ee.Bottom}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Dt,{type:"target",position:n,isConnectable:t}),e?.label,(0,$.jsx)(Dt,{type:"source",position:o,isConnectable:t})]})}function nb(){return null}function ob({data:e,isConnectable:t,targetPosition:n=ee.Top}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Dt,{type:"target",position:n,isConnectable:t}),e?.label]})}var xi={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},od={input:eb,default:tb,output:ob,group:nb};function rb(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var ib=e=>{let{width:t,height:n,x:o,y:r}=Wn(e.nodeLookup,{filter:i=>!!i.selected});return{width:Ye(t)?t:null,height:Ye(n)?n:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${o}px,${r}px)`}};function sb({onSelectionContextMenu:e,noPanClassName:t,disableKeyboardA11y:n}){let o=we(),{width:r,height:i,transformString:s,userSelectionActive:a}=me(ib,ve),l=Cd(),c=(0,D.useRef)(null);(0,D.useEffect)(()=>{n||c.current?.focus({preventScroll:!0})},[n]);let d=!a&&r!==null&&i!==null;if(Ed({nodeRef:c,disabled:!d}),!d)return null;let f=e?p=>{let m=o.getState().nodes.filter(h=>h.selected);e(p,m)}:void 0,u=p=>{Object.prototype.hasOwnProperty.call(xi,p.key)&&(p.preventDefault(),l({direction:xi[p.key],factor:p.shiftKey?4:1}))};return(0,$.jsx)("div",{className:Ne(["react-flow__nodesselection","react-flow__container",t]),style:{transform:s},children:(0,$.jsx)("div",{ref:c,className:"react-flow__nodesselection-rect",onContextMenu:f,tabIndex:n?void 0:-1,onKeyDown:n?void 0:u,style:{width:r,height:i}})})}var rd=typeof window<"u"?window:void 0,ab=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function Id({children:e,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,paneClickDistance:a,deleteKeyCode:l,selectionKeyCode:c,selectionOnDrag:d,selectionMode:f,onSelectionStart:u,onSelectionEnd:p,multiSelectionKeyCode:m,panActivationKeyCode:h,zoomActivationKeyCode:y,elementsSelectable:b,zoomOnScroll:k,zoomOnPinch:g,panOnScroll:v,panOnScrollSpeed:_,panOnScrollMode:N,zoomOnDoubleClick:A,panOnDrag:E,autoPanOnSelection:I,defaultViewport:K,translateExtent:R,minZoom:z,maxZoom:B,preventScrolling:S,onSelectionContextMenu:M,noWheelClassName:C,noPanClassName:T,disableKeyboardA11y:L,onViewportChange:P,isControlledViewport:V}){let{nodesSelectionActive:F,userSelectionActive:W}=me(ab,ve),te=Ko(c,{target:rd}),Z=Ko(h,{target:rd}),re=Z||E,le=Z||v,oe=d&&re!==!0,H=te||W||oe;return H0({deleteKeyCode:l,multiSelectionKeyCode:m}),(0,$.jsx)(V0,{onPaneContextMenu:i,elementsSelectable:b,zoomOnScroll:k,zoomOnPinch:g,panOnScroll:le,panActivationKeyPressed:Z,panOnScrollSpeed:_,panOnScrollMode:N,zoomOnDoubleClick:A,panOnDrag:!te&&re,defaultViewport:K,translateExtent:R,minZoom:z,maxZoom:B,zoomActivationKeyCode:y,preventScrolling:S,noWheelClassName:C,noPanClassName:T,onViewportChange:P,isControlledViewport:V,paneClickDistance:a,selectionOnDrag:oe,children:(0,$.jsxs)(Y0,{onSelectionStart:u,onSelectionEnd:p,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,panOnDrag:re,autoPanOnSelection:I,isSelecting:!!H,selectionMode:f,selectionKeyPressed:te,paneClickDistance:a,selectionOnDrag:oe,children:[e,F&&(0,$.jsx)(sb,{onSelectionContextMenu:M,noPanClassName:T,disableKeyboardA11y:L})]})})}Id.displayName="FlowRenderer";var lb=(0,D.memo)(Id),cb=e=>t=>e?ri(t.nodeLookup,{x:0,y:0,width:t.width,height:t.height},t.transform,!0).map(n=>n.id):Array.from(t.nodeLookup.keys());function ub(e){return me((0,D.useCallback)(cb(e),[e]),ve)}var db=e=>e.updateNodeInternals;function fb(){let e=me(db),[t]=(0,D.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(n=>{let o=new Map;n.forEach(r=>{let i=r.target.getAttribute("data-id");o.set(i,{id:i,nodeElement:r.target,force:!0})}),e(o)}));return(0,D.useEffect)(()=>()=>{t?.disconnect()},[t]),t}function pb({node:e,nodeType:t,hasDimensions:n,resizeObserver:o}){let r=we(),i=(0,D.useRef)(null),s=(0,D.useRef)(null),a=(0,D.useRef)(e.sourcePosition),l=(0,D.useRef)(e.targetPosition),c=(0,D.useRef)(t),d=n&&!!e.internals.handleBounds;return(0,D.useEffect)(()=>{i.current&&!e.hidden&&(!d||s.current!==i.current)&&(s.current&&o?.unobserve(s.current),o?.observe(i.current),s.current=i.current)},[d,e.hidden]),(0,D.useEffect)(()=>()=>{s.current&&(o?.unobserve(s.current),s.current=null)},[]),(0,D.useEffect)(()=>{if(i.current){let f=c.current!==t,u=a.current!==e.sourcePosition,p=l.current!==e.targetPosition;(f||u||p)&&(c.current=t,a.current=e.sourcePosition,l.current=e.targetPosition,r.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:i.current,force:!0}]])))}},[e.id,t,e.sourcePosition,e.targetPosition]),i}function hb({id:e,onClick:t,onMouseEnter:n,onMouseMove:o,onMouseLeave:r,onContextMenu:i,onDoubleClick:s,nodesDraggable:a,elementsSelectable:l,nodesConnectable:c,nodesFocusable:d,resizeObserver:f,noDragClassName:u,noPanClassName:p,disableKeyboardA11y:m,rfId:h,nodeTypes:y,nodeClickDistance:b,onError:k}){let{node:g,internals:v,isParent:_}=me(H=>{let J=H.nodeLookup.get(e),ae=H.parentLookup.has(e);return{node:J,internals:J.internals,isParent:ae}},ve),N=g.type||"default",A=y?.[N]||od[N];A===void 0&&(k?.("003",Ke.error003(N)),N="default",A=y?.default||od.default);let E=!!(g.draggable||a&&typeof g.draggable>"u"),I=!!(g.selectable||l&&typeof g.selectable>"u"),K=!!(g.connectable||c&&typeof g.connectable>"u"),R=!!(g.focusable||d&&typeof g.focusable>"u"),z=we(),B=ga(g),S=pb({node:g,nodeType:N,hasDimensions:B,resizeObserver:f}),M=Ed({nodeRef:S,disabled:g.hidden||!E,noDragClassName:u,handleSelector:g.dragHandle,nodeId:e,isSelectable:I,nodeClickDistance:b}),C=Cd();if(g.hidden)return null;let T=Ue(g),L=rb(g),P=I||E||t||n||o||r,V=n?H=>n(H,{...v.userNode}):void 0,F=o?H=>o(H,{...v.userNode}):void 0,W=r?H=>r(H,{...v.userNode}):void 0,te=i?H=>i(H,{...v.userNode}):void 0,Z=s?H=>s(H,{...v.userNode}):void 0,re=H=>{let{selectNodesOnDrag:J,nodeDragThreshold:ae}=z.getState();I&&(!J||!E||ae>0)&&Da({id:e,store:z,nodeRef:S}),t&&t(H,{...v.userNode})},le=H=>{if(!(va(H.nativeEvent)||m)){if(sa.includes(H.key)&&I){let J=H.key==="Escape";Da({id:e,store:z,unselect:J,nodeRef:S})}else if(E&&g.selected&&Object.prototype.hasOwnProperty.call(xi,H.key)){H.preventDefault();let{ariaLabelConfig:J}=z.getState();z.setState({ariaLiveMessage:J["node.a11yDescription.ariaLiveMessage"]({direction:H.key.replace("Arrow","").toLowerCase(),x:~~v.positionAbsolute.x,y:~~v.positionAbsolute.y})}),C({direction:xi[H.key],factor:H.shiftKey?4:1})}}},oe=()=>{if(m||!S.current?.matches(":focus-visible"))return;let{transform:H,width:J,height:ae,autoPanOnNodeFocus:se,setCenter:U}=z.getState();if(!se)return;ri(new Map([[e,g]]),{x:0,y:0,width:J,height:ae},H,!0).length>0||U(g.position.x+T.width/2,g.position.y+T.height/2,{zoom:H[2]})};return(0,$.jsx)("div",{className:Ne(["react-flow__node",`react-flow__node-${N}`,{[p]:E},g.className,{selected:g.selected,selectable:I,parent:_,draggable:E,dragging:M}]),ref:S,style:{zIndex:v.z,transform:`translate(${v.positionAbsolute.x}px,${v.positionAbsolute.y}px)`,pointerEvents:P?"all":"none",visibility:B?"visible":"hidden",...g.style,...L},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:V,onMouseMove:F,onMouseLeave:W,onContextMenu:te,onClick:re,onDoubleClick:Z,onKeyDown:R?le:void 0,tabIndex:R?0:void 0,onFocus:R?oe:void 0,role:g.ariaRole??(R?"group":void 0),"aria-roledescription":"node","aria-describedby":m?void 0:`${yd}-${h}`,"aria-label":g.ariaLabel,...g.domAttributes,children:(0,$.jsx)(U0,{value:e,children:(0,$.jsx)(A,{id:e,data:g.data,type:N,positionAbsoluteX:v.positionAbsolute.x,positionAbsoluteY:v.positionAbsolute.y,selected:g.selected??!1,selectable:I,draggable:E,deletable:g.deletable??!0,isConnectable:K,sourcePosition:g.sourcePosition,targetPosition:g.targetPosition,dragging:M,dragHandle:g.dragHandle,zIndex:v.z,parentId:g.parentId,...T})})})}var mb=(0,D.memo)(hb),gb=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function Td(e){let{nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,onError:r}=me(gb,ve),i=ub(e.onlyRenderVisibleElements),s=fb();return(0,$.jsx)("div",{className:"react-flow__nodes",style:ki,children:i.map(a=>(0,$.jsx)(mb,{id:a,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:s,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,nodeClickDistance:e.nodeClickDistance,onError:r},a))})}Td.displayName="NodeRenderer";var yb=(0,D.memo)(Td);function bb(e){return me((0,D.useCallback)(n=>{if(!e)return n.edges.map(r=>r.id);let o=[];if(n.width&&n.height)for(let r of n.edges){let i=n.nodeLookup.get(r.source),s=n.nodeLookup.get(r.target);i&&s&&lu({sourceNode:i,targetNode:s,width:n.width,height:n.height,transform:n.transform})&&o.push(r.id)}return o},[e]),ve)}var wb=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e}};return(0,$.jsx)("polyline",{className:"arrow",style:n,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},xb=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e,fill:e}};return(0,$.jsx)("polyline",{className:"arrowclosed",style:n,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},id={[Kn.Arrow]:wb,[Kn.ArrowClosed]:xb};function vb(e){let t=we();return(0,D.useMemo)(()=>Object.prototype.hasOwnProperty.call(id,e)?id[e]:(t.getState().onError?.("009",Ke.error009(e)),null),[e])}var Sb=({id:e,type:t,color:n,width:o=12.5,height:r=12.5,markerUnits:i="strokeWidth",strokeWidth:s,orient:a="auto-start-reverse"})=>{let l=vb(t);return l?(0,$.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${o}`,markerHeight:`${r}`,viewBox:"-10 -10 20 20",markerUnits:i,orient:a,refX:"0",refY:"0",children:(0,$.jsx)(l,{color:n,strokeWidth:s})}):null},Od=({defaultColor:e,rfId:t})=>{let n=me(i=>i.edges),o=me(i=>i.defaultEdgeOptions),r=(0,D.useMemo)(()=>du(n,{id:t,defaultColor:e,defaultMarkerStart:o?.markerStart,defaultMarkerEnd:o?.markerEnd}),[n,o,t,e]);return r.length?(0,$.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,$.jsx)("defs",{children:r.map(i=>(0,$.jsx)(Sb,{id:i.id,type:i.type,color:i.color,width:i.width,height:i.height,markerUnits:i.markerUnits,strokeWidth:i.strokeWidth,orient:i.orient},i.id))})}):null};Od.displayName="MarkerDefinitions";var kb=(0,D.memo)(Od);function Dd({x:e,y:t,label:n,labelStyle:o,labelShowBg:r=!0,labelBgStyle:i,labelBgPadding:s=[2,4],labelBgBorderRadius:a=2,children:l,className:c,...d}){let[f,u]=(0,D.useState)({x:1,y:0,width:0,height:0}),p=Ne(["react-flow__edge-textwrapper",c]),m=(0,D.useRef)(null);return(0,D.useEffect)(()=>{if(m.current){let h=m.current.getBBox();u({x:h.x,y:h.y,width:h.width,height:h.height})}},[n]),n?(0,$.jsxs)("g",{transform:`translate(${e-f.width/2} ${t-f.height/2})`,className:p,visibility:f.width?"visible":"hidden",...d,children:[r&&(0,$.jsx)("rect",{width:f.width+2*s[0],x:-s[0],y:-s[1],height:f.height+2*s[1],className:"react-flow__edge-textbg",style:i,rx:a,ry:a}),(0,$.jsx)("text",{className:"react-flow__edge-text",y:f.height/2,dy:"0.3em",ref:m,style:o,children:n}),l]}):null}Dd.displayName="EdgeText";var Nb=(0,D.memo)(Dd);function Ni({path:e,labelX:t,labelY:n,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:l,interactionWidth:c=20,...d}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)("path",{...d,d:e,fill:"none",className:Ne(["react-flow__edge-path",d.className])}),c?(0,$.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:c,className:"react-flow__edge-interaction"}):null,o&&Ye(t)&&Ye(n)?(0,$.jsx)(Nb,{x:t,y:n,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:l}):null]})}function sd({pos:e,x1:t,y1:n,x2:o,y2:r}){return e===ee.Left||e===ee.Right?[.5*(t+o),n]:[t,.5*(n+r)]}function Pd({sourceX:e,sourceY:t,sourcePosition:n=ee.Bottom,targetX:o,targetY:r,targetPosition:i=ee.Top}){let[s,a]=sd({pos:n,x1:e,y1:t,x2:o,y2:r}),[l,c]=sd({pos:i,x1:o,y1:r,x2:e,y2:t}),[d,f,u,p]=ci({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:s,sourceControlY:a,targetControlX:l,targetControlY:c});return[`M${e},${t} C${s},${a} ${l},${c} ${o},${r}`,d,f,u,p]}function $d(e){return(0,D.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,sourcePosition:s,targetPosition:a,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:p,style:m,markerEnd:h,markerStart:y,interactionWidth:b})=>{let[k,g,v]=Pd({sourceX:n,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a}),_=e.isInternal?void 0:t;return(0,$.jsx)(Ni,{id:_,path:k,labelX:g,labelY:v,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:p,style:m,markerEnd:h,markerStart:y,interactionWidth:b})})}var _b=$d({isInternal:!1}),Ld=$d({isInternal:!0});_b.displayName="SimpleBezierEdge";Ld.displayName="SimpleBezierEdgeInternal";function Rd(e){return(0,D.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,sourcePosition:p=ee.Bottom,targetPosition:m=ee.Top,markerEnd:h,markerStart:y,pathOptions:b,interactionWidth:k})=>{let[g,v,_]=Fo({sourceX:n,sourceY:o,sourcePosition:p,targetX:r,targetY:i,targetPosition:m,borderRadius:b?.borderRadius,offset:b?.offset,stepPosition:b?.stepPosition}),N=e.isInternal?void 0:t;return(0,$.jsx)(Ni,{id:N,path:g,labelX:v,labelY:_,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:h,markerStart:y,interactionWidth:k})})}var Hd=Rd({isInternal:!1}),zd=Rd({isInternal:!0});Hd.displayName="SmoothStepEdge";zd.displayName="SmoothStepEdgeInternal";function Bd(e){return(0,D.memo)(({id:t,...n})=>{let o=e.isInternal?void 0:t;return(0,$.jsx)(Hd,{...n,id:o,pathOptions:(0,D.useMemo)(()=>({borderRadius:0,offset:n.pathOptions?.offset}),[n.pathOptions?.offset])})})}var Eb=Bd({isInternal:!1}),Vd=Bd({isInternal:!0});Eb.displayName="StepEdge";Vd.displayName="StepEdgeInternal";function Fd(e){return(0,D.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:p,markerStart:m,interactionWidth:h})=>{let[y,b,k]=di({sourceX:n,sourceY:o,targetX:r,targetY:i}),g=e.isInternal?void 0:t;return(0,$.jsx)(Ni,{id:g,path:y,labelX:b,labelY:k,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:p,markerStart:m,interactionWidth:h})})}var Cb=Fd({isInternal:!1}),Kd=Fd({isInternal:!0});Cb.displayName="StraightEdge";Kd.displayName="StraightEdgeInternal";function qd(e){return(0,D.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,sourcePosition:s=ee.Bottom,targetPosition:a=ee.Top,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:p,style:m,markerEnd:h,markerStart:y,pathOptions:b,interactionWidth:k})=>{let[g,v,_]=ui({sourceX:n,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a,curvature:b?.curvature}),N=e.isInternal?void 0:t;return(0,$.jsx)(Ni,{id:N,path:g,labelX:v,labelY:_,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:p,style:m,markerEnd:h,markerStart:y,interactionWidth:k})})}var Ab=qd({isInternal:!1}),Yd=qd({isInternal:!0});Ab.displayName="BezierEdge";Yd.displayName="BezierEdgeInternal";var ad={default:Yd,straight:Kd,step:Vd,smoothstep:zd,simplebezier:Ld},ld={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},Mb=(e,t,n)=>n===ee.Left?e-t:n===ee.Right?e+t:e,Ib=(e,t,n)=>n===ee.Top?e-t:n===ee.Bottom?e+t:e,cd="react-flow__edgeupdater";function ud({position:e,centerX:t,centerY:n,radius:o=10,onMouseDown:r,onMouseEnter:i,onMouseOut:s,type:a}){return(0,$.jsx)("circle",{onMouseDown:r,onMouseEnter:i,onMouseOut:s,className:Ne([cd,`${cd}-${a}`]),cx:Mb(t,o,e),cy:Ib(n,o,e),r:o,stroke:"transparent",fill:"transparent"})}function Tb({isReconnectable:e,reconnectRadius:t,edge:n,sourceX:o,sourceY:r,targetX:i,targetY:s,sourcePosition:a,targetPosition:l,onReconnect:c,onReconnectStart:d,onReconnectEnd:f,setReconnecting:u,setUpdateHover:p}){let m=we(),h=(v,_)=>{if(v.button!==0)return;let{autoPanOnConnect:N,domNode:A,connectionMode:E,connectionRadius:I,lib:K,onConnectStart:R,cancelConnection:z,nodeLookup:B,rfId:S,panBy:M,updateConnection:C}=m.getState(),T=_.type==="target",L=(F,W)=>{u(!1),f?.(F,n,_.type,W)},P=F=>c?.(n,F),V=(F,W)=>{u(!0),d?.(v,n,_.type),R?.(F,W)};mi.onPointerDown(v.nativeEvent,{autoPanOnConnect:N,connectionMode:E,connectionRadius:I,domNode:A,handleId:_.id,nodeId:_.nodeId,nodeLookup:B,isTarget:T,edgeUpdaterType:_.type,lib:K,flowId:S,cancelConnection:z,panBy:M,isValidConnection:(...F)=>m.getState().isValidConnection?.(...F)??!0,onConnect:P,onConnectStart:V,onConnectEnd:(...F)=>m.getState().onConnectEnd?.(...F),onReconnectEnd:L,updateConnection:C,getTransform:()=>m.getState().transform,getFromHandle:()=>m.getState().connection.fromHandle,dragThreshold:m.getState().connectionDragThreshold,handleDomNode:v.currentTarget})},y=v=>h(v,{nodeId:n.target,id:n.targetHandle??null,type:"target"}),b=v=>h(v,{nodeId:n.source,id:n.sourceHandle??null,type:"source"}),k=()=>p(!0),g=()=>p(!1);return(0,$.jsxs)($.Fragment,{children:[(e===!0||e==="source")&&(0,$.jsx)(ud,{position:a,centerX:o,centerY:r,radius:t,onMouseDown:y,onMouseEnter:k,onMouseOut:g,type:"source"}),(e===!0||e==="target")&&(0,$.jsx)(ud,{position:l,centerX:i,centerY:s,radius:t,onMouseDown:b,onMouseEnter:k,onMouseOut:g,type:"target"})]})}function Ob({id:e,edgesFocusable:t,edgesReconnectable:n,elementsSelectable:o,onClick:r,onDoubleClick:i,onContextMenu:s,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:p,rfId:m,edgeTypes:h,noPanClassName:y,onError:b,disableKeyboardA11y:k}){let g=me(U=>U.edgeLookup.get(e)),v=me(U=>U.defaultEdgeOptions);g=v?{...v,...g}:g;let _=g.type||"default",N=h?.[_]||ad[_];N===void 0&&(b?.("011",Ke.error011(_)),_="default",N=h?.default||ad.default);let A=!!(g.focusable||t&&typeof g.focusable>"u"),E=typeof f<"u"&&(g.reconnectable||n&&typeof g.reconnectable>"u"),I=!!(g.selectable||o&&typeof g.selectable>"u"),K=(0,D.useRef)(null),[R,z]=(0,D.useState)(!1),[B,S]=(0,D.useState)(!1),M=we(),{zIndex:C=g.zIndex,sourceX:T,sourceY:L,targetX:P,targetY:V,sourcePosition:F,targetPosition:W}=me((0,D.useCallback)(U=>{let ne=U.nodeLookup.get(g.source),ce=U.nodeLookup.get(g.target);if(!ne||!ce)return ld;let de=uu({id:e,sourceNode:ne,targetNode:ce,sourceHandle:g.sourceHandle||null,targetHandle:g.targetHandle||null,connectionMode:U.connectionMode,onError:b}),fe=au({selected:g.selected,zIndex:g.zIndex,sourceNode:ne,targetNode:ce,elevateOnSelect:U.elevateEdgesOnSelect,zIndexMode:U.zIndexMode});return{...de||ld,zIndex:fe}},[g.source,g.target,g.sourceHandle,g.targetHandle,g.selected,g.zIndex,b]),ve),te=(0,D.useMemo)(()=>g.markerStart?`url('#${fi(g.markerStart,m)}')`:void 0,[g.markerStart,m]),Z=(0,D.useMemo)(()=>g.markerEnd?`url('#${fi(g.markerEnd,m)}')`:void 0,[g.markerEnd,m]);if(g.hidden||T===null||L===null||P===null||V===null)return null;let re=U=>{let{addSelectedEdges:ne,unselectNodesAndEdges:ce,multiSelectionActive:de}=M.getState();I&&(M.setState({nodesSelectionActive:!1}),g.selected&&de?(ce({nodes:[],edges:[g]}),K.current?.blur()):ne([e])),r&&r(U,g)},le=i?U=>{i(U,{...g})}:void 0,oe=s?U=>{s(U,{...g})}:void 0,H=a?U=>{a(U,{...g})}:void 0,J=l?U=>{l(U,{...g})}:void 0,ae=c?U=>{c(U,{...g})}:void 0,se=U=>{if(!k&&sa.includes(U.key)&&I){let{unselectNodesAndEdges:ne,addSelectedEdges:ce}=M.getState();U.key==="Escape"?(K.current?.blur(),ne({edges:[g]})):ce([e])}};return(0,$.jsx)("svg",{style:{zIndex:C},children:(0,$.jsxs)("g",{className:Ne(["react-flow__edge",`react-flow__edge-${_}`,g.className,y,{selected:g.selected,animated:g.animated,inactive:!I&&!r,updating:R,selectable:I}]),onClick:re,onDoubleClick:le,onContextMenu:oe,onMouseEnter:H,onMouseMove:J,onMouseLeave:ae,onKeyDown:A?se:void 0,tabIndex:A?0:void 0,role:g.ariaRole??(A?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":g.ariaLabel===null?void 0:g.ariaLabel||`Edge from ${g.source} to ${g.target}`,"aria-describedby":A?`${bd}-${m}`:void 0,ref:K,...g.domAttributes,children:[!B&&(0,$.jsx)(N,{id:e,source:g.source,target:g.target,type:g.type,selected:g.selected,animated:g.animated,selectable:I,deletable:g.deletable??!0,label:g.label,labelStyle:g.labelStyle,labelShowBg:g.labelShowBg,labelBgStyle:g.labelBgStyle,labelBgPadding:g.labelBgPadding,labelBgBorderRadius:g.labelBgBorderRadius,sourceX:T,sourceY:L,targetX:P,targetY:V,sourcePosition:F,targetPosition:W,data:g.data,style:g.style,sourceHandleId:g.sourceHandle,targetHandleId:g.targetHandle,markerStart:te,markerEnd:Z,pathOptions:"pathOptions"in g?g.pathOptions:void 0,interactionWidth:g.interactionWidth}),E&&(0,$.jsx)(Tb,{edge:g,isReconnectable:E,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:p,sourceX:T,sourceY:L,targetX:P,targetY:V,sourcePosition:F,targetPosition:W,setUpdateHover:z,setReconnecting:S})]})})}var Db=(0,D.memo)(Ob),Pb=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function Wd({defaultMarkerColor:e,onlyRenderVisibleElements:t,rfId:n,edgeTypes:o,noPanClassName:r,onReconnect:i,onEdgeContextMenu:s,onEdgeMouseEnter:a,onEdgeMouseMove:l,onEdgeMouseLeave:c,onEdgeClick:d,reconnectRadius:f,onEdgeDoubleClick:u,onReconnectStart:p,onReconnectEnd:m,disableKeyboardA11y:h}){let{edgesFocusable:y,edgesReconnectable:b,elementsSelectable:k,onError:g}=me(Pb,ve),v=bb(t);return(0,$.jsxs)("div",{className:"react-flow__edges",children:[(0,$.jsx)(kb,{defaultColor:e,rfId:n}),v.map(_=>(0,$.jsx)(Db,{id:_,edgesFocusable:y,edgesReconnectable:b,elementsSelectable:k,noPanClassName:r,onReconnect:i,onContextMenu:s,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,onClick:d,reconnectRadius:f,onDoubleClick:u,onReconnectStart:p,onReconnectEnd:m,rfId:n,onError:g,edgeTypes:o,disableKeyboardA11y:h},_))]})}Wd.displayName="EdgeRenderer";var $b=(0,D.memo)(Wd),dd=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function Lb({children:e}){let t=we(),n=(0,D.useRef)(null),[o]=(0,D.useState)(()=>t.getState().transform);return Nd(()=>{let r=null,i=()=>{let s=t.getState().transform;r&&s[0]===r[0]&&s[1]===r[1]&&s[2]===r[2]||(r=s,n.current&&(n.current.style.transform=dd(s)))};return i(),t.subscribe(i)},[t]),(0,$.jsx)("div",{ref:n,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:dd(o)},children:e})}function Rb(e){let t=qo(),n=(0,D.useRef)(!1);(0,D.useEffect)(()=>{!n.current&&t.viewportInitialized&&e&&(setTimeout(()=>e(t),1),n.current=!0)},[e,t.viewportInitialized])}var Hb=e=>e.panZoom?.syncViewport;function zb(e){let t=me(Hb),n=we();return(0,D.useEffect)(()=>{e&&(t?.(e),n.setState({transform:[e.x,e.y,e.zoom]}))},[e,t]),null}function fd(e){return e.connection.inProgress?{...e.connection,to:Xn(e.connection.to,e.transform)}:{...e.connection}}function Bb(e){return e?n=>{let o=fd(n);return e(o)}:fd}function Vb(e){let t=Bb(e);return me(t,ve)}var Fb=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function Kb({containerStyle:e,style:t,type:n,component:o}){let{nodesConnectable:r,width:i,height:s,isValid:a,inProgress:l}=me(Fb,ve);return!(i&&r&&l)?null:(0,$.jsx)("svg",{style:e,width:i,height:s,className:"react-flow__connectionline react-flow__container",children:(0,$.jsx)("g",{className:Ne(["react-flow__connection",wa(a)]),children:(0,$.jsx)(Ud,{style:t,type:n,CustomComponent:o,isValid:a})})})}var Ud=({style:e,type:t=bt.Bezier,CustomComponent:n,isValid:o})=>{let{inProgress:r,from:i,fromNode:s,fromHandle:a,fromPosition:l,to:c,toNode:d,toHandle:f,toPosition:u,pointer:p}=Vb();if(!r)return;if(n)return(0,$.jsx)(n,{connectionLineType:t,connectionLineStyle:e,fromNode:s,fromHandle:a,fromX:i.x,fromY:i.y,toX:c.x,toY:c.y,fromPosition:l,toPosition:u,connectionStatus:wa(o),toNode:d,toHandle:f,pointer:p});let m="",h={sourceX:i.x,sourceY:i.y,sourcePosition:l,targetX:c.x,targetY:c.y,targetPosition:u};switch(t){case bt.Bezier:[m]=ui(h);break;case bt.SimpleBezier:[m]=Pd(h);break;case bt.Step:[m]=Fo({...h,borderRadius:0});break;case bt.SmoothStep:[m]=Fo(h);break;default:[m]=di(h)}return(0,$.jsx)("path",{d:m,fill:"none",className:"react-flow__connection-path",style:e})};Ud.displayName="ConnectionLine";var qb={};function pd(e=qb){let t=(0,D.useRef)(e),n=we();(0,D.useEffect)(()=>{},[e])}function Yb(){let e=we(),t=(0,D.useRef)(!1);(0,D.useEffect)(()=>{},[])}function jd({nodeTypes:e,edgeTypes:t,onInit:n,onNodeClick:o,onEdgeClick:r,onNodeDoubleClick:i,onEdgeDoubleClick:s,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:d,onSelectionContextMenu:f,onSelectionStart:u,onSelectionEnd:p,connectionLineType:m,connectionLineStyle:h,connectionLineComponent:y,connectionLineContainerStyle:b,selectionKeyCode:k,selectionOnDrag:g,selectionMode:v,multiSelectionKeyCode:_,panActivationKeyCode:N,zoomActivationKeyCode:A,deleteKeyCode:E,onlyRenderVisibleElements:I,elementsSelectable:K,defaultViewport:R,translateExtent:z,minZoom:B,maxZoom:S,preventScrolling:M,defaultMarkerColor:C,zoomOnScroll:T,zoomOnPinch:L,panOnScroll:P,panOnScrollSpeed:V,panOnScrollMode:F,zoomOnDoubleClick:W,panOnDrag:te,autoPanOnSelection:Z,onPaneClick:re,onPaneMouseEnter:le,onPaneMouseMove:oe,onPaneMouseLeave:H,onPaneScroll:J,onPaneContextMenu:ae,paneClickDistance:se,nodeClickDistance:U,onEdgeContextMenu:ne,onEdgeMouseEnter:ce,onEdgeMouseMove:de,onEdgeMouseLeave:fe,reconnectRadius:ge,onReconnect:Pe,onReconnectStart:Se,onReconnectEnd:be,noDragClassName:je,noWheelClassName:Gt,noPanClassName:xt,disableKeyboardA11y:vt,nodeExtent:Be,rfId:Ae,viewport:j,onViewportChange:St,nodesDraggable:Zt}){return pd(e),pd(t),Yb(),Rb(n),zb(j),(0,$.jsx)(lb,{onPaneClick:re,onPaneMouseEnter:le,onPaneMouseMove:oe,onPaneMouseLeave:H,onPaneContextMenu:ae,onPaneScroll:J,paneClickDistance:se,deleteKeyCode:E,selectionKeyCode:k,selectionOnDrag:g,selectionMode:v,onSelectionStart:u,onSelectionEnd:p,multiSelectionKeyCode:_,panActivationKeyCode:N,zoomActivationKeyCode:A,elementsSelectable:K,zoomOnScroll:T,zoomOnPinch:L,zoomOnDoubleClick:W,panOnScroll:P,panOnScrollSpeed:V,panOnScrollMode:F,panOnDrag:te,autoPanOnSelection:Z,defaultViewport:R,translateExtent:z,minZoom:B,maxZoom:S,onSelectionContextMenu:f,preventScrolling:M,noDragClassName:je,noWheelClassName:Gt,noPanClassName:xt,disableKeyboardA11y:vt,onViewportChange:St,isControlledViewport:!!j,children:(0,$.jsxs)(Lb,{children:[(0,$.jsx)($b,{edgeTypes:t,onEdgeClick:r,onEdgeDoubleClick:s,onReconnect:Pe,onReconnectStart:Se,onReconnectEnd:be,onlyRenderVisibleElements:I,onEdgeContextMenu:ne,onEdgeMouseEnter:ce,onEdgeMouseMove:de,onEdgeMouseLeave:fe,reconnectRadius:ge,defaultMarkerColor:C,noPanClassName:xt,disableKeyboardA11y:vt,rfId:Ae}),(0,$.jsx)(Kb,{style:h,type:m,component:y,containerStyle:b}),(0,$.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,$.jsx)(yb,{nodeTypes:e,onNodeClick:o,onNodeDoubleClick:i,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:d,nodeClickDistance:U,onlyRenderVisibleElements:I,noPanClassName:xt,noDragClassName:je,disableKeyboardA11y:vt,nodeExtent:Be,rfId:Ae,nodesDraggable:Zt}),(0,$.jsx)("div",{className:"react-flow__viewport-portal"})]})})}jd.displayName="GraphView";var Wb=(0,D.memo)(jd),Ub=ma("React Flow","https://reactflow.dev/"),hd=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l=.5,maxZoom:c=2,nodeOrigin:d,nodeExtent:f,zIndexMode:u="basic"}={})=>{let p=new Map,m=new Map,h=new Map,y=new Map,b=o??t??[],k=n??e??[],g=d??[0,0],v=f??Yn;Aa(h,y,b);let{nodesInitialized:_}=pi(k,p,m,{nodeOrigin:g,nodeExtent:v,zIndexMode:u}),N=[0,0,1];if(s&&r&&i){let A=Wn(p,{filter:R=>!!((R.width||R.initialWidth)&&(R.height||R.initialHeight))}),{x:E,y:I,zoom:K}=Vo(A,r,i,l,c,a?.padding??.1);N=[E,I,K]}return{rfId:"1",width:r??0,height:i??0,transform:N,nodes:k,nodesInitialized:_,nodeLookup:p,parentLookup:m,edges:b,edgeLookup:y,connectionLookup:h,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:n!==void 0,hasDefaultEdges:o!==void 0,panZoom:null,minZoom:l,maxZoom:c,translateExtent:Yn,nodeExtent:v,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:Wt.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:g,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:s??!1,fitViewOptions:a,fitViewResolver:null,connection:{...la},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:Ub,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:aa,zIndexMode:u,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},jb=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:d,nodeExtent:f,zIndexMode:u})=>Ku((p,m)=>{async function h(){let{nodeLookup:y,panZoom:b,fitViewOptions:k,fitViewResolver:g,width:v,height:_,minZoom:N,maxZoom:A}=m();b&&(await tu({nodes:y,width:v,height:_,panZoom:b,minZoom:N,maxZoom:A},k),g?.resolve(!0),p({fitViewResolver:null}))}return{...hd({nodes:e,edges:t,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:d,nodeExtent:f,defaultNodes:n,defaultEdges:o,zIndexMode:u}),setNodes:y=>{let{nodeLookup:b,parentLookup:k,nodeOrigin:g,nodeExtent:v,elevateNodesOnSelect:_,fitViewQueued:N,zIndexMode:A,nodesSelectionActive:E}=m(),{nodesInitialized:I,hasSelectedNodes:K}=pi(y,b,k,{nodeOrigin:g,nodeExtent:v,elevateNodesOnSelect:_,checkEquality:!0,zIndexMode:A}),R=E&&K;N&&I?(h(),p({nodes:y,nodesInitialized:I,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:R})):p({nodes:y,nodesInitialized:I,nodesSelectionActive:R})},setEdges:y=>{let{connectionLookup:b,edgeLookup:k}=m();Aa(b,k,y),p({edges:y})},setDefaultNodesAndEdges:(y,b)=>{if(y){let{setNodes:k}=m();k(y),p({hasDefaultNodes:!0})}if(b){let{setEdges:k}=m();k(b),p({hasDefaultEdges:!0})}},updateNodeInternals:y=>{let{triggerNodeChanges:b,nodeLookup:k,parentLookup:g,domNode:v,nodeOrigin:_,nodeExtent:N,debug:A,fitViewQueued:E,zIndexMode:I}=m(),{changes:K,updatedInternals:R}=mu(y,k,g,v,_,N,I);R&&(pu(k,g,{nodeOrigin:_,nodeExtent:N,zIndexMode:I}),E?(h(),p({fitViewQueued:!1,fitViewOptions:void 0})):p({}),K?.length>0&&(A&&console.log("React Flow: trigger node changes",K),b?.(K)))},updateNodePositions:(y,b=!1)=>{let k=[],g=[],{nodeLookup:v,triggerNodeChanges:_,connection:N,updateConnection:A,onNodesChangeMiddlewareMap:E}=m();for(let[I,K]of y){let R=v.get(I),z=!!(R?.expandParent&&R?.parentId&&K?.position),B={id:I,type:"position",position:z?{x:Math.max(0,K.position.x),y:Math.max(0,K.position.y)}:K.position,dragging:b};if(R&&N.inProgress&&N.fromNode.id===R.id){let S=Ut(R,N.fromHandle,ee.Left,!0);A({...N,from:S})}z&&R.parentId&&k.push({id:I,parentId:R.parentId,rect:{...K.internals.positionAbsolute,width:K.measured.width??0,height:K.measured.height??0}}),g.push(B)}if(k.length>0){let{parentLookup:I,nodeOrigin:K}=m(),R=hi(k,v,I,K);g.push(...R)}for(let I of E.values())g=I(g);_(g)},triggerNodeChanges:y=>{let{onNodesChange:b,setNodes:k,nodes:g,hasDefaultNodes:v,debug:_}=m();if(y?.length){if(v){let N=vd(y,g);k(N)}_&&console.log("React Flow: trigger node changes",y),b?.(y)}},triggerEdgeChanges:y=>{let{onEdgesChange:b,setEdges:k,edges:g,hasDefaultEdges:v,debug:_}=m();if(y?.length){if(v){let N=Sd(y,g);k(N)}_&&console.log("React Flow: trigger edge changes",y),b?.(y)}},addSelectedNodes:y=>{let{multiSelectionActive:b,edgeLookup:k,nodeLookup:g,triggerNodeChanges:v,triggerEdgeChanges:_}=m();if(b){let N=y.map(A=>mn(A,!0));v(N);return}v(Jn(g,new Set([...y]))),_(Jn(k))},addSelectedEdges:y=>{let{multiSelectionActive:b,edgeLookup:k,nodeLookup:g,triggerNodeChanges:v,triggerEdgeChanges:_}=m();if(b){let N=y.map(A=>mn(A,!0));_(N);return}_(Jn(k,new Set([...y]))),v(Jn(g,new Set))},unselectNodesAndEdges:({nodes:y,edges:b}={})=>{let{edges:k,nodes:g,nodeLookup:v,triggerNodeChanges:_,triggerEdgeChanges:N}=m(),A=y||g,E=b||k,I=[];for(let R of A)R.selected&&I.push(mn(R.id,!1));let K=[];for(let R of E)R.selected&&K.push(mn(R.id,!1));_(I),N(K)},setMinZoom:y=>{let{panZoom:b,maxZoom:k}=m();b?.setScaleExtent([y,k]),p({minZoom:y})},setMaxZoom:y=>{let{panZoom:b,minZoom:k}=m();b?.setScaleExtent([k,y]),p({maxZoom:y})},setTranslateExtent:y=>{m().panZoom?.setTranslateExtent(y),p({translateExtent:y})},resetSelectedElements:()=>{let{edges:y,nodes:b,triggerNodeChanges:k,triggerEdgeChanges:g,elementsSelectable:v}=m();if(!v)return;let _=b.reduce((A,E)=>E.selected?[...A,mn(E.id,!1)]:A,[]),N=y.reduce((A,E)=>E.selected?[...A,mn(E.id,!1)]:A,[]);k(_),g(N)},setNodeExtent:y=>{let{nodes:b,nodeLookup:k,parentLookup:g,nodeOrigin:v,elevateNodesOnSelect:_,nodeExtent:N,zIndexMode:A}=m();y[0][0]===N[0][0]&&y[0][1]===N[0][1]&&y[1][0]===N[1][0]&&y[1][1]===N[1][1]||(pi(b,k,g,{nodeOrigin:v,nodeExtent:y,elevateNodesOnSelect:_,checkEquality:!1,zIndexMode:A}),p({nodeExtent:y}))},panBy:y=>{let{transform:b,width:k,height:g,panZoom:v,translateExtent:_}=m();return gu({delta:y,panZoom:v,transform:b,translateExtent:_,width:k,height:g})},setCenter:async(y,b,k)=>{let{width:g,height:v,maxZoom:_,panZoom:N}=m();if(!N)return!1;let A=typeof k?.zoom<"u"?k.zoom:_;return await N.setViewport({x:g/2-y*A,y:v/2-b*A,zoom:A},{duration:k?.duration,ease:k?.ease,interpolate:k?.interpolate}),!0},cancelConnection:()=>{p({connection:{...la}})},updateConnection:y=>{p({connection:y})},reset:()=>p({...hd()})}},Object.is);function La({initialNodes:e,initialEdges:t,defaultNodes:n,defaultEdges:o,initialWidth:r,initialHeight:i,initialMinZoom:s,initialMaxZoom:a,initialFitViewOptions:l,fitView:c,nodeOrigin:d,nodeExtent:f,zIndexMode:u,children:p}){let[m]=(0,D.useState)(()=>jb({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:c,minZoom:s,maxZoom:a,fitViewOptions:l,nodeOrigin:d,nodeExtent:f,zIndexMode:u}));return(0,$.jsx)(d0,{value:m,children:(0,$.jsx)(P0,{children:(0,$.jsx)(X0,{children:p})})})}function Xb({children:e,nodes:t,edges:n,defaultNodes:o,defaultEdges:r,width:i,height:s,fitView:a,fitViewOptions:l,minZoom:c,maxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:p}){return(0,D.useContext)(vi)?(0,$.jsx)($.Fragment,{children:e}):(0,$.jsx)(La,{initialNodes:t,initialEdges:n,defaultNodes:o,defaultEdges:r,initialWidth:i,initialHeight:s,fitView:a,initialFitViewOptions:l,initialMinZoom:c,initialMaxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:p,children:e})}var Gb={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function Zb({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,className:r,nodeTypes:i,edgeTypes:s,onNodeClick:a,onEdgeClick:l,onInit:c,onMove:d,onMoveStart:f,onMoveEnd:u,onConnect:p,onConnectStart:m,onConnectEnd:h,onClickConnectStart:y,onClickConnectEnd:b,onNodeMouseEnter:k,onNodeMouseMove:g,onNodeMouseLeave:v,onNodeContextMenu:_,onNodeDoubleClick:N,onNodeDragStart:A,onNodeDrag:E,onNodeDragStop:I,onNodesDelete:K,onEdgesDelete:R,onDelete:z,onSelectionChange:B,onSelectionDragStart:S,onSelectionDrag:M,onSelectionDragStop:C,onSelectionContextMenu:T,onSelectionStart:L,onSelectionEnd:P,onBeforeDelete:V,connectionMode:F,connectionLineType:W=bt.Bezier,connectionLineStyle:te,connectionLineComponent:Z,connectionLineContainerStyle:re,deleteKeyCode:le="Backspace",selectionKeyCode:oe="Shift",selectionOnDrag:H=!1,selectionMode:J=dn.Full,panActivationKeyCode:ae="Space",multiSelectionKeyCode:se=Gn()?"Meta":"Control",zoomActivationKeyCode:U=Gn()?"Meta":"Control",snapToGrid:ne,snapGrid:ce,onlyRenderVisibleElements:de=!1,selectNodesOnDrag:fe,nodesDraggable:ge,autoPanOnNodeFocus:Pe,nodesConnectable:Se,nodesFocusable:be,nodeOrigin:je=wd,edgesFocusable:Gt,edgesReconnectable:xt,elementsSelectable:vt=!0,defaultViewport:Be=N0,minZoom:Ae=.5,maxZoom:j=2,translateExtent:St=Yn,preventScrolling:Zt=!0,nodeExtent:gn,defaultMarkerColor:Wo="#b1b1b7",zoomOnScroll:xe=!0,zoomOnPinch:Jt=!0,panOnScroll:yn=!1,panOnScrollSpeed:bn=.5,panOnScrollMode:Ci=Ot.Free,zoomOnDoubleClick:Pt=!0,panOnDrag:Ee=!0,onPaneClick:Ai,onPaneMouseEnter:Mi,onPaneMouseMove:eo,onPaneMouseLeave:wn,onPaneScroll:Ii,onPaneContextMenu:Ti,paneClickDistance:Oi=1,nodeClickDistance:Di=0,children:Pi,onReconnect:$i,onReconnectStart:Li,onReconnectEnd:Ri,onEdgeContextMenu:Hi,onEdgeDoubleClick:xn,onEdgeMouseEnter:vn,onEdgeMouseMove:to,onEdgeMouseLeave:no,reconnectRadius:Uo=10,onNodesChange:zi,onEdgesChange:w,noDragClassName:O="nodrag",noWheelClassName:q="nowheel",noPanClassName:X="nopan",fitView:Y,fitViewOptions:ie,connectOnClick:Le,attributionPosition:yf,proOptions:bf,defaultEdgeOptions:wf,elevateNodesOnSelect:xf=!0,elevateEdgesOnSelect:vf=!1,disableKeyboardA11y:za=!1,autoPanOnConnect:Sf,autoPanOnNodeDrag:kf,autoPanOnSelection:Nf=!0,autoPanSpeed:_f,connectionRadius:Ef,isValidConnection:Cf,onError:Af,style:Mf,id:Ba,nodeDragThreshold:If,connectionDragThreshold:Tf,viewport:Of,onViewportChange:Df,width:Pf,height:$f,colorMode:Lf="light",debug:Rf,onScroll:Va,ariaLabelConfig:Hf,zIndexMode:Fa="basic",...zf},Bf){let Bi=Ba||"1",Vf=A0(Lf),Ff=(0,D.useCallback)(Ka=>{Ka.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),Va?.(Ka)},[Va]);return(0,$.jsx)("div",{"data-testid":"rf__wrapper",...zf,onScroll:Ff,style:{...Mf,...Gb},ref:Bf,className:Ne(["react-flow",r,Vf]),id:Ba,role:"application",children:(0,$.jsxs)(Xb,{nodes:e,edges:t,width:Pf,height:$f,fitView:Y,fitViewOptions:ie,minZoom:Ae,maxZoom:j,nodeOrigin:je,nodeExtent:gn,zIndexMode:Fa,children:[(0,$.jsx)(C0,{nodes:e,edges:t,defaultNodes:n,defaultEdges:o,onConnect:p,onConnectStart:m,onConnectEnd:h,onClickConnectStart:y,onClickConnectEnd:b,nodesDraggable:ge,autoPanOnNodeFocus:Pe,nodesConnectable:Se,nodesFocusable:be,edgesFocusable:Gt,edgesReconnectable:xt,elementsSelectable:vt,elevateNodesOnSelect:xf,elevateEdgesOnSelect:vf,minZoom:Ae,maxZoom:j,nodeExtent:gn,onNodesChange:zi,onEdgesChange:w,snapToGrid:ne,snapGrid:ce,connectionMode:F,translateExtent:St,connectOnClick:Le,defaultEdgeOptions:wf,fitView:Y,fitViewOptions:ie,onNodesDelete:K,onEdgesDelete:R,onDelete:z,onNodeDragStart:A,onNodeDrag:E,onNodeDragStop:I,onSelectionDrag:M,onSelectionDragStart:S,onSelectionDragStop:C,onMove:d,onMoveStart:f,onMoveEnd:u,noPanClassName:X,nodeOrigin:je,rfId:Bi,autoPanOnConnect:Sf,autoPanOnNodeDrag:kf,autoPanSpeed:_f,onError:Af,connectionRadius:Ef,isValidConnection:Cf,selectNodesOnDrag:fe,nodeDragThreshold:If,connectionDragThreshold:Tf,onBeforeDelete:V,debug:Rf,ariaLabelConfig:Hf,zIndexMode:Fa}),(0,$.jsx)(Wb,{onInit:c,onNodeClick:a,onEdgeClick:l,onNodeMouseEnter:k,onNodeMouseMove:g,onNodeMouseLeave:v,onNodeContextMenu:_,onNodeDoubleClick:N,nodeTypes:i,edgeTypes:s,connectionLineType:W,connectionLineStyle:te,connectionLineComponent:Z,connectionLineContainerStyle:re,selectionKeyCode:oe,selectionOnDrag:H,selectionMode:J,deleteKeyCode:le,multiSelectionKeyCode:se,panActivationKeyCode:ae,zoomActivationKeyCode:U,onlyRenderVisibleElements:de,defaultViewport:Be,translateExtent:St,minZoom:Ae,maxZoom:j,preventScrolling:Zt,zoomOnScroll:xe,zoomOnPinch:Jt,zoomOnDoubleClick:Pt,panOnScroll:yn,panOnScrollSpeed:bn,panOnScrollMode:Ci,panOnDrag:Ee,autoPanOnSelection:Nf,onPaneClick:Ai,onPaneMouseEnter:Mi,onPaneMouseMove:eo,onPaneMouseLeave:wn,onPaneScroll:Ii,onPaneContextMenu:Ti,paneClickDistance:Oi,nodeClickDistance:Di,onSelectionContextMenu:T,onSelectionStart:L,onSelectionEnd:P,onReconnect:$i,onReconnectStart:Li,onReconnectEnd:Ri,onEdgeContextMenu:Hi,onEdgeDoubleClick:xn,onEdgeMouseEnter:vn,onEdgeMouseMove:to,onEdgeMouseLeave:no,reconnectRadius:Uo,defaultMarkerColor:Wo,noDragClassName:O,noWheelClassName:q,noPanClassName:X,rfId:Bi,disableKeyboardA11y:za,nodeExtent:gn,viewport:Of,onViewportChange:Df,nodesDraggable:ge}),(0,$.jsx)(k0,{onSelectionChange:B}),Pi,(0,$.jsx)(b0,{proOptions:bf,position:yf}),(0,$.jsx)(y0,{rfId:Bi,disableKeyboardA11y:za})]})})}var Xd=kd(Zb);function Gd(e){let[t,n]=(0,D.useState)(e),o=(0,D.useCallback)(r=>n(i=>vd(r,i)),[]);return[t,n,o]}function Zd(e){let[t,n]=(0,D.useState)(e),o=(0,D.useCallback)(r=>n(i=>Sd(r,i)),[]);return[t,n,o]}var q_=Ke.error014();function Jb({dimensions:e,lineWidth:t,variant:n,className:o}){return(0,$.jsx)("path",{strokeWidth:t,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:Ne(["react-flow__background-pattern",n,o])})}function Qb({radius:e,className:t}){return(0,$.jsx)("circle",{cx:e,cy:e,r:e,className:Ne(["react-flow__background-pattern","dots",t])})}var Xt;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(Xt||(Xt={}));var ew={[Xt.Dots]:1,[Xt.Lines]:1,[Xt.Cross]:6},tw=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function Jd({id:e,variant:t=Xt.Dots,gap:n=20,size:o,lineWidth:r=1,offset:i=0,color:s,bgColor:a,style:l,className:c,patternClassName:d}){let f=(0,D.useRef)(null),{transform:u,patternId:p}=me(tw,ve),m=o||ew[t],h=t===Xt.Dots,y=t===Xt.Cross,b=Array.isArray(n)?n:[n,n],k=[b[0]*u[2]||1,b[1]*u[2]||1],g=m*u[2],v=Array.isArray(i)?i:[i,i],_=y?[g,g]:k,N=[v[0]*u[2]+_[0]/2,v[1]*u[2]+_[1]/2],A=`${p}${e||""}`;return(0,$.jsxs)("svg",{className:Ne(["react-flow__background",c]),style:{...l,...ki,"--xy-background-color-props":a,"--xy-background-pattern-color-props":s},ref:f,"data-testid":"rf__background",children:[(0,$.jsx)("pattern",{id:A,x:u[0]%k[0],y:u[1]%k[1],width:k[0],height:k[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${N[0]},-${N[1]})`,children:h?(0,$.jsx)(Qb,{radius:g/2,className:d}):(0,$.jsx)(Jb,{dimensions:_,lineWidth:r,variant:t,className:d})}),(0,$.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${A})`})]})}Jd.displayName="Background";var Qd=(0,D.memo)(Jd);function nw(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,$.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function ow(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,$.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function rw(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,$.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function iw(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,$.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function sw(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,$.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function wi({children:e,className:t,...n}){return(0,$.jsx)("button",{type:"button",className:Ne(["react-flow__controls-button",t]),...n,children:e})}var aw=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function ef({style:e,showZoom:t=!0,showFitView:n=!0,showInteractive:o=!0,fitViewOptions:r,onZoomIn:i,onZoomOut:s,onFitView:a,onInteractiveChange:l,className:c,children:d,position:f="bottom-left",orientation:u="vertical","aria-label":p}){let m=we(),{isInteractive:h,minZoomReached:y,maxZoomReached:b,ariaLabelConfig:k}=me(aw,ve),{zoomIn:g,zoomOut:v,fitView:_}=qo(),N=()=>{g(),i?.()},A=()=>{v(),s?.()},E=()=>{_(r),a?.()},I=()=>{m.setState({nodesDraggable:!h,nodesConnectable:!h,elementsSelectable:!h}),l?.(!h)};return(0,$.jsxs)(Si,{className:Ne(["react-flow__controls",u==="horizontal"?"horizontal":"vertical",c]),position:f,style:e,"data-testid":"rf__controls","aria-label":p??k["controls.ariaLabel"],children:[t&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(wi,{onClick:N,className:"react-flow__controls-zoomin",title:k["controls.zoomIn.ariaLabel"],"aria-label":k["controls.zoomIn.ariaLabel"],disabled:b,children:(0,$.jsx)(nw,{})}),(0,$.jsx)(wi,{onClick:A,className:"react-flow__controls-zoomout",title:k["controls.zoomOut.ariaLabel"],"aria-label":k["controls.zoomOut.ariaLabel"],disabled:y,children:(0,$.jsx)(ow,{})})]}),n&&(0,$.jsx)(wi,{className:"react-flow__controls-fitview",onClick:E,title:k["controls.fitView.ariaLabel"],"aria-label":k["controls.fitView.ariaLabel"],children:(0,$.jsx)(rw,{})}),o&&(0,$.jsx)(wi,{className:"react-flow__controls-interactive",onClick:I,title:k["controls.interactive.ariaLabel"],"aria-label":k["controls.interactive.ariaLabel"],children:h?(0,$.jsx)(sw,{}):(0,$.jsx)(iw,{})}),d]})}ef.displayName="Controls";var tf=(0,D.memo)(ef);function lw({id:e,x:t,y:n,width:o,height:r,style:i,color:s,strokeColor:a,strokeWidth:l,className:c,borderRadius:d,shapeRendering:f,selected:u,onClick:p}){let{background:m,backgroundColor:h}=i||{},y=s||m||h;return(0,$.jsx)("rect",{className:Ne(["react-flow__minimap-node",{selected:u},c]),x:t,y:n,rx:d,ry:d,width:o,height:r,style:{fill:y,stroke:a,strokeWidth:l},shapeRendering:f,onClick:p?b=>p(b,e):void 0})}var cw=(0,D.memo)(lw),uw=e=>e.nodes.map(t=>t.id),Oa=e=>e instanceof Function?e:()=>e;function dw({nodeStrokeColor:e,nodeColor:t,nodeClassName:n="",nodeBorderRadius:o=5,nodeStrokeWidth:r,nodeComponent:i=cw,onClick:s}){let a=me(uw,ve),l=Oa(t),c=Oa(e),d=Oa(n),f=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,$.jsx)($.Fragment,{children:a.map(u=>(0,$.jsx)(pw,{id:u,nodeColorFunc:l,nodeStrokeColorFunc:c,nodeClassNameFunc:d,nodeBorderRadius:o,nodeStrokeWidth:r,NodeComponent:i,onClick:s,shapeRendering:f},u))})}function fw({id:e,nodeColorFunc:t,nodeStrokeColorFunc:n,nodeClassNameFunc:o,nodeBorderRadius:r,nodeStrokeWidth:i,shapeRendering:s,NodeComponent:a,onClick:l}){let{node:c,x:d,y:f,width:u,height:p}=me(m=>{let h=m.nodeLookup.get(e);if(!h)return{node:void 0,x:0,y:0,width:0,height:0};let y=h.internals.userNode,{x:b,y:k}=h.internals.positionAbsolute,{width:g,height:v}=Ue(y);return{node:y,x:b,y:k,width:g,height:v}},ve);return!c||c.hidden||!ga(c)?null:(0,$.jsx)(a,{x:d,y:f,width:u,height:p,style:c.style,selected:!!c.selected,className:o(c),color:t(c),borderRadius:r,strokeColor:n(c),strokeWidth:i,shapeRendering:s,onClick:l,id:c.id})}var pw=(0,D.memo)(fw),hw=(0,D.memo)(dw),mw=200,gw=150,yw=e=>!e.hidden,bw=e=>{let t={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},n=!1;for(let o of e.nodeLookup.values())if(!o.hidden){n=!0;break}return{viewBB:t,boundingRect:n?pa(Wn(e.nodeLookup,{filter:yw}),t):t,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},md=(e,t)=>e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height,ww=(e,t)=>md(e.viewBB,t.viewBB)&&md(e.boundingRect,t.boundingRect)&&e.rfId===t.rfId&&e.panZoom===t.panZoom&&e.translateExtent===t.translateExtent&&e.flowWidth===t.flowWidth&&e.flowHeight===t.flowHeight&&e.ariaLabelConfig===t.ariaLabelConfig,xw="react-flow__minimap-desc";function nf({style:e,className:t,nodeStrokeColor:n,nodeColor:o,nodeClassName:r="",nodeBorderRadius:i=5,nodeStrokeWidth:s,nodeComponent:a,bgColor:l,maskColor:c,maskStrokeColor:d,maskStrokeWidth:f,position:u="bottom-right",onClick:p,onNodeClick:m,pannable:h=!1,zoomable:y=!1,ariaLabel:b,inversePan:k,zoomStep:g=1,offsetScale:v=5}){let _=we(),N=(0,D.useRef)(null),{boundingRect:A,panZoom:E,viewBB:I,rfId:K,translateExtent:R,flowWidth:z,flowHeight:B,ariaLabelConfig:S}=me(bw,ww),M=e?.width??mw,C=e?.height??gw,T=A.width/M,L=A.height/C,P=Math.max(T,L),V=P*M,F=P*C,W=v*P,te=A.x-(V-A.width)/2-W,Z=A.y-(F-A.height)/2-W,re=V+W*2,le=F+W*2,oe=`${xw}-${K}`,H=(0,D.useRef)(0),J=(0,D.useRef)();H.current=P,(0,D.useEffect)(()=>{let ce=_.getState().panZoom;if(N.current&&ce)return J.current=ku({domNode:N.current,panZoom:ce,getTransform:()=>_.getState().transform,getViewScale:()=>H.current}),()=>{J.current?.destroy()}},[E]),(0,D.useEffect)(()=>{J.current?.update({translateExtent:R,width:z,height:B,inversePan:k,pannable:h,zoomStep:g,zoomable:y})},[h,y,k,g,R,z,B]);let ae=p?ce=>{let[de,fe]=J.current?.pointer(ce)||[0,0];p(ce,{x:de,y:fe})}:void 0,se=(0,D.useCallback)((ce,de)=>{let fe=_.getState().nodeLookup.get(de).internals.userNode;m?.(ce,fe)},[m]),U=m?se:void 0,ne=b??S["minimap.ariaLabel"];return(0,$.jsx)(Si,{position:u,style:{...e,"--xy-minimap-background-color-props":typeof l=="string"?l:void 0,"--xy-minimap-mask-background-color-props":typeof c=="string"?c:void 0,"--xy-minimap-mask-stroke-color-props":typeof d=="string"?d:void 0,"--xy-minimap-mask-stroke-width-props":typeof f=="number"?f*P:void 0,"--xy-minimap-node-background-color-props":typeof o=="string"?o:void 0,"--xy-minimap-node-stroke-color-props":typeof n=="string"?n:void 0,"--xy-minimap-node-stroke-width-props":typeof s=="number"?s:void 0},className:Ne(["react-flow__minimap",t]),"data-testid":"rf__minimap",children:(0,$.jsxs)("svg",{width:M,height:C,viewBox:`${te} ${Z} ${re} ${le}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":oe,ref:N,onClick:ae,children:[ne&&(0,$.jsx)("title",{id:oe,children:ne}),(0,$.jsx)(hw,{onClick:U,nodeColor:o,nodeStrokeColor:n,nodeBorderRadius:i,nodeClassName:r,nodeStrokeWidth:s,nodeComponent:a}),(0,$.jsx)("path",{className:"react-flow__minimap-mask",d:`M${te-W},${Z-W}h${re+W*2}v${le+W*2}h${-re-W*2}z
        M${I.x},${I.y}h${I.width}v${I.height}h${-I.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}nf.displayName="MiniMap";var Y_=(0,D.memo)(nf),vw=e=>t=>e?`${Math.max(1/t.transform[2],1)}`:void 0,Sw={[jt.Line]:"right",[jt.Handle]:"bottom-right"};function kw({nodeId:e,position:t,variant:n=jt.Handle,className:o,style:r=void 0,children:i,color:s,minWidth:a=10,minHeight:l=10,maxWidth:c=Number.MAX_VALUE,maxHeight:d=Number.MAX_VALUE,keepAspectRatio:f=!1,resizeDirection:u,autoScale:p=!0,shouldResize:m,onResizeStart:h,onResize:y,onResizeEnd:b}){let k=Ad(),g=typeof e=="string"?e:k,v=we(),_=(0,D.useRef)(null),N=n===jt.Handle,A=me((0,D.useCallback)(vw(N&&p),[N,p]),ve),E=(0,D.useRef)(null),I=t??Sw[n];(0,D.useEffect)(()=>{if(!(!_.current||!g))return E.current||(E.current=Au({domNode:_.current,nodeId:g,getStoreItems:()=>{let{nodeLookup:R,transform:z,snapGrid:B,snapToGrid:S,nodeOrigin:M,domNode:C}=v.getState();return{nodeLookup:R,transform:z,snapGrid:B,snapToGrid:S,nodeOrigin:M,paneDomNode:C}},onChange:(R,z)=>{let{triggerNodeChanges:B,nodeLookup:S,parentLookup:M,nodeOrigin:C}=v.getState(),T=[],L={x:R.x,y:R.y},P=S.get(g);if(P&&P.expandParent&&P.parentId){let V=P.origin??C,F=R.width??P.measured.width??0,W=R.height??P.measured.height??0,te={id:P.id,parentId:P.parentId,rect:{width:F,height:W,...ya({x:R.x??P.position.x,y:R.y??P.position.y},{width:F,height:W},P.parentId,S,V)}},Z=hi([te],S,M,C);T.push(...Z),L.x=R.x?Math.max(V[0]*F,R.x):void 0,L.y=R.y?Math.max(V[1]*W,R.y):void 0}if(L.x!==void 0&&L.y!==void 0){let V={id:g,type:"position",position:{...L}};T.push(V)}if(R.width!==void 0&&R.height!==void 0){let F={id:g,type:"dimensions",resizing:!0,setAttributes:u?u==="horizontal"?"width":"height":!0,dimensions:{width:R.width,height:R.height}};T.push(F)}for(let V of z){let F={...V,type:"position"};T.push(F)}B(T)},onEnd:({width:R,height:z})=>{let B={id:g,type:"dimensions",resizing:!1,dimensions:{width:R,height:z}};v.getState().triggerNodeChanges([B])}})),E.current.update({controlPosition:I,boundaries:{minWidth:a,minHeight:l,maxWidth:c,maxHeight:d},keepAspectRatio:f,resizeDirection:u,onResizeStart:h,onResize:y,onResizeEnd:b,shouldResize:m}),()=>{E.current?.destroy()}},[I,a,l,c,d,f,h,y,b,m]);let K=I.split("-");return(0,$.jsx)("div",{className:Ne(["react-flow__resize-control","nodrag",...K,n,o]),ref:_,style:{...r,scale:A,...s&&{[N?"backgroundColor":"borderColor"]:s}},children:i})}var W_=(0,D.memo)(kw);var of=`/* this gets exported as style.css and can be used for the default theming */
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
`;var rf=`/* Dify Studio \u2014 client styles. Colors come from DSH theme tokens (--dsw-alias-*). */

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
`;var sf=["start","end","llm","template-transform","if-else","variable-assigner","code","http","agent"],af=["equals","notEquals","contains","notContains","startsWith","endsWith","isEmpty","isNotEmpty","gt","lt","gte","lte"],lf=["GET","POST","PUT","PATCH","DELETE","HEAD"],Ew="0.2.0";function cf(){return{version:Ew,kind:"app",app:{mode:"workflow",name:"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:[{id:"start_1",type:"start",position:{x:70,y:190},data:{kind:"start",title:"\u5F00\u59CB",input:"\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E Dify \u4E0E DSH \u7684\u5173\u7CFB\u3002"}},{id:"llm_1",type:"llm",position:{x:390,y:170},data:{kind:"llm",title:"LLM",systemPrompt:"\u4F60\u662F\u4E00\u540D\u4E25\u8C28\u3001\u7B80\u6D01\u7684\u6280\u672F\u52A9\u624B\u3002",prompt:"\u8BF7\u56DE\u7B54\uFF1A{{input}}"}},{id:"end_1",type:"end",position:{x:720,y:190},data:{kind:"end",title:"\u7ED3\u675F"}}],edges:[{id:"edge-start-llm",source:"start_1",target:"llm_1",sourceHandle:"out",targetHandle:"in"},{id:"edge-llm-end",source:"llm_1",target:"end_1",sourceHandle:"out",targetHandle:"in"}]}}}}var x=require("react/jsx-runtime"),Yo="difyStudio",Ra="dify-studio",uf="application/dify-studio-node",Ha={panel:"Dify Studio",brand:"Dify Studio",brandSub:"Workflow","toolbar.save":"\u4FDD\u5B58","toolbar.run":"\u8FD0\u884C","toolbar.runRunning":"\u8FD0\u884C\u4E2D\u2026","toolbar.reload":"\u91CD\u65B0\u52A0\u8F7D","toolbar.untitled":"\u65B0\u5DE5\u4F5C\u6D41","toolbar.dirty":"\u672A\u4FDD\u5B58","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.default":"\u9ED8\u8BA4\u6A21\u677F","toolbar.apps":"\u5DE5\u4F5C\u6D41","toolbar.new":"\u65B0\u5EFA","toolbar.delete":"\u5220\u9664","toolbar.undo":"\u64A4\u9500","toolbar.redo":"\u91CD\u505A","toolbar.deleteConfirm":"\u786E\u5B9A\u5220\u9664\u5F53\u524D\u5DE5\u4F5C\u6D41\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","toolbar.switchConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u5207\u6362\u5DE5\u4F5C\u6D41\uFF1F","toolbar.import":"\u5BFC\u5165 DSL","toolbar.export":"\u5BFC\u51FA DSL","toolbar.importConfirm":"\u5BFC\u5165 Dify DSL \u4F1A\u66FF\u6362\u5F53\u524D\u753B\u5E03\u5185\u5BB9\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5C06\u4E22\u5931\u3002","toolbar.imported":"\u5DF2\u5BFC\u5165 Dify DSL\uFF08\u5C1A\u672A\u4FDD\u5B58\uFF09","toolbar.exported":"\u5DF2\u5BFC\u51FA Dify DSL","toolbar.loading":"\u52A0\u8F7D\u4E2D\u2026","palette.title":"\u8282\u70B9","palette.start":"\u5F00\u59CB","palette.llm":"LLM","palette.agent":"Agent","palette.end":"\u7ED3\u675F","palette.startDesc":"\u5DE5\u4F5C\u6D41\u5165\u53E3\u4E0E\u7528\u6237\u8F93\u5165","palette.llmDesc":"\u8C03\u7528 DSH \u6A21\u578B","palette.endDesc":"\u8F93\u51FA\u6700\u7EC8\u7ED3\u679C","palette.hint":"\u62D6\u62FD\u8282\u70B9\u5230\u753B\u5E03\uFF0C\u62D6\u62FD\u5706\u70B9\u8FDE\u7EBF\u3002\u9009\u4E2D\u8282\u70B9\u540E\u5728\u53F3\u4FA7\u7F16\u8F91\u3002","inspector.title":"\u8282\u70B9\u5C5E\u6027","inspector.empty":"\u9009\u62E9\u753B\u5E03\u4E0A\u7684\u8282\u70B9\u4EE5\u7F16\u8F91\u5C5E\u6027\u3002\u4E5F\u53EF\u4EE5\u7528 Backspace / Delete \u5220\u9664\u9009\u4E2D\u7684\u8282\u70B9\u6216\u8FDE\u7EBF\u3002","inspector.titleField":"\u8282\u70B9\u540D\u79F0","inspector.input":"\u7528\u6237\u8F93\u5165","inspector.systemPrompt":"System Prompt\uFF08\u53EF\u9009\uFF09","inspector.prompt":"Prompt \u6A21\u677F","inspector.promptHint":"\u4F7F\u7528 {{input}} \u5F15\u7528\u4E0A\u6E38\u8F93\u51FA\u7684\u6587\u672C\u3002","inspector.model":"\u6A21\u578B","inspector.modelDefault":"DSH \u9ED8\u8BA4\u6A21\u578B","inspector.modelNone":"\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u6A21\u578B","inspector.endHint":"\u300C\u7ED3\u675F\u300D\u8282\u70B9\u4F1A\u628A\u4E0A\u6E38\u8F93\u51FA\u4F5C\u4E3A\u6700\u7EC8\u7ED3\u679C\u3002","inspector.delete":"\u5220\u9664\u8282\u70B9","inspector.runTo":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","inspector.runToHint":"\u4ECE\u300C\u5F00\u59CB\u300D\u6CBF\u5F53\u524D\u6709\u6548\u8DEF\u5F84\u6267\u884C\u5230\u672C\u8282\u70B9\uFF1B\u4E0D\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E5F\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","run.title":"\u8FD0\u884C\u7ED3\u679C","run.hint":"\u70B9\u51FB\u300C\u8FD0\u884C\u300D\u6267\u884C\u5DE5\u4F5C\u6D41\u3002","run.empty":"\uFF08\u6A21\u578B\u8FD4\u56DE\u4E3A\u7A7A\uFF09","run.clear":"\u6E05\u7A7A","run.history":"\u5386\u53F2","run.historyTitle":"\u8FD0\u884C\u5386\u53F2","run.historyView":"\u5386\u53F2\u8BB0\u5F55","run.historySuccess":"\u6210\u529F","run.historyFailed":"\u5931\u8D25","run.historyEmpty":"\u6682\u65E0\u8FD0\u884C\u5386\u53F2","run.historyStream":"\u6D41\u5F0F","run.clearHistory":"\u6E05\u7A7A\u5386\u53F2","run.clearHistoryConfirm":"\u786E\u5B9A\u6E05\u7A7A\u5F53\u524D\u5DE5\u4F5C\u6D41\u7684\u5168\u90E8\u8FD0\u884C\u5386\u53F2\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","run.backToResult":"\u8FD4\u56DE\u8FD0\u884C\u7ED3\u679C","run.previewOutput":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","run.previewHint":"\u4EC5\u6267\u884C\u5230\u8BE5\u8282\u70B9\uFF08\u672A\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","run.step":"\u8282\u70B9","run.output":"\u6700\u7EC8\u8F93\u51FA","run.live":"\u5B9E\u65F6\u8F93\u51FA","run.liveWaiting":"\u7B49\u5F85\u6A21\u578B\u8F93\u51FA\u2026","run.nodeRunning":"\u6267\u884C\u4E2D\u2026","run.nodeDone":"\u5B8C\u6210","run.defaultInput":"\u8BF7\u8F93\u5165\u8981\u5904\u7406\u7684\u5185\u5BB9","run.confirmReload":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u91CD\u65B0\u52A0\u8F7D\uFF1F","status.loading":"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u2026","status.saved":"\u5DF2\u4FDD\u5B58","status.running":"\u6B63\u5728\u8FD0\u884C\u2026","status.runningTo":"\u6B63\u5728\u8FD0\u884C\u5230\u8282\u70B9","status.done":"\u8FD0\u884C\u5B8C\u6210","status.ranTo":"\u5DF2\u8FD0\u884C\u5230\u8282\u70B9","status.dirty":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","palette.section.basic":"\u57FA\u7840","palette.section.model":"\u6A21\u578B","palette.section.logic":"\u903B\u8F91\u4E0E\u6570\u636E","palette.template":"\u6A21\u677F","palette.templateDesc":"\u62FC\u88C5\u6587\u672C\u4E0E\u53D8\u91CF","palette.ifElse":"\u6761\u4EF6\u5206\u652F","palette.ifElseDesc":"\u6309\u6761\u4EF6\u8D70 true / false \u5206\u652F","palette.assigner":"\u53D8\u91CF\u8D4B\u503C","palette.assignerDesc":"\u5199\u5165\u5DE5\u4F5C\u6D41\u53D8\u91CF\u4F9B\u4E0B\u6E38\u5F15\u7528","inspector.nodeId":"\u8282\u70B9 ID","inspector.template":"\u6A21\u677F","inspector.templateHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.text#}}\u3001{{#vars.<name>#}}\u3002","inspector.varHint":"\u53D8\u91CF\u5199\u6CD5\uFF1A{{input}} \u4E3A\u4E0A\u6E38\u8F93\u51FA\uFF1B{{#nodes.<id>.text#}} \u5F15\u7528\u8282\u70B9\u8F93\u51FA\uFF1B{{#vars.<name>#}} \u5F15\u7528\u53D8\u91CF\u3002","inspector.ifElseHint":"\u6761\u4EF6\u6210\u7ACB\u8D70 true \u51FA\u53E3\uFF0C\u5426\u5219\u8D70 false \u51FA\u53E3\u3002","inspector.logic":"\u6761\u4EF6\u7EC4\u5408","inspector.logicAnd":"\u5168\u90E8\u6EE1\u8DB3\uFF08AND\uFF09","inspector.logicOr":"\u4EFB\u4E00\u6EE1\u8DB3\uFF08OR\uFF09","inspector.condition":"\u6761\u4EF6","inspector.conditionLeft":"\u5DE6\u503C","inspector.conditionOperator":"\u6BD4\u8F83","inspector.conditionRight":"\u53F3\u503C","inspector.addCondition":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.remove":"\u5220\u9664","inspector.assignments":"\u53D8\u91CF\u8D4B\u503C","inspector.assignmentName":"\u53D8\u91CF\u540D","inspector.assignmentValue":"\u503C","inspector.addAssignment":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.assignerHint":"\u6309\u987A\u5E8F\u8D4B\u503C\uFF0C\u4E0B\u6E38\u53EF\u7528 {{#vars.<name>#}} \u8BFB\u53D6\u3002","operator.equals":"\u7B49\u4E8E","operator.notEquals":"\u4E0D\u7B49\u4E8E","operator.contains":"\u5305\u542B","operator.notContains":"\u4E0D\u5305\u542B","operator.startsWith":"\u5F00\u5934\u662F","operator.endsWith":"\u7ED3\u5C3E\u662F","operator.isEmpty":"\u4E3A\u7A7A","operator.isNotEmpty":"\u4E0D\u4E3A\u7A7A","operator.gt":"\u5927\u4E8E\uFF08\u6570\u5B57\uFF09","operator.lt":"\u5C0F\u4E8E\uFF08\u6570\u5B57\uFF09","operator.gte":"\u5927\u4E8E\u7B49\u4E8E","operator.lte":"\u5C0F\u4E8E\u7B49\u4E8E","run.variables":"\u53D8\u91CF","run.branchTrue":"true \u5206\u652F","run.branchFalse":"false \u5206\u652F","palette.section.code":"\u4EE3\u7801\u4E0E\u7F51\u7EDC","palette.code":"\u4EE3\u7801","palette.codeDesc":"\u8FD0\u884C Python / JavaScript \u7247\u6BB5","palette.http":"HTTP","palette.httpDesc":"\u53D1\u8D77\u53D7\u63A7 HTTP \u8BF7\u6C42","palette.agentDesc":"\u8FD0\u884C\u771F\u5B9E DSH Agent\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09","inspector.language":"\u8BED\u8A00","inspector.code":"\u4EE3\u7801","inspector.codeHint":"\u5B9A\u4E49 main(inputs) \u5E76\u8FD4\u56DE JSON \u53EF\u5E8F\u5217\u5316\u5BF9\u8C61\uFF1Binputs \u542B input\uFF08\u4E0A\u6E38\u6587\u672C\uFF09\u3001vars\uFF08\u5DE5\u4F5C\u6D41\u53D8\u91CF\uFF09\u3001nodes\uFF08\u5DF2\u6267\u884C\u8282\u70B9\u8F93\u51FA\uFF09\u3002","inspector.method":"\u65B9\u6CD5","inspector.url":"URL","inspector.headers":"Request Headers","inspector.headerName":"Header \u540D","inspector.headerValue":"\u503C","inspector.addHeader":"+ \u6DFB\u52A0 Header","inspector.body":"\u8BF7\u6C42\u4F53","inspector.timeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.httpHint":"URL / Header / Body \u652F\u6301\u53D8\u91CF\uFF1B\u4E0D\u8DDF\u968F\u91CD\u5B9A\u5411\uFF1B\u7981\u6B62\u8BBF\u95EE\u672C\u673A\u4E0E\u5185\u7F51\u5730\u5740\u3002","inspector.modelDefaultOption":"DSH \u9ED8\u8BA4\u6A21\u578B\uFF08\u8DDF\u968F\u8BBE\u7F6E\uFF09","inspector.modelOverrideHint":"\u7559\u7A7A\u5219\u4F7F\u7528 DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u9009\u62E9\u8282\u70B9\u7EA7\u6A21\u578B\u8986\u76D6\uFF0C\u5E76\u8BBE\u7F6E\u6E29\u5EA6\u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","inspector.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","inspector.vars":"\u53EF\u7528\u53D8\u91CF","inspector.varInput":"\u4E0A\u6E38\u8F93\u51FA","inspector.varPrefix":"\u53D8\u91CF","inspector.copied":"\u5DF2\u590D\u5236\uFF1A","inspector.copyFailed":"\u590D\u5236\u5931\u8D25\uFF08\u526A\u8D34\u677F\u4E0D\u53EF\u7528\uFF09","inspector.copyVar":"\u70B9\u51FB\u590D\u5236\u5F15\u7528","inspector.agentTask":"\u4EFB\u52A1 / Prompt","inspector.agentTaskHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u4F1A\u4F5C\u4E3A\u7528\u6237\u6D88\u606F\u53D1\u9001\u7ED9 DSH Agent\u3002","inspector.agentPreset":"Agent Preset\uFF08\u53EF\u9009\uFF09","inspector.agentPresetHint":"\u7559\u7A7A\u4F7F\u7528\u90E8\u7F72\u9ED8\u8BA4\uFF08standard\uFF09\uFF1B\u4F8B\u5982 standard / minimal / ptc / cordis\uFF08\u4EE5\u672C\u673A preset \u4E3A\u51C6\uFF09\u3002","inspector.agentCwd":"\u5DE5\u4F5C\u76EE\u5F55\uFF08\u53EF\u9009\uFF09","inspector.agentCwdHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u5DE5\u4F5C\u76EE\u5F55\uFF1BAgent \u7684\u5DE5\u5177\u5C06\u5728\u6B64\u76EE\u5F55\u6267\u884C\u3002","inspector.agentTimeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.agentMaxSteps":"\u6700\u5927\u6B65\u6570\uFF08\u53EF\u9009\uFF0C\u8F6F\u4E0A\u9650\uFF09","inspector.agentModelNote":"Agent \u8282\u70B9\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF1B\u8282\u70B9\u7EA7\u6A21\u578B\u8986\u76D6\u6682\u672A\u5728\u672C UI \u66B4\u9732\u3002","inspector.agentHint":"\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\u7B49\u5F85\uFF0C\u5728\u8D85\u65F6\u524D\u5230\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u3002"},Cw={panel:"Dify Studio",brand:"Dify Studio",brandSub:"Workflow","toolbar.save":"Save","toolbar.run":"Run","toolbar.runRunning":"Running\u2026","toolbar.reload":"Reload","toolbar.untitled":"New workflow","toolbar.dirty":"Unsaved","toolbar.saved":"Saved","toolbar.default":"Default template","toolbar.apps":"Workflows","toolbar.new":"New","toolbar.delete":"Delete","toolbar.undo":"Undo","toolbar.redo":"Redo","toolbar.deleteConfirm":"Delete the current workflow? This cannot be undone.","toolbar.switchConfirm":"There are unsaved changes. Switch workflows anyway?","toolbar.import":"Import DSL","toolbar.export":"Export DSL","toolbar.importConfirm":"Importing a Dify DSL replaces the current canvas. Unsaved changes will be lost. Continue?","toolbar.imported":"Dify DSL imported (not saved yet)","toolbar.exported":"Dify DSL exported","toolbar.loading":"Loading\u2026","palette.title":"Nodes","palette.start":"Start","palette.llm":"LLM","palette.agent":"Agent","palette.end":"End","palette.startDesc":"Workflow entry and user input","palette.llmDesc":"Call a DSH model","palette.endDesc":"Emit the final result","palette.hint":"Drag nodes onto the canvas and connect handles. Select a node to edit it on the right.","inspector.title":"Node properties","inspector.empty":"Select a node to edit its properties. Backspace / Delete removes the selected node or edge.","inspector.titleField":"Node name","inspector.input":"User input","inspector.systemPrompt":"System prompt (optional)","inspector.prompt":"Prompt template","inspector.promptHint":"Use {{input}} for the upstream text.","inspector.model":"Model","inspector.modelDefault":"DSH default model","inspector.modelNone":"No model available","inspector.endHint":"The End node emits the upstream output as the final result.","inspector.delete":"Delete node","inspector.runTo":"Run to this node","inspector.runToHint":"Execute from Start along the active path up to this node; later nodes are skipped and no run-history entry is written.","run.title":"Run result","run.hint":"Click Run to execute the workflow.","run.empty":"(empty model response)","run.clear":"Clear","run.history":"History","run.historyTitle":"Run history","run.historyView":"History","run.historySuccess":"success","run.historyFailed":"failed","run.historyEmpty":"No runs recorded yet","run.historyStream":"stream","run.clearHistory":"Clear history","run.clearHistoryConfirm":"Clear all run history for this workflow? This cannot be undone.","run.backToResult":"Back to result","run.previewOutput":"Stopped at node","run.previewHint":"Executed only up to this node (later nodes skipped; no run-history entry)","run.step":"Node","run.output":"Final output","run.live":"Streaming","run.liveWaiting":"Waiting for model output\u2026","run.nodeRunning":"running\u2026","run.nodeDone":"done","run.defaultInput":"Enter the text to process","run.confirmReload":"There are unsaved changes. Reload anyway?","status.loading":"Loading workflow\u2026","status.saved":"Saved","status.running":"Running\u2026","status.runningTo":"Running to","status.done":"Run finished","status.ranTo":"Stopped at","status.dirty":"Unsaved changes","palette.section.basic":"Basic","palette.section.model":"Model","palette.section.logic":"Logic & data","palette.template":"Template","palette.templateDesc":"Compose text and variables","palette.ifElse":"If / else","palette.ifElseDesc":"Route to true / false branches","palette.assigner":"Variable assigner","palette.assignerDesc":"Write workflow variables for downstream nodes","inspector.nodeId":"Node ID","inspector.template":"Template","inspector.templateHint":"Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}}.","inspector.varHint":"Variables: {{input}} is the upstream text; {{#nodes.<id>.text#}} reads a node output; {{#vars.<name>#}} reads a variable.","inspector.ifElseHint":"When the condition passes, the true outlet is used; otherwise the false outlet.","inspector.logic":"Combine conditions","inspector.logicAnd":"All must match (AND)","inspector.logicOr":"Any may match (OR)","inspector.condition":"Condition","inspector.conditionLeft":"Left value","inspector.conditionOperator":"Operator","inspector.conditionRight":"Right value","inspector.addCondition":"+ Add condition","inspector.remove":"Remove","inspector.assignments":"Variable assignments","inspector.assignmentName":"Variable name","inspector.assignmentValue":"Value","inspector.addAssignment":"+ Add variable","inspector.assignerHint":"Assignments run in order; downstream nodes read them with {{#vars.<name>#}}.","operator.equals":"equals","operator.notEquals":"does not equal","operator.contains":"contains","operator.notContains":"does not contain","operator.startsWith":"starts with","operator.endsWith":"ends with","operator.isEmpty":"is empty","operator.isNotEmpty":"is not empty","operator.gt":"greater than (number)","operator.lt":"less than (number)","operator.gte":"greater than or equal","operator.lte":"less than or equal","run.variables":"Variables","run.branchTrue":"true branch","run.branchFalse":"false branch","palette.section.code":"Code & network","palette.code":"Code","palette.codeDesc":"Run a Python / JavaScript snippet","palette.http":"HTTP","palette.httpDesc":"Make a guarded HTTP request","palette.agentDesc":"Run a real DSH agent with a tool loop","inspector.language":"Language","inspector.code":"Code","inspector.codeHint":"Define main(inputs) returning a JSON-serializable value; inputs contains input, vars and nodes.","inspector.method":"Method","inspector.url":"URL","inspector.headers":"Request headers","inspector.headerName":"Header name","inspector.headerValue":"Value","inspector.addHeader":"+ Add header","inspector.body":"Request body","inspector.timeout":"Timeout (ms)","inspector.httpHint":"Variables work in URL, headers and body; redirects are not followed; private and loopback addresses are blocked.","inspector.modelDefaultOption":"DSH default model (follow settings)","inspector.modelOverrideHint":"Leave empty to use the current DSH default. You can override provider/model per node and set temperature and reasoning effort.","inspector.temperature":"Temperature (optional, 0\u20132)","inspector.reasoningEffort":"Reasoning effort (optional)","inspector.vars":"Available variables","inspector.varInput":"upstream output","inspector.varPrefix":"variable","inspector.copied":"Copied: ","inspector.copyFailed":"Copy failed (clipboard unavailable)","inspector.copyVar":"Click to copy reference","inspector.agentTask":"Task / prompt","inspector.agentTaskHint":"Supports variables; sent as the user message to the DSH agent.","inspector.agentPreset":"Agent preset (optional)","inspector.agentPresetHint":"Empty uses the deployment default (standard); for example standard / minimal / ptc / cordis, as installed here.","inspector.agentCwd":"Working directory (optional)","inspector.agentCwdHint":"Empty uses the DSH default working directory; the agent runs tools there.","inspector.agentTimeout":"Timeout (ms)","inspector.agentMaxSteps":"Max steps (optional, soft cap)","inspector.agentModelNote":"Agent nodes use the DSH default model; per-node model overrides are not exposed in this UI yet.","inspector.agentHint":"Creates a real DSH agent session with a tool loop. Tool calls that need approval stay paused until approved in that session or the timeout expires."},Ie=class extends Error{constructor(n,o){super(n);Fi(this,"code");this.name="StudioApiError",this.code=o}};function pf(e){let t=`/dify-studio/${e}`;if(typeof document>"u")return t;try{let n=new URL(document.baseURI);return n.protocol!=="http:"&&n.protocol!=="https:"?t:(n.pathname.endsWith("/")||(n.pathname+="/"),n.search="",n.hash="",new URL(`dify-studio/${e}`,n).pathname)}catch{return t}}async function at(e,t={},n=12e4){let o=new AbortController,r=setTimeout(()=>o.abort(),n);try{let i;try{i=await fetch(pf(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:t}),signal:o.signal,credentials:"same-origin"})}catch(l){throw o.signal.aborted?new Ie("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Ie(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${l instanceof Error?l.message:String(l)}`,"CONNECTION")}let s;try{s=await i.json()}catch{throw new Ie(`HTTP ${i.status}`,"PARSE")}let a=s!==null&&typeof s=="object"?s:{};if(!i.ok||a.ok===!1){let l=a.error!==null&&typeof a.error=="object"?a.error:{},c=typeof l.message=="string"?l.message:`HTTP ${i.status}`,d=typeof l.code=="string"?l.code:void 0;throw new Ie(c,d)}if(!("value"in a))throw new Ie("\u54CD\u5E94\u7F3A\u5C11 value","PARSE");return a.value}finally{clearTimeout(r)}}async function Aw(e,t,n,o=6e5){let r=new AbortController,i=setTimeout(()=>r.abort(),o);try{let s;try{s=await fetch(pf(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:t}),signal:r.signal,credentials:"same-origin"})}catch(u){throw r.signal.aborted?new Ie("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Ie(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${u instanceof Error?u.message:String(u)}`,"CONNECTION")}if(!s.ok){let u=`HTTP ${s.status}`,p;try{let m=await s.json();typeof m.error?.message=="string"&&(u=m.error.message),typeof m.error?.code=="string"&&(p=m.error.code)}catch{}throw new Ie(u,p)}if(!(s.headers.get("content-type")??"").includes("ndjson")){let u="\u8FD0\u884C\u63A5\u53E3\u672A\u8FD4\u56DE\u4E8B\u4EF6\u6D41",p;try{let m=await s.json();typeof m.error?.message=="string"&&(u=m.error.message),typeof m.error?.code=="string"&&(p=m.error.code)}catch{}throw new Ie(u,p??"PARSE")}if(!s.body)throw new Ie("\u54CD\u5E94\u6CA1\u6709\u53EF\u8BFB\u6D41","PARSE");let l=s.body.getReader(),c=new TextDecoder,d="",f=u=>{let p=u.trim();if(p==="")return;let m;try{m=JSON.parse(p)}catch{throw new Ie("\u4E8B\u4EF6\u6D41\u5305\u542B\u975E\u6CD5 JSON","PARSE")}if(m!==null&&typeof m=="object"&&m.type==="run-error"){let h=m.error;throw new Ie(typeof h?.message=="string"?h.message:"\u8FD0\u884C\u5931\u8D25",typeof h?.code=="string"?h.code:"RUN_ERROR")}n(m)};for(;;){let{value:u,done:p}=await l.read();if(p)break;d+=c.decode(u,{stream:!0});let m=d.indexOf(`
`);for(;m>=0;){let h=d.slice(0,m);d=d.slice(m+1),f(h),m=d.indexOf(`
`)}}d+=c.decode(),d.trim()!==""&&f(d)}catch(s){throw r.signal.aborted?new Ie("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):s}finally{clearTimeout(i)}}function df(e){try{let t=new Date(e);return Number.isNaN(t.getTime())?e:t.toDateString()===new Date().toDateString()?t.toLocaleTimeString():t.toLocaleString()}catch{return e}}function ff(e){let n=(e.status==="success"?e.result?.output||e.input||"":e.error?.message??"").replace(/\s+/g," ").trim();return n.length>140?`${n.slice(0,140)}\u2026`:n}var Mw={start:"var(--dsw-alias-state-success-primary, #3aa675)",end:"var(--dsw-alias-state-idle-primary, #8b93a7)",llm:"var(--dsw-alias-button-info-fill, #4d7cff)","template-transform":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","if-else":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-assigner":"var(--dsw-alias-state-success-primary, #3aa675)",code:"var(--dsw-alias-button-info-fill, #4d7cff)",http:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)",agent:"var(--dsw-alias-button-info-fill, #4d7cff)"},Iw={start:"START",end:"END",llm:"LLM","template-transform":"TPL","if-else":"IF","variable-assigner":"VAR",code:"CODE",http:"HTTP",agent:"AGENT"};function Tw(e,t,n){let o=`node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,r;return e==="start"?r={kind:e,title:n.start,input:n.input}:e==="llm"?r={kind:e,title:n.llm,systemPrompt:"",prompt:"{{input}}"}:e==="template-transform"?r={kind:e,title:n.template,template:"{{input}}"}:e==="if-else"?r={kind:e,title:n.ifElse,logic:"and",conditions:[{left:"{{input}}",operator:"contains",right:""}]}:e==="variable-assigner"?r={kind:e,title:n.assigner,assignments:[{name:"var1",value:"{{input}}"}]}:e==="code"?r={kind:e,title:n.code,language:"python",code:`def main(inputs):
    return {"text": inputs.get("input", "")}
`}:e==="http"?r={kind:e,title:n.http,method:"GET",url:"https://example.com",headers:[],body:"",timeoutMs:3e4}:e==="agent"?r={kind:e,title:n.agent,prompt:"{{input}}",systemPrompt:"",presetId:"",cwd:"",timeoutMs:18e4}:r={kind:e,title:n.end},{id:o,type:e,position:t,data:r}}function Ow(e){if(e.kind==="start")return e.input?.trim()||"\u2014";if(e.kind==="end")return"\u2014";if(e.kind==="template-transform")return e.template?.trim()||"{{input}}";if(e.kind==="if-else"){let o=e.conditions??[],r=o[0],i=r?`${r.left} ${r.operator} ${r.right}`.trim():"";return`IF / ELSE \xB7 ${e.logic==="or"?"OR":"AND"}${o.length>1?` \xD7 ${o.length}`:""}${i?`
${i}`:""}`}if(e.kind==="variable-assigner"){let o=e.assignments??[];return o.length>0?o.map(r=>`${r.name} = ${r.value}`).join(`
`):"\u2014"}if(e.kind==="code"){let o=e.language==="javascript"?"JavaScript":"Python",r=(e.code??"").split(`
`).find(i=>i.trim()!=="")??"";return r?`${o} \xB7 ${r.trim()}`:o}if(e.kind==="http")return`${e.method??"GET"} ${e.url??""}`.trim();if(e.kind==="agent")return`Agent \xB7 ${e.presetId||"standard"}
${e.prompt?.trim()||"{{input}}"}`;let t=e.provider&&e.model?`${e.provider} / ${e.model}`:"",n=e.prompt?.trim()||"{{input}}";return t?`${t}
${n}`:n}function _i(e){if(e==="true")return{stroke:"var(--dsw-alias-state-success-primary, #3aa675)"};if(e==="false")return{stroke:"var(--dsw-alias-state-error-primary, #e5604d)"}}function Ei(e,t,n){return{name:e,nodes:t.map(o=>({id:String(o.id),type:o.data.kind,position:{x:o.position?.x??0,y:o.position?.y??0},data:JSON.parse(JSON.stringify(o.data??{}))})),edges:n.map(o=>({id:String(o.id),source:String(o.source),target:String(o.target),sourceHandle:typeof o.sourceHandle=="string"?o.sourceHandle:null,targetHandle:typeof o.targetHandle=="string"?o.targetHandle:null}))}}function Qn(e){return JSON.stringify(e)}function wt({data:e,selected:t}){let n=e,o=Mw[n.kind]??"var(--dsw-alias-state-idle-primary, #8b93a7)",r=Iw[n.kind]??"NODE",i=Ow(n);return(0,x.jsxs)("div",{className:`dify-node dify-node-${n.kind}${t?" is-selected":""}`,style:{"--node-accent":o},children:[n.kind!=="start"&&(0,x.jsx)(Dt,{type:"target",position:ee.Left,id:"in",className:"dify-handle"}),(0,x.jsxs)("div",{className:"dify-node-head",children:[(0,x.jsx)("span",{className:"dify-node-badge",children:r}),(0,x.jsx)("span",{className:"dify-node-title",children:n.title})]}),(0,x.jsx)("div",{className:"dify-node-body",children:i}),n.kind==="if-else"&&(0,x.jsxs)("div",{className:"dify-branch-labels","aria-hidden":"true",children:[(0,x.jsx)("span",{className:"dify-branch-label is-true",children:"true"}),(0,x.jsx)("span",{className:"dify-branch-label is-false",children:"false"})]}),n.kind==="if-else"?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Dt,{type:"source",position:ee.Right,id:"true",className:"dify-handle dify-handle-true"}),(0,x.jsx)(Dt,{type:"source",position:ee.Right,id:"false",className:"dify-handle dify-handle-false"})]}):n.kind!=="end"?(0,x.jsx)(Dt,{type:"source",position:ee.Right,id:"out",className:"dify-handle"}):null]})}var hf={start:wt,llm:wt,end:wt,"template-transform":wt,"if-else":wt,"variable-assigner":wt,code:wt,http:wt,agent:wt};function Dw(e){let[t,n]=(0,G.useState)(0);return(0,G.useEffect)(()=>{if(!(!e||typeof e.subscribe!="function"))return e.subscribe(()=>n(o=>o+1))},[e]),t}function mf({locale:e}){let t=Dw(e),n=(0,G.useCallback)(w=>{try{let O=e.bind(Yo)(w);if(typeof O=="string")return O}catch{}return w in Ha?Ha[w]:w},[e,t]),[o,r]=(0,G.useState)(""),[i,s]=(0,G.useState)([]),[a,l]=(0,G.useState)("default"),[c,d,f]=Gd([]),[u,p,m]=Zd([]),[h,y]=(0,G.useState)(null),[b,k]=(0,G.useState)(!1),[g,v]=(0,G.useState)(null),[_,N]=(0,G.useState)(!1),[A,E]=(0,G.useState)(null),[I,K]=(0,G.useState)(null),[R,z]=(0,G.useState)([]),[B,S]=(0,G.useState)(null),[M,C]=(0,G.useState)(null),[T,L]=(0,G.useState)(null),[P,V]=(0,G.useState)(null),[F,W]=(0,G.useState)([]),[te,Z]=(0,G.useState)(!1),[re,le]=(0,G.useState)(!1),[oe,H]=(0,G.useState)(null),[J,ae]=(0,G.useState)(null),[se,U]=(0,G.useState)(""),{fitView:ne,screenToFlowPosition:ce}=qo(),de=(0,G.useRef)(null),fe=(0,G.useRef)({past:[],future:[],current:null}),ge=(0,G.useRef)(null),[,Pe]=(0,G.useState)(0),Se=(0,G.useCallback)(w=>{let O=w.app?.name||"\u65B0\u5DE5\u4F5C\u6D41";r(O);let q=(w.workflow?.graph?.nodes??[]).map(Y=>({id:Y.id,type:Y.type,position:Y.position,data:{...Y.data}})),X=(w.workflow?.graph?.edges??[]).map(Y=>({id:Y.id,source:Y.source,target:Y.target,sourceHandle:Y.sourceHandle??"out",targetHandle:Y.targetHandle??"in",..._i(Y.sourceHandle)?{style:_i(Y.sourceHandle)}:{}}));d(q),p(X),ge.current!==null&&(window.clearTimeout(ge.current),ge.current=null),fe.current={past:[],future:[],current:Ei(O,q,X)},Pe(Y=>Y+1),y(null),L(null),V(null),Z(!1),H(null),ae(null),C(null),window.setTimeout(()=>{try{ne({padding:.25,duration:200})}catch{}},80)},[ne,p,d]);(0,G.useEffect)(()=>{let w=!0;return v("load"),U(n("status.loading")),at("bootstrap",{},6e4).then(O=>{if(!w)return;Se(O.workflow);let q=O.apps??[{id:O.activeId??O.appId??"default",name:O.workflow.app?.name||"\u65B0\u5DE5\u4F5C\u6D41",createdAt:null,updatedAt:O.savedAt}];s(q),l(O.activeId??O.appId??q[0]?.id??"default"),E(O.savedAt),K(O.model),z(O.models??[]),S(O.warning??null),N(!1),k(!0),U("")}).catch(O=>{w&&(Se(cf()),s([{id:"default",name:n("toolbar.untitled"),createdAt:null,updatedAt:null}]),l("default"),z([]),k(!0),C(O instanceof Error?O.message:String(O)),U(""))}).finally(()=>{w&&v(null)}),()=>{w=!1}},[]);let be=(0,G.useCallback)(()=>N(!0),[]),je=(0,G.useCallback)(w=>{f(w),w.some(O=>O?.type==="position"||O?.type==="add"||O?.type==="remove"||O?.type==="replace")&&be()},[be,f]),Gt=(0,G.useCallback)(w=>{m(w),w.some(O=>O?.type==="add"||O?.type==="remove"||O?.type==="replace")&&be()},[be,m]),xt=(0,G.useCallback)(w=>{let O=_i(w.sourceHandle);p(q=>Pa({...w,id:`edge_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,sourceHandle:w.sourceHandle??"out",targetHandle:w.targetHandle??"in",...O?{style:O}:{}},q)),be()},[be,p]),vt=(0,G.useCallback)(w=>{w.preventDefault();let O=w.dataTransfer.getData(uf);if(!sf.includes(O))return;let q=ce({x:w.clientX,y:w.clientY}),X=Tw(O,{x:q.x-100,y:q.y-36},{start:n("palette.start"),llm:n("palette.llm"),end:n("palette.end"),template:n("palette.template"),ifElse:n("palette.ifElse"),assigner:n("palette.assigner"),code:n("palette.code"),http:n("palette.http"),agent:n("palette.agent"),input:n("run.defaultInput")});d(Y=>[...Y,X]),y(X.id),be()},[be,ce,d,n]),Be=(0,G.useCallback)(w=>{w.preventDefault(),w.dataTransfer.dropEffect="move"},[]),Ae=(0,G.useMemo)(()=>h===null?null:c.find(w=>w.id===h)??null,[c,h]),j=Ae?Ae.data:null,St=(0,G.useCallback)(async w=>{try{await navigator.clipboard.writeText(w),U(`${n("inspector.copied")}${w}`)}catch{C(n("inspector.copyFailed"))}},[n]),Zt=(0,G.useMemo)(()=>{if(!j)return[];if(!["llm","template-transform","if-else","variable-assigner","http","agent"].includes(j.kind))return[];let O=[{ref:"{{input}}",label:n("inspector.varInput")}];for(let q of c){if(q.id===h)continue;let X=q.data;if(X.kind==="end")continue;let Y=X.title||String(q.id);if(O.push({ref:`{{#nodes.${q.id}.text#}}`,label:`${Y} \xB7 text`}),X.kind==="start"&&O.push({ref:`{{#nodes.${q.id}.input#}}`,label:`${Y} \xB7 input`}),X.kind==="if-else"&&O.push({ref:`{{#nodes.${q.id}.result#}}`,label:`${Y} \xB7 result`}),X.kind==="http"&&O.push({ref:`{{#nodes.${q.id}.status#}}`,label:`${Y} \xB7 status`}),X.kind==="variable-assigner")for(let ie of X.assignments??[])O.push({ref:`{{#vars.${ie.name}#}}`,label:`${n("inspector.varPrefix")} ${ie.name}`})}return O},[c,j,h,n]),gn=P?[...P.nodes].reverse().find(w=>w.status==="running")??null:null,Wo=P?P.nodes.map(w=>P.tokens[w.nodeId]??"").join(""):"",xe=(0,G.useCallback)(w=>{h!==null&&(d(O=>O.map(q=>q.id===h?{...q,data:{...q.data,...w}}:q)),be())},[be,h,d]),Jt=(0,G.useCallback)(w=>{h!==null&&(d(O=>O.map(q=>{if(q.id!==h)return q;let X=q.data;return{...q,data:{...q.data,conditions:w([...X.conditions??[]])}}})),be())},[be,h,d]),yn=(0,G.useCallback)(w=>{h!==null&&(d(O=>O.map(q=>{if(q.id!==h)return q;let X=q.data;return{...q,data:{...q.data,assignments:w([...X.assignments??[]])}}})),be())},[be,h,d]),bn=(0,G.useCallback)(w=>{h!==null&&(d(O=>O.map(q=>{if(q.id!==h)return q;let X=q.data;return{...q,data:{...q.data,headers:w([...X.headers??[]])}}})),be())},[be,h,d]),Ci=(0,G.useCallback)(()=>{h!==null&&(d(w=>w.filter(O=>O.id!==h)),p(w=>w.filter(O=>O.source!==h&&O.target!==h)),y(null),be())},[be,h,p,d]),Pt=(0,G.useCallback)(()=>({version:"0.2.0",kind:"app",app:{mode:"workflow",name:o.trim()||"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:c.map(w=>({id:String(w.id),type:w.data.kind,position:{x:w.position?.x??0,y:w.position?.y??0},data:{...w.data}})),edges:u.map(w=>({id:String(w.id),source:String(w.source),target:String(w.target),sourceHandle:typeof w.sourceHandle=="string"?w.sourceHandle:null,targetHandle:typeof w.targetHandle=="string"?w.targetHandle:null}))}}}),[u,o,c]),Ee=(0,G.useCallback)(w=>w instanceof Ie?w.code?`${w.message}\uFF08${w.code}\uFF09`:w.message:w instanceof Error?w.message:String(w),[]),Ai=(0,G.useCallback)(async()=>{if(g===null){v("save"),C(null);try{let w=await at("save",{workflow:Pt(),id:a},6e4);E(w.savedAt),s(w.apps),l(w.id),N(!1),U(n("status.saved"))}catch(w){C(Ee(w))}finally{v(null)}}},[g,a,Ee,n,Pt]),Mi=(0,G.useCallback)(async()=>{if(g===null&&!(_&&!window.confirm(n("run.confirmReload")))){v("load"),C(null),U(n("status.loading"));try{let w=await at("bootstrap",{},6e4);Se(w.workflow),w.apps&&s(w.apps),(w.activeId??w.appId)&&l(w.activeId??w.appId??"default"),E(w.savedAt),K(w.model),z(w.models??[]),S(w.warning??null),N(!1),U("")}catch(w){C(Ee(w)),U("")}finally{v(null)}}},[Se,g,_,Ee,n]),eo=(0,G.useCallback)(async()=>{try{let w=await at("run-history",{id:a,limit:20},3e4);W(w.runs??[])}catch{}},[a]);(0,G.useEffect)(()=>{if(!b)return;let w=!0;return at("run-history",{id:a,limit:20},3e4).then(O=>{w&&W(O.runs??[])}).catch(()=>{w&&W([])}),()=>{w=!1}},[a,b]);let wn=(0,G.useCallback)(async w=>{if(g===null){v("run"),C(null),L(null),V(null),Z(!1),H(null),ae(w??null),U(w?`${n("status.runningTo")}\u300C${w.title}\u300D`:n("status.running"));try{let O=Pt(),q=O.workflow.graph.nodes.find(Y=>Y.type==="start"),X={result:null};if(await Aw("run-stream",{workflow:O,id:a,input:q?.data.input??"",...w?{stopAtNodeId:w.nodeId}:{}},Y=>{Y.type==="run-start"?V({startedAt:Y.at,nodes:[],tokens:{}}):Y.type==="node-start"?V(ie=>{let Le=ie??{startedAt:Date.now(),nodes:[],tokens:{}};return{...Le,nodes:[...Le.nodes,{nodeId:Y.nodeId,nodeType:Y.nodeType,title:Y.title,index:Y.index,status:"running"}]}}):Y.type==="node-token"?V(ie=>ie&&{...ie,tokens:{...ie.tokens,[Y.nodeId]:(ie.tokens[Y.nodeId]??"")+Y.delta}}):Y.type==="node-end"?V(ie=>ie&&{...ie,nodes:ie.nodes.map(Le=>Le.nodeId===Y.nodeId?{...Le,status:"done"}:Le)}):Y.type==="run-end"&&(X.result=Y.result,L(Y.result))},6e5),!X.result)throw new Ie("\u8FD0\u884C\u6D41\u610F\u5916\u7ED3\u675F\uFF08\u672A\u6536\u5230 run-end\uFF09","STREAM_INCOMPLETE");U(w?`${n("status.ranTo")}\u300C${w.title}\u300D`:n("status.done")),V(null)}catch(O){C(Ee(O)),U(""),V(null)}finally{v(null),w||eo()}}},[g,a,Ee,eo,n,Pt]),Ii=(0,G.useCallback)(()=>{wn()},[wn]),Ti=(0,G.useCallback)(()=>{!Ae||!j||g!==null||wn({nodeId:Ae.id,title:j.title||Ae.id})},[g,wn,j,Ae]),Oi=(0,G.useCallback)(w=>{if(Z(!1),V(null),ae(null),H(w.id),U(`${n("run.historyView")} \xB7 ${df(w.startedAt)}`),w.status==="success"&&w.result)L(w.result),C(null);else{L(null);let O=w.error?.message??n("run.historyFailed");C(w.error?.code?`${O}\uFF08${w.error.code}\uFF09`:O)}},[n]),Di=(0,G.useCallback)(async()=>{if(!re&&window.confirm(n("run.clearHistoryConfirm"))){le(!0);try{let w=await at("run-history",{id:a,limit:20,clear:!0},3e4);W(w.runs??[]),Z(!1),H(null)}catch(w){C(Ee(w))}finally{le(!1)}}},[a,Ee,re,n]),Pi=(0,G.useCallback)(async w=>{let O=w.target.value;if(!(O===a||g!==null)&&!(_&&!window.confirm(n("toolbar.switchConfirm")))){v("load"),C(null),U(n("status.loading"));try{let q=await at("bootstrap",{id:O},6e4);Se(q.workflow),s(q.apps??i),l(q.activeId??O),E(q.savedAt),K(q.model),z(q.models??[]),S(q.warning??null),N(!1),U("")}catch(q){C(Ee(q)),U("")}finally{v(null)}}},[i,Se,g,a,_,Ee,n]),$i=(0,G.useCallback)(async()=>{if(g===null&&!(_&&!window.confirm(n("toolbar.switchConfirm")))){v("load"),C(null);try{let w=await at("create",{name:n("toolbar.untitled")},6e4);Se(w.workflow),s(w.apps),l(w.id),E(w.savedAt),S(null),N(!1),U("")}catch(w){C(Ee(w))}finally{v(null)}}},[Se,g,_,Ee,n]),Li=(0,G.useCallback)(async()=>{if(g===null&&window.confirm(n("toolbar.deleteConfirm"))){v("load"),C(null);try{let w=await at("delete",{id:a},6e4);Se(w.workflow),s(w.apps),l(w.activeId),E(w.savedAt),S(w.warning??null),N(!1),U("")}catch(w){C(Ee(w))}finally{v(null)}}},[Se,g,a,Ee,n]),Ri=(0,G.useCallback)(async w=>{let O=w.target.files?.[0];if(w.target.value="",!(!O||g!==null)&&!(_&&!window.confirm(n("toolbar.importConfirm")))){v("load"),C(null);try{let q=await O.text(),X;try{X=bs(q)}catch(ie){throw new Error(`DSL \u6587\u4EF6\u4E0D\u662F\u5408\u6CD5 YAML/JSON\uFF1A${ie instanceof Error?ie.message:String(ie)}`)}let Y=await at("import-dsl",{dsl:X},6e4);Se(Y.workflow),s(ie=>ie.map(Le=>Le.id===a?{...Le,name:Y.workflow.app.name}:Le)),S(Y.warnings&&Y.warnings.length>0?Y.warnings.join("\uFF1B"):null),N(!0),U(n("toolbar.imported"))}catch(q){C(Ee(q)),U("")}finally{v(null)}}},[Se,g,a,_,Ee,n]),Hi=(0,G.useCallback)(async()=>{if(g===null){v("save"),C(null);try{let w=await at("export-dsl",{workflow:Pt(),saveToFile:!0},6e4);S(w.warnings&&w.warnings.length>0?w.warnings.join("\uFF1B"):null),U(w.path?`${n("toolbar.exported")} \u2192 ${w.path}`:n("toolbar.exported"))}catch(w){C(Ee(w)),U("")}finally{v(null)}}},[g,Ee,n,Pt]);(0,G.useEffect)(()=>{if(!b)return;let w=Ei(o,c,u),O=fe.current;if(!(O.current&&Qn(w)===Qn(O.current)))return ge.current!==null&&window.clearTimeout(ge.current),ge.current=window.setTimeout(()=>{ge.current=null;let q=Ei(o,c,u),X=fe.current;if(!X.current){X.current=q,Pe(Y=>Y+1);return}Qn(q)!==Qn(X.current)&&(X.past=[...X.past.slice(-49),X.current],X.future=[],X.current=q,Pe(Y=>Y+1))},350),()=>{ge.current!==null&&(window.clearTimeout(ge.current),ge.current=null)}},[o,c,u,b]);let xn=(0,G.useCallback)(()=>{ge.current!==null&&(window.clearTimeout(ge.current),ge.current=null);let w=Ei(o,c,u),O=fe.current;if(!O.current){O.current=w;return}Qn(w)!==Qn(O.current)&&(O.past=[...O.past.slice(-49),O.current],O.future=[],O.current=w)},[o,c,u]),vn=(0,G.useCallback)(w=>{r(w.name),d(w.nodes.map(O=>({id:O.id,type:O.type,position:{x:O.position.x,y:O.position.y},data:JSON.parse(JSON.stringify(O.data??{}))}))),p(w.edges.map(O=>{let q=_i(O.sourceHandle);return{...O,...q?{style:q}:{}}})),y(null),N(!0),C(null)},[p,d]),to=(0,G.useCallback)(()=>{if(g!==null)return;xn();let w=fe.current;if(w.past.length===0)return;let O=w.past[w.past.length-1];w.past=w.past.slice(0,-1),w.current&&(w.future=[w.current,...w.future].slice(0,50)),w.current=O,vn(O),Pe(q=>q+1)},[vn,g,xn]),no=(0,G.useCallback)(()=>{if(g!==null)return;xn();let w=fe.current;if(w.future.length===0)return;let O=w.future[0];w.future=w.future.slice(1),w.current&&(w.past=[...w.past.slice(-49),w.current]),w.current=O,vn(O),Pe(q=>q+1)},[vn,g,xn]);(0,G.useEffect)(()=>{let w=O=>{if(!b||g!==null)return;let q=O.target,X=q?.tagName?.toLowerCase();if(X==="input"||X==="textarea"||X==="select"||q?.isContentEditable===!0||!(O.ctrlKey||O.metaKey))return;let Y=O.key.toLowerCase();Y==="z"&&!O.shiftKey?(O.preventDefault(),to()):(Y==="z"&&O.shiftKey||Y==="y")&&(O.preventDefault(),no())};return window.addEventListener("keydown",w),()=>window.removeEventListener("keydown",w)},[g,b,no,to]);let Uo=A?`${n("toolbar.saved")} ${(()=>{try{return new Date(A).toLocaleTimeString()}catch{return""}})()}`:"",zi=[{key:"basic",title:n("palette.section.basic"),items:[{kind:"start",label:n("palette.start"),desc:n("palette.startDesc"),glyph:"\u25B6"},{kind:"end",label:n("palette.end"),desc:n("palette.endDesc"),glyph:"\u25A0"}]},{key:"model",title:n("palette.section.model"),items:[{kind:"llm",label:n("palette.llm"),desc:n("palette.llmDesc"),glyph:"AI"},{kind:"agent",label:n("palette.agent"),desc:n("palette.agentDesc"),glyph:"AG"}]},{key:"logic",title:n("palette.section.logic"),items:[{kind:"template-transform",label:n("palette.template"),desc:n("palette.templateDesc"),glyph:"{ }"},{kind:"if-else",label:n("palette.ifElse"),desc:n("palette.ifElseDesc"),glyph:"IF"},{kind:"variable-assigner",label:n("palette.assigner"),desc:n("palette.assignerDesc"),glyph:"VAR"}]},{key:"code",title:n("palette.section.code"),items:[{kind:"code",label:n("palette.code"),desc:n("palette.codeDesc"),glyph:"</>"},{kind:"http",label:n("palette.http"),desc:n("palette.httpDesc"),glyph:"HTTP"}]}];return(0,x.jsxs)("div",{className:"dify-studio",children:[(0,x.jsxs)("header",{className:"dify-toolbar",children:[(0,x.jsxs)("div",{className:"dify-brand",children:[(0,x.jsx)("span",{className:"dify-brand-mark","aria-hidden":"true",children:"D"}),(0,x.jsx)("span",{children:n("brand")}),(0,x.jsx)("span",{className:"dify-brand-sub",children:n("brandSub")})]}),(0,x.jsxs)("select",{className:"dify-app-select",value:a,onChange:Pi,disabled:g!==null||i.length===0,"aria-label":n("toolbar.apps"),title:n("toolbar.apps"),children:[i.length===0&&(0,x.jsx)("option",{value:a,children:n("toolbar.loading")}),i.map(w=>(0,x.jsx)("option",{value:w.id,children:w.name},w.id))]}),(0,x.jsx)("input",{className:"dify-name",value:o,onChange:w=>{r(w.target.value),be()},placeholder:n("toolbar.untitled"),"aria-label":n("toolbar.untitled"),spellCheck:!1}),(0,x.jsx)("span",{className:"dify-toolbar-spacer"}),(0,x.jsx)("span",{className:"dify-status",title:Uo||void 0,children:g==="load"?n("toolbar.loading"):_?n("toolbar.dirty"):Uo||n("toolbar.default")}),(0,x.jsx)("input",{ref:de,type:"file",accept:".yml,.yaml,.json",style:{display:"none"},onChange:Ri}),(0,x.jsxs)("div",{className:"dify-history",children:[(0,x.jsx)("button",{className:"dify-btn is-icon",type:"button",onClick:to,disabled:g!==null||!b||fe.current.past.length===0,title:`${n("toolbar.undo")} (Ctrl+Z)`,"aria-label":n("toolbar.undo"),children:(0,x.jsx)("span",{"aria-hidden":"true",children:"\u21B6"})}),(0,x.jsx)("button",{className:"dify-btn is-icon",type:"button",onClick:no,disabled:g!==null||!b||fe.current.future.length===0,title:`${n("toolbar.redo")} (Ctrl+Shift+Z / Ctrl+Y)`,"aria-label":n("toolbar.redo"),children:(0,x.jsx)("span",{"aria-hidden":"true",children:"\u21B7"})})]}),(0,x.jsxs)("div",{className:"dify-toolbar-actions",children:[(0,x.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>de.current?.click(),disabled:g!==null||!b,children:n("toolbar.import")}),(0,x.jsx)("button",{className:"dify-btn",type:"button",onClick:Hi,disabled:g!==null||!b,children:n("toolbar.export")}),(0,x.jsx)("button",{className:"dify-btn",type:"button",onClick:$i,disabled:g!==null||!b,children:n("toolbar.new")}),(0,x.jsx)("button",{className:"dify-btn is-danger",type:"button",onClick:Li,disabled:g!==null||!b,children:n("toolbar.delete")}),(0,x.jsx)("button",{className:"dify-btn",type:"button",onClick:Mi,disabled:g!==null,children:n("toolbar.reload")}),(0,x.jsx)("button",{className:"dify-btn",type:"button",onClick:Ai,disabled:g!==null||!b,children:n("toolbar.save")}),(0,x.jsx)("button",{className:"dify-btn is-primary",type:"button",onClick:Ii,disabled:g!==null||!b,children:n(g==="run"?"toolbar.runRunning":"toolbar.run")})]})]}),B&&(0,x.jsx)("div",{className:"dify-banner is-warning",role:"status",children:B}),(0,x.jsxs)("div",{className:"dify-main",children:[(0,x.jsxs)("aside",{className:"dify-palette","aria-label":n("palette.title"),children:[(0,x.jsx)("div",{className:"dify-section-title",children:n("palette.title")}),zi.map(w=>(0,x.jsxs)(G.default.Fragment,{children:[(0,x.jsx)("div",{className:"dify-section-title dify-palette-section-title",children:w.title}),w.items.map(O=>(0,x.jsxs)("div",{className:`dify-palette-item dify-palette-${O.kind}`,draggable:!0,onDragStart:q=>{q.dataTransfer.setData(uf,O.kind),q.dataTransfer.effectAllowed="move"},title:O.desc,children:[(0,x.jsx)("span",{className:"dify-palette-glyph","aria-hidden":"true",children:O.glyph}),(0,x.jsxs)("span",{className:"dify-palette-text",children:[(0,x.jsx)("strong",{children:O.label}),(0,x.jsx)("small",{children:O.desc})]})]},O.kind))]},w.key)),(0,x.jsx)("p",{className:"dify-palette-hint",children:n("palette.hint")})]}),(0,x.jsx)("div",{className:"dify-canvas",onDragOver:Be,onDrop:vt,"data-testid":"dify-studio-canvas",children:(0,x.jsxs)(Xd,{nodes:c,edges:u,nodeTypes:hf,onNodesChange:je,onEdgesChange:Gt,onConnect:xt,onNodeClick:(w,O)=>y(O.id),onPaneClick:()=>y(null),onNodesDelete:w=>{h&&w.some(O=>O.id===h)&&y(null)},fitView:!0,fitViewOptions:{padding:.25},minZoom:.2,maxZoom:1.8,deleteKeyCode:["Backspace","Delete"],defaultEdgeOptions:{type:"default"},colorMode:"system",children:[(0,x.jsx)(Qd,{color:"var(--dsw-alias-border-l2)",gap:18,size:1}),(0,x.jsx)(tf,{showInteractive:!1})]})}),(0,x.jsxs)("aside",{className:"dify-inspector","aria-label":n("inspector.title"),children:[(0,x.jsx)("div",{className:"dify-section-title",children:n("inspector.title")}),Ae&&j?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)("div",{className:"dify-inspector-head",children:[(0,x.jsx)("span",{className:`dify-kind-pill dify-kind-${j.kind}`,children:j.kind.toUpperCase()}),(0,x.jsxs)("span",{className:"dify-inspector-head-actions",children:[(0,x.jsxs)("button",{className:"dify-btn dify-btn-run-to",type:"button",onClick:Ti,disabled:g!==null||!b,title:n("inspector.runToHint"),children:["\u25B6 ",n("inspector.runTo")]}),(0,x.jsx)("button",{className:"dify-link-danger",type:"button",onClick:Ci,children:n("inspector.delete")})]})]}),(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.titleField")}),(0,x.jsx)("input",{value:j.title,onChange:w=>xe({title:w.target.value}),maxLength:200})]}),(0,x.jsxs)("div",{className:"dify-node-id",children:[n("inspector.nodeId"),": ",(0,x.jsx)("code",{children:Ae.id})]}),j.kind==="start"&&(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.input")}),(0,x.jsx)("textarea",{value:j.input??"",onChange:w=>xe({input:w.target.value}),rows:5,placeholder:n("run.defaultInput")})]}),j.kind==="llm"&&(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.systemPrompt")}),(0,x.jsx)("textarea",{value:j.systemPrompt??"",onChange:w=>xe({systemPrompt:w.target.value}),rows:4,placeholder:"You are a helpful assistant."})]}),(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.prompt")}),(0,x.jsx)("textarea",{value:j.prompt??"",onChange:w=>xe({prompt:w.target.value}),rows:7,placeholder:"{{input}}"}),(0,x.jsx)("small",{children:n("inspector.promptHint")})]}),(()=>{let w=j.provider&&j.model?`${j.provider}\0${j.model}`:"",O=new Map;for(let X of R){let Y=O.get(X.provider)??[];Y.push(X),O.set(X.provider,Y)}let q=R.some(X=>X.provider===j.provider&&X.model===j.model);return(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.model")}),(0,x.jsxs)("select",{value:w,onChange:X=>{let Y=X.target.value;if(Y===""){xe({provider:void 0,model:void 0});return}let[ie,...Le]=Y.split("\0");xe({provider:ie,model:Le.join("\0")})},children:[(0,x.jsx)("option",{value:"",children:n("inspector.modelDefaultOption")}),j.provider&&j.model&&!q&&(0,x.jsxs)("option",{value:w,children:[j.provider," / ",j.model]}),Array.from(O.entries()).map(([X,Y])=>(0,x.jsx)("optgroup",{label:X,children:Y.map(ie=>(0,x.jsx)("option",{value:`${ie.provider}\0${ie.model}`,children:ie.name&&ie.name!==ie.model?`${ie.name} (${ie.model})`:ie.model},`${ie.provider}\0${ie.model}`))},X))]}),(0,x.jsx)("small",{children:n("inspector.modelOverrideHint")})]})})(),(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.temperature")}),(0,x.jsx)("input",{type:"number",min:0,max:2,step:.1,value:j.temperature??"",onChange:w=>xe({temperature:w.target.value===""?void 0:Number(w.target.value)}),placeholder:"\u2014"})]}),(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.reasoningEffort")}),(0,x.jsx)("input",{value:j.reasoningEffort??"",onChange:w=>xe({reasoningEffort:w.target.value===""?void 0:w.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,x.jsxs)("div",{className:"dify-model-note",children:[(0,x.jsx)("span",{children:n("inspector.model")}),(0,x.jsx)("strong",{children:j.provider&&j.model?`${j.provider} / ${j.model}`:I?`${I.provider} / ${I.model}${I.reasoningEffort?` \xB7 ${I.reasoningEffort}`:""}`:n("inspector.modelNone")}),!j.provider&&I&&(0,x.jsx)("small",{children:n("inspector.modelDefault")})]}),(0,x.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.varHint")})]}),j.kind==="template-transform"&&(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.template")}),(0,x.jsx)("textarea",{value:j.template??"",onChange:w=>xe({template:w.target.value}),rows:8,placeholder:"{{input}}"}),(0,x.jsx)("small",{children:n("inspector.templateHint")})]}),j.kind==="if-else"&&(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.ifElseHint")}),(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.logic")}),(0,x.jsxs)("select",{value:j.logic??"and",onChange:w=>xe({logic:w.target.value==="or"?"or":"and"}),children:[(0,x.jsx)("option",{value:"and",children:n("inspector.logicAnd")}),(0,x.jsx)("option",{value:"or",children:n("inspector.logicOr")})]})]}),(j.conditions??[]).map((w,O)=>(0,x.jsxs)("div",{className:"dify-condition",children:[(0,x.jsxs)("div",{className:"dify-condition-head",children:[(0,x.jsxs)("span",{children:[n("inspector.condition")," ",O+1]}),(0,x.jsx)("button",{className:"dify-link-danger",type:"button",onClick:()=>Jt(q=>q.filter((X,Y)=>Y!==O)),children:n("inspector.remove")})]}),(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.conditionLeft")}),(0,x.jsx)("input",{value:w.left,onChange:q=>Jt(X=>X.map((Y,ie)=>ie===O?{...Y,left:q.target.value}:Y)),placeholder:"{{input}}"})]}),(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.conditionOperator")}),(0,x.jsx)("select",{value:w.operator,onChange:q=>Jt(X=>X.map((Y,ie)=>ie===O?{...Y,operator:q.target.value}:Y)),children:af.map(q=>(0,x.jsx)("option",{value:q,children:n(`operator.${q}`)},q))})]}),w.operator!=="isEmpty"&&w.operator!=="isNotEmpty"&&(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.conditionRight")}),(0,x.jsx)("input",{value:w.right,onChange:q=>Jt(X=>X.map((Y,ie)=>ie===O?{...Y,right:q.target.value}:Y)),placeholder:"value"})]})]},O)),(0,x.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>Jt(w=>[...w,{left:"{{input}}",operator:"contains",right:""}]),children:n("inspector.addCondition")}),(0,x.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.varHint")})]}),j.kind==="variable-assigner"&&(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.assignerHint")}),(j.assignments??[]).map((w,O)=>(0,x.jsxs)("div",{className:"dify-condition",children:[(0,x.jsxs)("div",{className:"dify-condition-head",children:[(0,x.jsxs)("span",{children:[n("inspector.assignments")," ",O+1]}),(0,x.jsx)("button",{className:"dify-link-danger",type:"button",onClick:()=>yn(q=>q.filter((X,Y)=>Y!==O)),children:n("inspector.remove")})]}),(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.assignmentName")}),(0,x.jsx)("input",{value:w.name,onChange:q=>yn(X=>X.map((Y,ie)=>ie===O?{...Y,name:q.target.value}:Y)),spellCheck:!1})]}),(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.assignmentValue")}),(0,x.jsx)("input",{value:w.value,onChange:q=>yn(X=>X.map((Y,ie)=>ie===O?{...Y,value:q.target.value}:Y)),placeholder:"{{input}}"})]})]},O)),(0,x.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>yn(w=>[...w,{name:`var${w.length+1}`,value:"{{input}}"}]),children:n("inspector.addAssignment")}),(0,x.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.varHint")})]}),j.kind==="agent"&&(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.agentTask")}),(0,x.jsx)("textarea",{value:j.prompt??"",onChange:w=>xe({prompt:w.target.value}),rows:6,placeholder:"{{input}}"}),(0,x.jsx)("small",{children:n("inspector.agentTaskHint")})]}),(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.systemPrompt")}),(0,x.jsx)("textarea",{value:j.systemPrompt??"",onChange:w=>xe({systemPrompt:w.target.value}),rows:4,placeholder:"You are a helpful coding agent."})]}),(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.agentPreset")}),(0,x.jsx)("input",{value:j.presetId??"",onChange:w=>xe({presetId:w.target.value}),placeholder:"standard",spellCheck:!1}),(0,x.jsx)("small",{children:n("inspector.agentPresetHint")})]}),(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.agentCwd")}),(0,x.jsx)("input",{value:j.cwd??"",onChange:w=>xe({cwd:w.target.value}),placeholder:"F:\\\\path\\\\to\\\\repo",spellCheck:!1}),(0,x.jsx)("small",{children:n("inspector.agentCwdHint")})]}),(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.agentTimeout")}),(0,x.jsx)("input",{type:"number",min:1e3,max:6e5,step:1e3,value:j.timeoutMs??18e4,onChange:w=>xe({timeoutMs:Number(w.target.value)||void 0})})]}),(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.agentMaxSteps")}),(0,x.jsx)("input",{type:"number",min:1,max:1e3,step:1,value:j.maxSteps??"",onChange:w=>xe({maxSteps:w.target.value===""?void 0:Number(w.target.value)}),placeholder:"\u2014"})]}),(0,x.jsxs)("div",{className:"dify-model-note",children:[(0,x.jsx)("span",{children:n("inspector.model")}),(0,x.jsx)("strong",{children:j.provider&&j.model?`${j.provider} / ${j.model}`:I?`${I.provider} / ${I.model}${I.reasoningEffort?` \xB7 ${I.reasoningEffort}`:""}`:n("inspector.modelNone")}),(0,x.jsx)("small",{children:n("inspector.agentModelNote")})]}),(0,x.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.agentHint")}),(0,x.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.varHint")})]}),j.kind==="code"&&(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.language")}),(0,x.jsxs)("select",{value:j.language??"python",onChange:w=>xe({language:w.target.value==="javascript"?"javascript":"python"}),children:[(0,x.jsx)("option",{value:"python",children:"Python"}),(0,x.jsx)("option",{value:"javascript",children:"JavaScript"})]})]}),(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.code")}),(0,x.jsx)("textarea",{className:"dify-code-input",value:j.code??"",onChange:w=>xe({code:w.target.value}),rows:14,spellCheck:!1,placeholder:`def main(inputs):
    return {"text": inputs.get("input", "")}`})]}),(0,x.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.codeHint")})]}),j.kind==="http"&&(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.method")}),(0,x.jsx)("select",{value:j.method??"GET",onChange:w=>xe({method:w.target.value}),children:lf.map(w=>(0,x.jsx)("option",{value:w,children:w},w))})]}),(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.url")}),(0,x.jsx)("input",{value:j.url??"",onChange:w=>xe({url:w.target.value}),placeholder:"https://example.com/api",spellCheck:!1})]}),(j.headers??[]).map((w,O)=>(0,x.jsxs)("div",{className:"dify-condition",children:[(0,x.jsxs)("div",{className:"dify-condition-head",children:[(0,x.jsxs)("span",{children:[n("inspector.headers")," ",O+1]}),(0,x.jsx)("button",{className:"dify-link-danger",type:"button",onClick:()=>bn(q=>q.filter((X,Y)=>Y!==O)),children:n("inspector.remove")})]}),(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.headerName")}),(0,x.jsx)("input",{value:w.name,onChange:q=>bn(X=>X.map((Y,ie)=>ie===O?{...Y,name:q.target.value}:Y)),placeholder:"Authorization",spellCheck:!1})]}),(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.headerValue")}),(0,x.jsx)("input",{value:w.value,onChange:q=>bn(X=>X.map((Y,ie)=>ie===O?{...Y,value:q.target.value}:Y)),placeholder:"Bearer {{#vars.token#}}",spellCheck:!1})]})]},O)),(0,x.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>bn(w=>[...w,{name:"",value:""}]),children:n("inspector.addHeader")}),(j.method??"GET")!=="GET"&&(j.method??"GET")!=="HEAD"&&(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.body")}),(0,x.jsx)("textarea",{value:j.body??"",onChange:w=>xe({body:w.target.value}),rows:5,placeholder:'{"key": "{{input}}"}',spellCheck:!1})]}),(0,x.jsxs)("label",{className:"dify-field",children:[(0,x.jsx)("span",{children:n("inspector.timeout")}),(0,x.jsx)("input",{type:"number",min:1e3,max:12e4,step:1e3,value:j.timeoutMs??3e4,onChange:w=>xe({timeoutMs:Number(w.target.value)||void 0})})]}),(0,x.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.httpHint")})]}),Zt.length>0&&(0,x.jsxs)("details",{className:"dify-vars",children:[(0,x.jsxs)("summary",{children:[n("inspector.vars")," (",Zt.length,")"]}),(0,x.jsx)("div",{className:"dify-vars-list",children:Zt.map((w,O)=>(0,x.jsxs)("button",{className:"dify-var-item",type:"button",onClick:()=>St(w.ref),title:n("inspector.copyVar"),children:[(0,x.jsx)("code",{children:w.ref}),(0,x.jsx)("span",{children:w.label})]},`${w.ref}-${O}`))})]}),j.kind==="end"&&(0,x.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.endHint")})]}):(0,x.jsx)("p",{className:"dify-inspector-empty",children:n("inspector.empty")})]})]}),(0,x.jsxs)("footer",{className:"dify-run",children:[(0,x.jsxs)("div",{className:"dify-run-head",children:[(0,x.jsx)("span",{children:n(te?"run.historyTitle":"run.title")}),(0,x.jsxs)("span",{className:"dify-run-head-actions",children:[se&&!te&&(0,x.jsx)("span",{className:"dify-run-status",children:se}),F.length>0&&(0,x.jsx)("button",{className:"dify-btn is-ghost",type:"button",onClick:()=>{te||eo(),Z(w=>!w)},disabled:g!==null,children:te?n("run.backToResult"):`${n("run.history")} (${F.length})`}),te&&F.length>0&&(0,x.jsx)("button",{className:"dify-btn is-ghost",type:"button",onClick:()=>{Di()},disabled:re,children:n("run.clearHistory")}),!te&&T&&(0,x.jsx)("button",{className:"dify-btn is-ghost",type:"button",onClick:()=>{L(null),U(""),H(null),ae(null)},children:n("run.clear")})]})]}),(0,x.jsxs)("div",{className:"dify-run-scroll",children:[M&&!te&&(0,x.jsx)("div",{className:"dify-banner is-error",role:"alert",children:M}),te?F.length>0?(0,x.jsx)("div",{className:"dify-history-list",children:F.map(w=>(0,x.jsxs)("button",{type:"button",className:`dify-history-item${oe===w.id?" is-active":""}`,onClick:()=>Oi(w),title:ff(w),children:[(0,x.jsx)("span",{className:`dify-history-status is-${w.status}`,children:w.status==="success"?n("run.historySuccess"):n("run.historyFailed")}),(0,x.jsx)("span",{className:"dify-history-time",children:df(w.startedAt)}),(0,x.jsxs)("span",{className:"dify-history-ms",children:[w.ms," ms",w.source==="stream"?` \xB7 ${n("run.historyStream")}`:""]}),(0,x.jsx)("span",{className:"dify-history-preview",children:ff(w)||n("run.empty")})]},w.id))}):(0,x.jsx)("div",{className:"dify-run-empty",children:n("run.historyEmpty")}):T?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)("div",{className:"dify-run-output-label",children:J?`${n("run.previewOutput")} \xB7 ${J.title}`:n("run.output")}),J&&(0,x.jsx)("div",{className:"dify-preview-note",children:n("run.previewHint")}),(0,x.jsx)("div",{className:"dify-run-output",children:T.output||n("run.empty")}),(0,x.jsx)("div",{className:"dify-steps",children:T.steps.map((w,O)=>(0,x.jsxs)("details",{className:"dify-step",children:[(0,x.jsxs)("summary",{children:[(0,x.jsx)("span",{className:`dify-step-dot dify-step-${w.nodeType}`}),(0,x.jsx)("span",{children:w.title}),(0,x.jsxs)("span",{className:"dify-step-meta",children:[w.branch&&(0,x.jsx)("span",{className:`dify-branch-chip is-${w.branch}`,children:w.branch==="true"?n("run.branchTrue"):n("run.branchFalse")}),w.provider&&w.model?`${w.provider}/${w.model} \xB7 `:"",w.ms," ms"]})]}),(0,x.jsxs)("div",{className:"dify-step-body",children:[(0,x.jsxs)("div",{children:[(0,x.jsx)("span",{children:"input"}),(0,x.jsx)("pre",{children:w.input||"\u2014"})]}),(0,x.jsxs)("div",{children:[(0,x.jsx)("span",{children:"output"}),(0,x.jsx)("pre",{children:w.output||"\u2014"})]}),w.fields&&Object.keys(w.fields).length>0&&(0,x.jsxs)("div",{children:[(0,x.jsx)("span",{children:"fields"}),(0,x.jsx)("pre",{children:Object.entries(w.fields).map(([q,X])=>`${q}=${X}`).join(`
`)})]})]})]},`${w.nodeId}-${O}`))}),T.variables&&Object.keys(T.variables).length>0&&(0,x.jsxs)("div",{className:"dify-usage",children:[n("run.variables"),": ",Object.entries(T.variables).map(([w,O])=>`${w}=${O}`).join(" \xB7 ")]}),T.usage&&(0,x.jsxs)("div",{className:"dify-usage",children:["tokens: ",T.usage.inputTokens??0," in / ",T.usage.outputTokens??0," out"]})]}):P?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)("div",{className:"dify-run-output-label",children:[n("run.live"),gn&&(0,x.jsxs)("span",{className:"dify-run-live-node",children:[" \xB7 ",gn.title]})]}),(0,x.jsx)("div",{className:"dify-run-output dify-run-live","aria-live":"polite",children:Wo?(0,x.jsxs)(x.Fragment,{children:[Wo,(0,x.jsx)("span",{className:"dify-caret","aria-hidden":"true"})]}):(0,x.jsx)("span",{className:"dify-run-waiting",children:n("run.liveWaiting")})}),(0,x.jsx)("div",{className:"dify-live-nodes",children:P.nodes.map(w=>(0,x.jsxs)("div",{className:`dify-live-node is-${w.status}`,children:[(0,x.jsx)("span",{className:`dify-step-dot dify-step-${w.nodeType}`}),(0,x.jsx)("span",{children:w.title}),(0,x.jsx)("span",{className:"dify-live-state",children:w.status==="running"?n("run.nodeRunning"):n("run.nodeDone")})]},`${w.nodeId}-${w.index}`))})]}):(0,x.jsx)("div",{className:"dify-run-empty",children:M?"":se||n("run.hint")})]})]})]})}function gf(){return(0,x.jsxs)("svg",{viewBox:"0 0 20 20",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"1.4","aria-hidden":"true",children:[(0,x.jsx)("rect",{x:"2.2",y:"7.2",width:"5.6",height:"5.6",rx:"1.6"}),(0,x.jsx)("rect",{x:"12.2",y:"2.6",width:"5.6",height:"5.6",rx:"1.6"}),(0,x.jsx)("rect",{x:"12.2",y:"11.8",width:"5.6",height:"5.6",rx:"1.6"}),(0,x.jsx)("path",{d:"M7.8 10h1.6c1.1 0 1.6-.5 1.6-1.6V5.4h1.2M9.4 10h1.6c1.1 0 1.6.5 1.6 1.6v2.9h-0.4",strokeLinecap:"round",strokeLinejoin:"round"})]})}var Pw=["slots","locale"];function $w(e){let t=e.locale;e.effect(()=>t.register(Yo,{zh:Ha,en:Cw}),"dify-studio: locale dictionaries"),e.effect(()=>{let r=document.createElement("style");return r.dataset.plugin="dsh-dify-studio",r.textContent=`${of}
${rf}`,document.head.appendChild(r),()=>{r.remove()}},"dify-studio: styles");let n=t.bind(Yo),o=()=>(0,x.jsx)(La,{children:(0,x.jsx)(mf,{locale:t})});e.slots.inject("main",()=>e.slots.register({name:"main",key:Ra,locale:Yo},o)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:Ra,order:20,locale:Yo,label:()=>n("panel")},gf))}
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
