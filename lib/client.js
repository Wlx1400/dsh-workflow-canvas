var module = { exports: {} }; var exports = module.exports;Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
window.__ModuleLoader__.load({ id: "dsh-dify-studio", factory: (require) => {
"use strict";var Op=Object.create;var Ro=Object.defineProperty;var Pp=Object.getOwnPropertyDescriptor;var $p=Object.getOwnPropertyNames;var Lp=Object.getPrototypeOf,Rp=Object.prototype.hasOwnProperty;var Hp=(e,t,n)=>t in e?Ro(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var Vr=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),zp=(e,t)=>{for(var n in t)Ro(e,n,{get:t[n],enumerable:!0})},Vl=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of $p(t))!Rp.call(e,r)&&r!==n&&Ro(e,r,{get:()=>t[r],enumerable:!(o=Pp(t,r))||o.enumerable});return e};var Hs=(e,t,n)=>(n=e!=null?Op(Lp(e)):{},Vl(t||!e||!e.__esModule?Ro(n,"default",{value:e,enumerable:!0}):n,e)),Bp=e=>Vl(Ro({},"__esModule",{value:!0}),e);var zs=(e,t,n)=>Hp(e,typeof t!="symbol"?t+"":t,n);var Cu=Vr(Eu=>{"use strict";var yo=require("react");function Pb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var $b=typeof Object.is=="function"?Object.is:Pb,Lb=yo.useState,Rb=yo.useEffect,Hb=yo.useLayoutEffect,zb=yo.useDebugValue;function Bb(e,t){var n=t(),o=Lb({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return Hb(function(){r.value=n,r.getSnapshot=t,El(r)&&i({inst:r})},[e,n,t]),Rb(function(){return El(r)&&i({inst:r}),e(function(){El(r)&&i({inst:r})})},[e]),zb(n),n}function El(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!$b(e,n)}catch{return!0}}function Vb(e,t){return t()}var Kb=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?Vb:Bb;Eu.useSyncExternalStore=yo.useSyncExternalStore!==void 0?yo.useSyncExternalStore:Kb});var Au=Vr((fE,Mu)=>{"use strict";Mu.exports=Cu()});var Tu=Vr(Iu=>{"use strict";var ds=require("react"),Fb=Au();function qb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Yb=typeof Object.is=="function"?Object.is:qb,Wb=Fb.useSyncExternalStore,jb=ds.useRef,Ub=ds.useEffect,Xb=ds.useMemo,Gb=ds.useDebugValue;Iu.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=jb(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=Xb(function(){function l(m){if(!c){if(c=!0,u=m,m=o(m),r!==void 0&&s.hasValue){var b=s.value;if(r(b,m))return f=b}return f=m}if(b=f,Yb(u,m))return b;var g=o(m);return r!==void 0&&r(b,g)?(u=m,b):(u=m,f=g)}var c=!1,u,f,d=n===void 0?null:n;return[function(){return l(t())},d===null?void 0:function(){return l(d())}]},[t,n,o,r]);var a=Wb(e,i[0],i[1]);return Ub(function(){s.hasValue=!0,s.value=a},[a]),Gb(a),a}});var Ou=Vr((hE,Du)=>{"use strict";Du.exports=Tu()});var Ex={};zp(Ex,{PANEL_ID:()=>Pl,StudioIcon:()=>hp,StudioNodeView:()=>lt,StudioPage:()=>pp,apply:()=>_x,inject:()=>Nx,nodeTypes:()=>fp});module.exports=Bp(Ex);var R=Hs(require("react"),1);var Kr=Symbol.for("yaml.alias"),Fr=Symbol.for("yaml.document"),dt=Symbol.for("yaml.map"),Bs=Symbol.for("yaml.pair"),Qe=Symbol.for("yaml.scalar"),zt=Symbol.for("yaml.seq"),Fe=Symbol.for("yaml.node.type"),ut=e=>!!e&&typeof e=="object"&&e[Fe]===Kr,Ct=e=>!!e&&typeof e=="object"&&e[Fe]===Fr,ft=e=>!!e&&typeof e=="object"&&e[Fe]===dt,pe=e=>!!e&&typeof e=="object"&&e[Fe]===Bs,ce=e=>!!e&&typeof e=="object"&&e[Fe]===Qe,pt=e=>!!e&&typeof e=="object"&&e[Fe]===zt;function be(e){if(e&&typeof e=="object")switch(e[Fe]){case dt:case zt:return!0}return!1}function he(e){if(e&&typeof e=="object")switch(e[Fe]){case Kr:case dt:case Qe:case zt:return!0}return!1}var qr=e=>(ce(e)||be(e))&&!!e.anchor;var We=Symbol("break visit"),Kl=Symbol("skip children"),Mt=Symbol("remove node");function At(e,t){let n=Fl(t);Ct(e)?Vn(null,e.contents,n,Object.freeze([e]))===Mt&&(e.contents=null):Vn(null,e,n,Object.freeze([]))}At.BREAK=We;At.SKIP=Kl;At.REMOVE=Mt;function Vn(e,t,n,o){let r=ql(e,t,n,o);if(he(r)||pe(r))return Yl(e,o,r),Vn(e,r,n,o);if(typeof r!="symbol"){if(be(t)){o=Object.freeze(o.concat(t));for(let i=0;i<t.items.length;++i){let s=Vn(i,t.items[i],n,o);if(typeof s=="number")i=s-1;else{if(s===We)return We;s===Mt&&(t.items.splice(i,1),i-=1)}}}else if(pe(t)){o=Object.freeze(o.concat(t));let i=Vn("key",t.key,n,o);if(i===We)return We;i===Mt&&(t.key=null);let s=Vn("value",t.value,n,o);if(s===We)return We;s===Mt&&(t.value=null)}}return r}async function Yr(e,t){let n=Fl(t);Ct(e)?await Kn(null,e.contents,n,Object.freeze([e]))===Mt&&(e.contents=null):await Kn(null,e,n,Object.freeze([]))}Yr.BREAK=We;Yr.SKIP=Kl;Yr.REMOVE=Mt;async function Kn(e,t,n,o){let r=await ql(e,t,n,o);if(he(r)||pe(r))return Yl(e,o,r),Kn(e,r,n,o);if(typeof r!="symbol"){if(be(t)){o=Object.freeze(o.concat(t));for(let i=0;i<t.items.length;++i){let s=await Kn(i,t.items[i],n,o);if(typeof s=="number")i=s-1;else{if(s===We)return We;s===Mt&&(t.items.splice(i,1),i-=1)}}}else if(pe(t)){o=Object.freeze(o.concat(t));let i=await Kn("key",t.key,n,o);if(i===We)return We;i===Mt&&(t.key=null);let s=await Kn("value",t.value,n,o);if(s===We)return We;s===Mt&&(t.value=null)}}return r}function Fl(e){return typeof e=="object"&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function ql(e,t,n,o){if(typeof n=="function")return n(e,t,o);if(ft(t))return n.Map?.(e,t,o);if(pt(t))return n.Seq?.(e,t,o);if(pe(t))return n.Pair?.(e,t,o);if(ce(t))return n.Scalar?.(e,t,o);if(ut(t))return n.Alias?.(e,t,o)}function Yl(e,t,n){let o=t[t.length-1];if(be(o))o.items[e]=n;else if(pe(o))e==="key"?o.key=n:o.value=n;else if(Ct(o))o.contents=n;else{let r=ut(o)?"alias":"scalar";throw new Error(`Cannot replace node with ${r} parent`)}}var Vp={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},Kp=e=>e.replace(/[!,[\]{}]/g,t=>Vp[t]),It=class e{constructor(t,n){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,t),this.tags=Object.assign({},e.defaultTags,n)}clone(){let t=new e(this.yaml,this.tags);return t.docStart=this.docStart,t}atDocument(){let t=new e(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},e.defaultTags);break}return t}add(t,n){this.atNextDocument&&(this.yaml={explicit:e.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},e.defaultTags),this.atNextDocument=!1);let o=t.trim().split(/[ \t]+/),r=o.shift();switch(r){case"%TAG":{if(o.length!==2&&(n(0,"%TAG directive should contain exactly two parts"),o.length<2))return!1;let[i,s]=o;return this.tags[i]=s,!0}case"%YAML":{if(this.yaml.explicit=!0,o.length!==1)return n(0,"%YAML directive should contain exactly one part"),!1;let[i]=o;if(i==="1.1"||i==="1.2")return this.yaml.version=i,!0;{let s=/^\d+\.\d+$/.test(i);return n(6,`Unsupported YAML version ${i}`,s),!1}}default:return n(0,`Unknown directive ${r}`,!0),!1}}tagName(t,n){if(t==="!")return"!";if(t[0]!=="!")return n(`Not a valid tag: ${t}`),null;if(t[1]==="<"){let s=t.slice(2,-1);return s==="!"||s==="!!"?(n(`Verbatim tags aren't resolved, so ${t} is invalid.`),null):(t[t.length-1]!==">"&&n("Verbatim tags must end with a >"),s)}let[,o,r]=t.match(/^(.*!)([^!]*)$/s);r||n(`The ${t} tag has no suffix`);let i=this.tags[o];if(i)try{return i+decodeURIComponent(r)}catch(s){return n(String(s)),null}return o==="!"?t:(n(`Could not resolve tag: ${t}`),null)}tagString(t){for(let[n,o]of Object.entries(this.tags))if(t.startsWith(o))return n+Kp(t.substring(o.length));return t[0]==="!"?t:`!<${t}>`}toString(t){let n=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],o=Object.entries(this.tags),r;if(t&&o.length>0&&he(t.contents)){let i={};At(t.contents,(s,a)=>{he(a)&&a.tag&&(i[a.tag]=!0)}),r=Object.keys(i)}else r=[];for(let[i,s]of o)i==="!!"&&s==="tag:yaml.org,2002:"||(!t||r.some(a=>a.startsWith(s)))&&n.push(`%TAG ${i} ${s}`);return n.join(`
`)}};It.defaultYaml={explicit:!1,version:"1.2"};It.defaultTags={"!!":"tag:yaml.org,2002:"};function Wr(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let n=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw new Error(n)}return!0}function Vs(e){let t=new Set;return At(e,{Value(n,o){o.anchor&&t.add(o.anchor)}}),t}function Ks(e,t){for(let n=1;;++n){let o=`${e}${n}`;if(!t.has(o))return o}}function Wl(e,t){let n=[],o=new Map,r=null;return{onAnchor:i=>{n.push(i),r??(r=Vs(e));let s=Ks(t,r);return r.add(s),s},setAnchors:()=>{for(let i of n){let s=o.get(i);if(typeof s=="object"&&s.anchor&&(ce(s.node)||be(s.node)))s.node.anchor=s.anchor;else{let a=new Error("Failed to resolve repeated object (this should not happen)");throw a.source=i,a}}},sourceObjects:o}}function Jt(e,t,n,o){if(o&&typeof o=="object")if(Array.isArray(o))for(let r=0,i=o.length;r<i;++r){let s=o[r],a=Jt(e,o,String(r),s);a===void 0?delete o[r]:a!==s&&(o[r]=a)}else if(o instanceof Map)for(let r of Array.from(o.keys())){let i=o.get(r),s=Jt(e,o,r,i);s===void 0?o.delete(r):s!==i&&o.set(r,s)}else if(o instanceof Set)for(let r of Array.from(o)){let i=Jt(e,o,r,r);i===void 0?o.delete(r):i!==r&&(o.delete(r),o.add(i))}else for(let[r,i]of Object.entries(o)){let s=Jt(e,o,r,i);s===void 0?delete o[r]:s!==i&&(o[r]=s)}return e.call(t,n,o)}function Oe(e,t,n){if(Array.isArray(e))return e.map((o,r)=>Oe(o,String(r),n));if(e&&typeof e.toJSON=="function"){if(!n||!qr(e))return e.toJSON(t,n);let o={aliasCount:0,count:1,res:void 0};n.anchors.set(e,o),n.onCreate=i=>{o.res=i,delete n.onCreate};let r=e.toJSON(t,n);return n.onCreate&&n.onCreate(r),r}return typeof e=="bigint"&&!n?.keep?Number(e):e}var en=class{constructor(t){Object.defineProperty(this,Fe,{value:t})}clone(){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(t.range=this.range.slice()),t}toJS(t,{mapAsMap:n,maxAliasCount:o,onAnchor:r,reviver:i}={}){if(!Ct(t))throw new TypeError("A document argument is required");let s={anchors:new Map,doc:t,keep:!0,mapAsMap:n===!0,mapKeyWarned:!1,maxAliasCount:typeof o=="number"?o:100},a=Oe(this,"",s);if(typeof r=="function")for(let{count:l,res:c}of s.anchors.values())r(c,l);return typeof i=="function"?Jt(i,{"":a},"",a):a}};var Bt=class extends en{constructor(t){super(Kr),this.source=t,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(t,n){if(n?.maxAliasCount===0)throw new ReferenceError("Alias resolution is disabled");let o;n?.aliasResolveCache?o=n.aliasResolveCache:(o=[],At(t,{Node:(i,s)=>{(ut(s)||qr(s))&&o.push(s)}}),n&&(n.aliasResolveCache=o));let r;for(let i of o){if(i===this)break;i.anchor===this.source&&(r=i)}if(r&&n){let{anchors:i,doc:s,maxAliasCount:a}=n,l=i.get(r);if(l||(Oe(r,null,n),l=i.get(r)),l?.res===void 0){let c="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(c)}if(a>=0&&(l.count+=1,l.aliasCount===0&&(l.aliasCount=jr(s,r,i)),l.count*l.aliasCount>a)){let c="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(c)}}return r}toJSON(t,n){if(!n)return{source:this.source};let o=this.resolve(n.doc,n);if(!o){let r=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(r)}return n.anchors.get(o).res}toString(t,n,o){let r=`*${this.source}`;if(t){if(Wr(this.source),t.options.verifyAliasOrder&&!t.anchors.has(this.source)){let i=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(i)}if(t.implicitKey)return`${r} `}return r}};function jr(e,t,n){if(ut(t)){let o=t.resolve(e),r=n&&o&&n.get(o);return r?r.count*r.aliasCount:0}else if(be(t)){let o=0;for(let r of t.items){let i=jr(e,r,n);i>o&&(o=i)}return o}else if(pe(t)){let o=jr(e,t.key,n),r=jr(e,t.value,n);return Math.max(o,r)}return 1}var Ur=e=>!e||typeof e!="function"&&typeof e!="object",J=class extends en{constructor(t){super(Qe),this.value=t}toJSON(t,n){return n?.keep?this.value:Oe(this.value,t,n)}toString(){return String(this.value)}};J.BLOCK_FOLDED="BLOCK_FOLDED";J.BLOCK_LITERAL="BLOCK_LITERAL";J.PLAIN="PLAIN";J.QUOTE_DOUBLE="QUOTE_DOUBLE";J.QUOTE_SINGLE="QUOTE_SINGLE";var Fp="tag:yaml.org,2002:";function qp(e,t,n){if(t){let o=n.filter(i=>i.tag===t),r=o.find(i=>!i.format)??o[0];if(!r)throw new Error(`Tag ${t} not found`);return r}return n.find(o=>o.identify?.(e)&&!o.format)}function Vt(e,t,n){if(Ct(e)&&(e=e.contents),he(e))return e;if(pe(e)){let f=n.schema[dt].createNode?.(n.schema,null,n);return f.items.push(e),f}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<"u"&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:o,onAnchor:r,onTagObj:i,schema:s,sourceObjects:a}=n,l;if(o&&e&&typeof e=="object"){if(l=a.get(e),l)return l.anchor??(l.anchor=r(e)),new Bt(l.anchor);l={anchor:null,node:null},a.set(e,l)}t?.startsWith("!!")&&(t=Fp+t.slice(2));let c=qp(e,t,s.tags);if(!c){if(e&&typeof e.toJSON=="function"&&(e=e.toJSON()),!e||typeof e!="object"){let f=new J(e);return l&&(l.node=f),f}c=e instanceof Map?s[dt]:Symbol.iterator in Object(e)?s[zt]:s[dt]}i&&(i(c),delete n.onTagObj);let u=c?.createNode?c.createNode(n.schema,e,n):typeof c?.nodeClass?.from=="function"?c.nodeClass.from(n.schema,e,n):new J(e);return t?u.tag=t:c.default||(u.tag=c.tag),l&&(l.node=u),u}function Ho(e,t,n){let o=n;for(let r=t.length-1;r>=0;--r){let i=t[r];if(typeof i=="number"&&Number.isInteger(i)&&i>=0){let s=[];s[i]=o,o=s}else o=new Map([[i,o]])}return Vt(o,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:e,sourceObjects:new Map})}var qn=e=>e==null||typeof e=="object"&&!!e[Symbol.iterator]().next().done,Fn=class extends en{constructor(t,n){super(t),Object.defineProperty(this,"schema",{value:n,configurable:!0,enumerable:!1,writable:!0})}clone(t){let n=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return t&&(n.schema=t),n.items=n.items.map(o=>he(o)||pe(o)?o.clone(t):o),this.range&&(n.range=this.range.slice()),n}addIn(t,n){if(qn(t))this.add(n);else{let[o,...r]=t,i=this.get(o,!0);if(be(i))i.addIn(r,n);else if(i===void 0&&this.schema)this.set(o,Ho(this.schema,r,n));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}deleteIn(t){let[n,...o]=t;if(o.length===0)return this.delete(n);let r=this.get(n,!0);if(be(r))return r.deleteIn(o);throw new Error(`Expected YAML collection at ${n}. Remaining path: ${o}`)}getIn(t,n){let[o,...r]=t,i=this.get(o,!0);return r.length===0?!n&&ce(i)?i.value:i:be(i)?i.getIn(r,n):void 0}hasAllNullValues(t){return this.items.every(n=>{if(!pe(n))return!1;let o=n.value;return o==null||t&&ce(o)&&o.value==null&&!o.commentBefore&&!o.comment&&!o.tag})}hasIn(t){let[n,...o]=t;if(o.length===0)return this.has(n);let r=this.get(n,!0);return be(r)?r.hasIn(o):!1}setIn(t,n){let[o,...r]=t;if(r.length===0)this.set(o,n);else{let i=this.get(o,!0);if(be(i))i.setIn(r,n);else if(i===void 0&&this.schema)this.set(o,Ho(this.schema,r,n));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}};var jl=e=>e.replace(/^(?!$)(?: $)?/gm,"#");function rt(e,t){return/^\n+$/.test(e)?e.substring(1):t?e.replace(/^(?! *$)/gm,t):e}var Tt=(e,t,n)=>e.endsWith(`
`)?rt(n,t):n.includes(`
`)?`
`+rt(n,t):(e.endsWith(" ")?"":" ")+n;var Fs="flow",Xr="block",zo="quoted";function Bo(e,t,n="flow",{indentAtStart:o,lineWidth:r=80,minContentWidth:i=20,onFold:s,onOverflow:a}={}){if(!r||r<0)return e;r<i&&(i=0);let l=Math.max(1+i,1+r-t.length);if(e.length<=l)return e;let c=[],u={},f=r-t.length;typeof o=="number"&&(o>r-Math.max(2,i)?c.push(0):f=r-o);let d,m,b=!1,g=-1,w=-1,x=-1;n===Xr&&(g=Ul(e,g,t.length),g!==-1&&(f=g+l));for(let y;y=e[g+=1];){if(n===zo&&y==="\\"){switch(w=g,e[g+1]){case"x":g+=3;break;case"u":g+=5;break;case"U":g+=9;break;default:g+=1}x=g}if(y===`
`)n===Xr&&(g=Ul(e,g,t.length)),f=g+t.length+l,d=void 0;else{if(y===" "&&m&&m!==" "&&m!==`
`&&m!=="	"){let v=e[g+1];v&&v!==" "&&v!==`
`&&v!=="	"&&(d=g)}if(g>=f)if(d)c.push(d),f=d+l,d=void 0;else if(n===zo){for(;m===" "||m==="	";)m=y,y=e[g+=1],b=!0;let v=g>x+1?g-2:w-1;if(u[v])return e;c.push(v),u[v]=!0,f=v+l,d=void 0}else b=!0}m=y}if(b&&a&&a(),c.length===0)return e;s&&s();let S=e.slice(0,c[0]);for(let y=0;y<c.length;++y){let v=c[y],_=c[y+1]||e.length;v===0?S=`
${t}${e.slice(0,_)}`:(n===zo&&u[v]&&(S+=`${e[v]}\\`),S+=`
${t}${e.slice(v+1,_)}`)}return S}function Ul(e,t,n){let o=t,r=t+1,i=e[r];for(;i===" "||i==="	";)if(t<r+n)i=e[++t];else{do i=e[++t];while(i&&i!==`
`);o=t,r=t+1,i=e[r]}return o}var Zr=(e,t)=>({indentAtStart:t?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),Qr=e=>/^(%|---|\.\.\.)/m.test(e);function Yp(e,t,n){if(!t||t<0)return!1;let o=t-n,r=e.length;if(r<=o)return!1;for(let i=0,s=0;i<r;++i)if(e[i]===`
`){if(i-s>o)return!0;if(s=i+1,r-s<=o)return!1}return!0}function Vo(e,t){let n=JSON.stringify(e);if(t.options.doubleQuotedAsJSON)return n;let{implicitKey:o}=t,r=t.options.doubleQuotedMinMultiLineLength,i=t.indent||(Qr(e)?"  ":""),s="",a=0;for(let l=0,c=n[l];c;c=n[++l])if(c===" "&&n[l+1]==="\\"&&n[l+2]==="n"&&(s+=n.slice(a,l)+"\\ ",l+=1,a=l,c="\\"),c==="\\")switch(n[l+1]){case"u":{s+=n.slice(a,l);let u=n.substr(l+2,4);switch(u){case"0000":s+="\\0";break;case"0007":s+="\\a";break;case"000b":s+="\\v";break;case"001b":s+="\\e";break;case"0085":s+="\\N";break;case"00a0":s+="\\_";break;case"2028":s+="\\L";break;case"2029":s+="\\P";break;default:u.substr(0,2)==="00"?s+="\\x"+u.substr(2):s+=n.substr(l,6)}l+=5,a=l+1}break;case"n":if(o||n[l+2]==='"'||n.length<r)l+=1;else{for(s+=n.slice(a,l)+`

`;n[l+2]==="\\"&&n[l+3]==="n"&&n[l+4]!=='"';)s+=`
`,l+=2;s+=i,n[l+2]===" "&&(s+="\\"),l+=1,a=l+1}break;default:l+=1}return s=a?s+n.slice(a):n,o?s:Bo(s,i,zo,Zr(t,!1))}function qs(e,t){if(t.options.singleQuote===!1||t.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return Vo(e,t);let n=t.indent||(Qr(e)?"  ":""),o="'"+e.replace(/'/g,"''").replace(/\n+/g,`$&
${n}`)+"'";return t.implicitKey?o:Bo(o,n,Fs,Zr(t,!1))}function Yn(e,t){let{singleQuote:n}=t.options,o;if(n===!1)o=Vo;else{let r=e.includes('"'),i=e.includes("'");r&&!i?o=qs:i&&!r?o=Vo:o=n?qs:Vo}return o(e,t)}var Ys;try{Ys=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{Ys=/\n+(?!\n|$)/g}function Gr({comment:e,type:t,value:n},o,r,i){let{blockQuote:s,commentString:a,lineWidth:l}=o.options;if(!s||/\n[\t ]+$/.test(n))return Yn(n,o);let c=o.indent||(o.forceBlockIndent||Qr(n)?"  ":""),u=s==="literal"?!0:s==="folded"||t===J.BLOCK_FOLDED?!1:t===J.BLOCK_LITERAL?!0:!Yp(n,l,c.length);if(!n)return u?`|
`:`>
`;let f,d;for(d=n.length;d>0;--d){let _=n[d-1];if(_!==`
`&&_!=="	"&&_!==" ")break}let m=n.substring(d),b=m.indexOf(`
`);b===-1?f="-":n===m||b!==m.length-1?(f="+",i&&i()):f="",m&&(n=n.slice(0,-m.length),m[m.length-1]===`
`&&(m=m.slice(0,-1)),m=m.replace(Ys,`$&${c}`));let g=!1,w,x=-1;for(w=0;w<n.length;++w){let _=n[w];if(_===" ")g=!0;else if(_===`
`)x=w;else break}let S=n.substring(0,x<w?x+1:w);S&&(n=n.substring(S.length),S=S.replace(/\n+/g,`$&${c}`));let v=(g?c?"2":"1":"")+f;if(e&&(v+=" "+a(e.replace(/ ?[\r\n]+/g," ")),r&&r()),!u){let _=n.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${c}`),N=!1,A=Zr(o,!0);s!=="folded"&&t!==J.BLOCK_FOLDED&&(A.onOverflow=()=>{N=!0});let E=Bo(`${S}${_}${m}`,c,Xr,A);if(!N)return`>${v}
${c}${E}`}return n=n.replace(/\n+/g,`$&${c}`),`|${v}
${c}${S}${n}${m}`}function Wp(e,t,n,o){let{type:r,value:i}=e,{actualString:s,implicitKey:a,indent:l,indentStep:c,inFlow:u}=t;if(a&&i.includes(`
`)||u&&/[[\]{},]/.test(i))return Yn(i,t);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(i))return a||u||!i.includes(`
`)?Yn(i,t):Gr(e,t,n,o);if(!a&&!u&&r!==J.PLAIN&&i.includes(`
`))return Gr(e,t,n,o);if(Qr(i)){if(l==="")return t.forceBlockIndent=!0,Gr(e,t,n,o);if(a&&l===c)return Yn(i,t)}let f=i.replace(/\n+/g,`$&
${l}`);if(s){let d=g=>g.default&&g.tag!=="tag:yaml.org,2002:str"&&g.test?.test(f),{compat:m,tags:b}=t.doc.schema;if(b.some(d)||m?.some(d))return Yn(i,t)}return a?f:Bo(f,l,Fs,Zr(t,!1))}function wn(e,t,n,o){let{implicitKey:r,inFlow:i}=t,s=typeof e.value=="string"?e:Object.assign({},e,{value:String(e.value)}),{type:a}=e;a!==J.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(s.value)&&(a=J.QUOTE_DOUBLE);let l=u=>{switch(u){case J.BLOCK_FOLDED:case J.BLOCK_LITERAL:return r||i?Yn(s.value,t):Gr(s,t,n,o);case J.QUOTE_DOUBLE:return Vo(s.value,t);case J.QUOTE_SINGLE:return qs(s.value,t);case J.PLAIN:return Wp(s,t,n,o);default:return null}},c=l(a);if(c===null){let{defaultKeyType:u,defaultStringType:f}=t.options,d=r&&u||f;if(c=l(d),c===null)throw new Error(`Unsupported default string type ${d}`)}return c}function Jr(e,t){let n=Object.assign({blockQuote:!0,commentString:jl,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},e.schema.toStringOptions,t),o;switch(n.collectionStyle){case"block":o=!1;break;case"flow":o=!0;break;default:o=null}return{anchors:new Set,doc:e,flowCollectionPadding:n.flowCollectionPadding?" ":"",indent:"",indentStep:typeof n.indent=="number"?" ".repeat(n.indent):"  ",inFlow:o,options:n}}function jp(e,t){if(t.tag){let r=e.filter(i=>i.tag===t.tag);if(r.length>0)return r.find(i=>i.format===t.format)??r[0]}let n,o;if(ce(t)){o=t.value;let r=e.filter(i=>i.identify?.(o));if(r.length>1){let i=r.filter(s=>s.test);i.length>0&&(r=i)}n=r.find(i=>i.format===t.format)??r.find(i=>!i.format)}else o=t,n=e.find(r=>r.nodeClass&&o instanceof r.nodeClass);if(!n){let r=o?.constructor?.name??(o===null?"null":typeof o);throw new Error(`Tag not resolved for ${r} value`)}return n}function Up(e,t,{anchors:n,doc:o}){if(!o.directives)return"";let r=[],i=(ce(e)||be(e))&&e.anchor;i&&Wr(i)&&(n.add(i),r.push(`&${i}`));let s=e.tag??(t.default?null:t.tag);return s&&r.push(o.directives.tagString(s)),r.join(" ")}function Kt(e,t,n,o){if(pe(e))return e.toString(t,n,o);if(ut(e)){if(t.doc.directives)return e.toString(t);if(t.resolvedAliases?.has(e))throw new TypeError("Cannot stringify circular structure without alias nodes");t.resolvedAliases?t.resolvedAliases.add(e):t.resolvedAliases=new Set([e]),e=e.resolve(t.doc)}let r,i=he(e)?e:t.doc.createNode(e,{onTagObj:l=>r=l});r??(r=jp(t.doc.schema.tags,i));let s=Up(i,r,t);s.length>0&&(t.indentAtStart=(t.indentAtStart??0)+s.length+1);let a=typeof r.stringify=="function"?r.stringify(i,t,n,o):ce(i)?wn(i,t,n,o):i.toString(t,n,o);return s?ce(i)||a[0]==="{"||a[0]==="["?`${s} ${a}`:`${s}
${t.indent}${a}`:a}function Xl({key:e,value:t},n,o,r){let{allNullValues:i,doc:s,indent:a,indentStep:l,options:{commentString:c,indentSeq:u,simpleKeys:f}}=n,d=he(e)&&e.comment||null;if(f){if(d)throw new Error("With simple keys, key nodes cannot have comments");if(be(e)||!he(e)&&typeof e=="object"){let A="With simple keys, collection cannot be used as a key value";throw new Error(A)}}let m=!f&&(!e||d&&t==null&&!n.inFlow||be(e)||(ce(e)?e.type===J.BLOCK_FOLDED||e.type===J.BLOCK_LITERAL:typeof e=="object"));n=Object.assign({},n,{allNullValues:!1,implicitKey:!m&&(f||!i),indent:a+l});let b=!1,g=!1,w=Kt(e,n,()=>b=!0,()=>g=!0);if(!m&&!n.inFlow&&w.length>1024){if(f)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");m=!0}if(n.inFlow){if(i||t==null)return b&&o&&o(),w===""?"?":m?`? ${w}`:w}else if(i&&!f||t==null&&m)return w=`? ${w}`,d&&!b?w+=Tt(w,n.indent,c(d)):g&&r&&r(),w;b&&(d=null),m?(d&&(w+=Tt(w,n.indent,c(d))),w=`? ${w}
${a}:`):(w=`${w}:`,d&&(w+=Tt(w,n.indent,c(d))));let x,S,y;he(t)?(x=!!t.spaceBefore,S=t.commentBefore,y=t.comment):(x=!1,S=null,y=null,t&&typeof t=="object"&&(t=s.createNode(t))),n.implicitKey=!1,!m&&!d&&ce(t)&&(n.indentAtStart=w.length+1),g=!1,!u&&l.length>=2&&!n.inFlow&&!m&&pt(t)&&!t.flow&&!t.tag&&!t.anchor&&(n.indent=n.indent.substring(2));let v=!1,_=Kt(t,n,()=>v=!0,()=>g=!0),N=" ";if(d||x||S){if(N=x?`
`:"",S){let A=c(S);N+=`
${rt(A,n.indent)}`}_===""&&!n.inFlow?N===`
`&&y&&(N=`

`):N+=`
${n.indent}`}else if(!m&&be(t)){let A=_[0],E=_.indexOf(`
`),T=E!==-1,Y=n.inFlow??t.flow??t.items.length===0;if(T||!Y){let H=!1;if(T&&(A==="&"||A==="!")){let V=_.indexOf(" ");A==="&"&&V!==-1&&V<E&&_[V+1]==="!"&&(V=_.indexOf(" ",V+1)),(V===-1||E<V)&&(H=!0)}H||(N=`
${n.indent}`)}}else(_===""||_[0]===`
`)&&(N="");return w+=N+_,n.inFlow?v&&o&&o():y&&!v?w+=Tt(w,n.indent,c(y)):g&&r&&r(),w}function ei(e,t){(e==="debug"||e==="warn")&&console.warn(t)}var ti="<<",ht={identify:e=>e===ti||typeof e=="symbol"&&e.description===ti,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new J(Symbol(ti)),{addToJSMap:js}),stringify:()=>ti},Gl=(e,t)=>(ht.identify(t)||ce(t)&&(!t.type||t.type===J.PLAIN)&&ht.identify(t.value))&&e?.doc.schema.tags.some(n=>n.tag===ht.tag&&n.default);function js(e,t,n){let o=Zl(e,n);if(pt(o))for(let r of o.items)Ws(e,t,r);else if(Array.isArray(o))for(let r of o)Ws(e,t,r);else Ws(e,t,o)}function Ws(e,t,n){let o=Zl(e,n);if(!ft(o))throw new Error("Merge sources must be maps or map aliases");let r=o.toJSON(null,e,Map);for(let[i,s]of r)t instanceof Map?t.has(i)||t.set(i,s):t instanceof Set?t.add(i):Object.prototype.hasOwnProperty.call(t,i)||Object.defineProperty(t,i,{value:s,writable:!0,enumerable:!0,configurable:!0});return t}function Zl(e,t){return e&&ut(t)?t.resolve(e.doc,e):t}function ni(e,t,{key:n,value:o}){if(he(n)&&n.addToJSMap)n.addToJSMap(e,t,o);else if(Gl(e,n))js(e,t,o);else{let r=Oe(n,"",e);if(t instanceof Map)t.set(r,Oe(o,r,e));else if(t instanceof Set)t.add(r);else{let i=Xp(n,r,e),s=Oe(o,i,e);i in t?Object.defineProperty(t,i,{value:s,writable:!0,enumerable:!0,configurable:!0}):t[i]=s}}return t}function Xp(e,t,n){if(t===null)return"";if(typeof t!="object")return String(t);if(he(e)&&n?.doc){let o=Jr(n.doc,{});o.anchors=new Set;for(let i of n.anchors.keys())o.anchors.add(i.anchor);o.inFlow=!0,o.inStringifyKey=!0;let r=e.toString(o);if(!n.mapKeyWarned){let i=JSON.stringify(r);i.length>40&&(i=i.substring(0,36)+'..."'),ei(n.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${i}. Set mapAsMap: true to use object keys.`),n.mapKeyWarned=!0}return r}return JSON.stringify(t)}function Wn(e,t,n){let o=Vt(e,void 0,n),r=Vt(t,void 0,n);return new Ee(o,r)}var Ee=class e{constructor(t,n=null){Object.defineProperty(this,Fe,{value:Bs}),this.key=t,this.value=n}clone(t){let{key:n,value:o}=this;return he(n)&&(n=n.clone(t)),he(o)&&(o=o.clone(t)),new e(n,o)}toJSON(t,n){let o=n?.mapAsMap?new Map:{};return ni(n,o,this)}toString(t,n,o){return t?.doc?Xl(this,t,n,o):JSON.stringify(this)}};function ri(e,t,n){return(t.inFlow??e.flow?Zp:Gp)(e,t,n)}function Gp({comment:e,items:t},n,{blockItemPrefix:o,flowChars:r,itemIndent:i,onChompKeep:s,onComment:a}){let{indent:l,options:{commentString:c}}=n,u=Object.assign({},n,{indent:i,type:null}),f=!1,d=[];for(let b=0;b<t.length;++b){let g=t[b],w=null;if(he(g))!f&&g.spaceBefore&&d.push(""),oi(n,d,g.commentBefore,f),g.comment&&(w=g.comment);else if(pe(g)){let S=he(g.key)?g.key:null;S&&(!f&&S.spaceBefore&&d.push(""),oi(n,d,S.commentBefore,f))}f=!1;let x=Kt(g,u,()=>w=null,()=>f=!0);w&&(x+=Tt(x,i,c(w))),f&&w&&(f=!1),d.push(o+x)}let m;if(d.length===0)m=r.start+r.end;else{m=d[0];for(let b=1;b<d.length;++b){let g=d[b];m+=g?`
${l}${g}`:`
`}}return e?(m+=`
`+rt(c(e),l),a&&a()):f&&s&&s(),m}function Zp({items:e},t,{flowChars:n,itemIndent:o}){let{indent:r,indentStep:i,flowCollectionPadding:s,options:{commentString:a}}=t;o+=i;let l=Object.assign({},t,{indent:o,inFlow:!0,type:null}),c=!1,u=0,f=[];for(let b=0;b<e.length;++b){let g=e[b],w=null;if(he(g))g.spaceBefore&&f.push(""),oi(t,f,g.commentBefore,!1),g.comment&&(w=g.comment);else if(pe(g)){let S=he(g.key)?g.key:null;S&&(S.spaceBefore&&f.push(""),oi(t,f,S.commentBefore,!1),S.comment&&(c=!0));let y=he(g.value)?g.value:null;y?(y.comment&&(w=y.comment),y.commentBefore&&(c=!0)):g.value==null&&S?.comment&&(w=S.comment)}w&&(c=!0);let x=Kt(g,l,()=>w=null);c||(c=f.length>u||x.includes(`
`)),b<e.length-1?x+=",":t.options.trailingComma&&(t.options.lineWidth>0&&(c||(c=f.reduce((S,y)=>S+y.length+2,2)+(x.length+2)>t.options.lineWidth)),c&&(x+=",")),w&&(x+=Tt(x,o,a(w))),f.push(x),u=f.length}let{start:d,end:m}=n;if(f.length===0)return d+m;if(!c){let b=f.reduce((g,w)=>g+w.length+2,2);c=t.options.lineWidth>0&&b>t.options.lineWidth}if(c){let b=d;for(let g of f)b+=g?`
${i}${r}${g}`:`
`;return`${b}
${r}${m}`}else return`${d}${s}${f.join(" ")}${s}${m}`}function oi({indent:e,options:{commentString:t}},n,o,r){if(o&&r&&(o=o.replace(/^\n+/,"")),o){let i=rt(t(o),e);n.push(i.trimStart())}}function tn(e,t){let n=ce(t)?t.value:t;for(let o of e)if(pe(o)&&(o.key===t||o.key===n||ce(o.key)&&o.key.value===n))return o}var Ie=class extends Fn{static get tagName(){return"tag:yaml.org,2002:map"}constructor(t){super(dt,t),this.items=[]}static from(t,n,o){let{keepUndefined:r,replacer:i}=o,s=new this(t),a=(l,c)=>{if(typeof i=="function")c=i.call(n,l,c);else if(Array.isArray(i)&&!i.includes(l))return;(c!==void 0||r)&&s.items.push(Wn(l,c,o))};if(n instanceof Map)for(let[l,c]of n)a(l,c);else if(n&&typeof n=="object")for(let l of Object.keys(n))a(l,n[l]);return typeof t.sortMapEntries=="function"&&s.items.sort(t.sortMapEntries),s}add(t,n){let o;pe(t)?o=t:!t||typeof t!="object"||!("key"in t)?o=new Ee(t,t?.value):o=new Ee(t.key,t.value);let r=tn(this.items,o.key),i=this.schema?.sortMapEntries;if(r){if(!n)throw new Error(`Key ${o.key} already set`);ce(r.value)&&Ur(o.value)?r.value.value=o.value:r.value=o.value}else if(i){let s=this.items.findIndex(a=>i(o,a)<0);s===-1?this.items.push(o):this.items.splice(s,0,o)}else this.items.push(o)}delete(t){let n=tn(this.items,t);return n?this.items.splice(this.items.indexOf(n),1).length>0:!1}get(t,n){let r=tn(this.items,t)?.value;return(!n&&ce(r)?r.value:r)??void 0}has(t){return!!tn(this.items,t)}set(t,n){this.add(new Ee(t,n),!0)}toJSON(t,n,o){let r=o?new o:n?.mapAsMap?new Map:{};n?.onCreate&&n.onCreate(r);for(let i of this.items)ni(n,r,i);return r}toString(t,n,o){if(!t)return JSON.stringify(this);for(let r of this.items)if(!pe(r))throw new Error(`Map items must all be pairs; found ${JSON.stringify(r)} instead`);return!t.allNullValues&&this.hasAllNullValues(!1)&&(t=Object.assign({},t,{allNullValues:!0})),ri(this,t,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:t.indent||"",onChompKeep:o,onComment:n})}};var mt={collection:"map",default:!0,nodeClass:Ie,tag:"tag:yaml.org,2002:map",resolve(e,t){return ft(e)||t("Expected a mapping for this tag"),e},createNode:(e,t,n)=>Ie.from(e,t,n)};var He=class extends Fn{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(t){super(zt,t),this.items=[]}add(t){this.items.push(t)}delete(t){let n=ii(t);return typeof n!="number"?!1:this.items.splice(n,1).length>0}get(t,n){let o=ii(t);if(typeof o!="number")return;let r=this.items[o];return!n&&ce(r)?r.value:r}has(t){let n=ii(t);return typeof n=="number"&&n<this.items.length}set(t,n){let o=ii(t);if(typeof o!="number")throw new Error(`Expected a valid index, not ${t}.`);let r=this.items[o];ce(r)&&Ur(n)?r.value=n:this.items[o]=n}toJSON(t,n){let o=[];n?.onCreate&&n.onCreate(o);let r=0;for(let i of this.items)o.push(Oe(i,String(r++),n));return o}toString(t,n,o){return t?ri(this,t,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(t.indent||"")+"  ",onChompKeep:o,onComment:n}):JSON.stringify(this)}static from(t,n,o){let{replacer:r}=o,i=new this(t);if(n&&Symbol.iterator in Object(n)){let s=0;for(let a of n){if(typeof r=="function"){let l=n instanceof Set?a:String(s++);a=r.call(n,l,a)}i.items.push(Vt(a,void 0,o))}}return i}};function ii(e){let t=ce(e)?e.value:e;return t&&typeof t=="string"&&(t=Number(t)),typeof t=="number"&&Number.isInteger(t)&&t>=0?t:null}var gt={collection:"seq",default:!0,nodeClass:He,tag:"tag:yaml.org,2002:seq",resolve(e,t){return pt(e)||t("Expected a sequence for this tag"),e},createNode:(e,t,n)=>He.from(e,t,n)};var nn={identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify(e,t,n,o){return t=Object.assign({actualString:!0},t),wn(e,t,n,o)}};var xn={identify:e=>e==null,createNode:()=>new J(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new J(null),stringify:({source:e},t)=>typeof e=="string"&&xn.test.test(e)?e:t.options.nullStr};var Ko={identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new J(e[0]==="t"||e[0]==="T"),stringify({source:e,value:t},n){if(e&&Ko.test.test(e)){let o=e[0]==="t"||e[0]==="T";if(t===o)return e}return t?n.options.trueStr:n.options.falseStr}};function ze({format:e,minFractionDigits:t,tag:n,value:o}){if(typeof o=="bigint")return String(o);let r=typeof o=="number"?o:Number(o);if(!isFinite(r))return isNaN(r)?".nan":r<0?"-.inf":".inf";let i=Object.is(o,-0)?"-0":JSON.stringify(o);if(!e&&t&&(!n||n==="tag:yaml.org,2002:float")&&/^-?\d/.test(i)&&!i.includes("e")){let s=i.indexOf(".");s<0&&(s=i.length,i+=".");let a=t-(i.length-s-1);for(;a-- >0;)i+="0"}return i}var si={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:ze},ai={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():ze(e)}},li={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let t=new J(parseFloat(e)),n=e.indexOf(".");return n!==-1&&e[e.length-1]==="0"&&(t.minFractionDigits=e.length-n-1),t},stringify:ze};var ci=e=>typeof e=="bigint"||Number.isInteger(e),Us=(e,t,n,{intAsBigInt:o})=>o?BigInt(e):parseInt(e.substring(t),n);function Ql(e,t,n){let{value:o}=e;return ci(o)&&o>=0?n+o.toString(t):ze(e)}var di={identify:e=>ci(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(e,t,n)=>Us(e,2,8,n),stringify:e=>Ql(e,8,"0o")},ui={identify:ci,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(e,t,n)=>Us(e,0,10,n),stringify:ze},fi={identify:e=>ci(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(e,t,n)=>Us(e,2,16,n),stringify:e=>Ql(e,16,"0x")};var Jl=[mt,gt,nn,xn,Ko,di,ui,fi,si,ai,li];function ec(e){return typeof e=="bigint"||Number.isInteger(e)}var pi=({value:e})=>JSON.stringify(e),Qp=[{identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify:pi},{identify:e=>e==null,createNode:()=>new J(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:pi},{identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:e=>e==="true",stringify:pi},{identify:ec,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,t,{intAsBigInt:n})=>n?BigInt(e):parseInt(e,10),stringify:({value:e})=>ec(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:pi}],Jp={default:!0,tag:"",test:/^/,resolve(e,t){return t(`Unresolved plain scalar ${JSON.stringify(e)}`),e}},tc=[mt,gt].concat(Qp,Jp);var Fo={identify:e=>e instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(e,t){if(typeof atob=="function"){let n=atob(e.replace(/[\n\r]/g,"")),o=new Uint8Array(n.length);for(let r=0;r<n.length;++r)o[r]=n.charCodeAt(r);return o}else return t("This environment does not support reading binary tags; either Buffer or atob is required"),e},stringify({comment:e,type:t,value:n},o,r,i){if(!n)return"";let s=n,a;if(typeof btoa=="function"){let l="";for(let c=0;c<s.length;++c)l+=String.fromCharCode(s[c]);a=btoa(l)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(t??(t=J.BLOCK_LITERAL),t!==J.QUOTE_DOUBLE){let l=Math.max(o.options.lineWidth-o.indent.length,o.options.minContentWidth),c=Math.ceil(a.length/l),u=new Array(c);for(let f=0,d=0;f<c;++f,d+=l)u[f]=a.substr(d,l);a=u.join(t===J.BLOCK_LITERAL?`
`:" ")}return wn({comment:e,type:t,value:a},o,r,i)}};function Xs(e,t){if(pt(e))for(let n=0;n<e.items.length;++n){let o=e.items[n];if(!pe(o)){if(ft(o)){o.items.length>1&&t("Each pair must have its own sequence indicator");let r=o.items[0]||new Ee(new J(null));if(o.commentBefore&&(r.key.commentBefore=r.key.commentBefore?`${o.commentBefore}
${r.key.commentBefore}`:o.commentBefore),o.comment){let i=r.value??r.key;i.comment=i.comment?`${o.comment}
${i.comment}`:o.comment}o=r}e.items[n]=pe(o)?o:new Ee(o)}}else t("Expected a sequence for this tag");return e}function Gs(e,t,n){let{replacer:o}=n,r=new He(e);r.tag="tag:yaml.org,2002:pairs";let i=0;if(t&&Symbol.iterator in Object(t))for(let s of t){typeof o=="function"&&(s=o.call(t,String(i++),s));let a,l;if(Array.isArray(s))if(s.length===2)a=s[0],l=s[1];else throw new TypeError(`Expected [key, value] tuple: ${s}`);else if(s&&s instanceof Object){let c=Object.keys(s);if(c.length===1)a=c[0],l=s[a];else throw new TypeError(`Expected tuple with one key, not ${c.length} keys`)}else a=s;r.items.push(Wn(a,l,n))}return r}var qo={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:Xs,createNode:Gs};var jn=class e extends He{constructor(){super(),this.add=Ie.prototype.add.bind(this),this.delete=Ie.prototype.delete.bind(this),this.get=Ie.prototype.get.bind(this),this.has=Ie.prototype.has.bind(this),this.set=Ie.prototype.set.bind(this),this.tag=e.tag}toJSON(t,n){if(!n)return super.toJSON(t);let o=new Map;n?.onCreate&&n.onCreate(o);for(let r of this.items){let i,s;if(pe(r)?(i=Oe(r.key,"",n),s=Oe(r.value,i,n)):i=Oe(r,"",n),o.has(i))throw new Error("Ordered maps must not include duplicate keys");o.set(i,s)}return o}static from(t,n,o){let r=Gs(t,n,o),i=new this;return i.items=r.items,i}};jn.tag="tag:yaml.org,2002:omap";var Yo={collection:"seq",identify:e=>e instanceof Map,nodeClass:jn,default:!1,tag:"tag:yaml.org,2002:omap",resolve(e,t){let n=Xs(e,t),o=[];for(let{key:r}of n.items)ce(r)&&(o.includes(r.value)?t(`Ordered maps must not include duplicate keys: ${r.value}`):o.push(r.value));return Object.assign(new jn,n)},createNode:(e,t,n)=>jn.from(e,t,n)};function nc({value:e,source:t},n){return t&&(e?Zs:Qs).test.test(t)?t:e?n.options.trueStr:n.options.falseStr}var Zs={identify:e=>e===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new J(!0),stringify:nc},Qs={identify:e=>e===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new J(!1),stringify:nc};var oc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:ze},rc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,"")),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():ze(e)}},ic={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let t=new J(parseFloat(e.replace(/_/g,""))),n=e.indexOf(".");if(n!==-1){let o=e.substring(n+1).replace(/_/g,"");o[o.length-1]==="0"&&(t.minFractionDigits=o.length)}return t},stringify:ze};var Wo=e=>typeof e=="bigint"||Number.isInteger(e);function hi(e,t,n,{intAsBigInt:o}){let r=e[0];if((r==="-"||r==="+")&&(t+=1),e=e.substring(t).replace(/_/g,""),o){switch(n){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`;break}let s=BigInt(e);return r==="-"?BigInt(-1)*s:s}let i=parseInt(e,n);return r==="-"?-1*i:i}function Js(e,t,n){let{value:o}=e;if(Wo(o)){let r=o.toString(t);return o<0?"-"+n+r.substr(1):n+r}return ze(e)}var sc={identify:Wo,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(e,t,n)=>hi(e,2,2,n),stringify:e=>Js(e,2,"0b")},ac={identify:Wo,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(e,t,n)=>hi(e,1,8,n),stringify:e=>Js(e,8,"0")},lc={identify:Wo,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,t,n)=>hi(e,0,10,n),stringify:ze},cc={identify:Wo,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,t,n)=>hi(e,2,16,n),stringify:e=>Js(e,16,"0x")};var Un=class e extends Ie{constructor(t){super(t),this.tag=e.tag}add(t){let n;pe(t)?n=t:t&&typeof t=="object"&&"key"in t&&"value"in t&&t.value===null?n=new Ee(t.key,null):n=new Ee(t,null),tn(this.items,n.key)||this.items.push(n)}get(t,n){let o=tn(this.items,t);return!n&&pe(o)?ce(o.key)?o.key.value:o.key:o}set(t,n){if(typeof n!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`);let o=tn(this.items,t);o&&!n?this.items.splice(this.items.indexOf(o),1):!o&&n&&this.items.push(new Ee(t))}toJSON(t,n){return super.toJSON(t,n,Set)}toString(t,n,o){if(!t)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},t,{allNullValues:!0}),n,o);throw new Error("Set items must all have null values")}static from(t,n,o){let{replacer:r}=o,i=new this(t);if(n&&Symbol.iterator in Object(n))for(let s of n)typeof r=="function"&&(s=r.call(n,s,s)),i.items.push(Wn(s,null,o));return i}};Un.tag="tag:yaml.org,2002:set";var jo={collection:"map",identify:e=>e instanceof Set,nodeClass:Un,default:!1,tag:"tag:yaml.org,2002:set",createNode:(e,t,n)=>Un.from(e,t,n),resolve(e,t){if(ft(e)){if(e.hasAllNullValues(!0))return Object.assign(new Un,e);t("Set items must all have null values")}else t("Expected a mapping for this tag");return e}};function ea(e,t){let n=e[0],o=n==="-"||n==="+"?e.substring(1):e,r=s=>t?BigInt(s):Number(s),i=o.replace(/_/g,"").split(":").reduce((s,a)=>s*r(60)+r(a),r(0));return n==="-"?r(-1)*i:i}function dc(e){let{value:t}=e,n=s=>s;if(typeof t=="bigint")n=s=>BigInt(s);else if(isNaN(t)||!isFinite(t))return ze(e);let o="";t<0&&(o="-",t*=n(-1));let r=n(60),i=[t%r];return t<60?i.unshift(0):(t=(t-i[0])/r,i.unshift(t%r),t>=60&&(t=(t-i[0])/r,i.unshift(t))),o+i.map(s=>String(s).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}var mi={identify:e=>typeof e=="bigint"||Number.isInteger(e),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,t,{intAsBigInt:n})=>ea(e,n),stringify:dc},gi={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>ea(e,!1),stringify:dc},Xn={identify:e=>e instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(e){let t=e.match(Xn.test);if(!t)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");let[,n,o,r,i,s,a]=t.map(Number),l=t[7]?Number((t[7]+"00").substr(1,3)):0,c=Date.UTC(n,o-1,r,i||0,s||0,a||0,l),u=t[8];if(u&&u!=="Z"){let f=ea(u,!1);Math.abs(f)<30&&(f*=60),c-=6e4*f}return new Date(c)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,"")??""};var ta=[mt,gt,nn,xn,Zs,Qs,sc,ac,lc,cc,oc,rc,ic,Fo,ht,Yo,qo,jo,mi,gi,Xn];var uc=new Map([["core",Jl],["failsafe",[mt,gt,nn]],["json",tc],["yaml11",ta],["yaml-1.1",ta]]),fc={binary:Fo,bool:Ko,float:li,floatExp:ai,floatNaN:si,floatTime:gi,int:ui,intHex:fi,intOct:di,intTime:mi,map:mt,merge:ht,null:xn,omap:Yo,pairs:qo,seq:gt,set:jo,timestamp:Xn},pc={"tag:yaml.org,2002:binary":Fo,"tag:yaml.org,2002:merge":ht,"tag:yaml.org,2002:omap":Yo,"tag:yaml.org,2002:pairs":qo,"tag:yaml.org,2002:set":jo,"tag:yaml.org,2002:timestamp":Xn};function yi(e,t,n){let o=uc.get(t);if(o&&!e)return n&&!o.includes(ht)?o.concat(ht):o.slice();let r=o;if(!r)if(Array.isArray(e))r=[];else{let i=Array.from(uc.keys()).filter(s=>s!=="yaml11").map(s=>JSON.stringify(s)).join(", ");throw new Error(`Unknown schema "${t}"; use one of ${i} or define customTags array`)}if(Array.isArray(e))for(let i of e)r=r.concat(i);else typeof e=="function"&&(r=e(r.slice()));return n&&(r=r.concat(ht)),r.reduce((i,s)=>{let a=typeof s=="string"?fc[s]:s;if(!a){let l=JSON.stringify(s),c=Object.keys(fc).map(u=>JSON.stringify(u)).join(", ");throw new Error(`Unknown custom tag ${l}; use one of ${c}`)}return i.includes(a)||i.push(a),i},[])}var eh=(e,t)=>e.key<t.key?-1:e.key>t.key?1:0,Uo=class e{constructor({compat:t,customTags:n,merge:o,resolveKnownTags:r,schema:i,sortMapEntries:s,toStringDefaults:a}){this.compat=Array.isArray(t)?yi(t,"compat"):t?yi(null,t):null,this.name=typeof i=="string"&&i||"core",this.knownTags=r?pc:{},this.tags=yi(n,this.name,o),this.toStringOptions=a??null,Object.defineProperty(this,dt,{value:mt}),Object.defineProperty(this,Qe,{value:nn}),Object.defineProperty(this,zt,{value:gt}),this.sortMapEntries=typeof s=="function"?s:s===!0?eh:null}clone(){let t=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return t.tags=this.tags.slice(),t}};function hc(e,t){let n=[],o=t.directives===!0;if(t.directives!==!1&&e.directives){let l=e.directives.toString(e);l?(n.push(l),o=!0):e.directives.docStart&&(o=!0)}o&&n.push("---");let r=Jr(e,t),{commentString:i}=r.options;if(e.commentBefore){n.length!==1&&n.unshift("");let l=i(e.commentBefore);n.unshift(rt(l,""))}let s=!1,a=null;if(e.contents){if(he(e.contents)){if(e.contents.spaceBefore&&o&&n.push(""),e.contents.commentBefore){let u=i(e.contents.commentBefore);n.push(rt(u,""))}r.forceBlockIndent=!!e.comment,a=e.contents.comment}let l=a?void 0:()=>s=!0,c=Kt(e.contents,r,()=>a=null,l);a&&(c+=Tt(c,"",i(a))),(c[0]==="|"||c[0]===">")&&n[n.length-1]==="---"?n[n.length-1]=`--- ${c}`:n.push(c)}else n.push(Kt(e.contents,r));if(e.directives?.docEnd)if(e.comment){let l=i(e.comment);l.includes(`
`)?(n.push("..."),n.push(rt(l,""))):n.push(`... ${l}`)}else n.push("...");else{let l=e.comment;l&&s&&(l=l.replace(/^\n+/,"")),l&&((!s||a)&&n[n.length-1]!==""&&n.push(""),n.push(rt(i(l),"")))}return n.join(`
`)+`
`}var on=class e{constructor(t,n,o){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,Fe,{value:Fr});let r=null;typeof n=="function"||Array.isArray(n)?r=n:o===void 0&&n&&(o=n,n=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},o);this.options=i;let{version:s}=i;o?._directives?(this.directives=o._directives.atDocument(),this.directives.yaml.explicit&&(s=this.directives.yaml.version)):this.directives=new It({version:s}),this.setSchema(s,o),this.contents=t===void 0?null:this.createNode(t,r,o)}clone(){let t=Object.create(e.prototype,{[Fe]:{value:Fr}});return t.commentBefore=this.commentBefore,t.comment=this.comment,t.errors=this.errors.slice(),t.warnings=this.warnings.slice(),t.options=Object.assign({},this.options),this.directives&&(t.directives=this.directives.clone()),t.schema=this.schema.clone(),t.contents=he(this.contents)?this.contents.clone(t.schema):this.contents,this.range&&(t.range=this.range.slice()),t}add(t){Gn(this.contents)&&this.contents.add(t)}addIn(t,n){Gn(this.contents)&&this.contents.addIn(t,n)}createAlias(t,n){if(!t.anchor){let o=Vs(this);t.anchor=!n||o.has(n)?Ks(n||"a",o):n}return new Bt(t.anchor)}createNode(t,n,o){let r;if(typeof n=="function")t=n.call({"":t},"",t),r=n;else if(Array.isArray(n)){let w=S=>typeof S=="number"||S instanceof String||S instanceof Number,x=n.filter(w).map(String);x.length>0&&(n=n.concat(x)),r=n}else o===void 0&&n&&(o=n,n=void 0);let{aliasDuplicateObjects:i,anchorPrefix:s,flow:a,keepUndefined:l,onTagObj:c,tag:u}=o??{},{onAnchor:f,setAnchors:d,sourceObjects:m}=Wl(this,s||"a"),b={aliasDuplicateObjects:i??!0,keepUndefined:l??!1,onAnchor:f,onTagObj:c,replacer:r,schema:this.schema,sourceObjects:m},g=Vt(t,u,b);return a&&be(g)&&(g.flow=!0),d(),g}createPair(t,n,o={}){let r=this.createNode(t,null,o),i=this.createNode(n,null,o);return new Ee(r,i)}delete(t){return Gn(this.contents)?this.contents.delete(t):!1}deleteIn(t){return qn(t)?this.contents==null?!1:(this.contents=null,!0):Gn(this.contents)?this.contents.deleteIn(t):!1}get(t,n){return be(this.contents)?this.contents.get(t,n):void 0}getIn(t,n){return qn(t)?!n&&ce(this.contents)?this.contents.value:this.contents:be(this.contents)?this.contents.getIn(t,n):void 0}has(t){return be(this.contents)?this.contents.has(t):!1}hasIn(t){return qn(t)?this.contents!==void 0:be(this.contents)?this.contents.hasIn(t):!1}set(t,n){this.contents==null?this.contents=Ho(this.schema,[t],n):Gn(this.contents)&&this.contents.set(t,n)}setIn(t,n){qn(t)?this.contents=n:this.contents==null?this.contents=Ho(this.schema,Array.from(t),n):Gn(this.contents)&&this.contents.setIn(t,n)}setSchema(t,n={}){typeof t=="number"&&(t=String(t));let o;switch(t){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new It({version:"1.1"}),o={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=t:this.directives=new It({version:t}),o={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,o=null;break;default:{let r=JSON.stringify(t);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${r}`)}}if(n.schema instanceof Object)this.schema=n.schema;else if(o)this.schema=new Uo(Object.assign(o,n));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:t,jsonArg:n,mapAsMap:o,maxAliasCount:r,onAnchor:i,reviver:s}={}){let a={anchors:new Map,doc:this,keep:!t,mapAsMap:o===!0,mapKeyWarned:!1,maxAliasCount:typeof r=="number"?r:100},l=Oe(this.contents,n??"",a);if(typeof i=="function")for(let{count:c,res:u}of a.anchors.values())i(u,c);return typeof s=="function"?Jt(s,{"":l},"",l):l}toJSON(t,n){return this.toJS({json:!0,jsonArg:t,mapAsMap:!1,onAnchor:n})}toString(t={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in t&&(!Number.isInteger(t.indent)||Number(t.indent)<=0)){let n=JSON.stringify(t.indent);throw new Error(`"indent" option must be a positive integer, not ${n}`)}return hc(this,t)}};function Gn(e){if(be(e))return!0;throw new Error("Expected a YAML collection as document contents")}var Xo=class extends Error{constructor(t,n,o,r){super(),this.name=t,this.code=o,this.message=r,this.pos=n}},yt=class extends Xo{constructor(t,n,o){super("YAMLParseError",t,n,o)}},Go=class extends Xo{constructor(t,n,o){super("YAMLWarning",t,n,o)}},na=(e,t)=>n=>{if(n.pos[0]===-1)return;n.linePos=n.pos.map(a=>t.linePos(a));let{line:o,col:r}=n.linePos[0];n.message+=` at line ${o}, column ${r}`;let i=r-1,s=e.substring(t.lineStarts[o-1],t.lineStarts[o]).replace(/[\n\r]+$/,"");if(i>=60&&s.length>80){let a=Math.min(i-39,s.length-79);s="\u2026"+s.substring(a),i-=a-1}if(s.length>80&&(s=s.substring(0,79)+"\u2026"),o>1&&/^ *$/.test(s.substring(0,i))){let a=e.substring(t.lineStarts[o-2],t.lineStarts[o-1]);a.length>80&&(a=a.substring(0,79)+`\u2026
`),s=a+s}if(/[^ ]/.test(s)){let a=1,l=n.linePos[1];l?.line===o&&l.col>r&&(a=Math.max(1,Math.min(l.col-r,80-i)));let c=" ".repeat(i)+"^".repeat(a);n.message+=`:

${s}
${c}
`}};function Dt(e,{flow:t,indicator:n,next:o,offset:r,onError:i,parentIndent:s,startOnNewline:a}){let l=!1,c=a,u=a,f="",d="",m=!1,b=!1,g=null,w=null,x=null,S=null,y=null,v=null,_=null;for(let E of e)switch(b&&(E.type!=="space"&&E.type!=="newline"&&E.type!=="comma"&&i(E.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),b=!1),g&&(c&&E.type!=="comment"&&E.type!=="newline"&&i(g,"TAB_AS_INDENT","Tabs are not allowed as indentation"),g=null),E.type){case"space":!t&&(n!=="doc-start"||o?.type!=="flow-collection")&&E.source.includes("	")&&(g=E),u=!0;break;case"comment":{u||i(E,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let T=E.source.substring(1)||" ";f?f+=d+T:f=T,d="",c=!1;break}case"newline":c?f?f+=E.source:(!v||n!=="seq-item-ind")&&(l=!0):d+=E.source,c=!0,m=!0,(w||x)&&(S=E),u=!0;break;case"anchor":w&&i(E,"MULTIPLE_ANCHORS","A node can have at most one anchor"),E.source.endsWith(":")&&i(E.offset+E.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),w=E,_??(_=E.offset),c=!1,u=!1,b=!0;break;case"tag":{x&&i(E,"MULTIPLE_TAGS","A node can have at most one tag"),x=E,_??(_=E.offset),c=!1,u=!1,b=!0;break}case n:(w||x)&&i(E,"BAD_PROP_ORDER",`Anchors and tags must be after the ${E.source} indicator`),v&&i(E,"UNEXPECTED_TOKEN",`Unexpected ${E.source} in ${t??"collection"}`),v=E,c=n==="seq-item-ind"||n==="explicit-key-ind",u=!1;break;case"comma":if(t){y&&i(E,"UNEXPECTED_TOKEN",`Unexpected , in ${t}`),y=E,c=!1,u=!1;break}default:i(E,"UNEXPECTED_TOKEN",`Unexpected ${E.type} token`),c=!1,u=!1}let N=e[e.length-1],A=N?N.offset+N.source.length:r;return b&&o&&o.type!=="space"&&o.type!=="newline"&&o.type!=="comma"&&(o.type!=="scalar"||o.source!=="")&&i(o.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),g&&(c&&g.indent<=s||o?.type==="block-map"||o?.type==="block-seq")&&i(g,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:y,found:v,spaceBefore:l,comment:f,hasNewline:m,anchor:w,tag:x,newlineAfterProp:S,end:A,start:_??A}}function rn(e){if(!e)return null;switch(e.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(e.source.includes(`
`))return!0;if(e.end){for(let t of e.end)if(t.type==="newline")return!0}return!1;case"flow-collection":for(let t of e.items){for(let n of t.start)if(n.type==="newline")return!0;if(t.sep){for(let n of t.sep)if(n.type==="newline")return!0}if(rn(t.key)||rn(t.value))return!0}return!1;default:return!0}}function Zo(e,t,n){if(t?.type==="flow-collection"){let o=t.end[0];o.indent===e&&(o.source==="]"||o.source==="}")&&rn(t)&&n(o,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function bi(e,t,n){let{uniqueKeys:o}=e.options;if(o===!1)return!1;let r=typeof o=="function"?o:(i,s)=>i===s||ce(i)&&ce(s)&&i.value===s.value;return t.some(i=>r(i.key,n))}var mc="All mapping items must start at the same column";function gc({composeNode:e,composeEmptyNode:t},n,o,r,i){let s=i?.nodeClass??Ie,a=new s(n.schema);n.atRoot&&(n.atRoot=!1);let l=o.offset,c=null;for(let u of o.items){let{start:f,key:d,sep:m,value:b}=u,g=Dt(f,{indicator:"explicit-key-ind",next:d??m?.[0],offset:l,onError:r,parentIndent:o.indent,startOnNewline:!0}),w=!g.found;if(w){if(d&&(d.type==="block-seq"?r(l,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in d&&d.indent!==o.indent&&r(l,"BAD_INDENT",mc)),!g.anchor&&!g.tag&&!m){c=g.end,g.comment&&(a.comment?a.comment+=`
`+g.comment:a.comment=g.comment);continue}(g.newlineAfterProp||rn(d))&&r(d??f[f.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else g.found?.indent!==o.indent&&r(l,"BAD_INDENT",mc);n.atKey=!0;let x=g.end,S=d?e(n,d,g,r):t(n,x,f,null,g,r);n.schema.compat&&Zo(o.indent,d,r),n.atKey=!1,bi(n,a.items,S)&&r(x,"DUPLICATE_KEY","Map keys must be unique");let y=Dt(m??[],{indicator:"map-value-ind",next:b,offset:S.range[2],onError:r,parentIndent:o.indent,startOnNewline:!d||d.type==="block-scalar"});if(l=y.end,y.found){w&&(b?.type==="block-map"&&!y.hasNewline&&r(l,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),n.options.strict&&g.start<y.found.offset-1024&&r(S.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));let v=b?e(n,b,y,r):t(n,l,m,null,y,r);n.schema.compat&&Zo(o.indent,b,r),l=v.range[2];let _=new Ee(S,v);n.options.keepSourceTokens&&(_.srcToken=u),a.items.push(_)}else{w&&r(S.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),y.comment&&(S.comment?S.comment+=`
`+y.comment:S.comment=y.comment);let v=new Ee(S);n.options.keepSourceTokens&&(v.srcToken=u),a.items.push(v)}}return c&&c<l&&r(c,"IMPOSSIBLE","Map comment with trailing content"),a.range=[o.offset,l,c??l],a}function yc({composeNode:e,composeEmptyNode:t},n,o,r,i){let s=i?.nodeClass??He,a=new s(n.schema);n.atRoot&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let l=o.offset,c=null;for(let{start:u,value:f}of o.items){let d=Dt(u,{indicator:"seq-item-ind",next:f,offset:l,onError:r,parentIndent:o.indent,startOnNewline:!0});if(!d.found)if(d.anchor||d.tag||f)f?.type==="block-seq"?r(d.end,"BAD_INDENT","All sequence items must start at the same column"):r(l,"MISSING_CHAR","Sequence item without - indicator");else{c=d.end,d.comment&&(a.comment=d.comment);continue}let m=f?e(n,f,d,r):t(n,d.end,u,null,d,r);n.schema.compat&&Zo(o.indent,f,r),l=m.range[2],a.items.push(m)}return a.range=[o.offset,l,c??l],a}function Ot(e,t,n,o){let r="";if(e){let i=!1,s="";for(let a of e){let{source:l,type:c}=a;switch(c){case"space":i=!0;break;case"comment":{n&&!i&&o(a,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let u=l.substring(1)||" ";r?r+=s+u:r=u,s="";break}case"newline":r&&(s+=l),i=!0;break;default:o(a,"UNEXPECTED_TOKEN",`Unexpected ${c} at node end`)}t+=l.length}}return{comment:r,offset:t}}var oa="Block collections are not allowed within flow collections",ra=e=>e&&(e.type==="block-map"||e.type==="block-seq");function bc({composeNode:e,composeEmptyNode:t},n,o,r,i){let s=o.start.source==="{",a=s?"flow map":"flow sequence",l=i?.nodeClass??(s?Ie:He),c=new l(n.schema);c.flow=!0;let u=n.atRoot;u&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let f=o.offset+o.start.source.length;for(let w=0;w<o.items.length;++w){let x=o.items[w],{start:S,key:y,sep:v,value:_}=x,N=Dt(S,{flow:a,indicator:"explicit-key-ind",next:y??v?.[0],offset:f,onError:r,parentIndent:o.indent,startOnNewline:!1});if(!N.found){if(!N.anchor&&!N.tag&&!v&&!_){w===0&&N.comma?r(N.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`):w<o.items.length-1&&r(N.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${a}`),N.comment&&(c.comment?c.comment+=`
`+N.comment:c.comment=N.comment),f=N.end;continue}!s&&n.options.strict&&rn(y)&&r(y,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(w===0)N.comma&&r(N.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`);else if(N.comma||r(N.start,"MISSING_CHAR",`Missing , between ${a} items`),N.comment){let A="";e:for(let E of S)switch(E.type){case"comma":case"space":break;case"comment":A=E.source.substring(1);break e;default:break e}if(A){let E=c.items[c.items.length-1];pe(E)&&(E=E.value??E.key),E.comment?E.comment+=`
`+A:E.comment=A,N.comment=N.comment.substring(A.length+1)}}if(!s&&!v&&!N.found){let A=_?e(n,_,N,r):t(n,N.end,v,null,N,r);c.items.push(A),f=A.range[2],ra(_)&&r(A.range,"BLOCK_IN_FLOW",oa)}else{n.atKey=!0;let A=N.end,E=y?e(n,y,N,r):t(n,A,S,null,N,r);ra(y)&&r(E.range,"BLOCK_IN_FLOW",oa),n.atKey=!1;let T=Dt(v??[],{flow:a,indicator:"map-value-ind",next:_,offset:E.range[2],onError:r,parentIndent:o.indent,startOnNewline:!1});if(T.found){if(!s&&!N.found&&n.options.strict){if(v)for(let V of v){if(V===T.found)break;if(V.type==="newline"){r(V,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}N.start<T.found.offset-1024&&r(T.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else _&&("source"in _&&_.source?.[0]===":"?r(_,"MISSING_CHAR",`Missing space after : in ${a}`):r(T.start,"MISSING_CHAR",`Missing , or : between ${a} items`));let Y=_?e(n,_,T,r):T.found?t(n,T.end,v,null,T,r):null;Y?ra(_)&&r(Y.range,"BLOCK_IN_FLOW",oa):T.comment&&(E.comment?E.comment+=`
`+T.comment:E.comment=T.comment);let H=new Ee(E,Y);if(n.options.keepSourceTokens&&(H.srcToken=x),s){let V=c;bi(n,V.items,E)&&r(A,"DUPLICATE_KEY","Map keys must be unique"),V.items.push(H)}else{let V=new Ie(n.schema);V.flow=!0,V.items.push(H);let K=(Y??E).range;V.range=[E.range[0],K[1],K[2]],c.items.push(V)}f=Y?Y.range[2]:T.end}}let d=s?"}":"]",[m,...b]=o.end,g=f;if(m?.source===d)g=m.offset+m.source.length;else{let w=a[0].toUpperCase()+a.substring(1),x=u?`${w} must end with a ${d}`:`${w} in block collection must be sufficiently indented and end with a ${d}`;r(f,u?"MISSING_CHAR":"BAD_INDENT",x),m&&m.source.length!==1&&b.unshift(m)}if(b.length>0){let w=Ot(b,g,n.options.strict,r);w.comment&&(c.comment?c.comment+=`
`+w.comment:c.comment=w.comment),c.range=[o.offset,g,w.offset]}else c.range=[o.offset,g,g];return c}function ia(e,t,n,o,r,i){let s=n.type==="block-map"?gc(e,t,n,o,i):n.type==="block-seq"?yc(e,t,n,o,i):bc(e,t,n,o,i),a=s.constructor;return r==="!"||r===a.tagName?(s.tag=a.tagName,s):(r&&(s.tag=r),s)}function wc(e,t,n,o,r){let i=o.tag,s=i?t.directives.tagName(i.source,d=>r(i,"TAG_RESOLVE_FAILED",d)):null;if(n.type==="block-seq"){let{anchor:d,newlineAfterProp:m}=o,b=d&&i?d.offset>i.offset?d:i:d??i;b&&(!m||m.offset<b.offset)&&r(b,"MISSING_CHAR","Missing newline after block sequence props")}let a=n.type==="block-map"?"map":n.type==="block-seq"?"seq":n.start.source==="{"?"map":"seq";if(!i||!s||s==="!"||s===Ie.tagName&&a==="map"||s===He.tagName&&a==="seq")return ia(e,t,n,r,s);let l=t.schema.tags.find(d=>d.tag===s&&d.collection===a);if(!l){let d=t.schema.knownTags[s];if(d?.collection===a)t.schema.tags.push(Object.assign({},d,{default:!1})),l=d;else return d?r(i,"BAD_COLLECTION_TYPE",`${d.tag} used for ${a} collection, but expects ${d.collection??"scalar"}`,!0):r(i,"TAG_RESOLVE_FAILED",`Unresolved tag: ${s}`,!0),ia(e,t,n,r,s)}let c=ia(e,t,n,r,s,l),u=l.resolve?.(c,d=>r(i,"TAG_RESOLVE_FAILED",d),t.options)??c,f=he(u)?u:new J(u);return f.range=c.range,f.tag=s,l?.format&&(f.format=l.format),f}function sa(e,t,n){let o=t.offset,r=th(t,e.options.strict,n);if(!r)return{value:"",type:null,comment:"",range:[o,o,o]};let i=r.mode===">"?J.BLOCK_FOLDED:J.BLOCK_LITERAL,s=t.source?nh(t.source):[],a=s.length;for(let g=s.length-1;g>=0;--g){let w=s[g][1];if(w===""||w==="\r")a=g;else break}if(a===0){let g=r.chomp==="+"&&s.length>0?`
`.repeat(Math.max(1,s.length-1)):"",w=o+r.length;return t.source&&(w+=t.source.length),{value:g,type:i,comment:r.comment,range:[o,w,w]}}let l=t.indent+r.indent,c=t.offset+r.length,u=0;for(let g=0;g<a;++g){let[w,x]=s[g];if(x===""||x==="\r")r.indent===0&&w.length>l&&(l=w.length);else{w.length<l&&n(c+w.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),r.indent===0&&(l=w.length),u=g,l===0&&!e.atRoot&&n(c,"BAD_INDENT","Block scalar values in collections must be indented");break}c+=w.length+x.length+1}for(let g=s.length-1;g>=a;--g)s[g][0].length>l&&(a=g+1);let f="",d="",m=!1;for(let g=0;g<u;++g)f+=s[g][0].slice(l)+`
`;for(let g=u;g<a;++g){let[w,x]=s[g];c+=w.length+x.length+1;let S=x[x.length-1]==="\r";if(S&&(x=x.slice(0,-1)),x&&w.length<l){let v=`Block scalar lines must not be less indented than their ${r.indent?"explicit indentation indicator":"first line"}`;n(c-x.length-(S?2:1),"BAD_INDENT",v),w=""}i===J.BLOCK_LITERAL?(f+=d+w.slice(l)+x,d=`
`):w.length>l||x[0]==="	"?(d===" "?d=`
`:!m&&d===`
`&&(d=`

`),f+=d+w.slice(l)+x,d=`
`,m=!0):x===""?d===`
`?f+=`
`:d=`
`:(f+=d+x,d=" ",m=!1)}switch(r.chomp){case"-":break;case"+":for(let g=a;g<s.length;++g)f+=`
`+s[g][0].slice(l);f[f.length-1]!==`
`&&(f+=`
`);break;default:f+=`
`}let b=o+r.length+t.source.length;return{value:f,type:i,comment:r.comment,range:[o,b,b]}}function th({offset:e,props:t},n,o){if(t[0].type!=="block-scalar-header")return o(t[0],"IMPOSSIBLE","Block scalar header not found"),null;let{source:r}=t[0],i=r[0],s=0,a="",l=-1;for(let d=1;d<r.length;++d){let m=r[d];if(!a&&(m==="-"||m==="+"))a=m;else{let b=Number(m);!s&&b?s=b:l===-1&&(l=e+d)}}l!==-1&&o(l,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${r}`);let c=!1,u="",f=r.length;for(let d=1;d<t.length;++d){let m=t[d];switch(m.type){case"space":c=!0;case"newline":f+=m.source.length;break;case"comment":n&&!c&&o(m,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),f+=m.source.length,u=m.source.substring(1);break;case"error":o(m,"UNEXPECTED_TOKEN",m.message),f+=m.source.length;break;default:{let b=`Unexpected token in block scalar header: ${m.type}`;o(m,"UNEXPECTED_TOKEN",b);let g=m.source;g&&typeof g=="string"&&(f+=g.length)}}}return{mode:i,indent:s,chomp:a,comment:u,length:f}}function nh(e){let t=e.split(/\n( *)/),n=t[0],o=n.match(/^( *)/),i=[o?.[1]?[o[1],n.slice(o[1].length)]:["",n]];for(let s=1;s<t.length;s+=2)i.push([t[s],t[s+1]]);return i}function aa(e,t,n){let{offset:o,type:r,source:i,end:s}=e,a,l,c=(d,m,b)=>n(o+d,m,b);switch(r){case"scalar":a=J.PLAIN,l=oh(i,c);break;case"single-quoted-scalar":a=J.QUOTE_SINGLE,l=rh(i,c);break;case"double-quoted-scalar":a=J.QUOTE_DOUBLE,l=ih(i,c);break;default:return n(e,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${r}`),{value:"",type:null,comment:"",range:[o,o+i.length,o+i.length]}}let u=o+i.length,f=Ot(s,u,t,n);return{value:l,type:a,comment:f.comment,range:[o,u,f.offset]}}function oh(e,t){let n="";switch(e[0]){case"	":n="a tab character";break;case",":n="flow indicator character ,";break;case"%":n="directive indicator character %";break;case"|":case">":{n=`block scalar indicator ${e[0]}`;break}case"@":case"`":{n=`reserved character ${e[0]}`;break}}return n&&t(0,"BAD_SCALAR_START",`Plain value cannot start with ${n}`),xc(e)}function rh(e,t){return(e[e.length-1]!=="'"||e.length===1)&&t(e.length,"MISSING_CHAR","Missing closing 'quote"),xc(e.slice(1,-1)).replace(/''/g,"'")}function xc(e){let t=/(.*?)\r?\n/sy,n=t.exec(e);if(!n)return e;let o,r;try{o=new RegExp("(?<![ 	])[ 	]+$"),r=new RegExp("^[ 	]+|(?<![ 	])[ 	]+$","g")}catch{o=/[ \t]+$/,r=/^[ \t]+|[ \t]+$/g}let i=n[1].replace(o,""),s=" ",a=t.lastIndex;for(;n=t.exec(e);){let c=n[1].replace(r,"");c===""?s===`
`?i+=s:s=`
`:(i+=s+c,s=" "),a=t.lastIndex}let l=/[ \t]*(.*)/sy;return l.lastIndex=a,n=l.exec(e),i+s+(n?.[1]??"")}function ih(e,t){let n="";for(let o=1;o<e.length-1;++o){let r=e[o];if(!(r==="\r"&&e[o+1]===`
`))if(r===`
`){let{fold:i,offset:s}=sh(e,o);n+=i,o=s}else if(r==="\\"){let i=e[++o],s=ah[i];if(s)n+=s;else if(i===`
`)for(i=e[o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="\r"&&e[o+1]===`
`)for(i=e[++o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="x"||i==="u"||i==="U"){let a=i==="x"?2:i==="u"?4:8;n+=lh(e,o+1,a,t),o+=a}else{let a=e.substr(o-1,2);t(o-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),n+=a}}else if(r===" "||r==="	"){let i=o,s=e[o+1];for(;s===" "||s==="	";)s=e[++o+1];s!==`
`&&!(s==="\r"&&e[o+2]===`
`)&&(n+=o>i?e.slice(i,o+1):r)}else n+=r}return(e[e.length-1]!=='"'||e.length===1)&&t(e.length,"MISSING_CHAR",'Missing closing "quote'),n}function sh(e,t){let n="",o=e[t+1];for(;(o===" "||o==="	"||o===`
`||o==="\r")&&!(o==="\r"&&e[t+2]!==`
`);)o===`
`&&(n+=`
`),t+=1,o=e[t+1];return n||(n=" "),{fold:n,offset:t}}var ah={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"\x85",_:"\xA0",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function lh(e,t,n,o){let r=e.substr(t,n),s=r.length===n&&/^[0-9a-fA-F]+$/.test(r)?parseInt(r,16):NaN;try{return String.fromCodePoint(s)}catch{let a=e.substr(t-2,n+2);return o(t-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),a}}function la(e,t,n,o){let{value:r,type:i,comment:s,range:a}=t.type==="block-scalar"?sa(e,t,o):aa(t,e.options.strict,o),l=n?e.directives.tagName(n.source,f=>o(n,"TAG_RESOLVE_FAILED",f)):null,c;e.options.stringKeys&&e.atKey?c=e.schema[Qe]:l?c=ch(e.schema,r,l,n,o):t.type==="scalar"?c=dh(e,r,t,o):c=e.schema[Qe];let u;try{let f=c.resolve(r,d=>o(n??t,"TAG_RESOLVE_FAILED",d),e.options);u=ce(f)?f:new J(f)}catch(f){let d=f instanceof Error?f.message:String(f);o(n??t,"TAG_RESOLVE_FAILED",d),u=new J(r)}return u.range=a,u.source=r,i&&(u.type=i),l&&(u.tag=l),c.format&&(u.format=c.format),s&&(u.comment=s),u}function ch(e,t,n,o,r){if(n==="!")return e[Qe];let i=[];for(let a of e.tags)if(!a.collection&&a.tag===n)if(a.default&&a.test)i.push(a);else return a;for(let a of i)if(a.test?.test(t))return a;let s=e.knownTags[n];return s&&!s.collection?(e.tags.push(Object.assign({},s,{default:!1,test:void 0})),s):(r(o,"TAG_RESOLVE_FAILED",`Unresolved tag: ${n}`,n!=="tag:yaml.org,2002:str"),e[Qe])}function dh({atKey:e,directives:t,schema:n},o,r,i){let s=n.tags.find(a=>(a.default===!0||e&&a.default==="key")&&a.test?.test(o))||n[Qe];if(n.compat){let a=n.compat.find(l=>l.default&&l.test?.test(o))??n[Qe];if(s.tag!==a.tag){let l=t.tagString(s.tag),c=t.tagString(a.tag),u=`Value may be parsed as either ${l} or ${c}`;i(r,"TAG_RESOLVE_FAILED",u,!0)}}return s}function vc(e,t,n){if(t){n??(n=t.length);for(let o=n-1;o>=0;--o){let r=t[o];switch(r.type){case"space":case"comment":case"newline":e-=r.source.length;continue}for(r=t[++o];r?.type==="space";)e+=r.source.length,r=t[++o];break}}return e}var uh={composeNode:ca,composeEmptyNode:wi};function ca(e,t,n,o){let r=e.atKey,{spaceBefore:i,comment:s,anchor:a,tag:l}=n,c,u=!0;switch(t.type){case"alias":c=fh(e,t,o),(a||l)&&o(t,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":c=la(e,t,l,o),a&&(c.anchor=a.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{c=wc(uh,e,t,n,o),a&&(c.anchor=a.source.substring(1))}catch(f){let d=f instanceof Error?f.message:String(f);o(t,"RESOURCE_EXHAUSTION",d)}break;default:{let f=t.type==="error"?t.message:`Unsupported token (type: ${t.type})`;o(t,"UNEXPECTED_TOKEN",f),u=!1}}return c??(c=wi(e,t.offset,void 0,null,n,o)),a&&c.anchor===""&&o(a,"BAD_ALIAS","Anchor cannot be an empty string"),r&&e.options.stringKeys&&(!ce(c)||typeof c.value!="string"||c.tag&&c.tag!=="tag:yaml.org,2002:str")&&o(l??t,"NON_STRING_KEY","With stringKeys, all keys must be strings"),i&&(c.spaceBefore=!0),s&&(t.type==="scalar"&&t.source===""?c.comment=s:c.commentBefore=s),e.options.keepSourceTokens&&u&&(c.srcToken=t),c}function wi(e,t,n,o,{spaceBefore:r,comment:i,anchor:s,tag:a,end:l},c){let u={type:"scalar",offset:vc(t,n,o),indent:-1,source:""},f=la(e,u,a,c);return s&&(f.anchor=s.source.substring(1),f.anchor===""&&c(s,"BAD_ALIAS","Anchor cannot be an empty string")),r&&(f.spaceBefore=!0),i&&(f.comment=i,f.range[2]=l),f}function fh({options:e},{offset:t,source:n,end:o},r){let i=new Bt(n.substring(1));i.source===""&&r(t,"BAD_ALIAS","Alias cannot be an empty string"),i.source.endsWith(":")&&r(t+n.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);let s=t+n.length,a=Ot(o,s,e.strict,r);return i.range=[t,s,a.offset],a.comment&&(i.comment=a.comment),i}function kc(e,t,{offset:n,start:o,value:r,end:i},s){let a=Object.assign({_directives:t},e),l=new on(void 0,a),c={atKey:!1,atRoot:!0,directives:l.directives,options:l.options,schema:l.schema},u=Dt(o,{indicator:"doc-start",next:r??i?.[0],offset:n,onError:s,parentIndent:0,startOnNewline:!0});u.found&&(l.directives.docStart=!0,r&&(r.type==="block-map"||r.type==="block-seq")&&!u.hasNewline&&s(u.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),l.contents=r?ca(c,r,u,s):wi(c,u.end,o,null,u,s);let f=l.contents.range[2],d=Ot(i,f,!1,s);return d.comment&&(l.comment=d.comment),l.range=[n,f,d.offset],l}function Qo(e){if(typeof e=="number")return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:t,source:n}=e;return[t,t+(typeof n=="string"?n.length:1)]}function Sc(e){let t="",n=!1,o=!1;for(let r=0;r<e.length;++r){let i=e[r];switch(i[0]){case"#":t+=(t===""?"":o?`

`:`
`)+(i.substring(1)||" "),n=!0,o=!1;break;case"%":e[r+1]?.[0]!=="#"&&(r+=1),n=!1;break;default:n||(o=!0),n=!1}}return{comment:t,afterEmptyLine:o}}var Jo=class{constructor(t={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(n,o,r,i)=>{let s=Qo(n);i?this.warnings.push(new Go(s,o,r)):this.errors.push(new yt(s,o,r))},this.directives=new It({version:t.version||"1.2"}),this.options=t}decorate(t,n){let{comment:o,afterEmptyLine:r}=Sc(this.prelude);if(o){let i=t.contents;if(n)t.comment=t.comment?`${t.comment}
${o}`:o;else if(r||t.directives.docStart||!i)t.commentBefore=o;else if(be(i)&&!i.flow&&i.items.length>0){let s=i.items[0];pe(s)&&(s=s.key);let a=s.commentBefore;s.commentBefore=a?`${o}
${a}`:o}else{let s=i.commentBefore;i.commentBefore=s?`${o}
${s}`:o}}if(n){for(let i=0;i<this.errors.length;++i)t.errors.push(this.errors[i]);for(let i=0;i<this.warnings.length;++i)t.warnings.push(this.warnings[i])}else t.errors=this.errors,t.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:Sc(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(t,n=!1,o=-1){for(let r of t)yield*this.next(r);yield*this.end(n,o)}*next(t){switch(t.type){case"directive":this.directives.add(t.source,(n,o,r)=>{let i=Qo(t);i[0]+=n,this.onError(i,"BAD_DIRECTIVE",o,r)}),this.prelude.push(t.source),this.atDirectives=!0;break;case"document":{let n=kc(this.options,this.directives,t,this.onError);this.atDirectives&&!n.directives.docStart&&this.onError(t,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(n,!1),this.doc&&(yield this.doc),this.doc=n,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(t.source);break;case"error":{let n=t.source?`${t.message}: ${JSON.stringify(t.source)}`:t.message,o=new yt(Qo(t),"UNEXPECTED_TOKEN",n);this.atDirectives||!this.doc?this.errors.push(o):this.doc.errors.push(o);break}case"doc-end":{if(!this.doc){let o="Unexpected doc-end without preceding document";this.errors.push(new yt(Qo(t),"UNEXPECTED_TOKEN",o));break}this.doc.directives.docEnd=!0;let n=Ot(t.end,t.offset+t.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),n.comment){let o=this.doc.comment;this.doc.comment=o?`${o}
${n.comment}`:n.comment}this.doc.range[2]=n.offset;break}default:this.errors.push(new yt(Qo(t),"UNEXPECTED_TOKEN",`Unsupported token ${t.type}`))}}*end(t=!1,n=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(t){let o=Object.assign({_directives:this.directives},this.options),r=new on(void 0,o);this.atDirectives&&this.onError(n,"MISSING_CHAR","Missing directives-end indicator line"),r.range=[0,n,n],this.decorate(r,!1),yield r}}};var da=Symbol("break visit"),ph=Symbol("skip children"),Nc=Symbol("remove item");function vn(e,t){"type"in e&&e.type==="document"&&(e={start:e.start,value:e.value}),_c(Object.freeze([]),e,t)}vn.BREAK=da;vn.SKIP=ph;vn.REMOVE=Nc;vn.itemAtPath=(e,t)=>{let n=e;for(let[o,r]of t){let i=n?.[o];if(i&&"items"in i)n=i.items[r];else return}return n};vn.parentCollection=(e,t)=>{let n=vn.itemAtPath(e,t.slice(0,-1)),o=t[t.length-1][0],r=n?.[o];if(r&&"items"in r)return r;throw new Error("Parent collection not found")};function _c(e,t,n){let o=n(t,e);if(typeof o=="symbol")return o;for(let r of["key","value"]){let i=t[r];if(i&&"items"in i){for(let s=0;s<i.items.length;++s){let a=_c(Object.freeze(e.concat([[r,s]])),i.items[s],n);if(typeof a=="number")s=a-1;else{if(a===da)return da;a===Nc&&(i.items.splice(s,1),s-=1)}}typeof o=="function"&&r==="key"&&(o=o(t,e))}}return typeof o=="function"?o(t,e):o}var ua="\uFEFF",fa="",pa="",xi="";function Ec(e){switch(e){case ua:return"byte-order-mark";case fa:return"doc-mode";case pa:return"flow-error-end";case xi:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(e[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function bt(e){switch(e){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}var Cc=new Set("0123456789ABCDEFabcdef"),mh=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),vi=new Set(",[]{}"),gh=new Set(` ,[]{}
\r	`),ha=e=>!e||gh.has(e),er=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(t,n=!1){if(t){if(typeof t!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+t:t,this.lineEndPos=null}this.atEnd=!n;let o=this.next??"stream";for(;o&&(n||this.hasChars(1));)o=yield*this.parseNext(o)}atLineEnd(){let t=this.pos,n=this.buffer[t];for(;n===" "||n==="	";)n=this.buffer[++t];return!n||n==="#"||n===`
`?!0:n==="\r"?this.buffer[t+1]===`
`:!1}charAt(t){return this.buffer[this.pos+t]}continueScalar(t){let n=this.buffer[t];if(this.indentNext>0){let o=0;for(;n===" ";)n=this.buffer[++o+t];if(n==="\r"){let r=this.buffer[o+t+1];if(r===`
`||!r&&!this.atEnd)return t+o+1}return n===`
`||o>=this.indentNext||!n&&!this.atEnd?t+o:-1}if(n==="-"||n==="."){let o=this.buffer.substr(t,3);if((o==="---"||o==="...")&&bt(this.buffer[t+3]))return-1}return t}getLine(){let t=this.lineEndPos;return(typeof t!="number"||t!==-1&&t<this.pos)&&(t=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=t),t===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[t-1]==="\r"&&(t-=1),this.buffer.substring(this.pos,t))}hasChars(t){return this.pos+t<=this.buffer.length}setNext(t){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=t,null}peek(t){return this.buffer.substr(this.pos,t)}*parseNext(t){switch(t){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let t=this.getLine();if(t===null)return this.setNext("stream");if(t[0]===ua&&(yield*this.pushCount(1),t=t.substring(1)),t[0]==="%"){let n=t.length,o=t.indexOf("#");for(;o!==-1;){let i=t[o-1];if(i===" "||i==="	"){n=o-1;break}else o=t.indexOf("#",o+1)}for(;;){let i=t[n-1];if(i===" "||i==="	")n-=1;else break}let r=(yield*this.pushCount(n))+(yield*this.pushSpaces(!0));return yield*this.pushCount(t.length-r),this.pushNewline(),"stream"}if(this.atLineEnd()){let n=yield*this.pushSpaces(!0);return yield*this.pushCount(t.length-n),yield*this.pushNewline(),"stream"}return yield fa,yield*this.parseLineStart()}*parseLineStart(){let t=this.charAt(0);if(!t&&!this.atEnd)return this.setNext("line-start");if(t==="-"||t==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");let n=this.peek(3);if((n==="---"||n==="...")&&bt(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,n==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!bt(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[t,n]=this.peek(2);if(!n&&!this.atEnd)return this.setNext("block-start");if((t==="-"||t==="?"||t===":")&&bt(n)){let o=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=o,"block-start"}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);let t=this.getLine();if(t===null)return this.setNext("doc");let n=yield*this.pushIndicators();switch(t[n]){case"#":yield*this.pushCount(t.length-n);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(ha),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return n+=yield*this.parseBlockScalarHeader(),n+=yield*this.pushSpaces(!0),yield*this.pushCount(t.length-n),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let t,n,o=-1;do t=yield*this.pushNewline(),t>0?(n=yield*this.pushSpaces(!1),this.indentValue=o=n):n=0,n+=yield*this.pushSpaces(!0);while(t+n>0);let r=this.getLine();if(r===null)return this.setNext("flow");if((o!==-1&&o<this.indentNext&&r[0]!=="#"||o===0&&(r.startsWith("---")||r.startsWith("..."))&&bt(r[3]))&&!(o===this.indentNext-1&&this.flowLevel===1&&(r[0]==="]"||r[0]==="}")))return this.flowLevel=0,yield pa,yield*this.parseLineStart();let i=0;for(;r[i]===",";)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),r[i]){case void 0:return"flow";case"#":return yield*this.pushCount(r.length-i),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(ha),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{let s=this.charAt(1);if(this.flowKey||bt(s)||s===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let t=this.charAt(0),n=this.buffer.indexOf(t,this.pos+1);if(t==="'")for(;n!==-1&&this.buffer[n+1]==="'";)n=this.buffer.indexOf("'",n+2);else for(;n!==-1;){let i=0;for(;this.buffer[n-1-i]==="\\";)i+=1;if(i%2===0)break;n=this.buffer.indexOf('"',n+1)}let o=this.buffer.substring(0,n),r=o.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){let i=this.continueScalar(r+1);if(i===-1)break;r=o.indexOf(`
`,i)}r!==-1&&(n=r-(o[r-1]==="\r"?2:1))}if(n===-1){if(!this.atEnd)return this.setNext("quoted-scalar");n=this.buffer.length}return yield*this.pushToIndex(n+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let t=this.pos;for(;;){let n=this.buffer[++t];if(n==="+")this.blockScalarKeep=!0;else if(n>"0"&&n<="9")this.blockScalarIndent=Number(n)-1;else if(n!=="-")break}return yield*this.pushUntil(n=>bt(n)||n==="#")}*parseBlockScalar(){let t=this.pos-1,n=0,o;e:for(let i=this.pos;o=this.buffer[i];++i)switch(o){case" ":n+=1;break;case`
`:t=i,n=0;break;case"\r":{let s=this.buffer[i+1];if(!s&&!this.atEnd)return this.setNext("block-scalar");if(s===`
`)break}default:break e}if(!o&&!this.atEnd)return this.setNext("block-scalar");if(n>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=n:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let i=this.continueScalar(t+1);if(i===-1)break;t=this.buffer.indexOf(`
`,i)}while(t!==-1);if(t===-1){if(!this.atEnd)return this.setNext("block-scalar");t=this.buffer.length}}let r=t+1;for(o=this.buffer[r];o===" ";)o=this.buffer[++r];if(o==="	"){for(;o==="	"||o===" "||o==="\r"||o===`
`;)o=this.buffer[++r];t=r-1}else if(!this.blockScalarKeep)do{let i=t-1,s=this.buffer[i];s==="\r"&&(s=this.buffer[--i]);let a=i;for(;s===" ";)s=this.buffer[--i];if(s===`
`&&i>=this.pos&&i+1+n>a)t=i;else break}while(!0);return yield xi,yield*this.pushToIndex(t+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let t=this.flowLevel>0,n=this.pos-1,o=this.pos-1,r;for(;r=this.buffer[++o];)if(r===":"){let i=this.buffer[o+1];if(bt(i)||t&&vi.has(i))break;n=o}else if(bt(r)){let i=this.buffer[o+1];if(r==="\r"&&(i===`
`?(o+=1,r=`
`,i=this.buffer[o+1]):n=o),i==="#"||t&&vi.has(i))break;if(r===`
`){let s=this.continueScalar(o+1);if(s===-1)break;o=Math.max(o,s-2)}}else{if(t&&vi.has(r))break;n=o}return!r&&!this.atEnd?this.setNext("plain-scalar"):(yield xi,yield*this.pushToIndex(n+1,!0),t?"flow":"doc")}*pushCount(t){return t>0?(yield this.buffer.substr(this.pos,t),this.pos+=t,t):0}*pushToIndex(t,n){let o=this.buffer.slice(this.pos,t);return o?(yield o,this.pos+=o.length,o.length):(n&&(yield""),0)}*pushIndicators(){let t=0;e:for(;;){switch(this.charAt(0)){case"!":t+=yield*this.pushTag(),t+=yield*this.pushSpaces(!0);continue e;case"&":t+=yield*this.pushUntil(ha),t+=yield*this.pushSpaces(!0);continue e;case"-":case"?":case":":{let n=this.flowLevel>0,o=this.charAt(1);if(bt(o)||n&&vi.has(o)){n?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,t+=yield*this.pushCount(1),t+=yield*this.pushSpaces(!0);continue e}}}break e}return t}*pushTag(){if(this.charAt(1)==="<"){let t=this.pos+2,n=this.buffer[t];for(;!bt(n)&&n!==">";)n=this.buffer[++t];return yield*this.pushToIndex(n===">"?t+1:t,!1)}else{let t=this.pos+1,n=this.buffer[t];for(;n;)if(mh.has(n))n=this.buffer[++t];else if(n==="%"&&Cc.has(this.buffer[t+1])&&Cc.has(this.buffer[t+2]))n=this.buffer[t+=3];else break;return yield*this.pushToIndex(t,!1)}}*pushNewline(){let t=this.buffer[this.pos];return t===`
`?yield*this.pushCount(1):t==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(t){let n=this.pos-1,o;do o=this.buffer[++n];while(o===" "||t&&o==="	");let r=n-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=n),r}*pushUntil(t){let n=this.pos,o=this.buffer[n];for(;!t(o);)o=this.buffer[++n];return yield*this.pushToIndex(n,!1)}};var tr=class{constructor(){this.lineStarts=[],this.addNewLine=t=>this.lineStarts.push(t),this.linePos=t=>{let n=0,o=this.lineStarts.length;for(;n<o;){let i=n+o>>1;this.lineStarts[i]<t?n=i+1:o=i}if(this.lineStarts[n]===t)return{line:n+1,col:1};if(n===0)return{line:0,col:t};let r=this.lineStarts[n-1];return{line:n,col:t-r+1}}}};function sn(e,t){for(let n=0;n<e.length;++n)if(e[n].type===t)return!0;return!1}function Mc(e){for(let t=0;t<e.length;++t)switch(e[t].type){case"space":case"comment":case"newline":break;default:return t}return-1}function Ic(e){switch(e?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function ki(e){switch(e.type){case"document":return e.start;case"block-map":{let t=e.items[e.items.length-1];return t.sep??t.start}case"block-seq":return e.items[e.items.length-1].start;default:return[]}}function Zn(e){if(e.length===0)return[];let t=e.length;e:for(;--t>=0;)switch(e[t].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;e[++t]?.type==="space";);return e.splice(t,e.length)}function Si(e,t){if(t.length<1e5)Array.prototype.push.apply(e,t);else for(let n=0;n<t.length;++n)e.push(t[n])}function Ac(e){if(e.start.type==="flow-seq-start")for(let t of e.items)t.sep&&!t.value&&!sn(t.start,"explicit-key-ind")&&!sn(t.sep,"map-value-ind")&&(t.key&&(t.value=t.key),delete t.key,Ic(t.value)?t.value.end?Si(t.value.end,t.sep):t.value.end=t.sep:Si(t.start,t.sep),delete t.sep)}var nr=class{constructor(t){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new er,this.onNewLine=t}*parse(t,n=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let o of this.lexer.lex(t,n))yield*this.next(o);n||(yield*this.end())}*next(t){if(this.source=t,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=t.length;return}let n=Ec(t);if(n)if(n==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=n,yield*this.step(),n){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+t.length);break;case"space":this.atNewLine&&t[0]===" "&&(this.indent+=t.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=t.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=t.length}else{let o=`Not a YAML token: ${t}`;yield*this.pop({type:"error",offset:this.offset,message:o,source:t}),this.offset+=t.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let t=this.peek(1);if(this.type==="doc-end"&&t?.type!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!t)return yield*this.stream();switch(t.type){case"document":return yield*this.document(t);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(t);case"block-scalar":return yield*this.blockScalar(t);case"block-map":return yield*this.blockMap(t);case"block-seq":return yield*this.blockSequence(t);case"flow-collection":return yield*this.flowCollection(t);case"doc-end":return yield*this.documentEnd(t)}yield*this.pop()}peek(t){return this.stack[this.stack.length-t]}*pop(t){let n=t??this.stack.pop();if(!n)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield n;else{let o=this.peek(1);switch(n.type==="block-scalar"?n.indent="indent"in o?o.indent:0:n.type==="flow-collection"&&o.type==="document"&&(n.indent=0),n.type==="flow-collection"&&Ac(n),o.type){case"document":o.value=n;break;case"block-scalar":o.props.push(n);break;case"block-map":{let r=o.items[o.items.length-1];if(r.value){o.items.push({start:[],key:n,sep:[]}),this.onKeyLine=!0;return}else if(r.sep)r.value=n;else{Object.assign(r,{key:n,sep:[]}),this.onKeyLine=!r.explicitKey;return}break}case"block-seq":{let r=o.items[o.items.length-1];r.value?o.items.push({start:[],value:n}):r.value=n;break}case"flow-collection":{let r=o.items[o.items.length-1];!r||r.value?o.items.push({start:[],key:n,sep:[]}):r.sep?r.value=n:Object.assign(r,{key:n,sep:[]});return}default:yield*this.pop(),yield*this.pop(n)}if((o.type==="document"||o.type==="block-map"||o.type==="block-seq")&&(n.type==="block-map"||n.type==="block-seq")){let r=n.items[n.items.length-1];r&&!r.sep&&!r.value&&r.start.length>0&&Mc(r.start)===-1&&(n.indent===0||r.start.every(i=>i.type!=="comment"||i.indent<n.indent))&&(o.type==="document"?o.end=r.start:o.items.push({start:r.start}),n.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{let t={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&t.start.push(this.sourceToken),this.stack.push(t);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(t){if(t.value)return yield*this.lineEnd(t);switch(this.type){case"doc-start":{Mc(t.start)!==-1?(yield*this.pop(),yield*this.step()):t.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":t.start.push(this.sourceToken);return}let n=this.startBlockValue(t);n?this.stack.push(n):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(t){if(this.type==="map-value-ind"){let n=ki(this.peek(2)),o=Zn(n),r;t.end?(r=t.end,r.push(this.sourceToken),delete t.end):r=[this.sourceToken];let i={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:o,key:t,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(t)}*blockScalar(t){switch(this.type){case"space":case"comment":case"newline":t.props.push(this.sourceToken);return;case"scalar":if(t.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,n.value){let o="end"in n.value?n.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else if(n.sep)n.sep.push(this.sourceToken);else{if(this.atIndentedComment(n.start,t.indent)){let r=t.items[t.items.length-2]?.value?.end;if(Array.isArray(r)){Si(r,n.start),r.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return}if(this.indent>=t.indent){let o=!this.onKeyLine&&this.indent===t.indent,r=o&&(n.sep||n.explicitKey)&&this.type!=="seq-item-ind",i=[];if(r&&n.sep&&!n.value){let s=[];for(let a=0;a<n.sep.length;++a){let l=n.sep[a];switch(l.type){case"newline":s.push(a);break;case"space":break;case"comment":l.indent>t.indent&&(s.length=0);break;default:s.length=0}}s.length>=2&&(i=n.sep.splice(s[1]))}switch(this.type){case"anchor":case"tag":r||n.value?(i.push(this.sourceToken),t.items.push({start:i}),this.onKeyLine=!0):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"explicit-key-ind":!n.sep&&!n.explicitKey?(n.start.push(this.sourceToken),n.explicitKey=!0):r||n.value?(i.push(this.sourceToken),t.items.push({start:i,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(n.explicitKey)if(n.sep)if(n.value)t.items.push({start:[],key:null,sep:[this.sourceToken]});else if(sn(n.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(Ic(n.key)&&!sn(n.sep,"newline")){let s=Zn(n.start),a=n.key,l=n.sep;l.push(this.sourceToken),delete n.key,delete n.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:a,sep:l}]})}else i.length>0?n.sep=n.sep.concat(i,this.sourceToken):n.sep.push(this.sourceToken);else if(sn(n.start,"newline"))Object.assign(n,{key:null,sep:[this.sourceToken]});else{let s=Zn(n.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:null,sep:[this.sourceToken]}]})}else n.sep?n.value||r?t.items.push({start:i,key:null,sep:[this.sourceToken]}):sn(n.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let s=this.flowScalar(this.type);r||n.value?(t.items.push({start:i,key:s,sep:[]}),this.onKeyLine=!0):n.sep?this.stack.push(s):(Object.assign(n,{key:s,sep:[]}),this.onKeyLine=!0);return}default:{let s=this.startBlockValue(t);if(s){if(s.type==="block-seq"){if(!n.explicitKey&&n.sep&&!sn(n.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else o&&t.items.push({start:i});this.stack.push(s);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(n.value){let o="end"in n.value?n.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(n.start,t.indent)){let r=t.items[t.items.length-2]?.value?.end;if(Array.isArray(r)){Si(r,n.start),r.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return;case"anchor":case"tag":if(n.value||this.indent<=t.indent)break;n.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==t.indent)break;n.value||sn(n.start,"seq-item-ind")?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return}if(this.indent>t.indent){let o=this.startBlockValue(t);if(o){this.stack.push(o);return}}yield*this.pop(),yield*this.step()}*flowCollection(t){let n=t.items[t.items.length-1];if(this.type==="flow-error-end"){let o;do yield*this.pop(),o=this.peek(1);while(o?.type==="flow-collection")}else if(t.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!n||n.sep?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return;case"map-value-ind":!n||n.value?t.items.push({start:[],key:null,sep:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!n||n.value?t.items.push({start:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let r=this.flowScalar(this.type);!n||n.value?t.items.push({start:[],key:r,sep:[]}):n.sep?this.stack.push(r):Object.assign(n,{key:r,sep:[]});return}case"flow-map-end":case"flow-seq-end":t.end.push(this.sourceToken);return}let o=this.startBlockValue(t);o?this.stack.push(o):(yield*this.pop(),yield*this.step())}else{let o=this.peek(2);if(o.type==="block-map"&&(this.type==="map-value-ind"&&o.indent===t.indent||this.type==="newline"&&!o.items[o.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&o.type!=="flow-collection"){let r=ki(o),i=Zn(r);Ac(t);let s=t.end.splice(1,t.end.length);s.push(this.sourceToken);let a={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:i,key:t,sep:s}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=a}else yield*this.lineEnd(t)}}flowScalar(t){if(this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}return{type:t,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(t){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;let n=ki(t),o=Zn(n);return o.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;let n=ki(t),o=Zn(n);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(t,n){return this.type!=="comment"||this.indent<=n?!1:t.every(o=>o.type==="newline"||o.type==="space")}*documentEnd(t){this.type!=="doc-mode"&&(t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(t){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function yh(e){let t=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||t&&new tr||null,prettyErrors:t}}function Tc(e,t={}){let{lineCounter:n,prettyErrors:o}=yh(t),r=new nr(n?.addNewLine),i=new Jo(t),s=null;for(let a of i.compose(r.parse(e),!0,e.length))if(!s)s=a;else if(s.options.logLevel!=="silent"){s.errors.push(new yt(a.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return o&&n&&(s.errors.forEach(na(e,n)),s.warnings.forEach(na(e,n))),s}function ma(e,t,n){let o;typeof t=="function"?o=t:n===void 0&&t&&typeof t=="object"&&(n=t);let r=Tc(e,n);if(!r)return null;if(r.warnings.forEach(i=>ei(r.options.logLevel,i)),r.errors.length>0){if(r.options.logLevel!=="silent")throw r.errors[0];r.errors=[]}return r.toJS(Object.assign({reviver:o},n))}var $=require("react/jsx-runtime"),O=require("react");function Ce(e){if(typeof e=="string"||typeof e=="number")return""+e;let t="";if(Array.isArray(e))for(let n=0,o;n<e.length;n++)(o=Ce(e[n]))!==""&&(t+=(t&&" ")+o);else for(let n in e)e[n]&&(t+=(t&&" ")+n);return t}var wh={value:()=>{}};function kn(){for(var e=0,t=arguments.length,n={},o;e<t;++e){if(!(o=arguments[e]+"")||o in n||/[\s.]/.test(o))throw new Error("illegal type: "+o);n[o]=[]}return new Ni(n)}function Ni(e){this._=e}function xh(e,t){return e.trim().split(/^|\s+/).map(function(n){var o="",r=n.indexOf(".");if(r>=0&&(o=n.slice(r+1),n=n.slice(0,r)),n&&!t.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:o}})}Ni.prototype=kn.prototype={constructor:Ni,on:function(e,t){var n=this._,o=xh(e+"",n),r,i=-1,s=o.length;if(arguments.length<2){for(;++i<s;)if((r=(e=o[i]).type)&&(r=vh(n[r],e.name)))return r;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++i<s;)if(r=(e=o[i]).type)n[r]=Dc(n[r],e.name,t);else if(t==null)for(r in n)n[r]=Dc(n[r],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new Ni(e)},call:function(e,t){if((r=arguments.length-2)>0)for(var n=new Array(r),o=0,r,i;o<r;++o)n[o]=arguments[o+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],o=0,r=i.length;o<r;++o)i[o].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var o=this._[e],r=0,i=o.length;r<i;++r)o[r].value.apply(t,n)}};function vh(e,t){for(var n=0,o=e.length,r;n<o;++n)if((r=e[n]).name===t)return r.value}function Dc(e,t,n){for(var o=0,r=e.length;o<r;++o)if(e[o].name===t){e[o]=wh,e=e.slice(0,o).concat(e.slice(o+1));break}return n!=null&&e.push({name:t,value:n}),e}var ga="http://www.w3.org/1999/xhtml",Oc={svg:"http://www.w3.org/2000/svg",xhtml:ga,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function or(e){var t=e+="",n=t.indexOf(":");return n>=0&&(t=e.slice(0,n))!=="xmlns"&&(e=e.slice(n+1)),Oc.hasOwnProperty(t)?{space:Oc[t],local:e}:e}function kh(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===ga&&t.documentElement.namespaceURI===ga?t.createElement(e):t.createElementNS(n,e)}}function Sh(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function Pc(e){var t=or(e);return(t.local?Sh:kh)(t)}function Nh(){}function Ei(e){return e==null?Nh:function(){return this.querySelector(e)}}function _h(e){typeof e!="function"&&(e=Ei(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=new Array(s),l,c,u=0;u<s;++u)(l=i[u])&&(c=e.call(l,l.__data__,u,i))&&("__data__"in l&&(c.__data__=l.__data__),a[u]=c);return new Je(o,this._parents)}function Eh(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function Ch(){return[]}function ba(e){return e==null?Ch:function(){return this.querySelectorAll(e)}}function Mh(e){return function(){return Eh(e.apply(this,arguments))}}function Ah(e){typeof e=="function"?e=Mh(e):e=ba(e);for(var t=this._groups,n=t.length,o=[],r=[],i=0;i<n;++i)for(var s=t[i],a=s.length,l,c=0;c<a;++c)(l=s[c])&&(o.push(e.call(l,l.__data__,c,s)),r.push(l));return new Je(o,r)}function wa(e){return function(){return this.matches(e)}}function $c(e){return function(t){return t.matches(e)}}var Ih=Array.prototype.find;function Th(e){return function(){return Ih.call(this.children,e)}}function Dh(){return this.firstElementChild}function Oh(e){return this.select(e==null?Dh:Th(typeof e=="function"?e:$c(e)))}var Ph=Array.prototype.filter;function $h(){return Array.from(this.children)}function Lh(e){return function(){return Ph.call(this.children,e)}}function Rh(e){return this.selectAll(e==null?$h:Lh(typeof e=="function"?e:$c(e)))}function Hh(e){typeof e!="function"&&(e=wa(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=[],l,c=0;c<s;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&a.push(l);return new Je(o,this._parents)}function Lc(e){return new Array(e.length)}function zh(){return new Je(this._enter||this._groups.map(Lc),this._parents)}function _i(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}_i.prototype={constructor:_i,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function Bh(e){return function(){return e}}function Vh(e,t,n,o,r,i){for(var s=0,a,l=t.length,c=i.length;s<c;++s)(a=t[s])?(a.__data__=i[s],o[s]=a):n[s]=new _i(e,i[s]);for(;s<l;++s)(a=t[s])&&(r[s]=a)}function Kh(e,t,n,o,r,i,s){var a,l,c=new Map,u=t.length,f=i.length,d=new Array(u),m;for(a=0;a<u;++a)(l=t[a])&&(d[a]=m=s.call(l,l.__data__,a,t)+"",c.has(m)?r[a]=l:c.set(m,l));for(a=0;a<f;++a)m=s.call(e,i[a],a,i)+"",(l=c.get(m))?(o[a]=l,l.__data__=i[a],c.delete(m)):n[a]=new _i(e,i[a]);for(a=0;a<u;++a)(l=t[a])&&c.get(d[a])===l&&(r[a]=l)}function Fh(e){return e.__data__}function qh(e,t){if(!arguments.length)return Array.from(this,Fh);var n=t?Kh:Vh,o=this._parents,r=this._groups;typeof e!="function"&&(e=Bh(e));for(var i=r.length,s=new Array(i),a=new Array(i),l=new Array(i),c=0;c<i;++c){var u=o[c],f=r[c],d=f.length,m=Yh(e.call(u,u&&u.__data__,c,o)),b=m.length,g=a[c]=new Array(b),w=s[c]=new Array(b),x=l[c]=new Array(d);n(u,f,g,w,x,m,t);for(var S=0,y=0,v,_;S<b;++S)if(v=g[S]){for(S>=y&&(y=S+1);!(_=w[y])&&++y<b;);v._next=_||null}}return s=new Je(s,o),s._enter=a,s._exit=l,s}function Yh(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function Wh(){return new Je(this._exit||this._groups.map(Lc),this._parents)}function jh(e,t,n){var o=this.enter(),r=this,i=this.exit();return typeof e=="function"?(o=e(o),o&&(o=o.selection())):o=o.append(e+""),t!=null&&(r=t(r),r&&(r=r.selection())),n==null?i.remove():n(i),o&&r?o.merge(r).order():r}function Uh(e){for(var t=e.selection?e.selection():e,n=this._groups,o=t._groups,r=n.length,i=o.length,s=Math.min(r,i),a=new Array(r),l=0;l<s;++l)for(var c=n[l],u=o[l],f=c.length,d=a[l]=new Array(f),m,b=0;b<f;++b)(m=c[b]||u[b])&&(d[b]=m);for(;l<r;++l)a[l]=n[l];return new Je(a,this._parents)}function Xh(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var o=e[t],r=o.length-1,i=o[r],s;--r>=0;)(s=o[r])&&(i&&s.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(s,i),i=s);return this}function Gh(e){e||(e=Zh);function t(f,d){return f&&d?e(f.__data__,d.__data__):!f-!d}for(var n=this._groups,o=n.length,r=new Array(o),i=0;i<o;++i){for(var s=n[i],a=s.length,l=r[i]=new Array(a),c,u=0;u<a;++u)(c=s[u])&&(l[u]=c);l.sort(t)}return new Je(r,this._parents).order()}function Zh(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function Qh(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function Jh(){return Array.from(this)}function em(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,i=o.length;r<i;++r){var s=o[r];if(s)return s}return null}function tm(){let e=0;for(let t of this)++e;return e}function nm(){return!this.node()}function om(e){for(var t=this._groups,n=0,o=t.length;n<o;++n)for(var r=t[n],i=0,s=r.length,a;i<s;++i)(a=r[i])&&e.call(a,a.__data__,i,r);return this}function rm(e){return function(){this.removeAttribute(e)}}function im(e){return function(){this.removeAttributeNS(e.space,e.local)}}function sm(e,t){return function(){this.setAttribute(e,t)}}function am(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function lm(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function cm(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function dm(e,t){var n=or(e);if(arguments.length<2){var o=this.node();return n.local?o.getAttributeNS(n.space,n.local):o.getAttribute(n)}return this.each((t==null?n.local?im:rm:typeof t=="function"?n.local?cm:lm:n.local?am:sm)(n,t))}function Rc(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function um(e){return function(){this.style.removeProperty(e)}}function fm(e,t,n){return function(){this.style.setProperty(e,t,n)}}function pm(e,t,n){return function(){var o=t.apply(this,arguments);o==null?this.style.removeProperty(e):this.style.setProperty(e,o,n)}}function hm(e,t,n){return arguments.length>1?this.each((t==null?um:typeof t=="function"?pm:fm)(e,t,n??"")):Sn(this.node(),e)}function Sn(e,t){return e.style.getPropertyValue(t)||Rc(e).getComputedStyle(e,null).getPropertyValue(t)}function mm(e){return function(){delete this[e]}}function gm(e,t){return function(){this[e]=t}}function ym(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function bm(e,t){return arguments.length>1?this.each((t==null?mm:typeof t=="function"?ym:gm)(e,t)):this.node()[e]}function Hc(e){return e.trim().split(/^|\s+/)}function xa(e){return e.classList||new zc(e)}function zc(e){this._node=e,this._names=Hc(e.getAttribute("class")||"")}zc.prototype={add:function(e){var t=this._names.indexOf(e);t<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function Bc(e,t){for(var n=xa(e),o=-1,r=t.length;++o<r;)n.add(t[o])}function Vc(e,t){for(var n=xa(e),o=-1,r=t.length;++o<r;)n.remove(t[o])}function wm(e){return function(){Bc(this,e)}}function xm(e){return function(){Vc(this,e)}}function vm(e,t){return function(){(t.apply(this,arguments)?Bc:Vc)(this,e)}}function km(e,t){var n=Hc(e+"");if(arguments.length<2){for(var o=xa(this.node()),r=-1,i=n.length;++r<i;)if(!o.contains(n[r]))return!1;return!0}return this.each((typeof t=="function"?vm:t?wm:xm)(n,t))}function Sm(){this.textContent=""}function Nm(e){return function(){this.textContent=e}}function _m(e){return function(){var t=e.apply(this,arguments);this.textContent=t??""}}function Em(e){return arguments.length?this.each(e==null?Sm:(typeof e=="function"?_m:Nm)(e)):this.node().textContent}function Cm(){this.innerHTML=""}function Mm(e){return function(){this.innerHTML=e}}function Am(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??""}}function Im(e){return arguments.length?this.each(e==null?Cm:(typeof e=="function"?Am:Mm)(e)):this.node().innerHTML}function Tm(){this.nextSibling&&this.parentNode.appendChild(this)}function Dm(){return this.each(Tm)}function Om(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function Pm(){return this.each(Om)}function $m(e){var t=typeof e=="function"?e:Pc(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function Lm(){return null}function Rm(e,t){var n=typeof e=="function"?e:Pc(e),o=t==null?Lm:typeof t=="function"?t:Ei(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),o.apply(this,arguments)||null)})}function Hm(){var e=this.parentNode;e&&e.removeChild(this)}function zm(){return this.each(Hm)}function Bm(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Vm(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Km(e){return this.select(e?Vm:Bm)}function Fm(e){return arguments.length?this.property("__data__",e):this.node().__data__}function qm(e){return function(t){e.call(this,t,this.__data__)}}function Ym(e){return e.trim().split(/^|\s+/).map(function(t){var n="",o=t.indexOf(".");return o>=0&&(n=t.slice(o+1),t=t.slice(0,o)),{type:t,name:n}})}function Wm(e){return function(){var t=this.__on;if(t){for(var n=0,o=-1,r=t.length,i;n<r;++n)i=t[n],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):t[++o]=i;++o?t.length=o:delete this.__on}}}function jm(e,t,n){return function(){var o=this.__on,r,i=qm(t);if(o){for(var s=0,a=o.length;s<a;++s)if((r=o[s]).type===e.type&&r.name===e.name){this.removeEventListener(r.type,r.listener,r.options),this.addEventListener(r.type,r.listener=i,r.options=n),r.value=t;return}}this.addEventListener(e.type,i,n),r={type:e.type,name:e.name,value:t,listener:i,options:n},o?o.push(r):this.__on=[r]}}function Um(e,t,n){var o=Ym(e+""),r,i=o.length,s;if(arguments.length<2){var a=this.node().__on;if(a){for(var l=0,c=a.length,u;l<c;++l)for(r=0,u=a[l];r<i;++r)if((s=o[r]).type===u.type&&s.name===u.name)return u.value}return}for(a=t?jm:Wm,r=0;r<i;++r)this.each(a(o[r],t,n));return this}function Kc(e,t,n){var o=Rc(e),r=o.CustomEvent;typeof r=="function"?r=new r(t,n):(r=o.document.createEvent("Event"),n?(r.initEvent(t,n.bubbles,n.cancelable),r.detail=n.detail):r.initEvent(t,!1,!1)),e.dispatchEvent(r)}function Xm(e,t){return function(){return Kc(this,e,t)}}function Gm(e,t){return function(){return Kc(this,e,t.apply(this,arguments))}}function Zm(e,t){return this.each((typeof t=="function"?Gm:Xm)(e,t))}function*Qm(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,i=o.length,s;r<i;++r)(s=o[r])&&(yield s)}var Fc=[null];function Je(e,t){this._groups=e,this._parents=t}function Nn(){return new Je([[document.documentElement]],Fc)}function Jm(){return this}Je.prototype=Nn.prototype={constructor:Je,select:_h,selectAll:Ah,selectChild:Oh,selectChildren:Rh,filter:Hh,data:qh,enter:zh,exit:Wh,join:jh,merge:Uh,selection:Jm,order:Xh,sort:Gh,call:Qh,nodes:Jh,node:em,size:tm,empty:nm,each:om,attr:dm,style:hm,property:bm,classed:km,text:Em,html:Im,raise:Dm,lower:Pm,append:$m,insert:Rm,remove:zm,clone:Km,datum:Fm,on:Um,dispatch:Zm,[Symbol.iterator]:Qm};function Be(e){return typeof e=="string"?new Je([[document.querySelector(e)]],[document.documentElement]):new Je([[e]],Fc)}var eg=0;function tg(){return new ya}function ya(){this._="@"+(++eg).toString(36)}ya.prototype=tg.prototype={constructor:ya,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function ng(e){let t;for(;t=e.sourceEvent;)e=t;return e}function je(e,t){if(e=ng(e),t===void 0&&(t=e.currentTarget),t){var n=t.ownerSVGElement||t;if(n.createSVGPoint){var o=n.createSVGPoint();return o.x=e.clientX,o.y=e.clientY,o=o.matrixTransform(t.getScreenCTM().inverse()),[o.x,o.y]}if(t.getBoundingClientRect){var r=t.getBoundingClientRect();return[e.clientX-r.left-t.clientLeft,e.clientY-r.top-t.clientTop]}}return[e.pageX,e.pageY]}var og={passive:!1},rr={capture:!0,passive:!1};function va(e){e.stopImmediatePropagation()}function Qn(e){e.preventDefault(),e.stopImmediatePropagation()}function Sa(e){var t=e.document.documentElement,n=Be(e).on("dragstart.drag",Qn,rr);"onselectstart"in t?n.on("selectstart.drag",Qn,rr):(t.__noselect=t.style.MozUserSelect,t.style.MozUserSelect="none")}function Na(e,t){var n=e.document.documentElement,o=Be(e).on("dragstart.drag",null);t&&(o.on("click.drag",Qn,rr),setTimeout(function(){o.on("click.drag",null)},0)),"onselectstart"in n?o.on("selectstart.drag",null):(n.style.MozUserSelect=n.__noselect,delete n.__noselect)}var Ci=e=>()=>e;function ka(e,{sourceEvent:t,subject:n,target:o,identifier:r,active:i,x:s,y:a,dx:l,dy:c,dispatch:u}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},subject:{value:n,enumerable:!0,configurable:!0},target:{value:o,enumerable:!0,configurable:!0},identifier:{value:r,enumerable:!0,configurable:!0},active:{value:i,enumerable:!0,configurable:!0},x:{value:s,enumerable:!0,configurable:!0},y:{value:a,enumerable:!0,configurable:!0},dx:{value:l,enumerable:!0,configurable:!0},dy:{value:c,enumerable:!0,configurable:!0},_:{value:u}})}ka.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function rg(e){return!e.ctrlKey&&!e.button}function ig(){return this.parentNode}function sg(e,t){return t??{x:e.x,y:e.y}}function ag(){return navigator.maxTouchPoints||"ontouchstart"in this}function _a(){var e=rg,t=ig,n=sg,o=ag,r={},i=kn("start","drag","end"),s=0,a,l,c,u,f=0;function d(v){v.on("mousedown.drag",m).filter(o).on("touchstart.drag",w).on("touchmove.drag",x,og).on("touchend.drag touchcancel.drag",S).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function m(v,_){if(!(u||!e.call(this,v,_))){var N=y(this,t.call(this,v,_),v,_,"mouse");N&&(Be(v.view).on("mousemove.drag",b,rr).on("mouseup.drag",g,rr),Sa(v.view),va(v),c=!1,a=v.clientX,l=v.clientY,N("start",v))}}function b(v){if(Qn(v),!c){var _=v.clientX-a,N=v.clientY-l;c=_*_+N*N>f}r.mouse("drag",v)}function g(v){Be(v.view).on("mousemove.drag mouseup.drag",null),Na(v.view,c),Qn(v),r.mouse("end",v)}function w(v,_){if(e.call(this,v,_)){var N=v.changedTouches,A=t.call(this,v,_),E=N.length,T,Y;for(T=0;T<E;++T)(Y=y(this,A,v,_,N[T].identifier,N[T]))&&(va(v),Y("start",v,N[T]))}}function x(v){var _=v.changedTouches,N=_.length,A,E;for(A=0;A<N;++A)(E=r[_[A].identifier])&&(Qn(v),E("drag",v,_[A]))}function S(v){var _=v.changedTouches,N=_.length,A,E;for(u&&clearTimeout(u),u=setTimeout(function(){u=null},500),A=0;A<N;++A)(E=r[_[A].identifier])&&(va(v),E("end",v,_[A]))}function y(v,_,N,A,E,T){var Y=i.copy(),H=je(T||N,_),V,K,k;if((k=n.call(v,new ka("beforestart",{sourceEvent:N,target:d,identifier:E,active:s,x:H[0],y:H[1],dx:0,dy:0,dispatch:Y}),A))!=null)return V=k.x-H[0]||0,K=k.y-H[1]||0,function I(M,D,L){var P=H,F;switch(M){case"start":r[E]=I,F=s++;break;case"end":delete r[E],--s;case"drag":H=je(L||D,_),F=s;break}Y.call(M,v,new ka(M,{sourceEvent:D,subject:k,target:d,identifier:E,active:F,x:H[0]+V,y:H[1]+K,dx:H[0]-P[0],dy:H[1]-P[1],dispatch:Y}),A)}}return d.filter=function(v){return arguments.length?(e=typeof v=="function"?v:Ci(!!v),d):e},d.container=function(v){return arguments.length?(t=typeof v=="function"?v:Ci(v),d):t},d.subject=function(v){return arguments.length?(n=typeof v=="function"?v:Ci(v),d):n},d.touchable=function(v){return arguments.length?(o=typeof v=="function"?v:Ci(!!v),d):o},d.on=function(){var v=i.on.apply(i,arguments);return v===i?d:v},d.clickDistance=function(v){return arguments.length?(f=(v=+v)*v,d):Math.sqrt(f)},d}function no(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function ar(e,t){var n=Object.create(e.prototype);for(var o in t)n[o]=t[o];return n}function an(){}var Mn=.7,to=1/Mn,Jn="\\s*([+-]?\\d+)\\s*",ir="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Pt="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",lg=/^#([0-9a-f]{3,8})$/,cg=new RegExp(`^rgb\\(${Jn},${Jn},${Jn}\\)$`),dg=new RegExp(`^rgb\\(${Pt},${Pt},${Pt}\\)$`),ug=new RegExp(`^rgba\\(${Jn},${Jn},${Jn},${ir}\\)$`),fg=new RegExp(`^rgba\\(${Pt},${Pt},${Pt},${ir}\\)$`),pg=new RegExp(`^hsl\\(${ir},${Pt},${Pt}\\)$`),hg=new RegExp(`^hsla\\(${ir},${Pt},${Pt},${ir}\\)$`),qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};no(an,qt,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Yc,formatHex:Yc,formatHex8:mg,formatHsl:gg,formatRgb:Wc,toString:Wc});function Yc(){return this.rgb().formatHex()}function mg(){return this.rgb().formatHex8()}function gg(){return td(this).formatHsl()}function Wc(){return this.rgb().formatRgb()}function qt(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=lg.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?jc(t):n===3?new Le(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?Mi(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?Mi(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=cg.exec(e))?new Le(t[1],t[2],t[3],1):(t=dg.exec(e))?new Le(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=ug.exec(e))?Mi(t[1],t[2],t[3],t[4]):(t=fg.exec(e))?Mi(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=pg.exec(e))?Gc(t[1],t[2]/100,t[3]/100,1):(t=hg.exec(e))?Gc(t[1],t[2]/100,t[3]/100,t[4]):qc.hasOwnProperty(e)?jc(qc[e]):e==="transparent"?new Le(NaN,NaN,NaN,0):null}function jc(e){return new Le(e>>16&255,e>>8&255,e&255,1)}function Mi(e,t,n,o){return o<=0&&(e=t=n=NaN),new Le(e,t,n,o)}function Ta(e){return e instanceof an||(e=qt(e)),e?(e=e.rgb(),new Le(e.r,e.g,e.b,e.opacity)):new Le}function lr(e,t,n,o){return arguments.length===1?Ta(e):new Le(e,t,n,o??1)}function Le(e,t,n,o){this.r=+e,this.g=+t,this.b=+n,this.opacity=+o}no(Le,lr,ar(an,{brighter(e){return e=e==null?to:Math.pow(to,e),new Le(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?Mn:Math.pow(Mn,e),new Le(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new Le(En(this.r),En(this.g),En(this.b),Ii(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Uc,formatHex:Uc,formatHex8:yg,formatRgb:Xc,toString:Xc}));function Uc(){return`#${_n(this.r)}${_n(this.g)}${_n(this.b)}`}function yg(){return`#${_n(this.r)}${_n(this.g)}${_n(this.b)}${_n((isNaN(this.opacity)?1:this.opacity)*255)}`}function Xc(){let e=Ii(this.opacity);return`${e===1?"rgb(":"rgba("}${En(this.r)}, ${En(this.g)}, ${En(this.b)}${e===1?")":`, ${e})`}`}function Ii(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function En(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function _n(e){return e=En(e),(e<16?"0":"")+e.toString(16)}function Gc(e,t,n,o){return o<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new wt(e,t,n,o)}function td(e){if(e instanceof wt)return new wt(e.h,e.s,e.l,e.opacity);if(e instanceof an||(e=qt(e)),!e)return new wt;if(e instanceof wt)return e;e=e.rgb();var t=e.r/255,n=e.g/255,o=e.b/255,r=Math.min(t,n,o),i=Math.max(t,n,o),s=NaN,a=i-r,l=(i+r)/2;return a?(t===i?s=(n-o)/a+(n<o)*6:n===i?s=(o-t)/a+2:s=(t-n)/a+4,a/=l<.5?i+r:2-i-r,s*=60):a=l>0&&l<1?0:s,new wt(s,a,l,e.opacity)}function Di(e,t,n,o){return arguments.length===1?td(e):new wt(e,t,n,o??1)}function wt(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}no(wt,Di,ar(an,{brighter(e){return e=e==null?to:Math.pow(to,e),new wt(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Mn:Math.pow(Mn,e),new wt(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,o=n+(n<.5?n:1-n)*t,r=2*n-o;return new Le(Ea(e>=240?e-240:e+120,r,o),Ea(e,r,o),Ea(e<120?e+240:e-120,r,o),this.opacity)},clamp(){return new wt(Zc(this.h),Ai(this.s),Ai(this.l),Ii(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=Ii(this.opacity);return`${e===1?"hsl(":"hsla("}${Zc(this.h)}, ${Ai(this.s)*100}%, ${Ai(this.l)*100}%${e===1?")":`, ${e})`}`}}));function Zc(e){return e=(e||0)%360,e<0?e+360:e}function Ai(e){return Math.max(0,Math.min(1,e||0))}function Ea(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}var nd=Math.PI/180,od=180/Math.PI,Ti=18,rd=.96422,id=1,sd=.82521,ad=4/29,eo=6/29,ld=3*eo*eo,bg=eo*eo*eo;function cd(e){if(e instanceof $t)return new $t(e.l,e.a,e.b,e.opacity);if(e instanceof Ft)return ud(e);e instanceof Le||(e=Ta(e));var t=Ia(e.r),n=Ia(e.g),o=Ia(e.b),r=Ca((.2225045*t+.7168786*n+.0606169*o)/id),i,s;return t===n&&n===o?i=s=r:(i=Ca((.4360747*t+.3850649*n+.1430804*o)/rd),s=Ca((.0139322*t+.0971045*n+.7141733*o)/sd)),new $t(116*r-16,500*(i-r),200*(r-s),e.opacity)}function dd(e,t,n,o){return arguments.length===1?cd(e):new $t(e,t,n,o??1)}function $t(e,t,n,o){this.l=+e,this.a=+t,this.b=+n,this.opacity=+o}no($t,dd,ar(an,{brighter(e){return new $t(this.l+Ti*(e??1),this.a,this.b,this.opacity)},darker(e){return new $t(this.l-Ti*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=rd*Ma(t),e=id*Ma(e),n=sd*Ma(n),new Le(Aa(3.1338561*t-1.6168667*e-.4906146*n),Aa(-.9787684*t+1.9161415*e+.033454*n),Aa(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function Ca(e){return e>bg?Math.pow(e,1/3):e/ld+ad}function Ma(e){return e>eo?e*e*e:ld*(e-ad)}function Aa(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function Ia(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function wg(e){if(e instanceof Ft)return new Ft(e.h,e.c,e.l,e.opacity);if(e instanceof $t||(e=cd(e)),e.a===0&&e.b===0)return new Ft(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*od;return new Ft(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function Oi(e,t,n,o){return arguments.length===1?wg(e):new Ft(e,t,n,o??1)}function Ft(e,t,n,o){this.h=+e,this.c=+t,this.l=+n,this.opacity=+o}function ud(e){if(isNaN(e.h))return new $t(e.l,0,0,e.opacity);var t=e.h*nd;return new $t(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}no(Ft,Oi,ar(an,{brighter(e){return new Ft(this.h,this.c,this.l+Ti*(e??1),this.opacity)},darker(e){return new Ft(this.h,this.c,this.l-Ti*(e??1),this.opacity)},rgb(){return ud(this).rgb()}}));var fd=-.14861,Da=1.78277,Oa=-.29227,Pi=-.90649,sr=1.97294,Qc=sr*Pi,Jc=sr*Da,ed=Da*Oa-Pi*fd;function xg(e){if(e instanceof Cn)return new Cn(e.h,e.s,e.l,e.opacity);e instanceof Le||(e=Ta(e));var t=e.r/255,n=e.g/255,o=e.b/255,r=(ed*o+Qc*t-Jc*n)/(ed+Qc-Jc),i=o-r,s=(sr*(n-r)-Oa*i)/Pi,a=Math.sqrt(s*s+i*i)/(sr*r*(1-r)),l=a?Math.atan2(s,i)*od-120:NaN;return new Cn(l<0?l+360:l,a,r,e.opacity)}function $i(e,t,n,o){return arguments.length===1?xg(e):new Cn(e,t,n,o??1)}function Cn(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}no(Cn,$i,ar(an,{brighter(e){return e=e==null?to:Math.pow(to,e),new Cn(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Mn:Math.pow(Mn,e),new Cn(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*nd,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),o=Math.cos(e),r=Math.sin(e);return new Le(255*(t+n*(fd*o+Da*r)),255*(t+n*(Oa*o+Pi*r)),255*(t+n*(sr*o)),this.opacity)}}));function md(e,t,n,o,r){var i=e*e,s=i*e;return((1-3*e+3*i-s)*t+(4-6*i+3*s)*n+(1+3*e+3*i-3*s)*o+s*r)/6}function vg(e){var t=e.length-1;return function(n){var o=n<=0?n=0:n>=1?(n=1,t-1):Math.floor(n*t),r=e[o],i=e[o+1],s=o>0?e[o-1]:2*r-i,a=o<t-1?e[o+2]:2*i-r;return md((n-o/t)*t,s,r,i,a)}}function kg(e){var t=e.length;return function(n){var o=Math.floor(((n%=1)<0?++n:n)*t),r=e[(o+t-1)%t],i=e[o%t],s=e[(o+1)%t],a=e[(o+2)%t];return md((n-o/t)*t,r,i,s,a)}}var Ri=e=>()=>e;function gd(e,t){return function(n){return e+n*t}}function Sg(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(o){return Math.pow(e+o*t,n)}}function Ra(e,t){var n=t-e;return n?gd(e,n>180||n<-180?n-360*Math.round(n/360):n):Ri(isNaN(e)?t:e)}function Ng(e){return(e=+e)==1?Ue:function(t,n){return n-t?Sg(t,n,e):Ri(isNaN(t)?n:t)}}function Ue(e,t){var n=t-e;return n?gd(e,n):Ri(isNaN(e)?t:e)}var cr=(function e(t){var n=Ng(t);function o(r,i){var s=n((r=lr(r)).r,(i=lr(i)).r),a=n(r.g,i.g),l=n(r.b,i.b),c=Ue(r.opacity,i.opacity);return function(u){return r.r=s(u),r.g=a(u),r.b=l(u),r.opacity=c(u),r+""}}return o.gamma=e,o})(1);function yd(e){return function(t){var n=t.length,o=new Array(n),r=new Array(n),i=new Array(n),s,a;for(s=0;s<n;++s)a=lr(t[s]),o[s]=a.r||0,r[s]=a.g||0,i[s]=a.b||0;return o=e(o),r=e(r),i=e(i),a.opacity=1,function(l){return a.r=o(l),a.g=r(l),a.b=i(l),a+""}}}var y_=yd(vg),b_=yd(kg);function _g(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,o=t.slice(),r;return function(i){for(r=0;r<n;++r)o[r]=e[r]*(1-i)+t[r]*i;return o}}function Eg(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Cg(e,t){var n=t?t.length:0,o=e?Math.min(n,e.length):0,r=new Array(o),i=new Array(n),s;for(s=0;s<o;++s)r[s]=oo(e[s],t[s]);for(;s<n;++s)i[s]=t[s];return function(a){for(s=0;s<o;++s)i[s]=r[s](a);return i}}function Mg(e,t){var n=new Date;return e=+e,t=+t,function(o){return n.setTime(e*(1-o)+t*o),n}}function xt(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function Ag(e,t){var n={},o={},r;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(r in t)r in e?n[r]=oo(e[r],t[r]):o[r]=t[r];return function(i){for(r in n)o[r]=n[r](i);return o}}var $a=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Pa=new RegExp($a.source,"g");function Ig(e){return function(){return e}}function Tg(e){return function(t){return e(t)+""}}function Ha(e,t){var n=$a.lastIndex=Pa.lastIndex=0,o,r,i,s=-1,a=[],l=[];for(e=e+"",t=t+"";(o=$a.exec(e))&&(r=Pa.exec(t));)(i=r.index)>n&&(i=t.slice(n,i),a[s]?a[s]+=i:a[++s]=i),(o=o[0])===(r=r[0])?a[s]?a[s]+=r:a[++s]=r:(a[++s]=null,l.push({i:s,x:xt(o,r)})),n=Pa.lastIndex;return n<t.length&&(i=t.slice(n),a[s]?a[s]+=i:a[++s]=i),a.length<2?l[0]?Tg(l[0].x):Ig(t):(t=l.length,function(c){for(var u=0,f;u<t;++u)a[(f=l[u]).i]=f.x(c);return a.join("")})}function oo(e,t){var n=typeof t,o;return t==null||n==="boolean"?Ri(t):(n==="number"?xt:n==="string"?(o=qt(t))?(t=o,cr):Ha:t instanceof qt?cr:t instanceof Date?Mg:Eg(t)?_g:Array.isArray(t)?Cg:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?Ag:xt)(e,t)}var pd=180/Math.PI,La={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function bd(e,t,n,o,r,i){var s,a,l;return(s=Math.sqrt(e*e+t*t))&&(e/=s,t/=s),(l=e*n+t*o)&&(n-=e*l,o-=t*l),(a=Math.sqrt(n*n+o*o))&&(n/=a,o/=a,l/=a),e*o<t*n&&(e=-e,t=-t,l=-l,s=-s),{translateX:r,translateY:i,rotate:Math.atan2(t,e)*pd,skewX:Math.atan(l)*pd,scaleX:s,scaleY:a}}var Li;function Dg(e){let t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?La:bd(t.a,t.b,t.c,t.d,t.e,t.f)}function Og(e){return e==null||(Li||(Li=document.createElementNS("http://www.w3.org/2000/svg","g")),Li.setAttribute("transform",e),!(e=Li.transform.baseVal.consolidate()))?La:(e=e.matrix,bd(e.a,e.b,e.c,e.d,e.e,e.f))}function wd(e,t,n,o){function r(c){return c.length?c.pop()+" ":""}function i(c,u,f,d,m,b){if(c!==f||u!==d){var g=m.push("translate(",null,t,null,n);b.push({i:g-4,x:xt(c,f)},{i:g-2,x:xt(u,d)})}else(f||d)&&m.push("translate("+f+t+d+n)}function s(c,u,f,d){c!==u?(c-u>180?u+=360:u-c>180&&(c+=360),d.push({i:f.push(r(f)+"rotate(",null,o)-2,x:xt(c,u)})):u&&f.push(r(f)+"rotate("+u+o)}function a(c,u,f,d){c!==u?d.push({i:f.push(r(f)+"skewX(",null,o)-2,x:xt(c,u)}):u&&f.push(r(f)+"skewX("+u+o)}function l(c,u,f,d,m,b){if(c!==f||u!==d){var g=m.push(r(m)+"scale(",null,",",null,")");b.push({i:g-4,x:xt(c,f)},{i:g-2,x:xt(u,d)})}else(f!==1||d!==1)&&m.push(r(m)+"scale("+f+","+d+")")}return function(c,u){var f=[],d=[];return c=e(c),u=e(u),i(c.translateX,c.translateY,u.translateX,u.translateY,f,d),s(c.rotate,u.rotate,f,d),a(c.skewX,u.skewX,f,d),l(c.scaleX,c.scaleY,u.scaleX,u.scaleY,f,d),c=u=null,function(m){for(var b=-1,g=d.length,w;++b<g;)f[(w=d[b]).i]=w.x(m);return f.join("")}}}var xd=wd(Dg,"px, ","px)","deg)"),vd=wd(Og,", ",")",")"),Pg=1e-12;function hd(e){return((e=Math.exp(e))+1/e)/2}function $g(e){return((e=Math.exp(e))-1/e)/2}function Lg(e){return((e=Math.exp(2*e))-1)/(e+1)}var ro=(function e(t,n,o){function r(i,s){var a=i[0],l=i[1],c=i[2],u=s[0],f=s[1],d=s[2],m=u-a,b=f-l,g=m*m+b*b,w,x;if(g<Pg)x=Math.log(d/c)/t,w=function(A){return[a+A*m,l+A*b,c*Math.exp(t*A*x)]};else{var S=Math.sqrt(g),y=(d*d-c*c+o*g)/(2*c*n*S),v=(d*d-c*c-o*g)/(2*d*n*S),_=Math.log(Math.sqrt(y*y+1)-y),N=Math.log(Math.sqrt(v*v+1)-v);x=(N-_)/t,w=function(A){var E=A*x,T=hd(_),Y=c/(n*S)*(T*Lg(t*E+_)-$g(_));return[a+Y*m,l+Y*b,c*T/hd(t*E+_)]}}return w.duration=Math.abs(x)*1e3*t/Math.SQRT2,w}return r.rho=function(i){var s=Math.max(.001,+i),a=s*s,l=a*a;return e(s,a,l)},r})(Math.SQRT2,2,4);function kd(e){return function(t,n){var o=e((t=Di(t)).h,(n=Di(n)).h),r=Ue(t.s,n.s),i=Ue(t.l,n.l),s=Ue(t.opacity,n.opacity);return function(a){return t.h=o(a),t.s=r(a),t.l=i(a),t.opacity=s(a),t+""}}}var w_=kd(Ra),x_=kd(Ue);function Sd(e){return function(t,n){var o=e((t=Oi(t)).h,(n=Oi(n)).h),r=Ue(t.c,n.c),i=Ue(t.l,n.l),s=Ue(t.opacity,n.opacity);return function(a){return t.h=o(a),t.c=r(a),t.l=i(a),t.opacity=s(a),t+""}}}var v_=Sd(Ra),k_=Sd(Ue);function Nd(e){return(function t(n){n=+n;function o(r,i){var s=e((r=$i(r)).h,(i=$i(i)).h),a=Ue(r.s,i.s),l=Ue(r.l,i.l),c=Ue(r.opacity,i.opacity);return function(u){return r.h=s(u),r.s=a(u),r.l=l(Math.pow(u,n)),r.opacity=c(u),r+""}}return o.gamma=t,o})(1)}var S_=Nd(Ra),N_=Nd(Ue);var io=0,ur=0,dr=0,Ed=1e3,Hi,fr,zi=0,An=0,Vi=0,pr=typeof performance=="object"&&performance.now?performance:Date,Cd=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function Ki(){return An||(Cd(Rg),An=pr.now()+Vi)}function Rg(){An=0}function Bi(){this._call=this._time=this._next=null}Bi.prototype=Ba.prototype={constructor:Bi,restart:function(e,t,n){if(typeof e!="function")throw new TypeError("callback is not a function");n=(n==null?Ki():+n)+(t==null?0:+t),!this._next&&fr!==this&&(fr?fr._next=this:Hi=this,fr=this),this._call=e,this._time=n,za()},stop:function(){this._call&&(this._call=null,this._time=1/0,za())}};function Ba(e,t,n){var o=new Bi;return o.restart(e,t,n),o}function Hg(){Ki(),++io;for(var e=Hi,t;e;)(t=An-e._time)>=0&&e._call.call(void 0,t),e=e._next;--io}function _d(){An=(zi=pr.now())+Vi,io=ur=0;try{Hg()}finally{io=0,Bg(),An=0}}function zg(){var e=pr.now(),t=e-zi;t>Ed&&(Vi-=t,zi=e)}function Bg(){for(var e,t=Hi,n,o=1/0;t;)t._call?(o>t._time&&(o=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:Hi=n);fr=e,za(o)}function za(e){if(!io){ur&&(ur=clearTimeout(ur));var t=e-An;t>24?(e<1/0&&(ur=setTimeout(_d,Math.ceil(e-pr.now()-Vi)+1)),dr&&(dr=clearInterval(dr))):(dr||(zi=pr.now(),dr=setInterval(zg,Ed)),io=1,Cd(_d))}}function Va(e,t,n){var o=new Bi;return t=t==null?0:+t,o.restart(r=>{o.stop(),e(r+t)},t,n),o}function Ad(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var Ka=3,C_=(function e(t){t=+t;function n(o){return Math.pow(o,t)}return n.exponent=e,n})(Ka),M_=(function e(t){t=+t;function n(o){return 1-Math.pow(1-o,t)}return n.exponent=e,n})(Ka),A_=(function e(t){t=+t;function n(o){return((o*=2)<=1?Math.pow(o,t):2-Math.pow(2-o,t))/2}return n.exponent=e,n})(Ka),Vg=Math.PI,I_=Vg/2;function Fi(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var Md=4/11,T_=6/11,D_=8/11,O_=3/4,P_=9/11,$_=10/11,L_=15/16,R_=21/22,H_=63/64,z_=1/Md/Md;var Fa=1.70158,B_=(function e(t){t=+t;function n(o){return(o=+o)*o*(t*(o-1)+o)}return n.overshoot=e,n})(Fa),V_=(function e(t){t=+t;function n(o){return--o*o*((o+1)*t+o)+1}return n.overshoot=e,n})(Fa),K_=(function e(t){t=+t;function n(o){return((o*=2)<1?o*o*((t+1)*o-t):(o-=2)*o*((t+1)*o+t)+2)/2}return n.overshoot=e,n})(Fa),so=2*Math.PI,qa=1,Ya=.3,F_=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=so);function r(i){return t*Fi(- --i)*Math.sin((o-i)/n)}return r.amplitude=function(i){return e(i,n*so)},r.period=function(i){return e(t,i)},r})(qa,Ya),q_=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=so);function r(i){return 1-t*Fi(i=+i)*Math.sin((i+o)/n)}return r.amplitude=function(i){return e(i,n*so)},r.period=function(i){return e(t,i)},r})(qa,Ya),Y_=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=so);function r(i){return((i=i*2-1)<0?t*Fi(-i)*Math.sin((o-i)/n):2-t*Fi(i)*Math.sin((o+i)/n))/2}return r.amplitude=function(i){return e(i,n*so)},r.period=function(i){return e(t,i)},r})(qa,Ya);var Kg=kn("start","end","cancel","interrupt"),Fg=[],Dd=0,Id=1,Wa=2,qi=3,Td=4,ja=5,Yi=6;function Wi(e,t,n,o,r,i){var s=e.__transition;if(!s)e.__transition={};else if(n in s)return;qg(e,n,{name:t,index:o,group:r,on:Kg,tween:Fg,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:Dd})}function Ua(e,t){var n=vt(e,t);if(n.state>Dd)throw new Error("too late; already scheduled");return n}function Lt(e,t){var n=vt(e,t);if(n.state>qi)throw new Error("too late; already running");return n}function vt(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw new Error("transition not found");return n}function qg(e,t,n){var o=e.__transition,r;o[t]=n,n.timer=Ba(i,0,n.time);function i(c){n.state=Id,n.timer.restart(s,n.delay,n.time),n.delay<=c&&s(c-n.delay)}function s(c){var u,f,d,m;if(n.state!==Id)return l();for(u in o)if(m=o[u],m.name===n.name){if(m.state===qi)return Va(s);m.state===Td?(m.state=Yi,m.timer.stop(),m.on.call("interrupt",e,e.__data__,m.index,m.group),delete o[u]):+u<t&&(m.state=Yi,m.timer.stop(),m.on.call("cancel",e,e.__data__,m.index,m.group),delete o[u])}if(Va(function(){n.state===qi&&(n.state=Td,n.timer.restart(a,n.delay,n.time),a(c))}),n.state=Wa,n.on.call("start",e,e.__data__,n.index,n.group),n.state===Wa){for(n.state=qi,r=new Array(d=n.tween.length),u=0,f=-1;u<d;++u)(m=n.tween[u].value.call(e,e.__data__,n.index,n.group))&&(r[++f]=m);r.length=f+1}}function a(c){for(var u=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=ja,1),f=-1,d=r.length;++f<d;)r[f].call(e,u);n.state===ja&&(n.on.call("end",e,e.__data__,n.index,n.group),l())}function l(){n.state=Yi,n.timer.stop(),delete o[t];for(var c in o)return;delete e.__transition}}function hr(e,t){var n=e.__transition,o,r,i=!0,s;if(n){t=t==null?null:t+"";for(s in n){if((o=n[s]).name!==t){i=!1;continue}r=o.state>Wa&&o.state<ja,o.state=Yi,o.timer.stop(),o.on.call(r?"interrupt":"cancel",e,e.__data__,o.index,o.group),delete n[s]}i&&delete e.__transition}}function Yg(e){return this.each(function(){hr(this,e)})}function Wg(e,t){var n,o;return function(){var r=Lt(this,e),i=r.tween;if(i!==n){o=n=i;for(var s=0,a=o.length;s<a;++s)if(o[s].name===t){o=o.slice(),o.splice(s,1);break}}r.tween=o}}function jg(e,t,n){var o,r;if(typeof n!="function")throw new Error;return function(){var i=Lt(this,e),s=i.tween;if(s!==o){r=(o=s).slice();for(var a={name:t,value:n},l=0,c=r.length;l<c;++l)if(r[l].name===t){r[l]=a;break}l===c&&r.push(a)}i.tween=r}}function Ug(e,t){var n=this._id;if(e+="",arguments.length<2){for(var o=vt(this.node(),n).tween,r=0,i=o.length,s;r<i;++r)if((s=o[r]).name===e)return s.value;return null}return this.each((t==null?Wg:jg)(n,e,t))}function Xa(e,t,n){var o=e._id;return e.each(function(){var r=Lt(this,o);(r.value||(r.value={}))[t]=n.apply(this,arguments)}),function(r){return vt(r,o).value[t]}}function Od(e,t){var n;return(typeof t=="number"?xt:t instanceof qt?cr:(n=qt(t))?(t=n,cr):Ha)(e,t)}function Xg(e){return function(){this.removeAttribute(e)}}function Gg(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Zg(e,t,n){var o,r=n+"",i;return function(){var s=this.getAttribute(e);return s===r?null:s===o?i:i=t(o=s,n)}}function Qg(e,t,n){var o,r=n+"",i;return function(){var s=this.getAttributeNS(e.space,e.local);return s===r?null:s===o?i:i=t(o=s,n)}}function Jg(e,t,n){var o,r,i;return function(){var s,a=n(this),l;return a==null?void this.removeAttribute(e):(s=this.getAttribute(e),l=a+"",s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a)))}}function ey(e,t,n){var o,r,i;return function(){var s,a=n(this),l;return a==null?void this.removeAttributeNS(e.space,e.local):(s=this.getAttributeNS(e.space,e.local),l=a+"",s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a)))}}function ty(e,t){var n=or(e),o=n==="transform"?vd:Od;return this.attrTween(e,typeof t=="function"?(n.local?ey:Jg)(n,o,Xa(this,"attr."+e,t)):t==null?(n.local?Gg:Xg)(n):(n.local?Qg:Zg)(n,o,t))}function ny(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function oy(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function ry(e,t){var n,o;function r(){var i=t.apply(this,arguments);return i!==o&&(n=(o=i)&&oy(e,i)),n}return r._value=t,r}function iy(e,t){var n,o;function r(){var i=t.apply(this,arguments);return i!==o&&(n=(o=i)&&ny(e,i)),n}return r._value=t,r}function sy(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!="function")throw new Error;var o=or(e);return this.tween(n,(o.local?ry:iy)(o,t))}function ay(e,t){return function(){Ua(this,e).delay=+t.apply(this,arguments)}}function ly(e,t){return t=+t,function(){Ua(this,e).delay=t}}function cy(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?ay:ly)(t,e)):vt(this.node(),t).delay}function dy(e,t){return function(){Lt(this,e).duration=+t.apply(this,arguments)}}function uy(e,t){return t=+t,function(){Lt(this,e).duration=t}}function fy(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?dy:uy)(t,e)):vt(this.node(),t).duration}function py(e,t){if(typeof t!="function")throw new Error;return function(){Lt(this,e).ease=t}}function hy(e){var t=this._id;return arguments.length?this.each(py(t,e)):vt(this.node(),t).ease}function my(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!="function")throw new Error;Lt(this,e).ease=n}}function gy(e){if(typeof e!="function")throw new Error;return this.each(my(this._id,e))}function yy(e){typeof e!="function"&&(e=wa(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=[],l,c=0;c<s;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&a.push(l);return new Wt(o,this._parents,this._name,this._id)}function by(e){if(e._id!==this._id)throw new Error;for(var t=this._groups,n=e._groups,o=t.length,r=n.length,i=Math.min(o,r),s=new Array(o),a=0;a<i;++a)for(var l=t[a],c=n[a],u=l.length,f=s[a]=new Array(u),d,m=0;m<u;++m)(d=l[m]||c[m])&&(f[m]=d);for(;a<o;++a)s[a]=t[a];return new Wt(s,this._parents,this._name,this._id)}function wy(e){return(e+"").trim().split(/^|\s+/).every(function(t){var n=t.indexOf(".");return n>=0&&(t=t.slice(0,n)),!t||t==="start"})}function xy(e,t,n){var o,r,i=wy(t)?Ua:Lt;return function(){var s=i(this,e),a=s.on;a!==o&&(r=(o=a).copy()).on(t,n),s.on=r}}function vy(e,t){var n=this._id;return arguments.length<2?vt(this.node(),n).on.on(e):this.each(xy(n,e,t))}function ky(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function Sy(){return this.on("end.remove",ky(this._id))}function Ny(e){var t=this._name,n=this._id;typeof e!="function"&&(e=Ei(e));for(var o=this._groups,r=o.length,i=new Array(r),s=0;s<r;++s)for(var a=o[s],l=a.length,c=i[s]=new Array(l),u,f,d=0;d<l;++d)(u=a[d])&&(f=e.call(u,u.__data__,d,a))&&("__data__"in u&&(f.__data__=u.__data__),c[d]=f,Wi(c[d],t,n,d,c,vt(u,n)));return new Wt(i,this._parents,t,n)}function _y(e){var t=this._name,n=this._id;typeof e!="function"&&(e=ba(e));for(var o=this._groups,r=o.length,i=[],s=[],a=0;a<r;++a)for(var l=o[a],c=l.length,u,f=0;f<c;++f)if(u=l[f]){for(var d=e.call(u,u.__data__,f,l),m,b=vt(u,n),g=0,w=d.length;g<w;++g)(m=d[g])&&Wi(m,t,n,g,d,b);i.push(d),s.push(u)}return new Wt(i,s,t,n)}var Ey=Nn.prototype.constructor;function Cy(){return new Ey(this._groups,this._parents)}function My(e,t){var n,o,r;return function(){var i=Sn(this,e),s=(this.style.removeProperty(e),Sn(this,e));return i===s?null:i===n&&s===o?r:r=t(n=i,o=s)}}function Pd(e){return function(){this.style.removeProperty(e)}}function Ay(e,t,n){var o,r=n+"",i;return function(){var s=Sn(this,e);return s===r?null:s===o?i:i=t(o=s,n)}}function Iy(e,t,n){var o,r,i;return function(){var s=Sn(this,e),a=n(this),l=a+"";return a==null&&(l=a=(this.style.removeProperty(e),Sn(this,e))),s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a))}}function Ty(e,t){var n,o,r,i="style."+t,s="end."+i,a;return function(){var l=Lt(this,e),c=l.on,u=l.value[i]==null?a||(a=Pd(t)):void 0;(c!==n||r!==u)&&(o=(n=c).copy()).on(s,r=u),l.on=o}}function Dy(e,t,n){var o=(e+="")=="transform"?xd:Od;return t==null?this.styleTween(e,My(e,o)).on("end.style."+e,Pd(e)):typeof t=="function"?this.styleTween(e,Iy(e,o,Xa(this,"style."+e,t))).each(Ty(this._id,e)):this.styleTween(e,Ay(e,o,t),n).on("end.style."+e,null)}function Oy(e,t,n){return function(o){this.style.setProperty(e,t.call(this,o),n)}}function Py(e,t,n){var o,r;function i(){var s=t.apply(this,arguments);return s!==r&&(o=(r=s)&&Oy(e,s,n)),o}return i._value=t,i}function $y(e,t,n){var o="style."+(e+="");if(arguments.length<2)return(o=this.tween(o))&&o._value;if(t==null)return this.tween(o,null);if(typeof t!="function")throw new Error;return this.tween(o,Py(e,t,n??""))}function Ly(e){return function(){this.textContent=e}}function Ry(e){return function(){var t=e(this);this.textContent=t??""}}function Hy(e){return this.tween("text",typeof e=="function"?Ry(Xa(this,"text",e)):Ly(e==null?"":e+""))}function zy(e){return function(t){this.textContent=e.call(this,t)}}function By(e){var t,n;function o(){var r=e.apply(this,arguments);return r!==n&&(t=(n=r)&&zy(r)),t}return o._value=e,o}function Vy(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;return this.tween(t,By(e))}function Ky(){for(var e=this._name,t=this._id,n=$d(),o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,l,c=0;c<a;++c)if(l=s[c]){var u=vt(l,t);Wi(l,e,n,c,s,{time:u.time+u.delay+u.duration,delay:0,duration:u.duration,ease:u.ease})}return new Wt(o,this._parents,e,n)}function Fy(){var e,t,n=this,o=n._id,r=n.size();return new Promise(function(i,s){var a={value:s},l={value:function(){--r===0&&i()}};n.each(function(){var c=Lt(this,o),u=c.on;u!==e&&(t=(e=u).copy(),t._.cancel.push(a),t._.interrupt.push(a),t._.end.push(l)),c.on=t}),r===0&&i()})}var qy=0;function Wt(e,t,n,o){this._groups=e,this._parents=t,this._name=n,this._id=o}function Yy(e){return Nn().transition(e)}function $d(){return++qy}var Yt=Nn.prototype;Wt.prototype=Yy.prototype={constructor:Wt,select:Ny,selectAll:_y,selectChild:Yt.selectChild,selectChildren:Yt.selectChildren,filter:yy,merge:by,selection:Cy,transition:Ky,call:Yt.call,nodes:Yt.nodes,node:Yt.node,size:Yt.size,empty:Yt.empty,each:Yt.each,on:vy,attr:ty,attrTween:sy,style:Dy,styleTween:$y,text:Hy,textTween:Vy,remove:Sy,tween:Ug,delay:cy,duration:fy,ease:hy,easeVarying:gy,end:Fy,[Symbol.iterator]:Yt[Symbol.iterator]};var Wy={time:null,delay:0,duration:250,ease:Ad};function jy(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw new Error(`transition ${t} not found`);return n}function Uy(e){var t,n;e instanceof Wt?(t=e._id,e=e._name):(t=$d(),(n=Wy).time=Ki(),e=e==null?null:e+"");for(var o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,l,c=0;c<a;++c)(l=s[c])&&Wi(l,e,t,c,s,n||jy(l,t));return new Wt(o,this._parents,e,t)}Nn.prototype.interrupt=Yg;Nn.prototype.transition=Uy;var ji=e=>()=>e;function Xy(e,{sourceEvent:t,target:n,transform:o,dispatch:r}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},transform:{value:o,enumerable:!0,configurable:!0},_:{value:r}})}function jt(e,t,n){this.k=e,this.x=t,this.y=n}jt.prototype={constructor:jt,scale:function(e){return e===1?this:new jt(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new jt(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var gr=new jt(1,0,0);Za.prototype=jt.prototype;function Za(e){for(;!e.__zoom;)if(!(e=e.parentNode))return gr;return e.__zoom}function Ga(e){e.stopImmediatePropagation()}function mr(e){e.preventDefault(),e.stopImmediatePropagation()}function Gy(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function Zy(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function Ld(){return this.__zoom||gr}function Qy(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function Jy(){return navigator.maxTouchPoints||"ontouchstart"in this}function eb(e,t,n){var o=e.invertX(t[0][0])-n[0][0],r=e.invertX(t[1][0])-n[1][0],i=e.invertY(t[0][1])-n[0][1],s=e.invertY(t[1][1])-n[1][1];return e.translate(r>o?(o+r)/2:Math.min(0,o)||Math.max(0,r),s>i?(i+s)/2:Math.min(0,i)||Math.max(0,s))}function Qa(){var e=Gy,t=Zy,n=eb,o=Qy,r=Jy,i=[0,1/0],s=[[-1/0,-1/0],[1/0,1/0]],a=250,l=ro,c=kn("start","zoom","end"),u,f,d,m=500,b=150,g=0,w=10;function x(k){k.property("__zoom",Ld).on("wheel.zoom",E,{passive:!1}).on("mousedown.zoom",T).on("dblclick.zoom",Y).filter(r).on("touchstart.zoom",H).on("touchmove.zoom",V).on("touchend.zoom touchcancel.zoom",K).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}x.transform=function(k,I,M,D){var L=k.selection?k.selection():k;L.property("__zoom",Ld),k!==L?_(k,I,M,D):L.interrupt().each(function(){N(this,arguments).event(D).start().zoom(null,typeof I=="function"?I.apply(this,arguments):I).end()})},x.scaleBy=function(k,I,M,D){x.scaleTo(k,function(){var L=this.__zoom.k,P=typeof I=="function"?I.apply(this,arguments):I;return L*P},M,D)},x.scaleTo=function(k,I,M,D){x.transform(k,function(){var L=t.apply(this,arguments),P=this.__zoom,F=M==null?v(L):typeof M=="function"?M.apply(this,arguments):M,q=P.invert(F),j=typeof I=="function"?I.apply(this,arguments):I;return n(y(S(P,j),F,q),L,s)},M,D)},x.translateBy=function(k,I,M,D){x.transform(k,function(){return n(this.__zoom.translate(typeof I=="function"?I.apply(this,arguments):I,typeof M=="function"?M.apply(this,arguments):M),t.apply(this,arguments),s)},null,D)},x.translateTo=function(k,I,M,D,L){x.transform(k,function(){var P=t.apply(this,arguments),F=this.__zoom,q=D==null?v(P):typeof D=="function"?D.apply(this,arguments):D;return n(gr.translate(q[0],q[1]).scale(F.k).translate(typeof I=="function"?-I.apply(this,arguments):-I,typeof M=="function"?-M.apply(this,arguments):-M),P,s)},D,L)};function S(k,I){return I=Math.max(i[0],Math.min(i[1],I)),I===k.k?k:new jt(I,k.x,k.y)}function y(k,I,M){var D=I[0]-M[0]*k.k,L=I[1]-M[1]*k.k;return D===k.x&&L===k.y?k:new jt(k.k,D,L)}function v(k){return[(+k[0][0]+ +k[1][0])/2,(+k[0][1]+ +k[1][1])/2]}function _(k,I,M,D){k.on("start.zoom",function(){N(this,arguments).event(D).start()}).on("interrupt.zoom end.zoom",function(){N(this,arguments).event(D).end()}).tween("zoom",function(){var L=this,P=arguments,F=N(L,P).event(D),q=t.apply(L,P),j=M==null?v(q):typeof M=="function"?M.apply(L,P):M,te=Math.max(q[1][0]-q[0][0],q[1][1]-q[0][1]),G=L.__zoom,re=typeof I=="function"?I.apply(L,P):I,ae=l(G.invert(j).concat(te/G.k),re.invert(j).concat(te/re.k));return function(oe){if(oe===1)oe=re;else{var B=ae(oe),Z=te/B[2];oe=new jt(Z,j[0]-B[0]*Z,j[1]-B[1]*Z)}F.zoom(null,oe)}})}function N(k,I,M){return!M&&k.__zooming||new A(k,I)}function A(k,I){this.that=k,this.args=I,this.active=0,this.sourceEvent=null,this.extent=t.apply(k,I),this.taps=0}A.prototype={event:function(k){return k&&(this.sourceEvent=k),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(k,I){return this.mouse&&k!=="mouse"&&(this.mouse[1]=I.invert(this.mouse[0])),this.touch0&&k!=="touch"&&(this.touch0[1]=I.invert(this.touch0[0])),this.touch1&&k!=="touch"&&(this.touch1[1]=I.invert(this.touch1[0])),this.that.__zoom=I,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(k){var I=Be(this.that).datum();c.call(k,this.that,new Xy(k,{sourceEvent:this.sourceEvent,target:x,transform:this.that.__zoom,dispatch:c}),I)}};function E(k,...I){if(!e.apply(this,arguments))return;var M=N(this,I).event(k),D=this.__zoom,L=Math.max(i[0],Math.min(i[1],D.k*Math.pow(2,o.apply(this,arguments)))),P=je(k);if(M.wheel)(M.mouse[0][0]!==P[0]||M.mouse[0][1]!==P[1])&&(M.mouse[1]=D.invert(M.mouse[0]=P)),clearTimeout(M.wheel);else{if(D.k===L)return;M.mouse=[P,D.invert(P)],hr(this),M.start()}mr(k),M.wheel=setTimeout(F,b),M.zoom("mouse",n(y(S(D,L),M.mouse[0],M.mouse[1]),M.extent,s));function F(){M.wheel=null,M.end()}}function T(k,...I){if(d||!e.apply(this,arguments))return;var M=k.currentTarget,D=N(this,I,!0).event(k),L=Be(k.view).on("mousemove.zoom",j,!0).on("mouseup.zoom",te,!0),P=je(k,M),F=k.clientX,q=k.clientY;Sa(k.view),Ga(k),D.mouse=[P,this.__zoom.invert(P)],hr(this),D.start();function j(G){if(mr(G),!D.moved){var re=G.clientX-F,ae=G.clientY-q;D.moved=re*re+ae*ae>g}D.event(G).zoom("mouse",n(y(D.that.__zoom,D.mouse[0]=je(G,M),D.mouse[1]),D.extent,s))}function te(G){L.on("mousemove.zoom mouseup.zoom",null),Na(G.view,D.moved),mr(G),D.event(G).end()}}function Y(k,...I){if(e.apply(this,arguments)){var M=this.__zoom,D=je(k.changedTouches?k.changedTouches[0]:k,this),L=M.invert(D),P=M.k*(k.shiftKey?.5:2),F=n(y(S(M,P),D,L),t.apply(this,I),s);mr(k),a>0?Be(this).transition().duration(a).call(_,F,D,k):Be(this).call(x.transform,F,D,k)}}function H(k,...I){if(e.apply(this,arguments)){var M=k.touches,D=M.length,L=N(this,I,k.changedTouches.length===D).event(k),P,F,q,j;for(Ga(k),F=0;F<D;++F)q=M[F],j=je(q,this),j=[j,this.__zoom.invert(j),q.identifier],L.touch0?!L.touch1&&L.touch0[2]!==j[2]&&(L.touch1=j,L.taps=0):(L.touch0=j,P=!0,L.taps=1+!!u);u&&(u=clearTimeout(u)),P&&(L.taps<2&&(f=j[0],u=setTimeout(function(){u=null},m)),hr(this),L.start())}}function V(k,...I){if(this.__zooming){var M=N(this,I).event(k),D=k.changedTouches,L=D.length,P,F,q,j;for(mr(k),P=0;P<L;++P)F=D[P],q=je(F,this),M.touch0&&M.touch0[2]===F.identifier?M.touch0[0]=q:M.touch1&&M.touch1[2]===F.identifier&&(M.touch1[0]=q);if(F=M.that.__zoom,M.touch1){var te=M.touch0[0],G=M.touch0[1],re=M.touch1[0],ae=M.touch1[1],oe=(oe=re[0]-te[0])*oe+(oe=re[1]-te[1])*oe,B=(B=ae[0]-G[0])*B+(B=ae[1]-G[1])*B;F=S(F,Math.sqrt(oe/B)),q=[(te[0]+re[0])/2,(te[1]+re[1])/2],j=[(G[0]+ae[0])/2,(G[1]+ae[1])/2]}else if(M.touch0)q=M.touch0[0],j=M.touch0[1];else return;M.zoom("touch",n(y(F,q,j),M.extent,s))}}function K(k,...I){if(this.__zooming){var M=N(this,I).event(k),D=k.changedTouches,L=D.length,P,F;for(Ga(k),d&&clearTimeout(d),d=setTimeout(function(){d=null},m),P=0;P<L;++P)F=D[P],M.touch0&&M.touch0[2]===F.identifier?delete M.touch0:M.touch1&&M.touch1[2]===F.identifier&&delete M.touch1;if(M.touch1&&!M.touch0&&(M.touch0=M.touch1,delete M.touch1),M.touch0)M.touch0[1]=this.__zoom.invert(M.touch0[0]);else if(M.end(),M.taps===2&&(F=je(F,this),Math.hypot(f[0]-F[0],f[1]-F[1])<w)){var q=Be(this).on("dblclick.zoom");q&&q.apply(this,arguments)}}}return x.wheelDelta=function(k){return arguments.length?(o=typeof k=="function"?k:ji(+k),x):o},x.filter=function(k){return arguments.length?(e=typeof k=="function"?k:ji(!!k),x):e},x.touchable=function(k){return arguments.length?(r=typeof k=="function"?k:ji(!!k),x):r},x.extent=function(k){return arguments.length?(t=typeof k=="function"?k:ji([[+k[0][0],+k[0][1]],[+k[1][0],+k[1][1]]]),x):t},x.scaleExtent=function(k){return arguments.length?(i[0]=+k[0],i[1]=+k[1],x):[i[0],i[1]]},x.translateExtent=function(k){return arguments.length?(s[0][0]=+k[0][0],s[1][0]=+k[1][0],s[0][1]=+k[0][1],s[1][1]=+k[1][1],x):[[s[0][0],s[0][1]],[s[1][0],s[1][1]]]},x.constrain=function(k){return arguments.length?(n=k,x):n},x.duration=function(k){return arguments.length?(a=+k,x):a},x.interpolate=function(k){return arguments.length?(l=k,x):l},x.on=function(){var k=c.on.apply(c,arguments);return k===c?x:k},x.clickDistance=function(k){return arguments.length?(g=(k=+k)*k,x):Math.sqrt(g)},x.tapDistance=function(k){return arguments.length?(w=+k,x):w},x}var et={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:t,sourceHandle:n,targetHandle:o})=>`Couldn't create edge for ${e} handle id: "${e==="source"?n:o}", edge id: ${t}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},uo=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],ol=["Enter"," ","Escape"],rl={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:t,y:n})=>`Moved selected node ${e}. New position, x: ${t}, y: ${n}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},un;(function(e){e.Strict="strict",e.Loose="loose"})(un||(un={}));var Ut;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(Ut||(Ut={}));var In;(function(e){e.Partial="partial",e.Full="full"})(In||(In={}));var il={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},Rt;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(Rt||(Rt={}));var lo;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(lo||(lo={}));var ee;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(ee||(ee={}));var Rd={[ee.Left]:ee.Right,[ee.Right]:ee.Left,[ee.Top]:ee.Bottom,[ee.Bottom]:ee.Top},sl=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,Gd=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),al=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var br=(e,t=[0,0])=>{let{width:n,height:o}=at(e),r=e.origin??t,i=n*r[0],s=o*r[1];return{x:e.position.x-i,y:e.position.y-s}},ll=(e,t={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let n=!1,o=e.reduce((r,i)=>{let s=typeof i=="string",a=!t.nodeLookup&&!s?i:void 0;return t.nodeLookup&&(a=s?t.nodeLookup.get(i):al(i)?i:t.nodeLookup.get(i.id)),a?(n=!0,Ji(r,Gi(a,t.nodeOrigin))):r},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return n?es(o):{x:0,y:0,width:0,height:0}},fo=(e,t={})=>{let n={x:1/0,y:1/0,x2:-1/0,y2:-1/0},o=!1;return e.forEach(r=>{(t.filter===void 0||t.filter(r))&&(n=Ji(n,Gi(r)),o=!0)}),o?es(n):{x:0,y:0,width:0,height:0}},Zi=(e,t,[n,o,r]=[0,0,1],i=!1,s=!1)=>{let a=(t.x-n)/r,l=(t.y-o)/r,c=t.width/r,u=t.height/r,f=[];for(let d of e.values()){let{measured:m,selectable:b=!0,hidden:g=!1}=d;if(s&&!b||g)continue;let w=m.width??d.width??d.initialWidth??0,x=m.height??d.height??d.initialHeight??0,{x:S,y}=d.internals.positionAbsolute,v=tu(a,l,c,u,S,y,w,x),_=w*x,N=i&&v>0;(!d.internals.handleBounds||N||v>=_||d.dragging)&&f.push(d)}return f},Zd=(e,t)=>{let n=new Set;return e.forEach(o=>{n.add(o.id)}),t.filter(o=>n.has(o.source)||n.has(o.target))};function tb(e,t){let n=new Map,o=t?.nodes?new Set(t.nodes.map(r=>r.id)):null;return e.forEach(r=>{let i;if(t?.includeHiddenNodes){let{width:s,height:a}=at(r);i=s>0&&a>0}else i=!!(r.measured.width&&r.measured.height&&!r.hidden);i&&(!o||o.has(r.id))&&n.set(r.id,r)}),n}async function Qd({nodes:e,width:t,height:n,panZoom:o,minZoom:r,maxZoom:i},s){if(e.size===0)return!0;let a=tb(e,s),l=fo(a),c=xr(l,t,n,s?.minZoom??r,s?.maxZoom??i,s?.padding??.1);return await o.setViewport(c,{duration:s?.duration,ease:s?.ease,interpolate:s?.interpolate}),!0}function cl({nodeId:e,nextPosition:t,nodeLookup:n,nodeOrigin:o=[0,0],nodeExtent:r,onError:i}){let s=n.get(e),a=s.parentId?n.get(s.parentId):void 0,{x:l,y:c}=a?a.internals.positionAbsolute:{x:0,y:0},u=s.origin??o,f=s.extent||r;if(s.extent==="parent"&&!s.expandParent)if(!a)i?.("005",et.error005());else{let{width:m,height:b}=at(a);m&&b&&(f=[[l,c],[l+m,c+b]])}else a&&On(s.extent)&&(f=[[s.extent[0][0]+l,s.extent[0][1]+c],[s.extent[1][0]+l,s.extent[1][1]+c]]);let d=On(f)?Tn(t,f,s.measured):t;return(s.measured.width===void 0||s.measured.height===void 0)&&i?.("015",et.error015()),{position:{x:d.x-l+(s.measured.width??0)*u[0],y:d.y-c+(s.measured.height??0)*u[1]},positionAbsolute:d}}async function Jd({nodesToRemove:e=[],edgesToRemove:t=[],nodes:n,edges:o,onBeforeDelete:r}){let i=new Set(e.map(d=>d.id)),s=[];for(let d of n){if(d.deletable===!1)continue;let m=i.has(d.id),b=!m&&d.parentId&&s.find(g=>g.id===d.parentId);(m||b)&&s.push(d)}let a=new Set(t.map(d=>d.id)),l=o.filter(d=>d.deletable!==!1),u=Zd(s,l);for(let d of l)a.has(d.id)&&!u.find(b=>b.id===d.id)&&u.push(d);if(!r)return{edges:u,nodes:s};let f=await r({nodes:s,edges:u});return typeof f=="boolean"?f?{edges:u,nodes:s}:{edges:[],nodes:[]}:f}var co=(e,t=0,n=1)=>Math.min(Math.max(e,t),n),Tn=(e={x:0,y:0},t,n)=>({x:co(e.x,t[0][0],t[1][0]-(n?.width??0)),y:co(e.y,t[0][1],t[1][1]-(n?.height??0))});function eu(e,t,n){let{width:o,height:r}=at(n),{x:i,y:s}=n.internals.positionAbsolute;return Tn(e,[[i,s],[i+o,s+r]],t)}var Hd=(e,t,n)=>e<t?co(Math.abs(e-t),1,t)/t:e>n?-co(Math.abs(e-n),1,t)/t:0,Qi=(e,t,n=15,o=40)=>{let r=Hd(e.x,o,t.width-o)*n,i=Hd(e.y,o,t.height-o)*n;return[r,i]},Ji=(e,t)=>({x:Math.min(e.x,t.x),y:Math.min(e.y,t.y),x2:Math.max(e.x2,t.x2),y2:Math.max(e.y2,t.y2)}),nl=({x:e,y:t,width:n,height:o})=>({x:e,y:t,x2:e+n,y2:t+o}),es=({x:e,y:t,x2:n,y2:o})=>({x:e,y:t,width:n-e,height:o-t}),po=(e,t=[0,0])=>{let{x:n,y:o}=al(e)?e.internals.positionAbsolute:br(e,t);return{x:n,y:o,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},Gi=(e,t=[0,0])=>{let{x:n,y:o}=al(e)?e.internals.positionAbsolute:br(e,t);return{x:n,y:o,x2:n+(e.measured?.width??e.width??e.initialWidth??0),y2:o+(e.measured?.height??e.height??e.initialHeight??0)}},dl=(e,t)=>es(Ji(nl(e),nl(t))),tu=(e,t,n,o,r,i,s,a)=>{let l=Math.max(0,Math.min(e+n,r+s)-Math.max(e,r)),c=Math.max(0,Math.min(t+o,i+a)-Math.max(t,i));return Math.ceil(l*c)},wr=(e,t)=>tu(e.x,e.y,e.width,e.height,t.x,t.y,t.width,t.height),ul=e=>it(e.width)&&it(e.height)&&it(e.x)&&it(e.y),it=e=>!isNaN(e)&&isFinite(e),fl=(e,t)=>(n,o)=>{},ho=(e,t=[1,1])=>({x:t[0]*Math.round(e.x/t[0]),y:t[1]*Math.round(e.y/t[1])}),mo=({x:e,y:t},[n,o,r],i=!1,s=[1,1])=>{let a={x:(e-n)/r,y:(t-o)/r};return i?ho(a,s):a},Dn=({x:e,y:t},[n,o,r])=>({x:e*r+n,y:t*r+o});function ao(e,t){if(typeof e=="number")return Math.floor((t-t/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(n)}if(typeof e=="string"&&e.endsWith("%")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(t*n*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function nb(e,t,n){if(typeof e=="string"||typeof e=="number"){let o=ao(e,n),r=ao(e,t);return{top:o,right:r,bottom:o,left:r,x:r*2,y:o*2}}if(typeof e=="object"){let o=ao(e.top??e.y??0,n),r=ao(e.bottom??e.y??0,n),i=ao(e.left??e.x??0,t),s=ao(e.right??e.x??0,t);return{top:o,right:s,bottom:r,left:i,x:i+s,y:o+r}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function ob(e,t,n,o,r,i){let{x:s,y:a}=Dn(e,[t,n,o]),{x:l,y:c}=Dn({x:e.x+e.width,y:e.y+e.height},[t,n,o]),u=r-l,f=i-c;return{left:Math.floor(s),top:Math.floor(a),right:Math.floor(u),bottom:Math.floor(f)}}var xr=(e,t,n,o,r,i)=>{let s=nb(i,t,n),a=(t-s.x)/e.width,l=(n-s.y)/e.height,c=Math.min(a,l),u=co(c,o,r),f=e.x+e.width/2,d=e.y+e.height/2,m=t/2-f*u,b=n/2-d*u,g=ob(e,m,b,u,t,n),w={left:Math.min(g.left-s.left,0),top:Math.min(g.top-s.top,0),right:Math.min(g.right-s.right,0),bottom:Math.min(g.bottom-s.bottom,0)};return{x:m-w.left+w.right,y:b-w.top+w.bottom,zoom:u}},go=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function On(e){return e!=null&&e!=="parent"}function at(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function pl(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function hl(e,t={width:0,height:0},n,o,r){let i={...e},s=o.get(n);if(s){let a=s.origin||r;i.x+=s.internals.positionAbsolute.x-(t.width??0)*a[0],i.y+=s.internals.positionAbsolute.y-(t.height??0)*a[1]}return i}function ml(e,t){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}function nu(){let e,t;return{promise:new Promise((o,r)=>{e=o,t=r}),resolve:e,reject:t}}function ou(e){return{...rl,...e||{}}}function gl(e){return e===null?null:e?"valid":"invalid"}function yr(e,{snapGrid:t=[0,0],snapToGrid:n=!1,transform:o,containerBounds:r}){let{x:i,y:s}=st(e),a=mo({x:i-(r?.left??0),y:s-(r?.top??0)},o),{x:l,y:c}=n?ho(a,t):a;return{xSnapped:l,ySnapped:c,...a}}var ts=e=>({width:e.offsetWidth,height:e.offsetHeight}),yl=e=>e?.getRootNode?.()||window?.document,rb=["INPUT","SELECT","TEXTAREA"];function bl(e){let t=e.composedPath?.()?.[0]||e.target;return t?.nodeType!==1?!1:rb.includes(t.nodeName)||t.hasAttribute("contenteditable")||!!t.closest(".nokey")}var wl=e=>"clientX"in e,st=(e,t)=>{let n=wl(e),o=n?e.clientX:e.touches?.[0].clientX,r=n?e.clientY:e.touches?.[0].clientY;return{x:o-(t?.left??0),y:r-(t?.top??0)}},zd=(e,t,n,o,r)=>{let i=t.querySelectorAll(`.${e}`);return!i||!i.length?null:Array.from(i).map(s=>{let a=s.getBoundingClientRect();return{id:s.getAttribute("data-handleid"),type:e,nodeId:r,position:s.getAttribute("data-handlepos"),x:(a.left-n.left)/o,y:(a.top-n.top)/o,...ts(s)}})};function ns({sourceX:e,sourceY:t,targetX:n,targetY:o,sourceControlX:r,sourceControlY:i,targetControlX:s,targetControlY:a}){let l=e*.125+r*.375+s*.375+n*.125,c=t*.125+i*.375+a*.375+o*.125,u=Math.abs(l-e),f=Math.abs(c-t);return[l,c,u,f]}function Ui(e,t){return e>=0?.5*e:t*25*Math.sqrt(-e)}function Bd({pos:e,x1:t,y1:n,x2:o,y2:r,c:i}){switch(e){case ee.Left:return[t-Ui(t-o,i),n];case ee.Right:return[t+Ui(o-t,i),n];case ee.Top:return[t,n-Ui(n-r,i)];case ee.Bottom:return[t,n+Ui(r-n,i)]}}function os({sourceX:e,sourceY:t,sourcePosition:n=ee.Bottom,targetX:o,targetY:r,targetPosition:i=ee.Top,curvature:s=.25}){let[a,l]=Bd({pos:n,x1:e,y1:t,x2:o,y2:r,c:s}),[c,u]=Bd({pos:i,x1:o,y1:r,x2:e,y2:t,c:s}),[f,d,m,b]=ns({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:a,sourceControlY:l,targetControlX:c,targetControlY:u});return[`M${e},${t} C${a},${l} ${c},${u} ${o},${r}`,f,d,m,b]}function xl({sourceX:e,sourceY:t,targetX:n,targetY:o}){let r=Math.abs(n-e)/2,i=n<e?n+r:n-r,s=Math.abs(o-t)/2,a=o<t?o+s:o-s;return[i,a,r,s]}function ru({sourceNode:e,targetNode:t,selected:n=!1,zIndex:o=0,elevateOnSelect:r=!1,zIndexMode:i="basic"}){if(i==="manual")return o;let s=r&&n?o+1e3:o,a=Math.max(e.parentId||r&&e.selected?e.internals.z:0,t.parentId||r&&t.selected?t.internals.z:0);return s+a}function iu({sourceNode:e,targetNode:t,width:n,height:o,transform:r}){let i=Ji(Gi(e),Gi(t));i.x===i.x2&&(i.x2+=1),i.y===i.y2&&(i.y2+=1);let s={x:-r[0]/r[2],y:-r[1]/r[2],width:n/r[2],height:o/r[2]};return wr(s,es(i))>0}var ib=({source:e,sourceHandle:t,target:n,targetHandle:o})=>`xy-edge__${e}${t||""}-${n}${o||""}`,sb=(e,t)=>t.some(n=>n.source===e.source&&n.target===e.target&&(n.sourceHandle===e.sourceHandle||!n.sourceHandle&&!e.sourceHandle)&&(n.targetHandle===e.targetHandle||!n.targetHandle&&!e.targetHandle)),su=(e,t,n={})=>{if(!e.source||!e.target)return n.onError?.("006",et.error006()),t;let o=n.getEdgeId||ib,r;return sl(e)?r={...e}:r={...e,id:o(e)},sb(r,t)?t:(r.sourceHandle===null&&delete r.sourceHandle,r.targetHandle===null&&delete r.targetHandle,t.concat(r))};function rs({sourceX:e,sourceY:t,targetX:n,targetY:o}){let[r,i,s,a]=xl({sourceX:e,sourceY:t,targetX:n,targetY:o});return[`M ${e},${t}L ${n},${o}`,r,i,s,a]}var Vd={[ee.Left]:{x:-1,y:0},[ee.Right]:{x:1,y:0},[ee.Top]:{x:0,y:-1},[ee.Bottom]:{x:0,y:1}},ab=({source:e,sourcePosition:t=ee.Bottom,target:n})=>t===ee.Left||t===ee.Right?e.x<n.x?{x:1,y:0}:{x:-1,y:0}:e.y<n.y?{x:0,y:1}:{x:0,y:-1},Kd=(e,t)=>Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2)),lb=(e,t,n)=>e.x===t.x&&t.x===n.x&&(t.y-e.y)*(n.y-t.y)>=0||e.y===t.y&&t.y===n.y&&(t.x-e.x)*(n.x-t.x)>=0;function cb({source:e,sourcePosition:t=ee.Bottom,target:n,targetPosition:o=ee.Top,center:r,offset:i,stepPosition:s}){let a=Vd[t],l=Vd[o],c={x:e.x+a.x*i,y:e.y+a.y*i},u={x:n.x+l.x*i,y:n.y+l.y*i},f=ab({source:c,sourcePosition:t,target:u}),d=f.x!==0?"x":"y",m=f[d],b=[],g,w,x={x:0,y:0},S={x:0,y:0},[,,y,v]=xl({sourceX:e.x,sourceY:e.y,targetX:n.x,targetY:n.y});if(a[d]*l[d]===-1){d==="x"?(g=r.x??c.x+(u.x-c.x)*s,w=r.y??(c.y+u.y)/2):(g=r.x??(c.x+u.x)/2,w=r.y??c.y+(u.y-c.y)*s);let E=[{x:g,y:c.y},{x:g,y:u.y}],T=[{x:c.x,y:w},{x:u.x,y:w}];a[d]===m?b=d==="x"?E:T:b=d==="x"?T:E}else{let E=[{x:c.x,y:u.y}],T=[{x:u.x,y:c.y}];if(d==="x"?b=a.x===m?T:E:b=a.y===m?E:T,t===o){let k=Math.abs(e[d]-n[d]);if(k<=i){let I=Math.min(i-1,i-k);a[d]===m?x[d]=(c[d]>e[d]?-1:1)*I:S[d]=(u[d]>n[d]?-1:1)*I}}if(t!==o){let k=d==="x"?"y":"x",I=a[d]===l[k],M=c[k]>u[k],D=c[k]<u[k];(a[d]===1&&(!I&&M||I&&D)||a[d]!==1&&(!I&&D||I&&M))&&(b=d==="x"?E:T)}let Y={x:c.x+x.x,y:c.y+x.y},H={x:u.x+S.x,y:u.y+S.y},V=Math.max(Math.abs(Y.x-b[0].x),Math.abs(H.x-b[0].x)),K=Math.max(Math.abs(Y.y-b[0].y),Math.abs(H.y-b[0].y));V>=K?(g=(Y.x+H.x)/2,w=b[0].y):(g=b[0].x,w=(Y.y+H.y)/2)}let _={x:c.x+x.x,y:c.y+x.y},N={x:u.x+S.x,y:u.y+S.y},A=[];for(let E of[e,_,...b,N,n]){let[T,Y]=A.slice(-2);Y&&lb(T,Y,E)&&A.pop(),A.push(E)}return[A,g,w,y,v]}function db(e,t,n,o){let r=Math.min(Kd(e,t)/2,Kd(t,n)/2,o),{x:i,y:s}=t;if(e.x===i&&i===n.x||e.y===s&&s===n.y)return`L${i} ${s}`;if(e.y===s){let c=e.x<n.x?-1:1,u=e.y<n.y?1:-1;return`L ${i+r*c},${s}Q ${i},${s} ${i},${s+r*u}`}let a=e.x<n.x?1:-1,l=e.y<n.y?-1:1;return`L ${i},${s+r*l}Q ${i},${s} ${i+r*a},${s}`}function vr({sourceX:e,sourceY:t,sourcePosition:n=ee.Bottom,targetX:o,targetY:r,targetPosition:i=ee.Top,borderRadius:s=5,centerX:a,centerY:l,offset:c=20,stepPosition:u=.5}){let[f,d,m,b,g]=cb({source:{x:e,y:t},sourcePosition:n,target:{x:o,y:r},targetPosition:i,center:{x:a,y:l},offset:c,stepPosition:u}),w=`M${f[0].x} ${f[0].y}`;for(let x=1;x<f.length-1;x++)w+=db(f[x-1],f[x],f[x+1],s);return w+=`L${f[f.length-1].x} ${f[f.length-1].y}`,[w,d,m,b,g]}function Fd(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function au(e){let{sourceNode:t,targetNode:n}=e;if(!Fd(t)||!Fd(n))return null;let o=t.internals.handleBounds||qd(t.handles),r=n.internals.handleBounds||qd(n.handles),i=Yd(o?.source??[],e.sourceHandle),s=Yd(e.connectionMode===un.Strict?r?.target??[]:(r?.target??[]).concat(r?.source??[]),e.targetHandle);if(!i||!s)return e.onError?.("008",et.error008(i?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let a=i?.position||ee.Bottom,l=s?.position||ee.Top,c=fn(t,i,a),u=fn(n,s,l);return{sourceX:c.x,sourceY:c.y,targetX:u.x,targetY:u.y,sourcePosition:a,targetPosition:l}}function qd(e){if(!e)return null;let t=[],n=[];for(let o of e)o.width=o.width??1,o.height=o.height??1,o.type==="source"?t.push(o):o.type==="target"&&n.push(o);return{source:t,target:n}}function fn(e,t,n=ee.Left,o=!1){let r=(t?.x??0)+e.internals.positionAbsolute.x,i=(t?.y??0)+e.internals.positionAbsolute.y,{width:s,height:a}=t??at(e);if(o)return{x:r+s/2,y:i+a/2};switch(t?.position??n){case ee.Top:return{x:r+s/2,y:i};case ee.Right:return{x:r+s,y:i+a/2};case ee.Bottom:return{x:r+s/2,y:i+a};case ee.Left:return{x:r,y:i+a/2}}}function Yd(e,t){return e&&(t?e.find(n=>n.id===t):e[0])||null}function is(e,t){return e?typeof e=="string"?e:`${t?`${t}__`:""}${Object.keys(e).sort().map(o=>`${o}=${e[o]}`).join("&")}`:""}function lu(e,{id:t,defaultColor:n,defaultMarkerStart:o,defaultMarkerEnd:r}){let i=new Set;return e.reduce((s,a)=>([a.markerStart||o,a.markerEnd||r].forEach(l=>{if(l&&typeof l=="object"){let c=is(l,t);i.has(c)||(s.push({id:c,color:l.color||n,...l}),i.add(c))}}),s),[]).sort((s,a)=>s.id.localeCompare(a.id))}var cu=1e3,ub=10,vl={nodeOrigin:[0,0],nodeExtent:uo,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},fb={...vl,checkEquality:!0};function kl(e,t){let n={...e};for(let o in t)t[o]!==void 0&&(n[o]=t[o]);return n}function du(e,t,n){let o=kl(vl,n);for(let r of e.values())if(r.parentId)Nl(r,e,t,o);else{let i=br(r,o.nodeOrigin),s=On(r.extent)?r.extent:o.nodeExtent,a=Tn(i,s,at(r));r.internals.positionAbsolute=a}}function pb(e,t){if(!e.handles)return e.measured?t?.internals.handleBounds:void 0;let n=[],o=[];for(let r of e.handles){let i={id:r.id,width:r.width??1,height:r.height??1,nodeId:e.id,x:r.x,y:r.y,position:r.position,type:r.type};r.type==="source"?n.push(i):r.type==="target"&&o.push(i)}return{source:n,target:o}}function Sl(e){return e==="manual"}function ss(e,t,n,o={}){let r=kl(fb,o),i={i:0},s=new Map(t),a=r?.elevateNodesOnSelect&&!Sl(r.zIndexMode)?cu:0,l=e.length>0,c=!1;t.clear(),n.clear();for(let u of e){let f=s.get(u.id);if(r.checkEquality&&u===f?.internals.userNode)t.set(u.id,f);else{let d=br(u,r.nodeOrigin),m=On(u.extent)?u.extent:r.nodeExtent,b=Tn(d,m,at(u));f={...r.defaults,...u,measured:{width:u.measured?.width,height:u.measured?.height},internals:{positionAbsolute:b,handleBounds:pb(u,f),z:uu(u,a,r.zIndexMode),userNode:u}},t.set(u.id,f)}(f.measured===void 0||f.measured.width===void 0||f.measured.height===void 0)&&!f.hidden&&(l=!1),u.parentId&&Nl(f,t,n,o,i),c||(c=u.selected??!1)}return{nodesInitialized:l,hasSelectedNodes:c}}function hb(e,t){if(!e.parentId)return;let n=t.get(e.parentId);n?n.set(e.id,e):t.set(e.parentId,new Map([[e.id,e]]))}function Nl(e,t,n,o,r){let{elevateNodesOnSelect:i,nodeOrigin:s,nodeExtent:a,zIndexMode:l}=kl(vl,o),c=e.parentId,u=t.get(c);if(!u){console.warn(`Parent node ${c} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}hb(e,n),r&&!u.parentId&&u.internals.rootParentIndex===void 0&&l==="auto"&&(u.internals.rootParentIndex=++r.i,u.internals.z=u.internals.z+r.i*ub),r&&u.internals.rootParentIndex!==void 0&&(r.i=u.internals.rootParentIndex);let f=i&&!Sl(l)?cu:0,{x:d,y:m,z:b}=mb(e,u,s,a,f,l),{positionAbsolute:g}=e.internals,w=d!==g.x||m!==g.y;(w||b!==e.internals.z)&&t.set(e.id,{...e,internals:{...e.internals,positionAbsolute:w?{x:d,y:m}:g,z:b}})}function uu(e,t,n){let o=it(e.zIndex)?e.zIndex:0;return Sl(n)?o:o+(e.selected?t:0)}function mb(e,t,n,o,r,i){let{x:s,y:a}=t.internals.positionAbsolute,l=at(e),c=br(e,n),u=On(e.extent)?Tn(c,e.extent,l):c,f=Tn({x:s+u.x,y:a+u.y},o,l);e.extent==="parent"&&(f=eu(f,l,t));let d=uu(e,r,i),m=t.internals.z??0;return{x:f.x,y:f.y,z:m>=d?m+1:d}}function as(e,t,n,o=[0,0]){let r=[],i=new Map;for(let s of e){let a=t.get(s.parentId);if(!a)continue;let l=i.get(s.parentId)?.expandedRect??po(a),c=dl(l,s.rect);i.set(s.parentId,{expandedRect:c,parent:a})}return i.size>0&&i.forEach(({expandedRect:s,parent:a},l)=>{let c=a.internals.positionAbsolute,u=at(a),f=a.origin??o,d=s.x<c.x?Math.round(Math.abs(c.x-s.x)):0,m=s.y<c.y?Math.round(Math.abs(c.y-s.y)):0,b=Math.max(u.width,Math.round(s.width)),g=Math.max(u.height,Math.round(s.height)),w=(b-u.width)*f[0],x=(g-u.height)*f[1];(d>0||m>0||w||x)&&(r.push({id:l,type:"position",position:{x:a.position.x-d+w,y:a.position.y-m+x}}),n.get(l)?.forEach(S=>{e.some(y=>y.id===S.id)||r.push({id:S.id,type:"position",position:{x:S.position.x+d,y:S.position.y+m}})})),(u.width<s.width||u.height<s.height||d||m)&&r.push({id:l,type:"dimensions",setAttributes:!0,dimensions:{width:b+(d?f[0]*d-w:0),height:g+(m?f[1]*m-x:0)}})}),r}function fu(e,t,n,o,r,i,s){let a=o?.querySelector(".xyflow__viewport"),l=!1;if(!a)return{changes:[],updatedInternals:l};let c=[],u=window.getComputedStyle(a),{m22:f}=new window.DOMMatrixReadOnly(u.transform),d=[];for(let m of e.values()){let b=t.get(m.id);if(!b)continue;if(b.hidden){t.set(b.id,{...b,internals:{...b.internals,handleBounds:void 0}}),l=!0;continue}let g=ts(m.nodeElement),w=b.measured.width!==g.width||b.measured.height!==g.height;if(!!(g.width&&g.height&&(w||!b.internals.handleBounds||m.force))){let S=m.nodeElement.getBoundingClientRect(),y=On(b.extent)?b.extent:i,{positionAbsolute:v}=b.internals;if(b.parentId&&b.extent==="parent"){let N=t.get(b.parentId);N&&(v=eu(v,g,N))}else y&&(v=Tn(v,y,g));let _={...b,measured:g,internals:{...b.internals,positionAbsolute:v,handleBounds:{source:zd("source",m.nodeElement,S,f,b.id),target:zd("target",m.nodeElement,S,f,b.id)}}};t.set(b.id,_),b.parentId&&Nl(_,t,n,{nodeOrigin:r,zIndexMode:s}),l=!0,w&&(c.push({id:b.id,type:"dimensions",dimensions:g}),b.expandParent&&b.parentId&&d.push({id:b.id,parentId:b.parentId,rect:po(_,r)}))}}if(d.length>0){let m=as(d,t,n,r);c.push(...m)}return{changes:c,updatedInternals:l}}async function pu({delta:e,panZoom:t,transform:n,translateExtent:o,width:r,height:i}){if(!t||!e.x&&!e.y)return!1;let s=await t.setViewportConstrained({x:n[0]+e.x,y:n[1]+e.y,zoom:n[2]},[[0,0],[r,i]],o);return!!s&&(s.x!==n[0]||s.y!==n[1]||s.k!==n[2])}function Wd(e,t,n,o,r,i){let s=r,a=o.get(s)||new Map;o.set(s,a.set(n,t)),s=`${r}-${e}`;let l=o.get(s)||new Map;if(o.set(s,l.set(n,t)),i){s=`${r}-${e}-${i}`;let c=o.get(s)||new Map;o.set(s,c.set(n,t))}}function _l(e,t,n){e.clear(),t.clear();for(let o of n){let{source:r,target:i,sourceHandle:s=null,targetHandle:a=null}=o,l={edgeId:o.id,source:r,target:i,sourceHandle:s,targetHandle:a},c=`${r}-${s}--${i}-${a}`,u=`${i}-${a}--${r}-${s}`;Wd("source",l,u,e,r,s),Wd("target",l,c,e,i,a),t.set(o.id,o)}}function hu(e,t){if(!e.parentId)return!1;let n=t.get(e.parentId);return n?n.selected?!0:hu(n,t):!1}function jd(e,t,n){let o=e;do{if(o?.matches?.(t))return!0;if(o===n)return!1;o=o?.parentElement}while(o);return!1}function gb(e,t,n,o,r){let i=new Map;for(let[s,a]of e)if((r?a.id===o:a.selected||a.id===o)&&(r||!a.parentId||!hu(a,e))&&(a.draggable||t&&typeof a.draggable>"u")){let c=e.get(s);c&&i.set(s,{id:s,position:c.position||{x:0,y:0},distance:{x:n.x-c.internals.positionAbsolute.x,y:n.y-c.internals.positionAbsolute.y},extent:c.extent,parentId:c.parentId,origin:c.origin,expandParent:c.expandParent,internals:{positionAbsolute:c.internals.positionAbsolute||{x:0,y:0}},measured:{width:c.measured.width??0,height:c.measured.height??0}})}return i}function Ja({nodeId:e,dragItems:t,nodeLookup:n,dragging:o=!0}){let r=[];for(let[s,a]of t){let l=n.get(s)?.internals.userNode;l&&r.push({...l,position:a.position,dragging:o})}if(!e)return[r[0],r];let i=n.get(e)?.internals.userNode;return[i?{...i,position:t.get(e)?.position||i.position,dragging:o}:r[0],r]}function yb({dragItems:e,snapGrid:t,x:n,y:o}){let r=e.values().next().value;if(!r)return null;let i={x:n-r.distance.x,y:o-r.distance.y},s=ho(i,t);return{x:s.x-i.x,y:s.y-i.y}}function mu({onNodeMouseDown:e,getStoreItems:t,onDragStart:n,onDrag:o,onDragStop:r}){let i={x:null,y:null},s=0,a=new Map,l=!1,c={x:0,y:0},u=null,f=!1,d=null,m=!1,b=!1,g=null;function w({noDragClassName:S,handleSelector:y,domNode:v,isSelectable:_,nodeId:N,nodeClickDistance:A=0}){d=Be(v);function E({x:V,y:K}){let{nodeLookup:k,nodeExtent:I,snapGrid:M,snapToGrid:D,nodeOrigin:L,onNodeDrag:P,onSelectionDrag:F,onError:q,updateNodePositions:j}=t();i={x:V,y:K};let te=!1,G=a.size>1,re=G&&I?nl(fo(a)):null,ae=G&&D?yb({dragItems:a,snapGrid:M,x:V,y:K}):null;for(let[oe,B]of a){if(!k.has(oe))continue;let Z={x:V-B.distance.x,y:K-B.distance.y};D&&(Z=ae?{x:Math.round(Z.x+ae.x),y:Math.round(Z.y+ae.y)}:ho(Z,M));let ie=null;if(G&&I&&!B.extent&&re){let{positionAbsolute:ne}=B.internals,le=ne.x-re.x+I[0][0],de=ne.x+B.measured.width-re.x2+I[1][0],me=ne.y-re.y+I[0][1],Me=ne.y+B.measured.height-re.y2+I[1][1];ie=[[le,me],[de,Me]]}let{position:se,positionAbsolute:Q}=cl({nodeId:oe,nextPosition:Z,nodeLookup:k,nodeExtent:ie||I,nodeOrigin:L,onError:q});te=te||B.position.x!==se.x||B.position.y!==se.y,B.position=se,B.internals.positionAbsolute=Q}if(b=b||te,!!te&&(j(a,!0),g&&(o||P||!N&&F))){let[oe,B]=Ja({nodeId:N,dragItems:a,nodeLookup:k});o?.(g,a,oe,B),P?.(g,oe,B),N||F?.(g,B)}}async function T(){if(!u)return;let{transform:V,panBy:K,autoPanSpeed:k,autoPanOnNodeDrag:I}=t();if(!I){l=!1,cancelAnimationFrame(s);return}let[M,D]=Qi(c,u,k);(M!==0||D!==0)&&(i.x=(i.x??0)-M/V[2],i.y=(i.y??0)-D/V[2],await K({x:M,y:D})&&E(i)),s=requestAnimationFrame(T)}function Y(V){let{nodeLookup:K,multiSelectionActive:k,nodesDraggable:I,transform:M,snapGrid:D,snapToGrid:L,selectNodesOnDrag:P,onNodeDragStart:F,onSelectionDragStart:q,unselectNodesAndEdges:j}=t();f=!0;let te=!!N&&!k&&!K.get(N)?.selected;(!P||!_)&&!k&&N&&(K.get(N)?.selected||j()),_&&P&&N&&e?.(N);let G=yr(V.sourceEvent,{transform:M,snapGrid:D,snapToGrid:L,containerBounds:u});if(i=G,a=gb(K,I,G,N,te),a.size>0&&(n||F||!N&&q)){let[re,ae]=Ja({nodeId:N,dragItems:a,nodeLookup:K});n?.(V.sourceEvent,a,re,ae),F?.(V.sourceEvent,re,ae),N||q?.(V.sourceEvent,ae)}}let H=_a().clickDistance(A).on("start",V=>{let{domNode:K,nodeDragThreshold:k,transform:I,snapGrid:M,snapToGrid:D}=t();u=K?.getBoundingClientRect()||null,m=!1,b=!1,g=V.sourceEvent,k===0&&Y(V),i=yr(V.sourceEvent,{transform:I,snapGrid:M,snapToGrid:D,containerBounds:u}),c=st(V.sourceEvent,u)}).on("drag",V=>{let{autoPanOnNodeDrag:K,transform:k,snapGrid:I,snapToGrid:M,nodeDragThreshold:D,nodeLookup:L}=t(),P=yr(V.sourceEvent,{transform:k,snapGrid:I,snapToGrid:M,containerBounds:u});if(g=V.sourceEvent,(V.sourceEvent.type==="touchmove"&&V.sourceEvent.touches.length>1||N&&!L.has(N))&&(m=!0),!m){if(!l&&K&&f&&(l=!0,T()),!f){let F=st(V.sourceEvent,u),q=F.x-c.x,j=F.y-c.y;Math.sqrt(q*q+j*j)>D&&Y(V)}(i.x!==P.xSnapped||i.y!==P.ySnapped)&&a&&f&&(c=st(V.sourceEvent,u),E(P))}}).on("end",V=>{if(!f||m){m&&a.size>0&&t().updateNodePositions(a,!1);return}if(l=!1,f=!1,cancelAnimationFrame(s),a.size>0){let{nodeLookup:K,updateNodePositions:k,onNodeDragStop:I,onSelectionDragStop:M}=t();if(b&&(k(a,!1),b=!1),r||I||!N&&M){let[D,L]=Ja({nodeId:N,dragItems:a,nodeLookup:K,dragging:!1});r?.(V.sourceEvent,a,D,L),I?.(V.sourceEvent,D,L),N||M?.(V.sourceEvent,L)}}}).filter(V=>{let K=V.target;return!V.button&&(!S||!jd(K,`.${S}`,v))&&(!y||jd(K,y,v))});d.call(H)}function x(){d?.on(".drag",null)}return{update:w,destroy:x}}function bb(e,t,n){let o=[],r={x:e.x-n,y:e.y-n,width:n*2,height:n*2};for(let i of t.values())wr(r,po(i))>0&&o.push(i);return o}var wb=250;function xb(e,t,n,o){let r=[],i=1/0,s=bb(e,n,t+wb);for(let a of s){let l=[...a.internals.handleBounds?.source??[],...a.internals.handleBounds?.target??[]];for(let c of l){if(o.nodeId===c.nodeId&&o.type===c.type&&o.id===c.id)continue;let{x:u,y:f}=fn(a,c,c.position,!0),d=Math.sqrt(Math.pow(u-e.x,2)+Math.pow(f-e.y,2));d>t||(d<i?(r=[{...c,x:u,y:f}],i=d):d===i&&r.push({...c,x:u,y:f}))}}if(!r.length)return null;if(r.length>1){let a=o.type==="source"?"target":"source";return r.find(l=>l.type===a)??r[0]}return r[0]}function gu(e,t,n,o,r,i=!1){let s=o.get(e);if(!s)return null;let a=r==="strict"?s.internals.handleBounds?.[t]:[...s.internals.handleBounds?.source??[],...s.internals.handleBounds?.target??[]],l=(n?a?.find(c=>c.id===n):a?.[0])??null;return l&&i?{...l,...fn(s,l,l.position,!0)}:l}function yu(e,t){return e||(t?.classList.contains("target")?"target":t?.classList.contains("source")?"source":null)}function vb(e,t){let n=null;return t?n=!0:e&&!t&&(n=!1),n}var bu=()=>!0;function kb(e,{connectionMode:t,connectionRadius:n,handleId:o,nodeId:r,edgeUpdaterType:i,isTarget:s,domNode:a,nodeLookup:l,lib:c,autoPanOnConnect:u,flowId:f,panBy:d,cancelConnection:m,onConnectStart:b,onConnect:g,onConnectEnd:w,isValidConnection:x=bu,onReconnectEnd:S,updateConnection:y,getTransform:v,getFromHandle:_,autoPanSpeed:N,dragThreshold:A=1,handleDomNode:E}){let T=yl(e.target),Y=0,H,{x:V,y:K}=st(e),k=yu(i,E),I=a?.getBoundingClientRect(),M=!1;if(!I||!k)return;let D=gu(r,k,o,l,t);if(!D)return;let L=st(e,I),P=!1,F=null,q=!1,j=null;function te(){if(!u||!I)return;let[se,Q]=Qi(L,I,N);d({x:se,y:Q}),Y=requestAnimationFrame(te)}let G={...D,nodeId:r,type:k,position:D.position},re=l.get(r),oe={inProgress:!0,isValid:null,from:fn(re,G,ee.Left,!0),fromHandle:G,fromPosition:G.position,fromNode:re,to:L,toHandle:null,toPosition:Rd[G.position],toNode:null,pointer:L};function B(){M=!0,y(oe),b?.(e,{nodeId:r,handleId:o,handleType:k})}A===0&&B();function Z(se){if(!M){let{x:Me,y:Xe}=st(se),ye=Me-V,tt=Xe-K;if(!(ye*ye+tt*tt>A*A))return;B()}if(!_()||!G){ie(se);return}let Q=v();L=st(se,I),H=xb(mo(L,Q,!1,[1,1]),n,l,G),P||(te(),P=!0);let ne=wu(se,{handle:H,connectionMode:t,fromNodeId:r,fromHandleId:o,fromType:s?"target":"source",isValidConnection:x,doc:T,lib:c,flowId:f,nodeLookup:l});j=ne.handleDomNode,F=ne.connection,q=vb(!!H,ne.isValid);let le=l.get(r),de=le?fn(le,G,ee.Left,!0):oe.from,me={...oe,from:de,isValid:q,to:ne.toHandle&&q?Dn({x:ne.toHandle.x,y:ne.toHandle.y},Q):L,toHandle:ne.toHandle,toPosition:q&&ne.toHandle?ne.toHandle.position:Rd[G.position],toNode:ne.toHandle?l.get(ne.toHandle.nodeId):null,pointer:L};y(me),oe=me}function ie(se){if(!("touches"in se&&se.touches.length>0)){if(M){(H||j)&&F&&q&&g?.(F);let{inProgress:Q,...ne}=oe,le={...ne,toPosition:oe.toHandle?oe.toPosition:null};w?.(se,le),i&&S?.(se,le)}m(),cancelAnimationFrame(Y),P=!1,q=!1,F=null,j=null,T.removeEventListener("mousemove",Z),T.removeEventListener("mouseup",ie),T.removeEventListener("touchmove",Z),T.removeEventListener("touchend",ie)}}T.addEventListener("mousemove",Z),T.addEventListener("mouseup",ie),T.addEventListener("touchmove",Z),T.addEventListener("touchend",ie)}function wu(e,{handle:t,connectionMode:n,fromNodeId:o,fromHandleId:r,fromType:i,doc:s,lib:a,flowId:l,isValidConnection:c=bu,nodeLookup:u}){let f=i==="target",d=t?s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`):null,{x:m,y:b}=st(e),g=s.elementFromPoint(m,b),w=g?.classList.contains(`${a}-flow__handle`)?g:d,x={handleDomNode:w,isValid:!1,connection:null,toHandle:null};if(w){let S=yu(void 0,w),y=w.getAttribute("data-nodeid"),v=w.getAttribute("data-handleid"),_=w.classList.contains("connectable"),N=w.classList.contains("connectableend");if(!y||!S)return x;let A={source:f?y:o,sourceHandle:f?v:r,target:f?o:y,targetHandle:f?r:v};x.connection=A;let T=_&&N&&(n===un.Strict?f&&S==="source"||!f&&S==="target":y!==o||v!==r);x.isValid=T&&c(A),x.toHandle=gu(y,S,v,u,n,!0)}return x}var ls={onPointerDown:kb,isValid:wu};function xu({domNode:e,panZoom:t,getTransform:n,getViewScale:o}){let r=Be(e);function i({translateExtent:a,width:l,height:c,zoomStep:u=1,pannable:f=!0,zoomable:d=!0,inversePan:m=!1}){let b=y=>{if(y.sourceEvent.type!=="wheel"||!t)return;let v=n(),_=y.sourceEvent.ctrlKey&&go()?10:1,N=-y.sourceEvent.deltaY*(y.sourceEvent.deltaMode===1?.05:y.sourceEvent.deltaMode?1:.002)*u,A=v[2]*Math.pow(2,N*_);t.scaleTo(A)},g=[0,0],w=y=>{(y.sourceEvent.type==="mousedown"||y.sourceEvent.type==="touchstart")&&(g=[y.sourceEvent.clientX??y.sourceEvent.touches[0].clientX,y.sourceEvent.clientY??y.sourceEvent.touches[0].clientY])},x=y=>{let v=n();if(y.sourceEvent.type!=="mousemove"&&y.sourceEvent.type!=="touchmove"||!t)return;let _=[y.sourceEvent.clientX??y.sourceEvent.touches[0].clientX,y.sourceEvent.clientY??y.sourceEvent.touches[0].clientY],N=[_[0]-g[0],_[1]-g[1]];g=_;let A=o()*Math.max(v[2],Math.log(v[2]))*(m?-1:1),E={x:v[0]-N[0]*A,y:v[1]-N[1]*A},T=[[0,0],[l,c]];t.setViewportConstrained({x:E.x,y:E.y,zoom:v[2]},T,a)},S=Qa().on("start",w).on("zoom",f?x:null).on("zoom.wheel",d?b:null);r.call(S,{})}function s(){r.on("zoom",null)}return{update:i,destroy:s,pointer:je}}var cs=e=>({x:e.x,y:e.y,zoom:e.k}),el=({x:e,y:t,zoom:n})=>gr.translate(e,t).scale(n),dn=(e,t)=>e.target.closest(`.${t}`),vu=(e,t)=>t===2&&Array.isArray(e)&&e.includes(2),Sb=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,tl=(e,t=0,n=Sb,o=()=>{})=>{let r=typeof t=="number"&&t>0;return r||o(),r?e.transition().duration(t).ease(n).on("end",o):e},ku=e=>{let t=e.ctrlKey&&go()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*t};function Nb({zoomPanValues:e,noWheelClassName:t,d3Selection:n,d3Zoom:o,panOnScrollMode:r,panOnScrollSpeed:i,zoomOnPinch:s,onPanZoomStart:a,onPanZoom:l,onPanZoomEnd:c}){return u=>{if(dn(u,t))return u.ctrlKey&&u.preventDefault(),!1;u.preventDefault(),u.stopImmediatePropagation();let f=n.property("__zoom").k||1;if(u.ctrlKey&&s){let w=je(u),x=ku(u),S=f*Math.pow(2,x);o.scaleTo(n,S,w,u);return}let d=u.deltaMode===1?20:1,m=r===Ut.Vertical?0:u.deltaX*d,b=r===Ut.Horizontal?0:u.deltaY*d;!go()&&u.shiftKey&&r!==Ut.Vertical&&(m=u.deltaY*d,b=0),o.translateBy(n,-(m/f)*i,-(b/f)*i,{internal:!0});let g=cs(n.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?l?.(u,g):(e.isPanScrolling=!0,a?.(u,g)),e.panScrollTimeout=setTimeout(()=>{c?.(u,g),e.isPanScrolling=!1},150)}}function _b({noWheelClassName:e,preventScrolling:t,d3ZoomHandler:n}){return function(o,r){let i=o.type==="wheel",s=!t&&i&&!o.ctrlKey,a=dn(o,e);if(o.ctrlKey&&i&&a&&o.preventDefault(),s||a)return null;o.preventDefault(),n.call(this,o,r)}}function Eb({zoomPanValues:e,onDraggingChange:t,onPanZoomStart:n}){return o=>{if(o.sourceEvent?.internal)return;let r=cs(o.transform);e.mouseButton=o.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=r,o.sourceEvent?.type==="mousedown"&&t(!0),n&&n?.(o.sourceEvent,r)}}function Cb({zoomPanValues:e,panOnDrag:t,onPaneContextMenu:n,onTransformChange:o,onPanZoom:r}){return i=>{e.usedRightMouseButton=!!(n&&vu(t,e.mouseButton??0)),i.sourceEvent?.sync||o([i.transform.x,i.transform.y,i.transform.k]),r&&!i.sourceEvent?.internal&&r?.(i.sourceEvent,cs(i.transform))}}function Mb({zoomPanValues:e,panOnDrag:t,panOnScroll:n,onDraggingChange:o,onPanZoomEnd:r,onPaneContextMenu:i}){return s=>{if(!s.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,i&&vu(t,e.mouseButton??0)&&!e.usedRightMouseButton&&s.sourceEvent&&i(s.sourceEvent),e.usedRightMouseButton=!1,o(!1),r)){let a=cs(s.transform);e.prevViewport=a,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{r?.(s.sourceEvent,a)},n?150:0)}}}function Ab({panActivationKeyPressed:e,zoomActivationKeyPressed:t,zoomOnScroll:n,zoomOnPinch:o,panOnDrag:r,panOnScroll:i,zoomOnDoubleClick:s,userSelectionActive:a,noWheelClassName:l,noPanClassName:c,lib:u,connectionInProgress:f}){return d=>{let m=t||n,b=o&&d.ctrlKey,g=d.type==="wheel";if(d.button===1&&d.type==="mousedown"&&(dn(d,`${u}-flow__node`)||dn(d,`${u}-flow__edge`)||dn(d,`${u}-flow__selection`)||dn(d,`${u}-flow__nodesselection`)))return!0;if(!r&&!m&&!i&&!s&&!o||a||f&&!g||dn(d,l)&&g||dn(d,c)&&(!g||i&&g&&!t)||!o&&d.ctrlKey&&g)return!1;if(!o&&d.type==="touchstart"&&d.touches?.length>1)return d.preventDefault(),!1;if(!m&&!i&&!b&&g||!r&&(d.type==="mousedown"||d.type==="touchstart")||Array.isArray(r)&&!r.includes(d.button)&&d.type==="mousedown")return!1;let w=Array.isArray(r)&&r.includes(d.button)||!d.button||d.button<=1;return(!d.ctrlKey||g||e)&&w}}function Su({domNode:e,minZoom:t,maxZoom:n,translateExtent:o,viewport:r,onPanZoom:i,onPanZoomStart:s,onPanZoomEnd:a,onDraggingChange:l}){let c={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},u=e.getBoundingClientRect(),f=[[0,0],[u.width,u.height]],d=typeof ResizeObserver<"u"?new ResizeObserver(K=>{let k=K[0];k?.contentRect&&(f=[[0,0],[k.contentRect.width,k.contentRect.height]])}):null;d?.observe(e);let m=Qa().extent(()=>f).scaleExtent([t,n]).translateExtent(o),b=Be(e).call(m);v({x:r.x,y:r.y,zoom:co(r.zoom,t,n)},[[0,0],[u.width,u.height]],o);let g=b.on("wheel.zoom"),w=b.on("dblclick.zoom");m.wheelDelta(ku);async function x(K,k){return b?new Promise(I=>{m?.interpolate(k?.interpolate==="linear"?oo:ro).transform(tl(b,k?.duration,k?.ease,()=>I(!0)),K)}):!1}function S({noWheelClassName:K,noPanClassName:k,onPaneContextMenu:I,userSelectionActive:M,panOnScroll:D,panOnDrag:L,panOnScrollMode:P,panOnScrollSpeed:F,preventScrolling:q,zoomOnPinch:j,zoomOnScroll:te,zoomOnDoubleClick:G,panActivationKeyPressed:re=!1,zoomActivationKeyPressed:ae,lib:oe,onTransformChange:B,connectionInProgress:Z,paneClickDistance:ie,selectionOnDrag:se}){M&&!c.isZoomingOrPanning&&m.on("zoom",null);let Q=D&&!ae&&!M;m.clickDistance(se?1/0:!it(ie)||ie<0?0:ie);let ne=Q?Nb({zoomPanValues:c,noWheelClassName:K,d3Selection:b,d3Zoom:m,panOnScrollMode:P,panOnScrollSpeed:F,zoomOnPinch:j,onPanZoomStart:s,onPanZoom:i,onPanZoomEnd:a}):_b({noWheelClassName:K,preventScrolling:q,d3ZoomHandler:g});b.on("wheel.zoom",ne,{passive:!1});let le=Eb({zoomPanValues:c,onDraggingChange:l,onPanZoomStart:s});m.on("start",le);let de=Cb({zoomPanValues:c,panOnDrag:L,onPaneContextMenu:!!I,onPanZoom:i,onTransformChange:B});m.on("zoom",de);let me=Mb({zoomPanValues:c,panOnDrag:L,panOnScroll:D,onPaneContextMenu:I,onPanZoomEnd:a,onDraggingChange:l});m.on("end",me);let Me=Ab({panActivationKeyPressed:re,zoomActivationKeyPressed:ae,panOnDrag:L,zoomOnScroll:te,panOnScroll:D,zoomOnDoubleClick:G,zoomOnPinch:j,userSelectionActive:M,noPanClassName:k,noWheelClassName:K,lib:oe,connectionInProgress:Z});m.filter(Me),G?b.on("dblclick.zoom",w):b.on("dblclick.zoom",null)}function y(){m.on("zoom",null),d?.disconnect()}async function v(K,k,I){let M=el(K),D=m?.constrain()(M,k,I);return D&&await x(D),D}async function _(K,k){let I=el(K);return await x(I,k),I}function N(K){if(b){let k=el(K),I=b.property("__zoom");(I.k!==K.zoom||I.x!==K.x||I.y!==K.y)&&m?.transform(b,k,null,{sync:!0})}}function A(){let K=b?Za(b.node()):{x:0,y:0,k:1};return{x:K.x,y:K.y,zoom:K.k}}async function E(K,k){return b?new Promise(I=>{m?.interpolate(k?.interpolate==="linear"?oo:ro).scaleTo(tl(b,k?.duration,k?.ease,()=>I(!0)),K)}):!1}async function T(K,k){return b?new Promise(I=>{m?.interpolate(k?.interpolate==="linear"?oo:ro).scaleBy(tl(b,k?.duration,k?.ease,()=>I(!0)),K)}):!1}function Y(K){m?.scaleExtent(K)}function H(K){m?.translateExtent(K)}function V(K){let k=!it(K)||K<0?0:K;m?.clickDistance(k)}return{update:S,destroy:y,setViewport:_,setViewportConstrained:v,getViewport:A,scaleTo:E,scaleBy:T,setScaleExtent:Y,setTranslateExtent:H,syncViewport:N,setClickDistance:V}}var pn;(function(e){e.Line="line",e.Handle="handle"})(pn||(pn={}));function Ib({width:e,prevWidth:t,height:n,prevHeight:o,affectsX:r,affectsY:i}){let s=e-t,a=n-o,l=[s>0?1:s<0?-1:0,a>0?1:a<0?-1:0];return s&&r&&(l[0]=l[0]*-1),a&&i&&(l[1]=l[1]*-1),l}function Ud(e){let t=e.includes("right")||e.includes("left"),n=e.includes("bottom")||e.includes("top"),o=e.includes("left"),r=e.includes("top");return{isHorizontal:t,isVertical:n,affectsX:o,affectsY:r}}function ln(e,t){return Math.max(0,t-e)}function cn(e,t){return Math.max(0,e-t)}function Xi(e,t,n){return Math.max(0,t-e,e-n)}function Xd(e,t){return e?!t:t}function Tb(e,t,n,o,r,i,s,a){let{affectsX:l,affectsY:c}=t,{isHorizontal:u,isVertical:f}=t,d=u&&f,{xSnapped:m,ySnapped:b}=n,{minWidth:g,maxWidth:w,minHeight:x,maxHeight:S}=o,{x:y,y:v,width:_,height:N,aspectRatio:A}=e,E=Math.floor(u?m-e.pointerX:0),T=Math.floor(f?b-e.pointerY:0),Y=_+(l?-E:E),H=N+(c?-T:T),V=-i[0]*_,K=-i[1]*N,k=Xi(Y,g,w),I=Xi(H,x,S);if(s){let L=0,P=0;l&&E<0?L=ln(y+E+V,s[0][0]):!l&&E>0&&(L=cn(y+Y+V,s[1][0])),c&&T<0?P=ln(v+T+K,s[0][1]):!c&&T>0&&(P=cn(v+H+K,s[1][1])),k=Math.max(k,L),I=Math.max(I,P)}if(a){let L=0,P=0;l&&E>0?L=cn(y+E,a[0][0]):!l&&E<0&&(L=ln(y+Y,a[1][0])),c&&T>0?P=cn(v+T,a[0][1]):!c&&T<0&&(P=ln(v+H,a[1][1])),k=Math.max(k,L),I=Math.max(I,P)}if(r){if(u){let L=Xi(Y/A,x,S)*A;if(k=Math.max(k,L),s){let P=0;!l&&!c||l&&!c&&d?P=cn(v+K+Y/A,s[1][1])*A:P=ln(v+K+(l?E:-E)/A,s[0][1])*A,k=Math.max(k,P)}if(a){let P=0;!l&&!c||l&&!c&&d?P=ln(v+Y/A,a[1][1])*A:P=cn(v+(l?E:-E)/A,a[0][1])*A,k=Math.max(k,P)}}if(f){let L=Xi(H*A,g,w)/A;if(I=Math.max(I,L),s){let P=0;!l&&!c||c&&!l&&d?P=cn(y+H*A+V,s[1][0])/A:P=ln(y+(c?T:-T)*A+V,s[0][0])/A,I=Math.max(I,P)}if(a){let P=0;!l&&!c||c&&!l&&d?P=ln(y+H*A,a[1][0])/A:P=cn(y+(c?T:-T)*A,a[0][0])/A,I=Math.max(I,P)}}}T=T+(T<0?I:-I),E=E+(E<0?k:-k),r&&(d?Y>H*A?T=(Xd(l,c)?-E:E)/A:E=(Xd(l,c)?-T:T)*A:u?(T=E/A,c=l):(E=T*A,l=c));let M=l?y+E:y,D=c?v+T:v;return{width:_+(l?-E:E),height:N+(c?-T:T),x:i[0]*E*(l?-1:1)+M,y:i[1]*T*(c?-1:1)+D}}var Nu={width:0,height:0,x:0,y:0},Db={...Nu,pointerX:0,pointerY:0,aspectRatio:1};function Ob(e,t,n){let o=t.position.x+e.position.x,r=t.position.y+e.position.y,i=e.measured.width??0,s=e.measured.height??0,a=n[0]*i,l=n[1]*s;return[[o-a,r-l],[o+i-a,r+s-l]]}function _u({domNode:e,nodeId:t,getStoreItems:n,onChange:o,onEnd:r}){let i=Be(e),s={controlDirection:Ud("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function a({controlPosition:c,boundaries:u,keepAspectRatio:f,resizeDirection:d,onResizeStart:m,onResize:b,onResizeEnd:g,shouldResize:w}){let x={...Nu},S={...Db};s={boundaries:u,resizeDirection:d,keepAspectRatio:f,controlDirection:Ud(c)};let y,v=null,_=[],N,A,E,T=_a().on("start",Y=>{let{nodeLookup:H,transform:V,snapGrid:K,snapToGrid:k,nodeOrigin:I,paneDomNode:M}=n();if(y=H.get(t),!y)return;v=M?.getBoundingClientRect()??null;let{xSnapped:D,ySnapped:L}=yr(Y.sourceEvent,{transform:V,snapGrid:K,snapToGrid:k,containerBounds:v});x={width:y.measured.width??0,height:y.measured.height??0,x:y.position.x??0,y:y.position.y??0},S={...x,pointerX:D,pointerY:L,aspectRatio:x.width/x.height},N=void 0,A=On(y.extent)?y.extent:void 0,y.parentId&&(y.extent==="parent"||y.expandParent)&&(N=H.get(y.parentId)),N&&y.extent==="parent"&&(A=[[0,0],[N.measured.width,N.measured.height]]),_=[],E=void 0;for(let[P,F]of H)if(F.parentId===t&&(_.push({id:P,position:{...F.position},extent:F.extent}),F.extent==="parent"||F.expandParent)){let q=Ob(F,y,F.origin??I);E?E=[[Math.min(q[0][0],E[0][0]),Math.min(q[0][1],E[0][1])],[Math.max(q[1][0],E[1][0]),Math.max(q[1][1],E[1][1])]]:E=q}m?.(Y,{...x})}).on("drag",Y=>{let{transform:H,snapGrid:V,snapToGrid:K,nodeOrigin:k}=n(),I=yr(Y.sourceEvent,{transform:H,snapGrid:V,snapToGrid:K,containerBounds:v}),M=[];if(!y)return;let{x:D,y:L,width:P,height:F}=x,q={},j=y.origin??k,{width:te,height:G,x:re,y:ae}=Tb(S,s.controlDirection,I,s.boundaries,s.keepAspectRatio,j,A,E),oe=te!==P,B=G!==F,Z=re!==D&&oe,ie=ae!==L&&B;if(!Z&&!ie&&!oe&&!B)return;let se={prevValues:{...x},startX:S.x,startY:S.y,childNodes:_.map(de=>({...de,position:{...de.position}}))};if((Z||ie||j[0]===1||j[1]===1)&&(q.x=Z?re:x.x,q.y=ie?ae:x.y,x.x=q.x,x.y=q.y,_.length>0)){let de=re-D,me=ae-L;for(let Me of _)Me.position={x:Me.position.x-de+j[0]*(te-P),y:Me.position.y-me+j[1]*(G-F)},M.push(Me)}if((oe||B)&&(q.width=oe&&(!s.resizeDirection||s.resizeDirection==="horizontal")?te:x.width,q.height=B&&(!s.resizeDirection||s.resizeDirection==="vertical")?G:x.height,x.width=q.width,x.height=q.height),N&&y.expandParent){let de=j[0]*(q.width??0);q.x&&q.x<de&&(x.x=de,S.x=S.x-(q.x-de));let me=j[1]*(q.height??0);q.y&&q.y<me&&(x.y=me,S.y=S.y-(q.y-me))}let Q=Ib({width:x.width,prevWidth:P,height:x.height,prevHeight:F,affectsX:s.controlDirection.affectsX,affectsY:s.controlDirection.affectsY}),ne={...x,direction:Q};if(w?.(Y,ne)===!1){x=se.prevValues,S.x=se.startX,S.y=se.startY,_.forEach((de,me)=>{de.position=se.childNodes[me].position});return}b?.(Y,ne),o(q,M)}).on("end",Y=>{g?.(Y,{...x}),r?.({...x})});i.call(T)}function l(){i.on(".drag",null)}return{update:a,destroy:l}}var Hu=Hs(require("react"),1),zu=Hs(Ou(),1);var $u={},Pu=e=>{let t,n=new Set,o=(u,f)=>{let d=typeof u=="function"?u(t):u;if(!Object.is(d,t)){let m=t;t=f??(typeof d!="object"||d===null)?d:Object.assign({},t,d),n.forEach(b=>b(t,m))}},r=()=>t,l={setState:o,getState:r,getInitialState:()=>c,subscribe:u=>(n.add(u),()=>n.delete(u)),destroy:()=>{($u.env?$u.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},c=t=e(o,r,l);return l},Lu=e=>e?Pu(e):Pu;var{useDebugValue:Zb}=Hu.default,{useSyncExternalStoreWithSelector:Qb}=zu.default,Jb=e=>e;function Cl(e,t=Jb,n){let o=Qb(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,n);return Zb(o),o}var Ru=(e,t)=>{let n=Lu(e),o=(r,i=t)=>Cl(n,r,i);return Object.assign(o,n),o},Bu=(e,t)=>e?Ru(e,t):Ru;function Ne(e,t){if(Object.is(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;if(e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(let[o,r]of e)if(!Object.is(r,t.get(o)))return!1;return!0}if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let o of e)if(!t.has(o))return!1;return!0}let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;for(let o of n)if(!Object.prototype.hasOwnProperty.call(t,o)||!Object.is(e[o],t[o]))return!1;return!0}var e0=require("react-dom"),hs=(0,O.createContext)(null),t0=hs.Provider,hf=et.error001("react");function ge(e,t){let n=(0,O.useContext)(hs);if(n===null)throw new Error(hf);return Cl(n,e,t)}function ke(){let e=(0,O.useContext)(hs);if(e===null)throw new Error(hf);return(0,O.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var Vu={display:"none"},n0={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},mf="react-flow__node-desc",gf="react-flow__edge-desc",o0="react-flow__aria-live",r0=e=>e.ariaLiveMessage,i0=e=>e.ariaLabelConfig;function s0({rfId:e}){let t=ge(r0);return(0,$.jsx)("div",{id:`${o0}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:n0,children:t})}function a0({rfId:e,disableKeyboardA11y:t}){let n=ge(i0);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)("div",{id:`${mf}-${e}`,style:Vu,children:t?n["node.a11yDescription.default"]:n["node.a11yDescription.keyboardDisabled"]}),(0,$.jsx)("div",{id:`${gf}-${e}`,style:Vu,children:n["edge.a11yDescription.default"]}),!t&&(0,$.jsx)(s0,{rfId:e})]})}var ms=(0,O.forwardRef)(({position:e="top-left",children:t,className:n,style:o,...r},i)=>{let s=`${e}`.split("-");return(0,$.jsx)("div",{className:Ce(["react-flow__panel",n,...s]),style:o,ref:i,...r,children:t})});ms.displayName="Panel";var Ku="https://reactflow.dev?utm_source=attribution";function l0({proOptions:e,position:t="bottom-right"}){return(0,O.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,$.jsx)(ms,{position:t,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${Ku}`,children:(0,$.jsx)("a",{href:Ku,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var c0=e=>{let t=[],n=[];for(let[,o]of e.nodeLookup)o.selected&&t.push(o.internals.userNode);for(let[,o]of e.edgeLookup)o.selected&&n.push(o);return{selectedNodes:t,selectedEdges:n}},us=e=>e.id;function d0(e,t){return Ne(e.selectedNodes.map(us),t.selectedNodes.map(us))&&Ne(e.selectedEdges.map(us),t.selectedEdges.map(us))}function u0({onSelectionChange:e}){let t=ke(),{selectedNodes:n,selectedEdges:o}=ge(c0,d0);return(0,O.useEffect)(()=>{let r={nodes:n,edges:o};e?.(r),t.getState().onSelectionChangeHandlers.forEach(i=>i(r))},[n,o,e]),null}var f0=e=>!!e.onSelectionChangeHandlers;function p0({onSelectionChange:e}){let t=ge(f0);return e||t?(0,$.jsx)(u0,{onSelectionChange:e}):null}var yf=[0,0],h0={x:0,y:0,zoom:1},m0=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],Fu=[...m0,"rfId"],g0=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),qu={translateExtent:uo,nodeOrigin:yf,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function y0(e){let{setNodes:t,setEdges:n,setMinZoom:o,setMaxZoom:r,setTranslateExtent:i,setNodeExtent:s,reset:a,setDefaultNodesAndEdges:l}=ge(g0,Ne),c=ke();(0,O.useEffect)(()=>(l(e.defaultNodes,e.defaultEdges),()=>{u.current=qu,a()}),[]);let u=(0,O.useRef)(qu);return(0,O.useEffect)(()=>{for(let f of Fu){let d=e[f],m=u.current[f];d!==m&&(typeof e[f]>"u"||(f==="nodes"?t(d):f==="edges"?n(d):f==="minZoom"?o(d):f==="maxZoom"?r(d):f==="translateExtent"?i(d):f==="nodeExtent"?s(d):f==="ariaLabelConfig"?c.setState({ariaLabelConfig:ou(d)}):f==="fitView"?c.setState({fitViewQueued:d}):f==="fitViewOptions"?c.setState({fitViewOptions:d}):c.setState({[f]:d})))}u.current=e},Fu.map(f=>e[f])),null}function Yu(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function b0(e){let[t,n]=(0,O.useState)(e==="system"?null:e);return(0,O.useEffect)(()=>{if(e!=="system"){n(e);return}let o=Yu(),r=()=>n(o?.matches?"dark":"light");return r(),o?.addEventListener("change",r),()=>{o?.removeEventListener("change",r)}},[e]),t!==null?t:Yu()?.matches?"dark":"light"}var Wu=typeof document<"u"?document:null;function kr(e=null,t={target:Wu,actInsideInputWithModifier:!0}){let[n,o]=(0,O.useState)(!1),r=(0,O.useRef)(!1),i=(0,O.useRef)(new Set([])),[s,a]=(0,O.useMemo)(()=>{if(e!==null){let c=(Array.isArray(e)?e:[e]).filter(f=>typeof f=="string").map(f=>f.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),u=c.reduce((f,d)=>f.concat(...d),[]);return[c,u]}return[[],[]]},[e]);return(0,O.useEffect)(()=>{let l=t?.target??Wu,c=t?.actInsideInputWithModifier??!0;if(e!==null){let u=m=>{if(r.current=m.ctrlKey||m.metaKey||m.shiftKey||m.altKey,(!r.current||r.current&&!c)&&bl(m))return!1;let g=Uu(m.code,a);if(i.current.add(m[g]),ju(s,i.current,!1)){let w=m.composedPath?.()?.[0]||m.target,x=w?.nodeName==="BUTTON"||w?.nodeName==="A";t.preventDefault!==!1&&(r.current||!x)&&m.preventDefault(),o(!0)}},f=m=>{let b=Uu(m.code,a);ju(s,i.current,!0)?(o(!1),i.current.clear()):i.current.delete(m[b]),m.key==="Meta"&&i.current.clear(),r.current=!1},d=()=>{i.current.clear(),o(!1)};return l?.addEventListener("keydown",u),l?.addEventListener("keyup",f),window.addEventListener("blur",d),window.addEventListener("contextmenu",d),()=>{l?.removeEventListener("keydown",u),l?.removeEventListener("keyup",f),window.removeEventListener("blur",d),window.removeEventListener("contextmenu",d)}}},[e,o]),n}function ju(e,t,n){return e.filter(o=>n||o.length===t.size).some(o=>o.every(r=>t.has(r)))}function Uu(e,t){return t.includes(e)?"code":"key"}var w0=()=>{let e=ke();return(0,O.useMemo)(()=>({zoomIn:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1.2,t):!1},zoomOut:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1/1.2,t):!1},zoomTo:async(t,n)=>{let{panZoom:o}=e.getState();return o?o.scaleTo(t,n):!1},getZoom:()=>e.getState().transform[2],setViewport:async(t,n)=>{let{transform:[o,r,i],panZoom:s}=e.getState();return s?(await s.setViewport({x:t.x??o,y:t.y??r,zoom:t.zoom??i},n),!0):!1},getViewport:()=>{let[t,n,o]=e.getState().transform;return{x:t,y:n,zoom:o}},setCenter:async(t,n,o)=>e.getState().setCenter(t,n,o),fitBounds:async(t,n)=>{let{width:o,height:r,minZoom:i,maxZoom:s,panZoom:a}=e.getState(),l=xr(t,o,r,i,s,n?.padding??.1);return a?(await a.setViewport(l,{duration:n?.duration,ease:n?.ease,interpolate:n?.interpolate}),!0):!1},screenToFlowPosition:(t,n={})=>{let{transform:o,snapGrid:r,snapToGrid:i,domNode:s}=e.getState();if(!s)return t;let{x:a,y:l}=s.getBoundingClientRect(),c={x:t.x-a,y:t.y-l},u=n.snapGrid??r,f=n.snapToGrid??i;return mo(c,o,f,u)},flowToScreenPosition:t=>{let{transform:n,domNode:o}=e.getState();if(!o)return t;let{x:r,y:i}=o.getBoundingClientRect(),s=Dn(t,n);return{x:s.x+r,y:s.y+i}}}),[])};function bf(e,t){let n=[],o=new Map,r=[];for(let i of e)if(i.type==="add"){r.push(i);continue}else if(i.type==="remove"||i.type==="replace")o.set(i.id,[i]);else{let s=o.get(i.id);s?s.push(i):o.set(i.id,[i])}for(let i of t){let s=o.get(i.id);if(!s){n.push(i);continue}if(s[0].type==="remove")continue;if(s[0].type==="replace"){n.push({...s[0].item});continue}let a={...i};for(let l of s)x0(l,a);n.push(a)}return r.length&&r.forEach(i=>{i.index!==void 0?n.splice(i.index,0,{...i.item}):n.push({...i.item})}),n}function x0(e,t){switch(e.type){case"select":{t.selected=e.selected;break}case"position":{typeof e.position<"u"&&(t.position=e.position),typeof e.dragging<"u"&&(t.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(t.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(t.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(t.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(t.resizing=e.resizing);break}}}function wf(e,t){return bf(e,t)}function xf(e,t){return bf(e,t)}function Pn(e,t){return{id:e,type:"select",selected:t}}function bo(e,t=new Set){let n=[];for(let[o,r]of e){let i=t.has(o);!(r.selected===void 0&&!i)&&r.selected!==i&&n.push(Pn(r.id,i))}return n}function Xu({items:e=[],lookup:t}){let n=[],o=new Map(e.map(r=>[r.id,r]));for(let[r,i]of e.entries()){let s=t.get(i.id),a=s?.internals?.userNode??s;a!==void 0&&a!==i&&n.push({id:i.id,item:i,type:"replace"}),a===void 0&&n.push({item:i,type:"add",index:r})}for(let[r]of t)o.get(r)===void 0&&n.push({id:r,type:"remove"});return n}function Gu(e){return{id:e.id,type:"remove"}}var v0=fl("React Flow","https://reactflow.dev/");function Tl(e,t,n={}){return su(e,t,{...n,onError:n.onError??v0})}var Zu=e=>Gd(e),k0=e=>sl(e);function vf(e){return(0,O.forwardRef)(e)}var kf=typeof window<"u"?O.useLayoutEffect:O.useEffect;function Qu(e){let[t,n]=(0,O.useState)(BigInt(0)),[o]=(0,O.useState)(()=>S0(()=>n(r=>r+BigInt(1))));return kf(()=>{let r=o.get();r.length&&(e(r),o.reset())},[t]),o}function S0(e){let t=[];return{get:()=>t,reset:()=>{t=[]},push:n=>{t.push(n),e()}}}var Sf=(0,O.createContext)(null);function N0({children:e}){let t=ke(),n=(0,O.useCallback)(a=>{let{nodes:l=[],setNodes:c,hasDefaultNodes:u,onNodesChange:f,nodeLookup:d,fitViewQueued:m,onNodesChangeMiddlewareMap:b}=t.getState(),g=l;for(let x of a)g=typeof x=="function"?x(g):x;let w=Xu({items:g,lookup:d});for(let x of b.values())w=x(w);u&&c(g),w.length>0?f?.(w):m&&window.requestAnimationFrame(()=>{let{fitViewQueued:x,nodes:S,setNodes:y}=t.getState();x&&y(S)})},[]),o=Qu(n),r=(0,O.useCallback)(a=>{let{edges:l=[],setEdges:c,hasDefaultEdges:u,onEdgesChange:f,edgeLookup:d}=t.getState(),m=l;for(let b of a)m=typeof b=="function"?b(m):b;u?c(m):f&&f(Xu({items:m,lookup:d}))},[]),i=Qu(r),s=(0,O.useMemo)(()=>({nodeQueue:o,edgeQueue:i}),[]);return(0,$.jsx)(Sf.Provider,{value:s,children:e})}function _0(){let e=(0,O.useContext)(Sf);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var E0=e=>!!e.panZoom;function Sr(){let e=w0(),t=ke(),n=_0(),o=ge(E0),r=(0,O.useMemo)(()=>{let i=f=>t.getState().nodeLookup.get(f),s=f=>{n.nodeQueue.push(f)},a=f=>{n.edgeQueue.push(f)},l=f=>{let{nodeLookup:d,nodeOrigin:m}=t.getState(),b=Zu(f)?f:d.get(f.id),g=b.parentId?hl(b.position,b.measured,b.parentId,d,m):b.position,w={...b,position:g,width:b.measured?.width??b.width,height:b.measured?.height??b.height};return po(w,b.parentId?void 0:m)},c=(f,d,m={replace:!1})=>{s(b=>b.map(g=>{if(g.id===f){let w=typeof d=="function"?d(g):d;return m.replace&&Zu(w)?w:{...g,...w}}return g}))},u=(f,d,m={replace:!1})=>{a(b=>b.map(g=>{if(g.id===f){let w=typeof d=="function"?d(g):d;return m.replace&&k0(w)?w:{...g,...w}}return g}))};return{getNodes:()=>t.getState().nodes.map(f=>({...f})),getNode:f=>i(f)?.internals.userNode,getInternalNode:i,getEdges:()=>{let{edges:f=[]}=t.getState();return f.map(d=>({...d}))},getEdge:f=>t.getState().edgeLookup.get(f),setNodes:s,setEdges:a,addNodes:f=>{let d=Array.isArray(f)?f:[f];n.nodeQueue.push(m=>[...m,...d])},addEdges:f=>{let d=Array.isArray(f)?f:[f];n.edgeQueue.push(m=>[...m,...d])},toObject:()=>{let{nodes:f=[],edges:d=[],transform:m}=t.getState(),[b,g,w]=m;return{nodes:f.map(x=>({...x})),edges:d.map(x=>({...x})),viewport:{x:b,y:g,zoom:w}}},deleteElements:async({nodes:f=[],edges:d=[]})=>{let{nodes:m,edges:b,onNodesDelete:g,onEdgesDelete:w,triggerNodeChanges:x,triggerEdgeChanges:S,onDelete:y,onBeforeDelete:v}=t.getState(),{nodes:_,edges:N}=await Jd({nodesToRemove:f,edgesToRemove:d,nodes:m,edges:b,onBeforeDelete:v}),A=N.length>0,E=_.length>0;if(A){let T=N.map(Gu);w?.(N),S(T)}if(E){let T=_.map(Gu);g?.(_),x(T)}return(E||A)&&y?.({nodes:_,edges:N}),{deletedNodes:_,deletedEdges:N}},getIntersectingNodes:(f,d=!0,m)=>{let b=ul(f),g=b?f:l(f),w=m!==void 0;if(!g)return[];let{nodeOrigin:x}=t.getState();return(m||t.getState().nodes).filter(S=>{let y=t.getState().nodeLookup.get(S.id);if(y&&!b&&(S.id===f.id||!y.internals.positionAbsolute))return!1;let v=po(w?S:y,x),_=wr(v,g);return d&&_>0||_>=v.width*v.height||_>=g.width*g.height})},isNodeIntersecting:(f,d,m=!0)=>{let g=ul(f)?f:l(f);if(!g)return!1;let w=wr(g,d);return m&&w>0||w>=d.width*d.height||w>=g.width*g.height},updateNode:c,updateNodeData:(f,d,m={replace:!1})=>{c(f,b=>{let g=typeof d=="function"?d(b):d;return m.replace?{...b,data:g}:{...b,data:{...b.data,...g}}},m)},updateEdge:u,updateEdgeData:(f,d,m={replace:!1})=>{u(f,b=>{let g=typeof d=="function"?d(b):d;return m.replace?{...b,data:g}:{...b,data:{...b.data,...g}}},m)},getNodesBounds:f=>{let{nodeLookup:d,nodeOrigin:m}=t.getState();return ll(f,{nodeLookup:d,nodeOrigin:m})},getHandleConnections:({type:f,id:d,nodeId:m})=>Array.from(t.getState().connectionLookup.get(`${m}-${f}${d?`-${d}`:""}`)?.values()??[]),getNodeConnections:({type:f,handleId:d,nodeId:m})=>Array.from(t.getState().connectionLookup.get(`${m}${f?d?`-${f}-${d}`:`-${f}`:""}`)?.values()??[]),fitView:async f=>{let d=t.getState().fitViewResolver??nu();return t.setState({fitViewQueued:!0,fitViewOptions:f,fitViewResolver:d}),n.nodeQueue.push(m=>[...m]),d.promise}}},[]);return(0,O.useMemo)(()=>({...r,...e,viewportInitialized:o}),[o])}var Ju=e=>e.selected,C0=typeof window<"u"?window:void 0;function M0({deleteKeyCode:e,multiSelectionKeyCode:t}){let n=ke(),{deleteElements:o}=Sr(),r=kr(e,{actInsideInputWithModifier:!1}),i=kr(t,{target:C0});(0,O.useEffect)(()=>{if(r){let{edges:s,nodes:a}=n.getState();o({nodes:a.filter(Ju),edges:s.filter(Ju)}),n.setState({nodesSelectionActive:!1})}},[r]),(0,O.useEffect)(()=>{n.setState({multiSelectionActive:i})},[i])}function A0(e){let t=ke();(0,O.useEffect)(()=>{let n=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let o=ts(e.current);(o.height===0||o.width===0)&&t.getState().onError?.("004",et.error004()),t.setState({width:o.width||500,height:o.height||500})};if(e.current){n(),window.addEventListener("resize",n);let o=new ResizeObserver(()=>n());return o.observe(e.current),()=>{window.removeEventListener("resize",n),o.disconnect()}}},[])}var gs={position:"absolute",width:"100%",height:"100%",top:0,left:0},I0=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function T0({onPaneContextMenu:e,zoomOnScroll:t=!0,zoomOnPinch:n=!0,panOnScroll:o=!1,panActivationKeyPressed:r,panOnScrollSpeed:i=.5,panOnScrollMode:s=Ut.Free,zoomOnDoubleClick:a=!0,panOnDrag:l=!0,defaultViewport:c,translateExtent:u,minZoom:f,maxZoom:d,zoomActivationKeyCode:m,preventScrolling:b=!0,children:g,noWheelClassName:w,noPanClassName:x,onViewportChange:S,isControlledViewport:y,paneClickDistance:v,selectionOnDrag:_}){let N=ke(),A=(0,O.useRef)(null),{userSelectionActive:E,lib:T,connectionInProgress:Y}=ge(I0,Ne),H=kr(m),V=(0,O.useRef)();A0(A);let K=(0,O.useCallback)(k=>{S?.({x:k[0],y:k[1],zoom:k[2]}),y||N.setState({transform:k})},[S,y]);return(0,O.useEffect)(()=>{if(A.current){V.current=Su({domNode:A.current,minZoom:f,maxZoom:d,translateExtent:u,viewport:c,onDraggingChange:D=>N.setState(L=>L.paneDragging===D?L:{paneDragging:D}),onPanZoomStart:(D,L)=>{let{onViewportChangeStart:P,onMoveStart:F}=N.getState();F?.(D,L),P?.(L)},onPanZoom:(D,L)=>{let{onViewportChange:P,onMove:F}=N.getState();F?.(D,L),P?.(L)},onPanZoomEnd:(D,L)=>{let{onViewportChangeEnd:P,onMoveEnd:F}=N.getState();F?.(D,L),P?.(L)}});let{x:k,y:I,zoom:M}=V.current.getViewport();return N.setState({panZoom:V.current,transform:[k,I,M],domNode:A.current.closest(".react-flow")}),()=>{V.current?.destroy()}}},[]),(0,O.useEffect)(()=>{V.current?.update({onPaneContextMenu:e,zoomOnScroll:t,zoomOnPinch:n,panOnScroll:o,panActivationKeyPressed:r,panOnScrollSpeed:i,panOnScrollMode:s,zoomOnDoubleClick:a,panOnDrag:l,zoomActivationKeyPressed:H,preventScrolling:b,noPanClassName:x,userSelectionActive:E,noWheelClassName:w,lib:T,onTransformChange:K,connectionInProgress:Y,selectionOnDrag:_,paneClickDistance:v})},[e,t,n,o,r,i,s,a,l,H,b,x,E,w,T,K,Y,_,v]),(0,$.jsx)("div",{className:"react-flow__renderer",ref:A,style:gs,children:g})}var D0=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function O0(){let{userSelectionActive:e,userSelectionRect:t}=ge(D0,Ne);return e&&t?(0,$.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:t.width,height:t.height,transform:`translate(${t.x}px, ${t.y}px)`}}):null}var Ml=(e,t)=>n=>{n.target===t.current&&e?.(n)},P0=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function $0({isSelecting:e,selectionKeyPressed:t,selectionMode:n=In.Full,panOnDrag:o,autoPanOnSelection:r,paneClickDistance:i,selectionOnDrag:s,onSelectionStart:a,onSelectionEnd:l,onPaneClick:c,onPaneContextMenu:u,onPaneScroll:f,onPaneMouseEnter:d,onPaneMouseMove:m,onPaneMouseLeave:b,children:g}){let w=(0,O.useRef)(0),x=ke(),{userSelectionActive:S,elementsSelectable:y,dragging:v,panBy:_,autoPanSpeed:N}=ge(P0,Ne),A=y&&(e||S),E=(0,O.useRef)(null),T=(0,O.useRef)(),Y=(0,O.useRef)(new Set),H=(0,O.useRef)(new Set),V=(0,O.useRef)(!1),K=(0,O.useRef)(!1),k=(0,O.useRef)({x:0,y:0}),I=(0,O.useRef)(!1),M=B=>{if(K.current||V.current||x.getState().connection.inProgress){K.current=!1,V.current=!1;return}let{connectionClickStartHandle:Z,connection:ie,onClickConnectEnd:se,resetSelectedElements:Q}=x.getState();if(Z){let ne=structuredClone(ie);delete ne.inProgress,ne.toPosition=ne.toHandle?ne.toHandle.position:null,se?.(B.nativeEvent,ne),x.setState({connectionClickStartHandle:null})}c?.(B),Q(),x.setState({nodesSelectionActive:!1})},D=B=>{if(Array.isArray(o)&&o?.includes(2)){B.preventDefault();return}u?.(B)},L=f?B=>f(B):void 0,P=B=>{K.current&&(B.stopPropagation(),K.current=!1)},F=B=>{if(B.pointerType==="touch"&&o!==!1&&!t)return;let{domNode:Z,transform:ie}=x.getState();if(T.current=Z?.getBoundingClientRect(),!T.current)return;let se=B.target===E.current;if(!se&&!!B.target.closest(".nokey")||!e||!(s&&se||t)||B.button!==0||!B.isPrimary)return;B.target?.setPointerCapture?.(B.pointerId),K.current=!1;let{x:le,y:de}=st(B.nativeEvent,T.current),me=mo({x:le,y:de},ie);x.setState({userSelectionRect:{width:0,height:0,startX:me.x,startY:me.y,x:le,y:de}}),se||(B.stopPropagation(),B.preventDefault())};function q(B,Z){let{userSelectionRect:ie}=x.getState();if(!ie)return;let{transform:se,nodeLookup:Q,edgeLookup:ne,connectionLookup:le,triggerNodeChanges:de,triggerEdgeChanges:me,defaultEdgeOptions:Me}=x.getState(),Xe={x:ie.startX,y:ie.startY},{x:ye,y:tt}=Dn(Xe,se),nt={startX:Xe.x,startY:Xe.y,x:B<ye?B:ye,y:Z<tt?Z:tt,width:Math.abs(B-ye),height:Math.abs(Z-tt)},Gt=Y.current,kt=H.current;Y.current=new Set(Zi(Q,nt,se,n===In.Partial,!0).map(Ve=>Ve.id)),H.current=new Set;let St=Me?.selectable??!0;for(let Ve of Y.current){let Ge=le.get(Ve);if(Ge)for(let{edgeId:qe}of Ge.values()){let Ht=ne.get(qe);Ht&&(Ht.selectable??St)&&H.current.add(qe)}}if(!ml(Gt,Y.current)){let Ve=bo(Q,Y.current);de(Ve)}if(!ml(kt,H.current)){let Ve=bo(ne,H.current);me(Ve)}x.setState({userSelectionRect:nt,userSelectionActive:!0,nodesSelectionActive:!1})}function j(){if(!r||!T.current)return;let[B,Z]=Qi(k.current,T.current,N);_({x:B,y:Z}).then(ie=>{if(!K.current||!ie){w.current=requestAnimationFrame(j);return}let{x:se,y:Q}=k.current;q(se,Q),w.current=requestAnimationFrame(j)})}let te=()=>{cancelAnimationFrame(w.current),w.current=0,I.current=!1};(0,O.useEffect)(()=>()=>te(),[]);let G=B=>{let{userSelectionRect:Z,transform:ie,resetSelectedElements:se}=x.getState();if(!T.current||!Z)return;let{x:Q,y:ne}=st(B.nativeEvent,T.current);k.current={x:Q,y:ne};let le=Dn({x:Z.startX,y:Z.startY},ie);if(!K.current){let de=t?0:i;if(Math.hypot(Q-le.x,ne-le.y)<=de)return;se(),a?.(B)}K.current=!0,I.current||(j(),I.current=!0),q(Q,ne)},re=B=>{if(!A){B.target===E.current&&x.getState().connection.inProgress&&(V.current=!0);return}B.button===0&&(B.target?.releasePointerCapture?.(B.pointerId),!S&&B.target===E.current&&x.getState().userSelectionRect&&M?.(B),x.setState({userSelectionActive:!1,userSelectionRect:null}),K.current&&(l?.(B),x.setState({nodesSelectionActive:Y.current.size>0})),te())},ae=B=>{B.target?.releasePointerCapture?.(B.pointerId),te()},oe=o===!0||Array.isArray(o)&&o.includes(0);return(0,$.jsxs)("div",{className:Ce(["react-flow__pane",{draggable:oe,dragging:v,selection:e}]),onClick:A?void 0:Ml(M,E),onContextMenu:Ml(D,E),onWheel:Ml(L,E),onPointerEnter:A?void 0:d,onPointerMove:A?G:m,onPointerUp:re,onPointerCancel:A?ae:void 0,onPointerDownCapture:A?F:void 0,onClickCapture:A?P:void 0,onPointerLeave:b,ref:E,style:gs,children:[g,(0,$.jsx)(O0,{})]})}function Il({id:e,store:t,unselect:n=!1,nodeRef:o}){let{addSelectedNodes:r,unselectNodesAndEdges:i,multiSelectionActive:s,nodeLookup:a,onError:l}=t.getState(),c=a.get(e);if(!c){l?.("012",et.error012(e));return}t.setState({nodesSelectionActive:!1}),c.selected?(n||c.selected&&s)&&(i({nodes:[c],edges:[]}),requestAnimationFrame(()=>o?.current?.blur())):r([e])}function Nf({nodeRef:e,disabled:t=!1,noDragClassName:n,handleSelector:o,nodeId:r,isSelectable:i,nodeClickDistance:s}){let a=ke(),[l,c]=(0,O.useState)(!1),u=(0,O.useRef)();return(0,O.useEffect)(()=>{if(!t)return u.current=mu({getStoreItems:()=>a.getState(),onNodeMouseDown:f=>{Il({id:f,store:a,nodeRef:e})},onDragStart:()=>{c(!0)},onDragStop:()=>{c(!1)}}),()=>{u.current?.destroy(),u.current=void 0}},[t,a,e]),(0,O.useEffect)(()=>{t||!e.current||!u.current||u.current.update({noDragClassName:n,handleSelector:o,domNode:e.current,isSelectable:i,nodeId:r,nodeClickDistance:s})},[n,o,t,i,e,r,s]),l}var L0=e=>t=>t.selected&&(t.draggable||e&&typeof t.draggable>"u");function _f(){let e=ke();return(0,O.useCallback)(n=>{let{nodeExtent:o,snapToGrid:r,snapGrid:i,nodesDraggable:s,onError:a,updateNodePositions:l,nodeLookup:c,nodeOrigin:u}=e.getState(),f=new Map,d=L0(s),m=r?i[0]:5,b=r?i[1]:5,g=n.direction.x*m*n.factor,w=n.direction.y*b*n.factor;for(let[,x]of c){if(!d(x))continue;let S={x:x.internals.positionAbsolute.x+g,y:x.internals.positionAbsolute.y+w};r&&(S=ho(S,i));let{position:y,positionAbsolute:v}=cl({nodeId:x.id,nextPosition:S,nodeLookup:c,nodeExtent:o,nodeOrigin:u,onError:a});x.position=y,x.internals.positionAbsolute=v,f.set(x.id,x)}l(f)},[])}var Dl=(0,O.createContext)(null),R0=Dl.Provider;Dl.Consumer;var Ef=()=>(0,O.useContext)(Dl),H0=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),Cf=(0,O.createContext)(null);function z0({children:e}){let t=ge(H0,Ne);return(0,$.jsx)(Cf.Provider,{value:t,children:e})}function B0(){let e=(0,O.useContext)(Cf);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var V0={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},K0=(e,t,n)=>o=>{let{connectionClickStartHandle:r,connectionMode:i,connection:s}=o,{fromHandle:a,toHandle:l,isValid:c}=s;if(!a&&!r)return V0;let u=l?.nodeId===e&&l?.id===t&&l?.type===n;return{connectingFrom:a?.nodeId===e&&a?.id===t&&a?.type===n,connectingTo:u,clickConnecting:r?.nodeId===e&&r?.id===t&&r?.type===n,isPossibleEndHandle:i===un.Strict?a?.type!==n:e!==a?.nodeId||t!==a?.id,connectionInProcess:!!a,clickConnectionInProcess:!!r,valid:u&&c}};function F0({type:e="source",position:t=ee.Top,isValidConnection:n,isConnectable:o=!0,isConnectableStart:r=!0,isConnectableEnd:i=!0,id:s,onConnect:a,children:l,className:c,onMouseDown:u,onTouchStart:f,...d},m){let b=s||null,g=e==="target",w=ke(),x=Ef(),{connectOnClick:S,noPanClassName:y,rfId:v}=B0(),{connectingFrom:_,connectingTo:N,clickConnecting:A,isPossibleEndHandle:E,connectionInProcess:T,clickConnectionInProcess:Y,valid:H}=ge(K0(x,b,e),Ne);x||w.getState().onError?.("010",et.error010());let V=I=>{let{defaultEdgeOptions:M,onConnect:D,hasDefaultEdges:L}=w.getState(),P={...M,...I};if(L){let{edges:F,setEdges:q,onError:j}=w.getState();q(Tl(P,F,{onError:j}))}D?.(P),a?.(P)},K=I=>{if(!x)return;let M=wl(I.nativeEvent);if(r&&(M&&I.button===0||!M)){let D=w.getState();ls.onPointerDown(I.nativeEvent,{handleDomNode:I.currentTarget,autoPanOnConnect:D.autoPanOnConnect,connectionMode:D.connectionMode,connectionRadius:D.connectionRadius,domNode:D.domNode,nodeLookup:D.nodeLookup,lib:D.lib,isTarget:g,handleId:b,nodeId:x,flowId:D.rfId,panBy:D.panBy,cancelConnection:D.cancelConnection,onConnectStart:D.onConnectStart,onConnectEnd:(...L)=>w.getState().onConnectEnd?.(...L),updateConnection:D.updateConnection,onConnect:V,isValidConnection:n||((...L)=>w.getState().isValidConnection?.(...L)??!0),getTransform:()=>w.getState().transform,getFromHandle:()=>w.getState().connection.fromHandle,autoPanSpeed:D.autoPanSpeed,dragThreshold:D.connectionDragThreshold})}M?u?.(I):f?.(I)},k=I=>{let{onClickConnectStart:M,onClickConnectEnd:D,connectionClickStartHandle:L,connectionMode:P,isValidConnection:F,lib:q,rfId:j,nodeLookup:te,connection:G}=w.getState();if(!x||!L&&!r)return;if(!L){M?.(I.nativeEvent,{nodeId:x,handleId:b,handleType:e}),w.setState({connectionClickStartHandle:{nodeId:x,type:e,id:b}});return}let re=yl(I.target),ae=n||F,{connection:oe,isValid:B}=ls.isValid(I.nativeEvent,{handle:{nodeId:x,id:b,type:e},connectionMode:P,fromNodeId:L.nodeId,fromHandleId:L.id||null,fromType:L.type,isValidConnection:ae,flowId:j,doc:re,lib:q,nodeLookup:te});B&&oe&&V(oe);let Z=structuredClone(G);delete Z.inProgress,Z.toPosition=Z.toHandle?Z.toHandle.position:null,D?.(I,Z),w.setState({connectionClickStartHandle:null})};return(0,$.jsx)("div",{"data-handleid":b,"data-nodeid":x,"data-handlepos":t,"data-id":`${v}-${x}-${b}-${e}`,className:Ce(["react-flow__handle",`react-flow__handle-${t}`,"nodrag",y,c,{source:!g,target:g,connectable:o,connectablestart:r,connectableend:i,clickconnecting:A,connectingfrom:_,connectingto:N,valid:H,connectionindicator:o&&(!T||E)&&(T||Y?i:r)}]),onMouseDown:K,onTouchStart:K,onClick:S?k:void 0,ref:m,...d,children:l})}var Xt=(0,O.memo)(vf(F0));function q0({data:e,isConnectable:t,sourcePosition:n=ee.Bottom}){return(0,$.jsxs)($.Fragment,{children:[e?.label,(0,$.jsx)(Xt,{type:"source",position:n,isConnectable:t})]})}function Y0({data:e,isConnectable:t,targetPosition:n=ee.Top,sourcePosition:o=ee.Bottom}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Xt,{type:"target",position:n,isConnectable:t}),e?.label,(0,$.jsx)(Xt,{type:"source",position:o,isConnectable:t})]})}function W0(){return null}function j0({data:e,isConnectable:t,targetPosition:n=ee.Top}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Xt,{type:"target",position:n,isConnectable:t}),e?.label]})}var ps={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},ef={input:q0,default:Y0,output:j0,group:W0};function U0(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var X0=e=>{let{width:t,height:n,x:o,y:r}=fo(e.nodeLookup,{filter:i=>!!i.selected});return{width:it(t)?t:null,height:it(n)?n:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${o}px,${r}px)`}};function G0({onSelectionContextMenu:e,noPanClassName:t,disableKeyboardA11y:n}){let o=ke(),{width:r,height:i,transformString:s,userSelectionActive:a}=ge(X0,Ne),l=_f(),c=(0,O.useRef)(null);(0,O.useEffect)(()=>{n||c.current?.focus({preventScroll:!0})},[n]);let u=!a&&r!==null&&i!==null;if(Nf({nodeRef:c,disabled:!u}),!u)return null;let f=e?m=>{let b=o.getState().nodes.filter(g=>g.selected);e(m,b)}:void 0,d=m=>{Object.prototype.hasOwnProperty.call(ps,m.key)&&(m.preventDefault(),l({direction:ps[m.key],factor:m.shiftKey?4:1}))};return(0,$.jsx)("div",{className:Ce(["react-flow__nodesselection","react-flow__container",t]),style:{transform:s},children:(0,$.jsx)("div",{ref:c,className:"react-flow__nodesselection-rect",onContextMenu:f,tabIndex:n?void 0:-1,onKeyDown:n?void 0:d,style:{width:r,height:i}})})}var tf=typeof window<"u"?window:void 0,Z0=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function Mf({children:e,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,paneClickDistance:a,deleteKeyCode:l,selectionKeyCode:c,selectionOnDrag:u,selectionMode:f,onSelectionStart:d,onSelectionEnd:m,multiSelectionKeyCode:b,panActivationKeyCode:g,zoomActivationKeyCode:w,elementsSelectable:x,zoomOnScroll:S,zoomOnPinch:y,panOnScroll:v,panOnScrollSpeed:_,panOnScrollMode:N,zoomOnDoubleClick:A,panOnDrag:E,autoPanOnSelection:T,defaultViewport:Y,translateExtent:H,minZoom:V,maxZoom:K,preventScrolling:k,onSelectionContextMenu:I,noWheelClassName:M,noPanClassName:D,disableKeyboardA11y:L,onViewportChange:P,isControlledViewport:F}){let{nodesSelectionActive:q,userSelectionActive:j}=ge(Z0,Ne),te=kr(c,{target:tf}),G=kr(g,{target:tf}),re=G||E,ae=G||v,oe=u&&re!==!0,B=te||j||oe;return M0({deleteKeyCode:l,multiSelectionKeyCode:b}),(0,$.jsx)(T0,{onPaneContextMenu:i,elementsSelectable:x,zoomOnScroll:S,zoomOnPinch:y,panOnScroll:ae,panActivationKeyPressed:G,panOnScrollSpeed:_,panOnScrollMode:N,zoomOnDoubleClick:A,panOnDrag:!te&&re,defaultViewport:Y,translateExtent:H,minZoom:V,maxZoom:K,zoomActivationKeyCode:w,preventScrolling:k,noWheelClassName:M,noPanClassName:D,onViewportChange:P,isControlledViewport:F,paneClickDistance:a,selectionOnDrag:oe,children:(0,$.jsxs)($0,{onSelectionStart:d,onSelectionEnd:m,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,panOnDrag:re,autoPanOnSelection:T,isSelecting:!!B,selectionMode:f,selectionKeyPressed:te,paneClickDistance:a,selectionOnDrag:oe,children:[e,q&&(0,$.jsx)(G0,{onSelectionContextMenu:I,noPanClassName:D,disableKeyboardA11y:L})]})})}Mf.displayName="FlowRenderer";var Q0=(0,O.memo)(Mf),J0=e=>t=>e?Zi(t.nodeLookup,{x:0,y:0,width:t.width,height:t.height},t.transform,!0).map(n=>n.id):Array.from(t.nodeLookup.keys());function ew(e){return ge((0,O.useCallback)(J0(e),[e]),Ne)}var tw=e=>e.updateNodeInternals;function nw(){let e=ge(tw),[t]=(0,O.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(n=>{let o=new Map;n.forEach(r=>{let i=r.target.getAttribute("data-id");o.set(i,{id:i,nodeElement:r.target,force:!0})}),e(o)}));return(0,O.useEffect)(()=>()=>{t?.disconnect()},[t]),t}function ow({node:e,nodeType:t,hasDimensions:n,resizeObserver:o}){let r=ke(),i=(0,O.useRef)(null),s=(0,O.useRef)(null),a=(0,O.useRef)(e.sourcePosition),l=(0,O.useRef)(e.targetPosition),c=(0,O.useRef)(t),u=n&&!!e.internals.handleBounds;return(0,O.useEffect)(()=>{i.current&&!e.hidden&&(!u||s.current!==i.current)&&(s.current&&o?.unobserve(s.current),o?.observe(i.current),s.current=i.current)},[u,e.hidden]),(0,O.useEffect)(()=>()=>{s.current&&(o?.unobserve(s.current),s.current=null)},[]),(0,O.useEffect)(()=>{if(i.current){let f=c.current!==t,d=a.current!==e.sourcePosition,m=l.current!==e.targetPosition;(f||d||m)&&(c.current=t,a.current=e.sourcePosition,l.current=e.targetPosition,r.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:i.current,force:!0}]])))}},[e.id,t,e.sourcePosition,e.targetPosition]),i}function rw({id:e,onClick:t,onMouseEnter:n,onMouseMove:o,onMouseLeave:r,onContextMenu:i,onDoubleClick:s,nodesDraggable:a,elementsSelectable:l,nodesConnectable:c,nodesFocusable:u,resizeObserver:f,noDragClassName:d,noPanClassName:m,disableKeyboardA11y:b,rfId:g,nodeTypes:w,nodeClickDistance:x,onError:S}){let{node:y,internals:v,isParent:_}=ge(B=>{let Z=B.nodeLookup.get(e),ie=B.parentLookup.has(e);return{node:Z,internals:Z.internals,isParent:ie}},Ne),N=y.type||"default",A=w?.[N]||ef[N];A===void 0&&(S?.("003",et.error003(N)),N="default",A=w?.default||ef.default);let E=!!(y.draggable||a&&typeof y.draggable>"u"),T=!!(y.selectable||l&&typeof y.selectable>"u"),Y=!!(y.connectable||c&&typeof y.connectable>"u"),H=!!(y.focusable||u&&typeof y.focusable>"u"),V=ke(),K=pl(y),k=ow({node:y,nodeType:N,hasDimensions:K,resizeObserver:f}),I=Nf({nodeRef:k,disabled:y.hidden||!E,noDragClassName:d,handleSelector:y.dragHandle,nodeId:e,isSelectable:T,nodeClickDistance:x}),M=_f();if(y.hidden)return null;let D=at(y),L=U0(y),P=T||E||t||n||o||r,F=n?B=>n(B,{...v.userNode}):void 0,q=o?B=>o(B,{...v.userNode}):void 0,j=r?B=>r(B,{...v.userNode}):void 0,te=i?B=>i(B,{...v.userNode}):void 0,G=s?B=>s(B,{...v.userNode}):void 0,re=B=>{let{selectNodesOnDrag:Z,nodeDragThreshold:ie}=V.getState();T&&(!Z||!E||ie>0)&&Il({id:e,store:V,nodeRef:k}),t&&t(B,{...v.userNode})},ae=B=>{if(!(bl(B.nativeEvent)||b)){if(ol.includes(B.key)&&T){let Z=B.key==="Escape";Il({id:e,store:V,unselect:Z,nodeRef:k})}else if(E&&y.selected&&Object.prototype.hasOwnProperty.call(ps,B.key)){B.preventDefault();let{ariaLabelConfig:Z}=V.getState();V.setState({ariaLiveMessage:Z["node.a11yDescription.ariaLiveMessage"]({direction:B.key.replace("Arrow","").toLowerCase(),x:~~v.positionAbsolute.x,y:~~v.positionAbsolute.y})}),M({direction:ps[B.key],factor:B.shiftKey?4:1})}}},oe=()=>{if(b||!k.current?.matches(":focus-visible"))return;let{transform:B,width:Z,height:ie,autoPanOnNodeFocus:se,setCenter:Q}=V.getState();if(!se)return;Zi(new Map([[e,y]]),{x:0,y:0,width:Z,height:ie},B,!0).length>0||Q(y.position.x+D.width/2,y.position.y+D.height/2,{zoom:B[2]})};return(0,$.jsx)("div",{className:Ce(["react-flow__node",`react-flow__node-${N}`,{[m]:E},y.className,{selected:y.selected,selectable:T,parent:_,draggable:E,dragging:I}]),ref:k,style:{zIndex:v.z,transform:`translate(${v.positionAbsolute.x}px,${v.positionAbsolute.y}px)`,pointerEvents:P?"all":"none",visibility:K?"visible":"hidden",...y.style,...L},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:F,onMouseMove:q,onMouseLeave:j,onContextMenu:te,onClick:re,onDoubleClick:G,onKeyDown:H?ae:void 0,tabIndex:H?0:void 0,onFocus:H?oe:void 0,role:y.ariaRole??(H?"group":void 0),"aria-roledescription":"node","aria-describedby":b?void 0:`${mf}-${g}`,"aria-label":y.ariaLabel,...y.domAttributes,children:(0,$.jsx)(R0,{value:e,children:(0,$.jsx)(A,{id:e,data:y.data,type:N,positionAbsoluteX:v.positionAbsolute.x,positionAbsoluteY:v.positionAbsolute.y,selected:y.selected??!1,selectable:T,draggable:E,deletable:y.deletable??!0,isConnectable:Y,sourcePosition:y.sourcePosition,targetPosition:y.targetPosition,dragging:I,dragHandle:y.dragHandle,zIndex:v.z,parentId:y.parentId,...D})})})}var iw=(0,O.memo)(rw),sw=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function Af(e){let{nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,onError:r}=ge(sw,Ne),i=ew(e.onlyRenderVisibleElements),s=nw();return(0,$.jsx)("div",{className:"react-flow__nodes",style:gs,children:i.map(a=>(0,$.jsx)(iw,{id:a,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:s,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,nodeClickDistance:e.nodeClickDistance,onError:r},a))})}Af.displayName="NodeRenderer";var aw=(0,O.memo)(Af);function lw(e){return ge((0,O.useCallback)(n=>{if(!e)return n.edges.map(r=>r.id);let o=[];if(n.width&&n.height)for(let r of n.edges){let i=n.nodeLookup.get(r.source),s=n.nodeLookup.get(r.target);i&&s&&iu({sourceNode:i,targetNode:s,width:n.width,height:n.height,transform:n.transform})&&o.push(r.id)}return o},[e]),Ne)}var cw=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e}};return(0,$.jsx)("polyline",{className:"arrow",style:n,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},dw=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e,fill:e}};return(0,$.jsx)("polyline",{className:"arrowclosed",style:n,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},nf={[lo.Arrow]:cw,[lo.ArrowClosed]:dw};function uw(e){let t=ke();return(0,O.useMemo)(()=>Object.prototype.hasOwnProperty.call(nf,e)?nf[e]:(t.getState().onError?.("009",et.error009(e)),null),[e])}var fw=({id:e,type:t,color:n,width:o=12.5,height:r=12.5,markerUnits:i="strokeWidth",strokeWidth:s,orient:a="auto-start-reverse"})=>{let l=uw(t);return l?(0,$.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${o}`,markerHeight:`${r}`,viewBox:"-10 -10 20 20",markerUnits:i,orient:a,refX:"0",refY:"0",children:(0,$.jsx)(l,{color:n,strokeWidth:s})}):null},If=({defaultColor:e,rfId:t})=>{let n=ge(i=>i.edges),o=ge(i=>i.defaultEdgeOptions),r=(0,O.useMemo)(()=>lu(n,{id:t,defaultColor:e,defaultMarkerStart:o?.markerStart,defaultMarkerEnd:o?.markerEnd}),[n,o,t,e]);return r.length?(0,$.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,$.jsx)("defs",{children:r.map(i=>(0,$.jsx)(fw,{id:i.id,type:i.type,color:i.color,width:i.width,height:i.height,markerUnits:i.markerUnits,strokeWidth:i.strokeWidth,orient:i.orient},i.id))})}):null};If.displayName="MarkerDefinitions";var pw=(0,O.memo)(If);function Tf({x:e,y:t,label:n,labelStyle:o,labelShowBg:r=!0,labelBgStyle:i,labelBgPadding:s=[2,4],labelBgBorderRadius:a=2,children:l,className:c,...u}){let[f,d]=(0,O.useState)({x:1,y:0,width:0,height:0}),m=Ce(["react-flow__edge-textwrapper",c]),b=(0,O.useRef)(null);return(0,O.useEffect)(()=>{if(b.current){let g=b.current.getBBox();d({x:g.x,y:g.y,width:g.width,height:g.height})}},[n]),n?(0,$.jsxs)("g",{transform:`translate(${e-f.width/2} ${t-f.height/2})`,className:m,visibility:f.width?"visible":"hidden",...u,children:[r&&(0,$.jsx)("rect",{width:f.width+2*s[0],x:-s[0],y:-s[1],height:f.height+2*s[1],className:"react-flow__edge-textbg",style:i,rx:a,ry:a}),(0,$.jsx)("text",{className:"react-flow__edge-text",y:f.height/2,dy:"0.3em",ref:b,style:o,children:n}),l]}):null}Tf.displayName="EdgeText";var hw=(0,O.memo)(Tf);function ys({path:e,labelX:t,labelY:n,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:l,interactionWidth:c=20,...u}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)("path",{...u,d:e,fill:"none",className:Ce(["react-flow__edge-path",u.className])}),c?(0,$.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:c,className:"react-flow__edge-interaction"}):null,o&&it(t)&&it(n)?(0,$.jsx)(hw,{x:t,y:n,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:l}):null]})}function of({pos:e,x1:t,y1:n,x2:o,y2:r}){return e===ee.Left||e===ee.Right?[.5*(t+o),n]:[t,.5*(n+r)]}function Df({sourceX:e,sourceY:t,sourcePosition:n=ee.Bottom,targetX:o,targetY:r,targetPosition:i=ee.Top}){let[s,a]=of({pos:n,x1:e,y1:t,x2:o,y2:r}),[l,c]=of({pos:i,x1:o,y1:r,x2:e,y2:t}),[u,f,d,m]=ns({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:s,sourceControlY:a,targetControlX:l,targetControlY:c});return[`M${e},${t} C${s},${a} ${l},${c} ${o},${r}`,u,f,d,m]}function Of(e){return(0,O.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,sourcePosition:s,targetPosition:a,label:l,labelStyle:c,labelShowBg:u,labelBgStyle:f,labelBgPadding:d,labelBgBorderRadius:m,style:b,markerEnd:g,markerStart:w,interactionWidth:x})=>{let[S,y,v]=Df({sourceX:n,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a}),_=e.isInternal?void 0:t;return(0,$.jsx)(ys,{id:_,path:S,labelX:y,labelY:v,label:l,labelStyle:c,labelShowBg:u,labelBgStyle:f,labelBgPadding:d,labelBgBorderRadius:m,style:b,markerEnd:g,markerStart:w,interactionWidth:x})})}var mw=Of({isInternal:!1}),Pf=Of({isInternal:!0});mw.displayName="SimpleBezierEdge";Pf.displayName="SimpleBezierEdgeInternal";function $f(e){return(0,O.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:u,labelBgBorderRadius:f,style:d,sourcePosition:m=ee.Bottom,targetPosition:b=ee.Top,markerEnd:g,markerStart:w,pathOptions:x,interactionWidth:S})=>{let[y,v,_]=vr({sourceX:n,sourceY:o,sourcePosition:m,targetX:r,targetY:i,targetPosition:b,borderRadius:x?.borderRadius,offset:x?.offset,stepPosition:x?.stepPosition}),N=e.isInternal?void 0:t;return(0,$.jsx)(ys,{id:N,path:y,labelX:v,labelY:_,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:u,labelBgBorderRadius:f,style:d,markerEnd:g,markerStart:w,interactionWidth:S})})}var Lf=$f({isInternal:!1}),Rf=$f({isInternal:!0});Lf.displayName="SmoothStepEdge";Rf.displayName="SmoothStepEdgeInternal";function Hf(e){return(0,O.memo)(({id:t,...n})=>{let o=e.isInternal?void 0:t;return(0,$.jsx)(Lf,{...n,id:o,pathOptions:(0,O.useMemo)(()=>({borderRadius:0,offset:n.pathOptions?.offset}),[n.pathOptions?.offset])})})}var gw=Hf({isInternal:!1}),zf=Hf({isInternal:!0});gw.displayName="StepEdge";zf.displayName="StepEdgeInternal";function Bf(e){return(0,O.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:u,labelBgBorderRadius:f,style:d,markerEnd:m,markerStart:b,interactionWidth:g})=>{let[w,x,S]=rs({sourceX:n,sourceY:o,targetX:r,targetY:i}),y=e.isInternal?void 0:t;return(0,$.jsx)(ys,{id:y,path:w,labelX:x,labelY:S,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:u,labelBgBorderRadius:f,style:d,markerEnd:m,markerStart:b,interactionWidth:g})})}var yw=Bf({isInternal:!1}),Vf=Bf({isInternal:!0});yw.displayName="StraightEdge";Vf.displayName="StraightEdgeInternal";function Kf(e){return(0,O.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,sourcePosition:s=ee.Bottom,targetPosition:a=ee.Top,label:l,labelStyle:c,labelShowBg:u,labelBgStyle:f,labelBgPadding:d,labelBgBorderRadius:m,style:b,markerEnd:g,markerStart:w,pathOptions:x,interactionWidth:S})=>{let[y,v,_]=os({sourceX:n,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a,curvature:x?.curvature}),N=e.isInternal?void 0:t;return(0,$.jsx)(ys,{id:N,path:y,labelX:v,labelY:_,label:l,labelStyle:c,labelShowBg:u,labelBgStyle:f,labelBgPadding:d,labelBgBorderRadius:m,style:b,markerEnd:g,markerStart:w,interactionWidth:S})})}var bw=Kf({isInternal:!1}),Ff=Kf({isInternal:!0});bw.displayName="BezierEdge";Ff.displayName="BezierEdgeInternal";var rf={default:Ff,straight:Vf,step:zf,smoothstep:Rf,simplebezier:Pf},sf={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},ww=(e,t,n)=>n===ee.Left?e-t:n===ee.Right?e+t:e,xw=(e,t,n)=>n===ee.Top?e-t:n===ee.Bottom?e+t:e,af="react-flow__edgeupdater";function lf({position:e,centerX:t,centerY:n,radius:o=10,onMouseDown:r,onMouseEnter:i,onMouseOut:s,type:a}){return(0,$.jsx)("circle",{onMouseDown:r,onMouseEnter:i,onMouseOut:s,className:Ce([af,`${af}-${a}`]),cx:ww(t,o,e),cy:xw(n,o,e),r:o,stroke:"transparent",fill:"transparent"})}function vw({isReconnectable:e,reconnectRadius:t,edge:n,sourceX:o,sourceY:r,targetX:i,targetY:s,sourcePosition:a,targetPosition:l,onReconnect:c,onReconnectStart:u,onReconnectEnd:f,setReconnecting:d,setUpdateHover:m}){let b=ke(),g=(v,_)=>{if(v.button!==0)return;let{autoPanOnConnect:N,domNode:A,connectionMode:E,connectionRadius:T,lib:Y,onConnectStart:H,cancelConnection:V,nodeLookup:K,rfId:k,panBy:I,updateConnection:M}=b.getState(),D=_.type==="target",L=(q,j)=>{d(!1),f?.(q,n,_.type,j)},P=q=>c?.(n,q),F=(q,j)=>{d(!0),u?.(v,n,_.type),H?.(q,j)};ls.onPointerDown(v.nativeEvent,{autoPanOnConnect:N,connectionMode:E,connectionRadius:T,domNode:A,handleId:_.id,nodeId:_.nodeId,nodeLookup:K,isTarget:D,edgeUpdaterType:_.type,lib:Y,flowId:k,cancelConnection:V,panBy:I,isValidConnection:(...q)=>b.getState().isValidConnection?.(...q)??!0,onConnect:P,onConnectStart:F,onConnectEnd:(...q)=>b.getState().onConnectEnd?.(...q),onReconnectEnd:L,updateConnection:M,getTransform:()=>b.getState().transform,getFromHandle:()=>b.getState().connection.fromHandle,dragThreshold:b.getState().connectionDragThreshold,handleDomNode:v.currentTarget})},w=v=>g(v,{nodeId:n.target,id:n.targetHandle??null,type:"target"}),x=v=>g(v,{nodeId:n.source,id:n.sourceHandle??null,type:"source"}),S=()=>m(!0),y=()=>m(!1);return(0,$.jsxs)($.Fragment,{children:[(e===!0||e==="source")&&(0,$.jsx)(lf,{position:a,centerX:o,centerY:r,radius:t,onMouseDown:w,onMouseEnter:S,onMouseOut:y,type:"source"}),(e===!0||e==="target")&&(0,$.jsx)(lf,{position:l,centerX:i,centerY:s,radius:t,onMouseDown:x,onMouseEnter:S,onMouseOut:y,type:"target"})]})}function kw({id:e,edgesFocusable:t,edgesReconnectable:n,elementsSelectable:o,onClick:r,onDoubleClick:i,onContextMenu:s,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,reconnectRadius:u,onReconnect:f,onReconnectStart:d,onReconnectEnd:m,rfId:b,edgeTypes:g,noPanClassName:w,onError:x,disableKeyboardA11y:S}){let y=ge(Q=>Q.edgeLookup.get(e)),v=ge(Q=>Q.defaultEdgeOptions);y=v?{...v,...y}:y;let _=y.type||"default",N=g?.[_]||rf[_];N===void 0&&(x?.("011",et.error011(_)),_="default",N=g?.default||rf.default);let A=!!(y.focusable||t&&typeof y.focusable>"u"),E=typeof f<"u"&&(y.reconnectable||n&&typeof y.reconnectable>"u"),T=!!(y.selectable||o&&typeof y.selectable>"u"),Y=(0,O.useRef)(null),[H,V]=(0,O.useState)(!1),[K,k]=(0,O.useState)(!1),I=ke(),{zIndex:M=y.zIndex,sourceX:D,sourceY:L,targetX:P,targetY:F,sourcePosition:q,targetPosition:j}=ge((0,O.useCallback)(Q=>{let ne=Q.nodeLookup.get(y.source),le=Q.nodeLookup.get(y.target);if(!ne||!le)return sf;let de=au({id:e,sourceNode:ne,targetNode:le,sourceHandle:y.sourceHandle||null,targetHandle:y.targetHandle||null,connectionMode:Q.connectionMode,onError:x}),me=ru({selected:y.selected,zIndex:y.zIndex,sourceNode:ne,targetNode:le,elevateOnSelect:Q.elevateEdgesOnSelect,zIndexMode:Q.zIndexMode});return{...de||sf,zIndex:me}},[y.source,y.target,y.sourceHandle,y.targetHandle,y.selected,y.zIndex,x]),Ne),te=(0,O.useMemo)(()=>y.markerStart?`url('#${is(y.markerStart,b)}')`:void 0,[y.markerStart,b]),G=(0,O.useMemo)(()=>y.markerEnd?`url('#${is(y.markerEnd,b)}')`:void 0,[y.markerEnd,b]);if(y.hidden||D===null||L===null||P===null||F===null)return null;let re=Q=>{let{addSelectedEdges:ne,unselectNodesAndEdges:le,multiSelectionActive:de}=I.getState();T&&(I.setState({nodesSelectionActive:!1}),y.selected&&de?(le({nodes:[],edges:[y]}),Y.current?.blur()):ne([e])),r&&r(Q,y)},ae=i?Q=>{i(Q,{...y})}:void 0,oe=s?Q=>{s(Q,{...y})}:void 0,B=a?Q=>{a(Q,{...y})}:void 0,Z=l?Q=>{l(Q,{...y})}:void 0,ie=c?Q=>{c(Q,{...y})}:void 0,se=Q=>{if(!S&&ol.includes(Q.key)&&T){let{unselectNodesAndEdges:ne,addSelectedEdges:le}=I.getState();Q.key==="Escape"?(Y.current?.blur(),ne({edges:[y]})):le([e])}};return(0,$.jsx)("svg",{style:{zIndex:M},children:(0,$.jsxs)("g",{className:Ce(["react-flow__edge",`react-flow__edge-${_}`,y.className,w,{selected:y.selected,animated:y.animated,inactive:!T&&!r,updating:H,selectable:T}]),onClick:re,onDoubleClick:ae,onContextMenu:oe,onMouseEnter:B,onMouseMove:Z,onMouseLeave:ie,onKeyDown:A?se:void 0,tabIndex:A?0:void 0,role:y.ariaRole??(A?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":y.ariaLabel===null?void 0:y.ariaLabel||`Edge from ${y.source} to ${y.target}`,"aria-describedby":A?`${gf}-${b}`:void 0,ref:Y,...y.domAttributes,children:[!K&&(0,$.jsx)(N,{id:e,source:y.source,target:y.target,type:y.type,selected:y.selected,animated:y.animated,selectable:T,deletable:y.deletable??!0,label:y.label,labelStyle:y.labelStyle,labelShowBg:y.labelShowBg,labelBgStyle:y.labelBgStyle,labelBgPadding:y.labelBgPadding,labelBgBorderRadius:y.labelBgBorderRadius,sourceX:D,sourceY:L,targetX:P,targetY:F,sourcePosition:q,targetPosition:j,data:y.data,style:y.style,sourceHandleId:y.sourceHandle,targetHandleId:y.targetHandle,markerStart:te,markerEnd:G,pathOptions:"pathOptions"in y?y.pathOptions:void 0,interactionWidth:y.interactionWidth}),E&&(0,$.jsx)(vw,{edge:y,isReconnectable:E,reconnectRadius:u,onReconnect:f,onReconnectStart:d,onReconnectEnd:m,sourceX:D,sourceY:L,targetX:P,targetY:F,sourcePosition:q,targetPosition:j,setUpdateHover:V,setReconnecting:k})]})})}var Sw=(0,O.memo)(kw),Nw=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function qf({defaultMarkerColor:e,onlyRenderVisibleElements:t,rfId:n,edgeTypes:o,noPanClassName:r,onReconnect:i,onEdgeContextMenu:s,onEdgeMouseEnter:a,onEdgeMouseMove:l,onEdgeMouseLeave:c,onEdgeClick:u,reconnectRadius:f,onEdgeDoubleClick:d,onReconnectStart:m,onReconnectEnd:b,disableKeyboardA11y:g}){let{edgesFocusable:w,edgesReconnectable:x,elementsSelectable:S,onError:y}=ge(Nw,Ne),v=lw(t);return(0,$.jsxs)("div",{className:"react-flow__edges",children:[(0,$.jsx)(pw,{defaultColor:e,rfId:n}),v.map(_=>(0,$.jsx)(Sw,{id:_,edgesFocusable:w,edgesReconnectable:x,elementsSelectable:S,noPanClassName:r,onReconnect:i,onContextMenu:s,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,onClick:u,reconnectRadius:f,onDoubleClick:d,onReconnectStart:m,onReconnectEnd:b,rfId:n,onError:y,edgeTypes:o,disableKeyboardA11y:g},_))]})}qf.displayName="EdgeRenderer";var _w=(0,O.memo)(qf),cf=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function Ew({children:e}){let t=ke(),n=(0,O.useRef)(null),[o]=(0,O.useState)(()=>t.getState().transform);return kf(()=>{let r=null,i=()=>{let s=t.getState().transform;r&&s[0]===r[0]&&s[1]===r[1]&&s[2]===r[2]||(r=s,n.current&&(n.current.style.transform=cf(s)))};return i(),t.subscribe(i)},[t]),(0,$.jsx)("div",{ref:n,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:cf(o)},children:e})}function Cw(e){let t=Sr(),n=(0,O.useRef)(!1);(0,O.useEffect)(()=>{!n.current&&t.viewportInitialized&&e&&(setTimeout(()=>e(t),1),n.current=!0)},[e,t.viewportInitialized])}var Mw=e=>e.panZoom?.syncViewport;function Aw(e){let t=ge(Mw),n=ke();return(0,O.useEffect)(()=>{e&&(t?.(e),n.setState({transform:[e.x,e.y,e.zoom]}))},[e,t]),null}function df(e){return e.connection.inProgress?{...e.connection,to:mo(e.connection.to,e.transform)}:{...e.connection}}function Iw(e){return e?n=>{let o=df(n);return e(o)}:df}function Tw(e){let t=Iw(e);return ge(t,Ne)}var Dw=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function Ow({containerStyle:e,style:t,type:n,component:o}){let{nodesConnectable:r,width:i,height:s,isValid:a,inProgress:l}=ge(Dw,Ne);return!(i&&r&&l)?null:(0,$.jsx)("svg",{style:e,width:i,height:s,className:"react-flow__connectionline react-flow__container",children:(0,$.jsx)("g",{className:Ce(["react-flow__connection",gl(a)]),children:(0,$.jsx)(Yf,{style:t,type:n,CustomComponent:o,isValid:a})})})}var Yf=({style:e,type:t=Rt.Bezier,CustomComponent:n,isValid:o})=>{let{inProgress:r,from:i,fromNode:s,fromHandle:a,fromPosition:l,to:c,toNode:u,toHandle:f,toPosition:d,pointer:m}=Tw();if(!r)return;if(n)return(0,$.jsx)(n,{connectionLineType:t,connectionLineStyle:e,fromNode:s,fromHandle:a,fromX:i.x,fromY:i.y,toX:c.x,toY:c.y,fromPosition:l,toPosition:d,connectionStatus:gl(o),toNode:u,toHandle:f,pointer:m});let b="",g={sourceX:i.x,sourceY:i.y,sourcePosition:l,targetX:c.x,targetY:c.y,targetPosition:d};switch(t){case Rt.Bezier:[b]=os(g);break;case Rt.SimpleBezier:[b]=Df(g);break;case Rt.Step:[b]=vr({...g,borderRadius:0});break;case Rt.SmoothStep:[b]=vr(g);break;default:[b]=rs(g)}return(0,$.jsx)("path",{d:b,fill:"none",className:"react-flow__connection-path",style:e})};Yf.displayName="ConnectionLine";var Pw={};function uf(e=Pw){let t=(0,O.useRef)(e),n=ke();(0,O.useEffect)(()=>{},[e])}function $w(){let e=ke(),t=(0,O.useRef)(!1);(0,O.useEffect)(()=>{},[])}function Wf({nodeTypes:e,edgeTypes:t,onInit:n,onNodeClick:o,onEdgeClick:r,onNodeDoubleClick:i,onEdgeDoubleClick:s,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:u,onSelectionContextMenu:f,onSelectionStart:d,onSelectionEnd:m,connectionLineType:b,connectionLineStyle:g,connectionLineComponent:w,connectionLineContainerStyle:x,selectionKeyCode:S,selectionOnDrag:y,selectionMode:v,multiSelectionKeyCode:_,panActivationKeyCode:N,zoomActivationKeyCode:A,deleteKeyCode:E,onlyRenderVisibleElements:T,elementsSelectable:Y,defaultViewport:H,translateExtent:V,minZoom:K,maxZoom:k,preventScrolling:I,defaultMarkerColor:M,zoomOnScroll:D,zoomOnPinch:L,panOnScroll:P,panOnScrollSpeed:F,panOnScrollMode:q,zoomOnDoubleClick:j,panOnDrag:te,autoPanOnSelection:G,onPaneClick:re,onPaneMouseEnter:ae,onPaneMouseMove:oe,onPaneMouseLeave:B,onPaneScroll:Z,onPaneContextMenu:ie,paneClickDistance:se,nodeClickDistance:Q,onEdgeContextMenu:ne,onEdgeMouseEnter:le,onEdgeMouseMove:de,onEdgeMouseLeave:me,reconnectRadius:Me,onReconnect:Xe,onReconnectStart:ye,onReconnectEnd:tt,noDragClassName:nt,noWheelClassName:Gt,noPanClassName:kt,disableKeyboardA11y:St,nodeExtent:Ve,rfId:Ge,viewport:qe,onViewportChange:Ht,nodesDraggable:$n}){return uf(e),uf(t),$w(),Cw(n),Aw(qe),(0,$.jsx)(Q0,{onPaneClick:re,onPaneMouseEnter:ae,onPaneMouseMove:oe,onPaneMouseLeave:B,onPaneContextMenu:ie,onPaneScroll:Z,paneClickDistance:se,deleteKeyCode:E,selectionKeyCode:S,selectionOnDrag:y,selectionMode:v,onSelectionStart:d,onSelectionEnd:m,multiSelectionKeyCode:_,panActivationKeyCode:N,zoomActivationKeyCode:A,elementsSelectable:Y,zoomOnScroll:D,zoomOnPinch:L,zoomOnDoubleClick:j,panOnScroll:P,panOnScrollSpeed:F,panOnScrollMode:q,panOnDrag:te,autoPanOnSelection:G,defaultViewport:H,translateExtent:V,minZoom:K,maxZoom:k,onSelectionContextMenu:f,preventScrolling:I,noDragClassName:nt,noWheelClassName:Gt,noPanClassName:kt,disableKeyboardA11y:St,onViewportChange:Ht,isControlledViewport:!!qe,children:(0,$.jsxs)(Ew,{children:[(0,$.jsx)(_w,{edgeTypes:t,onEdgeClick:r,onEdgeDoubleClick:s,onReconnect:Xe,onReconnectStart:ye,onReconnectEnd:tt,onlyRenderVisibleElements:T,onEdgeContextMenu:ne,onEdgeMouseEnter:le,onEdgeMouseMove:de,onEdgeMouseLeave:me,reconnectRadius:Me,defaultMarkerColor:M,noPanClassName:kt,disableKeyboardA11y:St,rfId:Ge}),(0,$.jsx)(Ow,{style:g,type:b,component:w,containerStyle:x}),(0,$.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,$.jsx)(aw,{nodeTypes:e,onNodeClick:o,onNodeDoubleClick:i,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:u,nodeClickDistance:Q,onlyRenderVisibleElements:T,noPanClassName:kt,noDragClassName:nt,disableKeyboardA11y:St,nodeExtent:Ve,rfId:Ge,nodesDraggable:$n}),(0,$.jsx)("div",{className:"react-flow__viewport-portal"})]})})}Wf.displayName="GraphView";var Lw=(0,O.memo)(Wf),Rw=fl("React Flow","https://reactflow.dev/"),ff=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l=.5,maxZoom:c=2,nodeOrigin:u,nodeExtent:f,zIndexMode:d="basic"}={})=>{let m=new Map,b=new Map,g=new Map,w=new Map,x=o??t??[],S=n??e??[],y=u??[0,0],v=f??uo;_l(g,w,x);let{nodesInitialized:_}=ss(S,m,b,{nodeOrigin:y,nodeExtent:v,zIndexMode:d}),N=[0,0,1];if(s&&r&&i){let A=fo(m,{filter:H=>!!((H.width||H.initialWidth)&&(H.height||H.initialHeight))}),{x:E,y:T,zoom:Y}=xr(A,r,i,l,c,a?.padding??.1);N=[E,T,Y]}return{rfId:"1",width:r??0,height:i??0,transform:N,nodes:S,nodesInitialized:_,nodeLookup:m,parentLookup:b,edges:x,edgeLookup:w,connectionLookup:g,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:n!==void 0,hasDefaultEdges:o!==void 0,panZoom:null,minZoom:l,maxZoom:c,translateExtent:uo,nodeExtent:v,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:un.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:y,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:s??!1,fitViewOptions:a,fitViewResolver:null,connection:{...il},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:Rw,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:rl,zIndexMode:d,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},Hw=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:u,nodeExtent:f,zIndexMode:d})=>Bu((m,b)=>{async function g(){let{nodeLookup:w,panZoom:x,fitViewOptions:S,fitViewResolver:y,width:v,height:_,minZoom:N,maxZoom:A}=b();x&&(await Qd({nodes:w,width:v,height:_,panZoom:x,minZoom:N,maxZoom:A},S),y?.resolve(!0),m({fitViewResolver:null}))}return{...ff({nodes:e,edges:t,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:u,nodeExtent:f,defaultNodes:n,defaultEdges:o,zIndexMode:d}),setNodes:w=>{let{nodeLookup:x,parentLookup:S,nodeOrigin:y,nodeExtent:v,elevateNodesOnSelect:_,fitViewQueued:N,zIndexMode:A,nodesSelectionActive:E}=b(),{nodesInitialized:T,hasSelectedNodes:Y}=ss(w,x,S,{nodeOrigin:y,nodeExtent:v,elevateNodesOnSelect:_,checkEquality:!0,zIndexMode:A}),H=E&&Y;N&&T?(g(),m({nodes:w,nodesInitialized:T,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:H})):m({nodes:w,nodesInitialized:T,nodesSelectionActive:H})},setEdges:w=>{let{connectionLookup:x,edgeLookup:S}=b();_l(x,S,w),m({edges:w})},setDefaultNodesAndEdges:(w,x)=>{if(w){let{setNodes:S}=b();S(w),m({hasDefaultNodes:!0})}if(x){let{setEdges:S}=b();S(x),m({hasDefaultEdges:!0})}},updateNodeInternals:w=>{let{triggerNodeChanges:x,nodeLookup:S,parentLookup:y,domNode:v,nodeOrigin:_,nodeExtent:N,debug:A,fitViewQueued:E,zIndexMode:T}=b(),{changes:Y,updatedInternals:H}=fu(w,S,y,v,_,N,T);H&&(du(S,y,{nodeOrigin:_,nodeExtent:N,zIndexMode:T}),E?(g(),m({fitViewQueued:!1,fitViewOptions:void 0})):m({}),Y?.length>0&&(A&&console.log("React Flow: trigger node changes",Y),x?.(Y)))},updateNodePositions:(w,x=!1)=>{let S=[],y=[],{nodeLookup:v,triggerNodeChanges:_,connection:N,updateConnection:A,onNodesChangeMiddlewareMap:E}=b();for(let[T,Y]of w){let H=v.get(T),V=!!(H?.expandParent&&H?.parentId&&Y?.position),K={id:T,type:"position",position:V?{x:Math.max(0,Y.position.x),y:Math.max(0,Y.position.y)}:Y.position,dragging:x};if(H&&N.inProgress&&N.fromNode.id===H.id){let k=fn(H,N.fromHandle,ee.Left,!0);A({...N,from:k})}V&&H.parentId&&S.push({id:T,parentId:H.parentId,rect:{...Y.internals.positionAbsolute,width:Y.measured.width??0,height:Y.measured.height??0}}),y.push(K)}if(S.length>0){let{parentLookup:T,nodeOrigin:Y}=b(),H=as(S,v,T,Y);y.push(...H)}for(let T of E.values())y=T(y);_(y)},triggerNodeChanges:w=>{let{onNodesChange:x,setNodes:S,nodes:y,hasDefaultNodes:v,debug:_}=b();if(w?.length){if(v){let N=wf(w,y);S(N)}_&&console.log("React Flow: trigger node changes",w),x?.(w)}},triggerEdgeChanges:w=>{let{onEdgesChange:x,setEdges:S,edges:y,hasDefaultEdges:v,debug:_}=b();if(w?.length){if(v){let N=xf(w,y);S(N)}_&&console.log("React Flow: trigger edge changes",w),x?.(w)}},addSelectedNodes:w=>{let{multiSelectionActive:x,edgeLookup:S,nodeLookup:y,triggerNodeChanges:v,triggerEdgeChanges:_}=b();if(x){let N=w.map(A=>Pn(A,!0));v(N);return}v(bo(y,new Set([...w]))),_(bo(S))},addSelectedEdges:w=>{let{multiSelectionActive:x,edgeLookup:S,nodeLookup:y,triggerNodeChanges:v,triggerEdgeChanges:_}=b();if(x){let N=w.map(A=>Pn(A,!0));_(N);return}_(bo(S,new Set([...w]))),v(bo(y,new Set))},unselectNodesAndEdges:({nodes:w,edges:x}={})=>{let{edges:S,nodes:y,nodeLookup:v,triggerNodeChanges:_,triggerEdgeChanges:N}=b(),A=w||y,E=x||S,T=[];for(let H of A)H.selected&&T.push(Pn(H.id,!1));let Y=[];for(let H of E)H.selected&&Y.push(Pn(H.id,!1));_(T),N(Y)},setMinZoom:w=>{let{panZoom:x,maxZoom:S}=b();x?.setScaleExtent([w,S]),m({minZoom:w})},setMaxZoom:w=>{let{panZoom:x,minZoom:S}=b();x?.setScaleExtent([S,w]),m({maxZoom:w})},setTranslateExtent:w=>{b().panZoom?.setTranslateExtent(w),m({translateExtent:w})},resetSelectedElements:()=>{let{edges:w,nodes:x,triggerNodeChanges:S,triggerEdgeChanges:y,elementsSelectable:v}=b();if(!v)return;let _=x.reduce((A,E)=>E.selected?[...A,Pn(E.id,!1)]:A,[]),N=w.reduce((A,E)=>E.selected?[...A,Pn(E.id,!1)]:A,[]);S(_),y(N)},setNodeExtent:w=>{let{nodes:x,nodeLookup:S,parentLookup:y,nodeOrigin:v,elevateNodesOnSelect:_,nodeExtent:N,zIndexMode:A}=b();w[0][0]===N[0][0]&&w[0][1]===N[0][1]&&w[1][0]===N[1][0]&&w[1][1]===N[1][1]||(ss(x,S,y,{nodeOrigin:v,nodeExtent:w,elevateNodesOnSelect:_,checkEquality:!1,zIndexMode:A}),m({nodeExtent:w}))},panBy:w=>{let{transform:x,width:S,height:y,panZoom:v,translateExtent:_}=b();return pu({delta:w,panZoom:v,transform:x,translateExtent:_,width:S,height:y})},setCenter:async(w,x,S)=>{let{width:y,height:v,maxZoom:_,panZoom:N}=b();if(!N)return!1;let A=typeof S?.zoom<"u"?S.zoom:_;return await N.setViewport({x:y/2-w*A,y:v/2-x*A,zoom:A},{duration:S?.duration,ease:S?.ease,interpolate:S?.interpolate}),!0},cancelConnection:()=>{m({connection:{...il}})},updateConnection:w=>{m({connection:w})},reset:()=>m({...ff()})}},Object.is);function Ol({initialNodes:e,initialEdges:t,defaultNodes:n,defaultEdges:o,initialWidth:r,initialHeight:i,initialMinZoom:s,initialMaxZoom:a,initialFitViewOptions:l,fitView:c,nodeOrigin:u,nodeExtent:f,zIndexMode:d,children:m}){let[b]=(0,O.useState)(()=>Hw({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:c,minZoom:s,maxZoom:a,fitViewOptions:l,nodeOrigin:u,nodeExtent:f,zIndexMode:d}));return(0,$.jsx)(t0,{value:b,children:(0,$.jsx)(N0,{children:(0,$.jsx)(z0,{children:m})})})}function zw({children:e,nodes:t,edges:n,defaultNodes:o,defaultEdges:r,width:i,height:s,fitView:a,fitViewOptions:l,minZoom:c,maxZoom:u,nodeOrigin:f,nodeExtent:d,zIndexMode:m}){return(0,O.useContext)(hs)?(0,$.jsx)($.Fragment,{children:e}):(0,$.jsx)(Ol,{initialNodes:t,initialEdges:n,defaultNodes:o,defaultEdges:r,initialWidth:i,initialHeight:s,fitView:a,initialFitViewOptions:l,initialMinZoom:c,initialMaxZoom:u,nodeOrigin:f,nodeExtent:d,zIndexMode:m,children:e})}var Bw={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function Vw({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,className:r,nodeTypes:i,edgeTypes:s,onNodeClick:a,onEdgeClick:l,onInit:c,onMove:u,onMoveStart:f,onMoveEnd:d,onConnect:m,onConnectStart:b,onConnectEnd:g,onClickConnectStart:w,onClickConnectEnd:x,onNodeMouseEnter:S,onNodeMouseMove:y,onNodeMouseLeave:v,onNodeContextMenu:_,onNodeDoubleClick:N,onNodeDragStart:A,onNodeDrag:E,onNodeDragStop:T,onNodesDelete:Y,onEdgesDelete:H,onDelete:V,onSelectionChange:K,onSelectionDragStart:k,onSelectionDrag:I,onSelectionDragStop:M,onSelectionContextMenu:D,onSelectionStart:L,onSelectionEnd:P,onBeforeDelete:F,connectionMode:q,connectionLineType:j=Rt.Bezier,connectionLineStyle:te,connectionLineComponent:G,connectionLineContainerStyle:re,deleteKeyCode:ae="Backspace",selectionKeyCode:oe="Shift",selectionOnDrag:B=!1,selectionMode:Z=In.Full,panActivationKeyCode:ie="Space",multiSelectionKeyCode:se=go()?"Meta":"Control",zoomActivationKeyCode:Q=go()?"Meta":"Control",snapToGrid:ne,snapGrid:le,onlyRenderVisibleElements:de=!1,selectNodesOnDrag:me,nodesDraggable:Me,autoPanOnNodeFocus:Xe,nodesConnectable:ye,nodesFocusable:tt,nodeOrigin:nt=yf,edgesFocusable:Gt,edgesReconnectable:kt,elementsSelectable:St=!0,defaultViewport:Ve=h0,minZoom:Ge=.5,maxZoom:qe=2,translateExtent:Ht=uo,preventScrolling:$n=!0,nodeExtent:Ln,defaultMarkerColor:xe="#b1b1b7",zoomOnScroll:Rn=!0,zoomOnPinch:_r=!0,panOnScroll:Er=!1,panOnScrollSpeed:Ss=.5,panOnScrollMode:xo=Ut.Free,zoomOnDoubleClick:Te=!0,panOnDrag:ot=!0,onPaneClick:Cr,onPaneMouseEnter:ve,onPaneMouseMove:vo,onPaneMouseLeave:Mr,onPaneScroll:ko,onPaneContextMenu:Ar,paneClickDistance:So=1,nodeClickDistance:No=0,children:_o,onReconnect:Eo,onReconnectStart:Co,onReconnectEnd:Ns,onEdgeContextMenu:Mo,onEdgeDoubleClick:_s,onEdgeMouseEnter:Nt,onEdgeMouseMove:mn,onEdgeMouseLeave:Ir,reconnectRadius:Tr=10,onNodesChange:Dr,onEdgesChange:Or,noDragClassName:Ao="nodrag",noWheelClassName:Se="nowheel",noPanClassName:Io="nopan",fitView:To,fitViewOptions:Do,connectOnClick:gn,attributionPosition:_t,proOptions:Ke,defaultEdgeOptions:yn,elevateNodesOnSelect:Ye=!0,elevateEdgesOnSelect:Ae=!1,disableKeyboardA11y:Pr=!1,autoPanOnConnect:Es,autoPanOnNodeDrag:Cs,autoPanOnSelection:Ms=!0,autoPanSpeed:As,connectionRadius:Re,isValidConnection:W,onError:Is,style:Oo,id:Po,nodeDragThreshold:$r,connectionDragThreshold:Lr,viewport:we,onViewportChange:bn,width:Hn,height:zn,colorMode:Ts="light",debug:Zt,onScroll:fe,ariaLabelConfig:Ds,zIndexMode:Rr="basic",...Bn},Qt){let $o=Po||"1",Os=b0(Ts),Ps=(0,O.useCallback)(Lo=>{Lo.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),fe?.(Lo)},[fe]);return(0,$.jsx)("div",{"data-testid":"rf__wrapper",...Bn,onScroll:Ps,style:{...Oo,...Bw},ref:Qt,className:Ce(["react-flow",r,Os]),id:Po,role:"application",children:(0,$.jsxs)(zw,{nodes:e,edges:t,width:Hn,height:zn,fitView:To,fitViewOptions:Do,minZoom:Ge,maxZoom:qe,nodeOrigin:nt,nodeExtent:Ln,zIndexMode:Rr,children:[(0,$.jsx)(y0,{nodes:e,edges:t,defaultNodes:n,defaultEdges:o,onConnect:m,onConnectStart:b,onConnectEnd:g,onClickConnectStart:w,onClickConnectEnd:x,nodesDraggable:Me,autoPanOnNodeFocus:Xe,nodesConnectable:ye,nodesFocusable:tt,edgesFocusable:Gt,edgesReconnectable:kt,elementsSelectable:St,elevateNodesOnSelect:Ye,elevateEdgesOnSelect:Ae,minZoom:Ge,maxZoom:qe,nodeExtent:Ln,onNodesChange:Dr,onEdgesChange:Or,snapToGrid:ne,snapGrid:le,connectionMode:q,translateExtent:Ht,connectOnClick:gn,defaultEdgeOptions:yn,fitView:To,fitViewOptions:Do,onNodesDelete:Y,onEdgesDelete:H,onDelete:V,onNodeDragStart:A,onNodeDrag:E,onNodeDragStop:T,onSelectionDrag:I,onSelectionDragStart:k,onSelectionDragStop:M,onMove:u,onMoveStart:f,onMoveEnd:d,noPanClassName:Io,nodeOrigin:nt,rfId:$o,autoPanOnConnect:Es,autoPanOnNodeDrag:Cs,autoPanSpeed:As,onError:Is,connectionRadius:Re,isValidConnection:W,selectNodesOnDrag:me,nodeDragThreshold:$r,connectionDragThreshold:Lr,onBeforeDelete:F,debug:Zt,ariaLabelConfig:Ds,zIndexMode:Rr}),(0,$.jsx)(Lw,{onInit:c,onNodeClick:a,onEdgeClick:l,onNodeMouseEnter:S,onNodeMouseMove:y,onNodeMouseLeave:v,onNodeContextMenu:_,onNodeDoubleClick:N,nodeTypes:i,edgeTypes:s,connectionLineType:j,connectionLineStyle:te,connectionLineComponent:G,connectionLineContainerStyle:re,selectionKeyCode:oe,selectionOnDrag:B,selectionMode:Z,deleteKeyCode:ae,multiSelectionKeyCode:se,panActivationKeyCode:ie,zoomActivationKeyCode:Q,onlyRenderVisibleElements:de,defaultViewport:Ve,translateExtent:Ht,minZoom:Ge,maxZoom:qe,preventScrolling:$n,zoomOnScroll:Rn,zoomOnPinch:_r,zoomOnDoubleClick:Te,panOnScroll:Er,panOnScrollSpeed:Ss,panOnScrollMode:xo,panOnDrag:ot,autoPanOnSelection:Ms,onPaneClick:Cr,onPaneMouseEnter:ve,onPaneMouseMove:vo,onPaneMouseLeave:Mr,onPaneScroll:ko,onPaneContextMenu:Ar,paneClickDistance:So,nodeClickDistance:No,onSelectionContextMenu:D,onSelectionStart:L,onSelectionEnd:P,onReconnect:Eo,onReconnectStart:Co,onReconnectEnd:Ns,onEdgeContextMenu:Mo,onEdgeDoubleClick:_s,onEdgeMouseEnter:Nt,onEdgeMouseMove:mn,onEdgeMouseLeave:Ir,reconnectRadius:Tr,defaultMarkerColor:xe,noDragClassName:Ao,noWheelClassName:Se,noPanClassName:Io,rfId:$o,disableKeyboardA11y:Pr,nodeExtent:Ln,viewport:we,onViewportChange:bn,nodesDraggable:Me}),(0,$.jsx)(p0,{onSelectionChange:K}),_o,(0,$.jsx)(l0,{proOptions:Ke,position:_t}),(0,$.jsx)(a0,{rfId:$o,disableKeyboardA11y:Pr})]})})}var jf=vf(Vw);function Uf(e){let[t,n]=(0,O.useState)(e),o=(0,O.useCallback)(r=>n(i=>wf(r,i)),[]);return[t,n,o]}function Xf(e){let[t,n]=(0,O.useState)(e),o=(0,O.useCallback)(r=>n(i=>xf(r,i)),[]);return[t,n,o]}var PE=et.error014();function Kw({dimensions:e,lineWidth:t,variant:n,className:o}){return(0,$.jsx)("path",{strokeWidth:t,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:Ce(["react-flow__background-pattern",n,o])})}function Fw({radius:e,className:t}){return(0,$.jsx)("circle",{cx:e,cy:e,r:e,className:Ce(["react-flow__background-pattern","dots",t])})}var hn;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(hn||(hn={}));var qw={[hn.Dots]:1,[hn.Lines]:1,[hn.Cross]:6},Yw=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function Gf({id:e,variant:t=hn.Dots,gap:n=20,size:o,lineWidth:r=1,offset:i=0,color:s,bgColor:a,style:l,className:c,patternClassName:u}){let f=(0,O.useRef)(null),{transform:d,patternId:m}=ge(Yw,Ne),b=o||qw[t],g=t===hn.Dots,w=t===hn.Cross,x=Array.isArray(n)?n:[n,n],S=[x[0]*d[2]||1,x[1]*d[2]||1],y=b*d[2],v=Array.isArray(i)?i:[i,i],_=w?[y,y]:S,N=[v[0]*d[2]+_[0]/2,v[1]*d[2]+_[1]/2],A=`${m}${e||""}`;return(0,$.jsxs)("svg",{className:Ce(["react-flow__background",c]),style:{...l,...gs,"--xy-background-color-props":a,"--xy-background-pattern-color-props":s},ref:f,"data-testid":"rf__background",children:[(0,$.jsx)("pattern",{id:A,x:d[0]%S[0],y:d[1]%S[1],width:S[0],height:S[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${N[0]},-${N[1]})`,children:g?(0,$.jsx)(Fw,{radius:y/2,className:u}):(0,$.jsx)(Kw,{dimensions:_,lineWidth:r,variant:t,className:u})}),(0,$.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${A})`})]})}Gf.displayName="Background";var Zf=(0,O.memo)(Gf);function Ww(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,$.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function jw(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,$.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function Uw(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,$.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function Xw(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,$.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function Gw(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,$.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function fs({children:e,className:t,...n}){return(0,$.jsx)("button",{type:"button",className:Ce(["react-flow__controls-button",t]),...n,children:e})}var Zw=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function Qf({style:e,showZoom:t=!0,showFitView:n=!0,showInteractive:o=!0,fitViewOptions:r,onZoomIn:i,onZoomOut:s,onFitView:a,onInteractiveChange:l,className:c,children:u,position:f="bottom-left",orientation:d="vertical","aria-label":m}){let b=ke(),{isInteractive:g,minZoomReached:w,maxZoomReached:x,ariaLabelConfig:S}=ge(Zw,Ne),{zoomIn:y,zoomOut:v,fitView:_}=Sr(),N=()=>{y(),i?.()},A=()=>{v(),s?.()},E=()=>{_(r),a?.()},T=()=>{b.setState({nodesDraggable:!g,nodesConnectable:!g,elementsSelectable:!g}),l?.(!g)};return(0,$.jsxs)(ms,{className:Ce(["react-flow__controls",d==="horizontal"?"horizontal":"vertical",c]),position:f,style:e,"data-testid":"rf__controls","aria-label":m??S["controls.ariaLabel"],children:[t&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(fs,{onClick:N,className:"react-flow__controls-zoomin",title:S["controls.zoomIn.ariaLabel"],"aria-label":S["controls.zoomIn.ariaLabel"],disabled:x,children:(0,$.jsx)(Ww,{})}),(0,$.jsx)(fs,{onClick:A,className:"react-flow__controls-zoomout",title:S["controls.zoomOut.ariaLabel"],"aria-label":S["controls.zoomOut.ariaLabel"],disabled:w,children:(0,$.jsx)(jw,{})})]}),n&&(0,$.jsx)(fs,{className:"react-flow__controls-fitview",onClick:E,title:S["controls.fitView.ariaLabel"],"aria-label":S["controls.fitView.ariaLabel"],children:(0,$.jsx)(Uw,{})}),o&&(0,$.jsx)(fs,{className:"react-flow__controls-interactive",onClick:T,title:S["controls.interactive.ariaLabel"],"aria-label":S["controls.interactive.ariaLabel"],children:g?(0,$.jsx)(Gw,{}):(0,$.jsx)(Xw,{})}),u]})}Qf.displayName="Controls";var Jf=(0,O.memo)(Qf);function Qw({id:e,x:t,y:n,width:o,height:r,style:i,color:s,strokeColor:a,strokeWidth:l,className:c,borderRadius:u,shapeRendering:f,selected:d,onClick:m}){let{background:b,backgroundColor:g}=i||{},w=s||b||g;return(0,$.jsx)("rect",{className:Ce(["react-flow__minimap-node",{selected:d},c]),x:t,y:n,rx:u,ry:u,width:o,height:r,style:{fill:w,stroke:a,strokeWidth:l},shapeRendering:f,onClick:m?x=>m(x,e):void 0})}var Jw=(0,O.memo)(Qw),ex=e=>e.nodes.map(t=>t.id),Al=e=>e instanceof Function?e:()=>e;function tx({nodeStrokeColor:e,nodeColor:t,nodeClassName:n="",nodeBorderRadius:o=5,nodeStrokeWidth:r,nodeComponent:i=Jw,onClick:s}){let a=ge(ex,Ne),l=Al(t),c=Al(e),u=Al(n),f=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,$.jsx)($.Fragment,{children:a.map(d=>(0,$.jsx)(ox,{id:d,nodeColorFunc:l,nodeStrokeColorFunc:c,nodeClassNameFunc:u,nodeBorderRadius:o,nodeStrokeWidth:r,NodeComponent:i,onClick:s,shapeRendering:f},d))})}function nx({id:e,nodeColorFunc:t,nodeStrokeColorFunc:n,nodeClassNameFunc:o,nodeBorderRadius:r,nodeStrokeWidth:i,shapeRendering:s,NodeComponent:a,onClick:l}){let{node:c,x:u,y:f,width:d,height:m}=ge(b=>{let g=b.nodeLookup.get(e);if(!g)return{node:void 0,x:0,y:0,width:0,height:0};let w=g.internals.userNode,{x,y:S}=g.internals.positionAbsolute,{width:y,height:v}=at(w);return{node:w,x,y:S,width:y,height:v}},Ne);return!c||c.hidden||!pl(c)?null:(0,$.jsx)(a,{x:u,y:f,width:d,height:m,style:c.style,selected:!!c.selected,className:o(c),color:t(c),borderRadius:r,strokeColor:n(c),strokeWidth:i,shapeRendering:s,onClick:l,id:c.id})}var ox=(0,O.memo)(nx),rx=(0,O.memo)(tx),ix=200,sx=150,ax=e=>!e.hidden,lx=e=>{let t={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},n=!1;for(let o of e.nodeLookup.values())if(!o.hidden){n=!0;break}return{viewBB:t,boundingRect:n?dl(fo(e.nodeLookup,{filter:ax}),t):t,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},pf=(e,t)=>e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height,cx=(e,t)=>pf(e.viewBB,t.viewBB)&&pf(e.boundingRect,t.boundingRect)&&e.rfId===t.rfId&&e.panZoom===t.panZoom&&e.translateExtent===t.translateExtent&&e.flowWidth===t.flowWidth&&e.flowHeight===t.flowHeight&&e.ariaLabelConfig===t.ariaLabelConfig,dx="react-flow__minimap-desc";function ep({style:e,className:t,nodeStrokeColor:n,nodeColor:o,nodeClassName:r="",nodeBorderRadius:i=5,nodeStrokeWidth:s,nodeComponent:a,bgColor:l,maskColor:c,maskStrokeColor:u,maskStrokeWidth:f,position:d="bottom-right",onClick:m,onNodeClick:b,pannable:g=!1,zoomable:w=!1,ariaLabel:x,inversePan:S,zoomStep:y=1,offsetScale:v=5}){let _=ke(),N=(0,O.useRef)(null),{boundingRect:A,panZoom:E,viewBB:T,rfId:Y,translateExtent:H,flowWidth:V,flowHeight:K,ariaLabelConfig:k}=ge(lx,cx),I=e?.width??ix,M=e?.height??sx,D=A.width/I,L=A.height/M,P=Math.max(D,L),F=P*I,q=P*M,j=v*P,te=A.x-(F-A.width)/2-j,G=A.y-(q-A.height)/2-j,re=F+j*2,ae=q+j*2,oe=`${dx}-${Y}`,B=(0,O.useRef)(0),Z=(0,O.useRef)();B.current=P,(0,O.useEffect)(()=>{let le=_.getState().panZoom;if(N.current&&le)return Z.current=xu({domNode:N.current,panZoom:le,getTransform:()=>_.getState().transform,getViewScale:()=>B.current}),()=>{Z.current?.destroy()}},[E]),(0,O.useEffect)(()=>{Z.current?.update({translateExtent:H,width:V,height:K,inversePan:S,pannable:g,zoomStep:y,zoomable:w})},[g,w,S,y,H,V,K]);let ie=m?le=>{let[de,me]=Z.current?.pointer(le)||[0,0];m(le,{x:de,y:me})}:void 0,se=(0,O.useCallback)((le,de)=>{let me=_.getState().nodeLookup.get(de).internals.userNode;b?.(le,me)},[b]),Q=b?se:void 0,ne=x??k["minimap.ariaLabel"];return(0,$.jsx)(ms,{position:d,style:{...e,"--xy-minimap-background-color-props":typeof l=="string"?l:void 0,"--xy-minimap-mask-background-color-props":typeof c=="string"?c:void 0,"--xy-minimap-mask-stroke-color-props":typeof u=="string"?u:void 0,"--xy-minimap-mask-stroke-width-props":typeof f=="number"?f*P:void 0,"--xy-minimap-node-background-color-props":typeof o=="string"?o:void 0,"--xy-minimap-node-stroke-color-props":typeof n=="string"?n:void 0,"--xy-minimap-node-stroke-width-props":typeof s=="number"?s:void 0},className:Ce(["react-flow__minimap",t]),"data-testid":"rf__minimap",children:(0,$.jsxs)("svg",{width:I,height:M,viewBox:`${te} ${G} ${re} ${ae}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":oe,ref:N,onClick:ie,children:[ne&&(0,$.jsx)("title",{id:oe,children:ne}),(0,$.jsx)(rx,{onClick:Q,nodeColor:o,nodeStrokeColor:n,nodeBorderRadius:i,nodeClassName:r,nodeStrokeWidth:s,nodeComponent:a}),(0,$.jsx)("path",{className:"react-flow__minimap-mask",d:`M${te-j},${G-j}h${re+j*2}v${ae+j*2}h${-re-j*2}z
        M${T.x},${T.y}h${T.width}v${T.height}h${-T.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}ep.displayName="MiniMap";var $E=(0,O.memo)(ep),ux=e=>t=>e?`${Math.max(1/t.transform[2],1)}`:void 0,fx={[pn.Line]:"right",[pn.Handle]:"bottom-right"};function px({nodeId:e,position:t,variant:n=pn.Handle,className:o,style:r=void 0,children:i,color:s,minWidth:a=10,minHeight:l=10,maxWidth:c=Number.MAX_VALUE,maxHeight:u=Number.MAX_VALUE,keepAspectRatio:f=!1,resizeDirection:d,autoScale:m=!0,shouldResize:b,onResizeStart:g,onResize:w,onResizeEnd:x}){let S=Ef(),y=typeof e=="string"?e:S,v=ke(),_=(0,O.useRef)(null),N=n===pn.Handle,A=ge((0,O.useCallback)(ux(N&&m),[N,m]),Ne),E=(0,O.useRef)(null),T=t??fx[n];(0,O.useEffect)(()=>{if(!(!_.current||!y))return E.current||(E.current=_u({domNode:_.current,nodeId:y,getStoreItems:()=>{let{nodeLookup:H,transform:V,snapGrid:K,snapToGrid:k,nodeOrigin:I,domNode:M}=v.getState();return{nodeLookup:H,transform:V,snapGrid:K,snapToGrid:k,nodeOrigin:I,paneDomNode:M}},onChange:(H,V)=>{let{triggerNodeChanges:K,nodeLookup:k,parentLookup:I,nodeOrigin:M}=v.getState(),D=[],L={x:H.x,y:H.y},P=k.get(y);if(P&&P.expandParent&&P.parentId){let F=P.origin??M,q=H.width??P.measured.width??0,j=H.height??P.measured.height??0,te={id:P.id,parentId:P.parentId,rect:{width:q,height:j,...hl({x:H.x??P.position.x,y:H.y??P.position.y},{width:q,height:j},P.parentId,k,F)}},G=as([te],k,I,M);D.push(...G),L.x=H.x?Math.max(F[0]*q,H.x):void 0,L.y=H.y?Math.max(F[1]*j,H.y):void 0}if(L.x!==void 0&&L.y!==void 0){let F={id:y,type:"position",position:{...L}};D.push(F)}if(H.width!==void 0&&H.height!==void 0){let q={id:y,type:"dimensions",resizing:!0,setAttributes:d?d==="horizontal"?"width":"height":!0,dimensions:{width:H.width,height:H.height}};D.push(q)}for(let F of V){let q={...F,type:"position"};D.push(q)}K(D)},onEnd:({width:H,height:V})=>{let K={id:y,type:"dimensions",resizing:!1,dimensions:{width:H,height:V}};v.getState().triggerNodeChanges([K])}})),E.current.update({controlPosition:T,boundaries:{minWidth:a,minHeight:l,maxWidth:c,maxHeight:u},keepAspectRatio:f,resizeDirection:d,onResizeStart:g,onResize:w,onResizeEnd:x,shouldResize:b}),()=>{E.current?.destroy()}},[T,a,l,c,u,f,g,w,x,b]);let Y=T.split("-");return(0,$.jsx)("div",{className:Ce(["react-flow__resize-control","nodrag",...Y,n,o]),ref:_,style:{...r,scale:A,...s&&{[N?"backgroundColor":"borderColor"]:s}},children:i})}var LE=(0,O.memo)(px);var tp=`/* this gets exported as style.css and can be used for the default theming */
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
`;var np=`/* Dify Studio \u2014 client styles. Colors come from DSH theme tokens (--dsw-alias-*). */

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

.dify-palette-knowledge-retrieval .dify-palette-glyph {
  background: var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff);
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

.dify-kind-knowledge-retrieval {
  background: var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff);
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

.dify-single {
  width: min(560px, 92%);
  max-height: 90%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--dify-border-strong);
  border-radius: 14px;
  background: var(--dify-surface);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
}

.dify-single-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px 16px;
  overflow: auto;
}

.dify-single-body textarea {
  padding: 6px 8px;
  border: 1px solid var(--dify-border);
  border-radius: 7px;
  background: var(--dify-surface-2);
  color: var(--dify-text);
  font: inherit;
  font-size: 12px;
  line-height: 1.5;
  resize: vertical;
  outline: none;
}

.dify-single-body textarea:focus {
  border-color: var(--dify-accent);
}

.dify-single-actions {
  display: flex;
  justify-content: flex-end;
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

.dify-kb-form-tools {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.dify-kb-form-tools > span {
  color: var(--dify-muted);
  font-size: 10px;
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
`;var op=["start","end","answer","llm","template-transform","if-else","variable-assigner","code","http","agent","knowledge-retrieval"],rp=["equals","notEquals","contains","notContains","startsWith","endsWith","isEmpty","isNotEmpty","gt","lt","gte","lte"],ip=["GET","POST","PUT","PATCH","DELETE","HEAD"],gx="0.2.0";function sp(){return{version:gx,kind:"app",app:{mode:"workflow",name:"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:[{id:"start_1",type:"start",position:{x:70,y:190},data:{kind:"start",title:"\u5F00\u59CB",input:"\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E Dify \u4E0E DSH \u7684\u5173\u7CFB\u3002"}},{id:"llm_1",type:"llm",position:{x:390,y:170},data:{kind:"llm",title:"LLM",systemPrompt:"\u4F60\u662F\u4E00\u540D\u4E25\u8C28\u3001\u7B80\u6D01\u7684\u6280\u672F\u52A9\u624B\u3002",prompt:"\u8BF7\u56DE\u7B54\uFF1A{{input}}"}},{id:"end_1",type:"end",position:{x:720,y:190},data:{kind:"end",title:"\u7ED3\u675F"}}],edges:[{id:"edge-start-llm",source:"start_1",target:"llm_1",sourceHandle:"out",targetHandle:"in"},{id:"edge-llm-end",source:"llm_1",target:"end_1",sourceHandle:"out",targetHandle:"in"}]}}}}var p=require("react/jsx-runtime"),Nr="difyStudio",Pl="dify-studio",ap="application/dify-studio-node",dp=(0,R.createContext)({}),$l={panel:"Dify Studio",brand:"Dify Studio",brandSub:"Workflow","toolbar.save":"\u4FDD\u5B58","toolbar.run":"\u8FD0\u884C","toolbar.stop":"\u505C\u6B62","toolbar.monitor":"\u76D1\u63A7","toolbar.knowledge":"\u77E5\u8BC6\u5E93","toolbar.reload":"\u91CD\u65B0\u52A0\u8F7D","toolbar.untitled":"\u65B0\u5DE5\u4F5C\u6D41","toolbar.dirty":"\u672A\u4FDD\u5B58","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.default":"\u9ED8\u8BA4\u6A21\u677F","toolbar.apps":"\u5DE5\u4F5C\u6D41","toolbar.new":"\u65B0\u5EFA","toolbar.delete":"\u5220\u9664","toolbar.undo":"\u64A4\u9500","toolbar.redo":"\u91CD\u505A","toolbar.deleteConfirm":"\u786E\u5B9A\u5220\u9664\u5F53\u524D\u5DE5\u4F5C\u6D41\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","toolbar.switchConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u5207\u6362\u5DE5\u4F5C\u6D41\uFF1F","toolbar.import":"\u5BFC\u5165 DSL","toolbar.export":"\u5BFC\u51FA DSL","toolbar.importConfirm":"\u5BFC\u5165 Dify DSL \u4F1A\u66FF\u6362\u5F53\u524D\u753B\u5E03\u5185\u5BB9\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5C06\u4E22\u5931\u3002","toolbar.imported":"\u5DF2\u5BFC\u5165 Dify DSL\uFF08\u5C1A\u672A\u4FDD\u5B58\uFF09","toolbar.exported":"\u5DF2\u5BFC\u51FA Dify DSL","toolbar.loading":"\u52A0\u8F7D\u4E2D\u2026","palette.title":"\u8282\u70B9","palette.start":"\u5F00\u59CB","palette.llm":"LLM","palette.agent":"Agent","palette.end":"\u7ED3\u675F","palette.answer":"\u56DE\u7B54","palette.startDesc":"\u5DE5\u4F5C\u6D41\u5165\u53E3\u4E0E\u7528\u6237\u8F93\u5165","palette.llmDesc":"\u8C03\u7528 DSH \u6A21\u578B","palette.endDesc":"\u8F93\u51FA\u6700\u7EC8\u7ED3\u679C","palette.answerDesc":"\u7EC8\u7AEF\u8F93\u51FA\u56DE\u7B54\u6587\u672C\uFF08Chatflow \u98CE\u683C\uFF09","palette.hint":"\u62D6\u62FD\u8282\u70B9\u5230\u753B\u5E03\uFF0C\u62D6\u62FD\u5706\u70B9\u8FDE\u7EBF\u3002\u9009\u4E2D\u8282\u70B9\u540E\u5728\u53F3\u4FA7\u7F16\u8F91\u3002","inspector.title":"\u8282\u70B9\u5C5E\u6027","inspector.empty":"\u9009\u62E9\u753B\u5E03\u4E0A\u7684\u8282\u70B9\u4EE5\u7F16\u8F91\u5C5E\u6027\u3002\u4E5F\u53EF\u4EE5\u7528 Backspace / Delete \u5220\u9664\u9009\u4E2D\u7684\u8282\u70B9\u6216\u8FDE\u7EBF\u3002","inspector.titleField":"\u8282\u70B9\u540D\u79F0","inspector.input":"\u7528\u6237\u8F93\u5165","inspector.systemPrompt":"System Prompt\uFF08\u53EF\u9009\uFF09","inspector.prompt":"Prompt \u6A21\u677F","inspector.promptHint":"\u4F7F\u7528 {{input}} \u5F15\u7528\u4E0A\u6E38\u8F93\u51FA\u7684\u6587\u672C\u3002","inspector.model":"\u6A21\u578B","inspector.modelDefault":"DSH \u9ED8\u8BA4\u6A21\u578B","inspector.modelNone":"\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u6A21\u578B","inspector.endHint":"\u300C\u7ED3\u675F\u300D\u8282\u70B9\u4F1A\u628A\u4E0A\u6E38\u8F93\u51FA\u4F5C\u4E3A\u6700\u7EC8\u7ED3\u679C\u3002","inspector.answer":"\u56DE\u7B54\u5185\u5BB9","inspector.answerHint":"\u652F\u6301\u53D8\u91CF\uFF08\u5982 {{input}}\u3001{{#nodes.<id>.text#}}\uFF09\uFF1B\u300C\u56DE\u7B54\u300D\u662F\u7EC8\u7AEF\u8282\u70B9\uFF0C\u6CA1\u6709\u51FA\u7EBF\uFF1B\u53EF\u540C\u65F6\u5B58\u5728\u591A\u4E2A\u56DE\u7B54\u5206\u652F\u3002","inspector.delete":"\u5220\u9664\u8282\u70B9","inspector.runTo":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","inspector.runToHint":"\u4ECE\u300C\u5F00\u59CB\u300D\u6CBF\u5F53\u524D\u6709\u6548\u8DEF\u5F84\u6267\u884C\u5230\u672C\u8282\u70B9\uFF1B\u4E0D\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E5F\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","inspector.runSingle":"\u4EC5\u8FD0\u884C\u8282\u70B9","inspector.runSingleHint":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF0C\u4E0D\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF1B\u624B\u52A8\u63D0\u4F9B\u8F93\u5165\uFF0C\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","run.title":"\u8FD0\u884C\u7ED3\u679C","run.hint":"\u70B9\u51FB\u300C\u8FD0\u884C\u300D\u6267\u884C\u5DE5\u4F5C\u6D41\u3002","run.empty":"\uFF08\u6A21\u578B\u8FD4\u56DE\u4E3A\u7A7A\uFF09","run.clear":"\u6E05\u7A7A","run.history":"\u5386\u53F2","run.historyTitle":"\u8FD0\u884C\u5386\u53F2","run.historyView":"\u5386\u53F2\u8BB0\u5F55","run.historySuccess":"\u6210\u529F","run.historyFailed":"\u5931\u8D25","run.historyEmpty":"\u6682\u65E0\u8FD0\u884C\u5386\u53F2","run.historyStream":"\u6D41\u5F0F","run.clearHistory":"\u6E05\u7A7A\u5386\u53F2","run.clearHistoryConfirm":"\u786E\u5B9A\u6E05\u7A7A\u5F53\u524D\u5DE5\u4F5C\u6D41\u7684\u5168\u90E8\u8FD0\u884C\u5386\u53F2\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","run.backToResult":"\u8FD4\u56DE\u8FD0\u884C\u7ED3\u679C","run.previewOutput":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","run.previewHint":"\u4EC5\u6267\u884C\u5230\u8BE5\u8282\u70B9\uFF08\u672A\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","run.singleOutput":"\u4EC5\u8FD0\u884C\u8282\u70B9","run.singleHint":"\u4EC5\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF08\u672A\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","single.title":"\u4EC5\u8FD0\u884C\u8282\u70B9","single.desc":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF1B\u4E0D\u4F1A\u8FD0\u884C\u4E0A\u6E38\u6216\u4E0B\u6E38\u8282\u70B9\u3002","single.input":"\u8F93\u5165\uFF08\u4F5C\u4E3A\u8BE5\u8282\u70B9\u7684 input\uFF09","single.note":"\u4E0A\u6E38\u8282\u70B9\u8F93\u51FA\u4E0E\u53D8\u91CF\u4E0A\u4E0B\u6587\u4E3A\u7A7A\uFF1B\u5F15\u7528\u4E0A\u6E38\u8282\u70B9\u6216\u53D8\u91CF\u7684\u6A21\u677F\u53EF\u80FD\u62A5\u9519\u3002","single.run":"\u8FD0\u884C","single.cancel":"\u53D6\u6D88","run.stop":"\u505C\u6B62\u8FD0\u884C","run.cancelled":"\u8FD0\u884C\u5DF2\u53D6\u6D88","monitor.title":"\u8FD0\u884C\u76D1\u63A7","monitor.subtitle":"\u57FA\u4E8E\u4FDD\u7559\u7684\u8FD0\u884C\u5386\u53F2","monitor.retention":"\u6BCF\u5DE5\u4F5C\u6D41\u4FDD\u7559\u6700\u8FD1 20 \u6B21\u8FD0\u884C","monitor.refresh":"\u5237\u65B0","monitor.close":"\u5173\u95ED","monitor.loading":"\u6B63\u5728\u52A0\u8F7D\u76D1\u63A7\u6570\u636E\u2026","monitor.error":"\u76D1\u63A7\u6570\u636E\u52A0\u8F7D\u5931\u8D25","monitor.empty":"\u6682\u65E0\u8FD0\u884C\u6570\u636E","monitor.totalRuns":"\u603B\u8FD0\u884C\u6B21\u6570","monitor.successRate":"\u6210\u529F\u7387","monitor.avgDuration":"\u5E73\u5747\u8017\u65F6","monitor.totalTokens":"Token \u603B\u91CF","monitor.success":"\u6210\u529F","monitor.failed":"\u5931\u8D25","monitor.cancelled":"\u5DF2\u53D6\u6D88","monitor.appsWithRuns":"\u6709\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41","monitor.totalDuration":"\u603B\u8017\u65F6","monitor.inputTokens":"\u8F93\u5165","monitor.outputTokens":"\u8F93\u51FA","monitor.byWorkflow":"\u6309\u5DE5\u4F5C\u6D41","monitor.recentRuns":"\u6700\u8FD1\u8FD0\u884C","monitor.appColumn":"\u5DE5\u4F5C\u6D41","monitor.runs":"\u8FD0\u884C","monitor.rate":"\u6210\u529F\u7387","monitor.avg":"\u5E73\u5747\u8017\u65F6","monitor.tokens":"Token","monitor.lastRun":"\u6700\u8FD1\u8FD0\u884C","kb.title":"\u77E5\u8BC6\u5E93","kb.subtitle":"\u672C\u5730\u6587\u6863 \xB7 \u5206\u5757 \xB7 BM25 \u8BCD\u6CD5\u68C0\u7D22\uFF08v1\uFF09","kb.refresh":"\u5237\u65B0","kb.close":"\u5173\u95ED","kb.name":"\u540D\u79F0","kb.description":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","kb.create":"\u65B0\u5EFA\u77E5\u8BC6\u5E93","kb.empty":"\u8FD8\u6CA1\u6709\u77E5\u8BC6\u5E93\uFF0C\u5148\u521B\u5EFA\u4E00\u4E2A\u3002","kb.selectHint":"\u9009\u62E9\u5DE6\u4FA7\u7684\u77E5\u8BC6\u5E93\u67E5\u770B\u6587\u6863\u4E0E\u68C0\u7D22\u6D4B\u8BD5\u3002","kb.documents":"\u6587\u6863","kb.addDoc":"\u6DFB\u52A0\u6587\u6863","kb.docTitle":"\u6587\u6863\u6807\u9898\uFF08\u53EF\u9009\uFF09","kb.docText":"\u6587\u6863\u5185\u5BB9\uFF08\u7EAF\u6587\u672C\uFF09","kb.docTitlePlaceholder":"\u4F8B\u5982\uFF1A\u4EA7\u54C1\u8BF4\u660E","kb.docTextPlaceholder":"\u7C98\u8D34\u8981\u5165\u5E93\u7684\u7EAF\u6587\u672C\u5185\u5BB9\u2026","kb.docAdd":"\u6DFB\u52A0\u6587\u6863","kb.docDelete":"\u5220\u9664","kb.docDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u6587\u6863\uFF1F","kb.kbDelete":"\u5220\u9664\u77E5\u8BC6\u5E93","kb.kbDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u77E5\u8BC6\u5E93\u53CA\u5176\u5168\u90E8\u6587\u6863\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","kb.chunks":"\u5757","kb.noDocs":"\u6682\u65E0\u6587\u6863","kb.testTitle":"\u68C0\u7D22\u6D4B\u8BD5","kb.query":"\u67E5\u8BE2","kb.queryPlaceholder":"\u8F93\u5165\u8981\u68C0\u7D22\u7684\u95EE\u9898\u6216\u5173\u952E\u8BCD\u2026","kb.topK":"Top K","kb.search":"\u68C0\u7D22","kb.searching":"\u68C0\u7D22\u4E2D\u2026","kb.noHits":"\u6CA1\u6709\u547D\u4E2D\u7ED3\u679C","kb.score":"\u5F97\u5206","kb.totalChunks":"\u603B\u5757\u6570","kb.loading":"\u52A0\u8F7D\u4E2D\u2026","kb.nameRequired":"\u8BF7\u8F93\u5165\u77E5\u8BC6\u5E93\u540D\u79F0","kb.textRequired":"\u8BF7\u8F93\u5165\u6587\u6863\u5185\u5BB9","kb.queryRequired":"\u8BF7\u8F93\u5165\u67E5\u8BE2\u5185\u5BB9","kb.pickFile":"\u8BFB\u53D6\u6587\u672C\u6587\u4EF6","kb.pickFileHint":"\u652F\u6301 .txt / .md / .json / .csv / .log\uFF08\u2264300,000 \u5B57\u7B26\uFF09","kb.fileEmpty":"\u6587\u4EF6\u5185\u5BB9\u4E3A\u7A7A","kb.fileTooLarge":"\u6587\u4EF6\u8D85\u8FC7 300,000 \u5B57\u7B26\u4E0A\u9650","kb.fileReadFailed":"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25","run.step":"\u8282\u70B9","run.output":"\u6700\u7EC8\u8F93\u51FA","run.live":"\u5B9E\u65F6\u8F93\u51FA","run.liveWaiting":"\u7B49\u5F85\u6A21\u578B\u8F93\u51FA\u2026","run.nodeRunning":"\u6267\u884C\u4E2D\u2026","run.nodeDone":"\u5B8C\u6210","run.defaultInput":"\u8BF7\u8F93\u5165\u8981\u5904\u7406\u7684\u5185\u5BB9","run.confirmReload":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u91CD\u65B0\u52A0\u8F7D\uFF1F","status.loading":"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u2026","status.saved":"\u5DF2\u4FDD\u5B58","status.running":"\u6B63\u5728\u8FD0\u884C\u2026","status.runningTo":"\u6B63\u5728\u8FD0\u884C\u5230\u8282\u70B9","status.runningSingle":"\u6B63\u5728\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.done":"\u8FD0\u884C\u5B8C\u6210","status.ranTo":"\u5DF2\u8FD0\u884C\u5230\u8282\u70B9","status.ranSingle":"\u5DF2\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.dirty":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","palette.section.basic":"\u57FA\u7840","palette.section.model":"\u6A21\u578B","palette.section.logic":"\u903B\u8F91\u4E0E\u6570\u636E","palette.template":"\u6A21\u677F","palette.templateDesc":"\u62FC\u88C5\u6587\u672C\u4E0E\u53D8\u91CF","palette.ifElse":"\u6761\u4EF6\u5206\u652F","palette.ifElseDesc":"\u6309\u6761\u4EF6\u8D70 true / false \u5206\u652F","palette.assigner":"\u53D8\u91CF\u8D4B\u503C","palette.assignerDesc":"\u5199\u5165\u5DE5\u4F5C\u6D41\u53D8\u91CF\u4F9B\u4E0B\u6E38\u5F15\u7528","inspector.nodeId":"\u8282\u70B9 ID","inspector.template":"\u6A21\u677F","inspector.templateHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.text#}}\u3001{{#vars.<name>#}}\u3002","inspector.varHint":"\u53D8\u91CF\u5199\u6CD5\uFF1A{{input}} \u4E3A\u4E0A\u6E38\u8F93\u51FA\uFF1B{{#nodes.<id>.text#}} \u5F15\u7528\u8282\u70B9\u8F93\u51FA\uFF1B{{#vars.<name>#}} \u5F15\u7528\u53D8\u91CF\u3002","inspector.ifElseHint":"\u6761\u4EF6\u6210\u7ACB\u8D70 true \u51FA\u53E3\uFF0C\u5426\u5219\u8D70 false \u51FA\u53E3\u3002","inspector.logic":"\u6761\u4EF6\u7EC4\u5408","inspector.logicAnd":"\u5168\u90E8\u6EE1\u8DB3\uFF08AND\uFF09","inspector.logicOr":"\u4EFB\u4E00\u6EE1\u8DB3\uFF08OR\uFF09","inspector.condition":"\u6761\u4EF6","inspector.conditionLeft":"\u5DE6\u503C","inspector.conditionOperator":"\u6BD4\u8F83","inspector.conditionRight":"\u53F3\u503C","inspector.addCondition":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.remove":"\u5220\u9664","inspector.assignments":"\u53D8\u91CF\u8D4B\u503C","inspector.assignmentName":"\u53D8\u91CF\u540D","inspector.assignmentValue":"\u503C","inspector.addAssignment":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.assignerHint":"\u6309\u987A\u5E8F\u8D4B\u503C\uFF0C\u4E0B\u6E38\u53EF\u7528 {{#vars.<name>#}} \u8BFB\u53D6\u3002","operator.equals":"\u7B49\u4E8E","operator.notEquals":"\u4E0D\u7B49\u4E8E","operator.contains":"\u5305\u542B","operator.notContains":"\u4E0D\u5305\u542B","operator.startsWith":"\u5F00\u5934\u662F","operator.endsWith":"\u7ED3\u5C3E\u662F","operator.isEmpty":"\u4E3A\u7A7A","operator.isNotEmpty":"\u4E0D\u4E3A\u7A7A","operator.gt":"\u5927\u4E8E\uFF08\u6570\u5B57\uFF09","operator.lt":"\u5C0F\u4E8E\uFF08\u6570\u5B57\uFF09","operator.gte":"\u5927\u4E8E\u7B49\u4E8E","operator.lte":"\u5C0F\u4E8E\u7B49\u4E8E","run.variables":"\u53D8\u91CF","run.branchTrue":"true \u5206\u652F","run.branchFalse":"false \u5206\u652F","palette.section.code":"\u4EE3\u7801\u4E0E\u7F51\u7EDC","palette.code":"\u4EE3\u7801","palette.codeDesc":"\u8FD0\u884C Python / JavaScript \u7247\u6BB5","palette.http":"HTTP","palette.httpDesc":"\u53D1\u8D77\u53D7\u63A7 HTTP \u8BF7\u6C42","palette.agentDesc":"\u8FD0\u884C\u771F\u5B9E DSH Agent\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09","palette.section.knowledge":"\u77E5\u8BC6\u5E93","palette.knowledge":"\u77E5\u8BC6\u68C0\u7D22","palette.knowledgeDesc":"\u4ECE\u672C\u5730\u77E5\u8BC6\u5E93\u68C0\u7D22\u76F8\u5173\u6587\u6863\u5757","inspector.language":"\u8BED\u8A00","inspector.code":"\u4EE3\u7801","inspector.codeHint":"\u5B9A\u4E49 main(inputs) \u5E76\u8FD4\u56DE JSON \u53EF\u5E8F\u5217\u5316\u5BF9\u8C61\uFF1Binputs \u542B input\uFF08\u4E0A\u6E38\u6587\u672C\uFF09\u3001vars\uFF08\u5DE5\u4F5C\u6D41\u53D8\u91CF\uFF09\u3001nodes\uFF08\u5DF2\u6267\u884C\u8282\u70B9\u8F93\u51FA\uFF09\u3002","inspector.method":"\u65B9\u6CD5","inspector.url":"URL","inspector.headers":"Request Headers","inspector.headerName":"Header \u540D","inspector.headerValue":"\u503C","inspector.addHeader":"+ \u6DFB\u52A0 Header","inspector.body":"\u8BF7\u6C42\u4F53","inspector.timeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.httpHint":"URL / Header / Body \u652F\u6301\u53D8\u91CF\uFF1B\u4E0D\u8DDF\u968F\u91CD\u5B9A\u5411\uFF1B\u7981\u6B62\u8BBF\u95EE\u672C\u673A\u4E0E\u5185\u7F51\u5730\u5740\u3002","inspector.modelDefaultOption":"DSH \u9ED8\u8BA4\u6A21\u578B\uFF08\u8DDF\u968F\u8BBE\u7F6E\uFF09","inspector.modelOverrideHint":"\u7559\u7A7A\u5219\u4F7F\u7528 DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u9009\u62E9\u8282\u70B9\u7EA7\u6A21\u578B\u8986\u76D6\uFF0C\u5E76\u8BBE\u7F6E\u6E29\u5EA6\u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","inspector.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","inspector.vars":"\u53EF\u7528\u53D8\u91CF","inspector.varInput":"\u4E0A\u6E38\u8F93\u51FA","inspector.varPrefix":"\u53D8\u91CF","inspector.copied":"\u5DF2\u590D\u5236\uFF1A","inspector.copyFailed":"\u590D\u5236\u5931\u8D25\uFF08\u526A\u8D34\u677F\u4E0D\u53EF\u7528\uFF09","inspector.copyVar":"\u70B9\u51FB\u590D\u5236\u5F15\u7528","inspector.agentTask":"\u4EFB\u52A1 / Prompt","inspector.agentTaskHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u4F1A\u4F5C\u4E3A\u7528\u6237\u6D88\u606F\u53D1\u9001\u7ED9 DSH Agent\u3002","inspector.agentPreset":"Agent Preset\uFF08\u53EF\u9009\uFF09","inspector.agentPresetHint":"\u7559\u7A7A\u4F7F\u7528\u90E8\u7F72\u9ED8\u8BA4\uFF08standard\uFF09\uFF1B\u4F8B\u5982 standard / minimal / ptc / cordis\uFF08\u4EE5\u672C\u673A preset \u4E3A\u51C6\uFF09\u3002","inspector.agentCwd":"\u5DE5\u4F5C\u76EE\u5F55\uFF08\u53EF\u9009\uFF09","inspector.agentCwdHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u5DE5\u4F5C\u76EE\u5F55\uFF1BAgent \u7684\u5DE5\u5177\u5C06\u5728\u6B64\u76EE\u5F55\u6267\u884C\u3002","inspector.agentTimeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.agentMaxSteps":"\u6700\u5927\u6B65\u6570\uFF08\u53EF\u9009\uFF0C\u8F6F\u4E0A\u9650\uFF09","inspector.agentModelNote":"Agent \u8282\u70B9\u652F\u6301\u8282\u70B9\u7EA7\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6\u8986\u76D6\uFF1B\u672A\u8BBE\u7F6E\u65F6\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\u3002","inspector.agentHint":"\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\u7B49\u5F85\uFF0C\u5728\u8D85\u65F6\u524D\u5230\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u3002","inspector.knowledgeBase":"\u77E5\u8BC6\u5E93","inspector.knowledgeNone":"\u672A\u9009\u62E9\u77E5\u8BC6\u5E93","inspector.knowledgeBaseHint":"\u9009\u62E9\u672C\u5730\u77E5\u8BC6\u5E93\uFF1B\u9700\u5148\u5728\u300C\u77E5\u8BC6\u5E93\u300D\u9762\u677F\u521B\u5EFA\u5E76\u6DFB\u52A0\u6587\u6863\u3002","inspector.knowledgeManage":"\u7BA1\u7406\u77E5\u8BC6\u5E93","inspector.knowledgeQuery":"\u67E5\u8BE2\u6A21\u677F","inspector.knowledgeQueryHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.knowledgeTopK":"Top K\uFF081\u201310\uFF09","inspector.knowledgeThreshold":"\u5F97\u5206\u9608\u503C\uFF08\u53EF\u9009\uFF09","inspector.knowledgeHint":"\u6309 [n] \u6807\u9898 (chunk, score) \u4E0E\u6B63\u6587\u683C\u5F0F\u5316\u68C0\u7D22\u7ED3\u679C\u4F5C\u4E3A\u8F93\u51FA\u6587\u672C\uFF1B\u65E0\u547D\u4E2D\u65F6\u8F93\u51FA\u4E3A\u7A7A\u3002\u4E5F\u53EF\u5728\u4E0B\u6E38\u5F15\u7528 sources / count \u5B57\u6BB5\u3002"},yx={panel:"Dify Studio",brand:"Dify Studio",brandSub:"Workflow","toolbar.save":"Save","toolbar.run":"Run","toolbar.stop":"Stop","toolbar.monitor":"Monitor","toolbar.knowledge":"Knowledge","toolbar.reload":"Reload","toolbar.untitled":"New workflow","toolbar.dirty":"Unsaved","toolbar.saved":"Saved","toolbar.default":"Default template","toolbar.apps":"Workflows","toolbar.new":"New","toolbar.delete":"Delete","toolbar.undo":"Undo","toolbar.redo":"Redo","toolbar.deleteConfirm":"Delete the current workflow? This cannot be undone.","toolbar.switchConfirm":"There are unsaved changes. Switch workflows anyway?","toolbar.import":"Import DSL","toolbar.export":"Export DSL","toolbar.importConfirm":"Importing a Dify DSL replaces the current canvas. Unsaved changes will be lost. Continue?","toolbar.imported":"Dify DSL imported (not saved yet)","toolbar.exported":"Dify DSL exported","toolbar.loading":"Loading\u2026","palette.title":"Nodes","palette.start":"Start","palette.llm":"LLM","palette.agent":"Agent","palette.end":"End","palette.answer":"Answer","palette.startDesc":"Workflow entry and user input","palette.llmDesc":"Call a DSH model","palette.endDesc":"Emit the final result","palette.answerDesc":"Terminal answer output (Chatflow style)","palette.hint":"Drag nodes onto the canvas and connect handles. Select a node to edit it on the right.","inspector.title":"Node properties","inspector.empty":"Select a node to edit its properties. Backspace / Delete removes the selected node or edge.","inspector.titleField":"Node name","inspector.input":"User input","inspector.systemPrompt":"System prompt (optional)","inspector.prompt":"Prompt template","inspector.promptHint":"Use {{input}} for the upstream text.","inspector.model":"Model","inspector.modelDefault":"DSH default model","inspector.modelNone":"No model available","inspector.endHint":"The End node emits the upstream output as the final result.","inspector.answer":"Answer","inspector.answerHint":"Supports variables (for example {{input}}, {{#nodes.<id>.text#}}); Answer is a terminal node with no outgoing edge. Multiple answer branches are allowed.","inspector.delete":"Delete node","inspector.runTo":"Run to this node","inspector.runToHint":"Execute from Start along the active path up to this node; later nodes are skipped and no run-history entry is written.","inspector.runSingle":"Run node only","inspector.runSingleHint":"Execute only this node (no upstream/downstream); provide input manually and no run-history entry is written.","run.title":"Run result","run.hint":"Click Run to execute the workflow.","run.empty":"(empty model response)","run.clear":"Clear","run.history":"History","run.historyTitle":"Run history","run.historyView":"History","run.historySuccess":"success","run.historyFailed":"failed","run.historyEmpty":"No runs recorded yet","run.historyStream":"stream","run.clearHistory":"Clear history","run.clearHistoryConfirm":"Clear all run history for this workflow? This cannot be undone.","run.backToResult":"Back to result","run.previewOutput":"Stopped at node","run.previewHint":"Executed only up to this node (later nodes skipped; no run-history entry)","run.singleOutput":"Node only","run.singleHint":"Executed only this node (no upstream/downstream; no run-history entry)","single.title":"Run node only","single.desc":"Only the selected node runs; upstream and downstream nodes are skipped.","single.input":"Input (passed as this node's input)","single.note":"Upstream outputs and variables are empty; templates referencing them may fail.","single.run":"Run","single.cancel":"Cancel","run.stop":"Stop run","run.cancelled":"Run cancelled","monitor.title":"Run monitoring","monitor.subtitle":"Based on retained run history","monitor.retention":"Most recent 20 runs per workflow","monitor.refresh":"Refresh","monitor.close":"Close","monitor.loading":"Loading monitoring data\u2026","monitor.error":"Failed to load monitoring data","monitor.empty":"No run data yet","monitor.totalRuns":"Total runs","monitor.successRate":"Success rate","monitor.avgDuration":"Avg duration","monitor.totalTokens":"Total tokens","monitor.success":"success","monitor.failed":"failed","monitor.cancelled":"cancelled","monitor.appsWithRuns":"workflows with runs","monitor.totalDuration":"total time","monitor.inputTokens":"in","monitor.outputTokens":"out","monitor.byWorkflow":"By workflow","monitor.recentRuns":"Recent runs","monitor.appColumn":"Workflow","monitor.runs":"Runs","monitor.rate":"Success","monitor.avg":"Avg","monitor.tokens":"Tokens","monitor.lastRun":"Last run","kb.title":"Knowledge base","kb.subtitle":"Local documents \xB7 chunking \xB7 BM25 lexical retrieval (v1)","kb.refresh":"Refresh","kb.close":"Close","kb.name":"Name","kb.description":"Description (optional)","kb.create":"Create knowledge base","kb.empty":"No knowledge bases yet. Create one first.","kb.selectHint":"Select a knowledge base on the left to manage documents and test retrieval.","kb.documents":"Documents","kb.addDoc":"Add document","kb.docTitle":"Document title (optional)","kb.docText":"Document text (plain text)","kb.docTitlePlaceholder":"e.g. Product notes","kb.docTextPlaceholder":"Paste plain text to ingest\u2026","kb.docAdd":"Add document","kb.docDelete":"Delete","kb.docDeleteConfirm":"Delete this document?","kb.kbDelete":"Delete knowledge base","kb.kbDeleteConfirm":"Delete this knowledge base and all its documents? This cannot be undone.","kb.chunks":"chunks","kb.noDocs":"No documents yet","kb.testTitle":"Retrieval test","kb.query":"Query","kb.queryPlaceholder":"Enter a question or keywords\u2026","kb.topK":"Top K","kb.search":"Search","kb.searching":"Searching\u2026","kb.noHits":"No hits","kb.score":"score","kb.totalChunks":"total chunks","kb.loading":"Loading\u2026","kb.nameRequired":"Enter a knowledge base name.","kb.textRequired":"Enter document text.","kb.queryRequired":"Enter a query.","kb.pickFile":"Read text file","kb.pickFileHint":"Supports .txt / .md / .json / .csv / .log (up to 300,000 chars)","kb.fileEmpty":"The file is empty.","kb.fileTooLarge":"The file exceeds the 300,000 character limit.","kb.fileReadFailed":"Failed to read the file.","run.step":"Node","run.output":"Final output","run.live":"Streaming","run.liveWaiting":"Waiting for model output\u2026","run.nodeRunning":"running\u2026","run.nodeDone":"done","run.defaultInput":"Enter the text to process","run.confirmReload":"There are unsaved changes. Reload anyway?","status.loading":"Loading workflow\u2026","status.saved":"Saved","status.running":"Running\u2026","status.runningTo":"Running to","status.runningSingle":"Running node only","status.done":"Run finished","status.ranTo":"Stopped at","status.ranSingle":"Ran node only","status.dirty":"Unsaved changes","palette.section.basic":"Basic","palette.section.model":"Model","palette.section.logic":"Logic & data","palette.template":"Template","palette.templateDesc":"Compose text and variables","palette.ifElse":"If / else","palette.ifElseDesc":"Route to true / false branches","palette.assigner":"Variable assigner","palette.assignerDesc":"Write workflow variables for downstream nodes","inspector.nodeId":"Node ID","inspector.template":"Template","inspector.templateHint":"Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}}.","inspector.varHint":"Variables: {{input}} is the upstream text; {{#nodes.<id>.text#}} reads a node output; {{#vars.<name>#}} reads a variable.","inspector.ifElseHint":"When the condition passes, the true outlet is used; otherwise the false outlet.","inspector.logic":"Combine conditions","inspector.logicAnd":"All must match (AND)","inspector.logicOr":"Any may match (OR)","inspector.condition":"Condition","inspector.conditionLeft":"Left value","inspector.conditionOperator":"Operator","inspector.conditionRight":"Right value","inspector.addCondition":"+ Add condition","inspector.remove":"Remove","inspector.assignments":"Variable assignments","inspector.assignmentName":"Variable name","inspector.assignmentValue":"Value","inspector.addAssignment":"+ Add variable","inspector.assignerHint":"Assignments run in order; downstream nodes read them with {{#vars.<name>#}}.","operator.equals":"equals","operator.notEquals":"does not equal","operator.contains":"contains","operator.notContains":"does not contain","operator.startsWith":"starts with","operator.endsWith":"ends with","operator.isEmpty":"is empty","operator.isNotEmpty":"is not empty","operator.gt":"greater than (number)","operator.lt":"less than (number)","operator.gte":"greater than or equal","operator.lte":"less than or equal","run.variables":"Variables","run.branchTrue":"true branch","run.branchFalse":"false branch","palette.section.code":"Code & network","palette.code":"Code","palette.codeDesc":"Run a Python / JavaScript snippet","palette.http":"HTTP","palette.httpDesc":"Make a guarded HTTP request","palette.agentDesc":"Run a real DSH agent with a tool loop","palette.section.knowledge":"Knowledge","palette.knowledge":"Knowledge retrieval","palette.knowledgeDesc":"Retrieve relevant chunks from a local knowledge base","inspector.language":"Language","inspector.code":"Code","inspector.codeHint":"Define main(inputs) returning a JSON-serializable value; inputs contains input, vars and nodes.","inspector.method":"Method","inspector.url":"URL","inspector.headers":"Request headers","inspector.headerName":"Header name","inspector.headerValue":"Value","inspector.addHeader":"+ Add header","inspector.body":"Request body","inspector.timeout":"Timeout (ms)","inspector.httpHint":"Variables work in URL, headers and body; redirects are not followed; private and loopback addresses are blocked.","inspector.modelDefaultOption":"DSH default model (follow settings)","inspector.modelOverrideHint":"Leave empty to use the current DSH default. You can override provider/model per node and set temperature and reasoning effort.","inspector.temperature":"Temperature (optional, 0\u20132)","inspector.reasoningEffort":"Reasoning effort (optional)","inspector.vars":"Available variables","inspector.varInput":"upstream output","inspector.varPrefix":"variable","inspector.copied":"Copied: ","inspector.copyFailed":"Copy failed (clipboard unavailable)","inspector.copyVar":"Click to copy reference","inspector.agentTask":"Task / prompt","inspector.agentTaskHint":"Supports variables; sent as the user message to the DSH agent.","inspector.agentPreset":"Agent preset (optional)","inspector.agentPresetHint":"Empty uses the deployment default (standard); for example standard / minimal / ptc / cordis, as installed here.","inspector.agentCwd":"Working directory (optional)","inspector.agentCwdHint":"Empty uses the DSH default working directory; the agent runs tools there.","inspector.agentTimeout":"Timeout (ms)","inspector.agentMaxSteps":"Max steps (optional, soft cap)","inspector.agentModelNote":"Agent nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.","inspector.agentHint":"Creates a real DSH agent session with a tool loop. Tool calls that need approval stay paused until approved in that session or the timeout expires.","inspector.knowledgeBase":"Knowledge base","inspector.knowledgeNone":"No knowledge base selected","inspector.knowledgeBaseHint":"Select a local knowledge base; create one and add documents in the Knowledge panel first.","inspector.knowledgeManage":"Manage knowledge bases","inspector.knowledgeQuery":"Query template","inspector.knowledgeQueryHint":"Supports variables; defaults to {{input}}.","inspector.knowledgeTopK":"Top K (1\u201310)","inspector.knowledgeThreshold":"Score threshold (optional)","inspector.knowledgeHint":'Formats retrieved chunks as "[n] title (chunk, score)" plus text for the output; empty when nothing matches. Downstream nodes can also reference the sources and count fields.'},Pe=class extends Error{constructor(n,o){super(n);zs(this,"code");this.name="StudioApiError",this.code=o}};function up(e){let t=`/dify-studio/${e}`;if(typeof document>"u")return t;try{let n=new URL(document.baseURI);return n.protocol!=="http:"&&n.protocol!=="https:"?t:(n.pathname.endsWith("/")||(n.pathname+="/"),n.search="",n.hash="",new URL(`dify-studio/${e}`,n).pathname)}catch{return t}}async function De(e,t={},n=12e4){let o=new AbortController,r=setTimeout(()=>o.abort(),n);try{let i;try{i=await fetch(up(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:t}),signal:o.signal,credentials:"same-origin"})}catch(l){throw o.signal.aborted?new Pe("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Pe(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${l instanceof Error?l.message:String(l)}`,"CONNECTION")}let s;try{s=await i.json()}catch{throw new Pe(`HTTP ${i.status}`,"PARSE")}let a=s!==null&&typeof s=="object"?s:{};if(!i.ok||a.ok===!1){let l=a.error!==null&&typeof a.error=="object"?a.error:{},c=typeof l.message=="string"?l.message:`HTTP ${i.status}`,u=typeof l.code=="string"?l.code:void 0;throw new Pe(c,u)}if(!("value"in a))throw new Pe("\u54CD\u5E94\u7F3A\u5C11 value","PARSE");return a.value}finally{clearTimeout(r)}}async function bx(e,t,n,o=6e5,r){let i=new AbortController,s=setTimeout(()=>i.abort(),o),a=()=>i.abort();r&&(r.aborted?i.abort():r.addEventListener("abort",a,{once:!0}));try{let l;try{l=await fetch(up(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:t}),signal:i.signal,credentials:"same-origin"})}catch(b){throw r?.aborted?new Pe("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new Pe("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Pe(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${b instanceof Error?b.message:String(b)}`,"CONNECTION")}if(!l.ok){let b=`HTTP ${l.status}`,g;try{let w=await l.json();typeof w.error?.message=="string"&&(b=w.error.message),typeof w.error?.code=="string"&&(g=w.error.code)}catch{}throw new Pe(b,g)}if(!(l.headers.get("content-type")??"").includes("ndjson")){let b="\u8FD0\u884C\u63A5\u53E3\u672A\u8FD4\u56DE\u4E8B\u4EF6\u6D41",g;try{let w=await l.json();typeof w.error?.message=="string"&&(b=w.error.message),typeof w.error?.code=="string"&&(g=w.error.code)}catch{}throw new Pe(b,g??"PARSE")}if(!l.body)throw new Pe("\u54CD\u5E94\u6CA1\u6709\u53EF\u8BFB\u6D41","PARSE");let u=l.body.getReader(),f=new TextDecoder,d="",m=b=>{let g=b.trim();if(g==="")return;let w;try{w=JSON.parse(g)}catch{throw new Pe("\u4E8B\u4EF6\u6D41\u5305\u542B\u975E\u6CD5 JSON","PARSE")}if(w!==null&&typeof w=="object"&&w.type==="run-error"){let x=w.error;throw new Pe(typeof x?.message=="string"?x.message:"\u8FD0\u884C\u5931\u8D25",typeof x?.code=="string"?x.code:"RUN_ERROR")}n(w)};for(;;){let{value:b,done:g}=await u.read();if(g)break;d+=f.decode(b,{stream:!0});let w=d.indexOf(`
`);for(;w>=0;){let x=d.slice(0,w);d=d.slice(w+1),m(x),w=d.indexOf(`
`)}}d+=f.decode(),d.trim()!==""&&m(d)}catch(l){throw r?.aborted?new Pe("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new Pe("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):l}finally{clearTimeout(s),r?.removeEventListener("abort",a)}}function bs(e){try{let t=new Date(e);return Number.isNaN(t.getTime())?e:t.toDateString()===new Date().toDateString()?t.toLocaleTimeString():t.toLocaleString()}catch{return e}}function ws(e){return!Number.isFinite(e)||e<0?"\u2014":e<1e3?`${Math.round(e)} ms`:`${(e/1e3).toFixed(e<1e4?2:1)} s`}function lp(e){return e===null||!Number.isFinite(e)?"\u2014":`${(e*100).toFixed(1)}%`}function xs(e){return new Intl.NumberFormat().format(Number.isFinite(e)?e:0)}function cp(e){let n=(e.status==="success"?e.result?.output||e.input||"":e.error?.message??"").replace(/\s+/g," ").trim();return n.length>140?`${n.slice(0,140)}\u2026`:n}var wx={start:"var(--dsw-alias-state-success-primary, #3aa675)",end:"var(--dsw-alias-state-idle-primary, #8b93a7)",answer:"var(--dsw-alias-state-success-primary, #3aa675)",llm:"var(--dsw-alias-button-info-fill, #4d7cff)","template-transform":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","if-else":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-assigner":"var(--dsw-alias-state-success-primary, #3aa675)",code:"var(--dsw-alias-button-info-fill, #4d7cff)",http:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)",agent:"var(--dsw-alias-button-info-fill, #4d7cff)","knowledge-retrieval":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)"},xx={start:"START",end:"END",answer:"ANSWER",llm:"LLM","template-transform":"TPL","if-else":"IF","variable-assigner":"VAR",code:"CODE",http:"HTTP",agent:"AGENT","knowledge-retrieval":"KB"};function vx(e,t,n){let o=`node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,r;return e==="start"?r={kind:e,title:n.start,input:n.input}:e==="llm"?r={kind:e,title:n.llm,systemPrompt:"",prompt:"{{input}}"}:e==="template-transform"?r={kind:e,title:n.template,template:"{{input}}"}:e==="if-else"?r={kind:e,title:n.ifElse,logic:"and",conditions:[{left:"{{input}}",operator:"contains",right:""}]}:e==="variable-assigner"?r={kind:e,title:n.assigner,assignments:[{name:"var1",value:"{{input}}"}]}:e==="code"?r={kind:e,title:n.code,language:"python",code:`def main(inputs):
    return {"text": inputs.get("input", "")}
`}:e==="http"?r={kind:e,title:n.http,method:"GET",url:"https://example.com",headers:[],body:"",timeoutMs:3e4}:e==="agent"?r={kind:e,title:n.agent,prompt:"{{input}}",systemPrompt:"",presetId:"",cwd:"",timeoutMs:18e4}:e==="answer"?r={kind:e,title:n.answer,answer:"{{input}}"}:e==="knowledge-retrieval"?r={kind:e,title:n.knowledge,knowledgeBaseId:"",query:"{{input}}",topK:3,scoreThreshold:0}:r={kind:e,title:n.end},{id:o,type:e,position:t,data:r}}function kx(e){if(e.kind==="start")return e.input?.trim()||"\u2014";if(e.kind==="end")return"\u2014";if(e.kind==="answer")return e.answer?.trim()||"{{input}}";if(e.kind==="template-transform")return e.template?.trim()||"{{input}}";if(e.kind==="if-else"){let o=e.conditions??[],r=o[0],i=r?`${r.left} ${r.operator} ${r.right}`.trim():"";return`IF / ELSE \xB7 ${e.logic==="or"?"OR":"AND"}${o.length>1?` \xD7 ${o.length}`:""}${i?`
${i}`:""}`}if(e.kind==="variable-assigner"){let o=e.assignments??[];return o.length>0?o.map(r=>`${r.name} = ${r.value}`).join(`
`):"\u2014"}if(e.kind==="code"){let o=e.language==="javascript"?"JavaScript":"Python",r=(e.code??"").split(`
`).find(i=>i.trim()!=="")??"";return r?`${o} \xB7 ${r.trim()}`:o}if(e.kind==="http")return`${e.method??"GET"} ${e.url??""}`.trim();if(e.kind==="agent")return`Agent \xB7 ${e.presetId||"standard"}
${e.prompt?.trim()||"{{input}}"}`;if(e.kind==="knowledge-retrieval")return`\u77E5\u8BC6\u68C0\u7D22${e.knowledgeBaseId?"":"\uFF08\u672A\u9009\u62E9\u77E5\u8BC6\u5E93\uFF09"}
${e.query?.trim()||"{{input}}"}
Top K ${e.topK??3}`;let t=e.provider&&e.model?`${e.provider} / ${e.model}`:"",n=e.prompt?.trim()||"{{input}}";return t?`${t}
${n}`:n}function vs(e){if(e==="true")return{stroke:"var(--dsw-alias-state-success-primary, #3aa675)"};if(e==="false")return{stroke:"var(--dsw-alias-state-error-primary, #e5604d)"}}function ks(e,t,n){return{name:e,nodes:t.map(o=>({id:String(o.id),type:o.data.kind,position:{x:o.position?.x??0,y:o.position?.y??0},data:JSON.parse(JSON.stringify(o.data??{}))})),edges:n.map(o=>({id:String(o.id),source:String(o.source),target:String(o.target),sourceHandle:typeof o.sourceHandle=="string"?o.sourceHandle:null,targetHandle:typeof o.targetHandle=="string"?o.targetHandle:null}))}}function wo(e){return JSON.stringify(e)}function lt({id:e,data:t,selected:n}){let o=t,i=(0,R.useContext)(dp)[e],s=wx[o.kind]??"var(--dsw-alias-state-idle-primary, #8b93a7)",a=xx[o.kind]??"NODE",l=kx(o);return(0,p.jsxs)("div",{className:`dify-node dify-node-${o.kind}${n?" is-selected":""}${i?` is-${i}`:""}`,style:{"--node-accent":s},children:[o.kind!=="start"&&(0,p.jsx)(Xt,{type:"target",position:ee.Left,id:"in",className:"dify-handle"}),(0,p.jsxs)("div",{className:"dify-node-head",children:[(0,p.jsx)("span",{className:"dify-node-badge",children:a}),(0,p.jsx)("span",{className:"dify-node-title",children:o.title}),i&&(0,p.jsx)("span",{className:`dify-node-runmark is-${i}`,"aria-hidden":"true",children:i==="done"?"\u2713":i==="error"?"!":""})]}),(0,p.jsx)("div",{className:"dify-node-body",children:l}),o.kind==="if-else"&&(0,p.jsxs)("div",{className:"dify-branch-labels","aria-hidden":"true",children:[(0,p.jsx)("span",{className:"dify-branch-label is-true",children:"true"}),(0,p.jsx)("span",{className:"dify-branch-label is-false",children:"false"})]}),o.kind==="if-else"?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(Xt,{type:"source",position:ee.Right,id:"true",className:"dify-handle dify-handle-true"}),(0,p.jsx)(Xt,{type:"source",position:ee.Right,id:"false",className:"dify-handle dify-handle-false"})]}):o.kind!=="end"&&o.kind!=="answer"?(0,p.jsx)(Xt,{type:"source",position:ee.Right,id:"out",className:"dify-handle"}):null]})}var fp={start:lt,llm:lt,end:lt,answer:lt,"template-transform":lt,"if-else":lt,"variable-assigner":lt,code:lt,http:lt,agent:lt,"knowledge-retrieval":lt};function Sx(e){let[t,n]=(0,R.useState)(0);return(0,R.useEffect)(()=>{if(!(!e||typeof e.subscribe!="function"))return e.subscribe(()=>n(o=>o+1))},[e]),t}function pp({locale:e}){let t=Sx(e),n=(0,R.useCallback)(h=>{try{let C=e.bind(Nr)(h);if(typeof C=="string")return C}catch{}return h in $l?$l[h]:h},[e,t]),[o,r]=(0,R.useState)(""),[i,s]=(0,R.useState)([]),[a,l]=(0,R.useState)("default"),[c,u,f]=Uf([]),[d,m,b]=Xf([]),[g,w]=(0,R.useState)(null),[x,S]=(0,R.useState)(!1),[y,v]=(0,R.useState)(null),[_,N]=(0,R.useState)(!1),[A,E]=(0,R.useState)(null),[T,Y]=(0,R.useState)(null),[H,V]=(0,R.useState)([]),[K,k]=(0,R.useState)(null),[I,M]=(0,R.useState)(null),[D,L]=(0,R.useState)(null),[P,F]=(0,R.useState)(null),[q,j]=(0,R.useState)([]),[te,G]=(0,R.useState)(!1),[re,ae]=(0,R.useState)(!1),[oe,B]=(0,R.useState)(null),[Z,ie]=(0,R.useState)(null),[se,Q]=(0,R.useState)({}),[ne,le]=(0,R.useState)(!1),[de,me]=(0,R.useState)(""),[Me,Xe]=(0,R.useState)(!1),[ye,tt]=(0,R.useState)(null),[nt,Gt]=(0,R.useState)(!1),[kt,St]=(0,R.useState)(null),[Ve,Ge]=(0,R.useState)(!1),[qe,Ht]=(0,R.useState)([]),[$n,Ln]=(0,R.useState)(null),[xe,Rn]=(0,R.useState)(null),[_r,Er]=(0,R.useState)(!1),[Ss,xo]=(0,R.useState)(!1),[Te,ot]=(0,R.useState)(null),[Cr,ve]=(0,R.useState)(null),[vo,Mr]=(0,R.useState)(""),[ko,Ar]=(0,R.useState)(""),[So,No]=(0,R.useState)(""),[_o,Eo]=(0,R.useState)(""),[Co,Ns]=(0,R.useState)(""),[Mo,_s]=(0,R.useState)(3),[Nt,mn]=(0,R.useState)(null),[Ir,Tr]=(0,R.useState)([]),Dr=(0,R.useRef)(null),Or=(0,R.useRef)(null),[Ao,Se]=(0,R.useState)(""),{fitView:Io,screenToFlowPosition:To}=Sr(),Do=(0,R.useRef)(null),gn=(0,R.useRef)(null),_t=(0,R.useRef)({past:[],future:[],current:null}),Ke=(0,R.useRef)(null),[,yn]=(0,R.useState)(0),Ye=(0,R.useCallback)(h=>{let C=h.app?.name||"\u65B0\u5DE5\u4F5C\u6D41";r(C);let z=(h.workflow?.graph?.nodes??[]).map(U=>({id:U.id,type:U.type,position:U.position,data:{...U.data}})),X=(h.workflow?.graph?.edges??[]).map(U=>({id:U.id,source:U.source,target:U.target,sourceHandle:U.sourceHandle??"out",targetHandle:U.targetHandle??"in",...vs(U.sourceHandle)?{style:vs(U.sourceHandle)}:{}}));u(z),m(X),Ke.current!==null&&(window.clearTimeout(Ke.current),Ke.current=null),_t.current={past:[],future:[],current:ks(C,z,X)},yn(U=>U+1),w(null),L(null),F(null),G(!1),B(null),ie(null),Q({}),M(null),window.setTimeout(()=>{try{Io({padding:.25,duration:200})}catch{}},80)},[Io,m,u]);(0,R.useEffect)(()=>{let h=!0;return v("load"),Se(n("status.loading")),De("bootstrap",{},6e4).then(C=>{if(!h)return;Ye(C.workflow);let z=C.apps??[{id:C.activeId??C.appId??"default",name:C.workflow.app?.name||"\u65B0\u5DE5\u4F5C\u6D41",createdAt:null,updatedAt:C.savedAt}];s(z),l(C.activeId??C.appId??z[0]?.id??"default"),E(C.savedAt),Y(C.model),V(C.models??[]),k(C.warning??null),N(!1),S(!0),Se("")}).catch(C=>{h&&(Ye(sp()),s([{id:"default",name:n("toolbar.untitled"),createdAt:null,updatedAt:null}]),l("default"),V([]),S(!0),M(C instanceof Error?C.message:String(C)),Se(""))}).finally(()=>{h&&v(null)}),()=>{h=!1}},[]);let Ae=(0,R.useCallback)(()=>N(!0),[]),Pr=(0,R.useCallback)(h=>{f(h),h.some(C=>C?.type==="position"||C?.type==="add"||C?.type==="remove"||C?.type==="replace")&&Ae()},[Ae,f]),Es=(0,R.useCallback)(h=>{b(h),h.some(C=>C?.type==="add"||C?.type==="remove"||C?.type==="replace")&&Ae()},[Ae,b]),Cs=(0,R.useCallback)(h=>{let C=vs(h.sourceHandle);m(z=>Tl({...h,id:`edge_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,sourceHandle:h.sourceHandle??"out",targetHandle:h.targetHandle??"in",...C?{style:C}:{}},z)),Ae()},[Ae,m]),Ms=(0,R.useCallback)(h=>{h.preventDefault();let C=h.dataTransfer.getData(ap);if(!op.includes(C))return;let z=To({x:h.clientX,y:h.clientY}),X=vx(C,{x:z.x-100,y:z.y-36},{start:n("palette.start"),llm:n("palette.llm"),end:n("palette.end"),answer:n("palette.answer"),template:n("palette.template"),ifElse:n("palette.ifElse"),assigner:n("palette.assigner"),code:n("palette.code"),http:n("palette.http"),agent:n("palette.agent"),knowledge:n("palette.knowledge"),input:n("run.defaultInput")});u(U=>[...U,X]),w(X.id),Ae()},[Ae,To,u,n]),As=(0,R.useCallback)(h=>{h.preventDefault(),h.dataTransfer.dropEffect="move"},[]),Re=(0,R.useMemo)(()=>g===null?null:c.find(h=>h.id===g)??null,[c,g]),W=Re?Re.data:null,Is=(0,R.useCallback)(async h=>{try{await navigator.clipboard.writeText(h),Se(`${n("inspector.copied")}${h}`)}catch{M(n("inspector.copyFailed"))}},[n]),Oo=(0,R.useMemo)(()=>{if(!W)return[];if(!["llm","template-transform","if-else","variable-assigner","http","agent","answer","knowledge-retrieval"].includes(W.kind))return[];let C=[{ref:"{{input}}",label:n("inspector.varInput")}];for(let z of c){if(z.id===g)continue;let X=z.data;if(X.kind==="end"||X.kind==="answer")continue;let U=X.title||String(z.id);if(C.push({ref:`{{#nodes.${z.id}.text#}}`,label:`${U} \xB7 text`}),X.kind==="start"&&C.push({ref:`{{#nodes.${z.id}.input#}}`,label:`${U} \xB7 input`}),X.kind==="if-else"&&C.push({ref:`{{#nodes.${z.id}.result#}}`,label:`${U} \xB7 result`}),X.kind==="http"&&C.push({ref:`{{#nodes.${z.id}.status#}}`,label:`${U} \xB7 status`}),X.kind==="knowledge-retrieval"&&(C.push({ref:`{{#nodes.${z.id}.count#}}`,label:`${U} \xB7 count`}),C.push({ref:`{{#nodes.${z.id}.sources#}}`,label:`${U} \xB7 sources`})),X.kind==="variable-assigner")for(let ue of X.assignments??[])C.push({ref:`{{#vars.${ue.name}#}}`,label:`${n("inspector.varPrefix")} ${ue.name}`})}return C},[c,W,g,n]),Po=P?[...P.nodes].reverse().find(h=>h.status==="running")??null:null,$r=P?P.nodes.map(h=>P.tokens[h.nodeId]??"").join(""):"",Lr=()=>{if(!W)return null;let h=W.provider&&W.model?`${W.provider}\0${W.model}`:"",C=new Map;for(let X of H){let U=C.get(X.provider)??[];U.push(X),C.set(X.provider,U)}let z=H.some(X=>X.provider===W.provider&&X.model===W.model);return(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.model")}),(0,p.jsxs)("select",{value:h,onChange:X=>{let U=X.target.value;if(U===""){we({provider:void 0,model:void 0});return}let[ue,...Ze]=U.split("\0");we({provider:ue,model:Ze.join("\0")})},children:[(0,p.jsx)("option",{value:"",children:n("inspector.modelDefaultOption")}),W.provider&&W.model&&!z&&(0,p.jsxs)("option",{value:h,children:[W.provider," / ",W.model]}),Array.from(C.entries()).map(([X,U])=>(0,p.jsx)("optgroup",{label:X,children:U.map(ue=>(0,p.jsx)("option",{value:`${ue.provider}\0${ue.model}`,children:ue.name&&ue.name!==ue.model?`${ue.name} (${ue.model})`:ue.model},`${ue.provider}\0${ue.model}`))},X))]}),(0,p.jsx)("small",{children:n("inspector.modelOverrideHint")})]})},we=(0,R.useCallback)(h=>{g!==null&&(u(C=>C.map(z=>z.id===g?{...z,data:{...z.data,...h}}:z)),Ae())},[Ae,g,u]),bn=(0,R.useCallback)(h=>{g!==null&&(u(C=>C.map(z=>{if(z.id!==g)return z;let X=z.data;return{...z,data:{...z.data,conditions:h([...X.conditions??[]])}}})),Ae())},[Ae,g,u]),Hn=(0,R.useCallback)(h=>{g!==null&&(u(C=>C.map(z=>{if(z.id!==g)return z;let X=z.data;return{...z,data:{...z.data,assignments:h([...X.assignments??[]])}}})),Ae())},[Ae,g,u]),zn=(0,R.useCallback)(h=>{g!==null&&(u(C=>C.map(z=>{if(z.id!==g)return z;let X=z.data;return{...z,data:{...z.data,headers:h([...X.headers??[]])}}})),Ae())},[Ae,g,u]),Ts=(0,R.useCallback)(()=>{g!==null&&(u(h=>h.filter(C=>C.id!==g)),m(h=>h.filter(C=>C.source!==g&&C.target!==g)),w(null),Ae())},[Ae,g,m,u]),Zt=(0,R.useCallback)(()=>({version:"0.2.0",kind:"app",app:{mode:"workflow",name:o.trim()||"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:c.map(h=>({id:String(h.id),type:h.data.kind,position:{x:h.position?.x??0,y:h.position?.y??0},data:{...h.data}})),edges:d.map(h=>({id:String(h.id),source:String(h.source),target:String(h.target),sourceHandle:typeof h.sourceHandle=="string"?h.sourceHandle:null,targetHandle:typeof h.targetHandle=="string"?h.targetHandle:null}))}}}),[d,o,c]),fe=(0,R.useCallback)(h=>h instanceof Pe?h.code?`${h.message}\uFF08${h.code}\uFF09`:h.message:h instanceof Error?h.message:String(h),[]),Ds=(0,R.useCallback)(async()=>{if(y===null){v("save"),M(null);try{let h=await De("save",{workflow:Zt(),id:a},6e4);E(h.savedAt),s(h.apps),l(h.id),N(!1),Se(n("status.saved"))}catch(h){M(fe(h))}finally{v(null)}}},[y,a,fe,n,Zt]),Rr=(0,R.useCallback)(async()=>{if(y===null&&!(_&&!window.confirm(n("run.confirmReload")))){v("load"),M(null),Se(n("status.loading"));try{let h=await De("bootstrap",{},6e4);Ye(h.workflow),h.apps&&s(h.apps),(h.activeId??h.appId)&&l(h.activeId??h.appId??"default"),E(h.savedAt),Y(h.model),V(h.models??[]),k(h.warning??null),N(!1),Se("")}catch(h){M(fe(h)),Se("")}finally{v(null)}}},[Ye,y,_,fe,n]),Bn=(0,R.useCallback)(async()=>{try{let C=(await De("run-history",{id:a,limit:20},3e4)).runs??[];j(C),C.length===0&&G(!1)}catch{}},[a]);(0,R.useEffect)(()=>{if(!x)return;let h=!0;return De("run-history",{id:a,limit:20},3e4).then(C=>{if(!h)return;let z=C.runs??[];j(z),z.length===0&&G(!1)}).catch(()=>{h&&j([])}),()=>{h=!1}},[a,x]),(0,R.useEffect)(()=>()=>{gn.current?.abort()},[]);let Qt=(0,R.useCallback)(async(h,C)=>{if(y!==null)return;let z=new AbortController;gn.current=z,v("run"),M(null),L(null),F(null),G(!1),B(null),ie(h??null),Q({});let X=h?.kind==="single"?"Single":"To";Se(h?`${n(`status.running${X}`)}\u300C${h.title}\u300D`:n("status.running"));try{let U=Zt(),ue=U.workflow.graph.nodes.find(_e=>_e.type==="start"),Ze={result:null};if(await bx("run-stream",{workflow:U,id:a,input:C??ue?.data.input??"",...h?h.kind==="single"?{onlyNodeId:h.nodeId}:{stopAtNodeId:h.nodeId}:{}},_e=>{_e.type==="run-start"?(F({startedAt:_e.at,nodes:[],tokens:{}}),Q({})):_e.type==="node-start"?(Q($e=>({...$e,[_e.nodeId]:"running"})),F($e=>{let Et=$e??{startedAt:Date.now(),nodes:[],tokens:{}};return{...Et,nodes:[...Et.nodes,{nodeId:_e.nodeId,nodeType:_e.nodeType,title:_e.title,index:_e.index,status:"running"}]}})):_e.type==="node-token"?F($e=>$e&&{...$e,tokens:{...$e.tokens,[_e.nodeId]:($e.tokens[_e.nodeId]??"")+_e.delta}}):_e.type==="node-end"?(Q($e=>({...$e,[_e.nodeId]:"done"})),F($e=>$e&&{...$e,nodes:$e.nodes.map(Et=>Et.nodeId===_e.nodeId?{...Et,status:"done"}:Et)})):_e.type==="run-end"&&(Ze.result=_e.result,Q($e=>{let Et={...$e};for(let Dp of Object.keys(Et))Et[Dp]="done";return Et}),L(_e.result))},6e5,z.signal),!Ze.result)throw new Pe("\u8FD0\u884C\u6D41\u610F\u5916\u7ED3\u675F\uFF08\u672A\u6536\u5230 run-end\uFF09","STREAM_INCOMPLETE");Se(h?`${n(`status.ran${X}`)}\u300C${h.title}\u300D`:n("status.done")),F(null)}catch(U){M(z.signal.aborted?n("run.cancelled"):fe(U)),Se(""),F(null),Q(ue=>{let Ze={...ue};for(let _e of Object.keys(Ze))Ze[_e]==="running"&&(Ze[_e]="error");return Ze})}finally{gn.current===z&&(gn.current=null),v(null),h||(z.signal.aborted?window.setTimeout(()=>{Bn()},800):Bn())}},[y,a,fe,Bn,n,Zt]),$o=(0,R.useCallback)(()=>{Qt()},[Qt]),Os=(0,R.useCallback)(()=>{!Re||!W||y!==null||Qt({nodeId:Re.id,title:W.title||Re.id,kind:"to"})},[y,Qt,W,Re]),Ps=(0,R.useCallback)(()=>{if(!Re||!W||y!==null)return;let h=c.find(z=>z.data.kind==="start"),C=h?h.data:null;me(C?.input??""),le(!0)},[y,c,W,Re]),Lo=(0,R.useCallback)(()=>le(!1),[]),mp=(0,R.useCallback)(()=>{!Re||!W||(le(!1),Qt({nodeId:Re.id,title:W.title||Re.id,kind:"single"},de))},[Qt,W,Re,de]);(0,R.useEffect)(()=>{if(!ne)return;let h=C=>{C.key==="Escape"&&le(!1)};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[ne]);let Ll=(0,R.useCallback)(()=>{gn.current?.abort()},[]),$s=(0,R.useCallback)(async()=>{Gt(!0),St(null);try{let h=await De("monitor",{limit:20},3e4);tt(h)}catch(h){St(fe(h))}finally{Gt(!1)}},[fe]),gp=(0,R.useCallback)(()=>{Xe(!0),$s()},[$s]),Rl=(0,R.useCallback)(()=>{Xe(!1)},[]);(0,R.useEffect)(()=>{if(!Me)return;let h=C=>{C.key==="Escape"&&Xe(!1)};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[Me]);let Hr=(0,R.useCallback)(async h=>{xo(!0),ve(null);try{let C=await De("knowledge-get",{id:h},3e4);Rn(C.base)}catch(C){ve(fe(C)),Rn(null)}finally{xo(!1)}},[fe]),ct=(0,R.useCallback)(async h=>{Er(!0),ve(null);try{let z=(await De("knowledge-list",{},3e4)).bases??[];Ht(z),Tr(z);let X=h&&z.some(U=>U.id===h)?h:z[0]?.id??null;Ln(X),mn(null),X?await Hr(X):(Rn(null),xo(!1))}catch(C){ve(fe(C))}finally{Er(!1)}},[fe,Hr]);(0,R.useEffect)(()=>{if(!x||!g||W?.kind!=="knowledge-retrieval")return;let h=!0;return De("knowledge-list",{},3e4).then(C=>{h&&Tr(C.bases??[])}).catch(()=>{}),()=>{h=!1}},[x,g,W?.kind]);let Hl=(0,R.useCallback)(()=>{Ge(!0),ve(null),mn(null),ct()},[ct]),zl=(0,R.useCallback)(()=>Ge(!1),[]),yp=(0,R.useCallback)(h=>{Ln(h),mn(null),ve(null),Hr(h)},[Hr]);(0,R.useEffect)(()=>{if(!Ve)return;let h=C=>{C.key==="Escape"&&Ge(!1)};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[Ve]);let bp=(0,R.useCallback)(async()=>{if(Te)return;let h=vo.trim();if(h===""){ve(n("kb.nameRequired"));return}ot("create"),ve(null);try{let C=await De("knowledge-create",{name:h,description:ko.trim()},3e4);Mr(""),Ar(""),await ct(C.base.id)}catch(C){ve(fe(C))}finally{ot(null)}},[fe,Te,ko,vo,ct,n]),wp=(0,R.useCallback)(async()=>{if(!(!xe||Te)&&window.confirm(n("kb.kbDeleteConfirm"))){ot("delete-kb"),ve(null);try{await De("knowledge-delete",{id:xe.id},3e4),Rn(null),mn(null),await ct()}catch(h){ve(fe(h))}finally{ot(null)}}},[fe,Te,xe,ct,n]),xp=(0,R.useCallback)(async()=>{if(!xe||Te)return;let h=_o.trim();if(h===""){ve(n("kb.textRequired"));return}ot("add-doc"),ve(null);try{await De("knowledge-add-doc",{kbId:xe.id,title:So.trim(),text:h},6e4),No(""),Eo(""),await ct(xe.id)}catch(C){ve(fe(C))}finally{ot(null)}},[fe,Te,xe,_o,So,ct,n]),vp=(0,R.useCallback)(async h=>{let C=h.target.files?.[0];if(h.target.value="",!!C){ve(null);try{let z=await C.text();if(z.trim()===""){ve(n("kb.fileEmpty"));return}if(z.length>3e5){ve(n("kb.fileTooLarge"));return}No(X=>X.trim()!==""?X:C.name.replace(/\.[^.]+$/,"").slice(0,120)),Eo(z)}catch{ve(n("kb.fileReadFailed"))}}},[n]),kp=(0,R.useCallback)(async h=>{if(!(!xe||Te)&&window.confirm(n("kb.docDeleteConfirm"))){ot("delete-doc"),ve(null);try{await De("knowledge-delete-doc",{kbId:xe.id,docId:h},3e4),await ct(xe.id)}catch(C){ve(fe(C))}finally{ot(null)}}},[fe,Te,xe,ct,n]),Sp=(0,R.useCallback)(async()=>{if(!xe||Te)return;let h=Co.trim();if(h===""){ve(n("kb.queryRequired"));return}ot("query"),ve(null);try{let C=Math.min(10,Math.max(1,Math.round(Number(Mo)||3))),z=await De("knowledge-query",{kbId:xe.id,query:h,topK:C},6e4);mn(z.result)}catch(C){ve(fe(C))}finally{ot(null)}},[fe,Te,xe,Co,Mo,n]);(0,R.useEffect)(()=>{Nt&&Dr.current?.scrollIntoView({block:"nearest",behavior:"smooth"})},[Nt]);let Np=(0,R.useCallback)(h=>{if(G(!1),F(null),ie(null),Q({}),B(h.id),Se(`${n("run.historyView")} \xB7 ${bs(h.startedAt)}`),h.status==="success"&&h.result)L(h.result),M(null);else{L(null);let C=h.error?.message??n("run.historyFailed");M(h.error?.code?`${C}\uFF08${h.error.code}\uFF09`:C)}},[n]),_p=(0,R.useCallback)(async()=>{if(!re&&window.confirm(n("run.clearHistoryConfirm"))){ae(!0);try{let h=await De("run-history",{id:a,limit:20,clear:!0},3e4);j(h.runs??[]),G(!1),B(null)}catch(h){M(fe(h))}finally{ae(!1)}}},[a,fe,re,n]),Ep=(0,R.useCallback)(async h=>{let C=h.target.value;if(!(C===a||y!==null)&&!(_&&!window.confirm(n("toolbar.switchConfirm")))){v("load"),M(null),Se(n("status.loading"));try{let z=await De("bootstrap",{id:C},6e4);Ye(z.workflow),s(z.apps??i),l(z.activeId??C),E(z.savedAt),Y(z.model),V(z.models??[]),k(z.warning??null),N(!1),Se("")}catch(z){M(fe(z)),Se("")}finally{v(null)}}},[i,Ye,y,a,_,fe,n]),Cp=(0,R.useCallback)(async()=>{if(y===null&&!(_&&!window.confirm(n("toolbar.switchConfirm")))){v("load"),M(null);try{let h=await De("create",{name:n("toolbar.untitled")},6e4);Ye(h.workflow),s(h.apps),l(h.id),E(h.savedAt),k(null),N(!1),Se("")}catch(h){M(fe(h))}finally{v(null)}}},[Ye,y,_,fe,n]),Mp=(0,R.useCallback)(async()=>{if(y===null&&window.confirm(n("toolbar.deleteConfirm"))){v("load"),M(null);try{let h=await De("delete",{id:a},6e4);Ye(h.workflow),s(h.apps),l(h.activeId),E(h.savedAt),k(h.warning??null),N(!1),Se("")}catch(h){M(fe(h))}finally{v(null)}}},[Ye,y,a,fe,n]),Ap=(0,R.useCallback)(async h=>{let C=h.target.files?.[0];if(h.target.value="",!(!C||y!==null)&&!(_&&!window.confirm(n("toolbar.importConfirm")))){v("load"),M(null);try{let z=await C.text(),X;try{X=ma(z)}catch(ue){throw new Error(`DSL \u6587\u4EF6\u4E0D\u662F\u5408\u6CD5 YAML/JSON\uFF1A${ue instanceof Error?ue.message:String(ue)}`)}let U=await De("import-dsl",{dsl:X},6e4);Ye(U.workflow),s(ue=>ue.map(Ze=>Ze.id===a?{...Ze,name:U.workflow.app.name}:Ze)),k(U.warnings&&U.warnings.length>0?U.warnings.join("\uFF1B"):null),N(!0),Se(n("toolbar.imported"))}catch(z){M(fe(z)),Se("")}finally{v(null)}}},[Ye,y,a,_,fe,n]),Ip=(0,R.useCallback)(async()=>{if(y===null){v("save"),M(null);try{let h=await De("export-dsl",{workflow:Zt(),saveToFile:!0},6e4);k(h.warnings&&h.warnings.length>0?h.warnings.join("\uFF1B"):null),Se(h.path?`${n("toolbar.exported")} \u2192 ${h.path}`:n("toolbar.exported"))}catch(h){M(fe(h)),Se("")}finally{v(null)}}},[y,fe,n,Zt]);(0,R.useEffect)(()=>{if(!x)return;let h=ks(o,c,d),C=_t.current;if(!(C.current&&wo(h)===wo(C.current)))return Ke.current!==null&&window.clearTimeout(Ke.current),Ke.current=window.setTimeout(()=>{Ke.current=null;let z=ks(o,c,d),X=_t.current;if(!X.current){X.current=z,yn(U=>U+1);return}wo(z)!==wo(X.current)&&(X.past=[...X.past.slice(-49),X.current],X.future=[],X.current=z,yn(U=>U+1))},350),()=>{Ke.current!==null&&(window.clearTimeout(Ke.current),Ke.current=null)}},[o,c,d,x]);let zr=(0,R.useCallback)(()=>{Ke.current!==null&&(window.clearTimeout(Ke.current),Ke.current=null);let h=ks(o,c,d),C=_t.current;if(!C.current){C.current=h;return}wo(h)!==wo(C.current)&&(C.past=[...C.past.slice(-49),C.current],C.future=[],C.current=h)},[o,c,d]),Br=(0,R.useCallback)(h=>{r(h.name),u(h.nodes.map(C=>({id:C.id,type:C.type,position:{x:C.position.x,y:C.position.y},data:JSON.parse(JSON.stringify(C.data??{}))}))),m(h.edges.map(C=>{let z=vs(C.sourceHandle);return{...C,...z?{style:z}:{}}})),w(null),N(!0),M(null)},[m,u]),Ls=(0,R.useCallback)(()=>{if(y!==null)return;zr();let h=_t.current;if(h.past.length===0)return;let C=h.past[h.past.length-1];h.past=h.past.slice(0,-1),h.current&&(h.future=[h.current,...h.future].slice(0,50)),h.current=C,Br(C),yn(z=>z+1)},[Br,y,zr]),Rs=(0,R.useCallback)(()=>{if(y!==null)return;zr();let h=_t.current;if(h.future.length===0)return;let C=h.future[0];h.future=h.future.slice(1),h.current&&(h.past=[...h.past.slice(-49),h.current]),h.current=C,Br(C),yn(z=>z+1)},[Br,y,zr]);(0,R.useEffect)(()=>{let h=C=>{if(!x||y!==null)return;let z=C.target,X=z?.tagName?.toLowerCase();if(X==="input"||X==="textarea"||X==="select"||z?.isContentEditable===!0||!(C.ctrlKey||C.metaKey))return;let U=C.key.toLowerCase();U==="z"&&!C.shiftKey?(C.preventDefault(),Ls()):(U==="z"&&C.shiftKey||U==="y")&&(C.preventDefault(),Rs())};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[y,x,Rs,Ls]);let Bl=A?`${n("toolbar.saved")} ${(()=>{try{return new Date(A).toLocaleTimeString()}catch{return""}})()}`:"",Tp=[{key:"basic",title:n("palette.section.basic"),items:[{kind:"start",label:n("palette.start"),desc:n("palette.startDesc"),glyph:"\u25B6"},{kind:"end",label:n("palette.end"),desc:n("palette.endDesc"),glyph:"\u25A0"},{kind:"answer",label:n("palette.answer"),desc:n("palette.answerDesc"),glyph:"ANS"}]},{key:"model",title:n("palette.section.model"),items:[{kind:"llm",label:n("palette.llm"),desc:n("palette.llmDesc"),glyph:"AI"},{kind:"agent",label:n("palette.agent"),desc:n("palette.agentDesc"),glyph:"AG"}]},{key:"logic",title:n("palette.section.logic"),items:[{kind:"template-transform",label:n("palette.template"),desc:n("palette.templateDesc"),glyph:"{ }"},{kind:"if-else",label:n("palette.ifElse"),desc:n("palette.ifElseDesc"),glyph:"IF"},{kind:"variable-assigner",label:n("palette.assigner"),desc:n("palette.assignerDesc"),glyph:"VAR"}]},{key:"knowledge",title:n("palette.section.knowledge"),items:[{kind:"knowledge-retrieval",label:n("palette.knowledge"),desc:n("palette.knowledgeDesc"),glyph:"KB"}]},{key:"code",title:n("palette.section.code"),items:[{kind:"code",label:n("palette.code"),desc:n("palette.codeDesc"),glyph:"</>"},{kind:"http",label:n("palette.http"),desc:n("palette.httpDesc"),glyph:"HTTP"}]}];return(0,p.jsxs)("div",{className:"dify-studio",children:[(0,p.jsxs)("header",{className:"dify-toolbar",children:[(0,p.jsxs)("div",{className:"dify-brand",children:[(0,p.jsx)("span",{className:"dify-brand-mark","aria-hidden":"true",children:"D"}),(0,p.jsx)("span",{children:n("brand")}),(0,p.jsx)("span",{className:"dify-brand-sub",children:n("brandSub")})]}),(0,p.jsxs)("select",{className:"dify-app-select",value:a,onChange:Ep,disabled:y!==null||i.length===0,"aria-label":n("toolbar.apps"),title:n("toolbar.apps"),children:[i.length===0&&(0,p.jsx)("option",{value:a,children:n("toolbar.loading")}),i.map(h=>(0,p.jsx)("option",{value:h.id,children:h.name},h.id))]}),(0,p.jsx)("input",{className:"dify-name",value:o,onChange:h=>{r(h.target.value),Ae()},placeholder:n("toolbar.untitled"),"aria-label":n("toolbar.untitled"),spellCheck:!1}),(0,p.jsx)("span",{className:"dify-toolbar-spacer"}),(0,p.jsx)("span",{className:"dify-status",title:Bl||void 0,children:y==="load"?n("toolbar.loading"):_?n("toolbar.dirty"):Bl||n("toolbar.default")}),(0,p.jsx)("input",{ref:Do,type:"file",accept:".yml,.yaml,.json",style:{display:"none"},onChange:Ap}),(0,p.jsxs)("div",{className:"dify-history",children:[(0,p.jsx)("button",{className:"dify-btn is-icon",type:"button",onClick:Ls,disabled:y!==null||!x||_t.current.past.length===0,title:`${n("toolbar.undo")} (Ctrl+Z)`,"aria-label":n("toolbar.undo"),children:(0,p.jsx)("span",{"aria-hidden":"true",children:"\u21B6"})}),(0,p.jsx)("button",{className:"dify-btn is-icon",type:"button",onClick:Rs,disabled:y!==null||!x||_t.current.future.length===0,title:`${n("toolbar.redo")} (Ctrl+Shift+Z / Ctrl+Y)`,"aria-label":n("toolbar.redo"),children:(0,p.jsx)("span",{"aria-hidden":"true",children:"\u21B7"})})]}),(0,p.jsxs)("div",{className:"dify-toolbar-actions",children:[(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>Do.current?.click(),disabled:y!==null||!x,children:n("toolbar.import")}),(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:Ip,disabled:y!==null||!x,children:n("toolbar.export")}),(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:Cp,disabled:y!==null||!x,children:n("toolbar.new")}),(0,p.jsx)("button",{className:"dify-btn is-danger",type:"button",onClick:Mp,disabled:y!==null||!x,children:n("toolbar.delete")}),(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:Rr,disabled:y!==null,children:n("toolbar.reload")}),(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:Ds,disabled:y!==null||!x,children:n("toolbar.save")}),(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:gp,disabled:y!==null||!x,children:n("toolbar.monitor")}),(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:Hl,disabled:y!==null||!x,children:n("toolbar.knowledge")}),y==="run"?(0,p.jsx)("button",{className:"dify-btn is-danger",type:"button",onClick:Ll,children:n("toolbar.stop")}):(0,p.jsx)("button",{className:"dify-btn is-primary",type:"button",onClick:$o,disabled:y!==null||!x,children:n("toolbar.run")})]})]}),K&&(0,p.jsx)("div",{className:"dify-banner is-warning",role:"status",children:K}),(0,p.jsxs)("div",{className:"dify-main",children:[(0,p.jsxs)("aside",{className:"dify-palette","aria-label":n("palette.title"),children:[(0,p.jsx)("div",{className:"dify-section-title",children:n("palette.title")}),Tp.map(h=>(0,p.jsxs)(R.default.Fragment,{children:[(0,p.jsx)("div",{className:"dify-section-title dify-palette-section-title",children:h.title}),h.items.map(C=>(0,p.jsxs)("div",{className:`dify-palette-item dify-palette-${C.kind}`,draggable:!0,onDragStart:z=>{z.dataTransfer.setData(ap,C.kind),z.dataTransfer.effectAllowed="move"},title:C.desc,children:[(0,p.jsx)("span",{className:"dify-palette-glyph","aria-hidden":"true",children:C.glyph}),(0,p.jsxs)("span",{className:"dify-palette-text",children:[(0,p.jsx)("strong",{children:C.label}),(0,p.jsx)("small",{children:C.desc})]})]},C.kind))]},h.key)),(0,p.jsx)("p",{className:"dify-palette-hint",children:n("palette.hint")})]}),(0,p.jsx)("div",{className:"dify-canvas",onDragOver:As,onDrop:Ms,"data-testid":"dify-studio-canvas",children:(0,p.jsx)(dp.Provider,{value:se,children:(0,p.jsxs)(jf,{nodes:c,edges:d,nodeTypes:fp,onNodesChange:Pr,onEdgesChange:Es,onConnect:Cs,onNodeClick:(h,C)=>w(C.id),onPaneClick:()=>w(null),onNodesDelete:h=>{g&&h.some(C=>C.id===g)&&w(null)},fitView:!0,fitViewOptions:{padding:.25},minZoom:.2,maxZoom:1.8,deleteKeyCode:["Backspace","Delete"],defaultEdgeOptions:{type:"default"},colorMode:"system",children:[(0,p.jsx)(Zf,{color:"var(--dsw-alias-border-l2)",gap:18,size:1}),(0,p.jsx)(Jf,{showInteractive:!1})]})})}),(0,p.jsxs)("aside",{className:"dify-inspector","aria-label":n("inspector.title"),children:[(0,p.jsx)("div",{className:"dify-section-title",children:n("inspector.title")}),Re&&W?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("div",{className:"dify-inspector-head",children:[(0,p.jsx)("span",{className:`dify-kind-pill dify-kind-${W.kind}`,children:W.kind.toUpperCase()}),(0,p.jsxs)("span",{className:"dify-inspector-head-actions",children:[(0,p.jsxs)("button",{className:"dify-btn dify-btn-run-to",type:"button",onClick:Os,disabled:y!==null||!x,title:n("inspector.runToHint"),children:["\u25B6 ",n("inspector.runTo")]}),(0,p.jsxs)("button",{className:"dify-btn dify-btn-run-to",type:"button",onClick:Ps,disabled:y!==null||!x,title:n("inspector.runSingleHint"),children:["\u25B6 ",n("inspector.runSingle")]}),(0,p.jsx)("button",{className:"dify-link-danger",type:"button",onClick:Ts,children:n("inspector.delete")})]})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.titleField")}),(0,p.jsx)("input",{value:W.title,onChange:h=>we({title:h.target.value}),maxLength:200})]}),(0,p.jsxs)("div",{className:"dify-node-id",children:[n("inspector.nodeId"),": ",(0,p.jsx)("code",{children:Re.id})]}),W.kind==="start"&&(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.input")}),(0,p.jsx)("textarea",{value:W.input??"",onChange:h=>we({input:h.target.value}),rows:5,placeholder:n("run.defaultInput")})]}),W.kind==="llm"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.systemPrompt")}),(0,p.jsx)("textarea",{value:W.systemPrompt??"",onChange:h=>we({systemPrompt:h.target.value}),rows:4,placeholder:"You are a helpful assistant."})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.prompt")}),(0,p.jsx)("textarea",{value:W.prompt??"",onChange:h=>we({prompt:h.target.value}),rows:7,placeholder:"{{input}}"}),(0,p.jsx)("small",{children:n("inspector.promptHint")})]}),Lr(),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.temperature")}),(0,p.jsx)("input",{type:"number",min:0,max:2,step:.1,value:W.temperature??"",onChange:h=>we({temperature:h.target.value===""?void 0:Number(h.target.value)}),placeholder:"\u2014"})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.reasoningEffort")}),(0,p.jsx)("input",{value:W.reasoningEffort??"",onChange:h=>we({reasoningEffort:h.target.value===""?void 0:h.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,p.jsxs)("div",{className:"dify-model-note",children:[(0,p.jsx)("span",{children:n("inspector.model")}),(0,p.jsx)("strong",{children:W.provider&&W.model?`${W.provider} / ${W.model}`:T?`${T.provider} / ${T.model}${T.reasoningEffort?` \xB7 ${T.reasoningEffort}`:""}`:n("inspector.modelNone")}),!W.provider&&T&&(0,p.jsx)("small",{children:n("inspector.modelDefault")})]}),(0,p.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.varHint")})]}),W.kind==="template-transform"&&(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.template")}),(0,p.jsx)("textarea",{value:W.template??"",onChange:h=>we({template:h.target.value}),rows:8,placeholder:"{{input}}"}),(0,p.jsx)("small",{children:n("inspector.templateHint")})]}),W.kind==="if-else"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.ifElseHint")}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.logic")}),(0,p.jsxs)("select",{value:W.logic??"and",onChange:h=>we({logic:h.target.value==="or"?"or":"and"}),children:[(0,p.jsx)("option",{value:"and",children:n("inspector.logicAnd")}),(0,p.jsx)("option",{value:"or",children:n("inspector.logicOr")})]})]}),(W.conditions??[]).map((h,C)=>(0,p.jsxs)("div",{className:"dify-condition",children:[(0,p.jsxs)("div",{className:"dify-condition-head",children:[(0,p.jsxs)("span",{children:[n("inspector.condition")," ",C+1]}),(0,p.jsx)("button",{className:"dify-link-danger",type:"button",onClick:()=>bn(z=>z.filter((X,U)=>U!==C)),children:n("inspector.remove")})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.conditionLeft")}),(0,p.jsx)("input",{value:h.left,onChange:z=>bn(X=>X.map((U,ue)=>ue===C?{...U,left:z.target.value}:U)),placeholder:"{{input}}"})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.conditionOperator")}),(0,p.jsx)("select",{value:h.operator,onChange:z=>bn(X=>X.map((U,ue)=>ue===C?{...U,operator:z.target.value}:U)),children:rp.map(z=>(0,p.jsx)("option",{value:z,children:n(`operator.${z}`)},z))})]}),h.operator!=="isEmpty"&&h.operator!=="isNotEmpty"&&(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.conditionRight")}),(0,p.jsx)("input",{value:h.right,onChange:z=>bn(X=>X.map((U,ue)=>ue===C?{...U,right:z.target.value}:U)),placeholder:"value"})]})]},C)),(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>bn(h=>[...h,{left:"{{input}}",operator:"contains",right:""}]),children:n("inspector.addCondition")}),(0,p.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.varHint")})]}),W.kind==="variable-assigner"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.assignerHint")}),(W.assignments??[]).map((h,C)=>(0,p.jsxs)("div",{className:"dify-condition",children:[(0,p.jsxs)("div",{className:"dify-condition-head",children:[(0,p.jsxs)("span",{children:[n("inspector.assignments")," ",C+1]}),(0,p.jsx)("button",{className:"dify-link-danger",type:"button",onClick:()=>Hn(z=>z.filter((X,U)=>U!==C)),children:n("inspector.remove")})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.assignmentName")}),(0,p.jsx)("input",{value:h.name,onChange:z=>Hn(X=>X.map((U,ue)=>ue===C?{...U,name:z.target.value}:U)),spellCheck:!1})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.assignmentValue")}),(0,p.jsx)("input",{value:h.value,onChange:z=>Hn(X=>X.map((U,ue)=>ue===C?{...U,value:z.target.value}:U)),placeholder:"{{input}}"})]})]},C)),(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>Hn(h=>[...h,{name:`var${h.length+1}`,value:"{{input}}"}]),children:n("inspector.addAssignment")}),(0,p.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.varHint")})]}),W.kind==="agent"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.agentTask")}),(0,p.jsx)("textarea",{value:W.prompt??"",onChange:h=>we({prompt:h.target.value}),rows:6,placeholder:"{{input}}"}),(0,p.jsx)("small",{children:n("inspector.agentTaskHint")})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.systemPrompt")}),(0,p.jsx)("textarea",{value:W.systemPrompt??"",onChange:h=>we({systemPrompt:h.target.value}),rows:4,placeholder:"You are a helpful coding agent."})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.agentPreset")}),(0,p.jsx)("input",{value:W.presetId??"",onChange:h=>we({presetId:h.target.value}),placeholder:"standard",spellCheck:!1}),(0,p.jsx)("small",{children:n("inspector.agentPresetHint")})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.agentCwd")}),(0,p.jsx)("input",{value:W.cwd??"",onChange:h=>we({cwd:h.target.value}),placeholder:"F:\\\\path\\\\to\\\\repo",spellCheck:!1}),(0,p.jsx)("small",{children:n("inspector.agentCwdHint")})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.agentTimeout")}),(0,p.jsx)("input",{type:"number",min:1e3,max:6e5,step:1e3,value:W.timeoutMs??18e4,onChange:h=>we({timeoutMs:Number(h.target.value)||void 0})})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.agentMaxSteps")}),(0,p.jsx)("input",{type:"number",min:1,max:1e3,step:1,value:W.maxSteps??"",onChange:h=>we({maxSteps:h.target.value===""?void 0:Number(h.target.value)}),placeholder:"\u2014"})]}),Lr(),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.reasoningEffort")}),(0,p.jsx)("input",{value:W.reasoningEffort??"",onChange:h=>we({reasoningEffort:h.target.value===""?void 0:h.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,p.jsxs)("div",{className:"dify-model-note",children:[(0,p.jsx)("span",{children:n("inspector.model")}),(0,p.jsx)("strong",{children:W.provider&&W.model?`${W.provider} / ${W.model}`:T?`${T.provider} / ${T.model}${T.reasoningEffort?` \xB7 ${T.reasoningEffort}`:""}`:n("inspector.modelNone")}),(0,p.jsx)("small",{children:n("inspector.agentModelNote")})]}),(0,p.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.agentHint")}),(0,p.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.varHint")})]}),W.kind==="code"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.language")}),(0,p.jsxs)("select",{value:W.language??"python",onChange:h=>we({language:h.target.value==="javascript"?"javascript":"python"}),children:[(0,p.jsx)("option",{value:"python",children:"Python"}),(0,p.jsx)("option",{value:"javascript",children:"JavaScript"})]})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.code")}),(0,p.jsx)("textarea",{className:"dify-code-input",value:W.code??"",onChange:h=>we({code:h.target.value}),rows:14,spellCheck:!1,placeholder:`def main(inputs):
    return {"text": inputs.get("input", "")}`})]}),(0,p.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.codeHint")})]}),W.kind==="http"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.method")}),(0,p.jsx)("select",{value:W.method??"GET",onChange:h=>we({method:h.target.value}),children:ip.map(h=>(0,p.jsx)("option",{value:h,children:h},h))})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.url")}),(0,p.jsx)("input",{value:W.url??"",onChange:h=>we({url:h.target.value}),placeholder:"https://example.com/api",spellCheck:!1})]}),(W.headers??[]).map((h,C)=>(0,p.jsxs)("div",{className:"dify-condition",children:[(0,p.jsxs)("div",{className:"dify-condition-head",children:[(0,p.jsxs)("span",{children:[n("inspector.headers")," ",C+1]}),(0,p.jsx)("button",{className:"dify-link-danger",type:"button",onClick:()=>zn(z=>z.filter((X,U)=>U!==C)),children:n("inspector.remove")})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.headerName")}),(0,p.jsx)("input",{value:h.name,onChange:z=>zn(X=>X.map((U,ue)=>ue===C?{...U,name:z.target.value}:U)),placeholder:"Authorization",spellCheck:!1})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.headerValue")}),(0,p.jsx)("input",{value:h.value,onChange:z=>zn(X=>X.map((U,ue)=>ue===C?{...U,value:z.target.value}:U)),placeholder:"Bearer {{#vars.token#}}",spellCheck:!1})]})]},C)),(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>zn(h=>[...h,{name:"",value:""}]),children:n("inspector.addHeader")}),(W.method??"GET")!=="GET"&&(W.method??"GET")!=="HEAD"&&(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.body")}),(0,p.jsx)("textarea",{value:W.body??"",onChange:h=>we({body:h.target.value}),rows:5,placeholder:'{"key": "{{input}}"}',spellCheck:!1})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.timeout")}),(0,p.jsx)("input",{type:"number",min:1e3,max:12e4,step:1e3,value:W.timeoutMs??3e4,onChange:h=>we({timeoutMs:Number(h.target.value)||void 0})})]}),(0,p.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.httpHint")})]}),Oo.length>0&&(0,p.jsxs)("details",{className:"dify-vars",children:[(0,p.jsxs)("summary",{children:[n("inspector.vars")," (",Oo.length,")"]}),(0,p.jsx)("div",{className:"dify-vars-list",children:Oo.map((h,C)=>(0,p.jsxs)("button",{className:"dify-var-item",type:"button",onClick:()=>Is(h.ref),title:n("inspector.copyVar"),children:[(0,p.jsx)("code",{children:h.ref}),(0,p.jsx)("span",{children:h.label})]},`${h.ref}-${C}`))})]}),W.kind==="knowledge-retrieval"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.knowledgeBase")}),(0,p.jsxs)("select",{value:W.knowledgeBaseId??"",onChange:h=>we({knowledgeBaseId:h.target.value===""?void 0:h.target.value}),children:[(0,p.jsx)("option",{value:"",children:n("inspector.knowledgeNone")}),W.knowledgeBaseId&&!Ir.some(h=>h.id===W.knowledgeBaseId)&&(0,p.jsx)("option",{value:W.knowledgeBaseId,children:W.knowledgeBaseId}),Ir.map(h=>(0,p.jsxs)("option",{value:h.id,children:[h.name," (",h.documentCount," docs \xB7 ",h.chunkCount," ",n("kb.chunks"),")"]},h.id))]}),(0,p.jsx)("small",{children:n("inspector.knowledgeBaseHint")})]}),(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:Hl,children:n("inspector.knowledgeManage")}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.knowledgeQuery")}),(0,p.jsx)("textarea",{value:W.query??"",onChange:h=>we({query:h.target.value}),rows:4,placeholder:"{{input}}"}),(0,p.jsx)("small",{children:n("inspector.knowledgeQueryHint")})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.knowledgeTopK")}),(0,p.jsx)("input",{type:"number",min:1,max:10,step:1,value:W.topK??3,onChange:h=>we({topK:h.target.value===""?void 0:Number(h.target.value)})})]}),(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.knowledgeThreshold")}),(0,p.jsx)("input",{type:"number",min:0,step:.1,value:W.scoreThreshold??0,onChange:h=>we({scoreThreshold:h.target.value===""?void 0:Number(h.target.value)}),placeholder:"0"})]}),(0,p.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.knowledgeHint")})]}),W.kind==="answer"&&(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("inspector.answer")}),(0,p.jsx)("textarea",{value:W.answer??"",onChange:h=>we({answer:h.target.value}),rows:6,placeholder:"{{input}}"}),(0,p.jsx)("small",{children:n("inspector.answerHint")})]}),W.kind==="end"&&(0,p.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.endHint")})]}):(0,p.jsx)("p",{className:"dify-inspector-empty",children:n("inspector.empty")})]})]}),(0,p.jsxs)("footer",{className:"dify-run",children:[(0,p.jsxs)("div",{className:"dify-run-head",children:[(0,p.jsx)("span",{children:n(te?"run.historyTitle":"run.title")}),(0,p.jsxs)("span",{className:"dify-run-head-actions",children:[Ao&&!te&&(0,p.jsx)("span",{className:"dify-run-status",children:Ao}),y==="run"&&!te&&(0,p.jsx)("button",{className:"dify-btn is-danger",type:"button",onClick:Ll,children:n("run.stop")}),q.length>0&&(0,p.jsx)("button",{className:"dify-btn is-ghost",type:"button",onClick:()=>{te||Bn(),G(h=>!h)},disabled:y!==null,children:te?n("run.backToResult"):`${n("run.history")} (${q.length})`}),te&&q.length>0&&(0,p.jsx)("button",{className:"dify-btn is-ghost",type:"button",onClick:()=>{_p()},disabled:re,children:n("run.clearHistory")}),!te&&D&&(0,p.jsx)("button",{className:"dify-btn is-ghost",type:"button",onClick:()=>{L(null),Se(""),B(null),ie(null),Q({})},children:n("run.clear")})]})]}),(0,p.jsxs)("div",{className:"dify-run-scroll",children:[I&&!te&&(0,p.jsx)("div",{className:"dify-banner is-error",role:"alert",children:I}),te?q.length>0?(0,p.jsx)("div",{className:"dify-history-list",children:q.map(h=>(0,p.jsxs)("button",{type:"button",className:`dify-history-item${oe===h.id?" is-active":""}`,onClick:()=>Np(h),title:cp(h),children:[(0,p.jsx)("span",{className:`dify-history-status is-${h.status}`,children:h.status==="success"?n("run.historySuccess"):n("run.historyFailed")}),(0,p.jsx)("span",{className:"dify-history-time",children:bs(h.startedAt)}),(0,p.jsxs)("span",{className:"dify-history-ms",children:[h.ms," ms",h.source==="stream"?` \xB7 ${n("run.historyStream")}`:""]}),(0,p.jsx)("span",{className:"dify-history-preview",children:cp(h)||n("run.empty")})]},h.id))}):(0,p.jsx)("div",{className:"dify-run-empty",children:n("run.historyEmpty")}):D?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)("div",{className:"dify-run-output-label",children:Z?`${n(Z.kind==="single"?"run.singleOutput":"run.previewOutput")} \xB7 ${Z.title}`:n("run.output")}),Z&&(0,p.jsx)("div",{className:"dify-preview-note",children:n(Z.kind==="single"?"run.singleHint":"run.previewHint")}),(0,p.jsx)("div",{className:"dify-run-output",children:D.output||n("run.empty")}),(0,p.jsx)("div",{className:"dify-steps",children:D.steps.map((h,C)=>(0,p.jsxs)("details",{className:"dify-step",children:[(0,p.jsxs)("summary",{children:[(0,p.jsx)("span",{className:`dify-step-dot dify-step-${h.nodeType}`}),(0,p.jsx)("span",{children:h.title}),(0,p.jsxs)("span",{className:"dify-step-meta",children:[h.branch&&(0,p.jsx)("span",{className:`dify-branch-chip is-${h.branch}`,children:h.branch==="true"?n("run.branchTrue"):n("run.branchFalse")}),h.provider&&h.model?`${h.provider}/${h.model} \xB7 `:"",h.ms," ms"]})]}),(0,p.jsxs)("div",{className:"dify-step-body",children:[(0,p.jsxs)("div",{children:[(0,p.jsx)("span",{children:"input"}),(0,p.jsx)("pre",{children:h.input||"\u2014"})]}),(0,p.jsxs)("div",{children:[(0,p.jsx)("span",{children:"output"}),(0,p.jsx)("pre",{children:h.output||"\u2014"})]}),h.fields&&Object.keys(h.fields).length>0&&(0,p.jsxs)("div",{children:[(0,p.jsx)("span",{children:"fields"}),(0,p.jsx)("pre",{children:Object.entries(h.fields).map(([z,X])=>`${z}=${X}`).join(`
`)})]})]})]},`${h.nodeId}-${C}`))}),D.variables&&Object.keys(D.variables).length>0&&(0,p.jsxs)("div",{className:"dify-usage",children:[n("run.variables"),": ",Object.entries(D.variables).map(([h,C])=>`${h}=${C}`).join(" \xB7 ")]}),D.usage&&(0,p.jsxs)("div",{className:"dify-usage",children:["tokens: ",D.usage.inputTokens??0," in / ",D.usage.outputTokens??0," out"]})]}):P?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("div",{className:"dify-run-output-label",children:[n("run.live"),Po&&(0,p.jsxs)("span",{className:"dify-run-live-node",children:[" \xB7 ",Po.title]})]}),(0,p.jsx)("div",{className:"dify-run-output dify-run-live","aria-live":"polite",children:$r?(0,p.jsxs)(p.Fragment,{children:[$r,(0,p.jsx)("span",{className:"dify-caret","aria-hidden":"true"})]}):(0,p.jsx)("span",{className:"dify-run-waiting",children:n("run.liveWaiting")})}),(0,p.jsx)("div",{className:"dify-live-nodes",children:P.nodes.map(h=>(0,p.jsxs)("div",{className:`dify-live-node is-${h.status}`,children:[(0,p.jsx)("span",{className:`dify-step-dot dify-step-${h.nodeType}`}),(0,p.jsx)("span",{children:h.title}),(0,p.jsx)("span",{className:"dify-live-state",children:h.status==="running"?n("run.nodeRunning"):n("run.nodeDone")})]},`${h.nodeId}-${h.index}`))})]}):(0,p.jsx)("div",{className:"dify-run-empty",children:I?"":Ao||n("run.hint")})]})]}),Me&&(0,p.jsx)("div",{className:"dify-monitor-backdrop",role:"presentation",onClick:Rl,children:(0,p.jsxs)("div",{className:"dify-monitor",role:"dialog","aria-modal":"true","aria-label":n("monitor.title"),onClick:h=>h.stopPropagation(),children:[(0,p.jsxs)("div",{className:"dify-monitor-head",children:[(0,p.jsxs)("div",{className:"dify-monitor-titles",children:[(0,p.jsx)("strong",{children:n("monitor.title")}),(0,p.jsxs)("span",{children:[n("monitor.subtitle")," \xB7 ",n("monitor.retention")]})]}),(0,p.jsxs)("span",{className:"dify-monitor-head-actions",children:[(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>{$s()},disabled:nt,children:n("monitor.refresh")}),(0,p.jsx)("button",{className:"dify-btn is-ghost",type:"button",onClick:Rl,children:n("monitor.close")})]})]}),(0,p.jsxs)("div",{className:"dify-monitor-scroll",children:[kt&&(0,p.jsx)("div",{className:"dify-banner is-error",role:"alert",children:`${n("monitor.error")}\uFF1A${kt}`}),nt&&!ye?(0,p.jsx)("div",{className:"dify-run-empty",children:n("monitor.loading")}):ye?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("div",{className:"dify-monitor-cards",children:[(0,p.jsxs)("div",{className:"dify-monitor-card",children:[(0,p.jsx)("span",{children:n("monitor.totalRuns")}),(0,p.jsx)("strong",{children:ye.totals.runs}),(0,p.jsxs)("small",{children:[n("monitor.success")," ",ye.totals.success," \xB7 ",n("monitor.failed")," ",ye.totals.error," \xB7 ",n("monitor.cancelled")," ",ye.totals.cancelled]})]}),(0,p.jsxs)("div",{className:"dify-monitor-card",children:[(0,p.jsx)("span",{children:n("monitor.successRate")}),(0,p.jsx)("strong",{children:lp(ye.totals.successRate)}),(0,p.jsxs)("small",{children:[ye.totals.appsWithRuns," / ",ye.totals.apps," ",n("monitor.appsWithRuns")]})]}),(0,p.jsxs)("div",{className:"dify-monitor-card",children:[(0,p.jsx)("span",{children:n("monitor.avgDuration")}),(0,p.jsx)("strong",{children:ye.totals.avgMs===null?"\u2014":ws(ye.totals.avgMs)}),(0,p.jsxs)("small",{children:[n("monitor.totalDuration")," ",ws(ye.totals.totalMs)]})]}),(0,p.jsxs)("div",{className:"dify-monitor-card",children:[(0,p.jsx)("span",{children:n("monitor.totalTokens")}),(0,p.jsx)("strong",{children:xs(ye.totals.totalTokens)}),(0,p.jsxs)("small",{children:[n("monitor.inputTokens")," ",xs(ye.totals.inputTokens)," \xB7 ",n("monitor.outputTokens")," ",xs(ye.totals.outputTokens)]})]})]}),(0,p.jsxs)("div",{className:"dify-monitor-section-title",children:[n("monitor.byWorkflow")," (",ye.apps.length,")"]}),(0,p.jsxs)("div",{className:"dify-monitor-apps",children:[(0,p.jsxs)("div",{className:"dify-monitor-app-row is-head",children:[(0,p.jsx)("span",{children:n("monitor.appColumn")}),(0,p.jsx)("span",{children:n("monitor.runs")}),(0,p.jsx)("span",{children:n("monitor.rate")}),(0,p.jsx)("span",{children:n("monitor.avg")}),(0,p.jsx)("span",{children:n("monitor.tokens")}),(0,p.jsx)("span",{children:n("monitor.lastRun")})]}),ye.apps.map(h=>(0,p.jsxs)("div",{className:"dify-monitor-app-row",title:h.appId,children:[(0,p.jsx)("span",{className:"dify-monitor-app-name",children:h.appName}),(0,p.jsx)("span",{children:h.runs}),(0,p.jsx)("span",{children:lp(h.successRate)}),(0,p.jsx)("span",{children:h.avgMs===null?"\u2014":ws(h.avgMs)}),(0,p.jsx)("span",{children:xs(h.totalTokens)}),(0,p.jsx)("span",{children:h.lastRunAt?bs(h.lastRunAt):"\u2014"})]},h.appId))]}),(0,p.jsxs)("div",{className:"dify-monitor-section-title",children:[n("monitor.recentRuns")," (",ye.recent.length,")"]}),ye.recent.length===0?(0,p.jsx)("div",{className:"dify-run-empty",children:n("monitor.empty")}):(0,p.jsx)("div",{className:"dify-monitor-recent",children:ye.recent.map(h=>(0,p.jsxs)("div",{className:"dify-monitor-recent-row",children:[(0,p.jsx)("span",{className:`dify-history-status is-${h.status}`,children:h.status==="success"?n("monitor.success"):h.cancelled?n("monitor.cancelled"):n("monitor.failed")}),(0,p.jsx)("span",{className:"dify-monitor-recent-app",children:h.appName}),(0,p.jsxs)("span",{className:"dify-monitor-recent-time",children:[bs(h.startedAt)," \xB7 ",ws(h.ms)]}),(0,p.jsx)("span",{className:"dify-monitor-recent-preview",title:h.preview||void 0,children:h.preview||n("monitor.empty")})]},`${h.appId}-${h.id}`))})]}):(0,p.jsx)("div",{className:"dify-run-empty",children:n("monitor.empty")})]})]})}),Ve&&(0,p.jsx)("div",{className:"dify-monitor-backdrop",role:"presentation",onClick:zl,children:(0,p.jsxs)("div",{className:"dify-kb",role:"dialog","aria-modal":"true","aria-label":n("kb.title"),onClick:h=>h.stopPropagation(),children:[(0,p.jsxs)("div",{className:"dify-monitor-head",children:[(0,p.jsxs)("div",{className:"dify-monitor-titles",children:[(0,p.jsx)("strong",{children:n("kb.title")}),(0,p.jsx)("span",{children:n("kb.subtitle")})]}),(0,p.jsxs)("span",{className:"dify-monitor-head-actions",children:[(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>{ct($n??void 0)},disabled:_r||Te!==null,children:n("kb.refresh")}),(0,p.jsx)("button",{className:"dify-btn is-ghost",type:"button",onClick:zl,children:n("kb.close")})]})]}),(0,p.jsxs)("div",{className:"dify-kb-body",children:[Cr&&(0,p.jsx)("div",{className:"dify-banner is-error",role:"alert",children:Cr}),(0,p.jsxs)("div",{className:"dify-kb-layout",children:[(0,p.jsxs)("aside",{className:"dify-kb-side",children:[(0,p.jsxs)("div",{className:"dify-kb-section-title",children:[n("kb.title")," (",qe.length,")"]}),(0,p.jsxs)("div",{className:"dify-kb-create",children:[(0,p.jsx)("input",{value:vo,onChange:h=>Mr(h.target.value),placeholder:n("kb.name"),"aria-label":n("kb.name")}),(0,p.jsx)("input",{value:ko,onChange:h=>Ar(h.target.value),placeholder:n("kb.description"),"aria-label":n("kb.description")}),(0,p.jsx)("button",{className:"dify-btn is-primary",type:"button",onClick:()=>{bp()},disabled:Te!==null,children:n("kb.create")})]}),(0,p.jsx)("div",{className:"dify-kb-list",children:_r&&qe.length===0?(0,p.jsx)("div",{className:"dify-run-empty",children:n("kb.loading")}):qe.length===0?(0,p.jsx)("div",{className:"dify-run-empty",children:n("kb.empty")}):qe.map(h=>(0,p.jsxs)("button",{type:"button",className:`dify-kb-item${h.id===$n?" is-active":""}`,onClick:()=>yp(h.id),title:h.description||h.name,children:[(0,p.jsx)("span",{className:"dify-kb-item-name",children:h.name}),(0,p.jsxs)("span",{className:"dify-kb-item-meta",children:[h.documentCount," docs \xB7 ",h.chunkCount," ",n("kb.chunks")]})]},h.id))})]}),(0,p.jsx)("section",{className:"dify-kb-main",children:Ss&&!xe?(0,p.jsx)("div",{className:"dify-run-empty",children:n("kb.loading")}):xe?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("div",{className:"dify-kb-detail-head",children:[(0,p.jsxs)("div",{className:"dify-kb-detail-titles",children:[(0,p.jsx)("strong",{children:xe.name}),xe.description&&(0,p.jsx)("span",{children:xe.description}),(0,p.jsxs)("small",{children:[xe.documentCount," docs \xB7 ",xe.chunkCount," ",n("kb.chunks")]})]}),(0,p.jsx)("button",{className:"dify-btn is-danger",type:"button",onClick:()=>{wp()},disabled:Te!==null,children:n("kb.kbDelete")})]}),(0,p.jsxs)("div",{className:"dify-kb-section-title",children:[n("kb.documents")," (",xe.documents.length,")"]}),(0,p.jsx)("div",{className:"dify-kb-docs",children:xe.documents.length===0?(0,p.jsx)("div",{className:"dify-run-empty",children:n("kb.noDocs")}):xe.documents.map(h=>(0,p.jsxs)("div",{className:"dify-kb-doc",children:[(0,p.jsxs)("div",{className:"dify-kb-doc-info",children:[(0,p.jsx)("strong",{children:h.title}),(0,p.jsxs)("small",{children:[h.chars," chars \xB7 ",h.chunks," ",n("kb.chunks")]})]}),(0,p.jsx)("button",{className:"dify-btn is-ghost",type:"button",onClick:()=>{kp(h.id)},disabled:Te!==null,children:n("kb.docDelete")})]},h.id))}),(0,p.jsx)("div",{className:"dify-kb-section-title",children:n("kb.addDoc")}),(0,p.jsxs)("div",{className:"dify-kb-form",children:[(0,p.jsxs)("div",{className:"dify-kb-form-tools",children:[(0,p.jsx)("input",{ref:Or,type:"file",accept:".txt,.md,.markdown,.json,.csv,.log",style:{display:"none"},onChange:h=>{vp(h)}}),(0,p.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>Or.current?.click(),disabled:Te!==null,children:n("kb.pickFile")}),(0,p.jsx)("span",{children:n("kb.pickFileHint")})]}),(0,p.jsx)("input",{value:So,onChange:h=>No(h.target.value),placeholder:n("kb.docTitlePlaceholder"),"aria-label":n("kb.docTitle")}),(0,p.jsx)("textarea",{value:_o,onChange:h=>Eo(h.target.value),placeholder:n("kb.docTextPlaceholder"),"aria-label":n("kb.docText"),rows:5}),(0,p.jsx)("button",{className:"dify-btn is-primary",type:"button",onClick:()=>{xp()},disabled:Te!==null,children:n("kb.docAdd")})]}),(0,p.jsx)("div",{className:"dify-kb-section-title",children:n("kb.testTitle")}),(0,p.jsxs)("div",{className:"dify-kb-query",children:[(0,p.jsx)("input",{value:Co,onChange:h=>Ns(h.target.value),placeholder:n("kb.queryPlaceholder"),"aria-label":n("kb.query")}),(0,p.jsxs)("label",{className:"dify-kb-topk",children:[(0,p.jsx)("span",{children:n("kb.topK")}),(0,p.jsx)("input",{type:"number",min:1,max:10,value:Mo,onChange:h=>_s(Number(h.target.value)||3),"aria-label":n("kb.topK")})]}),(0,p.jsx)("button",{className:"dify-btn is-primary",type:"button",onClick:()=>{Sp()},disabled:Te!==null,children:n(Te==="query"?"kb.searching":"kb.search")})]}),Nt&&(0,p.jsxs)("div",{className:"dify-kb-results",ref:Dr,children:[(0,p.jsxs)("div",{className:"dify-kb-result-meta",children:[Nt.totalChunks," ",n("kb.totalChunks")," \xB7 Top ",Nt.topK," \xB7 ",Nt.tookMs," ms"]}),Nt.hits.length===0?(0,p.jsx)("div",{className:"dify-run-empty",children:n("kb.noHits")}):Nt.hits.map((h,C)=>(0,p.jsxs)("div",{className:"dify-kb-hit",children:[(0,p.jsxs)("div",{className:"dify-kb-hit-head",children:[(0,p.jsxs)("span",{className:"dify-kb-hit-rank",children:["#",C+1]}),(0,p.jsx)("strong",{children:h.title}),(0,p.jsxs)("span",{className:"dify-kb-hit-meta",children:["chunk ",h.chunkIndex+1," \xB7 ",n("kb.score")," ",h.score.toFixed(3)]})]}),(0,p.jsx)("div",{className:"dify-kb-hit-text",children:h.text})]},`${h.documentId}-${h.chunkIndex}-${C}`))]})]}):(0,p.jsx)("div",{className:"dify-run-empty",children:n("kb.selectHint")})})]})]})]})}),ne&&Re&&W&&(0,p.jsx)("div",{className:"dify-monitor-backdrop",role:"presentation",onClick:Lo,children:(0,p.jsxs)("div",{className:"dify-single",role:"dialog","aria-modal":"true","aria-label":n("single.title"),onClick:h=>h.stopPropagation(),children:[(0,p.jsxs)("div",{className:"dify-monitor-head",children:[(0,p.jsxs)("div",{className:"dify-monitor-titles",children:[(0,p.jsxs)("strong",{children:[n("single.title")," \xB7 ",W.title]}),(0,p.jsx)("span",{children:n("single.desc")})]}),(0,p.jsx)("span",{className:"dify-monitor-head-actions",children:(0,p.jsx)("button",{className:"dify-btn is-ghost",type:"button",onClick:Lo,children:n("single.cancel")})})]}),(0,p.jsxs)("div",{className:"dify-single-body",children:[(0,p.jsxs)("label",{className:"dify-field",children:[(0,p.jsx)("span",{children:n("single.input")}),(0,p.jsx)("textarea",{value:de,onChange:h=>me(h.target.value),rows:5,placeholder:"{{input}}"})]}),(0,p.jsx)("p",{className:"dify-inspector-hint",children:n("single.note")}),(0,p.jsx)("div",{className:"dify-single-actions",children:(0,p.jsx)("button",{className:"dify-btn is-primary",type:"button",onClick:mp,disabled:y!==null,children:n("single.run")})})]})]})})]})}function hp(){return(0,p.jsxs)("svg",{viewBox:"0 0 20 20",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"1.4","aria-hidden":"true",children:[(0,p.jsx)("rect",{x:"2.2",y:"7.2",width:"5.6",height:"5.6",rx:"1.6"}),(0,p.jsx)("rect",{x:"12.2",y:"2.6",width:"5.6",height:"5.6",rx:"1.6"}),(0,p.jsx)("rect",{x:"12.2",y:"11.8",width:"5.6",height:"5.6",rx:"1.6"}),(0,p.jsx)("path",{d:"M7.8 10h1.6c1.1 0 1.6-.5 1.6-1.6V5.4h1.2M9.4 10h1.6c1.1 0 1.6.5 1.6 1.6v2.9h-0.4",strokeLinecap:"round",strokeLinejoin:"round"})]})}var Nx=["slots","locale"];function _x(e){let t=e.locale;e.effect(()=>t.register(Nr,{zh:$l,en:yx}),"dify-studio: locale dictionaries"),e.effect(()=>{let r=document.createElement("style");return r.dataset.plugin="dsh-dify-studio",r.textContent=`${tp}
${np}`,document.head.appendChild(r),()=>{r.remove()}},"dify-studio: styles");let n=t.bind(Nr),o=()=>(0,p.jsx)(Ol,{children:(0,p.jsx)(pp,{locale:t})});e.slots.inject("main",()=>e.slots.register({name:"main",key:Pl,locale:Nr},o)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:Pl,order:20,locale:Nr,label:()=>n("panel")},hp))}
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
