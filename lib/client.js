var module = { exports: {} }; var exports = module.exports;Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
window.__ModuleLoader__.load({ id: "dsh-workflow-canvas", factory: (require) => {
"use strict";var Og=Object.create;var hr=Object.defineProperty;var Mg=Object.getOwnPropertyDescriptor;var Dg=Object.getOwnPropertyNames;var Pg=Object.getPrototypeOf,$g=Object.prototype.hasOwnProperty;var Lg=(e,n,t)=>n in e?hr(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var $i=(e,n)=>()=>(n||e((n={exports:{}}).exports,n),n.exports),Rg=(e,n)=>{for(var t in n)hr(e,t,{get:n[t],enumerable:!0})},xu=(e,n,t,o)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of Dg(n))!$g.call(e,r)&&r!==t&&hr(e,r,{get:()=>n[r],enumerable:!(o=Mg(n,r))||o.enumerable});return e};var Ra=(e,n,t)=>(t=e!=null?Og(Pg(e)):{},xu(n||!e||!e.__esModule?hr(t,"default",{value:e,enumerable:!0}):t,e)),Hg=e=>xu(hr({},"__esModule",{value:!0}),e);var Ha=(e,n,t)=>Lg(e,typeof n!="symbol"?n+"":n,t);var lf=$i(af=>{"use strict";var Uo=require("react");function M0(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var D0=typeof Object.is=="function"?Object.is:M0,P0=Uo.useState,$0=Uo.useEffect,L0=Uo.useLayoutEffect,R0=Uo.useDebugValue;function H0(e,n){var t=n(),o=P0({inst:{value:t,getSnapshot:n}}),r=o[0].inst,i=o[1];return L0(function(){r.value=t,r.getSnapshot=n,Ec(r)&&i({inst:r})},[e,t,n]),$0(function(){return Ec(r)&&i({inst:r}),e(function(){Ec(r)&&i({inst:r})})},[e]),R0(t),t}function Ec(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!D0(e,t)}catch{return!0}}function V0(e,n){return n()}var F0=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?V0:H0;af.useSyncExternalStore=Uo.useSyncExternalStore!==void 0?Uo.useSyncExternalStore:F0});var uf=$i((FI,cf)=>{"use strict";cf.exports=lf()});var pf=$i(df=>{"use strict";var ra=require("react"),z0=uf();function B0(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var j0=typeof Object.is=="function"?Object.is:B0,U0=z0.useSyncExternalStore,q0=ra.useRef,K0=ra.useEffect,W0=ra.useMemo,Y0=ra.useDebugValue;df.useSyncExternalStoreWithSelector=function(e,n,t,o,r){var i=q0(null);if(i.current===null){var a={hasValue:!1,value:null};i.current=a}else a=i.current;i=W0(function(){function u(h){if(!d){if(d=!0,f=h,h=o(h),r!==void 0&&a.hasValue){var y=a.value;if(r(y,h))return m=y}return m=h}if(y=m,j0(f,h))return y;var g=o(h);return r!==void 0&&r(y,g)?(f=h,y):(f=h,m=g)}var d=!1,f,m,p=t===void 0?null:t;return[function(){return u(n())},p===null?void 0:function(){return u(p())}]},[n,t,o,r]);var l=U0(e,i[0],i[1]);return K0(function(){a.hasValue=!0,a.value=l},[l]),Y0(l),l}});var mf=$i((BI,ff)=>{"use strict";ff.exports=pf()});var eN={};Rg(eN,{PANEL_ID:()=>eu,StudioIcon:()=>Eh,StudioNodeView:()=>Be,StudioPage:()=>Nh,apply:()=>QS,inject:()=>ZS,nodeTypes:()=>Sh});module.exports=Hg(eN);var L=Ra(require("react"),1);var Li=Symbol.for("yaml.alias"),Ri=Symbol.for("yaml.document"),At=Symbol.for("yaml.map"),Va=Symbol.for("yaml.pair"),bt=Symbol.for("yaml.scalar"),rn=Symbol.for("yaml.seq"),ut=Symbol.for("yaml.node.type"),Ot=e=>!!e&&typeof e=="object"&&e[ut]===Li,Wt=e=>!!e&&typeof e=="object"&&e[ut]===Ri,Mt=e=>!!e&&typeof e=="object"&&e[ut]===At,Ae=e=>!!e&&typeof e=="object"&&e[ut]===Va,Ce=e=>!!e&&typeof e=="object"&&e[ut]===bt,Dt=e=>!!e&&typeof e=="object"&&e[ut]===rn;function $e(e){if(e&&typeof e=="object")switch(e[ut]){case At:case rn:return!0}return!1}function Oe(e){if(e&&typeof e=="object")switch(e[ut]){case Li:case At:case bt:case rn:return!0}return!1}var Hi=e=>(Ce(e)||$e(e))&&!!e.anchor;var mt=Symbol("break visit"),ku=Symbol("skip children"),Yt=Symbol("remove node");function Gt(e,n){let t=Su(n);Wt(e)?ho(null,e.contents,t,Object.freeze([e]))===Yt&&(e.contents=null):ho(null,e,t,Object.freeze([]))}Gt.BREAK=mt;Gt.SKIP=ku;Gt.REMOVE=Yt;function ho(e,n,t,o){let r=Nu(e,n,t,o);if(Oe(r)||Ae(r))return Eu(e,o,r),ho(e,r,t,o);if(typeof r!="symbol"){if($e(n)){o=Object.freeze(o.concat(n));for(let i=0;i<n.items.length;++i){let a=ho(i,n.items[i],t,o);if(typeof a=="number")i=a-1;else{if(a===mt)return mt;a===Yt&&(n.items.splice(i,1),i-=1)}}}else if(Ae(n)){o=Object.freeze(o.concat(n));let i=ho("key",n.key,t,o);if(i===mt)return mt;i===Yt&&(n.key=null);let a=ho("value",n.value,t,o);if(a===mt)return mt;a===Yt&&(n.value=null)}}return r}async function Vi(e,n){let t=Su(n);Wt(e)?await go(null,e.contents,t,Object.freeze([e]))===Yt&&(e.contents=null):await go(null,e,t,Object.freeze([]))}Vi.BREAK=mt;Vi.SKIP=ku;Vi.REMOVE=Yt;async function go(e,n,t,o){let r=await Nu(e,n,t,o);if(Oe(r)||Ae(r))return Eu(e,o,r),go(e,r,t,o);if(typeof r!="symbol"){if($e(n)){o=Object.freeze(o.concat(n));for(let i=0;i<n.items.length;++i){let a=await go(i,n.items[i],t,o);if(typeof a=="number")i=a-1;else{if(a===mt)return mt;a===Yt&&(n.items.splice(i,1),i-=1)}}}else if(Ae(n)){o=Object.freeze(o.concat(n));let i=await go("key",n.key,t,o);if(i===mt)return mt;i===Yt&&(n.key=null);let a=await go("value",n.value,t,o);if(a===mt)return mt;a===Yt&&(n.value=null)}}return r}function Su(e){return typeof e=="object"&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function Nu(e,n,t,o){if(typeof t=="function")return t(e,n,o);if(Mt(n))return t.Map?.(e,n,o);if(Dt(n))return t.Seq?.(e,n,o);if(Ae(n))return t.Pair?.(e,n,o);if(Ce(n))return t.Scalar?.(e,n,o);if(Ot(n))return t.Alias?.(e,n,o)}function Eu(e,n,t){let o=n[n.length-1];if($e(o))o.items[e]=t;else if(Ae(o))e==="key"?o.key=t:o.value=t;else if(Wt(o))o.contents=t;else{let r=Ot(o)?"alias":"scalar";throw new Error(`Cannot replace node with ${r} parent`)}}var Vg={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},Fg=e=>e.replace(/[!,[\]{}]/g,n=>Vg[n]),Jt=class e{constructor(n,t){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,n),this.tags=Object.assign({},e.defaultTags,t)}clone(){let n=new e(this.yaml,this.tags);return n.docStart=this.docStart,n}atDocument(){let n=new e(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},e.defaultTags);break}return n}add(n,t){this.atNextDocument&&(this.yaml={explicit:e.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},e.defaultTags),this.atNextDocument=!1);let o=n.trim().split(/[ \t]+/),r=o.shift();switch(r){case"%TAG":{if(o.length!==2&&(t(0,"%TAG directive should contain exactly two parts"),o.length<2))return!1;let[i,a]=o;return this.tags[i]=a,!0}case"%YAML":{if(this.yaml.explicit=!0,o.length!==1)return t(0,"%YAML directive should contain exactly one part"),!1;let[i]=o;if(i==="1.1"||i==="1.2")return this.yaml.version=i,!0;{let a=/^\d+\.\d+$/.test(i);return t(6,`Unsupported YAML version ${i}`,a),!1}}default:return t(0,`Unknown directive ${r}`,!0),!1}}tagName(n,t){if(n==="!")return"!";if(n[0]!=="!")return t(`Not a valid tag: ${n}`),null;if(n[1]==="<"){let a=n.slice(2,-1);return a==="!"||a==="!!"?(t(`Verbatim tags aren't resolved, so ${n} is invalid.`),null):(n[n.length-1]!==">"&&t("Verbatim tags must end with a >"),a)}let[,o,r]=n.match(/^(.*!)([^!]*)$/s);r||t(`The ${n} tag has no suffix`);let i=this.tags[o];if(i)try{return i+decodeURIComponent(r)}catch(a){return t(String(a)),null}return o==="!"?n:(t(`Could not resolve tag: ${n}`),null)}tagString(n){for(let[t,o]of Object.entries(this.tags))if(n.startsWith(o))return t+Fg(n.substring(o.length));return n[0]==="!"?n:`!<${n}>`}toString(n){let t=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],o=Object.entries(this.tags),r;if(n&&o.length>0&&Oe(n.contents)){let i={};Gt(n.contents,(a,l)=>{Oe(l)&&l.tag&&(i[l.tag]=!0)}),r=Object.keys(i)}else r=[];for(let[i,a]of o)i==="!!"&&a==="tag:yaml.org,2002:"||(!n||r.some(l=>l.startsWith(a)))&&t.push(`%TAG ${i} ${a}`);return t.join(`
`)}};Jt.defaultYaml={explicit:!1,version:"1.2"};Jt.defaultTags={"!!":"tag:yaml.org,2002:"};function Fi(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let t=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw new Error(t)}return!0}function Fa(e){let n=new Set;return Gt(e,{Value(t,o){o.anchor&&n.add(o.anchor)}}),n}function za(e,n){for(let t=1;;++t){let o=`${e}${t}`;if(!n.has(o))return o}}function _u(e,n){let t=[],o=new Map,r=null;return{onAnchor:i=>{t.push(i),r??(r=Fa(e));let a=za(n,r);return r.add(a),a},setAnchors:()=>{for(let i of t){let a=o.get(i);if(typeof a=="object"&&a.anchor&&(Ce(a.node)||$e(a.node)))a.node.anchor=a.anchor;else{let l=new Error("Failed to resolve repeated object (this should not happen)");throw l.source=i,l}}},sourceObjects:o}}function vn(e,n,t,o){if(o&&typeof o=="object")if(Array.isArray(o))for(let r=0,i=o.length;r<i;++r){let a=o[r],l=vn(e,o,String(r),a);l===void 0?delete o[r]:l!==a&&(o[r]=l)}else if(o instanceof Map)for(let r of Array.from(o.keys())){let i=o.get(r),a=vn(e,o,r,i);a===void 0?o.delete(r):a!==i&&o.set(r,a)}else if(o instanceof Set)for(let r of Array.from(o)){let i=vn(e,o,r,r);i===void 0?o.delete(r):i!==r&&(o.delete(r),o.add(i))}else for(let[r,i]of Object.entries(o)){let a=vn(e,o,r,i);a===void 0?delete o[r]:a!==i&&(o[r]=a)}return e.call(n,t,o)}function Ze(e,n,t){if(Array.isArray(e))return e.map((o,r)=>Ze(o,String(r),t));if(e&&typeof e.toJSON=="function"){if(!t||!Hi(e))return e.toJSON(n,t);let o={aliasCount:0,count:1,res:void 0};t.anchors.set(e,o),t.onCreate=i=>{o.res=i,delete t.onCreate};let r=e.toJSON(n,t);return t.onCreate&&t.onCreate(r),r}return typeof e=="bigint"&&!t?.keep?Number(e):e}var xn=class{constructor(n){Object.defineProperty(this,ut,{value:n})}clone(){let n=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(n.range=this.range.slice()),n}toJS(n,{mapAsMap:t,maxAliasCount:o,onAnchor:r,reviver:i}={}){if(!Wt(n))throw new TypeError("A document argument is required");let a={anchors:new Map,doc:n,keep:!0,mapAsMap:t===!0,mapKeyWarned:!1,maxAliasCount:typeof o=="number"?o:100},l=Ze(this,"",a);if(typeof r=="function")for(let{count:u,res:d}of a.anchors.values())r(d,u);return typeof i=="function"?vn(i,{"":l},"",l):l}};var sn=class extends xn{constructor(n){super(Li),this.source=n,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(n,t){if(t?.maxAliasCount===0)throw new ReferenceError("Alias resolution is disabled");let o;t?.aliasResolveCache?o=t.aliasResolveCache:(o=[],Gt(n,{Node:(i,a)=>{(Ot(a)||Hi(a))&&o.push(a)}}),t&&(t.aliasResolveCache=o));let r;for(let i of o){if(i===this)break;i.anchor===this.source&&(r=i)}if(r&&t){let{anchors:i,doc:a,maxAliasCount:l}=t,u=i.get(r);if(u||(Ze(r,null,t),u=i.get(r)),u?.res===void 0){let d="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(d)}if(l>=0&&(u.count+=1,u.aliasCount===0&&(u.aliasCount=zi(a,r,i)),u.count*u.aliasCount>l)){let d="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(d)}}return r}toJSON(n,t){if(!t)return{source:this.source};let o=this.resolve(t.doc,t);if(!o){let r=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(r)}return t.anchors.get(o).res}toString(n,t,o){let r=`*${this.source}`;if(n){if(Fi(this.source),n.options.verifyAliasOrder&&!n.anchors.has(this.source)){let i=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(i)}if(n.implicitKey)return`${r} `}return r}};function zi(e,n,t){if(Ot(n)){let o=n.resolve(e),r=t&&o&&t.get(o);return r?r.count*r.aliasCount:0}else if($e(n)){let o=0;for(let r of n.items){let i=zi(e,r,t);i>o&&(o=i)}return o}else if(Ae(n)){let o=zi(e,n.key,t),r=zi(e,n.value,t);return Math.max(o,r)}return 1}var Bi=e=>!e||typeof e!="function"&&typeof e!="object",ge=class extends xn{constructor(n){super(bt),this.value=n}toJSON(n,t){return t?.keep?this.value:Ze(this.value,n,t)}toString(){return String(this.value)}};ge.BLOCK_FOLDED="BLOCK_FOLDED";ge.BLOCK_LITERAL="BLOCK_LITERAL";ge.PLAIN="PLAIN";ge.QUOTE_DOUBLE="QUOTE_DOUBLE";ge.QUOTE_SINGLE="QUOTE_SINGLE";var zg="tag:yaml.org,2002:";function Bg(e,n,t){if(n){let o=t.filter(i=>i.tag===n),r=o.find(i=>!i.format)??o[0];if(!r)throw new Error(`Tag ${n} not found`);return r}return t.find(o=>o.identify?.(e)&&!o.format)}function an(e,n,t){if(Wt(e)&&(e=e.contents),Oe(e))return e;if(Ae(e)){let m=t.schema[At].createNode?.(t.schema,null,t);return m.items.push(e),m}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<"u"&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:o,onAnchor:r,onTagObj:i,schema:a,sourceObjects:l}=t,u;if(o&&e&&typeof e=="object"){if(u=l.get(e),u)return u.anchor??(u.anchor=r(e)),new sn(u.anchor);u={anchor:null,node:null},l.set(e,u)}n?.startsWith("!!")&&(n=zg+n.slice(2));let d=Bg(e,n,a.tags);if(!d){if(e&&typeof e.toJSON=="function"&&(e=e.toJSON()),!e||typeof e!="object"){let m=new ge(e);return u&&(u.node=m),m}d=e instanceof Map?a[At]:Symbol.iterator in Object(e)?a[rn]:a[At]}i&&(i(d),delete t.onTagObj);let f=d?.createNode?d.createNode(t.schema,e,t):typeof d?.nodeClass?.from=="function"?d.nodeClass.from(t.schema,e,t):new ge(e);return n?f.tag=n:d.default||(f.tag=d.tag),u&&(u.node=f),f}function gr(e,n,t){let o=t;for(let r=n.length-1;r>=0;--r){let i=n[r];if(typeof i=="number"&&Number.isInteger(i)&&i>=0){let a=[];a[i]=o,o=a}else o=new Map([[i,o]])}return an(o,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:e,sourceObjects:new Map})}var bo=e=>e==null||typeof e=="object"&&!!e[Symbol.iterator]().next().done,wo=class extends xn{constructor(n,t){super(n),Object.defineProperty(this,"schema",{value:t,configurable:!0,enumerable:!1,writable:!0})}clone(n){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return n&&(t.schema=n),t.items=t.items.map(o=>Oe(o)||Ae(o)?o.clone(n):o),this.range&&(t.range=this.range.slice()),t}addIn(n,t){if(bo(n))this.add(t);else{let[o,...r]=n,i=this.get(o,!0);if($e(i))i.addIn(r,t);else if(i===void 0&&this.schema)this.set(o,gr(this.schema,r,t));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}deleteIn(n){let[t,...o]=n;if(o.length===0)return this.delete(t);let r=this.get(t,!0);if($e(r))return r.deleteIn(o);throw new Error(`Expected YAML collection at ${t}. Remaining path: ${o}`)}getIn(n,t){let[o,...r]=n,i=this.get(o,!0);return r.length===0?!t&&Ce(i)?i.value:i:$e(i)?i.getIn(r,t):void 0}hasAllNullValues(n){return this.items.every(t=>{if(!Ae(t))return!1;let o=t.value;return o==null||n&&Ce(o)&&o.value==null&&!o.commentBefore&&!o.comment&&!o.tag})}hasIn(n){let[t,...o]=n;if(o.length===0)return this.has(t);let r=this.get(t,!0);return $e(r)?r.hasIn(o):!1}setIn(n,t){let[o,...r]=n;if(r.length===0)this.set(o,t);else{let i=this.get(o,!0);if($e(i))i.setIn(r,t);else if(i===void 0&&this.schema)this.set(o,gr(this.schema,r,t));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}};var Cu=e=>e.replace(/^(?!$)(?: $)?/gm,"#");function St(e,n){return/^\n+$/.test(e)?e.substring(1):n?e.replace(/^(?! *$)/gm,n):e}var Xt=(e,n,t)=>e.endsWith(`
`)?St(t,n):t.includes(`
`)?`
`+St(t,n):(e.endsWith(" ")?"":" ")+t;var Ba="flow",ji="block",wr="quoted";function br(e,n,t="flow",{indentAtStart:o,lineWidth:r=80,minContentWidth:i=20,onFold:a,onOverflow:l}={}){if(!r||r<0)return e;r<i&&(i=0);let u=Math.max(1+i,1+r-n.length);if(e.length<=u)return e;let d=[],f={},m=r-n.length;typeof o=="number"&&(o>r-Math.max(2,i)?d.push(0):m=r-o);let p,h,y=!1,g=-1,w=-1,b=-1;t===ji&&(g=Tu(e,g,n.length),g!==-1&&(m=g+u));for(let v;v=e[g+=1];){if(t===wr&&v==="\\"){switch(w=g,e[g+1]){case"x":g+=3;break;case"u":g+=5;break;case"U":g+=9;break;default:g+=1}b=g}if(v===`
`)t===ji&&(g=Tu(e,g,n.length)),m=g+n.length+u,p=void 0;else{if(v===" "&&h&&h!==" "&&h!==`
`&&h!=="	"){let N=e[g+1];N&&N!==" "&&N!==`
`&&N!=="	"&&(p=g)}if(g>=m)if(p)d.push(p),m=p+u,p=void 0;else if(t===wr){for(;h===" "||h==="	";)h=v,v=e[g+=1],y=!0;let N=g>b+1?g-2:w-1;if(f[N])return e;d.push(N),f[N]=!0,m=N+u,p=void 0}else y=!0}h=v}if(y&&l&&l(),d.length===0)return e;a&&a();let E=e.slice(0,d[0]);for(let v=0;v<d.length;++v){let N=d[v],_=d[v+1]||e.length;N===0?E=`
${n}${e.slice(0,_)}`:(t===wr&&f[N]&&(E+=`${e[N]}\\`),E+=`
${n}${e.slice(N+1,_)}`)}return E}function Tu(e,n,t){let o=n,r=n+1,i=e[r];for(;i===" "||i==="	";)if(n<r+t)i=e[++n];else{do i=e[++n];while(i&&i!==`
`);o=n,r=n+1,i=e[r]}return o}var qi=(e,n)=>({indentAtStart:n?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),Ki=e=>/^(%|---|\.\.\.)/m.test(e);function jg(e,n,t){if(!n||n<0)return!1;let o=n-t,r=e.length;if(r<=o)return!1;for(let i=0,a=0;i<r;++i)if(e[i]===`
`){if(i-a>o)return!0;if(a=i+1,r-a<=o)return!1}return!0}function yr(e,n){let t=JSON.stringify(e);if(n.options.doubleQuotedAsJSON)return t;let{implicitKey:o}=n,r=n.options.doubleQuotedMinMultiLineLength,i=n.indent||(Ki(e)?"  ":""),a="",l=0;for(let u=0,d=t[u];d;d=t[++u])if(d===" "&&t[u+1]==="\\"&&t[u+2]==="n"&&(a+=t.slice(l,u)+"\\ ",u+=1,l=u,d="\\"),d==="\\")switch(t[u+1]){case"u":{a+=t.slice(l,u);let f=t.substr(u+2,4);switch(f){case"0000":a+="\\0";break;case"0007":a+="\\a";break;case"000b":a+="\\v";break;case"001b":a+="\\e";break;case"0085":a+="\\N";break;case"00a0":a+="\\_";break;case"2028":a+="\\L";break;case"2029":a+="\\P";break;default:f.substr(0,2)==="00"?a+="\\x"+f.substr(2):a+=t.substr(u,6)}u+=5,l=u+1}break;case"n":if(o||t[u+2]==='"'||t.length<r)u+=1;else{for(a+=t.slice(l,u)+`

`;t[u+2]==="\\"&&t[u+3]==="n"&&t[u+4]!=='"';)a+=`
`,u+=2;a+=i,t[u+2]===" "&&(a+="\\"),u+=1,l=u+1}break;default:u+=1}return a=l?a+t.slice(l):t,o?a:br(a,i,wr,qi(n,!1))}function ja(e,n){if(n.options.singleQuote===!1||n.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return yr(e,n);let t=n.indent||(Ki(e)?"  ":""),o="'"+e.replace(/'/g,"''").replace(/\n+/g,`$&
${t}`)+"'";return n.implicitKey?o:br(o,t,Ba,qi(n,!1))}function yo(e,n){let{singleQuote:t}=n.options,o;if(t===!1)o=yr;else{let r=e.includes('"'),i=e.includes("'");r&&!i?o=ja:i&&!r?o=yr:o=t?ja:yr}return o(e,n)}var Ua;try{Ua=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{Ua=/\n+(?!\n|$)/g}function Ui({comment:e,type:n,value:t},o,r,i){let{blockQuote:a,commentString:l,lineWidth:u}=o.options;if(!a||/\n[\t ]+$/.test(t))return yo(t,o);let d=o.indent||(o.forceBlockIndent||Ki(t)?"  ":""),f=a==="literal"?!0:a==="folded"||n===ge.BLOCK_FOLDED?!1:n===ge.BLOCK_LITERAL?!0:!jg(t,u,d.length);if(!t)return f?`|
`:`>
`;let m,p;for(p=t.length;p>0;--p){let _=t[p-1];if(_!==`
`&&_!=="	"&&_!==" ")break}let h=t.substring(p),y=h.indexOf(`
`);y===-1?m="-":t===h||y!==h.length-1?(m="+",i&&i()):m="",h&&(t=t.slice(0,-h.length),h[h.length-1]===`
`&&(h=h.slice(0,-1)),h=h.replace(Ua,`$&${d}`));let g=!1,w,b=-1;for(w=0;w<t.length;++w){let _=t[w];if(_===" ")g=!0;else if(_===`
`)b=w;else break}let E=t.substring(0,b<w?b+1:w);E&&(t=t.substring(E.length),E=E.replace(/\n+/g,`$&${d}`));let N=(g?d?"2":"1":"")+m;if(e&&(N+=" "+l(e.replace(/ ?[\r\n]+/g," ")),r&&r()),!f){let _=t.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${d}`),A=!1,P=qi(o,!0);a!=="folded"&&n!==ge.BLOCK_FOLDED&&(P.onOverflow=()=>{A=!0});let D=br(`${E}${_}${h}`,d,ji,P);if(!A)return`>${N}
${d}${D}`}return t=t.replace(/\n+/g,`$&${d}`),`|${N}
${d}${E}${t}${h}`}function Ug(e,n,t,o){let{type:r,value:i}=e,{actualString:a,implicitKey:l,indent:u,indentStep:d,inFlow:f}=n;if(l&&i.includes(`
`)||f&&/[[\]{},]/.test(i))return yo(i,n);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(i))return l||f||!i.includes(`
`)?yo(i,n):Ui(e,n,t,o);if(!l&&!f&&r!==ge.PLAIN&&i.includes(`
`))return Ui(e,n,t,o);if(Ki(i)){if(u==="")return n.forceBlockIndent=!0,Ui(e,n,t,o);if(l&&u===d)return yo(i,n)}let m=i.replace(/\n+/g,`$&
${u}`);if(a){let p=g=>g.default&&g.tag!=="tag:yaml.org,2002:str"&&g.test?.test(m),{compat:h,tags:y}=n.doc.schema;if(y.some(p)||h?.some(p))return yo(i,n)}return l?m:br(m,u,Ba,qi(n,!1))}function Fn(e,n,t,o){let{implicitKey:r,inFlow:i}=n,a=typeof e.value=="string"?e:Object.assign({},e,{value:String(e.value)}),{type:l}=e;l!==ge.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(a.value)&&(l=ge.QUOTE_DOUBLE);let u=f=>{switch(f){case ge.BLOCK_FOLDED:case ge.BLOCK_LITERAL:return r||i?yo(a.value,n):Ui(a,n,t,o);case ge.QUOTE_DOUBLE:return yr(a.value,n);case ge.QUOTE_SINGLE:return ja(a.value,n);case ge.PLAIN:return Ug(a,n,t,o);default:return null}},d=u(l);if(d===null){let{defaultKeyType:f,defaultStringType:m}=n.options,p=r&&f||m;if(d=u(p),d===null)throw new Error(`Unsupported default string type ${p}`)}return d}function Wi(e,n){let t=Object.assign({blockQuote:!0,commentString:Cu,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},e.schema.toStringOptions,n),o;switch(t.collectionStyle){case"block":o=!1;break;case"flow":o=!0;break;default:o=null}return{anchors:new Set,doc:e,flowCollectionPadding:t.flowCollectionPadding?" ":"",indent:"",indentStep:typeof t.indent=="number"?" ".repeat(t.indent):"  ",inFlow:o,options:t}}function qg(e,n){if(n.tag){let r=e.filter(i=>i.tag===n.tag);if(r.length>0)return r.find(i=>i.format===n.format)??r[0]}let t,o;if(Ce(n)){o=n.value;let r=e.filter(i=>i.identify?.(o));if(r.length>1){let i=r.filter(a=>a.test);i.length>0&&(r=i)}t=r.find(i=>i.format===n.format)??r.find(i=>!i.format)}else o=n,t=e.find(r=>r.nodeClass&&o instanceof r.nodeClass);if(!t){let r=o?.constructor?.name??(o===null?"null":typeof o);throw new Error(`Tag not resolved for ${r} value`)}return t}function Kg(e,n,{anchors:t,doc:o}){if(!o.directives)return"";let r=[],i=(Ce(e)||$e(e))&&e.anchor;i&&Fi(i)&&(t.add(i),r.push(`&${i}`));let a=e.tag??(n.default?null:n.tag);return a&&r.push(o.directives.tagString(a)),r.join(" ")}function ln(e,n,t,o){if(Ae(e))return e.toString(n,t,o);if(Ot(e)){if(n.doc.directives)return e.toString(n);if(n.resolvedAliases?.has(e))throw new TypeError("Cannot stringify circular structure without alias nodes");n.resolvedAliases?n.resolvedAliases.add(e):n.resolvedAliases=new Set([e]),e=e.resolve(n.doc)}let r,i=Oe(e)?e:n.doc.createNode(e,{onTagObj:u=>r=u});r??(r=qg(n.doc.schema.tags,i));let a=Kg(i,r,n);a.length>0&&(n.indentAtStart=(n.indentAtStart??0)+a.length+1);let l=typeof r.stringify=="function"?r.stringify(i,n,t,o):Ce(i)?Fn(i,n,t,o):i.toString(n,t,o);return a?Ce(i)||l[0]==="{"||l[0]==="["?`${a} ${l}`:`${a}
${n.indent}${l}`:l}function Iu({key:e,value:n},t,o,r){let{allNullValues:i,doc:a,indent:l,indentStep:u,options:{commentString:d,indentSeq:f,simpleKeys:m}}=t,p=Oe(e)&&e.comment||null;if(m){if(p)throw new Error("With simple keys, key nodes cannot have comments");if($e(e)||!Oe(e)&&typeof e=="object"){let P="With simple keys, collection cannot be used as a key value";throw new Error(P)}}let h=!m&&(!e||p&&n==null&&!t.inFlow||$e(e)||(Ce(e)?e.type===ge.BLOCK_FOLDED||e.type===ge.BLOCK_LITERAL:typeof e=="object"));t=Object.assign({},t,{allNullValues:!1,implicitKey:!h&&(m||!i),indent:l+u});let y=!1,g=!1,w=ln(e,t,()=>y=!0,()=>g=!0);if(!h&&!t.inFlow&&w.length>1024){if(m)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");h=!0}if(t.inFlow){if(i||n==null)return y&&o&&o(),w===""?"?":h?`? ${w}`:w}else if(i&&!m||n==null&&h)return w=`? ${w}`,p&&!y?w+=Xt(w,t.indent,d(p)):g&&r&&r(),w;y&&(p=null),h?(p&&(w+=Xt(w,t.indent,d(p))),w=`? ${w}
${l}:`):(w=`${w}:`,p&&(w+=Xt(w,t.indent,d(p))));let b,E,v;Oe(n)?(b=!!n.spaceBefore,E=n.commentBefore,v=n.comment):(b=!1,E=null,v=null,n&&typeof n=="object"&&(n=a.createNode(n))),t.implicitKey=!1,!h&&!p&&Ce(n)&&(t.indentAtStart=w.length+1),g=!1,!f&&u.length>=2&&!t.inFlow&&!h&&Dt(n)&&!n.flow&&!n.tag&&!n.anchor&&(t.indent=t.indent.substring(2));let N=!1,_=ln(n,t,()=>N=!0,()=>g=!0),A=" ";if(p||b||E){if(A=b?`
`:"",E){let P=d(E);A+=`
${St(P,t.indent)}`}_===""&&!t.inFlow?A===`
`&&v&&(A=`

`):A+=`
${t.indent}`}else if(!h&&$e(n)){let P=_[0],D=_.indexOf(`
`),V=D!==-1,ne=t.inFlow??n.flow??n.items.length===0;if(V||!ne){let K=!1;if(V&&(P==="&"||P==="!")){let te=_.indexOf(" ");P==="&"&&te!==-1&&te<D&&_[te+1]==="!"&&(te=_.indexOf(" ",te+1)),(te===-1||D<te)&&(K=!0)}K||(A=`
${t.indent}`)}}else(_===""||_[0]===`
`)&&(A="");return w+=A+_,t.inFlow?N&&o&&o():v&&!N?w+=Xt(w,t.indent,d(v)):g&&r&&r(),w}function Yi(e,n){(e==="debug"||e==="warn")&&console.warn(n)}var Gi="<<",Pt={identify:e=>e===Gi||typeof e=="symbol"&&e.description===Gi,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new ge(Symbol(Gi)),{addToJSMap:Ka}),stringify:()=>Gi},Au=(e,n)=>(Pt.identify(n)||Ce(n)&&(!n.type||n.type===ge.PLAIN)&&Pt.identify(n.value))&&e?.doc.schema.tags.some(t=>t.tag===Pt.tag&&t.default);function Ka(e,n,t){let o=Ou(e,t);if(Dt(o))for(let r of o.items)qa(e,n,r);else if(Array.isArray(o))for(let r of o)qa(e,n,r);else qa(e,n,o)}function qa(e,n,t){let o=Ou(e,t);if(!Mt(o))throw new Error("Merge sources must be maps or map aliases");let r=o.toJSON(null,e,Map);for(let[i,a]of r)n instanceof Map?n.has(i)||n.set(i,a):n instanceof Set?n.add(i):Object.prototype.hasOwnProperty.call(n,i)||Object.defineProperty(n,i,{value:a,writable:!0,enumerable:!0,configurable:!0});return n}function Ou(e,n){return e&&Ot(n)?n.resolve(e.doc,e):n}function Ji(e,n,{key:t,value:o}){if(Oe(t)&&t.addToJSMap)t.addToJSMap(e,n,o);else if(Au(e,t))Ka(e,n,o);else{let r=Ze(t,"",e);if(n instanceof Map)n.set(r,Ze(o,r,e));else if(n instanceof Set)n.add(r);else{let i=Wg(t,r,e),a=Ze(o,i,e);i in n?Object.defineProperty(n,i,{value:a,writable:!0,enumerable:!0,configurable:!0}):n[i]=a}}return n}function Wg(e,n,t){if(n===null)return"";if(typeof n!="object")return String(n);if(Oe(e)&&t?.doc){let o=Wi(t.doc,{});o.anchors=new Set;for(let i of t.anchors.keys())o.anchors.add(i.anchor);o.inFlow=!0,o.inStringifyKey=!0;let r=e.toString(o);if(!t.mapKeyWarned){let i=JSON.stringify(r);i.length>40&&(i=i.substring(0,36)+'..."'),Yi(t.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${i}. Set mapAsMap: true to use object keys.`),t.mapKeyWarned=!0}return r}return JSON.stringify(n)}function vo(e,n,t){let o=an(e,void 0,t),r=an(n,void 0,t);return new Ue(o,r)}var Ue=class e{constructor(n,t=null){Object.defineProperty(this,ut,{value:Va}),this.key=n,this.value=t}clone(n){let{key:t,value:o}=this;return Oe(t)&&(t=t.clone(n)),Oe(o)&&(o=o.clone(n)),new e(t,o)}toJSON(n,t){let o=t?.mapAsMap?new Map:{};return Ji(t,o,this)}toString(n,t,o){return n?.doc?Iu(this,n,t,o):JSON.stringify(this)}};function Zi(e,n,t){return(n.inFlow??e.flow?Gg:Yg)(e,n,t)}function Yg({comment:e,items:n},t,{blockItemPrefix:o,flowChars:r,itemIndent:i,onChompKeep:a,onComment:l}){let{indent:u,options:{commentString:d}}=t,f=Object.assign({},t,{indent:i,type:null}),m=!1,p=[];for(let y=0;y<n.length;++y){let g=n[y],w=null;if(Oe(g))!m&&g.spaceBefore&&p.push(""),Xi(t,p,g.commentBefore,m),g.comment&&(w=g.comment);else if(Ae(g)){let E=Oe(g.key)?g.key:null;E&&(!m&&E.spaceBefore&&p.push(""),Xi(t,p,E.commentBefore,m))}m=!1;let b=ln(g,f,()=>w=null,()=>m=!0);w&&(b+=Xt(b,i,d(w))),m&&w&&(m=!1),p.push(o+b)}let h;if(p.length===0)h=r.start+r.end;else{h=p[0];for(let y=1;y<p.length;++y){let g=p[y];h+=g?`
${u}${g}`:`
`}}return e?(h+=`
`+St(d(e),u),l&&l()):m&&a&&a(),h}function Gg({items:e},n,{flowChars:t,itemIndent:o}){let{indent:r,indentStep:i,flowCollectionPadding:a,options:{commentString:l}}=n;o+=i;let u=Object.assign({},n,{indent:o,inFlow:!0,type:null}),d=!1,f=0,m=[];for(let y=0;y<e.length;++y){let g=e[y],w=null;if(Oe(g))g.spaceBefore&&m.push(""),Xi(n,m,g.commentBefore,!1),g.comment&&(w=g.comment);else if(Ae(g)){let E=Oe(g.key)?g.key:null;E&&(E.spaceBefore&&m.push(""),Xi(n,m,E.commentBefore,!1),E.comment&&(d=!0));let v=Oe(g.value)?g.value:null;v?(v.comment&&(w=v.comment),v.commentBefore&&(d=!0)):g.value==null&&E?.comment&&(w=E.comment)}w&&(d=!0);let b=ln(g,u,()=>w=null);d||(d=m.length>f||b.includes(`
`)),y<e.length-1?b+=",":n.options.trailingComma&&(n.options.lineWidth>0&&(d||(d=m.reduce((E,v)=>E+v.length+2,2)+(b.length+2)>n.options.lineWidth)),d&&(b+=",")),w&&(b+=Xt(b,o,l(w))),m.push(b),f=m.length}let{start:p,end:h}=t;if(m.length===0)return p+h;if(!d){let y=m.reduce((g,w)=>g+w.length+2,2);d=n.options.lineWidth>0&&y>n.options.lineWidth}if(d){let y=p;for(let g of m)y+=g?`
${i}${r}${g}`:`
`;return`${y}
${r}${h}`}else return`${p}${a}${m.join(" ")}${a}${h}`}function Xi({indent:e,options:{commentString:n}},t,o,r){if(o&&r&&(o=o.replace(/^\n+/,"")),o){let i=St(n(o),e);t.push(i.trimStart())}}function kn(e,n){let t=Ce(n)?n.value:n;for(let o of e)if(Ae(o)&&(o.key===n||o.key===t||Ce(o.key)&&o.key.value===t))return o}var Ke=class extends wo{static get tagName(){return"tag:yaml.org,2002:map"}constructor(n){super(At,n),this.items=[]}static from(n,t,o){let{keepUndefined:r,replacer:i}=o,a=new this(n),l=(u,d)=>{if(typeof i=="function")d=i.call(t,u,d);else if(Array.isArray(i)&&!i.includes(u))return;(d!==void 0||r)&&a.items.push(vo(u,d,o))};if(t instanceof Map)for(let[u,d]of t)l(u,d);else if(t&&typeof t=="object")for(let u of Object.keys(t))l(u,t[u]);return typeof n.sortMapEntries=="function"&&a.items.sort(n.sortMapEntries),a}add(n,t){let o;Ae(n)?o=n:!n||typeof n!="object"||!("key"in n)?o=new Ue(n,n?.value):o=new Ue(n.key,n.value);let r=kn(this.items,o.key),i=this.schema?.sortMapEntries;if(r){if(!t)throw new Error(`Key ${o.key} already set`);Ce(r.value)&&Bi(o.value)?r.value.value=o.value:r.value=o.value}else if(i){let a=this.items.findIndex(l=>i(o,l)<0);a===-1?this.items.push(o):this.items.splice(a,0,o)}else this.items.push(o)}delete(n){let t=kn(this.items,n);return t?this.items.splice(this.items.indexOf(t),1).length>0:!1}get(n,t){let r=kn(this.items,n)?.value;return(!t&&Ce(r)?r.value:r)??void 0}has(n){return!!kn(this.items,n)}set(n,t){this.add(new Ue(n,t),!0)}toJSON(n,t,o){let r=o?new o:t?.mapAsMap?new Map:{};t?.onCreate&&t.onCreate(r);for(let i of this.items)Ji(t,r,i);return r}toString(n,t,o){if(!n)return JSON.stringify(this);for(let r of this.items)if(!Ae(r))throw new Error(`Map items must all be pairs; found ${JSON.stringify(r)} instead`);return!n.allNullValues&&this.hasAllNullValues(!1)&&(n=Object.assign({},n,{allNullValues:!0})),Zi(this,n,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:n.indent||"",onChompKeep:o,onComment:t})}};var $t={collection:"map",default:!0,nodeClass:Ke,tag:"tag:yaml.org,2002:map",resolve(e,n){return Mt(e)||n("Expected a mapping for this tag"),e},createNode:(e,n,t)=>Ke.from(e,n,t)};var st=class extends wo{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(n){super(rn,n),this.items=[]}add(n){this.items.push(n)}delete(n){let t=Qi(n);return typeof t!="number"?!1:this.items.splice(t,1).length>0}get(n,t){let o=Qi(n);if(typeof o!="number")return;let r=this.items[o];return!t&&Ce(r)?r.value:r}has(n){let t=Qi(n);return typeof t=="number"&&t<this.items.length}set(n,t){let o=Qi(n);if(typeof o!="number")throw new Error(`Expected a valid index, not ${n}.`);let r=this.items[o];Ce(r)&&Bi(t)?r.value=t:this.items[o]=t}toJSON(n,t){let o=[];t?.onCreate&&t.onCreate(o);let r=0;for(let i of this.items)o.push(Ze(i,String(r++),t));return o}toString(n,t,o){return n?Zi(this,n,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(n.indent||"")+"  ",onChompKeep:o,onComment:t}):JSON.stringify(this)}static from(n,t,o){let{replacer:r}=o,i=new this(n);if(t&&Symbol.iterator in Object(t)){let a=0;for(let l of t){if(typeof r=="function"){let u=t instanceof Set?l:String(a++);l=r.call(t,u,l)}i.items.push(an(l,void 0,o))}}return i}};function Qi(e){let n=Ce(e)?e.value:e;return n&&typeof n=="string"&&(n=Number(n)),typeof n=="number"&&Number.isInteger(n)&&n>=0?n:null}var Lt={collection:"seq",default:!0,nodeClass:st,tag:"tag:yaml.org,2002:seq",resolve(e,n){return Dt(e)||n("Expected a sequence for this tag"),e},createNode:(e,n,t)=>st.from(e,n,t)};var Sn={identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify(e,n,t,o){return n=Object.assign({actualString:!0},n),Fn(e,n,t,o)}};var zn={identify:e=>e==null,createNode:()=>new ge(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new ge(null),stringify:({source:e},n)=>typeof e=="string"&&zn.test.test(e)?e:n.options.nullStr};var vr={identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new ge(e[0]==="t"||e[0]==="T"),stringify({source:e,value:n},t){if(e&&vr.test.test(e)){let o=e[0]==="t"||e[0]==="T";if(n===o)return e}return n?t.options.trueStr:t.options.falseStr}};function at({format:e,minFractionDigits:n,tag:t,value:o}){if(typeof o=="bigint")return String(o);let r=typeof o=="number"?o:Number(o);if(!isFinite(r))return isNaN(r)?".nan":r<0?"-.inf":".inf";let i=Object.is(o,-0)?"-0":JSON.stringify(o);if(!e&&n&&(!t||t==="tag:yaml.org,2002:float")&&/^-?\d/.test(i)&&!i.includes("e")){let a=i.indexOf(".");a<0&&(a=i.length,i+=".");let l=n-(i.length-a-1);for(;l-- >0;)i+="0"}return i}var es={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:at},ts={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let n=Number(e.value);return isFinite(n)?n.toExponential():at(e)}},ns={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let n=new ge(parseFloat(e)),t=e.indexOf(".");return t!==-1&&e[e.length-1]==="0"&&(n.minFractionDigits=e.length-t-1),n},stringify:at};var os=e=>typeof e=="bigint"||Number.isInteger(e),Wa=(e,n,t,{intAsBigInt:o})=>o?BigInt(e):parseInt(e.substring(n),t);function Mu(e,n,t){let{value:o}=e;return os(o)&&o>=0?t+o.toString(n):at(e)}var rs={identify:e=>os(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(e,n,t)=>Wa(e,2,8,t),stringify:e=>Mu(e,8,"0o")},is={identify:os,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(e,n,t)=>Wa(e,0,10,t),stringify:at},ss={identify:e=>os(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(e,n,t)=>Wa(e,2,16,t),stringify:e=>Mu(e,16,"0x")};var Du=[$t,Lt,Sn,zn,vr,rs,is,ss,es,ts,ns];function Pu(e){return typeof e=="bigint"||Number.isInteger(e)}var as=({value:e})=>JSON.stringify(e),Jg=[{identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify:as},{identify:e=>e==null,createNode:()=>new ge(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:as},{identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:e=>e==="true",stringify:as},{identify:Pu,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,n,{intAsBigInt:t})=>t?BigInt(e):parseInt(e,10),stringify:({value:e})=>Pu(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:as}],Xg={default:!0,tag:"",test:/^/,resolve(e,n){return n(`Unresolved plain scalar ${JSON.stringify(e)}`),e}},$u=[$t,Lt].concat(Jg,Xg);var xr={identify:e=>e instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(e,n){if(typeof atob=="function"){let t=atob(e.replace(/[\n\r]/g,"")),o=new Uint8Array(t.length);for(let r=0;r<t.length;++r)o[r]=t.charCodeAt(r);return o}else return n("This environment does not support reading binary tags; either Buffer or atob is required"),e},stringify({comment:e,type:n,value:t},o,r,i){if(!t)return"";let a=t,l;if(typeof btoa=="function"){let u="";for(let d=0;d<a.length;++d)u+=String.fromCharCode(a[d]);l=btoa(u)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(n??(n=ge.BLOCK_LITERAL),n!==ge.QUOTE_DOUBLE){let u=Math.max(o.options.lineWidth-o.indent.length,o.options.minContentWidth),d=Math.ceil(l.length/u),f=new Array(d);for(let m=0,p=0;m<d;++m,p+=u)f[m]=l.substr(p,u);l=f.join(n===ge.BLOCK_LITERAL?`
`:" ")}return Fn({comment:e,type:n,value:l},o,r,i)}};function Ya(e,n){if(Dt(e))for(let t=0;t<e.items.length;++t){let o=e.items[t];if(!Ae(o)){if(Mt(o)){o.items.length>1&&n("Each pair must have its own sequence indicator");let r=o.items[0]||new Ue(new ge(null));if(o.commentBefore&&(r.key.commentBefore=r.key.commentBefore?`${o.commentBefore}
${r.key.commentBefore}`:o.commentBefore),o.comment){let i=r.value??r.key;i.comment=i.comment?`${o.comment}
${i.comment}`:o.comment}o=r}e.items[t]=Ae(o)?o:new Ue(o)}}else n("Expected a sequence for this tag");return e}function Ga(e,n,t){let{replacer:o}=t,r=new st(e);r.tag="tag:yaml.org,2002:pairs";let i=0;if(n&&Symbol.iterator in Object(n))for(let a of n){typeof o=="function"&&(a=o.call(n,String(i++),a));let l,u;if(Array.isArray(a))if(a.length===2)l=a[0],u=a[1];else throw new TypeError(`Expected [key, value] tuple: ${a}`);else if(a&&a instanceof Object){let d=Object.keys(a);if(d.length===1)l=d[0],u=a[l];else throw new TypeError(`Expected tuple with one key, not ${d.length} keys`)}else l=a;r.items.push(vo(l,u,t))}return r}var kr={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:Ya,createNode:Ga};var xo=class e extends st{constructor(){super(),this.add=Ke.prototype.add.bind(this),this.delete=Ke.prototype.delete.bind(this),this.get=Ke.prototype.get.bind(this),this.has=Ke.prototype.has.bind(this),this.set=Ke.prototype.set.bind(this),this.tag=e.tag}toJSON(n,t){if(!t)return super.toJSON(n);let o=new Map;t?.onCreate&&t.onCreate(o);for(let r of this.items){let i,a;if(Ae(r)?(i=Ze(r.key,"",t),a=Ze(r.value,i,t)):i=Ze(r,"",t),o.has(i))throw new Error("Ordered maps must not include duplicate keys");o.set(i,a)}return o}static from(n,t,o){let r=Ga(n,t,o),i=new this;return i.items=r.items,i}};xo.tag="tag:yaml.org,2002:omap";var Sr={collection:"seq",identify:e=>e instanceof Map,nodeClass:xo,default:!1,tag:"tag:yaml.org,2002:omap",resolve(e,n){let t=Ya(e,n),o=[];for(let{key:r}of t.items)Ce(r)&&(o.includes(r.value)?n(`Ordered maps must not include duplicate keys: ${r.value}`):o.push(r.value));return Object.assign(new xo,t)},createNode:(e,n,t)=>xo.from(e,n,t)};function Lu({value:e,source:n},t){return n&&(e?Ja:Xa).test.test(n)?n:e?t.options.trueStr:t.options.falseStr}var Ja={identify:e=>e===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new ge(!0),stringify:Lu},Xa={identify:e=>e===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new ge(!1),stringify:Lu};var Ru={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:at},Hu={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,"")),stringify(e){let n=Number(e.value);return isFinite(n)?n.toExponential():at(e)}},Vu={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let n=new ge(parseFloat(e.replace(/_/g,""))),t=e.indexOf(".");if(t!==-1){let o=e.substring(t+1).replace(/_/g,"");o[o.length-1]==="0"&&(n.minFractionDigits=o.length)}return n},stringify:at};var Nr=e=>typeof e=="bigint"||Number.isInteger(e);function ls(e,n,t,{intAsBigInt:o}){let r=e[0];if((r==="-"||r==="+")&&(n+=1),e=e.substring(n).replace(/_/g,""),o){switch(t){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`;break}let a=BigInt(e);return r==="-"?BigInt(-1)*a:a}let i=parseInt(e,t);return r==="-"?-1*i:i}function Za(e,n,t){let{value:o}=e;if(Nr(o)){let r=o.toString(n);return o<0?"-"+t+r.substr(1):t+r}return at(e)}var Fu={identify:Nr,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(e,n,t)=>ls(e,2,2,t),stringify:e=>Za(e,2,"0b")},zu={identify:Nr,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(e,n,t)=>ls(e,1,8,t),stringify:e=>Za(e,8,"0")},Bu={identify:Nr,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,n,t)=>ls(e,0,10,t),stringify:at},ju={identify:Nr,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,n,t)=>ls(e,2,16,t),stringify:e=>Za(e,16,"0x")};var ko=class e extends Ke{constructor(n){super(n),this.tag=e.tag}add(n){let t;Ae(n)?t=n:n&&typeof n=="object"&&"key"in n&&"value"in n&&n.value===null?t=new Ue(n.key,null):t=new Ue(n,null),kn(this.items,t.key)||this.items.push(t)}get(n,t){let o=kn(this.items,n);return!t&&Ae(o)?Ce(o.key)?o.key.value:o.key:o}set(n,t){if(typeof t!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);let o=kn(this.items,n);o&&!t?this.items.splice(this.items.indexOf(o),1):!o&&t&&this.items.push(new Ue(n))}toJSON(n,t){return super.toJSON(n,t,Set)}toString(n,t,o){if(!n)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},n,{allNullValues:!0}),t,o);throw new Error("Set items must all have null values")}static from(n,t,o){let{replacer:r}=o,i=new this(n);if(t&&Symbol.iterator in Object(t))for(let a of t)typeof r=="function"&&(a=r.call(t,a,a)),i.items.push(vo(a,null,o));return i}};ko.tag="tag:yaml.org,2002:set";var Er={collection:"map",identify:e=>e instanceof Set,nodeClass:ko,default:!1,tag:"tag:yaml.org,2002:set",createNode:(e,n,t)=>ko.from(e,n,t),resolve(e,n){if(Mt(e)){if(e.hasAllNullValues(!0))return Object.assign(new ko,e);n("Set items must all have null values")}else n("Expected a mapping for this tag");return e}};function Qa(e,n){let t=e[0],o=t==="-"||t==="+"?e.substring(1):e,r=a=>n?BigInt(a):Number(a),i=o.replace(/_/g,"").split(":").reduce((a,l)=>a*r(60)+r(l),r(0));return t==="-"?r(-1)*i:i}function Uu(e){let{value:n}=e,t=a=>a;if(typeof n=="bigint")t=a=>BigInt(a);else if(isNaN(n)||!isFinite(n))return at(e);let o="";n<0&&(o="-",n*=t(-1));let r=t(60),i=[n%r];return n<60?i.unshift(0):(n=(n-i[0])/r,i.unshift(n%r),n>=60&&(n=(n-i[0])/r,i.unshift(n))),o+i.map(a=>String(a).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}var cs={identify:e=>typeof e=="bigint"||Number.isInteger(e),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,n,{intAsBigInt:t})=>Qa(e,t),stringify:Uu},us={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>Qa(e,!1),stringify:Uu},So={identify:e=>e instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(e){let n=e.match(So.test);if(!n)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");let[,t,o,r,i,a,l]=n.map(Number),u=n[7]?Number((n[7]+"00").substr(1,3)):0,d=Date.UTC(t,o-1,r,i||0,a||0,l||0,u),f=n[8];if(f&&f!=="Z"){let m=Qa(f,!1);Math.abs(m)<30&&(m*=60),d-=6e4*m}return new Date(d)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,"")??""};var el=[$t,Lt,Sn,zn,Ja,Xa,Fu,zu,Bu,ju,Ru,Hu,Vu,xr,Pt,Sr,kr,Er,cs,us,So];var qu=new Map([["core",Du],["failsafe",[$t,Lt,Sn]],["json",$u],["yaml11",el],["yaml-1.1",el]]),Ku={binary:xr,bool:vr,float:ns,floatExp:ts,floatNaN:es,floatTime:us,int:is,intHex:ss,intOct:rs,intTime:cs,map:$t,merge:Pt,null:zn,omap:Sr,pairs:kr,seq:Lt,set:Er,timestamp:So},Wu={"tag:yaml.org,2002:binary":xr,"tag:yaml.org,2002:merge":Pt,"tag:yaml.org,2002:omap":Sr,"tag:yaml.org,2002:pairs":kr,"tag:yaml.org,2002:set":Er,"tag:yaml.org,2002:timestamp":So};function ds(e,n,t){let o=qu.get(n);if(o&&!e)return t&&!o.includes(Pt)?o.concat(Pt):o.slice();let r=o;if(!r)if(Array.isArray(e))r=[];else{let i=Array.from(qu.keys()).filter(a=>a!=="yaml11").map(a=>JSON.stringify(a)).join(", ");throw new Error(`Unknown schema "${n}"; use one of ${i} or define customTags array`)}if(Array.isArray(e))for(let i of e)r=r.concat(i);else typeof e=="function"&&(r=e(r.slice()));return t&&(r=r.concat(Pt)),r.reduce((i,a)=>{let l=typeof a=="string"?Ku[a]:a;if(!l){let u=JSON.stringify(a),d=Object.keys(Ku).map(f=>JSON.stringify(f)).join(", ");throw new Error(`Unknown custom tag ${u}; use one of ${d}`)}return i.includes(l)||i.push(l),i},[])}var Zg=(e,n)=>e.key<n.key?-1:e.key>n.key?1:0,_r=class e{constructor({compat:n,customTags:t,merge:o,resolveKnownTags:r,schema:i,sortMapEntries:a,toStringDefaults:l}){this.compat=Array.isArray(n)?ds(n,"compat"):n?ds(null,n):null,this.name=typeof i=="string"&&i||"core",this.knownTags=r?Wu:{},this.tags=ds(t,this.name,o),this.toStringOptions=l??null,Object.defineProperty(this,At,{value:$t}),Object.defineProperty(this,bt,{value:Sn}),Object.defineProperty(this,rn,{value:Lt}),this.sortMapEntries=typeof a=="function"?a:a===!0?Zg:null}clone(){let n=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return n.tags=this.tags.slice(),n}};function Yu(e,n){let t=[],o=n.directives===!0;if(n.directives!==!1&&e.directives){let u=e.directives.toString(e);u?(t.push(u),o=!0):e.directives.docStart&&(o=!0)}o&&t.push("---");let r=Wi(e,n),{commentString:i}=r.options;if(e.commentBefore){t.length!==1&&t.unshift("");let u=i(e.commentBefore);t.unshift(St(u,""))}let a=!1,l=null;if(e.contents){if(Oe(e.contents)){if(e.contents.spaceBefore&&o&&t.push(""),e.contents.commentBefore){let f=i(e.contents.commentBefore);t.push(St(f,""))}r.forceBlockIndent=!!e.comment,l=e.contents.comment}let u=l?void 0:()=>a=!0,d=ln(e.contents,r,()=>l=null,u);l&&(d+=Xt(d,"",i(l))),(d[0]==="|"||d[0]===">")&&t[t.length-1]==="---"?t[t.length-1]=`--- ${d}`:t.push(d)}else t.push(ln(e.contents,r));if(e.directives?.docEnd)if(e.comment){let u=i(e.comment);u.includes(`
`)?(t.push("..."),t.push(St(u,""))):t.push(`... ${u}`)}else t.push("...");else{let u=e.comment;u&&a&&(u=u.replace(/^\n+/,"")),u&&((!a||l)&&t[t.length-1]!==""&&t.push(""),t.push(St(i(u),"")))}return t.join(`
`)+`
`}var Nn=class e{constructor(n,t,o){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,ut,{value:Ri});let r=null;typeof t=="function"||Array.isArray(t)?r=t:o===void 0&&t&&(o=t,t=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},o);this.options=i;let{version:a}=i;o?._directives?(this.directives=o._directives.atDocument(),this.directives.yaml.explicit&&(a=this.directives.yaml.version)):this.directives=new Jt({version:a}),this.setSchema(a,o),this.contents=n===void 0?null:this.createNode(n,r,o)}clone(){let n=Object.create(e.prototype,{[ut]:{value:Ri}});return n.commentBefore=this.commentBefore,n.comment=this.comment,n.errors=this.errors.slice(),n.warnings=this.warnings.slice(),n.options=Object.assign({},this.options),this.directives&&(n.directives=this.directives.clone()),n.schema=this.schema.clone(),n.contents=Oe(this.contents)?this.contents.clone(n.schema):this.contents,this.range&&(n.range=this.range.slice()),n}add(n){No(this.contents)&&this.contents.add(n)}addIn(n,t){No(this.contents)&&this.contents.addIn(n,t)}createAlias(n,t){if(!n.anchor){let o=Fa(this);n.anchor=!t||o.has(t)?za(t||"a",o):t}return new sn(n.anchor)}createNode(n,t,o){let r;if(typeof t=="function")n=t.call({"":n},"",n),r=t;else if(Array.isArray(t)){let w=E=>typeof E=="number"||E instanceof String||E instanceof Number,b=t.filter(w).map(String);b.length>0&&(t=t.concat(b)),r=t}else o===void 0&&t&&(o=t,t=void 0);let{aliasDuplicateObjects:i,anchorPrefix:a,flow:l,keepUndefined:u,onTagObj:d,tag:f}=o??{},{onAnchor:m,setAnchors:p,sourceObjects:h}=_u(this,a||"a"),y={aliasDuplicateObjects:i??!0,keepUndefined:u??!1,onAnchor:m,onTagObj:d,replacer:r,schema:this.schema,sourceObjects:h},g=an(n,f,y);return l&&$e(g)&&(g.flow=!0),p(),g}createPair(n,t,o={}){let r=this.createNode(n,null,o),i=this.createNode(t,null,o);return new Ue(r,i)}delete(n){return No(this.contents)?this.contents.delete(n):!1}deleteIn(n){return bo(n)?this.contents==null?!1:(this.contents=null,!0):No(this.contents)?this.contents.deleteIn(n):!1}get(n,t){return $e(this.contents)?this.contents.get(n,t):void 0}getIn(n,t){return bo(n)?!t&&Ce(this.contents)?this.contents.value:this.contents:$e(this.contents)?this.contents.getIn(n,t):void 0}has(n){return $e(this.contents)?this.contents.has(n):!1}hasIn(n){return bo(n)?this.contents!==void 0:$e(this.contents)?this.contents.hasIn(n):!1}set(n,t){this.contents==null?this.contents=gr(this.schema,[n],t):No(this.contents)&&this.contents.set(n,t)}setIn(n,t){bo(n)?this.contents=t:this.contents==null?this.contents=gr(this.schema,Array.from(n),t):No(this.contents)&&this.contents.setIn(n,t)}setSchema(n,t={}){typeof n=="number"&&(n=String(n));let o;switch(n){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new Jt({version:"1.1"}),o={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=n:this.directives=new Jt({version:n}),o={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,o=null;break;default:{let r=JSON.stringify(n);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${r}`)}}if(t.schema instanceof Object)this.schema=t.schema;else if(o)this.schema=new _r(Object.assign(o,t));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:n,jsonArg:t,mapAsMap:o,maxAliasCount:r,onAnchor:i,reviver:a}={}){let l={anchors:new Map,doc:this,keep:!n,mapAsMap:o===!0,mapKeyWarned:!1,maxAliasCount:typeof r=="number"?r:100},u=Ze(this.contents,t??"",l);if(typeof i=="function")for(let{count:d,res:f}of l.anchors.values())i(f,d);return typeof a=="function"?vn(a,{"":u},"",u):u}toJSON(n,t){return this.toJS({json:!0,jsonArg:n,mapAsMap:!1,onAnchor:t})}toString(n={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in n&&(!Number.isInteger(n.indent)||Number(n.indent)<=0)){let t=JSON.stringify(n.indent);throw new Error(`"indent" option must be a positive integer, not ${t}`)}return Yu(this,n)}};function No(e){if($e(e))return!0;throw new Error("Expected a YAML collection as document contents")}var Cr=class extends Error{constructor(n,t,o,r){super(),this.name=n,this.code=o,this.message=r,this.pos=t}},Rt=class extends Cr{constructor(n,t,o){super("YAMLParseError",n,t,o)}},Tr=class extends Cr{constructor(n,t,o){super("YAMLWarning",n,t,o)}},tl=(e,n)=>t=>{if(t.pos[0]===-1)return;t.linePos=t.pos.map(l=>n.linePos(l));let{line:o,col:r}=t.linePos[0];t.message+=` at line ${o}, column ${r}`;let i=r-1,a=e.substring(n.lineStarts[o-1],n.lineStarts[o]).replace(/[\n\r]+$/,"");if(i>=60&&a.length>80){let l=Math.min(i-39,a.length-79);a="\u2026"+a.substring(l),i-=l-1}if(a.length>80&&(a=a.substring(0,79)+"\u2026"),o>1&&/^ *$/.test(a.substring(0,i))){let l=e.substring(n.lineStarts[o-2],n.lineStarts[o-1]);l.length>80&&(l=l.substring(0,79)+`\u2026
`),a=l+a}if(/[^ ]/.test(a)){let l=1,u=t.linePos[1];u?.line===o&&u.col>r&&(l=Math.max(1,Math.min(u.col-r,80-i)));let d=" ".repeat(i)+"^".repeat(l);t.message+=`:

${a}
${d}
`}};function Zt(e,{flow:n,indicator:t,next:o,offset:r,onError:i,parentIndent:a,startOnNewline:l}){let u=!1,d=l,f=l,m="",p="",h=!1,y=!1,g=null,w=null,b=null,E=null,v=null,N=null,_=null;for(let D of e)switch(y&&(D.type!=="space"&&D.type!=="newline"&&D.type!=="comma"&&i(D.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),y=!1),g&&(d&&D.type!=="comment"&&D.type!=="newline"&&i(g,"TAB_AS_INDENT","Tabs are not allowed as indentation"),g=null),D.type){case"space":!n&&(t!=="doc-start"||o?.type!=="flow-collection")&&D.source.includes("	")&&(g=D),f=!0;break;case"comment":{f||i(D,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let V=D.source.substring(1)||" ";m?m+=p+V:m=V,p="",d=!1;break}case"newline":d?m?m+=D.source:(!N||t!=="seq-item-ind")&&(u=!0):p+=D.source,d=!0,h=!0,(w||b)&&(E=D),f=!0;break;case"anchor":w&&i(D,"MULTIPLE_ANCHORS","A node can have at most one anchor"),D.source.endsWith(":")&&i(D.offset+D.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),w=D,_??(_=D.offset),d=!1,f=!1,y=!0;break;case"tag":{b&&i(D,"MULTIPLE_TAGS","A node can have at most one tag"),b=D,_??(_=D.offset),d=!1,f=!1,y=!0;break}case t:(w||b)&&i(D,"BAD_PROP_ORDER",`Anchors and tags must be after the ${D.source} indicator`),N&&i(D,"UNEXPECTED_TOKEN",`Unexpected ${D.source} in ${n??"collection"}`),N=D,d=t==="seq-item-ind"||t==="explicit-key-ind",f=!1;break;case"comma":if(n){v&&i(D,"UNEXPECTED_TOKEN",`Unexpected , in ${n}`),v=D,d=!1,f=!1;break}default:i(D,"UNEXPECTED_TOKEN",`Unexpected ${D.type} token`),d=!1,f=!1}let A=e[e.length-1],P=A?A.offset+A.source.length:r;return y&&o&&o.type!=="space"&&o.type!=="newline"&&o.type!=="comma"&&(o.type!=="scalar"||o.source!=="")&&i(o.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),g&&(d&&g.indent<=a||o?.type==="block-map"||o?.type==="block-seq")&&i(g,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:v,found:N,spaceBefore:u,comment:m,hasNewline:h,anchor:w,tag:b,newlineAfterProp:E,end:P,start:_??P}}function En(e){if(!e)return null;switch(e.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(e.source.includes(`
`))return!0;if(e.end){for(let n of e.end)if(n.type==="newline")return!0}return!1;case"flow-collection":for(let n of e.items){for(let t of n.start)if(t.type==="newline")return!0;if(n.sep){for(let t of n.sep)if(t.type==="newline")return!0}if(En(n.key)||En(n.value))return!0}return!1;default:return!0}}function Ir(e,n,t){if(n?.type==="flow-collection"){let o=n.end[0];o.indent===e&&(o.source==="]"||o.source==="}")&&En(n)&&t(o,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function ps(e,n,t){let{uniqueKeys:o}=e.options;if(o===!1)return!1;let r=typeof o=="function"?o:(i,a)=>i===a||Ce(i)&&Ce(a)&&i.value===a.value;return n.some(i=>r(i.key,t))}var Gu="All mapping items must start at the same column";function Ju({composeNode:e,composeEmptyNode:n},t,o,r,i){let a=i?.nodeClass??Ke,l=new a(t.schema);t.atRoot&&(t.atRoot=!1);let u=o.offset,d=null;for(let f of o.items){let{start:m,key:p,sep:h,value:y}=f,g=Zt(m,{indicator:"explicit-key-ind",next:p??h?.[0],offset:u,onError:r,parentIndent:o.indent,startOnNewline:!0}),w=!g.found;if(w){if(p&&(p.type==="block-seq"?r(u,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in p&&p.indent!==o.indent&&r(u,"BAD_INDENT",Gu)),!g.anchor&&!g.tag&&!h){d=g.end,g.comment&&(l.comment?l.comment+=`
`+g.comment:l.comment=g.comment);continue}(g.newlineAfterProp||En(p))&&r(p??m[m.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else g.found?.indent!==o.indent&&r(u,"BAD_INDENT",Gu);t.atKey=!0;let b=g.end,E=p?e(t,p,g,r):n(t,b,m,null,g,r);t.schema.compat&&Ir(o.indent,p,r),t.atKey=!1,ps(t,l.items,E)&&r(b,"DUPLICATE_KEY","Map keys must be unique");let v=Zt(h??[],{indicator:"map-value-ind",next:y,offset:E.range[2],onError:r,parentIndent:o.indent,startOnNewline:!p||p.type==="block-scalar"});if(u=v.end,v.found){w&&(y?.type==="block-map"&&!v.hasNewline&&r(u,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),t.options.strict&&g.start<v.found.offset-1024&&r(E.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));let N=y?e(t,y,v,r):n(t,u,h,null,v,r);t.schema.compat&&Ir(o.indent,y,r),u=N.range[2];let _=new Ue(E,N);t.options.keepSourceTokens&&(_.srcToken=f),l.items.push(_)}else{w&&r(E.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),v.comment&&(E.comment?E.comment+=`
`+v.comment:E.comment=v.comment);let N=new Ue(E);t.options.keepSourceTokens&&(N.srcToken=f),l.items.push(N)}}return d&&d<u&&r(d,"IMPOSSIBLE","Map comment with trailing content"),l.range=[o.offset,u,d??u],l}function Xu({composeNode:e,composeEmptyNode:n},t,o,r,i){let a=i?.nodeClass??st,l=new a(t.schema);t.atRoot&&(t.atRoot=!1),t.atKey&&(t.atKey=!1);let u=o.offset,d=null;for(let{start:f,value:m}of o.items){let p=Zt(f,{indicator:"seq-item-ind",next:m,offset:u,onError:r,parentIndent:o.indent,startOnNewline:!0});if(!p.found)if(p.anchor||p.tag||m)m?.type==="block-seq"?r(p.end,"BAD_INDENT","All sequence items must start at the same column"):r(u,"MISSING_CHAR","Sequence item without - indicator");else{d=p.end,p.comment&&(l.comment=p.comment);continue}let h=m?e(t,m,p,r):n(t,p.end,f,null,p,r);t.schema.compat&&Ir(o.indent,m,r),u=h.range[2],l.items.push(h)}return l.range=[o.offset,u,d??u],l}function Qt(e,n,t,o){let r="";if(e){let i=!1,a="";for(let l of e){let{source:u,type:d}=l;switch(d){case"space":i=!0;break;case"comment":{t&&!i&&o(l,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let f=u.substring(1)||" ";r?r+=a+f:r=f,a="";break}case"newline":r&&(a+=u),i=!0;break;default:o(l,"UNEXPECTED_TOKEN",`Unexpected ${d} at node end`)}n+=u.length}}return{comment:r,offset:n}}var nl="Block collections are not allowed within flow collections",ol=e=>e&&(e.type==="block-map"||e.type==="block-seq");function Zu({composeNode:e,composeEmptyNode:n},t,o,r,i){let a=o.start.source==="{",l=a?"flow map":"flow sequence",u=i?.nodeClass??(a?Ke:st),d=new u(t.schema);d.flow=!0;let f=t.atRoot;f&&(t.atRoot=!1),t.atKey&&(t.atKey=!1);let m=o.offset+o.start.source.length;for(let w=0;w<o.items.length;++w){let b=o.items[w],{start:E,key:v,sep:N,value:_}=b,A=Zt(E,{flow:l,indicator:"explicit-key-ind",next:v??N?.[0],offset:m,onError:r,parentIndent:o.indent,startOnNewline:!1});if(!A.found){if(!A.anchor&&!A.tag&&!N&&!_){w===0&&A.comma?r(A.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${l}`):w<o.items.length-1&&r(A.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${l}`),A.comment&&(d.comment?d.comment+=`
`+A.comment:d.comment=A.comment),m=A.end;continue}!a&&t.options.strict&&En(v)&&r(v,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(w===0)A.comma&&r(A.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${l}`);else if(A.comma||r(A.start,"MISSING_CHAR",`Missing , between ${l} items`),A.comment){let P="";e:for(let D of E)switch(D.type){case"comma":case"space":break;case"comment":P=D.source.substring(1);break e;default:break e}if(P){let D=d.items[d.items.length-1];Ae(D)&&(D=D.value??D.key),D.comment?D.comment+=`
`+P:D.comment=P,A.comment=A.comment.substring(P.length+1)}}if(!a&&!N&&!A.found){let P=_?e(t,_,A,r):n(t,A.end,N,null,A,r);d.items.push(P),m=P.range[2],ol(_)&&r(P.range,"BLOCK_IN_FLOW",nl)}else{t.atKey=!0;let P=A.end,D=v?e(t,v,A,r):n(t,P,E,null,A,r);ol(v)&&r(D.range,"BLOCK_IN_FLOW",nl),t.atKey=!1;let V=Zt(N??[],{flow:l,indicator:"map-value-ind",next:_,offset:D.range[2],onError:r,parentIndent:o.indent,startOnNewline:!1});if(V.found){if(!a&&!A.found&&t.options.strict){if(N)for(let te of N){if(te===V.found)break;if(te.type==="newline"){r(te,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}A.start<V.found.offset-1024&&r(V.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else _&&("source"in _&&_.source?.[0]===":"?r(_,"MISSING_CHAR",`Missing space after : in ${l}`):r(V.start,"MISSING_CHAR",`Missing , or : between ${l} items`));let ne=_?e(t,_,V,r):V.found?n(t,V.end,N,null,V,r):null;ne?ol(_)&&r(ne.range,"BLOCK_IN_FLOW",nl):V.comment&&(D.comment?D.comment+=`
`+V.comment:D.comment=V.comment);let K=new Ue(D,ne);if(t.options.keepSourceTokens&&(K.srcToken=b),a){let te=d;ps(t,te.items,D)&&r(P,"DUPLICATE_KEY","Map keys must be unique"),te.items.push(K)}else{let te=new Ke(t.schema);te.flow=!0,te.items.push(K);let Z=(ne??D).range;te.range=[D.range[0],Z[1],Z[2]],d.items.push(te)}m=ne?ne.range[2]:V.end}}let p=a?"}":"]",[h,...y]=o.end,g=m;if(h?.source===p)g=h.offset+h.source.length;else{let w=l[0].toUpperCase()+l.substring(1),b=f?`${w} must end with a ${p}`:`${w} in block collection must be sufficiently indented and end with a ${p}`;r(m,f?"MISSING_CHAR":"BAD_INDENT",b),h&&h.source.length!==1&&y.unshift(h)}if(y.length>0){let w=Qt(y,g,t.options.strict,r);w.comment&&(d.comment?d.comment+=`
`+w.comment:d.comment=w.comment),d.range=[o.offset,g,w.offset]}else d.range=[o.offset,g,g];return d}function rl(e,n,t,o,r,i){let a=t.type==="block-map"?Ju(e,n,t,o,i):t.type==="block-seq"?Xu(e,n,t,o,i):Zu(e,n,t,o,i),l=a.constructor;return r==="!"||r===l.tagName?(a.tag=l.tagName,a):(r&&(a.tag=r),a)}function Qu(e,n,t,o,r){let i=o.tag,a=i?n.directives.tagName(i.source,p=>r(i,"TAG_RESOLVE_FAILED",p)):null;if(t.type==="block-seq"){let{anchor:p,newlineAfterProp:h}=o,y=p&&i?p.offset>i.offset?p:i:p??i;y&&(!h||h.offset<y.offset)&&r(y,"MISSING_CHAR","Missing newline after block sequence props")}let l=t.type==="block-map"?"map":t.type==="block-seq"?"seq":t.start.source==="{"?"map":"seq";if(!i||!a||a==="!"||a===Ke.tagName&&l==="map"||a===st.tagName&&l==="seq")return rl(e,n,t,r,a);let u=n.schema.tags.find(p=>p.tag===a&&p.collection===l);if(!u){let p=n.schema.knownTags[a];if(p?.collection===l)n.schema.tags.push(Object.assign({},p,{default:!1})),u=p;else return p?r(i,"BAD_COLLECTION_TYPE",`${p.tag} used for ${l} collection, but expects ${p.collection??"scalar"}`,!0):r(i,"TAG_RESOLVE_FAILED",`Unresolved tag: ${a}`,!0),rl(e,n,t,r,a)}let d=rl(e,n,t,r,a,u),f=u.resolve?.(d,p=>r(i,"TAG_RESOLVE_FAILED",p),n.options)??d,m=Oe(f)?f:new ge(f);return m.range=d.range,m.tag=a,u?.format&&(m.format=u.format),m}function il(e,n,t){let o=n.offset,r=Qg(n,e.options.strict,t);if(!r)return{value:"",type:null,comment:"",range:[o,o,o]};let i=r.mode===">"?ge.BLOCK_FOLDED:ge.BLOCK_LITERAL,a=n.source?ew(n.source):[],l=a.length;for(let g=a.length-1;g>=0;--g){let w=a[g][1];if(w===""||w==="\r")l=g;else break}if(l===0){let g=r.chomp==="+"&&a.length>0?`
`.repeat(Math.max(1,a.length-1)):"",w=o+r.length;return n.source&&(w+=n.source.length),{value:g,type:i,comment:r.comment,range:[o,w,w]}}let u=n.indent+r.indent,d=n.offset+r.length,f=0;for(let g=0;g<l;++g){let[w,b]=a[g];if(b===""||b==="\r")r.indent===0&&w.length>u&&(u=w.length);else{w.length<u&&t(d+w.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),r.indent===0&&(u=w.length),f=g,u===0&&!e.atRoot&&t(d,"BAD_INDENT","Block scalar values in collections must be indented");break}d+=w.length+b.length+1}for(let g=a.length-1;g>=l;--g)a[g][0].length>u&&(l=g+1);let m="",p="",h=!1;for(let g=0;g<f;++g)m+=a[g][0].slice(u)+`
`;for(let g=f;g<l;++g){let[w,b]=a[g];d+=w.length+b.length+1;let E=b[b.length-1]==="\r";if(E&&(b=b.slice(0,-1)),b&&w.length<u){let N=`Block scalar lines must not be less indented than their ${r.indent?"explicit indentation indicator":"first line"}`;t(d-b.length-(E?2:1),"BAD_INDENT",N),w=""}i===ge.BLOCK_LITERAL?(m+=p+w.slice(u)+b,p=`
`):w.length>u||b[0]==="	"?(p===" "?p=`
`:!h&&p===`
`&&(p=`

`),m+=p+w.slice(u)+b,p=`
`,h=!0):b===""?p===`
`?m+=`
`:p=`
`:(m+=p+b,p=" ",h=!1)}switch(r.chomp){case"-":break;case"+":for(let g=l;g<a.length;++g)m+=`
`+a[g][0].slice(u);m[m.length-1]!==`
`&&(m+=`
`);break;default:m+=`
`}let y=o+r.length+n.source.length;return{value:m,type:i,comment:r.comment,range:[o,y,y]}}function Qg({offset:e,props:n},t,o){if(n[0].type!=="block-scalar-header")return o(n[0],"IMPOSSIBLE","Block scalar header not found"),null;let{source:r}=n[0],i=r[0],a=0,l="",u=-1;for(let p=1;p<r.length;++p){let h=r[p];if(!l&&(h==="-"||h==="+"))l=h;else{let y=Number(h);!a&&y?a=y:u===-1&&(u=e+p)}}u!==-1&&o(u,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${r}`);let d=!1,f="",m=r.length;for(let p=1;p<n.length;++p){let h=n[p];switch(h.type){case"space":d=!0;case"newline":m+=h.source.length;break;case"comment":t&&!d&&o(h,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),m+=h.source.length,f=h.source.substring(1);break;case"error":o(h,"UNEXPECTED_TOKEN",h.message),m+=h.source.length;break;default:{let y=`Unexpected token in block scalar header: ${h.type}`;o(h,"UNEXPECTED_TOKEN",y);let g=h.source;g&&typeof g=="string"&&(m+=g.length)}}}return{mode:i,indent:a,chomp:l,comment:f,length:m}}function ew(e){let n=e.split(/\n( *)/),t=n[0],o=t.match(/^( *)/),i=[o?.[1]?[o[1],t.slice(o[1].length)]:["",t]];for(let a=1;a<n.length;a+=2)i.push([n[a],n[a+1]]);return i}function sl(e,n,t){let{offset:o,type:r,source:i,end:a}=e,l,u,d=(p,h,y)=>t(o+p,h,y);switch(r){case"scalar":l=ge.PLAIN,u=tw(i,d);break;case"single-quoted-scalar":l=ge.QUOTE_SINGLE,u=nw(i,d);break;case"double-quoted-scalar":l=ge.QUOTE_DOUBLE,u=ow(i,d);break;default:return t(e,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${r}`),{value:"",type:null,comment:"",range:[o,o+i.length,o+i.length]}}let f=o+i.length,m=Qt(a,f,n,t);return{value:u,type:l,comment:m.comment,range:[o,f,m.offset]}}function tw(e,n){let t="";switch(e[0]){case"	":t="a tab character";break;case",":t="flow indicator character ,";break;case"%":t="directive indicator character %";break;case"|":case">":{t=`block scalar indicator ${e[0]}`;break}case"@":case"`":{t=`reserved character ${e[0]}`;break}}return t&&n(0,"BAD_SCALAR_START",`Plain value cannot start with ${t}`),ed(e)}function nw(e,n){return(e[e.length-1]!=="'"||e.length===1)&&n(e.length,"MISSING_CHAR","Missing closing 'quote"),ed(e.slice(1,-1)).replace(/''/g,"'")}function ed(e){let n=/(.*?)\r?\n/sy,t=n.exec(e);if(!t)return e;let o,r;try{o=new RegExp("(?<![ 	])[ 	]+$"),r=new RegExp("^[ 	]+|(?<![ 	])[ 	]+$","g")}catch{o=/[ \t]+$/,r=/^[ \t]+|[ \t]+$/g}let i=t[1].replace(o,""),a=" ",l=n.lastIndex;for(;t=n.exec(e);){let d=t[1].replace(r,"");d===""?a===`
`?i+=a:a=`
`:(i+=a+d,a=" "),l=n.lastIndex}let u=/[ \t]*(.*)/sy;return u.lastIndex=l,t=u.exec(e),i+a+(t?.[1]??"")}function ow(e,n){let t="";for(let o=1;o<e.length-1;++o){let r=e[o];if(!(r==="\r"&&e[o+1]===`
`))if(r===`
`){let{fold:i,offset:a}=rw(e,o);t+=i,o=a}else if(r==="\\"){let i=e[++o],a=iw[i];if(a)t+=a;else if(i===`
`)for(i=e[o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="\r"&&e[o+1]===`
`)for(i=e[++o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="x"||i==="u"||i==="U"){let l=i==="x"?2:i==="u"?4:8;t+=sw(e,o+1,l,n),o+=l}else{let l=e.substr(o-1,2);n(o-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${l}`),t+=l}}else if(r===" "||r==="	"){let i=o,a=e[o+1];for(;a===" "||a==="	";)a=e[++o+1];a!==`
`&&!(a==="\r"&&e[o+2]===`
`)&&(t+=o>i?e.slice(i,o+1):r)}else t+=r}return(e[e.length-1]!=='"'||e.length===1)&&n(e.length,"MISSING_CHAR",'Missing closing "quote'),t}function rw(e,n){let t="",o=e[n+1];for(;(o===" "||o==="	"||o===`
`||o==="\r")&&!(o==="\r"&&e[n+2]!==`
`);)o===`
`&&(t+=`
`),n+=1,o=e[n+1];return t||(t=" "),{fold:t,offset:n}}var iw={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"\x85",_:"\xA0",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function sw(e,n,t,o){let r=e.substr(n,t),a=r.length===t&&/^[0-9a-fA-F]+$/.test(r)?parseInt(r,16):NaN;try{return String.fromCodePoint(a)}catch{let l=e.substr(n-2,t+2);return o(n-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${l}`),l}}function al(e,n,t,o){let{value:r,type:i,comment:a,range:l}=n.type==="block-scalar"?il(e,n,o):sl(n,e.options.strict,o),u=t?e.directives.tagName(t.source,m=>o(t,"TAG_RESOLVE_FAILED",m)):null,d;e.options.stringKeys&&e.atKey?d=e.schema[bt]:u?d=aw(e.schema,r,u,t,o):n.type==="scalar"?d=lw(e,r,n,o):d=e.schema[bt];let f;try{let m=d.resolve(r,p=>o(t??n,"TAG_RESOLVE_FAILED",p),e.options);f=Ce(m)?m:new ge(m)}catch(m){let p=m instanceof Error?m.message:String(m);o(t??n,"TAG_RESOLVE_FAILED",p),f=new ge(r)}return f.range=l,f.source=r,i&&(f.type=i),u&&(f.tag=u),d.format&&(f.format=d.format),a&&(f.comment=a),f}function aw(e,n,t,o,r){if(t==="!")return e[bt];let i=[];for(let l of e.tags)if(!l.collection&&l.tag===t)if(l.default&&l.test)i.push(l);else return l;for(let l of i)if(l.test?.test(n))return l;let a=e.knownTags[t];return a&&!a.collection?(e.tags.push(Object.assign({},a,{default:!1,test:void 0})),a):(r(o,"TAG_RESOLVE_FAILED",`Unresolved tag: ${t}`,t!=="tag:yaml.org,2002:str"),e[bt])}function lw({atKey:e,directives:n,schema:t},o,r,i){let a=t.tags.find(l=>(l.default===!0||e&&l.default==="key")&&l.test?.test(o))||t[bt];if(t.compat){let l=t.compat.find(u=>u.default&&u.test?.test(o))??t[bt];if(a.tag!==l.tag){let u=n.tagString(a.tag),d=n.tagString(l.tag),f=`Value may be parsed as either ${u} or ${d}`;i(r,"TAG_RESOLVE_FAILED",f,!0)}}return a}function td(e,n,t){if(n){t??(t=n.length);for(let o=t-1;o>=0;--o){let r=n[o];switch(r.type){case"space":case"comment":case"newline":e-=r.source.length;continue}for(r=n[++o];r?.type==="space";)e+=r.source.length,r=n[++o];break}}return e}var cw={composeNode:ll,composeEmptyNode:fs};function ll(e,n,t,o){let r=e.atKey,{spaceBefore:i,comment:a,anchor:l,tag:u}=t,d,f=!0;switch(n.type){case"alias":d=uw(e,n,o),(l||u)&&o(n,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":d=al(e,n,u,o),l&&(d.anchor=l.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{d=Qu(cw,e,n,t,o),l&&(d.anchor=l.source.substring(1))}catch(m){let p=m instanceof Error?m.message:String(m);o(n,"RESOURCE_EXHAUSTION",p)}break;default:{let m=n.type==="error"?n.message:`Unsupported token (type: ${n.type})`;o(n,"UNEXPECTED_TOKEN",m),f=!1}}return d??(d=fs(e,n.offset,void 0,null,t,o)),l&&d.anchor===""&&o(l,"BAD_ALIAS","Anchor cannot be an empty string"),r&&e.options.stringKeys&&(!Ce(d)||typeof d.value!="string"||d.tag&&d.tag!=="tag:yaml.org,2002:str")&&o(u??n,"NON_STRING_KEY","With stringKeys, all keys must be strings"),i&&(d.spaceBefore=!0),a&&(n.type==="scalar"&&n.source===""?d.comment=a:d.commentBefore=a),e.options.keepSourceTokens&&f&&(d.srcToken=n),d}function fs(e,n,t,o,{spaceBefore:r,comment:i,anchor:a,tag:l,end:u},d){let f={type:"scalar",offset:td(n,t,o),indent:-1,source:""},m=al(e,f,l,d);return a&&(m.anchor=a.source.substring(1),m.anchor===""&&d(a,"BAD_ALIAS","Anchor cannot be an empty string")),r&&(m.spaceBefore=!0),i&&(m.comment=i,m.range[2]=u),m}function uw({options:e},{offset:n,source:t,end:o},r){let i=new sn(t.substring(1));i.source===""&&r(n,"BAD_ALIAS","Alias cannot be an empty string"),i.source.endsWith(":")&&r(n+t.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);let a=n+t.length,l=Qt(o,a,e.strict,r);return i.range=[n,a,l.offset],l.comment&&(i.comment=l.comment),i}function nd(e,n,{offset:t,start:o,value:r,end:i},a){let l=Object.assign({_directives:n},e),u=new Nn(void 0,l),d={atKey:!1,atRoot:!0,directives:u.directives,options:u.options,schema:u.schema},f=Zt(o,{indicator:"doc-start",next:r??i?.[0],offset:t,onError:a,parentIndent:0,startOnNewline:!0});f.found&&(u.directives.docStart=!0,r&&(r.type==="block-map"||r.type==="block-seq")&&!f.hasNewline&&a(f.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),u.contents=r?ll(d,r,f,a):fs(d,f.end,o,null,f,a);let m=u.contents.range[2],p=Qt(i,m,!1,a);return p.comment&&(u.comment=p.comment),u.range=[t,m,p.offset],u}function Ar(e){if(typeof e=="number")return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:n,source:t}=e;return[n,n+(typeof t=="string"?t.length:1)]}function od(e){let n="",t=!1,o=!1;for(let r=0;r<e.length;++r){let i=e[r];switch(i[0]){case"#":n+=(n===""?"":o?`

`:`
`)+(i.substring(1)||" "),t=!0,o=!1;break;case"%":e[r+1]?.[0]!=="#"&&(r+=1),t=!1;break;default:t||(o=!0),t=!1}}return{comment:n,afterEmptyLine:o}}var Or=class{constructor(n={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(t,o,r,i)=>{let a=Ar(t);i?this.warnings.push(new Tr(a,o,r)):this.errors.push(new Rt(a,o,r))},this.directives=new Jt({version:n.version||"1.2"}),this.options=n}decorate(n,t){let{comment:o,afterEmptyLine:r}=od(this.prelude);if(o){let i=n.contents;if(t)n.comment=n.comment?`${n.comment}
${o}`:o;else if(r||n.directives.docStart||!i)n.commentBefore=o;else if($e(i)&&!i.flow&&i.items.length>0){let a=i.items[0];Ae(a)&&(a=a.key);let l=a.commentBefore;a.commentBefore=l?`${o}
${l}`:o}else{let a=i.commentBefore;i.commentBefore=a?`${o}
${a}`:o}}if(t){for(let i=0;i<this.errors.length;++i)n.errors.push(this.errors[i]);for(let i=0;i<this.warnings.length;++i)n.warnings.push(this.warnings[i])}else n.errors=this.errors,n.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:od(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(n,t=!1,o=-1){for(let r of n)yield*this.next(r);yield*this.end(t,o)}*next(n){switch(n.type){case"directive":this.directives.add(n.source,(t,o,r)=>{let i=Ar(n);i[0]+=t,this.onError(i,"BAD_DIRECTIVE",o,r)}),this.prelude.push(n.source),this.atDirectives=!0;break;case"document":{let t=nd(this.options,this.directives,n,this.onError);this.atDirectives&&!t.directives.docStart&&this.onError(n,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(t,!1),this.doc&&(yield this.doc),this.doc=t,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(n.source);break;case"error":{let t=n.source?`${n.message}: ${JSON.stringify(n.source)}`:n.message,o=new Rt(Ar(n),"UNEXPECTED_TOKEN",t);this.atDirectives||!this.doc?this.errors.push(o):this.doc.errors.push(o);break}case"doc-end":{if(!this.doc){let o="Unexpected doc-end without preceding document";this.errors.push(new Rt(Ar(n),"UNEXPECTED_TOKEN",o));break}this.doc.directives.docEnd=!0;let t=Qt(n.end,n.offset+n.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),t.comment){let o=this.doc.comment;this.doc.comment=o?`${o}
${t.comment}`:t.comment}this.doc.range[2]=t.offset;break}default:this.errors.push(new Rt(Ar(n),"UNEXPECTED_TOKEN",`Unsupported token ${n.type}`))}}*end(n=!1,t=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(n){let o=Object.assign({_directives:this.directives},this.options),r=new Nn(void 0,o);this.atDirectives&&this.onError(t,"MISSING_CHAR","Missing directives-end indicator line"),r.range=[0,t,t],this.decorate(r,!1),yield r}}};var cl=Symbol("break visit"),dw=Symbol("skip children"),rd=Symbol("remove item");function Bn(e,n){"type"in e&&e.type==="document"&&(e={start:e.start,value:e.value}),id(Object.freeze([]),e,n)}Bn.BREAK=cl;Bn.SKIP=dw;Bn.REMOVE=rd;Bn.itemAtPath=(e,n)=>{let t=e;for(let[o,r]of n){let i=t?.[o];if(i&&"items"in i)t=i.items[r];else return}return t};Bn.parentCollection=(e,n)=>{let t=Bn.itemAtPath(e,n.slice(0,-1)),o=n[n.length-1][0],r=t?.[o];if(r&&"items"in r)return r;throw new Error("Parent collection not found")};function id(e,n,t){let o=t(n,e);if(typeof o=="symbol")return o;for(let r of["key","value"]){let i=n[r];if(i&&"items"in i){for(let a=0;a<i.items.length;++a){let l=id(Object.freeze(e.concat([[r,a]])),i.items[a],t);if(typeof l=="number")a=l-1;else{if(l===cl)return cl;l===rd&&(i.items.splice(a,1),a-=1)}}typeof o=="function"&&r==="key"&&(o=o(n,e))}}return typeof o=="function"?o(n,e):o}var ul="\uFEFF",dl="",pl="",ms="";function sd(e){switch(e){case ul:return"byte-order-mark";case dl:return"doc-mode";case pl:return"flow-error-end";case ms:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(e[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function Ht(e){switch(e){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}var ad=new Set("0123456789ABCDEFabcdef"),fw=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),hs=new Set(",[]{}"),mw=new Set(` ,[]{}
\r	`),fl=e=>!e||mw.has(e),Mr=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(n,t=!1){if(n){if(typeof n!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+n:n,this.lineEndPos=null}this.atEnd=!t;let o=this.next??"stream";for(;o&&(t||this.hasChars(1));)o=yield*this.parseNext(o)}atLineEnd(){let n=this.pos,t=this.buffer[n];for(;t===" "||t==="	";)t=this.buffer[++n];return!t||t==="#"||t===`
`?!0:t==="\r"?this.buffer[n+1]===`
`:!1}charAt(n){return this.buffer[this.pos+n]}continueScalar(n){let t=this.buffer[n];if(this.indentNext>0){let o=0;for(;t===" ";)t=this.buffer[++o+n];if(t==="\r"){let r=this.buffer[o+n+1];if(r===`
`||!r&&!this.atEnd)return n+o+1}return t===`
`||o>=this.indentNext||!t&&!this.atEnd?n+o:-1}if(t==="-"||t==="."){let o=this.buffer.substr(n,3);if((o==="---"||o==="...")&&Ht(this.buffer[n+3]))return-1}return n}getLine(){let n=this.lineEndPos;return(typeof n!="number"||n!==-1&&n<this.pos)&&(n=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=n),n===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[n-1]==="\r"&&(n-=1),this.buffer.substring(this.pos,n))}hasChars(n){return this.pos+n<=this.buffer.length}setNext(n){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=n,null}peek(n){return this.buffer.substr(this.pos,n)}*parseNext(n){switch(n){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let n=this.getLine();if(n===null)return this.setNext("stream");if(n[0]===ul&&(yield*this.pushCount(1),n=n.substring(1)),n[0]==="%"){let t=n.length,o=n.indexOf("#");for(;o!==-1;){let i=n[o-1];if(i===" "||i==="	"){t=o-1;break}else o=n.indexOf("#",o+1)}for(;;){let i=n[t-1];if(i===" "||i==="	")t-=1;else break}let r=(yield*this.pushCount(t))+(yield*this.pushSpaces(!0));return yield*this.pushCount(n.length-r),this.pushNewline(),"stream"}if(this.atLineEnd()){let t=yield*this.pushSpaces(!0);return yield*this.pushCount(n.length-t),yield*this.pushNewline(),"stream"}return yield dl,yield*this.parseLineStart()}*parseLineStart(){let n=this.charAt(0);if(!n&&!this.atEnd)return this.setNext("line-start");if(n==="-"||n==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");let t=this.peek(3);if((t==="---"||t==="...")&&Ht(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,t==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!Ht(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[n,t]=this.peek(2);if(!t&&!this.atEnd)return this.setNext("block-start");if((n==="-"||n==="?"||n===":")&&Ht(t)){let o=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=o,"block-start"}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);let n=this.getLine();if(n===null)return this.setNext("doc");let t=yield*this.pushIndicators();switch(n[t]){case"#":yield*this.pushCount(n.length-t);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(fl),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return t+=yield*this.parseBlockScalarHeader(),t+=yield*this.pushSpaces(!0),yield*this.pushCount(n.length-t),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let n,t,o=-1;do n=yield*this.pushNewline(),n>0?(t=yield*this.pushSpaces(!1),this.indentValue=o=t):t=0,t+=yield*this.pushSpaces(!0);while(n+t>0);let r=this.getLine();if(r===null)return this.setNext("flow");if((o!==-1&&o<this.indentNext&&r[0]!=="#"||o===0&&(r.startsWith("---")||r.startsWith("..."))&&Ht(r[3]))&&!(o===this.indentNext-1&&this.flowLevel===1&&(r[0]==="]"||r[0]==="}")))return this.flowLevel=0,yield pl,yield*this.parseLineStart();let i=0;for(;r[i]===",";)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),r[i]){case void 0:return"flow";case"#":return yield*this.pushCount(r.length-i),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(fl),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{let a=this.charAt(1);if(this.flowKey||Ht(a)||a===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let n=this.charAt(0),t=this.buffer.indexOf(n,this.pos+1);if(n==="'")for(;t!==-1&&this.buffer[t+1]==="'";)t=this.buffer.indexOf("'",t+2);else for(;t!==-1;){let i=0;for(;this.buffer[t-1-i]==="\\";)i+=1;if(i%2===0)break;t=this.buffer.indexOf('"',t+1)}let o=this.buffer.substring(0,t),r=o.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){let i=this.continueScalar(r+1);if(i===-1)break;r=o.indexOf(`
`,i)}r!==-1&&(t=r-(o[r-1]==="\r"?2:1))}if(t===-1){if(!this.atEnd)return this.setNext("quoted-scalar");t=this.buffer.length}return yield*this.pushToIndex(t+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let n=this.pos;for(;;){let t=this.buffer[++n];if(t==="+")this.blockScalarKeep=!0;else if(t>"0"&&t<="9")this.blockScalarIndent=Number(t)-1;else if(t!=="-")break}return yield*this.pushUntil(t=>Ht(t)||t==="#")}*parseBlockScalar(){let n=this.pos-1,t=0,o;e:for(let i=this.pos;o=this.buffer[i];++i)switch(o){case" ":t+=1;break;case`
`:n=i,t=0;break;case"\r":{let a=this.buffer[i+1];if(!a&&!this.atEnd)return this.setNext("block-scalar");if(a===`
`)break}default:break e}if(!o&&!this.atEnd)return this.setNext("block-scalar");if(t>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=t:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let i=this.continueScalar(n+1);if(i===-1)break;n=this.buffer.indexOf(`
`,i)}while(n!==-1);if(n===-1){if(!this.atEnd)return this.setNext("block-scalar");n=this.buffer.length}}let r=n+1;for(o=this.buffer[r];o===" ";)o=this.buffer[++r];if(o==="	"){for(;o==="	"||o===" "||o==="\r"||o===`
`;)o=this.buffer[++r];n=r-1}else if(!this.blockScalarKeep)do{let i=n-1,a=this.buffer[i];a==="\r"&&(a=this.buffer[--i]);let l=i;for(;a===" ";)a=this.buffer[--i];if(a===`
`&&i>=this.pos&&i+1+t>l)n=i;else break}while(!0);return yield ms,yield*this.pushToIndex(n+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let n=this.flowLevel>0,t=this.pos-1,o=this.pos-1,r;for(;r=this.buffer[++o];)if(r===":"){let i=this.buffer[o+1];if(Ht(i)||n&&hs.has(i))break;t=o}else if(Ht(r)){let i=this.buffer[o+1];if(r==="\r"&&(i===`
`?(o+=1,r=`
`,i=this.buffer[o+1]):t=o),i==="#"||n&&hs.has(i))break;if(r===`
`){let a=this.continueScalar(o+1);if(a===-1)break;o=Math.max(o,a-2)}}else{if(n&&hs.has(r))break;t=o}return!r&&!this.atEnd?this.setNext("plain-scalar"):(yield ms,yield*this.pushToIndex(t+1,!0),n?"flow":"doc")}*pushCount(n){return n>0?(yield this.buffer.substr(this.pos,n),this.pos+=n,n):0}*pushToIndex(n,t){let o=this.buffer.slice(this.pos,n);return o?(yield o,this.pos+=o.length,o.length):(t&&(yield""),0)}*pushIndicators(){let n=0;e:for(;;){switch(this.charAt(0)){case"!":n+=yield*this.pushTag(),n+=yield*this.pushSpaces(!0);continue e;case"&":n+=yield*this.pushUntil(fl),n+=yield*this.pushSpaces(!0);continue e;case"-":case"?":case":":{let t=this.flowLevel>0,o=this.charAt(1);if(Ht(o)||t&&hs.has(o)){t?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,n+=yield*this.pushCount(1),n+=yield*this.pushSpaces(!0);continue e}}}break e}return n}*pushTag(){if(this.charAt(1)==="<"){let n=this.pos+2,t=this.buffer[n];for(;!Ht(t)&&t!==">";)t=this.buffer[++n];return yield*this.pushToIndex(t===">"?n+1:n,!1)}else{let n=this.pos+1,t=this.buffer[n];for(;t;)if(fw.has(t))t=this.buffer[++n];else if(t==="%"&&ad.has(this.buffer[n+1])&&ad.has(this.buffer[n+2]))t=this.buffer[n+=3];else break;return yield*this.pushToIndex(n,!1)}}*pushNewline(){let n=this.buffer[this.pos];return n===`
`?yield*this.pushCount(1):n==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(n){let t=this.pos-1,o;do o=this.buffer[++t];while(o===" "||n&&o==="	");let r=t-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=t),r}*pushUntil(n){let t=this.pos,o=this.buffer[t];for(;!n(o);)o=this.buffer[++t];return yield*this.pushToIndex(t,!1)}};var Dr=class{constructor(){this.lineStarts=[],this.addNewLine=n=>this.lineStarts.push(n),this.linePos=n=>{let t=0,o=this.lineStarts.length;for(;t<o;){let i=t+o>>1;this.lineStarts[i]<n?t=i+1:o=i}if(this.lineStarts[t]===n)return{line:t+1,col:1};if(t===0)return{line:0,col:n};let r=this.lineStarts[t-1];return{line:t,col:n-r+1}}}};function _n(e,n){for(let t=0;t<e.length;++t)if(e[t].type===n)return!0;return!1}function ld(e){for(let n=0;n<e.length;++n)switch(e[n].type){case"space":case"comment":case"newline":break;default:return n}return-1}function ud(e){switch(e?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function gs(e){switch(e.type){case"document":return e.start;case"block-map":{let n=e.items[e.items.length-1];return n.sep??n.start}case"block-seq":return e.items[e.items.length-1].start;default:return[]}}function Eo(e){if(e.length===0)return[];let n=e.length;e:for(;--n>=0;)switch(e[n].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;e[++n]?.type==="space";);return e.splice(n,e.length)}function ws(e,n){if(n.length<1e5)Array.prototype.push.apply(e,n);else for(let t=0;t<n.length;++t)e.push(n[t])}function cd(e){if(e.start.type==="flow-seq-start")for(let n of e.items)n.sep&&!n.value&&!_n(n.start,"explicit-key-ind")&&!_n(n.sep,"map-value-ind")&&(n.key&&(n.value=n.key),delete n.key,ud(n.value)?n.value.end?ws(n.value.end,n.sep):n.value.end=n.sep:ws(n.start,n.sep),delete n.sep)}var Pr=class{constructor(n){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new Mr,this.onNewLine=n}*parse(n,t=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let o of this.lexer.lex(n,t))yield*this.next(o);t||(yield*this.end())}*next(n){if(this.source=n,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=n.length;return}let t=sd(n);if(t)if(t==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=t,yield*this.step(),t){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+n.length);break;case"space":this.atNewLine&&n[0]===" "&&(this.indent+=n.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=n.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=n.length}else{let o=`Not a YAML token: ${n}`;yield*this.pop({type:"error",offset:this.offset,message:o,source:n}),this.offset+=n.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let n=this.peek(1);if(this.type==="doc-end"&&n?.type!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!n)return yield*this.stream();switch(n.type){case"document":return yield*this.document(n);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(n);case"block-scalar":return yield*this.blockScalar(n);case"block-map":return yield*this.blockMap(n);case"block-seq":return yield*this.blockSequence(n);case"flow-collection":return yield*this.flowCollection(n);case"doc-end":return yield*this.documentEnd(n)}yield*this.pop()}peek(n){return this.stack[this.stack.length-n]}*pop(n){let t=n??this.stack.pop();if(!t)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield t;else{let o=this.peek(1);switch(t.type==="block-scalar"?t.indent="indent"in o?o.indent:0:t.type==="flow-collection"&&o.type==="document"&&(t.indent=0),t.type==="flow-collection"&&cd(t),o.type){case"document":o.value=t;break;case"block-scalar":o.props.push(t);break;case"block-map":{let r=o.items[o.items.length-1];if(r.value){o.items.push({start:[],key:t,sep:[]}),this.onKeyLine=!0;return}else if(r.sep)r.value=t;else{Object.assign(r,{key:t,sep:[]}),this.onKeyLine=!r.explicitKey;return}break}case"block-seq":{let r=o.items[o.items.length-1];r.value?o.items.push({start:[],value:t}):r.value=t;break}case"flow-collection":{let r=o.items[o.items.length-1];!r||r.value?o.items.push({start:[],key:t,sep:[]}):r.sep?r.value=t:Object.assign(r,{key:t,sep:[]});return}default:yield*this.pop(),yield*this.pop(t)}if((o.type==="document"||o.type==="block-map"||o.type==="block-seq")&&(t.type==="block-map"||t.type==="block-seq")){let r=t.items[t.items.length-1];r&&!r.sep&&!r.value&&r.start.length>0&&ld(r.start)===-1&&(t.indent===0||r.start.every(i=>i.type!=="comment"||i.indent<t.indent))&&(o.type==="document"?o.end=r.start:o.items.push({start:r.start}),t.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{let n={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&n.start.push(this.sourceToken),this.stack.push(n);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(n){if(n.value)return yield*this.lineEnd(n);switch(this.type){case"doc-start":{ld(n.start)!==-1?(yield*this.pop(),yield*this.step()):n.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":n.start.push(this.sourceToken);return}let t=this.startBlockValue(n);t?this.stack.push(t):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(n){if(this.type==="map-value-ind"){let t=gs(this.peek(2)),o=Eo(t),r;n.end?(r=n.end,r.push(this.sourceToken),delete n.end):r=[this.sourceToken];let i={type:"block-map",offset:n.offset,indent:n.indent,items:[{start:o,key:n,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(n)}*blockScalar(n){switch(this.type){case"space":case"comment":case"newline":n.props.push(this.sourceToken);return;case"scalar":if(n.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let t=this.source.indexOf(`
`)+1;for(;t!==0;)this.onNewLine(this.offset+t),t=this.source.indexOf(`
`,t)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(n){let t=n.items[n.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,t.value){let o="end"in t.value?t.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):n.items.push({start:[this.sourceToken]})}else t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"space":case"comment":if(t.value)n.items.push({start:[this.sourceToken]});else if(t.sep)t.sep.push(this.sourceToken);else{if(this.atIndentedComment(t.start,n.indent)){let r=n.items[n.items.length-2]?.value?.end;if(Array.isArray(r)){ws(r,t.start),r.push(this.sourceToken),n.items.pop();return}}t.start.push(this.sourceToken)}return}if(this.indent>=n.indent){let o=!this.onKeyLine&&this.indent===n.indent,r=o&&(t.sep||t.explicitKey)&&this.type!=="seq-item-ind",i=[];if(r&&t.sep&&!t.value){let a=[];for(let l=0;l<t.sep.length;++l){let u=t.sep[l];switch(u.type){case"newline":a.push(l);break;case"space":break;case"comment":u.indent>n.indent&&(a.length=0);break;default:a.length=0}}a.length>=2&&(i=t.sep.splice(a[1]))}switch(this.type){case"anchor":case"tag":r||t.value?(i.push(this.sourceToken),n.items.push({start:i}),this.onKeyLine=!0):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"explicit-key-ind":!t.sep&&!t.explicitKey?(t.start.push(this.sourceToken),t.explicitKey=!0):r||t.value?(i.push(this.sourceToken),n.items.push({start:i,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(t.explicitKey)if(t.sep)if(t.value)n.items.push({start:[],key:null,sep:[this.sourceToken]});else if(_n(t.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(ud(t.key)&&!_n(t.sep,"newline")){let a=Eo(t.start),l=t.key,u=t.sep;u.push(this.sourceToken),delete t.key,delete t.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:a,key:l,sep:u}]})}else i.length>0?t.sep=t.sep.concat(i,this.sourceToken):t.sep.push(this.sourceToken);else if(_n(t.start,"newline"))Object.assign(t,{key:null,sep:[this.sourceToken]});else{let a=Eo(t.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:a,key:null,sep:[this.sourceToken]}]})}else t.sep?t.value||r?n.items.push({start:i,key:null,sep:[this.sourceToken]}):_n(t.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let a=this.flowScalar(this.type);r||t.value?(n.items.push({start:i,key:a,sep:[]}),this.onKeyLine=!0):t.sep?this.stack.push(a):(Object.assign(t,{key:a,sep:[]}),this.onKeyLine=!0);return}default:{let a=this.startBlockValue(n);if(a){if(a.type==="block-seq"){if(!t.explicitKey&&t.sep&&!_n(t.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else o&&n.items.push({start:i});this.stack.push(a);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(n){let t=n.items[n.items.length-1];switch(this.type){case"newline":if(t.value){let o="end"in t.value?t.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):n.items.push({start:[this.sourceToken]})}else t.start.push(this.sourceToken);return;case"space":case"comment":if(t.value)n.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(t.start,n.indent)){let r=n.items[n.items.length-2]?.value?.end;if(Array.isArray(r)){ws(r,t.start),r.push(this.sourceToken),n.items.pop();return}}t.start.push(this.sourceToken)}return;case"anchor":case"tag":if(t.value||this.indent<=n.indent)break;t.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==n.indent)break;t.value||_n(t.start,"seq-item-ind")?n.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return}if(this.indent>n.indent){let o=this.startBlockValue(n);if(o){this.stack.push(o);return}}yield*this.pop(),yield*this.step()}*flowCollection(n){let t=n.items[n.items.length-1];if(this.type==="flow-error-end"){let o;do yield*this.pop(),o=this.peek(1);while(o?.type==="flow-collection")}else if(n.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!t||t.sep?n.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return;case"map-value-ind":!t||t.value?n.items.push({start:[],key:null,sep:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!t||t.value?n.items.push({start:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let r=this.flowScalar(this.type);!t||t.value?n.items.push({start:[],key:r,sep:[]}):t.sep?this.stack.push(r):Object.assign(t,{key:r,sep:[]});return}case"flow-map-end":case"flow-seq-end":n.end.push(this.sourceToken);return}let o=this.startBlockValue(n);o?this.stack.push(o):(yield*this.pop(),yield*this.step())}else{let o=this.peek(2);if(o.type==="block-map"&&(this.type==="map-value-ind"&&o.indent===n.indent||this.type==="newline"&&!o.items[o.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&o.type!=="flow-collection"){let r=gs(o),i=Eo(r);cd(n);let a=n.end.splice(1,n.end.length);a.push(this.sourceToken);let l={type:"block-map",offset:n.offset,indent:n.indent,items:[{start:i,key:n,sep:a}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=l}else yield*this.lineEnd(n)}}flowScalar(n){if(this.onNewLine){let t=this.source.indexOf(`
`)+1;for(;t!==0;)this.onNewLine(this.offset+t),t=this.source.indexOf(`
`,t)+1}return{type:n,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(n){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;let t=gs(n),o=Eo(t);return o.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;let t=gs(n),o=Eo(t);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(n,t){return this.type!=="comment"||this.indent<=t?!1:n.every(o=>o.type==="newline"||o.type==="space")}*documentEnd(n){this.type!=="doc-mode"&&(n.end?n.end.push(this.sourceToken):n.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(n){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:n.end?n.end.push(this.sourceToken):n.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function hw(e){let n=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||n&&new Dr||null,prettyErrors:n}}function dd(e,n={}){let{lineCounter:t,prettyErrors:o}=hw(n),r=new Pr(t?.addNewLine),i=new Or(n),a=null;for(let l of i.compose(r.parse(e),!0,e.length))if(!a)a=l;else if(a.options.logLevel!=="silent"){a.errors.push(new Rt(l.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return o&&t&&(a.errors.forEach(tl(e,t)),a.warnings.forEach(tl(e,t))),a}function ml(e,n,t){let o;typeof n=="function"?o=n:t===void 0&&n&&typeof n=="object"&&(t=n);let r=dd(e,t);if(!r)return null;if(r.warnings.forEach(i=>Yi(r.options.logLevel,i)),r.errors.length>0){if(r.options.logLevel!=="silent")throw r.errors[0];r.errors=[]}return r.toJS(Object.assign({reviver:o},t))}var q=require("react/jsx-runtime"),j=require("react");function qe(e){if(typeof e=="string"||typeof e=="number")return""+e;let n="";if(Array.isArray(e))for(let t=0,o;t<e.length;t++)(o=qe(e[t]))!==""&&(n+=(n&&" ")+o);else for(let t in e)e[t]&&(n+=(n&&" ")+t);return n}var ww={value:()=>{}};function jn(){for(var e=0,n=arguments.length,t={},o;e<n;++e){if(!(o=arguments[e]+"")||o in t||/[\s.]/.test(o))throw new Error("illegal type: "+o);t[o]=[]}return new bs(t)}function bs(e){this._=e}function bw(e,n){return e.trim().split(/^|\s+/).map(function(t){var o="",r=t.indexOf(".");if(r>=0&&(o=t.slice(r+1),t=t.slice(0,r)),t&&!n.hasOwnProperty(t))throw new Error("unknown type: "+t);return{type:t,name:o}})}bs.prototype=jn.prototype={constructor:bs,on:function(e,n){var t=this._,o=bw(e+"",t),r,i=-1,a=o.length;if(arguments.length<2){for(;++i<a;)if((r=(e=o[i]).type)&&(r=yw(t[r],e.name)))return r;return}if(n!=null&&typeof n!="function")throw new Error("invalid callback: "+n);for(;++i<a;)if(r=(e=o[i]).type)t[r]=pd(t[r],e.name,n);else if(n==null)for(r in t)t[r]=pd(t[r],e.name,null);return this},copy:function(){var e={},n=this._;for(var t in n)e[t]=n[t].slice();return new bs(e)},call:function(e,n){if((r=arguments.length-2)>0)for(var t=new Array(r),o=0,r,i;o<r;++o)t[o]=arguments[o+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],o=0,r=i.length;o<r;++o)i[o].value.apply(n,t)},apply:function(e,n,t){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var o=this._[e],r=0,i=o.length;r<i;++r)o[r].value.apply(n,t)}};function yw(e,n){for(var t=0,o=e.length,r;t<o;++t)if((r=e[t]).name===n)return r.value}function pd(e,n,t){for(var o=0,r=e.length;o<r;++o)if(e[o].name===n){e[o]=ww,e=e.slice(0,o).concat(e.slice(o+1));break}return t!=null&&e.push({name:n,value:t}),e}var hl="http://www.w3.org/1999/xhtml",fd={svg:"http://www.w3.org/2000/svg",xhtml:hl,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function $r(e){var n=e+="",t=n.indexOf(":");return t>=0&&(n=e.slice(0,t))!=="xmlns"&&(e=e.slice(t+1)),fd.hasOwnProperty(n)?{space:fd[n],local:e}:e}function vw(e){return function(){var n=this.ownerDocument,t=this.namespaceURI;return t===hl&&n.documentElement.namespaceURI===hl?n.createElement(e):n.createElementNS(t,e)}}function xw(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function md(e){var n=$r(e);return(n.local?xw:vw)(n)}function kw(){}function vs(e){return e==null?kw:function(){return this.querySelector(e)}}function Sw(e){typeof e!="function"&&(e=vs(e));for(var n=this._groups,t=n.length,o=new Array(t),r=0;r<t;++r)for(var i=n[r],a=i.length,l=o[r]=new Array(a),u,d,f=0;f<a;++f)(u=i[f])&&(d=e.call(u,u.__data__,f,i))&&("__data__"in u&&(d.__data__=u.__data__),l[f]=d);return new yt(o,this._parents)}function Nw(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function Ew(){return[]}function wl(e){return e==null?Ew:function(){return this.querySelectorAll(e)}}function _w(e){return function(){return Nw(e.apply(this,arguments))}}function Cw(e){typeof e=="function"?e=_w(e):e=wl(e);for(var n=this._groups,t=n.length,o=[],r=[],i=0;i<t;++i)for(var a=n[i],l=a.length,u,d=0;d<l;++d)(u=a[d])&&(o.push(e.call(u,u.__data__,d,a)),r.push(u));return new yt(o,r)}function bl(e){return function(){return this.matches(e)}}function hd(e){return function(n){return n.matches(e)}}var Tw=Array.prototype.find;function Iw(e){return function(){return Tw.call(this.children,e)}}function Aw(){return this.firstElementChild}function Ow(e){return this.select(e==null?Aw:Iw(typeof e=="function"?e:hd(e)))}var Mw=Array.prototype.filter;function Dw(){return Array.from(this.children)}function Pw(e){return function(){return Mw.call(this.children,e)}}function $w(e){return this.selectAll(e==null?Dw:Pw(typeof e=="function"?e:hd(e)))}function Lw(e){typeof e!="function"&&(e=bl(e));for(var n=this._groups,t=n.length,o=new Array(t),r=0;r<t;++r)for(var i=n[r],a=i.length,l=o[r]=[],u,d=0;d<a;++d)(u=i[d])&&e.call(u,u.__data__,d,i)&&l.push(u);return new yt(o,this._parents)}function gd(e){return new Array(e.length)}function Rw(){return new yt(this._enter||this._groups.map(gd),this._parents)}function ys(e,n){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=n}ys.prototype={constructor:ys,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,n){return this._parent.insertBefore(e,n)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function Hw(e){return function(){return e}}function Vw(e,n,t,o,r,i){for(var a=0,l,u=n.length,d=i.length;a<d;++a)(l=n[a])?(l.__data__=i[a],o[a]=l):t[a]=new ys(e,i[a]);for(;a<u;++a)(l=n[a])&&(r[a]=l)}function Fw(e,n,t,o,r,i,a){var l,u,d=new Map,f=n.length,m=i.length,p=new Array(f),h;for(l=0;l<f;++l)(u=n[l])&&(p[l]=h=a.call(u,u.__data__,l,n)+"",d.has(h)?r[l]=u:d.set(h,u));for(l=0;l<m;++l)h=a.call(e,i[l],l,i)+"",(u=d.get(h))?(o[l]=u,u.__data__=i[l],d.delete(h)):t[l]=new ys(e,i[l]);for(l=0;l<f;++l)(u=n[l])&&d.get(p[l])===u&&(r[l]=u)}function zw(e){return e.__data__}function Bw(e,n){if(!arguments.length)return Array.from(this,zw);var t=n?Fw:Vw,o=this._parents,r=this._groups;typeof e!="function"&&(e=Hw(e));for(var i=r.length,a=new Array(i),l=new Array(i),u=new Array(i),d=0;d<i;++d){var f=o[d],m=r[d],p=m.length,h=jw(e.call(f,f&&f.__data__,d,o)),y=h.length,g=l[d]=new Array(y),w=a[d]=new Array(y),b=u[d]=new Array(p);t(f,m,g,w,b,h,n);for(var E=0,v=0,N,_;E<y;++E)if(N=g[E]){for(E>=v&&(v=E+1);!(_=w[v])&&++v<y;);N._next=_||null}}return a=new yt(a,o),a._enter=l,a._exit=u,a}function jw(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function Uw(){return new yt(this._exit||this._groups.map(gd),this._parents)}function qw(e,n,t){var o=this.enter(),r=this,i=this.exit();return typeof e=="function"?(o=e(o),o&&(o=o.selection())):o=o.append(e+""),n!=null&&(r=n(r),r&&(r=r.selection())),t==null?i.remove():t(i),o&&r?o.merge(r).order():r}function Kw(e){for(var n=e.selection?e.selection():e,t=this._groups,o=n._groups,r=t.length,i=o.length,a=Math.min(r,i),l=new Array(r),u=0;u<a;++u)for(var d=t[u],f=o[u],m=d.length,p=l[u]=new Array(m),h,y=0;y<m;++y)(h=d[y]||f[y])&&(p[y]=h);for(;u<r;++u)l[u]=t[u];return new yt(l,this._parents)}function Ww(){for(var e=this._groups,n=-1,t=e.length;++n<t;)for(var o=e[n],r=o.length-1,i=o[r],a;--r>=0;)(a=o[r])&&(i&&a.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(a,i),i=a);return this}function Yw(e){e||(e=Gw);function n(m,p){return m&&p?e(m.__data__,p.__data__):!m-!p}for(var t=this._groups,o=t.length,r=new Array(o),i=0;i<o;++i){for(var a=t[i],l=a.length,u=r[i]=new Array(l),d,f=0;f<l;++f)(d=a[f])&&(u[f]=d);u.sort(n)}return new yt(r,this._parents).order()}function Gw(e,n){return e<n?-1:e>n?1:e>=n?0:NaN}function Jw(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function Xw(){return Array.from(this)}function Zw(){for(var e=this._groups,n=0,t=e.length;n<t;++n)for(var o=e[n],r=0,i=o.length;r<i;++r){var a=o[r];if(a)return a}return null}function Qw(){let e=0;for(let n of this)++e;return e}function eb(){return!this.node()}function tb(e){for(var n=this._groups,t=0,o=n.length;t<o;++t)for(var r=n[t],i=0,a=r.length,l;i<a;++i)(l=r[i])&&e.call(l,l.__data__,i,r);return this}function nb(e){return function(){this.removeAttribute(e)}}function ob(e){return function(){this.removeAttributeNS(e.space,e.local)}}function rb(e,n){return function(){this.setAttribute(e,n)}}function ib(e,n){return function(){this.setAttributeNS(e.space,e.local,n)}}function sb(e,n){return function(){var t=n.apply(this,arguments);t==null?this.removeAttribute(e):this.setAttribute(e,t)}}function ab(e,n){return function(){var t=n.apply(this,arguments);t==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,t)}}function lb(e,n){var t=$r(e);if(arguments.length<2){var o=this.node();return t.local?o.getAttributeNS(t.space,t.local):o.getAttribute(t)}return this.each((n==null?t.local?ob:nb:typeof n=="function"?t.local?ab:sb:t.local?ib:rb)(t,n))}function wd(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function cb(e){return function(){this.style.removeProperty(e)}}function ub(e,n,t){return function(){this.style.setProperty(e,n,t)}}function db(e,n,t){return function(){var o=n.apply(this,arguments);o==null?this.style.removeProperty(e):this.style.setProperty(e,o,t)}}function pb(e,n,t){return arguments.length>1?this.each((n==null?cb:typeof n=="function"?db:ub)(e,n,t??"")):Un(this.node(),e)}function Un(e,n){return e.style.getPropertyValue(n)||wd(e).getComputedStyle(e,null).getPropertyValue(n)}function fb(e){return function(){delete this[e]}}function mb(e,n){return function(){this[e]=n}}function hb(e,n){return function(){var t=n.apply(this,arguments);t==null?delete this[e]:this[e]=t}}function gb(e,n){return arguments.length>1?this.each((n==null?fb:typeof n=="function"?hb:mb)(e,n)):this.node()[e]}function bd(e){return e.trim().split(/^|\s+/)}function yl(e){return e.classList||new yd(e)}function yd(e){this._node=e,this._names=bd(e.getAttribute("class")||"")}yd.prototype={add:function(e){var n=this._names.indexOf(e);n<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var n=this._names.indexOf(e);n>=0&&(this._names.splice(n,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function vd(e,n){for(var t=yl(e),o=-1,r=n.length;++o<r;)t.add(n[o])}function xd(e,n){for(var t=yl(e),o=-1,r=n.length;++o<r;)t.remove(n[o])}function wb(e){return function(){vd(this,e)}}function bb(e){return function(){xd(this,e)}}function yb(e,n){return function(){(n.apply(this,arguments)?vd:xd)(this,e)}}function vb(e,n){var t=bd(e+"");if(arguments.length<2){for(var o=yl(this.node()),r=-1,i=t.length;++r<i;)if(!o.contains(t[r]))return!1;return!0}return this.each((typeof n=="function"?yb:n?wb:bb)(t,n))}function xb(){this.textContent=""}function kb(e){return function(){this.textContent=e}}function Sb(e){return function(){var n=e.apply(this,arguments);this.textContent=n??""}}function Nb(e){return arguments.length?this.each(e==null?xb:(typeof e=="function"?Sb:kb)(e)):this.node().textContent}function Eb(){this.innerHTML=""}function _b(e){return function(){this.innerHTML=e}}function Cb(e){return function(){var n=e.apply(this,arguments);this.innerHTML=n??""}}function Tb(e){return arguments.length?this.each(e==null?Eb:(typeof e=="function"?Cb:_b)(e)):this.node().innerHTML}function Ib(){this.nextSibling&&this.parentNode.appendChild(this)}function Ab(){return this.each(Ib)}function Ob(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function Mb(){return this.each(Ob)}function Db(e){var n=typeof e=="function"?e:md(e);return this.select(function(){return this.appendChild(n.apply(this,arguments))})}function Pb(){return null}function $b(e,n){var t=typeof e=="function"?e:md(e),o=n==null?Pb:typeof n=="function"?n:vs(n);return this.select(function(){return this.insertBefore(t.apply(this,arguments),o.apply(this,arguments)||null)})}function Lb(){var e=this.parentNode;e&&e.removeChild(this)}function Rb(){return this.each(Lb)}function Hb(){var e=this.cloneNode(!1),n=this.parentNode;return n?n.insertBefore(e,this.nextSibling):e}function Vb(){var e=this.cloneNode(!0),n=this.parentNode;return n?n.insertBefore(e,this.nextSibling):e}function Fb(e){return this.select(e?Vb:Hb)}function zb(e){return arguments.length?this.property("__data__",e):this.node().__data__}function Bb(e){return function(n){e.call(this,n,this.__data__)}}function jb(e){return e.trim().split(/^|\s+/).map(function(n){var t="",o=n.indexOf(".");return o>=0&&(t=n.slice(o+1),n=n.slice(0,o)),{type:n,name:t}})}function Ub(e){return function(){var n=this.__on;if(n){for(var t=0,o=-1,r=n.length,i;t<r;++t)i=n[t],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):n[++o]=i;++o?n.length=o:delete this.__on}}}function qb(e,n,t){return function(){var o=this.__on,r,i=Bb(n);if(o){for(var a=0,l=o.length;a<l;++a)if((r=o[a]).type===e.type&&r.name===e.name){this.removeEventListener(r.type,r.listener,r.options),this.addEventListener(r.type,r.listener=i,r.options=t),r.value=n;return}}this.addEventListener(e.type,i,t),r={type:e.type,name:e.name,value:n,listener:i,options:t},o?o.push(r):this.__on=[r]}}function Kb(e,n,t){var o=jb(e+""),r,i=o.length,a;if(arguments.length<2){var l=this.node().__on;if(l){for(var u=0,d=l.length,f;u<d;++u)for(r=0,f=l[u];r<i;++r)if((a=o[r]).type===f.type&&a.name===f.name)return f.value}return}for(l=n?qb:Ub,r=0;r<i;++r)this.each(l(o[r],n,t));return this}function kd(e,n,t){var o=wd(e),r=o.CustomEvent;typeof r=="function"?r=new r(n,t):(r=o.document.createEvent("Event"),t?(r.initEvent(n,t.bubbles,t.cancelable),r.detail=t.detail):r.initEvent(n,!1,!1)),e.dispatchEvent(r)}function Wb(e,n){return function(){return kd(this,e,n)}}function Yb(e,n){return function(){return kd(this,e,n.apply(this,arguments))}}function Gb(e,n){return this.each((typeof n=="function"?Yb:Wb)(e,n))}function*Jb(){for(var e=this._groups,n=0,t=e.length;n<t;++n)for(var o=e[n],r=0,i=o.length,a;r<i;++r)(a=o[r])&&(yield a)}var Sd=[null];function yt(e,n){this._groups=e,this._parents=n}function qn(){return new yt([[document.documentElement]],Sd)}function Xb(){return this}yt.prototype=qn.prototype={constructor:yt,select:Sw,selectAll:Cw,selectChild:Ow,selectChildren:$w,filter:Lw,data:Bw,enter:Rw,exit:Uw,join:qw,merge:Kw,selection:Xb,order:Ww,sort:Yw,call:Jw,nodes:Xw,node:Zw,size:Qw,empty:eb,each:tb,attr:lb,style:pb,property:gb,classed:vb,text:Nb,html:Tb,raise:Ab,lower:Mb,append:Db,insert:$b,remove:Rb,clone:Fb,datum:zb,on:Kb,dispatch:Gb,[Symbol.iterator]:Jb};function lt(e){return typeof e=="string"?new yt([[document.querySelector(e)]],[document.documentElement]):new yt([[e]],Sd)}var Zb=0;function Qb(){return new gl}function gl(){this._="@"+(++Zb).toString(36)}gl.prototype=Qb.prototype={constructor:gl,get:function(e){for(var n=this._;!(n in e);)if(!(e=e.parentNode))return;return e[n]},set:function(e,n){return e[this._]=n},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function ey(e){let n;for(;n=e.sourceEvent;)e=n;return e}function ht(e,n){if(e=ey(e),n===void 0&&(n=e.currentTarget),n){var t=n.ownerSVGElement||n;if(t.createSVGPoint){var o=t.createSVGPoint();return o.x=e.clientX,o.y=e.clientY,o=o.matrixTransform(n.getScreenCTM().inverse()),[o.x,o.y]}if(n.getBoundingClientRect){var r=n.getBoundingClientRect();return[e.clientX-r.left-n.clientLeft,e.clientY-r.top-n.clientTop]}}return[e.pageX,e.pageY]}var ty={passive:!1},Lr={capture:!0,passive:!1};function vl(e){e.stopImmediatePropagation()}function _o(e){e.preventDefault(),e.stopImmediatePropagation()}function kl(e){var n=e.document.documentElement,t=lt(e).on("dragstart.drag",_o,Lr);"onselectstart"in n?t.on("selectstart.drag",_o,Lr):(n.__noselect=n.style.MozUserSelect,n.style.MozUserSelect="none")}function Sl(e,n){var t=e.document.documentElement,o=lt(e).on("dragstart.drag",null);n&&(o.on("click.drag",_o,Lr),setTimeout(function(){o.on("click.drag",null)},0)),"onselectstart"in t?o.on("selectstart.drag",null):(t.style.MozUserSelect=t.__noselect,delete t.__noselect)}var xs=e=>()=>e;function xl(e,{sourceEvent:n,subject:t,target:o,identifier:r,active:i,x:a,y:l,dx:u,dy:d,dispatch:f}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:n,enumerable:!0,configurable:!0},subject:{value:t,enumerable:!0,configurable:!0},target:{value:o,enumerable:!0,configurable:!0},identifier:{value:r,enumerable:!0,configurable:!0},active:{value:i,enumerable:!0,configurable:!0},x:{value:a,enumerable:!0,configurable:!0},y:{value:l,enumerable:!0,configurable:!0},dx:{value:u,enumerable:!0,configurable:!0},dy:{value:d,enumerable:!0,configurable:!0},_:{value:f}})}xl.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function ny(e){return!e.ctrlKey&&!e.button}function oy(){return this.parentNode}function ry(e,n){return n??{x:e.x,y:e.y}}function iy(){return navigator.maxTouchPoints||"ontouchstart"in this}function Nl(){var e=ny,n=oy,t=ry,o=iy,r={},i=jn("start","drag","end"),a=0,l,u,d,f,m=0;function p(N){N.on("mousedown.drag",h).filter(o).on("touchstart.drag",w).on("touchmove.drag",b,ty).on("touchend.drag touchcancel.drag",E).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function h(N,_){if(!(f||!e.call(this,N,_))){var A=v(this,n.call(this,N,_),N,_,"mouse");A&&(lt(N.view).on("mousemove.drag",y,Lr).on("mouseup.drag",g,Lr),kl(N.view),vl(N),d=!1,l=N.clientX,u=N.clientY,A("start",N))}}function y(N){if(_o(N),!d){var _=N.clientX-l,A=N.clientY-u;d=_*_+A*A>m}r.mouse("drag",N)}function g(N){lt(N.view).on("mousemove.drag mouseup.drag",null),Sl(N.view,d),_o(N),r.mouse("end",N)}function w(N,_){if(e.call(this,N,_)){var A=N.changedTouches,P=n.call(this,N,_),D=A.length,V,ne;for(V=0;V<D;++V)(ne=v(this,P,N,_,A[V].identifier,A[V]))&&(vl(N),ne("start",N,A[V]))}}function b(N){var _=N.changedTouches,A=_.length,P,D;for(P=0;P<A;++P)(D=r[_[P].identifier])&&(_o(N),D("drag",N,_[P]))}function E(N){var _=N.changedTouches,A=_.length,P,D;for(f&&clearTimeout(f),f=setTimeout(function(){f=null},500),P=0;P<A;++P)(D=r[_[P].identifier])&&(vl(N),D("end",N,_[P]))}function v(N,_,A,P,D,V){var ne=i.copy(),K=ht(V||A,_),te,Z,I;if((I=t.call(N,new xl("beforestart",{sourceEvent:A,target:p,identifier:D,active:a,x:K[0],y:K[1],dx:0,dy:0,dispatch:ne}),P))!=null)return te=I.x-K[0]||0,Z=I.y-K[1]||0,function R(H,z,W){var Y=K,ie;switch(H){case"start":r[D]=R,ie=a++;break;case"end":delete r[D],--a;case"drag":K=ht(W||z,_),ie=a;break}ne.call(H,N,new xl(H,{sourceEvent:z,subject:I,target:p,identifier:D,active:ie,x:K[0]+te,y:K[1]+Z,dx:K[0]-Y[0],dy:K[1]-Y[1],dispatch:ne}),P)}}return p.filter=function(N){return arguments.length?(e=typeof N=="function"?N:xs(!!N),p):e},p.container=function(N){return arguments.length?(n=typeof N=="function"?N:xs(N),p):n},p.subject=function(N){return arguments.length?(t=typeof N=="function"?N:xs(N),p):t},p.touchable=function(N){return arguments.length?(o=typeof N=="function"?N:xs(!!N),p):o},p.on=function(){var N=i.on.apply(i,arguments);return N===i?p:N},p.clickDistance=function(N){return arguments.length?(m=(N=+N)*N,p):Math.sqrt(m)},p}function Ao(e,n,t){e.prototype=n.prototype=t,t.constructor=e}function Vr(e,n){var t=Object.create(e.prototype);for(var o in n)t[o]=n[o];return t}function Cn(){}var Gn=.7,Io=1/Gn,Co="\\s*([+-]?\\d+)\\s*",Rr="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",en="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",sy=/^#([0-9a-f]{3,8})$/,ay=new RegExp(`^rgb\\(${Co},${Co},${Co}\\)$`),ly=new RegExp(`^rgb\\(${en},${en},${en}\\)$`),cy=new RegExp(`^rgba\\(${Co},${Co},${Co},${Rr}\\)$`),uy=new RegExp(`^rgba\\(${en},${en},${en},${Rr}\\)$`),dy=new RegExp(`^hsl\\(${Rr},${en},${en}\\)$`),py=new RegExp(`^hsla\\(${Rr},${en},${en},${Rr}\\)$`),Nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Ao(Cn,un,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Ed,formatHex:Ed,formatHex8:fy,formatHsl:my,formatRgb:_d,toString:_d});function Ed(){return this.rgb().formatHex()}function fy(){return this.rgb().formatHex8()}function my(){return $d(this).formatHsl()}function _d(){return this.rgb().formatRgb()}function un(e){var n,t;return e=(e+"").trim().toLowerCase(),(n=sy.exec(e))?(t=n[1].length,n=parseInt(n[1],16),t===6?Cd(n):t===3?new et(n>>8&15|n>>4&240,n>>4&15|n&240,(n&15)<<4|n&15,1):t===8?ks(n>>24&255,n>>16&255,n>>8&255,(n&255)/255):t===4?ks(n>>12&15|n>>8&240,n>>8&15|n>>4&240,n>>4&15|n&240,((n&15)<<4|n&15)/255):null):(n=ay.exec(e))?new et(n[1],n[2],n[3],1):(n=ly.exec(e))?new et(n[1]*255/100,n[2]*255/100,n[3]*255/100,1):(n=cy.exec(e))?ks(n[1],n[2],n[3],n[4]):(n=uy.exec(e))?ks(n[1]*255/100,n[2]*255/100,n[3]*255/100,n[4]):(n=dy.exec(e))?Ad(n[1],n[2]/100,n[3]/100,1):(n=py.exec(e))?Ad(n[1],n[2]/100,n[3]/100,n[4]):Nd.hasOwnProperty(e)?Cd(Nd[e]):e==="transparent"?new et(NaN,NaN,NaN,0):null}function Cd(e){return new et(e>>16&255,e>>8&255,e&255,1)}function ks(e,n,t,o){return o<=0&&(e=n=t=NaN),new et(e,n,t,o)}function Al(e){return e instanceof Cn||(e=un(e)),e?(e=e.rgb(),new et(e.r,e.g,e.b,e.opacity)):new et}function Fr(e,n,t,o){return arguments.length===1?Al(e):new et(e,n,t,o??1)}function et(e,n,t,o){this.r=+e,this.g=+n,this.b=+t,this.opacity=+o}Ao(et,Fr,Vr(Cn,{brighter(e){return e=e==null?Io:Math.pow(Io,e),new et(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?Gn:Math.pow(Gn,e),new et(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new et(Wn(this.r),Wn(this.g),Wn(this.b),Ns(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Td,formatHex:Td,formatHex8:hy,formatRgb:Id,toString:Id}));function Td(){return`#${Kn(this.r)}${Kn(this.g)}${Kn(this.b)}`}function hy(){return`#${Kn(this.r)}${Kn(this.g)}${Kn(this.b)}${Kn((isNaN(this.opacity)?1:this.opacity)*255)}`}function Id(){let e=Ns(this.opacity);return`${e===1?"rgb(":"rgba("}${Wn(this.r)}, ${Wn(this.g)}, ${Wn(this.b)}${e===1?")":`, ${e})`}`}function Ns(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function Wn(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function Kn(e){return e=Wn(e),(e<16?"0":"")+e.toString(16)}function Ad(e,n,t,o){return o<=0?e=n=t=NaN:t<=0||t>=1?e=n=NaN:n<=0&&(e=NaN),new Vt(e,n,t,o)}function $d(e){if(e instanceof Vt)return new Vt(e.h,e.s,e.l,e.opacity);if(e instanceof Cn||(e=un(e)),!e)return new Vt;if(e instanceof Vt)return e;e=e.rgb();var n=e.r/255,t=e.g/255,o=e.b/255,r=Math.min(n,t,o),i=Math.max(n,t,o),a=NaN,l=i-r,u=(i+r)/2;return l?(n===i?a=(t-o)/l+(t<o)*6:t===i?a=(o-n)/l+2:a=(n-t)/l+4,l/=u<.5?i+r:2-i-r,a*=60):l=u>0&&u<1?0:a,new Vt(a,l,u,e.opacity)}function _s(e,n,t,o){return arguments.length===1?$d(e):new Vt(e,n,t,o??1)}function Vt(e,n,t,o){this.h=+e,this.s=+n,this.l=+t,this.opacity=+o}Ao(Vt,_s,Vr(Cn,{brighter(e){return e=e==null?Io:Math.pow(Io,e),new Vt(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Gn:Math.pow(Gn,e),new Vt(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,n=isNaN(e)||isNaN(this.s)?0:this.s,t=this.l,o=t+(t<.5?t:1-t)*n,r=2*t-o;return new et(El(e>=240?e-240:e+120,r,o),El(e,r,o),El(e<120?e+240:e-120,r,o),this.opacity)},clamp(){return new Vt(Od(this.h),Ss(this.s),Ss(this.l),Ns(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=Ns(this.opacity);return`${e===1?"hsl(":"hsla("}${Od(this.h)}, ${Ss(this.s)*100}%, ${Ss(this.l)*100}%${e===1?")":`, ${e})`}`}}));function Od(e){return e=(e||0)%360,e<0?e+360:e}function Ss(e){return Math.max(0,Math.min(1,e||0))}function El(e,n,t){return(e<60?n+(t-n)*e/60:e<180?t:e<240?n+(t-n)*(240-e)/60:n)*255}var Ld=Math.PI/180,Rd=180/Math.PI,Es=18,Hd=.96422,Vd=1,Fd=.82521,zd=4/29,To=6/29,Bd=3*To*To,gy=To*To*To;function jd(e){if(e instanceof tn)return new tn(e.l,e.a,e.b,e.opacity);if(e instanceof cn)return qd(e);e instanceof et||(e=Al(e));var n=Il(e.r),t=Il(e.g),o=Il(e.b),r=_l((.2225045*n+.7168786*t+.0606169*o)/Vd),i,a;return n===t&&t===o?i=a=r:(i=_l((.4360747*n+.3850649*t+.1430804*o)/Hd),a=_l((.0139322*n+.0971045*t+.7141733*o)/Fd)),new tn(116*r-16,500*(i-r),200*(r-a),e.opacity)}function Ud(e,n,t,o){return arguments.length===1?jd(e):new tn(e,n,t,o??1)}function tn(e,n,t,o){this.l=+e,this.a=+n,this.b=+t,this.opacity=+o}Ao(tn,Ud,Vr(Cn,{brighter(e){return new tn(this.l+Es*(e??1),this.a,this.b,this.opacity)},darker(e){return new tn(this.l-Es*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,n=isNaN(this.a)?e:e+this.a/500,t=isNaN(this.b)?e:e-this.b/200;return n=Hd*Cl(n),e=Vd*Cl(e),t=Fd*Cl(t),new et(Tl(3.1338561*n-1.6168667*e-.4906146*t),Tl(-.9787684*n+1.9161415*e+.033454*t),Tl(.0719453*n-.2289914*e+1.4052427*t),this.opacity)}}));function _l(e){return e>gy?Math.pow(e,1/3):e/Bd+zd}function Cl(e){return e>To?e*e*e:Bd*(e-zd)}function Tl(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function Il(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function wy(e){if(e instanceof cn)return new cn(e.h,e.c,e.l,e.opacity);if(e instanceof tn||(e=jd(e)),e.a===0&&e.b===0)return new cn(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var n=Math.atan2(e.b,e.a)*Rd;return new cn(n<0?n+360:n,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function Cs(e,n,t,o){return arguments.length===1?wy(e):new cn(e,n,t,o??1)}function cn(e,n,t,o){this.h=+e,this.c=+n,this.l=+t,this.opacity=+o}function qd(e){if(isNaN(e.h))return new tn(e.l,0,0,e.opacity);var n=e.h*Ld;return new tn(e.l,Math.cos(n)*e.c,Math.sin(n)*e.c,e.opacity)}Ao(cn,Cs,Vr(Cn,{brighter(e){return new cn(this.h,this.c,this.l+Es*(e??1),this.opacity)},darker(e){return new cn(this.h,this.c,this.l-Es*(e??1),this.opacity)},rgb(){return qd(this).rgb()}}));var Kd=-.14861,Ol=1.78277,Ml=-.29227,Ts=-.90649,Hr=1.97294,Md=Hr*Ts,Dd=Hr*Ol,Pd=Ol*Ml-Ts*Kd;function by(e){if(e instanceof Yn)return new Yn(e.h,e.s,e.l,e.opacity);e instanceof et||(e=Al(e));var n=e.r/255,t=e.g/255,o=e.b/255,r=(Pd*o+Md*n-Dd*t)/(Pd+Md-Dd),i=o-r,a=(Hr*(t-r)-Ml*i)/Ts,l=Math.sqrt(a*a+i*i)/(Hr*r*(1-r)),u=l?Math.atan2(a,i)*Rd-120:NaN;return new Yn(u<0?u+360:u,l,r,e.opacity)}function Is(e,n,t,o){return arguments.length===1?by(e):new Yn(e,n,t,o??1)}function Yn(e,n,t,o){this.h=+e,this.s=+n,this.l=+t,this.opacity=+o}Ao(Yn,Is,Vr(Cn,{brighter(e){return e=e==null?Io:Math.pow(Io,e),new Yn(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Gn:Math.pow(Gn,e),new Yn(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*Ld,n=+this.l,t=isNaN(this.s)?0:this.s*n*(1-n),o=Math.cos(e),r=Math.sin(e);return new et(255*(n+t*(Kd*o+Ol*r)),255*(n+t*(Ml*o+Ts*r)),255*(n+t*(Hr*o)),this.opacity)}}));function Gd(e,n,t,o,r){var i=e*e,a=i*e;return((1-3*e+3*i-a)*n+(4-6*i+3*a)*t+(1+3*e+3*i-3*a)*o+a*r)/6}function yy(e){var n=e.length-1;return function(t){var o=t<=0?t=0:t>=1?(t=1,n-1):Math.floor(t*n),r=e[o],i=e[o+1],a=o>0?e[o-1]:2*r-i,l=o<n-1?e[o+2]:2*i-r;return Gd((t-o/n)*n,a,r,i,l)}}function vy(e){var n=e.length;return function(t){var o=Math.floor(((t%=1)<0?++t:t)*n),r=e[(o+n-1)%n],i=e[o%n],a=e[(o+1)%n],l=e[(o+2)%n];return Gd((t-o/n)*n,r,i,a,l)}}var Os=e=>()=>e;function Jd(e,n){return function(t){return e+t*n}}function xy(e,n,t){return e=Math.pow(e,t),n=Math.pow(n,t)-e,t=1/t,function(o){return Math.pow(e+o*n,t)}}function Ll(e,n){var t=n-e;return t?Jd(e,t>180||t<-180?t-360*Math.round(t/360):t):Os(isNaN(e)?n:e)}function ky(e){return(e=+e)==1?gt:function(n,t){return t-n?xy(n,t,e):Os(isNaN(n)?t:n)}}function gt(e,n){var t=n-e;return t?Jd(e,t):Os(isNaN(e)?n:e)}var zr=(function e(n){var t=ky(n);function o(r,i){var a=t((r=Fr(r)).r,(i=Fr(i)).r),l=t(r.g,i.g),u=t(r.b,i.b),d=gt(r.opacity,i.opacity);return function(f){return r.r=a(f),r.g=l(f),r.b=u(f),r.opacity=d(f),r+""}}return o.gamma=e,o})(1);function Xd(e){return function(n){var t=n.length,o=new Array(t),r=new Array(t),i=new Array(t),a,l;for(a=0;a<t;++a)l=Fr(n[a]),o[a]=l.r||0,r[a]=l.g||0,i[a]=l.b||0;return o=e(o),r=e(r),i=e(i),l.opacity=1,function(u){return l.r=o(u),l.g=r(u),l.b=i(u),l+""}}}var qT=Xd(yy),KT=Xd(vy);function Sy(e,n){n||(n=[]);var t=e?Math.min(n.length,e.length):0,o=n.slice(),r;return function(i){for(r=0;r<t;++r)o[r]=e[r]*(1-i)+n[r]*i;return o}}function Ny(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ey(e,n){var t=n?n.length:0,o=e?Math.min(t,e.length):0,r=new Array(o),i=new Array(t),a;for(a=0;a<o;++a)r[a]=Oo(e[a],n[a]);for(;a<t;++a)i[a]=n[a];return function(l){for(a=0;a<o;++a)i[a]=r[a](l);return i}}function _y(e,n){var t=new Date;return e=+e,n=+n,function(o){return t.setTime(e*(1-o)+n*o),t}}function Ft(e,n){return e=+e,n=+n,function(t){return e*(1-t)+n*t}}function Cy(e,n){var t={},o={},r;(e===null||typeof e!="object")&&(e={}),(n===null||typeof n!="object")&&(n={});for(r in n)r in e?t[r]=Oo(e[r],n[r]):o[r]=n[r];return function(i){for(r in t)o[r]=t[r](i);return o}}var Pl=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Dl=new RegExp(Pl.source,"g");function Ty(e){return function(){return e}}function Iy(e){return function(n){return e(n)+""}}function Rl(e,n){var t=Pl.lastIndex=Dl.lastIndex=0,o,r,i,a=-1,l=[],u=[];for(e=e+"",n=n+"";(o=Pl.exec(e))&&(r=Dl.exec(n));)(i=r.index)>t&&(i=n.slice(t,i),l[a]?l[a]+=i:l[++a]=i),(o=o[0])===(r=r[0])?l[a]?l[a]+=r:l[++a]=r:(l[++a]=null,u.push({i:a,x:Ft(o,r)})),t=Dl.lastIndex;return t<n.length&&(i=n.slice(t),l[a]?l[a]+=i:l[++a]=i),l.length<2?u[0]?Iy(u[0].x):Ty(n):(n=u.length,function(d){for(var f=0,m;f<n;++f)l[(m=u[f]).i]=m.x(d);return l.join("")})}function Oo(e,n){var t=typeof n,o;return n==null||t==="boolean"?Os(n):(t==="number"?Ft:t==="string"?(o=un(n))?(n=o,zr):Rl:n instanceof un?zr:n instanceof Date?_y:Ny(n)?Sy:Array.isArray(n)?Ey:typeof n.valueOf!="function"&&typeof n.toString!="function"||isNaN(n)?Cy:Ft)(e,n)}var Wd=180/Math.PI,$l={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function Zd(e,n,t,o,r,i){var a,l,u;return(a=Math.sqrt(e*e+n*n))&&(e/=a,n/=a),(u=e*t+n*o)&&(t-=e*u,o-=n*u),(l=Math.sqrt(t*t+o*o))&&(t/=l,o/=l,u/=l),e*o<n*t&&(e=-e,n=-n,u=-u,a=-a),{translateX:r,translateY:i,rotate:Math.atan2(n,e)*Wd,skewX:Math.atan(u)*Wd,scaleX:a,scaleY:l}}var As;function Ay(e){let n=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return n.isIdentity?$l:Zd(n.a,n.b,n.c,n.d,n.e,n.f)}function Oy(e){return e==null||(As||(As=document.createElementNS("http://www.w3.org/2000/svg","g")),As.setAttribute("transform",e),!(e=As.transform.baseVal.consolidate()))?$l:(e=e.matrix,Zd(e.a,e.b,e.c,e.d,e.e,e.f))}function Qd(e,n,t,o){function r(d){return d.length?d.pop()+" ":""}function i(d,f,m,p,h,y){if(d!==m||f!==p){var g=h.push("translate(",null,n,null,t);y.push({i:g-4,x:Ft(d,m)},{i:g-2,x:Ft(f,p)})}else(m||p)&&h.push("translate("+m+n+p+t)}function a(d,f,m,p){d!==f?(d-f>180?f+=360:f-d>180&&(d+=360),p.push({i:m.push(r(m)+"rotate(",null,o)-2,x:Ft(d,f)})):f&&m.push(r(m)+"rotate("+f+o)}function l(d,f,m,p){d!==f?p.push({i:m.push(r(m)+"skewX(",null,o)-2,x:Ft(d,f)}):f&&m.push(r(m)+"skewX("+f+o)}function u(d,f,m,p,h,y){if(d!==m||f!==p){var g=h.push(r(h)+"scale(",null,",",null,")");y.push({i:g-4,x:Ft(d,m)},{i:g-2,x:Ft(f,p)})}else(m!==1||p!==1)&&h.push(r(h)+"scale("+m+","+p+")")}return function(d,f){var m=[],p=[];return d=e(d),f=e(f),i(d.translateX,d.translateY,f.translateX,f.translateY,m,p),a(d.rotate,f.rotate,m,p),l(d.skewX,f.skewX,m,p),u(d.scaleX,d.scaleY,f.scaleX,f.scaleY,m,p),d=f=null,function(h){for(var y=-1,g=p.length,w;++y<g;)m[(w=p[y]).i]=w.x(h);return m.join("")}}}var ep=Qd(Ay,"px, ","px)","deg)"),tp=Qd(Oy,", ",")",")"),My=1e-12;function Yd(e){return((e=Math.exp(e))+1/e)/2}function Dy(e){return((e=Math.exp(e))-1/e)/2}function Py(e){return((e=Math.exp(2*e))-1)/(e+1)}var Mo=(function e(n,t,o){function r(i,a){var l=i[0],u=i[1],d=i[2],f=a[0],m=a[1],p=a[2],h=f-l,y=m-u,g=h*h+y*y,w,b;if(g<My)b=Math.log(p/d)/n,w=function(P){return[l+P*h,u+P*y,d*Math.exp(n*P*b)]};else{var E=Math.sqrt(g),v=(p*p-d*d+o*g)/(2*d*t*E),N=(p*p-d*d-o*g)/(2*p*t*E),_=Math.log(Math.sqrt(v*v+1)-v),A=Math.log(Math.sqrt(N*N+1)-N);b=(A-_)/n,w=function(P){var D=P*b,V=Yd(_),ne=d/(t*E)*(V*Py(n*D+_)-Dy(_));return[l+ne*h,u+ne*y,d*V/Yd(n*D+_)]}}return w.duration=Math.abs(b)*1e3*n/Math.SQRT2,w}return r.rho=function(i){var a=Math.max(.001,+i),l=a*a,u=l*l;return e(a,l,u)},r})(Math.SQRT2,2,4);function np(e){return function(n,t){var o=e((n=_s(n)).h,(t=_s(t)).h),r=gt(n.s,t.s),i=gt(n.l,t.l),a=gt(n.opacity,t.opacity);return function(l){return n.h=o(l),n.s=r(l),n.l=i(l),n.opacity=a(l),n+""}}}var WT=np(Ll),YT=np(gt);function op(e){return function(n,t){var o=e((n=Cs(n)).h,(t=Cs(t)).h),r=gt(n.c,t.c),i=gt(n.l,t.l),a=gt(n.opacity,t.opacity);return function(l){return n.h=o(l),n.c=r(l),n.l=i(l),n.opacity=a(l),n+""}}}var GT=op(Ll),JT=op(gt);function rp(e){return(function n(t){t=+t;function o(r,i){var a=e((r=Is(r)).h,(i=Is(i)).h),l=gt(r.s,i.s),u=gt(r.l,i.l),d=gt(r.opacity,i.opacity);return function(f){return r.h=a(f),r.s=l(f),r.l=u(Math.pow(f,t)),r.opacity=d(f),r+""}}return o.gamma=n,o})(1)}var XT=rp(Ll),ZT=rp(gt);var Do=0,jr=0,Br=0,sp=1e3,Ms,Ur,Ds=0,Jn=0,$s=0,qr=typeof performance=="object"&&performance.now?performance:Date,ap=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function Ls(){return Jn||(ap($y),Jn=qr.now()+$s)}function $y(){Jn=0}function Ps(){this._call=this._time=this._next=null}Ps.prototype=Vl.prototype={constructor:Ps,restart:function(e,n,t){if(typeof e!="function")throw new TypeError("callback is not a function");t=(t==null?Ls():+t)+(n==null?0:+n),!this._next&&Ur!==this&&(Ur?Ur._next=this:Ms=this,Ur=this),this._call=e,this._time=t,Hl()},stop:function(){this._call&&(this._call=null,this._time=1/0,Hl())}};function Vl(e,n,t){var o=new Ps;return o.restart(e,n,t),o}function Ly(){Ls(),++Do;for(var e=Ms,n;e;)(n=Jn-e._time)>=0&&e._call.call(void 0,n),e=e._next;--Do}function ip(){Jn=(Ds=qr.now())+$s,Do=jr=0;try{Ly()}finally{Do=0,Hy(),Jn=0}}function Ry(){var e=qr.now(),n=e-Ds;n>sp&&($s-=n,Ds=e)}function Hy(){for(var e,n=Ms,t,o=1/0;n;)n._call?(o>n._time&&(o=n._time),e=n,n=n._next):(t=n._next,n._next=null,n=e?e._next=t:Ms=t);Ur=e,Hl(o)}function Hl(e){if(!Do){jr&&(jr=clearTimeout(jr));var n=e-Jn;n>24?(e<1/0&&(jr=setTimeout(ip,Math.ceil(e-qr.now()-$s)+1)),Br&&(Br=clearInterval(Br))):(Br||(Ds=qr.now(),Br=setInterval(Ry,sp)),Do=1,ap(ip))}}function Fl(e,n,t){var o=new Ps;return n=n==null?0:+n,o.restart(r=>{o.stop(),e(r+n)},n,t),o}function cp(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var zl=3,tI=(function e(n){n=+n;function t(o){return Math.pow(o,n)}return t.exponent=e,t})(zl),nI=(function e(n){n=+n;function t(o){return 1-Math.pow(1-o,n)}return t.exponent=e,t})(zl),oI=(function e(n){n=+n;function t(o){return((o*=2)<=1?Math.pow(o,n):2-Math.pow(2-o,n))/2}return t.exponent=e,t})(zl),Vy=Math.PI,rI=Vy/2;function Rs(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var lp=4/11,iI=6/11,sI=8/11,aI=3/4,lI=9/11,cI=10/11,uI=15/16,dI=21/22,pI=63/64,fI=1/lp/lp;var Bl=1.70158,mI=(function e(n){n=+n;function t(o){return(o=+o)*o*(n*(o-1)+o)}return t.overshoot=e,t})(Bl),hI=(function e(n){n=+n;function t(o){return--o*o*((o+1)*n+o)+1}return t.overshoot=e,t})(Bl),gI=(function e(n){n=+n;function t(o){return((o*=2)<1?o*o*((n+1)*o-n):(o-=2)*o*((n+1)*o+n)+2)/2}return t.overshoot=e,t})(Bl),Po=2*Math.PI,jl=1,Ul=.3,wI=(function e(n,t){var o=Math.asin(1/(n=Math.max(1,n)))*(t/=Po);function r(i){return n*Rs(- --i)*Math.sin((o-i)/t)}return r.amplitude=function(i){return e(i,t*Po)},r.period=function(i){return e(n,i)},r})(jl,Ul),bI=(function e(n,t){var o=Math.asin(1/(n=Math.max(1,n)))*(t/=Po);function r(i){return 1-n*Rs(i=+i)*Math.sin((i+o)/t)}return r.amplitude=function(i){return e(i,t*Po)},r.period=function(i){return e(n,i)},r})(jl,Ul),yI=(function e(n,t){var o=Math.asin(1/(n=Math.max(1,n)))*(t/=Po);function r(i){return((i=i*2-1)<0?n*Rs(-i)*Math.sin((o-i)/t):2-n*Rs(i)*Math.sin((o+i)/t))/2}return r.amplitude=function(i){return e(i,t*Po)},r.period=function(i){return e(n,i)},r})(jl,Ul);var Fy=jn("start","end","cancel","interrupt"),zy=[],pp=0,up=1,ql=2,Hs=3,dp=4,Kl=5,Vs=6;function Fs(e,n,t,o,r,i){var a=e.__transition;if(!a)e.__transition={};else if(t in a)return;By(e,t,{name:n,index:o,group:r,on:Fy,tween:zy,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:pp})}function Wl(e,n){var t=zt(e,n);if(t.state>pp)throw new Error("too late; already scheduled");return t}function nn(e,n){var t=zt(e,n);if(t.state>Hs)throw new Error("too late; already running");return t}function zt(e,n){var t=e.__transition;if(!t||!(t=t[n]))throw new Error("transition not found");return t}function By(e,n,t){var o=e.__transition,r;o[n]=t,t.timer=Vl(i,0,t.time);function i(d){t.state=up,t.timer.restart(a,t.delay,t.time),t.delay<=d&&a(d-t.delay)}function a(d){var f,m,p,h;if(t.state!==up)return u();for(f in o)if(h=o[f],h.name===t.name){if(h.state===Hs)return Fl(a);h.state===dp?(h.state=Vs,h.timer.stop(),h.on.call("interrupt",e,e.__data__,h.index,h.group),delete o[f]):+f<n&&(h.state=Vs,h.timer.stop(),h.on.call("cancel",e,e.__data__,h.index,h.group),delete o[f])}if(Fl(function(){t.state===Hs&&(t.state=dp,t.timer.restart(l,t.delay,t.time),l(d))}),t.state=ql,t.on.call("start",e,e.__data__,t.index,t.group),t.state===ql){for(t.state=Hs,r=new Array(p=t.tween.length),f=0,m=-1;f<p;++f)(h=t.tween[f].value.call(e,e.__data__,t.index,t.group))&&(r[++m]=h);r.length=m+1}}function l(d){for(var f=d<t.duration?t.ease.call(null,d/t.duration):(t.timer.restart(u),t.state=Kl,1),m=-1,p=r.length;++m<p;)r[m].call(e,f);t.state===Kl&&(t.on.call("end",e,e.__data__,t.index,t.group),u())}function u(){t.state=Vs,t.timer.stop(),delete o[n];for(var d in o)return;delete e.__transition}}function Kr(e,n){var t=e.__transition,o,r,i=!0,a;if(t){n=n==null?null:n+"";for(a in t){if((o=t[a]).name!==n){i=!1;continue}r=o.state>ql&&o.state<Kl,o.state=Vs,o.timer.stop(),o.on.call(r?"interrupt":"cancel",e,e.__data__,o.index,o.group),delete t[a]}i&&delete e.__transition}}function jy(e){return this.each(function(){Kr(this,e)})}function Uy(e,n){var t,o;return function(){var r=nn(this,e),i=r.tween;if(i!==t){o=t=i;for(var a=0,l=o.length;a<l;++a)if(o[a].name===n){o=o.slice(),o.splice(a,1);break}}r.tween=o}}function qy(e,n,t){var o,r;if(typeof t!="function")throw new Error;return function(){var i=nn(this,e),a=i.tween;if(a!==o){r=(o=a).slice();for(var l={name:n,value:t},u=0,d=r.length;u<d;++u)if(r[u].name===n){r[u]=l;break}u===d&&r.push(l)}i.tween=r}}function Ky(e,n){var t=this._id;if(e+="",arguments.length<2){for(var o=zt(this.node(),t).tween,r=0,i=o.length,a;r<i;++r)if((a=o[r]).name===e)return a.value;return null}return this.each((n==null?Uy:qy)(t,e,n))}function Yl(e,n,t){var o=e._id;return e.each(function(){var r=nn(this,o);(r.value||(r.value={}))[n]=t.apply(this,arguments)}),function(r){return zt(r,o).value[n]}}function fp(e,n){var t;return(typeof n=="number"?Ft:n instanceof un?zr:(t=un(n))?(n=t,zr):Rl)(e,n)}function Wy(e){return function(){this.removeAttribute(e)}}function Yy(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Gy(e,n,t){var o,r=t+"",i;return function(){var a=this.getAttribute(e);return a===r?null:a===o?i:i=n(o=a,t)}}function Jy(e,n,t){var o,r=t+"",i;return function(){var a=this.getAttributeNS(e.space,e.local);return a===r?null:a===o?i:i=n(o=a,t)}}function Xy(e,n,t){var o,r,i;return function(){var a,l=t(this),u;return l==null?void this.removeAttribute(e):(a=this.getAttribute(e),u=l+"",a===u?null:a===o&&u===r?i:(r=u,i=n(o=a,l)))}}function Zy(e,n,t){var o,r,i;return function(){var a,l=t(this),u;return l==null?void this.removeAttributeNS(e.space,e.local):(a=this.getAttributeNS(e.space,e.local),u=l+"",a===u?null:a===o&&u===r?i:(r=u,i=n(o=a,l)))}}function Qy(e,n){var t=$r(e),o=t==="transform"?tp:fp;return this.attrTween(e,typeof n=="function"?(t.local?Zy:Xy)(t,o,Yl(this,"attr."+e,n)):n==null?(t.local?Yy:Wy)(t):(t.local?Jy:Gy)(t,o,n))}function ev(e,n){return function(t){this.setAttribute(e,n.call(this,t))}}function tv(e,n){return function(t){this.setAttributeNS(e.space,e.local,n.call(this,t))}}function nv(e,n){var t,o;function r(){var i=n.apply(this,arguments);return i!==o&&(t=(o=i)&&tv(e,i)),t}return r._value=n,r}function ov(e,n){var t,o;function r(){var i=n.apply(this,arguments);return i!==o&&(t=(o=i)&&ev(e,i)),t}return r._value=n,r}function rv(e,n){var t="attr."+e;if(arguments.length<2)return(t=this.tween(t))&&t._value;if(n==null)return this.tween(t,null);if(typeof n!="function")throw new Error;var o=$r(e);return this.tween(t,(o.local?nv:ov)(o,n))}function iv(e,n){return function(){Wl(this,e).delay=+n.apply(this,arguments)}}function sv(e,n){return n=+n,function(){Wl(this,e).delay=n}}function av(e){var n=this._id;return arguments.length?this.each((typeof e=="function"?iv:sv)(n,e)):zt(this.node(),n).delay}function lv(e,n){return function(){nn(this,e).duration=+n.apply(this,arguments)}}function cv(e,n){return n=+n,function(){nn(this,e).duration=n}}function uv(e){var n=this._id;return arguments.length?this.each((typeof e=="function"?lv:cv)(n,e)):zt(this.node(),n).duration}function dv(e,n){if(typeof n!="function")throw new Error;return function(){nn(this,e).ease=n}}function pv(e){var n=this._id;return arguments.length?this.each(dv(n,e)):zt(this.node(),n).ease}function fv(e,n){return function(){var t=n.apply(this,arguments);if(typeof t!="function")throw new Error;nn(this,e).ease=t}}function mv(e){if(typeof e!="function")throw new Error;return this.each(fv(this._id,e))}function hv(e){typeof e!="function"&&(e=bl(e));for(var n=this._groups,t=n.length,o=new Array(t),r=0;r<t;++r)for(var i=n[r],a=i.length,l=o[r]=[],u,d=0;d<a;++d)(u=i[d])&&e.call(u,u.__data__,d,i)&&l.push(u);return new pn(o,this._parents,this._name,this._id)}function gv(e){if(e._id!==this._id)throw new Error;for(var n=this._groups,t=e._groups,o=n.length,r=t.length,i=Math.min(o,r),a=new Array(o),l=0;l<i;++l)for(var u=n[l],d=t[l],f=u.length,m=a[l]=new Array(f),p,h=0;h<f;++h)(p=u[h]||d[h])&&(m[h]=p);for(;l<o;++l)a[l]=n[l];return new pn(a,this._parents,this._name,this._id)}function wv(e){return(e+"").trim().split(/^|\s+/).every(function(n){var t=n.indexOf(".");return t>=0&&(n=n.slice(0,t)),!n||n==="start"})}function bv(e,n,t){var o,r,i=wv(n)?Wl:nn;return function(){var a=i(this,e),l=a.on;l!==o&&(r=(o=l).copy()).on(n,t),a.on=r}}function yv(e,n){var t=this._id;return arguments.length<2?zt(this.node(),t).on.on(e):this.each(bv(t,e,n))}function vv(e){return function(){var n=this.parentNode;for(var t in this.__transition)if(+t!==e)return;n&&n.removeChild(this)}}function xv(){return this.on("end.remove",vv(this._id))}function kv(e){var n=this._name,t=this._id;typeof e!="function"&&(e=vs(e));for(var o=this._groups,r=o.length,i=new Array(r),a=0;a<r;++a)for(var l=o[a],u=l.length,d=i[a]=new Array(u),f,m,p=0;p<u;++p)(f=l[p])&&(m=e.call(f,f.__data__,p,l))&&("__data__"in f&&(m.__data__=f.__data__),d[p]=m,Fs(d[p],n,t,p,d,zt(f,t)));return new pn(i,this._parents,n,t)}function Sv(e){var n=this._name,t=this._id;typeof e!="function"&&(e=wl(e));for(var o=this._groups,r=o.length,i=[],a=[],l=0;l<r;++l)for(var u=o[l],d=u.length,f,m=0;m<d;++m)if(f=u[m]){for(var p=e.call(f,f.__data__,m,u),h,y=zt(f,t),g=0,w=p.length;g<w;++g)(h=p[g])&&Fs(h,n,t,g,p,y);i.push(p),a.push(f)}return new pn(i,a,n,t)}var Nv=qn.prototype.constructor;function Ev(){return new Nv(this._groups,this._parents)}function _v(e,n){var t,o,r;return function(){var i=Un(this,e),a=(this.style.removeProperty(e),Un(this,e));return i===a?null:i===t&&a===o?r:r=n(t=i,o=a)}}function mp(e){return function(){this.style.removeProperty(e)}}function Cv(e,n,t){var o,r=t+"",i;return function(){var a=Un(this,e);return a===r?null:a===o?i:i=n(o=a,t)}}function Tv(e,n,t){var o,r,i;return function(){var a=Un(this,e),l=t(this),u=l+"";return l==null&&(u=l=(this.style.removeProperty(e),Un(this,e))),a===u?null:a===o&&u===r?i:(r=u,i=n(o=a,l))}}function Iv(e,n){var t,o,r,i="style."+n,a="end."+i,l;return function(){var u=nn(this,e),d=u.on,f=u.value[i]==null?l||(l=mp(n)):void 0;(d!==t||r!==f)&&(o=(t=d).copy()).on(a,r=f),u.on=o}}function Av(e,n,t){var o=(e+="")=="transform"?ep:fp;return n==null?this.styleTween(e,_v(e,o)).on("end.style."+e,mp(e)):typeof n=="function"?this.styleTween(e,Tv(e,o,Yl(this,"style."+e,n))).each(Iv(this._id,e)):this.styleTween(e,Cv(e,o,n),t).on("end.style."+e,null)}function Ov(e,n,t){return function(o){this.style.setProperty(e,n.call(this,o),t)}}function Mv(e,n,t){var o,r;function i(){var a=n.apply(this,arguments);return a!==r&&(o=(r=a)&&Ov(e,a,t)),o}return i._value=n,i}function Dv(e,n,t){var o="style."+(e+="");if(arguments.length<2)return(o=this.tween(o))&&o._value;if(n==null)return this.tween(o,null);if(typeof n!="function")throw new Error;return this.tween(o,Mv(e,n,t??""))}function Pv(e){return function(){this.textContent=e}}function $v(e){return function(){var n=e(this);this.textContent=n??""}}function Lv(e){return this.tween("text",typeof e=="function"?$v(Yl(this,"text",e)):Pv(e==null?"":e+""))}function Rv(e){return function(n){this.textContent=e.call(this,n)}}function Hv(e){var n,t;function o(){var r=e.apply(this,arguments);return r!==t&&(n=(t=r)&&Rv(r)),n}return o._value=e,o}function Vv(e){var n="text";if(arguments.length<1)return(n=this.tween(n))&&n._value;if(e==null)return this.tween(n,null);if(typeof e!="function")throw new Error;return this.tween(n,Hv(e))}function Fv(){for(var e=this._name,n=this._id,t=hp(),o=this._groups,r=o.length,i=0;i<r;++i)for(var a=o[i],l=a.length,u,d=0;d<l;++d)if(u=a[d]){var f=zt(u,n);Fs(u,e,t,d,a,{time:f.time+f.delay+f.duration,delay:0,duration:f.duration,ease:f.ease})}return new pn(o,this._parents,e,t)}function zv(){var e,n,t=this,o=t._id,r=t.size();return new Promise(function(i,a){var l={value:a},u={value:function(){--r===0&&i()}};t.each(function(){var d=nn(this,o),f=d.on;f!==e&&(n=(e=f).copy(),n._.cancel.push(l),n._.interrupt.push(l),n._.end.push(u)),d.on=n}),r===0&&i()})}var Bv=0;function pn(e,n,t,o){this._groups=e,this._parents=n,this._name=t,this._id=o}function jv(e){return qn().transition(e)}function hp(){return++Bv}var dn=qn.prototype;pn.prototype=jv.prototype={constructor:pn,select:kv,selectAll:Sv,selectChild:dn.selectChild,selectChildren:dn.selectChildren,filter:hv,merge:gv,selection:Ev,transition:Fv,call:dn.call,nodes:dn.nodes,node:dn.node,size:dn.size,empty:dn.empty,each:dn.each,on:yv,attr:Qy,attrTween:rv,style:Av,styleTween:Dv,text:Lv,textTween:Vv,remove:xv,tween:Ky,delay:av,duration:uv,ease:pv,easeVarying:mv,end:zv,[Symbol.iterator]:dn[Symbol.iterator]};var Uv={time:null,delay:0,duration:250,ease:cp};function qv(e,n){for(var t;!(t=e.__transition)||!(t=t[n]);)if(!(e=e.parentNode))throw new Error(`transition ${n} not found`);return t}function Kv(e){var n,t;e instanceof pn?(n=e._id,e=e._name):(n=hp(),(t=Uv).time=Ls(),e=e==null?null:e+"");for(var o=this._groups,r=o.length,i=0;i<r;++i)for(var a=o[i],l=a.length,u,d=0;d<l;++d)(u=a[d])&&Fs(u,e,n,d,a,t||qv(u,n));return new pn(o,this._parents,e,n)}qn.prototype.interrupt=jy;qn.prototype.transition=Kv;var zs=e=>()=>e;function Wv(e,{sourceEvent:n,target:t,transform:o,dispatch:r}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:n,enumerable:!0,configurable:!0},target:{value:t,enumerable:!0,configurable:!0},transform:{value:o,enumerable:!0,configurable:!0},_:{value:r}})}function fn(e,n,t){this.k=e,this.x=n,this.y=t}fn.prototype={constructor:fn,scale:function(e){return e===1?this:new fn(this.k*e,this.x,this.y)},translate:function(e,n){return e===0&n===0?this:new fn(this.k,this.x+this.k*e,this.y+this.k*n)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var Yr=new fn(1,0,0);Jl.prototype=fn.prototype;function Jl(e){for(;!e.__zoom;)if(!(e=e.parentNode))return Yr;return e.__zoom}function Gl(e){e.stopImmediatePropagation()}function Wr(e){e.preventDefault(),e.stopImmediatePropagation()}function Yv(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function Gv(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function gp(){return this.__zoom||Yr}function Jv(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function Xv(){return navigator.maxTouchPoints||"ontouchstart"in this}function Zv(e,n,t){var o=e.invertX(n[0][0])-t[0][0],r=e.invertX(n[1][0])-t[1][0],i=e.invertY(n[0][1])-t[0][1],a=e.invertY(n[1][1])-t[1][1];return e.translate(r>o?(o+r)/2:Math.min(0,o)||Math.max(0,r),a>i?(i+a)/2:Math.min(0,i)||Math.max(0,a))}function Xl(){var e=Yv,n=Gv,t=Zv,o=Jv,r=Xv,i=[0,1/0],a=[[-1/0,-1/0],[1/0,1/0]],l=250,u=Mo,d=jn("start","zoom","end"),f,m,p,h=500,y=150,g=0,w=10;function b(I){I.property("__zoom",gp).on("wheel.zoom",D,{passive:!1}).on("mousedown.zoom",V).on("dblclick.zoom",ne).filter(r).on("touchstart.zoom",K).on("touchmove.zoom",te).on("touchend.zoom touchcancel.zoom",Z).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}b.transform=function(I,R,H,z){var W=I.selection?I.selection():I;W.property("__zoom",gp),I!==W?_(I,R,H,z):W.interrupt().each(function(){A(this,arguments).event(z).start().zoom(null,typeof R=="function"?R.apply(this,arguments):R).end()})},b.scaleBy=function(I,R,H,z){b.scaleTo(I,function(){var W=this.__zoom.k,Y=typeof R=="function"?R.apply(this,arguments):R;return W*Y},H,z)},b.scaleTo=function(I,R,H,z){b.transform(I,function(){var W=n.apply(this,arguments),Y=this.__zoom,ie=H==null?N(W):typeof H=="function"?H.apply(this,arguments):H,oe=Y.invert(ie),le=typeof R=="function"?R.apply(this,arguments):R;return t(v(E(Y,le),ie,oe),W,a)},H,z)},b.translateBy=function(I,R,H,z){b.transform(I,function(){return t(this.__zoom.translate(typeof R=="function"?R.apply(this,arguments):R,typeof H=="function"?H.apply(this,arguments):H),n.apply(this,arguments),a)},null,z)},b.translateTo=function(I,R,H,z,W){b.transform(I,function(){var Y=n.apply(this,arguments),ie=this.__zoom,oe=z==null?N(Y):typeof z=="function"?z.apply(this,arguments):z;return t(Yr.translate(oe[0],oe[1]).scale(ie.k).translate(typeof R=="function"?-R.apply(this,arguments):-R,typeof H=="function"?-H.apply(this,arguments):-H),Y,a)},z,W)};function E(I,R){return R=Math.max(i[0],Math.min(i[1],R)),R===I.k?I:new fn(R,I.x,I.y)}function v(I,R,H){var z=R[0]-H[0]*I.k,W=R[1]-H[1]*I.k;return z===I.x&&W===I.y?I:new fn(I.k,z,W)}function N(I){return[(+I[0][0]+ +I[1][0])/2,(+I[0][1]+ +I[1][1])/2]}function _(I,R,H,z){I.on("start.zoom",function(){A(this,arguments).event(z).start()}).on("interrupt.zoom end.zoom",function(){A(this,arguments).event(z).end()}).tween("zoom",function(){var W=this,Y=arguments,ie=A(W,Y).event(z),oe=n.apply(W,Y),le=H==null?N(oe):typeof H=="function"?H.apply(W,Y):H,Se=Math.max(oe[1][0]-oe[0][0],oe[1][1]-oe[0][1]),de=W.__zoom,ke=typeof R=="function"?R.apply(W,Y):R,Ee=u(de.invert(le).concat(Se/de.k),ke.invert(le).concat(Se/ke.k));return function(we){if(we===1)we=ke;else{var Q=Ee(we),ae=Se/Q[2];we=new fn(ae,le[0]-Q[0]*ae,le[1]-Q[1]*ae)}ie.zoom(null,we)}})}function A(I,R,H){return!H&&I.__zooming||new P(I,R)}function P(I,R){this.that=I,this.args=R,this.active=0,this.sourceEvent=null,this.extent=n.apply(I,R),this.taps=0}P.prototype={event:function(I){return I&&(this.sourceEvent=I),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(I,R){return this.mouse&&I!=="mouse"&&(this.mouse[1]=R.invert(this.mouse[0])),this.touch0&&I!=="touch"&&(this.touch0[1]=R.invert(this.touch0[0])),this.touch1&&I!=="touch"&&(this.touch1[1]=R.invert(this.touch1[0])),this.that.__zoom=R,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(I){var R=lt(this.that).datum();d.call(I,this.that,new Wv(I,{sourceEvent:this.sourceEvent,target:b,transform:this.that.__zoom,dispatch:d}),R)}};function D(I,...R){if(!e.apply(this,arguments))return;var H=A(this,R).event(I),z=this.__zoom,W=Math.max(i[0],Math.min(i[1],z.k*Math.pow(2,o.apply(this,arguments)))),Y=ht(I);if(H.wheel)(H.mouse[0][0]!==Y[0]||H.mouse[0][1]!==Y[1])&&(H.mouse[1]=z.invert(H.mouse[0]=Y)),clearTimeout(H.wheel);else{if(z.k===W)return;H.mouse=[Y,z.invert(Y)],Kr(this),H.start()}Wr(I),H.wheel=setTimeout(ie,y),H.zoom("mouse",t(v(E(z,W),H.mouse[0],H.mouse[1]),H.extent,a));function ie(){H.wheel=null,H.end()}}function V(I,...R){if(p||!e.apply(this,arguments))return;var H=I.currentTarget,z=A(this,R,!0).event(I),W=lt(I.view).on("mousemove.zoom",le,!0).on("mouseup.zoom",Se,!0),Y=ht(I,H),ie=I.clientX,oe=I.clientY;kl(I.view),Gl(I),z.mouse=[Y,this.__zoom.invert(Y)],Kr(this),z.start();function le(de){if(Wr(de),!z.moved){var ke=de.clientX-ie,Ee=de.clientY-oe;z.moved=ke*ke+Ee*Ee>g}z.event(de).zoom("mouse",t(v(z.that.__zoom,z.mouse[0]=ht(de,H),z.mouse[1]),z.extent,a))}function Se(de){W.on("mousemove.zoom mouseup.zoom",null),Sl(de.view,z.moved),Wr(de),z.event(de).end()}}function ne(I,...R){if(e.apply(this,arguments)){var H=this.__zoom,z=ht(I.changedTouches?I.changedTouches[0]:I,this),W=H.invert(z),Y=H.k*(I.shiftKey?.5:2),ie=t(v(E(H,Y),z,W),n.apply(this,R),a);Wr(I),l>0?lt(this).transition().duration(l).call(_,ie,z,I):lt(this).call(b.transform,ie,z,I)}}function K(I,...R){if(e.apply(this,arguments)){var H=I.touches,z=H.length,W=A(this,R,I.changedTouches.length===z).event(I),Y,ie,oe,le;for(Gl(I),ie=0;ie<z;++ie)oe=H[ie],le=ht(oe,this),le=[le,this.__zoom.invert(le),oe.identifier],W.touch0?!W.touch1&&W.touch0[2]!==le[2]&&(W.touch1=le,W.taps=0):(W.touch0=le,Y=!0,W.taps=1+!!f);f&&(f=clearTimeout(f)),Y&&(W.taps<2&&(m=le[0],f=setTimeout(function(){f=null},h)),Kr(this),W.start())}}function te(I,...R){if(this.__zooming){var H=A(this,R).event(I),z=I.changedTouches,W=z.length,Y,ie,oe,le;for(Wr(I),Y=0;Y<W;++Y)ie=z[Y],oe=ht(ie,this),H.touch0&&H.touch0[2]===ie.identifier?H.touch0[0]=oe:H.touch1&&H.touch1[2]===ie.identifier&&(H.touch1[0]=oe);if(ie=H.that.__zoom,H.touch1){var Se=H.touch0[0],de=H.touch0[1],ke=H.touch1[0],Ee=H.touch1[1],we=(we=ke[0]-Se[0])*we+(we=ke[1]-Se[1])*we,Q=(Q=Ee[0]-de[0])*Q+(Q=Ee[1]-de[1])*Q;ie=E(ie,Math.sqrt(we/Q)),oe=[(Se[0]+ke[0])/2,(Se[1]+ke[1])/2],le=[(de[0]+Ee[0])/2,(de[1]+Ee[1])/2]}else if(H.touch0)oe=H.touch0[0],le=H.touch0[1];else return;H.zoom("touch",t(v(ie,oe,le),H.extent,a))}}function Z(I,...R){if(this.__zooming){var H=A(this,R).event(I),z=I.changedTouches,W=z.length,Y,ie;for(Gl(I),p&&clearTimeout(p),p=setTimeout(function(){p=null},h),Y=0;Y<W;++Y)ie=z[Y],H.touch0&&H.touch0[2]===ie.identifier?delete H.touch0:H.touch1&&H.touch1[2]===ie.identifier&&delete H.touch1;if(H.touch1&&!H.touch0&&(H.touch0=H.touch1,delete H.touch1),H.touch0)H.touch0[1]=this.__zoom.invert(H.touch0[0]);else if(H.end(),H.taps===2&&(ie=ht(ie,this),Math.hypot(m[0]-ie[0],m[1]-ie[1])<w)){var oe=lt(this).on("dblclick.zoom");oe&&oe.apply(this,arguments)}}}return b.wheelDelta=function(I){return arguments.length?(o=typeof I=="function"?I:zs(+I),b):o},b.filter=function(I){return arguments.length?(e=typeof I=="function"?I:zs(!!I),b):e},b.touchable=function(I){return arguments.length?(r=typeof I=="function"?I:zs(!!I),b):r},b.extent=function(I){return arguments.length?(n=typeof I=="function"?I:zs([[+I[0][0],+I[0][1]],[+I[1][0],+I[1][1]]]),b):n},b.scaleExtent=function(I){return arguments.length?(i[0]=+I[0],i[1]=+I[1],b):[i[0],i[1]]},b.translateExtent=function(I){return arguments.length?(a[0][0]=+I[0][0],a[1][0]=+I[1][0],a[0][1]=+I[0][1],a[1][1]=+I[1][1],b):[[a[0][0],a[0][1]],[a[1][0],a[1][1]]]},b.constrain=function(I){return arguments.length?(t=I,b):t},b.duration=function(I){return arguments.length?(l=+I,b):l},b.interpolate=function(I){return arguments.length?(u=I,b):u},b.on=function(){var I=d.on.apply(d,arguments);return I===d?b:I},b.clickDistance=function(I){return arguments.length?(g=(I=+I)*I,b):Math.sqrt(g)},b.tapDistance=function(I){return arguments.length?(w=+I,b):w},b}var vt={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:n,sourceHandle:t,targetHandle:o})=>`Couldn't create edge for ${e} handle id: "${e==="source"?t:o}", edge id: ${n}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},Ho=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],nc=["Enter"," ","Escape"],oc={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:n,y:t})=>`Moved selected node ${e}. New position, x: ${n}, y: ${t}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},On;(function(e){e.Strict="strict",e.Loose="loose"})(On||(On={}));var mn;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(mn||(mn={}));var Xn;(function(e){e.Partial="partial",e.Full="full"})(Xn||(Xn={}));var rc={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},on;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(on||(on={}));var Lo;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(Lo||(Lo={}));var me;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(me||(me={}));var wp={[me.Left]:me.Right,[me.Right]:me.Left,[me.Top]:me.Bottom,[me.Bottom]:me.Top},ic=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,Ap=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),sc=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var Jr=(e,n=[0,0])=>{let{width:t,height:o}=_t(e),r=e.origin??n,i=t*r[0],a=o*r[1];return{x:e.position.x-i,y:e.position.y-a}},ac=(e,n={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let t=!1,o=e.reduce((r,i)=>{let a=typeof i=="string",l=!n.nodeLookup&&!a?i:void 0;return n.nodeLookup&&(l=a?n.nodeLookup.get(i):sc(i)?i:n.nodeLookup.get(i.id)),l?(t=!0,Ws(r,Us(l,n.nodeOrigin))):r},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return t?Ys(o):{x:0,y:0,width:0,height:0}},Vo=(e,n={})=>{let t={x:1/0,y:1/0,x2:-1/0,y2:-1/0},o=!1;return e.forEach(r=>{(n.filter===void 0||n.filter(r))&&(t=Ws(t,Us(r)),o=!0)}),o?Ys(t):{x:0,y:0,width:0,height:0}},qs=(e,n,[t,o,r]=[0,0,1],i=!1,a=!1)=>{let l=(n.x-t)/r,u=(n.y-o)/r,d=n.width/r,f=n.height/r,m=[];for(let p of e.values()){let{measured:h,selectable:y=!0,hidden:g=!1}=p;if(a&&!y||g)continue;let w=h.width??p.width??p.initialWidth??0,b=h.height??p.height??p.initialHeight??0,{x:E,y:v}=p.internals.positionAbsolute,N=$p(l,u,d,f,E,v,w,b),_=w*b,A=i&&N>0;(!p.internals.handleBounds||A||N>=_||p.dragging)&&m.push(p)}return m},Op=(e,n)=>{let t=new Set;return e.forEach(o=>{t.add(o.id)}),n.filter(o=>t.has(o.source)||t.has(o.target))};function Qv(e,n){let t=new Map,o=n?.nodes?new Set(n.nodes.map(r=>r.id)):null;return e.forEach(r=>{let i;if(n?.includeHiddenNodes){let{width:a,height:l}=_t(r);i=a>0&&l>0}else i=!!(r.measured.width&&r.measured.height&&!r.hidden);i&&(!o||o.has(r.id))&&t.set(r.id,r)}),t}async function Mp({nodes:e,width:n,height:t,panZoom:o,minZoom:r,maxZoom:i},a){if(e.size===0)return!0;let l=Qv(e,a),u=Vo(l),d=Zr(u,n,t,a?.minZoom??r,a?.maxZoom??i,a?.padding??.1);return await o.setViewport(d,{duration:a?.duration,ease:a?.ease,interpolate:a?.interpolate}),!0}function lc({nodeId:e,nextPosition:n,nodeLookup:t,nodeOrigin:o=[0,0],nodeExtent:r,onError:i}){let a=t.get(e),l=a.parentId?t.get(a.parentId):void 0,{x:u,y:d}=l?l.internals.positionAbsolute:{x:0,y:0},f=a.origin??o,m=a.extent||r;if(a.extent==="parent"&&!a.expandParent)if(!l)i?.("005",vt.error005());else{let{width:h,height:y}=_t(l);h&&y&&(m=[[u,d],[u+h,d+y]])}else l&&eo(a.extent)&&(m=[[a.extent[0][0]+u,a.extent[0][1]+d],[a.extent[1][0]+u,a.extent[1][1]+d]]);let p=eo(m)?Zn(n,m,a.measured):n;return(a.measured.width===void 0||a.measured.height===void 0)&&i?.("015",vt.error015()),{position:{x:p.x-u+(a.measured.width??0)*f[0],y:p.y-d+(a.measured.height??0)*f[1]},positionAbsolute:p}}async function Dp({nodesToRemove:e=[],edgesToRemove:n=[],nodes:t,edges:o,onBeforeDelete:r}){let i=new Set(e.map(p=>p.id)),a=[];for(let p of t){if(p.deletable===!1)continue;let h=i.has(p.id),y=!h&&p.parentId&&a.find(g=>g.id===p.parentId);(h||y)&&a.push(p)}let l=new Set(n.map(p=>p.id)),u=o.filter(p=>p.deletable!==!1),f=Op(a,u);for(let p of u)l.has(p.id)&&!f.find(y=>y.id===p.id)&&f.push(p);if(!r)return{edges:f,nodes:a};let m=await r({nodes:a,edges:f});return typeof m=="boolean"?m?{edges:f,nodes:a}:{edges:[],nodes:[]}:m}var Ro=(e,n=0,t=1)=>Math.min(Math.max(e,n),t),Zn=(e={x:0,y:0},n,t)=>({x:Ro(e.x,n[0][0],n[1][0]-(t?.width??0)),y:Ro(e.y,n[0][1],n[1][1]-(t?.height??0))});function Pp(e,n,t){let{width:o,height:r}=_t(t),{x:i,y:a}=t.internals.positionAbsolute;return Zn(e,[[i,a],[i+o,a+r]],n)}var bp=(e,n,t)=>e<n?Ro(Math.abs(e-n),1,n)/n:e>t?-Ro(Math.abs(e-t),1,n)/n:0,Ks=(e,n,t=15,o=40)=>{let r=bp(e.x,o,n.width-o)*t,i=bp(e.y,o,n.height-o)*t;return[r,i]},Ws=(e,n)=>({x:Math.min(e.x,n.x),y:Math.min(e.y,n.y),x2:Math.max(e.x2,n.x2),y2:Math.max(e.y2,n.y2)}),tc=({x:e,y:n,width:t,height:o})=>({x:e,y:n,x2:e+t,y2:n+o}),Ys=({x:e,y:n,x2:t,y2:o})=>({x:e,y:n,width:t-e,height:o-n}),Fo=(e,n=[0,0])=>{let{x:t,y:o}=sc(e)?e.internals.positionAbsolute:Jr(e,n);return{x:t,y:o,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},Us=(e,n=[0,0])=>{let{x:t,y:o}=sc(e)?e.internals.positionAbsolute:Jr(e,n);return{x:t,y:o,x2:t+(e.measured?.width??e.width??e.initialWidth??0),y2:o+(e.measured?.height??e.height??e.initialHeight??0)}},cc=(e,n)=>Ys(Ws(tc(e),tc(n))),$p=(e,n,t,o,r,i,a,l)=>{let u=Math.max(0,Math.min(e+t,r+a)-Math.max(e,r)),d=Math.max(0,Math.min(n+o,i+l)-Math.max(n,i));return Math.ceil(u*d)},Xr=(e,n)=>$p(e.x,e.y,e.width,e.height,n.x,n.y,n.width,n.height),uc=e=>Nt(e.width)&&Nt(e.height)&&Nt(e.x)&&Nt(e.y),Nt=e=>!isNaN(e)&&isFinite(e),dc=(e,n)=>(t,o)=>{},zo=(e,n=[1,1])=>({x:n[0]*Math.round(e.x/n[0]),y:n[1]*Math.round(e.y/n[1])}),Bo=({x:e,y:n},[t,o,r],i=!1,a=[1,1])=>{let l={x:(e-t)/r,y:(n-o)/r};return i?zo(l,a):l},Qn=({x:e,y:n},[t,o,r])=>({x:e*r+t,y:n*r+o});function $o(e,n){if(typeof e=="number")return Math.floor((n-n/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let t=parseFloat(e);if(!Number.isNaN(t))return Math.floor(t)}if(typeof e=="string"&&e.endsWith("%")){let t=parseFloat(e);if(!Number.isNaN(t))return Math.floor(n*t*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function e0(e,n,t){if(typeof e=="string"||typeof e=="number"){let o=$o(e,t),r=$o(e,n);return{top:o,right:r,bottom:o,left:r,x:r*2,y:o*2}}if(typeof e=="object"){let o=$o(e.top??e.y??0,t),r=$o(e.bottom??e.y??0,t),i=$o(e.left??e.x??0,n),a=$o(e.right??e.x??0,n);return{top:o,right:a,bottom:r,left:i,x:i+a,y:o+r}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function t0(e,n,t,o,r,i){let{x:a,y:l}=Qn(e,[n,t,o]),{x:u,y:d}=Qn({x:e.x+e.width,y:e.y+e.height},[n,t,o]),f=r-u,m=i-d;return{left:Math.floor(a),top:Math.floor(l),right:Math.floor(f),bottom:Math.floor(m)}}var Zr=(e,n,t,o,r,i)=>{let a=e0(i,n,t),l=(n-a.x)/e.width,u=(t-a.y)/e.height,d=Math.min(l,u),f=Ro(d,o,r),m=e.x+e.width/2,p=e.y+e.height/2,h=n/2-m*f,y=t/2-p*f,g=t0(e,h,y,f,n,t),w={left:Math.min(g.left-a.left,0),top:Math.min(g.top-a.top,0),right:Math.min(g.right-a.right,0),bottom:Math.min(g.bottom-a.bottom,0)};return{x:h-w.left+w.right,y:y-w.top+w.bottom,zoom:f}},jo=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function eo(e){return e!=null&&e!=="parent"}function _t(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function pc(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function fc(e,n={width:0,height:0},t,o,r){let i={...e},a=o.get(t);if(a){let l=a.origin||r;i.x+=a.internals.positionAbsolute.x-(n.width??0)*l[0],i.y+=a.internals.positionAbsolute.y-(n.height??0)*l[1]}return i}function mc(e,n){if(e.size!==n.size)return!1;for(let t of e)if(!n.has(t))return!1;return!0}function Lp(){let e,n;return{promise:new Promise((o,r)=>{e=o,n=r}),resolve:e,reject:n}}function Rp(e){return{...oc,...e||{}}}function hc(e){return e===null?null:e?"valid":"invalid"}function Gr(e,{snapGrid:n=[0,0],snapToGrid:t=!1,transform:o,containerBounds:r}){let{x:i,y:a}=Et(e),l=Bo({x:i-(r?.left??0),y:a-(r?.top??0)},o),{x:u,y:d}=t?zo(l,n):l;return{xSnapped:u,ySnapped:d,...l}}var Gs=e=>({width:e.offsetWidth,height:e.offsetHeight}),gc=e=>e?.getRootNode?.()||window?.document,n0=["INPUT","SELECT","TEXTAREA"];function wc(e){let n=e.composedPath?.()?.[0]||e.target;return n?.nodeType!==1?!1:n0.includes(n.nodeName)||n.hasAttribute("contenteditable")||!!n.closest(".nokey")}var bc=e=>"clientX"in e,Et=(e,n)=>{let t=bc(e),o=t?e.clientX:e.touches?.[0].clientX,r=t?e.clientY:e.touches?.[0].clientY;return{x:o-(n?.left??0),y:r-(n?.top??0)}},yp=(e,n,t,o,r)=>{let i=n.querySelectorAll(`.${e}`);return!i||!i.length?null:Array.from(i).map(a=>{let l=a.getBoundingClientRect();return{id:a.getAttribute("data-handleid"),type:e,nodeId:r,position:a.getAttribute("data-handlepos"),x:(l.left-t.left)/o,y:(l.top-t.top)/o,...Gs(a)}})};function Js({sourceX:e,sourceY:n,targetX:t,targetY:o,sourceControlX:r,sourceControlY:i,targetControlX:a,targetControlY:l}){let u=e*.125+r*.375+a*.375+t*.125,d=n*.125+i*.375+l*.375+o*.125,f=Math.abs(u-e),m=Math.abs(d-n);return[u,d,f,m]}function Bs(e,n){return e>=0?.5*e:n*25*Math.sqrt(-e)}function vp({pos:e,x1:n,y1:t,x2:o,y2:r,c:i}){switch(e){case me.Left:return[n-Bs(n-o,i),t];case me.Right:return[n+Bs(o-n,i),t];case me.Top:return[n,t-Bs(t-r,i)];case me.Bottom:return[n,t+Bs(r-t,i)]}}function Xs({sourceX:e,sourceY:n,sourcePosition:t=me.Bottom,targetX:o,targetY:r,targetPosition:i=me.Top,curvature:a=.25}){let[l,u]=vp({pos:t,x1:e,y1:n,x2:o,y2:r,c:a}),[d,f]=vp({pos:i,x1:o,y1:r,x2:e,y2:n,c:a}),[m,p,h,y]=Js({sourceX:e,sourceY:n,targetX:o,targetY:r,sourceControlX:l,sourceControlY:u,targetControlX:d,targetControlY:f});return[`M${e},${n} C${l},${u} ${d},${f} ${o},${r}`,m,p,h,y]}function yc({sourceX:e,sourceY:n,targetX:t,targetY:o}){let r=Math.abs(t-e)/2,i=t<e?t+r:t-r,a=Math.abs(o-n)/2,l=o<n?o+a:o-a;return[i,l,r,a]}function Hp({sourceNode:e,targetNode:n,selected:t=!1,zIndex:o=0,elevateOnSelect:r=!1,zIndexMode:i="basic"}){if(i==="manual")return o;let a=r&&t?o+1e3:o,l=Math.max(e.parentId||r&&e.selected?e.internals.z:0,n.parentId||r&&n.selected?n.internals.z:0);return a+l}function Vp({sourceNode:e,targetNode:n,width:t,height:o,transform:r}){let i=Ws(Us(e),Us(n));i.x===i.x2&&(i.x2+=1),i.y===i.y2&&(i.y2+=1);let a={x:-r[0]/r[2],y:-r[1]/r[2],width:t/r[2],height:o/r[2]};return Xr(a,Ys(i))>0}var o0=({source:e,sourceHandle:n,target:t,targetHandle:o})=>`xy-edge__${e}${n||""}-${t}${o||""}`,r0=(e,n)=>n.some(t=>t.source===e.source&&t.target===e.target&&(t.sourceHandle===e.sourceHandle||!t.sourceHandle&&!e.sourceHandle)&&(t.targetHandle===e.targetHandle||!t.targetHandle&&!e.targetHandle)),Fp=(e,n,t={})=>{if(!e.source||!e.target)return t.onError?.("006",vt.error006()),n;let o=t.getEdgeId||o0,r;return ic(e)?r={...e}:r={...e,id:o(e)},r0(r,n)?n:(r.sourceHandle===null&&delete r.sourceHandle,r.targetHandle===null&&delete r.targetHandle,n.concat(r))};function Zs({sourceX:e,sourceY:n,targetX:t,targetY:o}){let[r,i,a,l]=yc({sourceX:e,sourceY:n,targetX:t,targetY:o});return[`M ${e},${n}L ${t},${o}`,r,i,a,l]}var xp={[me.Left]:{x:-1,y:0},[me.Right]:{x:1,y:0},[me.Top]:{x:0,y:-1},[me.Bottom]:{x:0,y:1}},i0=({source:e,sourcePosition:n=me.Bottom,target:t})=>n===me.Left||n===me.Right?e.x<t.x?{x:1,y:0}:{x:-1,y:0}:e.y<t.y?{x:0,y:1}:{x:0,y:-1},kp=(e,n)=>Math.sqrt(Math.pow(n.x-e.x,2)+Math.pow(n.y-e.y,2)),s0=(e,n,t)=>e.x===n.x&&n.x===t.x&&(n.y-e.y)*(t.y-n.y)>=0||e.y===n.y&&n.y===t.y&&(n.x-e.x)*(t.x-n.x)>=0;function a0({source:e,sourcePosition:n=me.Bottom,target:t,targetPosition:o=me.Top,center:r,offset:i,stepPosition:a}){let l=xp[n],u=xp[o],d={x:e.x+l.x*i,y:e.y+l.y*i},f={x:t.x+u.x*i,y:t.y+u.y*i},m=i0({source:d,sourcePosition:n,target:f}),p=m.x!==0?"x":"y",h=m[p],y=[],g,w,b={x:0,y:0},E={x:0,y:0},[,,v,N]=yc({sourceX:e.x,sourceY:e.y,targetX:t.x,targetY:t.y});if(l[p]*u[p]===-1){p==="x"?(g=r.x??d.x+(f.x-d.x)*a,w=r.y??(d.y+f.y)/2):(g=r.x??(d.x+f.x)/2,w=r.y??d.y+(f.y-d.y)*a);let D=[{x:g,y:d.y},{x:g,y:f.y}],V=[{x:d.x,y:w},{x:f.x,y:w}];l[p]===h?y=p==="x"?D:V:y=p==="x"?V:D}else{let D=[{x:d.x,y:f.y}],V=[{x:f.x,y:d.y}];if(p==="x"?y=l.x===h?V:D:y=l.y===h?D:V,n===o){let I=Math.abs(e[p]-t[p]);if(I<=i){let R=Math.min(i-1,i-I);l[p]===h?b[p]=(d[p]>e[p]?-1:1)*R:E[p]=(f[p]>t[p]?-1:1)*R}}if(n!==o){let I=p==="x"?"y":"x",R=l[p]===u[I],H=d[I]>f[I],z=d[I]<f[I];(l[p]===1&&(!R&&H||R&&z)||l[p]!==1&&(!R&&z||R&&H))&&(y=p==="x"?D:V)}let ne={x:d.x+b.x,y:d.y+b.y},K={x:f.x+E.x,y:f.y+E.y},te=Math.max(Math.abs(ne.x-y[0].x),Math.abs(K.x-y[0].x)),Z=Math.max(Math.abs(ne.y-y[0].y),Math.abs(K.y-y[0].y));te>=Z?(g=(ne.x+K.x)/2,w=y[0].y):(g=y[0].x,w=(ne.y+K.y)/2)}let _={x:d.x+b.x,y:d.y+b.y},A={x:f.x+E.x,y:f.y+E.y},P=[];for(let D of[e,_,...y,A,t]){let[V,ne]=P.slice(-2);ne&&s0(V,ne,D)&&P.pop(),P.push(D)}return[P,g,w,v,N]}function l0(e,n,t,o){let r=Math.min(kp(e,n)/2,kp(n,t)/2,o),{x:i,y:a}=n;if(e.x===i&&i===t.x||e.y===a&&a===t.y)return`L${i} ${a}`;if(e.y===a){let d=e.x<t.x?-1:1,f=e.y<t.y?1:-1;return`L ${i+r*d},${a}Q ${i},${a} ${i},${a+r*f}`}let l=e.x<t.x?1:-1,u=e.y<t.y?-1:1;return`L ${i},${a+r*u}Q ${i},${a} ${i+r*l},${a}`}function Qr({sourceX:e,sourceY:n,sourcePosition:t=me.Bottom,targetX:o,targetY:r,targetPosition:i=me.Top,borderRadius:a=5,centerX:l,centerY:u,offset:d=20,stepPosition:f=.5}){let[m,p,h,y,g]=a0({source:{x:e,y:n},sourcePosition:t,target:{x:o,y:r},targetPosition:i,center:{x:l,y:u},offset:d,stepPosition:f}),w=`M${m[0].x} ${m[0].y}`;for(let b=1;b<m.length-1;b++)w+=l0(m[b-1],m[b],m[b+1],a);return w+=`L${m[m.length-1].x} ${m[m.length-1].y}`,[w,p,h,y,g]}function Sp(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function zp(e){let{sourceNode:n,targetNode:t}=e;if(!Sp(n)||!Sp(t))return null;let o=n.internals.handleBounds||Np(n.handles),r=t.internals.handleBounds||Np(t.handles),i=Ep(o?.source??[],e.sourceHandle),a=Ep(e.connectionMode===On.Strict?r?.target??[]:(r?.target??[]).concat(r?.source??[]),e.targetHandle);if(!i||!a)return e.onError?.("008",vt.error008(i?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let l=i?.position||me.Bottom,u=a?.position||me.Top,d=Mn(n,i,l),f=Mn(t,a,u);return{sourceX:d.x,sourceY:d.y,targetX:f.x,targetY:f.y,sourcePosition:l,targetPosition:u}}function Np(e){if(!e)return null;let n=[],t=[];for(let o of e)o.width=o.width??1,o.height=o.height??1,o.type==="source"?n.push(o):o.type==="target"&&t.push(o);return{source:n,target:t}}function Mn(e,n,t=me.Left,o=!1){let r=(n?.x??0)+e.internals.positionAbsolute.x,i=(n?.y??0)+e.internals.positionAbsolute.y,{width:a,height:l}=n??_t(e);if(o)return{x:r+a/2,y:i+l/2};switch(n?.position??t){case me.Top:return{x:r+a/2,y:i};case me.Right:return{x:r+a,y:i+l/2};case me.Bottom:return{x:r+a/2,y:i+l};case me.Left:return{x:r,y:i+l/2}}}function Ep(e,n){return e&&(n?e.find(t=>t.id===n):e[0])||null}function Qs(e,n){return e?typeof e=="string"?e:`${n?`${n}__`:""}${Object.keys(e).sort().map(o=>`${o}=${e[o]}`).join("&")}`:""}function Bp(e,{id:n,defaultColor:t,defaultMarkerStart:o,defaultMarkerEnd:r}){let i=new Set;return e.reduce((a,l)=>([l.markerStart||o,l.markerEnd||r].forEach(u=>{if(u&&typeof u=="object"){let d=Qs(u,n);i.has(d)||(a.push({id:d,color:u.color||t,...u}),i.add(d))}}),a),[]).sort((a,l)=>a.id.localeCompare(l.id))}var jp=1e3,c0=10,vc={nodeOrigin:[0,0],nodeExtent:Ho,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},u0={...vc,checkEquality:!0};function xc(e,n){let t={...e};for(let o in n)n[o]!==void 0&&(t[o]=n[o]);return t}function Up(e,n,t){let o=xc(vc,t);for(let r of e.values())if(r.parentId)Sc(r,e,n,o);else{let i=Jr(r,o.nodeOrigin),a=eo(r.extent)?r.extent:o.nodeExtent,l=Zn(i,a,_t(r));r.internals.positionAbsolute=l}}function d0(e,n){if(!e.handles)return e.measured?n?.internals.handleBounds:void 0;let t=[],o=[];for(let r of e.handles){let i={id:r.id,width:r.width??1,height:r.height??1,nodeId:e.id,x:r.x,y:r.y,position:r.position,type:r.type};r.type==="source"?t.push(i):r.type==="target"&&o.push(i)}return{source:t,target:o}}function kc(e){return e==="manual"}function ea(e,n,t,o={}){let r=xc(u0,o),i={i:0},a=new Map(n),l=r?.elevateNodesOnSelect&&!kc(r.zIndexMode)?jp:0,u=e.length>0,d=!1;n.clear(),t.clear();for(let f of e){let m=a.get(f.id);if(r.checkEquality&&f===m?.internals.userNode)n.set(f.id,m);else{let p=Jr(f,r.nodeOrigin),h=eo(f.extent)?f.extent:r.nodeExtent,y=Zn(p,h,_t(f));m={...r.defaults,...f,measured:{width:f.measured?.width,height:f.measured?.height},internals:{positionAbsolute:y,handleBounds:d0(f,m),z:qp(f,l,r.zIndexMode),userNode:f}},n.set(f.id,m)}(m.measured===void 0||m.measured.width===void 0||m.measured.height===void 0)&&!m.hidden&&(u=!1),f.parentId&&Sc(m,n,t,o,i),d||(d=f.selected??!1)}return{nodesInitialized:u,hasSelectedNodes:d}}function p0(e,n){if(!e.parentId)return;let t=n.get(e.parentId);t?t.set(e.id,e):n.set(e.parentId,new Map([[e.id,e]]))}function Sc(e,n,t,o,r){let{elevateNodesOnSelect:i,nodeOrigin:a,nodeExtent:l,zIndexMode:u}=xc(vc,o),d=e.parentId,f=n.get(d);if(!f){console.warn(`Parent node ${d} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}p0(e,t),r&&!f.parentId&&f.internals.rootParentIndex===void 0&&u==="auto"&&(f.internals.rootParentIndex=++r.i,f.internals.z=f.internals.z+r.i*c0),r&&f.internals.rootParentIndex!==void 0&&(r.i=f.internals.rootParentIndex);let m=i&&!kc(u)?jp:0,{x:p,y:h,z:y}=f0(e,f,a,l,m,u),{positionAbsolute:g}=e.internals,w=p!==g.x||h!==g.y;(w||y!==e.internals.z)&&n.set(e.id,{...e,internals:{...e.internals,positionAbsolute:w?{x:p,y:h}:g,z:y}})}function qp(e,n,t){let o=Nt(e.zIndex)?e.zIndex:0;return kc(t)?o:o+(e.selected?n:0)}function f0(e,n,t,o,r,i){let{x:a,y:l}=n.internals.positionAbsolute,u=_t(e),d=Jr(e,t),f=eo(e.extent)?Zn(d,e.extent,u):d,m=Zn({x:a+f.x,y:l+f.y},o,u);e.extent==="parent"&&(m=Pp(m,u,n));let p=qp(e,r,i),h=n.internals.z??0;return{x:m.x,y:m.y,z:h>=p?h+1:p}}function ta(e,n,t,o=[0,0]){let r=[],i=new Map;for(let a of e){let l=n.get(a.parentId);if(!l)continue;let u=i.get(a.parentId)?.expandedRect??Fo(l),d=cc(u,a.rect);i.set(a.parentId,{expandedRect:d,parent:l})}return i.size>0&&i.forEach(({expandedRect:a,parent:l},u)=>{let d=l.internals.positionAbsolute,f=_t(l),m=l.origin??o,p=a.x<d.x?Math.round(Math.abs(d.x-a.x)):0,h=a.y<d.y?Math.round(Math.abs(d.y-a.y)):0,y=Math.max(f.width,Math.round(a.width)),g=Math.max(f.height,Math.round(a.height)),w=(y-f.width)*m[0],b=(g-f.height)*m[1];(p>0||h>0||w||b)&&(r.push({id:u,type:"position",position:{x:l.position.x-p+w,y:l.position.y-h+b}}),t.get(u)?.forEach(E=>{e.some(v=>v.id===E.id)||r.push({id:E.id,type:"position",position:{x:E.position.x+p,y:E.position.y+h}})})),(f.width<a.width||f.height<a.height||p||h)&&r.push({id:u,type:"dimensions",setAttributes:!0,dimensions:{width:y+(p?m[0]*p-w:0),height:g+(h?m[1]*h-b:0)}})}),r}function Kp(e,n,t,o,r,i,a){let l=o?.querySelector(".xyflow__viewport"),u=!1;if(!l)return{changes:[],updatedInternals:u};let d=[],f=window.getComputedStyle(l),{m22:m}=new window.DOMMatrixReadOnly(f.transform),p=[];for(let h of e.values()){let y=n.get(h.id);if(!y)continue;if(y.hidden){n.set(y.id,{...y,internals:{...y.internals,handleBounds:void 0}}),u=!0;continue}let g=Gs(h.nodeElement),w=y.measured.width!==g.width||y.measured.height!==g.height;if(!!(g.width&&g.height&&(w||!y.internals.handleBounds||h.force))){let E=h.nodeElement.getBoundingClientRect(),v=eo(y.extent)?y.extent:i,{positionAbsolute:N}=y.internals;if(y.parentId&&y.extent==="parent"){let A=n.get(y.parentId);A&&(N=Pp(N,g,A))}else v&&(N=Zn(N,v,g));let _={...y,measured:g,internals:{...y.internals,positionAbsolute:N,handleBounds:{source:yp("source",h.nodeElement,E,m,y.id),target:yp("target",h.nodeElement,E,m,y.id)}}};n.set(y.id,_),y.parentId&&Sc(_,n,t,{nodeOrigin:r,zIndexMode:a}),u=!0,w&&(d.push({id:y.id,type:"dimensions",dimensions:g}),y.expandParent&&y.parentId&&p.push({id:y.id,parentId:y.parentId,rect:Fo(_,r)}))}}if(p.length>0){let h=ta(p,n,t,r);d.push(...h)}return{changes:d,updatedInternals:u}}async function Wp({delta:e,panZoom:n,transform:t,translateExtent:o,width:r,height:i}){if(!n||!e.x&&!e.y)return!1;let a=await n.setViewportConstrained({x:t[0]+e.x,y:t[1]+e.y,zoom:t[2]},[[0,0],[r,i]],o);return!!a&&(a.x!==t[0]||a.y!==t[1]||a.k!==t[2])}function _p(e,n,t,o,r,i){let a=r,l=o.get(a)||new Map;o.set(a,l.set(t,n)),a=`${r}-${e}`;let u=o.get(a)||new Map;if(o.set(a,u.set(t,n)),i){a=`${r}-${e}-${i}`;let d=o.get(a)||new Map;o.set(a,d.set(t,n))}}function Nc(e,n,t){e.clear(),n.clear();for(let o of t){let{source:r,target:i,sourceHandle:a=null,targetHandle:l=null}=o,u={edgeId:o.id,source:r,target:i,sourceHandle:a,targetHandle:l},d=`${r}-${a}--${i}-${l}`,f=`${i}-${l}--${r}-${a}`;_p("source",u,f,e,r,a),_p("target",u,d,e,i,l),n.set(o.id,o)}}function Yp(e,n){if(!e.parentId)return!1;let t=n.get(e.parentId);return t?t.selected?!0:Yp(t,n):!1}function Cp(e,n,t){let o=e;do{if(o?.matches?.(n))return!0;if(o===t)return!1;o=o?.parentElement}while(o);return!1}function m0(e,n,t,o,r){let i=new Map;for(let[a,l]of e)if((r?l.id===o:l.selected||l.id===o)&&(r||!l.parentId||!Yp(l,e))&&(l.draggable||n&&typeof l.draggable>"u")){let d=e.get(a);d&&i.set(a,{id:a,position:d.position||{x:0,y:0},distance:{x:t.x-d.internals.positionAbsolute.x,y:t.y-d.internals.positionAbsolute.y},extent:d.extent,parentId:d.parentId,origin:d.origin,expandParent:d.expandParent,internals:{positionAbsolute:d.internals.positionAbsolute||{x:0,y:0}},measured:{width:d.measured.width??0,height:d.measured.height??0}})}return i}function Zl({nodeId:e,dragItems:n,nodeLookup:t,dragging:o=!0}){let r=[];for(let[a,l]of n){let u=t.get(a)?.internals.userNode;u&&r.push({...u,position:l.position,dragging:o})}if(!e)return[r[0],r];let i=t.get(e)?.internals.userNode;return[i?{...i,position:n.get(e)?.position||i.position,dragging:o}:r[0],r]}function h0({dragItems:e,snapGrid:n,x:t,y:o}){let r=e.values().next().value;if(!r)return null;let i={x:t-r.distance.x,y:o-r.distance.y},a=zo(i,n);return{x:a.x-i.x,y:a.y-i.y}}function Gp({onNodeMouseDown:e,getStoreItems:n,onDragStart:t,onDrag:o,onDragStop:r}){let i={x:null,y:null},a=0,l=new Map,u=!1,d={x:0,y:0},f=null,m=!1,p=null,h=!1,y=!1,g=null;function w({noDragClassName:E,handleSelector:v,domNode:N,isSelectable:_,nodeId:A,nodeClickDistance:P=0}){p=lt(N);function D({x:te,y:Z}){let{nodeLookup:I,nodeExtent:R,snapGrid:H,snapToGrid:z,nodeOrigin:W,onNodeDrag:Y,onSelectionDrag:ie,onError:oe,updateNodePositions:le}=n();i={x:te,y:Z};let Se=!1,de=l.size>1,ke=de&&R?tc(Vo(l)):null,Ee=de&&z?h0({dragItems:l,snapGrid:H,x:te,y:Z}):null;for(let[we,Q]of l){if(!I.has(we))continue;let ae={x:te-Q.distance.x,y:Z-Q.distance.y};z&&(ae=Ee?{x:Math.round(ae.x+Ee.x),y:Math.round(ae.y+Ee.y)}:zo(ae,H));let ye=null;if(de&&R&&!Q.extent&&ke){let{positionAbsolute:ce}=Q.internals,ve=ce.x-ke.x+R[0][0],Ne=ce.x+Q.measured.width-ke.x2+R[1][0],Ie=ce.y-ke.y+R[0][1],De=ce.y+Q.measured.height-ke.y2+R[1][1];ye=[[ve,Ie],[Ne,De]]}let{position:xe,positionAbsolute:pe}=lc({nodeId:we,nextPosition:ae,nodeLookup:I,nodeExtent:ye||R,nodeOrigin:W,onError:oe});Se=Se||Q.position.x!==xe.x||Q.position.y!==xe.y,Q.position=xe,Q.internals.positionAbsolute=pe}if(y=y||Se,!!Se&&(le(l,!0),g&&(o||Y||!A&&ie))){let[we,Q]=Zl({nodeId:A,dragItems:l,nodeLookup:I});o?.(g,l,we,Q),Y?.(g,we,Q),A||ie?.(g,Q)}}async function V(){if(!f)return;let{transform:te,panBy:Z,autoPanSpeed:I,autoPanOnNodeDrag:R}=n();if(!R){u=!1,cancelAnimationFrame(a);return}let[H,z]=Ks(d,f,I);(H!==0||z!==0)&&(i.x=(i.x??0)-H/te[2],i.y=(i.y??0)-z/te[2],await Z({x:H,y:z})&&D(i)),a=requestAnimationFrame(V)}function ne(te){let{nodeLookup:Z,multiSelectionActive:I,nodesDraggable:R,transform:H,snapGrid:z,snapToGrid:W,selectNodesOnDrag:Y,onNodeDragStart:ie,onSelectionDragStart:oe,unselectNodesAndEdges:le}=n();m=!0;let Se=!!A&&!I&&!Z.get(A)?.selected;(!Y||!_)&&!I&&A&&(Z.get(A)?.selected||le()),_&&Y&&A&&e?.(A);let de=Gr(te.sourceEvent,{transform:H,snapGrid:z,snapToGrid:W,containerBounds:f});if(i=de,l=m0(Z,R,de,A,Se),l.size>0&&(t||ie||!A&&oe)){let[ke,Ee]=Zl({nodeId:A,dragItems:l,nodeLookup:Z});t?.(te.sourceEvent,l,ke,Ee),ie?.(te.sourceEvent,ke,Ee),A||oe?.(te.sourceEvent,Ee)}}let K=Nl().clickDistance(P).on("start",te=>{let{domNode:Z,nodeDragThreshold:I,transform:R,snapGrid:H,snapToGrid:z}=n();f=Z?.getBoundingClientRect()||null,h=!1,y=!1,g=te.sourceEvent,I===0&&ne(te),i=Gr(te.sourceEvent,{transform:R,snapGrid:H,snapToGrid:z,containerBounds:f}),d=Et(te.sourceEvent,f)}).on("drag",te=>{let{autoPanOnNodeDrag:Z,transform:I,snapGrid:R,snapToGrid:H,nodeDragThreshold:z,nodeLookup:W}=n(),Y=Gr(te.sourceEvent,{transform:I,snapGrid:R,snapToGrid:H,containerBounds:f});if(g=te.sourceEvent,(te.sourceEvent.type==="touchmove"&&te.sourceEvent.touches.length>1||A&&!W.has(A))&&(h=!0),!h){if(!u&&Z&&m&&(u=!0,V()),!m){let ie=Et(te.sourceEvent,f),oe=ie.x-d.x,le=ie.y-d.y;Math.sqrt(oe*oe+le*le)>z&&ne(te)}(i.x!==Y.xSnapped||i.y!==Y.ySnapped)&&l&&m&&(d=Et(te.sourceEvent,f),D(Y))}}).on("end",te=>{if(!m||h){h&&l.size>0&&n().updateNodePositions(l,!1);return}if(u=!1,m=!1,cancelAnimationFrame(a),l.size>0){let{nodeLookup:Z,updateNodePositions:I,onNodeDragStop:R,onSelectionDragStop:H}=n();if(y&&(I(l,!1),y=!1),r||R||!A&&H){let[z,W]=Zl({nodeId:A,dragItems:l,nodeLookup:Z,dragging:!1});r?.(te.sourceEvent,l,z,W),R?.(te.sourceEvent,z,W),A||H?.(te.sourceEvent,W)}}}).filter(te=>{let Z=te.target;return!te.button&&(!E||!Cp(Z,`.${E}`,N))&&(!v||Cp(Z,v,N))});p.call(K)}function b(){p?.on(".drag",null)}return{update:w,destroy:b}}function g0(e,n,t){let o=[],r={x:e.x-t,y:e.y-t,width:t*2,height:t*2};for(let i of n.values())Xr(r,Fo(i))>0&&o.push(i);return o}var w0=250;function b0(e,n,t,o){let r=[],i=1/0,a=g0(e,t,n+w0);for(let l of a){let u=[...l.internals.handleBounds?.source??[],...l.internals.handleBounds?.target??[]];for(let d of u){if(o.nodeId===d.nodeId&&o.type===d.type&&o.id===d.id)continue;let{x:f,y:m}=Mn(l,d,d.position,!0),p=Math.sqrt(Math.pow(f-e.x,2)+Math.pow(m-e.y,2));p>n||(p<i?(r=[{...d,x:f,y:m}],i=p):p===i&&r.push({...d,x:f,y:m}))}}if(!r.length)return null;if(r.length>1){let l=o.type==="source"?"target":"source";return r.find(u=>u.type===l)??r[0]}return r[0]}function Jp(e,n,t,o,r,i=!1){let a=o.get(e);if(!a)return null;let l=r==="strict"?a.internals.handleBounds?.[n]:[...a.internals.handleBounds?.source??[],...a.internals.handleBounds?.target??[]],u=(t?l?.find(d=>d.id===t):l?.[0])??null;return u&&i?{...u,...Mn(a,u,u.position,!0)}:u}function Xp(e,n){return e||(n?.classList.contains("target")?"target":n?.classList.contains("source")?"source":null)}function y0(e,n){let t=null;return n?t=!0:e&&!n&&(t=!1),t}var Zp=()=>!0;function v0(e,{connectionMode:n,connectionRadius:t,handleId:o,nodeId:r,edgeUpdaterType:i,isTarget:a,domNode:l,nodeLookup:u,lib:d,autoPanOnConnect:f,flowId:m,panBy:p,cancelConnection:h,onConnectStart:y,onConnect:g,onConnectEnd:w,isValidConnection:b=Zp,onReconnectEnd:E,updateConnection:v,getTransform:N,getFromHandle:_,autoPanSpeed:A,dragThreshold:P=1,handleDomNode:D}){let V=gc(e.target),ne=0,K,{x:te,y:Z}=Et(e),I=Xp(i,D),R=l?.getBoundingClientRect(),H=!1;if(!R||!I)return;let z=Jp(r,I,o,u,n);if(!z)return;let W=Et(e,R),Y=!1,ie=null,oe=!1,le=null;function Se(){if(!f||!R)return;let[xe,pe]=Ks(W,R,A);p({x:xe,y:pe}),ne=requestAnimationFrame(Se)}let de={...z,nodeId:r,type:I,position:z.position},ke=u.get(r),we={inProgress:!0,isValid:null,from:Mn(ke,de,me.Left,!0),fromHandle:de,fromPosition:de.position,fromNode:ke,to:W,toHandle:null,toPosition:wp[de.position],toNode:null,pointer:W};function Q(){H=!0,v(we),y?.(e,{nodeId:r,handleId:o,handleType:I})}P===0&&Q();function ae(xe){if(!H){let{x:De,y:xt}=Et(xe),pt=De-te,Ye=xt-Z;if(!(pt*pt+Ye*Ye>P*P))return;Q()}if(!_()||!de){ye(xe);return}let pe=N();W=Et(xe,R),K=b0(Bo(W,pe,!1,[1,1]),t,u,de),Y||(Se(),Y=!0);let ce=Qp(xe,{handle:K,connectionMode:n,fromNodeId:r,fromHandleId:o,fromType:a?"target":"source",isValidConnection:b,doc:V,lib:d,flowId:m,nodeLookup:u});le=ce.handleDomNode,ie=ce.connection,oe=y0(!!K,ce.isValid);let ve=u.get(r),Ne=ve?Mn(ve,de,me.Left,!0):we.from,Ie={...we,from:Ne,isValid:oe,to:ce.toHandle&&oe?Qn({x:ce.toHandle.x,y:ce.toHandle.y},pe):W,toHandle:ce.toHandle,toPosition:oe&&ce.toHandle?ce.toHandle.position:wp[de.position],toNode:ce.toHandle?u.get(ce.toHandle.nodeId):null,pointer:W};v(Ie),we=Ie}function ye(xe){if(!("touches"in xe&&xe.touches.length>0)){if(H){(K||le)&&ie&&oe&&g?.(ie);let{inProgress:pe,...ce}=we,ve={...ce,toPosition:we.toHandle?we.toPosition:null};w?.(xe,ve),i&&E?.(xe,ve)}h(),cancelAnimationFrame(ne),Y=!1,oe=!1,ie=null,le=null,V.removeEventListener("mousemove",ae),V.removeEventListener("mouseup",ye),V.removeEventListener("touchmove",ae),V.removeEventListener("touchend",ye)}}V.addEventListener("mousemove",ae),V.addEventListener("mouseup",ye),V.addEventListener("touchmove",ae),V.addEventListener("touchend",ye)}function Qp(e,{handle:n,connectionMode:t,fromNodeId:o,fromHandleId:r,fromType:i,doc:a,lib:l,flowId:u,isValidConnection:d=Zp,nodeLookup:f}){let m=i==="target",p=n?a.querySelector(`.${l}-flow__handle[data-id="${u}-${n?.nodeId}-${n?.id}-${n?.type}"]`):null,{x:h,y}=Et(e),g=a.elementFromPoint(h,y),w=g?.classList.contains(`${l}-flow__handle`)?g:p,b={handleDomNode:w,isValid:!1,connection:null,toHandle:null};if(w){let E=Xp(void 0,w),v=w.getAttribute("data-nodeid"),N=w.getAttribute("data-handleid"),_=w.classList.contains("connectable"),A=w.classList.contains("connectableend");if(!v||!E)return b;let P={source:m?v:o,sourceHandle:m?N:r,target:m?o:v,targetHandle:m?r:N};b.connection=P;let V=_&&A&&(t===On.Strict?m&&E==="source"||!m&&E==="target":v!==o||N!==r);b.isValid=V&&d(P),b.toHandle=Jp(v,E,N,f,t,!0)}return b}var na={onPointerDown:v0,isValid:Qp};function ef({domNode:e,panZoom:n,getTransform:t,getViewScale:o}){let r=lt(e);function i({translateExtent:l,width:u,height:d,zoomStep:f=1,pannable:m=!0,zoomable:p=!0,inversePan:h=!1}){let y=v=>{if(v.sourceEvent.type!=="wheel"||!n)return;let N=t(),_=v.sourceEvent.ctrlKey&&jo()?10:1,A=-v.sourceEvent.deltaY*(v.sourceEvent.deltaMode===1?.05:v.sourceEvent.deltaMode?1:.002)*f,P=N[2]*Math.pow(2,A*_);n.scaleTo(P)},g=[0,0],w=v=>{(v.sourceEvent.type==="mousedown"||v.sourceEvent.type==="touchstart")&&(g=[v.sourceEvent.clientX??v.sourceEvent.touches[0].clientX,v.sourceEvent.clientY??v.sourceEvent.touches[0].clientY])},b=v=>{let N=t();if(v.sourceEvent.type!=="mousemove"&&v.sourceEvent.type!=="touchmove"||!n)return;let _=[v.sourceEvent.clientX??v.sourceEvent.touches[0].clientX,v.sourceEvent.clientY??v.sourceEvent.touches[0].clientY],A=[_[0]-g[0],_[1]-g[1]];g=_;let P=o()*Math.max(N[2],Math.log(N[2]))*(h?-1:1),D={x:N[0]-A[0]*P,y:N[1]-A[1]*P},V=[[0,0],[u,d]];n.setViewportConstrained({x:D.x,y:D.y,zoom:N[2]},V,l)},E=Xl().on("start",w).on("zoom",m?b:null).on("zoom.wheel",p?y:null);r.call(E,{})}function a(){r.on("zoom",null)}return{update:i,destroy:a,pointer:ht}}var oa=e=>({x:e.x,y:e.y,zoom:e.k}),Ql=({x:e,y:n,zoom:t})=>Yr.translate(e,n).scale(t),An=(e,n)=>e.target.closest(`.${n}`),tf=(e,n)=>n===2&&Array.isArray(e)&&e.includes(2),x0=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,ec=(e,n=0,t=x0,o=()=>{})=>{let r=typeof n=="number"&&n>0;return r||o(),r?e.transition().duration(n).ease(t).on("end",o):e},nf=e=>{let n=e.ctrlKey&&jo()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*n};function k0({zoomPanValues:e,noWheelClassName:n,d3Selection:t,d3Zoom:o,panOnScrollMode:r,panOnScrollSpeed:i,zoomOnPinch:a,onPanZoomStart:l,onPanZoom:u,onPanZoomEnd:d}){return f=>{if(An(f,n))return f.ctrlKey&&f.preventDefault(),!1;f.preventDefault(),f.stopImmediatePropagation();let m=t.property("__zoom").k||1;if(f.ctrlKey&&a){let w=ht(f),b=nf(f),E=m*Math.pow(2,b);o.scaleTo(t,E,w,f);return}let p=f.deltaMode===1?20:1,h=r===mn.Vertical?0:f.deltaX*p,y=r===mn.Horizontal?0:f.deltaY*p;!jo()&&f.shiftKey&&r!==mn.Vertical&&(h=f.deltaY*p,y=0),o.translateBy(t,-(h/m)*i,-(y/m)*i,{internal:!0});let g=oa(t.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?u?.(f,g):(e.isPanScrolling=!0,l?.(f,g)),e.panScrollTimeout=setTimeout(()=>{d?.(f,g),e.isPanScrolling=!1},150)}}function S0({noWheelClassName:e,preventScrolling:n,d3ZoomHandler:t}){return function(o,r){let i=o.type==="wheel",a=!n&&i&&!o.ctrlKey,l=An(o,e);if(o.ctrlKey&&i&&l&&o.preventDefault(),a||l)return null;o.preventDefault(),t.call(this,o,r)}}function N0({zoomPanValues:e,onDraggingChange:n,onPanZoomStart:t}){return o=>{if(o.sourceEvent?.internal)return;let r=oa(o.transform);e.mouseButton=o.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=r,o.sourceEvent?.type==="mousedown"&&n(!0),t&&t?.(o.sourceEvent,r)}}function E0({zoomPanValues:e,panOnDrag:n,onPaneContextMenu:t,onTransformChange:o,onPanZoom:r}){return i=>{e.usedRightMouseButton=!!(t&&tf(n,e.mouseButton??0)),i.sourceEvent?.sync||o([i.transform.x,i.transform.y,i.transform.k]),r&&!i.sourceEvent?.internal&&r?.(i.sourceEvent,oa(i.transform))}}function _0({zoomPanValues:e,panOnDrag:n,panOnScroll:t,onDraggingChange:o,onPanZoomEnd:r,onPaneContextMenu:i}){return a=>{if(!a.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,i&&tf(n,e.mouseButton??0)&&!e.usedRightMouseButton&&a.sourceEvent&&i(a.sourceEvent),e.usedRightMouseButton=!1,o(!1),r)){let l=oa(a.transform);e.prevViewport=l,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{r?.(a.sourceEvent,l)},t?150:0)}}}function C0({panActivationKeyPressed:e,zoomActivationKeyPressed:n,zoomOnScroll:t,zoomOnPinch:o,panOnDrag:r,panOnScroll:i,zoomOnDoubleClick:a,userSelectionActive:l,noWheelClassName:u,noPanClassName:d,lib:f,connectionInProgress:m}){return p=>{let h=n||t,y=o&&p.ctrlKey,g=p.type==="wheel";if(p.button===1&&p.type==="mousedown"&&(An(p,`${f}-flow__node`)||An(p,`${f}-flow__edge`)||An(p,`${f}-flow__selection`)||An(p,`${f}-flow__nodesselection`)))return!0;if(!r&&!h&&!i&&!a&&!o||l||m&&!g||An(p,u)&&g||An(p,d)&&(!g||i&&g&&!n)||!o&&p.ctrlKey&&g)return!1;if(!o&&p.type==="touchstart"&&p.touches?.length>1)return p.preventDefault(),!1;if(!h&&!i&&!y&&g||!r&&(p.type==="mousedown"||p.type==="touchstart")||Array.isArray(r)&&!r.includes(p.button)&&p.type==="mousedown")return!1;let w=Array.isArray(r)&&r.includes(p.button)||!p.button||p.button<=1;return(!p.ctrlKey||g||e)&&w}}function of({domNode:e,minZoom:n,maxZoom:t,translateExtent:o,viewport:r,onPanZoom:i,onPanZoomStart:a,onPanZoomEnd:l,onDraggingChange:u}){let d={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},f=e.getBoundingClientRect(),m=[[0,0],[f.width,f.height]],p=typeof ResizeObserver<"u"?new ResizeObserver(Z=>{let I=Z[0];I?.contentRect&&(m=[[0,0],[I.contentRect.width,I.contentRect.height]])}):null;p?.observe(e);let h=Xl().extent(()=>m).scaleExtent([n,t]).translateExtent(o),y=lt(e).call(h);N({x:r.x,y:r.y,zoom:Ro(r.zoom,n,t)},[[0,0],[f.width,f.height]],o);let g=y.on("wheel.zoom"),w=y.on("dblclick.zoom");h.wheelDelta(nf);async function b(Z,I){return y?new Promise(R=>{h?.interpolate(I?.interpolate==="linear"?Oo:Mo).transform(ec(y,I?.duration,I?.ease,()=>R(!0)),Z)}):!1}function E({noWheelClassName:Z,noPanClassName:I,onPaneContextMenu:R,userSelectionActive:H,panOnScroll:z,panOnDrag:W,panOnScrollMode:Y,panOnScrollSpeed:ie,preventScrolling:oe,zoomOnPinch:le,zoomOnScroll:Se,zoomOnDoubleClick:de,panActivationKeyPressed:ke=!1,zoomActivationKeyPressed:Ee,lib:we,onTransformChange:Q,connectionInProgress:ae,paneClickDistance:ye,selectionOnDrag:xe}){H&&!d.isZoomingOrPanning&&h.on("zoom",null);let pe=z&&!Ee&&!H;h.clickDistance(xe?1/0:!Nt(ye)||ye<0?0:ye);let ce=pe?k0({zoomPanValues:d,noWheelClassName:Z,d3Selection:y,d3Zoom:h,panOnScrollMode:Y,panOnScrollSpeed:ie,zoomOnPinch:le,onPanZoomStart:a,onPanZoom:i,onPanZoomEnd:l}):S0({noWheelClassName:Z,preventScrolling:oe,d3ZoomHandler:g});y.on("wheel.zoom",ce,{passive:!1});let ve=N0({zoomPanValues:d,onDraggingChange:u,onPanZoomStart:a});h.on("start",ve);let Ne=E0({zoomPanValues:d,panOnDrag:W,onPaneContextMenu:!!R,onPanZoom:i,onTransformChange:Q});h.on("zoom",Ne);let Ie=_0({zoomPanValues:d,panOnDrag:W,panOnScroll:z,onPaneContextMenu:R,onPanZoomEnd:l,onDraggingChange:u});h.on("end",Ie);let De=C0({panActivationKeyPressed:ke,zoomActivationKeyPressed:Ee,panOnDrag:W,zoomOnScroll:Se,panOnScroll:z,zoomOnDoubleClick:de,zoomOnPinch:le,userSelectionActive:H,noPanClassName:I,noWheelClassName:Z,lib:we,connectionInProgress:ae});h.filter(De),de?y.on("dblclick.zoom",w):y.on("dblclick.zoom",null)}function v(){h.on("zoom",null),p?.disconnect()}async function N(Z,I,R){let H=Ql(Z),z=h?.constrain()(H,I,R);return z&&await b(z),z}async function _(Z,I){let R=Ql(Z);return await b(R,I),R}function A(Z){if(y){let I=Ql(Z),R=y.property("__zoom");(R.k!==Z.zoom||R.x!==Z.x||R.y!==Z.y)&&h?.transform(y,I,null,{sync:!0})}}function P(){let Z=y?Jl(y.node()):{x:0,y:0,k:1};return{x:Z.x,y:Z.y,zoom:Z.k}}async function D(Z,I){return y?new Promise(R=>{h?.interpolate(I?.interpolate==="linear"?Oo:Mo).scaleTo(ec(y,I?.duration,I?.ease,()=>R(!0)),Z)}):!1}async function V(Z,I){return y?new Promise(R=>{h?.interpolate(I?.interpolate==="linear"?Oo:Mo).scaleBy(ec(y,I?.duration,I?.ease,()=>R(!0)),Z)}):!1}function ne(Z){h?.scaleExtent(Z)}function K(Z){h?.translateExtent(Z)}function te(Z){let I=!Nt(Z)||Z<0?0:Z;h?.clickDistance(I)}return{update:E,destroy:v,setViewport:_,setViewportConstrained:N,getViewport:P,scaleTo:D,scaleBy:V,setScaleExtent:ne,setTranslateExtent:K,syncViewport:A,setClickDistance:te}}var Dn;(function(e){e.Line="line",e.Handle="handle"})(Dn||(Dn={}));function T0({width:e,prevWidth:n,height:t,prevHeight:o,affectsX:r,affectsY:i}){let a=e-n,l=t-o,u=[a>0?1:a<0?-1:0,l>0?1:l<0?-1:0];return a&&r&&(u[0]=u[0]*-1),l&&i&&(u[1]=u[1]*-1),u}function Tp(e){let n=e.includes("right")||e.includes("left"),t=e.includes("bottom")||e.includes("top"),o=e.includes("left"),r=e.includes("top");return{isHorizontal:n,isVertical:t,affectsX:o,affectsY:r}}function Tn(e,n){return Math.max(0,n-e)}function In(e,n){return Math.max(0,e-n)}function js(e,n,t){return Math.max(0,n-e,e-t)}function Ip(e,n){return e?!n:n}function I0(e,n,t,o,r,i,a,l){let{affectsX:u,affectsY:d}=n,{isHorizontal:f,isVertical:m}=n,p=f&&m,{xSnapped:h,ySnapped:y}=t,{minWidth:g,maxWidth:w,minHeight:b,maxHeight:E}=o,{x:v,y:N,width:_,height:A,aspectRatio:P}=e,D=Math.floor(f?h-e.pointerX:0),V=Math.floor(m?y-e.pointerY:0),ne=_+(u?-D:D),K=A+(d?-V:V),te=-i[0]*_,Z=-i[1]*A,I=js(ne,g,w),R=js(K,b,E);if(a){let W=0,Y=0;u&&D<0?W=Tn(v+D+te,a[0][0]):!u&&D>0&&(W=In(v+ne+te,a[1][0])),d&&V<0?Y=Tn(N+V+Z,a[0][1]):!d&&V>0&&(Y=In(N+K+Z,a[1][1])),I=Math.max(I,W),R=Math.max(R,Y)}if(l){let W=0,Y=0;u&&D>0?W=In(v+D,l[0][0]):!u&&D<0&&(W=Tn(v+ne,l[1][0])),d&&V>0?Y=In(N+V,l[0][1]):!d&&V<0&&(Y=Tn(N+K,l[1][1])),I=Math.max(I,W),R=Math.max(R,Y)}if(r){if(f){let W=js(ne/P,b,E)*P;if(I=Math.max(I,W),a){let Y=0;!u&&!d||u&&!d&&p?Y=In(N+Z+ne/P,a[1][1])*P:Y=Tn(N+Z+(u?D:-D)/P,a[0][1])*P,I=Math.max(I,Y)}if(l){let Y=0;!u&&!d||u&&!d&&p?Y=Tn(N+ne/P,l[1][1])*P:Y=In(N+(u?D:-D)/P,l[0][1])*P,I=Math.max(I,Y)}}if(m){let W=js(K*P,g,w)/P;if(R=Math.max(R,W),a){let Y=0;!u&&!d||d&&!u&&p?Y=In(v+K*P+te,a[1][0])/P:Y=Tn(v+(d?V:-V)*P+te,a[0][0])/P,R=Math.max(R,Y)}if(l){let Y=0;!u&&!d||d&&!u&&p?Y=Tn(v+K*P,l[1][0])/P:Y=In(v+(d?V:-V)*P,l[0][0])/P,R=Math.max(R,Y)}}}V=V+(V<0?R:-R),D=D+(D<0?I:-I),r&&(p?ne>K*P?V=(Ip(u,d)?-D:D)/P:D=(Ip(u,d)?-V:V)*P:f?(V=D/P,d=u):(D=V*P,u=d));let H=u?v+D:v,z=d?N+V:N;return{width:_+(u?-D:D),height:A+(d?-V:V),x:i[0]*D*(u?-1:1)+H,y:i[1]*V*(d?-1:1)+z}}var rf={width:0,height:0,x:0,y:0},A0={...rf,pointerX:0,pointerY:0,aspectRatio:1};function O0(e,n,t){let o=n.position.x+e.position.x,r=n.position.y+e.position.y,i=e.measured.width??0,a=e.measured.height??0,l=t[0]*i,u=t[1]*a;return[[o-l,r-u],[o+i-l,r+a-u]]}function sf({domNode:e,nodeId:n,getStoreItems:t,onChange:o,onEnd:r}){let i=lt(e),a={controlDirection:Tp("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function l({controlPosition:d,boundaries:f,keepAspectRatio:m,resizeDirection:p,onResizeStart:h,onResize:y,onResizeEnd:g,shouldResize:w}){let b={...rf},E={...A0};a={boundaries:f,resizeDirection:p,keepAspectRatio:m,controlDirection:Tp(d)};let v,N=null,_=[],A,P,D,V=Nl().on("start",ne=>{let{nodeLookup:K,transform:te,snapGrid:Z,snapToGrid:I,nodeOrigin:R,paneDomNode:H}=t();if(v=K.get(n),!v)return;N=H?.getBoundingClientRect()??null;let{xSnapped:z,ySnapped:W}=Gr(ne.sourceEvent,{transform:te,snapGrid:Z,snapToGrid:I,containerBounds:N});b={width:v.measured.width??0,height:v.measured.height??0,x:v.position.x??0,y:v.position.y??0},E={...b,pointerX:z,pointerY:W,aspectRatio:b.width/b.height},A=void 0,P=eo(v.extent)?v.extent:void 0,v.parentId&&(v.extent==="parent"||v.expandParent)&&(A=K.get(v.parentId)),A&&v.extent==="parent"&&(P=[[0,0],[A.measured.width,A.measured.height]]),_=[],D=void 0;for(let[Y,ie]of K)if(ie.parentId===n&&(_.push({id:Y,position:{...ie.position},extent:ie.extent}),ie.extent==="parent"||ie.expandParent)){let oe=O0(ie,v,ie.origin??R);D?D=[[Math.min(oe[0][0],D[0][0]),Math.min(oe[0][1],D[0][1])],[Math.max(oe[1][0],D[1][0]),Math.max(oe[1][1],D[1][1])]]:D=oe}h?.(ne,{...b})}).on("drag",ne=>{let{transform:K,snapGrid:te,snapToGrid:Z,nodeOrigin:I}=t(),R=Gr(ne.sourceEvent,{transform:K,snapGrid:te,snapToGrid:Z,containerBounds:N}),H=[];if(!v)return;let{x:z,y:W,width:Y,height:ie}=b,oe={},le=v.origin??I,{width:Se,height:de,x:ke,y:Ee}=I0(E,a.controlDirection,R,a.boundaries,a.keepAspectRatio,le,P,D),we=Se!==Y,Q=de!==ie,ae=ke!==z&&we,ye=Ee!==W&&Q;if(!ae&&!ye&&!we&&!Q)return;let xe={prevValues:{...b},startX:E.x,startY:E.y,childNodes:_.map(Ne=>({...Ne,position:{...Ne.position}}))};if((ae||ye||le[0]===1||le[1]===1)&&(oe.x=ae?ke:b.x,oe.y=ye?Ee:b.y,b.x=oe.x,b.y=oe.y,_.length>0)){let Ne=ke-z,Ie=Ee-W;for(let De of _)De.position={x:De.position.x-Ne+le[0]*(Se-Y),y:De.position.y-Ie+le[1]*(de-ie)},H.push(De)}if((we||Q)&&(oe.width=we&&(!a.resizeDirection||a.resizeDirection==="horizontal")?Se:b.width,oe.height=Q&&(!a.resizeDirection||a.resizeDirection==="vertical")?de:b.height,b.width=oe.width,b.height=oe.height),A&&v.expandParent){let Ne=le[0]*(oe.width??0);oe.x&&oe.x<Ne&&(b.x=Ne,E.x=E.x-(oe.x-Ne));let Ie=le[1]*(oe.height??0);oe.y&&oe.y<Ie&&(b.y=Ie,E.y=E.y-(oe.y-Ie))}let pe=T0({width:b.width,prevWidth:Y,height:b.height,prevHeight:ie,affectsX:a.controlDirection.affectsX,affectsY:a.controlDirection.affectsY}),ce={...b,direction:pe};if(w?.(ne,ce)===!1){b=xe.prevValues,E.x=xe.startX,E.y=xe.startY,_.forEach((Ne,Ie)=>{Ne.position=xe.childNodes[Ie].position});return}y?.(ne,ce),o(oe,H)}).on("end",ne=>{g?.(ne,{...b}),r?.({...b})});i.call(V)}function u(){i.on(".drag",null)}return{update:l,destroy:u}}var yf=Ra(require("react"),1),vf=Ra(mf(),1);var gf={},hf=e=>{let n,t=new Set,o=(f,m)=>{let p=typeof f=="function"?f(n):f;if(!Object.is(p,n)){let h=n;n=m??(typeof p!="object"||p===null)?p:Object.assign({},n,p),t.forEach(y=>y(n,h))}},r=()=>n,u={setState:o,getState:r,getInitialState:()=>d,subscribe:f=>(t.add(f),()=>t.delete(f)),destroy:()=>{(gf.env?gf.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),t.clear()}},d=n=e(o,r,u);return u},wf=e=>e?hf(e):hf;var{useDebugValue:G0}=yf.default,{useSyncExternalStoreWithSelector:J0}=vf.default,X0=e=>e;function _c(e,n=X0,t){let o=J0(e.subscribe,e.getState,e.getServerState||e.getInitialState,n,t);return G0(o),o}var bf=(e,n)=>{let t=wf(e),o=(r,i=n)=>_c(t,r,i);return Object.assign(o,t),o},xf=(e,n)=>e?bf(e,n):bf;function ze(e,n){if(Object.is(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;if(e instanceof Map&&n instanceof Map){if(e.size!==n.size)return!1;for(let[o,r]of e)if(!Object.is(r,n.get(o)))return!1;return!0}if(e instanceof Set&&n instanceof Set){if(e.size!==n.size)return!1;for(let o of e)if(!n.has(o))return!1;return!0}let t=Object.keys(e);if(t.length!==Object.keys(n).length)return!1;for(let o of t)if(!Object.prototype.hasOwnProperty.call(n,o)||!Object.is(e[o],n[o]))return!1;return!0}var Z0=require("react-dom"),la=(0,j.createContext)(null),Q0=la.Provider,Yf=vt.error001("react");function Me(e,n){let t=(0,j.useContext)(la);if(t===null)throw new Error(Yf);return _c(t,e,n)}function He(){let e=(0,j.useContext)(la);if(e===null)throw new Error(Yf);return(0,j.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var kf={display:"none"},ex={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},Gf="react-flow__node-desc",Jf="react-flow__edge-desc",tx="react-flow__aria-live",nx=e=>e.ariaLiveMessage,ox=e=>e.ariaLabelConfig;function rx({rfId:e}){let n=Me(nx);return(0,q.jsx)("div",{id:`${tx}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:ex,children:n})}function ix({rfId:e,disableKeyboardA11y:n}){let t=Me(ox);return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("div",{id:`${Gf}-${e}`,style:kf,children:n?t["node.a11yDescription.default"]:t["node.a11yDescription.keyboardDisabled"]}),(0,q.jsx)("div",{id:`${Jf}-${e}`,style:kf,children:t["edge.a11yDescription.default"]}),!n&&(0,q.jsx)(rx,{rfId:e})]})}var ca=(0,j.forwardRef)(({position:e="top-left",children:n,className:t,style:o,...r},i)=>{let a=`${e}`.split("-");return(0,q.jsx)("div",{className:qe(["react-flow__panel",t,...a]),style:o,ref:i,...r,children:n})});ca.displayName="Panel";var Sf="https://reactflow.dev?utm_source=attribution";function sx({proOptions:e,position:n="bottom-right"}){return(0,j.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,q.jsx)(ca,{position:n,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${Sf}`,children:(0,q.jsx)("a",{href:Sf,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var ax=e=>{let n=[],t=[];for(let[,o]of e.nodeLookup)o.selected&&n.push(o.internals.userNode);for(let[,o]of e.edgeLookup)o.selected&&t.push(o);return{selectedNodes:n,selectedEdges:t}},ia=e=>e.id;function lx(e,n){return ze(e.selectedNodes.map(ia),n.selectedNodes.map(ia))&&ze(e.selectedEdges.map(ia),n.selectedEdges.map(ia))}function cx({onSelectionChange:e}){let n=He(),{selectedNodes:t,selectedEdges:o}=Me(ax,lx);return(0,j.useEffect)(()=>{let r={nodes:t,edges:o};e?.(r),n.getState().onSelectionChangeHandlers.forEach(i=>i(r))},[t,o,e]),null}var ux=e=>!!e.onSelectionChangeHandlers;function dx({onSelectionChange:e}){let n=Me(ux);return e||n?(0,q.jsx)(cx,{onSelectionChange:e}):null}var Xf=[0,0],px={x:0,y:0,zoom:1},fx=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],Nf=[...fx,"rfId"],mx=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),Ef={translateExtent:Ho,nodeOrigin:Xf,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function hx(e){let{setNodes:n,setEdges:t,setMinZoom:o,setMaxZoom:r,setTranslateExtent:i,setNodeExtent:a,reset:l,setDefaultNodesAndEdges:u}=Me(mx,ze),d=He();(0,j.useEffect)(()=>(u(e.defaultNodes,e.defaultEdges),()=>{f.current=Ef,l()}),[]);let f=(0,j.useRef)(Ef);return(0,j.useEffect)(()=>{for(let m of Nf){let p=e[m],h=f.current[m];p!==h&&(typeof e[m]>"u"||(m==="nodes"?n(p):m==="edges"?t(p):m==="minZoom"?o(p):m==="maxZoom"?r(p):m==="translateExtent"?i(p):m==="nodeExtent"?a(p):m==="ariaLabelConfig"?d.setState({ariaLabelConfig:Rp(p)}):m==="fitView"?d.setState({fitViewQueued:p}):m==="fitViewOptions"?d.setState({fitViewOptions:p}):d.setState({[m]:p})))}f.current=e},Nf.map(m=>e[m])),null}function _f(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function gx(e){let[n,t]=(0,j.useState)(e==="system"?null:e);return(0,j.useEffect)(()=>{if(e!=="system"){t(e);return}let o=_f(),r=()=>t(o?.matches?"dark":"light");return r(),o?.addEventListener("change",r),()=>{o?.removeEventListener("change",r)}},[e]),n!==null?n:_f()?.matches?"dark":"light"}var Cf=typeof document<"u"?document:null;function ei(e=null,n={target:Cf,actInsideInputWithModifier:!0}){let[t,o]=(0,j.useState)(!1),r=(0,j.useRef)(!1),i=(0,j.useRef)(new Set([])),[a,l]=(0,j.useMemo)(()=>{if(e!==null){let d=(Array.isArray(e)?e:[e]).filter(m=>typeof m=="string").map(m=>m.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),f=d.reduce((m,p)=>m.concat(...p),[]);return[d,f]}return[[],[]]},[e]);return(0,j.useEffect)(()=>{let u=n?.target??Cf,d=n?.actInsideInputWithModifier??!0;if(e!==null){let f=h=>{if(r.current=h.ctrlKey||h.metaKey||h.shiftKey||h.altKey,(!r.current||r.current&&!d)&&wc(h))return!1;let g=If(h.code,l);if(i.current.add(h[g]),Tf(a,i.current,!1)){let w=h.composedPath?.()?.[0]||h.target,b=w?.nodeName==="BUTTON"||w?.nodeName==="A";n.preventDefault!==!1&&(r.current||!b)&&h.preventDefault(),o(!0)}},m=h=>{let y=If(h.code,l);Tf(a,i.current,!0)?(o(!1),i.current.clear()):i.current.delete(h[y]),h.key==="Meta"&&i.current.clear(),r.current=!1},p=()=>{i.current.clear(),o(!1)};return u?.addEventListener("keydown",f),u?.addEventListener("keyup",m),window.addEventListener("blur",p),window.addEventListener("contextmenu",p),()=>{u?.removeEventListener("keydown",f),u?.removeEventListener("keyup",m),window.removeEventListener("blur",p),window.removeEventListener("contextmenu",p)}}},[e,o]),t}function Tf(e,n,t){return e.filter(o=>t||o.length===n.size).some(o=>o.every(r=>n.has(r)))}function If(e,n){return n.includes(e)?"code":"key"}var wx=()=>{let e=He();return(0,j.useMemo)(()=>({zoomIn:async n=>{let{panZoom:t}=e.getState();return t?t.scaleBy(1.2,n):!1},zoomOut:async n=>{let{panZoom:t}=e.getState();return t?t.scaleBy(1/1.2,n):!1},zoomTo:async(n,t)=>{let{panZoom:o}=e.getState();return o?o.scaleTo(n,t):!1},getZoom:()=>e.getState().transform[2],setViewport:async(n,t)=>{let{transform:[o,r,i],panZoom:a}=e.getState();return a?(await a.setViewport({x:n.x??o,y:n.y??r,zoom:n.zoom??i},t),!0):!1},getViewport:()=>{let[n,t,o]=e.getState().transform;return{x:n,y:t,zoom:o}},setCenter:async(n,t,o)=>e.getState().setCenter(n,t,o),fitBounds:async(n,t)=>{let{width:o,height:r,minZoom:i,maxZoom:a,panZoom:l}=e.getState(),u=Zr(n,o,r,i,a,t?.padding??.1);return l?(await l.setViewport(u,{duration:t?.duration,ease:t?.ease,interpolate:t?.interpolate}),!0):!1},screenToFlowPosition:(n,t={})=>{let{transform:o,snapGrid:r,snapToGrid:i,domNode:a}=e.getState();if(!a)return n;let{x:l,y:u}=a.getBoundingClientRect(),d={x:n.x-l,y:n.y-u},f=t.snapGrid??r,m=t.snapToGrid??i;return Bo(d,o,m,f)},flowToScreenPosition:n=>{let{transform:t,domNode:o}=e.getState();if(!o)return n;let{x:r,y:i}=o.getBoundingClientRect(),a=Qn(n,t);return{x:a.x+r,y:a.y+i}}}),[])};function Zf(e,n){let t=[],o=new Map,r=[];for(let i of e)if(i.type==="add"){r.push(i);continue}else if(i.type==="remove"||i.type==="replace")o.set(i.id,[i]);else{let a=o.get(i.id);a?a.push(i):o.set(i.id,[i])}for(let i of n){let a=o.get(i.id);if(!a){t.push(i);continue}if(a[0].type==="remove")continue;if(a[0].type==="replace"){t.push({...a[0].item});continue}let l={...i};for(let u of a)bx(u,l);t.push(l)}return r.length&&r.forEach(i=>{i.index!==void 0?t.splice(i.index,0,{...i.item}):t.push({...i.item})}),t}function bx(e,n){switch(e.type){case"select":{n.selected=e.selected;break}case"position":{typeof e.position<"u"&&(n.position=e.position),typeof e.dragging<"u"&&(n.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(n.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(n.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(n.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(n.resizing=e.resizing);break}}}function Qf(e,n){return Zf(e,n)}function em(e,n){return Zf(e,n)}function to(e,n){return{id:e,type:"select",selected:n}}function qo(e,n=new Set){let t=[];for(let[o,r]of e){let i=n.has(o);!(r.selected===void 0&&!i)&&r.selected!==i&&t.push(to(r.id,i))}return t}function Af({items:e=[],lookup:n}){let t=[],o=new Map(e.map(r=>[r.id,r]));for(let[r,i]of e.entries()){let a=n.get(i.id),l=a?.internals?.userNode??a;l!==void 0&&l!==i&&t.push({id:i.id,item:i,type:"replace"}),l===void 0&&t.push({item:i,type:"add",index:r})}for(let[r]of n)o.get(r)===void 0&&t.push({id:r,type:"remove"});return t}function Of(e){return{id:e.id,type:"remove"}}var yx=dc("React Flow","https://reactflow.dev/");function Ac(e,n,t={}){return Fp(e,n,{...t,onError:t.onError??yx})}var Mf=e=>Ap(e),vx=e=>ic(e);function tm(e){return(0,j.forwardRef)(e)}var nm=typeof window<"u"?j.useLayoutEffect:j.useEffect;function Df(e){let[n,t]=(0,j.useState)(BigInt(0)),[o]=(0,j.useState)(()=>xx(()=>t(r=>r+BigInt(1))));return nm(()=>{let r=o.get();r.length&&(e(r),o.reset())},[n]),o}function xx(e){let n=[];return{get:()=>n,reset:()=>{n=[]},push:t=>{n.push(t),e()}}}var om=(0,j.createContext)(null);function kx({children:e}){let n=He(),t=(0,j.useCallback)(l=>{let{nodes:u=[],setNodes:d,hasDefaultNodes:f,onNodesChange:m,nodeLookup:p,fitViewQueued:h,onNodesChangeMiddlewareMap:y}=n.getState(),g=u;for(let b of l)g=typeof b=="function"?b(g):b;let w=Af({items:g,lookup:p});for(let b of y.values())w=b(w);f&&d(g),w.length>0?m?.(w):h&&window.requestAnimationFrame(()=>{let{fitViewQueued:b,nodes:E,setNodes:v}=n.getState();b&&v(E)})},[]),o=Df(t),r=(0,j.useCallback)(l=>{let{edges:u=[],setEdges:d,hasDefaultEdges:f,onEdgesChange:m,edgeLookup:p}=n.getState(),h=u;for(let y of l)h=typeof y=="function"?y(h):y;f?d(h):m&&m(Af({items:h,lookup:p}))},[]),i=Df(r),a=(0,j.useMemo)(()=>({nodeQueue:o,edgeQueue:i}),[]);return(0,q.jsx)(om.Provider,{value:a,children:e})}function Sx(){let e=(0,j.useContext)(om);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var Nx=e=>!!e.panZoom;function ti(){let e=wx(),n=He(),t=Sx(),o=Me(Nx),r=(0,j.useMemo)(()=>{let i=m=>n.getState().nodeLookup.get(m),a=m=>{t.nodeQueue.push(m)},l=m=>{t.edgeQueue.push(m)},u=m=>{let{nodeLookup:p,nodeOrigin:h}=n.getState(),y=Mf(m)?m:p.get(m.id),g=y.parentId?fc(y.position,y.measured,y.parentId,p,h):y.position,w={...y,position:g,width:y.measured?.width??y.width,height:y.measured?.height??y.height};return Fo(w,y.parentId?void 0:h)},d=(m,p,h={replace:!1})=>{a(y=>y.map(g=>{if(g.id===m){let w=typeof p=="function"?p(g):p;return h.replace&&Mf(w)?w:{...g,...w}}return g}))},f=(m,p,h={replace:!1})=>{l(y=>y.map(g=>{if(g.id===m){let w=typeof p=="function"?p(g):p;return h.replace&&vx(w)?w:{...g,...w}}return g}))};return{getNodes:()=>n.getState().nodes.map(m=>({...m})),getNode:m=>i(m)?.internals.userNode,getInternalNode:i,getEdges:()=>{let{edges:m=[]}=n.getState();return m.map(p=>({...p}))},getEdge:m=>n.getState().edgeLookup.get(m),setNodes:a,setEdges:l,addNodes:m=>{let p=Array.isArray(m)?m:[m];t.nodeQueue.push(h=>[...h,...p])},addEdges:m=>{let p=Array.isArray(m)?m:[m];t.edgeQueue.push(h=>[...h,...p])},toObject:()=>{let{nodes:m=[],edges:p=[],transform:h}=n.getState(),[y,g,w]=h;return{nodes:m.map(b=>({...b})),edges:p.map(b=>({...b})),viewport:{x:y,y:g,zoom:w}}},deleteElements:async({nodes:m=[],edges:p=[]})=>{let{nodes:h,edges:y,onNodesDelete:g,onEdgesDelete:w,triggerNodeChanges:b,triggerEdgeChanges:E,onDelete:v,onBeforeDelete:N}=n.getState(),{nodes:_,edges:A}=await Dp({nodesToRemove:m,edgesToRemove:p,nodes:h,edges:y,onBeforeDelete:N}),P=A.length>0,D=_.length>0;if(P){let V=A.map(Of);w?.(A),E(V)}if(D){let V=_.map(Of);g?.(_),b(V)}return(D||P)&&v?.({nodes:_,edges:A}),{deletedNodes:_,deletedEdges:A}},getIntersectingNodes:(m,p=!0,h)=>{let y=uc(m),g=y?m:u(m),w=h!==void 0;if(!g)return[];let{nodeOrigin:b}=n.getState();return(h||n.getState().nodes).filter(E=>{let v=n.getState().nodeLookup.get(E.id);if(v&&!y&&(E.id===m.id||!v.internals.positionAbsolute))return!1;let N=Fo(w?E:v,b),_=Xr(N,g);return p&&_>0||_>=N.width*N.height||_>=g.width*g.height})},isNodeIntersecting:(m,p,h=!0)=>{let g=uc(m)?m:u(m);if(!g)return!1;let w=Xr(g,p);return h&&w>0||w>=p.width*p.height||w>=g.width*g.height},updateNode:d,updateNodeData:(m,p,h={replace:!1})=>{d(m,y=>{let g=typeof p=="function"?p(y):p;return h.replace?{...y,data:g}:{...y,data:{...y.data,...g}}},h)},updateEdge:f,updateEdgeData:(m,p,h={replace:!1})=>{f(m,y=>{let g=typeof p=="function"?p(y):p;return h.replace?{...y,data:g}:{...y,data:{...y.data,...g}}},h)},getNodesBounds:m=>{let{nodeLookup:p,nodeOrigin:h}=n.getState();return ac(m,{nodeLookup:p,nodeOrigin:h})},getHandleConnections:({type:m,id:p,nodeId:h})=>Array.from(n.getState().connectionLookup.get(`${h}-${m}${p?`-${p}`:""}`)?.values()??[]),getNodeConnections:({type:m,handleId:p,nodeId:h})=>Array.from(n.getState().connectionLookup.get(`${h}${m?p?`-${m}-${p}`:`-${m}`:""}`)?.values()??[]),fitView:async m=>{let p=n.getState().fitViewResolver??Lp();return n.setState({fitViewQueued:!0,fitViewOptions:m,fitViewResolver:p}),t.nodeQueue.push(h=>[...h]),p.promise}}},[]);return(0,j.useMemo)(()=>({...r,...e,viewportInitialized:o}),[o])}var Pf=e=>e.selected,Ex=typeof window<"u"?window:void 0;function _x({deleteKeyCode:e,multiSelectionKeyCode:n}){let t=He(),{deleteElements:o}=ti(),r=ei(e,{actInsideInputWithModifier:!1}),i=ei(n,{target:Ex});(0,j.useEffect)(()=>{if(r){let{edges:a,nodes:l}=t.getState();o({nodes:l.filter(Pf),edges:a.filter(Pf)}),t.setState({nodesSelectionActive:!1})}},[r]),(0,j.useEffect)(()=>{t.setState({multiSelectionActive:i})},[i])}function Cx(e){let n=He();(0,j.useEffect)(()=>{let t=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let o=Gs(e.current);(o.height===0||o.width===0)&&n.getState().onError?.("004",vt.error004()),n.setState({width:o.width||500,height:o.height||500})};if(e.current){t(),window.addEventListener("resize",t);let o=new ResizeObserver(()=>t());return o.observe(e.current),()=>{window.removeEventListener("resize",t),o.disconnect()}}},[])}var ua={position:"absolute",width:"100%",height:"100%",top:0,left:0},Tx=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function Ix({onPaneContextMenu:e,zoomOnScroll:n=!0,zoomOnPinch:t=!0,panOnScroll:o=!1,panActivationKeyPressed:r,panOnScrollSpeed:i=.5,panOnScrollMode:a=mn.Free,zoomOnDoubleClick:l=!0,panOnDrag:u=!0,defaultViewport:d,translateExtent:f,minZoom:m,maxZoom:p,zoomActivationKeyCode:h,preventScrolling:y=!0,children:g,noWheelClassName:w,noPanClassName:b,onViewportChange:E,isControlledViewport:v,paneClickDistance:N,selectionOnDrag:_}){let A=He(),P=(0,j.useRef)(null),{userSelectionActive:D,lib:V,connectionInProgress:ne}=Me(Tx,ze),K=ei(h),te=(0,j.useRef)();Cx(P);let Z=(0,j.useCallback)(I=>{E?.({x:I[0],y:I[1],zoom:I[2]}),v||A.setState({transform:I})},[E,v]);return(0,j.useEffect)(()=>{if(P.current){te.current=of({domNode:P.current,minZoom:m,maxZoom:p,translateExtent:f,viewport:d,onDraggingChange:z=>A.setState(W=>W.paneDragging===z?W:{paneDragging:z}),onPanZoomStart:(z,W)=>{let{onViewportChangeStart:Y,onMoveStart:ie}=A.getState();ie?.(z,W),Y?.(W)},onPanZoom:(z,W)=>{let{onViewportChange:Y,onMove:ie}=A.getState();ie?.(z,W),Y?.(W)},onPanZoomEnd:(z,W)=>{let{onViewportChangeEnd:Y,onMoveEnd:ie}=A.getState();ie?.(z,W),Y?.(W)}});let{x:I,y:R,zoom:H}=te.current.getViewport();return A.setState({panZoom:te.current,transform:[I,R,H],domNode:P.current.closest(".react-flow")}),()=>{te.current?.destroy()}}},[]),(0,j.useEffect)(()=>{te.current?.update({onPaneContextMenu:e,zoomOnScroll:n,zoomOnPinch:t,panOnScroll:o,panActivationKeyPressed:r,panOnScrollSpeed:i,panOnScrollMode:a,zoomOnDoubleClick:l,panOnDrag:u,zoomActivationKeyPressed:K,preventScrolling:y,noPanClassName:b,userSelectionActive:D,noWheelClassName:w,lib:V,onTransformChange:Z,connectionInProgress:ne,selectionOnDrag:_,paneClickDistance:N})},[e,n,t,o,r,i,a,l,u,K,y,b,D,w,V,Z,ne,_,N]),(0,q.jsx)("div",{className:"react-flow__renderer",ref:P,style:ua,children:g})}var Ax=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function Ox(){let{userSelectionActive:e,userSelectionRect:n}=Me(Ax,ze);return e&&n?(0,q.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:n.width,height:n.height,transform:`translate(${n.x}px, ${n.y}px)`}}):null}var Cc=(e,n)=>t=>{t.target===n.current&&e?.(t)},Mx=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function Dx({isSelecting:e,selectionKeyPressed:n,selectionMode:t=Xn.Full,panOnDrag:o,autoPanOnSelection:r,paneClickDistance:i,selectionOnDrag:a,onSelectionStart:l,onSelectionEnd:u,onPaneClick:d,onPaneContextMenu:f,onPaneScroll:m,onPaneMouseEnter:p,onPaneMouseMove:h,onPaneMouseLeave:y,children:g}){let w=(0,j.useRef)(0),b=He(),{userSelectionActive:E,elementsSelectable:v,dragging:N,panBy:_,autoPanSpeed:A}=Me(Mx,ze),P=v&&(e||E),D=(0,j.useRef)(null),V=(0,j.useRef)(),ne=(0,j.useRef)(new Set),K=(0,j.useRef)(new Set),te=(0,j.useRef)(!1),Z=(0,j.useRef)(!1),I=(0,j.useRef)({x:0,y:0}),R=(0,j.useRef)(!1),H=Q=>{if(Z.current||te.current||b.getState().connection.inProgress){Z.current=!1,te.current=!1;return}let{connectionClickStartHandle:ae,connection:ye,onClickConnectEnd:xe,resetSelectedElements:pe}=b.getState();if(ae){let ce=structuredClone(ye);delete ce.inProgress,ce.toPosition=ce.toHandle?ce.toHandle.position:null,xe?.(Q.nativeEvent,ce),b.setState({connectionClickStartHandle:null})}d?.(Q),pe(),b.setState({nodesSelectionActive:!1})},z=Q=>{if(Array.isArray(o)&&o?.includes(2)){Q.preventDefault();return}f?.(Q)},W=m?Q=>m(Q):void 0,Y=Q=>{Z.current&&(Q.stopPropagation(),Z.current=!1)},ie=Q=>{if(Q.pointerType==="touch"&&o!==!1&&!n)return;let{domNode:ae,transform:ye}=b.getState();if(V.current=ae?.getBoundingClientRect(),!V.current)return;let xe=Q.target===D.current;if(!xe&&!!Q.target.closest(".nokey")||!e||!(a&&xe||n)||Q.button!==0||!Q.isPrimary)return;Q.target?.setPointerCapture?.(Q.pointerId),Z.current=!1;let{x:ve,y:Ne}=Et(Q.nativeEvent,V.current),Ie=Bo({x:ve,y:Ne},ye);b.setState({userSelectionRect:{width:0,height:0,startX:Ie.x,startY:Ie.y,x:ve,y:Ne}}),xe||(Q.stopPropagation(),Q.preventDefault())};function oe(Q,ae){let{userSelectionRect:ye}=b.getState();if(!ye)return;let{transform:xe,nodeLookup:pe,edgeLookup:ce,connectionLookup:ve,triggerNodeChanges:Ne,triggerEdgeChanges:Ie,defaultEdgeOptions:De}=b.getState(),xt={x:ye.startX,y:ye.startY},{x:pt,y:Ye}=Qn(xt,xe),ft={startX:xt.x,startY:xt.y,x:Q<pt?Q:pt,y:ae<Ye?ae:Ye,width:Math.abs(Q-pt),height:Math.abs(ae-Ye)},jt=ne.current,Ut=K.current;ne.current=new Set(qs(pe,ft,xe,t===Xn.Partial,!0).map(ot=>ot.id)),K.current=new Set;let wt=De?.selectable??!0;for(let ot of ne.current){let Ge=ve.get(ot);if(Ge)for(let{edgeId:Qe}of Ge.values()){let Tt=ce.get(Qe);Tt&&(Tt.selectable??wt)&&K.current.add(Qe)}}if(!mc(jt,ne.current)){let ot=qo(pe,ne.current);Ne(ot)}if(!mc(Ut,K.current)){let ot=qo(ce,K.current);Ie(ot)}b.setState({userSelectionRect:ft,userSelectionActive:!0,nodesSelectionActive:!1})}function le(){if(!r||!V.current)return;let[Q,ae]=Ks(I.current,V.current,A);_({x:Q,y:ae}).then(ye=>{if(!Z.current||!ye){w.current=requestAnimationFrame(le);return}let{x:xe,y:pe}=I.current;oe(xe,pe),w.current=requestAnimationFrame(le)})}let Se=()=>{cancelAnimationFrame(w.current),w.current=0,R.current=!1};(0,j.useEffect)(()=>()=>Se(),[]);let de=Q=>{let{userSelectionRect:ae,transform:ye,resetSelectedElements:xe}=b.getState();if(!V.current||!ae)return;let{x:pe,y:ce}=Et(Q.nativeEvent,V.current);I.current={x:pe,y:ce};let ve=Qn({x:ae.startX,y:ae.startY},ye);if(!Z.current){let Ne=n?0:i;if(Math.hypot(pe-ve.x,ce-ve.y)<=Ne)return;xe(),l?.(Q)}Z.current=!0,R.current||(le(),R.current=!0),oe(pe,ce)},ke=Q=>{if(!P){Q.target===D.current&&b.getState().connection.inProgress&&(te.current=!0);return}Q.button===0&&(Q.target?.releasePointerCapture?.(Q.pointerId),!E&&Q.target===D.current&&b.getState().userSelectionRect&&H?.(Q),b.setState({userSelectionActive:!1,userSelectionRect:null}),Z.current&&(u?.(Q),b.setState({nodesSelectionActive:ne.current.size>0})),Se())},Ee=Q=>{Q.target?.releasePointerCapture?.(Q.pointerId),Se()},we=o===!0||Array.isArray(o)&&o.includes(0);return(0,q.jsxs)("div",{className:qe(["react-flow__pane",{draggable:we,dragging:N,selection:e}]),onClick:P?void 0:Cc(H,D),onContextMenu:Cc(z,D),onWheel:Cc(W,D),onPointerEnter:P?void 0:p,onPointerMove:P?de:h,onPointerUp:ke,onPointerCancel:P?Ee:void 0,onPointerDownCapture:P?ie:void 0,onClickCapture:P?Y:void 0,onPointerLeave:y,ref:D,style:ua,children:[g,(0,q.jsx)(Ox,{})]})}function Ic({id:e,store:n,unselect:t=!1,nodeRef:o}){let{addSelectedNodes:r,unselectNodesAndEdges:i,multiSelectionActive:a,nodeLookup:l,onError:u}=n.getState(),d=l.get(e);if(!d){u?.("012",vt.error012(e));return}n.setState({nodesSelectionActive:!1}),d.selected?(t||d.selected&&a)&&(i({nodes:[d],edges:[]}),requestAnimationFrame(()=>o?.current?.blur())):r([e])}function rm({nodeRef:e,disabled:n=!1,noDragClassName:t,handleSelector:o,nodeId:r,isSelectable:i,nodeClickDistance:a}){let l=He(),[u,d]=(0,j.useState)(!1),f=(0,j.useRef)();return(0,j.useEffect)(()=>{if(!n)return f.current=Gp({getStoreItems:()=>l.getState(),onNodeMouseDown:m=>{Ic({id:m,store:l,nodeRef:e})},onDragStart:()=>{d(!0)},onDragStop:()=>{d(!1)}}),()=>{f.current?.destroy(),f.current=void 0}},[n,l,e]),(0,j.useEffect)(()=>{n||!e.current||!f.current||f.current.update({noDragClassName:t,handleSelector:o,domNode:e.current,isSelectable:i,nodeId:r,nodeClickDistance:a})},[t,o,n,i,e,r,a]),u}var Px=e=>n=>n.selected&&(n.draggable||e&&typeof n.draggable>"u");function im(){let e=He();return(0,j.useCallback)(t=>{let{nodeExtent:o,snapToGrid:r,snapGrid:i,nodesDraggable:a,onError:l,updateNodePositions:u,nodeLookup:d,nodeOrigin:f}=e.getState(),m=new Map,p=Px(a),h=r?i[0]:5,y=r?i[1]:5,g=t.direction.x*h*t.factor,w=t.direction.y*y*t.factor;for(let[,b]of d){if(!p(b))continue;let E={x:b.internals.positionAbsolute.x+g,y:b.internals.positionAbsolute.y+w};r&&(E=zo(E,i));let{position:v,positionAbsolute:N}=lc({nodeId:b.id,nextPosition:E,nodeLookup:d,nodeExtent:o,nodeOrigin:f,onError:l});b.position=v,b.internals.positionAbsolute=N,m.set(b.id,b)}u(m)},[])}var Oc=(0,j.createContext)(null),$x=Oc.Provider;Oc.Consumer;var sm=()=>(0,j.useContext)(Oc),Lx=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),am=(0,j.createContext)(null);function Rx({children:e}){let n=Me(Lx,ze);return(0,q.jsx)(am.Provider,{value:n,children:e})}function Hx(){let e=(0,j.useContext)(am);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var Vx={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},Fx=(e,n,t)=>o=>{let{connectionClickStartHandle:r,connectionMode:i,connection:a}=o,{fromHandle:l,toHandle:u,isValid:d}=a;if(!l&&!r)return Vx;let f=u?.nodeId===e&&u?.id===n&&u?.type===t;return{connectingFrom:l?.nodeId===e&&l?.id===n&&l?.type===t,connectingTo:f,clickConnecting:r?.nodeId===e&&r?.id===n&&r?.type===t,isPossibleEndHandle:i===On.Strict?l?.type!==t:e!==l?.nodeId||n!==l?.id,connectionInProcess:!!l,clickConnectionInProcess:!!r,valid:f&&d}};function zx({type:e="source",position:n=me.Top,isValidConnection:t,isConnectable:o=!0,isConnectableStart:r=!0,isConnectableEnd:i=!0,id:a,onConnect:l,children:u,className:d,onMouseDown:f,onTouchStart:m,...p},h){let y=a||null,g=e==="target",w=He(),b=sm(),{connectOnClick:E,noPanClassName:v,rfId:N}=Hx(),{connectingFrom:_,connectingTo:A,clickConnecting:P,isPossibleEndHandle:D,connectionInProcess:V,clickConnectionInProcess:ne,valid:K}=Me(Fx(b,y,e),ze);b||w.getState().onError?.("010",vt.error010());let te=R=>{let{defaultEdgeOptions:H,onConnect:z,hasDefaultEdges:W}=w.getState(),Y={...H,...R};if(W){let{edges:ie,setEdges:oe,onError:le}=w.getState();oe(Ac(Y,ie,{onError:le}))}z?.(Y),l?.(Y)},Z=R=>{if(!b)return;let H=bc(R.nativeEvent);if(r&&(H&&R.button===0||!H)){let z=w.getState();na.onPointerDown(R.nativeEvent,{handleDomNode:R.currentTarget,autoPanOnConnect:z.autoPanOnConnect,connectionMode:z.connectionMode,connectionRadius:z.connectionRadius,domNode:z.domNode,nodeLookup:z.nodeLookup,lib:z.lib,isTarget:g,handleId:y,nodeId:b,flowId:z.rfId,panBy:z.panBy,cancelConnection:z.cancelConnection,onConnectStart:z.onConnectStart,onConnectEnd:(...W)=>w.getState().onConnectEnd?.(...W),updateConnection:z.updateConnection,onConnect:te,isValidConnection:t||((...W)=>w.getState().isValidConnection?.(...W)??!0),getTransform:()=>w.getState().transform,getFromHandle:()=>w.getState().connection.fromHandle,autoPanSpeed:z.autoPanSpeed,dragThreshold:z.connectionDragThreshold})}H?f?.(R):m?.(R)},I=R=>{let{onClickConnectStart:H,onClickConnectEnd:z,connectionClickStartHandle:W,connectionMode:Y,isValidConnection:ie,lib:oe,rfId:le,nodeLookup:Se,connection:de}=w.getState();if(!b||!W&&!r)return;if(!W){H?.(R.nativeEvent,{nodeId:b,handleId:y,handleType:e}),w.setState({connectionClickStartHandle:{nodeId:b,type:e,id:y}});return}let ke=gc(R.target),Ee=t||ie,{connection:we,isValid:Q}=na.isValid(R.nativeEvent,{handle:{nodeId:b,id:y,type:e},connectionMode:Y,fromNodeId:W.nodeId,fromHandleId:W.id||null,fromType:W.type,isValidConnection:Ee,flowId:le,doc:ke,lib:oe,nodeLookup:Se});Q&&we&&te(we);let ae=structuredClone(de);delete ae.inProgress,ae.toPosition=ae.toHandle?ae.toHandle.position:null,z?.(R,ae),w.setState({connectionClickStartHandle:null})};return(0,q.jsx)("div",{"data-handleid":y,"data-nodeid":b,"data-handlepos":n,"data-id":`${N}-${b}-${y}-${e}`,className:qe(["react-flow__handle",`react-flow__handle-${n}`,"nodrag",v,d,{source:!g,target:g,connectable:o,connectablestart:r,connectableend:i,clickconnecting:P,connectingfrom:_,connectingto:A,valid:K,connectionindicator:o&&(!V||D)&&(V||ne?i:r)}]),onMouseDown:Z,onTouchStart:Z,onClick:E?I:void 0,ref:h,...p,children:u})}var Ct=(0,j.memo)(tm(zx));function Bx({data:e,isConnectable:n,sourcePosition:t=me.Bottom}){return(0,q.jsxs)(q.Fragment,{children:[e?.label,(0,q.jsx)(Ct,{type:"source",position:t,isConnectable:n})]})}function jx({data:e,isConnectable:n,targetPosition:t=me.Top,sourcePosition:o=me.Bottom}){return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(Ct,{type:"target",position:t,isConnectable:n}),e?.label,(0,q.jsx)(Ct,{type:"source",position:o,isConnectable:n})]})}function Ux(){return null}function qx({data:e,isConnectable:n,targetPosition:t=me.Top}){return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(Ct,{type:"target",position:t,isConnectable:n}),e?.label]})}var aa={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},$f={input:Bx,default:jx,output:qx,group:Ux};function Kx(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var Wx=e=>{let{width:n,height:t,x:o,y:r}=Vo(e.nodeLookup,{filter:i=>!!i.selected});return{width:Nt(n)?n:null,height:Nt(t)?t:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${o}px,${r}px)`}};function Yx({onSelectionContextMenu:e,noPanClassName:n,disableKeyboardA11y:t}){let o=He(),{width:r,height:i,transformString:a,userSelectionActive:l}=Me(Wx,ze),u=im(),d=(0,j.useRef)(null);(0,j.useEffect)(()=>{t||d.current?.focus({preventScroll:!0})},[t]);let f=!l&&r!==null&&i!==null;if(rm({nodeRef:d,disabled:!f}),!f)return null;let m=e?h=>{let y=o.getState().nodes.filter(g=>g.selected);e(h,y)}:void 0,p=h=>{Object.prototype.hasOwnProperty.call(aa,h.key)&&(h.preventDefault(),u({direction:aa[h.key],factor:h.shiftKey?4:1}))};return(0,q.jsx)("div",{className:qe(["react-flow__nodesselection","react-flow__container",n]),style:{transform:a},children:(0,q.jsx)("div",{ref:d,className:"react-flow__nodesselection-rect",onContextMenu:m,tabIndex:t?void 0:-1,onKeyDown:t?void 0:p,style:{width:r,height:i}})})}var Lf=typeof window<"u"?window:void 0,Gx=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function lm({children:e,onPaneClick:n,onPaneMouseEnter:t,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:a,paneClickDistance:l,deleteKeyCode:u,selectionKeyCode:d,selectionOnDrag:f,selectionMode:m,onSelectionStart:p,onSelectionEnd:h,multiSelectionKeyCode:y,panActivationKeyCode:g,zoomActivationKeyCode:w,elementsSelectable:b,zoomOnScroll:E,zoomOnPinch:v,panOnScroll:N,panOnScrollSpeed:_,panOnScrollMode:A,zoomOnDoubleClick:P,panOnDrag:D,autoPanOnSelection:V,defaultViewport:ne,translateExtent:K,minZoom:te,maxZoom:Z,preventScrolling:I,onSelectionContextMenu:R,noWheelClassName:H,noPanClassName:z,disableKeyboardA11y:W,onViewportChange:Y,isControlledViewport:ie}){let{nodesSelectionActive:oe,userSelectionActive:le}=Me(Gx,ze),Se=ei(d,{target:Lf}),de=ei(g,{target:Lf}),ke=de||D,Ee=de||N,we=f&&ke!==!0,Q=Se||le||we;return _x({deleteKeyCode:u,multiSelectionKeyCode:y}),(0,q.jsx)(Ix,{onPaneContextMenu:i,elementsSelectable:b,zoomOnScroll:E,zoomOnPinch:v,panOnScroll:Ee,panActivationKeyPressed:de,panOnScrollSpeed:_,panOnScrollMode:A,zoomOnDoubleClick:P,panOnDrag:!Se&&ke,defaultViewport:ne,translateExtent:K,minZoom:te,maxZoom:Z,zoomActivationKeyCode:w,preventScrolling:I,noWheelClassName:H,noPanClassName:z,onViewportChange:Y,isControlledViewport:ie,paneClickDistance:l,selectionOnDrag:we,children:(0,q.jsxs)(Dx,{onSelectionStart:p,onSelectionEnd:h,onPaneClick:n,onPaneMouseEnter:t,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:a,panOnDrag:ke,autoPanOnSelection:V,isSelecting:!!Q,selectionMode:m,selectionKeyPressed:Se,paneClickDistance:l,selectionOnDrag:we,children:[e,oe&&(0,q.jsx)(Yx,{onSelectionContextMenu:R,noPanClassName:z,disableKeyboardA11y:W})]})})}lm.displayName="FlowRenderer";var Jx=(0,j.memo)(lm),Xx=e=>n=>e?qs(n.nodeLookup,{x:0,y:0,width:n.width,height:n.height},n.transform,!0).map(t=>t.id):Array.from(n.nodeLookup.keys());function Zx(e){return Me((0,j.useCallback)(Xx(e),[e]),ze)}var Qx=e=>e.updateNodeInternals;function ek(){let e=Me(Qx),[n]=(0,j.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(t=>{let o=new Map;t.forEach(r=>{let i=r.target.getAttribute("data-id");o.set(i,{id:i,nodeElement:r.target,force:!0})}),e(o)}));return(0,j.useEffect)(()=>()=>{n?.disconnect()},[n]),n}function tk({node:e,nodeType:n,hasDimensions:t,resizeObserver:o}){let r=He(),i=(0,j.useRef)(null),a=(0,j.useRef)(null),l=(0,j.useRef)(e.sourcePosition),u=(0,j.useRef)(e.targetPosition),d=(0,j.useRef)(n),f=t&&!!e.internals.handleBounds;return(0,j.useEffect)(()=>{i.current&&!e.hidden&&(!f||a.current!==i.current)&&(a.current&&o?.unobserve(a.current),o?.observe(i.current),a.current=i.current)},[f,e.hidden]),(0,j.useEffect)(()=>()=>{a.current&&(o?.unobserve(a.current),a.current=null)},[]),(0,j.useEffect)(()=>{if(i.current){let m=d.current!==n,p=l.current!==e.sourcePosition,h=u.current!==e.targetPosition;(m||p||h)&&(d.current=n,l.current=e.sourcePosition,u.current=e.targetPosition,r.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:i.current,force:!0}]])))}},[e.id,n,e.sourcePosition,e.targetPosition]),i}function nk({id:e,onClick:n,onMouseEnter:t,onMouseMove:o,onMouseLeave:r,onContextMenu:i,onDoubleClick:a,nodesDraggable:l,elementsSelectable:u,nodesConnectable:d,nodesFocusable:f,resizeObserver:m,noDragClassName:p,noPanClassName:h,disableKeyboardA11y:y,rfId:g,nodeTypes:w,nodeClickDistance:b,onError:E}){let{node:v,internals:N,isParent:_}=Me(Q=>{let ae=Q.nodeLookup.get(e),ye=Q.parentLookup.has(e);return{node:ae,internals:ae.internals,isParent:ye}},ze),A=v.type||"default",P=w?.[A]||$f[A];P===void 0&&(E?.("003",vt.error003(A)),A="default",P=w?.default||$f.default);let D=!!(v.draggable||l&&typeof v.draggable>"u"),V=!!(v.selectable||u&&typeof v.selectable>"u"),ne=!!(v.connectable||d&&typeof v.connectable>"u"),K=!!(v.focusable||f&&typeof v.focusable>"u"),te=He(),Z=pc(v),I=tk({node:v,nodeType:A,hasDimensions:Z,resizeObserver:m}),R=rm({nodeRef:I,disabled:v.hidden||!D,noDragClassName:p,handleSelector:v.dragHandle,nodeId:e,isSelectable:V,nodeClickDistance:b}),H=im();if(v.hidden)return null;let z=_t(v),W=Kx(v),Y=V||D||n||t||o||r,ie=t?Q=>t(Q,{...N.userNode}):void 0,oe=o?Q=>o(Q,{...N.userNode}):void 0,le=r?Q=>r(Q,{...N.userNode}):void 0,Se=i?Q=>i(Q,{...N.userNode}):void 0,de=a?Q=>a(Q,{...N.userNode}):void 0,ke=Q=>{let{selectNodesOnDrag:ae,nodeDragThreshold:ye}=te.getState();V&&(!ae||!D||ye>0)&&Ic({id:e,store:te,nodeRef:I}),n&&n(Q,{...N.userNode})},Ee=Q=>{if(!(wc(Q.nativeEvent)||y)){if(nc.includes(Q.key)&&V){let ae=Q.key==="Escape";Ic({id:e,store:te,unselect:ae,nodeRef:I})}else if(D&&v.selected&&Object.prototype.hasOwnProperty.call(aa,Q.key)){Q.preventDefault();let{ariaLabelConfig:ae}=te.getState();te.setState({ariaLiveMessage:ae["node.a11yDescription.ariaLiveMessage"]({direction:Q.key.replace("Arrow","").toLowerCase(),x:~~N.positionAbsolute.x,y:~~N.positionAbsolute.y})}),H({direction:aa[Q.key],factor:Q.shiftKey?4:1})}}},we=()=>{if(y||!I.current?.matches(":focus-visible"))return;let{transform:Q,width:ae,height:ye,autoPanOnNodeFocus:xe,setCenter:pe}=te.getState();if(!xe)return;qs(new Map([[e,v]]),{x:0,y:0,width:ae,height:ye},Q,!0).length>0||pe(v.position.x+z.width/2,v.position.y+z.height/2,{zoom:Q[2]})};return(0,q.jsx)("div",{className:qe(["react-flow__node",`react-flow__node-${A}`,{[h]:D},v.className,{selected:v.selected,selectable:V,parent:_,draggable:D,dragging:R}]),ref:I,style:{zIndex:N.z,transform:`translate(${N.positionAbsolute.x}px,${N.positionAbsolute.y}px)`,pointerEvents:Y?"all":"none",visibility:Z?"visible":"hidden",...v.style,...W},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:ie,onMouseMove:oe,onMouseLeave:le,onContextMenu:Se,onClick:ke,onDoubleClick:de,onKeyDown:K?Ee:void 0,tabIndex:K?0:void 0,onFocus:K?we:void 0,role:v.ariaRole??(K?"group":void 0),"aria-roledescription":"node","aria-describedby":y?void 0:`${Gf}-${g}`,"aria-label":v.ariaLabel,...v.domAttributes,children:(0,q.jsx)($x,{value:e,children:(0,q.jsx)(P,{id:e,data:v.data,type:A,positionAbsoluteX:N.positionAbsolute.x,positionAbsoluteY:N.positionAbsolute.y,selected:v.selected??!1,selectable:V,draggable:D,deletable:v.deletable??!0,isConnectable:ne,sourcePosition:v.sourcePosition,targetPosition:v.targetPosition,dragging:R,dragHandle:v.dragHandle,zIndex:N.z,parentId:v.parentId,...z})})})}var ok=(0,j.memo)(nk),rk=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function cm(e){let{nodesConnectable:n,nodesFocusable:t,elementsSelectable:o,onError:r}=Me(rk,ze),i=Zx(e.onlyRenderVisibleElements),a=ek();return(0,q.jsx)("div",{className:"react-flow__nodes",style:ua,children:i.map(l=>(0,q.jsx)(ok,{id:l,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:a,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:n,nodesFocusable:t,elementsSelectable:o,nodeClickDistance:e.nodeClickDistance,onError:r},l))})}cm.displayName="NodeRenderer";var ik=(0,j.memo)(cm);function sk(e){return Me((0,j.useCallback)(t=>{if(!e)return t.edges.map(r=>r.id);let o=[];if(t.width&&t.height)for(let r of t.edges){let i=t.nodeLookup.get(r.source),a=t.nodeLookup.get(r.target);i&&a&&Vp({sourceNode:i,targetNode:a,width:t.width,height:t.height,transform:t.transform})&&o.push(r.id)}return o},[e]),ze)}var ak=({color:e="none",strokeWidth:n=1})=>{let t={strokeWidth:n,...e&&{stroke:e}};return(0,q.jsx)("polyline",{className:"arrow",style:t,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},lk=({color:e="none",strokeWidth:n=1})=>{let t={strokeWidth:n,...e&&{stroke:e,fill:e}};return(0,q.jsx)("polyline",{className:"arrowclosed",style:t,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},Rf={[Lo.Arrow]:ak,[Lo.ArrowClosed]:lk};function ck(e){let n=He();return(0,j.useMemo)(()=>Object.prototype.hasOwnProperty.call(Rf,e)?Rf[e]:(n.getState().onError?.("009",vt.error009(e)),null),[e])}var uk=({id:e,type:n,color:t,width:o=12.5,height:r=12.5,markerUnits:i="strokeWidth",strokeWidth:a,orient:l="auto-start-reverse"})=>{let u=ck(n);return u?(0,q.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${o}`,markerHeight:`${r}`,viewBox:"-10 -10 20 20",markerUnits:i,orient:l,refX:"0",refY:"0",children:(0,q.jsx)(u,{color:t,strokeWidth:a})}):null},um=({defaultColor:e,rfId:n})=>{let t=Me(i=>i.edges),o=Me(i=>i.defaultEdgeOptions),r=(0,j.useMemo)(()=>Bp(t,{id:n,defaultColor:e,defaultMarkerStart:o?.markerStart,defaultMarkerEnd:o?.markerEnd}),[t,o,n,e]);return r.length?(0,q.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,q.jsx)("defs",{children:r.map(i=>(0,q.jsx)(uk,{id:i.id,type:i.type,color:i.color,width:i.width,height:i.height,markerUnits:i.markerUnits,strokeWidth:i.strokeWidth,orient:i.orient},i.id))})}):null};um.displayName="MarkerDefinitions";var dk=(0,j.memo)(um);function dm({x:e,y:n,label:t,labelStyle:o,labelShowBg:r=!0,labelBgStyle:i,labelBgPadding:a=[2,4],labelBgBorderRadius:l=2,children:u,className:d,...f}){let[m,p]=(0,j.useState)({x:1,y:0,width:0,height:0}),h=qe(["react-flow__edge-textwrapper",d]),y=(0,j.useRef)(null);return(0,j.useEffect)(()=>{if(y.current){let g=y.current.getBBox();p({x:g.x,y:g.y,width:g.width,height:g.height})}},[t]),t?(0,q.jsxs)("g",{transform:`translate(${e-m.width/2} ${n-m.height/2})`,className:h,visibility:m.width?"visible":"hidden",...f,children:[r&&(0,q.jsx)("rect",{width:m.width+2*a[0],x:-a[0],y:-a[1],height:m.height+2*a[1],className:"react-flow__edge-textbg",style:i,rx:l,ry:l}),(0,q.jsx)("text",{className:"react-flow__edge-text",y:m.height/2,dy:"0.3em",ref:y,style:o,children:t}),u]}):null}dm.displayName="EdgeText";var pk=(0,j.memo)(dm);function da({path:e,labelX:n,labelY:t,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:a,labelBgPadding:l,labelBgBorderRadius:u,interactionWidth:d=20,...f}){return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("path",{...f,d:e,fill:"none",className:qe(["react-flow__edge-path",f.className])}),d?(0,q.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:d,className:"react-flow__edge-interaction"}):null,o&&Nt(n)&&Nt(t)?(0,q.jsx)(pk,{x:n,y:t,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:a,labelBgPadding:l,labelBgBorderRadius:u}):null]})}function Hf({pos:e,x1:n,y1:t,x2:o,y2:r}){return e===me.Left||e===me.Right?[.5*(n+o),t]:[n,.5*(t+r)]}function pm({sourceX:e,sourceY:n,sourcePosition:t=me.Bottom,targetX:o,targetY:r,targetPosition:i=me.Top}){let[a,l]=Hf({pos:t,x1:e,y1:n,x2:o,y2:r}),[u,d]=Hf({pos:i,x1:o,y1:r,x2:e,y2:n}),[f,m,p,h]=Js({sourceX:e,sourceY:n,targetX:o,targetY:r,sourceControlX:a,sourceControlY:l,targetControlX:u,targetControlY:d});return[`M${e},${n} C${a},${l} ${u},${d} ${o},${r}`,f,m,p,h]}function fm(e){return(0,j.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,sourcePosition:a,targetPosition:l,label:u,labelStyle:d,labelShowBg:f,labelBgStyle:m,labelBgPadding:p,labelBgBorderRadius:h,style:y,markerEnd:g,markerStart:w,interactionWidth:b})=>{let[E,v,N]=pm({sourceX:t,sourceY:o,sourcePosition:a,targetX:r,targetY:i,targetPosition:l}),_=e.isInternal?void 0:n;return(0,q.jsx)(da,{id:_,path:E,labelX:v,labelY:N,label:u,labelStyle:d,labelShowBg:f,labelBgStyle:m,labelBgPadding:p,labelBgBorderRadius:h,style:y,markerEnd:g,markerStart:w,interactionWidth:b})})}var fk=fm({isInternal:!1}),mm=fm({isInternal:!0});fk.displayName="SimpleBezierEdge";mm.displayName="SimpleBezierEdgeInternal";function hm(e){return(0,j.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,label:a,labelStyle:l,labelShowBg:u,labelBgStyle:d,labelBgPadding:f,labelBgBorderRadius:m,style:p,sourcePosition:h=me.Bottom,targetPosition:y=me.Top,markerEnd:g,markerStart:w,pathOptions:b,interactionWidth:E})=>{let[v,N,_]=Qr({sourceX:t,sourceY:o,sourcePosition:h,targetX:r,targetY:i,targetPosition:y,borderRadius:b?.borderRadius,offset:b?.offset,stepPosition:b?.stepPosition}),A=e.isInternal?void 0:n;return(0,q.jsx)(da,{id:A,path:v,labelX:N,labelY:_,label:a,labelStyle:l,labelShowBg:u,labelBgStyle:d,labelBgPadding:f,labelBgBorderRadius:m,style:p,markerEnd:g,markerStart:w,interactionWidth:E})})}var gm=hm({isInternal:!1}),wm=hm({isInternal:!0});gm.displayName="SmoothStepEdge";wm.displayName="SmoothStepEdgeInternal";function bm(e){return(0,j.memo)(({id:n,...t})=>{let o=e.isInternal?void 0:n;return(0,q.jsx)(gm,{...t,id:o,pathOptions:(0,j.useMemo)(()=>({borderRadius:0,offset:t.pathOptions?.offset}),[t.pathOptions?.offset])})})}var mk=bm({isInternal:!1}),ym=bm({isInternal:!0});mk.displayName="StepEdge";ym.displayName="StepEdgeInternal";function vm(e){return(0,j.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,label:a,labelStyle:l,labelShowBg:u,labelBgStyle:d,labelBgPadding:f,labelBgBorderRadius:m,style:p,markerEnd:h,markerStart:y,interactionWidth:g})=>{let[w,b,E]=Zs({sourceX:t,sourceY:o,targetX:r,targetY:i}),v=e.isInternal?void 0:n;return(0,q.jsx)(da,{id:v,path:w,labelX:b,labelY:E,label:a,labelStyle:l,labelShowBg:u,labelBgStyle:d,labelBgPadding:f,labelBgBorderRadius:m,style:p,markerEnd:h,markerStart:y,interactionWidth:g})})}var hk=vm({isInternal:!1}),xm=vm({isInternal:!0});hk.displayName="StraightEdge";xm.displayName="StraightEdgeInternal";function km(e){return(0,j.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,sourcePosition:a=me.Bottom,targetPosition:l=me.Top,label:u,labelStyle:d,labelShowBg:f,labelBgStyle:m,labelBgPadding:p,labelBgBorderRadius:h,style:y,markerEnd:g,markerStart:w,pathOptions:b,interactionWidth:E})=>{let[v,N,_]=Xs({sourceX:t,sourceY:o,sourcePosition:a,targetX:r,targetY:i,targetPosition:l,curvature:b?.curvature}),A=e.isInternal?void 0:n;return(0,q.jsx)(da,{id:A,path:v,labelX:N,labelY:_,label:u,labelStyle:d,labelShowBg:f,labelBgStyle:m,labelBgPadding:p,labelBgBorderRadius:h,style:y,markerEnd:g,markerStart:w,interactionWidth:E})})}var gk=km({isInternal:!1}),Sm=km({isInternal:!0});gk.displayName="BezierEdge";Sm.displayName="BezierEdgeInternal";var Vf={default:Sm,straight:xm,step:ym,smoothstep:wm,simplebezier:mm},Ff={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},wk=(e,n,t)=>t===me.Left?e-n:t===me.Right?e+n:e,bk=(e,n,t)=>t===me.Top?e-n:t===me.Bottom?e+n:e,zf="react-flow__edgeupdater";function Bf({position:e,centerX:n,centerY:t,radius:o=10,onMouseDown:r,onMouseEnter:i,onMouseOut:a,type:l}){return(0,q.jsx)("circle",{onMouseDown:r,onMouseEnter:i,onMouseOut:a,className:qe([zf,`${zf}-${l}`]),cx:wk(n,o,e),cy:bk(t,o,e),r:o,stroke:"transparent",fill:"transparent"})}function yk({isReconnectable:e,reconnectRadius:n,edge:t,sourceX:o,sourceY:r,targetX:i,targetY:a,sourcePosition:l,targetPosition:u,onReconnect:d,onReconnectStart:f,onReconnectEnd:m,setReconnecting:p,setUpdateHover:h}){let y=He(),g=(N,_)=>{if(N.button!==0)return;let{autoPanOnConnect:A,domNode:P,connectionMode:D,connectionRadius:V,lib:ne,onConnectStart:K,cancelConnection:te,nodeLookup:Z,rfId:I,panBy:R,updateConnection:H}=y.getState(),z=_.type==="target",W=(oe,le)=>{p(!1),m?.(oe,t,_.type,le)},Y=oe=>d?.(t,oe),ie=(oe,le)=>{p(!0),f?.(N,t,_.type),K?.(oe,le)};na.onPointerDown(N.nativeEvent,{autoPanOnConnect:A,connectionMode:D,connectionRadius:V,domNode:P,handleId:_.id,nodeId:_.nodeId,nodeLookup:Z,isTarget:z,edgeUpdaterType:_.type,lib:ne,flowId:I,cancelConnection:te,panBy:R,isValidConnection:(...oe)=>y.getState().isValidConnection?.(...oe)??!0,onConnect:Y,onConnectStart:ie,onConnectEnd:(...oe)=>y.getState().onConnectEnd?.(...oe),onReconnectEnd:W,updateConnection:H,getTransform:()=>y.getState().transform,getFromHandle:()=>y.getState().connection.fromHandle,dragThreshold:y.getState().connectionDragThreshold,handleDomNode:N.currentTarget})},w=N=>g(N,{nodeId:t.target,id:t.targetHandle??null,type:"target"}),b=N=>g(N,{nodeId:t.source,id:t.sourceHandle??null,type:"source"}),E=()=>h(!0),v=()=>h(!1);return(0,q.jsxs)(q.Fragment,{children:[(e===!0||e==="source")&&(0,q.jsx)(Bf,{position:l,centerX:o,centerY:r,radius:n,onMouseDown:w,onMouseEnter:E,onMouseOut:v,type:"source"}),(e===!0||e==="target")&&(0,q.jsx)(Bf,{position:u,centerX:i,centerY:a,radius:n,onMouseDown:b,onMouseEnter:E,onMouseOut:v,type:"target"})]})}function vk({id:e,edgesFocusable:n,edgesReconnectable:t,elementsSelectable:o,onClick:r,onDoubleClick:i,onContextMenu:a,onMouseEnter:l,onMouseMove:u,onMouseLeave:d,reconnectRadius:f,onReconnect:m,onReconnectStart:p,onReconnectEnd:h,rfId:y,edgeTypes:g,noPanClassName:w,onError:b,disableKeyboardA11y:E}){let v=Me(pe=>pe.edgeLookup.get(e)),N=Me(pe=>pe.defaultEdgeOptions);v=N?{...N,...v}:v;let _=v.type||"default",A=g?.[_]||Vf[_];A===void 0&&(b?.("011",vt.error011(_)),_="default",A=g?.default||Vf.default);let P=!!(v.focusable||n&&typeof v.focusable>"u"),D=typeof m<"u"&&(v.reconnectable||t&&typeof v.reconnectable>"u"),V=!!(v.selectable||o&&typeof v.selectable>"u"),ne=(0,j.useRef)(null),[K,te]=(0,j.useState)(!1),[Z,I]=(0,j.useState)(!1),R=He(),{zIndex:H=v.zIndex,sourceX:z,sourceY:W,targetX:Y,targetY:ie,sourcePosition:oe,targetPosition:le}=Me((0,j.useCallback)(pe=>{let ce=pe.nodeLookup.get(v.source),ve=pe.nodeLookup.get(v.target);if(!ce||!ve)return Ff;let Ne=zp({id:e,sourceNode:ce,targetNode:ve,sourceHandle:v.sourceHandle||null,targetHandle:v.targetHandle||null,connectionMode:pe.connectionMode,onError:b}),Ie=Hp({selected:v.selected,zIndex:v.zIndex,sourceNode:ce,targetNode:ve,elevateOnSelect:pe.elevateEdgesOnSelect,zIndexMode:pe.zIndexMode});return{...Ne||Ff,zIndex:Ie}},[v.source,v.target,v.sourceHandle,v.targetHandle,v.selected,v.zIndex,b]),ze),Se=(0,j.useMemo)(()=>v.markerStart?`url('#${Qs(v.markerStart,y)}')`:void 0,[v.markerStart,y]),de=(0,j.useMemo)(()=>v.markerEnd?`url('#${Qs(v.markerEnd,y)}')`:void 0,[v.markerEnd,y]);if(v.hidden||z===null||W===null||Y===null||ie===null)return null;let ke=pe=>{let{addSelectedEdges:ce,unselectNodesAndEdges:ve,multiSelectionActive:Ne}=R.getState();V&&(R.setState({nodesSelectionActive:!1}),v.selected&&Ne?(ve({nodes:[],edges:[v]}),ne.current?.blur()):ce([e])),r&&r(pe,v)},Ee=i?pe=>{i(pe,{...v})}:void 0,we=a?pe=>{a(pe,{...v})}:void 0,Q=l?pe=>{l(pe,{...v})}:void 0,ae=u?pe=>{u(pe,{...v})}:void 0,ye=d?pe=>{d(pe,{...v})}:void 0,xe=pe=>{if(!E&&nc.includes(pe.key)&&V){let{unselectNodesAndEdges:ce,addSelectedEdges:ve}=R.getState();pe.key==="Escape"?(ne.current?.blur(),ce({edges:[v]})):ve([e])}};return(0,q.jsx)("svg",{style:{zIndex:H},children:(0,q.jsxs)("g",{className:qe(["react-flow__edge",`react-flow__edge-${_}`,v.className,w,{selected:v.selected,animated:v.animated,inactive:!V&&!r,updating:K,selectable:V}]),onClick:ke,onDoubleClick:Ee,onContextMenu:we,onMouseEnter:Q,onMouseMove:ae,onMouseLeave:ye,onKeyDown:P?xe:void 0,tabIndex:P?0:void 0,role:v.ariaRole??(P?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":v.ariaLabel===null?void 0:v.ariaLabel||`Edge from ${v.source} to ${v.target}`,"aria-describedby":P?`${Jf}-${y}`:void 0,ref:ne,...v.domAttributes,children:[!Z&&(0,q.jsx)(A,{id:e,source:v.source,target:v.target,type:v.type,selected:v.selected,animated:v.animated,selectable:V,deletable:v.deletable??!0,label:v.label,labelStyle:v.labelStyle,labelShowBg:v.labelShowBg,labelBgStyle:v.labelBgStyle,labelBgPadding:v.labelBgPadding,labelBgBorderRadius:v.labelBgBorderRadius,sourceX:z,sourceY:W,targetX:Y,targetY:ie,sourcePosition:oe,targetPosition:le,data:v.data,style:v.style,sourceHandleId:v.sourceHandle,targetHandleId:v.targetHandle,markerStart:Se,markerEnd:de,pathOptions:"pathOptions"in v?v.pathOptions:void 0,interactionWidth:v.interactionWidth}),D&&(0,q.jsx)(yk,{edge:v,isReconnectable:D,reconnectRadius:f,onReconnect:m,onReconnectStart:p,onReconnectEnd:h,sourceX:z,sourceY:W,targetX:Y,targetY:ie,sourcePosition:oe,targetPosition:le,setUpdateHover:te,setReconnecting:I})]})})}var xk=(0,j.memo)(vk),kk=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function Nm({defaultMarkerColor:e,onlyRenderVisibleElements:n,rfId:t,edgeTypes:o,noPanClassName:r,onReconnect:i,onEdgeContextMenu:a,onEdgeMouseEnter:l,onEdgeMouseMove:u,onEdgeMouseLeave:d,onEdgeClick:f,reconnectRadius:m,onEdgeDoubleClick:p,onReconnectStart:h,onReconnectEnd:y,disableKeyboardA11y:g}){let{edgesFocusable:w,edgesReconnectable:b,elementsSelectable:E,onError:v}=Me(kk,ze),N=sk(n);return(0,q.jsxs)("div",{className:"react-flow__edges",children:[(0,q.jsx)(dk,{defaultColor:e,rfId:t}),N.map(_=>(0,q.jsx)(xk,{id:_,edgesFocusable:w,edgesReconnectable:b,elementsSelectable:E,noPanClassName:r,onReconnect:i,onContextMenu:a,onMouseEnter:l,onMouseMove:u,onMouseLeave:d,onClick:f,reconnectRadius:m,onDoubleClick:p,onReconnectStart:h,onReconnectEnd:y,rfId:t,onError:v,edgeTypes:o,disableKeyboardA11y:g},_))]})}Nm.displayName="EdgeRenderer";var Sk=(0,j.memo)(Nm),jf=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function Nk({children:e}){let n=He(),t=(0,j.useRef)(null),[o]=(0,j.useState)(()=>n.getState().transform);return nm(()=>{let r=null,i=()=>{let a=n.getState().transform;r&&a[0]===r[0]&&a[1]===r[1]&&a[2]===r[2]||(r=a,t.current&&(t.current.style.transform=jf(a)))};return i(),n.subscribe(i)},[n]),(0,q.jsx)("div",{ref:t,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:jf(o)},children:e})}function Ek(e){let n=ti(),t=(0,j.useRef)(!1);(0,j.useEffect)(()=>{!t.current&&n.viewportInitialized&&e&&(setTimeout(()=>e(n),1),t.current=!0)},[e,n.viewportInitialized])}var _k=e=>e.panZoom?.syncViewport;function Ck(e){let n=Me(_k),t=He();return(0,j.useEffect)(()=>{e&&(n?.(e),t.setState({transform:[e.x,e.y,e.zoom]}))},[e,n]),null}function Uf(e){return e.connection.inProgress?{...e.connection,to:Bo(e.connection.to,e.transform)}:{...e.connection}}function Tk(e){return e?t=>{let o=Uf(t);return e(o)}:Uf}function Ik(e){let n=Tk(e);return Me(n,ze)}var Ak=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function Ok({containerStyle:e,style:n,type:t,component:o}){let{nodesConnectable:r,width:i,height:a,isValid:l,inProgress:u}=Me(Ak,ze);return!(i&&r&&u)?null:(0,q.jsx)("svg",{style:e,width:i,height:a,className:"react-flow__connectionline react-flow__container",children:(0,q.jsx)("g",{className:qe(["react-flow__connection",hc(l)]),children:(0,q.jsx)(Em,{style:n,type:t,CustomComponent:o,isValid:l})})})}var Em=({style:e,type:n=on.Bezier,CustomComponent:t,isValid:o})=>{let{inProgress:r,from:i,fromNode:a,fromHandle:l,fromPosition:u,to:d,toNode:f,toHandle:m,toPosition:p,pointer:h}=Ik();if(!r)return;if(t)return(0,q.jsx)(t,{connectionLineType:n,connectionLineStyle:e,fromNode:a,fromHandle:l,fromX:i.x,fromY:i.y,toX:d.x,toY:d.y,fromPosition:u,toPosition:p,connectionStatus:hc(o),toNode:f,toHandle:m,pointer:h});let y="",g={sourceX:i.x,sourceY:i.y,sourcePosition:u,targetX:d.x,targetY:d.y,targetPosition:p};switch(n){case on.Bezier:[y]=Xs(g);break;case on.SimpleBezier:[y]=pm(g);break;case on.Step:[y]=Qr({...g,borderRadius:0});break;case on.SmoothStep:[y]=Qr(g);break;default:[y]=Zs(g)}return(0,q.jsx)("path",{d:y,fill:"none",className:"react-flow__connection-path",style:e})};Em.displayName="ConnectionLine";var Mk={};function qf(e=Mk){let n=(0,j.useRef)(e),t=He();(0,j.useEffect)(()=>{},[e])}function Dk(){let e=He(),n=(0,j.useRef)(!1);(0,j.useEffect)(()=>{},[])}function _m({nodeTypes:e,edgeTypes:n,onInit:t,onNodeClick:o,onEdgeClick:r,onNodeDoubleClick:i,onEdgeDoubleClick:a,onNodeMouseEnter:l,onNodeMouseMove:u,onNodeMouseLeave:d,onNodeContextMenu:f,onSelectionContextMenu:m,onSelectionStart:p,onSelectionEnd:h,connectionLineType:y,connectionLineStyle:g,connectionLineComponent:w,connectionLineContainerStyle:b,selectionKeyCode:E,selectionOnDrag:v,selectionMode:N,multiSelectionKeyCode:_,panActivationKeyCode:A,zoomActivationKeyCode:P,deleteKeyCode:D,onlyRenderVisibleElements:V,elementsSelectable:ne,defaultViewport:K,translateExtent:te,minZoom:Z,maxZoom:I,preventScrolling:R,defaultMarkerColor:H,zoomOnScroll:z,zoomOnPinch:W,panOnScroll:Y,panOnScrollSpeed:ie,panOnScrollMode:oe,zoomOnDoubleClick:le,panOnDrag:Se,autoPanOnSelection:de,onPaneClick:ke,onPaneMouseEnter:Ee,onPaneMouseMove:we,onPaneMouseLeave:Q,onPaneScroll:ae,onPaneContextMenu:ye,paneClickDistance:xe,nodeClickDistance:pe,onEdgeContextMenu:ce,onEdgeMouseEnter:ve,onEdgeMouseMove:Ne,onEdgeMouseLeave:Ie,reconnectRadius:De,onReconnect:xt,onReconnectStart:pt,onReconnectEnd:Ye,noDragClassName:ft,noWheelClassName:jt,noPanClassName:Ut,disableKeyboardA11y:wt,nodeExtent:ot,rfId:Ge,viewport:Qe,onViewportChange:Tt,nodesDraggable:oo}){return qf(e),qf(n),Dk(),Ek(t),Ck(Qe),(0,q.jsx)(Jx,{onPaneClick:ke,onPaneMouseEnter:Ee,onPaneMouseMove:we,onPaneMouseLeave:Q,onPaneContextMenu:ye,onPaneScroll:ae,paneClickDistance:xe,deleteKeyCode:D,selectionKeyCode:E,selectionOnDrag:v,selectionMode:N,onSelectionStart:p,onSelectionEnd:h,multiSelectionKeyCode:_,panActivationKeyCode:A,zoomActivationKeyCode:P,elementsSelectable:ne,zoomOnScroll:z,zoomOnPinch:W,zoomOnDoubleClick:le,panOnScroll:Y,panOnScrollSpeed:ie,panOnScrollMode:oe,panOnDrag:Se,autoPanOnSelection:de,defaultViewport:K,translateExtent:te,minZoom:Z,maxZoom:I,onSelectionContextMenu:m,preventScrolling:R,noDragClassName:ft,noWheelClassName:jt,noPanClassName:Ut,disableKeyboardA11y:wt,onViewportChange:Tt,isControlledViewport:!!Qe,children:(0,q.jsxs)(Nk,{children:[(0,q.jsx)(Sk,{edgeTypes:n,onEdgeClick:r,onEdgeDoubleClick:a,onReconnect:xt,onReconnectStart:pt,onReconnectEnd:Ye,onlyRenderVisibleElements:V,onEdgeContextMenu:ce,onEdgeMouseEnter:ve,onEdgeMouseMove:Ne,onEdgeMouseLeave:Ie,reconnectRadius:De,defaultMarkerColor:H,noPanClassName:Ut,disableKeyboardA11y:wt,rfId:Ge}),(0,q.jsx)(Ok,{style:g,type:y,component:w,containerStyle:b}),(0,q.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,q.jsx)(ik,{nodeTypes:e,onNodeClick:o,onNodeDoubleClick:i,onNodeMouseEnter:l,onNodeMouseMove:u,onNodeMouseLeave:d,onNodeContextMenu:f,nodeClickDistance:pe,onlyRenderVisibleElements:V,noPanClassName:Ut,noDragClassName:ft,disableKeyboardA11y:wt,nodeExtent:ot,rfId:Ge,nodesDraggable:oo}),(0,q.jsx)("div",{className:"react-flow__viewport-portal"})]})})}_m.displayName="GraphView";var Pk=(0,j.memo)(_m),$k=dc("React Flow","https://reactflow.dev/"),Kf=({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,width:r,height:i,fitView:a,fitViewOptions:l,minZoom:u=.5,maxZoom:d=2,nodeOrigin:f,nodeExtent:m,zIndexMode:p="basic"}={})=>{let h=new Map,y=new Map,g=new Map,w=new Map,b=o??n??[],E=t??e??[],v=f??[0,0],N=m??Ho;Nc(g,w,b);let{nodesInitialized:_}=ea(E,h,y,{nodeOrigin:v,nodeExtent:N,zIndexMode:p}),A=[0,0,1];if(a&&r&&i){let P=Vo(h,{filter:K=>!!((K.width||K.initialWidth)&&(K.height||K.initialHeight))}),{x:D,y:V,zoom:ne}=Zr(P,r,i,u,d,l?.padding??.1);A=[D,V,ne]}return{rfId:"1",width:r??0,height:i??0,transform:A,nodes:E,nodesInitialized:_,nodeLookup:h,parentLookup:y,edges:b,edgeLookup:w,connectionLookup:g,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:t!==void 0,hasDefaultEdges:o!==void 0,panZoom:null,minZoom:u,maxZoom:d,translateExtent:Ho,nodeExtent:N,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:On.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:v,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:a??!1,fitViewOptions:l,fitViewResolver:null,connection:{...rc},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:$k,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:oc,zIndexMode:p,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},Lk=({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,width:r,height:i,fitView:a,fitViewOptions:l,minZoom:u,maxZoom:d,nodeOrigin:f,nodeExtent:m,zIndexMode:p})=>xf((h,y)=>{async function g(){let{nodeLookup:w,panZoom:b,fitViewOptions:E,fitViewResolver:v,width:N,height:_,minZoom:A,maxZoom:P}=y();b&&(await Mp({nodes:w,width:N,height:_,panZoom:b,minZoom:A,maxZoom:P},E),v?.resolve(!0),h({fitViewResolver:null}))}return{...Kf({nodes:e,edges:n,width:r,height:i,fitView:a,fitViewOptions:l,minZoom:u,maxZoom:d,nodeOrigin:f,nodeExtent:m,defaultNodes:t,defaultEdges:o,zIndexMode:p}),setNodes:w=>{let{nodeLookup:b,parentLookup:E,nodeOrigin:v,nodeExtent:N,elevateNodesOnSelect:_,fitViewQueued:A,zIndexMode:P,nodesSelectionActive:D}=y(),{nodesInitialized:V,hasSelectedNodes:ne}=ea(w,b,E,{nodeOrigin:v,nodeExtent:N,elevateNodesOnSelect:_,checkEquality:!0,zIndexMode:P}),K=D&&ne;A&&V?(g(),h({nodes:w,nodesInitialized:V,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:K})):h({nodes:w,nodesInitialized:V,nodesSelectionActive:K})},setEdges:w=>{let{connectionLookup:b,edgeLookup:E}=y();Nc(b,E,w),h({edges:w})},setDefaultNodesAndEdges:(w,b)=>{if(w){let{setNodes:E}=y();E(w),h({hasDefaultNodes:!0})}if(b){let{setEdges:E}=y();E(b),h({hasDefaultEdges:!0})}},updateNodeInternals:w=>{let{triggerNodeChanges:b,nodeLookup:E,parentLookup:v,domNode:N,nodeOrigin:_,nodeExtent:A,debug:P,fitViewQueued:D,zIndexMode:V}=y(),{changes:ne,updatedInternals:K}=Kp(w,E,v,N,_,A,V);K&&(Up(E,v,{nodeOrigin:_,nodeExtent:A,zIndexMode:V}),D?(g(),h({fitViewQueued:!1,fitViewOptions:void 0})):h({}),ne?.length>0&&(P&&console.log("React Flow: trigger node changes",ne),b?.(ne)))},updateNodePositions:(w,b=!1)=>{let E=[],v=[],{nodeLookup:N,triggerNodeChanges:_,connection:A,updateConnection:P,onNodesChangeMiddlewareMap:D}=y();for(let[V,ne]of w){let K=N.get(V),te=!!(K?.expandParent&&K?.parentId&&ne?.position),Z={id:V,type:"position",position:te?{x:Math.max(0,ne.position.x),y:Math.max(0,ne.position.y)}:ne.position,dragging:b};if(K&&A.inProgress&&A.fromNode.id===K.id){let I=Mn(K,A.fromHandle,me.Left,!0);P({...A,from:I})}te&&K.parentId&&E.push({id:V,parentId:K.parentId,rect:{...ne.internals.positionAbsolute,width:ne.measured.width??0,height:ne.measured.height??0}}),v.push(Z)}if(E.length>0){let{parentLookup:V,nodeOrigin:ne}=y(),K=ta(E,N,V,ne);v.push(...K)}for(let V of D.values())v=V(v);_(v)},triggerNodeChanges:w=>{let{onNodesChange:b,setNodes:E,nodes:v,hasDefaultNodes:N,debug:_}=y();if(w?.length){if(N){let A=Qf(w,v);E(A)}_&&console.log("React Flow: trigger node changes",w),b?.(w)}},triggerEdgeChanges:w=>{let{onEdgesChange:b,setEdges:E,edges:v,hasDefaultEdges:N,debug:_}=y();if(w?.length){if(N){let A=em(w,v);E(A)}_&&console.log("React Flow: trigger edge changes",w),b?.(w)}},addSelectedNodes:w=>{let{multiSelectionActive:b,edgeLookup:E,nodeLookup:v,triggerNodeChanges:N,triggerEdgeChanges:_}=y();if(b){let A=w.map(P=>to(P,!0));N(A);return}N(qo(v,new Set([...w]))),_(qo(E))},addSelectedEdges:w=>{let{multiSelectionActive:b,edgeLookup:E,nodeLookup:v,triggerNodeChanges:N,triggerEdgeChanges:_}=y();if(b){let A=w.map(P=>to(P,!0));_(A);return}_(qo(E,new Set([...w]))),N(qo(v,new Set))},unselectNodesAndEdges:({nodes:w,edges:b}={})=>{let{edges:E,nodes:v,nodeLookup:N,triggerNodeChanges:_,triggerEdgeChanges:A}=y(),P=w||v,D=b||E,V=[];for(let K of P)K.selected&&V.push(to(K.id,!1));let ne=[];for(let K of D)K.selected&&ne.push(to(K.id,!1));_(V),A(ne)},setMinZoom:w=>{let{panZoom:b,maxZoom:E}=y();b?.setScaleExtent([w,E]),h({minZoom:w})},setMaxZoom:w=>{let{panZoom:b,minZoom:E}=y();b?.setScaleExtent([E,w]),h({maxZoom:w})},setTranslateExtent:w=>{y().panZoom?.setTranslateExtent(w),h({translateExtent:w})},resetSelectedElements:()=>{let{edges:w,nodes:b,triggerNodeChanges:E,triggerEdgeChanges:v,elementsSelectable:N}=y();if(!N)return;let _=b.reduce((P,D)=>D.selected?[...P,to(D.id,!1)]:P,[]),A=w.reduce((P,D)=>D.selected?[...P,to(D.id,!1)]:P,[]);E(_),v(A)},setNodeExtent:w=>{let{nodes:b,nodeLookup:E,parentLookup:v,nodeOrigin:N,elevateNodesOnSelect:_,nodeExtent:A,zIndexMode:P}=y();w[0][0]===A[0][0]&&w[0][1]===A[0][1]&&w[1][0]===A[1][0]&&w[1][1]===A[1][1]||(ea(b,E,v,{nodeOrigin:N,nodeExtent:w,elevateNodesOnSelect:_,checkEquality:!1,zIndexMode:P}),h({nodeExtent:w}))},panBy:w=>{let{transform:b,width:E,height:v,panZoom:N,translateExtent:_}=y();return Wp({delta:w,panZoom:N,transform:b,translateExtent:_,width:E,height:v})},setCenter:async(w,b,E)=>{let{width:v,height:N,maxZoom:_,panZoom:A}=y();if(!A)return!1;let P=typeof E?.zoom<"u"?E.zoom:_;return await A.setViewport({x:v/2-w*P,y:N/2-b*P,zoom:P},{duration:E?.duration,ease:E?.ease,interpolate:E?.interpolate}),!0},cancelConnection:()=>{h({connection:{...rc}})},updateConnection:w=>{h({connection:w})},reset:()=>h({...Kf()})}},Object.is);function Mc({initialNodes:e,initialEdges:n,defaultNodes:t,defaultEdges:o,initialWidth:r,initialHeight:i,initialMinZoom:a,initialMaxZoom:l,initialFitViewOptions:u,fitView:d,nodeOrigin:f,nodeExtent:m,zIndexMode:p,children:h}){let[y]=(0,j.useState)(()=>Lk({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,width:r,height:i,fitView:d,minZoom:a,maxZoom:l,fitViewOptions:u,nodeOrigin:f,nodeExtent:m,zIndexMode:p}));return(0,q.jsx)(Q0,{value:y,children:(0,q.jsx)(kx,{children:(0,q.jsx)(Rx,{children:h})})})}function Rk({children:e,nodes:n,edges:t,defaultNodes:o,defaultEdges:r,width:i,height:a,fitView:l,fitViewOptions:u,minZoom:d,maxZoom:f,nodeOrigin:m,nodeExtent:p,zIndexMode:h}){return(0,j.useContext)(la)?(0,q.jsx)(q.Fragment,{children:e}):(0,q.jsx)(Mc,{initialNodes:n,initialEdges:t,defaultNodes:o,defaultEdges:r,initialWidth:i,initialHeight:a,fitView:l,initialFitViewOptions:u,initialMinZoom:d,initialMaxZoom:f,nodeOrigin:m,nodeExtent:p,zIndexMode:h,children:e})}var Hk={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function Vk({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,className:r,nodeTypes:i,edgeTypes:a,onNodeClick:l,onEdgeClick:u,onInit:d,onMove:f,onMoveStart:m,onMoveEnd:p,onConnect:h,onConnectStart:y,onConnectEnd:g,onClickConnectStart:w,onClickConnectEnd:b,onNodeMouseEnter:E,onNodeMouseMove:v,onNodeMouseLeave:N,onNodeContextMenu:_,onNodeDoubleClick:A,onNodeDragStart:P,onNodeDrag:D,onNodeDragStop:V,onNodesDelete:ne,onEdgesDelete:K,onDelete:te,onSelectionChange:Z,onSelectionDragStart:I,onSelectionDrag:R,onSelectionDragStop:H,onSelectionContextMenu:z,onSelectionStart:W,onSelectionEnd:Y,onBeforeDelete:ie,connectionMode:oe,connectionLineType:le=on.Bezier,connectionLineStyle:Se,connectionLineComponent:de,connectionLineContainerStyle:ke,deleteKeyCode:Ee="Backspace",selectionKeyCode:we="Shift",selectionOnDrag:Q=!1,selectionMode:ae=Xn.Full,panActivationKeyCode:ye="Space",multiSelectionKeyCode:xe=jo()?"Meta":"Control",zoomActivationKeyCode:pe=jo()?"Meta":"Control",snapToGrid:ce,snapGrid:ve,onlyRenderVisibleElements:Ne=!1,selectNodesOnDrag:Ie,nodesDraggable:De,autoPanOnNodeFocus:xt,nodesConnectable:pt,nodesFocusable:Ye,nodeOrigin:ft=Xf,edgesFocusable:jt,edgesReconnectable:Ut,elementsSelectable:wt=!0,defaultViewport:ot=px,minZoom:Ge=.5,maxZoom:Qe=2,translateExtent:Tt=Ho,preventScrolling:oo=!0,nodeExtent:Wo,defaultMarkerColor:gn="#b1b1b7",zoomOnScroll:$n=!0,zoomOnPinch:wn=!0,panOnScroll:Ea=!1,panOnScrollSpeed:ct=.5,panOnScrollMode:Yo=mn.Free,zoomOnDoubleClick:ro=!0,panOnDrag:Go=!0,onPaneClick:li,onPaneMouseEnter:_a,onPaneMouseMove:ci,onPaneMouseLeave:Jo,onPaneScroll:Ln,onPaneContextMenu:Xo,paneClickDistance:Zo=1,nodeClickDistance:je=0,children:Ca,onReconnect:ui,onReconnectStart:di,onReconnectEnd:pi,onEdgeContextMenu:fi,onEdgeDoubleClick:Qo,onEdgeMouseEnter:er,onEdgeMouseMove:io,onEdgeMouseLeave:Ta,reconnectRadius:mi=10,onNodesChange:hi,onEdgesChange:Re,noDragClassName:so="nodrag",noWheelClassName:gi="nowheel",noPanClassName:tr="nopan",fitView:wi,fitViewOptions:ao,connectOnClick:Je,attributionPosition:kt,proOptions:bi,defaultEdgeOptions:Fe,elevateNodesOnSelect:nr=!0,elevateEdgesOnSelect:yi=!1,disableKeyboardA11y:lo=!1,autoPanOnConnect:vi,autoPanOnNodeDrag:or,autoPanOnSelection:rr=!0,autoPanSpeed:ir,connectionRadius:sr,isValidConnection:ar,onError:Ia,style:lr,id:xi,nodeDragThreshold:qt,connectionDragThreshold:Rn,viewport:ki,onViewportChange:Si,width:Ni,height:Ei,colorMode:cr="light",debug:Pe,onScroll:ur,ariaLabelConfig:co,zIndexMode:dr="basic",...Hn},Kt){let tt=xi||"1",Vn=gx(cr),rt=(0,j.useCallback)(Te=>{Te.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),ur?.(Te)},[ur]);return(0,q.jsx)("div",{"data-testid":"rf__wrapper",...Hn,onScroll:rt,style:{...lr,...Hk},ref:Kt,className:qe(["react-flow",r,Vn]),id:xi,role:"application",children:(0,q.jsxs)(Rk,{nodes:e,edges:n,width:Ni,height:Ei,fitView:wi,fitViewOptions:ao,minZoom:Ge,maxZoom:Qe,nodeOrigin:ft,nodeExtent:Wo,zIndexMode:dr,children:[(0,q.jsx)(hx,{nodes:e,edges:n,defaultNodes:t,defaultEdges:o,onConnect:h,onConnectStart:y,onConnectEnd:g,onClickConnectStart:w,onClickConnectEnd:b,nodesDraggable:De,autoPanOnNodeFocus:xt,nodesConnectable:pt,nodesFocusable:Ye,edgesFocusable:jt,edgesReconnectable:Ut,elementsSelectable:wt,elevateNodesOnSelect:nr,elevateEdgesOnSelect:yi,minZoom:Ge,maxZoom:Qe,nodeExtent:Wo,onNodesChange:hi,onEdgesChange:Re,snapToGrid:ce,snapGrid:ve,connectionMode:oe,translateExtent:Tt,connectOnClick:Je,defaultEdgeOptions:Fe,fitView:wi,fitViewOptions:ao,onNodesDelete:ne,onEdgesDelete:K,onDelete:te,onNodeDragStart:P,onNodeDrag:D,onNodeDragStop:V,onSelectionDrag:R,onSelectionDragStart:I,onSelectionDragStop:H,onMove:f,onMoveStart:m,onMoveEnd:p,noPanClassName:tr,nodeOrigin:ft,rfId:tt,autoPanOnConnect:vi,autoPanOnNodeDrag:or,autoPanSpeed:ir,onError:Ia,connectionRadius:sr,isValidConnection:ar,selectNodesOnDrag:Ie,nodeDragThreshold:qt,connectionDragThreshold:Rn,onBeforeDelete:ie,debug:Pe,ariaLabelConfig:co,zIndexMode:dr}),(0,q.jsx)(Pk,{onInit:d,onNodeClick:l,onEdgeClick:u,onNodeMouseEnter:E,onNodeMouseMove:v,onNodeMouseLeave:N,onNodeContextMenu:_,onNodeDoubleClick:A,nodeTypes:i,edgeTypes:a,connectionLineType:le,connectionLineStyle:Se,connectionLineComponent:de,connectionLineContainerStyle:ke,selectionKeyCode:we,selectionOnDrag:Q,selectionMode:ae,deleteKeyCode:Ee,multiSelectionKeyCode:xe,panActivationKeyCode:ye,zoomActivationKeyCode:pe,onlyRenderVisibleElements:Ne,defaultViewport:ot,translateExtent:Tt,minZoom:Ge,maxZoom:Qe,preventScrolling:oo,zoomOnScroll:$n,zoomOnPinch:wn,zoomOnDoubleClick:ro,panOnScroll:Ea,panOnScrollSpeed:ct,panOnScrollMode:Yo,panOnDrag:Go,autoPanOnSelection:rr,onPaneClick:li,onPaneMouseEnter:_a,onPaneMouseMove:ci,onPaneMouseLeave:Jo,onPaneScroll:Ln,onPaneContextMenu:Xo,paneClickDistance:Zo,nodeClickDistance:je,onSelectionContextMenu:z,onSelectionStart:W,onSelectionEnd:Y,onReconnect:ui,onReconnectStart:di,onReconnectEnd:pi,onEdgeContextMenu:fi,onEdgeDoubleClick:Qo,onEdgeMouseEnter:er,onEdgeMouseMove:io,onEdgeMouseLeave:Ta,reconnectRadius:mi,defaultMarkerColor:gn,noDragClassName:so,noWheelClassName:gi,noPanClassName:tr,rfId:tt,disableKeyboardA11y:lo,nodeExtent:Wo,viewport:ki,onViewportChange:Si,nodesDraggable:De}),(0,q.jsx)(dx,{onSelectionChange:Z}),Ca,(0,q.jsx)(sx,{proOptions:bi,position:kt}),(0,q.jsx)(ix,{rfId:tt,disableKeyboardA11y:lo})]})})}var Cm=tm(Vk);function Tm(){let e=He();return(0,j.useCallback)(n=>{let{domNode:t,updateNodeInternals:o}=e.getState(),r=Array.isArray(n)?n:[n],i=new Map;r.forEach(a=>{let l=t?.querySelector(`.react-flow__node[data-id="${a}"]`);l&&i.set(a,{id:a,nodeElement:l,force:!0})}),requestAnimationFrame(()=>o(i,{triggerFitView:!1}))},[])}function Im(e){let[n,t]=(0,j.useState)(e),o=(0,j.useCallback)(r=>t(i=>Qf(r,i)),[]);return[n,t,o]}function Am(e){let[n,t]=(0,j.useState)(e),o=(0,j.useCallback)(r=>t(i=>em(r,i)),[]);return[n,t,o]}var lA=vt.error014();function Fk({dimensions:e,lineWidth:n,variant:t,className:o}){return(0,q.jsx)("path",{strokeWidth:n,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:qe(["react-flow__background-pattern",t,o])})}function zk({radius:e,className:n}){return(0,q.jsx)("circle",{cx:e,cy:e,r:e,className:qe(["react-flow__background-pattern","dots",n])})}var Pn;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(Pn||(Pn={}));var Bk={[Pn.Dots]:1,[Pn.Lines]:1,[Pn.Cross]:6},jk=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function Om({id:e,variant:n=Pn.Dots,gap:t=20,size:o,lineWidth:r=1,offset:i=0,color:a,bgColor:l,style:u,className:d,patternClassName:f}){let m=(0,j.useRef)(null),{transform:p,patternId:h}=Me(jk,ze),y=o||Bk[n],g=n===Pn.Dots,w=n===Pn.Cross,b=Array.isArray(t)?t:[t,t],E=[b[0]*p[2]||1,b[1]*p[2]||1],v=y*p[2],N=Array.isArray(i)?i:[i,i],_=w?[v,v]:E,A=[N[0]*p[2]+_[0]/2,N[1]*p[2]+_[1]/2],P=`${h}${e||""}`;return(0,q.jsxs)("svg",{className:qe(["react-flow__background",d]),style:{...u,...ua,"--xy-background-color-props":l,"--xy-background-pattern-color-props":a},ref:m,"data-testid":"rf__background",children:[(0,q.jsx)("pattern",{id:P,x:p[0]%E[0],y:p[1]%E[1],width:E[0],height:E[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${A[0]},-${A[1]})`,children:g?(0,q.jsx)(zk,{radius:v/2,className:f}):(0,q.jsx)(Fk,{dimensions:_,lineWidth:r,variant:n,className:f})}),(0,q.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${P})`})]})}Om.displayName="Background";var Mm=(0,j.memo)(Om);function Uk(){return(0,q.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,q.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function qk(){return(0,q.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,q.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function Kk(){return(0,q.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,q.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function Wk(){return(0,q.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,q.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function Yk(){return(0,q.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,q.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function sa({children:e,className:n,...t}){return(0,q.jsx)("button",{type:"button",className:qe(["react-flow__controls-button",n]),...t,children:e})}var Gk=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function Dm({style:e,showZoom:n=!0,showFitView:t=!0,showInteractive:o=!0,fitViewOptions:r,onZoomIn:i,onZoomOut:a,onFitView:l,onInteractiveChange:u,className:d,children:f,position:m="bottom-left",orientation:p="vertical","aria-label":h}){let y=He(),{isInteractive:g,minZoomReached:w,maxZoomReached:b,ariaLabelConfig:E}=Me(Gk,ze),{zoomIn:v,zoomOut:N,fitView:_}=ti(),A=()=>{v(),i?.()},P=()=>{N(),a?.()},D=()=>{_(r),l?.()},V=()=>{y.setState({nodesDraggable:!g,nodesConnectable:!g,elementsSelectable:!g}),u?.(!g)};return(0,q.jsxs)(ca,{className:qe(["react-flow__controls",p==="horizontal"?"horizontal":"vertical",d]),position:m,style:e,"data-testid":"rf__controls","aria-label":h??E["controls.ariaLabel"],children:[n&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(sa,{onClick:A,className:"react-flow__controls-zoomin",title:E["controls.zoomIn.ariaLabel"],"aria-label":E["controls.zoomIn.ariaLabel"],disabled:b,children:(0,q.jsx)(Uk,{})}),(0,q.jsx)(sa,{onClick:P,className:"react-flow__controls-zoomout",title:E["controls.zoomOut.ariaLabel"],"aria-label":E["controls.zoomOut.ariaLabel"],disabled:w,children:(0,q.jsx)(qk,{})})]}),t&&(0,q.jsx)(sa,{className:"react-flow__controls-fitview",onClick:D,title:E["controls.fitView.ariaLabel"],"aria-label":E["controls.fitView.ariaLabel"],children:(0,q.jsx)(Kk,{})}),o&&(0,q.jsx)(sa,{className:"react-flow__controls-interactive",onClick:V,title:E["controls.interactive.ariaLabel"],"aria-label":E["controls.interactive.ariaLabel"],children:g?(0,q.jsx)(Yk,{}):(0,q.jsx)(Wk,{})}),f]})}Dm.displayName="Controls";var Pm=(0,j.memo)(Dm);function Jk({id:e,x:n,y:t,width:o,height:r,style:i,color:a,strokeColor:l,strokeWidth:u,className:d,borderRadius:f,shapeRendering:m,selected:p,onClick:h}){let{background:y,backgroundColor:g}=i||{},w=a||y||g;return(0,q.jsx)("rect",{className:qe(["react-flow__minimap-node",{selected:p},d]),x:n,y:t,rx:f,ry:f,width:o,height:r,style:{fill:w,stroke:l,strokeWidth:u},shapeRendering:m,onClick:h?b=>h(b,e):void 0})}var Xk=(0,j.memo)(Jk),Zk=e=>e.nodes.map(n=>n.id),Tc=e=>e instanceof Function?e:()=>e;function Qk({nodeStrokeColor:e,nodeColor:n,nodeClassName:t="",nodeBorderRadius:o=5,nodeStrokeWidth:r,nodeComponent:i=Xk,onClick:a}){let l=Me(Zk,ze),u=Tc(n),d=Tc(e),f=Tc(t),m=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,q.jsx)(q.Fragment,{children:l.map(p=>(0,q.jsx)(tS,{id:p,nodeColorFunc:u,nodeStrokeColorFunc:d,nodeClassNameFunc:f,nodeBorderRadius:o,nodeStrokeWidth:r,NodeComponent:i,onClick:a,shapeRendering:m},p))})}function eS({id:e,nodeColorFunc:n,nodeStrokeColorFunc:t,nodeClassNameFunc:o,nodeBorderRadius:r,nodeStrokeWidth:i,shapeRendering:a,NodeComponent:l,onClick:u}){let{node:d,x:f,y:m,width:p,height:h}=Me(y=>{let g=y.nodeLookup.get(e);if(!g)return{node:void 0,x:0,y:0,width:0,height:0};let w=g.internals.userNode,{x:b,y:E}=g.internals.positionAbsolute,{width:v,height:N}=_t(w);return{node:w,x:b,y:E,width:v,height:N}},ze);return!d||d.hidden||!pc(d)?null:(0,q.jsx)(l,{x:f,y:m,width:p,height:h,style:d.style,selected:!!d.selected,className:o(d),color:n(d),borderRadius:r,strokeColor:t(d),strokeWidth:i,shapeRendering:a,onClick:u,id:d.id})}var tS=(0,j.memo)(eS),nS=(0,j.memo)(Qk),oS=200,rS=150,iS=e=>!e.hidden,sS=e=>{let n={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},t=!1;for(let o of e.nodeLookup.values())if(!o.hidden){t=!0;break}return{viewBB:n,boundingRect:t?cc(Vo(e.nodeLookup,{filter:iS}),n):n,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},Wf=(e,n)=>e.x===n.x&&e.y===n.y&&e.width===n.width&&e.height===n.height,aS=(e,n)=>Wf(e.viewBB,n.viewBB)&&Wf(e.boundingRect,n.boundingRect)&&e.rfId===n.rfId&&e.panZoom===n.panZoom&&e.translateExtent===n.translateExtent&&e.flowWidth===n.flowWidth&&e.flowHeight===n.flowHeight&&e.ariaLabelConfig===n.ariaLabelConfig,lS="react-flow__minimap-desc";function $m({style:e,className:n,nodeStrokeColor:t,nodeColor:o,nodeClassName:r="",nodeBorderRadius:i=5,nodeStrokeWidth:a,nodeComponent:l,bgColor:u,maskColor:d,maskStrokeColor:f,maskStrokeWidth:m,position:p="bottom-right",onClick:h,onNodeClick:y,pannable:g=!1,zoomable:w=!1,ariaLabel:b,inversePan:E,zoomStep:v=1,offsetScale:N=5}){let _=He(),A=(0,j.useRef)(null),{boundingRect:P,panZoom:D,viewBB:V,rfId:ne,translateExtent:K,flowWidth:te,flowHeight:Z,ariaLabelConfig:I}=Me(sS,aS),R=e?.width??oS,H=e?.height??rS,z=P.width/R,W=P.height/H,Y=Math.max(z,W),ie=Y*R,oe=Y*H,le=N*Y,Se=P.x-(ie-P.width)/2-le,de=P.y-(oe-P.height)/2-le,ke=ie+le*2,Ee=oe+le*2,we=`${lS}-${ne}`,Q=(0,j.useRef)(0),ae=(0,j.useRef)();Q.current=Y,(0,j.useEffect)(()=>{let ve=_.getState().panZoom;if(A.current&&ve)return ae.current=ef({domNode:A.current,panZoom:ve,getTransform:()=>_.getState().transform,getViewScale:()=>Q.current}),()=>{ae.current?.destroy()}},[D]),(0,j.useEffect)(()=>{ae.current?.update({translateExtent:K,width:te,height:Z,inversePan:E,pannable:g,zoomStep:v,zoomable:w})},[g,w,E,v,K,te,Z]);let ye=h?ve=>{let[Ne,Ie]=ae.current?.pointer(ve)||[0,0];h(ve,{x:Ne,y:Ie})}:void 0,xe=(0,j.useCallback)((ve,Ne)=>{let Ie=_.getState().nodeLookup.get(Ne).internals.userNode;y?.(ve,Ie)},[y]),pe=y?xe:void 0,ce=b??I["minimap.ariaLabel"];return(0,q.jsx)(ca,{position:p,style:{...e,"--xy-minimap-background-color-props":typeof u=="string"?u:void 0,"--xy-minimap-mask-background-color-props":typeof d=="string"?d:void 0,"--xy-minimap-mask-stroke-color-props":typeof f=="string"?f:void 0,"--xy-minimap-mask-stroke-width-props":typeof m=="number"?m*Y:void 0,"--xy-minimap-node-background-color-props":typeof o=="string"?o:void 0,"--xy-minimap-node-stroke-color-props":typeof t=="string"?t:void 0,"--xy-minimap-node-stroke-width-props":typeof a=="number"?a:void 0},className:qe(["react-flow__minimap",n]),"data-testid":"rf__minimap",children:(0,q.jsxs)("svg",{width:R,height:H,viewBox:`${Se} ${de} ${ke} ${Ee}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":we,ref:A,onClick:ye,children:[ce&&(0,q.jsx)("title",{id:we,children:ce}),(0,q.jsx)(nS,{onClick:pe,nodeColor:o,nodeStrokeColor:t,nodeBorderRadius:i,nodeClassName:r,nodeStrokeWidth:a,nodeComponent:l}),(0,q.jsx)("path",{className:"react-flow__minimap-mask",d:`M${Se-le},${de-le}h${ke+le*2}v${Ee+le*2}h${-ke-le*2}z
        M${V.x},${V.y}h${V.width}v${V.height}h${-V.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}$m.displayName="MiniMap";var cA=(0,j.memo)($m),cS=e=>n=>e?`${Math.max(1/n.transform[2],1)}`:void 0,uS={[Dn.Line]:"right",[Dn.Handle]:"bottom-right"};function dS({nodeId:e,position:n,variant:t=Dn.Handle,className:o,style:r=void 0,children:i,color:a,minWidth:l=10,minHeight:u=10,maxWidth:d=Number.MAX_VALUE,maxHeight:f=Number.MAX_VALUE,keepAspectRatio:m=!1,resizeDirection:p,autoScale:h=!0,shouldResize:y,onResizeStart:g,onResize:w,onResizeEnd:b}){let E=sm(),v=typeof e=="string"?e:E,N=He(),_=(0,j.useRef)(null),A=t===Dn.Handle,P=Me((0,j.useCallback)(cS(A&&h),[A,h]),ze),D=(0,j.useRef)(null),V=n??uS[t];(0,j.useEffect)(()=>{if(!(!_.current||!v))return D.current||(D.current=sf({domNode:_.current,nodeId:v,getStoreItems:()=>{let{nodeLookup:K,transform:te,snapGrid:Z,snapToGrid:I,nodeOrigin:R,domNode:H}=N.getState();return{nodeLookup:K,transform:te,snapGrid:Z,snapToGrid:I,nodeOrigin:R,paneDomNode:H}},onChange:(K,te)=>{let{triggerNodeChanges:Z,nodeLookup:I,parentLookup:R,nodeOrigin:H}=N.getState(),z=[],W={x:K.x,y:K.y},Y=I.get(v);if(Y&&Y.expandParent&&Y.parentId){let ie=Y.origin??H,oe=K.width??Y.measured.width??0,le=K.height??Y.measured.height??0,Se={id:Y.id,parentId:Y.parentId,rect:{width:oe,height:le,...fc({x:K.x??Y.position.x,y:K.y??Y.position.y},{width:oe,height:le},Y.parentId,I,ie)}},de=ta([Se],I,R,H);z.push(...de),W.x=K.x?Math.max(ie[0]*oe,K.x):void 0,W.y=K.y?Math.max(ie[1]*le,K.y):void 0}if(W.x!==void 0&&W.y!==void 0){let ie={id:v,type:"position",position:{...W}};z.push(ie)}if(K.width!==void 0&&K.height!==void 0){let oe={id:v,type:"dimensions",resizing:!0,setAttributes:p?p==="horizontal"?"width":"height":!0,dimensions:{width:K.width,height:K.height}};z.push(oe)}for(let ie of te){let oe={...ie,type:"position"};z.push(oe)}Z(z)},onEnd:({width:K,height:te})=>{let Z={id:v,type:"dimensions",resizing:!1,dimensions:{width:K,height:te}};N.getState().triggerNodeChanges([Z])}})),D.current.update({controlPosition:V,boundaries:{minWidth:l,minHeight:u,maxWidth:d,maxHeight:f},keepAspectRatio:m,resizeDirection:p,onResizeStart:g,onResize:w,onResizeEnd:b,shouldResize:y}),()=>{D.current?.destroy()}},[V,l,u,d,f,m,g,w,b,y]);let ne=V.split("-");return(0,q.jsx)("div",{className:qe(["react-flow__resize-control","nodrag",...ne,t,o]),ref:_,style:{...r,scale:P,...a&&{[A?"backgroundColor":"borderColor"]:a}},children:i})}var uA=(0,j.memo)(dS);var Lm=`/* this gets exported as style.css and can be used for the default theming */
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
`;var Rm=`/* DSH Workflow Canvas \u2014 client styles. Colors come from DSH theme tokens (--dsw-alias-*). */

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

.wfc-iteration-child-bar {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 8px;
  border: 1px solid var(--wfc-border);
  border-radius: 8px;
  background: var(--wfc-surface-2);
  margin-bottom: 4px;
}

.wfc-iteration-child-bar .wfc-btn {
  align-self: flex-start;
}

.wfc-iteration-child-bar .wfc-inspector-hint {
  margin: 0;
}

.wfc-iteration-editor {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.wfc-iteration-editor > .wfc-inspector-hint {
  margin: 0;
}

.wfc-iteration-body-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.wfc-iteration-body-row {
  display: flex;
  align-items: flex-start;
  gap: 4px;
  padding: 5px 6px;
  border: 1px solid var(--wfc-border);
  border-radius: 6px;
  background: var(--wfc-surface-2);
}

.wfc-iteration-step-index {
  flex: 0 0 auto;
  min-width: 13px;
  color: var(--wfc-muted);
  font-size: 10px;
  line-height: 22px;
  text-align: center;
}

.wfc-iteration-step-tag {
  flex: 0 0 auto;
  padding: 0 3px;
  border-radius: 3px;
  background: var(--wfc-accent);
  color: #fff;
  font-size: 8px;
  font-weight: 700;
  line-height: 16px;
  margin-top: 3px;
}

.wfc-iteration-step-title {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 11px;
  line-height: 22px;
}

.wfc-iteration-step-actions {
  flex: 0 0 auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 2px;
  max-width: 58%;
}

.wfc-iteration-step-btn {
  padding: 1px 4px;
  border: 1px solid var(--wfc-border);
  border-radius: 4px;
  background: var(--wfc-surface);
  color: var(--wfc-text);
  font-size: 9px;
  line-height: 1.6;
  cursor: pointer;
}

.wfc-iteration-step-btn:disabled {
  opacity: 0.35;
  cursor: default;
}

.wfc-iteration-step-btn.is-danger {
  color: var(--wfc-danger);
}

.wfc-iteration-add {
  width: 100%;
}

.wfc-iteration-output-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 6px;
  align-items: end;
}

.wfc-iteration-output-row > .wfc-field {
  margin: 0;
}

.wfc-branch-chip.is-iteration {
  color: var(--wfc-accent);
}

.wfc-branch-chip.is-loop {
  color: var(--wfc-warn);
}

.wfc-loop-editor {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.wfc-loop-editor > .wfc-inspector-hint {
  margin: 0;
}

.wfc-loop-variables {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.wfc-loop-variable {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 6px;
  border: 1px solid var(--wfc-border);
  border-radius: 7px;
  background: var(--wfc-surface-2);
}

.wfc-loop-variable-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  color: var(--wfc-muted);
  font-size: 10px;
}

.wfc-loop-variable-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(105px, 1fr));
  gap: 5px;
  align-items: end;
}

.wfc-loop-variable-grid > .wfc-field {
  margin: 0;
  min-width: 0;
}

.wfc-loop-variable-grid > .wfc-field > span {
  font-size: 10px;
}

.wfc-loop-variable-grid input,
.wfc-loop-variable-grid select {
  min-width: 0;
  padding: 4px 6px;
  font-size: 11px;
}

.wfc-loop-variable-value {
  grid-column: 1 / -1;
}

.wfc-loop-editor > .wfc-field > small {
  display: block;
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

.wfc-node.is-waiting {
  border-color: var(--wfc-warn);
  box-shadow: 0 0 0 2px rgba(217, 154, 43, 0.25), 0 6px 18px rgba(0, 0, 0, 0.22);
}

.wfc-node-runmark.is-waiting {
  background: var(--wfc-warn);
}

.wfc-live-node.is-waiting .wfc-live-state {
  color: var(--wfc-warn);
}

.wfc-loop-variable-grid textarea {
  min-width: 0;
  padding: 5px 6px;
  font: inherit;
  font-size: 11px;
}

.wfc-run.is-human {
  height: 390px;
}

.wfc-human-form {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 10px;
  padding: 10px 12px;
  border: 1px solid var(--wfc-warn);
  border-radius: 8px;
  background: var(--wfc-surface-2);
}

.wfc-human-form-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.wfc-human-form-titles {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.wfc-human-form-titles strong {
  font-size: 12px;
  color: var(--wfc-text);
  word-break: break-word;
}

.wfc-human-form-meta {
  color: var(--wfc-muted);
  font-size: 10px;
}

.wfc-human-form-snapshot {
  flex: none;
  padding: 2px 6px;
  border: 1px solid var(--wfc-border);
  border-radius: 999px;
  color: var(--wfc-muted);
  font-size: 9px;
  white-space: nowrap;
}

.wfc-human-form-hint {
  margin: 0;
  color: var(--wfc-muted);
  font-size: 11px;
  line-height: 1.5;
}

.wfc-human-form-content {
  margin: 0;
  padding: 8px 9px;
  max-height: 96px;
  overflow: auto;
  border: 1px solid var(--wfc-border);
  border-radius: 7px;
  background: var(--wfc-surface);
  color: var(--wfc-text);
  font: inherit;
  font-size: 12px;
  line-height: 1.55;
  white-space: pre-wrap;
  word-break: break-word;
}

.wfc-human-form-empty {
  color: var(--wfc-muted);
  font-size: 11px;
}

.wfc-human-form-fields {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 8px;
}

.wfc-human-form-fields > .wfc-field {
  margin: 0;
}

.wfc-human-form-fields > .wfc-field > span {
  color: var(--wfc-muted);
  font-size: 10px;
}

.wfc-human-form-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.wfc-human-action.is-primary {
  border-color: var(--wfc-accent);
  background: var(--wfc-accent);
  color: #fff;
}

.wfc-human-action.is-accent {
  border-color: var(--wfc-warn);
  color: var(--wfc-warn);
}

.wfc-human-action.is-ghost {
  border-color: transparent;
  color: var(--wfc-muted);
}

.wfc-human-form-noaction {
  color: var(--wfc-danger);
  font-size: 11px;
}

.wfc-schedule-editor > small {
  margin-top: -4px;
  color: var(--wfc-muted);
  font-size: 10px;
  line-height: 1.5;
}

.wfc-schedule-enabled {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--wfc-text);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.wfc-schedule-enabled input {
  width: 15px;
  height: 15px;
  accent-color: var(--wfc-accent);
}

.wfc-schedule-checks {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.wfc-schedule-check {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 7px;
  border: 1px solid var(--wfc-border);
  border-radius: 6px;
  background: var(--wfc-surface-2);
  color: var(--wfc-text);
  font-size: 11px;
  cursor: pointer;
}

.wfc-schedule-check input {
  width: 13px;
  height: 13px;
  margin: 0;
  accent-color: var(--wfc-accent);
}

.wfc-schedule-month-days {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(44px, 1fr));
}

.wfc-schedule-month-days .wfc-schedule-check {
  justify-content: center;
  padding: 3px 4px;
}

.wfc-schedule-preview {
  margin: 0;
  color: var(--wfc-muted);
  font-size: 11px;
  line-height: 1.5;
  word-break: break-word;
}

.wfc-schedule-preview code {
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--wfc-surface-2);
  color: var(--wfc-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
}

.wfc-schedule-error {
  margin: 0;
  padding: 6px 8px;
  border: 1px solid var(--wfc-danger);
  border-radius: 7px;
  color: var(--wfc-danger);
  font-size: 11px;
  line-height: 1.5;
}

.wfc-integration-fields {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  color: var(--wfc-muted);
  font-size: 10px;
  line-height: 1.5;
}

.wfc-integration-fields code {
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--wfc-surface-2);
  color: var(--wfc-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
}

.wfc-integration-endpoint {
  display: inline-block;
  align-self: flex-start;
  padding: 3px 6px;
  border-radius: 5px;
  background: var(--wfc-surface-2);
  color: var(--wfc-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  word-break: break-all;
}

.wfc-integration-request {
  margin: 0;
  padding: 7px 8px;
  max-height: 130px;
  overflow: auto;
  border: 1px solid var(--wfc-border);
  border-radius: 6px;
  background: var(--wfc-surface-2);
  color: var(--wfc-muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  line-height: 1.45;
  white-space: pre;
}

@media (max-width: 720px) {
  .wfc-env-body {
    grid-template-columns: 1fr;
  }
}
`;var pa=["hourly","daily","weekly","monthly"],oi=["sun","mon","tue","wed","thu","fri","sat"],We=class extends Error{constructor(n){super(n),this.name="ScheduleConfigError"}},mS="12:00 AM",hS="UTC";function Fm(){return{time:mS,weekdays:["sun"],onMinute:0,monthlyDays:[1]}}function fa(){return{mode:"visual",frequency:"daily",cronExpression:"",visualConfig:Fm(),timezone:hS}}var gS=/^(?:0?\d|1[0-2]):([0-5]\d) (AM|PM)$/;function zm(e){if(typeof e!="string")return null;let n=e.trim().match(gS);if(!n)return null;let t=Number.parseInt(e.trim().split(":")[0]??"",10);return t<1||t>12?null:`${t}:${n[1]} ${n[2]}`}function Bm(e){if(typeof e!="string"||e.trim()==="")return!1;try{return new Intl.DateTimeFormat("en-US",{timeZone:e.trim()}),!0}catch{return!1}}function wS(e){let n=zm(e);if(!n)throw new We(`\u65F6\u95F4\u683C\u5F0F\u4E0D\u5408\u6CD5\uFF1A${e||"\uFF08\u7A7A\uFF09"}\uFF08\u9700\u4E3A 12 \u5C0F\u65F6\u5236\uFF0C\u5982 12:00 AM \u6216 2:30 PM\uFF09`);let[t,o,r]=n.match(/^(\d{1,2}):(\d{2}) (AM|PM)$/).slice(1),i=Number.parseInt(t,10);return r==="AM"&&i===12&&(i=0),r==="PM"&&i!==12&&(i+=12),{hour:i,minute:Number.parseInt(o,10)}}function bS(e){return oi.indexOf(e)}function yS(e,n){if(!pa.includes(e))throw new We(`\u4E0D\u652F\u6301\u7684\u8C03\u5EA6\u9891\u7387\uFF1A${String(e)}`);if(e==="hourly"){let l=n.onMinute;if(!Number.isInteger(l)||l<0||l>59)throw new We("\u6BCF\u5C0F\u65F6\u8C03\u5EA6\u7684\u5206\u949F\u6570\u5FC5\u987B\u4E3A 0\u201359 \u7684\u6574\u6570");return`${l} * * * *`}let{hour:t,minute:o}=wS(n.time);if(e==="daily")return`${o} ${t} * * *`;if(e==="weekly"){let l=[...new Set(n.weekdays.map(bS))].filter(u=>u>=0).sort((u,d)=>u-d);if(l.length===0)throw new We("\u6BCF\u5468\u8C03\u5EA6\u81F3\u5C11\u9700\u8981\u9009\u62E9\u4E00\u4E2A\u661F\u671F");return`${o} ${t} * * ${l.join(",")}`}let r=[],i=!1;for(let l of n.monthlyDays){if(l==="last"){i=!0;continue}if(!Number.isInteger(l)||l<1||l>31)throw new We("\u6BCF\u6708\u8C03\u5EA6\u7684\u65E5\u671F\u5FC5\u987B\u4E3A 1\u201331 \u6216 last");r.includes(l)||r.push(l)}if(r.sort((l,u)=>l-u),r.length===0&&!i)throw new We("\u6BCF\u6708\u8C03\u5EA6\u81F3\u5C11\u9700\u8981\u9009\u62E9\u4E00\u4E2A\u65E5\u671F");let a=[...r.map(String),...i?["L"]:[]].join(",");return`${o} ${t} ${a} * *`}var vS={"@yearly":"0 0 1 1 *","@annually":"0 0 1 1 *","@monthly":"0 0 1 * *","@weekly":"0 0 * * 0","@daily":"0 0 * * *","@midnight":"0 0 * * *","@hourly":"0 * * * *"};function jm(e){let n=e.trim().toLowerCase();if(n.startsWith("@")){let t=vS[n];if(!t)throw new We(`\u4E0D\u652F\u6301\u7684 Cron \u5B8F\uFF1A${e}`);return t}return e.trim()}function $c(e){let n=e.mode==="cron"?jm(e.cronExpression):yS(e.frequency,e.visualConfig);return Um(n),n}var xS={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12},kS={sun:0,mon:1,tue:2,wed:3,thu:4,fri:5,sat:6};function Dc(e,n,t,o,r){let i=e.trim().toLowerCase(),a;if(o&&Object.prototype.hasOwnProperty.call(o,i))a=o[i];else{if(!/^\d+$/.test(i))throw new We(`Cron \u503C\u4E0D\u5408\u6CD5\uFF1A${e||"\uFF08\u7A7A\uFF09"}`);a=Number.parseInt(i,10)}if(r&&(a=r(a)),!Number.isFinite(a)||a<n||a>t)throw new We(`Cron \u503C\u8D85\u51FA\u8303\u56F4\uFF1A${e}`);return a}function ni(e,n,t,o,r,i=!1){let a=e.trim();if(a==="")throw new We("Cron \u5B57\u6BB5\u4E0D\u80FD\u4E3A\u7A7A");let l=new Set,u=!1,d=!1;for(let f of a.split(",")){let m=f.trim();if(m==="")throw new We("Cron \u5217\u8868\u5305\u542B\u7A7A\u9879");if(m.toLowerCase()==="l"){if(!i)throw new We("L \u53EA\u80FD\u7528\u4E8E\u6BCF\u6708\u7684\u65E5\u671F\u5B57\u6BB5");d=!0;continue}let[p,h,y]=m.split("/");if(y!==void 0)throw new We(`Cron \u9879\u4E0D\u5408\u6CD5\uFF1A${m}`);let g=1;if(h!==void 0){if(!/^\d+$/.test(h)||Number.parseInt(h,10)<1)throw new We(`Cron \u6B65\u957F\u4E0D\u5408\u6CD5\uFF1A${m}`);g=Number.parseInt(h,10)}let w=p.trim();if(w==="*"){h===void 0&&(u=!0);for(let E=n;E<=t;E+=g)l.add(r?r(E):E);continue}if(w.includes("-")){let[E,v,N]=w.split("-");if(N!==void 0)throw new We(`Cron \u8303\u56F4\u4E0D\u5408\u6CD5\uFF1A${m}`);let _=Dc(E,n,t,o),A=Dc(v,n,t,o);if(_>A)throw new We(`Cron \u8303\u56F4\u8D77\u70B9\u5927\u4E8E\u7EC8\u70B9\uFF1A${m}`);for(let P=_;P<=A;P+=g)l.add(r?r(P):P);continue}let b=Dc(w,n,t,o);if(h!==void 0)for(let E=b;E<=t;E+=g)l.add(r?r(E):E);else l.add(r?r(b):b)}return{values:l,any:u,last:d}}function SS(e){return e===7?0:e}function Um(e){let n=e.trim().split(/\s+/);if(n.length!==5)throw new We("Cron \u8868\u8FBE\u5F0F\u5FC5\u987B\u4E3A 5 \u4E2A\u5B57\u6BB5\uFF08\u5206 \u65F6 \u65E5 \u6708 \u5468\uFF09");let t=ni(n[0],0,59),o=ni(n[1],0,23),r=ni(n[2],1,31,void 0,void 0,!0),i=ni(n[3],1,12,xS),a=ni(n[4],0,7,kS,SS);return{minute:t.values,hour:o.values,day:r.values,dayLast:r.last,dayAny:r.any,month:i.values,weekday:a.values,weekdayAny:a.any}}var Hm=new Map;function NS(e){let n=Hm.get(e);if(n)return n;let t=new Intl.DateTimeFormat("en-US",{timeZone:e,calendar:"gregory",numberingSystem:"latn",hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"});return Hm.set(e,t),t}function Pc(e,n){let t=NS(n).formatToParts(new Date(e)),o=i=>{let a=t.find(l=>l.type===i);return a?Number.parseInt(a.value,10):0},r=o("hour");return{year:o("year"),month:o("month"),day:o("day"),hour:r===24?0:r,minute:o("minute"),second:o("second")}}function Vm(e){return Date.UTC(e.year,e.month-1,e.day,e.hour,e.minute,e.second)}function ES(e,n,t,o,r,i){let a=Vm({year:e,month:n,day:t,hour:o,minute:r,second:0}),l=a;for(let d=0;d<3;d+=1){let f=Pc(l,i),m=Vm(f)-l,p=a-m;if(p===l)break;l=p}let u=Pc(l,i);return u.year!==e||u.month!==n||u.day!==t||u.hour!==o||u.minute!==r?null:l}function _S(e,n,t,o){if(!e.month.has(t))return!1;let r=new Date(Date.UTC(n,t-1,o)).getUTCDay(),i=new Date(Date.UTC(n,t,0)).getUTCDate(),a=e.day.has(o)||e.dayLast&&o===i,l=e.weekday.has(r);return e.dayAny&&e.weekdayAny?!0:e.dayAny?l:e.weekdayAny?a:a||l}function CS(e,n,t,o){let r=new Date(Date.UTC(e,n-1,t+o));return{year:r.getUTCFullYear(),month:r.getUTCMonth()+1,day:r.getUTCDate()}}var TS=366*8+2;function Lc(e,n,t,o=1){if(!Bm(n))throw new We(`\u65F6\u533A\u4E0D\u5408\u6CD5\uFF1A${n||"\uFF08\u7A7A\uFF09"}`);let r=n.trim(),i=Um(jm(e)),a=[...i.hour].sort((m,p)=>m-p),l=[...i.minute].sort((m,p)=>m-p),u=Pc(t,r),d={year:u.year,month:u.month,day:u.day},f=[];for(let m=0;m<=TS&&f.length<o;m+=1){let p=CS(d.year,d.month,d.day,m);if(_S(i,p.year,p.month,p.day)){let h=[];for(let y of a)for(let g of l){if(m===0){let b=y*60+g,E=u.hour*60+u.minute;if(b<E)continue}let w=ES(p.year,p.month,p.day,y,g,r);w!==null&&w>t&&h.push(w)}h.sort((y,g)=>y-g);for(let y of h){if(f.length>=o)break;let g=new Date(y).toISOString();f.includes(g)||f.push(g)}}}return f}var qm=/^[A-Za-z_][A-Za-z0-9_]*$/,dt=class extends Error{constructor(n){super(n),this.name="IntegrationSchemaError"}};function no(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function ri(e){let n;if(e==null||typeof e=="string"&&e.trim()==="")return{schema:{},properties:{},required:[]};if(typeof e=="string")try{n=JSON.parse(e)}catch(i){throw new dt(`\u8F93\u51FA Schema \u4E0D\u662F\u5408\u6CD5 JSON\uFF1A${i instanceof Error?i.message:String(i)}`)}else n=e;if(!no(n))throw new dt("\u8F93\u51FA Schema \u5FC5\u987B\u662F JSON \u5BF9\u8C61");if(n.type!==void 0&&n.type!=="object")throw new dt("\u8F93\u51FA Schema \u7684\u9876\u5C42 type \u5FC5\u987B\u4E3A object");let t=n.properties;if(t!==void 0&&!no(t))throw new dt("\u8F93\u51FA Schema \u7684 properties \u5FC5\u987B\u662F\u5BF9\u8C61");let o={};if(no(t)){let i=Object.entries(t);if(i.length>100)throw new dt("\u8F93\u51FA Schema \u5B57\u6BB5\u8FC7\u591A\uFF08\u4E0A\u9650 100\uFF09");for(let[a,l]of i){if(a.length>80||!qm.test(a))throw new dt(`\u8F93\u51FA Schema \u5B57\u6BB5\u540D\u4E0D\u5408\u6CD5\uFF1A${a||"\uFF08\u7A7A\uFF09"}`);if(!no(l))throw new dt(`\u8F93\u51FA Schema \u5B57\u6BB5\u300C${a}\u300D\u5FC5\u987B\u662F JSON Schema \u5BF9\u8C61`);o[a]=l}}let r=[];if(n.required!==void 0){if(!Array.isArray(n.required)||n.required.some(i=>typeof i!="string"))throw new dt("\u8F93\u51FA Schema \u7684 required \u5FC5\u987B\u662F\u5B57\u7B26\u4E32\u6570\u7EC4");r=[...new Set(n.required)];for(let i of r)if(!Object.prototype.hasOwnProperty.call(o,i))throw new dt(`\u8F93\u51FA Schema \u7684 required \u5B57\u6BB5\u300C${i}\u300D\u4E0D\u5728 properties \u4E2D`)}return{schema:n,properties:o,required:r}}function Rc(e){try{return Object.keys(ri(e).properties)}catch{return[]}}function Km(e){if(e==null||typeof e=="string"&&e.trim()==="")return{};let n;if(typeof e=="string")try{n=JSON.parse(e)}catch(o){throw new dt(`\u4E8B\u4EF6\u53C2\u6570\u4E0D\u662F\u5408\u6CD5 JSON\uFF1A${o instanceof Error?o.message:String(o)}`)}else n=e;if(!no(n))throw new dt("\u4E8B\u4EF6\u53C2\u6570\u5FC5\u987B\u662F JSON \u5BF9\u8C61");let t={};for(let[o,r]of Object.entries(n)){if(o.length>80||!qm.test(o))throw new dt(`\u4E8B\u4EF6\u53C2\u6570\u540D\u4E0D\u5408\u6CD5\uFF1A${o||"\uFF08\u7A7A\uFF09"}`);t[o]=r}return t}function Wm(e){if(e.default!==void 0)return e.default;if(Array.isArray(e.enum)&&e.enum.length>0)return e.enum[0];let n=Array.isArray(e.type)?e.type.find(t=>t!=="null")??e.type[0]:e.type;if(n==="number"||n==="integer")return 1;if(n==="boolean")return!0;if(n==="object"){if(no(e.properties)){let t={};for(let[o,r]of Object.entries(e.properties))no(r)&&(t[o]=Wm(r));return t}return{}}return n==="array"?[]:n==="null"?null:"\u793A\u4F8B\u503C"}function Hc(e,n){let t,o={};try{t=ri(e)}catch{return{message:"\u793A\u4F8B\u4E8B\u4EF6"}}try{o=Km(n)}catch{o={}}let r=Object.keys(t.properties);if(r.length===0)return{message:"\u793A\u4F8B\u4E8B\u4EF6"};let i={};for(let a of r)i[a]=Object.prototype.hasOwnProperty.call(o,a)?o[a]:Wm(t.properties[a]);return i}var Ym=["start","trigger-schedule","trigger-integration","end","answer","llm","template-transform","if-else","variable-assigner","code","http","agent","tool","iteration","loop","loop-end","human-input","question-classifier","parameter-extractor","variable-aggregator","document-extractor","list-operator","knowledge-retrieval"],IS=["trigger-schedule","trigger-integration"];function AS(e){return IS.includes(e)}function Gm(e){return e==="start"||AS(e)}var Vc=["equals","notEquals","contains","notContains","startsWith","endsWith","isEmpty","isNotEmpty","gt","lt","gte","lte"],Jm=["system","user","assistant"],Fc=20,Xm=["string","number","boolean","array[string]","array[number]","array[object]","array[boolean]"],zc=30,Zm=["string","number","boolean","file"],ii=["contains","not contains","start with","end with","is","is not","empty","not empty","in","not in"],ma=["=","\u2260","<",">","\u2265","\u2264"],xA=[...ii,...ma],ha=["name","type","extension","mime_type","url","related_id","transfer_method","size"],Qm=["name","extension","mime_type","url","related_id"],Bc=["type","transfer_method"],jc=["any","string","number","integer","secret","boolean","object","file","array","array[string]","array[number]","array[object]","array[boolean]","array[file]","array[any]"],eh=50,Uc=20,th=["llm","http","code","agent","tool"],ga=["llm","template-transform","variable-assigner","code","http","agent","tool","parameter-extractor","variable-aggregator","document-extractor","list-operator","knowledge-retrieval"],qc=[...ga,"loop-end"],nh=["string","number","boolean","object","array[string]","array[number]","array[object]","array[boolean]"],Kc=100,oh=["paragraph","select","file","file-list"],Wc=20,Yc=10,Gc=720,Jc=24,rh=["default","primary","accent","ghost"],ih=["terminated","continue-on-error","remove-abnormal-output"];var Xc=100,sh=["string","number","boolean","object","array[string]","array[number]","array[boolean]","array[object]","array[file]"],Bt={maxRetries:3,retryIntervalMs:1e3,backoffMultiplier:2,backoffMaxIntervalMs:1e4},ah=["string","number","integer","boolean","object","file","array[string]","array[number]","array[object]","array[boolean]","array[file]"],lh=["GET","POST","PUT","PATCH","DELETE","HEAD"],OS="0.2.0";function wa(e){if(Array.isArray(e.promptMessages)&&e.promptMessages.length>0)return e.promptMessages.map(o=>({role:o.role,text:o.text,...o.editionType?{editionType:o.editionType}:{},...o.jinja2Text!==void 0?{jinja2Text:o.jinja2Text}:{}}));let n=[];typeof e.systemPrompt=="string"&&e.systemPrompt.trim()!==""&&n.push({role:"system",text:e.systemPrompt});let t=typeof e.prompt=="string"&&e.prompt.trim()!==""?e.prompt:"{{input}}";return n.push({role:"user",text:t}),n}function ch(e){if(typeof e!="string"||e.trim()==="")return[];try{let n=JSON.parse(e);if(n===null||typeof n!="object"||Array.isArray(n))return[];let t=n.properties;return t===null||typeof t!="object"||Array.isArray(t)?[]:Object.keys(t).slice(0,50)}catch{return[]}}function uh(){return{version:OS,kind:"app",app:{mode:"workflow",name:"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:[{id:"start_1",type:"start",position:{x:70,y:190},data:{kind:"start",title:"\u5F00\u59CB",input:"\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E Dify \u4E0E DSH \u7684\u5173\u7CFB\u3002"}},{id:"llm_1",type:"llm",position:{x:390,y:170},data:{kind:"llm",title:"LLM",systemPrompt:"\u4F60\u662F\u4E00\u540D\u4E25\u8C28\u3001\u7B80\u6D01\u7684\u6280\u672F\u52A9\u624B\u3002",prompt:"\u8BF7\u56DE\u7B54\uFF1A{{input}}"}},{id:"end_1",type:"end",position:{x:720,y:190},data:{kind:"end",title:"\u8F93\u51FA"}}],edges:[{id:"edge-start-llm",source:"start_1",target:"llm_1",sourceHandle:"out",targetHandle:"in"},{id:"edge-llm-end",source:"llm_1",target:"end_1",sourceHandle:"out",targetHandle:"in"}]}}}}function Zc(e){return e==="llm"||e==="agent"||e==="tool"?[{key:"text",type:"string",value:""}]:e==="http"?[{key:"text",type:"string",value:""},{key:"status",type:"number",value:"0"},{key:"headers",type:"object",value:"{}"}]:[]}var s=require("react/jsx-runtime"),si="workflowCanvas",eu="workflow-canvas",dh="application/workflow-canvas-node",ph=JSON.stringify({type:"object",properties:{result:{type:"string",description:"Model result"}},required:["result"],additionalProperties:!1},null,2),fh=th,MS=sh.filter(e=>e!=="array[file]");function ba(e,n,t,o){let r=Number(e);return e.trim()===""||!Number.isFinite(r)?o:Math.min(t,Math.max(n,Math.round(r)))}function mh(e,n,t,o){let r=Number(e);return e.trim()===""||!Number.isFinite(r)?o:Math.min(t,Math.max(n,r))}var DS=/^[A-Za-z_][A-Za-z0-9_]*$/;function hn(e,n,t="MODEL_VAR"){let o=e.replace(/[^A-Za-z0-9_]/g,"_").trim().slice(0,80);o===""&&(o=t),/^[0-9]/.test(o)&&(o=`_${o}`.slice(0,80)),(o===""||!DS.test(o))&&(o=t);let r=o,i=2;for(;n.has(r);)r=`${o}_${i}`,i+=1;return r}function hh({value:e,onChange:n,ariaLabel:t,placeholder:o}){let r=e.join(`
`),[i,a]=(0,L.useState)(r),l=(0,L.useRef)(r);return(0,L.useEffect)(()=>{r!==l.current&&(l.current=r,a(r))},[r]),(0,s.jsx)("textarea",{value:i,onChange:d=>a(d.target.value),onBlur:()=>{let d=Array.from(new Set(i.split(/[\n,，]/).map(m=>m.trim()).filter(m=>m!==""))).slice(0,50),f=d.join(`
`);a(f),f!==l.current&&(l.current=f,n(d))},rows:2,"aria-label":t,placeholder:o,spellCheck:!1})}function tu(e,n=""){return e==="string"?ii:e==="number"?ma:e==="boolean"?["is","is not"]:Bc.includes(n)?["in","not in"]:n==="size"?ma:Qm.includes(n)||n===""?ii:ii}function Qc(e){let n=e==="file"?"name":"";return{key:n,operator:tu(e,n)[0],value:e==="boolean"?"false":""}}function PS(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}var $S=/\{\{\s*#\s*context\s*#\s*\}\}/;function LS(e,n,t){let o=/(\{\{[\s\S]*?\}\}|\{%[\s\S]*?%\}|\{#[\s\S]*?#\})/g,r=new RegExp(`\\b${PS(n)}\\b`,"g");return e.replace(o,i=>i.replace(r,t))}var yh=(0,L.createContext)({}),nu={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"\u4FDD\u5B58","toolbar.run":"\u8FD0\u884C","toolbar.stop":"\u505C\u6B62","toolbar.monitor":"\u76D1\u63A7","toolbar.knowledge":"\u77E5\u8BC6\u5E93","toolbar.modelVars":"\u6A21\u578B\u53D8\u91CF","toolbar.modelVarsTitle":"\u5DE5\u4F5C\u6D41\u73AF\u5883\u53D8\u91CF\uFF08LLM \u7C7B\u578B\uFF09","toolbar.reload":"\u91CD\u65B0\u52A0\u8F7D","toolbar.untitled":"\u65B0\u5DE5\u4F5C\u6D41","toolbar.dirty":"\u672A\u4FDD\u5B58","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.default":"\u9ED8\u8BA4\u6A21\u677F","toolbar.apps":"\u5DE5\u4F5C\u6D41","toolbar.new":"\u65B0\u5EFA","toolbar.duplicate":"\u590D\u5236","toolbar.duplicateConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u5C06\u590D\u5236\u5DF2\u4FDD\u5B58\u7248\u672C\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F","toolbar.delete":"\u5220\u9664","toolbar.undo":"\u64A4\u9500","toolbar.redo":"\u91CD\u505A","toolbar.deleteConfirm":"\u786E\u5B9A\u5220\u9664\u5F53\u524D\u5DE5\u4F5C\u6D41\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","toolbar.switchConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u5207\u6362\u5DE5\u4F5C\u6D41\uFF1F","toolbar.import":"\u5BFC\u5165 DSL","toolbar.export":"\u5BFC\u51FA DSL","toolbar.importConfirm":"\u5BFC\u5165 Dify DSL \u4F1A\u66FF\u6362\u5F53\u524D\u753B\u5E03\u5185\u5BB9\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5C06\u4E22\u5931\u3002","toolbar.imported":"\u5DF2\u5BFC\u5165 Dify DSL\uFF08\u5C1A\u672A\u4FDD\u5B58\uFF09","toolbar.exported":"\u5DF2\u5BFC\u51FA Dify DSL","toolbar.loading":"\u52A0\u8F7D\u4E2D\u2026","palette.title":"\u8282\u70B9","palette.start":"\u5F00\u59CB","palette.llm":"LLM","palette.agent":"Agent","palette.tool":"\u5DE5\u5177","palette.iteration":"\u8FED\u4EE3","palette.loop":"\u5FAA\u73AF","palette.loopEnd":"\u8DF3\u51FA\u5FAA\u73AF","palette.humanInput":"\u4EBA\u5DE5\u4ECB\u5165","palette.questionClassifier":"\u95EE\u9898\u5206\u7C7B\u5668","palette.parameterExtractor":"\u53C2\u6570\u63D0\u53D6\u5668","palette.aggregator":"\u53D8\u91CF\u805A\u5408\u5668","palette.documentExtractor":"\u6587\u6863\u63D0\u53D6\u5668","palette.listOperator":"\u5217\u8868\u64CD\u4F5C\u7B26","palette.end":"\u8F93\u51FA","palette.answer":"\u56DE\u7B54","palette.startDesc":"\u5DE5\u4F5C\u6D41\u5165\u53E3\u4E0E\u7528\u6237\u8F93\u5165","palette.llmDesc":"\u8C03\u7528 DSH \u6A21\u578B","palette.questionClassifierDesc":"\u7528 LLM \u5C06\u8F93\u5165\u5206\u5230\u9884\u8BBE\u7C7B\u522B","palette.parameterExtractorDesc":"\u4ECE\u8F93\u5165\u4E2D\u63D0\u53D6\u7ED3\u6784\u5316\u53C2\u6570","palette.aggregatorDesc":"\u6309\u987A\u5E8F\u9009\u62E9\u7B2C\u4E00\u4E2A\u53EF\u7528\u53D8\u91CF\uFF0C\u5408\u5E76\u5206\u652F\u7ED3\u679C","palette.documentExtractorDesc":"\u4ECE\u672C\u5730\u6587\u672C/PDF/Office \u6587\u6863\u63D0\u53D6\u6587\u672C","palette.listOperatorDesc":"\u8FC7\u6EE4\u3001\u63D0\u53D6\u3001\u6392\u5E8F\u6216\u622A\u53D6\u6570\u7EC4","palette.endDesc":"\u5C06\u5DE5\u4F5C\u6D41\u7ED3\u679C\u8FD4\u56DE\u7ED9\u8C03\u7528\u8005","palette.answerDesc":"\u7EC8\u7AEF\u8F93\u51FA\u56DE\u7B54\u6587\u672C\uFF08Chatflow \u98CE\u683C\uFF09","palette.hint":"\u70B9\u51FB\u6216\u62D6\u62FD\u8282\u70B9\u5230\u753B\u5E03\uFF0C\u62D6\u62FD\u5706\u70B9\u8FDE\u7EBF\u3002\u9009\u4E2D\u8282\u70B9\u540E\u5728\u53F3\u4FA7\u7F16\u8F91\u3002","palette.clickHint":"\u70B9\u51FB\u6DFB\u52A0\u6216\u62D6\u62FD\u5230\u753B\u5E03","inspector.title":"\u8282\u70B9\u5C5E\u6027","inspector.empty":"\u9009\u62E9\u753B\u5E03\u4E0A\u7684\u8282\u70B9\u4EE5\u7F16\u8F91\u5C5E\u6027\u3002\u4E5F\u53EF\u4EE5\u7528 Backspace / Delete \u5220\u9664\u9009\u4E2D\u7684\u8282\u70B9\u6216\u8FDE\u7EBF\u3002","inspector.titleField":"\u8282\u70B9\u540D\u79F0","inspector.input":"\u7528\u6237\u8F93\u5165","inspector.systemPrompt":"System Prompt\uFF08\u53EF\u9009\uFF09","inspector.prompt":"Prompt \u6A21\u677F","inspector.promptHint":"\u4F7F\u7528 {{input}} \u5F15\u7528\u4E0A\u6E38\u8F93\u51FA\u7684\u6587\u672C\u3002","inspector.promptMessages":"\u63D0\u793A\u6D88\u606F","inspector.promptMessagesHint":"\u6BCF\u6761\u6D88\u606F\u90FD\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u7CFB\u7EDF\u6D88\u606F\u901A\u5E38\u653E\u5728\u6700\u524D\u9762\u3002","inspector.jinja2":"Jinja2","inspector.jinja2ToggleTitle":"\u5207\u6362\u6B64\u6D88\u606F\u7684\u6A21\u677F\u6A21\u5F0F\uFF08\u666E\u901A\u6587\u672C / Jinja2\uFF09","inspector.jinja2ModeHint":"Jinja2 \u6A21\u677F\uFF08Nunjucks \u65B9\u8A00\uFF09\u4F7F\u7528\u6620\u5C04\u7684\u8F93\u5165\u53D8\u91CF\uFF1B\u5F00\u542F\u540E\u672C\u6D88\u606F\u6539\u7528 Jinja2 \u6E32\u67D3\u3002","inspector.jinja2Placeholder":"\u4F8B\u5982\uFF1A{% for item in items %}{{ loop.index }}. {{ item }}{% endfor %}","inspector.jinja2Vars":"Jinja2 \u8F93\u5165\u53D8\u91CF","inspector.jinja2VarsHint":"\u628A\u5DE5\u4F5C\u6D41\u4E2D\u7684\u503C\u6620\u5C04\u4E3A Jinja2 \u53D8\u91CF\uFF0C\u6A21\u677F\u7528 {{ name }} \u5F15\u7528\u3002\u503C\u9700\u662F\u5355\u4E2A\u5F15\u7528\uFF08\u5982 {{input}} \u6216 {{#nodes.<id>.<field>#}}\uFF09\uFF1BJSON \u6570\u7EC4/\u5BF9\u8C61\u4F1A\u81EA\u52A8\u89E3\u6790\u3002\u6A21\u677F\u53EA\u80FD\u770B\u5230\u8FD9\u4E9B\u6620\u5C04\u53D8\u91CF\uFF08\u4E0D\u76F4\u63A5\u63D0\u4F9B input/nodes/vars\uFF09\uFF1B\u91CD\u547D\u540D\u53D8\u91CF\u4F1A\u540C\u6B65\u66FF\u6362\u6A21\u677F\u4E2D\u7684\u53D8\u91CF\u540D\u3002","inspector.jinja2VarName":"\u53D8\u91CF\u540D","inspector.jinja2VarValue":"\u5F15\u7528","inspector.jinja2VarNamePlaceholder":"\u4F8B\u5982 items","inspector.jinja2VarValuePlaceholder":"\u4F8B\u5982 {{input}}","inspector.jinja2AddVar":"+ \u6DFB\u52A0\u8F93\u5165\u53D8\u91CF","inspector.jinja2RemoveVar":"\u5220\u9664","inspector.jinja2NoVars":"\u5C1A\u672A\u6620\u5C04\u8F93\u5165\u53D8\u91CF\uFF1B\u6A21\u677F\u53EA\u80FD\u4F7F\u7528\u5E38\u91CF\u3002","inspector.context":"\u4E0A\u4E0B\u6587","inspector.contextEnabled":"\u542F\u7528\u4E0A\u4E0B\u6587\u53D8\u91CF","inspector.contextVariable":"\u4E0A\u4E0B\u6587\u53D8\u91CF","inspector.contextPlaceholder":"\u4F8B\u5982 {{#nodes.knowledge_1.result#}}","inspector.contextHint":"\u9009\u62E9\u4E00\u4E2A\u4E0A\u6E38\u53D8\u91CF\u4F5C\u4E3A\u4E0A\u4E0B\u6587\uFF08\u5982\u77E5\u8BC6\u68C0\u7D22\u7684 result/text\uFF09\uFF1B\u666E\u901A\u63D0\u793A\u6D88\u606F\u4E2D\u7684 {{#context#}} \u4F1A\u88AB\u66FF\u6362\u4E3A\u8BE5\u503C\u3002Jinja2 \u6D88\u606F\u4E0D\u4F1A\u81EA\u52A8\u66FF\u6362\uFF0C\u8BF7\u5728\u8F93\u5165\u53D8\u91CF\u4E2D\u663E\u5F0F\u6620\u5C04\u3002","inspector.contextInsert":"\u5728\u6700\u540E\u4E00\u6761\u666E\u901A\u7528\u6237\u6D88\u606F\u4E2D\u63D2\u5165 {{#context#}}","inspector.contextNotUsed":"\u5DF2\u542F\u7528\u4E0A\u4E0B\u6587\uFF0C\u4F46\u666E\u901A\u63D0\u793A\u6D88\u606F\u4E2D\u6CA1\u6709 {{#context#}}\uFF1B\u4E0A\u4E0B\u6587\u4E0D\u4F1A\u8FDB\u5165\u63D0\u793A\u8BCD\uFF0C\u5F15\u7528\u6765\u6E90\u4ECD\u4F1A\u8F93\u51FA\u3002","inspector.contextPlaceholderDisabled":"\u63D0\u793A\u8BCD\u5305\u542B {{#context#}}\uFF0C\u4F46\u4E0A\u4E0B\u6587\u672A\u542F\u7528\uFF1B\u6E32\u67D3\u65F6\u4F1A\u66FF\u6362\u4E3A\u7A7A\u6587\u672C\u3002","inspector.contextMissingVariable":"\u5DF2\u542F\u7528\u4E0A\u4E0B\u6587\uFF0C\u4F46\u672A\u586B\u5199\u53D8\u91CF\uFF1B\u5C06\u6309\u7A7A\u4E0A\u4E0B\u6587\u6E32\u67D3\u3002","inspector.contextCitationsHint":"\u82E5\u4E0A\u4E0B\u6587\u5F15\u7528\u77E5\u8BC6\u68C0\u7D22\u8282\u70B9\uFF0C\u5176 sources \u4F1A\u5199\u5165 LLM \u7684 citations \u5B57\u6BB5\uFF0C\u5E76\u5728\u8FD0\u884C\u7ED3\u679C\u4E2D\u663E\u793A\u5F15\u7528\u6765\u6E90\u3002","inspector.vision":"\u89C6\u89C9\uFF08\u56FE\u7247\u8F93\u5165\uFF09","inspector.visionEnabled":"\u542F\u7528\u56FE\u7247\u8F93\u5165\uFF08\u89C6\u89C9\uFF09","inspector.visionPaths":"\u672C\u5730\u56FE\u7247\u8DEF\u5F84\uFF08\u6BCF\u884C\u4E00\u4E2A\uFF09","inspector.visionPlaceholder":"\u4F8B\u5982 C:\\images\\chart.png","inspector.visionHint":"\u8FD0\u884C\u65F6\u8BFB\u53D6\u672C\u5730\u56FE\u7247\u5E76\u4F5C\u4E3A DSH \u56FE\u7247\u5185\u5BB9\u53D1\u9001\uFF1B\u652F\u6301 PNG/JPEG/WebP/GIF\uFF0C\u6700\u591A 8 \u5F20\u3002Dify \u6587\u4EF6\u53D8\u91CF\u4E0D\u8FC1\u79FB\uFF0C\u8FD9\u91CC\u4F7F\u7528\u672C\u5730\u8DEF\u5F84\uFF1B\u6587\u672C\u6A21\u578B\u4F1A\u7531 DSH \u81EA\u52A8\u964D\u7EA7\u4E3A\u5360\u4F4D\u6587\u672C\u3002","inspector.visionEmpty":"\u5DF2\u542F\u7528\u56FE\u7247\u8F93\u5165\uFF0C\u4F46\u672A\u586B\u5199\u56FE\u7247\u8DEF\u5F84\uFF1B\u672C\u6B21\u8FD0\u884C\u4E0D\u4F1A\u53D1\u9001\u56FE\u7247\u3002","inspector.visionDetail":"\u56FE\u7247\u7EC6\u8282","inspector.visionDetailHigh":"\u9AD8","inspector.visionDetailLow":"\u4F4E","inspector.visionDetailHint":"Dify \u517C\u5BB9\u5B57\u6BB5\uFF1B\u5F53\u524D DSH \u7531\u9644\u4EF6\u670D\u52A1\u81EA\u52A8\u5904\u7406\u8BF7\u6C42\u5C3A\u5BF8\uFF0C\u4E0D\u6539\u53D8\u8FD0\u884C\u65F6\u884C\u4E3A\u3002","inspector.messageRole":"\u6D88\u606F\u89D2\u8272","inspector.roleSystem":"\u7CFB\u7EDF","inspector.roleUser":"\u7528\u6237","inspector.roleAssistant":"\u52A9\u624B","inspector.addMessage":"+ \u6DFB\u52A0\u6D88\u606F","inspector.addSystem":"+ \u7CFB\u7EDF","inspector.addUser":"+ \u7528\u6237","inspector.addAssistant":"+ \u52A9\u624B","inspector.moveMessageUp":"\u4E0A\u79FB","inspector.moveMessageDown":"\u4E0B\u79FB","inspector.removeMessage":"\u5220\u9664","inspector.model":"\u6A21\u578B","inspector.modelDefault":"DSH \u9ED8\u8BA4\u6A21\u578B","inspector.modelNone":"\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u6A21\u578B","inspector.endHint":"\u300C\u8F93\u51FA\u300D\u8282\u70B9\u5C06\u914D\u7F6E\u7684\u53D8\u91CF\u5199\u5165\u7ED3\u679C outputs\uFF1B\u672A\u914D\u7F6E\u53D8\u91CF\u65F6\u900F\u4F20\u4E0A\u6E38\u6587\u672C\u3002","inspector.outputs":"\u8F93\u51FA\u53D8\u91CF","inspector.outputsHint":"\u914D\u7F6E\u540E\u8FD0\u884C\u7ED3\u679C\u7684 outputs \u4F1A\u5305\u542B\u8FD9\u4E9B\u952E\uFF1B\u53D8\u91CF\u540D\u5FC5\u987B\u5728\u6574\u4E2A\u5DE5\u4F5C\u6D41\u5185\u552F\u4E00\u3002\u7559\u7A7A\u65F6\u4FDD\u6301\u65E7\u7248\u884C\u4E3A\uFF0C\u76F4\u63A5\u900F\u4F20\u4E0A\u6E38\u6587\u672C\u3002","inspector.outputVariableName":"\u53D8\u91CF\u540D","inspector.outputVariableValue":"\u6570\u636E\u6765\u6E90","inspector.outputVariableType":"\u7C7B\u578B","inspector.outputAddVariable":"+ \u6DFB\u52A0\u8F93\u51FA\u53D8\u91CF","inspector.outputRemoveVariable":"\u5220\u9664","inspector.outputMoveUp":"\u4E0A\u79FB","inspector.outputMoveDown":"\u4E0B\u79FB","inspector.outputEmpty":"\u5C1A\u672A\u914D\u7F6E\u8F93\u51FA\u53D8\u91CF\uFF1B\u8FD0\u884C\u65F6\u900F\u4F20\u4E0A\u6E38\u6587\u672C\u3002","inspector.classifierHint":"\u8FD0\u884C\u65F6\u8C03\u7528\u6A21\u578B\uFF0C\u4ECE\u4E0B\u5217\u5206\u7C7B\u4E2D\u9009\u62E9\u4E00\u4E2A\u5E76\u53EA\u8D70\u8BE5\u5206\u7C7B\u7684\u51FA\u7EBF\u3002\u4E0B\u6E38\u8F93\u5165\u4E3A class_name\uFF1B\u53EF\u7528\u53D8\u91CF\uFF1Aclass_name\u3001class_label\u3001class_id\u3001usage\u3002\u6BCF\u4E2A\u5206\u7C7B\u90FD\u8981\u8FDE\u63A5\u4E00\u6761\u51FA\u7EBF\uFF0C\u672A\u8FDE\u63A5\u65F6\u547D\u4E2D\u4F1A\u62A5\u9519\u3002","inspector.classifierQuery":"\u8F93\u5165\u53D8\u91CF","inspector.classifierQueryHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.classifierInstruction":"\u5206\u7C7B\u6307\u4EE4\uFF08\u53EF\u9009\uFF09","inspector.classifierInstructionHint":"\u8865\u5145\u5224\u65AD\u89C4\u5219\uFF0C\u53EF\u5F15\u7528\u53D8\u91CF\uFF1B\u4F1A\u968F\u5206\u7C7B\u5217\u8868\u4E00\u8D77\u4EA4\u7ED9\u6A21\u578B\u3002","inspector.classifierClasses":"\u5206\u7C7B","inspector.classifierClassesHint":"\u7C7B\u522B\u63CF\u8FF0\u7528\u4E8E\u63D0\u793A\u6A21\u578B\u5E76\u4F5C\u4E3A class_name \u8F93\u51FA\uFF1B\u5206\u652F\u6807\u7B7E\u7528\u4E8E\u754C\u9762\u548C class_label \u8F93\u51FA\u3002\u6BCF\u4E2A\u5206\u7C7B\u7684 id \u662F\u4E00\u6761\u51FA\u7EBF\uFF0C\u5220\u9664\u5206\u7C7B\u4F1A\u540C\u65F6\u5220\u9664\u5176\u8FDE\u7EBF\u3002","inspector.classifierClassLabel":"\u5206\u652F\u6807\u7B7E","inspector.classifierClassLabelPlaceholder":"\u4F8B\u5982\uFF1A\u6570\u5B66","inspector.classifierClassName":"\u7C7B\u522B\u63CF\u8FF0","inspector.classifierClassNamePlaceholder":"\u63CF\u8FF0\u8BE5\u5206\u7C7B\u9002\u7528\u7684\u8F93\u5165\uFF0C\u4F8B\u5982\uFF1A\u6570\u5B66\u8BA1\u7B97\u6216\u903B\u8F91\u95EE\u9898","inspector.classifierAddClass":"+ \u6DFB\u52A0\u5206\u7C7B","inspector.classifierRemoveClass":"\u5220\u9664","inspector.classifierMoveUp":"\u4E0A\u79FB","inspector.classifierMoveDown":"\u4E0B\u79FB","inspector.classifierDefaultLabel":"\u5206\u7C7B","inspector.classifierModelHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u8BBE\u7F6E\u6A21\u578B\u3001\u6E29\u5EA6\u3001\u6700\u5927 Token \u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.extractorHint":"\u8C03\u7528\u6A21\u578B\u4ECE\u8F93\u5165\u4E2D\u63D0\u53D6\u53C2\u6570\u3002\u6BCF\u4E2A\u53C2\u6570\u4F5C\u4E3A\u8F93\u51FA\u5B57\u6BB5\uFF1B\u4E0B\u6E38\u8F93\u5165\u4E3A\u5168\u90E8\u53C2\u6570\u7684 JSON\u3002\u53EF\u7528\u53D8\u91CF\uFF1A\u5404\u53C2\u6570\u540D\u3001__is_success\u3001__reason\u3001__usage\uFF1B\u6210\u529F\u65F6 __is_success \u4E3A 1\u3002","inspector.extractorQuery":"\u8F93\u5165\u53D8\u91CF","inspector.extractorQueryHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.extractorInstruction":"\u6307\u4EE4\uFF08\u53EF\u9009\uFF09","inspector.extractorInstructionHint":"\u8865\u5145\u63D0\u53D6\u89C4\u5219\uFF0C\u53EF\u5F15\u7528\u53D8\u91CF\u3002","inspector.extractorParameters":"\u63D0\u53D6\u53C2\u6570","inspector.extractorParametersHint":"\u540D\u79F0\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u6700\u957F 30 \u5B57\u7B26\uFF1B\u63CF\u8FF0\u4F1A\u968F Schema \u53D1\u7ED9\u6A21\u578B\uFF1B\u5FC5\u586B\u7528\u4E8E\u6A21\u578B\u63D0\u793A\u4E0E\u7ED3\u679C\u6821\u9A8C\u3002","inspector.extractorAddParameter":"+ \u6DFB\u52A0\u63D0\u53D6\u53C2\u6570","inspector.extractorRemoveParameter":"\u5220\u9664","inspector.extractorMoveUp":"\u4E0A\u79FB","inspector.extractorMoveDown":"\u4E0B\u79FB","inspector.extractorParameterName":"\u540D\u79F0","inspector.extractorParameterType":"\u7C7B\u578B","inspector.extractorParameterDescription":"\u63CF\u8FF0","inspector.extractorParameterRequired":"\u5FC5\u586B","inspector.extractorParameterOptions":"\u679A\u4E3E\u9009\u9879\uFF08\u9017\u53F7\u5206\u9694\uFF0C\u53EF\u9009\uFF09","inspector.extractorParameterOptionsHint":"\u4EC5\u5B57\u7B26\u4E32\u7C7B\u578B\u4F7F\u7528\uFF1B\u586B\u5199\u540E\u4F5C\u4E3A\u6A21\u578B\u679A\u4E3E\u7EA6\u675F\u4E0E\u7ED3\u679C\u6821\u9A8C\uFF0C\u5BFC\u51FA\u4E3A select \u7C7B\u578B\u3002","inspector.extractorParameterDescriptionPlaceholder":"\u63CF\u8FF0\u8981\u63D0\u53D6\u7684\u53C2\u6570\uFF0C\u4F8B\u5982\uFF1A\u7528\u6237\u59D3\u540D","inspector.extractorParameterDefaultDescription":"\u8BF7\u63CF\u8FF0\u8981\u63D0\u53D6\u7684\u53C2\u6570","inspector.extractorEmpty":"\u5C1A\u672A\u914D\u7F6E\u63D0\u53D6\u53C2\u6570\uFF1B\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u540E\u624D\u80FD\u4FDD\u5B58\u548C\u8FD0\u884C\u3002","inspector.extractorModelHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u8BBE\u7F6E\u6A21\u578B\u3001\u6E29\u5EA6\u3001\u6700\u5927 Token \u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.aggregatorHint":"\u6309\u53D8\u91CF\u5217\u8868\u987A\u5E8F\u9009\u62E9\u7B2C\u4E00\u4E2A\u5DF2\u6267\u884C\u7684\u53D8\u91CF\uFF0C\u672A\u6267\u884C\u5206\u652F\u7684\u53D8\u91CF\u4F1A\u88AB\u8DF3\u8FC7\u3002\u672A\u5206\u7EC4\u65F6\u8F93\u51FA output\uFF1B\u5F00\u542F\u805A\u5408\u5206\u7EC4\u540E\u8F93\u51FA <\u5206\u7EC4\u540D>.output\uFF0C\u4E3B\u8F93\u51FA\u53D6\u7B2C\u4E00\u4E2A\u547D\u4E2D\u5206\u7EC4\u7684\u503C\u3002\u82E5\u6CA1\u6709\u4EFB\u4F55\u5019\u9009\u53D8\u91CF\u53EF\u7528\uFF0C\u8282\u70B9\u6210\u529F\u4F46\u8F93\u51FA\u4E3A\u7A7A\uFF08\u4E0D\u5199\u5165 output \u5B57\u6BB5\uFF09\u3002","inspector.aggregatorOutputType":"\u8F93\u51FA\u7C7B\u578B\uFF08\u63D0\u793A\uFF09","inspector.aggregatorOutputTypeHint":"\u7528\u4E8E DSL \u4E0E\u7F16\u8F91\u5668\u63D0\u793A\uFF1B\u8FD0\u884C\u65F6\u4FDD\u7559\u6240\u9009\u53D8\u91CF\u7684\u503C\u3002","inspector.aggregatorVariables":"\u53D8\u91CF\uFF08\u6309\u4F18\u5148\u7EA7\u6392\u5E8F\uFF09","inspector.aggregatorVariablesHint":"\u6BCF\u9879\u5FC5\u987B\u662F\u5355\u4E2A\u5F15\u7528\uFF1B\u6309\u987A\u5E8F\u9009\u62E9\u7B2C\u4E00\u4E2A\u53EF\u89E3\u6790\u7684\u5F15\u7528\u3002\u53EF\u7528\u53D8\u91CF\u4F1A\u5728\u4E0B\u65B9\u5217\u51FA\u3002","inspector.aggregatorVariablePlaceholder":"\u4F8B\u5982\uFF1A{{#nodes.tpl_a.text#}}","inspector.aggregatorAddVariable":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.aggregatorRemoveVariable":"\u5220\u9664","inspector.aggregatorMoveUp":"\u4E0A\u79FB","inspector.aggregatorMoveDown":"\u4E0B\u79FB","inspector.aggregatorEmpty":"\u5C1A\u672A\u6DFB\u52A0\u53D8\u91CF\uFF1B\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u540E\u624D\u80FD\u4FDD\u5B58\u548C\u8FD0\u884C\u3002","inspector.aggregatorGroupEnabled":"\u542F\u7528\u805A\u5408\u5206\u7EC4","inspector.aggregatorGroupEnabledHint":"\u5F00\u542F\u540E\u53EF\u540C\u65F6\u805A\u5408\u591A\u7EC4\u53D8\u91CF\uFF1B\u6BCF\u7EC4\u5355\u72EC\u9009\u62E9\u7B2C\u4E00\u4E2A\u53EF\u7528\u8F93\u5165\u3002\u4E0B\u6E38\u5F15\u7528 {{#nodes.<id>.<\u5206\u7EC4\u540D>.output#}}\u3002","inspector.aggregatorGroups":"\u5206\u7EC4","inspector.aggregatorAddGroup":"+ \u6DFB\u52A0\u5206\u7EC4","inspector.aggregatorGroupName":"\u5206\u7EC4\u540D","inspector.aggregatorGroupRemove":"\u5220\u9664\u5206\u7EC4","inspector.aggregatorGroupHint":"\u5206\u7EC4\u540D\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u6700\u957F 30 \u5B57\u7B26\u4E14\u552F\u4E00\uFF1B\u4FEE\u6539\u5206\u7EC4\u540D\u4E0D\u4F1A\u81EA\u52A8\u66F4\u65B0\u4E0B\u6E38\u5F15\u7528\u3002","inspector.documentHint":"\u8BFB\u53D6\u672C\u5730\u6587\u4EF6\u5E76\u63D0\u53D6\u6587\u672C\u3002\u8F93\u5165\u53EF\u89E3\u6790\u4E3A\u5355\u4E2A\u8DEF\u5F84\u6216 JSON \u5B57\u7B26\u4E32\u6570\u7EC4\uFF1BPDF/DOCX/XLSX/PPTX \u7531 DSH \u672C\u5730 Python \u8F85\u52A9\u63D0\u53D6\uFF0C\u6587\u672C\u7C7B\u683C\u5F0F\u5728 Node \u5185\u5904\u7406\u3002\u5355\u6587\u4EF6\u4E0A\u9650 20 MB\uFF1B\u8F93\u5165\u4E3A\u7A7A\u65F6\u8282\u70B9\u6210\u529F\u8FD4\u56DE\u7A7A\u6587\u672C\u3002","inspector.documentSource":"\u8F93\u5165\u53D8\u91CF\uFF08\u672C\u5730\u8DEF\u5F84\u6216 JSON \u6570\u7EC4\uFF09","inspector.documentSourceHint":'\u652F\u6301\u6A21\u677F\uFF0C\u5982 {{input}} \u6216 {{#nodes.start.input#}}\u3002\u7ED3\u679C\u53EF\u4E3A\u5355\u4E2A\u672C\u5730\u8DEF\u5F84\uFF0C\u6216 JSON \u5B57\u7B26\u4E32\u6570\u7EC4\uFF08\u4F8B\u5982 ["C:/docs/a.pdf","C:/docs/b.docx"]\uFF09\uFF1B\u76F8\u5BF9\u8DEF\u5F84\u6309 Host \u8FDB\u7A0B\u5DE5\u4F5C\u76EE\u5F55\u89E3\u6790\u3002',"inspector.documentFormatsHint":"\u652F\u6301 txt/md/html/xml/log/ini/toml/\u4EE3\u7801\u6587\u672C\uFF0C\u4EE5\u53CA json\u3001yaml/yml\u3001csv/tsv\uFF1B\u53E6\u6709 pdf\uFF08pypdf\uFF09\u3001docx\uFF08python-docx\uFF09\u3001xlsx\uFF08openpyxl\uFF09\u3001pptx\uFF08python-pptx\uFF09\u3002\u4E0D\u652F\u6301 doc/xls/ppt/\u56FE\u7247/\u97F3\u89C6\u9891\u3002","inspector.listHint":"\u8F93\u5165\u9700\u89E3\u6790\u4E3A JSON \u6570\u7EC4\u6587\u672C\u3002\u6309 \u8FC7\u6EE4 \u2192 \u53D6\u7B2C N \u9879 \u2192 \u6392\u5E8F \u2192 \u53D6\u524D N \u9879 \u7684\u987A\u5E8F\u5904\u7406\uFF1B\u7A7A\u6570\u7EC4\u4F1A\u8DF3\u8FC7\u5168\u90E8\u64CD\u4F5C\u3002\u5143\u7D20\u7C7B\u578B\u51B3\u5B9A\u4E25\u683C\u6821\u9A8C\u4E0E\u53EF\u7528\u8FD0\u7B97\u7B26\u3002","inspector.listSource":"\u8F93\u5165\u53D8\u91CF\uFF08JSON \u6570\u7EC4\uFF09","inspector.listSourceHint":"\u652F\u6301\u6A21\u677F\uFF0C\u5982 {{input}} \u6216 {{#nodes.<id>.result#}}\uFF1B\u89E3\u6790\u7ED3\u679C\u5FC5\u987B\u662F JSON \u6570\u7EC4\u6587\u672C\u3002","inspector.listItemType":"\u5143\u7D20\u7C7B\u578B","inspector.listItemTypeHint":"\u8FD0\u884C\u65F6\u6309\u8BE5\u7C7B\u578B\u4E25\u683C\u6821\u9A8C\u6570\u7EC4\u5143\u7D20\uFF0C\u4E0D\u5339\u914D\u8FD4\u56DE LIST_SOURCE_TYPE_MISMATCH\u3002","inspector.listFilter":"\u8FC7\u6EE4\u6761\u4EF6","inspector.listFilterEnabled":"\u542F\u7528\u8FC7\u6EE4","inspector.listFilterAdd":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.listFilterRemove":"\u5220\u9664","inspector.listFilterKey":"\u6587\u4EF6\u5B57\u6BB5","inspector.listFilterOperator":"\u8FD0\u7B97\u7B26","inspector.listFilterValue":"\u6BD4\u8F83\u503C","inspector.listFilterEmpty":"\u542F\u7528\u8FC7\u6EE4\u4F46\u672A\u914D\u7F6E\u6761\u4EF6\u65F6\uFF0C\u7ED3\u679C\u4E3A\u7A7A\u6570\u7EC4\uFF08\u4E0E\u53C2\u8003\u5B9E\u73B0\u4E00\u81F4\uFF09\u3002","inspector.listConditionValuePlaceholder":"\u6BD4\u8F83\u503C\uFF08\u652F\u6301\u53D8\u91CF\uFF09","inspector.listFileListPlaceholder":'\u5217\u8868\u503C\uFF0C\u5982 ["image"] \u6216 image,document',"inspector.listExtract":"\u53D6\u7B2C N \u9879","inspector.listExtractEnabled":"\u542F\u7528\u53D6\u7B2C N \u9879","inspector.listExtractSerial":"\u5E8F\u53F7\uFF081 \u8D77\uFF0C\u652F\u6301\u6A21\u677F\uFF09","inspector.listExtractHint":"\u5728\u8FC7\u6EE4\u4E4B\u540E\u3001\u6392\u5E8F/\u622A\u53D6\u4E4B\u524D\u53D6\u5355\u9879\uFF1B\u8D8A\u754C\u6216\u975E\u6CD5\u5E8F\u53F7\u8FD4\u56DE LIST_INVALID_INDEX\u3002","inspector.listOrder":"\u6392\u5E8F","inspector.listOrderEnabled":"\u542F\u7528\u6392\u5E8F","inspector.listOrderDirection":"\u65B9\u5411","inspector.listOrderAsc":"\u5347\u5E8F","inspector.listOrderDesc":"\u964D\u5E8F","inspector.listOrderKey":"\u6587\u4EF6\u5B57\u6BB5","inspector.listOrderHint":"\u5B57\u7B26\u4E32\u6309 Unicode \u7801\u70B9\uFF0C\u6570\u5B57/\u5E03\u5C14\u6309\u503C\uFF1B\u6587\u4EF6\u6570\u7EC4\u6309\u9009\u5B9A\u5B57\u6BB5\u3002","inspector.listLimit":"\u53D6\u524D N \u9879","inspector.listLimitEnabled":"\u542F\u7528\u53D6\u524D N \u9879","inspector.listLimitSize":"\u6570\u91CF","inspector.listLimitHint":"0 \u8FD4\u56DE\u7A7A\u6570\u7EC4\uFF1B\u8D1F\u503C\u4E0D\u9650\u5236\u3002","inspector.listOutputHint":"\u8F93\u51FA\uFF1Aresult\uFF08JSON \u6570\u7EC4\u6587\u672C\uFF0C\u7B49\u4E8E\u4E3B\u8F93\u51FA\uFF09\u3001first_record\u3001last_record\u3001count\u3002\u7A7A\u6570\u7EC4\u7684 first_record/last_record \u4E3A\u7A7A\u5B57\u7B26\u4E32\u3002","inspector.answer":"\u56DE\u7B54\u5185\u5BB9","inspector.answerHint":"\u652F\u6301\u53D8\u91CF\uFF08\u5982 {{input}}\u3001{{#nodes.<id>.text#}}\uFF09\uFF1B\u300C\u56DE\u7B54\u300D\u662F\u7EC8\u7AEF\u8282\u70B9\uFF0C\u6CA1\u6709\u51FA\u7EBF\uFF1B\u53EF\u540C\u65F6\u5B58\u5728\u591A\u4E2A\u56DE\u7B54\u5206\u652F\u3002","inspector.delete":"\u5220\u9664\u8282\u70B9","inspector.runTo":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","inspector.runToHint":"\u4ECE\u300C\u5F00\u59CB\u300D\u6CBF\u5F53\u524D\u6709\u6548\u8DEF\u5F84\u6267\u884C\u5230\u672C\u8282\u70B9\uFF1B\u4E0D\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E5F\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","inspector.runSingle":"\u4EC5\u8FD0\u884C\u8282\u70B9","inspector.runSingleHint":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF0C\u4E0D\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF1B\u624B\u52A8\u63D0\u4F9B\u8F93\u5165\uFF0C\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","run.title":"\u8FD0\u884C\u7ED3\u679C","run.hint":"\u70B9\u51FB\u300C\u8FD0\u884C\u300D\u6267\u884C\u5DE5\u4F5C\u6D41\u3002","run.empty":"\uFF08\u6A21\u578B\u8FD4\u56DE\u4E3A\u7A7A\uFF09","run.clear":"\u6E05\u7A7A","run.history":"\u5386\u53F2","run.historyTitle":"\u8FD0\u884C\u5386\u53F2","run.historyView":"\u5386\u53F2\u8BB0\u5F55","run.historySuccess":"\u6210\u529F","run.historyFailed":"\u5931\u8D25","run.historyEmpty":"\u6682\u65E0\u8FD0\u884C\u5386\u53F2","run.historyStream":"\u6D41\u5F0F","run.historySchedule":"\u5B9A\u65F6","run.historyWebhook":"Webhook","run.historyIntegration":"\u96C6\u6210","run.clearHistory":"\u6E05\u7A7A\u5386\u53F2","run.clearHistoryConfirm":"\u786E\u5B9A\u6E05\u7A7A\u5F53\u524D\u5DE5\u4F5C\u6D41\u7684\u5168\u90E8\u8FD0\u884C\u5386\u53F2\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","run.backToResult":"\u8FD4\u56DE\u8FD0\u884C\u7ED3\u679C","run.previewOutput":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","run.previewHint":"\u4EC5\u6267\u884C\u5230\u8BE5\u8282\u70B9\uFF08\u672A\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","run.singleOutput":"\u4EC5\u8FD0\u884C\u8282\u70B9","run.singleHint":"\u4EC5\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF08\u672A\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","single.title":"\u4EC5\u8FD0\u884C\u8282\u70B9","single.desc":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF1B\u4E0D\u4F1A\u8FD0\u884C\u4E0A\u6E38\u6216\u4E0B\u6E38\u8282\u70B9\u3002","single.input":"\u8F93\u5165\uFF08\u4F5C\u4E3A\u8BE5\u8282\u70B9\u7684 input\uFF09","single.note":"\u4E0A\u6E38\u8282\u70B9\u8F93\u51FA\u4E0E\u53D8\u91CF\u4E0A\u4E0B\u6587\u4E3A\u7A7A\uFF1B\u5F15\u7528\u4E0A\u6E38\u8282\u70B9\u6216\u53D8\u91CF\u7684\u6A21\u677F\u53EF\u80FD\u62A5\u9519\u3002","single.run":"\u8FD0\u884C","single.cancel":"\u53D6\u6D88","run.stop":"\u505C\u6B62\u8FD0\u884C","run.cancelled":"\u8FD0\u884C\u5DF2\u53D6\u6D88","run.awaitingHuman":"\u7B49\u5F85\u4EBA\u5DE5\u8F93\u5165","run.humanTitle":"\u5F85\u5904\u7406\u4EBA\u5DE5\u8F93\u5165","run.humanHint":"\u8BF7\u586B\u5199\u8868\u5355\u5E76\u9009\u62E9\u52A8\u4F5C\u7EE7\u7EED\uFF1B\u6062\u590D\u4F7F\u7528\u6682\u505C\u65F6\u7684\u5DE5\u4F5C\u6D41\u5FEB\u7167\u3002","run.humanExpires":"\u6709\u6548\u81F3","run.humanCancel":"\u653E\u5F03\u7B49\u5F85","run.humanCancelled":"\u5DF2\u653E\u5F03\u7B49\u5F85\uFF0C\u672C\u6B21\u8FD0\u884C\u672A\u5199\u5165\u5386\u53F2","run.humanNoActions":"\u8BE5\u8282\u70B9\u6CA1\u6709\u914D\u7F6E\u52A8\u4F5C\u6309\u94AE\uFF0C\u65E0\u6CD5\u63D0\u4EA4\u3002","run.humanNoFields":"\u8BE5\u8868\u5355\u65E0\u9700\u586B\u5199\u5B57\u6BB5\uFF0C\u8BF7\u9009\u62E9\u52A8\u4F5C\u3002","run.humanSelectPlaceholder":"\u8BF7\u9009\u62E9\u2026","run.humanFilePlaceholder":"\u672C\u5730\u6587\u4EF6\u8DEF\u5F84\uFF0C\u5982 C:\\docs\\a.pdf","run.humanFileListPlaceholder":'JSON \u8DEF\u5F84\u6570\u7EC4\uFF0C\u5982 ["C:\\\\docs\\\\a.pdf"]',"run.humanFieldInvalid":"\u8BF7\u68C0\u67E5\u8868\u5355\u5B57\u6BB5\u540E\u518D\u63D0\u4EA4","run.humanPending":"\u5F85\u5904\u7406\u4EBA\u5DE5\u8F93\u5165","run.nodeWaiting":"\u7B49\u5F85\u8F93\u5165","run.humanSnapshot":"\u6682\u505C\u5FEB\u7167","run.integrationFired":"\u96C6\u6210\u4E8B\u4EF6\u5DF2\u89E6\u53D1","monitor.title":"\u8FD0\u884C\u76D1\u63A7","monitor.subtitle":"\u57FA\u4E8E\u4FDD\u7559\u7684\u8FD0\u884C\u5386\u53F2","monitor.retention":"\u6BCF\u5DE5\u4F5C\u6D41\u4FDD\u7559\u6700\u8FD1 20 \u6B21\u8FD0\u884C","monitor.refresh":"\u5237\u65B0","monitor.close":"\u5173\u95ED","monitor.loading":"\u6B63\u5728\u52A0\u8F7D\u76D1\u63A7\u6570\u636E\u2026","monitor.error":"\u76D1\u63A7\u6570\u636E\u52A0\u8F7D\u5931\u8D25","monitor.empty":"\u6682\u65E0\u8FD0\u884C\u6570\u636E","monitor.totalRuns":"\u603B\u8FD0\u884C\u6B21\u6570","monitor.successRate":"\u6210\u529F\u7387","monitor.avgDuration":"\u5E73\u5747\u8017\u65F6","monitor.totalTokens":"Token \u603B\u91CF","monitor.success":"\u6210\u529F","monitor.failed":"\u5931\u8D25","monitor.cancelled":"\u5DF2\u53D6\u6D88","monitor.appsWithRuns":"\u6709\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41","monitor.totalDuration":"\u603B\u8017\u65F6","monitor.inputTokens":"\u8F93\u5165","monitor.outputTokens":"\u8F93\u51FA","monitor.byWorkflow":"\u6309\u5DE5\u4F5C\u6D41","monitor.recentRuns":"\u6700\u8FD1\u8FD0\u884C","monitor.appColumn":"\u5DE5\u4F5C\u6D41","monitor.runs":"\u8FD0\u884C","monitor.rate":"\u6210\u529F\u7387","monitor.avg":"\u5E73\u5747\u8017\u65F6","monitor.tokens":"Token","monitor.lastRun":"\u6700\u8FD1\u8FD0\u884C","kb.title":"\u77E5\u8BC6\u5E93","kb.subtitle":"\u672C\u5730\u6587\u6863 \xB7 \u5206\u5757 \xB7 BM25 \u8BCD\u6CD5\u68C0\u7D22\uFF08v1\uFF09","kb.refresh":"\u5237\u65B0","kb.close":"\u5173\u95ED","kb.name":"\u540D\u79F0","kb.description":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","kb.create":"\u65B0\u5EFA\u77E5\u8BC6\u5E93","kb.empty":"\u8FD8\u6CA1\u6709\u77E5\u8BC6\u5E93\uFF0C\u5148\u521B\u5EFA\u4E00\u4E2A\u3002","kb.selectHint":"\u9009\u62E9\u5DE6\u4FA7\u7684\u77E5\u8BC6\u5E93\u67E5\u770B\u6587\u6863\u4E0E\u68C0\u7D22\u6D4B\u8BD5\u3002","kb.documents":"\u6587\u6863","kb.addDoc":"\u6DFB\u52A0\u6587\u6863","kb.docTitle":"\u6587\u6863\u6807\u9898\uFF08\u53EF\u9009\uFF09","kb.docText":"\u6587\u6863\u5185\u5BB9\uFF08\u7EAF\u6587\u672C\uFF09","kb.docTitlePlaceholder":"\u4F8B\u5982\uFF1A\u4EA7\u54C1\u8BF4\u660E","kb.docTextPlaceholder":"\u7C98\u8D34\u8981\u5165\u5E93\u7684\u7EAF\u6587\u672C\u5185\u5BB9\u2026","kb.docAdd":"\u6DFB\u52A0\u6587\u6863","kb.docDelete":"\u5220\u9664","kb.docDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u6587\u6863\uFF1F","kb.kbDelete":"\u5220\u9664\u77E5\u8BC6\u5E93","kb.kbDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u77E5\u8BC6\u5E93\u53CA\u5176\u5168\u90E8\u6587\u6863\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","kb.chunks":"\u5757","kb.noDocs":"\u6682\u65E0\u6587\u6863","kb.testTitle":"\u68C0\u7D22\u6D4B\u8BD5","kb.query":"\u67E5\u8BE2","kb.queryPlaceholder":"\u8F93\u5165\u8981\u68C0\u7D22\u7684\u95EE\u9898\u6216\u5173\u952E\u8BCD\u2026","kb.topK":"Top K","kb.search":"\u68C0\u7D22","kb.searching":"\u68C0\u7D22\u4E2D\u2026","kb.noHits":"\u6CA1\u6709\u547D\u4E2D\u7ED3\u679C","kb.score":"\u5F97\u5206","kb.totalChunks":"\u603B\u5757\u6570","kb.loading":"\u52A0\u8F7D\u4E2D\u2026","kb.nameRequired":"\u8BF7\u8F93\u5165\u77E5\u8BC6\u5E93\u540D\u79F0","kb.textRequired":"\u8BF7\u8F93\u5165\u6587\u6863\u5185\u5BB9","kb.queryRequired":"\u8BF7\u8F93\u5165\u67E5\u8BE2\u5185\u5BB9","kb.pickFile":"\u8BFB\u53D6\u6587\u672C\u6587\u4EF6","kb.pickFileHint":"\u652F\u6301 .txt / .md / .json / .csv / .log\uFF08\u2264300,000 \u5B57\u7B26\uFF09","kb.fileEmpty":"\u6587\u4EF6\u5185\u5BB9\u4E3A\u7A7A","kb.fileTooLarge":"\u6587\u4EF6\u8D85\u8FC7 300,000 \u5B57\u7B26\u4E0A\u9650","kb.fileReadFailed":"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25","run.step":"\u8282\u70B9","run.output":"\u6700\u7EC8\u8F93\u51FA","run.live":"\u5B9E\u65F6\u8F93\u51FA","run.liveWaiting":"\u7B49\u5F85\u6A21\u578B\u8F93\u51FA\u2026","run.reasoning":"\u63A8\u7406\u8FC7\u7A0B","run.citations":"\u5F15\u7528\u6765\u6E90","run.classBranch":"\u5206\u7C7B","run.extractFailed":"\u63D0\u53D6\u6821\u9A8C\u672A\u901A\u8FC7","run.outputs":"\u8F93\u51FA\u53D8\u91CF","run.nodeRunning":"\u6267\u884C\u4E2D\u2026","run.nodeDone":"\u5B8C\u6210","run.nodeError":"\u5F02\u5E38","run.retrying":"\u91CD\u8BD5\u4E2D","run.retries":"\u91CD\u8BD5","run.fallbackDefault":"\u9ED8\u8BA4\u503C","run.fallbackFailBranch":"\u5F02\u5E38\u5206\u652F","run.defaultInput":"\u8BF7\u8F93\u5165\u8981\u5904\u7406\u7684\u5185\u5BB9","run.confirmReload":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u91CD\u65B0\u52A0\u8F7D\uFF1F","status.loading":"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u2026","status.saved":"\u5DF2\u4FDD\u5B58","status.running":"\u6B63\u5728\u8FD0\u884C\u2026","status.resumingHuman":"\u6B63\u5728\u6062\u590D\u4EBA\u5DE5\u8F93\u5165\u2026","status.integrationTesting":"\u6B63\u5728\u89E6\u53D1\u96C6\u6210\u4E8B\u4EF6\u2026","status.runningTo":"\u6B63\u5728\u8FD0\u884C\u5230\u8282\u70B9","status.runningSingle":"\u6B63\u5728\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.done":"\u8FD0\u884C\u5B8C\u6210","status.ranTo":"\u5DF2\u8FD0\u884C\u5230\u8282\u70B9","status.ranSingle":"\u5DF2\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.dirty":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","palette.section.basic":"\u57FA\u7840","palette.section.trigger":"\u89E6\u53D1\u5668","palette.triggerSchedule":"\u5B9A\u65F6\u89E6\u53D1\u5668","palette.triggerScheduleDesc":"\u6309 Cron \u6216\u53EF\u89C6\u5316\u8BA1\u5212\u81EA\u52A8\u8FD0\u884C\u5DE5\u4F5C\u6D41","palette.triggerIntegration":"\u96C6\u6210\u89E6\u53D1\u5668","palette.triggerIntegrationDesc":"\u63A5\u6536\u672C\u5730\u4E8B\u4EF6\u5E76\u6309\u8F93\u51FA Schema \u6CE8\u5165\u5DE5\u4F5C\u6D41","palette.section.model":"\u6A21\u578B","palette.section.logic":"\u903B\u8F91\u4E0E\u6570\u636E","palette.template":"\u6A21\u677F","palette.templateDesc":"\u62FC\u88C5\u6587\u672C\u4E0E\u53D8\u91CF","palette.ifElse":"\u6761\u4EF6\u5206\u652F","palette.ifElseDesc":"\u6309\u6761\u4EF6\u8D70 true / false \u5206\u652F","palette.assigner":"\u53D8\u91CF\u8D4B\u503C","palette.assignerDesc":"\u5199\u5165\u5DE5\u4F5C\u6D41\u53D8\u91CF\u4F9B\u4E0B\u6E38\u5F15\u7528","inspector.nodeId":"\u8282\u70B9 ID","inspector.template":"\u6A21\u677F","inspector.templateHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.text#}}\u3001{{#vars.<name>#}}\u3002","inspector.varHint":"\u53D8\u91CF\u5199\u6CD5\uFF1A{{input}} \u4E3A\u4E0A\u6E38\u8F93\u51FA\uFF1B{{#nodes.<id>.text#}} \u5F15\u7528\u8282\u70B9\u8F93\u51FA\uFF1B{{#vars.<name>#}} \u5F15\u7528\u53D8\u91CF\u3002","inspector.ifElseHint":"\u6761\u4EF6\u6210\u7ACB\u8D70 true \u51FA\u53E3\uFF0C\u5426\u5219\u8D70 false \u51FA\u53E3\u3002","inspector.logic":"\u6761\u4EF6\u7EC4\u5408","inspector.logicAnd":"\u5168\u90E8\u6EE1\u8DB3\uFF08AND\uFF09","inspector.logicOr":"\u4EFB\u4E00\u6EE1\u8DB3\uFF08OR\uFF09","inspector.condition":"\u6761\u4EF6","inspector.conditionLeft":"\u5DE6\u503C","inspector.conditionOperator":"\u6BD4\u8F83","inspector.conditionRight":"\u53F3\u503C","inspector.addCondition":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.remove":"\u5220\u9664","inspector.assignments":"\u53D8\u91CF\u8D4B\u503C","inspector.assignmentName":"\u53D8\u91CF\u540D","inspector.assignmentValue":"\u503C","inspector.addAssignment":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.assignerHint":"\u6309\u987A\u5E8F\u8D4B\u503C\uFF0C\u4E0B\u6E38\u53EF\u7528 {{#vars.<name>#}} \u8BFB\u53D6\u3002","operator.equals":"\u7B49\u4E8E","operator.notEquals":"\u4E0D\u7B49\u4E8E","operator.contains":"\u5305\u542B","operator.notContains":"\u4E0D\u5305\u542B","operator.startsWith":"\u5F00\u5934\u662F","operator.endsWith":"\u7ED3\u5C3E\u662F","operator.isEmpty":"\u4E3A\u7A7A","operator.isNotEmpty":"\u4E0D\u4E3A\u7A7A","operator.gt":"\u5927\u4E8E\uFF08\u6570\u5B57\uFF09","operator.lt":"\u5C0F\u4E8E\uFF08\u6570\u5B57\uFF09","operator.gte":"\u5927\u4E8E\u7B49\u4E8E","operator.lte":"\u5C0F\u4E8E\u7B49\u4E8E","run.variables":"\u53D8\u91CF","run.branchTrue":"true \u5206\u652F","run.branchFalse":"false \u5206\u652F","run.iterationItem":"\u8FED\u4EE3","run.loopItem":"\u5FAA\u73AF","palette.section.code":"\u4EE3\u7801\u4E0E\u7F51\u7EDC","palette.code":"\u4EE3\u7801","palette.codeDesc":"\u8FD0\u884C Python / JavaScript \u7247\u6BB5","palette.http":"HTTP","palette.httpDesc":"\u53D1\u8D77\u53D7\u63A7 HTTP \u8BF7\u6C42","palette.agentDesc":"\u8FD0\u884C\u771F\u5B9E DSH Agent\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09","palette.toolDesc":"\u901A\u8FC7 DSH Agent \u5DE5\u5177\u5FAA\u73AF\u5B8C\u6210\u5DE5\u5177\u4EFB\u52A1","palette.iterationDesc":"\u5BF9\u6570\u7EC4\u7684\u6BCF\u4E2A\u5143\u7D20\u6267\u884C\u987A\u5E8F\u6B65\u9AA4","palette.loopDesc":"\u6309\u4E0A\u9650\u5FAA\u73AF\u6267\u884C\u5B50\u6B65\u9AA4\uFF0C\u652F\u6301\u5FAA\u73AF\u53D8\u91CF\u4E0E\u8DF3\u51FA\u6761\u4EF6","palette.humanInputDesc":"\u6682\u505C\u5DE5\u4F5C\u6D41\uFF0C\u7B49\u5F85\u7528\u6237\u586B\u5199\u8868\u5355\u5E76\u9009\u62E9\u52A8\u4F5C","palette.section.knowledge":"\u77E5\u8BC6\u5E93","palette.knowledge":"\u77E5\u8BC6\u68C0\u7D22","palette.knowledgeDesc":"\u4ECE\u672C\u5730\u77E5\u8BC6\u5E93\u68C0\u7D22\u76F8\u5173\u6587\u6863\u5757","inspector.language":"\u8BED\u8A00","inspector.code":"\u4EE3\u7801","inspector.codeHint":"\u5B9A\u4E49 main(inputs) \u5E76\u8FD4\u56DE JSON \u53EF\u5E8F\u5217\u5316\u5BF9\u8C61\uFF1Binputs \u542B input\uFF08\u4E0A\u6E38\u6587\u672C\uFF09\u3001vars\uFF08\u5DE5\u4F5C\u6D41\u53D8\u91CF\uFF09\u3001nodes\uFF08\u5DF2\u6267\u884C\u8282\u70B9\u8F93\u51FA\uFF09\u3002","inspector.method":"\u65B9\u6CD5","inspector.url":"URL","inspector.headers":"Request Headers","inspector.headerName":"Header \u540D","inspector.headerValue":"\u503C","inspector.addHeader":"+ \u6DFB\u52A0 Header","inspector.body":"\u8BF7\u6C42\u4F53","inspector.timeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.httpHint":"URL / Header / Body \u652F\u6301\u53D8\u91CF\uFF1B\u4E0D\u8DDF\u968F\u91CD\u5B9A\u5411\uFF1B\u7981\u6B62\u8BBF\u95EE\u672C\u673A\u4E0E\u5185\u7F51\u5730\u5740\u3002","inspector.modelDefaultOption":"DSH \u9ED8\u8BA4\u6A21\u578B\uFF08\u8DDF\u968F\u8BBE\u7F6E\uFF09","inspector.modelOverrideHint":"\u7559\u7A7A\u5219\u4F7F\u7528 DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u9009\u62E9\u8282\u70B9\u7EA7\u6A21\u578B\u8986\u76D6\uFF0C\u5E76\u8BBE\u7F6E\u6E29\u5EA6\u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.modelVariableMode":"\u4F7F\u7528\u5DE5\u4F5C\u6D41\u73AF\u5883\u53D8\u91CF\u6A21\u578B\uFF08\u5171\u4EAB\uFF09","inspector.modelVariable":"\u6A21\u578B\u53D8\u91CF","inspector.modelVariableMissingOption":"\u7F3A\u5C11\u53D8\u91CF","inspector.modelVariableMissingHint":"\u5F15\u7528\u7684\u6A21\u578B\u53D8\u91CF\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5728\u300C\u6A21\u578B\u53D8\u91CF\u300D\u9762\u677F\u4E2D\u521B\u5EFA\u6216\u91CD\u65B0\u9009\u62E9\u3002","inspector.modelVariableBound":"\u751F\u6548\u6A21\u578B\uFF1A","inspector.modelVariableParamsOverride":"\u53C2\u6570\u6765\u81EA\u53D8\u91CF","inspector.modelVariableParamsOverrideHint":"\u8BE5\u6A21\u578B\u53D8\u91CF\u5DF2\u914D\u7F6E completion \u53C2\u6570\uFF0C\u8282\u70B9\u7EA7\u6E29\u5EA6/\u6700\u5927 Token/\u63A8\u7406\u5F3A\u5EA6\u5C06\u88AB\u5FFD\u7565\u3002","inspector.modelVariableHint":"\u6A21\u578B\u53D8\u91CF\u7531\u591A\u4E2A LLM \u8282\u70B9\u5171\u4EAB\uFF1B\u4FEE\u6539\u540E\u6240\u6709\u5F15\u7528\u8282\u70B9\u4F1A\u4E00\u8D77\u66F4\u65B0\u3002\u672A\u914D\u7F6E completion \u53C2\u6570\u65F6\uFF0C\u8282\u70B9\u7684\u6E29\u5EA6/Token/\u63A8\u7406\u5F3A\u5EA6\u4ECD\u4F5C\u4E3A\u56DE\u9000\u3002","inspector.manageModelVariables":"\u7BA1\u7406\u6A21\u578B\u53D8\u91CF","inspector.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","inspector.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","inspector.maxTokens":"\u6700\u5927\u8F93\u51FA Token\uFF08\u53EF\u9009\uFF09","inspector.separateReasoning":"\u542F\u7528 <think> \u63A8\u7406\u6807\u7B7E\u5206\u79BB","inspector.separateReasoningHint":"\u5F00\u542F\u540E\uFF0C<think>\u2026</think> \u5185\u5BB9\u4ECE text \u79FB\u5165 reasoning_content\uFF1BDSH \u539F\u751F reasoning \u59CB\u7EC8\u5355\u72EC\u8F93\u51FA\u3002","inspector.llmParamsHint":"DSH LLM \u670D\u52A1\u5F53\u524D\u652F\u6301 temperature\u3001max_tokens\u3001reasoning_effort\uFF1Btop_p\u3001\u9891\u7387\u60E9\u7F5A\u3001\u5B58\u5728\u60E9\u7F5A\u3001stop \u76EE\u524D\u4E0D\u53EF\u7528\u3002","inspector.structuredOutput":"\u542F\u7528\u7ED3\u6784\u5316\u8F93\u51FA","inspector.structuredOutputHint":"DSH \u5F53\u524D\u6CA1\u6709\u539F\u751F response_format\uFF1A\u542F\u7528\u540E\u4F1A\u628A JSON Schema \u52A0\u5165\u63D0\u793A\u8BCD\uFF0C\u5E76\u5BF9\u6A21\u578B\u8F93\u51FA\u505A JSON \u89E3\u6790\u4E0E Schema \u6821\u9A8C\uFF1B\u4E0D\u7B26\u5408\u65F6\u8282\u70B9\u5931\u8D25\u3002","inspector.schemaFields":"\u5B57\u6BB5","inspector.schemaJson":"JSON Schema","inspector.schemaAi":"AI \u751F\u6210","inspector.schemaAiHint":"\u7528\u81EA\u7136\u8BED\u8A00\u63CF\u8FF0\u9700\u8981\u8F93\u51FA\u7684\u5B57\u6BB5\u3001\u7C7B\u578B\u548C\u5FC5\u586B\u9879\uFF0C\u7531\u5F53\u524D LLM \u8282\u70B9\u6A21\u578B\uFF08\u672A\u6307\u5B9A\u5219\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF09\u751F\u6210 JSON Schema\uFF1B\u751F\u6210\u7ED3\u679C\u4F1A\u66FF\u6362\u5F53\u524D Schema\u3002","inspector.schemaAiPlaceholder":"\u4F8B\u5982\uFF1A\u63D0\u53D6\u4EA7\u54C1\u8BC4\u8BBA\u7684\u60C5\u611F\uFF08positive/negative/neutral\uFF09\u3001\u7F6E\u4FE1\u5EA6 0\u20131 \u548C\u7B80\u77ED\u6458\u8981\u3002","inspector.schemaAiDescription":"Schema \u9700\u6C42\u63CF\u8FF0","inspector.schemaAiGenerate":"\u751F\u6210 JSON Schema","inspector.schemaAiGenerating":"\u751F\u6210\u4E2D\u2026","inspector.schemaAiDescriptionRequired":"\u8BF7\u5148\u63CF\u8FF0\u60F3\u8981\u8F93\u51FA\u7684\u5B57\u6BB5","inspector.schemaAiResultHint":"\u751F\u6210\u540E\u4F1A\u81EA\u52A8\u5207\u6362\u5230 JSON Schema \u9875\uFF0C\u53EF\u7EE7\u7EED\u4FEE\u6539\uFF1B\u4E5F\u53EF\u4EE5\u5207\u56DE\u300C\u5B57\u6BB5\u300D\u9875\u8C03\u6574\u9876\u5C42\u5B57\u6BB5\u3002","inspector.schemaAddField":"+ \u6DFB\u52A0\u5B57\u6BB5","inspector.schemaRemoveField":"\u5220\u9664","inspector.schemaFieldName":"\u5B57\u6BB5\u540D","inspector.schemaFieldType":"\u7C7B\u578B","inspector.schemaFieldDescription":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","inspector.schemaFieldRequired":"\u5FC5\u586B","inspector.schemaFieldEnumValues":"\u679A\u4E3E\u503C\uFF08\u9017\u53F7\u5206\u9694\uFF09","inspector.schemaEmpty":"\u5C1A\u672A\u914D\u7F6E Schema","inspector.schemaInvalidPrefix":"Schema \u4E0D\u5408\u6CD5\uFF1A","inspector.schemaMustObject":"Schema \u5FC5\u987B\u662F\u4E00\u4E2A JSON \u5BF9\u8C61","inspector.schemaFieldsUnsupported":"\u5F53\u524D Schema \u65E0\u6CD5\u7528\u5B57\u6BB5\u7F16\u8F91\u5668\u5C55\u793A\uFF08\u6839\u9700\u4E3A object \u4E14 properties \u4E3A\u5BF9\u8C61\uFF09\uFF0C\u8BF7\u5728 JSON Schema \u4E2D\u7F16\u8F91\u3002","inspector.structuredOutputResultHint":"\u8FD0\u884C\u6210\u529F\u540E\uFF0C\u6821\u9A8C\u540E\u7684 JSON \u4F5C\u4E3A text \u4E0E structured_output \u5B57\u6BB5\u8F93\u51FA\uFF1B\u9876\u5C42\u5B57\u6BB5\u53EF\u7528 {{#nodes.<id>.structured_output.<field>#}} \u5F15\u7528\u3002","inspector.errorHandling":"\u5F02\u5E38\u5904\u7406","inspector.errorHandlingHint":"\u91CD\u8BD5\u8017\u5C3D\u540E\u6309\u7B56\u7565\u7EE7\u7EED\uFF1B\u5F02\u5E38\u5206\u652F\u9700\u8981\u4ECE\u8282\u70B9\u4E0B\u65B9\u7684\u300C\u5F02\u5E38\u300D\u51FA\u53E3\u8FDE\u63A5\u5230\u5904\u7406\u8282\u70B9\u3002","inspector.retryOnFailure":"\u5931\u8D25\u65F6\u91CD\u8BD5","inspector.retryMax":"\u6700\u5927\u91CD\u8BD5\u6B21\u6570\uFF081\u201310\uFF09","inspector.retryInterval":"\u91CD\u8BD5\u95F4\u9694\uFF08\u6BEB\u79D2\uFF0C100\u20135000\uFF09","inspector.retryBackoff":"\u6307\u6570\u9000\u907F","inspector.retryBackoffHint":"\u5F00\u542F\u540E\u6BCF\u6B21\u91CD\u8BD5\u7684\u7B49\u5F85\u65F6\u95F4\u6309\u9000\u907F\u4E58\u6570\u9012\u589E\uFF0C\u5E76\u53D7\u6700\u5927\u95F4\u9694\u9650\u5236\uFF1B\u5173\u95ED\u65F6\u4F7F\u7528\u56FA\u5B9A\u95F4\u9694\u3002","inspector.retryMultiplier":"\u9000\u907F\u4E58\u6570\uFF081\u201310\uFF09","inspector.retryMaxInterval":"\u6700\u5927\u9000\u907F\u95F4\u9694\uFF08\u6BEB\u79D2\uFF09","inspector.retryHint":"\u4EC5\u7F51\u7EDC\u3001\u6A21\u578B\u670D\u52A1\u3001\u8D85\u65F6\u4E0E 5xx \u7B49\u77AC\u65F6\u5931\u8D25\u4F1A\u81EA\u52A8\u91CD\u8BD5\uFF1B\u53D6\u6D88\u548C\u786E\u5B9A\u6027\u914D\u7F6E\u9519\u8BEF\u4E0D\u91CD\u8BD5\u3002","inspector.errorStrategy":"\u5F02\u5E38\u5904\u7406\u7B56\u7565","inspector.errorStrategyNone":"\u4E2D\u65AD\u8FD0\u884C\uFF08\u9ED8\u8BA4\uFF09","inspector.errorStrategyDefault":"\u4F7F\u7528\u9ED8\u8BA4\u503C\u7EE7\u7EED","inspector.errorStrategyFailBranch":"\u8D70\u5F02\u5E38\u5206\u652F","inspector.defaultValues":"\u5931\u8D25\u65F6\u7684\u9ED8\u8BA4\u8F93\u51FA","inspector.defaultValuesHint":"\u4EC5\u7B56\u7565\u4E3A\u300C\u4F7F\u7528\u9ED8\u8BA4\u503C\u7EE7\u7EED\u300D\u65F6\u751F\u6548\uFF1Btext \u4F5C\u4E3A\u4E0B\u4E00\u8282\u70B9\u7684\u8F93\u5165\uFF0C\u5176\u5B83\u5B57\u6BB5\u901A\u8FC7 {{#nodes.<id>.<\u5B57\u6BB5>#}} \u5F15\u7528\u3002","inspector.defaultValueAdd":"+ \u6DFB\u52A0\u9ED8\u8BA4\u8F93\u51FA","inspector.defaultValueRemove":"\u5220\u9664","inspector.defaultValueKey":"\u8F93\u51FA\u5B57\u6BB5","inspector.defaultValueType":"\u7C7B\u578B","inspector.defaultValueValue":"\u9ED8\u8BA4\u503C","inspector.defaultValueKeyPlaceholder":"\u5B57\u6BB5\u540D","inspector.failBranchHint":"\u8BF7\u628A\u8282\u70B9\u4E0B\u65B9\u7684\u300C\u5F02\u5E38\u300D\u51FA\u53E3\u8FDE\u63A5\u5230\u5904\u7406\u8282\u70B9\u3002\u53D1\u751F\u5931\u8D25\u65F6\uFF0C\u8BE5\u8282\u70B9\u4F1A\u8F93\u51FA error_message\uFF08\u9519\u8BEF\u4FE1\u606F\uFF09\u548C error_type\uFF08\u9519\u8BEF\u4EE3\u7801\uFF09\uFF0C\u5E76\u6CBF\u5F02\u5E38\u5206\u652F\u7EE7\u7EED\u3002","inspector.defaultValueErrorsHint":"\u5931\u8D25\u65F6\u8FD8\u4F1A\u81EA\u52A8\u8F93\u51FA error_message \u4E0E error_type\uFF1B\u9ED8\u8BA4\u503C\u7684\u7C7B\u578B\u4FE1\u606F\u4F1A\u4FDD\u7559\u5728 Dify DSL \u4E2D\u3002","inspector.vars":"\u53EF\u7528\u53D8\u91CF","inspector.varInput":"\u4E0A\u6E38\u8F93\u51FA","inspector.varPrefix":"\u53D8\u91CF","inspector.copied":"\u5DF2\u590D\u5236\uFF1A","inspector.copyFailed":"\u590D\u5236\u5931\u8D25\uFF08\u526A\u8D34\u677F\u4E0D\u53EF\u7528\uFF09","inspector.copyVar":"\u70B9\u51FB\u590D\u5236\u5F15\u7528","inspector.agentTask":"\u4EFB\u52A1 / Prompt","inspector.agentTaskHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u4F1A\u4F5C\u4E3A\u7528\u6237\u6D88\u606F\u53D1\u9001\u7ED9 DSH Agent\u3002","inspector.agentPreset":"Agent Preset\uFF08\u53EF\u9009\uFF09","inspector.agentPresetHint":"\u7559\u7A7A\u4F7F\u7528\u90E8\u7F72\u9ED8\u8BA4\uFF08standard\uFF09\uFF1B\u4F8B\u5982 standard / minimal / ptc / cordis\uFF08\u4EE5\u672C\u673A preset \u4E3A\u51C6\uFF09\u3002","inspector.agentCwd":"\u5DE5\u4F5C\u76EE\u5F55\uFF08\u53EF\u9009\uFF09","inspector.agentCwdHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u5DE5\u4F5C\u76EE\u5F55\uFF1BAgent \u7684\u5DE5\u5177\u5C06\u5728\u6B64\u76EE\u5F55\u6267\u884C\u3002","inspector.agentTimeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.agentMaxSteps":"\u6700\u5927\u6B65\u6570\uFF08\u53EF\u9009\uFF0C\u8F6F\u4E0A\u9650\uFF09","inspector.agentModelNote":"Agent \u8282\u70B9\u652F\u6301\u8282\u70B9\u7EA7\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6\u8986\u76D6\uFF1B\u672A\u8BBE\u7F6E\u65F6\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\u3002","inspector.agentHint":"\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\u7B49\u5F85\uFF0C\u5728\u8D85\u65F6\u524D\u5230\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u3002","inspector.toolBridgeHint":"DSH \u4E0D\u63D0\u4F9B\u6309\u540D\u79F0\u76F4\u63A5\u6267\u884C\u5DE5\u5177\u7684\u63D2\u4EF6 API\u3002\u5DE5\u5177\u8282\u70B9\u901A\u8FC7 DSH Agent \u7684\u5DE5\u5177\u5FAA\u73AF\u5B8C\u6210\u4EFB\u52A1\uFF1A\u8C03\u7528\u4ECD\u7ECF\u8FC7\u6743\u9650\u3001\u5BA1\u6279\u4E0E\u6C99\u7BB1\uFF1BDify \u7684\u5DE5\u5177\u5E02\u573A\u3001provider/tool_name \u4E0E\u53C2\u6570 Schema \u65E0\u6CD5\u8FC1\u79FB\u3002","inspector.toolHints":"\u5DE5\u5177\u63D0\u793A\uFF08\u53EF\u9009\uFF09","inspector.toolHintsHint":"\u586B\u5165\u5E0C\u671B Agent \u4F18\u5148\u5C1D\u8BD5\u7684\u5DE5\u5177\u540D\uFF08\u9017\u53F7\u6216\u6362\u884C\u5206\u9694\uFF09\u3002\u4EC5\u4F5C\u4E3A\u4EFB\u52A1\u63D0\u793A\uFF0C\u4E0D\u6784\u6210\u5F3A\u5236\u9650\u5236\uFF1B\u5B9E\u9645\u53EF\u7528\u5DE5\u5177\u7531\u6240\u9009 preset \u51B3\u5B9A\u3002","inspector.toolCatalog":"\u5F53\u524D\u5BBF\u4E3B\u4F5C\u7528\u57DF\u53EF\u89C1\u5DE5\u5177\uFF08\u53EA\u8BFB\uFF09","inspector.toolCatalogHint":"\u8FD9\u91CC\u8BFB\u53D6\u7684\u662F\u63D2\u4EF6\u4F5C\u7528\u57DF\u901A\u8FC7 ctx.tools.getAll() \u53EF\u5217\u51FA\u7684\u6761\u76EE\uFF0C\u53EF\u80FD\u4E0D\u542B preset \u8FD0\u884C\u65F6\u6CE8\u5165\u7684\u5185\u7F6E\u5DE5\u5177\uFF1B\u5B9E\u9645\u53EF\u7528\u4EE5\u6240\u9009 preset \u4E3A\u51C6\u3002\u70B9\u51FB\u5DE5\u5177\u540D\u52A0\u5165\u63D0\u793A\uFF0C\u4E0D\u4EE3\u8868\u6388\u6743\u6216\u5F3A\u5236\u9650\u5B9A\u3002","inspector.toolCatalogEmpty":"\u672A\u8BFB\u53D6\u5230\u5BBF\u4E3B\u5DE5\u5177\u6E05\u5355\uFF1BAgent \u4ECD\u53EF\u4F7F\u7528\u5176 preset \u63D0\u4F9B\u7684\u5DE5\u5177\u3002","inspector.toolModelNote":"\u5DE5\u5177\u8282\u70B9\u652F\u6301\u8282\u70B9\u7EA7\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6\u8986\u76D6\uFF1B\u672A\u8BBE\u7F6E\u65F6\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\u3002","inspector.toolHint":"\u5DE5\u5177\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF0C\u7531 Agent \u51B3\u5B9A\u662F\u5426\u4EE5\u53CA\u5982\u4F55\u8C03\u7528\u5DE5\u5177\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\uFF0C\u76F4\u5230\u5728\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u6216\u5728\u8D85\u65F6\u524D\u53D6\u6D88\u3002DSH \u4FA7\u6CA1\u6709 Dify \u7684 provider/\u5DE5\u5177\u53C2\u6570\u7ED1\u5B9A\u3002","inspector.toolOutputHint":"\u8F93\u51FA\uFF1Atext\uFF08\u4E3B\u8F93\u51FA\uFF09\u3001sessionId\u3001provider\u3001model\u3001steps\u3001toolCalls\u3001turnEndReason\uFF0C\u4EE5\u53CA\u53EF\u7528\u65F6\u7684 inputTokens/outputTokens/totalTokens\u3002","inspector.iterationInput":"\u8FED\u4EE3\u8F93\u5165\uFF08JSON \u6570\u7EC4\uFF09","inspector.iterationInputHint":"\u652F\u6301\u6A21\u677F\uFF08\u9ED8\u8BA4 {{input}}\uFF09\uFF1B\u89E3\u6790\u7ED3\u679C\u5FC5\u987B\u662F JSON \u6570\u7EC4\uFF0C\u7A7A\u8F93\u5165\u6309\u7A7A\u6570\u7EC4\u5904\u7406\uFF0C\u6700\u591A 1000 \u9879\u3002","inspector.iterationParallel":"\u5E76\u884C\u6267\u884C","inspector.iterationParallelHint":"\u5F00\u542F\u540E\u6309\u6700\u5927\u5E76\u53D1\u6570\u540C\u65F6\u6267\u884C\u591A\u9879\uFF1B\u8F93\u51FA\u4ECD\u6309\u8F93\u5165\u987A\u5E8F\u6392\u5217\u3002","inspector.iterationParallelNums":"\u6700\u5927\u5E76\u53D1\u6570\uFF081\u2013100\uFF09","inspector.iterationErrorMode":"\u5355\u9879\u5931\u8D25\u5904\u7406","inspector.iterationErrorModeHint":"\u53EA\u5F71\u54CD\u5355\u8F6E\u5B50\u6B65\u9AA4\u5931\u8D25\uFF1B\u53D6\u6D88\u59CB\u7EC8\u7EC8\u6B62\u8FD0\u884C\u3002\u7EE7\u7EED\u6A21\u5F0F\u4EE5 null \u5360\u4F4D\uFF0C\u79FB\u9664\u6A21\u5F0F\u5219\u7701\u7565\u8BE5\u8F6E\u8F93\u51FA\u3002","inspector.iterationErrorTerminated":"\u7EC8\u6B62\u6574\u4E2A\u8FED\u4EE3\uFF08terminated\uFF09","inspector.iterationErrorContinue":"\u7EE7\u7EED\uFF0C\u5931\u8D25\u9879\u8F93\u51FA null\uFF08continue-on-error\uFF09","inspector.iterationErrorRemove":"\u7EE7\u7EED\uFF0C\u79FB\u9664\u5931\u8D25\u9879\u8F93\u51FA\uFF08remove-abnormal-output\uFF09","inspector.iterationFlatten":"\u62CD\u5E73\u6570\u7EC4\u8F93\u51FA","inspector.iterationFlattenHint":"\u5F53\u6BCF\u4E00\u8F6E\u8F93\u51FA\u90FD\u662F JSON \u6570\u7EC4\u65F6\uFF0C\u5C06\u7ED3\u679C\u62CD\u5E73\u4E3A\u4E00\u7EF4\u6570\u7EC4\uFF1B\u5426\u5219\u4FDD\u7559\u6BCF\u8F6E\u5B57\u7B26\u4E32\u6216 null\u3002","inspector.iterationBody":"\u8FED\u4EE3\u4F53\uFF08\u987A\u5E8F\u6B65\u9AA4\uFF09","inspector.iterationBodyHint":"\u5B50\u6B65\u9AA4\u6309\u987A\u5E8F\u6267\u884C\uFF0C\u6BCF\u4E00\u6B65\u7684\u8F93\u51FA\u6210\u4E3A\u4E0B\u4E00\u6B65\u8F93\u5165\u3002\u5F53\u524D\u4EC5\u652F\u6301\u987A\u5E8F\u666E\u901A\u8282\u70B9\uFF0C\u4E0D\u652F\u6301\u6761\u4EF6\u5206\u652F\u3001\u95EE\u9898\u5206\u7C7B\u5668\u3001\u5D4C\u5957\u8FED\u4EE3\u6216\u663E\u5F0F\u5B50\u6D41\u7A0B\u8FDE\u7EBF\u3002","inspector.iterationAddStep":"\u6DFB\u52A0\u6B65\u9AA4\u2026","inspector.iterationNoBody":"\u8FD8\u6CA1\u6709\u5B50\u6B65\u9AA4\uFF1B\u8BF7\u5148\u6DFB\u52A0\u81F3\u5C11\u4E00\u4E2A\u6B65\u9AA4\u3002","inspector.iterationEditStep":"\u7F16\u8F91","inspector.iterationMoveUp":"\u4E0A\u79FB","inspector.iterationMoveDown":"\u4E0B\u79FB","inspector.iterationRemoveStep":"\u79FB\u9664","inspector.iterationOutput":"\u8F93\u51FA\u914D\u7F6E","inspector.iterationOutputHint":"\u6BCF\u8F6E\u53D6\u6240\u9009\u5B50\u8282\u70B9\u5B57\u6BB5\uFF1B\u8FED\u4EE3\u8F93\u51FA\u4E3A\u6570\u7EC4 JSON\uFF0C\u6B65\u9AA4\u5B57\u6BB5\u542B output\u3001iteration_length\u3001failed\u3001succeeded\uFF0C\u6709\u6A21\u578B\u7528\u91CF\u65F6\u8FD8\u542B inputTokens/outputTokens/totalTokens\u3002","inspector.iterationOutputNode":"\u8F93\u51FA\u8282\u70B9","inspector.iterationOutputField":"\u8F93\u51FA\u5B57\u6BB5","inspector.iterationOutputFieldHint":"\u9ED8\u8BA4 text\uFF1B\u4E5F\u53EF\u586B\u5B50\u8282\u70B9\u7684\u5176\u5B83\u5B57\u6BB5\u540D\uFF08\u5982 structured_output\uFF09\u3002","inspector.iterationItemHint":"\u5B50\u6B65\u9AA4\u53EF\u7528\u53D8\u91CF\uFF1A{{#nodes.<\u8FED\u4EE3ID>.item#}} \u5F53\u524D\u9879\u3001{{#nodes.<\u8FED\u4EE3ID>.index#}} 0 \u8D77\u59CB\u7D22\u5F15\uFF1B\u7B2C\u4E00\u6B65\u7684 {{input}} \u4E5F\u662F\u5F53\u524D\u9879\u3002","inspector.iterationBack":"\u8FD4\u56DE\u8FED\u4EE3","inspector.iterationChildHint":"\u6B63\u5728\u7F16\u8F91\u8FED\u4EE3\u5B50\u6B65\u9AA4\uFF1B\u5B50\u6B65\u9AA4\u968F\u8FED\u4EE3\u8282\u70B9\u4E00\u8D77\u4FDD\u5B58\uFF0C\u53EF\u5F15\u7528\u5F53\u524D\u9879\u7684 item/index\u3002","inspector.loopBack":"\u8FD4\u56DE\u5FAA\u73AF","inspector.loopChildHint":"\u6B63\u5728\u7F16\u8F91\u5FAA\u73AF\u5B50\u6B65\u9AA4\uFF1B\u5B50\u6B65\u9AA4\u968F\u5FAA\u73AF\u8282\u70B9\u4E00\u8D77\u4FDD\u5B58\uFF0C\u53EF\u5F15\u7528\u5F53\u524D\u5FAA\u73AF\u53D8\u91CF\u4E0E loop_round\u3002","inspector.loopCount":"\u6700\u5927\u5FAA\u73AF\u6B21\u6570\uFF081\u2013100\uFF09","inspector.loopCountHint":"\u6700\u591A\u6267\u884C\u7684\u8F6E\u6570\uFF1B\u8FBE\u5230\u4E0A\u9650\u65F6\u4EE5 loop_completed \u7ED3\u675F\uFF0C\u53EF\u901A\u8FC7\u7EC8\u6B62\u6761\u4EF6\u6216\u201C\u8DF3\u51FA\u5FAA\u73AF\u201D\u6B65\u9AA4\u63D0\u524D\u7ED3\u675F\u3002","inspector.loopVariables":"\u5FAA\u73AF\u53D8\u91CF","inspector.loopVariablesHint":"\u53D8\u91CF\u540D\u9700\u4E3A\u5B57\u6BCD/\u6570\u5B57/\u4E0B\u5212\u7EBF\u4E14\u552F\u4E00\u3002\u5E38\u91CF\u6309\u7C7B\u578B\u6821\u9A8C\uFF08\u6570\u5B57/\u5E03\u5C14/\u5BF9\u8C61/\u6570\u7EC4\u8BF7\u586B JSON \u6587\u672C\uFF09\uFF1B\u53D8\u91CF\u6A21\u5F0F\u521D\u503C\u5FC5\u987B\u662F\u5355\u4E2A\u5F15\u7528\uFF08\u5982 {{input}} \u6216 {{#nodes.<id>.<field>#}}\uFF09\u3002","inspector.loopVariableName":"\u53D8\u91CF\u540D","inspector.loopVariableType":"\u7C7B\u578B","inspector.loopVariableMode":"\u53D6\u503C\u65B9\u5F0F","inspector.loopVariableValue":"\u521D\u503C","inspector.loopVariableValueConstant":"\u5E38\u91CF","inspector.loopVariableValueVariable":"\u53D8\u91CF\u5F15\u7528","inspector.loopVariableValueHint":"\u5E38\u91CF\uFF1A\u6570\u5B57/\u5E03\u5C14\u6216 JSON\uFF1B\u53D8\u91CF\u5F15\u7528\uFF1A\u5982 {{input}}\u3001{{#nodes.start_1.text#}}","inspector.loopVariableAdd":"+ \u6DFB\u52A0\u5FAA\u73AF\u53D8\u91CF","inspector.loopVariableRemove":"\u5220\u9664\u53D8\u91CF","inspector.loopVariableUpdateHint":"\u5FAA\u73AF\u4F53\u5185\u901A\u8FC7 variable-assigner \u4EE5\u540C\u540D\u53D8\u91CF\u5199\u5165\u65B0\u503C\uFF08\u5982 n = ...\uFF09\u5373\u53EF\u66F4\u65B0\u5FAA\u73AF\u53D8\u91CF\uFF1B\u540C\u8F6E\u540E\u7EED\u6B65\u9AA4\u7ACB\u5373\u53EF\u89C1\uFF0C\u4E0B\u4E00\u8F6E\u7EE7\u7EED\u4F7F\u7528\u3002","inspector.loopBreak":"\u5FAA\u73AF\u7EC8\u6B62\u6761\u4EF6","inspector.loopBreakHint":"\u6BCF\u8F6E\u7ED3\u675F\u540E\u68C0\u67E5\uFF1B\u6309\u903B\u8F91\u5173\u7CFB\u6EE1\u8DB3\u65F6\u7ACB\u5373\u7ED3\u675F\u5FAA\u73AF\u3002\u53EF\u7528\u5FAA\u73AF\u53D8\u91CF\u3001\u5B50\u6B65\u9AA4\u8F93\u51FA\u6216\u5916\u5C42\u5F15\u7528\uFF1B\u9996\u8F6E\u5F00\u59CB\u524D\u4E0D\u9884\u68C0\u3002","inspector.loopBreakAdd":"+ \u6DFB\u52A0\u7EC8\u6B62\u6761\u4EF6","inspector.loopBody":"\u5FAA\u73AF\u4F53\uFF08\u987A\u5E8F\u6B65\u9AA4\uFF09","inspector.loopBodyHint":"\u5B50\u6B65\u9AA4\u6BCF\u8F6E\u6309\u987A\u5E8F\u6267\u884C\uFF1B\u52A0\u5165\u201C\u8DF3\u51FA\u5FAA\u73AF\u201D\u540E\uFF0C\u4F1A\u5728\u8BE5\u6B65\u9AA4\u7ED3\u675F\u65F6\u9000\u51FA\u5FAA\u73AF\uFF0C\u540E\u7EED\u6B65\u9AA4\u4E0D\u6267\u884C\u3002\u5F53\u524D\u4EC5\u652F\u6301\u7EBF\u6027\u666E\u901A\u8282\u70B9\uFF08\u542B loop-end\uFF09\uFF0C\u4E0D\u652F\u6301\u6761\u4EF6\u5206\u652F\u3001\u5D4C\u5957\u5FAA\u73AF/\u8FED\u4EE3\u6216\u663E\u5F0F\u5B50\u6D41\u7A0B\u8FDE\u7EBF\u3002","inspector.loopNoBody":"\u8FD8\u6CA1\u6709\u5B50\u6B65\u9AA4\uFF1B\u8BF7\u5148\u6DFB\u52A0\u81F3\u5C11\u4E00\u4E2A\u6B65\u9AA4\u3002","inspector.loopEndHint":"\u8FD9\u662F\u4E00\u4E2A\u201C\u8DF3\u51FA\u5FAA\u73AF\u201D\u6B65\u9AA4\uFF1A\u6267\u884C\u5230\u5B83\u65F6\u7ED3\u675F\u5F53\u524D\u8F6E\u5E76\u8DF3\u51FA\u5FAA\u73AF\u3002\u53EA\u6709\u5FAA\u73AF\u4F53\u5185\u53EF\u4EE5\u4F7F\u7528\uFF1B\u5B83\u4E0D\u4EA7\u751F\u65B0\u8F93\u51FA\uFF0C\u540E\u7EED\u6B65\u9AA4\u4E0D\u4F1A\u6267\u884C\u3002","inspector.loopOutputHint":"\u5FAA\u73AF\u8F93\u51FA\uFF1A\u6700\u7EC8\u5FAA\u73AF\u53D8\u91CF\u4E0E loop_round\uFF081 \u57FA\uFF09\u7EC4\u6210 JSON \u4E3B\u8F93\u51FA\uFF1B\u6B65\u9AA4\u5B57\u6BB5\u542B\u5404\u53D8\u91CF\u3001loop_round\u3001loop_count\u3001completed_reason\u3001output\uFF0C\u4EE5\u53CA\u53EF\u7528\u65F6\u7684 token \u5B57\u6BB5\u3002","inspector.loopItemHint":"\u5B50\u6B65\u9AA4\u53D8\u91CF\uFF1A{{#nodes.LOOPID.<\u53D8\u91CF\u540D>#}} \u53D6\u5FAA\u73AF\u53D8\u91CF\uFF0C{{#nodes.LOOPID.loop_round#}} \u5F53\u524D\u8F6E\u6B21\uFF081 \u57FA\uFF09\u3001{{#nodes.LOOPID.loop_index#}} \u5F53\u524D\u8F6E\uFF080 \u57FA\uFF09\u3002","inspector.humanFormContent":"\u8868\u5355\u8BF4\u660E","inspector.humanFormContentHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.text#}}\u3001{{#vars.<name>#}} \u53CA {{#$output.<\u5B57\u6BB5\u540D>#}} \u5360\u4F4D\u7B26\uFF1B\u63D0\u4EA4\u503C\u4F1A\u66FF\u6362\u8F93\u51FA\u5360\u4F4D\u7B26\u5E76\u4F5C\u4E3A\u8282\u70B9\u4E3B\u8F93\u51FA\u3002","inspector.humanFields":"\u8868\u5355\u5B57\u6BB5","inspector.humanFieldsHint":"\u6240\u6709\u5B57\u6BB5\u5747\u4E3A\u5FC5\u586B\uFF1B\u5B57\u6BB5\u540D\u9700\u4E3A\u6807\u8BC6\u7B26\uFF08\u6700\u957F 30 \u5B57\u7B26\uFF09\u3002\u6587\u4EF6\u5B57\u6BB5\u586B\u5199\u672C\u5730\u8DEF\u5F84\uFF0C\u6587\u4EF6\u5217\u8868\u586B\u5199 JSON \u8DEF\u5F84\u6570\u7EC4\u3002","inspector.humanFieldName":"\u5B57\u6BB5\u540D","inspector.humanFieldType":"\u7C7B\u578B","inspector.humanFieldTypeParagraph":"\u6BB5\u843D","inspector.humanFieldTypeSelect":"\u5355\u9009","inspector.humanFieldTypeFile":"\u6587\u4EF6\u8DEF\u5F84","inspector.humanFieldTypeFileList":"\u6587\u4EF6\u8DEF\u5F84\u5217\u8868","inspector.humanFieldDefaultSource":"\u9ED8\u8BA4\u503C\u6765\u6E90","inspector.humanFieldDefaultConstant":"\u5E38\u91CF","inspector.humanFieldDefaultVariable":"\u53D8\u91CF\u5F15\u7528","inspector.humanFieldDefaultValue":"\u9ED8\u8BA4\u503C","inspector.humanFieldDefaultRef":"\u9ED8\u8BA4\u503C\u5F15\u7528","inspector.humanFieldOptions":"\u9009\u9879\uFF08\u6BCF\u884C\u4E00\u9879\uFF09","inspector.humanAddField":"+ \u6DFB\u52A0\u5B57\u6BB5","inspector.humanRemoveField":"\u5220\u9664\u5B57\u6BB5","inspector.humanActions":"\u52A8\u4F5C\u6309\u94AE","inspector.humanActionsHint":"\u81F3\u5C11\u4E00\u4E2A\u52A8\u4F5C\uFF1B\u52A8\u4F5C ID \u662F\u51FA\u7EBF\u53E5\u67C4\uFF0C\u6807\u9898\u663E\u793A\u5728\u8868\u5355\u6309\u94AE\u548C\u6B65\u9AA4\u4E2D\uFF1B\u6700\u591A 10 \u4E2A\u3002","inspector.humanActionId":"\u52A8\u4F5C ID","inspector.humanActionTitle":"\u6309\u94AE\u6807\u9898","inspector.humanDefaultActionTitle":"\u52A8\u4F5C","inspector.humanActionStyle":"\u6837\u5F0F","inspector.humanActionStyleDefault":"\u9ED8\u8BA4","inspector.humanActionStylePrimary":"\u4E3B\u8981","inspector.humanActionStyleAccent":"\u5F3A\u8C03","inspector.humanActionStyleGhost":"\u6B21\u8981","inspector.humanAddAction":"+ \u6DFB\u52A0\u52A8\u4F5C","inspector.humanRemoveAction":"\u5220\u9664\u52A8\u4F5C","inspector.humanTimeout":"\u7B49\u5F85\u8D85\u65F6\uFF081\u2013720\uFF09","inspector.humanTimeoutUnit":"\u5355\u4F4D","inspector.humanTimeoutUnitHour":"\u5C0F\u65F6","inspector.humanTimeoutUnitDay":"\u5929","inspector.humanTimeoutHint":"\u8D85\u65F6\u540E\u6682\u505C\u5931\u6548\u5E76\u9700\u8981\u91CD\u65B0\u8FD0\u884C\uFF1B\u8D85\u65F6\u4E0D\u4F1A\u81EA\u52A8\u6CBF\u5206\u652F\u7EE7\u7EED\u3002","inspector.humanInputHint":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9\u65F6\u6682\u505C\u5E76\u5C55\u793A\u672C\u5730\u8868\u5355\uFF1B\u63D0\u4EA4\u540E\u6CBF\u6240\u9009\u52A8\u4F5C\u5BF9\u5E94\u7684\u51FA\u7EBF\u7EE7\u7EED\u3002\u6062\u590D\u4F7F\u7528\u6682\u505C\u65F6\u7684\u5DE5\u4F5C\u6D41\u5FEB\u7167\u3002\u6587\u4EF6\u5B57\u6BB5\u53EA\u4FDD\u5B58\u672C\u5730\u8DEF\u5F84\u6587\u672C\uFF0C\u4E0D\u4E0A\u4F20\u6216\u590D\u5236\u6587\u4EF6\u3002","inspector.scheduleEnabled":"\u542F\u7528\u5B9A\u65F6\u89E6\u53D1\u5668","inspector.scheduleMode":"\u8BA1\u5212\u6A21\u5F0F","inspector.scheduleModeVisual":"\u53EF\u89C6\u5316","inspector.scheduleModeCron":"Cron \u8868\u8FBE\u5F0F","inspector.scheduleFrequency":"\u9891\u7387","inspector.scheduleFrequencyHourly":"\u6BCF\u5C0F\u65F6","inspector.scheduleFrequencyDaily":"\u6BCF\u5929","inspector.scheduleFrequencyWeekly":"\u6BCF\u5468","inspector.scheduleFrequencyMonthly":"\u6BCF\u6708","inspector.scheduleOnMinute":"\u6BCF\u5C0F\u65F6\u7B2C\u51E0\u5206\u949F\uFF080\u201359\uFF09","inspector.scheduleTime":"\u6267\u884C\u65F6\u95F4\uFF0812 \u5C0F\u65F6\u5236\uFF09","inspector.scheduleTimePlaceholder":"\u4F8B\u5982 12:00 AM \u6216 2:30 PM","inspector.scheduleWeekdays":"\u661F\u671F","inspector.scheduleWeekdaySun":"\u5468\u65E5","inspector.scheduleWeekdayMon":"\u5468\u4E00","inspector.scheduleWeekdayTue":"\u5468\u4E8C","inspector.scheduleWeekdayWed":"\u5468\u4E09","inspector.scheduleWeekdayThu":"\u5468\u56DB","inspector.scheduleWeekdayFri":"\u5468\u4E94","inspector.scheduleWeekdaySat":"\u5468\u516D","inspector.scheduleMonthlyDays":"\u6BCF\u6708\u65E5\u671F\uFF08\u9017\u53F7\u5206\u9694\uFF0C1\u201331 \u6216 last\uFF09","inspector.scheduleMonthlyDaysPlaceholder":"\u4F8B\u5982 1,15,last","inspector.scheduleCron":"Cron \u8868\u8FBE\u5F0F\uFF085 \u5B57\u6BB5\u6216 @ \u5B8F\uFF09","inspector.scheduleCronPlaceholder":"\u4F8B\u5982 0 9 * * 1-5 \u6216 @daily","inspector.scheduleCronHint":"\u652F\u6301 5 \u5B57\u6BB5\u6807\u51C6 Cron\uFF08\u5206 \u65F6 \u65E5 \u6708 \u5468\uFF09\u53CA @hourly/@daily/@weekly/@monthly/@yearly \u7B49\u5B8F\uFF1B\u79D2\u7EA7 6 \u5B57\u6BB5\u4E0D\u652F\u6301\u3002","inspector.scheduleTimezone":"\u65F6\u533A\uFF08IANA\uFF09","inspector.scheduleTimezonePlaceholder":"UTC\uFF1B\u4F8B\u5982 Asia/Shanghai","inspector.scheduleTimezoneHint":"\u6309 IANA \u65F6\u533A\u540D\u79F0\u89E3\u6790\u5E76\u6362\u7B97\u4E3A UTC\uFF1B\u65E0\u6548\u65F6\u533A\u65E0\u6CD5\u4FDD\u5B58\u3002","inspector.scheduleHint":"\u4FDD\u5B58\u540E\u7531\u540E\u53F0\u8C03\u5EA6\u5668\u6309\u8BA1\u5212\u8FD0\u884C\uFF1B\u89E6\u53D1\u5668\u8282\u70B9\u4E0E\u300C\u5F00\u59CB\u300D\u8282\u70B9\u4E92\u65A5\uFF0C\u4E00\u4E2A\u5DE5\u4F5C\u6D41\u6700\u591A\u4E00\u4E2A\u5B9A\u65F6\u89E6\u53D1\u5668\u3002\u8BA1\u5212\u8FD0\u884C\u4F7F\u7528\u7A7A\u8F93\u5165\uFF0C\u53EF\u5728\u4E0B\u6E38\u5F15\u7528 {{#nodes.<ID>.scheduled_at#}}\u3001triggered_at\u3001trigger_source\u3002","inspector.scheduleNext":"\u4E0B\u6B21\u8FD0\u884C\uFF08\u6309\u5F53\u524D\u914D\u7F6E\u4F30\u7B97\uFF09","inspector.scheduleCompiled":"\u89E3\u6790\u540E\u7684 Cron","inspector.scheduleNextNone":"\u5F53\u524D\u914D\u7F6E\u6CA1\u6709\u53EF\u6267\u884C\u7684\u672A\u6765\u65F6\u95F4","inspector.scheduleInvalid":"\u5F53\u524D\u8BA1\u5212\u65E0\u6548","inspector.scheduleEnabledHint":"\u5173\u95ED\u540E\u4FDD\u7559\u5DF2\u4FDD\u5B58\u7684\u914D\u7F6E\uFF0C\u4F46\u4E0D\u4F1A\u81EA\u52A8\u8FD0\u884C\uFF1B\u91CD\u65B0\u542F\u7528\u5E76\u4FDD\u5B58\u540E\u4ECE\u4E0B\u4E00\u6B21\u8BA1\u5212\u5F00\u59CB\u3002","inspector.integrationEventName":"\u4E8B\u4EF6\u540D\u79F0","inspector.integrationEventNamePlaceholder":"\u4F8B\u5982 order.created","inspector.integrationEventLabel":"\u4E8B\u4EF6\u663E\u793A\u540D\uFF08\u53EF\u9009\uFF09","inspector.integrationProviderName":"\u63D0\u4F9B\u65B9\u540D\u79F0\uFF08\u53EF\u9009\uFF09","inspector.integrationOutputSchema":"\u8F93\u51FA Schema\uFF08JSON\uFF09","inspector.integrationOutputSchemaHint":"\u9876\u5C42\u5FC5\u987B\u4E3A object\u3002properties \u58F0\u660E\u4E8B\u4EF6\u5B57\u6BB5\uFF1B\u7559\u7A7A\u5219\u63A5\u53D7\u4EFB\u610F\u5BF9\u8C61\u5E76\u5C06\u6240\u6709\u952E\u4F5C\u4E3A\u8F93\u51FA\u5B57\u6BB5\u3002","inspector.integrationEventParameters":"\u4E8B\u4EF6\u53C2\u6570\u5E38\u91CF\uFF08JSON \u5BF9\u8C61\uFF0C\u53EF\u9009\uFF09","inspector.integrationEventParametersHint":"\u9759\u6001\u503C\u5148\u5408\u5E76\u8FDB\u4E8B\u4EF6\u5B57\u6BB5\uFF0C\u8BF7\u6C42\u8D1F\u8F7D\u7684\u540C\u540D\u952E\u8986\u76D6\uFF1B\u58F0\u660E\u4E86\u8F93\u51FA Schema \u65F6\u53EA\u6709 Schema \u4E2D\u7684\u53C2\u6570\u4F1A\u66B4\u9732\u4E3A\u5B57\u6BB5\uFF0CSchema \u4E3A\u7A7A\u65F6\u6240\u6709\u952E\u90FD\u4F5C\u4E3A\u5B57\u6BB5\u3002","inspector.integrationFields":"\u8F93\u51FA\u5B57\u6BB5","inspector.integrationNoFields":"\u672A\u58F0\u660E\u5B57\u6BB5\uFF08\u63A5\u53D7\u4EFB\u610F\u5BF9\u8C61\u8D1F\u8F7D\uFF0C\u5168\u90E8\u952E\u4F5C\u4E3A\u8F93\u51FA\uFF09","inspector.integrationEndpoint":"\u672C\u5730\u4E8B\u4EF6\u5165\u53E3","inspector.integrationEndpointHint":"Inspector \u7684\u300C\u6A21\u62DF\u4E8B\u4EF6\u300D\u4F1A\u4EE5 source:'integration' \u8C03\u7528\u540C\u4E00\u5165\u53E3\u5E76\u5199\u5165\u5386\u53F2\uFF1B\u5916\u90E8\u8C03\u7528\u53D7 DSH \u672C\u5730\u8BA4\u8BC1\u8FB9\u754C\u4FDD\u62A4\u3002","inspector.integrationTest":"\u6A21\u62DF\u4E8B\u4EF6","inspector.integrationTesting":"\u6B63\u5728\u89E6\u53D1\u2026","inspector.integrationHint":"\u4FDD\u5B58\u540E\u53EF\u901A\u8FC7\u672C\u5730\u4E8B\u4EF6\u5165\u53E3\u6216\u300C\u6A21\u62DF\u4E8B\u4EF6\u300D\u89E6\u53D1\u3002\u96C6\u6210\u89E6\u53D1\u5668\u4E0E\u300C\u5F00\u59CB\u300D\u8282\u70B9\u4E92\u65A5\uFF1BDify \u63D2\u4EF6\u8BA2\u9605/provider \u56DE\u8C03\u4E0D\u8FC1\u79FB\uFF0C\u4EC5\u4FDD\u7559 provider/\u8BA2\u9605\u5143\u6570\u636E\u7528\u4E8E DSL \u5F80\u8FD4\u3002","inspector.integrationMetadataHint":"\u5DF2\u4FDD\u7559 Dify \u63D2\u4EF6\u8BA2\u9605/provider \u5143\u6570\u636E\uFF08\u4EC5\u7528\u4E8E DSL \u5F80\u8FD4\uFF0C\u4E0D\u4F1A\u5728\u672C\u5730\u8C03\u7528 provider\uFF09\u3002","env.title":"\u6A21\u578B\u53D8\u91CF\uFF08\u73AF\u5883\u53D8\u91CF LLM \u7C7B\u578B\uFF09","env.subtitle":"\u591A\u4E2A LLM \u8282\u70B9\u53EF\u5F15\u7528\u540C\u4E00\u4E2A\u53D8\u91CF\uFF1B\u4FEE\u6539\u53D8\u91CF\u540E\u5F15\u7528\u8282\u70B9\u5171\u4EAB\u65B0\u6A21\u578B\u3002\u5F53\u524D\u4EC5\u652F\u6301 LLM \u7C7B\u578B\u3002","env.empty":"\u8FD8\u6CA1\u6709\u6A21\u578B\u53D8\u91CF","env.new":"+ \u65B0\u5EFA\u6A21\u578B\u53D8\u91CF","env.name":"\u53D8\u91CF\u540D","env.namePlaceholder":"\u4F8B\u5982 SHARED_MODEL","env.nameHint":"\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u4EC5\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\uFF1B\u6539\u540D\u4F1A\u81EA\u52A8\u540C\u6B65\u5F15\u7528\u5B83\u7684\u8282\u70B9\u3002","env.model":"\u6A21\u578B\uFF08provider / model\uFF09","env.modelPlaceholder":"\u9009\u62E9 DSH \u6A21\u578B","env.modelMissing":"\u8BF7\u9009\u62E9 provider/model\uFF08\u5F53\u524D\u4E3A\u7A7A\uFF09","env.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","env.maxTokens":"\u6700\u5927\u8F93\u51FA Token\uFF08\u53EF\u9009\uFF09","env.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","env.completionHint":"\u4EFB\u586B\u4E00\u4E2A\u53C2\u6570\u5373\u8986\u76D6\u5F15\u7528\u8282\u70B9\u7684\u6E29\u5EA6/\u6700\u5927 Token/\u63A8\u7406\u5F3A\u5EA6\uFF1B\u5168\u90E8\u7559\u7A7A\u5219\u4F7F\u7528\u5404\u8282\u70B9\u81EA\u5DF1\u7684\u53C2\u6570\u3002","env.description":"\u8BF4\u660E\uFF08\u53EF\u9009\uFF09","env.delete":"\u5220\u9664\u53D8\u91CF","env.deleteHint":"\u5220\u9664\u4F1A\u628A\u5F15\u7528\u8BE5\u53D8\u91CF\u7684 LLM \u8282\u70B9\u5207\u56DE\u8282\u70B9\u6A21\u578B\uFF08\u4E0D\u518D\u5F15\u7528\u53D8\u91CF\uFF09\u3002","env.close":"\u5173\u95ED","inspector.knowledgeBase":"\u77E5\u8BC6\u5E93","inspector.knowledgeNone":"\u672A\u9009\u62E9\u77E5\u8BC6\u5E93","inspector.knowledgeBaseHint":"\u9009\u62E9\u672C\u5730\u77E5\u8BC6\u5E93\uFF1B\u9700\u5148\u5728\u300C\u77E5\u8BC6\u5E93\u300D\u9762\u677F\u521B\u5EFA\u5E76\u6DFB\u52A0\u6587\u6863\u3002","inspector.knowledgeManage":"\u7BA1\u7406\u77E5\u8BC6\u5E93","inspector.knowledgeQuery":"\u67E5\u8BE2\u6A21\u677F","inspector.knowledgeQueryHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.knowledgeTopK":"Top K\uFF081\u201310\uFF09","inspector.knowledgeThreshold":"\u5F97\u5206\u9608\u503C\uFF08\u53EF\u9009\uFF09","inspector.knowledgeHint":"\u6309 [n] \u6807\u9898 (chunk, score) \u4E0E\u6B63\u6587\u683C\u5F0F\u5316\u68C0\u7D22\u7ED3\u679C\u4F5C\u4E3A\u8F93\u51FA\u6587\u672C\uFF1B\u65E0\u547D\u4E2D\u65F6\u8F93\u51FA\u4E3A\u7A7A\u3002\u4E5F\u53EF\u5728\u4E0B\u6E38\u5F15\u7528 sources / count \u5B57\u6BB5\u3002"},RS={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"Save","toolbar.run":"Run","toolbar.stop":"Stop","toolbar.monitor":"Monitor","toolbar.knowledge":"Knowledge","toolbar.modelVars":"Model variables","toolbar.modelVarsTitle":"Workflow environment variables (LLM)","toolbar.reload":"Reload","toolbar.untitled":"New workflow","toolbar.dirty":"Unsaved","toolbar.saved":"Saved","toolbar.default":"Default template","toolbar.apps":"Workflows","toolbar.new":"New","toolbar.duplicate":"Duplicate","toolbar.duplicateConfirm":"There are unsaved changes; the saved version will be duplicated. Continue?","toolbar.delete":"Delete","toolbar.undo":"Undo","toolbar.redo":"Redo","toolbar.deleteConfirm":"Delete the current workflow? This cannot be undone.","toolbar.switchConfirm":"There are unsaved changes. Switch workflows anyway?","toolbar.import":"Import DSL","toolbar.export":"Export DSL","toolbar.importConfirm":"Importing a Dify DSL replaces the current canvas. Unsaved changes will be lost. Continue?","toolbar.imported":"Dify DSL imported (not saved yet)","toolbar.exported":"Dify DSL exported","toolbar.loading":"Loading\u2026","palette.title":"Nodes","palette.start":"Start","palette.llm":"LLM","palette.agent":"Agent","palette.tool":"Tool","palette.iteration":"Iteration","palette.loop":"Loop","palette.loopEnd":"Break loop","palette.humanInput":"Human Input","palette.questionClassifier":"Question Classifier","palette.parameterExtractor":"Parameter Extractor","palette.aggregator":"Variable Aggregator","palette.documentExtractor":"Document Extractor","palette.listOperator":"List Operator","palette.end":"Output","palette.answer":"Answer","palette.startDesc":"Workflow entry and user input","palette.llmDesc":"Call a DSH model","palette.questionClassifierDesc":"Classify input into preset categories with an LLM","palette.parameterExtractorDesc":"Extract structured parameters from input","palette.aggregatorDesc":"Pick the first available variable to merge branches","palette.documentExtractorDesc":"Extract text from local text/PDF/Office documents","palette.listOperatorDesc":"Filter, extract, sort or limit arrays","palette.endDesc":"Return workflow results to the caller","palette.answerDesc":"Terminal answer output (Chatflow style)","palette.hint":"Click or drag a node onto the canvas, then connect handles. Select a node to edit it on the right.","palette.clickHint":"Click to add or drag onto the canvas","inspector.title":"Node properties","inspector.empty":"Select a node to edit its properties. Backspace / Delete removes the selected node or edge.","inspector.titleField":"Node name","inspector.input":"User input","inspector.systemPrompt":"System prompt (optional)","inspector.prompt":"Prompt template","inspector.promptHint":"Use {{input}} for the upstream text.","inspector.promptMessages":"Prompt messages","inspector.promptMessagesHint":"Each message supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; system messages usually come first.","inspector.jinja2":"Jinja2","inspector.jinja2ToggleTitle":"Switch this message between plain text and Jinja2","inspector.jinja2ModeHint":"Jinja2 templates (Nunjucks dialect) use mapped input variables; when enabled this message is rendered as Jinja2.","inspector.jinja2Placeholder":"e.g. {% for item in items %}{{ loop.index }}. {{ item }}{% endfor %}","inspector.jinja2Vars":"Jinja2 input variables","inspector.jinja2VarsHint":"Map workflow values to Jinja2 variables; use {{ name }} in the template. Each value must be a single reference (like {{input}} or {{#nodes.<id>.<field>#}}); JSON arrays/objects are parsed automatically. The template only sees these mapped variables (input/nodes/vars are not implicitly available); renaming a variable rewrites its name in templates.","inspector.jinja2VarName":"Variable name","inspector.jinja2VarValue":"Reference","inspector.jinja2VarNamePlaceholder":"e.g. items","inspector.jinja2VarValuePlaceholder":"e.g. {{input}}","inspector.jinja2AddVar":"+ Add input variable","inspector.jinja2RemoveVar":"Remove","inspector.jinja2NoVars":"No input variables mapped yet; the template can only use constants.","inspector.context":"Context","inspector.contextEnabled":"Enable context variable","inspector.contextVariable":"Context variable","inspector.contextPlaceholder":"e.g. {{#nodes.knowledge_1.result#}}","inspector.contextHint":"Choose one upstream variable as context (such as a knowledge-retrieval result/text). {{#context#}} in normal prompt messages is replaced with its value. Jinja2 messages are not substituted automatically; map it explicitly as an input variable.","inspector.contextInsert":"Insert {{#context#}} into the last plain user message","inspector.contextNotUsed":"Context is enabled, but no plain prompt message contains {{#context#}}; it will not enter the prompt, although citations are still emitted.","inspector.contextPlaceholderDisabled":"The prompt contains {{#context#}}, but context is disabled; it will render as empty text.","inspector.contextMissingVariable":"Context is enabled but no variable is selected; it will render as empty context.","inspector.contextCitationsHint":"When context references a knowledge-retrieval node, its sources become the LLM citations field and are shown in the run result.","inspector.vision":"Vision (image input)","inspector.visionEnabled":"Enable image input (vision)","inspector.visionPaths":"Local image paths (one per line)","inspector.visionPlaceholder":"e.g. C:\\images\\chart.png","inspector.visionHint":"Local images are read at run time and sent as DSH image content; PNG/JPEG/WebP/GIF, up to 8 images. Dify file variables are not migrated; this uses local paths. Text-only models receive DSH text placeholders.","inspector.visionEmpty":"Vision is enabled, but no image paths are configured; this run sends no images.","inspector.visionDetail":"Image detail","inspector.visionDetailHigh":"High","inspector.visionDetailLow":"Low","inspector.visionDetailHint":"Dify-compatible field; DSH currently sizes request images through its attachment service, so this does not change runtime behavior.","inspector.messageRole":"Message role","inspector.roleSystem":"System","inspector.roleUser":"User","inspector.roleAssistant":"Assistant","inspector.addMessage":"+ Add message","inspector.addSystem":"+ System","inspector.addUser":"+ User","inspector.addAssistant":"+ Assistant","inspector.moveMessageUp":"Move up","inspector.moveMessageDown":"Move down","inspector.removeMessage":"Remove","inspector.model":"Model","inspector.modelDefault":"DSH default model","inspector.modelNone":"No model available","inspector.endHint":"The Output node writes configured variables into result.outputs; without variables it passes through the upstream text.","inspector.outputs":"Output variables","inspector.outputsHint":"Configured variables are exposed in result.outputs; names must be unique across the workflow. Leave empty to keep the legacy pass-through behavior.","inspector.outputVariableName":"Variable name","inspector.outputVariableValue":"Source","inspector.outputVariableType":"Type","inspector.outputAddVariable":"+ Add output variable","inspector.outputRemoveVariable":"Remove","inspector.outputMoveUp":"Move up","inspector.outputMoveDown":"Move down","inspector.outputEmpty":"No output variables configured; the upstream text is passed through.","inspector.classifierHint":"Runs the model and follows exactly one selected class branch. Downstream input is class_name; available variables: class_name, class_label, class_id, usage. Connect an outgoing edge for every class; a missing edge fails the run when that class is selected.","inspector.classifierQuery":"Input variable","inspector.classifierQueryHint":"Supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; defaults to {{input}}.","inspector.classifierInstruction":"Classification instruction (optional)","inspector.classifierInstructionHint":"Additional rules for the model; variable references are supported and included with the class list.","inspector.classifierClasses":"Classes","inspector.classifierClassesHint":"Category descriptions are shown to the model and returned as class_name. Branch labels appear in the editor/handles and are returned as class_label. Each class id is an outgoing handle; deleting a class removes its edges.","inspector.classifierClassLabel":"Branch label","inspector.classifierClassLabelPlaceholder":"e.g. Math","inspector.classifierClassName":"Category description","inspector.classifierClassNamePlaceholder":"Describe the inputs that belong here, e.g. math or logic questions","inspector.classifierAddClass":"+ Add class","inspector.classifierRemoveClass":"Remove","inspector.classifierMoveUp":"Move up","inspector.classifierMoveDown":"Move down","inspector.classifierDefaultLabel":"Class","inspector.classifierModelHint":"Leave empty to use the DSH default model; model, temperature, max tokens and reasoning effort can be overridden.","inspector.extractorHint":"Uses a model to extract parameters from the input. Each parameter becomes an output field; downstream input is the JSON of all parameters. Available variables: each parameter name, __is_success, __reason, __usage; __is_success is 1 on success.","inspector.extractorQuery":"Input variable","inspector.extractorQueryHint":"Supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; defaults to {{input}}.","inspector.extractorInstruction":"Instruction (optional)","inspector.extractorInstructionHint":"Additional extraction rules; variable references are supported.","inspector.extractorParameters":"Parameters to extract","inspector.extractorParametersHint":"Names start with a letter or underscore and are at most 30 characters. Descriptions are sent to the model in the schema; Required is used for prompting and result validation.","inspector.extractorAddParameter":"+ Add parameter","inspector.extractorRemoveParameter":"Remove","inspector.extractorMoveUp":"Move up","inspector.extractorMoveDown":"Move down","inspector.extractorParameterName":"Name","inspector.extractorParameterType":"Type","inspector.extractorParameterDescription":"Description","inspector.extractorParameterRequired":"Required","inspector.extractorParameterOptions":"Enum options (comma separated, optional)","inspector.extractorParameterOptionsHint":"String parameters only; used as an enum constraint for the model and result validation, exported as the select type.","inspector.extractorParameterDescriptionPlaceholder":"Describe the parameter, e.g. user name","inspector.extractorParameterDefaultDescription":"Describe the parameter to extract","inspector.extractorEmpty":"No parameters configured; add at least one before saving or running.","inspector.extractorModelHint":"Leave empty to use the DSH default model; model, temperature, max tokens and reasoning effort can be overridden.","inspector.aggregatorHint":"Selects the first executed variable in list order; references to unexecuted branches are skipped. Without grouping the output is output; with grouping enabled the outputs are <group>.output and the primary output is the first matched group. If no candidate is available, the node succeeds with an empty output and no output field.","inspector.aggregatorOutputType":"Output type (hint)","inspector.aggregatorOutputTypeHint":"Used for DSL and editor hints; the selected value is preserved at run time.","inspector.aggregatorVariables":"Variables (in priority order)","inspector.aggregatorVariablesHint":"Each entry must be a single reference; the first resolvable reference is selected. Available variables are listed below.","inspector.aggregatorVariablePlaceholder":"e.g. {{#nodes.tpl_a.text#}}","inspector.aggregatorAddVariable":"+ Add variable","inspector.aggregatorRemoveVariable":"Remove","inspector.aggregatorMoveUp":"Move up","inspector.aggregatorMoveDown":"Move down","inspector.aggregatorEmpty":"No variables configured; add at least one before saving or running.","inspector.aggregatorGroupEnabled":"Enable grouping","inspector.aggregatorGroupEnabledHint":"When enabled, multiple groups can be aggregated; each group picks its first available input. Downstream references use {{#nodes.<id>.<group>.output#}}.","inspector.aggregatorGroups":"Groups","inspector.aggregatorAddGroup":"+ Add group","inspector.aggregatorGroupName":"Group name","inspector.aggregatorGroupRemove":"Remove group","inspector.aggregatorGroupHint":"Group names start with a letter or underscore, are unique and at most 30 characters; renaming a group does not update downstream references.","inspector.documentHint":"Reads local files and extracts text. The input may resolve to one path or a JSON array of paths. PDF/DOCX/XLSX/PPTX use the DSH-bundled Python helper; text-like formats are handled in Node. Each file is capped at 20 MB; an empty input succeeds with empty text.","inspector.documentSource":"Input (local path or JSON array)","inspector.documentSourceHint":'Supports templates such as {{input}} or {{#nodes.start.input#}}. The value may be one local path or a JSON string array (for example ["C:/docs/a.pdf","C:/docs/b.docx"]). Relative paths resolve from the Host process working directory.',"inspector.documentFormatsHint":"Supports txt/md/html/xml/log/ini/toml/code text, json, yaml/yml and csv/tsv; plus pdf (pypdf), docx (python-docx), xlsx (openpyxl) and pptx (python-pptx). doc/xls/ppt, images and audio/video are not supported.","inspector.listHint":"The input must resolve to JSON array text. Operations run in the order filter \u2192 extract Nth \u2192 sort \u2192 take first N; an empty array skips all operations. The item type controls strict validation and which operators are available.","inspector.listSource":"Input (JSON array)","inspector.listSourceHint":"Supports templates such as {{input}} or {{#nodes.<id>.result#}}; the resolved value must be JSON array text.","inspector.listItemType":"Item type","inspector.listItemTypeHint":"Elements are strictly validated against this type at run time; mismatches return LIST_SOURCE_TYPE_MISMATCH.","inspector.listFilter":"Filter conditions","inspector.listFilterEnabled":"Enable filter","inspector.listFilterAdd":"+ Add condition","inspector.listFilterRemove":"Remove","inspector.listFilterKey":"File field","inspector.listFilterOperator":"Operator","inspector.listFilterValue":"Value","inspector.listFilterEmpty":"With filtering enabled and no conditions, the result is empty (same as the reference implementation).","inspector.listConditionValuePlaceholder":"Value (variables supported)","inspector.listFileListPlaceholder":'List value, e.g. ["image"] or image,document',"inspector.listExtract":"Extract item","inspector.listExtractEnabled":"Enable extract Nth","inspector.listExtractSerial":"Index (1-based, variables supported)","inspector.listExtractHint":"Runs after filtering and before sorting/limiting; out-of-range or invalid indexes return LIST_INVALID_INDEX.","inspector.listOrder":"Sort","inspector.listOrderEnabled":"Enable sort","inspector.listOrderDirection":"Direction","inspector.listOrderAsc":"Ascending","inspector.listOrderDesc":"Descending","inspector.listOrderKey":"File field","inspector.listOrderHint":"Strings sort by Unicode code point; numbers and booleans by value; file arrays by the selected field.","inspector.listLimit":"Take first N","inspector.listLimitEnabled":"Enable top N","inspector.listLimitSize":"Count","inspector.listLimitHint":"0 returns an empty array; a negative value disables the limit.","inspector.listOutputHint":"Outputs: result (JSON array text, same as primary output), first_record, last_record, count. For an empty array first_record/last_record are empty strings.","inspector.answer":"Answer","inspector.answerHint":"Supports variables (for example {{input}}, {{#nodes.<id>.text#}}); Answer is a terminal node with no outgoing edge. Multiple answer branches are allowed.","inspector.delete":"Delete node","inspector.runTo":"Run to this node","inspector.runToHint":"Execute from Start along the active path up to this node; later nodes are skipped and no run-history entry is written.","inspector.runSingle":"Run node only","inspector.runSingleHint":"Execute only this node (no upstream/downstream); provide input manually and no run-history entry is written.","run.title":"Run result","run.hint":"Click Run to execute the workflow.","run.empty":"(empty model response)","run.clear":"Clear","run.history":"History","run.historyTitle":"Run history","run.historyView":"History","run.historySuccess":"success","run.historyFailed":"failed","run.historyEmpty":"No runs recorded yet","run.historyStream":"stream","run.historySchedule":"schedule","run.historyWebhook":"webhook","run.historyIntegration":"integration","run.clearHistory":"Clear history","run.clearHistoryConfirm":"Clear all run history for this workflow? This cannot be undone.","run.backToResult":"Back to result","run.previewOutput":"Stopped at node","run.previewHint":"Executed only up to this node (later nodes skipped; no run-history entry)","run.singleOutput":"Node only","run.singleHint":"Executed only this node (no upstream/downstream; no run-history entry)","single.title":"Run node only","single.desc":"Only the selected node runs; upstream and downstream nodes are skipped.","single.input":"Input (passed as this node's input)","single.note":"Upstream outputs and variables are empty; templates referencing them may fail.","single.run":"Run","single.cancel":"Cancel","run.stop":"Stop run","run.cancelled":"Run cancelled","run.awaitingHuman":"Waiting for human input","run.humanTitle":"Pending human input","run.humanHint":"Fill in the form and choose an action to continue; resume uses the workflow snapshot captured at pause time.","run.humanExpires":"Valid until","run.humanCancel":"Abandon waiting","run.humanCancelled":"Waiting abandoned; this run was not recorded in history","run.humanNoActions":"This node has no action buttons; the form cannot be submitted.","run.humanNoFields":"This form has no fields; choose an action.","run.humanSelectPlaceholder":"Choose\u2026","run.humanFilePlaceholder":"Local file path, e.g. C:\\docs\\a.pdf","run.humanFileListPlaceholder":'JSON array, e.g. ["C:\\\\docs\\\\a.pdf"]',"run.humanFieldInvalid":"Check the form values before submitting","run.humanPending":"Pending human input","run.nodeWaiting":"Waiting for input","run.humanSnapshot":"Paused snapshot","run.integrationFired":"Integration event fired","monitor.title":"Run monitoring","monitor.subtitle":"Based on retained run history","monitor.retention":"Most recent 20 runs per workflow","monitor.refresh":"Refresh","monitor.close":"Close","monitor.loading":"Loading monitoring data\u2026","monitor.error":"Failed to load monitoring data","monitor.empty":"No run data yet","monitor.totalRuns":"Total runs","monitor.successRate":"Success rate","monitor.avgDuration":"Avg duration","monitor.totalTokens":"Total tokens","monitor.success":"success","monitor.failed":"failed","monitor.cancelled":"cancelled","monitor.appsWithRuns":"workflows with runs","monitor.totalDuration":"total time","monitor.inputTokens":"in","monitor.outputTokens":"out","monitor.byWorkflow":"By workflow","monitor.recentRuns":"Recent runs","monitor.appColumn":"Workflow","monitor.runs":"Runs","monitor.rate":"Success","monitor.avg":"Avg","monitor.tokens":"Tokens","monitor.lastRun":"Last run","kb.title":"Knowledge base","kb.subtitle":"Local documents \xB7 chunking \xB7 BM25 lexical retrieval (v1)","kb.refresh":"Refresh","kb.close":"Close","kb.name":"Name","kb.description":"Description (optional)","kb.create":"Create knowledge base","kb.empty":"No knowledge bases yet. Create one first.","kb.selectHint":"Select a knowledge base on the left to manage documents and test retrieval.","kb.documents":"Documents","kb.addDoc":"Add document","kb.docTitle":"Document title (optional)","kb.docText":"Document text (plain text)","kb.docTitlePlaceholder":"e.g. Product notes","kb.docTextPlaceholder":"Paste plain text to ingest\u2026","kb.docAdd":"Add document","kb.docDelete":"Delete","kb.docDeleteConfirm":"Delete this document?","kb.kbDelete":"Delete knowledge base","kb.kbDeleteConfirm":"Delete this knowledge base and all its documents? This cannot be undone.","kb.chunks":"chunks","kb.noDocs":"No documents yet","kb.testTitle":"Retrieval test","kb.query":"Query","kb.queryPlaceholder":"Enter a question or keywords\u2026","kb.topK":"Top K","kb.search":"Search","kb.searching":"Searching\u2026","kb.noHits":"No hits","kb.score":"score","kb.totalChunks":"total chunks","kb.loading":"Loading\u2026","kb.nameRequired":"Enter a knowledge base name.","kb.textRequired":"Enter document text.","kb.queryRequired":"Enter a query.","kb.pickFile":"Read text file","kb.pickFileHint":"Supports .txt / .md / .json / .csv / .log (up to 300,000 chars)","kb.fileEmpty":"The file is empty.","kb.fileTooLarge":"The file exceeds the 300,000 character limit.","kb.fileReadFailed":"Failed to read the file.","run.step":"Node","run.output":"Final output","run.live":"Streaming","run.liveWaiting":"Waiting for model output\u2026","run.reasoning":"Reasoning","run.citations":"Citations","run.classBranch":"Class","run.extractFailed":"Extraction validation failed","run.outputs":"Output variables","run.nodeRunning":"running\u2026","run.nodeDone":"done","run.nodeError":"error","run.retrying":"retrying","run.retries":"retries","run.fallbackDefault":"default value","run.fallbackFailBranch":"fail branch","run.defaultInput":"Enter the text to process","run.confirmReload":"There are unsaved changes. Reload anyway?","status.loading":"Loading workflow\u2026","status.saved":"Saved","status.running":"Running\u2026","status.resumingHuman":"Resuming human input\u2026","status.integrationTesting":"Triggering integration event\u2026","status.runningTo":"Running to","status.runningSingle":"Running node only","status.done":"Run finished","status.ranTo":"Stopped at","status.ranSingle":"Ran node only","status.dirty":"Unsaved changes","palette.section.basic":"Basic","palette.section.trigger":"Triggers","palette.triggerSchedule":"Schedule Trigger","palette.triggerScheduleDesc":"Run the workflow automatically on a cron or visual schedule","palette.triggerIntegration":"Integration Trigger","palette.triggerIntegrationDesc":"Receive local events and inject them using an output schema","palette.section.model":"Model","palette.section.logic":"Logic & data","palette.template":"Template","palette.templateDesc":"Compose text and variables","palette.ifElse":"If / else","palette.ifElseDesc":"Route to true / false branches","palette.assigner":"Variable assigner","palette.assignerDesc":"Write workflow variables for downstream nodes","inspector.nodeId":"Node ID","inspector.template":"Template","inspector.templateHint":"Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}}.","inspector.varHint":"Variables: {{input}} is the upstream text; {{#nodes.<id>.text#}} reads a node output; {{#vars.<name>#}} reads a variable.","inspector.ifElseHint":"When the condition passes, the true outlet is used; otherwise the false outlet.","inspector.logic":"Combine conditions","inspector.logicAnd":"All must match (AND)","inspector.logicOr":"Any may match (OR)","inspector.condition":"Condition","inspector.conditionLeft":"Left value","inspector.conditionOperator":"Operator","inspector.conditionRight":"Right value","inspector.addCondition":"+ Add condition","inspector.remove":"Remove","inspector.assignments":"Variable assignments","inspector.assignmentName":"Variable name","inspector.assignmentValue":"Value","inspector.addAssignment":"+ Add variable","inspector.assignerHint":"Assignments run in order; downstream nodes read them with {{#vars.<name>#}}.","operator.equals":"equals","operator.notEquals":"does not equal","operator.contains":"contains","operator.notContains":"does not contain","operator.startsWith":"starts with","operator.endsWith":"ends with","operator.isEmpty":"is empty","operator.isNotEmpty":"is not empty","operator.gt":"greater than (number)","operator.lt":"less than (number)","operator.gte":"greater than or equal","operator.lte":"less than or equal","run.variables":"Variables","run.branchTrue":"true branch","run.branchFalse":"false branch","run.iterationItem":"Iteration","run.loopItem":"Loop","palette.section.code":"Code & network","palette.code":"Code","palette.codeDesc":"Run a Python / JavaScript snippet","palette.http":"HTTP","palette.httpDesc":"Make a guarded HTTP request","palette.agentDesc":"Run a real DSH agent with a tool loop","palette.toolDesc":"Complete a tool task through a DSH agent tool loop","palette.iterationDesc":"Run ordered steps for each array item","palette.loopDesc":"Repeat ordered steps up to a limit with loop variables and break conditions","palette.humanInputDesc":"Pause the workflow and wait for a form submission and action choice","palette.section.knowledge":"Knowledge","palette.knowledge":"Knowledge retrieval","palette.knowledgeDesc":"Retrieve relevant chunks from a local knowledge base","inspector.language":"Language","inspector.code":"Code","inspector.codeHint":"Define main(inputs) returning a JSON-serializable value; inputs contains input, vars and nodes.","inspector.method":"Method","inspector.url":"URL","inspector.headers":"Request headers","inspector.headerName":"Header name","inspector.headerValue":"Value","inspector.addHeader":"+ Add header","inspector.body":"Request body","inspector.timeout":"Timeout (ms)","inspector.httpHint":"Variables work in URL, headers and body; redirects are not followed; private and loopback addresses are blocked.","inspector.modelDefaultOption":"DSH default model (follow settings)","inspector.modelOverrideHint":"Leave empty to use the current DSH default. You can override provider/model per node and set temperature and reasoning effort.","inspector.modelVariableMode":"Use a workflow model variable (shared)","inspector.modelVariable":"Model variable","inspector.modelVariableMissingOption":"missing variable","inspector.modelVariableMissingHint":"The referenced model variable does not exist; create it in the Model variables panel or choose another one.","inspector.modelVariableBound":"Effective model:","inspector.modelVariableParamsOverride":"parameters from variable","inspector.modelVariableParamsOverrideHint":"This model variable sets completion parameters; node temperature, max tokens and reasoning effort are ignored.","inspector.modelVariableHint":"Model variables are shared by LLM nodes; changing one updates every node that references it. If the variable has no completion parameters, node temperature, max tokens and reasoning effort remain the fallback.","inspector.manageModelVariables":"Manage model variables","inspector.temperature":"Temperature (optional, 0\u20132)","inspector.reasoningEffort":"Reasoning effort (optional)","inspector.maxTokens":"Max output tokens (optional)","inspector.separateReasoning":"Separate <think> reasoning tags","inspector.separateReasoningHint":"When enabled, <think>\u2026</think> content moves from text into reasoning_content; native DSH reasoning is always streamed separately.","inspector.llmParamsHint":"The DSH LLM service currently accepts temperature, max_tokens and reasoning_effort; top_p, frequency penalty, presence penalty and stop are not available yet.","inspector.structuredOutput":"Enable structured output","inspector.structuredOutputHint":"DSH has no native response_format: when enabled, the JSON Schema is added to the prompt and the model output is parsed and validated. A non-conforming answer fails the node.","inspector.schemaFields":"Fields","inspector.schemaJson":"JSON Schema","inspector.schemaAi":"AI generate","inspector.schemaAiHint":"Describe the fields, types and required fields in natural language. The current LLM node model (or the DSH default) generates a JSON Schema; the result replaces the current Schema.","inspector.schemaAiPlaceholder":"e.g. Extract the review sentiment (positive/negative/neutral), a confidence score 0\u20131, and a short summary.","inspector.schemaAiDescription":"Schema description","inspector.schemaAiGenerate":"Generate JSON Schema","inspector.schemaAiGenerating":"Generating\u2026","inspector.schemaAiDescriptionRequired":"Describe the fields you want first.","inspector.schemaAiResultHint":"After generation the editor switches to the JSON Schema tab; you can keep editing there or switch back to Fields for top-level changes.","inspector.schemaAddField":"+ Add field","inspector.schemaRemoveField":"Remove","inspector.schemaFieldName":"Field name","inspector.schemaFieldType":"Type","inspector.schemaFieldDescription":"Description (optional)","inspector.schemaFieldRequired":"Required","inspector.schemaFieldEnumValues":"Enum values (comma-separated)","inspector.schemaEmpty":"Schema is empty","inspector.schemaInvalidPrefix":"Invalid schema: ","inspector.schemaMustObject":"Schema must be a JSON object","inspector.schemaFieldsUnsupported":"This schema cannot be shown in the field editor (root must be object with object properties); edit it in JSON Schema.","inspector.structuredOutputResultHint":"On success the validated JSON is output as text and structured_output; top-level fields are available as {{#nodes.<id>.structured_output.<field>#}}.","inspector.errorHandling":"Error handling","inspector.errorHandlingHint":'After retries are exhausted, continue with the configured strategy; a fail branch needs an edge from the "error" outlet below the node.',"inspector.retryOnFailure":"Retry on failure","inspector.retryMax":"Max retries (1\u201310)","inspector.retryInterval":"Retry interval (ms, 100\u20135000)","inspector.retryBackoff":"Exponential backoff","inspector.retryBackoffHint":"When enabled, the wait grows by the backoff multiplier and is capped by the max interval; otherwise a fixed interval is used.","inspector.retryMultiplier":"Backoff multiplier (1\u201310)","inspector.retryMaxInterval":"Max backoff interval (ms)","inspector.retryHint":"Only transient failures such as networks, model services, timeouts and 5xx responses are retried; cancellations and deterministic configuration errors are not.","inspector.errorStrategy":"Fallback strategy","inspector.errorStrategyNone":"Stop the run (default)","inspector.errorStrategyDefault":"Continue with default values","inspector.errorStrategyFailBranch":"Take the fail branch","inspector.defaultValues":"Default outputs on failure","inspector.defaultValuesHint":'Only used with "Continue with default values"; text becomes the next node input, other fields are referenced as {{#nodes.<id>.<field>#}}.',"inspector.defaultValueAdd":"+ Add default output","inspector.defaultValueRemove":"Remove","inspector.defaultValueKey":"Output field","inspector.defaultValueType":"Type","inspector.defaultValueValue":"Default value","inspector.defaultValueKeyPlaceholder":"Field name","inspector.failBranchHint":'Connect the "error" outlet below the node to an error handler. On failure the node exposes error_message and error_type, then continues along the fail branch.',"inspector.defaultValueErrorsHint":"On failure error_message and error_type are always added; default value types are preserved in Dify DSL.","inspector.vars":"Available variables","inspector.varInput":"upstream output","inspector.varPrefix":"variable","inspector.copied":"Copied: ","inspector.copyFailed":"Copy failed (clipboard unavailable)","inspector.copyVar":"Click to copy reference","inspector.agentTask":"Task / prompt","inspector.agentTaskHint":"Supports variables; sent as the user message to the DSH agent.","inspector.agentPreset":"Agent preset (optional)","inspector.agentPresetHint":"Empty uses the deployment default (standard); for example standard / minimal / ptc / cordis, as installed here.","inspector.agentCwd":"Working directory (optional)","inspector.agentCwdHint":"Empty uses the DSH default working directory; the agent runs tools there.","inspector.agentTimeout":"Timeout (ms)","inspector.agentMaxSteps":"Max steps (optional, soft cap)","inspector.agentModelNote":"Agent nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.","inspector.agentHint":"Creates a real DSH agent session with a tool loop. Tool calls that need approval stay paused until approved in that session or the timeout expires.","inspector.toolBridgeHint":"DSH exposes no plugin API that executes a tool by name. The Tool node completes a task through a DSH agent tool loop: calls still pass through permissions, approval and the sandbox. Dify tool marketplaces, provider/tool_name selections and parameter schemas cannot be migrated.","inspector.toolHints":"Tool hints (optional)","inspector.toolHintsHint":"Tool names the agent should try first (comma or newline separated). This is task guidance only, not an enforced limit; the selected preset decides which tools are available.","inspector.toolCatalog":"Tools visible to the host scope (read-only)","inspector.toolCatalogHint":"Lists entries returned by ctx.tools.getAll() in the plugin scope; preset-injected built-in tools may be absent. Actual availability follows the selected preset. Clicking adds a hint only; it grants nothing and does not restrict the agent.","inspector.toolCatalogEmpty":"No host tool catalog was read; the agent can still use the tools provided by its preset.","inspector.toolModelNote":"Tool nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.","inspector.toolHint":"Creates a real DSH agent session and lets the agent decide whether and how to call tools. Tool calls that need approval stay paused until approved in that session or the timeout expires. Dify provider/tool parameter bindings have no DSH equivalent.","inspector.toolOutputHint":"Outputs: text (primary), sessionId, provider, model, steps, toolCalls, turnEndReason, plus inputTokens/outputTokens/totalTokens when available.","inspector.iterationInput":"Iteration input (JSON array)","inspector.iterationInputHint":"Template supporting variables (default {{input}}). It must resolve to a JSON array; empty input means an empty array, up to 1000 items.","inspector.iterationParallel":"Run in parallel","inspector.iterationParallelHint":"Executes multiple items concurrently up to the limit; outputs stay in input order.","inspector.iterationParallelNums":"Maximum parallelism (1\u2013100)","inspector.iterationErrorMode":"Item failure handling","inspector.iterationErrorModeHint":"Applies only to a single item failure; cancellation always stops the run. Continue modes store null for the failed item; remove mode omits its output.","inspector.iterationErrorTerminated":"Stop the iteration (terminated)","inspector.iterationErrorContinue":"Continue with null for the failed item (continue-on-error)","inspector.iterationErrorRemove":"Continue and omit the failed output (remove-abnormal-output)","inspector.iterationFlatten":"Flatten array outputs","inspector.iterationFlattenHint":"When every item output is a JSON array, flatten all elements into one array; otherwise keep per-item strings or null.","inspector.iterationBody":"Body (ordered steps)","inspector.iterationBodyHint":"Steps run in order and each step output becomes the next input. Only linear regular nodes are supported; branches, question classifiers, nested iterations and explicit body edges are not supported yet.","inspector.iterationAddStep":"Add step\u2026","inspector.iterationNoBody":"No body steps yet; add at least one step.","inspector.iterationEditStep":"Edit","inspector.iterationMoveUp":"Up","inspector.iterationMoveDown":"Down","inspector.iterationRemoveStep":"Remove","inspector.iterationOutput":"Output","inspector.iterationOutputHint":"Each round reads the selected field from the selected child; the iteration output is a JSON array and step fields include output, iteration_length, failed and succeeded, plus inputTokens/outputTokens/totalTokens when model usage is present.","inspector.iterationOutputNode":"Output node","inspector.iterationOutputField":"Output field","inspector.iterationOutputFieldHint":"Defaults to text; other child field names (such as structured_output) are allowed.","inspector.iterationItemHint":"Child variables: {{#nodes.<iteration-id>.item#}} current item and {{#nodes.<iteration-id>.index#}} 0-based index; the first step also receives the item as {{input}}.","inspector.iterationBack":"Back to iteration","inspector.iterationChildHint":"Editing an iteration child step; it is saved with its iteration node and can reference the current item/index.","inspector.loopBack":"Back to loop","inspector.loopChildHint":"Editing a loop child step; it is saved with its loop node and can reference the current loop variables and loop_round.","inspector.loopCount":"Maximum loop count (1\u2013100)","inspector.loopCountHint":"Maximum rounds to run. Reaching the limit ends with loop_completed; a break condition or a Break loop step can stop it earlier.","inspector.loopVariables":"Loop variables","inspector.loopVariablesHint":"Names must be unique identifiers (letters, digits, underscore). Constants are validated by type (number/boolean/object/array use JSON text); variable mode requires a single reference such as {{input}} or {{#nodes.<id>.<field>#}}.","inspector.loopVariableName":"Name","inspector.loopVariableType":"Type","inspector.loopVariableMode":"Mode","inspector.loopVariableValue":"Initial value","inspector.loopVariableValueConstant":"Constant","inspector.loopVariableValueVariable":"Variable reference","inspector.loopVariableValueHint":"Constant: number/boolean or JSON; variable reference: e.g. {{input}} or {{#nodes.start_1.text#}}","inspector.loopVariableAdd":"+ Add loop variable","inspector.loopVariableRemove":"Remove variable","inspector.loopVariableUpdateHint":"Inside the loop, a variable-assigner that targets the same variable name updates the loop variable; later steps in the same round see it immediately and the next round continues with it.","inspector.loopBreak":"Loop termination conditions","inspector.loopBreakHint":"Checked after each round; matching the logic stops the loop. Loop variables, child outputs and outer references are available. No pre-round check is performed.","inspector.loopBreakAdd":"+ Add termination condition","inspector.loopBody":"Loop body (ordered steps)","inspector.loopBodyHint":"Steps run in order each round. A Break loop step exits the loop when reached; later steps are skipped. Only linear regular nodes (including loop-end) are supported; branches, nested containers and explicit body edges are not.","inspector.loopNoBody":"No body steps yet; add at least one step.","inspector.loopEndHint":"A Break loop step ends the current round and exits the loop when reached. It is only valid inside a loop and produces no new output; later steps do not run.","inspector.loopOutputHint":"The loop output is a JSON object of final loop variables plus loop_round (1-based). Step fields include each variable, loop_round, loop_count, completed_reason and output, plus token fields when available.","inspector.loopItemHint":"Child variables: {{#nodes.LOOPID.<name>#}} reads a loop variable; {{#nodes.LOOPID.loop_round#}} is the current 1-based round and {{#nodes.LOOPID.loop_index#}} the 0-based round.","inspector.humanFormContent":"Form content","inspector.humanFormContentHint":"Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}} and {{#$output.<field>#}} slots; submitted values replace the output slots and become the primary node output.","inspector.humanFields":"Form fields","inspector.humanFieldsHint":"Every field is required. Names must be identifiers (max 30 chars). File fields take a local path; file-list fields take a JSON array of paths.","inspector.humanFieldName":"Name","inspector.humanFieldType":"Type","inspector.humanFieldTypeParagraph":"Paragraph","inspector.humanFieldTypeSelect":"Select","inspector.humanFieldTypeFile":"File path","inspector.humanFieldTypeFileList":"File path list","inspector.humanFieldDefaultSource":"Default source","inspector.humanFieldDefaultConstant":"Constant","inspector.humanFieldDefaultVariable":"Variable reference","inspector.humanFieldDefaultValue":"Default value","inspector.humanFieldDefaultRef":"Default reference","inspector.humanFieldOptions":"Options (one per line)","inspector.humanAddField":"+ Add field","inspector.humanRemoveField":"Remove field","inspector.humanActions":"Action buttons","inspector.humanActionsHint":"At least one action. The action id is the outgoing edge handle; the title appears on the button and step. Up to 10 actions.","inspector.humanActionId":"Action id","inspector.humanActionTitle":"Button title","inspector.humanDefaultActionTitle":"Action","inspector.humanActionStyle":"Style","inspector.humanActionStyleDefault":"Default","inspector.humanActionStylePrimary":"Primary","inspector.humanActionStyleAccent":"Accent","inspector.humanActionStyleGhost":"Ghost","inspector.humanAddAction":"+ Add action","inspector.humanRemoveAction":"Remove action","inspector.humanTimeout":"Wait timeout (1\u2013720)","inspector.humanTimeoutUnit":"Unit","inspector.humanTimeoutUnitHour":"Hours","inspector.humanTimeoutUnitDay":"Days","inspector.humanTimeoutHint":"After expiry the pause becomes invalid and the workflow must run again; expiry does not automatically continue along a branch.","inspector.humanInputHint":"The run pauses here and shows a local form; after submission it continues along the selected action edge. Resume uses the workflow snapshot taken when the node paused. File fields store local path text only; files are not uploaded or copied.","inspector.scheduleEnabled":"Enable schedule trigger","inspector.scheduleMode":"Schedule mode","inspector.scheduleModeVisual":"Visual","inspector.scheduleModeCron":"Cron expression","inspector.scheduleFrequency":"Frequency","inspector.scheduleFrequencyHourly":"Hourly","inspector.scheduleFrequencyDaily":"Daily","inspector.scheduleFrequencyWeekly":"Weekly","inspector.scheduleFrequencyMonthly":"Monthly","inspector.scheduleOnMinute":"Minute of hour (0\u201359)","inspector.scheduleTime":"Run time (12-hour clock)","inspector.scheduleTimePlaceholder":"e.g. 12:00 AM or 2:30 PM","inspector.scheduleWeekdays":"Weekdays","inspector.scheduleWeekdaySun":"Sun","inspector.scheduleWeekdayMon":"Mon","inspector.scheduleWeekdayTue":"Tue","inspector.scheduleWeekdayWed":"Wed","inspector.scheduleWeekdayThu":"Thu","inspector.scheduleWeekdayFri":"Fri","inspector.scheduleWeekdaySat":"Sat","inspector.scheduleMonthlyDays":"Days of month (comma separated, 1\u201331 or last)","inspector.scheduleMonthlyDaysPlaceholder":"e.g. 1,15,last","inspector.scheduleCron":"Cron expression (5 fields or @ macro)","inspector.scheduleCronPlaceholder":"e.g. 0 9 * * 1-5 or @daily","inspector.scheduleCronHint":"Supports standard 5-field Cron (minute hour day month weekday) and @hourly/@daily/@weekly/@monthly/@yearly macros; 6-field second-level expressions are not supported.","inspector.scheduleTimezone":"Timezone (IANA)","inspector.scheduleTimezonePlaceholder":"UTC; e.g. Asia/Shanghai","inspector.scheduleTimezoneHint":"Parsed as an IANA timezone name and converted to UTC; invalid timezones cannot be saved.","inspector.scheduleHint":"Once saved, the background scheduler runs the workflow on this plan. A trigger cannot coexist with a Start node, and one workflow allows at most one schedule trigger. Scheduled runs use empty input; downstream nodes can reference {{#nodes.<ID>.scheduled_at#}}, triggered_at and trigger_source.","inspector.scheduleNext":"Next run (estimated from current config)","inspector.scheduleCompiled":"Resolved cron","inspector.scheduleNextNone":"The current configuration has no executable future time","inspector.scheduleInvalid":"The current schedule is invalid","inspector.scheduleEnabledHint":"When off, the saved configuration is kept but does not run; re-enable and save to resume from the next scheduled time.","inspector.integrationEventName":"Event name","inspector.integrationEventNamePlaceholder":"e.g. order.created","inspector.integrationEventLabel":"Event display name (optional)","inspector.integrationProviderName":"Provider name (optional)","inspector.integrationOutputSchema":"Output schema (JSON)","inspector.integrationOutputSchemaHint":"The top-level must be object. Properties declare event fields; leave empty to accept any object and expose every key as an output field.","inspector.integrationEventParameters":"Event parameter constants (JSON object, optional)","inspector.integrationEventParametersHint":"Static values are merged into event fields first and overridden by matching payload keys; with an output schema only schema parameters become fields, without one every key becomes a field.","inspector.integrationFields":"Output fields","inspector.integrationNoFields":"No declared fields (any object payload; every key becomes an output)","inspector.integrationEndpoint":"Local event endpoint","inspector.integrationEndpointHint":"The Inspector Test event action calls this same endpoint with source:'integration' and records history; external calls sit behind the DSH local authentication boundary.","inspector.integrationTest":"Test event","inspector.integrationTesting":"Triggering\u2026","inspector.integrationHint":"After saving, trigger through the local event endpoint or Test event. An integration trigger cannot coexist with Start; Dify plugin subscriptions/provider callbacks are not migrated, only provider/subscription metadata is preserved for DSL roundtrip.","inspector.integrationMetadataHint":"Dify plugin subscription/provider metadata is preserved for DSL roundtrip only; no provider is invoked locally.","env.title":"Model variables (LLM environment variables)","env.subtitle":"Several LLM nodes can reference the same variable; editing it updates all referencing nodes. Only the LLM type is supported for now.","env.empty":"No model variables yet","env.new":"+ New model variable","env.name":"Variable name","env.namePlaceholder":"e.g. SHARED_MODEL","env.nameHint":"Start with a letter or underscore; use letters, digits and underscores only. Renaming updates referencing nodes automatically.","env.model":"Model (provider / model)","env.modelPlaceholder":"Choose a DSH model","env.modelMissing":"Choose a provider/model (currently empty)","env.temperature":"Temperature (optional, 0\u20132)","env.maxTokens":"Max output tokens (optional)","env.reasoningEffort":"Reasoning effort (optional)","env.completionHint":"Setting any parameter overrides the referencing nodes\u2019 temperature/max tokens/reasoning effort; leave all empty to use each node\u2019s own parameters.","env.description":"Description (optional)","env.delete":"Delete variable","env.deleteHint":"Deleting switches referencing LLM nodes back to node-level model selection.","env.close":"Close","inspector.knowledgeBase":"Knowledge base","inspector.knowledgeNone":"No knowledge base selected","inspector.knowledgeBaseHint":"Select a local knowledge base; create one and add documents in the Knowledge panel first.","inspector.knowledgeManage":"Manage knowledge bases","inspector.knowledgeQuery":"Query template","inspector.knowledgeQueryHint":"Supports variables; defaults to {{input}}.","inspector.knowledgeTopK":"Top K (1\u201310)","inspector.knowledgeThreshold":"Score threshold (optional)","inspector.knowledgeHint":'Formats retrieved chunks as "[n] title (chunk, score)" plus text for the output; empty when nothing matches. Downstream nodes can also reference the sources and count fields.'},vh={llm:"palette.llm","template-transform":"palette.template","variable-assigner":"palette.assigner",code:"palette.code",http:"palette.http",agent:"palette.agent",tool:"palette.tool","parameter-extractor":"palette.parameterExtractor","variable-aggregator":"palette.aggregator","document-extractor":"palette.documentExtractor","list-operator":"palette.listOperator","knowledge-retrieval":"palette.knowledge"},HS={terminated:"inspector.iterationErrorTerminated","continue-on-error":"inspector.iterationErrorContinue","remove-abnormal-output":"inspector.iterationErrorRemove"},VS={...vh,"loop-end":"palette.loopEnd"},Xe=class extends Error{constructor(t,o){super(t);Ha(this,"code");this.name="StudioApiError",this.code=o}};function xh(e){let n=`/workflow-canvas/${e}`;if(typeof document>"u")return n;try{let t=new URL(document.baseURI);return t.protocol!=="http:"&&t.protocol!=="https:"?n:(t.pathname.endsWith("/")||(t.pathname+="/"),t.search="",t.hash="",new URL(`workflow-canvas/${e}`,t).pathname)}catch{return n}}async function Ve(e,n={},t=12e4){let o=new AbortController,r=setTimeout(()=>o.abort(),t);try{let i;try{i=await fetch(xh(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:n}),signal:o.signal,credentials:"same-origin"})}catch(u){throw o.signal.aborted?new Xe("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Xe(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${u instanceof Error?u.message:String(u)}`,"CONNECTION")}let a;try{a=await i.json()}catch{throw new Xe(`HTTP ${i.status}`,"PARSE")}let l=a!==null&&typeof a=="object"?a:{};if(!i.ok||l.ok===!1){let u=l.error!==null&&typeof l.error=="object"?l.error:{},d=typeof u.message=="string"?u.message:`HTTP ${i.status}`,f=typeof u.code=="string"?u.code:void 0;throw new Xe(d,f)}if(!("value"in l))throw new Xe("\u54CD\u5E94\u7F3A\u5C11 value","PARSE");return l.value}finally{clearTimeout(r)}}async function FS(e,n,t,o=6e5,r){let i=new AbortController,a=setTimeout(()=>i.abort(),o),l=()=>i.abort();r&&(r.aborted?i.abort():r.addEventListener("abort",l,{once:!0}));try{let u;try{u=await fetch(xh(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:n}),signal:i.signal,credentials:"same-origin"})}catch(y){throw r?.aborted?new Xe("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new Xe("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Xe(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${y instanceof Error?y.message:String(y)}`,"CONNECTION")}if(!u.ok){let y=`HTTP ${u.status}`,g;try{let w=await u.json();typeof w.error?.message=="string"&&(y=w.error.message),typeof w.error?.code=="string"&&(g=w.error.code)}catch{}throw new Xe(y,g)}if(!(u.headers.get("content-type")??"").includes("ndjson")){let y="\u8FD0\u884C\u63A5\u53E3\u672A\u8FD4\u56DE\u4E8B\u4EF6\u6D41",g;try{let w=await u.json();typeof w.error?.message=="string"&&(y=w.error.message),typeof w.error?.code=="string"&&(g=w.error.code)}catch{}throw new Xe(y,g??"PARSE")}if(!u.body)throw new Xe("\u54CD\u5E94\u6CA1\u6709\u53EF\u8BFB\u6D41","PARSE");let f=u.body.getReader(),m=new TextDecoder,p="",h=y=>{let g=y.trim();if(g==="")return;let w;try{w=JSON.parse(g)}catch{throw new Xe("\u4E8B\u4EF6\u6D41\u5305\u542B\u975E\u6CD5 JSON","PARSE")}if(w!==null&&typeof w=="object"&&w.type==="run-error"){let b=w.error;throw new Xe(typeof b?.message=="string"?b.message:"\u8FD0\u884C\u5931\u8D25",typeof b?.code=="string"?b.code:"RUN_ERROR")}t(w)};for(;;){let{value:y,done:g}=await f.read();if(g)break;p+=m.decode(y,{stream:!0});let w=p.indexOf(`
`);for(;w>=0;){let b=p.slice(0,w);p=p.slice(w+1),h(b),w=p.indexOf(`
`)}}p+=m.decode(),p.trim()!==""&&h(p)}catch(u){throw r?.aborted?new Xe("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new Xe("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):u}finally{clearTimeout(a),r?.removeEventListener("abort",l)}}function ya(e){try{let n=new Date(e);return Number.isNaN(n.getTime())?e:n.toDateString()===new Date().toDateString()?n.toLocaleTimeString():n.toLocaleString()}catch{return e}}function va(e){return!Number.isFinite(e)||e<0?"\u2014":e<1e3?`${Math.round(e)} ms`:`${(e/1e3).toFixed(e<1e4?2:1)} s`}function gh(e){return e===null||!Number.isFinite(e)?"\u2014":`${(e*100).toFixed(1)}%`}function xa(e){return new Intl.NumberFormat().format(Number.isFinite(e)?e:0)}function wh(e){let t=(e.status==="success"?e.result?.output||e.input||"":e.error?.message??"").replace(/\s+/g," ").trim();return t.length>140?`${t.slice(0,140)}\u2026`:t}var zS={start:"var(--dsw-alias-state-success-primary, #3aa675)","trigger-schedule":"var(--dsw-alias-state-warn-primary, #d99a2b)","trigger-integration":"var(--dsw-alias-button-info-fill, #4d7cff)",end:"var(--dsw-alias-state-idle-primary, #8b93a7)",answer:"var(--dsw-alias-state-success-primary, #3aa675)",llm:"var(--dsw-alias-button-info-fill, #4d7cff)","template-transform":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","if-else":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-assigner":"var(--dsw-alias-state-success-primary, #3aa675)",code:"var(--dsw-alias-button-info-fill, #4d7cff)",http:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)",agent:"var(--dsw-alias-button-info-fill, #4d7cff)",tool:"var(--dsw-alias-state-warn-primary, #d99a2b)",iteration:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)",loop:"var(--dsw-alias-state-warn-primary, #d99a2b)","loop-end":"var(--dsw-alias-state-error-primary, #e5604d)","human-input":"var(--dsw-alias-state-warn-primary, #d99a2b)","question-classifier":"var(--dsw-alias-state-success-primary, #3aa675)","parameter-extractor":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-aggregator":"var(--dsw-alias-state-success-primary, #3aa675)","document-extractor":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","list-operator":"var(--dsw-alias-button-info-fill, #4d7cff)","knowledge-retrieval":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)"},ou={start:"START","trigger-schedule":"SCHED","trigger-integration":"INTEG",end:"OUT",answer:"ANSWER",llm:"LLM","template-transform":"TPL","if-else":"IF","variable-assigner":"VAR",code:"CODE",http:"HTTP",agent:"AGENT",tool:"TOOL",iteration:"ITER",loop:"LOOP","loop-end":"BREAK","human-input":"HUMAN","question-classifier":"QC","parameter-extractor":"PE","variable-aggregator":"AGG","document-extractor":"DOC","list-operator":"LIST","knowledge-retrieval":"KB"};function bh(e,n,t,o="output"){let r=`node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,i;if(e==="start")i={kind:e,title:t.start,input:t.input};else if(e==="trigger-schedule"){let a=fa();i={kind:e,title:t.triggerSchedule,scheduleMode:a.mode,scheduleFrequency:a.frequency,scheduleCronExpression:a.cronExpression,scheduleVisualConfig:a.visualConfig,scheduleTimezone:a.timezone,scheduleEnabled:!0}}else if(e==="trigger-integration")i={kind:e,title:t.triggerIntegration,integrationEventName:"event.received",integrationEventLabel:"\u6536\u5230\u4E8B\u4EF6",integrationProviderName:"\u672C\u5730\u96C6\u6210",integrationOutputSchema:JSON.stringify({type:"object",properties:{message:{type:"string",description:"\u4E8B\u4EF6\u6D88\u606F"}}},null,2),integrationEventParameters:"{}",integrationEventConfigurations:"{}"};else if(e==="llm")i={kind:e,title:t.llm,promptMessages:[{role:"user",text:"{{input}}"}]};else if(e==="template-transform")i={kind:e,title:t.template,template:"{{input}}"};else if(e==="if-else")i={kind:e,title:t.ifElse,logic:"and",conditions:[{left:"{{input}}",operator:"contains",right:""}]};else if(e==="variable-assigner")i={kind:e,title:t.assigner,assignments:[{name:"var1",value:"{{input}}"}]};else if(e==="code")i={kind:e,title:t.code,language:"python",code:`def main(inputs):
    return {"text": inputs.get("input", "")}
`};else if(e==="http")i={kind:e,title:t.http,method:"GET",url:"https://example.com",headers:[],body:"",timeoutMs:3e4};else if(e==="agent"||e==="tool")i={kind:e,title:e==="agent"?t.agent:t.tool,prompt:"{{input}}",systemPrompt:"",presetId:"",cwd:"",timeoutMs:18e4,...e==="tool"?{allowedTools:[]}:{}};else if(e==="iteration")i={kind:e,title:t.iteration,iteratorSource:"{{input}}",bodyOrder:[],outputNodeId:"",outputField:"text",isParallel:!1,parallelNums:10,errorHandleMode:"terminated",flattenOutput:!0};else if(e==="loop")i={kind:e,title:t.loop,loopCount:10,loopVariables:[],breakConditions:[],breakLogic:"and",bodyOrder:[]};else if(e==="loop-end")i={kind:e,title:t.loopEnd};else if(e==="human-input")i={kind:e,title:t.humanInput,formContent:`\u8BF7\u586B\u5199\u4EE5\u4E0B\u5185\u5BB9\uFF1A

`,humanInputs:[],humanActions:[{id:"submit",title:"\u63D0\u4EA4",buttonStyle:"primary"}],humanTimeout:Jc,humanTimeoutUnit:"hour"};else if(e==="question-classifier"){let a=t.classLabel;i={kind:e,title:t.classifier,query:"{{input}}",instruction:"",classes:[{id:"class-1",name:`${a} 1`,label:`${a} 1`},{id:"class-2",name:`${a} 2`,label:`${a} 2`}]}}else e==="parameter-extractor"?i={kind:e,title:t.extractor,query:"{{input}}",instruction:"",parameters:[]}:e==="variable-aggregator"?i={kind:e,title:t.aggregator,outputType:"any",variables:[]}:e==="document-extractor"?i={kind:e,title:t.documentExtractor,documentSource:"{{input}}"}:e==="list-operator"?i={kind:e,title:t.listOperator,listSource:"{{input}}",listItemType:"string",listFilter:{enabled:!1,conditions:[]},listExtract:{enabled:!1,serial:"1"},listOrder:{enabled:!1,key:"",direction:"asc"},listLimit:{enabled:!1,size:10}}:e==="answer"?i={kind:e,title:t.answer,answer:"{{input}}"}:e==="knowledge-retrieval"?i={kind:e,title:t.knowledge,knowledgeBaseId:"",query:"{{input}}",topK:3,scoreThreshold:0}:e==="end"?i={kind:e,title:t.end,outputs:[{name:o,value:"{{input}}",type:"string"}]}:i={kind:e,title:t.end};return{id:r,type:e,position:n,data:i}}function kh(e){let n=fa();return{mode:e.scheduleMode??n.mode,frequency:e.scheduleFrequency??n.frequency,cronExpression:e.scheduleCronExpression??n.cronExpression,visualConfig:e.scheduleVisualConfig??n.visualConfig,timezone:e.scheduleTimezone??n.timezone}}function BS(e){if(e.kind==="start")return e.input?.trim()||"\u2014";if(e.kind==="trigger-schedule")try{let o=kh(e),r=$c(o),i=Lc(r,o.timezone,Date.now(),1)[0],a="\u2014";if(i)try{a=`\u4E0B\u6B21 ${new Date(i).toLocaleString(void 0,{timeZone:o.timezone})} (${o.timezone})`}catch{a=`\u4E0B\u6B21 ${i}`}return`\u5B9A\u65F6 \xB7 ${e.scheduleEnabled===!1?"\u5DF2\u505C\u7528":"\u5DF2\u542F\u7528"} \xB7 ${r}
${a}`}catch{return"\u5B9A\u65F6 \xB7 \u8BA1\u5212\u65E0\u6548"}if(e.kind==="trigger-integration"){let o=Rc(e.integrationOutputSchema);return`\u96C6\u6210 \xB7 ${e.integrationEventName?.trim()||"\u672A\u547D\u540D\u4E8B\u4EF6"}
${o.length>0?`\u8F93\u51FA ${o.join(" / ")}`:"\u672A\u58F0\u660E\u8F93\u51FA\u5B57\u6BB5"}`}if(e.kind==="end"){let o=e.outputs??[];return o.length>0?o.map(r=>`${r.name} = ${r.value}`).join(`
`):"\u2014"}if(e.kind==="answer")return e.answer?.trim()||"{{input}}";if(e.kind==="question-classifier")return(e.classes??[]).map(r=>r.label||r.name).join(" / ")||"\u2014";if(e.kind==="parameter-extractor"){let o=e.parameters??[];return o.length>0?o.map(r=>`${r.name}: ${r.type}`).join(" \xB7 "):"\u2014"}if(e.kind==="variable-aggregator")return e.advancedSettings?.groupEnabled===!0?e.advancedSettings.groups.map(o=>o.groupName).join(" / ")||"\u2014":(e.variables??[]).join(" | ")||"\u2014";if(e.kind==="document-extractor")return e.documentSource?.trim()||"{{input}}";if(e.kind==="list-operator"){let o=[e.listSource?.trim()||"{{input}}"];return e.listFilter?.enabled&&o.push(`filter ${e.listFilter.conditions.length}`),e.listExtract?.enabled&&o.push(`#${e.listExtract.serial}`),e.listOrder?.enabled&&o.push(e.listOrder.direction==="desc"?"sort \u2193":"sort \u2191"),e.listLimit?.enabled&&o.push(`top ${e.listLimit.size}`),o.join(" \xB7 ")}if(e.kind==="template-transform")return e.template?.trim()||"{{input}}";if(e.kind==="if-else"){let o=e.conditions??[],r=o[0],i=r?`${r.left} ${r.operator} ${r.right}`.trim():"";return`IF / ELSE \xB7 ${e.logic==="or"?"OR":"AND"}${o.length>1?` \xD7 ${o.length}`:""}${i?`
${i}`:""}`}if(e.kind==="variable-assigner"){let o=e.assignments??[];return o.length>0?o.map(r=>`${r.name} = ${r.value}`).join(`
`):"\u2014"}if(e.kind==="code"){let o=e.language==="javascript"?"JavaScript":"Python",r=(e.code??"").split(`
`).find(i=>i.trim()!=="")??"";return r?`${o} \xB7 ${r.trim()}`:o}if(e.kind==="http")return`${e.method??"GET"} ${e.url??""}`.trim();if(e.kind==="agent"||e.kind==="tool"){let o=e.kind==="tool"?"\u5DE5\u5177 \xB7 Agent \u6865\u63A5":"Agent",r=e.kind==="tool"?e.allowedTools??[]:[],i=r.length>0?`
\u63D0\u793A\u5DE5\u5177\uFF1A${r.slice(0,4).join("\u3001")}${r.length>4?" \u7B49":""}`:"";return`${o} \xB7 ${e.presetId||"standard"}
${e.prompt?.trim()||"{{input}}"}${i}`}if(e.kind==="iteration"){let o=e.bodyOrder?.length??0,r=e.isParallel?`\u5E76\u884C ${e.parallelNums??10}`:"\u4E32\u884C";return`\u8FED\u4EE3 \xB7 ${o} \u6B65 \xB7 ${r}
${e.iteratorSource?.trim()||"{{input}}"}`}if(e.kind==="loop"){let o=e.loopVariables??[],r=e.breakConditions??[];return`\u5FAA\u73AF \xB7 \u6700\u591A ${e.loopCount??10} \u8F6E \xB7 ${o.length} \u53D8\u91CF \xB7 ${r.length} \u6761\u4EF6
${o.map(i=>`${i.label}=${i.valueType==="variable"?i.value:i.value||"\u2014"}`).join(" \xB7 ")||"\u65E0\u5FAA\u73AF\u53D8\u91CF"}`}if(e.kind==="loop-end")return"\u8DF3\u51FA\u5F53\u524D\u5FAA\u73AF";if(e.kind==="human-input"){let o=e.humanInputs??[],r=e.humanActions??[];return`\u4EBA\u5DE5\u4ECB\u5165 \xB7 ${o.length} \u5B57\u6BB5 \xB7 ${r.length} \u52A8\u4F5C
${r.map(i=>i.title||i.id).join(" / ")||"\u2014"}`}if(e.kind==="llm"){let r=[...wa(e)].reverse().find(l=>l.role==="user"),i=r?r.editionType==="jinja2"?`Jinja2 \xB7 ${(r.jinja2Text??"").trim()||"\u2014"}`:r.text.trim()||"{{input}}":"{{input}}",a=e.provider&&e.model?`${e.provider} / ${e.model}`:"";return a?`${a}
${i}`:i}if(e.kind==="knowledge-retrieval")return`\u77E5\u8BC6\u68C0\u7D22${e.knowledgeBaseId?"":"\uFF08\u672A\u9009\u62E9\u77E5\u8BC6\u5E93\uFF09"}
${e.query?.trim()||"{{input}}"}
Top K ${e.topK??3}`;let n=e.provider&&e.model?`${e.provider} / ${e.model}`:"",t=e.prompt?.trim()||"{{input}}";return n?`${n}
${t}`:t}var jS=["string","number","integer","boolean","object","array","enum"];function ai(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function US(e){if(Array.isArray(e.enum))return"enum";let n=e.type;return n==="number"||n==="integer"||n==="boolean"||n==="object"||n==="array"?n:n==="enum"?"enum":"string"}function Na(e){return e.map(n=>typeof n=="string"?n:JSON.stringify(n)).join(", ")}function qS(e){return e.split(",").map(n=>n.trim()).filter(n=>n!=="").map(n=>{try{return JSON.parse(n)}catch{return n}})}function KS(e){if(e.trim()==="")return{error:"empty"};let n;try{n=JSON.parse(e)}catch{return{error:"invalid"}}if(!ai(n)||n.type!=="object")return{error:"invalid"};let t=n.properties===void 0?{}:n.properties;if(!ai(t))return{error:"invalid"};let o=new Set(Array.isArray(n.required)?n.required.filter(i=>typeof i=="string"):[]),r=[];for(let[i,a]of Object.entries(t)){if(!ai(a))return{error:"invalid"};let l=US(a);r.push({name:i,type:l,description:typeof a.description=="string"?a.description:"",required:o.has(i),enumText:l==="enum"&&Array.isArray(a.enum)?Na(a.enum):"",raw:a})}return{root:n,fields:r}}function WS(e,n){let t={},o=[];for(let i of n)i.name!==""&&(t[i.name]=i.raw,i.required&&o.push(i.name));let r={...e,type:"object",properties:t,required:o};return JSON.stringify(r,null,2)}function YS(e,n){let t={...e};return n==="enum"?(delete t.type,delete t.properties,delete t.items,t.enum=Array.isArray(t.enum)&&t.enum.length>0?t.enum:["value"],t):(delete t.enum,t.type=n,n==="object"?(ai(t.properties)||(t.properties={}),delete t.items):n==="array"?(ai(t.items)||(t.items={type:"string"}),delete t.properties):(delete t.properties,delete t.items),t)}function GS({field:e,allNames:n,index:t,onRename:o,onTypeChange:r,onRequiredChange:i,onDescriptionChange:a,onEnumChange:l,onRemove:u,t:d}){let[f,m]=(0,L.useState)(e.name),[p,h]=(0,L.useState)(e.description),[y,g]=(0,L.useState)(e.enumText);(0,L.useEffect)(()=>{m(e.name)},[e.name]),(0,L.useEffect)(()=>{h(e.description)},[e.description]),(0,L.useEffect)(()=>{g(e.enumText)},[e.enumText]);let w=()=>{let N=f.trim();if(N===e.name){m(e.name);return}if(N===""||n.some(_=>_===N)){m(e.name);return}o(t,N)},b=()=>{let N=p.trim();N!==e.description&&a(t,N)},E=()=>{let N=qS(y);if(N.length===0){g(e.enumText);return}Na(N)!==e.enumText&&l(t,N)},v=N=>_=>{_.key==="Enter"&&(_.preventDefault(),N())};return(0,s.jsxs)("div",{className:"wfc-schema-row",children:[(0,s.jsxs)("div",{className:"wfc-schema-row-main",children:[(0,s.jsx)("input",{value:f,onChange:N=>m(N.target.value),onBlur:w,onKeyDown:v(w),placeholder:d("inspector.schemaFieldName"),"aria-label":d("inspector.schemaFieldName"),spellCheck:!1}),(0,s.jsx)("select",{value:e.type,onChange:N=>r(t,N.target.value),"aria-label":d("inspector.schemaFieldType"),children:jS.map(N=>(0,s.jsx)("option",{value:N,children:N},N))}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-schema-remove",onClick:()=>u(t),title:d("inspector.schemaRemoveField"),children:d("inspector.schemaRemoveField")})]}),(0,s.jsxs)("div",{className:"wfc-schema-row-sub",children:[(0,s.jsxs)("label",{className:"wfc-schema-required",children:[(0,s.jsx)("input",{type:"checkbox",checked:e.required,onChange:N=>i(t,N.target.checked)}),(0,s.jsx)("span",{children:d("inspector.schemaFieldRequired")})]}),(0,s.jsx)("input",{className:"wfc-schema-desc",value:p,onChange:N=>h(N.target.value),onBlur:b,onKeyDown:v(b),placeholder:d("inspector.schemaFieldDescription"),"aria-label":d("inspector.schemaFieldDescription"),spellCheck:!1})]}),e.type==="enum"&&(0,s.jsx)("input",{className:"wfc-schema-enum",value:y,onChange:N=>g(N.target.value),onBlur:E,onKeyDown:v(E),placeholder:d("inspector.schemaFieldEnumValues"),"aria-label":d("inspector.schemaFieldEnumValues"),spellCheck:!1})]})}function JS({schemaText:e,onChange:n,t}){let o=(0,L.useMemo)(()=>KS(e),[e]);if(o.error==="empty")return(0,s.jsx)("p",{className:"wfc-schema-unsupported",children:t("inspector.schemaEmpty")});if(o.error!==void 0||!o.root||!o.fields)return(0,s.jsx)("p",{className:"wfc-schema-unsupported",children:t("inspector.schemaFieldsUnsupported")});let r=o.root,i=o.fields,a=i.map(g=>g.name),l=g=>{n(WS(r,g))},u=()=>{let g=i.length+1,w=`field${g}`;for(;a.includes(w);)g+=1,w=`field${g}`;l([...i,{name:w,type:"string",description:"",required:!1,enumText:"",raw:{type:"string"}}])},d=(g,w)=>{l(i.map((b,E)=>E===g?{...b,name:w}:b))},f=(g,w)=>{l(i.map((b,E)=>{if(E!==g)return b;let v=YS(b.raw,w);return{...b,type:w,raw:v,enumText:w==="enum"?Na(Array.isArray(v.enum)?v.enum:[]):""}}))},m=(g,w)=>{l(i.map((b,E)=>E===g?{...b,required:w}:b))},p=(g,w)=>{l(i.map((b,E)=>{if(E!==g)return b;let v={...b.raw};return w===""?delete v.description:v.description=w,{...b,description:w,raw:v}}))},h=(g,w)=>{l(i.map((b,E)=>{if(E!==g)return b;let v={...b.raw,enum:w};return{...b,raw:v,enumText:Na(w)}}))},y=g=>{l(i.filter((w,b)=>b!==g))};return(0,s.jsxs)("div",{className:"wfc-schema-editor",children:[i.map((g,w)=>(0,s.jsx)(GS,{field:g,allNames:a,index:w,onRename:d,onTypeChange:f,onRequiredChange:m,onDescriptionChange:p,onEnumChange:h,onRemove:y,t},g.name)),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:u,children:t("inspector.schemaAddField")})})]})}function ka(e){if(e==="true")return{stroke:"var(--dsw-alias-state-success-primary, #3aa675)"};if(e==="false")return{stroke:"var(--dsw-alias-state-error-primary, #e5604d)"};if(e==="fail-branch")return{stroke:"var(--dsw-alias-state-warning-primary, #e59a3a)",strokeDasharray:"6 4"}}function Sa(e,n,t,o){return{name:e,nodes:n.map(r=>({id:String(r.id),type:r.data.kind,position:{x:r.position?.x??0,y:r.position?.y??0},data:JSON.parse(JSON.stringify(r.data??{})),...r.containerId?{containerId:String(r.containerId)}:{}})),edges:t.map(r=>({id:String(r.id),source:String(r.source),target:String(r.target),sourceHandle:typeof r.sourceHandle=="string"?r.sourceHandle:null,targetHandle:typeof r.targetHandle=="string"?r.targetHandle:null})),environmentVariables:JSON.parse(JSON.stringify(o??[]))}}function Ko(e){return JSON.stringify(e)}function Be({id:e,data:n,selected:t}){let o=n,i=(0,L.useContext)(yh)[e],a=Tm(),l=o.kind==="question-classifier"?(o.classes??[]).map(m=>m.id).join("|"):o.kind==="human-input"?(o.humanActions??[]).map(m=>m.id).join("|"):"";(0,L.useEffect)(()=>{a(e)},[l,e,a]);let u=zS[o.kind]??"var(--dsw-alias-state-idle-primary, #8b93a7)",d=ou[o.kind]??"NODE",f=BS(o);return(0,s.jsxs)("div",{className:`wfc-node wfc-node-${o.kind}${t?" is-selected":""}${i?` is-${i}`:""}`,style:{"--node-accent":u},children:[!Gm(o.kind)&&(0,s.jsx)(Ct,{type:"target",position:me.Left,id:"in",className:"wfc-handle"}),(0,s.jsxs)("div",{className:"wfc-node-head",children:[(0,s.jsx)("span",{className:"wfc-node-badge",children:d}),(0,s.jsx)("span",{className:"wfc-node-title",children:o.title}),i&&(0,s.jsx)("span",{className:`wfc-node-runmark is-${i}`,"aria-hidden":"true",children:i==="done"?"\u2713":i==="error"?"!":i==="waiting"?"\u2026":""})]}),(0,s.jsx)("div",{className:"wfc-node-body",children:f}),o.kind==="if-else"&&(0,s.jsxs)("div",{className:"wfc-branch-labels","aria-hidden":"true",children:[(0,s.jsx)("span",{className:"wfc-branch-label is-true",children:"true"}),(0,s.jsx)("span",{className:"wfc-branch-label is-false",children:"false"})]}),o.kind==="question-classifier"&&(0,s.jsx)("div",{className:"wfc-class-branches",children:(o.classes??[]).map((m,p)=>(0,s.jsxs)("div",{className:"wfc-class-branch",children:[(0,s.jsx)("span",{className:"wfc-branch-label",children:m.label||`CLASS ${p+1}`}),(0,s.jsx)(Ct,{type:"source",position:me.Right,id:m.id,className:"wfc-handle wfc-handle-class"})]},m.id))}),o.kind==="human-input"&&(0,s.jsx)("div",{className:"wfc-class-branches",children:(o.humanActions??[]).map((m,p)=>(0,s.jsxs)("div",{className:"wfc-class-branch",children:[(0,s.jsx)("span",{className:"wfc-branch-label",children:m.title||m.id||`ACTION ${p+1}`}),(0,s.jsx)(Ct,{type:"source",position:me.Right,id:m.id,className:"wfc-handle wfc-handle-class"})]},m.id))}),o.kind==="if-else"?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(Ct,{type:"source",position:me.Right,id:"true",className:"wfc-handle wfc-handle-true"}),(0,s.jsx)(Ct,{type:"source",position:me.Right,id:"false",className:"wfc-handle wfc-handle-false"})]}):o.kind==="question-classifier"||o.kind==="human-input"?null:o.kind!=="end"&&o.kind!=="answer"?(0,s.jsx)(Ct,{type:"source",position:me.Right,id:"out",className:"wfc-handle"}):null,o.errorStrategy==="fail-branch"&&o.kind!=="end"&&o.kind!=="answer"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(Ct,{type:"source",position:me.Bottom,id:"fail-branch",className:"wfc-handle wfc-handle-error"}),(0,s.jsx)("span",{className:"wfc-fail-branch-label","aria-hidden":"true",children:"error"})]})]})}var Sh={start:Be,"trigger-schedule":Be,"trigger-integration":Be,llm:Be,end:Be,answer:Be,"template-transform":Be,"if-else":Be,"variable-assigner":Be,code:Be,http:Be,agent:Be,tool:Be,iteration:Be,loop:Be,"loop-end":Be,"human-input":Be,"question-classifier":Be,"parameter-extractor":Be,"variable-aggregator":Be,"document-extractor":Be,"list-operator":Be,"knowledge-retrieval":Be};function XS(e){let[n,t]=(0,L.useState)(0);return(0,L.useEffect)(()=>{if(!(!e||typeof e.subscribe!="function"))return e.subscribe(()=>t(o=>o+1))},[e]),n}function Nh({locale:e}){let n=XS(e),t=(0,L.useCallback)(c=>{try{let x=e.bind(si)(c);if(typeof x=="string")return x}catch{}return c in nu?nu[c]:c},[e,n]),[o,r]=(0,L.useState)(""),[i,a]=(0,L.useState)([]),[l,u]=(0,L.useState)("default"),[d,f,m]=Im([]),[p,h,y]=Am([]),[g,w]=(0,L.useState)([]),[b,E]=(0,L.useState)(null),[v,N]=(0,L.useState)(!1),[_,A]=(0,L.useState)(null),[P,D]=(0,L.useState)(!1),[V,ne]=(0,L.useState)(null),[K,te]=(0,L.useState)(null),[Z,I]=(0,L.useState)([]),[R,H]=(0,L.useState)([]),[z,W]=(0,L.useState)("fields"),[Y,ie]=(0,L.useState)(""),[oe,le]=(0,L.useState)(!1),[Se,de]=(0,L.useState)(null),ke=(0,L.useRef)(b),[Ee,we]=(0,L.useState)(null),[Q,ae]=(0,L.useState)(null),[ye,xe]=(0,L.useState)(null),[pe,ce]=(0,L.useState)(null),[ve,Ne]=(0,L.useState)(null),[Ie,De]=(0,L.useState)({}),[xt,pt]=(0,L.useState)(0),[Ye,ft]=(0,L.useState)(!1),[jt,Ut]=(0,L.useState)(!1),[wt,ot]=(0,L.useState)([]),[Ge,Qe]=(0,L.useState)(!1),[Tt,oo]=(0,L.useState)(!1),[Wo,gn]=(0,L.useState)(null),[$n,wn]=(0,L.useState)(null),[Ea,ct]=(0,L.useState)({}),[Yo,ro]=(0,L.useState)(!1),[Go,li]=(0,L.useState)(""),[_a,ci]=(0,L.useState)(!1),[Jo,Ln]=(0,L.useState)(null),[Xo,Zo]=(0,L.useState)(!1),[je,Ca]=(0,L.useState)(null),[ui,di]=(0,L.useState)(!1),[pi,fi]=(0,L.useState)(null),[Qo,er]=(0,L.useState)(!1),[io,Ta]=(0,L.useState)([]),[mi,hi]=(0,L.useState)(null),[Re,so]=(0,L.useState)(null),[gi,tr]=(0,L.useState)(!1),[wi,ao]=(0,L.useState)(!1),[Je,kt]=(0,L.useState)(null),[bi,Fe]=(0,L.useState)(null),[nr,yi]=(0,L.useState)(""),[lo,vi]=(0,L.useState)(""),[or,rr]=(0,L.useState)(""),[ir,sr]=(0,L.useState)(""),[ar,Ia]=(0,L.useState)(""),[lr,xi]=(0,L.useState)(3),[qt,Rn]=(0,L.useState)(null),[ki,Si]=(0,L.useState)([]),Ni=(0,L.useRef)(null),Ei=(0,L.useRef)(null),[cr,Pe]=(0,L.useState)(""),{fitView:ur,screenToFlowPosition:co}=ti(),dr=(0,L.useRef)(null),Hn=(0,L.useRef)(null),Kt=(0,L.useRef)({past:[],future:[],current:null}),tt=(0,L.useRef)(null),[,Vn]=(0,L.useState)(0),rt=(0,L.useCallback)(c=>{let x=c.app?.name||"\u65B0\u5DE5\u4F5C\u6D41";r(x);let k=(c.workflow?.graph?.nodes??[]).map(C=>({id:C.id,type:C.type,position:C.position,data:{...C.data},...C.containerId?{containerId:C.containerId}:{}})),S=(c.workflow?.graph?.edges??[]).map(C=>({id:C.id,source:C.source,target:C.target,sourceHandle:C.sourceHandle??"out",targetHandle:C.targetHandle??"in",...ka(C.sourceHandle)?{style:ka(C.sourceHandle)}:{}})),O=JSON.parse(JSON.stringify(c.workflow?.environmentVariables??[]));f(k),h(S),w(O),tt.current!==null&&(window.clearTimeout(tt.current),tt.current=null),Kt.current={past:[],future:[],current:Sa(x,k,S,O)},Vn(C=>C+1),E(null),xe(null),ce(null),Ne(null),De({}),pt(0),Qe(!1),gn(null),wn(null),ct({}),ae(null),window.setTimeout(()=>{try{ur({padding:.25,duration:200})}catch{}},80)},[ur,h,f]);(0,L.useEffect)(()=>{let c=!0;return A("load"),Pe(t("status.loading")),Ve("bootstrap",{},6e4).then(x=>{if(!c)return;rt(x.workflow);let k=x.apps??[{id:x.activeId??x.appId??"default",name:x.workflow.app?.name||"\u65B0\u5DE5\u4F5C\u6D41",createdAt:null,updatedAt:x.savedAt}];a(k),u(x.activeId??x.appId??k[0]?.id??"default"),ne(x.savedAt),te(x.model),I(x.models??[]),H(x.tools??[]),we(x.warning??null),D(!1),N(!0),Pe("")}).catch(x=>{c&&(rt(uh()),a([{id:"default",name:t("toolbar.untitled"),createdAt:null,updatedAt:null}]),u("default"),I([]),N(!0),ae(x instanceof Error?x.message:String(x)),Pe(""))}).finally(()=>{c&&A(null)}),()=>{c=!1}},[]);let Te=(0,L.useCallback)(()=>D(!0),[]),_h=(0,L.useCallback)(c=>{m(c),c.some(x=>x?.type==="position"||x?.type==="add"||x?.type==="remove"||x?.type==="replace")&&Te()},[Te,m]),Ch=(0,L.useCallback)(c=>{y(c),c.some(x=>x?.type==="add"||x?.type==="remove"||x?.type==="replace")&&Te()},[Te,y]),Th=(0,L.useCallback)(c=>{let x=ka(c.sourceHandle);h(k=>Ac({...c,id:`edge_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,sourceHandle:c.sourceHandle??"out",targetHandle:c.targetHandle??"in",...x?{style:x}:{}},k)),Te()},[Te,h]),_i=(0,L.useCallback)((c,x)=>{let k=new Set;for(let C of d){let $=C.data;for(let F of $.outputs??[])k.add(F.name)}let S=hn("output",k,"output"),O=bh(c,x,{start:t("palette.start"),triggerSchedule:t("palette.triggerSchedule"),triggerIntegration:t("palette.triggerIntegration"),llm:t("palette.llm"),end:t("palette.end"),answer:t("palette.answer"),template:t("palette.template"),ifElse:t("palette.ifElse"),assigner:t("palette.assigner"),code:t("palette.code"),http:t("palette.http"),agent:t("palette.agent"),tool:t("palette.tool"),iteration:t("palette.iteration"),loop:t("palette.loop"),loopEnd:t("palette.loopEnd"),humanInput:t("palette.humanInput"),classifier:t("palette.questionClassifier"),extractor:t("palette.parameterExtractor"),aggregator:t("palette.aggregator"),documentExtractor:t("palette.documentExtractor"),listOperator:t("palette.listOperator"),classLabel:t("inspector.classifierDefaultLabel"),knowledge:t("palette.knowledge"),input:t("run.defaultInput")},S);f(C=>[...C,O]),E(O.id),Te()},[Te,d,f,t]),Ih=(0,L.useCallback)(c=>{c.preventDefault();let x=c.dataTransfer.getData(dh);if(!Ym.includes(x))return;let k=co({x:c.clientX,y:c.clientY});_i(x,{x:k.x-100,y:k.y-36})},[_i,co]),ru=(0,L.useCallback)(c=>{let k=document.querySelector(".wfc-canvas")?.getBoundingClientRect(),S=k?co({x:k.left+k.width/2,y:k.top+k.height/2}):{x:240,y:200};_i(c,{x:S.x-110+Math.round((Math.random()-.5)*40),y:S.y-40+Math.round((Math.random()-.5)*30)})},[_i,co]),Ah=(0,L.useCallback)(c=>{c.preventDefault(),c.dataTransfer.dropEffect="move"},[]),Le=(0,L.useMemo)(()=>b===null?null:d.find(c=>c.id===b)??null,[d,b]),T=Le?Le.data:null,iu=(0,L.useMemo)(()=>Le?.containerId?d.find(c=>c.id===Le.containerId)??null:null,[d,Le]),bn=iu?iu.data:null,Oh=(0,L.useMemo)(()=>d.filter(c=>!c.containerId),[d]),nt=(T?.kind==="llm"||T?.kind==="question-classifier"||T?.kind==="parameter-extractor")&&T.modelSelector?.[0]==="env"?g.find(c=>c.name===T.modelSelector[1]):void 0,Mh=(0,L.useCallback)(async c=>{try{await navigator.clipboard.writeText(c),Pe(`${t("inspector.copied")}${c}`)}catch{ae(t("inspector.copyFailed"))}},[t]),Ci=(0,L.useMemo)(()=>{if(!T)return[];if(!["llm","template-transform","if-else","variable-assigner","http","agent","tool","iteration","loop","human-input","question-classifier","parameter-extractor","variable-aggregator","document-extractor","list-operator","answer","end","knowledge-retrieval"].includes(T.kind))return[];let x=Le?.containerId,k=[{ref:"{{input}}",label:t("inspector.varInput")}];T.kind==="llm"&&T.context?.enabled&&k.push({ref:"{{#context#}}",label:t("inspector.context")});for(let S of d){if(S.id===b||S.containerId&&(!x||S.containerId!==x))continue;let O=S.data;if(O.kind==="end"||O.kind==="answer")continue;let C=O.title||String(S.id);if(k.push({ref:`{{#nodes.${S.id}.text#}}`,label:`${C} \xB7 text`}),O.kind==="start"&&k.push({ref:`{{#nodes.${S.id}.input#}}`,label:`${C} \xB7 input`}),O.kind==="if-else"&&k.push({ref:`{{#nodes.${S.id}.result#}}`,label:`${C} \xB7 result`}),O.kind==="question-classifier")for(let $ of["class_name","class_label","class_id","usage"])k.push({ref:`{{#nodes.${S.id}.${$}#}}`,label:`${C} \xB7 ${$}`});if(O.kind==="parameter-extractor"){for(let $ of O.parameters??[])k.push({ref:`{{#nodes.${S.id}.${$.name}#}}`,label:`${C} \xB7 ${$.name}`});for(let $ of["__is_success","__reason","__usage"])k.push({ref:`{{#nodes.${S.id}.${$}#}}`,label:`${C} \xB7 ${$}`})}if(O.kind==="variable-aggregator")if(O.advancedSettings?.groupEnabled===!0)for(let $ of O.advancedSettings.groups)k.push({ref:`{{#nodes.${S.id}.${$.groupName}.output#}}`,label:`${C} \xB7 ${$.groupName}.output`});else k.push({ref:`{{#nodes.${S.id}.output#}}`,label:`${C} \xB7 output`});if(O.kind==="document-extractor")for(let $ of["count","filenames","extractor"])k.push({ref:`{{#nodes.${S.id}.${$}#}}`,label:`${C} \xB7 ${$}`});if(O.kind==="list-operator")for(let $ of["result","first_record","last_record","count"])k.push({ref:`{{#nodes.${S.id}.${$}#}}`,label:`${C} \xB7 ${$}`});if(O.kind==="tool")for(let $ of["sessionId","provider","model","steps","toolCalls","turnEndReason","preset","inputTokens","outputTokens","totalTokens"])k.push({ref:`{{#nodes.${S.id}.${$}#}}`,label:`${C} \xB7 ${$}`});if(O.kind==="iteration")for(let $ of["output","iteration_length","failed","succeeded"])k.push({ref:`{{#nodes.${S.id}.${$}#}}`,label:`${C} \xB7 ${$}`});if(O.kind==="loop"){for(let $ of O.loopVariables??[])k.push({ref:`{{#nodes.${S.id}.${$.label}#}}`,label:`${C} \xB7 ${$.label}`});for(let $ of["loop_round","loop_count","completed_reason","output"])k.push({ref:`{{#nodes.${S.id}.${$}#}}`,label:`${C} \xB7 ${$}`})}if(O.kind==="human-input"){for(let $ of O.humanInputs??[])k.push({ref:`{{#nodes.${S.id}.${$.name}#}}`,label:`${C} \xB7 ${$.name}`});for(let $ of["__action_id","__action_value","__rendered_content"])k.push({ref:`{{#nodes.${S.id}.${$}#}}`,label:`${C} \xB7 ${$}`})}if(O.kind==="trigger-schedule")for(let $ of["trigger_type","trigger_source","scheduled_at","triggered_at"])k.push({ref:`{{#nodes.${S.id}.${$}#}}`,label:`${C} \xB7 ${$}`});if(O.kind==="trigger-integration"){for(let $ of Rc(O.integrationOutputSchema))k.push({ref:`{{#nodes.${S.id}.${$}#}}`,label:`${C} \xB7 ${$}`});for(let $ of["trigger_type","trigger_source","triggered_at"])k.push({ref:`{{#nodes.${S.id}.${$}#}}`,label:`${C} \xB7 ${$}`})}if(O.kind==="http"&&k.push({ref:`{{#nodes.${S.id}.status#}}`,label:`${C} \xB7 status`}),O.kind==="llm"&&k.push({ref:`{{#nodes.${S.id}.reasoning_content#}}`,label:`${C} \xB7 reasoning_content`}),O.kind==="llm"&&O.context?.enabled&&k.push({ref:`{{#nodes.${S.id}.citations#}}`,label:`${C} \xB7 citations`}),O.kind==="llm"&&O.structuredOutputEnabled===!0){k.push({ref:`{{#nodes.${S.id}.structured_output#}}`,label:`${C} \xB7 structured_output`});for(let $ of ch(O.structuredOutputSchema))k.push({ref:`{{#nodes.${S.id}.structured_output.${$}#}}`,label:`${C} \xB7 structured_output.${$}`})}if(fh.includes(O.kind)&&O.errorStrategy&&(k.push({ref:`{{#nodes.${S.id}.error_type#}}`,label:`${C} \xB7 error_type`}),k.push({ref:`{{#nodes.${S.id}.error_message#}}`,label:`${C} \xB7 error_message`})),O.kind==="knowledge-retrieval"&&(k.push({ref:`{{#nodes.${S.id}.result#}}`,label:`${C} \xB7 result`}),k.push({ref:`{{#nodes.${S.id}.count#}}`,label:`${C} \xB7 count`}),k.push({ref:`{{#nodes.${S.id}.sources#}}`,label:`${C} \xB7 sources`})),O.kind==="variable-assigner")for(let $ of O.assignments??[])k.push({ref:`{{#vars.${$.name}#}}`,label:`${t("inspector.varPrefix")} ${$.name}`})}if(x){let S=bn?.title||x;if(bn?.kind==="loop"){for(let O of bn.loopVariables??[])k.push({ref:`{{#nodes.${x}.${O.label}#}}`,label:`${S} \xB7 ${O.label}`});k.push({ref:`{{#nodes.${x}.loop_round#}}`,label:`${S} \xB7 loop_round`}),k.push({ref:`{{#nodes.${x}.loop_index#}}`,label:`${S} \xB7 loop_index`})}else k.push({ref:`{{#nodes.${x}.item#}}`,label:`${S} \xB7 item`}),k.push({ref:`{{#nodes.${x}.index#}}`,label:`${S} \xB7 index`})}return k.filter((S,O,C)=>C.findIndex($=>$.ref===S.ref)===O)},[d,T,b,bn,Le,t]),su=pe?[...pe.nodes].reverse().find(c=>c.status==="running")??null:null,au=pe?pe.nodes.map(c=>pe.tokens[c.nodeId]??"").join(""):"",lu=pe?pe.nodes.map(c=>pe.reasoning[c.nodeId]??"").join(""):"",cu=()=>{if(!T)return null;let c=T.provider&&T.model?`${T.provider}\0${T.model}`:"",x=new Map;for(let S of Z){let O=x.get(S.provider)??[];O.push(S),x.set(S.provider,O)}let k=Z.some(S=>S.provider===T.provider&&S.model===T.model);return(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.model")}),(0,s.jsxs)("select",{value:c,onChange:S=>{let O=S.target.value;if(O===""){re({provider:void 0,model:void 0});return}let[C,...$]=O.split("\0");re({provider:C,model:$.join("\0")})},children:[(0,s.jsx)("option",{value:"",children:t("inspector.modelDefaultOption")}),T.provider&&T.model&&!k&&(0,s.jsxs)("option",{value:c,children:[T.provider," / ",T.model]}),Array.from(x.entries()).map(([S,O])=>(0,s.jsx)("optgroup",{label:S,children:O.map(C=>(0,s.jsx)("option",{value:`${C.provider}\0${C.model}`,children:C.name&&C.name!==C.model?`${C.name} (${C.model})`:C.model},`${C.provider}\0${C.model}`))},S))]}),(0,s.jsx)("small",{children:t("inspector.modelOverrideHint")})]})},re=(0,L.useCallback)(c=>{b!==null&&(f(x=>x.map(k=>k.id===b?{...k,data:{...k.data,...c}}:k)),Te())},[Te,b,f]),uu=(0,L.useCallback)(c=>{re({promptMessages:c,systemPrompt:void 0,prompt:void 0})},[re]),Aa=(0,L.useCallback)(()=>{ci(!0),Ln(c=>c!==null&&g.some(x=>x.id===c)?c:g[0]?.id??null)},[g]),du=(0,L.useCallback)(()=>{ci(!1),Ln(null)},[]),Dh=(0,L.useCallback)((c,x)=>{w(k=>k.map(S=>S.id===c?{...S,...x}:S)),Te()},[Te]),pu=(0,L.useCallback)((c,x)=>{w(k=>k.map(S=>S.id!==c?S:{...S,value:{...x(S.value),mode:"chat"}})),Te()},[Te]),Oa=(c,x)=>{pu(c,k=>{let S={...k.completionParams??{},...x};for(let O of Object.keys(S))S[O]===void 0&&delete S[O];return{...k,completionParams:Object.keys(S).length>0?S:void 0}})},Ph=(0,L.useCallback)(()=>{let c=K?{provider:K.provider,model:K.model}:Z[0]?{provider:Z[0].provider,model:Z[0].model}:{provider:"",model:""},x=new Set(g.map(S=>S.name)),k={id:`env-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,name:hn("MODEL_VAR",x),valueType:"llm",value:{provider:c.provider,model:c.model,mode:"chat"}};w(S=>[...S,k]),Ln(k.id),Te()},[g,Te,K,Z]),$h=(0,L.useCallback)(c=>{let x=g.find(k=>k.id===c);x&&(w(k=>k.filter(S=>S.id!==c)),f(k=>k.map(S=>{let O=S.data;return(O.kind==="llm"||O.kind==="question-classifier"||O.kind==="parameter-extractor")&&O.modelSelector?.[0]==="env"&&O.modelSelector[1]===x.name?{...S,data:{...S.data,modelSelector:void 0}}:S})),Ln(k=>k===c?g.find(S=>S.id!==c)?.id??null:k),Te())},[g,Te,f]),Lh=(0,L.useCallback)((c,x)=>{let k=g.find(C=>C.id===c);if(!k)return;let S=new Set(g.filter(C=>C.id!==c).map(C=>C.name)),O=hn(x,S,k.name);O!==k.name&&(w(C=>C.map($=>$.id===c?{...$,name:O}:$)),f(C=>C.map($=>{let F=$.data;return(F.kind==="llm"||F.kind==="question-classifier"||F.kind==="parameter-extractor")&&F.modelSelector?.[0]==="env"&&F.modelSelector[1]===k.name?{...$,data:{...$.data,modelSelector:["env",O]}}:$})),Te())},[g,Te,f]),Ma=()=>{if(!T||T.kind!=="llm"&&T.kind!=="question-classifier"&&T.kind!=="parameter-extractor")return null;let c=T.modelSelector?.[0]==="env",x=T.modelSelector?.[1]??"",k=nt;return(0,s.jsxs)("div",{className:"wfc-model-source",children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:c,onChange:S=>{if(S.target.checked){let O=g[0];if(!O){Aa();return}re({modelSelector:["env",O.name]})}else re({modelSelector:void 0})}}),(0,s.jsx)("span",{children:t("inspector.modelVariableMode")})]}),c?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.modelVariable")}),(0,s.jsxs)("select",{value:x,onChange:S=>{let O=S.target.value;re({modelSelector:O===""?void 0:["env",O]})},children:[x!==""&&!k&&(0,s.jsxs)("option",{value:x,children:[t("inspector.modelVariableMissingOption"),": ",x]}),g.map(S=>(0,s.jsxs)("option",{value:S.name,children:[S.name," \xB7 ",S.value.provider," / ",S.value.model]},S.id))]})]}),k?(0,s.jsxs)("p",{className:"wfc-inspector-hint",children:[t("inspector.modelVariableBound")," ",(0,s.jsxs)("code",{children:[k.value.provider," / ",k.value.model]}),k.value.completionParams?` \xB7 ${t("inspector.modelVariableParamsOverride")}`:""]}):(0,s.jsx)("p",{className:"wfc-schema-error",children:t("inspector.modelVariableMissingHint")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableHint")}),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:Aa,children:t("inspector.manageModelVariables")})})]}):cu()]})},Rh=()=>{if(!T||T.kind!=="llm")return null;let c=T.context?.enabled===!0,x=T.context?.variable??"",k=wa(T),S=k.some(C=>C.editionType!=="jinja2"&&$S.test(C.text)),O=()=>{if(S)return;let C=k.map(F=>({...F})),$=-1;for(let F=C.length-1;F>=0;F-=1)if(C[F].role==="user"&&C[F].editionType!=="jinja2"){$=F;break}if($>=0){let F=C[$];C[$]={...F,text:`${F.text}${F.text.trim()===""?"":`
`}{{#context#}}`}}else C.push({role:"user",text:"{{#context#}}"});uu(C)};return(0,s.jsxs)("div",{className:"wfc-context-editor",children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:c,onChange:C=>re({context:{enabled:C.target.checked,...x.trim()!==""?{variable:x}:{}}})}),(0,s.jsx)("span",{children:t("inspector.contextEnabled")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.contextVariable")}),(0,s.jsx)("input",{value:x,onChange:C=>re({context:{enabled:c,...C.target.value!==""?{variable:C.target.value}:{}}}),placeholder:t("inspector.contextPlaceholder"),spellCheck:!1})]}),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:O,disabled:S,children:t("inspector.contextInsert")})}),(0,s.jsx)("small",{children:t("inspector.contextHint")}),(0,s.jsx)("small",{children:t("inspector.contextCitationsHint")}),c&&x.trim()===""&&(0,s.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextMissingVariable")}),c&&!S&&(0,s.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextNotUsed")}),!c&&S&&(0,s.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextPlaceholderDisabled")})]})},Da=()=>{if(!T||T.kind!=="llm"&&T.kind!=="question-classifier"&&T.kind!=="parameter-extractor")return null;let c=T.vision?.enabled===!0,x=T.vision?.imagePaths??[],k=T.vision?.detail??"high",S=C=>{let $=C.enabled??c,F=C.imagePaths??x,G=C.detail??k;if(!$&&F.length===0){re({vision:void 0});return}re({vision:{enabled:$,...F.length>0?{imagePaths:F}:{},detail:G}})},O=C=>{let $=new Set,F=[];for(let G of C.split(/\r?\n/)){let X=G.trim();if(!(X===""||$.has(X))&&($.add(X),F.push(X),F.length>=8))break}return F};return(0,s.jsxs)("div",{className:"wfc-context-editor wfc-vision-editor",children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:c,onChange:C=>S({enabled:C.target.checked})}),(0,s.jsx)("span",{children:t("inspector.visionEnabled")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.visionPaths")}),(0,s.jsx)("textarea",{rows:3,value:x.join(`
`),onChange:C=>S({imagePaths:O(C.target.value)}),placeholder:t("inspector.visionPlaceholder"),spellCheck:!1})]}),c&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.visionDetail")}),(0,s.jsxs)("select",{value:k,onChange:C=>S({detail:C.target.value==="low"?"low":"high"}),children:[(0,s.jsx)("option",{value:"high",children:t("inspector.visionDetailHigh")}),(0,s.jsx)("option",{value:"low",children:t("inspector.visionDetailLow")})]})]}),(0,s.jsx)("small",{children:t("inspector.visionHint")}),c&&(0,s.jsx)("small",{children:t("inspector.visionDetailHint")}),c&&x.length===0&&(0,s.jsx)("small",{className:"wfc-context-warn",children:t("inspector.visionEmpty")})]})},Hh=()=>{if(!T||T.kind!=="end")return null;let c=T.outputs??[],x=F=>{let G=new Set;for(let X of d){if(X.id===b)continue;let fe=X.data;for(let se of fe.outputs??[])G.add(se.name)}for(let[X,fe]of c.entries())X!==F&&G.add(fe.name);return G},k=F=>{re({outputs:F.length>0?F:void 0})},S=()=>{let F=hn("output",x(),"output");k([...c,{name:F,value:"{{input}}",type:"string"}])},O=(F,G)=>{k(c.map((X,fe)=>fe===F?{...X,...G}:X))},C=(F,G)=>{let X=c[F];if(!X)return;let fe=hn(G,x(F),X.name);fe!==X.name&&O(F,{name:fe})},$=(F,G)=>{let X=F+G;if(X<0||X>=c.length)return;let fe=[...c],[se]=fe.splice(F,1);fe.splice(X,0,se),k(fe)};return(0,s.jsxs)("div",{className:"wfc-field wfc-output-editor",children:[(0,s.jsx)("span",{children:t("inspector.outputs")}),c.length===0?(0,s.jsx)("p",{className:"wfc-output-empty",children:t("inspector.outputEmpty")}):(0,s.jsx)("div",{className:"wfc-output-list",children:c.map((F,G)=>(0,s.jsxs)("div",{className:"wfc-output-item",children:[(0,s.jsxs)("div",{className:"wfc-output-head",children:[(0,s.jsx)("input",{value:F.name,onChange:X=>C(G,X.target.value),"aria-label":t("inspector.outputVariableName"),placeholder:t("inspector.outputVariableName"),spellCheck:!1}),(0,s.jsx)("select",{value:F.type,onChange:X=>O(G,{type:X.target.value}),"aria-label":t("inspector.outputVariableType"),children:ah.map(X=>(0,s.jsx)("option",{value:X,children:X},X))})]}),(0,s.jsx)("input",{value:F.value,onChange:X=>O(G,{value:X.target.value}),placeholder:"{{input}}","aria-label":t("inspector.outputVariableValue"),spellCheck:!1}),(0,s.jsxs)("span",{className:"wfc-output-actions",children:[(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>$(G,-1),disabled:G===0,"aria-label":t("inspector.outputMoveUp"),title:t("inspector.outputMoveUp"),children:"\u2191"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>$(G,1),disabled:G===c.length-1,"aria-label":t("inspector.outputMoveDown"),title:t("inspector.outputMoveDown"),children:"\u2193"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>k(c.filter((X,fe)=>fe!==G)),title:t("inspector.outputRemoveVariable"),children:t("inspector.outputRemoveVariable")})]})]},G))}),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:S,children:t("inspector.outputAddVariable")})}),(0,s.jsx)("small",{children:t("inspector.outputsHint")})]})},Vh=()=>{if(!T||T.kind!=="question-classifier")return null;let c=T.classes??[],x=F=>`${t("inspector.classifierDefaultLabel")} ${F}`,k=F=>{re({classes:F})},S=(F,G)=>{k(c.map((X,fe)=>fe===F?{...X,...G}:X))},O=()=>{if(c.length>=Fc)return;let F=new Set(c.map(he=>he.id)),G=c.length+1;for(;F.has(`class-${G}`);)G+=1;let X=new Set(c.map(he=>he.label)),fe=G;for(;X.has(x(fe));)fe+=1;let se=x(fe);k([...c,{id:`class-${G}`,name:se,label:se}])},C=F=>{if(c.length<=1)return;let G=c[F];G&&(k(c.filter((X,fe)=>fe!==F)),b!==null&&h(X=>X.filter(fe=>!(fe.source===b&&fe.sourceHandle===G.id))),Te())},$=(F,G)=>{let X=F+G;if(X<0||X>=c.length)return;let fe=[...c],[se]=fe.splice(F,1);fe.splice(X,0,se),k(fe)};return(0,s.jsxs)("div",{className:"wfc-classifier-editor",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.classifierHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.classifierQuery")}),(0,s.jsx)("input",{value:T.query??"{{input}}",onChange:F=>re({query:F.target.value}),placeholder:"{{input}}",spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.classifierQueryHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.classifierInstruction")}),(0,s.jsx)("textarea",{value:T.instruction??"",onChange:F=>re({instruction:F.target.value}),rows:3,placeholder:t("inspector.classifierInstructionHint")}),(0,s.jsx)("small",{children:t("inspector.classifierInstructionHint")})]}),(0,s.jsxs)("div",{className:"wfc-field wfc-classifier-classes",children:[(0,s.jsx)("span",{children:t("inspector.classifierClasses")}),(0,s.jsx)("div",{className:"wfc-classifier-list",children:c.map((F,G)=>(0,s.jsxs)("div",{className:"wfc-classifier-item",children:[(0,s.jsxs)("div",{className:"wfc-classifier-head",children:[(0,s.jsxs)("strong",{children:[t("inspector.classifierDefaultLabel")," ",G+1]}),(0,s.jsxs)("span",{className:"wfc-classifier-actions",children:[(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>$(G,-1),disabled:G===0,"aria-label":t("inspector.classifierMoveUp"),title:t("inspector.classifierMoveUp"),children:"\u2191"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>$(G,1),disabled:G===c.length-1,"aria-label":t("inspector.classifierMoveDown"),title:t("inspector.classifierMoveDown"),children:"\u2193"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>C(G),disabled:c.length<=1,title:t("inspector.classifierRemoveClass"),children:t("inspector.classifierRemoveClass")})]})]}),(0,s.jsxs)("label",{className:"wfc-classifier-field",children:[(0,s.jsx)("span",{children:t("inspector.classifierClassLabel")}),(0,s.jsx)("input",{value:F.label,onChange:X=>S(G,{label:X.target.value}),placeholder:t("inspector.classifierClassLabelPlaceholder"),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-classifier-field",children:[(0,s.jsx)("span",{children:t("inspector.classifierClassName")}),(0,s.jsx)("textarea",{value:F.name,onChange:X=>S(G,{name:X.target.value}),rows:2,placeholder:t("inspector.classifierClassNamePlaceholder")})]})]},F.id))}),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:O,disabled:c.length>=Fc,children:t("inspector.classifierAddClass")})}),(0,s.jsx)("small",{children:t("inspector.classifierClassesHint")})]}),Da(),Ma(),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.temperature")}),(0,s.jsx)("input",{type:"number",min:0,max:2,step:.1,value:T.temperature??"",onChange:F=>re({temperature:F.target.value===""?void 0:Number(F.target.value)}),disabled:nt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,s.jsx)("input",{value:T.reasoningEffort??"",onChange:F=>re({reasoningEffort:F.target.value===""?void 0:F.target.value}),disabled:nt?.value.completionParams!==void 0,placeholder:"off / low / high / max",spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.maxTokens")}),(0,s.jsx)("input",{type:"number",min:1,step:1,value:T.maxTokens??"",onChange:F=>{let G=F.target.value;if(G===""){re({maxTokens:void 0});return}let X=Number(G);re({maxTokens:Number.isFinite(X)?X:void 0})},disabled:nt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),nt?.value.completionParams!==void 0&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableParamsOverrideHint")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.classifierModelHint")})]})},Fh=()=>{if(!T||T.kind!=="parameter-extractor")return null;let c=T.parameters??[],x=$=>{re({parameters:$})},k=($,F)=>{x(c.map((G,X)=>X===$?{...G,...F}:G))},S=()=>{if(c.length>=zc)return;let $=new Set(c.map(G=>G.name)),F=hn("param",$,"param");x([...c,{name:F,type:"string",description:t("inspector.extractorParameterDefaultDescription"),required:!1}])},O=$=>{c.length<=1||x(c.filter((F,G)=>G!==$))},C=($,F)=>{let G=$+F;if(G<0||G>=c.length)return;let X=[...c],[fe]=X.splice($,1);X.splice(G,0,fe),x(X)};return(0,s.jsxs)("div",{className:"wfc-extractor-editor",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.extractorHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.extractorQuery")}),(0,s.jsx)("input",{value:T.query??"{{input}}",onChange:$=>re({query:$.target.value}),placeholder:"{{input}}",spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.extractorQueryHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.extractorInstruction")}),(0,s.jsx)("textarea",{value:T.instruction??"",onChange:$=>re({instruction:$.target.value}),rows:3,placeholder:t("inspector.extractorInstructionHint")}),(0,s.jsx)("small",{children:t("inspector.extractorInstructionHint")})]}),(0,s.jsxs)("div",{className:"wfc-field wfc-extractor-params",children:[(0,s.jsx)("span",{children:t("inspector.extractorParameters")}),c.length===0?(0,s.jsx)("p",{className:"wfc-output-empty",children:t("inspector.extractorEmpty")}):(0,s.jsx)("div",{className:"wfc-extractor-list",children:c.map(($,F)=>(0,s.jsxs)("div",{className:"wfc-extractor-item",children:[(0,s.jsxs)("div",{className:"wfc-extractor-head",children:[(0,s.jsxs)("strong",{children:[t("inspector.extractorParameters")," ",F+1]}),(0,s.jsxs)("span",{className:"wfc-extractor-actions",children:[(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>C(F,-1),disabled:F===0,"aria-label":t("inspector.extractorMoveUp"),title:t("inspector.extractorMoveUp"),children:"\u2191"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>C(F,1),disabled:F===c.length-1,"aria-label":t("inspector.extractorMoveDown"),title:t("inspector.extractorMoveDown"),children:"\u2193"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>O(F),disabled:c.length<=1,title:t("inspector.extractorRemoveParameter"),children:t("inspector.extractorRemoveParameter")})]})]}),(0,s.jsxs)("div",{className:"wfc-extractor-row",children:[(0,s.jsxs)("label",{className:"wfc-extractor-field",children:[(0,s.jsx)("span",{children:t("inspector.extractorParameterName")}),(0,s.jsx)("input",{value:$.name,onChange:G=>k(F,{name:G.target.value}),maxLength:30,placeholder:"param",spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-extractor-field",children:[(0,s.jsx)("span",{children:t("inspector.extractorParameterType")}),(0,s.jsx)("select",{value:$.type,onChange:G=>{let X=G.target.value;k(F,{type:X,...X==="string"?{}:{options:void 0}})},"aria-label":t("inspector.extractorParameterType"),children:Xm.map(G=>(0,s.jsx)("option",{value:G,children:G},G))})]})]}),(0,s.jsxs)("label",{className:"wfc-extractor-field",children:[(0,s.jsx)("span",{children:t("inspector.extractorParameterDescription")}),(0,s.jsx)("textarea",{value:$.description,onChange:G=>k(F,{description:G.target.value}),rows:2,placeholder:t("inspector.extractorParameterDescriptionPlaceholder")})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:$.required===!0,onChange:G=>k(F,{required:G.target.checked})}),(0,s.jsx)("span",{children:t("inspector.extractorParameterRequired")})]}),$.type==="string"&&(0,s.jsxs)("label",{className:"wfc-extractor-field",children:[(0,s.jsx)("span",{children:t("inspector.extractorParameterOptions")}),(0,s.jsx)(hh,{value:$.options??[],onChange:G=>k(F,{options:G.length>0?G:void 0}),ariaLabel:t("inspector.extractorParameterOptions"),placeholder:t("inspector.extractorParameterOptions")}),(0,s.jsx)("small",{children:t("inspector.extractorParameterOptionsHint")})]})]},F))}),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:S,disabled:c.length>=zc,children:t("inspector.extractorAddParameter")})}),(0,s.jsx)("small",{children:t("inspector.extractorParametersHint")})]}),Da(),Ma(),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.temperature")}),(0,s.jsx)("input",{type:"number",min:0,max:2,step:.1,value:T.temperature??"",onChange:$=>re({temperature:$.target.value===""?void 0:Number($.target.value)}),disabled:nt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,s.jsx)("input",{value:T.reasoningEffort??"",onChange:$=>re({reasoningEffort:$.target.value===""?void 0:$.target.value}),disabled:nt?.value.completionParams!==void 0,placeholder:"off / low / high / max",spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.maxTokens")}),(0,s.jsx)("input",{type:"number",min:1,step:1,value:T.maxTokens??"",onChange:$=>{let F=$.target.value;if(F===""){re({maxTokens:void 0});return}let G=Number(F);re({maxTokens:Number.isFinite(G)?G:void 0})},disabled:nt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),nt?.value.completionParams!==void 0&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableParamsOverrideHint")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.extractorModelHint")})]})},zh=()=>{if(!T||T.kind!=="variable-aggregator")return null;let c=T.advancedSettings,x=c?.groupEnabled===!0,k=c?.groups??[],S=T.variables??[],O=`wfc-agg-refs-${b??"none"}`,C=Ci,$=ee=>{re({variables:ee})},F=ee=>{re({advancedSettings:{groupEnabled:x,groups:ee}})},G=(ee,ue)=>{F(k.map((M,B)=>B===ee?{...M,...ue}:M))},X=()=>{if(k.length>=Uc)return;let ee=new Set(k.map(U=>U.groupName)),ue=k.length+1;for(;ee.has(`Group${ue}`);)ue+=1;let M=new Set(k.map(U=>U.groupId)),B=`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`;for(;M.has(B);)B=`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`;F([...k,{groupId:B,groupName:`Group${ue}`,outputType:"any",variables:[]}])},fe=ee=>{k.length<=1||F(k.filter((ue,M)=>M!==ee))},se=ee=>{if(ee){let ue=k;ue.length===0&&(ue=[{groupId:`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,groupName:"Group1",outputType:T.outputType??"any",variables:[...S]}]),re({advancedSettings:{groupEnabled:!0,groups:ue}})}else{let ue=k[0];re({advancedSettings:{groupEnabled:!1,groups:k},...ue!==void 0?{variables:[...ue.variables],outputType:ue.outputType}:{}})}},he=(ee,ue,M)=>(0,s.jsxs)("div",{className:"wfc-agg-var-list",children:[ee.map((B,U)=>(0,s.jsxs)("div",{className:"wfc-agg-var-row",children:[(0,s.jsx)("input",{list:O,value:B,onChange:J=>ue(ee.map((be,it)=>it===U?J.target.value:be)),placeholder:t("inspector.aggregatorVariablePlaceholder"),"aria-label":`${M} ${U+1}`,spellCheck:!1}),(0,s.jsxs)("span",{className:"wfc-agg-var-actions",children:[(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>{if(U===0)return;let J=[...ee],[be]=J.splice(U,1);J.splice(U-1,0,be),ue(J)},disabled:U===0,"aria-label":t("inspector.aggregatorMoveUp"),title:t("inspector.aggregatorMoveUp"),children:"\u2191"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>{if(U>=ee.length-1)return;let J=[...ee],[be]=J.splice(U,1);J.splice(U+1,0,be),ue(J)},disabled:U===ee.length-1,"aria-label":t("inspector.aggregatorMoveDown"),title:t("inspector.aggregatorMoveDown"),children:"\u2193"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>ue(ee.filter((J,be)=>be!==U)),disabled:ee.length<=1,"aria-label":t("inspector.aggregatorRemoveVariable"),title:t("inspector.aggregatorRemoveVariable"),children:t("inspector.aggregatorRemoveVariable")})]})]},U)),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>ue([...ee,""]),disabled:ee.length>=eh,children:t("inspector.aggregatorAddVariable")})})]});return(0,s.jsxs)("div",{className:"wfc-aggregator-editor",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.aggregatorHint")}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:x,onChange:ee=>se(ee.target.checked)}),(0,s.jsx)("span",{children:t("inspector.aggregatorGroupEnabled")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.aggregatorGroupEnabledHint")}),x?(0,s.jsxs)("div",{className:"wfc-field wfc-aggregator-groups",children:[(0,s.jsx)("span",{children:t("inspector.aggregatorGroups")}),k.length===0&&(0,s.jsx)("p",{className:"wfc-output-empty",children:t("inspector.aggregatorEmpty")}),k.map((ee,ue)=>(0,s.jsxs)("div",{className:"wfc-aggregator-group",children:[(0,s.jsxs)("div",{className:"wfc-aggregator-group-head",children:[(0,s.jsx)("span",{children:t("inspector.aggregatorGroupName")}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>fe(ue),disabled:k.length<=1,children:t("inspector.aggregatorGroupRemove")})]}),(0,s.jsx)("input",{value:ee.groupName,onChange:M=>G(ue,{groupName:M.target.value}),maxLength:30,placeholder:"Group1","aria-label":t("inspector.aggregatorGroupName"),spellCheck:!1}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.aggregatorOutputType")}),(0,s.jsx)("select",{value:ee.outputType,onChange:M=>G(ue,{outputType:M.target.value}),children:jc.map(M=>(0,s.jsx)("option",{value:M,children:M},M))})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.aggregatorVariables")}),ee.variables.length===0&&(0,s.jsx)("p",{className:"wfc-output-empty",children:t("inspector.aggregatorEmpty")}),he(ee.variables,M=>G(ue,{variables:M}),`${t("inspector.aggregatorVariables")} ${ee.groupName}`)]})]},ee.groupId)),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:X,disabled:k.length>=Uc,children:t("inspector.aggregatorAddGroup")})}),(0,s.jsx)("small",{children:t("inspector.aggregatorGroupHint")})]}):(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.aggregatorOutputType")}),(0,s.jsx)("select",{value:T.outputType??"any",onChange:ee=>re({outputType:ee.target.value}),children:jc.map(ee=>(0,s.jsx)("option",{value:ee,children:ee},ee))}),(0,s.jsx)("small",{children:t("inspector.aggregatorOutputTypeHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.aggregatorVariables")}),S.length===0&&(0,s.jsx)("p",{className:"wfc-output-empty",children:t("inspector.aggregatorEmpty")}),he(S,$,t("inspector.aggregatorVariables")),(0,s.jsx)("small",{children:t("inspector.aggregatorVariablesHint")})]})]}),(0,s.jsx)("datalist",{id:O,children:C.map(ee=>(0,s.jsx)("option",{value:ee.ref,children:ee.label},ee.ref))})]})},Bh=()=>!T||T.kind!=="document-extractor"?null:(0,s.jsxs)("div",{className:"wfc-document-editor",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.documentHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.documentSource")}),(0,s.jsx)("textarea",{value:T.documentSource??"{{input}}",onChange:c=>re({documentSource:c.target.value}),rows:4,placeholder:"{{input}}",spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.documentSourceHint")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.documentFormatsHint")})]}),jh=()=>{if(!T||T.kind!=="list-operator")return null;let c=T.listItemType??"string",x=T.listFilter??{enabled:!1,conditions:[]},k=T.listExtract??{enabled:!1,serial:"1"},S=T.listOrder??{enabled:!1,key:"",direction:"asc"},O=T.listLimit??{enabled:!1,size:10},C=x.conditions??[],$=M=>re({listFilter:M}),F=M=>re({listOrder:M}),G=(M,B)=>{$({...x,conditions:C.map((U,J)=>J===M?{...U,...B}:U)})},X=(M,B)=>{let U=C[M];if(!U)return;let J=tu("file",B);G(M,{key:B,...J.includes(U.operator)?{}:{operator:J[0]}})},fe=M=>{let B=M==="file"?ha.includes(S.key)?S.key:"name":"";re({listItemType:M,listFilter:{enabled:x.enabled,conditions:[Qc(M)]},listOrder:{...S,key:B}})},se=M=>{$({enabled:M,conditions:M&&C.length===0?[Qc(c)]:C})},he=()=>{$({...x,conditions:[...C,Qc(c)]})},ee=M=>{$({...x,conditions:C.filter((B,U)=>U!==M)})},ue=M=>c==="file"&&Bc.includes(M.key)?t("inspector.listFileListPlaceholder"):c==="number"||c==="file"&&M.key==="size"?"3":t("inspector.listConditionValuePlaceholder");return(0,s.jsxs)("div",{className:"wfc-list-editor",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.listHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.listSource")}),(0,s.jsx)("input",{value:T.listSource??"{{input}}",onChange:M=>re({listSource:M.target.value}),placeholder:"{{input}}",spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.listSourceHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.listItemType")}),(0,s.jsx)("select",{value:c,onChange:M=>fe(M.target.value),children:Zm.map(M=>(0,s.jsx)("option",{value:M,children:M},M))}),(0,s.jsx)("small",{children:t("inspector.listItemTypeHint")})]}),(0,s.jsxs)("div",{className:"wfc-list-section",children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:x.enabled===!0,onChange:M=>se(M.target.checked)}),(0,s.jsx)("span",{children:t("inspector.listFilterEnabled")})]}),x.enabled&&(0,s.jsxs)(s.Fragment,{children:[C.length===0&&(0,s.jsx)("p",{className:"wfc-output-empty",children:t("inspector.listFilterEmpty")}),(0,s.jsx)("div",{className:"wfc-list-conditions",children:C.map((M,B)=>{let U=tu(c,M.key);return(0,s.jsxs)("div",{className:"wfc-list-condition",children:[c==="file"&&(0,s.jsxs)("label",{className:"wfc-field wfc-list-cond-field",children:[(0,s.jsx)("span",{children:t("inspector.listFilterKey")}),(0,s.jsx)("select",{value:M.key||"name",onChange:J=>X(B,J.target.value),children:ha.map(J=>(0,s.jsx)("option",{value:J,children:J},J))})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-list-cond-field",children:[(0,s.jsx)("span",{children:t("inspector.listFilterOperator")}),(0,s.jsx)("select",{value:M.operator,onChange:J=>G(B,{operator:J.target.value}),children:U.map(J=>(0,s.jsx)("option",{value:J,children:J},J))})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-list-cond-field",children:[(0,s.jsx)("span",{children:t("inspector.listFilterValue")}),c==="boolean"?(0,s.jsxs)("select",{value:M.value,onChange:J=>G(B,{value:J.target.value}),children:[(0,s.jsx)("option",{value:"true",children:"true"}),(0,s.jsx)("option",{value:"false",children:"false"}),M.value!=="true"&&M.value!=="false"&&(0,s.jsx)("option",{value:M.value,children:M.value||"\uFF08\u7A7A\uFF09"})]}):(0,s.jsx)("input",{value:M.value,onChange:J=>G(B,{value:J.target.value}),placeholder:ue(M),spellCheck:!1})]}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action wfc-list-cond-remove",onClick:()=>ee(B),title:t("inspector.listFilterRemove"),children:t("inspector.listFilterRemove")})]},B)})}),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:he,children:t("inspector.listFilterAdd")})})]})]}),(0,s.jsxs)("div",{className:"wfc-list-section",children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:k.enabled===!0,onChange:M=>re({listExtract:{...k,enabled:M.target.checked}})}),(0,s.jsx)("span",{children:t("inspector.listExtractEnabled")})]}),k.enabled&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.listExtractSerial")}),(0,s.jsx)("input",{value:k.serial,onChange:M=>re({listExtract:{...k,serial:M.target.value}}),placeholder:"1",spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.listExtractHint")})]})]}),(0,s.jsxs)("div",{className:"wfc-list-section",children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:S.enabled===!0,onChange:M=>F({...S,enabled:M.target.checked})}),(0,s.jsx)("span",{children:t("inspector.listOrderEnabled")})]}),S.enabled&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("div",{className:"wfc-list-order-fields",children:[c==="file"&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.listOrderKey")}),(0,s.jsx)("select",{value:S.key||"name",onChange:M=>F({...S,key:M.target.value}),children:ha.map(M=>(0,s.jsx)("option",{value:M,children:M},M))})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.listOrderDirection")}),(0,s.jsxs)("select",{value:S.direction,onChange:M=>F({...S,direction:M.target.value==="desc"?"desc":"asc"}),children:[(0,s.jsx)("option",{value:"asc",children:t("inspector.listOrderAsc")}),(0,s.jsx)("option",{value:"desc",children:t("inspector.listOrderDesc")})]})]})]}),(0,s.jsx)("small",{className:"wfc-list-hint",children:t("inspector.listOrderHint")})]})]}),(0,s.jsxs)("div",{className:"wfc-list-section",children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:O.enabled===!0,onChange:M=>re({listLimit:{...O,enabled:M.target.checked}})}),(0,s.jsx)("span",{children:t("inspector.listLimitEnabled")})]}),O.enabled&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.listLimitSize")}),(0,s.jsx)("input",{type:"number",min:-1,max:1e5,step:1,value:O.size,onChange:M=>{let B=M.target.value,U=B===""?10:Number(B);re({listLimit:{...O,size:Number.isFinite(U)?Math.floor(U):10}})}}),(0,s.jsx)("small",{children:t("inspector.listLimitHint")})]})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.listOutputHint")})]})},Uh=()=>{if(!T||T.kind!=="iteration")return null;let c=Le?.id??"",k=(T.bodyOrder??[]).map(C=>d.find($=>$.id===C)),S=T.errorHandleMode??"terminated",O=t("inspector.iterationItemHint").replace(/<[^>]+>/g,c);return(0,s.jsxs)("div",{className:"wfc-iteration-editor",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.iterationInputHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.iterationInput")}),(0,s.jsx)("textarea",{value:T.iteratorSource??"{{input}}",onChange:C=>re({iteratorSource:C.target.value}),rows:2,placeholder:"{{input}}",spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:T.isParallel===!0,onChange:C=>re({isParallel:C.target.checked})}),(0,s.jsx)("span",{children:t("inspector.iterationParallel")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.iterationParallelHint")}),T.isParallel===!0&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.iterationParallelNums")}),(0,s.jsx)("input",{type:"number",min:1,max:Xc,step:1,value:T.parallelNums??10,onChange:C=>re({parallelNums:Math.min(Xc,Math.max(1,Math.floor(Number(C.target.value)||1)))})})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.iterationErrorMode")}),(0,s.jsx)("select",{value:S,onChange:C=>re({errorHandleMode:C.target.value}),children:ih.map(C=>(0,s.jsx)("option",{value:C,children:t(HS[C])},C))}),(0,s.jsx)("small",{children:t("inspector.iterationErrorModeHint")})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:T.flattenOutput!==!1,onChange:C=>re({flattenOutput:C.target.checked})}),(0,s.jsx)("span",{children:t("inspector.iterationFlatten")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.iterationFlattenHint")}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.iterationBody")}),(0,s.jsxs)("div",{className:"wfc-iteration-body-list",children:[k.length===0&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.iterationNoBody")}),k.map((C,$)=>{if(!C)return null;let F=C.data;return(0,s.jsxs)("div",{className:"wfc-iteration-body-row",children:[(0,s.jsx)("span",{className:"wfc-iteration-step-index",children:$+1}),(0,s.jsx)("span",{className:"wfc-iteration-step-tag",children:ou[F.kind]}),(0,s.jsx)("span",{className:"wfc-iteration-step-title",title:F.title,children:F.title}),(0,s.jsxs)("span",{className:"wfc-iteration-step-actions",children:[(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>Ai(c,String(C.id),-1),disabled:$===0,title:t("inspector.iterationMoveUp"),"aria-label":t("inspector.iterationMoveUp"),children:"\u2191"}),(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>Ai(c,String(C.id),1),disabled:$===k.length-1,title:t("inspector.iterationMoveDown"),"aria-label":t("inspector.iterationMoveDown"),children:"\u2193"}),(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>E(String(C.id)),children:t("inspector.iterationEditStep")}),(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn is-danger",onClick:()=>mu(c,String(C.id)),children:t("inspector.iterationRemoveStep")})]})]},C.id)})]}),(0,s.jsxs)("select",{className:"wfc-iteration-add",value:"",onChange:C=>{let $=C.target.value;$&&fu(c,$)},children:[(0,s.jsx)("option",{value:"",children:t("inspector.iterationAddStep")}),ga.map(C=>(0,s.jsx)("option",{value:C,children:t(vh[C])},C))]}),(0,s.jsx)("small",{children:t("inspector.iterationBodyHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.iterationOutput")}),(0,s.jsxs)("div",{className:"wfc-iteration-output-row",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.iterationOutputNode")}),(0,s.jsxs)("select",{value:T.outputNodeId??"",onChange:C=>re({outputNodeId:C.target.value}),disabled:k.length===0,children:[(0,s.jsx)("option",{value:"",children:"\u2014"}),k.map(C=>{if(!C)return null;let $=C.data;return(0,s.jsx)("option",{value:String(C.id),children:$.title},C.id)})]})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.iterationOutputField")}),(0,s.jsx)("input",{value:T.outputField??"text",onChange:C=>re({outputField:C.target.value}),placeholder:"text",spellCheck:!1})]})]}),(0,s.jsx)("small",{children:t("inspector.iterationOutputFieldHint")}),(0,s.jsx)("small",{children:t("inspector.iterationOutputHint")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:O})]})},qh=()=>{if(!T||T.kind!=="loop")return null;let c=Le?.id??"",x=T.loopCount??10,k=T.loopVariables??[],S=T.breakConditions??[],O=T.breakLogic??"and",$=(T.bodyOrder??[]).map(B=>d.find(U=>U.id===B)),F=B=>re({loopVariables:B}),G=B=>re({breakConditions:B}),X=(B,U)=>{F(k.map((J,be)=>be===B?{...J,...U}:J))},fe=(B,U)=>{let J=k[B];if(!J)return;let be=J.value;J.valueType==="constant"&&(U==="number"?be=/^-?(?:\d+\.?\d*|\.\d+)$/.test(be.trim())?be:"0":U==="boolean"?be=be.trim().toLowerCase()==="true"?"true":"false":U==="object"?be=be.trim().startsWith("{")?be:"{}":U.startsWith("array[")?be=be.trim().startsWith("[")?be:"[]":U==="string"&&["0","true","false","{}","[]"].includes(be.trim())&&(be="")),X(B,{varType:U,value:be})},se=(B,U)=>{let J=k[B];if(!J)return;let be=J.value,it=/^\{\{\s*(?:input|#[^{}]+#)\s*\}\}$/.test(be.trim());U==="variable"&&!it&&(be="{{input}}"),U==="constant"&&it&&(be=""),X(B,{valueType:U,value:be})},he=()=>{if(k.length>=20)return;let B=new Set(k.map(be=>be.label)),U=k.length+1,J=`var${U}`;for(;B.has(J);)U+=1,J=`var${U}`;F([...k,{label:J,varType:"string",valueType:"constant",value:""}])},ee=(B,U)=>{G(S.map((J,be)=>be===B?{...J,...U}:J))},ue=()=>{if(S.length>=20)return;let B=k[0]?.label;G([...S,{left:B?`{{#nodes.${c}.${B}#}}`:`{{#nodes.${c}.loop_round#}}`,operator:"gte",right:"2"}])},M=t("inspector.loopItemHint").split("LOOPID").join(c);return(0,s.jsxs)("div",{className:"wfc-loop-editor",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.loopCount")}),(0,s.jsx)("input",{type:"number",min:1,max:Kc,step:1,value:x,onChange:B=>re({loopCount:Math.min(Kc,Math.max(1,Math.floor(Number(B.target.value)||1)))})}),(0,s.jsx)("small",{children:t("inspector.loopCountHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.loopVariables")}),(0,s.jsx)("div",{className:"wfc-loop-variables",children:k.map((B,U)=>(0,s.jsxs)("div",{className:"wfc-loop-variable",children:[(0,s.jsxs)("div",{className:"wfc-loop-variable-head",children:[(0,s.jsxs)("span",{children:["#",U+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>F(k.filter((J,be)=>be!==U)),children:t("inspector.loopVariableRemove")})]}),(0,s.jsxs)("div",{className:"wfc-loop-variable-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.loopVariableName")}),(0,s.jsx)("input",{value:B.label,onChange:J=>X(U,{label:J.target.value}),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.loopVariableType")}),(0,s.jsx)("select",{value:B.varType,onChange:J=>fe(U,J.target.value),children:nh.map(J=>(0,s.jsx)("option",{value:J,children:J},J))})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.loopVariableMode")}),(0,s.jsxs)("select",{value:B.valueType,onChange:J=>se(U,J.target.value),children:[(0,s.jsx)("option",{value:"constant",children:t("inspector.loopVariableValueConstant")}),(0,s.jsx)("option",{value:"variable",children:t("inspector.loopVariableValueVariable")})]})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-loop-variable-value",children:[(0,s.jsx)("span",{children:t("inspector.loopVariableValue")}),(0,s.jsx)("input",{value:B.value,onChange:J=>X(U,{value:J.target.value}),placeholder:B.valueType==="variable"?"{{input}}":B.varType.startsWith("array[")?"[]":B.varType==="object"?"{}":B.varType==="boolean"?"false":B.varType==="number"?"0":"",spellCheck:!1})]})]})]},`${U}-${B.label}`))}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:he,disabled:k.length>=20,children:t("inspector.loopVariableAdd")}),(0,s.jsx)("small",{children:t("inspector.loopVariablesHint")}),(0,s.jsx)("small",{children:t("inspector.loopVariableUpdateHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.loopBreak")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.logic")}),(0,s.jsxs)("select",{value:O,onChange:B=>re({breakLogic:B.target.value==="or"?"or":"and"}),children:[(0,s.jsx)("option",{value:"and",children:t("inspector.logicAnd")}),(0,s.jsx)("option",{value:"or",children:t("inspector.logicOr")})]})]}),S.map((B,U)=>(0,s.jsxs)("div",{className:"wfc-condition",children:[(0,s.jsxs)("div",{className:"wfc-condition-head",children:[(0,s.jsxs)("span",{children:[t("inspector.condition")," ",U+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>G(S.filter((J,be)=>be!==U)),children:t("inspector.remove")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.conditionLeft")}),(0,s.jsx)("input",{value:B.left,onChange:J=>ee(U,{left:J.target.value}),placeholder:"{{#nodes.loop_1.n#}}",spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.conditionOperator")}),(0,s.jsx)("select",{value:B.operator,onChange:J=>ee(U,{operator:J.target.value}),children:Vc.map(J=>(0,s.jsx)("option",{value:J,children:t(`operator.${J}`)},J))})]}),B.operator!=="isEmpty"&&B.operator!=="isNotEmpty"&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.conditionRight")}),(0,s.jsx)("input",{value:B.right,onChange:J=>ee(U,{right:J.target.value}),placeholder:"value",spellCheck:!1})]})]},U)),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:ue,disabled:S.length>=20,children:t("inspector.loopBreakAdd")}),(0,s.jsx)("small",{children:t("inspector.loopBreakHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.loopBody")}),(0,s.jsxs)("div",{className:"wfc-iteration-body-list",children:[$.length===0&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.loopNoBody")}),$.map((B,U)=>{if(!B)return null;let J=B.data;return(0,s.jsxs)("div",{className:"wfc-iteration-body-row",children:[(0,s.jsx)("span",{className:"wfc-iteration-step-index",children:U+1}),(0,s.jsx)("span",{className:"wfc-iteration-step-tag",children:ou[J.kind]}),(0,s.jsx)("span",{className:"wfc-iteration-step-title",title:J.title,children:J.title}),(0,s.jsxs)("span",{className:"wfc-iteration-step-actions",children:[(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>Ai(c,String(B.id),-1),disabled:U===0,title:t("inspector.iterationMoveUp"),"aria-label":t("inspector.iterationMoveUp"),children:"\u2191"}),(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>Ai(c,String(B.id),1),disabled:U===$.length-1,title:t("inspector.iterationMoveDown"),"aria-label":t("inspector.iterationMoveDown"),children:"\u2193"}),J.kind!=="loop-end"&&(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>E(String(B.id)),children:t("inspector.iterationEditStep")}),(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn is-danger",onClick:()=>mu(c,String(B.id)),children:t("inspector.iterationRemoveStep")})]})]},B.id)})]}),(0,s.jsxs)("select",{className:"wfc-iteration-add",value:"",onChange:B=>{let U=B.target.value;U&&fu(c,U)},children:[(0,s.jsx)("option",{value:"",children:t("inspector.iterationAddStep")}),qc.map(B=>(0,s.jsx)("option",{value:B,children:t(VS[B])},B))]}),(0,s.jsx)("small",{children:t("inspector.loopBodyHint")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.loopOutputHint")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:M})]})},Kh=()=>{if(!T||T.kind!=="trigger-integration")return null;let c=[],x="";try{c=Object.keys(ri(T.integrationOutputSchema).properties)}catch(O){x=O instanceof Error?O.message:String(O)}let k=!!(T.integrationProviderId||T.integrationProviderType||T.integrationSubscriptionId||T.integrationPluginUniqueIdentifier),S=JSON.stringify({args:{id:l,nodeId:b,eventName:T.integrationEventName?.trim()||"event.received",payload:Hc(T.integrationOutputSchema,T.integrationEventParameters)}},null,2);return(0,s.jsxs)("div",{className:"wfc-loop-editor wfc-integration-editor",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.integrationEventName")}),(0,s.jsx)("input",{value:T.integrationEventName??"",onChange:O=>re({integrationEventName:O.target.value}),placeholder:t("inspector.integrationEventNamePlaceholder"),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.integrationEventLabel")}),(0,s.jsx)("input",{value:T.integrationEventLabel??"",onChange:O=>re({integrationEventLabel:O.target.value}),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.integrationProviderName")}),(0,s.jsx)("input",{value:T.integrationProviderName??"",onChange:O=>re({integrationProviderName:O.target.value}),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.integrationOutputSchema")}),(0,s.jsx)("textarea",{rows:8,value:T.integrationOutputSchema??"",onChange:O=>re({integrationOutputSchema:O.target.value}),spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.integrationOutputSchemaHint")})]}),x!==""?(0,s.jsxs)("p",{className:"wfc-schedule-error",children:[t("inspector.scheduleInvalid"),"\uFF1A",x]}):(0,s.jsxs)("div",{className:"wfc-integration-fields",children:[(0,s.jsxs)("span",{children:[t("inspector.integrationFields"),":"]}),c.length>0?c.map(O=>(0,s.jsx)("code",{children:O},O)):(0,s.jsx)("small",{children:t("inspector.integrationNoFields")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.integrationEventParameters")}),(0,s.jsx)("textarea",{rows:3,value:T.integrationEventParameters??"",onChange:O=>re({integrationEventParameters:O.target.value}),placeholder:"{}",spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.integrationEventParametersHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.integrationEndpoint")}),(0,s.jsx)("code",{className:"wfc-integration-endpoint",children:"POST /workflow-canvas/integration-event"}),(0,s.jsx)("pre",{className:"wfc-integration-request",children:S}),(0,s.jsx)("small",{children:t("inspector.integrationEndpointHint")})]}),(0,s.jsx)("button",{className:"wfc-btn wfc-human-action is-primary",type:"button",onClick:()=>{lg()},disabled:_!==null||jt,children:jt?t("inspector.integrationTesting"):`\u25B6 ${t("inspector.integrationTest")}`}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.integrationHint")}),k&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.integrationMetadataHint")})]})},Wh=()=>{if(!T||T.kind!=="trigger-schedule")return null;let c=fa(),x=T.scheduleMode??c.mode,k=T.scheduleFrequency??c.frequency,S=T.scheduleVisualConfig??c.visualConfig,O=T.scheduleTimezone??c.timezone,C=kh(T),$=M=>{re({scheduleVisualConfig:{...S,...M}})},F="",G=[],X="";try{F=$c(C),G=Lc(F,C.timezone,Date.now(),3)}catch(M){X=M instanceof Error?M.message:String(M)}let fe=M=>t(`inspector.scheduleWeekday${M.charAt(0).toUpperCase()}${M.slice(1)}`),se=(M,B)=>{let U=B?[...S.weekdays,M]:S.weekdays.filter(J=>J!==M);$({weekdays:oi.filter(J=>U.includes(J))})},he=(M,B)=>{let U=S.monthlyDays,J=B?[...U,M]:U.filter(it=>it!==M),be=[...new Set(J.filter(it=>typeof it=="number"))].sort((it,Pi)=>it-Pi);$({monthlyDays:[...be,...J.includes("last")?["last"]:[]]})},ee=G.map(M=>{try{return new Date(M).toLocaleString(void 0,{timeZone:C.timezone})}catch{return M}}),ue=t("inspector.scheduleHint").replace("<ID>",b??"<id>");return(0,s.jsxs)("div",{className:"wfc-loop-editor wfc-schedule-editor",children:[(0,s.jsxs)("label",{className:"wfc-schedule-enabled",children:[(0,s.jsx)("input",{type:"checkbox",checked:T.scheduleEnabled!==!1,onChange:M=>re({scheduleEnabled:M.target.checked})}),(0,s.jsx)("span",{children:t("inspector.scheduleEnabled")})]}),(0,s.jsx)("small",{children:t("inspector.scheduleEnabledHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.scheduleMode")}),(0,s.jsxs)("select",{value:x,onChange:M=>re({scheduleMode:M.target.value==="cron"?"cron":"visual"}),children:[(0,s.jsx)("option",{value:"visual",children:t("inspector.scheduleModeVisual")}),(0,s.jsx)("option",{value:"cron",children:t("inspector.scheduleModeCron")})]})]}),x==="visual"?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.scheduleFrequency")}),(0,s.jsx)("select",{value:k,onChange:M=>re({scheduleFrequency:M.target.value}),children:pa.map(M=>(0,s.jsx)("option",{value:M,children:t(`inspector.scheduleFrequency${M.charAt(0).toUpperCase()}${M.slice(1)}`)},M))})]}),k==="hourly"?(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.scheduleOnMinute")}),(0,s.jsx)("input",{type:"number",min:0,max:59,step:1,value:S.onMinute,onChange:M=>$({onMinute:Math.min(59,Math.max(0,Math.floor(Number(M.target.value)||0)))})})]}):(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.scheduleTime")}),(0,s.jsx)("input",{value:S.time,onChange:M=>$({time:M.target.value}),placeholder:t("inspector.scheduleTimePlaceholder"),spellCheck:!1})]}),k==="weekly"&&(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.scheduleWeekdays")}),(0,s.jsx)("div",{className:"wfc-schedule-checks",children:oi.map(M=>(0,s.jsxs)("label",{className:"wfc-schedule-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:S.weekdays.includes(M),onChange:B=>se(M,B.target.checked)}),(0,s.jsx)("span",{children:fe(M)})]},M))})]}),k==="monthly"&&(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.scheduleMonthlyDays")}),(0,s.jsxs)("div",{className:"wfc-schedule-checks wfc-schedule-month-days",children:[Array.from({length:31},(M,B)=>B+1).map(M=>(0,s.jsxs)("label",{className:"wfc-schedule-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:S.monthlyDays.includes(M),onChange:B=>he(M,B.target.checked)}),(0,s.jsx)("span",{children:M})]},M)),(0,s.jsxs)("label",{className:"wfc-schedule-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:S.monthlyDays.includes("last"),onChange:M=>he("last",M.target.checked)}),(0,s.jsx)("span",{children:"last"})]})]})]})]}):(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.scheduleCron")}),(0,s.jsx)("input",{value:T.scheduleCronExpression??"",onChange:M=>re({scheduleCronExpression:M.target.value}),placeholder:t("inspector.scheduleCronPlaceholder"),spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.scheduleCronHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.scheduleTimezone")}),(0,s.jsx)("input",{value:O,onChange:M=>re({scheduleTimezone:M.target.value}),placeholder:t("inspector.scheduleTimezonePlaceholder"),spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.scheduleTimezoneHint")})]}),X!==""?(0,s.jsxs)("p",{className:"wfc-schedule-error",children:[t("inspector.scheduleInvalid"),"\uFF1A",X]}):(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("p",{className:"wfc-schedule-preview",children:[(0,s.jsxs)("span",{children:[t("inspector.scheduleCompiled"),":"]})," ",(0,s.jsx)("code",{children:F})]}),(0,s.jsxs)("p",{className:"wfc-schedule-preview",children:[(0,s.jsxs)("span",{children:[t("inspector.scheduleNext"),":"]})," ",ee.length>0?`${ee.join(" \xB7 ")} (${C.timezone})`:t("inspector.scheduleNextNone")]})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:ue})]})},Yh=()=>{if(!T||T.kind!=="human-input")return null;let c=T.humanInputs??[],x=T.humanActions??[],k=M=>re({humanInputs:M}),S=M=>re({humanActions:M}),O=M=>t(M==="select"?"inspector.humanFieldTypeSelect":M==="file"?"inspector.humanFieldTypeFile":M==="file-list"?"inspector.humanFieldTypeFileList":"inspector.humanFieldTypeParagraph"),C=M=>t(M==="primary"?"inspector.humanActionStylePrimary":M==="accent"?"inspector.humanActionStyleAccent":M==="ghost"?"inspector.humanActionStyleGhost":"inspector.humanActionStyleDefault"),$=()=>{if(c.length>=Wc)return;let M=new Set(c.map(it=>it.name)),B=c.length+1,U=`field_${B}`;for(;M.has(U);)B+=1,U=`field_${B}`;let J=T.formContent??"",be=`{{#$output.${U}#}}`;J.includes(be)||(J=`${J}${J!==""&&!J.endsWith(`
`)?`
`:""}${be}
`),re({humanInputs:[...c,{name:U,type:"paragraph",defaultSource:"constant",defaultValue:""}],formContent:J})},F=(M,B)=>{let U=c[M];if(!U)return;let J=U.name,be=B.name,it=T.formContent??"";be!==void 0&&be!==J&&J!==""&&(it=it.split(`{{#$output.${J}#}}`).join(`{{#$output.${be}#}}`)),re({humanInputs:c.map((Pi,Ag)=>Ag===M?{...Pi,...B}:Pi),formContent:it})},G=(M,B)=>{k(c.map((U,J)=>J!==M?U:B==="select"?{...U,type:B,options:U.options&&U.options.length>0?U.options:["\u9009\u9879 1","\u9009\u9879 2"]}:B==="paragraph"?{...U,type:B,defaultSource:U.defaultSource??"constant",defaultValue:U.defaultValue??""}:{...U,type:B}))},X=M=>{let B=c[M];if(!B)return;let U=(T.formContent??"").split(`{{#$output.${B.name}#}}`).join("");re({humanInputs:c.filter((J,be)=>be!==M),formContent:U})},fe=()=>{if(x.length>=Yc)return;let M=new Set(x.map(J=>J.id)),B=x.length+1,U=`action_${B}`;for(;M.has(U);)B+=1,U=`action_${B}`;S([...x,{id:U,title:`${t("inspector.humanDefaultActionTitle")} ${B}`,buttonStyle:"default"}])},se=(M,B)=>{let U=x[M];U&&(B.id!==void 0&&B.id!==U.id&&h(J=>J.map(be=>be.source===b&&be.sourceHandle===U.id?{...be,sourceHandle:B.id}:be)),S(x.map((J,be)=>be===M?{...J,...B}:J)))},he=M=>{let B=x[M];B&&(h(U=>U.filter(J=>!(J.source===b&&J.sourceHandle===B.id))),S(x.filter((U,J)=>J!==M)))},ee=T.humanTimeout??Jc,ue=T.humanTimeoutUnit==="day"?"day":"hour";return(0,s.jsxs)("div",{className:"wfc-loop-editor wfc-human-editor",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.humanInputHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanFormContent")}),(0,s.jsx)("textarea",{rows:6,value:T.formContent??"",onChange:M=>re({formContent:M.target.value}),placeholder:`\u8BF7\u586B\u5199\u4EE5\u4E0B\u5185\u5BB9\uFF1A

{{#$output.name#}}`,spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.humanFormContentHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanFields")}),(0,s.jsx)("div",{className:"wfc-loop-variables",children:c.map((M,B)=>(0,s.jsxs)("div",{className:"wfc-loop-variable",children:[(0,s.jsxs)("div",{className:"wfc-loop-variable-head",children:[(0,s.jsxs)("span",{children:["#",B+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>X(B),children:t("inspector.humanRemoveField")})]}),(0,s.jsxs)("div",{className:"wfc-loop-variable-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanFieldName")}),(0,s.jsx)("input",{value:M.name,onChange:U=>F(B,{name:U.target.value}),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanFieldType")}),(0,s.jsx)("select",{value:M.type,onChange:U=>G(B,U.target.value),children:oh.map(U=>(0,s.jsx)("option",{value:U,children:O(U)},U))})]}),M.type==="paragraph"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanFieldDefaultSource")}),(0,s.jsxs)("select",{value:M.defaultSource??"constant",onChange:U=>F(B,{defaultSource:U.target.value==="variable"?"variable":"constant",...U.target.value==="variable"&&(M.defaultValue??"").trim()===""?{defaultValue:"{{input}}"}:{}}),children:[(0,s.jsx)("option",{value:"constant",children:t("inspector.humanFieldDefaultConstant")}),(0,s.jsx)("option",{value:"variable",children:t("inspector.humanFieldDefaultVariable")})]})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-loop-variable-value",children:[(0,s.jsx)("span",{children:(M.defaultSource??"constant")==="variable"?t("inspector.humanFieldDefaultRef"):t("inspector.humanFieldDefaultValue")}),(0,s.jsx)("input",{value:M.defaultValue??"",onChange:U=>F(B,{defaultValue:U.target.value}),placeholder:(M.defaultSource??"constant")==="variable"?"{{input}}":"",spellCheck:!1})]})]}),M.type==="select"&&(0,s.jsxs)("label",{className:"wfc-field wfc-loop-variable-value",children:[(0,s.jsx)("span",{children:t("inspector.humanFieldOptions")}),(0,s.jsx)("textarea",{rows:3,value:(M.options??[]).join(`
`),onChange:U=>F(B,{options:U.target.value.split(/\r?\n/).map(J=>J.trim()).filter(J=>J!=="")}),spellCheck:!1})]})]})]},B))}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:$,disabled:c.length>=Wc,children:t("inspector.humanAddField")}),(0,s.jsx)("small",{children:t("inspector.humanFieldsHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanActions")}),(0,s.jsx)("div",{className:"wfc-loop-variables",children:x.map((M,B)=>(0,s.jsxs)("div",{className:"wfc-loop-variable",children:[(0,s.jsxs)("div",{className:"wfc-loop-variable-head",children:[(0,s.jsxs)("span",{children:["#",B+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>he(B),children:t("inspector.humanRemoveAction")})]}),(0,s.jsxs)("div",{className:"wfc-loop-variable-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanActionId")}),(0,s.jsx)("input",{value:M.id,onChange:U=>se(B,{id:U.target.value}),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanActionTitle")}),(0,s.jsx)("input",{value:M.title,onChange:U=>se(B,{title:U.target.value})})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanActionStyle")}),(0,s.jsx)("select",{value:M.buttonStyle??"default",onChange:U=>se(B,{buttonStyle:U.target.value}),children:rh.map(U=>(0,s.jsx)("option",{value:U,children:C(U)},U))})]})]})]},B))}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:fe,disabled:x.length>=Yc,children:t("inspector.humanAddAction")}),(0,s.jsx)("small",{children:t("inspector.humanActionsHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanTimeout")}),(0,s.jsxs)("div",{className:"wfc-loop-variable-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanTimeout")}),(0,s.jsx)("input",{type:"number",min:1,max:Gc,step:1,value:ee,onChange:M=>re({humanTimeout:Math.min(Gc,Math.max(1,Math.floor(Number(M.target.value)||1)))})})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanTimeoutUnit")}),(0,s.jsxs)("select",{value:ue,onChange:M=>re({humanTimeoutUnit:M.target.value==="day"?"day":"hour"}),children:[(0,s.jsx)("option",{value:"hour",children:t("inspector.humanTimeoutUnitHour")}),(0,s.jsx)("option",{value:"day",children:t("inspector.humanTimeoutUnitDay")})]})]})]}),(0,s.jsx)("small",{children:t("inspector.humanTimeoutHint")})]})]})},Gh=c=>t(c==="system"?"inspector.roleSystem":c==="assistant"?"inspector.roleAssistant":"inspector.roleUser"),Jh=()=>{if(!T||T.kind!=="llm")return null;let c=wa(T),x=T.jinja2Variables??[],k=c.some(ee=>ee.editionType==="jinja2"),S=ee=>uu(ee),O=ee=>{re({jinja2Variables:ee.length>0?ee:void 0})},C=ee=>{S([...c,{role:ee,text:""}])},$=(ee,ue)=>{S(c.map((M,B)=>B===ee?{...M,...ue}:M))},F=ee=>{c.length<=1||S(c.filter((ue,M)=>M!==ee))},G=(ee,ue)=>{let M=ee+ue;if(M<0||M>=c.length)return;let B=[...c],[U]=B.splice(ee,1);B.splice(M,0,U),S(B)},X=()=>{let ee=new Set(x.map(ue=>ue.name));O([...x,{name:hn("var",ee,"var"),value:"{{input}}"}])},fe=(ee,ue)=>{O(x.map((M,B)=>B===ee?{...M,value:ue}:M))},se=ee=>{O(x.filter((ue,M)=>M!==ee))},he=(ee,ue)=>{let M=x[ee];if(!M)return;let B=new Set(x.filter((J,be)=>be!==ee).map(J=>J.name)),U=hn(ue,B,M.name);U!==M.name&&re({promptMessages:c.map(J=>J.editionType!=="jinja2"||J.jinja2Text===void 0?J:{...J,jinja2Text:LS(J.jinja2Text,M.name,U)}),jinja2Variables:x.map((J,be)=>be===ee?{...J,name:U}:J),systemPrompt:void 0,prompt:void 0})};return(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.promptMessages")}),(0,s.jsx)("div",{className:"wfc-msg-list",children:c.map((ee,ue)=>{let M=ee.editionType==="jinja2";return(0,s.jsxs)("div",{className:"wfc-msg",children:[(0,s.jsxs)("div",{className:"wfc-msg-head",children:[(0,s.jsx)("select",{className:"wfc-msg-role",value:ee.role,"aria-label":t("inspector.messageRole"),onChange:B=>$(ue,{role:B.target.value}),children:Jm.map(B=>(0,s.jsx)("option",{value:B,children:Gh(B)},B))}),(0,s.jsx)("button",{type:"button",className:`wfc-btn is-ghost wfc-msg-mode${M?" is-active":""}`,"aria-pressed":M,title:t("inspector.jinja2ToggleTitle"),onClick:()=>$(ue,M?{editionType:"text"}:{editionType:"jinja2",jinja2Text:ee.jinja2Text??ee.text}),children:t("inspector.jinja2")}),(0,s.jsxs)("span",{className:"wfc-msg-actions",children:[(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>G(ue,-1),disabled:ue===0,"aria-label":t("inspector.moveMessageUp"),title:t("inspector.moveMessageUp"),children:"\u2191"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>G(ue,1),disabled:ue===c.length-1,"aria-label":t("inspector.moveMessageDown"),title:t("inspector.moveMessageDown"),children:"\u2193"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>F(ue),disabled:c.length<=1,title:t("inspector.removeMessage"),children:t("inspector.removeMessage")})]})]}),(0,s.jsx)("textarea",{value:M?ee.jinja2Text??"":ee.text,onChange:B=>$(ue,M?{jinja2Text:B.target.value}:{text:B.target.value}),rows:ee.role==="system"?3:4,placeholder:M?t("inspector.jinja2Placeholder"):ee.role==="assistant"?t("inspector.roleAssistant"):"{{input}}",spellCheck:!1})]},ue)})}),(0,s.jsxs)("div",{className:"wfc-msg-add",children:[(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>C("system"),children:t("inspector.addSystem")}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>C("user"),children:t("inspector.addUser")}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>C("assistant"),children:t("inspector.addAssistant")})]}),(0,s.jsx)("small",{children:t("inspector.promptMessagesHint")}),k&&(0,s.jsxs)("div",{className:"wfc-jinja2",children:[(0,s.jsxs)("div",{className:"wfc-jinja2-head",children:[(0,s.jsx)("strong",{children:t("inspector.jinja2Vars")}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:X,children:t("inspector.jinja2AddVar")})]}),(0,s.jsx)("small",{children:t("inspector.jinja2ModeHint")}),(0,s.jsx)("small",{children:t("inspector.jinja2VarsHint")}),x.length===0?(0,s.jsx)("div",{className:"wfc-jinja2-empty",children:t("inspector.jinja2NoVars")}):x.map((ee,ue)=>(0,s.jsxs)("div",{className:"wfc-jinja2-row",children:[(0,s.jsx)("input",{value:ee.name,onChange:M=>he(ue,M.target.value),placeholder:t("inspector.jinja2VarNamePlaceholder"),"aria-label":t("inspector.jinja2VarName"),spellCheck:!1}),(0,s.jsx)("input",{value:ee.value,onChange:M=>fe(ue,M.target.value),placeholder:t("inspector.jinja2VarValuePlaceholder"),"aria-label":t("inspector.jinja2VarValue"),spellCheck:!1}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-jinja2-remove",onClick:()=>se(ue),title:t("inspector.jinja2RemoveVar"),children:t("inspector.jinja2RemoveVar")})]},ue))]})]})},Xh=async()=>{if(!T||T.kind!=="llm"||b===null)return;let c=Y.trim();if(c===""){de(t("inspector.schemaAiDescriptionRequired"));return}let x=b,k=T,S=k.modelSelector?.[0]==="env"?k.modelSelector[1]:void 0,O=S?g.find(se=>se.name===S):void 0;if(S&&!O){de(t("inspector.modelVariableMissingHint"));return}let C=O?.value.completionParams,$=O?.value.provider??k.provider,F=O?.value.model??k.model,G=C?C.reasoningEffort:k.reasoningEffort,X=C?C.temperature:k.temperature,fe=C?C.maxTokens:k.maxTokens;le(!0),de(null);try{let se=await Ve("generate-schema",{description:c,...$?{provider:$}:{},...F?{model:F}:{},...G?{reasoningEffort:G}:{},...typeof X=="number"?{temperature:X}:{},...typeof fe=="number"?{maxTokens:fe}:{}},18e4);if(typeof se.schema!="string"||se.schema.trim()==="")throw new Xe("AI \u672A\u8FD4\u56DE JSON Schema","LLM_SCHEMA_GENERATION_FAILED");f(he=>he.map(ee=>ee.id===x?{...ee,data:{...ee.data,structuredOutputSchema:se.schema}}:ee)),Te(),ke.current===x&&(W("json"),de(null))}catch(se){ke.current===x&&de(_e(se))}finally{ke.current===x&&le(!1)}},Zh=()=>{if(!T||T.kind!=="llm")return null;let c=T.structuredOutputEnabled===!0,x=T.structuredOutputSchema??"",k=null;if(x.trim()==="")k=t("inspector.schemaEmpty");else try{let S=JSON.parse(x);(S===null||typeof S!="object"||Array.isArray(S))&&(k=t("inspector.schemaMustObject"))}catch(S){k=`${t("inspector.schemaInvalidPrefix")}${S instanceof Error?S.message:String(S)}`}return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:c,onChange:S=>{let O=S.target.checked;re({structuredOutputEnabled:O?!0:void 0,...O&&x.trim()===""?{structuredOutputSchema:ph}:{}}),O&&W("fields")}}),(0,s.jsx)("span",{children:t("inspector.structuredOutput")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.structuredOutputHint")}),c&&(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsxs)("div",{className:"wfc-schema-tabs",role:"tablist","aria-label":t("inspector.structuredOutput"),children:[(0,s.jsx)("button",{type:"button",role:"tab","aria-selected":z==="fields",className:`wfc-btn is-ghost ${z==="fields"?"is-active":""}`,onClick:()=>W("fields"),children:t("inspector.schemaFields")}),(0,s.jsx)("button",{type:"button",role:"tab","aria-selected":z==="json",className:`wfc-btn is-ghost ${z==="json"?"is-active":""}`,onClick:()=>W("json"),children:t("inspector.schemaJson")}),(0,s.jsx)("button",{type:"button",role:"tab","aria-selected":z==="ai",className:`wfc-btn is-ghost ${z==="ai"?"is-active":""}`,onClick:()=>W("ai"),children:t("inspector.schemaAi")})]}),z==="fields"?(0,s.jsx)(JS,{schemaText:x,onChange:S=>re({structuredOutputSchema:S}),t}):z==="json"?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("textarea",{className:"wfc-code-input",value:x,onChange:S=>re({structuredOutputSchema:S.target.value}),rows:12,spellCheck:!1,placeholder:ph}),k!==null&&(0,s.jsx)("p",{className:"wfc-schema-error",children:k})]}):(0,s.jsxs)("div",{className:"wfc-schema-ai",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.schemaAiHint")}),(0,s.jsx)("textarea",{value:Y,onChange:S=>ie(S.target.value),rows:4,placeholder:t("inspector.schemaAiPlaceholder"),"aria-label":t("inspector.schemaAiDescription")}),Se!==null&&(0,s.jsx)("p",{className:"wfc-schema-error",children:Se}),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn",disabled:oe||Y.trim()==="",onClick:()=>{Xh()},children:t(oe?"inspector.schemaAiGenerating":"inspector.schemaAiGenerate")})}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.schemaAiResultHint")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.structuredOutputResultHint")})]})]})},Qh=c=>{if(!T||b===null)return;let x=()=>{h(k=>k.filter(S=>!(S.source===b&&S.sourceHandle==="fail-branch")))};if(c==="none"){x(),re({errorStrategy:void 0,defaultValues:void 0});return}if(c==="default-value"){x();let k=T.defaultValues,S=k&&k.length>0?k:Zc(T.kind);re({errorStrategy:"default-value",defaultValues:S});return}re({errorStrategy:"fail-branch",defaultValues:void 0})},pr=c=>{if(!T)return;let x=T.retryConfig??{enabled:!1,maxRetries:Bt.maxRetries,retryIntervalMs:Bt.retryIntervalMs};re({retryConfig:{...x,...c}})},eg=()=>{if(!T||!fh.includes(T.kind))return null;let c=T.retryConfig,x=c?.enabled===!0,k=c?.exponentialBackoff,S=T.errorStrategy??"none",O=T.defaultValues,C=O&&O.length>0?O:S==="default-value"?Zc(T.kind):[],$=X=>re({defaultValues:X}),F=(X,fe)=>{$(C.map((se,he)=>he===X?{...se,...fe}:se))},G=X=>{pr({exponentialBackoff:{enabled:k?.enabled??!0,multiplier:k?.multiplier??Bt.backoffMultiplier,maxIntervalMs:k?.maxIntervalMs??Bt.backoffMaxIntervalMs,...X}})};return(0,s.jsxs)("div",{className:"wfc-error-editor",children:[(0,s.jsx)("div",{className:"wfc-error-title",children:t("inspector.errorHandling")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.retryHint")}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:x,onChange:X=>{let fe=X.target.checked;pr(fe?{enabled:!0,maxRetries:c?.maxRetries??Bt.maxRetries,retryIntervalMs:c?.retryIntervalMs??Bt.retryIntervalMs,...k?{exponentialBackoff:k}:{}}:{enabled:!1})}}),(0,s.jsx)("span",{children:t("inspector.retryOnFailure")})]}),x&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("div",{className:"wfc-error-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.retryMax")}),(0,s.jsx)("input",{type:"number",min:1,max:10,step:1,value:c?.maxRetries??Bt.maxRetries,onChange:X=>pr({maxRetries:ba(X.target.value,1,10,c?.maxRetries??Bt.maxRetries)})})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.retryInterval")}),(0,s.jsx)("input",{type:"number",min:100,max:5e3,step:100,value:c?.retryIntervalMs??Bt.retryIntervalMs,onChange:X=>pr({retryIntervalMs:ba(X.target.value,100,5e3,c?.retryIntervalMs??Bt.retryIntervalMs)})})]})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:k?.enabled===!0,onChange:X=>G({enabled:X.target.checked})}),(0,s.jsx)("span",{children:t("inspector.retryBackoff")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.retryBackoffHint")}),k?.enabled===!0&&(0,s.jsxs)("div",{className:"wfc-error-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.retryMultiplier")}),(0,s.jsx)("input",{type:"number",min:1,max:10,step:.1,value:k.multiplier,onChange:X=>G({multiplier:mh(X.target.value,1,10,k.multiplier)})})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.retryMaxInterval")}),(0,s.jsx)("input",{type:"number",min:100,max:6e5,step:100,value:k.maxIntervalMs,onChange:X=>G({maxIntervalMs:ba(X.target.value,100,6e5,k.maxIntervalMs)})})]})]})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.errorStrategy")}),(0,s.jsxs)("select",{value:S,onChange:X=>Qh(X.target.value),children:[(0,s.jsx)("option",{value:"none",children:t("inspector.errorStrategyNone")}),(0,s.jsx)("option",{value:"default-value",children:t("inspector.errorStrategyDefault")}),(0,s.jsx)("option",{value:"fail-branch",children:t("inspector.errorStrategyFailBranch")})]})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.errorHandlingHint")}),S==="fail-branch"&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.failBranchHint")}),S==="default-value"&&(0,s.jsxs)("div",{className:"wfc-error-defaults",children:[(0,s.jsx)("div",{className:"wfc-error-subtitle",children:t("inspector.defaultValues")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.defaultValuesHint")}),C.map((X,fe)=>(0,s.jsxs)("div",{className:"wfc-error-default-row",children:[T.kind==="code"?(0,s.jsx)("input",{value:X.key,placeholder:t("inspector.defaultValueKeyPlaceholder"),"aria-label":t("inspector.defaultValueKey"),onChange:se=>F(fe,{key:se.target.value.slice(0,80)})}):(0,s.jsx)("span",{className:"wfc-error-default-key",children:X.key}),T.kind==="code"?(0,s.jsx)("select",{value:X.type,"aria-label":t("inspector.defaultValueType"),onChange:se=>F(fe,{type:se.target.value}),children:MS.map(se=>(0,s.jsx)("option",{value:se,children:se},se))}):(0,s.jsx)("span",{className:"wfc-error-default-type",children:X.type}),(0,s.jsx)("input",{value:X.value,"aria-label":`${t("inspector.defaultValueValue")} ${X.key}`,onChange:se=>F(fe,{value:se.target.value.slice(0,2e4)})}),T.kind==="code"&&(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-error-default-remove",onClick:()=>$(C.filter((se,he)=>he!==fe)),children:t("inspector.defaultValueRemove")})]},`${X.key}-${fe}`)),T.kind==="code"&&(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>$([...C,{key:"",type:"string",value:""}]),children:t("inspector.defaultValueAdd")})}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.defaultValueErrorsHint")})]})]})},tg=()=>{if(!_a)return null;let c=Jo!==null&&g.some(C=>C.id===Jo)?Jo:g[0]?.id??null,x=c!==null?g.find(C=>C.id===c)??null:null,k=x&&x.value.provider&&x.value.model?`${x.value.provider}\0${x.value.model}`:"",S=new Map;for(let C of Z){let $=S.get(C.provider)??[];$.push(C),S.set(C.provider,$)}let O=x?Z.some(C=>C.provider===x.value.provider&&C.model===x.value.model):!1;return(0,s.jsx)("div",{className:"wfc-monitor-backdrop wfc-env-backdrop",role:"presentation",onClick:du,children:(0,s.jsxs)("div",{className:"wfc-monitor wfc-env-modal",role:"dialog","aria-modal":"true","aria-label":t("env.title"),onClick:C=>C.stopPropagation(),children:[(0,s.jsxs)("div",{className:"wfc-monitor-head",children:[(0,s.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,s.jsx)("strong",{children:t("env.title")}),(0,s.jsx)("span",{children:t("env.subtitle")})]}),(0,s.jsx)("span",{className:"wfc-monitor-head-actions",children:(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:du,children:t("env.close")})})]}),(0,s.jsxs)("div",{className:"wfc-env-body",children:[(0,s.jsxs)("aside",{className:"wfc-env-list",children:[g.length===0?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("env.empty")}):g.map(C=>(0,s.jsxs)("button",{type:"button",className:`wfc-env-item${c===C.id?" is-active":""}`,onClick:()=>Ln(C.id),children:[(0,s.jsx)("strong",{children:C.name}),(0,s.jsxs)("small",{children:[C.value.provider," / ",C.value.model]})]},C.id)),(0,s.jsx)("button",{type:"button",className:"wfc-btn",onClick:Ph,children:t("env.new")})]}),(0,s.jsx)("div",{className:"wfc-env-form",children:x?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("env.name")}),(0,s.jsx)("input",{value:x.name,onChange:C=>Lh(x.id,C.target.value),placeholder:t("env.namePlaceholder"),spellCheck:!1}),(0,s.jsx)("small",{children:t("env.nameHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("env.model")}),(0,s.jsxs)("select",{value:k,onChange:C=>{let $=C.target.value;if($==="")return;let[F,...G]=$.split("\0");pu(x.id,X=>({...X,provider:F,model:G.join("\0")}))},children:[k===""&&(0,s.jsx)("option",{value:"",children:t("env.modelPlaceholder")}),x.value.provider&&x.value.model&&!O&&(0,s.jsxs)("option",{value:k,children:[x.value.provider," / ",x.value.model]}),Array.from(S.entries()).map(([C,$])=>(0,s.jsx)("optgroup",{label:C,children:$.map(F=>(0,s.jsx)("option",{value:`${F.provider}\0${F.model}`,children:F.name&&F.name!==F.model?`${F.name} (${F.model})`:F.model},`${F.provider}\0${F.model}`))},C))]}),k===""&&(0,s.jsx)("small",{className:"wfc-schema-error",children:t("env.modelMissing")})]}),(0,s.jsxs)("div",{className:"wfc-error-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("env.temperature")}),(0,s.jsx)("input",{type:"number",min:0,max:2,step:.1,value:x.value.completionParams?.temperature??"",onChange:C=>{let $=C.target.value;Oa(x.id,{temperature:$===""?void 0:mh($,0,2,x.value.completionParams?.temperature??0)})},placeholder:"\u2014"})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("env.maxTokens")}),(0,s.jsx)("input",{type:"number",min:1,step:1,value:x.value.completionParams?.maxTokens??"",onChange:C=>{let $=C.target.value;Oa(x.id,{maxTokens:$===""?void 0:ba($,1,1e6,x.value.completionParams?.maxTokens??1)})},placeholder:"\u2014"})]})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("env.reasoningEffort")}),(0,s.jsx)("input",{value:x.value.completionParams?.reasoningEffort??"",onChange:C=>{let $=C.target.value;Oa(x.id,{reasoningEffort:$.trim()===""?void 0:$.slice(0,100)})},placeholder:"off / low / high / max",spellCheck:!1})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("env.completionHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("env.description")}),(0,s.jsx)("input",{value:x.description??"",onChange:C=>Dh(x.id,{description:C.target.value.slice(0,500)}),maxLength:500})]}),(0,s.jsxs)("div",{className:"wfc-env-danger-row",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("env.deleteHint")}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-danger",onClick:()=>$h(x.id),children:t("env.delete")})]})]}):(0,s.jsx)("div",{className:"wfc-run-empty",children:t("env.empty")})})]})]})})},fr=(0,L.useCallback)(c=>{b!==null&&(f(x=>x.map(k=>{if(k.id!==b)return k;let S=k.data;return{...k,data:{...k.data,conditions:c([...S.conditions??[]])}}})),Te())},[Te,b,f]),Ti=(0,L.useCallback)(c=>{b!==null&&(f(x=>x.map(k=>{if(k.id!==b)return k;let S=k.data;return{...k,data:{...k.data,assignments:c([...S.assignments??[]])}}})),Te())},[Te,b,f]),Ii=(0,L.useCallback)(c=>{b!==null&&(f(x=>x.map(k=>{if(k.id!==b)return k;let S=k.data;return{...k,data:{...k.data,headers:c([...S.headers??[]])}}})),Te())},[Te,b,f]),mr=(0,L.useCallback)((c,x)=>{let k=new Set(c);for(let S of d)S.containerId&&k.has(String(S.containerId))&&k.add(String(S.id));k.size!==0&&(f(S=>S.filter(O=>!k.has(String(O.id))).map(O=>{let C=O.data;if(C.kind!=="iteration"&&C.kind!=="loop")return O;let $=(C.bodyOrder??[]).filter(G=>!k.has(G));if(C.kind==="loop")return{...O,data:{...C,bodyOrder:$}};let F=C.outputNodeId??"";return(k.has(F)||!$.includes(F))&&(F=$[$.length-1]??""),{...O,data:{...C,bodyOrder:$,outputNodeId:F}}})),h(S=>S.filter(O=>!k.has(String(O.source))&&!k.has(String(O.target)))),E(S=>S!==null&&k.has(S)?x??null:S),Te())},[Te,d,h,f]),ng=(0,L.useCallback)(()=>{b!==null&&mr([b],Le?.containerId??null)},[mr,b,Le]),fu=(0,L.useCallback)((c,x)=>{let k=d.find(X=>X.id===c),S=k?k.data:null;if(!k||!S||S.kind!=="iteration"&&S.kind!=="loop"||!(S.kind==="loop"?qc:ga).includes(x))return;let C=new Set;for(let X of d){let fe=X.data;for(let se of fe.outputs??[])C.add(se.name)}let $=hn("output",C,"output"),G={...bh(x,{x:0,y:0},{start:t("palette.start"),triggerSchedule:t("palette.triggerSchedule"),triggerIntegration:t("palette.triggerIntegration"),llm:t("palette.llm"),end:t("palette.end"),answer:t("palette.answer"),template:t("palette.template"),ifElse:t("palette.ifElse"),assigner:t("palette.assigner"),code:t("palette.code"),http:t("palette.http"),agent:t("palette.agent"),tool:t("palette.tool"),iteration:t("palette.iteration"),loop:t("palette.loop"),loopEnd:t("palette.loopEnd"),humanInput:t("palette.humanInput"),classifier:t("palette.questionClassifier"),extractor:t("palette.parameterExtractor"),aggregator:t("palette.aggregator"),documentExtractor:t("palette.documentExtractor"),listOperator:t("palette.listOperator"),classLabel:t("inspector.classifierDefaultLabel"),knowledge:t("palette.knowledge"),input:t("run.defaultInput")},$),containerId:c};f(X=>[...X.map(fe=>{if(fe.id!==c)return fe;let se=fe.data;if(se.kind!=="iteration"&&se.kind!=="loop")return fe;let he=se.bodyOrder??[],ee={...se,bodyOrder:[...he,G.id]};if(se.kind==="iteration"){let ue=se.outputNodeId??"";ee.outputNodeId=ue!==""&&he.includes(ue)?ue:G.id}return{...fe,data:ee}}),G]),Te()},[Te,d,f,t]),Ai=(0,L.useCallback)((c,x,k)=>{f(S=>S.map(O=>{if(O.id!==c)return O;let C=O.data;if(C.kind!=="iteration"&&C.kind!=="loop")return O;let $=[...C.bodyOrder??[]],F=$.indexOf(x),G=F+k;if(F<0||G<0||G>=$.length)return O;let[X]=$.splice(F,1);return $.splice(G,0,X),{...O,data:{...C,bodyOrder:$}}})),Te()},[Te,f]),mu=(0,L.useCallback)((c,x)=>{mr([x],c)},[mr]),uo=(0,L.useCallback)(()=>({version:"0.2.0",kind:"app",app:{mode:"workflow",name:o.trim()||"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:d.map(c=>({id:String(c.id),type:c.data.kind,position:{x:c.position?.x??0,y:c.position?.y??0},data:{...c.data},...c.containerId?{containerId:String(c.containerId)}:{}})),edges:p.map(c=>({id:String(c.id),source:String(c.source),target:String(c.target),sourceHandle:typeof c.sourceHandle=="string"?c.sourceHandle:null,targetHandle:typeof c.targetHandle=="string"?c.targetHandle:null}))},environmentVariables:JSON.parse(JSON.stringify(g??[]))}}),[p,g,o,d]),_e=(0,L.useCallback)(c=>c instanceof Xe?c.code?`${c.message}\uFF08${c.code}\uFF09`:c.message:c instanceof Error?c.message:String(c),[]),og=(0,L.useCallback)(async()=>{if(_===null){A("save"),ae(null);try{let c=await Ve("save",{workflow:uo(),id:l},6e4);ne(c.savedAt),a(c.apps),u(c.id),D(!1),Pe(t("status.saved"))}catch(c){ae(_e(c))}finally{A(null)}}},[_,l,_e,t,uo]),po=(0,L.useCallback)(c=>{Ne(c),De({...c.defaults??{}}),ct(x=>({...x,[c.nodeId]:"waiting"})),Pe(t("run.awaitingHuman"))},[t]),fo=(0,L.useCallback)(async()=>{try{let x=(await Ve("human-pending",{id:l},3e4)).pauses??[];pt(x.length),x.length>0?po(x[0]):(Ne(null),De({}))}catch{}},[l,po]),rg=(0,L.useCallback)(async()=>{if(_===null&&!(P&&!window.confirm(t("run.confirmReload")))){A("load"),ae(null),Pe(t("status.loading"));try{let c=await Ve("bootstrap",{},6e4);rt(c.workflow),c.apps&&a(c.apps),(c.activeId??c.appId)&&u(c.activeId??c.appId??"default"),ne(c.savedAt),te(c.model),I(c.models??[]),H(c.tools??[]),we(c.warning??null),D(!1),Pe(""),fo()}catch(c){ae(_e(c)),Pe("")}finally{A(null)}}},[rt,_,P,_e,fo,t]),mo=(0,L.useCallback)(async()=>{try{let x=(await Ve("run-history",{id:l,limit:20},3e4)).runs??[];ot(x),x.length===0&&Qe(!1)}catch{}},[l]);(0,L.useEffect)(()=>{if(!v)return;let c=!0;return Ve("run-history",{id:l,limit:20},3e4).then(x=>{if(!c)return;let k=x.runs??[];ot(k),k.length===0&&Qe(!1)}).catch(()=>{c&&ot([])}),()=>{c=!1}},[l,v]),(0,L.useEffect)(()=>{v&&fo()},[l,v,fo]),(0,L.useEffect)(()=>{ke.current=b,ie(""),de(null),le(!1)},[b]),(0,L.useEffect)(()=>()=>{Hn.current?.abort()},[]);let yn=(0,L.useCallback)(async(c,x,k)=>{if(_!==null)return;let S=k!==void 0,O=new AbortController;Hn.current=O,A("run"),ae(null),S?(wn(null),ft(!0)):(xe(null),ce(null),ct({}),wn(c??null),Ne(null),De({})),Qe(!1),gn(null);let C=c?.kind==="single"?"Single":"To";Pe(S?t("status.resumingHuman"):c?`${t(`status.running${C}`)}\u300C${c.title}\u300D`:t("status.running"));try{let $=uo(),F=$.workflow.graph.nodes.find(se=>se.type==="start"),G={result:null,pause:null},X=k?"human-resume-stream":"run-stream",fe=k?{pauseId:k.pauseId,actionId:k.actionId,values:k.values}:{workflow:$,id:l,input:x??F?.data.input??"",...c?c.kind==="single"?{onlyNodeId:c.nodeId}:{stopAtNodeId:c.nodeId}:{}};if(await FS(X,fe,se=>{if(se.type==="run-start")S?ce(he=>he??{startedAt:se.at,nodes:[],tokens:{},reasoning:{},retries:{}}):(ce({startedAt:se.at,nodes:[],tokens:{},reasoning:{},retries:{}}),ct({}));else if(se.type==="node-start")ct(he=>({...he,[se.nodeId]:"running"})),ce(he=>{let ee=he??{startedAt:Date.now(),nodes:[],tokens:{},reasoning:{},retries:{}};return{...ee,nodes:[...ee.nodes,{nodeId:se.nodeId,nodeType:se.nodeType,title:se.title,index:se.index,status:"running"}]}});else if(se.type==="node-token")ce(he=>he&&{...he,tokens:{...he.tokens,[se.nodeId]:(he.tokens[se.nodeId]??"")+se.delta}});else if(se.type==="node-reasoning")ce(he=>he&&{...he,reasoning:{...he.reasoning,[se.nodeId]:(he.reasoning[se.nodeId]??"")+se.delta}});else if(se.type==="node-retry")ct(he=>({...he,[se.nodeId]:"running"})),ce(he=>he&&{...he,tokens:{...he.tokens,[se.nodeId]:""},reasoning:{...he.reasoning,[se.nodeId]:""},retries:{...he.retries??{},[se.nodeId]:{attempt:se.attempt,maxRetries:se.maxRetries,message:se.error.message}}});else if(se.type==="node-end"){let he=se.step.fallback==="fail-branch";ct(ee=>({...ee,[se.nodeId]:he?"error":"done"})),ce(ee=>{if(!ee)return ee;let ue={...ee.tokens};return se.step.fallback==="fail-branch"?ue[se.nodeId]="":se.step.fallback==="default-value"&&(ue[se.nodeId]=se.step.output),{...ee,...se.step.fallback?{reasoning:{...ee.reasoning,[se.nodeId]:""}}:{},tokens:ue,nodes:ee.nodes.map(M=>M.nodeId===se.nodeId?{...M,status:he?"error":"done"}:M)}})}else se.type==="run-paused"?(G.pause=se.pause,po(se.pause),ce(he=>he&&{...he,nodes:he.nodes.map(ee=>ee.nodeId===se.pause.nodeId?{...ee,status:"waiting"}:ee)})):se.type==="run-end"&&(G.result=se.result,ct(he=>{let ee={...he};for(let ue of Object.keys(ee))ee[ue]==="running"&&(ee[ue]="done");return ee}),xe(se.result),Ne(null),De({}))},6e5,O.signal),G.pause)Pe(t("run.awaitingHuman"));else{if(!G.result)throw new Xe("\u8FD0\u884C\u6D41\u610F\u5916\u7ED3\u675F\uFF08\u672A\u6536\u5230 run-end\uFF09","STREAM_INCOMPLETE");Pe(c?`${t(`status.ran${C}`)}\u300C${c.title}\u300D`:t("status.done")),Ne(null),De({}),ce(null)}}catch($){if(ae(O.signal.aborted?t("run.cancelled"):_e($)),Pe(""),ce(null),k)try{((await Ve("human-pending",{id:l},3e4)).pauses??[]).some(X=>X.pauseId===k.pauseId)||(Ne(null),De({}))}catch{}ct(F=>{let G={...F};for(let X of Object.keys(G))G[X]==="running"&&(G[X]="error");return G})}finally{Hn.current===O&&(Hn.current=null),A(null),ft(!1),c||(O.signal.aborted?window.setTimeout(()=>{mo()},800):mo())}},[_,l,_e,mo,po,t,uo]),ig=(0,L.useCallback)(()=>{yn()},[yn]),sg=(0,L.useCallback)(c=>{if(!ve||_!==null||Ye)return;if(ve.actions.length===0){ae(t("run.humanNoActions"));return}let x={};for(let k of ve.inputs){let S=Ie[k.name]??"";if(k.type==="select"&&S===""){ae(`${t("run.humanFieldInvalid")}\uFF1A${k.name}`);return}x[k.name]=S}ae(null),yn(void 0,void 0,{pauseId:ve.pauseId,actionId:c,values:x})},[_,yn,ve,Ye,Ie,t]),ag=(0,L.useCallback)(async()=>{if(!(!ve||_!==null||Ye)){ft(!0),ae(null);try{await Ve("human-cancel",{pauseId:ve.pauseId},3e4),Ne(null),De({}),ce(null),ct({}),pt(0),Pe(t("run.humanCancelled")),fo()}catch(c){ae(_e(c))}finally{ft(!1)}}},[_,_e,ve,Ye,fo,t]),lg=(0,L.useCallback)(async()=>{if(!(!b||!T||T.kind!=="trigger-integration"||_!==null||jt)){Ut(!0),ae(null),Pe(t("status.integrationTesting")),Qe(!1),gn(null),wn(null),ct({}),xe(null),ce(null),Ne(null),De({});try{let c=await Ve("integration-event",{id:l,nodeId:b,eventName:T.integrationEventName?.trim()||void 0,payload:Hc(T.integrationOutputSchema,T.integrationEventParameters)},6e5);c.result.paused?(po(c.result.paused),xe(null),ce(null)):(xe(c.result),ce(null),Ne(null),De({}),Pe(t("run.integrationFired")),mo())}catch(c){ae(_e(c)),Pe("")}finally{Ut(!1)}}},[_,l,_e,jt,mo,T,b,po,t]),cg=(0,L.useCallback)(()=>{!Le||!T||_!==null||yn({nodeId:Le.id,title:T.title||Le.id,kind:"to"})},[_,yn,T,Le]),ug=(0,L.useCallback)(()=>{if(!Le||!T||_!==null)return;let c=d.find(k=>k.data.kind==="start"),x=c?c.data:null;li(x?.input??""),ro(!0)},[_,d,T,Le]),hu=(0,L.useCallback)(()=>ro(!1),[]),dg=(0,L.useCallback)(()=>{!Le||!T||(ro(!1),yn({nodeId:Le.id,title:T.title||Le.id,kind:"single"},Go))},[yn,T,Le,Go]);(0,L.useEffect)(()=>{if(!Yo)return;let c=x=>{x.key==="Escape"&&ro(!1)};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[Yo]);let gu=(0,L.useCallback)(()=>{Hn.current?.abort()},[]),Pa=(0,L.useCallback)(async()=>{di(!0),fi(null);try{let c=await Ve("monitor",{limit:20},3e4);Ca(c)}catch(c){fi(_e(c))}finally{di(!1)}},[_e]),pg=(0,L.useCallback)(()=>{Zo(!0),Pa()},[Pa]),wu=(0,L.useCallback)(()=>{Zo(!1)},[]);(0,L.useEffect)(()=>{if(!Xo)return;let c=x=>{x.key==="Escape"&&Zo(!1)};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[Xo]);let Oi=(0,L.useCallback)(async c=>{ao(!0),Fe(null);try{let x=await Ve("knowledge-get",{id:c},3e4);so(x.base)}catch(x){Fe(_e(x)),so(null)}finally{ao(!1)}},[_e]),It=(0,L.useCallback)(async c=>{tr(!0),Fe(null);try{let k=(await Ve("knowledge-list",{},3e4)).bases??[];Ta(k),Si(k);let S=c&&k.some(O=>O.id===c)?c:k[0]?.id??null;hi(S),Rn(null),S?await Oi(S):(so(null),ao(!1))}catch(x){Fe(_e(x))}finally{tr(!1)}},[_e,Oi]);(0,L.useEffect)(()=>{if(!v||!b||T?.kind!=="knowledge-retrieval")return;let c=!0;return Ve("knowledge-list",{},3e4).then(x=>{c&&Si(x.bases??[])}).catch(()=>{}),()=>{c=!1}},[v,b,T?.kind]);let bu=(0,L.useCallback)(()=>{er(!0),Fe(null),Rn(null),It()},[It]),yu=(0,L.useCallback)(()=>er(!1),[]),fg=(0,L.useCallback)(c=>{hi(c),Rn(null),Fe(null),Oi(c)},[Oi]);(0,L.useEffect)(()=>{if(!Qo)return;let c=x=>{x.key==="Escape"&&er(!1)};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[Qo]);let mg=(0,L.useCallback)(async()=>{if(Je)return;let c=nr.trim();if(c===""){Fe(t("kb.nameRequired"));return}kt("create"),Fe(null);try{let x=await Ve("knowledge-create",{name:c,description:lo.trim()},3e4);yi(""),vi(""),await It(x.base.id)}catch(x){Fe(_e(x))}finally{kt(null)}},[_e,Je,lo,nr,It,t]),hg=(0,L.useCallback)(async()=>{if(!(!Re||Je)&&window.confirm(t("kb.kbDeleteConfirm"))){kt("delete-kb"),Fe(null);try{await Ve("knowledge-delete",{id:Re.id},3e4),so(null),Rn(null),await It()}catch(c){Fe(_e(c))}finally{kt(null)}}},[_e,Je,Re,It,t]),gg=(0,L.useCallback)(async()=>{if(!Re||Je)return;let c=ir.trim();if(c===""){Fe(t("kb.textRequired"));return}kt("add-doc"),Fe(null);try{await Ve("knowledge-add-doc",{kbId:Re.id,title:or.trim(),text:c},6e4),rr(""),sr(""),await It(Re.id)}catch(x){Fe(_e(x))}finally{kt(null)}},[_e,Je,Re,ir,or,It,t]),wg=(0,L.useCallback)(async c=>{let x=c.target.files?.[0];if(c.target.value="",!!x){Fe(null);try{let k=await x.text();if(k.trim()===""){Fe(t("kb.fileEmpty"));return}if(k.length>3e5){Fe(t("kb.fileTooLarge"));return}rr(S=>S.trim()!==""?S:x.name.replace(/\.[^.]+$/,"").slice(0,120)),sr(k)}catch{Fe(t("kb.fileReadFailed"))}}},[t]),bg=(0,L.useCallback)(async c=>{if(!(!Re||Je)&&window.confirm(t("kb.docDeleteConfirm"))){kt("delete-doc"),Fe(null);try{await Ve("knowledge-delete-doc",{kbId:Re.id,docId:c},3e4),await It(Re.id)}catch(x){Fe(_e(x))}finally{kt(null)}}},[_e,Je,Re,It,t]),yg=(0,L.useCallback)(async()=>{if(!Re||Je)return;let c=ar.trim();if(c===""){Fe(t("kb.queryRequired"));return}kt("query"),Fe(null);try{let x=Math.min(10,Math.max(1,Math.round(Number(lr)||3))),k=await Ve("knowledge-query",{kbId:Re.id,query:c,topK:x},6e4);Rn(k.result)}catch(x){Fe(_e(x))}finally{kt(null)}},[_e,Je,Re,ar,lr,t]);(0,L.useEffect)(()=>{qt&&Ni.current?.scrollIntoView({block:"nearest",behavior:"smooth"})},[qt]);let vg=(0,L.useCallback)(c=>{if(Qe(!1),ce(null),wn(null),ct({}),gn(c.id),Pe(`${t("run.historyView")} \xB7 ${ya(c.startedAt)}`),c.status==="success"&&c.result)xe(c.result),ae(null);else{xe(null);let x=c.error?.message??t("run.historyFailed");ae(c.error?.code?`${x}\uFF08${c.error.code}\uFF09`:x)}},[t]),xg=(0,L.useCallback)(async()=>{if(!Tt&&window.confirm(t("run.clearHistoryConfirm"))){oo(!0);try{let c=await Ve("run-history",{id:l,limit:20,clear:!0},3e4);ot(c.runs??[]),Qe(!1),gn(null)}catch(c){ae(_e(c))}finally{oo(!1)}}},[l,_e,Tt,t]),kg=(0,L.useCallback)(async c=>{let x=c.target.value;if(!(x===l||_!==null)&&!(P&&!window.confirm(t("toolbar.switchConfirm")))){A("load"),ae(null),Pe(t("status.loading"));try{let k=await Ve("bootstrap",{id:x},6e4);rt(k.workflow),a(k.apps??i),u(k.activeId??x),ne(k.savedAt),te(k.model),I(k.models??[]),H(k.tools??[]),we(k.warning??null),D(!1),Pe("")}catch(k){ae(_e(k)),Pe("")}finally{A(null)}}},[i,rt,_,l,P,_e,t]),Sg=(0,L.useCallback)(async()=>{if(_===null&&!(P&&!window.confirm(t("toolbar.switchConfirm")))){A("load"),ae(null);try{let c=await Ve("create",{name:t("toolbar.untitled")},6e4);rt(c.workflow),a(c.apps),u(c.id),ne(c.savedAt),we(null),D(!1),Pe("")}catch(c){ae(_e(c))}finally{A(null)}}},[rt,_,P,_e,t]),Ng=(0,L.useCallback)(async()=>{if(_===null&&!(P&&!window.confirm(t("toolbar.duplicateConfirm")))){A("load"),ae(null);try{let c=await Ve("duplicate",{id:l},6e4);rt(c.workflow),a(c.apps),u(c.id),ne(c.savedAt),we(null),D(!1),Pe("")}catch(c){ae(_e(c))}finally{A(null)}}},[rt,_,l,P,_e,t]),Eg=(0,L.useCallback)(async()=>{if(_===null&&window.confirm(t("toolbar.deleteConfirm"))){A("load"),ae(null);try{let c=await Ve("delete",{id:l},6e4);rt(c.workflow),a(c.apps),u(c.activeId),ne(c.savedAt),we(c.warning??null),D(!1),Pe("")}catch(c){ae(_e(c))}finally{A(null)}}},[rt,_,l,_e,t]),_g=(0,L.useCallback)(async c=>{let x=c.target.files?.[0];if(c.target.value="",!(!x||_!==null)&&!(P&&!window.confirm(t("toolbar.importConfirm")))){A("load"),ae(null);try{let k=await x.text(),S;try{S=ml(k)}catch(C){throw new Error(`DSL \u6587\u4EF6\u4E0D\u662F\u5408\u6CD5 YAML/JSON\uFF1A${C instanceof Error?C.message:String(C)}`)}let O=await Ve("import-dsl",{dsl:S},6e4);rt(O.workflow),a(C=>C.map($=>$.id===l?{...$,name:O.workflow.app.name}:$)),we(O.warnings&&O.warnings.length>0?O.warnings.join("\uFF1B"):null),D(!0),Pe(t("toolbar.imported"))}catch(k){ae(_e(k)),Pe("")}finally{A(null)}}},[rt,_,l,P,_e,t]),Cg=(0,L.useCallback)(async()=>{if(_===null){A("save"),ae(null);try{let c=await Ve("export-dsl",{workflow:uo(),saveToFile:!0},6e4);we(c.warnings&&c.warnings.length>0?c.warnings.join("\uFF1B"):null),Pe(c.path?`${t("toolbar.exported")} \u2192 ${c.path}`:t("toolbar.exported"))}catch(c){ae(_e(c)),Pe("")}finally{A(null)}}},[_,_e,t,uo]);(0,L.useEffect)(()=>{if(!v)return;let c=Sa(o,d,p,g),x=Kt.current;if(!(x.current&&Ko(c)===Ko(x.current)))return tt.current!==null&&window.clearTimeout(tt.current),tt.current=window.setTimeout(()=>{tt.current=null;let k=Sa(o,d,p,g),S=Kt.current;if(!S.current){S.current=k,Vn(O=>O+1);return}Ko(k)!==Ko(S.current)&&(S.past=[...S.past.slice(-49),S.current],S.future=[],S.current=k,Vn(O=>O+1))},350),()=>{tt.current!==null&&(window.clearTimeout(tt.current),tt.current=null)}},[g,o,d,p,v]);let Mi=(0,L.useCallback)(()=>{tt.current!==null&&(window.clearTimeout(tt.current),tt.current=null);let c=Sa(o,d,p,g),x=Kt.current;if(!x.current){x.current=c;return}Ko(c)!==Ko(x.current)&&(x.past=[...x.past.slice(-49),x.current],x.future=[],x.current=c)},[g,o,d,p]),Di=(0,L.useCallback)(c=>{r(c.name),f(c.nodes.map(x=>({id:x.id,type:x.type,position:{x:x.position.x,y:x.position.y},data:JSON.parse(JSON.stringify(x.data??{})),...x.containerId?{containerId:x.containerId}:{}}))),h(c.edges.map(x=>{let k=ka(x.sourceHandle);return{...x,...k?{style:k}:{}}})),w(JSON.parse(JSON.stringify(c.environmentVariables??[]))),E(null),D(!0),ae(null)},[h,f]),$a=(0,L.useCallback)(()=>{if(_!==null)return;Mi();let c=Kt.current;if(c.past.length===0)return;let x=c.past[c.past.length-1];c.past=c.past.slice(0,-1),c.current&&(c.future=[c.current,...c.future].slice(0,50)),c.current=x,Di(x),Vn(k=>k+1)},[Di,_,Mi]),La=(0,L.useCallback)(()=>{if(_!==null)return;Mi();let c=Kt.current;if(c.future.length===0)return;let x=c.future[0];c.future=c.future.slice(1),c.current&&(c.past=[...c.past.slice(-49),c.current]),c.current=x,Di(x),Vn(k=>k+1)},[Di,_,Mi]);(0,L.useEffect)(()=>{let c=x=>{if(!v||_!==null)return;let k=x.target,S=k?.tagName?.toLowerCase();if(S==="input"||S==="textarea"||S==="select"||k?.isContentEditable===!0||!(x.ctrlKey||x.metaKey))return;let O=x.key.toLowerCase();O==="z"&&!x.shiftKey?(x.preventDefault(),$a()):(O==="z"&&x.shiftKey||O==="y")&&(x.preventDefault(),La())};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[_,v,La,$a]);let Tg=()=>{if(!ve)return null;let c=ve.formContent.replace(/\{\{\s*#\s*\$output\.([A-Za-z_][A-Za-z0-9_]{0,29})\s*#\s*\}\}/g,(S,O)=>`\u3014${O}\u3015`),x=ve.expiresAt;try{x=new Date(ve.expiresAt).toLocaleString()}catch{}let k=_!==null||Ye;return(0,s.jsxs)("section",{className:"wfc-human-form","aria-label":t("run.humanTitle"),children:[(0,s.jsxs)("div",{className:"wfc-human-form-head",children:[(0,s.jsxs)("div",{className:"wfc-human-form-titles",children:[(0,s.jsxs)("strong",{children:[t("run.humanTitle")," \xB7 ",ve.nodeTitle]}),(0,s.jsxs)("span",{className:"wfc-human-form-meta",children:[t("run.humanExpires")," ",x,xt>1?` \xB7 ${t("run.humanPending")} ${xt}`:""]})]}),(0,s.jsx)("span",{className:"wfc-human-form-snapshot",children:t("run.humanSnapshot")})]}),(0,s.jsx)("p",{className:"wfc-human-form-hint",children:t("run.humanHint")}),c.trim()!==""&&(0,s.jsx)("pre",{className:"wfc-human-form-content",children:c}),ve.inputs.length===0?(0,s.jsx)("div",{className:"wfc-human-form-empty",children:t("run.humanNoFields")}):(0,s.jsx)("div",{className:"wfc-human-form-fields",children:ve.inputs.map(S=>(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:S.name}),S.type==="paragraph"&&(0,s.jsx)("textarea",{rows:2,value:Ie[S.name]??"",onChange:O=>De(C=>({...C,[S.name]:O.target.value})),disabled:Ye}),S.type==="select"&&(0,s.jsxs)("select",{value:Ie[S.name]??"",onChange:O=>De(C=>({...C,[S.name]:O.target.value})),disabled:Ye,children:[(0,s.jsx)("option",{value:"",children:t("run.humanSelectPlaceholder")}),(S.options??[]).map(O=>(0,s.jsx)("option",{value:O,children:O},O))]}),S.type==="file"&&(0,s.jsx)("input",{value:Ie[S.name]??"",onChange:O=>De(C=>({...C,[S.name]:O.target.value})),placeholder:t("run.humanFilePlaceholder"),disabled:Ye,spellCheck:!1}),S.type==="file-list"&&(0,s.jsx)("textarea",{rows:2,value:Ie[S.name]??"",onChange:O=>De(C=>({...C,[S.name]:O.target.value})),placeholder:t("run.humanFileListPlaceholder"),disabled:Ye,spellCheck:!1})]},S.name))}),(0,s.jsxs)("div",{className:"wfc-human-form-actions",children:[ve.actions.length===0&&(0,s.jsx)("span",{className:"wfc-human-form-noaction",children:t("run.humanNoActions")}),ve.actions.map(S=>(0,s.jsx)("button",{type:"button",className:`wfc-btn wfc-human-action is-${S.buttonStyle??"default"}`,onClick:()=>sg(S.id),disabled:k,children:S.title},S.id)),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>{ag()},disabled:k,children:t("run.humanCancel")})]})]})},vu=V?`${t("toolbar.saved")} ${(()=>{try{return new Date(V).toLocaleTimeString()}catch{return""}})()}`:"",Ig=[{key:"trigger",title:t("palette.section.trigger"),items:[{kind:"trigger-schedule",label:t("palette.triggerSchedule"),desc:t("palette.triggerScheduleDesc"),glyph:"SCHED"},{kind:"trigger-integration",label:t("palette.triggerIntegration"),desc:t("palette.triggerIntegrationDesc"),glyph:"INTEG"}]},{key:"basic",title:t("palette.section.basic"),items:[{kind:"start",label:t("palette.start"),desc:t("palette.startDesc"),glyph:"\u25B6"},{kind:"end",label:t("palette.end"),desc:t("palette.endDesc"),glyph:"\u25A0"},{kind:"answer",label:t("palette.answer"),desc:t("palette.answerDesc"),glyph:"ANS"}]},{key:"model",title:t("palette.section.model"),items:[{kind:"llm",label:t("palette.llm"),desc:t("palette.llmDesc"),glyph:"AI"},{kind:"agent",label:t("palette.agent"),desc:t("palette.agentDesc"),glyph:"AG"},{kind:"tool",label:t("palette.tool"),desc:t("palette.toolDesc"),glyph:"TOOL"},{kind:"question-classifier",label:t("palette.questionClassifier"),desc:t("palette.questionClassifierDesc"),glyph:"QC"}]},{key:"logic",title:t("palette.section.logic"),items:[{kind:"template-transform",label:t("palette.template"),desc:t("palette.templateDesc"),glyph:"{ }"},{kind:"if-else",label:t("palette.ifElse"),desc:t("palette.ifElseDesc"),glyph:"IF"},{kind:"iteration",label:t("palette.iteration"),desc:t("palette.iterationDesc"),glyph:"ITER"},{kind:"loop",label:t("palette.loop"),desc:t("palette.loopDesc"),glyph:"LOOP"},{kind:"human-input",label:t("palette.humanInput"),desc:t("palette.humanInputDesc"),glyph:"HUMAN"},{kind:"variable-assigner",label:t("palette.assigner"),desc:t("palette.assignerDesc"),glyph:"VAR"},{kind:"variable-aggregator",label:t("palette.aggregator"),desc:t("palette.aggregatorDesc"),glyph:"AGG"},{kind:"document-extractor",label:t("palette.documentExtractor"),desc:t("palette.documentExtractorDesc"),glyph:"DOC"},{kind:"list-operator",label:t("palette.listOperator"),desc:t("palette.listOperatorDesc"),glyph:"LIST"},{kind:"parameter-extractor",label:t("palette.parameterExtractor"),desc:t("palette.parameterExtractorDesc"),glyph:"PE"}]},{key:"knowledge",title:t("palette.section.knowledge"),items:[{kind:"knowledge-retrieval",label:t("palette.knowledge"),desc:t("palette.knowledgeDesc"),glyph:"KB"}]},{key:"code",title:t("palette.section.code"),items:[{kind:"code",label:t("palette.code"),desc:t("palette.codeDesc"),glyph:"</>"},{kind:"http",label:t("palette.http"),desc:t("palette.httpDesc"),glyph:"HTTP"}]}];return(0,s.jsxs)("div",{className:"workflow-canvas",children:[(0,s.jsxs)("header",{className:"wfc-toolbar",children:[(0,s.jsxs)("div",{className:"wfc-brand",children:[(0,s.jsx)("span",{className:"wfc-brand-mark","aria-hidden":"true",children:"W"}),(0,s.jsx)("span",{children:t("brand")}),(0,s.jsx)("span",{className:"wfc-brand-sub",children:t("brandSub")})]}),(0,s.jsxs)("select",{className:"wfc-app-select",value:l,onChange:kg,disabled:_!==null||i.length===0,"aria-label":t("toolbar.apps"),title:t("toolbar.apps"),children:[i.length===0&&(0,s.jsx)("option",{value:l,children:t("toolbar.loading")}),i.map(c=>(0,s.jsx)("option",{value:c.id,children:c.name},c.id))]}),(0,s.jsx)("input",{className:"wfc-name",value:o,onChange:c=>{r(c.target.value),Te()},placeholder:t("toolbar.untitled"),"aria-label":t("toolbar.untitled"),spellCheck:!1}),(0,s.jsx)("span",{className:"wfc-toolbar-spacer"}),(0,s.jsx)("span",{className:"wfc-status",title:vu||void 0,children:_==="load"?t("toolbar.loading"):P?t("toolbar.dirty"):vu||t("toolbar.default")}),(0,s.jsx)("input",{ref:dr,type:"file",accept:".yml,.yaml,.json",style:{display:"none"},onChange:_g}),(0,s.jsxs)("div",{className:"wfc-history",children:[(0,s.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:$a,disabled:_!==null||!v||Kt.current.past.length===0,title:`${t("toolbar.undo")} (Ctrl+Z)`,"aria-label":t("toolbar.undo"),children:(0,s.jsx)("span",{"aria-hidden":"true",children:"\u21B6"})}),(0,s.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:La,disabled:_!==null||!v||Kt.current.future.length===0,title:`${t("toolbar.redo")} (Ctrl+Shift+Z / Ctrl+Y)`,"aria-label":t("toolbar.redo"),children:(0,s.jsx)("span",{"aria-hidden":"true",children:"\u21B7"})})]}),(0,s.jsxs)("div",{className:"wfc-toolbar-actions",children:[(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>dr.current?.click(),disabled:_!==null||!v,children:t("toolbar.import")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:Cg,disabled:_!==null||!v,children:t("toolbar.export")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:Sg,disabled:_!==null||!v,children:t("toolbar.new")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:Ng,disabled:_!==null||!v,children:t("toolbar.duplicate")}),(0,s.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Eg,disabled:_!==null||!v,children:t("toolbar.delete")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:rg,disabled:_!==null,children:t("toolbar.reload")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:og,disabled:_!==null||!v,children:t("toolbar.save")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:pg,disabled:_!==null||!v,children:t("toolbar.monitor")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:bu,disabled:_!==null||!v,children:t("toolbar.knowledge")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:Aa,disabled:_!==null||!v,title:t("toolbar.modelVarsTitle"),children:t("toolbar.modelVars")}),_==="run"?(0,s.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:gu,children:t("toolbar.stop")}):(0,s.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:ig,disabled:_!==null||!v,children:t("toolbar.run")})]})]}),Ee&&(0,s.jsx)("div",{className:"wfc-banner is-warning",role:"status",children:Ee}),(0,s.jsxs)("div",{className:"wfc-main",children:[(0,s.jsxs)("aside",{className:"wfc-palette","aria-label":t("palette.title"),children:[(0,s.jsx)("div",{className:"wfc-section-title",children:t("palette.title")}),Ig.map(c=>(0,s.jsxs)(L.default.Fragment,{children:[(0,s.jsx)("div",{className:"wfc-section-title wfc-palette-section-title",children:c.title}),c.items.map(x=>(0,s.jsxs)("div",{className:`wfc-palette-item wfc-palette-${x.kind}`,draggable:!0,role:"button",tabIndex:0,onDragStart:k=>{k.dataTransfer.setData(dh,x.kind),k.dataTransfer.effectAllowed="move"},onClick:()=>ru(x.kind),onKeyDown:k=>{(k.key==="Enter"||k.key===" ")&&(k.preventDefault(),ru(x.kind))},title:`${x.desc} \xB7 ${t("palette.clickHint")}`,children:[(0,s.jsx)("span",{className:"wfc-palette-glyph","aria-hidden":"true",children:x.glyph}),(0,s.jsxs)("span",{className:"wfc-palette-text",children:[(0,s.jsx)("strong",{children:x.label}),(0,s.jsx)("small",{children:x.desc})]})]},x.kind))]},c.key)),(0,s.jsx)("p",{className:"wfc-palette-hint",children:t("palette.hint")})]}),(0,s.jsx)("div",{className:"wfc-canvas",onDragOver:Ah,onDrop:Ih,"data-testid":"workflow-canvas-canvas",children:(0,s.jsx)(yh.Provider,{value:Ea,children:(0,s.jsxs)(Cm,{nodes:Oh,edges:p,nodeTypes:Sh,onNodesChange:_h,onEdgesChange:Ch,onConnect:Th,onNodeClick:(c,x)=>E(x.id),onPaneClick:()=>E(null),onNodesDelete:c=>{mr(c.map(x=>String(x.id)),null)},fitView:!0,fitViewOptions:{padding:.25},minZoom:.2,maxZoom:1.8,deleteKeyCode:["Backspace","Delete"],defaultEdgeOptions:{type:"default"},colorMode:"system",children:[(0,s.jsx)(Mm,{color:"var(--dsw-alias-border-l2)",gap:18,size:1}),(0,s.jsx)(Pm,{showInteractive:!1})]})})}),(0,s.jsxs)("aside",{className:"wfc-inspector","aria-label":t("inspector.title"),children:[(0,s.jsx)("div",{className:"wfc-section-title",children:t("inspector.title")}),Le&&T?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("div",{className:"wfc-inspector-head",children:[(0,s.jsx)("span",{className:`wfc-kind-pill wfc-kind-${T.kind}`,children:T.kind.toUpperCase()}),(0,s.jsxs)("span",{className:"wfc-inspector-head-actions",children:[!Le.containerId&&T.kind!=="human-input"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:cg,disabled:_!==null||!v,title:t("inspector.runToHint"),children:["\u25B6 ",t("inspector.runTo")]}),(0,s.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:ug,disabled:_!==null||!v,title:t("inspector.runSingleHint"),children:["\u25B6 ",t("inspector.runSingle")]})]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:ng,children:t("inspector.delete")})]})]}),Le.containerId&&(0,s.jsxs)("div",{className:"wfc-iteration-child-bar",children:[(0,s.jsxs)("button",{className:"wfc-btn",type:"button",onClick:()=>E(Le.containerId??null),children:["\u2190 ",t(bn?.kind==="loop"?"inspector.loopBack":"inspector.iterationBack"),bn?.title?`\u300C${bn.title}\u300D`:""]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t(bn?.kind==="loop"?"inspector.loopChildHint":"inspector.iterationChildHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.titleField")}),(0,s.jsx)("input",{value:T.title,onChange:c=>re({title:c.target.value}),maxLength:200})]}),(0,s.jsxs)("div",{className:"wfc-node-id",children:[t("inspector.nodeId"),": ",(0,s.jsx)("code",{children:Le.id})]}),T.kind==="start"&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.input")}),(0,s.jsx)("textarea",{value:T.input??"",onChange:c=>re({input:c.target.value}),rows:5,placeholder:t("run.defaultInput")})]}),T.kind==="llm"&&(0,s.jsxs)(s.Fragment,{children:[Jh(),Rh(),Da(),Ma(),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.temperature")}),(0,s.jsx)("input",{type:"number",min:0,max:2,step:.1,value:T.temperature??"",onChange:c=>re({temperature:c.target.value===""?void 0:Number(c.target.value)}),disabled:nt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,s.jsx)("input",{value:T.reasoningEffort??"",onChange:c=>re({reasoningEffort:c.target.value===""?void 0:c.target.value}),disabled:nt?.value.completionParams!==void 0,placeholder:"off / low / high / max",spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.maxTokens")}),(0,s.jsx)("input",{type:"number",min:1,step:1,value:T.maxTokens??"",onChange:c=>{let x=c.target.value;if(x===""){re({maxTokens:void 0});return}let k=Number(x);re({maxTokens:Number.isFinite(k)?k:void 0})},disabled:nt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),nt?.value.completionParams!==void 0&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableParamsOverrideHint")}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:T.separateReasoning===!0,onChange:c=>re({separateReasoning:c.target.checked?!0:void 0})}),(0,s.jsx)("span",{children:t("inspector.separateReasoning")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.separateReasoningHint")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.llmParamsHint")}),Zh(),(0,s.jsxs)("div",{className:"wfc-model-note",children:[(0,s.jsx)("span",{children:t("inspector.model")}),(0,s.jsx)("strong",{children:nt?`${nt.value.provider} / ${nt.value.model}`:T.provider&&T.model?`${T.provider} / ${T.model}`:K?`${K.provider} / ${K.model}${K.reasoningEffort?` \xB7 ${K.reasoningEffort}`:""}`:t("inspector.modelNone")}),!nt&&!T.provider&&K&&(0,s.jsx)("small",{children:t("inspector.modelDefault")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),T.kind==="question-classifier"&&Vh(),T.kind==="parameter-extractor"&&Fh(),T.kind==="variable-aggregator"&&zh(),T.kind==="document-extractor"&&Bh(),T.kind==="list-operator"&&jh(),T.kind==="iteration"&&Uh(),T.kind==="loop"&&qh(),T.kind==="human-input"&&Yh(),T.kind==="trigger-schedule"&&Wh(),T.kind==="trigger-integration"&&Kh(),T.kind==="loop-end"&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.loopEndHint")}),T.kind==="template-transform"&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.template")}),(0,s.jsx)("textarea",{value:T.template??"",onChange:c=>re({template:c.target.value}),rows:8,placeholder:"{{input}}"}),(0,s.jsx)("small",{children:t("inspector.templateHint")})]}),T.kind==="if-else"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.ifElseHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.logic")}),(0,s.jsxs)("select",{value:T.logic??"and",onChange:c=>re({logic:c.target.value==="or"?"or":"and"}),children:[(0,s.jsx)("option",{value:"and",children:t("inspector.logicAnd")}),(0,s.jsx)("option",{value:"or",children:t("inspector.logicOr")})]})]}),(T.conditions??[]).map((c,x)=>(0,s.jsxs)("div",{className:"wfc-condition",children:[(0,s.jsxs)("div",{className:"wfc-condition-head",children:[(0,s.jsxs)("span",{children:[t("inspector.condition")," ",x+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>fr(k=>k.filter((S,O)=>O!==x)),children:t("inspector.remove")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.conditionLeft")}),(0,s.jsx)("input",{value:c.left,onChange:k=>fr(S=>S.map((O,C)=>C===x?{...O,left:k.target.value}:O)),placeholder:"{{input}}"})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.conditionOperator")}),(0,s.jsx)("select",{value:c.operator,onChange:k=>fr(S=>S.map((O,C)=>C===x?{...O,operator:k.target.value}:O)),children:Vc.map(k=>(0,s.jsx)("option",{value:k,children:t(`operator.${k}`)},k))})]}),c.operator!=="isEmpty"&&c.operator!=="isNotEmpty"&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.conditionRight")}),(0,s.jsx)("input",{value:c.right,onChange:k=>fr(S=>S.map((O,C)=>C===x?{...O,right:k.target.value}:O)),placeholder:"value"})]})]},x)),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>fr(c=>[...c,{left:"{{input}}",operator:"contains",right:""}]),children:t("inspector.addCondition")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),T.kind==="variable-assigner"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.assignerHint")}),(T.assignments??[]).map((c,x)=>(0,s.jsxs)("div",{className:"wfc-condition",children:[(0,s.jsxs)("div",{className:"wfc-condition-head",children:[(0,s.jsxs)("span",{children:[t("inspector.assignments")," ",x+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>Ti(k=>k.filter((S,O)=>O!==x)),children:t("inspector.remove")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.assignmentName")}),(0,s.jsx)("input",{value:c.name,onChange:k=>Ti(S=>S.map((O,C)=>C===x?{...O,name:k.target.value}:O)),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.assignmentValue")}),(0,s.jsx)("input",{value:c.value,onChange:k=>Ti(S=>S.map((O,C)=>C===x?{...O,value:k.target.value}:O)),placeholder:"{{input}}"})]})]},x)),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Ti(c=>[...c,{name:`var${c.length+1}`,value:"{{input}}"}]),children:t("inspector.addAssignment")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),(T.kind==="agent"||T.kind==="tool")&&(0,s.jsxs)(s.Fragment,{children:[T.kind==="tool"&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.toolBridgeHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.agentTask")}),(0,s.jsx)("textarea",{value:T.prompt??"",onChange:c=>re({prompt:c.target.value}),rows:6,placeholder:"{{input}}"}),(0,s.jsx)("small",{children:t("inspector.agentTaskHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.systemPrompt")}),(0,s.jsx)("textarea",{value:T.systemPrompt??"",onChange:c=>re({systemPrompt:c.target.value}),rows:4,placeholder:"You are a helpful coding agent."})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.agentPreset")}),(0,s.jsx)("input",{value:T.presetId??"",onChange:c=>re({presetId:c.target.value}),placeholder:"standard",spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.agentPresetHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.agentCwd")}),(0,s.jsx)("input",{value:T.cwd??"",onChange:c=>re({cwd:c.target.value}),placeholder:"F:\\\\path\\\\to\\\\repo",spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.agentCwdHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.agentTimeout")}),(0,s.jsx)("input",{type:"number",min:1e3,max:6e5,step:1e3,value:T.timeoutMs??18e4,onChange:c=>re({timeoutMs:Number(c.target.value)||void 0})})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.agentMaxSteps")}),(0,s.jsx)("input",{type:"number",min:1,max:1e3,step:1,value:T.maxSteps??"",onChange:c=>re({maxSteps:c.target.value===""?void 0:Number(c.target.value)}),placeholder:"\u2014"})]}),cu(),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,s.jsx)("input",{value:T.reasoningEffort??"",onChange:c=>re({reasoningEffort:c.target.value===""?void 0:c.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,s.jsxs)("div",{className:"wfc-model-note",children:[(0,s.jsx)("span",{children:t("inspector.model")}),(0,s.jsx)("strong",{children:T.provider&&T.model?`${T.provider} / ${T.model}`:K?`${K.provider} / ${K.model}${K.reasoningEffort?` \xB7 ${K.reasoningEffort}`:""}`:t("inspector.modelNone")}),(0,s.jsx)("small",{children:t(T.kind==="tool"?"inspector.toolModelNote":"inspector.agentModelNote")})]}),T.kind==="tool"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.toolHints")}),(0,s.jsx)(hh,{value:T.allowedTools??[],onChange:c=>re({allowedTools:c}),ariaLabel:t("inspector.toolHints"),placeholder:"pwsh, read"}),(0,s.jsx)("small",{children:t("inspector.toolHintsHint")})]}),R.length>0?(0,s.jsxs)("div",{className:"wfc-tool-catalog",children:[(0,s.jsx)("span",{children:t("inspector.toolCatalog")}),(0,s.jsx)("div",{className:"wfc-tool-chips",children:R.slice(0,24).map(c=>{let x=(T.allowedTools??[]).includes(c.name);return(0,s.jsxs)("button",{type:"button",className:`wfc-tool-chip${x?" is-active":""}`,"aria-pressed":x,title:c.description||c.name,onClick:()=>{let k=T.allowedTools??[];re({allowedTools:x?k.filter(S=>S!==c.name):[...k,c.name].slice(0,50)})},children:[x?"\u2713 ":"+ ",c.name]},c.name)})}),R.length>24&&(0,s.jsxs)("small",{children:["+",R.length-24]}),(0,s.jsx)("small",{children:t("inspector.toolCatalogHint")})]}):(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.toolCatalogEmpty")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t(T.kind==="tool"?"inspector.toolHint":"inspector.agentHint")}),T.kind==="tool"&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.toolOutputHint")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),T.kind==="code"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.language")}),(0,s.jsxs)("select",{value:T.language??"python",onChange:c=>re({language:c.target.value==="javascript"?"javascript":"python"}),children:[(0,s.jsx)("option",{value:"python",children:"Python"}),(0,s.jsx)("option",{value:"javascript",children:"JavaScript"})]})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.code")}),(0,s.jsx)("textarea",{className:"wfc-code-input",value:T.code??"",onChange:c=>re({code:c.target.value}),rows:14,spellCheck:!1,placeholder:`def main(inputs):
    return {"text": inputs.get("input", "")}`})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.codeHint")})]}),T.kind==="http"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.method")}),(0,s.jsx)("select",{value:T.method??"GET",onChange:c=>re({method:c.target.value}),children:lh.map(c=>(0,s.jsx)("option",{value:c,children:c},c))})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.url")}),(0,s.jsx)("input",{value:T.url??"",onChange:c=>re({url:c.target.value}),placeholder:"https://example.com/api",spellCheck:!1})]}),(T.headers??[]).map((c,x)=>(0,s.jsxs)("div",{className:"wfc-condition",children:[(0,s.jsxs)("div",{className:"wfc-condition-head",children:[(0,s.jsxs)("span",{children:[t("inspector.headers")," ",x+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>Ii(k=>k.filter((S,O)=>O!==x)),children:t("inspector.remove")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.headerName")}),(0,s.jsx)("input",{value:c.name,onChange:k=>Ii(S=>S.map((O,C)=>C===x?{...O,name:k.target.value}:O)),placeholder:"Authorization",spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.headerValue")}),(0,s.jsx)("input",{value:c.value,onChange:k=>Ii(S=>S.map((O,C)=>C===x?{...O,value:k.target.value}:O)),placeholder:"Bearer {{#vars.token#}}",spellCheck:!1})]})]},x)),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Ii(c=>[...c,{name:"",value:""}]),children:t("inspector.addHeader")}),(T.method??"GET")!=="GET"&&(T.method??"GET")!=="HEAD"&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.body")}),(0,s.jsx)("textarea",{value:T.body??"",onChange:c=>re({body:c.target.value}),rows:5,placeholder:'{"key": "{{input}}"}',spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.timeout")}),(0,s.jsx)("input",{type:"number",min:1e3,max:12e4,step:1e3,value:T.timeoutMs??3e4,onChange:c=>re({timeoutMs:Number(c.target.value)||void 0})})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.httpHint")})]}),Ci.length>0&&(0,s.jsxs)("details",{className:"wfc-vars",children:[(0,s.jsxs)("summary",{children:[t("inspector.vars")," (",Ci.length,")"]}),(0,s.jsx)("div",{className:"wfc-vars-list",children:Ci.map((c,x)=>(0,s.jsxs)("button",{className:"wfc-var-item",type:"button",onClick:()=>Mh(c.ref),title:t("inspector.copyVar"),children:[(0,s.jsx)("code",{children:c.ref}),(0,s.jsx)("span",{children:c.label})]},`${c.ref}-${x}`))})]}),T.kind==="knowledge-retrieval"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.knowledgeBase")}),(0,s.jsxs)("select",{value:T.knowledgeBaseId??"",onChange:c=>re({knowledgeBaseId:c.target.value===""?void 0:c.target.value}),children:[(0,s.jsx)("option",{value:"",children:t("inspector.knowledgeNone")}),T.knowledgeBaseId&&!ki.some(c=>c.id===T.knowledgeBaseId)&&(0,s.jsx)("option",{value:T.knowledgeBaseId,children:T.knowledgeBaseId}),ki.map(c=>(0,s.jsxs)("option",{value:c.id,children:[c.name," (",c.documentCount," docs \xB7 ",c.chunkCount," ",t("kb.chunks"),")"]},c.id))]}),(0,s.jsx)("small",{children:t("inspector.knowledgeBaseHint")})]}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:bu,children:t("inspector.knowledgeManage")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.knowledgeQuery")}),(0,s.jsx)("textarea",{value:T.query??"",onChange:c=>re({query:c.target.value}),rows:4,placeholder:"{{input}}"}),(0,s.jsx)("small",{children:t("inspector.knowledgeQueryHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.knowledgeTopK")}),(0,s.jsx)("input",{type:"number",min:1,max:10,step:1,value:T.topK??3,onChange:c=>re({topK:c.target.value===""?void 0:Number(c.target.value)})})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.knowledgeThreshold")}),(0,s.jsx)("input",{type:"number",min:0,step:.1,value:T.scoreThreshold??0,onChange:c=>re({scoreThreshold:c.target.value===""?void 0:Number(c.target.value)}),placeholder:"0"})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.knowledgeHint")})]}),T.kind==="answer"&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.answer")}),(0,s.jsx)("textarea",{value:T.answer??"",onChange:c=>re({answer:c.target.value}),rows:6,placeholder:"{{input}}"}),(0,s.jsx)("small",{children:t("inspector.answerHint")})]}),T.kind==="end"&&Hh(),eg()]}):(0,s.jsx)("p",{className:"wfc-inspector-empty",children:t("inspector.empty")})]})]}),(0,s.jsxs)("footer",{className:`wfc-run${ve?" is-human":""}`,children:[(0,s.jsxs)("div",{className:"wfc-run-head",children:[(0,s.jsx)("span",{children:t(Ge?"run.historyTitle":"run.title")}),(0,s.jsxs)("span",{className:"wfc-run-head-actions",children:[cr&&!Ge&&(0,s.jsx)("span",{className:"wfc-run-status",children:cr}),_==="run"&&!Ge&&(0,s.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:gu,children:t("run.stop")}),wt.length>0&&(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Ge||mo(),Qe(c=>!c)},disabled:_!==null,children:Ge?t("run.backToResult"):`${t("run.history")} (${wt.length})`}),Ge&&wt.length>0&&(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{xg()},disabled:Tt,children:t("run.clearHistory")}),!Ge&&ye&&(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{xe(null),Pe(""),gn(null),wn(null),ct({})},children:t("run.clear")})]})]}),(0,s.jsxs)("div",{className:"wfc-run-scroll",children:[Q&&!Ge&&(0,s.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:Q}),!Ge&&Tg(),Ge?wt.length>0?(0,s.jsx)("div",{className:"wfc-history-list",children:wt.map(c=>(0,s.jsxs)("button",{type:"button",className:`wfc-history-item${Wo===c.id?" is-active":""}`,onClick:()=>vg(c),title:wh(c),children:[(0,s.jsx)("span",{className:`wfc-history-status is-${c.status}`,children:c.status==="success"?t("run.historySuccess"):t("run.historyFailed")}),(0,s.jsx)("span",{className:"wfc-history-time",children:ya(c.startedAt)}),(0,s.jsxs)("span",{className:"wfc-history-ms",children:[c.ms," ms",c.source==="stream"?` \xB7 ${t("run.historyStream")}`:c.source==="schedule"?` \xB7 ${t("run.historySchedule")}`:c.source==="webhook"?` \xB7 ${t("run.historyWebhook")}`:c.source==="integration"?` \xB7 ${t("run.historyIntegration")}`:""]}),(0,s.jsx)("span",{className:"wfc-history-preview",children:wh(c)||t("run.empty")})]},c.id))}):(0,s.jsx)("div",{className:"wfc-run-empty",children:t("run.historyEmpty")}):ye?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("div",{className:"wfc-run-output-label",children:$n?`${t($n.kind==="single"?"run.singleOutput":"run.previewOutput")} \xB7 ${$n.title}`:t("run.output")}),$n&&(0,s.jsx)("div",{className:"wfc-preview-note",children:t($n.kind==="single"?"run.singleHint":"run.previewHint")}),(0,s.jsx)("div",{className:"wfc-run-output",children:ye.output||t("run.empty")}),ye.outputs&&Object.keys(ye.outputs).length>0&&(0,s.jsxs)("div",{className:"wfc-run-outputs",children:[(0,s.jsx)("div",{className:"wfc-run-output-label",children:t("run.outputs")}),(0,s.jsx)("pre",{children:JSON.stringify(ye.outputs,null,2)})]}),(()=>{let c=Array.from(new Set(ye.steps.map(x=>x.fields?.citations?.trim()??"").filter(x=>x!=="")));return c.length>0?(0,s.jsxs)("div",{className:"wfc-run-citations",children:[(0,s.jsx)("span",{children:t("run.citations")}),(0,s.jsx)("div",{children:c.join(" \xB7 ")})]}):null})(),(0,s.jsx)("div",{className:"wfc-steps",children:ye.steps.map((c,x)=>(0,s.jsxs)("details",{className:"wfc-step",children:[(0,s.jsxs)("summary",{children:[(0,s.jsx)("span",{className:`wfc-step-dot wfc-step-${c.nodeType}`}),(0,s.jsx)("span",{children:c.title}),(0,s.jsxs)("span",{className:"wfc-step-meta",children:[c.branch&&(0,s.jsx)("span",{className:`wfc-branch-chip is-${c.branch}`,children:c.branch==="true"?t("run.branchTrue"):t("run.branchFalse")}),c.route&&(0,s.jsx)("span",{className:"wfc-branch-chip is-route",title:t("run.classBranch"),children:c.route}),c.iterationId&&typeof c.iterationIndex=="number"&&(0,s.jsxs)("span",{className:"wfc-branch-chip is-iteration",children:[t("run.iterationItem")," ",c.iterationIndex+1,typeof c.iterationLength=="number"?`/${c.iterationLength}`:""]}),c.loopId&&typeof c.loopIndex=="number"&&(0,s.jsxs)("span",{className:"wfc-branch-chip is-loop",children:[t("run.loopItem")," ",c.loopIndex+1,typeof c.loopLength=="number"?`/${c.loopLength}`:""]}),c.nodeType==="parameter-extractor"&&c.fields?.__is_success==="0"&&(0,s.jsx)("span",{className:"wfc-branch-chip is-fallback-fail",title:c.fields.__reason??"",children:t("run.extractFailed")}),c.fallback==="default-value"&&(0,s.jsx)("span",{className:"wfc-branch-chip is-fallback-default",children:t("run.fallbackDefault")}),c.fallback==="fail-branch"&&(0,s.jsx)("span",{className:"wfc-branch-chip is-fallback-fail",children:t("run.fallbackFailBranch")}),(c.retries??0)>0&&(0,s.jsxs)("span",{className:"wfc-branch-chip is-retry",children:[t("run.retries")," ",c.retries]}),c.provider&&c.model?`${c.provider}/${c.model} \xB7 `:"",c.ms," ms"]})]}),(0,s.jsxs)("div",{className:"wfc-step-body",children:[(0,s.jsxs)("div",{children:[(0,s.jsx)("span",{children:"input"}),(0,s.jsx)("pre",{children:c.input||"\u2014"})]}),(0,s.jsxs)("div",{children:[(0,s.jsx)("span",{children:"output"}),(0,s.jsx)("pre",{children:c.output||"\u2014"})]}),c.fields?.citations&&(0,s.jsxs)("div",{children:[(0,s.jsx)("span",{children:t("run.citations")}),(0,s.jsx)("pre",{children:c.fields.citations})]}),c.fields&&Object.entries(c.fields).some(([k,S])=>k!=="citations"&&!(k==="reasoning_content"&&S===""))&&(0,s.jsxs)("div",{children:[(0,s.jsx)("span",{children:"fields"}),(0,s.jsx)("pre",{children:Object.entries(c.fields).filter(([k,S])=>k!=="citations"&&!(k==="reasoning_content"&&S==="")).map(([k,S])=>`${k}=${S}`).join(`
`)})]})]})]},`${c.nodeId}-${x}`))}),ye.variables&&Object.keys(ye.variables).length>0&&(0,s.jsxs)("div",{className:"wfc-usage",children:[t("run.variables"),": ",Object.entries(ye.variables).map(([c,x])=>`${c}=${x}`).join(" \xB7 ")]}),ye.usage&&(0,s.jsxs)("div",{className:"wfc-usage",children:["tokens: ",ye.usage.inputTokens??0," in / ",ye.usage.outputTokens??0," out"]})]}):pe?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("div",{className:"wfc-run-output-label",children:[t("run.live"),su&&(0,s.jsxs)("span",{className:"wfc-run-live-node",children:[" \xB7 ",su.title]})]}),lu&&(0,s.jsxs)("div",{className:"wfc-run-reasoning","aria-live":"polite",children:[(0,s.jsx)("div",{className:"wfc-run-reasoning-label",children:t("run.reasoning")}),(0,s.jsx)("pre",{children:lu})]}),(0,s.jsx)("div",{className:"wfc-run-output wfc-run-live","aria-live":"polite",children:au?(0,s.jsxs)(s.Fragment,{children:[au,(0,s.jsx)("span",{className:"wfc-caret","aria-hidden":"true"})]}):(0,s.jsx)("span",{className:"wfc-run-waiting",children:t("run.liveWaiting")})}),(0,s.jsx)("div",{className:"wfc-live-nodes",children:pe.nodes.map(c=>{let x=pe.retries?.[c.nodeId];return(0,s.jsxs)("div",{className:`wfc-live-node is-${c.status}`,title:c.status==="running"&&x?x.message:void 0,children:[(0,s.jsx)("span",{className:`wfc-step-dot wfc-step-${c.nodeType}`}),(0,s.jsx)("span",{children:c.title}),(0,s.jsx)("span",{className:"wfc-live-state",children:c.status==="running"?x?`${t("run.retrying")} ${x.attempt}/${x.maxRetries}`:t("run.nodeRunning"):c.status==="error"?t("run.nodeError"):c.status==="waiting"?t("run.nodeWaiting"):t("run.nodeDone")})]},`${c.nodeId}-${c.index}`)})})]}):(0,s.jsx)("div",{className:"wfc-run-empty",children:Q?"":cr||t("run.hint")})]})]}),tg(),Xo&&(0,s.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:wu,children:(0,s.jsxs)("div",{className:"wfc-monitor",role:"dialog","aria-modal":"true","aria-label":t("monitor.title"),onClick:c=>c.stopPropagation(),children:[(0,s.jsxs)("div",{className:"wfc-monitor-head",children:[(0,s.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,s.jsx)("strong",{children:t("monitor.title")}),(0,s.jsxs)("span",{children:[t("monitor.subtitle")," \xB7 ",t("monitor.retention")]})]}),(0,s.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{Pa()},disabled:ui,children:t("monitor.refresh")}),(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:wu,children:t("monitor.close")})]})]}),(0,s.jsxs)("div",{className:"wfc-monitor-scroll",children:[pi&&(0,s.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:`${t("monitor.error")}\uFF1A${pi}`}),ui&&!je?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("monitor.loading")}):je?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("div",{className:"wfc-monitor-cards",children:[(0,s.jsxs)("div",{className:"wfc-monitor-card",children:[(0,s.jsx)("span",{children:t("monitor.totalRuns")}),(0,s.jsx)("strong",{children:je.totals.runs}),(0,s.jsxs)("small",{children:[t("monitor.success")," ",je.totals.success," \xB7 ",t("monitor.failed")," ",je.totals.error," \xB7 ",t("monitor.cancelled")," ",je.totals.cancelled]})]}),(0,s.jsxs)("div",{className:"wfc-monitor-card",children:[(0,s.jsx)("span",{children:t("monitor.successRate")}),(0,s.jsx)("strong",{children:gh(je.totals.successRate)}),(0,s.jsxs)("small",{children:[je.totals.appsWithRuns," / ",je.totals.apps," ",t("monitor.appsWithRuns")]})]}),(0,s.jsxs)("div",{className:"wfc-monitor-card",children:[(0,s.jsx)("span",{children:t("monitor.avgDuration")}),(0,s.jsx)("strong",{children:je.totals.avgMs===null?"\u2014":va(je.totals.avgMs)}),(0,s.jsxs)("small",{children:[t("monitor.totalDuration")," ",va(je.totals.totalMs)]})]}),(0,s.jsxs)("div",{className:"wfc-monitor-card",children:[(0,s.jsx)("span",{children:t("monitor.totalTokens")}),(0,s.jsx)("strong",{children:xa(je.totals.totalTokens)}),(0,s.jsxs)("small",{children:[t("monitor.inputTokens")," ",xa(je.totals.inputTokens)," \xB7 ",t("monitor.outputTokens")," ",xa(je.totals.outputTokens)]})]})]}),(0,s.jsxs)("div",{className:"wfc-monitor-section-title",children:[t("monitor.byWorkflow")," (",je.apps.length,")"]}),(0,s.jsxs)("div",{className:"wfc-monitor-apps",children:[(0,s.jsxs)("div",{className:"wfc-monitor-app-row is-head",children:[(0,s.jsx)("span",{children:t("monitor.appColumn")}),(0,s.jsx)("span",{children:t("monitor.runs")}),(0,s.jsx)("span",{children:t("monitor.rate")}),(0,s.jsx)("span",{children:t("monitor.avg")}),(0,s.jsx)("span",{children:t("monitor.tokens")}),(0,s.jsx)("span",{children:t("monitor.lastRun")})]}),je.apps.map(c=>(0,s.jsxs)("div",{className:"wfc-monitor-app-row",title:c.appId,children:[(0,s.jsx)("span",{className:"wfc-monitor-app-name",children:c.appName}),(0,s.jsx)("span",{children:c.runs}),(0,s.jsx)("span",{children:gh(c.successRate)}),(0,s.jsx)("span",{children:c.avgMs===null?"\u2014":va(c.avgMs)}),(0,s.jsx)("span",{children:xa(c.totalTokens)}),(0,s.jsx)("span",{children:c.lastRunAt?ya(c.lastRunAt):"\u2014"})]},c.appId))]}),(0,s.jsxs)("div",{className:"wfc-monitor-section-title",children:[t("monitor.recentRuns")," (",je.recent.length,")"]}),je.recent.length===0?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("monitor.empty")}):(0,s.jsx)("div",{className:"wfc-monitor-recent",children:je.recent.map(c=>(0,s.jsxs)("div",{className:"wfc-monitor-recent-row",children:[(0,s.jsx)("span",{className:`wfc-history-status is-${c.status}`,children:c.status==="success"?t("monitor.success"):c.cancelled?t("monitor.cancelled"):t("monitor.failed")}),(0,s.jsx)("span",{className:"wfc-monitor-recent-app",children:c.appName}),(0,s.jsxs)("span",{className:"wfc-monitor-recent-time",children:[ya(c.startedAt)," \xB7 ",va(c.ms)]}),(0,s.jsx)("span",{className:"wfc-monitor-recent-preview",title:c.preview||void 0,children:c.preview||t("monitor.empty")})]},`${c.appId}-${c.id}`))})]}):(0,s.jsx)("div",{className:"wfc-run-empty",children:t("monitor.empty")})]})]})}),Qo&&(0,s.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:yu,children:(0,s.jsxs)("div",{className:"wfc-kb",role:"dialog","aria-modal":"true","aria-label":t("kb.title"),onClick:c=>c.stopPropagation(),children:[(0,s.jsxs)("div",{className:"wfc-monitor-head",children:[(0,s.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,s.jsx)("strong",{children:t("kb.title")}),(0,s.jsx)("span",{children:t("kb.subtitle")})]}),(0,s.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{It(mi??void 0)},disabled:gi||Je!==null,children:t("kb.refresh")}),(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:yu,children:t("kb.close")})]})]}),(0,s.jsxs)("div",{className:"wfc-kb-body",children:[bi&&(0,s.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:bi}),(0,s.jsxs)("div",{className:"wfc-kb-layout",children:[(0,s.jsxs)("aside",{className:"wfc-kb-side",children:[(0,s.jsxs)("div",{className:"wfc-kb-section-title",children:[t("kb.title")," (",io.length,")"]}),(0,s.jsxs)("div",{className:"wfc-kb-create",children:[(0,s.jsx)("input",{value:nr,onChange:c=>yi(c.target.value),placeholder:t("kb.name"),"aria-label":t("kb.name")}),(0,s.jsx)("input",{value:lo,onChange:c=>vi(c.target.value),placeholder:t("kb.description"),"aria-label":t("kb.description")}),(0,s.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{mg()},disabled:Je!==null,children:t("kb.create")})]}),(0,s.jsx)("div",{className:"wfc-kb-list",children:gi&&io.length===0?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("kb.loading")}):io.length===0?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("kb.empty")}):io.map(c=>(0,s.jsxs)("button",{type:"button",className:`wfc-kb-item${c.id===mi?" is-active":""}`,onClick:()=>fg(c.id),title:c.description||c.name,children:[(0,s.jsx)("span",{className:"wfc-kb-item-name",children:c.name}),(0,s.jsxs)("span",{className:"wfc-kb-item-meta",children:[c.documentCount," docs \xB7 ",c.chunkCount," ",t("kb.chunks")]})]},c.id))})]}),(0,s.jsx)("section",{className:"wfc-kb-main",children:wi&&!Re?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("kb.loading")}):Re?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("div",{className:"wfc-kb-detail-head",children:[(0,s.jsxs)("div",{className:"wfc-kb-detail-titles",children:[(0,s.jsx)("strong",{children:Re.name}),Re.description&&(0,s.jsx)("span",{children:Re.description}),(0,s.jsxs)("small",{children:[Re.documentCount," docs \xB7 ",Re.chunkCount," ",t("kb.chunks")]})]}),(0,s.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:()=>{hg()},disabled:Je!==null,children:t("kb.kbDelete")})]}),(0,s.jsxs)("div",{className:"wfc-kb-section-title",children:[t("kb.documents")," (",Re.documents.length,")"]}),(0,s.jsx)("div",{className:"wfc-kb-docs",children:Re.documents.length===0?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("kb.noDocs")}):Re.documents.map(c=>(0,s.jsxs)("div",{className:"wfc-kb-doc",children:[(0,s.jsxs)("div",{className:"wfc-kb-doc-info",children:[(0,s.jsx)("strong",{children:c.title}),(0,s.jsxs)("small",{children:[c.chars," chars \xB7 ",c.chunks," ",t("kb.chunks")]})]}),(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{bg(c.id)},disabled:Je!==null,children:t("kb.docDelete")})]},c.id))}),(0,s.jsx)("div",{className:"wfc-kb-section-title",children:t("kb.addDoc")}),(0,s.jsxs)("div",{className:"wfc-kb-form",children:[(0,s.jsxs)("div",{className:"wfc-kb-form-tools",children:[(0,s.jsx)("input",{ref:Ei,type:"file",accept:".txt,.md,.markdown,.json,.csv,.log",style:{display:"none"},onChange:c=>{wg(c)}}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Ei.current?.click(),disabled:Je!==null,children:t("kb.pickFile")}),(0,s.jsx)("span",{children:t("kb.pickFileHint")})]}),(0,s.jsx)("input",{value:or,onChange:c=>rr(c.target.value),placeholder:t("kb.docTitlePlaceholder"),"aria-label":t("kb.docTitle")}),(0,s.jsx)("textarea",{value:ir,onChange:c=>sr(c.target.value),placeholder:t("kb.docTextPlaceholder"),"aria-label":t("kb.docText"),rows:5}),(0,s.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{gg()},disabled:Je!==null,children:t("kb.docAdd")})]}),(0,s.jsx)("div",{className:"wfc-kb-section-title",children:t("kb.testTitle")}),(0,s.jsxs)("div",{className:"wfc-kb-query",children:[(0,s.jsx)("input",{value:ar,onChange:c=>Ia(c.target.value),placeholder:t("kb.queryPlaceholder"),"aria-label":t("kb.query")}),(0,s.jsxs)("label",{className:"wfc-kb-topk",children:[(0,s.jsx)("span",{children:t("kb.topK")}),(0,s.jsx)("input",{type:"number",min:1,max:10,value:lr,onChange:c=>xi(Number(c.target.value)||3),"aria-label":t("kb.topK")})]}),(0,s.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{yg()},disabled:Je!==null,children:t(Je==="query"?"kb.searching":"kb.search")})]}),qt&&(0,s.jsxs)("div",{className:"wfc-kb-results",ref:Ni,children:[(0,s.jsxs)("div",{className:"wfc-kb-result-meta",children:[qt.totalChunks," ",t("kb.totalChunks")," \xB7 Top ",qt.topK," \xB7 ",qt.tookMs," ms"]}),qt.hits.length===0?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("kb.noHits")}):qt.hits.map((c,x)=>(0,s.jsxs)("div",{className:"wfc-kb-hit",children:[(0,s.jsxs)("div",{className:"wfc-kb-hit-head",children:[(0,s.jsxs)("span",{className:"wfc-kb-hit-rank",children:["#",x+1]}),(0,s.jsx)("strong",{children:c.title}),(0,s.jsxs)("span",{className:"wfc-kb-hit-meta",children:["chunk ",c.chunkIndex+1," \xB7 ",t("kb.score")," ",c.score.toFixed(3)]})]}),(0,s.jsx)("div",{className:"wfc-kb-hit-text",children:c.text})]},`${c.documentId}-${c.chunkIndex}-${x}`))]})]}):(0,s.jsx)("div",{className:"wfc-run-empty",children:t("kb.selectHint")})})]})]})]})}),Yo&&Le&&T&&(0,s.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:hu,children:(0,s.jsxs)("div",{className:"wfc-single",role:"dialog","aria-modal":"true","aria-label":t("single.title"),onClick:c=>c.stopPropagation(),children:[(0,s.jsxs)("div",{className:"wfc-monitor-head",children:[(0,s.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,s.jsxs)("strong",{children:[t("single.title")," \xB7 ",T.title]}),(0,s.jsx)("span",{children:t("single.desc")})]}),(0,s.jsx)("span",{className:"wfc-monitor-head-actions",children:(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:hu,children:t("single.cancel")})})]}),(0,s.jsxs)("div",{className:"wfc-single-body",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("single.input")}),(0,s.jsx)("textarea",{value:Go,onChange:c=>li(c.target.value),rows:5,placeholder:"{{input}}"})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("single.note")}),(0,s.jsx)("div",{className:"wfc-single-actions",children:(0,s.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:dg,disabled:_!==null,children:t("single.run")})})]})]})})]})}function Eh(){return(0,s.jsxs)("svg",{viewBox:"0 0 20 20",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"1.4","aria-hidden":"true",children:[(0,s.jsx)("rect",{x:"2.2",y:"7.2",width:"5.6",height:"5.6",rx:"1.6"}),(0,s.jsx)("rect",{x:"12.2",y:"2.6",width:"5.6",height:"5.6",rx:"1.6"}),(0,s.jsx)("rect",{x:"12.2",y:"11.8",width:"5.6",height:"5.6",rx:"1.6"}),(0,s.jsx)("path",{d:"M7.8 10h1.6c1.1 0 1.6-.5 1.6-1.6V5.4h1.2M9.4 10h1.6c1.1 0 1.6.5 1.6 1.6v2.9h-0.4",strokeLinecap:"round",strokeLinejoin:"round"})]})}var ZS=["slots","locale"];function QS(e){let n=e.locale;e.effect(()=>n.register(si,{zh:nu,en:RS}),"workflow-canvas: locale dictionaries"),e.effect(()=>{let r=document.createElement("style");return r.dataset.plugin="dsh-workflow-canvas",r.textContent=`${Lm}
${Rm}`,document.head.appendChild(r),()=>{r.remove()}},"workflow-canvas: styles");let t=n.bind(si),o=()=>(0,s.jsx)(Mc,{children:(0,s.jsx)(Nh,{locale:n})});e.slots.inject("main",()=>e.slots.register({name:"main",key:eu,locale:si},o)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:eu,order:20,locale:si,label:()=>t("panel")},Eh))}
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
