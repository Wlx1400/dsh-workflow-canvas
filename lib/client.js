var module = { exports: {} }; var exports = module.exports;Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
window.__ModuleLoader__.load({ id: "dsh-workflow-canvas", factory: (require) => {
"use strict";var Xp=Object.create;var Do=Object.defineProperty;var Gp=Object.getOwnPropertyDescriptor;var Zp=Object.getOwnPropertyNames;var Jp=Object.getPrototypeOf,Qp=Object.prototype.hasOwnProperty;var eh=(e,t,n)=>t in e?Do(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var jr=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),th=(e,t)=>{for(var n in t)Do(e,n,{get:t[n],enumerable:!0})},Xl=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Zp(t))!Qp.call(e,r)&&r!==n&&Do(e,r,{get:()=>t[r],enumerable:!(o=Gp(t,r))||o.enumerable});return e};var qi=(e,t,n)=>(n=e!=null?Xp(Jp(e)):{},Xl(t||!e||!e.__esModule?Do(n,"default",{value:e,enumerable:!0}):n,e)),nh=e=>Xl(Do({},"__esModule",{value:!0}),e);var ji=(e,t,n)=>eh(e,typeof t!="symbol"?t+"":t,n);var $d=jr(Pd=>{"use strict";var yo=require("react");function Gy(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Zy=typeof Object.is=="function"?Object.is:Gy,Jy=yo.useState,Qy=yo.useEffect,eb=yo.useLayoutEffect,tb=yo.useDebugValue;function nb(e,t){var n=t(),o=Jy({inst:{value:n,getSnapshot:t}}),r=o[0].inst,s=o[1];return eb(function(){r.value=n,r.getSnapshot=t,Ol(r)&&s({inst:r})},[e,n,t]),Qy(function(){return Ol(r)&&s({inst:r}),e(function(){Ol(r)&&s({inst:r})})},[e]),tb(n),n}function Ol(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Zy(e,n)}catch{return!0}}function ob(e,t){return t()}var rb=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?ob:nb;Pd.useSyncExternalStore=yo.useSyncExternalStore!==void 0?yo.useSyncExternalStore:rb});var Ld=jr((RE,Rd)=>{"use strict";Rd.exports=$d()});var zd=jr(Hd=>{"use strict";var hi=require("react"),sb=Ld();function ib(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ab=typeof Object.is=="function"?Object.is:ib,lb=sb.useSyncExternalStore,cb=hi.useRef,ub=hi.useEffect,db=hi.useMemo,fb=hi.useDebugValue;Hd.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var s=cb(null);if(s.current===null){var i={hasValue:!1,value:null};s.current=i}else i=s.current;s=db(function(){function l(g){if(!c){if(c=!0,f=g,g=o(g),r!==void 0&&i.hasValue){var b=i.value;if(r(b,g))return p=b}return p=g}if(b=p,ab(f,g))return b;var m=o(g);return r!==void 0&&r(b,m)?(f=g,b):(f=g,p=m)}var c=!1,f,p,u=n===void 0?null:n;return[function(){return l(t())},u===null?void 0:function(){return l(u())}]},[t,n,o,r]);var a=lb(e,s[0],s[1]);return ub(function(){i.hasValue=!0,i.value=a},[a]),fb(a),a}});var Fd=jr((HE,Bd)=>{"use strict";Bd.exports=zd()});var Gv={};th(Gv,{PANEL_ID:()=>Fl,StudioIcon:()=>_p,StudioNodeView:()=>ct,StudioPage:()=>Np,apply:()=>Xv,inject:()=>Yv,nodeTypes:()=>Sp});module.exports=nh(Gv);var H=qi(require("react"),1);var Ur=Symbol.for("yaml.alias"),Wr=Symbol.for("yaml.document"),ft=Symbol.for("yaml.map"),Ui=Symbol.for("yaml.pair"),Qe=Symbol.for("yaml.scalar"),Bt=Symbol.for("yaml.seq"),je=Symbol.for("yaml.node.type"),pt=e=>!!e&&typeof e=="object"&&e[je]===Ur,Mt=e=>!!e&&typeof e=="object"&&e[je]===Wr,ht=e=>!!e&&typeof e=="object"&&e[je]===ft,ge=e=>!!e&&typeof e=="object"&&e[je]===Ui,fe=e=>!!e&&typeof e=="object"&&e[je]===Qe,mt=e=>!!e&&typeof e=="object"&&e[je]===Bt;function ve(e){if(e&&typeof e=="object")switch(e[je]){case ft:case Bt:return!0}return!1}function ye(e){if(e&&typeof e=="object")switch(e[je]){case Ur:case ft:case Qe:case Bt:return!0}return!1}var Yr=e=>(fe(e)||ve(e))&&!!e.anchor;var Xe=Symbol("break visit"),Gl=Symbol("skip children"),At=Symbol("remove node");function Tt(e,t){let n=Zl(t);Mt(e)?Vn(null,e.contents,n,Object.freeze([e]))===At&&(e.contents=null):Vn(null,e,n,Object.freeze([]))}Tt.BREAK=Xe;Tt.SKIP=Gl;Tt.REMOVE=At;function Vn(e,t,n,o){let r=Jl(e,t,n,o);if(ye(r)||ge(r))return Ql(e,o,r),Vn(e,r,n,o);if(typeof r!="symbol"){if(ve(t)){o=Object.freeze(o.concat(t));for(let s=0;s<t.items.length;++s){let i=Vn(s,t.items[s],n,o);if(typeof i=="number")s=i-1;else{if(i===Xe)return Xe;i===At&&(t.items.splice(s,1),s-=1)}}}else if(ge(t)){o=Object.freeze(o.concat(t));let s=Vn("key",t.key,n,o);if(s===Xe)return Xe;s===At&&(t.key=null);let i=Vn("value",t.value,n,o);if(i===Xe)return Xe;i===At&&(t.value=null)}}return r}async function Xr(e,t){let n=Zl(t);Mt(e)?await Kn(null,e.contents,n,Object.freeze([e]))===At&&(e.contents=null):await Kn(null,e,n,Object.freeze([]))}Xr.BREAK=Xe;Xr.SKIP=Gl;Xr.REMOVE=At;async function Kn(e,t,n,o){let r=await Jl(e,t,n,o);if(ye(r)||ge(r))return Ql(e,o,r),Kn(e,r,n,o);if(typeof r!="symbol"){if(ve(t)){o=Object.freeze(o.concat(t));for(let s=0;s<t.items.length;++s){let i=await Kn(s,t.items[s],n,o);if(typeof i=="number")s=i-1;else{if(i===Xe)return Xe;i===At&&(t.items.splice(s,1),s-=1)}}}else if(ge(t)){o=Object.freeze(o.concat(t));let s=await Kn("key",t.key,n,o);if(s===Xe)return Xe;s===At&&(t.key=null);let i=await Kn("value",t.value,n,o);if(i===Xe)return Xe;i===At&&(t.value=null)}}return r}function Zl(e){return typeof e=="object"&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function Jl(e,t,n,o){if(typeof n=="function")return n(e,t,o);if(ht(t))return n.Map?.(e,t,o);if(mt(t))return n.Seq?.(e,t,o);if(ge(t))return n.Pair?.(e,t,o);if(fe(t))return n.Scalar?.(e,t,o);if(pt(t))return n.Alias?.(e,t,o)}function Ql(e,t,n){let o=t[t.length-1];if(ve(o))o.items[e]=n;else if(ge(o))e==="key"?o.key=n:o.value=n;else if(Mt(o))o.contents=n;else{let r=pt(o)?"alias":"scalar";throw new Error(`Cannot replace node with ${r} parent`)}}var oh={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},rh=e=>e.replace(/[!,[\]{}]/g,t=>oh[t]),It=class e{constructor(t,n){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,t),this.tags=Object.assign({},e.defaultTags,n)}clone(){let t=new e(this.yaml,this.tags);return t.docStart=this.docStart,t}atDocument(){let t=new e(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},e.defaultTags);break}return t}add(t,n){this.atNextDocument&&(this.yaml={explicit:e.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},e.defaultTags),this.atNextDocument=!1);let o=t.trim().split(/[ \t]+/),r=o.shift();switch(r){case"%TAG":{if(o.length!==2&&(n(0,"%TAG directive should contain exactly two parts"),o.length<2))return!1;let[s,i]=o;return this.tags[s]=i,!0}case"%YAML":{if(this.yaml.explicit=!0,o.length!==1)return n(0,"%YAML directive should contain exactly one part"),!1;let[s]=o;if(s==="1.1"||s==="1.2")return this.yaml.version=s,!0;{let i=/^\d+\.\d+$/.test(s);return n(6,`Unsupported YAML version ${s}`,i),!1}}default:return n(0,`Unknown directive ${r}`,!0),!1}}tagName(t,n){if(t==="!")return"!";if(t[0]!=="!")return n(`Not a valid tag: ${t}`),null;if(t[1]==="<"){let i=t.slice(2,-1);return i==="!"||i==="!!"?(n(`Verbatim tags aren't resolved, so ${t} is invalid.`),null):(t[t.length-1]!==">"&&n("Verbatim tags must end with a >"),i)}let[,o,r]=t.match(/^(.*!)([^!]*)$/s);r||n(`The ${t} tag has no suffix`);let s=this.tags[o];if(s)try{return s+decodeURIComponent(r)}catch(i){return n(String(i)),null}return o==="!"?t:(n(`Could not resolve tag: ${t}`),null)}tagString(t){for(let[n,o]of Object.entries(this.tags))if(t.startsWith(o))return n+rh(t.substring(o.length));return t[0]==="!"?t:`!<${t}>`}toString(t){let n=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],o=Object.entries(this.tags),r;if(t&&o.length>0&&ye(t.contents)){let s={};Tt(t.contents,(i,a)=>{ye(a)&&a.tag&&(s[a.tag]=!0)}),r=Object.keys(s)}else r=[];for(let[s,i]of o)s==="!!"&&i==="tag:yaml.org,2002:"||(!t||r.some(a=>a.startsWith(i)))&&n.push(`%TAG ${s} ${i}`);return n.join(`
`)}};It.defaultYaml={explicit:!1,version:"1.2"};It.defaultTags={"!!":"tag:yaml.org,2002:"};function Gr(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let n=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw new Error(n)}return!0}function Wi(e){let t=new Set;return Tt(e,{Value(n,o){o.anchor&&t.add(o.anchor)}}),t}function Yi(e,t){for(let n=1;;++n){let o=`${e}${n}`;if(!t.has(o))return o}}function ec(e,t){let n=[],o=new Map,r=null;return{onAnchor:s=>{n.push(s),r??(r=Wi(e));let i=Yi(t,r);return r.add(i),i},setAnchors:()=>{for(let s of n){let i=o.get(s);if(typeof i=="object"&&i.anchor&&(fe(i.node)||ve(i.node)))i.node.anchor=i.anchor;else{let a=new Error("Failed to resolve repeated object (this should not happen)");throw a.source=s,a}}},sourceObjects:o}}function Qt(e,t,n,o){if(o&&typeof o=="object")if(Array.isArray(o))for(let r=0,s=o.length;r<s;++r){let i=o[r],a=Qt(e,o,String(r),i);a===void 0?delete o[r]:a!==i&&(o[r]=a)}else if(o instanceof Map)for(let r of Array.from(o.keys())){let s=o.get(r),i=Qt(e,o,r,s);i===void 0?o.delete(r):i!==s&&o.set(r,i)}else if(o instanceof Set)for(let r of Array.from(o)){let s=Qt(e,o,r,r);s===void 0?o.delete(r):s!==r&&(o.delete(r),o.add(s))}else for(let[r,s]of Object.entries(o)){let i=Qt(e,o,r,s);i===void 0?delete o[r]:i!==s&&(o[r]=i)}return e.call(t,n,o)}function $e(e,t,n){if(Array.isArray(e))return e.map((o,r)=>$e(o,String(r),n));if(e&&typeof e.toJSON=="function"){if(!n||!Yr(e))return e.toJSON(t,n);let o={aliasCount:0,count:1,res:void 0};n.anchors.set(e,o),n.onCreate=s=>{o.res=s,delete n.onCreate};let r=e.toJSON(t,n);return n.onCreate&&n.onCreate(r),r}return typeof e=="bigint"&&!n?.keep?Number(e):e}var en=class{constructor(t){Object.defineProperty(this,je,{value:t})}clone(){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(t.range=this.range.slice()),t}toJS(t,{mapAsMap:n,maxAliasCount:o,onAnchor:r,reviver:s}={}){if(!Mt(t))throw new TypeError("A document argument is required");let i={anchors:new Map,doc:t,keep:!0,mapAsMap:n===!0,mapKeyWarned:!1,maxAliasCount:typeof o=="number"?o:100},a=$e(this,"",i);if(typeof r=="function")for(let{count:l,res:c}of i.anchors.values())r(c,l);return typeof s=="function"?Qt(s,{"":a},"",a):a}};var Ft=class extends en{constructor(t){super(Ur),this.source=t,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(t,n){if(n?.maxAliasCount===0)throw new ReferenceError("Alias resolution is disabled");let o;n?.aliasResolveCache?o=n.aliasResolveCache:(o=[],Tt(t,{Node:(s,i)=>{(pt(i)||Yr(i))&&o.push(i)}}),n&&(n.aliasResolveCache=o));let r;for(let s of o){if(s===this)break;s.anchor===this.source&&(r=s)}if(r&&n){let{anchors:s,doc:i,maxAliasCount:a}=n,l=s.get(r);if(l||($e(r,null,n),l=s.get(r)),l?.res===void 0){let c="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(c)}if(a>=0&&(l.count+=1,l.aliasCount===0&&(l.aliasCount=Zr(i,r,s)),l.count*l.aliasCount>a)){let c="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(c)}}return r}toJSON(t,n){if(!n)return{source:this.source};let o=this.resolve(n.doc,n);if(!o){let r=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(r)}return n.anchors.get(o).res}toString(t,n,o){let r=`*${this.source}`;if(t){if(Gr(this.source),t.options.verifyAliasOrder&&!t.anchors.has(this.source)){let s=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(s)}if(t.implicitKey)return`${r} `}return r}};function Zr(e,t,n){if(pt(t)){let o=t.resolve(e),r=n&&o&&n.get(o);return r?r.count*r.aliasCount:0}else if(ve(t)){let o=0;for(let r of t.items){let s=Zr(e,r,n);s>o&&(o=s)}return o}else if(ge(t)){let o=Zr(e,t.key,n),r=Zr(e,t.value,n);return Math.max(o,r)}return 1}var Jr=e=>!e||typeof e!="function"&&typeof e!="object",J=class extends en{constructor(t){super(Qe),this.value=t}toJSON(t,n){return n?.keep?this.value:$e(this.value,t,n)}toString(){return String(this.value)}};J.BLOCK_FOLDED="BLOCK_FOLDED";J.BLOCK_LITERAL="BLOCK_LITERAL";J.PLAIN="PLAIN";J.QUOTE_DOUBLE="QUOTE_DOUBLE";J.QUOTE_SINGLE="QUOTE_SINGLE";var sh="tag:yaml.org,2002:";function ih(e,t,n){if(t){let o=n.filter(s=>s.tag===t),r=o.find(s=>!s.format)??o[0];if(!r)throw new Error(`Tag ${t} not found`);return r}return n.find(o=>o.identify?.(e)&&!o.format)}function Vt(e,t,n){if(Mt(e)&&(e=e.contents),ye(e))return e;if(ge(e)){let p=n.schema[ft].createNode?.(n.schema,null,n);return p.items.push(e),p}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<"u"&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:o,onAnchor:r,onTagObj:s,schema:i,sourceObjects:a}=n,l;if(o&&e&&typeof e=="object"){if(l=a.get(e),l)return l.anchor??(l.anchor=r(e)),new Ft(l.anchor);l={anchor:null,node:null},a.set(e,l)}t?.startsWith("!!")&&(t=sh+t.slice(2));let c=ih(e,t,i.tags);if(!c){if(e&&typeof e.toJSON=="function"&&(e=e.toJSON()),!e||typeof e!="object"){let p=new J(e);return l&&(l.node=p),p}c=e instanceof Map?i[ft]:Symbol.iterator in Object(e)?i[Bt]:i[ft]}s&&(s(c),delete n.onTagObj);let f=c?.createNode?c.createNode(n.schema,e,n):typeof c?.nodeClass?.from=="function"?c.nodeClass.from(n.schema,e,n):new J(e);return t?f.tag=t:c.default||(f.tag=c.tag),l&&(l.node=f),f}function Po(e,t,n){let o=n;for(let r=t.length-1;r>=0;--r){let s=t[r];if(typeof s=="number"&&Number.isInteger(s)&&s>=0){let i=[];i[s]=o,o=i}else o=new Map([[s,o]])}return Vt(o,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:e,sourceObjects:new Map})}var jn=e=>e==null||typeof e=="object"&&!!e[Symbol.iterator]().next().done,qn=class extends en{constructor(t,n){super(t),Object.defineProperty(this,"schema",{value:n,configurable:!0,enumerable:!1,writable:!0})}clone(t){let n=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return t&&(n.schema=t),n.items=n.items.map(o=>ye(o)||ge(o)?o.clone(t):o),this.range&&(n.range=this.range.slice()),n}addIn(t,n){if(jn(t))this.add(n);else{let[o,...r]=t,s=this.get(o,!0);if(ve(s))s.addIn(r,n);else if(s===void 0&&this.schema)this.set(o,Po(this.schema,r,n));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}deleteIn(t){let[n,...o]=t;if(o.length===0)return this.delete(n);let r=this.get(n,!0);if(ve(r))return r.deleteIn(o);throw new Error(`Expected YAML collection at ${n}. Remaining path: ${o}`)}getIn(t,n){let[o,...r]=t,s=this.get(o,!0);return r.length===0?!n&&fe(s)?s.value:s:ve(s)?s.getIn(r,n):void 0}hasAllNullValues(t){return this.items.every(n=>{if(!ge(n))return!1;let o=n.value;return o==null||t&&fe(o)&&o.value==null&&!o.commentBefore&&!o.comment&&!o.tag})}hasIn(t){let[n,...o]=t;if(o.length===0)return this.has(n);let r=this.get(n,!0);return ve(r)?r.hasIn(o):!1}setIn(t,n){let[o,...r]=t;if(r.length===0)this.set(o,n);else{let s=this.get(o,!0);if(ve(s))s.setIn(r,n);else if(s===void 0&&this.schema)this.set(o,Po(this.schema,r,n));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}};var tc=e=>e.replace(/^(?!$)(?: $)?/gm,"#");function st(e,t){return/^\n+$/.test(e)?e.substring(1):t?e.replace(/^(?! *$)/gm,t):e}var Ot=(e,t,n)=>e.endsWith(`
`)?st(n,t):n.includes(`
`)?`
`+st(n,t):(e.endsWith(" ")?"":" ")+n;var Xi="flow",Qr="block",$o="quoted";function Ro(e,t,n="flow",{indentAtStart:o,lineWidth:r=80,minContentWidth:s=20,onFold:i,onOverflow:a}={}){if(!r||r<0)return e;r<s&&(s=0);let l=Math.max(1+s,1+r-t.length);if(e.length<=l)return e;let c=[],f={},p=r-t.length;typeof o=="number"&&(o>r-Math.max(2,s)?c.push(0):p=r-o);let u,g,b=!1,m=-1,y=-1,v=-1;n===Qr&&(m=nc(e,m,t.length),m!==-1&&(p=m+l));for(let w;w=e[m+=1];){if(n===$o&&w==="\\"){switch(y=m,e[m+1]){case"x":m+=3;break;case"u":m+=5;break;case"U":m+=9;break;default:m+=1}v=m}if(w===`
`)n===Qr&&(m=nc(e,m,t.length)),p=m+t.length+l,u=void 0;else{if(w===" "&&g&&g!==" "&&g!==`
`&&g!=="	"){let x=e[m+1];x&&x!==" "&&x!==`
`&&x!=="	"&&(u=m)}if(m>=p)if(u)c.push(u),p=u+l,u=void 0;else if(n===$o){for(;g===" "||g==="	";)g=w,w=e[m+=1],b=!0;let x=m>v+1?m-2:y-1;if(f[x])return e;c.push(x),f[x]=!0,p=x+l,u=void 0}else b=!0}g=w}if(b&&a&&a(),c.length===0)return e;i&&i();let k=e.slice(0,c[0]);for(let w=0;w<c.length;++w){let x=c[w],_=c[w+1]||e.length;x===0?k=`
${t}${e.slice(0,_)}`:(n===$o&&f[x]&&(k+=`${e[x]}\\`),k+=`
${t}${e.slice(x+1,_)}`)}return k}function nc(e,t,n){let o=t,r=t+1,s=e[r];for(;s===" "||s==="	";)if(t<r+n)s=e[++t];else{do s=e[++t];while(s&&s!==`
`);o=t,r=t+1,s=e[r]}return o}var ts=(e,t)=>({indentAtStart:t?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),ns=e=>/^(%|---|\.\.\.)/m.test(e);function ah(e,t,n){if(!t||t<0)return!1;let o=t-n,r=e.length;if(r<=o)return!1;for(let s=0,i=0;s<r;++s)if(e[s]===`
`){if(s-i>o)return!0;if(i=s+1,r-i<=o)return!1}return!0}function Lo(e,t){let n=JSON.stringify(e);if(t.options.doubleQuotedAsJSON)return n;let{implicitKey:o}=t,r=t.options.doubleQuotedMinMultiLineLength,s=t.indent||(ns(e)?"  ":""),i="",a=0;for(let l=0,c=n[l];c;c=n[++l])if(c===" "&&n[l+1]==="\\"&&n[l+2]==="n"&&(i+=n.slice(a,l)+"\\ ",l+=1,a=l,c="\\"),c==="\\")switch(n[l+1]){case"u":{i+=n.slice(a,l);let f=n.substr(l+2,4);switch(f){case"0000":i+="\\0";break;case"0007":i+="\\a";break;case"000b":i+="\\v";break;case"001b":i+="\\e";break;case"0085":i+="\\N";break;case"00a0":i+="\\_";break;case"2028":i+="\\L";break;case"2029":i+="\\P";break;default:f.substr(0,2)==="00"?i+="\\x"+f.substr(2):i+=n.substr(l,6)}l+=5,a=l+1}break;case"n":if(o||n[l+2]==='"'||n.length<r)l+=1;else{for(i+=n.slice(a,l)+`

`;n[l+2]==="\\"&&n[l+3]==="n"&&n[l+4]!=='"';)i+=`
`,l+=2;i+=s,n[l+2]===" "&&(i+="\\"),l+=1,a=l+1}break;default:l+=1}return i=a?i+n.slice(a):n,o?i:Ro(i,s,$o,ts(t,!1))}function Gi(e,t){if(t.options.singleQuote===!1||t.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return Lo(e,t);let n=t.indent||(ns(e)?"  ":""),o="'"+e.replace(/'/g,"''").replace(/\n+/g,`$&
${n}`)+"'";return t.implicitKey?o:Ro(o,n,Xi,ts(t,!1))}function Un(e,t){let{singleQuote:n}=t.options,o;if(n===!1)o=Lo;else{let r=e.includes('"'),s=e.includes("'");r&&!s?o=Gi:s&&!r?o=Lo:o=n?Gi:Lo}return o(e,t)}var Zi;try{Zi=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{Zi=/\n+(?!\n|$)/g}function es({comment:e,type:t,value:n},o,r,s){let{blockQuote:i,commentString:a,lineWidth:l}=o.options;if(!i||/\n[\t ]+$/.test(n))return Un(n,o);let c=o.indent||(o.forceBlockIndent||ns(n)?"  ":""),f=i==="literal"?!0:i==="folded"||t===J.BLOCK_FOLDED?!1:t===J.BLOCK_LITERAL?!0:!ah(n,l,c.length);if(!n)return f?`|
`:`>
`;let p,u;for(u=n.length;u>0;--u){let _=n[u-1];if(_!==`
`&&_!=="	"&&_!==" ")break}let g=n.substring(u),b=g.indexOf(`
`);b===-1?p="-":n===g||b!==g.length-1?(p="+",s&&s()):p="",g&&(n=n.slice(0,-g.length),g[g.length-1]===`
`&&(g=g.slice(0,-1)),g=g.replace(Zi,`$&${c}`));let m=!1,y,v=-1;for(y=0;y<n.length;++y){let _=n[y];if(_===" ")m=!0;else if(_===`
`)v=y;else break}let k=n.substring(0,v<y?v+1:y);k&&(n=n.substring(k.length),k=k.replace(/\n+/g,`$&${c}`));let x=(m?c?"2":"1":"")+p;if(e&&(x+=" "+a(e.replace(/ ?[\r\n]+/g," ")),r&&r()),!f){let _=n.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${c}`),N=!1,M=ts(o,!0);i!=="folded"&&t!==J.BLOCK_FOLDED&&(M.onOverflow=()=>{N=!0});let C=Ro(`${k}${_}${g}`,c,Qr,M);if(!N)return`>${x}
${c}${C}`}return n=n.replace(/\n+/g,`$&${c}`),`|${x}
${c}${k}${n}${g}`}function lh(e,t,n,o){let{type:r,value:s}=e,{actualString:i,implicitKey:a,indent:l,indentStep:c,inFlow:f}=t;if(a&&s.includes(`
`)||f&&/[[\]{},]/.test(s))return Un(s,t);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(s))return a||f||!s.includes(`
`)?Un(s,t):es(e,t,n,o);if(!a&&!f&&r!==J.PLAIN&&s.includes(`
`))return es(e,t,n,o);if(ns(s)){if(l==="")return t.forceBlockIndent=!0,es(e,t,n,o);if(a&&l===c)return Un(s,t)}let p=s.replace(/\n+/g,`$&
${l}`);if(i){let u=m=>m.default&&m.tag!=="tag:yaml.org,2002:str"&&m.test?.test(p),{compat:g,tags:b}=t.doc.schema;if(b.some(u)||g?.some(u))return Un(s,t)}return a?p:Ro(p,l,Xi,ts(t,!1))}function vn(e,t,n,o){let{implicitKey:r,inFlow:s}=t,i=typeof e.value=="string"?e:Object.assign({},e,{value:String(e.value)}),{type:a}=e;a!==J.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(i.value)&&(a=J.QUOTE_DOUBLE);let l=f=>{switch(f){case J.BLOCK_FOLDED:case J.BLOCK_LITERAL:return r||s?Un(i.value,t):es(i,t,n,o);case J.QUOTE_DOUBLE:return Lo(i.value,t);case J.QUOTE_SINGLE:return Gi(i.value,t);case J.PLAIN:return lh(i,t,n,o);default:return null}},c=l(a);if(c===null){let{defaultKeyType:f,defaultStringType:p}=t.options,u=r&&f||p;if(c=l(u),c===null)throw new Error(`Unsupported default string type ${u}`)}return c}function os(e,t){let n=Object.assign({blockQuote:!0,commentString:tc,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},e.schema.toStringOptions,t),o;switch(n.collectionStyle){case"block":o=!1;break;case"flow":o=!0;break;default:o=null}return{anchors:new Set,doc:e,flowCollectionPadding:n.flowCollectionPadding?" ":"",indent:"",indentStep:typeof n.indent=="number"?" ".repeat(n.indent):"  ",inFlow:o,options:n}}function ch(e,t){if(t.tag){let r=e.filter(s=>s.tag===t.tag);if(r.length>0)return r.find(s=>s.format===t.format)??r[0]}let n,o;if(fe(t)){o=t.value;let r=e.filter(s=>s.identify?.(o));if(r.length>1){let s=r.filter(i=>i.test);s.length>0&&(r=s)}n=r.find(s=>s.format===t.format)??r.find(s=>!s.format)}else o=t,n=e.find(r=>r.nodeClass&&o instanceof r.nodeClass);if(!n){let r=o?.constructor?.name??(o===null?"null":typeof o);throw new Error(`Tag not resolved for ${r} value`)}return n}function uh(e,t,{anchors:n,doc:o}){if(!o.directives)return"";let r=[],s=(fe(e)||ve(e))&&e.anchor;s&&Gr(s)&&(n.add(s),r.push(`&${s}`));let i=e.tag??(t.default?null:t.tag);return i&&r.push(o.directives.tagString(i)),r.join(" ")}function Kt(e,t,n,o){if(ge(e))return e.toString(t,n,o);if(pt(e)){if(t.doc.directives)return e.toString(t);if(t.resolvedAliases?.has(e))throw new TypeError("Cannot stringify circular structure without alias nodes");t.resolvedAliases?t.resolvedAliases.add(e):t.resolvedAliases=new Set([e]),e=e.resolve(t.doc)}let r,s=ye(e)?e:t.doc.createNode(e,{onTagObj:l=>r=l});r??(r=ch(t.doc.schema.tags,s));let i=uh(s,r,t);i.length>0&&(t.indentAtStart=(t.indentAtStart??0)+i.length+1);let a=typeof r.stringify=="function"?r.stringify(s,t,n,o):fe(s)?vn(s,t,n,o):s.toString(t,n,o);return i?fe(s)||a[0]==="{"||a[0]==="["?`${i} ${a}`:`${i}
${t.indent}${a}`:a}function oc({key:e,value:t},n,o,r){let{allNullValues:s,doc:i,indent:a,indentStep:l,options:{commentString:c,indentSeq:f,simpleKeys:p}}=n,u=ye(e)&&e.comment||null;if(p){if(u)throw new Error("With simple keys, key nodes cannot have comments");if(ve(e)||!ye(e)&&typeof e=="object"){let M="With simple keys, collection cannot be used as a key value";throw new Error(M)}}let g=!p&&(!e||u&&t==null&&!n.inFlow||ve(e)||(fe(e)?e.type===J.BLOCK_FOLDED||e.type===J.BLOCK_LITERAL:typeof e=="object"));n=Object.assign({},n,{allNullValues:!1,implicitKey:!g&&(p||!s),indent:a+l});let b=!1,m=!1,y=Kt(e,n,()=>b=!0,()=>m=!0);if(!g&&!n.inFlow&&y.length>1024){if(p)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");g=!0}if(n.inFlow){if(s||t==null)return b&&o&&o(),y===""?"?":g?`? ${y}`:y}else if(s&&!p||t==null&&g)return y=`? ${y}`,u&&!b?y+=Ot(y,n.indent,c(u)):m&&r&&r(),y;b&&(u=null),g?(u&&(y+=Ot(y,n.indent,c(u))),y=`? ${y}
${a}:`):(y=`${y}:`,u&&(y+=Ot(y,n.indent,c(u))));let v,k,w;ye(t)?(v=!!t.spaceBefore,k=t.commentBefore,w=t.comment):(v=!1,k=null,w=null,t&&typeof t=="object"&&(t=i.createNode(t))),n.implicitKey=!1,!g&&!u&&fe(t)&&(n.indentAtStart=y.length+1),m=!1,!f&&l.length>=2&&!n.inFlow&&!g&&mt(t)&&!t.flow&&!t.tag&&!t.anchor&&(n.indent=n.indent.substring(2));let x=!1,_=Kt(t,n,()=>x=!0,()=>m=!0),N=" ";if(u||v||k){if(N=v?`
`:"",k){let M=c(k);N+=`
${st(M,n.indent)}`}_===""&&!n.inFlow?N===`
`&&w&&(N=`

`):N+=`
${n.indent}`}else if(!g&&ve(t)){let M=_[0],C=_.indexOf(`
`),A=C!==-1,j=n.inFlow??t.flow??t.items.length===0;if(A||!j){let z=!1;if(A&&(M==="&"||M==="!")){let F=_.indexOf(" ");M==="&"&&F!==-1&&F<C&&_[F+1]==="!"&&(F=_.indexOf(" ",F+1)),(F===-1||C<F)&&(z=!0)}z||(N=`
${n.indent}`)}}else(_===""||_[0]===`
`)&&(N="");return y+=N+_,n.inFlow?x&&o&&o():w&&!x?y+=Ot(y,n.indent,c(w)):m&&r&&r(),y}function rs(e,t){(e==="debug"||e==="warn")&&console.warn(t)}var ss="<<",gt={identify:e=>e===ss||typeof e=="symbol"&&e.description===ss,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new J(Symbol(ss)),{addToJSMap:Qi}),stringify:()=>ss},rc=(e,t)=>(gt.identify(t)||fe(t)&&(!t.type||t.type===J.PLAIN)&&gt.identify(t.value))&&e?.doc.schema.tags.some(n=>n.tag===gt.tag&&n.default);function Qi(e,t,n){let o=sc(e,n);if(mt(o))for(let r of o.items)Ji(e,t,r);else if(Array.isArray(o))for(let r of o)Ji(e,t,r);else Ji(e,t,o)}function Ji(e,t,n){let o=sc(e,n);if(!ht(o))throw new Error("Merge sources must be maps or map aliases");let r=o.toJSON(null,e,Map);for(let[s,i]of r)t instanceof Map?t.has(s)||t.set(s,i):t instanceof Set?t.add(s):Object.prototype.hasOwnProperty.call(t,s)||Object.defineProperty(t,s,{value:i,writable:!0,enumerable:!0,configurable:!0});return t}function sc(e,t){return e&&pt(t)?t.resolve(e.doc,e):t}function is(e,t,{key:n,value:o}){if(ye(n)&&n.addToJSMap)n.addToJSMap(e,t,o);else if(rc(e,n))Qi(e,t,o);else{let r=$e(n,"",e);if(t instanceof Map)t.set(r,$e(o,r,e));else if(t instanceof Set)t.add(r);else{let s=dh(n,r,e),i=$e(o,s,e);s in t?Object.defineProperty(t,s,{value:i,writable:!0,enumerable:!0,configurable:!0}):t[s]=i}}return t}function dh(e,t,n){if(t===null)return"";if(typeof t!="object")return String(t);if(ye(e)&&n?.doc){let o=os(n.doc,{});o.anchors=new Set;for(let s of n.anchors.keys())o.anchors.add(s.anchor);o.inFlow=!0,o.inStringifyKey=!0;let r=e.toString(o);if(!n.mapKeyWarned){let s=JSON.stringify(r);s.length>40&&(s=s.substring(0,36)+'..."'),rs(n.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${s}. Set mapAsMap: true to use object keys.`),n.mapKeyWarned=!0}return r}return JSON.stringify(t)}function Wn(e,t,n){let o=Vt(e,void 0,n),r=Vt(t,void 0,n);return new Me(o,r)}var Me=class e{constructor(t,n=null){Object.defineProperty(this,je,{value:Ui}),this.key=t,this.value=n}clone(t){let{key:n,value:o}=this;return ye(n)&&(n=n.clone(t)),ye(o)&&(o=o.clone(t)),new e(n,o)}toJSON(t,n){let o=n?.mapAsMap?new Map:{};return is(n,o,this)}toString(t,n,o){return t?.doc?oc(this,t,n,o):JSON.stringify(this)}};function ls(e,t,n){return(t.inFlow??e.flow?ph:fh)(e,t,n)}function fh({comment:e,items:t},n,{blockItemPrefix:o,flowChars:r,itemIndent:s,onChompKeep:i,onComment:a}){let{indent:l,options:{commentString:c}}=n,f=Object.assign({},n,{indent:s,type:null}),p=!1,u=[];for(let b=0;b<t.length;++b){let m=t[b],y=null;if(ye(m))!p&&m.spaceBefore&&u.push(""),as(n,u,m.commentBefore,p),m.comment&&(y=m.comment);else if(ge(m)){let k=ye(m.key)?m.key:null;k&&(!p&&k.spaceBefore&&u.push(""),as(n,u,k.commentBefore,p))}p=!1;let v=Kt(m,f,()=>y=null,()=>p=!0);y&&(v+=Ot(v,s,c(y))),p&&y&&(p=!1),u.push(o+v)}let g;if(u.length===0)g=r.start+r.end;else{g=u[0];for(let b=1;b<u.length;++b){let m=u[b];g+=m?`
${l}${m}`:`
`}}return e?(g+=`
`+st(c(e),l),a&&a()):p&&i&&i(),g}function ph({items:e},t,{flowChars:n,itemIndent:o}){let{indent:r,indentStep:s,flowCollectionPadding:i,options:{commentString:a}}=t;o+=s;let l=Object.assign({},t,{indent:o,inFlow:!0,type:null}),c=!1,f=0,p=[];for(let b=0;b<e.length;++b){let m=e[b],y=null;if(ye(m))m.spaceBefore&&p.push(""),as(t,p,m.commentBefore,!1),m.comment&&(y=m.comment);else if(ge(m)){let k=ye(m.key)?m.key:null;k&&(k.spaceBefore&&p.push(""),as(t,p,k.commentBefore,!1),k.comment&&(c=!0));let w=ye(m.value)?m.value:null;w?(w.comment&&(y=w.comment),w.commentBefore&&(c=!0)):m.value==null&&k?.comment&&(y=k.comment)}y&&(c=!0);let v=Kt(m,l,()=>y=null);c||(c=p.length>f||v.includes(`
`)),b<e.length-1?v+=",":t.options.trailingComma&&(t.options.lineWidth>0&&(c||(c=p.reduce((k,w)=>k+w.length+2,2)+(v.length+2)>t.options.lineWidth)),c&&(v+=",")),y&&(v+=Ot(v,o,a(y))),p.push(v),f=p.length}let{start:u,end:g}=n;if(p.length===0)return u+g;if(!c){let b=p.reduce((m,y)=>m+y.length+2,2);c=t.options.lineWidth>0&&b>t.options.lineWidth}if(c){let b=u;for(let m of p)b+=m?`
${s}${r}${m}`:`
`;return`${b}
${r}${g}`}else return`${u}${i}${p.join(" ")}${i}${g}`}function as({indent:e,options:{commentString:t}},n,o,r){if(o&&r&&(o=o.replace(/^\n+/,"")),o){let s=st(t(o),e);n.push(s.trimStart())}}function tn(e,t){let n=fe(t)?t.value:t;for(let o of e)if(ge(o)&&(o.key===t||o.key===n||fe(o.key)&&o.key.value===n))return o}var Oe=class extends qn{static get tagName(){return"tag:yaml.org,2002:map"}constructor(t){super(ft,t),this.items=[]}static from(t,n,o){let{keepUndefined:r,replacer:s}=o,i=new this(t),a=(l,c)=>{if(typeof s=="function")c=s.call(n,l,c);else if(Array.isArray(s)&&!s.includes(l))return;(c!==void 0||r)&&i.items.push(Wn(l,c,o))};if(n instanceof Map)for(let[l,c]of n)a(l,c);else if(n&&typeof n=="object")for(let l of Object.keys(n))a(l,n[l]);return typeof t.sortMapEntries=="function"&&i.items.sort(t.sortMapEntries),i}add(t,n){let o;ge(t)?o=t:!t||typeof t!="object"||!("key"in t)?o=new Me(t,t?.value):o=new Me(t.key,t.value);let r=tn(this.items,o.key),s=this.schema?.sortMapEntries;if(r){if(!n)throw new Error(`Key ${o.key} already set`);fe(r.value)&&Jr(o.value)?r.value.value=o.value:r.value=o.value}else if(s){let i=this.items.findIndex(a=>s(o,a)<0);i===-1?this.items.push(o):this.items.splice(i,0,o)}else this.items.push(o)}delete(t){let n=tn(this.items,t);return n?this.items.splice(this.items.indexOf(n),1).length>0:!1}get(t,n){let r=tn(this.items,t)?.value;return(!n&&fe(r)?r.value:r)??void 0}has(t){return!!tn(this.items,t)}set(t,n){this.add(new Me(t,n),!0)}toJSON(t,n,o){let r=o?new o:n?.mapAsMap?new Map:{};n?.onCreate&&n.onCreate(r);for(let s of this.items)is(n,r,s);return r}toString(t,n,o){if(!t)return JSON.stringify(this);for(let r of this.items)if(!ge(r))throw new Error(`Map items must all be pairs; found ${JSON.stringify(r)} instead`);return!t.allNullValues&&this.hasAllNullValues(!1)&&(t=Object.assign({},t,{allNullValues:!0})),ls(this,t,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:t.indent||"",onChompKeep:o,onComment:n})}};var wt={collection:"map",default:!0,nodeClass:Oe,tag:"tag:yaml.org,2002:map",resolve(e,t){return ht(e)||t("Expected a mapping for this tag"),e},createNode:(e,t,n)=>Oe.from(e,t,n)};var Fe=class extends qn{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(t){super(Bt,t),this.items=[]}add(t){this.items.push(t)}delete(t){let n=cs(t);return typeof n!="number"?!1:this.items.splice(n,1).length>0}get(t,n){let o=cs(t);if(typeof o!="number")return;let r=this.items[o];return!n&&fe(r)?r.value:r}has(t){let n=cs(t);return typeof n=="number"&&n<this.items.length}set(t,n){let o=cs(t);if(typeof o!="number")throw new Error(`Expected a valid index, not ${t}.`);let r=this.items[o];fe(r)&&Jr(n)?r.value=n:this.items[o]=n}toJSON(t,n){let o=[];n?.onCreate&&n.onCreate(o);let r=0;for(let s of this.items)o.push($e(s,String(r++),n));return o}toString(t,n,o){return t?ls(this,t,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(t.indent||"")+"  ",onChompKeep:o,onComment:n}):JSON.stringify(this)}static from(t,n,o){let{replacer:r}=o,s=new this(t);if(n&&Symbol.iterator in Object(n)){let i=0;for(let a of n){if(typeof r=="function"){let l=n instanceof Set?a:String(i++);a=r.call(n,l,a)}s.items.push(Vt(a,void 0,o))}}return s}};function cs(e){let t=fe(e)?e.value:e;return t&&typeof t=="string"&&(t=Number(t)),typeof t=="number"&&Number.isInteger(t)&&t>=0?t:null}var yt={collection:"seq",default:!0,nodeClass:Fe,tag:"tag:yaml.org,2002:seq",resolve(e,t){return mt(e)||t("Expected a sequence for this tag"),e},createNode:(e,t,n)=>Fe.from(e,t,n)};var nn={identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify(e,t,n,o){return t=Object.assign({actualString:!0},t),vn(e,t,n,o)}};var xn={identify:e=>e==null,createNode:()=>new J(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new J(null),stringify:({source:e},t)=>typeof e=="string"&&xn.test.test(e)?e:t.options.nullStr};var Ho={identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new J(e[0]==="t"||e[0]==="T"),stringify({source:e,value:t},n){if(e&&Ho.test.test(e)){let o=e[0]==="t"||e[0]==="T";if(t===o)return e}return t?n.options.trueStr:n.options.falseStr}};function Ve({format:e,minFractionDigits:t,tag:n,value:o}){if(typeof o=="bigint")return String(o);let r=typeof o=="number"?o:Number(o);if(!isFinite(r))return isNaN(r)?".nan":r<0?"-.inf":".inf";let s=Object.is(o,-0)?"-0":JSON.stringify(o);if(!e&&t&&(!n||n==="tag:yaml.org,2002:float")&&/^-?\d/.test(s)&&!s.includes("e")){let i=s.indexOf(".");i<0&&(i=s.length,s+=".");let a=t-(s.length-i-1);for(;a-- >0;)s+="0"}return s}var us={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Ve},ds={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():Ve(e)}},fs={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let t=new J(parseFloat(e)),n=e.indexOf(".");return n!==-1&&e[e.length-1]==="0"&&(t.minFractionDigits=e.length-n-1),t},stringify:Ve};var ps=e=>typeof e=="bigint"||Number.isInteger(e),ea=(e,t,n,{intAsBigInt:o})=>o?BigInt(e):parseInt(e.substring(t),n);function ic(e,t,n){let{value:o}=e;return ps(o)&&o>=0?n+o.toString(t):Ve(e)}var hs={identify:e=>ps(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(e,t,n)=>ea(e,2,8,n),stringify:e=>ic(e,8,"0o")},ms={identify:ps,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(e,t,n)=>ea(e,0,10,n),stringify:Ve},gs={identify:e=>ps(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(e,t,n)=>ea(e,2,16,n),stringify:e=>ic(e,16,"0x")};var ac=[wt,yt,nn,xn,Ho,hs,ms,gs,us,ds,fs];function lc(e){return typeof e=="bigint"||Number.isInteger(e)}var ws=({value:e})=>JSON.stringify(e),hh=[{identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify:ws},{identify:e=>e==null,createNode:()=>new J(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:ws},{identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:e=>e==="true",stringify:ws},{identify:lc,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,t,{intAsBigInt:n})=>n?BigInt(e):parseInt(e,10),stringify:({value:e})=>lc(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:ws}],mh={default:!0,tag:"",test:/^/,resolve(e,t){return t(`Unresolved plain scalar ${JSON.stringify(e)}`),e}},cc=[wt,yt].concat(hh,mh);var zo={identify:e=>e instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(e,t){if(typeof atob=="function"){let n=atob(e.replace(/[\n\r]/g,"")),o=new Uint8Array(n.length);for(let r=0;r<n.length;++r)o[r]=n.charCodeAt(r);return o}else return t("This environment does not support reading binary tags; either Buffer or atob is required"),e},stringify({comment:e,type:t,value:n},o,r,s){if(!n)return"";let i=n,a;if(typeof btoa=="function"){let l="";for(let c=0;c<i.length;++c)l+=String.fromCharCode(i[c]);a=btoa(l)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(t??(t=J.BLOCK_LITERAL),t!==J.QUOTE_DOUBLE){let l=Math.max(o.options.lineWidth-o.indent.length,o.options.minContentWidth),c=Math.ceil(a.length/l),f=new Array(c);for(let p=0,u=0;p<c;++p,u+=l)f[p]=a.substr(u,l);a=f.join(t===J.BLOCK_LITERAL?`
`:" ")}return vn({comment:e,type:t,value:a},o,r,s)}};function ta(e,t){if(mt(e))for(let n=0;n<e.items.length;++n){let o=e.items[n];if(!ge(o)){if(ht(o)){o.items.length>1&&t("Each pair must have its own sequence indicator");let r=o.items[0]||new Me(new J(null));if(o.commentBefore&&(r.key.commentBefore=r.key.commentBefore?`${o.commentBefore}
${r.key.commentBefore}`:o.commentBefore),o.comment){let s=r.value??r.key;s.comment=s.comment?`${o.comment}
${s.comment}`:o.comment}o=r}e.items[n]=ge(o)?o:new Me(o)}}else t("Expected a sequence for this tag");return e}function na(e,t,n){let{replacer:o}=n,r=new Fe(e);r.tag="tag:yaml.org,2002:pairs";let s=0;if(t&&Symbol.iterator in Object(t))for(let i of t){typeof o=="function"&&(i=o.call(t,String(s++),i));let a,l;if(Array.isArray(i))if(i.length===2)a=i[0],l=i[1];else throw new TypeError(`Expected [key, value] tuple: ${i}`);else if(i&&i instanceof Object){let c=Object.keys(i);if(c.length===1)a=c[0],l=i[a];else throw new TypeError(`Expected tuple with one key, not ${c.length} keys`)}else a=i;r.items.push(Wn(a,l,n))}return r}var Bo={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:ta,createNode:na};var Yn=class e extends Fe{constructor(){super(),this.add=Oe.prototype.add.bind(this),this.delete=Oe.prototype.delete.bind(this),this.get=Oe.prototype.get.bind(this),this.has=Oe.prototype.has.bind(this),this.set=Oe.prototype.set.bind(this),this.tag=e.tag}toJSON(t,n){if(!n)return super.toJSON(t);let o=new Map;n?.onCreate&&n.onCreate(o);for(let r of this.items){let s,i;if(ge(r)?(s=$e(r.key,"",n),i=$e(r.value,s,n)):s=$e(r,"",n),o.has(s))throw new Error("Ordered maps must not include duplicate keys");o.set(s,i)}return o}static from(t,n,o){let r=na(t,n,o),s=new this;return s.items=r.items,s}};Yn.tag="tag:yaml.org,2002:omap";var Fo={collection:"seq",identify:e=>e instanceof Map,nodeClass:Yn,default:!1,tag:"tag:yaml.org,2002:omap",resolve(e,t){let n=ta(e,t),o=[];for(let{key:r}of n.items)fe(r)&&(o.includes(r.value)?t(`Ordered maps must not include duplicate keys: ${r.value}`):o.push(r.value));return Object.assign(new Yn,n)},createNode:(e,t,n)=>Yn.from(e,t,n)};function uc({value:e,source:t},n){return t&&(e?oa:ra).test.test(t)?t:e?n.options.trueStr:n.options.falseStr}var oa={identify:e=>e===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new J(!0),stringify:uc},ra={identify:e=>e===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new J(!1),stringify:uc};var dc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Ve},fc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,"")),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():Ve(e)}},pc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let t=new J(parseFloat(e.replace(/_/g,""))),n=e.indexOf(".");if(n!==-1){let o=e.substring(n+1).replace(/_/g,"");o[o.length-1]==="0"&&(t.minFractionDigits=o.length)}return t},stringify:Ve};var Vo=e=>typeof e=="bigint"||Number.isInteger(e);function ys(e,t,n,{intAsBigInt:o}){let r=e[0];if((r==="-"||r==="+")&&(t+=1),e=e.substring(t).replace(/_/g,""),o){switch(n){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`;break}let i=BigInt(e);return r==="-"?BigInt(-1)*i:i}let s=parseInt(e,n);return r==="-"?-1*s:s}function sa(e,t,n){let{value:o}=e;if(Vo(o)){let r=o.toString(t);return o<0?"-"+n+r.substr(1):n+r}return Ve(e)}var hc={identify:Vo,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(e,t,n)=>ys(e,2,2,n),stringify:e=>sa(e,2,"0b")},mc={identify:Vo,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(e,t,n)=>ys(e,1,8,n),stringify:e=>sa(e,8,"0")},gc={identify:Vo,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,t,n)=>ys(e,0,10,n),stringify:Ve},wc={identify:Vo,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,t,n)=>ys(e,2,16,n),stringify:e=>sa(e,16,"0x")};var Xn=class e extends Oe{constructor(t){super(t),this.tag=e.tag}add(t){let n;ge(t)?n=t:t&&typeof t=="object"&&"key"in t&&"value"in t&&t.value===null?n=new Me(t.key,null):n=new Me(t,null),tn(this.items,n.key)||this.items.push(n)}get(t,n){let o=tn(this.items,t);return!n&&ge(o)?fe(o.key)?o.key.value:o.key:o}set(t,n){if(typeof n!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`);let o=tn(this.items,t);o&&!n?this.items.splice(this.items.indexOf(o),1):!o&&n&&this.items.push(new Me(t))}toJSON(t,n){return super.toJSON(t,n,Set)}toString(t,n,o){if(!t)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},t,{allNullValues:!0}),n,o);throw new Error("Set items must all have null values")}static from(t,n,o){let{replacer:r}=o,s=new this(t);if(n&&Symbol.iterator in Object(n))for(let i of n)typeof r=="function"&&(i=r.call(n,i,i)),s.items.push(Wn(i,null,o));return s}};Xn.tag="tag:yaml.org,2002:set";var Ko={collection:"map",identify:e=>e instanceof Set,nodeClass:Xn,default:!1,tag:"tag:yaml.org,2002:set",createNode:(e,t,n)=>Xn.from(e,t,n),resolve(e,t){if(ht(e)){if(e.hasAllNullValues(!0))return Object.assign(new Xn,e);t("Set items must all have null values")}else t("Expected a mapping for this tag");return e}};function ia(e,t){let n=e[0],o=n==="-"||n==="+"?e.substring(1):e,r=i=>t?BigInt(i):Number(i),s=o.replace(/_/g,"").split(":").reduce((i,a)=>i*r(60)+r(a),r(0));return n==="-"?r(-1)*s:s}function yc(e){let{value:t}=e,n=i=>i;if(typeof t=="bigint")n=i=>BigInt(i);else if(isNaN(t)||!isFinite(t))return Ve(e);let o="";t<0&&(o="-",t*=n(-1));let r=n(60),s=[t%r];return t<60?s.unshift(0):(t=(t-s[0])/r,s.unshift(t%r),t>=60&&(t=(t-s[0])/r,s.unshift(t))),o+s.map(i=>String(i).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}var bs={identify:e=>typeof e=="bigint"||Number.isInteger(e),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,t,{intAsBigInt:n})=>ia(e,n),stringify:yc},vs={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>ia(e,!1),stringify:yc},Gn={identify:e=>e instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(e){let t=e.match(Gn.test);if(!t)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");let[,n,o,r,s,i,a]=t.map(Number),l=t[7]?Number((t[7]+"00").substr(1,3)):0,c=Date.UTC(n,o-1,r,s||0,i||0,a||0,l),f=t[8];if(f&&f!=="Z"){let p=ia(f,!1);Math.abs(p)<30&&(p*=60),c-=6e4*p}return new Date(c)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,"")??""};var aa=[wt,yt,nn,xn,oa,ra,hc,mc,gc,wc,dc,fc,pc,zo,gt,Fo,Bo,Ko,bs,vs,Gn];var bc=new Map([["core",ac],["failsafe",[wt,yt,nn]],["json",cc],["yaml11",aa],["yaml-1.1",aa]]),vc={binary:zo,bool:Ho,float:fs,floatExp:ds,floatNaN:us,floatTime:vs,int:ms,intHex:gs,intOct:hs,intTime:bs,map:wt,merge:gt,null:xn,omap:Fo,pairs:Bo,seq:yt,set:Ko,timestamp:Gn},xc={"tag:yaml.org,2002:binary":zo,"tag:yaml.org,2002:merge":gt,"tag:yaml.org,2002:omap":Fo,"tag:yaml.org,2002:pairs":Bo,"tag:yaml.org,2002:set":Ko,"tag:yaml.org,2002:timestamp":Gn};function xs(e,t,n){let o=bc.get(t);if(o&&!e)return n&&!o.includes(gt)?o.concat(gt):o.slice();let r=o;if(!r)if(Array.isArray(e))r=[];else{let s=Array.from(bc.keys()).filter(i=>i!=="yaml11").map(i=>JSON.stringify(i)).join(", ");throw new Error(`Unknown schema "${t}"; use one of ${s} or define customTags array`)}if(Array.isArray(e))for(let s of e)r=r.concat(s);else typeof e=="function"&&(r=e(r.slice()));return n&&(r=r.concat(gt)),r.reduce((s,i)=>{let a=typeof i=="string"?vc[i]:i;if(!a){let l=JSON.stringify(i),c=Object.keys(vc).map(f=>JSON.stringify(f)).join(", ");throw new Error(`Unknown custom tag ${l}; use one of ${c}`)}return s.includes(a)||s.push(a),s},[])}var gh=(e,t)=>e.key<t.key?-1:e.key>t.key?1:0,qo=class e{constructor({compat:t,customTags:n,merge:o,resolveKnownTags:r,schema:s,sortMapEntries:i,toStringDefaults:a}){this.compat=Array.isArray(t)?xs(t,"compat"):t?xs(null,t):null,this.name=typeof s=="string"&&s||"core",this.knownTags=r?xc:{},this.tags=xs(n,this.name,o),this.toStringOptions=a??null,Object.defineProperty(this,ft,{value:wt}),Object.defineProperty(this,Qe,{value:nn}),Object.defineProperty(this,Bt,{value:yt}),this.sortMapEntries=typeof i=="function"?i:i===!0?gh:null}clone(){let t=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return t.tags=this.tags.slice(),t}};function kc(e,t){let n=[],o=t.directives===!0;if(t.directives!==!1&&e.directives){let l=e.directives.toString(e);l?(n.push(l),o=!0):e.directives.docStart&&(o=!0)}o&&n.push("---");let r=os(e,t),{commentString:s}=r.options;if(e.commentBefore){n.length!==1&&n.unshift("");let l=s(e.commentBefore);n.unshift(st(l,""))}let i=!1,a=null;if(e.contents){if(ye(e.contents)){if(e.contents.spaceBefore&&o&&n.push(""),e.contents.commentBefore){let f=s(e.contents.commentBefore);n.push(st(f,""))}r.forceBlockIndent=!!e.comment,a=e.contents.comment}let l=a?void 0:()=>i=!0,c=Kt(e.contents,r,()=>a=null,l);a&&(c+=Ot(c,"",s(a))),(c[0]==="|"||c[0]===">")&&n[n.length-1]==="---"?n[n.length-1]=`--- ${c}`:n.push(c)}else n.push(Kt(e.contents,r));if(e.directives?.docEnd)if(e.comment){let l=s(e.comment);l.includes(`
`)?(n.push("..."),n.push(st(l,""))):n.push(`... ${l}`)}else n.push("...");else{let l=e.comment;l&&i&&(l=l.replace(/^\n+/,"")),l&&((!i||a)&&n[n.length-1]!==""&&n.push(""),n.push(st(s(l),"")))}return n.join(`
`)+`
`}var on=class e{constructor(t,n,o){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,je,{value:Wr});let r=null;typeof n=="function"||Array.isArray(n)?r=n:o===void 0&&n&&(o=n,n=void 0);let s=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},o);this.options=s;let{version:i}=s;o?._directives?(this.directives=o._directives.atDocument(),this.directives.yaml.explicit&&(i=this.directives.yaml.version)):this.directives=new It({version:i}),this.setSchema(i,o),this.contents=t===void 0?null:this.createNode(t,r,o)}clone(){let t=Object.create(e.prototype,{[je]:{value:Wr}});return t.commentBefore=this.commentBefore,t.comment=this.comment,t.errors=this.errors.slice(),t.warnings=this.warnings.slice(),t.options=Object.assign({},this.options),this.directives&&(t.directives=this.directives.clone()),t.schema=this.schema.clone(),t.contents=ye(this.contents)?this.contents.clone(t.schema):this.contents,this.range&&(t.range=this.range.slice()),t}add(t){Zn(this.contents)&&this.contents.add(t)}addIn(t,n){Zn(this.contents)&&this.contents.addIn(t,n)}createAlias(t,n){if(!t.anchor){let o=Wi(this);t.anchor=!n||o.has(n)?Yi(n||"a",o):n}return new Ft(t.anchor)}createNode(t,n,o){let r;if(typeof n=="function")t=n.call({"":t},"",t),r=n;else if(Array.isArray(n)){let y=k=>typeof k=="number"||k instanceof String||k instanceof Number,v=n.filter(y).map(String);v.length>0&&(n=n.concat(v)),r=n}else o===void 0&&n&&(o=n,n=void 0);let{aliasDuplicateObjects:s,anchorPrefix:i,flow:a,keepUndefined:l,onTagObj:c,tag:f}=o??{},{onAnchor:p,setAnchors:u,sourceObjects:g}=ec(this,i||"a"),b={aliasDuplicateObjects:s??!0,keepUndefined:l??!1,onAnchor:p,onTagObj:c,replacer:r,schema:this.schema,sourceObjects:g},m=Vt(t,f,b);return a&&ve(m)&&(m.flow=!0),u(),m}createPair(t,n,o={}){let r=this.createNode(t,null,o),s=this.createNode(n,null,o);return new Me(r,s)}delete(t){return Zn(this.contents)?this.contents.delete(t):!1}deleteIn(t){return jn(t)?this.contents==null?!1:(this.contents=null,!0):Zn(this.contents)?this.contents.deleteIn(t):!1}get(t,n){return ve(this.contents)?this.contents.get(t,n):void 0}getIn(t,n){return jn(t)?!n&&fe(this.contents)?this.contents.value:this.contents:ve(this.contents)?this.contents.getIn(t,n):void 0}has(t){return ve(this.contents)?this.contents.has(t):!1}hasIn(t){return jn(t)?this.contents!==void 0:ve(this.contents)?this.contents.hasIn(t):!1}set(t,n){this.contents==null?this.contents=Po(this.schema,[t],n):Zn(this.contents)&&this.contents.set(t,n)}setIn(t,n){jn(t)?this.contents=n:this.contents==null?this.contents=Po(this.schema,Array.from(t),n):Zn(this.contents)&&this.contents.setIn(t,n)}setSchema(t,n={}){typeof t=="number"&&(t=String(t));let o;switch(t){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new It({version:"1.1"}),o={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=t:this.directives=new It({version:t}),o={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,o=null;break;default:{let r=JSON.stringify(t);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${r}`)}}if(n.schema instanceof Object)this.schema=n.schema;else if(o)this.schema=new qo(Object.assign(o,n));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:t,jsonArg:n,mapAsMap:o,maxAliasCount:r,onAnchor:s,reviver:i}={}){let a={anchors:new Map,doc:this,keep:!t,mapAsMap:o===!0,mapKeyWarned:!1,maxAliasCount:typeof r=="number"?r:100},l=$e(this.contents,n??"",a);if(typeof s=="function")for(let{count:c,res:f}of a.anchors.values())s(f,c);return typeof i=="function"?Qt(i,{"":l},"",l):l}toJSON(t,n){return this.toJS({json:!0,jsonArg:t,mapAsMap:!1,onAnchor:n})}toString(t={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in t&&(!Number.isInteger(t.indent)||Number(t.indent)<=0)){let n=JSON.stringify(t.indent);throw new Error(`"indent" option must be a positive integer, not ${n}`)}return kc(this,t)}};function Zn(e){if(ve(e))return!0;throw new Error("Expected a YAML collection as document contents")}var jo=class extends Error{constructor(t,n,o,r){super(),this.name=t,this.code=o,this.message=r,this.pos=n}},bt=class extends jo{constructor(t,n,o){super("YAMLParseError",t,n,o)}},Uo=class extends jo{constructor(t,n,o){super("YAMLWarning",t,n,o)}},la=(e,t)=>n=>{if(n.pos[0]===-1)return;n.linePos=n.pos.map(a=>t.linePos(a));let{line:o,col:r}=n.linePos[0];n.message+=` at line ${o}, column ${r}`;let s=r-1,i=e.substring(t.lineStarts[o-1],t.lineStarts[o]).replace(/[\n\r]+$/,"");if(s>=60&&i.length>80){let a=Math.min(s-39,i.length-79);i="\u2026"+i.substring(a),s-=a-1}if(i.length>80&&(i=i.substring(0,79)+"\u2026"),o>1&&/^ *$/.test(i.substring(0,s))){let a=e.substring(t.lineStarts[o-2],t.lineStarts[o-1]);a.length>80&&(a=a.substring(0,79)+`\u2026
`),i=a+i}if(/[^ ]/.test(i)){let a=1,l=n.linePos[1];l?.line===o&&l.col>r&&(a=Math.max(1,Math.min(l.col-r,80-s)));let c=" ".repeat(s)+"^".repeat(a);n.message+=`:

${i}
${c}
`}};function Dt(e,{flow:t,indicator:n,next:o,offset:r,onError:s,parentIndent:i,startOnNewline:a}){let l=!1,c=a,f=a,p="",u="",g=!1,b=!1,m=null,y=null,v=null,k=null,w=null,x=null,_=null;for(let C of e)switch(b&&(C.type!=="space"&&C.type!=="newline"&&C.type!=="comma"&&s(C.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),b=!1),m&&(c&&C.type!=="comment"&&C.type!=="newline"&&s(m,"TAB_AS_INDENT","Tabs are not allowed as indentation"),m=null),C.type){case"space":!t&&(n!=="doc-start"||o?.type!=="flow-collection")&&C.source.includes("	")&&(m=C),f=!0;break;case"comment":{f||s(C,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let A=C.source.substring(1)||" ";p?p+=u+A:p=A,u="",c=!1;break}case"newline":c?p?p+=C.source:(!x||n!=="seq-item-ind")&&(l=!0):u+=C.source,c=!0,g=!0,(y||v)&&(k=C),f=!0;break;case"anchor":y&&s(C,"MULTIPLE_ANCHORS","A node can have at most one anchor"),C.source.endsWith(":")&&s(C.offset+C.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),y=C,_??(_=C.offset),c=!1,f=!1,b=!0;break;case"tag":{v&&s(C,"MULTIPLE_TAGS","A node can have at most one tag"),v=C,_??(_=C.offset),c=!1,f=!1,b=!0;break}case n:(y||v)&&s(C,"BAD_PROP_ORDER",`Anchors and tags must be after the ${C.source} indicator`),x&&s(C,"UNEXPECTED_TOKEN",`Unexpected ${C.source} in ${t??"collection"}`),x=C,c=n==="seq-item-ind"||n==="explicit-key-ind",f=!1;break;case"comma":if(t){w&&s(C,"UNEXPECTED_TOKEN",`Unexpected , in ${t}`),w=C,c=!1,f=!1;break}default:s(C,"UNEXPECTED_TOKEN",`Unexpected ${C.type} token`),c=!1,f=!1}let N=e[e.length-1],M=N?N.offset+N.source.length:r;return b&&o&&o.type!=="space"&&o.type!=="newline"&&o.type!=="comma"&&(o.type!=="scalar"||o.source!=="")&&s(o.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),m&&(c&&m.indent<=i||o?.type==="block-map"||o?.type==="block-seq")&&s(m,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:w,found:x,spaceBefore:l,comment:p,hasNewline:g,anchor:y,tag:v,newlineAfterProp:k,end:M,start:_??M}}function rn(e){if(!e)return null;switch(e.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(e.source.includes(`
`))return!0;if(e.end){for(let t of e.end)if(t.type==="newline")return!0}return!1;case"flow-collection":for(let t of e.items){for(let n of t.start)if(n.type==="newline")return!0;if(t.sep){for(let n of t.sep)if(n.type==="newline")return!0}if(rn(t.key)||rn(t.value))return!0}return!1;default:return!0}}function Wo(e,t,n){if(t?.type==="flow-collection"){let o=t.end[0];o.indent===e&&(o.source==="]"||o.source==="}")&&rn(t)&&n(o,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function ks(e,t,n){let{uniqueKeys:o}=e.options;if(o===!1)return!1;let r=typeof o=="function"?o:(s,i)=>s===i||fe(s)&&fe(i)&&s.value===i.value;return t.some(s=>r(s.key,n))}var Sc="All mapping items must start at the same column";function Nc({composeNode:e,composeEmptyNode:t},n,o,r,s){let i=s?.nodeClass??Oe,a=new i(n.schema);n.atRoot&&(n.atRoot=!1);let l=o.offset,c=null;for(let f of o.items){let{start:p,key:u,sep:g,value:b}=f,m=Dt(p,{indicator:"explicit-key-ind",next:u??g?.[0],offset:l,onError:r,parentIndent:o.indent,startOnNewline:!0}),y=!m.found;if(y){if(u&&(u.type==="block-seq"?r(l,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in u&&u.indent!==o.indent&&r(l,"BAD_INDENT",Sc)),!m.anchor&&!m.tag&&!g){c=m.end,m.comment&&(a.comment?a.comment+=`
`+m.comment:a.comment=m.comment);continue}(m.newlineAfterProp||rn(u))&&r(u??p[p.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else m.found?.indent!==o.indent&&r(l,"BAD_INDENT",Sc);n.atKey=!0;let v=m.end,k=u?e(n,u,m,r):t(n,v,p,null,m,r);n.schema.compat&&Wo(o.indent,u,r),n.atKey=!1,ks(n,a.items,k)&&r(v,"DUPLICATE_KEY","Map keys must be unique");let w=Dt(g??[],{indicator:"map-value-ind",next:b,offset:k.range[2],onError:r,parentIndent:o.indent,startOnNewline:!u||u.type==="block-scalar"});if(l=w.end,w.found){y&&(b?.type==="block-map"&&!w.hasNewline&&r(l,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),n.options.strict&&m.start<w.found.offset-1024&&r(k.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));let x=b?e(n,b,w,r):t(n,l,g,null,w,r);n.schema.compat&&Wo(o.indent,b,r),l=x.range[2];let _=new Me(k,x);n.options.keepSourceTokens&&(_.srcToken=f),a.items.push(_)}else{y&&r(k.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),w.comment&&(k.comment?k.comment+=`
`+w.comment:k.comment=w.comment);let x=new Me(k);n.options.keepSourceTokens&&(x.srcToken=f),a.items.push(x)}}return c&&c<l&&r(c,"IMPOSSIBLE","Map comment with trailing content"),a.range=[o.offset,l,c??l],a}function _c({composeNode:e,composeEmptyNode:t},n,o,r,s){let i=s?.nodeClass??Fe,a=new i(n.schema);n.atRoot&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let l=o.offset,c=null;for(let{start:f,value:p}of o.items){let u=Dt(f,{indicator:"seq-item-ind",next:p,offset:l,onError:r,parentIndent:o.indent,startOnNewline:!0});if(!u.found)if(u.anchor||u.tag||p)p?.type==="block-seq"?r(u.end,"BAD_INDENT","All sequence items must start at the same column"):r(l,"MISSING_CHAR","Sequence item without - indicator");else{c=u.end,u.comment&&(a.comment=u.comment);continue}let g=p?e(n,p,u,r):t(n,u.end,f,null,u,r);n.schema.compat&&Wo(o.indent,p,r),l=g.range[2],a.items.push(g)}return a.range=[o.offset,l,c??l],a}function Pt(e,t,n,o){let r="";if(e){let s=!1,i="";for(let a of e){let{source:l,type:c}=a;switch(c){case"space":s=!0;break;case"comment":{n&&!s&&o(a,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let f=l.substring(1)||" ";r?r+=i+f:r=f,i="";break}case"newline":r&&(i+=l),s=!0;break;default:o(a,"UNEXPECTED_TOKEN",`Unexpected ${c} at node end`)}t+=l.length}}return{comment:r,offset:t}}var ca="Block collections are not allowed within flow collections",ua=e=>e&&(e.type==="block-map"||e.type==="block-seq");function Ec({composeNode:e,composeEmptyNode:t},n,o,r,s){let i=o.start.source==="{",a=i?"flow map":"flow sequence",l=s?.nodeClass??(i?Oe:Fe),c=new l(n.schema);c.flow=!0;let f=n.atRoot;f&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let p=o.offset+o.start.source.length;for(let y=0;y<o.items.length;++y){let v=o.items[y],{start:k,key:w,sep:x,value:_}=v,N=Dt(k,{flow:a,indicator:"explicit-key-ind",next:w??x?.[0],offset:p,onError:r,parentIndent:o.indent,startOnNewline:!1});if(!N.found){if(!N.anchor&&!N.tag&&!x&&!_){y===0&&N.comma?r(N.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`):y<o.items.length-1&&r(N.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${a}`),N.comment&&(c.comment?c.comment+=`
`+N.comment:c.comment=N.comment),p=N.end;continue}!i&&n.options.strict&&rn(w)&&r(w,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(y===0)N.comma&&r(N.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`);else if(N.comma||r(N.start,"MISSING_CHAR",`Missing , between ${a} items`),N.comment){let M="";e:for(let C of k)switch(C.type){case"comma":case"space":break;case"comment":M=C.source.substring(1);break e;default:break e}if(M){let C=c.items[c.items.length-1];ge(C)&&(C=C.value??C.key),C.comment?C.comment+=`
`+M:C.comment=M,N.comment=N.comment.substring(M.length+1)}}if(!i&&!x&&!N.found){let M=_?e(n,_,N,r):t(n,N.end,x,null,N,r);c.items.push(M),p=M.range[2],ua(_)&&r(M.range,"BLOCK_IN_FLOW",ca)}else{n.atKey=!0;let M=N.end,C=w?e(n,w,N,r):t(n,M,k,null,N,r);ua(w)&&r(C.range,"BLOCK_IN_FLOW",ca),n.atKey=!1;let A=Dt(x??[],{flow:a,indicator:"map-value-ind",next:_,offset:C.range[2],onError:r,parentIndent:o.indent,startOnNewline:!1});if(A.found){if(!i&&!N.found&&n.options.strict){if(x)for(let F of x){if(F===A.found)break;if(F.type==="newline"){r(F,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}N.start<A.found.offset-1024&&r(A.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else _&&("source"in _&&_.source?.[0]===":"?r(_,"MISSING_CHAR",`Missing space after : in ${a}`):r(A.start,"MISSING_CHAR",`Missing , or : between ${a} items`));let j=_?e(n,_,A,r):A.found?t(n,A.end,x,null,A,r):null;j?ua(_)&&r(j.range,"BLOCK_IN_FLOW",ca):A.comment&&(C.comment?C.comment+=`
`+A.comment:C.comment=A.comment);let z=new Me(C,j);if(n.options.keepSourceTokens&&(z.srcToken=v),i){let F=c;ks(n,F.items,C)&&r(M,"DUPLICATE_KEY","Map keys must be unique"),F.items.push(z)}else{let F=new Oe(n.schema);F.flow=!0,F.items.push(z);let B=(j??C).range;F.range=[C.range[0],B[1],B[2]],c.items.push(F)}p=j?j.range[2]:A.end}}let u=i?"}":"]",[g,...b]=o.end,m=p;if(g?.source===u)m=g.offset+g.source.length;else{let y=a[0].toUpperCase()+a.substring(1),v=f?`${y} must end with a ${u}`:`${y} in block collection must be sufficiently indented and end with a ${u}`;r(p,f?"MISSING_CHAR":"BAD_INDENT",v),g&&g.source.length!==1&&b.unshift(g)}if(b.length>0){let y=Pt(b,m,n.options.strict,r);y.comment&&(c.comment?c.comment+=`
`+y.comment:c.comment=y.comment),c.range=[o.offset,m,y.offset]}else c.range=[o.offset,m,m];return c}function da(e,t,n,o,r,s){let i=n.type==="block-map"?Nc(e,t,n,o,s):n.type==="block-seq"?_c(e,t,n,o,s):Ec(e,t,n,o,s),a=i.constructor;return r==="!"||r===a.tagName?(i.tag=a.tagName,i):(r&&(i.tag=r),i)}function Cc(e,t,n,o,r){let s=o.tag,i=s?t.directives.tagName(s.source,u=>r(s,"TAG_RESOLVE_FAILED",u)):null;if(n.type==="block-seq"){let{anchor:u,newlineAfterProp:g}=o,b=u&&s?u.offset>s.offset?u:s:u??s;b&&(!g||g.offset<b.offset)&&r(b,"MISSING_CHAR","Missing newline after block sequence props")}let a=n.type==="block-map"?"map":n.type==="block-seq"?"seq":n.start.source==="{"?"map":"seq";if(!s||!i||i==="!"||i===Oe.tagName&&a==="map"||i===Fe.tagName&&a==="seq")return da(e,t,n,r,i);let l=t.schema.tags.find(u=>u.tag===i&&u.collection===a);if(!l){let u=t.schema.knownTags[i];if(u?.collection===a)t.schema.tags.push(Object.assign({},u,{default:!1})),l=u;else return u?r(s,"BAD_COLLECTION_TYPE",`${u.tag} used for ${a} collection, but expects ${u.collection??"scalar"}`,!0):r(s,"TAG_RESOLVE_FAILED",`Unresolved tag: ${i}`,!0),da(e,t,n,r,i)}let c=da(e,t,n,r,i,l),f=l.resolve?.(c,u=>r(s,"TAG_RESOLVE_FAILED",u),t.options)??c,p=ye(f)?f:new J(f);return p.range=c.range,p.tag=i,l?.format&&(p.format=l.format),p}function fa(e,t,n){let o=t.offset,r=wh(t,e.options.strict,n);if(!r)return{value:"",type:null,comment:"",range:[o,o,o]};let s=r.mode===">"?J.BLOCK_FOLDED:J.BLOCK_LITERAL,i=t.source?yh(t.source):[],a=i.length;for(let m=i.length-1;m>=0;--m){let y=i[m][1];if(y===""||y==="\r")a=m;else break}if(a===0){let m=r.chomp==="+"&&i.length>0?`
`.repeat(Math.max(1,i.length-1)):"",y=o+r.length;return t.source&&(y+=t.source.length),{value:m,type:s,comment:r.comment,range:[o,y,y]}}let l=t.indent+r.indent,c=t.offset+r.length,f=0;for(let m=0;m<a;++m){let[y,v]=i[m];if(v===""||v==="\r")r.indent===0&&y.length>l&&(l=y.length);else{y.length<l&&n(c+y.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),r.indent===0&&(l=y.length),f=m,l===0&&!e.atRoot&&n(c,"BAD_INDENT","Block scalar values in collections must be indented");break}c+=y.length+v.length+1}for(let m=i.length-1;m>=a;--m)i[m][0].length>l&&(a=m+1);let p="",u="",g=!1;for(let m=0;m<f;++m)p+=i[m][0].slice(l)+`
`;for(let m=f;m<a;++m){let[y,v]=i[m];c+=y.length+v.length+1;let k=v[v.length-1]==="\r";if(k&&(v=v.slice(0,-1)),v&&y.length<l){let x=`Block scalar lines must not be less indented than their ${r.indent?"explicit indentation indicator":"first line"}`;n(c-v.length-(k?2:1),"BAD_INDENT",x),y=""}s===J.BLOCK_LITERAL?(p+=u+y.slice(l)+v,u=`
`):y.length>l||v[0]==="	"?(u===" "?u=`
`:!g&&u===`
`&&(u=`

`),p+=u+y.slice(l)+v,u=`
`,g=!0):v===""?u===`
`?p+=`
`:u=`
`:(p+=u+v,u=" ",g=!1)}switch(r.chomp){case"-":break;case"+":for(let m=a;m<i.length;++m)p+=`
`+i[m][0].slice(l);p[p.length-1]!==`
`&&(p+=`
`);break;default:p+=`
`}let b=o+r.length+t.source.length;return{value:p,type:s,comment:r.comment,range:[o,b,b]}}function wh({offset:e,props:t},n,o){if(t[0].type!=="block-scalar-header")return o(t[0],"IMPOSSIBLE","Block scalar header not found"),null;let{source:r}=t[0],s=r[0],i=0,a="",l=-1;for(let u=1;u<r.length;++u){let g=r[u];if(!a&&(g==="-"||g==="+"))a=g;else{let b=Number(g);!i&&b?i=b:l===-1&&(l=e+u)}}l!==-1&&o(l,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${r}`);let c=!1,f="",p=r.length;for(let u=1;u<t.length;++u){let g=t[u];switch(g.type){case"space":c=!0;case"newline":p+=g.source.length;break;case"comment":n&&!c&&o(g,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),p+=g.source.length,f=g.source.substring(1);break;case"error":o(g,"UNEXPECTED_TOKEN",g.message),p+=g.source.length;break;default:{let b=`Unexpected token in block scalar header: ${g.type}`;o(g,"UNEXPECTED_TOKEN",b);let m=g.source;m&&typeof m=="string"&&(p+=m.length)}}}return{mode:s,indent:i,chomp:a,comment:f,length:p}}function yh(e){let t=e.split(/\n( *)/),n=t[0],o=n.match(/^( *)/),s=[o?.[1]?[o[1],n.slice(o[1].length)]:["",n]];for(let i=1;i<t.length;i+=2)s.push([t[i],t[i+1]]);return s}function pa(e,t,n){let{offset:o,type:r,source:s,end:i}=e,a,l,c=(u,g,b)=>n(o+u,g,b);switch(r){case"scalar":a=J.PLAIN,l=bh(s,c);break;case"single-quoted-scalar":a=J.QUOTE_SINGLE,l=vh(s,c);break;case"double-quoted-scalar":a=J.QUOTE_DOUBLE,l=xh(s,c);break;default:return n(e,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${r}`),{value:"",type:null,comment:"",range:[o,o+s.length,o+s.length]}}let f=o+s.length,p=Pt(i,f,t,n);return{value:l,type:a,comment:p.comment,range:[o,f,p.offset]}}function bh(e,t){let n="";switch(e[0]){case"	":n="a tab character";break;case",":n="flow indicator character ,";break;case"%":n="directive indicator character %";break;case"|":case">":{n=`block scalar indicator ${e[0]}`;break}case"@":case"`":{n=`reserved character ${e[0]}`;break}}return n&&t(0,"BAD_SCALAR_START",`Plain value cannot start with ${n}`),Mc(e)}function vh(e,t){return(e[e.length-1]!=="'"||e.length===1)&&t(e.length,"MISSING_CHAR","Missing closing 'quote"),Mc(e.slice(1,-1)).replace(/''/g,"'")}function Mc(e){let t=/(.*?)\r?\n/sy,n=t.exec(e);if(!n)return e;let o,r;try{o=new RegExp("(?<![ 	])[ 	]+$"),r=new RegExp("^[ 	]+|(?<![ 	])[ 	]+$","g")}catch{o=/[ \t]+$/,r=/^[ \t]+|[ \t]+$/g}let s=n[1].replace(o,""),i=" ",a=t.lastIndex;for(;n=t.exec(e);){let c=n[1].replace(r,"");c===""?i===`
`?s+=i:i=`
`:(s+=i+c,i=" "),a=t.lastIndex}let l=/[ \t]*(.*)/sy;return l.lastIndex=a,n=l.exec(e),s+i+(n?.[1]??"")}function xh(e,t){let n="";for(let o=1;o<e.length-1;++o){let r=e[o];if(!(r==="\r"&&e[o+1]===`
`))if(r===`
`){let{fold:s,offset:i}=kh(e,o);n+=s,o=i}else if(r==="\\"){let s=e[++o],i=Sh[s];if(i)n+=i;else if(s===`
`)for(s=e[o+1];s===" "||s==="	";)s=e[++o+1];else if(s==="\r"&&e[o+1]===`
`)for(s=e[++o+1];s===" "||s==="	";)s=e[++o+1];else if(s==="x"||s==="u"||s==="U"){let a=s==="x"?2:s==="u"?4:8;n+=Nh(e,o+1,a,t),o+=a}else{let a=e.substr(o-1,2);t(o-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),n+=a}}else if(r===" "||r==="	"){let s=o,i=e[o+1];for(;i===" "||i==="	";)i=e[++o+1];i!==`
`&&!(i==="\r"&&e[o+2]===`
`)&&(n+=o>s?e.slice(s,o+1):r)}else n+=r}return(e[e.length-1]!=='"'||e.length===1)&&t(e.length,"MISSING_CHAR",'Missing closing "quote'),n}function kh(e,t){let n="",o=e[t+1];for(;(o===" "||o==="	"||o===`
`||o==="\r")&&!(o==="\r"&&e[t+2]!==`
`);)o===`
`&&(n+=`
`),t+=1,o=e[t+1];return n||(n=" "),{fold:n,offset:t}}var Sh={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"\x85",_:"\xA0",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function Nh(e,t,n,o){let r=e.substr(t,n),i=r.length===n&&/^[0-9a-fA-F]+$/.test(r)?parseInt(r,16):NaN;try{return String.fromCodePoint(i)}catch{let a=e.substr(t-2,n+2);return o(t-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),a}}function ha(e,t,n,o){let{value:r,type:s,comment:i,range:a}=t.type==="block-scalar"?fa(e,t,o):pa(t,e.options.strict,o),l=n?e.directives.tagName(n.source,p=>o(n,"TAG_RESOLVE_FAILED",p)):null,c;e.options.stringKeys&&e.atKey?c=e.schema[Qe]:l?c=_h(e.schema,r,l,n,o):t.type==="scalar"?c=Eh(e,r,t,o):c=e.schema[Qe];let f;try{let p=c.resolve(r,u=>o(n??t,"TAG_RESOLVE_FAILED",u),e.options);f=fe(p)?p:new J(p)}catch(p){let u=p instanceof Error?p.message:String(p);o(n??t,"TAG_RESOLVE_FAILED",u),f=new J(r)}return f.range=a,f.source=r,s&&(f.type=s),l&&(f.tag=l),c.format&&(f.format=c.format),i&&(f.comment=i),f}function _h(e,t,n,o,r){if(n==="!")return e[Qe];let s=[];for(let a of e.tags)if(!a.collection&&a.tag===n)if(a.default&&a.test)s.push(a);else return a;for(let a of s)if(a.test?.test(t))return a;let i=e.knownTags[n];return i&&!i.collection?(e.tags.push(Object.assign({},i,{default:!1,test:void 0})),i):(r(o,"TAG_RESOLVE_FAILED",`Unresolved tag: ${n}`,n!=="tag:yaml.org,2002:str"),e[Qe])}function Eh({atKey:e,directives:t,schema:n},o,r,s){let i=n.tags.find(a=>(a.default===!0||e&&a.default==="key")&&a.test?.test(o))||n[Qe];if(n.compat){let a=n.compat.find(l=>l.default&&l.test?.test(o))??n[Qe];if(i.tag!==a.tag){let l=t.tagString(i.tag),c=t.tagString(a.tag),f=`Value may be parsed as either ${l} or ${c}`;s(r,"TAG_RESOLVE_FAILED",f,!0)}}return i}function Ac(e,t,n){if(t){n??(n=t.length);for(let o=n-1;o>=0;--o){let r=t[o];switch(r.type){case"space":case"comment":case"newline":e-=r.source.length;continue}for(r=t[++o];r?.type==="space";)e+=r.source.length,r=t[++o];break}}return e}var Ch={composeNode:ma,composeEmptyNode:Ss};function ma(e,t,n,o){let r=e.atKey,{spaceBefore:s,comment:i,anchor:a,tag:l}=n,c,f=!0;switch(t.type){case"alias":c=Mh(e,t,o),(a||l)&&o(t,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":c=ha(e,t,l,o),a&&(c.anchor=a.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{c=Cc(Ch,e,t,n,o),a&&(c.anchor=a.source.substring(1))}catch(p){let u=p instanceof Error?p.message:String(p);o(t,"RESOURCE_EXHAUSTION",u)}break;default:{let p=t.type==="error"?t.message:`Unsupported token (type: ${t.type})`;o(t,"UNEXPECTED_TOKEN",p),f=!1}}return c??(c=Ss(e,t.offset,void 0,null,n,o)),a&&c.anchor===""&&o(a,"BAD_ALIAS","Anchor cannot be an empty string"),r&&e.options.stringKeys&&(!fe(c)||typeof c.value!="string"||c.tag&&c.tag!=="tag:yaml.org,2002:str")&&o(l??t,"NON_STRING_KEY","With stringKeys, all keys must be strings"),s&&(c.spaceBefore=!0),i&&(t.type==="scalar"&&t.source===""?c.comment=i:c.commentBefore=i),e.options.keepSourceTokens&&f&&(c.srcToken=t),c}function Ss(e,t,n,o,{spaceBefore:r,comment:s,anchor:i,tag:a,end:l},c){let f={type:"scalar",offset:Ac(t,n,o),indent:-1,source:""},p=ha(e,f,a,c);return i&&(p.anchor=i.source.substring(1),p.anchor===""&&c(i,"BAD_ALIAS","Anchor cannot be an empty string")),r&&(p.spaceBefore=!0),s&&(p.comment=s,p.range[2]=l),p}function Mh({options:e},{offset:t,source:n,end:o},r){let s=new Ft(n.substring(1));s.source===""&&r(t,"BAD_ALIAS","Alias cannot be an empty string"),s.source.endsWith(":")&&r(t+n.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);let i=t+n.length,a=Pt(o,i,e.strict,r);return s.range=[t,i,a.offset],a.comment&&(s.comment=a.comment),s}function Tc(e,t,{offset:n,start:o,value:r,end:s},i){let a=Object.assign({_directives:t},e),l=new on(void 0,a),c={atKey:!1,atRoot:!0,directives:l.directives,options:l.options,schema:l.schema},f=Dt(o,{indicator:"doc-start",next:r??s?.[0],offset:n,onError:i,parentIndent:0,startOnNewline:!0});f.found&&(l.directives.docStart=!0,r&&(r.type==="block-map"||r.type==="block-seq")&&!f.hasNewline&&i(f.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),l.contents=r?ma(c,r,f,i):Ss(c,f.end,o,null,f,i);let p=l.contents.range[2],u=Pt(s,p,!1,i);return u.comment&&(l.comment=u.comment),l.range=[n,p,u.offset],l}function Yo(e){if(typeof e=="number")return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:t,source:n}=e;return[t,t+(typeof n=="string"?n.length:1)]}function Ic(e){let t="",n=!1,o=!1;for(let r=0;r<e.length;++r){let s=e[r];switch(s[0]){case"#":t+=(t===""?"":o?`

`:`
`)+(s.substring(1)||" "),n=!0,o=!1;break;case"%":e[r+1]?.[0]!=="#"&&(r+=1),n=!1;break;default:n||(o=!0),n=!1}}return{comment:t,afterEmptyLine:o}}var Xo=class{constructor(t={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(n,o,r,s)=>{let i=Yo(n);s?this.warnings.push(new Uo(i,o,r)):this.errors.push(new bt(i,o,r))},this.directives=new It({version:t.version||"1.2"}),this.options=t}decorate(t,n){let{comment:o,afterEmptyLine:r}=Ic(this.prelude);if(o){let s=t.contents;if(n)t.comment=t.comment?`${t.comment}
${o}`:o;else if(r||t.directives.docStart||!s)t.commentBefore=o;else if(ve(s)&&!s.flow&&s.items.length>0){let i=s.items[0];ge(i)&&(i=i.key);let a=i.commentBefore;i.commentBefore=a?`${o}
${a}`:o}else{let i=s.commentBefore;s.commentBefore=i?`${o}
${i}`:o}}if(n){for(let s=0;s<this.errors.length;++s)t.errors.push(this.errors[s]);for(let s=0;s<this.warnings.length;++s)t.warnings.push(this.warnings[s])}else t.errors=this.errors,t.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:Ic(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(t,n=!1,o=-1){for(let r of t)yield*this.next(r);yield*this.end(n,o)}*next(t){switch(t.type){case"directive":this.directives.add(t.source,(n,o,r)=>{let s=Yo(t);s[0]+=n,this.onError(s,"BAD_DIRECTIVE",o,r)}),this.prelude.push(t.source),this.atDirectives=!0;break;case"document":{let n=Tc(this.options,this.directives,t,this.onError);this.atDirectives&&!n.directives.docStart&&this.onError(t,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(n,!1),this.doc&&(yield this.doc),this.doc=n,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(t.source);break;case"error":{let n=t.source?`${t.message}: ${JSON.stringify(t.source)}`:t.message,o=new bt(Yo(t),"UNEXPECTED_TOKEN",n);this.atDirectives||!this.doc?this.errors.push(o):this.doc.errors.push(o);break}case"doc-end":{if(!this.doc){let o="Unexpected doc-end without preceding document";this.errors.push(new bt(Yo(t),"UNEXPECTED_TOKEN",o));break}this.doc.directives.docEnd=!0;let n=Pt(t.end,t.offset+t.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),n.comment){let o=this.doc.comment;this.doc.comment=o?`${o}
${n.comment}`:n.comment}this.doc.range[2]=n.offset;break}default:this.errors.push(new bt(Yo(t),"UNEXPECTED_TOKEN",`Unsupported token ${t.type}`))}}*end(t=!1,n=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(t){let o=Object.assign({_directives:this.directives},this.options),r=new on(void 0,o);this.atDirectives&&this.onError(n,"MISSING_CHAR","Missing directives-end indicator line"),r.range=[0,n,n],this.decorate(r,!1),yield r}}};var ga=Symbol("break visit"),Ah=Symbol("skip children"),Oc=Symbol("remove item");function kn(e,t){"type"in e&&e.type==="document"&&(e={start:e.start,value:e.value}),Dc(Object.freeze([]),e,t)}kn.BREAK=ga;kn.SKIP=Ah;kn.REMOVE=Oc;kn.itemAtPath=(e,t)=>{let n=e;for(let[o,r]of t){let s=n?.[o];if(s&&"items"in s)n=s.items[r];else return}return n};kn.parentCollection=(e,t)=>{let n=kn.itemAtPath(e,t.slice(0,-1)),o=t[t.length-1][0],r=n?.[o];if(r&&"items"in r)return r;throw new Error("Parent collection not found")};function Dc(e,t,n){let o=n(t,e);if(typeof o=="symbol")return o;for(let r of["key","value"]){let s=t[r];if(s&&"items"in s){for(let i=0;i<s.items.length;++i){let a=Dc(Object.freeze(e.concat([[r,i]])),s.items[i],n);if(typeof a=="number")i=a-1;else{if(a===ga)return ga;a===Oc&&(s.items.splice(i,1),i-=1)}}typeof o=="function"&&r==="key"&&(o=o(t,e))}}return typeof o=="function"?o(t,e):o}var wa="\uFEFF",ya="",ba="",Ns="";function Pc(e){switch(e){case wa:return"byte-order-mark";case ya:return"doc-mode";case ba:return"flow-error-end";case Ns:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(e[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function vt(e){switch(e){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}var $c=new Set("0123456789ABCDEFabcdef"),Ih=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),_s=new Set(",[]{}"),Oh=new Set(` ,[]{}
\r	`),va=e=>!e||Oh.has(e),Go=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(t,n=!1){if(t){if(typeof t!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+t:t,this.lineEndPos=null}this.atEnd=!n;let o=this.next??"stream";for(;o&&(n||this.hasChars(1));)o=yield*this.parseNext(o)}atLineEnd(){let t=this.pos,n=this.buffer[t];for(;n===" "||n==="	";)n=this.buffer[++t];return!n||n==="#"||n===`
`?!0:n==="\r"?this.buffer[t+1]===`
`:!1}charAt(t){return this.buffer[this.pos+t]}continueScalar(t){let n=this.buffer[t];if(this.indentNext>0){let o=0;for(;n===" ";)n=this.buffer[++o+t];if(n==="\r"){let r=this.buffer[o+t+1];if(r===`
`||!r&&!this.atEnd)return t+o+1}return n===`
`||o>=this.indentNext||!n&&!this.atEnd?t+o:-1}if(n==="-"||n==="."){let o=this.buffer.substr(t,3);if((o==="---"||o==="...")&&vt(this.buffer[t+3]))return-1}return t}getLine(){let t=this.lineEndPos;return(typeof t!="number"||t!==-1&&t<this.pos)&&(t=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=t),t===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[t-1]==="\r"&&(t-=1),this.buffer.substring(this.pos,t))}hasChars(t){return this.pos+t<=this.buffer.length}setNext(t){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=t,null}peek(t){return this.buffer.substr(this.pos,t)}*parseNext(t){switch(t){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let t=this.getLine();if(t===null)return this.setNext("stream");if(t[0]===wa&&(yield*this.pushCount(1),t=t.substring(1)),t[0]==="%"){let n=t.length,o=t.indexOf("#");for(;o!==-1;){let s=t[o-1];if(s===" "||s==="	"){n=o-1;break}else o=t.indexOf("#",o+1)}for(;;){let s=t[n-1];if(s===" "||s==="	")n-=1;else break}let r=(yield*this.pushCount(n))+(yield*this.pushSpaces(!0));return yield*this.pushCount(t.length-r),this.pushNewline(),"stream"}if(this.atLineEnd()){let n=yield*this.pushSpaces(!0);return yield*this.pushCount(t.length-n),yield*this.pushNewline(),"stream"}return yield ya,yield*this.parseLineStart()}*parseLineStart(){let t=this.charAt(0);if(!t&&!this.atEnd)return this.setNext("line-start");if(t==="-"||t==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");let n=this.peek(3);if((n==="---"||n==="...")&&vt(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,n==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!vt(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[t,n]=this.peek(2);if(!n&&!this.atEnd)return this.setNext("block-start");if((t==="-"||t==="?"||t===":")&&vt(n)){let o=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=o,"block-start"}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);let t=this.getLine();if(t===null)return this.setNext("doc");let n=yield*this.pushIndicators();switch(t[n]){case"#":yield*this.pushCount(t.length-n);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(va),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return n+=yield*this.parseBlockScalarHeader(),n+=yield*this.pushSpaces(!0),yield*this.pushCount(t.length-n),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let t,n,o=-1;do t=yield*this.pushNewline(),t>0?(n=yield*this.pushSpaces(!1),this.indentValue=o=n):n=0,n+=yield*this.pushSpaces(!0);while(t+n>0);let r=this.getLine();if(r===null)return this.setNext("flow");if((o!==-1&&o<this.indentNext&&r[0]!=="#"||o===0&&(r.startsWith("---")||r.startsWith("..."))&&vt(r[3]))&&!(o===this.indentNext-1&&this.flowLevel===1&&(r[0]==="]"||r[0]==="}")))return this.flowLevel=0,yield ba,yield*this.parseLineStart();let s=0;for(;r[s]===",";)s+=yield*this.pushCount(1),s+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(s+=yield*this.pushIndicators(),r[s]){case void 0:return"flow";case"#":return yield*this.pushCount(r.length-s),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(va),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{let i=this.charAt(1);if(this.flowKey||vt(i)||i===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let t=this.charAt(0),n=this.buffer.indexOf(t,this.pos+1);if(t==="'")for(;n!==-1&&this.buffer[n+1]==="'";)n=this.buffer.indexOf("'",n+2);else for(;n!==-1;){let s=0;for(;this.buffer[n-1-s]==="\\";)s+=1;if(s%2===0)break;n=this.buffer.indexOf('"',n+1)}let o=this.buffer.substring(0,n),r=o.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){let s=this.continueScalar(r+1);if(s===-1)break;r=o.indexOf(`
`,s)}r!==-1&&(n=r-(o[r-1]==="\r"?2:1))}if(n===-1){if(!this.atEnd)return this.setNext("quoted-scalar");n=this.buffer.length}return yield*this.pushToIndex(n+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let t=this.pos;for(;;){let n=this.buffer[++t];if(n==="+")this.blockScalarKeep=!0;else if(n>"0"&&n<="9")this.blockScalarIndent=Number(n)-1;else if(n!=="-")break}return yield*this.pushUntil(n=>vt(n)||n==="#")}*parseBlockScalar(){let t=this.pos-1,n=0,o;e:for(let s=this.pos;o=this.buffer[s];++s)switch(o){case" ":n+=1;break;case`
`:t=s,n=0;break;case"\r":{let i=this.buffer[s+1];if(!i&&!this.atEnd)return this.setNext("block-scalar");if(i===`
`)break}default:break e}if(!o&&!this.atEnd)return this.setNext("block-scalar");if(n>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=n:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let s=this.continueScalar(t+1);if(s===-1)break;t=this.buffer.indexOf(`
`,s)}while(t!==-1);if(t===-1){if(!this.atEnd)return this.setNext("block-scalar");t=this.buffer.length}}let r=t+1;for(o=this.buffer[r];o===" ";)o=this.buffer[++r];if(o==="	"){for(;o==="	"||o===" "||o==="\r"||o===`
`;)o=this.buffer[++r];t=r-1}else if(!this.blockScalarKeep)do{let s=t-1,i=this.buffer[s];i==="\r"&&(i=this.buffer[--s]);let a=s;for(;i===" ";)i=this.buffer[--s];if(i===`
`&&s>=this.pos&&s+1+n>a)t=s;else break}while(!0);return yield Ns,yield*this.pushToIndex(t+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let t=this.flowLevel>0,n=this.pos-1,o=this.pos-1,r;for(;r=this.buffer[++o];)if(r===":"){let s=this.buffer[o+1];if(vt(s)||t&&_s.has(s))break;n=o}else if(vt(r)){let s=this.buffer[o+1];if(r==="\r"&&(s===`
`?(o+=1,r=`
`,s=this.buffer[o+1]):n=o),s==="#"||t&&_s.has(s))break;if(r===`
`){let i=this.continueScalar(o+1);if(i===-1)break;o=Math.max(o,i-2)}}else{if(t&&_s.has(r))break;n=o}return!r&&!this.atEnd?this.setNext("plain-scalar"):(yield Ns,yield*this.pushToIndex(n+1,!0),t?"flow":"doc")}*pushCount(t){return t>0?(yield this.buffer.substr(this.pos,t),this.pos+=t,t):0}*pushToIndex(t,n){let o=this.buffer.slice(this.pos,t);return o?(yield o,this.pos+=o.length,o.length):(n&&(yield""),0)}*pushIndicators(){let t=0;e:for(;;){switch(this.charAt(0)){case"!":t+=yield*this.pushTag(),t+=yield*this.pushSpaces(!0);continue e;case"&":t+=yield*this.pushUntil(va),t+=yield*this.pushSpaces(!0);continue e;case"-":case"?":case":":{let n=this.flowLevel>0,o=this.charAt(1);if(vt(o)||n&&_s.has(o)){n?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,t+=yield*this.pushCount(1),t+=yield*this.pushSpaces(!0);continue e}}}break e}return t}*pushTag(){if(this.charAt(1)==="<"){let t=this.pos+2,n=this.buffer[t];for(;!vt(n)&&n!==">";)n=this.buffer[++t];return yield*this.pushToIndex(n===">"?t+1:t,!1)}else{let t=this.pos+1,n=this.buffer[t];for(;n;)if(Ih.has(n))n=this.buffer[++t];else if(n==="%"&&$c.has(this.buffer[t+1])&&$c.has(this.buffer[t+2]))n=this.buffer[t+=3];else break;return yield*this.pushToIndex(t,!1)}}*pushNewline(){let t=this.buffer[this.pos];return t===`
`?yield*this.pushCount(1):t==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(t){let n=this.pos-1,o;do o=this.buffer[++n];while(o===" "||t&&o==="	");let r=n-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=n),r}*pushUntil(t){let n=this.pos,o=this.buffer[n];for(;!t(o);)o=this.buffer[++n];return yield*this.pushToIndex(n,!1)}};var Zo=class{constructor(){this.lineStarts=[],this.addNewLine=t=>this.lineStarts.push(t),this.linePos=t=>{let n=0,o=this.lineStarts.length;for(;n<o;){let s=n+o>>1;this.lineStarts[s]<t?n=s+1:o=s}if(this.lineStarts[n]===t)return{line:n+1,col:1};if(n===0)return{line:0,col:t};let r=this.lineStarts[n-1];return{line:n,col:t-r+1}}}};function sn(e,t){for(let n=0;n<e.length;++n)if(e[n].type===t)return!0;return!1}function Rc(e){for(let t=0;t<e.length;++t)switch(e[t].type){case"space":case"comment":case"newline":break;default:return t}return-1}function Hc(e){switch(e?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function Es(e){switch(e.type){case"document":return e.start;case"block-map":{let t=e.items[e.items.length-1];return t.sep??t.start}case"block-seq":return e.items[e.items.length-1].start;default:return[]}}function Jn(e){if(e.length===0)return[];let t=e.length;e:for(;--t>=0;)switch(e[t].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;e[++t]?.type==="space";);return e.splice(t,e.length)}function Cs(e,t){if(t.length<1e5)Array.prototype.push.apply(e,t);else for(let n=0;n<t.length;++n)e.push(t[n])}function Lc(e){if(e.start.type==="flow-seq-start")for(let t of e.items)t.sep&&!t.value&&!sn(t.start,"explicit-key-ind")&&!sn(t.sep,"map-value-ind")&&(t.key&&(t.value=t.key),delete t.key,Hc(t.value)?t.value.end?Cs(t.value.end,t.sep):t.value.end=t.sep:Cs(t.start,t.sep),delete t.sep)}var Jo=class{constructor(t){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new Go,this.onNewLine=t}*parse(t,n=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let o of this.lexer.lex(t,n))yield*this.next(o);n||(yield*this.end())}*next(t){if(this.source=t,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=t.length;return}let n=Pc(t);if(n)if(n==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=n,yield*this.step(),n){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+t.length);break;case"space":this.atNewLine&&t[0]===" "&&(this.indent+=t.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=t.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=t.length}else{let o=`Not a YAML token: ${t}`;yield*this.pop({type:"error",offset:this.offset,message:o,source:t}),this.offset+=t.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let t=this.peek(1);if(this.type==="doc-end"&&t?.type!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!t)return yield*this.stream();switch(t.type){case"document":return yield*this.document(t);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(t);case"block-scalar":return yield*this.blockScalar(t);case"block-map":return yield*this.blockMap(t);case"block-seq":return yield*this.blockSequence(t);case"flow-collection":return yield*this.flowCollection(t);case"doc-end":return yield*this.documentEnd(t)}yield*this.pop()}peek(t){return this.stack[this.stack.length-t]}*pop(t){let n=t??this.stack.pop();if(!n)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield n;else{let o=this.peek(1);switch(n.type==="block-scalar"?n.indent="indent"in o?o.indent:0:n.type==="flow-collection"&&o.type==="document"&&(n.indent=0),n.type==="flow-collection"&&Lc(n),o.type){case"document":o.value=n;break;case"block-scalar":o.props.push(n);break;case"block-map":{let r=o.items[o.items.length-1];if(r.value){o.items.push({start:[],key:n,sep:[]}),this.onKeyLine=!0;return}else if(r.sep)r.value=n;else{Object.assign(r,{key:n,sep:[]}),this.onKeyLine=!r.explicitKey;return}break}case"block-seq":{let r=o.items[o.items.length-1];r.value?o.items.push({start:[],value:n}):r.value=n;break}case"flow-collection":{let r=o.items[o.items.length-1];!r||r.value?o.items.push({start:[],key:n,sep:[]}):r.sep?r.value=n:Object.assign(r,{key:n,sep:[]});return}default:yield*this.pop(),yield*this.pop(n)}if((o.type==="document"||o.type==="block-map"||o.type==="block-seq")&&(n.type==="block-map"||n.type==="block-seq")){let r=n.items[n.items.length-1];r&&!r.sep&&!r.value&&r.start.length>0&&Rc(r.start)===-1&&(n.indent===0||r.start.every(s=>s.type!=="comment"||s.indent<n.indent))&&(o.type==="document"?o.end=r.start:o.items.push({start:r.start}),n.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{let t={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&t.start.push(this.sourceToken),this.stack.push(t);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(t){if(t.value)return yield*this.lineEnd(t);switch(this.type){case"doc-start":{Rc(t.start)!==-1?(yield*this.pop(),yield*this.step()):t.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":t.start.push(this.sourceToken);return}let n=this.startBlockValue(t);n?this.stack.push(n):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(t){if(this.type==="map-value-ind"){let n=Es(this.peek(2)),o=Jn(n),r;t.end?(r=t.end,r.push(this.sourceToken),delete t.end):r=[this.sourceToken];let s={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:o,key:t,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=s}else yield*this.lineEnd(t)}*blockScalar(t){switch(this.type){case"space":case"comment":case"newline":t.props.push(this.sourceToken);return;case"scalar":if(t.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,n.value){let o="end"in n.value?n.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else if(n.sep)n.sep.push(this.sourceToken);else{if(this.atIndentedComment(n.start,t.indent)){let r=t.items[t.items.length-2]?.value?.end;if(Array.isArray(r)){Cs(r,n.start),r.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return}if(this.indent>=t.indent){let o=!this.onKeyLine&&this.indent===t.indent,r=o&&(n.sep||n.explicitKey)&&this.type!=="seq-item-ind",s=[];if(r&&n.sep&&!n.value){let i=[];for(let a=0;a<n.sep.length;++a){let l=n.sep[a];switch(l.type){case"newline":i.push(a);break;case"space":break;case"comment":l.indent>t.indent&&(i.length=0);break;default:i.length=0}}i.length>=2&&(s=n.sep.splice(i[1]))}switch(this.type){case"anchor":case"tag":r||n.value?(s.push(this.sourceToken),t.items.push({start:s}),this.onKeyLine=!0):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"explicit-key-ind":!n.sep&&!n.explicitKey?(n.start.push(this.sourceToken),n.explicitKey=!0):r||n.value?(s.push(this.sourceToken),t.items.push({start:s,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(n.explicitKey)if(n.sep)if(n.value)t.items.push({start:[],key:null,sep:[this.sourceToken]});else if(sn(n.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:null,sep:[this.sourceToken]}]});else if(Hc(n.key)&&!sn(n.sep,"newline")){let i=Jn(n.start),a=n.key,l=n.sep;l.push(this.sourceToken),delete n.key,delete n.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:a,sep:l}]})}else s.length>0?n.sep=n.sep.concat(s,this.sourceToken):n.sep.push(this.sourceToken);else if(sn(n.start,"newline"))Object.assign(n,{key:null,sep:[this.sourceToken]});else{let i=Jn(n.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]})}else n.sep?n.value||r?t.items.push({start:s,key:null,sep:[this.sourceToken]}):sn(n.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let i=this.flowScalar(this.type);r||n.value?(t.items.push({start:s,key:i,sep:[]}),this.onKeyLine=!0):n.sep?this.stack.push(i):(Object.assign(n,{key:i,sep:[]}),this.onKeyLine=!0);return}default:{let i=this.startBlockValue(t);if(i){if(i.type==="block-seq"){if(!n.explicitKey&&n.sep&&!sn(n.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else o&&t.items.push({start:s});this.stack.push(i);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(n.value){let o="end"in n.value?n.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(n.start,t.indent)){let r=t.items[t.items.length-2]?.value?.end;if(Array.isArray(r)){Cs(r,n.start),r.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return;case"anchor":case"tag":if(n.value||this.indent<=t.indent)break;n.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==t.indent)break;n.value||sn(n.start,"seq-item-ind")?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return}if(this.indent>t.indent){let o=this.startBlockValue(t);if(o){this.stack.push(o);return}}yield*this.pop(),yield*this.step()}*flowCollection(t){let n=t.items[t.items.length-1];if(this.type==="flow-error-end"){let o;do yield*this.pop(),o=this.peek(1);while(o?.type==="flow-collection")}else if(t.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!n||n.sep?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return;case"map-value-ind":!n||n.value?t.items.push({start:[],key:null,sep:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!n||n.value?t.items.push({start:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let r=this.flowScalar(this.type);!n||n.value?t.items.push({start:[],key:r,sep:[]}):n.sep?this.stack.push(r):Object.assign(n,{key:r,sep:[]});return}case"flow-map-end":case"flow-seq-end":t.end.push(this.sourceToken);return}let o=this.startBlockValue(t);o?this.stack.push(o):(yield*this.pop(),yield*this.step())}else{let o=this.peek(2);if(o.type==="block-map"&&(this.type==="map-value-ind"&&o.indent===t.indent||this.type==="newline"&&!o.items[o.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&o.type!=="flow-collection"){let r=Es(o),s=Jn(r);Lc(t);let i=t.end.splice(1,t.end.length);i.push(this.sourceToken);let a={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:s,key:t,sep:i}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=a}else yield*this.lineEnd(t)}}flowScalar(t){if(this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}return{type:t,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(t){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;let n=Es(t),o=Jn(n);return o.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;let n=Es(t),o=Jn(n);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(t,n){return this.type!=="comment"||this.indent<=n?!1:t.every(o=>o.type==="newline"||o.type==="space")}*documentEnd(t){this.type!=="doc-mode"&&(t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(t){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function Dh(e){let t=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||t&&new Zo||null,prettyErrors:t}}function zc(e,t={}){let{lineCounter:n,prettyErrors:o}=Dh(t),r=new Jo(n?.addNewLine),s=new Xo(t),i=null;for(let a of s.compose(r.parse(e),!0,e.length))if(!i)i=a;else if(i.options.logLevel!=="silent"){i.errors.push(new bt(a.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return o&&n&&(i.errors.forEach(la(e,n)),i.warnings.forEach(la(e,n))),i}function xa(e,t,n){let o;typeof t=="function"?o=t:n===void 0&&t&&typeof t=="object"&&(n=t);let r=zc(e,n);if(!r)return null;if(r.warnings.forEach(s=>rs(r.options.logLevel,s)),r.errors.length>0){if(r.options.logLevel!=="silent")throw r.errors[0];r.errors=[]}return r.toJS(Object.assign({reviver:o},n))}var L=require("react/jsx-runtime"),R=require("react");function Ae(e){if(typeof e=="string"||typeof e=="number")return""+e;let t="";if(Array.isArray(e))for(let n=0,o;n<e.length;n++)(o=Ae(e[n]))!==""&&(t+=(t&&" ")+o);else for(let n in e)e[n]&&(t+=(t&&" ")+n);return t}var $h={value:()=>{}};function Sn(){for(var e=0,t=arguments.length,n={},o;e<t;++e){if(!(o=arguments[e]+"")||o in n||/[\s.]/.test(o))throw new Error("illegal type: "+o);n[o]=[]}return new Ms(n)}function Ms(e){this._=e}function Rh(e,t){return e.trim().split(/^|\s+/).map(function(n){var o="",r=n.indexOf(".");if(r>=0&&(o=n.slice(r+1),n=n.slice(0,r)),n&&!t.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:o}})}Ms.prototype=Sn.prototype={constructor:Ms,on:function(e,t){var n=this._,o=Rh(e+"",n),r,s=-1,i=o.length;if(arguments.length<2){for(;++s<i;)if((r=(e=o[s]).type)&&(r=Lh(n[r],e.name)))return r;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++s<i;)if(r=(e=o[s]).type)n[r]=Bc(n[r],e.name,t);else if(t==null)for(r in n)n[r]=Bc(n[r],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new Ms(e)},call:function(e,t){if((r=arguments.length-2)>0)for(var n=new Array(r),o=0,r,s;o<r;++o)n[o]=arguments[o+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(s=this._[e],o=0,r=s.length;o<r;++o)s[o].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var o=this._[e],r=0,s=o.length;r<s;++r)o[r].value.apply(t,n)}};function Lh(e,t){for(var n=0,o=e.length,r;n<o;++n)if((r=e[n]).name===t)return r.value}function Bc(e,t,n){for(var o=0,r=e.length;o<r;++o)if(e[o].name===t){e[o]=$h,e=e.slice(0,o).concat(e.slice(o+1));break}return n!=null&&e.push({name:t,value:n}),e}var ka="http://www.w3.org/1999/xhtml",Fc={svg:"http://www.w3.org/2000/svg",xhtml:ka,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function Qo(e){var t=e+="",n=t.indexOf(":");return n>=0&&(t=e.slice(0,n))!=="xmlns"&&(e=e.slice(n+1)),Fc.hasOwnProperty(t)?{space:Fc[t],local:e}:e}function Hh(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===ka&&t.documentElement.namespaceURI===ka?t.createElement(e):t.createElementNS(n,e)}}function zh(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function Vc(e){var t=Qo(e);return(t.local?zh:Hh)(t)}function Bh(){}function Ts(e){return e==null?Bh:function(){return this.querySelector(e)}}function Fh(e){typeof e!="function"&&(e=Ts(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var s=t[r],i=s.length,a=o[r]=new Array(i),l,c,f=0;f<i;++f)(l=s[f])&&(c=e.call(l,l.__data__,f,s))&&("__data__"in l&&(c.__data__=l.__data__),a[f]=c);return new et(o,this._parents)}function Vh(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function Kh(){return[]}function Na(e){return e==null?Kh:function(){return this.querySelectorAll(e)}}function qh(e){return function(){return Vh(e.apply(this,arguments))}}function jh(e){typeof e=="function"?e=qh(e):e=Na(e);for(var t=this._groups,n=t.length,o=[],r=[],s=0;s<n;++s)for(var i=t[s],a=i.length,l,c=0;c<a;++c)(l=i[c])&&(o.push(e.call(l,l.__data__,c,i)),r.push(l));return new et(o,r)}function _a(e){return function(){return this.matches(e)}}function Kc(e){return function(t){return t.matches(e)}}var Uh=Array.prototype.find;function Wh(e){return function(){return Uh.call(this.children,e)}}function Yh(){return this.firstElementChild}function Xh(e){return this.select(e==null?Yh:Wh(typeof e=="function"?e:Kc(e)))}var Gh=Array.prototype.filter;function Zh(){return Array.from(this.children)}function Jh(e){return function(){return Gh.call(this.children,e)}}function Qh(e){return this.selectAll(e==null?Zh:Jh(typeof e=="function"?e:Kc(e)))}function em(e){typeof e!="function"&&(e=_a(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var s=t[r],i=s.length,a=o[r]=[],l,c=0;c<i;++c)(l=s[c])&&e.call(l,l.__data__,c,s)&&a.push(l);return new et(o,this._parents)}function qc(e){return new Array(e.length)}function tm(){return new et(this._enter||this._groups.map(qc),this._parents)}function As(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}As.prototype={constructor:As,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function nm(e){return function(){return e}}function om(e,t,n,o,r,s){for(var i=0,a,l=t.length,c=s.length;i<c;++i)(a=t[i])?(a.__data__=s[i],o[i]=a):n[i]=new As(e,s[i]);for(;i<l;++i)(a=t[i])&&(r[i]=a)}function rm(e,t,n,o,r,s,i){var a,l,c=new Map,f=t.length,p=s.length,u=new Array(f),g;for(a=0;a<f;++a)(l=t[a])&&(u[a]=g=i.call(l,l.__data__,a,t)+"",c.has(g)?r[a]=l:c.set(g,l));for(a=0;a<p;++a)g=i.call(e,s[a],a,s)+"",(l=c.get(g))?(o[a]=l,l.__data__=s[a],c.delete(g)):n[a]=new As(e,s[a]);for(a=0;a<f;++a)(l=t[a])&&c.get(u[a])===l&&(r[a]=l)}function sm(e){return e.__data__}function im(e,t){if(!arguments.length)return Array.from(this,sm);var n=t?rm:om,o=this._parents,r=this._groups;typeof e!="function"&&(e=nm(e));for(var s=r.length,i=new Array(s),a=new Array(s),l=new Array(s),c=0;c<s;++c){var f=o[c],p=r[c],u=p.length,g=am(e.call(f,f&&f.__data__,c,o)),b=g.length,m=a[c]=new Array(b),y=i[c]=new Array(b),v=l[c]=new Array(u);n(f,p,m,y,v,g,t);for(var k=0,w=0,x,_;k<b;++k)if(x=m[k]){for(k>=w&&(w=k+1);!(_=y[w])&&++w<b;);x._next=_||null}}return i=new et(i,o),i._enter=a,i._exit=l,i}function am(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function lm(){return new et(this._exit||this._groups.map(qc),this._parents)}function cm(e,t,n){var o=this.enter(),r=this,s=this.exit();return typeof e=="function"?(o=e(o),o&&(o=o.selection())):o=o.append(e+""),t!=null&&(r=t(r),r&&(r=r.selection())),n==null?s.remove():n(s),o&&r?o.merge(r).order():r}function um(e){for(var t=e.selection?e.selection():e,n=this._groups,o=t._groups,r=n.length,s=o.length,i=Math.min(r,s),a=new Array(r),l=0;l<i;++l)for(var c=n[l],f=o[l],p=c.length,u=a[l]=new Array(p),g,b=0;b<p;++b)(g=c[b]||f[b])&&(u[b]=g);for(;l<r;++l)a[l]=n[l];return new et(a,this._parents)}function dm(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var o=e[t],r=o.length-1,s=o[r],i;--r>=0;)(i=o[r])&&(s&&i.compareDocumentPosition(s)^4&&s.parentNode.insertBefore(i,s),s=i);return this}function fm(e){e||(e=pm);function t(p,u){return p&&u?e(p.__data__,u.__data__):!p-!u}for(var n=this._groups,o=n.length,r=new Array(o),s=0;s<o;++s){for(var i=n[s],a=i.length,l=r[s]=new Array(a),c,f=0;f<a;++f)(c=i[f])&&(l[f]=c);l.sort(t)}return new et(r,this._parents).order()}function pm(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function hm(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function mm(){return Array.from(this)}function gm(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,s=o.length;r<s;++r){var i=o[r];if(i)return i}return null}function wm(){let e=0;for(let t of this)++e;return e}function ym(){return!this.node()}function bm(e){for(var t=this._groups,n=0,o=t.length;n<o;++n)for(var r=t[n],s=0,i=r.length,a;s<i;++s)(a=r[s])&&e.call(a,a.__data__,s,r);return this}function vm(e){return function(){this.removeAttribute(e)}}function xm(e){return function(){this.removeAttributeNS(e.space,e.local)}}function km(e,t){return function(){this.setAttribute(e,t)}}function Sm(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function Nm(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function _m(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function Em(e,t){var n=Qo(e);if(arguments.length<2){var o=this.node();return n.local?o.getAttributeNS(n.space,n.local):o.getAttribute(n)}return this.each((t==null?n.local?xm:vm:typeof t=="function"?n.local?_m:Nm:n.local?Sm:km)(n,t))}function jc(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function Cm(e){return function(){this.style.removeProperty(e)}}function Mm(e,t,n){return function(){this.style.setProperty(e,t,n)}}function Am(e,t,n){return function(){var o=t.apply(this,arguments);o==null?this.style.removeProperty(e):this.style.setProperty(e,o,n)}}function Tm(e,t,n){return arguments.length>1?this.each((t==null?Cm:typeof t=="function"?Am:Mm)(e,t,n??"")):Nn(this.node(),e)}function Nn(e,t){return e.style.getPropertyValue(t)||jc(e).getComputedStyle(e,null).getPropertyValue(t)}function Im(e){return function(){delete this[e]}}function Om(e,t){return function(){this[e]=t}}function Dm(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function Pm(e,t){return arguments.length>1?this.each((t==null?Im:typeof t=="function"?Dm:Om)(e,t)):this.node()[e]}function Uc(e){return e.trim().split(/^|\s+/)}function Ea(e){return e.classList||new Wc(e)}function Wc(e){this._node=e,this._names=Uc(e.getAttribute("class")||"")}Wc.prototype={add:function(e){var t=this._names.indexOf(e);t<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function Yc(e,t){for(var n=Ea(e),o=-1,r=t.length;++o<r;)n.add(t[o])}function Xc(e,t){for(var n=Ea(e),o=-1,r=t.length;++o<r;)n.remove(t[o])}function $m(e){return function(){Yc(this,e)}}function Rm(e){return function(){Xc(this,e)}}function Lm(e,t){return function(){(t.apply(this,arguments)?Yc:Xc)(this,e)}}function Hm(e,t){var n=Uc(e+"");if(arguments.length<2){for(var o=Ea(this.node()),r=-1,s=n.length;++r<s;)if(!o.contains(n[r]))return!1;return!0}return this.each((typeof t=="function"?Lm:t?$m:Rm)(n,t))}function zm(){this.textContent=""}function Bm(e){return function(){this.textContent=e}}function Fm(e){return function(){var t=e.apply(this,arguments);this.textContent=t??""}}function Vm(e){return arguments.length?this.each(e==null?zm:(typeof e=="function"?Fm:Bm)(e)):this.node().textContent}function Km(){this.innerHTML=""}function qm(e){return function(){this.innerHTML=e}}function jm(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??""}}function Um(e){return arguments.length?this.each(e==null?Km:(typeof e=="function"?jm:qm)(e)):this.node().innerHTML}function Wm(){this.nextSibling&&this.parentNode.appendChild(this)}function Ym(){return this.each(Wm)}function Xm(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function Gm(){return this.each(Xm)}function Zm(e){var t=typeof e=="function"?e:Vc(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function Jm(){return null}function Qm(e,t){var n=typeof e=="function"?e:Vc(e),o=t==null?Jm:typeof t=="function"?t:Ts(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),o.apply(this,arguments)||null)})}function eg(){var e=this.parentNode;e&&e.removeChild(this)}function tg(){return this.each(eg)}function ng(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function og(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function rg(e){return this.select(e?og:ng)}function sg(e){return arguments.length?this.property("__data__",e):this.node().__data__}function ig(e){return function(t){e.call(this,t,this.__data__)}}function ag(e){return e.trim().split(/^|\s+/).map(function(t){var n="",o=t.indexOf(".");return o>=0&&(n=t.slice(o+1),t=t.slice(0,o)),{type:t,name:n}})}function lg(e){return function(){var t=this.__on;if(t){for(var n=0,o=-1,r=t.length,s;n<r;++n)s=t[n],(!e.type||s.type===e.type)&&s.name===e.name?this.removeEventListener(s.type,s.listener,s.options):t[++o]=s;++o?t.length=o:delete this.__on}}}function cg(e,t,n){return function(){var o=this.__on,r,s=ig(t);if(o){for(var i=0,a=o.length;i<a;++i)if((r=o[i]).type===e.type&&r.name===e.name){this.removeEventListener(r.type,r.listener,r.options),this.addEventListener(r.type,r.listener=s,r.options=n),r.value=t;return}}this.addEventListener(e.type,s,n),r={type:e.type,name:e.name,value:t,listener:s,options:n},o?o.push(r):this.__on=[r]}}function ug(e,t,n){var o=ag(e+""),r,s=o.length,i;if(arguments.length<2){var a=this.node().__on;if(a){for(var l=0,c=a.length,f;l<c;++l)for(r=0,f=a[l];r<s;++r)if((i=o[r]).type===f.type&&i.name===f.name)return f.value}return}for(a=t?cg:lg,r=0;r<s;++r)this.each(a(o[r],t,n));return this}function Gc(e,t,n){var o=jc(e),r=o.CustomEvent;typeof r=="function"?r=new r(t,n):(r=o.document.createEvent("Event"),n?(r.initEvent(t,n.bubbles,n.cancelable),r.detail=n.detail):r.initEvent(t,!1,!1)),e.dispatchEvent(r)}function dg(e,t){return function(){return Gc(this,e,t)}}function fg(e,t){return function(){return Gc(this,e,t.apply(this,arguments))}}function pg(e,t){return this.each((typeof t=="function"?fg:dg)(e,t))}function*hg(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,s=o.length,i;r<s;++r)(i=o[r])&&(yield i)}var Zc=[null];function et(e,t){this._groups=e,this._parents=t}function _n(){return new et([[document.documentElement]],Zc)}function mg(){return this}et.prototype=_n.prototype={constructor:et,select:Fh,selectAll:jh,selectChild:Xh,selectChildren:Qh,filter:em,data:im,enter:tm,exit:lm,join:cm,merge:um,selection:mg,order:dm,sort:fm,call:hm,nodes:mm,node:gm,size:wm,empty:ym,each:bm,attr:Em,style:Tm,property:Pm,classed:Hm,text:Vm,html:Um,raise:Ym,lower:Gm,append:Zm,insert:Qm,remove:tg,clone:rg,datum:sg,on:ug,dispatch:pg,[Symbol.iterator]:hg};function Ke(e){return typeof e=="string"?new et([[document.querySelector(e)]],[document.documentElement]):new et([[e]],Zc)}var gg=0;function wg(){return new Sa}function Sa(){this._="@"+(++gg).toString(36)}Sa.prototype=wg.prototype={constructor:Sa,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function yg(e){let t;for(;t=e.sourceEvent;)e=t;return e}function Ge(e,t){if(e=yg(e),t===void 0&&(t=e.currentTarget),t){var n=t.ownerSVGElement||t;if(n.createSVGPoint){var o=n.createSVGPoint();return o.x=e.clientX,o.y=e.clientY,o=o.matrixTransform(t.getScreenCTM().inverse()),[o.x,o.y]}if(t.getBoundingClientRect){var r=t.getBoundingClientRect();return[e.clientX-r.left-t.clientLeft,e.clientY-r.top-t.clientTop]}}return[e.pageX,e.pageY]}var bg={passive:!1},er={capture:!0,passive:!1};function Ca(e){e.stopImmediatePropagation()}function Qn(e){e.preventDefault(),e.stopImmediatePropagation()}function Aa(e){var t=e.document.documentElement,n=Ke(e).on("dragstart.drag",Qn,er);"onselectstart"in t?n.on("selectstart.drag",Qn,er):(t.__noselect=t.style.MozUserSelect,t.style.MozUserSelect="none")}function Ta(e,t){var n=e.document.documentElement,o=Ke(e).on("dragstart.drag",null);t&&(o.on("click.drag",Qn,er),setTimeout(function(){o.on("click.drag",null)},0)),"onselectstart"in n?o.on("selectstart.drag",null):(n.style.MozUserSelect=n.__noselect,delete n.__noselect)}var Is=e=>()=>e;function Ma(e,{sourceEvent:t,subject:n,target:o,identifier:r,active:s,x:i,y:a,dx:l,dy:c,dispatch:f}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},subject:{value:n,enumerable:!0,configurable:!0},target:{value:o,enumerable:!0,configurable:!0},identifier:{value:r,enumerable:!0,configurable:!0},active:{value:s,enumerable:!0,configurable:!0},x:{value:i,enumerable:!0,configurable:!0},y:{value:a,enumerable:!0,configurable:!0},dx:{value:l,enumerable:!0,configurable:!0},dy:{value:c,enumerable:!0,configurable:!0},_:{value:f}})}Ma.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function vg(e){return!e.ctrlKey&&!e.button}function xg(){return this.parentNode}function kg(e,t){return t??{x:e.x,y:e.y}}function Sg(){return navigator.maxTouchPoints||"ontouchstart"in this}function Ia(){var e=vg,t=xg,n=kg,o=Sg,r={},s=Sn("start","drag","end"),i=0,a,l,c,f,p=0;function u(x){x.on("mousedown.drag",g).filter(o).on("touchstart.drag",y).on("touchmove.drag",v,bg).on("touchend.drag touchcancel.drag",k).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function g(x,_){if(!(f||!e.call(this,x,_))){var N=w(this,t.call(this,x,_),x,_,"mouse");N&&(Ke(x.view).on("mousemove.drag",b,er).on("mouseup.drag",m,er),Aa(x.view),Ca(x),c=!1,a=x.clientX,l=x.clientY,N("start",x))}}function b(x){if(Qn(x),!c){var _=x.clientX-a,N=x.clientY-l;c=_*_+N*N>p}r.mouse("drag",x)}function m(x){Ke(x.view).on("mousemove.drag mouseup.drag",null),Ta(x.view,c),Qn(x),r.mouse("end",x)}function y(x,_){if(e.call(this,x,_)){var N=x.changedTouches,M=t.call(this,x,_),C=N.length,A,j;for(A=0;A<C;++A)(j=w(this,M,x,_,N[A].identifier,N[A]))&&(Ca(x),j("start",x,N[A]))}}function v(x){var _=x.changedTouches,N=_.length,M,C;for(M=0;M<N;++M)(C=r[_[M].identifier])&&(Qn(x),C("drag",x,_[M]))}function k(x){var _=x.changedTouches,N=_.length,M,C;for(f&&clearTimeout(f),f=setTimeout(function(){f=null},500),M=0;M<N;++M)(C=r[_[M].identifier])&&(Ca(x),C("end",x,_[M]))}function w(x,_,N,M,C,A){var j=s.copy(),z=Ge(A||N,_),F,B,S;if((S=n.call(x,new Ma("beforestart",{sourceEvent:N,target:u,identifier:C,active:i,x:z[0],y:z[1],dx:0,dy:0,dispatch:j}),M))!=null)return F=S.x-z[0]||0,B=S.y-z[1]||0,function T(I,P,O){var $=z,q;switch(I){case"start":r[C]=T,q=i++;break;case"end":delete r[C],--i;case"drag":z=Ge(O||P,_),q=i;break}j.call(I,x,new Ma(I,{sourceEvent:P,subject:S,target:u,identifier:C,active:q,x:z[0]+F,y:z[1]+B,dx:z[0]-$[0],dy:z[1]-$[1],dispatch:j}),M)}}return u.filter=function(x){return arguments.length?(e=typeof x=="function"?x:Is(!!x),u):e},u.container=function(x){return arguments.length?(t=typeof x=="function"?x:Is(x),u):t},u.subject=function(x){return arguments.length?(n=typeof x=="function"?x:Is(x),u):n},u.touchable=function(x){return arguments.length?(o=typeof x=="function"?x:Is(!!x),u):o},u.on=function(){var x=s.on.apply(s,arguments);return x===s?u:x},u.clickDistance=function(x){return arguments.length?(p=(x=+x)*x,u):Math.sqrt(p)},u}function oo(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function or(e,t){var n=Object.create(e.prototype);for(var o in t)n[o]=t[o];return n}function an(){}var An=.7,no=1/An,eo="\\s*([+-]?\\d+)\\s*",tr="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",$t="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",Ng=/^#([0-9a-f]{3,8})$/,_g=new RegExp(`^rgb\\(${eo},${eo},${eo}\\)$`),Eg=new RegExp(`^rgb\\(${$t},${$t},${$t}\\)$`),Cg=new RegExp(`^rgba\\(${eo},${eo},${eo},${tr}\\)$`),Mg=new RegExp(`^rgba\\(${$t},${$t},${$t},${tr}\\)$`),Ag=new RegExp(`^hsl\\(${tr},${$t},${$t}\\)$`),Tg=new RegExp(`^hsla\\(${tr},${$t},${$t},${tr}\\)$`),Jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};oo(an,jt,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Qc,formatHex:Qc,formatHex8:Ig,formatHsl:Og,formatRgb:eu,toString:eu});function Qc(){return this.rgb().formatHex()}function Ig(){return this.rgb().formatHex8()}function Og(){return cu(this).formatHsl()}function eu(){return this.rgb().formatRgb()}function jt(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=Ng.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?tu(t):n===3?new He(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?Os(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?Os(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=_g.exec(e))?new He(t[1],t[2],t[3],1):(t=Eg.exec(e))?new He(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=Cg.exec(e))?Os(t[1],t[2],t[3],t[4]):(t=Mg.exec(e))?Os(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=Ag.exec(e))?ru(t[1],t[2]/100,t[3]/100,1):(t=Tg.exec(e))?ru(t[1],t[2]/100,t[3]/100,t[4]):Jc.hasOwnProperty(e)?tu(Jc[e]):e==="transparent"?new He(NaN,NaN,NaN,0):null}function tu(e){return new He(e>>16&255,e>>8&255,e&255,1)}function Os(e,t,n,o){return o<=0&&(e=t=n=NaN),new He(e,t,n,o)}function La(e){return e instanceof an||(e=jt(e)),e?(e=e.rgb(),new He(e.r,e.g,e.b,e.opacity)):new He}function rr(e,t,n,o){return arguments.length===1?La(e):new He(e,t,n,o??1)}function He(e,t,n,o){this.r=+e,this.g=+t,this.b=+n,this.opacity=+o}oo(He,rr,or(an,{brighter(e){return e=e==null?no:Math.pow(no,e),new He(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?An:Math.pow(An,e),new He(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new He(Cn(this.r),Cn(this.g),Cn(this.b),Ps(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:nu,formatHex:nu,formatHex8:Dg,formatRgb:ou,toString:ou}));function nu(){return`#${En(this.r)}${En(this.g)}${En(this.b)}`}function Dg(){return`#${En(this.r)}${En(this.g)}${En(this.b)}${En((isNaN(this.opacity)?1:this.opacity)*255)}`}function ou(){let e=Ps(this.opacity);return`${e===1?"rgb(":"rgba("}${Cn(this.r)}, ${Cn(this.g)}, ${Cn(this.b)}${e===1?")":`, ${e})`}`}function Ps(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function Cn(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function En(e){return e=Cn(e),(e<16?"0":"")+e.toString(16)}function ru(e,t,n,o){return o<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new xt(e,t,n,o)}function cu(e){if(e instanceof xt)return new xt(e.h,e.s,e.l,e.opacity);if(e instanceof an||(e=jt(e)),!e)return new xt;if(e instanceof xt)return e;e=e.rgb();var t=e.r/255,n=e.g/255,o=e.b/255,r=Math.min(t,n,o),s=Math.max(t,n,o),i=NaN,a=s-r,l=(s+r)/2;return a?(t===s?i=(n-o)/a+(n<o)*6:n===s?i=(o-t)/a+2:i=(t-n)/a+4,a/=l<.5?s+r:2-s-r,i*=60):a=l>0&&l<1?0:i,new xt(i,a,l,e.opacity)}function Rs(e,t,n,o){return arguments.length===1?cu(e):new xt(e,t,n,o??1)}function xt(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}oo(xt,Rs,or(an,{brighter(e){return e=e==null?no:Math.pow(no,e),new xt(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?An:Math.pow(An,e),new xt(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,o=n+(n<.5?n:1-n)*t,r=2*n-o;return new He(Oa(e>=240?e-240:e+120,r,o),Oa(e,r,o),Oa(e<120?e+240:e-120,r,o),this.opacity)},clamp(){return new xt(su(this.h),Ds(this.s),Ds(this.l),Ps(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=Ps(this.opacity);return`${e===1?"hsl(":"hsla("}${su(this.h)}, ${Ds(this.s)*100}%, ${Ds(this.l)*100}%${e===1?")":`, ${e})`}`}}));function su(e){return e=(e||0)%360,e<0?e+360:e}function Ds(e){return Math.max(0,Math.min(1,e||0))}function Oa(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}var uu=Math.PI/180,du=180/Math.PI,$s=18,fu=.96422,pu=1,hu=.82521,mu=4/29,to=6/29,gu=3*to*to,Pg=to*to*to;function wu(e){if(e instanceof Rt)return new Rt(e.l,e.a,e.b,e.opacity);if(e instanceof qt)return bu(e);e instanceof He||(e=La(e));var t=Ra(e.r),n=Ra(e.g),o=Ra(e.b),r=Da((.2225045*t+.7168786*n+.0606169*o)/pu),s,i;return t===n&&n===o?s=i=r:(s=Da((.4360747*t+.3850649*n+.1430804*o)/fu),i=Da((.0139322*t+.0971045*n+.7141733*o)/hu)),new Rt(116*r-16,500*(s-r),200*(r-i),e.opacity)}function yu(e,t,n,o){return arguments.length===1?wu(e):new Rt(e,t,n,o??1)}function Rt(e,t,n,o){this.l=+e,this.a=+t,this.b=+n,this.opacity=+o}oo(Rt,yu,or(an,{brighter(e){return new Rt(this.l+$s*(e??1),this.a,this.b,this.opacity)},darker(e){return new Rt(this.l-$s*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=fu*Pa(t),e=pu*Pa(e),n=hu*Pa(n),new He($a(3.1338561*t-1.6168667*e-.4906146*n),$a(-.9787684*t+1.9161415*e+.033454*n),$a(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function Da(e){return e>Pg?Math.pow(e,1/3):e/gu+mu}function Pa(e){return e>to?e*e*e:gu*(e-mu)}function $a(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function Ra(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function $g(e){if(e instanceof qt)return new qt(e.h,e.c,e.l,e.opacity);if(e instanceof Rt||(e=wu(e)),e.a===0&&e.b===0)return new qt(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*du;return new qt(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function Ls(e,t,n,o){return arguments.length===1?$g(e):new qt(e,t,n,o??1)}function qt(e,t,n,o){this.h=+e,this.c=+t,this.l=+n,this.opacity=+o}function bu(e){if(isNaN(e.h))return new Rt(e.l,0,0,e.opacity);var t=e.h*uu;return new Rt(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}oo(qt,Ls,or(an,{brighter(e){return new qt(this.h,this.c,this.l+$s*(e??1),this.opacity)},darker(e){return new qt(this.h,this.c,this.l-$s*(e??1),this.opacity)},rgb(){return bu(this).rgb()}}));var vu=-.14861,Ha=1.78277,za=-.29227,Hs=-.90649,nr=1.97294,iu=nr*Hs,au=nr*Ha,lu=Ha*za-Hs*vu;function Rg(e){if(e instanceof Mn)return new Mn(e.h,e.s,e.l,e.opacity);e instanceof He||(e=La(e));var t=e.r/255,n=e.g/255,o=e.b/255,r=(lu*o+iu*t-au*n)/(lu+iu-au),s=o-r,i=(nr*(n-r)-za*s)/Hs,a=Math.sqrt(i*i+s*s)/(nr*r*(1-r)),l=a?Math.atan2(i,s)*du-120:NaN;return new Mn(l<0?l+360:l,a,r,e.opacity)}function zs(e,t,n,o){return arguments.length===1?Rg(e):new Mn(e,t,n,o??1)}function Mn(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}oo(Mn,zs,or(an,{brighter(e){return e=e==null?no:Math.pow(no,e),new Mn(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?An:Math.pow(An,e),new Mn(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*uu,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),o=Math.cos(e),r=Math.sin(e);return new He(255*(t+n*(vu*o+Ha*r)),255*(t+n*(za*o+Hs*r)),255*(t+n*(nr*o)),this.opacity)}}));function Su(e,t,n,o,r){var s=e*e,i=s*e;return((1-3*e+3*s-i)*t+(4-6*s+3*i)*n+(1+3*e+3*s-3*i)*o+i*r)/6}function Lg(e){var t=e.length-1;return function(n){var o=n<=0?n=0:n>=1?(n=1,t-1):Math.floor(n*t),r=e[o],s=e[o+1],i=o>0?e[o-1]:2*r-s,a=o<t-1?e[o+2]:2*s-r;return Su((n-o/t)*t,i,r,s,a)}}function Hg(e){var t=e.length;return function(n){var o=Math.floor(((n%=1)<0?++n:n)*t),r=e[(o+t-1)%t],s=e[o%t],i=e[(o+1)%t],a=e[(o+2)%t];return Su((n-o/t)*t,r,s,i,a)}}var Fs=e=>()=>e;function Nu(e,t){return function(n){return e+n*t}}function zg(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(o){return Math.pow(e+o*t,n)}}function Ka(e,t){var n=t-e;return n?Nu(e,n>180||n<-180?n-360*Math.round(n/360):n):Fs(isNaN(e)?t:e)}function Bg(e){return(e=+e)==1?Ze:function(t,n){return n-t?zg(t,n,e):Fs(isNaN(t)?n:t)}}function Ze(e,t){var n=t-e;return n?Nu(e,n):Fs(isNaN(e)?t:e)}var sr=(function e(t){var n=Bg(t);function o(r,s){var i=n((r=rr(r)).r,(s=rr(s)).r),a=n(r.g,s.g),l=n(r.b,s.b),c=Ze(r.opacity,s.opacity);return function(f){return r.r=i(f),r.g=a(f),r.b=l(f),r.opacity=c(f),r+""}}return o.gamma=e,o})(1);function _u(e){return function(t){var n=t.length,o=new Array(n),r=new Array(n),s=new Array(n),i,a;for(i=0;i<n;++i)a=rr(t[i]),o[i]=a.r||0,r[i]=a.g||0,s[i]=a.b||0;return o=e(o),r=e(r),s=e(s),a.opacity=1,function(l){return a.r=o(l),a.g=r(l),a.b=s(l),a+""}}}var F_=_u(Lg),V_=_u(Hg);function Fg(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,o=t.slice(),r;return function(s){for(r=0;r<n;++r)o[r]=e[r]*(1-s)+t[r]*s;return o}}function Vg(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Kg(e,t){var n=t?t.length:0,o=e?Math.min(n,e.length):0,r=new Array(o),s=new Array(n),i;for(i=0;i<o;++i)r[i]=ro(e[i],t[i]);for(;i<n;++i)s[i]=t[i];return function(a){for(i=0;i<o;++i)s[i]=r[i](a);return s}}function qg(e,t){var n=new Date;return e=+e,t=+t,function(o){return n.setTime(e*(1-o)+t*o),n}}function kt(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function jg(e,t){var n={},o={},r;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(r in t)r in e?n[r]=ro(e[r],t[r]):o[r]=t[r];return function(s){for(r in n)o[r]=n[r](s);return o}}var Fa=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Ba=new RegExp(Fa.source,"g");function Ug(e){return function(){return e}}function Wg(e){return function(t){return e(t)+""}}function qa(e,t){var n=Fa.lastIndex=Ba.lastIndex=0,o,r,s,i=-1,a=[],l=[];for(e=e+"",t=t+"";(o=Fa.exec(e))&&(r=Ba.exec(t));)(s=r.index)>n&&(s=t.slice(n,s),a[i]?a[i]+=s:a[++i]=s),(o=o[0])===(r=r[0])?a[i]?a[i]+=r:a[++i]=r:(a[++i]=null,l.push({i,x:kt(o,r)})),n=Ba.lastIndex;return n<t.length&&(s=t.slice(n),a[i]?a[i]+=s:a[++i]=s),a.length<2?l[0]?Wg(l[0].x):Ug(t):(t=l.length,function(c){for(var f=0,p;f<t;++f)a[(p=l[f]).i]=p.x(c);return a.join("")})}function ro(e,t){var n=typeof t,o;return t==null||n==="boolean"?Fs(t):(n==="number"?kt:n==="string"?(o=jt(t))?(t=o,sr):qa:t instanceof jt?sr:t instanceof Date?qg:Vg(t)?Fg:Array.isArray(t)?Kg:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?jg:kt)(e,t)}var xu=180/Math.PI,Va={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function Eu(e,t,n,o,r,s){var i,a,l;return(i=Math.sqrt(e*e+t*t))&&(e/=i,t/=i),(l=e*n+t*o)&&(n-=e*l,o-=t*l),(a=Math.sqrt(n*n+o*o))&&(n/=a,o/=a,l/=a),e*o<t*n&&(e=-e,t=-t,l=-l,i=-i),{translateX:r,translateY:s,rotate:Math.atan2(t,e)*xu,skewX:Math.atan(l)*xu,scaleX:i,scaleY:a}}var Bs;function Yg(e){let t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?Va:Eu(t.a,t.b,t.c,t.d,t.e,t.f)}function Xg(e){return e==null||(Bs||(Bs=document.createElementNS("http://www.w3.org/2000/svg","g")),Bs.setAttribute("transform",e),!(e=Bs.transform.baseVal.consolidate()))?Va:(e=e.matrix,Eu(e.a,e.b,e.c,e.d,e.e,e.f))}function Cu(e,t,n,o){function r(c){return c.length?c.pop()+" ":""}function s(c,f,p,u,g,b){if(c!==p||f!==u){var m=g.push("translate(",null,t,null,n);b.push({i:m-4,x:kt(c,p)},{i:m-2,x:kt(f,u)})}else(p||u)&&g.push("translate("+p+t+u+n)}function i(c,f,p,u){c!==f?(c-f>180?f+=360:f-c>180&&(c+=360),u.push({i:p.push(r(p)+"rotate(",null,o)-2,x:kt(c,f)})):f&&p.push(r(p)+"rotate("+f+o)}function a(c,f,p,u){c!==f?u.push({i:p.push(r(p)+"skewX(",null,o)-2,x:kt(c,f)}):f&&p.push(r(p)+"skewX("+f+o)}function l(c,f,p,u,g,b){if(c!==p||f!==u){var m=g.push(r(g)+"scale(",null,",",null,")");b.push({i:m-4,x:kt(c,p)},{i:m-2,x:kt(f,u)})}else(p!==1||u!==1)&&g.push(r(g)+"scale("+p+","+u+")")}return function(c,f){var p=[],u=[];return c=e(c),f=e(f),s(c.translateX,c.translateY,f.translateX,f.translateY,p,u),i(c.rotate,f.rotate,p,u),a(c.skewX,f.skewX,p,u),l(c.scaleX,c.scaleY,f.scaleX,f.scaleY,p,u),c=f=null,function(g){for(var b=-1,m=u.length,y;++b<m;)p[(y=u[b]).i]=y.x(g);return p.join("")}}}var Mu=Cu(Yg,"px, ","px)","deg)"),Au=Cu(Xg,", ",")",")"),Gg=1e-12;function ku(e){return((e=Math.exp(e))+1/e)/2}function Zg(e){return((e=Math.exp(e))-1/e)/2}function Jg(e){return((e=Math.exp(2*e))-1)/(e+1)}var so=(function e(t,n,o){function r(s,i){var a=s[0],l=s[1],c=s[2],f=i[0],p=i[1],u=i[2],g=f-a,b=p-l,m=g*g+b*b,y,v;if(m<Gg)v=Math.log(u/c)/t,y=function(M){return[a+M*g,l+M*b,c*Math.exp(t*M*v)]};else{var k=Math.sqrt(m),w=(u*u-c*c+o*m)/(2*c*n*k),x=(u*u-c*c-o*m)/(2*u*n*k),_=Math.log(Math.sqrt(w*w+1)-w),N=Math.log(Math.sqrt(x*x+1)-x);v=(N-_)/t,y=function(M){var C=M*v,A=ku(_),j=c/(n*k)*(A*Jg(t*C+_)-Zg(_));return[a+j*g,l+j*b,c*A/ku(t*C+_)]}}return y.duration=Math.abs(v)*1e3*t/Math.SQRT2,y}return r.rho=function(s){var i=Math.max(.001,+s),a=i*i,l=a*a;return e(i,a,l)},r})(Math.SQRT2,2,4);function Tu(e){return function(t,n){var o=e((t=Rs(t)).h,(n=Rs(n)).h),r=Ze(t.s,n.s),s=Ze(t.l,n.l),i=Ze(t.opacity,n.opacity);return function(a){return t.h=o(a),t.s=r(a),t.l=s(a),t.opacity=i(a),t+""}}}var K_=Tu(Ka),q_=Tu(Ze);function Iu(e){return function(t,n){var o=e((t=Ls(t)).h,(n=Ls(n)).h),r=Ze(t.c,n.c),s=Ze(t.l,n.l),i=Ze(t.opacity,n.opacity);return function(a){return t.h=o(a),t.c=r(a),t.l=s(a),t.opacity=i(a),t+""}}}var j_=Iu(Ka),U_=Iu(Ze);function Ou(e){return(function t(n){n=+n;function o(r,s){var i=e((r=zs(r)).h,(s=zs(s)).h),a=Ze(r.s,s.s),l=Ze(r.l,s.l),c=Ze(r.opacity,s.opacity);return function(f){return r.h=i(f),r.s=a(f),r.l=l(Math.pow(f,n)),r.opacity=c(f),r+""}}return o.gamma=t,o})(1)}var W_=Ou(Ka),Y_=Ou(Ze);var io=0,ar=0,ir=0,Pu=1e3,Vs,lr,Ks=0,Tn=0,js=0,cr=typeof performance=="object"&&performance.now?performance:Date,$u=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function Us(){return Tn||($u(Qg),Tn=cr.now()+js)}function Qg(){Tn=0}function qs(){this._call=this._time=this._next=null}qs.prototype=Ua.prototype={constructor:qs,restart:function(e,t,n){if(typeof e!="function")throw new TypeError("callback is not a function");n=(n==null?Us():+n)+(t==null?0:+t),!this._next&&lr!==this&&(lr?lr._next=this:Vs=this,lr=this),this._call=e,this._time=n,ja()},stop:function(){this._call&&(this._call=null,this._time=1/0,ja())}};function Ua(e,t,n){var o=new qs;return o.restart(e,t,n),o}function ew(){Us(),++io;for(var e=Vs,t;e;)(t=Tn-e._time)>=0&&e._call.call(void 0,t),e=e._next;--io}function Du(){Tn=(Ks=cr.now())+js,io=ar=0;try{ew()}finally{io=0,nw(),Tn=0}}function tw(){var e=cr.now(),t=e-Ks;t>Pu&&(js-=t,Ks=e)}function nw(){for(var e,t=Vs,n,o=1/0;t;)t._call?(o>t._time&&(o=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:Vs=n);lr=e,ja(o)}function ja(e){if(!io){ar&&(ar=clearTimeout(ar));var t=e-Tn;t>24?(e<1/0&&(ar=setTimeout(Du,Math.ceil(e-cr.now()-js)+1)),ir&&(ir=clearInterval(ir))):(ir||(Ks=cr.now(),ir=setInterval(tw,Pu)),io=1,$u(Du))}}function Wa(e,t,n){var o=new qs;return t=t==null?0:+t,o.restart(r=>{o.stop(),e(r+t)},t,n),o}function Lu(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var Ya=3,Z_=(function e(t){t=+t;function n(o){return Math.pow(o,t)}return n.exponent=e,n})(Ya),J_=(function e(t){t=+t;function n(o){return 1-Math.pow(1-o,t)}return n.exponent=e,n})(Ya),Q_=(function e(t){t=+t;function n(o){return((o*=2)<=1?Math.pow(o,t):2-Math.pow(2-o,t))/2}return n.exponent=e,n})(Ya),ow=Math.PI,eE=ow/2;function Ws(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var Ru=4/11,tE=6/11,nE=8/11,oE=3/4,rE=9/11,sE=10/11,iE=15/16,aE=21/22,lE=63/64,cE=1/Ru/Ru;var Xa=1.70158,uE=(function e(t){t=+t;function n(o){return(o=+o)*o*(t*(o-1)+o)}return n.overshoot=e,n})(Xa),dE=(function e(t){t=+t;function n(o){return--o*o*((o+1)*t+o)+1}return n.overshoot=e,n})(Xa),fE=(function e(t){t=+t;function n(o){return((o*=2)<1?o*o*((t+1)*o-t):(o-=2)*o*((t+1)*o+t)+2)/2}return n.overshoot=e,n})(Xa),ao=2*Math.PI,Ga=1,Za=.3,pE=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=ao);function r(s){return t*Ws(- --s)*Math.sin((o-s)/n)}return r.amplitude=function(s){return e(s,n*ao)},r.period=function(s){return e(t,s)},r})(Ga,Za),hE=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=ao);function r(s){return 1-t*Ws(s=+s)*Math.sin((s+o)/n)}return r.amplitude=function(s){return e(s,n*ao)},r.period=function(s){return e(t,s)},r})(Ga,Za),mE=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=ao);function r(s){return((s=s*2-1)<0?t*Ws(-s)*Math.sin((o-s)/n):2-t*Ws(s)*Math.sin((o+s)/n))/2}return r.amplitude=function(s){return e(s,n*ao)},r.period=function(s){return e(t,s)},r})(Ga,Za);var rw=Sn("start","end","cancel","interrupt"),sw=[],Bu=0,Hu=1,Ja=2,Ys=3,zu=4,Qa=5,Xs=6;function Gs(e,t,n,o,r,s){var i=e.__transition;if(!i)e.__transition={};else if(n in i)return;iw(e,n,{name:t,index:o,group:r,on:rw,tween:sw,time:s.time,delay:s.delay,duration:s.duration,ease:s.ease,timer:null,state:Bu})}function el(e,t){var n=St(e,t);if(n.state>Bu)throw new Error("too late; already scheduled");return n}function Lt(e,t){var n=St(e,t);if(n.state>Ys)throw new Error("too late; already running");return n}function St(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw new Error("transition not found");return n}function iw(e,t,n){var o=e.__transition,r;o[t]=n,n.timer=Ua(s,0,n.time);function s(c){n.state=Hu,n.timer.restart(i,n.delay,n.time),n.delay<=c&&i(c-n.delay)}function i(c){var f,p,u,g;if(n.state!==Hu)return l();for(f in o)if(g=o[f],g.name===n.name){if(g.state===Ys)return Wa(i);g.state===zu?(g.state=Xs,g.timer.stop(),g.on.call("interrupt",e,e.__data__,g.index,g.group),delete o[f]):+f<t&&(g.state=Xs,g.timer.stop(),g.on.call("cancel",e,e.__data__,g.index,g.group),delete o[f])}if(Wa(function(){n.state===Ys&&(n.state=zu,n.timer.restart(a,n.delay,n.time),a(c))}),n.state=Ja,n.on.call("start",e,e.__data__,n.index,n.group),n.state===Ja){for(n.state=Ys,r=new Array(u=n.tween.length),f=0,p=-1;f<u;++f)(g=n.tween[f].value.call(e,e.__data__,n.index,n.group))&&(r[++p]=g);r.length=p+1}}function a(c){for(var f=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=Qa,1),p=-1,u=r.length;++p<u;)r[p].call(e,f);n.state===Qa&&(n.on.call("end",e,e.__data__,n.index,n.group),l())}function l(){n.state=Xs,n.timer.stop(),delete o[t];for(var c in o)return;delete e.__transition}}function ur(e,t){var n=e.__transition,o,r,s=!0,i;if(n){t=t==null?null:t+"";for(i in n){if((o=n[i]).name!==t){s=!1;continue}r=o.state>Ja&&o.state<Qa,o.state=Xs,o.timer.stop(),o.on.call(r?"interrupt":"cancel",e,e.__data__,o.index,o.group),delete n[i]}s&&delete e.__transition}}function aw(e){return this.each(function(){ur(this,e)})}function lw(e,t){var n,o;return function(){var r=Lt(this,e),s=r.tween;if(s!==n){o=n=s;for(var i=0,a=o.length;i<a;++i)if(o[i].name===t){o=o.slice(),o.splice(i,1);break}}r.tween=o}}function cw(e,t,n){var o,r;if(typeof n!="function")throw new Error;return function(){var s=Lt(this,e),i=s.tween;if(i!==o){r=(o=i).slice();for(var a={name:t,value:n},l=0,c=r.length;l<c;++l)if(r[l].name===t){r[l]=a;break}l===c&&r.push(a)}s.tween=r}}function uw(e,t){var n=this._id;if(e+="",arguments.length<2){for(var o=St(this.node(),n).tween,r=0,s=o.length,i;r<s;++r)if((i=o[r]).name===e)return i.value;return null}return this.each((t==null?lw:cw)(n,e,t))}function tl(e,t,n){var o=e._id;return e.each(function(){var r=Lt(this,o);(r.value||(r.value={}))[t]=n.apply(this,arguments)}),function(r){return St(r,o).value[t]}}function Fu(e,t){var n;return(typeof t=="number"?kt:t instanceof jt?sr:(n=jt(t))?(t=n,sr):qa)(e,t)}function dw(e){return function(){this.removeAttribute(e)}}function fw(e){return function(){this.removeAttributeNS(e.space,e.local)}}function pw(e,t,n){var o,r=n+"",s;return function(){var i=this.getAttribute(e);return i===r?null:i===o?s:s=t(o=i,n)}}function hw(e,t,n){var o,r=n+"",s;return function(){var i=this.getAttributeNS(e.space,e.local);return i===r?null:i===o?s:s=t(o=i,n)}}function mw(e,t,n){var o,r,s;return function(){var i,a=n(this),l;return a==null?void this.removeAttribute(e):(i=this.getAttribute(e),l=a+"",i===l?null:i===o&&l===r?s:(r=l,s=t(o=i,a)))}}function gw(e,t,n){var o,r,s;return function(){var i,a=n(this),l;return a==null?void this.removeAttributeNS(e.space,e.local):(i=this.getAttributeNS(e.space,e.local),l=a+"",i===l?null:i===o&&l===r?s:(r=l,s=t(o=i,a)))}}function ww(e,t){var n=Qo(e),o=n==="transform"?Au:Fu;return this.attrTween(e,typeof t=="function"?(n.local?gw:mw)(n,o,tl(this,"attr."+e,t)):t==null?(n.local?fw:dw)(n):(n.local?hw:pw)(n,o,t))}function yw(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function bw(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function vw(e,t){var n,o;function r(){var s=t.apply(this,arguments);return s!==o&&(n=(o=s)&&bw(e,s)),n}return r._value=t,r}function xw(e,t){var n,o;function r(){var s=t.apply(this,arguments);return s!==o&&(n=(o=s)&&yw(e,s)),n}return r._value=t,r}function kw(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!="function")throw new Error;var o=Qo(e);return this.tween(n,(o.local?vw:xw)(o,t))}function Sw(e,t){return function(){el(this,e).delay=+t.apply(this,arguments)}}function Nw(e,t){return t=+t,function(){el(this,e).delay=t}}function _w(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?Sw:Nw)(t,e)):St(this.node(),t).delay}function Ew(e,t){return function(){Lt(this,e).duration=+t.apply(this,arguments)}}function Cw(e,t){return t=+t,function(){Lt(this,e).duration=t}}function Mw(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?Ew:Cw)(t,e)):St(this.node(),t).duration}function Aw(e,t){if(typeof t!="function")throw new Error;return function(){Lt(this,e).ease=t}}function Tw(e){var t=this._id;return arguments.length?this.each(Aw(t,e)):St(this.node(),t).ease}function Iw(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!="function")throw new Error;Lt(this,e).ease=n}}function Ow(e){if(typeof e!="function")throw new Error;return this.each(Iw(this._id,e))}function Dw(e){typeof e!="function"&&(e=_a(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var s=t[r],i=s.length,a=o[r]=[],l,c=0;c<i;++c)(l=s[c])&&e.call(l,l.__data__,c,s)&&a.push(l);return new Wt(o,this._parents,this._name,this._id)}function Pw(e){if(e._id!==this._id)throw new Error;for(var t=this._groups,n=e._groups,o=t.length,r=n.length,s=Math.min(o,r),i=new Array(o),a=0;a<s;++a)for(var l=t[a],c=n[a],f=l.length,p=i[a]=new Array(f),u,g=0;g<f;++g)(u=l[g]||c[g])&&(p[g]=u);for(;a<o;++a)i[a]=t[a];return new Wt(i,this._parents,this._name,this._id)}function $w(e){return(e+"").trim().split(/^|\s+/).every(function(t){var n=t.indexOf(".");return n>=0&&(t=t.slice(0,n)),!t||t==="start"})}function Rw(e,t,n){var o,r,s=$w(t)?el:Lt;return function(){var i=s(this,e),a=i.on;a!==o&&(r=(o=a).copy()).on(t,n),i.on=r}}function Lw(e,t){var n=this._id;return arguments.length<2?St(this.node(),n).on.on(e):this.each(Rw(n,e,t))}function Hw(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function zw(){return this.on("end.remove",Hw(this._id))}function Bw(e){var t=this._name,n=this._id;typeof e!="function"&&(e=Ts(e));for(var o=this._groups,r=o.length,s=new Array(r),i=0;i<r;++i)for(var a=o[i],l=a.length,c=s[i]=new Array(l),f,p,u=0;u<l;++u)(f=a[u])&&(p=e.call(f,f.__data__,u,a))&&("__data__"in f&&(p.__data__=f.__data__),c[u]=p,Gs(c[u],t,n,u,c,St(f,n)));return new Wt(s,this._parents,t,n)}function Fw(e){var t=this._name,n=this._id;typeof e!="function"&&(e=Na(e));for(var o=this._groups,r=o.length,s=[],i=[],a=0;a<r;++a)for(var l=o[a],c=l.length,f,p=0;p<c;++p)if(f=l[p]){for(var u=e.call(f,f.__data__,p,l),g,b=St(f,n),m=0,y=u.length;m<y;++m)(g=u[m])&&Gs(g,t,n,m,u,b);s.push(u),i.push(f)}return new Wt(s,i,t,n)}var Vw=_n.prototype.constructor;function Kw(){return new Vw(this._groups,this._parents)}function qw(e,t){var n,o,r;return function(){var s=Nn(this,e),i=(this.style.removeProperty(e),Nn(this,e));return s===i?null:s===n&&i===o?r:r=t(n=s,o=i)}}function Vu(e){return function(){this.style.removeProperty(e)}}function jw(e,t,n){var o,r=n+"",s;return function(){var i=Nn(this,e);return i===r?null:i===o?s:s=t(o=i,n)}}function Uw(e,t,n){var o,r,s;return function(){var i=Nn(this,e),a=n(this),l=a+"";return a==null&&(l=a=(this.style.removeProperty(e),Nn(this,e))),i===l?null:i===o&&l===r?s:(r=l,s=t(o=i,a))}}function Ww(e,t){var n,o,r,s="style."+t,i="end."+s,a;return function(){var l=Lt(this,e),c=l.on,f=l.value[s]==null?a||(a=Vu(t)):void 0;(c!==n||r!==f)&&(o=(n=c).copy()).on(i,r=f),l.on=o}}function Yw(e,t,n){var o=(e+="")=="transform"?Mu:Fu;return t==null?this.styleTween(e,qw(e,o)).on("end.style."+e,Vu(e)):typeof t=="function"?this.styleTween(e,Uw(e,o,tl(this,"style."+e,t))).each(Ww(this._id,e)):this.styleTween(e,jw(e,o,t),n).on("end.style."+e,null)}function Xw(e,t,n){return function(o){this.style.setProperty(e,t.call(this,o),n)}}function Gw(e,t,n){var o,r;function s(){var i=t.apply(this,arguments);return i!==r&&(o=(r=i)&&Xw(e,i,n)),o}return s._value=t,s}function Zw(e,t,n){var o="style."+(e+="");if(arguments.length<2)return(o=this.tween(o))&&o._value;if(t==null)return this.tween(o,null);if(typeof t!="function")throw new Error;return this.tween(o,Gw(e,t,n??""))}function Jw(e){return function(){this.textContent=e}}function Qw(e){return function(){var t=e(this);this.textContent=t??""}}function ey(e){return this.tween("text",typeof e=="function"?Qw(tl(this,"text",e)):Jw(e==null?"":e+""))}function ty(e){return function(t){this.textContent=e.call(this,t)}}function ny(e){var t,n;function o(){var r=e.apply(this,arguments);return r!==n&&(t=(n=r)&&ty(r)),t}return o._value=e,o}function oy(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;return this.tween(t,ny(e))}function ry(){for(var e=this._name,t=this._id,n=Ku(),o=this._groups,r=o.length,s=0;s<r;++s)for(var i=o[s],a=i.length,l,c=0;c<a;++c)if(l=i[c]){var f=St(l,t);Gs(l,e,n,c,i,{time:f.time+f.delay+f.duration,delay:0,duration:f.duration,ease:f.ease})}return new Wt(o,this._parents,e,n)}function sy(){var e,t,n=this,o=n._id,r=n.size();return new Promise(function(s,i){var a={value:i},l={value:function(){--r===0&&s()}};n.each(function(){var c=Lt(this,o),f=c.on;f!==e&&(t=(e=f).copy(),t._.cancel.push(a),t._.interrupt.push(a),t._.end.push(l)),c.on=t}),r===0&&s()})}var iy=0;function Wt(e,t,n,o){this._groups=e,this._parents=t,this._name=n,this._id=o}function ay(e){return _n().transition(e)}function Ku(){return++iy}var Ut=_n.prototype;Wt.prototype=ay.prototype={constructor:Wt,select:Bw,selectAll:Fw,selectChild:Ut.selectChild,selectChildren:Ut.selectChildren,filter:Dw,merge:Pw,selection:Kw,transition:ry,call:Ut.call,nodes:Ut.nodes,node:Ut.node,size:Ut.size,empty:Ut.empty,each:Ut.each,on:Lw,attr:ww,attrTween:kw,style:Yw,styleTween:Zw,text:ey,textTween:oy,remove:zw,tween:uw,delay:_w,duration:Mw,ease:Tw,easeVarying:Ow,end:sy,[Symbol.iterator]:Ut[Symbol.iterator]};var ly={time:null,delay:0,duration:250,ease:Lu};function cy(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw new Error(`transition ${t} not found`);return n}function uy(e){var t,n;e instanceof Wt?(t=e._id,e=e._name):(t=Ku(),(n=ly).time=Us(),e=e==null?null:e+"");for(var o=this._groups,r=o.length,s=0;s<r;++s)for(var i=o[s],a=i.length,l,c=0;c<a;++c)(l=i[c])&&Gs(l,e,t,c,i,n||cy(l,t));return new Wt(o,this._parents,e,t)}_n.prototype.interrupt=aw;_n.prototype.transition=uy;var Zs=e=>()=>e;function dy(e,{sourceEvent:t,target:n,transform:o,dispatch:r}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},transform:{value:o,enumerable:!0,configurable:!0},_:{value:r}})}function Yt(e,t,n){this.k=e,this.x=t,this.y=n}Yt.prototype={constructor:Yt,scale:function(e){return e===1?this:new Yt(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new Yt(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var fr=new Yt(1,0,0);ol.prototype=Yt.prototype;function ol(e){for(;!e.__zoom;)if(!(e=e.parentNode))return fr;return e.__zoom}function nl(e){e.stopImmediatePropagation()}function dr(e){e.preventDefault(),e.stopImmediatePropagation()}function fy(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function py(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function qu(){return this.__zoom||fr}function hy(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function my(){return navigator.maxTouchPoints||"ontouchstart"in this}function gy(e,t,n){var o=e.invertX(t[0][0])-n[0][0],r=e.invertX(t[1][0])-n[1][0],s=e.invertY(t[0][1])-n[0][1],i=e.invertY(t[1][1])-n[1][1];return e.translate(r>o?(o+r)/2:Math.min(0,o)||Math.max(0,r),i>s?(s+i)/2:Math.min(0,s)||Math.max(0,i))}function rl(){var e=fy,t=py,n=gy,o=hy,r=my,s=[0,1/0],i=[[-1/0,-1/0],[1/0,1/0]],a=250,l=so,c=Sn("start","zoom","end"),f,p,u,g=500,b=150,m=0,y=10;function v(S){S.property("__zoom",qu).on("wheel.zoom",C,{passive:!1}).on("mousedown.zoom",A).on("dblclick.zoom",j).filter(r).on("touchstart.zoom",z).on("touchmove.zoom",F).on("touchend.zoom touchcancel.zoom",B).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}v.transform=function(S,T,I,P){var O=S.selection?S.selection():S;O.property("__zoom",qu),S!==O?_(S,T,I,P):O.interrupt().each(function(){N(this,arguments).event(P).start().zoom(null,typeof T=="function"?T.apply(this,arguments):T).end()})},v.scaleBy=function(S,T,I,P){v.scaleTo(S,function(){var O=this.__zoom.k,$=typeof T=="function"?T.apply(this,arguments):T;return O*$},I,P)},v.scaleTo=function(S,T,I,P){v.transform(S,function(){var O=t.apply(this,arguments),$=this.__zoom,q=I==null?x(O):typeof I=="function"?I.apply(this,arguments):I,K=$.invert(q),Y=typeof T=="function"?T.apply(this,arguments):T;return n(w(k($,Y),q,K),O,i)},I,P)},v.translateBy=function(S,T,I,P){v.transform(S,function(){return n(this.__zoom.translate(typeof T=="function"?T.apply(this,arguments):T,typeof I=="function"?I.apply(this,arguments):I),t.apply(this,arguments),i)},null,P)},v.translateTo=function(S,T,I,P,O){v.transform(S,function(){var $=t.apply(this,arguments),q=this.__zoom,K=P==null?x($):typeof P=="function"?P.apply(this,arguments):P;return n(fr.translate(K[0],K[1]).scale(q.k).translate(typeof T=="function"?-T.apply(this,arguments):-T,typeof I=="function"?-I.apply(this,arguments):-I),$,i)},P,O)};function k(S,T){return T=Math.max(s[0],Math.min(s[1],T)),T===S.k?S:new Yt(T,S.x,S.y)}function w(S,T,I){var P=T[0]-I[0]*S.k,O=T[1]-I[1]*S.k;return P===S.x&&O===S.y?S:new Yt(S.k,P,O)}function x(S){return[(+S[0][0]+ +S[1][0])/2,(+S[0][1]+ +S[1][1])/2]}function _(S,T,I,P){S.on("start.zoom",function(){N(this,arguments).event(P).start()}).on("interrupt.zoom end.zoom",function(){N(this,arguments).event(P).end()}).tween("zoom",function(){var O=this,$=arguments,q=N(O,$).event(P),K=t.apply(O,$),Y=I==null?x(K):typeof I=="function"?I.apply(O,$):I,ne=Math.max(K[1][0]-K[0][0],K[1][1]-K[0][1]),G=O.__zoom,te=typeof T=="function"?T.apply(O,$):T,ie=l(G.invert(Y).concat(ne/G.k),te.invert(Y).concat(ne/te.k));return function(oe){if(oe===1)oe=te;else{var V=ie(oe),Z=ne/V[2];oe=new Yt(Z,Y[0]-V[0]*Z,Y[1]-V[1]*Z)}q.zoom(null,oe)}})}function N(S,T,I){return!I&&S.__zooming||new M(S,T)}function M(S,T){this.that=S,this.args=T,this.active=0,this.sourceEvent=null,this.extent=t.apply(S,T),this.taps=0}M.prototype={event:function(S){return S&&(this.sourceEvent=S),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(S,T){return this.mouse&&S!=="mouse"&&(this.mouse[1]=T.invert(this.mouse[0])),this.touch0&&S!=="touch"&&(this.touch0[1]=T.invert(this.touch0[0])),this.touch1&&S!=="touch"&&(this.touch1[1]=T.invert(this.touch1[0])),this.that.__zoom=T,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(S){var T=Ke(this.that).datum();c.call(S,this.that,new dy(S,{sourceEvent:this.sourceEvent,target:v,transform:this.that.__zoom,dispatch:c}),T)}};function C(S,...T){if(!e.apply(this,arguments))return;var I=N(this,T).event(S),P=this.__zoom,O=Math.max(s[0],Math.min(s[1],P.k*Math.pow(2,o.apply(this,arguments)))),$=Ge(S);if(I.wheel)(I.mouse[0][0]!==$[0]||I.mouse[0][1]!==$[1])&&(I.mouse[1]=P.invert(I.mouse[0]=$)),clearTimeout(I.wheel);else{if(P.k===O)return;I.mouse=[$,P.invert($)],ur(this),I.start()}dr(S),I.wheel=setTimeout(q,b),I.zoom("mouse",n(w(k(P,O),I.mouse[0],I.mouse[1]),I.extent,i));function q(){I.wheel=null,I.end()}}function A(S,...T){if(u||!e.apply(this,arguments))return;var I=S.currentTarget,P=N(this,T,!0).event(S),O=Ke(S.view).on("mousemove.zoom",Y,!0).on("mouseup.zoom",ne,!0),$=Ge(S,I),q=S.clientX,K=S.clientY;Aa(S.view),nl(S),P.mouse=[$,this.__zoom.invert($)],ur(this),P.start();function Y(G){if(dr(G),!P.moved){var te=G.clientX-q,ie=G.clientY-K;P.moved=te*te+ie*ie>m}P.event(G).zoom("mouse",n(w(P.that.__zoom,P.mouse[0]=Ge(G,I),P.mouse[1]),P.extent,i))}function ne(G){O.on("mousemove.zoom mouseup.zoom",null),Ta(G.view,P.moved),dr(G),P.event(G).end()}}function j(S,...T){if(e.apply(this,arguments)){var I=this.__zoom,P=Ge(S.changedTouches?S.changedTouches[0]:S,this),O=I.invert(P),$=I.k*(S.shiftKey?.5:2),q=n(w(k(I,$),P,O),t.apply(this,T),i);dr(S),a>0?Ke(this).transition().duration(a).call(_,q,P,S):Ke(this).call(v.transform,q,P,S)}}function z(S,...T){if(e.apply(this,arguments)){var I=S.touches,P=I.length,O=N(this,T,S.changedTouches.length===P).event(S),$,q,K,Y;for(nl(S),q=0;q<P;++q)K=I[q],Y=Ge(K,this),Y=[Y,this.__zoom.invert(Y),K.identifier],O.touch0?!O.touch1&&O.touch0[2]!==Y[2]&&(O.touch1=Y,O.taps=0):(O.touch0=Y,$=!0,O.taps=1+!!f);f&&(f=clearTimeout(f)),$&&(O.taps<2&&(p=Y[0],f=setTimeout(function(){f=null},g)),ur(this),O.start())}}function F(S,...T){if(this.__zooming){var I=N(this,T).event(S),P=S.changedTouches,O=P.length,$,q,K,Y;for(dr(S),$=0;$<O;++$)q=P[$],K=Ge(q,this),I.touch0&&I.touch0[2]===q.identifier?I.touch0[0]=K:I.touch1&&I.touch1[2]===q.identifier&&(I.touch1[0]=K);if(q=I.that.__zoom,I.touch1){var ne=I.touch0[0],G=I.touch0[1],te=I.touch1[0],ie=I.touch1[1],oe=(oe=te[0]-ne[0])*oe+(oe=te[1]-ne[1])*oe,V=(V=ie[0]-G[0])*V+(V=ie[1]-G[1])*V;q=k(q,Math.sqrt(oe/V)),K=[(ne[0]+te[0])/2,(ne[1]+te[1])/2],Y=[(G[0]+ie[0])/2,(G[1]+ie[1])/2]}else if(I.touch0)K=I.touch0[0],Y=I.touch0[1];else return;I.zoom("touch",n(w(q,K,Y),I.extent,i))}}function B(S,...T){if(this.__zooming){var I=N(this,T).event(S),P=S.changedTouches,O=P.length,$,q;for(nl(S),u&&clearTimeout(u),u=setTimeout(function(){u=null},g),$=0;$<O;++$)q=P[$],I.touch0&&I.touch0[2]===q.identifier?delete I.touch0:I.touch1&&I.touch1[2]===q.identifier&&delete I.touch1;if(I.touch1&&!I.touch0&&(I.touch0=I.touch1,delete I.touch1),I.touch0)I.touch0[1]=this.__zoom.invert(I.touch0[0]);else if(I.end(),I.taps===2&&(q=Ge(q,this),Math.hypot(p[0]-q[0],p[1]-q[1])<y)){var K=Ke(this).on("dblclick.zoom");K&&K.apply(this,arguments)}}}return v.wheelDelta=function(S){return arguments.length?(o=typeof S=="function"?S:Zs(+S),v):o},v.filter=function(S){return arguments.length?(e=typeof S=="function"?S:Zs(!!S),v):e},v.touchable=function(S){return arguments.length?(r=typeof S=="function"?S:Zs(!!S),v):r},v.extent=function(S){return arguments.length?(t=typeof S=="function"?S:Zs([[+S[0][0],+S[0][1]],[+S[1][0],+S[1][1]]]),v):t},v.scaleExtent=function(S){return arguments.length?(s[0]=+S[0],s[1]=+S[1],v):[s[0],s[1]]},v.translateExtent=function(S){return arguments.length?(i[0][0]=+S[0][0],i[1][0]=+S[1][0],i[0][1]=+S[0][1],i[1][1]=+S[1][1],v):[[i[0][0],i[0][1]],[i[1][0],i[1][1]]]},v.constrain=function(S){return arguments.length?(n=S,v):n},v.duration=function(S){return arguments.length?(a=+S,v):a},v.interpolate=function(S){return arguments.length?(l=S,v):l},v.on=function(){var S=c.on.apply(c,arguments);return S===c?v:S},v.clickDistance=function(S){return arguments.length?(m=(S=+S)*S,v):Math.sqrt(m)},v.tapDistance=function(S){return arguments.length?(y=+S,v):y},v}var tt={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:t,sourceHandle:n,targetHandle:o})=>`Couldn't create edge for ${e} handle id: "${e==="source"?n:o}", edge id: ${t}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},fo=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],cl=["Enter"," ","Escape"],ul={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:t,y:n})=>`Moved selected node ${e}. New position, x: ${t}, y: ${n}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},dn;(function(e){e.Strict="strict",e.Loose="loose"})(dn||(dn={}));var Xt;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(Xt||(Xt={}));var In;(function(e){e.Partial="partial",e.Full="full"})(In||(In={}));var dl={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},Ht;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(Ht||(Ht={}));var co;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(co||(co={}));var ee;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(ee||(ee={}));var ju={[ee.Left]:ee.Right,[ee.Right]:ee.Left,[ee.Top]:ee.Bottom,[ee.Bottom]:ee.Top},fl=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,rd=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),pl=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var hr=(e,t=[0,0])=>{let{width:n,height:o}=lt(e),r=e.origin??t,s=n*r[0],i=o*r[1];return{x:e.position.x-s,y:e.position.y-i}},hl=(e,t={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let n=!1,o=e.reduce((r,s)=>{let i=typeof s=="string",a=!t.nodeLookup&&!i?s:void 0;return t.nodeLookup&&(a=i?t.nodeLookup.get(s):pl(s)?s:t.nodeLookup.get(s.id)),a?(n=!0,oi(r,ei(a,t.nodeOrigin))):r},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return n?ri(o):{x:0,y:0,width:0,height:0}},po=(e,t={})=>{let n={x:1/0,y:1/0,x2:-1/0,y2:-1/0},o=!1;return e.forEach(r=>{(t.filter===void 0||t.filter(r))&&(n=oi(n,ei(r)),o=!0)}),o?ri(n):{x:0,y:0,width:0,height:0}},ti=(e,t,[n,o,r]=[0,0,1],s=!1,i=!1)=>{let a=(t.x-n)/r,l=(t.y-o)/r,c=t.width/r,f=t.height/r,p=[];for(let u of e.values()){let{measured:g,selectable:b=!0,hidden:m=!1}=u;if(i&&!b||m)continue;let y=g.width??u.width??u.initialWidth??0,v=g.height??u.height??u.initialHeight??0,{x:k,y:w}=u.internals.positionAbsolute,x=cd(a,l,c,f,k,w,y,v),_=y*v,N=s&&x>0;(!u.internals.handleBounds||N||x>=_||u.dragging)&&p.push(u)}return p},sd=(e,t)=>{let n=new Set;return e.forEach(o=>{n.add(o.id)}),t.filter(o=>n.has(o.source)||n.has(o.target))};function wy(e,t){let n=new Map,o=t?.nodes?new Set(t.nodes.map(r=>r.id)):null;return e.forEach(r=>{let s;if(t?.includeHiddenNodes){let{width:i,height:a}=lt(r);s=i>0&&a>0}else s=!!(r.measured.width&&r.measured.height&&!r.hidden);s&&(!o||o.has(r.id))&&n.set(r.id,r)}),n}async function id({nodes:e,width:t,height:n,panZoom:o,minZoom:r,maxZoom:s},i){if(e.size===0)return!0;let a=wy(e,i),l=po(a),c=gr(l,t,n,i?.minZoom??r,i?.maxZoom??s,i?.padding??.1);return await o.setViewport(c,{duration:i?.duration,ease:i?.ease,interpolate:i?.interpolate}),!0}function ml({nodeId:e,nextPosition:t,nodeLookup:n,nodeOrigin:o=[0,0],nodeExtent:r,onError:s}){let i=n.get(e),a=i.parentId?n.get(i.parentId):void 0,{x:l,y:c}=a?a.internals.positionAbsolute:{x:0,y:0},f=i.origin??o,p=i.extent||r;if(i.extent==="parent"&&!i.expandParent)if(!a)s?.("005",tt.error005());else{let{width:g,height:b}=lt(a);g&&b&&(p=[[l,c],[l+g,c+b]])}else a&&Pn(i.extent)&&(p=[[i.extent[0][0]+l,i.extent[0][1]+c],[i.extent[1][0]+l,i.extent[1][1]+c]]);let u=Pn(p)?On(t,p,i.measured):t;return(i.measured.width===void 0||i.measured.height===void 0)&&s?.("015",tt.error015()),{position:{x:u.x-l+(i.measured.width??0)*f[0],y:u.y-c+(i.measured.height??0)*f[1]},positionAbsolute:u}}async function ad({nodesToRemove:e=[],edgesToRemove:t=[],nodes:n,edges:o,onBeforeDelete:r}){let s=new Set(e.map(u=>u.id)),i=[];for(let u of n){if(u.deletable===!1)continue;let g=s.has(u.id),b=!g&&u.parentId&&i.find(m=>m.id===u.parentId);(g||b)&&i.push(u)}let a=new Set(t.map(u=>u.id)),l=o.filter(u=>u.deletable!==!1),f=sd(i,l);for(let u of l)a.has(u.id)&&!f.find(b=>b.id===u.id)&&f.push(u);if(!r)return{edges:f,nodes:i};let p=await r({nodes:i,edges:f});return typeof p=="boolean"?p?{edges:f,nodes:i}:{edges:[],nodes:[]}:p}var uo=(e,t=0,n=1)=>Math.min(Math.max(e,t),n),On=(e={x:0,y:0},t,n)=>({x:uo(e.x,t[0][0],t[1][0]-(n?.width??0)),y:uo(e.y,t[0][1],t[1][1]-(n?.height??0))});function ld(e,t,n){let{width:o,height:r}=lt(n),{x:s,y:i}=n.internals.positionAbsolute;return On(e,[[s,i],[s+o,i+r]],t)}var Uu=(e,t,n)=>e<t?uo(Math.abs(e-t),1,t)/t:e>n?-uo(Math.abs(e-n),1,t)/t:0,ni=(e,t,n=15,o=40)=>{let r=Uu(e.x,o,t.width-o)*n,s=Uu(e.y,o,t.height-o)*n;return[r,s]},oi=(e,t)=>({x:Math.min(e.x,t.x),y:Math.min(e.y,t.y),x2:Math.max(e.x2,t.x2),y2:Math.max(e.y2,t.y2)}),ll=({x:e,y:t,width:n,height:o})=>({x:e,y:t,x2:e+n,y2:t+o}),ri=({x:e,y:t,x2:n,y2:o})=>({x:e,y:t,width:n-e,height:o-t}),ho=(e,t=[0,0])=>{let{x:n,y:o}=pl(e)?e.internals.positionAbsolute:hr(e,t);return{x:n,y:o,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},ei=(e,t=[0,0])=>{let{x:n,y:o}=pl(e)?e.internals.positionAbsolute:hr(e,t);return{x:n,y:o,x2:n+(e.measured?.width??e.width??e.initialWidth??0),y2:o+(e.measured?.height??e.height??e.initialHeight??0)}},gl=(e,t)=>ri(oi(ll(e),ll(t))),cd=(e,t,n,o,r,s,i,a)=>{let l=Math.max(0,Math.min(e+n,r+i)-Math.max(e,r)),c=Math.max(0,Math.min(t+o,s+a)-Math.max(t,s));return Math.ceil(l*c)},mr=(e,t)=>cd(e.x,e.y,e.width,e.height,t.x,t.y,t.width,t.height),wl=e=>it(e.width)&&it(e.height)&&it(e.x)&&it(e.y),it=e=>!isNaN(e)&&isFinite(e),yl=(e,t)=>(n,o)=>{},mo=(e,t=[1,1])=>({x:t[0]*Math.round(e.x/t[0]),y:t[1]*Math.round(e.y/t[1])}),go=({x:e,y:t},[n,o,r],s=!1,i=[1,1])=>{let a={x:(e-n)/r,y:(t-o)/r};return s?mo(a,i):a},Dn=({x:e,y:t},[n,o,r])=>({x:e*r+n,y:t*r+o});function lo(e,t){if(typeof e=="number")return Math.floor((t-t/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(n)}if(typeof e=="string"&&e.endsWith("%")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(t*n*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function yy(e,t,n){if(typeof e=="string"||typeof e=="number"){let o=lo(e,n),r=lo(e,t);return{top:o,right:r,bottom:o,left:r,x:r*2,y:o*2}}if(typeof e=="object"){let o=lo(e.top??e.y??0,n),r=lo(e.bottom??e.y??0,n),s=lo(e.left??e.x??0,t),i=lo(e.right??e.x??0,t);return{top:o,right:i,bottom:r,left:s,x:s+i,y:o+r}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function by(e,t,n,o,r,s){let{x:i,y:a}=Dn(e,[t,n,o]),{x:l,y:c}=Dn({x:e.x+e.width,y:e.y+e.height},[t,n,o]),f=r-l,p=s-c;return{left:Math.floor(i),top:Math.floor(a),right:Math.floor(f),bottom:Math.floor(p)}}var gr=(e,t,n,o,r,s)=>{let i=yy(s,t,n),a=(t-i.x)/e.width,l=(n-i.y)/e.height,c=Math.min(a,l),f=uo(c,o,r),p=e.x+e.width/2,u=e.y+e.height/2,g=t/2-p*f,b=n/2-u*f,m=by(e,g,b,f,t,n),y={left:Math.min(m.left-i.left,0),top:Math.min(m.top-i.top,0),right:Math.min(m.right-i.right,0),bottom:Math.min(m.bottom-i.bottom,0)};return{x:g-y.left+y.right,y:b-y.top+y.bottom,zoom:f}},wo=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function Pn(e){return e!=null&&e!=="parent"}function lt(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function bl(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function vl(e,t={width:0,height:0},n,o,r){let s={...e},i=o.get(n);if(i){let a=i.origin||r;s.x+=i.internals.positionAbsolute.x-(t.width??0)*a[0],s.y+=i.internals.positionAbsolute.y-(t.height??0)*a[1]}return s}function xl(e,t){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}function ud(){let e,t;return{promise:new Promise((o,r)=>{e=o,t=r}),resolve:e,reject:t}}function dd(e){return{...ul,...e||{}}}function kl(e){return e===null?null:e?"valid":"invalid"}function pr(e,{snapGrid:t=[0,0],snapToGrid:n=!1,transform:o,containerBounds:r}){let{x:s,y:i}=at(e),a=go({x:s-(r?.left??0),y:i-(r?.top??0)},o),{x:l,y:c}=n?mo(a,t):a;return{xSnapped:l,ySnapped:c,...a}}var si=e=>({width:e.offsetWidth,height:e.offsetHeight}),Sl=e=>e?.getRootNode?.()||window?.document,vy=["INPUT","SELECT","TEXTAREA"];function Nl(e){let t=e.composedPath?.()?.[0]||e.target;return t?.nodeType!==1?!1:vy.includes(t.nodeName)||t.hasAttribute("contenteditable")||!!t.closest(".nokey")}var _l=e=>"clientX"in e,at=(e,t)=>{let n=_l(e),o=n?e.clientX:e.touches?.[0].clientX,r=n?e.clientY:e.touches?.[0].clientY;return{x:o-(t?.left??0),y:r-(t?.top??0)}},Wu=(e,t,n,o,r)=>{let s=t.querySelectorAll(`.${e}`);return!s||!s.length?null:Array.from(s).map(i=>{let a=i.getBoundingClientRect();return{id:i.getAttribute("data-handleid"),type:e,nodeId:r,position:i.getAttribute("data-handlepos"),x:(a.left-n.left)/o,y:(a.top-n.top)/o,...si(i)}})};function ii({sourceX:e,sourceY:t,targetX:n,targetY:o,sourceControlX:r,sourceControlY:s,targetControlX:i,targetControlY:a}){let l=e*.125+r*.375+i*.375+n*.125,c=t*.125+s*.375+a*.375+o*.125,f=Math.abs(l-e),p=Math.abs(c-t);return[l,c,f,p]}function Js(e,t){return e>=0?.5*e:t*25*Math.sqrt(-e)}function Yu({pos:e,x1:t,y1:n,x2:o,y2:r,c:s}){switch(e){case ee.Left:return[t-Js(t-o,s),n];case ee.Right:return[t+Js(o-t,s),n];case ee.Top:return[t,n-Js(n-r,s)];case ee.Bottom:return[t,n+Js(r-n,s)]}}function ai({sourceX:e,sourceY:t,sourcePosition:n=ee.Bottom,targetX:o,targetY:r,targetPosition:s=ee.Top,curvature:i=.25}){let[a,l]=Yu({pos:n,x1:e,y1:t,x2:o,y2:r,c:i}),[c,f]=Yu({pos:s,x1:o,y1:r,x2:e,y2:t,c:i}),[p,u,g,b]=ii({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:a,sourceControlY:l,targetControlX:c,targetControlY:f});return[`M${e},${t} C${a},${l} ${c},${f} ${o},${r}`,p,u,g,b]}function El({sourceX:e,sourceY:t,targetX:n,targetY:o}){let r=Math.abs(n-e)/2,s=n<e?n+r:n-r,i=Math.abs(o-t)/2,a=o<t?o+i:o-i;return[s,a,r,i]}function fd({sourceNode:e,targetNode:t,selected:n=!1,zIndex:o=0,elevateOnSelect:r=!1,zIndexMode:s="basic"}){if(s==="manual")return o;let i=r&&n?o+1e3:o,a=Math.max(e.parentId||r&&e.selected?e.internals.z:0,t.parentId||r&&t.selected?t.internals.z:0);return i+a}function pd({sourceNode:e,targetNode:t,width:n,height:o,transform:r}){let s=oi(ei(e),ei(t));s.x===s.x2&&(s.x2+=1),s.y===s.y2&&(s.y2+=1);let i={x:-r[0]/r[2],y:-r[1]/r[2],width:n/r[2],height:o/r[2]};return mr(i,ri(s))>0}var xy=({source:e,sourceHandle:t,target:n,targetHandle:o})=>`xy-edge__${e}${t||""}-${n}${o||""}`,ky=(e,t)=>t.some(n=>n.source===e.source&&n.target===e.target&&(n.sourceHandle===e.sourceHandle||!n.sourceHandle&&!e.sourceHandle)&&(n.targetHandle===e.targetHandle||!n.targetHandle&&!e.targetHandle)),hd=(e,t,n={})=>{if(!e.source||!e.target)return n.onError?.("006",tt.error006()),t;let o=n.getEdgeId||xy,r;return fl(e)?r={...e}:r={...e,id:o(e)},ky(r,t)?t:(r.sourceHandle===null&&delete r.sourceHandle,r.targetHandle===null&&delete r.targetHandle,t.concat(r))};function li({sourceX:e,sourceY:t,targetX:n,targetY:o}){let[r,s,i,a]=El({sourceX:e,sourceY:t,targetX:n,targetY:o});return[`M ${e},${t}L ${n},${o}`,r,s,i,a]}var Xu={[ee.Left]:{x:-1,y:0},[ee.Right]:{x:1,y:0},[ee.Top]:{x:0,y:-1},[ee.Bottom]:{x:0,y:1}},Sy=({source:e,sourcePosition:t=ee.Bottom,target:n})=>t===ee.Left||t===ee.Right?e.x<n.x?{x:1,y:0}:{x:-1,y:0}:e.y<n.y?{x:0,y:1}:{x:0,y:-1},Gu=(e,t)=>Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2)),Ny=(e,t,n)=>e.x===t.x&&t.x===n.x&&(t.y-e.y)*(n.y-t.y)>=0||e.y===t.y&&t.y===n.y&&(t.x-e.x)*(n.x-t.x)>=0;function _y({source:e,sourcePosition:t=ee.Bottom,target:n,targetPosition:o=ee.Top,center:r,offset:s,stepPosition:i}){let a=Xu[t],l=Xu[o],c={x:e.x+a.x*s,y:e.y+a.y*s},f={x:n.x+l.x*s,y:n.y+l.y*s},p=Sy({source:c,sourcePosition:t,target:f}),u=p.x!==0?"x":"y",g=p[u],b=[],m,y,v={x:0,y:0},k={x:0,y:0},[,,w,x]=El({sourceX:e.x,sourceY:e.y,targetX:n.x,targetY:n.y});if(a[u]*l[u]===-1){u==="x"?(m=r.x??c.x+(f.x-c.x)*i,y=r.y??(c.y+f.y)/2):(m=r.x??(c.x+f.x)/2,y=r.y??c.y+(f.y-c.y)*i);let C=[{x:m,y:c.y},{x:m,y:f.y}],A=[{x:c.x,y},{x:f.x,y}];a[u]===g?b=u==="x"?C:A:b=u==="x"?A:C}else{let C=[{x:c.x,y:f.y}],A=[{x:f.x,y:c.y}];if(u==="x"?b=a.x===g?A:C:b=a.y===g?C:A,t===o){let S=Math.abs(e[u]-n[u]);if(S<=s){let T=Math.min(s-1,s-S);a[u]===g?v[u]=(c[u]>e[u]?-1:1)*T:k[u]=(f[u]>n[u]?-1:1)*T}}if(t!==o){let S=u==="x"?"y":"x",T=a[u]===l[S],I=c[S]>f[S],P=c[S]<f[S];(a[u]===1&&(!T&&I||T&&P)||a[u]!==1&&(!T&&P||T&&I))&&(b=u==="x"?C:A)}let j={x:c.x+v.x,y:c.y+v.y},z={x:f.x+k.x,y:f.y+k.y},F=Math.max(Math.abs(j.x-b[0].x),Math.abs(z.x-b[0].x)),B=Math.max(Math.abs(j.y-b[0].y),Math.abs(z.y-b[0].y));F>=B?(m=(j.x+z.x)/2,y=b[0].y):(m=b[0].x,y=(j.y+z.y)/2)}let _={x:c.x+v.x,y:c.y+v.y},N={x:f.x+k.x,y:f.y+k.y},M=[];for(let C of[e,_,...b,N,n]){let[A,j]=M.slice(-2);j&&Ny(A,j,C)&&M.pop(),M.push(C)}return[M,m,y,w,x]}function Ey(e,t,n,o){let r=Math.min(Gu(e,t)/2,Gu(t,n)/2,o),{x:s,y:i}=t;if(e.x===s&&s===n.x||e.y===i&&i===n.y)return`L${s} ${i}`;if(e.y===i){let c=e.x<n.x?-1:1,f=e.y<n.y?1:-1;return`L ${s+r*c},${i}Q ${s},${i} ${s},${i+r*f}`}let a=e.x<n.x?1:-1,l=e.y<n.y?-1:1;return`L ${s},${i+r*l}Q ${s},${i} ${s+r*a},${i}`}function wr({sourceX:e,sourceY:t,sourcePosition:n=ee.Bottom,targetX:o,targetY:r,targetPosition:s=ee.Top,borderRadius:i=5,centerX:a,centerY:l,offset:c=20,stepPosition:f=.5}){let[p,u,g,b,m]=_y({source:{x:e,y:t},sourcePosition:n,target:{x:o,y:r},targetPosition:s,center:{x:a,y:l},offset:c,stepPosition:f}),y=`M${p[0].x} ${p[0].y}`;for(let v=1;v<p.length-1;v++)y+=Ey(p[v-1],p[v],p[v+1],i);return y+=`L${p[p.length-1].x} ${p[p.length-1].y}`,[y,u,g,b,m]}function Zu(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function md(e){let{sourceNode:t,targetNode:n}=e;if(!Zu(t)||!Zu(n))return null;let o=t.internals.handleBounds||Ju(t.handles),r=n.internals.handleBounds||Ju(n.handles),s=Qu(o?.source??[],e.sourceHandle),i=Qu(e.connectionMode===dn.Strict?r?.target??[]:(r?.target??[]).concat(r?.source??[]),e.targetHandle);if(!s||!i)return e.onError?.("008",tt.error008(s?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let a=s?.position||ee.Bottom,l=i?.position||ee.Top,c=fn(t,s,a),f=fn(n,i,l);return{sourceX:c.x,sourceY:c.y,targetX:f.x,targetY:f.y,sourcePosition:a,targetPosition:l}}function Ju(e){if(!e)return null;let t=[],n=[];for(let o of e)o.width=o.width??1,o.height=o.height??1,o.type==="source"?t.push(o):o.type==="target"&&n.push(o);return{source:t,target:n}}function fn(e,t,n=ee.Left,o=!1){let r=(t?.x??0)+e.internals.positionAbsolute.x,s=(t?.y??0)+e.internals.positionAbsolute.y,{width:i,height:a}=t??lt(e);if(o)return{x:r+i/2,y:s+a/2};switch(t?.position??n){case ee.Top:return{x:r+i/2,y:s};case ee.Right:return{x:r+i,y:s+a/2};case ee.Bottom:return{x:r+i/2,y:s+a};case ee.Left:return{x:r,y:s+a/2}}}function Qu(e,t){return e&&(t?e.find(n=>n.id===t):e[0])||null}function ci(e,t){return e?typeof e=="string"?e:`${t?`${t}__`:""}${Object.keys(e).sort().map(o=>`${o}=${e[o]}`).join("&")}`:""}function gd(e,{id:t,defaultColor:n,defaultMarkerStart:o,defaultMarkerEnd:r}){let s=new Set;return e.reduce((i,a)=>([a.markerStart||o,a.markerEnd||r].forEach(l=>{if(l&&typeof l=="object"){let c=ci(l,t);s.has(c)||(i.push({id:c,color:l.color||n,...l}),s.add(c))}}),i),[]).sort((i,a)=>i.id.localeCompare(a.id))}var wd=1e3,Cy=10,Cl={nodeOrigin:[0,0],nodeExtent:fo,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},My={...Cl,checkEquality:!0};function Ml(e,t){let n={...e};for(let o in t)t[o]!==void 0&&(n[o]=t[o]);return n}function yd(e,t,n){let o=Ml(Cl,n);for(let r of e.values())if(r.parentId)Tl(r,e,t,o);else{let s=hr(r,o.nodeOrigin),i=Pn(r.extent)?r.extent:o.nodeExtent,a=On(s,i,lt(r));r.internals.positionAbsolute=a}}function Ay(e,t){if(!e.handles)return e.measured?t?.internals.handleBounds:void 0;let n=[],o=[];for(let r of e.handles){let s={id:r.id,width:r.width??1,height:r.height??1,nodeId:e.id,x:r.x,y:r.y,position:r.position,type:r.type};r.type==="source"?n.push(s):r.type==="target"&&o.push(s)}return{source:n,target:o}}function Al(e){return e==="manual"}function ui(e,t,n,o={}){let r=Ml(My,o),s={i:0},i=new Map(t),a=r?.elevateNodesOnSelect&&!Al(r.zIndexMode)?wd:0,l=e.length>0,c=!1;t.clear(),n.clear();for(let f of e){let p=i.get(f.id);if(r.checkEquality&&f===p?.internals.userNode)t.set(f.id,p);else{let u=hr(f,r.nodeOrigin),g=Pn(f.extent)?f.extent:r.nodeExtent,b=On(u,g,lt(f));p={...r.defaults,...f,measured:{width:f.measured?.width,height:f.measured?.height},internals:{positionAbsolute:b,handleBounds:Ay(f,p),z:bd(f,a,r.zIndexMode),userNode:f}},t.set(f.id,p)}(p.measured===void 0||p.measured.width===void 0||p.measured.height===void 0)&&!p.hidden&&(l=!1),f.parentId&&Tl(p,t,n,o,s),c||(c=f.selected??!1)}return{nodesInitialized:l,hasSelectedNodes:c}}function Ty(e,t){if(!e.parentId)return;let n=t.get(e.parentId);n?n.set(e.id,e):t.set(e.parentId,new Map([[e.id,e]]))}function Tl(e,t,n,o,r){let{elevateNodesOnSelect:s,nodeOrigin:i,nodeExtent:a,zIndexMode:l}=Ml(Cl,o),c=e.parentId,f=t.get(c);if(!f){console.warn(`Parent node ${c} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}Ty(e,n),r&&!f.parentId&&f.internals.rootParentIndex===void 0&&l==="auto"&&(f.internals.rootParentIndex=++r.i,f.internals.z=f.internals.z+r.i*Cy),r&&f.internals.rootParentIndex!==void 0&&(r.i=f.internals.rootParentIndex);let p=s&&!Al(l)?wd:0,{x:u,y:g,z:b}=Iy(e,f,i,a,p,l),{positionAbsolute:m}=e.internals,y=u!==m.x||g!==m.y;(y||b!==e.internals.z)&&t.set(e.id,{...e,internals:{...e.internals,positionAbsolute:y?{x:u,y:g}:m,z:b}})}function bd(e,t,n){let o=it(e.zIndex)?e.zIndex:0;return Al(n)?o:o+(e.selected?t:0)}function Iy(e,t,n,o,r,s){let{x:i,y:a}=t.internals.positionAbsolute,l=lt(e),c=hr(e,n),f=Pn(e.extent)?On(c,e.extent,l):c,p=On({x:i+f.x,y:a+f.y},o,l);e.extent==="parent"&&(p=ld(p,l,t));let u=bd(e,r,s),g=t.internals.z??0;return{x:p.x,y:p.y,z:g>=u?g+1:u}}function di(e,t,n,o=[0,0]){let r=[],s=new Map;for(let i of e){let a=t.get(i.parentId);if(!a)continue;let l=s.get(i.parentId)?.expandedRect??ho(a),c=gl(l,i.rect);s.set(i.parentId,{expandedRect:c,parent:a})}return s.size>0&&s.forEach(({expandedRect:i,parent:a},l)=>{let c=a.internals.positionAbsolute,f=lt(a),p=a.origin??o,u=i.x<c.x?Math.round(Math.abs(c.x-i.x)):0,g=i.y<c.y?Math.round(Math.abs(c.y-i.y)):0,b=Math.max(f.width,Math.round(i.width)),m=Math.max(f.height,Math.round(i.height)),y=(b-f.width)*p[0],v=(m-f.height)*p[1];(u>0||g>0||y||v)&&(r.push({id:l,type:"position",position:{x:a.position.x-u+y,y:a.position.y-g+v}}),n.get(l)?.forEach(k=>{e.some(w=>w.id===k.id)||r.push({id:k.id,type:"position",position:{x:k.position.x+u,y:k.position.y+g}})})),(f.width<i.width||f.height<i.height||u||g)&&r.push({id:l,type:"dimensions",setAttributes:!0,dimensions:{width:b+(u?p[0]*u-y:0),height:m+(g?p[1]*g-v:0)}})}),r}function vd(e,t,n,o,r,s,i){let a=o?.querySelector(".xyflow__viewport"),l=!1;if(!a)return{changes:[],updatedInternals:l};let c=[],f=window.getComputedStyle(a),{m22:p}=new window.DOMMatrixReadOnly(f.transform),u=[];for(let g of e.values()){let b=t.get(g.id);if(!b)continue;if(b.hidden){t.set(b.id,{...b,internals:{...b.internals,handleBounds:void 0}}),l=!0;continue}let m=si(g.nodeElement),y=b.measured.width!==m.width||b.measured.height!==m.height;if(!!(m.width&&m.height&&(y||!b.internals.handleBounds||g.force))){let k=g.nodeElement.getBoundingClientRect(),w=Pn(b.extent)?b.extent:s,{positionAbsolute:x}=b.internals;if(b.parentId&&b.extent==="parent"){let N=t.get(b.parentId);N&&(x=ld(x,m,N))}else w&&(x=On(x,w,m));let _={...b,measured:m,internals:{...b.internals,positionAbsolute:x,handleBounds:{source:Wu("source",g.nodeElement,k,p,b.id),target:Wu("target",g.nodeElement,k,p,b.id)}}};t.set(b.id,_),b.parentId&&Tl(_,t,n,{nodeOrigin:r,zIndexMode:i}),l=!0,y&&(c.push({id:b.id,type:"dimensions",dimensions:m}),b.expandParent&&b.parentId&&u.push({id:b.id,parentId:b.parentId,rect:ho(_,r)}))}}if(u.length>0){let g=di(u,t,n,r);c.push(...g)}return{changes:c,updatedInternals:l}}async function xd({delta:e,panZoom:t,transform:n,translateExtent:o,width:r,height:s}){if(!t||!e.x&&!e.y)return!1;let i=await t.setViewportConstrained({x:n[0]+e.x,y:n[1]+e.y,zoom:n[2]},[[0,0],[r,s]],o);return!!i&&(i.x!==n[0]||i.y!==n[1]||i.k!==n[2])}function ed(e,t,n,o,r,s){let i=r,a=o.get(i)||new Map;o.set(i,a.set(n,t)),i=`${r}-${e}`;let l=o.get(i)||new Map;if(o.set(i,l.set(n,t)),s){i=`${r}-${e}-${s}`;let c=o.get(i)||new Map;o.set(i,c.set(n,t))}}function Il(e,t,n){e.clear(),t.clear();for(let o of n){let{source:r,target:s,sourceHandle:i=null,targetHandle:a=null}=o,l={edgeId:o.id,source:r,target:s,sourceHandle:i,targetHandle:a},c=`${r}-${i}--${s}-${a}`,f=`${s}-${a}--${r}-${i}`;ed("source",l,f,e,r,i),ed("target",l,c,e,s,a),t.set(o.id,o)}}function kd(e,t){if(!e.parentId)return!1;let n=t.get(e.parentId);return n?n.selected?!0:kd(n,t):!1}function td(e,t,n){let o=e;do{if(o?.matches?.(t))return!0;if(o===n)return!1;o=o?.parentElement}while(o);return!1}function Oy(e,t,n,o,r){let s=new Map;for(let[i,a]of e)if((r?a.id===o:a.selected||a.id===o)&&(r||!a.parentId||!kd(a,e))&&(a.draggable||t&&typeof a.draggable>"u")){let c=e.get(i);c&&s.set(i,{id:i,position:c.position||{x:0,y:0},distance:{x:n.x-c.internals.positionAbsolute.x,y:n.y-c.internals.positionAbsolute.y},extent:c.extent,parentId:c.parentId,origin:c.origin,expandParent:c.expandParent,internals:{positionAbsolute:c.internals.positionAbsolute||{x:0,y:0}},measured:{width:c.measured.width??0,height:c.measured.height??0}})}return s}function sl({nodeId:e,dragItems:t,nodeLookup:n,dragging:o=!0}){let r=[];for(let[i,a]of t){let l=n.get(i)?.internals.userNode;l&&r.push({...l,position:a.position,dragging:o})}if(!e)return[r[0],r];let s=n.get(e)?.internals.userNode;return[s?{...s,position:t.get(e)?.position||s.position,dragging:o}:r[0],r]}function Dy({dragItems:e,snapGrid:t,x:n,y:o}){let r=e.values().next().value;if(!r)return null;let s={x:n-r.distance.x,y:o-r.distance.y},i=mo(s,t);return{x:i.x-s.x,y:i.y-s.y}}function Sd({onNodeMouseDown:e,getStoreItems:t,onDragStart:n,onDrag:o,onDragStop:r}){let s={x:null,y:null},i=0,a=new Map,l=!1,c={x:0,y:0},f=null,p=!1,u=null,g=!1,b=!1,m=null;function y({noDragClassName:k,handleSelector:w,domNode:x,isSelectable:_,nodeId:N,nodeClickDistance:M=0}){u=Ke(x);function C({x:F,y:B}){let{nodeLookup:S,nodeExtent:T,snapGrid:I,snapToGrid:P,nodeOrigin:O,onNodeDrag:$,onSelectionDrag:q,onError:K,updateNodePositions:Y}=t();s={x:F,y:B};let ne=!1,G=a.size>1,te=G&&T?ll(po(a)):null,ie=G&&P?Dy({dragItems:a,snapGrid:I,x:F,y:B}):null;for(let[oe,V]of a){if(!S.has(oe))continue;let Z={x:F-V.distance.x,y:B-V.distance.y};P&&(Z=ie?{x:Math.round(Z.x+ie.x),y:Math.round(Z.y+ie.y)}:mo(Z,I));let ae=null;if(G&&T&&!V.extent&&te){let{positionAbsolute:re}=V.internals,le=re.x-te.x+T[0][0],pe=re.x+V.measured.width-te.x2+T[1][0],we=re.y-te.y+T[0][1],Te=re.y+V.measured.height-te.y2+T[1][1];ae=[[le,we],[pe,Te]]}let{position:se,positionAbsolute:Q}=ml({nodeId:oe,nextPosition:Z,nodeLookup:S,nodeExtent:ae||T,nodeOrigin:O,onError:K});ne=ne||V.position.x!==se.x||V.position.y!==se.y,V.position=se,V.internals.positionAbsolute=Q}if(b=b||ne,!!ne&&(Y(a,!0),m&&(o||$||!N&&q))){let[oe,V]=sl({nodeId:N,dragItems:a,nodeLookup:S});o?.(m,a,oe,V),$?.(m,oe,V),N||q?.(m,V)}}async function A(){if(!f)return;let{transform:F,panBy:B,autoPanSpeed:S,autoPanOnNodeDrag:T}=t();if(!T){l=!1,cancelAnimationFrame(i);return}let[I,P]=ni(c,f,S);(I!==0||P!==0)&&(s.x=(s.x??0)-I/F[2],s.y=(s.y??0)-P/F[2],await B({x:I,y:P})&&C(s)),i=requestAnimationFrame(A)}function j(F){let{nodeLookup:B,multiSelectionActive:S,nodesDraggable:T,transform:I,snapGrid:P,snapToGrid:O,selectNodesOnDrag:$,onNodeDragStart:q,onSelectionDragStart:K,unselectNodesAndEdges:Y}=t();p=!0;let ne=!!N&&!S&&!B.get(N)?.selected;(!$||!_)&&!S&&N&&(B.get(N)?.selected||Y()),_&&$&&N&&e?.(N);let G=pr(F.sourceEvent,{transform:I,snapGrid:P,snapToGrid:O,containerBounds:f});if(s=G,a=Oy(B,T,G,N,ne),a.size>0&&(n||q||!N&&K)){let[te,ie]=sl({nodeId:N,dragItems:a,nodeLookup:B});n?.(F.sourceEvent,a,te,ie),q?.(F.sourceEvent,te,ie),N||K?.(F.sourceEvent,ie)}}let z=Ia().clickDistance(M).on("start",F=>{let{domNode:B,nodeDragThreshold:S,transform:T,snapGrid:I,snapToGrid:P}=t();f=B?.getBoundingClientRect()||null,g=!1,b=!1,m=F.sourceEvent,S===0&&j(F),s=pr(F.sourceEvent,{transform:T,snapGrid:I,snapToGrid:P,containerBounds:f}),c=at(F.sourceEvent,f)}).on("drag",F=>{let{autoPanOnNodeDrag:B,transform:S,snapGrid:T,snapToGrid:I,nodeDragThreshold:P,nodeLookup:O}=t(),$=pr(F.sourceEvent,{transform:S,snapGrid:T,snapToGrid:I,containerBounds:f});if(m=F.sourceEvent,(F.sourceEvent.type==="touchmove"&&F.sourceEvent.touches.length>1||N&&!O.has(N))&&(g=!0),!g){if(!l&&B&&p&&(l=!0,A()),!p){let q=at(F.sourceEvent,f),K=q.x-c.x,Y=q.y-c.y;Math.sqrt(K*K+Y*Y)>P&&j(F)}(s.x!==$.xSnapped||s.y!==$.ySnapped)&&a&&p&&(c=at(F.sourceEvent,f),C($))}}).on("end",F=>{if(!p||g){g&&a.size>0&&t().updateNodePositions(a,!1);return}if(l=!1,p=!1,cancelAnimationFrame(i),a.size>0){let{nodeLookup:B,updateNodePositions:S,onNodeDragStop:T,onSelectionDragStop:I}=t();if(b&&(S(a,!1),b=!1),r||T||!N&&I){let[P,O]=sl({nodeId:N,dragItems:a,nodeLookup:B,dragging:!1});r?.(F.sourceEvent,a,P,O),T?.(F.sourceEvent,P,O),N||I?.(F.sourceEvent,O)}}}).filter(F=>{let B=F.target;return!F.button&&(!k||!td(B,`.${k}`,x))&&(!w||td(B,w,x))});u.call(z)}function v(){u?.on(".drag",null)}return{update:y,destroy:v}}function Py(e,t,n){let o=[],r={x:e.x-n,y:e.y-n,width:n*2,height:n*2};for(let s of t.values())mr(r,ho(s))>0&&o.push(s);return o}var $y=250;function Ry(e,t,n,o){let r=[],s=1/0,i=Py(e,n,t+$y);for(let a of i){let l=[...a.internals.handleBounds?.source??[],...a.internals.handleBounds?.target??[]];for(let c of l){if(o.nodeId===c.nodeId&&o.type===c.type&&o.id===c.id)continue;let{x:f,y:p}=fn(a,c,c.position,!0),u=Math.sqrt(Math.pow(f-e.x,2)+Math.pow(p-e.y,2));u>t||(u<s?(r=[{...c,x:f,y:p}],s=u):u===s&&r.push({...c,x:f,y:p}))}}if(!r.length)return null;if(r.length>1){let a=o.type==="source"?"target":"source";return r.find(l=>l.type===a)??r[0]}return r[0]}function Nd(e,t,n,o,r,s=!1){let i=o.get(e);if(!i)return null;let a=r==="strict"?i.internals.handleBounds?.[t]:[...i.internals.handleBounds?.source??[],...i.internals.handleBounds?.target??[]],l=(n?a?.find(c=>c.id===n):a?.[0])??null;return l&&s?{...l,...fn(i,l,l.position,!0)}:l}function _d(e,t){return e||(t?.classList.contains("target")?"target":t?.classList.contains("source")?"source":null)}function Ly(e,t){let n=null;return t?n=!0:e&&!t&&(n=!1),n}var Ed=()=>!0;function Hy(e,{connectionMode:t,connectionRadius:n,handleId:o,nodeId:r,edgeUpdaterType:s,isTarget:i,domNode:a,nodeLookup:l,lib:c,autoPanOnConnect:f,flowId:p,panBy:u,cancelConnection:g,onConnectStart:b,onConnect:m,onConnectEnd:y,isValidConnection:v=Ed,onReconnectEnd:k,updateConnection:w,getTransform:x,getFromHandle:_,autoPanSpeed:N,dragThreshold:M=1,handleDomNode:C}){let A=Sl(e.target),j=0,z,{x:F,y:B}=at(e),S=_d(s,C),T=a?.getBoundingClientRect(),I=!1;if(!T||!S)return;let P=Nd(r,S,o,l,t);if(!P)return;let O=at(e,T),$=!1,q=null,K=!1,Y=null;function ne(){if(!f||!T)return;let[se,Q]=ni(O,T,N);u({x:se,y:Q}),j=requestAnimationFrame(ne)}let G={...P,nodeId:r,type:S,position:P.position},te=l.get(r),oe={inProgress:!0,isValid:null,from:fn(te,G,ee.Left,!0),fromHandle:G,fromPosition:G.position,fromNode:te,to:O,toHandle:null,toPosition:ju[G.position],toNode:null,pointer:O};function V(){I=!0,w(oe),b?.(e,{nodeId:r,handleId:o,handleType:S})}M===0&&V();function Z(se){if(!I){let{x:Te,y:nt}=at(se),Ue=Te-F,We=nt-B;if(!(Ue*Ue+We*We>M*M))return;V()}if(!_()||!G){ae(se);return}let Q=x();O=at(se,T),z=Ry(go(O,Q,!1,[1,1]),n,l,G),$||(ne(),$=!0);let re=Cd(se,{handle:z,connectionMode:t,fromNodeId:r,fromHandleId:o,fromType:i?"target":"source",isValidConnection:v,doc:A,lib:c,flowId:p,nodeLookup:l});Y=re.handleDomNode,q=re.connection,K=Ly(!!z,re.isValid);let le=l.get(r),pe=le?fn(le,G,ee.Left,!0):oe.from,we={...oe,from:pe,isValid:K,to:re.toHandle&&K?Dn({x:re.toHandle.x,y:re.toHandle.y},Q):O,toHandle:re.toHandle,toPosition:K&&re.toHandle?re.toHandle.position:ju[G.position],toNode:re.toHandle?l.get(re.toHandle.nodeId):null,pointer:O};w(we),oe=we}function ae(se){if(!("touches"in se&&se.touches.length>0)){if(I){(z||Y)&&q&&K&&m?.(q);let{inProgress:Q,...re}=oe,le={...re,toPosition:oe.toHandle?oe.toPosition:null};y?.(se,le),s&&k?.(se,le)}g(),cancelAnimationFrame(j),$=!1,K=!1,q=null,Y=null,A.removeEventListener("mousemove",Z),A.removeEventListener("mouseup",ae),A.removeEventListener("touchmove",Z),A.removeEventListener("touchend",ae)}}A.addEventListener("mousemove",Z),A.addEventListener("mouseup",ae),A.addEventListener("touchmove",Z),A.addEventListener("touchend",ae)}function Cd(e,{handle:t,connectionMode:n,fromNodeId:o,fromHandleId:r,fromType:s,doc:i,lib:a,flowId:l,isValidConnection:c=Ed,nodeLookup:f}){let p=s==="target",u=t?i.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`):null,{x:g,y:b}=at(e),m=i.elementFromPoint(g,b),y=m?.classList.contains(`${a}-flow__handle`)?m:u,v={handleDomNode:y,isValid:!1,connection:null,toHandle:null};if(y){let k=_d(void 0,y),w=y.getAttribute("data-nodeid"),x=y.getAttribute("data-handleid"),_=y.classList.contains("connectable"),N=y.classList.contains("connectableend");if(!w||!k)return v;let M={source:p?w:o,sourceHandle:p?x:r,target:p?o:w,targetHandle:p?r:x};v.connection=M;let A=_&&N&&(n===dn.Strict?p&&k==="source"||!p&&k==="target":w!==o||x!==r);v.isValid=A&&c(M),v.toHandle=Nd(w,k,x,f,n,!0)}return v}var fi={onPointerDown:Hy,isValid:Cd};function Md({domNode:e,panZoom:t,getTransform:n,getViewScale:o}){let r=Ke(e);function s({translateExtent:a,width:l,height:c,zoomStep:f=1,pannable:p=!0,zoomable:u=!0,inversePan:g=!1}){let b=w=>{if(w.sourceEvent.type!=="wheel"||!t)return;let x=n(),_=w.sourceEvent.ctrlKey&&wo()?10:1,N=-w.sourceEvent.deltaY*(w.sourceEvent.deltaMode===1?.05:w.sourceEvent.deltaMode?1:.002)*f,M=x[2]*Math.pow(2,N*_);t.scaleTo(M)},m=[0,0],y=w=>{(w.sourceEvent.type==="mousedown"||w.sourceEvent.type==="touchstart")&&(m=[w.sourceEvent.clientX??w.sourceEvent.touches[0].clientX,w.sourceEvent.clientY??w.sourceEvent.touches[0].clientY])},v=w=>{let x=n();if(w.sourceEvent.type!=="mousemove"&&w.sourceEvent.type!=="touchmove"||!t)return;let _=[w.sourceEvent.clientX??w.sourceEvent.touches[0].clientX,w.sourceEvent.clientY??w.sourceEvent.touches[0].clientY],N=[_[0]-m[0],_[1]-m[1]];m=_;let M=o()*Math.max(x[2],Math.log(x[2]))*(g?-1:1),C={x:x[0]-N[0]*M,y:x[1]-N[1]*M},A=[[0,0],[l,c]];t.setViewportConstrained({x:C.x,y:C.y,zoom:x[2]},A,a)},k=rl().on("start",y).on("zoom",p?v:null).on("zoom.wheel",u?b:null);r.call(k,{})}function i(){r.on("zoom",null)}return{update:s,destroy:i,pointer:Ge}}var pi=e=>({x:e.x,y:e.y,zoom:e.k}),il=({x:e,y:t,zoom:n})=>fr.translate(e,t).scale(n),un=(e,t)=>e.target.closest(`.${t}`),Ad=(e,t)=>t===2&&Array.isArray(e)&&e.includes(2),zy=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,al=(e,t=0,n=zy,o=()=>{})=>{let r=typeof t=="number"&&t>0;return r||o(),r?e.transition().duration(t).ease(n).on("end",o):e},Td=e=>{let t=e.ctrlKey&&wo()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*t};function By({zoomPanValues:e,noWheelClassName:t,d3Selection:n,d3Zoom:o,panOnScrollMode:r,panOnScrollSpeed:s,zoomOnPinch:i,onPanZoomStart:a,onPanZoom:l,onPanZoomEnd:c}){return f=>{if(un(f,t))return f.ctrlKey&&f.preventDefault(),!1;f.preventDefault(),f.stopImmediatePropagation();let p=n.property("__zoom").k||1;if(f.ctrlKey&&i){let y=Ge(f),v=Td(f),k=p*Math.pow(2,v);o.scaleTo(n,k,y,f);return}let u=f.deltaMode===1?20:1,g=r===Xt.Vertical?0:f.deltaX*u,b=r===Xt.Horizontal?0:f.deltaY*u;!wo()&&f.shiftKey&&r!==Xt.Vertical&&(g=f.deltaY*u,b=0),o.translateBy(n,-(g/p)*s,-(b/p)*s,{internal:!0});let m=pi(n.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?l?.(f,m):(e.isPanScrolling=!0,a?.(f,m)),e.panScrollTimeout=setTimeout(()=>{c?.(f,m),e.isPanScrolling=!1},150)}}function Fy({noWheelClassName:e,preventScrolling:t,d3ZoomHandler:n}){return function(o,r){let s=o.type==="wheel",i=!t&&s&&!o.ctrlKey,a=un(o,e);if(o.ctrlKey&&s&&a&&o.preventDefault(),i||a)return null;o.preventDefault(),n.call(this,o,r)}}function Vy({zoomPanValues:e,onDraggingChange:t,onPanZoomStart:n}){return o=>{if(o.sourceEvent?.internal)return;let r=pi(o.transform);e.mouseButton=o.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=r,o.sourceEvent?.type==="mousedown"&&t(!0),n&&n?.(o.sourceEvent,r)}}function Ky({zoomPanValues:e,panOnDrag:t,onPaneContextMenu:n,onTransformChange:o,onPanZoom:r}){return s=>{e.usedRightMouseButton=!!(n&&Ad(t,e.mouseButton??0)),s.sourceEvent?.sync||o([s.transform.x,s.transform.y,s.transform.k]),r&&!s.sourceEvent?.internal&&r?.(s.sourceEvent,pi(s.transform))}}function qy({zoomPanValues:e,panOnDrag:t,panOnScroll:n,onDraggingChange:o,onPanZoomEnd:r,onPaneContextMenu:s}){return i=>{if(!i.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,s&&Ad(t,e.mouseButton??0)&&!e.usedRightMouseButton&&i.sourceEvent&&s(i.sourceEvent),e.usedRightMouseButton=!1,o(!1),r)){let a=pi(i.transform);e.prevViewport=a,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{r?.(i.sourceEvent,a)},n?150:0)}}}function jy({panActivationKeyPressed:e,zoomActivationKeyPressed:t,zoomOnScroll:n,zoomOnPinch:o,panOnDrag:r,panOnScroll:s,zoomOnDoubleClick:i,userSelectionActive:a,noWheelClassName:l,noPanClassName:c,lib:f,connectionInProgress:p}){return u=>{let g=t||n,b=o&&u.ctrlKey,m=u.type==="wheel";if(u.button===1&&u.type==="mousedown"&&(un(u,`${f}-flow__node`)||un(u,`${f}-flow__edge`)||un(u,`${f}-flow__selection`)||un(u,`${f}-flow__nodesselection`)))return!0;if(!r&&!g&&!s&&!i&&!o||a||p&&!m||un(u,l)&&m||un(u,c)&&(!m||s&&m&&!t)||!o&&u.ctrlKey&&m)return!1;if(!o&&u.type==="touchstart"&&u.touches?.length>1)return u.preventDefault(),!1;if(!g&&!s&&!b&&m||!r&&(u.type==="mousedown"||u.type==="touchstart")||Array.isArray(r)&&!r.includes(u.button)&&u.type==="mousedown")return!1;let y=Array.isArray(r)&&r.includes(u.button)||!u.button||u.button<=1;return(!u.ctrlKey||m||e)&&y}}function Id({domNode:e,minZoom:t,maxZoom:n,translateExtent:o,viewport:r,onPanZoom:s,onPanZoomStart:i,onPanZoomEnd:a,onDraggingChange:l}){let c={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},f=e.getBoundingClientRect(),p=[[0,0],[f.width,f.height]],u=typeof ResizeObserver<"u"?new ResizeObserver(B=>{let S=B[0];S?.contentRect&&(p=[[0,0],[S.contentRect.width,S.contentRect.height]])}):null;u?.observe(e);let g=rl().extent(()=>p).scaleExtent([t,n]).translateExtent(o),b=Ke(e).call(g);x({x:r.x,y:r.y,zoom:uo(r.zoom,t,n)},[[0,0],[f.width,f.height]],o);let m=b.on("wheel.zoom"),y=b.on("dblclick.zoom");g.wheelDelta(Td);async function v(B,S){return b?new Promise(T=>{g?.interpolate(S?.interpolate==="linear"?ro:so).transform(al(b,S?.duration,S?.ease,()=>T(!0)),B)}):!1}function k({noWheelClassName:B,noPanClassName:S,onPaneContextMenu:T,userSelectionActive:I,panOnScroll:P,panOnDrag:O,panOnScrollMode:$,panOnScrollSpeed:q,preventScrolling:K,zoomOnPinch:Y,zoomOnScroll:ne,zoomOnDoubleClick:G,panActivationKeyPressed:te=!1,zoomActivationKeyPressed:ie,lib:oe,onTransformChange:V,connectionInProgress:Z,paneClickDistance:ae,selectionOnDrag:se}){I&&!c.isZoomingOrPanning&&g.on("zoom",null);let Q=P&&!ie&&!I;g.clickDistance(se?1/0:!it(ae)||ae<0?0:ae);let re=Q?By({zoomPanValues:c,noWheelClassName:B,d3Selection:b,d3Zoom:g,panOnScrollMode:$,panOnScrollSpeed:q,zoomOnPinch:Y,onPanZoomStart:i,onPanZoom:s,onPanZoomEnd:a}):Fy({noWheelClassName:B,preventScrolling:K,d3ZoomHandler:m});b.on("wheel.zoom",re,{passive:!1});let le=Vy({zoomPanValues:c,onDraggingChange:l,onPanZoomStart:i});g.on("start",le);let pe=Ky({zoomPanValues:c,panOnDrag:O,onPaneContextMenu:!!T,onPanZoom:s,onTransformChange:V});g.on("zoom",pe);let we=qy({zoomPanValues:c,panOnDrag:O,panOnScroll:P,onPaneContextMenu:T,onPanZoomEnd:a,onDraggingChange:l});g.on("end",we);let Te=jy({panActivationKeyPressed:te,zoomActivationKeyPressed:ie,panOnDrag:O,zoomOnScroll:ne,panOnScroll:P,zoomOnDoubleClick:G,zoomOnPinch:Y,userSelectionActive:I,noPanClassName:S,noWheelClassName:B,lib:oe,connectionInProgress:Z});g.filter(Te),G?b.on("dblclick.zoom",y):b.on("dblclick.zoom",null)}function w(){g.on("zoom",null),u?.disconnect()}async function x(B,S,T){let I=il(B),P=g?.constrain()(I,S,T);return P&&await v(P),P}async function _(B,S){let T=il(B);return await v(T,S),T}function N(B){if(b){let S=il(B),T=b.property("__zoom");(T.k!==B.zoom||T.x!==B.x||T.y!==B.y)&&g?.transform(b,S,null,{sync:!0})}}function M(){let B=b?ol(b.node()):{x:0,y:0,k:1};return{x:B.x,y:B.y,zoom:B.k}}async function C(B,S){return b?new Promise(T=>{g?.interpolate(S?.interpolate==="linear"?ro:so).scaleTo(al(b,S?.duration,S?.ease,()=>T(!0)),B)}):!1}async function A(B,S){return b?new Promise(T=>{g?.interpolate(S?.interpolate==="linear"?ro:so).scaleBy(al(b,S?.duration,S?.ease,()=>T(!0)),B)}):!1}function j(B){g?.scaleExtent(B)}function z(B){g?.translateExtent(B)}function F(B){let S=!it(B)||B<0?0:B;g?.clickDistance(S)}return{update:k,destroy:w,setViewport:_,setViewportConstrained:x,getViewport:M,scaleTo:C,scaleBy:A,setScaleExtent:j,setTranslateExtent:z,syncViewport:N,setClickDistance:F}}var pn;(function(e){e.Line="line",e.Handle="handle"})(pn||(pn={}));function Uy({width:e,prevWidth:t,height:n,prevHeight:o,affectsX:r,affectsY:s}){let i=e-t,a=n-o,l=[i>0?1:i<0?-1:0,a>0?1:a<0?-1:0];return i&&r&&(l[0]=l[0]*-1),a&&s&&(l[1]=l[1]*-1),l}function nd(e){let t=e.includes("right")||e.includes("left"),n=e.includes("bottom")||e.includes("top"),o=e.includes("left"),r=e.includes("top");return{isHorizontal:t,isVertical:n,affectsX:o,affectsY:r}}function ln(e,t){return Math.max(0,t-e)}function cn(e,t){return Math.max(0,e-t)}function Qs(e,t,n){return Math.max(0,t-e,e-n)}function od(e,t){return e?!t:t}function Wy(e,t,n,o,r,s,i,a){let{affectsX:l,affectsY:c}=t,{isHorizontal:f,isVertical:p}=t,u=f&&p,{xSnapped:g,ySnapped:b}=n,{minWidth:m,maxWidth:y,minHeight:v,maxHeight:k}=o,{x:w,y:x,width:_,height:N,aspectRatio:M}=e,C=Math.floor(f?g-e.pointerX:0),A=Math.floor(p?b-e.pointerY:0),j=_+(l?-C:C),z=N+(c?-A:A),F=-s[0]*_,B=-s[1]*N,S=Qs(j,m,y),T=Qs(z,v,k);if(i){let O=0,$=0;l&&C<0?O=ln(w+C+F,i[0][0]):!l&&C>0&&(O=cn(w+j+F,i[1][0])),c&&A<0?$=ln(x+A+B,i[0][1]):!c&&A>0&&($=cn(x+z+B,i[1][1])),S=Math.max(S,O),T=Math.max(T,$)}if(a){let O=0,$=0;l&&C>0?O=cn(w+C,a[0][0]):!l&&C<0&&(O=ln(w+j,a[1][0])),c&&A>0?$=cn(x+A,a[0][1]):!c&&A<0&&($=ln(x+z,a[1][1])),S=Math.max(S,O),T=Math.max(T,$)}if(r){if(f){let O=Qs(j/M,v,k)*M;if(S=Math.max(S,O),i){let $=0;!l&&!c||l&&!c&&u?$=cn(x+B+j/M,i[1][1])*M:$=ln(x+B+(l?C:-C)/M,i[0][1])*M,S=Math.max(S,$)}if(a){let $=0;!l&&!c||l&&!c&&u?$=ln(x+j/M,a[1][1])*M:$=cn(x+(l?C:-C)/M,a[0][1])*M,S=Math.max(S,$)}}if(p){let O=Qs(z*M,m,y)/M;if(T=Math.max(T,O),i){let $=0;!l&&!c||c&&!l&&u?$=cn(w+z*M+F,i[1][0])/M:$=ln(w+(c?A:-A)*M+F,i[0][0])/M,T=Math.max(T,$)}if(a){let $=0;!l&&!c||c&&!l&&u?$=ln(w+z*M,a[1][0])/M:$=cn(w+(c?A:-A)*M,a[0][0])/M,T=Math.max(T,$)}}}A=A+(A<0?T:-T),C=C+(C<0?S:-S),r&&(u?j>z*M?A=(od(l,c)?-C:C)/M:C=(od(l,c)?-A:A)*M:f?(A=C/M,c=l):(C=A*M,l=c));let I=l?w+C:w,P=c?x+A:x;return{width:_+(l?-C:C),height:N+(c?-A:A),x:s[0]*C*(l?-1:1)+I,y:s[1]*A*(c?-1:1)+P}}var Od={width:0,height:0,x:0,y:0},Yy={...Od,pointerX:0,pointerY:0,aspectRatio:1};function Xy(e,t,n){let o=t.position.x+e.position.x,r=t.position.y+e.position.y,s=e.measured.width??0,i=e.measured.height??0,a=n[0]*s,l=n[1]*i;return[[o-a,r-l],[o+s-a,r+i-l]]}function Dd({domNode:e,nodeId:t,getStoreItems:n,onChange:o,onEnd:r}){let s=Ke(e),i={controlDirection:nd("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function a({controlPosition:c,boundaries:f,keepAspectRatio:p,resizeDirection:u,onResizeStart:g,onResize:b,onResizeEnd:m,shouldResize:y}){let v={...Od},k={...Yy};i={boundaries:f,resizeDirection:u,keepAspectRatio:p,controlDirection:nd(c)};let w,x=null,_=[],N,M,C,A=Ia().on("start",j=>{let{nodeLookup:z,transform:F,snapGrid:B,snapToGrid:S,nodeOrigin:T,paneDomNode:I}=n();if(w=z.get(t),!w)return;x=I?.getBoundingClientRect()??null;let{xSnapped:P,ySnapped:O}=pr(j.sourceEvent,{transform:F,snapGrid:B,snapToGrid:S,containerBounds:x});v={width:w.measured.width??0,height:w.measured.height??0,x:w.position.x??0,y:w.position.y??0},k={...v,pointerX:P,pointerY:O,aspectRatio:v.width/v.height},N=void 0,M=Pn(w.extent)?w.extent:void 0,w.parentId&&(w.extent==="parent"||w.expandParent)&&(N=z.get(w.parentId)),N&&w.extent==="parent"&&(M=[[0,0],[N.measured.width,N.measured.height]]),_=[],C=void 0;for(let[$,q]of z)if(q.parentId===t&&(_.push({id:$,position:{...q.position},extent:q.extent}),q.extent==="parent"||q.expandParent)){let K=Xy(q,w,q.origin??T);C?C=[[Math.min(K[0][0],C[0][0]),Math.min(K[0][1],C[0][1])],[Math.max(K[1][0],C[1][0]),Math.max(K[1][1],C[1][1])]]:C=K}g?.(j,{...v})}).on("drag",j=>{let{transform:z,snapGrid:F,snapToGrid:B,nodeOrigin:S}=n(),T=pr(j.sourceEvent,{transform:z,snapGrid:F,snapToGrid:B,containerBounds:x}),I=[];if(!w)return;let{x:P,y:O,width:$,height:q}=v,K={},Y=w.origin??S,{width:ne,height:G,x:te,y:ie}=Wy(k,i.controlDirection,T,i.boundaries,i.keepAspectRatio,Y,M,C),oe=ne!==$,V=G!==q,Z=te!==P&&oe,ae=ie!==O&&V;if(!Z&&!ae&&!oe&&!V)return;let se={prevValues:{...v},startX:k.x,startY:k.y,childNodes:_.map(pe=>({...pe,position:{...pe.position}}))};if((Z||ae||Y[0]===1||Y[1]===1)&&(K.x=Z?te:v.x,K.y=ae?ie:v.y,v.x=K.x,v.y=K.y,_.length>0)){let pe=te-P,we=ie-O;for(let Te of _)Te.position={x:Te.position.x-pe+Y[0]*(ne-$),y:Te.position.y-we+Y[1]*(G-q)},I.push(Te)}if((oe||V)&&(K.width=oe&&(!i.resizeDirection||i.resizeDirection==="horizontal")?ne:v.width,K.height=V&&(!i.resizeDirection||i.resizeDirection==="vertical")?G:v.height,v.width=K.width,v.height=K.height),N&&w.expandParent){let pe=Y[0]*(K.width??0);K.x&&K.x<pe&&(v.x=pe,k.x=k.x-(K.x-pe));let we=Y[1]*(K.height??0);K.y&&K.y<we&&(v.y=we,k.y=k.y-(K.y-we))}let Q=Uy({width:v.width,prevWidth:$,height:v.height,prevHeight:q,affectsX:i.controlDirection.affectsX,affectsY:i.controlDirection.affectsY}),re={...v,direction:Q};if(y?.(j,re)===!1){v=se.prevValues,k.x=se.startX,k.y=se.startY,_.forEach((pe,we)=>{pe.position=se.childNodes[we].position});return}b?.(j,re),o(K,I)}).on("end",j=>{m?.(j,{...v}),r?.({...v})});s.call(A)}function l(){s.on(".drag",null)}return{update:a,destroy:l}}var Ud=qi(require("react"),1),Wd=qi(Fd(),1);var Kd={},Vd=e=>{let t,n=new Set,o=(f,p)=>{let u=typeof f=="function"?f(t):f;if(!Object.is(u,t)){let g=t;t=p??(typeof u!="object"||u===null)?u:Object.assign({},t,u),n.forEach(b=>b(t,g))}},r=()=>t,l={setState:o,getState:r,getInitialState:()=>c,subscribe:f=>(n.add(f),()=>n.delete(f)),destroy:()=>{(Kd.env?Kd.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},c=t=e(o,r,l);return l},qd=e=>e?Vd(e):Vd;var{useDebugValue:pb}=Ud.default,{useSyncExternalStoreWithSelector:hb}=Wd.default,mb=e=>e;function Dl(e,t=mb,n){let o=hb(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,n);return pb(o),o}var jd=(e,t)=>{let n=qd(e),o=(r,s=t)=>Dl(n,r,s);return Object.assign(o,n),o},Yd=(e,t)=>e?jd(e,t):jd;function Ce(e,t){if(Object.is(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;if(e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(let[o,r]of e)if(!Object.is(r,t.get(o)))return!1;return!0}if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let o of e)if(!t.has(o))return!1;return!0}let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;for(let o of n)if(!Object.prototype.hasOwnProperty.call(t,o)||!Object.is(e[o],t[o]))return!1;return!0}var gb=require("react-dom"),yi=(0,R.createContext)(null),wb=yi.Provider,kf=tt.error001("react");function be(e,t){let n=(0,R.useContext)(yi);if(n===null)throw new Error(kf);return Dl(n,e,t)}function Ee(){let e=(0,R.useContext)(yi);if(e===null)throw new Error(kf);return(0,R.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var Xd={display:"none"},yb={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},Sf="react-flow__node-desc",Nf="react-flow__edge-desc",bb="react-flow__aria-live",vb=e=>e.ariaLiveMessage,xb=e=>e.ariaLabelConfig;function kb({rfId:e}){let t=be(vb);return(0,L.jsx)("div",{id:`${bb}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:yb,children:t})}function Sb({rfId:e,disableKeyboardA11y:t}){let n=be(xb);return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("div",{id:`${Sf}-${e}`,style:Xd,children:t?n["node.a11yDescription.default"]:n["node.a11yDescription.keyboardDisabled"]}),(0,L.jsx)("div",{id:`${Nf}-${e}`,style:Xd,children:n["edge.a11yDescription.default"]}),!t&&(0,L.jsx)(kb,{rfId:e})]})}var bi=(0,R.forwardRef)(({position:e="top-left",children:t,className:n,style:o,...r},s)=>{let i=`${e}`.split("-");return(0,L.jsx)("div",{className:Ae(["react-flow__panel",n,...i]),style:o,ref:s,...r,children:t})});bi.displayName="Panel";var Gd="https://reactflow.dev?utm_source=attribution";function Nb({proOptions:e,position:t="bottom-right"}){return(0,R.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,L.jsx)(bi,{position:t,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${Gd}`,children:(0,L.jsx)("a",{href:Gd,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var _b=e=>{let t=[],n=[];for(let[,o]of e.nodeLookup)o.selected&&t.push(o.internals.userNode);for(let[,o]of e.edgeLookup)o.selected&&n.push(o);return{selectedNodes:t,selectedEdges:n}},mi=e=>e.id;function Eb(e,t){return Ce(e.selectedNodes.map(mi),t.selectedNodes.map(mi))&&Ce(e.selectedEdges.map(mi),t.selectedEdges.map(mi))}function Cb({onSelectionChange:e}){let t=Ee(),{selectedNodes:n,selectedEdges:o}=be(_b,Eb);return(0,R.useEffect)(()=>{let r={nodes:n,edges:o};e?.(r),t.getState().onSelectionChangeHandlers.forEach(s=>s(r))},[n,o,e]),null}var Mb=e=>!!e.onSelectionChangeHandlers;function Ab({onSelectionChange:e}){let t=be(Mb);return e||t?(0,L.jsx)(Cb,{onSelectionChange:e}):null}var _f=[0,0],Tb={x:0,y:0,zoom:1},Ib=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],Zd=[...Ib,"rfId"],Ob=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),Jd={translateExtent:fo,nodeOrigin:_f,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function Db(e){let{setNodes:t,setEdges:n,setMinZoom:o,setMaxZoom:r,setTranslateExtent:s,setNodeExtent:i,reset:a,setDefaultNodesAndEdges:l}=be(Ob,Ce),c=Ee();(0,R.useEffect)(()=>(l(e.defaultNodes,e.defaultEdges),()=>{f.current=Jd,a()}),[]);let f=(0,R.useRef)(Jd);return(0,R.useEffect)(()=>{for(let p of Zd){let u=e[p],g=f.current[p];u!==g&&(typeof e[p]>"u"||(p==="nodes"?t(u):p==="edges"?n(u):p==="minZoom"?o(u):p==="maxZoom"?r(u):p==="translateExtent"?s(u):p==="nodeExtent"?i(u):p==="ariaLabelConfig"?c.setState({ariaLabelConfig:dd(u)}):p==="fitView"?c.setState({fitViewQueued:u}):p==="fitViewOptions"?c.setState({fitViewOptions:u}):c.setState({[p]:u})))}f.current=e},Zd.map(p=>e[p])),null}function Qd(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function Pb(e){let[t,n]=(0,R.useState)(e==="system"?null:e);return(0,R.useEffect)(()=>{if(e!=="system"){n(e);return}let o=Qd(),r=()=>n(o?.matches?"dark":"light");return r(),o?.addEventListener("change",r),()=>{o?.removeEventListener("change",r)}},[e]),t!==null?t:Qd()?.matches?"dark":"light"}var ef=typeof document<"u"?document:null;function yr(e=null,t={target:ef,actInsideInputWithModifier:!0}){let[n,o]=(0,R.useState)(!1),r=(0,R.useRef)(!1),s=(0,R.useRef)(new Set([])),[i,a]=(0,R.useMemo)(()=>{if(e!==null){let c=(Array.isArray(e)?e:[e]).filter(p=>typeof p=="string").map(p=>p.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),f=c.reduce((p,u)=>p.concat(...u),[]);return[c,f]}return[[],[]]},[e]);return(0,R.useEffect)(()=>{let l=t?.target??ef,c=t?.actInsideInputWithModifier??!0;if(e!==null){let f=g=>{if(r.current=g.ctrlKey||g.metaKey||g.shiftKey||g.altKey,(!r.current||r.current&&!c)&&Nl(g))return!1;let m=nf(g.code,a);if(s.current.add(g[m]),tf(i,s.current,!1)){let y=g.composedPath?.()?.[0]||g.target,v=y?.nodeName==="BUTTON"||y?.nodeName==="A";t.preventDefault!==!1&&(r.current||!v)&&g.preventDefault(),o(!0)}},p=g=>{let b=nf(g.code,a);tf(i,s.current,!0)?(o(!1),s.current.clear()):s.current.delete(g[b]),g.key==="Meta"&&s.current.clear(),r.current=!1},u=()=>{s.current.clear(),o(!1)};return l?.addEventListener("keydown",f),l?.addEventListener("keyup",p),window.addEventListener("blur",u),window.addEventListener("contextmenu",u),()=>{l?.removeEventListener("keydown",f),l?.removeEventListener("keyup",p),window.removeEventListener("blur",u),window.removeEventListener("contextmenu",u)}}},[e,o]),n}function tf(e,t,n){return e.filter(o=>n||o.length===t.size).some(o=>o.every(r=>t.has(r)))}function nf(e,t){return t.includes(e)?"code":"key"}var $b=()=>{let e=Ee();return(0,R.useMemo)(()=>({zoomIn:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1.2,t):!1},zoomOut:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1/1.2,t):!1},zoomTo:async(t,n)=>{let{panZoom:o}=e.getState();return o?o.scaleTo(t,n):!1},getZoom:()=>e.getState().transform[2],setViewport:async(t,n)=>{let{transform:[o,r,s],panZoom:i}=e.getState();return i?(await i.setViewport({x:t.x??o,y:t.y??r,zoom:t.zoom??s},n),!0):!1},getViewport:()=>{let[t,n,o]=e.getState().transform;return{x:t,y:n,zoom:o}},setCenter:async(t,n,o)=>e.getState().setCenter(t,n,o),fitBounds:async(t,n)=>{let{width:o,height:r,minZoom:s,maxZoom:i,panZoom:a}=e.getState(),l=gr(t,o,r,s,i,n?.padding??.1);return a?(await a.setViewport(l,{duration:n?.duration,ease:n?.ease,interpolate:n?.interpolate}),!0):!1},screenToFlowPosition:(t,n={})=>{let{transform:o,snapGrid:r,snapToGrid:s,domNode:i}=e.getState();if(!i)return t;let{x:a,y:l}=i.getBoundingClientRect(),c={x:t.x-a,y:t.y-l},f=n.snapGrid??r,p=n.snapToGrid??s;return go(c,o,p,f)},flowToScreenPosition:t=>{let{transform:n,domNode:o}=e.getState();if(!o)return t;let{x:r,y:s}=o.getBoundingClientRect(),i=Dn(t,n);return{x:i.x+r,y:i.y+s}}}),[])};function Ef(e,t){let n=[],o=new Map,r=[];for(let s of e)if(s.type==="add"){r.push(s);continue}else if(s.type==="remove"||s.type==="replace")o.set(s.id,[s]);else{let i=o.get(s.id);i?i.push(s):o.set(s.id,[s])}for(let s of t){let i=o.get(s.id);if(!i){n.push(s);continue}if(i[0].type==="remove")continue;if(i[0].type==="replace"){n.push({...i[0].item});continue}let a={...s};for(let l of i)Rb(l,a);n.push(a)}return r.length&&r.forEach(s=>{s.index!==void 0?n.splice(s.index,0,{...s.item}):n.push({...s.item})}),n}function Rb(e,t){switch(e.type){case"select":{t.selected=e.selected;break}case"position":{typeof e.position<"u"&&(t.position=e.position),typeof e.dragging<"u"&&(t.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(t.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(t.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(t.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(t.resizing=e.resizing);break}}}function Cf(e,t){return Ef(e,t)}function Mf(e,t){return Ef(e,t)}function $n(e,t){return{id:e,type:"select",selected:t}}function bo(e,t=new Set){let n=[];for(let[o,r]of e){let s=t.has(o);!(r.selected===void 0&&!s)&&r.selected!==s&&n.push($n(r.id,s))}return n}function of({items:e=[],lookup:t}){let n=[],o=new Map(e.map(r=>[r.id,r]));for(let[r,s]of e.entries()){let i=t.get(s.id),a=i?.internals?.userNode??i;a!==void 0&&a!==s&&n.push({id:s.id,item:s,type:"replace"}),a===void 0&&n.push({item:s,type:"add",index:r})}for(let[r]of t)o.get(r)===void 0&&n.push({id:r,type:"remove"});return n}function rf(e){return{id:e.id,type:"remove"}}var Lb=yl("React Flow","https://reactflow.dev/");function Ll(e,t,n={}){return hd(e,t,{...n,onError:n.onError??Lb})}var sf=e=>rd(e),Hb=e=>fl(e);function Af(e){return(0,R.forwardRef)(e)}var Tf=typeof window<"u"?R.useLayoutEffect:R.useEffect;function af(e){let[t,n]=(0,R.useState)(BigInt(0)),[o]=(0,R.useState)(()=>zb(()=>n(r=>r+BigInt(1))));return Tf(()=>{let r=o.get();r.length&&(e(r),o.reset())},[t]),o}function zb(e){let t=[];return{get:()=>t,reset:()=>{t=[]},push:n=>{t.push(n),e()}}}var If=(0,R.createContext)(null);function Bb({children:e}){let t=Ee(),n=(0,R.useCallback)(a=>{let{nodes:l=[],setNodes:c,hasDefaultNodes:f,onNodesChange:p,nodeLookup:u,fitViewQueued:g,onNodesChangeMiddlewareMap:b}=t.getState(),m=l;for(let v of a)m=typeof v=="function"?v(m):v;let y=of({items:m,lookup:u});for(let v of b.values())y=v(y);f&&c(m),y.length>0?p?.(y):g&&window.requestAnimationFrame(()=>{let{fitViewQueued:v,nodes:k,setNodes:w}=t.getState();v&&w(k)})},[]),o=af(n),r=(0,R.useCallback)(a=>{let{edges:l=[],setEdges:c,hasDefaultEdges:f,onEdgesChange:p,edgeLookup:u}=t.getState(),g=l;for(let b of a)g=typeof b=="function"?b(g):b;f?c(g):p&&p(of({items:g,lookup:u}))},[]),s=af(r),i=(0,R.useMemo)(()=>({nodeQueue:o,edgeQueue:s}),[]);return(0,L.jsx)(If.Provider,{value:i,children:e})}function Fb(){let e=(0,R.useContext)(If);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var Vb=e=>!!e.panZoom;function br(){let e=$b(),t=Ee(),n=Fb(),o=be(Vb),r=(0,R.useMemo)(()=>{let s=p=>t.getState().nodeLookup.get(p),i=p=>{n.nodeQueue.push(p)},a=p=>{n.edgeQueue.push(p)},l=p=>{let{nodeLookup:u,nodeOrigin:g}=t.getState(),b=sf(p)?p:u.get(p.id),m=b.parentId?vl(b.position,b.measured,b.parentId,u,g):b.position,y={...b,position:m,width:b.measured?.width??b.width,height:b.measured?.height??b.height};return ho(y,b.parentId?void 0:g)},c=(p,u,g={replace:!1})=>{i(b=>b.map(m=>{if(m.id===p){let y=typeof u=="function"?u(m):u;return g.replace&&sf(y)?y:{...m,...y}}return m}))},f=(p,u,g={replace:!1})=>{a(b=>b.map(m=>{if(m.id===p){let y=typeof u=="function"?u(m):u;return g.replace&&Hb(y)?y:{...m,...y}}return m}))};return{getNodes:()=>t.getState().nodes.map(p=>({...p})),getNode:p=>s(p)?.internals.userNode,getInternalNode:s,getEdges:()=>{let{edges:p=[]}=t.getState();return p.map(u=>({...u}))},getEdge:p=>t.getState().edgeLookup.get(p),setNodes:i,setEdges:a,addNodes:p=>{let u=Array.isArray(p)?p:[p];n.nodeQueue.push(g=>[...g,...u])},addEdges:p=>{let u=Array.isArray(p)?p:[p];n.edgeQueue.push(g=>[...g,...u])},toObject:()=>{let{nodes:p=[],edges:u=[],transform:g}=t.getState(),[b,m,y]=g;return{nodes:p.map(v=>({...v})),edges:u.map(v=>({...v})),viewport:{x:b,y:m,zoom:y}}},deleteElements:async({nodes:p=[],edges:u=[]})=>{let{nodes:g,edges:b,onNodesDelete:m,onEdgesDelete:y,triggerNodeChanges:v,triggerEdgeChanges:k,onDelete:w,onBeforeDelete:x}=t.getState(),{nodes:_,edges:N}=await ad({nodesToRemove:p,edgesToRemove:u,nodes:g,edges:b,onBeforeDelete:x}),M=N.length>0,C=_.length>0;if(M){let A=N.map(rf);y?.(N),k(A)}if(C){let A=_.map(rf);m?.(_),v(A)}return(C||M)&&w?.({nodes:_,edges:N}),{deletedNodes:_,deletedEdges:N}},getIntersectingNodes:(p,u=!0,g)=>{let b=wl(p),m=b?p:l(p),y=g!==void 0;if(!m)return[];let{nodeOrigin:v}=t.getState();return(g||t.getState().nodes).filter(k=>{let w=t.getState().nodeLookup.get(k.id);if(w&&!b&&(k.id===p.id||!w.internals.positionAbsolute))return!1;let x=ho(y?k:w,v),_=mr(x,m);return u&&_>0||_>=x.width*x.height||_>=m.width*m.height})},isNodeIntersecting:(p,u,g=!0)=>{let m=wl(p)?p:l(p);if(!m)return!1;let y=mr(m,u);return g&&y>0||y>=u.width*u.height||y>=m.width*m.height},updateNode:c,updateNodeData:(p,u,g={replace:!1})=>{c(p,b=>{let m=typeof u=="function"?u(b):u;return g.replace?{...b,data:m}:{...b,data:{...b.data,...m}}},g)},updateEdge:f,updateEdgeData:(p,u,g={replace:!1})=>{f(p,b=>{let m=typeof u=="function"?u(b):u;return g.replace?{...b,data:m}:{...b,data:{...b.data,...m}}},g)},getNodesBounds:p=>{let{nodeLookup:u,nodeOrigin:g}=t.getState();return hl(p,{nodeLookup:u,nodeOrigin:g})},getHandleConnections:({type:p,id:u,nodeId:g})=>Array.from(t.getState().connectionLookup.get(`${g}-${p}${u?`-${u}`:""}`)?.values()??[]),getNodeConnections:({type:p,handleId:u,nodeId:g})=>Array.from(t.getState().connectionLookup.get(`${g}${p?u?`-${p}-${u}`:`-${p}`:""}`)?.values()??[]),fitView:async p=>{let u=t.getState().fitViewResolver??ud();return t.setState({fitViewQueued:!0,fitViewOptions:p,fitViewResolver:u}),n.nodeQueue.push(g=>[...g]),u.promise}}},[]);return(0,R.useMemo)(()=>({...r,...e,viewportInitialized:o}),[o])}var lf=e=>e.selected,Kb=typeof window<"u"?window:void 0;function qb({deleteKeyCode:e,multiSelectionKeyCode:t}){let n=Ee(),{deleteElements:o}=br(),r=yr(e,{actInsideInputWithModifier:!1}),s=yr(t,{target:Kb});(0,R.useEffect)(()=>{if(r){let{edges:i,nodes:a}=n.getState();o({nodes:a.filter(lf),edges:i.filter(lf)}),n.setState({nodesSelectionActive:!1})}},[r]),(0,R.useEffect)(()=>{n.setState({multiSelectionActive:s})},[s])}function jb(e){let t=Ee();(0,R.useEffect)(()=>{let n=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let o=si(e.current);(o.height===0||o.width===0)&&t.getState().onError?.("004",tt.error004()),t.setState({width:o.width||500,height:o.height||500})};if(e.current){n(),window.addEventListener("resize",n);let o=new ResizeObserver(()=>n());return o.observe(e.current),()=>{window.removeEventListener("resize",n),o.disconnect()}}},[])}var vi={position:"absolute",width:"100%",height:"100%",top:0,left:0},Ub=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function Wb({onPaneContextMenu:e,zoomOnScroll:t=!0,zoomOnPinch:n=!0,panOnScroll:o=!1,panActivationKeyPressed:r,panOnScrollSpeed:s=.5,panOnScrollMode:i=Xt.Free,zoomOnDoubleClick:a=!0,panOnDrag:l=!0,defaultViewport:c,translateExtent:f,minZoom:p,maxZoom:u,zoomActivationKeyCode:g,preventScrolling:b=!0,children:m,noWheelClassName:y,noPanClassName:v,onViewportChange:k,isControlledViewport:w,paneClickDistance:x,selectionOnDrag:_}){let N=Ee(),M=(0,R.useRef)(null),{userSelectionActive:C,lib:A,connectionInProgress:j}=be(Ub,Ce),z=yr(g),F=(0,R.useRef)();jb(M);let B=(0,R.useCallback)(S=>{k?.({x:S[0],y:S[1],zoom:S[2]}),w||N.setState({transform:S})},[k,w]);return(0,R.useEffect)(()=>{if(M.current){F.current=Id({domNode:M.current,minZoom:p,maxZoom:u,translateExtent:f,viewport:c,onDraggingChange:P=>N.setState(O=>O.paneDragging===P?O:{paneDragging:P}),onPanZoomStart:(P,O)=>{let{onViewportChangeStart:$,onMoveStart:q}=N.getState();q?.(P,O),$?.(O)},onPanZoom:(P,O)=>{let{onViewportChange:$,onMove:q}=N.getState();q?.(P,O),$?.(O)},onPanZoomEnd:(P,O)=>{let{onViewportChangeEnd:$,onMoveEnd:q}=N.getState();q?.(P,O),$?.(O)}});let{x:S,y:T,zoom:I}=F.current.getViewport();return N.setState({panZoom:F.current,transform:[S,T,I],domNode:M.current.closest(".react-flow")}),()=>{F.current?.destroy()}}},[]),(0,R.useEffect)(()=>{F.current?.update({onPaneContextMenu:e,zoomOnScroll:t,zoomOnPinch:n,panOnScroll:o,panActivationKeyPressed:r,panOnScrollSpeed:s,panOnScrollMode:i,zoomOnDoubleClick:a,panOnDrag:l,zoomActivationKeyPressed:z,preventScrolling:b,noPanClassName:v,userSelectionActive:C,noWheelClassName:y,lib:A,onTransformChange:B,connectionInProgress:j,selectionOnDrag:_,paneClickDistance:x})},[e,t,n,o,r,s,i,a,l,z,b,v,C,y,A,B,j,_,x]),(0,L.jsx)("div",{className:"react-flow__renderer",ref:M,style:vi,children:m})}var Yb=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function Xb(){let{userSelectionActive:e,userSelectionRect:t}=be(Yb,Ce);return e&&t?(0,L.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:t.width,height:t.height,transform:`translate(${t.x}px, ${t.y}px)`}}):null}var Pl=(e,t)=>n=>{n.target===t.current&&e?.(n)},Gb=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function Zb({isSelecting:e,selectionKeyPressed:t,selectionMode:n=In.Full,panOnDrag:o,autoPanOnSelection:r,paneClickDistance:s,selectionOnDrag:i,onSelectionStart:a,onSelectionEnd:l,onPaneClick:c,onPaneContextMenu:f,onPaneScroll:p,onPaneMouseEnter:u,onPaneMouseMove:g,onPaneMouseLeave:b,children:m}){let y=(0,R.useRef)(0),v=Ee(),{userSelectionActive:k,elementsSelectable:w,dragging:x,panBy:_,autoPanSpeed:N}=be(Gb,Ce),M=w&&(e||k),C=(0,R.useRef)(null),A=(0,R.useRef)(),j=(0,R.useRef)(new Set),z=(0,R.useRef)(new Set),F=(0,R.useRef)(!1),B=(0,R.useRef)(!1),S=(0,R.useRef)({x:0,y:0}),T=(0,R.useRef)(!1),I=V=>{if(B.current||F.current||v.getState().connection.inProgress){B.current=!1,F.current=!1;return}let{connectionClickStartHandle:Z,connection:ae,onClickConnectEnd:se,resetSelectedElements:Q}=v.getState();if(Z){let re=structuredClone(ae);delete re.inProgress,re.toPosition=re.toHandle?re.toHandle.position:null,se?.(V.nativeEvent,re),v.setState({connectionClickStartHandle:null})}c?.(V),Q(),v.setState({nodesSelectionActive:!1})},P=V=>{if(Array.isArray(o)&&o?.includes(2)){V.preventDefault();return}f?.(V)},O=p?V=>p(V):void 0,$=V=>{B.current&&(V.stopPropagation(),B.current=!1)},q=V=>{if(V.pointerType==="touch"&&o!==!1&&!t)return;let{domNode:Z,transform:ae}=v.getState();if(A.current=Z?.getBoundingClientRect(),!A.current)return;let se=V.target===C.current;if(!se&&!!V.target.closest(".nokey")||!e||!(i&&se||t)||V.button!==0||!V.isPrimary)return;V.target?.setPointerCapture?.(V.pointerId),B.current=!1;let{x:le,y:pe}=at(V.nativeEvent,A.current),we=go({x:le,y:pe},ae);v.setState({userSelectionRect:{width:0,height:0,startX:we.x,startY:we.y,x:le,y:pe}}),se||(V.stopPropagation(),V.preventDefault())};function K(V,Z){let{userSelectionRect:ae}=v.getState();if(!ae)return;let{transform:se,nodeLookup:Q,edgeLookup:re,connectionLookup:le,triggerNodeChanges:pe,triggerEdgeChanges:we,defaultEdgeOptions:Te}=v.getState(),nt={x:ae.startX,y:ae.startY},{x:Ue,y:We}=Dn(nt,se),xe={startX:nt.x,startY:nt.y,x:V<Ue?V:Ue,y:Z<We?Z:We,width:Math.abs(V-Ue),height:Math.abs(Z-We)},mn=j.current,Nt=z.current;j.current=new Set(ti(Q,xe,se,n===In.Partial,!0).map(Ye=>Ye.id)),z.current=new Set;let _t=Te?.selectable??!0;for(let Ye of j.current){let ot=le.get(Ye);if(ot)for(let{edgeId:Je}of ot.values()){let ut=re.get(Je);ut&&(ut.selectable??_t)&&z.current.add(Je)}}if(!xl(mn,j.current)){let Ye=bo(Q,j.current);pe(Ye)}if(!xl(Nt,z.current)){let Ye=bo(re,z.current);we(Ye)}v.setState({userSelectionRect:xe,userSelectionActive:!0,nodesSelectionActive:!1})}function Y(){if(!r||!A.current)return;let[V,Z]=ni(S.current,A.current,N);_({x:V,y:Z}).then(ae=>{if(!B.current||!ae){y.current=requestAnimationFrame(Y);return}let{x:se,y:Q}=S.current;K(se,Q),y.current=requestAnimationFrame(Y)})}let ne=()=>{cancelAnimationFrame(y.current),y.current=0,T.current=!1};(0,R.useEffect)(()=>()=>ne(),[]);let G=V=>{let{userSelectionRect:Z,transform:ae,resetSelectedElements:se}=v.getState();if(!A.current||!Z)return;let{x:Q,y:re}=at(V.nativeEvent,A.current);S.current={x:Q,y:re};let le=Dn({x:Z.startX,y:Z.startY},ae);if(!B.current){let pe=t?0:s;if(Math.hypot(Q-le.x,re-le.y)<=pe)return;se(),a?.(V)}B.current=!0,T.current||(Y(),T.current=!0),K(Q,re)},te=V=>{if(!M){V.target===C.current&&v.getState().connection.inProgress&&(F.current=!0);return}V.button===0&&(V.target?.releasePointerCapture?.(V.pointerId),!k&&V.target===C.current&&v.getState().userSelectionRect&&I?.(V),v.setState({userSelectionActive:!1,userSelectionRect:null}),B.current&&(l?.(V),v.setState({nodesSelectionActive:j.current.size>0})),ne())},ie=V=>{V.target?.releasePointerCapture?.(V.pointerId),ne()},oe=o===!0||Array.isArray(o)&&o.includes(0);return(0,L.jsxs)("div",{className:Ae(["react-flow__pane",{draggable:oe,dragging:x,selection:e}]),onClick:M?void 0:Pl(I,C),onContextMenu:Pl(P,C),onWheel:Pl(O,C),onPointerEnter:M?void 0:u,onPointerMove:M?G:g,onPointerUp:te,onPointerCancel:M?ie:void 0,onPointerDownCapture:M?q:void 0,onClickCapture:M?$:void 0,onPointerLeave:b,ref:C,style:vi,children:[m,(0,L.jsx)(Xb,{})]})}function Rl({id:e,store:t,unselect:n=!1,nodeRef:o}){let{addSelectedNodes:r,unselectNodesAndEdges:s,multiSelectionActive:i,nodeLookup:a,onError:l}=t.getState(),c=a.get(e);if(!c){l?.("012",tt.error012(e));return}t.setState({nodesSelectionActive:!1}),c.selected?(n||c.selected&&i)&&(s({nodes:[c],edges:[]}),requestAnimationFrame(()=>o?.current?.blur())):r([e])}function Of({nodeRef:e,disabled:t=!1,noDragClassName:n,handleSelector:o,nodeId:r,isSelectable:s,nodeClickDistance:i}){let a=Ee(),[l,c]=(0,R.useState)(!1),f=(0,R.useRef)();return(0,R.useEffect)(()=>{if(!t)return f.current=Sd({getStoreItems:()=>a.getState(),onNodeMouseDown:p=>{Rl({id:p,store:a,nodeRef:e})},onDragStart:()=>{c(!0)},onDragStop:()=>{c(!1)}}),()=>{f.current?.destroy(),f.current=void 0}},[t,a,e]),(0,R.useEffect)(()=>{t||!e.current||!f.current||f.current.update({noDragClassName:n,handleSelector:o,domNode:e.current,isSelectable:s,nodeId:r,nodeClickDistance:i})},[n,o,t,s,e,r,i]),l}var Jb=e=>t=>t.selected&&(t.draggable||e&&typeof t.draggable>"u");function Df(){let e=Ee();return(0,R.useCallback)(n=>{let{nodeExtent:o,snapToGrid:r,snapGrid:s,nodesDraggable:i,onError:a,updateNodePositions:l,nodeLookup:c,nodeOrigin:f}=e.getState(),p=new Map,u=Jb(i),g=r?s[0]:5,b=r?s[1]:5,m=n.direction.x*g*n.factor,y=n.direction.y*b*n.factor;for(let[,v]of c){if(!u(v))continue;let k={x:v.internals.positionAbsolute.x+m,y:v.internals.positionAbsolute.y+y};r&&(k=mo(k,s));let{position:w,positionAbsolute:x}=ml({nodeId:v.id,nextPosition:k,nodeLookup:c,nodeExtent:o,nodeOrigin:f,onError:a});v.position=w,v.internals.positionAbsolute=x,p.set(v.id,v)}l(p)},[])}var Hl=(0,R.createContext)(null),Qb=Hl.Provider;Hl.Consumer;var Pf=()=>(0,R.useContext)(Hl),e0=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),$f=(0,R.createContext)(null);function t0({children:e}){let t=be(e0,Ce);return(0,L.jsx)($f.Provider,{value:t,children:e})}function n0(){let e=(0,R.useContext)($f);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var o0={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},r0=(e,t,n)=>o=>{let{connectionClickStartHandle:r,connectionMode:s,connection:i}=o,{fromHandle:a,toHandle:l,isValid:c}=i;if(!a&&!r)return o0;let f=l?.nodeId===e&&l?.id===t&&l?.type===n;return{connectingFrom:a?.nodeId===e&&a?.id===t&&a?.type===n,connectingTo:f,clickConnecting:r?.nodeId===e&&r?.id===t&&r?.type===n,isPossibleEndHandle:s===dn.Strict?a?.type!==n:e!==a?.nodeId||t!==a?.id,connectionInProcess:!!a,clickConnectionInProcess:!!r,valid:f&&c}};function s0({type:e="source",position:t=ee.Top,isValidConnection:n,isConnectable:o=!0,isConnectableStart:r=!0,isConnectableEnd:s=!0,id:i,onConnect:a,children:l,className:c,onMouseDown:f,onTouchStart:p,...u},g){let b=i||null,m=e==="target",y=Ee(),v=Pf(),{connectOnClick:k,noPanClassName:w,rfId:x}=n0(),{connectingFrom:_,connectingTo:N,clickConnecting:M,isPossibleEndHandle:C,connectionInProcess:A,clickConnectionInProcess:j,valid:z}=be(r0(v,b,e),Ce);v||y.getState().onError?.("010",tt.error010());let F=T=>{let{defaultEdgeOptions:I,onConnect:P,hasDefaultEdges:O}=y.getState(),$={...I,...T};if(O){let{edges:q,setEdges:K,onError:Y}=y.getState();K(Ll($,q,{onError:Y}))}P?.($),a?.($)},B=T=>{if(!v)return;let I=_l(T.nativeEvent);if(r&&(I&&T.button===0||!I)){let P=y.getState();fi.onPointerDown(T.nativeEvent,{handleDomNode:T.currentTarget,autoPanOnConnect:P.autoPanOnConnect,connectionMode:P.connectionMode,connectionRadius:P.connectionRadius,domNode:P.domNode,nodeLookup:P.nodeLookup,lib:P.lib,isTarget:m,handleId:b,nodeId:v,flowId:P.rfId,panBy:P.panBy,cancelConnection:P.cancelConnection,onConnectStart:P.onConnectStart,onConnectEnd:(...O)=>y.getState().onConnectEnd?.(...O),updateConnection:P.updateConnection,onConnect:F,isValidConnection:n||((...O)=>y.getState().isValidConnection?.(...O)??!0),getTransform:()=>y.getState().transform,getFromHandle:()=>y.getState().connection.fromHandle,autoPanSpeed:P.autoPanSpeed,dragThreshold:P.connectionDragThreshold})}I?f?.(T):p?.(T)},S=T=>{let{onClickConnectStart:I,onClickConnectEnd:P,connectionClickStartHandle:O,connectionMode:$,isValidConnection:q,lib:K,rfId:Y,nodeLookup:ne,connection:G}=y.getState();if(!v||!O&&!r)return;if(!O){I?.(T.nativeEvent,{nodeId:v,handleId:b,handleType:e}),y.setState({connectionClickStartHandle:{nodeId:v,type:e,id:b}});return}let te=Sl(T.target),ie=n||q,{connection:oe,isValid:V}=fi.isValid(T.nativeEvent,{handle:{nodeId:v,id:b,type:e},connectionMode:$,fromNodeId:O.nodeId,fromHandleId:O.id||null,fromType:O.type,isValidConnection:ie,flowId:Y,doc:te,lib:K,nodeLookup:ne});V&&oe&&F(oe);let Z=structuredClone(G);delete Z.inProgress,Z.toPosition=Z.toHandle?Z.toHandle.position:null,P?.(T,Z),y.setState({connectionClickStartHandle:null})};return(0,L.jsx)("div",{"data-handleid":b,"data-nodeid":v,"data-handlepos":t,"data-id":`${x}-${v}-${b}-${e}`,className:Ae(["react-flow__handle",`react-flow__handle-${t}`,"nodrag",w,c,{source:!m,target:m,connectable:o,connectablestart:r,connectableend:s,clickconnecting:M,connectingfrom:_,connectingto:N,valid:z,connectionindicator:o&&(!A||C)&&(A||j?s:r)}]),onMouseDown:B,onTouchStart:B,onClick:k?S:void 0,ref:g,...u,children:l})}var Gt=(0,R.memo)(Af(s0));function i0({data:e,isConnectable:t,sourcePosition:n=ee.Bottom}){return(0,L.jsxs)(L.Fragment,{children:[e?.label,(0,L.jsx)(Gt,{type:"source",position:n,isConnectable:t})]})}function a0({data:e,isConnectable:t,targetPosition:n=ee.Top,sourcePosition:o=ee.Bottom}){return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(Gt,{type:"target",position:n,isConnectable:t}),e?.label,(0,L.jsx)(Gt,{type:"source",position:o,isConnectable:t})]})}function l0(){return null}function c0({data:e,isConnectable:t,targetPosition:n=ee.Top}){return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(Gt,{type:"target",position:n,isConnectable:t}),e?.label]})}var wi={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},cf={input:i0,default:a0,output:c0,group:l0};function u0(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var d0=e=>{let{width:t,height:n,x:o,y:r}=po(e.nodeLookup,{filter:s=>!!s.selected});return{width:it(t)?t:null,height:it(n)?n:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${o}px,${r}px)`}};function f0({onSelectionContextMenu:e,noPanClassName:t,disableKeyboardA11y:n}){let o=Ee(),{width:r,height:s,transformString:i,userSelectionActive:a}=be(d0,Ce),l=Df(),c=(0,R.useRef)(null);(0,R.useEffect)(()=>{n||c.current?.focus({preventScroll:!0})},[n]);let f=!a&&r!==null&&s!==null;if(Of({nodeRef:c,disabled:!f}),!f)return null;let p=e?g=>{let b=o.getState().nodes.filter(m=>m.selected);e(g,b)}:void 0,u=g=>{Object.prototype.hasOwnProperty.call(wi,g.key)&&(g.preventDefault(),l({direction:wi[g.key],factor:g.shiftKey?4:1}))};return(0,L.jsx)("div",{className:Ae(["react-flow__nodesselection","react-flow__container",t]),style:{transform:i},children:(0,L.jsx)("div",{ref:c,className:"react-flow__nodesselection-rect",onContextMenu:p,tabIndex:n?void 0:-1,onKeyDown:n?void 0:u,style:{width:r,height:s}})})}var uf=typeof window<"u"?window:void 0,p0=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function Rf({children:e,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:s,onPaneScroll:i,paneClickDistance:a,deleteKeyCode:l,selectionKeyCode:c,selectionOnDrag:f,selectionMode:p,onSelectionStart:u,onSelectionEnd:g,multiSelectionKeyCode:b,panActivationKeyCode:m,zoomActivationKeyCode:y,elementsSelectable:v,zoomOnScroll:k,zoomOnPinch:w,panOnScroll:x,panOnScrollSpeed:_,panOnScrollMode:N,zoomOnDoubleClick:M,panOnDrag:C,autoPanOnSelection:A,defaultViewport:j,translateExtent:z,minZoom:F,maxZoom:B,preventScrolling:S,onSelectionContextMenu:T,noWheelClassName:I,noPanClassName:P,disableKeyboardA11y:O,onViewportChange:$,isControlledViewport:q}){let{nodesSelectionActive:K,userSelectionActive:Y}=be(p0,Ce),ne=yr(c,{target:uf}),G=yr(m,{target:uf}),te=G||C,ie=G||x,oe=f&&te!==!0,V=ne||Y||oe;return qb({deleteKeyCode:l,multiSelectionKeyCode:b}),(0,L.jsx)(Wb,{onPaneContextMenu:s,elementsSelectable:v,zoomOnScroll:k,zoomOnPinch:w,panOnScroll:ie,panActivationKeyPressed:G,panOnScrollSpeed:_,panOnScrollMode:N,zoomOnDoubleClick:M,panOnDrag:!ne&&te,defaultViewport:j,translateExtent:z,minZoom:F,maxZoom:B,zoomActivationKeyCode:y,preventScrolling:S,noWheelClassName:I,noPanClassName:P,onViewportChange:$,isControlledViewport:q,paneClickDistance:a,selectionOnDrag:oe,children:(0,L.jsxs)(Zb,{onSelectionStart:u,onSelectionEnd:g,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:s,onPaneScroll:i,panOnDrag:te,autoPanOnSelection:A,isSelecting:!!V,selectionMode:p,selectionKeyPressed:ne,paneClickDistance:a,selectionOnDrag:oe,children:[e,K&&(0,L.jsx)(f0,{onSelectionContextMenu:T,noPanClassName:P,disableKeyboardA11y:O})]})})}Rf.displayName="FlowRenderer";var h0=(0,R.memo)(Rf),m0=e=>t=>e?ti(t.nodeLookup,{x:0,y:0,width:t.width,height:t.height},t.transform,!0).map(n=>n.id):Array.from(t.nodeLookup.keys());function g0(e){return be((0,R.useCallback)(m0(e),[e]),Ce)}var w0=e=>e.updateNodeInternals;function y0(){let e=be(w0),[t]=(0,R.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(n=>{let o=new Map;n.forEach(r=>{let s=r.target.getAttribute("data-id");o.set(s,{id:s,nodeElement:r.target,force:!0})}),e(o)}));return(0,R.useEffect)(()=>()=>{t?.disconnect()},[t]),t}function b0({node:e,nodeType:t,hasDimensions:n,resizeObserver:o}){let r=Ee(),s=(0,R.useRef)(null),i=(0,R.useRef)(null),a=(0,R.useRef)(e.sourcePosition),l=(0,R.useRef)(e.targetPosition),c=(0,R.useRef)(t),f=n&&!!e.internals.handleBounds;return(0,R.useEffect)(()=>{s.current&&!e.hidden&&(!f||i.current!==s.current)&&(i.current&&o?.unobserve(i.current),o?.observe(s.current),i.current=s.current)},[f,e.hidden]),(0,R.useEffect)(()=>()=>{i.current&&(o?.unobserve(i.current),i.current=null)},[]),(0,R.useEffect)(()=>{if(s.current){let p=c.current!==t,u=a.current!==e.sourcePosition,g=l.current!==e.targetPosition;(p||u||g)&&(c.current=t,a.current=e.sourcePosition,l.current=e.targetPosition,r.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:s.current,force:!0}]])))}},[e.id,t,e.sourcePosition,e.targetPosition]),s}function v0({id:e,onClick:t,onMouseEnter:n,onMouseMove:o,onMouseLeave:r,onContextMenu:s,onDoubleClick:i,nodesDraggable:a,elementsSelectable:l,nodesConnectable:c,nodesFocusable:f,resizeObserver:p,noDragClassName:u,noPanClassName:g,disableKeyboardA11y:b,rfId:m,nodeTypes:y,nodeClickDistance:v,onError:k}){let{node:w,internals:x,isParent:_}=be(V=>{let Z=V.nodeLookup.get(e),ae=V.parentLookup.has(e);return{node:Z,internals:Z.internals,isParent:ae}},Ce),N=w.type||"default",M=y?.[N]||cf[N];M===void 0&&(k?.("003",tt.error003(N)),N="default",M=y?.default||cf.default);let C=!!(w.draggable||a&&typeof w.draggable>"u"),A=!!(w.selectable||l&&typeof w.selectable>"u"),j=!!(w.connectable||c&&typeof w.connectable>"u"),z=!!(w.focusable||f&&typeof w.focusable>"u"),F=Ee(),B=bl(w),S=b0({node:w,nodeType:N,hasDimensions:B,resizeObserver:p}),T=Of({nodeRef:S,disabled:w.hidden||!C,noDragClassName:u,handleSelector:w.dragHandle,nodeId:e,isSelectable:A,nodeClickDistance:v}),I=Df();if(w.hidden)return null;let P=lt(w),O=u0(w),$=A||C||t||n||o||r,q=n?V=>n(V,{...x.userNode}):void 0,K=o?V=>o(V,{...x.userNode}):void 0,Y=r?V=>r(V,{...x.userNode}):void 0,ne=s?V=>s(V,{...x.userNode}):void 0,G=i?V=>i(V,{...x.userNode}):void 0,te=V=>{let{selectNodesOnDrag:Z,nodeDragThreshold:ae}=F.getState();A&&(!Z||!C||ae>0)&&Rl({id:e,store:F,nodeRef:S}),t&&t(V,{...x.userNode})},ie=V=>{if(!(Nl(V.nativeEvent)||b)){if(cl.includes(V.key)&&A){let Z=V.key==="Escape";Rl({id:e,store:F,unselect:Z,nodeRef:S})}else if(C&&w.selected&&Object.prototype.hasOwnProperty.call(wi,V.key)){V.preventDefault();let{ariaLabelConfig:Z}=F.getState();F.setState({ariaLiveMessage:Z["node.a11yDescription.ariaLiveMessage"]({direction:V.key.replace("Arrow","").toLowerCase(),x:~~x.positionAbsolute.x,y:~~x.positionAbsolute.y})}),I({direction:wi[V.key],factor:V.shiftKey?4:1})}}},oe=()=>{if(b||!S.current?.matches(":focus-visible"))return;let{transform:V,width:Z,height:ae,autoPanOnNodeFocus:se,setCenter:Q}=F.getState();if(!se)return;ti(new Map([[e,w]]),{x:0,y:0,width:Z,height:ae},V,!0).length>0||Q(w.position.x+P.width/2,w.position.y+P.height/2,{zoom:V[2]})};return(0,L.jsx)("div",{className:Ae(["react-flow__node",`react-flow__node-${N}`,{[g]:C},w.className,{selected:w.selected,selectable:A,parent:_,draggable:C,dragging:T}]),ref:S,style:{zIndex:x.z,transform:`translate(${x.positionAbsolute.x}px,${x.positionAbsolute.y}px)`,pointerEvents:$?"all":"none",visibility:B?"visible":"hidden",...w.style,...O},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:q,onMouseMove:K,onMouseLeave:Y,onContextMenu:ne,onClick:te,onDoubleClick:G,onKeyDown:z?ie:void 0,tabIndex:z?0:void 0,onFocus:z?oe:void 0,role:w.ariaRole??(z?"group":void 0),"aria-roledescription":"node","aria-describedby":b?void 0:`${Sf}-${m}`,"aria-label":w.ariaLabel,...w.domAttributes,children:(0,L.jsx)(Qb,{value:e,children:(0,L.jsx)(M,{id:e,data:w.data,type:N,positionAbsoluteX:x.positionAbsolute.x,positionAbsoluteY:x.positionAbsolute.y,selected:w.selected??!1,selectable:A,draggable:C,deletable:w.deletable??!0,isConnectable:j,sourcePosition:w.sourcePosition,targetPosition:w.targetPosition,dragging:T,dragHandle:w.dragHandle,zIndex:x.z,parentId:w.parentId,...P})})})}var x0=(0,R.memo)(v0),k0=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function Lf(e){let{nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,onError:r}=be(k0,Ce),s=g0(e.onlyRenderVisibleElements),i=y0();return(0,L.jsx)("div",{className:"react-flow__nodes",style:vi,children:s.map(a=>(0,L.jsx)(x0,{id:a,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:i,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,nodeClickDistance:e.nodeClickDistance,onError:r},a))})}Lf.displayName="NodeRenderer";var S0=(0,R.memo)(Lf);function N0(e){return be((0,R.useCallback)(n=>{if(!e)return n.edges.map(r=>r.id);let o=[];if(n.width&&n.height)for(let r of n.edges){let s=n.nodeLookup.get(r.source),i=n.nodeLookup.get(r.target);s&&i&&pd({sourceNode:s,targetNode:i,width:n.width,height:n.height,transform:n.transform})&&o.push(r.id)}return o},[e]),Ce)}var _0=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e}};return(0,L.jsx)("polyline",{className:"arrow",style:n,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},E0=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e,fill:e}};return(0,L.jsx)("polyline",{className:"arrowclosed",style:n,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},df={[co.Arrow]:_0,[co.ArrowClosed]:E0};function C0(e){let t=Ee();return(0,R.useMemo)(()=>Object.prototype.hasOwnProperty.call(df,e)?df[e]:(t.getState().onError?.("009",tt.error009(e)),null),[e])}var M0=({id:e,type:t,color:n,width:o=12.5,height:r=12.5,markerUnits:s="strokeWidth",strokeWidth:i,orient:a="auto-start-reverse"})=>{let l=C0(t);return l?(0,L.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${o}`,markerHeight:`${r}`,viewBox:"-10 -10 20 20",markerUnits:s,orient:a,refX:"0",refY:"0",children:(0,L.jsx)(l,{color:n,strokeWidth:i})}):null},Hf=({defaultColor:e,rfId:t})=>{let n=be(s=>s.edges),o=be(s=>s.defaultEdgeOptions),r=(0,R.useMemo)(()=>gd(n,{id:t,defaultColor:e,defaultMarkerStart:o?.markerStart,defaultMarkerEnd:o?.markerEnd}),[n,o,t,e]);return r.length?(0,L.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,L.jsx)("defs",{children:r.map(s=>(0,L.jsx)(M0,{id:s.id,type:s.type,color:s.color,width:s.width,height:s.height,markerUnits:s.markerUnits,strokeWidth:s.strokeWidth,orient:s.orient},s.id))})}):null};Hf.displayName="MarkerDefinitions";var A0=(0,R.memo)(Hf);function zf({x:e,y:t,label:n,labelStyle:o,labelShowBg:r=!0,labelBgStyle:s,labelBgPadding:i=[2,4],labelBgBorderRadius:a=2,children:l,className:c,...f}){let[p,u]=(0,R.useState)({x:1,y:0,width:0,height:0}),g=Ae(["react-flow__edge-textwrapper",c]),b=(0,R.useRef)(null);return(0,R.useEffect)(()=>{if(b.current){let m=b.current.getBBox();u({x:m.x,y:m.y,width:m.width,height:m.height})}},[n]),n?(0,L.jsxs)("g",{transform:`translate(${e-p.width/2} ${t-p.height/2})`,className:g,visibility:p.width?"visible":"hidden",...f,children:[r&&(0,L.jsx)("rect",{width:p.width+2*i[0],x:-i[0],y:-i[1],height:p.height+2*i[1],className:"react-flow__edge-textbg",style:s,rx:a,ry:a}),(0,L.jsx)("text",{className:"react-flow__edge-text",y:p.height/2,dy:"0.3em",ref:b,style:o,children:n}),l]}):null}zf.displayName="EdgeText";var T0=(0,R.memo)(zf);function xi({path:e,labelX:t,labelY:n,label:o,labelStyle:r,labelShowBg:s,labelBgStyle:i,labelBgPadding:a,labelBgBorderRadius:l,interactionWidth:c=20,...f}){return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("path",{...f,d:e,fill:"none",className:Ae(["react-flow__edge-path",f.className])}),c?(0,L.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:c,className:"react-flow__edge-interaction"}):null,o&&it(t)&&it(n)?(0,L.jsx)(T0,{x:t,y:n,label:o,labelStyle:r,labelShowBg:s,labelBgStyle:i,labelBgPadding:a,labelBgBorderRadius:l}):null]})}function ff({pos:e,x1:t,y1:n,x2:o,y2:r}){return e===ee.Left||e===ee.Right?[.5*(t+o),n]:[t,.5*(n+r)]}function Bf({sourceX:e,sourceY:t,sourcePosition:n=ee.Bottom,targetX:o,targetY:r,targetPosition:s=ee.Top}){let[i,a]=ff({pos:n,x1:e,y1:t,x2:o,y2:r}),[l,c]=ff({pos:s,x1:o,y1:r,x2:e,y2:t}),[f,p,u,g]=ii({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:i,sourceControlY:a,targetControlX:l,targetControlY:c});return[`M${e},${t} C${i},${a} ${l},${c} ${o},${r}`,f,p,u,g]}function Ff(e){return(0,R.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:s,sourcePosition:i,targetPosition:a,label:l,labelStyle:c,labelShowBg:f,labelBgStyle:p,labelBgPadding:u,labelBgBorderRadius:g,style:b,markerEnd:m,markerStart:y,interactionWidth:v})=>{let[k,w,x]=Bf({sourceX:n,sourceY:o,sourcePosition:i,targetX:r,targetY:s,targetPosition:a}),_=e.isInternal?void 0:t;return(0,L.jsx)(xi,{id:_,path:k,labelX:w,labelY:x,label:l,labelStyle:c,labelShowBg:f,labelBgStyle:p,labelBgPadding:u,labelBgBorderRadius:g,style:b,markerEnd:m,markerStart:y,interactionWidth:v})})}var I0=Ff({isInternal:!1}),Vf=Ff({isInternal:!0});I0.displayName="SimpleBezierEdge";Vf.displayName="SimpleBezierEdgeInternal";function Kf(e){return(0,R.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:s,label:i,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:f,labelBgBorderRadius:p,style:u,sourcePosition:g=ee.Bottom,targetPosition:b=ee.Top,markerEnd:m,markerStart:y,pathOptions:v,interactionWidth:k})=>{let[w,x,_]=wr({sourceX:n,sourceY:o,sourcePosition:g,targetX:r,targetY:s,targetPosition:b,borderRadius:v?.borderRadius,offset:v?.offset,stepPosition:v?.stepPosition}),N=e.isInternal?void 0:t;return(0,L.jsx)(xi,{id:N,path:w,labelX:x,labelY:_,label:i,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:f,labelBgBorderRadius:p,style:u,markerEnd:m,markerStart:y,interactionWidth:k})})}var qf=Kf({isInternal:!1}),jf=Kf({isInternal:!0});qf.displayName="SmoothStepEdge";jf.displayName="SmoothStepEdgeInternal";function Uf(e){return(0,R.memo)(({id:t,...n})=>{let o=e.isInternal?void 0:t;return(0,L.jsx)(qf,{...n,id:o,pathOptions:(0,R.useMemo)(()=>({borderRadius:0,offset:n.pathOptions?.offset}),[n.pathOptions?.offset])})})}var O0=Uf({isInternal:!1}),Wf=Uf({isInternal:!0});O0.displayName="StepEdge";Wf.displayName="StepEdgeInternal";function Yf(e){return(0,R.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:s,label:i,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:f,labelBgBorderRadius:p,style:u,markerEnd:g,markerStart:b,interactionWidth:m})=>{let[y,v,k]=li({sourceX:n,sourceY:o,targetX:r,targetY:s}),w=e.isInternal?void 0:t;return(0,L.jsx)(xi,{id:w,path:y,labelX:v,labelY:k,label:i,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:f,labelBgBorderRadius:p,style:u,markerEnd:g,markerStart:b,interactionWidth:m})})}var D0=Yf({isInternal:!1}),Xf=Yf({isInternal:!0});D0.displayName="StraightEdge";Xf.displayName="StraightEdgeInternal";function Gf(e){return(0,R.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:s,sourcePosition:i=ee.Bottom,targetPosition:a=ee.Top,label:l,labelStyle:c,labelShowBg:f,labelBgStyle:p,labelBgPadding:u,labelBgBorderRadius:g,style:b,markerEnd:m,markerStart:y,pathOptions:v,interactionWidth:k})=>{let[w,x,_]=ai({sourceX:n,sourceY:o,sourcePosition:i,targetX:r,targetY:s,targetPosition:a,curvature:v?.curvature}),N=e.isInternal?void 0:t;return(0,L.jsx)(xi,{id:N,path:w,labelX:x,labelY:_,label:l,labelStyle:c,labelShowBg:f,labelBgStyle:p,labelBgPadding:u,labelBgBorderRadius:g,style:b,markerEnd:m,markerStart:y,interactionWidth:k})})}var P0=Gf({isInternal:!1}),Zf=Gf({isInternal:!0});P0.displayName="BezierEdge";Zf.displayName="BezierEdgeInternal";var pf={default:Zf,straight:Xf,step:Wf,smoothstep:jf,simplebezier:Vf},hf={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},$0=(e,t,n)=>n===ee.Left?e-t:n===ee.Right?e+t:e,R0=(e,t,n)=>n===ee.Top?e-t:n===ee.Bottom?e+t:e,mf="react-flow__edgeupdater";function gf({position:e,centerX:t,centerY:n,radius:o=10,onMouseDown:r,onMouseEnter:s,onMouseOut:i,type:a}){return(0,L.jsx)("circle",{onMouseDown:r,onMouseEnter:s,onMouseOut:i,className:Ae([mf,`${mf}-${a}`]),cx:$0(t,o,e),cy:R0(n,o,e),r:o,stroke:"transparent",fill:"transparent"})}function L0({isReconnectable:e,reconnectRadius:t,edge:n,sourceX:o,sourceY:r,targetX:s,targetY:i,sourcePosition:a,targetPosition:l,onReconnect:c,onReconnectStart:f,onReconnectEnd:p,setReconnecting:u,setUpdateHover:g}){let b=Ee(),m=(x,_)=>{if(x.button!==0)return;let{autoPanOnConnect:N,domNode:M,connectionMode:C,connectionRadius:A,lib:j,onConnectStart:z,cancelConnection:F,nodeLookup:B,rfId:S,panBy:T,updateConnection:I}=b.getState(),P=_.type==="target",O=(K,Y)=>{u(!1),p?.(K,n,_.type,Y)},$=K=>c?.(n,K),q=(K,Y)=>{u(!0),f?.(x,n,_.type),z?.(K,Y)};fi.onPointerDown(x.nativeEvent,{autoPanOnConnect:N,connectionMode:C,connectionRadius:A,domNode:M,handleId:_.id,nodeId:_.nodeId,nodeLookup:B,isTarget:P,edgeUpdaterType:_.type,lib:j,flowId:S,cancelConnection:F,panBy:T,isValidConnection:(...K)=>b.getState().isValidConnection?.(...K)??!0,onConnect:$,onConnectStart:q,onConnectEnd:(...K)=>b.getState().onConnectEnd?.(...K),onReconnectEnd:O,updateConnection:I,getTransform:()=>b.getState().transform,getFromHandle:()=>b.getState().connection.fromHandle,dragThreshold:b.getState().connectionDragThreshold,handleDomNode:x.currentTarget})},y=x=>m(x,{nodeId:n.target,id:n.targetHandle??null,type:"target"}),v=x=>m(x,{nodeId:n.source,id:n.sourceHandle??null,type:"source"}),k=()=>g(!0),w=()=>g(!1);return(0,L.jsxs)(L.Fragment,{children:[(e===!0||e==="source")&&(0,L.jsx)(gf,{position:a,centerX:o,centerY:r,radius:t,onMouseDown:y,onMouseEnter:k,onMouseOut:w,type:"source"}),(e===!0||e==="target")&&(0,L.jsx)(gf,{position:l,centerX:s,centerY:i,radius:t,onMouseDown:v,onMouseEnter:k,onMouseOut:w,type:"target"})]})}function H0({id:e,edgesFocusable:t,edgesReconnectable:n,elementsSelectable:o,onClick:r,onDoubleClick:s,onContextMenu:i,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,reconnectRadius:f,onReconnect:p,onReconnectStart:u,onReconnectEnd:g,rfId:b,edgeTypes:m,noPanClassName:y,onError:v,disableKeyboardA11y:k}){let w=be(Q=>Q.edgeLookup.get(e)),x=be(Q=>Q.defaultEdgeOptions);w=x?{...x,...w}:w;let _=w.type||"default",N=m?.[_]||pf[_];N===void 0&&(v?.("011",tt.error011(_)),_="default",N=m?.default||pf.default);let M=!!(w.focusable||t&&typeof w.focusable>"u"),C=typeof p<"u"&&(w.reconnectable||n&&typeof w.reconnectable>"u"),A=!!(w.selectable||o&&typeof w.selectable>"u"),j=(0,R.useRef)(null),[z,F]=(0,R.useState)(!1),[B,S]=(0,R.useState)(!1),T=Ee(),{zIndex:I=w.zIndex,sourceX:P,sourceY:O,targetX:$,targetY:q,sourcePosition:K,targetPosition:Y}=be((0,R.useCallback)(Q=>{let re=Q.nodeLookup.get(w.source),le=Q.nodeLookup.get(w.target);if(!re||!le)return hf;let pe=md({id:e,sourceNode:re,targetNode:le,sourceHandle:w.sourceHandle||null,targetHandle:w.targetHandle||null,connectionMode:Q.connectionMode,onError:v}),we=fd({selected:w.selected,zIndex:w.zIndex,sourceNode:re,targetNode:le,elevateOnSelect:Q.elevateEdgesOnSelect,zIndexMode:Q.zIndexMode});return{...pe||hf,zIndex:we}},[w.source,w.target,w.sourceHandle,w.targetHandle,w.selected,w.zIndex,v]),Ce),ne=(0,R.useMemo)(()=>w.markerStart?`url('#${ci(w.markerStart,b)}')`:void 0,[w.markerStart,b]),G=(0,R.useMemo)(()=>w.markerEnd?`url('#${ci(w.markerEnd,b)}')`:void 0,[w.markerEnd,b]);if(w.hidden||P===null||O===null||$===null||q===null)return null;let te=Q=>{let{addSelectedEdges:re,unselectNodesAndEdges:le,multiSelectionActive:pe}=T.getState();A&&(T.setState({nodesSelectionActive:!1}),w.selected&&pe?(le({nodes:[],edges:[w]}),j.current?.blur()):re([e])),r&&r(Q,w)},ie=s?Q=>{s(Q,{...w})}:void 0,oe=i?Q=>{i(Q,{...w})}:void 0,V=a?Q=>{a(Q,{...w})}:void 0,Z=l?Q=>{l(Q,{...w})}:void 0,ae=c?Q=>{c(Q,{...w})}:void 0,se=Q=>{if(!k&&cl.includes(Q.key)&&A){let{unselectNodesAndEdges:re,addSelectedEdges:le}=T.getState();Q.key==="Escape"?(j.current?.blur(),re({edges:[w]})):le([e])}};return(0,L.jsx)("svg",{style:{zIndex:I},children:(0,L.jsxs)("g",{className:Ae(["react-flow__edge",`react-flow__edge-${_}`,w.className,y,{selected:w.selected,animated:w.animated,inactive:!A&&!r,updating:z,selectable:A}]),onClick:te,onDoubleClick:ie,onContextMenu:oe,onMouseEnter:V,onMouseMove:Z,onMouseLeave:ae,onKeyDown:M?se:void 0,tabIndex:M?0:void 0,role:w.ariaRole??(M?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":w.ariaLabel===null?void 0:w.ariaLabel||`Edge from ${w.source} to ${w.target}`,"aria-describedby":M?`${Nf}-${b}`:void 0,ref:j,...w.domAttributes,children:[!B&&(0,L.jsx)(N,{id:e,source:w.source,target:w.target,type:w.type,selected:w.selected,animated:w.animated,selectable:A,deletable:w.deletable??!0,label:w.label,labelStyle:w.labelStyle,labelShowBg:w.labelShowBg,labelBgStyle:w.labelBgStyle,labelBgPadding:w.labelBgPadding,labelBgBorderRadius:w.labelBgBorderRadius,sourceX:P,sourceY:O,targetX:$,targetY:q,sourcePosition:K,targetPosition:Y,data:w.data,style:w.style,sourceHandleId:w.sourceHandle,targetHandleId:w.targetHandle,markerStart:ne,markerEnd:G,pathOptions:"pathOptions"in w?w.pathOptions:void 0,interactionWidth:w.interactionWidth}),C&&(0,L.jsx)(L0,{edge:w,isReconnectable:C,reconnectRadius:f,onReconnect:p,onReconnectStart:u,onReconnectEnd:g,sourceX:P,sourceY:O,targetX:$,targetY:q,sourcePosition:K,targetPosition:Y,setUpdateHover:F,setReconnecting:S})]})})}var z0=(0,R.memo)(H0),B0=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function Jf({defaultMarkerColor:e,onlyRenderVisibleElements:t,rfId:n,edgeTypes:o,noPanClassName:r,onReconnect:s,onEdgeContextMenu:i,onEdgeMouseEnter:a,onEdgeMouseMove:l,onEdgeMouseLeave:c,onEdgeClick:f,reconnectRadius:p,onEdgeDoubleClick:u,onReconnectStart:g,onReconnectEnd:b,disableKeyboardA11y:m}){let{edgesFocusable:y,edgesReconnectable:v,elementsSelectable:k,onError:w}=be(B0,Ce),x=N0(t);return(0,L.jsxs)("div",{className:"react-flow__edges",children:[(0,L.jsx)(A0,{defaultColor:e,rfId:n}),x.map(_=>(0,L.jsx)(z0,{id:_,edgesFocusable:y,edgesReconnectable:v,elementsSelectable:k,noPanClassName:r,onReconnect:s,onContextMenu:i,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,onClick:f,reconnectRadius:p,onDoubleClick:u,onReconnectStart:g,onReconnectEnd:b,rfId:n,onError:w,edgeTypes:o,disableKeyboardA11y:m},_))]})}Jf.displayName="EdgeRenderer";var F0=(0,R.memo)(Jf),wf=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function V0({children:e}){let t=Ee(),n=(0,R.useRef)(null),[o]=(0,R.useState)(()=>t.getState().transform);return Tf(()=>{let r=null,s=()=>{let i=t.getState().transform;r&&i[0]===r[0]&&i[1]===r[1]&&i[2]===r[2]||(r=i,n.current&&(n.current.style.transform=wf(i)))};return s(),t.subscribe(s)},[t]),(0,L.jsx)("div",{ref:n,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:wf(o)},children:e})}function K0(e){let t=br(),n=(0,R.useRef)(!1);(0,R.useEffect)(()=>{!n.current&&t.viewportInitialized&&e&&(setTimeout(()=>e(t),1),n.current=!0)},[e,t.viewportInitialized])}var q0=e=>e.panZoom?.syncViewport;function j0(e){let t=be(q0),n=Ee();return(0,R.useEffect)(()=>{e&&(t?.(e),n.setState({transform:[e.x,e.y,e.zoom]}))},[e,t]),null}function yf(e){return e.connection.inProgress?{...e.connection,to:go(e.connection.to,e.transform)}:{...e.connection}}function U0(e){return e?n=>{let o=yf(n);return e(o)}:yf}function W0(e){let t=U0(e);return be(t,Ce)}var Y0=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function X0({containerStyle:e,style:t,type:n,component:o}){let{nodesConnectable:r,width:s,height:i,isValid:a,inProgress:l}=be(Y0,Ce);return!(s&&r&&l)?null:(0,L.jsx)("svg",{style:e,width:s,height:i,className:"react-flow__connectionline react-flow__container",children:(0,L.jsx)("g",{className:Ae(["react-flow__connection",kl(a)]),children:(0,L.jsx)(Qf,{style:t,type:n,CustomComponent:o,isValid:a})})})}var Qf=({style:e,type:t=Ht.Bezier,CustomComponent:n,isValid:o})=>{let{inProgress:r,from:s,fromNode:i,fromHandle:a,fromPosition:l,to:c,toNode:f,toHandle:p,toPosition:u,pointer:g}=W0();if(!r)return;if(n)return(0,L.jsx)(n,{connectionLineType:t,connectionLineStyle:e,fromNode:i,fromHandle:a,fromX:s.x,fromY:s.y,toX:c.x,toY:c.y,fromPosition:l,toPosition:u,connectionStatus:kl(o),toNode:f,toHandle:p,pointer:g});let b="",m={sourceX:s.x,sourceY:s.y,sourcePosition:l,targetX:c.x,targetY:c.y,targetPosition:u};switch(t){case Ht.Bezier:[b]=ai(m);break;case Ht.SimpleBezier:[b]=Bf(m);break;case Ht.Step:[b]=wr({...m,borderRadius:0});break;case Ht.SmoothStep:[b]=wr(m);break;default:[b]=li(m)}return(0,L.jsx)("path",{d:b,fill:"none",className:"react-flow__connection-path",style:e})};Qf.displayName="ConnectionLine";var G0={};function bf(e=G0){let t=(0,R.useRef)(e),n=Ee();(0,R.useEffect)(()=>{},[e])}function Z0(){let e=Ee(),t=(0,R.useRef)(!1);(0,R.useEffect)(()=>{},[])}function ep({nodeTypes:e,edgeTypes:t,onInit:n,onNodeClick:o,onEdgeClick:r,onNodeDoubleClick:s,onEdgeDoubleClick:i,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:f,onSelectionContextMenu:p,onSelectionStart:u,onSelectionEnd:g,connectionLineType:b,connectionLineStyle:m,connectionLineComponent:y,connectionLineContainerStyle:v,selectionKeyCode:k,selectionOnDrag:w,selectionMode:x,multiSelectionKeyCode:_,panActivationKeyCode:N,zoomActivationKeyCode:M,deleteKeyCode:C,onlyRenderVisibleElements:A,elementsSelectable:j,defaultViewport:z,translateExtent:F,minZoom:B,maxZoom:S,preventScrolling:T,defaultMarkerColor:I,zoomOnScroll:P,zoomOnPinch:O,panOnScroll:$,panOnScrollSpeed:q,panOnScrollMode:K,zoomOnDoubleClick:Y,panOnDrag:ne,autoPanOnSelection:G,onPaneClick:te,onPaneMouseEnter:ie,onPaneMouseMove:oe,onPaneMouseLeave:V,onPaneScroll:Z,onPaneContextMenu:ae,paneClickDistance:se,nodeClickDistance:Q,onEdgeContextMenu:re,onEdgeMouseEnter:le,onEdgeMouseMove:pe,onEdgeMouseLeave:we,reconnectRadius:Te,onReconnect:nt,onReconnectStart:Ue,onReconnectEnd:We,noDragClassName:xe,noWheelClassName:mn,noPanClassName:Nt,disableKeyboardA11y:_t,nodeExtent:Ye,rfId:ot,viewport:Je,onViewportChange:ut,nodesDraggable:Zt}){return bf(e),bf(t),Z0(),K0(n),j0(Je),(0,L.jsx)(h0,{onPaneClick:te,onPaneMouseEnter:ie,onPaneMouseMove:oe,onPaneMouseLeave:V,onPaneContextMenu:ae,onPaneScroll:Z,paneClickDistance:se,deleteKeyCode:C,selectionKeyCode:k,selectionOnDrag:w,selectionMode:x,onSelectionStart:u,onSelectionEnd:g,multiSelectionKeyCode:_,panActivationKeyCode:N,zoomActivationKeyCode:M,elementsSelectable:j,zoomOnScroll:P,zoomOnPinch:O,zoomOnDoubleClick:Y,panOnScroll:$,panOnScrollSpeed:q,panOnScrollMode:K,panOnDrag:ne,autoPanOnSelection:G,defaultViewport:z,translateExtent:F,minZoom:B,maxZoom:S,onSelectionContextMenu:p,preventScrolling:T,noDragClassName:xe,noWheelClassName:mn,noPanClassName:Nt,disableKeyboardA11y:_t,onViewportChange:ut,isControlledViewport:!!Je,children:(0,L.jsxs)(V0,{children:[(0,L.jsx)(F0,{edgeTypes:t,onEdgeClick:r,onEdgeDoubleClick:i,onReconnect:nt,onReconnectStart:Ue,onReconnectEnd:We,onlyRenderVisibleElements:A,onEdgeContextMenu:re,onEdgeMouseEnter:le,onEdgeMouseMove:pe,onEdgeMouseLeave:we,reconnectRadius:Te,defaultMarkerColor:I,noPanClassName:Nt,disableKeyboardA11y:_t,rfId:ot}),(0,L.jsx)(X0,{style:m,type:b,component:y,containerStyle:v}),(0,L.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,L.jsx)(S0,{nodeTypes:e,onNodeClick:o,onNodeDoubleClick:s,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:f,nodeClickDistance:Q,onlyRenderVisibleElements:A,noPanClassName:Nt,noDragClassName:xe,disableKeyboardA11y:_t,nodeExtent:Ye,rfId:ot,nodesDraggable:Zt}),(0,L.jsx)("div",{className:"react-flow__viewport-portal"})]})})}ep.displayName="GraphView";var J0=(0,R.memo)(ep),Q0=yl("React Flow","https://reactflow.dev/"),vf=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:s,fitView:i,fitViewOptions:a,minZoom:l=.5,maxZoom:c=2,nodeOrigin:f,nodeExtent:p,zIndexMode:u="basic"}={})=>{let g=new Map,b=new Map,m=new Map,y=new Map,v=o??t??[],k=n??e??[],w=f??[0,0],x=p??fo;Il(m,y,v);let{nodesInitialized:_}=ui(k,g,b,{nodeOrigin:w,nodeExtent:x,zIndexMode:u}),N=[0,0,1];if(i&&r&&s){let M=po(g,{filter:z=>!!((z.width||z.initialWidth)&&(z.height||z.initialHeight))}),{x:C,y:A,zoom:j}=gr(M,r,s,l,c,a?.padding??.1);N=[C,A,j]}return{rfId:"1",width:r??0,height:s??0,transform:N,nodes:k,nodesInitialized:_,nodeLookup:g,parentLookup:b,edges:v,edgeLookup:y,connectionLookup:m,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:n!==void 0,hasDefaultEdges:o!==void 0,panZoom:null,minZoom:l,maxZoom:c,translateExtent:fo,nodeExtent:x,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:dn.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:w,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:i??!1,fitViewOptions:a,fitViewResolver:null,connection:{...dl},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:Q0,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:ul,zIndexMode:u,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},ev=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:s,fitView:i,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:f,nodeExtent:p,zIndexMode:u})=>Yd((g,b)=>{async function m(){let{nodeLookup:y,panZoom:v,fitViewOptions:k,fitViewResolver:w,width:x,height:_,minZoom:N,maxZoom:M}=b();v&&(await id({nodes:y,width:x,height:_,panZoom:v,minZoom:N,maxZoom:M},k),w?.resolve(!0),g({fitViewResolver:null}))}return{...vf({nodes:e,edges:t,width:r,height:s,fitView:i,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:f,nodeExtent:p,defaultNodes:n,defaultEdges:o,zIndexMode:u}),setNodes:y=>{let{nodeLookup:v,parentLookup:k,nodeOrigin:w,nodeExtent:x,elevateNodesOnSelect:_,fitViewQueued:N,zIndexMode:M,nodesSelectionActive:C}=b(),{nodesInitialized:A,hasSelectedNodes:j}=ui(y,v,k,{nodeOrigin:w,nodeExtent:x,elevateNodesOnSelect:_,checkEquality:!0,zIndexMode:M}),z=C&&j;N&&A?(m(),g({nodes:y,nodesInitialized:A,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:z})):g({nodes:y,nodesInitialized:A,nodesSelectionActive:z})},setEdges:y=>{let{connectionLookup:v,edgeLookup:k}=b();Il(v,k,y),g({edges:y})},setDefaultNodesAndEdges:(y,v)=>{if(y){let{setNodes:k}=b();k(y),g({hasDefaultNodes:!0})}if(v){let{setEdges:k}=b();k(v),g({hasDefaultEdges:!0})}},updateNodeInternals:y=>{let{triggerNodeChanges:v,nodeLookup:k,parentLookup:w,domNode:x,nodeOrigin:_,nodeExtent:N,debug:M,fitViewQueued:C,zIndexMode:A}=b(),{changes:j,updatedInternals:z}=vd(y,k,w,x,_,N,A);z&&(yd(k,w,{nodeOrigin:_,nodeExtent:N,zIndexMode:A}),C?(m(),g({fitViewQueued:!1,fitViewOptions:void 0})):g({}),j?.length>0&&(M&&console.log("React Flow: trigger node changes",j),v?.(j)))},updateNodePositions:(y,v=!1)=>{let k=[],w=[],{nodeLookup:x,triggerNodeChanges:_,connection:N,updateConnection:M,onNodesChangeMiddlewareMap:C}=b();for(let[A,j]of y){let z=x.get(A),F=!!(z?.expandParent&&z?.parentId&&j?.position),B={id:A,type:"position",position:F?{x:Math.max(0,j.position.x),y:Math.max(0,j.position.y)}:j.position,dragging:v};if(z&&N.inProgress&&N.fromNode.id===z.id){let S=fn(z,N.fromHandle,ee.Left,!0);M({...N,from:S})}F&&z.parentId&&k.push({id:A,parentId:z.parentId,rect:{...j.internals.positionAbsolute,width:j.measured.width??0,height:j.measured.height??0}}),w.push(B)}if(k.length>0){let{parentLookup:A,nodeOrigin:j}=b(),z=di(k,x,A,j);w.push(...z)}for(let A of C.values())w=A(w);_(w)},triggerNodeChanges:y=>{let{onNodesChange:v,setNodes:k,nodes:w,hasDefaultNodes:x,debug:_}=b();if(y?.length){if(x){let N=Cf(y,w);k(N)}_&&console.log("React Flow: trigger node changes",y),v?.(y)}},triggerEdgeChanges:y=>{let{onEdgesChange:v,setEdges:k,edges:w,hasDefaultEdges:x,debug:_}=b();if(y?.length){if(x){let N=Mf(y,w);k(N)}_&&console.log("React Flow: trigger edge changes",y),v?.(y)}},addSelectedNodes:y=>{let{multiSelectionActive:v,edgeLookup:k,nodeLookup:w,triggerNodeChanges:x,triggerEdgeChanges:_}=b();if(v){let N=y.map(M=>$n(M,!0));x(N);return}x(bo(w,new Set([...y]))),_(bo(k))},addSelectedEdges:y=>{let{multiSelectionActive:v,edgeLookup:k,nodeLookup:w,triggerNodeChanges:x,triggerEdgeChanges:_}=b();if(v){let N=y.map(M=>$n(M,!0));_(N);return}_(bo(k,new Set([...y]))),x(bo(w,new Set))},unselectNodesAndEdges:({nodes:y,edges:v}={})=>{let{edges:k,nodes:w,nodeLookup:x,triggerNodeChanges:_,triggerEdgeChanges:N}=b(),M=y||w,C=v||k,A=[];for(let z of M)z.selected&&A.push($n(z.id,!1));let j=[];for(let z of C)z.selected&&j.push($n(z.id,!1));_(A),N(j)},setMinZoom:y=>{let{panZoom:v,maxZoom:k}=b();v?.setScaleExtent([y,k]),g({minZoom:y})},setMaxZoom:y=>{let{panZoom:v,minZoom:k}=b();v?.setScaleExtent([k,y]),g({maxZoom:y})},setTranslateExtent:y=>{b().panZoom?.setTranslateExtent(y),g({translateExtent:y})},resetSelectedElements:()=>{let{edges:y,nodes:v,triggerNodeChanges:k,triggerEdgeChanges:w,elementsSelectable:x}=b();if(!x)return;let _=v.reduce((M,C)=>C.selected?[...M,$n(C.id,!1)]:M,[]),N=y.reduce((M,C)=>C.selected?[...M,$n(C.id,!1)]:M,[]);k(_),w(N)},setNodeExtent:y=>{let{nodes:v,nodeLookup:k,parentLookup:w,nodeOrigin:x,elevateNodesOnSelect:_,nodeExtent:N,zIndexMode:M}=b();y[0][0]===N[0][0]&&y[0][1]===N[0][1]&&y[1][0]===N[1][0]&&y[1][1]===N[1][1]||(ui(v,k,w,{nodeOrigin:x,nodeExtent:y,elevateNodesOnSelect:_,checkEquality:!1,zIndexMode:M}),g({nodeExtent:y}))},panBy:y=>{let{transform:v,width:k,height:w,panZoom:x,translateExtent:_}=b();return xd({delta:y,panZoom:x,transform:v,translateExtent:_,width:k,height:w})},setCenter:async(y,v,k)=>{let{width:w,height:x,maxZoom:_,panZoom:N}=b();if(!N)return!1;let M=typeof k?.zoom<"u"?k.zoom:_;return await N.setViewport({x:w/2-y*M,y:x/2-v*M,zoom:M},{duration:k?.duration,ease:k?.ease,interpolate:k?.interpolate}),!0},cancelConnection:()=>{g({connection:{...dl}})},updateConnection:y=>{g({connection:y})},reset:()=>g({...vf()})}},Object.is);function zl({initialNodes:e,initialEdges:t,defaultNodes:n,defaultEdges:o,initialWidth:r,initialHeight:s,initialMinZoom:i,initialMaxZoom:a,initialFitViewOptions:l,fitView:c,nodeOrigin:f,nodeExtent:p,zIndexMode:u,children:g}){let[b]=(0,R.useState)(()=>ev({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:s,fitView:c,minZoom:i,maxZoom:a,fitViewOptions:l,nodeOrigin:f,nodeExtent:p,zIndexMode:u}));return(0,L.jsx)(wb,{value:b,children:(0,L.jsx)(Bb,{children:(0,L.jsx)(t0,{children:g})})})}function tv({children:e,nodes:t,edges:n,defaultNodes:o,defaultEdges:r,width:s,height:i,fitView:a,fitViewOptions:l,minZoom:c,maxZoom:f,nodeOrigin:p,nodeExtent:u,zIndexMode:g}){return(0,R.useContext)(yi)?(0,L.jsx)(L.Fragment,{children:e}):(0,L.jsx)(zl,{initialNodes:t,initialEdges:n,defaultNodes:o,defaultEdges:r,initialWidth:s,initialHeight:i,fitView:a,initialFitViewOptions:l,initialMinZoom:c,initialMaxZoom:f,nodeOrigin:p,nodeExtent:u,zIndexMode:g,children:e})}var nv={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function ov({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,className:r,nodeTypes:s,edgeTypes:i,onNodeClick:a,onEdgeClick:l,onInit:c,onMove:f,onMoveStart:p,onMoveEnd:u,onConnect:g,onConnectStart:b,onConnectEnd:m,onClickConnectStart:y,onClickConnectEnd:v,onNodeMouseEnter:k,onNodeMouseMove:w,onNodeMouseLeave:x,onNodeContextMenu:_,onNodeDoubleClick:N,onNodeDragStart:M,onNodeDrag:C,onNodeDragStop:A,onNodesDelete:j,onEdgesDelete:z,onDelete:F,onSelectionChange:B,onSelectionDragStart:S,onSelectionDrag:T,onSelectionDragStop:I,onSelectionContextMenu:P,onSelectionStart:O,onSelectionEnd:$,onBeforeDelete:q,connectionMode:K,connectionLineType:Y=Ht.Bezier,connectionLineStyle:ne,connectionLineComponent:G,connectionLineContainerStyle:te,deleteKeyCode:ie="Backspace",selectionKeyCode:oe="Shift",selectionOnDrag:V=!1,selectionMode:Z=In.Full,panActivationKeyCode:ae="Space",multiSelectionKeyCode:se=wo()?"Meta":"Control",zoomActivationKeyCode:Q=wo()?"Meta":"Control",snapToGrid:re,snapGrid:le,onlyRenderVisibleElements:pe=!1,selectNodesOnDrag:we,nodesDraggable:Te,autoPanOnNodeFocus:nt,nodesConnectable:Ue,nodesFocusable:We,nodeOrigin:xe=_f,edgesFocusable:mn,edgesReconnectable:Nt,elementsSelectable:_t=!0,defaultViewport:Ye=Tb,minZoom:ot=.5,maxZoom:Je=2,translateExtent:ut=fo,preventScrolling:Zt=!0,nodeExtent:xo,defaultMarkerColor:kr="#b1b1b7",zoomOnScroll:Sr=!0,zoomOnPinch:Se=!0,panOnScroll:Rn=!1,panOnScrollSpeed:Nr=.5,panOnScrollMode:_r=Xt.Free,zoomOnDoubleClick:Mi=!0,panOnDrag:ko=!0,onPaneClick:Pe,onPaneMouseEnter:rt,onPaneMouseMove:Er,onPaneMouseLeave:_e,onPaneScroll:So,onPaneContextMenu:Cr,paneClickDistance:No=1,nodeClickDistance:Mr=0,children:_o,onReconnect:Eo,onReconnectStart:Co,onReconnectEnd:Mo,onEdgeContextMenu:Ao,onEdgeDoubleClick:Ai,onEdgeMouseEnter:To,onEdgeMouseMove:Ti,onEdgeMouseLeave:Et,reconnectRadius:gn=10,onNodesChange:Ar,onEdgesChange:Tr,noDragClassName:Ir="nodrag",noWheelClassName:Or="nowheel",noPanClassName:Ln="nopan",fitView:Ne,fitViewOptions:Io,connectOnClick:Hn,attributionPosition:Dr,proOptions:wn,defaultEdgeOptions:Ct,elevateNodesOnSelect:qe=!0,elevateEdgesOnSelect:yn=!1,disableKeyboardA11y:ze=!1,autoPanOnConnect:Ie,autoPanOnNodeDrag:Ii,autoPanOnSelection:Oi=!0,autoPanSpeed:Di,connectionRadius:zn,isValidConnection:Pi,onError:Pr,style:$i,id:Le,nodeDragThreshold:W,connectionDragThreshold:Ri,viewport:Oo,onViewportChange:$r,width:Rr,height:Lr,colorMode:Hr="light",debug:he,onScroll:zr,ariaLabelConfig:Li,zIndexMode:Br="basic",...Hi},bn){let Jt=Le||"1",Bn=Pb(Hr),zi=(0,R.useCallback)(zt=>{zt.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),zr?.(zt)},[zr]);return(0,L.jsx)("div",{"data-testid":"rf__wrapper",...Hi,onScroll:zi,style:{...$i,...nv},ref:bn,className:Ae(["react-flow",r,Bn]),id:Le,role:"application",children:(0,L.jsxs)(tv,{nodes:e,edges:t,width:Rr,height:Lr,fitView:Ne,fitViewOptions:Io,minZoom:ot,maxZoom:Je,nodeOrigin:xe,nodeExtent:xo,zIndexMode:Br,children:[(0,L.jsx)(Db,{nodes:e,edges:t,defaultNodes:n,defaultEdges:o,onConnect:g,onConnectStart:b,onConnectEnd:m,onClickConnectStart:y,onClickConnectEnd:v,nodesDraggable:Te,autoPanOnNodeFocus:nt,nodesConnectable:Ue,nodesFocusable:We,edgesFocusable:mn,edgesReconnectable:Nt,elementsSelectable:_t,elevateNodesOnSelect:qe,elevateEdgesOnSelect:yn,minZoom:ot,maxZoom:Je,nodeExtent:xo,onNodesChange:Ar,onEdgesChange:Tr,snapToGrid:re,snapGrid:le,connectionMode:K,translateExtent:ut,connectOnClick:Hn,defaultEdgeOptions:Ct,fitView:Ne,fitViewOptions:Io,onNodesDelete:j,onEdgesDelete:z,onDelete:F,onNodeDragStart:M,onNodeDrag:C,onNodeDragStop:A,onSelectionDrag:T,onSelectionDragStart:S,onSelectionDragStop:I,onMove:f,onMoveStart:p,onMoveEnd:u,noPanClassName:Ln,nodeOrigin:xe,rfId:Jt,autoPanOnConnect:Ie,autoPanOnNodeDrag:Ii,autoPanSpeed:Di,onError:Pr,connectionRadius:zn,isValidConnection:Pi,selectNodesOnDrag:we,nodeDragThreshold:W,connectionDragThreshold:Ri,onBeforeDelete:q,debug:he,ariaLabelConfig:Li,zIndexMode:Br}),(0,L.jsx)(J0,{onInit:c,onNodeClick:a,onEdgeClick:l,onNodeMouseEnter:k,onNodeMouseMove:w,onNodeMouseLeave:x,onNodeContextMenu:_,onNodeDoubleClick:N,nodeTypes:s,edgeTypes:i,connectionLineType:Y,connectionLineStyle:ne,connectionLineComponent:G,connectionLineContainerStyle:te,selectionKeyCode:oe,selectionOnDrag:V,selectionMode:Z,deleteKeyCode:ie,multiSelectionKeyCode:se,panActivationKeyCode:ae,zoomActivationKeyCode:Q,onlyRenderVisibleElements:pe,defaultViewport:Ye,translateExtent:ut,minZoom:ot,maxZoom:Je,preventScrolling:Zt,zoomOnScroll:Sr,zoomOnPinch:Se,zoomOnDoubleClick:Mi,panOnScroll:Rn,panOnScrollSpeed:Nr,panOnScrollMode:_r,panOnDrag:ko,autoPanOnSelection:Oi,onPaneClick:Pe,onPaneMouseEnter:rt,onPaneMouseMove:Er,onPaneMouseLeave:_e,onPaneScroll:So,onPaneContextMenu:Cr,paneClickDistance:No,nodeClickDistance:Mr,onSelectionContextMenu:P,onSelectionStart:O,onSelectionEnd:$,onReconnect:Eo,onReconnectStart:Co,onReconnectEnd:Mo,onEdgeContextMenu:Ao,onEdgeDoubleClick:Ai,onEdgeMouseEnter:To,onEdgeMouseMove:Ti,onEdgeMouseLeave:Et,reconnectRadius:gn,defaultMarkerColor:kr,noDragClassName:Ir,noWheelClassName:Or,noPanClassName:Ln,rfId:Jt,disableKeyboardA11y:ze,nodeExtent:xo,viewport:Oo,onViewportChange:$r,nodesDraggable:Te}),(0,L.jsx)(Ab,{onSelectionChange:B}),_o,(0,L.jsx)(Nb,{proOptions:wn,position:Dr}),(0,L.jsx)(Sb,{rfId:Jt,disableKeyboardA11y:ze})]})})}var tp=Af(ov);function np(e){let[t,n]=(0,R.useState)(e),o=(0,R.useCallback)(r=>n(s=>Cf(r,s)),[]);return[t,n,o]}function op(e){let[t,n]=(0,R.useState)(e),o=(0,R.useCallback)(r=>n(s=>Mf(r,s)),[]);return[t,n,o]}var rC=tt.error014();function rv({dimensions:e,lineWidth:t,variant:n,className:o}){return(0,L.jsx)("path",{strokeWidth:t,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:Ae(["react-flow__background-pattern",n,o])})}function sv({radius:e,className:t}){return(0,L.jsx)("circle",{cx:e,cy:e,r:e,className:Ae(["react-flow__background-pattern","dots",t])})}var hn;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(hn||(hn={}));var iv={[hn.Dots]:1,[hn.Lines]:1,[hn.Cross]:6},av=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function rp({id:e,variant:t=hn.Dots,gap:n=20,size:o,lineWidth:r=1,offset:s=0,color:i,bgColor:a,style:l,className:c,patternClassName:f}){let p=(0,R.useRef)(null),{transform:u,patternId:g}=be(av,Ce),b=o||iv[t],m=t===hn.Dots,y=t===hn.Cross,v=Array.isArray(n)?n:[n,n],k=[v[0]*u[2]||1,v[1]*u[2]||1],w=b*u[2],x=Array.isArray(s)?s:[s,s],_=y?[w,w]:k,N=[x[0]*u[2]+_[0]/2,x[1]*u[2]+_[1]/2],M=`${g}${e||""}`;return(0,L.jsxs)("svg",{className:Ae(["react-flow__background",c]),style:{...l,...vi,"--xy-background-color-props":a,"--xy-background-pattern-color-props":i},ref:p,"data-testid":"rf__background",children:[(0,L.jsx)("pattern",{id:M,x:u[0]%k[0],y:u[1]%k[1],width:k[0],height:k[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${N[0]},-${N[1]})`,children:m?(0,L.jsx)(sv,{radius:w/2,className:f}):(0,L.jsx)(rv,{dimensions:_,lineWidth:r,variant:t,className:f})}),(0,L.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${M})`})]})}rp.displayName="Background";var sp=(0,R.memo)(rp);function lv(){return(0,L.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,L.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function cv(){return(0,L.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,L.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function uv(){return(0,L.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,L.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function dv(){return(0,L.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,L.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function fv(){return(0,L.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,L.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function gi({children:e,className:t,...n}){return(0,L.jsx)("button",{type:"button",className:Ae(["react-flow__controls-button",t]),...n,children:e})}var pv=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function ip({style:e,showZoom:t=!0,showFitView:n=!0,showInteractive:o=!0,fitViewOptions:r,onZoomIn:s,onZoomOut:i,onFitView:a,onInteractiveChange:l,className:c,children:f,position:p="bottom-left",orientation:u="vertical","aria-label":g}){let b=Ee(),{isInteractive:m,minZoomReached:y,maxZoomReached:v,ariaLabelConfig:k}=be(pv,Ce),{zoomIn:w,zoomOut:x,fitView:_}=br(),N=()=>{w(),s?.()},M=()=>{x(),i?.()},C=()=>{_(r),a?.()},A=()=>{b.setState({nodesDraggable:!m,nodesConnectable:!m,elementsSelectable:!m}),l?.(!m)};return(0,L.jsxs)(bi,{className:Ae(["react-flow__controls",u==="horizontal"?"horizontal":"vertical",c]),position:p,style:e,"data-testid":"rf__controls","aria-label":g??k["controls.ariaLabel"],children:[t&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(gi,{onClick:N,className:"react-flow__controls-zoomin",title:k["controls.zoomIn.ariaLabel"],"aria-label":k["controls.zoomIn.ariaLabel"],disabled:v,children:(0,L.jsx)(lv,{})}),(0,L.jsx)(gi,{onClick:M,className:"react-flow__controls-zoomout",title:k["controls.zoomOut.ariaLabel"],"aria-label":k["controls.zoomOut.ariaLabel"],disabled:y,children:(0,L.jsx)(cv,{})})]}),n&&(0,L.jsx)(gi,{className:"react-flow__controls-fitview",onClick:C,title:k["controls.fitView.ariaLabel"],"aria-label":k["controls.fitView.ariaLabel"],children:(0,L.jsx)(uv,{})}),o&&(0,L.jsx)(gi,{className:"react-flow__controls-interactive",onClick:A,title:k["controls.interactive.ariaLabel"],"aria-label":k["controls.interactive.ariaLabel"],children:m?(0,L.jsx)(fv,{}):(0,L.jsx)(dv,{})}),f]})}ip.displayName="Controls";var ap=(0,R.memo)(ip);function hv({id:e,x:t,y:n,width:o,height:r,style:s,color:i,strokeColor:a,strokeWidth:l,className:c,borderRadius:f,shapeRendering:p,selected:u,onClick:g}){let{background:b,backgroundColor:m}=s||{},y=i||b||m;return(0,L.jsx)("rect",{className:Ae(["react-flow__minimap-node",{selected:u},c]),x:t,y:n,rx:f,ry:f,width:o,height:r,style:{fill:y,stroke:a,strokeWidth:l},shapeRendering:p,onClick:g?v=>g(v,e):void 0})}var mv=(0,R.memo)(hv),gv=e=>e.nodes.map(t=>t.id),$l=e=>e instanceof Function?e:()=>e;function wv({nodeStrokeColor:e,nodeColor:t,nodeClassName:n="",nodeBorderRadius:o=5,nodeStrokeWidth:r,nodeComponent:s=mv,onClick:i}){let a=be(gv,Ce),l=$l(t),c=$l(e),f=$l(n),p=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,L.jsx)(L.Fragment,{children:a.map(u=>(0,L.jsx)(bv,{id:u,nodeColorFunc:l,nodeStrokeColorFunc:c,nodeClassNameFunc:f,nodeBorderRadius:o,nodeStrokeWidth:r,NodeComponent:s,onClick:i,shapeRendering:p},u))})}function yv({id:e,nodeColorFunc:t,nodeStrokeColorFunc:n,nodeClassNameFunc:o,nodeBorderRadius:r,nodeStrokeWidth:s,shapeRendering:i,NodeComponent:a,onClick:l}){let{node:c,x:f,y:p,width:u,height:g}=be(b=>{let m=b.nodeLookup.get(e);if(!m)return{node:void 0,x:0,y:0,width:0,height:0};let y=m.internals.userNode,{x:v,y:k}=m.internals.positionAbsolute,{width:w,height:x}=lt(y);return{node:y,x:v,y:k,width:w,height:x}},Ce);return!c||c.hidden||!bl(c)?null:(0,L.jsx)(a,{x:f,y:p,width:u,height:g,style:c.style,selected:!!c.selected,className:o(c),color:t(c),borderRadius:r,strokeColor:n(c),strokeWidth:s,shapeRendering:i,onClick:l,id:c.id})}var bv=(0,R.memo)(yv),vv=(0,R.memo)(wv),xv=200,kv=150,Sv=e=>!e.hidden,Nv=e=>{let t={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},n=!1;for(let o of e.nodeLookup.values())if(!o.hidden){n=!0;break}return{viewBB:t,boundingRect:n?gl(po(e.nodeLookup,{filter:Sv}),t):t,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},xf=(e,t)=>e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height,_v=(e,t)=>xf(e.viewBB,t.viewBB)&&xf(e.boundingRect,t.boundingRect)&&e.rfId===t.rfId&&e.panZoom===t.panZoom&&e.translateExtent===t.translateExtent&&e.flowWidth===t.flowWidth&&e.flowHeight===t.flowHeight&&e.ariaLabelConfig===t.ariaLabelConfig,Ev="react-flow__minimap-desc";function lp({style:e,className:t,nodeStrokeColor:n,nodeColor:o,nodeClassName:r="",nodeBorderRadius:s=5,nodeStrokeWidth:i,nodeComponent:a,bgColor:l,maskColor:c,maskStrokeColor:f,maskStrokeWidth:p,position:u="bottom-right",onClick:g,onNodeClick:b,pannable:m=!1,zoomable:y=!1,ariaLabel:v,inversePan:k,zoomStep:w=1,offsetScale:x=5}){let _=Ee(),N=(0,R.useRef)(null),{boundingRect:M,panZoom:C,viewBB:A,rfId:j,translateExtent:z,flowWidth:F,flowHeight:B,ariaLabelConfig:S}=be(Nv,_v),T=e?.width??xv,I=e?.height??kv,P=M.width/T,O=M.height/I,$=Math.max(P,O),q=$*T,K=$*I,Y=x*$,ne=M.x-(q-M.width)/2-Y,G=M.y-(K-M.height)/2-Y,te=q+Y*2,ie=K+Y*2,oe=`${Ev}-${j}`,V=(0,R.useRef)(0),Z=(0,R.useRef)();V.current=$,(0,R.useEffect)(()=>{let le=_.getState().panZoom;if(N.current&&le)return Z.current=Md({domNode:N.current,panZoom:le,getTransform:()=>_.getState().transform,getViewScale:()=>V.current}),()=>{Z.current?.destroy()}},[C]),(0,R.useEffect)(()=>{Z.current?.update({translateExtent:z,width:F,height:B,inversePan:k,pannable:m,zoomStep:w,zoomable:y})},[m,y,k,w,z,F,B]);let ae=g?le=>{let[pe,we]=Z.current?.pointer(le)||[0,0];g(le,{x:pe,y:we})}:void 0,se=(0,R.useCallback)((le,pe)=>{let we=_.getState().nodeLookup.get(pe).internals.userNode;b?.(le,we)},[b]),Q=b?se:void 0,re=v??S["minimap.ariaLabel"];return(0,L.jsx)(bi,{position:u,style:{...e,"--xy-minimap-background-color-props":typeof l=="string"?l:void 0,"--xy-minimap-mask-background-color-props":typeof c=="string"?c:void 0,"--xy-minimap-mask-stroke-color-props":typeof f=="string"?f:void 0,"--xy-minimap-mask-stroke-width-props":typeof p=="number"?p*$:void 0,"--xy-minimap-node-background-color-props":typeof o=="string"?o:void 0,"--xy-minimap-node-stroke-color-props":typeof n=="string"?n:void 0,"--xy-minimap-node-stroke-width-props":typeof i=="number"?i:void 0},className:Ae(["react-flow__minimap",t]),"data-testid":"rf__minimap",children:(0,L.jsxs)("svg",{width:T,height:I,viewBox:`${ne} ${G} ${te} ${ie}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":oe,ref:N,onClick:ae,children:[re&&(0,L.jsx)("title",{id:oe,children:re}),(0,L.jsx)(vv,{onClick:Q,nodeColor:o,nodeStrokeColor:n,nodeBorderRadius:s,nodeClassName:r,nodeStrokeWidth:i,nodeComponent:a}),(0,L.jsx)("path",{className:"react-flow__minimap-mask",d:`M${ne-Y},${G-Y}h${te+Y*2}v${ie+Y*2}h${-te-Y*2}z
        M${A.x},${A.y}h${A.width}v${A.height}h${-A.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}lp.displayName="MiniMap";var sC=(0,R.memo)(lp),Cv=e=>t=>e?`${Math.max(1/t.transform[2],1)}`:void 0,Mv={[pn.Line]:"right",[pn.Handle]:"bottom-right"};function Av({nodeId:e,position:t,variant:n=pn.Handle,className:o,style:r=void 0,children:s,color:i,minWidth:a=10,minHeight:l=10,maxWidth:c=Number.MAX_VALUE,maxHeight:f=Number.MAX_VALUE,keepAspectRatio:p=!1,resizeDirection:u,autoScale:g=!0,shouldResize:b,onResizeStart:m,onResize:y,onResizeEnd:v}){let k=Pf(),w=typeof e=="string"?e:k,x=Ee(),_=(0,R.useRef)(null),N=n===pn.Handle,M=be((0,R.useCallback)(Cv(N&&g),[N,g]),Ce),C=(0,R.useRef)(null),A=t??Mv[n];(0,R.useEffect)(()=>{if(!(!_.current||!w))return C.current||(C.current=Dd({domNode:_.current,nodeId:w,getStoreItems:()=>{let{nodeLookup:z,transform:F,snapGrid:B,snapToGrid:S,nodeOrigin:T,domNode:I}=x.getState();return{nodeLookup:z,transform:F,snapGrid:B,snapToGrid:S,nodeOrigin:T,paneDomNode:I}},onChange:(z,F)=>{let{triggerNodeChanges:B,nodeLookup:S,parentLookup:T,nodeOrigin:I}=x.getState(),P=[],O={x:z.x,y:z.y},$=S.get(w);if($&&$.expandParent&&$.parentId){let q=$.origin??I,K=z.width??$.measured.width??0,Y=z.height??$.measured.height??0,ne={id:$.id,parentId:$.parentId,rect:{width:K,height:Y,...vl({x:z.x??$.position.x,y:z.y??$.position.y},{width:K,height:Y},$.parentId,S,q)}},G=di([ne],S,T,I);P.push(...G),O.x=z.x?Math.max(q[0]*K,z.x):void 0,O.y=z.y?Math.max(q[1]*Y,z.y):void 0}if(O.x!==void 0&&O.y!==void 0){let q={id:w,type:"position",position:{...O}};P.push(q)}if(z.width!==void 0&&z.height!==void 0){let K={id:w,type:"dimensions",resizing:!0,setAttributes:u?u==="horizontal"?"width":"height":!0,dimensions:{width:z.width,height:z.height}};P.push(K)}for(let q of F){let K={...q,type:"position"};P.push(K)}B(P)},onEnd:({width:z,height:F})=>{let B={id:w,type:"dimensions",resizing:!1,dimensions:{width:z,height:F}};x.getState().triggerNodeChanges([B])}})),C.current.update({controlPosition:A,boundaries:{minWidth:a,minHeight:l,maxWidth:c,maxHeight:f},keepAspectRatio:p,resizeDirection:u,onResizeStart:m,onResize:y,onResizeEnd:v,shouldResize:b}),()=>{C.current?.destroy()}},[A,a,l,c,f,p,m,y,v,b]);let j=A.split("-");return(0,L.jsx)("div",{className:Ae(["react-flow__resize-control","nodrag",...j,n,o]),ref:_,style:{...r,scale:M,...i&&{[N?"backgroundColor":"borderColor"]:i}},children:s})}var iC=(0,R.memo)(Av);var cp=`/* this gets exported as style.css and can be used for the default theming */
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
`;var up=`/* DSH Workflow Canvas \u2014 client styles. Colors come from DSH theme tokens (--dsw-alias-*). */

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
`;var dp=["start","end","answer","llm","template-transform","if-else","variable-assigner","code","http","agent","knowledge-retrieval"],fp=["equals","notEquals","contains","notContains","startsWith","endsWith","isEmpty","isNotEmpty","gt","lt","gte","lte"],pp=["system","user","assistant"],hp=["GET","POST","PUT","PATCH","DELETE","HEAD"],Ov="0.2.0";function Bl(e){if(Array.isArray(e.promptMessages)&&e.promptMessages.length>0)return e.promptMessages.map(o=>({role:o.role,text:o.text}));let t=[];typeof e.systemPrompt=="string"&&e.systemPrompt.trim()!==""&&t.push({role:"system",text:e.systemPrompt});let n=typeof e.prompt=="string"&&e.prompt.trim()!==""?e.prompt:"{{input}}";return t.push({role:"user",text:n}),t}function mp(e){if(typeof e!="string"||e.trim()==="")return[];try{let t=JSON.parse(e);if(t===null||typeof t!="object"||Array.isArray(t))return[];let n=t.properties;return n===null||typeof n!="object"||Array.isArray(n)?[]:Object.keys(n).slice(0,50)}catch{return[]}}function gp(){return{version:Ov,kind:"app",app:{mode:"workflow",name:"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:[{id:"start_1",type:"start",position:{x:70,y:190},data:{kind:"start",title:"\u5F00\u59CB",input:"\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E Dify \u4E0E DSH \u7684\u5173\u7CFB\u3002"}},{id:"llm_1",type:"llm",position:{x:390,y:170},data:{kind:"llm",title:"LLM",systemPrompt:"\u4F60\u662F\u4E00\u540D\u4E25\u8C28\u3001\u7B80\u6D01\u7684\u6280\u672F\u52A9\u624B\u3002",prompt:"\u8BF7\u56DE\u7B54\uFF1A{{input}}"}},{id:"end_1",type:"end",position:{x:720,y:190},data:{kind:"end",title:"\u7ED3\u675F"}}],edges:[{id:"edge-start-llm",source:"start_1",target:"llm_1",sourceHandle:"out",targetHandle:"in"},{id:"edge-llm-end",source:"llm_1",target:"end_1",sourceHandle:"out",targetHandle:"in"}]}}}}var d=require("react/jsx-runtime"),vr="workflowCanvas",Fl="workflow-canvas",wp="application/workflow-canvas-node",yp=JSON.stringify({type:"object",properties:{result:{type:"string",description:"Model result"}},required:["result"],additionalProperties:!1},null,2),xp=(0,H.createContext)({}),Vl={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"\u4FDD\u5B58","toolbar.run":"\u8FD0\u884C","toolbar.stop":"\u505C\u6B62","toolbar.monitor":"\u76D1\u63A7","toolbar.knowledge":"\u77E5\u8BC6\u5E93","toolbar.reload":"\u91CD\u65B0\u52A0\u8F7D","toolbar.untitled":"\u65B0\u5DE5\u4F5C\u6D41","toolbar.dirty":"\u672A\u4FDD\u5B58","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.default":"\u9ED8\u8BA4\u6A21\u677F","toolbar.apps":"\u5DE5\u4F5C\u6D41","toolbar.new":"\u65B0\u5EFA","toolbar.duplicate":"\u590D\u5236","toolbar.duplicateConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u5C06\u590D\u5236\u5DF2\u4FDD\u5B58\u7248\u672C\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F","toolbar.delete":"\u5220\u9664","toolbar.undo":"\u64A4\u9500","toolbar.redo":"\u91CD\u505A","toolbar.deleteConfirm":"\u786E\u5B9A\u5220\u9664\u5F53\u524D\u5DE5\u4F5C\u6D41\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","toolbar.switchConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u5207\u6362\u5DE5\u4F5C\u6D41\uFF1F","toolbar.import":"\u5BFC\u5165 DSL","toolbar.export":"\u5BFC\u51FA DSL","toolbar.importConfirm":"\u5BFC\u5165 Dify DSL \u4F1A\u66FF\u6362\u5F53\u524D\u753B\u5E03\u5185\u5BB9\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5C06\u4E22\u5931\u3002","toolbar.imported":"\u5DF2\u5BFC\u5165 Dify DSL\uFF08\u5C1A\u672A\u4FDD\u5B58\uFF09","toolbar.exported":"\u5DF2\u5BFC\u51FA Dify DSL","toolbar.loading":"\u52A0\u8F7D\u4E2D\u2026","palette.title":"\u8282\u70B9","palette.start":"\u5F00\u59CB","palette.llm":"LLM","palette.agent":"Agent","palette.end":"\u7ED3\u675F","palette.answer":"\u56DE\u7B54","palette.startDesc":"\u5DE5\u4F5C\u6D41\u5165\u53E3\u4E0E\u7528\u6237\u8F93\u5165","palette.llmDesc":"\u8C03\u7528 DSH \u6A21\u578B","palette.endDesc":"\u8F93\u51FA\u6700\u7EC8\u7ED3\u679C","palette.answerDesc":"\u7EC8\u7AEF\u8F93\u51FA\u56DE\u7B54\u6587\u672C\uFF08Chatflow \u98CE\u683C\uFF09","palette.hint":"\u70B9\u51FB\u6216\u62D6\u62FD\u8282\u70B9\u5230\u753B\u5E03\uFF0C\u62D6\u62FD\u5706\u70B9\u8FDE\u7EBF\u3002\u9009\u4E2D\u8282\u70B9\u540E\u5728\u53F3\u4FA7\u7F16\u8F91\u3002","palette.clickHint":"\u70B9\u51FB\u6DFB\u52A0\u6216\u62D6\u62FD\u5230\u753B\u5E03","inspector.title":"\u8282\u70B9\u5C5E\u6027","inspector.empty":"\u9009\u62E9\u753B\u5E03\u4E0A\u7684\u8282\u70B9\u4EE5\u7F16\u8F91\u5C5E\u6027\u3002\u4E5F\u53EF\u4EE5\u7528 Backspace / Delete \u5220\u9664\u9009\u4E2D\u7684\u8282\u70B9\u6216\u8FDE\u7EBF\u3002","inspector.titleField":"\u8282\u70B9\u540D\u79F0","inspector.input":"\u7528\u6237\u8F93\u5165","inspector.systemPrompt":"System Prompt\uFF08\u53EF\u9009\uFF09","inspector.prompt":"Prompt \u6A21\u677F","inspector.promptHint":"\u4F7F\u7528 {{input}} \u5F15\u7528\u4E0A\u6E38\u8F93\u51FA\u7684\u6587\u672C\u3002","inspector.promptMessages":"\u63D0\u793A\u6D88\u606F","inspector.promptMessagesHint":"\u6BCF\u6761\u6D88\u606F\u90FD\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u7CFB\u7EDF\u6D88\u606F\u901A\u5E38\u653E\u5728\u6700\u524D\u9762\u3002","inspector.messageRole":"\u6D88\u606F\u89D2\u8272","inspector.roleSystem":"\u7CFB\u7EDF","inspector.roleUser":"\u7528\u6237","inspector.roleAssistant":"\u52A9\u624B","inspector.addMessage":"+ \u6DFB\u52A0\u6D88\u606F","inspector.addSystem":"+ \u7CFB\u7EDF","inspector.addUser":"+ \u7528\u6237","inspector.addAssistant":"+ \u52A9\u624B","inspector.moveMessageUp":"\u4E0A\u79FB","inspector.moveMessageDown":"\u4E0B\u79FB","inspector.removeMessage":"\u5220\u9664","inspector.model":"\u6A21\u578B","inspector.modelDefault":"DSH \u9ED8\u8BA4\u6A21\u578B","inspector.modelNone":"\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u6A21\u578B","inspector.endHint":"\u300C\u7ED3\u675F\u300D\u8282\u70B9\u4F1A\u628A\u4E0A\u6E38\u8F93\u51FA\u4F5C\u4E3A\u6700\u7EC8\u7ED3\u679C\u3002","inspector.answer":"\u56DE\u7B54\u5185\u5BB9","inspector.answerHint":"\u652F\u6301\u53D8\u91CF\uFF08\u5982 {{input}}\u3001{{#nodes.<id>.text#}}\uFF09\uFF1B\u300C\u56DE\u7B54\u300D\u662F\u7EC8\u7AEF\u8282\u70B9\uFF0C\u6CA1\u6709\u51FA\u7EBF\uFF1B\u53EF\u540C\u65F6\u5B58\u5728\u591A\u4E2A\u56DE\u7B54\u5206\u652F\u3002","inspector.delete":"\u5220\u9664\u8282\u70B9","inspector.runTo":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","inspector.runToHint":"\u4ECE\u300C\u5F00\u59CB\u300D\u6CBF\u5F53\u524D\u6709\u6548\u8DEF\u5F84\u6267\u884C\u5230\u672C\u8282\u70B9\uFF1B\u4E0D\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E5F\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","inspector.runSingle":"\u4EC5\u8FD0\u884C\u8282\u70B9","inspector.runSingleHint":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF0C\u4E0D\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF1B\u624B\u52A8\u63D0\u4F9B\u8F93\u5165\uFF0C\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","run.title":"\u8FD0\u884C\u7ED3\u679C","run.hint":"\u70B9\u51FB\u300C\u8FD0\u884C\u300D\u6267\u884C\u5DE5\u4F5C\u6D41\u3002","run.empty":"\uFF08\u6A21\u578B\u8FD4\u56DE\u4E3A\u7A7A\uFF09","run.clear":"\u6E05\u7A7A","run.history":"\u5386\u53F2","run.historyTitle":"\u8FD0\u884C\u5386\u53F2","run.historyView":"\u5386\u53F2\u8BB0\u5F55","run.historySuccess":"\u6210\u529F","run.historyFailed":"\u5931\u8D25","run.historyEmpty":"\u6682\u65E0\u8FD0\u884C\u5386\u53F2","run.historyStream":"\u6D41\u5F0F","run.clearHistory":"\u6E05\u7A7A\u5386\u53F2","run.clearHistoryConfirm":"\u786E\u5B9A\u6E05\u7A7A\u5F53\u524D\u5DE5\u4F5C\u6D41\u7684\u5168\u90E8\u8FD0\u884C\u5386\u53F2\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","run.backToResult":"\u8FD4\u56DE\u8FD0\u884C\u7ED3\u679C","run.previewOutput":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","run.previewHint":"\u4EC5\u6267\u884C\u5230\u8BE5\u8282\u70B9\uFF08\u672A\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","run.singleOutput":"\u4EC5\u8FD0\u884C\u8282\u70B9","run.singleHint":"\u4EC5\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF08\u672A\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","single.title":"\u4EC5\u8FD0\u884C\u8282\u70B9","single.desc":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF1B\u4E0D\u4F1A\u8FD0\u884C\u4E0A\u6E38\u6216\u4E0B\u6E38\u8282\u70B9\u3002","single.input":"\u8F93\u5165\uFF08\u4F5C\u4E3A\u8BE5\u8282\u70B9\u7684 input\uFF09","single.note":"\u4E0A\u6E38\u8282\u70B9\u8F93\u51FA\u4E0E\u53D8\u91CF\u4E0A\u4E0B\u6587\u4E3A\u7A7A\uFF1B\u5F15\u7528\u4E0A\u6E38\u8282\u70B9\u6216\u53D8\u91CF\u7684\u6A21\u677F\u53EF\u80FD\u62A5\u9519\u3002","single.run":"\u8FD0\u884C","single.cancel":"\u53D6\u6D88","run.stop":"\u505C\u6B62\u8FD0\u884C","run.cancelled":"\u8FD0\u884C\u5DF2\u53D6\u6D88","monitor.title":"\u8FD0\u884C\u76D1\u63A7","monitor.subtitle":"\u57FA\u4E8E\u4FDD\u7559\u7684\u8FD0\u884C\u5386\u53F2","monitor.retention":"\u6BCF\u5DE5\u4F5C\u6D41\u4FDD\u7559\u6700\u8FD1 20 \u6B21\u8FD0\u884C","monitor.refresh":"\u5237\u65B0","monitor.close":"\u5173\u95ED","monitor.loading":"\u6B63\u5728\u52A0\u8F7D\u76D1\u63A7\u6570\u636E\u2026","monitor.error":"\u76D1\u63A7\u6570\u636E\u52A0\u8F7D\u5931\u8D25","monitor.empty":"\u6682\u65E0\u8FD0\u884C\u6570\u636E","monitor.totalRuns":"\u603B\u8FD0\u884C\u6B21\u6570","monitor.successRate":"\u6210\u529F\u7387","monitor.avgDuration":"\u5E73\u5747\u8017\u65F6","monitor.totalTokens":"Token \u603B\u91CF","monitor.success":"\u6210\u529F","monitor.failed":"\u5931\u8D25","monitor.cancelled":"\u5DF2\u53D6\u6D88","monitor.appsWithRuns":"\u6709\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41","monitor.totalDuration":"\u603B\u8017\u65F6","monitor.inputTokens":"\u8F93\u5165","monitor.outputTokens":"\u8F93\u51FA","monitor.byWorkflow":"\u6309\u5DE5\u4F5C\u6D41","monitor.recentRuns":"\u6700\u8FD1\u8FD0\u884C","monitor.appColumn":"\u5DE5\u4F5C\u6D41","monitor.runs":"\u8FD0\u884C","monitor.rate":"\u6210\u529F\u7387","monitor.avg":"\u5E73\u5747\u8017\u65F6","monitor.tokens":"Token","monitor.lastRun":"\u6700\u8FD1\u8FD0\u884C","kb.title":"\u77E5\u8BC6\u5E93","kb.subtitle":"\u672C\u5730\u6587\u6863 \xB7 \u5206\u5757 \xB7 BM25 \u8BCD\u6CD5\u68C0\u7D22\uFF08v1\uFF09","kb.refresh":"\u5237\u65B0","kb.close":"\u5173\u95ED","kb.name":"\u540D\u79F0","kb.description":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","kb.create":"\u65B0\u5EFA\u77E5\u8BC6\u5E93","kb.empty":"\u8FD8\u6CA1\u6709\u77E5\u8BC6\u5E93\uFF0C\u5148\u521B\u5EFA\u4E00\u4E2A\u3002","kb.selectHint":"\u9009\u62E9\u5DE6\u4FA7\u7684\u77E5\u8BC6\u5E93\u67E5\u770B\u6587\u6863\u4E0E\u68C0\u7D22\u6D4B\u8BD5\u3002","kb.documents":"\u6587\u6863","kb.addDoc":"\u6DFB\u52A0\u6587\u6863","kb.docTitle":"\u6587\u6863\u6807\u9898\uFF08\u53EF\u9009\uFF09","kb.docText":"\u6587\u6863\u5185\u5BB9\uFF08\u7EAF\u6587\u672C\uFF09","kb.docTitlePlaceholder":"\u4F8B\u5982\uFF1A\u4EA7\u54C1\u8BF4\u660E","kb.docTextPlaceholder":"\u7C98\u8D34\u8981\u5165\u5E93\u7684\u7EAF\u6587\u672C\u5185\u5BB9\u2026","kb.docAdd":"\u6DFB\u52A0\u6587\u6863","kb.docDelete":"\u5220\u9664","kb.docDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u6587\u6863\uFF1F","kb.kbDelete":"\u5220\u9664\u77E5\u8BC6\u5E93","kb.kbDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u77E5\u8BC6\u5E93\u53CA\u5176\u5168\u90E8\u6587\u6863\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","kb.chunks":"\u5757","kb.noDocs":"\u6682\u65E0\u6587\u6863","kb.testTitle":"\u68C0\u7D22\u6D4B\u8BD5","kb.query":"\u67E5\u8BE2","kb.queryPlaceholder":"\u8F93\u5165\u8981\u68C0\u7D22\u7684\u95EE\u9898\u6216\u5173\u952E\u8BCD\u2026","kb.topK":"Top K","kb.search":"\u68C0\u7D22","kb.searching":"\u68C0\u7D22\u4E2D\u2026","kb.noHits":"\u6CA1\u6709\u547D\u4E2D\u7ED3\u679C","kb.score":"\u5F97\u5206","kb.totalChunks":"\u603B\u5757\u6570","kb.loading":"\u52A0\u8F7D\u4E2D\u2026","kb.nameRequired":"\u8BF7\u8F93\u5165\u77E5\u8BC6\u5E93\u540D\u79F0","kb.textRequired":"\u8BF7\u8F93\u5165\u6587\u6863\u5185\u5BB9","kb.queryRequired":"\u8BF7\u8F93\u5165\u67E5\u8BE2\u5185\u5BB9","kb.pickFile":"\u8BFB\u53D6\u6587\u672C\u6587\u4EF6","kb.pickFileHint":"\u652F\u6301 .txt / .md / .json / .csv / .log\uFF08\u2264300,000 \u5B57\u7B26\uFF09","kb.fileEmpty":"\u6587\u4EF6\u5185\u5BB9\u4E3A\u7A7A","kb.fileTooLarge":"\u6587\u4EF6\u8D85\u8FC7 300,000 \u5B57\u7B26\u4E0A\u9650","kb.fileReadFailed":"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25","run.step":"\u8282\u70B9","run.output":"\u6700\u7EC8\u8F93\u51FA","run.live":"\u5B9E\u65F6\u8F93\u51FA","run.liveWaiting":"\u7B49\u5F85\u6A21\u578B\u8F93\u51FA\u2026","run.reasoning":"\u63A8\u7406\u8FC7\u7A0B","run.nodeRunning":"\u6267\u884C\u4E2D\u2026","run.nodeDone":"\u5B8C\u6210","run.defaultInput":"\u8BF7\u8F93\u5165\u8981\u5904\u7406\u7684\u5185\u5BB9","run.confirmReload":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u91CD\u65B0\u52A0\u8F7D\uFF1F","status.loading":"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u2026","status.saved":"\u5DF2\u4FDD\u5B58","status.running":"\u6B63\u5728\u8FD0\u884C\u2026","status.runningTo":"\u6B63\u5728\u8FD0\u884C\u5230\u8282\u70B9","status.runningSingle":"\u6B63\u5728\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.done":"\u8FD0\u884C\u5B8C\u6210","status.ranTo":"\u5DF2\u8FD0\u884C\u5230\u8282\u70B9","status.ranSingle":"\u5DF2\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.dirty":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","palette.section.basic":"\u57FA\u7840","palette.section.model":"\u6A21\u578B","palette.section.logic":"\u903B\u8F91\u4E0E\u6570\u636E","palette.template":"\u6A21\u677F","palette.templateDesc":"\u62FC\u88C5\u6587\u672C\u4E0E\u53D8\u91CF","palette.ifElse":"\u6761\u4EF6\u5206\u652F","palette.ifElseDesc":"\u6309\u6761\u4EF6\u8D70 true / false \u5206\u652F","palette.assigner":"\u53D8\u91CF\u8D4B\u503C","palette.assignerDesc":"\u5199\u5165\u5DE5\u4F5C\u6D41\u53D8\u91CF\u4F9B\u4E0B\u6E38\u5F15\u7528","inspector.nodeId":"\u8282\u70B9 ID","inspector.template":"\u6A21\u677F","inspector.templateHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.text#}}\u3001{{#vars.<name>#}}\u3002","inspector.varHint":"\u53D8\u91CF\u5199\u6CD5\uFF1A{{input}} \u4E3A\u4E0A\u6E38\u8F93\u51FA\uFF1B{{#nodes.<id>.text#}} \u5F15\u7528\u8282\u70B9\u8F93\u51FA\uFF1B{{#vars.<name>#}} \u5F15\u7528\u53D8\u91CF\u3002","inspector.ifElseHint":"\u6761\u4EF6\u6210\u7ACB\u8D70 true \u51FA\u53E3\uFF0C\u5426\u5219\u8D70 false \u51FA\u53E3\u3002","inspector.logic":"\u6761\u4EF6\u7EC4\u5408","inspector.logicAnd":"\u5168\u90E8\u6EE1\u8DB3\uFF08AND\uFF09","inspector.logicOr":"\u4EFB\u4E00\u6EE1\u8DB3\uFF08OR\uFF09","inspector.condition":"\u6761\u4EF6","inspector.conditionLeft":"\u5DE6\u503C","inspector.conditionOperator":"\u6BD4\u8F83","inspector.conditionRight":"\u53F3\u503C","inspector.addCondition":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.remove":"\u5220\u9664","inspector.assignments":"\u53D8\u91CF\u8D4B\u503C","inspector.assignmentName":"\u53D8\u91CF\u540D","inspector.assignmentValue":"\u503C","inspector.addAssignment":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.assignerHint":"\u6309\u987A\u5E8F\u8D4B\u503C\uFF0C\u4E0B\u6E38\u53EF\u7528 {{#vars.<name>#}} \u8BFB\u53D6\u3002","operator.equals":"\u7B49\u4E8E","operator.notEquals":"\u4E0D\u7B49\u4E8E","operator.contains":"\u5305\u542B","operator.notContains":"\u4E0D\u5305\u542B","operator.startsWith":"\u5F00\u5934\u662F","operator.endsWith":"\u7ED3\u5C3E\u662F","operator.isEmpty":"\u4E3A\u7A7A","operator.isNotEmpty":"\u4E0D\u4E3A\u7A7A","operator.gt":"\u5927\u4E8E\uFF08\u6570\u5B57\uFF09","operator.lt":"\u5C0F\u4E8E\uFF08\u6570\u5B57\uFF09","operator.gte":"\u5927\u4E8E\u7B49\u4E8E","operator.lte":"\u5C0F\u4E8E\u7B49\u4E8E","run.variables":"\u53D8\u91CF","run.branchTrue":"true \u5206\u652F","run.branchFalse":"false \u5206\u652F","palette.section.code":"\u4EE3\u7801\u4E0E\u7F51\u7EDC","palette.code":"\u4EE3\u7801","palette.codeDesc":"\u8FD0\u884C Python / JavaScript \u7247\u6BB5","palette.http":"HTTP","palette.httpDesc":"\u53D1\u8D77\u53D7\u63A7 HTTP \u8BF7\u6C42","palette.agentDesc":"\u8FD0\u884C\u771F\u5B9E DSH Agent\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09","palette.section.knowledge":"\u77E5\u8BC6\u5E93","palette.knowledge":"\u77E5\u8BC6\u68C0\u7D22","palette.knowledgeDesc":"\u4ECE\u672C\u5730\u77E5\u8BC6\u5E93\u68C0\u7D22\u76F8\u5173\u6587\u6863\u5757","inspector.language":"\u8BED\u8A00","inspector.code":"\u4EE3\u7801","inspector.codeHint":"\u5B9A\u4E49 main(inputs) \u5E76\u8FD4\u56DE JSON \u53EF\u5E8F\u5217\u5316\u5BF9\u8C61\uFF1Binputs \u542B input\uFF08\u4E0A\u6E38\u6587\u672C\uFF09\u3001vars\uFF08\u5DE5\u4F5C\u6D41\u53D8\u91CF\uFF09\u3001nodes\uFF08\u5DF2\u6267\u884C\u8282\u70B9\u8F93\u51FA\uFF09\u3002","inspector.method":"\u65B9\u6CD5","inspector.url":"URL","inspector.headers":"Request Headers","inspector.headerName":"Header \u540D","inspector.headerValue":"\u503C","inspector.addHeader":"+ \u6DFB\u52A0 Header","inspector.body":"\u8BF7\u6C42\u4F53","inspector.timeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.httpHint":"URL / Header / Body \u652F\u6301\u53D8\u91CF\uFF1B\u4E0D\u8DDF\u968F\u91CD\u5B9A\u5411\uFF1B\u7981\u6B62\u8BBF\u95EE\u672C\u673A\u4E0E\u5185\u7F51\u5730\u5740\u3002","inspector.modelDefaultOption":"DSH \u9ED8\u8BA4\u6A21\u578B\uFF08\u8DDF\u968F\u8BBE\u7F6E\uFF09","inspector.modelOverrideHint":"\u7559\u7A7A\u5219\u4F7F\u7528 DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u9009\u62E9\u8282\u70B9\u7EA7\u6A21\u578B\u8986\u76D6\uFF0C\u5E76\u8BBE\u7F6E\u6E29\u5EA6\u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","inspector.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","inspector.maxTokens":"\u6700\u5927\u8F93\u51FA Token\uFF08\u53EF\u9009\uFF09","inspector.separateReasoning":"\u542F\u7528 <think> \u63A8\u7406\u6807\u7B7E\u5206\u79BB","inspector.separateReasoningHint":"\u5F00\u542F\u540E\uFF0C<think>\u2026</think> \u5185\u5BB9\u4ECE text \u79FB\u5165 reasoning_content\uFF1BDSH \u539F\u751F reasoning \u59CB\u7EC8\u5355\u72EC\u8F93\u51FA\u3002","inspector.llmParamsHint":"DSH LLM \u670D\u52A1\u5F53\u524D\u652F\u6301 temperature\u3001max_tokens\u3001reasoning_effort\uFF1Btop_p\u3001\u9891\u7387\u60E9\u7F5A\u3001\u5B58\u5728\u60E9\u7F5A\u3001stop \u76EE\u524D\u4E0D\u53EF\u7528\u3002","inspector.structuredOutput":"\u542F\u7528\u7ED3\u6784\u5316\u8F93\u51FA","inspector.structuredOutputHint":"DSH \u5F53\u524D\u6CA1\u6709\u539F\u751F response_format\uFF1A\u542F\u7528\u540E\u4F1A\u628A JSON Schema \u52A0\u5165\u63D0\u793A\u8BCD\uFF0C\u5E76\u5BF9\u6A21\u578B\u8F93\u51FA\u505A JSON \u89E3\u6790\u4E0E Schema \u6821\u9A8C\uFF1B\u4E0D\u7B26\u5408\u65F6\u8282\u70B9\u5931\u8D25\u3002","inspector.schemaFields":"\u5B57\u6BB5","inspector.schemaJson":"JSON Schema","inspector.schemaAddField":"+ \u6DFB\u52A0\u5B57\u6BB5","inspector.schemaRemoveField":"\u5220\u9664","inspector.schemaFieldName":"\u5B57\u6BB5\u540D","inspector.schemaFieldType":"\u7C7B\u578B","inspector.schemaFieldDescription":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","inspector.schemaFieldRequired":"\u5FC5\u586B","inspector.schemaFieldEnumValues":"\u679A\u4E3E\u503C\uFF08\u9017\u53F7\u5206\u9694\uFF09","inspector.schemaEmpty":"\u5C1A\u672A\u914D\u7F6E Schema","inspector.schemaInvalidPrefix":"Schema \u4E0D\u5408\u6CD5\uFF1A","inspector.schemaMustObject":"Schema \u5FC5\u987B\u662F\u4E00\u4E2A JSON \u5BF9\u8C61","inspector.schemaFieldsUnsupported":"\u5F53\u524D Schema \u65E0\u6CD5\u7528\u5B57\u6BB5\u7F16\u8F91\u5668\u5C55\u793A\uFF08\u6839\u9700\u4E3A object \u4E14 properties \u4E3A\u5BF9\u8C61\uFF09\uFF0C\u8BF7\u5728 JSON Schema \u4E2D\u7F16\u8F91\u3002","inspector.structuredOutputResultHint":"\u8FD0\u884C\u6210\u529F\u540E\uFF0C\u6821\u9A8C\u540E\u7684 JSON \u4F5C\u4E3A text \u4E0E structured_output \u5B57\u6BB5\u8F93\u51FA\uFF1B\u9876\u5C42\u5B57\u6BB5\u53EF\u7528 {{#nodes.<id>.structured_output.<field>#}} \u5F15\u7528\u3002","inspector.vars":"\u53EF\u7528\u53D8\u91CF","inspector.varInput":"\u4E0A\u6E38\u8F93\u51FA","inspector.varPrefix":"\u53D8\u91CF","inspector.copied":"\u5DF2\u590D\u5236\uFF1A","inspector.copyFailed":"\u590D\u5236\u5931\u8D25\uFF08\u526A\u8D34\u677F\u4E0D\u53EF\u7528\uFF09","inspector.copyVar":"\u70B9\u51FB\u590D\u5236\u5F15\u7528","inspector.agentTask":"\u4EFB\u52A1 / Prompt","inspector.agentTaskHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u4F1A\u4F5C\u4E3A\u7528\u6237\u6D88\u606F\u53D1\u9001\u7ED9 DSH Agent\u3002","inspector.agentPreset":"Agent Preset\uFF08\u53EF\u9009\uFF09","inspector.agentPresetHint":"\u7559\u7A7A\u4F7F\u7528\u90E8\u7F72\u9ED8\u8BA4\uFF08standard\uFF09\uFF1B\u4F8B\u5982 standard / minimal / ptc / cordis\uFF08\u4EE5\u672C\u673A preset \u4E3A\u51C6\uFF09\u3002","inspector.agentCwd":"\u5DE5\u4F5C\u76EE\u5F55\uFF08\u53EF\u9009\uFF09","inspector.agentCwdHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u5DE5\u4F5C\u76EE\u5F55\uFF1BAgent \u7684\u5DE5\u5177\u5C06\u5728\u6B64\u76EE\u5F55\u6267\u884C\u3002","inspector.agentTimeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.agentMaxSteps":"\u6700\u5927\u6B65\u6570\uFF08\u53EF\u9009\uFF0C\u8F6F\u4E0A\u9650\uFF09","inspector.agentModelNote":"Agent \u8282\u70B9\u652F\u6301\u8282\u70B9\u7EA7\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6\u8986\u76D6\uFF1B\u672A\u8BBE\u7F6E\u65F6\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\u3002","inspector.agentHint":"\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\u7B49\u5F85\uFF0C\u5728\u8D85\u65F6\u524D\u5230\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u3002","inspector.knowledgeBase":"\u77E5\u8BC6\u5E93","inspector.knowledgeNone":"\u672A\u9009\u62E9\u77E5\u8BC6\u5E93","inspector.knowledgeBaseHint":"\u9009\u62E9\u672C\u5730\u77E5\u8BC6\u5E93\uFF1B\u9700\u5148\u5728\u300C\u77E5\u8BC6\u5E93\u300D\u9762\u677F\u521B\u5EFA\u5E76\u6DFB\u52A0\u6587\u6863\u3002","inspector.knowledgeManage":"\u7BA1\u7406\u77E5\u8BC6\u5E93","inspector.knowledgeQuery":"\u67E5\u8BE2\u6A21\u677F","inspector.knowledgeQueryHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.knowledgeTopK":"Top K\uFF081\u201310\uFF09","inspector.knowledgeThreshold":"\u5F97\u5206\u9608\u503C\uFF08\u53EF\u9009\uFF09","inspector.knowledgeHint":"\u6309 [n] \u6807\u9898 (chunk, score) \u4E0E\u6B63\u6587\u683C\u5F0F\u5316\u68C0\u7D22\u7ED3\u679C\u4F5C\u4E3A\u8F93\u51FA\u6587\u672C\uFF1B\u65E0\u547D\u4E2D\u65F6\u8F93\u51FA\u4E3A\u7A7A\u3002\u4E5F\u53EF\u5728\u4E0B\u6E38\u5F15\u7528 sources / count \u5B57\u6BB5\u3002"},Dv={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"Save","toolbar.run":"Run","toolbar.stop":"Stop","toolbar.monitor":"Monitor","toolbar.knowledge":"Knowledge","toolbar.reload":"Reload","toolbar.untitled":"New workflow","toolbar.dirty":"Unsaved","toolbar.saved":"Saved","toolbar.default":"Default template","toolbar.apps":"Workflows","toolbar.new":"New","toolbar.duplicate":"Duplicate","toolbar.duplicateConfirm":"There are unsaved changes; the saved version will be duplicated. Continue?","toolbar.delete":"Delete","toolbar.undo":"Undo","toolbar.redo":"Redo","toolbar.deleteConfirm":"Delete the current workflow? This cannot be undone.","toolbar.switchConfirm":"There are unsaved changes. Switch workflows anyway?","toolbar.import":"Import DSL","toolbar.export":"Export DSL","toolbar.importConfirm":"Importing a Dify DSL replaces the current canvas. Unsaved changes will be lost. Continue?","toolbar.imported":"Dify DSL imported (not saved yet)","toolbar.exported":"Dify DSL exported","toolbar.loading":"Loading\u2026","palette.title":"Nodes","palette.start":"Start","palette.llm":"LLM","palette.agent":"Agent","palette.end":"End","palette.answer":"Answer","palette.startDesc":"Workflow entry and user input","palette.llmDesc":"Call a DSH model","palette.endDesc":"Emit the final result","palette.answerDesc":"Terminal answer output (Chatflow style)","palette.hint":"Click or drag a node onto the canvas, then connect handles. Select a node to edit it on the right.","palette.clickHint":"Click to add or drag onto the canvas","inspector.title":"Node properties","inspector.empty":"Select a node to edit its properties. Backspace / Delete removes the selected node or edge.","inspector.titleField":"Node name","inspector.input":"User input","inspector.systemPrompt":"System prompt (optional)","inspector.prompt":"Prompt template","inspector.promptHint":"Use {{input}} for the upstream text.","inspector.promptMessages":"Prompt messages","inspector.promptMessagesHint":"Each message supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; system messages usually come first.","inspector.messageRole":"Message role","inspector.roleSystem":"System","inspector.roleUser":"User","inspector.roleAssistant":"Assistant","inspector.addMessage":"+ Add message","inspector.addSystem":"+ System","inspector.addUser":"+ User","inspector.addAssistant":"+ Assistant","inspector.moveMessageUp":"Move up","inspector.moveMessageDown":"Move down","inspector.removeMessage":"Remove","inspector.model":"Model","inspector.modelDefault":"DSH default model","inspector.modelNone":"No model available","inspector.endHint":"The End node emits the upstream output as the final result.","inspector.answer":"Answer","inspector.answerHint":"Supports variables (for example {{input}}, {{#nodes.<id>.text#}}); Answer is a terminal node with no outgoing edge. Multiple answer branches are allowed.","inspector.delete":"Delete node","inspector.runTo":"Run to this node","inspector.runToHint":"Execute from Start along the active path up to this node; later nodes are skipped and no run-history entry is written.","inspector.runSingle":"Run node only","inspector.runSingleHint":"Execute only this node (no upstream/downstream); provide input manually and no run-history entry is written.","run.title":"Run result","run.hint":"Click Run to execute the workflow.","run.empty":"(empty model response)","run.clear":"Clear","run.history":"History","run.historyTitle":"Run history","run.historyView":"History","run.historySuccess":"success","run.historyFailed":"failed","run.historyEmpty":"No runs recorded yet","run.historyStream":"stream","run.clearHistory":"Clear history","run.clearHistoryConfirm":"Clear all run history for this workflow? This cannot be undone.","run.backToResult":"Back to result","run.previewOutput":"Stopped at node","run.previewHint":"Executed only up to this node (later nodes skipped; no run-history entry)","run.singleOutput":"Node only","run.singleHint":"Executed only this node (no upstream/downstream; no run-history entry)","single.title":"Run node only","single.desc":"Only the selected node runs; upstream and downstream nodes are skipped.","single.input":"Input (passed as this node's input)","single.note":"Upstream outputs and variables are empty; templates referencing them may fail.","single.run":"Run","single.cancel":"Cancel","run.stop":"Stop run","run.cancelled":"Run cancelled","monitor.title":"Run monitoring","monitor.subtitle":"Based on retained run history","monitor.retention":"Most recent 20 runs per workflow","monitor.refresh":"Refresh","monitor.close":"Close","monitor.loading":"Loading monitoring data\u2026","monitor.error":"Failed to load monitoring data","monitor.empty":"No run data yet","monitor.totalRuns":"Total runs","monitor.successRate":"Success rate","monitor.avgDuration":"Avg duration","monitor.totalTokens":"Total tokens","monitor.success":"success","monitor.failed":"failed","monitor.cancelled":"cancelled","monitor.appsWithRuns":"workflows with runs","monitor.totalDuration":"total time","monitor.inputTokens":"in","monitor.outputTokens":"out","monitor.byWorkflow":"By workflow","monitor.recentRuns":"Recent runs","monitor.appColumn":"Workflow","monitor.runs":"Runs","monitor.rate":"Success","monitor.avg":"Avg","monitor.tokens":"Tokens","monitor.lastRun":"Last run","kb.title":"Knowledge base","kb.subtitle":"Local documents \xB7 chunking \xB7 BM25 lexical retrieval (v1)","kb.refresh":"Refresh","kb.close":"Close","kb.name":"Name","kb.description":"Description (optional)","kb.create":"Create knowledge base","kb.empty":"No knowledge bases yet. Create one first.","kb.selectHint":"Select a knowledge base on the left to manage documents and test retrieval.","kb.documents":"Documents","kb.addDoc":"Add document","kb.docTitle":"Document title (optional)","kb.docText":"Document text (plain text)","kb.docTitlePlaceholder":"e.g. Product notes","kb.docTextPlaceholder":"Paste plain text to ingest\u2026","kb.docAdd":"Add document","kb.docDelete":"Delete","kb.docDeleteConfirm":"Delete this document?","kb.kbDelete":"Delete knowledge base","kb.kbDeleteConfirm":"Delete this knowledge base and all its documents? This cannot be undone.","kb.chunks":"chunks","kb.noDocs":"No documents yet","kb.testTitle":"Retrieval test","kb.query":"Query","kb.queryPlaceholder":"Enter a question or keywords\u2026","kb.topK":"Top K","kb.search":"Search","kb.searching":"Searching\u2026","kb.noHits":"No hits","kb.score":"score","kb.totalChunks":"total chunks","kb.loading":"Loading\u2026","kb.nameRequired":"Enter a knowledge base name.","kb.textRequired":"Enter document text.","kb.queryRequired":"Enter a query.","kb.pickFile":"Read text file","kb.pickFileHint":"Supports .txt / .md / .json / .csv / .log (up to 300,000 chars)","kb.fileEmpty":"The file is empty.","kb.fileTooLarge":"The file exceeds the 300,000 character limit.","kb.fileReadFailed":"Failed to read the file.","run.step":"Node","run.output":"Final output","run.live":"Streaming","run.liveWaiting":"Waiting for model output\u2026","run.reasoning":"Reasoning","run.nodeRunning":"running\u2026","run.nodeDone":"done","run.defaultInput":"Enter the text to process","run.confirmReload":"There are unsaved changes. Reload anyway?","status.loading":"Loading workflow\u2026","status.saved":"Saved","status.running":"Running\u2026","status.runningTo":"Running to","status.runningSingle":"Running node only","status.done":"Run finished","status.ranTo":"Stopped at","status.ranSingle":"Ran node only","status.dirty":"Unsaved changes","palette.section.basic":"Basic","palette.section.model":"Model","palette.section.logic":"Logic & data","palette.template":"Template","palette.templateDesc":"Compose text and variables","palette.ifElse":"If / else","palette.ifElseDesc":"Route to true / false branches","palette.assigner":"Variable assigner","palette.assignerDesc":"Write workflow variables for downstream nodes","inspector.nodeId":"Node ID","inspector.template":"Template","inspector.templateHint":"Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}}.","inspector.varHint":"Variables: {{input}} is the upstream text; {{#nodes.<id>.text#}} reads a node output; {{#vars.<name>#}} reads a variable.","inspector.ifElseHint":"When the condition passes, the true outlet is used; otherwise the false outlet.","inspector.logic":"Combine conditions","inspector.logicAnd":"All must match (AND)","inspector.logicOr":"Any may match (OR)","inspector.condition":"Condition","inspector.conditionLeft":"Left value","inspector.conditionOperator":"Operator","inspector.conditionRight":"Right value","inspector.addCondition":"+ Add condition","inspector.remove":"Remove","inspector.assignments":"Variable assignments","inspector.assignmentName":"Variable name","inspector.assignmentValue":"Value","inspector.addAssignment":"+ Add variable","inspector.assignerHint":"Assignments run in order; downstream nodes read them with {{#vars.<name>#}}.","operator.equals":"equals","operator.notEquals":"does not equal","operator.contains":"contains","operator.notContains":"does not contain","operator.startsWith":"starts with","operator.endsWith":"ends with","operator.isEmpty":"is empty","operator.isNotEmpty":"is not empty","operator.gt":"greater than (number)","operator.lt":"less than (number)","operator.gte":"greater than or equal","operator.lte":"less than or equal","run.variables":"Variables","run.branchTrue":"true branch","run.branchFalse":"false branch","palette.section.code":"Code & network","palette.code":"Code","palette.codeDesc":"Run a Python / JavaScript snippet","palette.http":"HTTP","palette.httpDesc":"Make a guarded HTTP request","palette.agentDesc":"Run a real DSH agent with a tool loop","palette.section.knowledge":"Knowledge","palette.knowledge":"Knowledge retrieval","palette.knowledgeDesc":"Retrieve relevant chunks from a local knowledge base","inspector.language":"Language","inspector.code":"Code","inspector.codeHint":"Define main(inputs) returning a JSON-serializable value; inputs contains input, vars and nodes.","inspector.method":"Method","inspector.url":"URL","inspector.headers":"Request headers","inspector.headerName":"Header name","inspector.headerValue":"Value","inspector.addHeader":"+ Add header","inspector.body":"Request body","inspector.timeout":"Timeout (ms)","inspector.httpHint":"Variables work in URL, headers and body; redirects are not followed; private and loopback addresses are blocked.","inspector.modelDefaultOption":"DSH default model (follow settings)","inspector.modelOverrideHint":"Leave empty to use the current DSH default. You can override provider/model per node and set temperature and reasoning effort.","inspector.temperature":"Temperature (optional, 0\u20132)","inspector.reasoningEffort":"Reasoning effort (optional)","inspector.maxTokens":"Max output tokens (optional)","inspector.separateReasoning":"Separate <think> reasoning tags","inspector.separateReasoningHint":"When enabled, <think>\u2026</think> content moves from text into reasoning_content; native DSH reasoning is always streamed separately.","inspector.llmParamsHint":"The DSH LLM service currently accepts temperature, max_tokens and reasoning_effort; top_p, frequency penalty, presence penalty and stop are not available yet.","inspector.structuredOutput":"Enable structured output","inspector.structuredOutputHint":"DSH has no native response_format: when enabled, the JSON Schema is added to the prompt and the model output is parsed and validated. A non-conforming answer fails the node.","inspector.schemaFields":"Fields","inspector.schemaJson":"JSON Schema","inspector.schemaAddField":"+ Add field","inspector.schemaRemoveField":"Remove","inspector.schemaFieldName":"Field name","inspector.schemaFieldType":"Type","inspector.schemaFieldDescription":"Description (optional)","inspector.schemaFieldRequired":"Required","inspector.schemaFieldEnumValues":"Enum values (comma-separated)","inspector.schemaEmpty":"Schema is empty","inspector.schemaInvalidPrefix":"Invalid schema: ","inspector.schemaMustObject":"Schema must be a JSON object","inspector.schemaFieldsUnsupported":"This schema cannot be shown in the field editor (root must be object with object properties); edit it in JSON Schema.","inspector.structuredOutputResultHint":"On success the validated JSON is output as text and structured_output; top-level fields are available as {{#nodes.<id>.structured_output.<field>#}}.","inspector.vars":"Available variables","inspector.varInput":"upstream output","inspector.varPrefix":"variable","inspector.copied":"Copied: ","inspector.copyFailed":"Copy failed (clipboard unavailable)","inspector.copyVar":"Click to copy reference","inspector.agentTask":"Task / prompt","inspector.agentTaskHint":"Supports variables; sent as the user message to the DSH agent.","inspector.agentPreset":"Agent preset (optional)","inspector.agentPresetHint":"Empty uses the deployment default (standard); for example standard / minimal / ptc / cordis, as installed here.","inspector.agentCwd":"Working directory (optional)","inspector.agentCwdHint":"Empty uses the DSH default working directory; the agent runs tools there.","inspector.agentTimeout":"Timeout (ms)","inspector.agentMaxSteps":"Max steps (optional, soft cap)","inspector.agentModelNote":"Agent nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.","inspector.agentHint":"Creates a real DSH agent session with a tool loop. Tool calls that need approval stay paused until approved in that session or the timeout expires.","inspector.knowledgeBase":"Knowledge base","inspector.knowledgeNone":"No knowledge base selected","inspector.knowledgeBaseHint":"Select a local knowledge base; create one and add documents in the Knowledge panel first.","inspector.knowledgeManage":"Manage knowledge bases","inspector.knowledgeQuery":"Query template","inspector.knowledgeQueryHint":"Supports variables; defaults to {{input}}.","inspector.knowledgeTopK":"Top K (1\u201310)","inspector.knowledgeThreshold":"Score threshold (optional)","inspector.knowledgeHint":'Formats retrieved chunks as "[n] title (chunk, score)" plus text for the output; empty when nothing matches. Downstream nodes can also reference the sources and count fields.'},Re=class extends Error{constructor(n,o){super(n);ji(this,"code");this.name="StudioApiError",this.code=o}};function kp(e){let t=`/workflow-canvas/${e}`;if(typeof document>"u")return t;try{let n=new URL(document.baseURI);return n.protocol!=="http:"&&n.protocol!=="https:"?t:(n.pathname.endsWith("/")||(n.pathname+="/"),n.search="",n.hash="",new URL(`workflow-canvas/${e}`,n).pathname)}catch{return t}}async function De(e,t={},n=12e4){let o=new AbortController,r=setTimeout(()=>o.abort(),n);try{let s;try{s=await fetch(kp(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:t}),signal:o.signal,credentials:"same-origin"})}catch(l){throw o.signal.aborted?new Re("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Re(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${l instanceof Error?l.message:String(l)}`,"CONNECTION")}let i;try{i=await s.json()}catch{throw new Re(`HTTP ${s.status}`,"PARSE")}let a=i!==null&&typeof i=="object"?i:{};if(!s.ok||a.ok===!1){let l=a.error!==null&&typeof a.error=="object"?a.error:{},c=typeof l.message=="string"?l.message:`HTTP ${s.status}`,f=typeof l.code=="string"?l.code:void 0;throw new Re(c,f)}if(!("value"in a))throw new Re("\u54CD\u5E94\u7F3A\u5C11 value","PARSE");return a.value}finally{clearTimeout(r)}}async function Pv(e,t,n,o=6e5,r){let s=new AbortController,i=setTimeout(()=>s.abort(),o),a=()=>s.abort();r&&(r.aborted?s.abort():r.addEventListener("abort",a,{once:!0}));try{let l;try{l=await fetch(kp(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:t}),signal:s.signal,credentials:"same-origin"})}catch(b){throw r?.aborted?new Re("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):s.signal.aborted?new Re("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Re(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${b instanceof Error?b.message:String(b)}`,"CONNECTION")}if(!l.ok){let b=`HTTP ${l.status}`,m;try{let y=await l.json();typeof y.error?.message=="string"&&(b=y.error.message),typeof y.error?.code=="string"&&(m=y.error.code)}catch{}throw new Re(b,m)}if(!(l.headers.get("content-type")??"").includes("ndjson")){let b="\u8FD0\u884C\u63A5\u53E3\u672A\u8FD4\u56DE\u4E8B\u4EF6\u6D41",m;try{let y=await l.json();typeof y.error?.message=="string"&&(b=y.error.message),typeof y.error?.code=="string"&&(m=y.error.code)}catch{}throw new Re(b,m??"PARSE")}if(!l.body)throw new Re("\u54CD\u5E94\u6CA1\u6709\u53EF\u8BFB\u6D41","PARSE");let f=l.body.getReader(),p=new TextDecoder,u="",g=b=>{let m=b.trim();if(m==="")return;let y;try{y=JSON.parse(m)}catch{throw new Re("\u4E8B\u4EF6\u6D41\u5305\u542B\u975E\u6CD5 JSON","PARSE")}if(y!==null&&typeof y=="object"&&y.type==="run-error"){let v=y.error;throw new Re(typeof v?.message=="string"?v.message:"\u8FD0\u884C\u5931\u8D25",typeof v?.code=="string"?v.code:"RUN_ERROR")}n(y)};for(;;){let{value:b,done:m}=await f.read();if(m)break;u+=p.decode(b,{stream:!0});let y=u.indexOf(`
`);for(;y>=0;){let v=u.slice(0,y);u=u.slice(y+1),g(v),y=u.indexOf(`
`)}}u+=p.decode(),u.trim()!==""&&g(u)}catch(l){throw r?.aborted?new Re("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):s.signal.aborted?new Re("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):l}finally{clearTimeout(i),r?.removeEventListener("abort",a)}}function ki(e){try{let t=new Date(e);return Number.isNaN(t.getTime())?e:t.toDateString()===new Date().toDateString()?t.toLocaleTimeString():t.toLocaleString()}catch{return e}}function Si(e){return!Number.isFinite(e)||e<0?"\u2014":e<1e3?`${Math.round(e)} ms`:`${(e/1e3).toFixed(e<1e4?2:1)} s`}function bp(e){return e===null||!Number.isFinite(e)?"\u2014":`${(e*100).toFixed(1)}%`}function Ni(e){return new Intl.NumberFormat().format(Number.isFinite(e)?e:0)}function vp(e){let n=(e.status==="success"?e.result?.output||e.input||"":e.error?.message??"").replace(/\s+/g," ").trim();return n.length>140?`${n.slice(0,140)}\u2026`:n}var $v={start:"var(--dsw-alias-state-success-primary, #3aa675)",end:"var(--dsw-alias-state-idle-primary, #8b93a7)",answer:"var(--dsw-alias-state-success-primary, #3aa675)",llm:"var(--dsw-alias-button-info-fill, #4d7cff)","template-transform":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","if-else":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-assigner":"var(--dsw-alias-state-success-primary, #3aa675)",code:"var(--dsw-alias-button-info-fill, #4d7cff)",http:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)",agent:"var(--dsw-alias-button-info-fill, #4d7cff)","knowledge-retrieval":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)"},Rv={start:"START",end:"END",answer:"ANSWER",llm:"LLM","template-transform":"TPL","if-else":"IF","variable-assigner":"VAR",code:"CODE",http:"HTTP",agent:"AGENT","knowledge-retrieval":"KB"};function Lv(e,t,n){let o=`node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,r;return e==="start"?r={kind:e,title:n.start,input:n.input}:e==="llm"?r={kind:e,title:n.llm,promptMessages:[{role:"user",text:"{{input}}"}]}:e==="template-transform"?r={kind:e,title:n.template,template:"{{input}}"}:e==="if-else"?r={kind:e,title:n.ifElse,logic:"and",conditions:[{left:"{{input}}",operator:"contains",right:""}]}:e==="variable-assigner"?r={kind:e,title:n.assigner,assignments:[{name:"var1",value:"{{input}}"}]}:e==="code"?r={kind:e,title:n.code,language:"python",code:`def main(inputs):
    return {"text": inputs.get("input", "")}
`}:e==="http"?r={kind:e,title:n.http,method:"GET",url:"https://example.com",headers:[],body:"",timeoutMs:3e4}:e==="agent"?r={kind:e,title:n.agent,prompt:"{{input}}",systemPrompt:"",presetId:"",cwd:"",timeoutMs:18e4}:e==="answer"?r={kind:e,title:n.answer,answer:"{{input}}"}:e==="knowledge-retrieval"?r={kind:e,title:n.knowledge,knowledgeBaseId:"",query:"{{input}}",topK:3,scoreThreshold:0}:r={kind:e,title:n.end},{id:o,type:e,position:t,data:r}}function Hv(e){if(e.kind==="start")return e.input?.trim()||"\u2014";if(e.kind==="end")return"\u2014";if(e.kind==="answer")return e.answer?.trim()||"{{input}}";if(e.kind==="template-transform")return e.template?.trim()||"{{input}}";if(e.kind==="if-else"){let o=e.conditions??[],r=o[0],s=r?`${r.left} ${r.operator} ${r.right}`.trim():"";return`IF / ELSE \xB7 ${e.logic==="or"?"OR":"AND"}${o.length>1?` \xD7 ${o.length}`:""}${s?`
${s}`:""}`}if(e.kind==="variable-assigner"){let o=e.assignments??[];return o.length>0?o.map(r=>`${r.name} = ${r.value}`).join(`
`):"\u2014"}if(e.kind==="code"){let o=e.language==="javascript"?"JavaScript":"Python",r=(e.code??"").split(`
`).find(s=>s.trim()!=="")??"";return r?`${o} \xB7 ${r.trim()}`:o}if(e.kind==="http")return`${e.method??"GET"} ${e.url??""}`.trim();if(e.kind==="agent")return`Agent \xB7 ${e.presetId||"standard"}
${e.prompt?.trim()||"{{input}}"}`;if(e.kind==="llm"){let r=[...Bl(e)].reverse().find(i=>i.role==="user")?.text.trim()||"{{input}}",s=e.provider&&e.model?`${e.provider} / ${e.model}`:"";return s?`${s}
${r}`:r}if(e.kind==="knowledge-retrieval")return`\u77E5\u8BC6\u68C0\u7D22${e.knowledgeBaseId?"":"\uFF08\u672A\u9009\u62E9\u77E5\u8BC6\u5E93\uFF09"}
${e.query?.trim()||"{{input}}"}
Top K ${e.topK??3}`;let t=e.provider&&e.model?`${e.provider} / ${e.model}`:"",n=e.prompt?.trim()||"{{input}}";return t?`${t}
${n}`:n}var zv=["string","number","integer","boolean","object","array","enum"];function xr(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Bv(e){if(Array.isArray(e.enum))return"enum";let t=e.type;return t==="number"||t==="integer"||t==="boolean"||t==="object"||t==="array"?t:t==="enum"?"enum":"string"}function Ci(e){return e.map(t=>typeof t=="string"?t:JSON.stringify(t)).join(", ")}function Fv(e){return e.split(",").map(t=>t.trim()).filter(t=>t!=="").map(t=>{try{return JSON.parse(t)}catch{return t}})}function Vv(e){if(e.trim()==="")return{error:"empty"};let t;try{t=JSON.parse(e)}catch{return{error:"invalid"}}if(!xr(t)||t.type!=="object")return{error:"invalid"};let n=t.properties===void 0?{}:t.properties;if(!xr(n))return{error:"invalid"};let o=new Set(Array.isArray(t.required)?t.required.filter(s=>typeof s=="string"):[]),r=[];for(let[s,i]of Object.entries(n)){if(!xr(i))return{error:"invalid"};let a=Bv(i);r.push({name:s,type:a,description:typeof i.description=="string"?i.description:"",required:o.has(s),enumText:a==="enum"&&Array.isArray(i.enum)?Ci(i.enum):"",raw:i})}return{root:t,fields:r}}function Kv(e,t){let n={},o=[];for(let s of t)s.name!==""&&(n[s.name]=s.raw,s.required&&o.push(s.name));let r={...e,type:"object",properties:n,required:o};return JSON.stringify(r,null,2)}function qv(e,t){let n={...e};return t==="enum"?(delete n.type,delete n.properties,delete n.items,n.enum=Array.isArray(n.enum)&&n.enum.length>0?n.enum:["value"],n):(delete n.enum,n.type=t,t==="object"?(xr(n.properties)||(n.properties={}),delete n.items):t==="array"?(xr(n.items)||(n.items={type:"string"}),delete n.properties):(delete n.properties,delete n.items),n)}function jv({field:e,allNames:t,index:n,onRename:o,onTypeChange:r,onRequiredChange:s,onDescriptionChange:i,onEnumChange:a,onRemove:l,t:c}){let[f,p]=(0,H.useState)(e.name),[u,g]=(0,H.useState)(e.description),[b,m]=(0,H.useState)(e.enumText);(0,H.useEffect)(()=>{p(e.name)},[e.name]),(0,H.useEffect)(()=>{g(e.description)},[e.description]),(0,H.useEffect)(()=>{m(e.enumText)},[e.enumText]);let y=()=>{let x=f.trim();if(x===e.name){p(e.name);return}if(x===""||t.some(_=>_===x)){p(e.name);return}o(n,x)},v=()=>{let x=u.trim();x!==e.description&&i(n,x)},k=()=>{let x=Fv(b);if(x.length===0){m(e.enumText);return}Ci(x)!==e.enumText&&a(n,x)},w=x=>_=>{_.key==="Enter"&&(_.preventDefault(),x())};return(0,d.jsxs)("div",{className:"wfc-schema-row",children:[(0,d.jsxs)("div",{className:"wfc-schema-row-main",children:[(0,d.jsx)("input",{value:f,onChange:x=>p(x.target.value),onBlur:y,onKeyDown:w(y),placeholder:c("inspector.schemaFieldName"),"aria-label":c("inspector.schemaFieldName"),spellCheck:!1}),(0,d.jsx)("select",{value:e.type,onChange:x=>r(n,x.target.value),"aria-label":c("inspector.schemaFieldType"),children:zv.map(x=>(0,d.jsx)("option",{value:x,children:x},x))}),(0,d.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-schema-remove",onClick:()=>l(n),title:c("inspector.schemaRemoveField"),children:c("inspector.schemaRemoveField")})]}),(0,d.jsxs)("div",{className:"wfc-schema-row-sub",children:[(0,d.jsxs)("label",{className:"wfc-schema-required",children:[(0,d.jsx)("input",{type:"checkbox",checked:e.required,onChange:x=>s(n,x.target.checked)}),(0,d.jsx)("span",{children:c("inspector.schemaFieldRequired")})]}),(0,d.jsx)("input",{className:"wfc-schema-desc",value:u,onChange:x=>g(x.target.value),onBlur:v,onKeyDown:w(v),placeholder:c("inspector.schemaFieldDescription"),"aria-label":c("inspector.schemaFieldDescription"),spellCheck:!1})]}),e.type==="enum"&&(0,d.jsx)("input",{className:"wfc-schema-enum",value:b,onChange:x=>m(x.target.value),onBlur:k,onKeyDown:w(k),placeholder:c("inspector.schemaFieldEnumValues"),"aria-label":c("inspector.schemaFieldEnumValues"),spellCheck:!1})]})}function Uv({schemaText:e,onChange:t,t:n}){let o=(0,H.useMemo)(()=>Vv(e),[e]);if(o.error==="empty")return(0,d.jsx)("p",{className:"wfc-schema-unsupported",children:n("inspector.schemaEmpty")});if(o.error!==void 0||!o.root||!o.fields)return(0,d.jsx)("p",{className:"wfc-schema-unsupported",children:n("inspector.schemaFieldsUnsupported")});let r=o.root,s=o.fields,i=s.map(m=>m.name),a=m=>{t(Kv(r,m))},l=()=>{let m=s.length+1,y=`field${m}`;for(;i.includes(y);)m+=1,y=`field${m}`;a([...s,{name:y,type:"string",description:"",required:!1,enumText:"",raw:{type:"string"}}])},c=(m,y)=>{a(s.map((v,k)=>k===m?{...v,name:y}:v))},f=(m,y)=>{a(s.map((v,k)=>{if(k!==m)return v;let w=qv(v.raw,y);return{...v,type:y,raw:w,enumText:y==="enum"?Ci(Array.isArray(w.enum)?w.enum:[]):""}}))},p=(m,y)=>{a(s.map((v,k)=>k===m?{...v,required:y}:v))},u=(m,y)=>{a(s.map((v,k)=>{if(k!==m)return v;let w={...v.raw};return y===""?delete w.description:w.description=y,{...v,description:y,raw:w}}))},g=(m,y)=>{a(s.map((v,k)=>{if(k!==m)return v;let w={...v.raw,enum:y};return{...v,raw:w,enumText:Ci(y)}}))},b=m=>{a(s.filter((y,v)=>v!==m))};return(0,d.jsxs)("div",{className:"wfc-schema-editor",children:[s.map((m,y)=>(0,d.jsx)(jv,{field:m,allNames:i,index:y,onRename:c,onTypeChange:f,onRequiredChange:p,onDescriptionChange:u,onEnumChange:g,onRemove:b,t:n},m.name)),(0,d.jsx)("div",{className:"wfc-msg-add",children:(0,d.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:l,children:n("inspector.schemaAddField")})})]})}function _i(e){if(e==="true")return{stroke:"var(--dsw-alias-state-success-primary, #3aa675)"};if(e==="false")return{stroke:"var(--dsw-alias-state-error-primary, #e5604d)"}}function Ei(e,t,n){return{name:e,nodes:t.map(o=>({id:String(o.id),type:o.data.kind,position:{x:o.position?.x??0,y:o.position?.y??0},data:JSON.parse(JSON.stringify(o.data??{}))})),edges:n.map(o=>({id:String(o.id),source:String(o.source),target:String(o.target),sourceHandle:typeof o.sourceHandle=="string"?o.sourceHandle:null,targetHandle:typeof o.targetHandle=="string"?o.targetHandle:null}))}}function vo(e){return JSON.stringify(e)}function ct({id:e,data:t,selected:n}){let o=t,s=(0,H.useContext)(xp)[e],i=$v[o.kind]??"var(--dsw-alias-state-idle-primary, #8b93a7)",a=Rv[o.kind]??"NODE",l=Hv(o);return(0,d.jsxs)("div",{className:`wfc-node wfc-node-${o.kind}${n?" is-selected":""}${s?` is-${s}`:""}`,style:{"--node-accent":i},children:[o.kind!=="start"&&(0,d.jsx)(Gt,{type:"target",position:ee.Left,id:"in",className:"wfc-handle"}),(0,d.jsxs)("div",{className:"wfc-node-head",children:[(0,d.jsx)("span",{className:"wfc-node-badge",children:a}),(0,d.jsx)("span",{className:"wfc-node-title",children:o.title}),s&&(0,d.jsx)("span",{className:`wfc-node-runmark is-${s}`,"aria-hidden":"true",children:s==="done"?"\u2713":s==="error"?"!":""})]}),(0,d.jsx)("div",{className:"wfc-node-body",children:l}),o.kind==="if-else"&&(0,d.jsxs)("div",{className:"wfc-branch-labels","aria-hidden":"true",children:[(0,d.jsx)("span",{className:"wfc-branch-label is-true",children:"true"}),(0,d.jsx)("span",{className:"wfc-branch-label is-false",children:"false"})]}),o.kind==="if-else"?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(Gt,{type:"source",position:ee.Right,id:"true",className:"wfc-handle wfc-handle-true"}),(0,d.jsx)(Gt,{type:"source",position:ee.Right,id:"false",className:"wfc-handle wfc-handle-false"})]}):o.kind!=="end"&&o.kind!=="answer"?(0,d.jsx)(Gt,{type:"source",position:ee.Right,id:"out",className:"wfc-handle"}):null]})}var Sp={start:ct,llm:ct,end:ct,answer:ct,"template-transform":ct,"if-else":ct,"variable-assigner":ct,code:ct,http:ct,agent:ct,"knowledge-retrieval":ct};function Wv(e){let[t,n]=(0,H.useState)(0);return(0,H.useEffect)(()=>{if(!(!e||typeof e.subscribe!="function"))return e.subscribe(()=>n(o=>o+1))},[e]),t}function Np({locale:e}){let t=Wv(e),n=(0,H.useCallback)(h=>{try{let E=e.bind(vr)(h);if(typeof E=="string")return E}catch{}return h in Vl?Vl[h]:h},[e,t]),[o,r]=(0,H.useState)(""),[s,i]=(0,H.useState)([]),[a,l]=(0,H.useState)("default"),[c,f,p]=np([]),[u,g,b]=op([]),[m,y]=(0,H.useState)(null),[v,k]=(0,H.useState)(!1),[w,x]=(0,H.useState)(null),[_,N]=(0,H.useState)(!1),[M,C]=(0,H.useState)(null),[A,j]=(0,H.useState)(null),[z,F]=(0,H.useState)([]),[B,S]=(0,H.useState)("fields"),[T,I]=(0,H.useState)(null),[P,O]=(0,H.useState)(null),[$,q]=(0,H.useState)(null),[K,Y]=(0,H.useState)(null),[ne,G]=(0,H.useState)([]),[te,ie]=(0,H.useState)(!1),[oe,V]=(0,H.useState)(!1),[Z,ae]=(0,H.useState)(null),[se,Q]=(0,H.useState)(null),[re,le]=(0,H.useState)({}),[pe,we]=(0,H.useState)(!1),[Te,nt]=(0,H.useState)(""),[Ue,We]=(0,H.useState)(!1),[xe,mn]=(0,H.useState)(null),[Nt,_t]=(0,H.useState)(!1),[Ye,ot]=(0,H.useState)(null),[Je,ut]=(0,H.useState)(!1),[Zt,xo]=(0,H.useState)([]),[kr,Sr]=(0,H.useState)(null),[Se,Rn]=(0,H.useState)(null),[Nr,_r]=(0,H.useState)(!1),[Mi,ko]=(0,H.useState)(!1),[Pe,rt]=(0,H.useState)(null),[Er,_e]=(0,H.useState)(null),[So,Cr]=(0,H.useState)(""),[No,Mr]=(0,H.useState)(""),[_o,Eo]=(0,H.useState)(""),[Co,Mo]=(0,H.useState)(""),[Ao,Ai]=(0,H.useState)(""),[To,Ti]=(0,H.useState)(3),[Et,gn]=(0,H.useState)(null),[Ar,Tr]=(0,H.useState)([]),Ir=(0,H.useRef)(null),Or=(0,H.useRef)(null),[Ln,Ne]=(0,H.useState)(""),{fitView:Io,screenToFlowPosition:Hn}=br(),Dr=(0,H.useRef)(null),wn=(0,H.useRef)(null),Ct=(0,H.useRef)({past:[],future:[],current:null}),qe=(0,H.useRef)(null),[,yn]=(0,H.useState)(0),ze=(0,H.useCallback)(h=>{let E=h.app?.name||"\u65B0\u5DE5\u4F5C\u6D41";r(E);let D=(h.workflow?.graph?.nodes??[]).map(X=>({id:X.id,type:X.type,position:X.position,data:{...X.data}})),U=(h.workflow?.graph?.edges??[]).map(X=>({id:X.id,source:X.source,target:X.target,sourceHandle:X.sourceHandle??"out",targetHandle:X.targetHandle??"in",..._i(X.sourceHandle)?{style:_i(X.sourceHandle)}:{}}));f(D),g(U),qe.current!==null&&(window.clearTimeout(qe.current),qe.current=null),Ct.current={past:[],future:[],current:Ei(E,D,U)},yn(X=>X+1),y(null),q(null),Y(null),ie(!1),ae(null),Q(null),le({}),O(null),window.setTimeout(()=>{try{Io({padding:.25,duration:200})}catch{}},80)},[Io,g,f]);(0,H.useEffect)(()=>{let h=!0;return x("load"),Ne(n("status.loading")),De("bootstrap",{},6e4).then(E=>{if(!h)return;ze(E.workflow);let D=E.apps??[{id:E.activeId??E.appId??"default",name:E.workflow.app?.name||"\u65B0\u5DE5\u4F5C\u6D41",createdAt:null,updatedAt:E.savedAt}];i(D),l(E.activeId??E.appId??D[0]?.id??"default"),C(E.savedAt),j(E.model),F(E.models??[]),I(E.warning??null),N(!1),k(!0),Ne("")}).catch(E=>{h&&(ze(gp()),i([{id:"default",name:n("toolbar.untitled"),createdAt:null,updatedAt:null}]),l("default"),F([]),k(!0),O(E instanceof Error?E.message:String(E)),Ne(""))}).finally(()=>{h&&x(null)}),()=>{h=!1}},[]);let Ie=(0,H.useCallback)(()=>N(!0),[]),Ii=(0,H.useCallback)(h=>{p(h),h.some(E=>E?.type==="position"||E?.type==="add"||E?.type==="remove"||E?.type==="replace")&&Ie()},[Ie,p]),Oi=(0,H.useCallback)(h=>{b(h),h.some(E=>E?.type==="add"||E?.type==="remove"||E?.type==="replace")&&Ie()},[Ie,b]),Di=(0,H.useCallback)(h=>{let E=_i(h.sourceHandle);g(D=>Ll({...h,id:`edge_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,sourceHandle:h.sourceHandle??"out",targetHandle:h.targetHandle??"in",...E?{style:E}:{}},D)),Ie()},[Ie,g]),zn=(0,H.useCallback)((h,E)=>{let D=Lv(h,E,{start:n("palette.start"),llm:n("palette.llm"),end:n("palette.end"),answer:n("palette.answer"),template:n("palette.template"),ifElse:n("palette.ifElse"),assigner:n("palette.assigner"),code:n("palette.code"),http:n("palette.http"),agent:n("palette.agent"),knowledge:n("palette.knowledge"),input:n("run.defaultInput")});f(U=>[...U,D]),y(D.id),Ie()},[Ie,f,n]),Pi=(0,H.useCallback)(h=>{h.preventDefault();let E=h.dataTransfer.getData(wp);if(!dp.includes(E))return;let D=Hn({x:h.clientX,y:h.clientY});zn(E,{x:D.x-100,y:D.y-36})},[zn,Hn]),Pr=(0,H.useCallback)(h=>{let D=document.querySelector(".wfc-canvas")?.getBoundingClientRect(),U=D?Hn({x:D.left+D.width/2,y:D.top+D.height/2}):{x:240,y:200};zn(h,{x:U.x-110+Math.round((Math.random()-.5)*40),y:U.y-40+Math.round((Math.random()-.5)*30)})},[zn,Hn]),$i=(0,H.useCallback)(h=>{h.preventDefault(),h.dataTransfer.dropEffect="move"},[]),Le=(0,H.useMemo)(()=>m===null?null:c.find(h=>h.id===m)??null,[c,m]),W=Le?Le.data:null,Ri=(0,H.useCallback)(async h=>{try{await navigator.clipboard.writeText(h),Ne(`${n("inspector.copied")}${h}`)}catch{O(n("inspector.copyFailed"))}},[n]),Oo=(0,H.useMemo)(()=>{if(!W)return[];if(!["llm","template-transform","if-else","variable-assigner","http","agent","answer","knowledge-retrieval"].includes(W.kind))return[];let E=[{ref:"{{input}}",label:n("inspector.varInput")}];for(let D of c){if(D.id===m)continue;let U=D.data;if(U.kind==="end"||U.kind==="answer")continue;let X=U.title||String(D.id);if(E.push({ref:`{{#nodes.${D.id}.text#}}`,label:`${X} \xB7 text`}),U.kind==="start"&&E.push({ref:`{{#nodes.${D.id}.input#}}`,label:`${X} \xB7 input`}),U.kind==="if-else"&&E.push({ref:`{{#nodes.${D.id}.result#}}`,label:`${X} \xB7 result`}),U.kind==="http"&&E.push({ref:`{{#nodes.${D.id}.status#}}`,label:`${X} \xB7 status`}),U.kind==="llm"&&E.push({ref:`{{#nodes.${D.id}.reasoning_content#}}`,label:`${X} \xB7 reasoning_content`}),U.kind==="llm"&&U.structuredOutputEnabled===!0){E.push({ref:`{{#nodes.${D.id}.structured_output#}}`,label:`${X} \xB7 structured_output`});for(let ce of mp(U.structuredOutputSchema))E.push({ref:`{{#nodes.${D.id}.structured_output.${ce}#}}`,label:`${X} \xB7 structured_output.${ce}`})}if(U.kind==="knowledge-retrieval"&&(E.push({ref:`{{#nodes.${D.id}.count#}}`,label:`${X} \xB7 count`}),E.push({ref:`{{#nodes.${D.id}.sources#}}`,label:`${X} \xB7 sources`})),U.kind==="variable-assigner")for(let ce of U.assignments??[])E.push({ref:`{{#vars.${ce.name}#}}`,label:`${n("inspector.varPrefix")} ${ce.name}`})}return E},[c,W,m,n]),$r=K?[...K.nodes].reverse().find(h=>h.status==="running")??null:null,Rr=K?K.nodes.map(h=>K.tokens[h.nodeId]??"").join(""):"",Lr=K?K.nodes.map(h=>K.reasoning[h.nodeId]??"").join(""):"",Hr=()=>{if(!W)return null;let h=W.provider&&W.model?`${W.provider}\0${W.model}`:"",E=new Map;for(let U of z){let X=E.get(U.provider)??[];X.push(U),E.set(U.provider,X)}let D=z.some(U=>U.provider===W.provider&&U.model===W.model);return(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.model")}),(0,d.jsxs)("select",{value:h,onChange:U=>{let X=U.target.value;if(X===""){he({provider:void 0,model:void 0});return}let[ce,...ke]=X.split("\0");he({provider:ce,model:ke.join("\0")})},children:[(0,d.jsx)("option",{value:"",children:n("inspector.modelDefaultOption")}),W.provider&&W.model&&!D&&(0,d.jsxs)("option",{value:h,children:[W.provider," / ",W.model]}),Array.from(E.entries()).map(([U,X])=>(0,d.jsx)("optgroup",{label:U,children:X.map(ce=>(0,d.jsx)("option",{value:`${ce.provider}\0${ce.model}`,children:ce.name&&ce.name!==ce.model?`${ce.name} (${ce.model})`:ce.model},`${ce.provider}\0${ce.model}`))},U))]}),(0,d.jsx)("small",{children:n("inspector.modelOverrideHint")})]})},he=(0,H.useCallback)(h=>{m!==null&&(f(E=>E.map(D=>D.id===m?{...D,data:{...D.data,...h}}:D)),Ie())},[Ie,m,f]),zr=(0,H.useCallback)(h=>{he({promptMessages:h,systemPrompt:void 0,prompt:void 0})},[he]),Li=h=>n(h==="system"?"inspector.roleSystem":h==="assistant"?"inspector.roleAssistant":"inspector.roleUser"),Br=()=>{if(!W||W.kind!=="llm")return null;let h=Bl(W),E=ke=>zr(ke),D=ke=>{E([...h,{role:ke,text:""}])},U=(ke,ue)=>{E(h.map((de,Be)=>Be===ke?{...de,...ue}:de))},X=ke=>{h.length<=1||E(h.filter((ue,de)=>de!==ke))},ce=(ke,ue)=>{let de=ke+ue;if(de<0||de>=h.length)return;let Be=[...h],[Ki]=Be.splice(ke,1);Be.splice(de,0,Ki),E(Be)};return(0,d.jsxs)("div",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.promptMessages")}),(0,d.jsx)("div",{className:"wfc-msg-list",children:h.map((ke,ue)=>(0,d.jsxs)("div",{className:"wfc-msg",children:[(0,d.jsxs)("div",{className:"wfc-msg-head",children:[(0,d.jsx)("select",{className:"wfc-msg-role",value:ke.role,"aria-label":n("inspector.messageRole"),onChange:de=>U(ue,{role:de.target.value}),children:pp.map(de=>(0,d.jsx)("option",{value:de,children:Li(de)},de))}),(0,d.jsxs)("span",{className:"wfc-msg-actions",children:[(0,d.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>ce(ue,-1),disabled:ue===0,"aria-label":n("inspector.moveMessageUp"),title:n("inspector.moveMessageUp"),children:"\u2191"}),(0,d.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>ce(ue,1),disabled:ue===h.length-1,"aria-label":n("inspector.moveMessageDown"),title:n("inspector.moveMessageDown"),children:"\u2193"}),(0,d.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>X(ue),disabled:h.length<=1,title:n("inspector.removeMessage"),children:n("inspector.removeMessage")})]})]}),(0,d.jsx)("textarea",{value:ke.text,onChange:de=>U(ue,{text:de.target.value}),rows:ke.role==="system"?3:4,placeholder:ke.role==="assistant"?n("inspector.roleAssistant"):"{{input}}"})]},ue))}),(0,d.jsxs)("div",{className:"wfc-msg-add",children:[(0,d.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>D("system"),children:n("inspector.addSystem")}),(0,d.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>D("user"),children:n("inspector.addUser")}),(0,d.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>D("assistant"),children:n("inspector.addAssistant")})]}),(0,d.jsx)("small",{children:n("inspector.promptMessagesHint")})]})},Hi=()=>{if(!W||W.kind!=="llm")return null;let h=W.structuredOutputEnabled===!0,E=W.structuredOutputSchema??"",D=null;if(E.trim()==="")D=n("inspector.schemaEmpty");else try{let U=JSON.parse(E);(U===null||typeof U!="object"||Array.isArray(U))&&(D=n("inspector.schemaMustObject"))}catch(U){D=`${n("inspector.schemaInvalidPrefix")}${U instanceof Error?U.message:String(U)}`}return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,d.jsx)("input",{type:"checkbox",checked:h,onChange:U=>{let X=U.target.checked;he({structuredOutputEnabled:X?!0:void 0,...X&&E.trim()===""?{structuredOutputSchema:yp}:{}}),X&&S("fields")}}),(0,d.jsx)("span",{children:n("inspector.structuredOutput")})]}),(0,d.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.structuredOutputHint")}),h&&(0,d.jsxs)("div",{className:"wfc-field",children:[(0,d.jsxs)("div",{className:"wfc-schema-tabs",role:"tablist","aria-label":n("inspector.structuredOutput"),children:[(0,d.jsx)("button",{type:"button",role:"tab","aria-selected":B==="fields",className:`wfc-btn is-ghost ${B==="fields"?"is-active":""}`,onClick:()=>S("fields"),children:n("inspector.schemaFields")}),(0,d.jsx)("button",{type:"button",role:"tab","aria-selected":B==="json",className:`wfc-btn is-ghost ${B==="json"?"is-active":""}`,onClick:()=>S("json"),children:n("inspector.schemaJson")})]}),B==="fields"?(0,d.jsx)(Uv,{schemaText:E,onChange:U=>he({structuredOutputSchema:U}),t:n}):(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("textarea",{className:"wfc-code-input",value:E,onChange:U=>he({structuredOutputSchema:U.target.value}),rows:12,spellCheck:!1,placeholder:yp}),D!==null&&(0,d.jsx)("p",{className:"wfc-schema-error",children:D})]}),(0,d.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.structuredOutputResultHint")})]})]})},bn=(0,H.useCallback)(h=>{m!==null&&(f(E=>E.map(D=>{if(D.id!==m)return D;let U=D.data;return{...D,data:{...D.data,conditions:h([...U.conditions??[]])}}})),Ie())},[Ie,m,f]),Jt=(0,H.useCallback)(h=>{m!==null&&(f(E=>E.map(D=>{if(D.id!==m)return D;let U=D.data;return{...D,data:{...D.data,assignments:h([...U.assignments??[]])}}})),Ie())},[Ie,m,f]),Bn=(0,H.useCallback)(h=>{m!==null&&(f(E=>E.map(D=>{if(D.id!==m)return D;let U=D.data;return{...D,data:{...D.data,headers:h([...U.headers??[]])}}})),Ie())},[Ie,m,f]),zi=(0,H.useCallback)(()=>{m!==null&&(f(h=>h.filter(E=>E.id!==m)),g(h=>h.filter(E=>E.source!==m&&E.target!==m)),y(null),Ie())},[Ie,m,g,f]),zt=(0,H.useCallback)(()=>({version:"0.2.0",kind:"app",app:{mode:"workflow",name:o.trim()||"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:c.map(h=>({id:String(h.id),type:h.data.kind,position:{x:h.position?.x??0,y:h.position?.y??0},data:{...h.data}})),edges:u.map(h=>({id:String(h.id),source:String(h.source),target:String(h.target),sourceHandle:typeof h.sourceHandle=="string"?h.sourceHandle:null,targetHandle:typeof h.targetHandle=="string"?h.targetHandle:null}))}}}),[u,o,c]),me=(0,H.useCallback)(h=>h instanceof Re?h.code?`${h.message}\uFF08${h.code}\uFF09`:h.message:h instanceof Error?h.message:String(h),[]),Ep=(0,H.useCallback)(async()=>{if(w===null){x("save"),O(null);try{let h=await De("save",{workflow:zt(),id:a},6e4);C(h.savedAt),i(h.apps),l(h.id),N(!1),Ne(n("status.saved"))}catch(h){O(me(h))}finally{x(null)}}},[w,a,me,n,zt]),Cp=(0,H.useCallback)(async()=>{if(w===null&&!(_&&!window.confirm(n("run.confirmReload")))){x("load"),O(null),Ne(n("status.loading"));try{let h=await De("bootstrap",{},6e4);ze(h.workflow),h.apps&&i(h.apps),(h.activeId??h.appId)&&l(h.activeId??h.appId??"default"),C(h.savedAt),j(h.model),F(h.models??[]),I(h.warning??null),N(!1),Ne("")}catch(h){O(me(h)),Ne("")}finally{x(null)}}},[ze,w,_,me,n]),Fr=(0,H.useCallback)(async()=>{try{let E=(await De("run-history",{id:a,limit:20},3e4)).runs??[];G(E),E.length===0&&ie(!1)}catch{}},[a]);(0,H.useEffect)(()=>{if(!v)return;let h=!0;return De("run-history",{id:a,limit:20},3e4).then(E=>{if(!h)return;let D=E.runs??[];G(D),D.length===0&&ie(!1)}).catch(()=>{h&&G([])}),()=>{h=!1}},[a,v]),(0,H.useEffect)(()=>()=>{wn.current?.abort()},[]);let Fn=(0,H.useCallback)(async(h,E)=>{if(w!==null)return;let D=new AbortController;wn.current=D,x("run"),O(null),q(null),Y(null),ie(!1),ae(null),Q(h??null),le({});let U=h?.kind==="single"?"Single":"To";Ne(h?`${n(`status.running${U}`)}\u300C${h.title}\u300D`:n("status.running"));try{let X=zt(),ce=X.workflow.graph.nodes.find(ue=>ue.type==="start"),ke={result:null};if(await Pv("run-stream",{workflow:X,id:a,input:E??ce?.data.input??"",...h?h.kind==="single"?{onlyNodeId:h.nodeId}:{stopAtNodeId:h.nodeId}:{}},ue=>{ue.type==="run-start"?(Y({startedAt:ue.at,nodes:[],tokens:{},reasoning:{}}),le({})):ue.type==="node-start"?(le(de=>({...de,[ue.nodeId]:"running"})),Y(de=>{let Be=de??{startedAt:Date.now(),nodes:[],tokens:{},reasoning:{}};return{...Be,nodes:[...Be.nodes,{nodeId:ue.nodeId,nodeType:ue.nodeType,title:ue.title,index:ue.index,status:"running"}]}})):ue.type==="node-token"?Y(de=>de&&{...de,tokens:{...de.tokens,[ue.nodeId]:(de.tokens[ue.nodeId]??"")+ue.delta}}):ue.type==="node-reasoning"?Y(de=>de&&{...de,reasoning:{...de.reasoning,[ue.nodeId]:(de.reasoning[ue.nodeId]??"")+ue.delta}}):ue.type==="node-end"?(le(de=>({...de,[ue.nodeId]:"done"})),Y(de=>de&&{...de,nodes:de.nodes.map(Be=>Be.nodeId===ue.nodeId?{...Be,status:"done"}:Be)})):ue.type==="run-end"&&(ke.result=ue.result,le(de=>{let Be={...de};for(let Ki of Object.keys(Be))Be[Ki]="done";return Be}),q(ue.result))},6e5,D.signal),!ke.result)throw new Re("\u8FD0\u884C\u6D41\u610F\u5916\u7ED3\u675F\uFF08\u672A\u6536\u5230 run-end\uFF09","STREAM_INCOMPLETE");Ne(h?`${n(`status.ran${U}`)}\u300C${h.title}\u300D`:n("status.done")),Y(null)}catch(X){O(D.signal.aborted?n("run.cancelled"):me(X)),Ne(""),Y(null),le(ce=>{let ke={...ce};for(let ue of Object.keys(ke))ke[ue]==="running"&&(ke[ue]="error");return ke})}finally{wn.current===D&&(wn.current=null),x(null),h||(D.signal.aborted?window.setTimeout(()=>{Fr()},800):Fr())}},[w,a,me,Fr,n,zt]),Mp=(0,H.useCallback)(()=>{Fn()},[Fn]),Ap=(0,H.useCallback)(()=>{!Le||!W||w!==null||Fn({nodeId:Le.id,title:W.title||Le.id,kind:"to"})},[w,Fn,W,Le]),Tp=(0,H.useCallback)(()=>{if(!Le||!W||w!==null)return;let h=c.find(D=>D.data.kind==="start"),E=h?h.data:null;nt(E?.input??""),we(!0)},[w,c,W,Le]),Kl=(0,H.useCallback)(()=>we(!1),[]),Ip=(0,H.useCallback)(()=>{!Le||!W||(we(!1),Fn({nodeId:Le.id,title:W.title||Le.id,kind:"single"},Te))},[Fn,W,Le,Te]);(0,H.useEffect)(()=>{if(!pe)return;let h=E=>{E.key==="Escape"&&we(!1)};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[pe]);let ql=(0,H.useCallback)(()=>{wn.current?.abort()},[]),Bi=(0,H.useCallback)(async()=>{_t(!0),ot(null);try{let h=await De("monitor",{limit:20},3e4);mn(h)}catch(h){ot(me(h))}finally{_t(!1)}},[me]),Op=(0,H.useCallback)(()=>{We(!0),Bi()},[Bi]),jl=(0,H.useCallback)(()=>{We(!1)},[]);(0,H.useEffect)(()=>{if(!Ue)return;let h=E=>{E.key==="Escape"&&We(!1)};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[Ue]);let Vr=(0,H.useCallback)(async h=>{ko(!0),_e(null);try{let E=await De("knowledge-get",{id:h},3e4);Rn(E.base)}catch(E){_e(me(E)),Rn(null)}finally{ko(!1)}},[me]),dt=(0,H.useCallback)(async h=>{_r(!0),_e(null);try{let D=(await De("knowledge-list",{},3e4)).bases??[];xo(D),Tr(D);let U=h&&D.some(X=>X.id===h)?h:D[0]?.id??null;Sr(U),gn(null),U?await Vr(U):(Rn(null),ko(!1))}catch(E){_e(me(E))}finally{_r(!1)}},[me,Vr]);(0,H.useEffect)(()=>{if(!v||!m||W?.kind!=="knowledge-retrieval")return;let h=!0;return De("knowledge-list",{},3e4).then(E=>{h&&Tr(E.bases??[])}).catch(()=>{}),()=>{h=!1}},[v,m,W?.kind]);let Ul=(0,H.useCallback)(()=>{ut(!0),_e(null),gn(null),dt()},[dt]),Wl=(0,H.useCallback)(()=>ut(!1),[]),Dp=(0,H.useCallback)(h=>{Sr(h),gn(null),_e(null),Vr(h)},[Vr]);(0,H.useEffect)(()=>{if(!Je)return;let h=E=>{E.key==="Escape"&&ut(!1)};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[Je]);let Pp=(0,H.useCallback)(async()=>{if(Pe)return;let h=So.trim();if(h===""){_e(n("kb.nameRequired"));return}rt("create"),_e(null);try{let E=await De("knowledge-create",{name:h,description:No.trim()},3e4);Cr(""),Mr(""),await dt(E.base.id)}catch(E){_e(me(E))}finally{rt(null)}},[me,Pe,No,So,dt,n]),$p=(0,H.useCallback)(async()=>{if(!(!Se||Pe)&&window.confirm(n("kb.kbDeleteConfirm"))){rt("delete-kb"),_e(null);try{await De("knowledge-delete",{id:Se.id},3e4),Rn(null),gn(null),await dt()}catch(h){_e(me(h))}finally{rt(null)}}},[me,Pe,Se,dt,n]),Rp=(0,H.useCallback)(async()=>{if(!Se||Pe)return;let h=Co.trim();if(h===""){_e(n("kb.textRequired"));return}rt("add-doc"),_e(null);try{await De("knowledge-add-doc",{kbId:Se.id,title:_o.trim(),text:h},6e4),Eo(""),Mo(""),await dt(Se.id)}catch(E){_e(me(E))}finally{rt(null)}},[me,Pe,Se,Co,_o,dt,n]),Lp=(0,H.useCallback)(async h=>{let E=h.target.files?.[0];if(h.target.value="",!!E){_e(null);try{let D=await E.text();if(D.trim()===""){_e(n("kb.fileEmpty"));return}if(D.length>3e5){_e(n("kb.fileTooLarge"));return}Eo(U=>U.trim()!==""?U:E.name.replace(/\.[^.]+$/,"").slice(0,120)),Mo(D)}catch{_e(n("kb.fileReadFailed"))}}},[n]),Hp=(0,H.useCallback)(async h=>{if(!(!Se||Pe)&&window.confirm(n("kb.docDeleteConfirm"))){rt("delete-doc"),_e(null);try{await De("knowledge-delete-doc",{kbId:Se.id,docId:h},3e4),await dt(Se.id)}catch(E){_e(me(E))}finally{rt(null)}}},[me,Pe,Se,dt,n]),zp=(0,H.useCallback)(async()=>{if(!Se||Pe)return;let h=Ao.trim();if(h===""){_e(n("kb.queryRequired"));return}rt("query"),_e(null);try{let E=Math.min(10,Math.max(1,Math.round(Number(To)||3))),D=await De("knowledge-query",{kbId:Se.id,query:h,topK:E},6e4);gn(D.result)}catch(E){_e(me(E))}finally{rt(null)}},[me,Pe,Se,Ao,To,n]);(0,H.useEffect)(()=>{Et&&Ir.current?.scrollIntoView({block:"nearest",behavior:"smooth"})},[Et]);let Bp=(0,H.useCallback)(h=>{if(ie(!1),Y(null),Q(null),le({}),ae(h.id),Ne(`${n("run.historyView")} \xB7 ${ki(h.startedAt)}`),h.status==="success"&&h.result)q(h.result),O(null);else{q(null);let E=h.error?.message??n("run.historyFailed");O(h.error?.code?`${E}\uFF08${h.error.code}\uFF09`:E)}},[n]),Fp=(0,H.useCallback)(async()=>{if(!oe&&window.confirm(n("run.clearHistoryConfirm"))){V(!0);try{let h=await De("run-history",{id:a,limit:20,clear:!0},3e4);G(h.runs??[]),ie(!1),ae(null)}catch(h){O(me(h))}finally{V(!1)}}},[a,me,oe,n]),Vp=(0,H.useCallback)(async h=>{let E=h.target.value;if(!(E===a||w!==null)&&!(_&&!window.confirm(n("toolbar.switchConfirm")))){x("load"),O(null),Ne(n("status.loading"));try{let D=await De("bootstrap",{id:E},6e4);ze(D.workflow),i(D.apps??s),l(D.activeId??E),C(D.savedAt),j(D.model),F(D.models??[]),I(D.warning??null),N(!1),Ne("")}catch(D){O(me(D)),Ne("")}finally{x(null)}}},[s,ze,w,a,_,me,n]),Kp=(0,H.useCallback)(async()=>{if(w===null&&!(_&&!window.confirm(n("toolbar.switchConfirm")))){x("load"),O(null);try{let h=await De("create",{name:n("toolbar.untitled")},6e4);ze(h.workflow),i(h.apps),l(h.id),C(h.savedAt),I(null),N(!1),Ne("")}catch(h){O(me(h))}finally{x(null)}}},[ze,w,_,me,n]),qp=(0,H.useCallback)(async()=>{if(w===null&&!(_&&!window.confirm(n("toolbar.duplicateConfirm")))){x("load"),O(null);try{let h=await De("duplicate",{id:a},6e4);ze(h.workflow),i(h.apps),l(h.id),C(h.savedAt),I(null),N(!1),Ne("")}catch(h){O(me(h))}finally{x(null)}}},[ze,w,a,_,me,n]),jp=(0,H.useCallback)(async()=>{if(w===null&&window.confirm(n("toolbar.deleteConfirm"))){x("load"),O(null);try{let h=await De("delete",{id:a},6e4);ze(h.workflow),i(h.apps),l(h.activeId),C(h.savedAt),I(h.warning??null),N(!1),Ne("")}catch(h){O(me(h))}finally{x(null)}}},[ze,w,a,me,n]),Up=(0,H.useCallback)(async h=>{let E=h.target.files?.[0];if(h.target.value="",!(!E||w!==null)&&!(_&&!window.confirm(n("toolbar.importConfirm")))){x("load"),O(null);try{let D=await E.text(),U;try{U=xa(D)}catch(ce){throw new Error(`DSL \u6587\u4EF6\u4E0D\u662F\u5408\u6CD5 YAML/JSON\uFF1A${ce instanceof Error?ce.message:String(ce)}`)}let X=await De("import-dsl",{dsl:U},6e4);ze(X.workflow),i(ce=>ce.map(ke=>ke.id===a?{...ke,name:X.workflow.app.name}:ke)),I(X.warnings&&X.warnings.length>0?X.warnings.join("\uFF1B"):null),N(!0),Ne(n("toolbar.imported"))}catch(D){O(me(D)),Ne("")}finally{x(null)}}},[ze,w,a,_,me,n]),Wp=(0,H.useCallback)(async()=>{if(w===null){x("save"),O(null);try{let h=await De("export-dsl",{workflow:zt(),saveToFile:!0},6e4);I(h.warnings&&h.warnings.length>0?h.warnings.join("\uFF1B"):null),Ne(h.path?`${n("toolbar.exported")} \u2192 ${h.path}`:n("toolbar.exported"))}catch(h){O(me(h)),Ne("")}finally{x(null)}}},[w,me,n,zt]);(0,H.useEffect)(()=>{if(!v)return;let h=Ei(o,c,u),E=Ct.current;if(!(E.current&&vo(h)===vo(E.current)))return qe.current!==null&&window.clearTimeout(qe.current),qe.current=window.setTimeout(()=>{qe.current=null;let D=Ei(o,c,u),U=Ct.current;if(!U.current){U.current=D,yn(X=>X+1);return}vo(D)!==vo(U.current)&&(U.past=[...U.past.slice(-49),U.current],U.future=[],U.current=D,yn(X=>X+1))},350),()=>{qe.current!==null&&(window.clearTimeout(qe.current),qe.current=null)}},[o,c,u,v]);let Kr=(0,H.useCallback)(()=>{qe.current!==null&&(window.clearTimeout(qe.current),qe.current=null);let h=Ei(o,c,u),E=Ct.current;if(!E.current){E.current=h;return}vo(h)!==vo(E.current)&&(E.past=[...E.past.slice(-49),E.current],E.future=[],E.current=h)},[o,c,u]),qr=(0,H.useCallback)(h=>{r(h.name),f(h.nodes.map(E=>({id:E.id,type:E.type,position:{x:E.position.x,y:E.position.y},data:JSON.parse(JSON.stringify(E.data??{}))}))),g(h.edges.map(E=>{let D=_i(E.sourceHandle);return{...E,...D?{style:D}:{}}})),y(null),N(!0),O(null)},[g,f]),Fi=(0,H.useCallback)(()=>{if(w!==null)return;Kr();let h=Ct.current;if(h.past.length===0)return;let E=h.past[h.past.length-1];h.past=h.past.slice(0,-1),h.current&&(h.future=[h.current,...h.future].slice(0,50)),h.current=E,qr(E),yn(D=>D+1)},[qr,w,Kr]),Vi=(0,H.useCallback)(()=>{if(w!==null)return;Kr();let h=Ct.current;if(h.future.length===0)return;let E=h.future[0];h.future=h.future.slice(1),h.current&&(h.past=[...h.past.slice(-49),h.current]),h.current=E,qr(E),yn(D=>D+1)},[qr,w,Kr]);(0,H.useEffect)(()=>{let h=E=>{if(!v||w!==null)return;let D=E.target,U=D?.tagName?.toLowerCase();if(U==="input"||U==="textarea"||U==="select"||D?.isContentEditable===!0||!(E.ctrlKey||E.metaKey))return;let X=E.key.toLowerCase();X==="z"&&!E.shiftKey?(E.preventDefault(),Fi()):(X==="z"&&E.shiftKey||X==="y")&&(E.preventDefault(),Vi())};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[w,v,Vi,Fi]);let Yl=M?`${n("toolbar.saved")} ${(()=>{try{return new Date(M).toLocaleTimeString()}catch{return""}})()}`:"",Yp=[{key:"basic",title:n("palette.section.basic"),items:[{kind:"start",label:n("palette.start"),desc:n("palette.startDesc"),glyph:"\u25B6"},{kind:"end",label:n("palette.end"),desc:n("palette.endDesc"),glyph:"\u25A0"},{kind:"answer",label:n("palette.answer"),desc:n("palette.answerDesc"),glyph:"ANS"}]},{key:"model",title:n("palette.section.model"),items:[{kind:"llm",label:n("palette.llm"),desc:n("palette.llmDesc"),glyph:"AI"},{kind:"agent",label:n("palette.agent"),desc:n("palette.agentDesc"),glyph:"AG"}]},{key:"logic",title:n("palette.section.logic"),items:[{kind:"template-transform",label:n("palette.template"),desc:n("palette.templateDesc"),glyph:"{ }"},{kind:"if-else",label:n("palette.ifElse"),desc:n("palette.ifElseDesc"),glyph:"IF"},{kind:"variable-assigner",label:n("palette.assigner"),desc:n("palette.assignerDesc"),glyph:"VAR"}]},{key:"knowledge",title:n("palette.section.knowledge"),items:[{kind:"knowledge-retrieval",label:n("palette.knowledge"),desc:n("palette.knowledgeDesc"),glyph:"KB"}]},{key:"code",title:n("palette.section.code"),items:[{kind:"code",label:n("palette.code"),desc:n("palette.codeDesc"),glyph:"</>"},{kind:"http",label:n("palette.http"),desc:n("palette.httpDesc"),glyph:"HTTP"}]}];return(0,d.jsxs)("div",{className:"workflow-canvas",children:[(0,d.jsxs)("header",{className:"wfc-toolbar",children:[(0,d.jsxs)("div",{className:"wfc-brand",children:[(0,d.jsx)("span",{className:"wfc-brand-mark","aria-hidden":"true",children:"W"}),(0,d.jsx)("span",{children:n("brand")}),(0,d.jsx)("span",{className:"wfc-brand-sub",children:n("brandSub")})]}),(0,d.jsxs)("select",{className:"wfc-app-select",value:a,onChange:Vp,disabled:w!==null||s.length===0,"aria-label":n("toolbar.apps"),title:n("toolbar.apps"),children:[s.length===0&&(0,d.jsx)("option",{value:a,children:n("toolbar.loading")}),s.map(h=>(0,d.jsx)("option",{value:h.id,children:h.name},h.id))]}),(0,d.jsx)("input",{className:"wfc-name",value:o,onChange:h=>{r(h.target.value),Ie()},placeholder:n("toolbar.untitled"),"aria-label":n("toolbar.untitled"),spellCheck:!1}),(0,d.jsx)("span",{className:"wfc-toolbar-spacer"}),(0,d.jsx)("span",{className:"wfc-status",title:Yl||void 0,children:w==="load"?n("toolbar.loading"):_?n("toolbar.dirty"):Yl||n("toolbar.default")}),(0,d.jsx)("input",{ref:Dr,type:"file",accept:".yml,.yaml,.json",style:{display:"none"},onChange:Up}),(0,d.jsxs)("div",{className:"wfc-history",children:[(0,d.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:Fi,disabled:w!==null||!v||Ct.current.past.length===0,title:`${n("toolbar.undo")} (Ctrl+Z)`,"aria-label":n("toolbar.undo"),children:(0,d.jsx)("span",{"aria-hidden":"true",children:"\u21B6"})}),(0,d.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:Vi,disabled:w!==null||!v||Ct.current.future.length===0,title:`${n("toolbar.redo")} (Ctrl+Shift+Z / Ctrl+Y)`,"aria-label":n("toolbar.redo"),children:(0,d.jsx)("span",{"aria-hidden":"true",children:"\u21B7"})})]}),(0,d.jsxs)("div",{className:"wfc-toolbar-actions",children:[(0,d.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Dr.current?.click(),disabled:w!==null||!v,children:n("toolbar.import")}),(0,d.jsx)("button",{className:"wfc-btn",type:"button",onClick:Wp,disabled:w!==null||!v,children:n("toolbar.export")}),(0,d.jsx)("button",{className:"wfc-btn",type:"button",onClick:Kp,disabled:w!==null||!v,children:n("toolbar.new")}),(0,d.jsx)("button",{className:"wfc-btn",type:"button",onClick:qp,disabled:w!==null||!v,children:n("toolbar.duplicate")}),(0,d.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:jp,disabled:w!==null||!v,children:n("toolbar.delete")}),(0,d.jsx)("button",{className:"wfc-btn",type:"button",onClick:Cp,disabled:w!==null,children:n("toolbar.reload")}),(0,d.jsx)("button",{className:"wfc-btn",type:"button",onClick:Ep,disabled:w!==null||!v,children:n("toolbar.save")}),(0,d.jsx)("button",{className:"wfc-btn",type:"button",onClick:Op,disabled:w!==null||!v,children:n("toolbar.monitor")}),(0,d.jsx)("button",{className:"wfc-btn",type:"button",onClick:Ul,disabled:w!==null||!v,children:n("toolbar.knowledge")}),w==="run"?(0,d.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:ql,children:n("toolbar.stop")}):(0,d.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:Mp,disabled:w!==null||!v,children:n("toolbar.run")})]})]}),T&&(0,d.jsx)("div",{className:"wfc-banner is-warning",role:"status",children:T}),(0,d.jsxs)("div",{className:"wfc-main",children:[(0,d.jsxs)("aside",{className:"wfc-palette","aria-label":n("palette.title"),children:[(0,d.jsx)("div",{className:"wfc-section-title",children:n("palette.title")}),Yp.map(h=>(0,d.jsxs)(H.default.Fragment,{children:[(0,d.jsx)("div",{className:"wfc-section-title wfc-palette-section-title",children:h.title}),h.items.map(E=>(0,d.jsxs)("div",{className:`wfc-palette-item wfc-palette-${E.kind}`,draggable:!0,role:"button",tabIndex:0,onDragStart:D=>{D.dataTransfer.setData(wp,E.kind),D.dataTransfer.effectAllowed="move"},onClick:()=>Pr(E.kind),onKeyDown:D=>{(D.key==="Enter"||D.key===" ")&&(D.preventDefault(),Pr(E.kind))},title:`${E.desc} \xB7 ${n("palette.clickHint")}`,children:[(0,d.jsx)("span",{className:"wfc-palette-glyph","aria-hidden":"true",children:E.glyph}),(0,d.jsxs)("span",{className:"wfc-palette-text",children:[(0,d.jsx)("strong",{children:E.label}),(0,d.jsx)("small",{children:E.desc})]})]},E.kind))]},h.key)),(0,d.jsx)("p",{className:"wfc-palette-hint",children:n("palette.hint")})]}),(0,d.jsx)("div",{className:"wfc-canvas",onDragOver:$i,onDrop:Pi,"data-testid":"workflow-canvas-canvas",children:(0,d.jsx)(xp.Provider,{value:re,children:(0,d.jsxs)(tp,{nodes:c,edges:u,nodeTypes:Sp,onNodesChange:Ii,onEdgesChange:Oi,onConnect:Di,onNodeClick:(h,E)=>y(E.id),onPaneClick:()=>y(null),onNodesDelete:h=>{m&&h.some(E=>E.id===m)&&y(null)},fitView:!0,fitViewOptions:{padding:.25},minZoom:.2,maxZoom:1.8,deleteKeyCode:["Backspace","Delete"],defaultEdgeOptions:{type:"default"},colorMode:"system",children:[(0,d.jsx)(sp,{color:"var(--dsw-alias-border-l2)",gap:18,size:1}),(0,d.jsx)(ap,{showInteractive:!1})]})})}),(0,d.jsxs)("aside",{className:"wfc-inspector","aria-label":n("inspector.title"),children:[(0,d.jsx)("div",{className:"wfc-section-title",children:n("inspector.title")}),Le&&W?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)("div",{className:"wfc-inspector-head",children:[(0,d.jsx)("span",{className:`wfc-kind-pill wfc-kind-${W.kind}`,children:W.kind.toUpperCase()}),(0,d.jsxs)("span",{className:"wfc-inspector-head-actions",children:[(0,d.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:Ap,disabled:w!==null||!v,title:n("inspector.runToHint"),children:["\u25B6 ",n("inspector.runTo")]}),(0,d.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:Tp,disabled:w!==null||!v,title:n("inspector.runSingleHint"),children:["\u25B6 ",n("inspector.runSingle")]}),(0,d.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:zi,children:n("inspector.delete")})]})]}),(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.titleField")}),(0,d.jsx)("input",{value:W.title,onChange:h=>he({title:h.target.value}),maxLength:200})]}),(0,d.jsxs)("div",{className:"wfc-node-id",children:[n("inspector.nodeId"),": ",(0,d.jsx)("code",{children:Le.id})]}),W.kind==="start"&&(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.input")}),(0,d.jsx)("textarea",{value:W.input??"",onChange:h=>he({input:h.target.value}),rows:5,placeholder:n("run.defaultInput")})]}),W.kind==="llm"&&(0,d.jsxs)(d.Fragment,{children:[Br(),Hr(),(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.temperature")}),(0,d.jsx)("input",{type:"number",min:0,max:2,step:.1,value:W.temperature??"",onChange:h=>he({temperature:h.target.value===""?void 0:Number(h.target.value)}),placeholder:"\u2014"})]}),(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.reasoningEffort")}),(0,d.jsx)("input",{value:W.reasoningEffort??"",onChange:h=>he({reasoningEffort:h.target.value===""?void 0:h.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.maxTokens")}),(0,d.jsx)("input",{type:"number",min:1,step:1,value:W.maxTokens??"",onChange:h=>{let E=h.target.value;if(E===""){he({maxTokens:void 0});return}let D=Number(E);he({maxTokens:Number.isFinite(D)?D:void 0})},placeholder:"\u2014"})]}),(0,d.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,d.jsx)("input",{type:"checkbox",checked:W.separateReasoning===!0,onChange:h=>he({separateReasoning:h.target.checked?!0:void 0})}),(0,d.jsx)("span",{children:n("inspector.separateReasoning")})]}),(0,d.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.separateReasoningHint")}),(0,d.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.llmParamsHint")}),Hi(),(0,d.jsxs)("div",{className:"wfc-model-note",children:[(0,d.jsx)("span",{children:n("inspector.model")}),(0,d.jsx)("strong",{children:W.provider&&W.model?`${W.provider} / ${W.model}`:A?`${A.provider} / ${A.model}${A.reasoningEffort?` \xB7 ${A.reasoningEffort}`:""}`:n("inspector.modelNone")}),!W.provider&&A&&(0,d.jsx)("small",{children:n("inspector.modelDefault")})]}),(0,d.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),W.kind==="template-transform"&&(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.template")}),(0,d.jsx)("textarea",{value:W.template??"",onChange:h=>he({template:h.target.value}),rows:8,placeholder:"{{input}}"}),(0,d.jsx)("small",{children:n("inspector.templateHint")})]}),W.kind==="if-else"&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.ifElseHint")}),(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.logic")}),(0,d.jsxs)("select",{value:W.logic??"and",onChange:h=>he({logic:h.target.value==="or"?"or":"and"}),children:[(0,d.jsx)("option",{value:"and",children:n("inspector.logicAnd")}),(0,d.jsx)("option",{value:"or",children:n("inspector.logicOr")})]})]}),(W.conditions??[]).map((h,E)=>(0,d.jsxs)("div",{className:"wfc-condition",children:[(0,d.jsxs)("div",{className:"wfc-condition-head",children:[(0,d.jsxs)("span",{children:[n("inspector.condition")," ",E+1]}),(0,d.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>bn(D=>D.filter((U,X)=>X!==E)),children:n("inspector.remove")})]}),(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.conditionLeft")}),(0,d.jsx)("input",{value:h.left,onChange:D=>bn(U=>U.map((X,ce)=>ce===E?{...X,left:D.target.value}:X)),placeholder:"{{input}}"})]}),(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.conditionOperator")}),(0,d.jsx)("select",{value:h.operator,onChange:D=>bn(U=>U.map((X,ce)=>ce===E?{...X,operator:D.target.value}:X)),children:fp.map(D=>(0,d.jsx)("option",{value:D,children:n(`operator.${D}`)},D))})]}),h.operator!=="isEmpty"&&h.operator!=="isNotEmpty"&&(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.conditionRight")}),(0,d.jsx)("input",{value:h.right,onChange:D=>bn(U=>U.map((X,ce)=>ce===E?{...X,right:D.target.value}:X)),placeholder:"value"})]})]},E)),(0,d.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>bn(h=>[...h,{left:"{{input}}",operator:"contains",right:""}]),children:n("inspector.addCondition")}),(0,d.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),W.kind==="variable-assigner"&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.assignerHint")}),(W.assignments??[]).map((h,E)=>(0,d.jsxs)("div",{className:"wfc-condition",children:[(0,d.jsxs)("div",{className:"wfc-condition-head",children:[(0,d.jsxs)("span",{children:[n("inspector.assignments")," ",E+1]}),(0,d.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>Jt(D=>D.filter((U,X)=>X!==E)),children:n("inspector.remove")})]}),(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.assignmentName")}),(0,d.jsx)("input",{value:h.name,onChange:D=>Jt(U=>U.map((X,ce)=>ce===E?{...X,name:D.target.value}:X)),spellCheck:!1})]}),(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.assignmentValue")}),(0,d.jsx)("input",{value:h.value,onChange:D=>Jt(U=>U.map((X,ce)=>ce===E?{...X,value:D.target.value}:X)),placeholder:"{{input}}"})]})]},E)),(0,d.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Jt(h=>[...h,{name:`var${h.length+1}`,value:"{{input}}"}]),children:n("inspector.addAssignment")}),(0,d.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),W.kind==="agent"&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.agentTask")}),(0,d.jsx)("textarea",{value:W.prompt??"",onChange:h=>he({prompt:h.target.value}),rows:6,placeholder:"{{input}}"}),(0,d.jsx)("small",{children:n("inspector.agentTaskHint")})]}),(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.systemPrompt")}),(0,d.jsx)("textarea",{value:W.systemPrompt??"",onChange:h=>he({systemPrompt:h.target.value}),rows:4,placeholder:"You are a helpful coding agent."})]}),(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.agentPreset")}),(0,d.jsx)("input",{value:W.presetId??"",onChange:h=>he({presetId:h.target.value}),placeholder:"standard",spellCheck:!1}),(0,d.jsx)("small",{children:n("inspector.agentPresetHint")})]}),(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.agentCwd")}),(0,d.jsx)("input",{value:W.cwd??"",onChange:h=>he({cwd:h.target.value}),placeholder:"F:\\\\path\\\\to\\\\repo",spellCheck:!1}),(0,d.jsx)("small",{children:n("inspector.agentCwdHint")})]}),(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.agentTimeout")}),(0,d.jsx)("input",{type:"number",min:1e3,max:6e5,step:1e3,value:W.timeoutMs??18e4,onChange:h=>he({timeoutMs:Number(h.target.value)||void 0})})]}),(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.agentMaxSteps")}),(0,d.jsx)("input",{type:"number",min:1,max:1e3,step:1,value:W.maxSteps??"",onChange:h=>he({maxSteps:h.target.value===""?void 0:Number(h.target.value)}),placeholder:"\u2014"})]}),Hr(),(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.reasoningEffort")}),(0,d.jsx)("input",{value:W.reasoningEffort??"",onChange:h=>he({reasoningEffort:h.target.value===""?void 0:h.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,d.jsxs)("div",{className:"wfc-model-note",children:[(0,d.jsx)("span",{children:n("inspector.model")}),(0,d.jsx)("strong",{children:W.provider&&W.model?`${W.provider} / ${W.model}`:A?`${A.provider} / ${A.model}${A.reasoningEffort?` \xB7 ${A.reasoningEffort}`:""}`:n("inspector.modelNone")}),(0,d.jsx)("small",{children:n("inspector.agentModelNote")})]}),(0,d.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.agentHint")}),(0,d.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),W.kind==="code"&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.language")}),(0,d.jsxs)("select",{value:W.language??"python",onChange:h=>he({language:h.target.value==="javascript"?"javascript":"python"}),children:[(0,d.jsx)("option",{value:"python",children:"Python"}),(0,d.jsx)("option",{value:"javascript",children:"JavaScript"})]})]}),(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.code")}),(0,d.jsx)("textarea",{className:"wfc-code-input",value:W.code??"",onChange:h=>he({code:h.target.value}),rows:14,spellCheck:!1,placeholder:`def main(inputs):
    return {"text": inputs.get("input", "")}`})]}),(0,d.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.codeHint")})]}),W.kind==="http"&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.method")}),(0,d.jsx)("select",{value:W.method??"GET",onChange:h=>he({method:h.target.value}),children:hp.map(h=>(0,d.jsx)("option",{value:h,children:h},h))})]}),(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.url")}),(0,d.jsx)("input",{value:W.url??"",onChange:h=>he({url:h.target.value}),placeholder:"https://example.com/api",spellCheck:!1})]}),(W.headers??[]).map((h,E)=>(0,d.jsxs)("div",{className:"wfc-condition",children:[(0,d.jsxs)("div",{className:"wfc-condition-head",children:[(0,d.jsxs)("span",{children:[n("inspector.headers")," ",E+1]}),(0,d.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>Bn(D=>D.filter((U,X)=>X!==E)),children:n("inspector.remove")})]}),(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.headerName")}),(0,d.jsx)("input",{value:h.name,onChange:D=>Bn(U=>U.map((X,ce)=>ce===E?{...X,name:D.target.value}:X)),placeholder:"Authorization",spellCheck:!1})]}),(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.headerValue")}),(0,d.jsx)("input",{value:h.value,onChange:D=>Bn(U=>U.map((X,ce)=>ce===E?{...X,value:D.target.value}:X)),placeholder:"Bearer {{#vars.token#}}",spellCheck:!1})]})]},E)),(0,d.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Bn(h=>[...h,{name:"",value:""}]),children:n("inspector.addHeader")}),(W.method??"GET")!=="GET"&&(W.method??"GET")!=="HEAD"&&(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.body")}),(0,d.jsx)("textarea",{value:W.body??"",onChange:h=>he({body:h.target.value}),rows:5,placeholder:'{"key": "{{input}}"}',spellCheck:!1})]}),(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.timeout")}),(0,d.jsx)("input",{type:"number",min:1e3,max:12e4,step:1e3,value:W.timeoutMs??3e4,onChange:h=>he({timeoutMs:Number(h.target.value)||void 0})})]}),(0,d.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.httpHint")})]}),Oo.length>0&&(0,d.jsxs)("details",{className:"wfc-vars",children:[(0,d.jsxs)("summary",{children:[n("inspector.vars")," (",Oo.length,")"]}),(0,d.jsx)("div",{className:"wfc-vars-list",children:Oo.map((h,E)=>(0,d.jsxs)("button",{className:"wfc-var-item",type:"button",onClick:()=>Ri(h.ref),title:n("inspector.copyVar"),children:[(0,d.jsx)("code",{children:h.ref}),(0,d.jsx)("span",{children:h.label})]},`${h.ref}-${E}`))})]}),W.kind==="knowledge-retrieval"&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.knowledgeBase")}),(0,d.jsxs)("select",{value:W.knowledgeBaseId??"",onChange:h=>he({knowledgeBaseId:h.target.value===""?void 0:h.target.value}),children:[(0,d.jsx)("option",{value:"",children:n("inspector.knowledgeNone")}),W.knowledgeBaseId&&!Ar.some(h=>h.id===W.knowledgeBaseId)&&(0,d.jsx)("option",{value:W.knowledgeBaseId,children:W.knowledgeBaseId}),Ar.map(h=>(0,d.jsxs)("option",{value:h.id,children:[h.name," (",h.documentCount," docs \xB7 ",h.chunkCount," ",n("kb.chunks"),")"]},h.id))]}),(0,d.jsx)("small",{children:n("inspector.knowledgeBaseHint")})]}),(0,d.jsx)("button",{className:"wfc-btn",type:"button",onClick:Ul,children:n("inspector.knowledgeManage")}),(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.knowledgeQuery")}),(0,d.jsx)("textarea",{value:W.query??"",onChange:h=>he({query:h.target.value}),rows:4,placeholder:"{{input}}"}),(0,d.jsx)("small",{children:n("inspector.knowledgeQueryHint")})]}),(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.knowledgeTopK")}),(0,d.jsx)("input",{type:"number",min:1,max:10,step:1,value:W.topK??3,onChange:h=>he({topK:h.target.value===""?void 0:Number(h.target.value)})})]}),(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.knowledgeThreshold")}),(0,d.jsx)("input",{type:"number",min:0,step:.1,value:W.scoreThreshold??0,onChange:h=>he({scoreThreshold:h.target.value===""?void 0:Number(h.target.value)}),placeholder:"0"})]}),(0,d.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.knowledgeHint")})]}),W.kind==="answer"&&(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("inspector.answer")}),(0,d.jsx)("textarea",{value:W.answer??"",onChange:h=>he({answer:h.target.value}),rows:6,placeholder:"{{input}}"}),(0,d.jsx)("small",{children:n("inspector.answerHint")})]}),W.kind==="end"&&(0,d.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.endHint")})]}):(0,d.jsx)("p",{className:"wfc-inspector-empty",children:n("inspector.empty")})]})]}),(0,d.jsxs)("footer",{className:"wfc-run",children:[(0,d.jsxs)("div",{className:"wfc-run-head",children:[(0,d.jsx)("span",{children:n(te?"run.historyTitle":"run.title")}),(0,d.jsxs)("span",{className:"wfc-run-head-actions",children:[Ln&&!te&&(0,d.jsx)("span",{className:"wfc-run-status",children:Ln}),w==="run"&&!te&&(0,d.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:ql,children:n("run.stop")}),ne.length>0&&(0,d.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{te||Fr(),ie(h=>!h)},disabled:w!==null,children:te?n("run.backToResult"):`${n("run.history")} (${ne.length})`}),te&&ne.length>0&&(0,d.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Fp()},disabled:oe,children:n("run.clearHistory")}),!te&&$&&(0,d.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{q(null),Ne(""),ae(null),Q(null),le({})},children:n("run.clear")})]})]}),(0,d.jsxs)("div",{className:"wfc-run-scroll",children:[P&&!te&&(0,d.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:P}),te?ne.length>0?(0,d.jsx)("div",{className:"wfc-history-list",children:ne.map(h=>(0,d.jsxs)("button",{type:"button",className:`wfc-history-item${Z===h.id?" is-active":""}`,onClick:()=>Bp(h),title:vp(h),children:[(0,d.jsx)("span",{className:`wfc-history-status is-${h.status}`,children:h.status==="success"?n("run.historySuccess"):n("run.historyFailed")}),(0,d.jsx)("span",{className:"wfc-history-time",children:ki(h.startedAt)}),(0,d.jsxs)("span",{className:"wfc-history-ms",children:[h.ms," ms",h.source==="stream"?` \xB7 ${n("run.historyStream")}`:""]}),(0,d.jsx)("span",{className:"wfc-history-preview",children:vp(h)||n("run.empty")})]},h.id))}):(0,d.jsx)("div",{className:"wfc-run-empty",children:n("run.historyEmpty")}):$?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("div",{className:"wfc-run-output-label",children:se?`${n(se.kind==="single"?"run.singleOutput":"run.previewOutput")} \xB7 ${se.title}`:n("run.output")}),se&&(0,d.jsx)("div",{className:"wfc-preview-note",children:n(se.kind==="single"?"run.singleHint":"run.previewHint")}),(0,d.jsx)("div",{className:"wfc-run-output",children:$.output||n("run.empty")}),(0,d.jsx)("div",{className:"wfc-steps",children:$.steps.map((h,E)=>(0,d.jsxs)("details",{className:"wfc-step",children:[(0,d.jsxs)("summary",{children:[(0,d.jsx)("span",{className:`wfc-step-dot wfc-step-${h.nodeType}`}),(0,d.jsx)("span",{children:h.title}),(0,d.jsxs)("span",{className:"wfc-step-meta",children:[h.branch&&(0,d.jsx)("span",{className:`wfc-branch-chip is-${h.branch}`,children:h.branch==="true"?n("run.branchTrue"):n("run.branchFalse")}),h.provider&&h.model?`${h.provider}/${h.model} \xB7 `:"",h.ms," ms"]})]}),(0,d.jsxs)("div",{className:"wfc-step-body",children:[(0,d.jsxs)("div",{children:[(0,d.jsx)("span",{children:"input"}),(0,d.jsx)("pre",{children:h.input||"\u2014"})]}),(0,d.jsxs)("div",{children:[(0,d.jsx)("span",{children:"output"}),(0,d.jsx)("pre",{children:h.output||"\u2014"})]}),h.fields&&Object.entries(h.fields).some(([D,U])=>!(D==="reasoning_content"&&U===""))&&(0,d.jsxs)("div",{children:[(0,d.jsx)("span",{children:"fields"}),(0,d.jsx)("pre",{children:Object.entries(h.fields).filter(([D,U])=>!(D==="reasoning_content"&&U==="")).map(([D,U])=>`${D}=${U}`).join(`
`)})]})]})]},`${h.nodeId}-${E}`))}),$.variables&&Object.keys($.variables).length>0&&(0,d.jsxs)("div",{className:"wfc-usage",children:[n("run.variables"),": ",Object.entries($.variables).map(([h,E])=>`${h}=${E}`).join(" \xB7 ")]}),$.usage&&(0,d.jsxs)("div",{className:"wfc-usage",children:["tokens: ",$.usage.inputTokens??0," in / ",$.usage.outputTokens??0," out"]})]}):K?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)("div",{className:"wfc-run-output-label",children:[n("run.live"),$r&&(0,d.jsxs)("span",{className:"wfc-run-live-node",children:[" \xB7 ",$r.title]})]}),Lr&&(0,d.jsxs)("div",{className:"wfc-run-reasoning","aria-live":"polite",children:[(0,d.jsx)("div",{className:"wfc-run-reasoning-label",children:n("run.reasoning")}),(0,d.jsx)("pre",{children:Lr})]}),(0,d.jsx)("div",{className:"wfc-run-output wfc-run-live","aria-live":"polite",children:Rr?(0,d.jsxs)(d.Fragment,{children:[Rr,(0,d.jsx)("span",{className:"wfc-caret","aria-hidden":"true"})]}):(0,d.jsx)("span",{className:"wfc-run-waiting",children:n("run.liveWaiting")})}),(0,d.jsx)("div",{className:"wfc-live-nodes",children:K.nodes.map(h=>(0,d.jsxs)("div",{className:`wfc-live-node is-${h.status}`,children:[(0,d.jsx)("span",{className:`wfc-step-dot wfc-step-${h.nodeType}`}),(0,d.jsx)("span",{children:h.title}),(0,d.jsx)("span",{className:"wfc-live-state",children:h.status==="running"?n("run.nodeRunning"):n("run.nodeDone")})]},`${h.nodeId}-${h.index}`))})]}):(0,d.jsx)("div",{className:"wfc-run-empty",children:P?"":Ln||n("run.hint")})]})]}),Ue&&(0,d.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:jl,children:(0,d.jsxs)("div",{className:"wfc-monitor",role:"dialog","aria-modal":"true","aria-label":n("monitor.title"),onClick:h=>h.stopPropagation(),children:[(0,d.jsxs)("div",{className:"wfc-monitor-head",children:[(0,d.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,d.jsx)("strong",{children:n("monitor.title")}),(0,d.jsxs)("span",{children:[n("monitor.subtitle")," \xB7 ",n("monitor.retention")]})]}),(0,d.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,d.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{Bi()},disabled:Nt,children:n("monitor.refresh")}),(0,d.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:jl,children:n("monitor.close")})]})]}),(0,d.jsxs)("div",{className:"wfc-monitor-scroll",children:[Ye&&(0,d.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:`${n("monitor.error")}\uFF1A${Ye}`}),Nt&&!xe?(0,d.jsx)("div",{className:"wfc-run-empty",children:n("monitor.loading")}):xe?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)("div",{className:"wfc-monitor-cards",children:[(0,d.jsxs)("div",{className:"wfc-monitor-card",children:[(0,d.jsx)("span",{children:n("monitor.totalRuns")}),(0,d.jsx)("strong",{children:xe.totals.runs}),(0,d.jsxs)("small",{children:[n("monitor.success")," ",xe.totals.success," \xB7 ",n("monitor.failed")," ",xe.totals.error," \xB7 ",n("monitor.cancelled")," ",xe.totals.cancelled]})]}),(0,d.jsxs)("div",{className:"wfc-monitor-card",children:[(0,d.jsx)("span",{children:n("monitor.successRate")}),(0,d.jsx)("strong",{children:bp(xe.totals.successRate)}),(0,d.jsxs)("small",{children:[xe.totals.appsWithRuns," / ",xe.totals.apps," ",n("monitor.appsWithRuns")]})]}),(0,d.jsxs)("div",{className:"wfc-monitor-card",children:[(0,d.jsx)("span",{children:n("monitor.avgDuration")}),(0,d.jsx)("strong",{children:xe.totals.avgMs===null?"\u2014":Si(xe.totals.avgMs)}),(0,d.jsxs)("small",{children:[n("monitor.totalDuration")," ",Si(xe.totals.totalMs)]})]}),(0,d.jsxs)("div",{className:"wfc-monitor-card",children:[(0,d.jsx)("span",{children:n("monitor.totalTokens")}),(0,d.jsx)("strong",{children:Ni(xe.totals.totalTokens)}),(0,d.jsxs)("small",{children:[n("monitor.inputTokens")," ",Ni(xe.totals.inputTokens)," \xB7 ",n("monitor.outputTokens")," ",Ni(xe.totals.outputTokens)]})]})]}),(0,d.jsxs)("div",{className:"wfc-monitor-section-title",children:[n("monitor.byWorkflow")," (",xe.apps.length,")"]}),(0,d.jsxs)("div",{className:"wfc-monitor-apps",children:[(0,d.jsxs)("div",{className:"wfc-monitor-app-row is-head",children:[(0,d.jsx)("span",{children:n("monitor.appColumn")}),(0,d.jsx)("span",{children:n("monitor.runs")}),(0,d.jsx)("span",{children:n("monitor.rate")}),(0,d.jsx)("span",{children:n("monitor.avg")}),(0,d.jsx)("span",{children:n("monitor.tokens")}),(0,d.jsx)("span",{children:n("monitor.lastRun")})]}),xe.apps.map(h=>(0,d.jsxs)("div",{className:"wfc-monitor-app-row",title:h.appId,children:[(0,d.jsx)("span",{className:"wfc-monitor-app-name",children:h.appName}),(0,d.jsx)("span",{children:h.runs}),(0,d.jsx)("span",{children:bp(h.successRate)}),(0,d.jsx)("span",{children:h.avgMs===null?"\u2014":Si(h.avgMs)}),(0,d.jsx)("span",{children:Ni(h.totalTokens)}),(0,d.jsx)("span",{children:h.lastRunAt?ki(h.lastRunAt):"\u2014"})]},h.appId))]}),(0,d.jsxs)("div",{className:"wfc-monitor-section-title",children:[n("monitor.recentRuns")," (",xe.recent.length,")"]}),xe.recent.length===0?(0,d.jsx)("div",{className:"wfc-run-empty",children:n("monitor.empty")}):(0,d.jsx)("div",{className:"wfc-monitor-recent",children:xe.recent.map(h=>(0,d.jsxs)("div",{className:"wfc-monitor-recent-row",children:[(0,d.jsx)("span",{className:`wfc-history-status is-${h.status}`,children:h.status==="success"?n("monitor.success"):h.cancelled?n("monitor.cancelled"):n("monitor.failed")}),(0,d.jsx)("span",{className:"wfc-monitor-recent-app",children:h.appName}),(0,d.jsxs)("span",{className:"wfc-monitor-recent-time",children:[ki(h.startedAt)," \xB7 ",Si(h.ms)]}),(0,d.jsx)("span",{className:"wfc-monitor-recent-preview",title:h.preview||void 0,children:h.preview||n("monitor.empty")})]},`${h.appId}-${h.id}`))})]}):(0,d.jsx)("div",{className:"wfc-run-empty",children:n("monitor.empty")})]})]})}),Je&&(0,d.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:Wl,children:(0,d.jsxs)("div",{className:"wfc-kb",role:"dialog","aria-modal":"true","aria-label":n("kb.title"),onClick:h=>h.stopPropagation(),children:[(0,d.jsxs)("div",{className:"wfc-monitor-head",children:[(0,d.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,d.jsx)("strong",{children:n("kb.title")}),(0,d.jsx)("span",{children:n("kb.subtitle")})]}),(0,d.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,d.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{dt(kr??void 0)},disabled:Nr||Pe!==null,children:n("kb.refresh")}),(0,d.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Wl,children:n("kb.close")})]})]}),(0,d.jsxs)("div",{className:"wfc-kb-body",children:[Er&&(0,d.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:Er}),(0,d.jsxs)("div",{className:"wfc-kb-layout",children:[(0,d.jsxs)("aside",{className:"wfc-kb-side",children:[(0,d.jsxs)("div",{className:"wfc-kb-section-title",children:[n("kb.title")," (",Zt.length,")"]}),(0,d.jsxs)("div",{className:"wfc-kb-create",children:[(0,d.jsx)("input",{value:So,onChange:h=>Cr(h.target.value),placeholder:n("kb.name"),"aria-label":n("kb.name")}),(0,d.jsx)("input",{value:No,onChange:h=>Mr(h.target.value),placeholder:n("kb.description"),"aria-label":n("kb.description")}),(0,d.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{Pp()},disabled:Pe!==null,children:n("kb.create")})]}),(0,d.jsx)("div",{className:"wfc-kb-list",children:Nr&&Zt.length===0?(0,d.jsx)("div",{className:"wfc-run-empty",children:n("kb.loading")}):Zt.length===0?(0,d.jsx)("div",{className:"wfc-run-empty",children:n("kb.empty")}):Zt.map(h=>(0,d.jsxs)("button",{type:"button",className:`wfc-kb-item${h.id===kr?" is-active":""}`,onClick:()=>Dp(h.id),title:h.description||h.name,children:[(0,d.jsx)("span",{className:"wfc-kb-item-name",children:h.name}),(0,d.jsxs)("span",{className:"wfc-kb-item-meta",children:[h.documentCount," docs \xB7 ",h.chunkCount," ",n("kb.chunks")]})]},h.id))})]}),(0,d.jsx)("section",{className:"wfc-kb-main",children:Mi&&!Se?(0,d.jsx)("div",{className:"wfc-run-empty",children:n("kb.loading")}):Se?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)("div",{className:"wfc-kb-detail-head",children:[(0,d.jsxs)("div",{className:"wfc-kb-detail-titles",children:[(0,d.jsx)("strong",{children:Se.name}),Se.description&&(0,d.jsx)("span",{children:Se.description}),(0,d.jsxs)("small",{children:[Se.documentCount," docs \xB7 ",Se.chunkCount," ",n("kb.chunks")]})]}),(0,d.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:()=>{$p()},disabled:Pe!==null,children:n("kb.kbDelete")})]}),(0,d.jsxs)("div",{className:"wfc-kb-section-title",children:[n("kb.documents")," (",Se.documents.length,")"]}),(0,d.jsx)("div",{className:"wfc-kb-docs",children:Se.documents.length===0?(0,d.jsx)("div",{className:"wfc-run-empty",children:n("kb.noDocs")}):Se.documents.map(h=>(0,d.jsxs)("div",{className:"wfc-kb-doc",children:[(0,d.jsxs)("div",{className:"wfc-kb-doc-info",children:[(0,d.jsx)("strong",{children:h.title}),(0,d.jsxs)("small",{children:[h.chars," chars \xB7 ",h.chunks," ",n("kb.chunks")]})]}),(0,d.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Hp(h.id)},disabled:Pe!==null,children:n("kb.docDelete")})]},h.id))}),(0,d.jsx)("div",{className:"wfc-kb-section-title",children:n("kb.addDoc")}),(0,d.jsxs)("div",{className:"wfc-kb-form",children:[(0,d.jsxs)("div",{className:"wfc-kb-form-tools",children:[(0,d.jsx)("input",{ref:Or,type:"file",accept:".txt,.md,.markdown,.json,.csv,.log",style:{display:"none"},onChange:h=>{Lp(h)}}),(0,d.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Or.current?.click(),disabled:Pe!==null,children:n("kb.pickFile")}),(0,d.jsx)("span",{children:n("kb.pickFileHint")})]}),(0,d.jsx)("input",{value:_o,onChange:h=>Eo(h.target.value),placeholder:n("kb.docTitlePlaceholder"),"aria-label":n("kb.docTitle")}),(0,d.jsx)("textarea",{value:Co,onChange:h=>Mo(h.target.value),placeholder:n("kb.docTextPlaceholder"),"aria-label":n("kb.docText"),rows:5}),(0,d.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{Rp()},disabled:Pe!==null,children:n("kb.docAdd")})]}),(0,d.jsx)("div",{className:"wfc-kb-section-title",children:n("kb.testTitle")}),(0,d.jsxs)("div",{className:"wfc-kb-query",children:[(0,d.jsx)("input",{value:Ao,onChange:h=>Ai(h.target.value),placeholder:n("kb.queryPlaceholder"),"aria-label":n("kb.query")}),(0,d.jsxs)("label",{className:"wfc-kb-topk",children:[(0,d.jsx)("span",{children:n("kb.topK")}),(0,d.jsx)("input",{type:"number",min:1,max:10,value:To,onChange:h=>Ti(Number(h.target.value)||3),"aria-label":n("kb.topK")})]}),(0,d.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{zp()},disabled:Pe!==null,children:n(Pe==="query"?"kb.searching":"kb.search")})]}),Et&&(0,d.jsxs)("div",{className:"wfc-kb-results",ref:Ir,children:[(0,d.jsxs)("div",{className:"wfc-kb-result-meta",children:[Et.totalChunks," ",n("kb.totalChunks")," \xB7 Top ",Et.topK," \xB7 ",Et.tookMs," ms"]}),Et.hits.length===0?(0,d.jsx)("div",{className:"wfc-run-empty",children:n("kb.noHits")}):Et.hits.map((h,E)=>(0,d.jsxs)("div",{className:"wfc-kb-hit",children:[(0,d.jsxs)("div",{className:"wfc-kb-hit-head",children:[(0,d.jsxs)("span",{className:"wfc-kb-hit-rank",children:["#",E+1]}),(0,d.jsx)("strong",{children:h.title}),(0,d.jsxs)("span",{className:"wfc-kb-hit-meta",children:["chunk ",h.chunkIndex+1," \xB7 ",n("kb.score")," ",h.score.toFixed(3)]})]}),(0,d.jsx)("div",{className:"wfc-kb-hit-text",children:h.text})]},`${h.documentId}-${h.chunkIndex}-${E}`))]})]}):(0,d.jsx)("div",{className:"wfc-run-empty",children:n("kb.selectHint")})})]})]})]})}),pe&&Le&&W&&(0,d.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:Kl,children:(0,d.jsxs)("div",{className:"wfc-single",role:"dialog","aria-modal":"true","aria-label":n("single.title"),onClick:h=>h.stopPropagation(),children:[(0,d.jsxs)("div",{className:"wfc-monitor-head",children:[(0,d.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,d.jsxs)("strong",{children:[n("single.title")," \xB7 ",W.title]}),(0,d.jsx)("span",{children:n("single.desc")})]}),(0,d.jsx)("span",{className:"wfc-monitor-head-actions",children:(0,d.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Kl,children:n("single.cancel")})})]}),(0,d.jsxs)("div",{className:"wfc-single-body",children:[(0,d.jsxs)("label",{className:"wfc-field",children:[(0,d.jsx)("span",{children:n("single.input")}),(0,d.jsx)("textarea",{value:Te,onChange:h=>nt(h.target.value),rows:5,placeholder:"{{input}}"})]}),(0,d.jsx)("p",{className:"wfc-inspector-hint",children:n("single.note")}),(0,d.jsx)("div",{className:"wfc-single-actions",children:(0,d.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:Ip,disabled:w!==null,children:n("single.run")})})]})]})})]})}function _p(){return(0,d.jsxs)("svg",{viewBox:"0 0 20 20",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"1.4","aria-hidden":"true",children:[(0,d.jsx)("rect",{x:"2.2",y:"7.2",width:"5.6",height:"5.6",rx:"1.6"}),(0,d.jsx)("rect",{x:"12.2",y:"2.6",width:"5.6",height:"5.6",rx:"1.6"}),(0,d.jsx)("rect",{x:"12.2",y:"11.8",width:"5.6",height:"5.6",rx:"1.6"}),(0,d.jsx)("path",{d:"M7.8 10h1.6c1.1 0 1.6-.5 1.6-1.6V5.4h1.2M9.4 10h1.6c1.1 0 1.6.5 1.6 1.6v2.9h-0.4",strokeLinecap:"round",strokeLinejoin:"round"})]})}var Yv=["slots","locale"];function Xv(e){let t=e.locale;e.effect(()=>t.register(vr,{zh:Vl,en:Dv}),"workflow-canvas: locale dictionaries"),e.effect(()=>{let r=document.createElement("style");return r.dataset.plugin="dsh-workflow-canvas",r.textContent=`${cp}
${up}`,document.head.appendChild(r),()=>{r.remove()}},"workflow-canvas: styles");let n=t.bind(vr),o=()=>(0,d.jsx)(zl,{children:(0,d.jsx)(Np,{locale:t})});e.slots.inject("main",()=>e.slots.register({name:"main",key:Fl,locale:vr},o)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:Fl,order:20,locale:vr,label:()=>n("panel")},_p))}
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
