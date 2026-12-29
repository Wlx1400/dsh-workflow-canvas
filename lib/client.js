var module = { exports: {} }; var exports = module.exports;Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
window.__ModuleLoader__.load({ id: "dsh-workflow-canvas", factory: (require) => {
"use strict";var hh=Object.create;var Bo=Object.defineProperty;var mh=Object.getOwnPropertyDescriptor;var gh=Object.getOwnPropertyNames;var wh=Object.getPrototypeOf,yh=Object.prototype.hasOwnProperty;var bh=(e,t,n)=>t in e?Bo(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var os=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),vh=(e,t)=>{for(var n in t)Bo(e,n,{get:t[n],enumerable:!0})},sc=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of gh(t))!yh.call(e,r)&&r!==n&&Bo(e,r,{get:()=>t[r],enumerable:!(o=mh(t,r))||o.enumerable});return e};var Ji=(e,t,n)=>(n=e!=null?hh(wh(e)):{},sc(t||!e||!e.__esModule?Bo(n,"default",{value:e,enumerable:!0}):n,e)),xh=e=>sc(Bo({},"__esModule",{value:!0}),e);var Qi=(e,t,n)=>bh(e,typeof t!="symbol"?t+"":t,n);var jd=os(qd=>{"use strict";var bo=require("react");function mb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var gb=typeof Object.is=="function"?Object.is:mb,wb=bo.useState,yb=bo.useEffect,bb=bo.useLayoutEffect,vb=bo.useDebugValue;function xb(e,t){var n=t(),o=wb({inst:{value:n,getSnapshot:t}}),r=o[0].inst,s=o[1];return bb(function(){r.value=n,r.getSnapshot=t,Bl(r)&&s({inst:r})},[e,n,t]),yb(function(){return Bl(r)&&s({inst:r}),e(function(){Bl(r)&&s({inst:r})})},[e]),vb(n),n}function Bl(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!gb(e,n)}catch{return!0}}function kb(e,t){return t()}var Sb=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?kb:xb;qd.useSyncExternalStore=bo.useSyncExternalStore!==void 0?bo.useSyncExternalStore:Sb});var Yd=os((oC,Ud)=>{"use strict";Ud.exports=jd()});var Xd=os(Wd=>{"use strict";var Ei=require("react"),Nb=Yd();function _b(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Eb=typeof Object.is=="function"?Object.is:_b,Cb=Nb.useSyncExternalStore,Mb=Ei.useRef,Ab=Ei.useEffect,Tb=Ei.useMemo,Ib=Ei.useDebugValue;Wd.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var s=Mb(null);if(s.current===null){var i={hasValue:!1,value:null};s.current=i}else i=s.current;s=Tb(function(){function l(g){if(!c){if(c=!0,f=g,g=o(g),r!==void 0&&i.hasValue){var b=i.value;if(r(b,g))return h=b}return h=g}if(b=h,Eb(f,g))return b;var m=o(g);return r!==void 0&&r(b,m)?(f=g,b):(f=g,h=m)}var c=!1,f,h,d=n===void 0?null:n;return[function(){return l(t())},d===null?void 0:function(){return l(d())}]},[t,n,o,r]);var a=Cb(e,s[0],s[1]);return Ab(function(){i.hasValue=!0,i.value=a},[a]),Ib(a),a}});var Zd=os((sC,Gd)=>{"use strict";Gd.exports=Xd()});var wx={};vh(wx,{PANEL_ID:()=>Zl,StudioIcon:()=>Hp,StudioNodeView:()=>pt,StudioPage:()=>Lp,apply:()=>gx,inject:()=>mx,nodeTypes:()=>$p});module.exports=xh(wx);var P=Ji(require("react"),1);var rs=Symbol.for("yaml.alias"),ss=Symbol.for("yaml.document"),wt=Symbol.for("yaml.map"),ea=Symbol.for("yaml.pair"),ot=Symbol.for("yaml.scalar"),qt=Symbol.for("yaml.seq"),Ge=Symbol.for("yaml.node.type"),yt=e=>!!e&&typeof e=="object"&&e[Ge]===rs,It=e=>!!e&&typeof e=="object"&&e[Ge]===ss,bt=e=>!!e&&typeof e=="object"&&e[Ge]===wt,we=e=>!!e&&typeof e=="object"&&e[Ge]===ea,he=e=>!!e&&typeof e=="object"&&e[Ge]===ot,vt=e=>!!e&&typeof e=="object"&&e[Ge]===qt;function ke(e){if(e&&typeof e=="object")switch(e[Ge]){case wt:case qt:return!0}return!1}function ye(e){if(e&&typeof e=="object")switch(e[Ge]){case rs:case wt:case ot:case qt:return!0}return!1}var is=e=>(he(e)||ke(e))&&!!e.anchor;var Je=Symbol("break visit"),ic=Symbol("skip children"),Dt=Symbol("remove node");function Ot(e,t){let n=ac(t);It(e)?Kn(null,e.contents,n,Object.freeze([e]))===Dt&&(e.contents=null):Kn(null,e,n,Object.freeze([]))}Ot.BREAK=Je;Ot.SKIP=ic;Ot.REMOVE=Dt;function Kn(e,t,n,o){let r=lc(e,t,n,o);if(ye(r)||we(r))return cc(e,o,r),Kn(e,r,n,o);if(typeof r!="symbol"){if(ke(t)){o=Object.freeze(o.concat(t));for(let s=0;s<t.items.length;++s){let i=Kn(s,t.items[s],n,o);if(typeof i=="number")s=i-1;else{if(i===Je)return Je;i===Dt&&(t.items.splice(s,1),s-=1)}}}else if(we(t)){o=Object.freeze(o.concat(t));let s=Kn("key",t.key,n,o);if(s===Je)return Je;s===Dt&&(t.key=null);let i=Kn("value",t.value,n,o);if(i===Je)return Je;i===Dt&&(t.value=null)}}return r}async function as(e,t){let n=ac(t);It(e)?await qn(null,e.contents,n,Object.freeze([e]))===Dt&&(e.contents=null):await qn(null,e,n,Object.freeze([]))}as.BREAK=Je;as.SKIP=ic;as.REMOVE=Dt;async function qn(e,t,n,o){let r=await lc(e,t,n,o);if(ye(r)||we(r))return cc(e,o,r),qn(e,r,n,o);if(typeof r!="symbol"){if(ke(t)){o=Object.freeze(o.concat(t));for(let s=0;s<t.items.length;++s){let i=await qn(s,t.items[s],n,o);if(typeof i=="number")s=i-1;else{if(i===Je)return Je;i===Dt&&(t.items.splice(s,1),s-=1)}}}else if(we(t)){o=Object.freeze(o.concat(t));let s=await qn("key",t.key,n,o);if(s===Je)return Je;s===Dt&&(t.key=null);let i=await qn("value",t.value,n,o);if(i===Je)return Je;i===Dt&&(t.value=null)}}return r}function ac(e){return typeof e=="object"&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function lc(e,t,n,o){if(typeof n=="function")return n(e,t,o);if(bt(t))return n.Map?.(e,t,o);if(vt(t))return n.Seq?.(e,t,o);if(we(t))return n.Pair?.(e,t,o);if(he(t))return n.Scalar?.(e,t,o);if(yt(t))return n.Alias?.(e,t,o)}function cc(e,t,n){let o=t[t.length-1];if(ke(o))o.items[e]=n;else if(we(o))e==="key"?o.key=n:o.value=n;else if(It(o))o.contents=n;else{let r=yt(o)?"alias":"scalar";throw new Error(`Cannot replace node with ${r} parent`)}}var kh={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},Sh=e=>e.replace(/[!,[\]{}]/g,t=>kh[t]),Pt=class e{constructor(t,n){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,t),this.tags=Object.assign({},e.defaultTags,n)}clone(){let t=new e(this.yaml,this.tags);return t.docStart=this.docStart,t}atDocument(){let t=new e(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},e.defaultTags);break}return t}add(t,n){this.atNextDocument&&(this.yaml={explicit:e.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},e.defaultTags),this.atNextDocument=!1);let o=t.trim().split(/[ \t]+/),r=o.shift();switch(r){case"%TAG":{if(o.length!==2&&(n(0,"%TAG directive should contain exactly two parts"),o.length<2))return!1;let[s,i]=o;return this.tags[s]=i,!0}case"%YAML":{if(this.yaml.explicit=!0,o.length!==1)return n(0,"%YAML directive should contain exactly one part"),!1;let[s]=o;if(s==="1.1"||s==="1.2")return this.yaml.version=s,!0;{let i=/^\d+\.\d+$/.test(s);return n(6,`Unsupported YAML version ${s}`,i),!1}}default:return n(0,`Unknown directive ${r}`,!0),!1}}tagName(t,n){if(t==="!")return"!";if(t[0]!=="!")return n(`Not a valid tag: ${t}`),null;if(t[1]==="<"){let i=t.slice(2,-1);return i==="!"||i==="!!"?(n(`Verbatim tags aren't resolved, so ${t} is invalid.`),null):(t[t.length-1]!==">"&&n("Verbatim tags must end with a >"),i)}let[,o,r]=t.match(/^(.*!)([^!]*)$/s);r||n(`The ${t} tag has no suffix`);let s=this.tags[o];if(s)try{return s+decodeURIComponent(r)}catch(i){return n(String(i)),null}return o==="!"?t:(n(`Could not resolve tag: ${t}`),null)}tagString(t){for(let[n,o]of Object.entries(this.tags))if(t.startsWith(o))return n+Sh(t.substring(o.length));return t[0]==="!"?t:`!<${t}>`}toString(t){let n=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],o=Object.entries(this.tags),r;if(t&&o.length>0&&ye(t.contents)){let s={};Ot(t.contents,(i,a)=>{ye(a)&&a.tag&&(s[a.tag]=!0)}),r=Object.keys(s)}else r=[];for(let[s,i]of o)s==="!!"&&i==="tag:yaml.org,2002:"||(!t||r.some(a=>a.startsWith(i)))&&n.push(`%TAG ${s} ${i}`);return n.join(`
`)}};Pt.defaultYaml={explicit:!1,version:"1.2"};Pt.defaultTags={"!!":"tag:yaml.org,2002:"};function ls(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let n=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw new Error(n)}return!0}function ta(e){let t=new Set;return Ot(e,{Value(n,o){o.anchor&&t.add(o.anchor)}}),t}function na(e,t){for(let n=1;;++n){let o=`${e}${n}`;if(!t.has(o))return o}}function uc(e,t){let n=[],o=new Map,r=null;return{onAnchor:s=>{n.push(s),r??(r=ta(e));let i=na(t,r);return r.add(i),i},setAnchors:()=>{for(let s of n){let i=o.get(s);if(typeof i=="object"&&i.anchor&&(he(i.node)||ke(i.node)))i.node.anchor=i.anchor;else{let a=new Error("Failed to resolve repeated object (this should not happen)");throw a.source=s,a}}},sourceObjects:o}}function tn(e,t,n,o){if(o&&typeof o=="object")if(Array.isArray(o))for(let r=0,s=o.length;r<s;++r){let i=o[r],a=tn(e,o,String(r),i);a===void 0?delete o[r]:a!==i&&(o[r]=a)}else if(o instanceof Map)for(let r of Array.from(o.keys())){let s=o.get(r),i=tn(e,o,r,s);i===void 0?o.delete(r):i!==s&&o.set(r,i)}else if(o instanceof Set)for(let r of Array.from(o)){let s=tn(e,o,r,r);s===void 0?o.delete(r):s!==r&&(o.delete(r),o.add(s))}else for(let[r,s]of Object.entries(o)){let i=tn(e,o,r,s);i===void 0?delete o[r]:i!==s&&(o[r]=i)}return e.call(t,n,o)}function He(e,t,n){if(Array.isArray(e))return e.map((o,r)=>He(o,String(r),n));if(e&&typeof e.toJSON=="function"){if(!n||!is(e))return e.toJSON(t,n);let o={aliasCount:0,count:1,res:void 0};n.anchors.set(e,o),n.onCreate=s=>{o.res=s,delete n.onCreate};let r=e.toJSON(t,n);return n.onCreate&&n.onCreate(r),r}return typeof e=="bigint"&&!n?.keep?Number(e):e}var nn=class{constructor(t){Object.defineProperty(this,Ge,{value:t})}clone(){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(t.range=this.range.slice()),t}toJS(t,{mapAsMap:n,maxAliasCount:o,onAnchor:r,reviver:s}={}){if(!It(t))throw new TypeError("A document argument is required");let i={anchors:new Map,doc:t,keep:!0,mapAsMap:n===!0,mapKeyWarned:!1,maxAliasCount:typeof o=="number"?o:100},a=He(this,"",i);if(typeof r=="function")for(let{count:l,res:c}of i.anchors.values())r(c,l);return typeof s=="function"?tn(s,{"":a},"",a):a}};var jt=class extends nn{constructor(t){super(rs),this.source=t,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(t,n){if(n?.maxAliasCount===0)throw new ReferenceError("Alias resolution is disabled");let o;n?.aliasResolveCache?o=n.aliasResolveCache:(o=[],Ot(t,{Node:(s,i)=>{(yt(i)||is(i))&&o.push(i)}}),n&&(n.aliasResolveCache=o));let r;for(let s of o){if(s===this)break;s.anchor===this.source&&(r=s)}if(r&&n){let{anchors:s,doc:i,maxAliasCount:a}=n,l=s.get(r);if(l||(He(r,null,n),l=s.get(r)),l?.res===void 0){let c="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(c)}if(a>=0&&(l.count+=1,l.aliasCount===0&&(l.aliasCount=cs(i,r,s)),l.count*l.aliasCount>a)){let c="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(c)}}return r}toJSON(t,n){if(!n)return{source:this.source};let o=this.resolve(n.doc,n);if(!o){let r=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(r)}return n.anchors.get(o).res}toString(t,n,o){let r=`*${this.source}`;if(t){if(ls(this.source),t.options.verifyAliasOrder&&!t.anchors.has(this.source)){let s=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(s)}if(t.implicitKey)return`${r} `}return r}};function cs(e,t,n){if(yt(t)){let o=t.resolve(e),r=n&&o&&n.get(o);return r?r.count*r.aliasCount:0}else if(ke(t)){let o=0;for(let r of t.items){let s=cs(e,r,n);s>o&&(o=s)}return o}else if(we(t)){let o=cs(e,t.key,n),r=cs(e,t.value,n);return Math.max(o,r)}return 1}var us=e=>!e||typeof e!="function"&&typeof e!="object",ee=class extends nn{constructor(t){super(ot),this.value=t}toJSON(t,n){return n?.keep?this.value:He(this.value,t,n)}toString(){return String(this.value)}};ee.BLOCK_FOLDED="BLOCK_FOLDED";ee.BLOCK_LITERAL="BLOCK_LITERAL";ee.PLAIN="PLAIN";ee.QUOTE_DOUBLE="QUOTE_DOUBLE";ee.QUOTE_SINGLE="QUOTE_SINGLE";var Nh="tag:yaml.org,2002:";function _h(e,t,n){if(t){let o=n.filter(s=>s.tag===t),r=o.find(s=>!s.format)??o[0];if(!r)throw new Error(`Tag ${t} not found`);return r}return n.find(o=>o.identify?.(e)&&!o.format)}function Ut(e,t,n){if(It(e)&&(e=e.contents),ye(e))return e;if(we(e)){let h=n.schema[wt].createNode?.(n.schema,null,n);return h.items.push(e),h}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<"u"&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:o,onAnchor:r,onTagObj:s,schema:i,sourceObjects:a}=n,l;if(o&&e&&typeof e=="object"){if(l=a.get(e),l)return l.anchor??(l.anchor=r(e)),new jt(l.anchor);l={anchor:null,node:null},a.set(e,l)}t?.startsWith("!!")&&(t=Nh+t.slice(2));let c=_h(e,t,i.tags);if(!c){if(e&&typeof e.toJSON=="function"&&(e=e.toJSON()),!e||typeof e!="object"){let h=new ee(e);return l&&(l.node=h),h}c=e instanceof Map?i[wt]:Symbol.iterator in Object(e)?i[qt]:i[wt]}s&&(s(c),delete n.onTagObj);let f=c?.createNode?c.createNode(n.schema,e,n):typeof c?.nodeClass?.from=="function"?c.nodeClass.from(n.schema,e,n):new ee(e);return t?f.tag=t:c.default||(f.tag=c.tag),l&&(l.node=f),f}function Vo(e,t,n){let o=n;for(let r=t.length-1;r>=0;--r){let s=t[r];if(typeof s=="number"&&Number.isInteger(s)&&s>=0){let i=[];i[s]=o,o=i}else o=new Map([[s,o]])}return Ut(o,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:e,sourceObjects:new Map})}var Un=e=>e==null||typeof e=="object"&&!!e[Symbol.iterator]().next().done,jn=class extends nn{constructor(t,n){super(t),Object.defineProperty(this,"schema",{value:n,configurable:!0,enumerable:!1,writable:!0})}clone(t){let n=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return t&&(n.schema=t),n.items=n.items.map(o=>ye(o)||we(o)?o.clone(t):o),this.range&&(n.range=this.range.slice()),n}addIn(t,n){if(Un(t))this.add(n);else{let[o,...r]=t,s=this.get(o,!0);if(ke(s))s.addIn(r,n);else if(s===void 0&&this.schema)this.set(o,Vo(this.schema,r,n));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}deleteIn(t){let[n,...o]=t;if(o.length===0)return this.delete(n);let r=this.get(n,!0);if(ke(r))return r.deleteIn(o);throw new Error(`Expected YAML collection at ${n}. Remaining path: ${o}`)}getIn(t,n){let[o,...r]=t,s=this.get(o,!0);return r.length===0?!n&&he(s)?s.value:s:ke(s)?s.getIn(r,n):void 0}hasAllNullValues(t){return this.items.every(n=>{if(!we(n))return!1;let o=n.value;return o==null||t&&he(o)&&o.value==null&&!o.commentBefore&&!o.comment&&!o.tag})}hasIn(t){let[n,...o]=t;if(o.length===0)return this.has(n);let r=this.get(n,!0);return ke(r)?r.hasIn(o):!1}setIn(t,n){let[o,...r]=t;if(r.length===0)this.set(o,n);else{let s=this.get(o,!0);if(ke(s))s.setIn(r,n);else if(s===void 0&&this.schema)this.set(o,Vo(this.schema,r,n));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}};var dc=e=>e.replace(/^(?!$)(?: $)?/gm,"#");function ct(e,t){return/^\n+$/.test(e)?e.substring(1):t?e.replace(/^(?! *$)/gm,t):e}var Rt=(e,t,n)=>e.endsWith(`
`)?ct(n,t):n.includes(`
`)?`
`+ct(n,t):(e.endsWith(" ")?"":" ")+n;var oa="flow",ds="block",Fo="quoted";function Ko(e,t,n="flow",{indentAtStart:o,lineWidth:r=80,minContentWidth:s=20,onFold:i,onOverflow:a}={}){if(!r||r<0)return e;r<s&&(s=0);let l=Math.max(1+s,1+r-t.length);if(e.length<=l)return e;let c=[],f={},h=r-t.length;typeof o=="number"&&(o>r-Math.max(2,s)?c.push(0):h=r-o);let d,g,b=!1,m=-1,y=-1,v=-1;n===ds&&(m=fc(e,m,t.length),m!==-1&&(h=m+l));for(let w;w=e[m+=1];){if(n===Fo&&w==="\\"){switch(y=m,e[m+1]){case"x":m+=3;break;case"u":m+=5;break;case"U":m+=9;break;default:m+=1}v=m}if(w===`
`)n===ds&&(m=fc(e,m,t.length)),h=m+t.length+l,d=void 0;else{if(w===" "&&g&&g!==" "&&g!==`
`&&g!=="	"){let x=e[m+1];x&&x!==" "&&x!==`
`&&x!=="	"&&(d=m)}if(m>=h)if(d)c.push(d),h=d+l,d=void 0;else if(n===Fo){for(;g===" "||g==="	";)g=w,w=e[m+=1],b=!0;let x=m>v+1?m-2:y-1;if(f[x])return e;c.push(x),f[x]=!0,h=x+l,d=void 0}else b=!0}g=w}if(b&&a&&a(),c.length===0)return e;i&&i();let S=e.slice(0,c[0]);for(let w=0;w<c.length;++w){let x=c[w],E=c[w+1]||e.length;x===0?S=`
${t}${e.slice(0,E)}`:(n===Fo&&f[x]&&(S+=`${e[x]}\\`),S+=`
${t}${e.slice(x+1,E)}`)}return S}function fc(e,t,n){let o=t,r=t+1,s=e[r];for(;s===" "||s==="	";)if(t<r+n)s=e[++t];else{do s=e[++t];while(s&&s!==`
`);o=t,r=t+1,s=e[r]}return o}var ps=(e,t)=>({indentAtStart:t?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),hs=e=>/^(%|---|\.\.\.)/m.test(e);function Eh(e,t,n){if(!t||t<0)return!1;let o=t-n,r=e.length;if(r<=o)return!1;for(let s=0,i=0;s<r;++s)if(e[s]===`
`){if(s-i>o)return!0;if(i=s+1,r-i<=o)return!1}return!0}function qo(e,t){let n=JSON.stringify(e);if(t.options.doubleQuotedAsJSON)return n;let{implicitKey:o}=t,r=t.options.doubleQuotedMinMultiLineLength,s=t.indent||(hs(e)?"  ":""),i="",a=0;for(let l=0,c=n[l];c;c=n[++l])if(c===" "&&n[l+1]==="\\"&&n[l+2]==="n"&&(i+=n.slice(a,l)+"\\ ",l+=1,a=l,c="\\"),c==="\\")switch(n[l+1]){case"u":{i+=n.slice(a,l);let f=n.substr(l+2,4);switch(f){case"0000":i+="\\0";break;case"0007":i+="\\a";break;case"000b":i+="\\v";break;case"001b":i+="\\e";break;case"0085":i+="\\N";break;case"00a0":i+="\\_";break;case"2028":i+="\\L";break;case"2029":i+="\\P";break;default:f.substr(0,2)==="00"?i+="\\x"+f.substr(2):i+=n.substr(l,6)}l+=5,a=l+1}break;case"n":if(o||n[l+2]==='"'||n.length<r)l+=1;else{for(i+=n.slice(a,l)+`

`;n[l+2]==="\\"&&n[l+3]==="n"&&n[l+4]!=='"';)i+=`
`,l+=2;i+=s,n[l+2]===" "&&(i+="\\"),l+=1,a=l+1}break;default:l+=1}return i=a?i+n.slice(a):n,o?i:Ko(i,s,Fo,ps(t,!1))}function ra(e,t){if(t.options.singleQuote===!1||t.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return qo(e,t);let n=t.indent||(hs(e)?"  ":""),o="'"+e.replace(/'/g,"''").replace(/\n+/g,`$&
${n}`)+"'";return t.implicitKey?o:Ko(o,n,oa,ps(t,!1))}function Yn(e,t){let{singleQuote:n}=t.options,o;if(n===!1)o=qo;else{let r=e.includes('"'),s=e.includes("'");r&&!s?o=ra:s&&!r?o=qo:o=n?ra:qo}return o(e,t)}var sa;try{sa=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{sa=/\n+(?!\n|$)/g}function fs({comment:e,type:t,value:n},o,r,s){let{blockQuote:i,commentString:a,lineWidth:l}=o.options;if(!i||/\n[\t ]+$/.test(n))return Yn(n,o);let c=o.indent||(o.forceBlockIndent||hs(n)?"  ":""),f=i==="literal"?!0:i==="folded"||t===ee.BLOCK_FOLDED?!1:t===ee.BLOCK_LITERAL?!0:!Eh(n,l,c.length);if(!n)return f?`|
`:`>
`;let h,d;for(d=n.length;d>0;--d){let E=n[d-1];if(E!==`
`&&E!=="	"&&E!==" ")break}let g=n.substring(d),b=g.indexOf(`
`);b===-1?h="-":n===g||b!==g.length-1?(h="+",s&&s()):h="",g&&(n=n.slice(0,-g.length),g[g.length-1]===`
`&&(g=g.slice(0,-1)),g=g.replace(sa,`$&${c}`));let m=!1,y,v=-1;for(y=0;y<n.length;++y){let E=n[y];if(E===" ")m=!0;else if(E===`
`)v=y;else break}let S=n.substring(0,v<y?v+1:y);S&&(n=n.substring(S.length),S=S.replace(/\n+/g,`$&${c}`));let x=(m?c?"2":"1":"")+h;if(e&&(x+=" "+a(e.replace(/ ?[\r\n]+/g," ")),r&&r()),!f){let E=n.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${c}`),_=!1,A=ps(o,!0);i!=="folded"&&t!==ee.BLOCK_FOLDED&&(A.onOverflow=()=>{_=!0});let C=Ko(`${S}${E}${g}`,c,ds,A);if(!_)return`>${x}
${c}${C}`}return n=n.replace(/\n+/g,`$&${c}`),`|${x}
${c}${S}${n}${g}`}function Ch(e,t,n,o){let{type:r,value:s}=e,{actualString:i,implicitKey:a,indent:l,indentStep:c,inFlow:f}=t;if(a&&s.includes(`
`)||f&&/[[\]{},]/.test(s))return Yn(s,t);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(s))return a||f||!s.includes(`
`)?Yn(s,t):fs(e,t,n,o);if(!a&&!f&&r!==ee.PLAIN&&s.includes(`
`))return fs(e,t,n,o);if(hs(s)){if(l==="")return t.forceBlockIndent=!0,fs(e,t,n,o);if(a&&l===c)return Yn(s,t)}let h=s.replace(/\n+/g,`$&
${l}`);if(i){let d=m=>m.default&&m.tag!=="tag:yaml.org,2002:str"&&m.test?.test(h),{compat:g,tags:b}=t.doc.schema;if(b.some(d)||g?.some(d))return Yn(s,t)}return a?h:Ko(h,l,oa,ps(t,!1))}function bn(e,t,n,o){let{implicitKey:r,inFlow:s}=t,i=typeof e.value=="string"?e:Object.assign({},e,{value:String(e.value)}),{type:a}=e;a!==ee.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(i.value)&&(a=ee.QUOTE_DOUBLE);let l=f=>{switch(f){case ee.BLOCK_FOLDED:case ee.BLOCK_LITERAL:return r||s?Yn(i.value,t):fs(i,t,n,o);case ee.QUOTE_DOUBLE:return qo(i.value,t);case ee.QUOTE_SINGLE:return ra(i.value,t);case ee.PLAIN:return Ch(i,t,n,o);default:return null}},c=l(a);if(c===null){let{defaultKeyType:f,defaultStringType:h}=t.options,d=r&&f||h;if(c=l(d),c===null)throw new Error(`Unsupported default string type ${d}`)}return c}function ms(e,t){let n=Object.assign({blockQuote:!0,commentString:dc,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},e.schema.toStringOptions,t),o;switch(n.collectionStyle){case"block":o=!1;break;case"flow":o=!0;break;default:o=null}return{anchors:new Set,doc:e,flowCollectionPadding:n.flowCollectionPadding?" ":"",indent:"",indentStep:typeof n.indent=="number"?" ".repeat(n.indent):"  ",inFlow:o,options:n}}function Mh(e,t){if(t.tag){let r=e.filter(s=>s.tag===t.tag);if(r.length>0)return r.find(s=>s.format===t.format)??r[0]}let n,o;if(he(t)){o=t.value;let r=e.filter(s=>s.identify?.(o));if(r.length>1){let s=r.filter(i=>i.test);s.length>0&&(r=s)}n=r.find(s=>s.format===t.format)??r.find(s=>!s.format)}else o=t,n=e.find(r=>r.nodeClass&&o instanceof r.nodeClass);if(!n){let r=o?.constructor?.name??(o===null?"null":typeof o);throw new Error(`Tag not resolved for ${r} value`)}return n}function Ah(e,t,{anchors:n,doc:o}){if(!o.directives)return"";let r=[],s=(he(e)||ke(e))&&e.anchor;s&&ls(s)&&(n.add(s),r.push(`&${s}`));let i=e.tag??(t.default?null:t.tag);return i&&r.push(o.directives.tagString(i)),r.join(" ")}function Yt(e,t,n,o){if(we(e))return e.toString(t,n,o);if(yt(e)){if(t.doc.directives)return e.toString(t);if(t.resolvedAliases?.has(e))throw new TypeError("Cannot stringify circular structure without alias nodes");t.resolvedAliases?t.resolvedAliases.add(e):t.resolvedAliases=new Set([e]),e=e.resolve(t.doc)}let r,s=ye(e)?e:t.doc.createNode(e,{onTagObj:l=>r=l});r??(r=Mh(t.doc.schema.tags,s));let i=Ah(s,r,t);i.length>0&&(t.indentAtStart=(t.indentAtStart??0)+i.length+1);let a=typeof r.stringify=="function"?r.stringify(s,t,n,o):he(s)?bn(s,t,n,o):s.toString(t,n,o);return i?he(s)||a[0]==="{"||a[0]==="["?`${i} ${a}`:`${i}
${t.indent}${a}`:a}function pc({key:e,value:t},n,o,r){let{allNullValues:s,doc:i,indent:a,indentStep:l,options:{commentString:c,indentSeq:f,simpleKeys:h}}=n,d=ye(e)&&e.comment||null;if(h){if(d)throw new Error("With simple keys, key nodes cannot have comments");if(ke(e)||!ye(e)&&typeof e=="object"){let A="With simple keys, collection cannot be used as a key value";throw new Error(A)}}let g=!h&&(!e||d&&t==null&&!n.inFlow||ke(e)||(he(e)?e.type===ee.BLOCK_FOLDED||e.type===ee.BLOCK_LITERAL:typeof e=="object"));n=Object.assign({},n,{allNullValues:!1,implicitKey:!g&&(h||!s),indent:a+l});let b=!1,m=!1,y=Yt(e,n,()=>b=!0,()=>m=!0);if(!g&&!n.inFlow&&y.length>1024){if(h)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");g=!0}if(n.inFlow){if(s||t==null)return b&&o&&o(),y===""?"?":g?`? ${y}`:y}else if(s&&!h||t==null&&g)return y=`? ${y}`,d&&!b?y+=Rt(y,n.indent,c(d)):m&&r&&r(),y;b&&(d=null),g?(d&&(y+=Rt(y,n.indent,c(d))),y=`? ${y}
${a}:`):(y=`${y}:`,d&&(y+=Rt(y,n.indent,c(d))));let v,S,w;ye(t)?(v=!!t.spaceBefore,S=t.commentBefore,w=t.comment):(v=!1,S=null,w=null,t&&typeof t=="object"&&(t=i.createNode(t))),n.implicitKey=!1,!g&&!d&&he(t)&&(n.indentAtStart=y.length+1),m=!1,!f&&l.length>=2&&!n.inFlow&&!g&&vt(t)&&!t.flow&&!t.tag&&!t.anchor&&(n.indent=n.indent.substring(2));let x=!1,E=Yt(t,n,()=>x=!0,()=>m=!0),_=" ";if(d||v||S){if(_=v?`
`:"",S){let A=c(S);_+=`
${ct(A,n.indent)}`}E===""&&!n.inFlow?_===`
`&&w&&(_=`

`):_+=`
${n.indent}`}else if(!g&&ke(t)){let A=E[0],C=E.indexOf(`
`),I=C!==-1,Y=n.inFlow??t.flow??t.items.length===0;if(I||!Y){let V=!1;if(I&&(A==="&"||A==="!")){let K=E.indexOf(" ");A==="&"&&K!==-1&&K<C&&E[K+1]==="!"&&(K=E.indexOf(" ",K+1)),(K===-1||C<K)&&(V=!0)}V||(_=`
${n.indent}`)}}else(E===""||E[0]===`
`)&&(_="");return y+=_+E,n.inFlow?x&&o&&o():w&&!x?y+=Rt(y,n.indent,c(w)):m&&r&&r(),y}function gs(e,t){(e==="debug"||e==="warn")&&console.warn(t)}var ws="<<",xt={identify:e=>e===ws||typeof e=="symbol"&&e.description===ws,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new ee(Symbol(ws)),{addToJSMap:aa}),stringify:()=>ws},hc=(e,t)=>(xt.identify(t)||he(t)&&(!t.type||t.type===ee.PLAIN)&&xt.identify(t.value))&&e?.doc.schema.tags.some(n=>n.tag===xt.tag&&n.default);function aa(e,t,n){let o=mc(e,n);if(vt(o))for(let r of o.items)ia(e,t,r);else if(Array.isArray(o))for(let r of o)ia(e,t,r);else ia(e,t,o)}function ia(e,t,n){let o=mc(e,n);if(!bt(o))throw new Error("Merge sources must be maps or map aliases");let r=o.toJSON(null,e,Map);for(let[s,i]of r)t instanceof Map?t.has(s)||t.set(s,i):t instanceof Set?t.add(s):Object.prototype.hasOwnProperty.call(t,s)||Object.defineProperty(t,s,{value:i,writable:!0,enumerable:!0,configurable:!0});return t}function mc(e,t){return e&&yt(t)?t.resolve(e.doc,e):t}function ys(e,t,{key:n,value:o}){if(ye(n)&&n.addToJSMap)n.addToJSMap(e,t,o);else if(hc(e,n))aa(e,t,o);else{let r=He(n,"",e);if(t instanceof Map)t.set(r,He(o,r,e));else if(t instanceof Set)t.add(r);else{let s=Th(n,r,e),i=He(o,s,e);s in t?Object.defineProperty(t,s,{value:i,writable:!0,enumerable:!0,configurable:!0}):t[s]=i}}return t}function Th(e,t,n){if(t===null)return"";if(typeof t!="object")return String(t);if(ye(e)&&n?.doc){let o=ms(n.doc,{});o.anchors=new Set;for(let s of n.anchors.keys())o.anchors.add(s.anchor);o.inFlow=!0,o.inStringifyKey=!0;let r=e.toString(o);if(!n.mapKeyWarned){let s=JSON.stringify(r);s.length>40&&(s=s.substring(0,36)+'..."'),gs(n.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${s}. Set mapAsMap: true to use object keys.`),n.mapKeyWarned=!0}return r}return JSON.stringify(t)}function Wn(e,t,n){let o=Ut(e,void 0,n),r=Ut(t,void 0,n);return new Ie(o,r)}var Ie=class e{constructor(t,n=null){Object.defineProperty(this,Ge,{value:ea}),this.key=t,this.value=n}clone(t){let{key:n,value:o}=this;return ye(n)&&(n=n.clone(t)),ye(o)&&(o=o.clone(t)),new e(n,o)}toJSON(t,n){let o=n?.mapAsMap?new Map:{};return ys(n,o,this)}toString(t,n,o){return t?.doc?pc(this,t,n,o):JSON.stringify(this)}};function vs(e,t,n){return(t.inFlow??e.flow?Dh:Ih)(e,t,n)}function Ih({comment:e,items:t},n,{blockItemPrefix:o,flowChars:r,itemIndent:s,onChompKeep:i,onComment:a}){let{indent:l,options:{commentString:c}}=n,f=Object.assign({},n,{indent:s,type:null}),h=!1,d=[];for(let b=0;b<t.length;++b){let m=t[b],y=null;if(ye(m))!h&&m.spaceBefore&&d.push(""),bs(n,d,m.commentBefore,h),m.comment&&(y=m.comment);else if(we(m)){let S=ye(m.key)?m.key:null;S&&(!h&&S.spaceBefore&&d.push(""),bs(n,d,S.commentBefore,h))}h=!1;let v=Yt(m,f,()=>y=null,()=>h=!0);y&&(v+=Rt(v,s,c(y))),h&&y&&(h=!1),d.push(o+v)}let g;if(d.length===0)g=r.start+r.end;else{g=d[0];for(let b=1;b<d.length;++b){let m=d[b];g+=m?`
${l}${m}`:`
`}}return e?(g+=`
`+ct(c(e),l),a&&a()):h&&i&&i(),g}function Dh({items:e},t,{flowChars:n,itemIndent:o}){let{indent:r,indentStep:s,flowCollectionPadding:i,options:{commentString:a}}=t;o+=s;let l=Object.assign({},t,{indent:o,inFlow:!0,type:null}),c=!1,f=0,h=[];for(let b=0;b<e.length;++b){let m=e[b],y=null;if(ye(m))m.spaceBefore&&h.push(""),bs(t,h,m.commentBefore,!1),m.comment&&(y=m.comment);else if(we(m)){let S=ye(m.key)?m.key:null;S&&(S.spaceBefore&&h.push(""),bs(t,h,S.commentBefore,!1),S.comment&&(c=!0));let w=ye(m.value)?m.value:null;w?(w.comment&&(y=w.comment),w.commentBefore&&(c=!0)):m.value==null&&S?.comment&&(y=S.comment)}y&&(c=!0);let v=Yt(m,l,()=>y=null);c||(c=h.length>f||v.includes(`
`)),b<e.length-1?v+=",":t.options.trailingComma&&(t.options.lineWidth>0&&(c||(c=h.reduce((S,w)=>S+w.length+2,2)+(v.length+2)>t.options.lineWidth)),c&&(v+=",")),y&&(v+=Rt(v,o,a(y))),h.push(v),f=h.length}let{start:d,end:g}=n;if(h.length===0)return d+g;if(!c){let b=h.reduce((m,y)=>m+y.length+2,2);c=t.options.lineWidth>0&&b>t.options.lineWidth}if(c){let b=d;for(let m of h)b+=m?`
${s}${r}${m}`:`
`;return`${b}
${r}${g}`}else return`${d}${i}${h.join(" ")}${i}${g}`}function bs({indent:e,options:{commentString:t}},n,o,r){if(o&&r&&(o=o.replace(/^\n+/,"")),o){let s=ct(t(o),e);n.push(s.trimStart())}}function on(e,t){let n=he(t)?t.value:t;for(let o of e)if(we(o)&&(o.key===t||o.key===n||he(o.key)&&o.key.value===n))return o}var Pe=class extends jn{static get tagName(){return"tag:yaml.org,2002:map"}constructor(t){super(wt,t),this.items=[]}static from(t,n,o){let{keepUndefined:r,replacer:s}=o,i=new this(t),a=(l,c)=>{if(typeof s=="function")c=s.call(n,l,c);else if(Array.isArray(s)&&!s.includes(l))return;(c!==void 0||r)&&i.items.push(Wn(l,c,o))};if(n instanceof Map)for(let[l,c]of n)a(l,c);else if(n&&typeof n=="object")for(let l of Object.keys(n))a(l,n[l]);return typeof t.sortMapEntries=="function"&&i.items.sort(t.sortMapEntries),i}add(t,n){let o;we(t)?o=t:!t||typeof t!="object"||!("key"in t)?o=new Ie(t,t?.value):o=new Ie(t.key,t.value);let r=on(this.items,o.key),s=this.schema?.sortMapEntries;if(r){if(!n)throw new Error(`Key ${o.key} already set`);he(r.value)&&us(o.value)?r.value.value=o.value:r.value=o.value}else if(s){let i=this.items.findIndex(a=>s(o,a)<0);i===-1?this.items.push(o):this.items.splice(i,0,o)}else this.items.push(o)}delete(t){let n=on(this.items,t);return n?this.items.splice(this.items.indexOf(n),1).length>0:!1}get(t,n){let r=on(this.items,t)?.value;return(!n&&he(r)?r.value:r)??void 0}has(t){return!!on(this.items,t)}set(t,n){this.add(new Ie(t,n),!0)}toJSON(t,n,o){let r=o?new o:n?.mapAsMap?new Map:{};n?.onCreate&&n.onCreate(r);for(let s of this.items)ys(n,r,s);return r}toString(t,n,o){if(!t)return JSON.stringify(this);for(let r of this.items)if(!we(r))throw new Error(`Map items must all be pairs; found ${JSON.stringify(r)} instead`);return!t.allNullValues&&this.hasAllNullValues(!1)&&(t=Object.assign({},t,{allNullValues:!0})),vs(this,t,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:t.indent||"",onChompKeep:o,onComment:n})}};var kt={collection:"map",default:!0,nodeClass:Pe,tag:"tag:yaml.org,2002:map",resolve(e,t){return bt(e)||t("Expected a mapping for this tag"),e},createNode:(e,t,n)=>Pe.from(e,t,n)};var qe=class extends jn{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(t){super(qt,t),this.items=[]}add(t){this.items.push(t)}delete(t){let n=xs(t);return typeof n!="number"?!1:this.items.splice(n,1).length>0}get(t,n){let o=xs(t);if(typeof o!="number")return;let r=this.items[o];return!n&&he(r)?r.value:r}has(t){let n=xs(t);return typeof n=="number"&&n<this.items.length}set(t,n){let o=xs(t);if(typeof o!="number")throw new Error(`Expected a valid index, not ${t}.`);let r=this.items[o];he(r)&&us(n)?r.value=n:this.items[o]=n}toJSON(t,n){let o=[];n?.onCreate&&n.onCreate(o);let r=0;for(let s of this.items)o.push(He(s,String(r++),n));return o}toString(t,n,o){return t?vs(this,t,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(t.indent||"")+"  ",onChompKeep:o,onComment:n}):JSON.stringify(this)}static from(t,n,o){let{replacer:r}=o,s=new this(t);if(n&&Symbol.iterator in Object(n)){let i=0;for(let a of n){if(typeof r=="function"){let l=n instanceof Set?a:String(i++);a=r.call(n,l,a)}s.items.push(Ut(a,void 0,o))}}return s}};function xs(e){let t=he(e)?e.value:e;return t&&typeof t=="string"&&(t=Number(t)),typeof t=="number"&&Number.isInteger(t)&&t>=0?t:null}var St={collection:"seq",default:!0,nodeClass:qe,tag:"tag:yaml.org,2002:seq",resolve(e,t){return vt(e)||t("Expected a sequence for this tag"),e},createNode:(e,t,n)=>qe.from(e,t,n)};var rn={identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify(e,t,n,o){return t=Object.assign({actualString:!0},t),bn(e,t,n,o)}};var vn={identify:e=>e==null,createNode:()=>new ee(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new ee(null),stringify:({source:e},t)=>typeof e=="string"&&vn.test.test(e)?e:t.options.nullStr};var jo={identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new ee(e[0]==="t"||e[0]==="T"),stringify({source:e,value:t},n){if(e&&jo.test.test(e)){let o=e[0]==="t"||e[0]==="T";if(t===o)return e}return t?n.options.trueStr:n.options.falseStr}};function je({format:e,minFractionDigits:t,tag:n,value:o}){if(typeof o=="bigint")return String(o);let r=typeof o=="number"?o:Number(o);if(!isFinite(r))return isNaN(r)?".nan":r<0?"-.inf":".inf";let s=Object.is(o,-0)?"-0":JSON.stringify(o);if(!e&&t&&(!n||n==="tag:yaml.org,2002:float")&&/^-?\d/.test(s)&&!s.includes("e")){let i=s.indexOf(".");i<0&&(i=s.length,s+=".");let a=t-(s.length-i-1);for(;a-- >0;)s+="0"}return s}var ks={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:je},Ss={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():je(e)}},Ns={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let t=new ee(parseFloat(e)),n=e.indexOf(".");return n!==-1&&e[e.length-1]==="0"&&(t.minFractionDigits=e.length-n-1),t},stringify:je};var _s=e=>typeof e=="bigint"||Number.isInteger(e),la=(e,t,n,{intAsBigInt:o})=>o?BigInt(e):parseInt(e.substring(t),n);function gc(e,t,n){let{value:o}=e;return _s(o)&&o>=0?n+o.toString(t):je(e)}var Es={identify:e=>_s(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(e,t,n)=>la(e,2,8,n),stringify:e=>gc(e,8,"0o")},Cs={identify:_s,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(e,t,n)=>la(e,0,10,n),stringify:je},Ms={identify:e=>_s(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(e,t,n)=>la(e,2,16,n),stringify:e=>gc(e,16,"0x")};var wc=[kt,St,rn,vn,jo,Es,Cs,Ms,ks,Ss,Ns];function yc(e){return typeof e=="bigint"||Number.isInteger(e)}var As=({value:e})=>JSON.stringify(e),Oh=[{identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify:As},{identify:e=>e==null,createNode:()=>new ee(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:As},{identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:e=>e==="true",stringify:As},{identify:yc,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,t,{intAsBigInt:n})=>n?BigInt(e):parseInt(e,10),stringify:({value:e})=>yc(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:As}],Ph={default:!0,tag:"",test:/^/,resolve(e,t){return t(`Unresolved plain scalar ${JSON.stringify(e)}`),e}},bc=[kt,St].concat(Oh,Ph);var Uo={identify:e=>e instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(e,t){if(typeof atob=="function"){let n=atob(e.replace(/[\n\r]/g,"")),o=new Uint8Array(n.length);for(let r=0;r<n.length;++r)o[r]=n.charCodeAt(r);return o}else return t("This environment does not support reading binary tags; either Buffer or atob is required"),e},stringify({comment:e,type:t,value:n},o,r,s){if(!n)return"";let i=n,a;if(typeof btoa=="function"){let l="";for(let c=0;c<i.length;++c)l+=String.fromCharCode(i[c]);a=btoa(l)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(t??(t=ee.BLOCK_LITERAL),t!==ee.QUOTE_DOUBLE){let l=Math.max(o.options.lineWidth-o.indent.length,o.options.minContentWidth),c=Math.ceil(a.length/l),f=new Array(c);for(let h=0,d=0;h<c;++h,d+=l)f[h]=a.substr(d,l);a=f.join(t===ee.BLOCK_LITERAL?`
`:" ")}return bn({comment:e,type:t,value:a},o,r,s)}};function ca(e,t){if(vt(e))for(let n=0;n<e.items.length;++n){let o=e.items[n];if(!we(o)){if(bt(o)){o.items.length>1&&t("Each pair must have its own sequence indicator");let r=o.items[0]||new Ie(new ee(null));if(o.commentBefore&&(r.key.commentBefore=r.key.commentBefore?`${o.commentBefore}
${r.key.commentBefore}`:o.commentBefore),o.comment){let s=r.value??r.key;s.comment=s.comment?`${o.comment}
${s.comment}`:o.comment}o=r}e.items[n]=we(o)?o:new Ie(o)}}else t("Expected a sequence for this tag");return e}function ua(e,t,n){let{replacer:o}=n,r=new qe(e);r.tag="tag:yaml.org,2002:pairs";let s=0;if(t&&Symbol.iterator in Object(t))for(let i of t){typeof o=="function"&&(i=o.call(t,String(s++),i));let a,l;if(Array.isArray(i))if(i.length===2)a=i[0],l=i[1];else throw new TypeError(`Expected [key, value] tuple: ${i}`);else if(i&&i instanceof Object){let c=Object.keys(i);if(c.length===1)a=c[0],l=i[a];else throw new TypeError(`Expected tuple with one key, not ${c.length} keys`)}else a=i;r.items.push(Wn(a,l,n))}return r}var Yo={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:ca,createNode:ua};var Xn=class e extends qe{constructor(){super(),this.add=Pe.prototype.add.bind(this),this.delete=Pe.prototype.delete.bind(this),this.get=Pe.prototype.get.bind(this),this.has=Pe.prototype.has.bind(this),this.set=Pe.prototype.set.bind(this),this.tag=e.tag}toJSON(t,n){if(!n)return super.toJSON(t);let o=new Map;n?.onCreate&&n.onCreate(o);for(let r of this.items){let s,i;if(we(r)?(s=He(r.key,"",n),i=He(r.value,s,n)):s=He(r,"",n),o.has(s))throw new Error("Ordered maps must not include duplicate keys");o.set(s,i)}return o}static from(t,n,o){let r=ua(t,n,o),s=new this;return s.items=r.items,s}};Xn.tag="tag:yaml.org,2002:omap";var Wo={collection:"seq",identify:e=>e instanceof Map,nodeClass:Xn,default:!1,tag:"tag:yaml.org,2002:omap",resolve(e,t){let n=ca(e,t),o=[];for(let{key:r}of n.items)he(r)&&(o.includes(r.value)?t(`Ordered maps must not include duplicate keys: ${r.value}`):o.push(r.value));return Object.assign(new Xn,n)},createNode:(e,t,n)=>Xn.from(e,t,n)};function vc({value:e,source:t},n){return t&&(e?da:fa).test.test(t)?t:e?n.options.trueStr:n.options.falseStr}var da={identify:e=>e===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new ee(!0),stringify:vc},fa={identify:e=>e===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new ee(!1),stringify:vc};var xc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:je},kc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,"")),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():je(e)}},Sc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let t=new ee(parseFloat(e.replace(/_/g,""))),n=e.indexOf(".");if(n!==-1){let o=e.substring(n+1).replace(/_/g,"");o[o.length-1]==="0"&&(t.minFractionDigits=o.length)}return t},stringify:je};var Xo=e=>typeof e=="bigint"||Number.isInteger(e);function Ts(e,t,n,{intAsBigInt:o}){let r=e[0];if((r==="-"||r==="+")&&(t+=1),e=e.substring(t).replace(/_/g,""),o){switch(n){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`;break}let i=BigInt(e);return r==="-"?BigInt(-1)*i:i}let s=parseInt(e,n);return r==="-"?-1*s:s}function pa(e,t,n){let{value:o}=e;if(Xo(o)){let r=o.toString(t);return o<0?"-"+n+r.substr(1):n+r}return je(e)}var Nc={identify:Xo,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(e,t,n)=>Ts(e,2,2,n),stringify:e=>pa(e,2,"0b")},_c={identify:Xo,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(e,t,n)=>Ts(e,1,8,n),stringify:e=>pa(e,8,"0")},Ec={identify:Xo,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,t,n)=>Ts(e,0,10,n),stringify:je},Cc={identify:Xo,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,t,n)=>Ts(e,2,16,n),stringify:e=>pa(e,16,"0x")};var Gn=class e extends Pe{constructor(t){super(t),this.tag=e.tag}add(t){let n;we(t)?n=t:t&&typeof t=="object"&&"key"in t&&"value"in t&&t.value===null?n=new Ie(t.key,null):n=new Ie(t,null),on(this.items,n.key)||this.items.push(n)}get(t,n){let o=on(this.items,t);return!n&&we(o)?he(o.key)?o.key.value:o.key:o}set(t,n){if(typeof n!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`);let o=on(this.items,t);o&&!n?this.items.splice(this.items.indexOf(o),1):!o&&n&&this.items.push(new Ie(t))}toJSON(t,n){return super.toJSON(t,n,Set)}toString(t,n,o){if(!t)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},t,{allNullValues:!0}),n,o);throw new Error("Set items must all have null values")}static from(t,n,o){let{replacer:r}=o,s=new this(t);if(n&&Symbol.iterator in Object(n))for(let i of n)typeof r=="function"&&(i=r.call(n,i,i)),s.items.push(Wn(i,null,o));return s}};Gn.tag="tag:yaml.org,2002:set";var Go={collection:"map",identify:e=>e instanceof Set,nodeClass:Gn,default:!1,tag:"tag:yaml.org,2002:set",createNode:(e,t,n)=>Gn.from(e,t,n),resolve(e,t){if(bt(e)){if(e.hasAllNullValues(!0))return Object.assign(new Gn,e);t("Set items must all have null values")}else t("Expected a mapping for this tag");return e}};function ha(e,t){let n=e[0],o=n==="-"||n==="+"?e.substring(1):e,r=i=>t?BigInt(i):Number(i),s=o.replace(/_/g,"").split(":").reduce((i,a)=>i*r(60)+r(a),r(0));return n==="-"?r(-1)*s:s}function Mc(e){let{value:t}=e,n=i=>i;if(typeof t=="bigint")n=i=>BigInt(i);else if(isNaN(t)||!isFinite(t))return je(e);let o="";t<0&&(o="-",t*=n(-1));let r=n(60),s=[t%r];return t<60?s.unshift(0):(t=(t-s[0])/r,s.unshift(t%r),t>=60&&(t=(t-s[0])/r,s.unshift(t))),o+s.map(i=>String(i).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}var Is={identify:e=>typeof e=="bigint"||Number.isInteger(e),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,t,{intAsBigInt:n})=>ha(e,n),stringify:Mc},Ds={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>ha(e,!1),stringify:Mc},Zn={identify:e=>e instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(e){let t=e.match(Zn.test);if(!t)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");let[,n,o,r,s,i,a]=t.map(Number),l=t[7]?Number((t[7]+"00").substr(1,3)):0,c=Date.UTC(n,o-1,r,s||0,i||0,a||0,l),f=t[8];if(f&&f!=="Z"){let h=ha(f,!1);Math.abs(h)<30&&(h*=60),c-=6e4*h}return new Date(c)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,"")??""};var ma=[kt,St,rn,vn,da,fa,Nc,_c,Ec,Cc,xc,kc,Sc,Uo,xt,Wo,Yo,Go,Is,Ds,Zn];var Ac=new Map([["core",wc],["failsafe",[kt,St,rn]],["json",bc],["yaml11",ma],["yaml-1.1",ma]]),Tc={binary:Uo,bool:jo,float:Ns,floatExp:Ss,floatNaN:ks,floatTime:Ds,int:Cs,intHex:Ms,intOct:Es,intTime:Is,map:kt,merge:xt,null:vn,omap:Wo,pairs:Yo,seq:St,set:Go,timestamp:Zn},Ic={"tag:yaml.org,2002:binary":Uo,"tag:yaml.org,2002:merge":xt,"tag:yaml.org,2002:omap":Wo,"tag:yaml.org,2002:pairs":Yo,"tag:yaml.org,2002:set":Go,"tag:yaml.org,2002:timestamp":Zn};function Os(e,t,n){let o=Ac.get(t);if(o&&!e)return n&&!o.includes(xt)?o.concat(xt):o.slice();let r=o;if(!r)if(Array.isArray(e))r=[];else{let s=Array.from(Ac.keys()).filter(i=>i!=="yaml11").map(i=>JSON.stringify(i)).join(", ");throw new Error(`Unknown schema "${t}"; use one of ${s} or define customTags array`)}if(Array.isArray(e))for(let s of e)r=r.concat(s);else typeof e=="function"&&(r=e(r.slice()));return n&&(r=r.concat(xt)),r.reduce((s,i)=>{let a=typeof i=="string"?Tc[i]:i;if(!a){let l=JSON.stringify(i),c=Object.keys(Tc).map(f=>JSON.stringify(f)).join(", ");throw new Error(`Unknown custom tag ${l}; use one of ${c}`)}return s.includes(a)||s.push(a),s},[])}var Rh=(e,t)=>e.key<t.key?-1:e.key>t.key?1:0,Zo=class e{constructor({compat:t,customTags:n,merge:o,resolveKnownTags:r,schema:s,sortMapEntries:i,toStringDefaults:a}){this.compat=Array.isArray(t)?Os(t,"compat"):t?Os(null,t):null,this.name=typeof s=="string"&&s||"core",this.knownTags=r?Ic:{},this.tags=Os(n,this.name,o),this.toStringOptions=a??null,Object.defineProperty(this,wt,{value:kt}),Object.defineProperty(this,ot,{value:rn}),Object.defineProperty(this,qt,{value:St}),this.sortMapEntries=typeof i=="function"?i:i===!0?Rh:null}clone(){let t=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return t.tags=this.tags.slice(),t}};function Dc(e,t){let n=[],o=t.directives===!0;if(t.directives!==!1&&e.directives){let l=e.directives.toString(e);l?(n.push(l),o=!0):e.directives.docStart&&(o=!0)}o&&n.push("---");let r=ms(e,t),{commentString:s}=r.options;if(e.commentBefore){n.length!==1&&n.unshift("");let l=s(e.commentBefore);n.unshift(ct(l,""))}let i=!1,a=null;if(e.contents){if(ye(e.contents)){if(e.contents.spaceBefore&&o&&n.push(""),e.contents.commentBefore){let f=s(e.contents.commentBefore);n.push(ct(f,""))}r.forceBlockIndent=!!e.comment,a=e.contents.comment}let l=a?void 0:()=>i=!0,c=Yt(e.contents,r,()=>a=null,l);a&&(c+=Rt(c,"",s(a))),(c[0]==="|"||c[0]===">")&&n[n.length-1]==="---"?n[n.length-1]=`--- ${c}`:n.push(c)}else n.push(Yt(e.contents,r));if(e.directives?.docEnd)if(e.comment){let l=s(e.comment);l.includes(`
`)?(n.push("..."),n.push(ct(l,""))):n.push(`... ${l}`)}else n.push("...");else{let l=e.comment;l&&i&&(l=l.replace(/^\n+/,"")),l&&((!i||a)&&n[n.length-1]!==""&&n.push(""),n.push(ct(s(l),"")))}return n.join(`
`)+`
`}var sn=class e{constructor(t,n,o){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,Ge,{value:ss});let r=null;typeof n=="function"||Array.isArray(n)?r=n:o===void 0&&n&&(o=n,n=void 0);let s=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},o);this.options=s;let{version:i}=s;o?._directives?(this.directives=o._directives.atDocument(),this.directives.yaml.explicit&&(i=this.directives.yaml.version)):this.directives=new Pt({version:i}),this.setSchema(i,o),this.contents=t===void 0?null:this.createNode(t,r,o)}clone(){let t=Object.create(e.prototype,{[Ge]:{value:ss}});return t.commentBefore=this.commentBefore,t.comment=this.comment,t.errors=this.errors.slice(),t.warnings=this.warnings.slice(),t.options=Object.assign({},this.options),this.directives&&(t.directives=this.directives.clone()),t.schema=this.schema.clone(),t.contents=ye(this.contents)?this.contents.clone(t.schema):this.contents,this.range&&(t.range=this.range.slice()),t}add(t){Jn(this.contents)&&this.contents.add(t)}addIn(t,n){Jn(this.contents)&&this.contents.addIn(t,n)}createAlias(t,n){if(!t.anchor){let o=ta(this);t.anchor=!n||o.has(n)?na(n||"a",o):n}return new jt(t.anchor)}createNode(t,n,o){let r;if(typeof n=="function")t=n.call({"":t},"",t),r=n;else if(Array.isArray(n)){let y=S=>typeof S=="number"||S instanceof String||S instanceof Number,v=n.filter(y).map(String);v.length>0&&(n=n.concat(v)),r=n}else o===void 0&&n&&(o=n,n=void 0);let{aliasDuplicateObjects:s,anchorPrefix:i,flow:a,keepUndefined:l,onTagObj:c,tag:f}=o??{},{onAnchor:h,setAnchors:d,sourceObjects:g}=uc(this,i||"a"),b={aliasDuplicateObjects:s??!0,keepUndefined:l??!1,onAnchor:h,onTagObj:c,replacer:r,schema:this.schema,sourceObjects:g},m=Ut(t,f,b);return a&&ke(m)&&(m.flow=!0),d(),m}createPair(t,n,o={}){let r=this.createNode(t,null,o),s=this.createNode(n,null,o);return new Ie(r,s)}delete(t){return Jn(this.contents)?this.contents.delete(t):!1}deleteIn(t){return Un(t)?this.contents==null?!1:(this.contents=null,!0):Jn(this.contents)?this.contents.deleteIn(t):!1}get(t,n){return ke(this.contents)?this.contents.get(t,n):void 0}getIn(t,n){return Un(t)?!n&&he(this.contents)?this.contents.value:this.contents:ke(this.contents)?this.contents.getIn(t,n):void 0}has(t){return ke(this.contents)?this.contents.has(t):!1}hasIn(t){return Un(t)?this.contents!==void 0:ke(this.contents)?this.contents.hasIn(t):!1}set(t,n){this.contents==null?this.contents=Vo(this.schema,[t],n):Jn(this.contents)&&this.contents.set(t,n)}setIn(t,n){Un(t)?this.contents=n:this.contents==null?this.contents=Vo(this.schema,Array.from(t),n):Jn(this.contents)&&this.contents.setIn(t,n)}setSchema(t,n={}){typeof t=="number"&&(t=String(t));let o;switch(t){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new Pt({version:"1.1"}),o={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=t:this.directives=new Pt({version:t}),o={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,o=null;break;default:{let r=JSON.stringify(t);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${r}`)}}if(n.schema instanceof Object)this.schema=n.schema;else if(o)this.schema=new Zo(Object.assign(o,n));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:t,jsonArg:n,mapAsMap:o,maxAliasCount:r,onAnchor:s,reviver:i}={}){let a={anchors:new Map,doc:this,keep:!t,mapAsMap:o===!0,mapKeyWarned:!1,maxAliasCount:typeof r=="number"?r:100},l=He(this.contents,n??"",a);if(typeof s=="function")for(let{count:c,res:f}of a.anchors.values())s(f,c);return typeof i=="function"?tn(i,{"":l},"",l):l}toJSON(t,n){return this.toJS({json:!0,jsonArg:t,mapAsMap:!1,onAnchor:n})}toString(t={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in t&&(!Number.isInteger(t.indent)||Number(t.indent)<=0)){let n=JSON.stringify(t.indent);throw new Error(`"indent" option must be a positive integer, not ${n}`)}return Dc(this,t)}};function Jn(e){if(ke(e))return!0;throw new Error("Expected a YAML collection as document contents")}var Jo=class extends Error{constructor(t,n,o,r){super(),this.name=t,this.code=o,this.message=r,this.pos=n}},Nt=class extends Jo{constructor(t,n,o){super("YAMLParseError",t,n,o)}},Qo=class extends Jo{constructor(t,n,o){super("YAMLWarning",t,n,o)}},ga=(e,t)=>n=>{if(n.pos[0]===-1)return;n.linePos=n.pos.map(a=>t.linePos(a));let{line:o,col:r}=n.linePos[0];n.message+=` at line ${o}, column ${r}`;let s=r-1,i=e.substring(t.lineStarts[o-1],t.lineStarts[o]).replace(/[\n\r]+$/,"");if(s>=60&&i.length>80){let a=Math.min(s-39,i.length-79);i="\u2026"+i.substring(a),s-=a-1}if(i.length>80&&(i=i.substring(0,79)+"\u2026"),o>1&&/^ *$/.test(i.substring(0,s))){let a=e.substring(t.lineStarts[o-2],t.lineStarts[o-1]);a.length>80&&(a=a.substring(0,79)+`\u2026
`),i=a+i}if(/[^ ]/.test(i)){let a=1,l=n.linePos[1];l?.line===o&&l.col>r&&(a=Math.max(1,Math.min(l.col-r,80-s)));let c=" ".repeat(s)+"^".repeat(a);n.message+=`:

${i}
${c}
`}};function $t(e,{flow:t,indicator:n,next:o,offset:r,onError:s,parentIndent:i,startOnNewline:a}){let l=!1,c=a,f=a,h="",d="",g=!1,b=!1,m=null,y=null,v=null,S=null,w=null,x=null,E=null;for(let C of e)switch(b&&(C.type!=="space"&&C.type!=="newline"&&C.type!=="comma"&&s(C.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),b=!1),m&&(c&&C.type!=="comment"&&C.type!=="newline"&&s(m,"TAB_AS_INDENT","Tabs are not allowed as indentation"),m=null),C.type){case"space":!t&&(n!=="doc-start"||o?.type!=="flow-collection")&&C.source.includes("	")&&(m=C),f=!0;break;case"comment":{f||s(C,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let I=C.source.substring(1)||" ";h?h+=d+I:h=I,d="",c=!1;break}case"newline":c?h?h+=C.source:(!x||n!=="seq-item-ind")&&(l=!0):d+=C.source,c=!0,g=!0,(y||v)&&(S=C),f=!0;break;case"anchor":y&&s(C,"MULTIPLE_ANCHORS","A node can have at most one anchor"),C.source.endsWith(":")&&s(C.offset+C.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),y=C,E??(E=C.offset),c=!1,f=!1,b=!0;break;case"tag":{v&&s(C,"MULTIPLE_TAGS","A node can have at most one tag"),v=C,E??(E=C.offset),c=!1,f=!1,b=!0;break}case n:(y||v)&&s(C,"BAD_PROP_ORDER",`Anchors and tags must be after the ${C.source} indicator`),x&&s(C,"UNEXPECTED_TOKEN",`Unexpected ${C.source} in ${t??"collection"}`),x=C,c=n==="seq-item-ind"||n==="explicit-key-ind",f=!1;break;case"comma":if(t){w&&s(C,"UNEXPECTED_TOKEN",`Unexpected , in ${t}`),w=C,c=!1,f=!1;break}default:s(C,"UNEXPECTED_TOKEN",`Unexpected ${C.type} token`),c=!1,f=!1}let _=e[e.length-1],A=_?_.offset+_.source.length:r;return b&&o&&o.type!=="space"&&o.type!=="newline"&&o.type!=="comma"&&(o.type!=="scalar"||o.source!=="")&&s(o.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),m&&(c&&m.indent<=i||o?.type==="block-map"||o?.type==="block-seq")&&s(m,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:w,found:x,spaceBefore:l,comment:h,hasNewline:g,anchor:y,tag:v,newlineAfterProp:S,end:A,start:E??A}}function an(e){if(!e)return null;switch(e.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(e.source.includes(`
`))return!0;if(e.end){for(let t of e.end)if(t.type==="newline")return!0}return!1;case"flow-collection":for(let t of e.items){for(let n of t.start)if(n.type==="newline")return!0;if(t.sep){for(let n of t.sep)if(n.type==="newline")return!0}if(an(t.key)||an(t.value))return!0}return!1;default:return!0}}function er(e,t,n){if(t?.type==="flow-collection"){let o=t.end[0];o.indent===e&&(o.source==="]"||o.source==="}")&&an(t)&&n(o,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function Ps(e,t,n){let{uniqueKeys:o}=e.options;if(o===!1)return!1;let r=typeof o=="function"?o:(s,i)=>s===i||he(s)&&he(i)&&s.value===i.value;return t.some(s=>r(s.key,n))}var Oc="All mapping items must start at the same column";function Pc({composeNode:e,composeEmptyNode:t},n,o,r,s){let i=s?.nodeClass??Pe,a=new i(n.schema);n.atRoot&&(n.atRoot=!1);let l=o.offset,c=null;for(let f of o.items){let{start:h,key:d,sep:g,value:b}=f,m=$t(h,{indicator:"explicit-key-ind",next:d??g?.[0],offset:l,onError:r,parentIndent:o.indent,startOnNewline:!0}),y=!m.found;if(y){if(d&&(d.type==="block-seq"?r(l,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in d&&d.indent!==o.indent&&r(l,"BAD_INDENT",Oc)),!m.anchor&&!m.tag&&!g){c=m.end,m.comment&&(a.comment?a.comment+=`
`+m.comment:a.comment=m.comment);continue}(m.newlineAfterProp||an(d))&&r(d??h[h.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else m.found?.indent!==o.indent&&r(l,"BAD_INDENT",Oc);n.atKey=!0;let v=m.end,S=d?e(n,d,m,r):t(n,v,h,null,m,r);n.schema.compat&&er(o.indent,d,r),n.atKey=!1,Ps(n,a.items,S)&&r(v,"DUPLICATE_KEY","Map keys must be unique");let w=$t(g??[],{indicator:"map-value-ind",next:b,offset:S.range[2],onError:r,parentIndent:o.indent,startOnNewline:!d||d.type==="block-scalar"});if(l=w.end,w.found){y&&(b?.type==="block-map"&&!w.hasNewline&&r(l,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),n.options.strict&&m.start<w.found.offset-1024&&r(S.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));let x=b?e(n,b,w,r):t(n,l,g,null,w,r);n.schema.compat&&er(o.indent,b,r),l=x.range[2];let E=new Ie(S,x);n.options.keepSourceTokens&&(E.srcToken=f),a.items.push(E)}else{y&&r(S.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),w.comment&&(S.comment?S.comment+=`
`+w.comment:S.comment=w.comment);let x=new Ie(S);n.options.keepSourceTokens&&(x.srcToken=f),a.items.push(x)}}return c&&c<l&&r(c,"IMPOSSIBLE","Map comment with trailing content"),a.range=[o.offset,l,c??l],a}function Rc({composeNode:e,composeEmptyNode:t},n,o,r,s){let i=s?.nodeClass??qe,a=new i(n.schema);n.atRoot&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let l=o.offset,c=null;for(let{start:f,value:h}of o.items){let d=$t(f,{indicator:"seq-item-ind",next:h,offset:l,onError:r,parentIndent:o.indent,startOnNewline:!0});if(!d.found)if(d.anchor||d.tag||h)h?.type==="block-seq"?r(d.end,"BAD_INDENT","All sequence items must start at the same column"):r(l,"MISSING_CHAR","Sequence item without - indicator");else{c=d.end,d.comment&&(a.comment=d.comment);continue}let g=h?e(n,h,d,r):t(n,d.end,f,null,d,r);n.schema.compat&&er(o.indent,h,r),l=g.range[2],a.items.push(g)}return a.range=[o.offset,l,c??l],a}function Lt(e,t,n,o){let r="";if(e){let s=!1,i="";for(let a of e){let{source:l,type:c}=a;switch(c){case"space":s=!0;break;case"comment":{n&&!s&&o(a,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let f=l.substring(1)||" ";r?r+=i+f:r=f,i="";break}case"newline":r&&(i+=l),s=!0;break;default:o(a,"UNEXPECTED_TOKEN",`Unexpected ${c} at node end`)}t+=l.length}}return{comment:r,offset:t}}var wa="Block collections are not allowed within flow collections",ya=e=>e&&(e.type==="block-map"||e.type==="block-seq");function $c({composeNode:e,composeEmptyNode:t},n,o,r,s){let i=o.start.source==="{",a=i?"flow map":"flow sequence",l=s?.nodeClass??(i?Pe:qe),c=new l(n.schema);c.flow=!0;let f=n.atRoot;f&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let h=o.offset+o.start.source.length;for(let y=0;y<o.items.length;++y){let v=o.items[y],{start:S,key:w,sep:x,value:E}=v,_=$t(S,{flow:a,indicator:"explicit-key-ind",next:w??x?.[0],offset:h,onError:r,parentIndent:o.indent,startOnNewline:!1});if(!_.found){if(!_.anchor&&!_.tag&&!x&&!E){y===0&&_.comma?r(_.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`):y<o.items.length-1&&r(_.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${a}`),_.comment&&(c.comment?c.comment+=`
`+_.comment:c.comment=_.comment),h=_.end;continue}!i&&n.options.strict&&an(w)&&r(w,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(y===0)_.comma&&r(_.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`);else if(_.comma||r(_.start,"MISSING_CHAR",`Missing , between ${a} items`),_.comment){let A="";e:for(let C of S)switch(C.type){case"comma":case"space":break;case"comment":A=C.source.substring(1);break e;default:break e}if(A){let C=c.items[c.items.length-1];we(C)&&(C=C.value??C.key),C.comment?C.comment+=`
`+A:C.comment=A,_.comment=_.comment.substring(A.length+1)}}if(!i&&!x&&!_.found){let A=E?e(n,E,_,r):t(n,_.end,x,null,_,r);c.items.push(A),h=A.range[2],ya(E)&&r(A.range,"BLOCK_IN_FLOW",wa)}else{n.atKey=!0;let A=_.end,C=w?e(n,w,_,r):t(n,A,S,null,_,r);ya(w)&&r(C.range,"BLOCK_IN_FLOW",wa),n.atKey=!1;let I=$t(x??[],{flow:a,indicator:"map-value-ind",next:E,offset:C.range[2],onError:r,parentIndent:o.indent,startOnNewline:!1});if(I.found){if(!i&&!_.found&&n.options.strict){if(x)for(let K of x){if(K===I.found)break;if(K.type==="newline"){r(K,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}_.start<I.found.offset-1024&&r(I.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else E&&("source"in E&&E.source?.[0]===":"?r(E,"MISSING_CHAR",`Missing space after : in ${a}`):r(I.start,"MISSING_CHAR",`Missing , or : between ${a} items`));let Y=E?e(n,E,I,r):I.found?t(n,I.end,x,null,I,r):null;Y?ya(E)&&r(Y.range,"BLOCK_IN_FLOW",wa):I.comment&&(C.comment?C.comment+=`
`+I.comment:C.comment=I.comment);let V=new Ie(C,Y);if(n.options.keepSourceTokens&&(V.srcToken=v),i){let K=c;Ps(n,K.items,C)&&r(A,"DUPLICATE_KEY","Map keys must be unique"),K.items.push(V)}else{let K=new Pe(n.schema);K.flow=!0,K.items.push(V);let F=(Y??C).range;K.range=[C.range[0],F[1],F[2]],c.items.push(K)}h=Y?Y.range[2]:I.end}}let d=i?"}":"]",[g,...b]=o.end,m=h;if(g?.source===d)m=g.offset+g.source.length;else{let y=a[0].toUpperCase()+a.substring(1),v=f?`${y} must end with a ${d}`:`${y} in block collection must be sufficiently indented and end with a ${d}`;r(h,f?"MISSING_CHAR":"BAD_INDENT",v),g&&g.source.length!==1&&b.unshift(g)}if(b.length>0){let y=Lt(b,m,n.options.strict,r);y.comment&&(c.comment?c.comment+=`
`+y.comment:c.comment=y.comment),c.range=[o.offset,m,y.offset]}else c.range=[o.offset,m,m];return c}function ba(e,t,n,o,r,s){let i=n.type==="block-map"?Pc(e,t,n,o,s):n.type==="block-seq"?Rc(e,t,n,o,s):$c(e,t,n,o,s),a=i.constructor;return r==="!"||r===a.tagName?(i.tag=a.tagName,i):(r&&(i.tag=r),i)}function Lc(e,t,n,o,r){let s=o.tag,i=s?t.directives.tagName(s.source,d=>r(s,"TAG_RESOLVE_FAILED",d)):null;if(n.type==="block-seq"){let{anchor:d,newlineAfterProp:g}=o,b=d&&s?d.offset>s.offset?d:s:d??s;b&&(!g||g.offset<b.offset)&&r(b,"MISSING_CHAR","Missing newline after block sequence props")}let a=n.type==="block-map"?"map":n.type==="block-seq"?"seq":n.start.source==="{"?"map":"seq";if(!s||!i||i==="!"||i===Pe.tagName&&a==="map"||i===qe.tagName&&a==="seq")return ba(e,t,n,r,i);let l=t.schema.tags.find(d=>d.tag===i&&d.collection===a);if(!l){let d=t.schema.knownTags[i];if(d?.collection===a)t.schema.tags.push(Object.assign({},d,{default:!1})),l=d;else return d?r(s,"BAD_COLLECTION_TYPE",`${d.tag} used for ${a} collection, but expects ${d.collection??"scalar"}`,!0):r(s,"TAG_RESOLVE_FAILED",`Unresolved tag: ${i}`,!0),ba(e,t,n,r,i)}let c=ba(e,t,n,r,i,l),f=l.resolve?.(c,d=>r(s,"TAG_RESOLVE_FAILED",d),t.options)??c,h=ye(f)?f:new ee(f);return h.range=c.range,h.tag=i,l?.format&&(h.format=l.format),h}function va(e,t,n){let o=t.offset,r=$h(t,e.options.strict,n);if(!r)return{value:"",type:null,comment:"",range:[o,o,o]};let s=r.mode===">"?ee.BLOCK_FOLDED:ee.BLOCK_LITERAL,i=t.source?Lh(t.source):[],a=i.length;for(let m=i.length-1;m>=0;--m){let y=i[m][1];if(y===""||y==="\r")a=m;else break}if(a===0){let m=r.chomp==="+"&&i.length>0?`
`.repeat(Math.max(1,i.length-1)):"",y=o+r.length;return t.source&&(y+=t.source.length),{value:m,type:s,comment:r.comment,range:[o,y,y]}}let l=t.indent+r.indent,c=t.offset+r.length,f=0;for(let m=0;m<a;++m){let[y,v]=i[m];if(v===""||v==="\r")r.indent===0&&y.length>l&&(l=y.length);else{y.length<l&&n(c+y.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),r.indent===0&&(l=y.length),f=m,l===0&&!e.atRoot&&n(c,"BAD_INDENT","Block scalar values in collections must be indented");break}c+=y.length+v.length+1}for(let m=i.length-1;m>=a;--m)i[m][0].length>l&&(a=m+1);let h="",d="",g=!1;for(let m=0;m<f;++m)h+=i[m][0].slice(l)+`
`;for(let m=f;m<a;++m){let[y,v]=i[m];c+=y.length+v.length+1;let S=v[v.length-1]==="\r";if(S&&(v=v.slice(0,-1)),v&&y.length<l){let x=`Block scalar lines must not be less indented than their ${r.indent?"explicit indentation indicator":"first line"}`;n(c-v.length-(S?2:1),"BAD_INDENT",x),y=""}s===ee.BLOCK_LITERAL?(h+=d+y.slice(l)+v,d=`
`):y.length>l||v[0]==="	"?(d===" "?d=`
`:!g&&d===`
`&&(d=`

`),h+=d+y.slice(l)+v,d=`
`,g=!0):v===""?d===`
`?h+=`
`:d=`
`:(h+=d+v,d=" ",g=!1)}switch(r.chomp){case"-":break;case"+":for(let m=a;m<i.length;++m)h+=`
`+i[m][0].slice(l);h[h.length-1]!==`
`&&(h+=`
`);break;default:h+=`
`}let b=o+r.length+t.source.length;return{value:h,type:s,comment:r.comment,range:[o,b,b]}}function $h({offset:e,props:t},n,o){if(t[0].type!=="block-scalar-header")return o(t[0],"IMPOSSIBLE","Block scalar header not found"),null;let{source:r}=t[0],s=r[0],i=0,a="",l=-1;for(let d=1;d<r.length;++d){let g=r[d];if(!a&&(g==="-"||g==="+"))a=g;else{let b=Number(g);!i&&b?i=b:l===-1&&(l=e+d)}}l!==-1&&o(l,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${r}`);let c=!1,f="",h=r.length;for(let d=1;d<t.length;++d){let g=t[d];switch(g.type){case"space":c=!0;case"newline":h+=g.source.length;break;case"comment":n&&!c&&o(g,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),h+=g.source.length,f=g.source.substring(1);break;case"error":o(g,"UNEXPECTED_TOKEN",g.message),h+=g.source.length;break;default:{let b=`Unexpected token in block scalar header: ${g.type}`;o(g,"UNEXPECTED_TOKEN",b);let m=g.source;m&&typeof m=="string"&&(h+=m.length)}}}return{mode:s,indent:i,chomp:a,comment:f,length:h}}function Lh(e){let t=e.split(/\n( *)/),n=t[0],o=n.match(/^( *)/),s=[o?.[1]?[o[1],n.slice(o[1].length)]:["",n]];for(let i=1;i<t.length;i+=2)s.push([t[i],t[i+1]]);return s}function xa(e,t,n){let{offset:o,type:r,source:s,end:i}=e,a,l,c=(d,g,b)=>n(o+d,g,b);switch(r){case"scalar":a=ee.PLAIN,l=Hh(s,c);break;case"single-quoted-scalar":a=ee.QUOTE_SINGLE,l=zh(s,c);break;case"double-quoted-scalar":a=ee.QUOTE_DOUBLE,l=Bh(s,c);break;default:return n(e,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${r}`),{value:"",type:null,comment:"",range:[o,o+s.length,o+s.length]}}let f=o+s.length,h=Lt(i,f,t,n);return{value:l,type:a,comment:h.comment,range:[o,f,h.offset]}}function Hh(e,t){let n="";switch(e[0]){case"	":n="a tab character";break;case",":n="flow indicator character ,";break;case"%":n="directive indicator character %";break;case"|":case">":{n=`block scalar indicator ${e[0]}`;break}case"@":case"`":{n=`reserved character ${e[0]}`;break}}return n&&t(0,"BAD_SCALAR_START",`Plain value cannot start with ${n}`),Hc(e)}function zh(e,t){return(e[e.length-1]!=="'"||e.length===1)&&t(e.length,"MISSING_CHAR","Missing closing 'quote"),Hc(e.slice(1,-1)).replace(/''/g,"'")}function Hc(e){let t=/(.*?)\r?\n/sy,n=t.exec(e);if(!n)return e;let o,r;try{o=new RegExp("(?<![ 	])[ 	]+$"),r=new RegExp("^[ 	]+|(?<![ 	])[ 	]+$","g")}catch{o=/[ \t]+$/,r=/^[ \t]+|[ \t]+$/g}let s=n[1].replace(o,""),i=" ",a=t.lastIndex;for(;n=t.exec(e);){let c=n[1].replace(r,"");c===""?i===`
`?s+=i:i=`
`:(s+=i+c,i=" "),a=t.lastIndex}let l=/[ \t]*(.*)/sy;return l.lastIndex=a,n=l.exec(e),s+i+(n?.[1]??"")}function Bh(e,t){let n="";for(let o=1;o<e.length-1;++o){let r=e[o];if(!(r==="\r"&&e[o+1]===`
`))if(r===`
`){let{fold:s,offset:i}=Vh(e,o);n+=s,o=i}else if(r==="\\"){let s=e[++o],i=Fh[s];if(i)n+=i;else if(s===`
`)for(s=e[o+1];s===" "||s==="	";)s=e[++o+1];else if(s==="\r"&&e[o+1]===`
`)for(s=e[++o+1];s===" "||s==="	";)s=e[++o+1];else if(s==="x"||s==="u"||s==="U"){let a=s==="x"?2:s==="u"?4:8;n+=Kh(e,o+1,a,t),o+=a}else{let a=e.substr(o-1,2);t(o-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),n+=a}}else if(r===" "||r==="	"){let s=o,i=e[o+1];for(;i===" "||i==="	";)i=e[++o+1];i!==`
`&&!(i==="\r"&&e[o+2]===`
`)&&(n+=o>s?e.slice(s,o+1):r)}else n+=r}return(e[e.length-1]!=='"'||e.length===1)&&t(e.length,"MISSING_CHAR",'Missing closing "quote'),n}function Vh(e,t){let n="",o=e[t+1];for(;(o===" "||o==="	"||o===`
`||o==="\r")&&!(o==="\r"&&e[t+2]!==`
`);)o===`
`&&(n+=`
`),t+=1,o=e[t+1];return n||(n=" "),{fold:n,offset:t}}var Fh={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"\x85",_:"\xA0",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function Kh(e,t,n,o){let r=e.substr(t,n),i=r.length===n&&/^[0-9a-fA-F]+$/.test(r)?parseInt(r,16):NaN;try{return String.fromCodePoint(i)}catch{let a=e.substr(t-2,n+2);return o(t-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),a}}function ka(e,t,n,o){let{value:r,type:s,comment:i,range:a}=t.type==="block-scalar"?va(e,t,o):xa(t,e.options.strict,o),l=n?e.directives.tagName(n.source,h=>o(n,"TAG_RESOLVE_FAILED",h)):null,c;e.options.stringKeys&&e.atKey?c=e.schema[ot]:l?c=qh(e.schema,r,l,n,o):t.type==="scalar"?c=jh(e,r,t,o):c=e.schema[ot];let f;try{let h=c.resolve(r,d=>o(n??t,"TAG_RESOLVE_FAILED",d),e.options);f=he(h)?h:new ee(h)}catch(h){let d=h instanceof Error?h.message:String(h);o(n??t,"TAG_RESOLVE_FAILED",d),f=new ee(r)}return f.range=a,f.source=r,s&&(f.type=s),l&&(f.tag=l),c.format&&(f.format=c.format),i&&(f.comment=i),f}function qh(e,t,n,o,r){if(n==="!")return e[ot];let s=[];for(let a of e.tags)if(!a.collection&&a.tag===n)if(a.default&&a.test)s.push(a);else return a;for(let a of s)if(a.test?.test(t))return a;let i=e.knownTags[n];return i&&!i.collection?(e.tags.push(Object.assign({},i,{default:!1,test:void 0})),i):(r(o,"TAG_RESOLVE_FAILED",`Unresolved tag: ${n}`,n!=="tag:yaml.org,2002:str"),e[ot])}function jh({atKey:e,directives:t,schema:n},o,r,s){let i=n.tags.find(a=>(a.default===!0||e&&a.default==="key")&&a.test?.test(o))||n[ot];if(n.compat){let a=n.compat.find(l=>l.default&&l.test?.test(o))??n[ot];if(i.tag!==a.tag){let l=t.tagString(i.tag),c=t.tagString(a.tag),f=`Value may be parsed as either ${l} or ${c}`;s(r,"TAG_RESOLVE_FAILED",f,!0)}}return i}function zc(e,t,n){if(t){n??(n=t.length);for(let o=n-1;o>=0;--o){let r=t[o];switch(r.type){case"space":case"comment":case"newline":e-=r.source.length;continue}for(r=t[++o];r?.type==="space";)e+=r.source.length,r=t[++o];break}}return e}var Uh={composeNode:Sa,composeEmptyNode:Rs};function Sa(e,t,n,o){let r=e.atKey,{spaceBefore:s,comment:i,anchor:a,tag:l}=n,c,f=!0;switch(t.type){case"alias":c=Yh(e,t,o),(a||l)&&o(t,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":c=ka(e,t,l,o),a&&(c.anchor=a.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{c=Lc(Uh,e,t,n,o),a&&(c.anchor=a.source.substring(1))}catch(h){let d=h instanceof Error?h.message:String(h);o(t,"RESOURCE_EXHAUSTION",d)}break;default:{let h=t.type==="error"?t.message:`Unsupported token (type: ${t.type})`;o(t,"UNEXPECTED_TOKEN",h),f=!1}}return c??(c=Rs(e,t.offset,void 0,null,n,o)),a&&c.anchor===""&&o(a,"BAD_ALIAS","Anchor cannot be an empty string"),r&&e.options.stringKeys&&(!he(c)||typeof c.value!="string"||c.tag&&c.tag!=="tag:yaml.org,2002:str")&&o(l??t,"NON_STRING_KEY","With stringKeys, all keys must be strings"),s&&(c.spaceBefore=!0),i&&(t.type==="scalar"&&t.source===""?c.comment=i:c.commentBefore=i),e.options.keepSourceTokens&&f&&(c.srcToken=t),c}function Rs(e,t,n,o,{spaceBefore:r,comment:s,anchor:i,tag:a,end:l},c){let f={type:"scalar",offset:zc(t,n,o),indent:-1,source:""},h=ka(e,f,a,c);return i&&(h.anchor=i.source.substring(1),h.anchor===""&&c(i,"BAD_ALIAS","Anchor cannot be an empty string")),r&&(h.spaceBefore=!0),s&&(h.comment=s,h.range[2]=l),h}function Yh({options:e},{offset:t,source:n,end:o},r){let s=new jt(n.substring(1));s.source===""&&r(t,"BAD_ALIAS","Alias cannot be an empty string"),s.source.endsWith(":")&&r(t+n.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);let i=t+n.length,a=Lt(o,i,e.strict,r);return s.range=[t,i,a.offset],a.comment&&(s.comment=a.comment),s}function Bc(e,t,{offset:n,start:o,value:r,end:s},i){let a=Object.assign({_directives:t},e),l=new sn(void 0,a),c={atKey:!1,atRoot:!0,directives:l.directives,options:l.options,schema:l.schema},f=$t(o,{indicator:"doc-start",next:r??s?.[0],offset:n,onError:i,parentIndent:0,startOnNewline:!0});f.found&&(l.directives.docStart=!0,r&&(r.type==="block-map"||r.type==="block-seq")&&!f.hasNewline&&i(f.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),l.contents=r?Sa(c,r,f,i):Rs(c,f.end,o,null,f,i);let h=l.contents.range[2],d=Lt(s,h,!1,i);return d.comment&&(l.comment=d.comment),l.range=[n,h,d.offset],l}function tr(e){if(typeof e=="number")return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:t,source:n}=e;return[t,t+(typeof n=="string"?n.length:1)]}function Vc(e){let t="",n=!1,o=!1;for(let r=0;r<e.length;++r){let s=e[r];switch(s[0]){case"#":t+=(t===""?"":o?`

`:`
`)+(s.substring(1)||" "),n=!0,o=!1;break;case"%":e[r+1]?.[0]!=="#"&&(r+=1),n=!1;break;default:n||(o=!0),n=!1}}return{comment:t,afterEmptyLine:o}}var nr=class{constructor(t={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(n,o,r,s)=>{let i=tr(n);s?this.warnings.push(new Qo(i,o,r)):this.errors.push(new Nt(i,o,r))},this.directives=new Pt({version:t.version||"1.2"}),this.options=t}decorate(t,n){let{comment:o,afterEmptyLine:r}=Vc(this.prelude);if(o){let s=t.contents;if(n)t.comment=t.comment?`${t.comment}
${o}`:o;else if(r||t.directives.docStart||!s)t.commentBefore=o;else if(ke(s)&&!s.flow&&s.items.length>0){let i=s.items[0];we(i)&&(i=i.key);let a=i.commentBefore;i.commentBefore=a?`${o}
${a}`:o}else{let i=s.commentBefore;s.commentBefore=i?`${o}
${i}`:o}}if(n){for(let s=0;s<this.errors.length;++s)t.errors.push(this.errors[s]);for(let s=0;s<this.warnings.length;++s)t.warnings.push(this.warnings[s])}else t.errors=this.errors,t.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:Vc(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(t,n=!1,o=-1){for(let r of t)yield*this.next(r);yield*this.end(n,o)}*next(t){switch(t.type){case"directive":this.directives.add(t.source,(n,o,r)=>{let s=tr(t);s[0]+=n,this.onError(s,"BAD_DIRECTIVE",o,r)}),this.prelude.push(t.source),this.atDirectives=!0;break;case"document":{let n=Bc(this.options,this.directives,t,this.onError);this.atDirectives&&!n.directives.docStart&&this.onError(t,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(n,!1),this.doc&&(yield this.doc),this.doc=n,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(t.source);break;case"error":{let n=t.source?`${t.message}: ${JSON.stringify(t.source)}`:t.message,o=new Nt(tr(t),"UNEXPECTED_TOKEN",n);this.atDirectives||!this.doc?this.errors.push(o):this.doc.errors.push(o);break}case"doc-end":{if(!this.doc){let o="Unexpected doc-end without preceding document";this.errors.push(new Nt(tr(t),"UNEXPECTED_TOKEN",o));break}this.doc.directives.docEnd=!0;let n=Lt(t.end,t.offset+t.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),n.comment){let o=this.doc.comment;this.doc.comment=o?`${o}
${n.comment}`:n.comment}this.doc.range[2]=n.offset;break}default:this.errors.push(new Nt(tr(t),"UNEXPECTED_TOKEN",`Unsupported token ${t.type}`))}}*end(t=!1,n=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(t){let o=Object.assign({_directives:this.directives},this.options),r=new sn(void 0,o);this.atDirectives&&this.onError(n,"MISSING_CHAR","Missing directives-end indicator line"),r.range=[0,n,n],this.decorate(r,!1),yield r}}};var Na=Symbol("break visit"),Wh=Symbol("skip children"),Fc=Symbol("remove item");function xn(e,t){"type"in e&&e.type==="document"&&(e={start:e.start,value:e.value}),Kc(Object.freeze([]),e,t)}xn.BREAK=Na;xn.SKIP=Wh;xn.REMOVE=Fc;xn.itemAtPath=(e,t)=>{let n=e;for(let[o,r]of t){let s=n?.[o];if(s&&"items"in s)n=s.items[r];else return}return n};xn.parentCollection=(e,t)=>{let n=xn.itemAtPath(e,t.slice(0,-1)),o=t[t.length-1][0],r=n?.[o];if(r&&"items"in r)return r;throw new Error("Parent collection not found")};function Kc(e,t,n){let o=n(t,e);if(typeof o=="symbol")return o;for(let r of["key","value"]){let s=t[r];if(s&&"items"in s){for(let i=0;i<s.items.length;++i){let a=Kc(Object.freeze(e.concat([[r,i]])),s.items[i],n);if(typeof a=="number")i=a-1;else{if(a===Na)return Na;a===Fc&&(s.items.splice(i,1),i-=1)}}typeof o=="function"&&r==="key"&&(o=o(t,e))}}return typeof o=="function"?o(t,e):o}var _a="\uFEFF",Ea="",Ca="",$s="";function qc(e){switch(e){case _a:return"byte-order-mark";case Ea:return"doc-mode";case Ca:return"flow-error-end";case $s:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(e[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function _t(e){switch(e){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}var jc=new Set("0123456789ABCDEFabcdef"),Gh=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),Ls=new Set(",[]{}"),Zh=new Set(` ,[]{}
\r	`),Ma=e=>!e||Zh.has(e),or=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(t,n=!1){if(t){if(typeof t!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+t:t,this.lineEndPos=null}this.atEnd=!n;let o=this.next??"stream";for(;o&&(n||this.hasChars(1));)o=yield*this.parseNext(o)}atLineEnd(){let t=this.pos,n=this.buffer[t];for(;n===" "||n==="	";)n=this.buffer[++t];return!n||n==="#"||n===`
`?!0:n==="\r"?this.buffer[t+1]===`
`:!1}charAt(t){return this.buffer[this.pos+t]}continueScalar(t){let n=this.buffer[t];if(this.indentNext>0){let o=0;for(;n===" ";)n=this.buffer[++o+t];if(n==="\r"){let r=this.buffer[o+t+1];if(r===`
`||!r&&!this.atEnd)return t+o+1}return n===`
`||o>=this.indentNext||!n&&!this.atEnd?t+o:-1}if(n==="-"||n==="."){let o=this.buffer.substr(t,3);if((o==="---"||o==="...")&&_t(this.buffer[t+3]))return-1}return t}getLine(){let t=this.lineEndPos;return(typeof t!="number"||t!==-1&&t<this.pos)&&(t=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=t),t===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[t-1]==="\r"&&(t-=1),this.buffer.substring(this.pos,t))}hasChars(t){return this.pos+t<=this.buffer.length}setNext(t){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=t,null}peek(t){return this.buffer.substr(this.pos,t)}*parseNext(t){switch(t){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let t=this.getLine();if(t===null)return this.setNext("stream");if(t[0]===_a&&(yield*this.pushCount(1),t=t.substring(1)),t[0]==="%"){let n=t.length,o=t.indexOf("#");for(;o!==-1;){let s=t[o-1];if(s===" "||s==="	"){n=o-1;break}else o=t.indexOf("#",o+1)}for(;;){let s=t[n-1];if(s===" "||s==="	")n-=1;else break}let r=(yield*this.pushCount(n))+(yield*this.pushSpaces(!0));return yield*this.pushCount(t.length-r),this.pushNewline(),"stream"}if(this.atLineEnd()){let n=yield*this.pushSpaces(!0);return yield*this.pushCount(t.length-n),yield*this.pushNewline(),"stream"}return yield Ea,yield*this.parseLineStart()}*parseLineStart(){let t=this.charAt(0);if(!t&&!this.atEnd)return this.setNext("line-start");if(t==="-"||t==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");let n=this.peek(3);if((n==="---"||n==="...")&&_t(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,n==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!_t(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[t,n]=this.peek(2);if(!n&&!this.atEnd)return this.setNext("block-start");if((t==="-"||t==="?"||t===":")&&_t(n)){let o=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=o,"block-start"}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);let t=this.getLine();if(t===null)return this.setNext("doc");let n=yield*this.pushIndicators();switch(t[n]){case"#":yield*this.pushCount(t.length-n);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(Ma),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return n+=yield*this.parseBlockScalarHeader(),n+=yield*this.pushSpaces(!0),yield*this.pushCount(t.length-n),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let t,n,o=-1;do t=yield*this.pushNewline(),t>0?(n=yield*this.pushSpaces(!1),this.indentValue=o=n):n=0,n+=yield*this.pushSpaces(!0);while(t+n>0);let r=this.getLine();if(r===null)return this.setNext("flow");if((o!==-1&&o<this.indentNext&&r[0]!=="#"||o===0&&(r.startsWith("---")||r.startsWith("..."))&&_t(r[3]))&&!(o===this.indentNext-1&&this.flowLevel===1&&(r[0]==="]"||r[0]==="}")))return this.flowLevel=0,yield Ca,yield*this.parseLineStart();let s=0;for(;r[s]===",";)s+=yield*this.pushCount(1),s+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(s+=yield*this.pushIndicators(),r[s]){case void 0:return"flow";case"#":return yield*this.pushCount(r.length-s),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(Ma),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{let i=this.charAt(1);if(this.flowKey||_t(i)||i===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let t=this.charAt(0),n=this.buffer.indexOf(t,this.pos+1);if(t==="'")for(;n!==-1&&this.buffer[n+1]==="'";)n=this.buffer.indexOf("'",n+2);else for(;n!==-1;){let s=0;for(;this.buffer[n-1-s]==="\\";)s+=1;if(s%2===0)break;n=this.buffer.indexOf('"',n+1)}let o=this.buffer.substring(0,n),r=o.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){let s=this.continueScalar(r+1);if(s===-1)break;r=o.indexOf(`
`,s)}r!==-1&&(n=r-(o[r-1]==="\r"?2:1))}if(n===-1){if(!this.atEnd)return this.setNext("quoted-scalar");n=this.buffer.length}return yield*this.pushToIndex(n+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let t=this.pos;for(;;){let n=this.buffer[++t];if(n==="+")this.blockScalarKeep=!0;else if(n>"0"&&n<="9")this.blockScalarIndent=Number(n)-1;else if(n!=="-")break}return yield*this.pushUntil(n=>_t(n)||n==="#")}*parseBlockScalar(){let t=this.pos-1,n=0,o;e:for(let s=this.pos;o=this.buffer[s];++s)switch(o){case" ":n+=1;break;case`
`:t=s,n=0;break;case"\r":{let i=this.buffer[s+1];if(!i&&!this.atEnd)return this.setNext("block-scalar");if(i===`
`)break}default:break e}if(!o&&!this.atEnd)return this.setNext("block-scalar");if(n>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=n:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let s=this.continueScalar(t+1);if(s===-1)break;t=this.buffer.indexOf(`
`,s)}while(t!==-1);if(t===-1){if(!this.atEnd)return this.setNext("block-scalar");t=this.buffer.length}}let r=t+1;for(o=this.buffer[r];o===" ";)o=this.buffer[++r];if(o==="	"){for(;o==="	"||o===" "||o==="\r"||o===`
`;)o=this.buffer[++r];t=r-1}else if(!this.blockScalarKeep)do{let s=t-1,i=this.buffer[s];i==="\r"&&(i=this.buffer[--s]);let a=s;for(;i===" ";)i=this.buffer[--s];if(i===`
`&&s>=this.pos&&s+1+n>a)t=s;else break}while(!0);return yield $s,yield*this.pushToIndex(t+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let t=this.flowLevel>0,n=this.pos-1,o=this.pos-1,r;for(;r=this.buffer[++o];)if(r===":"){let s=this.buffer[o+1];if(_t(s)||t&&Ls.has(s))break;n=o}else if(_t(r)){let s=this.buffer[o+1];if(r==="\r"&&(s===`
`?(o+=1,r=`
`,s=this.buffer[o+1]):n=o),s==="#"||t&&Ls.has(s))break;if(r===`
`){let i=this.continueScalar(o+1);if(i===-1)break;o=Math.max(o,i-2)}}else{if(t&&Ls.has(r))break;n=o}return!r&&!this.atEnd?this.setNext("plain-scalar"):(yield $s,yield*this.pushToIndex(n+1,!0),t?"flow":"doc")}*pushCount(t){return t>0?(yield this.buffer.substr(this.pos,t),this.pos+=t,t):0}*pushToIndex(t,n){let o=this.buffer.slice(this.pos,t);return o?(yield o,this.pos+=o.length,o.length):(n&&(yield""),0)}*pushIndicators(){let t=0;e:for(;;){switch(this.charAt(0)){case"!":t+=yield*this.pushTag(),t+=yield*this.pushSpaces(!0);continue e;case"&":t+=yield*this.pushUntil(Ma),t+=yield*this.pushSpaces(!0);continue e;case"-":case"?":case":":{let n=this.flowLevel>0,o=this.charAt(1);if(_t(o)||n&&Ls.has(o)){n?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,t+=yield*this.pushCount(1),t+=yield*this.pushSpaces(!0);continue e}}}break e}return t}*pushTag(){if(this.charAt(1)==="<"){let t=this.pos+2,n=this.buffer[t];for(;!_t(n)&&n!==">";)n=this.buffer[++t];return yield*this.pushToIndex(n===">"?t+1:t,!1)}else{let t=this.pos+1,n=this.buffer[t];for(;n;)if(Gh.has(n))n=this.buffer[++t];else if(n==="%"&&jc.has(this.buffer[t+1])&&jc.has(this.buffer[t+2]))n=this.buffer[t+=3];else break;return yield*this.pushToIndex(t,!1)}}*pushNewline(){let t=this.buffer[this.pos];return t===`
`?yield*this.pushCount(1):t==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(t){let n=this.pos-1,o;do o=this.buffer[++n];while(o===" "||t&&o==="	");let r=n-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=n),r}*pushUntil(t){let n=this.pos,o=this.buffer[n];for(;!t(o);)o=this.buffer[++n];return yield*this.pushToIndex(n,!1)}};var rr=class{constructor(){this.lineStarts=[],this.addNewLine=t=>this.lineStarts.push(t),this.linePos=t=>{let n=0,o=this.lineStarts.length;for(;n<o;){let s=n+o>>1;this.lineStarts[s]<t?n=s+1:o=s}if(this.lineStarts[n]===t)return{line:n+1,col:1};if(n===0)return{line:0,col:t};let r=this.lineStarts[n-1];return{line:n,col:t-r+1}}}};function ln(e,t){for(let n=0;n<e.length;++n)if(e[n].type===t)return!0;return!1}function Uc(e){for(let t=0;t<e.length;++t)switch(e[t].type){case"space":case"comment":case"newline":break;default:return t}return-1}function Wc(e){switch(e?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function Hs(e){switch(e.type){case"document":return e.start;case"block-map":{let t=e.items[e.items.length-1];return t.sep??t.start}case"block-seq":return e.items[e.items.length-1].start;default:return[]}}function Qn(e){if(e.length===0)return[];let t=e.length;e:for(;--t>=0;)switch(e[t].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;e[++t]?.type==="space";);return e.splice(t,e.length)}function zs(e,t){if(t.length<1e5)Array.prototype.push.apply(e,t);else for(let n=0;n<t.length;++n)e.push(t[n])}function Yc(e){if(e.start.type==="flow-seq-start")for(let t of e.items)t.sep&&!t.value&&!ln(t.start,"explicit-key-ind")&&!ln(t.sep,"map-value-ind")&&(t.key&&(t.value=t.key),delete t.key,Wc(t.value)?t.value.end?zs(t.value.end,t.sep):t.value.end=t.sep:zs(t.start,t.sep),delete t.sep)}var sr=class{constructor(t){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new or,this.onNewLine=t}*parse(t,n=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let o of this.lexer.lex(t,n))yield*this.next(o);n||(yield*this.end())}*next(t){if(this.source=t,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=t.length;return}let n=qc(t);if(n)if(n==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=n,yield*this.step(),n){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+t.length);break;case"space":this.atNewLine&&t[0]===" "&&(this.indent+=t.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=t.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=t.length}else{let o=`Not a YAML token: ${t}`;yield*this.pop({type:"error",offset:this.offset,message:o,source:t}),this.offset+=t.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let t=this.peek(1);if(this.type==="doc-end"&&t?.type!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!t)return yield*this.stream();switch(t.type){case"document":return yield*this.document(t);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(t);case"block-scalar":return yield*this.blockScalar(t);case"block-map":return yield*this.blockMap(t);case"block-seq":return yield*this.blockSequence(t);case"flow-collection":return yield*this.flowCollection(t);case"doc-end":return yield*this.documentEnd(t)}yield*this.pop()}peek(t){return this.stack[this.stack.length-t]}*pop(t){let n=t??this.stack.pop();if(!n)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield n;else{let o=this.peek(1);switch(n.type==="block-scalar"?n.indent="indent"in o?o.indent:0:n.type==="flow-collection"&&o.type==="document"&&(n.indent=0),n.type==="flow-collection"&&Yc(n),o.type){case"document":o.value=n;break;case"block-scalar":o.props.push(n);break;case"block-map":{let r=o.items[o.items.length-1];if(r.value){o.items.push({start:[],key:n,sep:[]}),this.onKeyLine=!0;return}else if(r.sep)r.value=n;else{Object.assign(r,{key:n,sep:[]}),this.onKeyLine=!r.explicitKey;return}break}case"block-seq":{let r=o.items[o.items.length-1];r.value?o.items.push({start:[],value:n}):r.value=n;break}case"flow-collection":{let r=o.items[o.items.length-1];!r||r.value?o.items.push({start:[],key:n,sep:[]}):r.sep?r.value=n:Object.assign(r,{key:n,sep:[]});return}default:yield*this.pop(),yield*this.pop(n)}if((o.type==="document"||o.type==="block-map"||o.type==="block-seq")&&(n.type==="block-map"||n.type==="block-seq")){let r=n.items[n.items.length-1];r&&!r.sep&&!r.value&&r.start.length>0&&Uc(r.start)===-1&&(n.indent===0||r.start.every(s=>s.type!=="comment"||s.indent<n.indent))&&(o.type==="document"?o.end=r.start:o.items.push({start:r.start}),n.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{let t={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&t.start.push(this.sourceToken),this.stack.push(t);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(t){if(t.value)return yield*this.lineEnd(t);switch(this.type){case"doc-start":{Uc(t.start)!==-1?(yield*this.pop(),yield*this.step()):t.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":t.start.push(this.sourceToken);return}let n=this.startBlockValue(t);n?this.stack.push(n):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(t){if(this.type==="map-value-ind"){let n=Hs(this.peek(2)),o=Qn(n),r;t.end?(r=t.end,r.push(this.sourceToken),delete t.end):r=[this.sourceToken];let s={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:o,key:t,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=s}else yield*this.lineEnd(t)}*blockScalar(t){switch(this.type){case"space":case"comment":case"newline":t.props.push(this.sourceToken);return;case"scalar":if(t.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,n.value){let o="end"in n.value?n.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else if(n.sep)n.sep.push(this.sourceToken);else{if(this.atIndentedComment(n.start,t.indent)){let r=t.items[t.items.length-2]?.value?.end;if(Array.isArray(r)){zs(r,n.start),r.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return}if(this.indent>=t.indent){let o=!this.onKeyLine&&this.indent===t.indent,r=o&&(n.sep||n.explicitKey)&&this.type!=="seq-item-ind",s=[];if(r&&n.sep&&!n.value){let i=[];for(let a=0;a<n.sep.length;++a){let l=n.sep[a];switch(l.type){case"newline":i.push(a);break;case"space":break;case"comment":l.indent>t.indent&&(i.length=0);break;default:i.length=0}}i.length>=2&&(s=n.sep.splice(i[1]))}switch(this.type){case"anchor":case"tag":r||n.value?(s.push(this.sourceToken),t.items.push({start:s}),this.onKeyLine=!0):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"explicit-key-ind":!n.sep&&!n.explicitKey?(n.start.push(this.sourceToken),n.explicitKey=!0):r||n.value?(s.push(this.sourceToken),t.items.push({start:s,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(n.explicitKey)if(n.sep)if(n.value)t.items.push({start:[],key:null,sep:[this.sourceToken]});else if(ln(n.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:null,sep:[this.sourceToken]}]});else if(Wc(n.key)&&!ln(n.sep,"newline")){let i=Qn(n.start),a=n.key,l=n.sep;l.push(this.sourceToken),delete n.key,delete n.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:a,sep:l}]})}else s.length>0?n.sep=n.sep.concat(s,this.sourceToken):n.sep.push(this.sourceToken);else if(ln(n.start,"newline"))Object.assign(n,{key:null,sep:[this.sourceToken]});else{let i=Qn(n.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]})}else n.sep?n.value||r?t.items.push({start:s,key:null,sep:[this.sourceToken]}):ln(n.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let i=this.flowScalar(this.type);r||n.value?(t.items.push({start:s,key:i,sep:[]}),this.onKeyLine=!0):n.sep?this.stack.push(i):(Object.assign(n,{key:i,sep:[]}),this.onKeyLine=!0);return}default:{let i=this.startBlockValue(t);if(i){if(i.type==="block-seq"){if(!n.explicitKey&&n.sep&&!ln(n.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else o&&t.items.push({start:s});this.stack.push(i);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(n.value){let o="end"in n.value?n.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(n.start,t.indent)){let r=t.items[t.items.length-2]?.value?.end;if(Array.isArray(r)){zs(r,n.start),r.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return;case"anchor":case"tag":if(n.value||this.indent<=t.indent)break;n.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==t.indent)break;n.value||ln(n.start,"seq-item-ind")?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return}if(this.indent>t.indent){let o=this.startBlockValue(t);if(o){this.stack.push(o);return}}yield*this.pop(),yield*this.step()}*flowCollection(t){let n=t.items[t.items.length-1];if(this.type==="flow-error-end"){let o;do yield*this.pop(),o=this.peek(1);while(o?.type==="flow-collection")}else if(t.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!n||n.sep?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return;case"map-value-ind":!n||n.value?t.items.push({start:[],key:null,sep:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!n||n.value?t.items.push({start:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let r=this.flowScalar(this.type);!n||n.value?t.items.push({start:[],key:r,sep:[]}):n.sep?this.stack.push(r):Object.assign(n,{key:r,sep:[]});return}case"flow-map-end":case"flow-seq-end":t.end.push(this.sourceToken);return}let o=this.startBlockValue(t);o?this.stack.push(o):(yield*this.pop(),yield*this.step())}else{let o=this.peek(2);if(o.type==="block-map"&&(this.type==="map-value-ind"&&o.indent===t.indent||this.type==="newline"&&!o.items[o.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&o.type!=="flow-collection"){let r=Hs(o),s=Qn(r);Yc(t);let i=t.end.splice(1,t.end.length);i.push(this.sourceToken);let a={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:s,key:t,sep:i}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=a}else yield*this.lineEnd(t)}}flowScalar(t){if(this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}return{type:t,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(t){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;let n=Hs(t),o=Qn(n);return o.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;let n=Hs(t),o=Qn(n);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(t,n){return this.type!=="comment"||this.indent<=n?!1:t.every(o=>o.type==="newline"||o.type==="space")}*documentEnd(t){this.type!=="doc-mode"&&(t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(t){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function Jh(e){let t=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||t&&new rr||null,prettyErrors:t}}function Xc(e,t={}){let{lineCounter:n,prettyErrors:o}=Jh(t),r=new sr(n?.addNewLine),s=new nr(t),i=null;for(let a of s.compose(r.parse(e),!0,e.length))if(!i)i=a;else if(i.options.logLevel!=="silent"){i.errors.push(new Nt(a.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return o&&n&&(i.errors.forEach(ga(e,n)),i.warnings.forEach(ga(e,n))),i}function Aa(e,t,n){let o;typeof t=="function"?o=t:n===void 0&&t&&typeof t=="object"&&(n=t);let r=Xc(e,n);if(!r)return null;if(r.warnings.forEach(s=>gs(r.options.logLevel,s)),r.errors.length>0){if(r.options.logLevel!=="silent")throw r.errors[0];r.errors=[]}return r.toJS(Object.assign({reviver:o},n))}var $=require("react/jsx-runtime"),R=require("react");function De(e){if(typeof e=="string"||typeof e=="number")return""+e;let t="";if(Array.isArray(e))for(let n=0,o;n<e.length;n++)(o=De(e[n]))!==""&&(t+=(t&&" ")+o);else for(let n in e)e[n]&&(t+=(t&&" ")+n);return t}var em={value:()=>{}};function kn(){for(var e=0,t=arguments.length,n={},o;e<t;++e){if(!(o=arguments[e]+"")||o in n||/[\s.]/.test(o))throw new Error("illegal type: "+o);n[o]=[]}return new Bs(n)}function Bs(e){this._=e}function tm(e,t){return e.trim().split(/^|\s+/).map(function(n){var o="",r=n.indexOf(".");if(r>=0&&(o=n.slice(r+1),n=n.slice(0,r)),n&&!t.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:o}})}Bs.prototype=kn.prototype={constructor:Bs,on:function(e,t){var n=this._,o=tm(e+"",n),r,s=-1,i=o.length;if(arguments.length<2){for(;++s<i;)if((r=(e=o[s]).type)&&(r=nm(n[r],e.name)))return r;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++s<i;)if(r=(e=o[s]).type)n[r]=Gc(n[r],e.name,t);else if(t==null)for(r in n)n[r]=Gc(n[r],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new Bs(e)},call:function(e,t){if((r=arguments.length-2)>0)for(var n=new Array(r),o=0,r,s;o<r;++o)n[o]=arguments[o+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(s=this._[e],o=0,r=s.length;o<r;++o)s[o].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var o=this._[e],r=0,s=o.length;r<s;++r)o[r].value.apply(t,n)}};function nm(e,t){for(var n=0,o=e.length,r;n<o;++n)if((r=e[n]).name===t)return r.value}function Gc(e,t,n){for(var o=0,r=e.length;o<r;++o)if(e[o].name===t){e[o]=em,e=e.slice(0,o).concat(e.slice(o+1));break}return n!=null&&e.push({name:t,value:n}),e}var Ta="http://www.w3.org/1999/xhtml",Zc={svg:"http://www.w3.org/2000/svg",xhtml:Ta,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function ir(e){var t=e+="",n=t.indexOf(":");return n>=0&&(t=e.slice(0,n))!=="xmlns"&&(e=e.slice(n+1)),Zc.hasOwnProperty(t)?{space:Zc[t],local:e}:e}function om(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===Ta&&t.documentElement.namespaceURI===Ta?t.createElement(e):t.createElementNS(n,e)}}function rm(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function Jc(e){var t=ir(e);return(t.local?rm:om)(t)}function sm(){}function Fs(e){return e==null?sm:function(){return this.querySelector(e)}}function im(e){typeof e!="function"&&(e=Fs(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var s=t[r],i=s.length,a=o[r]=new Array(i),l,c,f=0;f<i;++f)(l=s[f])&&(c=e.call(l,l.__data__,f,s))&&("__data__"in l&&(c.__data__=l.__data__),a[f]=c);return new rt(o,this._parents)}function am(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function lm(){return[]}function Da(e){return e==null?lm:function(){return this.querySelectorAll(e)}}function cm(e){return function(){return am(e.apply(this,arguments))}}function um(e){typeof e=="function"?e=cm(e):e=Da(e);for(var t=this._groups,n=t.length,o=[],r=[],s=0;s<n;++s)for(var i=t[s],a=i.length,l,c=0;c<a;++c)(l=i[c])&&(o.push(e.call(l,l.__data__,c,i)),r.push(l));return new rt(o,r)}function Oa(e){return function(){return this.matches(e)}}function Qc(e){return function(t){return t.matches(e)}}var dm=Array.prototype.find;function fm(e){return function(){return dm.call(this.children,e)}}function pm(){return this.firstElementChild}function hm(e){return this.select(e==null?pm:fm(typeof e=="function"?e:Qc(e)))}var mm=Array.prototype.filter;function gm(){return Array.from(this.children)}function wm(e){return function(){return mm.call(this.children,e)}}function ym(e){return this.selectAll(e==null?gm:wm(typeof e=="function"?e:Qc(e)))}function bm(e){typeof e!="function"&&(e=Oa(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var s=t[r],i=s.length,a=o[r]=[],l,c=0;c<i;++c)(l=s[c])&&e.call(l,l.__data__,c,s)&&a.push(l);return new rt(o,this._parents)}function eu(e){return new Array(e.length)}function vm(){return new rt(this._enter||this._groups.map(eu),this._parents)}function Vs(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}Vs.prototype={constructor:Vs,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function xm(e){return function(){return e}}function km(e,t,n,o,r,s){for(var i=0,a,l=t.length,c=s.length;i<c;++i)(a=t[i])?(a.__data__=s[i],o[i]=a):n[i]=new Vs(e,s[i]);for(;i<l;++i)(a=t[i])&&(r[i]=a)}function Sm(e,t,n,o,r,s,i){var a,l,c=new Map,f=t.length,h=s.length,d=new Array(f),g;for(a=0;a<f;++a)(l=t[a])&&(d[a]=g=i.call(l,l.__data__,a,t)+"",c.has(g)?r[a]=l:c.set(g,l));for(a=0;a<h;++a)g=i.call(e,s[a],a,s)+"",(l=c.get(g))?(o[a]=l,l.__data__=s[a],c.delete(g)):n[a]=new Vs(e,s[a]);for(a=0;a<f;++a)(l=t[a])&&c.get(d[a])===l&&(r[a]=l)}function Nm(e){return e.__data__}function _m(e,t){if(!arguments.length)return Array.from(this,Nm);var n=t?Sm:km,o=this._parents,r=this._groups;typeof e!="function"&&(e=xm(e));for(var s=r.length,i=new Array(s),a=new Array(s),l=new Array(s),c=0;c<s;++c){var f=o[c],h=r[c],d=h.length,g=Em(e.call(f,f&&f.__data__,c,o)),b=g.length,m=a[c]=new Array(b),y=i[c]=new Array(b),v=l[c]=new Array(d);n(f,h,m,y,v,g,t);for(var S=0,w=0,x,E;S<b;++S)if(x=m[S]){for(S>=w&&(w=S+1);!(E=y[w])&&++w<b;);x._next=E||null}}return i=new rt(i,o),i._enter=a,i._exit=l,i}function Em(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function Cm(){return new rt(this._exit||this._groups.map(eu),this._parents)}function Mm(e,t,n){var o=this.enter(),r=this,s=this.exit();return typeof e=="function"?(o=e(o),o&&(o=o.selection())):o=o.append(e+""),t!=null&&(r=t(r),r&&(r=r.selection())),n==null?s.remove():n(s),o&&r?o.merge(r).order():r}function Am(e){for(var t=e.selection?e.selection():e,n=this._groups,o=t._groups,r=n.length,s=o.length,i=Math.min(r,s),a=new Array(r),l=0;l<i;++l)for(var c=n[l],f=o[l],h=c.length,d=a[l]=new Array(h),g,b=0;b<h;++b)(g=c[b]||f[b])&&(d[b]=g);for(;l<r;++l)a[l]=n[l];return new rt(a,this._parents)}function Tm(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var o=e[t],r=o.length-1,s=o[r],i;--r>=0;)(i=o[r])&&(s&&i.compareDocumentPosition(s)^4&&s.parentNode.insertBefore(i,s),s=i);return this}function Im(e){e||(e=Dm);function t(h,d){return h&&d?e(h.__data__,d.__data__):!h-!d}for(var n=this._groups,o=n.length,r=new Array(o),s=0;s<o;++s){for(var i=n[s],a=i.length,l=r[s]=new Array(a),c,f=0;f<a;++f)(c=i[f])&&(l[f]=c);l.sort(t)}return new rt(r,this._parents).order()}function Dm(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function Om(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function Pm(){return Array.from(this)}function Rm(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,s=o.length;r<s;++r){var i=o[r];if(i)return i}return null}function $m(){let e=0;for(let t of this)++e;return e}function Lm(){return!this.node()}function Hm(e){for(var t=this._groups,n=0,o=t.length;n<o;++n)for(var r=t[n],s=0,i=r.length,a;s<i;++s)(a=r[s])&&e.call(a,a.__data__,s,r);return this}function zm(e){return function(){this.removeAttribute(e)}}function Bm(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Vm(e,t){return function(){this.setAttribute(e,t)}}function Fm(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function Km(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function qm(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function jm(e,t){var n=ir(e);if(arguments.length<2){var o=this.node();return n.local?o.getAttributeNS(n.space,n.local):o.getAttribute(n)}return this.each((t==null?n.local?Bm:zm:typeof t=="function"?n.local?qm:Km:n.local?Fm:Vm)(n,t))}function tu(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function Um(e){return function(){this.style.removeProperty(e)}}function Ym(e,t,n){return function(){this.style.setProperty(e,t,n)}}function Wm(e,t,n){return function(){var o=t.apply(this,arguments);o==null?this.style.removeProperty(e):this.style.setProperty(e,o,n)}}function Xm(e,t,n){return arguments.length>1?this.each((t==null?Um:typeof t=="function"?Wm:Ym)(e,t,n??"")):Sn(this.node(),e)}function Sn(e,t){return e.style.getPropertyValue(t)||tu(e).getComputedStyle(e,null).getPropertyValue(t)}function Gm(e){return function(){delete this[e]}}function Zm(e,t){return function(){this[e]=t}}function Jm(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function Qm(e,t){return arguments.length>1?this.each((t==null?Gm:typeof t=="function"?Jm:Zm)(e,t)):this.node()[e]}function nu(e){return e.trim().split(/^|\s+/)}function Pa(e){return e.classList||new ou(e)}function ou(e){this._node=e,this._names=nu(e.getAttribute("class")||"")}ou.prototype={add:function(e){var t=this._names.indexOf(e);t<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function ru(e,t){for(var n=Pa(e),o=-1,r=t.length;++o<r;)n.add(t[o])}function su(e,t){for(var n=Pa(e),o=-1,r=t.length;++o<r;)n.remove(t[o])}function eg(e){return function(){ru(this,e)}}function tg(e){return function(){su(this,e)}}function ng(e,t){return function(){(t.apply(this,arguments)?ru:su)(this,e)}}function og(e,t){var n=nu(e+"");if(arguments.length<2){for(var o=Pa(this.node()),r=-1,s=n.length;++r<s;)if(!o.contains(n[r]))return!1;return!0}return this.each((typeof t=="function"?ng:t?eg:tg)(n,t))}function rg(){this.textContent=""}function sg(e){return function(){this.textContent=e}}function ig(e){return function(){var t=e.apply(this,arguments);this.textContent=t??""}}function ag(e){return arguments.length?this.each(e==null?rg:(typeof e=="function"?ig:sg)(e)):this.node().textContent}function lg(){this.innerHTML=""}function cg(e){return function(){this.innerHTML=e}}function ug(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??""}}function dg(e){return arguments.length?this.each(e==null?lg:(typeof e=="function"?ug:cg)(e)):this.node().innerHTML}function fg(){this.nextSibling&&this.parentNode.appendChild(this)}function pg(){return this.each(fg)}function hg(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function mg(){return this.each(hg)}function gg(e){var t=typeof e=="function"?e:Jc(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function wg(){return null}function yg(e,t){var n=typeof e=="function"?e:Jc(e),o=t==null?wg:typeof t=="function"?t:Fs(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),o.apply(this,arguments)||null)})}function bg(){var e=this.parentNode;e&&e.removeChild(this)}function vg(){return this.each(bg)}function xg(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function kg(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Sg(e){return this.select(e?kg:xg)}function Ng(e){return arguments.length?this.property("__data__",e):this.node().__data__}function _g(e){return function(t){e.call(this,t,this.__data__)}}function Eg(e){return e.trim().split(/^|\s+/).map(function(t){var n="",o=t.indexOf(".");return o>=0&&(n=t.slice(o+1),t=t.slice(0,o)),{type:t,name:n}})}function Cg(e){return function(){var t=this.__on;if(t){for(var n=0,o=-1,r=t.length,s;n<r;++n)s=t[n],(!e.type||s.type===e.type)&&s.name===e.name?this.removeEventListener(s.type,s.listener,s.options):t[++o]=s;++o?t.length=o:delete this.__on}}}function Mg(e,t,n){return function(){var o=this.__on,r,s=_g(t);if(o){for(var i=0,a=o.length;i<a;++i)if((r=o[i]).type===e.type&&r.name===e.name){this.removeEventListener(r.type,r.listener,r.options),this.addEventListener(r.type,r.listener=s,r.options=n),r.value=t;return}}this.addEventListener(e.type,s,n),r={type:e.type,name:e.name,value:t,listener:s,options:n},o?o.push(r):this.__on=[r]}}function Ag(e,t,n){var o=Eg(e+""),r,s=o.length,i;if(arguments.length<2){var a=this.node().__on;if(a){for(var l=0,c=a.length,f;l<c;++l)for(r=0,f=a[l];r<s;++r)if((i=o[r]).type===f.type&&i.name===f.name)return f.value}return}for(a=t?Mg:Cg,r=0;r<s;++r)this.each(a(o[r],t,n));return this}function iu(e,t,n){var o=tu(e),r=o.CustomEvent;typeof r=="function"?r=new r(t,n):(r=o.document.createEvent("Event"),n?(r.initEvent(t,n.bubbles,n.cancelable),r.detail=n.detail):r.initEvent(t,!1,!1)),e.dispatchEvent(r)}function Tg(e,t){return function(){return iu(this,e,t)}}function Ig(e,t){return function(){return iu(this,e,t.apply(this,arguments))}}function Dg(e,t){return this.each((typeof t=="function"?Ig:Tg)(e,t))}function*Og(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,s=o.length,i;r<s;++r)(i=o[r])&&(yield i)}var au=[null];function rt(e,t){this._groups=e,this._parents=t}function Nn(){return new rt([[document.documentElement]],au)}function Pg(){return this}rt.prototype=Nn.prototype={constructor:rt,select:im,selectAll:um,selectChild:hm,selectChildren:ym,filter:bm,data:_m,enter:vm,exit:Cm,join:Mm,merge:Am,selection:Pg,order:Tm,sort:Im,call:Om,nodes:Pm,node:Rm,size:$m,empty:Lm,each:Hm,attr:jm,style:Xm,property:Qm,classed:og,text:ag,html:dg,raise:pg,lower:mg,append:gg,insert:yg,remove:vg,clone:Sg,datum:Ng,on:Ag,dispatch:Dg,[Symbol.iterator]:Og};function Ue(e){return typeof e=="string"?new rt([[document.querySelector(e)]],[document.documentElement]):new rt([[e]],au)}var Rg=0;function $g(){return new Ia}function Ia(){this._="@"+(++Rg).toString(36)}Ia.prototype=$g.prototype={constructor:Ia,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function Lg(e){let t;for(;t=e.sourceEvent;)e=t;return e}function Qe(e,t){if(e=Lg(e),t===void 0&&(t=e.currentTarget),t){var n=t.ownerSVGElement||t;if(n.createSVGPoint){var o=n.createSVGPoint();return o.x=e.clientX,o.y=e.clientY,o=o.matrixTransform(t.getScreenCTM().inverse()),[o.x,o.y]}if(t.getBoundingClientRect){var r=t.getBoundingClientRect();return[e.clientX-r.left-t.clientLeft,e.clientY-r.top-t.clientTop]}}return[e.pageX,e.pageY]}var Hg={passive:!1},ar={capture:!0,passive:!1};function Ra(e){e.stopImmediatePropagation()}function eo(e){e.preventDefault(),e.stopImmediatePropagation()}function La(e){var t=e.document.documentElement,n=Ue(e).on("dragstart.drag",eo,ar);"onselectstart"in t?n.on("selectstart.drag",eo,ar):(t.__noselect=t.style.MozUserSelect,t.style.MozUserSelect="none")}function Ha(e,t){var n=e.document.documentElement,o=Ue(e).on("dragstart.drag",null);t&&(o.on("click.drag",eo,ar),setTimeout(function(){o.on("click.drag",null)},0)),"onselectstart"in n?o.on("selectstart.drag",null):(n.style.MozUserSelect=n.__noselect,delete n.__noselect)}var Ks=e=>()=>e;function $a(e,{sourceEvent:t,subject:n,target:o,identifier:r,active:s,x:i,y:a,dx:l,dy:c,dispatch:f}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},subject:{value:n,enumerable:!0,configurable:!0},target:{value:o,enumerable:!0,configurable:!0},identifier:{value:r,enumerable:!0,configurable:!0},active:{value:s,enumerable:!0,configurable:!0},x:{value:i,enumerable:!0,configurable:!0},y:{value:a,enumerable:!0,configurable:!0},dx:{value:l,enumerable:!0,configurable:!0},dy:{value:c,enumerable:!0,configurable:!0},_:{value:f}})}$a.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function zg(e){return!e.ctrlKey&&!e.button}function Bg(){return this.parentNode}function Vg(e,t){return t??{x:e.x,y:e.y}}function Fg(){return navigator.maxTouchPoints||"ontouchstart"in this}function za(){var e=zg,t=Bg,n=Vg,o=Fg,r={},s=kn("start","drag","end"),i=0,a,l,c,f,h=0;function d(x){x.on("mousedown.drag",g).filter(o).on("touchstart.drag",y).on("touchmove.drag",v,Hg).on("touchend.drag touchcancel.drag",S).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function g(x,E){if(!(f||!e.call(this,x,E))){var _=w(this,t.call(this,x,E),x,E,"mouse");_&&(Ue(x.view).on("mousemove.drag",b,ar).on("mouseup.drag",m,ar),La(x.view),Ra(x),c=!1,a=x.clientX,l=x.clientY,_("start",x))}}function b(x){if(eo(x),!c){var E=x.clientX-a,_=x.clientY-l;c=E*E+_*_>h}r.mouse("drag",x)}function m(x){Ue(x.view).on("mousemove.drag mouseup.drag",null),Ha(x.view,c),eo(x),r.mouse("end",x)}function y(x,E){if(e.call(this,x,E)){var _=x.changedTouches,A=t.call(this,x,E),C=_.length,I,Y;for(I=0;I<C;++I)(Y=w(this,A,x,E,_[I].identifier,_[I]))&&(Ra(x),Y("start",x,_[I]))}}function v(x){var E=x.changedTouches,_=E.length,A,C;for(A=0;A<_;++A)(C=r[E[A].identifier])&&(eo(x),C("drag",x,E[A]))}function S(x){var E=x.changedTouches,_=E.length,A,C;for(f&&clearTimeout(f),f=setTimeout(function(){f=null},500),A=0;A<_;++A)(C=r[E[A].identifier])&&(Ra(x),C("end",x,E[A]))}function w(x,E,_,A,C,I){var Y=s.copy(),V=Qe(I||_,E),K,F,k;if((k=n.call(x,new $a("beforestart",{sourceEvent:_,target:d,identifier:C,active:i,x:V[0],y:V[1],dx:0,dy:0,dispatch:Y}),A))!=null)return K=k.x-V[0]||0,F=k.y-V[1]||0,function T(D,O,L){var H=V,q;switch(D){case"start":r[C]=T,q=i++;break;case"end":delete r[C],--i;case"drag":V=Qe(L||O,E),q=i;break}Y.call(D,x,new $a(D,{sourceEvent:O,subject:k,target:d,identifier:C,active:q,x:V[0]+K,y:V[1]+F,dx:V[0]-H[0],dy:V[1]-H[1],dispatch:Y}),A)}}return d.filter=function(x){return arguments.length?(e=typeof x=="function"?x:Ks(!!x),d):e},d.container=function(x){return arguments.length?(t=typeof x=="function"?x:Ks(x),d):t},d.subject=function(x){return arguments.length?(n=typeof x=="function"?x:Ks(x),d):n},d.touchable=function(x){return arguments.length?(o=typeof x=="function"?x:Ks(!!x),d):o},d.on=function(){var x=s.on.apply(s,arguments);return x===s?d:x},d.clickDistance=function(x){return arguments.length?(h=(x=+x)*x,d):Math.sqrt(h)},d}function ro(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function ur(e,t){var n=Object.create(e.prototype);for(var o in t)n[o]=t[o];return n}function cn(){}var Mn=.7,oo=1/Mn,to="\\s*([+-]?\\d+)\\s*",lr="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Ht="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",Kg=/^#([0-9a-f]{3,8})$/,qg=new RegExp(`^rgb\\(${to},${to},${to}\\)$`),jg=new RegExp(`^rgb\\(${Ht},${Ht},${Ht}\\)$`),Ug=new RegExp(`^rgba\\(${to},${to},${to},${lr}\\)$`),Yg=new RegExp(`^rgba\\(${Ht},${Ht},${Ht},${lr}\\)$`),Wg=new RegExp(`^hsl\\(${lr},${Ht},${Ht}\\)$`),Xg=new RegExp(`^hsla\\(${lr},${Ht},${Ht},${lr}\\)$`),lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};ro(cn,Xt,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:cu,formatHex:cu,formatHex8:Gg,formatHsl:Zg,formatRgb:uu,toString:uu});function cu(){return this.rgb().formatHex()}function Gg(){return this.rgb().formatHex8()}function Zg(){return bu(this).formatHsl()}function uu(){return this.rgb().formatRgb()}function Xt(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=Kg.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?du(t):n===3?new Be(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?qs(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?qs(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=qg.exec(e))?new Be(t[1],t[2],t[3],1):(t=jg.exec(e))?new Be(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=Ug.exec(e))?qs(t[1],t[2],t[3],t[4]):(t=Yg.exec(e))?qs(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=Wg.exec(e))?hu(t[1],t[2]/100,t[3]/100,1):(t=Xg.exec(e))?hu(t[1],t[2]/100,t[3]/100,t[4]):lu.hasOwnProperty(e)?du(lu[e]):e==="transparent"?new Be(NaN,NaN,NaN,0):null}function du(e){return new Be(e>>16&255,e>>8&255,e&255,1)}function qs(e,t,n,o){return o<=0&&(e=t=n=NaN),new Be(e,t,n,o)}function ja(e){return e instanceof cn||(e=Xt(e)),e?(e=e.rgb(),new Be(e.r,e.g,e.b,e.opacity)):new Be}function dr(e,t,n,o){return arguments.length===1?ja(e):new Be(e,t,n,o??1)}function Be(e,t,n,o){this.r=+e,this.g=+t,this.b=+n,this.opacity=+o}ro(Be,dr,ur(cn,{brighter(e){return e=e==null?oo:Math.pow(oo,e),new Be(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?Mn:Math.pow(Mn,e),new Be(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new Be(En(this.r),En(this.g),En(this.b),Us(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:fu,formatHex:fu,formatHex8:Jg,formatRgb:pu,toString:pu}));function fu(){return`#${_n(this.r)}${_n(this.g)}${_n(this.b)}`}function Jg(){return`#${_n(this.r)}${_n(this.g)}${_n(this.b)}${_n((isNaN(this.opacity)?1:this.opacity)*255)}`}function pu(){let e=Us(this.opacity);return`${e===1?"rgb(":"rgba("}${En(this.r)}, ${En(this.g)}, ${En(this.b)}${e===1?")":`, ${e})`}`}function Us(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function En(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function _n(e){return e=En(e),(e<16?"0":"")+e.toString(16)}function hu(e,t,n,o){return o<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new Et(e,t,n,o)}function bu(e){if(e instanceof Et)return new Et(e.h,e.s,e.l,e.opacity);if(e instanceof cn||(e=Xt(e)),!e)return new Et;if(e instanceof Et)return e;e=e.rgb();var t=e.r/255,n=e.g/255,o=e.b/255,r=Math.min(t,n,o),s=Math.max(t,n,o),i=NaN,a=s-r,l=(s+r)/2;return a?(t===s?i=(n-o)/a+(n<o)*6:n===s?i=(o-t)/a+2:i=(t-n)/a+4,a/=l<.5?s+r:2-s-r,i*=60):a=l>0&&l<1?0:i,new Et(i,a,l,e.opacity)}function Ws(e,t,n,o){return arguments.length===1?bu(e):new Et(e,t,n,o??1)}function Et(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}ro(Et,Ws,ur(cn,{brighter(e){return e=e==null?oo:Math.pow(oo,e),new Et(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Mn:Math.pow(Mn,e),new Et(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,o=n+(n<.5?n:1-n)*t,r=2*n-o;return new Be(Ba(e>=240?e-240:e+120,r,o),Ba(e,r,o),Ba(e<120?e+240:e-120,r,o),this.opacity)},clamp(){return new Et(mu(this.h),js(this.s),js(this.l),Us(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=Us(this.opacity);return`${e===1?"hsl(":"hsla("}${mu(this.h)}, ${js(this.s)*100}%, ${js(this.l)*100}%${e===1?")":`, ${e})`}`}}));function mu(e){return e=(e||0)%360,e<0?e+360:e}function js(e){return Math.max(0,Math.min(1,e||0))}function Ba(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}var vu=Math.PI/180,xu=180/Math.PI,Ys=18,ku=.96422,Su=1,Nu=.82521,_u=4/29,no=6/29,Eu=3*no*no,Qg=no*no*no;function Cu(e){if(e instanceof zt)return new zt(e.l,e.a,e.b,e.opacity);if(e instanceof Wt)return Au(e);e instanceof Be||(e=ja(e));var t=qa(e.r),n=qa(e.g),o=qa(e.b),r=Va((.2225045*t+.7168786*n+.0606169*o)/Su),s,i;return t===n&&n===o?s=i=r:(s=Va((.4360747*t+.3850649*n+.1430804*o)/ku),i=Va((.0139322*t+.0971045*n+.7141733*o)/Nu)),new zt(116*r-16,500*(s-r),200*(r-i),e.opacity)}function Mu(e,t,n,o){return arguments.length===1?Cu(e):new zt(e,t,n,o??1)}function zt(e,t,n,o){this.l=+e,this.a=+t,this.b=+n,this.opacity=+o}ro(zt,Mu,ur(cn,{brighter(e){return new zt(this.l+Ys*(e??1),this.a,this.b,this.opacity)},darker(e){return new zt(this.l-Ys*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=ku*Fa(t),e=Su*Fa(e),n=Nu*Fa(n),new Be(Ka(3.1338561*t-1.6168667*e-.4906146*n),Ka(-.9787684*t+1.9161415*e+.033454*n),Ka(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function Va(e){return e>Qg?Math.pow(e,1/3):e/Eu+_u}function Fa(e){return e>no?e*e*e:Eu*(e-_u)}function Ka(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function qa(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function ew(e){if(e instanceof Wt)return new Wt(e.h,e.c,e.l,e.opacity);if(e instanceof zt||(e=Cu(e)),e.a===0&&e.b===0)return new Wt(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*xu;return new Wt(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function Xs(e,t,n,o){return arguments.length===1?ew(e):new Wt(e,t,n,o??1)}function Wt(e,t,n,o){this.h=+e,this.c=+t,this.l=+n,this.opacity=+o}function Au(e){if(isNaN(e.h))return new zt(e.l,0,0,e.opacity);var t=e.h*vu;return new zt(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}ro(Wt,Xs,ur(cn,{brighter(e){return new Wt(this.h,this.c,this.l+Ys*(e??1),this.opacity)},darker(e){return new Wt(this.h,this.c,this.l-Ys*(e??1),this.opacity)},rgb(){return Au(this).rgb()}}));var Tu=-.14861,Ua=1.78277,Ya=-.29227,Gs=-.90649,cr=1.97294,gu=cr*Gs,wu=cr*Ua,yu=Ua*Ya-Gs*Tu;function tw(e){if(e instanceof Cn)return new Cn(e.h,e.s,e.l,e.opacity);e instanceof Be||(e=ja(e));var t=e.r/255,n=e.g/255,o=e.b/255,r=(yu*o+gu*t-wu*n)/(yu+gu-wu),s=o-r,i=(cr*(n-r)-Ya*s)/Gs,a=Math.sqrt(i*i+s*s)/(cr*r*(1-r)),l=a?Math.atan2(i,s)*xu-120:NaN;return new Cn(l<0?l+360:l,a,r,e.opacity)}function Zs(e,t,n,o){return arguments.length===1?tw(e):new Cn(e,t,n,o??1)}function Cn(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}ro(Cn,Zs,ur(cn,{brighter(e){return e=e==null?oo:Math.pow(oo,e),new Cn(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Mn:Math.pow(Mn,e),new Cn(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*vu,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),o=Math.cos(e),r=Math.sin(e);return new Be(255*(t+n*(Tu*o+Ua*r)),255*(t+n*(Ya*o+Gs*r)),255*(t+n*(cr*o)),this.opacity)}}));function Ou(e,t,n,o,r){var s=e*e,i=s*e;return((1-3*e+3*s-i)*t+(4-6*s+3*i)*n+(1+3*e+3*s-3*i)*o+i*r)/6}function nw(e){var t=e.length-1;return function(n){var o=n<=0?n=0:n>=1?(n=1,t-1):Math.floor(n*t),r=e[o],s=e[o+1],i=o>0?e[o-1]:2*r-s,a=o<t-1?e[o+2]:2*s-r;return Ou((n-o/t)*t,i,r,s,a)}}function ow(e){var t=e.length;return function(n){var o=Math.floor(((n%=1)<0?++n:n)*t),r=e[(o+t-1)%t],s=e[o%t],i=e[(o+1)%t],a=e[(o+2)%t];return Ou((n-o/t)*t,r,s,i,a)}}var Qs=e=>()=>e;function Pu(e,t){return function(n){return e+n*t}}function rw(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(o){return Math.pow(e+o*t,n)}}function Za(e,t){var n=t-e;return n?Pu(e,n>180||n<-180?n-360*Math.round(n/360):n):Qs(isNaN(e)?t:e)}function sw(e){return(e=+e)==1?et:function(t,n){return n-t?rw(t,n,e):Qs(isNaN(t)?n:t)}}function et(e,t){var n=t-e;return n?Pu(e,n):Qs(isNaN(e)?t:e)}var fr=(function e(t){var n=sw(t);function o(r,s){var i=n((r=dr(r)).r,(s=dr(s)).r),a=n(r.g,s.g),l=n(r.b,s.b),c=et(r.opacity,s.opacity);return function(f){return r.r=i(f),r.g=a(f),r.b=l(f),r.opacity=c(f),r+""}}return o.gamma=e,o})(1);function Ru(e){return function(t){var n=t.length,o=new Array(n),r=new Array(n),s=new Array(n),i,a;for(i=0;i<n;++i)a=dr(t[i]),o[i]=a.r||0,r[i]=a.g||0,s[i]=a.b||0;return o=e(o),r=e(r),s=e(s),a.opacity=1,function(l){return a.r=o(l),a.g=r(l),a.b=s(l),a+""}}}var lE=Ru(nw),cE=Ru(ow);function iw(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,o=t.slice(),r;return function(s){for(r=0;r<n;++r)o[r]=e[r]*(1-s)+t[r]*s;return o}}function aw(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function lw(e,t){var n=t?t.length:0,o=e?Math.min(n,e.length):0,r=new Array(o),s=new Array(n),i;for(i=0;i<o;++i)r[i]=so(e[i],t[i]);for(;i<n;++i)s[i]=t[i];return function(a){for(i=0;i<o;++i)s[i]=r[i](a);return s}}function cw(e,t){var n=new Date;return e=+e,t=+t,function(o){return n.setTime(e*(1-o)+t*o),n}}function Ct(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function uw(e,t){var n={},o={},r;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(r in t)r in e?n[r]=so(e[r],t[r]):o[r]=t[r];return function(s){for(r in n)o[r]=n[r](s);return o}}var Xa=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Wa=new RegExp(Xa.source,"g");function dw(e){return function(){return e}}function fw(e){return function(t){return e(t)+""}}function Ja(e,t){var n=Xa.lastIndex=Wa.lastIndex=0,o,r,s,i=-1,a=[],l=[];for(e=e+"",t=t+"";(o=Xa.exec(e))&&(r=Wa.exec(t));)(s=r.index)>n&&(s=t.slice(n,s),a[i]?a[i]+=s:a[++i]=s),(o=o[0])===(r=r[0])?a[i]?a[i]+=r:a[++i]=r:(a[++i]=null,l.push({i,x:Ct(o,r)})),n=Wa.lastIndex;return n<t.length&&(s=t.slice(n),a[i]?a[i]+=s:a[++i]=s),a.length<2?l[0]?fw(l[0].x):dw(t):(t=l.length,function(c){for(var f=0,h;f<t;++f)a[(h=l[f]).i]=h.x(c);return a.join("")})}function so(e,t){var n=typeof t,o;return t==null||n==="boolean"?Qs(t):(n==="number"?Ct:n==="string"?(o=Xt(t))?(t=o,fr):Ja:t instanceof Xt?fr:t instanceof Date?cw:aw(t)?iw:Array.isArray(t)?lw:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?uw:Ct)(e,t)}var Iu=180/Math.PI,Ga={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function $u(e,t,n,o,r,s){var i,a,l;return(i=Math.sqrt(e*e+t*t))&&(e/=i,t/=i),(l=e*n+t*o)&&(n-=e*l,o-=t*l),(a=Math.sqrt(n*n+o*o))&&(n/=a,o/=a,l/=a),e*o<t*n&&(e=-e,t=-t,l=-l,i=-i),{translateX:r,translateY:s,rotate:Math.atan2(t,e)*Iu,skewX:Math.atan(l)*Iu,scaleX:i,scaleY:a}}var Js;function pw(e){let t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?Ga:$u(t.a,t.b,t.c,t.d,t.e,t.f)}function hw(e){return e==null||(Js||(Js=document.createElementNS("http://www.w3.org/2000/svg","g")),Js.setAttribute("transform",e),!(e=Js.transform.baseVal.consolidate()))?Ga:(e=e.matrix,$u(e.a,e.b,e.c,e.d,e.e,e.f))}function Lu(e,t,n,o){function r(c){return c.length?c.pop()+" ":""}function s(c,f,h,d,g,b){if(c!==h||f!==d){var m=g.push("translate(",null,t,null,n);b.push({i:m-4,x:Ct(c,h)},{i:m-2,x:Ct(f,d)})}else(h||d)&&g.push("translate("+h+t+d+n)}function i(c,f,h,d){c!==f?(c-f>180?f+=360:f-c>180&&(c+=360),d.push({i:h.push(r(h)+"rotate(",null,o)-2,x:Ct(c,f)})):f&&h.push(r(h)+"rotate("+f+o)}function a(c,f,h,d){c!==f?d.push({i:h.push(r(h)+"skewX(",null,o)-2,x:Ct(c,f)}):f&&h.push(r(h)+"skewX("+f+o)}function l(c,f,h,d,g,b){if(c!==h||f!==d){var m=g.push(r(g)+"scale(",null,",",null,")");b.push({i:m-4,x:Ct(c,h)},{i:m-2,x:Ct(f,d)})}else(h!==1||d!==1)&&g.push(r(g)+"scale("+h+","+d+")")}return function(c,f){var h=[],d=[];return c=e(c),f=e(f),s(c.translateX,c.translateY,f.translateX,f.translateY,h,d),i(c.rotate,f.rotate,h,d),a(c.skewX,f.skewX,h,d),l(c.scaleX,c.scaleY,f.scaleX,f.scaleY,h,d),c=f=null,function(g){for(var b=-1,m=d.length,y;++b<m;)h[(y=d[b]).i]=y.x(g);return h.join("")}}}var Hu=Lu(pw,"px, ","px)","deg)"),zu=Lu(hw,", ",")",")"),mw=1e-12;function Du(e){return((e=Math.exp(e))+1/e)/2}function gw(e){return((e=Math.exp(e))-1/e)/2}function ww(e){return((e=Math.exp(2*e))-1)/(e+1)}var io=(function e(t,n,o){function r(s,i){var a=s[0],l=s[1],c=s[2],f=i[0],h=i[1],d=i[2],g=f-a,b=h-l,m=g*g+b*b,y,v;if(m<mw)v=Math.log(d/c)/t,y=function(A){return[a+A*g,l+A*b,c*Math.exp(t*A*v)]};else{var S=Math.sqrt(m),w=(d*d-c*c+o*m)/(2*c*n*S),x=(d*d-c*c-o*m)/(2*d*n*S),E=Math.log(Math.sqrt(w*w+1)-w),_=Math.log(Math.sqrt(x*x+1)-x);v=(_-E)/t,y=function(A){var C=A*v,I=Du(E),Y=c/(n*S)*(I*ww(t*C+E)-gw(E));return[a+Y*g,l+Y*b,c*I/Du(t*C+E)]}}return y.duration=Math.abs(v)*1e3*t/Math.SQRT2,y}return r.rho=function(s){var i=Math.max(.001,+s),a=i*i,l=a*a;return e(i,a,l)},r})(Math.SQRT2,2,4);function Bu(e){return function(t,n){var o=e((t=Ws(t)).h,(n=Ws(n)).h),r=et(t.s,n.s),s=et(t.l,n.l),i=et(t.opacity,n.opacity);return function(a){return t.h=o(a),t.s=r(a),t.l=s(a),t.opacity=i(a),t+""}}}var uE=Bu(Za),dE=Bu(et);function Vu(e){return function(t,n){var o=e((t=Xs(t)).h,(n=Xs(n)).h),r=et(t.c,n.c),s=et(t.l,n.l),i=et(t.opacity,n.opacity);return function(a){return t.h=o(a),t.c=r(a),t.l=s(a),t.opacity=i(a),t+""}}}var fE=Vu(Za),pE=Vu(et);function Fu(e){return(function t(n){n=+n;function o(r,s){var i=e((r=Zs(r)).h,(s=Zs(s)).h),a=et(r.s,s.s),l=et(r.l,s.l),c=et(r.opacity,s.opacity);return function(f){return r.h=i(f),r.s=a(f),r.l=l(Math.pow(f,n)),r.opacity=c(f),r+""}}return o.gamma=t,o})(1)}var hE=Fu(Za),mE=Fu(et);var ao=0,hr=0,pr=0,qu=1e3,ei,mr,ti=0,An=0,oi=0,gr=typeof performance=="object"&&performance.now?performance:Date,ju=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function ri(){return An||(ju(yw),An=gr.now()+oi)}function yw(){An=0}function ni(){this._call=this._time=this._next=null}ni.prototype=el.prototype={constructor:ni,restart:function(e,t,n){if(typeof e!="function")throw new TypeError("callback is not a function");n=(n==null?ri():+n)+(t==null?0:+t),!this._next&&mr!==this&&(mr?mr._next=this:ei=this,mr=this),this._call=e,this._time=n,Qa()},stop:function(){this._call&&(this._call=null,this._time=1/0,Qa())}};function el(e,t,n){var o=new ni;return o.restart(e,t,n),o}function bw(){ri(),++ao;for(var e=ei,t;e;)(t=An-e._time)>=0&&e._call.call(void 0,t),e=e._next;--ao}function Ku(){An=(ti=gr.now())+oi,ao=hr=0;try{bw()}finally{ao=0,xw(),An=0}}function vw(){var e=gr.now(),t=e-ti;t>qu&&(oi-=t,ti=e)}function xw(){for(var e,t=ei,n,o=1/0;t;)t._call?(o>t._time&&(o=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:ei=n);mr=e,Qa(o)}function Qa(e){if(!ao){hr&&(hr=clearTimeout(hr));var t=e-An;t>24?(e<1/0&&(hr=setTimeout(Ku,Math.ceil(e-gr.now()-oi)+1)),pr&&(pr=clearInterval(pr))):(pr||(ti=gr.now(),pr=setInterval(vw,qu)),ao=1,ju(Ku))}}function tl(e,t,n){var o=new ni;return t=t==null?0:+t,o.restart(r=>{o.stop(),e(r+t)},t,n),o}function Yu(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var nl=3,yE=(function e(t){t=+t;function n(o){return Math.pow(o,t)}return n.exponent=e,n})(nl),bE=(function e(t){t=+t;function n(o){return 1-Math.pow(1-o,t)}return n.exponent=e,n})(nl),vE=(function e(t){t=+t;function n(o){return((o*=2)<=1?Math.pow(o,t):2-Math.pow(2-o,t))/2}return n.exponent=e,n})(nl),kw=Math.PI,xE=kw/2;function si(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var Uu=4/11,kE=6/11,SE=8/11,NE=3/4,_E=9/11,EE=10/11,CE=15/16,ME=21/22,AE=63/64,TE=1/Uu/Uu;var ol=1.70158,IE=(function e(t){t=+t;function n(o){return(o=+o)*o*(t*(o-1)+o)}return n.overshoot=e,n})(ol),DE=(function e(t){t=+t;function n(o){return--o*o*((o+1)*t+o)+1}return n.overshoot=e,n})(ol),OE=(function e(t){t=+t;function n(o){return((o*=2)<1?o*o*((t+1)*o-t):(o-=2)*o*((t+1)*o+t)+2)/2}return n.overshoot=e,n})(ol),lo=2*Math.PI,rl=1,sl=.3,PE=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=lo);function r(s){return t*si(- --s)*Math.sin((o-s)/n)}return r.amplitude=function(s){return e(s,n*lo)},r.period=function(s){return e(t,s)},r})(rl,sl),RE=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=lo);function r(s){return 1-t*si(s=+s)*Math.sin((s+o)/n)}return r.amplitude=function(s){return e(s,n*lo)},r.period=function(s){return e(t,s)},r})(rl,sl),$E=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=lo);function r(s){return((s=s*2-1)<0?t*si(-s)*Math.sin((o-s)/n):2-t*si(s)*Math.sin((o+s)/n))/2}return r.amplitude=function(s){return e(s,n*lo)},r.period=function(s){return e(t,s)},r})(rl,sl);var Sw=kn("start","end","cancel","interrupt"),Nw=[],Gu=0,Wu=1,il=2,ii=3,Xu=4,al=5,ai=6;function li(e,t,n,o,r,s){var i=e.__transition;if(!i)e.__transition={};else if(n in i)return;_w(e,n,{name:t,index:o,group:r,on:Sw,tween:Nw,time:s.time,delay:s.delay,duration:s.duration,ease:s.ease,timer:null,state:Gu})}function ll(e,t){var n=Mt(e,t);if(n.state>Gu)throw new Error("too late; already scheduled");return n}function Bt(e,t){var n=Mt(e,t);if(n.state>ii)throw new Error("too late; already running");return n}function Mt(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw new Error("transition not found");return n}function _w(e,t,n){var o=e.__transition,r;o[t]=n,n.timer=el(s,0,n.time);function s(c){n.state=Wu,n.timer.restart(i,n.delay,n.time),n.delay<=c&&i(c-n.delay)}function i(c){var f,h,d,g;if(n.state!==Wu)return l();for(f in o)if(g=o[f],g.name===n.name){if(g.state===ii)return tl(i);g.state===Xu?(g.state=ai,g.timer.stop(),g.on.call("interrupt",e,e.__data__,g.index,g.group),delete o[f]):+f<t&&(g.state=ai,g.timer.stop(),g.on.call("cancel",e,e.__data__,g.index,g.group),delete o[f])}if(tl(function(){n.state===ii&&(n.state=Xu,n.timer.restart(a,n.delay,n.time),a(c))}),n.state=il,n.on.call("start",e,e.__data__,n.index,n.group),n.state===il){for(n.state=ii,r=new Array(d=n.tween.length),f=0,h=-1;f<d;++f)(g=n.tween[f].value.call(e,e.__data__,n.index,n.group))&&(r[++h]=g);r.length=h+1}}function a(c){for(var f=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=al,1),h=-1,d=r.length;++h<d;)r[h].call(e,f);n.state===al&&(n.on.call("end",e,e.__data__,n.index,n.group),l())}function l(){n.state=ai,n.timer.stop(),delete o[t];for(var c in o)return;delete e.__transition}}function wr(e,t){var n=e.__transition,o,r,s=!0,i;if(n){t=t==null?null:t+"";for(i in n){if((o=n[i]).name!==t){s=!1;continue}r=o.state>il&&o.state<al,o.state=ai,o.timer.stop(),o.on.call(r?"interrupt":"cancel",e,e.__data__,o.index,o.group),delete n[i]}s&&delete e.__transition}}function Ew(e){return this.each(function(){wr(this,e)})}function Cw(e,t){var n,o;return function(){var r=Bt(this,e),s=r.tween;if(s!==n){o=n=s;for(var i=0,a=o.length;i<a;++i)if(o[i].name===t){o=o.slice(),o.splice(i,1);break}}r.tween=o}}function Mw(e,t,n){var o,r;if(typeof n!="function")throw new Error;return function(){var s=Bt(this,e),i=s.tween;if(i!==o){r=(o=i).slice();for(var a={name:t,value:n},l=0,c=r.length;l<c;++l)if(r[l].name===t){r[l]=a;break}l===c&&r.push(a)}s.tween=r}}function Aw(e,t){var n=this._id;if(e+="",arguments.length<2){for(var o=Mt(this.node(),n).tween,r=0,s=o.length,i;r<s;++r)if((i=o[r]).name===e)return i.value;return null}return this.each((t==null?Cw:Mw)(n,e,t))}function cl(e,t,n){var o=e._id;return e.each(function(){var r=Bt(this,o);(r.value||(r.value={}))[t]=n.apply(this,arguments)}),function(r){return Mt(r,o).value[t]}}function Zu(e,t){var n;return(typeof t=="number"?Ct:t instanceof Xt?fr:(n=Xt(t))?(t=n,fr):Ja)(e,t)}function Tw(e){return function(){this.removeAttribute(e)}}function Iw(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Dw(e,t,n){var o,r=n+"",s;return function(){var i=this.getAttribute(e);return i===r?null:i===o?s:s=t(o=i,n)}}function Ow(e,t,n){var o,r=n+"",s;return function(){var i=this.getAttributeNS(e.space,e.local);return i===r?null:i===o?s:s=t(o=i,n)}}function Pw(e,t,n){var o,r,s;return function(){var i,a=n(this),l;return a==null?void this.removeAttribute(e):(i=this.getAttribute(e),l=a+"",i===l?null:i===o&&l===r?s:(r=l,s=t(o=i,a)))}}function Rw(e,t,n){var o,r,s;return function(){var i,a=n(this),l;return a==null?void this.removeAttributeNS(e.space,e.local):(i=this.getAttributeNS(e.space,e.local),l=a+"",i===l?null:i===o&&l===r?s:(r=l,s=t(o=i,a)))}}function $w(e,t){var n=ir(e),o=n==="transform"?zu:Zu;return this.attrTween(e,typeof t=="function"?(n.local?Rw:Pw)(n,o,cl(this,"attr."+e,t)):t==null?(n.local?Iw:Tw)(n):(n.local?Ow:Dw)(n,o,t))}function Lw(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function Hw(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function zw(e,t){var n,o;function r(){var s=t.apply(this,arguments);return s!==o&&(n=(o=s)&&Hw(e,s)),n}return r._value=t,r}function Bw(e,t){var n,o;function r(){var s=t.apply(this,arguments);return s!==o&&(n=(o=s)&&Lw(e,s)),n}return r._value=t,r}function Vw(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!="function")throw new Error;var o=ir(e);return this.tween(n,(o.local?zw:Bw)(o,t))}function Fw(e,t){return function(){ll(this,e).delay=+t.apply(this,arguments)}}function Kw(e,t){return t=+t,function(){ll(this,e).delay=t}}function qw(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?Fw:Kw)(t,e)):Mt(this.node(),t).delay}function jw(e,t){return function(){Bt(this,e).duration=+t.apply(this,arguments)}}function Uw(e,t){return t=+t,function(){Bt(this,e).duration=t}}function Yw(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?jw:Uw)(t,e)):Mt(this.node(),t).duration}function Ww(e,t){if(typeof t!="function")throw new Error;return function(){Bt(this,e).ease=t}}function Xw(e){var t=this._id;return arguments.length?this.each(Ww(t,e)):Mt(this.node(),t).ease}function Gw(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!="function")throw new Error;Bt(this,e).ease=n}}function Zw(e){if(typeof e!="function")throw new Error;return this.each(Gw(this._id,e))}function Jw(e){typeof e!="function"&&(e=Oa(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var s=t[r],i=s.length,a=o[r]=[],l,c=0;c<i;++c)(l=s[c])&&e.call(l,l.__data__,c,s)&&a.push(l);return new Zt(o,this._parents,this._name,this._id)}function Qw(e){if(e._id!==this._id)throw new Error;for(var t=this._groups,n=e._groups,o=t.length,r=n.length,s=Math.min(o,r),i=new Array(o),a=0;a<s;++a)for(var l=t[a],c=n[a],f=l.length,h=i[a]=new Array(f),d,g=0;g<f;++g)(d=l[g]||c[g])&&(h[g]=d);for(;a<o;++a)i[a]=t[a];return new Zt(i,this._parents,this._name,this._id)}function ey(e){return(e+"").trim().split(/^|\s+/).every(function(t){var n=t.indexOf(".");return n>=0&&(t=t.slice(0,n)),!t||t==="start"})}function ty(e,t,n){var o,r,s=ey(t)?ll:Bt;return function(){var i=s(this,e),a=i.on;a!==o&&(r=(o=a).copy()).on(t,n),i.on=r}}function ny(e,t){var n=this._id;return arguments.length<2?Mt(this.node(),n).on.on(e):this.each(ty(n,e,t))}function oy(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function ry(){return this.on("end.remove",oy(this._id))}function sy(e){var t=this._name,n=this._id;typeof e!="function"&&(e=Fs(e));for(var o=this._groups,r=o.length,s=new Array(r),i=0;i<r;++i)for(var a=o[i],l=a.length,c=s[i]=new Array(l),f,h,d=0;d<l;++d)(f=a[d])&&(h=e.call(f,f.__data__,d,a))&&("__data__"in f&&(h.__data__=f.__data__),c[d]=h,li(c[d],t,n,d,c,Mt(f,n)));return new Zt(s,this._parents,t,n)}function iy(e){var t=this._name,n=this._id;typeof e!="function"&&(e=Da(e));for(var o=this._groups,r=o.length,s=[],i=[],a=0;a<r;++a)for(var l=o[a],c=l.length,f,h=0;h<c;++h)if(f=l[h]){for(var d=e.call(f,f.__data__,h,l),g,b=Mt(f,n),m=0,y=d.length;m<y;++m)(g=d[m])&&li(g,t,n,m,d,b);s.push(d),i.push(f)}return new Zt(s,i,t,n)}var ay=Nn.prototype.constructor;function ly(){return new ay(this._groups,this._parents)}function cy(e,t){var n,o,r;return function(){var s=Sn(this,e),i=(this.style.removeProperty(e),Sn(this,e));return s===i?null:s===n&&i===o?r:r=t(n=s,o=i)}}function Ju(e){return function(){this.style.removeProperty(e)}}function uy(e,t,n){var o,r=n+"",s;return function(){var i=Sn(this,e);return i===r?null:i===o?s:s=t(o=i,n)}}function dy(e,t,n){var o,r,s;return function(){var i=Sn(this,e),a=n(this),l=a+"";return a==null&&(l=a=(this.style.removeProperty(e),Sn(this,e))),i===l?null:i===o&&l===r?s:(r=l,s=t(o=i,a))}}function fy(e,t){var n,o,r,s="style."+t,i="end."+s,a;return function(){var l=Bt(this,e),c=l.on,f=l.value[s]==null?a||(a=Ju(t)):void 0;(c!==n||r!==f)&&(o=(n=c).copy()).on(i,r=f),l.on=o}}function py(e,t,n){var o=(e+="")=="transform"?Hu:Zu;return t==null?this.styleTween(e,cy(e,o)).on("end.style."+e,Ju(e)):typeof t=="function"?this.styleTween(e,dy(e,o,cl(this,"style."+e,t))).each(fy(this._id,e)):this.styleTween(e,uy(e,o,t),n).on("end.style."+e,null)}function hy(e,t,n){return function(o){this.style.setProperty(e,t.call(this,o),n)}}function my(e,t,n){var o,r;function s(){var i=t.apply(this,arguments);return i!==r&&(o=(r=i)&&hy(e,i,n)),o}return s._value=t,s}function gy(e,t,n){var o="style."+(e+="");if(arguments.length<2)return(o=this.tween(o))&&o._value;if(t==null)return this.tween(o,null);if(typeof t!="function")throw new Error;return this.tween(o,my(e,t,n??""))}function wy(e){return function(){this.textContent=e}}function yy(e){return function(){var t=e(this);this.textContent=t??""}}function by(e){return this.tween("text",typeof e=="function"?yy(cl(this,"text",e)):wy(e==null?"":e+""))}function vy(e){return function(t){this.textContent=e.call(this,t)}}function xy(e){var t,n;function o(){var r=e.apply(this,arguments);return r!==n&&(t=(n=r)&&vy(r)),t}return o._value=e,o}function ky(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;return this.tween(t,xy(e))}function Sy(){for(var e=this._name,t=this._id,n=Qu(),o=this._groups,r=o.length,s=0;s<r;++s)for(var i=o[s],a=i.length,l,c=0;c<a;++c)if(l=i[c]){var f=Mt(l,t);li(l,e,n,c,i,{time:f.time+f.delay+f.duration,delay:0,duration:f.duration,ease:f.ease})}return new Zt(o,this._parents,e,n)}function Ny(){var e,t,n=this,o=n._id,r=n.size();return new Promise(function(s,i){var a={value:i},l={value:function(){--r===0&&s()}};n.each(function(){var c=Bt(this,o),f=c.on;f!==e&&(t=(e=f).copy(),t._.cancel.push(a),t._.interrupt.push(a),t._.end.push(l)),c.on=t}),r===0&&s()})}var _y=0;function Zt(e,t,n,o){this._groups=e,this._parents=t,this._name=n,this._id=o}function Ey(e){return Nn().transition(e)}function Qu(){return++_y}var Gt=Nn.prototype;Zt.prototype=Ey.prototype={constructor:Zt,select:sy,selectAll:iy,selectChild:Gt.selectChild,selectChildren:Gt.selectChildren,filter:Jw,merge:Qw,selection:ly,transition:Sy,call:Gt.call,nodes:Gt.nodes,node:Gt.node,size:Gt.size,empty:Gt.empty,each:Gt.each,on:ny,attr:$w,attrTween:Vw,style:py,styleTween:gy,text:by,textTween:ky,remove:ry,tween:Aw,delay:qw,duration:Yw,ease:Xw,easeVarying:Zw,end:Ny,[Symbol.iterator]:Gt[Symbol.iterator]};var Cy={time:null,delay:0,duration:250,ease:Yu};function My(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw new Error(`transition ${t} not found`);return n}function Ay(e){var t,n;e instanceof Zt?(t=e._id,e=e._name):(t=Qu(),(n=Cy).time=ri(),e=e==null?null:e+"");for(var o=this._groups,r=o.length,s=0;s<r;++s)for(var i=o[s],a=i.length,l,c=0;c<a;++c)(l=i[c])&&li(l,e,t,c,i,n||My(l,t));return new Zt(o,this._parents,e,t)}Nn.prototype.interrupt=Ew;Nn.prototype.transition=Ay;var ci=e=>()=>e;function Ty(e,{sourceEvent:t,target:n,transform:o,dispatch:r}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},transform:{value:o,enumerable:!0,configurable:!0},_:{value:r}})}function Jt(e,t,n){this.k=e,this.x=t,this.y=n}Jt.prototype={constructor:Jt,scale:function(e){return e===1?this:new Jt(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new Jt(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var br=new Jt(1,0,0);dl.prototype=Jt.prototype;function dl(e){for(;!e.__zoom;)if(!(e=e.parentNode))return br;return e.__zoom}function ul(e){e.stopImmediatePropagation()}function yr(e){e.preventDefault(),e.stopImmediatePropagation()}function Iy(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function Dy(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function ed(){return this.__zoom||br}function Oy(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function Py(){return navigator.maxTouchPoints||"ontouchstart"in this}function Ry(e,t,n){var o=e.invertX(t[0][0])-n[0][0],r=e.invertX(t[1][0])-n[1][0],s=e.invertY(t[0][1])-n[0][1],i=e.invertY(t[1][1])-n[1][1];return e.translate(r>o?(o+r)/2:Math.min(0,o)||Math.max(0,r),i>s?(s+i)/2:Math.min(0,s)||Math.max(0,i))}function fl(){var e=Iy,t=Dy,n=Ry,o=Oy,r=Py,s=[0,1/0],i=[[-1/0,-1/0],[1/0,1/0]],a=250,l=io,c=kn("start","zoom","end"),f,h,d,g=500,b=150,m=0,y=10;function v(k){k.property("__zoom",ed).on("wheel.zoom",C,{passive:!1}).on("mousedown.zoom",I).on("dblclick.zoom",Y).filter(r).on("touchstart.zoom",V).on("touchmove.zoom",K).on("touchend.zoom touchcancel.zoom",F).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}v.transform=function(k,T,D,O){var L=k.selection?k.selection():k;L.property("__zoom",ed),k!==L?E(k,T,D,O):L.interrupt().each(function(){_(this,arguments).event(O).start().zoom(null,typeof T=="function"?T.apply(this,arguments):T).end()})},v.scaleBy=function(k,T,D,O){v.scaleTo(k,function(){var L=this.__zoom.k,H=typeof T=="function"?T.apply(this,arguments):T;return L*H},D,O)},v.scaleTo=function(k,T,D,O){v.transform(k,function(){var L=t.apply(this,arguments),H=this.__zoom,q=D==null?x(L):typeof D=="function"?D.apply(this,arguments):D,j=H.invert(q),X=typeof T=="function"?T.apply(this,arguments):T;return n(w(S(H,X),q,j),L,i)},D,O)},v.translateBy=function(k,T,D,O){v.transform(k,function(){return n(this.__zoom.translate(typeof T=="function"?T.apply(this,arguments):T,typeof D=="function"?D.apply(this,arguments):D),t.apply(this,arguments),i)},null,O)},v.translateTo=function(k,T,D,O,L){v.transform(k,function(){var H=t.apply(this,arguments),q=this.__zoom,j=O==null?x(H):typeof O=="function"?O.apply(this,arguments):O;return n(br.translate(j[0],j[1]).scale(q.k).translate(typeof T=="function"?-T.apply(this,arguments):-T,typeof D=="function"?-D.apply(this,arguments):-D),H,i)},O,L)};function S(k,T){return T=Math.max(s[0],Math.min(s[1],T)),T===k.k?k:new Jt(T,k.x,k.y)}function w(k,T,D){var O=T[0]-D[0]*k.k,L=T[1]-D[1]*k.k;return O===k.x&&L===k.y?k:new Jt(k.k,O,L)}function x(k){return[(+k[0][0]+ +k[1][0])/2,(+k[0][1]+ +k[1][1])/2]}function E(k,T,D,O){k.on("start.zoom",function(){_(this,arguments).event(O).start()}).on("interrupt.zoom end.zoom",function(){_(this,arguments).event(O).end()}).tween("zoom",function(){var L=this,H=arguments,q=_(L,H).event(O),j=t.apply(L,H),X=D==null?x(j):typeof D=="function"?D.apply(L,H):D,re=Math.max(j[1][0]-j[0][0],j[1][1]-j[0][1]),Q=L.__zoom,G=typeof T=="function"?T.apply(L,H):T,ae=l(Q.invert(X).concat(re/Q.k),G.invert(X).concat(re/G.k));return function(se){if(se===1)se=G;else{var z=ae(se),Z=re/z[2];se=new Jt(Z,X[0]-z[0]*Z,X[1]-z[1]*Z)}q.zoom(null,se)}})}function _(k,T,D){return!D&&k.__zooming||new A(k,T)}function A(k,T){this.that=k,this.args=T,this.active=0,this.sourceEvent=null,this.extent=t.apply(k,T),this.taps=0}A.prototype={event:function(k){return k&&(this.sourceEvent=k),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(k,T){return this.mouse&&k!=="mouse"&&(this.mouse[1]=T.invert(this.mouse[0])),this.touch0&&k!=="touch"&&(this.touch0[1]=T.invert(this.touch0[0])),this.touch1&&k!=="touch"&&(this.touch1[1]=T.invert(this.touch1[0])),this.that.__zoom=T,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(k){var T=Ue(this.that).datum();c.call(k,this.that,new Ty(k,{sourceEvent:this.sourceEvent,target:v,transform:this.that.__zoom,dispatch:c}),T)}};function C(k,...T){if(!e.apply(this,arguments))return;var D=_(this,T).event(k),O=this.__zoom,L=Math.max(s[0],Math.min(s[1],O.k*Math.pow(2,o.apply(this,arguments)))),H=Qe(k);if(D.wheel)(D.mouse[0][0]!==H[0]||D.mouse[0][1]!==H[1])&&(D.mouse[1]=O.invert(D.mouse[0]=H)),clearTimeout(D.wheel);else{if(O.k===L)return;D.mouse=[H,O.invert(H)],wr(this),D.start()}yr(k),D.wheel=setTimeout(q,b),D.zoom("mouse",n(w(S(O,L),D.mouse[0],D.mouse[1]),D.extent,i));function q(){D.wheel=null,D.end()}}function I(k,...T){if(d||!e.apply(this,arguments))return;var D=k.currentTarget,O=_(this,T,!0).event(k),L=Ue(k.view).on("mousemove.zoom",X,!0).on("mouseup.zoom",re,!0),H=Qe(k,D),q=k.clientX,j=k.clientY;La(k.view),ul(k),O.mouse=[H,this.__zoom.invert(H)],wr(this),O.start();function X(Q){if(yr(Q),!O.moved){var G=Q.clientX-q,ae=Q.clientY-j;O.moved=G*G+ae*ae>m}O.event(Q).zoom("mouse",n(w(O.that.__zoom,O.mouse[0]=Qe(Q,D),O.mouse[1]),O.extent,i))}function re(Q){L.on("mousemove.zoom mouseup.zoom",null),Ha(Q.view,O.moved),yr(Q),O.event(Q).end()}}function Y(k,...T){if(e.apply(this,arguments)){var D=this.__zoom,O=Qe(k.changedTouches?k.changedTouches[0]:k,this),L=D.invert(O),H=D.k*(k.shiftKey?.5:2),q=n(w(S(D,H),O,L),t.apply(this,T),i);yr(k),a>0?Ue(this).transition().duration(a).call(E,q,O,k):Ue(this).call(v.transform,q,O,k)}}function V(k,...T){if(e.apply(this,arguments)){var D=k.touches,O=D.length,L=_(this,T,k.changedTouches.length===O).event(k),H,q,j,X;for(ul(k),q=0;q<O;++q)j=D[q],X=Qe(j,this),X=[X,this.__zoom.invert(X),j.identifier],L.touch0?!L.touch1&&L.touch0[2]!==X[2]&&(L.touch1=X,L.taps=0):(L.touch0=X,H=!0,L.taps=1+!!f);f&&(f=clearTimeout(f)),H&&(L.taps<2&&(h=X[0],f=setTimeout(function(){f=null},g)),wr(this),L.start())}}function K(k,...T){if(this.__zooming){var D=_(this,T).event(k),O=k.changedTouches,L=O.length,H,q,j,X;for(yr(k),H=0;H<L;++H)q=O[H],j=Qe(q,this),D.touch0&&D.touch0[2]===q.identifier?D.touch0[0]=j:D.touch1&&D.touch1[2]===q.identifier&&(D.touch1[0]=j);if(q=D.that.__zoom,D.touch1){var re=D.touch0[0],Q=D.touch0[1],G=D.touch1[0],ae=D.touch1[1],se=(se=G[0]-re[0])*se+(se=G[1]-re[1])*se,z=(z=ae[0]-Q[0])*z+(z=ae[1]-Q[1])*z;q=S(q,Math.sqrt(se/z)),j=[(re[0]+G[0])/2,(re[1]+G[1])/2],X=[(Q[0]+ae[0])/2,(Q[1]+ae[1])/2]}else if(D.touch0)j=D.touch0[0],X=D.touch0[1];else return;D.zoom("touch",n(w(q,j,X),D.extent,i))}}function F(k,...T){if(this.__zooming){var D=_(this,T).event(k),O=k.changedTouches,L=O.length,H,q;for(ul(k),d&&clearTimeout(d),d=setTimeout(function(){d=null},g),H=0;H<L;++H)q=O[H],D.touch0&&D.touch0[2]===q.identifier?delete D.touch0:D.touch1&&D.touch1[2]===q.identifier&&delete D.touch1;if(D.touch1&&!D.touch0&&(D.touch0=D.touch1,delete D.touch1),D.touch0)D.touch0[1]=this.__zoom.invert(D.touch0[0]);else if(D.end(),D.taps===2&&(q=Qe(q,this),Math.hypot(h[0]-q[0],h[1]-q[1])<y)){var j=Ue(this).on("dblclick.zoom");j&&j.apply(this,arguments)}}}return v.wheelDelta=function(k){return arguments.length?(o=typeof k=="function"?k:ci(+k),v):o},v.filter=function(k){return arguments.length?(e=typeof k=="function"?k:ci(!!k),v):e},v.touchable=function(k){return arguments.length?(r=typeof k=="function"?k:ci(!!k),v):r},v.extent=function(k){return arguments.length?(t=typeof k=="function"?k:ci([[+k[0][0],+k[0][1]],[+k[1][0],+k[1][1]]]),v):t},v.scaleExtent=function(k){return arguments.length?(s[0]=+k[0],s[1]=+k[1],v):[s[0],s[1]]},v.translateExtent=function(k){return arguments.length?(i[0][0]=+k[0][0],i[1][0]=+k[1][0],i[0][1]=+k[0][1],i[1][1]=+k[1][1],v):[[i[0][0],i[0][1]],[i[1][0],i[1][1]]]},v.constrain=function(k){return arguments.length?(n=k,v):n},v.duration=function(k){return arguments.length?(a=+k,v):a},v.interpolate=function(k){return arguments.length?(l=k,v):l},v.on=function(){var k=c.on.apply(c,arguments);return k===c?v:k},v.clickDistance=function(k){return arguments.length?(m=(k=+k)*k,v):Math.sqrt(m)},v.tapDistance=function(k){return arguments.length?(y=+k,v):y},v}var st={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:t,sourceHandle:n,targetHandle:o})=>`Couldn't create edge for ${e} handle id: "${e==="source"?n:o}", edge id: ${t}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},po=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],wl=["Enter"," ","Escape"],yl={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:t,y:n})=>`Moved selected node ${e}. New position, x: ${t}, y: ${n}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},pn;(function(e){e.Strict="strict",e.Loose="loose"})(pn||(pn={}));var Qt;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(Qt||(Qt={}));var Tn;(function(e){e.Partial="partial",e.Full="full"})(Tn||(Tn={}));var bl={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},Vt;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(Vt||(Vt={}));var uo;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(uo||(uo={}));var te;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(te||(te={}));var td={[te.Left]:te.Right,[te.Right]:te.Left,[te.Top]:te.Bottom,[te.Bottom]:te.Top},vl=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,hd=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),xl=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var xr=(e,t=[0,0])=>{let{width:n,height:o}=ft(e),r=e.origin??t,s=n*r[0],i=o*r[1];return{x:e.position.x-s,y:e.position.y-i}},kl=(e,t={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let n=!1,o=e.reduce((r,s)=>{let i=typeof s=="string",a=!t.nodeLookup&&!i?s:void 0;return t.nodeLookup&&(a=i?t.nodeLookup.get(s):xl(s)?s:t.nodeLookup.get(s.id)),a?(n=!0,mi(r,fi(a,t.nodeOrigin))):r},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return n?gi(o):{x:0,y:0,width:0,height:0}},ho=(e,t={})=>{let n={x:1/0,y:1/0,x2:-1/0,y2:-1/0},o=!1;return e.forEach(r=>{(t.filter===void 0||t.filter(r))&&(n=mi(n,fi(r)),o=!0)}),o?gi(n):{x:0,y:0,width:0,height:0}},pi=(e,t,[n,o,r]=[0,0,1],s=!1,i=!1)=>{let a=(t.x-n)/r,l=(t.y-o)/r,c=t.width/r,f=t.height/r,h=[];for(let d of e.values()){let{measured:g,selectable:b=!0,hidden:m=!1}=d;if(i&&!b||m)continue;let y=g.width??d.width??d.initialWidth??0,v=g.height??d.height??d.initialHeight??0,{x:S,y:w}=d.internals.positionAbsolute,x=bd(a,l,c,f,S,w,y,v),E=y*v,_=s&&x>0;(!d.internals.handleBounds||_||x>=E||d.dragging)&&h.push(d)}return h},md=(e,t)=>{let n=new Set;return e.forEach(o=>{n.add(o.id)}),t.filter(o=>n.has(o.source)||n.has(o.target))};function $y(e,t){let n=new Map,o=t?.nodes?new Set(t.nodes.map(r=>r.id)):null;return e.forEach(r=>{let s;if(t?.includeHiddenNodes){let{width:i,height:a}=ft(r);s=i>0&&a>0}else s=!!(r.measured.width&&r.measured.height&&!r.hidden);s&&(!o||o.has(r.id))&&n.set(r.id,r)}),n}async function gd({nodes:e,width:t,height:n,panZoom:o,minZoom:r,maxZoom:s},i){if(e.size===0)return!0;let a=$y(e,i),l=ho(a),c=Sr(l,t,n,i?.minZoom??r,i?.maxZoom??s,i?.padding??.1);return await o.setViewport(c,{duration:i?.duration,ease:i?.ease,interpolate:i?.interpolate}),!0}function Sl({nodeId:e,nextPosition:t,nodeLookup:n,nodeOrigin:o=[0,0],nodeExtent:r,onError:s}){let i=n.get(e),a=i.parentId?n.get(i.parentId):void 0,{x:l,y:c}=a?a.internals.positionAbsolute:{x:0,y:0},f=i.origin??o,h=i.extent||r;if(i.extent==="parent"&&!i.expandParent)if(!a)s?.("005",st.error005());else{let{width:g,height:b}=ft(a);g&&b&&(h=[[l,c],[l+g,c+b]])}else a&&On(i.extent)&&(h=[[i.extent[0][0]+l,i.extent[0][1]+c],[i.extent[1][0]+l,i.extent[1][1]+c]]);let d=On(h)?In(t,h,i.measured):t;return(i.measured.width===void 0||i.measured.height===void 0)&&s?.("015",st.error015()),{position:{x:d.x-l+(i.measured.width??0)*f[0],y:d.y-c+(i.measured.height??0)*f[1]},positionAbsolute:d}}async function wd({nodesToRemove:e=[],edgesToRemove:t=[],nodes:n,edges:o,onBeforeDelete:r}){let s=new Set(e.map(d=>d.id)),i=[];for(let d of n){if(d.deletable===!1)continue;let g=s.has(d.id),b=!g&&d.parentId&&i.find(m=>m.id===d.parentId);(g||b)&&i.push(d)}let a=new Set(t.map(d=>d.id)),l=o.filter(d=>d.deletable!==!1),f=md(i,l);for(let d of l)a.has(d.id)&&!f.find(b=>b.id===d.id)&&f.push(d);if(!r)return{edges:f,nodes:i};let h=await r({nodes:i,edges:f});return typeof h=="boolean"?h?{edges:f,nodes:i}:{edges:[],nodes:[]}:h}var fo=(e,t=0,n=1)=>Math.min(Math.max(e,t),n),In=(e={x:0,y:0},t,n)=>({x:fo(e.x,t[0][0],t[1][0]-(n?.width??0)),y:fo(e.y,t[0][1],t[1][1]-(n?.height??0))});function yd(e,t,n){let{width:o,height:r}=ft(n),{x:s,y:i}=n.internals.positionAbsolute;return In(e,[[s,i],[s+o,i+r]],t)}var nd=(e,t,n)=>e<t?fo(Math.abs(e-t),1,t)/t:e>n?-fo(Math.abs(e-n),1,t)/t:0,hi=(e,t,n=15,o=40)=>{let r=nd(e.x,o,t.width-o)*n,s=nd(e.y,o,t.height-o)*n;return[r,s]},mi=(e,t)=>({x:Math.min(e.x,t.x),y:Math.min(e.y,t.y),x2:Math.max(e.x2,t.x2),y2:Math.max(e.y2,t.y2)}),gl=({x:e,y:t,width:n,height:o})=>({x:e,y:t,x2:e+n,y2:t+o}),gi=({x:e,y:t,x2:n,y2:o})=>({x:e,y:t,width:n-e,height:o-t}),mo=(e,t=[0,0])=>{let{x:n,y:o}=xl(e)?e.internals.positionAbsolute:xr(e,t);return{x:n,y:o,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},fi=(e,t=[0,0])=>{let{x:n,y:o}=xl(e)?e.internals.positionAbsolute:xr(e,t);return{x:n,y:o,x2:n+(e.measured?.width??e.width??e.initialWidth??0),y2:o+(e.measured?.height??e.height??e.initialHeight??0)}},Nl=(e,t)=>gi(mi(gl(e),gl(t))),bd=(e,t,n,o,r,s,i,a)=>{let l=Math.max(0,Math.min(e+n,r+i)-Math.max(e,r)),c=Math.max(0,Math.min(t+o,s+a)-Math.max(t,s));return Math.ceil(l*c)},kr=(e,t)=>bd(e.x,e.y,e.width,e.height,t.x,t.y,t.width,t.height),_l=e=>ut(e.width)&&ut(e.height)&&ut(e.x)&&ut(e.y),ut=e=>!isNaN(e)&&isFinite(e),El=(e,t)=>(n,o)=>{},go=(e,t=[1,1])=>({x:t[0]*Math.round(e.x/t[0]),y:t[1]*Math.round(e.y/t[1])}),wo=({x:e,y:t},[n,o,r],s=!1,i=[1,1])=>{let a={x:(e-n)/r,y:(t-o)/r};return s?go(a,i):a},Dn=({x:e,y:t},[n,o,r])=>({x:e*r+n,y:t*r+o});function co(e,t){if(typeof e=="number")return Math.floor((t-t/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(n)}if(typeof e=="string"&&e.endsWith("%")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(t*n*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function Ly(e,t,n){if(typeof e=="string"||typeof e=="number"){let o=co(e,n),r=co(e,t);return{top:o,right:r,bottom:o,left:r,x:r*2,y:o*2}}if(typeof e=="object"){let o=co(e.top??e.y??0,n),r=co(e.bottom??e.y??0,n),s=co(e.left??e.x??0,t),i=co(e.right??e.x??0,t);return{top:o,right:i,bottom:r,left:s,x:s+i,y:o+r}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function Hy(e,t,n,o,r,s){let{x:i,y:a}=Dn(e,[t,n,o]),{x:l,y:c}=Dn({x:e.x+e.width,y:e.y+e.height},[t,n,o]),f=r-l,h=s-c;return{left:Math.floor(i),top:Math.floor(a),right:Math.floor(f),bottom:Math.floor(h)}}var Sr=(e,t,n,o,r,s)=>{let i=Ly(s,t,n),a=(t-i.x)/e.width,l=(n-i.y)/e.height,c=Math.min(a,l),f=fo(c,o,r),h=e.x+e.width/2,d=e.y+e.height/2,g=t/2-h*f,b=n/2-d*f,m=Hy(e,g,b,f,t,n),y={left:Math.min(m.left-i.left,0),top:Math.min(m.top-i.top,0),right:Math.min(m.right-i.right,0),bottom:Math.min(m.bottom-i.bottom,0)};return{x:g-y.left+y.right,y:b-y.top+y.bottom,zoom:f}},yo=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function On(e){return e!=null&&e!=="parent"}function ft(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function Cl(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function Ml(e,t={width:0,height:0},n,o,r){let s={...e},i=o.get(n);if(i){let a=i.origin||r;s.x+=i.internals.positionAbsolute.x-(t.width??0)*a[0],s.y+=i.internals.positionAbsolute.y-(t.height??0)*a[1]}return s}function Al(e,t){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}function vd(){let e,t;return{promise:new Promise((o,r)=>{e=o,t=r}),resolve:e,reject:t}}function xd(e){return{...yl,...e||{}}}function Tl(e){return e===null?null:e?"valid":"invalid"}function vr(e,{snapGrid:t=[0,0],snapToGrid:n=!1,transform:o,containerBounds:r}){let{x:s,y:i}=dt(e),a=wo({x:s-(r?.left??0),y:i-(r?.top??0)},o),{x:l,y:c}=n?go(a,t):a;return{xSnapped:l,ySnapped:c,...a}}var wi=e=>({width:e.offsetWidth,height:e.offsetHeight}),Il=e=>e?.getRootNode?.()||window?.document,zy=["INPUT","SELECT","TEXTAREA"];function Dl(e){let t=e.composedPath?.()?.[0]||e.target;return t?.nodeType!==1?!1:zy.includes(t.nodeName)||t.hasAttribute("contenteditable")||!!t.closest(".nokey")}var Ol=e=>"clientX"in e,dt=(e,t)=>{let n=Ol(e),o=n?e.clientX:e.touches?.[0].clientX,r=n?e.clientY:e.touches?.[0].clientY;return{x:o-(t?.left??0),y:r-(t?.top??0)}},od=(e,t,n,o,r)=>{let s=t.querySelectorAll(`.${e}`);return!s||!s.length?null:Array.from(s).map(i=>{let a=i.getBoundingClientRect();return{id:i.getAttribute("data-handleid"),type:e,nodeId:r,position:i.getAttribute("data-handlepos"),x:(a.left-n.left)/o,y:(a.top-n.top)/o,...wi(i)}})};function yi({sourceX:e,sourceY:t,targetX:n,targetY:o,sourceControlX:r,sourceControlY:s,targetControlX:i,targetControlY:a}){let l=e*.125+r*.375+i*.375+n*.125,c=t*.125+s*.375+a*.375+o*.125,f=Math.abs(l-e),h=Math.abs(c-t);return[l,c,f,h]}function ui(e,t){return e>=0?.5*e:t*25*Math.sqrt(-e)}function rd({pos:e,x1:t,y1:n,x2:o,y2:r,c:s}){switch(e){case te.Left:return[t-ui(t-o,s),n];case te.Right:return[t+ui(o-t,s),n];case te.Top:return[t,n-ui(n-r,s)];case te.Bottom:return[t,n+ui(r-n,s)]}}function bi({sourceX:e,sourceY:t,sourcePosition:n=te.Bottom,targetX:o,targetY:r,targetPosition:s=te.Top,curvature:i=.25}){let[a,l]=rd({pos:n,x1:e,y1:t,x2:o,y2:r,c:i}),[c,f]=rd({pos:s,x1:o,y1:r,x2:e,y2:t,c:i}),[h,d,g,b]=yi({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:a,sourceControlY:l,targetControlX:c,targetControlY:f});return[`M${e},${t} C${a},${l} ${c},${f} ${o},${r}`,h,d,g,b]}function Pl({sourceX:e,sourceY:t,targetX:n,targetY:o}){let r=Math.abs(n-e)/2,s=n<e?n+r:n-r,i=Math.abs(o-t)/2,a=o<t?o+i:o-i;return[s,a,r,i]}function kd({sourceNode:e,targetNode:t,selected:n=!1,zIndex:o=0,elevateOnSelect:r=!1,zIndexMode:s="basic"}){if(s==="manual")return o;let i=r&&n?o+1e3:o,a=Math.max(e.parentId||r&&e.selected?e.internals.z:0,t.parentId||r&&t.selected?t.internals.z:0);return i+a}function Sd({sourceNode:e,targetNode:t,width:n,height:o,transform:r}){let s=mi(fi(e),fi(t));s.x===s.x2&&(s.x2+=1),s.y===s.y2&&(s.y2+=1);let i={x:-r[0]/r[2],y:-r[1]/r[2],width:n/r[2],height:o/r[2]};return kr(i,gi(s))>0}var By=({source:e,sourceHandle:t,target:n,targetHandle:o})=>`xy-edge__${e}${t||""}-${n}${o||""}`,Vy=(e,t)=>t.some(n=>n.source===e.source&&n.target===e.target&&(n.sourceHandle===e.sourceHandle||!n.sourceHandle&&!e.sourceHandle)&&(n.targetHandle===e.targetHandle||!n.targetHandle&&!e.targetHandle)),Nd=(e,t,n={})=>{if(!e.source||!e.target)return n.onError?.("006",st.error006()),t;let o=n.getEdgeId||By,r;return vl(e)?r={...e}:r={...e,id:o(e)},Vy(r,t)?t:(r.sourceHandle===null&&delete r.sourceHandle,r.targetHandle===null&&delete r.targetHandle,t.concat(r))};function vi({sourceX:e,sourceY:t,targetX:n,targetY:o}){let[r,s,i,a]=Pl({sourceX:e,sourceY:t,targetX:n,targetY:o});return[`M ${e},${t}L ${n},${o}`,r,s,i,a]}var sd={[te.Left]:{x:-1,y:0},[te.Right]:{x:1,y:0},[te.Top]:{x:0,y:-1},[te.Bottom]:{x:0,y:1}},Fy=({source:e,sourcePosition:t=te.Bottom,target:n})=>t===te.Left||t===te.Right?e.x<n.x?{x:1,y:0}:{x:-1,y:0}:e.y<n.y?{x:0,y:1}:{x:0,y:-1},id=(e,t)=>Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2)),Ky=(e,t,n)=>e.x===t.x&&t.x===n.x&&(t.y-e.y)*(n.y-t.y)>=0||e.y===t.y&&t.y===n.y&&(t.x-e.x)*(n.x-t.x)>=0;function qy({source:e,sourcePosition:t=te.Bottom,target:n,targetPosition:o=te.Top,center:r,offset:s,stepPosition:i}){let a=sd[t],l=sd[o],c={x:e.x+a.x*s,y:e.y+a.y*s},f={x:n.x+l.x*s,y:n.y+l.y*s},h=Fy({source:c,sourcePosition:t,target:f}),d=h.x!==0?"x":"y",g=h[d],b=[],m,y,v={x:0,y:0},S={x:0,y:0},[,,w,x]=Pl({sourceX:e.x,sourceY:e.y,targetX:n.x,targetY:n.y});if(a[d]*l[d]===-1){d==="x"?(m=r.x??c.x+(f.x-c.x)*i,y=r.y??(c.y+f.y)/2):(m=r.x??(c.x+f.x)/2,y=r.y??c.y+(f.y-c.y)*i);let C=[{x:m,y:c.y},{x:m,y:f.y}],I=[{x:c.x,y},{x:f.x,y}];a[d]===g?b=d==="x"?C:I:b=d==="x"?I:C}else{let C=[{x:c.x,y:f.y}],I=[{x:f.x,y:c.y}];if(d==="x"?b=a.x===g?I:C:b=a.y===g?C:I,t===o){let k=Math.abs(e[d]-n[d]);if(k<=s){let T=Math.min(s-1,s-k);a[d]===g?v[d]=(c[d]>e[d]?-1:1)*T:S[d]=(f[d]>n[d]?-1:1)*T}}if(t!==o){let k=d==="x"?"y":"x",T=a[d]===l[k],D=c[k]>f[k],O=c[k]<f[k];(a[d]===1&&(!T&&D||T&&O)||a[d]!==1&&(!T&&O||T&&D))&&(b=d==="x"?C:I)}let Y={x:c.x+v.x,y:c.y+v.y},V={x:f.x+S.x,y:f.y+S.y},K=Math.max(Math.abs(Y.x-b[0].x),Math.abs(V.x-b[0].x)),F=Math.max(Math.abs(Y.y-b[0].y),Math.abs(V.y-b[0].y));K>=F?(m=(Y.x+V.x)/2,y=b[0].y):(m=b[0].x,y=(Y.y+V.y)/2)}let E={x:c.x+v.x,y:c.y+v.y},_={x:f.x+S.x,y:f.y+S.y},A=[];for(let C of[e,E,...b,_,n]){let[I,Y]=A.slice(-2);Y&&Ky(I,Y,C)&&A.pop(),A.push(C)}return[A,m,y,w,x]}function jy(e,t,n,o){let r=Math.min(id(e,t)/2,id(t,n)/2,o),{x:s,y:i}=t;if(e.x===s&&s===n.x||e.y===i&&i===n.y)return`L${s} ${i}`;if(e.y===i){let c=e.x<n.x?-1:1,f=e.y<n.y?1:-1;return`L ${s+r*c},${i}Q ${s},${i} ${s},${i+r*f}`}let a=e.x<n.x?1:-1,l=e.y<n.y?-1:1;return`L ${s},${i+r*l}Q ${s},${i} ${s+r*a},${i}`}function Nr({sourceX:e,sourceY:t,sourcePosition:n=te.Bottom,targetX:o,targetY:r,targetPosition:s=te.Top,borderRadius:i=5,centerX:a,centerY:l,offset:c=20,stepPosition:f=.5}){let[h,d,g,b,m]=qy({source:{x:e,y:t},sourcePosition:n,target:{x:o,y:r},targetPosition:s,center:{x:a,y:l},offset:c,stepPosition:f}),y=`M${h[0].x} ${h[0].y}`;for(let v=1;v<h.length-1;v++)y+=jy(h[v-1],h[v],h[v+1],i);return y+=`L${h[h.length-1].x} ${h[h.length-1].y}`,[y,d,g,b,m]}function ad(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function _d(e){let{sourceNode:t,targetNode:n}=e;if(!ad(t)||!ad(n))return null;let o=t.internals.handleBounds||ld(t.handles),r=n.internals.handleBounds||ld(n.handles),s=cd(o?.source??[],e.sourceHandle),i=cd(e.connectionMode===pn.Strict?r?.target??[]:(r?.target??[]).concat(r?.source??[]),e.targetHandle);if(!s||!i)return e.onError?.("008",st.error008(s?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let a=s?.position||te.Bottom,l=i?.position||te.Top,c=hn(t,s,a),f=hn(n,i,l);return{sourceX:c.x,sourceY:c.y,targetX:f.x,targetY:f.y,sourcePosition:a,targetPosition:l}}function ld(e){if(!e)return null;let t=[],n=[];for(let o of e)o.width=o.width??1,o.height=o.height??1,o.type==="source"?t.push(o):o.type==="target"&&n.push(o);return{source:t,target:n}}function hn(e,t,n=te.Left,o=!1){let r=(t?.x??0)+e.internals.positionAbsolute.x,s=(t?.y??0)+e.internals.positionAbsolute.y,{width:i,height:a}=t??ft(e);if(o)return{x:r+i/2,y:s+a/2};switch(t?.position??n){case te.Top:return{x:r+i/2,y:s};case te.Right:return{x:r+i,y:s+a/2};case te.Bottom:return{x:r+i/2,y:s+a};case te.Left:return{x:r,y:s+a/2}}}function cd(e,t){return e&&(t?e.find(n=>n.id===t):e[0])||null}function xi(e,t){return e?typeof e=="string"?e:`${t?`${t}__`:""}${Object.keys(e).sort().map(o=>`${o}=${e[o]}`).join("&")}`:""}function Ed(e,{id:t,defaultColor:n,defaultMarkerStart:o,defaultMarkerEnd:r}){let s=new Set;return e.reduce((i,a)=>([a.markerStart||o,a.markerEnd||r].forEach(l=>{if(l&&typeof l=="object"){let c=xi(l,t);s.has(c)||(i.push({id:c,color:l.color||n,...l}),s.add(c))}}),i),[]).sort((i,a)=>i.id.localeCompare(a.id))}var Cd=1e3,Uy=10,Rl={nodeOrigin:[0,0],nodeExtent:po,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},Yy={...Rl,checkEquality:!0};function $l(e,t){let n={...e};for(let o in t)t[o]!==void 0&&(n[o]=t[o]);return n}function Md(e,t,n){let o=$l(Rl,n);for(let r of e.values())if(r.parentId)Hl(r,e,t,o);else{let s=xr(r,o.nodeOrigin),i=On(r.extent)?r.extent:o.nodeExtent,a=In(s,i,ft(r));r.internals.positionAbsolute=a}}function Wy(e,t){if(!e.handles)return e.measured?t?.internals.handleBounds:void 0;let n=[],o=[];for(let r of e.handles){let s={id:r.id,width:r.width??1,height:r.height??1,nodeId:e.id,x:r.x,y:r.y,position:r.position,type:r.type};r.type==="source"?n.push(s):r.type==="target"&&o.push(s)}return{source:n,target:o}}function Ll(e){return e==="manual"}function ki(e,t,n,o={}){let r=$l(Yy,o),s={i:0},i=new Map(t),a=r?.elevateNodesOnSelect&&!Ll(r.zIndexMode)?Cd:0,l=e.length>0,c=!1;t.clear(),n.clear();for(let f of e){let h=i.get(f.id);if(r.checkEquality&&f===h?.internals.userNode)t.set(f.id,h);else{let d=xr(f,r.nodeOrigin),g=On(f.extent)?f.extent:r.nodeExtent,b=In(d,g,ft(f));h={...r.defaults,...f,measured:{width:f.measured?.width,height:f.measured?.height},internals:{positionAbsolute:b,handleBounds:Wy(f,h),z:Ad(f,a,r.zIndexMode),userNode:f}},t.set(f.id,h)}(h.measured===void 0||h.measured.width===void 0||h.measured.height===void 0)&&!h.hidden&&(l=!1),f.parentId&&Hl(h,t,n,o,s),c||(c=f.selected??!1)}return{nodesInitialized:l,hasSelectedNodes:c}}function Xy(e,t){if(!e.parentId)return;let n=t.get(e.parentId);n?n.set(e.id,e):t.set(e.parentId,new Map([[e.id,e]]))}function Hl(e,t,n,o,r){let{elevateNodesOnSelect:s,nodeOrigin:i,nodeExtent:a,zIndexMode:l}=$l(Rl,o),c=e.parentId,f=t.get(c);if(!f){console.warn(`Parent node ${c} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}Xy(e,n),r&&!f.parentId&&f.internals.rootParentIndex===void 0&&l==="auto"&&(f.internals.rootParentIndex=++r.i,f.internals.z=f.internals.z+r.i*Uy),r&&f.internals.rootParentIndex!==void 0&&(r.i=f.internals.rootParentIndex);let h=s&&!Ll(l)?Cd:0,{x:d,y:g,z:b}=Gy(e,f,i,a,h,l),{positionAbsolute:m}=e.internals,y=d!==m.x||g!==m.y;(y||b!==e.internals.z)&&t.set(e.id,{...e,internals:{...e.internals,positionAbsolute:y?{x:d,y:g}:m,z:b}})}function Ad(e,t,n){let o=ut(e.zIndex)?e.zIndex:0;return Ll(n)?o:o+(e.selected?t:0)}function Gy(e,t,n,o,r,s){let{x:i,y:a}=t.internals.positionAbsolute,l=ft(e),c=xr(e,n),f=On(e.extent)?In(c,e.extent,l):c,h=In({x:i+f.x,y:a+f.y},o,l);e.extent==="parent"&&(h=yd(h,l,t));let d=Ad(e,r,s),g=t.internals.z??0;return{x:h.x,y:h.y,z:g>=d?g+1:d}}function Si(e,t,n,o=[0,0]){let r=[],s=new Map;for(let i of e){let a=t.get(i.parentId);if(!a)continue;let l=s.get(i.parentId)?.expandedRect??mo(a),c=Nl(l,i.rect);s.set(i.parentId,{expandedRect:c,parent:a})}return s.size>0&&s.forEach(({expandedRect:i,parent:a},l)=>{let c=a.internals.positionAbsolute,f=ft(a),h=a.origin??o,d=i.x<c.x?Math.round(Math.abs(c.x-i.x)):0,g=i.y<c.y?Math.round(Math.abs(c.y-i.y)):0,b=Math.max(f.width,Math.round(i.width)),m=Math.max(f.height,Math.round(i.height)),y=(b-f.width)*h[0],v=(m-f.height)*h[1];(d>0||g>0||y||v)&&(r.push({id:l,type:"position",position:{x:a.position.x-d+y,y:a.position.y-g+v}}),n.get(l)?.forEach(S=>{e.some(w=>w.id===S.id)||r.push({id:S.id,type:"position",position:{x:S.position.x+d,y:S.position.y+g}})})),(f.width<i.width||f.height<i.height||d||g)&&r.push({id:l,type:"dimensions",setAttributes:!0,dimensions:{width:b+(d?h[0]*d-y:0),height:m+(g?h[1]*g-v:0)}})}),r}function Td(e,t,n,o,r,s,i){let a=o?.querySelector(".xyflow__viewport"),l=!1;if(!a)return{changes:[],updatedInternals:l};let c=[],f=window.getComputedStyle(a),{m22:h}=new window.DOMMatrixReadOnly(f.transform),d=[];for(let g of e.values()){let b=t.get(g.id);if(!b)continue;if(b.hidden){t.set(b.id,{...b,internals:{...b.internals,handleBounds:void 0}}),l=!0;continue}let m=wi(g.nodeElement),y=b.measured.width!==m.width||b.measured.height!==m.height;if(!!(m.width&&m.height&&(y||!b.internals.handleBounds||g.force))){let S=g.nodeElement.getBoundingClientRect(),w=On(b.extent)?b.extent:s,{positionAbsolute:x}=b.internals;if(b.parentId&&b.extent==="parent"){let _=t.get(b.parentId);_&&(x=yd(x,m,_))}else w&&(x=In(x,w,m));let E={...b,measured:m,internals:{...b.internals,positionAbsolute:x,handleBounds:{source:od("source",g.nodeElement,S,h,b.id),target:od("target",g.nodeElement,S,h,b.id)}}};t.set(b.id,E),b.parentId&&Hl(E,t,n,{nodeOrigin:r,zIndexMode:i}),l=!0,y&&(c.push({id:b.id,type:"dimensions",dimensions:m}),b.expandParent&&b.parentId&&d.push({id:b.id,parentId:b.parentId,rect:mo(E,r)}))}}if(d.length>0){let g=Si(d,t,n,r);c.push(...g)}return{changes:c,updatedInternals:l}}async function Id({delta:e,panZoom:t,transform:n,translateExtent:o,width:r,height:s}){if(!t||!e.x&&!e.y)return!1;let i=await t.setViewportConstrained({x:n[0]+e.x,y:n[1]+e.y,zoom:n[2]},[[0,0],[r,s]],o);return!!i&&(i.x!==n[0]||i.y!==n[1]||i.k!==n[2])}function ud(e,t,n,o,r,s){let i=r,a=o.get(i)||new Map;o.set(i,a.set(n,t)),i=`${r}-${e}`;let l=o.get(i)||new Map;if(o.set(i,l.set(n,t)),s){i=`${r}-${e}-${s}`;let c=o.get(i)||new Map;o.set(i,c.set(n,t))}}function zl(e,t,n){e.clear(),t.clear();for(let o of n){let{source:r,target:s,sourceHandle:i=null,targetHandle:a=null}=o,l={edgeId:o.id,source:r,target:s,sourceHandle:i,targetHandle:a},c=`${r}-${i}--${s}-${a}`,f=`${s}-${a}--${r}-${i}`;ud("source",l,f,e,r,i),ud("target",l,c,e,s,a),t.set(o.id,o)}}function Dd(e,t){if(!e.parentId)return!1;let n=t.get(e.parentId);return n?n.selected?!0:Dd(n,t):!1}function dd(e,t,n){let o=e;do{if(o?.matches?.(t))return!0;if(o===n)return!1;o=o?.parentElement}while(o);return!1}function Zy(e,t,n,o,r){let s=new Map;for(let[i,a]of e)if((r?a.id===o:a.selected||a.id===o)&&(r||!a.parentId||!Dd(a,e))&&(a.draggable||t&&typeof a.draggable>"u")){let c=e.get(i);c&&s.set(i,{id:i,position:c.position||{x:0,y:0},distance:{x:n.x-c.internals.positionAbsolute.x,y:n.y-c.internals.positionAbsolute.y},extent:c.extent,parentId:c.parentId,origin:c.origin,expandParent:c.expandParent,internals:{positionAbsolute:c.internals.positionAbsolute||{x:0,y:0}},measured:{width:c.measured.width??0,height:c.measured.height??0}})}return s}function pl({nodeId:e,dragItems:t,nodeLookup:n,dragging:o=!0}){let r=[];for(let[i,a]of t){let l=n.get(i)?.internals.userNode;l&&r.push({...l,position:a.position,dragging:o})}if(!e)return[r[0],r];let s=n.get(e)?.internals.userNode;return[s?{...s,position:t.get(e)?.position||s.position,dragging:o}:r[0],r]}function Jy({dragItems:e,snapGrid:t,x:n,y:o}){let r=e.values().next().value;if(!r)return null;let s={x:n-r.distance.x,y:o-r.distance.y},i=go(s,t);return{x:i.x-s.x,y:i.y-s.y}}function Od({onNodeMouseDown:e,getStoreItems:t,onDragStart:n,onDrag:o,onDragStop:r}){let s={x:null,y:null},i=0,a=new Map,l=!1,c={x:0,y:0},f=null,h=!1,d=null,g=!1,b=!1,m=null;function y({noDragClassName:S,handleSelector:w,domNode:x,isSelectable:E,nodeId:_,nodeClickDistance:A=0}){d=Ue(x);function C({x:K,y:F}){let{nodeLookup:k,nodeExtent:T,snapGrid:D,snapToGrid:O,nodeOrigin:L,onNodeDrag:H,onSelectionDrag:q,onError:j,updateNodePositions:X}=t();s={x:K,y:F};let re=!1,Q=a.size>1,G=Q&&T?gl(ho(a)):null,ae=Q&&O?Jy({dragItems:a,snapGrid:D,x:K,y:F}):null;for(let[se,z]of a){if(!k.has(se))continue;let Z={x:K-z.distance.x,y:F-z.distance.y};O&&(Z=ae?{x:Math.round(Z.x+ae.x),y:Math.round(Z.y+ae.y)}:go(Z,D));let de=null;if(Q&&T&&!z.extent&&G){let{positionAbsolute:ne}=z.internals,fe=ne.x-G.x+T[0][0],me=ne.x+z.measured.width-G.x2+T[1][0],xe=ne.y-G.y+T[0][1],Ae=ne.y+z.measured.height-G.y2+T[1][1];de=[[fe,xe],[me,Ae]]}let{position:le,positionAbsolute:J}=Sl({nodeId:se,nextPosition:Z,nodeLookup:k,nodeExtent:de||T,nodeOrigin:L,onError:j});re=re||z.position.x!==le.x||z.position.y!==le.y,z.position=le,z.internals.positionAbsolute=J}if(b=b||re,!!re&&(X(a,!0),m&&(o||H||!_&&q))){let[se,z]=pl({nodeId:_,dragItems:a,nodeLookup:k});o?.(m,a,se,z),H?.(m,se,z),_||q?.(m,z)}}async function I(){if(!f)return;let{transform:K,panBy:F,autoPanSpeed:k,autoPanOnNodeDrag:T}=t();if(!T){l=!1,cancelAnimationFrame(i);return}let[D,O]=hi(c,f,k);(D!==0||O!==0)&&(s.x=(s.x??0)-D/K[2],s.y=(s.y??0)-O/K[2],await F({x:D,y:O})&&C(s)),i=requestAnimationFrame(I)}function Y(K){let{nodeLookup:F,multiSelectionActive:k,nodesDraggable:T,transform:D,snapGrid:O,snapToGrid:L,selectNodesOnDrag:H,onNodeDragStart:q,onSelectionDragStart:j,unselectNodesAndEdges:X}=t();h=!0;let re=!!_&&!k&&!F.get(_)?.selected;(!H||!E)&&!k&&_&&(F.get(_)?.selected||X()),E&&H&&_&&e?.(_);let Q=vr(K.sourceEvent,{transform:D,snapGrid:O,snapToGrid:L,containerBounds:f});if(s=Q,a=Zy(F,T,Q,_,re),a.size>0&&(n||q||!_&&j)){let[G,ae]=pl({nodeId:_,dragItems:a,nodeLookup:F});n?.(K.sourceEvent,a,G,ae),q?.(K.sourceEvent,G,ae),_||j?.(K.sourceEvent,ae)}}let V=za().clickDistance(A).on("start",K=>{let{domNode:F,nodeDragThreshold:k,transform:T,snapGrid:D,snapToGrid:O}=t();f=F?.getBoundingClientRect()||null,g=!1,b=!1,m=K.sourceEvent,k===0&&Y(K),s=vr(K.sourceEvent,{transform:T,snapGrid:D,snapToGrid:O,containerBounds:f}),c=dt(K.sourceEvent,f)}).on("drag",K=>{let{autoPanOnNodeDrag:F,transform:k,snapGrid:T,snapToGrid:D,nodeDragThreshold:O,nodeLookup:L}=t(),H=vr(K.sourceEvent,{transform:k,snapGrid:T,snapToGrid:D,containerBounds:f});if(m=K.sourceEvent,(K.sourceEvent.type==="touchmove"&&K.sourceEvent.touches.length>1||_&&!L.has(_))&&(g=!0),!g){if(!l&&F&&h&&(l=!0,I()),!h){let q=dt(K.sourceEvent,f),j=q.x-c.x,X=q.y-c.y;Math.sqrt(j*j+X*X)>O&&Y(K)}(s.x!==H.xSnapped||s.y!==H.ySnapped)&&a&&h&&(c=dt(K.sourceEvent,f),C(H))}}).on("end",K=>{if(!h||g){g&&a.size>0&&t().updateNodePositions(a,!1);return}if(l=!1,h=!1,cancelAnimationFrame(i),a.size>0){let{nodeLookup:F,updateNodePositions:k,onNodeDragStop:T,onSelectionDragStop:D}=t();if(b&&(k(a,!1),b=!1),r||T||!_&&D){let[O,L]=pl({nodeId:_,dragItems:a,nodeLookup:F,dragging:!1});r?.(K.sourceEvent,a,O,L),T?.(K.sourceEvent,O,L),_||D?.(K.sourceEvent,L)}}}).filter(K=>{let F=K.target;return!K.button&&(!S||!dd(F,`.${S}`,x))&&(!w||dd(F,w,x))});d.call(V)}function v(){d?.on(".drag",null)}return{update:y,destroy:v}}function Qy(e,t,n){let o=[],r={x:e.x-n,y:e.y-n,width:n*2,height:n*2};for(let s of t.values())kr(r,mo(s))>0&&o.push(s);return o}var eb=250;function tb(e,t,n,o){let r=[],s=1/0,i=Qy(e,n,t+eb);for(let a of i){let l=[...a.internals.handleBounds?.source??[],...a.internals.handleBounds?.target??[]];for(let c of l){if(o.nodeId===c.nodeId&&o.type===c.type&&o.id===c.id)continue;let{x:f,y:h}=hn(a,c,c.position,!0),d=Math.sqrt(Math.pow(f-e.x,2)+Math.pow(h-e.y,2));d>t||(d<s?(r=[{...c,x:f,y:h}],s=d):d===s&&r.push({...c,x:f,y:h}))}}if(!r.length)return null;if(r.length>1){let a=o.type==="source"?"target":"source";return r.find(l=>l.type===a)??r[0]}return r[0]}function Pd(e,t,n,o,r,s=!1){let i=o.get(e);if(!i)return null;let a=r==="strict"?i.internals.handleBounds?.[t]:[...i.internals.handleBounds?.source??[],...i.internals.handleBounds?.target??[]],l=(n?a?.find(c=>c.id===n):a?.[0])??null;return l&&s?{...l,...hn(i,l,l.position,!0)}:l}function Rd(e,t){return e||(t?.classList.contains("target")?"target":t?.classList.contains("source")?"source":null)}function nb(e,t){let n=null;return t?n=!0:e&&!t&&(n=!1),n}var $d=()=>!0;function ob(e,{connectionMode:t,connectionRadius:n,handleId:o,nodeId:r,edgeUpdaterType:s,isTarget:i,domNode:a,nodeLookup:l,lib:c,autoPanOnConnect:f,flowId:h,panBy:d,cancelConnection:g,onConnectStart:b,onConnect:m,onConnectEnd:y,isValidConnection:v=$d,onReconnectEnd:S,updateConnection:w,getTransform:x,getFromHandle:E,autoPanSpeed:_,dragThreshold:A=1,handleDomNode:C}){let I=Il(e.target),Y=0,V,{x:K,y:F}=dt(e),k=Rd(s,C),T=a?.getBoundingClientRect(),D=!1;if(!T||!k)return;let O=Pd(r,k,o,l,t);if(!O)return;let L=dt(e,T),H=!1,q=null,j=!1,X=null;function re(){if(!f||!T)return;let[le,J]=hi(L,T,_);d({x:le,y:J}),Y=requestAnimationFrame(re)}let Q={...O,nodeId:r,type:k,position:O.position},G=l.get(r),se={inProgress:!0,isValid:null,from:hn(G,Q,te.Left,!0),fromHandle:Q,fromPosition:Q.position,fromNode:G,to:L,toHandle:null,toPosition:td[Q.position],toNode:null,pointer:L};function z(){D=!0,w(se),b?.(e,{nodeId:r,handleId:o,handleType:k})}A===0&&z();function Z(le){if(!D){let{x:Ae,y:Ye}=dt(le),We=Ae-K,it=Ye-F;if(!(We*We+it*it>A*A))return;z()}if(!E()||!Q){de(le);return}let J=x();L=dt(le,T),V=tb(wo(L,J,!1,[1,1]),n,l,Q),H||(re(),H=!0);let ne=Ld(le,{handle:V,connectionMode:t,fromNodeId:r,fromHandleId:o,fromType:i?"target":"source",isValidConnection:v,doc:I,lib:c,flowId:h,nodeLookup:l});X=ne.handleDomNode,q=ne.connection,j=nb(!!V,ne.isValid);let fe=l.get(r),me=fe?hn(fe,Q,te.Left,!0):se.from,xe={...se,from:me,isValid:j,to:ne.toHandle&&j?Dn({x:ne.toHandle.x,y:ne.toHandle.y},J):L,toHandle:ne.toHandle,toPosition:j&&ne.toHandle?ne.toHandle.position:td[Q.position],toNode:ne.toHandle?l.get(ne.toHandle.nodeId):null,pointer:L};w(xe),se=xe}function de(le){if(!("touches"in le&&le.touches.length>0)){if(D){(V||X)&&q&&j&&m?.(q);let{inProgress:J,...ne}=se,fe={...ne,toPosition:se.toHandle?se.toPosition:null};y?.(le,fe),s&&S?.(le,fe)}g(),cancelAnimationFrame(Y),H=!1,j=!1,q=null,X=null,I.removeEventListener("mousemove",Z),I.removeEventListener("mouseup",de),I.removeEventListener("touchmove",Z),I.removeEventListener("touchend",de)}}I.addEventListener("mousemove",Z),I.addEventListener("mouseup",de),I.addEventListener("touchmove",Z),I.addEventListener("touchend",de)}function Ld(e,{handle:t,connectionMode:n,fromNodeId:o,fromHandleId:r,fromType:s,doc:i,lib:a,flowId:l,isValidConnection:c=$d,nodeLookup:f}){let h=s==="target",d=t?i.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`):null,{x:g,y:b}=dt(e),m=i.elementFromPoint(g,b),y=m?.classList.contains(`${a}-flow__handle`)?m:d,v={handleDomNode:y,isValid:!1,connection:null,toHandle:null};if(y){let S=Rd(void 0,y),w=y.getAttribute("data-nodeid"),x=y.getAttribute("data-handleid"),E=y.classList.contains("connectable"),_=y.classList.contains("connectableend");if(!w||!S)return v;let A={source:h?w:o,sourceHandle:h?x:r,target:h?o:w,targetHandle:h?r:x};v.connection=A;let I=E&&_&&(n===pn.Strict?h&&S==="source"||!h&&S==="target":w!==o||x!==r);v.isValid=I&&c(A),v.toHandle=Pd(w,S,x,f,n,!0)}return v}var Ni={onPointerDown:ob,isValid:Ld};function Hd({domNode:e,panZoom:t,getTransform:n,getViewScale:o}){let r=Ue(e);function s({translateExtent:a,width:l,height:c,zoomStep:f=1,pannable:h=!0,zoomable:d=!0,inversePan:g=!1}){let b=w=>{if(w.sourceEvent.type!=="wheel"||!t)return;let x=n(),E=w.sourceEvent.ctrlKey&&yo()?10:1,_=-w.sourceEvent.deltaY*(w.sourceEvent.deltaMode===1?.05:w.sourceEvent.deltaMode?1:.002)*f,A=x[2]*Math.pow(2,_*E);t.scaleTo(A)},m=[0,0],y=w=>{(w.sourceEvent.type==="mousedown"||w.sourceEvent.type==="touchstart")&&(m=[w.sourceEvent.clientX??w.sourceEvent.touches[0].clientX,w.sourceEvent.clientY??w.sourceEvent.touches[0].clientY])},v=w=>{let x=n();if(w.sourceEvent.type!=="mousemove"&&w.sourceEvent.type!=="touchmove"||!t)return;let E=[w.sourceEvent.clientX??w.sourceEvent.touches[0].clientX,w.sourceEvent.clientY??w.sourceEvent.touches[0].clientY],_=[E[0]-m[0],E[1]-m[1]];m=E;let A=o()*Math.max(x[2],Math.log(x[2]))*(g?-1:1),C={x:x[0]-_[0]*A,y:x[1]-_[1]*A},I=[[0,0],[l,c]];t.setViewportConstrained({x:C.x,y:C.y,zoom:x[2]},I,a)},S=fl().on("start",y).on("zoom",h?v:null).on("zoom.wheel",d?b:null);r.call(S,{})}function i(){r.on("zoom",null)}return{update:s,destroy:i,pointer:Qe}}var _i=e=>({x:e.x,y:e.y,zoom:e.k}),hl=({x:e,y:t,zoom:n})=>br.translate(e,t).scale(n),fn=(e,t)=>e.target.closest(`.${t}`),zd=(e,t)=>t===2&&Array.isArray(e)&&e.includes(2),rb=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,ml=(e,t=0,n=rb,o=()=>{})=>{let r=typeof t=="number"&&t>0;return r||o(),r?e.transition().duration(t).ease(n).on("end",o):e},Bd=e=>{let t=e.ctrlKey&&yo()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*t};function sb({zoomPanValues:e,noWheelClassName:t,d3Selection:n,d3Zoom:o,panOnScrollMode:r,panOnScrollSpeed:s,zoomOnPinch:i,onPanZoomStart:a,onPanZoom:l,onPanZoomEnd:c}){return f=>{if(fn(f,t))return f.ctrlKey&&f.preventDefault(),!1;f.preventDefault(),f.stopImmediatePropagation();let h=n.property("__zoom").k||1;if(f.ctrlKey&&i){let y=Qe(f),v=Bd(f),S=h*Math.pow(2,v);o.scaleTo(n,S,y,f);return}let d=f.deltaMode===1?20:1,g=r===Qt.Vertical?0:f.deltaX*d,b=r===Qt.Horizontal?0:f.deltaY*d;!yo()&&f.shiftKey&&r!==Qt.Vertical&&(g=f.deltaY*d,b=0),o.translateBy(n,-(g/h)*s,-(b/h)*s,{internal:!0});let m=_i(n.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?l?.(f,m):(e.isPanScrolling=!0,a?.(f,m)),e.panScrollTimeout=setTimeout(()=>{c?.(f,m),e.isPanScrolling=!1},150)}}function ib({noWheelClassName:e,preventScrolling:t,d3ZoomHandler:n}){return function(o,r){let s=o.type==="wheel",i=!t&&s&&!o.ctrlKey,a=fn(o,e);if(o.ctrlKey&&s&&a&&o.preventDefault(),i||a)return null;o.preventDefault(),n.call(this,o,r)}}function ab({zoomPanValues:e,onDraggingChange:t,onPanZoomStart:n}){return o=>{if(o.sourceEvent?.internal)return;let r=_i(o.transform);e.mouseButton=o.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=r,o.sourceEvent?.type==="mousedown"&&t(!0),n&&n?.(o.sourceEvent,r)}}function lb({zoomPanValues:e,panOnDrag:t,onPaneContextMenu:n,onTransformChange:o,onPanZoom:r}){return s=>{e.usedRightMouseButton=!!(n&&zd(t,e.mouseButton??0)),s.sourceEvent?.sync||o([s.transform.x,s.transform.y,s.transform.k]),r&&!s.sourceEvent?.internal&&r?.(s.sourceEvent,_i(s.transform))}}function cb({zoomPanValues:e,panOnDrag:t,panOnScroll:n,onDraggingChange:o,onPanZoomEnd:r,onPaneContextMenu:s}){return i=>{if(!i.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,s&&zd(t,e.mouseButton??0)&&!e.usedRightMouseButton&&i.sourceEvent&&s(i.sourceEvent),e.usedRightMouseButton=!1,o(!1),r)){let a=_i(i.transform);e.prevViewport=a,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{r?.(i.sourceEvent,a)},n?150:0)}}}function ub({panActivationKeyPressed:e,zoomActivationKeyPressed:t,zoomOnScroll:n,zoomOnPinch:o,panOnDrag:r,panOnScroll:s,zoomOnDoubleClick:i,userSelectionActive:a,noWheelClassName:l,noPanClassName:c,lib:f,connectionInProgress:h}){return d=>{let g=t||n,b=o&&d.ctrlKey,m=d.type==="wheel";if(d.button===1&&d.type==="mousedown"&&(fn(d,`${f}-flow__node`)||fn(d,`${f}-flow__edge`)||fn(d,`${f}-flow__selection`)||fn(d,`${f}-flow__nodesselection`)))return!0;if(!r&&!g&&!s&&!i&&!o||a||h&&!m||fn(d,l)&&m||fn(d,c)&&(!m||s&&m&&!t)||!o&&d.ctrlKey&&m)return!1;if(!o&&d.type==="touchstart"&&d.touches?.length>1)return d.preventDefault(),!1;if(!g&&!s&&!b&&m||!r&&(d.type==="mousedown"||d.type==="touchstart")||Array.isArray(r)&&!r.includes(d.button)&&d.type==="mousedown")return!1;let y=Array.isArray(r)&&r.includes(d.button)||!d.button||d.button<=1;return(!d.ctrlKey||m||e)&&y}}function Vd({domNode:e,minZoom:t,maxZoom:n,translateExtent:o,viewport:r,onPanZoom:s,onPanZoomStart:i,onPanZoomEnd:a,onDraggingChange:l}){let c={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},f=e.getBoundingClientRect(),h=[[0,0],[f.width,f.height]],d=typeof ResizeObserver<"u"?new ResizeObserver(F=>{let k=F[0];k?.contentRect&&(h=[[0,0],[k.contentRect.width,k.contentRect.height]])}):null;d?.observe(e);let g=fl().extent(()=>h).scaleExtent([t,n]).translateExtent(o),b=Ue(e).call(g);x({x:r.x,y:r.y,zoom:fo(r.zoom,t,n)},[[0,0],[f.width,f.height]],o);let m=b.on("wheel.zoom"),y=b.on("dblclick.zoom");g.wheelDelta(Bd);async function v(F,k){return b?new Promise(T=>{g?.interpolate(k?.interpolate==="linear"?so:io).transform(ml(b,k?.duration,k?.ease,()=>T(!0)),F)}):!1}function S({noWheelClassName:F,noPanClassName:k,onPaneContextMenu:T,userSelectionActive:D,panOnScroll:O,panOnDrag:L,panOnScrollMode:H,panOnScrollSpeed:q,preventScrolling:j,zoomOnPinch:X,zoomOnScroll:re,zoomOnDoubleClick:Q,panActivationKeyPressed:G=!1,zoomActivationKeyPressed:ae,lib:se,onTransformChange:z,connectionInProgress:Z,paneClickDistance:de,selectionOnDrag:le}){D&&!c.isZoomingOrPanning&&g.on("zoom",null);let J=O&&!ae&&!D;g.clickDistance(le?1/0:!ut(de)||de<0?0:de);let ne=J?sb({zoomPanValues:c,noWheelClassName:F,d3Selection:b,d3Zoom:g,panOnScrollMode:H,panOnScrollSpeed:q,zoomOnPinch:X,onPanZoomStart:i,onPanZoom:s,onPanZoomEnd:a}):ib({noWheelClassName:F,preventScrolling:j,d3ZoomHandler:m});b.on("wheel.zoom",ne,{passive:!1});let fe=ab({zoomPanValues:c,onDraggingChange:l,onPanZoomStart:i});g.on("start",fe);let me=lb({zoomPanValues:c,panOnDrag:L,onPaneContextMenu:!!T,onPanZoom:s,onTransformChange:z});g.on("zoom",me);let xe=cb({zoomPanValues:c,panOnDrag:L,panOnScroll:O,onPaneContextMenu:T,onPanZoomEnd:a,onDraggingChange:l});g.on("end",xe);let Ae=ub({panActivationKeyPressed:G,zoomActivationKeyPressed:ae,panOnDrag:L,zoomOnScroll:re,panOnScroll:O,zoomOnDoubleClick:Q,zoomOnPinch:X,userSelectionActive:D,noPanClassName:k,noWheelClassName:F,lib:se,connectionInProgress:Z});g.filter(Ae),Q?b.on("dblclick.zoom",y):b.on("dblclick.zoom",null)}function w(){g.on("zoom",null),d?.disconnect()}async function x(F,k,T){let D=hl(F),O=g?.constrain()(D,k,T);return O&&await v(O),O}async function E(F,k){let T=hl(F);return await v(T,k),T}function _(F){if(b){let k=hl(F),T=b.property("__zoom");(T.k!==F.zoom||T.x!==F.x||T.y!==F.y)&&g?.transform(b,k,null,{sync:!0})}}function A(){let F=b?dl(b.node()):{x:0,y:0,k:1};return{x:F.x,y:F.y,zoom:F.k}}async function C(F,k){return b?new Promise(T=>{g?.interpolate(k?.interpolate==="linear"?so:io).scaleTo(ml(b,k?.duration,k?.ease,()=>T(!0)),F)}):!1}async function I(F,k){return b?new Promise(T=>{g?.interpolate(k?.interpolate==="linear"?so:io).scaleBy(ml(b,k?.duration,k?.ease,()=>T(!0)),F)}):!1}function Y(F){g?.scaleExtent(F)}function V(F){g?.translateExtent(F)}function K(F){let k=!ut(F)||F<0?0:F;g?.clickDistance(k)}return{update:S,destroy:w,setViewport:E,setViewportConstrained:x,getViewport:A,scaleTo:C,scaleBy:I,setScaleExtent:Y,setTranslateExtent:V,syncViewport:_,setClickDistance:K}}var mn;(function(e){e.Line="line",e.Handle="handle"})(mn||(mn={}));function db({width:e,prevWidth:t,height:n,prevHeight:o,affectsX:r,affectsY:s}){let i=e-t,a=n-o,l=[i>0?1:i<0?-1:0,a>0?1:a<0?-1:0];return i&&r&&(l[0]=l[0]*-1),a&&s&&(l[1]=l[1]*-1),l}function fd(e){let t=e.includes("right")||e.includes("left"),n=e.includes("bottom")||e.includes("top"),o=e.includes("left"),r=e.includes("top");return{isHorizontal:t,isVertical:n,affectsX:o,affectsY:r}}function un(e,t){return Math.max(0,t-e)}function dn(e,t){return Math.max(0,e-t)}function di(e,t,n){return Math.max(0,t-e,e-n)}function pd(e,t){return e?!t:t}function fb(e,t,n,o,r,s,i,a){let{affectsX:l,affectsY:c}=t,{isHorizontal:f,isVertical:h}=t,d=f&&h,{xSnapped:g,ySnapped:b}=n,{minWidth:m,maxWidth:y,minHeight:v,maxHeight:S}=o,{x:w,y:x,width:E,height:_,aspectRatio:A}=e,C=Math.floor(f?g-e.pointerX:0),I=Math.floor(h?b-e.pointerY:0),Y=E+(l?-C:C),V=_+(c?-I:I),K=-s[0]*E,F=-s[1]*_,k=di(Y,m,y),T=di(V,v,S);if(i){let L=0,H=0;l&&C<0?L=un(w+C+K,i[0][0]):!l&&C>0&&(L=dn(w+Y+K,i[1][0])),c&&I<0?H=un(x+I+F,i[0][1]):!c&&I>0&&(H=dn(x+V+F,i[1][1])),k=Math.max(k,L),T=Math.max(T,H)}if(a){let L=0,H=0;l&&C>0?L=dn(w+C,a[0][0]):!l&&C<0&&(L=un(w+Y,a[1][0])),c&&I>0?H=dn(x+I,a[0][1]):!c&&I<0&&(H=un(x+V,a[1][1])),k=Math.max(k,L),T=Math.max(T,H)}if(r){if(f){let L=di(Y/A,v,S)*A;if(k=Math.max(k,L),i){let H=0;!l&&!c||l&&!c&&d?H=dn(x+F+Y/A,i[1][1])*A:H=un(x+F+(l?C:-C)/A,i[0][1])*A,k=Math.max(k,H)}if(a){let H=0;!l&&!c||l&&!c&&d?H=un(x+Y/A,a[1][1])*A:H=dn(x+(l?C:-C)/A,a[0][1])*A,k=Math.max(k,H)}}if(h){let L=di(V*A,m,y)/A;if(T=Math.max(T,L),i){let H=0;!l&&!c||c&&!l&&d?H=dn(w+V*A+K,i[1][0])/A:H=un(w+(c?I:-I)*A+K,i[0][0])/A,T=Math.max(T,H)}if(a){let H=0;!l&&!c||c&&!l&&d?H=un(w+V*A,a[1][0])/A:H=dn(w+(c?I:-I)*A,a[0][0])/A,T=Math.max(T,H)}}}I=I+(I<0?T:-T),C=C+(C<0?k:-k),r&&(d?Y>V*A?I=(pd(l,c)?-C:C)/A:C=(pd(l,c)?-I:I)*A:f?(I=C/A,c=l):(C=I*A,l=c));let D=l?w+C:w,O=c?x+I:x;return{width:E+(l?-C:C),height:_+(c?-I:I),x:s[0]*C*(l?-1:1)+D,y:s[1]*I*(c?-1:1)+O}}var Fd={width:0,height:0,x:0,y:0},pb={...Fd,pointerX:0,pointerY:0,aspectRatio:1};function hb(e,t,n){let o=t.position.x+e.position.x,r=t.position.y+e.position.y,s=e.measured.width??0,i=e.measured.height??0,a=n[0]*s,l=n[1]*i;return[[o-a,r-l],[o+s-a,r+i-l]]}function Kd({domNode:e,nodeId:t,getStoreItems:n,onChange:o,onEnd:r}){let s=Ue(e),i={controlDirection:fd("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function a({controlPosition:c,boundaries:f,keepAspectRatio:h,resizeDirection:d,onResizeStart:g,onResize:b,onResizeEnd:m,shouldResize:y}){let v={...Fd},S={...pb};i={boundaries:f,resizeDirection:d,keepAspectRatio:h,controlDirection:fd(c)};let w,x=null,E=[],_,A,C,I=za().on("start",Y=>{let{nodeLookup:V,transform:K,snapGrid:F,snapToGrid:k,nodeOrigin:T,paneDomNode:D}=n();if(w=V.get(t),!w)return;x=D?.getBoundingClientRect()??null;let{xSnapped:O,ySnapped:L}=vr(Y.sourceEvent,{transform:K,snapGrid:F,snapToGrid:k,containerBounds:x});v={width:w.measured.width??0,height:w.measured.height??0,x:w.position.x??0,y:w.position.y??0},S={...v,pointerX:O,pointerY:L,aspectRatio:v.width/v.height},_=void 0,A=On(w.extent)?w.extent:void 0,w.parentId&&(w.extent==="parent"||w.expandParent)&&(_=V.get(w.parentId)),_&&w.extent==="parent"&&(A=[[0,0],[_.measured.width,_.measured.height]]),E=[],C=void 0;for(let[H,q]of V)if(q.parentId===t&&(E.push({id:H,position:{...q.position},extent:q.extent}),q.extent==="parent"||q.expandParent)){let j=hb(q,w,q.origin??T);C?C=[[Math.min(j[0][0],C[0][0]),Math.min(j[0][1],C[0][1])],[Math.max(j[1][0],C[1][0]),Math.max(j[1][1],C[1][1])]]:C=j}g?.(Y,{...v})}).on("drag",Y=>{let{transform:V,snapGrid:K,snapToGrid:F,nodeOrigin:k}=n(),T=vr(Y.sourceEvent,{transform:V,snapGrid:K,snapToGrid:F,containerBounds:x}),D=[];if(!w)return;let{x:O,y:L,width:H,height:q}=v,j={},X=w.origin??k,{width:re,height:Q,x:G,y:ae}=fb(S,i.controlDirection,T,i.boundaries,i.keepAspectRatio,X,A,C),se=re!==H,z=Q!==q,Z=G!==O&&se,de=ae!==L&&z;if(!Z&&!de&&!se&&!z)return;let le={prevValues:{...v},startX:S.x,startY:S.y,childNodes:E.map(me=>({...me,position:{...me.position}}))};if((Z||de||X[0]===1||X[1]===1)&&(j.x=Z?G:v.x,j.y=de?ae:v.y,v.x=j.x,v.y=j.y,E.length>0)){let me=G-O,xe=ae-L;for(let Ae of E)Ae.position={x:Ae.position.x-me+X[0]*(re-H),y:Ae.position.y-xe+X[1]*(Q-q)},D.push(Ae)}if((se||z)&&(j.width=se&&(!i.resizeDirection||i.resizeDirection==="horizontal")?re:v.width,j.height=z&&(!i.resizeDirection||i.resizeDirection==="vertical")?Q:v.height,v.width=j.width,v.height=j.height),_&&w.expandParent){let me=X[0]*(j.width??0);j.x&&j.x<me&&(v.x=me,S.x=S.x-(j.x-me));let xe=X[1]*(j.height??0);j.y&&j.y<xe&&(v.y=xe,S.y=S.y-(j.y-xe))}let J=db({width:v.width,prevWidth:H,height:v.height,prevHeight:q,affectsX:i.controlDirection.affectsX,affectsY:i.controlDirection.affectsY}),ne={...v,direction:J};if(y?.(Y,ne)===!1){v=le.prevValues,S.x=le.startX,S.y=le.startY,E.forEach((me,xe)=>{me.position=le.childNodes[xe].position});return}b?.(Y,ne),o(j,D)}).on("end",Y=>{m?.(Y,{...v}),r?.({...v})});s.call(I)}function l(){s.on(".drag",null)}return{update:a,destroy:l}}var nf=Ji(require("react"),1),of=Ji(Zd(),1);var Qd={},Jd=e=>{let t,n=new Set,o=(f,h)=>{let d=typeof f=="function"?f(t):f;if(!Object.is(d,t)){let g=t;t=h??(typeof d!="object"||d===null)?d:Object.assign({},t,d),n.forEach(b=>b(t,g))}},r=()=>t,l={setState:o,getState:r,getInitialState:()=>c,subscribe:f=>(n.add(f),()=>n.delete(f)),destroy:()=>{(Qd.env?Qd.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},c=t=e(o,r,l);return l},ef=e=>e?Jd(e):Jd;var{useDebugValue:Db}=nf.default,{useSyncExternalStoreWithSelector:Ob}=of.default,Pb=e=>e;function Vl(e,t=Pb,n){let o=Ob(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,n);return Db(o),o}var tf=(e,t)=>{let n=ef(e),o=(r,s=t)=>Vl(n,r,s);return Object.assign(o,n),o},rf=(e,t)=>e?tf(e,t):tf;function Me(e,t){if(Object.is(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;if(e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(let[o,r]of e)if(!Object.is(r,t.get(o)))return!1;return!0}if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let o of e)if(!t.has(o))return!1;return!0}let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;for(let o of n)if(!Object.prototype.hasOwnProperty.call(t,o)||!Object.is(e[o],t[o]))return!1;return!0}var Rb=require("react-dom"),Ti=(0,R.createContext)(null),$b=Ti.Provider,Df=st.error001("react");function ve(e,t){let n=(0,R.useContext)(Ti);if(n===null)throw new Error(Df);return Vl(n,e,t)}function Ce(){let e=(0,R.useContext)(Ti);if(e===null)throw new Error(Df);return(0,R.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var sf={display:"none"},Lb={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},Of="react-flow__node-desc",Pf="react-flow__edge-desc",Hb="react-flow__aria-live",zb=e=>e.ariaLiveMessage,Bb=e=>e.ariaLabelConfig;function Vb({rfId:e}){let t=ve(zb);return(0,$.jsx)("div",{id:`${Hb}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:Lb,children:t})}function Fb({rfId:e,disableKeyboardA11y:t}){let n=ve(Bb);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)("div",{id:`${Of}-${e}`,style:sf,children:t?n["node.a11yDescription.default"]:n["node.a11yDescription.keyboardDisabled"]}),(0,$.jsx)("div",{id:`${Pf}-${e}`,style:sf,children:n["edge.a11yDescription.default"]}),!t&&(0,$.jsx)(Vb,{rfId:e})]})}var Ii=(0,R.forwardRef)(({position:e="top-left",children:t,className:n,style:o,...r},s)=>{let i=`${e}`.split("-");return(0,$.jsx)("div",{className:De(["react-flow__panel",n,...i]),style:o,ref:s,...r,children:t})});Ii.displayName="Panel";var af="https://reactflow.dev?utm_source=attribution";function Kb({proOptions:e,position:t="bottom-right"}){return(0,R.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,$.jsx)(Ii,{position:t,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${af}`,children:(0,$.jsx)("a",{href:af,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var qb=e=>{let t=[],n=[];for(let[,o]of e.nodeLookup)o.selected&&t.push(o.internals.userNode);for(let[,o]of e.edgeLookup)o.selected&&n.push(o);return{selectedNodes:t,selectedEdges:n}},Ci=e=>e.id;function jb(e,t){return Me(e.selectedNodes.map(Ci),t.selectedNodes.map(Ci))&&Me(e.selectedEdges.map(Ci),t.selectedEdges.map(Ci))}function Ub({onSelectionChange:e}){let t=Ce(),{selectedNodes:n,selectedEdges:o}=ve(qb,jb);return(0,R.useEffect)(()=>{let r={nodes:n,edges:o};e?.(r),t.getState().onSelectionChangeHandlers.forEach(s=>s(r))},[n,o,e]),null}var Yb=e=>!!e.onSelectionChangeHandlers;function Wb({onSelectionChange:e}){let t=ve(Yb);return e||t?(0,$.jsx)(Ub,{onSelectionChange:e}):null}var Rf=[0,0],Xb={x:0,y:0,zoom:1},Gb=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],lf=[...Gb,"rfId"],Zb=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),cf={translateExtent:po,nodeOrigin:Rf,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function Jb(e){let{setNodes:t,setEdges:n,setMinZoom:o,setMaxZoom:r,setTranslateExtent:s,setNodeExtent:i,reset:a,setDefaultNodesAndEdges:l}=ve(Zb,Me),c=Ce();(0,R.useEffect)(()=>(l(e.defaultNodes,e.defaultEdges),()=>{f.current=cf,a()}),[]);let f=(0,R.useRef)(cf);return(0,R.useEffect)(()=>{for(let h of lf){let d=e[h],g=f.current[h];d!==g&&(typeof e[h]>"u"||(h==="nodes"?t(d):h==="edges"?n(d):h==="minZoom"?o(d):h==="maxZoom"?r(d):h==="translateExtent"?s(d):h==="nodeExtent"?i(d):h==="ariaLabelConfig"?c.setState({ariaLabelConfig:xd(d)}):h==="fitView"?c.setState({fitViewQueued:d}):h==="fitViewOptions"?c.setState({fitViewOptions:d}):c.setState({[h]:d})))}f.current=e},lf.map(h=>e[h])),null}function uf(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function Qb(e){let[t,n]=(0,R.useState)(e==="system"?null:e);return(0,R.useEffect)(()=>{if(e!=="system"){n(e);return}let o=uf(),r=()=>n(o?.matches?"dark":"light");return r(),o?.addEventListener("change",r),()=>{o?.removeEventListener("change",r)}},[e]),t!==null?t:uf()?.matches?"dark":"light"}var df=typeof document<"u"?document:null;function _r(e=null,t={target:df,actInsideInputWithModifier:!0}){let[n,o]=(0,R.useState)(!1),r=(0,R.useRef)(!1),s=(0,R.useRef)(new Set([])),[i,a]=(0,R.useMemo)(()=>{if(e!==null){let c=(Array.isArray(e)?e:[e]).filter(h=>typeof h=="string").map(h=>h.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),f=c.reduce((h,d)=>h.concat(...d),[]);return[c,f]}return[[],[]]},[e]);return(0,R.useEffect)(()=>{let l=t?.target??df,c=t?.actInsideInputWithModifier??!0;if(e!==null){let f=g=>{if(r.current=g.ctrlKey||g.metaKey||g.shiftKey||g.altKey,(!r.current||r.current&&!c)&&Dl(g))return!1;let m=pf(g.code,a);if(s.current.add(g[m]),ff(i,s.current,!1)){let y=g.composedPath?.()?.[0]||g.target,v=y?.nodeName==="BUTTON"||y?.nodeName==="A";t.preventDefault!==!1&&(r.current||!v)&&g.preventDefault(),o(!0)}},h=g=>{let b=pf(g.code,a);ff(i,s.current,!0)?(o(!1),s.current.clear()):s.current.delete(g[b]),g.key==="Meta"&&s.current.clear(),r.current=!1},d=()=>{s.current.clear(),o(!1)};return l?.addEventListener("keydown",f),l?.addEventListener("keyup",h),window.addEventListener("blur",d),window.addEventListener("contextmenu",d),()=>{l?.removeEventListener("keydown",f),l?.removeEventListener("keyup",h),window.removeEventListener("blur",d),window.removeEventListener("contextmenu",d)}}},[e,o]),n}function ff(e,t,n){return e.filter(o=>n||o.length===t.size).some(o=>o.every(r=>t.has(r)))}function pf(e,t){return t.includes(e)?"code":"key"}var e0=()=>{let e=Ce();return(0,R.useMemo)(()=>({zoomIn:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1.2,t):!1},zoomOut:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1/1.2,t):!1},zoomTo:async(t,n)=>{let{panZoom:o}=e.getState();return o?o.scaleTo(t,n):!1},getZoom:()=>e.getState().transform[2],setViewport:async(t,n)=>{let{transform:[o,r,s],panZoom:i}=e.getState();return i?(await i.setViewport({x:t.x??o,y:t.y??r,zoom:t.zoom??s},n),!0):!1},getViewport:()=>{let[t,n,o]=e.getState().transform;return{x:t,y:n,zoom:o}},setCenter:async(t,n,o)=>e.getState().setCenter(t,n,o),fitBounds:async(t,n)=>{let{width:o,height:r,minZoom:s,maxZoom:i,panZoom:a}=e.getState(),l=Sr(t,o,r,s,i,n?.padding??.1);return a?(await a.setViewport(l,{duration:n?.duration,ease:n?.ease,interpolate:n?.interpolate}),!0):!1},screenToFlowPosition:(t,n={})=>{let{transform:o,snapGrid:r,snapToGrid:s,domNode:i}=e.getState();if(!i)return t;let{x:a,y:l}=i.getBoundingClientRect(),c={x:t.x-a,y:t.y-l},f=n.snapGrid??r,h=n.snapToGrid??s;return wo(c,o,h,f)},flowToScreenPosition:t=>{let{transform:n,domNode:o}=e.getState();if(!o)return t;let{x:r,y:s}=o.getBoundingClientRect(),i=Dn(t,n);return{x:i.x+r,y:i.y+s}}}),[])};function $f(e,t){let n=[],o=new Map,r=[];for(let s of e)if(s.type==="add"){r.push(s);continue}else if(s.type==="remove"||s.type==="replace")o.set(s.id,[s]);else{let i=o.get(s.id);i?i.push(s):o.set(s.id,[s])}for(let s of t){let i=o.get(s.id);if(!i){n.push(s);continue}if(i[0].type==="remove")continue;if(i[0].type==="replace"){n.push({...i[0].item});continue}let a={...s};for(let l of i)t0(l,a);n.push(a)}return r.length&&r.forEach(s=>{s.index!==void 0?n.splice(s.index,0,{...s.item}):n.push({...s.item})}),n}function t0(e,t){switch(e.type){case"select":{t.selected=e.selected;break}case"position":{typeof e.position<"u"&&(t.position=e.position),typeof e.dragging<"u"&&(t.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(t.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(t.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(t.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(t.resizing=e.resizing);break}}}function Lf(e,t){return $f(e,t)}function Hf(e,t){return $f(e,t)}function Pn(e,t){return{id:e,type:"select",selected:t}}function vo(e,t=new Set){let n=[];for(let[o,r]of e){let s=t.has(o);!(r.selected===void 0&&!s)&&r.selected!==s&&n.push(Pn(r.id,s))}return n}function hf({items:e=[],lookup:t}){let n=[],o=new Map(e.map(r=>[r.id,r]));for(let[r,s]of e.entries()){let i=t.get(s.id),a=i?.internals?.userNode??i;a!==void 0&&a!==s&&n.push({id:s.id,item:s,type:"replace"}),a===void 0&&n.push({item:s,type:"add",index:r})}for(let[r]of t)o.get(r)===void 0&&n.push({id:r,type:"remove"});return n}function mf(e){return{id:e.id,type:"remove"}}var n0=El("React Flow","https://reactflow.dev/");function jl(e,t,n={}){return Nd(e,t,{...n,onError:n.onError??n0})}var gf=e=>hd(e),o0=e=>vl(e);function zf(e){return(0,R.forwardRef)(e)}var Bf=typeof window<"u"?R.useLayoutEffect:R.useEffect;function wf(e){let[t,n]=(0,R.useState)(BigInt(0)),[o]=(0,R.useState)(()=>r0(()=>n(r=>r+BigInt(1))));return Bf(()=>{let r=o.get();r.length&&(e(r),o.reset())},[t]),o}function r0(e){let t=[];return{get:()=>t,reset:()=>{t=[]},push:n=>{t.push(n),e()}}}var Vf=(0,R.createContext)(null);function s0({children:e}){let t=Ce(),n=(0,R.useCallback)(a=>{let{nodes:l=[],setNodes:c,hasDefaultNodes:f,onNodesChange:h,nodeLookup:d,fitViewQueued:g,onNodesChangeMiddlewareMap:b}=t.getState(),m=l;for(let v of a)m=typeof v=="function"?v(m):v;let y=hf({items:m,lookup:d});for(let v of b.values())y=v(y);f&&c(m),y.length>0?h?.(y):g&&window.requestAnimationFrame(()=>{let{fitViewQueued:v,nodes:S,setNodes:w}=t.getState();v&&w(S)})},[]),o=wf(n),r=(0,R.useCallback)(a=>{let{edges:l=[],setEdges:c,hasDefaultEdges:f,onEdgesChange:h,edgeLookup:d}=t.getState(),g=l;for(let b of a)g=typeof b=="function"?b(g):b;f?c(g):h&&h(hf({items:g,lookup:d}))},[]),s=wf(r),i=(0,R.useMemo)(()=>({nodeQueue:o,edgeQueue:s}),[]);return(0,$.jsx)(Vf.Provider,{value:i,children:e})}function i0(){let e=(0,R.useContext)(Vf);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var a0=e=>!!e.panZoom;function Er(){let e=e0(),t=Ce(),n=i0(),o=ve(a0),r=(0,R.useMemo)(()=>{let s=h=>t.getState().nodeLookup.get(h),i=h=>{n.nodeQueue.push(h)},a=h=>{n.edgeQueue.push(h)},l=h=>{let{nodeLookup:d,nodeOrigin:g}=t.getState(),b=gf(h)?h:d.get(h.id),m=b.parentId?Ml(b.position,b.measured,b.parentId,d,g):b.position,y={...b,position:m,width:b.measured?.width??b.width,height:b.measured?.height??b.height};return mo(y,b.parentId?void 0:g)},c=(h,d,g={replace:!1})=>{i(b=>b.map(m=>{if(m.id===h){let y=typeof d=="function"?d(m):d;return g.replace&&gf(y)?y:{...m,...y}}return m}))},f=(h,d,g={replace:!1})=>{a(b=>b.map(m=>{if(m.id===h){let y=typeof d=="function"?d(m):d;return g.replace&&o0(y)?y:{...m,...y}}return m}))};return{getNodes:()=>t.getState().nodes.map(h=>({...h})),getNode:h=>s(h)?.internals.userNode,getInternalNode:s,getEdges:()=>{let{edges:h=[]}=t.getState();return h.map(d=>({...d}))},getEdge:h=>t.getState().edgeLookup.get(h),setNodes:i,setEdges:a,addNodes:h=>{let d=Array.isArray(h)?h:[h];n.nodeQueue.push(g=>[...g,...d])},addEdges:h=>{let d=Array.isArray(h)?h:[h];n.edgeQueue.push(g=>[...g,...d])},toObject:()=>{let{nodes:h=[],edges:d=[],transform:g}=t.getState(),[b,m,y]=g;return{nodes:h.map(v=>({...v})),edges:d.map(v=>({...v})),viewport:{x:b,y:m,zoom:y}}},deleteElements:async({nodes:h=[],edges:d=[]})=>{let{nodes:g,edges:b,onNodesDelete:m,onEdgesDelete:y,triggerNodeChanges:v,triggerEdgeChanges:S,onDelete:w,onBeforeDelete:x}=t.getState(),{nodes:E,edges:_}=await wd({nodesToRemove:h,edgesToRemove:d,nodes:g,edges:b,onBeforeDelete:x}),A=_.length>0,C=E.length>0;if(A){let I=_.map(mf);y?.(_),S(I)}if(C){let I=E.map(mf);m?.(E),v(I)}return(C||A)&&w?.({nodes:E,edges:_}),{deletedNodes:E,deletedEdges:_}},getIntersectingNodes:(h,d=!0,g)=>{let b=_l(h),m=b?h:l(h),y=g!==void 0;if(!m)return[];let{nodeOrigin:v}=t.getState();return(g||t.getState().nodes).filter(S=>{let w=t.getState().nodeLookup.get(S.id);if(w&&!b&&(S.id===h.id||!w.internals.positionAbsolute))return!1;let x=mo(y?S:w,v),E=kr(x,m);return d&&E>0||E>=x.width*x.height||E>=m.width*m.height})},isNodeIntersecting:(h,d,g=!0)=>{let m=_l(h)?h:l(h);if(!m)return!1;let y=kr(m,d);return g&&y>0||y>=d.width*d.height||y>=m.width*m.height},updateNode:c,updateNodeData:(h,d,g={replace:!1})=>{c(h,b=>{let m=typeof d=="function"?d(b):d;return g.replace?{...b,data:m}:{...b,data:{...b.data,...m}}},g)},updateEdge:f,updateEdgeData:(h,d,g={replace:!1})=>{f(h,b=>{let m=typeof d=="function"?d(b):d;return g.replace?{...b,data:m}:{...b,data:{...b.data,...m}}},g)},getNodesBounds:h=>{let{nodeLookup:d,nodeOrigin:g}=t.getState();return kl(h,{nodeLookup:d,nodeOrigin:g})},getHandleConnections:({type:h,id:d,nodeId:g})=>Array.from(t.getState().connectionLookup.get(`${g}-${h}${d?`-${d}`:""}`)?.values()??[]),getNodeConnections:({type:h,handleId:d,nodeId:g})=>Array.from(t.getState().connectionLookup.get(`${g}${h?d?`-${h}-${d}`:`-${h}`:""}`)?.values()??[]),fitView:async h=>{let d=t.getState().fitViewResolver??vd();return t.setState({fitViewQueued:!0,fitViewOptions:h,fitViewResolver:d}),n.nodeQueue.push(g=>[...g]),d.promise}}},[]);return(0,R.useMemo)(()=>({...r,...e,viewportInitialized:o}),[o])}var yf=e=>e.selected,l0=typeof window<"u"?window:void 0;function c0({deleteKeyCode:e,multiSelectionKeyCode:t}){let n=Ce(),{deleteElements:o}=Er(),r=_r(e,{actInsideInputWithModifier:!1}),s=_r(t,{target:l0});(0,R.useEffect)(()=>{if(r){let{edges:i,nodes:a}=n.getState();o({nodes:a.filter(yf),edges:i.filter(yf)}),n.setState({nodesSelectionActive:!1})}},[r]),(0,R.useEffect)(()=>{n.setState({multiSelectionActive:s})},[s])}function u0(e){let t=Ce();(0,R.useEffect)(()=>{let n=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let o=wi(e.current);(o.height===0||o.width===0)&&t.getState().onError?.("004",st.error004()),t.setState({width:o.width||500,height:o.height||500})};if(e.current){n(),window.addEventListener("resize",n);let o=new ResizeObserver(()=>n());return o.observe(e.current),()=>{window.removeEventListener("resize",n),o.disconnect()}}},[])}var Di={position:"absolute",width:"100%",height:"100%",top:0,left:0},d0=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function f0({onPaneContextMenu:e,zoomOnScroll:t=!0,zoomOnPinch:n=!0,panOnScroll:o=!1,panActivationKeyPressed:r,panOnScrollSpeed:s=.5,panOnScrollMode:i=Qt.Free,zoomOnDoubleClick:a=!0,panOnDrag:l=!0,defaultViewport:c,translateExtent:f,minZoom:h,maxZoom:d,zoomActivationKeyCode:g,preventScrolling:b=!0,children:m,noWheelClassName:y,noPanClassName:v,onViewportChange:S,isControlledViewport:w,paneClickDistance:x,selectionOnDrag:E}){let _=Ce(),A=(0,R.useRef)(null),{userSelectionActive:C,lib:I,connectionInProgress:Y}=ve(d0,Me),V=_r(g),K=(0,R.useRef)();u0(A);let F=(0,R.useCallback)(k=>{S?.({x:k[0],y:k[1],zoom:k[2]}),w||_.setState({transform:k})},[S,w]);return(0,R.useEffect)(()=>{if(A.current){K.current=Vd({domNode:A.current,minZoom:h,maxZoom:d,translateExtent:f,viewport:c,onDraggingChange:O=>_.setState(L=>L.paneDragging===O?L:{paneDragging:O}),onPanZoomStart:(O,L)=>{let{onViewportChangeStart:H,onMoveStart:q}=_.getState();q?.(O,L),H?.(L)},onPanZoom:(O,L)=>{let{onViewportChange:H,onMove:q}=_.getState();q?.(O,L),H?.(L)},onPanZoomEnd:(O,L)=>{let{onViewportChangeEnd:H,onMoveEnd:q}=_.getState();q?.(O,L),H?.(L)}});let{x:k,y:T,zoom:D}=K.current.getViewport();return _.setState({panZoom:K.current,transform:[k,T,D],domNode:A.current.closest(".react-flow")}),()=>{K.current?.destroy()}}},[]),(0,R.useEffect)(()=>{K.current?.update({onPaneContextMenu:e,zoomOnScroll:t,zoomOnPinch:n,panOnScroll:o,panActivationKeyPressed:r,panOnScrollSpeed:s,panOnScrollMode:i,zoomOnDoubleClick:a,panOnDrag:l,zoomActivationKeyPressed:V,preventScrolling:b,noPanClassName:v,userSelectionActive:C,noWheelClassName:y,lib:I,onTransformChange:F,connectionInProgress:Y,selectionOnDrag:E,paneClickDistance:x})},[e,t,n,o,r,s,i,a,l,V,b,v,C,y,I,F,Y,E,x]),(0,$.jsx)("div",{className:"react-flow__renderer",ref:A,style:Di,children:m})}var p0=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function h0(){let{userSelectionActive:e,userSelectionRect:t}=ve(p0,Me);return e&&t?(0,$.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:t.width,height:t.height,transform:`translate(${t.x}px, ${t.y}px)`}}):null}var Fl=(e,t)=>n=>{n.target===t.current&&e?.(n)},m0=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function g0({isSelecting:e,selectionKeyPressed:t,selectionMode:n=Tn.Full,panOnDrag:o,autoPanOnSelection:r,paneClickDistance:s,selectionOnDrag:i,onSelectionStart:a,onSelectionEnd:l,onPaneClick:c,onPaneContextMenu:f,onPaneScroll:h,onPaneMouseEnter:d,onPaneMouseMove:g,onPaneMouseLeave:b,children:m}){let y=(0,R.useRef)(0),v=Ce(),{userSelectionActive:S,elementsSelectable:w,dragging:x,panBy:E,autoPanSpeed:_}=ve(m0,Me),A=w&&(e||S),C=(0,R.useRef)(null),I=(0,R.useRef)(),Y=(0,R.useRef)(new Set),V=(0,R.useRef)(new Set),K=(0,R.useRef)(!1),F=(0,R.useRef)(!1),k=(0,R.useRef)({x:0,y:0}),T=(0,R.useRef)(!1),D=z=>{if(F.current||K.current||v.getState().connection.inProgress){F.current=!1,K.current=!1;return}let{connectionClickStartHandle:Z,connection:de,onClickConnectEnd:le,resetSelectedElements:J}=v.getState();if(Z){let ne=structuredClone(de);delete ne.inProgress,ne.toPosition=ne.toHandle?ne.toHandle.position:null,le?.(z.nativeEvent,ne),v.setState({connectionClickStartHandle:null})}c?.(z),J(),v.setState({nodesSelectionActive:!1})},O=z=>{if(Array.isArray(o)&&o?.includes(2)){z.preventDefault();return}f?.(z)},L=h?z=>h(z):void 0,H=z=>{F.current&&(z.stopPropagation(),F.current=!1)},q=z=>{if(z.pointerType==="touch"&&o!==!1&&!t)return;let{domNode:Z,transform:de}=v.getState();if(I.current=Z?.getBoundingClientRect(),!I.current)return;let le=z.target===C.current;if(!le&&!!z.target.closest(".nokey")||!e||!(i&&le||t)||z.button!==0||!z.isPrimary)return;z.target?.setPointerCapture?.(z.pointerId),F.current=!1;let{x:fe,y:me}=dt(z.nativeEvent,I.current),xe=wo({x:fe,y:me},de);v.setState({userSelectionRect:{width:0,height:0,startX:xe.x,startY:xe.y,x:fe,y:me}}),le||(z.stopPropagation(),z.preventDefault())};function j(z,Z){let{userSelectionRect:de}=v.getState();if(!de)return;let{transform:le,nodeLookup:J,edgeLookup:ne,connectionLookup:fe,triggerNodeChanges:me,triggerEdgeChanges:xe,defaultEdgeOptions:Ae}=v.getState(),Ye={x:de.startX,y:de.startY},{x:We,y:it}=Dn(Ye,le),Re={startX:Ye.x,startY:Ye.y,x:z<We?z:We,y:Z<it?Z:it,width:Math.abs(z-We),height:Math.abs(Z-it)},Kt=Y.current,at=V.current;Y.current=new Set(pi(J,Re,le,n===Tn.Partial,!0).map(Ze=>Ze.id)),V.current=new Set;let ht=Ae?.selectable??!0;for(let Ze of Y.current){let tt=fe.get(Ze);if(tt)for(let{edgeId:nt}of tt.values()){let Se=ne.get(nt);Se&&(Se.selectable??ht)&&V.current.add(nt)}}if(!Al(Kt,Y.current)){let Ze=vo(J,Y.current);me(Ze)}if(!Al(at,V.current)){let Ze=vo(ne,V.current);xe(Ze)}v.setState({userSelectionRect:Re,userSelectionActive:!0,nodesSelectionActive:!1})}function X(){if(!r||!I.current)return;let[z,Z]=hi(k.current,I.current,_);E({x:z,y:Z}).then(de=>{if(!F.current||!de){y.current=requestAnimationFrame(X);return}let{x:le,y:J}=k.current;j(le,J),y.current=requestAnimationFrame(X)})}let re=()=>{cancelAnimationFrame(y.current),y.current=0,T.current=!1};(0,R.useEffect)(()=>()=>re(),[]);let Q=z=>{let{userSelectionRect:Z,transform:de,resetSelectedElements:le}=v.getState();if(!I.current||!Z)return;let{x:J,y:ne}=dt(z.nativeEvent,I.current);k.current={x:J,y:ne};let fe=Dn({x:Z.startX,y:Z.startY},de);if(!F.current){let me=t?0:s;if(Math.hypot(J-fe.x,ne-fe.y)<=me)return;le(),a?.(z)}F.current=!0,T.current||(X(),T.current=!0),j(J,ne)},G=z=>{if(!A){z.target===C.current&&v.getState().connection.inProgress&&(K.current=!0);return}z.button===0&&(z.target?.releasePointerCapture?.(z.pointerId),!S&&z.target===C.current&&v.getState().userSelectionRect&&D?.(z),v.setState({userSelectionActive:!1,userSelectionRect:null}),F.current&&(l?.(z),v.setState({nodesSelectionActive:Y.current.size>0})),re())},ae=z=>{z.target?.releasePointerCapture?.(z.pointerId),re()},se=o===!0||Array.isArray(o)&&o.includes(0);return(0,$.jsxs)("div",{className:De(["react-flow__pane",{draggable:se,dragging:x,selection:e}]),onClick:A?void 0:Fl(D,C),onContextMenu:Fl(O,C),onWheel:Fl(L,C),onPointerEnter:A?void 0:d,onPointerMove:A?Q:g,onPointerUp:G,onPointerCancel:A?ae:void 0,onPointerDownCapture:A?q:void 0,onClickCapture:A?H:void 0,onPointerLeave:b,ref:C,style:Di,children:[m,(0,$.jsx)(h0,{})]})}function ql({id:e,store:t,unselect:n=!1,nodeRef:o}){let{addSelectedNodes:r,unselectNodesAndEdges:s,multiSelectionActive:i,nodeLookup:a,onError:l}=t.getState(),c=a.get(e);if(!c){l?.("012",st.error012(e));return}t.setState({nodesSelectionActive:!1}),c.selected?(n||c.selected&&i)&&(s({nodes:[c],edges:[]}),requestAnimationFrame(()=>o?.current?.blur())):r([e])}function Ff({nodeRef:e,disabled:t=!1,noDragClassName:n,handleSelector:o,nodeId:r,isSelectable:s,nodeClickDistance:i}){let a=Ce(),[l,c]=(0,R.useState)(!1),f=(0,R.useRef)();return(0,R.useEffect)(()=>{if(!t)return f.current=Od({getStoreItems:()=>a.getState(),onNodeMouseDown:h=>{ql({id:h,store:a,nodeRef:e})},onDragStart:()=>{c(!0)},onDragStop:()=>{c(!1)}}),()=>{f.current?.destroy(),f.current=void 0}},[t,a,e]),(0,R.useEffect)(()=>{t||!e.current||!f.current||f.current.update({noDragClassName:n,handleSelector:o,domNode:e.current,isSelectable:s,nodeId:r,nodeClickDistance:i})},[n,o,t,s,e,r,i]),l}var w0=e=>t=>t.selected&&(t.draggable||e&&typeof t.draggable>"u");function Kf(){let e=Ce();return(0,R.useCallback)(n=>{let{nodeExtent:o,snapToGrid:r,snapGrid:s,nodesDraggable:i,onError:a,updateNodePositions:l,nodeLookup:c,nodeOrigin:f}=e.getState(),h=new Map,d=w0(i),g=r?s[0]:5,b=r?s[1]:5,m=n.direction.x*g*n.factor,y=n.direction.y*b*n.factor;for(let[,v]of c){if(!d(v))continue;let S={x:v.internals.positionAbsolute.x+m,y:v.internals.positionAbsolute.y+y};r&&(S=go(S,s));let{position:w,positionAbsolute:x}=Sl({nodeId:v.id,nextPosition:S,nodeLookup:c,nodeExtent:o,nodeOrigin:f,onError:a});v.position=w,v.internals.positionAbsolute=x,h.set(v.id,v)}l(h)},[])}var Ul=(0,R.createContext)(null),y0=Ul.Provider;Ul.Consumer;var qf=()=>(0,R.useContext)(Ul),b0=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),jf=(0,R.createContext)(null);function v0({children:e}){let t=ve(b0,Me);return(0,$.jsx)(jf.Provider,{value:t,children:e})}function x0(){let e=(0,R.useContext)(jf);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var k0={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},S0=(e,t,n)=>o=>{let{connectionClickStartHandle:r,connectionMode:s,connection:i}=o,{fromHandle:a,toHandle:l,isValid:c}=i;if(!a&&!r)return k0;let f=l?.nodeId===e&&l?.id===t&&l?.type===n;return{connectingFrom:a?.nodeId===e&&a?.id===t&&a?.type===n,connectingTo:f,clickConnecting:r?.nodeId===e&&r?.id===t&&r?.type===n,isPossibleEndHandle:s===pn.Strict?a?.type!==n:e!==a?.nodeId||t!==a?.id,connectionInProcess:!!a,clickConnectionInProcess:!!r,valid:f&&c}};function N0({type:e="source",position:t=te.Top,isValidConnection:n,isConnectable:o=!0,isConnectableStart:r=!0,isConnectableEnd:s=!0,id:i,onConnect:a,children:l,className:c,onMouseDown:f,onTouchStart:h,...d},g){let b=i||null,m=e==="target",y=Ce(),v=qf(),{connectOnClick:S,noPanClassName:w,rfId:x}=x0(),{connectingFrom:E,connectingTo:_,clickConnecting:A,isPossibleEndHandle:C,connectionInProcess:I,clickConnectionInProcess:Y,valid:V}=ve(S0(v,b,e),Me);v||y.getState().onError?.("010",st.error010());let K=T=>{let{defaultEdgeOptions:D,onConnect:O,hasDefaultEdges:L}=y.getState(),H={...D,...T};if(L){let{edges:q,setEdges:j,onError:X}=y.getState();j(jl(H,q,{onError:X}))}O?.(H),a?.(H)},F=T=>{if(!v)return;let D=Ol(T.nativeEvent);if(r&&(D&&T.button===0||!D)){let O=y.getState();Ni.onPointerDown(T.nativeEvent,{handleDomNode:T.currentTarget,autoPanOnConnect:O.autoPanOnConnect,connectionMode:O.connectionMode,connectionRadius:O.connectionRadius,domNode:O.domNode,nodeLookup:O.nodeLookup,lib:O.lib,isTarget:m,handleId:b,nodeId:v,flowId:O.rfId,panBy:O.panBy,cancelConnection:O.cancelConnection,onConnectStart:O.onConnectStart,onConnectEnd:(...L)=>y.getState().onConnectEnd?.(...L),updateConnection:O.updateConnection,onConnect:K,isValidConnection:n||((...L)=>y.getState().isValidConnection?.(...L)??!0),getTransform:()=>y.getState().transform,getFromHandle:()=>y.getState().connection.fromHandle,autoPanSpeed:O.autoPanSpeed,dragThreshold:O.connectionDragThreshold})}D?f?.(T):h?.(T)},k=T=>{let{onClickConnectStart:D,onClickConnectEnd:O,connectionClickStartHandle:L,connectionMode:H,isValidConnection:q,lib:j,rfId:X,nodeLookup:re,connection:Q}=y.getState();if(!v||!L&&!r)return;if(!L){D?.(T.nativeEvent,{nodeId:v,handleId:b,handleType:e}),y.setState({connectionClickStartHandle:{nodeId:v,type:e,id:b}});return}let G=Il(T.target),ae=n||q,{connection:se,isValid:z}=Ni.isValid(T.nativeEvent,{handle:{nodeId:v,id:b,type:e},connectionMode:H,fromNodeId:L.nodeId,fromHandleId:L.id||null,fromType:L.type,isValidConnection:ae,flowId:X,doc:G,lib:j,nodeLookup:re});z&&se&&K(se);let Z=structuredClone(Q);delete Z.inProgress,Z.toPosition=Z.toHandle?Z.toHandle.position:null,O?.(T,Z),y.setState({connectionClickStartHandle:null})};return(0,$.jsx)("div",{"data-handleid":b,"data-nodeid":v,"data-handlepos":t,"data-id":`${x}-${v}-${b}-${e}`,className:De(["react-flow__handle",`react-flow__handle-${t}`,"nodrag",w,c,{source:!m,target:m,connectable:o,connectablestart:r,connectableend:s,clickconnecting:A,connectingfrom:E,connectingto:_,valid:V,connectionindicator:o&&(!I||C)&&(I||Y?s:r)}]),onMouseDown:F,onTouchStart:F,onClick:S?k:void 0,ref:g,...d,children:l})}var Ft=(0,R.memo)(zf(N0));function _0({data:e,isConnectable:t,sourcePosition:n=te.Bottom}){return(0,$.jsxs)($.Fragment,{children:[e?.label,(0,$.jsx)(Ft,{type:"source",position:n,isConnectable:t})]})}function E0({data:e,isConnectable:t,targetPosition:n=te.Top,sourcePosition:o=te.Bottom}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Ft,{type:"target",position:n,isConnectable:t}),e?.label,(0,$.jsx)(Ft,{type:"source",position:o,isConnectable:t})]})}function C0(){return null}function M0({data:e,isConnectable:t,targetPosition:n=te.Top}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Ft,{type:"target",position:n,isConnectable:t}),e?.label]})}var Ai={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},bf={input:_0,default:E0,output:M0,group:C0};function A0(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var T0=e=>{let{width:t,height:n,x:o,y:r}=ho(e.nodeLookup,{filter:s=>!!s.selected});return{width:ut(t)?t:null,height:ut(n)?n:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${o}px,${r}px)`}};function I0({onSelectionContextMenu:e,noPanClassName:t,disableKeyboardA11y:n}){let o=Ce(),{width:r,height:s,transformString:i,userSelectionActive:a}=ve(T0,Me),l=Kf(),c=(0,R.useRef)(null);(0,R.useEffect)(()=>{n||c.current?.focus({preventScroll:!0})},[n]);let f=!a&&r!==null&&s!==null;if(Ff({nodeRef:c,disabled:!f}),!f)return null;let h=e?g=>{let b=o.getState().nodes.filter(m=>m.selected);e(g,b)}:void 0,d=g=>{Object.prototype.hasOwnProperty.call(Ai,g.key)&&(g.preventDefault(),l({direction:Ai[g.key],factor:g.shiftKey?4:1}))};return(0,$.jsx)("div",{className:De(["react-flow__nodesselection","react-flow__container",t]),style:{transform:i},children:(0,$.jsx)("div",{ref:c,className:"react-flow__nodesselection-rect",onContextMenu:h,tabIndex:n?void 0:-1,onKeyDown:n?void 0:d,style:{width:r,height:s}})})}var vf=typeof window<"u"?window:void 0,D0=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function Uf({children:e,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:s,onPaneScroll:i,paneClickDistance:a,deleteKeyCode:l,selectionKeyCode:c,selectionOnDrag:f,selectionMode:h,onSelectionStart:d,onSelectionEnd:g,multiSelectionKeyCode:b,panActivationKeyCode:m,zoomActivationKeyCode:y,elementsSelectable:v,zoomOnScroll:S,zoomOnPinch:w,panOnScroll:x,panOnScrollSpeed:E,panOnScrollMode:_,zoomOnDoubleClick:A,panOnDrag:C,autoPanOnSelection:I,defaultViewport:Y,translateExtent:V,minZoom:K,maxZoom:F,preventScrolling:k,onSelectionContextMenu:T,noWheelClassName:D,noPanClassName:O,disableKeyboardA11y:L,onViewportChange:H,isControlledViewport:q}){let{nodesSelectionActive:j,userSelectionActive:X}=ve(D0,Me),re=_r(c,{target:vf}),Q=_r(m,{target:vf}),G=Q||C,ae=Q||x,se=f&&G!==!0,z=re||X||se;return c0({deleteKeyCode:l,multiSelectionKeyCode:b}),(0,$.jsx)(f0,{onPaneContextMenu:s,elementsSelectable:v,zoomOnScroll:S,zoomOnPinch:w,panOnScroll:ae,panActivationKeyPressed:Q,panOnScrollSpeed:E,panOnScrollMode:_,zoomOnDoubleClick:A,panOnDrag:!re&&G,defaultViewport:Y,translateExtent:V,minZoom:K,maxZoom:F,zoomActivationKeyCode:y,preventScrolling:k,noWheelClassName:D,noPanClassName:O,onViewportChange:H,isControlledViewport:q,paneClickDistance:a,selectionOnDrag:se,children:(0,$.jsxs)(g0,{onSelectionStart:d,onSelectionEnd:g,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:s,onPaneScroll:i,panOnDrag:G,autoPanOnSelection:I,isSelecting:!!z,selectionMode:h,selectionKeyPressed:re,paneClickDistance:a,selectionOnDrag:se,children:[e,j&&(0,$.jsx)(I0,{onSelectionContextMenu:T,noPanClassName:O,disableKeyboardA11y:L})]})})}Uf.displayName="FlowRenderer";var O0=(0,R.memo)(Uf),P0=e=>t=>e?pi(t.nodeLookup,{x:0,y:0,width:t.width,height:t.height},t.transform,!0).map(n=>n.id):Array.from(t.nodeLookup.keys());function R0(e){return ve((0,R.useCallback)(P0(e),[e]),Me)}var $0=e=>e.updateNodeInternals;function L0(){let e=ve($0),[t]=(0,R.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(n=>{let o=new Map;n.forEach(r=>{let s=r.target.getAttribute("data-id");o.set(s,{id:s,nodeElement:r.target,force:!0})}),e(o)}));return(0,R.useEffect)(()=>()=>{t?.disconnect()},[t]),t}function H0({node:e,nodeType:t,hasDimensions:n,resizeObserver:o}){let r=Ce(),s=(0,R.useRef)(null),i=(0,R.useRef)(null),a=(0,R.useRef)(e.sourcePosition),l=(0,R.useRef)(e.targetPosition),c=(0,R.useRef)(t),f=n&&!!e.internals.handleBounds;return(0,R.useEffect)(()=>{s.current&&!e.hidden&&(!f||i.current!==s.current)&&(i.current&&o?.unobserve(i.current),o?.observe(s.current),i.current=s.current)},[f,e.hidden]),(0,R.useEffect)(()=>()=>{i.current&&(o?.unobserve(i.current),i.current=null)},[]),(0,R.useEffect)(()=>{if(s.current){let h=c.current!==t,d=a.current!==e.sourcePosition,g=l.current!==e.targetPosition;(h||d||g)&&(c.current=t,a.current=e.sourcePosition,l.current=e.targetPosition,r.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:s.current,force:!0}]])))}},[e.id,t,e.sourcePosition,e.targetPosition]),s}function z0({id:e,onClick:t,onMouseEnter:n,onMouseMove:o,onMouseLeave:r,onContextMenu:s,onDoubleClick:i,nodesDraggable:a,elementsSelectable:l,nodesConnectable:c,nodesFocusable:f,resizeObserver:h,noDragClassName:d,noPanClassName:g,disableKeyboardA11y:b,rfId:m,nodeTypes:y,nodeClickDistance:v,onError:S}){let{node:w,internals:x,isParent:E}=ve(z=>{let Z=z.nodeLookup.get(e),de=z.parentLookup.has(e);return{node:Z,internals:Z.internals,isParent:de}},Me),_=w.type||"default",A=y?.[_]||bf[_];A===void 0&&(S?.("003",st.error003(_)),_="default",A=y?.default||bf.default);let C=!!(w.draggable||a&&typeof w.draggable>"u"),I=!!(w.selectable||l&&typeof w.selectable>"u"),Y=!!(w.connectable||c&&typeof w.connectable>"u"),V=!!(w.focusable||f&&typeof w.focusable>"u"),K=Ce(),F=Cl(w),k=H0({node:w,nodeType:_,hasDimensions:F,resizeObserver:h}),T=Ff({nodeRef:k,disabled:w.hidden||!C,noDragClassName:d,handleSelector:w.dragHandle,nodeId:e,isSelectable:I,nodeClickDistance:v}),D=Kf();if(w.hidden)return null;let O=ft(w),L=A0(w),H=I||C||t||n||o||r,q=n?z=>n(z,{...x.userNode}):void 0,j=o?z=>o(z,{...x.userNode}):void 0,X=r?z=>r(z,{...x.userNode}):void 0,re=s?z=>s(z,{...x.userNode}):void 0,Q=i?z=>i(z,{...x.userNode}):void 0,G=z=>{let{selectNodesOnDrag:Z,nodeDragThreshold:de}=K.getState();I&&(!Z||!C||de>0)&&ql({id:e,store:K,nodeRef:k}),t&&t(z,{...x.userNode})},ae=z=>{if(!(Dl(z.nativeEvent)||b)){if(wl.includes(z.key)&&I){let Z=z.key==="Escape";ql({id:e,store:K,unselect:Z,nodeRef:k})}else if(C&&w.selected&&Object.prototype.hasOwnProperty.call(Ai,z.key)){z.preventDefault();let{ariaLabelConfig:Z}=K.getState();K.setState({ariaLiveMessage:Z["node.a11yDescription.ariaLiveMessage"]({direction:z.key.replace("Arrow","").toLowerCase(),x:~~x.positionAbsolute.x,y:~~x.positionAbsolute.y})}),D({direction:Ai[z.key],factor:z.shiftKey?4:1})}}},se=()=>{if(b||!k.current?.matches(":focus-visible"))return;let{transform:z,width:Z,height:de,autoPanOnNodeFocus:le,setCenter:J}=K.getState();if(!le)return;pi(new Map([[e,w]]),{x:0,y:0,width:Z,height:de},z,!0).length>0||J(w.position.x+O.width/2,w.position.y+O.height/2,{zoom:z[2]})};return(0,$.jsx)("div",{className:De(["react-flow__node",`react-flow__node-${_}`,{[g]:C},w.className,{selected:w.selected,selectable:I,parent:E,draggable:C,dragging:T}]),ref:k,style:{zIndex:x.z,transform:`translate(${x.positionAbsolute.x}px,${x.positionAbsolute.y}px)`,pointerEvents:H?"all":"none",visibility:F?"visible":"hidden",...w.style,...L},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:q,onMouseMove:j,onMouseLeave:X,onContextMenu:re,onClick:G,onDoubleClick:Q,onKeyDown:V?ae:void 0,tabIndex:V?0:void 0,onFocus:V?se:void 0,role:w.ariaRole??(V?"group":void 0),"aria-roledescription":"node","aria-describedby":b?void 0:`${Of}-${m}`,"aria-label":w.ariaLabel,...w.domAttributes,children:(0,$.jsx)(y0,{value:e,children:(0,$.jsx)(A,{id:e,data:w.data,type:_,positionAbsoluteX:x.positionAbsolute.x,positionAbsoluteY:x.positionAbsolute.y,selected:w.selected??!1,selectable:I,draggable:C,deletable:w.deletable??!0,isConnectable:Y,sourcePosition:w.sourcePosition,targetPosition:w.targetPosition,dragging:T,dragHandle:w.dragHandle,zIndex:x.z,parentId:w.parentId,...O})})})}var B0=(0,R.memo)(z0),V0=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function Yf(e){let{nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,onError:r}=ve(V0,Me),s=R0(e.onlyRenderVisibleElements),i=L0();return(0,$.jsx)("div",{className:"react-flow__nodes",style:Di,children:s.map(a=>(0,$.jsx)(B0,{id:a,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:i,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,nodeClickDistance:e.nodeClickDistance,onError:r},a))})}Yf.displayName="NodeRenderer";var F0=(0,R.memo)(Yf);function K0(e){return ve((0,R.useCallback)(n=>{if(!e)return n.edges.map(r=>r.id);let o=[];if(n.width&&n.height)for(let r of n.edges){let s=n.nodeLookup.get(r.source),i=n.nodeLookup.get(r.target);s&&i&&Sd({sourceNode:s,targetNode:i,width:n.width,height:n.height,transform:n.transform})&&o.push(r.id)}return o},[e]),Me)}var q0=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e}};return(0,$.jsx)("polyline",{className:"arrow",style:n,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},j0=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e,fill:e}};return(0,$.jsx)("polyline",{className:"arrowclosed",style:n,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},xf={[uo.Arrow]:q0,[uo.ArrowClosed]:j0};function U0(e){let t=Ce();return(0,R.useMemo)(()=>Object.prototype.hasOwnProperty.call(xf,e)?xf[e]:(t.getState().onError?.("009",st.error009(e)),null),[e])}var Y0=({id:e,type:t,color:n,width:o=12.5,height:r=12.5,markerUnits:s="strokeWidth",strokeWidth:i,orient:a="auto-start-reverse"})=>{let l=U0(t);return l?(0,$.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${o}`,markerHeight:`${r}`,viewBox:"-10 -10 20 20",markerUnits:s,orient:a,refX:"0",refY:"0",children:(0,$.jsx)(l,{color:n,strokeWidth:i})}):null},Wf=({defaultColor:e,rfId:t})=>{let n=ve(s=>s.edges),o=ve(s=>s.defaultEdgeOptions),r=(0,R.useMemo)(()=>Ed(n,{id:t,defaultColor:e,defaultMarkerStart:o?.markerStart,defaultMarkerEnd:o?.markerEnd}),[n,o,t,e]);return r.length?(0,$.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,$.jsx)("defs",{children:r.map(s=>(0,$.jsx)(Y0,{id:s.id,type:s.type,color:s.color,width:s.width,height:s.height,markerUnits:s.markerUnits,strokeWidth:s.strokeWidth,orient:s.orient},s.id))})}):null};Wf.displayName="MarkerDefinitions";var W0=(0,R.memo)(Wf);function Xf({x:e,y:t,label:n,labelStyle:o,labelShowBg:r=!0,labelBgStyle:s,labelBgPadding:i=[2,4],labelBgBorderRadius:a=2,children:l,className:c,...f}){let[h,d]=(0,R.useState)({x:1,y:0,width:0,height:0}),g=De(["react-flow__edge-textwrapper",c]),b=(0,R.useRef)(null);return(0,R.useEffect)(()=>{if(b.current){let m=b.current.getBBox();d({x:m.x,y:m.y,width:m.width,height:m.height})}},[n]),n?(0,$.jsxs)("g",{transform:`translate(${e-h.width/2} ${t-h.height/2})`,className:g,visibility:h.width?"visible":"hidden",...f,children:[r&&(0,$.jsx)("rect",{width:h.width+2*i[0],x:-i[0],y:-i[1],height:h.height+2*i[1],className:"react-flow__edge-textbg",style:s,rx:a,ry:a}),(0,$.jsx)("text",{className:"react-flow__edge-text",y:h.height/2,dy:"0.3em",ref:b,style:o,children:n}),l]}):null}Xf.displayName="EdgeText";var X0=(0,R.memo)(Xf);function Oi({path:e,labelX:t,labelY:n,label:o,labelStyle:r,labelShowBg:s,labelBgStyle:i,labelBgPadding:a,labelBgBorderRadius:l,interactionWidth:c=20,...f}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)("path",{...f,d:e,fill:"none",className:De(["react-flow__edge-path",f.className])}),c?(0,$.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:c,className:"react-flow__edge-interaction"}):null,o&&ut(t)&&ut(n)?(0,$.jsx)(X0,{x:t,y:n,label:o,labelStyle:r,labelShowBg:s,labelBgStyle:i,labelBgPadding:a,labelBgBorderRadius:l}):null]})}function kf({pos:e,x1:t,y1:n,x2:o,y2:r}){return e===te.Left||e===te.Right?[.5*(t+o),n]:[t,.5*(n+r)]}function Gf({sourceX:e,sourceY:t,sourcePosition:n=te.Bottom,targetX:o,targetY:r,targetPosition:s=te.Top}){let[i,a]=kf({pos:n,x1:e,y1:t,x2:o,y2:r}),[l,c]=kf({pos:s,x1:o,y1:r,x2:e,y2:t}),[f,h,d,g]=yi({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:i,sourceControlY:a,targetControlX:l,targetControlY:c});return[`M${e},${t} C${i},${a} ${l},${c} ${o},${r}`,f,h,d,g]}function Zf(e){return(0,R.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:s,sourcePosition:i,targetPosition:a,label:l,labelStyle:c,labelShowBg:f,labelBgStyle:h,labelBgPadding:d,labelBgBorderRadius:g,style:b,markerEnd:m,markerStart:y,interactionWidth:v})=>{let[S,w,x]=Gf({sourceX:n,sourceY:o,sourcePosition:i,targetX:r,targetY:s,targetPosition:a}),E=e.isInternal?void 0:t;return(0,$.jsx)(Oi,{id:E,path:S,labelX:w,labelY:x,label:l,labelStyle:c,labelShowBg:f,labelBgStyle:h,labelBgPadding:d,labelBgBorderRadius:g,style:b,markerEnd:m,markerStart:y,interactionWidth:v})})}var G0=Zf({isInternal:!1}),Jf=Zf({isInternal:!0});G0.displayName="SimpleBezierEdge";Jf.displayName="SimpleBezierEdgeInternal";function Qf(e){return(0,R.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:s,label:i,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:f,labelBgBorderRadius:h,style:d,sourcePosition:g=te.Bottom,targetPosition:b=te.Top,markerEnd:m,markerStart:y,pathOptions:v,interactionWidth:S})=>{let[w,x,E]=Nr({sourceX:n,sourceY:o,sourcePosition:g,targetX:r,targetY:s,targetPosition:b,borderRadius:v?.borderRadius,offset:v?.offset,stepPosition:v?.stepPosition}),_=e.isInternal?void 0:t;return(0,$.jsx)(Oi,{id:_,path:w,labelX:x,labelY:E,label:i,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:f,labelBgBorderRadius:h,style:d,markerEnd:m,markerStart:y,interactionWidth:S})})}var ep=Qf({isInternal:!1}),tp=Qf({isInternal:!0});ep.displayName="SmoothStepEdge";tp.displayName="SmoothStepEdgeInternal";function np(e){return(0,R.memo)(({id:t,...n})=>{let o=e.isInternal?void 0:t;return(0,$.jsx)(ep,{...n,id:o,pathOptions:(0,R.useMemo)(()=>({borderRadius:0,offset:n.pathOptions?.offset}),[n.pathOptions?.offset])})})}var Z0=np({isInternal:!1}),op=np({isInternal:!0});Z0.displayName="StepEdge";op.displayName="StepEdgeInternal";function rp(e){return(0,R.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:s,label:i,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:f,labelBgBorderRadius:h,style:d,markerEnd:g,markerStart:b,interactionWidth:m})=>{let[y,v,S]=vi({sourceX:n,sourceY:o,targetX:r,targetY:s}),w=e.isInternal?void 0:t;return(0,$.jsx)(Oi,{id:w,path:y,labelX:v,labelY:S,label:i,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:f,labelBgBorderRadius:h,style:d,markerEnd:g,markerStart:b,interactionWidth:m})})}var J0=rp({isInternal:!1}),sp=rp({isInternal:!0});J0.displayName="StraightEdge";sp.displayName="StraightEdgeInternal";function ip(e){return(0,R.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:s,sourcePosition:i=te.Bottom,targetPosition:a=te.Top,label:l,labelStyle:c,labelShowBg:f,labelBgStyle:h,labelBgPadding:d,labelBgBorderRadius:g,style:b,markerEnd:m,markerStart:y,pathOptions:v,interactionWidth:S})=>{let[w,x,E]=bi({sourceX:n,sourceY:o,sourcePosition:i,targetX:r,targetY:s,targetPosition:a,curvature:v?.curvature}),_=e.isInternal?void 0:t;return(0,$.jsx)(Oi,{id:_,path:w,labelX:x,labelY:E,label:l,labelStyle:c,labelShowBg:f,labelBgStyle:h,labelBgPadding:d,labelBgBorderRadius:g,style:b,markerEnd:m,markerStart:y,interactionWidth:S})})}var Q0=ip({isInternal:!1}),ap=ip({isInternal:!0});Q0.displayName="BezierEdge";ap.displayName="BezierEdgeInternal";var Sf={default:ap,straight:sp,step:op,smoothstep:tp,simplebezier:Jf},Nf={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},ev=(e,t,n)=>n===te.Left?e-t:n===te.Right?e+t:e,tv=(e,t,n)=>n===te.Top?e-t:n===te.Bottom?e+t:e,_f="react-flow__edgeupdater";function Ef({position:e,centerX:t,centerY:n,radius:o=10,onMouseDown:r,onMouseEnter:s,onMouseOut:i,type:a}){return(0,$.jsx)("circle",{onMouseDown:r,onMouseEnter:s,onMouseOut:i,className:De([_f,`${_f}-${a}`]),cx:ev(t,o,e),cy:tv(n,o,e),r:o,stroke:"transparent",fill:"transparent"})}function nv({isReconnectable:e,reconnectRadius:t,edge:n,sourceX:o,sourceY:r,targetX:s,targetY:i,sourcePosition:a,targetPosition:l,onReconnect:c,onReconnectStart:f,onReconnectEnd:h,setReconnecting:d,setUpdateHover:g}){let b=Ce(),m=(x,E)=>{if(x.button!==0)return;let{autoPanOnConnect:_,domNode:A,connectionMode:C,connectionRadius:I,lib:Y,onConnectStart:V,cancelConnection:K,nodeLookup:F,rfId:k,panBy:T,updateConnection:D}=b.getState(),O=E.type==="target",L=(j,X)=>{d(!1),h?.(j,n,E.type,X)},H=j=>c?.(n,j),q=(j,X)=>{d(!0),f?.(x,n,E.type),V?.(j,X)};Ni.onPointerDown(x.nativeEvent,{autoPanOnConnect:_,connectionMode:C,connectionRadius:I,domNode:A,handleId:E.id,nodeId:E.nodeId,nodeLookup:F,isTarget:O,edgeUpdaterType:E.type,lib:Y,flowId:k,cancelConnection:K,panBy:T,isValidConnection:(...j)=>b.getState().isValidConnection?.(...j)??!0,onConnect:H,onConnectStart:q,onConnectEnd:(...j)=>b.getState().onConnectEnd?.(...j),onReconnectEnd:L,updateConnection:D,getTransform:()=>b.getState().transform,getFromHandle:()=>b.getState().connection.fromHandle,dragThreshold:b.getState().connectionDragThreshold,handleDomNode:x.currentTarget})},y=x=>m(x,{nodeId:n.target,id:n.targetHandle??null,type:"target"}),v=x=>m(x,{nodeId:n.source,id:n.sourceHandle??null,type:"source"}),S=()=>g(!0),w=()=>g(!1);return(0,$.jsxs)($.Fragment,{children:[(e===!0||e==="source")&&(0,$.jsx)(Ef,{position:a,centerX:o,centerY:r,radius:t,onMouseDown:y,onMouseEnter:S,onMouseOut:w,type:"source"}),(e===!0||e==="target")&&(0,$.jsx)(Ef,{position:l,centerX:s,centerY:i,radius:t,onMouseDown:v,onMouseEnter:S,onMouseOut:w,type:"target"})]})}function ov({id:e,edgesFocusable:t,edgesReconnectable:n,elementsSelectable:o,onClick:r,onDoubleClick:s,onContextMenu:i,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,reconnectRadius:f,onReconnect:h,onReconnectStart:d,onReconnectEnd:g,rfId:b,edgeTypes:m,noPanClassName:y,onError:v,disableKeyboardA11y:S}){let w=ve(J=>J.edgeLookup.get(e)),x=ve(J=>J.defaultEdgeOptions);w=x?{...x,...w}:w;let E=w.type||"default",_=m?.[E]||Sf[E];_===void 0&&(v?.("011",st.error011(E)),E="default",_=m?.default||Sf.default);let A=!!(w.focusable||t&&typeof w.focusable>"u"),C=typeof h<"u"&&(w.reconnectable||n&&typeof w.reconnectable>"u"),I=!!(w.selectable||o&&typeof w.selectable>"u"),Y=(0,R.useRef)(null),[V,K]=(0,R.useState)(!1),[F,k]=(0,R.useState)(!1),T=Ce(),{zIndex:D=w.zIndex,sourceX:O,sourceY:L,targetX:H,targetY:q,sourcePosition:j,targetPosition:X}=ve((0,R.useCallback)(J=>{let ne=J.nodeLookup.get(w.source),fe=J.nodeLookup.get(w.target);if(!ne||!fe)return Nf;let me=_d({id:e,sourceNode:ne,targetNode:fe,sourceHandle:w.sourceHandle||null,targetHandle:w.targetHandle||null,connectionMode:J.connectionMode,onError:v}),xe=kd({selected:w.selected,zIndex:w.zIndex,sourceNode:ne,targetNode:fe,elevateOnSelect:J.elevateEdgesOnSelect,zIndexMode:J.zIndexMode});return{...me||Nf,zIndex:xe}},[w.source,w.target,w.sourceHandle,w.targetHandle,w.selected,w.zIndex,v]),Me),re=(0,R.useMemo)(()=>w.markerStart?`url('#${xi(w.markerStart,b)}')`:void 0,[w.markerStart,b]),Q=(0,R.useMemo)(()=>w.markerEnd?`url('#${xi(w.markerEnd,b)}')`:void 0,[w.markerEnd,b]);if(w.hidden||O===null||L===null||H===null||q===null)return null;let G=J=>{let{addSelectedEdges:ne,unselectNodesAndEdges:fe,multiSelectionActive:me}=T.getState();I&&(T.setState({nodesSelectionActive:!1}),w.selected&&me?(fe({nodes:[],edges:[w]}),Y.current?.blur()):ne([e])),r&&r(J,w)},ae=s?J=>{s(J,{...w})}:void 0,se=i?J=>{i(J,{...w})}:void 0,z=a?J=>{a(J,{...w})}:void 0,Z=l?J=>{l(J,{...w})}:void 0,de=c?J=>{c(J,{...w})}:void 0,le=J=>{if(!S&&wl.includes(J.key)&&I){let{unselectNodesAndEdges:ne,addSelectedEdges:fe}=T.getState();J.key==="Escape"?(Y.current?.blur(),ne({edges:[w]})):fe([e])}};return(0,$.jsx)("svg",{style:{zIndex:D},children:(0,$.jsxs)("g",{className:De(["react-flow__edge",`react-flow__edge-${E}`,w.className,y,{selected:w.selected,animated:w.animated,inactive:!I&&!r,updating:V,selectable:I}]),onClick:G,onDoubleClick:ae,onContextMenu:se,onMouseEnter:z,onMouseMove:Z,onMouseLeave:de,onKeyDown:A?le:void 0,tabIndex:A?0:void 0,role:w.ariaRole??(A?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":w.ariaLabel===null?void 0:w.ariaLabel||`Edge from ${w.source} to ${w.target}`,"aria-describedby":A?`${Pf}-${b}`:void 0,ref:Y,...w.domAttributes,children:[!F&&(0,$.jsx)(_,{id:e,source:w.source,target:w.target,type:w.type,selected:w.selected,animated:w.animated,selectable:I,deletable:w.deletable??!0,label:w.label,labelStyle:w.labelStyle,labelShowBg:w.labelShowBg,labelBgStyle:w.labelBgStyle,labelBgPadding:w.labelBgPadding,labelBgBorderRadius:w.labelBgBorderRadius,sourceX:O,sourceY:L,targetX:H,targetY:q,sourcePosition:j,targetPosition:X,data:w.data,style:w.style,sourceHandleId:w.sourceHandle,targetHandleId:w.targetHandle,markerStart:re,markerEnd:Q,pathOptions:"pathOptions"in w?w.pathOptions:void 0,interactionWidth:w.interactionWidth}),C&&(0,$.jsx)(nv,{edge:w,isReconnectable:C,reconnectRadius:f,onReconnect:h,onReconnectStart:d,onReconnectEnd:g,sourceX:O,sourceY:L,targetX:H,targetY:q,sourcePosition:j,targetPosition:X,setUpdateHover:K,setReconnecting:k})]})})}var rv=(0,R.memo)(ov),sv=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function lp({defaultMarkerColor:e,onlyRenderVisibleElements:t,rfId:n,edgeTypes:o,noPanClassName:r,onReconnect:s,onEdgeContextMenu:i,onEdgeMouseEnter:a,onEdgeMouseMove:l,onEdgeMouseLeave:c,onEdgeClick:f,reconnectRadius:h,onEdgeDoubleClick:d,onReconnectStart:g,onReconnectEnd:b,disableKeyboardA11y:m}){let{edgesFocusable:y,edgesReconnectable:v,elementsSelectable:S,onError:w}=ve(sv,Me),x=K0(t);return(0,$.jsxs)("div",{className:"react-flow__edges",children:[(0,$.jsx)(W0,{defaultColor:e,rfId:n}),x.map(E=>(0,$.jsx)(rv,{id:E,edgesFocusable:y,edgesReconnectable:v,elementsSelectable:S,noPanClassName:r,onReconnect:s,onContextMenu:i,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,onClick:f,reconnectRadius:h,onDoubleClick:d,onReconnectStart:g,onReconnectEnd:b,rfId:n,onError:w,edgeTypes:o,disableKeyboardA11y:m},E))]})}lp.displayName="EdgeRenderer";var iv=(0,R.memo)(lp),Cf=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function av({children:e}){let t=Ce(),n=(0,R.useRef)(null),[o]=(0,R.useState)(()=>t.getState().transform);return Bf(()=>{let r=null,s=()=>{let i=t.getState().transform;r&&i[0]===r[0]&&i[1]===r[1]&&i[2]===r[2]||(r=i,n.current&&(n.current.style.transform=Cf(i)))};return s(),t.subscribe(s)},[t]),(0,$.jsx)("div",{ref:n,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:Cf(o)},children:e})}function lv(e){let t=Er(),n=(0,R.useRef)(!1);(0,R.useEffect)(()=>{!n.current&&t.viewportInitialized&&e&&(setTimeout(()=>e(t),1),n.current=!0)},[e,t.viewportInitialized])}var cv=e=>e.panZoom?.syncViewport;function uv(e){let t=ve(cv),n=Ce();return(0,R.useEffect)(()=>{e&&(t?.(e),n.setState({transform:[e.x,e.y,e.zoom]}))},[e,t]),null}function Mf(e){return e.connection.inProgress?{...e.connection,to:wo(e.connection.to,e.transform)}:{...e.connection}}function dv(e){return e?n=>{let o=Mf(n);return e(o)}:Mf}function fv(e){let t=dv(e);return ve(t,Me)}var pv=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function hv({containerStyle:e,style:t,type:n,component:o}){let{nodesConnectable:r,width:s,height:i,isValid:a,inProgress:l}=ve(pv,Me);return!(s&&r&&l)?null:(0,$.jsx)("svg",{style:e,width:s,height:i,className:"react-flow__connectionline react-flow__container",children:(0,$.jsx)("g",{className:De(["react-flow__connection",Tl(a)]),children:(0,$.jsx)(cp,{style:t,type:n,CustomComponent:o,isValid:a})})})}var cp=({style:e,type:t=Vt.Bezier,CustomComponent:n,isValid:o})=>{let{inProgress:r,from:s,fromNode:i,fromHandle:a,fromPosition:l,to:c,toNode:f,toHandle:h,toPosition:d,pointer:g}=fv();if(!r)return;if(n)return(0,$.jsx)(n,{connectionLineType:t,connectionLineStyle:e,fromNode:i,fromHandle:a,fromX:s.x,fromY:s.y,toX:c.x,toY:c.y,fromPosition:l,toPosition:d,connectionStatus:Tl(o),toNode:f,toHandle:h,pointer:g});let b="",m={sourceX:s.x,sourceY:s.y,sourcePosition:l,targetX:c.x,targetY:c.y,targetPosition:d};switch(t){case Vt.Bezier:[b]=bi(m);break;case Vt.SimpleBezier:[b]=Gf(m);break;case Vt.Step:[b]=Nr({...m,borderRadius:0});break;case Vt.SmoothStep:[b]=Nr(m);break;default:[b]=vi(m)}return(0,$.jsx)("path",{d:b,fill:"none",className:"react-flow__connection-path",style:e})};cp.displayName="ConnectionLine";var mv={};function Af(e=mv){let t=(0,R.useRef)(e),n=Ce();(0,R.useEffect)(()=>{},[e])}function gv(){let e=Ce(),t=(0,R.useRef)(!1);(0,R.useEffect)(()=>{},[])}function up({nodeTypes:e,edgeTypes:t,onInit:n,onNodeClick:o,onEdgeClick:r,onNodeDoubleClick:s,onEdgeDoubleClick:i,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:f,onSelectionContextMenu:h,onSelectionStart:d,onSelectionEnd:g,connectionLineType:b,connectionLineStyle:m,connectionLineComponent:y,connectionLineContainerStyle:v,selectionKeyCode:S,selectionOnDrag:w,selectionMode:x,multiSelectionKeyCode:E,panActivationKeyCode:_,zoomActivationKeyCode:A,deleteKeyCode:C,onlyRenderVisibleElements:I,elementsSelectable:Y,defaultViewport:V,translateExtent:K,minZoom:F,maxZoom:k,preventScrolling:T,defaultMarkerColor:D,zoomOnScroll:O,zoomOnPinch:L,panOnScroll:H,panOnScrollSpeed:q,panOnScrollMode:j,zoomOnDoubleClick:X,panOnDrag:re,autoPanOnSelection:Q,onPaneClick:G,onPaneMouseEnter:ae,onPaneMouseMove:se,onPaneMouseLeave:z,onPaneScroll:Z,onPaneContextMenu:de,paneClickDistance:le,nodeClickDistance:J,onEdgeContextMenu:ne,onEdgeMouseEnter:fe,onEdgeMouseMove:me,onEdgeMouseLeave:xe,reconnectRadius:Ae,onReconnect:Ye,onReconnectStart:We,onReconnectEnd:it,noDragClassName:Re,noWheelClassName:Kt,noPanClassName:at,disableKeyboardA11y:ht,nodeExtent:Ze,rfId:tt,viewport:nt,onViewportChange:Se,nodesDraggable:ko}){return Af(e),Af(t),gv(),lv(n),uv(nt),(0,$.jsx)(O0,{onPaneClick:G,onPaneMouseEnter:ae,onPaneMouseMove:se,onPaneMouseLeave:z,onPaneContextMenu:de,onPaneScroll:Z,paneClickDistance:le,deleteKeyCode:C,selectionKeyCode:S,selectionOnDrag:w,selectionMode:x,onSelectionStart:d,onSelectionEnd:g,multiSelectionKeyCode:E,panActivationKeyCode:_,zoomActivationKeyCode:A,elementsSelectable:Y,zoomOnScroll:O,zoomOnPinch:L,zoomOnDoubleClick:X,panOnScroll:H,panOnScrollSpeed:q,panOnScrollMode:j,panOnDrag:re,autoPanOnSelection:Q,defaultViewport:V,translateExtent:K,minZoom:F,maxZoom:k,onSelectionContextMenu:h,preventScrolling:T,noDragClassName:Re,noWheelClassName:Kt,noPanClassName:at,disableKeyboardA11y:ht,onViewportChange:Se,isControlledViewport:!!nt,children:(0,$.jsxs)(av,{children:[(0,$.jsx)(iv,{edgeTypes:t,onEdgeClick:r,onEdgeDoubleClick:i,onReconnect:Ye,onReconnectStart:We,onReconnectEnd:it,onlyRenderVisibleElements:I,onEdgeContextMenu:ne,onEdgeMouseEnter:fe,onEdgeMouseMove:me,onEdgeMouseLeave:xe,reconnectRadius:Ae,defaultMarkerColor:D,noPanClassName:at,disableKeyboardA11y:ht,rfId:tt}),(0,$.jsx)(hv,{style:m,type:b,component:y,containerStyle:v}),(0,$.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,$.jsx)(F0,{nodeTypes:e,onNodeClick:o,onNodeDoubleClick:s,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:f,nodeClickDistance:J,onlyRenderVisibleElements:I,noPanClassName:at,noDragClassName:Re,disableKeyboardA11y:ht,nodeExtent:Ze,rfId:tt,nodesDraggable:ko}),(0,$.jsx)("div",{className:"react-flow__viewport-portal"})]})})}up.displayName="GraphView";var wv=(0,R.memo)(up),yv=El("React Flow","https://reactflow.dev/"),Tf=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:s,fitView:i,fitViewOptions:a,minZoom:l=.5,maxZoom:c=2,nodeOrigin:f,nodeExtent:h,zIndexMode:d="basic"}={})=>{let g=new Map,b=new Map,m=new Map,y=new Map,v=o??t??[],S=n??e??[],w=f??[0,0],x=h??po;zl(m,y,v);let{nodesInitialized:E}=ki(S,g,b,{nodeOrigin:w,nodeExtent:x,zIndexMode:d}),_=[0,0,1];if(i&&r&&s){let A=ho(g,{filter:V=>!!((V.width||V.initialWidth)&&(V.height||V.initialHeight))}),{x:C,y:I,zoom:Y}=Sr(A,r,s,l,c,a?.padding??.1);_=[C,I,Y]}return{rfId:"1",width:r??0,height:s??0,transform:_,nodes:S,nodesInitialized:E,nodeLookup:g,parentLookup:b,edges:v,edgeLookup:y,connectionLookup:m,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:n!==void 0,hasDefaultEdges:o!==void 0,panZoom:null,minZoom:l,maxZoom:c,translateExtent:po,nodeExtent:x,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:pn.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:w,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:i??!1,fitViewOptions:a,fitViewResolver:null,connection:{...bl},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:yv,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:yl,zIndexMode:d,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},bv=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:s,fitView:i,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:f,nodeExtent:h,zIndexMode:d})=>rf((g,b)=>{async function m(){let{nodeLookup:y,panZoom:v,fitViewOptions:S,fitViewResolver:w,width:x,height:E,minZoom:_,maxZoom:A}=b();v&&(await gd({nodes:y,width:x,height:E,panZoom:v,minZoom:_,maxZoom:A},S),w?.resolve(!0),g({fitViewResolver:null}))}return{...Tf({nodes:e,edges:t,width:r,height:s,fitView:i,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:f,nodeExtent:h,defaultNodes:n,defaultEdges:o,zIndexMode:d}),setNodes:y=>{let{nodeLookup:v,parentLookup:S,nodeOrigin:w,nodeExtent:x,elevateNodesOnSelect:E,fitViewQueued:_,zIndexMode:A,nodesSelectionActive:C}=b(),{nodesInitialized:I,hasSelectedNodes:Y}=ki(y,v,S,{nodeOrigin:w,nodeExtent:x,elevateNodesOnSelect:E,checkEquality:!0,zIndexMode:A}),V=C&&Y;_&&I?(m(),g({nodes:y,nodesInitialized:I,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:V})):g({nodes:y,nodesInitialized:I,nodesSelectionActive:V})},setEdges:y=>{let{connectionLookup:v,edgeLookup:S}=b();zl(v,S,y),g({edges:y})},setDefaultNodesAndEdges:(y,v)=>{if(y){let{setNodes:S}=b();S(y),g({hasDefaultNodes:!0})}if(v){let{setEdges:S}=b();S(v),g({hasDefaultEdges:!0})}},updateNodeInternals:y=>{let{triggerNodeChanges:v,nodeLookup:S,parentLookup:w,domNode:x,nodeOrigin:E,nodeExtent:_,debug:A,fitViewQueued:C,zIndexMode:I}=b(),{changes:Y,updatedInternals:V}=Td(y,S,w,x,E,_,I);V&&(Md(S,w,{nodeOrigin:E,nodeExtent:_,zIndexMode:I}),C?(m(),g({fitViewQueued:!1,fitViewOptions:void 0})):g({}),Y?.length>0&&(A&&console.log("React Flow: trigger node changes",Y),v?.(Y)))},updateNodePositions:(y,v=!1)=>{let S=[],w=[],{nodeLookup:x,triggerNodeChanges:E,connection:_,updateConnection:A,onNodesChangeMiddlewareMap:C}=b();for(let[I,Y]of y){let V=x.get(I),K=!!(V?.expandParent&&V?.parentId&&Y?.position),F={id:I,type:"position",position:K?{x:Math.max(0,Y.position.x),y:Math.max(0,Y.position.y)}:Y.position,dragging:v};if(V&&_.inProgress&&_.fromNode.id===V.id){let k=hn(V,_.fromHandle,te.Left,!0);A({..._,from:k})}K&&V.parentId&&S.push({id:I,parentId:V.parentId,rect:{...Y.internals.positionAbsolute,width:Y.measured.width??0,height:Y.measured.height??0}}),w.push(F)}if(S.length>0){let{parentLookup:I,nodeOrigin:Y}=b(),V=Si(S,x,I,Y);w.push(...V)}for(let I of C.values())w=I(w);E(w)},triggerNodeChanges:y=>{let{onNodesChange:v,setNodes:S,nodes:w,hasDefaultNodes:x,debug:E}=b();if(y?.length){if(x){let _=Lf(y,w);S(_)}E&&console.log("React Flow: trigger node changes",y),v?.(y)}},triggerEdgeChanges:y=>{let{onEdgesChange:v,setEdges:S,edges:w,hasDefaultEdges:x,debug:E}=b();if(y?.length){if(x){let _=Hf(y,w);S(_)}E&&console.log("React Flow: trigger edge changes",y),v?.(y)}},addSelectedNodes:y=>{let{multiSelectionActive:v,edgeLookup:S,nodeLookup:w,triggerNodeChanges:x,triggerEdgeChanges:E}=b();if(v){let _=y.map(A=>Pn(A,!0));x(_);return}x(vo(w,new Set([...y]))),E(vo(S))},addSelectedEdges:y=>{let{multiSelectionActive:v,edgeLookup:S,nodeLookup:w,triggerNodeChanges:x,triggerEdgeChanges:E}=b();if(v){let _=y.map(A=>Pn(A,!0));E(_);return}E(vo(S,new Set([...y]))),x(vo(w,new Set))},unselectNodesAndEdges:({nodes:y,edges:v}={})=>{let{edges:S,nodes:w,nodeLookup:x,triggerNodeChanges:E,triggerEdgeChanges:_}=b(),A=y||w,C=v||S,I=[];for(let V of A)V.selected&&I.push(Pn(V.id,!1));let Y=[];for(let V of C)V.selected&&Y.push(Pn(V.id,!1));E(I),_(Y)},setMinZoom:y=>{let{panZoom:v,maxZoom:S}=b();v?.setScaleExtent([y,S]),g({minZoom:y})},setMaxZoom:y=>{let{panZoom:v,minZoom:S}=b();v?.setScaleExtent([S,y]),g({maxZoom:y})},setTranslateExtent:y=>{b().panZoom?.setTranslateExtent(y),g({translateExtent:y})},resetSelectedElements:()=>{let{edges:y,nodes:v,triggerNodeChanges:S,triggerEdgeChanges:w,elementsSelectable:x}=b();if(!x)return;let E=v.reduce((A,C)=>C.selected?[...A,Pn(C.id,!1)]:A,[]),_=y.reduce((A,C)=>C.selected?[...A,Pn(C.id,!1)]:A,[]);S(E),w(_)},setNodeExtent:y=>{let{nodes:v,nodeLookup:S,parentLookup:w,nodeOrigin:x,elevateNodesOnSelect:E,nodeExtent:_,zIndexMode:A}=b();y[0][0]===_[0][0]&&y[0][1]===_[0][1]&&y[1][0]===_[1][0]&&y[1][1]===_[1][1]||(ki(v,S,w,{nodeOrigin:x,nodeExtent:y,elevateNodesOnSelect:E,checkEquality:!1,zIndexMode:A}),g({nodeExtent:y}))},panBy:y=>{let{transform:v,width:S,height:w,panZoom:x,translateExtent:E}=b();return Id({delta:y,panZoom:x,transform:v,translateExtent:E,width:S,height:w})},setCenter:async(y,v,S)=>{let{width:w,height:x,maxZoom:E,panZoom:_}=b();if(!_)return!1;let A=typeof S?.zoom<"u"?S.zoom:E;return await _.setViewport({x:w/2-y*A,y:x/2-v*A,zoom:A},{duration:S?.duration,ease:S?.ease,interpolate:S?.interpolate}),!0},cancelConnection:()=>{g({connection:{...bl}})},updateConnection:y=>{g({connection:y})},reset:()=>g({...Tf()})}},Object.is);function Yl({initialNodes:e,initialEdges:t,defaultNodes:n,defaultEdges:o,initialWidth:r,initialHeight:s,initialMinZoom:i,initialMaxZoom:a,initialFitViewOptions:l,fitView:c,nodeOrigin:f,nodeExtent:h,zIndexMode:d,children:g}){let[b]=(0,R.useState)(()=>bv({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:s,fitView:c,minZoom:i,maxZoom:a,fitViewOptions:l,nodeOrigin:f,nodeExtent:h,zIndexMode:d}));return(0,$.jsx)($b,{value:b,children:(0,$.jsx)(s0,{children:(0,$.jsx)(v0,{children:g})})})}function vv({children:e,nodes:t,edges:n,defaultNodes:o,defaultEdges:r,width:s,height:i,fitView:a,fitViewOptions:l,minZoom:c,maxZoom:f,nodeOrigin:h,nodeExtent:d,zIndexMode:g}){return(0,R.useContext)(Ti)?(0,$.jsx)($.Fragment,{children:e}):(0,$.jsx)(Yl,{initialNodes:t,initialEdges:n,defaultNodes:o,defaultEdges:r,initialWidth:s,initialHeight:i,fitView:a,initialFitViewOptions:l,initialMinZoom:c,initialMaxZoom:f,nodeOrigin:h,nodeExtent:d,zIndexMode:g,children:e})}var xv={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function kv({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,className:r,nodeTypes:s,edgeTypes:i,onNodeClick:a,onEdgeClick:l,onInit:c,onMove:f,onMoveStart:h,onMoveEnd:d,onConnect:g,onConnectStart:b,onConnectEnd:m,onClickConnectStart:y,onClickConnectEnd:v,onNodeMouseEnter:S,onNodeMouseMove:w,onNodeMouseLeave:x,onNodeContextMenu:E,onNodeDoubleClick:_,onNodeDragStart:A,onNodeDrag:C,onNodeDragStop:I,onNodesDelete:Y,onEdgesDelete:V,onDelete:K,onSelectionChange:F,onSelectionDragStart:k,onSelectionDrag:T,onSelectionDragStop:D,onSelectionContextMenu:O,onSelectionStart:L,onSelectionEnd:H,onBeforeDelete:q,connectionMode:j,connectionLineType:X=Vt.Bezier,connectionLineStyle:re,connectionLineComponent:Q,connectionLineContainerStyle:G,deleteKeyCode:ae="Backspace",selectionKeyCode:se="Shift",selectionOnDrag:z=!1,selectionMode:Z=Tn.Full,panActivationKeyCode:de="Space",multiSelectionKeyCode:le=yo()?"Meta":"Control",zoomActivationKeyCode:J=yo()?"Meta":"Control",snapToGrid:ne,snapGrid:fe,onlyRenderVisibleElements:me=!1,selectNodesOnDrag:xe,nodesDraggable:Ae,autoPanOnNodeFocus:Ye,nodesConnectable:We,nodesFocusable:it,nodeOrigin:Re=Rf,edgesFocusable:Kt,edgesReconnectable:at,elementsSelectable:ht=!0,defaultViewport:Ze=Xb,minZoom:tt=.5,maxZoom:nt=2,translateExtent:Se=po,preventScrolling:ko=!0,nodeExtent:Rn,defaultMarkerColor:Ar="#b1b1b7",zoomOnScroll:Tr=!0,zoomOnPinch:Ir=!0,panOnScroll:So=!1,panOnScrollSpeed:No=.5,panOnScrollMode:$n=Qt.Free,zoomOnDoubleClick:Bi=!0,panOnDrag:Dr=!0,onPaneClick:Or,onPaneMouseEnter:Ne,onPaneMouseMove:Ln,onPaneMouseLeave:Pr,onPaneScroll:Rr,onPaneContextMenu:Vi,paneClickDistance:_o=1,nodeClickDistance:$e=0,children:lt,onReconnect:$r,onReconnectStart:_e,onReconnectEnd:Eo,onEdgeContextMenu:Lr,onEdgeDoubleClick:Co,onEdgeMouseEnter:Hr,onEdgeMouseMove:Mo,onEdgeMouseLeave:Ao,reconnectRadius:To=10,onNodesChange:Io,onEdgesChange:Do,noDragClassName:Fi="nodrag",noWheelClassName:Oo="nowheel",noPanClassName:zr="nopan",fitView:mt,fitViewOptions:en,connectOnClick:Br,attributionPosition:Vr,proOptions:Fr,defaultEdgeOptions:Kr,elevateNodesOnSelect:Po=!0,elevateEdgesOnSelect:Ee=!1,disableKeyboardA11y:Ro=!1,autoPanOnConnect:Hn,autoPanOnNodeDrag:qr,autoPanOnSelection:wn=!0,autoPanSpeed:Tt,connectionRadius:Xe,isValidConnection:yn,onError:Ke,style:Te,id:jr,nodeDragThreshold:Ki,connectionDragThreshold:qi,viewport:zn,onViewportChange:ji,width:Ur,height:Ui,colorMode:Ve="light",debug:U,onScroll:Yr,ariaLabelConfig:$o,zIndexMode:Lo="basic",...Wr},Xr){let Bn=jr||"1",pe=Qb(Ve),Yi=(0,R.useCallback)(Gr=>{Gr.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),Yr?.(Gr)},[Yr]);return(0,$.jsx)("div",{"data-testid":"rf__wrapper",...Wr,onScroll:Yi,style:{...Te,...xv},ref:Xr,className:De(["react-flow",r,pe]),id:jr,role:"application",children:(0,$.jsxs)(vv,{nodes:e,edges:t,width:Ur,height:Ui,fitView:mt,fitViewOptions:en,minZoom:tt,maxZoom:nt,nodeOrigin:Re,nodeExtent:Rn,zIndexMode:Lo,children:[(0,$.jsx)(Jb,{nodes:e,edges:t,defaultNodes:n,defaultEdges:o,onConnect:g,onConnectStart:b,onConnectEnd:m,onClickConnectStart:y,onClickConnectEnd:v,nodesDraggable:Ae,autoPanOnNodeFocus:Ye,nodesConnectable:We,nodesFocusable:it,edgesFocusable:Kt,edgesReconnectable:at,elementsSelectable:ht,elevateNodesOnSelect:Po,elevateEdgesOnSelect:Ee,minZoom:tt,maxZoom:nt,nodeExtent:Rn,onNodesChange:Io,onEdgesChange:Do,snapToGrid:ne,snapGrid:fe,connectionMode:j,translateExtent:Se,connectOnClick:Br,defaultEdgeOptions:Kr,fitView:mt,fitViewOptions:en,onNodesDelete:Y,onEdgesDelete:V,onDelete:K,onNodeDragStart:A,onNodeDrag:C,onNodeDragStop:I,onSelectionDrag:T,onSelectionDragStart:k,onSelectionDragStop:D,onMove:f,onMoveStart:h,onMoveEnd:d,noPanClassName:zr,nodeOrigin:Re,rfId:Bn,autoPanOnConnect:Hn,autoPanOnNodeDrag:qr,autoPanSpeed:Tt,onError:Ke,connectionRadius:Xe,isValidConnection:yn,selectNodesOnDrag:xe,nodeDragThreshold:Ki,connectionDragThreshold:qi,onBeforeDelete:q,debug:U,ariaLabelConfig:$o,zIndexMode:Lo}),(0,$.jsx)(wv,{onInit:c,onNodeClick:a,onEdgeClick:l,onNodeMouseEnter:S,onNodeMouseMove:w,onNodeMouseLeave:x,onNodeContextMenu:E,onNodeDoubleClick:_,nodeTypes:s,edgeTypes:i,connectionLineType:X,connectionLineStyle:re,connectionLineComponent:Q,connectionLineContainerStyle:G,selectionKeyCode:se,selectionOnDrag:z,selectionMode:Z,deleteKeyCode:ae,multiSelectionKeyCode:le,panActivationKeyCode:de,zoomActivationKeyCode:J,onlyRenderVisibleElements:me,defaultViewport:Ze,translateExtent:Se,minZoom:tt,maxZoom:nt,preventScrolling:ko,zoomOnScroll:Tr,zoomOnPinch:Ir,zoomOnDoubleClick:Bi,panOnScroll:So,panOnScrollSpeed:No,panOnScrollMode:$n,panOnDrag:Dr,autoPanOnSelection:wn,onPaneClick:Or,onPaneMouseEnter:Ne,onPaneMouseMove:Ln,onPaneMouseLeave:Pr,onPaneScroll:Rr,onPaneContextMenu:Vi,paneClickDistance:_o,nodeClickDistance:$e,onSelectionContextMenu:O,onSelectionStart:L,onSelectionEnd:H,onReconnect:$r,onReconnectStart:_e,onReconnectEnd:Eo,onEdgeContextMenu:Lr,onEdgeDoubleClick:Co,onEdgeMouseEnter:Hr,onEdgeMouseMove:Mo,onEdgeMouseLeave:Ao,reconnectRadius:To,defaultMarkerColor:Ar,noDragClassName:Fi,noWheelClassName:Oo,noPanClassName:zr,rfId:Bn,disableKeyboardA11y:Ro,nodeExtent:Rn,viewport:zn,onViewportChange:ji,nodesDraggable:Ae}),(0,$.jsx)(Wb,{onSelectionChange:F}),lt,(0,$.jsx)(Kb,{proOptions:Fr,position:Vr}),(0,$.jsx)(Fb,{rfId:Bn,disableKeyboardA11y:Ro})]})})}var dp=zf(kv);function fp(e){let[t,n]=(0,R.useState)(e),o=(0,R.useCallback)(r=>n(s=>Lf(r,s)),[]);return[t,n,o]}function pp(e){let[t,n]=(0,R.useState)(e),o=(0,R.useCallback)(r=>n(s=>Hf(r,s)),[]);return[t,n,o]}var _C=st.error014();function Sv({dimensions:e,lineWidth:t,variant:n,className:o}){return(0,$.jsx)("path",{strokeWidth:t,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:De(["react-flow__background-pattern",n,o])})}function Nv({radius:e,className:t}){return(0,$.jsx)("circle",{cx:e,cy:e,r:e,className:De(["react-flow__background-pattern","dots",t])})}var gn;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(gn||(gn={}));var _v={[gn.Dots]:1,[gn.Lines]:1,[gn.Cross]:6},Ev=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function hp({id:e,variant:t=gn.Dots,gap:n=20,size:o,lineWidth:r=1,offset:s=0,color:i,bgColor:a,style:l,className:c,patternClassName:f}){let h=(0,R.useRef)(null),{transform:d,patternId:g}=ve(Ev,Me),b=o||_v[t],m=t===gn.Dots,y=t===gn.Cross,v=Array.isArray(n)?n:[n,n],S=[v[0]*d[2]||1,v[1]*d[2]||1],w=b*d[2],x=Array.isArray(s)?s:[s,s],E=y?[w,w]:S,_=[x[0]*d[2]+E[0]/2,x[1]*d[2]+E[1]/2],A=`${g}${e||""}`;return(0,$.jsxs)("svg",{className:De(["react-flow__background",c]),style:{...l,...Di,"--xy-background-color-props":a,"--xy-background-pattern-color-props":i},ref:h,"data-testid":"rf__background",children:[(0,$.jsx)("pattern",{id:A,x:d[0]%S[0],y:d[1]%S[1],width:S[0],height:S[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${_[0]},-${_[1]})`,children:m?(0,$.jsx)(Nv,{radius:w/2,className:f}):(0,$.jsx)(Sv,{dimensions:E,lineWidth:r,variant:t,className:f})}),(0,$.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${A})`})]})}hp.displayName="Background";var mp=(0,R.memo)(hp);function Cv(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,$.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function Mv(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,$.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function Av(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,$.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function Tv(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,$.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function Iv(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,$.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function Mi({children:e,className:t,...n}){return(0,$.jsx)("button",{type:"button",className:De(["react-flow__controls-button",t]),...n,children:e})}var Dv=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function gp({style:e,showZoom:t=!0,showFitView:n=!0,showInteractive:o=!0,fitViewOptions:r,onZoomIn:s,onZoomOut:i,onFitView:a,onInteractiveChange:l,className:c,children:f,position:h="bottom-left",orientation:d="vertical","aria-label":g}){let b=Ce(),{isInteractive:m,minZoomReached:y,maxZoomReached:v,ariaLabelConfig:S}=ve(Dv,Me),{zoomIn:w,zoomOut:x,fitView:E}=Er(),_=()=>{w(),s?.()},A=()=>{x(),i?.()},C=()=>{E(r),a?.()},I=()=>{b.setState({nodesDraggable:!m,nodesConnectable:!m,elementsSelectable:!m}),l?.(!m)};return(0,$.jsxs)(Ii,{className:De(["react-flow__controls",d==="horizontal"?"horizontal":"vertical",c]),position:h,style:e,"data-testid":"rf__controls","aria-label":g??S["controls.ariaLabel"],children:[t&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Mi,{onClick:_,className:"react-flow__controls-zoomin",title:S["controls.zoomIn.ariaLabel"],"aria-label":S["controls.zoomIn.ariaLabel"],disabled:v,children:(0,$.jsx)(Cv,{})}),(0,$.jsx)(Mi,{onClick:A,className:"react-flow__controls-zoomout",title:S["controls.zoomOut.ariaLabel"],"aria-label":S["controls.zoomOut.ariaLabel"],disabled:y,children:(0,$.jsx)(Mv,{})})]}),n&&(0,$.jsx)(Mi,{className:"react-flow__controls-fitview",onClick:C,title:S["controls.fitView.ariaLabel"],"aria-label":S["controls.fitView.ariaLabel"],children:(0,$.jsx)(Av,{})}),o&&(0,$.jsx)(Mi,{className:"react-flow__controls-interactive",onClick:I,title:S["controls.interactive.ariaLabel"],"aria-label":S["controls.interactive.ariaLabel"],children:m?(0,$.jsx)(Iv,{}):(0,$.jsx)(Tv,{})}),f]})}gp.displayName="Controls";var wp=(0,R.memo)(gp);function Ov({id:e,x:t,y:n,width:o,height:r,style:s,color:i,strokeColor:a,strokeWidth:l,className:c,borderRadius:f,shapeRendering:h,selected:d,onClick:g}){let{background:b,backgroundColor:m}=s||{},y=i||b||m;return(0,$.jsx)("rect",{className:De(["react-flow__minimap-node",{selected:d},c]),x:t,y:n,rx:f,ry:f,width:o,height:r,style:{fill:y,stroke:a,strokeWidth:l},shapeRendering:h,onClick:g?v=>g(v,e):void 0})}var Pv=(0,R.memo)(Ov),Rv=e=>e.nodes.map(t=>t.id),Kl=e=>e instanceof Function?e:()=>e;function $v({nodeStrokeColor:e,nodeColor:t,nodeClassName:n="",nodeBorderRadius:o=5,nodeStrokeWidth:r,nodeComponent:s=Pv,onClick:i}){let a=ve(Rv,Me),l=Kl(t),c=Kl(e),f=Kl(n),h=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,$.jsx)($.Fragment,{children:a.map(d=>(0,$.jsx)(Hv,{id:d,nodeColorFunc:l,nodeStrokeColorFunc:c,nodeClassNameFunc:f,nodeBorderRadius:o,nodeStrokeWidth:r,NodeComponent:s,onClick:i,shapeRendering:h},d))})}function Lv({id:e,nodeColorFunc:t,nodeStrokeColorFunc:n,nodeClassNameFunc:o,nodeBorderRadius:r,nodeStrokeWidth:s,shapeRendering:i,NodeComponent:a,onClick:l}){let{node:c,x:f,y:h,width:d,height:g}=ve(b=>{let m=b.nodeLookup.get(e);if(!m)return{node:void 0,x:0,y:0,width:0,height:0};let y=m.internals.userNode,{x:v,y:S}=m.internals.positionAbsolute,{width:w,height:x}=ft(y);return{node:y,x:v,y:S,width:w,height:x}},Me);return!c||c.hidden||!Cl(c)?null:(0,$.jsx)(a,{x:f,y:h,width:d,height:g,style:c.style,selected:!!c.selected,className:o(c),color:t(c),borderRadius:r,strokeColor:n(c),strokeWidth:s,shapeRendering:i,onClick:l,id:c.id})}var Hv=(0,R.memo)(Lv),zv=(0,R.memo)($v),Bv=200,Vv=150,Fv=e=>!e.hidden,Kv=e=>{let t={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},n=!1;for(let o of e.nodeLookup.values())if(!o.hidden){n=!0;break}return{viewBB:t,boundingRect:n?Nl(ho(e.nodeLookup,{filter:Fv}),t):t,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},If=(e,t)=>e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height,qv=(e,t)=>If(e.viewBB,t.viewBB)&&If(e.boundingRect,t.boundingRect)&&e.rfId===t.rfId&&e.panZoom===t.panZoom&&e.translateExtent===t.translateExtent&&e.flowWidth===t.flowWidth&&e.flowHeight===t.flowHeight&&e.ariaLabelConfig===t.ariaLabelConfig,jv="react-flow__minimap-desc";function yp({style:e,className:t,nodeStrokeColor:n,nodeColor:o,nodeClassName:r="",nodeBorderRadius:s=5,nodeStrokeWidth:i,nodeComponent:a,bgColor:l,maskColor:c,maskStrokeColor:f,maskStrokeWidth:h,position:d="bottom-right",onClick:g,onNodeClick:b,pannable:m=!1,zoomable:y=!1,ariaLabel:v,inversePan:S,zoomStep:w=1,offsetScale:x=5}){let E=Ce(),_=(0,R.useRef)(null),{boundingRect:A,panZoom:C,viewBB:I,rfId:Y,translateExtent:V,flowWidth:K,flowHeight:F,ariaLabelConfig:k}=ve(Kv,qv),T=e?.width??Bv,D=e?.height??Vv,O=A.width/T,L=A.height/D,H=Math.max(O,L),q=H*T,j=H*D,X=x*H,re=A.x-(q-A.width)/2-X,Q=A.y-(j-A.height)/2-X,G=q+X*2,ae=j+X*2,se=`${jv}-${Y}`,z=(0,R.useRef)(0),Z=(0,R.useRef)();z.current=H,(0,R.useEffect)(()=>{let fe=E.getState().panZoom;if(_.current&&fe)return Z.current=Hd({domNode:_.current,panZoom:fe,getTransform:()=>E.getState().transform,getViewScale:()=>z.current}),()=>{Z.current?.destroy()}},[C]),(0,R.useEffect)(()=>{Z.current?.update({translateExtent:V,width:K,height:F,inversePan:S,pannable:m,zoomStep:w,zoomable:y})},[m,y,S,w,V,K,F]);let de=g?fe=>{let[me,xe]=Z.current?.pointer(fe)||[0,0];g(fe,{x:me,y:xe})}:void 0,le=(0,R.useCallback)((fe,me)=>{let xe=E.getState().nodeLookup.get(me).internals.userNode;b?.(fe,xe)},[b]),J=b?le:void 0,ne=v??k["minimap.ariaLabel"];return(0,$.jsx)(Ii,{position:d,style:{...e,"--xy-minimap-background-color-props":typeof l=="string"?l:void 0,"--xy-minimap-mask-background-color-props":typeof c=="string"?c:void 0,"--xy-minimap-mask-stroke-color-props":typeof f=="string"?f:void 0,"--xy-minimap-mask-stroke-width-props":typeof h=="number"?h*H:void 0,"--xy-minimap-node-background-color-props":typeof o=="string"?o:void 0,"--xy-minimap-node-stroke-color-props":typeof n=="string"?n:void 0,"--xy-minimap-node-stroke-width-props":typeof i=="number"?i:void 0},className:De(["react-flow__minimap",t]),"data-testid":"rf__minimap",children:(0,$.jsxs)("svg",{width:T,height:D,viewBox:`${re} ${Q} ${G} ${ae}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":se,ref:_,onClick:de,children:[ne&&(0,$.jsx)("title",{id:se,children:ne}),(0,$.jsx)(zv,{onClick:J,nodeColor:o,nodeStrokeColor:n,nodeBorderRadius:s,nodeClassName:r,nodeStrokeWidth:i,nodeComponent:a}),(0,$.jsx)("path",{className:"react-flow__minimap-mask",d:`M${re-X},${Q-X}h${G+X*2}v${ae+X*2}h${-G-X*2}z
        M${I.x},${I.y}h${I.width}v${I.height}h${-I.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}yp.displayName="MiniMap";var EC=(0,R.memo)(yp),Uv=e=>t=>e?`${Math.max(1/t.transform[2],1)}`:void 0,Yv={[mn.Line]:"right",[mn.Handle]:"bottom-right"};function Wv({nodeId:e,position:t,variant:n=mn.Handle,className:o,style:r=void 0,children:s,color:i,minWidth:a=10,minHeight:l=10,maxWidth:c=Number.MAX_VALUE,maxHeight:f=Number.MAX_VALUE,keepAspectRatio:h=!1,resizeDirection:d,autoScale:g=!0,shouldResize:b,onResizeStart:m,onResize:y,onResizeEnd:v}){let S=qf(),w=typeof e=="string"?e:S,x=Ce(),E=(0,R.useRef)(null),_=n===mn.Handle,A=ve((0,R.useCallback)(Uv(_&&g),[_,g]),Me),C=(0,R.useRef)(null),I=t??Yv[n];(0,R.useEffect)(()=>{if(!(!E.current||!w))return C.current||(C.current=Kd({domNode:E.current,nodeId:w,getStoreItems:()=>{let{nodeLookup:V,transform:K,snapGrid:F,snapToGrid:k,nodeOrigin:T,domNode:D}=x.getState();return{nodeLookup:V,transform:K,snapGrid:F,snapToGrid:k,nodeOrigin:T,paneDomNode:D}},onChange:(V,K)=>{let{triggerNodeChanges:F,nodeLookup:k,parentLookup:T,nodeOrigin:D}=x.getState(),O=[],L={x:V.x,y:V.y},H=k.get(w);if(H&&H.expandParent&&H.parentId){let q=H.origin??D,j=V.width??H.measured.width??0,X=V.height??H.measured.height??0,re={id:H.id,parentId:H.parentId,rect:{width:j,height:X,...Ml({x:V.x??H.position.x,y:V.y??H.position.y},{width:j,height:X},H.parentId,k,q)}},Q=Si([re],k,T,D);O.push(...Q),L.x=V.x?Math.max(q[0]*j,V.x):void 0,L.y=V.y?Math.max(q[1]*X,V.y):void 0}if(L.x!==void 0&&L.y!==void 0){let q={id:w,type:"position",position:{...L}};O.push(q)}if(V.width!==void 0&&V.height!==void 0){let j={id:w,type:"dimensions",resizing:!0,setAttributes:d?d==="horizontal"?"width":"height":!0,dimensions:{width:V.width,height:V.height}};O.push(j)}for(let q of K){let j={...q,type:"position"};O.push(j)}F(O)},onEnd:({width:V,height:K})=>{let F={id:w,type:"dimensions",resizing:!1,dimensions:{width:V,height:K}};x.getState().triggerNodeChanges([F])}})),C.current.update({controlPosition:I,boundaries:{minWidth:a,minHeight:l,maxWidth:c,maxHeight:f},keepAspectRatio:h,resizeDirection:d,onResizeStart:m,onResize:y,onResizeEnd:v,shouldResize:b}),()=>{C.current?.destroy()}},[I,a,l,c,f,h,m,y,v,b]);let Y=I.split("-");return(0,$.jsx)("div",{className:De(["react-flow__resize-control","nodrag",...Y,n,o]),ref:E,style:{...r,scale:A,...i&&{[_?"backgroundColor":"borderColor"]:i}},children:s})}var CC=(0,R.memo)(Wv);var bp=`/* this gets exported as style.css and can be used for the default theming */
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
`;var vp=`/* DSH Workflow Canvas \u2014 client styles. Colors come from DSH theme tokens (--dsw-alias-*). */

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
`;var xp=["start","end","answer","llm","template-transform","if-else","variable-assigner","code","http","agent","knowledge-retrieval"],kp=["equals","notEquals","contains","notContains","startsWith","endsWith","isEmpty","isNotEmpty","gt","lt","gte","lte"],Sp=["system","user","assistant"],Np=["llm","http","code","agent"],_p=["string","number","boolean","object","array[string]","array[number]","array[boolean]","array[object]","array[file]"],At={maxRetries:3,retryIntervalMs:1e3,backoffMultiplier:2,backoffMaxIntervalMs:1e4},Ep=["GET","POST","PUT","PATCH","DELETE","HEAD"],Zv="0.2.0";function Wl(e){if(Array.isArray(e.promptMessages)&&e.promptMessages.length>0)return e.promptMessages.map(o=>({role:o.role,text:o.text}));let t=[];typeof e.systemPrompt=="string"&&e.systemPrompt.trim()!==""&&t.push({role:"system",text:e.systemPrompt});let n=typeof e.prompt=="string"&&e.prompt.trim()!==""?e.prompt:"{{input}}";return t.push({role:"user",text:n}),t}function Cp(e){if(typeof e!="string"||e.trim()==="")return[];try{let t=JSON.parse(e);if(t===null||typeof t!="object"||Array.isArray(t))return[];let n=t.properties;return n===null||typeof n!="object"||Array.isArray(n)?[]:Object.keys(n).slice(0,50)}catch{return[]}}function Mp(){return{version:Zv,kind:"app",app:{mode:"workflow",name:"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:[{id:"start_1",type:"start",position:{x:70,y:190},data:{kind:"start",title:"\u5F00\u59CB",input:"\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E Dify \u4E0E DSH \u7684\u5173\u7CFB\u3002"}},{id:"llm_1",type:"llm",position:{x:390,y:170},data:{kind:"llm",title:"LLM",systemPrompt:"\u4F60\u662F\u4E00\u540D\u4E25\u8C28\u3001\u7B80\u6D01\u7684\u6280\u672F\u52A9\u624B\u3002",prompt:"\u8BF7\u56DE\u7B54\uFF1A{{input}}"}},{id:"end_1",type:"end",position:{x:720,y:190},data:{kind:"end",title:"\u7ED3\u675F"}}],edges:[{id:"edge-start-llm",source:"start_1",target:"llm_1",sourceHandle:"out",targetHandle:"in"},{id:"edge-llm-end",source:"llm_1",target:"end_1",sourceHandle:"out",targetHandle:"in"}]}}}}function Xl(e){return e==="llm"||e==="agent"?[{key:"text",type:"string",value:""}]:e==="http"?[{key:"text",type:"string",value:""},{key:"status",type:"number",value:"0"},{key:"headers",type:"object",value:"{}"}]:[]}var u=require("react/jsx-runtime"),Cr="workflowCanvas",Zl="workflow-canvas",Ap="application/workflow-canvas-node",Tp=JSON.stringify({type:"object",properties:{result:{type:"string",description:"Model result"}},required:["result"],additionalProperties:!1},null,2),Ip=Np,Jv=_p.filter(e=>e!=="array[file]");function Gl(e,t,n,o){let r=Number(e);return e.trim()===""||!Number.isFinite(r)?o:Math.min(n,Math.max(t,Math.round(r)))}function Qv(e,t,n,o){let r=Number(e);return e.trim()===""||!Number.isFinite(r)?o:Math.min(n,Math.max(t,r))}var Pp=(0,P.createContext)({}),Jl={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"\u4FDD\u5B58","toolbar.run":"\u8FD0\u884C","toolbar.stop":"\u505C\u6B62","toolbar.monitor":"\u76D1\u63A7","toolbar.knowledge":"\u77E5\u8BC6\u5E93","toolbar.reload":"\u91CD\u65B0\u52A0\u8F7D","toolbar.untitled":"\u65B0\u5DE5\u4F5C\u6D41","toolbar.dirty":"\u672A\u4FDD\u5B58","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.default":"\u9ED8\u8BA4\u6A21\u677F","toolbar.apps":"\u5DE5\u4F5C\u6D41","toolbar.new":"\u65B0\u5EFA","toolbar.duplicate":"\u590D\u5236","toolbar.duplicateConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u5C06\u590D\u5236\u5DF2\u4FDD\u5B58\u7248\u672C\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F","toolbar.delete":"\u5220\u9664","toolbar.undo":"\u64A4\u9500","toolbar.redo":"\u91CD\u505A","toolbar.deleteConfirm":"\u786E\u5B9A\u5220\u9664\u5F53\u524D\u5DE5\u4F5C\u6D41\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","toolbar.switchConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u5207\u6362\u5DE5\u4F5C\u6D41\uFF1F","toolbar.import":"\u5BFC\u5165 DSL","toolbar.export":"\u5BFC\u51FA DSL","toolbar.importConfirm":"\u5BFC\u5165 Dify DSL \u4F1A\u66FF\u6362\u5F53\u524D\u753B\u5E03\u5185\u5BB9\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5C06\u4E22\u5931\u3002","toolbar.imported":"\u5DF2\u5BFC\u5165 Dify DSL\uFF08\u5C1A\u672A\u4FDD\u5B58\uFF09","toolbar.exported":"\u5DF2\u5BFC\u51FA Dify DSL","toolbar.loading":"\u52A0\u8F7D\u4E2D\u2026","palette.title":"\u8282\u70B9","palette.start":"\u5F00\u59CB","palette.llm":"LLM","palette.agent":"Agent","palette.end":"\u7ED3\u675F","palette.answer":"\u56DE\u7B54","palette.startDesc":"\u5DE5\u4F5C\u6D41\u5165\u53E3\u4E0E\u7528\u6237\u8F93\u5165","palette.llmDesc":"\u8C03\u7528 DSH \u6A21\u578B","palette.endDesc":"\u8F93\u51FA\u6700\u7EC8\u7ED3\u679C","palette.answerDesc":"\u7EC8\u7AEF\u8F93\u51FA\u56DE\u7B54\u6587\u672C\uFF08Chatflow \u98CE\u683C\uFF09","palette.hint":"\u70B9\u51FB\u6216\u62D6\u62FD\u8282\u70B9\u5230\u753B\u5E03\uFF0C\u62D6\u62FD\u5706\u70B9\u8FDE\u7EBF\u3002\u9009\u4E2D\u8282\u70B9\u540E\u5728\u53F3\u4FA7\u7F16\u8F91\u3002","palette.clickHint":"\u70B9\u51FB\u6DFB\u52A0\u6216\u62D6\u62FD\u5230\u753B\u5E03","inspector.title":"\u8282\u70B9\u5C5E\u6027","inspector.empty":"\u9009\u62E9\u753B\u5E03\u4E0A\u7684\u8282\u70B9\u4EE5\u7F16\u8F91\u5C5E\u6027\u3002\u4E5F\u53EF\u4EE5\u7528 Backspace / Delete \u5220\u9664\u9009\u4E2D\u7684\u8282\u70B9\u6216\u8FDE\u7EBF\u3002","inspector.titleField":"\u8282\u70B9\u540D\u79F0","inspector.input":"\u7528\u6237\u8F93\u5165","inspector.systemPrompt":"System Prompt\uFF08\u53EF\u9009\uFF09","inspector.prompt":"Prompt \u6A21\u677F","inspector.promptHint":"\u4F7F\u7528 {{input}} \u5F15\u7528\u4E0A\u6E38\u8F93\u51FA\u7684\u6587\u672C\u3002","inspector.promptMessages":"\u63D0\u793A\u6D88\u606F","inspector.promptMessagesHint":"\u6BCF\u6761\u6D88\u606F\u90FD\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u7CFB\u7EDF\u6D88\u606F\u901A\u5E38\u653E\u5728\u6700\u524D\u9762\u3002","inspector.messageRole":"\u6D88\u606F\u89D2\u8272","inspector.roleSystem":"\u7CFB\u7EDF","inspector.roleUser":"\u7528\u6237","inspector.roleAssistant":"\u52A9\u624B","inspector.addMessage":"+ \u6DFB\u52A0\u6D88\u606F","inspector.addSystem":"+ \u7CFB\u7EDF","inspector.addUser":"+ \u7528\u6237","inspector.addAssistant":"+ \u52A9\u624B","inspector.moveMessageUp":"\u4E0A\u79FB","inspector.moveMessageDown":"\u4E0B\u79FB","inspector.removeMessage":"\u5220\u9664","inspector.model":"\u6A21\u578B","inspector.modelDefault":"DSH \u9ED8\u8BA4\u6A21\u578B","inspector.modelNone":"\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u6A21\u578B","inspector.endHint":"\u300C\u7ED3\u675F\u300D\u8282\u70B9\u4F1A\u628A\u4E0A\u6E38\u8F93\u51FA\u4F5C\u4E3A\u6700\u7EC8\u7ED3\u679C\u3002","inspector.answer":"\u56DE\u7B54\u5185\u5BB9","inspector.answerHint":"\u652F\u6301\u53D8\u91CF\uFF08\u5982 {{input}}\u3001{{#nodes.<id>.text#}}\uFF09\uFF1B\u300C\u56DE\u7B54\u300D\u662F\u7EC8\u7AEF\u8282\u70B9\uFF0C\u6CA1\u6709\u51FA\u7EBF\uFF1B\u53EF\u540C\u65F6\u5B58\u5728\u591A\u4E2A\u56DE\u7B54\u5206\u652F\u3002","inspector.delete":"\u5220\u9664\u8282\u70B9","inspector.runTo":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","inspector.runToHint":"\u4ECE\u300C\u5F00\u59CB\u300D\u6CBF\u5F53\u524D\u6709\u6548\u8DEF\u5F84\u6267\u884C\u5230\u672C\u8282\u70B9\uFF1B\u4E0D\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E5F\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","inspector.runSingle":"\u4EC5\u8FD0\u884C\u8282\u70B9","inspector.runSingleHint":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF0C\u4E0D\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF1B\u624B\u52A8\u63D0\u4F9B\u8F93\u5165\uFF0C\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","run.title":"\u8FD0\u884C\u7ED3\u679C","run.hint":"\u70B9\u51FB\u300C\u8FD0\u884C\u300D\u6267\u884C\u5DE5\u4F5C\u6D41\u3002","run.empty":"\uFF08\u6A21\u578B\u8FD4\u56DE\u4E3A\u7A7A\uFF09","run.clear":"\u6E05\u7A7A","run.history":"\u5386\u53F2","run.historyTitle":"\u8FD0\u884C\u5386\u53F2","run.historyView":"\u5386\u53F2\u8BB0\u5F55","run.historySuccess":"\u6210\u529F","run.historyFailed":"\u5931\u8D25","run.historyEmpty":"\u6682\u65E0\u8FD0\u884C\u5386\u53F2","run.historyStream":"\u6D41\u5F0F","run.clearHistory":"\u6E05\u7A7A\u5386\u53F2","run.clearHistoryConfirm":"\u786E\u5B9A\u6E05\u7A7A\u5F53\u524D\u5DE5\u4F5C\u6D41\u7684\u5168\u90E8\u8FD0\u884C\u5386\u53F2\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","run.backToResult":"\u8FD4\u56DE\u8FD0\u884C\u7ED3\u679C","run.previewOutput":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","run.previewHint":"\u4EC5\u6267\u884C\u5230\u8BE5\u8282\u70B9\uFF08\u672A\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","run.singleOutput":"\u4EC5\u8FD0\u884C\u8282\u70B9","run.singleHint":"\u4EC5\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF08\u672A\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","single.title":"\u4EC5\u8FD0\u884C\u8282\u70B9","single.desc":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF1B\u4E0D\u4F1A\u8FD0\u884C\u4E0A\u6E38\u6216\u4E0B\u6E38\u8282\u70B9\u3002","single.input":"\u8F93\u5165\uFF08\u4F5C\u4E3A\u8BE5\u8282\u70B9\u7684 input\uFF09","single.note":"\u4E0A\u6E38\u8282\u70B9\u8F93\u51FA\u4E0E\u53D8\u91CF\u4E0A\u4E0B\u6587\u4E3A\u7A7A\uFF1B\u5F15\u7528\u4E0A\u6E38\u8282\u70B9\u6216\u53D8\u91CF\u7684\u6A21\u677F\u53EF\u80FD\u62A5\u9519\u3002","single.run":"\u8FD0\u884C","single.cancel":"\u53D6\u6D88","run.stop":"\u505C\u6B62\u8FD0\u884C","run.cancelled":"\u8FD0\u884C\u5DF2\u53D6\u6D88","monitor.title":"\u8FD0\u884C\u76D1\u63A7","monitor.subtitle":"\u57FA\u4E8E\u4FDD\u7559\u7684\u8FD0\u884C\u5386\u53F2","monitor.retention":"\u6BCF\u5DE5\u4F5C\u6D41\u4FDD\u7559\u6700\u8FD1 20 \u6B21\u8FD0\u884C","monitor.refresh":"\u5237\u65B0","monitor.close":"\u5173\u95ED","monitor.loading":"\u6B63\u5728\u52A0\u8F7D\u76D1\u63A7\u6570\u636E\u2026","monitor.error":"\u76D1\u63A7\u6570\u636E\u52A0\u8F7D\u5931\u8D25","monitor.empty":"\u6682\u65E0\u8FD0\u884C\u6570\u636E","monitor.totalRuns":"\u603B\u8FD0\u884C\u6B21\u6570","monitor.successRate":"\u6210\u529F\u7387","monitor.avgDuration":"\u5E73\u5747\u8017\u65F6","monitor.totalTokens":"Token \u603B\u91CF","monitor.success":"\u6210\u529F","monitor.failed":"\u5931\u8D25","monitor.cancelled":"\u5DF2\u53D6\u6D88","monitor.appsWithRuns":"\u6709\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41","monitor.totalDuration":"\u603B\u8017\u65F6","monitor.inputTokens":"\u8F93\u5165","monitor.outputTokens":"\u8F93\u51FA","monitor.byWorkflow":"\u6309\u5DE5\u4F5C\u6D41","monitor.recentRuns":"\u6700\u8FD1\u8FD0\u884C","monitor.appColumn":"\u5DE5\u4F5C\u6D41","monitor.runs":"\u8FD0\u884C","monitor.rate":"\u6210\u529F\u7387","monitor.avg":"\u5E73\u5747\u8017\u65F6","monitor.tokens":"Token","monitor.lastRun":"\u6700\u8FD1\u8FD0\u884C","kb.title":"\u77E5\u8BC6\u5E93","kb.subtitle":"\u672C\u5730\u6587\u6863 \xB7 \u5206\u5757 \xB7 BM25 \u8BCD\u6CD5\u68C0\u7D22\uFF08v1\uFF09","kb.refresh":"\u5237\u65B0","kb.close":"\u5173\u95ED","kb.name":"\u540D\u79F0","kb.description":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","kb.create":"\u65B0\u5EFA\u77E5\u8BC6\u5E93","kb.empty":"\u8FD8\u6CA1\u6709\u77E5\u8BC6\u5E93\uFF0C\u5148\u521B\u5EFA\u4E00\u4E2A\u3002","kb.selectHint":"\u9009\u62E9\u5DE6\u4FA7\u7684\u77E5\u8BC6\u5E93\u67E5\u770B\u6587\u6863\u4E0E\u68C0\u7D22\u6D4B\u8BD5\u3002","kb.documents":"\u6587\u6863","kb.addDoc":"\u6DFB\u52A0\u6587\u6863","kb.docTitle":"\u6587\u6863\u6807\u9898\uFF08\u53EF\u9009\uFF09","kb.docText":"\u6587\u6863\u5185\u5BB9\uFF08\u7EAF\u6587\u672C\uFF09","kb.docTitlePlaceholder":"\u4F8B\u5982\uFF1A\u4EA7\u54C1\u8BF4\u660E","kb.docTextPlaceholder":"\u7C98\u8D34\u8981\u5165\u5E93\u7684\u7EAF\u6587\u672C\u5185\u5BB9\u2026","kb.docAdd":"\u6DFB\u52A0\u6587\u6863","kb.docDelete":"\u5220\u9664","kb.docDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u6587\u6863\uFF1F","kb.kbDelete":"\u5220\u9664\u77E5\u8BC6\u5E93","kb.kbDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u77E5\u8BC6\u5E93\u53CA\u5176\u5168\u90E8\u6587\u6863\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","kb.chunks":"\u5757","kb.noDocs":"\u6682\u65E0\u6587\u6863","kb.testTitle":"\u68C0\u7D22\u6D4B\u8BD5","kb.query":"\u67E5\u8BE2","kb.queryPlaceholder":"\u8F93\u5165\u8981\u68C0\u7D22\u7684\u95EE\u9898\u6216\u5173\u952E\u8BCD\u2026","kb.topK":"Top K","kb.search":"\u68C0\u7D22","kb.searching":"\u68C0\u7D22\u4E2D\u2026","kb.noHits":"\u6CA1\u6709\u547D\u4E2D\u7ED3\u679C","kb.score":"\u5F97\u5206","kb.totalChunks":"\u603B\u5757\u6570","kb.loading":"\u52A0\u8F7D\u4E2D\u2026","kb.nameRequired":"\u8BF7\u8F93\u5165\u77E5\u8BC6\u5E93\u540D\u79F0","kb.textRequired":"\u8BF7\u8F93\u5165\u6587\u6863\u5185\u5BB9","kb.queryRequired":"\u8BF7\u8F93\u5165\u67E5\u8BE2\u5185\u5BB9","kb.pickFile":"\u8BFB\u53D6\u6587\u672C\u6587\u4EF6","kb.pickFileHint":"\u652F\u6301 .txt / .md / .json / .csv / .log\uFF08\u2264300,000 \u5B57\u7B26\uFF09","kb.fileEmpty":"\u6587\u4EF6\u5185\u5BB9\u4E3A\u7A7A","kb.fileTooLarge":"\u6587\u4EF6\u8D85\u8FC7 300,000 \u5B57\u7B26\u4E0A\u9650","kb.fileReadFailed":"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25","run.step":"\u8282\u70B9","run.output":"\u6700\u7EC8\u8F93\u51FA","run.live":"\u5B9E\u65F6\u8F93\u51FA","run.liveWaiting":"\u7B49\u5F85\u6A21\u578B\u8F93\u51FA\u2026","run.reasoning":"\u63A8\u7406\u8FC7\u7A0B","run.nodeRunning":"\u6267\u884C\u4E2D\u2026","run.nodeDone":"\u5B8C\u6210","run.nodeError":"\u5F02\u5E38","run.retrying":"\u91CD\u8BD5\u4E2D","run.retries":"\u91CD\u8BD5","run.fallbackDefault":"\u9ED8\u8BA4\u503C","run.fallbackFailBranch":"\u5F02\u5E38\u5206\u652F","run.defaultInput":"\u8BF7\u8F93\u5165\u8981\u5904\u7406\u7684\u5185\u5BB9","run.confirmReload":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u91CD\u65B0\u52A0\u8F7D\uFF1F","status.loading":"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u2026","status.saved":"\u5DF2\u4FDD\u5B58","status.running":"\u6B63\u5728\u8FD0\u884C\u2026","status.runningTo":"\u6B63\u5728\u8FD0\u884C\u5230\u8282\u70B9","status.runningSingle":"\u6B63\u5728\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.done":"\u8FD0\u884C\u5B8C\u6210","status.ranTo":"\u5DF2\u8FD0\u884C\u5230\u8282\u70B9","status.ranSingle":"\u5DF2\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.dirty":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","palette.section.basic":"\u57FA\u7840","palette.section.model":"\u6A21\u578B","palette.section.logic":"\u903B\u8F91\u4E0E\u6570\u636E","palette.template":"\u6A21\u677F","palette.templateDesc":"\u62FC\u88C5\u6587\u672C\u4E0E\u53D8\u91CF","palette.ifElse":"\u6761\u4EF6\u5206\u652F","palette.ifElseDesc":"\u6309\u6761\u4EF6\u8D70 true / false \u5206\u652F","palette.assigner":"\u53D8\u91CF\u8D4B\u503C","palette.assignerDesc":"\u5199\u5165\u5DE5\u4F5C\u6D41\u53D8\u91CF\u4F9B\u4E0B\u6E38\u5F15\u7528","inspector.nodeId":"\u8282\u70B9 ID","inspector.template":"\u6A21\u677F","inspector.templateHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.text#}}\u3001{{#vars.<name>#}}\u3002","inspector.varHint":"\u53D8\u91CF\u5199\u6CD5\uFF1A{{input}} \u4E3A\u4E0A\u6E38\u8F93\u51FA\uFF1B{{#nodes.<id>.text#}} \u5F15\u7528\u8282\u70B9\u8F93\u51FA\uFF1B{{#vars.<name>#}} \u5F15\u7528\u53D8\u91CF\u3002","inspector.ifElseHint":"\u6761\u4EF6\u6210\u7ACB\u8D70 true \u51FA\u53E3\uFF0C\u5426\u5219\u8D70 false \u51FA\u53E3\u3002","inspector.logic":"\u6761\u4EF6\u7EC4\u5408","inspector.logicAnd":"\u5168\u90E8\u6EE1\u8DB3\uFF08AND\uFF09","inspector.logicOr":"\u4EFB\u4E00\u6EE1\u8DB3\uFF08OR\uFF09","inspector.condition":"\u6761\u4EF6","inspector.conditionLeft":"\u5DE6\u503C","inspector.conditionOperator":"\u6BD4\u8F83","inspector.conditionRight":"\u53F3\u503C","inspector.addCondition":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.remove":"\u5220\u9664","inspector.assignments":"\u53D8\u91CF\u8D4B\u503C","inspector.assignmentName":"\u53D8\u91CF\u540D","inspector.assignmentValue":"\u503C","inspector.addAssignment":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.assignerHint":"\u6309\u987A\u5E8F\u8D4B\u503C\uFF0C\u4E0B\u6E38\u53EF\u7528 {{#vars.<name>#}} \u8BFB\u53D6\u3002","operator.equals":"\u7B49\u4E8E","operator.notEquals":"\u4E0D\u7B49\u4E8E","operator.contains":"\u5305\u542B","operator.notContains":"\u4E0D\u5305\u542B","operator.startsWith":"\u5F00\u5934\u662F","operator.endsWith":"\u7ED3\u5C3E\u662F","operator.isEmpty":"\u4E3A\u7A7A","operator.isNotEmpty":"\u4E0D\u4E3A\u7A7A","operator.gt":"\u5927\u4E8E\uFF08\u6570\u5B57\uFF09","operator.lt":"\u5C0F\u4E8E\uFF08\u6570\u5B57\uFF09","operator.gte":"\u5927\u4E8E\u7B49\u4E8E","operator.lte":"\u5C0F\u4E8E\u7B49\u4E8E","run.variables":"\u53D8\u91CF","run.branchTrue":"true \u5206\u652F","run.branchFalse":"false \u5206\u652F","palette.section.code":"\u4EE3\u7801\u4E0E\u7F51\u7EDC","palette.code":"\u4EE3\u7801","palette.codeDesc":"\u8FD0\u884C Python / JavaScript \u7247\u6BB5","palette.http":"HTTP","palette.httpDesc":"\u53D1\u8D77\u53D7\u63A7 HTTP \u8BF7\u6C42","palette.agentDesc":"\u8FD0\u884C\u771F\u5B9E DSH Agent\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09","palette.section.knowledge":"\u77E5\u8BC6\u5E93","palette.knowledge":"\u77E5\u8BC6\u68C0\u7D22","palette.knowledgeDesc":"\u4ECE\u672C\u5730\u77E5\u8BC6\u5E93\u68C0\u7D22\u76F8\u5173\u6587\u6863\u5757","inspector.language":"\u8BED\u8A00","inspector.code":"\u4EE3\u7801","inspector.codeHint":"\u5B9A\u4E49 main(inputs) \u5E76\u8FD4\u56DE JSON \u53EF\u5E8F\u5217\u5316\u5BF9\u8C61\uFF1Binputs \u542B input\uFF08\u4E0A\u6E38\u6587\u672C\uFF09\u3001vars\uFF08\u5DE5\u4F5C\u6D41\u53D8\u91CF\uFF09\u3001nodes\uFF08\u5DF2\u6267\u884C\u8282\u70B9\u8F93\u51FA\uFF09\u3002","inspector.method":"\u65B9\u6CD5","inspector.url":"URL","inspector.headers":"Request Headers","inspector.headerName":"Header \u540D","inspector.headerValue":"\u503C","inspector.addHeader":"+ \u6DFB\u52A0 Header","inspector.body":"\u8BF7\u6C42\u4F53","inspector.timeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.httpHint":"URL / Header / Body \u652F\u6301\u53D8\u91CF\uFF1B\u4E0D\u8DDF\u968F\u91CD\u5B9A\u5411\uFF1B\u7981\u6B62\u8BBF\u95EE\u672C\u673A\u4E0E\u5185\u7F51\u5730\u5740\u3002","inspector.modelDefaultOption":"DSH \u9ED8\u8BA4\u6A21\u578B\uFF08\u8DDF\u968F\u8BBE\u7F6E\uFF09","inspector.modelOverrideHint":"\u7559\u7A7A\u5219\u4F7F\u7528 DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u9009\u62E9\u8282\u70B9\u7EA7\u6A21\u578B\u8986\u76D6\uFF0C\u5E76\u8BBE\u7F6E\u6E29\u5EA6\u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","inspector.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","inspector.maxTokens":"\u6700\u5927\u8F93\u51FA Token\uFF08\u53EF\u9009\uFF09","inspector.separateReasoning":"\u542F\u7528 <think> \u63A8\u7406\u6807\u7B7E\u5206\u79BB","inspector.separateReasoningHint":"\u5F00\u542F\u540E\uFF0C<think>\u2026</think> \u5185\u5BB9\u4ECE text \u79FB\u5165 reasoning_content\uFF1BDSH \u539F\u751F reasoning \u59CB\u7EC8\u5355\u72EC\u8F93\u51FA\u3002","inspector.llmParamsHint":"DSH LLM \u670D\u52A1\u5F53\u524D\u652F\u6301 temperature\u3001max_tokens\u3001reasoning_effort\uFF1Btop_p\u3001\u9891\u7387\u60E9\u7F5A\u3001\u5B58\u5728\u60E9\u7F5A\u3001stop \u76EE\u524D\u4E0D\u53EF\u7528\u3002","inspector.structuredOutput":"\u542F\u7528\u7ED3\u6784\u5316\u8F93\u51FA","inspector.structuredOutputHint":"DSH \u5F53\u524D\u6CA1\u6709\u539F\u751F response_format\uFF1A\u542F\u7528\u540E\u4F1A\u628A JSON Schema \u52A0\u5165\u63D0\u793A\u8BCD\uFF0C\u5E76\u5BF9\u6A21\u578B\u8F93\u51FA\u505A JSON \u89E3\u6790\u4E0E Schema \u6821\u9A8C\uFF1B\u4E0D\u7B26\u5408\u65F6\u8282\u70B9\u5931\u8D25\u3002","inspector.schemaFields":"\u5B57\u6BB5","inspector.schemaJson":"JSON Schema","inspector.schemaAi":"AI \u751F\u6210","inspector.schemaAiHint":"\u7528\u81EA\u7136\u8BED\u8A00\u63CF\u8FF0\u9700\u8981\u8F93\u51FA\u7684\u5B57\u6BB5\u3001\u7C7B\u578B\u548C\u5FC5\u586B\u9879\uFF0C\u7531\u5F53\u524D LLM \u8282\u70B9\u6A21\u578B\uFF08\u672A\u6307\u5B9A\u5219\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF09\u751F\u6210 JSON Schema\uFF1B\u751F\u6210\u7ED3\u679C\u4F1A\u66FF\u6362\u5F53\u524D Schema\u3002","inspector.schemaAiPlaceholder":"\u4F8B\u5982\uFF1A\u63D0\u53D6\u4EA7\u54C1\u8BC4\u8BBA\u7684\u60C5\u611F\uFF08positive/negative/neutral\uFF09\u3001\u7F6E\u4FE1\u5EA6 0\u20131 \u548C\u7B80\u77ED\u6458\u8981\u3002","inspector.schemaAiDescription":"Schema \u9700\u6C42\u63CF\u8FF0","inspector.schemaAiGenerate":"\u751F\u6210 JSON Schema","inspector.schemaAiGenerating":"\u751F\u6210\u4E2D\u2026","inspector.schemaAiDescriptionRequired":"\u8BF7\u5148\u63CF\u8FF0\u60F3\u8981\u8F93\u51FA\u7684\u5B57\u6BB5","inspector.schemaAiResultHint":"\u751F\u6210\u540E\u4F1A\u81EA\u52A8\u5207\u6362\u5230 JSON Schema \u9875\uFF0C\u53EF\u7EE7\u7EED\u4FEE\u6539\uFF1B\u4E5F\u53EF\u4EE5\u5207\u56DE\u300C\u5B57\u6BB5\u300D\u9875\u8C03\u6574\u9876\u5C42\u5B57\u6BB5\u3002","inspector.schemaAddField":"+ \u6DFB\u52A0\u5B57\u6BB5","inspector.schemaRemoveField":"\u5220\u9664","inspector.schemaFieldName":"\u5B57\u6BB5\u540D","inspector.schemaFieldType":"\u7C7B\u578B","inspector.schemaFieldDescription":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","inspector.schemaFieldRequired":"\u5FC5\u586B","inspector.schemaFieldEnumValues":"\u679A\u4E3E\u503C\uFF08\u9017\u53F7\u5206\u9694\uFF09","inspector.schemaEmpty":"\u5C1A\u672A\u914D\u7F6E Schema","inspector.schemaInvalidPrefix":"Schema \u4E0D\u5408\u6CD5\uFF1A","inspector.schemaMustObject":"Schema \u5FC5\u987B\u662F\u4E00\u4E2A JSON \u5BF9\u8C61","inspector.schemaFieldsUnsupported":"\u5F53\u524D Schema \u65E0\u6CD5\u7528\u5B57\u6BB5\u7F16\u8F91\u5668\u5C55\u793A\uFF08\u6839\u9700\u4E3A object \u4E14 properties \u4E3A\u5BF9\u8C61\uFF09\uFF0C\u8BF7\u5728 JSON Schema \u4E2D\u7F16\u8F91\u3002","inspector.structuredOutputResultHint":"\u8FD0\u884C\u6210\u529F\u540E\uFF0C\u6821\u9A8C\u540E\u7684 JSON \u4F5C\u4E3A text \u4E0E structured_output \u5B57\u6BB5\u8F93\u51FA\uFF1B\u9876\u5C42\u5B57\u6BB5\u53EF\u7528 {{#nodes.<id>.structured_output.<field>#}} \u5F15\u7528\u3002","inspector.errorHandling":"\u5F02\u5E38\u5904\u7406","inspector.errorHandlingHint":"\u91CD\u8BD5\u8017\u5C3D\u540E\u6309\u7B56\u7565\u7EE7\u7EED\uFF1B\u5F02\u5E38\u5206\u652F\u9700\u8981\u4ECE\u8282\u70B9\u4E0B\u65B9\u7684\u300C\u5F02\u5E38\u300D\u51FA\u53E3\u8FDE\u63A5\u5230\u5904\u7406\u8282\u70B9\u3002","inspector.retryOnFailure":"\u5931\u8D25\u65F6\u91CD\u8BD5","inspector.retryMax":"\u6700\u5927\u91CD\u8BD5\u6B21\u6570\uFF081\u201310\uFF09","inspector.retryInterval":"\u91CD\u8BD5\u95F4\u9694\uFF08\u6BEB\u79D2\uFF0C100\u20135000\uFF09","inspector.retryBackoff":"\u6307\u6570\u9000\u907F","inspector.retryBackoffHint":"\u5F00\u542F\u540E\u6BCF\u6B21\u91CD\u8BD5\u7684\u7B49\u5F85\u65F6\u95F4\u6309\u9000\u907F\u4E58\u6570\u9012\u589E\uFF0C\u5E76\u53D7\u6700\u5927\u95F4\u9694\u9650\u5236\uFF1B\u5173\u95ED\u65F6\u4F7F\u7528\u56FA\u5B9A\u95F4\u9694\u3002","inspector.retryMultiplier":"\u9000\u907F\u4E58\u6570\uFF081\u201310\uFF09","inspector.retryMaxInterval":"\u6700\u5927\u9000\u907F\u95F4\u9694\uFF08\u6BEB\u79D2\uFF09","inspector.retryHint":"\u4EC5\u7F51\u7EDC\u3001\u6A21\u578B\u670D\u52A1\u3001\u8D85\u65F6\u4E0E 5xx \u7B49\u77AC\u65F6\u5931\u8D25\u4F1A\u81EA\u52A8\u91CD\u8BD5\uFF1B\u53D6\u6D88\u548C\u786E\u5B9A\u6027\u914D\u7F6E\u9519\u8BEF\u4E0D\u91CD\u8BD5\u3002","inspector.errorStrategy":"\u5F02\u5E38\u5904\u7406\u7B56\u7565","inspector.errorStrategyNone":"\u4E2D\u65AD\u8FD0\u884C\uFF08\u9ED8\u8BA4\uFF09","inspector.errorStrategyDefault":"\u4F7F\u7528\u9ED8\u8BA4\u503C\u7EE7\u7EED","inspector.errorStrategyFailBranch":"\u8D70\u5F02\u5E38\u5206\u652F","inspector.defaultValues":"\u5931\u8D25\u65F6\u7684\u9ED8\u8BA4\u8F93\u51FA","inspector.defaultValuesHint":"\u4EC5\u7B56\u7565\u4E3A\u300C\u4F7F\u7528\u9ED8\u8BA4\u503C\u7EE7\u7EED\u300D\u65F6\u751F\u6548\uFF1Btext \u4F5C\u4E3A\u4E0B\u4E00\u8282\u70B9\u7684\u8F93\u5165\uFF0C\u5176\u5B83\u5B57\u6BB5\u901A\u8FC7 {{#nodes.<id>.<\u5B57\u6BB5>#}} \u5F15\u7528\u3002","inspector.defaultValueAdd":"+ \u6DFB\u52A0\u9ED8\u8BA4\u8F93\u51FA","inspector.defaultValueRemove":"\u5220\u9664","inspector.defaultValueKey":"\u8F93\u51FA\u5B57\u6BB5","inspector.defaultValueType":"\u7C7B\u578B","inspector.defaultValueValue":"\u9ED8\u8BA4\u503C","inspector.defaultValueKeyPlaceholder":"\u5B57\u6BB5\u540D","inspector.failBranchHint":"\u8BF7\u628A\u8282\u70B9\u4E0B\u65B9\u7684\u300C\u5F02\u5E38\u300D\u51FA\u53E3\u8FDE\u63A5\u5230\u5904\u7406\u8282\u70B9\u3002\u53D1\u751F\u5931\u8D25\u65F6\uFF0C\u8BE5\u8282\u70B9\u4F1A\u8F93\u51FA error_message\uFF08\u9519\u8BEF\u4FE1\u606F\uFF09\u548C error_type\uFF08\u9519\u8BEF\u4EE3\u7801\uFF09\uFF0C\u5E76\u6CBF\u5F02\u5E38\u5206\u652F\u7EE7\u7EED\u3002","inspector.defaultValueErrorsHint":"\u5931\u8D25\u65F6\u8FD8\u4F1A\u81EA\u52A8\u8F93\u51FA error_message \u4E0E error_type\uFF1B\u9ED8\u8BA4\u503C\u7684\u7C7B\u578B\u4FE1\u606F\u4F1A\u4FDD\u7559\u5728 Dify DSL \u4E2D\u3002","inspector.vars":"\u53EF\u7528\u53D8\u91CF","inspector.varInput":"\u4E0A\u6E38\u8F93\u51FA","inspector.varPrefix":"\u53D8\u91CF","inspector.copied":"\u5DF2\u590D\u5236\uFF1A","inspector.copyFailed":"\u590D\u5236\u5931\u8D25\uFF08\u526A\u8D34\u677F\u4E0D\u53EF\u7528\uFF09","inspector.copyVar":"\u70B9\u51FB\u590D\u5236\u5F15\u7528","inspector.agentTask":"\u4EFB\u52A1 / Prompt","inspector.agentTaskHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u4F1A\u4F5C\u4E3A\u7528\u6237\u6D88\u606F\u53D1\u9001\u7ED9 DSH Agent\u3002","inspector.agentPreset":"Agent Preset\uFF08\u53EF\u9009\uFF09","inspector.agentPresetHint":"\u7559\u7A7A\u4F7F\u7528\u90E8\u7F72\u9ED8\u8BA4\uFF08standard\uFF09\uFF1B\u4F8B\u5982 standard / minimal / ptc / cordis\uFF08\u4EE5\u672C\u673A preset \u4E3A\u51C6\uFF09\u3002","inspector.agentCwd":"\u5DE5\u4F5C\u76EE\u5F55\uFF08\u53EF\u9009\uFF09","inspector.agentCwdHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u5DE5\u4F5C\u76EE\u5F55\uFF1BAgent \u7684\u5DE5\u5177\u5C06\u5728\u6B64\u76EE\u5F55\u6267\u884C\u3002","inspector.agentTimeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.agentMaxSteps":"\u6700\u5927\u6B65\u6570\uFF08\u53EF\u9009\uFF0C\u8F6F\u4E0A\u9650\uFF09","inspector.agentModelNote":"Agent \u8282\u70B9\u652F\u6301\u8282\u70B9\u7EA7\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6\u8986\u76D6\uFF1B\u672A\u8BBE\u7F6E\u65F6\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\u3002","inspector.agentHint":"\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\u7B49\u5F85\uFF0C\u5728\u8D85\u65F6\u524D\u5230\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u3002","inspector.knowledgeBase":"\u77E5\u8BC6\u5E93","inspector.knowledgeNone":"\u672A\u9009\u62E9\u77E5\u8BC6\u5E93","inspector.knowledgeBaseHint":"\u9009\u62E9\u672C\u5730\u77E5\u8BC6\u5E93\uFF1B\u9700\u5148\u5728\u300C\u77E5\u8BC6\u5E93\u300D\u9762\u677F\u521B\u5EFA\u5E76\u6DFB\u52A0\u6587\u6863\u3002","inspector.knowledgeManage":"\u7BA1\u7406\u77E5\u8BC6\u5E93","inspector.knowledgeQuery":"\u67E5\u8BE2\u6A21\u677F","inspector.knowledgeQueryHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.knowledgeTopK":"Top K\uFF081\u201310\uFF09","inspector.knowledgeThreshold":"\u5F97\u5206\u9608\u503C\uFF08\u53EF\u9009\uFF09","inspector.knowledgeHint":"\u6309 [n] \u6807\u9898 (chunk, score) \u4E0E\u6B63\u6587\u683C\u5F0F\u5316\u68C0\u7D22\u7ED3\u679C\u4F5C\u4E3A\u8F93\u51FA\u6587\u672C\uFF1B\u65E0\u547D\u4E2D\u65F6\u8F93\u51FA\u4E3A\u7A7A\u3002\u4E5F\u53EF\u5728\u4E0B\u6E38\u5F15\u7528 sources / count \u5B57\u6BB5\u3002"},ex={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"Save","toolbar.run":"Run","toolbar.stop":"Stop","toolbar.monitor":"Monitor","toolbar.knowledge":"Knowledge","toolbar.reload":"Reload","toolbar.untitled":"New workflow","toolbar.dirty":"Unsaved","toolbar.saved":"Saved","toolbar.default":"Default template","toolbar.apps":"Workflows","toolbar.new":"New","toolbar.duplicate":"Duplicate","toolbar.duplicateConfirm":"There are unsaved changes; the saved version will be duplicated. Continue?","toolbar.delete":"Delete","toolbar.undo":"Undo","toolbar.redo":"Redo","toolbar.deleteConfirm":"Delete the current workflow? This cannot be undone.","toolbar.switchConfirm":"There are unsaved changes. Switch workflows anyway?","toolbar.import":"Import DSL","toolbar.export":"Export DSL","toolbar.importConfirm":"Importing a Dify DSL replaces the current canvas. Unsaved changes will be lost. Continue?","toolbar.imported":"Dify DSL imported (not saved yet)","toolbar.exported":"Dify DSL exported","toolbar.loading":"Loading\u2026","palette.title":"Nodes","palette.start":"Start","palette.llm":"LLM","palette.agent":"Agent","palette.end":"End","palette.answer":"Answer","palette.startDesc":"Workflow entry and user input","palette.llmDesc":"Call a DSH model","palette.endDesc":"Emit the final result","palette.answerDesc":"Terminal answer output (Chatflow style)","palette.hint":"Click or drag a node onto the canvas, then connect handles. Select a node to edit it on the right.","palette.clickHint":"Click to add or drag onto the canvas","inspector.title":"Node properties","inspector.empty":"Select a node to edit its properties. Backspace / Delete removes the selected node or edge.","inspector.titleField":"Node name","inspector.input":"User input","inspector.systemPrompt":"System prompt (optional)","inspector.prompt":"Prompt template","inspector.promptHint":"Use {{input}} for the upstream text.","inspector.promptMessages":"Prompt messages","inspector.promptMessagesHint":"Each message supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; system messages usually come first.","inspector.messageRole":"Message role","inspector.roleSystem":"System","inspector.roleUser":"User","inspector.roleAssistant":"Assistant","inspector.addMessage":"+ Add message","inspector.addSystem":"+ System","inspector.addUser":"+ User","inspector.addAssistant":"+ Assistant","inspector.moveMessageUp":"Move up","inspector.moveMessageDown":"Move down","inspector.removeMessage":"Remove","inspector.model":"Model","inspector.modelDefault":"DSH default model","inspector.modelNone":"No model available","inspector.endHint":"The End node emits the upstream output as the final result.","inspector.answer":"Answer","inspector.answerHint":"Supports variables (for example {{input}}, {{#nodes.<id>.text#}}); Answer is a terminal node with no outgoing edge. Multiple answer branches are allowed.","inspector.delete":"Delete node","inspector.runTo":"Run to this node","inspector.runToHint":"Execute from Start along the active path up to this node; later nodes are skipped and no run-history entry is written.","inspector.runSingle":"Run node only","inspector.runSingleHint":"Execute only this node (no upstream/downstream); provide input manually and no run-history entry is written.","run.title":"Run result","run.hint":"Click Run to execute the workflow.","run.empty":"(empty model response)","run.clear":"Clear","run.history":"History","run.historyTitle":"Run history","run.historyView":"History","run.historySuccess":"success","run.historyFailed":"failed","run.historyEmpty":"No runs recorded yet","run.historyStream":"stream","run.clearHistory":"Clear history","run.clearHistoryConfirm":"Clear all run history for this workflow? This cannot be undone.","run.backToResult":"Back to result","run.previewOutput":"Stopped at node","run.previewHint":"Executed only up to this node (later nodes skipped; no run-history entry)","run.singleOutput":"Node only","run.singleHint":"Executed only this node (no upstream/downstream; no run-history entry)","single.title":"Run node only","single.desc":"Only the selected node runs; upstream and downstream nodes are skipped.","single.input":"Input (passed as this node's input)","single.note":"Upstream outputs and variables are empty; templates referencing them may fail.","single.run":"Run","single.cancel":"Cancel","run.stop":"Stop run","run.cancelled":"Run cancelled","monitor.title":"Run monitoring","monitor.subtitle":"Based on retained run history","monitor.retention":"Most recent 20 runs per workflow","monitor.refresh":"Refresh","monitor.close":"Close","monitor.loading":"Loading monitoring data\u2026","monitor.error":"Failed to load monitoring data","monitor.empty":"No run data yet","monitor.totalRuns":"Total runs","monitor.successRate":"Success rate","monitor.avgDuration":"Avg duration","monitor.totalTokens":"Total tokens","monitor.success":"success","monitor.failed":"failed","monitor.cancelled":"cancelled","monitor.appsWithRuns":"workflows with runs","monitor.totalDuration":"total time","monitor.inputTokens":"in","monitor.outputTokens":"out","monitor.byWorkflow":"By workflow","monitor.recentRuns":"Recent runs","monitor.appColumn":"Workflow","monitor.runs":"Runs","monitor.rate":"Success","monitor.avg":"Avg","monitor.tokens":"Tokens","monitor.lastRun":"Last run","kb.title":"Knowledge base","kb.subtitle":"Local documents \xB7 chunking \xB7 BM25 lexical retrieval (v1)","kb.refresh":"Refresh","kb.close":"Close","kb.name":"Name","kb.description":"Description (optional)","kb.create":"Create knowledge base","kb.empty":"No knowledge bases yet. Create one first.","kb.selectHint":"Select a knowledge base on the left to manage documents and test retrieval.","kb.documents":"Documents","kb.addDoc":"Add document","kb.docTitle":"Document title (optional)","kb.docText":"Document text (plain text)","kb.docTitlePlaceholder":"e.g. Product notes","kb.docTextPlaceholder":"Paste plain text to ingest\u2026","kb.docAdd":"Add document","kb.docDelete":"Delete","kb.docDeleteConfirm":"Delete this document?","kb.kbDelete":"Delete knowledge base","kb.kbDeleteConfirm":"Delete this knowledge base and all its documents? This cannot be undone.","kb.chunks":"chunks","kb.noDocs":"No documents yet","kb.testTitle":"Retrieval test","kb.query":"Query","kb.queryPlaceholder":"Enter a question or keywords\u2026","kb.topK":"Top K","kb.search":"Search","kb.searching":"Searching\u2026","kb.noHits":"No hits","kb.score":"score","kb.totalChunks":"total chunks","kb.loading":"Loading\u2026","kb.nameRequired":"Enter a knowledge base name.","kb.textRequired":"Enter document text.","kb.queryRequired":"Enter a query.","kb.pickFile":"Read text file","kb.pickFileHint":"Supports .txt / .md / .json / .csv / .log (up to 300,000 chars)","kb.fileEmpty":"The file is empty.","kb.fileTooLarge":"The file exceeds the 300,000 character limit.","kb.fileReadFailed":"Failed to read the file.","run.step":"Node","run.output":"Final output","run.live":"Streaming","run.liveWaiting":"Waiting for model output\u2026","run.reasoning":"Reasoning","run.nodeRunning":"running\u2026","run.nodeDone":"done","run.nodeError":"error","run.retrying":"retrying","run.retries":"retries","run.fallbackDefault":"default value","run.fallbackFailBranch":"fail branch","run.defaultInput":"Enter the text to process","run.confirmReload":"There are unsaved changes. Reload anyway?","status.loading":"Loading workflow\u2026","status.saved":"Saved","status.running":"Running\u2026","status.runningTo":"Running to","status.runningSingle":"Running node only","status.done":"Run finished","status.ranTo":"Stopped at","status.ranSingle":"Ran node only","status.dirty":"Unsaved changes","palette.section.basic":"Basic","palette.section.model":"Model","palette.section.logic":"Logic & data","palette.template":"Template","palette.templateDesc":"Compose text and variables","palette.ifElse":"If / else","palette.ifElseDesc":"Route to true / false branches","palette.assigner":"Variable assigner","palette.assignerDesc":"Write workflow variables for downstream nodes","inspector.nodeId":"Node ID","inspector.template":"Template","inspector.templateHint":"Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}}.","inspector.varHint":"Variables: {{input}} is the upstream text; {{#nodes.<id>.text#}} reads a node output; {{#vars.<name>#}} reads a variable.","inspector.ifElseHint":"When the condition passes, the true outlet is used; otherwise the false outlet.","inspector.logic":"Combine conditions","inspector.logicAnd":"All must match (AND)","inspector.logicOr":"Any may match (OR)","inspector.condition":"Condition","inspector.conditionLeft":"Left value","inspector.conditionOperator":"Operator","inspector.conditionRight":"Right value","inspector.addCondition":"+ Add condition","inspector.remove":"Remove","inspector.assignments":"Variable assignments","inspector.assignmentName":"Variable name","inspector.assignmentValue":"Value","inspector.addAssignment":"+ Add variable","inspector.assignerHint":"Assignments run in order; downstream nodes read them with {{#vars.<name>#}}.","operator.equals":"equals","operator.notEquals":"does not equal","operator.contains":"contains","operator.notContains":"does not contain","operator.startsWith":"starts with","operator.endsWith":"ends with","operator.isEmpty":"is empty","operator.isNotEmpty":"is not empty","operator.gt":"greater than (number)","operator.lt":"less than (number)","operator.gte":"greater than or equal","operator.lte":"less than or equal","run.variables":"Variables","run.branchTrue":"true branch","run.branchFalse":"false branch","palette.section.code":"Code & network","palette.code":"Code","palette.codeDesc":"Run a Python / JavaScript snippet","palette.http":"HTTP","palette.httpDesc":"Make a guarded HTTP request","palette.agentDesc":"Run a real DSH agent with a tool loop","palette.section.knowledge":"Knowledge","palette.knowledge":"Knowledge retrieval","palette.knowledgeDesc":"Retrieve relevant chunks from a local knowledge base","inspector.language":"Language","inspector.code":"Code","inspector.codeHint":"Define main(inputs) returning a JSON-serializable value; inputs contains input, vars and nodes.","inspector.method":"Method","inspector.url":"URL","inspector.headers":"Request headers","inspector.headerName":"Header name","inspector.headerValue":"Value","inspector.addHeader":"+ Add header","inspector.body":"Request body","inspector.timeout":"Timeout (ms)","inspector.httpHint":"Variables work in URL, headers and body; redirects are not followed; private and loopback addresses are blocked.","inspector.modelDefaultOption":"DSH default model (follow settings)","inspector.modelOverrideHint":"Leave empty to use the current DSH default. You can override provider/model per node and set temperature and reasoning effort.","inspector.temperature":"Temperature (optional, 0\u20132)","inspector.reasoningEffort":"Reasoning effort (optional)","inspector.maxTokens":"Max output tokens (optional)","inspector.separateReasoning":"Separate <think> reasoning tags","inspector.separateReasoningHint":"When enabled, <think>\u2026</think> content moves from text into reasoning_content; native DSH reasoning is always streamed separately.","inspector.llmParamsHint":"The DSH LLM service currently accepts temperature, max_tokens and reasoning_effort; top_p, frequency penalty, presence penalty and stop are not available yet.","inspector.structuredOutput":"Enable structured output","inspector.structuredOutputHint":"DSH has no native response_format: when enabled, the JSON Schema is added to the prompt and the model output is parsed and validated. A non-conforming answer fails the node.","inspector.schemaFields":"Fields","inspector.schemaJson":"JSON Schema","inspector.schemaAi":"AI generate","inspector.schemaAiHint":"Describe the fields, types and required fields in natural language. The current LLM node model (or the DSH default) generates a JSON Schema; the result replaces the current Schema.","inspector.schemaAiPlaceholder":"e.g. Extract the review sentiment (positive/negative/neutral), a confidence score 0\u20131, and a short summary.","inspector.schemaAiDescription":"Schema description","inspector.schemaAiGenerate":"Generate JSON Schema","inspector.schemaAiGenerating":"Generating\u2026","inspector.schemaAiDescriptionRequired":"Describe the fields you want first.","inspector.schemaAiResultHint":"After generation the editor switches to the JSON Schema tab; you can keep editing there or switch back to Fields for top-level changes.","inspector.schemaAddField":"+ Add field","inspector.schemaRemoveField":"Remove","inspector.schemaFieldName":"Field name","inspector.schemaFieldType":"Type","inspector.schemaFieldDescription":"Description (optional)","inspector.schemaFieldRequired":"Required","inspector.schemaFieldEnumValues":"Enum values (comma-separated)","inspector.schemaEmpty":"Schema is empty","inspector.schemaInvalidPrefix":"Invalid schema: ","inspector.schemaMustObject":"Schema must be a JSON object","inspector.schemaFieldsUnsupported":"This schema cannot be shown in the field editor (root must be object with object properties); edit it in JSON Schema.","inspector.structuredOutputResultHint":"On success the validated JSON is output as text and structured_output; top-level fields are available as {{#nodes.<id>.structured_output.<field>#}}.","inspector.errorHandling":"Error handling","inspector.errorHandlingHint":'After retries are exhausted, continue with the configured strategy; a fail branch needs an edge from the "error" outlet below the node.',"inspector.retryOnFailure":"Retry on failure","inspector.retryMax":"Max retries (1\u201310)","inspector.retryInterval":"Retry interval (ms, 100\u20135000)","inspector.retryBackoff":"Exponential backoff","inspector.retryBackoffHint":"When enabled, the wait grows by the backoff multiplier and is capped by the max interval; otherwise a fixed interval is used.","inspector.retryMultiplier":"Backoff multiplier (1\u201310)","inspector.retryMaxInterval":"Max backoff interval (ms)","inspector.retryHint":"Only transient failures such as networks, model services, timeouts and 5xx responses are retried; cancellations and deterministic configuration errors are not.","inspector.errorStrategy":"Fallback strategy","inspector.errorStrategyNone":"Stop the run (default)","inspector.errorStrategyDefault":"Continue with default values","inspector.errorStrategyFailBranch":"Take the fail branch","inspector.defaultValues":"Default outputs on failure","inspector.defaultValuesHint":'Only used with "Continue with default values"; text becomes the next node input, other fields are referenced as {{#nodes.<id>.<field>#}}.',"inspector.defaultValueAdd":"+ Add default output","inspector.defaultValueRemove":"Remove","inspector.defaultValueKey":"Output field","inspector.defaultValueType":"Type","inspector.defaultValueValue":"Default value","inspector.defaultValueKeyPlaceholder":"Field name","inspector.failBranchHint":'Connect the "error" outlet below the node to an error handler. On failure the node exposes error_message and error_type, then continues along the fail branch.',"inspector.defaultValueErrorsHint":"On failure error_message and error_type are always added; default value types are preserved in Dify DSL.","inspector.vars":"Available variables","inspector.varInput":"upstream output","inspector.varPrefix":"variable","inspector.copied":"Copied: ","inspector.copyFailed":"Copy failed (clipboard unavailable)","inspector.copyVar":"Click to copy reference","inspector.agentTask":"Task / prompt","inspector.agentTaskHint":"Supports variables; sent as the user message to the DSH agent.","inspector.agentPreset":"Agent preset (optional)","inspector.agentPresetHint":"Empty uses the deployment default (standard); for example standard / minimal / ptc / cordis, as installed here.","inspector.agentCwd":"Working directory (optional)","inspector.agentCwdHint":"Empty uses the DSH default working directory; the agent runs tools there.","inspector.agentTimeout":"Timeout (ms)","inspector.agentMaxSteps":"Max steps (optional, soft cap)","inspector.agentModelNote":"Agent nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.","inspector.agentHint":"Creates a real DSH agent session with a tool loop. Tool calls that need approval stay paused until approved in that session or the timeout expires.","inspector.knowledgeBase":"Knowledge base","inspector.knowledgeNone":"No knowledge base selected","inspector.knowledgeBaseHint":"Select a local knowledge base; create one and add documents in the Knowledge panel first.","inspector.knowledgeManage":"Manage knowledge bases","inspector.knowledgeQuery":"Query template","inspector.knowledgeQueryHint":"Supports variables; defaults to {{input}}.","inspector.knowledgeTopK":"Top K (1\u201310)","inspector.knowledgeThreshold":"Score threshold (optional)","inspector.knowledgeHint":'Formats retrieved chunks as "[n] title (chunk, score)" plus text for the output; empty when nothing matches. Downstream nodes can also reference the sources and count fields.'},Le=class extends Error{constructor(n,o){super(n);Qi(this,"code");this.name="StudioApiError",this.code=o}};function Rp(e){let t=`/workflow-canvas/${e}`;if(typeof document>"u")return t;try{let n=new URL(document.baseURI);return n.protocol!=="http:"&&n.protocol!=="https:"?t:(n.pathname.endsWith("/")||(n.pathname+="/"),n.search="",n.hash="",new URL(`workflow-canvas/${e}`,n).pathname)}catch{return t}}async function Oe(e,t={},n=12e4){let o=new AbortController,r=setTimeout(()=>o.abort(),n);try{let s;try{s=await fetch(Rp(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:t}),signal:o.signal,credentials:"same-origin"})}catch(l){throw o.signal.aborted?new Le("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Le(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${l instanceof Error?l.message:String(l)}`,"CONNECTION")}let i;try{i=await s.json()}catch{throw new Le(`HTTP ${s.status}`,"PARSE")}let a=i!==null&&typeof i=="object"?i:{};if(!s.ok||a.ok===!1){let l=a.error!==null&&typeof a.error=="object"?a.error:{},c=typeof l.message=="string"?l.message:`HTTP ${s.status}`,f=typeof l.code=="string"?l.code:void 0;throw new Le(c,f)}if(!("value"in a))throw new Le("\u54CD\u5E94\u7F3A\u5C11 value","PARSE");return a.value}finally{clearTimeout(r)}}async function tx(e,t,n,o=6e5,r){let s=new AbortController,i=setTimeout(()=>s.abort(),o),a=()=>s.abort();r&&(r.aborted?s.abort():r.addEventListener("abort",a,{once:!0}));try{let l;try{l=await fetch(Rp(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:t}),signal:s.signal,credentials:"same-origin"})}catch(b){throw r?.aborted?new Le("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):s.signal.aborted?new Le("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Le(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${b instanceof Error?b.message:String(b)}`,"CONNECTION")}if(!l.ok){let b=`HTTP ${l.status}`,m;try{let y=await l.json();typeof y.error?.message=="string"&&(b=y.error.message),typeof y.error?.code=="string"&&(m=y.error.code)}catch{}throw new Le(b,m)}if(!(l.headers.get("content-type")??"").includes("ndjson")){let b="\u8FD0\u884C\u63A5\u53E3\u672A\u8FD4\u56DE\u4E8B\u4EF6\u6D41",m;try{let y=await l.json();typeof y.error?.message=="string"&&(b=y.error.message),typeof y.error?.code=="string"&&(m=y.error.code)}catch{}throw new Le(b,m??"PARSE")}if(!l.body)throw new Le("\u54CD\u5E94\u6CA1\u6709\u53EF\u8BFB\u6D41","PARSE");let f=l.body.getReader(),h=new TextDecoder,d="",g=b=>{let m=b.trim();if(m==="")return;let y;try{y=JSON.parse(m)}catch{throw new Le("\u4E8B\u4EF6\u6D41\u5305\u542B\u975E\u6CD5 JSON","PARSE")}if(y!==null&&typeof y=="object"&&y.type==="run-error"){let v=y.error;throw new Le(typeof v?.message=="string"?v.message:"\u8FD0\u884C\u5931\u8D25",typeof v?.code=="string"?v.code:"RUN_ERROR")}n(y)};for(;;){let{value:b,done:m}=await f.read();if(m)break;d+=h.decode(b,{stream:!0});let y=d.indexOf(`
`);for(;y>=0;){let v=d.slice(0,y);d=d.slice(y+1),g(v),y=d.indexOf(`
`)}}d+=h.decode(),d.trim()!==""&&g(d)}catch(l){throw r?.aborted?new Le("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):s.signal.aborted?new Le("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):l}finally{clearTimeout(i),r?.removeEventListener("abort",a)}}function Pi(e){try{let t=new Date(e);return Number.isNaN(t.getTime())?e:t.toDateString()===new Date().toDateString()?t.toLocaleTimeString():t.toLocaleString()}catch{return e}}function Ri(e){return!Number.isFinite(e)||e<0?"\u2014":e<1e3?`${Math.round(e)} ms`:`${(e/1e3).toFixed(e<1e4?2:1)} s`}function Dp(e){return e===null||!Number.isFinite(e)?"\u2014":`${(e*100).toFixed(1)}%`}function $i(e){return new Intl.NumberFormat().format(Number.isFinite(e)?e:0)}function Op(e){let n=(e.status==="success"?e.result?.output||e.input||"":e.error?.message??"").replace(/\s+/g," ").trim();return n.length>140?`${n.slice(0,140)}\u2026`:n}var nx={start:"var(--dsw-alias-state-success-primary, #3aa675)",end:"var(--dsw-alias-state-idle-primary, #8b93a7)",answer:"var(--dsw-alias-state-success-primary, #3aa675)",llm:"var(--dsw-alias-button-info-fill, #4d7cff)","template-transform":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","if-else":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-assigner":"var(--dsw-alias-state-success-primary, #3aa675)",code:"var(--dsw-alias-button-info-fill, #4d7cff)",http:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)",agent:"var(--dsw-alias-button-info-fill, #4d7cff)","knowledge-retrieval":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)"},ox={start:"START",end:"END",answer:"ANSWER",llm:"LLM","template-transform":"TPL","if-else":"IF","variable-assigner":"VAR",code:"CODE",http:"HTTP",agent:"AGENT","knowledge-retrieval":"KB"};function rx(e,t,n){let o=`node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,r;return e==="start"?r={kind:e,title:n.start,input:n.input}:e==="llm"?r={kind:e,title:n.llm,promptMessages:[{role:"user",text:"{{input}}"}]}:e==="template-transform"?r={kind:e,title:n.template,template:"{{input}}"}:e==="if-else"?r={kind:e,title:n.ifElse,logic:"and",conditions:[{left:"{{input}}",operator:"contains",right:""}]}:e==="variable-assigner"?r={kind:e,title:n.assigner,assignments:[{name:"var1",value:"{{input}}"}]}:e==="code"?r={kind:e,title:n.code,language:"python",code:`def main(inputs):
    return {"text": inputs.get("input", "")}
`}:e==="http"?r={kind:e,title:n.http,method:"GET",url:"https://example.com",headers:[],body:"",timeoutMs:3e4}:e==="agent"?r={kind:e,title:n.agent,prompt:"{{input}}",systemPrompt:"",presetId:"",cwd:"",timeoutMs:18e4}:e==="answer"?r={kind:e,title:n.answer,answer:"{{input}}"}:e==="knowledge-retrieval"?r={kind:e,title:n.knowledge,knowledgeBaseId:"",query:"{{input}}",topK:3,scoreThreshold:0}:r={kind:e,title:n.end},{id:o,type:e,position:t,data:r}}function sx(e){if(e.kind==="start")return e.input?.trim()||"\u2014";if(e.kind==="end")return"\u2014";if(e.kind==="answer")return e.answer?.trim()||"{{input}}";if(e.kind==="template-transform")return e.template?.trim()||"{{input}}";if(e.kind==="if-else"){let o=e.conditions??[],r=o[0],s=r?`${r.left} ${r.operator} ${r.right}`.trim():"";return`IF / ELSE \xB7 ${e.logic==="or"?"OR":"AND"}${o.length>1?` \xD7 ${o.length}`:""}${s?`
${s}`:""}`}if(e.kind==="variable-assigner"){let o=e.assignments??[];return o.length>0?o.map(r=>`${r.name} = ${r.value}`).join(`
`):"\u2014"}if(e.kind==="code"){let o=e.language==="javascript"?"JavaScript":"Python",r=(e.code??"").split(`
`).find(s=>s.trim()!=="")??"";return r?`${o} \xB7 ${r.trim()}`:o}if(e.kind==="http")return`${e.method??"GET"} ${e.url??""}`.trim();if(e.kind==="agent")return`Agent \xB7 ${e.presetId||"standard"}
${e.prompt?.trim()||"{{input}}"}`;if(e.kind==="llm"){let r=[...Wl(e)].reverse().find(i=>i.role==="user")?.text.trim()||"{{input}}",s=e.provider&&e.model?`${e.provider} / ${e.model}`:"";return s?`${s}
${r}`:r}if(e.kind==="knowledge-retrieval")return`\u77E5\u8BC6\u68C0\u7D22${e.knowledgeBaseId?"":"\uFF08\u672A\u9009\u62E9\u77E5\u8BC6\u5E93\uFF09"}
${e.query?.trim()||"{{input}}"}
Top K ${e.topK??3}`;let t=e.provider&&e.model?`${e.provider} / ${e.model}`:"",n=e.prompt?.trim()||"{{input}}";return t?`${t}
${n}`:n}var ix=["string","number","integer","boolean","object","array","enum"];function Mr(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function ax(e){if(Array.isArray(e.enum))return"enum";let t=e.type;return t==="number"||t==="integer"||t==="boolean"||t==="object"||t==="array"?t:t==="enum"?"enum":"string"}function zi(e){return e.map(t=>typeof t=="string"?t:JSON.stringify(t)).join(", ")}function lx(e){return e.split(",").map(t=>t.trim()).filter(t=>t!=="").map(t=>{try{return JSON.parse(t)}catch{return t}})}function cx(e){if(e.trim()==="")return{error:"empty"};let t;try{t=JSON.parse(e)}catch{return{error:"invalid"}}if(!Mr(t)||t.type!=="object")return{error:"invalid"};let n=t.properties===void 0?{}:t.properties;if(!Mr(n))return{error:"invalid"};let o=new Set(Array.isArray(t.required)?t.required.filter(s=>typeof s=="string"):[]),r=[];for(let[s,i]of Object.entries(n)){if(!Mr(i))return{error:"invalid"};let a=ax(i);r.push({name:s,type:a,description:typeof i.description=="string"?i.description:"",required:o.has(s),enumText:a==="enum"&&Array.isArray(i.enum)?zi(i.enum):"",raw:i})}return{root:t,fields:r}}function ux(e,t){let n={},o=[];for(let s of t)s.name!==""&&(n[s.name]=s.raw,s.required&&o.push(s.name));let r={...e,type:"object",properties:n,required:o};return JSON.stringify(r,null,2)}function dx(e,t){let n={...e};return t==="enum"?(delete n.type,delete n.properties,delete n.items,n.enum=Array.isArray(n.enum)&&n.enum.length>0?n.enum:["value"],n):(delete n.enum,n.type=t,t==="object"?(Mr(n.properties)||(n.properties={}),delete n.items):t==="array"?(Mr(n.items)||(n.items={type:"string"}),delete n.properties):(delete n.properties,delete n.items),n)}function fx({field:e,allNames:t,index:n,onRename:o,onTypeChange:r,onRequiredChange:s,onDescriptionChange:i,onEnumChange:a,onRemove:l,t:c}){let[f,h]=(0,P.useState)(e.name),[d,g]=(0,P.useState)(e.description),[b,m]=(0,P.useState)(e.enumText);(0,P.useEffect)(()=>{h(e.name)},[e.name]),(0,P.useEffect)(()=>{g(e.description)},[e.description]),(0,P.useEffect)(()=>{m(e.enumText)},[e.enumText]);let y=()=>{let x=f.trim();if(x===e.name){h(e.name);return}if(x===""||t.some(E=>E===x)){h(e.name);return}o(n,x)},v=()=>{let x=d.trim();x!==e.description&&i(n,x)},S=()=>{let x=lx(b);if(x.length===0){m(e.enumText);return}zi(x)!==e.enumText&&a(n,x)},w=x=>E=>{E.key==="Enter"&&(E.preventDefault(),x())};return(0,u.jsxs)("div",{className:"wfc-schema-row",children:[(0,u.jsxs)("div",{className:"wfc-schema-row-main",children:[(0,u.jsx)("input",{value:f,onChange:x=>h(x.target.value),onBlur:y,onKeyDown:w(y),placeholder:c("inspector.schemaFieldName"),"aria-label":c("inspector.schemaFieldName"),spellCheck:!1}),(0,u.jsx)("select",{value:e.type,onChange:x=>r(n,x.target.value),"aria-label":c("inspector.schemaFieldType"),children:ix.map(x=>(0,u.jsx)("option",{value:x,children:x},x))}),(0,u.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-schema-remove",onClick:()=>l(n),title:c("inspector.schemaRemoveField"),children:c("inspector.schemaRemoveField")})]}),(0,u.jsxs)("div",{className:"wfc-schema-row-sub",children:[(0,u.jsxs)("label",{className:"wfc-schema-required",children:[(0,u.jsx)("input",{type:"checkbox",checked:e.required,onChange:x=>s(n,x.target.checked)}),(0,u.jsx)("span",{children:c("inspector.schemaFieldRequired")})]}),(0,u.jsx)("input",{className:"wfc-schema-desc",value:d,onChange:x=>g(x.target.value),onBlur:v,onKeyDown:w(v),placeholder:c("inspector.schemaFieldDescription"),"aria-label":c("inspector.schemaFieldDescription"),spellCheck:!1})]}),e.type==="enum"&&(0,u.jsx)("input",{className:"wfc-schema-enum",value:b,onChange:x=>m(x.target.value),onBlur:S,onKeyDown:w(S),placeholder:c("inspector.schemaFieldEnumValues"),"aria-label":c("inspector.schemaFieldEnumValues"),spellCheck:!1})]})}function px({schemaText:e,onChange:t,t:n}){let o=(0,P.useMemo)(()=>cx(e),[e]);if(o.error==="empty")return(0,u.jsx)("p",{className:"wfc-schema-unsupported",children:n("inspector.schemaEmpty")});if(o.error!==void 0||!o.root||!o.fields)return(0,u.jsx)("p",{className:"wfc-schema-unsupported",children:n("inspector.schemaFieldsUnsupported")});let r=o.root,s=o.fields,i=s.map(m=>m.name),a=m=>{t(ux(r,m))},l=()=>{let m=s.length+1,y=`field${m}`;for(;i.includes(y);)m+=1,y=`field${m}`;a([...s,{name:y,type:"string",description:"",required:!1,enumText:"",raw:{type:"string"}}])},c=(m,y)=>{a(s.map((v,S)=>S===m?{...v,name:y}:v))},f=(m,y)=>{a(s.map((v,S)=>{if(S!==m)return v;let w=dx(v.raw,y);return{...v,type:y,raw:w,enumText:y==="enum"?zi(Array.isArray(w.enum)?w.enum:[]):""}}))},h=(m,y)=>{a(s.map((v,S)=>S===m?{...v,required:y}:v))},d=(m,y)=>{a(s.map((v,S)=>{if(S!==m)return v;let w={...v.raw};return y===""?delete w.description:w.description=y,{...v,description:y,raw:w}}))},g=(m,y)=>{a(s.map((v,S)=>{if(S!==m)return v;let w={...v.raw,enum:y};return{...v,raw:w,enumText:zi(y)}}))},b=m=>{a(s.filter((y,v)=>v!==m))};return(0,u.jsxs)("div",{className:"wfc-schema-editor",children:[s.map((m,y)=>(0,u.jsx)(fx,{field:m,allNames:i,index:y,onRename:c,onTypeChange:f,onRequiredChange:h,onDescriptionChange:d,onEnumChange:g,onRemove:b,t:n},m.name)),(0,u.jsx)("div",{className:"wfc-msg-add",children:(0,u.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:l,children:n("inspector.schemaAddField")})})]})}function Li(e){if(e==="true")return{stroke:"var(--dsw-alias-state-success-primary, #3aa675)"};if(e==="false")return{stroke:"var(--dsw-alias-state-error-primary, #e5604d)"};if(e==="fail-branch")return{stroke:"var(--dsw-alias-state-warning-primary, #e59a3a)",strokeDasharray:"6 4"}}function Hi(e,t,n){return{name:e,nodes:t.map(o=>({id:String(o.id),type:o.data.kind,position:{x:o.position?.x??0,y:o.position?.y??0},data:JSON.parse(JSON.stringify(o.data??{}))})),edges:n.map(o=>({id:String(o.id),source:String(o.source),target:String(o.target),sourceHandle:typeof o.sourceHandle=="string"?o.sourceHandle:null,targetHandle:typeof o.targetHandle=="string"?o.targetHandle:null}))}}function xo(e){return JSON.stringify(e)}function pt({id:e,data:t,selected:n}){let o=t,s=(0,P.useContext)(Pp)[e],i=nx[o.kind]??"var(--dsw-alias-state-idle-primary, #8b93a7)",a=ox[o.kind]??"NODE",l=sx(o);return(0,u.jsxs)("div",{className:`wfc-node wfc-node-${o.kind}${n?" is-selected":""}${s?` is-${s}`:""}`,style:{"--node-accent":i},children:[o.kind!=="start"&&(0,u.jsx)(Ft,{type:"target",position:te.Left,id:"in",className:"wfc-handle"}),(0,u.jsxs)("div",{className:"wfc-node-head",children:[(0,u.jsx)("span",{className:"wfc-node-badge",children:a}),(0,u.jsx)("span",{className:"wfc-node-title",children:o.title}),s&&(0,u.jsx)("span",{className:`wfc-node-runmark is-${s}`,"aria-hidden":"true",children:s==="done"?"\u2713":s==="error"?"!":""})]}),(0,u.jsx)("div",{className:"wfc-node-body",children:l}),o.kind==="if-else"&&(0,u.jsxs)("div",{className:"wfc-branch-labels","aria-hidden":"true",children:[(0,u.jsx)("span",{className:"wfc-branch-label is-true",children:"true"}),(0,u.jsx)("span",{className:"wfc-branch-label is-false",children:"false"})]}),o.kind==="if-else"?(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(Ft,{type:"source",position:te.Right,id:"true",className:"wfc-handle wfc-handle-true"}),(0,u.jsx)(Ft,{type:"source",position:te.Right,id:"false",className:"wfc-handle wfc-handle-false"})]}):o.kind!=="end"&&o.kind!=="answer"?(0,u.jsx)(Ft,{type:"source",position:te.Right,id:"out",className:"wfc-handle"}):null,o.errorStrategy==="fail-branch"&&o.kind!=="end"&&o.kind!=="answer"&&(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(Ft,{type:"source",position:te.Bottom,id:"fail-branch",className:"wfc-handle wfc-handle-error"}),(0,u.jsx)("span",{className:"wfc-fail-branch-label","aria-hidden":"true",children:"error"})]})]})}var $p={start:pt,llm:pt,end:pt,answer:pt,"template-transform":pt,"if-else":pt,"variable-assigner":pt,code:pt,http:pt,agent:pt,"knowledge-retrieval":pt};function hx(e){let[t,n]=(0,P.useState)(0);return(0,P.useEffect)(()=>{if(!(!e||typeof e.subscribe!="function"))return e.subscribe(()=>n(o=>o+1))},[e]),t}function Lp({locale:e}){let t=hx(e),n=(0,P.useCallback)(p=>{try{let N=e.bind(Cr)(p);if(typeof N=="string")return N}catch{}return p in Jl?Jl[p]:p},[e,t]),[o,r]=(0,P.useState)(""),[s,i]=(0,P.useState)([]),[a,l]=(0,P.useState)("default"),[c,f,h]=fp([]),[d,g,b]=pp([]),[m,y]=(0,P.useState)(null),[v,S]=(0,P.useState)(!1),[w,x]=(0,P.useState)(null),[E,_]=(0,P.useState)(!1),[A,C]=(0,P.useState)(null),[I,Y]=(0,P.useState)(null),[V,K]=(0,P.useState)([]),[F,k]=(0,P.useState)("fields"),[T,D]=(0,P.useState)(""),[O,L]=(0,P.useState)(!1),[H,q]=(0,P.useState)(null),j=(0,P.useRef)(m),[X,re]=(0,P.useState)(null),[Q,G]=(0,P.useState)(null),[ae,se]=(0,P.useState)(null),[z,Z]=(0,P.useState)(null),[de,le]=(0,P.useState)([]),[J,ne]=(0,P.useState)(!1),[fe,me]=(0,P.useState)(!1),[xe,Ae]=(0,P.useState)(null),[Ye,We]=(0,P.useState)(null),[it,Re]=(0,P.useState)({}),[Kt,at]=(0,P.useState)(!1),[ht,Ze]=(0,P.useState)(""),[tt,nt]=(0,P.useState)(!1),[Se,ko]=(0,P.useState)(null),[Rn,Ar]=(0,P.useState)(!1),[Tr,Ir]=(0,P.useState)(null),[So,No]=(0,P.useState)(!1),[$n,Bi]=(0,P.useState)([]),[Dr,Or]=(0,P.useState)(null),[Ne,Ln]=(0,P.useState)(null),[Pr,Rr]=(0,P.useState)(!1),[Vi,_o]=(0,P.useState)(!1),[$e,lt]=(0,P.useState)(null),[$r,_e]=(0,P.useState)(null),[Eo,Lr]=(0,P.useState)(""),[Co,Hr]=(0,P.useState)(""),[Mo,Ao]=(0,P.useState)(""),[To,Io]=(0,P.useState)(""),[Do,Fi]=(0,P.useState)(""),[Oo,zr]=(0,P.useState)(3),[mt,en]=(0,P.useState)(null),[Br,Vr]=(0,P.useState)([]),Fr=(0,P.useRef)(null),Kr=(0,P.useRef)(null),[Po,Ee]=(0,P.useState)(""),{fitView:Ro,screenToFlowPosition:Hn}=Er(),qr=(0,P.useRef)(null),wn=(0,P.useRef)(null),Tt=(0,P.useRef)({past:[],future:[],current:null}),Xe=(0,P.useRef)(null),[,yn]=(0,P.useState)(0),Ke=(0,P.useCallback)(p=>{let N=p.app?.name||"\u65B0\u5DE5\u4F5C\u6D41";r(N);let M=(p.workflow?.graph?.nodes??[]).map(W=>({id:W.id,type:W.type,position:W.position,data:{...W.data}})),B=(p.workflow?.graph?.edges??[]).map(W=>({id:W.id,source:W.source,target:W.target,sourceHandle:W.sourceHandle??"out",targetHandle:W.targetHandle??"in",...Li(W.sourceHandle)?{style:Li(W.sourceHandle)}:{}}));f(M),g(B),Xe.current!==null&&(window.clearTimeout(Xe.current),Xe.current=null),Tt.current={past:[],future:[],current:Hi(N,M,B)},yn(W=>W+1),y(null),se(null),Z(null),ne(!1),Ae(null),We(null),Re({}),G(null),window.setTimeout(()=>{try{Ro({padding:.25,duration:200})}catch{}},80)},[Ro,g,f]);(0,P.useEffect)(()=>{let p=!0;return x("load"),Ee(n("status.loading")),Oe("bootstrap",{},6e4).then(N=>{if(!p)return;Ke(N.workflow);let M=N.apps??[{id:N.activeId??N.appId??"default",name:N.workflow.app?.name||"\u65B0\u5DE5\u4F5C\u6D41",createdAt:null,updatedAt:N.savedAt}];i(M),l(N.activeId??N.appId??M[0]?.id??"default"),C(N.savedAt),Y(N.model),K(N.models??[]),re(N.warning??null),_(!1),S(!0),Ee("")}).catch(N=>{p&&(Ke(Mp()),i([{id:"default",name:n("toolbar.untitled"),createdAt:null,updatedAt:null}]),l("default"),K([]),S(!0),G(N instanceof Error?N.message:String(N)),Ee(""))}).finally(()=>{p&&x(null)}),()=>{p=!1}},[]);let Te=(0,P.useCallback)(()=>_(!0),[]),jr=(0,P.useCallback)(p=>{h(p),p.some(N=>N?.type==="position"||N?.type==="add"||N?.type==="remove"||N?.type==="replace")&&Te()},[Te,h]),Ki=(0,P.useCallback)(p=>{b(p),p.some(N=>N?.type==="add"||N?.type==="remove"||N?.type==="replace")&&Te()},[Te,b]),qi=(0,P.useCallback)(p=>{let N=Li(p.sourceHandle);g(M=>jl({...p,id:`edge_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,sourceHandle:p.sourceHandle??"out",targetHandle:p.targetHandle??"in",...N?{style:N}:{}},M)),Te()},[Te,g]),zn=(0,P.useCallback)((p,N)=>{let M=rx(p,N,{start:n("palette.start"),llm:n("palette.llm"),end:n("palette.end"),answer:n("palette.answer"),template:n("palette.template"),ifElse:n("palette.ifElse"),assigner:n("palette.assigner"),code:n("palette.code"),http:n("palette.http"),agent:n("palette.agent"),knowledge:n("palette.knowledge"),input:n("run.defaultInput")});f(B=>[...B,M]),y(M.id),Te()},[Te,f,n]),ji=(0,P.useCallback)(p=>{p.preventDefault();let N=p.dataTransfer.getData(Ap);if(!xp.includes(N))return;let M=Hn({x:p.clientX,y:p.clientY});zn(N,{x:M.x-100,y:M.y-36})},[zn,Hn]),Ur=(0,P.useCallback)(p=>{let M=document.querySelector(".wfc-canvas")?.getBoundingClientRect(),B=M?Hn({x:M.left+M.width/2,y:M.top+M.height/2}):{x:240,y:200};zn(p,{x:B.x-110+Math.round((Math.random()-.5)*40),y:B.y-40+Math.round((Math.random()-.5)*30)})},[zn,Hn]),Ui=(0,P.useCallback)(p=>{p.preventDefault(),p.dataTransfer.dropEffect="move"},[]),Ve=(0,P.useMemo)(()=>m===null?null:c.find(p=>p.id===m)??null,[c,m]),U=Ve?Ve.data:null,Yr=(0,P.useCallback)(async p=>{try{await navigator.clipboard.writeText(p),Ee(`${n("inspector.copied")}${p}`)}catch{G(n("inspector.copyFailed"))}},[n]),$o=(0,P.useMemo)(()=>{if(!U)return[];if(!["llm","template-transform","if-else","variable-assigner","http","agent","answer","knowledge-retrieval"].includes(U.kind))return[];let N=[{ref:"{{input}}",label:n("inspector.varInput")}];for(let M of c){if(M.id===m)continue;let B=M.data;if(B.kind==="end"||B.kind==="answer")continue;let W=B.title||String(M.id);if(N.push({ref:`{{#nodes.${M.id}.text#}}`,label:`${W} \xB7 text`}),B.kind==="start"&&N.push({ref:`{{#nodes.${M.id}.input#}}`,label:`${W} \xB7 input`}),B.kind==="if-else"&&N.push({ref:`{{#nodes.${M.id}.result#}}`,label:`${W} \xB7 result`}),B.kind==="http"&&N.push({ref:`{{#nodes.${M.id}.status#}}`,label:`${W} \xB7 status`}),B.kind==="llm"&&N.push({ref:`{{#nodes.${M.id}.reasoning_content#}}`,label:`${W} \xB7 reasoning_content`}),B.kind==="llm"&&B.structuredOutputEnabled===!0){N.push({ref:`{{#nodes.${M.id}.structured_output#}}`,label:`${W} \xB7 structured_output`});for(let ie of Cp(B.structuredOutputSchema))N.push({ref:`{{#nodes.${M.id}.structured_output.${ie}#}}`,label:`${W} \xB7 structured_output.${ie}`})}if(Ip.includes(B.kind)&&B.errorStrategy&&(N.push({ref:`{{#nodes.${M.id}.error_type#}}`,label:`${W} \xB7 error_type`}),N.push({ref:`{{#nodes.${M.id}.error_message#}}`,label:`${W} \xB7 error_message`})),B.kind==="knowledge-retrieval"&&(N.push({ref:`{{#nodes.${M.id}.count#}}`,label:`${W} \xB7 count`}),N.push({ref:`{{#nodes.${M.id}.sources#}}`,label:`${W} \xB7 sources`})),B.kind==="variable-assigner")for(let ie of B.assignments??[])N.push({ref:`{{#vars.${ie.name}#}}`,label:`${n("inspector.varPrefix")} ${ie.name}`})}return N},[c,U,m,n]),Lo=z?[...z.nodes].reverse().find(p=>p.status==="running")??null:null,Wr=z?z.nodes.map(p=>z.tokens[p.nodeId]??"").join(""):"",Xr=z?z.nodes.map(p=>z.reasoning[p.nodeId]??"").join(""):"",Bn=()=>{if(!U)return null;let p=U.provider&&U.model?`${U.provider}\0${U.model}`:"",N=new Map;for(let B of V){let W=N.get(B.provider)??[];W.push(B),N.set(B.provider,W)}let M=V.some(B=>B.provider===U.provider&&B.model===U.model);return(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.model")}),(0,u.jsxs)("select",{value:p,onChange:B=>{let W=B.target.value;if(W===""){pe({provider:void 0,model:void 0});return}let[ie,...be]=W.split("\0");pe({provider:ie,model:be.join("\0")})},children:[(0,u.jsx)("option",{value:"",children:n("inspector.modelDefaultOption")}),U.provider&&U.model&&!M&&(0,u.jsxs)("option",{value:p,children:[U.provider," / ",U.model]}),Array.from(N.entries()).map(([B,W])=>(0,u.jsx)("optgroup",{label:B,children:W.map(ie=>(0,u.jsx)("option",{value:`${ie.provider}\0${ie.model}`,children:ie.name&&ie.name!==ie.model?`${ie.name} (${ie.model})`:ie.model},`${ie.provider}\0${ie.model}`))},B))]}),(0,u.jsx)("small",{children:n("inspector.modelOverrideHint")})]})},pe=(0,P.useCallback)(p=>{m!==null&&(f(N=>N.map(M=>M.id===m?{...M,data:{...M.data,...p}}:M)),Te())},[Te,m,f]),Yi=(0,P.useCallback)(p=>{pe({promptMessages:p,systemPrompt:void 0,prompt:void 0})},[pe]),Gr=p=>n(p==="system"?"inspector.roleSystem":p==="assistant"?"inspector.roleAssistant":"inspector.roleUser"),zp=()=>{if(!U||U.kind!=="llm")return null;let p=Wl(U),N=be=>Yi(be),M=be=>{N([...p,{role:be,text:""}])},B=(be,oe)=>{N(p.map((ce,ue)=>ue===be?{...ce,...oe}:ce))},W=be=>{p.length<=1||N(p.filter((oe,ce)=>ce!==be))},ie=(be,oe)=>{let ce=be+oe;if(ce<0||ce>=p.length)return;let ue=[...p],[ze]=ue.splice(be,1);ue.splice(ce,0,ze),N(ue)};return(0,u.jsxs)("div",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.promptMessages")}),(0,u.jsx)("div",{className:"wfc-msg-list",children:p.map((be,oe)=>(0,u.jsxs)("div",{className:"wfc-msg",children:[(0,u.jsxs)("div",{className:"wfc-msg-head",children:[(0,u.jsx)("select",{className:"wfc-msg-role",value:be.role,"aria-label":n("inspector.messageRole"),onChange:ce=>B(oe,{role:ce.target.value}),children:Sp.map(ce=>(0,u.jsx)("option",{value:ce,children:Gr(ce)},ce))}),(0,u.jsxs)("span",{className:"wfc-msg-actions",children:[(0,u.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>ie(oe,-1),disabled:oe===0,"aria-label":n("inspector.moveMessageUp"),title:n("inspector.moveMessageUp"),children:"\u2191"}),(0,u.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>ie(oe,1),disabled:oe===p.length-1,"aria-label":n("inspector.moveMessageDown"),title:n("inspector.moveMessageDown"),children:"\u2193"}),(0,u.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>W(oe),disabled:p.length<=1,title:n("inspector.removeMessage"),children:n("inspector.removeMessage")})]})]}),(0,u.jsx)("textarea",{value:be.text,onChange:ce=>B(oe,{text:ce.target.value}),rows:be.role==="system"?3:4,placeholder:be.role==="assistant"?n("inspector.roleAssistant"):"{{input}}"})]},oe))}),(0,u.jsxs)("div",{className:"wfc-msg-add",children:[(0,u.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>M("system"),children:n("inspector.addSystem")}),(0,u.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>M("user"),children:n("inspector.addUser")}),(0,u.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>M("assistant"),children:n("inspector.addAssistant")})]}),(0,u.jsx)("small",{children:n("inspector.promptMessagesHint")})]})},Bp=async()=>{if(!U||U.kind!=="llm"||m===null)return;let p=T.trim();if(p===""){q(n("inspector.schemaAiDescriptionRequired"));return}let N=m,M=U;L(!0),q(null);try{let B=await Oe("generate-schema",{description:p,...M.provider?{provider:M.provider}:{},...M.model?{model:M.model}:{},...M.reasoningEffort?{reasoningEffort:M.reasoningEffort}:{},...typeof M.temperature=="number"?{temperature:M.temperature}:{},...typeof M.maxTokens=="number"?{maxTokens:M.maxTokens}:{}},18e4);if(typeof B.schema!="string"||B.schema.trim()==="")throw new Le("AI \u672A\u8FD4\u56DE JSON Schema","LLM_SCHEMA_GENERATION_FAILED");f(W=>W.map(ie=>ie.id===N?{...ie,data:{...ie.data,structuredOutputSchema:B.schema}}:ie)),Te(),j.current===N&&(k("json"),q(null))}catch(B){j.current===N&&q(ge(B))}finally{j.current===N&&L(!1)}},Vp=()=>{if(!U||U.kind!=="llm")return null;let p=U.structuredOutputEnabled===!0,N=U.structuredOutputSchema??"",M=null;if(N.trim()==="")M=n("inspector.schemaEmpty");else try{let B=JSON.parse(N);(B===null||typeof B!="object"||Array.isArray(B))&&(M=n("inspector.schemaMustObject"))}catch(B){M=`${n("inspector.schemaInvalidPrefix")}${B instanceof Error?B.message:String(B)}`}return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,u.jsx)("input",{type:"checkbox",checked:p,onChange:B=>{let W=B.target.checked;pe({structuredOutputEnabled:W?!0:void 0,...W&&N.trim()===""?{structuredOutputSchema:Tp}:{}}),W&&k("fields")}}),(0,u.jsx)("span",{children:n("inspector.structuredOutput")})]}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.structuredOutputHint")}),p&&(0,u.jsxs)("div",{className:"wfc-field",children:[(0,u.jsxs)("div",{className:"wfc-schema-tabs",role:"tablist","aria-label":n("inspector.structuredOutput"),children:[(0,u.jsx)("button",{type:"button",role:"tab","aria-selected":F==="fields",className:`wfc-btn is-ghost ${F==="fields"?"is-active":""}`,onClick:()=>k("fields"),children:n("inspector.schemaFields")}),(0,u.jsx)("button",{type:"button",role:"tab","aria-selected":F==="json",className:`wfc-btn is-ghost ${F==="json"?"is-active":""}`,onClick:()=>k("json"),children:n("inspector.schemaJson")}),(0,u.jsx)("button",{type:"button",role:"tab","aria-selected":F==="ai",className:`wfc-btn is-ghost ${F==="ai"?"is-active":""}`,onClick:()=>k("ai"),children:n("inspector.schemaAi")})]}),F==="fields"?(0,u.jsx)(px,{schemaText:N,onChange:B=>pe({structuredOutputSchema:B}),t:n}):F==="json"?(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)("textarea",{className:"wfc-code-input",value:N,onChange:B=>pe({structuredOutputSchema:B.target.value}),rows:12,spellCheck:!1,placeholder:Tp}),M!==null&&(0,u.jsx)("p",{className:"wfc-schema-error",children:M})]}):(0,u.jsxs)("div",{className:"wfc-schema-ai",children:[(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.schemaAiHint")}),(0,u.jsx)("textarea",{value:T,onChange:B=>D(B.target.value),rows:4,placeholder:n("inspector.schemaAiPlaceholder"),"aria-label":n("inspector.schemaAiDescription")}),H!==null&&(0,u.jsx)("p",{className:"wfc-schema-error",children:H}),(0,u.jsx)("div",{className:"wfc-msg-add",children:(0,u.jsx)("button",{type:"button",className:"wfc-btn",disabled:O||T.trim()==="",onClick:()=>{Bp()},children:n(O?"inspector.schemaAiGenerating":"inspector.schemaAiGenerate")})}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.schemaAiResultHint")})]}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.structuredOutputResultHint")})]})]})},Fp=p=>{if(!U||m===null)return;let N=()=>{g(M=>M.filter(B=>!(B.source===m&&B.sourceHandle==="fail-branch")))};if(p==="none"){N(),pe({errorStrategy:void 0,defaultValues:void 0});return}if(p==="default-value"){N();let M=U.defaultValues,B=M&&M.length>0?M:Xl(U.kind);pe({errorStrategy:"default-value",defaultValues:B});return}pe({errorStrategy:"fail-branch",defaultValues:void 0})},Ho=p=>{if(!U)return;let N=U.retryConfig??{enabled:!1,maxRetries:At.maxRetries,retryIntervalMs:At.retryIntervalMs};pe({retryConfig:{...N,...p}})},Kp=()=>{if(!U||!Ip.includes(U.kind))return null;let p=U.retryConfig,N=p?.enabled===!0,M=p?.exponentialBackoff,B=U.errorStrategy??"none",W=U.defaultValues,ie=W&&W.length>0?W:B==="default-value"?Xl(U.kind):[],be=ue=>pe({defaultValues:ue}),oe=(ue,ze)=>{be(ie.map((Fe,Zi)=>Zi===ue?{...Fe,...ze}:Fe))},ce=ue=>{Ho({exponentialBackoff:{enabled:M?.enabled??!0,multiplier:M?.multiplier??At.backoffMultiplier,maxIntervalMs:M?.maxIntervalMs??At.backoffMaxIntervalMs,...ue}})};return(0,u.jsxs)("div",{className:"wfc-error-editor",children:[(0,u.jsx)("div",{className:"wfc-error-title",children:n("inspector.errorHandling")}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.retryHint")}),(0,u.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,u.jsx)("input",{type:"checkbox",checked:N,onChange:ue=>{let ze=ue.target.checked;Ho(ze?{enabled:!0,maxRetries:p?.maxRetries??At.maxRetries,retryIntervalMs:p?.retryIntervalMs??At.retryIntervalMs,...M?{exponentialBackoff:M}:{}}:{enabled:!1})}}),(0,u.jsx)("span",{children:n("inspector.retryOnFailure")})]}),N&&(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("div",{className:"wfc-error-grid",children:[(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.retryMax")}),(0,u.jsx)("input",{type:"number",min:1,max:10,step:1,value:p?.maxRetries??At.maxRetries,onChange:ue=>Ho({maxRetries:Gl(ue.target.value,1,10,p?.maxRetries??At.maxRetries)})})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.retryInterval")}),(0,u.jsx)("input",{type:"number",min:100,max:5e3,step:100,value:p?.retryIntervalMs??At.retryIntervalMs,onChange:ue=>Ho({retryIntervalMs:Gl(ue.target.value,100,5e3,p?.retryIntervalMs??At.retryIntervalMs)})})]})]}),(0,u.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,u.jsx)("input",{type:"checkbox",checked:M?.enabled===!0,onChange:ue=>ce({enabled:ue.target.checked})}),(0,u.jsx)("span",{children:n("inspector.retryBackoff")})]}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.retryBackoffHint")}),M?.enabled===!0&&(0,u.jsxs)("div",{className:"wfc-error-grid",children:[(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.retryMultiplier")}),(0,u.jsx)("input",{type:"number",min:1,max:10,step:.1,value:M.multiplier,onChange:ue=>ce({multiplier:Qv(ue.target.value,1,10,M.multiplier)})})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.retryMaxInterval")}),(0,u.jsx)("input",{type:"number",min:100,max:6e5,step:100,value:M.maxIntervalMs,onChange:ue=>ce({maxIntervalMs:Gl(ue.target.value,100,6e5,M.maxIntervalMs)})})]})]})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.errorStrategy")}),(0,u.jsxs)("select",{value:B,onChange:ue=>Fp(ue.target.value),children:[(0,u.jsx)("option",{value:"none",children:n("inspector.errorStrategyNone")}),(0,u.jsx)("option",{value:"default-value",children:n("inspector.errorStrategyDefault")}),(0,u.jsx)("option",{value:"fail-branch",children:n("inspector.errorStrategyFailBranch")})]})]}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.errorHandlingHint")}),B==="fail-branch"&&(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.failBranchHint")}),B==="default-value"&&(0,u.jsxs)("div",{className:"wfc-error-defaults",children:[(0,u.jsx)("div",{className:"wfc-error-subtitle",children:n("inspector.defaultValues")}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.defaultValuesHint")}),ie.map((ue,ze)=>(0,u.jsxs)("div",{className:"wfc-error-default-row",children:[U.kind==="code"?(0,u.jsx)("input",{value:ue.key,placeholder:n("inspector.defaultValueKeyPlaceholder"),"aria-label":n("inspector.defaultValueKey"),onChange:Fe=>oe(ze,{key:Fe.target.value.slice(0,80)})}):(0,u.jsx)("span",{className:"wfc-error-default-key",children:ue.key}),U.kind==="code"?(0,u.jsx)("select",{value:ue.type,"aria-label":n("inspector.defaultValueType"),onChange:Fe=>oe(ze,{type:Fe.target.value}),children:Jv.map(Fe=>(0,u.jsx)("option",{value:Fe,children:Fe},Fe))}):(0,u.jsx)("span",{className:"wfc-error-default-type",children:ue.type}),(0,u.jsx)("input",{value:ue.value,"aria-label":`${n("inspector.defaultValueValue")} ${ue.key}`,onChange:Fe=>oe(ze,{value:Fe.target.value.slice(0,2e4)})}),U.kind==="code"&&(0,u.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-error-default-remove",onClick:()=>be(ie.filter((Fe,Zi)=>Zi!==ze)),children:n("inspector.defaultValueRemove")})]},`${ue.key}-${ze}`)),U.kind==="code"&&(0,u.jsx)("div",{className:"wfc-msg-add",children:(0,u.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>be([...ie,{key:"",type:"string",value:""}]),children:n("inspector.defaultValueAdd")})}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.defaultValueErrorsHint")})]})]})},zo=(0,P.useCallback)(p=>{m!==null&&(f(N=>N.map(M=>{if(M.id!==m)return M;let B=M.data;return{...M,data:{...M.data,conditions:p([...B.conditions??[]])}}})),Te())},[Te,m,f]),Zr=(0,P.useCallback)(p=>{m!==null&&(f(N=>N.map(M=>{if(M.id!==m)return M;let B=M.data;return{...M,data:{...M.data,assignments:p([...B.assignments??[]])}}})),Te())},[Te,m,f]),Jr=(0,P.useCallback)(p=>{m!==null&&(f(N=>N.map(M=>{if(M.id!==m)return M;let B=M.data;return{...M,data:{...M.data,headers:p([...B.headers??[]])}}})),Te())},[Te,m,f]),qp=(0,P.useCallback)(()=>{m!==null&&(f(p=>p.filter(N=>N.id!==m)),g(p=>p.filter(N=>N.source!==m&&N.target!==m)),y(null),Te())},[Te,m,g,f]),Vn=(0,P.useCallback)(()=>({version:"0.2.0",kind:"app",app:{mode:"workflow",name:o.trim()||"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:c.map(p=>({id:String(p.id),type:p.data.kind,position:{x:p.position?.x??0,y:p.position?.y??0},data:{...p.data}})),edges:d.map(p=>({id:String(p.id),source:String(p.source),target:String(p.target),sourceHandle:typeof p.sourceHandle=="string"?p.sourceHandle:null,targetHandle:typeof p.targetHandle=="string"?p.targetHandle:null}))}}}),[d,o,c]),ge=(0,P.useCallback)(p=>p instanceof Le?p.code?`${p.message}\uFF08${p.code}\uFF09`:p.message:p instanceof Error?p.message:String(p),[]),jp=(0,P.useCallback)(async()=>{if(w===null){x("save"),G(null);try{let p=await Oe("save",{workflow:Vn(),id:a},6e4);C(p.savedAt),i(p.apps),l(p.id),_(!1),Ee(n("status.saved"))}catch(p){G(ge(p))}finally{x(null)}}},[w,a,ge,n,Vn]),Up=(0,P.useCallback)(async()=>{if(w===null&&!(E&&!window.confirm(n("run.confirmReload")))){x("load"),G(null),Ee(n("status.loading"));try{let p=await Oe("bootstrap",{},6e4);Ke(p.workflow),p.apps&&i(p.apps),(p.activeId??p.appId)&&l(p.activeId??p.appId??"default"),C(p.savedAt),Y(p.model),K(p.models??[]),re(p.warning??null),_(!1),Ee("")}catch(p){G(ge(p)),Ee("")}finally{x(null)}}},[Ke,w,E,ge,n]),Qr=(0,P.useCallback)(async()=>{try{let N=(await Oe("run-history",{id:a,limit:20},3e4)).runs??[];le(N),N.length===0&&ne(!1)}catch{}},[a]);(0,P.useEffect)(()=>{if(!v)return;let p=!0;return Oe("run-history",{id:a,limit:20},3e4).then(N=>{if(!p)return;let M=N.runs??[];le(M),M.length===0&&ne(!1)}).catch(()=>{p&&le([])}),()=>{p=!1}},[a,v]),(0,P.useEffect)(()=>{j.current=m,D(""),q(null),L(!1)},[m]),(0,P.useEffect)(()=>()=>{wn.current?.abort()},[]);let Fn=(0,P.useCallback)(async(p,N)=>{if(w!==null)return;let M=new AbortController;wn.current=M,x("run"),G(null),se(null),Z(null),ne(!1),Ae(null),We(p??null),Re({});let B=p?.kind==="single"?"Single":"To";Ee(p?`${n(`status.running${B}`)}\u300C${p.title}\u300D`:n("status.running"));try{let W=Vn(),ie=W.workflow.graph.nodes.find(oe=>oe.type==="start"),be={result:null};if(await tx("run-stream",{workflow:W,id:a,input:N??ie?.data.input??"",...p?p.kind==="single"?{onlyNodeId:p.nodeId}:{stopAtNodeId:p.nodeId}:{}},oe=>{if(oe.type==="run-start")Z({startedAt:oe.at,nodes:[],tokens:{},reasoning:{},retries:{}}),Re({});else if(oe.type==="node-start")Re(ce=>({...ce,[oe.nodeId]:"running"})),Z(ce=>{let ue=ce??{startedAt:Date.now(),nodes:[],tokens:{},reasoning:{},retries:{}};return{...ue,nodes:[...ue.nodes,{nodeId:oe.nodeId,nodeType:oe.nodeType,title:oe.title,index:oe.index,status:"running"}]}});else if(oe.type==="node-token")Z(ce=>ce&&{...ce,tokens:{...ce.tokens,[oe.nodeId]:(ce.tokens[oe.nodeId]??"")+oe.delta}});else if(oe.type==="node-reasoning")Z(ce=>ce&&{...ce,reasoning:{...ce.reasoning,[oe.nodeId]:(ce.reasoning[oe.nodeId]??"")+oe.delta}});else if(oe.type==="node-retry")Re(ce=>({...ce,[oe.nodeId]:"running"})),Z(ce=>ce&&{...ce,tokens:{...ce.tokens,[oe.nodeId]:""},reasoning:{...ce.reasoning,[oe.nodeId]:""},retries:{...ce.retries??{},[oe.nodeId]:{attempt:oe.attempt,maxRetries:oe.maxRetries,message:oe.error.message}}});else if(oe.type==="node-end"){let ce=oe.step.fallback==="fail-branch";Re(ue=>({...ue,[oe.nodeId]:ce?"error":"done"})),Z(ue=>{if(!ue)return ue;let ze={...ue.tokens};return oe.step.fallback==="fail-branch"?ze[oe.nodeId]="":oe.step.fallback==="default-value"&&(ze[oe.nodeId]=oe.step.output),{...ue,...oe.step.fallback?{reasoning:{...ue.reasoning,[oe.nodeId]:""}}:{},tokens:ze,nodes:ue.nodes.map(Fe=>Fe.nodeId===oe.nodeId?{...Fe,status:ce?"error":"done"}:Fe)}})}else oe.type==="run-end"&&(be.result=oe.result,Re(ce=>{let ue={...ce};for(let ze of Object.keys(ue))ue[ze]==="running"&&(ue[ze]="done");return ue}),se(oe.result))},6e5,M.signal),!be.result)throw new Le("\u8FD0\u884C\u6D41\u610F\u5916\u7ED3\u675F\uFF08\u672A\u6536\u5230 run-end\uFF09","STREAM_INCOMPLETE");Ee(p?`${n(`status.ran${B}`)}\u300C${p.title}\u300D`:n("status.done")),Z(null)}catch(W){G(M.signal.aborted?n("run.cancelled"):ge(W)),Ee(""),Z(null),Re(ie=>{let be={...ie};for(let oe of Object.keys(be))be[oe]==="running"&&(be[oe]="error");return be})}finally{wn.current===M&&(wn.current=null),x(null),p||(M.signal.aborted?window.setTimeout(()=>{Qr()},800):Qr())}},[w,a,ge,Qr,n,Vn]),Yp=(0,P.useCallback)(()=>{Fn()},[Fn]),Wp=(0,P.useCallback)(()=>{!Ve||!U||w!==null||Fn({nodeId:Ve.id,title:U.title||Ve.id,kind:"to"})},[w,Fn,U,Ve]),Xp=(0,P.useCallback)(()=>{if(!Ve||!U||w!==null)return;let p=c.find(M=>M.data.kind==="start"),N=p?p.data:null;Ze(N?.input??""),at(!0)},[w,c,U,Ve]),Ql=(0,P.useCallback)(()=>at(!1),[]),Gp=(0,P.useCallback)(()=>{!Ve||!U||(at(!1),Fn({nodeId:Ve.id,title:U.title||Ve.id,kind:"single"},ht))},[Fn,U,Ve,ht]);(0,P.useEffect)(()=>{if(!Kt)return;let p=N=>{N.key==="Escape"&&at(!1)};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[Kt]);let ec=(0,P.useCallback)(()=>{wn.current?.abort()},[]),Wi=(0,P.useCallback)(async()=>{Ar(!0),Ir(null);try{let p=await Oe("monitor",{limit:20},3e4);ko(p)}catch(p){Ir(ge(p))}finally{Ar(!1)}},[ge]),Zp=(0,P.useCallback)(()=>{nt(!0),Wi()},[Wi]),tc=(0,P.useCallback)(()=>{nt(!1)},[]);(0,P.useEffect)(()=>{if(!tt)return;let p=N=>{N.key==="Escape"&&nt(!1)};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[tt]);let es=(0,P.useCallback)(async p=>{_o(!0),_e(null);try{let N=await Oe("knowledge-get",{id:p},3e4);Ln(N.base)}catch(N){_e(ge(N)),Ln(null)}finally{_o(!1)}},[ge]),gt=(0,P.useCallback)(async p=>{Rr(!0),_e(null);try{let M=(await Oe("knowledge-list",{},3e4)).bases??[];Bi(M),Vr(M);let B=p&&M.some(W=>W.id===p)?p:M[0]?.id??null;Or(B),en(null),B?await es(B):(Ln(null),_o(!1))}catch(N){_e(ge(N))}finally{Rr(!1)}},[ge,es]);(0,P.useEffect)(()=>{if(!v||!m||U?.kind!=="knowledge-retrieval")return;let p=!0;return Oe("knowledge-list",{},3e4).then(N=>{p&&Vr(N.bases??[])}).catch(()=>{}),()=>{p=!1}},[v,m,U?.kind]);let nc=(0,P.useCallback)(()=>{No(!0),_e(null),en(null),gt()},[gt]),oc=(0,P.useCallback)(()=>No(!1),[]),Jp=(0,P.useCallback)(p=>{Or(p),en(null),_e(null),es(p)},[es]);(0,P.useEffect)(()=>{if(!So)return;let p=N=>{N.key==="Escape"&&No(!1)};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[So]);let Qp=(0,P.useCallback)(async()=>{if($e)return;let p=Eo.trim();if(p===""){_e(n("kb.nameRequired"));return}lt("create"),_e(null);try{let N=await Oe("knowledge-create",{name:p,description:Co.trim()},3e4);Lr(""),Hr(""),await gt(N.base.id)}catch(N){_e(ge(N))}finally{lt(null)}},[ge,$e,Co,Eo,gt,n]),eh=(0,P.useCallback)(async()=>{if(!(!Ne||$e)&&window.confirm(n("kb.kbDeleteConfirm"))){lt("delete-kb"),_e(null);try{await Oe("knowledge-delete",{id:Ne.id},3e4),Ln(null),en(null),await gt()}catch(p){_e(ge(p))}finally{lt(null)}}},[ge,$e,Ne,gt,n]),th=(0,P.useCallback)(async()=>{if(!Ne||$e)return;let p=To.trim();if(p===""){_e(n("kb.textRequired"));return}lt("add-doc"),_e(null);try{await Oe("knowledge-add-doc",{kbId:Ne.id,title:Mo.trim(),text:p},6e4),Ao(""),Io(""),await gt(Ne.id)}catch(N){_e(ge(N))}finally{lt(null)}},[ge,$e,Ne,To,Mo,gt,n]),nh=(0,P.useCallback)(async p=>{let N=p.target.files?.[0];if(p.target.value="",!!N){_e(null);try{let M=await N.text();if(M.trim()===""){_e(n("kb.fileEmpty"));return}if(M.length>3e5){_e(n("kb.fileTooLarge"));return}Ao(B=>B.trim()!==""?B:N.name.replace(/\.[^.]+$/,"").slice(0,120)),Io(M)}catch{_e(n("kb.fileReadFailed"))}}},[n]),oh=(0,P.useCallback)(async p=>{if(!(!Ne||$e)&&window.confirm(n("kb.docDeleteConfirm"))){lt("delete-doc"),_e(null);try{await Oe("knowledge-delete-doc",{kbId:Ne.id,docId:p},3e4),await gt(Ne.id)}catch(N){_e(ge(N))}finally{lt(null)}}},[ge,$e,Ne,gt,n]),rh=(0,P.useCallback)(async()=>{if(!Ne||$e)return;let p=Do.trim();if(p===""){_e(n("kb.queryRequired"));return}lt("query"),_e(null);try{let N=Math.min(10,Math.max(1,Math.round(Number(Oo)||3))),M=await Oe("knowledge-query",{kbId:Ne.id,query:p,topK:N},6e4);en(M.result)}catch(N){_e(ge(N))}finally{lt(null)}},[ge,$e,Ne,Do,Oo,n]);(0,P.useEffect)(()=>{mt&&Fr.current?.scrollIntoView({block:"nearest",behavior:"smooth"})},[mt]);let sh=(0,P.useCallback)(p=>{if(ne(!1),Z(null),We(null),Re({}),Ae(p.id),Ee(`${n("run.historyView")} \xB7 ${Pi(p.startedAt)}`),p.status==="success"&&p.result)se(p.result),G(null);else{se(null);let N=p.error?.message??n("run.historyFailed");G(p.error?.code?`${N}\uFF08${p.error.code}\uFF09`:N)}},[n]),ih=(0,P.useCallback)(async()=>{if(!fe&&window.confirm(n("run.clearHistoryConfirm"))){me(!0);try{let p=await Oe("run-history",{id:a,limit:20,clear:!0},3e4);le(p.runs??[]),ne(!1),Ae(null)}catch(p){G(ge(p))}finally{me(!1)}}},[a,ge,fe,n]),ah=(0,P.useCallback)(async p=>{let N=p.target.value;if(!(N===a||w!==null)&&!(E&&!window.confirm(n("toolbar.switchConfirm")))){x("load"),G(null),Ee(n("status.loading"));try{let M=await Oe("bootstrap",{id:N},6e4);Ke(M.workflow),i(M.apps??s),l(M.activeId??N),C(M.savedAt),Y(M.model),K(M.models??[]),re(M.warning??null),_(!1),Ee("")}catch(M){G(ge(M)),Ee("")}finally{x(null)}}},[s,Ke,w,a,E,ge,n]),lh=(0,P.useCallback)(async()=>{if(w===null&&!(E&&!window.confirm(n("toolbar.switchConfirm")))){x("load"),G(null);try{let p=await Oe("create",{name:n("toolbar.untitled")},6e4);Ke(p.workflow),i(p.apps),l(p.id),C(p.savedAt),re(null),_(!1),Ee("")}catch(p){G(ge(p))}finally{x(null)}}},[Ke,w,E,ge,n]),ch=(0,P.useCallback)(async()=>{if(w===null&&!(E&&!window.confirm(n("toolbar.duplicateConfirm")))){x("load"),G(null);try{let p=await Oe("duplicate",{id:a},6e4);Ke(p.workflow),i(p.apps),l(p.id),C(p.savedAt),re(null),_(!1),Ee("")}catch(p){G(ge(p))}finally{x(null)}}},[Ke,w,a,E,ge,n]),uh=(0,P.useCallback)(async()=>{if(w===null&&window.confirm(n("toolbar.deleteConfirm"))){x("load"),G(null);try{let p=await Oe("delete",{id:a},6e4);Ke(p.workflow),i(p.apps),l(p.activeId),C(p.savedAt),re(p.warning??null),_(!1),Ee("")}catch(p){G(ge(p))}finally{x(null)}}},[Ke,w,a,ge,n]),dh=(0,P.useCallback)(async p=>{let N=p.target.files?.[0];if(p.target.value="",!(!N||w!==null)&&!(E&&!window.confirm(n("toolbar.importConfirm")))){x("load"),G(null);try{let M=await N.text(),B;try{B=Aa(M)}catch(ie){throw new Error(`DSL \u6587\u4EF6\u4E0D\u662F\u5408\u6CD5 YAML/JSON\uFF1A${ie instanceof Error?ie.message:String(ie)}`)}let W=await Oe("import-dsl",{dsl:B},6e4);Ke(W.workflow),i(ie=>ie.map(be=>be.id===a?{...be,name:W.workflow.app.name}:be)),re(W.warnings&&W.warnings.length>0?W.warnings.join("\uFF1B"):null),_(!0),Ee(n("toolbar.imported"))}catch(M){G(ge(M)),Ee("")}finally{x(null)}}},[Ke,w,a,E,ge,n]),fh=(0,P.useCallback)(async()=>{if(w===null){x("save"),G(null);try{let p=await Oe("export-dsl",{workflow:Vn(),saveToFile:!0},6e4);re(p.warnings&&p.warnings.length>0?p.warnings.join("\uFF1B"):null),Ee(p.path?`${n("toolbar.exported")} \u2192 ${p.path}`:n("toolbar.exported"))}catch(p){G(ge(p)),Ee("")}finally{x(null)}}},[w,ge,n,Vn]);(0,P.useEffect)(()=>{if(!v)return;let p=Hi(o,c,d),N=Tt.current;if(!(N.current&&xo(p)===xo(N.current)))return Xe.current!==null&&window.clearTimeout(Xe.current),Xe.current=window.setTimeout(()=>{Xe.current=null;let M=Hi(o,c,d),B=Tt.current;if(!B.current){B.current=M,yn(W=>W+1);return}xo(M)!==xo(B.current)&&(B.past=[...B.past.slice(-49),B.current],B.future=[],B.current=M,yn(W=>W+1))},350),()=>{Xe.current!==null&&(window.clearTimeout(Xe.current),Xe.current=null)}},[o,c,d,v]);let ts=(0,P.useCallback)(()=>{Xe.current!==null&&(window.clearTimeout(Xe.current),Xe.current=null);let p=Hi(o,c,d),N=Tt.current;if(!N.current){N.current=p;return}xo(p)!==xo(N.current)&&(N.past=[...N.past.slice(-49),N.current],N.future=[],N.current=p)},[o,c,d]),ns=(0,P.useCallback)(p=>{r(p.name),f(p.nodes.map(N=>({id:N.id,type:N.type,position:{x:N.position.x,y:N.position.y},data:JSON.parse(JSON.stringify(N.data??{}))}))),g(p.edges.map(N=>{let M=Li(N.sourceHandle);return{...N,...M?{style:M}:{}}})),y(null),_(!0),G(null)},[g,f]),Xi=(0,P.useCallback)(()=>{if(w!==null)return;ts();let p=Tt.current;if(p.past.length===0)return;let N=p.past[p.past.length-1];p.past=p.past.slice(0,-1),p.current&&(p.future=[p.current,...p.future].slice(0,50)),p.current=N,ns(N),yn(M=>M+1)},[ns,w,ts]),Gi=(0,P.useCallback)(()=>{if(w!==null)return;ts();let p=Tt.current;if(p.future.length===0)return;let N=p.future[0];p.future=p.future.slice(1),p.current&&(p.past=[...p.past.slice(-49),p.current]),p.current=N,ns(N),yn(M=>M+1)},[ns,w,ts]);(0,P.useEffect)(()=>{let p=N=>{if(!v||w!==null)return;let M=N.target,B=M?.tagName?.toLowerCase();if(B==="input"||B==="textarea"||B==="select"||M?.isContentEditable===!0||!(N.ctrlKey||N.metaKey))return;let W=N.key.toLowerCase();W==="z"&&!N.shiftKey?(N.preventDefault(),Xi()):(W==="z"&&N.shiftKey||W==="y")&&(N.preventDefault(),Gi())};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[w,v,Gi,Xi]);let rc=A?`${n("toolbar.saved")} ${(()=>{try{return new Date(A).toLocaleTimeString()}catch{return""}})()}`:"",ph=[{key:"basic",title:n("palette.section.basic"),items:[{kind:"start",label:n("palette.start"),desc:n("palette.startDesc"),glyph:"\u25B6"},{kind:"end",label:n("palette.end"),desc:n("palette.endDesc"),glyph:"\u25A0"},{kind:"answer",label:n("palette.answer"),desc:n("palette.answerDesc"),glyph:"ANS"}]},{key:"model",title:n("palette.section.model"),items:[{kind:"llm",label:n("palette.llm"),desc:n("palette.llmDesc"),glyph:"AI"},{kind:"agent",label:n("palette.agent"),desc:n("palette.agentDesc"),glyph:"AG"}]},{key:"logic",title:n("palette.section.logic"),items:[{kind:"template-transform",label:n("palette.template"),desc:n("palette.templateDesc"),glyph:"{ }"},{kind:"if-else",label:n("palette.ifElse"),desc:n("palette.ifElseDesc"),glyph:"IF"},{kind:"variable-assigner",label:n("palette.assigner"),desc:n("palette.assignerDesc"),glyph:"VAR"}]},{key:"knowledge",title:n("palette.section.knowledge"),items:[{kind:"knowledge-retrieval",label:n("palette.knowledge"),desc:n("palette.knowledgeDesc"),glyph:"KB"}]},{key:"code",title:n("palette.section.code"),items:[{kind:"code",label:n("palette.code"),desc:n("palette.codeDesc"),glyph:"</>"},{kind:"http",label:n("palette.http"),desc:n("palette.httpDesc"),glyph:"HTTP"}]}];return(0,u.jsxs)("div",{className:"workflow-canvas",children:[(0,u.jsxs)("header",{className:"wfc-toolbar",children:[(0,u.jsxs)("div",{className:"wfc-brand",children:[(0,u.jsx)("span",{className:"wfc-brand-mark","aria-hidden":"true",children:"W"}),(0,u.jsx)("span",{children:n("brand")}),(0,u.jsx)("span",{className:"wfc-brand-sub",children:n("brandSub")})]}),(0,u.jsxs)("select",{className:"wfc-app-select",value:a,onChange:ah,disabled:w!==null||s.length===0,"aria-label":n("toolbar.apps"),title:n("toolbar.apps"),children:[s.length===0&&(0,u.jsx)("option",{value:a,children:n("toolbar.loading")}),s.map(p=>(0,u.jsx)("option",{value:p.id,children:p.name},p.id))]}),(0,u.jsx)("input",{className:"wfc-name",value:o,onChange:p=>{r(p.target.value),Te()},placeholder:n("toolbar.untitled"),"aria-label":n("toolbar.untitled"),spellCheck:!1}),(0,u.jsx)("span",{className:"wfc-toolbar-spacer"}),(0,u.jsx)("span",{className:"wfc-status",title:rc||void 0,children:w==="load"?n("toolbar.loading"):E?n("toolbar.dirty"):rc||n("toolbar.default")}),(0,u.jsx)("input",{ref:qr,type:"file",accept:".yml,.yaml,.json",style:{display:"none"},onChange:dh}),(0,u.jsxs)("div",{className:"wfc-history",children:[(0,u.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:Xi,disabled:w!==null||!v||Tt.current.past.length===0,title:`${n("toolbar.undo")} (Ctrl+Z)`,"aria-label":n("toolbar.undo"),children:(0,u.jsx)("span",{"aria-hidden":"true",children:"\u21B6"})}),(0,u.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:Gi,disabled:w!==null||!v||Tt.current.future.length===0,title:`${n("toolbar.redo")} (Ctrl+Shift+Z / Ctrl+Y)`,"aria-label":n("toolbar.redo"),children:(0,u.jsx)("span",{"aria-hidden":"true",children:"\u21B7"})})]}),(0,u.jsxs)("div",{className:"wfc-toolbar-actions",children:[(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>qr.current?.click(),disabled:w!==null||!v,children:n("toolbar.import")}),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:fh,disabled:w!==null||!v,children:n("toolbar.export")}),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:lh,disabled:w!==null||!v,children:n("toolbar.new")}),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:ch,disabled:w!==null||!v,children:n("toolbar.duplicate")}),(0,u.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:uh,disabled:w!==null||!v,children:n("toolbar.delete")}),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:Up,disabled:w!==null,children:n("toolbar.reload")}),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:jp,disabled:w!==null||!v,children:n("toolbar.save")}),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:Zp,disabled:w!==null||!v,children:n("toolbar.monitor")}),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:nc,disabled:w!==null||!v,children:n("toolbar.knowledge")}),w==="run"?(0,u.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:ec,children:n("toolbar.stop")}):(0,u.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:Yp,disabled:w!==null||!v,children:n("toolbar.run")})]})]}),X&&(0,u.jsx)("div",{className:"wfc-banner is-warning",role:"status",children:X}),(0,u.jsxs)("div",{className:"wfc-main",children:[(0,u.jsxs)("aside",{className:"wfc-palette","aria-label":n("palette.title"),children:[(0,u.jsx)("div",{className:"wfc-section-title",children:n("palette.title")}),ph.map(p=>(0,u.jsxs)(P.default.Fragment,{children:[(0,u.jsx)("div",{className:"wfc-section-title wfc-palette-section-title",children:p.title}),p.items.map(N=>(0,u.jsxs)("div",{className:`wfc-palette-item wfc-palette-${N.kind}`,draggable:!0,role:"button",tabIndex:0,onDragStart:M=>{M.dataTransfer.setData(Ap,N.kind),M.dataTransfer.effectAllowed="move"},onClick:()=>Ur(N.kind),onKeyDown:M=>{(M.key==="Enter"||M.key===" ")&&(M.preventDefault(),Ur(N.kind))},title:`${N.desc} \xB7 ${n("palette.clickHint")}`,children:[(0,u.jsx)("span",{className:"wfc-palette-glyph","aria-hidden":"true",children:N.glyph}),(0,u.jsxs)("span",{className:"wfc-palette-text",children:[(0,u.jsx)("strong",{children:N.label}),(0,u.jsx)("small",{children:N.desc})]})]},N.kind))]},p.key)),(0,u.jsx)("p",{className:"wfc-palette-hint",children:n("palette.hint")})]}),(0,u.jsx)("div",{className:"wfc-canvas",onDragOver:Ui,onDrop:ji,"data-testid":"workflow-canvas-canvas",children:(0,u.jsx)(Pp.Provider,{value:it,children:(0,u.jsxs)(dp,{nodes:c,edges:d,nodeTypes:$p,onNodesChange:jr,onEdgesChange:Ki,onConnect:qi,onNodeClick:(p,N)=>y(N.id),onPaneClick:()=>y(null),onNodesDelete:p=>{m&&p.some(N=>N.id===m)&&y(null)},fitView:!0,fitViewOptions:{padding:.25},minZoom:.2,maxZoom:1.8,deleteKeyCode:["Backspace","Delete"],defaultEdgeOptions:{type:"default"},colorMode:"system",children:[(0,u.jsx)(mp,{color:"var(--dsw-alias-border-l2)",gap:18,size:1}),(0,u.jsx)(wp,{showInteractive:!1})]})})}),(0,u.jsxs)("aside",{className:"wfc-inspector","aria-label":n("inspector.title"),children:[(0,u.jsx)("div",{className:"wfc-section-title",children:n("inspector.title")}),Ve&&U?(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("div",{className:"wfc-inspector-head",children:[(0,u.jsx)("span",{className:`wfc-kind-pill wfc-kind-${U.kind}`,children:U.kind.toUpperCase()}),(0,u.jsxs)("span",{className:"wfc-inspector-head-actions",children:[(0,u.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:Wp,disabled:w!==null||!v,title:n("inspector.runToHint"),children:["\u25B6 ",n("inspector.runTo")]}),(0,u.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:Xp,disabled:w!==null||!v,title:n("inspector.runSingleHint"),children:["\u25B6 ",n("inspector.runSingle")]}),(0,u.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:qp,children:n("inspector.delete")})]})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.titleField")}),(0,u.jsx)("input",{value:U.title,onChange:p=>pe({title:p.target.value}),maxLength:200})]}),(0,u.jsxs)("div",{className:"wfc-node-id",children:[n("inspector.nodeId"),": ",(0,u.jsx)("code",{children:Ve.id})]}),U.kind==="start"&&(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.input")}),(0,u.jsx)("textarea",{value:U.input??"",onChange:p=>pe({input:p.target.value}),rows:5,placeholder:n("run.defaultInput")})]}),U.kind==="llm"&&(0,u.jsxs)(u.Fragment,{children:[zp(),Bn(),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.temperature")}),(0,u.jsx)("input",{type:"number",min:0,max:2,step:.1,value:U.temperature??"",onChange:p=>pe({temperature:p.target.value===""?void 0:Number(p.target.value)}),placeholder:"\u2014"})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.reasoningEffort")}),(0,u.jsx)("input",{value:U.reasoningEffort??"",onChange:p=>pe({reasoningEffort:p.target.value===""?void 0:p.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.maxTokens")}),(0,u.jsx)("input",{type:"number",min:1,step:1,value:U.maxTokens??"",onChange:p=>{let N=p.target.value;if(N===""){pe({maxTokens:void 0});return}let M=Number(N);pe({maxTokens:Number.isFinite(M)?M:void 0})},placeholder:"\u2014"})]}),(0,u.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,u.jsx)("input",{type:"checkbox",checked:U.separateReasoning===!0,onChange:p=>pe({separateReasoning:p.target.checked?!0:void 0})}),(0,u.jsx)("span",{children:n("inspector.separateReasoning")})]}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.separateReasoningHint")}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.llmParamsHint")}),Vp(),(0,u.jsxs)("div",{className:"wfc-model-note",children:[(0,u.jsx)("span",{children:n("inspector.model")}),(0,u.jsx)("strong",{children:U.provider&&U.model?`${U.provider} / ${U.model}`:I?`${I.provider} / ${I.model}${I.reasoningEffort?` \xB7 ${I.reasoningEffort}`:""}`:n("inspector.modelNone")}),!U.provider&&I&&(0,u.jsx)("small",{children:n("inspector.modelDefault")})]}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),U.kind==="template-transform"&&(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.template")}),(0,u.jsx)("textarea",{value:U.template??"",onChange:p=>pe({template:p.target.value}),rows:8,placeholder:"{{input}}"}),(0,u.jsx)("small",{children:n("inspector.templateHint")})]}),U.kind==="if-else"&&(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.ifElseHint")}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.logic")}),(0,u.jsxs)("select",{value:U.logic??"and",onChange:p=>pe({logic:p.target.value==="or"?"or":"and"}),children:[(0,u.jsx)("option",{value:"and",children:n("inspector.logicAnd")}),(0,u.jsx)("option",{value:"or",children:n("inspector.logicOr")})]})]}),(U.conditions??[]).map((p,N)=>(0,u.jsxs)("div",{className:"wfc-condition",children:[(0,u.jsxs)("div",{className:"wfc-condition-head",children:[(0,u.jsxs)("span",{children:[n("inspector.condition")," ",N+1]}),(0,u.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>zo(M=>M.filter((B,W)=>W!==N)),children:n("inspector.remove")})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.conditionLeft")}),(0,u.jsx)("input",{value:p.left,onChange:M=>zo(B=>B.map((W,ie)=>ie===N?{...W,left:M.target.value}:W)),placeholder:"{{input}}"})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.conditionOperator")}),(0,u.jsx)("select",{value:p.operator,onChange:M=>zo(B=>B.map((W,ie)=>ie===N?{...W,operator:M.target.value}:W)),children:kp.map(M=>(0,u.jsx)("option",{value:M,children:n(`operator.${M}`)},M))})]}),p.operator!=="isEmpty"&&p.operator!=="isNotEmpty"&&(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.conditionRight")}),(0,u.jsx)("input",{value:p.right,onChange:M=>zo(B=>B.map((W,ie)=>ie===N?{...W,right:M.target.value}:W)),placeholder:"value"})]})]},N)),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>zo(p=>[...p,{left:"{{input}}",operator:"contains",right:""}]),children:n("inspector.addCondition")}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),U.kind==="variable-assigner"&&(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.assignerHint")}),(U.assignments??[]).map((p,N)=>(0,u.jsxs)("div",{className:"wfc-condition",children:[(0,u.jsxs)("div",{className:"wfc-condition-head",children:[(0,u.jsxs)("span",{children:[n("inspector.assignments")," ",N+1]}),(0,u.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>Zr(M=>M.filter((B,W)=>W!==N)),children:n("inspector.remove")})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.assignmentName")}),(0,u.jsx)("input",{value:p.name,onChange:M=>Zr(B=>B.map((W,ie)=>ie===N?{...W,name:M.target.value}:W)),spellCheck:!1})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.assignmentValue")}),(0,u.jsx)("input",{value:p.value,onChange:M=>Zr(B=>B.map((W,ie)=>ie===N?{...W,value:M.target.value}:W)),placeholder:"{{input}}"})]})]},N)),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Zr(p=>[...p,{name:`var${p.length+1}`,value:"{{input}}"}]),children:n("inspector.addAssignment")}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),U.kind==="agent"&&(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.agentTask")}),(0,u.jsx)("textarea",{value:U.prompt??"",onChange:p=>pe({prompt:p.target.value}),rows:6,placeholder:"{{input}}"}),(0,u.jsx)("small",{children:n("inspector.agentTaskHint")})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.systemPrompt")}),(0,u.jsx)("textarea",{value:U.systemPrompt??"",onChange:p=>pe({systemPrompt:p.target.value}),rows:4,placeholder:"You are a helpful coding agent."})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.agentPreset")}),(0,u.jsx)("input",{value:U.presetId??"",onChange:p=>pe({presetId:p.target.value}),placeholder:"standard",spellCheck:!1}),(0,u.jsx)("small",{children:n("inspector.agentPresetHint")})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.agentCwd")}),(0,u.jsx)("input",{value:U.cwd??"",onChange:p=>pe({cwd:p.target.value}),placeholder:"F:\\\\path\\\\to\\\\repo",spellCheck:!1}),(0,u.jsx)("small",{children:n("inspector.agentCwdHint")})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.agentTimeout")}),(0,u.jsx)("input",{type:"number",min:1e3,max:6e5,step:1e3,value:U.timeoutMs??18e4,onChange:p=>pe({timeoutMs:Number(p.target.value)||void 0})})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.agentMaxSteps")}),(0,u.jsx)("input",{type:"number",min:1,max:1e3,step:1,value:U.maxSteps??"",onChange:p=>pe({maxSteps:p.target.value===""?void 0:Number(p.target.value)}),placeholder:"\u2014"})]}),Bn(),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.reasoningEffort")}),(0,u.jsx)("input",{value:U.reasoningEffort??"",onChange:p=>pe({reasoningEffort:p.target.value===""?void 0:p.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,u.jsxs)("div",{className:"wfc-model-note",children:[(0,u.jsx)("span",{children:n("inspector.model")}),(0,u.jsx)("strong",{children:U.provider&&U.model?`${U.provider} / ${U.model}`:I?`${I.provider} / ${I.model}${I.reasoningEffort?` \xB7 ${I.reasoningEffort}`:""}`:n("inspector.modelNone")}),(0,u.jsx)("small",{children:n("inspector.agentModelNote")})]}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.agentHint")}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),U.kind==="code"&&(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.language")}),(0,u.jsxs)("select",{value:U.language??"python",onChange:p=>pe({language:p.target.value==="javascript"?"javascript":"python"}),children:[(0,u.jsx)("option",{value:"python",children:"Python"}),(0,u.jsx)("option",{value:"javascript",children:"JavaScript"})]})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.code")}),(0,u.jsx)("textarea",{className:"wfc-code-input",value:U.code??"",onChange:p=>pe({code:p.target.value}),rows:14,spellCheck:!1,placeholder:`def main(inputs):
    return {"text": inputs.get("input", "")}`})]}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.codeHint")})]}),U.kind==="http"&&(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.method")}),(0,u.jsx)("select",{value:U.method??"GET",onChange:p=>pe({method:p.target.value}),children:Ep.map(p=>(0,u.jsx)("option",{value:p,children:p},p))})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.url")}),(0,u.jsx)("input",{value:U.url??"",onChange:p=>pe({url:p.target.value}),placeholder:"https://example.com/api",spellCheck:!1})]}),(U.headers??[]).map((p,N)=>(0,u.jsxs)("div",{className:"wfc-condition",children:[(0,u.jsxs)("div",{className:"wfc-condition-head",children:[(0,u.jsxs)("span",{children:[n("inspector.headers")," ",N+1]}),(0,u.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>Jr(M=>M.filter((B,W)=>W!==N)),children:n("inspector.remove")})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.headerName")}),(0,u.jsx)("input",{value:p.name,onChange:M=>Jr(B=>B.map((W,ie)=>ie===N?{...W,name:M.target.value}:W)),placeholder:"Authorization",spellCheck:!1})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.headerValue")}),(0,u.jsx)("input",{value:p.value,onChange:M=>Jr(B=>B.map((W,ie)=>ie===N?{...W,value:M.target.value}:W)),placeholder:"Bearer {{#vars.token#}}",spellCheck:!1})]})]},N)),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Jr(p=>[...p,{name:"",value:""}]),children:n("inspector.addHeader")}),(U.method??"GET")!=="GET"&&(U.method??"GET")!=="HEAD"&&(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.body")}),(0,u.jsx)("textarea",{value:U.body??"",onChange:p=>pe({body:p.target.value}),rows:5,placeholder:'{"key": "{{input}}"}',spellCheck:!1})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.timeout")}),(0,u.jsx)("input",{type:"number",min:1e3,max:12e4,step:1e3,value:U.timeoutMs??3e4,onChange:p=>pe({timeoutMs:Number(p.target.value)||void 0})})]}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.httpHint")})]}),$o.length>0&&(0,u.jsxs)("details",{className:"wfc-vars",children:[(0,u.jsxs)("summary",{children:[n("inspector.vars")," (",$o.length,")"]}),(0,u.jsx)("div",{className:"wfc-vars-list",children:$o.map((p,N)=>(0,u.jsxs)("button",{className:"wfc-var-item",type:"button",onClick:()=>Yr(p.ref),title:n("inspector.copyVar"),children:[(0,u.jsx)("code",{children:p.ref}),(0,u.jsx)("span",{children:p.label})]},`${p.ref}-${N}`))})]}),U.kind==="knowledge-retrieval"&&(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.knowledgeBase")}),(0,u.jsxs)("select",{value:U.knowledgeBaseId??"",onChange:p=>pe({knowledgeBaseId:p.target.value===""?void 0:p.target.value}),children:[(0,u.jsx)("option",{value:"",children:n("inspector.knowledgeNone")}),U.knowledgeBaseId&&!Br.some(p=>p.id===U.knowledgeBaseId)&&(0,u.jsx)("option",{value:U.knowledgeBaseId,children:U.knowledgeBaseId}),Br.map(p=>(0,u.jsxs)("option",{value:p.id,children:[p.name," (",p.documentCount," docs \xB7 ",p.chunkCount," ",n("kb.chunks"),")"]},p.id))]}),(0,u.jsx)("small",{children:n("inspector.knowledgeBaseHint")})]}),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:nc,children:n("inspector.knowledgeManage")}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.knowledgeQuery")}),(0,u.jsx)("textarea",{value:U.query??"",onChange:p=>pe({query:p.target.value}),rows:4,placeholder:"{{input}}"}),(0,u.jsx)("small",{children:n("inspector.knowledgeQueryHint")})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.knowledgeTopK")}),(0,u.jsx)("input",{type:"number",min:1,max:10,step:1,value:U.topK??3,onChange:p=>pe({topK:p.target.value===""?void 0:Number(p.target.value)})})]}),(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.knowledgeThreshold")}),(0,u.jsx)("input",{type:"number",min:0,step:.1,value:U.scoreThreshold??0,onChange:p=>pe({scoreThreshold:p.target.value===""?void 0:Number(p.target.value)}),placeholder:"0"})]}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.knowledgeHint")})]}),U.kind==="answer"&&(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("inspector.answer")}),(0,u.jsx)("textarea",{value:U.answer??"",onChange:p=>pe({answer:p.target.value}),rows:6,placeholder:"{{input}}"}),(0,u.jsx)("small",{children:n("inspector.answerHint")})]}),U.kind==="end"&&(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.endHint")}),Kp()]}):(0,u.jsx)("p",{className:"wfc-inspector-empty",children:n("inspector.empty")})]})]}),(0,u.jsxs)("footer",{className:"wfc-run",children:[(0,u.jsxs)("div",{className:"wfc-run-head",children:[(0,u.jsx)("span",{children:n(J?"run.historyTitle":"run.title")}),(0,u.jsxs)("span",{className:"wfc-run-head-actions",children:[Po&&!J&&(0,u.jsx)("span",{className:"wfc-run-status",children:Po}),w==="run"&&!J&&(0,u.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:ec,children:n("run.stop")}),de.length>0&&(0,u.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{J||Qr(),ne(p=>!p)},disabled:w!==null,children:J?n("run.backToResult"):`${n("run.history")} (${de.length})`}),J&&de.length>0&&(0,u.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{ih()},disabled:fe,children:n("run.clearHistory")}),!J&&ae&&(0,u.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{se(null),Ee(""),Ae(null),We(null),Re({})},children:n("run.clear")})]})]}),(0,u.jsxs)("div",{className:"wfc-run-scroll",children:[Q&&!J&&(0,u.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:Q}),J?de.length>0?(0,u.jsx)("div",{className:"wfc-history-list",children:de.map(p=>(0,u.jsxs)("button",{type:"button",className:`wfc-history-item${xe===p.id?" is-active":""}`,onClick:()=>sh(p),title:Op(p),children:[(0,u.jsx)("span",{className:`wfc-history-status is-${p.status}`,children:p.status==="success"?n("run.historySuccess"):n("run.historyFailed")}),(0,u.jsx)("span",{className:"wfc-history-time",children:Pi(p.startedAt)}),(0,u.jsxs)("span",{className:"wfc-history-ms",children:[p.ms," ms",p.source==="stream"?` \xB7 ${n("run.historyStream")}`:""]}),(0,u.jsx)("span",{className:"wfc-history-preview",children:Op(p)||n("run.empty")})]},p.id))}):(0,u.jsx)("div",{className:"wfc-run-empty",children:n("run.historyEmpty")}):ae?(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)("div",{className:"wfc-run-output-label",children:Ye?`${n(Ye.kind==="single"?"run.singleOutput":"run.previewOutput")} \xB7 ${Ye.title}`:n("run.output")}),Ye&&(0,u.jsx)("div",{className:"wfc-preview-note",children:n(Ye.kind==="single"?"run.singleHint":"run.previewHint")}),(0,u.jsx)("div",{className:"wfc-run-output",children:ae.output||n("run.empty")}),(0,u.jsx)("div",{className:"wfc-steps",children:ae.steps.map((p,N)=>(0,u.jsxs)("details",{className:"wfc-step",children:[(0,u.jsxs)("summary",{children:[(0,u.jsx)("span",{className:`wfc-step-dot wfc-step-${p.nodeType}`}),(0,u.jsx)("span",{children:p.title}),(0,u.jsxs)("span",{className:"wfc-step-meta",children:[p.branch&&(0,u.jsx)("span",{className:`wfc-branch-chip is-${p.branch}`,children:p.branch==="true"?n("run.branchTrue"):n("run.branchFalse")}),p.fallback==="default-value"&&(0,u.jsx)("span",{className:"wfc-branch-chip is-fallback-default",children:n("run.fallbackDefault")}),p.fallback==="fail-branch"&&(0,u.jsx)("span",{className:"wfc-branch-chip is-fallback-fail",children:n("run.fallbackFailBranch")}),(p.retries??0)>0&&(0,u.jsxs)("span",{className:"wfc-branch-chip is-retry",children:[n("run.retries")," ",p.retries]}),p.provider&&p.model?`${p.provider}/${p.model} \xB7 `:"",p.ms," ms"]})]}),(0,u.jsxs)("div",{className:"wfc-step-body",children:[(0,u.jsxs)("div",{children:[(0,u.jsx)("span",{children:"input"}),(0,u.jsx)("pre",{children:p.input||"\u2014"})]}),(0,u.jsxs)("div",{children:[(0,u.jsx)("span",{children:"output"}),(0,u.jsx)("pre",{children:p.output||"\u2014"})]}),p.fields&&Object.entries(p.fields).some(([M,B])=>!(M==="reasoning_content"&&B===""))&&(0,u.jsxs)("div",{children:[(0,u.jsx)("span",{children:"fields"}),(0,u.jsx)("pre",{children:Object.entries(p.fields).filter(([M,B])=>!(M==="reasoning_content"&&B==="")).map(([M,B])=>`${M}=${B}`).join(`
`)})]})]})]},`${p.nodeId}-${N}`))}),ae.variables&&Object.keys(ae.variables).length>0&&(0,u.jsxs)("div",{className:"wfc-usage",children:[n("run.variables"),": ",Object.entries(ae.variables).map(([p,N])=>`${p}=${N}`).join(" \xB7 ")]}),ae.usage&&(0,u.jsxs)("div",{className:"wfc-usage",children:["tokens: ",ae.usage.inputTokens??0," in / ",ae.usage.outputTokens??0," out"]})]}):z?(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("div",{className:"wfc-run-output-label",children:[n("run.live"),Lo&&(0,u.jsxs)("span",{className:"wfc-run-live-node",children:[" \xB7 ",Lo.title]})]}),Xr&&(0,u.jsxs)("div",{className:"wfc-run-reasoning","aria-live":"polite",children:[(0,u.jsx)("div",{className:"wfc-run-reasoning-label",children:n("run.reasoning")}),(0,u.jsx)("pre",{children:Xr})]}),(0,u.jsx)("div",{className:"wfc-run-output wfc-run-live","aria-live":"polite",children:Wr?(0,u.jsxs)(u.Fragment,{children:[Wr,(0,u.jsx)("span",{className:"wfc-caret","aria-hidden":"true"})]}):(0,u.jsx)("span",{className:"wfc-run-waiting",children:n("run.liveWaiting")})}),(0,u.jsx)("div",{className:"wfc-live-nodes",children:z.nodes.map(p=>{let N=z.retries?.[p.nodeId];return(0,u.jsxs)("div",{className:`wfc-live-node is-${p.status}`,title:p.status==="running"&&N?N.message:void 0,children:[(0,u.jsx)("span",{className:`wfc-step-dot wfc-step-${p.nodeType}`}),(0,u.jsx)("span",{children:p.title}),(0,u.jsx)("span",{className:"wfc-live-state",children:p.status==="running"?N?`${n("run.retrying")} ${N.attempt}/${N.maxRetries}`:n("run.nodeRunning"):p.status==="error"?n("run.nodeError"):n("run.nodeDone")})]},`${p.nodeId}-${p.index}`)})})]}):(0,u.jsx)("div",{className:"wfc-run-empty",children:Q?"":Po||n("run.hint")})]})]}),tt&&(0,u.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:tc,children:(0,u.jsxs)("div",{className:"wfc-monitor",role:"dialog","aria-modal":"true","aria-label":n("monitor.title"),onClick:p=>p.stopPropagation(),children:[(0,u.jsxs)("div",{className:"wfc-monitor-head",children:[(0,u.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,u.jsx)("strong",{children:n("monitor.title")}),(0,u.jsxs)("span",{children:[n("monitor.subtitle")," \xB7 ",n("monitor.retention")]})]}),(0,u.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{Wi()},disabled:Rn,children:n("monitor.refresh")}),(0,u.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:tc,children:n("monitor.close")})]})]}),(0,u.jsxs)("div",{className:"wfc-monitor-scroll",children:[Tr&&(0,u.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:`${n("monitor.error")}\uFF1A${Tr}`}),Rn&&!Se?(0,u.jsx)("div",{className:"wfc-run-empty",children:n("monitor.loading")}):Se?(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("div",{className:"wfc-monitor-cards",children:[(0,u.jsxs)("div",{className:"wfc-monitor-card",children:[(0,u.jsx)("span",{children:n("monitor.totalRuns")}),(0,u.jsx)("strong",{children:Se.totals.runs}),(0,u.jsxs)("small",{children:[n("monitor.success")," ",Se.totals.success," \xB7 ",n("monitor.failed")," ",Se.totals.error," \xB7 ",n("monitor.cancelled")," ",Se.totals.cancelled]})]}),(0,u.jsxs)("div",{className:"wfc-monitor-card",children:[(0,u.jsx)("span",{children:n("monitor.successRate")}),(0,u.jsx)("strong",{children:Dp(Se.totals.successRate)}),(0,u.jsxs)("small",{children:[Se.totals.appsWithRuns," / ",Se.totals.apps," ",n("monitor.appsWithRuns")]})]}),(0,u.jsxs)("div",{className:"wfc-monitor-card",children:[(0,u.jsx)("span",{children:n("monitor.avgDuration")}),(0,u.jsx)("strong",{children:Se.totals.avgMs===null?"\u2014":Ri(Se.totals.avgMs)}),(0,u.jsxs)("small",{children:[n("monitor.totalDuration")," ",Ri(Se.totals.totalMs)]})]}),(0,u.jsxs)("div",{className:"wfc-monitor-card",children:[(0,u.jsx)("span",{children:n("monitor.totalTokens")}),(0,u.jsx)("strong",{children:$i(Se.totals.totalTokens)}),(0,u.jsxs)("small",{children:[n("monitor.inputTokens")," ",$i(Se.totals.inputTokens)," \xB7 ",n("monitor.outputTokens")," ",$i(Se.totals.outputTokens)]})]})]}),(0,u.jsxs)("div",{className:"wfc-monitor-section-title",children:[n("monitor.byWorkflow")," (",Se.apps.length,")"]}),(0,u.jsxs)("div",{className:"wfc-monitor-apps",children:[(0,u.jsxs)("div",{className:"wfc-monitor-app-row is-head",children:[(0,u.jsx)("span",{children:n("monitor.appColumn")}),(0,u.jsx)("span",{children:n("monitor.runs")}),(0,u.jsx)("span",{children:n("monitor.rate")}),(0,u.jsx)("span",{children:n("monitor.avg")}),(0,u.jsx)("span",{children:n("monitor.tokens")}),(0,u.jsx)("span",{children:n("monitor.lastRun")})]}),Se.apps.map(p=>(0,u.jsxs)("div",{className:"wfc-monitor-app-row",title:p.appId,children:[(0,u.jsx)("span",{className:"wfc-monitor-app-name",children:p.appName}),(0,u.jsx)("span",{children:p.runs}),(0,u.jsx)("span",{children:Dp(p.successRate)}),(0,u.jsx)("span",{children:p.avgMs===null?"\u2014":Ri(p.avgMs)}),(0,u.jsx)("span",{children:$i(p.totalTokens)}),(0,u.jsx)("span",{children:p.lastRunAt?Pi(p.lastRunAt):"\u2014"})]},p.appId))]}),(0,u.jsxs)("div",{className:"wfc-monitor-section-title",children:[n("monitor.recentRuns")," (",Se.recent.length,")"]}),Se.recent.length===0?(0,u.jsx)("div",{className:"wfc-run-empty",children:n("monitor.empty")}):(0,u.jsx)("div",{className:"wfc-monitor-recent",children:Se.recent.map(p=>(0,u.jsxs)("div",{className:"wfc-monitor-recent-row",children:[(0,u.jsx)("span",{className:`wfc-history-status is-${p.status}`,children:p.status==="success"?n("monitor.success"):p.cancelled?n("monitor.cancelled"):n("monitor.failed")}),(0,u.jsx)("span",{className:"wfc-monitor-recent-app",children:p.appName}),(0,u.jsxs)("span",{className:"wfc-monitor-recent-time",children:[Pi(p.startedAt)," \xB7 ",Ri(p.ms)]}),(0,u.jsx)("span",{className:"wfc-monitor-recent-preview",title:p.preview||void 0,children:p.preview||n("monitor.empty")})]},`${p.appId}-${p.id}`))})]}):(0,u.jsx)("div",{className:"wfc-run-empty",children:n("monitor.empty")})]})]})}),So&&(0,u.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:oc,children:(0,u.jsxs)("div",{className:"wfc-kb",role:"dialog","aria-modal":"true","aria-label":n("kb.title"),onClick:p=>p.stopPropagation(),children:[(0,u.jsxs)("div",{className:"wfc-monitor-head",children:[(0,u.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,u.jsx)("strong",{children:n("kb.title")}),(0,u.jsx)("span",{children:n("kb.subtitle")})]}),(0,u.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{gt(Dr??void 0)},disabled:Pr||$e!==null,children:n("kb.refresh")}),(0,u.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:oc,children:n("kb.close")})]})]}),(0,u.jsxs)("div",{className:"wfc-kb-body",children:[$r&&(0,u.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:$r}),(0,u.jsxs)("div",{className:"wfc-kb-layout",children:[(0,u.jsxs)("aside",{className:"wfc-kb-side",children:[(0,u.jsxs)("div",{className:"wfc-kb-section-title",children:[n("kb.title")," (",$n.length,")"]}),(0,u.jsxs)("div",{className:"wfc-kb-create",children:[(0,u.jsx)("input",{value:Eo,onChange:p=>Lr(p.target.value),placeholder:n("kb.name"),"aria-label":n("kb.name")}),(0,u.jsx)("input",{value:Co,onChange:p=>Hr(p.target.value),placeholder:n("kb.description"),"aria-label":n("kb.description")}),(0,u.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{Qp()},disabled:$e!==null,children:n("kb.create")})]}),(0,u.jsx)("div",{className:"wfc-kb-list",children:Pr&&$n.length===0?(0,u.jsx)("div",{className:"wfc-run-empty",children:n("kb.loading")}):$n.length===0?(0,u.jsx)("div",{className:"wfc-run-empty",children:n("kb.empty")}):$n.map(p=>(0,u.jsxs)("button",{type:"button",className:`wfc-kb-item${p.id===Dr?" is-active":""}`,onClick:()=>Jp(p.id),title:p.description||p.name,children:[(0,u.jsx)("span",{className:"wfc-kb-item-name",children:p.name}),(0,u.jsxs)("span",{className:"wfc-kb-item-meta",children:[p.documentCount," docs \xB7 ",p.chunkCount," ",n("kb.chunks")]})]},p.id))})]}),(0,u.jsx)("section",{className:"wfc-kb-main",children:Vi&&!Ne?(0,u.jsx)("div",{className:"wfc-run-empty",children:n("kb.loading")}):Ne?(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("div",{className:"wfc-kb-detail-head",children:[(0,u.jsxs)("div",{className:"wfc-kb-detail-titles",children:[(0,u.jsx)("strong",{children:Ne.name}),Ne.description&&(0,u.jsx)("span",{children:Ne.description}),(0,u.jsxs)("small",{children:[Ne.documentCount," docs \xB7 ",Ne.chunkCount," ",n("kb.chunks")]})]}),(0,u.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:()=>{eh()},disabled:$e!==null,children:n("kb.kbDelete")})]}),(0,u.jsxs)("div",{className:"wfc-kb-section-title",children:[n("kb.documents")," (",Ne.documents.length,")"]}),(0,u.jsx)("div",{className:"wfc-kb-docs",children:Ne.documents.length===0?(0,u.jsx)("div",{className:"wfc-run-empty",children:n("kb.noDocs")}):Ne.documents.map(p=>(0,u.jsxs)("div",{className:"wfc-kb-doc",children:[(0,u.jsxs)("div",{className:"wfc-kb-doc-info",children:[(0,u.jsx)("strong",{children:p.title}),(0,u.jsxs)("small",{children:[p.chars," chars \xB7 ",p.chunks," ",n("kb.chunks")]})]}),(0,u.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{oh(p.id)},disabled:$e!==null,children:n("kb.docDelete")})]},p.id))}),(0,u.jsx)("div",{className:"wfc-kb-section-title",children:n("kb.addDoc")}),(0,u.jsxs)("div",{className:"wfc-kb-form",children:[(0,u.jsxs)("div",{className:"wfc-kb-form-tools",children:[(0,u.jsx)("input",{ref:Kr,type:"file",accept:".txt,.md,.markdown,.json,.csv,.log",style:{display:"none"},onChange:p=>{nh(p)}}),(0,u.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Kr.current?.click(),disabled:$e!==null,children:n("kb.pickFile")}),(0,u.jsx)("span",{children:n("kb.pickFileHint")})]}),(0,u.jsx)("input",{value:Mo,onChange:p=>Ao(p.target.value),placeholder:n("kb.docTitlePlaceholder"),"aria-label":n("kb.docTitle")}),(0,u.jsx)("textarea",{value:To,onChange:p=>Io(p.target.value),placeholder:n("kb.docTextPlaceholder"),"aria-label":n("kb.docText"),rows:5}),(0,u.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{th()},disabled:$e!==null,children:n("kb.docAdd")})]}),(0,u.jsx)("div",{className:"wfc-kb-section-title",children:n("kb.testTitle")}),(0,u.jsxs)("div",{className:"wfc-kb-query",children:[(0,u.jsx)("input",{value:Do,onChange:p=>Fi(p.target.value),placeholder:n("kb.queryPlaceholder"),"aria-label":n("kb.query")}),(0,u.jsxs)("label",{className:"wfc-kb-topk",children:[(0,u.jsx)("span",{children:n("kb.topK")}),(0,u.jsx)("input",{type:"number",min:1,max:10,value:Oo,onChange:p=>zr(Number(p.target.value)||3),"aria-label":n("kb.topK")})]}),(0,u.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{rh()},disabled:$e!==null,children:n($e==="query"?"kb.searching":"kb.search")})]}),mt&&(0,u.jsxs)("div",{className:"wfc-kb-results",ref:Fr,children:[(0,u.jsxs)("div",{className:"wfc-kb-result-meta",children:[mt.totalChunks," ",n("kb.totalChunks")," \xB7 Top ",mt.topK," \xB7 ",mt.tookMs," ms"]}),mt.hits.length===0?(0,u.jsx)("div",{className:"wfc-run-empty",children:n("kb.noHits")}):mt.hits.map((p,N)=>(0,u.jsxs)("div",{className:"wfc-kb-hit",children:[(0,u.jsxs)("div",{className:"wfc-kb-hit-head",children:[(0,u.jsxs)("span",{className:"wfc-kb-hit-rank",children:["#",N+1]}),(0,u.jsx)("strong",{children:p.title}),(0,u.jsxs)("span",{className:"wfc-kb-hit-meta",children:["chunk ",p.chunkIndex+1," \xB7 ",n("kb.score")," ",p.score.toFixed(3)]})]}),(0,u.jsx)("div",{className:"wfc-kb-hit-text",children:p.text})]},`${p.documentId}-${p.chunkIndex}-${N}`))]})]}):(0,u.jsx)("div",{className:"wfc-run-empty",children:n("kb.selectHint")})})]})]})]})}),Kt&&Ve&&U&&(0,u.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:Ql,children:(0,u.jsxs)("div",{className:"wfc-single",role:"dialog","aria-modal":"true","aria-label":n("single.title"),onClick:p=>p.stopPropagation(),children:[(0,u.jsxs)("div",{className:"wfc-monitor-head",children:[(0,u.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,u.jsxs)("strong",{children:[n("single.title")," \xB7 ",U.title]}),(0,u.jsx)("span",{children:n("single.desc")})]}),(0,u.jsx)("span",{className:"wfc-monitor-head-actions",children:(0,u.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Ql,children:n("single.cancel")})})]}),(0,u.jsxs)("div",{className:"wfc-single-body",children:[(0,u.jsxs)("label",{className:"wfc-field",children:[(0,u.jsx)("span",{children:n("single.input")}),(0,u.jsx)("textarea",{value:ht,onChange:p=>Ze(p.target.value),rows:5,placeholder:"{{input}}"})]}),(0,u.jsx)("p",{className:"wfc-inspector-hint",children:n("single.note")}),(0,u.jsx)("div",{className:"wfc-single-actions",children:(0,u.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:Gp,disabled:w!==null,children:n("single.run")})})]})]})})]})}function Hp(){return(0,u.jsxs)("svg",{viewBox:"0 0 20 20",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"1.4","aria-hidden":"true",children:[(0,u.jsx)("rect",{x:"2.2",y:"7.2",width:"5.6",height:"5.6",rx:"1.6"}),(0,u.jsx)("rect",{x:"12.2",y:"2.6",width:"5.6",height:"5.6",rx:"1.6"}),(0,u.jsx)("rect",{x:"12.2",y:"11.8",width:"5.6",height:"5.6",rx:"1.6"}),(0,u.jsx)("path",{d:"M7.8 10h1.6c1.1 0 1.6-.5 1.6-1.6V5.4h1.2M9.4 10h1.6c1.1 0 1.6.5 1.6 1.6v2.9h-0.4",strokeLinecap:"round",strokeLinejoin:"round"})]})}var mx=["slots","locale"];function gx(e){let t=e.locale;e.effect(()=>t.register(Cr,{zh:Jl,en:ex}),"workflow-canvas: locale dictionaries"),e.effect(()=>{let r=document.createElement("style");return r.dataset.plugin="dsh-workflow-canvas",r.textContent=`${bp}
${vp}`,document.head.appendChild(r),()=>{r.remove()}},"workflow-canvas: styles");let n=t.bind(Cr),o=()=>(0,u.jsx)(Yl,{children:(0,u.jsx)(Lp,{locale:t})});e.slots.inject("main",()=>e.slots.register({name:"main",key:Zl,locale:Cr},o)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:Zl,order:20,locale:Cr,label:()=>n("panel")},Hp))}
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
