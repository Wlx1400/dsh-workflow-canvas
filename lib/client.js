var module = { exports: {} }; var exports = module.exports;Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
window.__ModuleLoader__.load({ id: "dsh-workflow-canvas", factory: (require) => {
"use strict";var Lp=Object.create;var $o=Object.defineProperty;var Rp=Object.getOwnPropertyDescriptor;var Hp=Object.getOwnPropertyNames;var zp=Object.getPrototypeOf,Bp=Object.prototype.hasOwnProperty;var Vp=(e,t,n)=>t in e?$o(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var Fr=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),Kp=(e,t)=>{for(var n in t)$o(e,n,{get:t[n],enumerable:!0})},Kl=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Hp(t))!Bp.call(e,r)&&r!==n&&$o(e,r,{get:()=>t[r],enumerable:!(o=Rp(t,r))||o.enumerable});return e};var Hs=(e,t,n)=>(n=e!=null?Lp(zp(e)):{},Kl(t||!e||!e.__esModule?$o(n,"default",{value:e,enumerable:!0}):n,e)),Fp=e=>Kl($o({},"__esModule",{value:!0}),e);var zs=(e,t,n)=>Vp(e,typeof t!="symbol"?t+"":t,n);var Md=Fr(Cd=>{"use strict";var bo=require("react");function Ry(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Hy=typeof Object.is=="function"?Object.is:Ry,zy=bo.useState,By=bo.useEffect,Vy=bo.useLayoutEffect,Ky=bo.useDebugValue;function Fy(e,t){var n=t(),o=zy({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return Vy(function(){r.value=n,r.getSnapshot=t,El(r)&&i({inst:r})},[e,n,t]),By(function(){return El(r)&&i({inst:r}),e(function(){El(r)&&i({inst:r})})},[e]),Ky(n),n}function El(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Hy(e,n)}catch{return!0}}function qy(e,t){return t()}var Yy=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?qy:Fy;Cd.useSyncExternalStore=bo.useSyncExternalStore!==void 0?bo.useSyncExternalStore:Yy});var Id=Fr((mE,Ad)=>{"use strict";Ad.exports=Md()});var Dd=Fr(Td=>{"use strict";var fs=require("react"),Wy=Id();function jy(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Uy=typeof Object.is=="function"?Object.is:jy,Xy=Wy.useSyncExternalStore,Gy=fs.useRef,Zy=fs.useEffect,Qy=fs.useMemo,Jy=fs.useDebugValue;Td.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=Gy(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=Qy(function(){function l(m){if(!c){if(c=!0,d=m,m=o(m),r!==void 0&&s.hasValue){var y=s.value;if(r(y,m))return f=y}return f=m}if(y=f,Uy(d,m))return y;var g=o(m);return r!==void 0&&r(y,g)?(d=m,y):(d=m,f=g)}var c=!1,d,f,u=n===void 0?null:n;return[function(){return l(t())},u===null?void 0:function(){return l(u())}]},[t,n,o,r]);var a=Xy(e,i[0],i[1]);return Zy(function(){s.hasValue=!0,s.value=a},[a]),Jy(a),a}});var Pd=Fr((wE,Od)=>{"use strict";Od.exports=Dd()});var Av={};Kp(Av,{PANEL_ID:()=>Pl,StudioIcon:()=>mp,StudioNodeView:()=>lt,StudioPage:()=>hp,apply:()=>Mv,inject:()=>Cv,nodeTypes:()=>pp});module.exports=Fp(Av);var H=Hs(require("react"),1);var qr=Symbol.for("yaml.alias"),Yr=Symbol.for("yaml.document"),ut=Symbol.for("yaml.map"),Bs=Symbol.for("yaml.pair"),Qe=Symbol.for("yaml.scalar"),zt=Symbol.for("yaml.seq"),qe=Symbol.for("yaml.node.type"),dt=e=>!!e&&typeof e=="object"&&e[qe]===qr,Ct=e=>!!e&&typeof e=="object"&&e[qe]===Yr,ft=e=>!!e&&typeof e=="object"&&e[qe]===ut,pe=e=>!!e&&typeof e=="object"&&e[qe]===Bs,ce=e=>!!e&&typeof e=="object"&&e[qe]===Qe,pt=e=>!!e&&typeof e=="object"&&e[qe]===zt;function ye(e){if(e&&typeof e=="object")switch(e[qe]){case ut:case zt:return!0}return!1}function he(e){if(e&&typeof e=="object")switch(e[qe]){case qr:case ut:case Qe:case zt:return!0}return!1}var Wr=e=>(ce(e)||ye(e))&&!!e.anchor;var We=Symbol("break visit"),Fl=Symbol("skip children"),Mt=Symbol("remove node");function At(e,t){let n=ql(t);Ct(e)?Fn(null,e.contents,n,Object.freeze([e]))===Mt&&(e.contents=null):Fn(null,e,n,Object.freeze([]))}At.BREAK=We;At.SKIP=Fl;At.REMOVE=Mt;function Fn(e,t,n,o){let r=Yl(e,t,n,o);if(he(r)||pe(r))return Wl(e,o,r),Fn(e,r,n,o);if(typeof r!="symbol"){if(ye(t)){o=Object.freeze(o.concat(t));for(let i=0;i<t.items.length;++i){let s=Fn(i,t.items[i],n,o);if(typeof s=="number")i=s-1;else{if(s===We)return We;s===Mt&&(t.items.splice(i,1),i-=1)}}}else if(pe(t)){o=Object.freeze(o.concat(t));let i=Fn("key",t.key,n,o);if(i===We)return We;i===Mt&&(t.key=null);let s=Fn("value",t.value,n,o);if(s===We)return We;s===Mt&&(t.value=null)}}return r}async function jr(e,t){let n=ql(t);Ct(e)?await qn(null,e.contents,n,Object.freeze([e]))===Mt&&(e.contents=null):await qn(null,e,n,Object.freeze([]))}jr.BREAK=We;jr.SKIP=Fl;jr.REMOVE=Mt;async function qn(e,t,n,o){let r=await Yl(e,t,n,o);if(he(r)||pe(r))return Wl(e,o,r),qn(e,r,n,o);if(typeof r!="symbol"){if(ye(t)){o=Object.freeze(o.concat(t));for(let i=0;i<t.items.length;++i){let s=await qn(i,t.items[i],n,o);if(typeof s=="number")i=s-1;else{if(s===We)return We;s===Mt&&(t.items.splice(i,1),i-=1)}}}else if(pe(t)){o=Object.freeze(o.concat(t));let i=await qn("key",t.key,n,o);if(i===We)return We;i===Mt&&(t.key=null);let s=await qn("value",t.value,n,o);if(s===We)return We;s===Mt&&(t.value=null)}}return r}function ql(e){return typeof e=="object"&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function Yl(e,t,n,o){if(typeof n=="function")return n(e,t,o);if(ft(t))return n.Map?.(e,t,o);if(pt(t))return n.Seq?.(e,t,o);if(pe(t))return n.Pair?.(e,t,o);if(ce(t))return n.Scalar?.(e,t,o);if(dt(t))return n.Alias?.(e,t,o)}function Wl(e,t,n){let o=t[t.length-1];if(ye(o))o.items[e]=n;else if(pe(o))e==="key"?o.key=n:o.value=n;else if(Ct(o))o.contents=n;else{let r=dt(o)?"alias":"scalar";throw new Error(`Cannot replace node with ${r} parent`)}}var qp={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},Yp=e=>e.replace(/[!,[\]{}]/g,t=>qp[t]),It=class e{constructor(t,n){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,t),this.tags=Object.assign({},e.defaultTags,n)}clone(){let t=new e(this.yaml,this.tags);return t.docStart=this.docStart,t}atDocument(){let t=new e(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},e.defaultTags);break}return t}add(t,n){this.atNextDocument&&(this.yaml={explicit:e.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},e.defaultTags),this.atNextDocument=!1);let o=t.trim().split(/[ \t]+/),r=o.shift();switch(r){case"%TAG":{if(o.length!==2&&(n(0,"%TAG directive should contain exactly two parts"),o.length<2))return!1;let[i,s]=o;return this.tags[i]=s,!0}case"%YAML":{if(this.yaml.explicit=!0,o.length!==1)return n(0,"%YAML directive should contain exactly one part"),!1;let[i]=o;if(i==="1.1"||i==="1.2")return this.yaml.version=i,!0;{let s=/^\d+\.\d+$/.test(i);return n(6,`Unsupported YAML version ${i}`,s),!1}}default:return n(0,`Unknown directive ${r}`,!0),!1}}tagName(t,n){if(t==="!")return"!";if(t[0]!=="!")return n(`Not a valid tag: ${t}`),null;if(t[1]==="<"){let s=t.slice(2,-1);return s==="!"||s==="!!"?(n(`Verbatim tags aren't resolved, so ${t} is invalid.`),null):(t[t.length-1]!==">"&&n("Verbatim tags must end with a >"),s)}let[,o,r]=t.match(/^(.*!)([^!]*)$/s);r||n(`The ${t} tag has no suffix`);let i=this.tags[o];if(i)try{return i+decodeURIComponent(r)}catch(s){return n(String(s)),null}return o==="!"?t:(n(`Could not resolve tag: ${t}`),null)}tagString(t){for(let[n,o]of Object.entries(this.tags))if(t.startsWith(o))return n+Yp(t.substring(o.length));return t[0]==="!"?t:`!<${t}>`}toString(t){let n=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],o=Object.entries(this.tags),r;if(t&&o.length>0&&he(t.contents)){let i={};At(t.contents,(s,a)=>{he(a)&&a.tag&&(i[a.tag]=!0)}),r=Object.keys(i)}else r=[];for(let[i,s]of o)i==="!!"&&s==="tag:yaml.org,2002:"||(!t||r.some(a=>a.startsWith(s)))&&n.push(`%TAG ${i} ${s}`);return n.join(`
`)}};It.defaultYaml={explicit:!1,version:"1.2"};It.defaultTags={"!!":"tag:yaml.org,2002:"};function Ur(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let n=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw new Error(n)}return!0}function Vs(e){let t=new Set;return At(e,{Value(n,o){o.anchor&&t.add(o.anchor)}}),t}function Ks(e,t){for(let n=1;;++n){let o=`${e}${n}`;if(!t.has(o))return o}}function jl(e,t){let n=[],o=new Map,r=null;return{onAnchor:i=>{n.push(i),r??(r=Vs(e));let s=Ks(t,r);return r.add(s),s},setAnchors:()=>{for(let i of n){let s=o.get(i);if(typeof s=="object"&&s.anchor&&(ce(s.node)||ye(s.node)))s.node.anchor=s.anchor;else{let a=new Error("Failed to resolve repeated object (this should not happen)");throw a.source=i,a}}},sourceObjects:o}}function en(e,t,n,o){if(o&&typeof o=="object")if(Array.isArray(o))for(let r=0,i=o.length;r<i;++r){let s=o[r],a=en(e,o,String(r),s);a===void 0?delete o[r]:a!==s&&(o[r]=a)}else if(o instanceof Map)for(let r of Array.from(o.keys())){let i=o.get(r),s=en(e,o,r,i);s===void 0?o.delete(r):s!==i&&o.set(r,s)}else if(o instanceof Set)for(let r of Array.from(o)){let i=en(e,o,r,r);i===void 0?o.delete(r):i!==r&&(o.delete(r),o.add(i))}else for(let[r,i]of Object.entries(o)){let s=en(e,o,r,i);s===void 0?delete o[r]:s!==i&&(o[r]=s)}return e.call(t,n,o)}function Oe(e,t,n){if(Array.isArray(e))return e.map((o,r)=>Oe(o,String(r),n));if(e&&typeof e.toJSON=="function"){if(!n||!Wr(e))return e.toJSON(t,n);let o={aliasCount:0,count:1,res:void 0};n.anchors.set(e,o),n.onCreate=i=>{o.res=i,delete n.onCreate};let r=e.toJSON(t,n);return n.onCreate&&n.onCreate(r),r}return typeof e=="bigint"&&!n?.keep?Number(e):e}var tn=class{constructor(t){Object.defineProperty(this,qe,{value:t})}clone(){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(t.range=this.range.slice()),t}toJS(t,{mapAsMap:n,maxAliasCount:o,onAnchor:r,reviver:i}={}){if(!Ct(t))throw new TypeError("A document argument is required");let s={anchors:new Map,doc:t,keep:!0,mapAsMap:n===!0,mapKeyWarned:!1,maxAliasCount:typeof o=="number"?o:100},a=Oe(this,"",s);if(typeof r=="function")for(let{count:l,res:c}of s.anchors.values())r(c,l);return typeof i=="function"?en(i,{"":a},"",a):a}};var Bt=class extends tn{constructor(t){super(qr),this.source=t,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(t,n){if(n?.maxAliasCount===0)throw new ReferenceError("Alias resolution is disabled");let o;n?.aliasResolveCache?o=n.aliasResolveCache:(o=[],At(t,{Node:(i,s)=>{(dt(s)||Wr(s))&&o.push(s)}}),n&&(n.aliasResolveCache=o));let r;for(let i of o){if(i===this)break;i.anchor===this.source&&(r=i)}if(r&&n){let{anchors:i,doc:s,maxAliasCount:a}=n,l=i.get(r);if(l||(Oe(r,null,n),l=i.get(r)),l?.res===void 0){let c="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(c)}if(a>=0&&(l.count+=1,l.aliasCount===0&&(l.aliasCount=Xr(s,r,i)),l.count*l.aliasCount>a)){let c="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(c)}}return r}toJSON(t,n){if(!n)return{source:this.source};let o=this.resolve(n.doc,n);if(!o){let r=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(r)}return n.anchors.get(o).res}toString(t,n,o){let r=`*${this.source}`;if(t){if(Ur(this.source),t.options.verifyAliasOrder&&!t.anchors.has(this.source)){let i=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(i)}if(t.implicitKey)return`${r} `}return r}};function Xr(e,t,n){if(dt(t)){let o=t.resolve(e),r=n&&o&&n.get(o);return r?r.count*r.aliasCount:0}else if(ye(t)){let o=0;for(let r of t.items){let i=Xr(e,r,n);i>o&&(o=i)}return o}else if(pe(t)){let o=Xr(e,t.key,n),r=Xr(e,t.value,n);return Math.max(o,r)}return 1}var Gr=e=>!e||typeof e!="function"&&typeof e!="object",J=class extends tn{constructor(t){super(Qe),this.value=t}toJSON(t,n){return n?.keep?this.value:Oe(this.value,t,n)}toString(){return String(this.value)}};J.BLOCK_FOLDED="BLOCK_FOLDED";J.BLOCK_LITERAL="BLOCK_LITERAL";J.PLAIN="PLAIN";J.QUOTE_DOUBLE="QUOTE_DOUBLE";J.QUOTE_SINGLE="QUOTE_SINGLE";var Wp="tag:yaml.org,2002:";function jp(e,t,n){if(t){let o=n.filter(i=>i.tag===t),r=o.find(i=>!i.format)??o[0];if(!r)throw new Error(`Tag ${t} not found`);return r}return n.find(o=>o.identify?.(e)&&!o.format)}function Vt(e,t,n){if(Ct(e)&&(e=e.contents),he(e))return e;if(pe(e)){let f=n.schema[ut].createNode?.(n.schema,null,n);return f.items.push(e),f}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<"u"&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:o,onAnchor:r,onTagObj:i,schema:s,sourceObjects:a}=n,l;if(o&&e&&typeof e=="object"){if(l=a.get(e),l)return l.anchor??(l.anchor=r(e)),new Bt(l.anchor);l={anchor:null,node:null},a.set(e,l)}t?.startsWith("!!")&&(t=Wp+t.slice(2));let c=jp(e,t,s.tags);if(!c){if(e&&typeof e.toJSON=="function"&&(e=e.toJSON()),!e||typeof e!="object"){let f=new J(e);return l&&(l.node=f),f}c=e instanceof Map?s[ut]:Symbol.iterator in Object(e)?s[zt]:s[ut]}i&&(i(c),delete n.onTagObj);let d=c?.createNode?c.createNode(n.schema,e,n):typeof c?.nodeClass?.from=="function"?c.nodeClass.from(n.schema,e,n):new J(e);return t?d.tag=t:c.default||(d.tag=c.tag),l&&(l.node=d),d}function Lo(e,t,n){let o=n;for(let r=t.length-1;r>=0;--r){let i=t[r];if(typeof i=="number"&&Number.isInteger(i)&&i>=0){let s=[];s[i]=o,o=s}else o=new Map([[i,o]])}return Vt(o,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:e,sourceObjects:new Map})}var Wn=e=>e==null||typeof e=="object"&&!!e[Symbol.iterator]().next().done,Yn=class extends tn{constructor(t,n){super(t),Object.defineProperty(this,"schema",{value:n,configurable:!0,enumerable:!1,writable:!0})}clone(t){let n=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return t&&(n.schema=t),n.items=n.items.map(o=>he(o)||pe(o)?o.clone(t):o),this.range&&(n.range=this.range.slice()),n}addIn(t,n){if(Wn(t))this.add(n);else{let[o,...r]=t,i=this.get(o,!0);if(ye(i))i.addIn(r,n);else if(i===void 0&&this.schema)this.set(o,Lo(this.schema,r,n));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}deleteIn(t){let[n,...o]=t;if(o.length===0)return this.delete(n);let r=this.get(n,!0);if(ye(r))return r.deleteIn(o);throw new Error(`Expected YAML collection at ${n}. Remaining path: ${o}`)}getIn(t,n){let[o,...r]=t,i=this.get(o,!0);return r.length===0?!n&&ce(i)?i.value:i:ye(i)?i.getIn(r,n):void 0}hasAllNullValues(t){return this.items.every(n=>{if(!pe(n))return!1;let o=n.value;return o==null||t&&ce(o)&&o.value==null&&!o.commentBefore&&!o.comment&&!o.tag})}hasIn(t){let[n,...o]=t;if(o.length===0)return this.has(n);let r=this.get(n,!0);return ye(r)?r.hasIn(o):!1}setIn(t,n){let[o,...r]=t;if(r.length===0)this.set(o,n);else{let i=this.get(o,!0);if(ye(i))i.setIn(r,n);else if(i===void 0&&this.schema)this.set(o,Lo(this.schema,r,n));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}};var Ul=e=>e.replace(/^(?!$)(?: $)?/gm,"#");function rt(e,t){return/^\n+$/.test(e)?e.substring(1):t?e.replace(/^(?! *$)/gm,t):e}var Tt=(e,t,n)=>e.endsWith(`
`)?rt(n,t):n.includes(`
`)?`
`+rt(n,t):(e.endsWith(" ")?"":" ")+n;var Fs="flow",Zr="block",Ro="quoted";function Ho(e,t,n="flow",{indentAtStart:o,lineWidth:r=80,minContentWidth:i=20,onFold:s,onOverflow:a}={}){if(!r||r<0)return e;r<i&&(i=0);let l=Math.max(1+i,1+r-t.length);if(e.length<=l)return e;let c=[],d={},f=r-t.length;typeof o=="number"&&(o>r-Math.max(2,i)?c.push(0):f=r-o);let u,m,y=!1,g=-1,b=-1,v=-1;n===Zr&&(g=Xl(e,g,t.length),g!==-1&&(f=g+l));for(let w;w=e[g+=1];){if(n===Ro&&w==="\\"){switch(b=g,e[g+1]){case"x":g+=3;break;case"u":g+=5;break;case"U":g+=9;break;default:g+=1}v=g}if(w===`
`)n===Zr&&(g=Xl(e,g,t.length)),f=g+t.length+l,u=void 0;else{if(w===" "&&m&&m!==" "&&m!==`
`&&m!=="	"){let x=e[g+1];x&&x!==" "&&x!==`
`&&x!=="	"&&(u=g)}if(g>=f)if(u)c.push(u),f=u+l,u=void 0;else if(n===Ro){for(;m===" "||m==="	";)m=w,w=e[g+=1],y=!0;let x=g>v+1?g-2:b-1;if(d[x])return e;c.push(x),d[x]=!0,f=x+l,u=void 0}else y=!0}m=w}if(y&&a&&a(),c.length===0)return e;s&&s();let S=e.slice(0,c[0]);for(let w=0;w<c.length;++w){let x=c[w],_=c[w+1]||e.length;x===0?S=`
${t}${e.slice(0,_)}`:(n===Ro&&d[x]&&(S+=`${e[x]}\\`),S+=`
${t}${e.slice(x+1,_)}`)}return S}function Xl(e,t,n){let o=t,r=t+1,i=e[r];for(;i===" "||i==="	";)if(t<r+n)i=e[++t];else{do i=e[++t];while(i&&i!==`
`);o=t,r=t+1,i=e[r]}return o}var Jr=(e,t)=>({indentAtStart:t?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),ei=e=>/^(%|---|\.\.\.)/m.test(e);function Up(e,t,n){if(!t||t<0)return!1;let o=t-n,r=e.length;if(r<=o)return!1;for(let i=0,s=0;i<r;++i)if(e[i]===`
`){if(i-s>o)return!0;if(s=i+1,r-s<=o)return!1}return!0}function zo(e,t){let n=JSON.stringify(e);if(t.options.doubleQuotedAsJSON)return n;let{implicitKey:o}=t,r=t.options.doubleQuotedMinMultiLineLength,i=t.indent||(ei(e)?"  ":""),s="",a=0;for(let l=0,c=n[l];c;c=n[++l])if(c===" "&&n[l+1]==="\\"&&n[l+2]==="n"&&(s+=n.slice(a,l)+"\\ ",l+=1,a=l,c="\\"),c==="\\")switch(n[l+1]){case"u":{s+=n.slice(a,l);let d=n.substr(l+2,4);switch(d){case"0000":s+="\\0";break;case"0007":s+="\\a";break;case"000b":s+="\\v";break;case"001b":s+="\\e";break;case"0085":s+="\\N";break;case"00a0":s+="\\_";break;case"2028":s+="\\L";break;case"2029":s+="\\P";break;default:d.substr(0,2)==="00"?s+="\\x"+d.substr(2):s+=n.substr(l,6)}l+=5,a=l+1}break;case"n":if(o||n[l+2]==='"'||n.length<r)l+=1;else{for(s+=n.slice(a,l)+`

`;n[l+2]==="\\"&&n[l+3]==="n"&&n[l+4]!=='"';)s+=`
`,l+=2;s+=i,n[l+2]===" "&&(s+="\\"),l+=1,a=l+1}break;default:l+=1}return s=a?s+n.slice(a):n,o?s:Ho(s,i,Ro,Jr(t,!1))}function qs(e,t){if(t.options.singleQuote===!1||t.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return zo(e,t);let n=t.indent||(ei(e)?"  ":""),o="'"+e.replace(/'/g,"''").replace(/\n+/g,`$&
${n}`)+"'";return t.implicitKey?o:Ho(o,n,Fs,Jr(t,!1))}function jn(e,t){let{singleQuote:n}=t.options,o;if(n===!1)o=zo;else{let r=e.includes('"'),i=e.includes("'");r&&!i?o=qs:i&&!r?o=zo:o=n?qs:zo}return o(e,t)}var Ys;try{Ys=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{Ys=/\n+(?!\n|$)/g}function Qr({comment:e,type:t,value:n},o,r,i){let{blockQuote:s,commentString:a,lineWidth:l}=o.options;if(!s||/\n[\t ]+$/.test(n))return jn(n,o);let c=o.indent||(o.forceBlockIndent||ei(n)?"  ":""),d=s==="literal"?!0:s==="folded"||t===J.BLOCK_FOLDED?!1:t===J.BLOCK_LITERAL?!0:!Up(n,l,c.length);if(!n)return d?`|
`:`>
`;let f,u;for(u=n.length;u>0;--u){let _=n[u-1];if(_!==`
`&&_!=="	"&&_!==" ")break}let m=n.substring(u),y=m.indexOf(`
`);y===-1?f="-":n===m||y!==m.length-1?(f="+",i&&i()):f="",m&&(n=n.slice(0,-m.length),m[m.length-1]===`
`&&(m=m.slice(0,-1)),m=m.replace(Ys,`$&${c}`));let g=!1,b,v=-1;for(b=0;b<n.length;++b){let _=n[b];if(_===" ")g=!0;else if(_===`
`)v=b;else break}let S=n.substring(0,v<b?v+1:b);S&&(n=n.substring(S.length),S=S.replace(/\n+/g,`$&${c}`));let x=(g?c?"2":"1":"")+f;if(e&&(x+=" "+a(e.replace(/ ?[\r\n]+/g," ")),r&&r()),!d){let _=n.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${c}`),N=!1,A=Jr(o,!0);s!=="folded"&&t!==J.BLOCK_FOLDED&&(A.onOverflow=()=>{N=!0});let E=Ho(`${S}${_}${m}`,c,Zr,A);if(!N)return`>${x}
${c}${E}`}return n=n.replace(/\n+/g,`$&${c}`),`|${x}
${c}${S}${n}${m}`}function Xp(e,t,n,o){let{type:r,value:i}=e,{actualString:s,implicitKey:a,indent:l,indentStep:c,inFlow:d}=t;if(a&&i.includes(`
`)||d&&/[[\]{},]/.test(i))return jn(i,t);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(i))return a||d||!i.includes(`
`)?jn(i,t):Qr(e,t,n,o);if(!a&&!d&&r!==J.PLAIN&&i.includes(`
`))return Qr(e,t,n,o);if(ei(i)){if(l==="")return t.forceBlockIndent=!0,Qr(e,t,n,o);if(a&&l===c)return jn(i,t)}let f=i.replace(/\n+/g,`$&
${l}`);if(s){let u=g=>g.default&&g.tag!=="tag:yaml.org,2002:str"&&g.test?.test(f),{compat:m,tags:y}=t.doc.schema;if(y.some(u)||m?.some(u))return jn(i,t)}return a?f:Ho(f,l,Fs,Jr(t,!1))}function xn(e,t,n,o){let{implicitKey:r,inFlow:i}=t,s=typeof e.value=="string"?e:Object.assign({},e,{value:String(e.value)}),{type:a}=e;a!==J.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(s.value)&&(a=J.QUOTE_DOUBLE);let l=d=>{switch(d){case J.BLOCK_FOLDED:case J.BLOCK_LITERAL:return r||i?jn(s.value,t):Qr(s,t,n,o);case J.QUOTE_DOUBLE:return zo(s.value,t);case J.QUOTE_SINGLE:return qs(s.value,t);case J.PLAIN:return Xp(s,t,n,o);default:return null}},c=l(a);if(c===null){let{defaultKeyType:d,defaultStringType:f}=t.options,u=r&&d||f;if(c=l(u),c===null)throw new Error(`Unsupported default string type ${u}`)}return c}function ti(e,t){let n=Object.assign({blockQuote:!0,commentString:Ul,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},e.schema.toStringOptions,t),o;switch(n.collectionStyle){case"block":o=!1;break;case"flow":o=!0;break;default:o=null}return{anchors:new Set,doc:e,flowCollectionPadding:n.flowCollectionPadding?" ":"",indent:"",indentStep:typeof n.indent=="number"?" ".repeat(n.indent):"  ",inFlow:o,options:n}}function Gp(e,t){if(t.tag){let r=e.filter(i=>i.tag===t.tag);if(r.length>0)return r.find(i=>i.format===t.format)??r[0]}let n,o;if(ce(t)){o=t.value;let r=e.filter(i=>i.identify?.(o));if(r.length>1){let i=r.filter(s=>s.test);i.length>0&&(r=i)}n=r.find(i=>i.format===t.format)??r.find(i=>!i.format)}else o=t,n=e.find(r=>r.nodeClass&&o instanceof r.nodeClass);if(!n){let r=o?.constructor?.name??(o===null?"null":typeof o);throw new Error(`Tag not resolved for ${r} value`)}return n}function Zp(e,t,{anchors:n,doc:o}){if(!o.directives)return"";let r=[],i=(ce(e)||ye(e))&&e.anchor;i&&Ur(i)&&(n.add(i),r.push(`&${i}`));let s=e.tag??(t.default?null:t.tag);return s&&r.push(o.directives.tagString(s)),r.join(" ")}function Kt(e,t,n,o){if(pe(e))return e.toString(t,n,o);if(dt(e)){if(t.doc.directives)return e.toString(t);if(t.resolvedAliases?.has(e))throw new TypeError("Cannot stringify circular structure without alias nodes");t.resolvedAliases?t.resolvedAliases.add(e):t.resolvedAliases=new Set([e]),e=e.resolve(t.doc)}let r,i=he(e)?e:t.doc.createNode(e,{onTagObj:l=>r=l});r??(r=Gp(t.doc.schema.tags,i));let s=Zp(i,r,t);s.length>0&&(t.indentAtStart=(t.indentAtStart??0)+s.length+1);let a=typeof r.stringify=="function"?r.stringify(i,t,n,o):ce(i)?xn(i,t,n,o):i.toString(t,n,o);return s?ce(i)||a[0]==="{"||a[0]==="["?`${s} ${a}`:`${s}
${t.indent}${a}`:a}function Gl({key:e,value:t},n,o,r){let{allNullValues:i,doc:s,indent:a,indentStep:l,options:{commentString:c,indentSeq:d,simpleKeys:f}}=n,u=he(e)&&e.comment||null;if(f){if(u)throw new Error("With simple keys, key nodes cannot have comments");if(ye(e)||!he(e)&&typeof e=="object"){let A="With simple keys, collection cannot be used as a key value";throw new Error(A)}}let m=!f&&(!e||u&&t==null&&!n.inFlow||ye(e)||(ce(e)?e.type===J.BLOCK_FOLDED||e.type===J.BLOCK_LITERAL:typeof e=="object"));n=Object.assign({},n,{allNullValues:!1,implicitKey:!m&&(f||!i),indent:a+l});let y=!1,g=!1,b=Kt(e,n,()=>y=!0,()=>g=!0);if(!m&&!n.inFlow&&b.length>1024){if(f)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");m=!0}if(n.inFlow){if(i||t==null)return y&&o&&o(),b===""?"?":m?`? ${b}`:b}else if(i&&!f||t==null&&m)return b=`? ${b}`,u&&!y?b+=Tt(b,n.indent,c(u)):g&&r&&r(),b;y&&(u=null),m?(u&&(b+=Tt(b,n.indent,c(u))),b=`? ${b}
${a}:`):(b=`${b}:`,u&&(b+=Tt(b,n.indent,c(u))));let v,S,w;he(t)?(v=!!t.spaceBefore,S=t.commentBefore,w=t.comment):(v=!1,S=null,w=null,t&&typeof t=="object"&&(t=s.createNode(t))),n.implicitKey=!1,!m&&!u&&ce(t)&&(n.indentAtStart=b.length+1),g=!1,!d&&l.length>=2&&!n.inFlow&&!m&&pt(t)&&!t.flow&&!t.tag&&!t.anchor&&(n.indent=n.indent.substring(2));let x=!1,_=Kt(t,n,()=>x=!0,()=>g=!0),N=" ";if(u||v||S){if(N=v?`
`:"",S){let A=c(S);N+=`
${rt(A,n.indent)}`}_===""&&!n.inFlow?N===`
`&&w&&(N=`

`):N+=`
${n.indent}`}else if(!m&&ye(t)){let A=_[0],E=_.indexOf(`
`),T=E!==-1,Y=n.inFlow??t.flow??t.items.length===0;if(T||!Y){let z=!1;if(T&&(A==="&"||A==="!")){let V=_.indexOf(" ");A==="&"&&V!==-1&&V<E&&_[V+1]==="!"&&(V=_.indexOf(" ",V+1)),(V===-1||E<V)&&(z=!0)}z||(N=`
${n.indent}`)}}else(_===""||_[0]===`
`)&&(N="");return b+=N+_,n.inFlow?x&&o&&o():w&&!x?b+=Tt(b,n.indent,c(w)):g&&r&&r(),b}function ni(e,t){(e==="debug"||e==="warn")&&console.warn(t)}var oi="<<",ht={identify:e=>e===oi||typeof e=="symbol"&&e.description===oi,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new J(Symbol(oi)),{addToJSMap:js}),stringify:()=>oi},Zl=(e,t)=>(ht.identify(t)||ce(t)&&(!t.type||t.type===J.PLAIN)&&ht.identify(t.value))&&e?.doc.schema.tags.some(n=>n.tag===ht.tag&&n.default);function js(e,t,n){let o=Ql(e,n);if(pt(o))for(let r of o.items)Ws(e,t,r);else if(Array.isArray(o))for(let r of o)Ws(e,t,r);else Ws(e,t,o)}function Ws(e,t,n){let o=Ql(e,n);if(!ft(o))throw new Error("Merge sources must be maps or map aliases");let r=o.toJSON(null,e,Map);for(let[i,s]of r)t instanceof Map?t.has(i)||t.set(i,s):t instanceof Set?t.add(i):Object.prototype.hasOwnProperty.call(t,i)||Object.defineProperty(t,i,{value:s,writable:!0,enumerable:!0,configurable:!0});return t}function Ql(e,t){return e&&dt(t)?t.resolve(e.doc,e):t}function ri(e,t,{key:n,value:o}){if(he(n)&&n.addToJSMap)n.addToJSMap(e,t,o);else if(Zl(e,n))js(e,t,o);else{let r=Oe(n,"",e);if(t instanceof Map)t.set(r,Oe(o,r,e));else if(t instanceof Set)t.add(r);else{let i=Qp(n,r,e),s=Oe(o,i,e);i in t?Object.defineProperty(t,i,{value:s,writable:!0,enumerable:!0,configurable:!0}):t[i]=s}}return t}function Qp(e,t,n){if(t===null)return"";if(typeof t!="object")return String(t);if(he(e)&&n?.doc){let o=ti(n.doc,{});o.anchors=new Set;for(let i of n.anchors.keys())o.anchors.add(i.anchor);o.inFlow=!0,o.inStringifyKey=!0;let r=e.toString(o);if(!n.mapKeyWarned){let i=JSON.stringify(r);i.length>40&&(i=i.substring(0,36)+'..."'),ni(n.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${i}. Set mapAsMap: true to use object keys.`),n.mapKeyWarned=!0}return r}return JSON.stringify(t)}function Un(e,t,n){let o=Vt(e,void 0,n),r=Vt(t,void 0,n);return new Ee(o,r)}var Ee=class e{constructor(t,n=null){Object.defineProperty(this,qe,{value:Bs}),this.key=t,this.value=n}clone(t){let{key:n,value:o}=this;return he(n)&&(n=n.clone(t)),he(o)&&(o=o.clone(t)),new e(n,o)}toJSON(t,n){let o=n?.mapAsMap?new Map:{};return ri(n,o,this)}toString(t,n,o){return t?.doc?Gl(this,t,n,o):JSON.stringify(this)}};function si(e,t,n){return(t.inFlow??e.flow?eh:Jp)(e,t,n)}function Jp({comment:e,items:t},n,{blockItemPrefix:o,flowChars:r,itemIndent:i,onChompKeep:s,onComment:a}){let{indent:l,options:{commentString:c}}=n,d=Object.assign({},n,{indent:i,type:null}),f=!1,u=[];for(let y=0;y<t.length;++y){let g=t[y],b=null;if(he(g))!f&&g.spaceBefore&&u.push(""),ii(n,u,g.commentBefore,f),g.comment&&(b=g.comment);else if(pe(g)){let S=he(g.key)?g.key:null;S&&(!f&&S.spaceBefore&&u.push(""),ii(n,u,S.commentBefore,f))}f=!1;let v=Kt(g,d,()=>b=null,()=>f=!0);b&&(v+=Tt(v,i,c(b))),f&&b&&(f=!1),u.push(o+v)}let m;if(u.length===0)m=r.start+r.end;else{m=u[0];for(let y=1;y<u.length;++y){let g=u[y];m+=g?`
${l}${g}`:`
`}}return e?(m+=`
`+rt(c(e),l),a&&a()):f&&s&&s(),m}function eh({items:e},t,{flowChars:n,itemIndent:o}){let{indent:r,indentStep:i,flowCollectionPadding:s,options:{commentString:a}}=t;o+=i;let l=Object.assign({},t,{indent:o,inFlow:!0,type:null}),c=!1,d=0,f=[];for(let y=0;y<e.length;++y){let g=e[y],b=null;if(he(g))g.spaceBefore&&f.push(""),ii(t,f,g.commentBefore,!1),g.comment&&(b=g.comment);else if(pe(g)){let S=he(g.key)?g.key:null;S&&(S.spaceBefore&&f.push(""),ii(t,f,S.commentBefore,!1),S.comment&&(c=!0));let w=he(g.value)?g.value:null;w?(w.comment&&(b=w.comment),w.commentBefore&&(c=!0)):g.value==null&&S?.comment&&(b=S.comment)}b&&(c=!0);let v=Kt(g,l,()=>b=null);c||(c=f.length>d||v.includes(`
`)),y<e.length-1?v+=",":t.options.trailingComma&&(t.options.lineWidth>0&&(c||(c=f.reduce((S,w)=>S+w.length+2,2)+(v.length+2)>t.options.lineWidth)),c&&(v+=",")),b&&(v+=Tt(v,o,a(b))),f.push(v),d=f.length}let{start:u,end:m}=n;if(f.length===0)return u+m;if(!c){let y=f.reduce((g,b)=>g+b.length+2,2);c=t.options.lineWidth>0&&y>t.options.lineWidth}if(c){let y=u;for(let g of f)y+=g?`
${i}${r}${g}`:`
`;return`${y}
${r}${m}`}else return`${u}${s}${f.join(" ")}${s}${m}`}function ii({indent:e,options:{commentString:t}},n,o,r){if(o&&r&&(o=o.replace(/^\n+/,"")),o){let i=rt(t(o),e);n.push(i.trimStart())}}function nn(e,t){let n=ce(t)?t.value:t;for(let o of e)if(pe(o)&&(o.key===t||o.key===n||ce(o.key)&&o.key.value===n))return o}var Ie=class extends Yn{static get tagName(){return"tag:yaml.org,2002:map"}constructor(t){super(ut,t),this.items=[]}static from(t,n,o){let{keepUndefined:r,replacer:i}=o,s=new this(t),a=(l,c)=>{if(typeof i=="function")c=i.call(n,l,c);else if(Array.isArray(i)&&!i.includes(l))return;(c!==void 0||r)&&s.items.push(Un(l,c,o))};if(n instanceof Map)for(let[l,c]of n)a(l,c);else if(n&&typeof n=="object")for(let l of Object.keys(n))a(l,n[l]);return typeof t.sortMapEntries=="function"&&s.items.sort(t.sortMapEntries),s}add(t,n){let o;pe(t)?o=t:!t||typeof t!="object"||!("key"in t)?o=new Ee(t,t?.value):o=new Ee(t.key,t.value);let r=nn(this.items,o.key),i=this.schema?.sortMapEntries;if(r){if(!n)throw new Error(`Key ${o.key} already set`);ce(r.value)&&Gr(o.value)?r.value.value=o.value:r.value=o.value}else if(i){let s=this.items.findIndex(a=>i(o,a)<0);s===-1?this.items.push(o):this.items.splice(s,0,o)}else this.items.push(o)}delete(t){let n=nn(this.items,t);return n?this.items.splice(this.items.indexOf(n),1).length>0:!1}get(t,n){let r=nn(this.items,t)?.value;return(!n&&ce(r)?r.value:r)??void 0}has(t){return!!nn(this.items,t)}set(t,n){this.add(new Ee(t,n),!0)}toJSON(t,n,o){let r=o?new o:n?.mapAsMap?new Map:{};n?.onCreate&&n.onCreate(r);for(let i of this.items)ri(n,r,i);return r}toString(t,n,o){if(!t)return JSON.stringify(this);for(let r of this.items)if(!pe(r))throw new Error(`Map items must all be pairs; found ${JSON.stringify(r)} instead`);return!t.allNullValues&&this.hasAllNullValues(!1)&&(t=Object.assign({},t,{allNullValues:!0})),si(this,t,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:t.indent||"",onChompKeep:o,onComment:n})}};var mt={collection:"map",default:!0,nodeClass:Ie,tag:"tag:yaml.org,2002:map",resolve(e,t){return ft(e)||t("Expected a mapping for this tag"),e},createNode:(e,t,n)=>Ie.from(e,t,n)};var ze=class extends Yn{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(t){super(zt,t),this.items=[]}add(t){this.items.push(t)}delete(t){let n=ai(t);return typeof n!="number"?!1:this.items.splice(n,1).length>0}get(t,n){let o=ai(t);if(typeof o!="number")return;let r=this.items[o];return!n&&ce(r)?r.value:r}has(t){let n=ai(t);return typeof n=="number"&&n<this.items.length}set(t,n){let o=ai(t);if(typeof o!="number")throw new Error(`Expected a valid index, not ${t}.`);let r=this.items[o];ce(r)&&Gr(n)?r.value=n:this.items[o]=n}toJSON(t,n){let o=[];n?.onCreate&&n.onCreate(o);let r=0;for(let i of this.items)o.push(Oe(i,String(r++),n));return o}toString(t,n,o){return t?si(this,t,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(t.indent||"")+"  ",onChompKeep:o,onComment:n}):JSON.stringify(this)}static from(t,n,o){let{replacer:r}=o,i=new this(t);if(n&&Symbol.iterator in Object(n)){let s=0;for(let a of n){if(typeof r=="function"){let l=n instanceof Set?a:String(s++);a=r.call(n,l,a)}i.items.push(Vt(a,void 0,o))}}return i}};function ai(e){let t=ce(e)?e.value:e;return t&&typeof t=="string"&&(t=Number(t)),typeof t=="number"&&Number.isInteger(t)&&t>=0?t:null}var gt={collection:"seq",default:!0,nodeClass:ze,tag:"tag:yaml.org,2002:seq",resolve(e,t){return pt(e)||t("Expected a sequence for this tag"),e},createNode:(e,t,n)=>ze.from(e,t,n)};var on={identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify(e,t,n,o){return t=Object.assign({actualString:!0},t),xn(e,t,n,o)}};var kn={identify:e=>e==null,createNode:()=>new J(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new J(null),stringify:({source:e},t)=>typeof e=="string"&&kn.test.test(e)?e:t.options.nullStr};var Bo={identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new J(e[0]==="t"||e[0]==="T"),stringify({source:e,value:t},n){if(e&&Bo.test.test(e)){let o=e[0]==="t"||e[0]==="T";if(t===o)return e}return t?n.options.trueStr:n.options.falseStr}};function Be({format:e,minFractionDigits:t,tag:n,value:o}){if(typeof o=="bigint")return String(o);let r=typeof o=="number"?o:Number(o);if(!isFinite(r))return isNaN(r)?".nan":r<0?"-.inf":".inf";let i=Object.is(o,-0)?"-0":JSON.stringify(o);if(!e&&t&&(!n||n==="tag:yaml.org,2002:float")&&/^-?\d/.test(i)&&!i.includes("e")){let s=i.indexOf(".");s<0&&(s=i.length,i+=".");let a=t-(i.length-s-1);for(;a-- >0;)i+="0"}return i}var li={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Be},ci={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():Be(e)}},ui={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let t=new J(parseFloat(e)),n=e.indexOf(".");return n!==-1&&e[e.length-1]==="0"&&(t.minFractionDigits=e.length-n-1),t},stringify:Be};var di=e=>typeof e=="bigint"||Number.isInteger(e),Us=(e,t,n,{intAsBigInt:o})=>o?BigInt(e):parseInt(e.substring(t),n);function Jl(e,t,n){let{value:o}=e;return di(o)&&o>=0?n+o.toString(t):Be(e)}var fi={identify:e=>di(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(e,t,n)=>Us(e,2,8,n),stringify:e=>Jl(e,8,"0o")},pi={identify:di,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(e,t,n)=>Us(e,0,10,n),stringify:Be},hi={identify:e=>di(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(e,t,n)=>Us(e,2,16,n),stringify:e=>Jl(e,16,"0x")};var ec=[mt,gt,on,kn,Bo,fi,pi,hi,li,ci,ui];function tc(e){return typeof e=="bigint"||Number.isInteger(e)}var mi=({value:e})=>JSON.stringify(e),th=[{identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify:mi},{identify:e=>e==null,createNode:()=>new J(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:mi},{identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:e=>e==="true",stringify:mi},{identify:tc,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,t,{intAsBigInt:n})=>n?BigInt(e):parseInt(e,10),stringify:({value:e})=>tc(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:mi}],nh={default:!0,tag:"",test:/^/,resolve(e,t){return t(`Unresolved plain scalar ${JSON.stringify(e)}`),e}},nc=[mt,gt].concat(th,nh);var Vo={identify:e=>e instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(e,t){if(typeof atob=="function"){let n=atob(e.replace(/[\n\r]/g,"")),o=new Uint8Array(n.length);for(let r=0;r<n.length;++r)o[r]=n.charCodeAt(r);return o}else return t("This environment does not support reading binary tags; either Buffer or atob is required"),e},stringify({comment:e,type:t,value:n},o,r,i){if(!n)return"";let s=n,a;if(typeof btoa=="function"){let l="";for(let c=0;c<s.length;++c)l+=String.fromCharCode(s[c]);a=btoa(l)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(t??(t=J.BLOCK_LITERAL),t!==J.QUOTE_DOUBLE){let l=Math.max(o.options.lineWidth-o.indent.length,o.options.minContentWidth),c=Math.ceil(a.length/l),d=new Array(c);for(let f=0,u=0;f<c;++f,u+=l)d[f]=a.substr(u,l);a=d.join(t===J.BLOCK_LITERAL?`
`:" ")}return xn({comment:e,type:t,value:a},o,r,i)}};function Xs(e,t){if(pt(e))for(let n=0;n<e.items.length;++n){let o=e.items[n];if(!pe(o)){if(ft(o)){o.items.length>1&&t("Each pair must have its own sequence indicator");let r=o.items[0]||new Ee(new J(null));if(o.commentBefore&&(r.key.commentBefore=r.key.commentBefore?`${o.commentBefore}
${r.key.commentBefore}`:o.commentBefore),o.comment){let i=r.value??r.key;i.comment=i.comment?`${o.comment}
${i.comment}`:o.comment}o=r}e.items[n]=pe(o)?o:new Ee(o)}}else t("Expected a sequence for this tag");return e}function Gs(e,t,n){let{replacer:o}=n,r=new ze(e);r.tag="tag:yaml.org,2002:pairs";let i=0;if(t&&Symbol.iterator in Object(t))for(let s of t){typeof o=="function"&&(s=o.call(t,String(i++),s));let a,l;if(Array.isArray(s))if(s.length===2)a=s[0],l=s[1];else throw new TypeError(`Expected [key, value] tuple: ${s}`);else if(s&&s instanceof Object){let c=Object.keys(s);if(c.length===1)a=c[0],l=s[a];else throw new TypeError(`Expected tuple with one key, not ${c.length} keys`)}else a=s;r.items.push(Un(a,l,n))}return r}var Ko={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:Xs,createNode:Gs};var Xn=class e extends ze{constructor(){super(),this.add=Ie.prototype.add.bind(this),this.delete=Ie.prototype.delete.bind(this),this.get=Ie.prototype.get.bind(this),this.has=Ie.prototype.has.bind(this),this.set=Ie.prototype.set.bind(this),this.tag=e.tag}toJSON(t,n){if(!n)return super.toJSON(t);let o=new Map;n?.onCreate&&n.onCreate(o);for(let r of this.items){let i,s;if(pe(r)?(i=Oe(r.key,"",n),s=Oe(r.value,i,n)):i=Oe(r,"",n),o.has(i))throw new Error("Ordered maps must not include duplicate keys");o.set(i,s)}return o}static from(t,n,o){let r=Gs(t,n,o),i=new this;return i.items=r.items,i}};Xn.tag="tag:yaml.org,2002:omap";var Fo={collection:"seq",identify:e=>e instanceof Map,nodeClass:Xn,default:!1,tag:"tag:yaml.org,2002:omap",resolve(e,t){let n=Xs(e,t),o=[];for(let{key:r}of n.items)ce(r)&&(o.includes(r.value)?t(`Ordered maps must not include duplicate keys: ${r.value}`):o.push(r.value));return Object.assign(new Xn,n)},createNode:(e,t,n)=>Xn.from(e,t,n)};function oc({value:e,source:t},n){return t&&(e?Zs:Qs).test.test(t)?t:e?n.options.trueStr:n.options.falseStr}var Zs={identify:e=>e===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new J(!0),stringify:oc},Qs={identify:e=>e===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new J(!1),stringify:oc};var rc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Be},ic={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,"")),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():Be(e)}},sc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let t=new J(parseFloat(e.replace(/_/g,""))),n=e.indexOf(".");if(n!==-1){let o=e.substring(n+1).replace(/_/g,"");o[o.length-1]==="0"&&(t.minFractionDigits=o.length)}return t},stringify:Be};var qo=e=>typeof e=="bigint"||Number.isInteger(e);function gi(e,t,n,{intAsBigInt:o}){let r=e[0];if((r==="-"||r==="+")&&(t+=1),e=e.substring(t).replace(/_/g,""),o){switch(n){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`;break}let s=BigInt(e);return r==="-"?BigInt(-1)*s:s}let i=parseInt(e,n);return r==="-"?-1*i:i}function Js(e,t,n){let{value:o}=e;if(qo(o)){let r=o.toString(t);return o<0?"-"+n+r.substr(1):n+r}return Be(e)}var ac={identify:qo,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(e,t,n)=>gi(e,2,2,n),stringify:e=>Js(e,2,"0b")},lc={identify:qo,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(e,t,n)=>gi(e,1,8,n),stringify:e=>Js(e,8,"0")},cc={identify:qo,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,t,n)=>gi(e,0,10,n),stringify:Be},uc={identify:qo,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,t,n)=>gi(e,2,16,n),stringify:e=>Js(e,16,"0x")};var Gn=class e extends Ie{constructor(t){super(t),this.tag=e.tag}add(t){let n;pe(t)?n=t:t&&typeof t=="object"&&"key"in t&&"value"in t&&t.value===null?n=new Ee(t.key,null):n=new Ee(t,null),nn(this.items,n.key)||this.items.push(n)}get(t,n){let o=nn(this.items,t);return!n&&pe(o)?ce(o.key)?o.key.value:o.key:o}set(t,n){if(typeof n!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`);let o=nn(this.items,t);o&&!n?this.items.splice(this.items.indexOf(o),1):!o&&n&&this.items.push(new Ee(t))}toJSON(t,n){return super.toJSON(t,n,Set)}toString(t,n,o){if(!t)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},t,{allNullValues:!0}),n,o);throw new Error("Set items must all have null values")}static from(t,n,o){let{replacer:r}=o,i=new this(t);if(n&&Symbol.iterator in Object(n))for(let s of n)typeof r=="function"&&(s=r.call(n,s,s)),i.items.push(Un(s,null,o));return i}};Gn.tag="tag:yaml.org,2002:set";var Yo={collection:"map",identify:e=>e instanceof Set,nodeClass:Gn,default:!1,tag:"tag:yaml.org,2002:set",createNode:(e,t,n)=>Gn.from(e,t,n),resolve(e,t){if(ft(e)){if(e.hasAllNullValues(!0))return Object.assign(new Gn,e);t("Set items must all have null values")}else t("Expected a mapping for this tag");return e}};function ea(e,t){let n=e[0],o=n==="-"||n==="+"?e.substring(1):e,r=s=>t?BigInt(s):Number(s),i=o.replace(/_/g,"").split(":").reduce((s,a)=>s*r(60)+r(a),r(0));return n==="-"?r(-1)*i:i}function dc(e){let{value:t}=e,n=s=>s;if(typeof t=="bigint")n=s=>BigInt(s);else if(isNaN(t)||!isFinite(t))return Be(e);let o="";t<0&&(o="-",t*=n(-1));let r=n(60),i=[t%r];return t<60?i.unshift(0):(t=(t-i[0])/r,i.unshift(t%r),t>=60&&(t=(t-i[0])/r,i.unshift(t))),o+i.map(s=>String(s).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}var wi={identify:e=>typeof e=="bigint"||Number.isInteger(e),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,t,{intAsBigInt:n})=>ea(e,n),stringify:dc},yi={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>ea(e,!1),stringify:dc},Zn={identify:e=>e instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(e){let t=e.match(Zn.test);if(!t)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");let[,n,o,r,i,s,a]=t.map(Number),l=t[7]?Number((t[7]+"00").substr(1,3)):0,c=Date.UTC(n,o-1,r,i||0,s||0,a||0,l),d=t[8];if(d&&d!=="Z"){let f=ea(d,!1);Math.abs(f)<30&&(f*=60),c-=6e4*f}return new Date(c)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,"")??""};var ta=[mt,gt,on,kn,Zs,Qs,ac,lc,cc,uc,rc,ic,sc,Vo,ht,Fo,Ko,Yo,wi,yi,Zn];var fc=new Map([["core",ec],["failsafe",[mt,gt,on]],["json",nc],["yaml11",ta],["yaml-1.1",ta]]),pc={binary:Vo,bool:Bo,float:ui,floatExp:ci,floatNaN:li,floatTime:yi,int:pi,intHex:hi,intOct:fi,intTime:wi,map:mt,merge:ht,null:kn,omap:Fo,pairs:Ko,seq:gt,set:Yo,timestamp:Zn},hc={"tag:yaml.org,2002:binary":Vo,"tag:yaml.org,2002:merge":ht,"tag:yaml.org,2002:omap":Fo,"tag:yaml.org,2002:pairs":Ko,"tag:yaml.org,2002:set":Yo,"tag:yaml.org,2002:timestamp":Zn};function bi(e,t,n){let o=fc.get(t);if(o&&!e)return n&&!o.includes(ht)?o.concat(ht):o.slice();let r=o;if(!r)if(Array.isArray(e))r=[];else{let i=Array.from(fc.keys()).filter(s=>s!=="yaml11").map(s=>JSON.stringify(s)).join(", ");throw new Error(`Unknown schema "${t}"; use one of ${i} or define customTags array`)}if(Array.isArray(e))for(let i of e)r=r.concat(i);else typeof e=="function"&&(r=e(r.slice()));return n&&(r=r.concat(ht)),r.reduce((i,s)=>{let a=typeof s=="string"?pc[s]:s;if(!a){let l=JSON.stringify(s),c=Object.keys(pc).map(d=>JSON.stringify(d)).join(", ");throw new Error(`Unknown custom tag ${l}; use one of ${c}`)}return i.includes(a)||i.push(a),i},[])}var oh=(e,t)=>e.key<t.key?-1:e.key>t.key?1:0,Wo=class e{constructor({compat:t,customTags:n,merge:o,resolveKnownTags:r,schema:i,sortMapEntries:s,toStringDefaults:a}){this.compat=Array.isArray(t)?bi(t,"compat"):t?bi(null,t):null,this.name=typeof i=="string"&&i||"core",this.knownTags=r?hc:{},this.tags=bi(n,this.name,o),this.toStringOptions=a??null,Object.defineProperty(this,ut,{value:mt}),Object.defineProperty(this,Qe,{value:on}),Object.defineProperty(this,zt,{value:gt}),this.sortMapEntries=typeof s=="function"?s:s===!0?oh:null}clone(){let t=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return t.tags=this.tags.slice(),t}};function mc(e,t){let n=[],o=t.directives===!0;if(t.directives!==!1&&e.directives){let l=e.directives.toString(e);l?(n.push(l),o=!0):e.directives.docStart&&(o=!0)}o&&n.push("---");let r=ti(e,t),{commentString:i}=r.options;if(e.commentBefore){n.length!==1&&n.unshift("");let l=i(e.commentBefore);n.unshift(rt(l,""))}let s=!1,a=null;if(e.contents){if(he(e.contents)){if(e.contents.spaceBefore&&o&&n.push(""),e.contents.commentBefore){let d=i(e.contents.commentBefore);n.push(rt(d,""))}r.forceBlockIndent=!!e.comment,a=e.contents.comment}let l=a?void 0:()=>s=!0,c=Kt(e.contents,r,()=>a=null,l);a&&(c+=Tt(c,"",i(a))),(c[0]==="|"||c[0]===">")&&n[n.length-1]==="---"?n[n.length-1]=`--- ${c}`:n.push(c)}else n.push(Kt(e.contents,r));if(e.directives?.docEnd)if(e.comment){let l=i(e.comment);l.includes(`
`)?(n.push("..."),n.push(rt(l,""))):n.push(`... ${l}`)}else n.push("...");else{let l=e.comment;l&&s&&(l=l.replace(/^\n+/,"")),l&&((!s||a)&&n[n.length-1]!==""&&n.push(""),n.push(rt(i(l),"")))}return n.join(`
`)+`
`}var rn=class e{constructor(t,n,o){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,qe,{value:Yr});let r=null;typeof n=="function"||Array.isArray(n)?r=n:o===void 0&&n&&(o=n,n=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},o);this.options=i;let{version:s}=i;o?._directives?(this.directives=o._directives.atDocument(),this.directives.yaml.explicit&&(s=this.directives.yaml.version)):this.directives=new It({version:s}),this.setSchema(s,o),this.contents=t===void 0?null:this.createNode(t,r,o)}clone(){let t=Object.create(e.prototype,{[qe]:{value:Yr}});return t.commentBefore=this.commentBefore,t.comment=this.comment,t.errors=this.errors.slice(),t.warnings=this.warnings.slice(),t.options=Object.assign({},this.options),this.directives&&(t.directives=this.directives.clone()),t.schema=this.schema.clone(),t.contents=he(this.contents)?this.contents.clone(t.schema):this.contents,this.range&&(t.range=this.range.slice()),t}add(t){Qn(this.contents)&&this.contents.add(t)}addIn(t,n){Qn(this.contents)&&this.contents.addIn(t,n)}createAlias(t,n){if(!t.anchor){let o=Vs(this);t.anchor=!n||o.has(n)?Ks(n||"a",o):n}return new Bt(t.anchor)}createNode(t,n,o){let r;if(typeof n=="function")t=n.call({"":t},"",t),r=n;else if(Array.isArray(n)){let b=S=>typeof S=="number"||S instanceof String||S instanceof Number,v=n.filter(b).map(String);v.length>0&&(n=n.concat(v)),r=n}else o===void 0&&n&&(o=n,n=void 0);let{aliasDuplicateObjects:i,anchorPrefix:s,flow:a,keepUndefined:l,onTagObj:c,tag:d}=o??{},{onAnchor:f,setAnchors:u,sourceObjects:m}=jl(this,s||"a"),y={aliasDuplicateObjects:i??!0,keepUndefined:l??!1,onAnchor:f,onTagObj:c,replacer:r,schema:this.schema,sourceObjects:m},g=Vt(t,d,y);return a&&ye(g)&&(g.flow=!0),u(),g}createPair(t,n,o={}){let r=this.createNode(t,null,o),i=this.createNode(n,null,o);return new Ee(r,i)}delete(t){return Qn(this.contents)?this.contents.delete(t):!1}deleteIn(t){return Wn(t)?this.contents==null?!1:(this.contents=null,!0):Qn(this.contents)?this.contents.deleteIn(t):!1}get(t,n){return ye(this.contents)?this.contents.get(t,n):void 0}getIn(t,n){return Wn(t)?!n&&ce(this.contents)?this.contents.value:this.contents:ye(this.contents)?this.contents.getIn(t,n):void 0}has(t){return ye(this.contents)?this.contents.has(t):!1}hasIn(t){return Wn(t)?this.contents!==void 0:ye(this.contents)?this.contents.hasIn(t):!1}set(t,n){this.contents==null?this.contents=Lo(this.schema,[t],n):Qn(this.contents)&&this.contents.set(t,n)}setIn(t,n){Wn(t)?this.contents=n:this.contents==null?this.contents=Lo(this.schema,Array.from(t),n):Qn(this.contents)&&this.contents.setIn(t,n)}setSchema(t,n={}){typeof t=="number"&&(t=String(t));let o;switch(t){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new It({version:"1.1"}),o={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=t:this.directives=new It({version:t}),o={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,o=null;break;default:{let r=JSON.stringify(t);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${r}`)}}if(n.schema instanceof Object)this.schema=n.schema;else if(o)this.schema=new Wo(Object.assign(o,n));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:t,jsonArg:n,mapAsMap:o,maxAliasCount:r,onAnchor:i,reviver:s}={}){let a={anchors:new Map,doc:this,keep:!t,mapAsMap:o===!0,mapKeyWarned:!1,maxAliasCount:typeof r=="number"?r:100},l=Oe(this.contents,n??"",a);if(typeof i=="function")for(let{count:c,res:d}of a.anchors.values())i(d,c);return typeof s=="function"?en(s,{"":l},"",l):l}toJSON(t,n){return this.toJS({json:!0,jsonArg:t,mapAsMap:!1,onAnchor:n})}toString(t={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in t&&(!Number.isInteger(t.indent)||Number(t.indent)<=0)){let n=JSON.stringify(t.indent);throw new Error(`"indent" option must be a positive integer, not ${n}`)}return mc(this,t)}};function Qn(e){if(ye(e))return!0;throw new Error("Expected a YAML collection as document contents")}var jo=class extends Error{constructor(t,n,o,r){super(),this.name=t,this.code=o,this.message=r,this.pos=n}},wt=class extends jo{constructor(t,n,o){super("YAMLParseError",t,n,o)}},Uo=class extends jo{constructor(t,n,o){super("YAMLWarning",t,n,o)}},na=(e,t)=>n=>{if(n.pos[0]===-1)return;n.linePos=n.pos.map(a=>t.linePos(a));let{line:o,col:r}=n.linePos[0];n.message+=` at line ${o}, column ${r}`;let i=r-1,s=e.substring(t.lineStarts[o-1],t.lineStarts[o]).replace(/[\n\r]+$/,"");if(i>=60&&s.length>80){let a=Math.min(i-39,s.length-79);s="\u2026"+s.substring(a),i-=a-1}if(s.length>80&&(s=s.substring(0,79)+"\u2026"),o>1&&/^ *$/.test(s.substring(0,i))){let a=e.substring(t.lineStarts[o-2],t.lineStarts[o-1]);a.length>80&&(a=a.substring(0,79)+`\u2026
`),s=a+s}if(/[^ ]/.test(s)){let a=1,l=n.linePos[1];l?.line===o&&l.col>r&&(a=Math.max(1,Math.min(l.col-r,80-i)));let c=" ".repeat(i)+"^".repeat(a);n.message+=`:

${s}
${c}
`}};function Dt(e,{flow:t,indicator:n,next:o,offset:r,onError:i,parentIndent:s,startOnNewline:a}){let l=!1,c=a,d=a,f="",u="",m=!1,y=!1,g=null,b=null,v=null,S=null,w=null,x=null,_=null;for(let E of e)switch(y&&(E.type!=="space"&&E.type!=="newline"&&E.type!=="comma"&&i(E.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),y=!1),g&&(c&&E.type!=="comment"&&E.type!=="newline"&&i(g,"TAB_AS_INDENT","Tabs are not allowed as indentation"),g=null),E.type){case"space":!t&&(n!=="doc-start"||o?.type!=="flow-collection")&&E.source.includes("	")&&(g=E),d=!0;break;case"comment":{d||i(E,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let T=E.source.substring(1)||" ";f?f+=u+T:f=T,u="",c=!1;break}case"newline":c?f?f+=E.source:(!x||n!=="seq-item-ind")&&(l=!0):u+=E.source,c=!0,m=!0,(b||v)&&(S=E),d=!0;break;case"anchor":b&&i(E,"MULTIPLE_ANCHORS","A node can have at most one anchor"),E.source.endsWith(":")&&i(E.offset+E.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),b=E,_??(_=E.offset),c=!1,d=!1,y=!0;break;case"tag":{v&&i(E,"MULTIPLE_TAGS","A node can have at most one tag"),v=E,_??(_=E.offset),c=!1,d=!1,y=!0;break}case n:(b||v)&&i(E,"BAD_PROP_ORDER",`Anchors and tags must be after the ${E.source} indicator`),x&&i(E,"UNEXPECTED_TOKEN",`Unexpected ${E.source} in ${t??"collection"}`),x=E,c=n==="seq-item-ind"||n==="explicit-key-ind",d=!1;break;case"comma":if(t){w&&i(E,"UNEXPECTED_TOKEN",`Unexpected , in ${t}`),w=E,c=!1,d=!1;break}default:i(E,"UNEXPECTED_TOKEN",`Unexpected ${E.type} token`),c=!1,d=!1}let N=e[e.length-1],A=N?N.offset+N.source.length:r;return y&&o&&o.type!=="space"&&o.type!=="newline"&&o.type!=="comma"&&(o.type!=="scalar"||o.source!=="")&&i(o.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),g&&(c&&g.indent<=s||o?.type==="block-map"||o?.type==="block-seq")&&i(g,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:w,found:x,spaceBefore:l,comment:f,hasNewline:m,anchor:b,tag:v,newlineAfterProp:S,end:A,start:_??A}}function sn(e){if(!e)return null;switch(e.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(e.source.includes(`
`))return!0;if(e.end){for(let t of e.end)if(t.type==="newline")return!0}return!1;case"flow-collection":for(let t of e.items){for(let n of t.start)if(n.type==="newline")return!0;if(t.sep){for(let n of t.sep)if(n.type==="newline")return!0}if(sn(t.key)||sn(t.value))return!0}return!1;default:return!0}}function Xo(e,t,n){if(t?.type==="flow-collection"){let o=t.end[0];o.indent===e&&(o.source==="]"||o.source==="}")&&sn(t)&&n(o,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function vi(e,t,n){let{uniqueKeys:o}=e.options;if(o===!1)return!1;let r=typeof o=="function"?o:(i,s)=>i===s||ce(i)&&ce(s)&&i.value===s.value;return t.some(i=>r(i.key,n))}var gc="All mapping items must start at the same column";function wc({composeNode:e,composeEmptyNode:t},n,o,r,i){let s=i?.nodeClass??Ie,a=new s(n.schema);n.atRoot&&(n.atRoot=!1);let l=o.offset,c=null;for(let d of o.items){let{start:f,key:u,sep:m,value:y}=d,g=Dt(f,{indicator:"explicit-key-ind",next:u??m?.[0],offset:l,onError:r,parentIndent:o.indent,startOnNewline:!0}),b=!g.found;if(b){if(u&&(u.type==="block-seq"?r(l,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in u&&u.indent!==o.indent&&r(l,"BAD_INDENT",gc)),!g.anchor&&!g.tag&&!m){c=g.end,g.comment&&(a.comment?a.comment+=`
`+g.comment:a.comment=g.comment);continue}(g.newlineAfterProp||sn(u))&&r(u??f[f.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else g.found?.indent!==o.indent&&r(l,"BAD_INDENT",gc);n.atKey=!0;let v=g.end,S=u?e(n,u,g,r):t(n,v,f,null,g,r);n.schema.compat&&Xo(o.indent,u,r),n.atKey=!1,vi(n,a.items,S)&&r(v,"DUPLICATE_KEY","Map keys must be unique");let w=Dt(m??[],{indicator:"map-value-ind",next:y,offset:S.range[2],onError:r,parentIndent:o.indent,startOnNewline:!u||u.type==="block-scalar"});if(l=w.end,w.found){b&&(y?.type==="block-map"&&!w.hasNewline&&r(l,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),n.options.strict&&g.start<w.found.offset-1024&&r(S.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));let x=y?e(n,y,w,r):t(n,l,m,null,w,r);n.schema.compat&&Xo(o.indent,y,r),l=x.range[2];let _=new Ee(S,x);n.options.keepSourceTokens&&(_.srcToken=d),a.items.push(_)}else{b&&r(S.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),w.comment&&(S.comment?S.comment+=`
`+w.comment:S.comment=w.comment);let x=new Ee(S);n.options.keepSourceTokens&&(x.srcToken=d),a.items.push(x)}}return c&&c<l&&r(c,"IMPOSSIBLE","Map comment with trailing content"),a.range=[o.offset,l,c??l],a}function yc({composeNode:e,composeEmptyNode:t},n,o,r,i){let s=i?.nodeClass??ze,a=new s(n.schema);n.atRoot&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let l=o.offset,c=null;for(let{start:d,value:f}of o.items){let u=Dt(d,{indicator:"seq-item-ind",next:f,offset:l,onError:r,parentIndent:o.indent,startOnNewline:!0});if(!u.found)if(u.anchor||u.tag||f)f?.type==="block-seq"?r(u.end,"BAD_INDENT","All sequence items must start at the same column"):r(l,"MISSING_CHAR","Sequence item without - indicator");else{c=u.end,u.comment&&(a.comment=u.comment);continue}let m=f?e(n,f,u,r):t(n,u.end,d,null,u,r);n.schema.compat&&Xo(o.indent,f,r),l=m.range[2],a.items.push(m)}return a.range=[o.offset,l,c??l],a}function Ot(e,t,n,o){let r="";if(e){let i=!1,s="";for(let a of e){let{source:l,type:c}=a;switch(c){case"space":i=!0;break;case"comment":{n&&!i&&o(a,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let d=l.substring(1)||" ";r?r+=s+d:r=d,s="";break}case"newline":r&&(s+=l),i=!0;break;default:o(a,"UNEXPECTED_TOKEN",`Unexpected ${c} at node end`)}t+=l.length}}return{comment:r,offset:t}}var oa="Block collections are not allowed within flow collections",ra=e=>e&&(e.type==="block-map"||e.type==="block-seq");function bc({composeNode:e,composeEmptyNode:t},n,o,r,i){let s=o.start.source==="{",a=s?"flow map":"flow sequence",l=i?.nodeClass??(s?Ie:ze),c=new l(n.schema);c.flow=!0;let d=n.atRoot;d&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let f=o.offset+o.start.source.length;for(let b=0;b<o.items.length;++b){let v=o.items[b],{start:S,key:w,sep:x,value:_}=v,N=Dt(S,{flow:a,indicator:"explicit-key-ind",next:w??x?.[0],offset:f,onError:r,parentIndent:o.indent,startOnNewline:!1});if(!N.found){if(!N.anchor&&!N.tag&&!x&&!_){b===0&&N.comma?r(N.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`):b<o.items.length-1&&r(N.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${a}`),N.comment&&(c.comment?c.comment+=`
`+N.comment:c.comment=N.comment),f=N.end;continue}!s&&n.options.strict&&sn(w)&&r(w,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(b===0)N.comma&&r(N.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`);else if(N.comma||r(N.start,"MISSING_CHAR",`Missing , between ${a} items`),N.comment){let A="";e:for(let E of S)switch(E.type){case"comma":case"space":break;case"comment":A=E.source.substring(1);break e;default:break e}if(A){let E=c.items[c.items.length-1];pe(E)&&(E=E.value??E.key),E.comment?E.comment+=`
`+A:E.comment=A,N.comment=N.comment.substring(A.length+1)}}if(!s&&!x&&!N.found){let A=_?e(n,_,N,r):t(n,N.end,x,null,N,r);c.items.push(A),f=A.range[2],ra(_)&&r(A.range,"BLOCK_IN_FLOW",oa)}else{n.atKey=!0;let A=N.end,E=w?e(n,w,N,r):t(n,A,S,null,N,r);ra(w)&&r(E.range,"BLOCK_IN_FLOW",oa),n.atKey=!1;let T=Dt(x??[],{flow:a,indicator:"map-value-ind",next:_,offset:E.range[2],onError:r,parentIndent:o.indent,startOnNewline:!1});if(T.found){if(!s&&!N.found&&n.options.strict){if(x)for(let V of x){if(V===T.found)break;if(V.type==="newline"){r(V,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}N.start<T.found.offset-1024&&r(T.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else _&&("source"in _&&_.source?.[0]===":"?r(_,"MISSING_CHAR",`Missing space after : in ${a}`):r(T.start,"MISSING_CHAR",`Missing , or : between ${a} items`));let Y=_?e(n,_,T,r):T.found?t(n,T.end,x,null,T,r):null;Y?ra(_)&&r(Y.range,"BLOCK_IN_FLOW",oa):T.comment&&(E.comment?E.comment+=`
`+T.comment:E.comment=T.comment);let z=new Ee(E,Y);if(n.options.keepSourceTokens&&(z.srcToken=v),s){let V=c;vi(n,V.items,E)&&r(A,"DUPLICATE_KEY","Map keys must be unique"),V.items.push(z)}else{let V=new Ie(n.schema);V.flow=!0,V.items.push(z);let K=(Y??E).range;V.range=[E.range[0],K[1],K[2]],c.items.push(V)}f=Y?Y.range[2]:T.end}}let u=s?"}":"]",[m,...y]=o.end,g=f;if(m?.source===u)g=m.offset+m.source.length;else{let b=a[0].toUpperCase()+a.substring(1),v=d?`${b} must end with a ${u}`:`${b} in block collection must be sufficiently indented and end with a ${u}`;r(f,d?"MISSING_CHAR":"BAD_INDENT",v),m&&m.source.length!==1&&y.unshift(m)}if(y.length>0){let b=Ot(y,g,n.options.strict,r);b.comment&&(c.comment?c.comment+=`
`+b.comment:c.comment=b.comment),c.range=[o.offset,g,b.offset]}else c.range=[o.offset,g,g];return c}function ia(e,t,n,o,r,i){let s=n.type==="block-map"?wc(e,t,n,o,i):n.type==="block-seq"?yc(e,t,n,o,i):bc(e,t,n,o,i),a=s.constructor;return r==="!"||r===a.tagName?(s.tag=a.tagName,s):(r&&(s.tag=r),s)}function vc(e,t,n,o,r){let i=o.tag,s=i?t.directives.tagName(i.source,u=>r(i,"TAG_RESOLVE_FAILED",u)):null;if(n.type==="block-seq"){let{anchor:u,newlineAfterProp:m}=o,y=u&&i?u.offset>i.offset?u:i:u??i;y&&(!m||m.offset<y.offset)&&r(y,"MISSING_CHAR","Missing newline after block sequence props")}let a=n.type==="block-map"?"map":n.type==="block-seq"?"seq":n.start.source==="{"?"map":"seq";if(!i||!s||s==="!"||s===Ie.tagName&&a==="map"||s===ze.tagName&&a==="seq")return ia(e,t,n,r,s);let l=t.schema.tags.find(u=>u.tag===s&&u.collection===a);if(!l){let u=t.schema.knownTags[s];if(u?.collection===a)t.schema.tags.push(Object.assign({},u,{default:!1})),l=u;else return u?r(i,"BAD_COLLECTION_TYPE",`${u.tag} used for ${a} collection, but expects ${u.collection??"scalar"}`,!0):r(i,"TAG_RESOLVE_FAILED",`Unresolved tag: ${s}`,!0),ia(e,t,n,r,s)}let c=ia(e,t,n,r,s,l),d=l.resolve?.(c,u=>r(i,"TAG_RESOLVE_FAILED",u),t.options)??c,f=he(d)?d:new J(d);return f.range=c.range,f.tag=s,l?.format&&(f.format=l.format),f}function sa(e,t,n){let o=t.offset,r=rh(t,e.options.strict,n);if(!r)return{value:"",type:null,comment:"",range:[o,o,o]};let i=r.mode===">"?J.BLOCK_FOLDED:J.BLOCK_LITERAL,s=t.source?ih(t.source):[],a=s.length;for(let g=s.length-1;g>=0;--g){let b=s[g][1];if(b===""||b==="\r")a=g;else break}if(a===0){let g=r.chomp==="+"&&s.length>0?`
`.repeat(Math.max(1,s.length-1)):"",b=o+r.length;return t.source&&(b+=t.source.length),{value:g,type:i,comment:r.comment,range:[o,b,b]}}let l=t.indent+r.indent,c=t.offset+r.length,d=0;for(let g=0;g<a;++g){let[b,v]=s[g];if(v===""||v==="\r")r.indent===0&&b.length>l&&(l=b.length);else{b.length<l&&n(c+b.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),r.indent===0&&(l=b.length),d=g,l===0&&!e.atRoot&&n(c,"BAD_INDENT","Block scalar values in collections must be indented");break}c+=b.length+v.length+1}for(let g=s.length-1;g>=a;--g)s[g][0].length>l&&(a=g+1);let f="",u="",m=!1;for(let g=0;g<d;++g)f+=s[g][0].slice(l)+`
`;for(let g=d;g<a;++g){let[b,v]=s[g];c+=b.length+v.length+1;let S=v[v.length-1]==="\r";if(S&&(v=v.slice(0,-1)),v&&b.length<l){let x=`Block scalar lines must not be less indented than their ${r.indent?"explicit indentation indicator":"first line"}`;n(c-v.length-(S?2:1),"BAD_INDENT",x),b=""}i===J.BLOCK_LITERAL?(f+=u+b.slice(l)+v,u=`
`):b.length>l||v[0]==="	"?(u===" "?u=`
`:!m&&u===`
`&&(u=`

`),f+=u+b.slice(l)+v,u=`
`,m=!0):v===""?u===`
`?f+=`
`:u=`
`:(f+=u+v,u=" ",m=!1)}switch(r.chomp){case"-":break;case"+":for(let g=a;g<s.length;++g)f+=`
`+s[g][0].slice(l);f[f.length-1]!==`
`&&(f+=`
`);break;default:f+=`
`}let y=o+r.length+t.source.length;return{value:f,type:i,comment:r.comment,range:[o,y,y]}}function rh({offset:e,props:t},n,o){if(t[0].type!=="block-scalar-header")return o(t[0],"IMPOSSIBLE","Block scalar header not found"),null;let{source:r}=t[0],i=r[0],s=0,a="",l=-1;for(let u=1;u<r.length;++u){let m=r[u];if(!a&&(m==="-"||m==="+"))a=m;else{let y=Number(m);!s&&y?s=y:l===-1&&(l=e+u)}}l!==-1&&o(l,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${r}`);let c=!1,d="",f=r.length;for(let u=1;u<t.length;++u){let m=t[u];switch(m.type){case"space":c=!0;case"newline":f+=m.source.length;break;case"comment":n&&!c&&o(m,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),f+=m.source.length,d=m.source.substring(1);break;case"error":o(m,"UNEXPECTED_TOKEN",m.message),f+=m.source.length;break;default:{let y=`Unexpected token in block scalar header: ${m.type}`;o(m,"UNEXPECTED_TOKEN",y);let g=m.source;g&&typeof g=="string"&&(f+=g.length)}}}return{mode:i,indent:s,chomp:a,comment:d,length:f}}function ih(e){let t=e.split(/\n( *)/),n=t[0],o=n.match(/^( *)/),i=[o?.[1]?[o[1],n.slice(o[1].length)]:["",n]];for(let s=1;s<t.length;s+=2)i.push([t[s],t[s+1]]);return i}function aa(e,t,n){let{offset:o,type:r,source:i,end:s}=e,a,l,c=(u,m,y)=>n(o+u,m,y);switch(r){case"scalar":a=J.PLAIN,l=sh(i,c);break;case"single-quoted-scalar":a=J.QUOTE_SINGLE,l=ah(i,c);break;case"double-quoted-scalar":a=J.QUOTE_DOUBLE,l=lh(i,c);break;default:return n(e,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${r}`),{value:"",type:null,comment:"",range:[o,o+i.length,o+i.length]}}let d=o+i.length,f=Ot(s,d,t,n);return{value:l,type:a,comment:f.comment,range:[o,d,f.offset]}}function sh(e,t){let n="";switch(e[0]){case"	":n="a tab character";break;case",":n="flow indicator character ,";break;case"%":n="directive indicator character %";break;case"|":case">":{n=`block scalar indicator ${e[0]}`;break}case"@":case"`":{n=`reserved character ${e[0]}`;break}}return n&&t(0,"BAD_SCALAR_START",`Plain value cannot start with ${n}`),xc(e)}function ah(e,t){return(e[e.length-1]!=="'"||e.length===1)&&t(e.length,"MISSING_CHAR","Missing closing 'quote"),xc(e.slice(1,-1)).replace(/''/g,"'")}function xc(e){let t=/(.*?)\r?\n/sy,n=t.exec(e);if(!n)return e;let o,r;try{o=new RegExp("(?<![ 	])[ 	]+$"),r=new RegExp("^[ 	]+|(?<![ 	])[ 	]+$","g")}catch{o=/[ \t]+$/,r=/^[ \t]+|[ \t]+$/g}let i=n[1].replace(o,""),s=" ",a=t.lastIndex;for(;n=t.exec(e);){let c=n[1].replace(r,"");c===""?s===`
`?i+=s:s=`
`:(i+=s+c,s=" "),a=t.lastIndex}let l=/[ \t]*(.*)/sy;return l.lastIndex=a,n=l.exec(e),i+s+(n?.[1]??"")}function lh(e,t){let n="";for(let o=1;o<e.length-1;++o){let r=e[o];if(!(r==="\r"&&e[o+1]===`
`))if(r===`
`){let{fold:i,offset:s}=ch(e,o);n+=i,o=s}else if(r==="\\"){let i=e[++o],s=uh[i];if(s)n+=s;else if(i===`
`)for(i=e[o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="\r"&&e[o+1]===`
`)for(i=e[++o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="x"||i==="u"||i==="U"){let a=i==="x"?2:i==="u"?4:8;n+=dh(e,o+1,a,t),o+=a}else{let a=e.substr(o-1,2);t(o-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),n+=a}}else if(r===" "||r==="	"){let i=o,s=e[o+1];for(;s===" "||s==="	";)s=e[++o+1];s!==`
`&&!(s==="\r"&&e[o+2]===`
`)&&(n+=o>i?e.slice(i,o+1):r)}else n+=r}return(e[e.length-1]!=='"'||e.length===1)&&t(e.length,"MISSING_CHAR",'Missing closing "quote'),n}function ch(e,t){let n="",o=e[t+1];for(;(o===" "||o==="	"||o===`
`||o==="\r")&&!(o==="\r"&&e[t+2]!==`
`);)o===`
`&&(n+=`
`),t+=1,o=e[t+1];return n||(n=" "),{fold:n,offset:t}}var uh={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"\x85",_:"\xA0",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function dh(e,t,n,o){let r=e.substr(t,n),s=r.length===n&&/^[0-9a-fA-F]+$/.test(r)?parseInt(r,16):NaN;try{return String.fromCodePoint(s)}catch{let a=e.substr(t-2,n+2);return o(t-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),a}}function la(e,t,n,o){let{value:r,type:i,comment:s,range:a}=t.type==="block-scalar"?sa(e,t,o):aa(t,e.options.strict,o),l=n?e.directives.tagName(n.source,f=>o(n,"TAG_RESOLVE_FAILED",f)):null,c;e.options.stringKeys&&e.atKey?c=e.schema[Qe]:l?c=fh(e.schema,r,l,n,o):t.type==="scalar"?c=ph(e,r,t,o):c=e.schema[Qe];let d;try{let f=c.resolve(r,u=>o(n??t,"TAG_RESOLVE_FAILED",u),e.options);d=ce(f)?f:new J(f)}catch(f){let u=f instanceof Error?f.message:String(f);o(n??t,"TAG_RESOLVE_FAILED",u),d=new J(r)}return d.range=a,d.source=r,i&&(d.type=i),l&&(d.tag=l),c.format&&(d.format=c.format),s&&(d.comment=s),d}function fh(e,t,n,o,r){if(n==="!")return e[Qe];let i=[];for(let a of e.tags)if(!a.collection&&a.tag===n)if(a.default&&a.test)i.push(a);else return a;for(let a of i)if(a.test?.test(t))return a;let s=e.knownTags[n];return s&&!s.collection?(e.tags.push(Object.assign({},s,{default:!1,test:void 0})),s):(r(o,"TAG_RESOLVE_FAILED",`Unresolved tag: ${n}`,n!=="tag:yaml.org,2002:str"),e[Qe])}function ph({atKey:e,directives:t,schema:n},o,r,i){let s=n.tags.find(a=>(a.default===!0||e&&a.default==="key")&&a.test?.test(o))||n[Qe];if(n.compat){let a=n.compat.find(l=>l.default&&l.test?.test(o))??n[Qe];if(s.tag!==a.tag){let l=t.tagString(s.tag),c=t.tagString(a.tag),d=`Value may be parsed as either ${l} or ${c}`;i(r,"TAG_RESOLVE_FAILED",d,!0)}}return s}function kc(e,t,n){if(t){n??(n=t.length);for(let o=n-1;o>=0;--o){let r=t[o];switch(r.type){case"space":case"comment":case"newline":e-=r.source.length;continue}for(r=t[++o];r?.type==="space";)e+=r.source.length,r=t[++o];break}}return e}var hh={composeNode:ca,composeEmptyNode:xi};function ca(e,t,n,o){let r=e.atKey,{spaceBefore:i,comment:s,anchor:a,tag:l}=n,c,d=!0;switch(t.type){case"alias":c=mh(e,t,o),(a||l)&&o(t,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":c=la(e,t,l,o),a&&(c.anchor=a.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{c=vc(hh,e,t,n,o),a&&(c.anchor=a.source.substring(1))}catch(f){let u=f instanceof Error?f.message:String(f);o(t,"RESOURCE_EXHAUSTION",u)}break;default:{let f=t.type==="error"?t.message:`Unsupported token (type: ${t.type})`;o(t,"UNEXPECTED_TOKEN",f),d=!1}}return c??(c=xi(e,t.offset,void 0,null,n,o)),a&&c.anchor===""&&o(a,"BAD_ALIAS","Anchor cannot be an empty string"),r&&e.options.stringKeys&&(!ce(c)||typeof c.value!="string"||c.tag&&c.tag!=="tag:yaml.org,2002:str")&&o(l??t,"NON_STRING_KEY","With stringKeys, all keys must be strings"),i&&(c.spaceBefore=!0),s&&(t.type==="scalar"&&t.source===""?c.comment=s:c.commentBefore=s),e.options.keepSourceTokens&&d&&(c.srcToken=t),c}function xi(e,t,n,o,{spaceBefore:r,comment:i,anchor:s,tag:a,end:l},c){let d={type:"scalar",offset:kc(t,n,o),indent:-1,source:""},f=la(e,d,a,c);return s&&(f.anchor=s.source.substring(1),f.anchor===""&&c(s,"BAD_ALIAS","Anchor cannot be an empty string")),r&&(f.spaceBefore=!0),i&&(f.comment=i,f.range[2]=l),f}function mh({options:e},{offset:t,source:n,end:o},r){let i=new Bt(n.substring(1));i.source===""&&r(t,"BAD_ALIAS","Alias cannot be an empty string"),i.source.endsWith(":")&&r(t+n.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);let s=t+n.length,a=Ot(o,s,e.strict,r);return i.range=[t,s,a.offset],a.comment&&(i.comment=a.comment),i}function Sc(e,t,{offset:n,start:o,value:r,end:i},s){let a=Object.assign({_directives:t},e),l=new rn(void 0,a),c={atKey:!1,atRoot:!0,directives:l.directives,options:l.options,schema:l.schema},d=Dt(o,{indicator:"doc-start",next:r??i?.[0],offset:n,onError:s,parentIndent:0,startOnNewline:!0});d.found&&(l.directives.docStart=!0,r&&(r.type==="block-map"||r.type==="block-seq")&&!d.hasNewline&&s(d.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),l.contents=r?ca(c,r,d,s):xi(c,d.end,o,null,d,s);let f=l.contents.range[2],u=Ot(i,f,!1,s);return u.comment&&(l.comment=u.comment),l.range=[n,f,u.offset],l}function Go(e){if(typeof e=="number")return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:t,source:n}=e;return[t,t+(typeof n=="string"?n.length:1)]}function Nc(e){let t="",n=!1,o=!1;for(let r=0;r<e.length;++r){let i=e[r];switch(i[0]){case"#":t+=(t===""?"":o?`

`:`
`)+(i.substring(1)||" "),n=!0,o=!1;break;case"%":e[r+1]?.[0]!=="#"&&(r+=1),n=!1;break;default:n||(o=!0),n=!1}}return{comment:t,afterEmptyLine:o}}var Zo=class{constructor(t={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(n,o,r,i)=>{let s=Go(n);i?this.warnings.push(new Uo(s,o,r)):this.errors.push(new wt(s,o,r))},this.directives=new It({version:t.version||"1.2"}),this.options=t}decorate(t,n){let{comment:o,afterEmptyLine:r}=Nc(this.prelude);if(o){let i=t.contents;if(n)t.comment=t.comment?`${t.comment}
${o}`:o;else if(r||t.directives.docStart||!i)t.commentBefore=o;else if(ye(i)&&!i.flow&&i.items.length>0){let s=i.items[0];pe(s)&&(s=s.key);let a=s.commentBefore;s.commentBefore=a?`${o}
${a}`:o}else{let s=i.commentBefore;i.commentBefore=s?`${o}
${s}`:o}}if(n){for(let i=0;i<this.errors.length;++i)t.errors.push(this.errors[i]);for(let i=0;i<this.warnings.length;++i)t.warnings.push(this.warnings[i])}else t.errors=this.errors,t.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:Nc(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(t,n=!1,o=-1){for(let r of t)yield*this.next(r);yield*this.end(n,o)}*next(t){switch(t.type){case"directive":this.directives.add(t.source,(n,o,r)=>{let i=Go(t);i[0]+=n,this.onError(i,"BAD_DIRECTIVE",o,r)}),this.prelude.push(t.source),this.atDirectives=!0;break;case"document":{let n=Sc(this.options,this.directives,t,this.onError);this.atDirectives&&!n.directives.docStart&&this.onError(t,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(n,!1),this.doc&&(yield this.doc),this.doc=n,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(t.source);break;case"error":{let n=t.source?`${t.message}: ${JSON.stringify(t.source)}`:t.message,o=new wt(Go(t),"UNEXPECTED_TOKEN",n);this.atDirectives||!this.doc?this.errors.push(o):this.doc.errors.push(o);break}case"doc-end":{if(!this.doc){let o="Unexpected doc-end without preceding document";this.errors.push(new wt(Go(t),"UNEXPECTED_TOKEN",o));break}this.doc.directives.docEnd=!0;let n=Ot(t.end,t.offset+t.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),n.comment){let o=this.doc.comment;this.doc.comment=o?`${o}
${n.comment}`:n.comment}this.doc.range[2]=n.offset;break}default:this.errors.push(new wt(Go(t),"UNEXPECTED_TOKEN",`Unsupported token ${t.type}`))}}*end(t=!1,n=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(t){let o=Object.assign({_directives:this.directives},this.options),r=new rn(void 0,o);this.atDirectives&&this.onError(n,"MISSING_CHAR","Missing directives-end indicator line"),r.range=[0,n,n],this.decorate(r,!1),yield r}}};var ua=Symbol("break visit"),gh=Symbol("skip children"),_c=Symbol("remove item");function Sn(e,t){"type"in e&&e.type==="document"&&(e={start:e.start,value:e.value}),Ec(Object.freeze([]),e,t)}Sn.BREAK=ua;Sn.SKIP=gh;Sn.REMOVE=_c;Sn.itemAtPath=(e,t)=>{let n=e;for(let[o,r]of t){let i=n?.[o];if(i&&"items"in i)n=i.items[r];else return}return n};Sn.parentCollection=(e,t)=>{let n=Sn.itemAtPath(e,t.slice(0,-1)),o=t[t.length-1][0],r=n?.[o];if(r&&"items"in r)return r;throw new Error("Parent collection not found")};function Ec(e,t,n){let o=n(t,e);if(typeof o=="symbol")return o;for(let r of["key","value"]){let i=t[r];if(i&&"items"in i){for(let s=0;s<i.items.length;++s){let a=Ec(Object.freeze(e.concat([[r,s]])),i.items[s],n);if(typeof a=="number")s=a-1;else{if(a===ua)return ua;a===_c&&(i.items.splice(s,1),s-=1)}}typeof o=="function"&&r==="key"&&(o=o(t,e))}}return typeof o=="function"?o(t,e):o}var da="\uFEFF",fa="",pa="",ki="";function Cc(e){switch(e){case da:return"byte-order-mark";case fa:return"doc-mode";case pa:return"flow-error-end";case ki:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(e[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function yt(e){switch(e){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}var Mc=new Set("0123456789ABCDEFabcdef"),yh=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),Si=new Set(",[]{}"),bh=new Set(` ,[]{}
\r	`),ha=e=>!e||bh.has(e),Qo=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(t,n=!1){if(t){if(typeof t!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+t:t,this.lineEndPos=null}this.atEnd=!n;let o=this.next??"stream";for(;o&&(n||this.hasChars(1));)o=yield*this.parseNext(o)}atLineEnd(){let t=this.pos,n=this.buffer[t];for(;n===" "||n==="	";)n=this.buffer[++t];return!n||n==="#"||n===`
`?!0:n==="\r"?this.buffer[t+1]===`
`:!1}charAt(t){return this.buffer[this.pos+t]}continueScalar(t){let n=this.buffer[t];if(this.indentNext>0){let o=0;for(;n===" ";)n=this.buffer[++o+t];if(n==="\r"){let r=this.buffer[o+t+1];if(r===`
`||!r&&!this.atEnd)return t+o+1}return n===`
`||o>=this.indentNext||!n&&!this.atEnd?t+o:-1}if(n==="-"||n==="."){let o=this.buffer.substr(t,3);if((o==="---"||o==="...")&&yt(this.buffer[t+3]))return-1}return t}getLine(){let t=this.lineEndPos;return(typeof t!="number"||t!==-1&&t<this.pos)&&(t=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=t),t===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[t-1]==="\r"&&(t-=1),this.buffer.substring(this.pos,t))}hasChars(t){return this.pos+t<=this.buffer.length}setNext(t){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=t,null}peek(t){return this.buffer.substr(this.pos,t)}*parseNext(t){switch(t){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let t=this.getLine();if(t===null)return this.setNext("stream");if(t[0]===da&&(yield*this.pushCount(1),t=t.substring(1)),t[0]==="%"){let n=t.length,o=t.indexOf("#");for(;o!==-1;){let i=t[o-1];if(i===" "||i==="	"){n=o-1;break}else o=t.indexOf("#",o+1)}for(;;){let i=t[n-1];if(i===" "||i==="	")n-=1;else break}let r=(yield*this.pushCount(n))+(yield*this.pushSpaces(!0));return yield*this.pushCount(t.length-r),this.pushNewline(),"stream"}if(this.atLineEnd()){let n=yield*this.pushSpaces(!0);return yield*this.pushCount(t.length-n),yield*this.pushNewline(),"stream"}return yield fa,yield*this.parseLineStart()}*parseLineStart(){let t=this.charAt(0);if(!t&&!this.atEnd)return this.setNext("line-start");if(t==="-"||t==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");let n=this.peek(3);if((n==="---"||n==="...")&&yt(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,n==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!yt(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[t,n]=this.peek(2);if(!n&&!this.atEnd)return this.setNext("block-start");if((t==="-"||t==="?"||t===":")&&yt(n)){let o=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=o,"block-start"}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);let t=this.getLine();if(t===null)return this.setNext("doc");let n=yield*this.pushIndicators();switch(t[n]){case"#":yield*this.pushCount(t.length-n);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(ha),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return n+=yield*this.parseBlockScalarHeader(),n+=yield*this.pushSpaces(!0),yield*this.pushCount(t.length-n),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let t,n,o=-1;do t=yield*this.pushNewline(),t>0?(n=yield*this.pushSpaces(!1),this.indentValue=o=n):n=0,n+=yield*this.pushSpaces(!0);while(t+n>0);let r=this.getLine();if(r===null)return this.setNext("flow");if((o!==-1&&o<this.indentNext&&r[0]!=="#"||o===0&&(r.startsWith("---")||r.startsWith("..."))&&yt(r[3]))&&!(o===this.indentNext-1&&this.flowLevel===1&&(r[0]==="]"||r[0]==="}")))return this.flowLevel=0,yield pa,yield*this.parseLineStart();let i=0;for(;r[i]===",";)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),r[i]){case void 0:return"flow";case"#":return yield*this.pushCount(r.length-i),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(ha),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{let s=this.charAt(1);if(this.flowKey||yt(s)||s===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let t=this.charAt(0),n=this.buffer.indexOf(t,this.pos+1);if(t==="'")for(;n!==-1&&this.buffer[n+1]==="'";)n=this.buffer.indexOf("'",n+2);else for(;n!==-1;){let i=0;for(;this.buffer[n-1-i]==="\\";)i+=1;if(i%2===0)break;n=this.buffer.indexOf('"',n+1)}let o=this.buffer.substring(0,n),r=o.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){let i=this.continueScalar(r+1);if(i===-1)break;r=o.indexOf(`
`,i)}r!==-1&&(n=r-(o[r-1]==="\r"?2:1))}if(n===-1){if(!this.atEnd)return this.setNext("quoted-scalar");n=this.buffer.length}return yield*this.pushToIndex(n+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let t=this.pos;for(;;){let n=this.buffer[++t];if(n==="+")this.blockScalarKeep=!0;else if(n>"0"&&n<="9")this.blockScalarIndent=Number(n)-1;else if(n!=="-")break}return yield*this.pushUntil(n=>yt(n)||n==="#")}*parseBlockScalar(){let t=this.pos-1,n=0,o;e:for(let i=this.pos;o=this.buffer[i];++i)switch(o){case" ":n+=1;break;case`
`:t=i,n=0;break;case"\r":{let s=this.buffer[i+1];if(!s&&!this.atEnd)return this.setNext("block-scalar");if(s===`
`)break}default:break e}if(!o&&!this.atEnd)return this.setNext("block-scalar");if(n>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=n:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let i=this.continueScalar(t+1);if(i===-1)break;t=this.buffer.indexOf(`
`,i)}while(t!==-1);if(t===-1){if(!this.atEnd)return this.setNext("block-scalar");t=this.buffer.length}}let r=t+1;for(o=this.buffer[r];o===" ";)o=this.buffer[++r];if(o==="	"){for(;o==="	"||o===" "||o==="\r"||o===`
`;)o=this.buffer[++r];t=r-1}else if(!this.blockScalarKeep)do{let i=t-1,s=this.buffer[i];s==="\r"&&(s=this.buffer[--i]);let a=i;for(;s===" ";)s=this.buffer[--i];if(s===`
`&&i>=this.pos&&i+1+n>a)t=i;else break}while(!0);return yield ki,yield*this.pushToIndex(t+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let t=this.flowLevel>0,n=this.pos-1,o=this.pos-1,r;for(;r=this.buffer[++o];)if(r===":"){let i=this.buffer[o+1];if(yt(i)||t&&Si.has(i))break;n=o}else if(yt(r)){let i=this.buffer[o+1];if(r==="\r"&&(i===`
`?(o+=1,r=`
`,i=this.buffer[o+1]):n=o),i==="#"||t&&Si.has(i))break;if(r===`
`){let s=this.continueScalar(o+1);if(s===-1)break;o=Math.max(o,s-2)}}else{if(t&&Si.has(r))break;n=o}return!r&&!this.atEnd?this.setNext("plain-scalar"):(yield ki,yield*this.pushToIndex(n+1,!0),t?"flow":"doc")}*pushCount(t){return t>0?(yield this.buffer.substr(this.pos,t),this.pos+=t,t):0}*pushToIndex(t,n){let o=this.buffer.slice(this.pos,t);return o?(yield o,this.pos+=o.length,o.length):(n&&(yield""),0)}*pushIndicators(){let t=0;e:for(;;){switch(this.charAt(0)){case"!":t+=yield*this.pushTag(),t+=yield*this.pushSpaces(!0);continue e;case"&":t+=yield*this.pushUntil(ha),t+=yield*this.pushSpaces(!0);continue e;case"-":case"?":case":":{let n=this.flowLevel>0,o=this.charAt(1);if(yt(o)||n&&Si.has(o)){n?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,t+=yield*this.pushCount(1),t+=yield*this.pushSpaces(!0);continue e}}}break e}return t}*pushTag(){if(this.charAt(1)==="<"){let t=this.pos+2,n=this.buffer[t];for(;!yt(n)&&n!==">";)n=this.buffer[++t];return yield*this.pushToIndex(n===">"?t+1:t,!1)}else{let t=this.pos+1,n=this.buffer[t];for(;n;)if(yh.has(n))n=this.buffer[++t];else if(n==="%"&&Mc.has(this.buffer[t+1])&&Mc.has(this.buffer[t+2]))n=this.buffer[t+=3];else break;return yield*this.pushToIndex(t,!1)}}*pushNewline(){let t=this.buffer[this.pos];return t===`
`?yield*this.pushCount(1):t==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(t){let n=this.pos-1,o;do o=this.buffer[++n];while(o===" "||t&&o==="	");let r=n-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=n),r}*pushUntil(t){let n=this.pos,o=this.buffer[n];for(;!t(o);)o=this.buffer[++n];return yield*this.pushToIndex(n,!1)}};var Jo=class{constructor(){this.lineStarts=[],this.addNewLine=t=>this.lineStarts.push(t),this.linePos=t=>{let n=0,o=this.lineStarts.length;for(;n<o;){let i=n+o>>1;this.lineStarts[i]<t?n=i+1:o=i}if(this.lineStarts[n]===t)return{line:n+1,col:1};if(n===0)return{line:0,col:t};let r=this.lineStarts[n-1];return{line:n,col:t-r+1}}}};function an(e,t){for(let n=0;n<e.length;++n)if(e[n].type===t)return!0;return!1}function Ac(e){for(let t=0;t<e.length;++t)switch(e[t].type){case"space":case"comment":case"newline":break;default:return t}return-1}function Tc(e){switch(e?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function Ni(e){switch(e.type){case"document":return e.start;case"block-map":{let t=e.items[e.items.length-1];return t.sep??t.start}case"block-seq":return e.items[e.items.length-1].start;default:return[]}}function Jn(e){if(e.length===0)return[];let t=e.length;e:for(;--t>=0;)switch(e[t].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;e[++t]?.type==="space";);return e.splice(t,e.length)}function _i(e,t){if(t.length<1e5)Array.prototype.push.apply(e,t);else for(let n=0;n<t.length;++n)e.push(t[n])}function Ic(e){if(e.start.type==="flow-seq-start")for(let t of e.items)t.sep&&!t.value&&!an(t.start,"explicit-key-ind")&&!an(t.sep,"map-value-ind")&&(t.key&&(t.value=t.key),delete t.key,Tc(t.value)?t.value.end?_i(t.value.end,t.sep):t.value.end=t.sep:_i(t.start,t.sep),delete t.sep)}var er=class{constructor(t){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new Qo,this.onNewLine=t}*parse(t,n=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let o of this.lexer.lex(t,n))yield*this.next(o);n||(yield*this.end())}*next(t){if(this.source=t,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=t.length;return}let n=Cc(t);if(n)if(n==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=n,yield*this.step(),n){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+t.length);break;case"space":this.atNewLine&&t[0]===" "&&(this.indent+=t.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=t.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=t.length}else{let o=`Not a YAML token: ${t}`;yield*this.pop({type:"error",offset:this.offset,message:o,source:t}),this.offset+=t.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let t=this.peek(1);if(this.type==="doc-end"&&t?.type!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!t)return yield*this.stream();switch(t.type){case"document":return yield*this.document(t);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(t);case"block-scalar":return yield*this.blockScalar(t);case"block-map":return yield*this.blockMap(t);case"block-seq":return yield*this.blockSequence(t);case"flow-collection":return yield*this.flowCollection(t);case"doc-end":return yield*this.documentEnd(t)}yield*this.pop()}peek(t){return this.stack[this.stack.length-t]}*pop(t){let n=t??this.stack.pop();if(!n)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield n;else{let o=this.peek(1);switch(n.type==="block-scalar"?n.indent="indent"in o?o.indent:0:n.type==="flow-collection"&&o.type==="document"&&(n.indent=0),n.type==="flow-collection"&&Ic(n),o.type){case"document":o.value=n;break;case"block-scalar":o.props.push(n);break;case"block-map":{let r=o.items[o.items.length-1];if(r.value){o.items.push({start:[],key:n,sep:[]}),this.onKeyLine=!0;return}else if(r.sep)r.value=n;else{Object.assign(r,{key:n,sep:[]}),this.onKeyLine=!r.explicitKey;return}break}case"block-seq":{let r=o.items[o.items.length-1];r.value?o.items.push({start:[],value:n}):r.value=n;break}case"flow-collection":{let r=o.items[o.items.length-1];!r||r.value?o.items.push({start:[],key:n,sep:[]}):r.sep?r.value=n:Object.assign(r,{key:n,sep:[]});return}default:yield*this.pop(),yield*this.pop(n)}if((o.type==="document"||o.type==="block-map"||o.type==="block-seq")&&(n.type==="block-map"||n.type==="block-seq")){let r=n.items[n.items.length-1];r&&!r.sep&&!r.value&&r.start.length>0&&Ac(r.start)===-1&&(n.indent===0||r.start.every(i=>i.type!=="comment"||i.indent<n.indent))&&(o.type==="document"?o.end=r.start:o.items.push({start:r.start}),n.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{let t={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&t.start.push(this.sourceToken),this.stack.push(t);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(t){if(t.value)return yield*this.lineEnd(t);switch(this.type){case"doc-start":{Ac(t.start)!==-1?(yield*this.pop(),yield*this.step()):t.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":t.start.push(this.sourceToken);return}let n=this.startBlockValue(t);n?this.stack.push(n):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(t){if(this.type==="map-value-ind"){let n=Ni(this.peek(2)),o=Jn(n),r;t.end?(r=t.end,r.push(this.sourceToken),delete t.end):r=[this.sourceToken];let i={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:o,key:t,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(t)}*blockScalar(t){switch(this.type){case"space":case"comment":case"newline":t.props.push(this.sourceToken);return;case"scalar":if(t.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,n.value){let o="end"in n.value?n.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else if(n.sep)n.sep.push(this.sourceToken);else{if(this.atIndentedComment(n.start,t.indent)){let r=t.items[t.items.length-2]?.value?.end;if(Array.isArray(r)){_i(r,n.start),r.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return}if(this.indent>=t.indent){let o=!this.onKeyLine&&this.indent===t.indent,r=o&&(n.sep||n.explicitKey)&&this.type!=="seq-item-ind",i=[];if(r&&n.sep&&!n.value){let s=[];for(let a=0;a<n.sep.length;++a){let l=n.sep[a];switch(l.type){case"newline":s.push(a);break;case"space":break;case"comment":l.indent>t.indent&&(s.length=0);break;default:s.length=0}}s.length>=2&&(i=n.sep.splice(s[1]))}switch(this.type){case"anchor":case"tag":r||n.value?(i.push(this.sourceToken),t.items.push({start:i}),this.onKeyLine=!0):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"explicit-key-ind":!n.sep&&!n.explicitKey?(n.start.push(this.sourceToken),n.explicitKey=!0):r||n.value?(i.push(this.sourceToken),t.items.push({start:i,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(n.explicitKey)if(n.sep)if(n.value)t.items.push({start:[],key:null,sep:[this.sourceToken]});else if(an(n.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(Tc(n.key)&&!an(n.sep,"newline")){let s=Jn(n.start),a=n.key,l=n.sep;l.push(this.sourceToken),delete n.key,delete n.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:a,sep:l}]})}else i.length>0?n.sep=n.sep.concat(i,this.sourceToken):n.sep.push(this.sourceToken);else if(an(n.start,"newline"))Object.assign(n,{key:null,sep:[this.sourceToken]});else{let s=Jn(n.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:null,sep:[this.sourceToken]}]})}else n.sep?n.value||r?t.items.push({start:i,key:null,sep:[this.sourceToken]}):an(n.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let s=this.flowScalar(this.type);r||n.value?(t.items.push({start:i,key:s,sep:[]}),this.onKeyLine=!0):n.sep?this.stack.push(s):(Object.assign(n,{key:s,sep:[]}),this.onKeyLine=!0);return}default:{let s=this.startBlockValue(t);if(s){if(s.type==="block-seq"){if(!n.explicitKey&&n.sep&&!an(n.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else o&&t.items.push({start:i});this.stack.push(s);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(n.value){let o="end"in n.value?n.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(n.start,t.indent)){let r=t.items[t.items.length-2]?.value?.end;if(Array.isArray(r)){_i(r,n.start),r.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return;case"anchor":case"tag":if(n.value||this.indent<=t.indent)break;n.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==t.indent)break;n.value||an(n.start,"seq-item-ind")?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return}if(this.indent>t.indent){let o=this.startBlockValue(t);if(o){this.stack.push(o);return}}yield*this.pop(),yield*this.step()}*flowCollection(t){let n=t.items[t.items.length-1];if(this.type==="flow-error-end"){let o;do yield*this.pop(),o=this.peek(1);while(o?.type==="flow-collection")}else if(t.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!n||n.sep?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return;case"map-value-ind":!n||n.value?t.items.push({start:[],key:null,sep:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!n||n.value?t.items.push({start:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let r=this.flowScalar(this.type);!n||n.value?t.items.push({start:[],key:r,sep:[]}):n.sep?this.stack.push(r):Object.assign(n,{key:r,sep:[]});return}case"flow-map-end":case"flow-seq-end":t.end.push(this.sourceToken);return}let o=this.startBlockValue(t);o?this.stack.push(o):(yield*this.pop(),yield*this.step())}else{let o=this.peek(2);if(o.type==="block-map"&&(this.type==="map-value-ind"&&o.indent===t.indent||this.type==="newline"&&!o.items[o.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&o.type!=="flow-collection"){let r=Ni(o),i=Jn(r);Ic(t);let s=t.end.splice(1,t.end.length);s.push(this.sourceToken);let a={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:i,key:t,sep:s}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=a}else yield*this.lineEnd(t)}}flowScalar(t){if(this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}return{type:t,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(t){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;let n=Ni(t),o=Jn(n);return o.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;let n=Ni(t),o=Jn(n);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(t,n){return this.type!=="comment"||this.indent<=n?!1:t.every(o=>o.type==="newline"||o.type==="space")}*documentEnd(t){this.type!=="doc-mode"&&(t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(t){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function vh(e){let t=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||t&&new Jo||null,prettyErrors:t}}function Dc(e,t={}){let{lineCounter:n,prettyErrors:o}=vh(t),r=new er(n?.addNewLine),i=new Zo(t),s=null;for(let a of i.compose(r.parse(e),!0,e.length))if(!s)s=a;else if(s.options.logLevel!=="silent"){s.errors.push(new wt(a.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return o&&n&&(s.errors.forEach(na(e,n)),s.warnings.forEach(na(e,n))),s}function ma(e,t,n){let o;typeof t=="function"?o=t:n===void 0&&t&&typeof t=="object"&&(n=t);let r=Dc(e,n);if(!r)return null;if(r.warnings.forEach(i=>ni(r.options.logLevel,i)),r.errors.length>0){if(r.options.logLevel!=="silent")throw r.errors[0];r.errors=[]}return r.toJS(Object.assign({reviver:o},n))}var $=require("react/jsx-runtime"),O=require("react");function Ce(e){if(typeof e=="string"||typeof e=="number")return""+e;let t="";if(Array.isArray(e))for(let n=0,o;n<e.length;n++)(o=Ce(e[n]))!==""&&(t+=(t&&" ")+o);else for(let n in e)e[n]&&(t+=(t&&" ")+n);return t}var kh={value:()=>{}};function Nn(){for(var e=0,t=arguments.length,n={},o;e<t;++e){if(!(o=arguments[e]+"")||o in n||/[\s.]/.test(o))throw new Error("illegal type: "+o);n[o]=[]}return new Ei(n)}function Ei(e){this._=e}function Sh(e,t){return e.trim().split(/^|\s+/).map(function(n){var o="",r=n.indexOf(".");if(r>=0&&(o=n.slice(r+1),n=n.slice(0,r)),n&&!t.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:o}})}Ei.prototype=Nn.prototype={constructor:Ei,on:function(e,t){var n=this._,o=Sh(e+"",n),r,i=-1,s=o.length;if(arguments.length<2){for(;++i<s;)if((r=(e=o[i]).type)&&(r=Nh(n[r],e.name)))return r;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++i<s;)if(r=(e=o[i]).type)n[r]=Oc(n[r],e.name,t);else if(t==null)for(r in n)n[r]=Oc(n[r],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new Ei(e)},call:function(e,t){if((r=arguments.length-2)>0)for(var n=new Array(r),o=0,r,i;o<r;++o)n[o]=arguments[o+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],o=0,r=i.length;o<r;++o)i[o].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var o=this._[e],r=0,i=o.length;r<i;++r)o[r].value.apply(t,n)}};function Nh(e,t){for(var n=0,o=e.length,r;n<o;++n)if((r=e[n]).name===t)return r.value}function Oc(e,t,n){for(var o=0,r=e.length;o<r;++o)if(e[o].name===t){e[o]=kh,e=e.slice(0,o).concat(e.slice(o+1));break}return n!=null&&e.push({name:t,value:n}),e}var ga="http://www.w3.org/1999/xhtml",Pc={svg:"http://www.w3.org/2000/svg",xhtml:ga,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function tr(e){var t=e+="",n=t.indexOf(":");return n>=0&&(t=e.slice(0,n))!=="xmlns"&&(e=e.slice(n+1)),Pc.hasOwnProperty(t)?{space:Pc[t],local:e}:e}function _h(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===ga&&t.documentElement.namespaceURI===ga?t.createElement(e):t.createElementNS(n,e)}}function Eh(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function $c(e){var t=tr(e);return(t.local?Eh:_h)(t)}function Ch(){}function Mi(e){return e==null?Ch:function(){return this.querySelector(e)}}function Mh(e){typeof e!="function"&&(e=Mi(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=new Array(s),l,c,d=0;d<s;++d)(l=i[d])&&(c=e.call(l,l.__data__,d,i))&&("__data__"in l&&(c.__data__=l.__data__),a[d]=c);return new Je(o,this._parents)}function Ah(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function Ih(){return[]}function ya(e){return e==null?Ih:function(){return this.querySelectorAll(e)}}function Th(e){return function(){return Ah(e.apply(this,arguments))}}function Dh(e){typeof e=="function"?e=Th(e):e=ya(e);for(var t=this._groups,n=t.length,o=[],r=[],i=0;i<n;++i)for(var s=t[i],a=s.length,l,c=0;c<a;++c)(l=s[c])&&(o.push(e.call(l,l.__data__,c,s)),r.push(l));return new Je(o,r)}function ba(e){return function(){return this.matches(e)}}function Lc(e){return function(t){return t.matches(e)}}var Oh=Array.prototype.find;function Ph(e){return function(){return Oh.call(this.children,e)}}function $h(){return this.firstElementChild}function Lh(e){return this.select(e==null?$h:Ph(typeof e=="function"?e:Lc(e)))}var Rh=Array.prototype.filter;function Hh(){return Array.from(this.children)}function zh(e){return function(){return Rh.call(this.children,e)}}function Bh(e){return this.selectAll(e==null?Hh:zh(typeof e=="function"?e:Lc(e)))}function Vh(e){typeof e!="function"&&(e=ba(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=[],l,c=0;c<s;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&a.push(l);return new Je(o,this._parents)}function Rc(e){return new Array(e.length)}function Kh(){return new Je(this._enter||this._groups.map(Rc),this._parents)}function Ci(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}Ci.prototype={constructor:Ci,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function Fh(e){return function(){return e}}function qh(e,t,n,o,r,i){for(var s=0,a,l=t.length,c=i.length;s<c;++s)(a=t[s])?(a.__data__=i[s],o[s]=a):n[s]=new Ci(e,i[s]);for(;s<l;++s)(a=t[s])&&(r[s]=a)}function Yh(e,t,n,o,r,i,s){var a,l,c=new Map,d=t.length,f=i.length,u=new Array(d),m;for(a=0;a<d;++a)(l=t[a])&&(u[a]=m=s.call(l,l.__data__,a,t)+"",c.has(m)?r[a]=l:c.set(m,l));for(a=0;a<f;++a)m=s.call(e,i[a],a,i)+"",(l=c.get(m))?(o[a]=l,l.__data__=i[a],c.delete(m)):n[a]=new Ci(e,i[a]);for(a=0;a<d;++a)(l=t[a])&&c.get(u[a])===l&&(r[a]=l)}function Wh(e){return e.__data__}function jh(e,t){if(!arguments.length)return Array.from(this,Wh);var n=t?Yh:qh,o=this._parents,r=this._groups;typeof e!="function"&&(e=Fh(e));for(var i=r.length,s=new Array(i),a=new Array(i),l=new Array(i),c=0;c<i;++c){var d=o[c],f=r[c],u=f.length,m=Uh(e.call(d,d&&d.__data__,c,o)),y=m.length,g=a[c]=new Array(y),b=s[c]=new Array(y),v=l[c]=new Array(u);n(d,f,g,b,v,m,t);for(var S=0,w=0,x,_;S<y;++S)if(x=g[S]){for(S>=w&&(w=S+1);!(_=b[w])&&++w<y;);x._next=_||null}}return s=new Je(s,o),s._enter=a,s._exit=l,s}function Uh(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function Xh(){return new Je(this._exit||this._groups.map(Rc),this._parents)}function Gh(e,t,n){var o=this.enter(),r=this,i=this.exit();return typeof e=="function"?(o=e(o),o&&(o=o.selection())):o=o.append(e+""),t!=null&&(r=t(r),r&&(r=r.selection())),n==null?i.remove():n(i),o&&r?o.merge(r).order():r}function Zh(e){for(var t=e.selection?e.selection():e,n=this._groups,o=t._groups,r=n.length,i=o.length,s=Math.min(r,i),a=new Array(r),l=0;l<s;++l)for(var c=n[l],d=o[l],f=c.length,u=a[l]=new Array(f),m,y=0;y<f;++y)(m=c[y]||d[y])&&(u[y]=m);for(;l<r;++l)a[l]=n[l];return new Je(a,this._parents)}function Qh(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var o=e[t],r=o.length-1,i=o[r],s;--r>=0;)(s=o[r])&&(i&&s.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(s,i),i=s);return this}function Jh(e){e||(e=em);function t(f,u){return f&&u?e(f.__data__,u.__data__):!f-!u}for(var n=this._groups,o=n.length,r=new Array(o),i=0;i<o;++i){for(var s=n[i],a=s.length,l=r[i]=new Array(a),c,d=0;d<a;++d)(c=s[d])&&(l[d]=c);l.sort(t)}return new Je(r,this._parents).order()}function em(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function tm(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function nm(){return Array.from(this)}function om(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,i=o.length;r<i;++r){var s=o[r];if(s)return s}return null}function rm(){let e=0;for(let t of this)++e;return e}function im(){return!this.node()}function sm(e){for(var t=this._groups,n=0,o=t.length;n<o;++n)for(var r=t[n],i=0,s=r.length,a;i<s;++i)(a=r[i])&&e.call(a,a.__data__,i,r);return this}function am(e){return function(){this.removeAttribute(e)}}function lm(e){return function(){this.removeAttributeNS(e.space,e.local)}}function cm(e,t){return function(){this.setAttribute(e,t)}}function um(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function dm(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function fm(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function pm(e,t){var n=tr(e);if(arguments.length<2){var o=this.node();return n.local?o.getAttributeNS(n.space,n.local):o.getAttribute(n)}return this.each((t==null?n.local?lm:am:typeof t=="function"?n.local?fm:dm:n.local?um:cm)(n,t))}function Hc(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function hm(e){return function(){this.style.removeProperty(e)}}function mm(e,t,n){return function(){this.style.setProperty(e,t,n)}}function gm(e,t,n){return function(){var o=t.apply(this,arguments);o==null?this.style.removeProperty(e):this.style.setProperty(e,o,n)}}function wm(e,t,n){return arguments.length>1?this.each((t==null?hm:typeof t=="function"?gm:mm)(e,t,n??"")):_n(this.node(),e)}function _n(e,t){return e.style.getPropertyValue(t)||Hc(e).getComputedStyle(e,null).getPropertyValue(t)}function ym(e){return function(){delete this[e]}}function bm(e,t){return function(){this[e]=t}}function vm(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function xm(e,t){return arguments.length>1?this.each((t==null?ym:typeof t=="function"?vm:bm)(e,t)):this.node()[e]}function zc(e){return e.trim().split(/^|\s+/)}function va(e){return e.classList||new Bc(e)}function Bc(e){this._node=e,this._names=zc(e.getAttribute("class")||"")}Bc.prototype={add:function(e){var t=this._names.indexOf(e);t<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function Vc(e,t){for(var n=va(e),o=-1,r=t.length;++o<r;)n.add(t[o])}function Kc(e,t){for(var n=va(e),o=-1,r=t.length;++o<r;)n.remove(t[o])}function km(e){return function(){Vc(this,e)}}function Sm(e){return function(){Kc(this,e)}}function Nm(e,t){return function(){(t.apply(this,arguments)?Vc:Kc)(this,e)}}function _m(e,t){var n=zc(e+"");if(arguments.length<2){for(var o=va(this.node()),r=-1,i=n.length;++r<i;)if(!o.contains(n[r]))return!1;return!0}return this.each((typeof t=="function"?Nm:t?km:Sm)(n,t))}function Em(){this.textContent=""}function Cm(e){return function(){this.textContent=e}}function Mm(e){return function(){var t=e.apply(this,arguments);this.textContent=t??""}}function Am(e){return arguments.length?this.each(e==null?Em:(typeof e=="function"?Mm:Cm)(e)):this.node().textContent}function Im(){this.innerHTML=""}function Tm(e){return function(){this.innerHTML=e}}function Dm(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??""}}function Om(e){return arguments.length?this.each(e==null?Im:(typeof e=="function"?Dm:Tm)(e)):this.node().innerHTML}function Pm(){this.nextSibling&&this.parentNode.appendChild(this)}function $m(){return this.each(Pm)}function Lm(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function Rm(){return this.each(Lm)}function Hm(e){var t=typeof e=="function"?e:$c(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function zm(){return null}function Bm(e,t){var n=typeof e=="function"?e:$c(e),o=t==null?zm:typeof t=="function"?t:Mi(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),o.apply(this,arguments)||null)})}function Vm(){var e=this.parentNode;e&&e.removeChild(this)}function Km(){return this.each(Vm)}function Fm(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function qm(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Ym(e){return this.select(e?qm:Fm)}function Wm(e){return arguments.length?this.property("__data__",e):this.node().__data__}function jm(e){return function(t){e.call(this,t,this.__data__)}}function Um(e){return e.trim().split(/^|\s+/).map(function(t){var n="",o=t.indexOf(".");return o>=0&&(n=t.slice(o+1),t=t.slice(0,o)),{type:t,name:n}})}function Xm(e){return function(){var t=this.__on;if(t){for(var n=0,o=-1,r=t.length,i;n<r;++n)i=t[n],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):t[++o]=i;++o?t.length=o:delete this.__on}}}function Gm(e,t,n){return function(){var o=this.__on,r,i=jm(t);if(o){for(var s=0,a=o.length;s<a;++s)if((r=o[s]).type===e.type&&r.name===e.name){this.removeEventListener(r.type,r.listener,r.options),this.addEventListener(r.type,r.listener=i,r.options=n),r.value=t;return}}this.addEventListener(e.type,i,n),r={type:e.type,name:e.name,value:t,listener:i,options:n},o?o.push(r):this.__on=[r]}}function Zm(e,t,n){var o=Um(e+""),r,i=o.length,s;if(arguments.length<2){var a=this.node().__on;if(a){for(var l=0,c=a.length,d;l<c;++l)for(r=0,d=a[l];r<i;++r)if((s=o[r]).type===d.type&&s.name===d.name)return d.value}return}for(a=t?Gm:Xm,r=0;r<i;++r)this.each(a(o[r],t,n));return this}function Fc(e,t,n){var o=Hc(e),r=o.CustomEvent;typeof r=="function"?r=new r(t,n):(r=o.document.createEvent("Event"),n?(r.initEvent(t,n.bubbles,n.cancelable),r.detail=n.detail):r.initEvent(t,!1,!1)),e.dispatchEvent(r)}function Qm(e,t){return function(){return Fc(this,e,t)}}function Jm(e,t){return function(){return Fc(this,e,t.apply(this,arguments))}}function eg(e,t){return this.each((typeof t=="function"?Jm:Qm)(e,t))}function*tg(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,i=o.length,s;r<i;++r)(s=o[r])&&(yield s)}var qc=[null];function Je(e,t){this._groups=e,this._parents=t}function En(){return new Je([[document.documentElement]],qc)}function ng(){return this}Je.prototype=En.prototype={constructor:Je,select:Mh,selectAll:Dh,selectChild:Lh,selectChildren:Bh,filter:Vh,data:jh,enter:Kh,exit:Xh,join:Gh,merge:Zh,selection:ng,order:Qh,sort:Jh,call:tm,nodes:nm,node:om,size:rm,empty:im,each:sm,attr:pm,style:wm,property:xm,classed:_m,text:Am,html:Om,raise:$m,lower:Rm,append:Hm,insert:Bm,remove:Km,clone:Ym,datum:Wm,on:Zm,dispatch:eg,[Symbol.iterator]:tg};function Ve(e){return typeof e=="string"?new Je([[document.querySelector(e)]],[document.documentElement]):new Je([[e]],qc)}var og=0;function rg(){return new wa}function wa(){this._="@"+(++og).toString(36)}wa.prototype=rg.prototype={constructor:wa,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function ig(e){let t;for(;t=e.sourceEvent;)e=t;return e}function je(e,t){if(e=ig(e),t===void 0&&(t=e.currentTarget),t){var n=t.ownerSVGElement||t;if(n.createSVGPoint){var o=n.createSVGPoint();return o.x=e.clientX,o.y=e.clientY,o=o.matrixTransform(t.getScreenCTM().inverse()),[o.x,o.y]}if(t.getBoundingClientRect){var r=t.getBoundingClientRect();return[e.clientX-r.left-t.clientLeft,e.clientY-r.top-t.clientTop]}}return[e.pageX,e.pageY]}var sg={passive:!1},nr={capture:!0,passive:!1};function xa(e){e.stopImmediatePropagation()}function eo(e){e.preventDefault(),e.stopImmediatePropagation()}function Sa(e){var t=e.document.documentElement,n=Ve(e).on("dragstart.drag",eo,nr);"onselectstart"in t?n.on("selectstart.drag",eo,nr):(t.__noselect=t.style.MozUserSelect,t.style.MozUserSelect="none")}function Na(e,t){var n=e.document.documentElement,o=Ve(e).on("dragstart.drag",null);t&&(o.on("click.drag",eo,nr),setTimeout(function(){o.on("click.drag",null)},0)),"onselectstart"in n?o.on("selectstart.drag",null):(n.style.MozUserSelect=n.__noselect,delete n.__noselect)}var Ai=e=>()=>e;function ka(e,{sourceEvent:t,subject:n,target:o,identifier:r,active:i,x:s,y:a,dx:l,dy:c,dispatch:d}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},subject:{value:n,enumerable:!0,configurable:!0},target:{value:o,enumerable:!0,configurable:!0},identifier:{value:r,enumerable:!0,configurable:!0},active:{value:i,enumerable:!0,configurable:!0},x:{value:s,enumerable:!0,configurable:!0},y:{value:a,enumerable:!0,configurable:!0},dx:{value:l,enumerable:!0,configurable:!0},dy:{value:c,enumerable:!0,configurable:!0},_:{value:d}})}ka.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function ag(e){return!e.ctrlKey&&!e.button}function lg(){return this.parentNode}function cg(e,t){return t??{x:e.x,y:e.y}}function ug(){return navigator.maxTouchPoints||"ontouchstart"in this}function _a(){var e=ag,t=lg,n=cg,o=ug,r={},i=Nn("start","drag","end"),s=0,a,l,c,d,f=0;function u(x){x.on("mousedown.drag",m).filter(o).on("touchstart.drag",b).on("touchmove.drag",v,sg).on("touchend.drag touchcancel.drag",S).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function m(x,_){if(!(d||!e.call(this,x,_))){var N=w(this,t.call(this,x,_),x,_,"mouse");N&&(Ve(x.view).on("mousemove.drag",y,nr).on("mouseup.drag",g,nr),Sa(x.view),xa(x),c=!1,a=x.clientX,l=x.clientY,N("start",x))}}function y(x){if(eo(x),!c){var _=x.clientX-a,N=x.clientY-l;c=_*_+N*N>f}r.mouse("drag",x)}function g(x){Ve(x.view).on("mousemove.drag mouseup.drag",null),Na(x.view,c),eo(x),r.mouse("end",x)}function b(x,_){if(e.call(this,x,_)){var N=x.changedTouches,A=t.call(this,x,_),E=N.length,T,Y;for(T=0;T<E;++T)(Y=w(this,A,x,_,N[T].identifier,N[T]))&&(xa(x),Y("start",x,N[T]))}}function v(x){var _=x.changedTouches,N=_.length,A,E;for(A=0;A<N;++A)(E=r[_[A].identifier])&&(eo(x),E("drag",x,_[A]))}function S(x){var _=x.changedTouches,N=_.length,A,E;for(d&&clearTimeout(d),d=setTimeout(function(){d=null},500),A=0;A<N;++A)(E=r[_[A].identifier])&&(xa(x),E("end",x,_[A]))}function w(x,_,N,A,E,T){var Y=i.copy(),z=je(T||N,_),V,K,k;if((k=n.call(x,new ka("beforestart",{sourceEvent:N,target:u,identifier:E,active:s,x:z[0],y:z[1],dx:0,dy:0,dispatch:Y}),A))!=null)return V=k.x-z[0]||0,K=k.y-z[1]||0,function I(M,D,L){var P=z,F;switch(M){case"start":r[E]=I,F=s++;break;case"end":delete r[E],--s;case"drag":z=je(L||D,_),F=s;break}Y.call(M,x,new ka(M,{sourceEvent:D,subject:k,target:u,identifier:E,active:F,x:z[0]+V,y:z[1]+K,dx:z[0]-P[0],dy:z[1]-P[1],dispatch:Y}),A)}}return u.filter=function(x){return arguments.length?(e=typeof x=="function"?x:Ai(!!x),u):e},u.container=function(x){return arguments.length?(t=typeof x=="function"?x:Ai(x),u):t},u.subject=function(x){return arguments.length?(n=typeof x=="function"?x:Ai(x),u):n},u.touchable=function(x){return arguments.length?(o=typeof x=="function"?x:Ai(!!x),u):o},u.on=function(){var x=i.on.apply(i,arguments);return x===i?u:x},u.clickDistance=function(x){return arguments.length?(f=(x=+x)*x,u):Math.sqrt(f)},u}function ro(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function ir(e,t){var n=Object.create(e.prototype);for(var o in t)n[o]=t[o];return n}function ln(){}var In=.7,oo=1/In,to="\\s*([+-]?\\d+)\\s*",or="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Pt="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",dg=/^#([0-9a-f]{3,8})$/,fg=new RegExp(`^rgb\\(${to},${to},${to}\\)$`),pg=new RegExp(`^rgb\\(${Pt},${Pt},${Pt}\\)$`),hg=new RegExp(`^rgba\\(${to},${to},${to},${or}\\)$`),mg=new RegExp(`^rgba\\(${Pt},${Pt},${Pt},${or}\\)$`),gg=new RegExp(`^hsl\\(${or},${Pt},${Pt}\\)$`),wg=new RegExp(`^hsla\\(${or},${Pt},${Pt},${or}\\)$`),Yc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};ro(ln,qt,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Wc,formatHex:Wc,formatHex8:yg,formatHsl:bg,formatRgb:jc,toString:jc});function Wc(){return this.rgb().formatHex()}function yg(){return this.rgb().formatHex8()}function bg(){return nu(this).formatHsl()}function jc(){return this.rgb().formatRgb()}function qt(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=dg.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?Uc(t):n===3?new Le(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?Ii(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?Ii(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=fg.exec(e))?new Le(t[1],t[2],t[3],1):(t=pg.exec(e))?new Le(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=hg.exec(e))?Ii(t[1],t[2],t[3],t[4]):(t=mg.exec(e))?Ii(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=gg.exec(e))?Zc(t[1],t[2]/100,t[3]/100,1):(t=wg.exec(e))?Zc(t[1],t[2]/100,t[3]/100,t[4]):Yc.hasOwnProperty(e)?Uc(Yc[e]):e==="transparent"?new Le(NaN,NaN,NaN,0):null}function Uc(e){return new Le(e>>16&255,e>>8&255,e&255,1)}function Ii(e,t,n,o){return o<=0&&(e=t=n=NaN),new Le(e,t,n,o)}function Ta(e){return e instanceof ln||(e=qt(e)),e?(e=e.rgb(),new Le(e.r,e.g,e.b,e.opacity)):new Le}function sr(e,t,n,o){return arguments.length===1?Ta(e):new Le(e,t,n,o??1)}function Le(e,t,n,o){this.r=+e,this.g=+t,this.b=+n,this.opacity=+o}ro(Le,sr,ir(ln,{brighter(e){return e=e==null?oo:Math.pow(oo,e),new Le(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?In:Math.pow(In,e),new Le(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new Le(Mn(this.r),Mn(this.g),Mn(this.b),Di(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Xc,formatHex:Xc,formatHex8:vg,formatRgb:Gc,toString:Gc}));function Xc(){return`#${Cn(this.r)}${Cn(this.g)}${Cn(this.b)}`}function vg(){return`#${Cn(this.r)}${Cn(this.g)}${Cn(this.b)}${Cn((isNaN(this.opacity)?1:this.opacity)*255)}`}function Gc(){let e=Di(this.opacity);return`${e===1?"rgb(":"rgba("}${Mn(this.r)}, ${Mn(this.g)}, ${Mn(this.b)}${e===1?")":`, ${e})`}`}function Di(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function Mn(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function Cn(e){return e=Mn(e),(e<16?"0":"")+e.toString(16)}function Zc(e,t,n,o){return o<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new bt(e,t,n,o)}function nu(e){if(e instanceof bt)return new bt(e.h,e.s,e.l,e.opacity);if(e instanceof ln||(e=qt(e)),!e)return new bt;if(e instanceof bt)return e;e=e.rgb();var t=e.r/255,n=e.g/255,o=e.b/255,r=Math.min(t,n,o),i=Math.max(t,n,o),s=NaN,a=i-r,l=(i+r)/2;return a?(t===i?s=(n-o)/a+(n<o)*6:n===i?s=(o-t)/a+2:s=(t-n)/a+4,a/=l<.5?i+r:2-i-r,s*=60):a=l>0&&l<1?0:s,new bt(s,a,l,e.opacity)}function Pi(e,t,n,o){return arguments.length===1?nu(e):new bt(e,t,n,o??1)}function bt(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}ro(bt,Pi,ir(ln,{brighter(e){return e=e==null?oo:Math.pow(oo,e),new bt(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?In:Math.pow(In,e),new bt(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,o=n+(n<.5?n:1-n)*t,r=2*n-o;return new Le(Ea(e>=240?e-240:e+120,r,o),Ea(e,r,o),Ea(e<120?e+240:e-120,r,o),this.opacity)},clamp(){return new bt(Qc(this.h),Ti(this.s),Ti(this.l),Di(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=Di(this.opacity);return`${e===1?"hsl(":"hsla("}${Qc(this.h)}, ${Ti(this.s)*100}%, ${Ti(this.l)*100}%${e===1?")":`, ${e})`}`}}));function Qc(e){return e=(e||0)%360,e<0?e+360:e}function Ti(e){return Math.max(0,Math.min(1,e||0))}function Ea(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}var ou=Math.PI/180,ru=180/Math.PI,Oi=18,iu=.96422,su=1,au=.82521,lu=4/29,no=6/29,cu=3*no*no,xg=no*no*no;function uu(e){if(e instanceof $t)return new $t(e.l,e.a,e.b,e.opacity);if(e instanceof Ft)return fu(e);e instanceof Le||(e=Ta(e));var t=Ia(e.r),n=Ia(e.g),o=Ia(e.b),r=Ca((.2225045*t+.7168786*n+.0606169*o)/su),i,s;return t===n&&n===o?i=s=r:(i=Ca((.4360747*t+.3850649*n+.1430804*o)/iu),s=Ca((.0139322*t+.0971045*n+.7141733*o)/au)),new $t(116*r-16,500*(i-r),200*(r-s),e.opacity)}function du(e,t,n,o){return arguments.length===1?uu(e):new $t(e,t,n,o??1)}function $t(e,t,n,o){this.l=+e,this.a=+t,this.b=+n,this.opacity=+o}ro($t,du,ir(ln,{brighter(e){return new $t(this.l+Oi*(e??1),this.a,this.b,this.opacity)},darker(e){return new $t(this.l-Oi*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=iu*Ma(t),e=su*Ma(e),n=au*Ma(n),new Le(Aa(3.1338561*t-1.6168667*e-.4906146*n),Aa(-.9787684*t+1.9161415*e+.033454*n),Aa(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function Ca(e){return e>xg?Math.pow(e,1/3):e/cu+lu}function Ma(e){return e>no?e*e*e:cu*(e-lu)}function Aa(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function Ia(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function kg(e){if(e instanceof Ft)return new Ft(e.h,e.c,e.l,e.opacity);if(e instanceof $t||(e=uu(e)),e.a===0&&e.b===0)return new Ft(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*ru;return new Ft(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function $i(e,t,n,o){return arguments.length===1?kg(e):new Ft(e,t,n,o??1)}function Ft(e,t,n,o){this.h=+e,this.c=+t,this.l=+n,this.opacity=+o}function fu(e){if(isNaN(e.h))return new $t(e.l,0,0,e.opacity);var t=e.h*ou;return new $t(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}ro(Ft,$i,ir(ln,{brighter(e){return new Ft(this.h,this.c,this.l+Oi*(e??1),this.opacity)},darker(e){return new Ft(this.h,this.c,this.l-Oi*(e??1),this.opacity)},rgb(){return fu(this).rgb()}}));var pu=-.14861,Da=1.78277,Oa=-.29227,Li=-.90649,rr=1.97294,Jc=rr*Li,eu=rr*Da,tu=Da*Oa-Li*pu;function Sg(e){if(e instanceof An)return new An(e.h,e.s,e.l,e.opacity);e instanceof Le||(e=Ta(e));var t=e.r/255,n=e.g/255,o=e.b/255,r=(tu*o+Jc*t-eu*n)/(tu+Jc-eu),i=o-r,s=(rr*(n-r)-Oa*i)/Li,a=Math.sqrt(s*s+i*i)/(rr*r*(1-r)),l=a?Math.atan2(s,i)*ru-120:NaN;return new An(l<0?l+360:l,a,r,e.opacity)}function Ri(e,t,n,o){return arguments.length===1?Sg(e):new An(e,t,n,o??1)}function An(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}ro(An,Ri,ir(ln,{brighter(e){return e=e==null?oo:Math.pow(oo,e),new An(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?In:Math.pow(In,e),new An(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*ou,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),o=Math.cos(e),r=Math.sin(e);return new Le(255*(t+n*(pu*o+Da*r)),255*(t+n*(Oa*o+Li*r)),255*(t+n*(rr*o)),this.opacity)}}));function gu(e,t,n,o,r){var i=e*e,s=i*e;return((1-3*e+3*i-s)*t+(4-6*i+3*s)*n+(1+3*e+3*i-3*s)*o+s*r)/6}function Ng(e){var t=e.length-1;return function(n){var o=n<=0?n=0:n>=1?(n=1,t-1):Math.floor(n*t),r=e[o],i=e[o+1],s=o>0?e[o-1]:2*r-i,a=o<t-1?e[o+2]:2*i-r;return gu((n-o/t)*t,s,r,i,a)}}function _g(e){var t=e.length;return function(n){var o=Math.floor(((n%=1)<0?++n:n)*t),r=e[(o+t-1)%t],i=e[o%t],s=e[(o+1)%t],a=e[(o+2)%t];return gu((n-o/t)*t,r,i,s,a)}}var zi=e=>()=>e;function wu(e,t){return function(n){return e+n*t}}function Eg(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(o){return Math.pow(e+o*t,n)}}function Ra(e,t){var n=t-e;return n?wu(e,n>180||n<-180?n-360*Math.round(n/360):n):zi(isNaN(e)?t:e)}function Cg(e){return(e=+e)==1?Ue:function(t,n){return n-t?Eg(t,n,e):zi(isNaN(t)?n:t)}}function Ue(e,t){var n=t-e;return n?wu(e,n):zi(isNaN(e)?t:e)}var ar=(function e(t){var n=Cg(t);function o(r,i){var s=n((r=sr(r)).r,(i=sr(i)).r),a=n(r.g,i.g),l=n(r.b,i.b),c=Ue(r.opacity,i.opacity);return function(d){return r.r=s(d),r.g=a(d),r.b=l(d),r.opacity=c(d),r+""}}return o.gamma=e,o})(1);function yu(e){return function(t){var n=t.length,o=new Array(n),r=new Array(n),i=new Array(n),s,a;for(s=0;s<n;++s)a=sr(t[s]),o[s]=a.r||0,r[s]=a.g||0,i[s]=a.b||0;return o=e(o),r=e(r),i=e(i),a.opacity=1,function(l){return a.r=o(l),a.g=r(l),a.b=i(l),a+""}}}var v_=yu(Ng),x_=yu(_g);function Mg(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,o=t.slice(),r;return function(i){for(r=0;r<n;++r)o[r]=e[r]*(1-i)+t[r]*i;return o}}function Ag(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ig(e,t){var n=t?t.length:0,o=e?Math.min(n,e.length):0,r=new Array(o),i=new Array(n),s;for(s=0;s<o;++s)r[s]=io(e[s],t[s]);for(;s<n;++s)i[s]=t[s];return function(a){for(s=0;s<o;++s)i[s]=r[s](a);return i}}function Tg(e,t){var n=new Date;return e=+e,t=+t,function(o){return n.setTime(e*(1-o)+t*o),n}}function vt(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function Dg(e,t){var n={},o={},r;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(r in t)r in e?n[r]=io(e[r],t[r]):o[r]=t[r];return function(i){for(r in n)o[r]=n[r](i);return o}}var $a=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Pa=new RegExp($a.source,"g");function Og(e){return function(){return e}}function Pg(e){return function(t){return e(t)+""}}function Ha(e,t){var n=$a.lastIndex=Pa.lastIndex=0,o,r,i,s=-1,a=[],l=[];for(e=e+"",t=t+"";(o=$a.exec(e))&&(r=Pa.exec(t));)(i=r.index)>n&&(i=t.slice(n,i),a[s]?a[s]+=i:a[++s]=i),(o=o[0])===(r=r[0])?a[s]?a[s]+=r:a[++s]=r:(a[++s]=null,l.push({i:s,x:vt(o,r)})),n=Pa.lastIndex;return n<t.length&&(i=t.slice(n),a[s]?a[s]+=i:a[++s]=i),a.length<2?l[0]?Pg(l[0].x):Og(t):(t=l.length,function(c){for(var d=0,f;d<t;++d)a[(f=l[d]).i]=f.x(c);return a.join("")})}function io(e,t){var n=typeof t,o;return t==null||n==="boolean"?zi(t):(n==="number"?vt:n==="string"?(o=qt(t))?(t=o,ar):Ha:t instanceof qt?ar:t instanceof Date?Tg:Ag(t)?Mg:Array.isArray(t)?Ig:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?Dg:vt)(e,t)}var hu=180/Math.PI,La={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function bu(e,t,n,o,r,i){var s,a,l;return(s=Math.sqrt(e*e+t*t))&&(e/=s,t/=s),(l=e*n+t*o)&&(n-=e*l,o-=t*l),(a=Math.sqrt(n*n+o*o))&&(n/=a,o/=a,l/=a),e*o<t*n&&(e=-e,t=-t,l=-l,s=-s),{translateX:r,translateY:i,rotate:Math.atan2(t,e)*hu,skewX:Math.atan(l)*hu,scaleX:s,scaleY:a}}var Hi;function $g(e){let t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?La:bu(t.a,t.b,t.c,t.d,t.e,t.f)}function Lg(e){return e==null||(Hi||(Hi=document.createElementNS("http://www.w3.org/2000/svg","g")),Hi.setAttribute("transform",e),!(e=Hi.transform.baseVal.consolidate()))?La:(e=e.matrix,bu(e.a,e.b,e.c,e.d,e.e,e.f))}function vu(e,t,n,o){function r(c){return c.length?c.pop()+" ":""}function i(c,d,f,u,m,y){if(c!==f||d!==u){var g=m.push("translate(",null,t,null,n);y.push({i:g-4,x:vt(c,f)},{i:g-2,x:vt(d,u)})}else(f||u)&&m.push("translate("+f+t+u+n)}function s(c,d,f,u){c!==d?(c-d>180?d+=360:d-c>180&&(c+=360),u.push({i:f.push(r(f)+"rotate(",null,o)-2,x:vt(c,d)})):d&&f.push(r(f)+"rotate("+d+o)}function a(c,d,f,u){c!==d?u.push({i:f.push(r(f)+"skewX(",null,o)-2,x:vt(c,d)}):d&&f.push(r(f)+"skewX("+d+o)}function l(c,d,f,u,m,y){if(c!==f||d!==u){var g=m.push(r(m)+"scale(",null,",",null,")");y.push({i:g-4,x:vt(c,f)},{i:g-2,x:vt(d,u)})}else(f!==1||u!==1)&&m.push(r(m)+"scale("+f+","+u+")")}return function(c,d){var f=[],u=[];return c=e(c),d=e(d),i(c.translateX,c.translateY,d.translateX,d.translateY,f,u),s(c.rotate,d.rotate,f,u),a(c.skewX,d.skewX,f,u),l(c.scaleX,c.scaleY,d.scaleX,d.scaleY,f,u),c=d=null,function(m){for(var y=-1,g=u.length,b;++y<g;)f[(b=u[y]).i]=b.x(m);return f.join("")}}}var xu=vu($g,"px, ","px)","deg)"),ku=vu(Lg,", ",")",")"),Rg=1e-12;function mu(e){return((e=Math.exp(e))+1/e)/2}function Hg(e){return((e=Math.exp(e))-1/e)/2}function zg(e){return((e=Math.exp(2*e))-1)/(e+1)}var so=(function e(t,n,o){function r(i,s){var a=i[0],l=i[1],c=i[2],d=s[0],f=s[1],u=s[2],m=d-a,y=f-l,g=m*m+y*y,b,v;if(g<Rg)v=Math.log(u/c)/t,b=function(A){return[a+A*m,l+A*y,c*Math.exp(t*A*v)]};else{var S=Math.sqrt(g),w=(u*u-c*c+o*g)/(2*c*n*S),x=(u*u-c*c-o*g)/(2*u*n*S),_=Math.log(Math.sqrt(w*w+1)-w),N=Math.log(Math.sqrt(x*x+1)-x);v=(N-_)/t,b=function(A){var E=A*v,T=mu(_),Y=c/(n*S)*(T*zg(t*E+_)-Hg(_));return[a+Y*m,l+Y*y,c*T/mu(t*E+_)]}}return b.duration=Math.abs(v)*1e3*t/Math.SQRT2,b}return r.rho=function(i){var s=Math.max(.001,+i),a=s*s,l=a*a;return e(s,a,l)},r})(Math.SQRT2,2,4);function Su(e){return function(t,n){var o=e((t=Pi(t)).h,(n=Pi(n)).h),r=Ue(t.s,n.s),i=Ue(t.l,n.l),s=Ue(t.opacity,n.opacity);return function(a){return t.h=o(a),t.s=r(a),t.l=i(a),t.opacity=s(a),t+""}}}var k_=Su(Ra),S_=Su(Ue);function Nu(e){return function(t,n){var o=e((t=$i(t)).h,(n=$i(n)).h),r=Ue(t.c,n.c),i=Ue(t.l,n.l),s=Ue(t.opacity,n.opacity);return function(a){return t.h=o(a),t.c=r(a),t.l=i(a),t.opacity=s(a),t+""}}}var N_=Nu(Ra),__=Nu(Ue);function _u(e){return(function t(n){n=+n;function o(r,i){var s=e((r=Ri(r)).h,(i=Ri(i)).h),a=Ue(r.s,i.s),l=Ue(r.l,i.l),c=Ue(r.opacity,i.opacity);return function(d){return r.h=s(d),r.s=a(d),r.l=l(Math.pow(d,n)),r.opacity=c(d),r+""}}return o.gamma=t,o})(1)}var E_=_u(Ra),C_=_u(Ue);var ao=0,cr=0,lr=0,Cu=1e3,Bi,ur,Vi=0,Tn=0,Fi=0,dr=typeof performance=="object"&&performance.now?performance:Date,Mu=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function qi(){return Tn||(Mu(Bg),Tn=dr.now()+Fi)}function Bg(){Tn=0}function Ki(){this._call=this._time=this._next=null}Ki.prototype=Ba.prototype={constructor:Ki,restart:function(e,t,n){if(typeof e!="function")throw new TypeError("callback is not a function");n=(n==null?qi():+n)+(t==null?0:+t),!this._next&&ur!==this&&(ur?ur._next=this:Bi=this,ur=this),this._call=e,this._time=n,za()},stop:function(){this._call&&(this._call=null,this._time=1/0,za())}};function Ba(e,t,n){var o=new Ki;return o.restart(e,t,n),o}function Vg(){qi(),++ao;for(var e=Bi,t;e;)(t=Tn-e._time)>=0&&e._call.call(void 0,t),e=e._next;--ao}function Eu(){Tn=(Vi=dr.now())+Fi,ao=cr=0;try{Vg()}finally{ao=0,Fg(),Tn=0}}function Kg(){var e=dr.now(),t=e-Vi;t>Cu&&(Fi-=t,Vi=e)}function Fg(){for(var e,t=Bi,n,o=1/0;t;)t._call?(o>t._time&&(o=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:Bi=n);ur=e,za(o)}function za(e){if(!ao){cr&&(cr=clearTimeout(cr));var t=e-Tn;t>24?(e<1/0&&(cr=setTimeout(Eu,Math.ceil(e-dr.now()-Fi)+1)),lr&&(lr=clearInterval(lr))):(lr||(Vi=dr.now(),lr=setInterval(Kg,Cu)),ao=1,Mu(Eu))}}function Va(e,t,n){var o=new Ki;return t=t==null?0:+t,o.restart(r=>{o.stop(),e(r+t)},t,n),o}function Iu(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var Ka=3,I_=(function e(t){t=+t;function n(o){return Math.pow(o,t)}return n.exponent=e,n})(Ka),T_=(function e(t){t=+t;function n(o){return 1-Math.pow(1-o,t)}return n.exponent=e,n})(Ka),D_=(function e(t){t=+t;function n(o){return((o*=2)<=1?Math.pow(o,t):2-Math.pow(2-o,t))/2}return n.exponent=e,n})(Ka),qg=Math.PI,O_=qg/2;function Yi(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var Au=4/11,P_=6/11,$_=8/11,L_=3/4,R_=9/11,H_=10/11,z_=15/16,B_=21/22,V_=63/64,K_=1/Au/Au;var Fa=1.70158,F_=(function e(t){t=+t;function n(o){return(o=+o)*o*(t*(o-1)+o)}return n.overshoot=e,n})(Fa),q_=(function e(t){t=+t;function n(o){return--o*o*((o+1)*t+o)+1}return n.overshoot=e,n})(Fa),Y_=(function e(t){t=+t;function n(o){return((o*=2)<1?o*o*((t+1)*o-t):(o-=2)*o*((t+1)*o+t)+2)/2}return n.overshoot=e,n})(Fa),lo=2*Math.PI,qa=1,Ya=.3,W_=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=lo);function r(i){return t*Yi(- --i)*Math.sin((o-i)/n)}return r.amplitude=function(i){return e(i,n*lo)},r.period=function(i){return e(t,i)},r})(qa,Ya),j_=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=lo);function r(i){return 1-t*Yi(i=+i)*Math.sin((i+o)/n)}return r.amplitude=function(i){return e(i,n*lo)},r.period=function(i){return e(t,i)},r})(qa,Ya),U_=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=lo);function r(i){return((i=i*2-1)<0?t*Yi(-i)*Math.sin((o-i)/n):2-t*Yi(i)*Math.sin((o+i)/n))/2}return r.amplitude=function(i){return e(i,n*lo)},r.period=function(i){return e(t,i)},r})(qa,Ya);var Yg=Nn("start","end","cancel","interrupt"),Wg=[],Ou=0,Tu=1,Wa=2,Wi=3,Du=4,ja=5,ji=6;function Ui(e,t,n,o,r,i){var s=e.__transition;if(!s)e.__transition={};else if(n in s)return;jg(e,n,{name:t,index:o,group:r,on:Yg,tween:Wg,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:Ou})}function Ua(e,t){var n=xt(e,t);if(n.state>Ou)throw new Error("too late; already scheduled");return n}function Lt(e,t){var n=xt(e,t);if(n.state>Wi)throw new Error("too late; already running");return n}function xt(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw new Error("transition not found");return n}function jg(e,t,n){var o=e.__transition,r;o[t]=n,n.timer=Ba(i,0,n.time);function i(c){n.state=Tu,n.timer.restart(s,n.delay,n.time),n.delay<=c&&s(c-n.delay)}function s(c){var d,f,u,m;if(n.state!==Tu)return l();for(d in o)if(m=o[d],m.name===n.name){if(m.state===Wi)return Va(s);m.state===Du?(m.state=ji,m.timer.stop(),m.on.call("interrupt",e,e.__data__,m.index,m.group),delete o[d]):+d<t&&(m.state=ji,m.timer.stop(),m.on.call("cancel",e,e.__data__,m.index,m.group),delete o[d])}if(Va(function(){n.state===Wi&&(n.state=Du,n.timer.restart(a,n.delay,n.time),a(c))}),n.state=Wa,n.on.call("start",e,e.__data__,n.index,n.group),n.state===Wa){for(n.state=Wi,r=new Array(u=n.tween.length),d=0,f=-1;d<u;++d)(m=n.tween[d].value.call(e,e.__data__,n.index,n.group))&&(r[++f]=m);r.length=f+1}}function a(c){for(var d=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=ja,1),f=-1,u=r.length;++f<u;)r[f].call(e,d);n.state===ja&&(n.on.call("end",e,e.__data__,n.index,n.group),l())}function l(){n.state=ji,n.timer.stop(),delete o[t];for(var c in o)return;delete e.__transition}}function fr(e,t){var n=e.__transition,o,r,i=!0,s;if(n){t=t==null?null:t+"";for(s in n){if((o=n[s]).name!==t){i=!1;continue}r=o.state>Wa&&o.state<ja,o.state=ji,o.timer.stop(),o.on.call(r?"interrupt":"cancel",e,e.__data__,o.index,o.group),delete n[s]}i&&delete e.__transition}}function Ug(e){return this.each(function(){fr(this,e)})}function Xg(e,t){var n,o;return function(){var r=Lt(this,e),i=r.tween;if(i!==n){o=n=i;for(var s=0,a=o.length;s<a;++s)if(o[s].name===t){o=o.slice(),o.splice(s,1);break}}r.tween=o}}function Gg(e,t,n){var o,r;if(typeof n!="function")throw new Error;return function(){var i=Lt(this,e),s=i.tween;if(s!==o){r=(o=s).slice();for(var a={name:t,value:n},l=0,c=r.length;l<c;++l)if(r[l].name===t){r[l]=a;break}l===c&&r.push(a)}i.tween=r}}function Zg(e,t){var n=this._id;if(e+="",arguments.length<2){for(var o=xt(this.node(),n).tween,r=0,i=o.length,s;r<i;++r)if((s=o[r]).name===e)return s.value;return null}return this.each((t==null?Xg:Gg)(n,e,t))}function Xa(e,t,n){var o=e._id;return e.each(function(){var r=Lt(this,o);(r.value||(r.value={}))[t]=n.apply(this,arguments)}),function(r){return xt(r,o).value[t]}}function Pu(e,t){var n;return(typeof t=="number"?vt:t instanceof qt?ar:(n=qt(t))?(t=n,ar):Ha)(e,t)}function Qg(e){return function(){this.removeAttribute(e)}}function Jg(e){return function(){this.removeAttributeNS(e.space,e.local)}}function ew(e,t,n){var o,r=n+"",i;return function(){var s=this.getAttribute(e);return s===r?null:s===o?i:i=t(o=s,n)}}function tw(e,t,n){var o,r=n+"",i;return function(){var s=this.getAttributeNS(e.space,e.local);return s===r?null:s===o?i:i=t(o=s,n)}}function nw(e,t,n){var o,r,i;return function(){var s,a=n(this),l;return a==null?void this.removeAttribute(e):(s=this.getAttribute(e),l=a+"",s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a)))}}function ow(e,t,n){var o,r,i;return function(){var s,a=n(this),l;return a==null?void this.removeAttributeNS(e.space,e.local):(s=this.getAttributeNS(e.space,e.local),l=a+"",s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a)))}}function rw(e,t){var n=tr(e),o=n==="transform"?ku:Pu;return this.attrTween(e,typeof t=="function"?(n.local?ow:nw)(n,o,Xa(this,"attr."+e,t)):t==null?(n.local?Jg:Qg)(n):(n.local?tw:ew)(n,o,t))}function iw(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function sw(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function aw(e,t){var n,o;function r(){var i=t.apply(this,arguments);return i!==o&&(n=(o=i)&&sw(e,i)),n}return r._value=t,r}function lw(e,t){var n,o;function r(){var i=t.apply(this,arguments);return i!==o&&(n=(o=i)&&iw(e,i)),n}return r._value=t,r}function cw(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!="function")throw new Error;var o=tr(e);return this.tween(n,(o.local?aw:lw)(o,t))}function uw(e,t){return function(){Ua(this,e).delay=+t.apply(this,arguments)}}function dw(e,t){return t=+t,function(){Ua(this,e).delay=t}}function fw(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?uw:dw)(t,e)):xt(this.node(),t).delay}function pw(e,t){return function(){Lt(this,e).duration=+t.apply(this,arguments)}}function hw(e,t){return t=+t,function(){Lt(this,e).duration=t}}function mw(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?pw:hw)(t,e)):xt(this.node(),t).duration}function gw(e,t){if(typeof t!="function")throw new Error;return function(){Lt(this,e).ease=t}}function ww(e){var t=this._id;return arguments.length?this.each(gw(t,e)):xt(this.node(),t).ease}function yw(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!="function")throw new Error;Lt(this,e).ease=n}}function bw(e){if(typeof e!="function")throw new Error;return this.each(yw(this._id,e))}function vw(e){typeof e!="function"&&(e=ba(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=[],l,c=0;c<s;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&a.push(l);return new Wt(o,this._parents,this._name,this._id)}function xw(e){if(e._id!==this._id)throw new Error;for(var t=this._groups,n=e._groups,o=t.length,r=n.length,i=Math.min(o,r),s=new Array(o),a=0;a<i;++a)for(var l=t[a],c=n[a],d=l.length,f=s[a]=new Array(d),u,m=0;m<d;++m)(u=l[m]||c[m])&&(f[m]=u);for(;a<o;++a)s[a]=t[a];return new Wt(s,this._parents,this._name,this._id)}function kw(e){return(e+"").trim().split(/^|\s+/).every(function(t){var n=t.indexOf(".");return n>=0&&(t=t.slice(0,n)),!t||t==="start"})}function Sw(e,t,n){var o,r,i=kw(t)?Ua:Lt;return function(){var s=i(this,e),a=s.on;a!==o&&(r=(o=a).copy()).on(t,n),s.on=r}}function Nw(e,t){var n=this._id;return arguments.length<2?xt(this.node(),n).on.on(e):this.each(Sw(n,e,t))}function _w(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function Ew(){return this.on("end.remove",_w(this._id))}function Cw(e){var t=this._name,n=this._id;typeof e!="function"&&(e=Mi(e));for(var o=this._groups,r=o.length,i=new Array(r),s=0;s<r;++s)for(var a=o[s],l=a.length,c=i[s]=new Array(l),d,f,u=0;u<l;++u)(d=a[u])&&(f=e.call(d,d.__data__,u,a))&&("__data__"in d&&(f.__data__=d.__data__),c[u]=f,Ui(c[u],t,n,u,c,xt(d,n)));return new Wt(i,this._parents,t,n)}function Mw(e){var t=this._name,n=this._id;typeof e!="function"&&(e=ya(e));for(var o=this._groups,r=o.length,i=[],s=[],a=0;a<r;++a)for(var l=o[a],c=l.length,d,f=0;f<c;++f)if(d=l[f]){for(var u=e.call(d,d.__data__,f,l),m,y=xt(d,n),g=0,b=u.length;g<b;++g)(m=u[g])&&Ui(m,t,n,g,u,y);i.push(u),s.push(d)}return new Wt(i,s,t,n)}var Aw=En.prototype.constructor;function Iw(){return new Aw(this._groups,this._parents)}function Tw(e,t){var n,o,r;return function(){var i=_n(this,e),s=(this.style.removeProperty(e),_n(this,e));return i===s?null:i===n&&s===o?r:r=t(n=i,o=s)}}function $u(e){return function(){this.style.removeProperty(e)}}function Dw(e,t,n){var o,r=n+"",i;return function(){var s=_n(this,e);return s===r?null:s===o?i:i=t(o=s,n)}}function Ow(e,t,n){var o,r,i;return function(){var s=_n(this,e),a=n(this),l=a+"";return a==null&&(l=a=(this.style.removeProperty(e),_n(this,e))),s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a))}}function Pw(e,t){var n,o,r,i="style."+t,s="end."+i,a;return function(){var l=Lt(this,e),c=l.on,d=l.value[i]==null?a||(a=$u(t)):void 0;(c!==n||r!==d)&&(o=(n=c).copy()).on(s,r=d),l.on=o}}function $w(e,t,n){var o=(e+="")=="transform"?xu:Pu;return t==null?this.styleTween(e,Tw(e,o)).on("end.style."+e,$u(e)):typeof t=="function"?this.styleTween(e,Ow(e,o,Xa(this,"style."+e,t))).each(Pw(this._id,e)):this.styleTween(e,Dw(e,o,t),n).on("end.style."+e,null)}function Lw(e,t,n){return function(o){this.style.setProperty(e,t.call(this,o),n)}}function Rw(e,t,n){var o,r;function i(){var s=t.apply(this,arguments);return s!==r&&(o=(r=s)&&Lw(e,s,n)),o}return i._value=t,i}function Hw(e,t,n){var o="style."+(e+="");if(arguments.length<2)return(o=this.tween(o))&&o._value;if(t==null)return this.tween(o,null);if(typeof t!="function")throw new Error;return this.tween(o,Rw(e,t,n??""))}function zw(e){return function(){this.textContent=e}}function Bw(e){return function(){var t=e(this);this.textContent=t??""}}function Vw(e){return this.tween("text",typeof e=="function"?Bw(Xa(this,"text",e)):zw(e==null?"":e+""))}function Kw(e){return function(t){this.textContent=e.call(this,t)}}function Fw(e){var t,n;function o(){var r=e.apply(this,arguments);return r!==n&&(t=(n=r)&&Kw(r)),t}return o._value=e,o}function qw(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;return this.tween(t,Fw(e))}function Yw(){for(var e=this._name,t=this._id,n=Lu(),o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,l,c=0;c<a;++c)if(l=s[c]){var d=xt(l,t);Ui(l,e,n,c,s,{time:d.time+d.delay+d.duration,delay:0,duration:d.duration,ease:d.ease})}return new Wt(o,this._parents,e,n)}function Ww(){var e,t,n=this,o=n._id,r=n.size();return new Promise(function(i,s){var a={value:s},l={value:function(){--r===0&&i()}};n.each(function(){var c=Lt(this,o),d=c.on;d!==e&&(t=(e=d).copy(),t._.cancel.push(a),t._.interrupt.push(a),t._.end.push(l)),c.on=t}),r===0&&i()})}var jw=0;function Wt(e,t,n,o){this._groups=e,this._parents=t,this._name=n,this._id=o}function Uw(e){return En().transition(e)}function Lu(){return++jw}var Yt=En.prototype;Wt.prototype=Uw.prototype={constructor:Wt,select:Cw,selectAll:Mw,selectChild:Yt.selectChild,selectChildren:Yt.selectChildren,filter:vw,merge:xw,selection:Iw,transition:Yw,call:Yt.call,nodes:Yt.nodes,node:Yt.node,size:Yt.size,empty:Yt.empty,each:Yt.each,on:Nw,attr:rw,attrTween:cw,style:$w,styleTween:Hw,text:Vw,textTween:qw,remove:Ew,tween:Zg,delay:fw,duration:mw,ease:ww,easeVarying:bw,end:Ww,[Symbol.iterator]:Yt[Symbol.iterator]};var Xw={time:null,delay:0,duration:250,ease:Iu};function Gw(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw new Error(`transition ${t} not found`);return n}function Zw(e){var t,n;e instanceof Wt?(t=e._id,e=e._name):(t=Lu(),(n=Xw).time=qi(),e=e==null?null:e+"");for(var o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,l,c=0;c<a;++c)(l=s[c])&&Ui(l,e,t,c,s,n||Gw(l,t));return new Wt(o,this._parents,e,t)}En.prototype.interrupt=Ug;En.prototype.transition=Zw;var Xi=e=>()=>e;function Qw(e,{sourceEvent:t,target:n,transform:o,dispatch:r}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},transform:{value:o,enumerable:!0,configurable:!0},_:{value:r}})}function jt(e,t,n){this.k=e,this.x=t,this.y=n}jt.prototype={constructor:jt,scale:function(e){return e===1?this:new jt(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new jt(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var hr=new jt(1,0,0);Za.prototype=jt.prototype;function Za(e){for(;!e.__zoom;)if(!(e=e.parentNode))return hr;return e.__zoom}function Ga(e){e.stopImmediatePropagation()}function pr(e){e.preventDefault(),e.stopImmediatePropagation()}function Jw(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function ey(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function Ru(){return this.__zoom||hr}function ty(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function ny(){return navigator.maxTouchPoints||"ontouchstart"in this}function oy(e,t,n){var o=e.invertX(t[0][0])-n[0][0],r=e.invertX(t[1][0])-n[1][0],i=e.invertY(t[0][1])-n[0][1],s=e.invertY(t[1][1])-n[1][1];return e.translate(r>o?(o+r)/2:Math.min(0,o)||Math.max(0,r),s>i?(i+s)/2:Math.min(0,i)||Math.max(0,s))}function Qa(){var e=Jw,t=ey,n=oy,o=ty,r=ny,i=[0,1/0],s=[[-1/0,-1/0],[1/0,1/0]],a=250,l=so,c=Nn("start","zoom","end"),d,f,u,m=500,y=150,g=0,b=10;function v(k){k.property("__zoom",Ru).on("wheel.zoom",E,{passive:!1}).on("mousedown.zoom",T).on("dblclick.zoom",Y).filter(r).on("touchstart.zoom",z).on("touchmove.zoom",V).on("touchend.zoom touchcancel.zoom",K).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}v.transform=function(k,I,M,D){var L=k.selection?k.selection():k;L.property("__zoom",Ru),k!==L?_(k,I,M,D):L.interrupt().each(function(){N(this,arguments).event(D).start().zoom(null,typeof I=="function"?I.apply(this,arguments):I).end()})},v.scaleBy=function(k,I,M,D){v.scaleTo(k,function(){var L=this.__zoom.k,P=typeof I=="function"?I.apply(this,arguments):I;return L*P},M,D)},v.scaleTo=function(k,I,M,D){v.transform(k,function(){var L=t.apply(this,arguments),P=this.__zoom,F=M==null?x(L):typeof M=="function"?M.apply(this,arguments):M,q=P.invert(F),j=typeof I=="function"?I.apply(this,arguments):I;return n(w(S(P,j),F,q),L,s)},M,D)},v.translateBy=function(k,I,M,D){v.transform(k,function(){return n(this.__zoom.translate(typeof I=="function"?I.apply(this,arguments):I,typeof M=="function"?M.apply(this,arguments):M),t.apply(this,arguments),s)},null,D)},v.translateTo=function(k,I,M,D,L){v.transform(k,function(){var P=t.apply(this,arguments),F=this.__zoom,q=D==null?x(P):typeof D=="function"?D.apply(this,arguments):D;return n(hr.translate(q[0],q[1]).scale(F.k).translate(typeof I=="function"?-I.apply(this,arguments):-I,typeof M=="function"?-M.apply(this,arguments):-M),P,s)},D,L)};function S(k,I){return I=Math.max(i[0],Math.min(i[1],I)),I===k.k?k:new jt(I,k.x,k.y)}function w(k,I,M){var D=I[0]-M[0]*k.k,L=I[1]-M[1]*k.k;return D===k.x&&L===k.y?k:new jt(k.k,D,L)}function x(k){return[(+k[0][0]+ +k[1][0])/2,(+k[0][1]+ +k[1][1])/2]}function _(k,I,M,D){k.on("start.zoom",function(){N(this,arguments).event(D).start()}).on("interrupt.zoom end.zoom",function(){N(this,arguments).event(D).end()}).tween("zoom",function(){var L=this,P=arguments,F=N(L,P).event(D),q=t.apply(L,P),j=M==null?x(q):typeof M=="function"?M.apply(L,P):M,te=Math.max(q[1][0]-q[0][0],q[1][1]-q[0][1]),G=L.__zoom,re=typeof I=="function"?I.apply(L,P):I,ae=l(G.invert(j).concat(te/G.k),re.invert(j).concat(te/re.k));return function(oe){if(oe===1)oe=re;else{var B=ae(oe),Z=te/B[2];oe=new jt(Z,j[0]-B[0]*Z,j[1]-B[1]*Z)}F.zoom(null,oe)}})}function N(k,I,M){return!M&&k.__zooming||new A(k,I)}function A(k,I){this.that=k,this.args=I,this.active=0,this.sourceEvent=null,this.extent=t.apply(k,I),this.taps=0}A.prototype={event:function(k){return k&&(this.sourceEvent=k),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(k,I){return this.mouse&&k!=="mouse"&&(this.mouse[1]=I.invert(this.mouse[0])),this.touch0&&k!=="touch"&&(this.touch0[1]=I.invert(this.touch0[0])),this.touch1&&k!=="touch"&&(this.touch1[1]=I.invert(this.touch1[0])),this.that.__zoom=I,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(k){var I=Ve(this.that).datum();c.call(k,this.that,new Qw(k,{sourceEvent:this.sourceEvent,target:v,transform:this.that.__zoom,dispatch:c}),I)}};function E(k,...I){if(!e.apply(this,arguments))return;var M=N(this,I).event(k),D=this.__zoom,L=Math.max(i[0],Math.min(i[1],D.k*Math.pow(2,o.apply(this,arguments)))),P=je(k);if(M.wheel)(M.mouse[0][0]!==P[0]||M.mouse[0][1]!==P[1])&&(M.mouse[1]=D.invert(M.mouse[0]=P)),clearTimeout(M.wheel);else{if(D.k===L)return;M.mouse=[P,D.invert(P)],fr(this),M.start()}pr(k),M.wheel=setTimeout(F,y),M.zoom("mouse",n(w(S(D,L),M.mouse[0],M.mouse[1]),M.extent,s));function F(){M.wheel=null,M.end()}}function T(k,...I){if(u||!e.apply(this,arguments))return;var M=k.currentTarget,D=N(this,I,!0).event(k),L=Ve(k.view).on("mousemove.zoom",j,!0).on("mouseup.zoom",te,!0),P=je(k,M),F=k.clientX,q=k.clientY;Sa(k.view),Ga(k),D.mouse=[P,this.__zoom.invert(P)],fr(this),D.start();function j(G){if(pr(G),!D.moved){var re=G.clientX-F,ae=G.clientY-q;D.moved=re*re+ae*ae>g}D.event(G).zoom("mouse",n(w(D.that.__zoom,D.mouse[0]=je(G,M),D.mouse[1]),D.extent,s))}function te(G){L.on("mousemove.zoom mouseup.zoom",null),Na(G.view,D.moved),pr(G),D.event(G).end()}}function Y(k,...I){if(e.apply(this,arguments)){var M=this.__zoom,D=je(k.changedTouches?k.changedTouches[0]:k,this),L=M.invert(D),P=M.k*(k.shiftKey?.5:2),F=n(w(S(M,P),D,L),t.apply(this,I),s);pr(k),a>0?Ve(this).transition().duration(a).call(_,F,D,k):Ve(this).call(v.transform,F,D,k)}}function z(k,...I){if(e.apply(this,arguments)){var M=k.touches,D=M.length,L=N(this,I,k.changedTouches.length===D).event(k),P,F,q,j;for(Ga(k),F=0;F<D;++F)q=M[F],j=je(q,this),j=[j,this.__zoom.invert(j),q.identifier],L.touch0?!L.touch1&&L.touch0[2]!==j[2]&&(L.touch1=j,L.taps=0):(L.touch0=j,P=!0,L.taps=1+!!d);d&&(d=clearTimeout(d)),P&&(L.taps<2&&(f=j[0],d=setTimeout(function(){d=null},m)),fr(this),L.start())}}function V(k,...I){if(this.__zooming){var M=N(this,I).event(k),D=k.changedTouches,L=D.length,P,F,q,j;for(pr(k),P=0;P<L;++P)F=D[P],q=je(F,this),M.touch0&&M.touch0[2]===F.identifier?M.touch0[0]=q:M.touch1&&M.touch1[2]===F.identifier&&(M.touch1[0]=q);if(F=M.that.__zoom,M.touch1){var te=M.touch0[0],G=M.touch0[1],re=M.touch1[0],ae=M.touch1[1],oe=(oe=re[0]-te[0])*oe+(oe=re[1]-te[1])*oe,B=(B=ae[0]-G[0])*B+(B=ae[1]-G[1])*B;F=S(F,Math.sqrt(oe/B)),q=[(te[0]+re[0])/2,(te[1]+re[1])/2],j=[(G[0]+ae[0])/2,(G[1]+ae[1])/2]}else if(M.touch0)q=M.touch0[0],j=M.touch0[1];else return;M.zoom("touch",n(w(F,q,j),M.extent,s))}}function K(k,...I){if(this.__zooming){var M=N(this,I).event(k),D=k.changedTouches,L=D.length,P,F;for(Ga(k),u&&clearTimeout(u),u=setTimeout(function(){u=null},m),P=0;P<L;++P)F=D[P],M.touch0&&M.touch0[2]===F.identifier?delete M.touch0:M.touch1&&M.touch1[2]===F.identifier&&delete M.touch1;if(M.touch1&&!M.touch0&&(M.touch0=M.touch1,delete M.touch1),M.touch0)M.touch0[1]=this.__zoom.invert(M.touch0[0]);else if(M.end(),M.taps===2&&(F=je(F,this),Math.hypot(f[0]-F[0],f[1]-F[1])<b)){var q=Ve(this).on("dblclick.zoom");q&&q.apply(this,arguments)}}}return v.wheelDelta=function(k){return arguments.length?(o=typeof k=="function"?k:Xi(+k),v):o},v.filter=function(k){return arguments.length?(e=typeof k=="function"?k:Xi(!!k),v):e},v.touchable=function(k){return arguments.length?(r=typeof k=="function"?k:Xi(!!k),v):r},v.extent=function(k){return arguments.length?(t=typeof k=="function"?k:Xi([[+k[0][0],+k[0][1]],[+k[1][0],+k[1][1]]]),v):t},v.scaleExtent=function(k){return arguments.length?(i[0]=+k[0],i[1]=+k[1],v):[i[0],i[1]]},v.translateExtent=function(k){return arguments.length?(s[0][0]=+k[0][0],s[1][0]=+k[1][0],s[0][1]=+k[0][1],s[1][1]=+k[1][1],v):[[s[0][0],s[0][1]],[s[1][0],s[1][1]]]},v.constrain=function(k){return arguments.length?(n=k,v):n},v.duration=function(k){return arguments.length?(a=+k,v):a},v.interpolate=function(k){return arguments.length?(l=k,v):l},v.on=function(){var k=c.on.apply(c,arguments);return k===c?v:k},v.clickDistance=function(k){return arguments.length?(g=(k=+k)*k,v):Math.sqrt(g)},v.tapDistance=function(k){return arguments.length?(b=+k,v):b},v}var et={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:t,sourceHandle:n,targetHandle:o})=>`Couldn't create edge for ${e} handle id: "${e==="source"?n:o}", edge id: ${t}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},po=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],ol=["Enter"," ","Escape"],rl={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:t,y:n})=>`Moved selected node ${e}. New position, x: ${t}, y: ${n}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},fn;(function(e){e.Strict="strict",e.Loose="loose"})(fn||(fn={}));var Ut;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(Ut||(Ut={}));var Dn;(function(e){e.Partial="partial",e.Full="full"})(Dn||(Dn={}));var il={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},Rt;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(Rt||(Rt={}));var uo;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(uo||(uo={}));var ee;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(ee||(ee={}));var Hu={[ee.Left]:ee.Right,[ee.Right]:ee.Left,[ee.Top]:ee.Bottom,[ee.Bottom]:ee.Top},sl=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,Zu=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),al=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var gr=(e,t=[0,0])=>{let{width:n,height:o}=at(e),r=e.origin??t,i=n*r[0],s=o*r[1];return{x:e.position.x-i,y:e.position.y-s}},ll=(e,t={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let n=!1,o=e.reduce((r,i)=>{let s=typeof i=="string",a=!t.nodeLookup&&!s?i:void 0;return t.nodeLookup&&(a=s?t.nodeLookup.get(i):al(i)?i:t.nodeLookup.get(i.id)),a?(n=!0,ts(r,Qi(a,t.nodeOrigin))):r},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return n?ns(o):{x:0,y:0,width:0,height:0}},ho=(e,t={})=>{let n={x:1/0,y:1/0,x2:-1/0,y2:-1/0},o=!1;return e.forEach(r=>{(t.filter===void 0||t.filter(r))&&(n=ts(n,Qi(r)),o=!0)}),o?ns(n):{x:0,y:0,width:0,height:0}},Ji=(e,t,[n,o,r]=[0,0,1],i=!1,s=!1)=>{let a=(t.x-n)/r,l=(t.y-o)/r,c=t.width/r,d=t.height/r,f=[];for(let u of e.values()){let{measured:m,selectable:y=!0,hidden:g=!1}=u;if(s&&!y||g)continue;let b=m.width??u.width??u.initialWidth??0,v=m.height??u.height??u.initialHeight??0,{x:S,y:w}=u.internals.positionAbsolute,x=nd(a,l,c,d,S,w,b,v),_=b*v,N=i&&x>0;(!u.internals.handleBounds||N||x>=_||u.dragging)&&f.push(u)}return f},Qu=(e,t)=>{let n=new Set;return e.forEach(o=>{n.add(o.id)}),t.filter(o=>n.has(o.source)||n.has(o.target))};function ry(e,t){let n=new Map,o=t?.nodes?new Set(t.nodes.map(r=>r.id)):null;return e.forEach(r=>{let i;if(t?.includeHiddenNodes){let{width:s,height:a}=at(r);i=s>0&&a>0}else i=!!(r.measured.width&&r.measured.height&&!r.hidden);i&&(!o||o.has(r.id))&&n.set(r.id,r)}),n}async function Ju({nodes:e,width:t,height:n,panZoom:o,minZoom:r,maxZoom:i},s){if(e.size===0)return!0;let a=ry(e,s),l=ho(a),c=yr(l,t,n,s?.minZoom??r,s?.maxZoom??i,s?.padding??.1);return await o.setViewport(c,{duration:s?.duration,ease:s?.ease,interpolate:s?.interpolate}),!0}function cl({nodeId:e,nextPosition:t,nodeLookup:n,nodeOrigin:o=[0,0],nodeExtent:r,onError:i}){let s=n.get(e),a=s.parentId?n.get(s.parentId):void 0,{x:l,y:c}=a?a.internals.positionAbsolute:{x:0,y:0},d=s.origin??o,f=s.extent||r;if(s.extent==="parent"&&!s.expandParent)if(!a)i?.("005",et.error005());else{let{width:m,height:y}=at(a);m&&y&&(f=[[l,c],[l+m,c+y]])}else a&&$n(s.extent)&&(f=[[s.extent[0][0]+l,s.extent[0][1]+c],[s.extent[1][0]+l,s.extent[1][1]+c]]);let u=$n(f)?On(t,f,s.measured):t;return(s.measured.width===void 0||s.measured.height===void 0)&&i?.("015",et.error015()),{position:{x:u.x-l+(s.measured.width??0)*d[0],y:u.y-c+(s.measured.height??0)*d[1]},positionAbsolute:u}}async function ed({nodesToRemove:e=[],edgesToRemove:t=[],nodes:n,edges:o,onBeforeDelete:r}){let i=new Set(e.map(u=>u.id)),s=[];for(let u of n){if(u.deletable===!1)continue;let m=i.has(u.id),y=!m&&u.parentId&&s.find(g=>g.id===u.parentId);(m||y)&&s.push(u)}let a=new Set(t.map(u=>u.id)),l=o.filter(u=>u.deletable!==!1),d=Qu(s,l);for(let u of l)a.has(u.id)&&!d.find(y=>y.id===u.id)&&d.push(u);if(!r)return{edges:d,nodes:s};let f=await r({nodes:s,edges:d});return typeof f=="boolean"?f?{edges:d,nodes:s}:{edges:[],nodes:[]}:f}var fo=(e,t=0,n=1)=>Math.min(Math.max(e,t),n),On=(e={x:0,y:0},t,n)=>({x:fo(e.x,t[0][0],t[1][0]-(n?.width??0)),y:fo(e.y,t[0][1],t[1][1]-(n?.height??0))});function td(e,t,n){let{width:o,height:r}=at(n),{x:i,y:s}=n.internals.positionAbsolute;return On(e,[[i,s],[i+o,s+r]],t)}var zu=(e,t,n)=>e<t?fo(Math.abs(e-t),1,t)/t:e>n?-fo(Math.abs(e-n),1,t)/t:0,es=(e,t,n=15,o=40)=>{let r=zu(e.x,o,t.width-o)*n,i=zu(e.y,o,t.height-o)*n;return[r,i]},ts=(e,t)=>({x:Math.min(e.x,t.x),y:Math.min(e.y,t.y),x2:Math.max(e.x2,t.x2),y2:Math.max(e.y2,t.y2)}),nl=({x:e,y:t,width:n,height:o})=>({x:e,y:t,x2:e+n,y2:t+o}),ns=({x:e,y:t,x2:n,y2:o})=>({x:e,y:t,width:n-e,height:o-t}),mo=(e,t=[0,0])=>{let{x:n,y:o}=al(e)?e.internals.positionAbsolute:gr(e,t);return{x:n,y:o,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},Qi=(e,t=[0,0])=>{let{x:n,y:o}=al(e)?e.internals.positionAbsolute:gr(e,t);return{x:n,y:o,x2:n+(e.measured?.width??e.width??e.initialWidth??0),y2:o+(e.measured?.height??e.height??e.initialHeight??0)}},ul=(e,t)=>ns(ts(nl(e),nl(t))),nd=(e,t,n,o,r,i,s,a)=>{let l=Math.max(0,Math.min(e+n,r+s)-Math.max(e,r)),c=Math.max(0,Math.min(t+o,i+a)-Math.max(t,i));return Math.ceil(l*c)},wr=(e,t)=>nd(e.x,e.y,e.width,e.height,t.x,t.y,t.width,t.height),dl=e=>it(e.width)&&it(e.height)&&it(e.x)&&it(e.y),it=e=>!isNaN(e)&&isFinite(e),fl=(e,t)=>(n,o)=>{},go=(e,t=[1,1])=>({x:t[0]*Math.round(e.x/t[0]),y:t[1]*Math.round(e.y/t[1])}),wo=({x:e,y:t},[n,o,r],i=!1,s=[1,1])=>{let a={x:(e-n)/r,y:(t-o)/r};return i?go(a,s):a},Pn=({x:e,y:t},[n,o,r])=>({x:e*r+n,y:t*r+o});function co(e,t){if(typeof e=="number")return Math.floor((t-t/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(n)}if(typeof e=="string"&&e.endsWith("%")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(t*n*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function iy(e,t,n){if(typeof e=="string"||typeof e=="number"){let o=co(e,n),r=co(e,t);return{top:o,right:r,bottom:o,left:r,x:r*2,y:o*2}}if(typeof e=="object"){let o=co(e.top??e.y??0,n),r=co(e.bottom??e.y??0,n),i=co(e.left??e.x??0,t),s=co(e.right??e.x??0,t);return{top:o,right:s,bottom:r,left:i,x:i+s,y:o+r}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function sy(e,t,n,o,r,i){let{x:s,y:a}=Pn(e,[t,n,o]),{x:l,y:c}=Pn({x:e.x+e.width,y:e.y+e.height},[t,n,o]),d=r-l,f=i-c;return{left:Math.floor(s),top:Math.floor(a),right:Math.floor(d),bottom:Math.floor(f)}}var yr=(e,t,n,o,r,i)=>{let s=iy(i,t,n),a=(t-s.x)/e.width,l=(n-s.y)/e.height,c=Math.min(a,l),d=fo(c,o,r),f=e.x+e.width/2,u=e.y+e.height/2,m=t/2-f*d,y=n/2-u*d,g=sy(e,m,y,d,t,n),b={left:Math.min(g.left-s.left,0),top:Math.min(g.top-s.top,0),right:Math.min(g.right-s.right,0),bottom:Math.min(g.bottom-s.bottom,0)};return{x:m-b.left+b.right,y:y-b.top+b.bottom,zoom:d}},yo=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function $n(e){return e!=null&&e!=="parent"}function at(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function pl(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function hl(e,t={width:0,height:0},n,o,r){let i={...e},s=o.get(n);if(s){let a=s.origin||r;i.x+=s.internals.positionAbsolute.x-(t.width??0)*a[0],i.y+=s.internals.positionAbsolute.y-(t.height??0)*a[1]}return i}function ml(e,t){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}function od(){let e,t;return{promise:new Promise((o,r)=>{e=o,t=r}),resolve:e,reject:t}}function rd(e){return{...rl,...e||{}}}function gl(e){return e===null?null:e?"valid":"invalid"}function mr(e,{snapGrid:t=[0,0],snapToGrid:n=!1,transform:o,containerBounds:r}){let{x:i,y:s}=st(e),a=wo({x:i-(r?.left??0),y:s-(r?.top??0)},o),{x:l,y:c}=n?go(a,t):a;return{xSnapped:l,ySnapped:c,...a}}var os=e=>({width:e.offsetWidth,height:e.offsetHeight}),wl=e=>e?.getRootNode?.()||window?.document,ay=["INPUT","SELECT","TEXTAREA"];function yl(e){let t=e.composedPath?.()?.[0]||e.target;return t?.nodeType!==1?!1:ay.includes(t.nodeName)||t.hasAttribute("contenteditable")||!!t.closest(".nokey")}var bl=e=>"clientX"in e,st=(e,t)=>{let n=bl(e),o=n?e.clientX:e.touches?.[0].clientX,r=n?e.clientY:e.touches?.[0].clientY;return{x:o-(t?.left??0),y:r-(t?.top??0)}},Bu=(e,t,n,o,r)=>{let i=t.querySelectorAll(`.${e}`);return!i||!i.length?null:Array.from(i).map(s=>{let a=s.getBoundingClientRect();return{id:s.getAttribute("data-handleid"),type:e,nodeId:r,position:s.getAttribute("data-handlepos"),x:(a.left-n.left)/o,y:(a.top-n.top)/o,...os(s)}})};function rs({sourceX:e,sourceY:t,targetX:n,targetY:o,sourceControlX:r,sourceControlY:i,targetControlX:s,targetControlY:a}){let l=e*.125+r*.375+s*.375+n*.125,c=t*.125+i*.375+a*.375+o*.125,d=Math.abs(l-e),f=Math.abs(c-t);return[l,c,d,f]}function Gi(e,t){return e>=0?.5*e:t*25*Math.sqrt(-e)}function Vu({pos:e,x1:t,y1:n,x2:o,y2:r,c:i}){switch(e){case ee.Left:return[t-Gi(t-o,i),n];case ee.Right:return[t+Gi(o-t,i),n];case ee.Top:return[t,n-Gi(n-r,i)];case ee.Bottom:return[t,n+Gi(r-n,i)]}}function is({sourceX:e,sourceY:t,sourcePosition:n=ee.Bottom,targetX:o,targetY:r,targetPosition:i=ee.Top,curvature:s=.25}){let[a,l]=Vu({pos:n,x1:e,y1:t,x2:o,y2:r,c:s}),[c,d]=Vu({pos:i,x1:o,y1:r,x2:e,y2:t,c:s}),[f,u,m,y]=rs({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:a,sourceControlY:l,targetControlX:c,targetControlY:d});return[`M${e},${t} C${a},${l} ${c},${d} ${o},${r}`,f,u,m,y]}function vl({sourceX:e,sourceY:t,targetX:n,targetY:o}){let r=Math.abs(n-e)/2,i=n<e?n+r:n-r,s=Math.abs(o-t)/2,a=o<t?o+s:o-s;return[i,a,r,s]}function id({sourceNode:e,targetNode:t,selected:n=!1,zIndex:o=0,elevateOnSelect:r=!1,zIndexMode:i="basic"}){if(i==="manual")return o;let s=r&&n?o+1e3:o,a=Math.max(e.parentId||r&&e.selected?e.internals.z:0,t.parentId||r&&t.selected?t.internals.z:0);return s+a}function sd({sourceNode:e,targetNode:t,width:n,height:o,transform:r}){let i=ts(Qi(e),Qi(t));i.x===i.x2&&(i.x2+=1),i.y===i.y2&&(i.y2+=1);let s={x:-r[0]/r[2],y:-r[1]/r[2],width:n/r[2],height:o/r[2]};return wr(s,ns(i))>0}var ly=({source:e,sourceHandle:t,target:n,targetHandle:o})=>`xy-edge__${e}${t||""}-${n}${o||""}`,cy=(e,t)=>t.some(n=>n.source===e.source&&n.target===e.target&&(n.sourceHandle===e.sourceHandle||!n.sourceHandle&&!e.sourceHandle)&&(n.targetHandle===e.targetHandle||!n.targetHandle&&!e.targetHandle)),ad=(e,t,n={})=>{if(!e.source||!e.target)return n.onError?.("006",et.error006()),t;let o=n.getEdgeId||ly,r;return sl(e)?r={...e}:r={...e,id:o(e)},cy(r,t)?t:(r.sourceHandle===null&&delete r.sourceHandle,r.targetHandle===null&&delete r.targetHandle,t.concat(r))};function ss({sourceX:e,sourceY:t,targetX:n,targetY:o}){let[r,i,s,a]=vl({sourceX:e,sourceY:t,targetX:n,targetY:o});return[`M ${e},${t}L ${n},${o}`,r,i,s,a]}var Ku={[ee.Left]:{x:-1,y:0},[ee.Right]:{x:1,y:0},[ee.Top]:{x:0,y:-1},[ee.Bottom]:{x:0,y:1}},uy=({source:e,sourcePosition:t=ee.Bottom,target:n})=>t===ee.Left||t===ee.Right?e.x<n.x?{x:1,y:0}:{x:-1,y:0}:e.y<n.y?{x:0,y:1}:{x:0,y:-1},Fu=(e,t)=>Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2)),dy=(e,t,n)=>e.x===t.x&&t.x===n.x&&(t.y-e.y)*(n.y-t.y)>=0||e.y===t.y&&t.y===n.y&&(t.x-e.x)*(n.x-t.x)>=0;function fy({source:e,sourcePosition:t=ee.Bottom,target:n,targetPosition:o=ee.Top,center:r,offset:i,stepPosition:s}){let a=Ku[t],l=Ku[o],c={x:e.x+a.x*i,y:e.y+a.y*i},d={x:n.x+l.x*i,y:n.y+l.y*i},f=uy({source:c,sourcePosition:t,target:d}),u=f.x!==0?"x":"y",m=f[u],y=[],g,b,v={x:0,y:0},S={x:0,y:0},[,,w,x]=vl({sourceX:e.x,sourceY:e.y,targetX:n.x,targetY:n.y});if(a[u]*l[u]===-1){u==="x"?(g=r.x??c.x+(d.x-c.x)*s,b=r.y??(c.y+d.y)/2):(g=r.x??(c.x+d.x)/2,b=r.y??c.y+(d.y-c.y)*s);let E=[{x:g,y:c.y},{x:g,y:d.y}],T=[{x:c.x,y:b},{x:d.x,y:b}];a[u]===m?y=u==="x"?E:T:y=u==="x"?T:E}else{let E=[{x:c.x,y:d.y}],T=[{x:d.x,y:c.y}];if(u==="x"?y=a.x===m?T:E:y=a.y===m?E:T,t===o){let k=Math.abs(e[u]-n[u]);if(k<=i){let I=Math.min(i-1,i-k);a[u]===m?v[u]=(c[u]>e[u]?-1:1)*I:S[u]=(d[u]>n[u]?-1:1)*I}}if(t!==o){let k=u==="x"?"y":"x",I=a[u]===l[k],M=c[k]>d[k],D=c[k]<d[k];(a[u]===1&&(!I&&M||I&&D)||a[u]!==1&&(!I&&D||I&&M))&&(y=u==="x"?E:T)}let Y={x:c.x+v.x,y:c.y+v.y},z={x:d.x+S.x,y:d.y+S.y},V=Math.max(Math.abs(Y.x-y[0].x),Math.abs(z.x-y[0].x)),K=Math.max(Math.abs(Y.y-y[0].y),Math.abs(z.y-y[0].y));V>=K?(g=(Y.x+z.x)/2,b=y[0].y):(g=y[0].x,b=(Y.y+z.y)/2)}let _={x:c.x+v.x,y:c.y+v.y},N={x:d.x+S.x,y:d.y+S.y},A=[];for(let E of[e,_,...y,N,n]){let[T,Y]=A.slice(-2);Y&&dy(T,Y,E)&&A.pop(),A.push(E)}return[A,g,b,w,x]}function py(e,t,n,o){let r=Math.min(Fu(e,t)/2,Fu(t,n)/2,o),{x:i,y:s}=t;if(e.x===i&&i===n.x||e.y===s&&s===n.y)return`L${i} ${s}`;if(e.y===s){let c=e.x<n.x?-1:1,d=e.y<n.y?1:-1;return`L ${i+r*c},${s}Q ${i},${s} ${i},${s+r*d}`}let a=e.x<n.x?1:-1,l=e.y<n.y?-1:1;return`L ${i},${s+r*l}Q ${i},${s} ${i+r*a},${s}`}function br({sourceX:e,sourceY:t,sourcePosition:n=ee.Bottom,targetX:o,targetY:r,targetPosition:i=ee.Top,borderRadius:s=5,centerX:a,centerY:l,offset:c=20,stepPosition:d=.5}){let[f,u,m,y,g]=fy({source:{x:e,y:t},sourcePosition:n,target:{x:o,y:r},targetPosition:i,center:{x:a,y:l},offset:c,stepPosition:d}),b=`M${f[0].x} ${f[0].y}`;for(let v=1;v<f.length-1;v++)b+=py(f[v-1],f[v],f[v+1],s);return b+=`L${f[f.length-1].x} ${f[f.length-1].y}`,[b,u,m,y,g]}function qu(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function ld(e){let{sourceNode:t,targetNode:n}=e;if(!qu(t)||!qu(n))return null;let o=t.internals.handleBounds||Yu(t.handles),r=n.internals.handleBounds||Yu(n.handles),i=Wu(o?.source??[],e.sourceHandle),s=Wu(e.connectionMode===fn.Strict?r?.target??[]:(r?.target??[]).concat(r?.source??[]),e.targetHandle);if(!i||!s)return e.onError?.("008",et.error008(i?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let a=i?.position||ee.Bottom,l=s?.position||ee.Top,c=pn(t,i,a),d=pn(n,s,l);return{sourceX:c.x,sourceY:c.y,targetX:d.x,targetY:d.y,sourcePosition:a,targetPosition:l}}function Yu(e){if(!e)return null;let t=[],n=[];for(let o of e)o.width=o.width??1,o.height=o.height??1,o.type==="source"?t.push(o):o.type==="target"&&n.push(o);return{source:t,target:n}}function pn(e,t,n=ee.Left,o=!1){let r=(t?.x??0)+e.internals.positionAbsolute.x,i=(t?.y??0)+e.internals.positionAbsolute.y,{width:s,height:a}=t??at(e);if(o)return{x:r+s/2,y:i+a/2};switch(t?.position??n){case ee.Top:return{x:r+s/2,y:i};case ee.Right:return{x:r+s,y:i+a/2};case ee.Bottom:return{x:r+s/2,y:i+a};case ee.Left:return{x:r,y:i+a/2}}}function Wu(e,t){return e&&(t?e.find(n=>n.id===t):e[0])||null}function as(e,t){return e?typeof e=="string"?e:`${t?`${t}__`:""}${Object.keys(e).sort().map(o=>`${o}=${e[o]}`).join("&")}`:""}function cd(e,{id:t,defaultColor:n,defaultMarkerStart:o,defaultMarkerEnd:r}){let i=new Set;return e.reduce((s,a)=>([a.markerStart||o,a.markerEnd||r].forEach(l=>{if(l&&typeof l=="object"){let c=as(l,t);i.has(c)||(s.push({id:c,color:l.color||n,...l}),i.add(c))}}),s),[]).sort((s,a)=>s.id.localeCompare(a.id))}var ud=1e3,hy=10,xl={nodeOrigin:[0,0],nodeExtent:po,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},my={...xl,checkEquality:!0};function kl(e,t){let n={...e};for(let o in t)t[o]!==void 0&&(n[o]=t[o]);return n}function dd(e,t,n){let o=kl(xl,n);for(let r of e.values())if(r.parentId)Nl(r,e,t,o);else{let i=gr(r,o.nodeOrigin),s=$n(r.extent)?r.extent:o.nodeExtent,a=On(i,s,at(r));r.internals.positionAbsolute=a}}function gy(e,t){if(!e.handles)return e.measured?t?.internals.handleBounds:void 0;let n=[],o=[];for(let r of e.handles){let i={id:r.id,width:r.width??1,height:r.height??1,nodeId:e.id,x:r.x,y:r.y,position:r.position,type:r.type};r.type==="source"?n.push(i):r.type==="target"&&o.push(i)}return{source:n,target:o}}function Sl(e){return e==="manual"}function ls(e,t,n,o={}){let r=kl(my,o),i={i:0},s=new Map(t),a=r?.elevateNodesOnSelect&&!Sl(r.zIndexMode)?ud:0,l=e.length>0,c=!1;t.clear(),n.clear();for(let d of e){let f=s.get(d.id);if(r.checkEquality&&d===f?.internals.userNode)t.set(d.id,f);else{let u=gr(d,r.nodeOrigin),m=$n(d.extent)?d.extent:r.nodeExtent,y=On(u,m,at(d));f={...r.defaults,...d,measured:{width:d.measured?.width,height:d.measured?.height},internals:{positionAbsolute:y,handleBounds:gy(d,f),z:fd(d,a,r.zIndexMode),userNode:d}},t.set(d.id,f)}(f.measured===void 0||f.measured.width===void 0||f.measured.height===void 0)&&!f.hidden&&(l=!1),d.parentId&&Nl(f,t,n,o,i),c||(c=d.selected??!1)}return{nodesInitialized:l,hasSelectedNodes:c}}function wy(e,t){if(!e.parentId)return;let n=t.get(e.parentId);n?n.set(e.id,e):t.set(e.parentId,new Map([[e.id,e]]))}function Nl(e,t,n,o,r){let{elevateNodesOnSelect:i,nodeOrigin:s,nodeExtent:a,zIndexMode:l}=kl(xl,o),c=e.parentId,d=t.get(c);if(!d){console.warn(`Parent node ${c} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}wy(e,n),r&&!d.parentId&&d.internals.rootParentIndex===void 0&&l==="auto"&&(d.internals.rootParentIndex=++r.i,d.internals.z=d.internals.z+r.i*hy),r&&d.internals.rootParentIndex!==void 0&&(r.i=d.internals.rootParentIndex);let f=i&&!Sl(l)?ud:0,{x:u,y:m,z:y}=yy(e,d,s,a,f,l),{positionAbsolute:g}=e.internals,b=u!==g.x||m!==g.y;(b||y!==e.internals.z)&&t.set(e.id,{...e,internals:{...e.internals,positionAbsolute:b?{x:u,y:m}:g,z:y}})}function fd(e,t,n){let o=it(e.zIndex)?e.zIndex:0;return Sl(n)?o:o+(e.selected?t:0)}function yy(e,t,n,o,r,i){let{x:s,y:a}=t.internals.positionAbsolute,l=at(e),c=gr(e,n),d=$n(e.extent)?On(c,e.extent,l):c,f=On({x:s+d.x,y:a+d.y},o,l);e.extent==="parent"&&(f=td(f,l,t));let u=fd(e,r,i),m=t.internals.z??0;return{x:f.x,y:f.y,z:m>=u?m+1:u}}function cs(e,t,n,o=[0,0]){let r=[],i=new Map;for(let s of e){let a=t.get(s.parentId);if(!a)continue;let l=i.get(s.parentId)?.expandedRect??mo(a),c=ul(l,s.rect);i.set(s.parentId,{expandedRect:c,parent:a})}return i.size>0&&i.forEach(({expandedRect:s,parent:a},l)=>{let c=a.internals.positionAbsolute,d=at(a),f=a.origin??o,u=s.x<c.x?Math.round(Math.abs(c.x-s.x)):0,m=s.y<c.y?Math.round(Math.abs(c.y-s.y)):0,y=Math.max(d.width,Math.round(s.width)),g=Math.max(d.height,Math.round(s.height)),b=(y-d.width)*f[0],v=(g-d.height)*f[1];(u>0||m>0||b||v)&&(r.push({id:l,type:"position",position:{x:a.position.x-u+b,y:a.position.y-m+v}}),n.get(l)?.forEach(S=>{e.some(w=>w.id===S.id)||r.push({id:S.id,type:"position",position:{x:S.position.x+u,y:S.position.y+m}})})),(d.width<s.width||d.height<s.height||u||m)&&r.push({id:l,type:"dimensions",setAttributes:!0,dimensions:{width:y+(u?f[0]*u-b:0),height:g+(m?f[1]*m-v:0)}})}),r}function pd(e,t,n,o,r,i,s){let a=o?.querySelector(".xyflow__viewport"),l=!1;if(!a)return{changes:[],updatedInternals:l};let c=[],d=window.getComputedStyle(a),{m22:f}=new window.DOMMatrixReadOnly(d.transform),u=[];for(let m of e.values()){let y=t.get(m.id);if(!y)continue;if(y.hidden){t.set(y.id,{...y,internals:{...y.internals,handleBounds:void 0}}),l=!0;continue}let g=os(m.nodeElement),b=y.measured.width!==g.width||y.measured.height!==g.height;if(!!(g.width&&g.height&&(b||!y.internals.handleBounds||m.force))){let S=m.nodeElement.getBoundingClientRect(),w=$n(y.extent)?y.extent:i,{positionAbsolute:x}=y.internals;if(y.parentId&&y.extent==="parent"){let N=t.get(y.parentId);N&&(x=td(x,g,N))}else w&&(x=On(x,w,g));let _={...y,measured:g,internals:{...y.internals,positionAbsolute:x,handleBounds:{source:Bu("source",m.nodeElement,S,f,y.id),target:Bu("target",m.nodeElement,S,f,y.id)}}};t.set(y.id,_),y.parentId&&Nl(_,t,n,{nodeOrigin:r,zIndexMode:s}),l=!0,b&&(c.push({id:y.id,type:"dimensions",dimensions:g}),y.expandParent&&y.parentId&&u.push({id:y.id,parentId:y.parentId,rect:mo(_,r)}))}}if(u.length>0){let m=cs(u,t,n,r);c.push(...m)}return{changes:c,updatedInternals:l}}async function hd({delta:e,panZoom:t,transform:n,translateExtent:o,width:r,height:i}){if(!t||!e.x&&!e.y)return!1;let s=await t.setViewportConstrained({x:n[0]+e.x,y:n[1]+e.y,zoom:n[2]},[[0,0],[r,i]],o);return!!s&&(s.x!==n[0]||s.y!==n[1]||s.k!==n[2])}function ju(e,t,n,o,r,i){let s=r,a=o.get(s)||new Map;o.set(s,a.set(n,t)),s=`${r}-${e}`;let l=o.get(s)||new Map;if(o.set(s,l.set(n,t)),i){s=`${r}-${e}-${i}`;let c=o.get(s)||new Map;o.set(s,c.set(n,t))}}function _l(e,t,n){e.clear(),t.clear();for(let o of n){let{source:r,target:i,sourceHandle:s=null,targetHandle:a=null}=o,l={edgeId:o.id,source:r,target:i,sourceHandle:s,targetHandle:a},c=`${r}-${s}--${i}-${a}`,d=`${i}-${a}--${r}-${s}`;ju("source",l,d,e,r,s),ju("target",l,c,e,i,a),t.set(o.id,o)}}function md(e,t){if(!e.parentId)return!1;let n=t.get(e.parentId);return n?n.selected?!0:md(n,t):!1}function Uu(e,t,n){let o=e;do{if(o?.matches?.(t))return!0;if(o===n)return!1;o=o?.parentElement}while(o);return!1}function by(e,t,n,o,r){let i=new Map;for(let[s,a]of e)if((r?a.id===o:a.selected||a.id===o)&&(r||!a.parentId||!md(a,e))&&(a.draggable||t&&typeof a.draggable>"u")){let c=e.get(s);c&&i.set(s,{id:s,position:c.position||{x:0,y:0},distance:{x:n.x-c.internals.positionAbsolute.x,y:n.y-c.internals.positionAbsolute.y},extent:c.extent,parentId:c.parentId,origin:c.origin,expandParent:c.expandParent,internals:{positionAbsolute:c.internals.positionAbsolute||{x:0,y:0}},measured:{width:c.measured.width??0,height:c.measured.height??0}})}return i}function Ja({nodeId:e,dragItems:t,nodeLookup:n,dragging:o=!0}){let r=[];for(let[s,a]of t){let l=n.get(s)?.internals.userNode;l&&r.push({...l,position:a.position,dragging:o})}if(!e)return[r[0],r];let i=n.get(e)?.internals.userNode;return[i?{...i,position:t.get(e)?.position||i.position,dragging:o}:r[0],r]}function vy({dragItems:e,snapGrid:t,x:n,y:o}){let r=e.values().next().value;if(!r)return null;let i={x:n-r.distance.x,y:o-r.distance.y},s=go(i,t);return{x:s.x-i.x,y:s.y-i.y}}function gd({onNodeMouseDown:e,getStoreItems:t,onDragStart:n,onDrag:o,onDragStop:r}){let i={x:null,y:null},s=0,a=new Map,l=!1,c={x:0,y:0},d=null,f=!1,u=null,m=!1,y=!1,g=null;function b({noDragClassName:S,handleSelector:w,domNode:x,isSelectable:_,nodeId:N,nodeClickDistance:A=0}){u=Ve(x);function E({x:V,y:K}){let{nodeLookup:k,nodeExtent:I,snapGrid:M,snapToGrid:D,nodeOrigin:L,onNodeDrag:P,onSelectionDrag:F,onError:q,updateNodePositions:j}=t();i={x:V,y:K};let te=!1,G=a.size>1,re=G&&I?nl(ho(a)):null,ae=G&&D?vy({dragItems:a,snapGrid:M,x:V,y:K}):null;for(let[oe,B]of a){if(!k.has(oe))continue;let Z={x:V-B.distance.x,y:K-B.distance.y};D&&(Z=ae?{x:Math.round(Z.x+ae.x),y:Math.round(Z.y+ae.y)}:go(Z,M));let ie=null;if(G&&I&&!B.extent&&re){let{positionAbsolute:ne}=B.internals,le=ne.x-re.x+I[0][0],ue=ne.x+B.measured.width-re.x2+I[1][0],me=ne.y-re.y+I[0][1],Me=ne.y+B.measured.height-re.y2+I[1][1];ie=[[le,me],[ue,Me]]}let{position:se,positionAbsolute:Q}=cl({nodeId:oe,nextPosition:Z,nodeLookup:k,nodeExtent:ie||I,nodeOrigin:L,onError:q});te=te||B.position.x!==se.x||B.position.y!==se.y,B.position=se,B.internals.positionAbsolute=Q}if(y=y||te,!!te&&(j(a,!0),g&&(o||P||!N&&F))){let[oe,B]=Ja({nodeId:N,dragItems:a,nodeLookup:k});o?.(g,a,oe,B),P?.(g,oe,B),N||F?.(g,B)}}async function T(){if(!d)return;let{transform:V,panBy:K,autoPanSpeed:k,autoPanOnNodeDrag:I}=t();if(!I){l=!1,cancelAnimationFrame(s);return}let[M,D]=es(c,d,k);(M!==0||D!==0)&&(i.x=(i.x??0)-M/V[2],i.y=(i.y??0)-D/V[2],await K({x:M,y:D})&&E(i)),s=requestAnimationFrame(T)}function Y(V){let{nodeLookup:K,multiSelectionActive:k,nodesDraggable:I,transform:M,snapGrid:D,snapToGrid:L,selectNodesOnDrag:P,onNodeDragStart:F,onSelectionDragStart:q,unselectNodesAndEdges:j}=t();f=!0;let te=!!N&&!k&&!K.get(N)?.selected;(!P||!_)&&!k&&N&&(K.get(N)?.selected||j()),_&&P&&N&&e?.(N);let G=mr(V.sourceEvent,{transform:M,snapGrid:D,snapToGrid:L,containerBounds:d});if(i=G,a=by(K,I,G,N,te),a.size>0&&(n||F||!N&&q)){let[re,ae]=Ja({nodeId:N,dragItems:a,nodeLookup:K});n?.(V.sourceEvent,a,re,ae),F?.(V.sourceEvent,re,ae),N||q?.(V.sourceEvent,ae)}}let z=_a().clickDistance(A).on("start",V=>{let{domNode:K,nodeDragThreshold:k,transform:I,snapGrid:M,snapToGrid:D}=t();d=K?.getBoundingClientRect()||null,m=!1,y=!1,g=V.sourceEvent,k===0&&Y(V),i=mr(V.sourceEvent,{transform:I,snapGrid:M,snapToGrid:D,containerBounds:d}),c=st(V.sourceEvent,d)}).on("drag",V=>{let{autoPanOnNodeDrag:K,transform:k,snapGrid:I,snapToGrid:M,nodeDragThreshold:D,nodeLookup:L}=t(),P=mr(V.sourceEvent,{transform:k,snapGrid:I,snapToGrid:M,containerBounds:d});if(g=V.sourceEvent,(V.sourceEvent.type==="touchmove"&&V.sourceEvent.touches.length>1||N&&!L.has(N))&&(m=!0),!m){if(!l&&K&&f&&(l=!0,T()),!f){let F=st(V.sourceEvent,d),q=F.x-c.x,j=F.y-c.y;Math.sqrt(q*q+j*j)>D&&Y(V)}(i.x!==P.xSnapped||i.y!==P.ySnapped)&&a&&f&&(c=st(V.sourceEvent,d),E(P))}}).on("end",V=>{if(!f||m){m&&a.size>0&&t().updateNodePositions(a,!1);return}if(l=!1,f=!1,cancelAnimationFrame(s),a.size>0){let{nodeLookup:K,updateNodePositions:k,onNodeDragStop:I,onSelectionDragStop:M}=t();if(y&&(k(a,!1),y=!1),r||I||!N&&M){let[D,L]=Ja({nodeId:N,dragItems:a,nodeLookup:K,dragging:!1});r?.(V.sourceEvent,a,D,L),I?.(V.sourceEvent,D,L),N||M?.(V.sourceEvent,L)}}}).filter(V=>{let K=V.target;return!V.button&&(!S||!Uu(K,`.${S}`,x))&&(!w||Uu(K,w,x))});u.call(z)}function v(){u?.on(".drag",null)}return{update:b,destroy:v}}function xy(e,t,n){let o=[],r={x:e.x-n,y:e.y-n,width:n*2,height:n*2};for(let i of t.values())wr(r,mo(i))>0&&o.push(i);return o}var ky=250;function Sy(e,t,n,o){let r=[],i=1/0,s=xy(e,n,t+ky);for(let a of s){let l=[...a.internals.handleBounds?.source??[],...a.internals.handleBounds?.target??[]];for(let c of l){if(o.nodeId===c.nodeId&&o.type===c.type&&o.id===c.id)continue;let{x:d,y:f}=pn(a,c,c.position,!0),u=Math.sqrt(Math.pow(d-e.x,2)+Math.pow(f-e.y,2));u>t||(u<i?(r=[{...c,x:d,y:f}],i=u):u===i&&r.push({...c,x:d,y:f}))}}if(!r.length)return null;if(r.length>1){let a=o.type==="source"?"target":"source";return r.find(l=>l.type===a)??r[0]}return r[0]}function wd(e,t,n,o,r,i=!1){let s=o.get(e);if(!s)return null;let a=r==="strict"?s.internals.handleBounds?.[t]:[...s.internals.handleBounds?.source??[],...s.internals.handleBounds?.target??[]],l=(n?a?.find(c=>c.id===n):a?.[0])??null;return l&&i?{...l,...pn(s,l,l.position,!0)}:l}function yd(e,t){return e||(t?.classList.contains("target")?"target":t?.classList.contains("source")?"source":null)}function Ny(e,t){let n=null;return t?n=!0:e&&!t&&(n=!1),n}var bd=()=>!0;function _y(e,{connectionMode:t,connectionRadius:n,handleId:o,nodeId:r,edgeUpdaterType:i,isTarget:s,domNode:a,nodeLookup:l,lib:c,autoPanOnConnect:d,flowId:f,panBy:u,cancelConnection:m,onConnectStart:y,onConnect:g,onConnectEnd:b,isValidConnection:v=bd,onReconnectEnd:S,updateConnection:w,getTransform:x,getFromHandle:_,autoPanSpeed:N,dragThreshold:A=1,handleDomNode:E}){let T=wl(e.target),Y=0,z,{x:V,y:K}=st(e),k=yd(i,E),I=a?.getBoundingClientRect(),M=!1;if(!I||!k)return;let D=wd(r,k,o,l,t);if(!D)return;let L=st(e,I),P=!1,F=null,q=!1,j=null;function te(){if(!d||!I)return;let[se,Q]=es(L,I,N);u({x:se,y:Q}),Y=requestAnimationFrame(te)}let G={...D,nodeId:r,type:k,position:D.position},re=l.get(r),oe={inProgress:!0,isValid:null,from:pn(re,G,ee.Left,!0),fromHandle:G,fromPosition:G.position,fromNode:re,to:L,toHandle:null,toPosition:Hu[G.position],toNode:null,pointer:L};function B(){M=!0,w(oe),y?.(e,{nodeId:r,handleId:o,handleType:k})}A===0&&B();function Z(se){if(!M){let{x:Me,y:Xe}=st(se),we=Me-V,tt=Xe-K;if(!(we*we+tt*tt>A*A))return;B()}if(!_()||!G){ie(se);return}let Q=x();L=st(se,I),z=Sy(wo(L,Q,!1,[1,1]),n,l,G),P||(te(),P=!0);let ne=vd(se,{handle:z,connectionMode:t,fromNodeId:r,fromHandleId:o,fromType:s?"target":"source",isValidConnection:v,doc:T,lib:c,flowId:f,nodeLookup:l});j=ne.handleDomNode,F=ne.connection,q=Ny(!!z,ne.isValid);let le=l.get(r),ue=le?pn(le,G,ee.Left,!0):oe.from,me={...oe,from:ue,isValid:q,to:ne.toHandle&&q?Pn({x:ne.toHandle.x,y:ne.toHandle.y},Q):L,toHandle:ne.toHandle,toPosition:q&&ne.toHandle?ne.toHandle.position:Hu[G.position],toNode:ne.toHandle?l.get(ne.toHandle.nodeId):null,pointer:L};w(me),oe=me}function ie(se){if(!("touches"in se&&se.touches.length>0)){if(M){(z||j)&&F&&q&&g?.(F);let{inProgress:Q,...ne}=oe,le={...ne,toPosition:oe.toHandle?oe.toPosition:null};b?.(se,le),i&&S?.(se,le)}m(),cancelAnimationFrame(Y),P=!1,q=!1,F=null,j=null,T.removeEventListener("mousemove",Z),T.removeEventListener("mouseup",ie),T.removeEventListener("touchmove",Z),T.removeEventListener("touchend",ie)}}T.addEventListener("mousemove",Z),T.addEventListener("mouseup",ie),T.addEventListener("touchmove",Z),T.addEventListener("touchend",ie)}function vd(e,{handle:t,connectionMode:n,fromNodeId:o,fromHandleId:r,fromType:i,doc:s,lib:a,flowId:l,isValidConnection:c=bd,nodeLookup:d}){let f=i==="target",u=t?s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`):null,{x:m,y}=st(e),g=s.elementFromPoint(m,y),b=g?.classList.contains(`${a}-flow__handle`)?g:u,v={handleDomNode:b,isValid:!1,connection:null,toHandle:null};if(b){let S=yd(void 0,b),w=b.getAttribute("data-nodeid"),x=b.getAttribute("data-handleid"),_=b.classList.contains("connectable"),N=b.classList.contains("connectableend");if(!w||!S)return v;let A={source:f?w:o,sourceHandle:f?x:r,target:f?o:w,targetHandle:f?r:x};v.connection=A;let T=_&&N&&(n===fn.Strict?f&&S==="source"||!f&&S==="target":w!==o||x!==r);v.isValid=T&&c(A),v.toHandle=wd(w,S,x,d,n,!0)}return v}var us={onPointerDown:_y,isValid:vd};function xd({domNode:e,panZoom:t,getTransform:n,getViewScale:o}){let r=Ve(e);function i({translateExtent:a,width:l,height:c,zoomStep:d=1,pannable:f=!0,zoomable:u=!0,inversePan:m=!1}){let y=w=>{if(w.sourceEvent.type!=="wheel"||!t)return;let x=n(),_=w.sourceEvent.ctrlKey&&yo()?10:1,N=-w.sourceEvent.deltaY*(w.sourceEvent.deltaMode===1?.05:w.sourceEvent.deltaMode?1:.002)*d,A=x[2]*Math.pow(2,N*_);t.scaleTo(A)},g=[0,0],b=w=>{(w.sourceEvent.type==="mousedown"||w.sourceEvent.type==="touchstart")&&(g=[w.sourceEvent.clientX??w.sourceEvent.touches[0].clientX,w.sourceEvent.clientY??w.sourceEvent.touches[0].clientY])},v=w=>{let x=n();if(w.sourceEvent.type!=="mousemove"&&w.sourceEvent.type!=="touchmove"||!t)return;let _=[w.sourceEvent.clientX??w.sourceEvent.touches[0].clientX,w.sourceEvent.clientY??w.sourceEvent.touches[0].clientY],N=[_[0]-g[0],_[1]-g[1]];g=_;let A=o()*Math.max(x[2],Math.log(x[2]))*(m?-1:1),E={x:x[0]-N[0]*A,y:x[1]-N[1]*A},T=[[0,0],[l,c]];t.setViewportConstrained({x:E.x,y:E.y,zoom:x[2]},T,a)},S=Qa().on("start",b).on("zoom",f?v:null).on("zoom.wheel",u?y:null);r.call(S,{})}function s(){r.on("zoom",null)}return{update:i,destroy:s,pointer:je}}var ds=e=>({x:e.x,y:e.y,zoom:e.k}),el=({x:e,y:t,zoom:n})=>hr.translate(e,t).scale(n),dn=(e,t)=>e.target.closest(`.${t}`),kd=(e,t)=>t===2&&Array.isArray(e)&&e.includes(2),Ey=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,tl=(e,t=0,n=Ey,o=()=>{})=>{let r=typeof t=="number"&&t>0;return r||o(),r?e.transition().duration(t).ease(n).on("end",o):e},Sd=e=>{let t=e.ctrlKey&&yo()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*t};function Cy({zoomPanValues:e,noWheelClassName:t,d3Selection:n,d3Zoom:o,panOnScrollMode:r,panOnScrollSpeed:i,zoomOnPinch:s,onPanZoomStart:a,onPanZoom:l,onPanZoomEnd:c}){return d=>{if(dn(d,t))return d.ctrlKey&&d.preventDefault(),!1;d.preventDefault(),d.stopImmediatePropagation();let f=n.property("__zoom").k||1;if(d.ctrlKey&&s){let b=je(d),v=Sd(d),S=f*Math.pow(2,v);o.scaleTo(n,S,b,d);return}let u=d.deltaMode===1?20:1,m=r===Ut.Vertical?0:d.deltaX*u,y=r===Ut.Horizontal?0:d.deltaY*u;!yo()&&d.shiftKey&&r!==Ut.Vertical&&(m=d.deltaY*u,y=0),o.translateBy(n,-(m/f)*i,-(y/f)*i,{internal:!0});let g=ds(n.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?l?.(d,g):(e.isPanScrolling=!0,a?.(d,g)),e.panScrollTimeout=setTimeout(()=>{c?.(d,g),e.isPanScrolling=!1},150)}}function My({noWheelClassName:e,preventScrolling:t,d3ZoomHandler:n}){return function(o,r){let i=o.type==="wheel",s=!t&&i&&!o.ctrlKey,a=dn(o,e);if(o.ctrlKey&&i&&a&&o.preventDefault(),s||a)return null;o.preventDefault(),n.call(this,o,r)}}function Ay({zoomPanValues:e,onDraggingChange:t,onPanZoomStart:n}){return o=>{if(o.sourceEvent?.internal)return;let r=ds(o.transform);e.mouseButton=o.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=r,o.sourceEvent?.type==="mousedown"&&t(!0),n&&n?.(o.sourceEvent,r)}}function Iy({zoomPanValues:e,panOnDrag:t,onPaneContextMenu:n,onTransformChange:o,onPanZoom:r}){return i=>{e.usedRightMouseButton=!!(n&&kd(t,e.mouseButton??0)),i.sourceEvent?.sync||o([i.transform.x,i.transform.y,i.transform.k]),r&&!i.sourceEvent?.internal&&r?.(i.sourceEvent,ds(i.transform))}}function Ty({zoomPanValues:e,panOnDrag:t,panOnScroll:n,onDraggingChange:o,onPanZoomEnd:r,onPaneContextMenu:i}){return s=>{if(!s.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,i&&kd(t,e.mouseButton??0)&&!e.usedRightMouseButton&&s.sourceEvent&&i(s.sourceEvent),e.usedRightMouseButton=!1,o(!1),r)){let a=ds(s.transform);e.prevViewport=a,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{r?.(s.sourceEvent,a)},n?150:0)}}}function Dy({panActivationKeyPressed:e,zoomActivationKeyPressed:t,zoomOnScroll:n,zoomOnPinch:o,panOnDrag:r,panOnScroll:i,zoomOnDoubleClick:s,userSelectionActive:a,noWheelClassName:l,noPanClassName:c,lib:d,connectionInProgress:f}){return u=>{let m=t||n,y=o&&u.ctrlKey,g=u.type==="wheel";if(u.button===1&&u.type==="mousedown"&&(dn(u,`${d}-flow__node`)||dn(u,`${d}-flow__edge`)||dn(u,`${d}-flow__selection`)||dn(u,`${d}-flow__nodesselection`)))return!0;if(!r&&!m&&!i&&!s&&!o||a||f&&!g||dn(u,l)&&g||dn(u,c)&&(!g||i&&g&&!t)||!o&&u.ctrlKey&&g)return!1;if(!o&&u.type==="touchstart"&&u.touches?.length>1)return u.preventDefault(),!1;if(!m&&!i&&!y&&g||!r&&(u.type==="mousedown"||u.type==="touchstart")||Array.isArray(r)&&!r.includes(u.button)&&u.type==="mousedown")return!1;let b=Array.isArray(r)&&r.includes(u.button)||!u.button||u.button<=1;return(!u.ctrlKey||g||e)&&b}}function Nd({domNode:e,minZoom:t,maxZoom:n,translateExtent:o,viewport:r,onPanZoom:i,onPanZoomStart:s,onPanZoomEnd:a,onDraggingChange:l}){let c={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},d=e.getBoundingClientRect(),f=[[0,0],[d.width,d.height]],u=typeof ResizeObserver<"u"?new ResizeObserver(K=>{let k=K[0];k?.contentRect&&(f=[[0,0],[k.contentRect.width,k.contentRect.height]])}):null;u?.observe(e);let m=Qa().extent(()=>f).scaleExtent([t,n]).translateExtent(o),y=Ve(e).call(m);x({x:r.x,y:r.y,zoom:fo(r.zoom,t,n)},[[0,0],[d.width,d.height]],o);let g=y.on("wheel.zoom"),b=y.on("dblclick.zoom");m.wheelDelta(Sd);async function v(K,k){return y?new Promise(I=>{m?.interpolate(k?.interpolate==="linear"?io:so).transform(tl(y,k?.duration,k?.ease,()=>I(!0)),K)}):!1}function S({noWheelClassName:K,noPanClassName:k,onPaneContextMenu:I,userSelectionActive:M,panOnScroll:D,panOnDrag:L,panOnScrollMode:P,panOnScrollSpeed:F,preventScrolling:q,zoomOnPinch:j,zoomOnScroll:te,zoomOnDoubleClick:G,panActivationKeyPressed:re=!1,zoomActivationKeyPressed:ae,lib:oe,onTransformChange:B,connectionInProgress:Z,paneClickDistance:ie,selectionOnDrag:se}){M&&!c.isZoomingOrPanning&&m.on("zoom",null);let Q=D&&!ae&&!M;m.clickDistance(se?1/0:!it(ie)||ie<0?0:ie);let ne=Q?Cy({zoomPanValues:c,noWheelClassName:K,d3Selection:y,d3Zoom:m,panOnScrollMode:P,panOnScrollSpeed:F,zoomOnPinch:j,onPanZoomStart:s,onPanZoom:i,onPanZoomEnd:a}):My({noWheelClassName:K,preventScrolling:q,d3ZoomHandler:g});y.on("wheel.zoom",ne,{passive:!1});let le=Ay({zoomPanValues:c,onDraggingChange:l,onPanZoomStart:s});m.on("start",le);let ue=Iy({zoomPanValues:c,panOnDrag:L,onPaneContextMenu:!!I,onPanZoom:i,onTransformChange:B});m.on("zoom",ue);let me=Ty({zoomPanValues:c,panOnDrag:L,panOnScroll:D,onPaneContextMenu:I,onPanZoomEnd:a,onDraggingChange:l});m.on("end",me);let Me=Dy({panActivationKeyPressed:re,zoomActivationKeyPressed:ae,panOnDrag:L,zoomOnScroll:te,panOnScroll:D,zoomOnDoubleClick:G,zoomOnPinch:j,userSelectionActive:M,noPanClassName:k,noWheelClassName:K,lib:oe,connectionInProgress:Z});m.filter(Me),G?y.on("dblclick.zoom",b):y.on("dblclick.zoom",null)}function w(){m.on("zoom",null),u?.disconnect()}async function x(K,k,I){let M=el(K),D=m?.constrain()(M,k,I);return D&&await v(D),D}async function _(K,k){let I=el(K);return await v(I,k),I}function N(K){if(y){let k=el(K),I=y.property("__zoom");(I.k!==K.zoom||I.x!==K.x||I.y!==K.y)&&m?.transform(y,k,null,{sync:!0})}}function A(){let K=y?Za(y.node()):{x:0,y:0,k:1};return{x:K.x,y:K.y,zoom:K.k}}async function E(K,k){return y?new Promise(I=>{m?.interpolate(k?.interpolate==="linear"?io:so).scaleTo(tl(y,k?.duration,k?.ease,()=>I(!0)),K)}):!1}async function T(K,k){return y?new Promise(I=>{m?.interpolate(k?.interpolate==="linear"?io:so).scaleBy(tl(y,k?.duration,k?.ease,()=>I(!0)),K)}):!1}function Y(K){m?.scaleExtent(K)}function z(K){m?.translateExtent(K)}function V(K){let k=!it(K)||K<0?0:K;m?.clickDistance(k)}return{update:S,destroy:w,setViewport:_,setViewportConstrained:x,getViewport:A,scaleTo:E,scaleBy:T,setScaleExtent:Y,setTranslateExtent:z,syncViewport:N,setClickDistance:V}}var hn;(function(e){e.Line="line",e.Handle="handle"})(hn||(hn={}));function Oy({width:e,prevWidth:t,height:n,prevHeight:o,affectsX:r,affectsY:i}){let s=e-t,a=n-o,l=[s>0?1:s<0?-1:0,a>0?1:a<0?-1:0];return s&&r&&(l[0]=l[0]*-1),a&&i&&(l[1]=l[1]*-1),l}function Xu(e){let t=e.includes("right")||e.includes("left"),n=e.includes("bottom")||e.includes("top"),o=e.includes("left"),r=e.includes("top");return{isHorizontal:t,isVertical:n,affectsX:o,affectsY:r}}function cn(e,t){return Math.max(0,t-e)}function un(e,t){return Math.max(0,e-t)}function Zi(e,t,n){return Math.max(0,t-e,e-n)}function Gu(e,t){return e?!t:t}function Py(e,t,n,o,r,i,s,a){let{affectsX:l,affectsY:c}=t,{isHorizontal:d,isVertical:f}=t,u=d&&f,{xSnapped:m,ySnapped:y}=n,{minWidth:g,maxWidth:b,minHeight:v,maxHeight:S}=o,{x:w,y:x,width:_,height:N,aspectRatio:A}=e,E=Math.floor(d?m-e.pointerX:0),T=Math.floor(f?y-e.pointerY:0),Y=_+(l?-E:E),z=N+(c?-T:T),V=-i[0]*_,K=-i[1]*N,k=Zi(Y,g,b),I=Zi(z,v,S);if(s){let L=0,P=0;l&&E<0?L=cn(w+E+V,s[0][0]):!l&&E>0&&(L=un(w+Y+V,s[1][0])),c&&T<0?P=cn(x+T+K,s[0][1]):!c&&T>0&&(P=un(x+z+K,s[1][1])),k=Math.max(k,L),I=Math.max(I,P)}if(a){let L=0,P=0;l&&E>0?L=un(w+E,a[0][0]):!l&&E<0&&(L=cn(w+Y,a[1][0])),c&&T>0?P=un(x+T,a[0][1]):!c&&T<0&&(P=cn(x+z,a[1][1])),k=Math.max(k,L),I=Math.max(I,P)}if(r){if(d){let L=Zi(Y/A,v,S)*A;if(k=Math.max(k,L),s){let P=0;!l&&!c||l&&!c&&u?P=un(x+K+Y/A,s[1][1])*A:P=cn(x+K+(l?E:-E)/A,s[0][1])*A,k=Math.max(k,P)}if(a){let P=0;!l&&!c||l&&!c&&u?P=cn(x+Y/A,a[1][1])*A:P=un(x+(l?E:-E)/A,a[0][1])*A,k=Math.max(k,P)}}if(f){let L=Zi(z*A,g,b)/A;if(I=Math.max(I,L),s){let P=0;!l&&!c||c&&!l&&u?P=un(w+z*A+V,s[1][0])/A:P=cn(w+(c?T:-T)*A+V,s[0][0])/A,I=Math.max(I,P)}if(a){let P=0;!l&&!c||c&&!l&&u?P=cn(w+z*A,a[1][0])/A:P=un(w+(c?T:-T)*A,a[0][0])/A,I=Math.max(I,P)}}}T=T+(T<0?I:-I),E=E+(E<0?k:-k),r&&(u?Y>z*A?T=(Gu(l,c)?-E:E)/A:E=(Gu(l,c)?-T:T)*A:d?(T=E/A,c=l):(E=T*A,l=c));let M=l?w+E:w,D=c?x+T:x;return{width:_+(l?-E:E),height:N+(c?-T:T),x:i[0]*E*(l?-1:1)+M,y:i[1]*T*(c?-1:1)+D}}var _d={width:0,height:0,x:0,y:0},$y={..._d,pointerX:0,pointerY:0,aspectRatio:1};function Ly(e,t,n){let o=t.position.x+e.position.x,r=t.position.y+e.position.y,i=e.measured.width??0,s=e.measured.height??0,a=n[0]*i,l=n[1]*s;return[[o-a,r-l],[o+i-a,r+s-l]]}function Ed({domNode:e,nodeId:t,getStoreItems:n,onChange:o,onEnd:r}){let i=Ve(e),s={controlDirection:Xu("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function a({controlPosition:c,boundaries:d,keepAspectRatio:f,resizeDirection:u,onResizeStart:m,onResize:y,onResizeEnd:g,shouldResize:b}){let v={..._d},S={...$y};s={boundaries:d,resizeDirection:u,keepAspectRatio:f,controlDirection:Xu(c)};let w,x=null,_=[],N,A,E,T=_a().on("start",Y=>{let{nodeLookup:z,transform:V,snapGrid:K,snapToGrid:k,nodeOrigin:I,paneDomNode:M}=n();if(w=z.get(t),!w)return;x=M?.getBoundingClientRect()??null;let{xSnapped:D,ySnapped:L}=mr(Y.sourceEvent,{transform:V,snapGrid:K,snapToGrid:k,containerBounds:x});v={width:w.measured.width??0,height:w.measured.height??0,x:w.position.x??0,y:w.position.y??0},S={...v,pointerX:D,pointerY:L,aspectRatio:v.width/v.height},N=void 0,A=$n(w.extent)?w.extent:void 0,w.parentId&&(w.extent==="parent"||w.expandParent)&&(N=z.get(w.parentId)),N&&w.extent==="parent"&&(A=[[0,0],[N.measured.width,N.measured.height]]),_=[],E=void 0;for(let[P,F]of z)if(F.parentId===t&&(_.push({id:P,position:{...F.position},extent:F.extent}),F.extent==="parent"||F.expandParent)){let q=Ly(F,w,F.origin??I);E?E=[[Math.min(q[0][0],E[0][0]),Math.min(q[0][1],E[0][1])],[Math.max(q[1][0],E[1][0]),Math.max(q[1][1],E[1][1])]]:E=q}m?.(Y,{...v})}).on("drag",Y=>{let{transform:z,snapGrid:V,snapToGrid:K,nodeOrigin:k}=n(),I=mr(Y.sourceEvent,{transform:z,snapGrid:V,snapToGrid:K,containerBounds:x}),M=[];if(!w)return;let{x:D,y:L,width:P,height:F}=v,q={},j=w.origin??k,{width:te,height:G,x:re,y:ae}=Py(S,s.controlDirection,I,s.boundaries,s.keepAspectRatio,j,A,E),oe=te!==P,B=G!==F,Z=re!==D&&oe,ie=ae!==L&&B;if(!Z&&!ie&&!oe&&!B)return;let se={prevValues:{...v},startX:S.x,startY:S.y,childNodes:_.map(ue=>({...ue,position:{...ue.position}}))};if((Z||ie||j[0]===1||j[1]===1)&&(q.x=Z?re:v.x,q.y=ie?ae:v.y,v.x=q.x,v.y=q.y,_.length>0)){let ue=re-D,me=ae-L;for(let Me of _)Me.position={x:Me.position.x-ue+j[0]*(te-P),y:Me.position.y-me+j[1]*(G-F)},M.push(Me)}if((oe||B)&&(q.width=oe&&(!s.resizeDirection||s.resizeDirection==="horizontal")?te:v.width,q.height=B&&(!s.resizeDirection||s.resizeDirection==="vertical")?G:v.height,v.width=q.width,v.height=q.height),N&&w.expandParent){let ue=j[0]*(q.width??0);q.x&&q.x<ue&&(v.x=ue,S.x=S.x-(q.x-ue));let me=j[1]*(q.height??0);q.y&&q.y<me&&(v.y=me,S.y=S.y-(q.y-me))}let Q=Oy({width:v.width,prevWidth:P,height:v.height,prevHeight:F,affectsX:s.controlDirection.affectsX,affectsY:s.controlDirection.affectsY}),ne={...v,direction:Q};if(b?.(Y,ne)===!1){v=se.prevValues,S.x=se.startX,S.y=se.startY,_.forEach((ue,me)=>{ue.position=se.childNodes[me].position});return}y?.(Y,ne),o(q,M)}).on("end",Y=>{g?.(Y,{...v}),r?.({...v})});i.call(T)}function l(){i.on(".drag",null)}return{update:a,destroy:l}}var zd=Hs(require("react"),1),Bd=Hs(Pd(),1);var Ld={},$d=e=>{let t,n=new Set,o=(d,f)=>{let u=typeof d=="function"?d(t):d;if(!Object.is(u,t)){let m=t;t=f??(typeof u!="object"||u===null)?u:Object.assign({},t,u),n.forEach(y=>y(t,m))}},r=()=>t,l={setState:o,getState:r,getInitialState:()=>c,subscribe:d=>(n.add(d),()=>n.delete(d)),destroy:()=>{(Ld.env?Ld.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},c=t=e(o,r,l);return l},Rd=e=>e?$d(e):$d;var{useDebugValue:eb}=zd.default,{useSyncExternalStoreWithSelector:tb}=Bd.default,nb=e=>e;function Cl(e,t=nb,n){let o=tb(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,n);return eb(o),o}var Hd=(e,t)=>{let n=Rd(e),o=(r,i=t)=>Cl(n,r,i);return Object.assign(o,n),o},Vd=(e,t)=>e?Hd(e,t):Hd;function Ne(e,t){if(Object.is(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;if(e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(let[o,r]of e)if(!Object.is(r,t.get(o)))return!1;return!0}if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let o of e)if(!t.has(o))return!1;return!0}let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;for(let o of n)if(!Object.prototype.hasOwnProperty.call(t,o)||!Object.is(e[o],t[o]))return!1;return!0}var ob=require("react-dom"),gs=(0,O.createContext)(null),rb=gs.Provider,mf=et.error001("react");function ge(e,t){let n=(0,O.useContext)(gs);if(n===null)throw new Error(mf);return Cl(n,e,t)}function Se(){let e=(0,O.useContext)(gs);if(e===null)throw new Error(mf);return(0,O.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var Kd={display:"none"},ib={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},gf="react-flow__node-desc",wf="react-flow__edge-desc",sb="react-flow__aria-live",ab=e=>e.ariaLiveMessage,lb=e=>e.ariaLabelConfig;function cb({rfId:e}){let t=ge(ab);return(0,$.jsx)("div",{id:`${sb}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:ib,children:t})}function ub({rfId:e,disableKeyboardA11y:t}){let n=ge(lb);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)("div",{id:`${gf}-${e}`,style:Kd,children:t?n["node.a11yDescription.default"]:n["node.a11yDescription.keyboardDisabled"]}),(0,$.jsx)("div",{id:`${wf}-${e}`,style:Kd,children:n["edge.a11yDescription.default"]}),!t&&(0,$.jsx)(cb,{rfId:e})]})}var ws=(0,O.forwardRef)(({position:e="top-left",children:t,className:n,style:o,...r},i)=>{let s=`${e}`.split("-");return(0,$.jsx)("div",{className:Ce(["react-flow__panel",n,...s]),style:o,ref:i,...r,children:t})});ws.displayName="Panel";var Fd="https://reactflow.dev?utm_source=attribution";function db({proOptions:e,position:t="bottom-right"}){return(0,O.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,$.jsx)(ws,{position:t,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${Fd}`,children:(0,$.jsx)("a",{href:Fd,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var fb=e=>{let t=[],n=[];for(let[,o]of e.nodeLookup)o.selected&&t.push(o.internals.userNode);for(let[,o]of e.edgeLookup)o.selected&&n.push(o);return{selectedNodes:t,selectedEdges:n}},ps=e=>e.id;function pb(e,t){return Ne(e.selectedNodes.map(ps),t.selectedNodes.map(ps))&&Ne(e.selectedEdges.map(ps),t.selectedEdges.map(ps))}function hb({onSelectionChange:e}){let t=Se(),{selectedNodes:n,selectedEdges:o}=ge(fb,pb);return(0,O.useEffect)(()=>{let r={nodes:n,edges:o};e?.(r),t.getState().onSelectionChangeHandlers.forEach(i=>i(r))},[n,o,e]),null}var mb=e=>!!e.onSelectionChangeHandlers;function gb({onSelectionChange:e}){let t=ge(mb);return e||t?(0,$.jsx)(hb,{onSelectionChange:e}):null}var yf=[0,0],wb={x:0,y:0,zoom:1},yb=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],qd=[...yb,"rfId"],bb=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),Yd={translateExtent:po,nodeOrigin:yf,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function vb(e){let{setNodes:t,setEdges:n,setMinZoom:o,setMaxZoom:r,setTranslateExtent:i,setNodeExtent:s,reset:a,setDefaultNodesAndEdges:l}=ge(bb,Ne),c=Se();(0,O.useEffect)(()=>(l(e.defaultNodes,e.defaultEdges),()=>{d.current=Yd,a()}),[]);let d=(0,O.useRef)(Yd);return(0,O.useEffect)(()=>{for(let f of qd){let u=e[f],m=d.current[f];u!==m&&(typeof e[f]>"u"||(f==="nodes"?t(u):f==="edges"?n(u):f==="minZoom"?o(u):f==="maxZoom"?r(u):f==="translateExtent"?i(u):f==="nodeExtent"?s(u):f==="ariaLabelConfig"?c.setState({ariaLabelConfig:rd(u)}):f==="fitView"?c.setState({fitViewQueued:u}):f==="fitViewOptions"?c.setState({fitViewOptions:u}):c.setState({[f]:u})))}d.current=e},qd.map(f=>e[f])),null}function Wd(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function xb(e){let[t,n]=(0,O.useState)(e==="system"?null:e);return(0,O.useEffect)(()=>{if(e!=="system"){n(e);return}let o=Wd(),r=()=>n(o?.matches?"dark":"light");return r(),o?.addEventListener("change",r),()=>{o?.removeEventListener("change",r)}},[e]),t!==null?t:Wd()?.matches?"dark":"light"}var jd=typeof document<"u"?document:null;function vr(e=null,t={target:jd,actInsideInputWithModifier:!0}){let[n,o]=(0,O.useState)(!1),r=(0,O.useRef)(!1),i=(0,O.useRef)(new Set([])),[s,a]=(0,O.useMemo)(()=>{if(e!==null){let c=(Array.isArray(e)?e:[e]).filter(f=>typeof f=="string").map(f=>f.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),d=c.reduce((f,u)=>f.concat(...u),[]);return[c,d]}return[[],[]]},[e]);return(0,O.useEffect)(()=>{let l=t?.target??jd,c=t?.actInsideInputWithModifier??!0;if(e!==null){let d=m=>{if(r.current=m.ctrlKey||m.metaKey||m.shiftKey||m.altKey,(!r.current||r.current&&!c)&&yl(m))return!1;let g=Xd(m.code,a);if(i.current.add(m[g]),Ud(s,i.current,!1)){let b=m.composedPath?.()?.[0]||m.target,v=b?.nodeName==="BUTTON"||b?.nodeName==="A";t.preventDefault!==!1&&(r.current||!v)&&m.preventDefault(),o(!0)}},f=m=>{let y=Xd(m.code,a);Ud(s,i.current,!0)?(o(!1),i.current.clear()):i.current.delete(m[y]),m.key==="Meta"&&i.current.clear(),r.current=!1},u=()=>{i.current.clear(),o(!1)};return l?.addEventListener("keydown",d),l?.addEventListener("keyup",f),window.addEventListener("blur",u),window.addEventListener("contextmenu",u),()=>{l?.removeEventListener("keydown",d),l?.removeEventListener("keyup",f),window.removeEventListener("blur",u),window.removeEventListener("contextmenu",u)}}},[e,o]),n}function Ud(e,t,n){return e.filter(o=>n||o.length===t.size).some(o=>o.every(r=>t.has(r)))}function Xd(e,t){return t.includes(e)?"code":"key"}var kb=()=>{let e=Se();return(0,O.useMemo)(()=>({zoomIn:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1.2,t):!1},zoomOut:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1/1.2,t):!1},zoomTo:async(t,n)=>{let{panZoom:o}=e.getState();return o?o.scaleTo(t,n):!1},getZoom:()=>e.getState().transform[2],setViewport:async(t,n)=>{let{transform:[o,r,i],panZoom:s}=e.getState();return s?(await s.setViewport({x:t.x??o,y:t.y??r,zoom:t.zoom??i},n),!0):!1},getViewport:()=>{let[t,n,o]=e.getState().transform;return{x:t,y:n,zoom:o}},setCenter:async(t,n,o)=>e.getState().setCenter(t,n,o),fitBounds:async(t,n)=>{let{width:o,height:r,minZoom:i,maxZoom:s,panZoom:a}=e.getState(),l=yr(t,o,r,i,s,n?.padding??.1);return a?(await a.setViewport(l,{duration:n?.duration,ease:n?.ease,interpolate:n?.interpolate}),!0):!1},screenToFlowPosition:(t,n={})=>{let{transform:o,snapGrid:r,snapToGrid:i,domNode:s}=e.getState();if(!s)return t;let{x:a,y:l}=s.getBoundingClientRect(),c={x:t.x-a,y:t.y-l},d=n.snapGrid??r,f=n.snapToGrid??i;return wo(c,o,f,d)},flowToScreenPosition:t=>{let{transform:n,domNode:o}=e.getState();if(!o)return t;let{x:r,y:i}=o.getBoundingClientRect(),s=Pn(t,n);return{x:s.x+r,y:s.y+i}}}),[])};function bf(e,t){let n=[],o=new Map,r=[];for(let i of e)if(i.type==="add"){r.push(i);continue}else if(i.type==="remove"||i.type==="replace")o.set(i.id,[i]);else{let s=o.get(i.id);s?s.push(i):o.set(i.id,[i])}for(let i of t){let s=o.get(i.id);if(!s){n.push(i);continue}if(s[0].type==="remove")continue;if(s[0].type==="replace"){n.push({...s[0].item});continue}let a={...i};for(let l of s)Sb(l,a);n.push(a)}return r.length&&r.forEach(i=>{i.index!==void 0?n.splice(i.index,0,{...i.item}):n.push({...i.item})}),n}function Sb(e,t){switch(e.type){case"select":{t.selected=e.selected;break}case"position":{typeof e.position<"u"&&(t.position=e.position),typeof e.dragging<"u"&&(t.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(t.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(t.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(t.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(t.resizing=e.resizing);break}}}function vf(e,t){return bf(e,t)}function xf(e,t){return bf(e,t)}function Ln(e,t){return{id:e,type:"select",selected:t}}function vo(e,t=new Set){let n=[];for(let[o,r]of e){let i=t.has(o);!(r.selected===void 0&&!i)&&r.selected!==i&&n.push(Ln(r.id,i))}return n}function Gd({items:e=[],lookup:t}){let n=[],o=new Map(e.map(r=>[r.id,r]));for(let[r,i]of e.entries()){let s=t.get(i.id),a=s?.internals?.userNode??s;a!==void 0&&a!==i&&n.push({id:i.id,item:i,type:"replace"}),a===void 0&&n.push({item:i,type:"add",index:r})}for(let[r]of t)o.get(r)===void 0&&n.push({id:r,type:"remove"});return n}function Zd(e){return{id:e.id,type:"remove"}}var Nb=fl("React Flow","https://reactflow.dev/");function Tl(e,t,n={}){return ad(e,t,{...n,onError:n.onError??Nb})}var Qd=e=>Zu(e),_b=e=>sl(e);function kf(e){return(0,O.forwardRef)(e)}var Sf=typeof window<"u"?O.useLayoutEffect:O.useEffect;function Jd(e){let[t,n]=(0,O.useState)(BigInt(0)),[o]=(0,O.useState)(()=>Eb(()=>n(r=>r+BigInt(1))));return Sf(()=>{let r=o.get();r.length&&(e(r),o.reset())},[t]),o}function Eb(e){let t=[];return{get:()=>t,reset:()=>{t=[]},push:n=>{t.push(n),e()}}}var Nf=(0,O.createContext)(null);function Cb({children:e}){let t=Se(),n=(0,O.useCallback)(a=>{let{nodes:l=[],setNodes:c,hasDefaultNodes:d,onNodesChange:f,nodeLookup:u,fitViewQueued:m,onNodesChangeMiddlewareMap:y}=t.getState(),g=l;for(let v of a)g=typeof v=="function"?v(g):v;let b=Gd({items:g,lookup:u});for(let v of y.values())b=v(b);d&&c(g),b.length>0?f?.(b):m&&window.requestAnimationFrame(()=>{let{fitViewQueued:v,nodes:S,setNodes:w}=t.getState();v&&w(S)})},[]),o=Jd(n),r=(0,O.useCallback)(a=>{let{edges:l=[],setEdges:c,hasDefaultEdges:d,onEdgesChange:f,edgeLookup:u}=t.getState(),m=l;for(let y of a)m=typeof y=="function"?y(m):y;d?c(m):f&&f(Gd({items:m,lookup:u}))},[]),i=Jd(r),s=(0,O.useMemo)(()=>({nodeQueue:o,edgeQueue:i}),[]);return(0,$.jsx)(Nf.Provider,{value:s,children:e})}function Mb(){let e=(0,O.useContext)(Nf);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var Ab=e=>!!e.panZoom;function xr(){let e=kb(),t=Se(),n=Mb(),o=ge(Ab),r=(0,O.useMemo)(()=>{let i=f=>t.getState().nodeLookup.get(f),s=f=>{n.nodeQueue.push(f)},a=f=>{n.edgeQueue.push(f)},l=f=>{let{nodeLookup:u,nodeOrigin:m}=t.getState(),y=Qd(f)?f:u.get(f.id),g=y.parentId?hl(y.position,y.measured,y.parentId,u,m):y.position,b={...y,position:g,width:y.measured?.width??y.width,height:y.measured?.height??y.height};return mo(b,y.parentId?void 0:m)},c=(f,u,m={replace:!1})=>{s(y=>y.map(g=>{if(g.id===f){let b=typeof u=="function"?u(g):u;return m.replace&&Qd(b)?b:{...g,...b}}return g}))},d=(f,u,m={replace:!1})=>{a(y=>y.map(g=>{if(g.id===f){let b=typeof u=="function"?u(g):u;return m.replace&&_b(b)?b:{...g,...b}}return g}))};return{getNodes:()=>t.getState().nodes.map(f=>({...f})),getNode:f=>i(f)?.internals.userNode,getInternalNode:i,getEdges:()=>{let{edges:f=[]}=t.getState();return f.map(u=>({...u}))},getEdge:f=>t.getState().edgeLookup.get(f),setNodes:s,setEdges:a,addNodes:f=>{let u=Array.isArray(f)?f:[f];n.nodeQueue.push(m=>[...m,...u])},addEdges:f=>{let u=Array.isArray(f)?f:[f];n.edgeQueue.push(m=>[...m,...u])},toObject:()=>{let{nodes:f=[],edges:u=[],transform:m}=t.getState(),[y,g,b]=m;return{nodes:f.map(v=>({...v})),edges:u.map(v=>({...v})),viewport:{x:y,y:g,zoom:b}}},deleteElements:async({nodes:f=[],edges:u=[]})=>{let{nodes:m,edges:y,onNodesDelete:g,onEdgesDelete:b,triggerNodeChanges:v,triggerEdgeChanges:S,onDelete:w,onBeforeDelete:x}=t.getState(),{nodes:_,edges:N}=await ed({nodesToRemove:f,edgesToRemove:u,nodes:m,edges:y,onBeforeDelete:x}),A=N.length>0,E=_.length>0;if(A){let T=N.map(Zd);b?.(N),S(T)}if(E){let T=_.map(Zd);g?.(_),v(T)}return(E||A)&&w?.({nodes:_,edges:N}),{deletedNodes:_,deletedEdges:N}},getIntersectingNodes:(f,u=!0,m)=>{let y=dl(f),g=y?f:l(f),b=m!==void 0;if(!g)return[];let{nodeOrigin:v}=t.getState();return(m||t.getState().nodes).filter(S=>{let w=t.getState().nodeLookup.get(S.id);if(w&&!y&&(S.id===f.id||!w.internals.positionAbsolute))return!1;let x=mo(b?S:w,v),_=wr(x,g);return u&&_>0||_>=x.width*x.height||_>=g.width*g.height})},isNodeIntersecting:(f,u,m=!0)=>{let g=dl(f)?f:l(f);if(!g)return!1;let b=wr(g,u);return m&&b>0||b>=u.width*u.height||b>=g.width*g.height},updateNode:c,updateNodeData:(f,u,m={replace:!1})=>{c(f,y=>{let g=typeof u=="function"?u(y):u;return m.replace?{...y,data:g}:{...y,data:{...y.data,...g}}},m)},updateEdge:d,updateEdgeData:(f,u,m={replace:!1})=>{d(f,y=>{let g=typeof u=="function"?u(y):u;return m.replace?{...y,data:g}:{...y,data:{...y.data,...g}}},m)},getNodesBounds:f=>{let{nodeLookup:u,nodeOrigin:m}=t.getState();return ll(f,{nodeLookup:u,nodeOrigin:m})},getHandleConnections:({type:f,id:u,nodeId:m})=>Array.from(t.getState().connectionLookup.get(`${m}-${f}${u?`-${u}`:""}`)?.values()??[]),getNodeConnections:({type:f,handleId:u,nodeId:m})=>Array.from(t.getState().connectionLookup.get(`${m}${f?u?`-${f}-${u}`:`-${f}`:""}`)?.values()??[]),fitView:async f=>{let u=t.getState().fitViewResolver??od();return t.setState({fitViewQueued:!0,fitViewOptions:f,fitViewResolver:u}),n.nodeQueue.push(m=>[...m]),u.promise}}},[]);return(0,O.useMemo)(()=>({...r,...e,viewportInitialized:o}),[o])}var ef=e=>e.selected,Ib=typeof window<"u"?window:void 0;function Tb({deleteKeyCode:e,multiSelectionKeyCode:t}){let n=Se(),{deleteElements:o}=xr(),r=vr(e,{actInsideInputWithModifier:!1}),i=vr(t,{target:Ib});(0,O.useEffect)(()=>{if(r){let{edges:s,nodes:a}=n.getState();o({nodes:a.filter(ef),edges:s.filter(ef)}),n.setState({nodesSelectionActive:!1})}},[r]),(0,O.useEffect)(()=>{n.setState({multiSelectionActive:i})},[i])}function Db(e){let t=Se();(0,O.useEffect)(()=>{let n=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let o=os(e.current);(o.height===0||o.width===0)&&t.getState().onError?.("004",et.error004()),t.setState({width:o.width||500,height:o.height||500})};if(e.current){n(),window.addEventListener("resize",n);let o=new ResizeObserver(()=>n());return o.observe(e.current),()=>{window.removeEventListener("resize",n),o.disconnect()}}},[])}var ys={position:"absolute",width:"100%",height:"100%",top:0,left:0},Ob=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function Pb({onPaneContextMenu:e,zoomOnScroll:t=!0,zoomOnPinch:n=!0,panOnScroll:o=!1,panActivationKeyPressed:r,panOnScrollSpeed:i=.5,panOnScrollMode:s=Ut.Free,zoomOnDoubleClick:a=!0,panOnDrag:l=!0,defaultViewport:c,translateExtent:d,minZoom:f,maxZoom:u,zoomActivationKeyCode:m,preventScrolling:y=!0,children:g,noWheelClassName:b,noPanClassName:v,onViewportChange:S,isControlledViewport:w,paneClickDistance:x,selectionOnDrag:_}){let N=Se(),A=(0,O.useRef)(null),{userSelectionActive:E,lib:T,connectionInProgress:Y}=ge(Ob,Ne),z=vr(m),V=(0,O.useRef)();Db(A);let K=(0,O.useCallback)(k=>{S?.({x:k[0],y:k[1],zoom:k[2]}),w||N.setState({transform:k})},[S,w]);return(0,O.useEffect)(()=>{if(A.current){V.current=Nd({domNode:A.current,minZoom:f,maxZoom:u,translateExtent:d,viewport:c,onDraggingChange:D=>N.setState(L=>L.paneDragging===D?L:{paneDragging:D}),onPanZoomStart:(D,L)=>{let{onViewportChangeStart:P,onMoveStart:F}=N.getState();F?.(D,L),P?.(L)},onPanZoom:(D,L)=>{let{onViewportChange:P,onMove:F}=N.getState();F?.(D,L),P?.(L)},onPanZoomEnd:(D,L)=>{let{onViewportChangeEnd:P,onMoveEnd:F}=N.getState();F?.(D,L),P?.(L)}});let{x:k,y:I,zoom:M}=V.current.getViewport();return N.setState({panZoom:V.current,transform:[k,I,M],domNode:A.current.closest(".react-flow")}),()=>{V.current?.destroy()}}},[]),(0,O.useEffect)(()=>{V.current?.update({onPaneContextMenu:e,zoomOnScroll:t,zoomOnPinch:n,panOnScroll:o,panActivationKeyPressed:r,panOnScrollSpeed:i,panOnScrollMode:s,zoomOnDoubleClick:a,panOnDrag:l,zoomActivationKeyPressed:z,preventScrolling:y,noPanClassName:v,userSelectionActive:E,noWheelClassName:b,lib:T,onTransformChange:K,connectionInProgress:Y,selectionOnDrag:_,paneClickDistance:x})},[e,t,n,o,r,i,s,a,l,z,y,v,E,b,T,K,Y,_,x]),(0,$.jsx)("div",{className:"react-flow__renderer",ref:A,style:ys,children:g})}var $b=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function Lb(){let{userSelectionActive:e,userSelectionRect:t}=ge($b,Ne);return e&&t?(0,$.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:t.width,height:t.height,transform:`translate(${t.x}px, ${t.y}px)`}}):null}var Ml=(e,t)=>n=>{n.target===t.current&&e?.(n)},Rb=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function Hb({isSelecting:e,selectionKeyPressed:t,selectionMode:n=Dn.Full,panOnDrag:o,autoPanOnSelection:r,paneClickDistance:i,selectionOnDrag:s,onSelectionStart:a,onSelectionEnd:l,onPaneClick:c,onPaneContextMenu:d,onPaneScroll:f,onPaneMouseEnter:u,onPaneMouseMove:m,onPaneMouseLeave:y,children:g}){let b=(0,O.useRef)(0),v=Se(),{userSelectionActive:S,elementsSelectable:w,dragging:x,panBy:_,autoPanSpeed:N}=ge(Rb,Ne),A=w&&(e||S),E=(0,O.useRef)(null),T=(0,O.useRef)(),Y=(0,O.useRef)(new Set),z=(0,O.useRef)(new Set),V=(0,O.useRef)(!1),K=(0,O.useRef)(!1),k=(0,O.useRef)({x:0,y:0}),I=(0,O.useRef)(!1),M=B=>{if(K.current||V.current||v.getState().connection.inProgress){K.current=!1,V.current=!1;return}let{connectionClickStartHandle:Z,connection:ie,onClickConnectEnd:se,resetSelectedElements:Q}=v.getState();if(Z){let ne=structuredClone(ie);delete ne.inProgress,ne.toPosition=ne.toHandle?ne.toHandle.position:null,se?.(B.nativeEvent,ne),v.setState({connectionClickStartHandle:null})}c?.(B),Q(),v.setState({nodesSelectionActive:!1})},D=B=>{if(Array.isArray(o)&&o?.includes(2)){B.preventDefault();return}d?.(B)},L=f?B=>f(B):void 0,P=B=>{K.current&&(B.stopPropagation(),K.current=!1)},F=B=>{if(B.pointerType==="touch"&&o!==!1&&!t)return;let{domNode:Z,transform:ie}=v.getState();if(T.current=Z?.getBoundingClientRect(),!T.current)return;let se=B.target===E.current;if(!se&&!!B.target.closest(".nokey")||!e||!(s&&se||t)||B.button!==0||!B.isPrimary)return;B.target?.setPointerCapture?.(B.pointerId),K.current=!1;let{x:le,y:ue}=st(B.nativeEvent,T.current),me=wo({x:le,y:ue},ie);v.setState({userSelectionRect:{width:0,height:0,startX:me.x,startY:me.y,x:le,y:ue}}),se||(B.stopPropagation(),B.preventDefault())};function q(B,Z){let{userSelectionRect:ie}=v.getState();if(!ie)return;let{transform:se,nodeLookup:Q,edgeLookup:ne,connectionLookup:le,triggerNodeChanges:ue,triggerEdgeChanges:me,defaultEdgeOptions:Me}=v.getState(),Xe={x:ie.startX,y:ie.startY},{x:we,y:tt}=Pn(Xe,se),nt={startX:Xe.x,startY:Xe.y,x:B<we?B:we,y:Z<tt?Z:tt,width:Math.abs(B-we),height:Math.abs(Z-tt)},Gt=Y.current,kt=z.current;Y.current=new Set(Ji(Q,nt,se,n===Dn.Partial,!0).map(Ke=>Ke.id)),z.current=new Set;let St=Me?.selectable??!0;for(let Ke of Y.current){let Ge=le.get(Ke);if(Ge)for(let{edgeId:Ye}of Ge.values()){let Ht=ne.get(Ye);Ht&&(Ht.selectable??St)&&z.current.add(Ye)}}if(!ml(Gt,Y.current)){let Ke=vo(Q,Y.current);ue(Ke)}if(!ml(kt,z.current)){let Ke=vo(ne,z.current);me(Ke)}v.setState({userSelectionRect:nt,userSelectionActive:!0,nodesSelectionActive:!1})}function j(){if(!r||!T.current)return;let[B,Z]=es(k.current,T.current,N);_({x:B,y:Z}).then(ie=>{if(!K.current||!ie){b.current=requestAnimationFrame(j);return}let{x:se,y:Q}=k.current;q(se,Q),b.current=requestAnimationFrame(j)})}let te=()=>{cancelAnimationFrame(b.current),b.current=0,I.current=!1};(0,O.useEffect)(()=>()=>te(),[]);let G=B=>{let{userSelectionRect:Z,transform:ie,resetSelectedElements:se}=v.getState();if(!T.current||!Z)return;let{x:Q,y:ne}=st(B.nativeEvent,T.current);k.current={x:Q,y:ne};let le=Pn({x:Z.startX,y:Z.startY},ie);if(!K.current){let ue=t?0:i;if(Math.hypot(Q-le.x,ne-le.y)<=ue)return;se(),a?.(B)}K.current=!0,I.current||(j(),I.current=!0),q(Q,ne)},re=B=>{if(!A){B.target===E.current&&v.getState().connection.inProgress&&(V.current=!0);return}B.button===0&&(B.target?.releasePointerCapture?.(B.pointerId),!S&&B.target===E.current&&v.getState().userSelectionRect&&M?.(B),v.setState({userSelectionActive:!1,userSelectionRect:null}),K.current&&(l?.(B),v.setState({nodesSelectionActive:Y.current.size>0})),te())},ae=B=>{B.target?.releasePointerCapture?.(B.pointerId),te()},oe=o===!0||Array.isArray(o)&&o.includes(0);return(0,$.jsxs)("div",{className:Ce(["react-flow__pane",{draggable:oe,dragging:x,selection:e}]),onClick:A?void 0:Ml(M,E),onContextMenu:Ml(D,E),onWheel:Ml(L,E),onPointerEnter:A?void 0:u,onPointerMove:A?G:m,onPointerUp:re,onPointerCancel:A?ae:void 0,onPointerDownCapture:A?F:void 0,onClickCapture:A?P:void 0,onPointerLeave:y,ref:E,style:ys,children:[g,(0,$.jsx)(Lb,{})]})}function Il({id:e,store:t,unselect:n=!1,nodeRef:o}){let{addSelectedNodes:r,unselectNodesAndEdges:i,multiSelectionActive:s,nodeLookup:a,onError:l}=t.getState(),c=a.get(e);if(!c){l?.("012",et.error012(e));return}t.setState({nodesSelectionActive:!1}),c.selected?(n||c.selected&&s)&&(i({nodes:[c],edges:[]}),requestAnimationFrame(()=>o?.current?.blur())):r([e])}function _f({nodeRef:e,disabled:t=!1,noDragClassName:n,handleSelector:o,nodeId:r,isSelectable:i,nodeClickDistance:s}){let a=Se(),[l,c]=(0,O.useState)(!1),d=(0,O.useRef)();return(0,O.useEffect)(()=>{if(!t)return d.current=gd({getStoreItems:()=>a.getState(),onNodeMouseDown:f=>{Il({id:f,store:a,nodeRef:e})},onDragStart:()=>{c(!0)},onDragStop:()=>{c(!1)}}),()=>{d.current?.destroy(),d.current=void 0}},[t,a,e]),(0,O.useEffect)(()=>{t||!e.current||!d.current||d.current.update({noDragClassName:n,handleSelector:o,domNode:e.current,isSelectable:i,nodeId:r,nodeClickDistance:s})},[n,o,t,i,e,r,s]),l}var zb=e=>t=>t.selected&&(t.draggable||e&&typeof t.draggable>"u");function Ef(){let e=Se();return(0,O.useCallback)(n=>{let{nodeExtent:o,snapToGrid:r,snapGrid:i,nodesDraggable:s,onError:a,updateNodePositions:l,nodeLookup:c,nodeOrigin:d}=e.getState(),f=new Map,u=zb(s),m=r?i[0]:5,y=r?i[1]:5,g=n.direction.x*m*n.factor,b=n.direction.y*y*n.factor;for(let[,v]of c){if(!u(v))continue;let S={x:v.internals.positionAbsolute.x+g,y:v.internals.positionAbsolute.y+b};r&&(S=go(S,i));let{position:w,positionAbsolute:x}=cl({nodeId:v.id,nextPosition:S,nodeLookup:c,nodeExtent:o,nodeOrigin:d,onError:a});v.position=w,v.internals.positionAbsolute=x,f.set(v.id,v)}l(f)},[])}var Dl=(0,O.createContext)(null),Bb=Dl.Provider;Dl.Consumer;var Cf=()=>(0,O.useContext)(Dl),Vb=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),Mf=(0,O.createContext)(null);function Kb({children:e}){let t=ge(Vb,Ne);return(0,$.jsx)(Mf.Provider,{value:t,children:e})}function Fb(){let e=(0,O.useContext)(Mf);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var qb={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},Yb=(e,t,n)=>o=>{let{connectionClickStartHandle:r,connectionMode:i,connection:s}=o,{fromHandle:a,toHandle:l,isValid:c}=s;if(!a&&!r)return qb;let d=l?.nodeId===e&&l?.id===t&&l?.type===n;return{connectingFrom:a?.nodeId===e&&a?.id===t&&a?.type===n,connectingTo:d,clickConnecting:r?.nodeId===e&&r?.id===t&&r?.type===n,isPossibleEndHandle:i===fn.Strict?a?.type!==n:e!==a?.nodeId||t!==a?.id,connectionInProcess:!!a,clickConnectionInProcess:!!r,valid:d&&c}};function Wb({type:e="source",position:t=ee.Top,isValidConnection:n,isConnectable:o=!0,isConnectableStart:r=!0,isConnectableEnd:i=!0,id:s,onConnect:a,children:l,className:c,onMouseDown:d,onTouchStart:f,...u},m){let y=s||null,g=e==="target",b=Se(),v=Cf(),{connectOnClick:S,noPanClassName:w,rfId:x}=Fb(),{connectingFrom:_,connectingTo:N,clickConnecting:A,isPossibleEndHandle:E,connectionInProcess:T,clickConnectionInProcess:Y,valid:z}=ge(Yb(v,y,e),Ne);v||b.getState().onError?.("010",et.error010());let V=I=>{let{defaultEdgeOptions:M,onConnect:D,hasDefaultEdges:L}=b.getState(),P={...M,...I};if(L){let{edges:F,setEdges:q,onError:j}=b.getState();q(Tl(P,F,{onError:j}))}D?.(P),a?.(P)},K=I=>{if(!v)return;let M=bl(I.nativeEvent);if(r&&(M&&I.button===0||!M)){let D=b.getState();us.onPointerDown(I.nativeEvent,{handleDomNode:I.currentTarget,autoPanOnConnect:D.autoPanOnConnect,connectionMode:D.connectionMode,connectionRadius:D.connectionRadius,domNode:D.domNode,nodeLookup:D.nodeLookup,lib:D.lib,isTarget:g,handleId:y,nodeId:v,flowId:D.rfId,panBy:D.panBy,cancelConnection:D.cancelConnection,onConnectStart:D.onConnectStart,onConnectEnd:(...L)=>b.getState().onConnectEnd?.(...L),updateConnection:D.updateConnection,onConnect:V,isValidConnection:n||((...L)=>b.getState().isValidConnection?.(...L)??!0),getTransform:()=>b.getState().transform,getFromHandle:()=>b.getState().connection.fromHandle,autoPanSpeed:D.autoPanSpeed,dragThreshold:D.connectionDragThreshold})}M?d?.(I):f?.(I)},k=I=>{let{onClickConnectStart:M,onClickConnectEnd:D,connectionClickStartHandle:L,connectionMode:P,isValidConnection:F,lib:q,rfId:j,nodeLookup:te,connection:G}=b.getState();if(!v||!L&&!r)return;if(!L){M?.(I.nativeEvent,{nodeId:v,handleId:y,handleType:e}),b.setState({connectionClickStartHandle:{nodeId:v,type:e,id:y}});return}let re=wl(I.target),ae=n||F,{connection:oe,isValid:B}=us.isValid(I.nativeEvent,{handle:{nodeId:v,id:y,type:e},connectionMode:P,fromNodeId:L.nodeId,fromHandleId:L.id||null,fromType:L.type,isValidConnection:ae,flowId:j,doc:re,lib:q,nodeLookup:te});B&&oe&&V(oe);let Z=structuredClone(G);delete Z.inProgress,Z.toPosition=Z.toHandle?Z.toHandle.position:null,D?.(I,Z),b.setState({connectionClickStartHandle:null})};return(0,$.jsx)("div",{"data-handleid":y,"data-nodeid":v,"data-handlepos":t,"data-id":`${x}-${v}-${y}-${e}`,className:Ce(["react-flow__handle",`react-flow__handle-${t}`,"nodrag",w,c,{source:!g,target:g,connectable:o,connectablestart:r,connectableend:i,clickconnecting:A,connectingfrom:_,connectingto:N,valid:z,connectionindicator:o&&(!T||E)&&(T||Y?i:r)}]),onMouseDown:K,onTouchStart:K,onClick:S?k:void 0,ref:m,...u,children:l})}var Xt=(0,O.memo)(kf(Wb));function jb({data:e,isConnectable:t,sourcePosition:n=ee.Bottom}){return(0,$.jsxs)($.Fragment,{children:[e?.label,(0,$.jsx)(Xt,{type:"source",position:n,isConnectable:t})]})}function Ub({data:e,isConnectable:t,targetPosition:n=ee.Top,sourcePosition:o=ee.Bottom}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Xt,{type:"target",position:n,isConnectable:t}),e?.label,(0,$.jsx)(Xt,{type:"source",position:o,isConnectable:t})]})}function Xb(){return null}function Gb({data:e,isConnectable:t,targetPosition:n=ee.Top}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Xt,{type:"target",position:n,isConnectable:t}),e?.label]})}var ms={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},tf={input:jb,default:Ub,output:Gb,group:Xb};function Zb(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var Qb=e=>{let{width:t,height:n,x:o,y:r}=ho(e.nodeLookup,{filter:i=>!!i.selected});return{width:it(t)?t:null,height:it(n)?n:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${o}px,${r}px)`}};function Jb({onSelectionContextMenu:e,noPanClassName:t,disableKeyboardA11y:n}){let o=Se(),{width:r,height:i,transformString:s,userSelectionActive:a}=ge(Qb,Ne),l=Ef(),c=(0,O.useRef)(null);(0,O.useEffect)(()=>{n||c.current?.focus({preventScroll:!0})},[n]);let d=!a&&r!==null&&i!==null;if(_f({nodeRef:c,disabled:!d}),!d)return null;let f=e?m=>{let y=o.getState().nodes.filter(g=>g.selected);e(m,y)}:void 0,u=m=>{Object.prototype.hasOwnProperty.call(ms,m.key)&&(m.preventDefault(),l({direction:ms[m.key],factor:m.shiftKey?4:1}))};return(0,$.jsx)("div",{className:Ce(["react-flow__nodesselection","react-flow__container",t]),style:{transform:s},children:(0,$.jsx)("div",{ref:c,className:"react-flow__nodesselection-rect",onContextMenu:f,tabIndex:n?void 0:-1,onKeyDown:n?void 0:u,style:{width:r,height:i}})})}var nf=typeof window<"u"?window:void 0,e0=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function Af({children:e,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,paneClickDistance:a,deleteKeyCode:l,selectionKeyCode:c,selectionOnDrag:d,selectionMode:f,onSelectionStart:u,onSelectionEnd:m,multiSelectionKeyCode:y,panActivationKeyCode:g,zoomActivationKeyCode:b,elementsSelectable:v,zoomOnScroll:S,zoomOnPinch:w,panOnScroll:x,panOnScrollSpeed:_,panOnScrollMode:N,zoomOnDoubleClick:A,panOnDrag:E,autoPanOnSelection:T,defaultViewport:Y,translateExtent:z,minZoom:V,maxZoom:K,preventScrolling:k,onSelectionContextMenu:I,noWheelClassName:M,noPanClassName:D,disableKeyboardA11y:L,onViewportChange:P,isControlledViewport:F}){let{nodesSelectionActive:q,userSelectionActive:j}=ge(e0,Ne),te=vr(c,{target:nf}),G=vr(g,{target:nf}),re=G||E,ae=G||x,oe=d&&re!==!0,B=te||j||oe;return Tb({deleteKeyCode:l,multiSelectionKeyCode:y}),(0,$.jsx)(Pb,{onPaneContextMenu:i,elementsSelectable:v,zoomOnScroll:S,zoomOnPinch:w,panOnScroll:ae,panActivationKeyPressed:G,panOnScrollSpeed:_,panOnScrollMode:N,zoomOnDoubleClick:A,panOnDrag:!te&&re,defaultViewport:Y,translateExtent:z,minZoom:V,maxZoom:K,zoomActivationKeyCode:b,preventScrolling:k,noWheelClassName:M,noPanClassName:D,onViewportChange:P,isControlledViewport:F,paneClickDistance:a,selectionOnDrag:oe,children:(0,$.jsxs)(Hb,{onSelectionStart:u,onSelectionEnd:m,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,panOnDrag:re,autoPanOnSelection:T,isSelecting:!!B,selectionMode:f,selectionKeyPressed:te,paneClickDistance:a,selectionOnDrag:oe,children:[e,q&&(0,$.jsx)(Jb,{onSelectionContextMenu:I,noPanClassName:D,disableKeyboardA11y:L})]})})}Af.displayName="FlowRenderer";var t0=(0,O.memo)(Af),n0=e=>t=>e?Ji(t.nodeLookup,{x:0,y:0,width:t.width,height:t.height},t.transform,!0).map(n=>n.id):Array.from(t.nodeLookup.keys());function o0(e){return ge((0,O.useCallback)(n0(e),[e]),Ne)}var r0=e=>e.updateNodeInternals;function i0(){let e=ge(r0),[t]=(0,O.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(n=>{let o=new Map;n.forEach(r=>{let i=r.target.getAttribute("data-id");o.set(i,{id:i,nodeElement:r.target,force:!0})}),e(o)}));return(0,O.useEffect)(()=>()=>{t?.disconnect()},[t]),t}function s0({node:e,nodeType:t,hasDimensions:n,resizeObserver:o}){let r=Se(),i=(0,O.useRef)(null),s=(0,O.useRef)(null),a=(0,O.useRef)(e.sourcePosition),l=(0,O.useRef)(e.targetPosition),c=(0,O.useRef)(t),d=n&&!!e.internals.handleBounds;return(0,O.useEffect)(()=>{i.current&&!e.hidden&&(!d||s.current!==i.current)&&(s.current&&o?.unobserve(s.current),o?.observe(i.current),s.current=i.current)},[d,e.hidden]),(0,O.useEffect)(()=>()=>{s.current&&(o?.unobserve(s.current),s.current=null)},[]),(0,O.useEffect)(()=>{if(i.current){let f=c.current!==t,u=a.current!==e.sourcePosition,m=l.current!==e.targetPosition;(f||u||m)&&(c.current=t,a.current=e.sourcePosition,l.current=e.targetPosition,r.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:i.current,force:!0}]])))}},[e.id,t,e.sourcePosition,e.targetPosition]),i}function a0({id:e,onClick:t,onMouseEnter:n,onMouseMove:o,onMouseLeave:r,onContextMenu:i,onDoubleClick:s,nodesDraggable:a,elementsSelectable:l,nodesConnectable:c,nodesFocusable:d,resizeObserver:f,noDragClassName:u,noPanClassName:m,disableKeyboardA11y:y,rfId:g,nodeTypes:b,nodeClickDistance:v,onError:S}){let{node:w,internals:x,isParent:_}=ge(B=>{let Z=B.nodeLookup.get(e),ie=B.parentLookup.has(e);return{node:Z,internals:Z.internals,isParent:ie}},Ne),N=w.type||"default",A=b?.[N]||tf[N];A===void 0&&(S?.("003",et.error003(N)),N="default",A=b?.default||tf.default);let E=!!(w.draggable||a&&typeof w.draggable>"u"),T=!!(w.selectable||l&&typeof w.selectable>"u"),Y=!!(w.connectable||c&&typeof w.connectable>"u"),z=!!(w.focusable||d&&typeof w.focusable>"u"),V=Se(),K=pl(w),k=s0({node:w,nodeType:N,hasDimensions:K,resizeObserver:f}),I=_f({nodeRef:k,disabled:w.hidden||!E,noDragClassName:u,handleSelector:w.dragHandle,nodeId:e,isSelectable:T,nodeClickDistance:v}),M=Ef();if(w.hidden)return null;let D=at(w),L=Zb(w),P=T||E||t||n||o||r,F=n?B=>n(B,{...x.userNode}):void 0,q=o?B=>o(B,{...x.userNode}):void 0,j=r?B=>r(B,{...x.userNode}):void 0,te=i?B=>i(B,{...x.userNode}):void 0,G=s?B=>s(B,{...x.userNode}):void 0,re=B=>{let{selectNodesOnDrag:Z,nodeDragThreshold:ie}=V.getState();T&&(!Z||!E||ie>0)&&Il({id:e,store:V,nodeRef:k}),t&&t(B,{...x.userNode})},ae=B=>{if(!(yl(B.nativeEvent)||y)){if(ol.includes(B.key)&&T){let Z=B.key==="Escape";Il({id:e,store:V,unselect:Z,nodeRef:k})}else if(E&&w.selected&&Object.prototype.hasOwnProperty.call(ms,B.key)){B.preventDefault();let{ariaLabelConfig:Z}=V.getState();V.setState({ariaLiveMessage:Z["node.a11yDescription.ariaLiveMessage"]({direction:B.key.replace("Arrow","").toLowerCase(),x:~~x.positionAbsolute.x,y:~~x.positionAbsolute.y})}),M({direction:ms[B.key],factor:B.shiftKey?4:1})}}},oe=()=>{if(y||!k.current?.matches(":focus-visible"))return;let{transform:B,width:Z,height:ie,autoPanOnNodeFocus:se,setCenter:Q}=V.getState();if(!se)return;Ji(new Map([[e,w]]),{x:0,y:0,width:Z,height:ie},B,!0).length>0||Q(w.position.x+D.width/2,w.position.y+D.height/2,{zoom:B[2]})};return(0,$.jsx)("div",{className:Ce(["react-flow__node",`react-flow__node-${N}`,{[m]:E},w.className,{selected:w.selected,selectable:T,parent:_,draggable:E,dragging:I}]),ref:k,style:{zIndex:x.z,transform:`translate(${x.positionAbsolute.x}px,${x.positionAbsolute.y}px)`,pointerEvents:P?"all":"none",visibility:K?"visible":"hidden",...w.style,...L},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:F,onMouseMove:q,onMouseLeave:j,onContextMenu:te,onClick:re,onDoubleClick:G,onKeyDown:z?ae:void 0,tabIndex:z?0:void 0,onFocus:z?oe:void 0,role:w.ariaRole??(z?"group":void 0),"aria-roledescription":"node","aria-describedby":y?void 0:`${gf}-${g}`,"aria-label":w.ariaLabel,...w.domAttributes,children:(0,$.jsx)(Bb,{value:e,children:(0,$.jsx)(A,{id:e,data:w.data,type:N,positionAbsoluteX:x.positionAbsolute.x,positionAbsoluteY:x.positionAbsolute.y,selected:w.selected??!1,selectable:T,draggable:E,deletable:w.deletable??!0,isConnectable:Y,sourcePosition:w.sourcePosition,targetPosition:w.targetPosition,dragging:I,dragHandle:w.dragHandle,zIndex:x.z,parentId:w.parentId,...D})})})}var l0=(0,O.memo)(a0),c0=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function If(e){let{nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,onError:r}=ge(c0,Ne),i=o0(e.onlyRenderVisibleElements),s=i0();return(0,$.jsx)("div",{className:"react-flow__nodes",style:ys,children:i.map(a=>(0,$.jsx)(l0,{id:a,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:s,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,nodeClickDistance:e.nodeClickDistance,onError:r},a))})}If.displayName="NodeRenderer";var u0=(0,O.memo)(If);function d0(e){return ge((0,O.useCallback)(n=>{if(!e)return n.edges.map(r=>r.id);let o=[];if(n.width&&n.height)for(let r of n.edges){let i=n.nodeLookup.get(r.source),s=n.nodeLookup.get(r.target);i&&s&&sd({sourceNode:i,targetNode:s,width:n.width,height:n.height,transform:n.transform})&&o.push(r.id)}return o},[e]),Ne)}var f0=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e}};return(0,$.jsx)("polyline",{className:"arrow",style:n,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},p0=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e,fill:e}};return(0,$.jsx)("polyline",{className:"arrowclosed",style:n,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},of={[uo.Arrow]:f0,[uo.ArrowClosed]:p0};function h0(e){let t=Se();return(0,O.useMemo)(()=>Object.prototype.hasOwnProperty.call(of,e)?of[e]:(t.getState().onError?.("009",et.error009(e)),null),[e])}var m0=({id:e,type:t,color:n,width:o=12.5,height:r=12.5,markerUnits:i="strokeWidth",strokeWidth:s,orient:a="auto-start-reverse"})=>{let l=h0(t);return l?(0,$.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${o}`,markerHeight:`${r}`,viewBox:"-10 -10 20 20",markerUnits:i,orient:a,refX:"0",refY:"0",children:(0,$.jsx)(l,{color:n,strokeWidth:s})}):null},Tf=({defaultColor:e,rfId:t})=>{let n=ge(i=>i.edges),o=ge(i=>i.defaultEdgeOptions),r=(0,O.useMemo)(()=>cd(n,{id:t,defaultColor:e,defaultMarkerStart:o?.markerStart,defaultMarkerEnd:o?.markerEnd}),[n,o,t,e]);return r.length?(0,$.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,$.jsx)("defs",{children:r.map(i=>(0,$.jsx)(m0,{id:i.id,type:i.type,color:i.color,width:i.width,height:i.height,markerUnits:i.markerUnits,strokeWidth:i.strokeWidth,orient:i.orient},i.id))})}):null};Tf.displayName="MarkerDefinitions";var g0=(0,O.memo)(Tf);function Df({x:e,y:t,label:n,labelStyle:o,labelShowBg:r=!0,labelBgStyle:i,labelBgPadding:s=[2,4],labelBgBorderRadius:a=2,children:l,className:c,...d}){let[f,u]=(0,O.useState)({x:1,y:0,width:0,height:0}),m=Ce(["react-flow__edge-textwrapper",c]),y=(0,O.useRef)(null);return(0,O.useEffect)(()=>{if(y.current){let g=y.current.getBBox();u({x:g.x,y:g.y,width:g.width,height:g.height})}},[n]),n?(0,$.jsxs)("g",{transform:`translate(${e-f.width/2} ${t-f.height/2})`,className:m,visibility:f.width?"visible":"hidden",...d,children:[r&&(0,$.jsx)("rect",{width:f.width+2*s[0],x:-s[0],y:-s[1],height:f.height+2*s[1],className:"react-flow__edge-textbg",style:i,rx:a,ry:a}),(0,$.jsx)("text",{className:"react-flow__edge-text",y:f.height/2,dy:"0.3em",ref:y,style:o,children:n}),l]}):null}Df.displayName="EdgeText";var w0=(0,O.memo)(Df);function bs({path:e,labelX:t,labelY:n,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:l,interactionWidth:c=20,...d}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)("path",{...d,d:e,fill:"none",className:Ce(["react-flow__edge-path",d.className])}),c?(0,$.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:c,className:"react-flow__edge-interaction"}):null,o&&it(t)&&it(n)?(0,$.jsx)(w0,{x:t,y:n,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:l}):null]})}function rf({pos:e,x1:t,y1:n,x2:o,y2:r}){return e===ee.Left||e===ee.Right?[.5*(t+o),n]:[t,.5*(n+r)]}function Of({sourceX:e,sourceY:t,sourcePosition:n=ee.Bottom,targetX:o,targetY:r,targetPosition:i=ee.Top}){let[s,a]=rf({pos:n,x1:e,y1:t,x2:o,y2:r}),[l,c]=rf({pos:i,x1:o,y1:r,x2:e,y2:t}),[d,f,u,m]=rs({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:s,sourceControlY:a,targetControlX:l,targetControlY:c});return[`M${e},${t} C${s},${a} ${l},${c} ${o},${r}`,d,f,u,m]}function Pf(e){return(0,O.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,sourcePosition:s,targetPosition:a,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:m,style:y,markerEnd:g,markerStart:b,interactionWidth:v})=>{let[S,w,x]=Of({sourceX:n,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a}),_=e.isInternal?void 0:t;return(0,$.jsx)(bs,{id:_,path:S,labelX:w,labelY:x,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:m,style:y,markerEnd:g,markerStart:b,interactionWidth:v})})}var y0=Pf({isInternal:!1}),$f=Pf({isInternal:!0});y0.displayName="SimpleBezierEdge";$f.displayName="SimpleBezierEdgeInternal";function Lf(e){return(0,O.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,sourcePosition:m=ee.Bottom,targetPosition:y=ee.Top,markerEnd:g,markerStart:b,pathOptions:v,interactionWidth:S})=>{let[w,x,_]=br({sourceX:n,sourceY:o,sourcePosition:m,targetX:r,targetY:i,targetPosition:y,borderRadius:v?.borderRadius,offset:v?.offset,stepPosition:v?.stepPosition}),N=e.isInternal?void 0:t;return(0,$.jsx)(bs,{id:N,path:w,labelX:x,labelY:_,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:g,markerStart:b,interactionWidth:S})})}var Rf=Lf({isInternal:!1}),Hf=Lf({isInternal:!0});Rf.displayName="SmoothStepEdge";Hf.displayName="SmoothStepEdgeInternal";function zf(e){return(0,O.memo)(({id:t,...n})=>{let o=e.isInternal?void 0:t;return(0,$.jsx)(Rf,{...n,id:o,pathOptions:(0,O.useMemo)(()=>({borderRadius:0,offset:n.pathOptions?.offset}),[n.pathOptions?.offset])})})}var b0=zf({isInternal:!1}),Bf=zf({isInternal:!0});b0.displayName="StepEdge";Bf.displayName="StepEdgeInternal";function Vf(e){return(0,O.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:m,markerStart:y,interactionWidth:g})=>{let[b,v,S]=ss({sourceX:n,sourceY:o,targetX:r,targetY:i}),w=e.isInternal?void 0:t;return(0,$.jsx)(bs,{id:w,path:b,labelX:v,labelY:S,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:m,markerStart:y,interactionWidth:g})})}var v0=Vf({isInternal:!1}),Kf=Vf({isInternal:!0});v0.displayName="StraightEdge";Kf.displayName="StraightEdgeInternal";function Ff(e){return(0,O.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,sourcePosition:s=ee.Bottom,targetPosition:a=ee.Top,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:m,style:y,markerEnd:g,markerStart:b,pathOptions:v,interactionWidth:S})=>{let[w,x,_]=is({sourceX:n,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a,curvature:v?.curvature}),N=e.isInternal?void 0:t;return(0,$.jsx)(bs,{id:N,path:w,labelX:x,labelY:_,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:m,style:y,markerEnd:g,markerStart:b,interactionWidth:S})})}var x0=Ff({isInternal:!1}),qf=Ff({isInternal:!0});x0.displayName="BezierEdge";qf.displayName="BezierEdgeInternal";var sf={default:qf,straight:Kf,step:Bf,smoothstep:Hf,simplebezier:$f},af={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},k0=(e,t,n)=>n===ee.Left?e-t:n===ee.Right?e+t:e,S0=(e,t,n)=>n===ee.Top?e-t:n===ee.Bottom?e+t:e,lf="react-flow__edgeupdater";function cf({position:e,centerX:t,centerY:n,radius:o=10,onMouseDown:r,onMouseEnter:i,onMouseOut:s,type:a}){return(0,$.jsx)("circle",{onMouseDown:r,onMouseEnter:i,onMouseOut:s,className:Ce([lf,`${lf}-${a}`]),cx:k0(t,o,e),cy:S0(n,o,e),r:o,stroke:"transparent",fill:"transparent"})}function N0({isReconnectable:e,reconnectRadius:t,edge:n,sourceX:o,sourceY:r,targetX:i,targetY:s,sourcePosition:a,targetPosition:l,onReconnect:c,onReconnectStart:d,onReconnectEnd:f,setReconnecting:u,setUpdateHover:m}){let y=Se(),g=(x,_)=>{if(x.button!==0)return;let{autoPanOnConnect:N,domNode:A,connectionMode:E,connectionRadius:T,lib:Y,onConnectStart:z,cancelConnection:V,nodeLookup:K,rfId:k,panBy:I,updateConnection:M}=y.getState(),D=_.type==="target",L=(q,j)=>{u(!1),f?.(q,n,_.type,j)},P=q=>c?.(n,q),F=(q,j)=>{u(!0),d?.(x,n,_.type),z?.(q,j)};us.onPointerDown(x.nativeEvent,{autoPanOnConnect:N,connectionMode:E,connectionRadius:T,domNode:A,handleId:_.id,nodeId:_.nodeId,nodeLookup:K,isTarget:D,edgeUpdaterType:_.type,lib:Y,flowId:k,cancelConnection:V,panBy:I,isValidConnection:(...q)=>y.getState().isValidConnection?.(...q)??!0,onConnect:P,onConnectStart:F,onConnectEnd:(...q)=>y.getState().onConnectEnd?.(...q),onReconnectEnd:L,updateConnection:M,getTransform:()=>y.getState().transform,getFromHandle:()=>y.getState().connection.fromHandle,dragThreshold:y.getState().connectionDragThreshold,handleDomNode:x.currentTarget})},b=x=>g(x,{nodeId:n.target,id:n.targetHandle??null,type:"target"}),v=x=>g(x,{nodeId:n.source,id:n.sourceHandle??null,type:"source"}),S=()=>m(!0),w=()=>m(!1);return(0,$.jsxs)($.Fragment,{children:[(e===!0||e==="source")&&(0,$.jsx)(cf,{position:a,centerX:o,centerY:r,radius:t,onMouseDown:b,onMouseEnter:S,onMouseOut:w,type:"source"}),(e===!0||e==="target")&&(0,$.jsx)(cf,{position:l,centerX:i,centerY:s,radius:t,onMouseDown:v,onMouseEnter:S,onMouseOut:w,type:"target"})]})}function _0({id:e,edgesFocusable:t,edgesReconnectable:n,elementsSelectable:o,onClick:r,onDoubleClick:i,onContextMenu:s,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:m,rfId:y,edgeTypes:g,noPanClassName:b,onError:v,disableKeyboardA11y:S}){let w=ge(Q=>Q.edgeLookup.get(e)),x=ge(Q=>Q.defaultEdgeOptions);w=x?{...x,...w}:w;let _=w.type||"default",N=g?.[_]||sf[_];N===void 0&&(v?.("011",et.error011(_)),_="default",N=g?.default||sf.default);let A=!!(w.focusable||t&&typeof w.focusable>"u"),E=typeof f<"u"&&(w.reconnectable||n&&typeof w.reconnectable>"u"),T=!!(w.selectable||o&&typeof w.selectable>"u"),Y=(0,O.useRef)(null),[z,V]=(0,O.useState)(!1),[K,k]=(0,O.useState)(!1),I=Se(),{zIndex:M=w.zIndex,sourceX:D,sourceY:L,targetX:P,targetY:F,sourcePosition:q,targetPosition:j}=ge((0,O.useCallback)(Q=>{let ne=Q.nodeLookup.get(w.source),le=Q.nodeLookup.get(w.target);if(!ne||!le)return af;let ue=ld({id:e,sourceNode:ne,targetNode:le,sourceHandle:w.sourceHandle||null,targetHandle:w.targetHandle||null,connectionMode:Q.connectionMode,onError:v}),me=id({selected:w.selected,zIndex:w.zIndex,sourceNode:ne,targetNode:le,elevateOnSelect:Q.elevateEdgesOnSelect,zIndexMode:Q.zIndexMode});return{...ue||af,zIndex:me}},[w.source,w.target,w.sourceHandle,w.targetHandle,w.selected,w.zIndex,v]),Ne),te=(0,O.useMemo)(()=>w.markerStart?`url('#${as(w.markerStart,y)}')`:void 0,[w.markerStart,y]),G=(0,O.useMemo)(()=>w.markerEnd?`url('#${as(w.markerEnd,y)}')`:void 0,[w.markerEnd,y]);if(w.hidden||D===null||L===null||P===null||F===null)return null;let re=Q=>{let{addSelectedEdges:ne,unselectNodesAndEdges:le,multiSelectionActive:ue}=I.getState();T&&(I.setState({nodesSelectionActive:!1}),w.selected&&ue?(le({nodes:[],edges:[w]}),Y.current?.blur()):ne([e])),r&&r(Q,w)},ae=i?Q=>{i(Q,{...w})}:void 0,oe=s?Q=>{s(Q,{...w})}:void 0,B=a?Q=>{a(Q,{...w})}:void 0,Z=l?Q=>{l(Q,{...w})}:void 0,ie=c?Q=>{c(Q,{...w})}:void 0,se=Q=>{if(!S&&ol.includes(Q.key)&&T){let{unselectNodesAndEdges:ne,addSelectedEdges:le}=I.getState();Q.key==="Escape"?(Y.current?.blur(),ne({edges:[w]})):le([e])}};return(0,$.jsx)("svg",{style:{zIndex:M},children:(0,$.jsxs)("g",{className:Ce(["react-flow__edge",`react-flow__edge-${_}`,w.className,b,{selected:w.selected,animated:w.animated,inactive:!T&&!r,updating:z,selectable:T}]),onClick:re,onDoubleClick:ae,onContextMenu:oe,onMouseEnter:B,onMouseMove:Z,onMouseLeave:ie,onKeyDown:A?se:void 0,tabIndex:A?0:void 0,role:w.ariaRole??(A?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":w.ariaLabel===null?void 0:w.ariaLabel||`Edge from ${w.source} to ${w.target}`,"aria-describedby":A?`${wf}-${y}`:void 0,ref:Y,...w.domAttributes,children:[!K&&(0,$.jsx)(N,{id:e,source:w.source,target:w.target,type:w.type,selected:w.selected,animated:w.animated,selectable:T,deletable:w.deletable??!0,label:w.label,labelStyle:w.labelStyle,labelShowBg:w.labelShowBg,labelBgStyle:w.labelBgStyle,labelBgPadding:w.labelBgPadding,labelBgBorderRadius:w.labelBgBorderRadius,sourceX:D,sourceY:L,targetX:P,targetY:F,sourcePosition:q,targetPosition:j,data:w.data,style:w.style,sourceHandleId:w.sourceHandle,targetHandleId:w.targetHandle,markerStart:te,markerEnd:G,pathOptions:"pathOptions"in w?w.pathOptions:void 0,interactionWidth:w.interactionWidth}),E&&(0,$.jsx)(N0,{edge:w,isReconnectable:E,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:m,sourceX:D,sourceY:L,targetX:P,targetY:F,sourcePosition:q,targetPosition:j,setUpdateHover:V,setReconnecting:k})]})})}var E0=(0,O.memo)(_0),C0=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function Yf({defaultMarkerColor:e,onlyRenderVisibleElements:t,rfId:n,edgeTypes:o,noPanClassName:r,onReconnect:i,onEdgeContextMenu:s,onEdgeMouseEnter:a,onEdgeMouseMove:l,onEdgeMouseLeave:c,onEdgeClick:d,reconnectRadius:f,onEdgeDoubleClick:u,onReconnectStart:m,onReconnectEnd:y,disableKeyboardA11y:g}){let{edgesFocusable:b,edgesReconnectable:v,elementsSelectable:S,onError:w}=ge(C0,Ne),x=d0(t);return(0,$.jsxs)("div",{className:"react-flow__edges",children:[(0,$.jsx)(g0,{defaultColor:e,rfId:n}),x.map(_=>(0,$.jsx)(E0,{id:_,edgesFocusable:b,edgesReconnectable:v,elementsSelectable:S,noPanClassName:r,onReconnect:i,onContextMenu:s,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,onClick:d,reconnectRadius:f,onDoubleClick:u,onReconnectStart:m,onReconnectEnd:y,rfId:n,onError:w,edgeTypes:o,disableKeyboardA11y:g},_))]})}Yf.displayName="EdgeRenderer";var M0=(0,O.memo)(Yf),uf=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function A0({children:e}){let t=Se(),n=(0,O.useRef)(null),[o]=(0,O.useState)(()=>t.getState().transform);return Sf(()=>{let r=null,i=()=>{let s=t.getState().transform;r&&s[0]===r[0]&&s[1]===r[1]&&s[2]===r[2]||(r=s,n.current&&(n.current.style.transform=uf(s)))};return i(),t.subscribe(i)},[t]),(0,$.jsx)("div",{ref:n,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:uf(o)},children:e})}function I0(e){let t=xr(),n=(0,O.useRef)(!1);(0,O.useEffect)(()=>{!n.current&&t.viewportInitialized&&e&&(setTimeout(()=>e(t),1),n.current=!0)},[e,t.viewportInitialized])}var T0=e=>e.panZoom?.syncViewport;function D0(e){let t=ge(T0),n=Se();return(0,O.useEffect)(()=>{e&&(t?.(e),n.setState({transform:[e.x,e.y,e.zoom]}))},[e,t]),null}function df(e){return e.connection.inProgress?{...e.connection,to:wo(e.connection.to,e.transform)}:{...e.connection}}function O0(e){return e?n=>{let o=df(n);return e(o)}:df}function P0(e){let t=O0(e);return ge(t,Ne)}var $0=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function L0({containerStyle:e,style:t,type:n,component:o}){let{nodesConnectable:r,width:i,height:s,isValid:a,inProgress:l}=ge($0,Ne);return!(i&&r&&l)?null:(0,$.jsx)("svg",{style:e,width:i,height:s,className:"react-flow__connectionline react-flow__container",children:(0,$.jsx)("g",{className:Ce(["react-flow__connection",gl(a)]),children:(0,$.jsx)(Wf,{style:t,type:n,CustomComponent:o,isValid:a})})})}var Wf=({style:e,type:t=Rt.Bezier,CustomComponent:n,isValid:o})=>{let{inProgress:r,from:i,fromNode:s,fromHandle:a,fromPosition:l,to:c,toNode:d,toHandle:f,toPosition:u,pointer:m}=P0();if(!r)return;if(n)return(0,$.jsx)(n,{connectionLineType:t,connectionLineStyle:e,fromNode:s,fromHandle:a,fromX:i.x,fromY:i.y,toX:c.x,toY:c.y,fromPosition:l,toPosition:u,connectionStatus:gl(o),toNode:d,toHandle:f,pointer:m});let y="",g={sourceX:i.x,sourceY:i.y,sourcePosition:l,targetX:c.x,targetY:c.y,targetPosition:u};switch(t){case Rt.Bezier:[y]=is(g);break;case Rt.SimpleBezier:[y]=Of(g);break;case Rt.Step:[y]=br({...g,borderRadius:0});break;case Rt.SmoothStep:[y]=br(g);break;default:[y]=ss(g)}return(0,$.jsx)("path",{d:y,fill:"none",className:"react-flow__connection-path",style:e})};Wf.displayName="ConnectionLine";var R0={};function ff(e=R0){let t=(0,O.useRef)(e),n=Se();(0,O.useEffect)(()=>{},[e])}function H0(){let e=Se(),t=(0,O.useRef)(!1);(0,O.useEffect)(()=>{},[])}function jf({nodeTypes:e,edgeTypes:t,onInit:n,onNodeClick:o,onEdgeClick:r,onNodeDoubleClick:i,onEdgeDoubleClick:s,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:d,onSelectionContextMenu:f,onSelectionStart:u,onSelectionEnd:m,connectionLineType:y,connectionLineStyle:g,connectionLineComponent:b,connectionLineContainerStyle:v,selectionKeyCode:S,selectionOnDrag:w,selectionMode:x,multiSelectionKeyCode:_,panActivationKeyCode:N,zoomActivationKeyCode:A,deleteKeyCode:E,onlyRenderVisibleElements:T,elementsSelectable:Y,defaultViewport:z,translateExtent:V,minZoom:K,maxZoom:k,preventScrolling:I,defaultMarkerColor:M,zoomOnScroll:D,zoomOnPinch:L,panOnScroll:P,panOnScrollSpeed:F,panOnScrollMode:q,zoomOnDoubleClick:j,panOnDrag:te,autoPanOnSelection:G,onPaneClick:re,onPaneMouseEnter:ae,onPaneMouseMove:oe,onPaneMouseLeave:B,onPaneScroll:Z,onPaneContextMenu:ie,paneClickDistance:se,nodeClickDistance:Q,onEdgeContextMenu:ne,onEdgeMouseEnter:le,onEdgeMouseMove:ue,onEdgeMouseLeave:me,reconnectRadius:Me,onReconnect:Xe,onReconnectStart:we,onReconnectEnd:tt,noDragClassName:nt,noWheelClassName:Gt,noPanClassName:kt,disableKeyboardA11y:St,nodeExtent:Ke,rfId:Ge,viewport:Ye,onViewportChange:Ht,nodesDraggable:Rn}){return ff(e),ff(t),H0(),I0(n),D0(Ye),(0,$.jsx)(t0,{onPaneClick:re,onPaneMouseEnter:ae,onPaneMouseMove:oe,onPaneMouseLeave:B,onPaneContextMenu:ie,onPaneScroll:Z,paneClickDistance:se,deleteKeyCode:E,selectionKeyCode:S,selectionOnDrag:w,selectionMode:x,onSelectionStart:u,onSelectionEnd:m,multiSelectionKeyCode:_,panActivationKeyCode:N,zoomActivationKeyCode:A,elementsSelectable:Y,zoomOnScroll:D,zoomOnPinch:L,zoomOnDoubleClick:j,panOnScroll:P,panOnScrollSpeed:F,panOnScrollMode:q,panOnDrag:te,autoPanOnSelection:G,defaultViewport:z,translateExtent:V,minZoom:K,maxZoom:k,onSelectionContextMenu:f,preventScrolling:I,noDragClassName:nt,noWheelClassName:Gt,noPanClassName:kt,disableKeyboardA11y:St,onViewportChange:Ht,isControlledViewport:!!Ye,children:(0,$.jsxs)(A0,{children:[(0,$.jsx)(M0,{edgeTypes:t,onEdgeClick:r,onEdgeDoubleClick:s,onReconnect:Xe,onReconnectStart:we,onReconnectEnd:tt,onlyRenderVisibleElements:T,onEdgeContextMenu:ne,onEdgeMouseEnter:le,onEdgeMouseMove:ue,onEdgeMouseLeave:me,reconnectRadius:Me,defaultMarkerColor:M,noPanClassName:kt,disableKeyboardA11y:St,rfId:Ge}),(0,$.jsx)(L0,{style:g,type:y,component:b,containerStyle:v}),(0,$.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,$.jsx)(u0,{nodeTypes:e,onNodeClick:o,onNodeDoubleClick:i,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:d,nodeClickDistance:Q,onlyRenderVisibleElements:T,noPanClassName:kt,noDragClassName:nt,disableKeyboardA11y:St,nodeExtent:Ke,rfId:Ge,nodesDraggable:Rn}),(0,$.jsx)("div",{className:"react-flow__viewport-portal"})]})})}jf.displayName="GraphView";var z0=(0,O.memo)(jf),B0=fl("React Flow","https://reactflow.dev/"),pf=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l=.5,maxZoom:c=2,nodeOrigin:d,nodeExtent:f,zIndexMode:u="basic"}={})=>{let m=new Map,y=new Map,g=new Map,b=new Map,v=o??t??[],S=n??e??[],w=d??[0,0],x=f??po;_l(g,b,v);let{nodesInitialized:_}=ls(S,m,y,{nodeOrigin:w,nodeExtent:x,zIndexMode:u}),N=[0,0,1];if(s&&r&&i){let A=ho(m,{filter:z=>!!((z.width||z.initialWidth)&&(z.height||z.initialHeight))}),{x:E,y:T,zoom:Y}=yr(A,r,i,l,c,a?.padding??.1);N=[E,T,Y]}return{rfId:"1",width:r??0,height:i??0,transform:N,nodes:S,nodesInitialized:_,nodeLookup:m,parentLookup:y,edges:v,edgeLookup:b,connectionLookup:g,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:n!==void 0,hasDefaultEdges:o!==void 0,panZoom:null,minZoom:l,maxZoom:c,translateExtent:po,nodeExtent:x,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:fn.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:w,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:s??!1,fitViewOptions:a,fitViewResolver:null,connection:{...il},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:B0,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:rl,zIndexMode:u,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},V0=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:d,nodeExtent:f,zIndexMode:u})=>Vd((m,y)=>{async function g(){let{nodeLookup:b,panZoom:v,fitViewOptions:S,fitViewResolver:w,width:x,height:_,minZoom:N,maxZoom:A}=y();v&&(await Ju({nodes:b,width:x,height:_,panZoom:v,minZoom:N,maxZoom:A},S),w?.resolve(!0),m({fitViewResolver:null}))}return{...pf({nodes:e,edges:t,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:d,nodeExtent:f,defaultNodes:n,defaultEdges:o,zIndexMode:u}),setNodes:b=>{let{nodeLookup:v,parentLookup:S,nodeOrigin:w,nodeExtent:x,elevateNodesOnSelect:_,fitViewQueued:N,zIndexMode:A,nodesSelectionActive:E}=y(),{nodesInitialized:T,hasSelectedNodes:Y}=ls(b,v,S,{nodeOrigin:w,nodeExtent:x,elevateNodesOnSelect:_,checkEquality:!0,zIndexMode:A}),z=E&&Y;N&&T?(g(),m({nodes:b,nodesInitialized:T,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:z})):m({nodes:b,nodesInitialized:T,nodesSelectionActive:z})},setEdges:b=>{let{connectionLookup:v,edgeLookup:S}=y();_l(v,S,b),m({edges:b})},setDefaultNodesAndEdges:(b,v)=>{if(b){let{setNodes:S}=y();S(b),m({hasDefaultNodes:!0})}if(v){let{setEdges:S}=y();S(v),m({hasDefaultEdges:!0})}},updateNodeInternals:b=>{let{triggerNodeChanges:v,nodeLookup:S,parentLookup:w,domNode:x,nodeOrigin:_,nodeExtent:N,debug:A,fitViewQueued:E,zIndexMode:T}=y(),{changes:Y,updatedInternals:z}=pd(b,S,w,x,_,N,T);z&&(dd(S,w,{nodeOrigin:_,nodeExtent:N,zIndexMode:T}),E?(g(),m({fitViewQueued:!1,fitViewOptions:void 0})):m({}),Y?.length>0&&(A&&console.log("React Flow: trigger node changes",Y),v?.(Y)))},updateNodePositions:(b,v=!1)=>{let S=[],w=[],{nodeLookup:x,triggerNodeChanges:_,connection:N,updateConnection:A,onNodesChangeMiddlewareMap:E}=y();for(let[T,Y]of b){let z=x.get(T),V=!!(z?.expandParent&&z?.parentId&&Y?.position),K={id:T,type:"position",position:V?{x:Math.max(0,Y.position.x),y:Math.max(0,Y.position.y)}:Y.position,dragging:v};if(z&&N.inProgress&&N.fromNode.id===z.id){let k=pn(z,N.fromHandle,ee.Left,!0);A({...N,from:k})}V&&z.parentId&&S.push({id:T,parentId:z.parentId,rect:{...Y.internals.positionAbsolute,width:Y.measured.width??0,height:Y.measured.height??0}}),w.push(K)}if(S.length>0){let{parentLookup:T,nodeOrigin:Y}=y(),z=cs(S,x,T,Y);w.push(...z)}for(let T of E.values())w=T(w);_(w)},triggerNodeChanges:b=>{let{onNodesChange:v,setNodes:S,nodes:w,hasDefaultNodes:x,debug:_}=y();if(b?.length){if(x){let N=vf(b,w);S(N)}_&&console.log("React Flow: trigger node changes",b),v?.(b)}},triggerEdgeChanges:b=>{let{onEdgesChange:v,setEdges:S,edges:w,hasDefaultEdges:x,debug:_}=y();if(b?.length){if(x){let N=xf(b,w);S(N)}_&&console.log("React Flow: trigger edge changes",b),v?.(b)}},addSelectedNodes:b=>{let{multiSelectionActive:v,edgeLookup:S,nodeLookup:w,triggerNodeChanges:x,triggerEdgeChanges:_}=y();if(v){let N=b.map(A=>Ln(A,!0));x(N);return}x(vo(w,new Set([...b]))),_(vo(S))},addSelectedEdges:b=>{let{multiSelectionActive:v,edgeLookup:S,nodeLookup:w,triggerNodeChanges:x,triggerEdgeChanges:_}=y();if(v){let N=b.map(A=>Ln(A,!0));_(N);return}_(vo(S,new Set([...b]))),x(vo(w,new Set))},unselectNodesAndEdges:({nodes:b,edges:v}={})=>{let{edges:S,nodes:w,nodeLookup:x,triggerNodeChanges:_,triggerEdgeChanges:N}=y(),A=b||w,E=v||S,T=[];for(let z of A)z.selected&&T.push(Ln(z.id,!1));let Y=[];for(let z of E)z.selected&&Y.push(Ln(z.id,!1));_(T),N(Y)},setMinZoom:b=>{let{panZoom:v,maxZoom:S}=y();v?.setScaleExtent([b,S]),m({minZoom:b})},setMaxZoom:b=>{let{panZoom:v,minZoom:S}=y();v?.setScaleExtent([S,b]),m({maxZoom:b})},setTranslateExtent:b=>{y().panZoom?.setTranslateExtent(b),m({translateExtent:b})},resetSelectedElements:()=>{let{edges:b,nodes:v,triggerNodeChanges:S,triggerEdgeChanges:w,elementsSelectable:x}=y();if(!x)return;let _=v.reduce((A,E)=>E.selected?[...A,Ln(E.id,!1)]:A,[]),N=b.reduce((A,E)=>E.selected?[...A,Ln(E.id,!1)]:A,[]);S(_),w(N)},setNodeExtent:b=>{let{nodes:v,nodeLookup:S,parentLookup:w,nodeOrigin:x,elevateNodesOnSelect:_,nodeExtent:N,zIndexMode:A}=y();b[0][0]===N[0][0]&&b[0][1]===N[0][1]&&b[1][0]===N[1][0]&&b[1][1]===N[1][1]||(ls(v,S,w,{nodeOrigin:x,nodeExtent:b,elevateNodesOnSelect:_,checkEquality:!1,zIndexMode:A}),m({nodeExtent:b}))},panBy:b=>{let{transform:v,width:S,height:w,panZoom:x,translateExtent:_}=y();return hd({delta:b,panZoom:x,transform:v,translateExtent:_,width:S,height:w})},setCenter:async(b,v,S)=>{let{width:w,height:x,maxZoom:_,panZoom:N}=y();if(!N)return!1;let A=typeof S?.zoom<"u"?S.zoom:_;return await N.setViewport({x:w/2-b*A,y:x/2-v*A,zoom:A},{duration:S?.duration,ease:S?.ease,interpolate:S?.interpolate}),!0},cancelConnection:()=>{m({connection:{...il}})},updateConnection:b=>{m({connection:b})},reset:()=>m({...pf()})}},Object.is);function Ol({initialNodes:e,initialEdges:t,defaultNodes:n,defaultEdges:o,initialWidth:r,initialHeight:i,initialMinZoom:s,initialMaxZoom:a,initialFitViewOptions:l,fitView:c,nodeOrigin:d,nodeExtent:f,zIndexMode:u,children:m}){let[y]=(0,O.useState)(()=>V0({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:c,minZoom:s,maxZoom:a,fitViewOptions:l,nodeOrigin:d,nodeExtent:f,zIndexMode:u}));return(0,$.jsx)(rb,{value:y,children:(0,$.jsx)(Cb,{children:(0,$.jsx)(Kb,{children:m})})})}function K0({children:e,nodes:t,edges:n,defaultNodes:o,defaultEdges:r,width:i,height:s,fitView:a,fitViewOptions:l,minZoom:c,maxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:m}){return(0,O.useContext)(gs)?(0,$.jsx)($.Fragment,{children:e}):(0,$.jsx)(Ol,{initialNodes:t,initialEdges:n,defaultNodes:o,defaultEdges:r,initialWidth:i,initialHeight:s,fitView:a,initialFitViewOptions:l,initialMinZoom:c,initialMaxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:m,children:e})}var F0={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function q0({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,className:r,nodeTypes:i,edgeTypes:s,onNodeClick:a,onEdgeClick:l,onInit:c,onMove:d,onMoveStart:f,onMoveEnd:u,onConnect:m,onConnectStart:y,onConnectEnd:g,onClickConnectStart:b,onClickConnectEnd:v,onNodeMouseEnter:S,onNodeMouseMove:w,onNodeMouseLeave:x,onNodeContextMenu:_,onNodeDoubleClick:N,onNodeDragStart:A,onNodeDrag:E,onNodeDragStop:T,onNodesDelete:Y,onEdgesDelete:z,onDelete:V,onSelectionChange:K,onSelectionDragStart:k,onSelectionDrag:I,onSelectionDragStop:M,onSelectionContextMenu:D,onSelectionStart:L,onSelectionEnd:P,onBeforeDelete:F,connectionMode:q,connectionLineType:j=Rt.Bezier,connectionLineStyle:te,connectionLineComponent:G,connectionLineContainerStyle:re,deleteKeyCode:ae="Backspace",selectionKeyCode:oe="Shift",selectionOnDrag:B=!1,selectionMode:Z=Dn.Full,panActivationKeyCode:ie="Space",multiSelectionKeyCode:se=yo()?"Meta":"Control",zoomActivationKeyCode:Q=yo()?"Meta":"Control",snapToGrid:ne,snapGrid:le,onlyRenderVisibleElements:ue=!1,selectNodesOnDrag:me,nodesDraggable:Me,autoPanOnNodeFocus:Xe,nodesConnectable:we,nodesFocusable:tt,nodeOrigin:nt=yf,edgesFocusable:Gt,edgesReconnectable:kt,elementsSelectable:St=!0,defaultViewport:Ke=wb,minZoom:Ge=.5,maxZoom:Ye=2,translateExtent:Ht=po,preventScrolling:Rn=!0,nodeExtent:Hn,defaultMarkerColor:ve="#b1b1b7",zoomOnScroll:zn=!0,zoomOnPinch:Sr=!0,panOnScroll:Nr=!1,panOnScrollSpeed:_s=.5,panOnScrollMode:ko=Ut.Free,zoomOnDoubleClick:De=!0,panOnDrag:ot=!0,onPaneClick:_r,onPaneMouseEnter:xe,onPaneMouseMove:So,onPaneMouseLeave:Er,onPaneScroll:No,onPaneContextMenu:Cr,paneClickDistance:_o=1,nodeClickDistance:Eo=0,children:Co,onReconnect:Mo,onReconnectStart:Ao,onReconnectEnd:Es,onEdgeContextMenu:Io,onEdgeDoubleClick:Cs,onEdgeMouseEnter:Nt,onEdgeMouseMove:gn,onEdgeMouseLeave:Mr,reconnectRadius:Ar=10,onNodesChange:Ir,onEdgesChange:Tr,noDragClassName:To="nodrag",noWheelClassName:ke="nowheel",noPanClassName:Do="nopan",fitView:wn,fitViewOptions:Oo,connectOnClick:yn,attributionPosition:_t,proOptions:Fe,defaultEdgeOptions:bn,elevateNodesOnSelect:He=!0,elevateEdgesOnSelect:Ae=!1,disableKeyboardA11y:Dr=!1,autoPanOnConnect:Ms,autoPanOnNodeDrag:As,autoPanOnSelection:Bn=!0,autoPanSpeed:Is,connectionRadius:Or,isValidConnection:Ts,onError:Re,style:W,id:Pr,nodeDragThreshold:Po,connectionDragThreshold:$r,viewport:Lr,onViewportChange:Rr,width:be,height:vn,colorMode:Vn="light",debug:Kn,onScroll:Hr,ariaLabelConfig:Zt,zIndexMode:de="basic",...Ds},Os){let Qt=Pr||"1",Jt=xb(Vn),Ps=(0,O.useCallback)(zr=>{zr.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),Hr?.(zr)},[Hr]);return(0,$.jsx)("div",{"data-testid":"rf__wrapper",...Ds,onScroll:Ps,style:{...W,...F0},ref:Os,className:Ce(["react-flow",r,Jt]),id:Pr,role:"application",children:(0,$.jsxs)(K0,{nodes:e,edges:t,width:be,height:vn,fitView:wn,fitViewOptions:Oo,minZoom:Ge,maxZoom:Ye,nodeOrigin:nt,nodeExtent:Hn,zIndexMode:de,children:[(0,$.jsx)(vb,{nodes:e,edges:t,defaultNodes:n,defaultEdges:o,onConnect:m,onConnectStart:y,onConnectEnd:g,onClickConnectStart:b,onClickConnectEnd:v,nodesDraggable:Me,autoPanOnNodeFocus:Xe,nodesConnectable:we,nodesFocusable:tt,edgesFocusable:Gt,edgesReconnectable:kt,elementsSelectable:St,elevateNodesOnSelect:He,elevateEdgesOnSelect:Ae,minZoom:Ge,maxZoom:Ye,nodeExtent:Hn,onNodesChange:Ir,onEdgesChange:Tr,snapToGrid:ne,snapGrid:le,connectionMode:q,translateExtent:Ht,connectOnClick:yn,defaultEdgeOptions:bn,fitView:wn,fitViewOptions:Oo,onNodesDelete:Y,onEdgesDelete:z,onDelete:V,onNodeDragStart:A,onNodeDrag:E,onNodeDragStop:T,onSelectionDrag:I,onSelectionDragStart:k,onSelectionDragStop:M,onMove:d,onMoveStart:f,onMoveEnd:u,noPanClassName:Do,nodeOrigin:nt,rfId:Qt,autoPanOnConnect:Ms,autoPanOnNodeDrag:As,autoPanSpeed:Is,onError:Re,connectionRadius:Or,isValidConnection:Ts,selectNodesOnDrag:me,nodeDragThreshold:Po,connectionDragThreshold:$r,onBeforeDelete:F,debug:Kn,ariaLabelConfig:Zt,zIndexMode:de}),(0,$.jsx)(z0,{onInit:c,onNodeClick:a,onEdgeClick:l,onNodeMouseEnter:S,onNodeMouseMove:w,onNodeMouseLeave:x,onNodeContextMenu:_,onNodeDoubleClick:N,nodeTypes:i,edgeTypes:s,connectionLineType:j,connectionLineStyle:te,connectionLineComponent:G,connectionLineContainerStyle:re,selectionKeyCode:oe,selectionOnDrag:B,selectionMode:Z,deleteKeyCode:ae,multiSelectionKeyCode:se,panActivationKeyCode:ie,zoomActivationKeyCode:Q,onlyRenderVisibleElements:ue,defaultViewport:Ke,translateExtent:Ht,minZoom:Ge,maxZoom:Ye,preventScrolling:Rn,zoomOnScroll:zn,zoomOnPinch:Sr,zoomOnDoubleClick:De,panOnScroll:Nr,panOnScrollSpeed:_s,panOnScrollMode:ko,panOnDrag:ot,autoPanOnSelection:Bn,onPaneClick:_r,onPaneMouseEnter:xe,onPaneMouseMove:So,onPaneMouseLeave:Er,onPaneScroll:No,onPaneContextMenu:Cr,paneClickDistance:_o,nodeClickDistance:Eo,onSelectionContextMenu:D,onSelectionStart:L,onSelectionEnd:P,onReconnect:Mo,onReconnectStart:Ao,onReconnectEnd:Es,onEdgeContextMenu:Io,onEdgeDoubleClick:Cs,onEdgeMouseEnter:Nt,onEdgeMouseMove:gn,onEdgeMouseLeave:Mr,reconnectRadius:Ar,defaultMarkerColor:ve,noDragClassName:To,noWheelClassName:ke,noPanClassName:Do,rfId:Qt,disableKeyboardA11y:Dr,nodeExtent:Hn,viewport:Lr,onViewportChange:Rr,nodesDraggable:Me}),(0,$.jsx)(gb,{onSelectionChange:K}),Co,(0,$.jsx)(db,{proOptions:Fe,position:_t}),(0,$.jsx)(ub,{rfId:Qt,disableKeyboardA11y:Dr})]})})}var Uf=kf(q0);function Xf(e){let[t,n]=(0,O.useState)(e),o=(0,O.useCallback)(r=>n(i=>vf(r,i)),[]);return[t,n,o]}function Gf(e){let[t,n]=(0,O.useState)(e),o=(0,O.useCallback)(r=>n(i=>xf(r,i)),[]);return[t,n,o]}var RE=et.error014();function Y0({dimensions:e,lineWidth:t,variant:n,className:o}){return(0,$.jsx)("path",{strokeWidth:t,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:Ce(["react-flow__background-pattern",n,o])})}function W0({radius:e,className:t}){return(0,$.jsx)("circle",{cx:e,cy:e,r:e,className:Ce(["react-flow__background-pattern","dots",t])})}var mn;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(mn||(mn={}));var j0={[mn.Dots]:1,[mn.Lines]:1,[mn.Cross]:6},U0=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function Zf({id:e,variant:t=mn.Dots,gap:n=20,size:o,lineWidth:r=1,offset:i=0,color:s,bgColor:a,style:l,className:c,patternClassName:d}){let f=(0,O.useRef)(null),{transform:u,patternId:m}=ge(U0,Ne),y=o||j0[t],g=t===mn.Dots,b=t===mn.Cross,v=Array.isArray(n)?n:[n,n],S=[v[0]*u[2]||1,v[1]*u[2]||1],w=y*u[2],x=Array.isArray(i)?i:[i,i],_=b?[w,w]:S,N=[x[0]*u[2]+_[0]/2,x[1]*u[2]+_[1]/2],A=`${m}${e||""}`;return(0,$.jsxs)("svg",{className:Ce(["react-flow__background",c]),style:{...l,...ys,"--xy-background-color-props":a,"--xy-background-pattern-color-props":s},ref:f,"data-testid":"rf__background",children:[(0,$.jsx)("pattern",{id:A,x:u[0]%S[0],y:u[1]%S[1],width:S[0],height:S[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${N[0]},-${N[1]})`,children:g?(0,$.jsx)(W0,{radius:w/2,className:d}):(0,$.jsx)(Y0,{dimensions:_,lineWidth:r,variant:t,className:d})}),(0,$.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${A})`})]})}Zf.displayName="Background";var Qf=(0,O.memo)(Zf);function X0(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,$.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function G0(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,$.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function Z0(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,$.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function Q0(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,$.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function J0(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,$.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function hs({children:e,className:t,...n}){return(0,$.jsx)("button",{type:"button",className:Ce(["react-flow__controls-button",t]),...n,children:e})}var ev=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function Jf({style:e,showZoom:t=!0,showFitView:n=!0,showInteractive:o=!0,fitViewOptions:r,onZoomIn:i,onZoomOut:s,onFitView:a,onInteractiveChange:l,className:c,children:d,position:f="bottom-left",orientation:u="vertical","aria-label":m}){let y=Se(),{isInteractive:g,minZoomReached:b,maxZoomReached:v,ariaLabelConfig:S}=ge(ev,Ne),{zoomIn:w,zoomOut:x,fitView:_}=xr(),N=()=>{w(),i?.()},A=()=>{x(),s?.()},E=()=>{_(r),a?.()},T=()=>{y.setState({nodesDraggable:!g,nodesConnectable:!g,elementsSelectable:!g}),l?.(!g)};return(0,$.jsxs)(ws,{className:Ce(["react-flow__controls",u==="horizontal"?"horizontal":"vertical",c]),position:f,style:e,"data-testid":"rf__controls","aria-label":m??S["controls.ariaLabel"],children:[t&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(hs,{onClick:N,className:"react-flow__controls-zoomin",title:S["controls.zoomIn.ariaLabel"],"aria-label":S["controls.zoomIn.ariaLabel"],disabled:v,children:(0,$.jsx)(X0,{})}),(0,$.jsx)(hs,{onClick:A,className:"react-flow__controls-zoomout",title:S["controls.zoomOut.ariaLabel"],"aria-label":S["controls.zoomOut.ariaLabel"],disabled:b,children:(0,$.jsx)(G0,{})})]}),n&&(0,$.jsx)(hs,{className:"react-flow__controls-fitview",onClick:E,title:S["controls.fitView.ariaLabel"],"aria-label":S["controls.fitView.ariaLabel"],children:(0,$.jsx)(Z0,{})}),o&&(0,$.jsx)(hs,{className:"react-flow__controls-interactive",onClick:T,title:S["controls.interactive.ariaLabel"],"aria-label":S["controls.interactive.ariaLabel"],children:g?(0,$.jsx)(J0,{}):(0,$.jsx)(Q0,{})}),d]})}Jf.displayName="Controls";var ep=(0,O.memo)(Jf);function tv({id:e,x:t,y:n,width:o,height:r,style:i,color:s,strokeColor:a,strokeWidth:l,className:c,borderRadius:d,shapeRendering:f,selected:u,onClick:m}){let{background:y,backgroundColor:g}=i||{},b=s||y||g;return(0,$.jsx)("rect",{className:Ce(["react-flow__minimap-node",{selected:u},c]),x:t,y:n,rx:d,ry:d,width:o,height:r,style:{fill:b,stroke:a,strokeWidth:l},shapeRendering:f,onClick:m?v=>m(v,e):void 0})}var nv=(0,O.memo)(tv),ov=e=>e.nodes.map(t=>t.id),Al=e=>e instanceof Function?e:()=>e;function rv({nodeStrokeColor:e,nodeColor:t,nodeClassName:n="",nodeBorderRadius:o=5,nodeStrokeWidth:r,nodeComponent:i=nv,onClick:s}){let a=ge(ov,Ne),l=Al(t),c=Al(e),d=Al(n),f=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,$.jsx)($.Fragment,{children:a.map(u=>(0,$.jsx)(sv,{id:u,nodeColorFunc:l,nodeStrokeColorFunc:c,nodeClassNameFunc:d,nodeBorderRadius:o,nodeStrokeWidth:r,NodeComponent:i,onClick:s,shapeRendering:f},u))})}function iv({id:e,nodeColorFunc:t,nodeStrokeColorFunc:n,nodeClassNameFunc:o,nodeBorderRadius:r,nodeStrokeWidth:i,shapeRendering:s,NodeComponent:a,onClick:l}){let{node:c,x:d,y:f,width:u,height:m}=ge(y=>{let g=y.nodeLookup.get(e);if(!g)return{node:void 0,x:0,y:0,width:0,height:0};let b=g.internals.userNode,{x:v,y:S}=g.internals.positionAbsolute,{width:w,height:x}=at(b);return{node:b,x:v,y:S,width:w,height:x}},Ne);return!c||c.hidden||!pl(c)?null:(0,$.jsx)(a,{x:d,y:f,width:u,height:m,style:c.style,selected:!!c.selected,className:o(c),color:t(c),borderRadius:r,strokeColor:n(c),strokeWidth:i,shapeRendering:s,onClick:l,id:c.id})}var sv=(0,O.memo)(iv),av=(0,O.memo)(rv),lv=200,cv=150,uv=e=>!e.hidden,dv=e=>{let t={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},n=!1;for(let o of e.nodeLookup.values())if(!o.hidden){n=!0;break}return{viewBB:t,boundingRect:n?ul(ho(e.nodeLookup,{filter:uv}),t):t,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},hf=(e,t)=>e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height,fv=(e,t)=>hf(e.viewBB,t.viewBB)&&hf(e.boundingRect,t.boundingRect)&&e.rfId===t.rfId&&e.panZoom===t.panZoom&&e.translateExtent===t.translateExtent&&e.flowWidth===t.flowWidth&&e.flowHeight===t.flowHeight&&e.ariaLabelConfig===t.ariaLabelConfig,pv="react-flow__minimap-desc";function tp({style:e,className:t,nodeStrokeColor:n,nodeColor:o,nodeClassName:r="",nodeBorderRadius:i=5,nodeStrokeWidth:s,nodeComponent:a,bgColor:l,maskColor:c,maskStrokeColor:d,maskStrokeWidth:f,position:u="bottom-right",onClick:m,onNodeClick:y,pannable:g=!1,zoomable:b=!1,ariaLabel:v,inversePan:S,zoomStep:w=1,offsetScale:x=5}){let _=Se(),N=(0,O.useRef)(null),{boundingRect:A,panZoom:E,viewBB:T,rfId:Y,translateExtent:z,flowWidth:V,flowHeight:K,ariaLabelConfig:k}=ge(dv,fv),I=e?.width??lv,M=e?.height??cv,D=A.width/I,L=A.height/M,P=Math.max(D,L),F=P*I,q=P*M,j=x*P,te=A.x-(F-A.width)/2-j,G=A.y-(q-A.height)/2-j,re=F+j*2,ae=q+j*2,oe=`${pv}-${Y}`,B=(0,O.useRef)(0),Z=(0,O.useRef)();B.current=P,(0,O.useEffect)(()=>{let le=_.getState().panZoom;if(N.current&&le)return Z.current=xd({domNode:N.current,panZoom:le,getTransform:()=>_.getState().transform,getViewScale:()=>B.current}),()=>{Z.current?.destroy()}},[E]),(0,O.useEffect)(()=>{Z.current?.update({translateExtent:z,width:V,height:K,inversePan:S,pannable:g,zoomStep:w,zoomable:b})},[g,b,S,w,z,V,K]);let ie=m?le=>{let[ue,me]=Z.current?.pointer(le)||[0,0];m(le,{x:ue,y:me})}:void 0,se=(0,O.useCallback)((le,ue)=>{let me=_.getState().nodeLookup.get(ue).internals.userNode;y?.(le,me)},[y]),Q=y?se:void 0,ne=v??k["minimap.ariaLabel"];return(0,$.jsx)(ws,{position:u,style:{...e,"--xy-minimap-background-color-props":typeof l=="string"?l:void 0,"--xy-minimap-mask-background-color-props":typeof c=="string"?c:void 0,"--xy-minimap-mask-stroke-color-props":typeof d=="string"?d:void 0,"--xy-minimap-mask-stroke-width-props":typeof f=="number"?f*P:void 0,"--xy-minimap-node-background-color-props":typeof o=="string"?o:void 0,"--xy-minimap-node-stroke-color-props":typeof n=="string"?n:void 0,"--xy-minimap-node-stroke-width-props":typeof s=="number"?s:void 0},className:Ce(["react-flow__minimap",t]),"data-testid":"rf__minimap",children:(0,$.jsxs)("svg",{width:I,height:M,viewBox:`${te} ${G} ${re} ${ae}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":oe,ref:N,onClick:ie,children:[ne&&(0,$.jsx)("title",{id:oe,children:ne}),(0,$.jsx)(av,{onClick:Q,nodeColor:o,nodeStrokeColor:n,nodeBorderRadius:i,nodeClassName:r,nodeStrokeWidth:s,nodeComponent:a}),(0,$.jsx)("path",{className:"react-flow__minimap-mask",d:`M${te-j},${G-j}h${re+j*2}v${ae+j*2}h${-re-j*2}z
        M${T.x},${T.y}h${T.width}v${T.height}h${-T.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}tp.displayName="MiniMap";var HE=(0,O.memo)(tp),hv=e=>t=>e?`${Math.max(1/t.transform[2],1)}`:void 0,mv={[hn.Line]:"right",[hn.Handle]:"bottom-right"};function gv({nodeId:e,position:t,variant:n=hn.Handle,className:o,style:r=void 0,children:i,color:s,minWidth:a=10,minHeight:l=10,maxWidth:c=Number.MAX_VALUE,maxHeight:d=Number.MAX_VALUE,keepAspectRatio:f=!1,resizeDirection:u,autoScale:m=!0,shouldResize:y,onResizeStart:g,onResize:b,onResizeEnd:v}){let S=Cf(),w=typeof e=="string"?e:S,x=Se(),_=(0,O.useRef)(null),N=n===hn.Handle,A=ge((0,O.useCallback)(hv(N&&m),[N,m]),Ne),E=(0,O.useRef)(null),T=t??mv[n];(0,O.useEffect)(()=>{if(!(!_.current||!w))return E.current||(E.current=Ed({domNode:_.current,nodeId:w,getStoreItems:()=>{let{nodeLookup:z,transform:V,snapGrid:K,snapToGrid:k,nodeOrigin:I,domNode:M}=x.getState();return{nodeLookup:z,transform:V,snapGrid:K,snapToGrid:k,nodeOrigin:I,paneDomNode:M}},onChange:(z,V)=>{let{triggerNodeChanges:K,nodeLookup:k,parentLookup:I,nodeOrigin:M}=x.getState(),D=[],L={x:z.x,y:z.y},P=k.get(w);if(P&&P.expandParent&&P.parentId){let F=P.origin??M,q=z.width??P.measured.width??0,j=z.height??P.measured.height??0,te={id:P.id,parentId:P.parentId,rect:{width:q,height:j,...hl({x:z.x??P.position.x,y:z.y??P.position.y},{width:q,height:j},P.parentId,k,F)}},G=cs([te],k,I,M);D.push(...G),L.x=z.x?Math.max(F[0]*q,z.x):void 0,L.y=z.y?Math.max(F[1]*j,z.y):void 0}if(L.x!==void 0&&L.y!==void 0){let F={id:w,type:"position",position:{...L}};D.push(F)}if(z.width!==void 0&&z.height!==void 0){let q={id:w,type:"dimensions",resizing:!0,setAttributes:u?u==="horizontal"?"width":"height":!0,dimensions:{width:z.width,height:z.height}};D.push(q)}for(let F of V){let q={...F,type:"position"};D.push(q)}K(D)},onEnd:({width:z,height:V})=>{let K={id:w,type:"dimensions",resizing:!1,dimensions:{width:z,height:V}};x.getState().triggerNodeChanges([K])}})),E.current.update({controlPosition:T,boundaries:{minWidth:a,minHeight:l,maxWidth:c,maxHeight:d},keepAspectRatio:f,resizeDirection:u,onResizeStart:g,onResize:b,onResizeEnd:v,shouldResize:y}),()=>{E.current?.destroy()}},[T,a,l,c,d,f,g,b,v,y]);let Y=T.split("-");return(0,$.jsx)("div",{className:Ce(["react-flow__resize-control","nodrag",...Y,n,o]),ref:_,style:{...r,scale:A,...s&&{[N?"backgroundColor":"borderColor"]:s}},children:i})}var zE=(0,O.memo)(gv);var np=`/* this gets exported as style.css and can be used for the default theming */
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
`;var op=`/* DSH Workflow Canvas \u2014 client styles. Colors come from DSH theme tokens (--dsw-alias-*). */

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
`;var rp=["start","end","answer","llm","template-transform","if-else","variable-assigner","code","http","agent","knowledge-retrieval"],ip=["equals","notEquals","contains","notContains","startsWith","endsWith","isEmpty","isNotEmpty","gt","lt","gte","lte"],sp=["GET","POST","PUT","PATCH","DELETE","HEAD"],bv="0.2.0";function ap(){return{version:bv,kind:"app",app:{mode:"workflow",name:"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:[{id:"start_1",type:"start",position:{x:70,y:190},data:{kind:"start",title:"\u5F00\u59CB",input:"\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E Dify \u4E0E DSH \u7684\u5173\u7CFB\u3002"}},{id:"llm_1",type:"llm",position:{x:390,y:170},data:{kind:"llm",title:"LLM",systemPrompt:"\u4F60\u662F\u4E00\u540D\u4E25\u8C28\u3001\u7B80\u6D01\u7684\u6280\u672F\u52A9\u624B\u3002",prompt:"\u8BF7\u56DE\u7B54\uFF1A{{input}}"}},{id:"end_1",type:"end",position:{x:720,y:190},data:{kind:"end",title:"\u7ED3\u675F"}}],edges:[{id:"edge-start-llm",source:"start_1",target:"llm_1",sourceHandle:"out",targetHandle:"in"},{id:"edge-llm-end",source:"llm_1",target:"end_1",sourceHandle:"out",targetHandle:"in"}]}}}}var h=require("react/jsx-runtime"),kr="workflowCanvas",Pl="workflow-canvas",lp="application/workflow-canvas-node",dp=(0,H.createContext)({}),$l={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"\u4FDD\u5B58","toolbar.run":"\u8FD0\u884C","toolbar.stop":"\u505C\u6B62","toolbar.monitor":"\u76D1\u63A7","toolbar.knowledge":"\u77E5\u8BC6\u5E93","toolbar.reload":"\u91CD\u65B0\u52A0\u8F7D","toolbar.untitled":"\u65B0\u5DE5\u4F5C\u6D41","toolbar.dirty":"\u672A\u4FDD\u5B58","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.default":"\u9ED8\u8BA4\u6A21\u677F","toolbar.apps":"\u5DE5\u4F5C\u6D41","toolbar.new":"\u65B0\u5EFA","toolbar.duplicate":"\u590D\u5236","toolbar.duplicateConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u5C06\u590D\u5236\u5DF2\u4FDD\u5B58\u7248\u672C\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F","toolbar.delete":"\u5220\u9664","toolbar.undo":"\u64A4\u9500","toolbar.redo":"\u91CD\u505A","toolbar.deleteConfirm":"\u786E\u5B9A\u5220\u9664\u5F53\u524D\u5DE5\u4F5C\u6D41\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","toolbar.switchConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u5207\u6362\u5DE5\u4F5C\u6D41\uFF1F","toolbar.import":"\u5BFC\u5165 DSL","toolbar.export":"\u5BFC\u51FA DSL","toolbar.importConfirm":"\u5BFC\u5165 Dify DSL \u4F1A\u66FF\u6362\u5F53\u524D\u753B\u5E03\u5185\u5BB9\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5C06\u4E22\u5931\u3002","toolbar.imported":"\u5DF2\u5BFC\u5165 Dify DSL\uFF08\u5C1A\u672A\u4FDD\u5B58\uFF09","toolbar.exported":"\u5DF2\u5BFC\u51FA Dify DSL","toolbar.loading":"\u52A0\u8F7D\u4E2D\u2026","palette.title":"\u8282\u70B9","palette.start":"\u5F00\u59CB","palette.llm":"LLM","palette.agent":"Agent","palette.end":"\u7ED3\u675F","palette.answer":"\u56DE\u7B54","palette.startDesc":"\u5DE5\u4F5C\u6D41\u5165\u53E3\u4E0E\u7528\u6237\u8F93\u5165","palette.llmDesc":"\u8C03\u7528 DSH \u6A21\u578B","palette.endDesc":"\u8F93\u51FA\u6700\u7EC8\u7ED3\u679C","palette.answerDesc":"\u7EC8\u7AEF\u8F93\u51FA\u56DE\u7B54\u6587\u672C\uFF08Chatflow \u98CE\u683C\uFF09","palette.hint":"\u70B9\u51FB\u6216\u62D6\u62FD\u8282\u70B9\u5230\u753B\u5E03\uFF0C\u62D6\u62FD\u5706\u70B9\u8FDE\u7EBF\u3002\u9009\u4E2D\u8282\u70B9\u540E\u5728\u53F3\u4FA7\u7F16\u8F91\u3002","palette.clickHint":"\u70B9\u51FB\u6DFB\u52A0\u6216\u62D6\u62FD\u5230\u753B\u5E03","inspector.title":"\u8282\u70B9\u5C5E\u6027","inspector.empty":"\u9009\u62E9\u753B\u5E03\u4E0A\u7684\u8282\u70B9\u4EE5\u7F16\u8F91\u5C5E\u6027\u3002\u4E5F\u53EF\u4EE5\u7528 Backspace / Delete \u5220\u9664\u9009\u4E2D\u7684\u8282\u70B9\u6216\u8FDE\u7EBF\u3002","inspector.titleField":"\u8282\u70B9\u540D\u79F0","inspector.input":"\u7528\u6237\u8F93\u5165","inspector.systemPrompt":"System Prompt\uFF08\u53EF\u9009\uFF09","inspector.prompt":"Prompt \u6A21\u677F","inspector.promptHint":"\u4F7F\u7528 {{input}} \u5F15\u7528\u4E0A\u6E38\u8F93\u51FA\u7684\u6587\u672C\u3002","inspector.model":"\u6A21\u578B","inspector.modelDefault":"DSH \u9ED8\u8BA4\u6A21\u578B","inspector.modelNone":"\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u6A21\u578B","inspector.endHint":"\u300C\u7ED3\u675F\u300D\u8282\u70B9\u4F1A\u628A\u4E0A\u6E38\u8F93\u51FA\u4F5C\u4E3A\u6700\u7EC8\u7ED3\u679C\u3002","inspector.answer":"\u56DE\u7B54\u5185\u5BB9","inspector.answerHint":"\u652F\u6301\u53D8\u91CF\uFF08\u5982 {{input}}\u3001{{#nodes.<id>.text#}}\uFF09\uFF1B\u300C\u56DE\u7B54\u300D\u662F\u7EC8\u7AEF\u8282\u70B9\uFF0C\u6CA1\u6709\u51FA\u7EBF\uFF1B\u53EF\u540C\u65F6\u5B58\u5728\u591A\u4E2A\u56DE\u7B54\u5206\u652F\u3002","inspector.delete":"\u5220\u9664\u8282\u70B9","inspector.runTo":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","inspector.runToHint":"\u4ECE\u300C\u5F00\u59CB\u300D\u6CBF\u5F53\u524D\u6709\u6548\u8DEF\u5F84\u6267\u884C\u5230\u672C\u8282\u70B9\uFF1B\u4E0D\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E5F\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","inspector.runSingle":"\u4EC5\u8FD0\u884C\u8282\u70B9","inspector.runSingleHint":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF0C\u4E0D\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF1B\u624B\u52A8\u63D0\u4F9B\u8F93\u5165\uFF0C\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","run.title":"\u8FD0\u884C\u7ED3\u679C","run.hint":"\u70B9\u51FB\u300C\u8FD0\u884C\u300D\u6267\u884C\u5DE5\u4F5C\u6D41\u3002","run.empty":"\uFF08\u6A21\u578B\u8FD4\u56DE\u4E3A\u7A7A\uFF09","run.clear":"\u6E05\u7A7A","run.history":"\u5386\u53F2","run.historyTitle":"\u8FD0\u884C\u5386\u53F2","run.historyView":"\u5386\u53F2\u8BB0\u5F55","run.historySuccess":"\u6210\u529F","run.historyFailed":"\u5931\u8D25","run.historyEmpty":"\u6682\u65E0\u8FD0\u884C\u5386\u53F2","run.historyStream":"\u6D41\u5F0F","run.clearHistory":"\u6E05\u7A7A\u5386\u53F2","run.clearHistoryConfirm":"\u786E\u5B9A\u6E05\u7A7A\u5F53\u524D\u5DE5\u4F5C\u6D41\u7684\u5168\u90E8\u8FD0\u884C\u5386\u53F2\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","run.backToResult":"\u8FD4\u56DE\u8FD0\u884C\u7ED3\u679C","run.previewOutput":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","run.previewHint":"\u4EC5\u6267\u884C\u5230\u8BE5\u8282\u70B9\uFF08\u672A\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","run.singleOutput":"\u4EC5\u8FD0\u884C\u8282\u70B9","run.singleHint":"\u4EC5\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF08\u672A\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","single.title":"\u4EC5\u8FD0\u884C\u8282\u70B9","single.desc":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF1B\u4E0D\u4F1A\u8FD0\u884C\u4E0A\u6E38\u6216\u4E0B\u6E38\u8282\u70B9\u3002","single.input":"\u8F93\u5165\uFF08\u4F5C\u4E3A\u8BE5\u8282\u70B9\u7684 input\uFF09","single.note":"\u4E0A\u6E38\u8282\u70B9\u8F93\u51FA\u4E0E\u53D8\u91CF\u4E0A\u4E0B\u6587\u4E3A\u7A7A\uFF1B\u5F15\u7528\u4E0A\u6E38\u8282\u70B9\u6216\u53D8\u91CF\u7684\u6A21\u677F\u53EF\u80FD\u62A5\u9519\u3002","single.run":"\u8FD0\u884C","single.cancel":"\u53D6\u6D88","run.stop":"\u505C\u6B62\u8FD0\u884C","run.cancelled":"\u8FD0\u884C\u5DF2\u53D6\u6D88","monitor.title":"\u8FD0\u884C\u76D1\u63A7","monitor.subtitle":"\u57FA\u4E8E\u4FDD\u7559\u7684\u8FD0\u884C\u5386\u53F2","monitor.retention":"\u6BCF\u5DE5\u4F5C\u6D41\u4FDD\u7559\u6700\u8FD1 20 \u6B21\u8FD0\u884C","monitor.refresh":"\u5237\u65B0","monitor.close":"\u5173\u95ED","monitor.loading":"\u6B63\u5728\u52A0\u8F7D\u76D1\u63A7\u6570\u636E\u2026","monitor.error":"\u76D1\u63A7\u6570\u636E\u52A0\u8F7D\u5931\u8D25","monitor.empty":"\u6682\u65E0\u8FD0\u884C\u6570\u636E","monitor.totalRuns":"\u603B\u8FD0\u884C\u6B21\u6570","monitor.successRate":"\u6210\u529F\u7387","monitor.avgDuration":"\u5E73\u5747\u8017\u65F6","monitor.totalTokens":"Token \u603B\u91CF","monitor.success":"\u6210\u529F","monitor.failed":"\u5931\u8D25","monitor.cancelled":"\u5DF2\u53D6\u6D88","monitor.appsWithRuns":"\u6709\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41","monitor.totalDuration":"\u603B\u8017\u65F6","monitor.inputTokens":"\u8F93\u5165","monitor.outputTokens":"\u8F93\u51FA","monitor.byWorkflow":"\u6309\u5DE5\u4F5C\u6D41","monitor.recentRuns":"\u6700\u8FD1\u8FD0\u884C","monitor.appColumn":"\u5DE5\u4F5C\u6D41","monitor.runs":"\u8FD0\u884C","monitor.rate":"\u6210\u529F\u7387","monitor.avg":"\u5E73\u5747\u8017\u65F6","monitor.tokens":"Token","monitor.lastRun":"\u6700\u8FD1\u8FD0\u884C","kb.title":"\u77E5\u8BC6\u5E93","kb.subtitle":"\u672C\u5730\u6587\u6863 \xB7 \u5206\u5757 \xB7 BM25 \u8BCD\u6CD5\u68C0\u7D22\uFF08v1\uFF09","kb.refresh":"\u5237\u65B0","kb.close":"\u5173\u95ED","kb.name":"\u540D\u79F0","kb.description":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","kb.create":"\u65B0\u5EFA\u77E5\u8BC6\u5E93","kb.empty":"\u8FD8\u6CA1\u6709\u77E5\u8BC6\u5E93\uFF0C\u5148\u521B\u5EFA\u4E00\u4E2A\u3002","kb.selectHint":"\u9009\u62E9\u5DE6\u4FA7\u7684\u77E5\u8BC6\u5E93\u67E5\u770B\u6587\u6863\u4E0E\u68C0\u7D22\u6D4B\u8BD5\u3002","kb.documents":"\u6587\u6863","kb.addDoc":"\u6DFB\u52A0\u6587\u6863","kb.docTitle":"\u6587\u6863\u6807\u9898\uFF08\u53EF\u9009\uFF09","kb.docText":"\u6587\u6863\u5185\u5BB9\uFF08\u7EAF\u6587\u672C\uFF09","kb.docTitlePlaceholder":"\u4F8B\u5982\uFF1A\u4EA7\u54C1\u8BF4\u660E","kb.docTextPlaceholder":"\u7C98\u8D34\u8981\u5165\u5E93\u7684\u7EAF\u6587\u672C\u5185\u5BB9\u2026","kb.docAdd":"\u6DFB\u52A0\u6587\u6863","kb.docDelete":"\u5220\u9664","kb.docDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u6587\u6863\uFF1F","kb.kbDelete":"\u5220\u9664\u77E5\u8BC6\u5E93","kb.kbDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u77E5\u8BC6\u5E93\u53CA\u5176\u5168\u90E8\u6587\u6863\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","kb.chunks":"\u5757","kb.noDocs":"\u6682\u65E0\u6587\u6863","kb.testTitle":"\u68C0\u7D22\u6D4B\u8BD5","kb.query":"\u67E5\u8BE2","kb.queryPlaceholder":"\u8F93\u5165\u8981\u68C0\u7D22\u7684\u95EE\u9898\u6216\u5173\u952E\u8BCD\u2026","kb.topK":"Top K","kb.search":"\u68C0\u7D22","kb.searching":"\u68C0\u7D22\u4E2D\u2026","kb.noHits":"\u6CA1\u6709\u547D\u4E2D\u7ED3\u679C","kb.score":"\u5F97\u5206","kb.totalChunks":"\u603B\u5757\u6570","kb.loading":"\u52A0\u8F7D\u4E2D\u2026","kb.nameRequired":"\u8BF7\u8F93\u5165\u77E5\u8BC6\u5E93\u540D\u79F0","kb.textRequired":"\u8BF7\u8F93\u5165\u6587\u6863\u5185\u5BB9","kb.queryRequired":"\u8BF7\u8F93\u5165\u67E5\u8BE2\u5185\u5BB9","kb.pickFile":"\u8BFB\u53D6\u6587\u672C\u6587\u4EF6","kb.pickFileHint":"\u652F\u6301 .txt / .md / .json / .csv / .log\uFF08\u2264300,000 \u5B57\u7B26\uFF09","kb.fileEmpty":"\u6587\u4EF6\u5185\u5BB9\u4E3A\u7A7A","kb.fileTooLarge":"\u6587\u4EF6\u8D85\u8FC7 300,000 \u5B57\u7B26\u4E0A\u9650","kb.fileReadFailed":"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25","run.step":"\u8282\u70B9","run.output":"\u6700\u7EC8\u8F93\u51FA","run.live":"\u5B9E\u65F6\u8F93\u51FA","run.liveWaiting":"\u7B49\u5F85\u6A21\u578B\u8F93\u51FA\u2026","run.nodeRunning":"\u6267\u884C\u4E2D\u2026","run.nodeDone":"\u5B8C\u6210","run.defaultInput":"\u8BF7\u8F93\u5165\u8981\u5904\u7406\u7684\u5185\u5BB9","run.confirmReload":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u91CD\u65B0\u52A0\u8F7D\uFF1F","status.loading":"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u2026","status.saved":"\u5DF2\u4FDD\u5B58","status.running":"\u6B63\u5728\u8FD0\u884C\u2026","status.runningTo":"\u6B63\u5728\u8FD0\u884C\u5230\u8282\u70B9","status.runningSingle":"\u6B63\u5728\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.done":"\u8FD0\u884C\u5B8C\u6210","status.ranTo":"\u5DF2\u8FD0\u884C\u5230\u8282\u70B9","status.ranSingle":"\u5DF2\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.dirty":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","palette.section.basic":"\u57FA\u7840","palette.section.model":"\u6A21\u578B","palette.section.logic":"\u903B\u8F91\u4E0E\u6570\u636E","palette.template":"\u6A21\u677F","palette.templateDesc":"\u62FC\u88C5\u6587\u672C\u4E0E\u53D8\u91CF","palette.ifElse":"\u6761\u4EF6\u5206\u652F","palette.ifElseDesc":"\u6309\u6761\u4EF6\u8D70 true / false \u5206\u652F","palette.assigner":"\u53D8\u91CF\u8D4B\u503C","palette.assignerDesc":"\u5199\u5165\u5DE5\u4F5C\u6D41\u53D8\u91CF\u4F9B\u4E0B\u6E38\u5F15\u7528","inspector.nodeId":"\u8282\u70B9 ID","inspector.template":"\u6A21\u677F","inspector.templateHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.text#}}\u3001{{#vars.<name>#}}\u3002","inspector.varHint":"\u53D8\u91CF\u5199\u6CD5\uFF1A{{input}} \u4E3A\u4E0A\u6E38\u8F93\u51FA\uFF1B{{#nodes.<id>.text#}} \u5F15\u7528\u8282\u70B9\u8F93\u51FA\uFF1B{{#vars.<name>#}} \u5F15\u7528\u53D8\u91CF\u3002","inspector.ifElseHint":"\u6761\u4EF6\u6210\u7ACB\u8D70 true \u51FA\u53E3\uFF0C\u5426\u5219\u8D70 false \u51FA\u53E3\u3002","inspector.logic":"\u6761\u4EF6\u7EC4\u5408","inspector.logicAnd":"\u5168\u90E8\u6EE1\u8DB3\uFF08AND\uFF09","inspector.logicOr":"\u4EFB\u4E00\u6EE1\u8DB3\uFF08OR\uFF09","inspector.condition":"\u6761\u4EF6","inspector.conditionLeft":"\u5DE6\u503C","inspector.conditionOperator":"\u6BD4\u8F83","inspector.conditionRight":"\u53F3\u503C","inspector.addCondition":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.remove":"\u5220\u9664","inspector.assignments":"\u53D8\u91CF\u8D4B\u503C","inspector.assignmentName":"\u53D8\u91CF\u540D","inspector.assignmentValue":"\u503C","inspector.addAssignment":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.assignerHint":"\u6309\u987A\u5E8F\u8D4B\u503C\uFF0C\u4E0B\u6E38\u53EF\u7528 {{#vars.<name>#}} \u8BFB\u53D6\u3002","operator.equals":"\u7B49\u4E8E","operator.notEquals":"\u4E0D\u7B49\u4E8E","operator.contains":"\u5305\u542B","operator.notContains":"\u4E0D\u5305\u542B","operator.startsWith":"\u5F00\u5934\u662F","operator.endsWith":"\u7ED3\u5C3E\u662F","operator.isEmpty":"\u4E3A\u7A7A","operator.isNotEmpty":"\u4E0D\u4E3A\u7A7A","operator.gt":"\u5927\u4E8E\uFF08\u6570\u5B57\uFF09","operator.lt":"\u5C0F\u4E8E\uFF08\u6570\u5B57\uFF09","operator.gte":"\u5927\u4E8E\u7B49\u4E8E","operator.lte":"\u5C0F\u4E8E\u7B49\u4E8E","run.variables":"\u53D8\u91CF","run.branchTrue":"true \u5206\u652F","run.branchFalse":"false \u5206\u652F","palette.section.code":"\u4EE3\u7801\u4E0E\u7F51\u7EDC","palette.code":"\u4EE3\u7801","palette.codeDesc":"\u8FD0\u884C Python / JavaScript \u7247\u6BB5","palette.http":"HTTP","palette.httpDesc":"\u53D1\u8D77\u53D7\u63A7 HTTP \u8BF7\u6C42","palette.agentDesc":"\u8FD0\u884C\u771F\u5B9E DSH Agent\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09","palette.section.knowledge":"\u77E5\u8BC6\u5E93","palette.knowledge":"\u77E5\u8BC6\u68C0\u7D22","palette.knowledgeDesc":"\u4ECE\u672C\u5730\u77E5\u8BC6\u5E93\u68C0\u7D22\u76F8\u5173\u6587\u6863\u5757","inspector.language":"\u8BED\u8A00","inspector.code":"\u4EE3\u7801","inspector.codeHint":"\u5B9A\u4E49 main(inputs) \u5E76\u8FD4\u56DE JSON \u53EF\u5E8F\u5217\u5316\u5BF9\u8C61\uFF1Binputs \u542B input\uFF08\u4E0A\u6E38\u6587\u672C\uFF09\u3001vars\uFF08\u5DE5\u4F5C\u6D41\u53D8\u91CF\uFF09\u3001nodes\uFF08\u5DF2\u6267\u884C\u8282\u70B9\u8F93\u51FA\uFF09\u3002","inspector.method":"\u65B9\u6CD5","inspector.url":"URL","inspector.headers":"Request Headers","inspector.headerName":"Header \u540D","inspector.headerValue":"\u503C","inspector.addHeader":"+ \u6DFB\u52A0 Header","inspector.body":"\u8BF7\u6C42\u4F53","inspector.timeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.httpHint":"URL / Header / Body \u652F\u6301\u53D8\u91CF\uFF1B\u4E0D\u8DDF\u968F\u91CD\u5B9A\u5411\uFF1B\u7981\u6B62\u8BBF\u95EE\u672C\u673A\u4E0E\u5185\u7F51\u5730\u5740\u3002","inspector.modelDefaultOption":"DSH \u9ED8\u8BA4\u6A21\u578B\uFF08\u8DDF\u968F\u8BBE\u7F6E\uFF09","inspector.modelOverrideHint":"\u7559\u7A7A\u5219\u4F7F\u7528 DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u9009\u62E9\u8282\u70B9\u7EA7\u6A21\u578B\u8986\u76D6\uFF0C\u5E76\u8BBE\u7F6E\u6E29\u5EA6\u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","inspector.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","inspector.vars":"\u53EF\u7528\u53D8\u91CF","inspector.varInput":"\u4E0A\u6E38\u8F93\u51FA","inspector.varPrefix":"\u53D8\u91CF","inspector.copied":"\u5DF2\u590D\u5236\uFF1A","inspector.copyFailed":"\u590D\u5236\u5931\u8D25\uFF08\u526A\u8D34\u677F\u4E0D\u53EF\u7528\uFF09","inspector.copyVar":"\u70B9\u51FB\u590D\u5236\u5F15\u7528","inspector.agentTask":"\u4EFB\u52A1 / Prompt","inspector.agentTaskHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u4F1A\u4F5C\u4E3A\u7528\u6237\u6D88\u606F\u53D1\u9001\u7ED9 DSH Agent\u3002","inspector.agentPreset":"Agent Preset\uFF08\u53EF\u9009\uFF09","inspector.agentPresetHint":"\u7559\u7A7A\u4F7F\u7528\u90E8\u7F72\u9ED8\u8BA4\uFF08standard\uFF09\uFF1B\u4F8B\u5982 standard / minimal / ptc / cordis\uFF08\u4EE5\u672C\u673A preset \u4E3A\u51C6\uFF09\u3002","inspector.agentCwd":"\u5DE5\u4F5C\u76EE\u5F55\uFF08\u53EF\u9009\uFF09","inspector.agentCwdHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u5DE5\u4F5C\u76EE\u5F55\uFF1BAgent \u7684\u5DE5\u5177\u5C06\u5728\u6B64\u76EE\u5F55\u6267\u884C\u3002","inspector.agentTimeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.agentMaxSteps":"\u6700\u5927\u6B65\u6570\uFF08\u53EF\u9009\uFF0C\u8F6F\u4E0A\u9650\uFF09","inspector.agentModelNote":"Agent \u8282\u70B9\u652F\u6301\u8282\u70B9\u7EA7\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6\u8986\u76D6\uFF1B\u672A\u8BBE\u7F6E\u65F6\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\u3002","inspector.agentHint":"\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\u7B49\u5F85\uFF0C\u5728\u8D85\u65F6\u524D\u5230\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u3002","inspector.knowledgeBase":"\u77E5\u8BC6\u5E93","inspector.knowledgeNone":"\u672A\u9009\u62E9\u77E5\u8BC6\u5E93","inspector.knowledgeBaseHint":"\u9009\u62E9\u672C\u5730\u77E5\u8BC6\u5E93\uFF1B\u9700\u5148\u5728\u300C\u77E5\u8BC6\u5E93\u300D\u9762\u677F\u521B\u5EFA\u5E76\u6DFB\u52A0\u6587\u6863\u3002","inspector.knowledgeManage":"\u7BA1\u7406\u77E5\u8BC6\u5E93","inspector.knowledgeQuery":"\u67E5\u8BE2\u6A21\u677F","inspector.knowledgeQueryHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.knowledgeTopK":"Top K\uFF081\u201310\uFF09","inspector.knowledgeThreshold":"\u5F97\u5206\u9608\u503C\uFF08\u53EF\u9009\uFF09","inspector.knowledgeHint":"\u6309 [n] \u6807\u9898 (chunk, score) \u4E0E\u6B63\u6587\u683C\u5F0F\u5316\u68C0\u7D22\u7ED3\u679C\u4F5C\u4E3A\u8F93\u51FA\u6587\u672C\uFF1B\u65E0\u547D\u4E2D\u65F6\u8F93\u51FA\u4E3A\u7A7A\u3002\u4E5F\u53EF\u5728\u4E0B\u6E38\u5F15\u7528 sources / count \u5B57\u6BB5\u3002"},vv={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"Save","toolbar.run":"Run","toolbar.stop":"Stop","toolbar.monitor":"Monitor","toolbar.knowledge":"Knowledge","toolbar.reload":"Reload","toolbar.untitled":"New workflow","toolbar.dirty":"Unsaved","toolbar.saved":"Saved","toolbar.default":"Default template","toolbar.apps":"Workflows","toolbar.new":"New","toolbar.duplicate":"Duplicate","toolbar.duplicateConfirm":"There are unsaved changes; the saved version will be duplicated. Continue?","toolbar.delete":"Delete","toolbar.undo":"Undo","toolbar.redo":"Redo","toolbar.deleteConfirm":"Delete the current workflow? This cannot be undone.","toolbar.switchConfirm":"There are unsaved changes. Switch workflows anyway?","toolbar.import":"Import DSL","toolbar.export":"Export DSL","toolbar.importConfirm":"Importing a Dify DSL replaces the current canvas. Unsaved changes will be lost. Continue?","toolbar.imported":"Dify DSL imported (not saved yet)","toolbar.exported":"Dify DSL exported","toolbar.loading":"Loading\u2026","palette.title":"Nodes","palette.start":"Start","palette.llm":"LLM","palette.agent":"Agent","palette.end":"End","palette.answer":"Answer","palette.startDesc":"Workflow entry and user input","palette.llmDesc":"Call a DSH model","palette.endDesc":"Emit the final result","palette.answerDesc":"Terminal answer output (Chatflow style)","palette.hint":"Click or drag a node onto the canvas, then connect handles. Select a node to edit it on the right.","palette.clickHint":"Click to add or drag onto the canvas","inspector.title":"Node properties","inspector.empty":"Select a node to edit its properties. Backspace / Delete removes the selected node or edge.","inspector.titleField":"Node name","inspector.input":"User input","inspector.systemPrompt":"System prompt (optional)","inspector.prompt":"Prompt template","inspector.promptHint":"Use {{input}} for the upstream text.","inspector.model":"Model","inspector.modelDefault":"DSH default model","inspector.modelNone":"No model available","inspector.endHint":"The End node emits the upstream output as the final result.","inspector.answer":"Answer","inspector.answerHint":"Supports variables (for example {{input}}, {{#nodes.<id>.text#}}); Answer is a terminal node with no outgoing edge. Multiple answer branches are allowed.","inspector.delete":"Delete node","inspector.runTo":"Run to this node","inspector.runToHint":"Execute from Start along the active path up to this node; later nodes are skipped and no run-history entry is written.","inspector.runSingle":"Run node only","inspector.runSingleHint":"Execute only this node (no upstream/downstream); provide input manually and no run-history entry is written.","run.title":"Run result","run.hint":"Click Run to execute the workflow.","run.empty":"(empty model response)","run.clear":"Clear","run.history":"History","run.historyTitle":"Run history","run.historyView":"History","run.historySuccess":"success","run.historyFailed":"failed","run.historyEmpty":"No runs recorded yet","run.historyStream":"stream","run.clearHistory":"Clear history","run.clearHistoryConfirm":"Clear all run history for this workflow? This cannot be undone.","run.backToResult":"Back to result","run.previewOutput":"Stopped at node","run.previewHint":"Executed only up to this node (later nodes skipped; no run-history entry)","run.singleOutput":"Node only","run.singleHint":"Executed only this node (no upstream/downstream; no run-history entry)","single.title":"Run node only","single.desc":"Only the selected node runs; upstream and downstream nodes are skipped.","single.input":"Input (passed as this node's input)","single.note":"Upstream outputs and variables are empty; templates referencing them may fail.","single.run":"Run","single.cancel":"Cancel","run.stop":"Stop run","run.cancelled":"Run cancelled","monitor.title":"Run monitoring","monitor.subtitle":"Based on retained run history","monitor.retention":"Most recent 20 runs per workflow","monitor.refresh":"Refresh","monitor.close":"Close","monitor.loading":"Loading monitoring data\u2026","monitor.error":"Failed to load monitoring data","monitor.empty":"No run data yet","monitor.totalRuns":"Total runs","monitor.successRate":"Success rate","monitor.avgDuration":"Avg duration","monitor.totalTokens":"Total tokens","monitor.success":"success","monitor.failed":"failed","monitor.cancelled":"cancelled","monitor.appsWithRuns":"workflows with runs","monitor.totalDuration":"total time","monitor.inputTokens":"in","monitor.outputTokens":"out","monitor.byWorkflow":"By workflow","monitor.recentRuns":"Recent runs","monitor.appColumn":"Workflow","monitor.runs":"Runs","monitor.rate":"Success","monitor.avg":"Avg","monitor.tokens":"Tokens","monitor.lastRun":"Last run","kb.title":"Knowledge base","kb.subtitle":"Local documents \xB7 chunking \xB7 BM25 lexical retrieval (v1)","kb.refresh":"Refresh","kb.close":"Close","kb.name":"Name","kb.description":"Description (optional)","kb.create":"Create knowledge base","kb.empty":"No knowledge bases yet. Create one first.","kb.selectHint":"Select a knowledge base on the left to manage documents and test retrieval.","kb.documents":"Documents","kb.addDoc":"Add document","kb.docTitle":"Document title (optional)","kb.docText":"Document text (plain text)","kb.docTitlePlaceholder":"e.g. Product notes","kb.docTextPlaceholder":"Paste plain text to ingest\u2026","kb.docAdd":"Add document","kb.docDelete":"Delete","kb.docDeleteConfirm":"Delete this document?","kb.kbDelete":"Delete knowledge base","kb.kbDeleteConfirm":"Delete this knowledge base and all its documents? This cannot be undone.","kb.chunks":"chunks","kb.noDocs":"No documents yet","kb.testTitle":"Retrieval test","kb.query":"Query","kb.queryPlaceholder":"Enter a question or keywords\u2026","kb.topK":"Top K","kb.search":"Search","kb.searching":"Searching\u2026","kb.noHits":"No hits","kb.score":"score","kb.totalChunks":"total chunks","kb.loading":"Loading\u2026","kb.nameRequired":"Enter a knowledge base name.","kb.textRequired":"Enter document text.","kb.queryRequired":"Enter a query.","kb.pickFile":"Read text file","kb.pickFileHint":"Supports .txt / .md / .json / .csv / .log (up to 300,000 chars)","kb.fileEmpty":"The file is empty.","kb.fileTooLarge":"The file exceeds the 300,000 character limit.","kb.fileReadFailed":"Failed to read the file.","run.step":"Node","run.output":"Final output","run.live":"Streaming","run.liveWaiting":"Waiting for model output\u2026","run.nodeRunning":"running\u2026","run.nodeDone":"done","run.defaultInput":"Enter the text to process","run.confirmReload":"There are unsaved changes. Reload anyway?","status.loading":"Loading workflow\u2026","status.saved":"Saved","status.running":"Running\u2026","status.runningTo":"Running to","status.runningSingle":"Running node only","status.done":"Run finished","status.ranTo":"Stopped at","status.ranSingle":"Ran node only","status.dirty":"Unsaved changes","palette.section.basic":"Basic","palette.section.model":"Model","palette.section.logic":"Logic & data","palette.template":"Template","palette.templateDesc":"Compose text and variables","palette.ifElse":"If / else","palette.ifElseDesc":"Route to true / false branches","palette.assigner":"Variable assigner","palette.assignerDesc":"Write workflow variables for downstream nodes","inspector.nodeId":"Node ID","inspector.template":"Template","inspector.templateHint":"Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}}.","inspector.varHint":"Variables: {{input}} is the upstream text; {{#nodes.<id>.text#}} reads a node output; {{#vars.<name>#}} reads a variable.","inspector.ifElseHint":"When the condition passes, the true outlet is used; otherwise the false outlet.","inspector.logic":"Combine conditions","inspector.logicAnd":"All must match (AND)","inspector.logicOr":"Any may match (OR)","inspector.condition":"Condition","inspector.conditionLeft":"Left value","inspector.conditionOperator":"Operator","inspector.conditionRight":"Right value","inspector.addCondition":"+ Add condition","inspector.remove":"Remove","inspector.assignments":"Variable assignments","inspector.assignmentName":"Variable name","inspector.assignmentValue":"Value","inspector.addAssignment":"+ Add variable","inspector.assignerHint":"Assignments run in order; downstream nodes read them with {{#vars.<name>#}}.","operator.equals":"equals","operator.notEquals":"does not equal","operator.contains":"contains","operator.notContains":"does not contain","operator.startsWith":"starts with","operator.endsWith":"ends with","operator.isEmpty":"is empty","operator.isNotEmpty":"is not empty","operator.gt":"greater than (number)","operator.lt":"less than (number)","operator.gte":"greater than or equal","operator.lte":"less than or equal","run.variables":"Variables","run.branchTrue":"true branch","run.branchFalse":"false branch","palette.section.code":"Code & network","palette.code":"Code","palette.codeDesc":"Run a Python / JavaScript snippet","palette.http":"HTTP","palette.httpDesc":"Make a guarded HTTP request","palette.agentDesc":"Run a real DSH agent with a tool loop","palette.section.knowledge":"Knowledge","palette.knowledge":"Knowledge retrieval","palette.knowledgeDesc":"Retrieve relevant chunks from a local knowledge base","inspector.language":"Language","inspector.code":"Code","inspector.codeHint":"Define main(inputs) returning a JSON-serializable value; inputs contains input, vars and nodes.","inspector.method":"Method","inspector.url":"URL","inspector.headers":"Request headers","inspector.headerName":"Header name","inspector.headerValue":"Value","inspector.addHeader":"+ Add header","inspector.body":"Request body","inspector.timeout":"Timeout (ms)","inspector.httpHint":"Variables work in URL, headers and body; redirects are not followed; private and loopback addresses are blocked.","inspector.modelDefaultOption":"DSH default model (follow settings)","inspector.modelOverrideHint":"Leave empty to use the current DSH default. You can override provider/model per node and set temperature and reasoning effort.","inspector.temperature":"Temperature (optional, 0\u20132)","inspector.reasoningEffort":"Reasoning effort (optional)","inspector.vars":"Available variables","inspector.varInput":"upstream output","inspector.varPrefix":"variable","inspector.copied":"Copied: ","inspector.copyFailed":"Copy failed (clipboard unavailable)","inspector.copyVar":"Click to copy reference","inspector.agentTask":"Task / prompt","inspector.agentTaskHint":"Supports variables; sent as the user message to the DSH agent.","inspector.agentPreset":"Agent preset (optional)","inspector.agentPresetHint":"Empty uses the deployment default (standard); for example standard / minimal / ptc / cordis, as installed here.","inspector.agentCwd":"Working directory (optional)","inspector.agentCwdHint":"Empty uses the DSH default working directory; the agent runs tools there.","inspector.agentTimeout":"Timeout (ms)","inspector.agentMaxSteps":"Max steps (optional, soft cap)","inspector.agentModelNote":"Agent nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.","inspector.agentHint":"Creates a real DSH agent session with a tool loop. Tool calls that need approval stay paused until approved in that session or the timeout expires.","inspector.knowledgeBase":"Knowledge base","inspector.knowledgeNone":"No knowledge base selected","inspector.knowledgeBaseHint":"Select a local knowledge base; create one and add documents in the Knowledge panel first.","inspector.knowledgeManage":"Manage knowledge bases","inspector.knowledgeQuery":"Query template","inspector.knowledgeQueryHint":"Supports variables; defaults to {{input}}.","inspector.knowledgeTopK":"Top K (1\u201310)","inspector.knowledgeThreshold":"Score threshold (optional)","inspector.knowledgeHint":'Formats retrieved chunks as "[n] title (chunk, score)" plus text for the output; empty when nothing matches. Downstream nodes can also reference the sources and count fields.'},Pe=class extends Error{constructor(n,o){super(n);zs(this,"code");this.name="StudioApiError",this.code=o}};function fp(e){let t=`/workflow-canvas/${e}`;if(typeof document>"u")return t;try{let n=new URL(document.baseURI);return n.protocol!=="http:"&&n.protocol!=="https:"?t:(n.pathname.endsWith("/")||(n.pathname+="/"),n.search="",n.hash="",new URL(`workflow-canvas/${e}`,n).pathname)}catch{return t}}async function Te(e,t={},n=12e4){let o=new AbortController,r=setTimeout(()=>o.abort(),n);try{let i;try{i=await fetch(fp(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:t}),signal:o.signal,credentials:"same-origin"})}catch(l){throw o.signal.aborted?new Pe("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Pe(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${l instanceof Error?l.message:String(l)}`,"CONNECTION")}let s;try{s=await i.json()}catch{throw new Pe(`HTTP ${i.status}`,"PARSE")}let a=s!==null&&typeof s=="object"?s:{};if(!i.ok||a.ok===!1){let l=a.error!==null&&typeof a.error=="object"?a.error:{},c=typeof l.message=="string"?l.message:`HTTP ${i.status}`,d=typeof l.code=="string"?l.code:void 0;throw new Pe(c,d)}if(!("value"in a))throw new Pe("\u54CD\u5E94\u7F3A\u5C11 value","PARSE");return a.value}finally{clearTimeout(r)}}async function xv(e,t,n,o=6e5,r){let i=new AbortController,s=setTimeout(()=>i.abort(),o),a=()=>i.abort();r&&(r.aborted?i.abort():r.addEventListener("abort",a,{once:!0}));try{let l;try{l=await fetch(fp(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:t}),signal:i.signal,credentials:"same-origin"})}catch(y){throw r?.aborted?new Pe("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new Pe("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Pe(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${y instanceof Error?y.message:String(y)}`,"CONNECTION")}if(!l.ok){let y=`HTTP ${l.status}`,g;try{let b=await l.json();typeof b.error?.message=="string"&&(y=b.error.message),typeof b.error?.code=="string"&&(g=b.error.code)}catch{}throw new Pe(y,g)}if(!(l.headers.get("content-type")??"").includes("ndjson")){let y="\u8FD0\u884C\u63A5\u53E3\u672A\u8FD4\u56DE\u4E8B\u4EF6\u6D41",g;try{let b=await l.json();typeof b.error?.message=="string"&&(y=b.error.message),typeof b.error?.code=="string"&&(g=b.error.code)}catch{}throw new Pe(y,g??"PARSE")}if(!l.body)throw new Pe("\u54CD\u5E94\u6CA1\u6709\u53EF\u8BFB\u6D41","PARSE");let d=l.body.getReader(),f=new TextDecoder,u="",m=y=>{let g=y.trim();if(g==="")return;let b;try{b=JSON.parse(g)}catch{throw new Pe("\u4E8B\u4EF6\u6D41\u5305\u542B\u975E\u6CD5 JSON","PARSE")}if(b!==null&&typeof b=="object"&&b.type==="run-error"){let v=b.error;throw new Pe(typeof v?.message=="string"?v.message:"\u8FD0\u884C\u5931\u8D25",typeof v?.code=="string"?v.code:"RUN_ERROR")}n(b)};for(;;){let{value:y,done:g}=await d.read();if(g)break;u+=f.decode(y,{stream:!0});let b=u.indexOf(`
`);for(;b>=0;){let v=u.slice(0,b);u=u.slice(b+1),m(v),b=u.indexOf(`
`)}}u+=f.decode(),u.trim()!==""&&m(u)}catch(l){throw r?.aborted?new Pe("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new Pe("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):l}finally{clearTimeout(s),r?.removeEventListener("abort",a)}}function vs(e){try{let t=new Date(e);return Number.isNaN(t.getTime())?e:t.toDateString()===new Date().toDateString()?t.toLocaleTimeString():t.toLocaleString()}catch{return e}}function xs(e){return!Number.isFinite(e)||e<0?"\u2014":e<1e3?`${Math.round(e)} ms`:`${(e/1e3).toFixed(e<1e4?2:1)} s`}function cp(e){return e===null||!Number.isFinite(e)?"\u2014":`${(e*100).toFixed(1)}%`}function ks(e){return new Intl.NumberFormat().format(Number.isFinite(e)?e:0)}function up(e){let n=(e.status==="success"?e.result?.output||e.input||"":e.error?.message??"").replace(/\s+/g," ").trim();return n.length>140?`${n.slice(0,140)}\u2026`:n}var kv={start:"var(--dsw-alias-state-success-primary, #3aa675)",end:"var(--dsw-alias-state-idle-primary, #8b93a7)",answer:"var(--dsw-alias-state-success-primary, #3aa675)",llm:"var(--dsw-alias-button-info-fill, #4d7cff)","template-transform":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","if-else":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-assigner":"var(--dsw-alias-state-success-primary, #3aa675)",code:"var(--dsw-alias-button-info-fill, #4d7cff)",http:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)",agent:"var(--dsw-alias-button-info-fill, #4d7cff)","knowledge-retrieval":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)"},Sv={start:"START",end:"END",answer:"ANSWER",llm:"LLM","template-transform":"TPL","if-else":"IF","variable-assigner":"VAR",code:"CODE",http:"HTTP",agent:"AGENT","knowledge-retrieval":"KB"};function Nv(e,t,n){let o=`node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,r;return e==="start"?r={kind:e,title:n.start,input:n.input}:e==="llm"?r={kind:e,title:n.llm,systemPrompt:"",prompt:"{{input}}"}:e==="template-transform"?r={kind:e,title:n.template,template:"{{input}}"}:e==="if-else"?r={kind:e,title:n.ifElse,logic:"and",conditions:[{left:"{{input}}",operator:"contains",right:""}]}:e==="variable-assigner"?r={kind:e,title:n.assigner,assignments:[{name:"var1",value:"{{input}}"}]}:e==="code"?r={kind:e,title:n.code,language:"python",code:`def main(inputs):
    return {"text": inputs.get("input", "")}
`}:e==="http"?r={kind:e,title:n.http,method:"GET",url:"https://example.com",headers:[],body:"",timeoutMs:3e4}:e==="agent"?r={kind:e,title:n.agent,prompt:"{{input}}",systemPrompt:"",presetId:"",cwd:"",timeoutMs:18e4}:e==="answer"?r={kind:e,title:n.answer,answer:"{{input}}"}:e==="knowledge-retrieval"?r={kind:e,title:n.knowledge,knowledgeBaseId:"",query:"{{input}}",topK:3,scoreThreshold:0}:r={kind:e,title:n.end},{id:o,type:e,position:t,data:r}}function _v(e){if(e.kind==="start")return e.input?.trim()||"\u2014";if(e.kind==="end")return"\u2014";if(e.kind==="answer")return e.answer?.trim()||"{{input}}";if(e.kind==="template-transform")return e.template?.trim()||"{{input}}";if(e.kind==="if-else"){let o=e.conditions??[],r=o[0],i=r?`${r.left} ${r.operator} ${r.right}`.trim():"";return`IF / ELSE \xB7 ${e.logic==="or"?"OR":"AND"}${o.length>1?` \xD7 ${o.length}`:""}${i?`
${i}`:""}`}if(e.kind==="variable-assigner"){let o=e.assignments??[];return o.length>0?o.map(r=>`${r.name} = ${r.value}`).join(`
`):"\u2014"}if(e.kind==="code"){let o=e.language==="javascript"?"JavaScript":"Python",r=(e.code??"").split(`
`).find(i=>i.trim()!=="")??"";return r?`${o} \xB7 ${r.trim()}`:o}if(e.kind==="http")return`${e.method??"GET"} ${e.url??""}`.trim();if(e.kind==="agent")return`Agent \xB7 ${e.presetId||"standard"}
${e.prompt?.trim()||"{{input}}"}`;if(e.kind==="knowledge-retrieval")return`\u77E5\u8BC6\u68C0\u7D22${e.knowledgeBaseId?"":"\uFF08\u672A\u9009\u62E9\u77E5\u8BC6\u5E93\uFF09"}
${e.query?.trim()||"{{input}}"}
Top K ${e.topK??3}`;let t=e.provider&&e.model?`${e.provider} / ${e.model}`:"",n=e.prompt?.trim()||"{{input}}";return t?`${t}
${n}`:n}function Ss(e){if(e==="true")return{stroke:"var(--dsw-alias-state-success-primary, #3aa675)"};if(e==="false")return{stroke:"var(--dsw-alias-state-error-primary, #e5604d)"}}function Ns(e,t,n){return{name:e,nodes:t.map(o=>({id:String(o.id),type:o.data.kind,position:{x:o.position?.x??0,y:o.position?.y??0},data:JSON.parse(JSON.stringify(o.data??{}))})),edges:n.map(o=>({id:String(o.id),source:String(o.source),target:String(o.target),sourceHandle:typeof o.sourceHandle=="string"?o.sourceHandle:null,targetHandle:typeof o.targetHandle=="string"?o.targetHandle:null}))}}function xo(e){return JSON.stringify(e)}function lt({id:e,data:t,selected:n}){let o=t,i=(0,H.useContext)(dp)[e],s=kv[o.kind]??"var(--dsw-alias-state-idle-primary, #8b93a7)",a=Sv[o.kind]??"NODE",l=_v(o);return(0,h.jsxs)("div",{className:`wfc-node wfc-node-${o.kind}${n?" is-selected":""}${i?` is-${i}`:""}`,style:{"--node-accent":s},children:[o.kind!=="start"&&(0,h.jsx)(Xt,{type:"target",position:ee.Left,id:"in",className:"wfc-handle"}),(0,h.jsxs)("div",{className:"wfc-node-head",children:[(0,h.jsx)("span",{className:"wfc-node-badge",children:a}),(0,h.jsx)("span",{className:"wfc-node-title",children:o.title}),i&&(0,h.jsx)("span",{className:`wfc-node-runmark is-${i}`,"aria-hidden":"true",children:i==="done"?"\u2713":i==="error"?"!":""})]}),(0,h.jsx)("div",{className:"wfc-node-body",children:l}),o.kind==="if-else"&&(0,h.jsxs)("div",{className:"wfc-branch-labels","aria-hidden":"true",children:[(0,h.jsx)("span",{className:"wfc-branch-label is-true",children:"true"}),(0,h.jsx)("span",{className:"wfc-branch-label is-false",children:"false"})]}),o.kind==="if-else"?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(Xt,{type:"source",position:ee.Right,id:"true",className:"wfc-handle wfc-handle-true"}),(0,h.jsx)(Xt,{type:"source",position:ee.Right,id:"false",className:"wfc-handle wfc-handle-false"})]}):o.kind!=="end"&&o.kind!=="answer"?(0,h.jsx)(Xt,{type:"source",position:ee.Right,id:"out",className:"wfc-handle"}):null]})}var pp={start:lt,llm:lt,end:lt,answer:lt,"template-transform":lt,"if-else":lt,"variable-assigner":lt,code:lt,http:lt,agent:lt,"knowledge-retrieval":lt};function Ev(e){let[t,n]=(0,H.useState)(0);return(0,H.useEffect)(()=>{if(!(!e||typeof e.subscribe!="function"))return e.subscribe(()=>n(o=>o+1))},[e]),t}function hp({locale:e}){let t=Ev(e),n=(0,H.useCallback)(p=>{try{let C=e.bind(kr)(p);if(typeof C=="string")return C}catch{}return p in $l?$l[p]:p},[e,t]),[o,r]=(0,H.useState)(""),[i,s]=(0,H.useState)([]),[a,l]=(0,H.useState)("default"),[c,d,f]=Xf([]),[u,m,y]=Gf([]),[g,b]=(0,H.useState)(null),[v,S]=(0,H.useState)(!1),[w,x]=(0,H.useState)(null),[_,N]=(0,H.useState)(!1),[A,E]=(0,H.useState)(null),[T,Y]=(0,H.useState)(null),[z,V]=(0,H.useState)([]),[K,k]=(0,H.useState)(null),[I,M]=(0,H.useState)(null),[D,L]=(0,H.useState)(null),[P,F]=(0,H.useState)(null),[q,j]=(0,H.useState)([]),[te,G]=(0,H.useState)(!1),[re,ae]=(0,H.useState)(!1),[oe,B]=(0,H.useState)(null),[Z,ie]=(0,H.useState)(null),[se,Q]=(0,H.useState)({}),[ne,le]=(0,H.useState)(!1),[ue,me]=(0,H.useState)(""),[Me,Xe]=(0,H.useState)(!1),[we,tt]=(0,H.useState)(null),[nt,Gt]=(0,H.useState)(!1),[kt,St]=(0,H.useState)(null),[Ke,Ge]=(0,H.useState)(!1),[Ye,Ht]=(0,H.useState)([]),[Rn,Hn]=(0,H.useState)(null),[ve,zn]=(0,H.useState)(null),[Sr,Nr]=(0,H.useState)(!1),[_s,ko]=(0,H.useState)(!1),[De,ot]=(0,H.useState)(null),[_r,xe]=(0,H.useState)(null),[So,Er]=(0,H.useState)(""),[No,Cr]=(0,H.useState)(""),[_o,Eo]=(0,H.useState)(""),[Co,Mo]=(0,H.useState)(""),[Ao,Es]=(0,H.useState)(""),[Io,Cs]=(0,H.useState)(3),[Nt,gn]=(0,H.useState)(null),[Mr,Ar]=(0,H.useState)([]),Ir=(0,H.useRef)(null),Tr=(0,H.useRef)(null),[To,ke]=(0,H.useState)(""),{fitView:Do,screenToFlowPosition:wn}=xr(),Oo=(0,H.useRef)(null),yn=(0,H.useRef)(null),_t=(0,H.useRef)({past:[],future:[],current:null}),Fe=(0,H.useRef)(null),[,bn]=(0,H.useState)(0),He=(0,H.useCallback)(p=>{let C=p.app?.name||"\u65B0\u5DE5\u4F5C\u6D41";r(C);let R=(p.workflow?.graph?.nodes??[]).map(X=>({id:X.id,type:X.type,position:X.position,data:{...X.data}})),U=(p.workflow?.graph?.edges??[]).map(X=>({id:X.id,source:X.source,target:X.target,sourceHandle:X.sourceHandle??"out",targetHandle:X.targetHandle??"in",...Ss(X.sourceHandle)?{style:Ss(X.sourceHandle)}:{}}));d(R),m(U),Fe.current!==null&&(window.clearTimeout(Fe.current),Fe.current=null),_t.current={past:[],future:[],current:Ns(C,R,U)},bn(X=>X+1),b(null),L(null),F(null),G(!1),B(null),ie(null),Q({}),M(null),window.setTimeout(()=>{try{Do({padding:.25,duration:200})}catch{}},80)},[Do,m,d]);(0,H.useEffect)(()=>{let p=!0;return x("load"),ke(n("status.loading")),Te("bootstrap",{},6e4).then(C=>{if(!p)return;He(C.workflow);let R=C.apps??[{id:C.activeId??C.appId??"default",name:C.workflow.app?.name||"\u65B0\u5DE5\u4F5C\u6D41",createdAt:null,updatedAt:C.savedAt}];s(R),l(C.activeId??C.appId??R[0]?.id??"default"),E(C.savedAt),Y(C.model),V(C.models??[]),k(C.warning??null),N(!1),S(!0),ke("")}).catch(C=>{p&&(He(ap()),s([{id:"default",name:n("toolbar.untitled"),createdAt:null,updatedAt:null}]),l("default"),V([]),S(!0),M(C instanceof Error?C.message:String(C)),ke(""))}).finally(()=>{p&&x(null)}),()=>{p=!1}},[]);let Ae=(0,H.useCallback)(()=>N(!0),[]),Dr=(0,H.useCallback)(p=>{f(p),p.some(C=>C?.type==="position"||C?.type==="add"||C?.type==="remove"||C?.type==="replace")&&Ae()},[Ae,f]),Ms=(0,H.useCallback)(p=>{y(p),p.some(C=>C?.type==="add"||C?.type==="remove"||C?.type==="replace")&&Ae()},[Ae,y]),As=(0,H.useCallback)(p=>{let C=Ss(p.sourceHandle);m(R=>Tl({...p,id:`edge_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,sourceHandle:p.sourceHandle??"out",targetHandle:p.targetHandle??"in",...C?{style:C}:{}},R)),Ae()},[Ae,m]),Bn=(0,H.useCallback)((p,C)=>{let R=Nv(p,C,{start:n("palette.start"),llm:n("palette.llm"),end:n("palette.end"),answer:n("palette.answer"),template:n("palette.template"),ifElse:n("palette.ifElse"),assigner:n("palette.assigner"),code:n("palette.code"),http:n("palette.http"),agent:n("palette.agent"),knowledge:n("palette.knowledge"),input:n("run.defaultInput")});d(U=>[...U,R]),b(R.id),Ae()},[Ae,d,n]),Is=(0,H.useCallback)(p=>{p.preventDefault();let C=p.dataTransfer.getData(lp);if(!rp.includes(C))return;let R=wn({x:p.clientX,y:p.clientY});Bn(C,{x:R.x-100,y:R.y-36})},[Bn,wn]),Or=(0,H.useCallback)(p=>{let R=document.querySelector(".wfc-canvas")?.getBoundingClientRect(),U=R?wn({x:R.left+R.width/2,y:R.top+R.height/2}):{x:240,y:200};Bn(p,{x:U.x-110+Math.round((Math.random()-.5)*40),y:U.y-40+Math.round((Math.random()-.5)*30)})},[Bn,wn]),Ts=(0,H.useCallback)(p=>{p.preventDefault(),p.dataTransfer.dropEffect="move"},[]),Re=(0,H.useMemo)(()=>g===null?null:c.find(p=>p.id===g)??null,[c,g]),W=Re?Re.data:null,Pr=(0,H.useCallback)(async p=>{try{await navigator.clipboard.writeText(p),ke(`${n("inspector.copied")}${p}`)}catch{M(n("inspector.copyFailed"))}},[n]),Po=(0,H.useMemo)(()=>{if(!W)return[];if(!["llm","template-transform","if-else","variable-assigner","http","agent","answer","knowledge-retrieval"].includes(W.kind))return[];let C=[{ref:"{{input}}",label:n("inspector.varInput")}];for(let R of c){if(R.id===g)continue;let U=R.data;if(U.kind==="end"||U.kind==="answer")continue;let X=U.title||String(R.id);if(C.push({ref:`{{#nodes.${R.id}.text#}}`,label:`${X} \xB7 text`}),U.kind==="start"&&C.push({ref:`{{#nodes.${R.id}.input#}}`,label:`${X} \xB7 input`}),U.kind==="if-else"&&C.push({ref:`{{#nodes.${R.id}.result#}}`,label:`${X} \xB7 result`}),U.kind==="http"&&C.push({ref:`{{#nodes.${R.id}.status#}}`,label:`${X} \xB7 status`}),U.kind==="knowledge-retrieval"&&(C.push({ref:`{{#nodes.${R.id}.count#}}`,label:`${X} \xB7 count`}),C.push({ref:`{{#nodes.${R.id}.sources#}}`,label:`${X} \xB7 sources`})),U.kind==="variable-assigner")for(let fe of U.assignments??[])C.push({ref:`{{#vars.${fe.name}#}}`,label:`${n("inspector.varPrefix")} ${fe.name}`})}return C},[c,W,g,n]),$r=P?[...P.nodes].reverse().find(p=>p.status==="running")??null:null,Lr=P?P.nodes.map(p=>P.tokens[p.nodeId]??"").join(""):"",Rr=()=>{if(!W)return null;let p=W.provider&&W.model?`${W.provider}\0${W.model}`:"",C=new Map;for(let U of z){let X=C.get(U.provider)??[];X.push(U),C.set(U.provider,X)}let R=z.some(U=>U.provider===W.provider&&U.model===W.model);return(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.model")}),(0,h.jsxs)("select",{value:p,onChange:U=>{let X=U.target.value;if(X===""){be({provider:void 0,model:void 0});return}let[fe,...Ze]=X.split("\0");be({provider:fe,model:Ze.join("\0")})},children:[(0,h.jsx)("option",{value:"",children:n("inspector.modelDefaultOption")}),W.provider&&W.model&&!R&&(0,h.jsxs)("option",{value:p,children:[W.provider," / ",W.model]}),Array.from(C.entries()).map(([U,X])=>(0,h.jsx)("optgroup",{label:U,children:X.map(fe=>(0,h.jsx)("option",{value:`${fe.provider}\0${fe.model}`,children:fe.name&&fe.name!==fe.model?`${fe.name} (${fe.model})`:fe.model},`${fe.provider}\0${fe.model}`))},U))]}),(0,h.jsx)("small",{children:n("inspector.modelOverrideHint")})]})},be=(0,H.useCallback)(p=>{g!==null&&(d(C=>C.map(R=>R.id===g?{...R,data:{...R.data,...p}}:R)),Ae())},[Ae,g,d]),vn=(0,H.useCallback)(p=>{g!==null&&(d(C=>C.map(R=>{if(R.id!==g)return R;let U=R.data;return{...R,data:{...R.data,conditions:p([...U.conditions??[]])}}})),Ae())},[Ae,g,d]),Vn=(0,H.useCallback)(p=>{g!==null&&(d(C=>C.map(R=>{if(R.id!==g)return R;let U=R.data;return{...R,data:{...R.data,assignments:p([...U.assignments??[]])}}})),Ae())},[Ae,g,d]),Kn=(0,H.useCallback)(p=>{g!==null&&(d(C=>C.map(R=>{if(R.id!==g)return R;let U=R.data;return{...R,data:{...R.data,headers:p([...U.headers??[]])}}})),Ae())},[Ae,g,d]),Hr=(0,H.useCallback)(()=>{g!==null&&(d(p=>p.filter(C=>C.id!==g)),m(p=>p.filter(C=>C.source!==g&&C.target!==g)),b(null),Ae())},[Ae,g,m,d]),Zt=(0,H.useCallback)(()=>({version:"0.2.0",kind:"app",app:{mode:"workflow",name:o.trim()||"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:c.map(p=>({id:String(p.id),type:p.data.kind,position:{x:p.position?.x??0,y:p.position?.y??0},data:{...p.data}})),edges:u.map(p=>({id:String(p.id),source:String(p.source),target:String(p.target),sourceHandle:typeof p.sourceHandle=="string"?p.sourceHandle:null,targetHandle:typeof p.targetHandle=="string"?p.targetHandle:null}))}}}),[u,o,c]),de=(0,H.useCallback)(p=>p instanceof Pe?p.code?`${p.message}\uFF08${p.code}\uFF09`:p.message:p instanceof Error?p.message:String(p),[]),Ds=(0,H.useCallback)(async()=>{if(w===null){x("save"),M(null);try{let p=await Te("save",{workflow:Zt(),id:a},6e4);E(p.savedAt),s(p.apps),l(p.id),N(!1),ke(n("status.saved"))}catch(p){M(de(p))}finally{x(null)}}},[w,a,de,n,Zt]),Os=(0,H.useCallback)(async()=>{if(w===null&&!(_&&!window.confirm(n("run.confirmReload")))){x("load"),M(null),ke(n("status.loading"));try{let p=await Te("bootstrap",{},6e4);He(p.workflow),p.apps&&s(p.apps),(p.activeId??p.appId)&&l(p.activeId??p.appId??"default"),E(p.savedAt),Y(p.model),V(p.models??[]),k(p.warning??null),N(!1),ke("")}catch(p){M(de(p)),ke("")}finally{x(null)}}},[He,w,_,de,n]),Qt=(0,H.useCallback)(async()=>{try{let C=(await Te("run-history",{id:a,limit:20},3e4)).runs??[];j(C),C.length===0&&G(!1)}catch{}},[a]);(0,H.useEffect)(()=>{if(!v)return;let p=!0;return Te("run-history",{id:a,limit:20},3e4).then(C=>{if(!p)return;let R=C.runs??[];j(R),R.length===0&&G(!1)}).catch(()=>{p&&j([])}),()=>{p=!1}},[a,v]),(0,H.useEffect)(()=>()=>{yn.current?.abort()},[]);let Jt=(0,H.useCallback)(async(p,C)=>{if(w!==null)return;let R=new AbortController;yn.current=R,x("run"),M(null),L(null),F(null),G(!1),B(null),ie(p??null),Q({});let U=p?.kind==="single"?"Single":"To";ke(p?`${n(`status.running${U}`)}\u300C${p.title}\u300D`:n("status.running"));try{let X=Zt(),fe=X.workflow.graph.nodes.find(_e=>_e.type==="start"),Ze={result:null};if(await xv("run-stream",{workflow:X,id:a,input:C??fe?.data.input??"",...p?p.kind==="single"?{onlyNodeId:p.nodeId}:{stopAtNodeId:p.nodeId}:{}},_e=>{_e.type==="run-start"?(F({startedAt:_e.at,nodes:[],tokens:{}}),Q({})):_e.type==="node-start"?(Q($e=>({...$e,[_e.nodeId]:"running"})),F($e=>{let Et=$e??{startedAt:Date.now(),nodes:[],tokens:{}};return{...Et,nodes:[...Et.nodes,{nodeId:_e.nodeId,nodeType:_e.nodeType,title:_e.title,index:_e.index,status:"running"}]}})):_e.type==="node-token"?F($e=>$e&&{...$e,tokens:{...$e.tokens,[_e.nodeId]:($e.tokens[_e.nodeId]??"")+_e.delta}}):_e.type==="node-end"?(Q($e=>({...$e,[_e.nodeId]:"done"})),F($e=>$e&&{...$e,nodes:$e.nodes.map(Et=>Et.nodeId===_e.nodeId?{...Et,status:"done"}:Et)})):_e.type==="run-end"&&(Ze.result=_e.result,Q($e=>{let Et={...$e};for(let $p of Object.keys(Et))Et[$p]="done";return Et}),L(_e.result))},6e5,R.signal),!Ze.result)throw new Pe("\u8FD0\u884C\u6D41\u610F\u5916\u7ED3\u675F\uFF08\u672A\u6536\u5230 run-end\uFF09","STREAM_INCOMPLETE");ke(p?`${n(`status.ran${U}`)}\u300C${p.title}\u300D`:n("status.done")),F(null)}catch(X){M(R.signal.aborted?n("run.cancelled"):de(X)),ke(""),F(null),Q(fe=>{let Ze={...fe};for(let _e of Object.keys(Ze))Ze[_e]==="running"&&(Ze[_e]="error");return Ze})}finally{yn.current===R&&(yn.current=null),x(null),p||(R.signal.aborted?window.setTimeout(()=>{Qt()},800):Qt())}},[w,a,de,Qt,n,Zt]),Ps=(0,H.useCallback)(()=>{Jt()},[Jt]),zr=(0,H.useCallback)(()=>{!Re||!W||w!==null||Jt({nodeId:Re.id,title:W.title||Re.id,kind:"to"})},[w,Jt,W,Re]),gp=(0,H.useCallback)(()=>{if(!Re||!W||w!==null)return;let p=c.find(R=>R.data.kind==="start"),C=p?p.data:null;me(C?.input??""),le(!0)},[w,c,W,Re]),Ll=(0,H.useCallback)(()=>le(!1),[]),wp=(0,H.useCallback)(()=>{!Re||!W||(le(!1),Jt({nodeId:Re.id,title:W.title||Re.id,kind:"single"},ue))},[Jt,W,Re,ue]);(0,H.useEffect)(()=>{if(!ne)return;let p=C=>{C.key==="Escape"&&le(!1)};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[ne]);let Rl=(0,H.useCallback)(()=>{yn.current?.abort()},[]),$s=(0,H.useCallback)(async()=>{Gt(!0),St(null);try{let p=await Te("monitor",{limit:20},3e4);tt(p)}catch(p){St(de(p))}finally{Gt(!1)}},[de]),yp=(0,H.useCallback)(()=>{Xe(!0),$s()},[$s]),Hl=(0,H.useCallback)(()=>{Xe(!1)},[]);(0,H.useEffect)(()=>{if(!Me)return;let p=C=>{C.key==="Escape"&&Xe(!1)};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[Me]);let Br=(0,H.useCallback)(async p=>{ko(!0),xe(null);try{let C=await Te("knowledge-get",{id:p},3e4);zn(C.base)}catch(C){xe(de(C)),zn(null)}finally{ko(!1)}},[de]),ct=(0,H.useCallback)(async p=>{Nr(!0),xe(null);try{let R=(await Te("knowledge-list",{},3e4)).bases??[];Ht(R),Ar(R);let U=p&&R.some(X=>X.id===p)?p:R[0]?.id??null;Hn(U),gn(null),U?await Br(U):(zn(null),ko(!1))}catch(C){xe(de(C))}finally{Nr(!1)}},[de,Br]);(0,H.useEffect)(()=>{if(!v||!g||W?.kind!=="knowledge-retrieval")return;let p=!0;return Te("knowledge-list",{},3e4).then(C=>{p&&Ar(C.bases??[])}).catch(()=>{}),()=>{p=!1}},[v,g,W?.kind]);let zl=(0,H.useCallback)(()=>{Ge(!0),xe(null),gn(null),ct()},[ct]),Bl=(0,H.useCallback)(()=>Ge(!1),[]),bp=(0,H.useCallback)(p=>{Hn(p),gn(null),xe(null),Br(p)},[Br]);(0,H.useEffect)(()=>{if(!Ke)return;let p=C=>{C.key==="Escape"&&Ge(!1)};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[Ke]);let vp=(0,H.useCallback)(async()=>{if(De)return;let p=So.trim();if(p===""){xe(n("kb.nameRequired"));return}ot("create"),xe(null);try{let C=await Te("knowledge-create",{name:p,description:No.trim()},3e4);Er(""),Cr(""),await ct(C.base.id)}catch(C){xe(de(C))}finally{ot(null)}},[de,De,No,So,ct,n]),xp=(0,H.useCallback)(async()=>{if(!(!ve||De)&&window.confirm(n("kb.kbDeleteConfirm"))){ot("delete-kb"),xe(null);try{await Te("knowledge-delete",{id:ve.id},3e4),zn(null),gn(null),await ct()}catch(p){xe(de(p))}finally{ot(null)}}},[de,De,ve,ct,n]),kp=(0,H.useCallback)(async()=>{if(!ve||De)return;let p=Co.trim();if(p===""){xe(n("kb.textRequired"));return}ot("add-doc"),xe(null);try{await Te("knowledge-add-doc",{kbId:ve.id,title:_o.trim(),text:p},6e4),Eo(""),Mo(""),await ct(ve.id)}catch(C){xe(de(C))}finally{ot(null)}},[de,De,ve,Co,_o,ct,n]),Sp=(0,H.useCallback)(async p=>{let C=p.target.files?.[0];if(p.target.value="",!!C){xe(null);try{let R=await C.text();if(R.trim()===""){xe(n("kb.fileEmpty"));return}if(R.length>3e5){xe(n("kb.fileTooLarge"));return}Eo(U=>U.trim()!==""?U:C.name.replace(/\.[^.]+$/,"").slice(0,120)),Mo(R)}catch{xe(n("kb.fileReadFailed"))}}},[n]),Np=(0,H.useCallback)(async p=>{if(!(!ve||De)&&window.confirm(n("kb.docDeleteConfirm"))){ot("delete-doc"),xe(null);try{await Te("knowledge-delete-doc",{kbId:ve.id,docId:p},3e4),await ct(ve.id)}catch(C){xe(de(C))}finally{ot(null)}}},[de,De,ve,ct,n]),_p=(0,H.useCallback)(async()=>{if(!ve||De)return;let p=Ao.trim();if(p===""){xe(n("kb.queryRequired"));return}ot("query"),xe(null);try{let C=Math.min(10,Math.max(1,Math.round(Number(Io)||3))),R=await Te("knowledge-query",{kbId:ve.id,query:p,topK:C},6e4);gn(R.result)}catch(C){xe(de(C))}finally{ot(null)}},[de,De,ve,Ao,Io,n]);(0,H.useEffect)(()=>{Nt&&Ir.current?.scrollIntoView({block:"nearest",behavior:"smooth"})},[Nt]);let Ep=(0,H.useCallback)(p=>{if(G(!1),F(null),ie(null),Q({}),B(p.id),ke(`${n("run.historyView")} \xB7 ${vs(p.startedAt)}`),p.status==="success"&&p.result)L(p.result),M(null);else{L(null);let C=p.error?.message??n("run.historyFailed");M(p.error?.code?`${C}\uFF08${p.error.code}\uFF09`:C)}},[n]),Cp=(0,H.useCallback)(async()=>{if(!re&&window.confirm(n("run.clearHistoryConfirm"))){ae(!0);try{let p=await Te("run-history",{id:a,limit:20,clear:!0},3e4);j(p.runs??[]),G(!1),B(null)}catch(p){M(de(p))}finally{ae(!1)}}},[a,de,re,n]),Mp=(0,H.useCallback)(async p=>{let C=p.target.value;if(!(C===a||w!==null)&&!(_&&!window.confirm(n("toolbar.switchConfirm")))){x("load"),M(null),ke(n("status.loading"));try{let R=await Te("bootstrap",{id:C},6e4);He(R.workflow),s(R.apps??i),l(R.activeId??C),E(R.savedAt),Y(R.model),V(R.models??[]),k(R.warning??null),N(!1),ke("")}catch(R){M(de(R)),ke("")}finally{x(null)}}},[i,He,w,a,_,de,n]),Ap=(0,H.useCallback)(async()=>{if(w===null&&!(_&&!window.confirm(n("toolbar.switchConfirm")))){x("load"),M(null);try{let p=await Te("create",{name:n("toolbar.untitled")},6e4);He(p.workflow),s(p.apps),l(p.id),E(p.savedAt),k(null),N(!1),ke("")}catch(p){M(de(p))}finally{x(null)}}},[He,w,_,de,n]),Ip=(0,H.useCallback)(async()=>{if(w===null&&!(_&&!window.confirm(n("toolbar.duplicateConfirm")))){x("load"),M(null);try{let p=await Te("duplicate",{id:a},6e4);He(p.workflow),s(p.apps),l(p.id),E(p.savedAt),k(null),N(!1),ke("")}catch(p){M(de(p))}finally{x(null)}}},[He,w,a,_,de,n]),Tp=(0,H.useCallback)(async()=>{if(w===null&&window.confirm(n("toolbar.deleteConfirm"))){x("load"),M(null);try{let p=await Te("delete",{id:a},6e4);He(p.workflow),s(p.apps),l(p.activeId),E(p.savedAt),k(p.warning??null),N(!1),ke("")}catch(p){M(de(p))}finally{x(null)}}},[He,w,a,de,n]),Dp=(0,H.useCallback)(async p=>{let C=p.target.files?.[0];if(p.target.value="",!(!C||w!==null)&&!(_&&!window.confirm(n("toolbar.importConfirm")))){x("load"),M(null);try{let R=await C.text(),U;try{U=ma(R)}catch(fe){throw new Error(`DSL \u6587\u4EF6\u4E0D\u662F\u5408\u6CD5 YAML/JSON\uFF1A${fe instanceof Error?fe.message:String(fe)}`)}let X=await Te("import-dsl",{dsl:U},6e4);He(X.workflow),s(fe=>fe.map(Ze=>Ze.id===a?{...Ze,name:X.workflow.app.name}:Ze)),k(X.warnings&&X.warnings.length>0?X.warnings.join("\uFF1B"):null),N(!0),ke(n("toolbar.imported"))}catch(R){M(de(R)),ke("")}finally{x(null)}}},[He,w,a,_,de,n]),Op=(0,H.useCallback)(async()=>{if(w===null){x("save"),M(null);try{let p=await Te("export-dsl",{workflow:Zt(),saveToFile:!0},6e4);k(p.warnings&&p.warnings.length>0?p.warnings.join("\uFF1B"):null),ke(p.path?`${n("toolbar.exported")} \u2192 ${p.path}`:n("toolbar.exported"))}catch(p){M(de(p)),ke("")}finally{x(null)}}},[w,de,n,Zt]);(0,H.useEffect)(()=>{if(!v)return;let p=Ns(o,c,u),C=_t.current;if(!(C.current&&xo(p)===xo(C.current)))return Fe.current!==null&&window.clearTimeout(Fe.current),Fe.current=window.setTimeout(()=>{Fe.current=null;let R=Ns(o,c,u),U=_t.current;if(!U.current){U.current=R,bn(X=>X+1);return}xo(R)!==xo(U.current)&&(U.past=[...U.past.slice(-49),U.current],U.future=[],U.current=R,bn(X=>X+1))},350),()=>{Fe.current!==null&&(window.clearTimeout(Fe.current),Fe.current=null)}},[o,c,u,v]);let Vr=(0,H.useCallback)(()=>{Fe.current!==null&&(window.clearTimeout(Fe.current),Fe.current=null);let p=Ns(o,c,u),C=_t.current;if(!C.current){C.current=p;return}xo(p)!==xo(C.current)&&(C.past=[...C.past.slice(-49),C.current],C.future=[],C.current=p)},[o,c,u]),Kr=(0,H.useCallback)(p=>{r(p.name),d(p.nodes.map(C=>({id:C.id,type:C.type,position:{x:C.position.x,y:C.position.y},data:JSON.parse(JSON.stringify(C.data??{}))}))),m(p.edges.map(C=>{let R=Ss(C.sourceHandle);return{...C,...R?{style:R}:{}}})),b(null),N(!0),M(null)},[m,d]),Ls=(0,H.useCallback)(()=>{if(w!==null)return;Vr();let p=_t.current;if(p.past.length===0)return;let C=p.past[p.past.length-1];p.past=p.past.slice(0,-1),p.current&&(p.future=[p.current,...p.future].slice(0,50)),p.current=C,Kr(C),bn(R=>R+1)},[Kr,w,Vr]),Rs=(0,H.useCallback)(()=>{if(w!==null)return;Vr();let p=_t.current;if(p.future.length===0)return;let C=p.future[0];p.future=p.future.slice(1),p.current&&(p.past=[...p.past.slice(-49),p.current]),p.current=C,Kr(C),bn(R=>R+1)},[Kr,w,Vr]);(0,H.useEffect)(()=>{let p=C=>{if(!v||w!==null)return;let R=C.target,U=R?.tagName?.toLowerCase();if(U==="input"||U==="textarea"||U==="select"||R?.isContentEditable===!0||!(C.ctrlKey||C.metaKey))return;let X=C.key.toLowerCase();X==="z"&&!C.shiftKey?(C.preventDefault(),Ls()):(X==="z"&&C.shiftKey||X==="y")&&(C.preventDefault(),Rs())};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[w,v,Rs,Ls]);let Vl=A?`${n("toolbar.saved")} ${(()=>{try{return new Date(A).toLocaleTimeString()}catch{return""}})()}`:"",Pp=[{key:"basic",title:n("palette.section.basic"),items:[{kind:"start",label:n("palette.start"),desc:n("palette.startDesc"),glyph:"\u25B6"},{kind:"end",label:n("palette.end"),desc:n("palette.endDesc"),glyph:"\u25A0"},{kind:"answer",label:n("palette.answer"),desc:n("palette.answerDesc"),glyph:"ANS"}]},{key:"model",title:n("palette.section.model"),items:[{kind:"llm",label:n("palette.llm"),desc:n("palette.llmDesc"),glyph:"AI"},{kind:"agent",label:n("palette.agent"),desc:n("palette.agentDesc"),glyph:"AG"}]},{key:"logic",title:n("palette.section.logic"),items:[{kind:"template-transform",label:n("palette.template"),desc:n("palette.templateDesc"),glyph:"{ }"},{kind:"if-else",label:n("palette.ifElse"),desc:n("palette.ifElseDesc"),glyph:"IF"},{kind:"variable-assigner",label:n("palette.assigner"),desc:n("palette.assignerDesc"),glyph:"VAR"}]},{key:"knowledge",title:n("palette.section.knowledge"),items:[{kind:"knowledge-retrieval",label:n("palette.knowledge"),desc:n("palette.knowledgeDesc"),glyph:"KB"}]},{key:"code",title:n("palette.section.code"),items:[{kind:"code",label:n("palette.code"),desc:n("palette.codeDesc"),glyph:"</>"},{kind:"http",label:n("palette.http"),desc:n("palette.httpDesc"),glyph:"HTTP"}]}];return(0,h.jsxs)("div",{className:"workflow-canvas",children:[(0,h.jsxs)("header",{className:"wfc-toolbar",children:[(0,h.jsxs)("div",{className:"wfc-brand",children:[(0,h.jsx)("span",{className:"wfc-brand-mark","aria-hidden":"true",children:"D"}),(0,h.jsx)("span",{children:n("brand")}),(0,h.jsx)("span",{className:"wfc-brand-sub",children:n("brandSub")})]}),(0,h.jsxs)("select",{className:"wfc-app-select",value:a,onChange:Mp,disabled:w!==null||i.length===0,"aria-label":n("toolbar.apps"),title:n("toolbar.apps"),children:[i.length===0&&(0,h.jsx)("option",{value:a,children:n("toolbar.loading")}),i.map(p=>(0,h.jsx)("option",{value:p.id,children:p.name},p.id))]}),(0,h.jsx)("input",{className:"wfc-name",value:o,onChange:p=>{r(p.target.value),Ae()},placeholder:n("toolbar.untitled"),"aria-label":n("toolbar.untitled"),spellCheck:!1}),(0,h.jsx)("span",{className:"wfc-toolbar-spacer"}),(0,h.jsx)("span",{className:"wfc-status",title:Vl||void 0,children:w==="load"?n("toolbar.loading"):_?n("toolbar.dirty"):Vl||n("toolbar.default")}),(0,h.jsx)("input",{ref:Oo,type:"file",accept:".yml,.yaml,.json",style:{display:"none"},onChange:Dp}),(0,h.jsxs)("div",{className:"wfc-history",children:[(0,h.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:Ls,disabled:w!==null||!v||_t.current.past.length===0,title:`${n("toolbar.undo")} (Ctrl+Z)`,"aria-label":n("toolbar.undo"),children:(0,h.jsx)("span",{"aria-hidden":"true",children:"\u21B6"})}),(0,h.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:Rs,disabled:w!==null||!v||_t.current.future.length===0,title:`${n("toolbar.redo")} (Ctrl+Shift+Z / Ctrl+Y)`,"aria-label":n("toolbar.redo"),children:(0,h.jsx)("span",{"aria-hidden":"true",children:"\u21B7"})})]}),(0,h.jsxs)("div",{className:"wfc-toolbar-actions",children:[(0,h.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Oo.current?.click(),disabled:w!==null||!v,children:n("toolbar.import")}),(0,h.jsx)("button",{className:"wfc-btn",type:"button",onClick:Op,disabled:w!==null||!v,children:n("toolbar.export")}),(0,h.jsx)("button",{className:"wfc-btn",type:"button",onClick:Ap,disabled:w!==null||!v,children:n("toolbar.new")}),(0,h.jsx)("button",{className:"wfc-btn",type:"button",onClick:Ip,disabled:w!==null||!v,children:n("toolbar.duplicate")}),(0,h.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Tp,disabled:w!==null||!v,children:n("toolbar.delete")}),(0,h.jsx)("button",{className:"wfc-btn",type:"button",onClick:Os,disabled:w!==null,children:n("toolbar.reload")}),(0,h.jsx)("button",{className:"wfc-btn",type:"button",onClick:Ds,disabled:w!==null||!v,children:n("toolbar.save")}),(0,h.jsx)("button",{className:"wfc-btn",type:"button",onClick:yp,disabled:w!==null||!v,children:n("toolbar.monitor")}),(0,h.jsx)("button",{className:"wfc-btn",type:"button",onClick:zl,disabled:w!==null||!v,children:n("toolbar.knowledge")}),w==="run"?(0,h.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Rl,children:n("toolbar.stop")}):(0,h.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:Ps,disabled:w!==null||!v,children:n("toolbar.run")})]})]}),K&&(0,h.jsx)("div",{className:"wfc-banner is-warning",role:"status",children:K}),(0,h.jsxs)("div",{className:"wfc-main",children:[(0,h.jsxs)("aside",{className:"wfc-palette","aria-label":n("palette.title"),children:[(0,h.jsx)("div",{className:"wfc-section-title",children:n("palette.title")}),Pp.map(p=>(0,h.jsxs)(H.default.Fragment,{children:[(0,h.jsx)("div",{className:"wfc-section-title wfc-palette-section-title",children:p.title}),p.items.map(C=>(0,h.jsxs)("div",{className:`wfc-palette-item wfc-palette-${C.kind}`,draggable:!0,role:"button",tabIndex:0,onDragStart:R=>{R.dataTransfer.setData(lp,C.kind),R.dataTransfer.effectAllowed="move"},onClick:()=>Or(C.kind),onKeyDown:R=>{(R.key==="Enter"||R.key===" ")&&(R.preventDefault(),Or(C.kind))},title:`${C.desc} \xB7 ${n("palette.clickHint")}`,children:[(0,h.jsx)("span",{className:"wfc-palette-glyph","aria-hidden":"true",children:C.glyph}),(0,h.jsxs)("span",{className:"wfc-palette-text",children:[(0,h.jsx)("strong",{children:C.label}),(0,h.jsx)("small",{children:C.desc})]})]},C.kind))]},p.key)),(0,h.jsx)("p",{className:"wfc-palette-hint",children:n("palette.hint")})]}),(0,h.jsx)("div",{className:"wfc-canvas",onDragOver:Ts,onDrop:Is,"data-testid":"workflow-canvas-canvas",children:(0,h.jsx)(dp.Provider,{value:se,children:(0,h.jsxs)(Uf,{nodes:c,edges:u,nodeTypes:pp,onNodesChange:Dr,onEdgesChange:Ms,onConnect:As,onNodeClick:(p,C)=>b(C.id),onPaneClick:()=>b(null),onNodesDelete:p=>{g&&p.some(C=>C.id===g)&&b(null)},fitView:!0,fitViewOptions:{padding:.25},minZoom:.2,maxZoom:1.8,deleteKeyCode:["Backspace","Delete"],defaultEdgeOptions:{type:"default"},colorMode:"system",children:[(0,h.jsx)(Qf,{color:"var(--dsw-alias-border-l2)",gap:18,size:1}),(0,h.jsx)(ep,{showInteractive:!1})]})})}),(0,h.jsxs)("aside",{className:"wfc-inspector","aria-label":n("inspector.title"),children:[(0,h.jsx)("div",{className:"wfc-section-title",children:n("inspector.title")}),Re&&W?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsxs)("div",{className:"wfc-inspector-head",children:[(0,h.jsx)("span",{className:`wfc-kind-pill wfc-kind-${W.kind}`,children:W.kind.toUpperCase()}),(0,h.jsxs)("span",{className:"wfc-inspector-head-actions",children:[(0,h.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:zr,disabled:w!==null||!v,title:n("inspector.runToHint"),children:["\u25B6 ",n("inspector.runTo")]}),(0,h.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:gp,disabled:w!==null||!v,title:n("inspector.runSingleHint"),children:["\u25B6 ",n("inspector.runSingle")]}),(0,h.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:Hr,children:n("inspector.delete")})]})]}),(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.titleField")}),(0,h.jsx)("input",{value:W.title,onChange:p=>be({title:p.target.value}),maxLength:200})]}),(0,h.jsxs)("div",{className:"wfc-node-id",children:[n("inspector.nodeId"),": ",(0,h.jsx)("code",{children:Re.id})]}),W.kind==="start"&&(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.input")}),(0,h.jsx)("textarea",{value:W.input??"",onChange:p=>be({input:p.target.value}),rows:5,placeholder:n("run.defaultInput")})]}),W.kind==="llm"&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.systemPrompt")}),(0,h.jsx)("textarea",{value:W.systemPrompt??"",onChange:p=>be({systemPrompt:p.target.value}),rows:4,placeholder:"You are a helpful assistant."})]}),(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.prompt")}),(0,h.jsx)("textarea",{value:W.prompt??"",onChange:p=>be({prompt:p.target.value}),rows:7,placeholder:"{{input}}"}),(0,h.jsx)("small",{children:n("inspector.promptHint")})]}),Rr(),(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.temperature")}),(0,h.jsx)("input",{type:"number",min:0,max:2,step:.1,value:W.temperature??"",onChange:p=>be({temperature:p.target.value===""?void 0:Number(p.target.value)}),placeholder:"\u2014"})]}),(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.reasoningEffort")}),(0,h.jsx)("input",{value:W.reasoningEffort??"",onChange:p=>be({reasoningEffort:p.target.value===""?void 0:p.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,h.jsxs)("div",{className:"wfc-model-note",children:[(0,h.jsx)("span",{children:n("inspector.model")}),(0,h.jsx)("strong",{children:W.provider&&W.model?`${W.provider} / ${W.model}`:T?`${T.provider} / ${T.model}${T.reasoningEffort?` \xB7 ${T.reasoningEffort}`:""}`:n("inspector.modelNone")}),!W.provider&&T&&(0,h.jsx)("small",{children:n("inspector.modelDefault")})]}),(0,h.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),W.kind==="template-transform"&&(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.template")}),(0,h.jsx)("textarea",{value:W.template??"",onChange:p=>be({template:p.target.value}),rows:8,placeholder:"{{input}}"}),(0,h.jsx)("small",{children:n("inspector.templateHint")})]}),W.kind==="if-else"&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.ifElseHint")}),(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.logic")}),(0,h.jsxs)("select",{value:W.logic??"and",onChange:p=>be({logic:p.target.value==="or"?"or":"and"}),children:[(0,h.jsx)("option",{value:"and",children:n("inspector.logicAnd")}),(0,h.jsx)("option",{value:"or",children:n("inspector.logicOr")})]})]}),(W.conditions??[]).map((p,C)=>(0,h.jsxs)("div",{className:"wfc-condition",children:[(0,h.jsxs)("div",{className:"wfc-condition-head",children:[(0,h.jsxs)("span",{children:[n("inspector.condition")," ",C+1]}),(0,h.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>vn(R=>R.filter((U,X)=>X!==C)),children:n("inspector.remove")})]}),(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.conditionLeft")}),(0,h.jsx)("input",{value:p.left,onChange:R=>vn(U=>U.map((X,fe)=>fe===C?{...X,left:R.target.value}:X)),placeholder:"{{input}}"})]}),(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.conditionOperator")}),(0,h.jsx)("select",{value:p.operator,onChange:R=>vn(U=>U.map((X,fe)=>fe===C?{...X,operator:R.target.value}:X)),children:ip.map(R=>(0,h.jsx)("option",{value:R,children:n(`operator.${R}`)},R))})]}),p.operator!=="isEmpty"&&p.operator!=="isNotEmpty"&&(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.conditionRight")}),(0,h.jsx)("input",{value:p.right,onChange:R=>vn(U=>U.map((X,fe)=>fe===C?{...X,right:R.target.value}:X)),placeholder:"value"})]})]},C)),(0,h.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>vn(p=>[...p,{left:"{{input}}",operator:"contains",right:""}]),children:n("inspector.addCondition")}),(0,h.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),W.kind==="variable-assigner"&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.assignerHint")}),(W.assignments??[]).map((p,C)=>(0,h.jsxs)("div",{className:"wfc-condition",children:[(0,h.jsxs)("div",{className:"wfc-condition-head",children:[(0,h.jsxs)("span",{children:[n("inspector.assignments")," ",C+1]}),(0,h.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>Vn(R=>R.filter((U,X)=>X!==C)),children:n("inspector.remove")})]}),(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.assignmentName")}),(0,h.jsx)("input",{value:p.name,onChange:R=>Vn(U=>U.map((X,fe)=>fe===C?{...X,name:R.target.value}:X)),spellCheck:!1})]}),(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.assignmentValue")}),(0,h.jsx)("input",{value:p.value,onChange:R=>Vn(U=>U.map((X,fe)=>fe===C?{...X,value:R.target.value}:X)),placeholder:"{{input}}"})]})]},C)),(0,h.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Vn(p=>[...p,{name:`var${p.length+1}`,value:"{{input}}"}]),children:n("inspector.addAssignment")}),(0,h.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),W.kind==="agent"&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.agentTask")}),(0,h.jsx)("textarea",{value:W.prompt??"",onChange:p=>be({prompt:p.target.value}),rows:6,placeholder:"{{input}}"}),(0,h.jsx)("small",{children:n("inspector.agentTaskHint")})]}),(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.systemPrompt")}),(0,h.jsx)("textarea",{value:W.systemPrompt??"",onChange:p=>be({systemPrompt:p.target.value}),rows:4,placeholder:"You are a helpful coding agent."})]}),(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.agentPreset")}),(0,h.jsx)("input",{value:W.presetId??"",onChange:p=>be({presetId:p.target.value}),placeholder:"standard",spellCheck:!1}),(0,h.jsx)("small",{children:n("inspector.agentPresetHint")})]}),(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.agentCwd")}),(0,h.jsx)("input",{value:W.cwd??"",onChange:p=>be({cwd:p.target.value}),placeholder:"F:\\\\path\\\\to\\\\repo",spellCheck:!1}),(0,h.jsx)("small",{children:n("inspector.agentCwdHint")})]}),(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.agentTimeout")}),(0,h.jsx)("input",{type:"number",min:1e3,max:6e5,step:1e3,value:W.timeoutMs??18e4,onChange:p=>be({timeoutMs:Number(p.target.value)||void 0})})]}),(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.agentMaxSteps")}),(0,h.jsx)("input",{type:"number",min:1,max:1e3,step:1,value:W.maxSteps??"",onChange:p=>be({maxSteps:p.target.value===""?void 0:Number(p.target.value)}),placeholder:"\u2014"})]}),Rr(),(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.reasoningEffort")}),(0,h.jsx)("input",{value:W.reasoningEffort??"",onChange:p=>be({reasoningEffort:p.target.value===""?void 0:p.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,h.jsxs)("div",{className:"wfc-model-note",children:[(0,h.jsx)("span",{children:n("inspector.model")}),(0,h.jsx)("strong",{children:W.provider&&W.model?`${W.provider} / ${W.model}`:T?`${T.provider} / ${T.model}${T.reasoningEffort?` \xB7 ${T.reasoningEffort}`:""}`:n("inspector.modelNone")}),(0,h.jsx)("small",{children:n("inspector.agentModelNote")})]}),(0,h.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.agentHint")}),(0,h.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.varHint")})]}),W.kind==="code"&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.language")}),(0,h.jsxs)("select",{value:W.language??"python",onChange:p=>be({language:p.target.value==="javascript"?"javascript":"python"}),children:[(0,h.jsx)("option",{value:"python",children:"Python"}),(0,h.jsx)("option",{value:"javascript",children:"JavaScript"})]})]}),(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.code")}),(0,h.jsx)("textarea",{className:"wfc-code-input",value:W.code??"",onChange:p=>be({code:p.target.value}),rows:14,spellCheck:!1,placeholder:`def main(inputs):
    return {"text": inputs.get("input", "")}`})]}),(0,h.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.codeHint")})]}),W.kind==="http"&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.method")}),(0,h.jsx)("select",{value:W.method??"GET",onChange:p=>be({method:p.target.value}),children:sp.map(p=>(0,h.jsx)("option",{value:p,children:p},p))})]}),(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.url")}),(0,h.jsx)("input",{value:W.url??"",onChange:p=>be({url:p.target.value}),placeholder:"https://example.com/api",spellCheck:!1})]}),(W.headers??[]).map((p,C)=>(0,h.jsxs)("div",{className:"wfc-condition",children:[(0,h.jsxs)("div",{className:"wfc-condition-head",children:[(0,h.jsxs)("span",{children:[n("inspector.headers")," ",C+1]}),(0,h.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>Kn(R=>R.filter((U,X)=>X!==C)),children:n("inspector.remove")})]}),(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.headerName")}),(0,h.jsx)("input",{value:p.name,onChange:R=>Kn(U=>U.map((X,fe)=>fe===C?{...X,name:R.target.value}:X)),placeholder:"Authorization",spellCheck:!1})]}),(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.headerValue")}),(0,h.jsx)("input",{value:p.value,onChange:R=>Kn(U=>U.map((X,fe)=>fe===C?{...X,value:R.target.value}:X)),placeholder:"Bearer {{#vars.token#}}",spellCheck:!1})]})]},C)),(0,h.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Kn(p=>[...p,{name:"",value:""}]),children:n("inspector.addHeader")}),(W.method??"GET")!=="GET"&&(W.method??"GET")!=="HEAD"&&(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.body")}),(0,h.jsx)("textarea",{value:W.body??"",onChange:p=>be({body:p.target.value}),rows:5,placeholder:'{"key": "{{input}}"}',spellCheck:!1})]}),(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.timeout")}),(0,h.jsx)("input",{type:"number",min:1e3,max:12e4,step:1e3,value:W.timeoutMs??3e4,onChange:p=>be({timeoutMs:Number(p.target.value)||void 0})})]}),(0,h.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.httpHint")})]}),Po.length>0&&(0,h.jsxs)("details",{className:"wfc-vars",children:[(0,h.jsxs)("summary",{children:[n("inspector.vars")," (",Po.length,")"]}),(0,h.jsx)("div",{className:"wfc-vars-list",children:Po.map((p,C)=>(0,h.jsxs)("button",{className:"wfc-var-item",type:"button",onClick:()=>Pr(p.ref),title:n("inspector.copyVar"),children:[(0,h.jsx)("code",{children:p.ref}),(0,h.jsx)("span",{children:p.label})]},`${p.ref}-${C}`))})]}),W.kind==="knowledge-retrieval"&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.knowledgeBase")}),(0,h.jsxs)("select",{value:W.knowledgeBaseId??"",onChange:p=>be({knowledgeBaseId:p.target.value===""?void 0:p.target.value}),children:[(0,h.jsx)("option",{value:"",children:n("inspector.knowledgeNone")}),W.knowledgeBaseId&&!Mr.some(p=>p.id===W.knowledgeBaseId)&&(0,h.jsx)("option",{value:W.knowledgeBaseId,children:W.knowledgeBaseId}),Mr.map(p=>(0,h.jsxs)("option",{value:p.id,children:[p.name," (",p.documentCount," docs \xB7 ",p.chunkCount," ",n("kb.chunks"),")"]},p.id))]}),(0,h.jsx)("small",{children:n("inspector.knowledgeBaseHint")})]}),(0,h.jsx)("button",{className:"wfc-btn",type:"button",onClick:zl,children:n("inspector.knowledgeManage")}),(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.knowledgeQuery")}),(0,h.jsx)("textarea",{value:W.query??"",onChange:p=>be({query:p.target.value}),rows:4,placeholder:"{{input}}"}),(0,h.jsx)("small",{children:n("inspector.knowledgeQueryHint")})]}),(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.knowledgeTopK")}),(0,h.jsx)("input",{type:"number",min:1,max:10,step:1,value:W.topK??3,onChange:p=>be({topK:p.target.value===""?void 0:Number(p.target.value)})})]}),(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.knowledgeThreshold")}),(0,h.jsx)("input",{type:"number",min:0,step:.1,value:W.scoreThreshold??0,onChange:p=>be({scoreThreshold:p.target.value===""?void 0:Number(p.target.value)}),placeholder:"0"})]}),(0,h.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.knowledgeHint")})]}),W.kind==="answer"&&(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("inspector.answer")}),(0,h.jsx)("textarea",{value:W.answer??"",onChange:p=>be({answer:p.target.value}),rows:6,placeholder:"{{input}}"}),(0,h.jsx)("small",{children:n("inspector.answerHint")})]}),W.kind==="end"&&(0,h.jsx)("p",{className:"wfc-inspector-hint",children:n("inspector.endHint")})]}):(0,h.jsx)("p",{className:"wfc-inspector-empty",children:n("inspector.empty")})]})]}),(0,h.jsxs)("footer",{className:"wfc-run",children:[(0,h.jsxs)("div",{className:"wfc-run-head",children:[(0,h.jsx)("span",{children:n(te?"run.historyTitle":"run.title")}),(0,h.jsxs)("span",{className:"wfc-run-head-actions",children:[To&&!te&&(0,h.jsx)("span",{className:"wfc-run-status",children:To}),w==="run"&&!te&&(0,h.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Rl,children:n("run.stop")}),q.length>0&&(0,h.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{te||Qt(),G(p=>!p)},disabled:w!==null,children:te?n("run.backToResult"):`${n("run.history")} (${q.length})`}),te&&q.length>0&&(0,h.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Cp()},disabled:re,children:n("run.clearHistory")}),!te&&D&&(0,h.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{L(null),ke(""),B(null),ie(null),Q({})},children:n("run.clear")})]})]}),(0,h.jsxs)("div",{className:"wfc-run-scroll",children:[I&&!te&&(0,h.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:I}),te?q.length>0?(0,h.jsx)("div",{className:"wfc-history-list",children:q.map(p=>(0,h.jsxs)("button",{type:"button",className:`wfc-history-item${oe===p.id?" is-active":""}`,onClick:()=>Ep(p),title:up(p),children:[(0,h.jsx)("span",{className:`wfc-history-status is-${p.status}`,children:p.status==="success"?n("run.historySuccess"):n("run.historyFailed")}),(0,h.jsx)("span",{className:"wfc-history-time",children:vs(p.startedAt)}),(0,h.jsxs)("span",{className:"wfc-history-ms",children:[p.ms," ms",p.source==="stream"?` \xB7 ${n("run.historyStream")}`:""]}),(0,h.jsx)("span",{className:"wfc-history-preview",children:up(p)||n("run.empty")})]},p.id))}):(0,h.jsx)("div",{className:"wfc-run-empty",children:n("run.historyEmpty")}):D?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)("div",{className:"wfc-run-output-label",children:Z?`${n(Z.kind==="single"?"run.singleOutput":"run.previewOutput")} \xB7 ${Z.title}`:n("run.output")}),Z&&(0,h.jsx)("div",{className:"wfc-preview-note",children:n(Z.kind==="single"?"run.singleHint":"run.previewHint")}),(0,h.jsx)("div",{className:"wfc-run-output",children:D.output||n("run.empty")}),(0,h.jsx)("div",{className:"wfc-steps",children:D.steps.map((p,C)=>(0,h.jsxs)("details",{className:"wfc-step",children:[(0,h.jsxs)("summary",{children:[(0,h.jsx)("span",{className:`wfc-step-dot wfc-step-${p.nodeType}`}),(0,h.jsx)("span",{children:p.title}),(0,h.jsxs)("span",{className:"wfc-step-meta",children:[p.branch&&(0,h.jsx)("span",{className:`wfc-branch-chip is-${p.branch}`,children:p.branch==="true"?n("run.branchTrue"):n("run.branchFalse")}),p.provider&&p.model?`${p.provider}/${p.model} \xB7 `:"",p.ms," ms"]})]}),(0,h.jsxs)("div",{className:"wfc-step-body",children:[(0,h.jsxs)("div",{children:[(0,h.jsx)("span",{children:"input"}),(0,h.jsx)("pre",{children:p.input||"\u2014"})]}),(0,h.jsxs)("div",{children:[(0,h.jsx)("span",{children:"output"}),(0,h.jsx)("pre",{children:p.output||"\u2014"})]}),p.fields&&Object.keys(p.fields).length>0&&(0,h.jsxs)("div",{children:[(0,h.jsx)("span",{children:"fields"}),(0,h.jsx)("pre",{children:Object.entries(p.fields).map(([R,U])=>`${R}=${U}`).join(`
`)})]})]})]},`${p.nodeId}-${C}`))}),D.variables&&Object.keys(D.variables).length>0&&(0,h.jsxs)("div",{className:"wfc-usage",children:[n("run.variables"),": ",Object.entries(D.variables).map(([p,C])=>`${p}=${C}`).join(" \xB7 ")]}),D.usage&&(0,h.jsxs)("div",{className:"wfc-usage",children:["tokens: ",D.usage.inputTokens??0," in / ",D.usage.outputTokens??0," out"]})]}):P?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsxs)("div",{className:"wfc-run-output-label",children:[n("run.live"),$r&&(0,h.jsxs)("span",{className:"wfc-run-live-node",children:[" \xB7 ",$r.title]})]}),(0,h.jsx)("div",{className:"wfc-run-output wfc-run-live","aria-live":"polite",children:Lr?(0,h.jsxs)(h.Fragment,{children:[Lr,(0,h.jsx)("span",{className:"wfc-caret","aria-hidden":"true"})]}):(0,h.jsx)("span",{className:"wfc-run-waiting",children:n("run.liveWaiting")})}),(0,h.jsx)("div",{className:"wfc-live-nodes",children:P.nodes.map(p=>(0,h.jsxs)("div",{className:`wfc-live-node is-${p.status}`,children:[(0,h.jsx)("span",{className:`wfc-step-dot wfc-step-${p.nodeType}`}),(0,h.jsx)("span",{children:p.title}),(0,h.jsx)("span",{className:"wfc-live-state",children:p.status==="running"?n("run.nodeRunning"):n("run.nodeDone")})]},`${p.nodeId}-${p.index}`))})]}):(0,h.jsx)("div",{className:"wfc-run-empty",children:I?"":To||n("run.hint")})]})]}),Me&&(0,h.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:Hl,children:(0,h.jsxs)("div",{className:"wfc-monitor",role:"dialog","aria-modal":"true","aria-label":n("monitor.title"),onClick:p=>p.stopPropagation(),children:[(0,h.jsxs)("div",{className:"wfc-monitor-head",children:[(0,h.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,h.jsx)("strong",{children:n("monitor.title")}),(0,h.jsxs)("span",{children:[n("monitor.subtitle")," \xB7 ",n("monitor.retention")]})]}),(0,h.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,h.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{$s()},disabled:nt,children:n("monitor.refresh")}),(0,h.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Hl,children:n("monitor.close")})]})]}),(0,h.jsxs)("div",{className:"wfc-monitor-scroll",children:[kt&&(0,h.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:`${n("monitor.error")}\uFF1A${kt}`}),nt&&!we?(0,h.jsx)("div",{className:"wfc-run-empty",children:n("monitor.loading")}):we?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsxs)("div",{className:"wfc-monitor-cards",children:[(0,h.jsxs)("div",{className:"wfc-monitor-card",children:[(0,h.jsx)("span",{children:n("monitor.totalRuns")}),(0,h.jsx)("strong",{children:we.totals.runs}),(0,h.jsxs)("small",{children:[n("monitor.success")," ",we.totals.success," \xB7 ",n("monitor.failed")," ",we.totals.error," \xB7 ",n("monitor.cancelled")," ",we.totals.cancelled]})]}),(0,h.jsxs)("div",{className:"wfc-monitor-card",children:[(0,h.jsx)("span",{children:n("monitor.successRate")}),(0,h.jsx)("strong",{children:cp(we.totals.successRate)}),(0,h.jsxs)("small",{children:[we.totals.appsWithRuns," / ",we.totals.apps," ",n("monitor.appsWithRuns")]})]}),(0,h.jsxs)("div",{className:"wfc-monitor-card",children:[(0,h.jsx)("span",{children:n("monitor.avgDuration")}),(0,h.jsx)("strong",{children:we.totals.avgMs===null?"\u2014":xs(we.totals.avgMs)}),(0,h.jsxs)("small",{children:[n("monitor.totalDuration")," ",xs(we.totals.totalMs)]})]}),(0,h.jsxs)("div",{className:"wfc-monitor-card",children:[(0,h.jsx)("span",{children:n("monitor.totalTokens")}),(0,h.jsx)("strong",{children:ks(we.totals.totalTokens)}),(0,h.jsxs)("small",{children:[n("monitor.inputTokens")," ",ks(we.totals.inputTokens)," \xB7 ",n("monitor.outputTokens")," ",ks(we.totals.outputTokens)]})]})]}),(0,h.jsxs)("div",{className:"wfc-monitor-section-title",children:[n("monitor.byWorkflow")," (",we.apps.length,")"]}),(0,h.jsxs)("div",{className:"wfc-monitor-apps",children:[(0,h.jsxs)("div",{className:"wfc-monitor-app-row is-head",children:[(0,h.jsx)("span",{children:n("monitor.appColumn")}),(0,h.jsx)("span",{children:n("monitor.runs")}),(0,h.jsx)("span",{children:n("monitor.rate")}),(0,h.jsx)("span",{children:n("monitor.avg")}),(0,h.jsx)("span",{children:n("monitor.tokens")}),(0,h.jsx)("span",{children:n("monitor.lastRun")})]}),we.apps.map(p=>(0,h.jsxs)("div",{className:"wfc-monitor-app-row",title:p.appId,children:[(0,h.jsx)("span",{className:"wfc-monitor-app-name",children:p.appName}),(0,h.jsx)("span",{children:p.runs}),(0,h.jsx)("span",{children:cp(p.successRate)}),(0,h.jsx)("span",{children:p.avgMs===null?"\u2014":xs(p.avgMs)}),(0,h.jsx)("span",{children:ks(p.totalTokens)}),(0,h.jsx)("span",{children:p.lastRunAt?vs(p.lastRunAt):"\u2014"})]},p.appId))]}),(0,h.jsxs)("div",{className:"wfc-monitor-section-title",children:[n("monitor.recentRuns")," (",we.recent.length,")"]}),we.recent.length===0?(0,h.jsx)("div",{className:"wfc-run-empty",children:n("monitor.empty")}):(0,h.jsx)("div",{className:"wfc-monitor-recent",children:we.recent.map(p=>(0,h.jsxs)("div",{className:"wfc-monitor-recent-row",children:[(0,h.jsx)("span",{className:`wfc-history-status is-${p.status}`,children:p.status==="success"?n("monitor.success"):p.cancelled?n("monitor.cancelled"):n("monitor.failed")}),(0,h.jsx)("span",{className:"wfc-monitor-recent-app",children:p.appName}),(0,h.jsxs)("span",{className:"wfc-monitor-recent-time",children:[vs(p.startedAt)," \xB7 ",xs(p.ms)]}),(0,h.jsx)("span",{className:"wfc-monitor-recent-preview",title:p.preview||void 0,children:p.preview||n("monitor.empty")})]},`${p.appId}-${p.id}`))})]}):(0,h.jsx)("div",{className:"wfc-run-empty",children:n("monitor.empty")})]})]})}),Ke&&(0,h.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:Bl,children:(0,h.jsxs)("div",{className:"wfc-kb",role:"dialog","aria-modal":"true","aria-label":n("kb.title"),onClick:p=>p.stopPropagation(),children:[(0,h.jsxs)("div",{className:"wfc-monitor-head",children:[(0,h.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,h.jsx)("strong",{children:n("kb.title")}),(0,h.jsx)("span",{children:n("kb.subtitle")})]}),(0,h.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,h.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{ct(Rn??void 0)},disabled:Sr||De!==null,children:n("kb.refresh")}),(0,h.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Bl,children:n("kb.close")})]})]}),(0,h.jsxs)("div",{className:"wfc-kb-body",children:[_r&&(0,h.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:_r}),(0,h.jsxs)("div",{className:"wfc-kb-layout",children:[(0,h.jsxs)("aside",{className:"wfc-kb-side",children:[(0,h.jsxs)("div",{className:"wfc-kb-section-title",children:[n("kb.title")," (",Ye.length,")"]}),(0,h.jsxs)("div",{className:"wfc-kb-create",children:[(0,h.jsx)("input",{value:So,onChange:p=>Er(p.target.value),placeholder:n("kb.name"),"aria-label":n("kb.name")}),(0,h.jsx)("input",{value:No,onChange:p=>Cr(p.target.value),placeholder:n("kb.description"),"aria-label":n("kb.description")}),(0,h.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{vp()},disabled:De!==null,children:n("kb.create")})]}),(0,h.jsx)("div",{className:"wfc-kb-list",children:Sr&&Ye.length===0?(0,h.jsx)("div",{className:"wfc-run-empty",children:n("kb.loading")}):Ye.length===0?(0,h.jsx)("div",{className:"wfc-run-empty",children:n("kb.empty")}):Ye.map(p=>(0,h.jsxs)("button",{type:"button",className:`wfc-kb-item${p.id===Rn?" is-active":""}`,onClick:()=>bp(p.id),title:p.description||p.name,children:[(0,h.jsx)("span",{className:"wfc-kb-item-name",children:p.name}),(0,h.jsxs)("span",{className:"wfc-kb-item-meta",children:[p.documentCount," docs \xB7 ",p.chunkCount," ",n("kb.chunks")]})]},p.id))})]}),(0,h.jsx)("section",{className:"wfc-kb-main",children:_s&&!ve?(0,h.jsx)("div",{className:"wfc-run-empty",children:n("kb.loading")}):ve?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsxs)("div",{className:"wfc-kb-detail-head",children:[(0,h.jsxs)("div",{className:"wfc-kb-detail-titles",children:[(0,h.jsx)("strong",{children:ve.name}),ve.description&&(0,h.jsx)("span",{children:ve.description}),(0,h.jsxs)("small",{children:[ve.documentCount," docs \xB7 ",ve.chunkCount," ",n("kb.chunks")]})]}),(0,h.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:()=>{xp()},disabled:De!==null,children:n("kb.kbDelete")})]}),(0,h.jsxs)("div",{className:"wfc-kb-section-title",children:[n("kb.documents")," (",ve.documents.length,")"]}),(0,h.jsx)("div",{className:"wfc-kb-docs",children:ve.documents.length===0?(0,h.jsx)("div",{className:"wfc-run-empty",children:n("kb.noDocs")}):ve.documents.map(p=>(0,h.jsxs)("div",{className:"wfc-kb-doc",children:[(0,h.jsxs)("div",{className:"wfc-kb-doc-info",children:[(0,h.jsx)("strong",{children:p.title}),(0,h.jsxs)("small",{children:[p.chars," chars \xB7 ",p.chunks," ",n("kb.chunks")]})]}),(0,h.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Np(p.id)},disabled:De!==null,children:n("kb.docDelete")})]},p.id))}),(0,h.jsx)("div",{className:"wfc-kb-section-title",children:n("kb.addDoc")}),(0,h.jsxs)("div",{className:"wfc-kb-form",children:[(0,h.jsxs)("div",{className:"wfc-kb-form-tools",children:[(0,h.jsx)("input",{ref:Tr,type:"file",accept:".txt,.md,.markdown,.json,.csv,.log",style:{display:"none"},onChange:p=>{Sp(p)}}),(0,h.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Tr.current?.click(),disabled:De!==null,children:n("kb.pickFile")}),(0,h.jsx)("span",{children:n("kb.pickFileHint")})]}),(0,h.jsx)("input",{value:_o,onChange:p=>Eo(p.target.value),placeholder:n("kb.docTitlePlaceholder"),"aria-label":n("kb.docTitle")}),(0,h.jsx)("textarea",{value:Co,onChange:p=>Mo(p.target.value),placeholder:n("kb.docTextPlaceholder"),"aria-label":n("kb.docText"),rows:5}),(0,h.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{kp()},disabled:De!==null,children:n("kb.docAdd")})]}),(0,h.jsx)("div",{className:"wfc-kb-section-title",children:n("kb.testTitle")}),(0,h.jsxs)("div",{className:"wfc-kb-query",children:[(0,h.jsx)("input",{value:Ao,onChange:p=>Es(p.target.value),placeholder:n("kb.queryPlaceholder"),"aria-label":n("kb.query")}),(0,h.jsxs)("label",{className:"wfc-kb-topk",children:[(0,h.jsx)("span",{children:n("kb.topK")}),(0,h.jsx)("input",{type:"number",min:1,max:10,value:Io,onChange:p=>Cs(Number(p.target.value)||3),"aria-label":n("kb.topK")})]}),(0,h.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{_p()},disabled:De!==null,children:n(De==="query"?"kb.searching":"kb.search")})]}),Nt&&(0,h.jsxs)("div",{className:"wfc-kb-results",ref:Ir,children:[(0,h.jsxs)("div",{className:"wfc-kb-result-meta",children:[Nt.totalChunks," ",n("kb.totalChunks")," \xB7 Top ",Nt.topK," \xB7 ",Nt.tookMs," ms"]}),Nt.hits.length===0?(0,h.jsx)("div",{className:"wfc-run-empty",children:n("kb.noHits")}):Nt.hits.map((p,C)=>(0,h.jsxs)("div",{className:"wfc-kb-hit",children:[(0,h.jsxs)("div",{className:"wfc-kb-hit-head",children:[(0,h.jsxs)("span",{className:"wfc-kb-hit-rank",children:["#",C+1]}),(0,h.jsx)("strong",{children:p.title}),(0,h.jsxs)("span",{className:"wfc-kb-hit-meta",children:["chunk ",p.chunkIndex+1," \xB7 ",n("kb.score")," ",p.score.toFixed(3)]})]}),(0,h.jsx)("div",{className:"wfc-kb-hit-text",children:p.text})]},`${p.documentId}-${p.chunkIndex}-${C}`))]})]}):(0,h.jsx)("div",{className:"wfc-run-empty",children:n("kb.selectHint")})})]})]})]})}),ne&&Re&&W&&(0,h.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:Ll,children:(0,h.jsxs)("div",{className:"wfc-single",role:"dialog","aria-modal":"true","aria-label":n("single.title"),onClick:p=>p.stopPropagation(),children:[(0,h.jsxs)("div",{className:"wfc-monitor-head",children:[(0,h.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,h.jsxs)("strong",{children:[n("single.title")," \xB7 ",W.title]}),(0,h.jsx)("span",{children:n("single.desc")})]}),(0,h.jsx)("span",{className:"wfc-monitor-head-actions",children:(0,h.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Ll,children:n("single.cancel")})})]}),(0,h.jsxs)("div",{className:"wfc-single-body",children:[(0,h.jsxs)("label",{className:"wfc-field",children:[(0,h.jsx)("span",{children:n("single.input")}),(0,h.jsx)("textarea",{value:ue,onChange:p=>me(p.target.value),rows:5,placeholder:"{{input}}"})]}),(0,h.jsx)("p",{className:"wfc-inspector-hint",children:n("single.note")}),(0,h.jsx)("div",{className:"wfc-single-actions",children:(0,h.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:wp,disabled:w!==null,children:n("single.run")})})]})]})})]})}function mp(){return(0,h.jsxs)("svg",{viewBox:"0 0 20 20",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"1.4","aria-hidden":"true",children:[(0,h.jsx)("rect",{x:"2.2",y:"7.2",width:"5.6",height:"5.6",rx:"1.6"}),(0,h.jsx)("rect",{x:"12.2",y:"2.6",width:"5.6",height:"5.6",rx:"1.6"}),(0,h.jsx)("rect",{x:"12.2",y:"11.8",width:"5.6",height:"5.6",rx:"1.6"}),(0,h.jsx)("path",{d:"M7.8 10h1.6c1.1 0 1.6-.5 1.6-1.6V5.4h1.2M9.4 10h1.6c1.1 0 1.6.5 1.6 1.6v2.9h-0.4",strokeLinecap:"round",strokeLinejoin:"round"})]})}var Cv=["slots","locale"];function Mv(e){let t=e.locale;e.effect(()=>t.register(kr,{zh:$l,en:vv}),"workflow-canvas: locale dictionaries"),e.effect(()=>{let r=document.createElement("style");return r.dataset.plugin="dsh-workflow-canvas",r.textContent=`${np}
${op}`,document.head.appendChild(r),()=>{r.remove()}},"workflow-canvas: styles");let n=t.bind(kr),o=()=>(0,h.jsx)(Ol,{children:(0,h.jsx)(hp,{locale:t})});e.slots.inject("main",()=>e.slots.register({name:"main",key:Pl,locale:kr},o)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:Pl,order:20,locale:kr,label:()=>n("panel")},mp))}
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
