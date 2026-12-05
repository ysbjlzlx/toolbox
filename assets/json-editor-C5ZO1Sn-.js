import{n as e,r as t,t as n}from"./rolldown-runtime-BLXQ4ufn.js";import{f as r,t as i}from"./vendor-F1Mmt3pC.js";import{t as a}from"./PageContainer-DvkNdlAS.js";import{U as o,a as s,lt as c}from"./index-BZr3dbQs.js";import{i as l,n as u,r as d,t as f}from"./tabs-DHI6J2Am.js";import{n as p,r as m,t as h}from"./middleware-D8rY2Ejf.js";import{t as g}from"./useLocalStorageState-U46bY6a6.js";import{a as _,i as v,n as y,o as b,r as x,s as S,t as C}from"./throttle-7Q5PYMuV.js";import{a as w,i as T,n as E,r as ee,t as te}from"./isObject-BCaOs5rp.js";import{$ as ne,A as re,B as D,C as ie,D as ae,E as O,F as k,G as oe,H as se,I as ce,J as le,K as ue,L as de,M as fe,N as pe,O as me,P as he,Q as ge,R as A,S as _e,T as j,U as ve,V as ye,W as M,X as N,Y as P,Z as be,_ as xe,a as Se,at as Ce,b as we,c as Te,ct as Ee,d as De,et as Oe,f as ke,g as Ae,h as je,i as Me,it as Ne,j as Pe,k as Fe,l as Ie,lt as F,m as Le,n as Re,nt as ze,o as Be,ot as Ve,p as He,q as Ue,r as We,rt as Ge,s as Ke,st as qe,t as Je,tt as Ye,u as Xe,v as Ze,w as Qe,x as $e,y as et,z as tt}from"./merge-Bz3Hw96I.js";import{$ as nt,At as rt,B as it,Ct as at,Dt as ot,F as st,H as ct,K as lt,L as ut,M as dt,Q as ft,R as pt,S as mt,St as ht,U as gt,V as _t,W as vt,X as yt,_ as bt,_t as xt,a as St,bt as Ct,c as wt,ct as Tt,ft as Et,g as Dt,gt as Ot,h as kt,ht as At,i as jt,it as Mt,k as Nt,l as Pt,lt as Ft,mt as It,n as Lt,nt as Rt,o as zt,ot as Bt,p as Vt,pt as Ht,q as Ut,r as Wt,rt as Gt,s as Kt,t as qt,ut as Jt,wt as Yt,xt as Xt,y as Zt,yt as Qt}from"./dist-By9c5jFT.js";import{n as $t}from"./dist-BBQDX5PN.js";import{a as en,c as tn,d as nn,f as rn,g as an,h as on,i as sn,l as cn,m as ln,n as un,o as dn,p as fn,r as pn,s as mn,t as hn,u as gn}from"./stringify-DjU5Ei2u.js";var _n=t(r());function vn(e){throw Error(`config is deprecated, support for circularRefs is removed from the library. If you encounter circular references in your data structures, please rethink your datastructures: better prevent circular references in the first place.`)}function yn(e,t){return typeof t==`string`&&bn.test(t)?new Date(t):t}var bn=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/,xn=e({LosslessNumber:()=>en,UnsafeNumberReason:()=>cn,compareLosslessNumber:()=>dn,compareNumber:()=>gn,config:()=>vn,getUnsafeNumberReason:()=>nn,isInteger:()=>rn,isLosslessNumber:()=>mn,isNumber:()=>fn,isSafeNumber:()=>ln,parse:()=>un,parseLosslessNumber:()=>pn,parseNumberAndBigInt:()=>sn,reviveDate:()=>yn,splitNumber:()=>on,stringify:()=>hn,toLosslessNumber:()=>tn,toSafeNumberOrThrow:()=>an});function Sn(e,t=1){let n=[],r=Math.floor(t),i=(e,t)=>{for(let a=0;a<e.length;a++){let o=e[a];Array.isArray(o)&&t<r?i(o,t+1):n.push(o)}};return i(e,0),n}function Cn(...e){return Sn(e)}function wn(e,t){let n=new Set(t);return e.filter(e=>!n.has(e))}function Tn(e){return e[e.length-1]}function En(e,...t){return wn(e,t)}var Dn=m()(p((e,t)=>({jsonTabs:[`0`],activeKey:`0`,addJsonTab:n=>e(()=>({jsonTabs:Cn(t().jsonTabs,n)})),removeJsonTab:n=>e(()=>({jsonTabs:En(t().jsonTabs,n)})),setActiveKey:t=>e(()=>({activeKey:t}))}),{name:`json-tab-store`,storage:h(()=>localStorage)}));function On(e){return Array.isArray(e)}function kn(e){return typeof e==`object`&&!!e&&(e.constructor===void 0||e.constructor.name===`Object`)}function An(e){return e&&typeof e==`object`?e.op===`add`:!1}function jn(e){return e&&typeof e==`object`?e.op===`remove`:!1}function Mn(e){return e&&typeof e==`object`?e.op===`replace`:!1}function Nn(e){return e&&typeof e==`object`?e.op===`copy`:!1}function Pn(e){return e&&typeof e==`object`?e.op===`move`:!1}function Fn(e,t){return JSON.stringify(e)===JSON.stringify(t)}function In(e,t){return e===t}function Ln(e){return e.slice(0,e.length-1)}function Rn(e){return e[e.length-1]}function zn(e,t,n=In){if(e.length<t.length)return!1;for(let r=0;r<t.length;r++)if(!n(e[r],t[r]))return!1;return!0}function Bn(e){return typeof e==`object`&&!!e}function Vn(e){if(On(e)){let t=e.slice();return Object.getOwnPropertySymbols(e).forEach(n=>{t[n]=e[n]}),t}if(kn(e)){let t={...e};return Object.getOwnPropertySymbols(e).forEach(n=>{t[n]=e[n]}),t}return e}function Hn(e,t,n){if(e[t]===n)return e;let r=Vn(e);return r[t]=n,r}function I(e,t){let n=e,r=0;for(;r<t.length;)n=kn(n)?n[t[r]]:On(n)?n[Number.parseInt(t[r],10)]:void 0,r++;return n}function Un(e,t,n,r=!1){if(t.length===0)return n;let i=t[0],a=Un(e?e[i]:void 0,t.slice(1),n,r);if(kn(e)||On(e))return Hn(e,i,a);if(r){let e=Wn.test(i)?[]:{};return e[i]=a,e}throw Error(`Path does not exist`)}var Wn=/^\d+$/;function Gn(e,t,n){if(t.length===0)return n(e);if(!Bn(e))throw Error(`Path doesn't exist`);let r=t[0];return Hn(e,r,Gn(e[r],t.slice(1),n))}function Kn(e,t){if(t.length===0)return e;if(!Bn(e))throw Error(`Path does not exist`);if(t.length===1){let n=t[0];if(!(n in e))return e;let r=Vn(e);return On(r)&&r.splice(Number.parseInt(n,10),1),kn(r)&&delete r[n],r}let n=t[0];return Hn(e,n,Kn(e[n],t.slice(1)))}function qn(e,t,n){let r=t.slice(0,t.length-1),i=t[t.length-1];return Gn(e,r,e=>{if(!Array.isArray(e))throw TypeError(`Array expected at path ${JSON.stringify(r)}`);let t=Vn(e);return t.splice(Number.parseInt(i,10),0,n),t})}function Jn(e,t){return e===void 0?!1:t.length===0||e!==null&&Jn(e[t[0]],t.slice(1))}function Yn(e){let t=e.split(`/`);return t.shift(),t.map(e=>e.replace(/~1/g,`/`).replace(/~0/g,`~`))}function Xn(e){return e.map(Zn).join(``)}function Zn(e){return`/${String(e).replace(/~/g,`~0`).replace(/\//g,`~1`)}`}function Qn(e,t){return e+Zn(t)}function $n(e,t,n){let r=e;for(let e=0;e<t.length;e++){cr(t[e]);let i=t[e];if(n?.before){let e=n.before(r,i);if(e!==void 0){if(e.document!==void 0&&(r=e.document),e.json!==void 0)throw Error(`Deprecation warning: returned object property ".json" has been renamed to ".document"`);e.operation!==void 0&&(i=e.operation)}}let a=r,o=lr(r,i.path);if(i.op===`add`)r=nr(r,o,i.value);else if(i.op===`remove`)r=tr(r,o);else if(i.op===`replace`)r=er(r,o,i.value);else if(i.op===`copy`)r=rr(r,o,ur(i.from));else if(i.op===`move`)r=ir(r,o,ur(i.from));else if(i.op===`test`)ar(r,o,i.value);else throw Error(`Unknown JSONPatch operation ${JSON.stringify(i)}`);if(n?.after){let e=n.after(r,i,a);e!==void 0&&(r=e)}}return r}function er(e,t,n){return Jn(e,t)?Un(e,t,n):e}function tr(e,t){return Kn(e,t)}function nr(e,t,n){return or(e,t)?qn(e,t,n):Un(e,t,n)}function rr(e,t,n){let r=I(e,n);return or(e,t)?qn(e,t,r):Un(e,t,r)}function ir(e,t,n){let r=I(e,n),i=Kn(e,n);return or(i,t)?qn(i,t,r):Un(i,t,r)}function ar(e,t,n){if(n===void 0)throw Error(`Test failed: no value provided (path: "${Xn(t)}")`);if(!Jn(e,t))throw Error(`Test failed: path not found (path: "${Xn(t)}")`);if(!Fn(I(e,t),n))throw Error(`Test failed, value differs (path: "${Xn(t)}")`)}function or(e,t){if(t.length===0)return!1;let n=I(e,Ln(t));return Array.isArray(n)}function sr(e,t){if(Rn(t)!==`-`)return t;let n=Ln(t),r=I(e,n);return n.concat(r.length)}function cr(e){if(![`add`,`remove`,`replace`,`copy`,`move`,`test`].includes(e.op))throw Error(`Unknown JSONPatch op ${JSON.stringify(e.op)}`);if(typeof e.path!=`string`)throw Error(`Required property "path" missing or not a string in operation ${JSON.stringify(e)}`);if((e.op===`copy`||e.op===`move`)&&typeof e.from!=`string`)throw Error(`Required property "from" missing or not a string in operation ${JSON.stringify(e)}`)}function lr(e,t){return sr(e,Yn(t))}function ur(e){return Yn(e)}function dr(e,t,n){let r=[];return $n(e,t,{before:(e,t)=>{let i,a=lr(e,t.path);if(t.op===`add`)i=mr(e,a);else if(t.op===`remove`)i=pr(e,a);else if(t.op===`replace`)i=fr(e,a);else if(t.op===`copy`)i=hr(e,a);else if(t.op===`move`)i=gr(e,a,ur(t.from));else if(t.op===`test`)i=[];else throw Error(`Unknown JSONPatch operation ${JSON.stringify(t)}`);let o;if(n?.before){let r=n.before(e,t,i);if(r?.revertOperations&&(i=r.revertOperations),r?.document&&(o=r.document),r?.json)throw Error(`Deprecation warning: returned object property ".json" has been renamed to ".document"`)}return r=i.concat(r),o===void 0?{}:{document:o}}}),r}function fr(e,t){return Jn(e,t)?[{op:`replace`,path:Xn(t),value:I(e,t)}]:[]}function pr(e,t){return[{op:`add`,path:Xn(t),value:I(e,t)}]}function mr(e,t){return or(e,t)||!Jn(e,t)?[{op:`remove`,path:Xn(t)}]:fr(e,t)}function hr(e,t){return mr(e,t)}function gr(e,t,n){if(t.length<n.length&&zn(n,t))return[{op:`replace`,path:Xn(t),value:e}];let r={op:`move`,from:Xn(t),path:Xn(n)};return!or(e,t)&&Jn(e,t)?[r,...pr(e,t)]:[r]}var _r=n((e=>{var t={b:`\b`,f:`\f`,n:`
`,r:`\r`,t:`	`,'"':`"`,"/":`/`,"\\":`\\`},n=97;e.parse=function(e,r,i){var o={},s=0,c=0,l=0,u=i&&i.bigint&&typeof BigInt<`u`;return{data:d(``,!0),pointers:o};function d(t,n){f();var r;S(t,`value`);var i=v();switch(i){case`t`:_(`rue`),r=!0;break;case`f`:_(`alse`),r=!1;break;case`n`:_(`ull`),r=null;break;case`"`:r=p();break;case`[`:r=h(t);break;case`{`:r=g(t);break;default:y(),`-0123456789`.indexOf(i)>=0?r=m():T()}return S(t,`valueEnd`),f(),n&&l<e.length&&T(),r}function f(){e:for(;l<e.length;){switch(e[l]){case` `:c++;break;case`	`:c+=4;break;case`\r`:c=0;break;case`
`:c=0,s++;break;default:break e}l++}}function p(){for(var e=``,n;n=v(),n!=`"`;)n==`\\`?(n=v(),n in t?e+=t[n]:n==`u`?e+=b():E()):e+=n;return e}function m(){var t=``,n=!0;e[l]==`-`&&(t+=v()),t+=e[l]==`0`?v():x(),e[l]==`.`&&(t+=v()+x(),n=!1),(e[l]==`e`||e[l]==`E`)&&(t+=v(),(e[l]==`+`||e[l]==`-`)&&(t+=v()),t+=x(),n=!1);var r=+t;return u&&n&&(r>2**53-1||r<-(2**53-1))?BigInt(t):r}function h(e){f();var t=[],n=0;if(v()==`]`)return t;for(y();;){var r=e+`/`+n;t.push(d(r)),f();var i=v();if(i==`]`)break;i!=`,`&&E(),f(),n++}return t}function g(e){f();var t={};if(v()==`}`)return t;for(y();;){var n=w();v()!=`"`&&E();var r=p(),i=e+`/`+a(r);C(i,`key`,n),S(i,`keyEnd`),f(),v()!=`:`&&E(),f(),t[r]=d(i),f();var o=v();if(o==`}`)break;o!=`,`&&E(),f()}return t}function _(e){for(var t=0;t<e.length;t++)v()!==e[t]&&E()}function v(){ee();var t=e[l];return l++,c++,t}function y(){l--,c--}function b(){for(var e=4,t=0;e--;){t<<=4;var r=v().toLowerCase();r>=`a`&&r<=`f`?t+=r.charCodeAt()-n+10:r>=`0`&&r<=`9`?t+=+r:E()}return String.fromCharCode(t)}function x(){for(var t=``;e[l]>=`0`&&e[l]<=`9`;)t+=v();if(t.length)return t;ee(),T()}function S(e,t){C(e,t,w())}function C(e,t,n){o[e]=o[e]||{},o[e][t]=n}function w(){return{line:s,column:c,pos:l}}function T(){throw SyntaxError(`Unexpected token `+e[l]+` in JSON at position `+l)}function E(){y(),T()}function ee(){if(l>=e.length)throw SyntaxError(`Unexpected end of JSON input`)}};var r=/~/g,i=/\//g;function a(e){return e.replace(r,`~0`).replace(i,`~1`)}})),vr=class extends Error{constructor(e,t){super(`${e} at position ${t}`),this.position=t}},yr=32,br=10,xr=9,Sr=13,Cr=160,wr=6158,Tr=8192,Er=8203,Dr=8239,Or=8287,kr=12288,Ar=65279;function jr(e){return/^[0-9A-Fa-f]$/.test(e)}function Mr(e){return e>=`0`&&e<=`9`}function Nr(e){return e>=` `}function Pr(e){return`,:[]/{}()
+`.includes(e)}function Fr(e){return e>=`a`&&e<=`z`||e>=`A`&&e<=`Z`||e===`_`||e===`$`}function Ir(e){return e>=`a`&&e<=`z`||e>=`A`&&e<=`Z`||e===`_`||e===`$`||e>=`0`&&e<=`9`}var Lr=/^(http|https|ftp|mailto|file|data|irc):\/\/$/,Rr=/^[A-Za-z0-9-._~:/?#@!$&'()*+;=]$/;function zr(e){return`,[]/{}
+`.includes(e)}function Br(e){return Kr(e)||Vr.test(e)}var Vr=/^[[{\w-]$/;function Hr(e){return e===`
`||e===`\r`||e===`	`||e===`\b`||e===`\f`}function Ur(e,t){let n=e.charCodeAt(t);return n===yr||n===br||n===xr||n===Sr}function Wr(e,t){let n=e.charCodeAt(t);return n===yr||n===xr||n===Sr}function Gr(e,t){let n=e.charCodeAt(t);return n===Cr||n===wr||n>=Tr&&n<=Er||n===Dr||n===Or||n===kr||n===Ar}function Kr(e){return qr(e)||Yr(e)}function qr(e){return e===`"`||e===`“`||e===`”`}function Jr(e){return e===`"`}function Yr(e){return e===`'`||e===`‘`||e===`’`||e==="`"||e===`´`}function Xr(e){return e===`'`}function Zr(e,t){let n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=e.lastIndexOf(t);return r===-1?e:e.substring(0,r)+(n?``:e.substring(r+1))}function Qr(e,t){let n=e.length;if(!Ur(e,n-1))return e+t;for(;Ur(e,n-1);)n--;return e.substring(0,n)+t+e.substring(n)}function $r(e,t,n){return e.substring(0,t)+e.substring(t+n)}function ei(e){return/[,\n][ \t\r]*$/.test(e)}var ti={"&quot;":`"`,"&amp;":`&`,"&lt;":`<`,"&gt;":`>`,"&apos;":`'`};function ni(e){if(e.charAt(0)!==`&`)return null;let t=e.indexOf(`;`);if(t===-1)return null;let n=e.substring(0,t+1),r=ti[n];if(r!==void 0)return{char:r,length:n.length};if(e.charAt(1)===`#`){let r=e.substring(2,t),i=r.charAt(0)===`x`||r.charAt(0)===`X`,a=i?r.substring(1):r;if(a.length>0){let e=Number.parseInt(a,i?16:10);if(!Number.isNaN(e)&&e>=0&&e<=1114111)return{char:String.fromCodePoint(e),length:n.length}}}return null}function ri(e){return e!==null&&e.char===`"`}function ii(e){return e!==null&&e.char===`'`}function ai(e,t){let n=0;for(let r=0;r<e.length;r++)e.charAt(r)===t&&n++;return n}function oi(e,t){switch(t){case`)`:return ai(e,`(`)>ai(e,`)`);case`]`:return ai(e,`[`)>ai(e,`]`);case`}`:return ai(e,`{`)>ai(e,`}`);default:return!1}}var si={"\b":`\\b`,"\f":`\\f`,"\n":`\\n`,"\r":`\\r`,"	":`\\t`},ci={'"':`"`,"\\":`\\`,"/":`/`,b:`\b`,f:`\f`,n:`
`,r:`\r`,t:`	`};function li(e){let t=0,n=``;c(["```","[```","{```"]),i()||ne(),c(["```","```]","```}"]);let r=u(`,`);for(r&&a(),Br(e[t])&&ei(n)?(r||(n=Qr(n,`,`)),g()):r&&(n=Zr(n,`,`));e[t]===`}`||e[t]===`]`;)t++,a();if(t>=e.length)return n;te();function i(){a();let e=m()||h()||_()||y()||b()||S(!1)||C();return a(),e}function a(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:!0,n=t,r=o(e);do r=s(),r&&=o(e);while(r);return t>n}function o(r){let i=r?Ur:Wr,a=``;for(;;)if(i(e,t))a+=e[t],t++;else if(Gr(e,t))a+=` `,t++;else break;return a.length>0&&(n+=a,!0)}function s(){if(e[t]===`/`&&e[t+1]===`*`){for(;t<e.length&&!ui(e,t);)t++;return t+=2,!0}if(e[t]===`/`&&e[t+1]===`/`){for(;t<e.length&&e[t]!==`
`;)t++;return!0}return!1}function c(n){if(l(n)){if(Fr(e[t]))for(;t<e.length&&Ir(e[t]);)t++;return a(),!0}return!1}function l(n){o(!0);for(let r of n){let n=t+r.length;if(e.slice(t,n)===r)return t=n,!0}return!1}function u(r){return e[t]===r&&(n+=e[t],t++,!0)}function d(n){return e[t]===n&&(t++,!0)}function f(){return d(`\\`)}function p(){return a(),e[t]===`.`&&e[t+1]===`.`&&e[t+2]===`.`&&(t+=3,a(),d(`,`),!0)}function m(){if(e[t]===`{`){n+=`{`,t++,a(),d(`,`)&&a();let r=!0;for(;t<e.length&&e[t]!==`}`;){let o;if(r?o=!0:(o=u(`,`),o||(n=Qr(n,`,`)),a()),p(),!(_()||S(!0))){e[t]===`}`||e[t]===`{`||e[t]===`]`||e[t]===`[`||e[t]===void 0?r||(n=Zr(n,`,`)):re();break}a();let s=u(`:`),c=t>=e.length;s||(Br(e[t])||c?n=Qr(n,`:`):D()),i()||(s||c?n+=`null`:D()),r=!1}return e[t]===`}`?(n+=`}`,t++):n=Qr(n,`}`),!0}return!1}function h(){if(e[t]===`[`){n+=`[`,t++,a(),d(`,`)&&a();let r=!0;for(;t<e.length&&e[t]!==`]`;){if(r||u(`,`)||(n=Qr(n,`,`)),p(),!i()){r||(n=Zr(n,`,`));break}r=!1}return e[t]===`]`?(n+=`]`,t++):n=Qr(n,`]`),!0}return!1}function g(){let e=!0,t=!0;for(;t;)e?e=!1:u(`,`)||(n=Qr(n,`,`)),t=i();t||(n=Zr(n,`,`)),n=`[\n${n}\n]`}function _(){let r=arguments.length>0&&arguments[0]!==void 0&&arguments[0],i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:-1,o=e[t]===`\\`;o&&(t++,Kr(e[t])||te());let s=e[t]===`&`?ni(e.slice(t,t+12)):null,c=ri(s)||ii(s);if(Kr(e[t])||c){let l=Jr(e[t])?Jr:Xr(e[t])?Xr:Yr(e[t])?Yr:qr,u=t,d=n.length,p=`"`;for(t+=c&&s?s.length:1;;){if(t>=e.length){let i=w(t-1);return!r&&Pr(e.charAt(i))?(t=u,n=n.substring(0,d),_(!0)):(p=Qr(p,`"`),n+=p,!0)}if(t===i)return p=Qr(p,`"`),n+=p,!0;let m=c&&e[t]===`&`?ni(e.slice(t,t+12)):null;if(m&&s?m.char===s.char:l(e[t])){let i=t,o=p.length;if(p+=`"`,t+=m?m.length:1,n+=p,a(!1),r||t>=e.length||Pr(e[t])&&!oi(p,e[t])||Kr(e[t])&&!T(t)||Mr(e[t]))return v(),!0;e[t]===`\\`&&te();let s=w(i-1),c=e.charAt(s);if(c===`,`)return t=u,n=n.substring(0,d),_(!1,s);if(Pr(c))return t=u,n=n.substring(0,d),_(!0);n=n.substring(0,d),t=i+(m?m.length:1),p=`${p.substring(0,o)}\\${p.substring(o)}`}else if(r&&zr(e[t])){if(e[t-1]===`:`&&Lr.test(e.substring(u+1,t+2)))for(;t<e.length&&Rr.test(e[t]);)p+=e[t],t++;return p=Qr(p,`"`),n+=p,v(),!0}else if(m){let e=m.char;e===`"`?p+=`\\"`:Hr(e)?p+=si[e]:p+=e,t+=m.length}else if(e[t]===`\\`){let n=e.charAt(t+1);if(ci[n]!==void 0)p+=e.slice(t,t+2),t+=2;else if(n===`u`){let n=2;for(;n<6&&jr(e[t+n]);)n++;n===6?(p+=e.slice(t,t+6),t+=6):t+n>=e.length?t=e.length:ie()}else n===`
`?(p+=`\\n`,t+=2):(p+=n,t+=2)}else{let n=e.charAt(t);n===`"`&&e[t-1]!==`\\`?(p+=`\\${n}`,t++):Hr(n)?(p+=si[n],t++):(Nr(n)||ee(n),p+=n,t++)}o&&f()}}return!1}function v(){let r=!1;for(a();e[t]===`+`;){r=!0,t++,a(),n=Zr(n,`"`,!0);let e=n.length;n=_()?$r(n,e,1):Qr(n,`"`)}return r}function y(){let r=t,i=``,a=!1;for(e[t]===`-`&&(i+=e[t],t++,!Mr(e[t])&&E()&&(i+=`0`)),e[t]===`0`&&Mr(e[t+1])&&(a=!0);Mr(e[t]);)i+=e[t],t++;if(e[t]===`.`)for((i===``||i===`-`)&&(i+=`0`),i+=e[t],t++,Mr(e[t])||(i+=`0`);Mr(e[t]);)i+=e[t],t++;if(t>r){if(e[t]===`e`||e[t]===`E`)for(i===`-`&&(a=!0),i+=e[t],t++,(e[t]===`-`||e[t]===`+`)&&(i+=e[t],t++),Mr(e[t])||(i+=`0`);Mr(e[t]);)i+=e[t],t++;return E()?(n+=a?`"${e.substring(r,t)}"`:i,!0):(t=r,!1)}return!1}function b(){return x(`true`,`true`)||x(`false`,`false`)||x(`null`,`null`)||x(`True`,`true`)||x(`False`,`false`)||x(`None`,`null`)}function x(r,i){return e.slice(t,t+r.length)===r&&!Ir(e[t+r.length])&&(n+=i,t+=r.length,!0)}function S(r){let a=t;if(Fr(e[t])){for(;t<e.length&&Ir(e[t]);)t++;let n=t;for(;Ur(e,n);)n++;if(e[n]===`(`)return t=n+1,i(),e[t]===`)`&&(t++,e[t]===`;`&&t++),!0}for(;t<e.length&&!zr(e[t])&&!Kr(e[t])&&(!r||e[t]!==`:`);)t++;if(e[t-1]===`:`&&Lr.test(e.substring(a,t+2)))for(;t<e.length&&Rr.test(e[t]);)t++;if(t>a){for(;Ur(e,t-1)&&t>0;)t--;let r=e.slice(a,t);return n+=r===`undefined`?`null`:JSON.stringify(r),e[t]===`"`&&t++,!0}}function C(){if(e[t]===`/`){let r=t;for(t++;t<e.length&&(e[t]!==`/`||e[t-1]===`\\`);)t++;return t++,n+=JSON.stringify(e.substring(r,t)),!0}}function w(t){let n=t;for(;n>0&&Ur(e,n);)n--;return n}function T(t){let n=t+1;for(;n<e.length&&Ur(e,n);)n++;return n>=e.length||Pr(e[n])}function E(){return t>=e.length||Pr(e[t])||Ur(e,t)}function ee(e){throw new vr(`Invalid character ${JSON.stringify(e)}`,t)}function te(){throw new vr(`Unexpected character ${JSON.stringify(e[t])}`,t)}function ne(){throw new vr(`Unexpected end of json string`,e.length)}function re(){throw new vr(`Object key expected`,t)}function D(){throw new vr(`Colon expected`,t)}function ie(){throw new vr(`Invalid unicode character "${e.slice(t,t+6)}"`,t)}}function ui(e,t){return e[t]===`*`&&e[t+1]===`/`}var di=t(_r()),fi=NaN;function pi(e){return typeof e==`number`?e:S(e)?fi:+e}function mi(e,t){for(var n=-1,r=e==null?0:e.length,i=Array(r);++n<r;)i[n]=t(e[n],n,e);return i}var hi=1/0,gi=T?T.prototype:void 0,_i=gi?gi.toString:void 0;function vi(e){if(typeof e==`string`)return e;if(F(e))return mi(e,vi)+``;if(S(e))return _i?_i.call(e):``;var t=e+``;return t==`0`&&1/e==-hi?`-0`:t}function yi(e,t){return function(n,r){var i;if(n===void 0&&r===void 0)return t;if(n!==void 0&&(i=n),r!==void 0){if(i===void 0)return r;typeof n==`string`||typeof r==`string`?(n=vi(n),r=vi(r)):(n=pi(n),r=pi(r)),i=e(n,r)}return i}}var bi=yi(function(e,t){return e+t},0),xi=1/0,Si=17976931348623157e292;function Ci(e){return e?(e=v(e),e===xi||e===-xi?(e<0?-1:1)*Si:e===e?e:0):e===0?e:0}function wi(e){var t=Ci(e),n=t%1;return t===t?n?t-n:t:0}var Ti=`Expected a function`;function Ei(e,t){if(typeof t!=`function`)throw TypeError(Ti);return e=wi(e),function(){if(--e<1)return t.apply(this,arguments)}}var Di=Ne&&new Ne,Oi=Di?function(e,t){return Di.set(e,t),e}:Ee;function ki(e){return function(){var t=arguments;switch(t.length){case 0:return new e;case 1:return new e(t[0]);case 2:return new e(t[0],t[1]);case 3:return new e(t[0],t[1],t[2]);case 4:return new e(t[0],t[1],t[2],t[3]);case 5:return new e(t[0],t[1],t[2],t[3],t[4]);case 6:return new e(t[0],t[1],t[2],t[3],t[4],t[5]);case 7:return new e(t[0],t[1],t[2],t[3],t[4],t[5],t[6])}var n=Ge(e.prototype),r=e.apply(n,t);return te(r)?r:n}}var Ai=1;function ji(e,t,n){var r=t&Ai,i=ki(e);function a(){return(this&&this!==w&&this instanceof a?i:e).apply(r?n:this,arguments)}return a}var Mi=Math.max;function Ni(e,t,n,r){for(var i=-1,a=e.length,o=n.length,s=-1,c=t.length,l=Mi(a-o,0),u=Array(c+l),d=!r;++s<c;)u[s]=t[s];for(;++i<o;)(d||i<a)&&(u[n[i]]=e[i]);for(;l--;)u[s++]=e[i++];return u}var Pi=Math.max;function Fi(e,t,n,r){for(var i=-1,a=e.length,o=-1,s=n.length,c=-1,l=t.length,u=Pi(a-s,0),d=Array(u+l),f=!r;++i<u;)d[i]=e[i];for(var p=i;++c<l;)d[p+c]=t[c];for(;++o<s;)(f||i<a)&&(d[p+n[o]]=e[i++]);return d}function Ii(e,t){for(var n=e.length,r=0;n--;)e[n]===t&&++r;return r}function Li(){}var Ri=0xffffffff;function zi(e){this.__wrapped__=e,this.__actions__=[],this.__dir__=1,this.__filtered__=!1,this.__iteratees__=[],this.__takeCount__=Ri,this.__views__=[]}zi.prototype=Ge(Li.prototype),zi.prototype.constructor=zi;function Bi(){}var Vi=Di?function(e){return Di.get(e)}:Bi,Hi={},Ui=Object.prototype.hasOwnProperty;function Wi(e){for(var t=e.name+``,n=Hi[t],r=Ui.call(Hi,t)?n.length:0;r--;){var i=n[r],a=i.func;if(a==null||a==e)return i.name}return t}function Gi(e,t){this.__wrapped__=e,this.__actions__=[],this.__chain__=!!t,this.__index__=0,this.__values__=void 0}Gi.prototype=Ge(Li.prototype),Gi.prototype.constructor=Gi;function Ki(e){if(e instanceof zi)return e.clone();var t=new Gi(e.__wrapped__,e.__chain__);return t.__actions__=Ye(e.__actions__),t.__index__=e.__index__,t.__values__=e.__values__,t}var qi=Object.prototype.hasOwnProperty;function L(e){if(E(e)&&!F(e)&&!(e instanceof zi)){if(e instanceof Gi)return e;if(qi.call(e,`__wrapped__`))return Ki(e)}return new Gi(e)}L.prototype=Li.prototype,L.prototype.constructor=L;function Ji(e){var t=Wi(e),n=L[t];if(typeof n!=`function`||!(t in zi.prototype))return!1;if(e===n)return!0;var r=Vi(n);return!!r&&e===r[0]}var Yi=Oe(Oi),Xi=/\{\n\/\* \[wrapped with (.+)\] \*/,Zi=/,? & /;function Qi(e){var t=e.match(Xi);return t?t[1].split(Zi):[]}var $i=/\{(?:\n\/\* \[wrapped with .+\] \*\/)?\n?/;function ea(e,t){var n=t.length;if(!n)return e;var r=n-1;return t[r]=(n>1?`& `:``)+t[r],t=t.join(n>2?`, `:` `),e.replace($i,`{
/* [wrapped with `+t+`] */
`)}function ta(e,t,n,r){for(var i=e.length,a=n+(r?1:-1);r?a--:++a<i;)if(t(e[a],a,e))return a;return-1}function na(e){return e!==e}function ra(e,t,n){for(var r=n-1,i=e.length;++r<i;)if(e[r]===t)return r;return-1}function ia(e,t,n){return t===t?ra(e,t,n):ta(e,na,n)}function aa(e,t){return!!(e!=null&&e.length)&&ia(e,t,0)>-1}var oa=[[`ary`,128],[`bind`,1],[`bindKey`,2],[`curry`,8],[`curryRight`,16],[`flip`,512],[`partial`,32],[`partialRight`,64],[`rearg`,256]];function sa(e,t){return be(oa,function(n){var r=`_.`+n[0];t&n[1]&&!aa(e,r)&&e.push(r)}),e.sort()}function ca(e,t,n){var r=t+``;return ge(e,ea(r,sa(Qi(r),n)))}var la=1,ua=2,da=4,fa=8,pa=32,ma=64;function ha(e,t,n,r,i,a,o,s,c,l){var u=t&fa,d=u?o:void 0,f=u?void 0:o,p=u?a:void 0,m=u?void 0:a;t|=u?pa:ma,t&=~(u?ma:pa),t&da||(t&=~(la|ua));var h=[e,t,i,p,d,m,f,s,c,l],g=n.apply(void 0,h);return Ji(e)&&Yi(g,h),g.placeholder=r,ca(g,e,t)}function ga(e){return e.placeholder}var _a=Math.min;function va(e,t){for(var n=e.length,r=_a(t.length,n),i=Ye(e);r--;){var a=t[r];e[r]=N(a,n)?i[a]:void 0}return e}var ya=`__lodash_placeholder__`;function ba(e,t){for(var n=-1,r=e.length,i=0,a=[];++n<r;){var o=e[n];(o===t||o===ya)&&(e[n]=ya,a[i++]=n)}return a}var xa=1,Sa=2,Ca=8,wa=16,Ta=128,Ea=512;function Da(e,t,n,r,i,a,o,s,c,l){var u=t&Ta,d=t&xa,f=t&Sa,p=t&(Ca|wa),m=t&Ea,h=f?void 0:ki(e);function g(){for(var _=arguments.length,v=Array(_),y=_;y--;)v[y]=arguments[y];if(p)var b=ga(g),x=Ii(v,b);if(r&&(v=Ni(v,r,i,p)),a&&(v=Fi(v,a,o,p)),_-=x,p&&_<l){var S=ba(v,b);return ha(e,t,Da,g.placeholder,n,v,S,s,c,l-_)}var C=d?n:this,T=f?C[e]:e;return _=v.length,s?v=va(v,s):m&&_>1&&v.reverse(),u&&c<_&&(v.length=c),this&&this!==w&&this instanceof g&&(T=h||ki(T)),T.apply(C,v)}return g}function Oa(e,t,n){var r=ki(e);function i(){for(var a=arguments.length,o=Array(a),s=a,c=ga(i);s--;)o[s]=arguments[s];var l=a<3&&o[0]!==c&&o[a-1]!==c?[]:ba(o,c);if(a-=l.length,a<n)return ha(e,t,Da,i.placeholder,void 0,o,l,void 0,void 0,n-a);var u=this&&this!==w&&this instanceof i?r:e;return ze(u,this,o)}return i}var ka=1;function Aa(e,t,n,r){var i=t&ka,a=ki(e);function o(){for(var t=-1,s=arguments.length,c=-1,l=r.length,u=Array(l+s),d=this&&this!==w&&this instanceof o?a:e;++c<l;)u[c]=r[c];for(;s--;)u[c++]=arguments[++t];return ze(d,i?n:this,u)}return o}var ja=`__lodash_placeholder__`,Ma=1,Na=2,Pa=4,Fa=8,Ia=128,La=256,Ra=Math.min;function za(e,t){var n=e[1],r=t[1],i=n|r,a=i<(Ma|Na|Ia),o=r==Ia&&n==Fa||r==Ia&&n==La&&e[7].length<=t[8]||r==(Ia|La)&&t[7].length<=t[8]&&n==Fa;if(!(a||o))return e;r&Ma&&(e[2]=t[2],i|=n&Ma?0:Pa);var s=t[3];if(s){var c=e[3];e[3]=c?Ni(c,s,t[4]):s,e[4]=c?ba(e[3],ja):t[4]}return s=t[5],s&&(c=e[5],e[5]=c?Fi(c,s,t[6]):s,e[6]=c?ba(e[5],ja):t[6]),s=t[7],s&&(e[7]=s),r&Ia&&(e[8]=e[8]==null?t[8]:Ra(e[8],t[8])),e[9]??=t[9],e[0]=t[0],e[1]=i,e}var Ba=`Expected a function`,Va=1,Ha=2,Ua=8,Wa=16,Ga=32,Ka=64,qa=Math.max;function Ja(e,t,n,r,i,a,o,s){var c=t&Ha;if(!c&&typeof e!=`function`)throw TypeError(Ba);var l=r?r.length:0;if(l||(t&=~(Ga|Ka),r=i=void 0),o=o===void 0?o:qa(wi(o),0),s=s===void 0?s:wi(s),l-=i?i.length:0,t&Ka){var u=r,d=i;r=i=void 0}var f=c?void 0:Vi(e),p=[e,t,n,r,i,u,d,a,o,s];if(f&&za(p,f),e=p[0],t=p[1],n=p[2],r=p[3],i=p[4],s=p[9]=p[9]===void 0?c?0:e.length:qa(p[9]-l,0),!s&&t&(Ua|Wa)&&(t&=~(Ua|Wa)),!t||t==Va)var m=ji(e,t,n);else m=t==Ua||t==Wa?Oa(e,t,s):(t==Ga||t==(Va|Ga))&&!i.length?Aa(e,t,n,r):Da.apply(void 0,p);return ca((f?Oi:Yi)(m,p),e,t)}var Ya=128;function Xa(e,t,n){return t=n?void 0:t,t=e&&t==null?e.length:t,Ja(e,Ya,void 0,void 0,void 0,void 0,t)}var Za=Object.prototype.hasOwnProperty,Qa=D(function(e,t){if(tt(t)||se(t))ue(t,re(t),e);else for(var n in t)Za.call(t,n)&&Ue(e,n,t[n])}),$a=D(function(e,t){ue(t,Fe(t),e)}),eo=D(function(e,t,n,r){ue(t,Fe(t),e,r)}),to=D(function(e,t,n,r){ue(t,re(t),e,r)}),no=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,ro=/^\w*$/;function io(e,t){if(F(e))return!1;var n=typeof e;return n==`number`||n==`symbol`||n==`boolean`||e==null||S(e)?!0:ro.test(e)||!no.test(e)||t!=null&&e in Object(t)}var ao=`Expected a function`;function oo(e,t){if(typeof e!=`function`||t!=null&&typeof t!=`function`)throw TypeError(ao);var n=function(){var r=arguments,i=t?t.apply(this,r):r[0],a=n.cache;if(a.has(i))return a.get(i);var o=e.apply(this,r);return n.cache=a.set(i,o)||a,o};return n.cache=new(oo.Cache||me),n}oo.Cache=me;var so=500;function co(e){var t=oo(e,function(e){return n.size===so&&n.clear(),e}),n=t.cache;return t}var lo=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,uo=/\\(\\)?/g,fo=co(function(e){var t=[];return e.charCodeAt(0)===46&&t.push(``),e.replace(lo,function(e,n,r,i){t.push(r?i.replace(uo,`$1`):n||e)}),t});function po(e){return e==null?``:vi(e)}function mo(e,t){return F(e)?e:io(e,t)?[e]:fo(po(e))}var ho=1/0;function go(e){if(typeof e==`string`||S(e))return e;var t=e+``;return t==`0`&&1/e==-ho?`-0`:t}function _o(e,t){t=mo(t,e);for(var n=0,r=t.length;e!=null&&n<r;)e=e[go(t[n++])];return n&&n==r?e:void 0}function vo(e,t,n){var r=e==null?void 0:_o(e,t);return r===void 0?n:r}function yo(e,t){for(var n=-1,r=t.length,i=Array(r),a=e==null;++n<r;)i[n]=a?void 0:vo(e,t[n]);return i}var bo=T?T.isConcatSpreadable:void 0;function xo(e){return F(e)||de(e)||!!(bo&&e&&e[bo])}function So(e,t,n,r,i){var a=-1,o=e.length;for(n||=xo,i||=[];++a<o;){var s=e[a];t>0&&n(s)?t>1?So(s,t-1,n,r,i):ae(i,s):r||(i[i.length]=s)}return i}function Co(e){return e!=null&&e.length?So(e,1):[]}function wo(e){return ge(oe(e,void 0,Co),e+``)}var To=wo(yo),Eo=`[object DOMException]`,Do=`[object Error]`;function Oo(e){if(!E(e))return!1;var t=ee(e);return t==Do||t==Eo||typeof e.message==`string`&&typeof e.name==`string`&&!j(e)}var ko=M(function(e,t){try{return ze(e,void 0,t)}catch(e){return Oo(e)?e:Error(e)}}),Ao=`Expected a function`;function jo(e,t){var n;if(typeof t!=`function`)throw TypeError(Ao);return e=wi(e),function(){return--e>0&&(n=t.apply(this,arguments)),e<=1&&(t=void 0),n}}var Mo=1,No=32,Po=M(function(e,t,n){var r=Mo;if(n.length){var i=ba(n,ga(Po));r|=No}return Ja(e,r,t,n,i)});Po.placeholder={};var Fo=wo(function(e,t){return be(t,function(t){t=go(t),P(e,t,Po(e[t],e))}),e}),Io=1,Lo=2,Ro=32,zo=M(function(e,t,n){var r=Io|Lo;if(n.length){var i=ba(n,ga(zo));r|=Ro}return Ja(t,r,e,n,i)});zo.placeholder={};function Bo(e,t,n){var r=-1,i=e.length;t<0&&(t=-t>i?0:i+t),n=n>i?i:n,n<0&&(n+=i),i=t>n?0:n-t>>>0,t>>>=0;for(var a=Array(i);++r<i;)a[r]=e[r+t];return a}function Vo(e,t,n){var r=e.length;return n=n===void 0?r:n,!t&&n>=r?e:Bo(e,t,n)}var Ho=RegExp(`[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]`);function Uo(e){return Ho.test(e)}function Wo(e){return e.split(``)}var Go=`\\ud800-\\udfff`,Ko=`\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff`,qo=`\\ufe0e\\ufe0f`,Jo=`[`+Go+`]`,Yo=`[`+Ko+`]`,Xo=`\\ud83c[\\udffb-\\udfff]`,Zo=`(?:`+Yo+`|`+Xo+`)`,Qo=`[^`+Go+`]`,$o=`(?:\\ud83c[\\udde6-\\uddff]){2}`,es=`[\\ud800-\\udbff][\\udc00-\\udfff]`,ts=`\\u200d`,ns=Zo+`?`,rs=`[`+qo+`]?`,is=`(?:`+ts+`(?:`+[Qo,$o,es].join(`|`)+`)`+rs+ns+`)*`,as=rs+ns+is,os=`(?:`+[Qo+Yo+`?`,Yo,$o,es,Jo].join(`|`)+`)`,ss=RegExp(Xo+`(?=`+Xo+`)|`+os+as,`g`);function cs(e){return e.match(ss)||[]}function ls(e){return Uo(e)?cs(e):Wo(e)}function us(e){return function(t){t=po(t);var n=Uo(t)?ls(t):void 0,r=n?n[0]:t.charAt(0),i=n?Vo(n,1).join(``):t.slice(1);return r[e]()+i}}var ds=us(`toUpperCase`);function fs(e){return ds(po(e).toLowerCase())}function ps(e,t,n,r){var i=-1,a=e==null?0:e.length;for(r&&a&&(n=e[++i]);++i<a;)n=t(n,e[i],i,e);return n}function ms(e){return function(t){return e?.[t]}}var hs=ms({À:`A`,Á:`A`,Â:`A`,Ã:`A`,Ä:`A`,Å:`A`,à:`a`,á:`a`,â:`a`,ã:`a`,ä:`a`,å:`a`,Ç:`C`,ç:`c`,Ð:`D`,ð:`d`,È:`E`,É:`E`,Ê:`E`,Ë:`E`,è:`e`,é:`e`,ê:`e`,ë:`e`,Ì:`I`,Í:`I`,Î:`I`,Ï:`I`,ì:`i`,í:`i`,î:`i`,ï:`i`,Ñ:`N`,ñ:`n`,Ò:`O`,Ó:`O`,Ô:`O`,Õ:`O`,Ö:`O`,Ø:`O`,ò:`o`,ó:`o`,ô:`o`,õ:`o`,ö:`o`,ø:`o`,Ù:`U`,Ú:`U`,Û:`U`,Ü:`U`,ù:`u`,ú:`u`,û:`u`,ü:`u`,Ý:`Y`,ý:`y`,ÿ:`y`,Æ:`Ae`,æ:`ae`,Þ:`Th`,þ:`th`,ß:`ss`,Ā:`A`,Ă:`A`,Ą:`A`,ā:`a`,ă:`a`,ą:`a`,Ć:`C`,Ĉ:`C`,Ċ:`C`,Č:`C`,ć:`c`,ĉ:`c`,ċ:`c`,č:`c`,Ď:`D`,Đ:`D`,ď:`d`,đ:`d`,Ē:`E`,Ĕ:`E`,Ė:`E`,Ę:`E`,Ě:`E`,ē:`e`,ĕ:`e`,ė:`e`,ę:`e`,ě:`e`,Ĝ:`G`,Ğ:`G`,Ġ:`G`,Ģ:`G`,ĝ:`g`,ğ:`g`,ġ:`g`,ģ:`g`,Ĥ:`H`,Ħ:`H`,ĥ:`h`,ħ:`h`,Ĩ:`I`,Ī:`I`,Ĭ:`I`,Į:`I`,İ:`I`,ĩ:`i`,ī:`i`,ĭ:`i`,į:`i`,ı:`i`,Ĵ:`J`,ĵ:`j`,Ķ:`K`,ķ:`k`,ĸ:`k`,Ĺ:`L`,Ļ:`L`,Ľ:`L`,Ŀ:`L`,Ł:`L`,ĺ:`l`,ļ:`l`,ľ:`l`,ŀ:`l`,ł:`l`,Ń:`N`,Ņ:`N`,Ň:`N`,Ŋ:`N`,ń:`n`,ņ:`n`,ň:`n`,ŋ:`n`,Ō:`O`,Ŏ:`O`,Ő:`O`,ō:`o`,ŏ:`o`,ő:`o`,Ŕ:`R`,Ŗ:`R`,Ř:`R`,ŕ:`r`,ŗ:`r`,ř:`r`,Ś:`S`,Ŝ:`S`,Ş:`S`,Š:`S`,ś:`s`,ŝ:`s`,ş:`s`,š:`s`,Ţ:`T`,Ť:`T`,Ŧ:`T`,ţ:`t`,ť:`t`,ŧ:`t`,Ũ:`U`,Ū:`U`,Ŭ:`U`,Ů:`U`,Ű:`U`,Ų:`U`,ũ:`u`,ū:`u`,ŭ:`u`,ů:`u`,ű:`u`,ų:`u`,Ŵ:`W`,ŵ:`w`,Ŷ:`Y`,ŷ:`y`,Ÿ:`Y`,Ź:`Z`,Ż:`Z`,Ž:`Z`,ź:`z`,ż:`z`,ž:`z`,Ĳ:`IJ`,ĳ:`ij`,Œ:`Oe`,œ:`oe`,ŉ:`'n`,ſ:`s`}),gs=/[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,_s=RegExp(`[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]`,`g`);function vs(e){return e=po(e),e&&e.replace(gs,hs).replace(_s,``)}var ys=/[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g;function bs(e){return e.match(ys)||[]}var xs=/[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/;function Ss(e){return xs.test(e)}var Cs=`\\ud800-\\udfff`,ws=`\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff`,Ts=`\\u2700-\\u27bf`,Es=`a-z\\xdf-\\xf6\\xf8-\\xff`,Ds=`\\xac\\xb1\\xd7\\xf7`,Os=`\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf`,ks=`\\u2000-\\u206f`,As=` \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000`,js=`A-Z\\xc0-\\xd6\\xd8-\\xde`,Ms=`\\ufe0e\\ufe0f`,Ns=Ds+Os+ks+As,Ps=`['’]`,Fs=`[`+Ns+`]`,Is=`[`+ws+`]`,Ls=`\\d+`,Rs=`[`+Ts+`]`,zs=`[`+Es+`]`,Bs=`[^`+Cs+Ns+Ls+Ts+Es+js+`]`,Vs=`(?:`+Is+`|\\ud83c[\\udffb-\\udfff])`,Hs=`[^`+Cs+`]`,Us=`(?:\\ud83c[\\udde6-\\uddff]){2}`,Ws=`[\\ud800-\\udbff][\\udc00-\\udfff]`,Gs=`[`+js+`]`,Ks=`\\u200d`,qs=`(?:`+zs+`|`+Bs+`)`,Js=`(?:`+Gs+`|`+Bs+`)`,Ys=`(?:`+Ps+`(?:d|ll|m|re|s|t|ve))?`,Xs=`(?:`+Ps+`(?:D|LL|M|RE|S|T|VE))?`,Zs=Vs+`?`,Qs=`[`+Ms+`]?`,$s=`(?:`+Ks+`(?:`+[Hs,Us,Ws].join(`|`)+`)`+Qs+Zs+`)*`,ec=`\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])`,tc=`\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])`,nc=Qs+Zs+$s,rc=`(?:`+[Rs,Us,Ws].join(`|`)+`)`+nc,ic=RegExp([Gs+`?`+zs+`+`+Ys+`(?=`+[Fs,Gs,`$`].join(`|`)+`)`,Js+`+`+Xs+`(?=`+[Fs,Gs+qs,`$`].join(`|`)+`)`,Gs+`?`+qs+`+`+Ys,Gs+`+`+Xs,tc,ec,Ls,rc].join(`|`),`g`);function ac(e){return e.match(ic)||[]}function oc(e,t,n){return e=po(e),t=n?void 0:t,t===void 0?Ss(e)?ac(e):bs(e):e.match(t)||[]}var sc=RegExp(`['’]`,`g`);function cc(e){return function(t){return ps(oc(vs(t).replace(sc,``)),e,``)}}var lc=cc(function(e,t,n){return t=t.toLowerCase(),e+(n?fs(t):t)});function uc(){if(!arguments.length)return[];var e=arguments[0];return F(e)?e:[e]}var dc=w.isFinite,fc=Math.min;function pc(e){var t=Math[e];return function(e,n){if(e=v(e),n=n==null?0:fc(wi(n),292),n&&dc(e)){var r=(po(e)+`e`).split(`e`);return r=(po(t(r[0]+`e`+(+r[1]+n)))+`e`).split(`e`),+(r[0]+`e`+(+r[1]-n))}return t(e)}}var mc=pc(`ceil`);function hc(e){var t=L(e);return t.__chain__=!0,t}var gc=Math.ceil,_c=Math.max;function vc(e,t,n){t=(n?ye(e,t,n):t===void 0)?1:_c(wi(t),0);var r=e==null?0:e.length;if(!r||t<1)return[];for(var i=0,a=0,o=Array(gc(r/t));i<r;)o[a++]=Bo(e,i,i+=t);return o}function yc(e,t,n){return e===e&&(n!==void 0&&(e=e<=n?e:n),t!==void 0&&(e=e>=t?e:t)),e}function bc(e,t,n){return n===void 0&&(n=t,t=void 0),n!==void 0&&(n=v(n),n=n===n?n:0),t!==void 0&&(t=v(t),t=t===t?t:0),yc(v(e),t,n)}var xc=4;function Sc(e){return je(e,xc)}var Cc=1,wc=4;function Tc(e,t){return t=typeof t==`function`?t:void 0,je(e,Cc|wc,t)}var Ec=4;function Dc(e,t){return t=typeof t==`function`?t:void 0,je(e,Ec,t)}function Oc(){return new Gi(this.value(),this.__chain__)}function kc(e){for(var t=-1,n=e==null?0:e.length,r=0,i=[];++t<n;){var a=e[t];a&&(i[r++]=a)}return i}function Ac(){var e=arguments.length;if(!e)return[];for(var t=Array(e-1),n=arguments[0],r=e;r--;)t[r-1]=arguments[r];return ae(F(n)?Ye(n):[n],So(t,1))}var jc=1,Mc=2;function Nc(e,t,n,r){var i=n.length,a=i,o=!r;if(e==null)return!a;for(e=Object(e);i--;){var s=n[i];if(o&&s[2]?s[1]!==e[s[0]]:!(s[0]in e))return!1}for(;++i<a;){s=n[i];var c=s[0],l=e[c],u=s[1];if(o&&s[2]){if(l===void 0&&!(c in e))return!1}else{var d=new Qe;if(r)var f=r(l,u,c,e,t,d);if(!(f===void 0?Te(u,l,jc|Mc,r,d):f))return!1}}return!0}function Pc(e){return e===e&&!te(e)}function Fc(e){for(var t=re(e),n=t.length;n--;){var r=t[n],i=e[r];t[n]=[r,i,Pc(i)]}return t}function Ic(e,t){return function(n){return n!=null&&n[e]===t&&(t!==void 0||e in Object(n))}}function Lc(e){var t=Fc(e);return t.length==1&&t[0][2]?Ic(t[0][0],t[0][1]):function(n){return n===e||Nc(n,e,t)}}function Rc(e,t){return e!=null&&t in Object(e)}function zc(e,t,n){t=mo(t,e);for(var r=-1,i=t.length,a=!1;++r<i;){var o=go(t[r]);if(!(a=e!=null&&n(e,o)))break;e=e[o]}return a||++r!=i?a:(i=e==null?0:e.length,!!i&&ve(i)&&N(o,i)&&(F(e)||de(e)))}function Bc(e,t){return e!=null&&zc(e,t,Rc)}var Vc=1,Hc=2;function Uc(e,t){return io(e)&&Pc(t)?Ic(go(e),t):function(n){var r=vo(n,e);return r===void 0&&r===t?Bc(n,e):Te(t,r,Vc|Hc)}}function Wc(e){return function(t){return t?.[e]}}function Gc(e){return function(t){return _o(t,e)}}function Kc(e){return io(e)?Wc(go(e)):Gc(e)}function qc(e){return typeof e==`function`?e:e==null?Ee:typeof e==`object`?F(e)?Uc(e[0],e[1]):Lc(e):Kc(e)}var Jc=`Expected a function`;function Yc(e){var t=e==null?0:e.length,n=qc;return e=t?mi(e,function(e){if(typeof e[1]!=`function`)throw TypeError(Jc);return[n(e[0]),e[1]]}):[],M(function(n){for(var r=-1;++r<t;){var i=e[r];if(ze(i[0],this,n))return ze(i[1],this,n)}})}function Xc(e,t,n){var r=n.length;if(e==null)return!r;for(e=Object(e);r--;){var i=n[r],a=t[i],o=e[i];if(o===void 0&&!(i in e)||!a(o))return!1}return!0}function Zc(e){var t=re(e);return function(n){return Xc(n,e,t)}}var Qc=1;function $c(e){return Zc(je(e,Qc))}function el(e,t){return t==null||Xc(e,t,re(t))}function tl(e,t,n,r){for(var i=-1,a=e==null?0:e.length;++i<a;){var o=e[i];t(r,o,n(o),e)}return r}function nl(e,t){return e&&Be(e,t,re)}function rl(e,t){return function(n,r){if(n==null)return n;if(!se(n))return e(n,r);for(var i=n.length,a=t?i:-1,o=Object(n);(t?a--:++a<i)&&r(o[a],a,o)!==!1;);return n}}var il=rl(nl);function al(e,t,n,r){return il(e,function(e,i,a){t(r,e,n(e),a)}),r}function ol(e,t){return function(n,r){var i=F(n)?tl:al,a=t?t():{};return i(n,e,qc(r,2),a)}}var sl=Object.prototype.hasOwnProperty,cl=ol(function(e,t,n){sl.call(e,n)?++e[n]:P(e,n,1)});function ll(e,t){var n=Ge(e);return t==null?n:ie(n,t)}var ul=8;function dl(e,t,n){t=n?void 0:t;var r=Ja(e,ul,void 0,void 0,void 0,void 0,void 0,t);return r.placeholder=dl.placeholder,r}dl.placeholder={};var fl=16;function pl(e,t,n){t=n?void 0:t;var r=Ja(e,fl,void 0,void 0,void 0,void 0,void 0,t);return r.placeholder=pl.placeholder,r}pl.placeholder={};function ml(e,t){return e==null||e!==e?t:e}var hl=Object.prototype,gl=hl.hasOwnProperty,_l=M(function(e,t){e=Object(e);var n=-1,r=t.length,i=r>2?t[2]:void 0;for(i&&ye(t[0],t[1],i)&&(r=1);++n<r;)for(var a=t[n],o=Fe(a),s=-1,c=o.length;++s<c;){var l=o[s],u=e[l];(u===void 0||le(u,hl[l])&&!gl.call(e,l))&&(e[l]=a[l])}return e});function vl(e,t,n,r,i,a){return te(e)&&te(t)&&(a.set(t,e),We(e,t,void 0,vl,a),a.delete(t)),e}var yl=D(function(e,t,n,r){We(e,t,n,r)}),bl=M(function(e){return e.push(void 0,vl),ze(yl,void 0,e)}),xl=`Expected a function`;function Sl(e,t,n){if(typeof e!=`function`)throw TypeError(xl);return setTimeout(function(){e.apply(void 0,n)},t)}var Cl=M(function(e,t){return Sl(e,1,t)}),wl=M(function(e,t,n){return Sl(e,v(t)||0,n)});function Tl(e,t,n){for(var r=-1,i=e==null?0:e.length;++r<i;)if(n(t,e[r]))return!0;return!1}var El=200;function Dl(e,t,n,r){var i=-1,a=aa,o=!0,s=e.length,c=[],l=t.length;if(!s)return c;n&&(t=mi(t,he(n))),r?(a=Tl,o=!1):t.length>=El&&(a=De,o=!1,t=new He(t));e:for(;++i<s;){var u=e[i],d=n==null?u:n(u);if(u=r||u!==0?u:0,o&&d===d){for(var f=l;f--;)if(t[f]===d)continue e;c.push(u)}else a(t,d,r)||c.push(u)}return c}var Ol=M(function(e,t){return Se(e)?Dl(e,So(t,1,Se,!0)):[]});function kl(e){var t=e==null?0:e.length;return t?e[t-1]:void 0}var Al=M(function(e,t){var n=kl(t);return Se(n)&&(n=void 0),Se(e)?Dl(e,So(t,1,Se,!0),qc(n,2)):[]}),jl=M(function(e,t){var n=kl(t);return Se(n)&&(n=void 0),Se(e)?Dl(e,So(t,1,Se,!0),void 0,n):[]}),Ml=yi(function(e,t){return e/t},1);function Nl(e,t,n){var r=e==null?0:e.length;return r?(t=n||t===void 0?1:wi(t),Bo(e,t<0?0:t,r)):[]}function Pl(e,t,n){var r=e==null?0:e.length;return r?(t=n||t===void 0?1:wi(t),t=r-t,Bo(e,0,t<0?0:t)):[]}function Fl(e,t,n,r){for(var i=e.length,a=r?i:-1;(r?a--:++a<i)&&t(e[a],a,e););return n?Bo(e,r?0:a,r?a+1:i):Bo(e,r?a+1:0,r?i:a)}function Il(e,t){return e&&e.length?Fl(e,qc(t,3),!0,!0):[]}function Ll(e,t){return e&&e.length?Fl(e,qc(t,3),!0):[]}function Rl(e){return typeof e==`function`?e:Ee}function zl(e,t){return(F(e)?be:il)(e,Rl(t))}function Bl(e,t){for(var n=e==null?0:e.length;n--&&t(e[n],n,e)!==!1;);return e}var Vl=Ke(!0);function Hl(e,t){return e&&Vl(e,t,re)}var Ul=rl(Hl,!0);function Wl(e,t){return(F(e)?Bl:Ul)(e,Rl(t))}function Gl(e,t,n){e=po(e),t=vi(t);var r=e.length;n=n===void 0?r:yc(wi(n),0,r);var i=n;return n-=t.length,n>=0&&e.slice(n,i)==t}function Kl(e,t){return mi(t,function(t){return[t,e[t]]})}function ql(e){var t=-1,n=Array(e.size);return e.forEach(function(e){n[++t]=[e,e]}),n}var Jl=`[object Map]`,Yl=`[object Set]`;function Xl(e){return function(t){var n=Ze(t);return n==Jl?Xe(t):n==Yl?ql(t):Kl(t,e(t))}}var Zl=Xl(re),Ql=Xl(Fe),$l=ms({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`}),eu=/[&<>"']/g,tu=RegExp(eu.source);function nu(e){return e=po(e),e&&tu.test(e)?e.replace(eu,$l):e}var ru=/[\\^$.*+?()[\]{}|]/g,iu=RegExp(ru.source);function au(e){return e=po(e),e&&iu.test(e)?e.replace(ru,`\\$&`):e}function ou(e,t){for(var n=-1,r=e==null?0:e.length;++n<r;)if(!t(e[n],n,e))return!1;return!0}function su(e,t){var n=!0;return il(e,function(e,r,i){return n=!!t(e,r,i),n}),n}function cu(e,t,n){var r=F(e)?ou:su;return n&&ye(e,t,n)&&(t=void 0),r(e,qc(t,3))}var lu=0xffffffff;function uu(e){return e?yc(wi(e),0,lu):0}function du(e,t,n,r){var i=e.length;for(n=wi(n),n<0&&(n=-n>i?0:i+n),r=r===void 0||r>i?i:wi(r),r<0&&(r+=i),r=n>r?0:uu(r);n<r;)e[n++]=t;return e}function fu(e,t,n,r){var i=e==null?0:e.length;return i?(n&&typeof n!=`number`&&ye(e,t,n)&&(n=0,r=i),du(e,t,n,r)):[]}function pu(e,t){var n=[];return il(e,function(e,r,i){t(e,r,i)&&n.push(e)}),n}function mu(e,t){return(F(e)?_e:pu)(e,qc(t,3))}function hu(e){return function(t,n,r){var i=Object(t);if(!se(t)){var a=qc(n,3);t=re(t),n=function(e){return a(i[e],e,i)}}var o=e(t,n,r);return o>-1?i[a?t[o]:o]:void 0}}var gu=Math.max;function _u(e,t,n){var r=e==null?0:e.length;if(!r)return-1;var i=n==null?0:wi(n);return i<0&&(i=gu(r+i,0)),ta(e,qc(t,3),i)}var vu=hu(_u);function yu(e,t,n){var r;return n(e,function(e,n,i){if(t(e,n,i))return r=n,!1}),r}function bu(e,t){return yu(e,qc(t,3),nl)}var xu=Math.max,Su=Math.min;function Cu(e,t,n){var r=e==null?0:e.length;if(!r)return-1;var i=r-1;return n!==void 0&&(i=wi(n),i=n<0?xu(r+i,0):Su(i,r-1)),ta(e,qc(t,3),i,!0)}var wu=hu(Cu);function Tu(e,t){return yu(e,qc(t,3),Hl)}function Eu(e){return e&&e.length?e[0]:void 0}function Du(e,t){var n=-1,r=se(e)?Array(e.length):[];return il(e,function(e,i,a){r[++n]=t(e,i,a)}),r}function Ou(e,t){return(F(e)?mi:Du)(e,qc(t,3))}function ku(e,t){return So(Ou(e,t),1)}var Au=1/0;function ju(e,t){return So(Ou(e,t),Au)}function Mu(e,t,n){return n=n===void 0?1:wi(n),So(Ou(e,t),n)}var Nu=1/0;function Pu(e){return e!=null&&e.length?So(e,Nu):[]}function Fu(e,t){return e!=null&&e.length?(t=t===void 0?1:wi(t),So(e,t)):[]}var Iu=512;function Lu(e){return Ja(e,Iu)}var Ru=pc(`floor`),zu=`Expected a function`,Bu=8,Vu=32,Hu=128,Uu=256;function Wu(e){return wo(function(t){var n=t.length,r=n,i=Gi.prototype.thru;for(e&&t.reverse();r--;){var a=t[r];if(typeof a!=`function`)throw TypeError(zu);if(i&&!o&&Wi(a)==`wrapper`)var o=new Gi([],!0)}for(r=o?r:n;++r<n;){a=t[r];var s=Wi(a),c=s==`wrapper`?Vi(a):void 0;o=c&&Ji(c[0])&&c[1]==(Hu|Bu|Vu|Uu)&&!c[4].length&&c[9]==1?o[Wi(c[0])].apply(o,c[3]):a.length==1&&Ji(a)?o[s]():o.thru(a)}return function(){var e=arguments,r=e[0];if(o&&e.length==1&&F(r))return o.plant(r).value();for(var i=0,a=n?t[i].apply(this,e):r;++i<n;)a=t[i].call(this,a);return a}})}var Gu=Wu(),Ku=Wu(!0);function qu(e,t){return e==null?e:Be(e,Rl(t),Fe)}function Ju(e,t){return e==null?e:Vl(e,Rl(t),Fe)}function Yu(e,t){return e&&nl(e,Rl(t))}function Xu(e,t){return e&&Hl(e,Rl(t))}function Zu(e){for(var t=-1,n=e==null?0:e.length,r={};++t<n;){var i=e[t];P(r,i[0],i[1])}return r}function Qu(e,t){return _e(t,function(t){return qe(e[t])})}function $u(e){return e==null?[]:Qu(e,re(e))}function ed(e){return e==null?[]:Qu(e,Fe(e))}var td=Object.prototype.hasOwnProperty,nd=ol(function(e,t,n){td.call(e,n)?e[n].push(t):P(e,n,[t])});function rd(e,t){return e>t}function id(e){return function(t,n){return(typeof t!=`string`||typeof n!=`string`)&&(t=v(t),n=v(n)),e(t,n)}}var ad=id(rd),od=id(function(e,t){return e>=t}),sd=Object.prototype.hasOwnProperty;function cd(e,t){return e!=null&&sd.call(e,t)}function ld(e,t){return e!=null&&zc(e,t,cd)}var ud=Math.max,dd=Math.min;function fd(e,t,n){return e>=dd(t,n)&&e<ud(t,n)}function pd(e,t,n){return t=Ci(t),n===void 0?(n=t,t=0):n=Ci(n),e=v(e),fd(e,t,n)}var md=`[object String]`;function hd(e){return typeof e==`string`||!F(e)&&E(e)&&ee(e)==md}function gd(e,t){return mi(t,function(t){return e[t]})}function _d(e){return e==null?[]:gd(e,re(e))}var vd=Math.max;function yd(e,t,n,r){e=se(e)?e:_d(e),n=n&&!r?wi(n):0;var i=e.length;return n<0&&(n=vd(i+n,0)),hd(e)?n<=i&&e.indexOf(t,n)>-1:!!i&&ia(e,t,n)>-1}var bd=Math.max;function xd(e,t,n){var r=e==null?0:e.length;if(!r)return-1;var i=n==null?0:wi(n);return i<0&&(i=bd(r+i,0)),ia(e,t,i)}function Sd(e){return e!=null&&e.length?Bo(e,0,-1):[]}var Cd=Math.min;function wd(e,t,n){for(var r=n?Tl:aa,i=e[0].length,a=e.length,o=a,s=Array(a),c=1/0,l=[];o--;){var u=e[o];o&&t&&(u=mi(u,he(t))),c=Cd(u.length,c),s[o]=!n&&(t||i>=120&&u.length>=120)?new He(o&&u):void 0}u=e[0];var d=-1,f=s[0];e:for(;++d<i&&l.length<c;){var p=u[d],m=t?t(p):p;if(p=n||p!==0?p:0,!(f?De(f,m):r(l,m,n))){for(o=a;--o;){var h=s[o];if(!(h?De(h,m):r(e[o],m,n)))continue e}f&&f.push(m),l.push(p)}}return l}function Td(e){return Se(e)?e:[]}var Ed=M(function(e){var t=mi(e,Td);return t.length&&t[0]===e[0]?wd(t):[]}),Dd=M(function(e){var t=kl(e),n=mi(e,Td);return t===kl(n)?t=void 0:n.pop(),n.length&&n[0]===e[0]?wd(n,qc(t,2)):[]}),Od=M(function(e){var t=kl(e),n=mi(e,Td);return t=typeof t==`function`?t:void 0,t&&n.pop(),n.length&&n[0]===e[0]?wd(n,void 0,t):[]});function kd(e,t,n,r){return nl(e,function(e,i,a){t(r,n(e),i,a)}),r}function Ad(e,t){return function(n,r){return kd(n,e,t(r),{})}}var jd=Object.prototype.toString,Md=Ad(function(e,t,n){t!=null&&typeof t.toString!=`function`&&(t=jd.call(t)),e[t]=n},ne(Ee)),Nd=Object.prototype,Pd=Nd.hasOwnProperty,Fd=Nd.toString,Id=Ad(function(e,t,n){t!=null&&typeof t.toString!=`function`&&(t=Fd.call(t)),Pd.call(e,t)?e[t].push(n):e[t]=[n]},qc);function Ld(e,t){return t.length<2?e:_o(e,Bo(t,0,-1))}function Rd(e,t,n){t=mo(t,e),e=Ld(e,t);var r=e==null?e:e[go(kl(t))];return r==null?void 0:ze(r,e,n)}var zd=M(Rd),Bd=M(function(e,t,n){var r=-1,i=typeof t==`function`,a=se(e)?Array(e.length):[];return il(e,function(e){a[++r]=i?ze(t,e,n):Rd(e,t,n)}),a}),Vd=`[object ArrayBuffer]`;function Hd(e){return E(e)&&ee(e)==Vd}var Ud=pe&&pe.isArrayBuffer,Wd=Ud?he(Ud):Hd,Gd=`[object Boolean]`;function Kd(e){return e===!0||e===!1||E(e)&&ee(e)==Gd}var qd=`[object Date]`;function Jd(e){return E(e)&&ee(e)==qd}var Yd=pe&&pe.isDate,Xd=Yd?he(Yd):Jd;function Zd(e){return E(e)&&e.nodeType===1&&!j(e)}var Qd=`[object Map]`,$d=`[object Set]`,ef=Object.prototype.hasOwnProperty;function tf(e){if(e==null)return!0;if(se(e)&&(F(e)||typeof e==`string`||typeof e.splice==`function`||k(e)||fe(e)||de(e)))return!e.length;var t=Ze(e);if(t==Qd||t==$d)return!e.size;if(tt(e))return!Pe(e).length;for(var n in e)if(ef.call(e,n))return!1;return!0}function nf(e,t,n){n=typeof n==`function`?n:void 0;var r=n?n(e,t):void 0;return r===void 0?Te(e,t,void 0,n):!!r}var rf=w.isFinite;function af(e){return typeof e==`number`&&rf(e)}function of(e){return typeof e==`number`&&e==wi(e)}function sf(e,t){return e===t||Nc(e,t,Fc(t))}function cf(e,t,n){return n=typeof n==`function`?n:void 0,Nc(e,t,Fc(t),n)}var lf=`[object Number]`;function uf(e){return typeof e==`number`||E(e)&&ee(e)==lf}function df(e){return uf(e)&&e!=+e}var ff=Ve?qe:ce,pf=`Unsupported core-js use. Try https://npms.io/search?q=ponyfill.`;function mf(e){if(ff(e))throw Error(pf);return Ce(e)}function hf(e){return e==null}function gf(e){return e===null}var _f=`[object RegExp]`;function vf(e){return E(e)&&ee(e)==_f}var yf=pe&&pe.isRegExp,bf=yf?he(yf):vf,xf=0x1fffffffffffff;function Sf(e){return of(e)&&e>=-xf&&e<=xf}function Cf(e){return e===void 0}var wf=`[object WeakMap]`;function Tf(e){return E(e)&&Ze(e)==wf}var Ef=`[object WeakSet]`;function Df(e){return E(e)&&ee(e)==Ef}var Of=1;function kf(e){return qc(typeof e==`function`?e:je(e,Of))}var Af=Array.prototype.join;function jf(e,t){return e==null?``:Af.call(e,t)}var Mf=cc(function(e,t,n){return e+(n?`-`:``)+t.toLowerCase()}),Nf=ol(function(e,t,n){P(e,n,t)});function Pf(e,t,n){for(var r=n+1;r--;)if(e[r]===t)return r;return r}var Ff=Math.max,If=Math.min;function Lf(e,t,n){var r=e==null?0:e.length;if(!r)return-1;var i=r;return n!==void 0&&(i=wi(n),i=i<0?Ff(r+i,0):If(i,r-1)),t===t?Pf(e,t,i):ta(e,na,i,!0)}var Rf=cc(function(e,t,n){return e+(n?` `:``)+t.toLowerCase()}),zf=us(`toLowerCase`);function Bf(e,t){return e<t}var Vf=id(Bf),Hf=id(function(e,t){return e<=t});function Uf(e,t){var n={};return t=qc(t,3),nl(e,function(e,r,i){P(n,t(e,r,i),e)}),n}function Wf(e,t){var n={};return t=qc(t,3),nl(e,function(e,r,i){P(n,r,t(e,r,i))}),n}var Gf=1;function Kf(e){return Lc(je(e,Gf))}var qf=1;function Jf(e,t){return Uc(e,je(t,qf))}function Yf(e,t,n){for(var r=-1,i=e.length;++r<i;){var a=e[r],o=t(a);if(o!=null&&(s===void 0?o===o&&!S(o):n(o,s)))var s=o,c=a}return c}function Xf(e){return e&&e.length?Yf(e,Ee,rd):void 0}function Zf(e,t){return e&&e.length?Yf(e,qc(t,2),rd):void 0}function Qf(e,t){for(var n,r=-1,i=e.length;++r<i;){var a=t(e[r]);a!==void 0&&(n=n===void 0?a:n+a)}return n}var $f=NaN;function ep(e,t){var n=e==null?0:e.length;return n?Qf(e,t)/n:$f}function tp(e){return ep(e,Ee)}function np(e,t){return ep(e,qc(t,2))}var rp=M(function(e,t){return function(n){return Rd(n,e,t)}}),ip=M(function(e,t){return function(n){return Rd(e,n,t)}});function ap(e){return e&&e.length?Yf(e,Ee,Bf):void 0}function op(e,t){return e&&e.length?Yf(e,qc(t,2),Bf):void 0}function sp(e,t,n){var r=Qu(t,re(t)),i=!(te(n)&&`chain`in n)||!!n.chain,a=qe(e);return be(r,function(n){var r=t[n];e[n]=r,a&&(e.prototype[n]=function(){var t=this.__chain__;if(i||t){var n=e(this.__wrapped__);return(n.__actions__=Ye(this.__actions__)).push({func:r,args:arguments,thisArg:e}),n.__chain__=t,n}return r.apply(e,ae([this.value()],arguments))})}),e}var cp=yi(function(e,t){return e*t},1),lp=`Expected a function`;function up(e){if(typeof e!=`function`)throw TypeError(lp);return function(){var t=arguments;switch(t.length){case 0:return!e.call(this);case 1:return!e.call(this,t[0]);case 2:return!e.call(this,t[0],t[1]);case 3:return!e.call(this,t[0],t[1],t[2])}return!e.apply(this,t)}}function dp(e){for(var t,n=[];!(t=e.next()).done;)n.push(t.value);return n}var fp=`[object Map]`,pp=`[object Set]`,mp=T?T.iterator:void 0;function hp(e){if(!e)return[];if(se(e))return hd(e)?ls(e):Ye(e);if(mp&&e[mp])return dp(e[mp]());var t=Ze(e);return(t==fp?Xe:t==pp?Ie:_d)(e)}function gp(){this.__values__===void 0&&(this.__values__=hp(this.value()));var e=this.__index__>=this.__values__.length;return{done:e,value:e?void 0:this.__values__[this.__index__++]}}function _p(e,t){var n=e.length;if(n)return t+=t<0?n:0,N(t,n)?e[t]:void 0}function vp(e,t){return e&&e.length?_p(e,wi(t)):void 0}function yp(e){return e=wi(e),M(function(t){return _p(t,e)})}var bp=Object.prototype.hasOwnProperty;function xp(e,t){t=mo(t,e);var n=-1,r=t.length;if(!r)return!0;for(;++n<r;){var i=go(t[n]);if(i===`__proto__`&&!bp.call(e,`__proto__`)||(i===`constructor`||i===`prototype`)&&n<r-1)return!1}var a=Ld(e,t);return a==null||delete a[go(kl(t))]}function Sp(e){return j(e)?void 0:e}var Cp=1,wp=2,Tp=4,Ep=wo(function(e,t){var n={};if(e==null)return n;var r=!1;t=mi(t,function(t){return t=mo(t,e),r||=t.length>1,t}),ue(e,we(e),n),r&&(n=je(n,Cp|wp|Tp,Sp));for(var i=t.length;i--;)xp(n,t[i]);return n});function Dp(e,t,n,r){if(!te(e))return e;t=mo(t,e);for(var i=-1,a=t.length,o=a-1,s=e;s!=null&&++i<a;){var c=go(t[i]),l=n;if(c===`__proto__`||c===`constructor`||c===`prototype`)return e;if(i!=o){var u=s[c];l=r?r(u,c,s):void 0,l===void 0&&(l=te(u)?u:N(t[i+1])?[]:{})}Ue(s,c,l),s=s[c]}return e}function Op(e,t,n){for(var r=-1,i=t.length,a={};++r<i;){var o=t[r],s=_o(e,o);n(s,o)&&Dp(a,mo(o,e),s)}return a}function kp(e,t){if(e==null)return{};var n=mi(we(e),function(e){return[e]});return t=qc(t),Op(e,n,function(e,n){return t(e,n[0])})}function Ap(e,t){return kp(e,up(qc(t)))}function jp(e){return jo(2,e)}function Mp(e,t){var n=e.length;for(e.sort(t);n--;)e[n]=e[n].value;return e}function Np(e,t){if(e!==t){var n=e!==void 0,r=e===null,i=e===e,a=S(e),o=t!==void 0,s=t===null,c=t===t,l=S(t);if(!s&&!l&&!a&&e>t||a&&o&&c&&!s&&!l||r&&o&&c||!n&&c||!i)return 1;if(!r&&!a&&!l&&e<t||l&&n&&i&&!r&&!a||s&&n&&i||!o&&i||!c)return-1}return 0}function Pp(e,t,n){for(var r=-1,i=e.criteria,a=t.criteria,o=i.length,s=n.length;++r<o;){var c=Np(i[r],a[r]);if(c)return r>=s?c:c*(n[r]==`desc`?-1:1)}return e.index-t.index}function Fp(e,t,n){t=t.length?mi(t,function(e){return F(e)?function(t){return _o(t,e.length===1?e[0]:e)}:e}):[Ee];var r=-1;return t=mi(t,he(qc)),Mp(Du(e,function(e,n,i){return{criteria:mi(t,function(t){return t(e)}),index:++r,value:e}}),function(e,t){return Pp(e,t,n)})}function Ip(e,t,n,r){return e==null?[]:(F(t)||(t=t==null?[]:[t]),n=r?void 0:n,F(n)||(n=n==null?[]:[n]),Fp(e,t,n))}function Lp(e){return wo(function(t){return t=mi(t,he(qc)),M(function(n){var r=this;return e(t,function(e){return ze(e,r,n)})})})}var Rp=Lp(mi),zp=M,Bp=Math.min,Vp=zp(function(e,t){t=t.length==1&&F(t[0])?mi(t[0],he(qc)):mi(So(t,1),he(qc));var n=t.length;return M(function(r){for(var i=-1,a=Bp(r.length,n);++i<a;)r[i]=t[i].call(this,r[i]);return ze(e,this,r)})}),Hp=Lp(ou),Up=Lp(ke),Wp=0x1fffffffffffff,Gp=Math.floor;function Kp(e,t){var n=``;if(!e||t<1||t>Wp)return n;do t%2&&(n+=e),t=Gp(t/2),t&&(e+=e);while(t);return n}var qp=Wc(`length`),Jp=`\\ud800-\\udfff`,Yp=`\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff`,Xp=`\\ufe0e\\ufe0f`,Zp=`[`+Jp+`]`,Qp=`[`+Yp+`]`,$p=`\\ud83c[\\udffb-\\udfff]`,em=`(?:`+Qp+`|`+$p+`)`,tm=`[^`+Jp+`]`,nm=`(?:\\ud83c[\\udde6-\\uddff]){2}`,rm=`[\\ud800-\\udbff][\\udc00-\\udfff]`,im=`\\u200d`,am=em+`?`,om=`[`+Xp+`]?`,sm=`(?:`+im+`(?:`+[tm,nm,rm].join(`|`)+`)`+om+am+`)*`,cm=om+am+sm,lm=`(?:`+[tm+Qp+`?`,Qp,nm,rm,Zp].join(`|`)+`)`,um=RegExp($p+`(?=`+$p+`)|`+lm+cm,`g`);function dm(e){for(var t=um.lastIndex=0;um.test(e);)++t;return t}function fm(e){return Uo(e)?dm(e):qp(e)}var pm=Math.ceil;function mm(e,t){t=t===void 0?` `:vi(t);var n=t.length;if(n<2)return n?Kp(t,e):t;var r=Kp(t,pm(e/fm(t)));return Uo(t)?Vo(ls(r),0,e).join(``):r.slice(0,e)}var hm=Math.ceil,gm=Math.floor;function _m(e,t,n){e=po(e),t=wi(t);var r=t?fm(e):0;if(!t||r>=t)return e;var i=(t-r)/2;return mm(gm(i),n)+e+mm(hm(i),n)}function vm(e,t,n){e=po(e),t=wi(t);var r=t?fm(e):0;return t&&r<t?e+mm(t-r,n):e}function ym(e,t,n){e=po(e),t=wi(t);var r=t?fm(e):0;return t&&r<t?mm(t-r,n)+e:e}var bm=/^\s+/,xm=w.parseInt;function Sm(e,t,n){return n||t==null?t=0:t&&=+t,xm(po(e).replace(bm,``),t||0)}var Cm=32,wm=M(function(e,t){return Ja(e,Cm,void 0,t,ba(t,ga(wm)))});wm.placeholder={};var Tm=64,Em=M(function(e,t){return Ja(e,Tm,void 0,t,ba(t,ga(Em)))});Em.placeholder={};var Dm=ol(function(e,t,n){e[+!n].push(t)},function(){return[[],[]]});function Om(e,t){return Op(e,t,function(t,n){return Bc(e,n)})}var km=wo(function(e,t){return e==null?{}:Om(e,t)});function Am(e){for(var t,n=this;n instanceof Li;){var r=Ki(n);r.__index__=0,r.__values__=void 0,t?i.__wrapped__=r:t=r;var i=r;n=n.__wrapped__}return i.__wrapped__=e,t}function jm(e){return function(t){return e==null?void 0:_o(e,t)}}function Mm(e,t,n,r){for(var i=n-1,a=e.length;++i<a;)if(r(e[i],t))return i;return-1}var Nm=Array.prototype.splice;function Pm(e,t,n,r){var i=r?Mm:ia,a=-1,o=t.length,s=e;for(e===t&&(t=Ye(t)),n&&(s=mi(e,he(n)));++a<o;)for(var c=0,l=t[a],u=n?n(l):l;(c=i(s,u,c,r))>-1;)s!==e&&Nm.call(s,c,1),Nm.call(e,c,1);return e}function Fm(e,t){return e&&e.length&&t&&t.length?Pm(e,t):e}var Im=M(Fm);function Lm(e,t,n){return e&&e.length&&t&&t.length?Pm(e,t,qc(n,2)):e}function Rm(e,t,n){return e&&e.length&&t&&t.length?Pm(e,t,void 0,n):e}var zm=Array.prototype.splice;function Bm(e,t){for(var n=e?t.length:0,r=n-1;n--;){var i=t[n];if(n==r||i!==a){var a=i;N(i)?zm.call(e,i,1):xp(e,i)}}return e}var Vm=wo(function(e,t){var n=e==null?0:e.length,r=yo(e,t);return Bm(e,mi(t,function(e){return N(e,n)?+e:e}).sort(Np)),r}),Hm=Math.floor,Um=Math.random;function Wm(e,t){return e+Hm(Um()*(t-e+1))}var Gm=parseFloat,Km=Math.min,qm=Math.random;function Jm(e,t,n){if(n&&typeof n!=`boolean`&&ye(e,t,n)&&(t=n=void 0),n===void 0&&(typeof t==`boolean`?(n=t,t=void 0):typeof e==`boolean`&&(n=e,e=void 0)),e===void 0&&t===void 0?(e=0,t=1):(e=Ci(e),t===void 0?(t=e,e=0):t=Ci(t)),e>t){var r=e;e=t,t=r}if(n||e%1||t%1){var i=qm();return Km(e+i*(t-e+Gm(`1e-`+((i+``).length-1))),t)}return Wm(e,t)}var Ym=Math.ceil,Xm=Math.max;function Zm(e,t,n,r){for(var i=-1,a=Xm(Ym((t-e)/(n||1)),0),o=Array(a);a--;)o[r?a:++i]=e,e+=n;return o}function Qm(e){return function(t,n,r){return r&&typeof r!=`number`&&ye(t,n,r)&&(n=r=void 0),t=Ci(t),n===void 0?(n=t,t=0):n=Ci(n),r=r===void 0?t<n?1:-1:Ci(r),Zm(t,n,r,e)}}var $m=Qm(),eh=Qm(!0),th=256,nh=wo(function(e,t){return Ja(e,th,void 0,void 0,void 0,t)});function rh(e,t,n,r,i){return i(e,function(e,i,a){n=r?(r=!1,e):t(n,e,i,a)}),n}function ih(e,t,n){var r=F(e)?ps:rh,i=arguments.length<3;return r(e,qc(t,4),n,i,il)}function ah(e,t,n,r){var i=e==null?0:e.length;for(r&&i&&(n=e[--i]);i--;)n=t(n,e[i],i,e);return n}function oh(e,t,n){var r=F(e)?ah:rh,i=arguments.length<3;return r(e,qc(t,4),n,i,Ul)}function sh(e,t){return(F(e)?_e:pu)(e,up(qc(t,3)))}function ch(e,t){var n=[];if(!(e&&e.length))return n;var r=-1,i=[],a=e.length;for(t=qc(t,3);++r<a;){var o=e[r];t(o,r,e)&&(n.push(o),i.push(r))}return Bm(e,i),n}function lh(e,t,n){return t=(n?ye(e,t,n):t===void 0)?1:wi(t),Kp(po(e),t)}function uh(){var e=arguments,t=po(e[0]);return e.length<3?t:t.replace(e[1],e[2])}var dh=`Expected a function`;function fh(e,t){if(typeof e!=`function`)throw TypeError(dh);return t=t===void 0?t:wi(t),M(e,t)}function ph(e,t,n){t=mo(t,e);var r=-1,i=t.length;for(i||(i=1,e=void 0);++r<i;){var a=e?.[go(t[r])];a===void 0&&(r=i,a=n),e=qe(a)?a.call(e):a}return e}var mh=Array.prototype.reverse;function hh(e){return e==null?e:mh.call(e)}var gh=pc(`round`);function _h(e){var t=e.length;return t?e[Wm(0,t-1)]:void 0}function vh(e){return _h(_d(e))}function yh(e){return(F(e)?_h:vh)(e)}function bh(e,t){var n=-1,r=e.length,i=r-1;for(t=t===void 0?r:t;++n<t;){var a=Wm(n,i),o=e[a];e[a]=e[n],e[n]=o}return e.length=t,e}function xh(e,t){return bh(Ye(e),yc(t,0,e.length))}function Sh(e,t){var n=_d(e);return bh(n,yc(t,0,n.length))}function Ch(e,t,n){return t=(n?ye(e,t,n):t===void 0)?1:wi(t),(F(e)?xh:Sh)(e,t)}function wh(e,t,n){return e==null?e:Dp(e,t,n)}function Th(e,t,n,r){return r=typeof r==`function`?r:void 0,e==null?e:Dp(e,t,n,r)}function Eh(e){return bh(Ye(e))}function Dh(e){return bh(_d(e))}function Oh(e){return(F(e)?Eh:Dh)(e)}var kh=`[object Map]`,Ah=`[object Set]`;function jh(e){if(e==null)return 0;if(se(e))return hd(e)?fm(e):e.length;var t=Ze(e);return t==kh||t==Ah?e.size:Pe(e).length}function Mh(e,t,n){var r=e==null?0:e.length;return r?(n&&typeof n!=`number`&&ye(e,t,n)?(t=0,n=r):(t=t==null?0:wi(t),n=n===void 0?r:wi(n)),Bo(e,t,n)):[]}var Nh=cc(function(e,t,n){return e+(n?`_`:``)+t.toLowerCase()});function Ph(e,t){var n;return il(e,function(e,r,i){return n=t(e,r,i),!n}),!!n}function Fh(e,t,n){var r=F(e)?ke:Ph;return n&&ye(e,t,n)&&(t=void 0),r(e,qc(t,3))}var Ih=M(function(e,t){if(e==null)return[];var n=t.length;return n>1&&ye(e,t[0],t[1])?t=[]:n>2&&ye(t[0],t[1],t[2])&&(t=[t[0]]),Fp(e,So(t,1),[])}),Lh=0xfffffffe,Rh=Math.floor,zh=Math.min;function Bh(e,t,n,r){var i=0,a=e==null?0:e.length;if(a===0)return 0;t=n(t);for(var o=t!==t,s=t===null,c=S(t),l=t===void 0;i<a;){var u=Rh((i+a)/2),d=n(e[u]),f=d!==void 0,p=d===null,m=d===d,h=S(d);if(o)var g=r||m;else g=l?m&&(r||f):s?m&&f&&(r||!p):c?m&&f&&!p&&(r||!h):p||h?!1:r?d<=t:d<t;g?i=u+1:a=u}return zh(a,Lh)}var Vh=0x7fffffff;function Hh(e,t,n){var r=0,i=e==null?r:e.length;if(typeof t==`number`&&t===t&&i<=Vh){for(;r<i;){var a=r+i>>>1,o=e[a];o!==null&&!S(o)&&(n?o<=t:o<t)?r=a+1:i=a}return i}return Bh(e,t,Ee,n)}function Uh(e,t){return Hh(e,t)}function Wh(e,t,n){return Bh(e,t,qc(n,2))}function Gh(e,t){var n=e==null?0:e.length;if(n){var r=Hh(e,t);if(r<n&&le(e[r],t))return r}return-1}function Kh(e,t){return Hh(e,t,!0)}function qh(e,t,n){return Bh(e,t,qc(n,2),!0)}function Jh(e,t){if(e!=null&&e.length){var n=Hh(e,t,!0)-1;if(le(e[n],t))return n}return-1}function Yh(e,t){for(var n=-1,r=e.length,i=0,a=[];++n<r;){var o=e[n],s=t?t(o):o;if(!n||!le(s,c)){var c=s;a[i++]=o===0?0:o}}return a}function Xh(e){return e&&e.length?Yh(e):[]}function Zh(e,t){return e&&e.length?Yh(e,qc(t,2)):[]}var Qh=0xffffffff;function $h(e,t,n){return n&&typeof n!=`number`&&ye(e,t,n)&&(t=n=void 0),n=n===void 0?Qh:n>>>0,n?(e=po(e),e&&(typeof t==`string`||t!=null&&!bf(t))&&(t=vi(t),!t&&Uo(e))?Vo(ls(e),0,n):e.split(t,n)):[]}var eg=`Expected a function`,tg=Math.max;function ng(e,t){if(typeof e!=`function`)throw TypeError(eg);return t=t==null?0:tg(wi(t),0),M(function(n){var r=n[t],i=Vo(n,0,t);return r&&ae(i,r),ze(e,this,i)})}var rg=cc(function(e,t,n){return e+(n?` `:``)+ds(t)});function ig(e,t,n){return e=po(e),n=n==null?0:yc(wi(n),0,e.length),t=vi(t),e.slice(n,n+t.length)==t}function ag(){return{}}function og(){return``}function sg(){return!0}var cg=yi(function(e,t){return e-t},0);function lg(e){return e&&e.length?Qf(e,Ee):0}function ug(e,t){return e&&e.length?Qf(e,qc(t,2)):0}function dg(e){var t=e==null?0:e.length;return t?Bo(e,1,t):[]}function fg(e,t,n){return e&&e.length?(t=n||t===void 0?1:wi(t),Bo(e,0,t<0?0:t)):[]}function pg(e,t,n){var r=e==null?0:e.length;return r?(t=n||t===void 0?1:wi(t),t=r-t,Bo(e,t<0?0:t,r)):[]}function mg(e,t){return e&&e.length?Fl(e,qc(t,3),!1,!0):[]}function hg(e,t){return e&&e.length?Fl(e,qc(t,3)):[]}function gg(e,t){return t(e),e}var _g=Object.prototype,vg=_g.hasOwnProperty;function yg(e,t,n,r){return e===void 0||le(e,_g[n])&&!vg.call(r,n)?t:e}var bg={"\\":`\\`,"'":`'`,"\n":`n`,"\r":`r`,"\u2028":`u2028`,"\u2029":`u2029`};function xg(e){return`\\`+bg[e]}var Sg=/<%=([\s\S]+?)%>/g,Cg={escape:/<%-([\s\S]+?)%>/g,evaluate:/<%([\s\S]+?)%>/g,interpolate:Sg,variable:``,imports:{_:{escape:nu}}},wg="Invalid `variable` option passed into `_.template`",Tg="Invalid `imports` option passed into `_.template`",Eg=/\b__p \+= '';/g,Dg=/\b(__p \+=) '' \+/g,Og=/(__e\(.*?\)|\b__t\)) \+\n'';/g,kg=/[()=,{}\[\]\/\s]/,Ag=/\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g,jg=/($^)/,Mg=/['\n\r\u2028\u2029\\]/g,Ng=Object.prototype.hasOwnProperty;function Pg(e,t,n){var r=Cg.imports._.templateSettings||Cg;n&&ye(e,t,n)&&(t=void 0),e=po(e),t=to({},t,r,yg);var i=to({},t.imports,r.imports,yg),a=re(i),o=gd(i,a);be(a,function(e){if(kg.test(e))throw Error(Tg)});var s,c,l=0,u=t.interpolate||jg,d=`__p += '`,f=RegExp((t.escape||jg).source+`|`+u.source+`|`+(u===Sg?Ag:jg).source+`|`+(t.evaluate||jg).source+`|$`,`g`),p=Ng.call(t,`sourceURL`)?`//# sourceURL=`+(t.sourceURL+``).replace(/\s/g,` `)+`
`:``;e.replace(f,function(t,n,r,i,a,o){return r||=i,d+=e.slice(l,o).replace(Mg,xg),n&&(s=!0,d+=`' +
__e(`+n+`) +
'`),a&&(c=!0,d+=`';
`+a+`;
__p += '`),r&&(d+=`' +
((__t = (`+r+`)) == null ? '' : __t) +
'`),l=o+t.length,t}),d+=`';
`;var m=Ng.call(t,`variable`)&&t.variable;if(!m)d=`with (obj) {
`+d+`
}
`;else if(kg.test(m))throw Error(wg);d=(c?d.replace(Eg,``):d).replace(Dg,`$1`).replace(Og,`$1;`),d=`function(`+(m||`obj`)+`) {
`+(m?``:`obj || (obj = {});
`)+`var __t, __p = ''`+(s?`, __e = _.escape`:``)+(c?`, __j = Array.prototype.join;
function print() { __p += __j.call(arguments, '') }
`:`;
`)+d+`return __p
}`;var h=ko(function(){return Function(a,p+`return `+d).apply(void 0,o)});if(h.source=d,Oo(h))throw h;return h}function Fg(e,t){return t(e)}var Ig=0x1fffffffffffff,Lg=0xffffffff,Rg=Math.min;function zg(e,t){if(e=wi(e),e<1||e>Ig)return[];var n=Lg,r=Rg(e,Lg);t=Rl(t),e-=Lg;for(var i=A(r,t);++n<e;)t(n);return i}function Bg(){return this}function Vg(e,t){var n=e;return n instanceof zi&&(n=n.value()),ps(t,function(e,t){return t.func.apply(t.thisArg,ae([e],t.args))},n)}function Hg(){return Vg(this.__wrapped__,this.__actions__)}function Ug(e){return po(e).toLowerCase()}function Wg(e){return F(e)?mi(e,go):S(e)?[e]:Ye(fo(po(e)))}var Gg=0x1fffffffffffff;function Kg(e){return e?yc(wi(e),-Gg,Gg):e===0?e:0}function qg(e){return po(e).toUpperCase()}function Jg(e,t,n){var r=F(e),i=r||k(e)||fe(e);if(t=qc(t,4),n==null){var a=e&&e.constructor;n=i?r?new a:[]:te(e)&&qe(a)?Ge(O(e)):{}}return(i?be:nl)(e,function(e,r,i){return t(n,e,r,i)}),n}function Yg(e,t){for(var n=e.length;n--&&ia(t,e[n],0)>-1;);return n}function Xg(e,t){for(var n=-1,r=e.length;++n<r&&ia(t,e[n],0)>-1;);return n}function Zg(e,t,n){if(e=po(e),e&&(n||t===void 0))return _(e);if(!e||!(t=vi(t)))return e;var r=ls(e),i=ls(t);return Vo(r,Xg(r,i),Yg(r,i)+1).join(``)}function Qg(e,t,n){if(e=po(e),e&&(n||t===void 0))return e.slice(0,b(e)+1);if(!e||!(t=vi(t)))return e;var r=ls(e);return Vo(r,0,Yg(r,ls(t))+1).join(``)}var $g=/^\s+/;function e_(e,t,n){if(e=po(e),e&&(n||t===void 0))return e.replace($g,``);if(!e||!(t=vi(t)))return e;var r=ls(e);return Vo(r,Xg(r,ls(t))).join(``)}var t_=30,n_=`...`,r_=/\w*$/;function i_(e,t){var n=t_,r=n_;if(te(t)){var i=`separator`in t?t.separator:i;n=`length`in t?wi(t.length):n,r=`omission`in t?vi(t.omission):r}e=po(e);var a=e.length;if(Uo(e)){var o=ls(e);a=o.length}if(n>=a)return e;var s=n-fm(r);if(s<1)return r;var c=o?Vo(o,0,s).join(``):e.slice(0,s);if(i===void 0)return c+r;if(o&&(s+=c.length-s),bf(i)){if(e.slice(s).search(i)){var l,u=c;for(i.global||(i=RegExp(i.source,po(r_.exec(i))+`g`)),i.lastIndex=0;l=i.exec(u);)var d=l.index;c=c.slice(0,d===void 0?s:d)}}else if(e.indexOf(vi(i),s)!=s){var f=c.lastIndexOf(i);f>-1&&(c=c.slice(0,f))}return c+r}function a_(e){return Xa(e,1)}var o_=ms({"&amp;":`&`,"&lt;":`<`,"&gt;":`>`,"&quot;":`"`,"&#39;":`'`}),s_=/&(?:amp|lt|gt|quot|#39);/g,c_=RegExp(s_.source);function l_(e){return e=po(e),e&&c_.test(e)?e.replace(s_,o_):e}var u_=et&&1/Ie(new et([,-0]))[1]==1/0?function(e){return new et(e)}:Bi,d_=200;function f_(e,t,n){var r=-1,i=aa,a=e.length,o=!0,s=[],c=s;if(n)o=!1,i=Tl;else if(a>=d_){var l=t?null:u_(e);if(l)return Ie(l);o=!1,i=De,c=new He}else c=t?[]:s;e:for(;++r<a;){var u=e[r],d=t?t(u):u;if(u=n||u!==0?u:0,o&&d===d){for(var f=c.length;f--;)if(c[f]===d)continue e;t&&c.push(d),s.push(u)}else i(c,d,n)||(c!==s&&c.push(d),s.push(u))}return s}var p_=M(function(e){return f_(So(e,1,Se,!0))}),m_=M(function(e){var t=kl(e);return Se(t)&&(t=void 0),f_(So(e,1,Se,!0),qc(t,2))}),h_=M(function(e){var t=kl(e);return t=typeof t==`function`?t:void 0,f_(So(e,1,Se,!0),void 0,t)});function g_(e){return e&&e.length?f_(e):[]}function __(e,t){return e&&e.length?f_(e,qc(t,2)):[]}function v_(e,t){return t=typeof t==`function`?t:void 0,e&&e.length?f_(e,void 0,t):[]}var y_=0;function b_(e){var t=++y_;return po(e)+t}function x_(e,t){return e==null||xp(e,t)}var S_=Math.max;function C_(e){if(!(e&&e.length))return[];var t=0;return e=_e(e,function(e){if(Se(e))return t=S_(e.length,t),!0}),A(t,function(t){return mi(e,Wc(t))})}function w_(e,t){if(!(e&&e.length))return[];var n=C_(e);return t==null?n:mi(n,function(e){return ze(t,void 0,e)})}function T_(e,t,n,r){return Dp(e,t,n(_o(e,t)),r)}function E_(e,t,n){return e==null?e:T_(e,t,Rl(n))}function D_(e,t,n,r){return r=typeof r==`function`?r:void 0,e==null?e:T_(e,t,Rl(n),r)}var O_=cc(function(e,t,n){return e+(n?` `:``)+t.toUpperCase()});function k_(e){return e==null?[]:gd(e,Fe(e))}var A_=M(function(e,t){return Se(e)?Dl(e,t):[]});function j_(e,t){return wm(Rl(t),e)}var M_=wo(function(e){var t=e.length,n=t?e[0]:0,r=this.__wrapped__,i=function(t){return yo(t,e)};return t>1||this.__actions__.length||!(r instanceof zi)||!N(n)?this.thru(i):(r=r.slice(n,+n+ +!!t),r.__actions__.push({func:Fg,args:[i],thisArg:void 0}),new Gi(r,this.__chain__).thru(function(e){return t&&!e.length&&e.push(void 0),e}))});function N_(){return hc(this)}function P_(){var e=this.__wrapped__;if(e instanceof zi){var t=e;return this.__actions__.length&&(t=new zi(this)),t=t.reverse(),t.__actions__.push({func:Fg,args:[hh],thisArg:void 0}),new Gi(t,this.__chain__)}return this.thru(hh)}function F_(e,t,n){var r=e.length;if(r<2)return r?f_(e[0]):[];for(var i=-1,a=Array(r);++i<r;)for(var o=e[i],s=-1;++s<r;)s!=i&&(a[i]=Dl(a[i]||o,e[s],t,n));return f_(So(a,1),t,n)}var I_=M(function(e){return F_(_e(e,Se))}),L_=M(function(e){var t=kl(e);return Se(t)&&(t=void 0),F_(_e(e,Se),qc(t,2))}),R_=M(function(e){var t=kl(e);return t=typeof t==`function`?t:void 0,F_(_e(e,Se),void 0,t)}),z_=M(C_);function B_(e,t,n){for(var r=-1,i=e.length,a=t.length,o={};++r<i;){var s=r<a?t[r]:void 0;n(o,e[r],s)}return o}function V_(e,t){return B_(e||[],t||[],Ue)}function H_(e,t){return B_(e||[],t||[],Dp)}var U_=M(function(e){var t=e.length,n=t>1?e[t-1]:void 0;return n=typeof n==`function`?(e.pop(),n):void 0,w_(e,n)}),W_={chunk:vc,compact:kc,concat:Ac,difference:Ol,differenceBy:Al,differenceWith:jl,drop:Nl,dropRight:Pl,dropRightWhile:Il,dropWhile:Ll,fill:fu,findIndex:_u,findLastIndex:Cu,first:Eu,flatten:Co,flattenDeep:Pu,flattenDepth:Fu,fromPairs:Zu,head:Eu,indexOf:xd,initial:Sd,intersection:Ed,intersectionBy:Dd,intersectionWith:Od,join:jf,last:kl,lastIndexOf:Lf,nth:vp,pull:Im,pullAll:Fm,pullAllBy:Lm,pullAllWith:Rm,pullAt:Vm,remove:ch,reverse:hh,slice:Mh,sortedIndex:Uh,sortedIndexBy:Wh,sortedIndexOf:Gh,sortedLastIndex:Kh,sortedLastIndexBy:qh,sortedLastIndexOf:Jh,sortedUniq:Xh,sortedUniqBy:Zh,tail:dg,take:fg,takeRight:pg,takeRightWhile:mg,takeWhile:hg,union:p_,unionBy:m_,unionWith:h_,uniq:g_,uniqBy:__,uniqWith:v_,unzip:C_,unzipWith:w_,without:A_,xor:I_,xorBy:L_,xorWith:R_,zip:z_,zipObject:V_,zipObjectDeep:H_,zipWith:U_},G_={countBy:cl,each:zl,eachRight:Wl,every:cu,filter:mu,find:vu,findLast:wu,flatMap:ku,flatMapDeep:ju,flatMapDepth:Mu,forEach:zl,forEachRight:Wl,groupBy:nd,includes:yd,invokeMap:Bd,keyBy:Nf,map:Ou,orderBy:Ip,partition:Dm,reduce:ih,reduceRight:oh,reject:sh,sample:yh,sampleSize:Ch,shuffle:Oh,size:jh,some:Fh,sortBy:Ih},K_={now:x},q_={after:Ei,ary:Xa,before:jo,bind:Po,bindKey:zo,curry:dl,curryRight:pl,debounce:y,defer:Cl,delay:wl,flip:Lu,memoize:oo,negate:up,once:jp,overArgs:Vp,partial:wm,partialRight:Em,rearg:nh,rest:fh,spread:ng,throttle:C,unary:a_,wrap:j_},J_={castArray:uc,clone:Sc,cloneDeep:Le,cloneDeepWith:Tc,cloneWith:Dc,conformsTo:el,eq:le,gt:ad,gte:od,isArguments:de,isArray:F,isArrayBuffer:Wd,isArrayLike:se,isArrayLikeObject:Se,isBoolean:Kd,isBuffer:k,isDate:Xd,isElement:Zd,isEmpty:tf,isEqual:Re,isEqualWith:nf,isError:Oo,isFinite:af,isFunction:qe,isInteger:of,isLength:ve,isMap:xe,isMatch:sf,isMatchWith:cf,isNaN:df,isNative:mf,isNil:hf,isNull:gf,isNumber:uf,isObject:te,isObjectLike:E,isPlainObject:j,isRegExp:bf,isSafeInteger:Sf,isSet:Ae,isString:hd,isSymbol:S,isTypedArray:fe,isUndefined:Cf,isWeakMap:Tf,isWeakSet:Df,lt:Vf,lte:Hf,toArray:hp,toFinite:Ci,toInteger:wi,toLength:uu,toNumber:v,toPlainObject:Me,toSafeInteger:Kg,toString:po},Y_={add:bi,ceil:mc,divide:Ml,floor:Ru,max:Xf,maxBy:Zf,mean:tp,meanBy:np,min:ap,minBy:op,multiply:cp,round:gh,subtract:cg,sum:lg,sumBy:ug},X_={clamp:bc,inRange:pd,random:Jm},Z_={assign:Qa,assignIn:$a,assignInWith:eo,assignWith:to,at:To,create:ll,defaults:_l,defaultsDeep:bl,entries:Zl,entriesIn:Ql,extend:$a,extendWith:eo,findKey:bu,findLastKey:Tu,forIn:qu,forInRight:Ju,forOwn:Yu,forOwnRight:Xu,functions:$u,functionsIn:ed,get:vo,has:ld,hasIn:Bc,invert:Md,invertBy:Id,invoke:zd,keys:re,keysIn:Fe,mapKeys:Uf,mapValues:Wf,merge:Je,mergeWith:yl,omit:Ep,omitBy:Ap,pick:km,pickBy:kp,result:ph,set:wh,setWith:Th,toPairs:Zl,toPairsIn:Ql,transform:Jg,unset:x_,update:E_,updateWith:D_,values:_d,valuesIn:k_},Q_={at:M_,chain:hc,commit:Oc,lodash:L,next:gp,plant:Am,reverse:P_,tap:gg,thru:Fg,toIterator:Bg,toJSON:Hg,value:Hg,valueOf:Hg,wrapperChain:N_},$_={camelCase:lc,capitalize:fs,deburr:vs,endsWith:Gl,escape:nu,escapeRegExp:au,kebabCase:Mf,lowerCase:Rf,lowerFirst:zf,pad:_m,padEnd:vm,padStart:ym,parseInt:Sm,repeat:lh,replace:uh,snakeCase:Nh,split:$h,startCase:rg,startsWith:ig,template:Pg,templateSettings:Cg,toLower:Ug,toUpper:qg,trim:Zg,trimEnd:Qg,trimStart:e_,truncate:i_,unescape:l_,upperCase:O_,upperFirst:ds,words:oc},e1={attempt:ko,bindAll:Fo,cond:Yc,conforms:$c,constant:ne,defaultTo:ml,flow:Gu,flowRight:Ku,identity:Ee,iteratee:kf,matches:Kf,matchesProperty:Jf,method:rp,methodOf:ip,mixin:sp,noop:Bi,nthArg:yp,over:Rp,overEvery:Hp,overSome:Up,property:Kc,propertyOf:jm,range:$m,rangeRight:eh,stubArray:$e,stubFalse:ce,stubObject:ag,stubString:og,stubTrue:sg,times:zg,toPath:Wg,uniqueId:b_},t1=Math.max,n1=Math.min;function r1(e,t,n){for(var r=-1,i=n.length;++r<i;){var a=n[r],o=a.size;switch(a.type){case`drop`:e+=o;break;case`dropRight`:t-=o;break;case`take`:t=n1(t,e+o);break;case`takeRight`:e=t1(e,t-o)}}return{start:e,end:t}}var i1=1,a1=2,o1=Math.min,s1=`4.18.1`,c1=2,l1=1,u1=3,d1=0xffffffff,f1=Array.prototype,p1=Object.prototype.hasOwnProperty,m1=T?T.iterator:void 0,h1=Math.max,g1=Math.min,_1=function(e){return function(t,n,r){if(r==null){var i=te(n),a=i&&re(n),o=a&&a.length&&Qu(n,a);(o?o.length:i)||(r=n,n=t,t=this)}return e(t,n,r)}}(sp);L.after=q_.after,L.ary=q_.ary,L.assign=Z_.assign,L.assignIn=Z_.assignIn,L.assignInWith=Z_.assignInWith,L.assignWith=Z_.assignWith,L.at=Z_.at,L.before=q_.before,L.bind=q_.bind,L.bindAll=e1.bindAll,L.bindKey=q_.bindKey,L.castArray=J_.castArray,L.chain=Q_.chain,L.chunk=W_.chunk,L.compact=W_.compact,L.concat=W_.concat,L.cond=e1.cond,L.conforms=e1.conforms,L.constant=e1.constant,L.countBy=G_.countBy,L.create=Z_.create,L.curry=q_.curry,L.curryRight=q_.curryRight,L.debounce=q_.debounce,L.defaults=Z_.defaults,L.defaultsDeep=Z_.defaultsDeep,L.defer=q_.defer,L.delay=q_.delay,L.difference=W_.difference,L.differenceBy=W_.differenceBy,L.differenceWith=W_.differenceWith,L.drop=W_.drop,L.dropRight=W_.dropRight,L.dropRightWhile=W_.dropRightWhile,L.dropWhile=W_.dropWhile,L.fill=W_.fill,L.filter=G_.filter,L.flatMap=G_.flatMap,L.flatMapDeep=G_.flatMapDeep,L.flatMapDepth=G_.flatMapDepth,L.flatten=W_.flatten,L.flattenDeep=W_.flattenDeep,L.flattenDepth=W_.flattenDepth,L.flip=q_.flip,L.flow=e1.flow,L.flowRight=e1.flowRight,L.fromPairs=W_.fromPairs,L.functions=Z_.functions,L.functionsIn=Z_.functionsIn,L.groupBy=G_.groupBy,L.initial=W_.initial,L.intersection=W_.intersection,L.intersectionBy=W_.intersectionBy,L.intersectionWith=W_.intersectionWith,L.invert=Z_.invert,L.invertBy=Z_.invertBy,L.invokeMap=G_.invokeMap,L.iteratee=e1.iteratee,L.keyBy=G_.keyBy,L.keys=re,L.keysIn=Z_.keysIn,L.map=G_.map,L.mapKeys=Z_.mapKeys,L.mapValues=Z_.mapValues,L.matches=e1.matches,L.matchesProperty=e1.matchesProperty,L.memoize=q_.memoize,L.merge=Z_.merge,L.mergeWith=Z_.mergeWith,L.method=e1.method,L.methodOf=e1.methodOf,L.mixin=_1,L.negate=up,L.nthArg=e1.nthArg,L.omit=Z_.omit,L.omitBy=Z_.omitBy,L.once=q_.once,L.orderBy=G_.orderBy,L.over=e1.over,L.overArgs=q_.overArgs,L.overEvery=e1.overEvery,L.overSome=e1.overSome,L.partial=q_.partial,L.partialRight=q_.partialRight,L.partition=G_.partition,L.pick=Z_.pick,L.pickBy=Z_.pickBy,L.property=e1.property,L.propertyOf=e1.propertyOf,L.pull=W_.pull,L.pullAll=W_.pullAll,L.pullAllBy=W_.pullAllBy,L.pullAllWith=W_.pullAllWith,L.pullAt=W_.pullAt,L.range=e1.range,L.rangeRight=e1.rangeRight,L.rearg=q_.rearg,L.reject=G_.reject,L.remove=W_.remove,L.rest=q_.rest,L.reverse=W_.reverse,L.sampleSize=G_.sampleSize,L.set=Z_.set,L.setWith=Z_.setWith,L.shuffle=G_.shuffle,L.slice=W_.slice,L.sortBy=G_.sortBy,L.sortedUniq=W_.sortedUniq,L.sortedUniqBy=W_.sortedUniqBy,L.split=$_.split,L.spread=q_.spread,L.tail=W_.tail,L.take=W_.take,L.takeRight=W_.takeRight,L.takeRightWhile=W_.takeRightWhile,L.takeWhile=W_.takeWhile,L.tap=Q_.tap,L.throttle=q_.throttle,L.thru=Fg,L.toArray=J_.toArray,L.toPairs=Z_.toPairs,L.toPairsIn=Z_.toPairsIn,L.toPath=e1.toPath,L.toPlainObject=J_.toPlainObject,L.transform=Z_.transform,L.unary=q_.unary,L.union=W_.union,L.unionBy=W_.unionBy,L.unionWith=W_.unionWith,L.uniq=W_.uniq,L.uniqBy=W_.uniqBy,L.uniqWith=W_.uniqWith,L.unset=Z_.unset,L.unzip=W_.unzip,L.unzipWith=W_.unzipWith,L.update=Z_.update,L.updateWith=Z_.updateWith,L.values=Z_.values,L.valuesIn=Z_.valuesIn,L.without=W_.without,L.words=$_.words,L.wrap=q_.wrap,L.xor=W_.xor,L.xorBy=W_.xorBy,L.xorWith=W_.xorWith,L.zip=W_.zip,L.zipObject=W_.zipObject,L.zipObjectDeep=W_.zipObjectDeep,L.zipWith=W_.zipWith,L.entries=Z_.toPairs,L.entriesIn=Z_.toPairsIn,L.extend=Z_.assignIn,L.extendWith=Z_.assignInWith,_1(L,L),L.add=Y_.add,L.attempt=e1.attempt,L.camelCase=$_.camelCase,L.capitalize=$_.capitalize,L.ceil=Y_.ceil,L.clamp=X_.clamp,L.clone=J_.clone,L.cloneDeep=J_.cloneDeep,L.cloneDeepWith=J_.cloneDeepWith,L.cloneWith=J_.cloneWith,L.conformsTo=J_.conformsTo,L.deburr=$_.deburr,L.defaultTo=e1.defaultTo,L.divide=Y_.divide,L.endsWith=$_.endsWith,L.eq=J_.eq,L.escape=$_.escape,L.escapeRegExp=$_.escapeRegExp,L.every=G_.every,L.find=G_.find,L.findIndex=W_.findIndex,L.findKey=Z_.findKey,L.findLast=G_.findLast,L.findLastIndex=W_.findLastIndex,L.findLastKey=Z_.findLastKey,L.floor=Y_.floor,L.forEach=G_.forEach,L.forEachRight=G_.forEachRight,L.forIn=Z_.forIn,L.forInRight=Z_.forInRight,L.forOwn=Z_.forOwn,L.forOwnRight=Z_.forOwnRight,L.get=Z_.get,L.gt=J_.gt,L.gte=J_.gte,L.has=Z_.has,L.hasIn=Z_.hasIn,L.head=W_.head,L.identity=Ee,L.includes=G_.includes,L.indexOf=W_.indexOf,L.inRange=X_.inRange,L.invoke=Z_.invoke,L.isArguments=J_.isArguments,L.isArray=F,L.isArrayBuffer=J_.isArrayBuffer,L.isArrayLike=J_.isArrayLike,L.isArrayLikeObject=J_.isArrayLikeObject,L.isBoolean=J_.isBoolean,L.isBuffer=J_.isBuffer,L.isDate=J_.isDate,L.isElement=J_.isElement,L.isEmpty=J_.isEmpty,L.isEqual=J_.isEqual,L.isEqualWith=J_.isEqualWith,L.isError=J_.isError,L.isFinite=J_.isFinite,L.isFunction=J_.isFunction,L.isInteger=J_.isInteger,L.isLength=J_.isLength,L.isMap=J_.isMap,L.isMatch=J_.isMatch,L.isMatchWith=J_.isMatchWith,L.isNaN=J_.isNaN,L.isNative=J_.isNative,L.isNil=J_.isNil,L.isNull=J_.isNull,L.isNumber=J_.isNumber,L.isObject=te,L.isObjectLike=J_.isObjectLike,L.isPlainObject=J_.isPlainObject,L.isRegExp=J_.isRegExp,L.isSafeInteger=J_.isSafeInteger,L.isSet=J_.isSet,L.isString=J_.isString,L.isSymbol=J_.isSymbol,L.isTypedArray=J_.isTypedArray,L.isUndefined=J_.isUndefined,L.isWeakMap=J_.isWeakMap,L.isWeakSet=J_.isWeakSet,L.join=W_.join,L.kebabCase=$_.kebabCase,L.last=kl,L.lastIndexOf=W_.lastIndexOf,L.lowerCase=$_.lowerCase,L.lowerFirst=$_.lowerFirst,L.lt=J_.lt,L.lte=J_.lte,L.max=Y_.max,L.maxBy=Y_.maxBy,L.mean=Y_.mean,L.meanBy=Y_.meanBy,L.min=Y_.min,L.minBy=Y_.minBy,L.stubArray=e1.stubArray,L.stubFalse=e1.stubFalse,L.stubObject=e1.stubObject,L.stubString=e1.stubString,L.stubTrue=e1.stubTrue,L.multiply=Y_.multiply,L.nth=W_.nth,L.noop=e1.noop,L.now=K_.now,L.pad=$_.pad,L.padEnd=$_.padEnd,L.padStart=$_.padStart,L.parseInt=$_.parseInt,L.random=X_.random,L.reduce=G_.reduce,L.reduceRight=G_.reduceRight,L.repeat=$_.repeat,L.replace=$_.replace,L.result=Z_.result,L.round=Y_.round,L.sample=G_.sample,L.size=G_.size,L.snakeCase=$_.snakeCase,L.some=G_.some,L.sortedIndex=W_.sortedIndex,L.sortedIndexBy=W_.sortedIndexBy,L.sortedIndexOf=W_.sortedIndexOf,L.sortedLastIndex=W_.sortedLastIndex,L.sortedLastIndexBy=W_.sortedLastIndexBy,L.sortedLastIndexOf=W_.sortedLastIndexOf,L.startCase=$_.startCase,L.startsWith=$_.startsWith,L.subtract=Y_.subtract,L.sum=Y_.sum,L.sumBy=Y_.sumBy,L.template=$_.template,L.times=e1.times,L.toFinite=J_.toFinite,L.toInteger=wi,L.toLength=J_.toLength,L.toLower=$_.toLower,L.toNumber=J_.toNumber,L.toSafeInteger=J_.toSafeInteger,L.toString=J_.toString,L.toUpper=$_.toUpper,L.trim=$_.trim,L.trimEnd=$_.trimEnd,L.trimStart=$_.trimStart,L.truncate=$_.truncate,L.unescape=$_.unescape,L.uniqueId=e1.uniqueId,L.upperCase=$_.upperCase,L.upperFirst=$_.upperFirst,L.each=G_.forEach,L.eachRight=G_.forEachRight,L.first=W_.head,_1(L,function(){var e={};return nl(L,function(t,n){p1.call(L.prototype,n)||(e[n]=t)}),e}(),{chain:!1}),L.VERSION=s1,(L.templateSettings=$_.templateSettings).imports._=L,be([`bind`,`bindKey`,`curry`,`curryRight`,`partial`,`partialRight`],function(e){L[e].placeholder=L}),be([`drop`,`take`],function(e,t){zi.prototype[e]=function(n){n=n===void 0?1:h1(wi(n),0);var r=this.__filtered__&&!t?new zi(this):this.clone();return r.__filtered__?r.__takeCount__=g1(n,r.__takeCount__):r.__views__.push({size:g1(n,d1),type:e+(r.__dir__<0?`Right`:``)}),r},zi.prototype[e+`Right`]=function(t){return this.reverse()[e](t).reverse()}}),be([`filter`,`map`,`takeWhile`],function(e,t){var n=t+1,r=n==l1||n==u1;zi.prototype[e]=function(e){var t=this.clone();return t.__iteratees__.push({iteratee:qc(e,3),type:n}),t.__filtered__=t.__filtered__||r,t}}),be([`head`,`last`],function(e,t){var n=`take`+(t?`Right`:``);zi.prototype[e]=function(){return this[n](1).value()[0]}}),be([`initial`,`tail`],function(e,t){var n=`drop`+(t?``:`Right`);zi.prototype[e]=function(){return this.__filtered__?new zi(this):this[n](1)}}),zi.prototype.compact=function(){return this.filter(Ee)},zi.prototype.find=function(e){return this.filter(e).head()},zi.prototype.findLast=function(e){return this.reverse().find(e)},zi.prototype.invokeMap=M(function(e,t){return typeof e==`function`?new zi(this):this.map(function(n){return Rd(n,e,t)})}),zi.prototype.reject=function(e){return this.filter(up(qc(e)))},zi.prototype.slice=function(e,t){e=wi(e);var n=this;return n.__filtered__&&(e>0||t<0)?new zi(n):(e<0?n=n.takeRight(-e):e&&(n=n.drop(e)),t!==void 0&&(t=wi(t),n=t<0?n.dropRight(-t):n.take(t-e)),n)},zi.prototype.takeRightWhile=function(e){return this.reverse().takeWhile(e).reverse()},zi.prototype.toArray=function(){return this.take(d1)},nl(zi.prototype,function(e,t){var n=/^(?:filter|find|map|reject)|While$/.test(t),r=/^(?:head|last)$/.test(t),i=L[r?`take`+(t==`last`?`Right`:``):t],a=r||/^find/.test(t);i&&(L.prototype[t]=function(){var t=this.__wrapped__,o=r?[1]:arguments,s=t instanceof zi,c=o[0],l=s||F(t),u=function(e){var t=i.apply(L,ae([e],o));return r&&d?t[0]:t};l&&n&&typeof c==`function`&&c.length!=1&&(s=l=!1);var d=this.__chain__,f=!!this.__actions__.length,p=a&&!d,m=s&&!f;if(!a&&l){t=m?t:new zi(this);var h=e.apply(t,o);return h.__actions__.push({func:Fg,args:[u],thisArg:void 0}),new Gi(h,d)}return p&&m?e.apply(this,o):(h=this.thru(u),p?r?h.value()[0]:h.value():h)})}),be([`pop`,`push`,`shift`,`sort`,`splice`,`unshift`],function(e){var t=f1[e],n=/^(?:push|sort|unshift)$/.test(e)?`tap`:`thru`,r=/^(?:pop|shift)$/.test(e);L.prototype[e]=function(){var e=arguments;if(r&&!this.__chain__){var i=this.value();return t.apply(F(i)?i:[],e)}return this[n](function(n){return t.apply(F(n)?n:[],e)})}}),nl(zi.prototype,function(e,t){var n=L[t];if(n){var r=n.name+``;p1.call(Hi,r)||(Hi[r]=[]),Hi[r].push({name:t,func:n})}}),Hi[Da(void 0,c1).name]=[{name:`wrapper`,func:void 0}],zi.prototype.clone=function(){var e=new zi(this.__wrapped__);return e.__actions__=Ye(this.__actions__),e.__dir__=this.__dir__,e.__filtered__=this.__filtered__,e.__iteratees__=Ye(this.__iteratees__),e.__takeCount__=this.__takeCount__,e.__views__=Ye(this.__views__),e},zi.prototype.reverse=function(){if(this.__filtered__){var e=new zi(this);e.__dir__=-1,e.__filtered__=!0}else e=this.clone(),e.__dir__*=-1;return e},zi.prototype.value=function(){var e=this.__wrapped__.value(),t=this.__dir__,n=F(e),r=t<0,i=n?e.length:0,a=r1(0,i,this.__views__),o=a.start,s=a.end,c=s-o,l=r?s:o-1,u=this.__iteratees__,d=u.length,f=0,p=o1(c,this.__takeCount__);if(!n||!r&&i==c&&p==c)return Vg(e,this.__actions__);var m=[];e:for(;c--&&f<p;){l+=t;for(var h=-1,g=e[l];++h<d;){var _=u[h],v=_.iteratee,y=_.type,b=v(g);if(y==a1)g=b;else if(!b){if(y==i1)continue e;break e}}m[f++]=g}return m},L.prototype.at=Q_.at,L.prototype.chain=Q_.wrapperChain,L.prototype.commit=Q_.commit,L.prototype.next=Q_.next,L.prototype.plant=Q_.plant,L.prototype.reverse=Q_.reverse,L.prototype.toJSON=L.prototype.valueOf=L.prototype.value=Q_.value,L.prototype.first=L.prototype.head,m1&&(L.prototype[m1]=Q_.toIterator);var v1=L,y1=e({add:()=>bi,after:()=>Ei,ary:()=>Xa,assign:()=>Qa,assignIn:()=>$a,assignInWith:()=>eo,assignWith:()=>to,at:()=>To,attempt:()=>ko,before:()=>jo,bind:()=>Po,bindAll:()=>Fo,bindKey:()=>zo,camelCase:()=>lc,capitalize:()=>fs,castArray:()=>uc,ceil:()=>mc,chain:()=>hc,chunk:()=>vc,clamp:()=>bc,clone:()=>Sc,cloneDeep:()=>Le,cloneDeepWith:()=>Tc,cloneWith:()=>Dc,commit:()=>Oc,compact:()=>kc,concat:()=>Ac,cond:()=>Yc,conforms:()=>$c,conformsTo:()=>el,constant:()=>ne,countBy:()=>cl,create:()=>ll,curry:()=>dl,curryRight:()=>pl,debounce:()=>y,deburr:()=>vs,default:()=>v1,defaultTo:()=>ml,defaults:()=>_l,defaultsDeep:()=>bl,defer:()=>Cl,delay:()=>wl,difference:()=>Ol,differenceBy:()=>Al,differenceWith:()=>jl,divide:()=>Ml,drop:()=>Nl,dropRight:()=>Pl,dropRightWhile:()=>Il,dropWhile:()=>Ll,each:()=>zl,eachRight:()=>Wl,endsWith:()=>Gl,entries:()=>Zl,entriesIn:()=>Ql,eq:()=>le,escape:()=>nu,escapeRegExp:()=>au,every:()=>cu,extend:()=>$a,extendWith:()=>eo,fill:()=>fu,filter:()=>mu,find:()=>vu,findIndex:()=>_u,findKey:()=>bu,findLast:()=>wu,findLastIndex:()=>Cu,findLastKey:()=>Tu,first:()=>Eu,flatMap:()=>ku,flatMapDeep:()=>ju,flatMapDepth:()=>Mu,flatten:()=>Co,flattenDeep:()=>Pu,flattenDepth:()=>Fu,flip:()=>Lu,floor:()=>Ru,flow:()=>Gu,flowRight:()=>Ku,forEach:()=>zl,forEachRight:()=>Wl,forIn:()=>qu,forInRight:()=>Ju,forOwn:()=>Yu,forOwnRight:()=>Xu,fromPairs:()=>Zu,functions:()=>$u,functionsIn:()=>ed,get:()=>vo,groupBy:()=>nd,gt:()=>ad,gte:()=>od,has:()=>ld,hasIn:()=>Bc,head:()=>Eu,identity:()=>Ee,inRange:()=>pd,includes:()=>yd,indexOf:()=>xd,initial:()=>Sd,intersection:()=>Ed,intersectionBy:()=>Dd,intersectionWith:()=>Od,invert:()=>Md,invertBy:()=>Id,invoke:()=>zd,invokeMap:()=>Bd,isArguments:()=>de,isArray:()=>F,isArrayBuffer:()=>Wd,isArrayLike:()=>se,isArrayLikeObject:()=>Se,isBoolean:()=>Kd,isBuffer:()=>k,isDate:()=>Xd,isElement:()=>Zd,isEmpty:()=>tf,isEqual:()=>Re,isEqualWith:()=>nf,isError:()=>Oo,isFinite:()=>af,isFunction:()=>qe,isInteger:()=>of,isLength:()=>ve,isMap:()=>xe,isMatch:()=>sf,isMatchWith:()=>cf,isNaN:()=>df,isNative:()=>mf,isNil:()=>hf,isNull:()=>gf,isNumber:()=>uf,isObject:()=>te,isObjectLike:()=>E,isPlainObject:()=>j,isRegExp:()=>bf,isSafeInteger:()=>Sf,isSet:()=>Ae,isString:()=>hd,isSymbol:()=>S,isTypedArray:()=>fe,isUndefined:()=>Cf,isWeakMap:()=>Tf,isWeakSet:()=>Df,iteratee:()=>kf,join:()=>jf,kebabCase:()=>Mf,keyBy:()=>Nf,keys:()=>re,keysIn:()=>Fe,last:()=>kl,lastIndexOf:()=>Lf,lodash:()=>L,lowerCase:()=>Rf,lowerFirst:()=>zf,lt:()=>Vf,lte:()=>Hf,map:()=>Ou,mapKeys:()=>Uf,mapValues:()=>Wf,matches:()=>Kf,matchesProperty:()=>Jf,max:()=>Xf,maxBy:()=>Zf,mean:()=>tp,meanBy:()=>np,memoize:()=>oo,merge:()=>Je,mergeWith:()=>yl,method:()=>rp,methodOf:()=>ip,min:()=>ap,minBy:()=>op,mixin:()=>sp,multiply:()=>cp,negate:()=>up,next:()=>gp,noop:()=>Bi,now:()=>x,nth:()=>vp,nthArg:()=>yp,omit:()=>Ep,omitBy:()=>Ap,once:()=>jp,orderBy:()=>Ip,over:()=>Rp,overArgs:()=>Vp,overEvery:()=>Hp,overSome:()=>Up,pad:()=>_m,padEnd:()=>vm,padStart:()=>ym,parseInt:()=>Sm,partial:()=>wm,partialRight:()=>Em,partition:()=>Dm,pick:()=>km,pickBy:()=>kp,plant:()=>Am,property:()=>Kc,propertyOf:()=>jm,pull:()=>Im,pullAll:()=>Fm,pullAllBy:()=>Lm,pullAllWith:()=>Rm,pullAt:()=>Vm,random:()=>Jm,range:()=>$m,rangeRight:()=>eh,rearg:()=>nh,reduce:()=>ih,reduceRight:()=>oh,reject:()=>sh,remove:()=>ch,repeat:()=>lh,replace:()=>uh,rest:()=>fh,result:()=>ph,reverse:()=>hh,round:()=>gh,sample:()=>yh,sampleSize:()=>Ch,set:()=>wh,setWith:()=>Th,shuffle:()=>Oh,size:()=>jh,slice:()=>Mh,snakeCase:()=>Nh,some:()=>Fh,sortBy:()=>Ih,sortedIndex:()=>Uh,sortedIndexBy:()=>Wh,sortedIndexOf:()=>Gh,sortedLastIndex:()=>Kh,sortedLastIndexBy:()=>qh,sortedLastIndexOf:()=>Jh,sortedUniq:()=>Xh,sortedUniqBy:()=>Zh,split:()=>$h,spread:()=>ng,startCase:()=>rg,startsWith:()=>ig,stubArray:()=>$e,stubFalse:()=>ce,stubObject:()=>ag,stubString:()=>og,stubTrue:()=>sg,subtract:()=>cg,sum:()=>lg,sumBy:()=>ug,tail:()=>dg,take:()=>fg,takeRight:()=>pg,takeRightWhile:()=>mg,takeWhile:()=>hg,tap:()=>gg,template:()=>Pg,templateSettings:()=>Cg,throttle:()=>C,thru:()=>Fg,times:()=>zg,toArray:()=>hp,toFinite:()=>Ci,toInteger:()=>wi,toIterator:()=>Bg,toJSON:()=>Hg,toLength:()=>uu,toLower:()=>Ug,toNumber:()=>v,toPairs:()=>Zl,toPairsIn:()=>Ql,toPath:()=>Wg,toPlainObject:()=>Me,toSafeInteger:()=>Kg,toString:()=>po,toUpper:()=>qg,transform:()=>Jg,trim:()=>Zg,trimEnd:()=>Qg,trimStart:()=>e_,truncate:()=>i_,unary:()=>a_,unescape:()=>l_,union:()=>p_,unionBy:()=>m_,unionWith:()=>h_,uniq:()=>g_,uniqBy:()=>__,uniqWith:()=>v_,uniqueId:()=>b_,unset:()=>x_,unzip:()=>C_,unzipWith:()=>w_,update:()=>E_,updateWith:()=>D_,upperCase:()=>O_,upperFirst:()=>ds,value:()=>Hg,valueOf:()=>Hg,values:()=>_d,valuesIn:()=>k_,without:()=>A_,words:()=>oc,wrap:()=>j_,wrapperAt:()=>M_,wrapperChain:()=>N_,wrapperCommit:()=>Oc,wrapperLodash:()=>L,wrapperNext:()=>gp,wrapperPlant:()=>Am,wrapperReverse:()=>P_,wrapperToIterator:()=>Bg,wrapperValue:()=>Hg,xor:()=>I_,xorBy:()=>L_,xorWith:()=>R_,zip:()=>z_,zipObject:()=>V_,zipObjectDeep:()=>H_,zipWith:()=>U_}),b1=e=>Array.isArray(e),x1=e=>typeof e==`object`&&!!e&&!b1(e),S1=e=>typeof e==`string`,C1=(e,t)=>e===t||e!==null&&t!==null&&typeof e==`object`&&typeof t==`object`&&Object.keys(e).length===Object.keys(t).length&&Object.entries(e).every(([e,n])=>C1(n,t[e])),w1=(e,t)=>{let n=e?.[t];if(n!==void 0){if(!Object.hasOwn(e,t)||Array.isArray(e)&&!/^\d+$/.test(t)||typeof e!=`object`)throw TypeError(`Unsupported property "${t}"`);return n}};function T1(e){return(...t)=>{let n=t.map(e=>R1(e)),r=n[0],i=n[1];return n.length===1?t=>e(r(t)):n.length===2?t=>e(r(t),i(t)):t=>e(...n.map(e=>e(t)))}}var E1={boolean:0,number:1,string:2},D1=3,O1=(e,t)=>typeof e==typeof t&&typeof e in E1&&e>t,k1=(e,t)=>C1(e,t)||O1(e,t),A1=(e,t)=>typeof e==typeof t&&typeof e in E1&&e<t,j1={pipe:(...e)=>{let t=e.map(e=>R1(e));return e=>t.reduce((e,t)=>t(e),e)},object:e=>{let t=Object.keys(e).map(t=>[t,R1(e[t])]);return e=>{let n={};for(let[r,i]of t)n[r]=i(e);return n}},array:(...e)=>{let t=e.map(e=>R1(e));return e=>t.map(t=>t(e))},get:(...e)=>{if(e.length===0)return e=>e??null;if(e.length===1){let t=e[0];return e=>w1(e,t)??null}return t=>{let n=t;for(let t of e)n=w1(n,t);return n??null}},map:e=>{let t=R1(e);return e=>e.map(t)},mapObject:e=>{let t=R1(e);return e=>{let n={};for(let r of Object.keys(e)){let i=t({key:r,value:e[r]});n[i.key]=i.value}return n}},mapKeys:e=>{let t=R1(e);return e=>{let n={};for(let r of Object.keys(e)){let i=t(r);n[i]=e[r]}return n}},mapValues:e=>{let t=R1(e);return e=>{let n={};for(let r of Object.keys(e))n[r]=t(e[r]);return n}},filter:e=>{let t=R1(e);return e=>e.filter(e=>M1(t(e)))},sort:(e=[`get`],t)=>{let n=R1(e),r=t===`desc`?-1:1;function i(e,t){let i=n(e),a=n(t);if(typeof i!=typeof a){let e=E1[typeof i]??D1,t=E1[typeof a]??D1;return e>t?r:e<t?-r:0}return typeof i in E1?i>a?r:i<a?-r:0:0}return e=>e.slice().sort(i)},reverse:()=>e=>e.toReversed(),pick:(...e)=>{let t=e.map(([e,...t])=>[t[t.length-1],j1.get(...t)]),n=(e,t)=>{let n={};for(let[r,i]of t)n[r]=i(e);return n};return e=>b1(e)?e.map(e=>n(e,t)):n(e,t)},groupBy:e=>{let t=R1(e);return e=>{let n={};for(let r of e){let e=t(r);n[e]?n[e].push(r):n[e]=[r]}return n}},keyBy:e=>{let t=R1(e);return e=>{let n={};for(let r of e){let e=t(r);e in n||(n[e]=r)}return n}},flatten:()=>e=>e.flat(),join:(e=``)=>t=>t.join(e),split:T1((e,t)=>t===void 0?e.trim().split(/\s+/):e.split(t)),substring:T1((e,t,n)=>e.slice(Math.max(t,0),n)),uniq:()=>e=>{let t=[];for(let n of e)t.findIndex(e=>C1(e,n))===-1&&t.push(n);return t},uniqBy:e=>t=>Object.values(j1.keyBy(e)(t)),limit:e=>t=>t.slice(0,Math.max(e,0)),size:()=>e=>e.length,keys:()=>Object.keys,values:()=>Object.values,prod:()=>e=>N1(e,(e,t)=>e*t),sum:()=>e=>b1(e)?e.reduce((e,t)=>e+t,0):F1(),average:()=>e=>b1(e)?e.length>0?e.reduce((e,t)=>e+t)/e.length:null:F1(),min:()=>e=>N1(e,(e,t)=>Math.min(e,t)),max:()=>e=>N1(e,(e,t)=>Math.max(e,t)),and:T1((...e)=>N1(e,(e,t)=>!!(e&&t))),or:T1((...e)=>N1(e,(e,t)=>!!(e||t))),not:T1(e=>!e),exists:e=>{let t=e.slice(1),n=t.pop(),r=j1.get(...t);return e=>{let t=r(e);return!!t&&Object.hasOwnProperty.call(t,n)}},if:(e,t,n)=>{let r=R1(e),i=R1(t),a=R1(n);return e=>M1(r(e))?i(e):a(e)},in:(e,t)=>{let n=R1(e),r=R1(t);return e=>{let t=n(e);return r(e).findIndex(e=>C1(e,t))!==-1}},"not in":(e,t)=>{let n=j1.in(e,t);return e=>!n(e)},regex:(e,t,n)=>{let r=new RegExp(t,n),i=R1(e);return e=>r.test(i(e))},match:(e,t,n)=>{let r=new RegExp(t,n),i=R1(e);return e=>{let t=i(e).match(r);return t?P1(t):null}},matchAll:(e,t,n)=>{let r=new RegExp(t,`${n??``}g`),i=R1(e);return e=>Array.from(i(e).matchAll(r)).map(P1)},eq:T1(C1),gt:T1(O1),gte:T1(k1),lt:T1(A1),lte:T1((e,t)=>C1(e,t)||A1(e,t)),ne:T1((e,t)=>!C1(e,t)),add:T1((e,t)=>e+t),subtract:T1((e,t)=>e-t),multiply:T1((e,t)=>e*t),divide:T1((e,t)=>e/t),mod:T1((e,t)=>e%t),pow:T1((e,t)=>e**t),abs:T1(Math.abs),round:T1((e,t=0)=>+`${Math.round(+`${e}e${t}`)}e${-t}`),number:T1(e=>{let t=Number(e);return Number.isNaN(Number(e))?null:t}),string:T1(String)},M1=e=>e!==null&&e!==0&&e!==!1,N1=(e,t)=>(b1(e)||F1(),e.length===0?null:e.reduce(t)),P1=e=>{let[t,...n]=e,r=e.groups;return n.length?r?{value:t,groups:n,namedGroups:r}:{value:t,groups:n}:{value:t}},F1=()=>{I1(`Array expected`)},I1=e=>{throw TypeError(e)},L1=[];function R1(e,t){L1.unshift({...j1,...L1[0],...t?.functions});try{let t=b1(e)?z1(e,L1[0]):x1(e)?I1(`Function notation ["object", {...}] expected but got ${JSON.stringify(e)}`):()=>e;return n=>{try{return t(n)}catch(t){throw t.jsonquery=[{data:n,query:e},...t.jsonquery??[]],t}}}finally{L1.shift()}}function z1(e,t){let[n,...r]=e,i=t[n];return i||I1(`Unknown function '${n}'`),i(...r)}var B1=[{pow:`^`},{multiply:`*`,divide:`/`,mod:`%`},{add:`+`,subtract:`-`},{gt:`>`,gte:`>=`,lt:`<`,lte:`<=`,in:`in`,"not in":`not in`},{eq:`==`,ne:`!=`},{and:`and`},{or:`or`},{pipe:`|`}],V1=[`|`,`and`,`or`],H1=[`|`,`and`,`or`,`*`,`/`,`%`,`+`,`-`];function U1(e,t){if(!b1(t))throw Error(`Invalid custom operators`);return t.reduce(W1,e)}function W1(e,{name:t,op:n,at:r,after:i,before:a}){if(r)return e.map(e=>Object.values(e).includes(r)?{...e,[t]:n}:e);let o=i??a,s=e.findIndex(e=>Object.values(e).includes(o));if(s!==-1)return e.toSpliced(s+ +!!i,0,{[t]:n});throw Error(`Invalid custom operator`)}var G1=/^[a-zA-Z_$][a-zA-Z\d_$]*$/,K1=/^[a-zA-Z_$][a-zA-Z\d_$]*/,q1=/^"(?:[^"\\]|\\.)*"/,J1=/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/,Y1=/^(0|[1-9][0-9]*)/,X1=/^(true|false|null)/,Z1=/^[ \n\t\r]+/;function Q1(e,t){let n=t?.operators??[],r=U1(B1,n),i=Object.assign({},...r),a=V1.concat(n.filter(e=>e.vararg).map(e=>e.op)),o=H1.concat(n.filter(e=>e.leftAssociative).map(e=>e.op)),s=(t=r.length-1)=>{let n=r[t];if(!n)return l();let d=e[w]===`(`,f=s(t-1);for(;;){if(x(),e[w]===`.`&&`pipe`in n){let e=u();f=f[0]===`pipe`?[...f,e]:[`pipe`,f,e];continue}let r=w,l=c(n);if(!l)break;let p=s(t-1),m=l===f[0]&&!d;if(m&&!o.includes(i[l])){w=r;break}f=m&&a.includes(i[l])?[...f,p]:[l,f,p]}return f},c=t=>{let n=Object.keys(t).sort((e,t)=>t.length-e.length);for(let r of n){let n=t[r];if(e.substring(w,w+n.length)===n)return w+=n.length,x(),r}},l=()=>{if(x(),e[w]===`(`){w++;let e=s();return S(`)`),e}return u()},u=()=>{if(e[w]===`.`){let t=[];for(;e[w]===`.`;)w++,t.push(m()??h()??_()??C(`Property expected`)),x();return[`get`,...t]}return d()},d=()=>{let t=w,n=h();if(x(),!n||e[w]!==`(`)return w=t,f();w++,x();let r=e[w]===`)`?[]:[s()];for(;w<e.length&&e[w]!==`)`;)x(),S(`,`),r.push(s());return S(`)`),[n,...r]},f=()=>{if(e[w]===`{`){w++,x();let t={},n=!0;for(;w<e.length&&e[w]!==`}`;){n?n=!1:(S(`,`),x());let e=m()??h()??_()??C(`Key expected`);x(),S(`:`),t[e]=s()}return S(`}`),[`object`,t]}return p()},p=()=>{if(e[w]===`[`){w++,x();let t=[],n=!0;for(;w<e.length&&e[w]!==`]`;)n?n=!1:(S(`,`),x()),t.push(s());return S(`]`),[`array`,...t]}return m()??g()??v()},m=()=>b(q1,JSON.parse),h=()=>b(K1,e=>e),g=()=>b(J1,JSON.parse),_=()=>b(Y1,JSON.parse),v=()=>{let e=b(X1,JSON.parse);if(e!==void 0)return e;C(`Value expected`)},y=()=>{x(),w<e.length&&C(`Unexpected part '${e.substring(w)}'`)},b=(t,n)=>{let r=e.substring(w).match(t);if(r)return w+=r[0].length,n(r[0])},x=()=>b(Z1,e=>e),S=t=>{e[w]!==t&&C(`Character '${t}' expected`),w++},C=(e,t=w)=>{throw SyntaxError(`${e} (pos: ${t})`)},w=0,T=s();return y(),T}var $1=40,e0=`  `,t0=(e,t)=>{let n=t?.indentation??e0,r=t?.operators??[],i=U1(B1,r),a=Object.assign({},...i),o=H1.concat(r.filter(e=>e.leftAssociative).map(e=>e.op)),s=(e,t,n=!1)=>b1(e)?c(e,t,n):JSON.stringify(e),c=(e,t,r)=>{let[c,...d]=e;if(c===`get`&&d.length>0)return u(d);if(c===`object`)return l(d[0],t);if(c===`array`){let e=d.map(e=>s(e,t));return f(e,[`[`,`, `,`]`],[`[
${t+n}`,`,
${t+n}`,`
${t}]`])}let p=a[c];if(p){let e=r?`(`:``,a=r?`)`:``,l=d.map((e,r)=>{let a=e?.[0],l=i.findIndex(e=>c in e),u=i.findIndex(e=>a in e),d=l<u||l===u&&r>0||c===a&&!o.includes(p);return s(e,t+n,d)});return f(l,[e,` ${p} `,a],[e,`
${t+n}${p} `,a])}let m=d.length===1?t:t+n,h=d.map(e=>s(e,m));return f(h,[`${c}(`,`, `,`)`],d.length===1?[`${c}(`,`,
${t}`,`)`]:[`${c}(
${m}`,`,
${m}`,`
${t})`])},l=(e,t)=>{let r=t+n,i=Object.entries(e).map(([e,t])=>`${d(e)}: ${s(t,r)}`);return f(i,[`{ `,`, `,` }`],[`{
${r}`,`,
${r}`,`
${t}}`])},u=e=>e.map(e=>`.${d(e)}`).join(``),d=e=>G1.test(e)?e:JSON.stringify(e),f=(e,[n,r,i],[a,o,s])=>n.length+e.reduce((e,t)=>e+t.length+r.length,0)-r.length+i.length<=(t?.maxLineLength??$1)?n+e.join(r)+i:a+e.join(o)+s;return s(e,``)};function n0(e,t,n){return R1(S1(t)?Q1(t,n):t,n)(e)}var r0={prefix:`far`,iconName:`clock`,icon:[512,512,[128339,`clock-four`],`f017`,`M464 256a208 208 0 1 1 -416 0 208 208 0 1 1 416 0zM0 256a256 256 0 1 0 512 0 256 256 0 1 0 -512 0zM232 120l0 136c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2 280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24z`]},i0={prefix:`far`,iconName:`square-check`,icon:[448,512,[9745,9989,61510,`check-square`],`f14a`,`M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0zM64 80c-8.8 0-16 7.2-16 16l0 320c0 8.8 7.2 16 16 16l320 0c8.8 0 16-7.2 16-16l0-320c0-8.8-7.2-16-16-16L64 80zm230.7 89.9c7.8-10.7 22.8-13.1 33.5-5.3 10.7 7.8 13.1 22.8 5.3 33.5L211.4 366.1c-4.1 5.7-10.5 9.3-17.5 9.8-7 .5-13.9-2-18.8-6.9l-55.9-55.9c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l36 36 105.6-145.2z`]},a0={prefix:`far`,iconName:`lightbulb`,icon:[384,512,[128161],`f0eb`,`M296.5 291.1C321 265.2 336 230.4 336 192 336 112.5 271.5 48 192 48S48 112.5 48 192c0 38.4 15 73.2 39.5 99.1 21.3 22.4 44.9 54 53.3 92.9l102.4 0c8.4-39 32-70.5 53.3-92.9zm34.8 33C307.7 349 288 379.4 288 413.7l0 18.3c0 44.2-35.8 80-80 80l-32 0c-44.2 0-80-35.8-80-80l0-18.3C96 379.4 76.3 349 52.7 324.1 20 289.7 0 243.2 0 192 0 86 86 0 192 0S384 86 384 192c0 51.2-20 97.7-52.7 132.1zM144 184c0 13.3-10.7 24-24 24s-24-10.7-24-24c0-48.6 39.4-88 88-88 13.3 0 24 10.7 24 24s-10.7 24-24 24c-22.1 0-40 17.9-40 40z`]},o0={prefix:`far`,iconName:`square`,icon:[448,512,[9632,9723,9724,61590],`f0c8`,`M384 80c8.8 0 16 7.2 16 16l0 320c0 8.8-7.2 16-16 16L64 432c-8.8 0-16-7.2-16-16L48 96c0-8.8 7.2-16 16-16l320 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z`]},s0={prefix:`fas`,iconName:`rotate`,icon:[512,512,[128260,`sync-alt`],`f2f1`,`M480.1 192l7.9 0c13.3 0 24-10.7 24-24l0-144c0-9.7-5.8-18.5-14.8-22.2S477.9 .2 471 7L419.3 58.8C375 22.1 318 0 256 0 127 0 20.3 95.4 2.6 219.5 .1 237 12.2 253.2 29.7 255.7s33.7-9.7 36.2-27.1C79.2 135.5 159.3 64 256 64 300.4 64 341.2 79 373.7 104.3L327 151c-6.9 6.9-8.9 17.2-5.2 26.2S334.3 192 344 192l136.1 0zm29.4 100.5c2.5-17.5-9.7-33.7-27.1-36.2s-33.7 9.7-36.2 27.1c-13.3 93-93.4 164.5-190.1 164.5-44.4 0-85.2-15-117.7-40.3L185 361c6.9-6.9 8.9-17.2 5.2-26.2S177.7 320 168 320L24 320c-13.3 0-24 10.7-24 24L0 488c0 9.7 5.8 18.5 14.8 22.2S34.1 511.8 41 505l51.8-51.8C137 489.9 194 512 256 512 385 512 491.7 416.6 509.4 292.5z`]},c0={prefix:`fas`,iconName:`paste`,icon:[512,512,[`file-clipboard`],`f0ea`,`M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z`]},l0={prefix:`fas`,iconName:`crop-simple`,icon:[512,512,[`crop-alt`],`f565`,`M128 32c0-17.7-14.3-32-32-32S64 14.3 64 32l0 32-32 0C14.3 64 0 78.3 0 96s14.3 32 32 32l32 0 0 256c0 35.3 28.7 64 64 64l208 0 0-64-208 0 0-352zM384 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-32 32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0 0-256c0-35.3-28.7-64-64-64l-208 0 0 64 208 0 0 352z`]},u0={prefix:`fas`,iconName:`filter`,icon:[512,512,[],`f0b0`,`M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z`]},d0={prefix:`fas`,iconName:`square-caret-down`,icon:[448,512,[`caret-square-down`],`f150`,`M384 480c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0zM224 352c-6.7 0-13-2.8-17.6-7.7l-104-112c-6.5-7-8.2-17.2-4.4-25.9S110.5 192 120 192l208 0c9.5 0 18.2 5.7 22 14.4s2.1 18.9-4.4 25.9l-104 112c-4.5 4.9-10.9 7.7-17.6 7.7z`]},f0={prefix:`fas`,iconName:`caret-right`,icon:[256,512,[],`f0da`,`M249.3 235.8c10.2 12.6 9.5 31.1-2.2 42.8l-128 128c-9.2 9.2-22.9 11.9-34.9 6.9S64.5 396.9 64.5 384l0-256c0-12.9 7.8-24.6 19.8-29.6s25.7-2.2 34.9 6.9l128 128 2.2 2.4z`]},p0={prefix:`fas`,iconName:`magnifying-glass`,icon:[512,512,[128269,`search`],`f002`,`M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z`]},m0={prefix:`fas`,iconName:`eye`,icon:[576,512,[128065],`f06e`,`M288 32c-80.8 0-145.5 36.8-192.6 80.6-46.8 43.5-78.1 95.4-93 131.1-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6s145.5-36.8 192.6-80.6c46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6zM144 256a144 144 0 1 1 288 0 144 144 0 1 1 -288 0zm144-64c0 35.3-28.7 64-64 64-11.5 0-22.3-3-31.7-8.4-1 10.9-.1 22.1 2.9 33.2 13.7 51.2 66.4 81.6 117.6 67.9s81.6-66.4 67.9-117.6c-12.2-45.7-55.5-74.8-101.1-70.8 5.3 9.3 8.4 20.1 8.4 31.7z`]},h0={prefix:`fas`,iconName:`caret-left`,icon:[256,512,[],`f0d9`,`M7.7 235.8c-10.3 12.6-9.5 31.1 2.2 42.8l128 128c9.2 9.2 22.9 11.9 34.9 6.9s19.8-16.6 19.8-29.6l0-256c0-12.9-7.8-24.6-19.8-29.6s-25.7-2.2-34.9 6.9l-128 128-2.2 2.4z`]},g0={prefix:`fas`,iconName:`chevron-up`,icon:[448,512,[],`f077`,`M201.4 105.4c12.5-12.5 32.8-12.5 45.3 0l192 192c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L224 173.3 54.6 342.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l192-192z`]},_0={prefix:`fas`,iconName:`circle-notch`,icon:[512,512,[],`f1ce`,`M222.7 32.1c5 16.9-4.6 34.8-21.5 39.8-79.3 23.6-137.1 97.1-137.1 184.1 0 106 86 192 192 192s192-86 192-192c0-86.9-57.8-160.4-137.1-184.1-16.9-5-26.6-22.9-21.5-39.8s22.9-26.6 39.8-21.5C434.9 42.1 512 140 512 256 512 397.4 397.4 512 256 512S0 397.4 0 256c0-116 77.1-213.9 182.9-245.4 16.9-5 34.8 4.6 39.8 21.5z`]},v0={prefix:`fas`,iconName:`ellipsis-vertical`,icon:[128,512,[`ellipsis-v`],`f142`,`M64 144a56 56 0 1 1 0-112 56 56 0 1 1 0 112zm0 224c30.9 0 56 25.1 56 56s-25.1 56-56 56-56-25.1-56-56 25.1-56 56-56zm56-112c0 30.9-25.1 56-56 56s-56-25.1-56-56 25.1-56 56-56 56 25.1 56 56z`]},y0={prefix:`fas`,iconName:`pen-to-square`,icon:[512,512,[`edit`],`f044`,`M471.6 21.7c-21.9-21.9-57.3-21.9-79.2 0L368 46.1 465.9 144 490.3 119.6c21.9-21.9 21.9-57.3 0-79.2L471.6 21.7zm-299.2 220c-6.1 6.1-10.8 13.6-13.5 21.9l-29.6 88.8c-2.9 8.6-.6 18.1 5.8 24.6s15.9 8.7 24.6 5.8l88.8-29.6c8.2-2.7 15.7-7.4 21.9-13.5L432 177.9 334.1 80 172.4 241.7zM96 64C43 64 0 107 0 160L0 416c0 53 43 96 96 96l256 0c53 0 96-43 96-96l0-96c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7-14.3 32-32 32L96 448c-17.7 0-32-14.3-32-32l0-256c0-17.7 14.3-32 32-32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L96 64z`]},b0={prefix:`fas`,iconName:`clone`,icon:[512,512,[],`f24d`,`M288 448l-224 0 0-224 48 0 0-64-48 0c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l224 0c35.3 0 64-28.7 64-64l0-48-64 0 0 48zm-64-96l224 0c35.3 0 64-28.7 64-64l0-224c0-35.3-28.7-64-64-64L224 0c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64z`]},x0={prefix:`fas`,iconName:`square-check`,icon:[448,512,[9745,9989,61510,`check-square`],`f14a`,`M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0zM342 145.7c-10.7-7.8-25.7-5.4-33.5 5.3L189.1 315.2 137 263.1c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l72 72c5 5 11.9 7.5 18.8 7s13.4-4.1 17.5-9.8L347.3 179.2c7.8-10.7 5.4-25.7-5.3-33.5z`]},S0={prefix:`fas`,iconName:`square-caret-up`,icon:[448,512,[`caret-square-up`],`f151`,`M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zM224 160c6.7 0 13 2.8 17.6 7.7l104 112c6.5 7 8.2 17.2 4.4 25.9S337.5 320 328 320l-208 0c-9.5 0-18.2-5.7-22-14.4s-2.1-18.9 4.4-25.9l104-112c4.5-4.9 10.9-7.7 17.6-7.7z`]},C0={prefix:`fas`,iconName:`code`,icon:[576,512,[],`f121`,`M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z`]},w0={prefix:`fas`,iconName:`angle-right`,icon:[256,512,[8250],`f105`,`M247.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L179.2 256 41.9 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160z`]},T0={prefix:`fas`,iconName:`gear`,icon:[512,512,[9881,`cog`],`f013`,`M195.1 9.5C198.1-5.3 211.2-16 226.4-16l59.8 0c15.2 0 28.3 10.7 31.3 25.5L332 79.5c14.1 6 27.3 13.7 39.3 22.8l67.8-22.5c14.4-4.8 30.2 1.2 37.8 14.4l29.9 51.8c7.6 13.2 4.9 29.8-6.5 39.9L447 233.3c.9 7.4 1.3 15 1.3 22.7s-.5 15.3-1.3 22.7l53.4 47.5c11.4 10.1 14 26.8 6.5 39.9l-29.9 51.8c-7.6 13.1-23.4 19.2-37.8 14.4l-67.8-22.5c-12.1 9.1-25.3 16.7-39.3 22.8l-14.4 69.9c-3.1 14.9-16.2 25.5-31.3 25.5l-59.8 0c-15.2 0-28.3-10.7-31.3-25.5l-14.4-69.9c-14.1-6-27.2-13.7-39.3-22.8L73.5 432.3c-14.4 4.8-30.2-1.2-37.8-14.4L5.8 366.1c-7.6-13.2-4.9-29.8 6.5-39.9l53.4-47.5c-.9-7.4-1.3-15-1.3-22.7s.5-15.3 1.3-22.7L12.3 185.8c-11.4-10.1-14-26.8-6.5-39.9L35.7 94.1c7.6-13.2 23.4-19.2 37.8-14.4l67.8 22.5c12.1-9.1 25.3-16.7 39.3-22.8L195.1 9.5zM256.3 336a80 80 0 1 0 -.6-160 80 80 0 1 0 .6 160z`]},E0={prefix:`fas`,iconName:`up-right-and-down-left-from-center`,icon:[512,512,[`expand-alt`],`f424`,`M344 0L488 0c13.3 0 24 10.7 24 24l0 144c0 9.7-5.8 18.5-14.8 22.2s-19.3 1.7-26.2-5.2l-39-39-87 87c-9.4 9.4-24.6 9.4-33.9 0l-32-32c-9.4-9.4-9.4-24.6 0-33.9l87-87-39-39c-6.9-6.9-8.9-17.2-5.2-26.2S334.3 0 344 0zM168 512L24 512c-13.3 0-24-10.7-24-24L0 344c0-9.7 5.8-18.5 14.8-22.2S34.1 320.2 41 327l39 39 87-87c9.4-9.4 24.6-9.4 33.9 0l32 32c9.4 9.4 9.4 24.6 0 33.9l-87 87 39 39c6.9 6.9 8.9 17.2 5.2 26.2S177.7 512 168 512z`]},D0={prefix:`fas`,iconName:`wrench`,icon:[576,512,[128295],`f0ad`,`M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8 16.5 4.3 24.1l-88.7 88.7c-3 3-4.7 7.1-4.7 11.3l0 41.4c0 8.8 7.2 16 16 16l41.4 0c4.2 0 8.3-1.7 11.3-4.7l88.7-88.7z`]},O0={prefix:`fas`,iconName:`trash-can`,icon:[448,512,[61460,`trash-alt`],`f2ed`,`M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24z`]},k0={prefix:`fas`,iconName:`check`,icon:[448,512,[10003,10004],`f00c`,`M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z`]},A0={prefix:`fas`,iconName:`xmark`,icon:[384,512,[128473,10005,10006,10060,215,`close`,`multiply`,`remove`,`times`],`f00d`,`M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z`]},j0=A0,M0=A0,N0={prefix:`fas`,iconName:`pen`,icon:[512,512,[128394],`f304`,`M352.9 21.2L308 66.1 445.9 204 490.8 159.1C504.4 145.6 512 127.2 512 108s-7.6-37.6-21.2-51.1L455.1 21.2C441.6 7.6 423.2 0 404 0s-37.6 7.6-51.1 21.2zM274.1 100L58.9 315.1c-10.7 10.7-18.5 24.1-22.6 38.7L.9 481.6c-2.3 8.3 0 17.3 6.2 23.4s15.1 8.5 23.4 6.2l127.8-35.5c14.6-4.1 27.9-11.8 38.7-22.6L412 237.9 274.1 100z`]},P0={prefix:`fas`,iconName:`chevron-down`,icon:[448,512,[],`f078`,`M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z`]},F0={prefix:`fas`,iconName:`angle-down`,icon:[384,512,[8964],`f107`,`M169.4 374.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 306.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z`]},I0={prefix:`fas`,iconName:`arrow-down-short-wide`,icon:[576,512,[`sort-amount-desc`,`sort-amount-down-alt`],`f884`,`M246.6 374.6l-96 96c-12.5 12.5-32.8 12.5-45.3 0l-96-96c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L96 370.7 96 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 306.7 41.4-41.4c12.5-12.5 32.8-12.5 45.3 0s12.5 32.8 0 45.3zM320 32l32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 128l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 128l160 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-160 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 128l224 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z`]},L0={prefix:`fas`,iconName:`triangle-exclamation`,icon:[512,512,[9888,`exclamation-triangle`,`warning`],`f071`,`M256 0c14.7 0 28.2 8.1 35.2 21l216 400c6.7 12.4 6.4 27.4-.8 39.5S486.1 480 472 480L40 480c-14.1 0-27.2-7.4-34.4-19.5s-7.5-27.1-.8-39.5l216-400c7-12.9 20.5-21 35.2-21zm0 352a32 32 0 1 0 0 64 32 32 0 1 0 0-64zm0-192c-18.2 0-32.7 15.5-31.4 33.7l7.4 104c.9 12.5 11.4 22.3 23.9 22.3 12.6 0 23-9.7 23.9-22.3l7.4-104c1.3-18.2-13.1-33.7-31.4-33.7z`]},R0={prefix:`fas`,iconName:`scissors`,icon:[512,512,[9984,9986,9988,`cut`],`f0c4`,`M192 256l-39.5 39.5c-12.6-4.9-26.2-7.5-40.5-7.5-61.9 0-112 50.1-112 112s50.1 112 112 112 112-50.1 112-112c0-14.3-2.7-27.9-7.5-40.5L499.2 76.8c7.1-7.1 7.1-18.5 0-25.6-28.3-28.3-74.1-28.3-102.4 0L256 192 216.5 152.5c4.9-12.6 7.5-26.2 7.5-40.5 0-61.9-50.1-112-112-112S0 50.1 0 112 50.1 224 112 224c14.3 0 27.9-2.7 40.5-7.5L192 256zm97.9 97.9L396.8 460.8c28.3 28.3 74.1 28.3 102.4 0 7.1-7.1 7.1-18.5 0-25.6l-145.3-145.3-64 64zM64 112a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zm48 240a48 48 0 1 1 0 96 48 48 0 1 1 0-96z`]},z0={prefix:`fas`,iconName:`arrow-right-arrow-left`,icon:[512,512,[8644,`exchange`],`f0ec`,`M502.6 150.6l-96 96c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L402.7 160 32 160c-17.7 0-32-14.3-32-32S14.3 96 32 96l370.7 0-41.4-41.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l96 96c12.5 12.5 12.5 32.8 0 45.3zm-397.3 352l-96-96c-12.5-12.5-12.5-32.8 0-45.3l96-96c12.5-12.5 32.8-12.5 45.3 0s12.5 32.8 0 45.3L109.3 352 480 352c17.7 0 32 14.3 32 32s-14.3 32-32 32l-370.7 0 41.4 41.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0z`]},B0={prefix:`fas`,iconName:`caret-up`,icon:[320,512,[],`f0d8`,`M140.3 135.2c12.6-10.3 31.1-9.5 42.8 2.2l128 128c9.2 9.2 11.9 22.9 6.9 34.9S301.4 320 288.5 320l-256 0c-12.9 0-24.6-7.8-29.6-19.8S.7 274.5 9.9 265.4l128-128 2.4-2.2z`]},V0={prefix:`fas`,iconName:`down-left-and-up-right-to-center`,icon:[512,512,[`compress-alt`],`f422`,`M439.5 7c9.4-9.4 24.6-9.4 33.9 0l32 32c9.4 9.4 9.4 24.6 0 33.9l-87 87 39 39c6.9 6.9 8.9 17.2 5.2 26.2S450.2 240 440.5 240l-144 0c-13.3 0-24-10.7-24-24l0-144c0-9.7 5.8-18.5 14.8-22.2s19.3-1.7 26.2 5.2l39 39 87-87zM72.5 272l144 0c13.3 0 24 10.7 24 24l0 144c0 9.7-5.8 18.5-14.8 22.2s-19.3 1.7-26.2-5.2l-39-39-87 87c-9.4 9.4-24.6 9.4-33.9 0l-32-32c-9.4-9.4-9.4-24.6 0-33.9l87-87-39-39c-6.9-6.9-8.9-17.2-5.2-26.2S62.8 272 72.5 272z`]},H0={prefix:`fas`,iconName:`plus`,icon:[448,512,[10133,61543,`add`],`2b`,`M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z`]},U0={prefix:`fas`,iconName:`copy`,icon:[448,512,[],`f0c5`,`M192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-200.6c0-17.4-7.1-34.1-19.7-46.2L370.6 17.8C358.7 6.4 342.8 0 326.3 0L192 0zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-64 0 0 16-192 0 0-256 16 0 0-64-16 0z`]},W0={prefix:`fas`,iconName:`arrow-rotate-right`,icon:[512,512,[8635,`arrow-right-rotate`,`arrow-rotate-forward`,`redo`],`f01e`,`M436.7 74.7L448 85.4 448 32c0-17.7 14.3-32 32-32s32 14.3 32 32l0 128c0 17.7-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l47.9 0-7.6-7.2c-.2-.2-.4-.4-.6-.6-75-75-196.5-75-271.5 0s-75 196.5 0 271.5 196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c99.9-99.9 261.7-100 361.7-.3z`]},G0={prefix:`fas`,iconName:`caret-down`,icon:[320,512,[],`f0d7`,`M140.3 376.8c12.6 10.2 31.1 9.5 42.8-2.2l128-128c9.2-9.2 11.9-22.9 6.9-34.9S301.4 192 288.5 192l-256 0c-12.9 0-24.6 7.8-29.6 19.8S.7 237.5 9.9 246.6l128 128 2.4 2.2z`]},K0={prefix:`fas`,iconName:`arrow-rotate-left`,icon:[512,512,[8634,`arrow-left-rotate`,`arrow-rotate-back`,`arrow-rotate-backward`,`undo`],`f0e2`,`M256 64c-56.8 0-107.9 24.7-143.1 64l47.1 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 192c-17.7 0-32-14.3-32-32L0 32C0 14.3 14.3 0 32 0S64 14.3 64 32l0 54.7C110.9 33.6 179.5 0 256 0 397.4 0 512 114.6 512 256S397.4 512 256 512c-87 0-163.9-43.4-210.1-109.7-10.1-14.5-6.6-34.4 7.9-44.6s34.4-6.6 44.6 7.9c34.8 49.8 92.4 82.3 157.6 82.3 106 0 192-86 192-192S362 64 256 64z`]},q0={prefix:`fas`,iconName:`square`,icon:[448,512,[9632,9723,9724,61590],`f0c8`,`M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z`]},J0={prefix:`fas`,iconName:`arrow-down`,icon:[384,512,[8595],`f063`,`M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z`]},Y0=t(n(((e,t)=>{var n=function(e,t){var n,r,i=1,a=0,o=0,s=String.alphabet,c=s?s.length:0;function l(e,t,r){if(r){for(n=t;r=l(e,n),r<76&&r>65;)++n;return+e.slice(t-1,n)}return r=s&&t<e.length?s.indexOf(e.charAt(t)):-1,r>-1?r+76:(r=(r=e.charCodeAt(t)||0,r<45||r>127?r:r<46?65:r<48?r-1:r<58?r+18:r<65?r-11:r<91?r+11:r<97?r-37:r<123?r+5:r-63),r<76?r:r+c)}if((e+=``)!=(t+=``)){for(;i;)if(r=l(e,a++),i=l(t,o++),r<76&&i<76&&r>66&&i>66&&(r=l(e,a,a),i=l(t,o,a=n),o=n),r!=i)return r<i?-1:1}return 0};try{t.exports=n}catch{String.naturalCompare=n}}))()),X0=Number.isNaN||function(e){return typeof e==`number`&&e!==e};function Z0(e,t){return!!(e===t||X0(e)&&X0(t))}function Q0(e,t){if(e.length!==t.length)return!1;for(var n=0;n<e.length;n++)if(!Z0(e[n],t[n]))return!1;return!0}function $0(e,t){t===void 0&&(t=Q0);var n=null;function r(){var r=[...arguments];if(n&&n.lastThis===this&&t(r,n.lastArgs))return n.lastResult;var i=e.apply(this,r);return n={lastResult:i,lastArgs:r,lastThis:this},i}return r.clear=function(){n=null},r}n(((e,t,n)=>{(function(e){function t(e){return e!==null&&Object.prototype.toString.call(e)===`[object Array]`}function n(e){return e!==null&&Object.prototype.toString.call(e)===`[object Object]`}function r(e,i){if(e===i)return!0;if(Object.prototype.toString.call(e)!==Object.prototype.toString.call(i))return!1;if(t(e)===!0){if(e.length!==i.length)return!1;for(var a=0;a<e.length;a++)if(r(e[a],i[a])===!1)return!1;return!0}if(n(e)===!0){var o={};for(var s in e)if(hasOwnProperty.call(e,s)){if(r(e[s],i[s])===!1)return!1;o[s]=!0}for(var c in i)if(hasOwnProperty.call(i,c)&&o[c]!==!0)return!1;return!0}return!1}function i(e){if(e===``||e===!1||e===null||t(e)&&e.length===0)return!0;if(n(e)){for(var r in e)if(e.hasOwnProperty(r))return!1;return!0}return!1}function a(e){for(var t=Object.keys(e),n=[],r=0;r<t.length;r++)n.push(e[t[r]]);return n}var o=typeof String.prototype.trimLeft==`function`?function(e){return e.trimLeft()}:function(e){return e.match(/^\s*(.*)/)[1]},s=0,c=1,l=2,u=3,d=4,f=5,p=6,m=7,h=8,g=9,_={0:`number`,1:`any`,2:`string`,3:`array`,4:`object`,5:`boolean`,6:`expression`,7:`null`,8:`Array<number>`,9:`Array<string>`},v=`EOF`,y=`UnquotedIdentifier`,b=`QuotedIdentifier`,x=`Rbracket`,S=`Rparen`,C=`Comma`,w=`Colon`,T=`Rbrace`,E=`Number`,ee=`Current`,te=`Expref`,ne=`Pipe`,re=`Or`,D=`And`,ie=`EQ`,ae=`GT`,O=`LT`,k=`GTE`,oe=`LTE`,se=`NE`,ce=`Flatten`,le=`Star`,ue=`Filter`,de=`Dot`,fe=`Not`,pe=`Lbrace`,me=`Lbracket`,he=`Lparen`,ge=`Literal`,A={".":de,"*":le,",":C,":":w,"{":pe,"}":T,"]":x,"(":he,")":S,"@":ee},_e={"<":!0,">":!0,"=":!0,"!":!0},j={" ":!0,"	":!0,"\n":!0};function ve(e){return e>=`a`&&e<=`z`||e>=`A`&&e<=`Z`||e===`_`}function ye(e){return e>=`0`&&e<=`9`||e===`-`}function M(e){return e>=`a`&&e<=`z`||e>=`A`&&e<=`Z`||e>=`0`&&e<=`9`||e===`_`}function N(){}N.prototype={tokenize:function(e){var t=[];this._current=0;for(var n,r,i;this._current<e.length;)if(ve(e[this._current]))n=this._current,r=this._consumeUnquotedIdentifier(e),t.push({type:y,value:r,start:n});else if(A[e[this._current]]!==void 0)t.push({type:A[e[this._current]],value:e[this._current],start:this._current}),this._current++;else if(ye(e[this._current]))i=this._consumeNumber(e),t.push(i);else if(e[this._current]===`[`)i=this._consumeLBracket(e),t.push(i);else if(e[this._current]===`"`)n=this._current,r=this._consumeQuotedIdentifier(e),t.push({type:b,value:r,start:n});else if(e[this._current]===`'`)n=this._current,r=this._consumeRawStringLiteral(e),t.push({type:ge,value:r,start:n});else if(e[this._current]==="`"){n=this._current;var a=this._consumeLiteral(e);t.push({type:ge,value:a,start:n})}else if(_e[e[this._current]]!==void 0)t.push(this._consumeOperator(e));else if(j[e[this._current]]!==void 0)this._current++;else if(e[this._current]===`&`)n=this._current,this._current++,e[this._current]===`&`?(this._current++,t.push({type:D,value:`&&`,start:n})):t.push({type:te,value:`&`,start:n});else if(e[this._current]===`|`)n=this._current,this._current++,e[this._current]===`|`?(this._current++,t.push({type:re,value:`||`,start:n})):t.push({type:ne,value:`|`,start:n});else{var o=Error(`Unknown character:`+e[this._current]);throw o.name=`LexerError`,o}return t},_consumeUnquotedIdentifier:function(e){var t=this._current;for(this._current++;this._current<e.length&&M(e[this._current]);)this._current++;return e.slice(t,this._current)},_consumeQuotedIdentifier:function(e){var t=this._current;this._current++;for(var n=e.length;e[this._current]!==`"`&&this._current<n;){var r=this._current;e[r]===`\\`&&(e[r+1]===`\\`||e[r+1]===`"`)?r+=2:r++,this._current=r}return this._current++,JSON.parse(e.slice(t,this._current))},_consumeRawStringLiteral:function(e){var t=this._current;this._current++;for(var n=e.length;e[this._current]!==`'`&&this._current<n;){var r=this._current;e[r]===`\\`&&(e[r+1]===`\\`||e[r+1]===`'`)?r+=2:r++,this._current=r}return this._current++,e.slice(t+1,this._current-1).replace(`\\'`,`'`)},_consumeNumber:function(e){var t=this._current;this._current++;for(var n=e.length;ye(e[this._current])&&this._current<n;)this._current++;return{type:E,value:parseInt(e.slice(t,this._current)),start:t}},_consumeLBracket:function(e){var t=this._current;return this._current++,e[this._current]===`?`?(this._current++,{type:ue,value:`[?`,start:t}):e[this._current]===`]`?(this._current++,{type:ce,value:`[]`,start:t}):{type:me,value:`[`,start:t}},_consumeOperator:function(e){var t=this._current,n=e[t];if(this._current++,n===`!`)return e[this._current]===`=`?(this._current++,{type:se,value:`!=`,start:t}):{type:fe,value:`!`,start:t};if(n===`<`)return e[this._current]===`=`?(this._current++,{type:oe,value:`<=`,start:t}):{type:O,value:`<`,start:t};if(n===`>`)return e[this._current]===`=`?(this._current++,{type:k,value:`>=`,start:t}):{type:ae,value:`>`,start:t};if(n===`=`&&e[this._current]===`=`)return this._current++,{type:ie,value:`==`,start:t}},_consumeLiteral:function(e){this._current++;for(var t=this._current,n=e.length,r;e[this._current]!=="`"&&this._current<n;){var i=this._current;e[i]===`\\`&&(e[i+1]===`\\`||e[i+1]==="`")?i+=2:i++,this._current=i}var a=o(e.slice(t,this._current));return a=a.replace("\\`","`"),r=this._looksLikeJSON(a)?JSON.parse(a):JSON.parse(`"`+a+`"`),this._current++,r},_looksLikeJSON:function(e){var t=`[{"`,n=[`true`,`false`,`null`],r=`-0123456789`;if(e===``)return!1;if(t.indexOf(e[0])>=0||n.indexOf(e)>=0)return!0;if(r.indexOf(e[0])>=0)try{return JSON.parse(e),!0}catch{return!1}return!1}};var P={};P[v]=0,P[y]=0,P[b]=0,P[x]=0,P[S]=0,P[C]=0,P[T]=0,P[E]=0,P[ee]=0,P[te]=0,P[ne]=1,P[re]=2,P[D]=3,P[ie]=5,P[ae]=5,P[O]=5,P[k]=5,P[oe]=5,P[se]=5,P[ce]=9,P[le]=20,P[ue]=21,P[de]=40,P[fe]=45,P[pe]=50,P[me]=55,P[he]=60;function be(){}be.prototype={parse:function(e){this._loadTokens(e),this.index=0;var t=this.expression(0);if(this._lookahead(0)!==v){var n=this._lookaheadToken(0),r=Error(`Unexpected token type: `+n.type+`, value: `+n.value);throw r.name=`ParserError`,r}return t},_loadTokens:function(e){var t=new N().tokenize(e);t.push({type:v,value:``,start:e.length}),this.tokens=t},expression:function(e){var t=this._lookaheadToken(0);this._advance();for(var n=this.nud(t),r=this._lookahead(0);e<P[r];)this._advance(),n=this.led(r,n),r=this._lookahead(0);return n},_lookahead:function(e){return this.tokens[this.index+e].type},_lookaheadToken:function(e){return this.tokens[this.index+e]},_advance:function(){this.index++},nud:function(e){var t,n,r;switch(e.type){case ge:return{type:`Literal`,value:e.value};case y:return{type:`Field`,name:e.value};case b:var i={type:`Field`,name:e.value};if(this._lookahead(0)===he)throw Error(`Quoted identifier not allowed for function names.`);return i;case fe:return n=this.expression(P.Not),{type:`NotExpression`,children:[n]};case le:return t={type:`Identity`},n=null,n=this._lookahead(0)===x?{type:`Identity`}:this._parseProjectionRHS(P.Star),{type:`ValueProjection`,children:[t,n]};case ue:return this.led(e.type,{type:`Identity`});case pe:return this._parseMultiselectHash();case ce:return t={type:ce,children:[{type:`Identity`}]},n=this._parseProjectionRHS(P.Flatten),{type:`Projection`,children:[t,n]};case me:return this._lookahead(0)===E||this._lookahead(0)===w?(n=this._parseIndexExpression(),this._projectIfSlice({type:`Identity`},n)):this._lookahead(0)===le&&this._lookahead(1)===x?(this._advance(),this._advance(),n=this._parseProjectionRHS(P.Star),{type:`Projection`,children:[{type:`Identity`},n]}):this._parseMultiselectList();case ee:return{type:ee};case te:return r=this.expression(P.Expref),{type:`ExpressionReference`,children:[r]};case he:for(var a=[];this._lookahead(0)!==S;)this._lookahead(0)===ee?(r={type:ee},this._advance()):r=this.expression(0),a.push(r);return this._match(S),a[0];default:this._errorToken(e)}},led:function(e,t){var n;switch(e){case de:var r=P.Dot;return this._lookahead(0)===le?(this._advance(),n=this._parseProjectionRHS(r),{type:`ValueProjection`,children:[t,n]}):(n=this._parseDotRHS(r),{type:`Subexpression`,children:[t,n]});case ne:return n=this.expression(P.Pipe),{type:ne,children:[t,n]};case re:return n=this.expression(P.Or),{type:`OrExpression`,children:[t,n]};case D:return n=this.expression(P.And),{type:`AndExpression`,children:[t,n]};case he:for(var i=t.name,a=[],o,s;this._lookahead(0)!==S;)this._lookahead(0)===ee?(o={type:ee},this._advance()):o=this.expression(0),this._lookahead(0)===C&&this._match(C),a.push(o);return this._match(S),s={type:`Function`,name:i,children:a},s;case ue:var c=this.expression(0);return this._match(x),n=this._lookahead(0)===ce?{type:`Identity`}:this._parseProjectionRHS(P.Filter),{type:`FilterProjection`,children:[t,n,c]};case ce:return{type:`Projection`,children:[{type:ce,children:[t]},this._parseProjectionRHS(P.Flatten)]};case ie:case se:case ae:case k:case O:case oe:return this._parseComparator(t,e);case me:var l=this._lookaheadToken(0);return l.type===E||l.type===w?(n=this._parseIndexExpression(),this._projectIfSlice(t,n)):(this._match(le),this._match(x),n=this._parseProjectionRHS(P.Star),{type:`Projection`,children:[t,n]});default:this._errorToken(this._lookaheadToken(0))}},_match:function(e){if(this._lookahead(0)===e)this._advance();else{var t=this._lookaheadToken(0),n=Error(`Expected `+e+`, got: `+t.type);throw n.name=`ParserError`,n}},_errorToken:function(e){var t=Error(`Invalid token (`+e.type+`): "`+e.value+`"`);throw t.name=`ParserError`,t},_parseIndexExpression:function(){if(this._lookahead(0)===w||this._lookahead(1)===w)return this._parseSliceExpression();var e={type:`Index`,value:this._lookaheadToken(0).value};return this._advance(),this._match(x),e},_projectIfSlice:function(e,t){var n={type:`IndexExpression`,children:[e,t]};return t.type===`Slice`?{type:`Projection`,children:[n,this._parseProjectionRHS(P.Star)]}:n},_parseSliceExpression:function(){for(var e=[null,null,null],t=0,n=this._lookahead(0);n!==x&&t<3;){if(n===w)t++,this._advance();else if(n===E)e[t]=this._lookaheadToken(0).value,this._advance();else{var r=this._lookahead(0),i=Error(`Syntax error, unexpected token: `+r.value+`(`+r.type+`)`);throw i.name=`Parsererror`,i}n=this._lookahead(0)}return this._match(x),{type:`Slice`,children:e}},_parseComparator:function(e,t){return{type:`Comparator`,name:t,children:[e,this.expression(P[t])]}},_parseDotRHS:function(e){var t=this._lookahead(0);if([y,b,le].indexOf(t)>=0)return this.expression(e);if(t===me)return this._match(me),this._parseMultiselectList();if(t===pe)return this._match(pe),this._parseMultiselectHash()},_parseProjectionRHS:function(e){var t;if(P[this._lookahead(0)]<10)t={type:`Identity`};else if(this._lookahead(0)===me)t=this.expression(e);else if(this._lookahead(0)===ue)t=this.expression(e);else if(this._lookahead(0)===de)this._match(de),t=this._parseDotRHS(e);else{var n=this._lookaheadToken(0),r=Error(`Sytanx error, unexpected token: `+n.value+`(`+n.type+`)`);throw r.name=`ParserError`,r}return t},_parseMultiselectList:function(){for(var e=[];this._lookahead(0)!==x;){var t=this.expression(0);if(e.push(t),this._lookahead(0)===C&&(this._match(C),this._lookahead(0)===x))throw Error(`Unexpected token Rbracket`)}return this._match(x),{type:`MultiSelectList`,children:e}},_parseMultiselectHash:function(){for(var e=[],t=[y,b],n,r,i,a;;){if(n=this._lookaheadToken(0),t.indexOf(n.type)<0)throw Error(`Expecting an identifier token, got: `+n.type);if(r=n.value,this._advance(),this._match(w),i=this.expression(0),a={type:`KeyValuePair`,name:r,value:i},e.push(a),this._lookahead(0)===C)this._match(C);else if(this._lookahead(0)===T){this._match(T);break}}return{type:`MultiSelectHash`,children:e}}};function xe(e){this.runtime=e}xe.prototype={search:function(e,t){return this.visit(e,t)},visit:function(e,o){var s,c,l,u,d,f,p,m,h,g;switch(e.type){case`Field`:return o!==null&&n(o)?(f=o[e.name],f===void 0?null:f):null;case`Subexpression`:for(l=this.visit(e.children[0],o),g=1;g<e.children.length;g++)if(l=this.visit(e.children[1],l),l===null)return null;return l;case`IndexExpression`:return p=this.visit(e.children[0],o),m=this.visit(e.children[1],p),m;case`Index`:if(!t(o))return null;var _=e.value;return _<0&&(_=o.length+_),l=o[_],l===void 0&&(l=null),l;case`Slice`:if(!t(o))return null;var v=e.children.slice(0),y=this.computeSliceParams(o.length,v),b=y[0],x=y[1],S=y[2];if(l=[],S>0)for(g=b;g<x;g+=S)l.push(o[g]);else for(g=b;g>x;g+=S)l.push(o[g]);return l;case`Projection`:var C=this.visit(e.children[0],o);if(!t(C))return null;for(h=[],g=0;g<C.length;g++)c=this.visit(e.children[1],C[g]),c!==null&&h.push(c);return h;case`ValueProjection`:if(C=this.visit(e.children[0],o),!n(C))return null;h=[];var w=a(C);for(g=0;g<w.length;g++)c=this.visit(e.children[1],w[g]),c!==null&&h.push(c);return h;case`FilterProjection`:if(C=this.visit(e.children[0],o),!t(C))return null;var T=[],E=[];for(g=0;g<C.length;g++)s=this.visit(e.children[2],C[g]),i(s)||T.push(C[g]);for(var re=0;re<T.length;re++)c=this.visit(e.children[1],T[re]),c!==null&&E.push(c);return E;case`Comparator`:switch(u=this.visit(e.children[0],o),d=this.visit(e.children[1],o),e.name){case ie:l=r(u,d);break;case se:l=!r(u,d);break;case ae:l=u>d;break;case k:l=u>=d;break;case O:l=u<d;break;case oe:l=u<=d;break;default:throw Error(`Unknown comparator: `+e.name)}return l;case ce:var D=this.visit(e.children[0],o);if(!t(D))return null;var le=[];for(g=0;g<D.length;g++)c=D[g],t(c)?le.push.apply(le,c):le.push(c);return le;case`Identity`:return o;case`MultiSelectList`:if(o===null)return null;for(h=[],g=0;g<e.children.length;g++)h.push(this.visit(e.children[g],o));return h;case`MultiSelectHash`:if(o===null)return null;h={};var ue;for(g=0;g<e.children.length;g++)ue=e.children[g],h[ue.name]=this.visit(ue.value,o);return h;case`OrExpression`:return s=this.visit(e.children[0],o),i(s)&&(s=this.visit(e.children[1],o)),s;case`AndExpression`:return u=this.visit(e.children[0],o),i(u)===!0?u:this.visit(e.children[1],o);case`NotExpression`:return u=this.visit(e.children[0],o),i(u);case`Literal`:return e.value;case ne:return p=this.visit(e.children[0],o),this.visit(e.children[1],p);case ee:return o;case`Function`:var de=[];for(g=0;g<e.children.length;g++)de.push(this.visit(e.children[g],o));return this.runtime.callFunction(e.name,de);case`ExpressionReference`:var fe=e.children[0];return fe.jmespathType=te,fe;default:throw Error(`Unknown node type: `+e.type)}},computeSliceParams:function(e,t){var n=t[0],r=t[1],i=t[2],a=[null,null,null];if(i===null)i=1;else if(i===0){var o=Error(`Invalid slice, step cannot be 0`);throw o.name=`RuntimeError`,o}var s=i<0;return n=n===null?s?e-1:0:this.capSliceRange(e,n,i),r=r===null?s?-1:e:this.capSliceRange(e,r,i),a[0]=n,a[1]=r,a[2]=i,a},capSliceRange:function(e,t,n){return t<0?(t+=e,t<0&&(t=n<0?-1:0)):t>=e&&(t=n<0?e-1:e),t}};function Se(e){this._interpreter=e,this.functionTable={abs:{_func:this._functionAbs,_signature:[{types:[s]}]},avg:{_func:this._functionAvg,_signature:[{types:[h]}]},ceil:{_func:this._functionCeil,_signature:[{types:[s]}]},contains:{_func:this._functionContains,_signature:[{types:[l,u]},{types:[c]}]},ends_with:{_func:this._functionEndsWith,_signature:[{types:[l]},{types:[l]}]},floor:{_func:this._functionFloor,_signature:[{types:[s]}]},length:{_func:this._functionLength,_signature:[{types:[l,u,d]}]},map:{_func:this._functionMap,_signature:[{types:[p]},{types:[u]}]},max:{_func:this._functionMax,_signature:[{types:[h,g]}]},merge:{_func:this._functionMerge,_signature:[{types:[d],variadic:!0}]},max_by:{_func:this._functionMaxBy,_signature:[{types:[u]},{types:[p]}]},sum:{_func:this._functionSum,_signature:[{types:[h]}]},starts_with:{_func:this._functionStartsWith,_signature:[{types:[l]},{types:[l]}]},min:{_func:this._functionMin,_signature:[{types:[h,g]}]},min_by:{_func:this._functionMinBy,_signature:[{types:[u]},{types:[p]}]},type:{_func:this._functionType,_signature:[{types:[c]}]},keys:{_func:this._functionKeys,_signature:[{types:[d]}]},values:{_func:this._functionValues,_signature:[{types:[d]}]},sort:{_func:this._functionSort,_signature:[{types:[g,h]}]},sort_by:{_func:this._functionSortBy,_signature:[{types:[u]},{types:[p]}]},join:{_func:this._functionJoin,_signature:[{types:[l]},{types:[g]}]},reverse:{_func:this._functionReverse,_signature:[{types:[l,u]}]},to_array:{_func:this._functionToArray,_signature:[{types:[c]}]},to_string:{_func:this._functionToString,_signature:[{types:[c]}]},to_number:{_func:this._functionToNumber,_signature:[{types:[c]}]},not_null:{_func:this._functionNotNull,_signature:[{types:[c],variadic:!0}]}}}Se.prototype={callFunction:function(e,t){var n=this.functionTable[e];if(n===void 0)throw Error(`Unknown function: `+e+`()`);return this._validateArgs(e,t,n._signature),n._func.call(this,t)},_validateArgs:function(e,t,n){var r;if(n[n.length-1].variadic){if(t.length<n.length)throw r=n.length===1?` argument`:` arguments`,Error(`ArgumentError: `+e+`() takes at least`+n.length+r+` but received `+t.length)}else if(t.length!==n.length)throw r=n.length===1?` argument`:` arguments`,Error(`ArgumentError: `+e+`() takes `+n.length+r+` but received `+t.length);for(var i,a,o,s=0;s<n.length;s++){o=!1,i=n[s].types,a=this._getTypeName(t[s]);for(var c=0;c<i.length;c++)if(this._typeMatches(a,i[c],t[s])){o=!0;break}if(!o){var l=i.map(function(e){return _[e]}).join(`,`);throw Error(`TypeError: `+e+`() expected argument `+(s+1)+` to be type `+l+` but received type `+_[a]+` instead.`)}}},_typeMatches:function(e,t,n){if(t===c)return!0;if(t===g||t===h||t===u){if(t===u)return e===u;if(e===u){var r;t===h?r=s:t===g&&(r=l);for(var i=0;i<n.length;i++)if(!this._typeMatches(this._getTypeName(n[i]),r,n[i]))return!1;return!0}}else return e===t},_getTypeName:function(e){switch(Object.prototype.toString.call(e)){case`[object String]`:return l;case`[object Number]`:return s;case`[object Array]`:return u;case`[object Boolean]`:return f;case`[object Null]`:return m;case`[object Object]`:return e.jmespathType===te?p:d}},_functionStartsWith:function(e){return e[0].lastIndexOf(e[1])===0},_functionEndsWith:function(e){var t=e[0],n=e[1];return t.indexOf(n,t.length-n.length)!==-1},_functionReverse:function(e){if(this._getTypeName(e[0])===l){for(var t=e[0],n=``,r=t.length-1;r>=0;r--)n+=t[r];return n}var i=e[0].slice(0);return i.reverse(),i},_functionAbs:function(e){return Math.abs(e[0])},_functionCeil:function(e){return Math.ceil(e[0])},_functionAvg:function(e){for(var t=0,n=e[0],r=0;r<n.length;r++)t+=n[r];return t/n.length},_functionContains:function(e){return e[0].indexOf(e[1])>=0},_functionFloor:function(e){return Math.floor(e[0])},_functionLength:function(e){return n(e[0])?Object.keys(e[0]).length:e[0].length},_functionMap:function(e){for(var t=[],n=this._interpreter,r=e[0],i=e[1],a=0;a<i.length;a++)t.push(n.visit(r,i[a]));return t},_functionMerge:function(e){for(var t={},n=0;n<e.length;n++){var r=e[n];for(var i in r)t[i]=r[i]}return t},_functionMax:function(e){if(e[0].length>0){if(this._getTypeName(e[0][0])===s)return Math.max.apply(Math,e[0]);for(var t=e[0],n=t[0],r=1;r<t.length;r++)n.localeCompare(t[r])<0&&(n=t[r]);return n}return null},_functionMin:function(e){if(e[0].length>0){if(this._getTypeName(e[0][0])===s)return Math.min.apply(Math,e[0]);for(var t=e[0],n=t[0],r=1;r<t.length;r++)t[r].localeCompare(n)<0&&(n=t[r]);return n}return null},_functionSum:function(e){for(var t=0,n=e[0],r=0;r<n.length;r++)t+=n[r];return t},_functionType:function(e){switch(this._getTypeName(e[0])){case s:return`number`;case l:return`string`;case u:return`array`;case d:return`object`;case f:return`boolean`;case p:return`expref`;case m:return`null`}},_functionKeys:function(e){return Object.keys(e[0])},_functionValues:function(e){for(var t=e[0],n=Object.keys(t),r=[],i=0;i<n.length;i++)r.push(t[n[i]]);return r},_functionJoin:function(e){var t=e[0];return e[1].join(t)},_functionToArray:function(e){return this._getTypeName(e[0])===u?e[0]:[e[0]]},_functionToString:function(e){return this._getTypeName(e[0])===l?e[0]:JSON.stringify(e[0])},_functionToNumber:function(e){var t=this._getTypeName(e[0]),n;return t===s?e[0]:t===l&&(n=+e[0],!isNaN(n))?n:null},_functionNotNull:function(e){for(var t=0;t<e.length;t++)if(this._getTypeName(e[t])!==m)return e[t];return null},_functionSort:function(e){var t=e[0].slice(0);return t.sort(),t},_functionSortBy:function(e){var t=e[0].slice(0);if(t.length===0)return t;var n=this._interpreter,r=e[1],i=this._getTypeName(n.visit(r,t[0]));if([s,l].indexOf(i)<0)throw Error(`TypeError`);for(var a=this,o=[],c=0;c<t.length;c++)o.push([c,t[c]]);o.sort(function(e,t){var o=n.visit(r,e[1]),s=n.visit(r,t[1]);if(a._getTypeName(o)!==i)throw Error(`TypeError: expected `+i+`, received `+a._getTypeName(o));if(a._getTypeName(s)!==i)throw Error(`TypeError: expected `+i+`, received `+a._getTypeName(s));return o>s?1:o<s?-1:e[0]-t[0]});for(var u=0;u<o.length;u++)t[u]=o[u][1];return t},_functionMaxBy:function(e){for(var t=e[1],n=e[0],r=this.createKeyFunction(t,[s,l]),i=-1/0,a,o,c=0;c<n.length;c++)o=r(n[c]),o>i&&(i=o,a=n[c]);return a},_functionMinBy:function(e){for(var t=e[1],n=e[0],r=this.createKeyFunction(t,[s,l]),i=1/0,a,o,c=0;c<n.length;c++)o=r(n[c]),o<i&&(i=o,a=n[c]);return a},createKeyFunction:function(e,t){var n=this,r=this._interpreter;return function(i){var a=r.visit(e,i);if(t.indexOf(n._getTypeName(a))<0){var o=`TypeError: expected one of `+t+`, received `+n._getTypeName(a);throw Error(o)}return a}}},e.tokenize=function(e){return new N().tokenize(e)},e.compile=function(e){return new be().parse(e)},e.search=function(e,t){var n=new be,r=new Se,i=new xe(r);r._interpreter=i;var a=n.parse(t);return i.search(a,e)},e.strictDeepEqual=r})(e===void 0?n.jmespath={}:e)}))();var ev=class{add(e,t,n){if(typeof arguments[0]!=`string`)for(let e in arguments[0])this.add(e,arguments[0][e],arguments[1]);else(Array.isArray(e)?e:[e]).forEach(function(e){this[e]=this[e]||[],t&&this[e][n?`unshift`:`push`](t)},this)}run(e,t){this[e]=this[e]||[],this[e].forEach(function(e){e.call(t&&t.context?t.context:t,t)})}},tv=class{constructor(e){this.jsep=e,this.registered={}}register(){[...arguments].forEach(e=>{if(typeof e!=`object`||!e.name||!e.init)throw Error(`Invalid JSEP plugin format`);this.registered[e.name]||(e.init(this.jsep),this.registered[e.name]=e)})}},nv=class e{static get version(){return`1.4.0`}static toString(){return`JavaScript Expression Parser (JSEP) v`+e.version}static addUnaryOp(t){return e.max_unop_len=Math.max(t.length,e.max_unop_len),e.unary_ops[t]=1,e}static addBinaryOp(t,n,r){return e.max_binop_len=Math.max(t.length,e.max_binop_len),e.binary_ops[t]=n,r?e.right_associative.add(t):e.right_associative.delete(t),e}static addIdentifierChar(t){return e.additional_identifier_chars.add(t),e}static addLiteral(t,n){return e.literals[t]=n,e}static removeUnaryOp(t){return delete e.unary_ops[t],t.length===e.max_unop_len&&(e.max_unop_len=e.getMaxKeyLen(e.unary_ops)),e}static removeAllUnaryOps(){return e.unary_ops={},e.max_unop_len=0,e}static removeIdentifierChar(t){return e.additional_identifier_chars.delete(t),e}static removeBinaryOp(t){return delete e.binary_ops[t],t.length===e.max_binop_len&&(e.max_binop_len=e.getMaxKeyLen(e.binary_ops)),e.right_associative.delete(t),e}static removeAllBinaryOps(){return e.binary_ops={},e.max_binop_len=0,e}static removeLiteral(t){return delete e.literals[t],e}static removeAllLiterals(){return e.literals={},e}get char(){return this.expr.charAt(this.index)}get code(){return this.expr.charCodeAt(this.index)}constructor(e){this.expr=e,this.index=0}static parse(t){return new e(t).parse()}static getMaxKeyLen(e){return Math.max(0,...Object.keys(e).map(e=>e.length))}static isDecimalDigit(e){return e>=48&&e<=57}static binaryPrecedence(t){return e.binary_ops[t]||0}static isIdentifierStart(t){return t>=65&&t<=90||t>=97&&t<=122||t>=128&&!e.binary_ops[String.fromCharCode(t)]||e.additional_identifier_chars.has(String.fromCharCode(t))}static isIdentifierPart(t){return e.isIdentifierStart(t)||e.isDecimalDigit(t)}throwError(e){let t=Error(e+` at character `+this.index);throw t.index=this.index,t.description=e,t}runHook(t,n){if(e.hooks[t]){let r={context:this,node:n};return e.hooks.run(t,r),r.node}return n}searchHook(t){if(e.hooks[t]){let n={context:this};return e.hooks[t].find(function(e){return e.call(n.context,n),n.node}),n.node}}gobbleSpaces(){let t=this.code;for(;t===e.SPACE_CODE||t===e.TAB_CODE||t===e.LF_CODE||t===e.CR_CODE;)t=this.expr.charCodeAt(++this.index);this.runHook(`gobble-spaces`)}parse(){this.runHook(`before-all`);let t=this.gobbleExpressions(),n=t.length===1?t[0]:{type:e.COMPOUND,body:t};return this.runHook(`after-all`,n)}gobbleExpressions(t){let n=[],r,i;for(;this.index<this.expr.length;)if(r=this.code,r===e.SEMCOL_CODE||r===e.COMMA_CODE)this.index++;else if(i=this.gobbleExpression())n.push(i);else if(this.index<this.expr.length){if(r===t)break;this.throwError(`Unexpected "`+this.char+`"`)}return n}gobbleExpression(){let e=this.searchHook(`gobble-expression`)||this.gobbleBinaryExpression();return this.gobbleSpaces(),this.runHook(`after-expression`,e)}gobbleBinaryOp(){this.gobbleSpaces();let t=this.expr.substr(this.index,e.max_binop_len),n=t.length;for(;n>0;){if(e.binary_ops.hasOwnProperty(t)&&(!e.isIdentifierStart(this.code)||this.index+t.length<this.expr.length&&!e.isIdentifierPart(this.expr.charCodeAt(this.index+t.length))))return this.index+=n,t;t=t.substr(0,--n)}return!1}gobbleBinaryExpression(){let t,n,r,i,a,o,s,c,l;if(o=this.gobbleToken(),!o||(n=this.gobbleBinaryOp(),!n))return o;for(a={value:n,prec:e.binaryPrecedence(n),right_a:e.right_associative.has(n)},s=this.gobbleToken(),s||this.throwError(`Expected expression after `+n),i=[o,a,s];n=this.gobbleBinaryOp();){if(r=e.binaryPrecedence(n),r===0){this.index-=n.length;break}a={value:n,prec:r,right_a:e.right_associative.has(n)},l=n;let c=e=>a.right_a&&e.right_a?r>e.prec:r<=e.prec;for(;i.length>2&&c(i[i.length-2]);)s=i.pop(),n=i.pop().value,o=i.pop(),t={type:e.BINARY_EXP,operator:n,left:o,right:s},i.push(t);t=this.gobbleToken(),t||this.throwError(`Expected expression after `+l),i.push(a,t)}for(c=i.length-1,t=i[c];c>1;)t={type:e.BINARY_EXP,operator:i[c-1].value,left:i[c-2],right:t},c-=2;return t}gobbleToken(){let t,n,r,i;if(this.gobbleSpaces(),i=this.searchHook(`gobble-token`),i)return this.runHook(`after-token`,i);if(t=this.code,e.isDecimalDigit(t)||t===e.PERIOD_CODE)return this.gobbleNumericLiteral();if(t===e.SQUOTE_CODE||t===e.DQUOTE_CODE)i=this.gobbleStringLiteral();else if(t===e.OBRACK_CODE)i=this.gobbleArray();else{for(n=this.expr.substr(this.index,e.max_unop_len),r=n.length;r>0;){if(e.unary_ops.hasOwnProperty(n)&&(!e.isIdentifierStart(this.code)||this.index+n.length<this.expr.length&&!e.isIdentifierPart(this.expr.charCodeAt(this.index+n.length)))){this.index+=r;let t=this.gobbleToken();return t||this.throwError(`missing unaryOp argument`),this.runHook(`after-token`,{type:e.UNARY_EXP,operator:n,argument:t,prefix:!0})}n=n.substr(0,--r)}e.isIdentifierStart(t)?(i=this.gobbleIdentifier(),e.literals.hasOwnProperty(i.name)?i={type:e.LITERAL,value:e.literals[i.name],raw:i.name}:i.name===e.this_str&&(i={type:e.THIS_EXP})):t===e.OPAREN_CODE&&(i=this.gobbleGroup())}return i?(i=this.gobbleTokenProperty(i),this.runHook(`after-token`,i)):this.runHook(`after-token`,!1)}gobbleTokenProperty(t){this.gobbleSpaces();let n=this.code;for(;n===e.PERIOD_CODE||n===e.OBRACK_CODE||n===e.OPAREN_CODE||n===e.QUMARK_CODE;){let r;if(n===e.QUMARK_CODE){if(this.expr.charCodeAt(this.index+1)!==e.PERIOD_CODE)break;r=!0,this.index+=2,this.gobbleSpaces(),n=this.code}this.index++,n===e.OBRACK_CODE?(t={type:e.MEMBER_EXP,computed:!0,object:t,property:this.gobbleExpression()},t.property||this.throwError(`Unexpected "`+this.char+`"`),this.gobbleSpaces(),n=this.code,n!==e.CBRACK_CODE&&this.throwError(`Unclosed [`),this.index++):n===e.OPAREN_CODE?t={type:e.CALL_EXP,arguments:this.gobbleArguments(e.CPAREN_CODE),callee:t}:(n===e.PERIOD_CODE||r)&&(r&&this.index--,this.gobbleSpaces(),t={type:e.MEMBER_EXP,computed:!1,object:t,property:this.gobbleIdentifier()}),r&&(t.optional=!0),this.gobbleSpaces(),n=this.code}return t}gobbleNumericLiteral(){let t=``,n,r;for(;e.isDecimalDigit(this.code);)t+=this.expr.charAt(this.index++);if(this.code===e.PERIOD_CODE)for(t+=this.expr.charAt(this.index++);e.isDecimalDigit(this.code);)t+=this.expr.charAt(this.index++);if(n=this.char,n===`e`||n===`E`){for(t+=this.expr.charAt(this.index++),n=this.char,(n===`+`||n===`-`)&&(t+=this.expr.charAt(this.index++));e.isDecimalDigit(this.code);)t+=this.expr.charAt(this.index++);e.isDecimalDigit(this.expr.charCodeAt(this.index-1))||this.throwError(`Expected exponent (`+t+this.char+`)`)}return r=this.code,e.isIdentifierStart(r)?this.throwError(`Variable names cannot start with a number (`+t+this.char+`)`):(r===e.PERIOD_CODE||t.length===1&&t.charCodeAt(0)===e.PERIOD_CODE)&&this.throwError(`Unexpected period`),{type:e.LITERAL,value:parseFloat(t),raw:t}}gobbleStringLiteral(){let t=``,n=this.index,r=this.expr.charAt(this.index++),i=!1;for(;this.index<this.expr.length;){let e=this.expr.charAt(this.index++);if(e===r){i=!0;break}if(e===`\\`)switch(e=this.expr.charAt(this.index++),e){case`n`:t+=`
`;break;case`r`:t+=`\r`;break;case`t`:t+=`	`;break;case`b`:t+=`\b`;break;case`f`:t+=`\f`;break;case`v`:t+=`\v`;break;default:t+=e}else t+=e}return i||this.throwError(`Unclosed quote after "`+t+`"`),{type:e.LITERAL,value:t,raw:this.expr.substring(n,this.index)}}gobbleIdentifier(){let t=this.code,n=this.index;for(e.isIdentifierStart(t)?this.index++:this.throwError(`Unexpected `+this.char);this.index<this.expr.length&&(t=this.code,e.isIdentifierPart(t));)this.index++;return{type:e.IDENTIFIER,name:this.expr.slice(n,this.index)}}gobbleArguments(t){let n=[],r=!1,i=0;for(;this.index<this.expr.length;){this.gobbleSpaces();let a=this.code;if(a===t){r=!0,this.index++,t===e.CPAREN_CODE&&i&&i>=n.length&&this.throwError(`Unexpected token `+String.fromCharCode(t));break}if(a===e.COMMA_CODE){if(this.index++,i++,i!==n.length){if(t===e.CPAREN_CODE)this.throwError(`Unexpected token ,`);else if(t===e.CBRACK_CODE)for(let e=n.length;e<i;e++)n.push(null)}}else if(n.length!==i&&i!==0)this.throwError(`Expected comma`);else{let t=this.gobbleExpression();t&&t.type!==e.COMPOUND||this.throwError(`Expected comma`),n.push(t)}}return r||this.throwError(`Expected `+String.fromCharCode(t)),n}gobbleGroup(){this.index++;let t=this.gobbleExpressions(e.CPAREN_CODE);if(this.code===e.CPAREN_CODE)return this.index++,t.length===1?t[0]:t.length?{type:e.SEQUENCE_EXP,expressions:t}:!1;this.throwError(`Unclosed (`)}gobbleArray(){return this.index++,{type:e.ARRAY_EXP,elements:this.gobbleArguments(e.CBRACK_CODE)}}},rv=new ev;Object.assign(nv,{hooks:rv,plugins:new tv(nv),COMPOUND:`Compound`,SEQUENCE_EXP:`SequenceExpression`,IDENTIFIER:`Identifier`,MEMBER_EXP:`MemberExpression`,LITERAL:`Literal`,THIS_EXP:`ThisExpression`,CALL_EXP:`CallExpression`,UNARY_EXP:`UnaryExpression`,BINARY_EXP:`BinaryExpression`,ARRAY_EXP:`ArrayExpression`,TAB_CODE:9,LF_CODE:10,CR_CODE:13,SPACE_CODE:32,PERIOD_CODE:46,COMMA_CODE:44,SQUOTE_CODE:39,DQUOTE_CODE:34,OPAREN_CODE:40,CPAREN_CODE:41,OBRACK_CODE:91,CBRACK_CODE:93,QUMARK_CODE:63,SEMCOL_CODE:59,COLON_CODE:58,unary_ops:{"-":1,"!":1,"~":1,"+":1},binary_ops:{"||":1,"??":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"===":6,"!==":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,">>>":8,"+":9,"-":9,"*":10,"/":10,"%":10,"**":11},right_associative:new Set([`**`]),additional_identifier_chars:new Set([`$`,`_`]),literals:{true:!0,false:!1,null:null},this_str:`this`}),nv.max_unop_len=nv.getMaxKeyLen(nv.unary_ops),nv.max_binop_len=nv.getMaxKeyLen(nv.binary_ops);var iv=e=>new nv(e).parse(),av=Object.getOwnPropertyNames(class{});Object.getOwnPropertyNames(nv).filter(e=>!av.includes(e)&&iv[e]===void 0).forEach(e=>{iv[e]=nv[e]}),iv.Jsep=nv;var ov=`ConditionalExpression`;iv.plugins.register({name:`ternary`,init(e){e.hooks.add(`after-expression`,function(t){if(t.node&&this.code===e.QUMARK_CODE){this.index++;let n=t.node,r=this.gobbleExpression();if(r||this.throwError(`Expected expression`),this.gobbleSpaces(),this.code===e.COLON_CODE){this.index++;let i=this.gobbleExpression();if(i||this.throwError(`Expected expression`),t.node={type:ov,test:n,consequent:r,alternate:i},n.operator&&e.binary_ops[n.operator]<=.9){let r=n;for(;r.right.operator&&e.binary_ops[r.right.operator]<=.9;)r=r.right;t.node.test=r.right,r.right=t.node,t.node=n}}else this.throwError(`Expected :`)}})}});var sv=47,cv=92,lv={name:`regex`,init(e){e.hooks.add(`gobble-token`,function(t){if(this.code===sv){let n=++this.index,r=!1;for(;this.index<this.expr.length;){if(this.code===sv&&!r){let r=this.expr.slice(n,this.index),i=``;for(;++this.index<this.expr.length;){let e=this.code;if(e>=97&&e<=122||e>=65&&e<=90||e>=48&&e<=57)i+=this.char;else break}let a;try{a=new RegExp(r,i)}catch(e){this.throwError(e.message)}return t.node={type:e.LITERAL,value:a,raw:this.expr.slice(n-1,this.index)},t.node=this.gobbleTokenProperty(t.node),t.node}this.code===e.OBRACK_CODE?r=!0:r&&this.code===e.CBRACK_CODE&&(r=!1),this.index+=this.code===cv?2:1}this.throwError(`Unclosed Regex`)}})}},uv=43,dv={name:`assignment`,assignmentOperators:new Set([`=`,`*=`,`**=`,`/=`,`%=`,`+=`,`-=`,`<<=`,`>>=`,`>>>=`,`&=`,`^=`,`|=`,`||=`,`&&=`,`??=`]),updateOperators:[uv,45],assignmentPrecedence:.9,init(e){let t=[e.IDENTIFIER,e.MEMBER_EXP];dv.assignmentOperators.forEach(t=>e.addBinaryOp(t,dv.assignmentPrecedence,!0)),e.hooks.add(`gobble-token`,function(e){let n=this.code;dv.updateOperators.some(e=>e===n&&e===this.expr.charCodeAt(this.index+1))&&(this.index+=2,e.node={type:`UpdateExpression`,operator:n===uv?`++`:`--`,argument:this.gobbleTokenProperty(this.gobbleIdentifier()),prefix:!0},e.node.argument&&t.includes(e.node.argument.type)||this.throwError(`Unexpected ${e.node.operator}`))}),e.hooks.add(`after-token`,function(e){if(e.node){let n=this.code;dv.updateOperators.some(e=>e===n&&e===this.expr.charCodeAt(this.index+1))&&(t.includes(e.node.type)||this.throwError(`Unexpected ${e.node.operator}`),this.index+=2,e.node={type:`UpdateExpression`,operator:n===uv?`++`:`--`,argument:e.node,prefix:!1})}}),e.hooks.add(`after-expression`,function(e){e.node&&n(e.node)});function n(e){dv.assignmentOperators.has(e.operator)?(e.type=`AssignmentExpression`,n(e.left),n(e.right)):e.operator||Object.values(e).forEach(e=>{e&&typeof e==`object`&&n(e)})}}};iv.plugins.register(lv,dv),iv.addUnaryOp(`typeof`),iv.addUnaryOp(`void`),iv.addLiteral(`null`,null),iv.addLiteral(`undefined`,void 0);var fv=new Set([`constructor`,`__proto__`,`__defineGetter__`,`__defineSetter__`,`__lookupGetter__`,`__lookupSetter__`]),pv={evalAst(e,t){switch(e.type){case`BinaryExpression`:case`LogicalExpression`:return pv.evalBinaryExpression(e,t);case`Compound`:return pv.evalCompound(e,t);case`ConditionalExpression`:return pv.evalConditionalExpression(e,t);case`Identifier`:return pv.evalIdentifier(e,t);case`Literal`:return pv.evalLiteral(e,t);case`MemberExpression`:return pv.evalMemberExpression(e,t);case`UnaryExpression`:return pv.evalUnaryExpression(e,t);case`ArrayExpression`:return pv.evalArrayExpression(e,t);case`CallExpression`:return pv.evalCallExpression(e,t);case`AssignmentExpression`:return pv.evalAssignmentExpression(e,t);default:throw SyntaxError(`Unexpected expression`,e)}},evalBinaryExpression(e,t){return{"||":(e,t)=>e||t(),"&&":(e,t)=>e&&t(),"|":(e,t)=>e|t(),"^":(e,t)=>e^t(),"&":(e,t)=>e&t(),"==":(e,t)=>e==t(),"!=":(e,t)=>e!=t(),"===":(e,t)=>e===t(),"!==":(e,t)=>e!==t(),"<":(e,t)=>e<t(),">":(e,t)=>e>t(),"<=":(e,t)=>e<=t(),">=":(e,t)=>e>=t(),"<<":(e,t)=>e<<t(),">>":(e,t)=>e>>t(),">>>":(e,t)=>e>>>t(),"+":(e,t)=>e+t(),"-":(e,t)=>e-t(),"*":(e,t)=>e*t(),"/":(e,t)=>e/t(),"%":(e,t)=>e%t()}[e.operator](pv.evalAst(e.left,t),()=>pv.evalAst(e.right,t))},evalCompound(e,t){let n;for(let r=0;r<e.body.length;r++){e.body[r].type===`Identifier`&&[`var`,`let`,`const`].includes(e.body[r].name)&&e.body[r+1]&&e.body[r+1].type===`AssignmentExpression`&&(r+=1);let i=e.body[r];n=pv.evalAst(i,t)}return n},evalConditionalExpression(e,t){return pv.evalAst(e.test,t)?pv.evalAst(e.consequent,t):pv.evalAst(e.alternate,t)},evalIdentifier(e,t){if(Object.hasOwn(t,e.name))return t[e.name];throw ReferenceError(`${e.name} is not defined`)},evalLiteral(e){return e.value},evalMemberExpression(e,t){let n=String(e.computed?pv.evalAst(e.property):e.property.name),r=pv.evalAst(e.object,t);if(r==null||!Object.hasOwn(r,n)&&fv.has(n))throw TypeError(`Cannot read properties of ${r} (reading '${n}')`);let i=r[n];return typeof i==`function`?i.bind(r):i},evalUnaryExpression(e,t){return{"-":e=>-pv.evalAst(e,t),"!":e=>!pv.evalAst(e,t),"~":e=>~pv.evalAst(e,t),"+":e=>+pv.evalAst(e,t),typeof:e=>typeof pv.evalAst(e,t),void:e=>void pv.evalAst(e,t)}[e.operator](e.argument)},evalArrayExpression(e,t){return e.elements.map(e=>pv.evalAst(e,t))},evalCallExpression(e,t){let n=e.arguments.map(e=>pv.evalAst(e,t)),r=pv.evalAst(e.callee,t);if(r===Function)throw Error(`Function constructor is disabled`);return r(...n)},evalAssignmentExpression(e,t){if(e.left.type!==`Identifier`)throw SyntaxError(`Invalid left-hand side in assignment`);let n=e.left.name;return t[n]=pv.evalAst(e.right,t),t[n]}},mv=class{constructor(e){this.code=e,this.ast=iv(this.code)}runInNewContext(e){let t=Object.assign(Object.create(null),e);return pv.evalAst(this.ast,t)}};function hv(e,t){return e=e.slice(),e.push(t),e}function gv(e,t){return t=t.slice(),t.unshift(e),t}var _v=class extends Error{constructor(e){super(`JSONPath should not be called with "new" (it prevents return of (unwrapped) scalar values)`),this.avoidNew=!0,this.value=e,this.name=`NewError`}};function vv(e,t,n,r,i){if(!(this instanceof vv))try{return new vv(e,t,n,r,i)}catch(e){if(!e.avoidNew)throw e;return e.value}typeof e==`string`&&(i=r,r=n,n=t,t=e,e=null);let a=e&&typeof e==`object`;if(e||={},this.json=e.json||n,this.path=e.path||t,this.resultType=e.resultType||`value`,this.flatten=e.flatten||!1,this.wrap=!Object.hasOwn(e,`wrap`)||e.wrap,this.sandbox=e.sandbox||{},this.eval=e.eval===void 0?`safe`:e.eval,this.ignoreEvalErrors=e.ignoreEvalErrors!==void 0&&e.ignoreEvalErrors,this.parent=e.parent||null,this.parentProperty=e.parentProperty||null,this.callback=e.callback||r||null,this.otherTypeCallback=e.otherTypeCallback||i||function(){throw TypeError(`You must supply an otherTypeCallback callback option with the @other() operator.`)},e.autostart!==!1){let r={path:a?e.path:t};a?`json`in e&&(r.json=e.json):r.json=n;let i=this.evaluate(r);if(!i||typeof i!=`object`)throw new _v(i);return i}}vv.prototype.evaluate=function(e,t,n,r){let i=this.parent,a=this.parentProperty,{flatten:o,wrap:s}=this;if(this.currResultType=this.resultType,this.currEval=this.eval,this.currSandbox=this.sandbox,n||=this.callback,this.currOtherTypeCallback=r||this.otherTypeCallback,t||=this.json,e||=this.path,e&&typeof e==`object`&&!Array.isArray(e)){if(!e.path&&e.path!==``)throw TypeError(`You must supply a "path" property when providing an object argument to JSONPath.evaluate().`);if(!Object.hasOwn(e,`json`))throw TypeError(`You must supply a "json" property when providing an object argument to JSONPath.evaluate().`);({json:t}=e),o=Object.hasOwn(e,`flatten`)?e.flatten:o,this.currResultType=Object.hasOwn(e,`resultType`)?e.resultType:this.currResultType,this.currSandbox=Object.hasOwn(e,`sandbox`)?e.sandbox:this.currSandbox,s=Object.hasOwn(e,`wrap`)?e.wrap:s,this.currEval=Object.hasOwn(e,`eval`)?e.eval:this.currEval,n=Object.hasOwn(e,`callback`)?e.callback:n,this.currOtherTypeCallback=Object.hasOwn(e,`otherTypeCallback`)?e.otherTypeCallback:this.currOtherTypeCallback,i=Object.hasOwn(e,`parent`)?e.parent:i,a=Object.hasOwn(e,`parentProperty`)?e.parentProperty:a,e=e.path}if(i||=null,a||=null,Array.isArray(e)&&(e=vv.toPathString(e)),!e&&e!==``||!t)return;let c=vv.toPathArray(e);c[0]===`$`&&c.length>1&&c.shift(),this._hasParentSelector=null;let l=this._trace(c,t,[`$`],i,a,n).filter(function(e){return e&&!e.isParentSelector});return l.length?!s&&l.length===1&&!l[0].hasArrExpr?this._getPreferredOutput(l[0]):l.reduce((e,t)=>{let n=this._getPreferredOutput(t);return o&&Array.isArray(n)?e=e.concat(n):e.push(n),e},[]):s?[]:void 0},vv.prototype._getPreferredOutput=function(e){let t=this.currResultType;switch(t){case`all`:{let t=Array.isArray(e.path)?e.path:vv.toPathArray(e.path);return e.pointer=vv.toPointer(t),e.path=typeof e.path==`string`?e.path:vv.toPathString(e.path),e}case`value`:case`parent`:case`parentProperty`:return e[t];case`path`:return vv.toPathString(e[t]);case`pointer`:return vv.toPointer(e.path);default:throw TypeError(`Unknown result type`)}},vv.prototype._handleCallback=function(e,t,n){if(t){let r=this._getPreferredOutput(e);e.path=typeof e.path==`string`?e.path:vv.toPathString(e.path),t(r,n,e)}},vv.prototype._trace=function(e,t,n,r,i,a,o,s){let c;if(!e.length)return c={path:n,value:t,parent:r,parentProperty:i,hasArrExpr:o},this._handleCallback(c,a,`value`),c;let l=e[0],u=e.slice(1),d=[];function f(e){Array.isArray(e)?e.forEach(e=>{d.push(e)}):d.push(e)}if((typeof l!=`string`||s)&&t&&Object.hasOwn(t,l))f(this._trace(u,t[l],hv(n,l),t,l,a,o));else if(l===`*`)this._walk(t,e=>{f(this._trace(u,t[e],hv(n,e),t,e,a,!0,!0))});else if(l===`..`)f(this._trace(u,t,n,r,i,a,o)),this._walk(t,r=>{typeof t[r]==`object`&&f(this._trace(e.slice(),t[r],hv(n,r),t,r,a,!0))});else if(l===`^`)return this._hasParentSelector=!0,{path:n.slice(0,-1),expr:u,isParentSelector:!0};else if(l===`~`)return c={path:hv(n,l),value:i,parent:r,parentProperty:null},this._handleCallback(c,a,`property`),c;else if(l===`$`)f(this._trace(u,t,n,null,null,a,o));else if(/^(-?\d*):(-?\d*):?(\d*)$/u.test(l))f(this._slice(l,u,t,n,r,i,a));else if(l.indexOf(`?(`)===0){if(this.currEval===!1)throw Error(`Eval [?(expr)] prevented in JSONPath expression.`);let e=l.replace(/^\?\((.*?)\)$/u,`$1`),o=/@.?([^?]*)[['](\??\(.*?\))(?!.\)\])[\]']/gu.exec(e);o?this._walk(t,e=>{let s=[o[2]],c=o[1]?t[e][o[1]]:t[e];this._trace(s,c,n,r,i,a,!0).length>0&&f(this._trace(u,t[e],hv(n,e),t,e,a,!0))}):this._walk(t,o=>{this._eval(e,t[o],o,n,r,i)&&f(this._trace(u,t[o],hv(n,o),t,o,a,!0))})}else if(l[0]===`(`){if(this.currEval===!1)throw Error(`Eval [(expr)] prevented in JSONPath expression.`);f(this._trace(gv(this._eval(l,t,n.at(-1),n.slice(0,-1),r,i),u),t,n,r,i,a,o))}else if(l[0]===`@`){let e=!1,o=l.slice(1,-2);switch(o){case`scalar`:t&&[`object`,`function`].includes(typeof t)||(e=!0);break;case`boolean`:case`string`:case`undefined`:case`function`:typeof t===o&&(e=!0);break;case`integer`:Number.isFinite(t)&&!(t%1)&&(e=!0);break;case`number`:Number.isFinite(t)&&(e=!0);break;case`nonFinite`:typeof t==`number`&&!Number.isFinite(t)&&(e=!0);break;case`object`:t&&typeof t===o&&(e=!0);break;case`array`:Array.isArray(t)&&(e=!0);break;case`other`:e=this.currOtherTypeCallback(t,n,r,i);break;case`null`:t===null&&(e=!0);break;default:throw TypeError(`Unknown value type `+o)}if(e)return c={path:n,value:t,parent:r,parentProperty:i},this._handleCallback(c,a,`value`),c}else if(l[0]==="`"&&t&&Object.hasOwn(t,l.slice(1))){let e=l.slice(1);f(this._trace(u,t[e],hv(n,e),t,e,a,o,!0))}else if(l.includes(`,`)){let e=l.split(`,`);for(let o of e)f(this._trace(gv(o,u),t,n,r,i,a,!0))}else!s&&t&&Object.hasOwn(t,l)&&f(this._trace(u,t[l],hv(n,l),t,l,a,o,!0));if(this._hasParentSelector)for(let e=0;e<d.length;e++){let n=d[e];if(n&&n.isParentSelector){let s=this._trace(n.expr,t,n.path,r,i,a,o);if(Array.isArray(s)){d[e]=s[0];let t=s.length;for(let n=1;n<t;n++)e++,d.splice(e,0,s[n])}else d[e]=s}}return d},vv.prototype._walk=function(e,t){if(Array.isArray(e)){let n=e.length;for(let e=0;e<n;e++)t(e)}else e&&typeof e==`object`&&Object.keys(e).forEach(e=>{t(e)})},vv.prototype._slice=function(e,t,n,r,i,a,o){if(!Array.isArray(n))return;let s=n.length,c=e.split(`:`),l=c[2]&&Number.parseInt(c[2])||1,u=c[0]&&Number.parseInt(c[0])||0,d=c[1]&&Number.parseInt(c[1])||s;u=u<0?Math.max(0,u+s):Math.min(s,u),d=d<0?Math.max(0,d+s):Math.min(s,d);let f=[];for(let e=u;e<d;e+=l)this._trace(gv(e,t),n,r,i,a,o,!0).forEach(e=>{f.push(e)});return f},vv.prototype._eval=function(e,t,n,r,i,a){this.currSandbox._$_parentProperty=a,this.currSandbox._$_parent=i,this.currSandbox._$_property=n,this.currSandbox._$_root=this.json,this.currSandbox._$_v=t;let o=e.includes(`@path`);o&&(this.currSandbox._$_path=vv.toPathString(r.concat([n])));let s=this.currEval+`Script:`+e;if(!vv.cache[s]){let t=e.replaceAll(`@parentProperty`,`_$_parentProperty`).replaceAll(`@parent`,`_$_parent`).replaceAll(`@property`,`_$_property`).replaceAll(`@root`,`_$_root`).replaceAll(/@([.\s)[])/gu,`_$_v$1`);if(o&&(t=t.replaceAll(`@path`,`_$_path`)),this.currEval===`safe`||this.currEval===!0||this.currEval===void 0)vv.cache[s]=new this.safeVm.Script(t);else if(this.currEval===`native`)vv.cache[s]=new this.vm.Script(t);else if(typeof this.currEval==`function`&&this.currEval.prototype&&Object.hasOwn(this.currEval.prototype,`runInNewContext`)){let e=this.currEval;vv.cache[s]=new e(t)}else if(typeof this.currEval==`function`)vv.cache[s]={runInNewContext:e=>this.currEval(t,e)};else throw TypeError(`Unknown "eval" property "${this.currEval}"`)}try{return vv.cache[s].runInNewContext(this.currSandbox)}catch(t){if(this.ignoreEvalErrors)return!1;throw Error(`jsonPath: `+t.message+`: `+e)}},vv.cache={},vv.toPathString=function(e){let t=e,n=t.length,r=`$`;for(let e=1;e<n;e++)/^(~|\^|@.*?\(\))$/u.test(t[e])||(r+=/^[0-9*]+$/u.test(t[e])?`[`+t[e]+`]`:`['`+t[e]+`']`);return r},vv.toPointer=function(e){let t=e,n=t.length,r=``;for(let e=1;e<n;e++)/^(~|\^|@.*?\(\))$/u.test(t[e])||(r+=`/`+t[e].toString().replaceAll(`~`,`~0`).replaceAll(`/`,`~1`));return r},vv.toPathArray=function(e){let{cache:t}=vv;if(t[e])return t[e].concat();let n=[];return t[e]=e.replaceAll(/@(?:null|boolean|number|string|integer|undefined|nonFinite|scalar|array|object|function|other)\(\)/gu,`;$&;`).replaceAll(/[['](\??\(.*?\))[\]'](?!.\])/gu,function(e,t){return`[#`+(n.push(t)-1)+`]`}).replaceAll(/\[['"]([^'\]]*)['"]\]/gu,function(e,t){return`['`+t.replaceAll(`.`,`%@%`).replaceAll(`~`,`%%@@%%`)+`']`}).replaceAll(`~`,`;~;`).replaceAll(/['"]?\.['"]?(?![^[]*\])|\[['"]?/gu,`;`).replaceAll(`%@%`,`.`).replaceAll(`%%@@%%`,`~`).replaceAll(/(?:;)?(\^+)(?:;)?/gu,function(e,t){return`;`+t.split(``).join(`;`)+`;`}).replaceAll(/;;;|;;/gu,`;..;`).replaceAll(/;$|'?\]|'$/gu,``).split(`;`).map(function(e){let t=e.match(/#(\d+)/u);return!t||!t[1]?e:n[t[1]]}),t[e].concat()},vv.prototype.safeVm={Script:mv};var yv=function(e,t,n){let r=e.length;for(let i=0;i<r;i++)n(e[i])&&t.push(e.splice(i--,1)[0])},bv=class{constructor(e){this.code=e}runInNewContext(e){let t=this.code,n=Object.keys(e),r=[];yv(n,r,t=>typeof e[t]==`function`);let i=n.map(t=>e[t]);t=r.reduce((t,n)=>{let r=e[n].toString();return/function/u.test(r)||(r=`function `+r),`var `+n+`=`+r+`;`+t},``)+t,!/(['"])use strict\1/u.test(t)&&!n.includes(`arguments`)&&(t=`var arguments = undefined;`+t),t=t.replace(/;\s*$/u,``);let a=t.lastIndexOf(`;`),o=a===-1?` return `+t:t.slice(0,a+1)+` return `+t.slice(a+1);return Function(...n,o)(...i)}};vv.prototype.vm={Script:bv};function xv(e,t=e.state){let n=new Set;for(let{from:r,to:i}of e.visibleRanges){let e=r;for(;e<=i;){let r=t.doc.lineAt(e);n.has(r)||n.add(r),e=r.to+1}}return n}function Sv(e){let t=e.selection.main.head;return e.doc.lineAt(t)}function Cv(e,t){let n=0;e:for(let r=0;r<e.length;r++)switch(e[r]){case` `:case`\xA0`:n+=1;continue;case`	`:n+=t-n%t;continue;case`\r`:continue;default:break e}return n}var wv=Yt.define({combine(e){return rt(e,{highlightActiveBlock:!0,hideFirstIndent:!1,markerType:`fullScope`,thickness:1})}}),Tv=class{constructor(e,t,n,r){this.lines=e,this.state=t,this.map=new Map,this.unitWidth=n,this.markerType=r;for(let e of this.lines)this.add(e);this.state.facet(wv).highlightActiveBlock&&this.findAndSetActiveLines()}has(e){return this.map.has(typeof e==`number`?e:e.number)}get(e){let t=this.map.get(typeof e==`number`?e:e.number);if(!t)throw Error(`Line not found in indentation map`);return t}set(e,t,n){let r={line:e,col:t,level:n,empty:!e.text.trim().length};return this.map.set(r.line.number,r),r}add(e){if(this.has(e))return this.get(e);if(!e.length||!e.text.trim().length){if(e.number===1)return this.set(e,0,0);if(e.number===this.state.doc.lines){let t=this.closestNonEmpty(e,-1);return this.set(e,0,t.level)}let t=this.closestNonEmpty(e,-1),n=this.closestNonEmpty(e,1);return t.level>=n.level&&this.markerType!==`codeOnly`?this.set(e,0,t.level):t.empty&&t.level===0&&n.level!==0?this.set(e,0,0):n.level>t.level?this.set(e,0,t.level+1):this.set(e,0,n.level)}let t=Cv(e.text,this.state.tabSize),n=Math.floor(t/this.unitWidth);return this.set(e,t,n)}closestNonEmpty(e,t){let n=e.number+t;for(;t===-1?n>=1:n<=this.state.doc.lines;){if(this.has(n)){let e=this.get(n);if(!e.empty)return e}let e=this.state.doc.line(n);if(e.text.trim().length){let t=Cv(e.text,this.state.tabSize),n=Math.floor(t/this.unitWidth);return this.set(e,t,n)}n+=t}let r=this.state.doc.line(t===-1?1:this.state.doc.lines);return this.set(r,0,0)}findAndSetActiveLines(){let e=Sv(this.state);if(!this.has(e))return;let t=this.get(e);if(this.has(t.line.number+1)){let e=this.get(t.line.number+1);e.level>t.level&&(t=e)}if(this.has(t.line.number-1)){let e=this.get(t.line.number-1);e.level>t.level&&(t=e)}if(t.level===0)return;t.active=t.level;let n,r;for(n=t.line.number;n>1;n--){if(!this.has(n-1))continue;let e=this.get(n-1);if(e.level<t.level)break;e.active=t.level}for(r=t.line.number;r<this.state.doc.lines;r++){if(!this.has(r+1))continue;let e=this.get(r+1);if(e.level<t.level)break;e.active=t.level}}};function Ev(e){let t={light:`#F0F1F2`,dark:`#2B3245`,activeLight:`#E4E5E6`,activeDark:`#3C445C`},n=t;return e&&(n=Object.assign(Object.assign({},t),e)),Mt.baseTheme({"&light":{"--indent-marker-bg-color":n.light,"--indent-marker-active-bg-color":n.activeLight},"&dark":{"--indent-marker-bg-color":n.dark,"--indent-marker-active-bg-color":n.activeDark},".cm-line":{position:`relative`},".cm-indent-markers::before":{content:`""`,position:`absolute`,top:0,left:`2px`,right:0,bottom:0,background:`var(--indent-markers)`,pointerEvents:`none`,zIndex:`-1`}})}function Dv(e,t,n,r,i){return`repeating-linear-gradient(to right, var(${e}) 0 ${t}px, transparent ${t}px ${n}ch) ${r*n}.5ch/calc(${n*i}ch - 1px) no-repeat`}function Ov(e,t,n,r,i){let{level:a,active:o}=e;if(i??=r,n&&a===0)return[];let s=+!!n,c=[];if(o!==void 0){let e=o-s-1;e>0&&c.push(Dv(`--indent-marker-bg-color`,r,t,s,e)),c.push(Dv(`--indent-marker-active-bg-color`,i,t,o-1,1)),o!==a&&c.push(Dv(`--indent-marker-bg-color`,r,t,o,a-o))}else c.push(Dv(`--indent-marker-bg-color`,r,t,s,a-s));return c.join(`,`)}var kv=class{constructor(e){this.view=e,this.unitWidth=vt(e.state),this.currentLineNumber=Sv(e.state).number,this.generate(e.state)}update(e){let t=vt(e.state),n=t!==this.unitWidth;n&&(this.unitWidth=t);let r=Sv(e.state).number,i=r!==this.currentLineNumber;this.currentLineNumber=r;let a=e.state.facet(wv).highlightActiveBlock&&i;(e.docChanged||e.viewportChanged||n||a)&&this.generate(e.state)}generate(e){let t=new ot,n=xv(this.view,e),{hideFirstIndent:r,markerType:i,thickness:a,activeThickness:o}=e.facet(wv),s=new Tv(n,e,this.unitWidth,i);for(let e of n){let n=s.get(e.number);if(!n?.level)continue;let i=Ov(n,this.unitWidth,r,a,o);t.add(e.from,e.from,Gt.line({class:`cm-indent-markers`,attributes:{style:`--indent-markers: ${i}`}}))}this.decorations=t.finish()}};function Av(e={}){return[wv.of(e),Ev(e.colors),Bt.fromClass(kv,{decorations:e=>e.decorations})]}var jv,Mv,Nv,Pv=[`mainAxis`,`crossAxis`,`fallbackPlacements`,`fallbackStrategy`,`fallbackAxisSideDirection`,`flipAlignment`],Fv=[`mainAxis`,`crossAxis`,`limiter`];function Iv(e){return Gv(e)||function(e){if(typeof Symbol<`u`&&e[Symbol.iterator]!=null||e[`@@iterator`]!=null)return Array.from(e)}(e)||Uv(e)||Hv()}function Lv(e,t){if(e==null)return{};var n,r,i=function(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}(e,t);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(r=0;r<a.length;r++)n=a[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(i[n]=e[n])}return i}function Rv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function R(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?Rv(Object(n),!0).forEach(function(t){Zv(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Rv(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function zv(e,t,n,r,i,a,o){try{var s=e[a](o),c=s.value}catch(e){n(e);return}s.done?t(c):Promise.resolve(c).then(r,i)}function Bv(e){return function(){var t=this,n=arguments;return new Promise(function(r,i){var a=e.apply(t,n);function o(e){zv(a,r,i,o,s,`next`,e)}function s(e){zv(a,r,i,o,s,`throw`,e)}o(void 0)})}}function Vv(e,t){return Gv(e)||function(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e}finally{try{if(!c&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(l)throw i}}return s}}(e,t)||Uv(e,t)||Hv()}function Hv(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Uv(e,t){if(e){if(typeof e==`string`)return Wv(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?Wv(e,t):void 0}}function Wv(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function Gv(e){if(Array.isArray(e))return e}function Kv(e,t){Jv(e,t),t.add(e)}function qv(e,t,n){Jv(e,t),t.set(e,n)}function Jv(e,t){if(t.has(e))throw TypeError(`Cannot initialize the same private elements twice on an object`)}function z(e,t){return e.get(Xv(e,t))}function Yv(e,t,n){return e.set(Xv(e,t),n),n}function Xv(e,t,n){if(typeof e==`function`?e===t:e.has(t))return arguments.length<3?t:n;throw TypeError(`Private element is not present on this object`)}function Zv(e,t,n){return(t=function(e){var t=function(e,t){if(typeof e!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t);if(typeof r!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return String(e)}(e,`string`);return typeof t==`symbol`?t:t+``}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var Qv,$v;typeof window<`u`&&((Qv=($v=window).__svelte??($v.__svelte={})).v??(Qv.v=new Set)).add(`5`);var ey=!1;ey=!0;var ty=Symbol(`uninitialized`),ny=`http://www.w3.org/1999/xhtml`,ry=Array.isArray,iy=Array.prototype.indexOf,ay=Array.prototype.includes,oy=Array.from,sy=Object.defineProperty,cy=Object.getOwnPropertyDescriptor,ly=Object.getOwnPropertyDescriptors,uy=Object.prototype,dy=Array.prototype,fy=Object.getPrototypeOf,py=Object.isExtensible;function my(e){return typeof e==`function`}var hy=()=>{};function gy(e){return e()}function _y(e){for(var t=0;t<e.length;t++)e[t]()}function vy(){var e,t;return{promise:new Promise((n,r)=>{e=n,t=r}),resolve:e,reject:t}}var yy=1<<24,by=16,xy=32,Sy=64,Cy=512,wy=1024,Ty=2048,Ey=4096,Dy=8192,Oy=16384,ky=32768,Ay=1<<25,jy=65536,My=1<<17,Ny=1<<19,Py=1<<25,Fy=65536,Iy=1<<21,Ly=1<<23,Ry=Symbol(`$state`),zy=Symbol(`legacy props`),By=Symbol(``),Vy=Symbol(`attributes`),Hy=Symbol(`class`),Uy=Symbol(`style`),Wy=Symbol(`text`),Gy=Symbol(`form reset`),Ky=new class extends Error{constructor(){super(...arguments),Zv(this,`name`,`StaleReactionError`),Zv(this,`message`,"The reaction that called `getAbortSignal()` was re-run or destroyed")}},qy=!((jv=globalThis.document)==null||!jv.contentType)&&globalThis.document.contentType.includes(`xml`);function Jy(e){throw Error(`https://svelte.dev/e/lifecycle_outside_component`)}function Yy(e){return e===this.v}function Xy(e,t){return e==e?e!==t||typeof e==`object`&&!!e||typeof e==`function`:t==t}function Zy(e){return!Xy(e,this.v)}var Qy=null;function $y(e){Qy=e}function e2(e){return i2().get(e)}function t2(e){Qy={p:Qy,i:!1,c:null,e:null,s:e,x:null,r:I3,l:ey&&!(arguments.length>1&&arguments[1]!==void 0&&arguments[1])?{s:null,u:null,$:[]}:null}}function n2(e){var t=Qy,n=t.e;if(n!==null)for(var r of(t.e=null,n))p3(r);return e!==void 0&&(t.x=e),t.i=!0,Qy=t.p,e??{}}function r2(){return!ey||Qy!==null&&Qy.l===null}function i2(e){var t;return Qy===null&&Jy(),(t=Qy).c??(t.c=new Map(function(e){for(var t=e.p;t!==null;){var n=t.c;if(n!==null)return n;t=t.p}return null}(Qy)||void 0))}var a2=[];function o2(){var e=a2;a2=[],_y(e)}function s2(e){if(a2.length===0&&!i4){var t=a2;queueMicrotask(()=>{t===a2&&o2()})}a2.push(e)}function c2(){for(;a2.length>0;)o2()}function l2(e){var t=I3;if(t===null)return N3.f|=Ly,e;if((t.f&ky)===0&&!(4&t.f))throw e;u2(e,t)}function u2(e,t){if(t===null||(t.f&Oy)===0){for(;t!==null;){if(128&t.f){if((t.f&ky)===0)throw e;try{t.b.error(e);return}catch(t){e=t}}t=t.parent}throw e}}var d2=-7169;function f2(e,t){e.f=e.f&d2|t}function p2(e){(e.f&Cy)!==0||e.deps===null?f2(e,wy):f2(e,Ey)}function m2(e){if(e!==null)for(var t of e)2&t.f&&(t.f&Fy)!==0&&(t.f^=Fy,m2(t.deps))}function h2(e,t,n){(e.f&Ty)===0?(e.f&Ey)!==0&&n.add(e):t.add(e),m2(e.deps),f2(e,wy)}var g2=!1,_2=!1;function v2(e){var t=N3,n=I3;F3(null),L3(null);try{return e()}finally{F3(t),L3(n)}}function y2(e,t,n){var r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:n;e.addEventListener(t,()=>v2(n));var i=e[Gy];e[Gy]=i?()=>{i(),r(!0)}:()=>r(!0),_2||(_2=!0,document.addEventListener(`reset`,e=>{Promise.resolve().then(()=>{if(!e.defaultPrevented)for(var t of e.target.elements){var n;(n=t[Gy])==null||n.call(t)}})},{capture:!0}))}var b2=new WeakMap,x2=new WeakMap,S2=new WeakMap,C2=new WeakMap,w2=new WeakMap,T2=new WeakMap,E2=new WeakMap,D2=new WeakMap,O2=new WeakMap,k2=new WeakMap,A2=new WeakMap,j2=new WeakMap,M2=new WeakMap,N2=new WeakMap,P2=new WeakMap,F2=new WeakMap,I2=new WeakSet,L2=class{constructor(e,t,n,r){var i,a,o,s;Kv(this,I2),Zv(this,`parent`,void 0),Zv(this,`is_pending`,!1),Zv(this,`transform_error`,void 0),qv(this,b2,void 0),qv(this,x2,null),qv(this,S2,void 0),qv(this,C2,void 0),qv(this,w2,void 0),qv(this,T2,null),qv(this,E2,null),qv(this,D2,null),qv(this,O2,null),qv(this,k2,0),qv(this,A2,0),qv(this,j2,!1),qv(this,M2,new Set),qv(this,N2,new Set),qv(this,P2,null),qv(this,F2,(i=()=>(Yv(P2,this,q4(z(k2,this))),()=>{Yv(P2,this,null)}),o=0,s=q4(0),()=>{u3()&&(K(s),g3(()=>(o===0&&(a=q(()=>i(()=>Q4(s)))),o+=1,()=>{s2(()=>{var e;--o==0&&((e=a)==null||e(),a=void 0,Q4(s))})})))})),Yv(b2,this,e),Yv(S2,this,t),Yv(C2,this,e=>{var t=I3;t.b=this,t.f|=128,n(e)}),this.parent=I3.b,this.transform_error=r??this.parent?.transform_error??(e=>e),Yv(w2,this,_3(()=>{Xv(I2,this,R2).call(this)},589824))}defer_effect(e){h2(e,z(M2,this),z(N2,this))}is_rendered(){return!this.is_pending&&(!this.parent||this.parent.is_rendered())}has_pending_snippet(){return!!z(S2,this).pending}update_pending_count(e,t){Xv(I2,this,V2).call(this,e,t),Yv(k2,this,z(k2,this)+e),z(P2,this)&&!z(j2,this)&&(Yv(j2,this,!0),s2(()=>{Yv(j2,this,!1),z(P2,this)&&X4(z(P2,this),z(k2,this))}))}get_effect_pending(){return z(F2,this).call(this),K(z(P2,this))}error(e){var t;if(!z(S2,this).onerror&&!z(S2,this).failed)throw e;(t=e4)!=null&&t.is_fork?(z(T2,this)&&e4.skip_effect(z(T2,this)),z(E2,this)&&e4.skip_effect(z(E2,this)),z(D2,this)&&e4.skip_effect(z(D2,this)),e4.oncommit(()=>{Xv(I2,this,H2).call(this,e)})):Xv(I2,this,H2).call(this,e)}};function R2(){try{if(this.is_pending=this.has_pending_snippet(),Yv(A2,this,0),Yv(k2,this,0),Yv(T2,this,y3(()=>{z(C2,this).call(this,z(b2,this))})),z(A2,this)>0){var e=Yv(O2,this,document.createDocumentFragment());k3(z(T2,this),e);var t=z(S2,this).pending;Yv(E2,this,y3(()=>t(z(b2,this))))}else Xv(I2,this,z2).call(this,e4)}catch(e){this.error(e)}}function z2(e){this.is_pending=!1,e.transfer_effects(z(M2,this),z(N2,this))}function B2(e){var t=I3,n=N3,r=Qy;L3(z(w2,this)),F3(z(w2,this)),$y(z(w2,this).ctx);try{return E4.ensure(),e()}catch(e){return l2(e),null}finally{L3(t),F3(n),$y(r)}}function V2(e,t){var n;this.has_pending_snippet()?(Yv(A2,this,z(A2,this)+e),z(A2,this)===0&&(Xv(I2,this,z2).call(this,t),z(E2,this)&&T3(z(E2,this),()=>{Yv(E2,this,null)}),z(O2,this)&&(z(b2,this).before(z(O2,this)),Yv(O2,this,null)))):this.parent&&Xv(I2,n=this.parent,V2).call(n,e,t)}function H2(e){z(T2,this)&&(S3(z(T2,this)),Yv(T2,this,null)),z(E2,this)&&(S3(z(E2,this)),Yv(E2,this,null)),z(D2,this)&&(S3(z(D2,this)),Yv(D2,this,null));var t=z(S2,this).onerror,n=z(S2,this).failed,r=!1,i=!1,a=()=>{r?console.warn(`https://svelte.dev/e/svelte_boundary_reset_noop`):(r=!0,i&&function(){throw Error(`https://svelte.dev/e/svelte_boundary_reset_onerror`)}(),z(D2,this)!==null&&T3(z(D2,this),()=>{Yv(D2,this,null)}),Xv(I2,this,B2).call(this,()=>{Xv(I2,this,R2).call(this)}))},o=e=>{try{i=!0,t?.(e,a),i=!1}catch(e){u2(e,z(w2,this)&&z(w2,this).parent)}n&&Yv(D2,this,Xv(I2,this,B2).call(this,()=>{try{return y3(()=>{var t=I3;t.b=this,t.f|=128,n(z(b2,this),()=>e,()=>a)})}catch(e){return u2(e,z(w2,this).parent),null}}))};s2(()=>{var t;try{t=this.transform_error(e)}catch(e){u2(e,z(w2,this)&&z(w2,this).parent);return}typeof t==`object`&&t&&typeof t.then==`function`?t.then(o,e=>u2(e,z(w2,this)&&z(w2,this).parent)):o(t)})}function U2(e,t,n,r){var i=r2()?K2:Y2,a=e.filter(e=>!e.settled),o=t.map(i);if(n.length!==0||a.length!==0){var s=I3,c=function(){var e=I3,t=N3,n=Qy,r=e4;return function(){var i=!(arguments.length>0&&arguments[0]!==void 0)||arguments[0];L3(e),F3(t),$y(n),i&&(e.f&Oy)===0&&(r?.activate(),r?.apply())}}(),l=a.length===1?a[0].promise:a.length>1?Promise.all(a.map(e=>e.promise)):null,u=G2();n.length===0?l.then(()=>d([])).finally(u):l?l.then(()=>{c(),f(),W2()}):f()}else r(o);function d(e){if((s.f&Oy)===0){c();try{r([...o,...e])}catch(e){u2(e,s)}W2()}}function f(){Promise.all(n.map(e=>function(e){var t=I3;t===null&&function(){throw Error(`https://svelte.dev/e/async_derived_orphan`)}();var n=void 0,r=q4(ty),i=!N3,a=new Set;return function(e){l3(4718592,e)}(()=>{var o=I3,s=vy();n=s.promise;try{Promise.resolve(e()).then(s.resolve,e=>{e!==Ky&&s.reject(e)}).finally(W2)}catch(e){s.reject(e),W2()}var c=e4;if(i){var l,u;if((o.f&ky)!==0)var d=G2();if((l=t.b)!=null&&l.is_rendered())(u=c.async_deriveds.get(o))==null||u.reject(q2);else for(var f of a.values())f.reject(q2);a.add(s),c.async_deriveds.set(o,s)}var p=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:void 0;d?.(),a.delete(s),t!==q2&&(c.activate(),t?(r.f|=Ly,X4(r,t)):((r.f&Ly)!==0&&(r.f^=Ly),X4(r,e)),c.deactivate())};s.promise.then(p,e=>p(null,e||`unknown`))}),d3(()=>{for(var e of a)e.reject(q2)}),new Promise(e=>{function t(i){function a(){i===n?e(r):t(n)}i.then(a,a)}t(n)})}(e))).then(d).catch(e=>u2(e,s)).finally(u)}}function W2(){var e,t=!(arguments.length>0&&arguments[0]!==void 0)||arguments[0];L3(null),F3(null),$y(null),t&&((e=e4)==null||e.deactivate())}function G2(){var e=I3,t=e.b,n=e4,r=!(t==null||!t.is_rendered());return t?.update_pending_count(1,n),n.increment(r,e),()=>{t?.update_pending_count(-1,n),n.decrement(r,e)}}function K2(e){return I3!==null&&(I3.f|=Ny),{ctx:Qy,deps:null,effects:null,equals:Yy,f:2050,fn:e,reactions:null,rv:0,v:ty,wv:0,parent:I3,ac:null}}var q2=Symbol(`obsolete`);function J2(e){var t=K2(e);return z3(t),t}function Y2(e){var t=K2(e);return t.equals=Zy,t}function X2(e){var t,n=I3,r=e.parent;if(!j3&&r!==null&&e.v!==ty&&24576&r.f)return console.warn(`https://svelte.dev/e/derived_inert`),e.v;L3(r);try{e.f&=-65537,function(e){var t=e.effects;if(t!==null){e.effects=null;for(var n=0;n<t.length;n+=1)S3(t[n])}}(e),t=X3(e)}finally{L3(n)}return t}function Z2(e){var t,n,r=X2(e);if(!e.equals(r)&&(e.wv=q3(),(t=e4)==null||!t.is_fork||e.deps===null)){var i;if(e4===null?e.v=r:(e4.capture(e,r,!0),(i=t4)==null||i.capture(e,r,!0)),e.deps===null)return void f2(e,wy)}j3||(n4===null?p2(e):(u3()||(n=e4)!=null&&n.is_fork)&&n4.set(e,r))}function Q2(e){if(e.effects!==null)for(var t of e.effects)t.teardown&&t.fn!==null&&$3(t)}var $2=null,e4=null,t4=null,n4=null,r4=null,i4=!1,a4=!1,o4=null,s4=null,c4=0,l4=1,u4=new WeakMap,d4=new WeakMap,f4=new WeakMap,p4=new WeakMap,m4=new WeakMap,h4=new WeakMap,g4=new WeakMap,_4=new WeakMap,v4=new WeakMap,y4=new WeakMap,b4=new WeakMap,x4=new WeakMap,S4=new WeakMap,C4=new WeakMap,w4=new WeakMap,T4=new WeakSet,E4=class e{constructor(){Kv(this,T4),Zv(this,`id`,l4++),qv(this,u4,!1),Zv(this,`linked`,!0),qv(this,d4,null),qv(this,f4,null),Zv(this,`async_deriveds`,new Map),Zv(this,`current`,new Map),Zv(this,`previous`,new Map),qv(this,p4,new Set),qv(this,m4,new Set),qv(this,h4,0),qv(this,g4,new Map),qv(this,_4,null),qv(this,v4,[]),qv(this,y4,[]),qv(this,b4,new Set),qv(this,x4,new Set),qv(this,S4,new Map),qv(this,C4,new Set),Zv(this,`is_fork`,!1),qv(this,w4,!1),$2===null?$2=this:(Yv(f4,$2,this),Yv(d4,this,$2)),$2=this}skip_effect(e){z(S4,this).has(e)||z(S4,this).set(e,{d:[],m:[]}),z(C4,this).delete(e)}unskip_effect(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:e=>this.schedule(e),n=z(S4,this).get(e);if(n){for(var r of(z(S4,this).delete(e),n.d))f2(r,Ty),t(r);for(r of n.m)f2(r,Ey),t(r)}z(C4,this).add(e)}capture(e,t){var n,r=arguments.length>2&&arguments[2]!==void 0&&arguments[2];e.v===ty||this.previous.has(e)||this.previous.set(e,e.v),(e.f&Ly)===0&&(this.current.set(e,[t,r]),(n=n4)==null||n.set(e,t)),this.is_fork||(e.v=t)}activate(){e4=this}deactivate(){e4=null,n4=null}flush(){try{a4=!0,e4=this,Xv(T4,this,O4).call(this)}finally{c4=0,r4=null,o4=null,s4=null,a4=!1,e4=null,n4=null,G4.clear()}}discard(){var e;for(var t of z(m4,this))t(this);for(var n of(z(m4,this).clear(),this.async_deriveds.values()))n.reject(q2);Xv(T4,this,N4).call(this),(e=z(_4,this))==null||e.resolve()}register_created_effect(e){z(y4,this).push(e)}increment(e,t){if(Yv(h4,this,z(h4,this)+1),e){var n=z(g4,this).get(t)??0;z(g4,this).set(t,n+1)}}decrement(e,t){if(Yv(h4,this,z(h4,this)-1),e){var n=z(g4,this).get(t)??0;n===1?z(g4,this).delete(t):z(g4,this).set(t,n-1)}z(w4,this)||(Yv(w4,this,!0),s2(()=>{Yv(w4,this,!1),this.linked&&this.flush()}))}transfer_effects(e,t){for(var n of e)z(b4,this).add(n);for(var r of t)z(x4,this).add(r);e.clear(),t.clear()}oncommit(e){z(p4,this).add(e)}ondiscard(e){z(m4,this).add(e)}settled(){return(z(_4,this)??Yv(_4,this,vy())).promise}static ensure(){if(e4===null){var t=e4=new e;a4||i4||s2(()=>{z(u4,t)||t.flush()})}return e4}apply(){n4=null}schedule(e){var t;if(r4=e,(t=e.b)!=null&&t.is_pending&&16777228&e.f&&(e.f&ky)===0)e.b.defer_effect(e);else{for(var n=e;n.parent!==null;){var r=(n=n.parent).f;if(!(o4===null||n!==I3||N3!==null&&2&N3.f))return;if(96&r){if((r&wy)===0)return;n.f^=wy}}z(v4,this).push(n)}}};function D4(){if(this.is_fork)return!0;for(var e of z(g4,this).keys()){for(var t=e,n=!1;t.parent!==null;){if(z(S4,this).has(t)){n=!0;break}t=t.parent}if(!n)return!0}return!1}function O4(){var e;for(var t of(Yv(u4,this,!0),c4++>1e3&&(Xv(T4,this,N4).call(this),function(){try{(function(){throw Error(`https://svelte.dev/e/effect_update_depth_exceeded`)})()}catch(e){u2(e,r4)}}()),z(b4,this)))z(x4,this).delete(t),f2(t,Ty),this.schedule(t);for(var n of z(x4,this))f2(n,Ey),this.schedule(n);var r=z(v4,this);Yv(v4,this,[]),this.apply();var i=o4=[],a=[],o=s4=[];for(var s of r)try{Xv(T4,this,k4).call(this,s,i,a)}catch(e){throw z4(s),Xv(T4,this,D4).call(this)||this.discard(),e}if(e4=null,o.length>0){var c=Mv.ensure();for(var l of o)c.schedule(l)}if(o4=null,s4=null,Xv(T4,this,D4).call(this)){for(var u of(Xv(T4,this,M4).call(this,a),Xv(T4,this,M4).call(this,i),z(S4,this))){var d=Vv(u,2);R4(d[0],d[1])}var f;o.length>0&&Xv(T4,f=e4,O4).call(f)}else{var p=Xv(T4,this,A4).call(this);if(p)return Xv(T4,this,M4).call(this,a),Xv(T4,this,M4).call(this,i),void Xv(T4,p,j4).call(p,this);for(var m of(z(b4,this).clear(),z(x4,this).clear(),z(p4,this)))m(this);z(p4,this).clear(),t4=this,I4(a),I4(i),t4=null,(e=z(_4,this))==null||e.resolve();var h,g=e4;if(z(h4,this)!==0||z(v4,this).length!==0&&g===null||Xv(T4,this,N4).call(this),z(v4,this).length>0){if(g!==null){var _=g;z(v4,_).push(...z(v4,this).filter(e=>!z(v4,_).includes(e)))}else g=this}g!==null&&Xv(T4,h=g,O4).call(h)}}function k4(e,t,n){e.f^=wy;for(var r=e.first;r!==null;){var i=r.f,a=!!(96&i);if(!(a&&(i&wy)!==0||(i&Dy)!==0||z(S4,this).has(r))&&r.fn!==null){a?r.f^=wy:4&i?t.push(r):J3(r)&&((i&by)!==0&&z(x4,this).add(r),$3(r));var o=r.first;if(o!==null){r=o;continue}}for(;r!==null;){var s=r.next;if(s!==null){r=s;break}r=r.parent}}}function A4(){for(var e=z(d4,this);e!==null;){if(!e.is_fork)for(var t of this.current){var n=Vv(t,2),r=n[0],i=Vv(n[1],2)[1];if(e.current.has(r)&&!i)return e}e=z(d4,e)}return null}function j4(e){for(var t of e.current){var n=Vv(t,2),r=n[0],i=n[1];!this.previous.has(r)&&e.previous.has(r)&&this.previous.set(r,e.previous.get(r)),this.current.set(r,i)}for(var a of e.async_deriveds){var o=Vv(a,2),s=o[0],c=o[1],l=this.async_deriveds.get(s);l&&c.promise.then(l.resolve).catch(l.reject)}e.async_deriveds.clear(),this.transfer_effects(z(b4,e),z(x4,e));var u=e=>{var t=e.reactions;if(t!==null&&(!(2&e.f)||6144&e.f))for(var n of t){var r=n.f;if(2&r)u(n);else{var i=n;4194320&r&&!this.async_deriveds.has(i)&&(z(x4,this).delete(i),f2(i,Ty),this.schedule(i))}}};for(var d of this.current.keys())u(d);this.oncommit(()=>e.discard()),Xv(T4,e,N4).call(e),e4=this,Xv(T4,this,O4).call(this)}function M4(e){for(var t=0;t<e.length;t+=1)h2(e[t],z(b4,this),z(x4,this))}function N4(){if(this.linked){var e=z(d4,this),t=z(f4,this);e===null||Yv(f4,e,t),t===null?$2=e:Yv(d4,t,e),this.linked=!1}}function P4(e){var t=i4;i4=!0;try{for(;;){if(c2(),e4===null)return;e4.flush()}}finally{i4=t}}Mv=E4;var F4=null;function I4(e){var t=e.length;if(t!==0){for(var n=0;n<t;){var r=e[n++];if(!(24576&r.f)&&J3(r)&&(F4=new Set,$3(r),r.deps===null&&r.first===null&&r.nodes===null&&r.teardown===null&&r.ac===null&&w3(r),F4?.size>0)){for(var i of(G4.clear(),F4))if(!(24576&i.f)){for(var a=[i],o=i.parent;o!==null;)F4.has(o)&&(F4.delete(o),a.push(o)),o=o.parent;for(var s=a.length-1;s>=0;s--){var c=a[s];24576&c.f||$3(c)}}F4.clear()}}F4=null}}function L4(e){e4.schedule(e)}function R4(e,t){if((e.f&xy)===0||(e.f&wy)===0){(e.f&Ty)===0?(e.f&Ey)!==0&&t.m.push(e):t.d.push(e),f2(e,wy);for(var n=e.first;n!==null;)R4(n,t),n=n.next}}function z4(e){f2(e,wy);for(var t=e.first;t!==null;)z4(t),t=t.next}var B4,V4,H4,U4,W4=new Set,G4=new Map,K4=!1;function q4(e,t){return{f:0,v:e,reactions:null,equals:Yy,rv:0,wv:0}}function J4(e,t){var n=q4(e);return z3(n),n}function B(e){var t,n=arguments.length>1&&arguments[1]!==void 0&&arguments[1],r=!(arguments.length>2&&arguments[2]!==void 0)||arguments[2],i=q4(e);return n||(i.equals=Zy),ey&&r&&Qy!==null&&Qy.l!==null&&((t=Qy.l).s??(t.s=[])).push(i),i}function Y4(e,t){return V(e,q(()=>K(e))),t}function V(e,t){var n=arguments.length>2&&arguments[2]!==void 0&&arguments[2];return N3===null||P3&&(N3.f&My)===0||!r2()||!(4325394&N3.f)||R3!==null&&R3.has(e)||function(){throw Error(`https://svelte.dev/e/state_unsafe_mutation`)}(),X4(e,n?e3(t):t,s4)}function X4(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:null;if(!e.equals(t)){G4.set(e,j3?t:e.v);var r=E4.ensure();if(r.capture(e,t),2&e.f){var i=e;(e.f&Ty)!==0&&X2(i),n4===null&&p2(i)}e.wv=q3(),$4(e,Ty,n),!r2()||I3===null||(I3.f&wy)===0||96&I3.f||(H3===null?function(e){H3=e}([e]):H3.push(e)),!r.is_fork&&W4.size>0&&!K4&&function(){for(var e of(K4=!1,W4)){(e.f&wy)!==0&&f2(e,Ey);var t=void 0;try{t=J3(e)}catch{t=!0}t&&$3(e)}W4.clear()}()}return t}function Z4(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1,n=K(e),r=t===1?n++:n--;return V(e,n),r}function Q4(e){V(e,e.v+1)}function $4(e,t,n){var r=e.reactions;if(r!==null)for(var i=r2(),a=r.length,o=0;o<a;o++){var s=r[o],c=s.f;if(i||s!==I3){var l=(c&Ty)===0;if(l&&f2(s,t),(c&My)!==0)W4.add(s);else if(2&c){var u,d=s;(u=n4)==null||u.delete(d),(c&Fy)===0&&(c&Cy&&(I3===null||(I3.f&Iy)===0)&&(s.f|=Fy),$4(d,Ey,n))}else if(l){var f=s;(c&by)!==0&&F4!==null&&F4.add(f),n===null?L4(f):n.push(f)}}}}function e3(e){if(typeof e!=`object`||!e||Ry in e)return e;var t=fy(e);if(t!==uy&&t!==dy)return e;var n=new Map,r=ry(e),i=J4(0),a=G3,o=e=>{if(G3===a)return e();var t=N3,n=G3;F3(null),K3(a);var r=e();return F3(t),K3(n),r};return r&&n.set(`length`,J4(e.length)),new Proxy(e,{defineProperty(e,t,r){`value`in r&&!1!==r.configurable&&!1!==r.enumerable&&!1!==r.writable||function(){throw Error(`https://svelte.dev/e/state_descriptors_fixed`)}();var i=n.get(t);return i===void 0?o(()=>{var e=J4(r.value);return n.set(t,e),e}):V(i,r.value,!0),!0},deleteProperty(e,t){var r=n.get(t);if(r===void 0){if(t in e){var a=o(()=>J4(ty));n.set(t,a),Q4(i)}}else V(r,ty),Q4(i);return!0},get(t,r,i){var a;if(r===Ry)return e;var s=n.get(r),c=r in t;if(s===void 0&&(!c||(a=cy(t,r))!=null&&a.writable)&&(s=o(()=>J4(e3(c?t[r]:ty))),n.set(r,s)),s!==void 0){var l=K(s);return l===ty?void 0:l}return Reflect.get(t,r,i)},getOwnPropertyDescriptor(e,t){var r=Reflect.getOwnPropertyDescriptor(e,t);if(r&&`value`in r){var i=n.get(t);i&&(r.value=K(i))}else if(r===void 0){var a=n.get(t),o=a?.v;if(a!==void 0&&o!==ty)return{enumerable:!0,configurable:!0,value:o,writable:!0}}return r},has(e,t){var r;if(t===Ry)return!0;var i=n.get(t),a=i!==void 0&&i.v!==ty||Reflect.has(e,t);return(i!==void 0||I3!==null&&(!a||(r=cy(e,t))!=null&&r.writable))&&(i===void 0&&(i=o(()=>J4(a?e3(e[t]):ty)),n.set(t,i)),K(i)===ty)?!1:a},set(e,t,a,s){var c,l=n.get(t),u=t in e;if(r&&t===`length`)for(var d=a;d<l.v;d+=1){var f=n.get(d+``);f===void 0?d in e&&(f=o(()=>J4(ty)),n.set(d+``,f)):V(f,ty)}l===void 0?(!u||(c=cy(e,t))!=null&&c.writable)&&(V(l=o(()=>J4(void 0)),e3(a)),n.set(t,l)):(u=l.v!==ty,V(l,o(()=>e3(a))));var p=Reflect.getOwnPropertyDescriptor(e,t);if(p!=null&&p.set&&p.set.call(s,a),!u){if(r&&typeof t==`string`){var m=n.get(`length`),h=Number(t);Number.isInteger(h)&&h>=m.v&&V(m,h+1)}Q4(i)}return!0},ownKeys(e){K(i);var t=Reflect.ownKeys(e).filter(e=>{var t=n.get(e);return t===void 0||t.v!==ty});for(var r of n){var a=Vv(r,2),o=a[0];a[1].v===ty||o in e||t.push(o)}return t},setPrototypeOf(){(function(){throw Error(`https://svelte.dev/e/state_prototype_fixed`)})()}})}function t3(e){try{if(typeof e==`object`&&e&&Ry in e)return e[Ry]}catch{}return e}function n3(e,t){return Object.is(t3(e),t3(t))}function r3(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:``;return document.createTextNode(e)}function i3(e){return H4.call(e)}function a3(e){return U4.call(e)}function H(e,t){return i3(e)}function o3(e){var t=i3(e);return t instanceof Comment&&t.data===``?a3(t):t}function U(e){for(var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1,n=e;t--;)n=a3(n);return n}function s3(e,t,n){return t==null||t===ny?n?document.createElement(e,{is:n}):document.createElement(e):n?document.createElementNS(t,e,{is:n}):document.createElementNS(t,e)}function c3(e){I3===null&&(N3===null&&function(){throw Error(`https://svelte.dev/e/effect_orphan`)}(),function(){throw Error(`https://svelte.dev/e/effect_in_unowned_derived`)}()),j3&&function(){throw Error(`https://svelte.dev/e/effect_in_teardown`)}()}function l3(e,t){var n,r=I3;r!==null&&(r.f&Dy)!==0&&(e|=Dy);var i={ctx:Qy,deps:null,nodes:null,f:e|Ty|Cy,first:null,fn:t,last:null,next:null,parent:r,b:r&&r.b,prev:null,teardown:null,wv:0,ac:null};(n=e4)==null||n.register_created_effect(i);var a=i;if(4&e)o4===null?E4.ensure().schedule(i):o4.push(i);else if(t!==null){try{$3(i)}catch(e){throw S3(i),e}a.deps===null&&a.teardown===null&&a.nodes===null&&a.first===a.last&&(a.f&Ny)===0&&(a=a.first,(e&by)!==0&&(e&jy)!==0&&a!==null&&(a.f|=jy))}if(a!==null&&(a.parent=r,r!==null&&function(e,t){var n=t.last;n===null?t.last=t.first=e:(n.next=e,e.prev=n,t.last=e)}(a,r),N3!==null&&2&N3.f&&(e&Sy)===0)){var o=N3;(o.effects??=[]).push(a)}return i}function u3(){return N3!==null&&!P3}function d3(e){var t=l3(8,null);return f2(t,wy),t.teardown=e,t}function f3(e){c3();var t=I3.f;if(N3||(t&xy)===0||Qy===null||Qy.i)return p3(e);var n=Qy;(n.e??=[]).push(e)}function p3(e){return l3(1048580,e)}function m3(e){return l3(4,e)}function W(e,t){var n={effect:null,ran:!1,deps:e};Qy.l.$.push(n),n.effect=g3(()=>{if(e(),!n.ran){n.ran=!0;var r=I3;try{L3(r.parent),q(t)}finally{L3(r)}}})}function h3(){var e=Qy;g3(()=>{for(var t of e.l.$){t.deps();var n=t.effect;(n.f&wy)!==0&&n.deps!==null&&f2(n,Ey),J3(n)&&$3(n),t.ran=!1}})}function g3(e){return l3(8|(arguments.length>1&&arguments[1]!==void 0?arguments[1]:0),e)}function G(e){U2(arguments.length>3&&arguments[3]!==void 0?arguments[3]:[],arguments.length>1&&arguments[1]!==void 0?arguments[1]:[],arguments.length>2&&arguments[2]!==void 0?arguments[2]:[],t=>{l3(8,()=>{e(...t.map(K))})})}function _3(e){return l3(by|(arguments.length>1&&arguments[1]!==void 0?arguments[1]:0),e)}function v3(e){return l3(yy|(arguments.length>1&&arguments[1]!==void 0?arguments[1]:0),e)}function y3(e){return l3(524320,e)}function b3(e){var t=e.teardown;if(t!==null){var n=j3,r=N3;M3(!0),F3(null);try{t.call(null)}finally{M3(n),F3(r)}}}function x3(e){var t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=e.first;e.first=e.last=null;for(var r,i=function(){var e=n.ac;e!==null&&v2(()=>{e.abort(Ky)}),r=n.next,(n.f&Sy)===0?S3(n,t):n.parent=null,n=r};n!==null;)i()}function S3(e){var t=!(arguments.length>1&&arguments[1]!==void 0)||arguments[1],n=!1;(t||262144&e.f)&&e.nodes!==null&&e.nodes.end!==null&&(C3(e.nodes.start,e.nodes.end),n=!0),e.f|=Ay,x3(e,t&&!n),Q3(e,0);var r=e.nodes&&e.nodes.t;if(r!==null)for(var i of r)i.stop();b3(e),e.f^=Ay,e.f|=Oy;var a=e.parent;a!==null&&a.first!==null&&w3(e),e.next=e.prev=e.teardown=e.ctx=e.deps=e.fn=e.nodes=e.ac=e.b=null}function C3(e,t){for(;e!==null;){var n=e===t?null:a3(e);e.remove(),e=n}}function w3(e){var t=e.parent,n=e.prev,r=e.next;n!==null&&(n.next=r),r!==null&&(r.prev=n),t!==null&&(t.first===e&&(t.first=r),t.last===e&&(t.last=n))}function T3(e,t){var n=!(arguments.length>2&&arguments[2]!==void 0)||arguments[2],r=[];E3(e,r,!0);var i=()=>{n&&S3(e),t&&t()},a=r.length;if(a>0){var o=()=>--a||i();for(var s of r)s.out(o)}else i()}function E3(e,t,n){if((e.f&Dy)===0){e.f^=Dy;var r=e.nodes&&e.nodes.t;if(r!==null)for(var i of r)(i.is_global||n)&&t.push(i);for(var a=e.first;a!==null;){var o=a.next;(a.f&Sy)===0&&E3(a,t,((a.f&jy)!==0||(a.f&xy)!==0&&(e.f&by)!==0)&&n),a=o}}}function D3(e){O3(e,!0)}function O3(e,t){if((e.f&Dy)!==0){e.f^=Dy,(e.f&wy)===0&&(f2(e,Ty),E4.ensure().schedule(e));for(var n=e.first;n!==null;){var r=n.next;O3(n,((n.f&jy)!==0||(n.f&xy)!==0)&&t),n=r}var i=e.nodes&&e.nodes.t;if(i!==null)for(var a of i)(a.is_global||t)&&a.in()}}function k3(e,t){if(e.nodes)for(var n=e.nodes.start,r=e.nodes.end;n!==null;){var i=n===r?null:a3(n);t.append(n),n=i}}var A3=!1,j3=!1;function M3(e){j3=e}var N3=null,P3=!1;function F3(e){N3=e}var I3=null;function L3(e){I3=e}var R3=null;function z3(e){N3!==null&&(R3??=new Set).add(e)}var B3=null,V3=0,H3=null,U3=1,W3=0,G3=W3;function K3(e){G3=e}function q3(){return++U3}function J3(e){var t=e.f;if((t&Ty)!==0)return!0;if(2&t&&(e.f&=-65537),(t&Ey)!==0){for(var n=e.deps,r=n.length,i=0;i<r;i++){var a=n[i];if(J3(a)&&Z2(a),a.wv>e.wv)return!0}(t&Cy)!==0&&n4===null&&f2(e,wy)}return!1}function Y3(e,t){var n=!(arguments.length>2&&arguments[2]!==void 0)||arguments[2],r=e.reactions;if(r!==null&&(R3===null||!R3.has(e)))for(var i=0;i<r.length;i++){var a=r[i];2&a.f?Y3(a,t,!1):t===a&&(n?f2(a,Ty):(a.f&wy)!==0&&f2(a,Ey),L4(a))}}function X3(e){var t=B3,n=V3,r=H3,i=N3,a=R3,o=Qy,s=P3,c=G3,l=e.f;B3=null,V3=0,H3=null,N3=96&l?null:e,R3=null,$y(e.ctx),P3=!1,G3=++W3,e.ac!==null&&(v2(()=>{e.ac.abort(Ky)}),e.ac=null);try{e.f|=Iy;var u=(0,e.fn)();e.f|=ky;var d=e.deps,f=e4?.is_fork;if(B3!==null){var p;if(f||Q3(e,V3),d!==null&&V3>0)for(d.length=V3+B3.length,p=0;p<B3.length;p++)d[V3+p]=B3[p];else e.deps=d=B3;if(u3()&&(e.f&Cy)!==0)for(p=V3;p<d.length;p++){var m;((m=d[p]).reactions??(m.reactions=[])).push(e)}}else!f&&d!==null&&V3<d.length&&(Q3(e,V3),d.length=V3);if(r2()&&H3!==null&&!P3&&d!==null&&!(6146&e.f))for(p=0;p<H3.length;p++)Y3(H3[p],e);if(i!==null&&i!==e){if(W3++,i.deps!==null)for(var h=0;h<n;h+=1)i.deps[h].rv=W3;if(t!==null)for(var g of t)g.rv=W3;H3!==null&&(r===null?r=H3:r.push(...H3))}return(e.f&Ly)!==0&&(e.f^=Ly),u}catch(e){return l2(e)}finally{e.f^=Iy,B3=t,V3=n,H3=r,N3=i,R3=a,$y(o),P3=s,G3=c}}function Z3(e,t){var n=t.reactions;if(n!==null){var r=iy.call(n,e);if(r!==-1){var i=n.length-1;i===0?n=t.reactions=null:(n[r]=n[i],n.pop())}}if(n===null&&2&t.f&&(B3===null||!ay.call(B3,t))){var a=t;(a.f&Cy)!==0&&(a.f^=Cy,a.f&=-65537),a.v!==ty&&p2(a),a.ac!==null&&v2(()=>{a.ac.abort(Ky),a.ac=null,f2(a,Ty)}),function(e){if(e.effects!==null){var t=function(e){var t;(e.teardown||e.ac)&&((t=e.teardown)==null||t.call(e),e.ac!==null&&v2(()=>{e.ac.abort(Ky),e.ac=null}),e.fn!==null&&(e.teardown=hy),Q3(e,0),x3(e))};for(var n of e.effects)t(n)}}(a),Q3(a,0)}}function Q3(e,t){var n=e.deps;if(n!==null)for(var r=t;r<n.length;r++)Z3(e,n[r])}function $3(e){var t=e.f;if((t&Oy)===0){f2(e,wy);var n=I3,r=A3;I3=e,A3=!(96&t);try{16777232&t?function(e){for(var t=e.first;t!==null;){var n=t.next;(t.f&xy)===0&&S3(t),t=n}}(e):x3(e),b3(e);var i=X3(e);e.teardown=typeof i==`function`?i:null,e.wv=U3}finally{A3=r,I3=n}}}function e6(){return t6.apply(this,arguments)}function t6(){return(t6=Bv(function*(){yield Promise.resolve(),P4()})).apply(this,arguments)}function K(e){var t,n=!!(2&e.f);if(N3!==null&&!P3&&!(I3!==null&&(I3.f&Oy)!==0||R3!==null&&R3.has(e))){var r=N3.deps;if((N3.f&Iy)!==0)e.rv<W3&&(e.rv=W3,B3===null&&r!==null&&r[V3]===e?V3++:B3===null?B3=[e]:B3.push(e));else{var i;(i=N3).deps??(i.deps=[]),ay.call(N3.deps,e)||N3.deps.push(e);var a=e.reactions;a===null?e.reactions=[N3]:ay.call(a,N3)||a.push(N3)}}if(j3&&G4.has(e))return G4.get(e);if(n){var o=e;if(j3){var s=o.v;return((o.f&wy)===0&&o.reactions!==null||r6(o))&&(s=X2(o)),G4.set(o,s),s}var c=(o.f&Cy)===0&&!P3&&N3!==null&&(A3||(N3.f&Cy)!==0),l=(o.f&ky)===0;J3(o)&&(c&&(o.f|=Cy),Z2(o)),c&&!l&&(Q2(o),n6(o))}if((t=n4)!=null&&t.has(e))return n4.get(e);if((e.f&Ly)!==0)throw e.v;return e.v}function n6(e){if(e.f|=Cy,e.deps!==null)for(var t of e.deps)(t.reactions??=[]).push(e),2&t.f&&(t.f&Cy)===0&&(Q2(t),n6(t))}function r6(e){if(e.v===ty)return!0;if(e.deps===null)return!1;for(var t of e.deps)if(G4.has(t)||2&t.f&&r6(t))return!0;return!1}function q(e){var t=P3;try{return P3=!0,e()}finally{P3=t}}function J(e){if(typeof e==`object`&&e&&!(e instanceof EventTarget)){if(Ry in e)i6(e);else if(!Array.isArray(e))for(var t in e){var n=e[t];typeof n==`object`&&n&&Ry in n&&i6(n)}}}function i6(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:new Set;if(!(typeof e!=`object`||!e||e instanceof EventTarget||t.has(e))){for(var n in t.add(e),e instanceof Date&&e.getTime(),e)try{i6(e[n],t)}catch{}var r=fy(e);if(r!==Object.prototype&&r!==Array.prototype&&r!==Map.prototype&&r!==Set.prototype&&r!==Date.prototype){var i=ly(r);for(var a in i){var o=i[a].get;if(o)try{o.call(e)}catch{}}}}}var a6=Symbol(`events`),o6=new Set,s6=new Set;function c6(e,t,n){var r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};function i(e){if(r.capture||d6.call(t,e),!e.cancelBubble)return v2(()=>n?.call(this,e))}return e.startsWith(`pointer`)||e.startsWith(`touch`)||e===`wheel`?s2(()=>{t.addEventListener(e,i,r)}):t.addEventListener(e,i,r),i}function Y(e,t,n,r,i){var a={capture:r,passive:i},o=c6(e,t,n,a);(t===document.body||t===window||t===document||t instanceof HTMLMediaElement)&&d3(()=>{t.removeEventListener(e,o,a)})}function l6(e,t,n){(t[a6]??(t[a6]={}))[e]=n}function u6(e){for(var t=0;t<e.length;t++)o6.add(e[t]);for(var n of s6)n(e)}function d6(e){var t=this,n=t.ownerDocument,r=e.type,i=e.composedPath?.call(e)||[],a=i[0]||e.target,o=0,s=e===e&&e[a6];if(s){var c=i.indexOf(s);if(c!==-1&&(t===document||t===window))return void(e[a6]=t);var l=i.indexOf(t);if(l===-1)return;c<=l&&(o=c)}if((a=i[o]||e.target)!==t){sy(e,`currentTarget`,{configurable:!0,get:()=>a||n});var u=N3,d=I3;F3(null),L3(null);try{for(var f,p=[];a!==null&&a!==t;){try{var m=a[a6]?.[r];m==null||a.disabled&&e.target!==a||m.call(a,e)}catch(e){f?p.push(e):f=e}if(e.cancelBubble)break;o++,a=o<i.length?i[o]:null}if(f){var h=function(e){queueMicrotask(()=>{throw e})};for(var g of p)h(g);throw f}}finally{e[a6]=t,delete e.currentTarget,F3(u),L3(d)}}}var f6=(globalThis==null||(Nv=globalThis.window)==null?void 0:Nv.trustedTypes)&&globalThis.window.trustedTypes.createPolicy(`svelte-trusted-html`,{createHTML:e=>e});function p6(e){var t=s3(`template`);return t.innerHTML=function(e){return f6?.createHTML(e)??e}(e.replaceAll(`<!>`,`<!---->`)),t.content}function m6(e,t){var n=I3;n.nodes===null&&(n.nodes={start:e,end:t,a:null,t:null})}function X(e,t){var n,r=!!(1&t),i=!!(2&t),a=!e.startsWith(`<!>`);return()=>{n===void 0&&(n=p6(a?e:`<!>`+e),r||(n=i3(n)));var t=i||V4?document.importNode(n,!0):n.cloneNode(!0);return r?m6(i3(t),t.lastChild):m6(t,t),t}}function h6(e,t){return function(e,t){var n,r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:`svg`,i=!e.startsWith(`<!>`),a=!!(1&t),o=`<${r}>${i?e:`<!>`+e}</${r}>`;return()=>{if(!n){var e=i3(p6(o));if(a)for(n=document.createDocumentFragment();i3(e);)n.appendChild(i3(e));else n=i3(e)}var t=n.cloneNode(!0);return a?m6(i3(t),t.lastChild):m6(t,t),t}}(e,t,`svg`)}function g6(){var e=r3((arguments.length>0&&arguments[0]!==void 0?arguments[0]:``)+``);return m6(e,e),e}function _6(){var e=document.createDocumentFragment(),t=document.createComment(``),n=r3();return e.append(t,n),m6(t,n),e}function Z(e,t){e!==null&&e.before(t)}var v6=[`beforeinput`,`click`,`change`,`dblclick`,`contextmenu`,`focusin`,`focusout`,`input`,`keydown`,`keyup`,`mousedown`,`mousemove`,`mouseout`,`mouseover`,`mouseup`,`pointerdown`,`pointermove`,`pointerout`,`pointerover`,`pointerup`,`touchend`,`touchmove`,`touchstart`],y6={formnovalidate:`formNoValidate`,ismap:`isMap`,nomodule:`noModule`,playsinline:`playsInline`,readonly:`readOnly`,defaultvalue:`defaultValue`,defaultchecked:`defaultChecked`,srcobject:`srcObject`,novalidate:`noValidate`,allowfullscreen:`allowFullscreen`,disablepictureinpicture:`disablePictureInPicture`,disableremoteplayback:`disableRemotePlayback`},b6=[`touchstart`,`touchmove`];function x6(e){return b6.includes(e)}function S6(e,t){var n=t==null?``:typeof t==`object`?`${t}`:t;n!==(e[Wy]??(e[Wy]=e.nodeValue))&&(e[Wy]=n,e.nodeValue=`${n}`)}function C6(e,t){return function(e,t){var n=t.target,r=t.anchor,i=t.props,a=i===void 0?{}:i,o=t.events,s=t.context,c=(t.intro,t.transformError);(function(){if(B4===void 0){B4=window,V4=/Firefox/.test(navigator.userAgent);var e=Element.prototype,t=Node.prototype,n=Text.prototype;H4=cy(t,`firstChild`).get,U4=cy(t,`nextSibling`).get,py(e)&&(e[Hy]=void 0,e[Vy]=null,e[Uy]=void 0,e.__e=void 0),py(n)&&(n[Wy]=void 0)}})();var l=void 0,u=function(e){E4.ensure();var t=l3(524352,e);return function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return new Promise(n=>{e.outro?T3(t,()=>{S3(t),n(void 0)}):(S3(t),n(void 0))})}}(()=>{var t=r??n.appendChild(r3());(function(e,t,n,r){new L2(e,t,n,r)})(t,{pending:()=>{}},t=>{t2({}),s&&(Qy.c=s),o&&(a.$$events=o),l=e(t,a)||{},n2()},c);var i=new Set,u=e=>{for(var t=0;t<e.length;t++){var r=e[t];if(!i.has(r)){i.add(r);var a=x6(r);for(var o of[n,document]){var s=w6.get(o);s===void 0&&(s=new Map,w6.set(o,s));var c=s.get(r);c===void 0?(o.addEventListener(r,d6,{passive:a}),s.set(r,1)):s.set(r,c+1)}}}};return u(oy(o6)),s6.add(u),()=>{for(var e of i)for(var a of[n,document]){var o=w6.get(a),s=o.get(e);--s==0?(a.removeEventListener(e,d6),o.delete(e),o.size===0&&w6.delete(a)):o.set(e,s)}var c;s6.delete(u),t!==r&&((c=t.parentNode)==null||c.removeChild(t))}});return T6.set(l,u),l}(e,t)}var w6=new Map,T6=new WeakMap,E6=new WeakMap,D6=new WeakMap,O6=new WeakMap,k6=new WeakMap,A6=new WeakMap,j6=new WeakMap,M6=new WeakMap,N6=class{constructor(e){var t=this,n=!(arguments.length>1&&arguments[1]!==void 0)||arguments[1];Zv(this,`anchor`,void 0),qv(this,E6,new Map),qv(this,D6,new Map),qv(this,O6,new Map),qv(this,k6,new Set),qv(this,A6,!0),qv(this,j6,e=>{if(z(E6,this).has(e)){var n=z(E6,this).get(e),r=z(D6,this).get(n);if(r)D3(r),z(k6,this).delete(n);else{var i=z(O6,this).get(n);i&&(D3(i.effect),z(D6,this).set(n,i.effect),z(O6,this).delete(n),i.fragment.lastChild.remove(),this.anchor.before(i.fragment),r=i.effect)}for(var a of z(E6,this)){var o=Vv(a,2),s=o[0],c=o[1];if(z(E6,this).delete(s),s===e)break;var l=z(O6,this).get(c);l&&(S3(l.effect),z(O6,this).delete(c))}var u,d=function(){var e=(u=Vv(f,2))[0],i=u[1];if(e===n||z(k6,t).has(e))return 1;var a=()=>{if(Array.from(z(E6,t).values()).includes(e)){var n=document.createDocumentFragment();k3(i,n),n.append(r3()),z(O6,t).set(e,{effect:i,fragment:n})}else S3(i);z(k6,t).delete(e),z(D6,t).delete(e)};z(A6,t)||!r?(z(k6,t).add(e),T3(i,a,!1)):a()};for(var f of z(D6,this))d()}}),qv(this,M6,e=>{z(E6,this).delete(e);var t=Array.from(z(E6,this).values());for(var n of z(O6,this)){var r=Vv(n,2),i=r[0],a=r[1];t.includes(i)||(S3(a.effect),z(O6,this).delete(i))}}),this.anchor=e,Yv(A6,this,n)}ensure(e,t){var n=e4;!t||z(D6,this).has(e)||z(O6,this).has(e)||z(D6,this).set(e,y3(()=>t(this.anchor))),z(E6,this).set(n,e),z(j6,this).call(this,n)}};function P6(e){Qy===null&&Jy(),ey&&Qy.l!==null?R6(Qy).m.push(e):f3(()=>{var t=q(e);if(typeof t==`function`)return t})}function F6(e){Qy===null&&Jy(),P6(()=>()=>q(e))}function I6(){var e=Qy;return e===null&&Jy(),(t,n,r)=>{var i=e.s.$$events?.[t];if(i){var a=ry(i)?i.slice():[i],o=function(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=n.bubbles,i=r!==void 0&&r,a=n.cancelable;return new CustomEvent(e,{detail:t,bubbles:i,cancelable:a!==void 0&&a})}(t,n,r);for(var s of a)s.call(e.x,o);return!o.defaultPrevented}return!0}}function L6(e){Qy===null&&Jy(),Qy.l===null&&function(){throw Error(`https://svelte.dev/e/lifecycle_legacy_only`)}(),R6(Qy).b.push(e)}function R6(e){var t=e.l;return t.u??={a:[],b:[],m:[]}}function Q(e,t){var n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=new N6(e);function i(e,t){r.ensure(e,t)}_3(()=>{var e=!1;t(function(t){e=!0,i(arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,t)}),e||i(-1,null)},n?jy:0)}var z6,B6=Symbol(`NaN`);function V6(e,t,n){var r=new N6(e),i=!r2();_3(()=>{var e=t();e!=e&&(e=B6),i&&typeof e==`object`&&e&&(e={}),r.ensure(e,n)})}function H6(e,t){return t}function U6(e,t){var n,r=!(arguments.length>2&&arguments[2]!==void 0)||arguments[2];if(e.pending.size>0)for(var i of(n=new Set,e.pending.values()))for(var a of i)n.add(e.items.get(a).e);for(var o=0;o<t.length;o++){var s,c=t[o];(s=n)!=null&&s.has(c)?(c.f|=Py,k3(c,document.createDocumentFragment())):S3(t[o],r)}}function W6(e,t,n,r,i){var a=arguments.length>5&&arguments[5]!==void 0?arguments[5]:null,o=e,s=new Map;!(4&t)||(o=e.appendChild(r3()));var c,l=null,u=Y2(()=>{var e=n();return ry(e)?e:e==null?[]:oy(e)}),d=new Map,f=!0;function p(e){(m.effect.f&Oy)===0&&(m.pending.delete(e),m.fallback=l,function(e,t,n,r,i){var a,o,s,c,l,u=!!(8&r),d=t.length,f=e.items,p=G6(e.effect.first),m=null,h=[],g=[];if(u)for(l=0;l<d;l+=1){var _;s=i(t[l],l),((c=f.get(s).e).f&Py)===0&&((_=c.nodes)==null||(_=_.a)==null||_.measure(),(o??=new Set).add(c))}for(l=0;l<d;l+=1){if(s=i(t[l],l),c=f.get(s).e,e.outrogroups!==null)for(var v of e.outrogroups)v.pending.delete(c),v.done.delete(c);var y;if((c.f&Dy)!==0&&(D3(c),u&&((y=c.nodes)==null||(y=y.a)==null||y.unfix(),(o??=new Set).delete(c))),(c.f&Py)!==0){if(c.f^=Py,c!==p){var b=m?m.next:p;c===e.effect.last&&(e.effect.last=c.prev),c.prev&&(c.prev.next=c.next),c.next&&(c.next.prev=c.prev),J6(e,m,c),J6(e,c,b),q6(c,b,n),h=[],g=[],p=G6((m=c).next);continue}q6(c,null,n)}if(c!==p){if(a!==void 0&&a.has(c)){if(h.length<g.length){var x,S=g[0];m=S.prev;var C=h[0],w=h[h.length-1];for(x=0;x<h.length;x+=1)q6(h[x],S,n);for(x=0;x<g.length;x+=1)a.delete(g[x]);J6(e,C.prev,w.next),J6(e,m,C),J6(e,w,S),p=S,m=w,--l,h=[],g=[]}else a.delete(c),q6(c,p,n),J6(e,c.prev,c.next),J6(e,c,m===null?e.effect.first:m.next),J6(e,m,c),m=c;continue}for(h=[],g=[];p!==null&&p!==c;)(a??=new Set).add(p),g.push(p),p=G6(p.next);if(p===null)continue}(c.f&Py)===0&&h.push(c),m=c,p=G6(c.next)}if(e.outrogroups!==null){for(var T of e.outrogroups){var E;T.pending.size===0&&(U6(e,oy(T.done)),(E=e.outrogroups)==null||E.delete(T))}e.outrogroups.size===0&&(e.outrogroups=null)}if(p!==null||a!==void 0){var ee=[];if(a!==void 0)for(c of a)(c.f&Dy)===0&&ee.push(c);for(;p!==null;)(p.f&Dy)===0&&p!==e.fallback&&ee.push(p),p=G6(p.next);var te=ee.length;if(te>0){var ne=4&r&&d===0?n:null;if(u){for(l=0;l<te;l+=1){var re;(re=ee[l].nodes)==null||(re=re.a)==null||re.measure()}for(l=0;l<te;l+=1){var D;(D=ee[l].nodes)==null||(D=D.a)==null||D.fix()}}(function(e,t,n){for(var r,i=t.length,a=t.length,o=function(){var n=t[s];T3(n,()=>{if(r){if(r.pending.delete(n),r.done.add(n),r.pending.size===0){var t=e.outrogroups;U6(e,oy(r.done)),t.delete(r),t.size===0&&(e.outrogroups=null)}}else--a},!1)},s=0;s<i;s++)o();if(a===0){var c=n!==null;if(c){var l=n,u=l.parentNode;u.textContent=``,u.append(l),e.items.clear()}U6(e,t,!c)}else r={pending:new Set(t),done:new Set},(e.outrogroups??=new Set).add(r)})(e,ee,ne)}}u&&s2(()=>{if(o!==void 0)for(c of o){var e;(e=c.nodes)==null||(e=e.a)==null||e.apply()}})}(m,c,o,t,r),l!==null&&(c.length===0?(l.f&Py)===0?D3(l):(l.f^=Py,q6(l,null,o)):T3(l,()=>{l=null})))}var m={effect:_3(()=>{for(var e=(c=K(u)).length,m=new Set,h=e4,g=0;g<e;g+=1){var _=c[g],v=r(_,g),y=f?null:s.get(v);y?(y.v&&X4(y.v,_),y.i&&X4(y.i,g)):(y=K6(s,f?o:z6??=r3(),_,v,g,i,t,n),f||(y.e.f|=Py),s.set(v,y)),m.add(v)}e===0&&a&&!l&&(f?l=y3(()=>a(o)):(l=y3(()=>a(z6??=r3()))).f|=Py),e>m.size&&function(){throw Error(`https://svelte.dev/e/each_key_duplicate`)}(),f||(d.set(h,m),p(h)),K(u)}),items:s,pending:d,outrogroups:null,fallback:l};f=!1}function G6(e){for(;e!==null&&(e.f&xy)===0;)e=e.next;return e}function K6(e,t,n,r,i,a,o,s){var c=1&o?16&o?q4(n):B(n,!1,!1):null,l=2&o?q4(i):null;return{v:c,i:l,e:y3(()=>(a(t,c??n,l??i,s),()=>{e.delete(r)}))}}function q6(e,t,n){if(e.nodes)for(var r=e.nodes.start,i=e.nodes.end,a=t&&(t.f&Py)===0?t.nodes.start:n;r!==null;){var o=a3(r);if(a.before(r),r===i)return;r=o}}function J6(e,t,n){t===null?e.effect.first=n:t.next=n,n===null?e.effect.last=t:n.prev=t}function Y6(e,t){var n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=arguments.length>3&&arguments[3]!==void 0&&arguments[3],i=arguments.length>4&&arguments[4]!==void 0&&arguments[4],a=e,o=``;if(n)var s=e;G(()=>{var e=I3;if(o!==(o=t()??``)){if(n)return e.nodes=null,s.innerHTML=o,void(o!==``&&m6(i3(s),s.lastChild));if(e.nodes!==null&&(C3(e.nodes.start,e.nodes.end),e.nodes=null),o!==``){var c=s3(r?`svg`:i?`math`:`template`,r?`http://www.w3.org/2000/svg`:i?`http://www.w3.org/1998/Math/MathML`:void 0);c.innerHTML=o;var l=r||i?c:c.content;if(m6(i3(l),l.lastChild),r||i)for(;i3(l);)a.before(i3(l));else a.before(l)}}})}function X6(e,t,n,r,i){var a=t.$$slots?.[n],o=!1;!0===a&&(a=t[n==="default"?`children`:n],o=!0),a===void 0?i!==null&&i(e):a(e,o?()=>r:r)}function Z6(e,t,n){var r=new N6(e);_3(()=>{var e=t()??null;r.ensure(e,e&&(t=>n(t,e)))},jy)}function Q6(e,t,n){m3(()=>{var r=q(()=>t(e,n?.())||{});if(n&&r!=null&&r.update){var i=!1,a={};g3(()=>{var e=n();J(e),i&&Xy(a,e)&&(a=e,r.update(e))}),i=!0}if(r!=null&&r.destroy)return()=>r.destroy()})}function $6(e,t){var n,r=void 0;v3(()=>{r!==(r=t())&&(n&&=(S3(n),null),r&&(n=y3(()=>{m3(()=>r(e))})))})}function eb(e){var t,n,r=``;if(typeof e==`string`||typeof e==`number`)r+=e;else if(typeof e==`object`){if(Array.isArray(e)){var i=e.length;for(t=0;t<i;t++)e[t]&&(n=eb(e[t]))&&(r&&(r+=` `),r+=n)}else for(n in e)e[n]&&(r&&(r+=` `),r+=n)}return r}function tb(e){return typeof e==`object`?function(){for(var e,t,n=0,r=``,i=arguments.length;n<i;n++)(e=arguments[n])&&(t=eb(e))&&(r&&(r+=` `),r+=t);return r}(e):e??``}var nb=[...` 	
\r\f\xA0\v﻿`];function rb(e){var t=arguments.length>1&&arguments[1]!==void 0&&arguments[1]?` !important;`:`;`,n=``;for(var r of Object.keys(e)){var i=e[r];i!=null&&i!==``&&(n+=` `+r+`: `+i+t)}return n}function ib(e){return e[0]!==`-`||e[1]!==`-`?e.toLowerCase():e}function ab(e,t,n,r,i,a){var o=e[Hy];if(o!==n||o===void 0){var s=function(e,t,n){var r=e==null?``:``+e;if(t&&(r=r?r+` `+t:t),n){for(var i of Object.keys(n))if(n[i])r=r?r+` `+i:i;else if(r.length)for(var a=i.length,o=0;(o=r.indexOf(i,o))>=0;){var s=o+a;o!==0&&!nb.includes(r[o-1])||s!==r.length&&!nb.includes(r[s])?o=s:r=(o===0?``:r.substring(0,o))+r.substring(s+1)}}return r===``?null:r}(n,r,a);s==null?e.removeAttribute(`class`):t?e.className=s:e.setAttribute(`class`,s),e[Hy]=n}else if(a&&i!==a)for(var c in a){var l=!!a[c];i!=null&&l===!!i[c]||e.classList.toggle(c,l)}return a}function ob(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=arguments.length>2?arguments[2]:void 0,r=arguments.length>3?arguments[3]:void 0;for(var i in n){var a=n[i];t[i]!==a&&(n[i]==null?e.style.removeProperty(i):e.style.setProperty(i,a,r))}}function sb(e,t,n,r){if(e[Uy]!==t){var i=function(e,t){if(t){var n,r,i=``;if(Array.isArray(t)?(n=t[0],r=t[1]):n=t,e){e=String(e).replaceAll(/\s*\/\*.*?\*\/\s*/g,``).trim();var a=!1,o=0,s=!1,c=[];n&&c.push(...Object.keys(n).map(ib)),r&&c.push(...Object.keys(r).map(ib));for(var l=0,u=-1,d=e.length,f=0;f<d;f++){var p=e[f];if(s?p===`/`&&e[f-1]===`*`&&(s=!1):a?a===p&&(a=!1):p===`/`&&e[f+1]===`*`?s=!0:p===`"`||p===`'`?a=p:p===`(`?o++:p===`)`&&o--,!s&&!1===a&&o===0){if(p===`:`&&u===-1)u=f;else if(p===`;`||f===d-1){if(u!==-1){var m=ib(e.substring(l,u).trim());c.includes(m)||(p!==`;`&&f++,i+=` `+e.substring(l,f).trim()+`;`)}l=f+1,u=-1}}}}return n&&(i+=rb(n)),r&&(i+=rb(r,!0)),(i=i.trim())===``?null:i}return e==null?null:String(e)}(t,r);i==null?e.removeAttribute(`style`):e.style.cssText=i,e[Uy]=t}else r&&(Array.isArray(r)?(ob(e,n?.[0],r[0]),ob(e,n?.[1],r[1],`important`)):ob(e,n,r));return r}function cb(e,t){var n=arguments.length>2&&arguments[2]!==void 0&&arguments[2];if(e.multiple){if(t==null)return;if(!ry(t))return void console.warn(`https://svelte.dev/e/select_multiple_invalid_value`);for(var r of e.options)r.selected=t.includes(ub(r))}else{for(r of e.options)if(n3(ub(r),t))return void(r.selected=!0);n&&t===void 0||(e.selectedIndex=-1)}}function lb(e){var t=new MutationObserver(()=>{cb(e,e.__value)});t.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`value`]}),d3(()=>{t.disconnect()})}function ub(e){return`__value`in e?e.__value:e.value}var db=Symbol(`class`),fb=Symbol(`style`),pb=Symbol(`is custom element`),mb=Symbol(`is html`),hb=qy?`input`:`INPUT`,gb=qy?`option`:`OPTION`,_b=qy?`select`:`SELECT`,vb=qy?`progress`:`PROGRESS`;function yb(e,t){var n=Cb(e);n.value!==(n.value=t??void 0)&&(e.value!==t||t===0&&e.nodeName===vb)&&(e.value=t??``)}function bb(e,t,n,r){var i=Cb(e);i[t]!==(i[t]=n)&&(t===`loading`&&(e[By]=n),n==null?e.removeAttribute(t):typeof n!=`string`&&Tb(e).includes(t)?e[t]=n:e.setAttribute(t,n))}function xb(e,t,n,r){var i=Cb(e),a=i[pb],o=!i[mb],s=t||{},c=e.nodeName===gb;for(var l in t)l in n||(n[l]=null);n.class?n.class=tb(n.class):(r||n[db])&&(n.class=null),n[fb]&&(n.style??=null);var u=Tb(e);if(e.nodeName===hb&&`type`in n&&(`value`in n||`__value`in n)){var d=n.type;(d!==s.type||d===void 0&&e.hasAttribute(`type`))&&(s.type=d,bb(e,`type`,d))}var f,p,m,h,g,_,v=function(l){var d=n[l];if(c&&l===`value`&&d==null)return e.value=e.__value=``,s[l]=d,0;if(l===`class`)return f=e.namespaceURI===`http://www.w3.org/1999/xhtml`,ab(e,f,d,r,t?.[db],n[db]),s[l]=d,s[db]=n[db],0;if(l===`style`)return sb(e,d,t?.[fb],n[fb]),s[l]=d,s[fb]=n[fb],0;if(d===(p=s[l])&&(d!==void 0||!e.hasAttribute(l))||(s[l]=d,(m=l[0]+l[1])===`$$`))return 0;if(m===`on`){var v={},y=`$$`+l,b=l.slice(2);if(h=function(e){return v6.includes(e)}(b),function(e){return e.endsWith(`capture`)&&e!==`gotpointercapture`&&e!==`lostpointercapture`}(b)&&(b=b.slice(0,-7),v.capture=!0),!h&&p){if(d!=null)return 0;e.removeEventListener(b,s[y],v),s[y]=null}if(h)l6(b,e,d),u6([b]);else if(d!=null){function t(e){s[l].call(this,e)}s[y]=c6(b,e,t,v)}}else if(l===`style`)bb(e,l,d);else if(l===`autofocus`)(function(e,t){if(t){var n=document.body;e.autofocus=!0,s2(()=>{document.activeElement===n&&e.focus()})}})(e,!!d);else if(a||l!==`__value`&&(l!==`value`||d==null)){if(l===`selected`&&c)(function(e,t){t?e.hasAttribute(`selected`)||e.setAttribute(`selected`,``):e.removeAttribute(`selected`)})(e,d);else if(g=l,o||(g=function(e){return e=e.toLowerCase(),y6[e]??e}(g)),_=g===`defaultValue`||g===`defaultChecked`,d!=null||a||_)_||u.includes(g)&&(a||typeof d!=`string`)?(e[g]=d,g in i&&(i[g]=ty)):typeof d!=`function`&&bb(e,g,d);else if(i[l]=null,g===`value`||g===`checked`){var x=e,S=t===void 0;if(g===`value`){var C=x.defaultValue;x.removeAttribute(g),x.defaultValue=C,x.value=x.__value=S?C:null}else{var w=x.defaultChecked;x.removeAttribute(g),x.defaultChecked=w,x.checked=!!S&&w}}else e.removeAttribute(l)}else e.value=e.__value=d};for(var y in n)v(y);return s}function Sb(e,t){var n=arguments.length>5?arguments[5]:void 0,r=arguments.length>6&&arguments[6]!==void 0&&arguments[6],i=arguments.length>7&&arguments[7]!==void 0&&arguments[7];U2(arguments.length>4&&arguments[4]!==void 0?arguments[4]:[],arguments.length>2&&arguments[2]!==void 0?arguments[2]:[],arguments.length>3&&arguments[3]!==void 0?arguments[3]:[],a=>{var o=void 0,s={},c=e.nodeName===_b,l=!1;if(v3(()=>{var u=t(...a.map(K)),d=xb(e,o,u,n,r,i);for(var f of(l&&c&&`value`in u&&cb(e,u.value),Object.getOwnPropertySymbols(s)))u[f]||S3(s[f]);for(var p of Object.getOwnPropertySymbols(u)){var m=u[p];p.description!==`@attach`||o&&m===o[p]||(s[p]&&S3(s[p]),s[p]=y3(()=>$6(e,()=>m))),d[p]=m}o=d}),c){var u=e;m3(()=>{cb(u,o.value,!0),lb(u)})}l=!0})}function Cb(e){return e[Vy]??(e[Vy]={[pb]:e.nodeName.includes(`-`),[mb]:e.namespaceURI===ny})}var wb=new Map;function Tb(e){var t,n=e.getAttribute(`is`)||e.nodeName,r=wb.get(n);if(r)return r;wb.set(n,r=[]);for(var i=e,a=Element.prototype;a!==i;){for(var o in t=ly(i))t[o].set&&o!==`innerHTML`&&o!==`textContent`&&o!==`innerText`&&r.push(o);i=fy(i)}return r}function Eb(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:t,r=new WeakSet;y2(e,`input`,function(){var i=Bv(function*(i){var a=i?e.defaultValue:e.value;if(a=Db(e)?Ob(a):a,n(a),e4!==null&&r.add(e4),yield e6(),a!==(a=t())){var o=e.selectionStart,s=e.selectionEnd,c=e.value.length;if(e.value=a??``,s!==null){var l=e.value.length;o===s&&s===c&&l>c?(e.selectionStart=l,e.selectionEnd=l):(e.selectionStart=o,e.selectionEnd=Math.min(s,l))}}});return function(e){return i.apply(this,arguments)}}()),q(t)==null&&e.value&&(n(Db(e)?Ob(e.value):e.value),e4!==null&&r.add(e4)),g3(()=>{var n=t();if(e===document.activeElement){var i=e4;if(r.has(i))return}Db(e)&&n===Ob(e.value)||(e.type!==`date`||n||e.value)&&n!==e.value&&(e.value=n??``)})}function Db(e){var t=e.type;return t===`number`||t===`range`}function Ob(e){return e===``?null:+e}function kb(e,t,n){var r=cy(e,t);r&&r.set&&(e[t]=n,d3(()=>{e[t]=null}))}function Ab(e,t){return e===t||e?.[Ry]===t}function jb(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},t=arguments.length>1?arguments[1]:void 0,n=arguments.length>2?arguments[2]:void 0,r=Qy.r,i=I3;return m3(()=>{var a,o;return g3(()=>{a=o,o=[],q(()=>{Ab(n(...o),e)||(t(e,...o),a&&Ab(n(...a),e)&&t(null,...a))})}),()=>{for(var a=i;a!==r&&a.parent!==null&&a.parent.f&Ay;)a=a.parent;var s=a.teardown;a.teardown=()=>{o&&Ab(n(...o),e)&&t(null,...o),s?.()}}}),e}function Mb(e){return function(){var t=[...arguments];return t[0].stopPropagation(),e?.apply(this,t)}}function Nb(e){return function(){var t=[...arguments];return t[0].preventDefault(),e?.apply(this,t)}}function Pb(){var e=arguments.length>0&&arguments[0]!==void 0&&arguments[0],t=Qy,n=t.l.u;if(n){var r,i=()=>J(t.s);if(e){var a=0,o={},s=K2(()=>{var e=!1,n=t.s;for(var r in n)n[r]!==o[r]&&(o[r]=n[r],e=!0);return e&&a++,a});i=()=>K(s)}n.b.length&&(r=()=>{Fb(t,i),_y(n.b)},c3(),l3(1048584,r)),f3(()=>{var e=q(()=>n.m.map(gy));return()=>{for(var t of e)typeof t==`function`&&t()}}),n.a.length&&f3(()=>{Fb(t,i),_y(n.a)})}}function Fb(e,t){if(e.l.s)for(var n of e.l.s)K(n);t()}function Ib(e){var t=q4(0);return function(){return arguments.length===1?(V(t,K(t)+1),arguments[0]):(K(t),e())}}function Lb(e,t){var n=e.$$events?.[t.type];for(var r of ry(n)?n.slice():n==null?[]:[n])r.call(this,t)}var Rb={get(e,t){if(!e.exclude.includes(t))return K(e.version),t in e.special?e.special[t]():e.props[t]},set(e,t,n){if(!(t in e.special)){var r=I3;try{L3(e.parent_effect),e.special[t]=$({get[t](){return e.props[t]}},t,4)}finally{L3(r)}}return e.special[t](n),Z4(e.version),!0},getOwnPropertyDescriptor(e,t){if(!e.exclude.includes(t))return t in e.props?{enumerable:!0,configurable:!0,value:e.props[t]}:void 0},deleteProperty:(e,t)=>(e.exclude.includes(t)||(e.exclude.push(t),Z4(e.version)),!0),has:(e,t)=>!e.exclude.includes(t)&&t in e.props,ownKeys:e=>Reflect.ownKeys(e.props).filter(t=>!e.exclude.includes(t))};function zb(e,t){return new Proxy({props:e,exclude:t,special:{},version:q4(0),parent_effect:I3},Rb)}var Bb={get(e,t){for(var n=e.props.length;n--;){var r=e.props[n];if(my(r)&&(r=r()),typeof r==`object`&&r&&t in r)return r[t]}},set(e,t,n){for(var r=e.props.length;r--;){var i=e.props[r];my(i)&&(i=i());var a=cy(i,t);if(a&&a.set)return a.set(n),!0}return!1},getOwnPropertyDescriptor(e,t){for(var n=e.props.length;n--;){var r=e.props[n];if(my(r)&&(r=r()),typeof r==`object`&&r&&t in r){var i=cy(r,t);return i&&!i.configurable&&(i.configurable=!0),i}}},has(e,t){if(t===Ry||t===zy)return!1;for(var n of e.props)if(my(n)&&(n=n()),n!=null&&t in n)return!0;return!1},ownKeys(e){var t=[];for(var n of e.props)if(my(n)&&(n=n()),n){for(var r in n)t.includes(r)||t.push(r);for(var i of Object.getOwnPropertySymbols(n))t.includes(i)||t.push(i)}return t}};function Vb(){return new Proxy({props:[...arguments]},Bb)}function $(e,t,n,r){var i,a,o=!ey||!!(2&n),s=!!(8&n),c=!!(16&n),l=r,u=!0,d=void 0,f=()=>c&&o?(d??=K2(r),K(d)):(u&&(u=!1,l=c?q(r):r),l);if(s){var p=Ry in e||zy in e;i=cy(e,t)?.set??(p&&t in e?n=>e[t]=n:void 0)}var m,h=!1;if(s){var g=Vv(function(e){var t=g2;try{return g2=!1,[e(),g2]}finally{g2=t}}(()=>e[t]),2);a=g[0],h=g[1]}else a=e[t];if(a===void 0&&r!==void 0&&(a=f(),i&&(o&&function(){throw Error(`https://svelte.dev/e/props_invalid_value`)}(),i(a))),m=o?()=>{var n=e[t];return n===void 0?f():(u=!0,n)}:()=>{var n=e[t];return n!==void 0&&(l=void 0),n===void 0?l:n},o&&!(4&n))return m;if(i){var _=e.$$legacy;return function(e,t){return arguments.length>0?(o&&t&&!_&&!h||i(t?m():e),e):m()}}var v=!1,y=(1&n?K2:Y2)(()=>(v=!1,m()));s&&K(y);var b=I3;return function(e,t){if(arguments.length>0){var n=t?K(y):o&&s?e3(e):e;return V(y,n),v=!0,l!==void 0&&(l=n),e}return j3&&v||(b.f&Oy)!==0?y.v:K(y)}}function Hb(e){if(!(arguments.length>1&&arguments[1]!==void 0?arguments[1]:function(e){var t=function(e){try{if(typeof window<`u`&&window.localStorage!==void 0)return window.localStorage[e]}catch{}}(`debug`);return t!=null&&t.endsWith(`*`)?e.startsWith(t.slice(0,-1)):e===t}(e)))return Ub;var t=function(e){for(var t=0,n=0;n<e.length;n++)t=(t<<5)-t+e.charCodeAt(n),t|=0;return Wb[Math.abs(t)%Wb.length]}(e);return function(){var n=[...arguments];console.log(`%c${e}`,`color:${t}`,...n)}}function Ub(){}var Wb=[`#0000CC`,`#0099FF`,`#009400`,`#8dd200`,`#CCCC00`,`#CC9933`,`#ae04e7`,`#ff35d7`,`#FF3333`,`#FF6600`,`#FF9933`,`#FFCC33`],Gb=0;function Kb(){return++Gb}function qb(e){return parseInt(e,10)}function Jb(e){return Yb.test(e)}var Yb=/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/;function Xb(e){return typeof e==`object`&&!!e&&(e.constructor===void 0||e.constructor.name===`Object`)}function Zb(e){return typeof e==`object`&&!!e&&(e.constructor===void 0||e.constructor.name===`Object`||e.constructor.name===`Array`)}function Qb(e){return!0===e||!1===e}function $b(e){if(typeof e==`number`)return e>9466848e5&&isFinite(e)&&Math.floor(e)===e&&!isNaN(new Date(e).valueOf());if(typeof e==`bigint`)return $b(Number(e));try{var t=e&&e.valueOf();if(t!==e)return $b(t)}catch{return!1}return!1}function e8(e){(t8||=window.document.createElement(`div`)).style.color=``,t8.style.color=e;var t=t8.style.color;return t===``?void 0:t.replace(/\s+/g,``).toLowerCase()}var t8=void 0;function n8(e){return typeof e==`string`&&e.length<99&&!!e8(e)}function r8(e,t){if(typeof e==`number`||typeof e==`string`||typeof e==`boolean`||e===void 0)return typeof e;if(typeof e==`bigint`)return`number`;if(e===null)return`null`;if(Array.isArray(e))return`array`;if(Xb(e))return`object`;var n=t.stringify(e);return n&&Jb(n)?`number`:n===`true`||n===`false`?`boolean`:n===`null`?`null`:`unknown`}var i8=/^https?:\/\/\S+$/;function a8(e){return typeof e==`string`&&i8.test(e)}function o8(e,t){if(e===``)return``;var n=e.trim();return n===`null`?null:n===`true`||n!==`false`&&(Jb(n)?t.parse(n):e)}function s8(e){return c8.test(e)}var c8=/^-?[0-9]+$/,l8=[];function u8(e,t){if(e.length!==t.length)return!1;for(var n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function d8(e){var t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n={};if(!Array.isArray(e))throw TypeError(`Array expected`);function r(e,i){(!Array.isArray(e)&&!Xb(e)||t&&i.length>0)&&(n[Xn(i)]=!0),Xb(e)&&Object.keys(e).forEach(t=>{r(e[t],i.concat(t))})}for(var i=Math.min(e.length,1e4),a=0;a<i;a++)r(e[a],l8);return Object.keys(n).sort().map(Yn)}function f8(e,t,n){if(!(t<=e))for(var r=e;r<t;r++)n(r)}function p8(e,t){return e.length>t?e.slice(0,t):e}function m8(e){return R({},e)}function h8(e){return Object.values(e)}function g8(e,t,n,r){var i=e.slice(0),a=i.splice(t,n);return i.splice.apply(i,[t+r,0,...a]),i}function _8(e,t,n){return e.slice(0,t).concat(n).concat(e.slice(t))}function v8(e,t){try{return t.parse(e)}catch{return t.parse(li(e))}}function y8(e,t){try{return v8(e,t)}catch{return}}function b8(e,t){e=e.replace(S8,``);try{return t(e)}catch{}try{return t(`{`+e+`}`)}catch{}try{return t(`[`+e+`]`)}catch{}throw Error(`Failed to parse partial JSON`)}function x8(e){e=e.replace(S8,``);try{return li(e)}catch{}try{var t=li(`[`+e+`]`);return t.substring(1,t.length-1)}catch{}try{var n=li(`{`+e+`}`);return n.substring(1,n.length-1)}catch{}throw Error(`Failed to repair partial JSON`)}var S8=/,\s*$/;function C8(e,t){var n=N8.exec(t);if(n){var r=qb(n[2]),i=function(e,t){for(var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:e.length,i=0,a=n;a<r;a++)e.charAt(a)===t&&i++;return i}(e,`
`,0,r),a=r-e.lastIndexOf(`
`,r)-1;return{position:r,line:i,column:a,message:t.replace(N8,()=>`line ${i+1} column ${a+1}`)}}var o=P8.exec(t),s=o?qb(o[1]):void 0,c=s===void 0?void 0:s-1,l=F8.exec(t),u=l?qb(l[1]):void 0,d=u===void 0?void 0:u-1;return{position:c!==void 0&&d!==void 0?function(e,t,n){for(var r=e.indexOf(`
`),i=1;i<t&&r!==-1;)r=e.indexOf(`
`,r+1),i++;return r===-1?void 0:r+n+1}(e,c,d):void 0,line:c,column:d,message:t.replace(/^JSON.parse: /,``).replace(/ of the JSON data$/,``)}}function w8(e,t){try{var n=di.parse(e),r=Xn(t),i=n.pointers[r];if(i)return{path:t,line:i.key?i.key.line:i.value?i.value.line:0,column:i.key?i.key.column:i.value?i.value.column:0,from:i.key?i.key.pos:i.value?i.value.pos:0,to:i.keyEnd?i.keyEnd.pos:i.valueEnd?i.valueEnd.pos:0}}catch(e){console.error(e)}return{path:t,line:0,column:0,from:0,to:0}}function T8(e){return Xb(e)?e.json===void 0?e.text===void 0?`Content must contain either a property "json" or a property "text"`:typeof e.text==`string`?void 0:`Content "text" property must be a string containing a JSON document. Did you mean to use the "json" property instead?`:e.text===void 0?void 0:`Content must contain either a property "json" or a property "text" but not both`:`Content must be an object`}function E8(e){return Xb(e)&&typeof e.text==`string`}function D8(e){return Xb(e)&&e.json!==void 0}function O8(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:void 0,n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:JSON;return E8(e)?e:{text:n.stringify(e.json,null,t)}}function k8(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:JSON;return D8(e)?e:{json:t.parse(e.text)}}function A8(e,t,n){return O8(e,t,n).text}function j8(e,t){return M8(e,t)>t}function M8(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1/0;if(E8(e))return e.text.length;var n=e.json,r=0;return function e(n){if(Array.isArray(n)){if((r+=n.length-1+2)>t)return;for(var i=0;i<n.length;i++)if(e(n[i]),r>t)return}else if(Xb(n)){var a=Object.keys(n);r+=2+a.length+(a.length-1);for(var o=0;o<a.length;o++){var s=a[o],c=n[s];r+=s.length+2,e(c)}}else r+=typeof n==`string`?n.length+2:String(n).length}(n),r}var N8=/(position|char) (\d+)/,P8=/line (\d+)/,F8=/column (\d+)/;function I8(e,t){return e.parse===t.parse&&e.stringify===t.stringify}function L8(e){var t=e.substring(0,999).trim();return!t.includes(`
`)&&G8.test(t)}var R8,z8,B8,V8,H8,U8,W8,G8=/[,:]\S/;function K8(e){var t=e.escapeControlCharacters,n=e.escapeUnicodeCharacters;return t?n?q8:J8:n?Y8:X8}(function(e){e.text=`text`,e.tree=`tree`,e.table=`table`})(R8||={}),function(e){e.after=`after`,e.inside=`inside`,e.key=`key`,e.value=`value`,e.multi=`multi`,e.text=`text`}(z8||={}),function(e){e.after=`after`,e.key=`key`,e.value=`value`,e.inside=`inside`}(B8||={}),function(e){e.info=`info`,e.warning=`warning`,e.error=`error`}(V8||={}),function(e){e.key=`key`,e.value=`value`}(H8||={}),function(e){e.asc=`asc`,e.desc=`desc`}(U8||={}),function(e){e.no=`no`,e.self=`self`,e.nextInside=`nextInside`}(W8||={});var q8={escapeValue:e=>Z8(tx(String(e))),unescapeValue:e=>nx(Q8(e))},J8={escapeValue:e=>tx(String(e)),unescapeValue:e=>nx(e)},Y8={escapeValue:e=>Z8(String(e)),unescapeValue:e=>Q8(e)},X8={escapeValue:e=>String(e),unescapeValue:e=>e};function Z8(e){return e.replace(/[^\x20-\x7F]/g,e=>e===`\b`||e===`\f`||e===`
`||e===`\r`||e===`	`?e:`\\u`+(`000`+e.codePointAt(0)?.toString(16)).slice(-4))}function Q8(e){return e.replace(/\\u[a-fA-F0-9]{4}/g,e=>{try{var t=JSON.parse(`"`+e+`"`);return $8[t]||t}catch{return e}})}var $8={'"':`\\"`,"\\":`\\\\`,"\b":`\\b`,"\f":`\\f`,"\n":`\\n`,"\r":`\\r`,"	":`\\t`},ex={'\\"':`"`,"\\\\":`\\`,"\\/":`/`,"\\b":`\b`,"\\f":`\f`,"\\n":`
`,"\\r":`\r`,"\\t":`	`};function tx(e){return e.replace(/["\b\f\n\r\t\\]/g,e=>$8[e]||e)}function nx(e){return e.replace(/\\["bfnrt\\]/g,e=>ex[e]||e)}function rx(e){return typeof e==`string`?e.endsWith(`
`)?e+`
`:e:String(e)}function ix(e,t){return ox(e,e=>e.nodeName.toUpperCase()===t.toUpperCase())}function ax(e,t,n){return ox(e,e=>function(e,t,n){return typeof e.getAttribute==`function`&&e.getAttribute(t)===n}(e,t,n))}function ox(e,t){return!!sx(e,t)}function sx(e,t){for(var n=e;n&&!t(n);)n=n.parentNode;return n}function cx(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)??void 0}function lx(e){var t=cx(e)?.document.activeElement;return!!t&&ox(t,t=>t===e)}function ux(e,t){return sx(e,e=>e.nodeName===t)}function dx(e){return ax(e,`data-type`,`selectable-key`)?z8.key:ax(e,`data-type`,`selectable-value`)?z8.value:ax(e,`data-type`,`insert-selection-area-inside`)?z8.inside:ax(e,`data-type`,`insert-selection-area-after`)?z8.after:z8.multi}function fx(e){return encodeURIComponent(Xn(e))}function px(e){var t=sx(e,e=>!(e==null||!e.hasAttribute)&&e.hasAttribute(`data-path`))?.getAttribute(`data-path`)??void 0;return t?Yn(decodeURIComponent(t)):void 0}function mx(e){var t=e.allElements,n=e.currentElement,r=e.direction,i=e.hasPrio,a=i===void 0?()=>!0:i,o=e.margin,s=o===void 0?10:o,c=Ou(t.filter(function(e){var t=e.getBoundingClientRect();return t.width>0&&t.height>0}),u),l=u(n);function u(e){var t=e.getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2,rect:t,element:e}}function d(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,r=e.x-t.x,i=(e.y-t.y)*n;return Math.sqrt(r*r+i*i)}var f=e=>d(e,l);if(r===`Left`||r===`Right`){var p=r===`Left`?c.filter(e=>{return t=l,e.rect.left+s<t.rect.left;var t}):c.filter(e=>{return t=l,e.rect.right>t.rect.right+s;var t});return(op(p.filter(e=>{return t=e,n=l,Math.abs(t.y-n.y)<s;var t,n}),f)||op(p,e=>d(e,l,10)))?.element}if(r===`Up`||r===`Down`){var m=r===`Up`?c.filter(e=>{return t=l,e.y+s<t.y;var t}):c.filter(e=>{return t=l,e.y>t.y+s;var t});return(op(m.filter(e=>a(e.element)),f)||op(m,f))?.element}}function hx(){var e,t,n;return typeof navigator<`u`&&(e=((t=navigator)==null||(t=t.platform)==null?void 0:t.toUpperCase().includes(`MAC`))??((n=navigator)==null||(n=n.userAgentData)==null||(n=n.platform)==null?void 0:n.toUpperCase().includes(`MAC`)))!=null&&e}function gx(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:`+`,n=[];_x(e,arguments.length>2&&arguments[2]!==void 0?arguments[2]:hx)&&n.push(`Ctrl`),e.altKey&&n.push(`Alt`),e.shiftKey&&n.push(`Shift`);var r=e.key.length===1?e.key.toUpperCase():e.key;return r in vx||n.push(r),n.join(t)}function _x(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:hx;return e.ctrlKey||e.metaKey&&t()}var vx={Ctrl:!0,Command:!0,Control:!0,Alt:!0,Option:!0,Shift:!0};function yx(e,t){t===void 0&&(t={});var n=t.insertAt;if(e&&typeof document<`u`){var r=document.head||document.getElementsByTagName(`head`)[0],i=document.createElement(`style`);i.type=`text/css`,n===`top`&&r.firstChild?r.insertBefore(i,r.firstChild):r.appendChild(i),i.styleSheet?i.styleSheet.cssText=e:i.appendChild(document.createTextNode(e))}}yx(`.jse-absolute-popup.svelte-enkkpn {
  position: relative;
  left: 0;
  top: 0;
  width: 0;
  height: 0;
  z-index: 1001;
}
.jse-absolute-popup.svelte-enkkpn .jse-hidden-input:where(.svelte-enkkpn) {
  position: fixed;
  left: 0;
  top: 0;
  width: 0;
  height: 0;
  padding: 0;
  margin: 0;
  border: none;
  outline: none;
  overflow: hidden;
}
.jse-absolute-popup.svelte-enkkpn .jse-absolute-popup-content:where(.svelte-enkkpn) {
  position: absolute;
}`);var bx=X(`<div class="jse-absolute-popup-content svelte-enkkpn"><input type="text" readonly="" tabindex="-1" class="jse-hidden-input svelte-enkkpn"/> <!></div>`),xx=X(`<div role="none" class="jse-absolute-popup svelte-enkkpn"><!></div>`);function Sx(e,t){t2(t,!1);var n=$(t,`popup`,8),r=$(t,`closeAbsolutePopup`,8),i=B(),a=B();function o(e){n().options&&n().options.closeOnOuterClick&&!ox(e.target,e=>e===K(i))&&r()(n().id)}function s(e){gx(e)===`Escape`&&(e.preventDefault(),e.stopPropagation(),r()(n().id))}P6(function(){K(a)&&K(a).focus({preventScroll:!0})}),Pb();var c=xx();Y(`mousedown`,B4,function(e){o(e)},!0),Y(`keydown`,B4,s,!0),Y(`wheel`,B4,function(e){o(e)},!0);var l=H(c),u=e=>{var t=bx(),r=H(t);jb(r,e=>V(a,e),()=>K(a)),Z6(U(r,2),()=>n().component,(e,t)=>{t(e,Vb(()=>n().props))}),G(e=>sb(t,e),[()=>(K(i),J(n()),q(()=>function(e,t){var n=e.getBoundingClientRect(),r=function(){if(t.anchor){var e=t.anchor,n=t.width,r=n===void 0?0:n,i=t.height,a=i===void 0?0:i,o=t.offsetTop,s=o===void 0?0:o,c=t.offsetLeft,l=c===void 0?0:c,u=t.position,d=e.getBoundingClientRect(),f=d.left,p=d.top,m=d.bottom,h=d.right,g=u===`top`||p+a>window.innerHeight&&p>a,_=u===`left`||f+r>window.innerWidth&&f>r;return{left:_?h-l:f+l,top:g?p-s:m+s,positionAbove:g,positionLeft:_}}if(typeof t.left==`number`&&typeof t.top==`number`){var v=t.left,y=t.top,b=t.width,x=b===void 0?0:b,S=t.height,C=S===void 0?0:S;return{left:v,top:y,positionAbove:y+C>window.innerHeight&&y>C,positionLeft:v+x>window.innerWidth&&v>x}}throw Error(`Invalid config: pass either "left" and "top", or pass "anchor"`)}(),i=r.left,a=r.top,o=r.positionAbove,s=r.positionLeft;return(o?`bottom: ${n.top-a}px;`:`top: ${a-n.top}px;`)+(s?`right: ${n.left-i}px;`:`left: ${i-n.left}px;`)}(K(i),n().options)))]),Z(e,t)};Q(l,e=>{K(i)&&e(u)}),jb(c,e=>V(i,e),()=>K(i)),Y(`mousedown`,c,function(e){e.stopPropagation()}),Y(`keydown`,c,s),Z(e,c),n2()}var Cx=X(`<!> <!>`,1);function wx(e,t){t2(t,!1);var n=Hb(`jsoneditor:AbsolutePopup`),r=B([],!0);function i(e){var t=K(r).findIndex(t=>t.id===e);if(t!==-1){var n=K(r)[t];n.options.onClose&&n.options.onClose(),V(r,K(r).filter(t=>t.id!==e))}}(function(e,t){i2().set(e,t)})(`absolute-popup`,{openAbsolutePopup:function(e,t,i){n(`open...`,t,i);var a={id:Kb(),component:e,props:t||{},options:i||{}};return V(r,[...K(r),a]),a.id},closeAbsolutePopup:i}),W(()=>K(r),()=>{n(`popups`,K(r))}),h3(),Pb(!0);var a=Cx(),o=o3(a);W6(o,1,()=>K(r),H6,(e,t)=>{Sx(e,{get popup(){return K(t)},closeAbsolutePopup:i})}),X6(U(o,2),t,`default`,{},null),Z(e,a),n2()}function Tx(e,t){for(var n=new Set(t),r=e.replace(/ \(copy( \d+)?\)$/,``),i=e,a=1;n.has(i);)i=`${r} (${`copy`+(a>1?` `+a:``)})`,a++;return i}function Ex(e,t){var n=t-3;return e.length>t?e.substring(0,n)+`...`:e}function Dx(e){if(e===``)return``;var t=e.toLowerCase();if(t===`null`)return null;if(t===`true`)return!0;if(t===`false`)return!1;if(t!==`undefined`){var n=Number(e);return isNaN(n)||isNaN(parseFloat(e))?e:n}}var Ox={id:`jsonquery`,name:`JSONQuery`,description:`
<p>
  Enter a <a href="https://jsonquerylang.org" target="_blank" 
  rel="noopener noreferrer">JSON Query</a> function to filter, sort, or transform the data.
  You can use functions like <code>get</code>, <code>filter</code>,
  <code>sort</code>, <code>pick</code>, <code>groupBy</code>, <code>uniq</code>, etcetera. 
  Example query: <code>filter(.age >= 18)</code>
</p>
`,createQuery:function(e,t){var n=t.filter,r=t.sort,i=t.projection,a=[];n&&n.path&&n.relation&&n.value&&a.push([`filter`,[(o=n.relation,Q1(`1 ${o} 1`)[0]),kx(n.path),Dx(n.value)]]);var o;return r&&r.path&&r.direction&&a.push([`sort`,kx(r.path),r.direction===`desc`?`desc`:`asc`]),i&&i.paths&&(i.paths.length>1?a.push([`pick`,...i.paths.map(kx)]):a.push([`map`,kx(i.paths[0])])),t0([`pipe`,...a])},executeQuery:function(e,t,n){var r=I8(n,JSON)?e:function(e){var t=n.stringify(e);return t===void 0?void 0:JSON.parse(t)}(e);return t.trim()===``?r:n0(r,t)}};function kx(e){return[`get`,...e]}var Ax=h6(`<g></g>`);function jx(e,t){t2(t,!1);var n=870711,r=B(``),i=$(t,`data`,8);function a(e){if(!e||!e.raw)return``;var t=e.raw,r={};return t=t.replace(/\s(?:xml:)?id=["']?([^"')\s]+)/g,(e,t)=>{var i=`fa-${(n+=1).toString(16)}`;return r[t]=i,` id="${i}"`}),t=t.replace(/#(?:([^'")\s]+)|xpointer\(id\((['"]?)([^')]+)\2\)\))/g,(e,t,n,i)=>{var a=t||i;return a&&r[a]?`#${r[a]}`:e}),t}W(()=>J(i()),()=>{V(r,a(i()))}),h3();var o=Ax();Y6(o,()=>K(r),!0),Z(e,o),n2()}yx(`
  .fa-icon.svelte-v67cny {
    display: inline-block;
    fill: currentColor;
  }
  .fa-flip-horizontal.svelte-v67cny {
    transform: scale(-1, 1);
  }
  .fa-flip-vertical.svelte-v67cny {
    transform: scale(1, -1);
  }
  .fa-spin.svelte-v67cny {
    animation: svelte-v67cny-fa-spin 1s 0s infinite linear;
  }
  .fa-inverse.svelte-v67cny {
    color: #fff;
  }
  .fa-pulse.svelte-v67cny {
    animation: svelte-v67cny-fa-spin 1s infinite steps(8);
  }
  @keyframes svelte-v67cny-fa-spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`);var Mx=h6(`<svg><!></svg>`),Nx=h6(`<path></path>`),Px=h6(`<polygon></polygon>`),Fx=h6(`<!><!><!>`,1);function Ix(e,t){var n=zb(zb(t,[`children`,`$$slots`,`$$events`,`$$legacy`]),[`class`,`data`,`scale`,`spin`,`inverse`,`pulse`,`flip`,`label`,`style`]);t2(t,!1);var r=$(t,`class`,8,``),i=$(t,`data`,8),a=B(),o=$(t,`scale`,8,1),s=$(t,`spin`,8,!1),c=$(t,`inverse`,8,!1),l=$(t,`pulse`,8,!1),u=$(t,`flip`,8,void 0),d=$(t,`label`,8,``),f=$(t,`style`,8,``),p=B(10),m=B(10),h=B(),g=B();function _(){var e=1;return o()!==void 0&&(e=Number(o())),isNaN(e)||e<=0?(console.warn(`Invalid prop: prop "scale" should be a number over 0.`),1):+e}function v(){return K(a)?Math.max(K(a).width,K(a).height)/16:1}W(()=>(J(i()),J(f()),J(o())),()=>{V(a,function(e){var t;if(e){if(!(`definition`in e)){if(`iconName`in e&&`icon`in e){e.iconName;var n=Vv(e.icon,5),r=n[0],i=n[1],a=n[4];t={width:r,height:i,paths:(Array.isArray(a)?a:[a]).map(e=>({d:e}))}}else t=e[Object.keys(e)[0]];return t}console.error("`import faIconName from '@fortawesome/package-name/faIconName` not supported - Please use `import { faIconName } from '@fortawesome/package-name/faIconName'` instead")}}(i())),f(),o(),V(p,K(a)?K(a).width/v()*_():0),V(m,K(a)?K(a).height/v()*_():0),V(h,function(){var e=``;f()!==null&&(e+=f());var t=_();return t===1?e.length===0?``:e:(e===``||e.endsWith(`;`)||(e+=`; `),`${e}font-size: ${t}em`)}()),V(g,K(a)?`0 0 ${K(a).width} ${K(a).height}`:`0 0 ${K(p)} ${K(m)}`)}),h3(),Pb(),function(e,t){var n=zb(zb(t,[`children`,`$$slots`,`$$events`,`$$legacy`]),[`class`,`width`,`height`,`box`,`spin`,`inverse`,`pulse`,`flip`,`style`,`label`]),r=$(t,`class`,8,``),i=$(t,`width`,8),a=$(t,`height`,8),o=$(t,`box`,8,`0 0 0 0`),s=$(t,`spin`,8,!1),c=$(t,`inverse`,8,!1),l=$(t,`pulse`,8,!1),u=$(t,`flip`,8,`none`),d=$(t,`style`,8,``),f=$(t,`label`,8,``),p=Mx();Sb(p,()=>R(R({version:`1.1`,class:`fa-icon ${r()??``}`,width:i(),height:a(),"aria-label":f(),role:f()?`img`:`presentation`,viewBox:o(),style:d()},n),{},{[db]:{"fa-spin":s(),"fa-pulse":l(),"fa-inverse":c(),"fa-flip-horizontal":u()===`horizontal`,"fa-flip-vertical":u()===`vertical`}}),void 0,void 0,void 0,`svelte-v67cny`),X6(H(p),t,`default`,{},null),Z(e,p)}(e,Vb({get label(){return d()},get width(){return K(p)},get height(){return K(m)},get box(){return K(g)},get style(){return K(h)},get spin(){return s()},get flip(){return u()},get inverse(){return c()},get pulse(){return l()},get class(){return r()}},()=>n,{children:(e,n)=>{var r=_6();X6(o3(r),t,`default`,{},e=>{var t=Fx(),n=o3(t);W6(n,1,()=>(K(a),q(()=>K(a)?.paths||[])),H6,(e,t)=>{var n=Nx();Sb(n,()=>R({},K(t))),Z(e,n)});var r=U(n);W6(r,1,()=>(K(a),q(()=>K(a)?.polygons||[])),H6,(e,t)=>{var n=Px();Sb(n,()=>R({},K(t))),Z(e,n)});var i=U(r),o=e=>{jx(e,{get data(){return K(a)},set data(e){V(a,e)},$$legacy:!0})};Q(i,e=>{K(a),q(()=>K(a)?.raw)&&e(o)}),Z(e,t)}),Z(e,r)},$$slots:{default:!0}})),n2()}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-boolean-toggle.svelte-eli4ob {
  padding: 0;
  margin: 1px 0 0;
  vertical-align: top;
  display: inline-flex;
  color: var(--jse-value-color-boolean, #ff8c00);
}

.jse-boolean-toggle.svelte-eli4ob:not(.jse-readonly) {
  cursor: pointer;
}`);var Lx=X(`<div role="checkbox" tabindex="-1"><!></div>`);function Rx(e,t){t2(t,!1);var n=$(t,`path`,9),r=$(t,`value`,9),i=$(t,`readOnly`,9),a=$(t,`onPatch`,9),o=$(t,`focus`,9);Pb(!0);var s,c=Lx(),l=H(c),u=Y2(()=>!0===r()?i0:o0);Ix(l,{get data(){return K(u)}}),G(()=>{bb(c,`aria-checked`,!0===r()),s=ab(c,1,`jse-boolean-toggle svelte-eli4ob`,null,s,{"jse-readonly":i()}),bb(c,`title`,i()?`Boolean value ${r()}`:`Click to toggle this boolean value`)}),Y(`mousedown`,c,function(e){e.stopPropagation(),i()||(a()([{op:`replace`,path:Xn(n()),value:!r()}]),o()())}),Z(e,c),n2()}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-color-picker-popup.svelte-v77py2 .picker_wrapper.popup,
.jse-color-picker-popup.svelte-v77py2 .picker_wrapper.popup .picker_arrow::before,
.jse-color-picker-popup.svelte-v77py2 .picker_wrapper.popup .picker_arrow::after {
  background: var(--jse-color-picker-background, var(--jse-panel-background, #ebebeb));
  line-height: normal;
}
.jse-color-picker-popup.svelte-v77py2 .picker_slider,
.jse-color-picker-popup.svelte-v77py2 .picker_sl,
.jse-color-picker-popup.svelte-v77py2 .picker_editor input,
.jse-color-picker-popup.svelte-v77py2 .picker_sample,
.jse-color-picker-popup.svelte-v77py2 .picker_done button {
  box-shadow: var(--jse-color-picker-border-box-shadow, #cbcbcb 0 0 0 1px);
}
.jse-color-picker-popup.svelte-v77py2 .picker_editor input {
  background: var(--jse-background-color, #fff);
  color: var(--jse-text-color, #4d4d4d);
}
.jse-color-picker-popup.svelte-v77py2 .picker_done button {
  background: var(--jse-button-background, #e0e0e0);
  color: var(--jse-button-color, var(--jse-text-color, #4d4d4d));
}
.jse-color-picker-popup.svelte-v77py2 .picker_done button:hover {
  background: var(--jse-button-background-highlight, #e7e7e7);
}`);var zx=X(`<div class="jse-color-picker-popup svelte-v77py2"></div>`);function Bx(e,t){t2(t,!1);var n=$(t,`color`,8),r=$(t,`onChange`,8),i=$(t,`showOnTop`,8),a=B(),o=()=>{};P6(Bv(function*(){var e=new((yield c(()=>import(`./vanilla-picker-D-D337sn.js`),[]))?.default)({parent:K(a),color:n(),popup:i()?`top`:`bottom`,onDone(e){var t=e.rgba[3]===1?e.hex.substring(0,7):e.hex;r()(t)}});e.show(),o=()=>{e.destroy()}})),F6(()=>{o()}),Pb();var s=zx();jb(s,e=>V(a,e),()=>K(a)),Z(e,s),n2()}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-color-picker-button.svelte-13mgyo6 {
  font-size: var(--jse-font-size-mono, 14px);
  width: var(--jse-color-picker-button-size, 1em);
  height: var(--jse-color-picker-button-size, 1em);
  box-sizing: border-box;
  padding: 0;
  margin: 2px 0 0 calc(0.5 * var(--jse-padding, 10px));
  display: inline-flex;
  vertical-align: top;
  border: 1px solid var(--jse-text-color, #4d4d4d);
  border-radius: 2px;
  background: inherit;
  outline: none;
}

.jse-color-picker-button.svelte-13mgyo6:not(.jse-readonly) {
  cursor: pointer;
}`);var Vx=X(`<button type="button"></button>`);function Hx(e,t){t2(t,!1);var n=B(void 0,!0),r=B(void 0,!0),i=e2(`absolute-popup`).openAbsolutePopup,a=$(t,`path`,9),o=$(t,`value`,9),s=$(t,`readOnly`,9),c=$(t,`onPatch`,9),l=$(t,`focus`,9);function u(e){c()([{op:`replace`,path:Xn(a()),value:e}]),d()}function d(){l()()}W(()=>J(o()),()=>{V(n,e8(o()))}),W(()=>(J(s()),J(o())),()=>{V(r,s()?`Color ${o()}`:`Click to open a color picker`)}),h3(),Pb(!0);var f,p=Vx();G(()=>{f=ab(p,1,`jse-color-picker-button svelte-13mgyo6`,null,f,{"jse-readonly":s()}),sb(p,`background: ${K(n)??``}`),bb(p,`title`,K(r)),bb(p,`aria-label`,K(r))}),Y(`click`,p,function(e){if(!s()){var t=e.target,n=t.getBoundingClientRect().top,r=(cx(t)?.innerHeight??0)-n<300&&n>300;i(Bx,{color:o(),onChange:u,showOnTop:r},{anchor:t,closeOnOuterClick:!0,onClose:d,offsetTop:18,offsetLeft:-8,height:300})}}),Z(e,p),n2()}var Ux=1e3,Wx=100,Gx=100,Kx=2e4,qx=[{start:0,end:Wx}],Jx=1048576,Yx=1048576,Xx=`Insert or paste contents, enter [ insert a new array, enter { to insert a new object, or start typing to insert a new value`,Zx=`Open context menu (Click here, right click on the selection, or use the context menu button or Ctrl+Q)`,Qx=`hover-insert-inside`,$x=`hover-insert-after`,e5=`hover-collection`,t5=`valid`,n5=`repairable`,r5=336,i5=260,a5=100,o5={[U8.asc]:`ascending`,[U8.desc]:`descending`};function s5(e){for(var t=Ih(e,e=>e.start),n=[t[0]],r=0;r<t.length;r++){var i=n.length-1,a=n[i],o=t[r];o.start<=a.end?n[i]={start:Math.min(a.start,o.start),end:Math.max(a.end,o.end)}:n.push(o)}return n}function c5(e){return l5(e)+Wx}function l5(e){return Math.floor(e/Wx)*Wx}function u5(e){return!!e&&(e.type===`space`||!0===e.space)}function d5(e){return!!e&&(e.type===`separator`||!0===e.separator)}function f5(e){return!!e&&e.type===`label`&&typeof e.text==`string`}function p5(e){return!!e&&typeof e.onClick==`function`}function m5(e){return!!e&&e.type===`dropdown-button`&&p5(e.main)&&Array.isArray(e.items)}function h5(e){return!!e&&e.type===`row`&&Array.isArray(e.items)}function g5(e){return!!e&&e.type===`column`&&Array.isArray(e.items)}function _5(e){return Xb(e)&&Xb(e.parseError)}function v5(e){return Xb(e)&&Array.isArray(e.validationErrors)}function y5(e){return Xb(e)&&Array.isArray(e.path)&&typeof e.message==`string`&&`severity`in e}function b5(e){return Xb(e)&&y5(e)&&typeof e.isChildError==`boolean`}function x5(e){return Xb(e)&&typeof e.action==`function`&&Xb(e.props)}function S5(e){return e!==void 0&&e.type===`object`}function C5(e){return e!==void 0&&e.type===`array`}function w5(e){return e!==void 0&&e.type===`value`}function T5(e){return S5(e)||C5(e)}function E5(e){return e!==void 0&&Array.isArray(e.searchResults)}function D5(e){return!!e&&e.type===`tree`}function O5(e){return!!e&&e.type===`text`}function k5(e){return!!e&&e.type===`mode`}function A5(e){var t=e.json,n=e.expand,r=function(e){var t=e.json,n=e.factory;return Array.isArray(t)?n.createArrayDocumentState():Xb(t)?n.createObjectDocumentState():t===void 0?void 0:n.createValueDocumentState()}({json:t,factory:N5});return n&&r?z5(t,r,[],n):r}function j5(){return{type:`array`,expanded:(arguments.length>0&&arguments[0]!==void 0?arguments[0]:{expanded:!1}).expanded,visibleSections:qx,items:[]}}function M5(){return{type:`object`,expanded:(arguments.length>0&&arguments[0]!==void 0?arguments[0]:{expanded:!1}).expanded,properties:{}}}var N5={createObjectDocumentState:M5,createArrayDocumentState:j5,createValueDocumentState:function(){return{type:`value`}}};function P5(e,t,n,r){var i=r.createObjectDocumentState,a=r.createArrayDocumentState,o=r.createValueDocumentState;return function e(t,n,r){if(Array.isArray(t)){var s=C5(n)?n:a();if(r.length===0)return s;var c=qb(r[0]),l=e(t[c],s.items[c],r.slice(1));return Un(s,[`items`,r[0]],l)}if(Xb(t)){var u=S5(n)?n:i();if(r.length===0)return u;var d=r[0],f=e(t[d],u.properties[d],r.slice(1));return Un(u,[`properties`,d],f)}return w5(n)?n:o()}(e,t,n)}function F5(e,t){return I5(e,t,arguments.length>2&&arguments[2]!==void 0?arguments[2]:[],(e,t)=>{if(e!==void 0&&t!==void 0)return Array.isArray(e)?C5(t)?t:j5({expanded:!!T5(t)&&t.expanded}):Xb(e)?S5(t)?t:M5({expanded:!!T5(t)&&t.expanded}):w5(t)?t:void 0},()=>!0)}function I5(e,t,n,r,i){var a=r(e,t,n);if(Array.isArray(e)&&C5(a)&&i(a)){var o=[];return L5(e,a.visibleSections,t=>{var s=n.concat(String(t)),c=I5(e[t],a.items[t],s,r,i);c!==void 0&&(o[t]=c)}),u8(o,a.items)?a:R(R({},a),{},{items:o})}if(Xb(e)&&S5(a)&&i(a)){var s={};return Object.keys(e).forEach(t=>{var o=n.concat(t),c=I5(e[t],a.properties[t],o,r,i);c!==void 0&&(s[t]=c)}),u8(Object.values(s),Object.values(a.properties))?a:R(R({},a),{},{properties:s})}return a}function L5(e,t,n){t.forEach(t=>{var r=t.start,i=t.end;f8(r,Math.min(e.length,i),n)})}function R5(e,t){for(var n=e,r=[],i=0;i<t.length;){if(Array.isArray(n)){var a=t[i];r.push(`items`,a),n=n[qb(a)]}else{if(!Xb(n))throw Error(`Cannot convert path: Object or Array expected at index ${i}`);var o=t[i];r.push(`properties`,o),n=n[o]}i++}return r}function z5(e,t,n,r){for(var i=t,a=function(t){var r=n.slice(0,t);i=q5(e,i,r,(e,r)=>{var i=T5(r)&&!r.expanded?R(R({},r),{},{expanded:!0}):r;return C5(i)?function(e,t){if(function(e,t){return e.some(e=>t>=e.start&&t<e.end)}(e.visibleSections,t))return e;var n=l5(t),r={start:n,end:c5(n)};return R(R({},e),{},{visibleSections:s5(e.visibleSections.concat(r))})}(i,qb(n[t])):i})},o=0;o<n.length;o++)a(o);return q5(e,i,n,(e,t)=>function(e,t,n,r){return I5(e,t,n,(e,t,n)=>Array.isArray(e)&&r(n)?C5(t)?t.expanded?t:R(R({},t),{},{expanded:!0}):j5({expanded:!0}):Xb(e)&&r(n)?S5(t)?t.expanded?t:R(R({},t),{},{expanded:!0}):M5({expanded:!0}):t,e=>T5(e)&&e.expanded)}(e,t,[],r))}function B5(e,t,n,r){return q5(e,t,n,(e,t)=>r?function(e,t,n){return I5(e,t,n,(e,t)=>V5(t),()=>!0)}(e,t,n):V5(t))}function V5(e){return C5(e)&&e.expanded?R(R({},e),{},{expanded:!1,visibleSections:qx}):S5(e)&&e.expanded?R(R({},e),{},{expanded:!1}):e}function H5(e,t,n){var r={json:e,documentState:t},i=n.reduce((e,t)=>({json:$n(e.json,[t]),documentState:U5(e.json,e.documentState,t)}),r);return{json:i.json,documentState:F5(i.json,i.documentState)}}function U5(e,t,n){if(An(n))return J5(e,t,n,void 0);if(jn(n))return Y5(e,t,n);if(Mn(n)){var r=lr(e,n.path),i=Z5(e,t,r);return i?K5(e,t,r,{type:`value`,enforceString:i}):t}return Nn(n)||Pn(n)?function(e,t,n){if(Pn(n)&&n.from===n.path)return t;var r=t,i=lr(e,n.from),a=W5(e,r,i);return Pn(n)&&(r=Y5(e,r,{path:n.from})),r=J5(e,r,{path:n.path},a),r}(e,t,n):t}function W5(e,t,n){try{return I(t,R5(e,n))}catch{return}}function G5(e,t,n,r,i){return Gn(P5(e,t,n,i),R5(e,n),t=>r(I(e,n),t))}function K5(e,t,n,r){return function(e,t,n,r,i){return Un(P5(e,t,n,i),R5(e,n),r)}(e,t,n,r,N5)}function q5(e,t,n,r){return G5(e,t,n,r,N5)}function J5(e,t,n,r){var i=lr(e,n.path),a=t;return a=q5(e,a,Sd(i),(e,t)=>{if(!C5(t))return t;var n=qb(kl(i)),a=t.items,o=t.visibleSections;return R(R({},t),{},{items:n<a.length?_8(a,n,r===void 0?[,]:[r]):a,visibleSections:X5(o,n,1)})}),K5(e,a,i,r)}function Y5(e,t,n){var r=lr(e,n.path),i=Sd(r),a=I(e,i);return Array.isArray(a)?q5(e,t,i,(e,t)=>{if(!C5(t))return t;var n=qb(kl(r)),i=t.items,a=t.visibleSections;return R(R({},t),{},{items:i.slice(0,n).concat(i.slice(n+1)),visibleSections:X5(a,n,-1)})}):function(e,t,n){return Jn(t,R5(e,n))?Kn(t,R5(e,n)):t}(e,t,r)}function X5(e,t,n){return function(e){for(var t=e.slice(0),n=1;n<t.length;)t[n-1].end===t[n].start&&(t[n-1]={start:t[n-1].start,end:t[n].end},t.splice(n)),n++;return t}(e.map(e=>({start:e.start>t?e.start+n:e.start,end:e.end>t?e.end+n:e.end})))}function Z5(e,t,n){var r,i=I(e,n),a=W5(e,t,n),o=w5(a)?a.enforceString:void 0;return typeof o==`boolean`?o:typeof(r=i)==`string`&&typeof o8(r,JSON)!=`string`}function Q5(e,t){var n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=e.indexOf(t);return r===-1?[]:n?e.slice(r):e.slice(r+1)}function $5(e,t){var n=[];return function e(t,r,i){n.push(i),On(t)&&C5(r)&&r.expanded&&L5(t,r.visibleSections,n=>{e(t[n],r.items[n],i.concat(String(n)))}),kn(t)&&S5(r)&&r.expanded&&Object.keys(t).forEach(n=>{e(t[n],r.properties[n],i.concat(n))})}(e,t,[]),n}function e7(e,t){var n=!(arguments.length>2&&arguments[2]!==void 0)||arguments[2],r=[];return function i(a,o){r.push({path:o,type:B8.value});var s=W5(e,t,o);a&&T5(s)&&s.expanded&&(n&&r.push({path:o,type:B8.inside}),On(a)&&L5(a,C5(s)?s.visibleSections:qx,e=>{var t=o.concat(String(e));i(a[e],t),n&&r.push({path:t,type:B8.after})}),kn(a)&&Object.keys(a).forEach(e=>{var t=o.concat(e);r.push({path:t,type:B8.key}),i(a[e],t),n&&r.push({path:t,type:B8.after})}))}(e,[]),r}function t7(e,t,n){var r=$5(e,t),i=r.map(Xn).indexOf(Xn(n));if(i!==-1&&i<r.length-1)return r[i+1]}function n7(e,t,n){var r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:10240;return z5(e,t,n,j8({json:I(e,n)},r)?i7:o7)}function r7(e,t,n){var r=W5(e,t,n);return T5(r)&&r.expanded?t:n7(e,t,n)}function i7(e){return e.length===0||e.length===1&&e[0]===`0`}function a7(e){return e.length===0}function o7(){return!0}function s7(){return!1}function c7(e){return e&&e.type===z8.after||!1}function l7(e){return e&&e.type===z8.inside||!1}function u7(e){return e&&e.type===z8.key||!1}function d7(e){return e&&e.type===z8.value||!1}function f7(e){return e&&e.type===z8.multi||!1}function p7(e){return f7(e)&&Re(e.focusPath,e.anchorPath)}function m7(e){return f7(e)||c7(e)||l7(e)||u7(e)||d7(e)}function h7(e){return e&&e.type===z8.text||!1}function g7(e,t){var n=[];return function(e,t,n){if(t){var r=K7(t),i=G7(t);if(Re(r,i))return n(r);if(e!==void 0){var a=w7(r,i);if(r.length===a.length||i.length===a.length)return n(a);var o=F7(r,i),s=v7(e,o),c=y7(e,o),l=W7(e,o,s),u=W7(e,o,c);if(l!==-1&&u!==-1){var d=I(e,a);if(kn(d))for(var f=Object.keys(d),p=l;p<=u;p++){var m=n(a.concat(f[p]));if(m!==void 0)return m}else if(On(d))for(var h=l;h<=u;h++){var g=n(a.concat(String(h)));if(g!==void 0)return g}else throw Error(`Failed to create selection`)}}}}(e,t,e=>{n.push(e)}),n}function _7(e){return l7(e)?e.path:Sd(G7(e))}function v7(e,t){if(!f7(t))return t.path;var n=W7(e,t,t.anchorPath);return W7(e,t,t.focusPath)<n?t.focusPath:t.anchorPath}function y7(e,t){if(!f7(t))return t.path;var n=W7(e,t,t.anchorPath);return W7(e,t,t.focusPath)>n?t.focusPath:t.anchorPath}function b7(e,t,n){var r=arguments.length>3&&arguments[3]!==void 0&&arguments[3];if(n){var i=r?G7(n):v7(e,n),a=function(e,t,n){var r=$5(e,t),i=r.map(Xn),a=Xn(n),o=i.indexOf(a);if(o!==-1&&o>0)return r[o-1]}(e,t,i);if(r)return l7(n)||c7(n)?a===void 0?void 0:F7(i,i):a===void 0?void 0:F7(K7(n),a);if(c7(n)||l7(n))return j7(i);if(u7(n)){if(a===void 0||a.length===0)return;var o=I(e,Sd(a));return Array.isArray(o)||tf(a)?j7(a):k7(a)}return d7(n),a===void 0?void 0:j7(a)}}function x7(e,t,n,r){if(!n)return{caret:void 0,previous:void 0,next:void 0};var i=e7(e,t,r),a=i.findIndex(e=>Re(e.path,G7(n))&&String(e.type)===String(n.type));return{caret:a===-1?void 0:i[a],previous:a!==-1&&a>0?i[a-1]:void 0,next:a!==-1&&a<i.length-1?i[a+1]:void 0}}function S7(e,t){for(var n=$5(e,t),r=0;r<n.length-1&&n[r+1].length>n[r].length;)r++;var i=n[r];return i===void 0||i.length===0||Array.isArray(I(e,Sd(i)))?j7(i):k7(i)}function C7(e,t){if(t.length===1){var n=Eu(t);if(n.op===`replace`)return j7(lr(e,n.path))}if(!tf(t)&&t.every(e=>e.op===`move`)){var r=Eu(t),i=t.slice(1);if((Nn(r)||Pn(r))&&r.from!==r.path&&i.every(e=>(Nn(e)||Pn(e))&&e.from===e.path))return k7(lr(e,r.path))}var a=t.filter(e=>e.op!==`test`&&e.op!==`remove`&&(e.op!==`move`||e.from!==e.path)&&typeof e.path==`string`).map(t=>lr(e,t.path));if(!tf(a))return{type:z8.multi,anchorPath:Eu(a),focusPath:kl(a)}}function w7(e,t){for(var n=0;n<e.length&&n<t.length&&e[n]===t[n];)n++;return e.slice(0,n)}function T7(e){return u7(e)||d7(e)||p7(e)}function E7(e,t){return T7(t)&&Zb(I(e,G7(t)))?G7(t):Sd(G7(t))}function D7(e,t){if(e.length<t.length)return!1;for(var n=0;n<t.length;n++)if(e[n]!==t[n])return!1;return!0}function O7(e){return L7(e)?{type:e.type,path:e.path}:e}function k7(e){return{type:z8.key,path:e}}function A7(e,t){return{type:z8.key,path:e,edit:!0,initialValue:t}}function j7(e){return{type:z8.value,path:e}}function M7(e,t){return{type:z8.value,path:e,edit:!0,initialValue:t}}function N7(e){return{type:z8.inside,path:e}}function P7(e){return{type:z8.after,path:e}}function F7(e,t){var n=w7(e,t),r=e.length>n.length&&t.length>n.length;return{type:z8.multi,anchorPath:r?n.concat(e[n.length]):n,focusPath:r?n.concat(t[n.length]):n}}function I7(e,t,n,r){if(u7(t))return String(kl(t.path));if(d7(t)){var i=I(e,t.path);return typeof i==`string`?i:r.stringify(i,null,n)}if(f7(t)){if(tf(t.focusPath))return r.stringify(e,null,n);var a=I(e,_7(t));if(Array.isArray(a)){if(p7(t)){var o=I(e,t.focusPath);return r.stringify(o,null,n)}return g7(e,t).map(t=>{var i=I(e,t);return`${r.stringify(i,null,n)},`}).join(`
`)}return g7(e,t).map(t=>{var i=kl(t),a=I(e,t);return`${r.stringify(i)}: ${r.stringify(a,null,n)},`}).join(`
`)}}function L7(e){return(u7(e)||d7(e))&&!0===e.edit}function R7(e){return u7(e)||d7(e)||f7(e)}function z7(e){return u7(e)||d7(e)||p7(e)}function B7(e){switch(e.type){case B8.key:return k7(e.path);case B8.value:return j7(e.path);case B8.after:return P7(e.path);case B8.inside:return N7(e.path)}}function V7(e,t){switch(e){case z8.key:return k7(t);case z8.value:return j7(t);case z8.after:return P7(t);case z8.inside:return N7(t);case z8.multi:case z8.text:return F7(t,t)}}function H7(e,t,n){if(t)return U7(e,t,n)||D7(f7(t)?Sd(t.focusPath):t.path,n)?t:void 0}function U7(e,t,n){if(e===void 0||!t)return!1;if(u7(t)||l7(t)||c7(t))return Re(t.path,n);if(d7(t))return D7(n,t.path);if(f7(t)){var r=v7(e,t),i=y7(e,t),a=Sd(t.focusPath);if(!D7(n,a)||n.length<=a.length)return!1;var o=W7(e,t,r),s=W7(e,t,i),c=W7(e,t,n);return c!==-1&&c>=o&&c<=s}return!1}function W7(e,t,n){var r=Sd(t.focusPath);if(!D7(n,r)||n.length<=r.length)return-1;var i=n[r.length],a=I(e,r);if(kn(a))return Object.keys(a).indexOf(i);if(On(a)){var o=qb(i);if(o<a.length)return o}return-1}function G7(e){return f7(e)?e.focusPath:e.path}function K7(e){return f7(e)?e.anchorPath:e.path}function q7(){for(var e=[],t=arguments.length,n=Array(t),r=0;r<t;r++)n[r]=arguments[r];for(var i of n)if(typeof i==`string`&&e.push(i),i&&typeof i==`object`)for(var a in i)Object.hasOwnProperty.call(i,a)&&i[a]&&e.push(a);return e.join(` `)}function J7(e,t,n){return q7(`jse-value`,`jse-`+r8(e,n),{"jse-url":a8(e),"jse-empty":typeof e==`string`&&e.length===0,"jse-table-cell":t===R8.table})}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-value.jse-string.svelte-1r0oryi {
  color: var(--jse-value-color-string, #008000);
}
.jse-value.jse-object.svelte-1r0oryi, .jse-value.jse-array.svelte-1r0oryi {
  min-width: 16px;
  color: var(--jse-delimiter-color, rgba(0, 0, 0, 0.38));
}
.jse-value.jse-number.svelte-1r0oryi {
  color: var(--jse-value-color-number, #ee422e);
}
.jse-value.jse-boolean.svelte-1r0oryi {
  color: var(--jse-value-color-boolean, #ff8c00);
}
.jse-value.jse-null.svelte-1r0oryi {
  color: var(--jse-value-color-null, #004ed0);
}
.jse-value.jse-invalid.svelte-1r0oryi {
  color: var(--jse-text-color, #4d4d4d);
}
.jse-value.jse-url.svelte-1r0oryi {
  color: var(--jse-value-color-url, #008000);
  text-decoration: underline;
}

div.jse-editable-div.svelte-1r0oryi {
  min-width: 2em;
  padding: 0 5px;
  box-sizing: border-box;
  outline: none;
  border-radius: 1px;
  vertical-align: top;
  cursor: text !important;
  word-break: normal;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
div.jse-editable-div.jse-short-text.svelte-1r0oryi {
  overflow-wrap: normal;
}
div.jse-editable-div.jse-table-cell.svelte-1r0oryi {
  overflow-wrap: normal;
  white-space: nowrap;
}
div.jse-editable-div[contenteditable=true].svelte-1r0oryi {
  outline: var(--jse-edit-outline, 2px solid #656565);
  background: var(--jse-background-color, #fff);
  position: relative;
  display: inline-block;
  border-radius: 0;
  z-index: 3;
}
div.jse-editable-div.jse-empty.svelte-1r0oryi:not(:focus) {
  outline: 1px dotted var(--jse-tag-background, rgba(0, 0, 0, 0.2));
  -moz-outline-radius: 2px;
}
div.jse-editable-div.jse-empty.svelte-1r0oryi::after {
  pointer-events: none;
  color: var(--jse-tag-background, rgba(0, 0, 0, 0.2));
}`);var Y7=X(`<div role="textbox" tabindex="0" contenteditable="true" spellcheck="false"></div>`);function X7(e,t){t2(t,!1);var n=Hb(`jsoneditor:EditableDiv`),r=$(t,`value`,9),i=$(t,`initialValue`,9),a=$(t,`shortText`,9,!1),o=$(t,`label`,9),s=$(t,`onChange`,9),c=$(t,`onCancel`,9),l=$(t,`onFind`,9),u=$(t,`onPaste`,9,Bi),d=$(t,`onValueClass`,9,()=>``),f=B(void 0,!0),p=B(void 0,!0),m=!1;function h(){return K(f)?function(e){return e.replace(/\n$/,``)}(K(f).innerText):``}function g(e){K(f)&&Y4(f,K(f).innerText=rx(e))}P6(()=>{n(`onMount`,{value:r(),initialValue:i()}),g(i()===void 0?r():i()),K(f)&&function(e){if(e.firstChild!=null){var t=document.createRange(),n=window.getSelection();t.setStart(e,1),t.collapse(!0),n?.removeAllRanges(),n?.addRange(t)}else e.focus()}(K(f))}),F6(()=>{var e=h();n(`onDestroy`,{closed:m,value:r(),newValue:e}),m||e===r()||s()(e,W8.no)}),W(()=>(J(d()),J(r())),()=>{V(p,d()(r()))}),h3(),Pb(!0);var _=Y7();jb(_,e=>V(f,e),()=>K(f)),G(e=>{bb(_,`aria-label`,o()),ab(_,1,e,`svelte-1r0oryi`)},[()=>tb((J(q7),K(p),J(a()),q(()=>q7(`jse-editable-div`,K(p),{"jse-short-text":a()}))))]),Y(`input`,_,function(){var e=h();e===``&&g(``),V(p,d()(e))}),Y(`keydown`,_,function(e){e.stopPropagation();var t=gx(e);if(t===`Escape`&&(e.preventDefault(),m=!0,c()()),t===`Enter`||t===`Tab`){e.preventDefault(),m=!0;var n=h();s()(n,W8.nextInside)}t===`Ctrl+F`&&(e.preventDefault(),l()(!1)),t===`Ctrl+H`&&(e.preventDefault(),l()(!0))}),Y(`paste`,_,function(e){if(e.stopPropagation(),u()&&e.clipboardData){var t=e.clipboardData.getData(`text/plain`);u()(t)}}),Y(`blur`,_,function(){var e=document.hasFocus(),t=h();n(`handleBlur`,{hasFocus:e,closed:m,value:r(),newValue:t}),document.hasFocus()&&!m&&(m=!0,t!==r()&&s()(t,W8.self))}),Z(e,_),n2()}function Z7(e,t){t2(t,!1);var n=$(t,`path`,9),r=$(t,`value`,9),i=$(t,`selection`,9),a=$(t,`mode`,9),o=$(t,`parser`,9),s=$(t,`normalization`,9),c=$(t,`enforceString`,9),l=$(t,`onPatch`,9),u=$(t,`onPasteJson`,9),d=$(t,`onSelect`,9),f=$(t,`onFind`,9),p=$(t,`focus`,9),m=$(t,`findNextInside`,9);function h(e){return c()?e:o8(e,o())}function g(){d()(j7(n())),p()()}Pb(!0);var _=Y2(()=>(J(s()),J(r()),q(()=>s().escapeValue(r())))),v=Y2(()=>(J(L7),J(i()),q(()=>L7(i())?i().initialValue:void 0)));X7(e,{get value(){return K(_)},get initialValue(){return K(v)},label:`Edit value`,onChange:function(e,t){l()([{op:`replace`,path:Xn(n()),value:h(s().unescapeValue(e))}],(e,r,i)=>{if(!i||Re(n(),G7(i)))return{state:r,selection:t===W8.nextInside?m()(n()):j7(n())}}),p()()},onCancel:g,onPaste:function(e){try{var t=o().parse(e);Zb(t)&&u()({path:n(),contents:t,onPasteAsJson:()=>{g();var e=[{op:`replace`,path:Xn(n()),value:t}];l()(e,(e,t)=>({state:n7(e,t,n())}))}})}catch{}},get onFind(){return f()},onValueClass:function(e){return J7(h(s().unescapeValue(e)),a(),o())}}),n2()}function Q7(e,t,n){var r=Sd(t),i=I(e,r);if(On(i)){var a=qb(kl(t));return n.map((e,t)=>({op:`add`,path:Xn(r.concat(String(a+t))),value:e.value}))}if(kn(i)){var o=kl(t),s=Object.keys(i),c=o===void 0?[]:Q5(s,o,!0);return[...n.map(e=>{var t=Tx(e.key,s);return{op:`add`,path:Xn(r.concat(t)),value:e.value}}),...c.map(e=>a9(r,e))]}throw Error(`Cannot create insert operations: parent must be an Object or Array`)}function $7(e,t,n){var r=I(e,t);if(Array.isArray(r)){var i=r.length;return n.map((e,n)=>({op:`add`,path:Xn(t.concat(String(i+n))),value:e.value}))}return n.map(e=>{var n=Tx(e.key,Object.keys(r));return{op:`add`,path:Xn(t.concat(n)),value:e.value}})}function e9(e,t,n,r){var i=Tx(r,t.filter(e=>e!==n)),a=Q5(t,n,!1);return[{op:`move`,from:Xn(e.concat(n)),path:Xn(e.concat(i))},...a.map(t=>a9(e,t))]}function t9(e,t){var n=kl(t);if(tf(n))throw Error(`Cannot duplicate root object`);var r=Sd(n),i=kl(n),a=I(e,r);if(On(a)){var o=kl(t),s=o?qb(kl(o))+1:0;return[...t.map((e,t)=>({op:`copy`,from:Xn(e),path:Xn(r.concat(String(t+s)))}))]}if(kn(a)){var c=Object.keys(a),l=i===void 0?[]:Q5(c,i,!1);return[...t.map(e=>{var t=Tx(kl(e),c);return{op:`copy`,from:Xn(e),path:Xn(r.concat(t))}}),...l.map(e=>a9(r,e))]}throw Error(`Cannot create duplicate operations: parent must be an Object or Array`)}function n9(e,t){if(d7(t))return[{op:`move`,from:Xn(t.path),path:``}];if(!f7(t))throw Error(`Cannot create extract operations: parent must be an Object or Array`);var n=I(e,Sd(t.focusPath));if(On(n))return[{op:`replace`,path:``,value:g7(e,t).map(e=>n[qb(kl(e))])}];if(kn(n)){var r={};return g7(e,t).forEach(e=>{var t=String(kl(e));r[t]=n[t]}),[{op:`replace`,path:``,value:r}]}throw Error(`Cannot extract: unsupported type of selection `+JSON.stringify(t))}function r9(e,t,n,r){if(u7(t)){var i=y8(n,r),a=Sd(t.path),o=I(e,a);return e9(a,Object.keys(o),kl(t.path),typeof i==`string`?i:n)}if(d7(t)||f7(t)&&tf(t.focusPath))try{return[{op:`replace`,path:Xn(G7(t)),value:b8(n,e=>v8(e,r))}]}catch{return[{op:`replace`,path:Xn(G7(t)),value:n}]}if(f7(t)){var s=o9(n,r);return function(e,t,n){var r=Sd(Eu(t)),i=I(e,r);if(On(i)){var a=Eu(t),o=a?qb(kl(a)):0;return[...i9(t),...n.map((e,t)=>({op:`add`,path:Xn(r.concat(String(t+o))),value:e.value}))]}if(kn(i)){var s=kl(t),c=Sd(s),l=kl(s),u=Object.keys(i),d=l===void 0?[]:Q5(u,l,!1),f=new Set(t.map(e=>kl(e))),p=u.filter(e=>!f.has(e));return[...i9(t),...n.map(e=>{var t=Tx(e.key,p);return{op:`add`,path:Xn(c.concat(t)),value:e.value}}),...d.map(e=>a9(c,e))]}throw Error(`Cannot create replace operations: parent must be an Object or Array`)}(e,g7(e,t),s)}if(c7(t)){var c=o9(n,r),l=t.path,u=Sd(l),d=I(e,u);if(On(d)){var f=qb(kl(l));return Q7(e,u.concat(String(f+1)),c)}if(kn(d)){var p=String(kl(l)),m=Object.keys(d);if(tf(m)||kl(m)===p)return $7(e,u,c);var h=m[m.indexOf(p)+1];return Q7(e,u.concat(h),c)}throw Error(`Cannot create insert operations: parent must be an Object or Array`)}if(l7(t)){var g=o9(n,r),_=t.path,v=I(e,_);if(On(v))return Q7(e,_.concat(`0`),g);if(kn(v)){var y=Object.keys(v);if(tf(y))return $7(e,_,g);var b=Eu(y);return Q7(e,_.concat(b),g)}throw Error(`Cannot create insert operations: parent must be an Object or Array`)}throw Error(`Cannot insert: unsupported type of selection `+JSON.stringify(t))}function i9(e){return e.map(e=>({op:`remove`,path:Xn(e)})).reverse()}function a9(e,t){return{op:`move`,from:Xn(e.concat(t)),path:Xn(e.concat(t))}}function o9(e,t){var n=/^\s*{/.test(e),r=/^\s*\[/.test(e),i=y8(e,t),a=i===void 0?b8(e,e=>v8(e,t)):i;return n&&Xb(a)||r&&Array.isArray(a)?[{key:`New item`,value:a}]:Array.isArray(a)?a.map((e,t)=>({key:`New item `+t,value:e})):Xb(a)?Object.keys(a).map(e=>({key:e,value:a[e]})):[{key:`New item`,value:a}]}function s9(e,t){if(u7(t)){var n=Sd(t.path),r=I(e,n),i=e9(n,Object.keys(r),kl(t.path),``);return{operations:i,newSelection:C7(e,i)}}if(d7(t))return{operations:[{op:`replace`,path:Xn(t.path),value:``}],newSelection:t};if(f7(t)){var a=g7(e,t),o=i9(a),s=kl(a);if(tf(s))return{operations:[{op:`replace`,path:``,value:``}],newSelection:j7([])};var c=Sd(s),l=I(e,c);if(On(l)){var u=qb(kl(Eu(a)));return{operations:o,newSelection:u===0?N7(c):P7(c.concat(String(u-1)))}}if(kn(l)){var d=Object.keys(l),f=kl(Eu(a)),p=d.indexOf(f),m=d[p-1];return{operations:o,newSelection:p===0?N7(c):P7(c.concat(m))}}throw Error(`Cannot create remove operations: parent must be an Object or Array`)}throw Error(`Cannot remove: unsupported type of selection `+JSON.stringify(t))}function c9(e,t){return dr(e,function(e,t){if(tf(t)||!t.every(Pn))return t;var n=[];for(var r of t){var i=l9(Yn(r.from)),a=l9(Yn(r.path));if(!i||!a)return t;n.push({from:i,path:a,operation:r})}var o=n[0].path.parent;if(!kn(I(e,o))||!n.every(e=>function(e,t){return Re(e.from.parent,t)&&Re(e.path.parent,t)}(e,o)))return t;var s=function(e,t){var n=Object.keys(t),r=n.slice();for(var i of e){var a=r.indexOf(i.from.key);a!==-1&&(r.splice(a,1),r.push(i.path.key))}for(var o=0;o<n.length&&n[o]===r[o];)o++;return r[o]}(n,e),c=e=>e.operation,l=n.filter(e=>e.operation.from!==e.operation.path);return l.some(e=>e.path.key===s)?l.map(c):[a9(o,s),...l.map(c)]}(e,t),{before:(e,t,n)=>{if(jn(t)){var r=Yn(t.path);return{revertOperations:[...n,...u9(e,r)]}}if(Pn(t)){var i=Yn(t.from);return{revertOperations:t.from===t.path?[t,...u9(e,i)]:[...n,...u9(e,i)]}}return{document:e}}})}function l9(e){return e.length>0?{parent:Sd(e),key:kl(e)}:void 0}function u9(e,t){var n=Sd(t),r=kl(t),i=I(e,n);return kn(i)?Q5(Object.keys(i),r,!1).map(e=>a9(n,e)):[]}function d9(e){var t=e.activeIndex<e.items.length-1?e.activeIndex+1:e.items.length>0?0:-1,n=e.items[t],r=e.items.map((e,n)=>R(R({},e),{},{active:n===t}));return R(R({},e),{},{items:r,activeItem:n,activeIndex:t})}function f9(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=e.toLowerCase(),i=n?.maxResults??1/0,a=n?.columns,o=[],s=[];function c(e){o.length>=i||o.push(e)}function l(e,t){if(On(t)){var n=s.length;s.push(`0`);for(var r=0;r<t.length;r++)if(s[n]=String(r),l(e,t[r]),o.length>=i)return;s.pop()}else if(kn(t)){var a=Object.keys(t),u=s.length;for(var d of(s.push(``),a))if(s[u]=d,p9(d,e,s,H8.key,c),l(e,t[d]),o.length>=i)return;s.pop()}else p9(String(t),e,s,H8.value,c)}if(e===``)return[];if(a){if(!Array.isArray(t))throw Error(`json must be an Array when option columns is defined`);for(var u=0;u<t.length;u++){s[0]=String(u);for(var d=t[u],f=0;f<a.length;f++){var p=a[f];if(p.length===1)s[1]=p[0];else for(var m=0;m<p.length;m++)s[m+1]=p[m];for(;s.length>p.length+1;)s.pop();l(r,I(d,p))}if(o.length>=i)break}return o}return l(r,t),o}function p9(e,t,n,r,i){var a=e.toLowerCase(),o=0,s=-1,c=-1;do(c=a.indexOf(t,s))!==-1&&(s=c+t.length,i({path:n.slice(0),field:r,fieldIndex:o,start:c,end:s}),o++);while(c!==-1)}function m9(e,t,n,r){return e.substring(0,n)+t+e.substring(r)}function h9(e,t,n){var r=e;return Wl(n,e=>{r=m9(r,t,e.start,e.end)}),r}function g9(e,t,n,r,i){var a=r.field,o=r.path,s=r.start,c=r.end;if(a===H8.key){var l=Sd(o),u=I(e,l),d=kl(o),f=e9(l,Object.keys(u),d,m9(d,n,s,c));return{newSelection:C7(e,f),operations:f}}if(a===H8.value){var p=I(e,o);if(p===void 0)throw Error(`Cannot replace: path not found ${Xn(o)}`);var m=typeof p==`string`?p:String(p),h=Z5(e,t,o),g=m9(m,n,s,c),_=[{op:`replace`,path:Xn(o),value:h?g:o8(g,i)}];return{newSelection:C7(e,_),operations:_}}throw Error(`Cannot replace: unknown type of search result field ${a}`)}function _9(e){return e.path.concat(e.field,String(e.fieldIndex))}function v9(e){var t=E5(e)?e.searchResults.filter(e=>e.field===H8.key):void 0;return t&&t.length>0?t:void 0}function y9(e){var t=E5(e)?e.searchResults.filter(e=>e.field===H8.value):void 0;return t&&t.length>0?t:void 0}var b9={createObjectDocumentState:()=>({type:`object`,properties:{}}),createArrayDocumentState:()=>({type:`array`,items:[]}),createValueDocumentState:()=>({type:`value`})};function x9(e,t){return t.reduce((t,n)=>function(e,t,n,r){return G5(e,t,n,r,b9)}(e,t,n.path,(e,t)=>R(R({},t),{},{searchResults:t.searchResults?t.searchResults.concat(n):[n]})),void 0)}function S9(e){var t=e?.searchResults??[],n=S5(e)?Object.values(e.properties).flatMap(S9):C5(e)?e.items.flatMap(S9):[];return t.concat(n)}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-highlight.svelte-19qyvy6 {
  background-color: var(--jse-search-match-color, #ffe665);
  outline: var(--jse-search-match-outline, none);
}
.jse-highlight.jse-active.svelte-19qyvy6 {
  background-color: var(--jse-search-match-active-color, var(--jse-search-match-color, #ffe665));
  outline: var(--jse-search-match-active-outline, var(--jse-search-match-outline, 2px solid #e0be00));
}`);var C9=X(`<span> </span>`);function w9(e,t){t2(t,!1);var n=B(),r=$(t,`text`,8),i=$(t,`searchResultItems`,8);W(()=>(J(r()),J(i())),()=>{V(n,function(e,t){var n=[],r=0;for(var i of t){var a=e.slice(r,i.start);a!==``&&n.push({resultIndex:void 0,type:`normal`,text:a,active:!1});var o=e.slice(i.start,i.end);n.push({resultIndex:i.resultIndex,type:`highlight`,text:o,active:i.active}),r=i.end}var s=kl(t);return s&&s.end<e.length&&n.push({type:`normal`,text:e.slice(s.end),resultIndex:void 0,active:!1}),n}(String(r()),i()))}),h3(),Pb();var a=_6();W6(o3(a),1,()=>K(n),H6,(e,t)=>{var n=_6(),r=o3(n),i=e=>{var n=g6();G(()=>S6(n,(K(t),q(()=>K(t).text)))),Z(e,n)},a=e=>{var n,r=C9(),i=H(r);G((e,a)=>{n=ab(r,1,`jse-highlight svelte-19qyvy6`,null,n,{"jse-active":K(t).active}),bb(r,`data-search-result-index`,e),S6(i,a)},[()=>(K(t),q(()=>String(K(t).resultIndex))),()=>(J(rx),K(t),q(()=>rx(K(t).text)))]),Z(e,r)};Q(r,e=>{K(t),q(()=>K(t).type===`normal`)?e(i):e(a,-1)}),Z(e,n)}),Z(e,a),n2()}function T9(e){var t=1e3;if(e<900)return e.toFixed()+` B`;var n=e/t;if(n<900)return n.toFixed(1)+` KB`;var r=n/t;if(r<900)return r.toFixed(1)+` MB`;var i=r/t;return i<900?i.toFixed(1)+` GB`:(i/t).toFixed(1)+` TB`}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-tag.svelte-ubve9r {
  border: none;
  font-size: 80%;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  color: var(--jse-tag-color, var(--jse-text-color-inverse, #fff));
  background: var(--jse-tag-background, rgba(0, 0, 0, 0.2));
  border-radius: 2px;
  cursor: pointer;
  display: inline-block;
  padding: 0 4px;
  line-height: normal;
  margin: 1px 0;
}
.jse-tag.svelte-ubve9r:hover {
  opacity: 0.8;
}
.jse-tag.disabled.svelte-ubve9r {
  opacity: 0.7;
  cursor: inherit;
}`);var E9=X(`<button type="button"><!></button>`);function D9(e,t){t2(t,!0);var n,r=J2(()=>t.onclick?e=>{e.preventDefault(),e.stopPropagation(),t.onclick()}:void 0),i=E9();(function(e,t){var n=[...arguments].slice(2),r=new N6(e);_3(()=>{var e=t()??null;r.ensure(e,e&&(t=>e(t,...n)))},jy)})(H(i),()=>t.children??hy),G(()=>n=ab(i,1,`jse-tag svelte-ubve9r`,null,n,{disabled:!t.onclick})),l6(`click`,i,function(){var e,t=[...arguments];(e=K(r))==null||e.apply(this,t)}),Z(e,i),n2()}u6([`click`]),yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-value.jse-string.svelte-1saqp8c {
  color: var(--jse-value-color-string, #008000);
}
.jse-value.jse-object.svelte-1saqp8c, .jse-value.jse-array.svelte-1saqp8c {
  min-width: 16px;
  color: var(--jse-delimiter-color, rgba(0, 0, 0, 0.38));
}
.jse-value.jse-number.svelte-1saqp8c {
  color: var(--jse-value-color-number, #ee422e);
}
.jse-value.jse-boolean.svelte-1saqp8c {
  color: var(--jse-value-color-boolean, #ff8c00);
}
.jse-value.jse-null.svelte-1saqp8c {
  color: var(--jse-value-color-null, #004ed0);
}
.jse-value.jse-invalid.svelte-1saqp8c {
  color: var(--jse-text-color, #4d4d4d);
}
.jse-value.jse-url.svelte-1saqp8c {
  color: var(--jse-value-color-url, #008000);
  text-decoration: underline;
}

.jse-value.svelte-1saqp8c {
  display: inline-block;
  min-width: 2em;
  padding: 0 5px;
  box-sizing: border-box;
  outline: none;
  border-radius: 1px;
  vertical-align: top;
  word-break: normal;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}
.jse-value.jse-table-cell.svelte-1saqp8c {
  overflow-wrap: normal;
  white-space: nowrap;
}
.jse-value.jse-empty.svelte-1saqp8c {
  min-width: 4em;
  outline: 1px dotted var(--jse-tag-background, rgba(0, 0, 0, 0.2));
  -moz-outline-radius: 2px;
}
.jse-value.jse-empty.svelte-1saqp8c::after {
  pointer-events: none;
  color: var(--jse-tag-background, rgba(0, 0, 0, 0.2));
  content: "value";
}`);var O9=X(`<div role="button" tabindex="-1" data-type="selectable-value"><!> <!></div>`);function k9(e,t){t2(t,!0);var n=J4(!0),r=J2(()=>K(n)&&typeof t.value==`string`&&t.value.length>t.truncateTextSize&&(!t.searchResultItems||!t.searchResultItems.some(e=>e.active&&e.end>t.truncateTextSize))),i=J2(()=>K(r)&&typeof t.value==`string`?t.value.substring(0,t.truncateTextSize).trim():t.value),a=J2(()=>a8(t.value));function o(){V(n,!1)}var s=O9(),c=H(s),l=e=>{var n=J2(()=>t.normalization.escapeValue(K(i)));w9(e,{get text(){return K(n)},get searchResultItems(){return t.searchResultItems}})},u=e=>{var n=g6();G(e=>S6(n,e),[()=>rx(t.normalization.escapeValue(K(i)))]),Z(e,n)};Q(c,e=>{t.searchResultItems?e(l):e(u,-1)});var d=U(c,2),f=e=>{D9(e,{onclick:o,children:(e,n)=>{var r=g6();G(e=>S6(r,`Show more (${e??``})`),[()=>T9(t.value.length)]),Z(e,r)},$$slots:{default:!0}})};Q(d,e=>{K(r)&&typeof t.value==`string`&&e(f)}),G(e=>{ab(s,1,e,`svelte-1saqp8c`),bb(s,`title`,K(a)?`Ctrl+Click or Ctrl+Enter to open url in new window`:void 0)},[()=>tb(J7(t.value,t.mode,t.parser))]),l6(`click`,s,function(e){typeof t.value==`string`&&K(a)&&_x(e)&&(e.preventDefault(),e.stopPropagation(),window.open(t.value,`_blank`))}),l6(`dblclick`,s,function(e){t.readOnly||(e.preventDefault(),t.onSelect(M7(t.path)))}),Z(e,s),n2()}u6([`click`,`dblclick`]),yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-tooltip.svelte-brt1mq {
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  line-height: normal;
  padding: calc(0.5 * var(--jse-padding, 10px)) var(--jse-padding, 10px);
  border-radius: 3px;
  background: var(--jse-context-menu-background, #656565);
  color: var(--jse-context-menu-color, var(--jse-text-color-inverse, #fff));
  white-space: nowrap;
  box-shadow: var(--jse-controls-box-shadow, 0 2px 6px 0 rgba(0, 0, 0, 0.24));
}`);var A9=X(`<div class="jse-tooltip svelte-brt1mq"> </div>`);function j9(e,t){var n=$(t,`text`,8),r=A9(),i=H(r);G(()=>S6(i,n())),Z(e,r)}function M9(e,t){var n,r=t.text,i=t.openAbsolutePopup,a=t.closeAbsolutePopup;function o(){n=i(j9,{text:r},{position:`top`,width:10*r.length,offsetTop:3,anchor:e,closeOnOuterClick:!0})}function s(){a(n)}return e.addEventListener(`mouseenter`,o),e.addEventListener(`mouseleave`,s),{destroy(){e.removeEventListener(`mouseenter`,o),e.removeEventListener(`mouseleave`,s)}}}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-timestamp.svelte-1jcpman {
  padding: 0;
  margin: 0;
  vertical-align: middle;
  display: inline-flex;
  color: var(--jse-value-color-number, #ee422e);
}`);var N9=X(`<div class="jse-timestamp svelte-1jcpman"><!></div>`);function P9(e,t){t2(t,!1);var n=B(void 0,!0),r=e2(`absolute-popup`),i=$(t,`value`,9);W(()=>J(i()),()=>{V(n,`Time: ${new Date(i()).toString()}`)}),h3(),Pb(!0);var a=N9();Ix(H(a),{get data(){return r0}}),Q6(a,(e,t)=>M9?.(e,t),()=>R({text:K(n)},r)),Z(e,a),n2()}function F9(e){var t=[];return!e.isEditing&&Qb(e.value)&&t.push({component:Rx,props:e}),!e.isEditing&&n8(e.value)&&t.push({component:Hx,props:e}),e.isEditing&&t.push({component:Z7,props:e}),e.isEditing||t.push({component:k9,props:e}),!e.isEditing&&$b(e.value)&&t.push({component:P9,props:e}),t}function I9(e){return e.map((e,t)=>H9.test(e)?`[`+e+`]`:/[.[\]]/.test(e)||e===``?`["`+function(e){return e.replace(/"/g,`\\"`)}(e)+`"]`:(t>0?`.`:``)+e).join(``)}function L9(e){for(var t=[],n=0;n<e.length;)e[n]===`.`&&n++,e[n]===`[`?(n++,e[n]===`"`?(n++,t.push(r(e=>e===`"`,!0)),i(`"`)):t.push(r(e=>e===`]`)),i(`]`)):t.push(r(e=>e===`.`||e===`[`));function r(t){for(var r=arguments.length>1&&arguments[1]!==void 0&&arguments[1],i=``;n<e.length&&!t(e[n]);)r&&e[n]===`\\`&&e[n+1]===`"`?(i+=`"`,n+=2):(i+=e[n],n++);return i}function i(t){if(e[n]!==t)throw SyntaxError(`Invalid JSON path: ${t} expected at position ${n}`);n++}return t}function R9(e){return{value:e,label:tf(e)?`(item root)`:I9(e)}}function z9(e){if(H9.test(e))return`[`+e+`]`;if(V9.test(e))return`.`+e;var t=JSON.stringify(e);return`['`+t.substring(1,t.length-1).replace(/\\"/g,`"`)+`']`}function B9(e){return e.map(e=>H9.test(e)?`?.[${e}]`:V9.test(e)?`?.${e}`:`?.[${JSON.stringify(e)}]`).join(``)}var V9=/^[a-zA-Z$_][a-zA-Z$_\d]*$/,H9=/^\d+$/,U9={},W9={showWizard:!0,showOriginal:!0},G9=Math.min,K9=Math.max,q9=Math.round,J9=Math.floor,Y9=e=>({x:e,y:e}),X9={left:`right`,right:`left`,bottom:`top`,top:`bottom`};function Z9(e,t){return typeof e==`function`?e(t):e}function Q9(e){return e.split(`-`)[0]}function $9(e){return e.split(`-`)[1]}function eS(e){return e===`x`?`y`:`x`}function tS(e){return e===`y`?`height`:`width`}function nS(e){var t=e[0];return t===`t`||t===`b`?`y`:`x`}function rS(e){return eS(nS(e))}function iS(e){return e.includes(`start`)?e.replace(`start`,`end`):e.replace(`end`,`start`)}var aS=[`left`,`right`],oS=[`right`,`left`],sS=[`top`,`bottom`],cS=[`bottom`,`top`];function lS(e,t,n,r){var i=$9(e),a=function(e,t,n){switch(e){case`top`:case`bottom`:return n?t?oS:aS:t?aS:oS;case`left`:case`right`:return t?sS:cS;default:return[]}}(Q9(e),n===`start`,r);return i&&(a=a.map(e=>e+`-`+i),t&&(a=a.concat(a.map(iS)))),a}function uS(e){var t=Q9(e);return X9[t]+e.slice(t.length)}function dS(e){var t=e.x,n=e.y,r=e.width,i=e.height;return{width:r,height:i,top:n,left:t,right:t+r,bottom:n+i,x:t,y:n}}function fS(e,t,n){var r,i=e.reference,a=e.floating,o=nS(t),s=rS(t),c=tS(s),l=Q9(t),u=o===`y`,d=i.x+i.width/2-a.width/2,f=i.y+i.height/2-a.height/2,p=i[c]/2-a[c]/2;switch(l){case`top`:r={x:d,y:i.y-a.height};break;case`bottom`:r={x:d,y:i.y+i.height};break;case`right`:r={x:i.x+i.width,y:f};break;case`left`:r={x:i.x-a.width,y:f};break;default:r={x:i.x,y:i.y}}var m=$9(t);return m&&(r[s]+=p*(m===`end`?1:-1)*(n&&u?-1:1)),r}function pS(e,t){return mS.apply(this,arguments)}function mS(){return mS=Bv(function*(e,t){var n;t===void 0&&(t={});var r=e.x,i=e.y,a=e.platform,o=e.rects,s=e.elements,c=e.strategy,l=Z9(t,e),u=l.boundary,d=u===void 0?`clippingAncestors`:u,f=l.rootBoundary,p=f===void 0?`viewport`:f,m=l.elementContext,h=m===void 0?`floating`:m,g=l.altBoundary,_=g!==void 0&&g,v=l.padding,y=function(e){return typeof e==`number`?{top:e,right:e,bottom:e,left:e}:function(e){return{top:e.top??0,right:e.right??0,bottom:e.bottom??0,left:e.left??0}}(e)}(v===void 0?0:v),b=s[_?h===`floating`?`reference`:`floating`:h],x=dS(yield a.getClippingRect({element:(n=yield a.isElement==null?void 0:a.isElement(b))==null||n?b:b.contextElement||(yield a.getDocumentElement==null?void 0:a.getDocumentElement(s.floating)),boundary:d,rootBoundary:p,strategy:c})),S=h===`floating`?{x:r,y:i,width:o.floating.width,height:o.floating.height}:o.reference,C=yield a.getOffsetParent==null?void 0:a.getOffsetParent(s.floating),w=(yield a.isElement==null?void 0:a.isElement(C))&&(yield a.getScale==null?void 0:a.getScale(C))||{x:1,y:1},T=dS(a.convertOffsetParentRelativeRectToViewportRelativeRect?yield a.convertOffsetParentRelativeRectToViewportRelativeRect({elements:s,rect:S,offsetParent:C,strategy:c}):S);return{top:(x.top-T.top+y.top)/w.y,bottom:(T.bottom-x.bottom+y.bottom)/w.y,left:(x.left-T.left+y.left)/w.x,right:(T.right-x.right+y.right)/w.x}}),mS.apply(this,arguments)}var hS=function(){var e=Bv(function*(e,t,n){for(var r=n.placement,i=r===void 0?`bottom`:r,a=n.strategy,o=a===void 0?`absolute`:a,s=n.middleware,c=s===void 0?[]:s,l=n.platform,u=l.detectOverflow?l:R(R({},l),{},{detectOverflow:pS}),d=yield l.isRTL==null?void 0:l.isRTL(t),f=yield l.getElementRects({reference:e,floating:t,strategy:o}),p=fS(f,i,d),m=p.x,h=p.y,g=i,_=0,v={},y=0;y<c.length;y++){var b=c[y];if(b){var x=b.name,S=yield(0,b.fn)({x:m,y:h,initialPlacement:i,placement:g,strategy:o,middlewareData:v,rects:f,platform:u,elements:{reference:e,floating:t}}),C=S.x,w=S.y,T=S.data,E=S.reset;if(m=C??m,h=w??h,v[x]=R(R({},v[x]),T),E&&_<50){if(_++,typeof E==`object`){E.placement&&(g=E.placement),E.rects&&(f=!0===E.rects?yield l.getElementRects({reference:e,floating:t,strategy:o}):E.rects);var ee=fS(f,g,d);m=ee.x,h=ee.y}y=-1}}}return{x:m,y:h,placement:g,strategy:o,middlewareData:v}});return function(t,n,r){return e.apply(this,arguments)}}(),gS=new Set([`left`,`top`]);function _S(){return _S=Bv(function*(e,t){var n=e.placement,r=e.platform,i=e.elements,a=yield r.isRTL==null?void 0:r.isRTL(i.floating),o=Q9(n),s=$9(n),c=nS(n)===`y`,l=gS.has(o)?-1:1,u=a&&c?-1:1,d=Z9(t,e),f=typeof d==`number`?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis},p=f.mainAxis,m=f.crossAxis,h=f.alignmentAxis;return s&&typeof h==`number`&&(m=s===`end`?-1*h:h),c?{x:m*u,y:p*l}:{x:p*l,y:m*u}}),_S.apply(this,arguments)}function vS(){return typeof window<`u`}function yS(e){return SS(e)?(e.nodeName||``).toLowerCase():`#document`}function bS(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function xS(e){return((SS(e)?e.ownerDocument:e.document)||window.document)?.documentElement}function SS(e){return!!vS()&&(e instanceof Node||e instanceof bS(e).Node)}function CS(e){return!!vS()&&(e instanceof Element||e instanceof bS(e).Element)}function wS(e){return!!vS()&&(e instanceof HTMLElement||e instanceof bS(e).HTMLElement)}function TS(e){return!(!vS()||typeof ShadowRoot>`u`)&&(e instanceof ShadowRoot||e instanceof bS(e).ShadowRoot)}function ES(e){var t=IS(e),n=t.overflow,r=t.overflowX,i=t.overflowY,a=t.display;return/auto|scroll|overlay|hidden|clip/.test(n+i+r)&&a!==`inline`&&a!==`contents`}function DS(e){return/^(table|td|th)$/.test(yS(e))}function OS(e){try{if(e.matches(`:popover-open`))return!0}catch{}try{return e.matches(`:modal`)}catch{return!1}}var kS,AS=/transform|translate|scale|rotate|perspective|filter/,jS=/paint|layout|strict|content/,MS=e=>!!e&&e!==`none`;function NS(e){var t=CS(e)?IS(e):e;return MS(t.transform)||MS(t.translate)||MS(t.scale)||MS(t.rotate)||MS(t.perspective)||!PS()&&(MS(t.backdropFilter)||MS(t.filter))||AS.test(t.willChange||``)||jS.test(t.contain||``)}function PS(){return kS??=typeof CSS<`u`&&CSS.supports&&CSS.supports(`-webkit-backdrop-filter`,`none`),kS}function FS(e){return/^(html|body|#document)$/.test(yS(e))}function IS(e){return bS(e).getComputedStyle(e)}function LS(e){return CS(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function RS(e){if(yS(e)===`html`)return e;var t=e.assignedSlot||e.parentNode||TS(e)&&e.host||xS(e);return TS(t)?t.host:t}function zS(e){var t=RS(e);return FS(t)?(e.ownerDocument||e).body:wS(t)&&ES(t)?t:zS(t)}function BS(e,t,n){t===void 0&&(t=[]),n===void 0&&(n=!0);var r=zS(e),i=r===e.ownerDocument?.body,a=bS(r);if(i){var o=VS(a);return t.concat(a,a.visualViewport||[],ES(r)?r:[],o&&n?BS(o):[])}return t.concat(r,BS(r,[],n))}function VS(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function HS(e){var t=IS(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,i=wS(e),a=i?e.offsetWidth:n,o=i?e.offsetHeight:r,s=q9(n)!==a||q9(r)!==o;return s&&(n=a,r=o),{width:n,height:r,$:s}}function US(e){return CS(e)?e:e.contextElement}function WS(e){var t=US(e);if(!wS(t))return Y9(1);var n=t.getBoundingClientRect(),r=HS(t),i=r.width,a=r.height,o=r.$,s=(o?q9(n.width):n.width)/i,c=(o?q9(n.height):n.height)/a;return s&&Number.isFinite(s)||(s=1),c&&Number.isFinite(c)||(c=1),{x:s,y:c}}var GS=Y9(0);function KS(e){var t=bS(e);return PS()&&t.visualViewport?{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}:GS}function qS(e,t,n,r){t===void 0&&(t=!1),n===void 0&&(n=!1);var i=e.getBoundingClientRect(),a=US(e),o=Y9(1);t&&(r?CS(r)&&(o=WS(r)):o=WS(e));var s=function(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===bS(e)}(a,n,r)?KS(a):Y9(0),c=(i.left+s.x)/o.x,l=(i.top+s.y)/o.y,u=i.width/o.x,d=i.height/o.y;if(a&&r)for(var f=bS(a),p=CS(r)?bS(r):r,m=f,h=VS(m);h&&p!==m;){var g=WS(h),_=h.getBoundingClientRect(),v=IS(h),y=_.left+(h.clientLeft+parseFloat(v.paddingLeft))*g.x,b=_.top+(h.clientTop+parseFloat(v.paddingTop))*g.y;c*=g.x,l*=g.y,u*=g.x,d*=g.y,c+=y,l+=b,h=VS(m=bS(h))}return dS({width:u,height:d,x:c,y:l})}function JS(e,t){var n=LS(e).scrollLeft;return t?t.left+n:qS(xS(e)).left+n}function YS(e,t){var n=e.getBoundingClientRect();return{x:n.left+t.scrollLeft-JS(e,n),y:n.top+t.scrollTop}}function XS(e,t,n){var r;if(t===`viewport`||t===`layoutViewport`)r=function(e,t,n){n===void 0&&(n=`viewport`);var r=n===`layoutViewport`,i=bS(e),a=xS(e),o=i.visualViewport,s=a.clientWidth,c=a.clientHeight,l=0,u=0;if(o){var d=!PS()||t===`fixed`;r?d||(l=-o.offsetLeft,u=-o.offsetTop):(s=o.width,c=o.height,d&&(l=o.offsetLeft,u=o.offsetTop))}if(JS(a)<=0){var f=a.ownerDocument,p=f.body,m=getComputedStyle(p),h=f.compatMode===`CSS1Compat`&&parseFloat(m.marginLeft)+parseFloat(m.marginRight)||0,g=Math.abs(a.clientWidth-p.clientWidth-h),_=getComputedStyle(a).scrollbarGutter===`stable both-edges`?g/2:g;_<=25&&(s-=_)}return{width:s,height:c,x:l,y:u}}(e,n,t);else if(t===`document`)r=function(e){var t=LS(e),n=e.ownerDocument.body,r=K9(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),i=K9(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),a=-t.scrollLeft+JS(e),o=-t.scrollTop;return IS(n).direction===`rtl`&&(a+=K9(e.clientWidth,n.clientWidth)-r),{width:r,height:i,x:a,y:o}}(xS(e));else if(CS(t))r=function(e,t){var n=qS(e,!0,t===`fixed`),r=n.top+e.clientTop,i=n.left+e.clientLeft,a=WS(e);return{width:e.clientWidth*a.x,height:e.clientHeight*a.y,x:i*a.x,y:r*a.y}}(t,n);else{var i=KS(e);r={x:t.x-i.x,y:t.y-i.y,width:t.width,height:t.height}}return dS(r)}function ZS(e,t,n){var r=wS(t),i=xS(t),a=n===`fixed`,o=qS(e,!0,a,t),s={scrollLeft:0,scrollTop:0},c=Y9(0);if((r||!a)&&((yS(t)!==`body`||ES(i))&&(s=LS(t)),r)){var l=qS(t,!0,a,t);c.x=l.x+t.clientLeft,c.y=l.y+t.clientTop}!r&&i&&(c.x=JS(i));var u=!i||r||a?Y9(0):YS(i,s);return{x:o.left+s.scrollLeft-c.x-u.x,y:o.top+s.scrollTop-c.y-u.y,width:o.width,height:o.height}}function QS(e){return IS(e).position===`static`}function $S(e,t){if(!wS(e)||IS(e).position===`fixed`)return null;if(t)return t(e);var n=e.offsetParent;return xS(e)===n&&(n=n.ownerDocument.body),n}function eC(e,t){var n=bS(e);if(OS(e))return n;if(!wS(e)){for(var r=RS(e);r&&!FS(r);){if(CS(r)&&!QS(r))return r;r=RS(r)}return n}for(var i=$S(e,t);i&&DS(i)&&QS(i);)i=$S(i,t);return i&&FS(i)&&QS(i)&&!NS(i)?n:i||function(e){for(var t=RS(e);wS(t)&&!FS(t);){if(NS(t))return t;if(OS(t))return null;t=RS(t)}return null}(e)||n}var tC={convertOffsetParentRelativeRectToViewportRelativeRect:function(e){var t=e.elements,n=e.rect,r=e.offsetParent,i=e.strategy===`fixed`,a=xS(r),o=!!t&&OS(t.floating);if(r===a||o&&i)return n;var s={scrollLeft:0,scrollTop:0},c=Y9(1),l=Y9(0),u=wS(r);if((u||!i)&&((yS(r)!==`body`||ES(a))&&(s=LS(r)),u)){var d=qS(r);c=WS(r),l.x=d.x+r.clientLeft,l.y=d.y+r.clientTop}var f=!a||u||i?Y9(0):YS(a,s);return{width:n.width*c.x,height:n.height*c.y,x:n.x*c.x-s.scrollLeft*c.x+l.x+f.x,y:n.y*c.y-s.scrollTop*c.y+l.y+f.y}},getDocumentElement:xS,getClippingRect:function(e){for(var t=e.element,n=e.boundary,r=e.rootBoundary,i=e.strategy,a=[...n===`clippingAncestors`?OS(t)?[]:function(e,t){var n=t.get(e);if(n)return n;for(var r=BS(e,[],!1).filter(e=>CS(e)&&yS(e)!==`body`),i=null,a=IS(e).position===`fixed`,o=a?RS(e):e;CS(o)&&!FS(o);){var s=IS(o),c=NS(o),l=i?i.position:a?`fixed`:``;c||l!==`fixed`&&(l!==`absolute`||s.position!==`static`)?i=s:r=r.filter(e=>e!==o),o=RS(o)}return t.set(e,r),r}(t,this._c):[].concat(n),r],o=XS(t,a[0],i),s=o.top,c=o.right,l=o.bottom,u=o.left,d=1;d<a.length;d++){var f=XS(t,a[d],i);s=K9(f.top,s),c=G9(f.right,c),l=G9(f.bottom,l),u=K9(f.left,u)}return{width:c-u,height:l-s,x:u,y:s}},getOffsetParent:eC,getElementRects:function(){var e=Bv(function*(e){var t=this.getOffsetParent||eC,n=yield(0,this.getDimensions)(e.floating);return{reference:ZS(e.reference,yield t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}});return function(t){return e.apply(this,arguments)}}(),getClientRects:function(e){return e.getClientRects?Array.from(e.getClientRects()):[]},getDimensions:function(e){var t=HS(e);return{width:t.width,height:t.height}},getScale:WS,isElement:CS,isRTL:function(e){return IS(e).direction===`rtl`}};function nC(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function rC(e,t,n,r){r===void 0&&(r={});var i=r,a=i.ancestorScroll,o=a===void 0||a,s=i.ancestorResize,c=s===void 0||s,l=i.elementResize,u=l===void 0?typeof ResizeObserver==`function`:l,d=i.layoutShift,f=d===void 0?typeof IntersectionObserver==`function`:d,p=i.animationFrame,m=p!==void 0&&p,h=US(e),g=o||c?[...h?BS(h):[],...t?BS(t):[]]:[];g.forEach(e=>{o&&e.addEventListener(`scroll`,n),c&&e.addEventListener(`resize`,n)});var _,v=h&&f?function(e,t,n){var r,i=null,a=xS(e);function o(){var e;clearTimeout(r),(e=i)==null||e.disconnect(),i=null}function s(n,c){n===void 0&&(n=!1),c===void 0&&(c=1),o();var l=e.getBoundingClientRect(),u=l.left,d=l.top,f=l.width,p=l.height;if(n||t(),f&&p){var m={rootMargin:-J9(d)+`px `+-J9(a.clientWidth-(u+f))+`px `+-J9(a.clientHeight-(d+p))+`px `+-J9(u)+`px`,threshold:K9(0,G9(1,c))||1},h=!0;try{i=new IntersectionObserver(g,R(R({},m),{},{root:a.ownerDocument}))}catch{i=new IntersectionObserver(g,m)}i.observe(e)}function g(t){var n=t[0].intersectionRatio;if(!nC(l,e.getBoundingClientRect()))return s();if(n!==c){if(!h)return s();n?s(!1,n):r=setTimeout(()=>{s(!1,1e-7)},1e3)}h=!1}}var c=bS(e),l=()=>s(n);return c.addEventListener(`resize`,l),s(!0),()=>{c.removeEventListener(`resize`,l),o()}}(h,n,c):null,y=-1,b=null;u&&(b=new ResizeObserver(e=>{var r=Vv(e,1)[0];r&&r.target===h&&b&&t&&(b.unobserve(t),cancelAnimationFrame(y),y=requestAnimationFrame(()=>{var e;(e=b)==null||e.observe(t)})),n()}),h&&!m&&b.observe(h),t&&b.observe(t));var x=m?qS(e):null;return m&&function t(){var r=qS(e);x&&!nC(x,r)&&n(),x=r,_=requestAnimationFrame(t)}(),n(),()=>{var e;g.forEach(e=>{o&&e.removeEventListener(`scroll`,n),c&&e.removeEventListener(`resize`,n)}),v?.(),(e=b)==null||e.disconnect(),b=null,m&&cancelAnimationFrame(_)}}var iC=function(e){return e===void 0&&(e=0),{name:`offset`,options:e,fn:t=>Bv(function*(){var n,r=t.x,i=t.y,a=t.placement,o=t.middlewareData,s=yield function(e,t){return _S.apply(this,arguments)}(t,e);return a===o.offset?.placement&&(n=o.arrow)!=null&&n.alignmentOffset?{}:{x:r+s.x,y:i+s.y,data:R(R({},s),{},{placement:a})}})()}},aC=function(e){return e===void 0&&(e={}),{name:`shift`,options:e,fn:t=>Bv(function*(){var n=t.x,r=t.y,i=t.placement,a=t.platform,o=Z9(e,t),s=o.mainAxis,c=s===void 0||s,l=o.crossAxis,u=l!==void 0&&l,d=o.limiter,f=d===void 0?{fn:e=>({x:e.x,y:e.y})}:d,p=Lv(o,Fv),m={x:n,y:r},h=yield a.detectOverflow(t,p),g=nS(i),_=eS(g),v=m[_],y=m[g],b=(e,t)=>{return n=t+h[e===`y`?`top`:`left`],r=t,i=t-h[e===`y`?`bottom`:`right`],K9(n,G9(r,i));var n,r,i};c&&(v=b(_,v)),u&&(y=b(g,y));var x=f.fn(R(R({},t),{},{[_]:v,[g]:y}));return R(R({},x),{},{data:{x:x.x-n,y:x.y-r,enabled:{[_]:c,[g]:u}}})})()}},oC=function(e){return e===void 0&&(e={}),{name:`flip`,options:e,fn:t=>Bv(function*(){var n,r=t.placement,i=t.middlewareData,a=t.rects,o=t.initialPlacement,s=t.platform,c=t.elements,l=Z9(e,t),u=l.mainAxis,d=u===void 0||u,f=l.crossAxis,p=f===void 0||f,m=l.fallbackPlacements,h=l.fallbackStrategy,g=h===void 0?`bestFit`:h,_=l.fallbackAxisSideDirection,v=_===void 0?`none`:_,y=l.flipAlignment,b=y===void 0||y,x=Lv(l,Pv);if((n=i.arrow)!=null&&n.alignmentOffset)return{};var S=Q9(r),C=nS(o),w=Q9(o)===o,T=yield s.isRTL==null?void 0:s.isRTL(c.floating),E=m||(w||!b?[uS(o)]:function(e){var t=uS(e);return[iS(e),t,iS(t)]}(o)),ee=v!==`none`;!m&&ee&&E.push(...lS(o,b,v,T));var te=[o,...E],ne=yield s.detectOverflow(t,x),re=[],D=i.flip?.overflows||[];if(d&&re.push(ne[S]),p){var ie=function(e,t,n){n===void 0&&(n=!1);var r=$9(e),i=rS(e),a=tS(i),o=i===`x`?r===(n?`end`:`start`)?`right`:`left`:r===`start`?`bottom`:`top`;return t.reference[a]>t.floating[a]&&(o=uS(o)),[o,uS(o)]}(r,a,T);re.push(ne[ie[0]],ne[ie[1]])}if(D=[...D,{placement:r,overflows:re}],!re.every(e=>e<=0)){var ae=(i.flip?.index||0)+1,O=te[ae];if(O&&(p!==`alignment`||C===nS(O)||D.every(e=>nS(e.placement)!==C||e.overflows[0]>0)))return{data:{index:ae,overflows:D},reset:{placement:O}};var k=D.filter(e=>e.overflows[0]<=0).sort((e,t)=>e.overflows[1]-t.overflows[1])[0]?.placement;if(!k)switch(g){case`bestFit`:var oe=D.filter(e=>{if(ee){var t=nS(e.placement);return t===C||t===`y`}return!0}).map(e=>[e.placement,e.overflows.filter(e=>e>0).reduce((e,t)=>e+t,0)]).sort((e,t)=>e[1]-t[1])[0]?.[0];oe&&(k=oe);break;case`initialPlacement`:k=o}if(r!==k)return{reset:{placement:k}}}return{}})()}};function sC(e){var t,n,r={autoUpdate:!0},i=e,a=t=>R(R(R({},r),e||{}),t||{}),o=e=>{t&&n&&(i=a(e),((e,t,n)=>{var r=new Map,i=n??{},a=R(R(R({},tC),i.platform),{},{_c:r});return hS(e,t,R(R({},i),{},{platform:a}))})(t,n,i).then(e=>{var t;Object.assign(n.style,{position:e.strategy,left:`${e.x}px`,top:`${e.y}px`}),(t=i)!=null&&t.onComputed&&i.onComputed(e)}))},s=e=>{F6(e.subscribe(e=>{t===void 0?(t=e,o()):(Object.assign(t,e),o())}))};return[e=>{if(`subscribe`in e)return s(e),{};t=e,o()},(e,r)=>{var s;n=e,i=a(r),setTimeout(()=>o(r),0),o(r);var c=()=>{s&&=(s(),void 0)},l=function(){var e=(arguments.length>0&&arguments[0]!==void 0?arguments[0]:i||{}).autoUpdate;c(),!1!==e&&e6().then(()=>rC(t,n,()=>o(i),!0===e?{}:e))};return s=l(),{update(e){o(e),s=l(e)},destroy(){c()}}},o]}function cC(e){var t=e.loadOptions,n=e.filterText,r=e.items,i=e.multiple,a=e.value,o=e.itemId,s=e.groupBy,c=e.filterSelectedItems,l=e.itemFilter,u=e.convertStringItemsToObjects,d=e.filterGroupedItems,f=e.label;if(r&&t)return r;if(!r)return[];r&&r.length>0&&typeof r[0]!=`object`&&(r=u(r));var p=r.filter(e=>{var t=l(e[f],n,e);return t&&i&&a!=null&&a.length&&(t=!a.some(t=>!!c&&t[o]===e[o])),t});return s&&(p=d(p)),p}function lC(e){return uC.apply(this,arguments)}function uC(){return(uC=Bv(function*(e){var t=e.dispatch,n=e.loadOptions,r=e.convertStringItemsToObjects,i=yield n(e.filterText).catch(e=>{console.warn(`svelte-select loadOptions error :>> `,e),t(`error`,{type:`loadOptions`,details:e})});if(i&&!i.cancelled)return i?(i&&i.length>0&&typeof i[0]!=`object`&&(i=r(i)),t(`loaded`,{items:i})):i=[],{filteredItems:i,loading:!1,focused:!0,listOpen:!0}})).apply(this,arguments)}yx(`
  svg.svelte-1kxu7be {
      width: var(--chevron-icon-width, 20px);
      height: var(--chevron-icon-width, 20px);
      color: var(--chevron-icon-colour, currentColor);
  }
`);var dC=h6(`<svg width="100%" height="100%" viewBox="0 0 20 20" focusable="false" aria-hidden="true" class="svelte-1kxu7be"><path fill="currentColor" d="M4.516 7.548c0.436-0.446 1.043-0.481 1.576 0l3.908 3.747
          3.908-3.747c0.533-0.481 1.141-0.446 1.574 0 0.436 0.445 0.408 1.197 0
          1.615-0.406 0.418-4.695 4.502-4.695 4.502-0.217 0.223-0.502
          0.335-0.787 0.335s-0.57-0.112-0.789-0.335c0
          0-4.287-4.084-4.695-4.502s-0.436-1.17 0-1.615z"></path></svg>`);yx(`
    svg.svelte-1hraxrc {
        width: var(--clear-icon-width, 20px);
        height: var(--clear-icon-width, 20px);
        color: var(--clear-icon-color, currentColor);
    }
`);var fC=h6(`<svg width="100%" height="100%" viewBox="-2 -2 50 50" focusable="false" aria-hidden="true" role="presentation" class="svelte-1hraxrc"><path fill="currentColor" d="M34.923,37.251L24,26.328L13.077,37.251L9.436,33.61l10.923-10.923L9.436,11.765l3.641-3.641L24,19.047L34.923,8.124
    l3.641,3.641L27.641,22.688L38.564,33.61L34.923,37.251z"></path></svg>`);function pC(e){Z(e,fC())}yx(`
    .loading.svelte-y9fi5p {
        width: var(--spinner-width, 20px);
        height: var(--spinner-height, 20px);
        color: var(--spinner-color, var(--icons-color));
        animation: svelte-y9fi5p-rotate 0.75s linear infinite;
        transform-origin: center center;
        transform: none;
    }

    .circle_path.svelte-y9fi5p {
        stroke-dasharray: 90;
        stroke-linecap: round;
    }

    @keyframes svelte-y9fi5p-rotate {
        100% {
            transform: rotate(360deg);
        }
    }
`);var mC=h6(`<svg class="loading svelte-y9fi5p" viewBox="25 25 50 50"><circle class="circle_path svelte-y9fi5p" cx="50" cy="50" r="20" fill="none" stroke="currentColor" stroke-width="5" stroke-miterlimit="10"></circle></svg>`);yx(`
    .svelte-select.svelte-1ul7oo4 {
        /* deprecating camelCase custom props in favour of kebab-case for v5 */
        --borderRadius: var(--border-radius);
        --clearSelectColor: var(--clear-select-color);
        --clearSelectWidth: var(--clear-select-width);
        --disabledBackground: var(--disabled-background);
        --disabledBorderColor: var(--disabled-border-color);
        --disabledColor: var(--disabled-color);
        --disabledPlaceholderColor: var(--disabled-placeholder-color);
        --disabledPlaceholderOpacity: var(--disabled-placeholder-opacity);
        --errorBackground: var(--error-background);
        --errorBorder: var(--error-border);
        --groupItemPaddingLeft: var(--group-item-padding-left);
        --groupTitleColor: var(--group-title-color);
        --groupTitleFontSize: var(--group-title-font-size);
        --groupTitleFontWeight: var(--group-title-font-weight);
        --groupTitlePadding: var(--group-title-padding);
        --groupTitleTextTransform: var(--group-title-text-transform);
        --groupTitleBorderColor: var(--group-title-border-color);
        --groupTitleBorderWidth: var(--group-title-border-width);
        --groupTitleBorderStyle: var(--group-title-border-style);
        --indicatorColor: var(--chevron-color);
        --indicatorHeight: var(--chevron-height);
        --indicatorWidth: var(--chevron-width);
        --inputColor: var(--input-color);
        --inputLeft: var(--input-left);
        --inputLetterSpacing: var(--input-letter-spacing);
        --inputMargin: var(--input-margin);
        --inputPadding: var(--input-padding);
        --itemActiveBackground: var(--item-active-background);
        --itemColor: var(--item-color);
        --itemFirstBorderRadius: var(--item-first-border-radius);
        --itemHoverBG: var(--item-hover-bg);
        --itemHoverColor: var(--item-hover-color);
        --itemIsActiveBG: var(--item-is-active-bg);
        --itemIsActiveColor: var(--item-is-active-color);
        --itemIsNotSelectableColor: var(--item-is-not-selectable-color);
        --itemPadding: var(--item-padding);
        --listBackground: var(--list-background);
        --listBorder: var(--list-border);
        --listBorderRadius: var(--list-border-radius);
        --listEmptyColor: var(--list-empty-color);
        --listEmptyPadding: var(--list-empty-padding);
        --listEmptyTextAlign: var(--list-empty-text-align);
        --listMaxHeight: var(--list-max-height);
        --listPosition: var(--list-position);
        --listShadow: var(--list-shadow);
        --listZIndex: var(--list-z-index);
        --multiItemBG: var(--multi-item-bg);
        --multiItemBorderRadius: var(--multi-item-border-radius);
        --multiItemDisabledHoverBg: var(--multi-item-disabled-hover-bg);
        --multiItemDisabledHoverColor: var(--multi-item-disabled-hover-color);
        --multiItemHeight: var(--multi-item-height);
        --multiItemMargin: var(--multi-item-margin);
        --multiItemPadding: var(--multi-item-padding);
        --multiSelectInputMargin: var(--multi-select-input-margin);
        --multiSelectInputPadding: var(--multi-select-input-padding);
        --multiSelectPadding: var(--multi-select-padding);
        --placeholderColor: var(--placeholder-color);
        --placeholderOpacity: var(--placeholder-opacity);
        --selectedItemPadding: var(--selected-item-padding);
        --spinnerColor: var(--spinner-color);
        --spinnerHeight: var(--spinner-height);
        --spinnerWidth: var(--spinner-width);

        --internal-padding: 0 0 0 16px;

        border: var(--border, 1px solid #d8dbdf);
        border-radius: var(--border-radius, 6px);
        min-height: var(--height, 42px);
        position: relative;
        display: flex;
        align-items: stretch;
        padding: var(--padding, var(--internal-padding));
        background: var(--background, #fff);
        margin: var(--margin, 0);
        width: var(--width, 100%);
        font-size: var(--font-size, 16px);
        max-height: var(--max-height);
    }

    .svelte-1ul7oo4 {
        box-sizing: var(--box-sizing, border-box);
    }

    .svelte-select.svelte-1ul7oo4:hover {
        border: var(--border-hover, 1px solid #b2b8bf);
    }

    .value-container.svelte-1ul7oo4 {
        display: flex;
        flex: 1 1 0%;
        flex-wrap: wrap;
        align-items: center;
        gap: 5px 10px;
        padding: var(--value-container-padding, 5px 0);
        position: relative;
        overflow: var(--value-container-overflow, hidden);
        align-self: stretch;
    }

    .prepend.svelte-1ul7oo4,
    .indicators.svelte-1ul7oo4 {
        display: flex;
        flex-shrink: 0;
        align-items: center;
    }

    .indicators.svelte-1ul7oo4 {
        position: var(--indicators-position);
        top: var(--indicators-top);
        right: var(--indicators-right);
        bottom: var(--indicators-bottom);
    }

    input.svelte-1ul7oo4 {
        position: absolute;
        cursor: default;
        border: none;
        color: var(--input-color, var(--item-color));
        padding: var(--input-padding, 0);
        letter-spacing: var(--input-letter-spacing, inherit);
        margin: var(--input-margin, 0);
        min-width: 10px;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        background: transparent;
        font-size: var(--font-size, 16px);
    }

    .svelte-1ul7oo4:not(.multi) > .value-container:where(.svelte-1ul7oo4) > input:where(.svelte-1ul7oo4) {
        width: 100%;
        height: 100%;
    }

    input.svelte-1ul7oo4::placeholder {
        color: var(--placeholder-color, #78848f);
        opacity: var(--placeholder-opacity, 1);
    }

    input.svelte-1ul7oo4:focus {
        outline: none;
    }

    .svelte-select.focused.svelte-1ul7oo4 {
        border: var(--border-focused, 1px solid #006fe8);
        border-radius: var(--border-radius-focused, var(--border-radius, 6px));
    }

    .disabled.svelte-1ul7oo4 {
        background: var(--disabled-background, #ebedef);
        border-color: var(--disabled-border-color, #ebedef);
        color: var(--disabled-color, #c1c6cc);
    }

    .disabled.svelte-1ul7oo4 input:where(.svelte-1ul7oo4)::placeholder {
        color: var(--disabled-placeholder-color, #c1c6cc);
        opacity: var(--disabled-placeholder-opacity, 1);
    }

    .selected-item.svelte-1ul7oo4 {
        position: relative;
        overflow: var(--selected-item-overflow, hidden);
        padding: var(--selected-item-padding, 0 20px 0 0);
        text-overflow: ellipsis;
        white-space: nowrap;
        color: var(--selected-item-color, inherit);
        font-size: var(--font-size, 16px);
    }

    .multi.svelte-1ul7oo4 .selected-item:where(.svelte-1ul7oo4) {
        position: absolute;
        line-height: var(--height, 42px);
        height: var(--height, 42px);
    }

    .selected-item.svelte-1ul7oo4:focus {
        outline: none;
    }

    .hide-selected-item.svelte-1ul7oo4 {
        opacity: 0;
    }

    .icon.svelte-1ul7oo4 {
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .clear-select.svelte-1ul7oo4 {
        all: unset;
        display: flex;
        align-items: center;
        justify-content: center;
        width: var(--clear-select-width, 40px);
        height: var(--clear-select-height, 100%);
        color: var(--clear-select-color, var(--icons-color));
        margin: var(--clear-select-margin, 0);
        pointer-events: all;
        flex-shrink: 0;
    }

    .clear-select.svelte-1ul7oo4:focus {
        outline: var(--clear-select-focus-outline, 1px solid #006fe8);
    }

    .loading.svelte-1ul7oo4 {
        width: var(--loading-width, 40px);
        height: var(--loading-height);
        color: var(--loading-color, var(--icons-color));
        margin: var(--loading--margin, 0);
        flex-shrink: 0;
    }

    .chevron.svelte-1ul7oo4 {
        width: var(--chevron-width, 40px);
        height: var(--chevron-height, 40px);
        background: var(--chevron-background, transparent);
        pointer-events: var(--chevron-pointer-events, none);
        color: var(--chevron-color, var(--icons-color));
        border: var(--chevron-border, 0 0 0 1px solid #d8dbdf);
        flex-shrink: 0;
    }

    .multi.svelte-1ul7oo4 {
        padding: var(--multi-select-padding, var(--internal-padding));
    }

    .multi.svelte-1ul7oo4 input:where(.svelte-1ul7oo4) {
        padding: var(--multi-select-input-padding, 0);
        position: relative;
        margin: var(--multi-select-input-margin, 5px 0);
        flex: 1 1 40px;
    }

    .svelte-select.error.svelte-1ul7oo4 {
        border: var(--error-border, 1px solid #ff2d55);
        background: var(--error-background, #fff);
    }

    .a11y-text.svelte-1ul7oo4 {
        z-index: 9999;
        border: 0px;
        clip: rect(1px, 1px, 1px, 1px);
        height: 1px;
        width: 1px;
        position: absolute;
        overflow: hidden;
        padding: 0px;
        white-space: nowrap;
    }

    .multi-item.svelte-1ul7oo4 {
        background: var(--multi-item-bg, #ebedef);
        margin: var(--multi-item-margin, 0);
        outline: var(--multi-item-outline, 1px solid #ddd);
        border-radius: var(--multi-item-border-radius, 4px);
        height: var(--multi-item-height, 25px);
        line-height: var(--multi-item-height, 25px);
        display: flex;
        cursor: default;
        padding: var(--multi-item-padding, 0 5px);
        overflow: hidden;
        gap: var(--multi-item-gap, 4px);
        outline-offset: -1px;
        max-width: var(--multi-max-width, none);
        color: var(--multi-item-color, var(--item-color));
    }

    .multi-item.disabled.svelte-1ul7oo4:hover {
        background: var(--multi-item-disabled-hover-bg, #ebedef);
        color: var(--multi-item-disabled-hover-color, #c1c6cc);
    }

    .multi-item-text.svelte-1ul7oo4 {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .multi-item-clear.svelte-1ul7oo4 {
        display: flex;
        align-items: center;
        justify-content: center;
        --clear-icon-color: var(--multi-item-clear-icon-color, #000);
    }

    .multi-item.active.svelte-1ul7oo4 {
        outline: var(--multi-item-active-outline, 1px solid #006fe8);
    }

    .svelte-select-list.svelte-1ul7oo4 {
        box-shadow: var(--list-shadow, 0 2px 3px 0 rgba(44, 62, 80, 0.24));
        border-radius: var(--list-border-radius, 4px);
        max-height: var(--list-max-height, 252px);
        overflow-y: auto;
        background: var(--list-background, #fff);
        position: var(--list-position, absolute);
        z-index: var(--list-z-index, 2);
        border: var(--list-border);
    }

    .prefloat.svelte-1ul7oo4 {
        opacity: 0;
        pointer-events: none;
    }

    .list-group-title.svelte-1ul7oo4 {
        color: var(--group-title-color, #8f8f8f);
        cursor: default;
        font-size: var(--group-title-font-size, 16px);
        font-weight: var(--group-title-font-weight, 600);
        height: var(--height, 42px);
        line-height: var(--height, 42px);
        padding: var(--group-title-padding, 0 20px);
        text-overflow: ellipsis;
        overflow-x: hidden;
        white-space: nowrap;
        text-transform: var(--group-title-text-transform, uppercase);
        border-width: var(--group-title-border-width, medium);
        border-style: var(--group-title-border-style, none);
        border-color: var(--group-title-border-color, color);
    }

    .empty.svelte-1ul7oo4 {
        text-align: var(--list-empty-text-align, center);
        padding: var(--list-empty-padding, 20px 0);
        color: var(--list-empty-color, #78848f);
    }

    .item.svelte-1ul7oo4 {
        cursor: default;
        height: var(--item-height, var(--height, 42px));
        line-height: var(--item-line-height, var(--height, 42px));
        padding: var(--item-padding, 0 20px);
        color: var(--item-color, inherit);
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap;
        transition: var(--item-transition, all 0.2s);
        align-items: center;
        width: 100%;
    }

    .item.group-item.svelte-1ul7oo4 {
        padding-left: var(--group-item-padding-left, 40px);
    }

    .item.svelte-1ul7oo4:active {
        background: var(--item-active-background, #b9daff);
    }

    .item.active.svelte-1ul7oo4 {
        background: var(--item-is-active-bg, #007aff);
        color: var(--item-is-active-color, #fff);
    }

    .item.first.svelte-1ul7oo4 {
        border-radius: var(--item-first-border-radius, 4px 4px 0 0);
    }

    .item.hover.svelte-1ul7oo4:not(.active) {
        background: var(--item-hover-bg, #e7f2ff);
        color: var(--item-hover-color, inherit);
    }

    .item.not-selectable.svelte-1ul7oo4,
    .item.hover.item.not-selectable.svelte-1ul7oo4,
    .item.active.item.not-selectable.svelte-1ul7oo4,
    .item.not-selectable.svelte-1ul7oo4:active {
        color: var(--item-is-not-selectable-color, #999);
        background: transparent;
    }

    .required.svelte-1ul7oo4 {
        opacity: 0;
        z-index: -1;
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
    }
`);var hC=X(`<div class="list-item svelte-1ul7oo4" tabindex="-1" role="none"><div><!></div></div>`),gC=X(`<div class="empty svelte-1ul7oo4">No options</div>`),_C=X(`<div role="none"><!> <!> <!></div>`),vC=X(`<span id="aria-selection" class="svelte-1ul7oo4"> </span> <span id="aria-context" class="svelte-1ul7oo4"> </span>`,1),yC=X(`<div class="multi-item-clear svelte-1ul7oo4"><!></div>`),bC=X(`<div role="none"><span class="multi-item-text svelte-1ul7oo4"><!></span> <!></div>`),xC=X(`<div><!></div>`),SC=X(`<div class="icon loading svelte-1ul7oo4" aria-hidden="true"><!></div>`),CC=X(`<button type="button" class="icon clear-select svelte-1ul7oo4"><!></button>`),wC=X(`<div class="icon chevron svelte-1ul7oo4" aria-hidden="true"><!></div>`),TC=X(`<input type="hidden" class="svelte-1ul7oo4"/>`),EC=X(`<select class="required svelte-1ul7oo4" required="" tabindex="-1" aria-hidden="true"></select>`),DC=X(`<div role="none"><!> <span aria-live="polite" aria-atomic="false" aria-relevant="additions text" class="a11y-text svelte-1ul7oo4"><!></span> <div class="prepend svelte-1ul7oo4"><!></div> <div class="value-container svelte-1ul7oo4"><!> <input/></div> <div class="indicators svelte-1ul7oo4"><!> <!> <!></div> <!> <!></div>`);function OC(e,t){var n=function(e){var t={};for(var n in e.children&&(t.default=!0),e.$$slots)t[n]=!0;return t}(t);t2(t,!1);var r,i=B(),a=B(),o=B(),s=B(),c=B(),l=B(),u=B(),d=B(),f=B(),p=I6(),m=$(t,`justValue`,12,null),h=$(t,`filter`,8,cC),g=$(t,`getItems`,8,lC),_=$(t,`id`,8,null),v=$(t,`name`,8,null),y=$(t,`container`,12,void 0),b=$(t,`input`,12,void 0),x=$(t,`multiple`,8,!1),S=$(t,`multiFullItemClearable`,8,!1),C=$(t,`disabled`,8,!1),w=$(t,`focused`,12,!1),T=$(t,`value`,12,null),E=$(t,`filterText`,12,``),ee=$(t,`placeholder`,8,`Please select`),te=$(t,`placeholderAlwaysShow`,8,!1),ne=$(t,`items`,12,null),re=$(t,`label`,8,`label`),D=$(t,`itemFilter`,8,(e,t,n)=>`${e}`.toLowerCase().includes(t.toLowerCase())),ie=$(t,`groupBy`,8,void 0),ae=$(t,`groupFilter`,8,e=>e),O=$(t,`groupHeaderSelectable`,8,!1),k=$(t,`itemId`,8,`value`),oe=$(t,`loadOptions`,8,void 0),se=$(t,`containerStyles`,8,``),ce=$(t,`hasError`,8,!1),le=$(t,`filterSelectedItems`,8,!0),ue=$(t,`required`,8,!1),de=$(t,`closeListOnChange`,8,!0),fe=$(t,`clearFilterTextOnBlur`,8,!0),pe=$(t,`createGroupHeaderItem`,8,(e,t)=>({value:e,[re()]:e})),me=()=>K(u),he=$(t,`searchable`,8,!0),ge=$(t,`inputStyles`,8,``),A=$(t,`clearable`,8,!0),_e=$(t,`loading`,12,!1),j=$(t,`listOpen`,12,!1),ve=$(t,`debounce`,8,function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1;clearTimeout(r),r=setTimeout(e,t)}),ye=$(t,`debounceWait`,8,300),M=$(t,`hideEmptyState`,8,!1),N=$(t,`inputAttributes`,24,()=>({})),P=$(t,`listAutoWidth`,8,!0),be=$(t,`showChevron`,8,!1),xe=$(t,`listOffset`,8,5),Se=$(t,`hoverItemIndex`,12,0),Ce=$(t,`floatingConfig`,24,()=>({})),we=$(t,`class`,8,``),Te=B(),Ee=B(),De=B(),Oe=B(),ke=B();function Ae(e){return e.map((e,t)=>({index:t,value:e,label:`${e}`}))}function je(e){var t=[],n={};e.forEach(e=>{var r=ie()(e);t.includes(r)||(t.push(r),n[r]=[],r&&n[r].push(Object.assign(pe()(r,e),{id:r,groupHeader:!0,selectable:O()}))),n[r].push(Object.assign({groupItem:!!r},e))});var r=[];return ae()(t).forEach(e=>{n[e]&&r.push(...n[e])}),r}function Me(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0,t=arguments.length>1?arguments[1]:void 0;Se(e<0?0:e),!t&&ie()&&K(u)[Se()]&&!K(u)[Se()].selectable&&Qe(1)}function Ne(){var e=!0;if(T()){var t=[],n=[];T().forEach(r=>{t.includes(r[k()])?e=!1:(t.push(r[k()]),n.push(r))}),e||T(n)}return e}function Pe(e){var t=e?e[k()]:T()[k()];return ne().find(e=>e[k()]===t)}function Fe(e){return Ie.apply(this,arguments)}function Ie(){return(Ie=Bv(function*(e){var t=T()[e];T().length===1?T(void 0):T(T().filter(e=>e!==t)),p(`clear`,t)})).apply(this,arguments)}function F(e){if(w())switch(e.stopPropagation(),e.key){case`Escape`:e.preventDefault(),He();break;case`Enter`:if(e.preventDefault(),j()){if(K(u).length===0)break;var t=K(u)[Se()];if(T()&&!x()&&T()[k()]===t[k()]){He();break}Xe(K(u)[Se()])}break;case`ArrowDown`:e.preventDefault(),j()?Qe(1):(j(!0),V(Te,void 0));break;case`ArrowUp`:e.preventDefault(),j()?Qe(-1):(j(!0),V(Te,void 0));break;case`Tab`:if(j()&&w()){if(K(u).length===0||T()&&T()[k()]===K(u)[Se()][k()])return He();e.preventDefault(),Xe(K(u)[Se()]),He()}break;case`Backspace`:if(!x()||E().length>0)return;if(x()&&T()&&T().length>0){if(Fe(K(Te)===void 0?T().length-1:K(Te)),K(Te)===0||K(Te)===void 0)break;V(Te,T().length>K(Te)?K(Te)-1:void 0)}break;case`ArrowLeft`:if(!T()||!x()||E().length>0)return;K(Te)===void 0?V(Te,T().length-1):T().length>K(Te)&&K(Te)!==0&&V(Te,K(Te)-1);break;case`ArrowRight`:if(!T()||!x()||E().length>0||K(Te)===void 0)return;K(Te)===T().length-1?V(Te,void 0):K(Te)<T().length-1&&V(Te,K(Te)+1)}}function Le(e){var t;w()&&b()===document?.activeElement||(e&&p(`focus`,e),(t=b())==null||t.focus(),w(!0))}function Re(e){return ze.apply(this,arguments)}function ze(){return(ze=Bv(function*(e){var t;Ye||(j()||w())&&(p(`blur`,e),He(),w(!1),V(Te,void 0),(t=b())==null||t.blur())})).apply(this,arguments)}function Be(){if(!C())return E().length>0?j(!0):void j(!j())}function Ve(){p(`clear`,T()),T(void 0),He(),Le()}function He(){fe()&&E(``),j(!1)}L6(Bv(function*(){V(Ee,T()),V(De,E()),V(Oe,x())})),P6(()=>{j()&&w(!0),w()&&b()&&b().focus()});var Ue=$(t,`ariaValues`,8,e=>`Option ${e}, selected.`),We=$(t,`ariaListOpen`,8,(e,t)=>`You are currently focused on option ${e}. There are ${t} results available.`),Ge=$(t,`ariaFocused`,8,()=>`Select is focused, type to refine list, press down to open the menu.`),Ke,qe=B(null);function Je(){clearTimeout(Ke),Ke=setTimeout(()=>{Ye=!1},100)}F6(()=>{var e;(e=K(qe))==null||e.remove()});var Ye=!1;function Xe(e){e&&!1!==e.selectable&&function(e){if(e){E(``);var t=Object.assign({},e);if(t.groupHeader&&!t.selectable)return;T(x()?T()?T().concat([t]):[t]:T(t)),setTimeout(()=>{de()&&He(),V(Te,void 0),p(`change`,T()),p(`select`,e)})}}(e)}function Ze(e){Ye||Se(e)}function Qe(e){if(K(u).filter(e=>!Object.hasOwn(e,`selectable`)||!0===e.selectable).length===0)return Se(0);e>0&&Se()===K(u).length-1?Se(0):e<0&&Se()===0?Se(K(u).length-1):Se(Se()+e);var t=K(u)[Se()];t&&!1===t.selectable&&(e!==1&&e!==-1||Qe(e))}function $e(e,t,n){if(!x())return t&&t[n]===e[n]}var et=nt,tt=nt;function nt(e){return{update(t){t.scroll&&(Je(),e.scrollIntoView({behavior:`auto`,block:`nearest`}))}}}var rt=B({strategy:`absolute`,placement:`bottom-start`,middleware:[iC(xe()),oC(),aC()],autoUpdate:!1}),it=Vv(sC(K(rt)),3),at=it[0],ot=it[1],st=it[2],ct=B(!0);W(()=>(J(ne()),J(T())),()=>{ne(),T()&&function(){typeof T()==`string`?T((ne()||[]).find(e=>e[k()]===T())||{[k()]:T(),label:T()}):x()&&Array.isArray(T())&&T().length>0&&T(T().map(e=>typeof e==`string`?{value:e,label:e}:e))}()}),W(()=>(J(N()),J(he())),()=>{!N()&&he()||(V(ke,Object.assign({autocapitalize:`none`,autocomplete:`off`,autocorrect:`off`,spellcheck:!1,tabindex:0,type:`text`,"aria-autocomplete":`list`},N())),_()&&Y4(ke,K(ke).id=_()),he()||Y4(ke,K(ke).readonly=!0))}),W(()=>J(x()),()=>{x()&&T()&&(Array.isArray(T())?T([...T()]):T([T()]))}),W(()=>(K(Oe),J(x())),()=>{K(Oe)&&!x()&&T()&&T(null)}),W(()=>(J(x()),J(T())),()=>{x()&&T()&&T().length>1&&Ne()}),W(()=>J(T()),()=>{T()&&(x()?JSON.stringify(T())!==JSON.stringify(K(Ee))&&Ne()&&p(`input`,T()):K(Ee)&&JSON.stringify(T()[k()])===JSON.stringify(K(Ee)[k()])||p(`input`,T()))}),W(()=>(J(T()),J(x()),K(Ee)),()=>{!T()&&x()&&K(Ee)&&p(`input`,T())}),W(()=>(J(w()),J(b())),()=>{!w()&&b()&&He()}),W(()=>(J(E()),K(De)),()=>{E()!==K(De)&&(oe()||E().length!==0)&&(oe()?ve()(Bv(function*(){_e(!0);var e=yield g()({dispatch:p,loadOptions:oe(),convertStringItemsToObjects:Ae,filterText:E()});e?(_e(e.loading),j(j()?e.listOpen:E().length>0),w(j()&&e.focused),ne(ie()?je(e.filteredItems):e.filteredItems)):(_e(!1),w(!0),j(!0))}),ye()):(j(!0),x()&&V(Te,void 0)))}),W(()=>(J(h()),J(oe()),J(E()),J(ne()),J(x()),J(T()),J(k()),J(ie()),J(re()),J(le()),J(D())),()=>{V(u,h()({loadOptions:oe(),filterText:E(),items:ne(),multiple:x(),value:T(),itemId:k(),groupBy:ie(),label:re(),filterSelectedItems:le(),itemFilter:D(),convertStringItemsToObjects:Ae,filterGroupedItems:je}))}),W(()=>(J(x()),J(j()),J(T()),K(u)),()=>{!x()&&j()&&T()&&K(u)&&Me(K(u).findIndex(e=>e[k()]===T()[k()]),!0)}),W(()=>(J(j()),J(x())),()=>{j()&&x()&&Se(0)}),W(()=>J(E()),()=>{E()&&Se(0)}),W(()=>J(Se()),()=>{p(`hoverItem`,Se())}),W(()=>(J(x()),J(T())),()=>{V(i,x()?T()&&T().length>0:T())}),W(()=>(K(i),J(E())),()=>{V(a,K(i)&&E().length>0)}),W(()=>(K(i),J(A()),J(C()),J(_e())),()=>{V(o,K(i)&&A()&&!C()&&!_e())}),W(()=>(J(te()),J(x()),J(ee()),J(T())),()=>{V(s,te()&&x()||x()&&T()?.length===0?ee():T()?``:ee())}),W(()=>(J(T()),J(x())),()=>{var e,t;V(c,T()?(e=x(),t=void 0,t=e&&T().length>0?T().map(e=>e[re()]).join(`, `):T()[re()],Ue()(t)):``)}),W(()=>(K(u),J(Se()),J(w()),J(j())),()=>{V(l,function(){if(!K(u)||K(u).length===0)return``;var e=K(u)[Se()];if(j()&&e){var t=K(u)?K(u).length:0;return We()(e[re()],t)}return Ge()()}((K(u),Se(),w(),j())))}),W(()=>J(ne()),()=>{(function(e){e&&e.length!==0&&!e.some(e=>typeof e!=`object`)&&T()&&(x()?!T().some(e=>!e||!e[k()]):T()[k()])&&(Array.isArray(T())?T(T().map(e=>Pe(e)||e)):T(Pe()||T()))})(ne())}),W(()=>(J(x()),J(T()),J(k())),()=>{m((x(),T(),k(),x()?T()?T().map(e=>e[k()]):null:T()?T()[k()]:T()))}),W(()=>(J(x()),K(Ee),J(T())),()=>{x()||!K(Ee)||T()||p(`input`,T())}),W(()=>(J(j()),K(u),J(x()),J(T())),()=>{j()&&K(u)&&!x()&&!T()&&Me()}),W(()=>K(u),()=>{(function(e){j()&&p(`filter`,e)})(K(u))}),W(()=>(J(y()),J(Ce()),K(rt)),()=>{y()&&Ce()&&st(Object.assign(K(rt),Ce()))}),W(()=>K(qe),()=>{V(d,!!K(qe))}),W(()=>(K(qe),J(j())),()=>{(function(e,t){if(!e||!t)return V(ct,!0);setTimeout(()=>{V(ct,!1)},0)})(K(qe),j())}),W(()=>(J(j()),J(y()),K(qe)),()=>{var e;j()&&y()&&K(qe)&&(e=y().getBoundingClientRect().width,Y4(qe,K(qe).style.width=P()?e+`px`:`auto`))}),W(()=>J(Se()),()=>{V(f,Se())}),W(()=>(J(b()),J(j()),J(w())),()=>{b()&&j()&&!w()&&Le()}),W(()=>(J(y()),J(Ce())),()=>{y()&&Ce()?.autoUpdate===void 0&&Y4(rt,K(rt).autoUpdate=!0)}),h3();var lt={getFilteredItems:me,handleClear:Ve};Pb();var ut,dt=DC();Y(`click`,B4,function(e){var t;j()||w()||!y()||y().contains(e.target)||(t=K(qe))!=null&&t.contains(e.target)||Re()}),Y(`keydown`,B4,F);var ft=H(dt),pt=e=>{var r,i=_C(),a=H(i),o=e=>{var n=_6();X6(o3(n),t,`list-prepend`,{},null),Z(e,n)};Q(a,e=>{q(()=>n[`list-prepend`])&&e(o)});var s=U(a,2),c=e=>{var n=_6();X6(o3(n),t,`list`,{get filteredItems(){return K(u)}},null),Z(e,n)},l=e=>{var n=_6();W6(o3(n),1,()=>K(u),H6,(e,n,r)=>{var i,a=hC(),o=H(a);X6(H(o),t,`item`,{get item(){return K(n)},index:r},e=>{var t=g6();G(()=>S6(t,(K(n),J(re()),q(()=>K(n)?.[re()])))),Z(e,t)}),Q6(o,(e,t)=>et?.(e),()=>({scroll:$e(K(n),T(),k()),listDom:K(d)})),Q6(o,(e,t)=>tt?.(e),()=>({scroll:K(f)===r,listDom:K(d)})),G(e=>i=ab(o,1,`item svelte-1ul7oo4`,null,i,e),[()=>{var e;return{"list-group-title":K(n).groupHeader,active:$e(K(n),T(),k()),first:(e=r,e===0),hover:Se()===r,"group-item":K(n).groupItem,"not-selectable":!1===K(n)?.selectable}}]),Y(`mouseover`,a,()=>Ze(r)),Y(`focus`,a,()=>Ze(r)),Y(`click`,a,Mb(()=>function(e){var t=e.item,n=e.i;if(!1!==t?.selectable)return T()&&!x()&&T()[k()]===t[k()]?He():void(function(e){return e.groupHeader&&e.selectable||e.selectable||!e.hasOwnProperty(`selectable`)}(t)&&(Se(n),Xe(t)))}({item:K(n),i:r}))),Y(`keydown`,a,Nb(Mb(function(e){Lb.call(this,t,e)}))),Z(e,a)}),Z(e,n)},p=e=>{var n=_6();X6(o3(n),t,`empty`,{},e=>{Z(e,gC())}),Z(e,n)};Q(s,e=>{q(()=>n.list)?e(c):(K(u),q(()=>K(u).length>0)?e(l,1):M()||e(p,2))});var m=U(s,2),h=e=>{var n=_6();X6(o3(n),t,`list-append`,{},null),Z(e,n)};Q(m,e=>{q(()=>n[`list-append`])&&e(h)}),Q6(i,e=>ot?.(e)),jb(i,e=>V(qe,e),()=>K(qe)),m3(()=>Y(`scroll`,i,Je)),m3(()=>Y(`pointerup`,i,Nb(Mb(function(e){Lb.call(this,t,e)})))),m3(()=>Y(`mousedown`,i,Nb(Mb(function(e){Lb.call(this,t,e)})))),G(()=>r=ab(i,1,`svelte-select-list svelte-1ul7oo4`,null,r,{prefloat:K(ct)})),Z(e,i)};Q(ft,e=>{j()&&e(pt)});var mt=U(ft,2),ht=H(mt),gt=e=>{var t=vC(),n=o3(t),r=H(n),i=H(U(n,2));G(()=>{S6(r,K(c)),S6(i,K(l))}),Z(e,t)};Q(ht,e=>{w()&&e(gt)});var _t=U(mt,2);X6(H(_t),t,`prepend`,{},null);var vt=U(_t,2),yt=H(vt),bt=e=>{var n=_6(),r=o3(n),i=e=>{var n=_6();W6(o3(n),1,T,H6,(e,n,r)=>{var i,a=bC(),o=H(a);X6(H(o),t,`selection`,{get selection(){return K(n)},index:r},e=>{var t=g6();G(()=>S6(t,(K(n),J(re()),q(()=>K(n)[re()])))),Z(e,t)});var s=U(o,2),c=e=>{var n=yC();X6(H(n),t,`multi-clear-icon`,{},e=>{pC(e)}),Y(`pointerup`,n,Nb(Mb(()=>Fe(r)))),Z(e,n)};Q(s,e=>{C()||S()||!pC||e(c)}),G(()=>i=ab(a,1,`multi-item svelte-1ul7oo4`,null,i,{active:K(Te)===r,disabled:C()})),Y(`click`,a,Nb(()=>S()?Fe(r):{})),Y(`keydown`,a,Nb(Mb(function(e){Lb.call(this,t,e)}))),Z(e,a)}),Z(e,n)},o=e=>{var n,r=xC();X6(H(r),t,`selection`,{get selection(){return T()}},e=>{var t=g6();G(()=>S6(t,(J(T()),J(re()),q(()=>T()[re()])))),Z(e,t)}),G(()=>n=ab(r,1,`selected-item svelte-1ul7oo4`,null,n,{"hide-selected-item":K(a)})),Z(e,r)};Q(r,e=>{x()?e(i):e(o,-1)}),Z(e,n)};Q(yt,e=>{K(i)&&e(bt)});var xt=U(yt,2);Sb(xt,()=>R(R({readOnly:!he()},K(ke)),{},{placeholder:K(s),style:ge(),disabled:C()}),void 0,void 0,void 0,`svelte-1ul7oo4`,!0),jb(xt,e=>b(e),()=>b());var St=U(vt,2),Ct=H(St),wt=e=>{var n=SC();X6(H(n),t,`loading-icon`,{},e=>{(function(e){Z(e,mC())})(e)}),Z(e,n)};Q(Ct,e=>{_e()&&e(wt)});var Tt=U(Ct,2),Et=e=>{var n=CC();X6(H(n),t,`clear-icon`,{},e=>{pC(e)}),Y(`click`,n,Ve),Z(e,n)};Q(Tt,e=>{K(o)&&e(Et)});var Dt=U(Tt,2),Ot=e=>{var n=wC();X6(H(n),t,`chevron-icon`,{get listOpen(){return j()}},e=>{(function(e){Z(e,dC())})(e)}),Z(e,n)};Q(Dt,e=>{be()&&e(Ot)});var kt=U(St,2);X6(kt,t,`input-hidden`,{get value(){return T()}},e=>{var t=TC();G(e=>{bb(t,`name`,v()),yb(t,e)},[()=>(J(T()),q(()=>T()?JSON.stringify(T()):null))]),Z(e,t)});var At=U(kt,2),jt=e=>{var n=_6();X6(o3(n),t,`required`,{get value(){return T()}},e=>{Z(e,EC())}),Z(e,n)};return Q(At,e=>{J(ue()),J(T()),q(()=>ue()&&(!T()||T().length===0))&&e(jt)}),m3(()=>Y(`pointerup`,dt,Nb(Be))),jb(dt,e=>y(e),()=>y()),Q6(dt,e=>at?.(e)),G(()=>{ut=ab(dt,1,`svelte-select ${we()??``}`,`svelte-1ul7oo4`,ut,{multi:x(),disabled:C(),focused:w(),"list-open":j(),"show-chevron":be(),error:ce()}),sb(dt,se())}),Y(`keydown`,xt,F),Y(`blur`,xt,Re),Y(`focus`,xt,Le),Eb(xt,E),Z(e,dt),kb(t,`getFilteredItems`,me),kb(t,`handleClear`,Ve),n2(lt)}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
table.jse-transform-wizard.svelte-9wqi8y {
  border-collapse: collapse;
  border-spacing: 0;
  width: 100%;
}
table.jse-transform-wizard.svelte-9wqi8y input:where(.svelte-9wqi8y) {
  font-family: inherit;
  font-size: inherit;
}
table.jse-transform-wizard.svelte-9wqi8y tr:where(.svelte-9wqi8y) th:where(.svelte-9wqi8y) {
  font-weight: normal;
  text-align: left;
  width: 60px;
}
table.jse-transform-wizard.svelte-9wqi8y tr:where(.svelte-9wqi8y) td:where(.svelte-9wqi8y) .jse-horizontal:where(.svelte-9wqi8y) {
  width: 100%;
  display: flex;
  flex-direction: row;
  margin-bottom: calc(0.5 * var(--jse-padding, 10px));
}
table.jse-transform-wizard.svelte-9wqi8y tr:where(.svelte-9wqi8y) td:where(.svelte-9wqi8y) .jse-horizontal:where(.svelte-9wqi8y) .svelte-select .multi-item {
  align-items: center;
}
table.jse-transform-wizard.svelte-9wqi8y tr:where(.svelte-9wqi8y) td:where(.svelte-9wqi8y) .jse-horizontal:where(.svelte-9wqi8y) .svelte-select .value-container {
  gap: 0 !important;
}
table.jse-transform-wizard.svelte-9wqi8y tr:where(.svelte-9wqi8y) td:where(.svelte-9wqi8y) .jse-horizontal:where(.svelte-9wqi8y) .svelte-select.jse-filter-path {
  flex: 4;
  margin-right: calc(0.5 * var(--jse-padding, 10px));
}
table.jse-transform-wizard.svelte-9wqi8y tr:where(.svelte-9wqi8y) td:where(.svelte-9wqi8y) .jse-horizontal:where(.svelte-9wqi8y) .svelte-select.jse-filter-relation {
  flex: 1.5;
  margin-right: calc(0.5 * var(--jse-padding, 10px));
}
table.jse-transform-wizard.svelte-9wqi8y tr:where(.svelte-9wqi8y) td:where(.svelte-9wqi8y) .jse-horizontal:where(.svelte-9wqi8y) .svelte-select.jse-sort-path {
  flex: 3;
  margin-right: calc(0.5 * var(--jse-padding, 10px));
}
table.jse-transform-wizard.svelte-9wqi8y tr:where(.svelte-9wqi8y) td:where(.svelte-9wqi8y) .jse-horizontal:where(.svelte-9wqi8y) .svelte-select.jse-sort-direction {
  flex: 1;
}
table.jse-transform-wizard.svelte-9wqi8y tr:where(.svelte-9wqi8y) td:where(.svelte-9wqi8y) .jse-horizontal:where(.svelte-9wqi8y) .svelte-select.jse-projection-paths {
  flex: 1;
}
table.jse-transform-wizard.svelte-9wqi8y tr:where(.svelte-9wqi8y) td:where(.svelte-9wqi8y) .jse-horizontal:where(.svelte-9wqi8y) .svelte-select input {
  box-sizing: border-box;
}
table.jse-transform-wizard.svelte-9wqi8y tr:where(.svelte-9wqi8y) td:where(.svelte-9wqi8y) .jse-horizontal:where(.svelte-9wqi8y) .jse-filter-value:where(.svelte-9wqi8y) {
  flex: 4;
  padding: 4px 8px;
  border: var(--jse-input-border, 1px solid #d8dbdf);
  border-radius: var(--jse-input-radius, 3px);
  outline: none;
  background: var(--jse-input-background, var(--jse-background-color, #fff));
  color: inherit;
}
table.jse-transform-wizard.svelte-9wqi8y tr:where(.svelte-9wqi8y) td:where(.svelte-9wqi8y) .jse-horizontal:where(.svelte-9wqi8y) .jse-filter-value:where(.svelte-9wqi8y):focus {
  border: var(--jse-input-border-focus, 1px solid var(--jse-input-border-focus, var(--jse-theme-color, #3883fa)));
}`);var kC=X(`<table class="jse-transform-wizard svelte-9wqi8y"><tbody><tr class="svelte-9wqi8y"><th class="svelte-9wqi8y">Filter</th><td class="svelte-9wqi8y"><div class="jse-horizontal svelte-9wqi8y"><!> <!> <input class="jse-filter-value svelte-9wqi8y"/></div></td></tr><tr class="svelte-9wqi8y"><th class="svelte-9wqi8y">Sort</th><td class="svelte-9wqi8y"><div class="jse-horizontal svelte-9wqi8y"><!> <!></div></td></tr><tr class="svelte-9wqi8y"><th class="svelte-9wqi8y">Pick</th><td class="svelte-9wqi8y"><div class="jse-horizontal svelte-9wqi8y"><!></div></td></tr></tbody></table>`);function AC(e,t){var n,r,i;t2(t,!1);var a=B(void 0,!0),o=B(void 0,!0),s=B(void 0,!0),c=B(void 0,!0),l=B(void 0,!0),u=B(void 0,!0),d=Hb(`jsoneditor:TransformWizard`),f=$(t,`json`,9),p=$(t,`queryOptions`,29,()=>({})),m=$(t,`onChange`,9),h=[`==`,`!=`,`<`,`<=`,`>`,`>=`].map(e=>({value:e,label:e})),g=[{value:`asc`,label:`ascending`},{value:`desc`,label:`descending`}],_=B((n=p())!=null&&(n=n.filter)!=null&&n.path?R9(p().filter.path):void 0,!0),v=B(h.find(e=>e.value===p().filter?.relation)??h[0],!0),y=B(((r=p())==null||(r=r.filter)==null?void 0:r.value)||``,!0),b=B((i=p())!=null&&(i=i.sort)!=null&&i.path?R9(p().sort.path):void 0,!0),x=B(g.find(e=>e.value===p().sort?.direction)??g[0],!0);W(()=>J(f()),()=>{V(a,Array.isArray(f()))}),W(()=>(K(a),J(f())),()=>{V(o,K(a)?d8(f()):[])}),W(()=>(K(a),J(f())),()=>{V(s,K(a)?d8(f(),!0):[])}),W(()=>(K(o),R9),()=>{V(c,K(o).map(R9))}),W(()=>(K(s),R9),()=>{V(l,K(s)?K(s).map(R9):[])}),W(()=>(J(p()),K(l),Re),()=>{var e;V(u,(e=p())!=null&&(e=e.projection)!=null&&e.paths&&K(l)?p().projection.paths.map(e=>K(l).find(t=>Re(t.value,e))).filter(e=>!!e):void 0)}),W(()=>K(_),()=>{var e=K(_)?.value,t;Re((t=p())==null||(t=t.filter)==null?void 0:t.path,e)||(d(`changeFilterPath`,e),p(Un(p(),[`filter`,`path`],e,!0)),m()(p()))}),W(()=>K(v),()=>{var e=K(v)?.value,t;Re((t=p())==null||(t=t.filter)==null?void 0:t.relation,e)||(d(`changeFilterRelation`,e),p(Un(p(),[`filter`,`relation`],e,!0)),m()(p()))}),W(()=>K(y),()=>{var e=K(y),t;Re((t=p())==null||(t=t.filter)==null?void 0:t.value,e)||(d(`changeFilterValue`,e),p(Un(p(),[`filter`,`value`],e,!0)),m()(p()))}),W(()=>K(b),()=>{var e=K(b)?.value,t;Re((t=p())==null||(t=t.sort)==null?void 0:t.path,e)||(d(`changeSortPath`,e),p(Un(p(),[`sort`,`path`],e,!0)),m()(p()))}),W(()=>K(x),()=>{var e=K(x)?.value,t;Re((t=p())==null||(t=t.sort)==null?void 0:t.direction,e)||(d(`changeSortDirection`,e),p(Un(p(),[`sort`,`direction`],e,!0)),m()(p()))}),W(()=>K(u),()=>{(function(e){var t;Re((t=p())==null||(t=t.projection)==null?void 0:t.paths,e)||(d(`changeProjectionPaths`,e),p(Un(p(),[`projection`,`paths`],e,!0)),m()(p()))})(K(u)?K(u).map(e=>e.value):void 0)}),h3(),Pb(!0);var S=kC(),C=H(H(S)),w=H(H(U(H(C))));OC(w,{class:`jse-filter-path`,showChevron:!0,get items(){return K(c)},get value(){return K(_)},set value(e){V(_,e)},$$legacy:!0});var T=U(w,2);OC(T,{class:`jse-filter-relation`,showChevron:!0,clearable:!1,get items(){return h},get value(){return K(v)},set value(e){V(v,e)},$$legacy:!0});var E=U(T,2),ee=U(C),te=H(H(U(H(ee))));OC(te,{class:`jse-sort-path`,showChevron:!0,get items(){return K(c)},get value(){return K(b)},set value(e){V(b,e)},$$legacy:!0}),OC(U(te,2),{class:`jse-sort-direction`,showChevron:!0,clearable:!1,get items(){return g},get value(){return K(x)},set value(e){V(x,e)},$$legacy:!0}),OC(H(H(U(H(U(ee))))),{class:`jse-projection-paths`,multiple:!0,showChevron:!0,get items(){return K(l)},get value(){return K(u)},set value(e){V(u,e)},$$legacy:!0}),Eb(E,()=>K(y),e=>V(y,e)),Z(e,S),n2()}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-select-query-language.svelte-jrd4q2 {
  position: relative;
  width: 32px;
}
.jse-select-query-language.svelte-jrd4q2 .jse-select-query-language-container:where(.svelte-jrd4q2) {
  position: absolute;
  top: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  box-shadow: var(--jse-controls-box-shadow, 0 2px 6px 0 rgba(0, 0, 0, 0.24));
}
.jse-select-query-language.svelte-jrd4q2 .jse-select-query-language-container:where(.svelte-jrd4q2) .jse-query-language:where(.svelte-jrd4q2) {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  padding: 5px;
  margin: 0;
  text-align: left;
  padding: var(--jse-padding, 10px) calc(2 * var(--jse-padding, 10px));
  white-space: nowrap;
  color: var(--jse-context-menu-color, var(--jse-text-color-inverse, #fff));
  background: var(--jse-context-menu-background, #656565);
}
.jse-select-query-language.svelte-jrd4q2 .jse-select-query-language-container:where(.svelte-jrd4q2) .jse-query-language:where(.svelte-jrd4q2):hover {
  background: var(--jse-context-menu-background-highlight, #7a7a7a);
}`);var jC=X(`<button type="button"><!> </button>`),MC=X(`<div class="jse-select-query-language svelte-jrd4q2"><div class="jse-select-query-language-container svelte-jrd4q2"></div></div>`);function NC(e,t){t2(t,!1);var n=$(t,`queryLanguages`,8),r=$(t,`queryLanguageId`,12),i=$(t,`onChangeQueryLanguage`,8);Pb();var a=MC();W6(H(a),5,n,H6,(e,t)=>{var n,a=jC(),o=H(a),s=e=>{Ix(e,{get data(){return i0}})},c=e=>{Ix(e,{get data(){return o0}})};Q(o,e=>{K(t),J(r()),q(()=>K(t).id===r())?e(s):e(c,-1)});var l=U(o);G(()=>{n=ab(a,1,`jse-query-language svelte-jrd4q2`,null,n,{selected:K(t).id===r()}),bb(a,`title`,(K(t),q(()=>`Select ${K(t).name} as query language`))),S6(l,` ${K(t),q(()=>K(t).name)??``}`)}),Y(`click`,a,()=>{e=K(t).id,r(e),i()(e);return;var e}),Z(e,a)}),Z(e,a),n2()}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-header.svelte-1k211ye {
  display: flex;
  background: var(--jse-theme-color, #3883fa);
  color: var(--jse-menu-color, var(--jse-text-color-inverse, #fff));
}
.jse-header.svelte-1k211ye .jse-title:where(.svelte-1k211ye) {
  flex: 1;
  padding: 5px;
  vertical-align: middle;
}
.jse-header.svelte-1k211ye button:where(.svelte-1k211ye) {
  border: none;
  background: transparent;
  min-width: 32px;
  color: inherit;
  cursor: pointer;
}
.jse-header.svelte-1k211ye button:where(.svelte-1k211ye):hover {
  background: rgba(255, 255, 255, 0.1);
}`);var PC=X(`<button type="button" class="jse-fullscreen svelte-1k211ye" title="Toggle full screen"><!></button>`),FC=X(`<div class="jse-header svelte-1k211ye"><div class="jse-title svelte-1k211ye"> </div> <!> <!> <button type="button" class="jse-close svelte-1k211ye"><!></button></div>`);function IC(e,t){t2(t,!1);var n=$(t,`title`,9,`Modal`),r=$(t,`fullScreenButton`,9,!1),i=$(t,`fullscreen`,13,!1),a=$(t,`onClose`,9,void 0);Pb(!0);var o=FC(),s=H(o),c=H(s),l=U(s,2);X6(l,t,`actions`,{},null);var u=U(l,2),d=e=>{var t=PC(),n=H(t),r=Y2(()=>i()?V0:E0);Ix(n,{get data(){return K(r)}}),Y(`click`,t,()=>i(!i())),Z(e,t)};Q(u,e=>{r()&&e(d)});var f=U(u,2);Ix(H(f),{get data(){return M0}}),G(()=>S6(c,n())),Y(`click`,f,()=>a()?.()),Z(e,o),n2()}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-config.svelte-5gkegr {
  border: none;
  background: transparent;
  min-width: 32px;
  color: inherit;
  cursor: pointer;
}
.jse-config.svelte-5gkegr:hover {
  background: rgba(255, 255, 255, 0.1);
}
.jse-config.hide.svelte-5gkegr {
  display: none;
}`);var LC=X(`<button slot="actions" type="button" title="Select a query language"><!></button>`),RC=Hb(`jsoneditor:AutoScrollHandler`);function zC(e){var t,n;function r(e){return e<20?200:e<50?400:1200}function i(){if(e){var n=.05*(t||0);e.scrollTop+=n}}function a(e){n&&e===t||(o(),RC(`startAutoScroll`,e),t=e,n=setInterval(i,50))}function o(){n&&(RC(`stopAutoScroll`),clearInterval(n),n=void 0,t=void 0)}return RC(`createAutoScrollHandler`,e),{onDrag:function(t){if(e){var n=t.clientY,i=e.getBoundingClientRect(),s=i.top,c=i.bottom;n<s?a(-r(s-n)):n>c?a(r(n-c)):o()}},onDragEnd:function(){o()}}}var BC=(e,t,n,r)=>(e/=r/2)<1?n/2*e*e+t:-n/2*(--e*(e-2)-1)+t,VC=()=>{var e,t,n,r,i,a,o,s,c,l,u,d,f;function p(t){return t.getBoundingClientRect().top-(e.getBoundingClientRect?e.getBoundingClientRect().top:0)+n}function m(t){e.scrollTo?e.scrollTo(e.scrollLeft,t):e.scrollTop=t}function h(e){l||=e,m(a(u=e-l,n,s,c)),f=!0,u<c?requestAnimationFrame(h):function(){m(n+s),t&&o&&(t.setAttribute(`tabindex`,`-1`),t.focus()),typeof d==`function`&&d(),l=0,f=!1}()}return function(u){var m=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};switch(c=1e3,i=m.offset||0,d=m.callback,a=m.easing||BC,o=m.a11y||!1,typeof m.container){case`object`:e=m.container;break;case`string`:e=document.querySelector(m.container);break;default:e=window.document.documentElement}switch(n=e.scrollTop,typeof u){case`number`:t=void 0,o=!1,r=n+u;break;case`object`:r=p(t=u);break;case`string`:t=document.querySelector(u),r=p(t)}switch(s=r-n+i,typeof m.duration){case`number`:c=m.duration;break;case`function`:c=m.duration(s)}f?l=0:requestAnimationFrame(h)}};function HC(e,t){var n=Date.now(),r=e();return t(Date.now()-n),r}var UC=Hb(`validation`),WC={createObjectDocumentState:()=>({type:`object`,properties:{}}),createArrayDocumentState:()=>({type:`array`,items:[]}),createValueDocumentState:()=>({type:`value`})};function GC(e,t,n,r){return G5(e,t,n,r,WC)}function KC(e,t,n,r){if(UC(`validateJSON`),!t)return[];if(n!==r){var i=n.stringify(e);return t(i===void 0?void 0:r.parse(i))}return t(e)}function qC(e,t,n,r){if(UC(`validateText`),e.length>0x6400000)return{validationErrors:[{path:[],message:`Validation turned off: the document is too large`,severity:V8.info}]};if(e.length!==0)try{var i=HC(()=>n.parse(e),e=>UC(`validate: parsed json in ${e} ms`));if(!t)return;var a=n===r?i:HC(()=>r.parse(e),e=>UC(`validate: parsed json with the validationParser in ${e} ms`)),o=HC(()=>t(a),e=>UC(`validate: validated json in ${e} ms`));return tf(o)?void 0:{validationErrors:o}}catch(t){var s=HC(()=>function(e,t){if(e.length>Jx)return!1;try{return t.parse(li(e)),!0}catch{return!1}}(e,n),e=>UC(`validate: checked whether repairable in ${e} ms`));return{parseError:C8(e,t.message||t.toString()),isRepairable:s}}}var JC=Hb(`jsoneditor:FocusTracker`);function YC(e){var t,n=e.onMount,r=e.onDestroy,i=e.getWindow,a=e.hasFocus,o=e.onFocus,s=e.onBlur,c=!1;function l(){var e=a();e&&(clearTimeout(t),c||=(JC(`focus`),o(),e))}function u(){c&&(clearTimeout(t),t=setTimeout(()=>{a()||(JC(`blur`),c=!1,s())}))}n(()=>{JC(`mount FocusTracker`);var e=i();e&&(e.addEventListener(`focusin`,l,!0),e.addEventListener(`focusout`,u,!0))}),r(()=>{JC(`destroy FocusTracker`);var e=i();e&&(e.removeEventListener(`focusin`,l,!0),e.removeEventListener(`focusout`,u,!0))})}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-message.svelte-cbvd26 {
  font-family: var(--jse-font-family-mono, consolas, menlo, monaco, "Ubuntu Mono", "source-code-pro", monospace);
  font-size: var(--jse-font-size-mono, 14px);
  padding: var(--jse-padding, 10px);
  display: flex;
  gap: var(--jse-padding, 10px);
  flex-wrap: wrap;
  align-items: stretch;
}
.jse-message.jse-success.svelte-cbvd26 {
  background: var(--jse-message-success-background, var(--message-success-background, #9ac45d));
  color: var(--jse-message-success-color, #fff);
}
.jse-message.svelte-cbvd26 .jse-text:where(.svelte-cbvd26) {
  display: flex;
  flex: 1;
  min-width: 60%;
  align-items: center;
}
.jse-message.svelte-cbvd26 .jse-text.jse-clickable:where(.svelte-cbvd26) {
  cursor: pointer;
}
.jse-message.svelte-cbvd26 .jse-text.jse-clickable:where(.svelte-cbvd26):hover {
  background-color: rgba(255, 255, 255, 0.1);
}
.jse-message.jse-error.svelte-cbvd26 {
  background: var(--jse-message-error-background, var(--jse-error-color, #ee5341));
  color: var(--jse-message-error-color, #fff);
}
.jse-message.jse-warning.svelte-cbvd26 {
  background: var(--jse-message-warning-background, #ffde5c);
  color: var(--jse-message-warning-color, #4d4d4d);
}
.jse-message.jse-info.svelte-cbvd26 {
  background: var(--jse-message-info-background, #4f91ff);
  color: var(--jse-message-info-color, #fff);
}
.jse-message.svelte-cbvd26 .jse-actions:where(.svelte-cbvd26) {
  display: flex;
  gap: var(--jse-padding, 10px);
}
.jse-message.svelte-cbvd26 .jse-actions:where(.svelte-cbvd26) button.jse-action:where(.svelte-cbvd26) {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  padding: 5px;
  margin: 0;
  background: var(--jse-message-action-background, rgba(255, 255, 255, 0.2));
  color: inherit;
  padding: calc(0.5 * var(--jse-padding, 10px)) var(--jse-padding, 10px);
}
.jse-message.svelte-cbvd26 .jse-actions:where(.svelte-cbvd26) button.jse-action:where(.svelte-cbvd26):hover {
  background: var(--jse-message-action-background-highlight, rgba(255, 255, 255, 0.3));
}`);var XC=X(`<button type="button" class="jse-button jse-action jse-primary svelte-cbvd26"><!> </button>`),ZC=X(`<div><div role="button" tabindex="-1"><div class="jse-text-centered"><!> </div></div> <div class="jse-actions svelte-cbvd26"></div></div>`);function QC(e,t){t2(t,!1);var n=$(t,`type`,9,`success`),r=$(t,`icon`,9,void 0),i=$(t,`message`,9,void 0),a=$(t,`actions`,25,()=>[]),o=$(t,`onClick`,9,void 0),s=$(t,`onClose`,9,void 0);s()&&F6(s()),Pb(!0);var c,l=ZC(),u=H(l),d=H(H(u)),f=e=>{Ix(e,{get data(){return r()}})};Q(d,e=>{r()&&e(f)});var p=U(d);W6(U(u,2),5,a,H6,(e,t)=>{var n=XC(),r=H(n),i=e=>{Ix(e,{get data(){return K(t),q(()=>K(t).icon)}})};Q(r,e=>{K(t),q(()=>K(t).icon)&&e(i)});var a=U(r);G(()=>{bb(n,`title`,(K(t),q(()=>K(t).title))),n.disabled=(K(t),q(()=>K(t).disabled)),S6(a,` ${K(t),q(()=>K(t).text)??``}`)}),Y(`click`,n,()=>{K(t).onClick&&K(t).onClick()}),Y(`mousedown`,n,()=>{K(t).onMouseDown&&K(t).onMouseDown()}),Z(e,n)}),G(()=>{ab(l,1,`jse-message jse-${n()??``}`,`svelte-cbvd26`),c=ab(u,1,`jse-text svelte-cbvd26`,null,c,{"jse-clickable":!!o()}),S6(p,` ${i()??``}`)}),Y(`click`,u,function(){o()&&o()()}),Z(e,l),n2()}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-validation-errors-overview.svelte-1342rh4 {
  font-family: var(--jse-font-family-mono, consolas, menlo, monaco, "Ubuntu Mono", "source-code-pro", monospace);
  font-size: var(--jse-font-size-mono, 14px);
  overflow: auto;
  max-height: 25%;
}
.jse-validation-errors-overview.svelte-1342rh4 table:where(.svelte-1342rh4) {
  border-collapse: collapse;
  width: 100%;
}
.jse-validation-errors-overview.svelte-1342rh4 table:where(.svelte-1342rh4) tr:where(.svelte-1342rh4) {
  cursor: pointer;
}
.jse-validation-errors-overview.svelte-1342rh4 table:where(.svelte-1342rh4) tr.jse-validation-error:where(.svelte-1342rh4) {
  background: var(--jse-message-error-background, var(--jse-error-color, #ee5341));
  color: var(--jse-message-error-color, #fff);
}
.jse-validation-errors-overview.svelte-1342rh4 table:where(.svelte-1342rh4) tr.jse-validation-warning:where(.svelte-1342rh4) {
  background: var(--jse-message-warning-background, #ffde5c);
  color: var(--jse-message-warning-color, #4d4d4d);
}
.jse-validation-errors-overview.svelte-1342rh4 table:where(.svelte-1342rh4) tr.jse-validation-warning:where(.svelte-1342rh4):hover {
  filter: brightness(105%);
}
.jse-validation-errors-overview.svelte-1342rh4 table:where(.svelte-1342rh4) tr.jse-validation-info:where(.svelte-1342rh4) {
  background: var(--jse-message-info-background, #4f91ff);
  color: var(--jse-message-info-color, #fff);
}
.jse-validation-errors-overview.svelte-1342rh4 table:where(.svelte-1342rh4) tr:where(.svelte-1342rh4):hover {
  filter: brightness(110%);
}
.jse-validation-errors-overview.svelte-1342rh4 table:where(.svelte-1342rh4) tr:where(.svelte-1342rh4) td:where(.svelte-1342rh4) {
  padding: 4px var(--jse-padding, 10px);
  vertical-align: middle;
}
.jse-validation-errors-overview.svelte-1342rh4 table:where(.svelte-1342rh4) tr:where(.svelte-1342rh4) td.jse-validation-error-icon:where(.svelte-1342rh4) {
  width: 36px;
  box-sizing: border-box;
}
.jse-validation-errors-overview.svelte-1342rh4 table:where(.svelte-1342rh4) tr:where(.svelte-1342rh4) td.jse-validation-error-action:where(.svelte-1342rh4) {
  width: 36px;
  box-sizing: border-box;
  padding: 0;
}
.jse-validation-errors-overview.svelte-1342rh4 table:where(.svelte-1342rh4) tr:where(.svelte-1342rh4) td.jse-validation-error-action:where(.svelte-1342rh4) button.jse-validation-errors-collapse:where(.svelte-1342rh4) {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  padding: 5px;
  margin: 0;
  width: 36px;
  height: 26px;
  cursor: pointer;
}
.jse-validation-errors-overview.svelte-1342rh4 table:where(.svelte-1342rh4) tr:where(.svelte-1342rh4) td.jse-validation-error-action:where(.svelte-1342rh4) button.jse-validation-errors-collapse:where(.svelte-1342rh4):hover {
  background-color: rgba(255, 255, 255, 0.2);
}
.jse-validation-errors-overview.svelte-1342rh4 table:where(.svelte-1342rh4) tr:where(.svelte-1342rh4) td:where(.svelte-1342rh4) div.jse-validation-errors-expand:where(.svelte-1342rh4) {
  display: inline-block;
  position: relative;
  top: 3px;
}`);var $C=X(`<button type="button" class="jse-validation-errors-collapse svelte-1342rh4" title="Collapse validation errors"><!></button>`),ew=X(`<tr tabindex="0"><td class="jse-validation-error-icon svelte-1342rh4"><!></td><td class="jse-validation-error-path svelte-1342rh4"> </td><td class="jse-validation-error-message svelte-1342rh4"> </td><td class="jse-validation-error-action svelte-1342rh4"><!></td></tr>`),tw=X(`<tr class="jse-validation-error svelte-1342rh4"><td class="svelte-1342rh4"></td><td class="svelte-1342rh4"></td><td class="svelte-1342rh4"> </td><td class="svelte-1342rh4"></td></tr>`),nw=X(`<table class="jse-validation-errors-overview-expanded svelte-1342rh4"><tbody><!><!></tbody></table>`),rw=X(`<table class="jse-validation-errors-overview-collapsed svelte-1342rh4"><tbody><tr><td class="jse-validation-error-icon svelte-1342rh4"><!></td><td class="jse-validation-error-count svelte-1342rh4"> <div class="jse-validation-errors-expand svelte-1342rh4"><!></div></td></tr></tbody></table>`),iw=X(`<div class="jse-validation-errors-overview svelte-1342rh4"><!></div>`);function aw(e,t){t2(t,!1);var n=B(void 0,!0),r=$(t,`validationErrors`,9),i=$(t,`selectError`,9),a=B(!0,!0);function o(){V(a,!1)}function s(){V(a,!0)}W(()=>J(r()),()=>{V(n,r().length)}),h3(),Pb(!0);var c=_6(),l=o3(c),u=e=>{var t=iw(),c=H(t),l=e=>{var t=nw(),a=H(H(t));W6(a,1,()=>(J(p8),J(r()),J(Gx),q(()=>p8(r(),Gx))),H6,(e,t,n)=>{var a=ew(),s=H(a);Ix(H(s),{get data(){return L0}});var c=U(s),l=H(c),u=U(c),d=H(u),f=H(U(u)),p=e=>{var t=$C();Ix(H(t),{get data(){return F0}}),Y(`click`,t,Mb(o)),Z(e,t)};Q(f,e=>{J(r()),q(()=>n===0&&r().length>1)&&e(p)}),G(e=>{ab(a,1,`jse-validation-${K(t),q(()=>K(t).severity)??``}`,`svelte-1342rh4`),S6(l,e),S6(d,(K(t),q(()=>K(t).message)))},[()=>(J(I9),K(t),q(()=>I9(K(t).path)))]),Y(`click`,a,()=>{setTimeout(()=>i()(K(t)))}),Z(e,a)});var s=U(a),c=e=>{var t=tw(),r=H(U(H(t),2));G(()=>S6(r,`(and ${K(n)-Gx} more errors)`)),Z(e,t)};Q(s,e=>{K(n)>Gx&&e(c)}),Z(e,t)},u=e=>{var t=rw(),i=H(H(t)),a=H(i);Ix(H(a),{get data(){return L0}});var o=H(U(a));Ix(H(U(o)),{get data(){return w0}}),G(e=>{ab(i,1,`jse-validation-${e??``}`,`svelte-1342rh4`),S6(o,`${K(n)??``} validation errors `)},[()=>(J(r()),q(()=>{return e=r(),[V8.error,V8.warning,V8.info].find(t=>e.some(e=>e.severity===t));var e}))]),Y(`click`,i,s),Z(e,t)};Q(c,e=>{K(a)||K(n)===1?e(l):e(u,-1)}),Z(e,t)},d=J2(()=>(J(tf),J(r()),q(()=>!tf(r()))));Q(l,e=>{K(d)&&e(u)}),Z(e,c),n2()}function ow(e,t){if(e)return e.addEventListener(`keydown`,n),{destroy(){e.removeEventListener(`keydown`,n)}};function n(e){e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),t())}}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
dialog.jse-modal.svelte-2aoco4 {
  border-radius: 3px;
  font-size: var(--jse-padding, 10px);
  border: none;
  padding: 0;
  display: flex;
  min-width: 0;
  margin: auto;
  overflow: visible;
  transition: width 0.1s ease-in-out, height 0.1s ease-in-out;
}
dialog.jse-modal.jse-sort-modal.svelte-2aoco4 {
  width: 400px;
}
dialog.jse-modal.jse-repair-modal.svelte-2aoco4 {
  width: 600px;
  height: 500px;
}
dialog.jse-modal.jse-jsoneditor-modal.svelte-2aoco4 {
  width: 800px;
  height: 600px;
}
dialog.jse-modal.jse-transform-modal.svelte-2aoco4 {
  width: 1200px;
  height: 800px;
}
dialog.jse-modal.jse-fullscreen.svelte-2aoco4 {
  width: 100%;
  height: 100%;
}
dialog.jse-modal.svelte-2aoco4::backdrop {
  background: var(--jse-overlay-background, rgba(0, 0, 0, 0.3));
}
dialog.jse-modal[open].svelte-2aoco4 {
  animation: svelte-2aoco4-zoom 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
dialog.jse-modal[open].svelte-2aoco4::backdrop {
  animation: svelte-2aoco4-fade 0.2s ease-out;
}
dialog.jse-modal.svelte-2aoco4 .jse-modal-inner:where(.svelte-2aoco4) {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  padding: 0;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  line-height: normal;
  background: var(--jse-modal-background, #f5f5f5);
  color: var(--jse-text-color, #4d4d4d);
}
@keyframes svelte-2aoco4-zoom {
  from {
    transform: scale(0.95);
  }
  to {
    transform: scale(1);
  }
}
@keyframes svelte-2aoco4-fade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
dialog.jse-modal.svelte-2aoco4 .svelte-select {
  --border: var(--jse-svelte-select-border, 1px solid #d8dbdf);
  --item-is-active-bg: var(--jse-item-is-active-bg, #3883fa);
  --border-radius: var(--jse-svelte-select-border-radius, 3px);
  --background: var(--jse-svelte-select-background, #fff);
  --padding: var(--jse-svelte-select-padding, 0 10px);
  --multi-select-padding: var(--jse-svelte-select-multi-select-padding, 0 10px);
  --font-size: var(--jse-svelte-select-font-size, var(--jse-font-size, 16px));
  --height: 36px;
  --multi-item-height: 28px;
  --multi-item-margin: 2px;
  --multi-item-padding: 2px 8px;
  --multi-item-border-radius: 6px;
  --indicator-top: 8px;
}`);var sw=X(`<dialog><div class="jse-modal-inner svelte-2aoco4"><!></div></dialog>`);function cw(e,t){t2(t,!1);var n=$(t,`className`,8,void 0),r=$(t,`fullscreen`,8,!1),i=$(t,`onClose`,8),a=B();function o(){i()()}P6(()=>K(a).showModal()),F6(()=>K(a).close()),Pb();var s,c=sw();X6(H(H(c)),t,`default`,{},null),jb(c,e=>V(a,e),()=>K(a)),m3(()=>Y(`close`,c,o)),m3(()=>{return Y(`pointerdown`,c,(e=o,function(){var t=[...arguments];t[0].target===this&&e?.apply(this,t)}));var e}),m3(()=>Y(`cancel`,c,Nb(function(e){Lb.call(this,t,e)}))),Q6(c,(e,t)=>ow?.(e,t),()=>o),G(e=>s=ab(c,1,e,`svelte-2aoco4`,s,{"jse-fullscreen":r()}),[()=>tb((J(q7),J(n()),q(()=>q7(`jse-modal`,n()))))]),Z(e,c),n2()}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-modal-contents.svelte-10a6ob6 {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 20px;
  overflow: auto;
  min-width: 0;
  min-height: 0;
}
.jse-modal-contents.svelte-10a6ob6 .jse-actions:where(.svelte-10a6ob6) {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  padding-top: var(--jse-padding, 10px);
}
.jse-modal-contents.svelte-10a6ob6 .jse-actions:where(.svelte-10a6ob6) button.jse-primary:where(.svelte-10a6ob6) {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  padding: 5px;
  margin: 0;
  background: var(--jse-button-primary-background, var(--jse-theme-color, #3883fa));
  color: var(--jse-button-primary-color, #fff);
  padding: var(--jse-padding, 10px) calc(2 * var(--jse-padding, 10px));
  border-radius: 3px;
}
.jse-modal-contents.svelte-10a6ob6 .jse-actions:where(.svelte-10a6ob6) button.jse-primary:where(.svelte-10a6ob6):hover {
  background: var(--jse-button-primary-background-highlight, var(--jse-theme-color-highlight, #5f9dff));
}
.jse-modal-contents.svelte-10a6ob6 .jse-actions:where(.svelte-10a6ob6) button.jse-primary:where(.svelte-10a6ob6):disabled {
  background: var(--jse-button-primary-background-disabled, #9d9d9d);
}

.jse-shortcuts.svelte-10a6ob6 {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  margin: calc(2 * var(--jse-padding, 10px)) 0;
}
.jse-shortcuts.svelte-10a6ob6 .jse-shortcut:where(.svelte-10a6ob6) .jse-key:where(.svelte-10a6ob6) {
  font-size: 200%;
  color: var(--jse-theme-color, #3883fa);
}`);var lw=X(`<!> <div class="jse-modal-contents svelte-10a6ob6"><div>Clipboard permission is disabled by your browser. You can use:</div> <div class="jse-shortcuts svelte-10a6ob6"><div class="jse-shortcut svelte-10a6ob6"><div class="jse-key svelte-10a6ob6"> </div> for copy</div> <div class="jse-shortcut svelte-10a6ob6"><div class="jse-key svelte-10a6ob6"> </div> for cut</div> <div class="jse-shortcut svelte-10a6ob6"><div class="jse-key svelte-10a6ob6"> </div> for paste</div></div> <div class="jse-actions svelte-10a6ob6"><button type="button" class="jse-primary svelte-10a6ob6">Close</button></div></div>`,1);function uw(e,t){t2(t,!1);var n=$(t,`onClose`,9),r=hx()?`⌘`:`Ctrl`;Pb(!0),cw(e,{get onClose(){return n()},className:`jse-copy-paste`,children:(e,t)=>{var i=lw(),a=o3(i);IC(a,{title:`Copying and pasting`,get onClose(){return n()}});var o=U(H(U(a,2)),2),s=H(o),c=H(H(s)),l=U(s,2),u=H(H(l)),d=H(H(U(l,2))),f=H(U(o,2));G(()=>{S6(c,`${r}+C`),S6(u,`${r}+X`),S6(d,`${r}+V`)}),Y(`click`,f,function(){var e,t=[...arguments];(e=n())==null||e.apply(this,t)}),Z(e,i)},$$slots:{default:!0}}),n2()}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-menu.svelte-3erbu0 {
  background: var(--jse-theme-color, #3883fa);
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size-main-menu, 14px);
  color: var(--jse-menu-color, var(--jse-text-color-inverse, #fff));
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  position: relative;
}
.jse-menu.svelte-3erbu0 .jse-button:where(.svelte-3erbu0) {
  font-family: inherit;
  font-size: inherit;
  line-height: 1.5em;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  width: var(--jse-menu-button-size, 32px);
  height: var(--jse-menu-button-size, 32px);
  padding: calc(0.5 * var(--jse-padding, 10px));
  margin: 0;
  border-radius: 0;
  display: inline-flex;
  align-items: center;
  text-align: center;
  justify-content: center;
}
.jse-menu.svelte-3erbu0 .jse-button:where(.svelte-3erbu0):hover, .jse-menu.svelte-3erbu0 .jse-button:where(.svelte-3erbu0):focus {
  background: var(--jse-theme-color-highlight, #5f9dff);
}
.jse-menu.svelte-3erbu0 .jse-button:where(.svelte-3erbu0):disabled {
  color: var(--jse-menu-color, var(--jse-text-color-inverse, #fff));
  opacity: 0.5;
  background: transparent;
}
.jse-menu.svelte-3erbu0 .jse-button.jse-group-button:where(.svelte-3erbu0) {
  width: auto;
  height: calc(var(--jse-menu-button-size, 32px) - var(--jse-padding, 10px));
  margin: calc(0.5 * var(--jse-padding, 10px)) 0;
  padding: 0 calc(0.5 * var(--jse-padding, 10px)) 1px;
  border: 1px solid var(--jse-menu-color, var(--jse-text-color-inverse, #fff));
}
.jse-menu.svelte-3erbu0 .jse-button.jse-group-button:where(.svelte-3erbu0):not(.jse-last) {
  border-right: none;
}
.jse-menu.svelte-3erbu0 .jse-button.jse-group-button.jse-first:where(.svelte-3erbu0) {
  margin-left: calc(0.5 * var(--jse-padding, 10px));
}
.jse-menu.svelte-3erbu0 .jse-button.jse-group-button.jse-last:where(.svelte-3erbu0) {
  margin-right: calc(0.5 * var(--jse-padding, 10px));
}
.jse-menu.svelte-3erbu0 .jse-button.jse-group-button:where(.svelte-3erbu0):hover, .jse-menu.svelte-3erbu0 .jse-button.jse-group-button:where(.svelte-3erbu0):focus {
  background: var(--jse-theme-color-highlight, #5f9dff);
}
.jse-menu.svelte-3erbu0 .jse-button.jse-group-button.jse-selected:where(.svelte-3erbu0) {
  background: var(--jse-menu-color, var(--jse-text-color-inverse, #fff));
  color: var(--jse-theme-color, #3883fa);
}
.jse-menu.svelte-3erbu0 .jse-space:where(.svelte-3erbu0) {
  flex: 1;
}
.jse-menu.svelte-3erbu0 .jse-separator:where(.svelte-3erbu0) {
  background: var(--jse-menu-color, var(--jse-text-color-inverse, #fff));
  opacity: 0.3;
  width: 1px;
  margin: 3px;
}`);var dw=X(`<div class="jse-separator svelte-3erbu0"></div>`),fw=X(`<div class="jse-space svelte-3erbu0"></div>`),pw=X(`<button type="button"><!> <!></button>`),mw=X(`<div class="jse-menu svelte-3erbu0"><!> <!> <!></div>`);function hw(e,t){t2(t,!1);var n=$(t,`items`,25,()=>[]);Pb(!0);var r=mw(),i=H(r);X6(i,t,`left`,{},null);var a=U(i,2);W6(a,1,n,H6,(e,t)=>{var n=_6(),r=o3(n),i=e=>{Z(e,dw())},a=J2(()=>(J(d5),K(t),q(()=>d5(K(t))))),o=e=>{Z(e,fw())},s=J2(()=>(J(u5),K(t),q(()=>u5(K(t))))),c=e=>{var n=pw(),r=H(n),i=e=>{Ix(e,{get data(){return K(t),q(()=>K(t).icon)}})};Q(r,e=>{K(t),q(()=>K(t).icon)&&e(i)});var a=U(r,2),o=e=>{var n=g6();G(()=>S6(n,(K(t),q(()=>K(t).text)))),Z(e,n)};Q(a,e=>{K(t),q(()=>K(t).text)&&e(o)}),G(()=>{ab(n,1,`jse-button ${K(t),q(()=>K(t).className)??``}`,`svelte-3erbu0`),bb(n,`title`,(K(t),q(()=>K(t).title))),n.disabled=(K(t),q(()=>K(t).disabled||!1))}),Y(`click`,n,function(){var e,n=[...arguments];(e=K(t).onClick)==null||e.apply(this,n)}),Z(e,n)},l=J2(()=>(J(p5),K(t),q(()=>p5(K(t))))),u=e=>{var n=g6();G(e=>S6(n,e),[()=>(K(t),q(()=>function(e){return console.error(`Unknown type of menu item`,e),`???`}(K(t))))]),Z(e,n)};Q(r,e=>{K(a)?e(i):K(s)?e(o,1):K(l)?e(c,2):e(u,-1)}),Z(e,n)}),X6(U(a,2),t,`right`,{},null),Z(e,r),n2()}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-json-repair-component.svelte-16jv58j {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: var(--jse-background-color, #fff);
  color: var(--jse-text-color, #4d4d4d);
}
.jse-json-repair-component.svelte-16jv58j .jse-info:where(.svelte-16jv58j) {
  padding: calc(0.5 * var(--jse-padding, 10px));
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  vertical-align: center;
}
.jse-json-repair-component.svelte-16jv58j .jse-json-text:where(.svelte-16jv58j) {
  flex: 1;
  border: none;
  padding: 2px;
  font-family: var(--jse-font-family-mono, consolas, menlo, monaco, "Ubuntu Mono", "source-code-pro", monospace);
  font-size: var(--jse-font-size-mono, 14px);
  background: var(--jse-input-background, var(--jse-background-color, #fff));
  color: var(--jse-text-color, #4d4d4d);
  resize: none;
  outline: none;
}`);var gw=X(`<div slot="left" class="jse-info svelte-16jv58j">Repair invalid JSON, then click apply</div>`),_w=X(`<div class="jse-json-repair-component svelte-16jv58j"><!> <!> <textarea class="jse-json-text svelte-16jv58j" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea></div>`);function vw(e,t){t2(t,!1);var n=B(void 0,!0),r=B(void 0,!0),i=B(void 0,!0),a=B(void 0,!0),o=B(void 0,!0),s=B(void 0,!0),c=$(t,`text`,13,``),l=$(t,`readOnly`,9,!1),u=$(t,`onParse`,9),d=$(t,`onRepair`,9),f=$(t,`onChange`,9,void 0),p=$(t,`onApply`,9),m=$(t,`onCancel`,9),h=Hb(`jsoneditor:JSONRepair`),g=B(void 0,!0);function _(){if(K(g)&&K(n)){var e=K(n).position===void 0?0:K(n).position;K(g).setSelectionRange(e,e),K(g).focus()}}function v(){p()(c())}function y(){try{c(d()(c())),f()&&f()(c())}catch{}}var b=B(void 0,!0);W(()=>J(c()),()=>{V(n,function(e){try{u()(e);return}catch(t){return C8(e,t.message)}}(c()))}),W(()=>J(c()),()=>{V(r,function(e){try{return d()(e),!0}catch{return!1}}(c()))}),W(()=>K(n),()=>{h(`error`,K(n))}),W(()=>J(m()),()=>{V(b,[{type:`space`},{type:`button`,icon:M0,title:`Cancel repair`,className:`jse-cancel`,onClick:m()}])}),W(()=>J0,()=>{V(i,{icon:J0,text:`Show me`,title:`Scroll to the error location`,onClick:_})}),W(()=>D0,()=>{V(a,{icon:D0,text:`Auto repair`,title:`Automatically repair JSON`,onClick:y})}),W(()=>(K(r),K(i),K(a)),()=>{V(o,K(r)?[K(i),K(a)]:[K(i)])}),W(()=>J(l()),()=>{V(s,[{icon:k0,text:`Apply`,title:`Apply fixed JSON`,disabled:l(),onClick:v}])}),h3(),Pb(!0);var x=_w(),S=H(x);hw(S,{get items(){return K(b)},$$slots:{left:(e,t)=>{Z(e,gw())}}});var C=U(S,2),w=e=>{var t=Y2(()=>(K(n),q(()=>`Cannot parse JSON: ${K(n).message}`)));QC(e,{type:`error`,get icon(){return L0},get message(){return K(t)},get actions(){return K(o)}})},T=e=>{QC(e,{type:`success`,message:`JSON is valid now and can be parsed.`,get actions(){return K(s)}})};Q(C,e=>{K(n)?e(w):e(T,-1)});var E=U(C,2);jb(E,e=>V(g,e),()=>K(g)),G(()=>{E.readOnly=l(),yb(E,c())}),Y(`input`,E,function(e){h(`handleChange`);var t=e.target.value;c()!==t&&(c(t),f()&&f()(c()))}),Z(e,x),n2()}function yw(e,t){t2(t,!1);var n=$(t,`text`,13),r=$(t,`onParse`,9),i=$(t,`onRepair`,9),a=$(t,`onApply`,9),o=$(t,`onClose`,9);function s(e){a()(e),o()()}function c(){o()()}Pb(!0),cw(e,{get onClose(){return o()},className:`jse-repair-modal`,children:(e,t)=>{vw(e,{get onParse(){return r()},get onRepair(){return i()},onApply:s,onCancel:c,get text(){return n()},set text(e){n(e)},$$legacy:!0})},$$slots:{default:!0}}),n2()}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
div.jse-collapsed-items.svelte-1v6dhm4 {
  margin-left: calc(var(--level) * var(--jse-indent-size, calc(1em + 4px)));
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  color: var(--jse-collapsed-items-link-color, rgba(0, 0, 0, 0.38));
  padding: calc(0.5 * var(--jse-padding, 10px));
  border: 8px solid transparent;
  border-width: 8px 0;
  background-color: var(--jse-contents-background-color, transparent);
  background-image: linear-gradient(var(--jse-collapsed-items-background-color, #f5f5f5), var(--jse-collapsed-items-background-color, #f5f5f5)), linear-gradient(to bottom right, transparent 50.5%, var(--jse-collapsed-items-background-color, #f5f5f5) 50.5%), linear-gradient(to bottom left, transparent 50.5%, var(--jse-collapsed-items-background-color, #f5f5f5) 50.5%), linear-gradient(to top right, transparent 50.5%, var(--jse-collapsed-items-background-color, #f5f5f5) 50.5%), linear-gradient(to top left, transparent 50.5%, var(--jse-collapsed-items-background-color, #f5f5f5) 50.5%);
  background-repeat: repeat, repeat-x, repeat-x, repeat-x, repeat-x;
  background-position: 0 0, 8px 0, 8px 0, 8px 100%, 8px 100%;
  background-size: auto auto, 16px 16px, 16px 16px, 16px 16px, 16px 16px;
  background-clip: padding-box, border-box, border-box, border-box, border-box;
  background-origin: padding-box, border-box, border-box, border-box, border-box;
  display: flex;
}
div.jse-collapsed-items.jse-selected.svelte-1v6dhm4 {
  background-color: var(--jse-selection-background-color, #d3d3d3);
  --jse-collapsed-items-background-color: var(--jse-collapsed-items-selected-background-color, #c2c2c2);
}
div.jse-collapsed-items.svelte-1v6dhm4 div.jse-text:where(.svelte-1v6dhm4),
div.jse-collapsed-items.svelte-1v6dhm4 button.jse-expand-items:where(.svelte-1v6dhm4) {
  margin: 0 calc(0.5 * var(--jse-padding, 10px));
}
div.jse-collapsed-items.svelte-1v6dhm4 div.jse-text:where(.svelte-1v6dhm4) {
  display: inline;
}
div.jse-collapsed-items.svelte-1v6dhm4 button.jse-expand-items:where(.svelte-1v6dhm4) {
  font-family: inherit;
  font-size: inherit;
  color: var(--jse-collapsed-items-link-color, rgba(0, 0, 0, 0.38));
  background: none;
  border: none;
  padding: 0;
  text-decoration: underline;
  cursor: pointer;
}
div.jse-collapsed-items.svelte-1v6dhm4 button.jse-expand-items:where(.svelte-1v6dhm4):hover, div.jse-collapsed-items.svelte-1v6dhm4 button.jse-expand-items:where(.svelte-1v6dhm4):focus {
  color: var(--jse-collapsed-items-link-color-highlight, #ee5341);
}`);var bw=X(`<button type="button" class="jse-expand-items svelte-1v6dhm4"> </button>`),xw=X(`<div role="none"><div><div class="jse-text svelte-1v6dhm4"> </div> <!></div></div>`);function Sw(e,t){t2(t,!1);var n=B(void 0,!0),r=B(void 0,!0),i=B(void 0,!0),a=B(void 0,!0),o=B(void 0,!0),s=$(t,`visibleSections`,9),c=$(t,`sectionIndex`,9),l=$(t,`total`,9),u=$(t,`path`,9),d=$(t,`selection`,9),f=$(t,`onExpandSection`,9),p=$(t,`context`,9);W(()=>(J(s()),J(c())),()=>{V(n,s()[c()])}),W(()=>K(n),()=>{V(r,K(n).end)}),W(()=>(J(s()),J(c()),J(l())),()=>{V(i,s()[c()+1]?s()[c()+1].start:l())}),W(()=>(J(p()),J(d()),J(u()),K(r)),()=>{V(a,U7(p().getJson(),d(),u().concat(String(K(r)))))}),W(()=>(K(r),K(i)),()=>{V(o,function(e,t){var n={start:e,end:Math.min(c5(e),t)},r=Math.max(l5((e+t)/2),e),i={start:r,end:Math.min(c5(r),t)},a=l5(t),o=a===t?a-Wx:a,s={start:Math.max(o,e),end:t},c=[n],l=i.start>=n.end&&i.end<=s.start;return l&&c.push(i),s.start>=(l?i.end:n.end)&&c.push(s),c}(K(r),K(i)))}),h3(),Pb(!0);var m,h,g=xw(),_=H(H(g)),v=H(_);W6(U(_,2),1,()=>K(o),H6,(e,t)=>{var n=bw(),r=H(n);G(()=>S6(r,`show ${K(t),q(()=>K(t).start)??``}-${K(t),q(()=>K(t).end)??``}`)),Y(`click`,n,()=>f()(u(),K(t))),Z(e,n)}),G(()=>{m=ab(g,1,`jse-collapsed-items svelte-1v6dhm4`,null,m,{"jse-selected":K(a)}),h=sb(g,``,h,{"--level":(J(u()),q(()=>u().length+2))}),S6(v,`Items ${K(r)??``}-${K(i)??``}`)}),Y(`mousemove`,g,function(e){e.stopPropagation()}),Z(e,g),n2()}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-context-menu-pointer.svelte-10ijtzr {
  position: absolute;
  top: calc(-0.5 * var(--jse-context-menu-pointer-size, calc(1em + 4px)));
  right: calc(-0.5 * var(--jse-context-menu-pointer-size, calc(1em + 4px)));
  width: var(--jse-context-menu-pointer-size, calc(1em + 4px));
  height: var(--jse-context-menu-pointer-size, calc(1em + 4px));
  padding: 0;
  margin: 0;
  cursor: pointer;
  background: transparent;
  border-radius: 2px;
  background: var(--jse-context-menu-pointer-hover-background, #b2b2b2);
  color: var(--jse-context-menu-pointer-color, var(--jse-context-menu-color, var(--jse-text-color-inverse, #fff)));
  border: none;
  box-shadow: var(--jse-controls-box-shadow, 0 2px 6px 0 rgba(0, 0, 0, 0.24));
}
.jse-context-menu-pointer.jse-root.svelte-10ijtzr {
  top: 0;
  right: calc(-2px - var(--jse-context-menu-pointer-size, calc(1em + 4px)));
}
.jse-context-menu-pointer.jse-insert.svelte-10ijtzr {
  right: -1px;
}
.jse-context-menu-pointer.svelte-10ijtzr:hover {
  background: var(--jse-context-menu-pointer-background-highlight, var(--jse-context-menu-background-highlight, #7a7a7a));
}
.jse-context-menu-pointer.jse-selected.svelte-10ijtzr {
  background: var(--jse-context-menu-pointer-background, var(--jse-context-menu-background, #656565));
}
.jse-context-menu-pointer.jse-selected.svelte-10ijtzr:hover {
  background: var(--jse-context-menu-pointer-background-highlight, var(--jse-context-menu-background-highlight, #7a7a7a));
}`);var Cw=X(`<button type="button"><!></button>`);function ww(e,t){t2(t,!1);var n=$(t,`root`,9,!1),r=$(t,`insert`,9,!1),i=$(t,`selected`,9),a=$(t,`onContextMenu`,9);Pb(!0);var o,s=Cw();Ix(H(s),{get data(){return G0}}),G(()=>{o=ab(s,1,`jse-context-menu-pointer svelte-10ijtzr`,null,o,{"jse-root":n(),"jse-insert":r(),"jse-selected":i()}),bb(s,`title`,Zx)}),Y(`click`,s,function(e){for(var t=e.target;t&&t.nodeName!==`BUTTON`;)t=t.parentNode;t&&a()({anchor:t,left:0,top:0,width:i5,height:r5,offsetTop:2,offsetLeft:0,showTip:!0})}),Z(e,s),n2()}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-key.svelte-1n4cez4 {
  display: inline-block;
  min-width: 2em;
  padding: 0 5px;
  box-sizing: border-box;
  outline: none;
  border-radius: 1px;
  vertical-align: top;
  color: var(--jse-key-color, #1a1a1a);
  word-break: normal;
  overflow-wrap: normal;
  white-space: pre-wrap;
}
.jse-key.jse-empty.svelte-1n4cez4 {
  min-width: 3em;
  outline: 1px dotted var(--jse-tag-background, rgba(0, 0, 0, 0.2));
  -moz-outline-radius: 2px;
}
.jse-key.jse-empty.svelte-1n4cez4::after {
  pointer-events: none;
  color: var(--jse-tag-background, rgba(0, 0, 0, 0.2));
  content: "key";
}`);var Tw=X(`<div role="none" data-type="selectable-key"><!></div>`),Ew=X(`<!> <!>`,1),Dw=X(`<div role="button" tabindex="-1" class="jse-value" data-type="selectable-value"></div>`);function Ow(e,t){t2(t,!0);var n=J2(()=>d7(t.selection)&&L7(t.selection)),r=J2(()=>t.context.onRenderValue({path:t.path,value:t.value,mode:t.context.mode,truncateTextSize:t.context.truncateTextSize,readOnly:t.context.readOnly,enforceString:t.enforceString,isEditing:K(n),parser:t.context.parser,normalization:t.context.normalization,selection:t.selection,searchResultItems:t.searchResultItems,onPatch:t.context.onPatch,onPasteJson:t.context.onPasteJson,onSelect:t.context.onSelect,onFind:t.context.onFind,findNextInside:t.context.findNextInside,focus:t.context.focus})),i=_6();W6(o3(i),17,()=>K(r),H6,(e,t)=>{var n=_6(),r=o3(n),i=e=>{var n=J2(()=>K(t).action),r=Dw();Q6(r,(e,t)=>K(n)?.(e,t),()=>K(t).props),Z(e,r)},a=J2(()=>x5(K(t))),o=e=>{var n=J2(()=>K(t).component),r=_6();Z6(o3(r),()=>K(n),(e,n)=>{n(e,Vb(()=>K(t).props))}),Z(e,r)};Q(r,e=>{K(a)?e(i):e(o,-1)}),Z(e,n)}),Z(e,i),n2()}var kw={selecting:!1,selectionAnchor:void 0,selectionAnchorType:void 0,selectionFocus:void 0,dragging:!1};function Aw(e){var t=e.json,n=e.selection,r=e.deltaY,i=e.items;if(!n)return{operations:void 0,updatedSelection:void 0,offset:0};var a=r<0?function(e){for(var t=e.json,n=e.items,r=e.selection,i=e.deltaY,a=v7(t,r),o=n.findIndex(e=>Re(e.path,a)),s=()=>n[c-1]?.height,c=o,l=0;s()!==void 0&&Math.abs(i)>l+s()/2;)l+=s(),--c;var u=n[c].path,d=c-o;return c!==o&&n[c]!==void 0?{beforePath:u,offset:d}:void 0}({json:t,selection:n,deltaY:r,items:i}):function(e){for(var t=e.json,n=e.items,r=e.selection,i=e.deltaY,a=y7(t,r),o=n.findIndex(e=>Re(e.path,a)),s=0,c=o,l=()=>n[c+1]?.height;l()!==void 0&&Math.abs(i)>s+l()/2;)s+=l(),c+=1;var u=I(t,Sd(a)),d=n[Array.isArray(u)?c:c+1]?.path,f=c-o;return d?{beforePath:d,offset:f}:{append:!0,offset:f}}({json:t,selection:n,deltaY:r,items:i});if(!a||a.offset===0)return{operations:void 0,updatedSelection:void 0,offset:0};var o=function(e,t,n){if(!t)return[];var r=`beforePath`in n?n.beforePath:void 0,i=`append`in n?n.append:void 0,a=Sd(G7(t)),o=I(e,a);if(!(i||r&&D7(r,a)&&r.length>a.length))return[];var s=v7(e,t),c=y7(e,t),l=kl(s),u=kl(c),d=r?r[a.length]:void 0;if(!kn(o)){if(On(o)){var f=qb(l),p=qb(u),m=d===void 0?o.length:qb(d);return zg(p-f+1,m<f?e=>({op:`move`,from:Xn(a.concat(String(f+e))),path:Xn(a.concat(String(m+e)))}):()=>({op:`move`,from:Xn(a.concat(String(f))),path:Xn(a.concat(String(m)))}))}throw Error(`Cannot create move operations: parent must be an Object or Array`)}var h=Object.keys(o),g=h.indexOf(l),_=h.indexOf(u),v=i?h.length:d===void 0?-1:h.indexOf(d);return g!==-1&&_!==-1&&v!==-1?v>g?[...h.slice(g,_+1),...h.slice(v,h.length)].map(e=>a9(a,e)):[...h.slice(v,g),...h.slice(_+1,h.length)].map(e=>a9(a,e)):[]}(t,n,a),s=I(t,Sd(v7(t,n)));return Array.isArray(s)?{operations:o,updatedSelection:function(e){var t=e.items,n=e.json,r=e.selection,i=e.offset,a=v7(n,r),o=y7(n,r),s=t.findIndex(e=>Re(e.path,a)),c=t.findIndex(e=>Re(e.path,o));return F7(t[s+i]?.path,t[c+i]?.path)}({items:i,json:t,selection:n,offset:a.offset}),offset:a.offset}:{operations:o,updatedSelection:void 0,offset:a.offset}}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
button.jse-validation-error.svelte-q6a061 {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  padding: 5px;
  margin: 0;
  padding: 0;
  margin: 0;
  vertical-align: top;
  display: inline-flex;
  color: var(--jse-error-color, #ee5341);
}

button.jse-validation-info.svelte-q6a061 {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  padding: 5px;
  margin: 0;
  padding: 0;
  margin: 0;
  vertical-align: top;
  display: inline-flex;
  color: var(--jse-info-color, #4f91ff);
}

button.jse-validation-warning.svelte-q6a061 {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  padding: 5px;
  margin: 0;
  padding: 0;
  margin: 0;
  vertical-align: top;
  display: inline-flex;
  color: var(--jse-warning-color, #fdc539);
}`);var jw=X(`<button type="button"><!></button>`);function Mw(e,t){t2(t,!1);var n=B(),r=e2(`absolute-popup`),i=$(t,`validationError`,8),a=$(t,`onExpand`,8);W(()=>J(i()),()=>{V(n,b5(i())&&i().isChildError?`Contains invalid data`:i().message)}),h3(),Pb();var o=jw();Ix(H(o),{get data(){return L0}}),m3(()=>Y(`click`,o,function(){var e,t=[...arguments];(e=a())==null||e.apply(this,t)})),Q6(o,(e,t)=>M9?.(e,t),()=>R({text:K(n)},r)),G(()=>ab(o,1,`jse-validation-${J(i()),q(()=>i().severity)??``}`,`svelte-q6a061`)),Z(e,o),n2()}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-expand.svelte-1qi6rc1 {
  width: var(--jse-indent-size, calc(1em + 4px));
  padding: 0;
  margin: 0;
  border: none;
  cursor: pointer;
  background: transparent;
  color: var(--jse-delimiter-color, rgba(0, 0, 0, 0.38));
  font-size: var(--jse-font-size-mono, 14px);
  height: var(--jse-line-height, calc(1em + 4px));
}
.jse-expand.svelte-1qi6rc1:hover {
  opacity: 0.8;
}

.jse-meta.svelte-1qi6rc1,
.jse-separator.svelte-1qi6rc1,
.jse-index.svelte-1qi6rc1,
.jse-bracket.svelte-1qi6rc1 {
  vertical-align: top;
  color: var(--jse-delimiter-color, rgba(0, 0, 0, 0.38));
}

.jse-index.svelte-1qi6rc1 {
  padding: 0 calc(0.5 * var(--jse-padding, 10px));
}

.jse-bracket.svelte-1qi6rc1 {
  padding: 0 2px;
}
.jse-bracket.jse-expanded.svelte-1qi6rc1 {
  padding-right: var(--jse-padding, 10px);
}

.jse-identifier.svelte-1qi6rc1 {
  vertical-align: top;
  position: relative;
}

.jse-json-node.svelte-1qi6rc1 {
  position: relative;
  color: var(--jse-text-color, #4d4d4d);
}
.jse-json-node.jse-root.svelte-1qi6rc1 {
  min-height: 100%;
  padding-bottom: 2px;
  box-sizing: border-box;
}
.jse-json-node.jse-root.svelte-1qi6rc1 > .jse-contents-outer:where(.svelte-1qi6rc1) > .jse-contents:where(.svelte-1qi6rc1) {
  padding-left: 0;
}
.jse-json-node.svelte-1qi6rc1 .jse-props:where(.svelte-1qi6rc1),
.jse-json-node.svelte-1qi6rc1 .jse-items:where(.svelte-1qi6rc1) {
  position: relative;
}
.jse-json-node.svelte-1qi6rc1 .jse-header-outer:where(.svelte-1qi6rc1),
.jse-json-node.svelte-1qi6rc1 .jse-footer-outer:where(.svelte-1qi6rc1) {
  display: flex;
  margin-left: calc(var(--level) * var(--jse-indent-size, calc(1em + 4px)));
}
.jse-json-node.svelte-1qi6rc1 .jse-header:where(.svelte-1qi6rc1) {
  position: relative;
}
.jse-json-node.svelte-1qi6rc1 .jse-header:where(.svelte-1qi6rc1) .jse-meta:where(.svelte-1qi6rc1) > .jse-meta-inner:where(.svelte-1qi6rc1) {
  display: flex;
  justify-content: center;
}
.jse-json-node.svelte-1qi6rc1 .jse-contents-outer:where(.svelte-1qi6rc1) {
  display: flex;
  margin-left: calc(var(--level) * var(--jse-indent-size, calc(1em + 4px)));
}
.jse-json-node.svelte-1qi6rc1 .jse-header:where(.svelte-1qi6rc1),
.jse-json-node.svelte-1qi6rc1 .jse-contents:where(.svelte-1qi6rc1) {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
}
.jse-json-node.svelte-1qi6rc1 .jse-contents:where(.svelte-1qi6rc1) {
  padding-left: var(--jse-indent-size, calc(1em + 4px));
  cursor: var(--jse-contents-cursor, pointer);
}
.jse-json-node.svelte-1qi6rc1 .jse-contents:where(.svelte-1qi6rc1) .jse-value-outer:where(.svelte-1qi6rc1) {
  display: inline-flex;
}
.jse-json-node.svelte-1qi6rc1 .jse-footer:where(.svelte-1qi6rc1) {
  display: inline-flex;
  padding-left: calc(var(--jse-indent-size, calc(1em + 4px)) + 5px);
}
.jse-json-node.svelte-1qi6rc1 .jse-header:where(.svelte-1qi6rc1),
.jse-json-node.svelte-1qi6rc1 .jse-contents:where(.svelte-1qi6rc1),
.jse-json-node.svelte-1qi6rc1 .jse-footer:where(.svelte-1qi6rc1) {
  background: var(--jse-contents-background-color, transparent);
}
.jse-json-node.svelte-1qi6rc1 .jse-insert-selection-area:where(.svelte-1qi6rc1) {
  padding: 0 calc(0.5 * var(--jse-padding, 10px));
  flex: 1;
}
.jse-json-node.svelte-1qi6rc1 .jse-insert-selection-area.jse-inside:where(.svelte-1qi6rc1) {
  display: inline-flex;
  align-items: center;
}
.jse-json-node.svelte-1qi6rc1 .jse-insert-selection-area.jse-after:where(.svelte-1qi6rc1) {
  display: flex;
  align-items: flex-end;
}
.jse-json-node.svelte-1qi6rc1 .jse-context-menu-pointer-anchor:where(.svelte-1qi6rc1) {
  position: relative;
}
.jse-json-node.svelte-1qi6rc1 .jse-insert-area:where(.svelte-1qi6rc1) {
  display: flex;
  position: relative;
  z-index: 1;
  margin-left: calc(var(--level) * var(--jse-indent-size, calc(1em + 4px)));
  max-width: 250px;
  min-width: 100px;
  height: 0;
  margin-right: calc(0.5 * var(--jse-padding, 10px));
  outline: 1px solid;
}
.jse-json-node.svelte-1qi6rc1 .jse-insert-area.jse-hovered:where(.svelte-1qi6rc1) {
  outline-color: var(--jse-context-menu-pointer-hover-background, #b2b2b2);
}
.jse-json-node.svelte-1qi6rc1 .jse-key-outer:where(.svelte-1qi6rc1) {
  position: relative;
}
.jse-json-node.svelte-1qi6rc1 .jse-key-outer:where(.svelte-1qi6rc1):hover,
.jse-json-node.svelte-1qi6rc1 .jse-value-outer:where(.svelte-1qi6rc1):hover,
.jse-json-node.svelte-1qi6rc1 .jse-meta:where(.svelte-1qi6rc1):hover,
.jse-json-node.svelte-1qi6rc1 .jse-footer:where(.svelte-1qi6rc1):hover {
  background: var(--jse-hover-background-color, rgba(0, 0, 0, 0.06));
  cursor: var(--jse-contents-cursor, pointer);
}
.jse-json-node.jse-hovered.svelte-1qi6rc1:not(.jse-selected):not(.jse-selected-value) .jse-value-outer,
.jse-json-node.jse-hovered.svelte-1qi6rc1:not(.jse-selected):not(.jse-selected-value) .jse-meta,
.jse-json-node.jse-hovered.svelte-1qi6rc1:not(.jse-selected):not(.jse-selected-value) .jse-items .jse-header,
.jse-json-node.jse-hovered.svelte-1qi6rc1:not(.jse-selected):not(.jse-selected-value) .jse-items .jse-contents,
.jse-json-node.jse-hovered.svelte-1qi6rc1:not(.jse-selected):not(.jse-selected-value) .jse-props .jse-header,
.jse-json-node.jse-hovered.svelte-1qi6rc1:not(.jse-selected):not(.jse-selected-value) .jse-props .jse-contents,
.jse-json-node.jse-hovered.svelte-1qi6rc1:not(.jse-selected):not(.jse-selected-value) .jse-footer {
  background: var(--jse-hover-background-color, rgba(0, 0, 0, 0.06));
  cursor: var(--jse-contents-cursor, pointer);
}
.jse-json-node.jse-hovered.svelte-1qi6rc1:not(.jse-selected):not(.jse-selected-value) .jse-value-outer .jse-value-outer,
.jse-json-node.jse-hovered.svelte-1qi6rc1:not(.jse-selected):not(.jse-selected-value) .jse-value-outer .jse-meta,
.jse-json-node.jse-hovered.svelte-1qi6rc1:not(.jse-selected):not(.jse-selected-value) .jse-meta .jse-value-outer,
.jse-json-node.jse-hovered.svelte-1qi6rc1:not(.jse-selected):not(.jse-selected-value) .jse-meta .jse-meta,
.jse-json-node.jse-hovered.svelte-1qi6rc1:not(.jse-selected):not(.jse-selected-value) .jse-items .jse-header .jse-value-outer,
.jse-json-node.jse-hovered.svelte-1qi6rc1:not(.jse-selected):not(.jse-selected-value) .jse-items .jse-header .jse-meta,
.jse-json-node.jse-hovered.svelte-1qi6rc1:not(.jse-selected):not(.jse-selected-value) .jse-items .jse-contents .jse-value-outer,
.jse-json-node.jse-hovered.svelte-1qi6rc1:not(.jse-selected):not(.jse-selected-value) .jse-items .jse-contents .jse-meta,
.jse-json-node.jse-hovered.svelte-1qi6rc1:not(.jse-selected):not(.jse-selected-value) .jse-props .jse-header .jse-value-outer,
.jse-json-node.jse-hovered.svelte-1qi6rc1:not(.jse-selected):not(.jse-selected-value) .jse-props .jse-header .jse-meta,
.jse-json-node.jse-hovered.svelte-1qi6rc1:not(.jse-selected):not(.jse-selected-value) .jse-props .jse-contents .jse-value-outer,
.jse-json-node.jse-hovered.svelte-1qi6rc1:not(.jse-selected):not(.jse-selected-value) .jse-props .jse-contents .jse-meta,
.jse-json-node.jse-hovered.svelte-1qi6rc1:not(.jse-selected):not(.jse-selected-value) .jse-footer .jse-value-outer,
.jse-json-node.jse-hovered.svelte-1qi6rc1:not(.jse-selected):not(.jse-selected-value) .jse-footer .jse-meta {
  background: none;
}
.jse-json-node.jse-selected.svelte-1qi6rc1 .jse-header:where(.svelte-1qi6rc1),
.jse-json-node.jse-selected.svelte-1qi6rc1 .jse-contents:where(.svelte-1qi6rc1),
.jse-json-node.jse-selected.svelte-1qi6rc1 .jse-footer:where(.svelte-1qi6rc1) {
  background: var(--jse-selection-background-color, #d3d3d3);
  cursor: var(--jse-contents-selected-cursor, grab);
}
.jse-json-node.jse-selected.svelte-1qi6rc1 .jse-key-outer:where(.svelte-1qi6rc1):hover,
.jse-json-node.jse-selected.svelte-1qi6rc1 .jse-value-outer:where(.svelte-1qi6rc1):hover,
.jse-json-node.jse-selected.svelte-1qi6rc1 .jse-meta:where(.svelte-1qi6rc1):hover,
.jse-json-node.jse-selected.svelte-1qi6rc1 .jse-footer:where(.svelte-1qi6rc1):hover {
  background: inherit;
  cursor: inherit;
}
.jse-json-node.svelte-1qi6rc1 .jse-key-outer.jse-selected-key:where(.svelte-1qi6rc1) {
  background: var(--jse-selection-background-color, #d3d3d3);
  cursor: var(--jse-contents-selected-cursor, grab);
}
.jse-json-node.jse-selected-value.svelte-1qi6rc1 .jse-value-outer,
.jse-json-node.jse-selected-value.svelte-1qi6rc1 .jse-meta,
.jse-json-node.jse-selected-value.svelte-1qi6rc1 .jse-items .jse-header,
.jse-json-node.jse-selected-value.svelte-1qi6rc1 .jse-items .jse-contents,
.jse-json-node.jse-selected-value.svelte-1qi6rc1 .jse-props .jse-header,
.jse-json-node.jse-selected-value.svelte-1qi6rc1 .jse-props .jse-contents,
.jse-json-node.jse-selected-value.svelte-1qi6rc1 .jse-footer {
  background: var(--jse-selection-background-color, #d3d3d3);
  cursor: var(--jse-contents-selected-cursor, grab);
}
.jse-json-node.jse-selected-value.svelte-1qi6rc1 .jse-value-outer .jse-key-outer:hover,
.jse-json-node.jse-selected-value.svelte-1qi6rc1 .jse-meta .jse-key-outer:hover,
.jse-json-node.jse-selected-value.svelte-1qi6rc1 .jse-items .jse-header .jse-key-outer:hover,
.jse-json-node.jse-selected-value.svelte-1qi6rc1 .jse-items .jse-contents .jse-key-outer:hover,
.jse-json-node.jse-selected-value.svelte-1qi6rc1 .jse-props .jse-header .jse-key-outer:hover,
.jse-json-node.jse-selected-value.svelte-1qi6rc1 .jse-props .jse-contents .jse-key-outer:hover,
.jse-json-node.jse-selected-value.svelte-1qi6rc1 .jse-footer .jse-key-outer:hover {
  background: inherit;
  cursor: inherit;
}
.jse-json-node.jse-readonly.svelte-1qi6rc1 {
  --jse-contents-selected-cursor: pointer;
}
.jse-json-node.svelte-1qi6rc1 .jse-insert-area.jse-selected:where(.svelte-1qi6rc1) {
  outline-color: var(--jse-context-menu-pointer-background, var(--jse-context-menu-background, #656565));
}`);var Nw=Ib(()=>kw),Pw=X(`<div class="jse-separator svelte-1qi6rc1">:</div>`),Fw=X(`<div class="jse-bracket svelte-1qi6rc1">[</div> <!> &nbsp;`,1),Iw=X(`<div class="jse-bracket svelte-1qi6rc1">[</div> <!> <div class="jse-bracket svelte-1qi6rc1">]</div>`,1),Lw=X(`<div class="jse-context-menu-pointer-anchor svelte-1qi6rc1"><!></div>`),Rw=X(`<div role="none" class="jse-insert-selection-area jse-inside svelte-1qi6rc1" data-type="insert-selection-area-inside"></div>`),zw=X(`<div role="none" class="jse-insert-selection-area jse-after svelte-1qi6rc1" data-type="insert-selection-area-after"></div>`),Bw=X(`<div data-type="insert-selection-area-inside"><!></div>`),Vw=X(`<div slot="identifier" class="jse-identifier svelte-1qi6rc1"><div class="jse-index svelte-1qi6rc1"> </div></div>`),Hw=X(`<!> <!>`,1),Uw=X(`<div class="jse-items svelte-1qi6rc1"><!> <!></div> <div class="jse-footer-outer svelte-1qi6rc1"><div data-type="selectable-value" class="jse-footer svelte-1qi6rc1"><span class="jse-bracket svelte-1qi6rc1">]</span></div> <!></div>`,1),Ww=X(`<div class="jse-header-outer svelte-1qi6rc1"><div class="jse-header svelte-1qi6rc1"><button type="button" class="jse-expand svelte-1qi6rc1" title="Expand or collapse this array (Ctrl+Click to expand/collapse recursively)"><!></button> <!> <!> <div class="jse-meta svelte-1qi6rc1"><div class="jse-meta-inner svelte-1qi6rc1" data-type="selectable-value"><!></div></div> <!></div> <!> <!></div> <!>`,1),Gw=X(`<div class="jse-bracket jse-expanded svelte-1qi6rc1">&lbrace;</div>`),Kw=X(`<div class="jse-bracket svelte-1qi6rc1">&lbrace;</div> <!> <div class="jse-bracket svelte-1qi6rc1">&rbrace;</div>`,1),qw=X(`<div slot="identifier"><!></div>`),Jw=X(`<div class="jse-props svelte-1qi6rc1"><!> <!></div> <div class="jse-footer-outer svelte-1qi6rc1"><div data-type="selectable-value" class="jse-footer svelte-1qi6rc1"><div class="jse-bracket svelte-1qi6rc1">&rbrace;</div></div> <!></div>`,1),Yw=X(`<div class="jse-header-outer svelte-1qi6rc1"><div class="jse-header svelte-1qi6rc1"><button type="button" class="jse-expand svelte-1qi6rc1" title="Expand or collapse this object (Ctrl+Click to expand/collapse recursively)"><!></button> <!> <!> <div class="jse-meta svelte-1qi6rc1" data-type="selectable-value"><div class="jse-meta-inner svelte-1qi6rc1"><!></div></div> <!></div> <!> <!></div> <!>`,1),Xw=X(`<div class="jse-contents-outer svelte-1qi6rc1"><div class="jse-contents svelte-1qi6rc1"><!> <!> <div class="jse-value-outer svelte-1qi6rc1"><!></div> <!></div> <!> <!></div>`),Zw=X(`<div data-type="insert-selection-area-after"><!></div>`),Qw=X(`<div role="treeitem" tabindex="-1"><!> <!></div>`);function $w(e,t){t2(t,!1);var n=B(void 0,!0),r=B(void 0,!0),i=$(t,`pointer`,9),a=$(t,`value`,9),o=$(t,`state`,9),s=$(t,`validationErrors`,9),c=$(t,`searchResults`,9),l=$(t,`selection`,9),u=$(t,`context`,9),d=$(t,`onDragSelectionStart`,9),f=Hb(`jsoneditor:JSONNode`),p=B(void 0,!0),m=void 0,h=B(void 0,!0),g=B(void 0,!0),_=B(void 0,!0),v=B(void 0,!0),y=B(void 0,!0),b=B(void 0,!0),x=B(void 0,!0);function S(e){e.stopPropagation();var t=_x(e);u().onExpand(K(g),!K(_),t)}function C(){u().onExpand(K(g),!0)}function w(e,t){var n=e9(K(g),Object.keys(a()),e,t);return u().onPatch(n),kl(Yn(n[0].path))}function T(e){u().onDrag(e)}function E(e){Nw().selecting&&(Nw(Nw().selecting=!1),e.stopPropagation()),u().onDragEnd(),document.removeEventListener(`mousemove`,T,!0),document.removeEventListener(`mouseup`,E)}function ee(){var e;return((e=u().findElement([]))==null||(e=e.getBoundingClientRect())==null?void 0:e.top)||0}function te(e,t){var n=ee()-e.initialContentTop;return t.clientY-e.initialClientY-n}function ne(e){if(!u().readOnly&&l()){var t=Sd(G7(l()));if(Re(K(g),t)){var n=function(e,t){var n=[];function r(e){var t=K(g).concat(e),r=u().findElement(t);r!==void 0&&n.push({path:t,height:r.clientHeight})}if(Array.isArray(a())){var i=u().getJson();if(i===void 0)return;var o=v7(i,e),s=y7(i,e),c=parseInt(kl(o),10),l=parseInt(kl(s),10),d=t.find(e=>c>=e.start&&l<=e.end);if(!d)return;var f=d.start,p=d.end;f8(f,Math.min(a().length,p),e=>r(String(e)))}else Object.keys(a()).forEach(r);return n}(l(),K(y)||qx);if(f(`dragSelectionStart`,{selection:l(),items:n}),n){var r=u().getJson();if(r!==void 0){var i=v7(r,l()),o=n.findIndex(e=>Re(e.path,i)),s=Aw({json:r,selection:u().getSelection(),deltaY:0,items:n}).offset;V(h,{initialTarget:e.target,initialClientY:e.clientY,initialContentTop:ee(),selectionStartIndex:o,selectionItemsCount:g7(r,l()).length,items:n,offset:s,didMoveItems:!1}),Nw(Nw().dragging=!0),document.addEventListener(`mousemove`,re,!0),document.addEventListener(`mouseup`,D)}}else f(`Cannot drag the current selection (probably spread over multiple sections)`)}else d()(e)}}function re(e){if(K(h)){var t=u().getJson();if(t===void 0)return;var n=te(K(h),e),r=Aw({json:t,selection:u().getSelection(),deltaY:n,items:K(h).items}).offset;r!==K(h).offset&&(f(`drag selection`,r,n),V(h,R(R({},K(h)),{},{offset:r,didMoveItems:!0})))}}function D(e){if(K(h)){var t=u().getJson();if(t===void 0)return;var n=te(K(h),e),r=Aw({json:t,selection:u().getSelection(),deltaY:n,items:K(h).items}),i=r.operations,a=r.updatedSelection;if(i)u().onPatch(i,(e,t)=>({state:t,selection:a??l()}));else if(e.target===K(h).initialTarget&&!K(h).didMoveItems){var o=dx(e.target),s=px(e.target);s&&u().onSelect(V7(o,s))}V(h,void 0),Nw(Nw().dragging=!1),document.removeEventListener(`mousemove`,re,!0),document.removeEventListener(`mouseup`,D)}}function ie(e){e.shiftKey||(e.stopPropagation(),e.preventDefault(),u().onSelect(N7(K(g))))}function ae(e){e.shiftKey||(e.stopPropagation(),e.preventDefault(),u().onSelect(P7(K(g))))}function O(e){u().onSelect(N7(K(g))),P4(),u().onContextMenu(e)}function k(e){u().onSelect(P7(K(g))),P4(),u().onContextMenu(e)}W(()=>J(i()),()=>{V(g,Yn(i()))}),W(()=>J(i()),()=>{V(n,encodeURIComponent(i()))}),W(()=>J(o()),()=>{V(_,!!T5(o())&&o().expanded)}),W(()=>(J(a()),J(o())),()=>{V(v,Z5(a(),o(),[]))}),W(()=>J(o()),()=>{V(y,C5(o())?o().visibleSections:void 0)}),W(()=>J(s()),()=>{V(b,s()?.validationError)}),W(()=>(J(u()),J(l()),K(g)),()=>{V(x,U7(u().getJson(),l(),K(g)))}),W(()=>K(g),()=>{V(r,K(g).length===0)}),h3(),Pb(!0);var oe,se,ce=Qw(),le=H(ce),ue=e=>{var n=Ww(),d=o3(n),f=H(d),m=H(f),v=H(m),w=e=>{Ix(e,{get data(){return G0}})},T=e=>{Ix(e,{get data(){return f0}})};Q(v,e=>{K(_)?e(w):e(T,-1)});var E=U(m,2);X6(E,t,`identifier`,{},null);var ee=U(E,2),te=e=>{Z(e,Pw())};Q(ee,e=>{K(r)||e(te)});var re=U(ee,2),D=H(H(re)),k=e=>{var t=Fw();D9(U(o3(t),2),{children:(e,t)=>{var n=g6();G(()=>S6(n,`${J(a()),q(()=>a().length)??``}
                ${J(a()),q(()=>a().length===1?`item`:`items`)??``}`)),Z(e,n)},$$slots:{default:!0}}),Z(e,t)},oe=e=>{var t=Iw();D9(U(o3(t),2),{onclick:C,children:(e,t)=>{var n=g6();G(()=>S6(n,`${J(a()),q(()=>a().length)??``}
                ${J(a()),q(()=>a().length===1?`item`:`items`)??``}`)),Z(e,n)},$$slots:{default:!0}}),Z(e,t)};Q(D,e=>{K(_)?e(k):e(oe,-1)});var se=U(re,2),ce=e=>{var t=Lw();ww(H(t),{get root(){return K(r)},selected:!0,get onContextMenu(){return J(u()),q(()=>u().onContextMenu)}}),Z(e,t)},le=J2(()=>(J(u()),K(x),J(l()),J(d7),J(f7),J(L7),J(Re),J(G7),K(g),q(()=>!u().readOnly&&K(x)&&l()&&(d7(l())||f7(l()))&&!L7(l())&&Re(G7(l()),K(g)))));Q(se,e=>{K(le)&&e(ce)});var ue=U(f,2),de=e=>{Mw(e,{get validationError(){return K(b)},onExpand:C})};Q(ue,e=>{K(b),K(_),q(()=>K(b)&&(!K(_)||!K(b).isChildError))&&e(de)});var fe=U(ue,2),pe=e=>{var t=Rw();Y(`click`,t,ie),Z(e,t)},me=e=>{var t=zw();Y(`click`,t,ae),Z(e,t)};Q(fe,e=>{K(_)?e(pe):e(me,-1)});var he=U(d,2),ge=e=>{var t=Uw(),n=o3(t),d=H(n),f=e=>{var t,n,r=Bw(),i=H(r),a=Y2(()=>(K(x),J(l7),J(l()),q(()=>K(x)&&l7(l()))));ww(i,{insert:!0,get selected(){return K(a)},onContextMenu:O}),G(e=>{t=ab(r,1,`jse-insert-area jse-inside svelte-1qi6rc1`,null,t,e),bb(r,`title`,Xx),n=sb(r,``,n,{"--level":(K(g),q(()=>K(g).length+1))})},[()=>({"jse-hovered":K(p)===Qx,"jse-selected":K(x)&&l7(l())})]),Z(e,r)},m=J2(()=>(J(u()),K(p),J(Qx),K(x),J(l7),J(l()),q(()=>!u().readOnly&&(K(p)===Qx||K(x)&&l7(l())))));Q(d,e=>{K(m)&&e(f)}),W6(U(d,2),1,()=>K(y)||qx,H6,(e,t,n)=>{var r=Hw(),d=o3(r);W6(d,1,()=>(J(a()),K(t),K(h),q(()=>function(e,t,n){var r=$m(t.start,Math.min(t.end,e.length));return n&&n.offset!==0?g8(r,n.selectionStartIndex,n.selectionItemsCount,n.offset).map((e,t)=>({index:e,gutterIndex:t})):r.map(e=>({index:e,gutterIndex:e}))}(a(),K(t),K(h)))),e=>e.index,(e,t)=>{var n=Y2(()=>(J(C5),J(s()),K(t),q(()=>C5(s())?s().items[K(t).index]:void 0))),r=Y2(()=>(J(H7),J(u()),J(l()),K(g),K(t),q(()=>H7(u().getJson(),l(),K(g).concat(String(K(t).index)))))),d=_6(),f=o3(d),p=Y2(()=>(J(Qn),J(i()),K(t),q(()=>Qn(i(),K(t).index)))),m=Y2(()=>(J(C5),J(o()),K(t),q(()=>C5(o())?o().items[K(t).index]:void 0))),h=Y2(()=>(J(C5),J(c()),K(t),q(()=>C5(c())?c().items[K(t).index]:void 0)));$w(f,{get value(){return J(a()),K(t),q(()=>a()[K(t).index])},get pointer(){return K(p)},get state(){return K(m)},get validationErrors(){return K(n)},get searchResults(){return K(h)},get selection(){return K(r)},get context(){return u()},onDragSelectionStart:ne,$$slots:{identifier:(e,n)=>{var r=Vw(),i=H(H(r));G(()=>S6(i,(K(t),q(()=>K(t).gutterIndex)))),Z(e,r)}}}),Z(e,d)});var f=U(d,2),p=e=>{var t=Y2(()=>K(y)||qx);Sw(e,{get visibleSections(){return K(t)},sectionIndex:n,get total(){return J(a()),q(()=>a().length)},get path(){return K(g)},get onExpandSection(){return J(u()),q(()=>u().onExpandSection)},get selection(){return l()},get context(){return u()}})};Q(f,e=>{K(t),J(a()),q(()=>K(t).end<a().length)&&e(p)}),Z(e,r)});var _=U(H(U(n,2)),2),v=e=>{var t=zw();Y(`click`,t,ae),Z(e,t)};Q(_,e=>{K(r)||e(v)}),Z(e,t)};Q(he,e=>{K(_)&&e(ge)}),Y(`click`,m,S),Z(e,n)},de=J2(()=>(J(a()),q(()=>Array.isArray(a())))),fe=e=>{var n=Yw(),d=o3(n),f=H(d),m=H(f),v=H(m),y=e=>{Ix(e,{get data(){return G0}})},T=e=>{Ix(e,{get data(){return f0}})};Q(v,e=>{K(_)?e(y):e(T,-1)});var E=U(m,2);X6(E,t,`identifier`,{},null);var ee=U(E,2),te=e=>{Z(e,Pw())};Q(ee,e=>{K(r)||e(te)});var re=U(ee,2),D=H(H(re)),k=e=>{Z(e,Gw())},oe=e=>{var t=Kw();D9(U(o3(t),2),{onclick:C,children:(e,t)=>{var n=g6();G((e,t)=>S6(n,`${e??``}
                ${t??``}`),[()=>(J(a()),q(()=>Object.keys(a()).length)),()=>(J(a()),q(()=>Object.keys(a()).length===1?`prop`:`props`))]),Z(e,n)},$$slots:{default:!0}}),Z(e,t)};Q(D,e=>{K(_)?e(k):e(oe,-1)});var se=U(re,2),ce=e=>{var t=Lw();ww(H(t),{get root(){return K(r)},selected:!0,get onContextMenu(){return J(u()),q(()=>u().onContextMenu)}}),Z(e,t)},le=J2(()=>(J(u()),K(x),J(l()),J(d7),J(f7),J(L7),J(Re),J(G7),K(g),q(()=>!u().readOnly&&K(x)&&l()&&(d7(l())||f7(l()))&&!L7(l())&&Re(G7(l()),K(g)))));Q(se,e=>{K(le)&&e(ce)});var ue=U(f,2),de=e=>{Mw(e,{get validationError(){return K(b)},onExpand:C})};Q(ue,e=>{K(b),K(_),q(()=>K(b)&&(!K(_)||!K(b).isChildError))&&e(de)});var fe=U(ue,2),pe=e=>{var t=Rw();Y(`click`,t,ie),Z(e,t)},me=e=>{var t=zw();Y(`click`,t,ae),Z(e,t)};Q(fe,e=>{K(_)?e(pe):K(r)||e(me,1)});var he=U(d,2),ge=e=>{var t=Jw(),n=o3(t),d=H(n),f=e=>{var t,n,r=Bw(),i=H(r),a=Y2(()=>(K(x),J(l7),J(l()),q(()=>K(x)&&l7(l()))));ww(i,{insert:!0,get selected(){return K(a)},onContextMenu:O}),G(e=>{t=ab(r,1,`jse-insert-area jse-inside svelte-1qi6rc1`,null,t,e),bb(r,`title`,Xx),n=sb(r,``,n,{"--level":(K(g),q(()=>K(g).length+1))})},[()=>({"jse-hovered":K(p)===Qx,"jse-selected":K(x)&&l7(l())})]),Z(e,r)},m=J2(()=>(J(u()),K(p),J(Qx),K(x),J(l7),J(l()),q(()=>!u().readOnly&&(K(p)===Qx||K(x)&&l7(l())))));Q(d,e=>{K(m)&&e(f)}),W6(U(d,2),1,()=>(J(a()),K(h),q(()=>function(e,t){var n=Object.keys(e);return t&&t.offset!==0?g8(n,t.selectionStartIndex,t.selectionItemsCount,t.offset):n}(a(),K(h)))),H6,(e,t)=>{var n=Y2(()=>(J(Qn),J(i()),K(t),q(()=>Qn(i(),K(t))))),r=Y2(()=>(J(S5),J(c()),K(t),q(()=>S5(c())?c().properties[K(t)]:void 0))),d=Y2(()=>(J(S5),J(s()),K(t),q(()=>S5(s())?s().properties[K(t)]:void 0))),f=Y2(()=>(K(g),K(t),q(()=>K(g).concat(K(t))))),p=Y2(()=>(J(H7),J(u()),J(l()),J(K(f)),q(()=>H7(u().getJson(),l(),K(f))))),m=_6(),h=o3(m),_=Y2(()=>(J(S5),J(o()),K(t),q(()=>S5(o())?o().properties[K(t)]:void 0)));$w(h,{get value(){return J(a()),K(t),q(()=>a()[K(t)])},get pointer(){return K(n)},get state(){return K(_)},get validationErrors(){return K(d)},get searchResults(){return K(r)},get selection(){return K(p)},get context(){return u()},onDragSelectionStart:ne,$$slots:{identifier:(e,i)=>{var a,o=qw(),s=H(o),c=Y2(()=>(J(v9),J(K(r)),q(()=>v9(K(r)))));(function(e,t){t2(t,!1);var n=B(void 0,!0),r=B(void 0,!0),i=$(t,`pointer`,9),a=$(t,`key`,9),o=$(t,`selection`,9),s=$(t,`searchResultItems`,9),c=$(t,`onUpdateKey`,9),l=$(t,`context`,9),u=B(void 0,!0);function d(e){K(r)||l().readOnly||(e.preventDefault(),l().onSelect(A7(K(u))))}function f(e,t){var n=c()(a(),l().normalization.unescapeValue(e)),r=Sd(K(u)).concat(n);l().onSelect(t===W8.nextInside?j7(r):k7(r)),t!==W8.self&&l().focus()}function p(){l().onSelect(k7(K(u))),l().focus()}W(()=>J(i()),()=>{V(u,Yn(i()))}),W(()=>(J(o()),K(u)),()=>{V(n,u7(o())&&Re(o().path,K(u)))}),W(()=>(K(n),J(o())),()=>{V(r,K(n)&&L7(o()))}),h3(),Pb(!0);var m=Ew(),h=o3(m),g=e=>{var t=Y2(()=>(J(l()),J(a()),q(()=>l().normalization.escapeValue(a())))),n=Y2(()=>(J(L7),J(o()),q(()=>L7(o())?o().initialValue:void 0)));X7(e,{get value(){return K(t)},get initialValue(){return K(n)},label:`Edit key`,shortText:!0,onChange:f,onCancel:p,get onFind(){return J(l()),q(()=>l().onFind)}})},_=e=>{var t,n=Tw(),r=H(n),i=e=>{var t=Y2(()=>(J(l()),J(a()),q(()=>l().normalization.escapeValue(a()))));w9(e,{get text(){return K(t)},get searchResultItems(){return s()}})},o=e=>{var t=g6();G(e=>S6(t,e),[()=>(J(rx),J(l()),J(a()),q(()=>rx(l().normalization.escapeValue(a()))))]),Z(e,t)};Q(r,e=>{s()?e(i):e(o,-1)}),G(()=>t=ab(n,1,`jse-key svelte-1n4cez4`,null,t,{"jse-empty":a()===``})),Y(`dblclick`,n,d),Z(e,n)};Q(h,e=>{J(l()),K(r),q(()=>!l().readOnly&&K(r))?e(g):e(_,-1)});var v=U(h,2),y=e=>{ww(e,{selected:!0,get onContextMenu(){return J(l()),q(()=>l().onContextMenu)}})};Q(v,e=>{J(l()),K(n),K(r),q(()=>!l().readOnly&&K(n)&&!K(r))&&e(y)}),Z(e,m),n2()})(s,{get pointer(){return K(n)},get key(){return K(t)},get selection(){return K(p)},get searchResultItems(){return K(c)},get context(){return u()},onUpdateKey:w}),G(e=>a=ab(o,1,`jse-key-outer svelte-1qi6rc1`,null,a,e),[()=>({"jse-selected-key":u7(K(p))&&Re(K(p).path,K(f))})]),Z(e,o)}}}),Z(e,m)});var _=U(H(U(n,2)),2),v=e=>{var t=zw();Y(`click`,t,ae),Z(e,t)};Q(_,e=>{K(r)||e(v)}),Z(e,t)};Q(he,e=>{K(_)&&e(ge)}),Y(`click`,m,S),Z(e,n)},pe=J2(()=>(J(Xb),J(a()),q(()=>Xb(a())))),me=e=>{var n=Xw(),i=H(n),o=H(i);X6(o,t,`identifier`,{},null);var s=U(o,2),d=e=>{Z(e,Pw())};Q(s,e=>{K(r)||e(d)});var f=U(s,2),p=H(f),m=Y2(()=>K(x)?l():void 0),h=Y2(()=>(J(y9),J(c()),q(()=>y9(c()))));Ow(p,{get path(){return K(g)},get value(){return a()},get enforceString(){return K(v)},get selection(){return K(m)},get searchResultItems(){return K(h)},get context(){return u()}});var _=U(f,2),y=e=>{var t=Lw();ww(H(t),{get root(){return K(r)},selected:!0,get onContextMenu(){return J(u()),q(()=>u().onContextMenu)}}),Z(e,t)},S=J2(()=>(J(u()),K(x),J(l()),J(d7),J(f7),J(L7),J(Re),J(G7),K(g),q(()=>!u().readOnly&&K(x)&&l()&&(d7(l())||f7(l()))&&!L7(l())&&Re(G7(l()),K(g)))));Q(_,e=>{K(S)&&e(y)});var w=U(i,2),T=e=>{Mw(e,{get validationError(){return K(b)},onExpand:C})};Q(w,e=>{K(b)&&e(T)});var E=U(w,2),ee=e=>{var t=zw();Y(`click`,t,ae),Z(e,t)};Q(E,e=>{K(r)||e(ee)}),Z(e,n)};Q(le,e=>{K(de)?e(ue):K(pe)?e(fe,1):e(me,-1)});var he=U(le,2),ge=e=>{var t,n=Zw(),r=H(n),i=Y2(()=>(K(x),J(c7),J(l()),q(()=>K(x)&&c7(l()))));ww(r,{insert:!0,get selected(){return K(i)},onContextMenu:k}),G(e=>{t=ab(n,1,`jse-insert-area jse-after svelte-1qi6rc1`,null,t,e),bb(n,`title`,Xx)},[()=>({"jse-hovered":K(p)===$x,"jse-selected":K(x)&&c7(l())})]),Z(e,n)},A=J2(()=>(J(u()),K(p),J($x),K(x),J(c7),J(l()),q(()=>!u().readOnly&&(K(p)===$x||K(x)&&c7(l())))));Q(he,e=>{K(A)&&e(ge)}),G((e,t)=>{oe=ab(ce,1,e,`svelte-1qi6rc1`,oe,t),bb(ce,`data-path`,K(n)),bb(ce,`aria-selected`,K(x)),se=sb(ce,``,se,{"--level":(K(g),q(()=>K(g).length))})},[()=>tb((J(q7),K(_),J(u()),K(g),J(a()),q(()=>q7(`jse-json-node`,{"jse-expanded":K(_)},u().onClassName(K(g),a()))))),()=>({"jse-root":K(r),"jse-selected":K(x)&&f7(l()),"jse-selected-value":K(x)&&d7(l()),"jse-readonly":u().readOnly,"jse-hovered":K(p)===e5})]),Y(`mousedown`,ce,function(e){if((e.buttons===1||e.buttons===2)&&!((t=e.target).nodeName===`DIV`&&t.contentEditable===`true`||e.buttons===1&&ix(e.target,`BUTTON`))){var t;e.stopPropagation(),e.preventDefault(),u().focus(),document.addEventListener(`mousemove`,T,!0),document.addEventListener(`mouseup`,E);var n=dx(e.target),i=u().getJson(),o=u().getDocumentState();if(!l()||n===z8.after||n===z8.inside||l().type!==n&&l().type!==z8.multi||!U7(i,l(),K(g))){if(Nw(Nw().selecting=!0),Nw(Nw().selectionAnchor=K(g)),Nw(Nw().selectionAnchorType=n),Nw(Nw().selectionFocus=K(g)),e.shiftKey){var s=u().getSelection();s&&u().onSelect(F7(K7(s),K(g)))}else if(n===z8.multi){if(K(r)&&e.target.hasAttribute(`data-path`)){var c=kl(e7(a(),o));u().onSelect(B7(c))}else u().onSelect(F7(K(g),K(g)))}else i!==void 0&&u().onSelect(V7(n,K(g)))}else e.button===0&&d()(e)}}),Y(`mousemove`,ce,function(e){if(Nw().selecting){e.preventDefault(),e.stopPropagation(),Nw().selectionFocus===void 0&&window.getSelection&&window.getSelection().empty();var t=dx(e.target);Re(K(g),Nw().selectionFocus)&&t===Nw().selectionAnchorType||(Nw(Nw().selectionFocus=K(g)),Nw(Nw().selectionAnchorType=t),u().onSelect(F7(Nw().selectionAnchor||Nw().selectionFocus,Nw().selectionFocus)))}}),Y(`mouseover`,ce,function(e){Nw().selecting||Nw().dragging||(e.stopPropagation(),ax(e.target,`data-type`,`selectable-value`)?V(p,e5):ax(e.target,`data-type`,`selectable-key`)?V(p,void 0):ax(e.target,`data-type`,`insert-selection-area-inside`)?V(p,Qx):ax(e.target,`data-type`,`insert-selection-area-after`)&&V(p,$x),clearTimeout(m))}),Y(`mouseout`,ce,function(e){e.stopPropagation(),m=window.setTimeout(()=>V(p,void 0))}),Z(e,ce),n2()}var eT={prefix:`fas`,iconName:`jsoneditor-expand`,icon:[512,512,[],``,`M 0,448 V 512 h 512 v -64 z M 0,0 V 64 H 512 V 0 Z M 256,96 128,224 h 256 z M 256,416 384,288 H 128 Z`]},tT={prefix:`fas`,iconName:`jsoneditor-collapse`,icon:[512,512,[],``,`m 0,224 v 64 h 512 v -64 z M 256,192 384,64 H 128 Z M 256,320 128,448 h 256 z`]},nT={prefix:`fas`,iconName:`jsoneditor-format`,icon:[512,512,[],``,`M 0,32 v 64 h 416 v -64 z M 160,160 v 64 h 352 v -64 z M 160,288 v 64 h 288 v -64 z M 0,416 v 64 h 320 v -64 z`]},rT={prefix:`fas`,iconName:`jsoneditor-compact`,icon:[512,512,[],``,`M 0,32 v 64 h 512 v -64 z M 0,160 v 64 h 512 v -64 z M 0,288 v 64 h 352 v -64 z`]};yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-welcome.svelte-1lhnan {
  flex: 1;
  overflow: auto;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  display: flex;
  flex-direction: column;
  align-items: center;
  border-left: var(--jse-main-border, 1px solid #d7d7d7);
  border-right: var(--jse-main-border, 1px solid #d7d7d7);
}
.jse-welcome.svelte-1lhnan:last-child {
  border-bottom: var(--jse-main-border, 1px solid #d7d7d7);
}
.jse-welcome.svelte-1lhnan .jse-space.jse-before:where(.svelte-1lhnan) {
  flex: 1;
}
.jse-welcome.svelte-1lhnan .jse-space.jse-after:where(.svelte-1lhnan) {
  flex: 2;
}
.jse-welcome.svelte-1lhnan .jse-contents:where(.svelte-1lhnan) {
  display: flex;
  flex-direction: column;
  max-width: 300px;
  margin: 2em var(--jse-padding, 10px);
  gap: var(--jse-padding, 10px);
}
.jse-welcome.svelte-1lhnan .jse-contents:where(.svelte-1lhnan) .jse-welcome-info:where(.svelte-1lhnan) {
  color: var(--jse-panel-color-readonly, #b2b2b2);
}
.jse-welcome.svelte-1lhnan .jse-contents:where(.svelte-1lhnan) button:where(.svelte-1lhnan) {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  padding: 5px;
  margin: 0;
  background: var(--jse-button-primary-background, var(--jse-theme-color, #3883fa));
  color: var(--jse-button-primary-color, #fff);
  padding: var(--jse-padding, 10px) calc(2 * var(--jse-padding, 10px));
  border-radius: 3px;
}
.jse-welcome.svelte-1lhnan .jse-contents:where(.svelte-1lhnan) button:where(.svelte-1lhnan):hover {
  background: var(--jse-button-primary-background-highlight, var(--jse-theme-color-highlight, #5f9dff));
}
.jse-welcome.svelte-1lhnan .jse-contents:where(.svelte-1lhnan) button:where(.svelte-1lhnan):disabled {
  background: var(--jse-button-primary-background-disabled, #9d9d9d);
}`);var iT=X(`<div class="jse-welcome-info svelte-1lhnan">You can paste clipboard data using <b>Ctrl+V</b>, or use the following options:</div> <button class="svelte-1lhnan">Create object</button> <button class="svelte-1lhnan">Create array</button>`,1),aT=X(`<div class="jse-welcome svelte-1lhnan" role="none"><div class="jse-space jse-before svelte-1lhnan"></div> <div class="jse-contents svelte-1lhnan"><div class="jse-welcome-title">Empty document</div> <!></div> <div class="jse-space jse-after svelte-1lhnan"></div></div>`);function oT(e,t){var n=typeof e==`string`?e.toLowerCase():e,r=typeof t==`string`?t.toLowerCase():t;return(0,Y0.default)(n,r)}function sT(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:[],n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:[],r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:1,i=I(e,t);if(On(i)){if(n===void 0)throw Error(`Cannot sort: no property selected by which to sort the array`);return function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:[],n=function(e,t){var n={boolean:0,number:1,string:2,undefined:4},r=3;return function(i,a){var o=I(i,e),s=I(a,e);if(typeof o!=typeof s){var c=n[typeof o]??r,l=n[typeof s]??r;return c>l?t:c<l?-t:0}return typeof o==`number`||typeof o==`boolean`?o>s?t:o<s?-t:0:Zb(o)?0:t*oT(o,s)}}(arguments.length>2&&arguments[2]!==void 0?arguments[2]:[],arguments.length>3&&arguments[3]!==void 0?arguments[3]:1),r=I(e,t);return[{op:`replace`,path:Xn(t),value:r.slice(0).sort(n)}]}(e,t,n,r)}if(Xb(i))return function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:[],n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,r=I(e,t),i=Object.keys(r).slice();i.sort((e,t)=>n*oT(e,t));var a={};return i.forEach(e=>a[e]=r[e]),[{op:`replace`,path:Xn(t),value:a}]}(e,t,r);throw Error(`Cannot sort: no array or object`)}u6([`click`]),yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-navigation-bar-dropdown.svelte-1k47orx {
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 3;
  background: var(--jse-navigation-bar-background, var(--jse-background-color, #fff));
  color: var(--jse-navigation-bar-dropdown-color, #656565);
  box-shadow: var(--jse-controls-box-shadow, 0 2px 6px 0 rgba(0, 0, 0, 0.24));
  display: flex;
  flex-direction: column;
  max-height: 300px;
  overflow: auto;
  min-width: 80px;
}
.jse-navigation-bar-dropdown.svelte-1k47orx button.jse-navigation-bar-dropdown-item:where(.svelte-1k47orx) {
  font-family: var(--jse-font-family-mono, consolas, menlo, monaco, "Ubuntu Mono", "source-code-pro", monospace);
  font-size: var(--jse-font-size-mono, 14px);
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  outline: none;
  text-align: left;
  white-space: nowrap;
  box-sizing: border-box;
  padding: calc(0.5 * var(--jse-padding, 10px)) 36px;
}
.jse-navigation-bar-dropdown.svelte-1k47orx button.jse-navigation-bar-dropdown-item:where(.svelte-1k47orx):focus, .jse-navigation-bar-dropdown.svelte-1k47orx button.jse-navigation-bar-dropdown-item:where(.svelte-1k47orx):hover {
  background: var(--jse-navigation-bar-background-highlight, #e5e5e5);
}
.jse-navigation-bar-dropdown.svelte-1k47orx button.jse-navigation-bar-dropdown-item.jse-selected:where(.svelte-1k47orx) {
  background: var(--jse-navigation-bar-dropdown-color, #656565);
  color: var(--jse-navigation-bar-background, var(--jse-background-color, #fff));
}`);var cT=X(`<button type="button"> </button>`),lT=X(`<button type="button" class="jse-navigation-bar-dropdown-item svelte-1k47orx">...</button>`),uT=X(`<div class="jse-navigation-bar-dropdown svelte-1k47orx"><!> <!></div>`);function dT(e,t){t2(t,!1);var n=$(t,`items`,9),r=$(t,`selectedItem`,9),i=$(t,`onSelect`,9);Pb(!0);var a=uT(),o=H(a);W6(o,1,()=>(J(p8),J(n()),q(()=>p8(n(),100))),e=>e,(e,t)=>{var n,a=cT(),o=H(a);G((e,i)=>{n=ab(a,1,`jse-navigation-bar-dropdown-item svelte-1k47orx`,null,n,{"jse-selected":K(t)===r()}),bb(a,`title`,e),S6(o,i)},[()=>(K(t),q(()=>K(t).toString())),()=>(J(Ex),K(t),q(()=>Ex(K(t).toString(),30)))]),Y(`click`,a,Mb(()=>i()(K(t)))),Z(e,a)});var s=U(o,2),c=e=>{var t=lT();bb(t,`title`,`Limited to 100 items`),Z(e,t)};Q(s,e=>{J(n()),q(()=>n().length>100)&&e(c)}),Z(e,a),n2()}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-navigation-bar-item.svelte-13sijxb {
  position: relative;
  display: flex;
}
.jse-navigation-bar-item.svelte-13sijxb button.jse-navigation-bar-button:where(.svelte-13sijxb) {
  font-family: inherit;
  font-size: inherit;
  padding: calc(0.5 * var(--jse-padding, 10px)) 2px;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  outline: none;
  min-width: 2em;
  white-space: nowrap;
}
.jse-navigation-bar-item.svelte-13sijxb button.jse-navigation-bar-button:where(.svelte-13sijxb):focus, .jse-navigation-bar-item.svelte-13sijxb button.jse-navigation-bar-button:where(.svelte-13sijxb):hover {
  background: var(--jse-panel-button-background-highlight, #e0e0e0);
  color: var(--jse-panel-button-color-highlight, var(--panel-button-color-highlight, var(--jse-text-color, #4d4d4d)));
}
.jse-navigation-bar-item.svelte-13sijxb button.jse-navigation-bar-button.jse-navigation-bar-arrow:where(.svelte-13sijxb) {
  padding: 2px var(--jse-padding, 10px) 0;
}
.jse-navigation-bar-item.svelte-13sijxb button.jse-navigation-bar-button.jse-navigation-bar-arrow.jse-open:where(.svelte-13sijxb) {
  background: var(--jse-navigation-bar-background, var(--jse-background-color, #fff));
  color: var(--jse-navigation-bar-dropdown-color, #656565);
}
.jse-navigation-bar-item.svelte-13sijxb:last-child {
  padding-right: var(--jse-padding, 10px);
}`);var fT=X(`<button type="button" class="jse-navigation-bar-button svelte-13sijxb"> </button>`),pT=X(`<div class="jse-navigation-bar-item svelte-13sijxb"><button type="button"><!></button> <!></div>`);function mT(e,t){t2(t,!1);var n,r=B(void 0,!0),i=B(void 0,!0),a=e2(`absolute-popup`),o=a.openAbsolutePopup,s=a.closeAbsolutePopup,c=$(t,`path`,9),l=$(t,`index`,9),u=$(t,`onSelect`,9),d=$(t,`getItems`,9),f=B(void 0,!0),p=B(!1,!0);function m(e){s(n),u()(K(r).concat(e))}W(()=>(J(c()),J(l())),()=>{V(r,c().slice(0,l()))}),W(()=>(J(c()),J(l())),()=>{V(i,c()[l()])}),h3(),Pb(!0);var h,g=pT(),_=H(g);Ix(H(_),{get data(){return w0}});var v=U(_,2),y=e=>{var t=fT(),n=H(t);G(()=>S6(n,K(i))),Y(`click`,t,()=>m(K(i))),Z(e,t)};Q(v,e=>{K(i)!==void 0&&e(y)}),jb(g,e=>V(f,e),()=>K(f)),G(()=>h=ab(_,1,`jse-navigation-bar-button jse-navigation-bar-arrow svelte-13sijxb`,null,h,{"jse-open":K(p)})),Y(`click`,_,function(){K(f)&&(V(p,!0),n=o(dT,{items:d()(K(r)),selectedItem:K(i),onSelect:m},{anchor:K(f),closeOnOuterClick:!0,onClose:()=>{V(p,!1)}}))}),Z(e,g),n2()}function hT(e){var t,n;if(navigator.clipboard)return navigator.clipboard.writeText(e);if((t=(n=document).queryCommandSupported)!=null&&t.call(n,`copy`)){var r=document.createElement(`textarea`);r.value=e,r.style.position=`fixed`,r.style.opacity=`0`,document.body.appendChild(r),r.select();try{document.execCommand(`copy`)}catch(e){console.error(e)}finally{document.body.removeChild(r)}return Promise.resolve()}return console.error(`Copy failed.`),Promise.resolve()}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-navigation-bar-path-editor.svelte-uyexy4 {
  flex: 1;
  display: flex;
  border: var(--jse-edit-outline, 2px solid #656565);
  background: var(--jse-background-color, #fff);
}
.jse-navigation-bar-path-editor.svelte-uyexy4 input.jse-navigation-bar-text:where(.svelte-uyexy4) {
  flex: 1;
  font-family: inherit;
  font-size: inherit;
  padding: 0 5px 1px;
  background: var(--jse-background-color, #fff);
  color: var(--jse-text-color, #4d4d4d);
  border: none;
  outline: none;
}
.jse-navigation-bar-path-editor.svelte-uyexy4 button:where(.svelte-uyexy4) {
  border: none;
  background: var(--jse-background-color, #fff);
  cursor: pointer;
  font-family: inherit;
  font-size: 80%;
  color: inherit;
}
.jse-navigation-bar-path-editor.svelte-uyexy4 button.jse-navigation-bar-copy.copied:where(.svelte-uyexy4) {
  color: var(--jse-message-success-background, var(--message-success-background, #9ac45d));
}
.jse-navigation-bar-path-editor.svelte-uyexy4 button.jse-navigation-bar-validation-error:where(.svelte-uyexy4) {
  color: var(--jse-error-color, #ee5341);
}
.jse-navigation-bar-path-editor.error.svelte-uyexy4 {
  border-color: var(--jse-error-color, #ee5341);
}
.jse-navigation-bar-path-editor.error.svelte-uyexy4 input.jse-navigation-bar-text:where(.svelte-uyexy4) {
  color: var(--jse-error-color, #ee5341);
}
.jse-navigation-bar-path-editor.svelte-uyexy4 .jse-copied-text:where(.svelte-uyexy4) {
  background: var(--jse-message-success-background, var(--message-success-background, #9ac45d));
  color: var(--jse-message-success-color, #fff);
  position: relative;
  margin: 2px;
  padding: 0 5px;
  border-radius: 3px;
}`);var gT=X(`<button type="button" class="jse-navigation-bar-validation-error svelte-uyexy4"><!></button>`),_T=X(`<div class="jse-copied-text svelte-uyexy4">Copied!</div>`),vT=X(`<div><input type="text" class="jse-navigation-bar-text svelte-uyexy4"/> <!> <!> <button type="button" title="Copy selected path to the clipboard"><!></button></div>`);function yT(e,t){t2(t,!1);var n=B(),r=e2(`absolute-popup`),i=$(t,`path`,8),a=$(t,`pathParser`,8),o=$(t,`onChange`,8),s=$(t,`onClose`,8),c=$(t,`onError`,8),l=$(t,`pathExists`,8),u=B(),d=B(),f=B(!1),p=void 0,m=B(!1);function h(){K(u).focus()}function g(e){try{var t=a().parse(e);return function(e){if(!l()(e))throw Error(`Path does not exist in current document`)}(t),{path:t,error:void 0}}catch(e){return{path:void 0,error:e}}}P6(()=>{h()}),F6(()=>{clearTimeout(p)}),W(()=>(J(a()),J(i())),()=>{V(d,a().stringify(i()))}),W(()=>(K(f),K(d)),()=>{V(n,K(f)?g(K(d)).error:void 0)}),h3(),Pb();var _,v=vT(),y=H(v);jb(y,e=>V(u,e),()=>K(u));var b=U(y,2),x=e=>{var t=gT();Ix(H(t),{get data(){return L0}}),Q6(t,(e,t)=>M9?.(e,t),()=>R({text:String(K(n)||``)},r)),Z(e,t)};Q(b,e=>{K(n)&&e(x)});var S=U(b,2),C=e=>{Z(e,_T())};Q(S,e=>{K(m)&&e(C)});var w,T=U(S,2);Ix(H(T),{get data(){return U0}}),G(()=>{_=ab(v,1,`jse-navigation-bar-path-editor svelte-uyexy4`,null,_,{error:K(n)}),yb(y,K(d)),w=ab(T,1,`jse-navigation-bar-copy svelte-uyexy4`,null,w,{copied:K(m)})}),Y(`keydown`,y,Mb(function(e){var t=gx(e);if(t===`Escape`&&(e.preventDefault(),s()()),t===`Enter`){e.preventDefault(),V(f,!0);var n=g(K(d));n.path===void 0?c()(n.error):o()(n.path)}})),Y(`input`,y,function(e){V(d,e.currentTarget.value)}),Y(`click`,T,function(){hT(K(d)),V(m,!0),p=window.setTimeout(()=>V(m,!1),1e3),h()}),Z(e,v),n2()}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-navigation-bar.svelte-hjhal6 {
  font-family: var(--jse-font-family-mono, consolas, menlo, monaco, "Ubuntu Mono", "source-code-pro", monospace);
  font-size: var(--jse-font-size-mono, 14px);
  background: var(--jse-panel-background, #ebebeb);
  color: var(--jse-panel-button-color, inherit);
  padding: 0;
  margin: 0;
  display: flex;
  overflow: auto;
  border-left: var(--jse-main-border, 1px solid #d7d7d7);
  border-right: var(--jse-main-border, 1px solid #d7d7d7);
}
.jse-navigation-bar.svelte-hjhal6 .jse-navigation-bar-edit:where(.svelte-hjhal6) {
  font-family: var(--jse-font-family-mono, consolas, menlo, monaco, "Ubuntu Mono", "source-code-pro", monospace);
  font-size: var(--jse-font-size-mono, 14px);
  padding: calc(0.5 * var(--jse-padding, 10px)) var(--jse-padding, 10px);
  color: var(--jse-panel-color-readonly, #b2b2b2);
  background: transparent;
  border: none;
  display: flex;
  cursor: pointer;
  outline: none;
  align-items: center;
}
.jse-navigation-bar.svelte-hjhal6 .jse-navigation-bar-edit.flex:where(.svelte-hjhal6) {
  flex: 1;
}
.jse-navigation-bar.svelte-hjhal6 .jse-navigation-bar-edit:where(.svelte-hjhal6):focus, .jse-navigation-bar.svelte-hjhal6 .jse-navigation-bar-edit:where(.svelte-hjhal6):hover, .jse-navigation-bar.svelte-hjhal6 .jse-navigation-bar-edit.editing:where(.svelte-hjhal6) {
  background: var(--jse-panel-button-background-highlight, #e0e0e0);
  color: var(--jse-panel-button-color-highlight, var(--panel-button-color-highlight, var(--jse-text-color, #4d4d4d)));
  transition: color 0.2s ease-in, background 0.2s ease-in;
}
.jse-navigation-bar.svelte-hjhal6 .jse-navigation-bar-edit:where(.svelte-hjhal6) .jse-navigation-bar-space:where(.svelte-hjhal6) {
  flex: 1;
  text-align: left;
}`);var bT=X(`<!> <!>`,1),xT=X(`<div class="jse-navigation-bar svelte-hjhal6"><!> <button type="button"><span class="jse-navigation-bar-space svelte-hjhal6"> </span> <!></button></div>`);function ST(e,t){t2(t,!1);var n=B(void 0,!0),r=B(void 0,!0),i=Hb(`jsoneditor:NavigationBar`),a=$(t,`json`,9),o=$(t,`selection`,9),s=$(t,`onSelect`,9),c=$(t,`onError`,9),l=$(t,`pathParser`,9),u=B(void 0,!0),d=B(!1,!0);function f(e){i(`get items for path`,e);var t=I(a(),e);if(Array.isArray(t))return $m(0,t.length).map(String);if(Xb(t)){var n=Object.keys(t).slice(0);return n.sort(oT),n}return[]}function p(e){return Jn(a(),e)}function m(e){i(`select path`,JSON.stringify(e)),s()(F7(e,e))}function h(){V(d,!1)}function g(e){h(),m(e)}W(()=>(J(o()),G7),()=>{V(n,o()?G7(o()):[])}),W(()=>(J(a()),K(n)),()=>{V(r,Zb(I(a(),K(n))))}),W(()=>K(n),()=>{K(n),setTimeout(()=>{if(K(u)&&K(u).scrollTo){var e=K(u).scrollWidth-K(u).clientWidth;e>0&&(i(`scrollTo `,e),K(u).scrollTo({left:e,behavior:`smooth`}))}})}),h3(),Pb(!0);var _=xT(),v=H(_),y=e=>{var t=bT(),i=o3(t);W6(i,1,()=>K(n),H6,(e,t,r)=>{mT(e,{getItems:f,get path(){return K(n)},index:r,onSelect:m})});var a=U(i,2),o=e=>{mT(e,{getItems:f,get path(){return K(n)},get index(){return K(n),q(()=>K(n).length)},onSelect:m})};Q(a,e=>{K(r)&&e(o)}),Z(e,t)},b=e=>{yT(e,{get path(){return K(n)},onClose:h,onChange:g,get onError(){return c()},pathExists:p,get pathParser(){return l()}})};Q(v,e=>{K(d)?e(b,-1):e(y)});var x,S=U(v,2),C=H(S),w=H(C),T=U(C,2),E=Y2(()=>K(d)?j0:y0);Ix(T,{get data(){return K(E)}}),jb(_,e=>V(u,e),()=>K(u)),G(e=>{x=ab(S,1,`jse-navigation-bar-edit svelte-hjhal6`,null,x,{flex:!K(d),editing:K(d)}),bb(S,`title`,K(d)?`Cancel editing the selected path`:`Edit the selected path`),S6(w,e)},[()=>(J(Zb),J(a()),K(d),q(()=>Zb(a())||K(d)?`\xA0`:`Navigation bar`))]),Y(`click`,S,function(){V(d,!K(d))}),Z(e,_),n2()}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-search-box.svelte-1x1x8q0 {
  border: var(--jse-panel-border, var(--jse-main-border, 1px solid #d7d7d7));
  border-radius: 3px;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  background: var(--jse-panel-background, #ebebeb);
  color: var(--jse-panel-color-readonly, #b2b2b2);
  box-shadow: var(--jse-controls-box-shadow, 0 2px 6px 0 rgba(0, 0, 0, 0.24));
  display: inline-block;
  width: 400px;
  max-width: 100%;
  overflow: auto;
}
.jse-search-box.svelte-1x1x8q0 .jse-search-form:where(.svelte-1x1x8q0) {
  display: flex;
  align-items: stretch;
}
.jse-search-box.svelte-1x1x8q0 .jse-search-form:where(.svelte-1x1x8q0) button:where(.svelte-1x1x8q0),
.jse-search-box.svelte-1x1x8q0 .jse-search-form:where(.svelte-1x1x8q0) input:where(.svelte-1x1x8q0) {
  font-family: inherit;
  font-size: inherit;
}
.jse-search-box.svelte-1x1x8q0 .jse-search-form:where(.svelte-1x1x8q0) button:where(.svelte-1x1x8q0) {
  display: block;
  text-align: center;
  border: none;
  padding: 0 5px;
  margin: 0;
  cursor: pointer;
  color: var(--jse-panel-button-color, inherit);
  background: var(--jse-panel-button-background, transparent);
}
.jse-search-box.svelte-1x1x8q0 .jse-search-form:where(.svelte-1x1x8q0) button:where(.svelte-1x1x8q0):hover {
  color: var(--jse-panel-button-color-highlight, var(--panel-button-color-highlight, var(--jse-text-color, #4d4d4d)));
  background: var(--jse-panel-button-background-highlight, #e0e0e0);
}
.jse-search-box.svelte-1x1x8q0 .jse-search-form:where(.svelte-1x1x8q0) input:where(.svelte-1x1x8q0) {
  color: var(--jse-panel-color, var(--jse-text-color, #4d4d4d));
  border: var(--jse-input-border, 1px solid #d8dbdf);
  border-radius: 3px;
  background: var(--jse-input-background, var(--jse-background-color, #fff));
  height: 28px;
  padding: 0 5px;
  margin: 0;
  flex: 1;
  width: 0;
  min-width: 50px;
  outline: none;
}
.jse-search-box.svelte-1x1x8q0 .jse-search-form:where(.svelte-1x1x8q0) .jse-replace-toggle:where(.svelte-1x1x8q0) {
  padding: var(--jse-padding, 10px) calc(0.5 * var(--jse-padding, 10px));
  min-width: 20px;
  background: var(--jse-panel-button-background-highlight, #e0e0e0);
}
.jse-search-box.svelte-1x1x8q0 .jse-search-form:where(.svelte-1x1x8q0) .jse-search-contents:where(.svelte-1x1x8q0) {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: calc(0.5 * var(--jse-padding, 10px));
  gap: calc(0.5 * var(--jse-padding, 10px));
}
.jse-search-box.svelte-1x1x8q0 .jse-search-form:where(.svelte-1x1x8q0) .jse-search-contents:where(.svelte-1x1x8q0) .jse-search-section:where(.svelte-1x1x8q0) {
  flex: 1;
  display: flex;
  align-items: center;
  position: relative;
}
.jse-search-box.svelte-1x1x8q0 .jse-search-form:where(.svelte-1x1x8q0) .jse-search-contents:where(.svelte-1x1x8q0) .jse-search-section:where(.svelte-1x1x8q0) .jse-search-icon:where(.svelte-1x1x8q0) {
  color: inherit;
  cursor: inherit;
  background: inherit;
  width: 32px;
  text-align: center;
}
.jse-search-box.svelte-1x1x8q0 .jse-search-form:where(.svelte-1x1x8q0) .jse-search-contents:where(.svelte-1x1x8q0) .jse-search-section:where(.svelte-1x1x8q0) label.jse-search-input-label:where(.svelte-1x1x8q0) {
  flex: 1;
  display: flex;
}
.jse-search-box.svelte-1x1x8q0 .jse-search-form:where(.svelte-1x1x8q0) .jse-search-contents:where(.svelte-1x1x8q0) .jse-search-section:where(.svelte-1x1x8q0) .jse-search-count:where(.svelte-1x1x8q0) {
  color: inherit;
  font-size: 80%;
  visibility: hidden;
  padding: 0 5px;
  min-width: 36px;
  text-align: center;
}
.jse-search-box.svelte-1x1x8q0 .jse-search-form:where(.svelte-1x1x8q0) .jse-search-contents:where(.svelte-1x1x8q0) .jse-search-section:where(.svelte-1x1x8q0) .jse-search-count.jse-visible:where(.svelte-1x1x8q0) {
  visibility: visible;
}
.jse-search-box.svelte-1x1x8q0 .jse-search-form:where(.svelte-1x1x8q0) .jse-search-contents:where(.svelte-1x1x8q0) .jse-replace-section:where(.svelte-1x1x8q0) {
  flex: 1;
  display: flex;
  padding-left: 32px;
}
.jse-search-box.svelte-1x1x8q0 .jse-search-form:where(.svelte-1x1x8q0) .jse-search-contents:where(.svelte-1x1x8q0) .jse-replace-section:where(.svelte-1x1x8q0) button:where(.svelte-1x1x8q0) {
  width: auto;
}`);var CT=X(`<button type="button" class="jse-replace-toggle svelte-1x1x8q0" title="Toggle visibility of replace options (Ctrl+H)"><!></button>`),wT=X(`<div class="jse-replace-section svelte-1x1x8q0"><input class="jse-replace-input svelte-1x1x8q0" title="Enter replacement text" type="text" placeholder="Replace"/> <button type="button" title="Replace current occurrence (Ctrl+Enter)" class="svelte-1x1x8q0">Replace</button> <button type="button" title="Replace all occurrences" class="svelte-1x1x8q0">All</button></div>`),TT=X(`<div class="jse-search-box svelte-1x1x8q0"><form class="jse-search-form svelte-1x1x8q0"><!> <div class="jse-search-contents svelte-1x1x8q0"><div class="jse-search-section svelte-1x1x8q0"><div class="jse-search-icon svelte-1x1x8q0"><!></div> <label class="jse-search-input-label svelte-1x1x8q0" about="jse-search input"><input class="jse-search-input svelte-1x1x8q0" title="Enter text to search" type="text" placeholder="Find"/></label> <div> </div> <button type="button" class="jse-search-next svelte-1x1x8q0" title="Go to next search result (Enter)"><!></button> <button type="button" class="jse-search-previous svelte-1x1x8q0" title="Go to previous search result (Shift+Enter)"><!></button> <button type="button" class="jse-search-clear svelte-1x1x8q0" title="Close search box (Esc)"><!></button></div> <!></div></form></div>`);function ET(e,t){t2(t,!1);var n=B(void 0,!0),r=B(void 0,!0),i=B(void 0,!0),a=Hb(`jsoneditor:SearchBox`),o=$(t,`json`,9),s=$(t,`documentState`,9),c=$(t,`parser`,9),l=$(t,`showSearch`,9),u=$(t,`showReplace`,13),d=$(t,`readOnly`,9),f=$(t,`columns`,9),p=$(t,`onSearch`,9),m=$(t,`onFocus`,9),h=$(t,`onPatch`,9),g=$(t,`onClose`,9),_=B(``,!0),v=``,b=B(``,!0),x=B(!1,!0),S=B(void 0,!0),C=y(function(e){return fe.apply(this,arguments)},300),w=y(function(e){return pe.apply(this,arguments)},300);function T(){u(!u()&&!d())}function E(e){e.stopPropagation();var t=gx(e);t===`Enter`&&(e.preventDefault(),K(_)===v?k():C.flush()),t===`Shift+Enter`&&(e.preventDefault(),se()),t===`Ctrl+Enter`&&(e.preventDefault(),u()?re():k()),t===`Ctrl+H`&&(e.preventDefault(),T()),t===`Escape`&&(e.preventDefault(),ge())}function ee(e){gx(e)===`Enter`&&(e.preventDefault(),e.stopPropagation(),re())}function te(){return ne.apply(this,arguments)}function ne(){return(ne=Bv(function*(){P4(),yield C.flush()})).apply(this,arguments)}function re(){return D.apply(this,arguments)}function D(){return(D=Bv(function*(){if(!d()){var e=K(S)?.activeItem;if(a(`handleReplace`,{replaceText:K(b),activeItem:e}),K(S)&&e&&o()!==void 0){V(S,R(R({},d9(K(S))),{},{activeIndex:K(r)}));var t=g9(o(),s(),K(b),e,c()),n=t.operations,i=t.newSelection;h()(n,(e,t)=>({state:t,selection:i})),P4(),yield w.flush(),yield le()}}})).apply(this,arguments)}function ie(){return ae.apply(this,arguments)}function ae(){return(ae=Bv(function*(){if(!d()){a(`handleReplaceAll`,{text:K(_),replaceText:K(b)});var e=function(e,t,n,r,i){for(var a=f9(n,e,{maxResults:1/0}),o=[],s=0;s<a.length;s++){var c=a[s-1],l=a[s];s!==0&&l.field===c.field&&Re(l.path,c.path)?kl(o).items.push(l):o.push({path:l.path,field:l.field,items:[l]})}o.sort((e,t)=>e.field===t.field?t.path.length-e.path.length:e.field===H8.key?1:-1);var u,d=[];return o.forEach(n=>{var a=n.field,o=n.path,s=n.items;if(a===H8.key){var c=Sd(o),l=I(e,c),f=kl(o),p=e9(c,Object.keys(l),f,h9(f,r,s));d=d.concat(p),u=C7(e,p)}else{if(a!==H8.value)throw Error(`Cannot replace: unknown type of search result field ${a}`);var m=I(e,o);if(m===void 0)throw Error(`Cannot replace: path not found ${Xn(o)}`);var h=typeof m==`string`?m:String(m),g=Z5(e,t,o),_=h9(h,r,s),v=[{op:`replace`,path:Xn(o),value:g?_:o8(_,i)}];d=d.concat(v),u=C7(e,v)}}),{operations:d,newSelection:u}}(o(),s(),K(_),K(b),c()),t=e.operations,n=e.newSelection;h()(t,(e,t)=>({state:t,selection:n})),yield le()}})).apply(this,arguments)}function O(e){e.select()}function k(){return oe.apply(this,arguments)}function oe(){return(oe=Bv(function*(){V(S,K(S)?d9(K(S)):void 0),yield le()})).apply(this,arguments)}function se(){return ce.apply(this,arguments)}function ce(){return ce=Bv(function*(){V(S,K(S)?function(e){var t=e.activeIndex>0?e.activeIndex-1:e.items.length-1,n=e.items[t],r=e.items.map((e,n)=>R(R({},e),{},{active:n===t}));return R(R({},e),{},{items:r,activeItem:n,activeIndex:t})}(K(S)):void 0),yield le()}),ce.apply(this,arguments)}function le(){return ue.apply(this,arguments)}function ue(){return(ue=Bv(function*(){a(`handleFocus`,K(S));var e=K(S)?.activeItem;e&&o()!==void 0&&(yield m()(e.path,e.resultIndex))})).apply(this,arguments)}function de(){return de=Bv(function*(e){yield me(e,K(_),o())}),de.apply(this,arguments)}function fe(){return fe=Bv(function*(e){yield me(l(),e,o()),yield le()}),fe.apply(this,arguments)}function pe(){return pe=Bv(function*(e){yield me(l(),K(_),e)}),pe.apply(this,arguments)}function me(e,t,n){return he.apply(this,arguments)}function he(){return he=Bv(function*(e,t,n){return e?(a(`applySearch`,{showSearch:e,text:t}),t===``?(a(`clearing search result`),K(S)!==void 0&&V(S,void 0),Promise.resolve()):(v=t,V(x,!0),new Promise(e=>{setTimeout(()=>{V(S,function(e,t){var n=t!=null&&t.activeItem?_9(t.activeItem):void 0,r=e.findIndex(e=>Re(n,_9(e))),i=r===-1?t?.activeIndex!==void 0&&t?.activeIndex<e.length?t?.activeIndex:e.length>0?0:-1:r,a=e.map((e,t)=>R(R({resultIndex:t},e),{},{active:t===i}));return{items:a,activeItem:a[i],activeIndex:i}}(f9(t,n,{maxResults:Ux,columns:f()}),K(S))),V(x,!1),e()})}))):(K(S)&&V(S,void 0),Promise.resolve())}),he.apply(this,arguments)}function ge(){a(`handleClose`),C.cancel(),w.cancel(),me(!1,K(_),o()),g()()}W(()=>K(S),()=>{var e;V(n,((e=K(S))==null||(e=e.items)==null?void 0:e.length)||0)}),W(()=>K(S),()=>{V(r,K(S)?.activeIndex||0)}),W(()=>(K(n),Ux),()=>{V(i,K(n)>=Ux?`999+`:String(K(n)))}),W(()=>(J(p()),K(S)),()=>{p()(K(S))}),W(()=>J(l()),()=>{(function(e){de.apply(this,arguments)})(l())}),W(()=>K(_),()=>{C(K(_))}),W(()=>J(o()),()=>{w(o())}),h3(),Pb(!0);var A=_6(),_e=o3(A),j=e=>{var t=TT(),a=H(t),o=H(a),s=e=>{var t=CT(),n=H(t),r=Y2(()=>u()?G0:f0);Ix(n,{get data(){return K(r)}}),Y(`click`,t,T),Z(e,t)};Q(o,e=>{d()||e(s)});var c=H(U(o,2)),l=H(c),f=H(l),p=e=>{Ix(e,{get data(){return _0},spin:!0})},m=e=>{Ix(e,{get data(){return p0}})};Q(f,e=>{K(x)?e(p):e(m,-1)});var h=U(l,2),g=H(h);m3(()=>Eb(g,()=>K(_),e=>V(_,e))),Q6(g,e=>O?.(e)),m3(()=>Y(`paste`,g,te));var v,y=U(h,2),S=H(y),C=U(y,2);Ix(H(C),{get data(){return P0}});var w=U(C,2);Ix(H(w),{get data(){return g0}});var ne=U(w,2);Ix(H(ne),{get data(){return M0}});var D=U(c,2),ae=e=>{var t=wT(),n=H(t),r=U(n,2),i=U(r,2);Eb(n,()=>K(b),e=>V(b,e)),Y(`keydown`,n,ee),Y(`click`,r,re),Y(`click`,i,ie),Z(e,t)};Q(D,e=>{u()&&!d()&&e(ae)}),G(()=>{v=ab(y,1,`jse-search-count svelte-1x1x8q0`,null,v,{"jse-visible":K(_)!==``}),S6(S,`${K(r)!==-1&&K(r)<K(n)?`${K(r)+1}/`:``}${K(i)??``}`)}),Y(`click`,C,k),Y(`click`,w,se),Y(`click`,ne,ge),Y(`keydown`,a,E),Z(e,t)};Q(_e,e=>{l()&&e(j)}),Z(e,A),n2()}var DT=Symbol(`path`);function OT(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1/0,r={};Array.isArray(e)&&function(e,t,n){if(e.length<t)e.forEach(n);else for(var r=t>1?(e.length-1)/(t-1):e.length,i=0;i<t;i++){var a=Math.floor(i*r);n(e[a],a,e)}}(e,n,e=>{Xb(e)?kT(e,r,t):r[DT]=!0});var i=[];return DT in r&&i.push([]),AT(r,[],i,t),i}function kT(e,t,n){for(var r in e){var i=e[r],a=t[r]||(t[r]={});Xb(i)&&n?kT(i,a,n):a[DT]===void 0&&(a[DT]=!0)}}function AT(e,t,n,r){for(var i in e){var a=t.concat(i),o=e[i];o&&!0===o[DT]&&n.push(a),kn(o)&&r&&AT(o,a,n,r)}}function jT(e,t,n,r,i,a){for(var o=arguments.length>6&&arguments[6]!==void 0?arguments[6]:80,s=On(n)?n.length:0,c=function(e,t){var n=Object.values(e);return tf(n)?t:n.reduce((e,t)=>e+t)/n.length}(r,i),l=e-o,u=t+2*o,d=e=>r[e]||i,f=0,p=a;p<l&&f<s;)p+=d(f),f++;f>0&&(p-=d(--f));for(var m=f,h=0;h<u&&m<s;)h+=d(m),m++;for(var g=0,_=m;_<s;_++)g+=d(_);return{startIndex:f,endIndex:m,startHeight:p,endHeight:g,averageItemHeight:c,visibleHeight:h,visibleItems:On(n)?n.slice(f,m):[]}}function MT(e,t,n,r){for(var i=NT(e,t).rowIndex,a=0,o=0;o<i;o++)a+=n[o]||r;return a}function NT(e,t){var n=Iv(e),r=n[0],i=Wv(n).slice(1),a=parseInt(r,10);return{rowIndex:isNaN(a)?-1:a,columnIndex:t.findIndex(e=>D7(i,e))}}function PT(e,t){var n=e.rowIndex,r=e.columnIndex;return[String(n),...t[r]]}function FT(e,t){var n=Vv(Dm(e,e=>Jb(e.path[0])),2),r=n[0];return{root:n[1],rows:Wf(nd(r,LT),e=>{var n={row:[],columns:{}};return e.forEach(e=>{var r=function(e,t){var n=NT(e.path,t);return n.columnIndex===-1?-1:n.columnIndex}(e,t);r===-1?n.row.push(e):(n.columns[r]===void 0&&(n.columns[r]=[]),n.columns[r].push(e))}),n})}}function IT(e,t){if(t&&t.length!==0)return t.length===1?t[0]:{path:e,message:`Multiple validation issues: `+t.map(e=>I9(e.path)+` `+e.message).join(`, `),severity:V8.warning}}function LT(e){return parseInt(e.path[0],10)}function RT(e,t,n){return t.some(t=>function(e,t,n){if(!e)return!1;if(t.op===`replace`){var r=NT(Yn(t.path),n),i=r.rowIndex,a=r.columnIndex,o=n.findIndex(t=>Re(t,e.path));if(i!==-1&&a!==-1&&a!==o)return!1}return!0}(e,t,n))?void 0:e}var zT=Hb(`jsoneditor:actions`);function BT(e){return VT.apply(this,arguments)}function VT(){return VT=Bv(function*(e){var t=e.json,n=e.selection,r=e.indentation,i=e.readOnly,a=e.parser,o=e.onPatch;if(!i&&t!==void 0&&n&&R7(n)){var s=I7(t,n,r,a);if(s!==void 0){zT(`cut`,{selection:n,clipboard:s,indentation:r}),yield hT(s);var c=s9(t,n),l=c.operations,u=c.newSelection;o(l,(e,t)=>({state:t,selection:u}))}}}),VT.apply(this,arguments)}function HT(e){return UT.apply(this,arguments)}function UT(){return UT=Bv(function*(e){var t=e.json,n=e.selection,r=e.indentation,i=I7(t,n,r,e.parser);i!==void 0&&(zT(`copy`,{clipboard:i,indentation:r}),yield hT(i))}),UT.apply(this,arguments)}function WT(e){var t=e.clipboardText,n=e.json,r=e.selection,i=e.readOnly,a=e.parser,o=e.onPatch,s=e.onChangeText,c=e.onPasteMultilineText,l=e.openRepairModal;if(!i)try{u(t)}catch{l(t,e=>{zT(`repaired pasted text: `,e),u(e)})}function u(e){if(n!==void 0){var i=r||j7([]),l=r9(n,i,e,a),u=function(e,t,n){var r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:Yx;if(e.length>r||!/\n/.test(e))return!1;var i=t.some(e=>e.op===`replace`&&Array.isArray(e.value)),a=t.filter(e=>e.op===`add`).length>1;if(!i&&!a)return!1;try{return b8(e,n.parse),!1}catch{return!0}}(t,l,a);zT(`paste`,{pastedText:e,operations:l,ensureSelection:i,pasteMultilineText:u}),o(l,(e,t)=>{var r=t;return l.filter(e=>(An(e)||Mn(e))&&Zb(e.value)).forEach(t=>{var i=lr(n,t.path);r=n7(e,r,i)}),{state:r}}),u&&c(e)}else zT(`paste text`,{pastedText:e}),s(t,(e,t)=>{if(e)return{state:n7(e,t,[])}})}}function GT(e){var t=e.json,n=e.text,r=e.selection,i=e.keepSelection,a=e.readOnly,o=e.onChange,s=e.onPatch;if(!a&&r){var c=t!==void 0&&(u7(r)||d7(r))?F7(r.path,r.path):r;if(tf(G7(r)))zT(`remove root`,{selection:r}),o&&o({text:``,json:void 0},t===void 0?{text:n||``,json:t}:{text:void 0,json:t},{contentErrors:void 0,patchResult:void 0});else if(t!==void 0){var l=s9(t,c),u=l.operations,d=l.newSelection;zT(`remove`,{operations:u,selection:r,newSelection:d}),s(u,(e,t)=>({state:t,selection:i?r:d}))}}}function KT(e){var t=e.insertType,n=e.selectInside,r=e.initialValue,i=e.json,a=e.selection,o=e.readOnly,s=e.parser,c=e.onPatch,l=e.onReplaceJson;if(!o){var u=function(e,t,n){if(n===`object`)return{};if(n===`array`)return[];if(n===`structure`&&e!==void 0){var r=I(e,t?_7(t):[]);if(Array.isArray(r)&&!tf(r)){var i=Eu(r);return Zb(i)?Tc(i,e=>Array.isArray(e)?[]:Xb(e)?void 0:``):``}}return``}(i,a,t);if(i!==void 0){var d=s.stringify(u),f=r9(i,a,d,s);zT(`onInsert`,{insertType:t,operations:f,newValue:u,data:d});var p=kl(f.filter(e=>e.op===`add`||e.op===`replace`));c(f,(e,t,i)=>{if(p){var a=lr(e,p.path);if(Zb(u))return{state:z5(e,t,a,o7),selection:n?N7(a):i};if(u===``){var o=tf(a)?void 0:I(e,Sd(a));return{state:z5(e,t,a,s7),selection:Xb(o)?A7(a,r):M7(a,r)}}}}),zT(`after patch`)}else{zT(`onInsert`,{insertType:t,newValue:u});var m=[];l(u,(e,t)=>({state:n7(e,t,m),selection:Zb(u)?N7(m):M7(m)}))}}}function qT(e){return JT.apply(this,arguments)}function JT(){return JT=Bv(function*(e){var t=e.char,n=e.selectInside,r=e.json,i=e.selection,a=e.readOnly,o=e.parser,s=e.onPatch,c=e.onReplaceJson,l=e.onSelect;a||(u7(i)?l(R(R({},i),{},{edit:!0,initialValue:t})):t===`{`?KT({insertType:`object`,selectInside:n,initialValue:void 0,json:r,selection:i,readOnly:a,parser:o,onPatch:s,onReplaceJson:c}):t===`[`?KT({insertType:`array`,selectInside:n,initialValue:void 0,json:r,selection:i,readOnly:a,parser:o,onPatch:s,onReplaceJson:c}):d7(i)&&r!==void 0?Zb(I(r,i.path))||l(R(R({},i),{},{edit:!0,initialValue:t})):(zT(`onInsertValueWithCharacter`,{char:t}),yield function(e){return YT.apply(this,arguments)}({char:t,json:r,selection:i,readOnly:a,parser:o,onPatch:s,onReplaceJson:c})))}),JT.apply(this,arguments)}function YT(){return YT=Bv(function*(e){var t=e.char,n=e.json,r=e.selection,i=e.readOnly,a=e.parser,o=e.onPatch,s=e.onReplaceJson;i||KT({insertType:`value`,selectInside:!1,initialValue:t,json:n,selection:r,readOnly:i,parser:a,onPatch:o,onReplaceJson:s})}),YT.apply(this,arguments)}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-json-preview.svelte-25xmyd {
  flex: 1;
  font-family: var(--jse-font-family-mono, consolas, menlo, monaco, "Ubuntu Mono", "source-code-pro", monospace);
  font-size: var(--jse-font-size-mono, 14px);
  color: var(--jse-panel-color-readonly, #b2b2b2);
  overflow: auto;
  white-space: pre-wrap;
  padding: 2px;
  border-left: var(--jse-main-border, 1px solid #d7d7d7);
  border-right: var(--jse-main-border, 1px solid #d7d7d7);
  border-bottom: var(--jse-main-border, 1px solid #d7d7d7);
}`);var XT=X(`<div class="jse-json-preview svelte-25xmyd"> </div>`);function ZT(e,t){t2(t,!1);var n=B(),r=B(),i=$(t,`text`,8),a=$(t,`json`,8),o=$(t,`indentation`,8),s=$(t,`parser`,8);W(()=>(J(a()),J(i())),()=>{V(n,a()===void 0?{text:i()||``}:{json:a()})}),W(()=>(K(n),J(o()),J(s()),Kx),()=>{V(r,Ex(A8(K(n),o(),s()),Kx))}),h3(),Pb();var c=XT(),l=H(c);G(()=>S6(l,K(r))),Z(e,c),n2()}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
button.jse-context-menu-button.svelte-16jz6ui {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  padding: 5px;
  margin: 0;
  flex: 1;
  white-space: nowrap;
  padding: var(--jse-padding, 10px);
  color: inherit;
}
button.jse-context-menu-button.svelte-16jz6ui:hover {
  background: var(--jse-context-menu-background-highlight, #7a7a7a);
}
button.jse-context-menu-button.svelte-16jz6ui:focus {
  background: var(--jse-context-menu-background-highlight, #7a7a7a);
  z-index: 1;
}
button.jse-context-menu-button.svelte-16jz6ui:disabled {
  color: var(--jse-context-menu-color-disabled, #9d9d9d);
  background: unset;
}
button.jse-context-menu-button.left.svelte-16jz6ui {
  text-align: left;
}
button.jse-context-menu-button.svelte-16jz6ui svg {
  width: 16px;
}`);var QT=X(`<button type="button"><!> <!></button>`);function $T(e,t){t2(t,!1);var n=$(t,`item`,8),r=$(t,`className`,8,void 0),i=$(t,`onRequestClose`,8);Pb();var a=QT(),o=H(a),s=e=>{Ix(e,{get data(){return J(n()),q(()=>n().icon)}})};Q(o,e=>{J(n()),q(()=>n().icon)&&e(s)});var c=U(o,2),l=e=>{var t=g6();G(()=>S6(t,(J(n()),q(()=>n().text)))),Z(e,t)};Q(c,e=>{J(n()),q(()=>n().text)&&e(l)}),G(e=>{ab(a,1,e,`svelte-16jz6ui`),bb(a,`title`,(J(n()),q(()=>n().title))),a.disabled=(J(n()),q(()=>n().disabled||!1))},[()=>tb((J(q7),J(r()),J(n()),q(()=>q7(`jse-context-menu-button`,r(),n().className))))]),Y(`click`,a,e=>{i()(),n().onClick(e)}),Z(e,a),n2()}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-dropdown-button.svelte-bov1j6 {
  flex: 1;
  line-height: normal;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  padding: 5px;
  margin: 0;
  position: relative;
  padding: 0;
  display: flex;
}
.jse-dropdown-button.svelte-bov1j6 ul:where(.svelte-bov1j6) {
  margin: 0;
  padding: 0;
}
.jse-dropdown-button.svelte-bov1j6 ul:where(.svelte-bov1j6) li:where(.svelte-bov1j6) {
  margin: 0;
  padding: 0;
  list-style-type: none;
}
.jse-dropdown-button.svelte-bov1j6 button.jse-open-dropdown:where(.svelte-bov1j6) {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  padding: 5px;
  margin: 0;
  width: 2em;
  background: var(--jse-context-menu-background, #656565);
  color: var(--jse-context-menu-color, var(--jse-text-color-inverse, #fff));
  border-radius: 0;
}
.jse-dropdown-button.svelte-bov1j6 button.jse-open-dropdown.jse-visible:where(.svelte-bov1j6) {
  background: var(--jse-context-menu-background, #656565);
}
.jse-dropdown-button.svelte-bov1j6 button.jse-open-dropdown:where(.svelte-bov1j6):hover {
  background: var(--jse-context-menu-background-highlight, #7a7a7a);
}
.jse-dropdown-button.svelte-bov1j6 button.jse-open-dropdown:where(.svelte-bov1j6):focus {
  z-index: 1;
}
.jse-dropdown-button.svelte-bov1j6 button.jse-open-dropdown:where(.svelte-bov1j6):disabled {
  color: var(--jse-context-menu-color-disabled, #9d9d9d);
  background: unset;
}
.jse-dropdown-button.svelte-bov1j6 .jse-dropdown-items:where(.svelte-bov1j6) {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 1;
  background: var(--jse-context-menu-background, #656565);
  color: var(--jse-context-menu-color, var(--jse-text-color-inverse, #fff));
  box-shadow: var(--jse-controls-box-shadow, 0 2px 6px 0 rgba(0, 0, 0, 0.24));
}
.jse-dropdown-button.svelte-bov1j6 .jse-dropdown-items.jse-visible:where(.svelte-bov1j6) {
  display: block;
}
.jse-dropdown-button.svelte-bov1j6 .jse-dropdown-items:where(.svelte-bov1j6) button:where(.svelte-bov1j6) {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  padding: 5px;
  margin: 0;
  width: 100%;
  text-align: left;
  padding: var(--jse-padding, 10px);
  margin: 0;
}
.jse-dropdown-button.svelte-bov1j6 .jse-dropdown-items:where(.svelte-bov1j6) button:where(.svelte-bov1j6):hover {
  background: var(--jse-context-menu-background-highlight, #7a7a7a);
}
.jse-dropdown-button.svelte-bov1j6 .jse-dropdown-items:where(.svelte-bov1j6) button:where(.svelte-bov1j6):disabled {
  color: var(--jse-context-menu-color-disabled, #9d9d9d);
  background: unset;
}`);var eE=X(`<li class="svelte-bov1j6"><button type="button"><!> </button></li>`),tE=X(`<div role="button" tabindex="0" class="jse-dropdown-button svelte-bov1j6"><!> <button type="button" data-type="jse-open-dropdown"><!></button> <div><ul class="svelte-bov1j6"></ul></div></div>`);yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
button.jse-context-menu-button.svelte-1y5l9l1 {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  padding: 5px;
  margin: 0;
  flex: 1;
  white-space: nowrap;
  padding: var(--jse-padding, 10px);
  color: inherit;
}
button.jse-context-menu-button.svelte-1y5l9l1:hover {
  background: var(--jse-context-menu-background-highlight, #7a7a7a);
}
button.jse-context-menu-button.svelte-1y5l9l1:focus {
  background: var(--jse-context-menu-background-highlight, #7a7a7a);
  z-index: 1;
}
button.jse-context-menu-button.svelte-1y5l9l1:disabled {
  color: var(--jse-context-menu-color-disabled, #9d9d9d);
  background: unset;
}
button.jse-context-menu-button.left.svelte-1y5l9l1 {
  text-align: left;
}
button.jse-context-menu-button.svelte-1y5l9l1 svg {
  width: 16px;
}`);var nE=X(`<button type="button" slot="defaultItem"><!> </button>`);function rE(e,t){t2(t,!1);var n=B(),r=$(t,`item`,8),i=$(t,`className`,8,void 0),a=$(t,`onRequestClose`,8);W(()=>(J(r()),J(a())),()=>{V(n,r().items.map(e=>R(R({},e),{},{onClick:t=>{a()(),e.onClick(t)}})))}),h3(),Pb(),function(e,t){t2(t,!1);var n=B(void 0,!0),r=$(t,`items`,25,()=>[]),i=$(t,`title`,9,void 0),a=$(t,`width`,9,`120px`),o=B(!1,!0);function s(){V(o,!1)}function c(e){gx(e)===`Escape`&&(e.preventDefault(),V(o,!1))}P6(()=>{document.addEventListener(`click`,s),document.addEventListener(`keydown`,c)}),F6(()=>{document.removeEventListener(`click`,s),document.removeEventListener(`keydown`,c)}),W(()=>J(r()),()=>{V(n,r().every(e=>!0===e.disabled))}),h3(),Pb(!0);var l=tE(),u=H(l);X6(u,t,`defaultItem`,{},null);var d,f=U(u,2);Ix(H(f),{get data(){return G0}});var p,m=U(f,2);W6(H(m),5,r,H6,(e,t)=>{var n=eE(),r=H(n),i=H(r),a=e=>{Ix(e,{get data(){return K(t),q(()=>K(t).icon)}})};Q(i,e=>{K(t),q(()=>K(t).icon)&&e(a)});var o=U(i);G(()=>{bb(r,`title`,(K(t),q(()=>K(t).title))),r.disabled=(K(t),q(()=>K(t).disabled)),ab(r,1,tb((K(t),q(()=>K(t).className))),`svelte-bov1j6`),S6(o,` ${K(t),q(()=>K(t).text)??``}`)}),Y(`click`,r,e=>K(t).onClick(e)),Z(e,n)}),G(()=>{bb(l,`title`,i()),d=ab(f,1,`jse-open-dropdown svelte-bov1j6`,null,d,{"jse-visible":K(o)}),f.disabled=K(n),p=ab(m,1,`jse-dropdown-items svelte-bov1j6`,null,p,{"jse-visible":K(o)}),sb(m,`width: ${a()??``};`)}),Y(`click`,f,function(){var e=K(o);setTimeout(()=>V(o,!e))}),Y(`click`,l,s),Z(e,l),n2()}(e,{get width(){return J(r()),q(()=>r().width)},get items(){return K(n)},$$slots:{defaultItem:(e,t)=>{var n=nE(),o=H(n),s=e=>{Ix(e,{get data(){return J(r()),q(()=>r().main.icon)}})};Q(o,e=>{J(r()),q(()=>r().main.icon)&&e(s)});var c=U(o);G(e=>{ab(n,1,e,`svelte-1y5l9l1`),bb(n,`title`,(J(r()),q(()=>r().main.title))),n.disabled=(J(r()),q(()=>r().main.disabled||!1)),S6(c,` ${J(r()),q(()=>r().main.text)??``}`)},[()=>tb((J(q7),J(i()),J(r()),q(()=>q7(`jse-context-menu-button`,i(),r().main.className))))]),Y(`click`,n,e=>{a()(),r().main.onClick(e)}),Z(e,n)}}}),n2()}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-contextmenu.svelte-1shjn02 {
  box-shadow: var(--jse-controls-box-shadow, 0 2px 6px 0 rgba(0, 0, 0, 0.24));
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  background: var(--jse-context-menu-background, #656565);
  color: var(--jse-context-menu-color, var(--jse-text-color-inverse, #fff));
}
.jse-contextmenu.svelte-1shjn02 .jse-row:where(.svelte-1shjn02) {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  justify-content: stretch;
}
.jse-contextmenu.svelte-1shjn02 .jse-row:where(.svelte-1shjn02) div.jse-label:where(.svelte-1shjn02) {
  flex: 1;
  white-space: nowrap;
  padding: var(--jse-padding, 10px);
  color: var(--jse-context-menu-color-disabled, #9d9d9d);
  line-height: normal;
}
.jse-contextmenu.svelte-1shjn02 .jse-row:where(.svelte-1shjn02) div.jse-tip:where(.svelte-1shjn02) {
  flex: 1;
  background: var(--jse-context-menu-tip-background, rgba(255, 255, 255, 0.2));
  color: var(--jse-context-menu-tip-color, var(--context-menu-tip-color, inherit));
  margin: calc(0.5 * var(--jse-padding, 10px));
  padding: calc(0.5 * var(--jse-padding, 10px)) var(--jse-padding, 10px);
  font-size: 80%;
  line-height: 1.3em;
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: var(--jse-padding, 10px);
  border-radius: 3px;
}
.jse-contextmenu.svelte-1shjn02 .jse-row:where(.svelte-1shjn02) div.jse-tip:where(.svelte-1shjn02) div.jse-tip-icon:where(.svelte-1shjn02) {
  padding-top: calc(0.5 * var(--jse-padding, 10px));
}
.jse-contextmenu.svelte-1shjn02 .jse-column:where(.svelte-1shjn02) {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: stretch;
}
.jse-contextmenu.svelte-1shjn02 .jse-column:where(.svelte-1shjn02):not(:last-child) {
  border-right: 1px solid var(--jse-context-menu-separator-color, #7a7a7a);
}
.jse-contextmenu.svelte-1shjn02 .jse-separator:where(.svelte-1shjn02) {
  width: 100%;
  height: 1px;
  background: var(--jse-context-menu-separator-color, #7a7a7a);
}`);var iE=X(`<div class="jse-separator svelte-1shjn02"></div>`),aE=X(`<div class="jse-label svelte-1shjn02"> </div>`),oE=X(`<div class="jse-column svelte-1shjn02"></div>`),sE=X(`<div class="jse-row svelte-1shjn02"></div>`),cE=X(`<div class="jse-row svelte-1shjn02"><div class="jse-tip svelte-1shjn02"><div class="jse-tip-icon svelte-1shjn02"><!></div> <div class="jse-tip-text"> </div></div></div>`),lE=X(`<div role="menu" tabindex="-1" class="jse-contextmenu svelte-1shjn02"><!> <!></div>`);function uE(e,t){t2(t,!1);var n=$(t,`items`,9),r=$(t,`onRequestClose`,9),i=$(t,`tip`,9),a=B(void 0,!0);P6(()=>{var e=Array.from(K(a).querySelectorAll(`button`)).find(e=>!e.disabled);e&&e.focus()});var o={ArrowUp:`Up`,ArrowDown:`Down`,ArrowLeft:`Left`,ArrowRight:`Right`};function s(e){return console.error(`Unknown type of context menu item`,e),`???`}Pb(!0);var c=lE(),l=H(c);W6(l,1,n,H6,(e,t)=>{var n=_6(),i=o3(n),a=e=>{$T(e,{get item(){return K(t)},get onRequestClose(){return r()}})},o=J2(()=>(J(p5),K(t),q(()=>p5(K(t))))),c=e=>{rE(e,{get item(){return K(t)},get onRequestClose(){return r()}})},l=J2(()=>(J(m5),K(t),q(()=>m5(K(t))))),u=e=>{var n=sE();W6(n,5,()=>(K(t),q(()=>K(t).items)),H6,(e,t)=>{var n=_6(),i=o3(n),a=e=>{$T(e,{get item(){return K(t)},get onRequestClose(){return r()}})},o=J2(()=>(J(p5),K(t),q(()=>p5(K(t))))),c=e=>{rE(e,{get item(){return K(t)},get onRequestClose(){return r()}})},l=J2(()=>(J(m5),K(t),q(()=>m5(K(t))))),u=e=>{var n=oE();W6(n,5,()=>(K(t),q(()=>K(t).items)),H6,(e,t)=>{var n=_6(),i=o3(n),a=e=>{$T(e,{className:`left`,get item(){return K(t)},get onRequestClose(){return r()}})},o=J2(()=>(J(p5),K(t),q(()=>p5(K(t))))),c=e=>{rE(e,{className:`left`,get item(){return K(t)},get onRequestClose(){return r()}})},l=J2(()=>(J(m5),K(t),q(()=>m5(K(t))))),u=e=>{Z(e,iE())},d=J2(()=>(J(d5),K(t),q(()=>d5(K(t))))),f=e=>{var n=aE(),r=H(n);G(()=>S6(r,(K(t),q(()=>K(t).text)))),Z(e,n)},p=J2(()=>(J(f5),K(t),q(()=>f5(K(t))))),m=e=>{var n=g6();G(e=>S6(n,e),[()=>(K(t),q(()=>s(K(t))))]),Z(e,n)};Q(i,e=>{K(o)?e(a):K(l)?e(c,1):K(d)?e(u,2):K(p)?e(f,3):e(m,-1)}),Z(e,n)}),Z(e,n)},d=J2(()=>(J(g5),K(t),q(()=>g5(K(t))))),f=e=>{Z(e,iE())},p=J2(()=>(J(d5),K(t),q(()=>d5(K(t))))),m=e=>{var n=g6();G(e=>S6(n,e),[()=>(K(t),q(()=>s(K(t))))]),Z(e,n)};Q(i,e=>{K(o)?e(a):K(l)?e(c,1):K(d)?e(u,2):K(p)?e(f,3):e(m,-1)}),Z(e,n)}),Z(e,n)},d=J2(()=>(J(h5),K(t),q(()=>h5(K(t))))),f=e=>{Z(e,iE())},p=J2(()=>(J(d5),K(t),q(()=>d5(K(t))))),m=e=>{var n=g6();G(e=>S6(n,e),[()=>(K(t),q(()=>s(K(t))))]),Z(e,n)};Q(i,e=>{K(o)?e(a):K(l)?e(c,1):K(d)?e(u,2):K(p)?e(f,3):e(m,-1)}),Z(e,n)});var u=U(l,2),d=e=>{var t=cE(),n=H(H(t));Ix(H(n),{get data(){return a0}});var r=H(U(n,2));G(()=>S6(r,i())),Z(e,t)};Q(u,e=>{i()&&e(d)}),jb(c,e=>V(a,e),()=>K(a)),Y(`keydown`,c,function(e){var t=o[gx(e)];if(t&&e.target){e.preventDefault();var n=mx({allElements:Array.from(K(a).querySelectorAll(`button:not([disabled])`)),currentElement:e.target,direction:t,hasPrio:e=>e.getAttribute(`data-type`)!==`jse-open-dropdown`});n&&n.focus()}}),Z(e,c),n2()}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-value.jse-string.svelte-1htmvf1 {
  color: var(--jse-value-color-string, #008000);
}
.jse-value.jse-object.svelte-1htmvf1, .jse-value.jse-array.svelte-1htmvf1 {
  min-width: 16px;
  color: var(--jse-delimiter-color, rgba(0, 0, 0, 0.38));
}
.jse-value.jse-number.svelte-1htmvf1 {
  color: var(--jse-value-color-number, #ee422e);
}
.jse-value.jse-boolean.svelte-1htmvf1 {
  color: var(--jse-value-color-boolean, #ff8c00);
}
.jse-value.jse-null.svelte-1htmvf1 {
  color: var(--jse-value-color-null, #004ed0);
}
.jse-value.jse-invalid.svelte-1htmvf1 {
  color: var(--jse-text-color, #4d4d4d);
}
.jse-value.jse-url.svelte-1htmvf1 {
  color: var(--jse-value-color-url, #008000);
  text-decoration: underline;
}

.jse-enum-value.svelte-1htmvf1 {
  background: var(--jse-hover-background-color, rgba(0, 0, 0, 0.06));
  border: none;
  padding: 0;
  font-family: inherit;
  font-size: inherit;
  cursor: pointer;
  outline: none;
}
.jse-enum-value.jse-selected.svelte-1htmvf1 {
  background: var(--jse-selection-background-color, #d3d3d3);
  color: inherit;
}
.jse-enum-value.jse-value.svelte-1htmvf1:focus {
  color: var(--jse-text-color, #4d4d4d);
}`),X(`<option> </option>`),X(`<select></select>`);var dE={id:`lodash`,name:`Lodash`,description:`
<p>
  Enter a JavaScript function to filter, sort, or transform the data.
  You can use <a href="https://lodash.com" target="_blank" rel="noopener noreferrer">Lodash</a>
  functions like <code>_.map</code>, <code>_.filter</code>,
  <code>_.orderBy</code>, <code>_.sortBy</code>, <code>_.groupBy</code>,
  <code>_.pick</code>, <code>_.uniq</code>, <code>_.get</code>, etcetera.
</p>
`,createQuery:function(e,t){var n=t.filter,r=t.sort,i=t.projection,a=[`  return _.chain(data)
`];if(n&&n.path&&n.relation&&n.value){var o=`item => item${B9(n.path)}`,s=Dx(n.value),c=typeof s==`string`?`'${n.value}'`:s8(n.value)&&!Number.isSafeInteger(s)?`${n.value}n`:n.value;a.push(`    .filter(${o} ${n.relation} ${c})
`)}if(r&&r.path&&r.direction&&a.push(`    .orderBy([${function(e){return e.length===0?``:e.every(e=>H9.test(e)||V9.test(e))?`'`+e.map(z9).join(``).replace(/^\./,``)+`'`:JSON.stringify(e)}(r.path)}], ['${r.direction}'])
`),i&&i.paths){if(i.paths.length>1){var l=i.paths.map(e=>{var t=kl(e)||`item`;return`      ${JSON.stringify(t)}: item${B9(e)}`});a.push(`    .map(item => ({
${l.join(`,
`)}
    }))
`)}else{var u=i.paths[0];a.push(`    .map(item => item${B9(u)})
`)}}return a.push(`    .value()
`),`function query (data) {
${a.join(``)}}`},executeQuery:function(e,t){(function(e){if(e.match(/_\.chain\(/g)?.length!==e.match(/\.value\(\)/g)?.length)throw Error(`Cannot execute query: Lodash _.chain(...) must end with .value()`)})(t);var n=Function(`_`,`"use strict";

`+t+`

if (typeof query !== "function") {
  throw new Error("Cannot execute query: expecting a function named 'query' but is undefined")
}

return query;
`)(y1)(e);return n===void 0?null:n}},fE,pE,mE={id:`javascript`,name:`JavaScript`,description:`
<p>
  Enter a JavaScript function to filter, sort, or transform the data.
</p>
`,createQuery:function(e,t){var n=t.filter,r=t.sort,i=t.projection,a=[`  return data
`];if(n&&n.path&&n.relation&&n.value){var o=`item => item${B9(n.path)}`,s=Dx(n.value),c=typeof s==`string`?`'${n.value}'`:s8(n.value)&&!Number.isSafeInteger(s)?`${n.value}n`:n.value;a.push(`    .filter(${o} ${n.relation} ${c})
`)}if(r&&r.path&&r.direction&&(r.direction===`desc`?a.push(`    .slice()
    .sort((a, b) => {
      // sort descending
      const valueA = a${B9(r.path)}
      const valueB = b${B9(r.path)}
      return valueA > valueB ? -1 : valueA < valueB ? 1 : 0
    })
`):a.push(`    .slice()
    .sort((a, b) => {
      // sort ascending
      const valueA = a${B9(r.path)}
      const valueB = b${B9(r.path)}
      return valueA > valueB ? 1 : valueA < valueB ? -1 : 0
    })
`)),i&&i.paths){if(i.paths.length>1){var l=i.paths.map(e=>{var t=e[e.length-1]||`item`,n=`item${B9(e)}`;return`      ${JSON.stringify(t)}: ${n}`});a.push(`    .map(item => ({
${l.join(`,
`)}})
    )
`)}else{var u=`item${B9(i.paths[0])}`;a.push(`    .map(item => ${u})
`)}}return`function query (data) {
${a.join(``)}}`},executeQuery:function(e,t){var n=Function(`"use strict";

`+t+`

if (typeof query !== "function") {
  throw new Error("Cannot execute query: expecting a function named 'query' but is undefined")
}

return query;
`)()(e);return n===void 0?null:n}};function hE(e,t){return fE||=(pE=new WeakMap,new ResizeObserver(e=>{for(var t of e){var n=pE.get(t.target);n&&n(t.target)}})),pE.set(e,t),fE.observe(e),{destroy:()=>{pE.delete(e),fE.unobserve(e)}}}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-tree-mode.svelte-10mlrw4 {
  flex: 1;
  display: flex;
  flex-direction: column;
  position: relative;
  background: var(--jse-background-color, #fff);
  min-width: 0;
  min-height: 0;
  font-family: var(--jse-font-family-mono, consolas, menlo, monaco, "Ubuntu Mono", "source-code-pro", monospace);
  font-size: var(--jse-font-size-mono, 14px);
  color: var(--jse-text-color, #4d4d4d);
  line-height: var(--jse-line-height, calc(1em + 4px));
}
.jse-tree-mode.svelte-10mlrw4 .jse-hidden-input-label:where(.svelte-10mlrw4) .jse-hidden-input:where(.svelte-10mlrw4) {
  position: fixed;
  top: -10px;
  left: -10px;
  width: 1px;
  height: 1px;
  padding: 0;
  border: 0;
  outline: none;
}
.jse-tree-mode.no-main-menu.svelte-10mlrw4 {
  border-top: var(--jse-main-border, 1px solid #d7d7d7);
}
.jse-tree-mode.svelte-10mlrw4 .jse-search-box-container:where(.svelte-10mlrw4) {
  position: relative;
  height: 0;
  top: var(--jse-padding, 10px);
  margin-right: calc(var(--jse-padding, 10px) + 20px);
  margin-left: var(--jse-padding, 10px);
  text-align: right;
  z-index: 3;
}
.jse-tree-mode.svelte-10mlrw4 .jse-contents:where(.svelte-10mlrw4) {
  flex: 1;
  overflow: auto;
  position: relative;
  padding: 2px;
  display: flex;
  flex-direction: column;
  border-left: var(--jse-main-border, 1px solid #d7d7d7);
  border-right: var(--jse-main-border, 1px solid #d7d7d7);
}
.jse-tree-mode.svelte-10mlrw4 .jse-contents:where(.svelte-10mlrw4):last-child {
  border-bottom: var(--jse-main-border, 1px solid #d7d7d7);
}
.jse-tree-mode.svelte-10mlrw4 .jse-contents:where(.svelte-10mlrw4) .jse-loading-space:where(.svelte-10mlrw4) {
  flex: 1;
}
.jse-tree-mode.svelte-10mlrw4 .jse-contents:where(.svelte-10mlrw4) .jse-loading:where(.svelte-10mlrw4) {
  flex: 2;
  text-align: center;
  color: var(--jse-panel-color-readonly, #b2b2b2);
  box-sizing: border-box;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
}
.jse-tree-mode.svelte-10mlrw4 .jse-contents:where(.svelte-10mlrw4) .jse-search-box-background:where(.svelte-10mlrw4) {
  border: 50px solid var(--jse-modal-background, #f5f5f5);
  margin: -2px;
  margin-bottom: 2px;
  display: inline-block;
}`);var gE=X(`<!> <!>`,1),_E=X(`<div class="jse-search-box-background svelte-10mlrw4"></div>`),vE=X(`<div class="jse-search-box-container svelte-10mlrw4"><!></div> <div class="jse-contents svelte-10mlrw4"><!> <!></div> <!> <!> <!> <!>`,1),yE=X(`<label class="jse-hidden-input-label svelte-10mlrw4"><input type="text" tabindex="-1" aria-hidden="true" class="jse-hidden-input svelte-10mlrw4"/></label> <!>`,1),bE=X(`<div class="jse-contents svelte-10mlrw4"><div class="jse-loading-space svelte-10mlrw4"></div> <div class="jse-loading svelte-10mlrw4">loading...</div></div>`),xE=X(`<div role="tree" tabindex="-1"><!> <!> <!></div> <!> <!>`,1);function SE(e,t){t2(t,!1);var n=B(void 0,!0),r=Hb(`jsoneditor:TreeMode`),i=typeof window>`u`;r(`isSSR:`,i);var a=b_(),o=b_(),s=e2(`absolute-popup`),c=s.openAbsolutePopup,l=s.closeAbsolutePopup,u=B(void 0,!0),d=B(void 0,!0),f=B(void 0,!0),p=!1,m=VC(),h=$(t,`readOnly`,9),g=$(t,`ariaLabel`,9,void 0),_=$(t,`externalContent`,9),v=$(t,`externalSelection`,9),y=$(t,`history`,9),b=$(t,`truncateTextSize`,9),x=$(t,`mainMenuBar`,9),S=$(t,`navigationBar`,9),C=$(t,`escapeControlCharacters`,9),w=$(t,`escapeUnicodeCharacters`,9),T=$(t,`parser`,9),E=$(t,`parseMemoizeOne`,9),ee=$(t,`validator`,9),te=$(t,`validationParser`,9),ne=$(t,`pathParser`,9),re=$(t,`indentation`,9),D=$(t,`onError`,9),ie=$(t,`onChange`,9),ae=$(t,`onChangeMode`,9),O=$(t,`onSelect`,9),k=$(t,`onUndo`,9),oe=$(t,`onRedo`,9),se=$(t,`onRenderValue`,9),ce=$(t,`onRenderMenu`,9),le=$(t,`onRenderContextMenu`,9),ue=$(t,`onClassName`,9),de=$(t,`onFocus`,9),fe=$(t,`onBlur`,9),pe=$(t,`onSortModal`,9),me=$(t,`onTransformModal`,9),he=$(t,`onJSONEditorModal`,9),ge=!1,A=B(!1,!0),_e=B(void 0,!0);YC({onMount:P6,onDestroy:F6,getWindow:()=>cx(K(f)),hasFocus:()=>ge&&document.hasFocus()||lx(K(f)),onFocus:()=>{p=!0,de()&&de()()},onBlur:()=>{p=!1,fe()&&fe()()}});var j=B(void 0,!0),ve=B(void 0,!0),ye=void 0,M=!1,N=B(A5({json:K(j)}),!0),P=B(m7(v())?v():void 0,!0);function be(e){V(P,e)}P6(()=>{if(K(P)){var e=G7(K(P));V(N,z5(K(j),K(N),e,s7)),setTimeout(()=>At(e))}});var xe,Se=B(void 0,!0),Ce=B(void 0,!0),we=B(void 0,!0),Te=B(void 0,!0),Ee=B(!1,!0),De=B(!1,!0);function Oe(e){V(Te,(xe=e)?x9(K(j),xe.items):void 0)}function ke(e,t){return Ae.apply(this,arguments)}function Ae(){return(Ae=Bv(function*(e,t){V(N,z5(K(j),K(N),e,s7)),yield Et(e,{element:kt(t)})})).apply(this,arguments)}function je(){V(Ee,!1),V(De,!1),$t()}function Me(e){r(`select validation error`,e),V(P,j7(e.path)),Et(e.path)}function Ne(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:a7;r(`expand`),V(N,z5(K(j),K(N),e,t))}function Pe(e,t){V(N,B5(K(j),K(N),e,t)),K(P)&&function(e,t){return D7(G7(e),t)&&(G7(e).length>t.length||l7(e))}(K(P),e)&&V(P,void 0)}var Fe=B(!1,!0),Ie=B([],!0),F=B(void 0,!0),Le=$0(KC);function ze(e,t,n,i){HC(()=>{var a;try{a=Le(e,t,n,i)}catch(e){a=[{path:[],message:`Failed to validate: `+e.message,severity:V8.warning}]}Re(a,K(Ie))||(r(`validationErrors changed:`,a),V(Ie,a),V(F,function(e,t){var n;return t.forEach(t=>{n=GC(e,n,t.path,(e,n)=>R(R({},n),{},{validationError:t}))}),t.forEach(t=>{for(var r=t.path;r.length>0;)r=Sd(r),n=GC(e,n,r,(e,t)=>t.validationError?t:R(R({},t),{},{validationError:{isChildError:!0,path:r,message:`Contains invalid data`,severity:V8.warning}}))}),n}(e,K(Ie))))},e=>r(`validationErrors updated in ${e} ms`))}function Be(){return r(`validate`),ye?{parseError:ye,isRepairable:!1}:(ze(K(j),ee(),T(),te()),tf(K(Ie))?void 0:{validationErrors:K(Ie)})}function Ve(){return K(j)}function He(){return K(N)}function Ue(){return K(P)}function We(e){r(`applyExternalContent`,{updatedContent:e}),D8(e)?function(e){if(e!==void 0){var t=!Re(K(j),e);if(r(`update external json`,{isChanged:t,currentlyText:K(j)===void 0}),t){var n={documentState:K(N),selection:K(P),json:K(j),text:K(ve),textIsRepaired:K(Fe)};V(j,e),V(N,F5(e,K(N))),Ge(K(j)),V(ve,void 0),V(Fe,!1),ye=void 0,Ke(K(j)),qe(n)}}}(e.json):E8(e)&&function(e){if(!(e===void 0||D8(_()))){var t=e!==K(ve);if(r(`update external text`,{isChanged:t}),t){var n={documentState:K(N),selection:K(P),json:K(j),text:K(ve),textIsRepaired:K(Fe)};try{V(j,E()(e)),V(N,F5(K(j),K(N))),Ge(K(j)),V(ve,e),V(Fe,!1),ye=void 0}catch(t){try{V(j,E()(li(e))),V(N,F5(K(j),K(N))),Ge(K(j)),V(ve,e),V(Fe,!0),ye=void 0,Ke(K(j))}catch{V(j,void 0),V(N,void 0),V(ve,_().text),V(Fe,!1),ye=K(ve)!==void 0&&K(ve)!==``?C8(K(ve),t.message||String(t)):void 0}}Ke(K(j)),qe(n)}}}(e.text)}function Ge(e){M||(M=!0,V(N,n7(e,K(N),[])))}function Ke(e){K(P)&&(Jn(e,K7(K(P)))&&Jn(e,G7(K(P)))||(r(`clearing selection: path does not exist anymore`,K(P)),V(P,S7(e,K(N)))))}function qe(e){if(e.json!==void 0||e.text!==void 0){var t=K(j)!==void 0&&e.json!==void 0;y().add({type:`tree`,undo:{patch:t?[{op:`replace`,path:``,value:e.json}]:void 0,json:e.json,text:e.text,documentState:e.documentState,textIsRepaired:e.textIsRepaired,selection:O7(e.selection),sortedColumn:void 0},redo:{patch:t?[{op:`replace`,path:``,value:K(j)}]:void 0,json:K(j),text:K(ve),documentState:K(N),textIsRepaired:K(Fe),selection:O7(K(P)),sortedColumn:void 0}})}}function Je(e,t){if(r(`patch`,e,t),K(j)===void 0)throw Error(`Cannot apply patch: no JSON`);var n=K(j),i={json:void 0,text:K(ve),documentState:K(N),selection:O7(K(P)),textIsRepaired:K(Fe),sortedColumn:void 0},a=c9(K(j),e),o=H5(K(j),K(N),e),s=C7(K(j),e)??K(P),c=typeof t==`function`?t(o.json,o.documentState,s):void 0;return V(j,c?.json===void 0?o.json:c.json),V(N,c?.state===void 0?o.documentState:c.state),V(P,c?.selection===void 0?s:c.selection),V(ve,void 0),V(Fe,!1),V(Ce,void 0),V(we,void 0),ye=void 0,Ke(K(j)),y().add({type:`tree`,undo:R({patch:a},i),redo:{patch:e,json:void 0,text:K(ve),documentState:K(N),selection:O7(K(P)),sortedColumn:void 0,textIsRepaired:K(Fe)}}),{json:K(j),previousJson:n,undo:a,redo:e}}function Ye(){!h()&&K(P)&&V(P,A7(G7(K(P))))}function Xe(){if(!h()&&K(P)){var e=G7(K(P)),t=I(K(j),e);Zb(t)?function(e,t){r(`openJSONEditorModal`,{path:e,value:t}),ge=!0,he()({content:{json:t},path:e,onPatch:K(rn).onPatch,onClose:()=>{ge=!1,setTimeout($t)}})}(e,t):V(P,M7(e))}}function Ze(){if(!h()&&d7(K(P))){var e=G7(K(P)),t=Xn(e),n=I(K(j),e),i=!Z5(K(j),K(N),e),a=i?String(n):o8(String(n),T());r(`handleToggleEnforceString`,{enforceString:i,value:n,updatedValue:a}),Mt([{op:`replace`,path:t,value:a}],(t,n)=>({state:K5(K(j),n,e,{type:`value`,enforceString:i})}))}}function Qe(){return K(Fe)&&K(j)!==void 0&&Nt(K(j)),K(j)===void 0?{text:K(ve)||``}:{json:K(j)}}function $e(){return et.apply(this,arguments)}function et(){return et=Bv(function*(){var e=!(arguments.length>0&&arguments[0]!==void 0)||arguments[0];yield BT({json:K(j),selection:K(P),indentation:e?re():void 0,readOnly:h(),parser:T(),onPatch:Mt})}),et.apply(this,arguments)}function tt(){return nt.apply(this,arguments)}function nt(){return nt=Bv(function*(){var e=!(arguments.length>0&&arguments[0]!==void 0)||arguments[0];K(j)!==void 0&&(yield HT({json:K(j),selection:K(P),indentation:e?re():void 0,parser:T()}))}),nt.apply(this,arguments)}function rt(e){e.preventDefault(),ot(e.clipboardData?.getData(`text/plain`))}function it(){return at.apply(this,arguments)}function at(){return(at=Bv(function*(){try{ot(yield navigator.clipboard.readText())}catch(e){console.error(e),V(A,!0)}})).apply(this,arguments)}function ot(e){e!==void 0&&WT({clipboardText:e,json:K(j),selection:K(P),readOnly:h(),parser:T(),onPatch:Mt,onChangeText:Pt,onPasteMultilineText:Vt,openRepairModal:st})}function st(e,t){V(_e,{text:e,onParse:e=>b8(e,e=>v8(e,T())),onRepair:x8,onApply:t,onClose:$t})}function ct(){GT({json:K(j),text:K(ve),selection:K(P),keepSelection:!1,readOnly:h(),onChange:ie(),onPatch:Mt})}function lt(){!h()&&K(j)!==void 0&&K(P)&&R7&&!tf(G7(K(P)))&&(r(`duplicate`,{selection:K(P)}),Mt(t9(K(j),g7(K(j),K(P)))))}function ut(){h()||!K(P)||!f7(K(P))&&!d7(K(P))||tf(G7(K(P)))||(r(`extract`,{selection:K(P)}),Mt(n9(K(j),K(P)),(e,t)=>{if(Zb(e))return{state:r7(e,t,[])}}))}function dt(e){KT({insertType:e,selectInside:!0,initialValue:void 0,json:K(j),selection:K(P),readOnly:h(),parser:T(),onPatch:Mt,onReplaceJson:Nt})}function ft(e){u7(K(P))&&V(P,j7(K(P).path)),K(P)||V(P,S7(K(j),K(N))),dt(e)}function pt(e){if(!h()&&K(P)){if(z7(K(P)))try{var t=K7(K(P)),n=I(K(j),t),i=function(e,t,n){if(t===`array`){if(Array.isArray(e))return e;if(Xb(e))return h8(e);if(typeof e==`string`)try{var r=n.parse(e);if(Array.isArray(r))return r;if(Xb(r))return h8(r)}catch{return[e]}return[e]}if(t===`object`){if(Array.isArray(e))return m8(e);if(Xb(e))return e;if(typeof e==`string`)try{var i=n.parse(e);if(Xb(i))return i;if(Array.isArray(i))return m8(i)}catch{return{value:e}}return{value:e}}if(t===`value`)return Zb(e)?n.stringify(e):e;throw Error(`Cannot convert ${r8(e,n)} to ${t}`)}(n,e,T());if(i===n)return;var a=[{op:`replace`,path:Xn(t),value:i}];r(`handleConvert`,{selection:K(P),path:t,type:e,operations:a}),Mt(a,(e,t)=>({state:K(P)?n7(e,t,G7(K(P))):K(N)}))}catch(e){D()(e)}else D()(Error(`Cannot convert current selection to ${e}`))}}function mt(){if(K(P)){var e=b7(K(j),K(N),K(P),!1),t=Sd(G7(K(P)));e&&!tf(G7(e))&&Re(t,Sd(G7(e)))?V(P,P7(G7(e))):V(P,N7(t)),r(`insert before`,{selection:K(P),selectionBefore:e,parentPath:t}),P4(),Ut()}}function ht(){if(K(P)){var e=y7(K(j),K(P));r(`insert after`,e),V(P,P7(e)),P4(),Ut()}}function gt(e){return _t.apply(this,arguments)}function _t(){return(_t=Bv(function*(e){yield qT({char:e,selectInside:!0,json:K(j),selection:K(P),readOnly:h(),parser:T(),onPatch:Mt,onReplaceJson:Nt,onSelect:be})})).apply(this,arguments)}function vt(){if(!h()&&y().canUndo){var e=y().undo();if(D5(e)){var t={json:K(j),text:K(ve)};V(j,e.undo.patch?$n(K(j),e.undo.patch):e.undo.json),V(N,e.undo.documentState),V(P,e.undo.selection),V(ve,e.undo.text),V(Fe,e.undo.textIsRepaired),ye=void 0,r(`undo`,{item:e,json:K(j),documentState:K(N),selection:K(P)}),jt(t,e.undo.patch&&e.redo.patch?{json:K(j),previousJson:t.json,redo:e.undo.patch,undo:e.redo.patch}:void 0),$t(),K(P)&&Et(G7(K(P)),{scrollToWhenVisible:!1})}else k()(e)}}function yt(){if(!h()&&y().canRedo){var e=y().redo();if(D5(e)){var t={json:K(j),text:K(ve)};V(j,e.redo.patch?$n(K(j),e.redo.patch):e.redo.json),V(N,e.redo.documentState),V(P,e.redo.selection),V(ve,e.redo.text),V(Fe,e.redo.textIsRepaired),ye=void 0,r(`redo`,{item:e,json:K(j),documentState:K(N),selection:K(P)}),jt(t,e.undo.patch&&e.redo.patch?{json:K(j),previousJson:t.json,redo:e.redo.patch,undo:e.undo.patch}:void 0),$t(),K(P)&&Et(G7(K(P)),{scrollToWhenVisible:!1})}else oe()(e)}}function bt(e){var t;h()||K(j)===void 0||(ge=!0,pe()({id:a,json:K(j),rootPath:e,onSort:(t=Bv(function*(t){var n=t.operations;r(`onSort`,e,n),Mt(n,(t,n)=>({state:r7(t,n,e),selection:j7(e)}))}),function(e){return t.apply(this,arguments)}),onClose:()=>{ge=!1,setTimeout($t)}}))}function xt(){K(P)&&bt(E7(K(j),K(P)))}function St(){bt([])}function Ct(e){if(K(j)!==void 0){var t=e.id,n=e.onTransform,i=e.onClose,a=e.rootPath||[];ge=!0,me()({id:t||o,json:K(j),rootPath:a,onTransform:e=>{n?n({operations:e,json:K(j),transformedJson:$n(K(j),e)}):(r(`onTransform`,a,e),Mt(e,(e,t)=>({state:r7(e,t,a),selection:j7(a)})))},onClose:()=>{ge=!1,setTimeout($t),i&&i()}})}}function wt(){K(P)&&Ct({rootPath:E7(K(j),K(P))})}function Tt(){Ct({rootPath:[]})}function Et(e){return Dt.apply(this,arguments)}function Dt(){return Dt=Bv(function*(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.scrollToWhenVisible,i=n===void 0||n,a=t.element;V(N,z5(K(j),K(N),e,s7));var o=a??Ot(e);if(r(`scrollTo`,{path:e,elem:o,refContents:K(u)}),!o||!K(u))return Promise.resolve();var s=K(u).getBoundingClientRect(),c=o.getBoundingClientRect();if(!i&&c.bottom>s.top&&c.top<s.bottom)return Promise.resolve();var l=-s.height/4;return new Promise(e=>{m(o,{container:K(u),offset:l,duration:300,callback:()=>e()})})}),Dt.apply(this,arguments)}function Ot(e){return P4(),K(u)?.querySelector(`div[data-path="${fx(e)}"]`)??void 0}function kt(e){return P4(),K(u)?.querySelector(`span[data-search-result-index="${e}"]`)??void 0}function At(e){var t=Ot(e);if(t&&K(u)){var n=K(u).getBoundingClientRect(),r=t.getBoundingClientRect(),i=Zb(I(K(j),e))?20:r.height;r.top<n.top+20?m(t,{container:K(u),offset:-20,duration:0}):r.top+i>n.bottom-20&&m(t,{container:K(u),offset:-(n.height-i-20),duration:0})}}function jt(e,t){if(e.json!==void 0||e?.text!==void 0){if(K(ve)!==void 0){var n,r={text:K(ve),json:void 0};(n=ie())==null||n(r,e,{contentErrors:Be(),patchResult:t})}else if(K(j)!==void 0){var i,a={text:void 0,json:K(j)};(i=ie())==null||i(a,e,{contentErrors:Be(),patchResult:t})}}}function Mt(e,t){r(`handlePatch`,e,t);var n={json:K(j),text:K(ve)},i=Je(e,t);return jt(n,i),i}function Nt(e,t){var n={json:K(j),text:K(ve)},r={documentState:K(N),selection:K(P),json:K(j),text:K(ve),textIsRepaired:K(Fe)},i=z5(K(j),F5(e,K(N)),[],i7),a=typeof t==`function`?t(e,i,K(P)):void 0;V(j,a?.json===void 0?e:a.json),V(N,a?.state===void 0?i:a.state),V(P,a?.selection===void 0?K(P):a.selection),V(ve,void 0),V(Fe,!1),ye=void 0,Ke(K(j)),qe(r),jt(n,void 0)}function Pt(e,t){r(`handleChangeText`);var n={json:K(j),text:K(ve)},i={documentState:K(N),selection:K(P),json:K(j),text:K(ve),textIsRepaired:K(Fe)};try{V(j,E()(e)),V(N,z5(K(j),F5(K(j),K(N)),[],i7)),V(ve,void 0),V(Fe,!1),ye=void 0}catch(t){try{V(j,E()(li(e))),V(N,z5(K(j),F5(K(j),K(N)),[],i7)),V(ve,e),V(Fe,!0),ye=void 0}catch{V(j,void 0),V(N,A5({json:K(j),expand:i7})),V(ve,e),V(Fe,!1),ye=K(ve)===``?void 0:C8(K(ve),t.message||String(t))}}if(typeof t==`function`){var a=t(K(j),K(N),K(P));V(j,a?.json===void 0?K(j):a.json),V(N,a?.state===void 0?K(N):a.state),V(P,a?.selection===void 0?K(P):a.selection)}Ke(K(j)),qe(i),jt(n,void 0)}function Ft(e,t){var n=arguments.length>2&&arguments[2]!==void 0&&arguments[2];r(`handleExpand`,{path:e,expanded:t,recursive:n}),t?Ne(e,n?o7:a7):Pe(e,n),$t()}function It(){Ft([],!0,!0)}function Lt(){Ft([],!1,!0)}function Rt(e){r(`openFind`,{findAndReplace:e}),V(Ee,!1),V(De,!1),P4(),V(Ee,!0),V(De,e)}function zt(e,t){r(`handleExpandSection`,e,t),V(N,function(e,t,n,r){return q5(e,t,n,(e,t)=>{if(!C5(t))return t;var n=s5(t.visibleSections.concat(r));return R(R({},t),{},{visibleSections:n})})}(K(j),K(N),e,t))}function Bt(e){r(`pasted json as text`,e),V(Ce,e)}function Vt(e){r(`pasted multiline text`,{pastedText:e}),V(we,e)}function Ht(e){var t=e.anchor,n=e.left,r=e.top,i=e.width,a=e.height,o=e.offsetTop,s=e.offsetLeft,u=e.showTip,d=function(e){var t=e.json,n=e.documentState,r=e.selection,i=e.readOnly,a=e.onEditKey,o=e.onEditValue,s=e.onToggleEnforceString,c=e.onCut,l=e.onCopy,u=e.onPaste,d=e.onRemove,f=e.onDuplicate,p=e.onExtract,m=e.onInsertBefore,h=e.onInsert,g=e.onConvert,_=e.onInsertAfter,v=e.onSort,y=e.onTransform,b=t!==void 0,x=!!r,S=!!r&&tf(G7(r)),C=r?I(t,G7(r)):void 0,w=Array.isArray(C)?`Edit array`:Xb(C)?`Edit object`:`Edit value`,T=b&&(f7(r)||u7(r)||d7(r)),E=r&&!S?I(t,Sd(G7(r))):void 0,ee=!i&&b&&T7(r)&&!S&&!Array.isArray(E),te=!i&&b&&r!==void 0&&T7(r),ne=te&&!Zb(C),re=!i&&T,D=T,ie=!i&&x,ae=!i&&b&&T&&!S,O=!i&&b&&r!==void 0&&(f7(r)||d7(r))&&!S,k=T,oe=k?`Convert to:`:`Insert:`,se=!i&&(l7(r)&&Array.isArray(C)||c7(r)&&Array.isArray(E)),ce=!i&&(k?z7(r)&&!Xb(C):x),le=!i&&(k?z7(r)&&!Array.isArray(C):x),ue=!i&&(k?z7(r)&&Zb(C):x),de=r!==void 0&&Z5(t,n,G7(r));function fe(e){T?e!==`structure`&&g(e):h(e)}return[{type:`row`,items:[{type:`button`,onClick:()=>a(),icon:N0,text:`Edit key`,title:`Edit the key (Double-click on the key)`,disabled:!ee},{type:`dropdown-button`,main:{type:`button`,onClick:()=>o(),icon:N0,text:w,title:`Edit the value (Double-click on the value)`,disabled:!te},width:`11em`,items:[{type:`button`,icon:N0,text:w,title:`Edit the value (Double-click on the value)`,onClick:()=>o(),disabled:!te},{type:`button`,icon:de?x0:q0,text:`Enforce string`,title:`Enforce keeping the value as string when it contains a numeric value`,onClick:()=>s(),disabled:!ne}]}]},{type:`separator`},{type:`row`,items:[{type:`dropdown-button`,main:{type:`button`,onClick:()=>c(!0),icon:R0,text:`Cut`,title:`Cut selected contents, formatted with indentation (Ctrl+X)`,disabled:!re},width:`10em`,items:[{type:`button`,icon:R0,text:`Cut formatted`,title:`Cut selected contents, formatted with indentation (Ctrl+X)`,onClick:()=>c(!0),disabled:!re},{type:`button`,icon:R0,text:`Cut compacted`,title:`Cut selected contents, without indentation (Ctrl+Shift+X)`,onClick:()=>c(!1),disabled:!re}]},{type:`dropdown-button`,main:{type:`button`,onClick:()=>l(!0),icon:U0,text:`Copy`,title:`Copy selected contents, formatted with indentation (Ctrl+C)`,disabled:!D},width:`12em`,items:[{type:`button`,icon:U0,text:`Copy formatted`,title:`Copy selected contents, formatted with indentation (Ctrl+C)`,onClick:()=>l(!0),disabled:!D},{type:`button`,icon:U0,text:`Copy compacted`,title:`Copy selected contents, without indentation (Ctrl+Shift+C)`,onClick:()=>l(!1),disabled:!D}]},{type:`button`,onClick:()=>u(),icon:c0,text:`Paste`,title:`Paste clipboard contents (Ctrl+V)`,disabled:!ie}]},{type:`separator`},{type:`row`,items:[{type:`column`,items:[{type:`button`,onClick:()=>f(),icon:b0,text:`Duplicate`,title:`Duplicate selected contents (Ctrl+D)`,disabled:!ae},{type:`button`,onClick:()=>p(),icon:l0,text:`Extract`,title:`Extract selected contents`,disabled:!O},{type:`button`,onClick:()=>v(),icon:I0,text:`Sort`,title:`Sort array or object contents`,disabled:i||!T},{type:`button`,onClick:()=>y(),icon:u0,text:`Transform`,title:`Transform array or object contents (filter, sort, project)`,disabled:i||!T},{type:`button`,onClick:()=>d(),icon:O0,text:`Remove`,title:`Remove selected contents (Delete)`,disabled:i||!T}]},{type:`column`,items:[{type:`label`,text:oe},{type:`button`,onClick:()=>fe(`structure`),icon:k?z0:H0,text:`Structure`,title:oe+` structure like the first item in the array`,disabled:!se},{type:`button`,onClick:()=>fe(`object`),icon:k?z0:H0,text:`Object`,title:oe+` object`,disabled:!ce},{type:`button`,onClick:()=>fe(`array`),icon:k?z0:H0,text:`Array`,title:oe+` array`,disabled:!le},{type:`button`,onClick:()=>fe(`value`),icon:k?z0:H0,text:`Value`,title:oe+` value`,disabled:!ue}]}]},{type:`separator`},{type:`row`,items:[{type:`button`,onClick:()=>m(),icon:S0,text:`Insert before`,title:`Select area before current entry to insert or paste contents`,disabled:i||!T||S},{type:`button`,onClick:()=>_(),icon:d0,text:`Insert after`,title:`Select area after current entry to insert or paste contents`,disabled:i||!T||S}]}]}({json:K(j),documentState:K(N),selection:K(P),readOnly:h(),onEditKey:Ye,onEditValue:Xe,onToggleEnforceString:Ze,onCut:$e,onCopy:tt,onPaste:it,onRemove:ct,onDuplicate:lt,onExtract:ut,onInsertBefore:mt,onInsert:ft,onInsertAfter:ht,onConvert:pt,onSort:xt,onTransform:wt}),f=le()(d)??d;if(!1!==f){var p={left:n,top:r,offsetTop:o,offsetLeft:s,width:i,height:a,anchor:t,closeOnOuterClick:!0,onClose:()=>{ge=!1,$t()}};ge=!0;var m=c(uE,{tip:u?`Tip: you can open this context menu via right-click or with Ctrl+Q`:void 0,items:f,onRequestClose:()=>l(m)},p)}}function Ut(e){if(!L7(K(P))){if(e&&(e.stopPropagation(),e.preventDefault()),e&&e.type===`contextmenu`&&e.target!==K(d))Ht({left:e.clientX,top:e.clientY,width:i5,height:r5,showTip:!1});else{var t=K(u)?.querySelector(`.jse-context-menu-pointer.jse-selected`);if(t)Ht({anchor:t,offsetTop:2,width:i5,height:r5,showTip:!1});else{var n=K(u)?.getBoundingClientRect();n&&Ht({top:n.top+2,left:n.left+2,width:i5,height:r5,showTip:!1})}}}}function Wt(e){Ht({anchor:ux(e.target,`BUTTON`),offsetTop:0,width:i5,height:r5,showTip:!0})}function Gt(){return Kt.apply(this,arguments)}function Kt(){return(Kt=Bv(function*(){if(r(`apply pasted json`,K(Ce)),K(Ce)){var e=K(Ce).onPasteAsJson;V(Ce,void 0),e(),setTimeout($t)}})).apply(this,arguments)}function qt(){return Jt.apply(this,arguments)}function Jt(){return(Jt=Bv(function*(){r(`apply pasted multiline text`,K(we)),K(we)&&(ot(JSON.stringify(K(we))),setTimeout($t))})).apply(this,arguments)}function Yt(){r(`clear pasted json`),V(Ce,void 0),$t()}function Xt(){r(`clear pasted multiline text`),V(we,void 0),$t()}function Zt(){ae()(R8.text)}function Qt(e){V(P,e),$t(),Et(G7(e))}function $t(){r(`focus`),K(d)&&(K(d).focus({preventScroll:!0}),K(d).select())}function en(e){return function(e,t,n){var r=Sd(n),i=[kl(n)],a=I(e,r),o=a?t7(a,t,i):void 0;return o?j7(r.concat(o)):P7(n)}(K(j),K(N),e)}function tn(e){K(n)&&K(n).onDrag(e)}function nn(){K(n)&&K(n).onDragEnd()}var rn=B(void 0,!0);W(()=>K(P),()=>{var e=K(P);Re(e,v())||(r(`onSelect`,e),O()(e))}),W(()=>(J(C()),J(w())),()=>{V(Se,K8({escapeControlCharacters:C(),escapeUnicodeCharacters:w()}))}),W(()=>K(Ee),()=>{(function(e){K(u)&&e&&K(u).scrollTop===0&&(Y4(u,K(u).style.overflowAnchor=`none`),Y4(u,K(u).scrollTop+=a5),setTimeout(()=>{K(u)&&Y4(u,K(u).style.overflowAnchor=``)}))})(K(Ee))}),W(()=>J(_()),()=>{We(_())}),W(()=>J(v()),()=>{(function(e){Re(K(P),e)||(r(`applyExternalSelection`,{selection:K(P),externalSelection:e}),m7(e)&&V(P,e))})(v())}),W(()=>(K(j),J(ee()),J(T()),J(te())),()=>{ze(K(j),ee(),T(),te())}),W(()=>(K(u),zC),()=>{V(n,K(u)?zC(K(u)):void 0)}),W(()=>(J(h()),J(b()),J(T()),K(Se),J(se()),J(ue())),()=>{V(rn,{mode:R8.tree,readOnly:h(),truncateTextSize:b(),parser:T(),normalization:K(Se),getJson:Ve,getDocumentState:He,getSelection:Ue,findElement:Ot,findNextInside:en,focus:$t,onPatch:Mt,onInsert:dt,onExpand:Ft,onSelect:be,onFind:Rt,onExpandSection:zt,onPasteJson:Bt,onRenderValue:se(),onContextMenu:Ht,onClassName:ue()||(()=>{}),onDrag:tn,onDragEnd:nn})}),W(()=>K(rn),()=>{r(`context changed`,K(rn))}),h3();var an={expand:Ne,collapse:Pe,validate:Be,getJson:Ve,patch:Je,acceptAutoRepair:Qe,openTransformModal:Ct,scrollTo:Et,findElement:Ot,findSearchResult:kt,focus:$t};Pb(!0);var on=xE();Y(`mousedown`,B4,function(e){!ox(e.target,e=>e===K(f))&&L7(K(P))&&(r(`click outside the editor, exit edit mode`),V(P,O7(K(P))),p&&K(d)&&(K(d).focus({preventScroll:!0}),K(d).blur()),r(`blur (outside editor)`),K(d)&&K(d).blur())});var sn,cn=o3(on),ln=H(cn),un=e=>{(function(e,t){t2(t,!1);var n=B(void 0,!0),r=B(void 0,!0),i=B(void 0,!0),a=$(t,`json`,9),o=$(t,`selection`,9),s=$(t,`readOnly`,9),c=$(t,`showSearch`,13,!1),l=$(t,`history`,9),u=$(t,`onExpandAll`,9),d=$(t,`onCollapseAll`,9),f=$(t,`onUndo`,9),p=$(t,`onRedo`,9),m=$(t,`onSort`,9),h=$(t,`onTransform`,9),g=$(t,`onContextMenu`,9),_=$(t,`onCopy`,9),v=$(t,`onRenderMenu`,9);function y(){c(!c())}var b=B(void 0,!0),x=B(void 0,!0),S=B(void 0,!0),C=B(void 0,!0);W(()=>J(a()),()=>{V(n,a()!==void 0)}),W(()=>(K(n),J(o()),d7),()=>{V(r,K(n)&&(f7(o())||u7(o())||d7(o())))}),W(()=>(J(u()),J(a())),()=>{V(b,{type:`button`,icon:eT,title:`Expand all`,className:`jse-expand-all`,onClick:u(),disabled:!Zb(a())})}),W(()=>(J(d()),J(a())),()=>{V(x,{type:`button`,icon:tT,title:`Collapse all`,className:`jse-collapse-all`,onClick:d(),disabled:!Zb(a())})}),W(()=>J(a()),()=>{V(S,{type:`button`,icon:p0,title:`Search (Ctrl+F)`,className:`jse-search`,onClick:y,disabled:a()===void 0})}),W(()=>(J(s()),K(b),K(x),J(m()),J(a()),J(h()),K(S),J(g()),J(f()),J(l()),J(p()),J(_()),K(r)),()=>{V(C,s()?[K(b),K(x),{type:`separator`},{type:`button`,icon:U0,title:`Copy (Ctrl+C)`,className:`jse-copy`,onClick:_(),disabled:!K(r)},{type:`separator`},K(S),{type:`space`}]:[K(b),K(x),{type:`separator`},{type:`button`,icon:I0,title:`Sort`,className:`jse-sort`,onClick:m(),disabled:s()||a()===void 0},{type:`button`,icon:u0,title:`Transform contents (filter, sort, project)`,className:`jse-transform`,onClick:h(),disabled:s()||a()===void 0},K(S),{type:`button`,icon:v0,title:Zx,className:`jse-contextmenu`,onClick:g()},{type:`separator`},{type:`button`,icon:K0,title:`Undo (Ctrl+Z)`,className:`jse-undo`,onClick:f(),disabled:!l().canUndo},{type:`button`,icon:W0,title:`Redo (Ctrl+Shift+Z)`,className:`jse-redo`,onClick:p(),disabled:!l().canRedo},{type:`space`}])}),W(()=>(J(v()),K(C)),()=>{V(i,v()(K(C))||K(C))}),h3(),Pb(!0),hw(e,{get items(){return K(i)}}),n2()})(e,{get json(){return K(j)},get selection(){return K(P)},get readOnly(){return h()},get history(){return y()},onExpandAll:It,onCollapseAll:Lt,onUndo:vt,onRedo:yt,onSort:St,onTransform:Tt,onContextMenu:Wt,onCopy:tt,get onRenderMenu(){return ce()},get showSearch(){return K(Ee)},set showSearch(e){V(Ee,e)},$$legacy:!0})};Q(ln,e=>{x()&&e(un)});var dn=U(ln,2),fn=e=>{ST(e,{get json(){return K(j)},get selection(){return K(P)},onSelect:Qt,get onError(){return D()},get pathParser(){return ne()}})};Q(dn,e=>{S()&&e(fn)});var pn=U(dn,2),mn=e=>{var t=yE(),n=o3(t),r=H(n);r.readOnly=!0,jb(r,e=>V(d,e),()=>K(d));var i=U(n,2),a=e=>{var t=_6(),n=o3(t),r=e=>{(function(e,t){function n(e){e.stopPropagation(),t.onCreateObject()}function r(e){e.stopPropagation(),t.onCreateArray()}t2(t,!0);var i=aT(),a=U(H(U(H(i),2)),2),o=e=>{var t=iT(),i=U(o3(t),2);bb(i,`title`,`Create an empty JSON object (press '{')`);var a=U(i,2);bb(a,`title`,`Create an empty JSON array (press '[')`),l6(`click`,i,n),l6(`click`,a,r),Z(e,t)};Q(a,e=>{t.readOnly||e(o)}),l6(`click`,i,()=>t.onClick()),Z(e,i),n2()})(e,{get readOnly(){return h()},onCreateObject:()=>{$t(),gt(`{`)},onCreateArray:()=>{$t(),gt(`[`)},onClick:()=>{$t()}})},i=e=>{var t=gE(),n=o3(t),r=Y2(()=>h()?[]:[{icon:C0,text:`Repair manually`,title:`Open the document in "code" mode and repair it manually`,onClick:Zt}]);QC(n,{type:`error`,message:`The loaded JSON document is invalid and could not be repaired automatically.`,get actions(){return K(r)}}),ZT(U(n,2),{get text(){return K(ve)},get json(){return K(j)},get indentation(){return re()},get parser(){return T()}}),Z(e,t)};Q(n,e=>{K(ve)===``||K(ve)===void 0?e(r):e(i,-1)}),Z(e,t)},o=e=>{var t=vE(),n=o3(t);ET(H(n),{get json(){return K(j)},get documentState(){return K(N)},get parser(){return T()},get showSearch(){return K(Ee)},get showReplace(){return K(De)},get readOnly(){return h()},columns:void 0,onSearch:Oe,onFocus:ke,onPatch:Mt,onClose:je});var r=U(n,2);bb(r,`data-jsoneditor-scrollable-contents`,!0);var i=H(r),a=e=>{Z(e,_E())};Q(i,e=>{K(Ee)&&e(a)}),$w(U(i,2),{get value(){return K(j)},pointer:``,get state(){return K(N)},get validationErrors(){return K(F)},get searchResults(){return K(Te)},get selection(){return K(P)},get context(){return K(rn)},get onDragSelectionStart(){return Bi}}),jb(r,e=>V(u,e),()=>K(u));var o=U(r,2),s=e=>{var t=Y2(()=>(K(Ce),q(()=>`You pasted a JSON ${Array.isArray(K(Ce).contents)?`array`:`object`} as text`))),n=Y2(()=>[{icon:D0,text:`Paste as JSON instead`,title:`Replace the value with the pasted JSON`,onMouseDown:Gt},{text:`Leave as is`,title:`Keep the JSON embedded in the value`,onClick:Yt}]);QC(e,{type:`info`,get message(){return K(t)},get actions(){return K(n)}})};Q(o,e=>{K(Ce)&&e(s)});var c=U(o,2),l=e=>{var t=Y2(()=>[{icon:D0,text:`Paste as string instead`,title:`Paste the clipboard data as a single string value instead of an array`,onClick:qt},{text:`Leave as is`,title:`Keep the pasted array`,onClick:Xt}]);QC(e,{type:`info`,message:`Multiline text was pasted as array`,get actions(){return K(t)}})};Q(c,e=>{K(we)&&e(l)});var d=U(c,2),f=e=>{var t=Y2(()=>h()?[]:[{icon:k0,text:`Ok`,title:`Accept the repaired document`,onClick:Qe},{icon:C0,text:`Repair manually instead`,title:`Leave the document unchanged and repair it manually instead`,onClick:Zt}]);QC(e,{type:`success`,message:`The loaded JSON document was invalid but is successfully repaired.`,get actions(){return K(t)},onClose:$t})};Q(d,e=>{K(Fe)&&e(f)}),aw(U(d,2),{get validationErrors(){return K(Ie)},selectError:Me}),Z(e,t)};Q(i,e=>{K(j)===void 0?e(a):e(o,-1)}),Y(`paste`,r,rt),Z(e,t)},hn=e=>{Z(e,bE())};Q(pn,e=>{i?e(hn,-1):e(mn)}),jb(cn,e=>V(f,e),()=>K(f));var gn=U(cn,2),_n=e=>{uw(e,{onClose:()=>V(A,!1)})};Q(gn,e=>{K(A)&&e(_n)});var vn=U(gn,2),yn=e=>{yw(e,Vb(()=>K(_e),{onClose:()=>{var e;(e=K(_e))==null||e.onClose(),V(_e,void 0)}}))};return Q(vn,e=>{K(_e)&&e(yn)}),G(()=>{bb(cn,`aria-label`,g()),sn=ab(cn,1,`jse-tree-mode svelte-10mlrw4`,null,sn,{"no-main-menu":!x()})}),Y(`keydown`,cn,function(e){var t=gx(e),n=e.shiftKey;if(r(`keydown`,{combo:t,key:e.key}),t===`Ctrl+X`&&(e.preventDefault(),$e(!0)),t===`Ctrl+Shift+X`&&(e.preventDefault(),$e(!1)),t===`Ctrl+C`&&(e.preventDefault(),tt(!0)),t===`Ctrl+Shift+C`&&(e.preventDefault(),tt(!1)),t===`Ctrl+D`&&(e.preventDefault(),lt()),t!==`Delete`&&t!==`Backspace`||(e.preventDefault(),ct()),t===`Insert`&&(e.preventDefault(),dt(`structure`)),t===`Ctrl+A`&&(e.preventDefault(),V(P,j7([]))),t===`Ctrl+Q`&&Ut(e),t===`ArrowUp`||t===`Shift+ArrowUp`){e.preventDefault();var i=K(P)?b7(K(j),K(N),K(P),n)||K(P):S7(K(j),K(N));V(P,i),At(G7(i))}if(t===`ArrowDown`||t===`Shift+ArrowDown`){e.preventDefault();var a=K(P)?function(e,t,n){var r=arguments.length>3&&arguments[3]!==void 0&&arguments[3];if(n){var i=r?G7(n):y7(e,n),a=Zb(I(e,i))?B5(e,t,i,!0):t,o=t7(e,t,i),s=t7(e,a,i);if(r)return l7(n)?o===void 0?void 0:F7(o,o):c7(n)?s===void 0?void 0:F7(s,s):s===void 0?void 0:F7(K7(n),s);if(c7(n))return s===void 0?void 0:j7(s);if(l7(n)||d7(n))return o===void 0?void 0:j7(o);if(u7(n)){if(o===void 0||o.length===0)return;var c=I(e,Sd(o));return Array.isArray(c)?j7(o):k7(o)}return f7(n)?s===void 0?o===void 0?void 0:j7(o):j7(s):void 0}}(K(j),K(N),K(P),n)||K(P):S7(K(j),K(N));V(P,a),At(G7(a))}if(t===`ArrowLeft`||t===`Shift+ArrowLeft`){e.preventDefault();var o=K(P)?function(e,t,n){var r=arguments.length>3&&arguments[3]!==void 0&&arguments[3];if(n){var i=x7(e,t,n,!(arguments.length>4&&arguments[4]!==void 0)||arguments[4]),a=i.caret,o=i.previous;if(r)return f7(n)?void 0:F7(n.path,n.path);if(a&&o)return B7(o);var s=I(e,Sd(G7(n)));return d7(n)&&Array.isArray(s)?F7(n.path,n.path):f7(n)&&!Array.isArray(s)?k7(n.focusPath):void 0}}(K(j),K(N),K(P),n,!h())||K(P):S7(K(j),K(N));V(P,o),At(G7(o))}if(t===`ArrowRight`||t===`Shift+ArrowRight`){e.preventDefault();var s=K(P)&&K(j)!==void 0?function(e,t,n){var r=arguments.length>3&&arguments[3]!==void 0&&arguments[3];if(n){var i=x7(e,t,n,!(arguments.length>4&&arguments[4]!==void 0)||arguments[4]),a=i.caret,o=i.next;return r?f7(n)?void 0:F7(n.path,n.path):a&&o?B7(o):f7(n)?j7(n.focusPath):void 0}}(K(j),K(N),K(P),n,!h())||K(P):S7(K(j),K(N));V(P,s),At(G7(s))}if(t===`Enter`&&K(P)){if(p7(K(P))){var c=K(P).focusPath,l=I(K(j),Sd(c));Array.isArray(l)&&(e.preventDefault(),V(P,j7(c)))}u7(K(P))&&(e.preventDefault(),V(P,R(R({},K(P)),{},{edit:!0}))),d7(K(P))&&(e.preventDefault(),Zb(I(K(j),K(P).path))?Ft(K(P).path,!0):V(P,R(R({},K(P)),{},{edit:!0})))}if(t.replace(/^Shift\+/,``).length===1&&K(P))return e.preventDefault(),void gt(e.key);if(t===`Enter`&&(c7(K(P))||l7(K(P))))return e.preventDefault(),void gt(``);if(t===`Ctrl+Enter`&&d7(K(P))){var u=I(K(j),K(P).path);a8(u)&&window.open(String(u),`_blank`)}t===`Escape`&&K(P)&&(e.preventDefault(),V(P,void 0)),t===`Ctrl+F`&&(e.preventDefault(),Rt(!1)),t===`Ctrl+H`&&(e.preventDefault(),Rt(!0)),t===`Ctrl+Z`&&(e.preventDefault(),vt()),t===`Ctrl+Shift+Z`&&(e.preventDefault(),yt())}),Y(`mousedown`,cn,function(e){r(`handleMouseDown`,e);var t=e.target;ix(t,`BUTTON`)||t.isContentEditable||($t(),K(P)||K(j)!==void 0||K(ve)!==``&&K(ve)!==void 0||(r(`createDefaultSelection`),V(P,j7([]))))}),Y(`contextmenu`,cn,Ut),Z(e,on),kb(t,`expand`,Ne),kb(t,`collapse`,Pe),kb(t,`validate`,Be),kb(t,`getJson`,Ve),kb(t,`patch`,Je),kb(t,`acceptAutoRepair`,Qe),kb(t,`openTransformModal`,Ct),kb(t,`scrollTo`,Et),kb(t,`findElement`,Ot),kb(t,`findSearchResult`,kt),kb(t,`focus`,$t),n2(an)}function CE(e){return typeof(t=e)!=`object`||t===null?e:new Proxy(e,{get:(e,t,n)=>CE(Reflect.get(e,t,n)),set:()=>!1,deleteProperty:()=>!1});var t}var wE=Hb(`jsoneditor:History`);function TE(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},t=e.maxItems||1e3,n=[],r=0;function i(){return r<n.length}function a(){return r>0}function o(){return{canUndo:i(),canRedo:a(),items:()=>n.slice().reverse(),add:c,undo:u,redo:d,clear:l}}function s(){e.onChange&&e.onChange(o())}function c(e){wE(`add`,e),n=[e].concat(n.slice(r)).slice(0,t),r=0,s()}function l(){wE(`clear`),n=[],r=0,s()}function u(){if(i()){var e=n[r];return r+=1,wE(`undo`,e),s(),e}}function d(){if(a())return wE(`redo`,n[--r]),s(),n[r]}return{get:o}}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-transform-modal-inner.svelte-lta8xm {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
}
.jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) {
  color: inherit;
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 0;
  overflow: auto;
  min-width: 0;
  min-height: 0;
}
.jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) .jse-actions:where(.svelte-lta8xm) {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  padding-top: var(--jse-padding, 10px);
}
.jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) .jse-actions:where(.svelte-lta8xm) button.jse-primary:where(.svelte-lta8xm) {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  padding: 5px;
  margin: 0;
  background: var(--jse-button-primary-background, var(--jse-theme-color, #3883fa));
  color: var(--jse-button-primary-color, #fff);
  padding: var(--jse-padding, 10px) calc(2 * var(--jse-padding, 10px));
  border-radius: 3px;
}
.jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) .jse-actions:where(.svelte-lta8xm) button.jse-primary:where(.svelte-lta8xm):hover {
  background: var(--jse-button-primary-background-highlight, var(--jse-theme-color-highlight, #5f9dff));
}
.jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) .jse-actions:where(.svelte-lta8xm) button.jse-primary:where(.svelte-lta8xm):disabled {
  background: var(--jse-button-primary-background-disabled, #9d9d9d);
}
.jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) .jse-main-contents:where(.svelte-lta8xm) {
  flex: 1;
  display: flex;
  gap: calc(2 * var(--jse-padding, 10px));
  min-height: 0;
  box-sizing: border-box;
  padding: 0 calc(2 * var(--jse-padding, 10px)) var(--jse-padding, 10px);
}
.jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) .jse-main-contents:where(.svelte-lta8xm) .jse-query-contents:where(.svelte-lta8xm) {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) .jse-main-contents:where(.svelte-lta8xm) .jse-query-contents:where(.svelte-lta8xm) .jse-description:where(.svelte-lta8xm) p {
  margin: var(--jse-padding, 10px) 0;
}
.jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) .jse-main-contents:where(.svelte-lta8xm) .jse-query-contents:where(.svelte-lta8xm) .jse-description:where(.svelte-lta8xm) p:first-child {
  margin-top: 0;
}
.jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) .jse-main-contents:where(.svelte-lta8xm) .jse-query-contents:where(.svelte-lta8xm) .jse-description:where(.svelte-lta8xm) p:last-child {
  margin-bottom: 0;
}
.jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) .jse-main-contents:where(.svelte-lta8xm) .jse-query-contents:where(.svelte-lta8xm) .jse-description:where(.svelte-lta8xm) code {
  background: var(--jse-modal-code-background, rgba(0, 0, 0, 0.05));
  font-family: var(--jse-font-family-mono, consolas, menlo, monaco, "Ubuntu Mono", "source-code-pro", monospace);
  font-size: var(--jse-font-size-mono, 14px);
}
.jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) .jse-main-contents:where(.svelte-lta8xm) .jse-query-contents:where(.svelte-lta8xm) .query-error:where(.svelte-lta8xm) {
  color: var(--jse-error-color, #ee5341);
}
.jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) .jse-main-contents:where(.svelte-lta8xm) .jse-query-contents:where(.svelte-lta8xm) textarea.jse-query:where(.svelte-lta8xm) {
  flex: 1;
  outline: none;
  resize: vertical;
}
.jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) .jse-main-contents:where(.svelte-lta8xm) .jse-data-contents:where(.svelte-lta8xm) {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: calc(2 * var(--jse-padding, 10px));
}
.jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) .jse-main-contents:where(.svelte-lta8xm) .jse-data-contents:where(.svelte-lta8xm) .jse-original-data:where(.svelte-lta8xm) {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
  box-sizing: border-box;
}
.jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) .jse-main-contents:where(.svelte-lta8xm) .jse-data-contents:where(.svelte-lta8xm) .jse-original-data.jse-hide:where(.svelte-lta8xm) {
  flex: none;
}
.jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) .jse-main-contents:where(.svelte-lta8xm) .jse-data-contents:where(.svelte-lta8xm) .jse-preview-data:where(.svelte-lta8xm) {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
  box-sizing: border-box;
}
.jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) .jse-main-contents:where(.svelte-lta8xm) .jse-data-contents.jse-hide-original-data:where(.svelte-lta8xm) {
  flex-direction: column;
  gap: 0;
  margin-bottom: 0;
}
.jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) .jse-actions:where(.svelte-lta8xm) {
  padding: var(--jse-padding, 10px) calc(2 * var(--jse-padding, 10px)) calc(2 * var(--jse-padding, 10px));
}
@media screen and (max-width: 1200px) {
  .jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) .jse-main-contents:where(.svelte-lta8xm) {
    flex-direction: column;
    overflow: auto;
  }
  .jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) .jse-main-contents:where(.svelte-lta8xm) .jse-query-contents:where(.svelte-lta8xm) textarea.jse-query:where(.svelte-lta8xm) {
    min-height: 150px;
    flex: none;
  }
  .jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) .jse-main-contents:where(.svelte-lta8xm) .jse-data-contents:where(.svelte-lta8xm) .jse-tree-mode {
    height: 300px;
    flex: none;
  }
  .jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) .jse-main-contents:where(.svelte-lta8xm) .jse-data-contents:where(.svelte-lta8xm) .jse-original-data:where(.svelte-lta8xm),
  .jse-transform-modal-inner.svelte-lta8xm .jse-modal-contents:where(.svelte-lta8xm) .jse-main-contents:where(.svelte-lta8xm) .jse-data-contents:where(.svelte-lta8xm) .jse-preview-data:where(.svelte-lta8xm) {
    flex: unset;
  }
}
.jse-transform-modal-inner.svelte-lta8xm .jse-label:where(.svelte-lta8xm) {
  font-weight: bold;
  display: block;
  box-sizing: border-box;
}
.jse-transform-modal-inner.svelte-lta8xm .jse-label:where(.svelte-lta8xm) .jse-label-inner:where(.svelte-lta8xm) {
  margin-top: calc(2 * var(--jse-padding, 10px));
  margin-bottom: calc(0.5 * var(--jse-padding, 10px));
  box-sizing: border-box;
}
.jse-transform-modal-inner.svelte-lta8xm .jse-label:where(.svelte-lta8xm) .jse-label-inner:where(.svelte-lta8xm) button:where(.svelte-lta8xm) {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  padding: 5px;
  margin: 0;
  font-weight: bold;
  padding: 0;
}
.jse-transform-modal-inner.svelte-lta8xm .jse-tree-mode {
  flex: 1;
  background: var(--jse-input-background-readonly, transparent);
  box-shadow: none;
  box-sizing: border-box;
  --jse-main-border: var(--jse-input-border, 1px solid #d8dbdf);
}
.jse-transform-modal-inner.svelte-lta8xm input:where(.svelte-lta8xm),
.jse-transform-modal-inner.svelte-lta8xm textarea:where(.svelte-lta8xm) {
  border: var(--jse-input-border, 1px solid #d8dbdf);
  outline: none;
  box-sizing: border-box;
  padding: calc(0.5 * var(--jse-padding, 10px));
  font-family: var(--jse-font-family-mono, consolas, menlo, monaco, "Ubuntu Mono", "source-code-pro", monospace);
  font-size: var(--jse-font-size-mono, 14px);
  color: inherit;
  background: var(--jse-input-background, var(--jse-background-color, #fff));
}
.jse-transform-modal-inner.svelte-lta8xm input:where(.svelte-lta8xm):focus,
.jse-transform-modal-inner.svelte-lta8xm textarea:where(.svelte-lta8xm):focus {
  border: var(--jse-input-border-focus, 1px solid var(--jse-input-border-focus, var(--jse-theme-color, #3883fa)));
}
.jse-transform-modal-inner.svelte-lta8xm input:where(.svelte-lta8xm):read-only,
.jse-transform-modal-inner.svelte-lta8xm textarea:where(.svelte-lta8xm):read-only {
  background: var(--jse-input-background-readonly, transparent);
}
.jse-transform-modal-inner.svelte-lta8xm .jse-preview.jse-error:where(.svelte-lta8xm) {
  flex: 1;
  background: var(--jse-input-background-readonly, transparent);
  border: var(--jse-input-border, 1px solid #d8dbdf);
  color: var(--jse-error-color, #ee5341);
  padding: calc(0.5 * var(--jse-padding, 10px));
}
.jse-transform-modal-inner.svelte-lta8xm a {
  color: var(--jse-a-color, #156fc5);
}
.jse-transform-modal-inner.svelte-lta8xm a:hover {
  color: var(--jse-a-color-highlight, #0f508d);
}`);var EE=Ib(()=>U9),DE=Ib(()=>W9),OE=X(`<div class="query-error svelte-lta8xm"> </div>`),kE=X(`<!> <!>`,1),AE=X(`<div class="jse-preview jse-error svelte-lta8xm"> </div>`),jE=X(`<!> <div class="jse-modal-contents svelte-lta8xm"><div class="jse-main-contents svelte-lta8xm"><div class="jse-query-contents svelte-lta8xm"><div class="jse-label svelte-lta8xm"><div class="jse-label-inner svelte-lta8xm">Language</div></div> <div class="jse-description svelte-lta8xm"></div> <div class="jse-label svelte-lta8xm"><div class="jse-label-inner svelte-lta8xm">Path</div></div> <input class="jse-path svelte-lta8xm" type="text" readonly="" title="Selected path"/> <div class="jse-label svelte-lta8xm"><div class="jse-label-inner svelte-lta8xm"><button type="button" class="svelte-lta8xm"><!> Wizard</button></div></div> <!> <div class="jse-label svelte-lta8xm"><div class="jse-label-inner svelte-lta8xm">Query</div></div> <textarea class="jse-query svelte-lta8xm" spellcheck="false"></textarea></div> <div><div><div class="jse-label svelte-lta8xm"><div class="jse-label-inner svelte-lta8xm"><button type="button" class="svelte-lta8xm"><!> Original</button></div></div> <!></div> <div class="jse-preview-data svelte-lta8xm"><div class="jse-label svelte-lta8xm"><div class="jse-label-inner svelte-lta8xm">Preview</div></div> <!></div></div></div> <div class="jse-actions svelte-lta8xm"><button type="button" class="jse-primary svelte-lta8xm">Transform</button></div></div>`,1),ME=X(`<div class="jse-transform-modal-inner svelte-lta8xm"><!></div>`);function NE(e,t){var n;t2(t,!1);var r=Hb(`jsoneditor:TransformModal`),i=$(t,`id`,25,()=>`transform-modal-`+Kb()),a=$(t,`json`,9),o=$(t,`rootPath`,25,()=>[]),s=$(t,`indentation`,9),c=$(t,`truncateTextSize`,9),l=$(t,`escapeControlCharacters`,9),u=$(t,`escapeUnicodeCharacters`,9),d=$(t,`parser`,9),f=$(t,`parseMemoizeOne`,9),p=$(t,`validationParser`,9),m=$(t,`pathParser`,9),h=$(t,`queryLanguages`,9),g=$(t,`queryLanguageId`,13),_=$(t,`onChangeQueryLanguage`,9),v=$(t,`onRenderValue`,9),b=$(t,`onRenderMenu`,9),x=$(t,`onRenderContextMenu`,9),S=$(t,`onClassName`,9),C=$(t,`onTransform`,9),w=$(t,`onClose`,9),T=B(void 0,!0),E=B(TE({onChange:e=>V(E,e)}).get(),!0),ee=B(void 0,!0),te=B(void 0,!0),ne=B(!1,!0),re=`${i()}:${Xn(o())}`,D=EE()[re]??{},ie=B(!1!==DE().showWizard,!0),ae=B(!1!==DE().showOriginal,!0),O=B(D.queryOptions??{},!0),k=B(g()===D.queryLanguageId&&D.query?D.query:``,!0),oe=B((n=D.isManual)!=null&&n,!0),se=B(void 0,!0),ce=B(void 0,!0),le=B({text:``},!0);function ue(e){return h().find(t=>t.id===e)??h()[0]}function de(e){try{V(O,e),V(k,ue(g()).createQuery(K(ee),e)),V(se,void 0),V(oe,!1),r(`updateQueryByWizard`,{queryOptions:K(O),query:K(k),isManual:K(oe)})}catch(e){V(se,String(e))}}function fe(e){V(k,e.target.value),V(oe,!0),r(`handleChangeQuery`,{query:K(k),isManual:K(oe)})}K(oe)||de(K(O)),P6(()=>{var e;(e=K(T))==null||e.focus()});var pe=y(function(e,t){if(e===void 0)return V(le,{text:``}),void V(ce,`Error: No JSON`);if(t.trim()!==``)try{r(`previewTransform`,{query:t}),V(le,{json:ue(g()).executeQuery(e,t,d())}),V(ce,void 0)}catch(e){V(le,{text:``}),V(ce,String(e))}else V(le,{json:e})},300);function me(){if(K(ee)===void 0)return V(le,{text:``}),void V(ce,`Error: No JSON`);try{r(`handleTransform`,{query:K(k)});var e=ue(g()).executeQuery(K(ee),K(k),d());C()([{op:`replace`,path:Xn(o()),value:e}]),w()()}catch(e){console.error(e),V(le,{text:``}),V(ce,String(e))}}function he(){V(ie,!K(ie)),DE(DE().showWizard=K(ie))}function ge(){V(ae,!K(ae)),DE(DE().showOriginal=K(ae))}function A(e){e.focus()}function _e(e){r(`handleChangeQueryLanguage`,e),g(e),_()(e),de(K(O))}function j(){K(ne)?V(ne,!K(ne)):w()()}W(()=>(J(a()),J(o())),()=>{V(ee,CE(I(a(),o())))}),W(()=>K(ee),()=>{V(te,K(ee)?{json:K(ee)}:{text:``})}),W(()=>(K(ee),K(k)),()=>{pe(K(ee),K(k))}),W(()=>(EE(),K(O),K(k),J(g()),K(oe)),()=>{EE(EE()[re]={queryOptions:K(O),query:K(k),queryLanguageId:g(),isManual:K(oe)}),r(`store state in memory`,re,EE()[re])}),h3(),Pb(!0),cw(e,{get onClose(){return w()},className:`jse-transform-modal`,get fullscreen(){return K(ne)},children:(e,t)=>{var n=ME();wx(H(n),{children:(e,t)=>{var n=jE(),r=o3(n);(function(e,t){t2(t,!1);var n,r=$(t,`queryLanguages`,9),i=$(t,`queryLanguageId`,9),a=$(t,`fullscreen`,13),o=$(t,`onChangeQueryLanguage`,9),s=$(t,`onClose`,9),c=B(void 0,!0),l=e2(`absolute-popup`),u=l.openAbsolutePopup,d=l.closeAbsolutePopup;function f(){n=u(NC,{queryLanguages:r(),queryLanguageId:i(),onChangeQueryLanguage:e=>{d(n),o()(e)}},{offsetTop:-2,offsetLeft:0,anchor:K(c),closeOnOuterClick:!0})}Pb(!0),IC(e,{title:`Transform`,fullScreenButton:!0,get onClose(){return s()},get fullscreen(){return a()},set fullscreen(e){a(e)},$$slots:{actions:(e,t)=>{var n,i=LC();Ix(H(i),{get data(){return T0}}),jb(i,e=>V(c,e),()=>K(c)),G(()=>n=ab(i,1,`jse-config svelte-5gkegr`,null,n,{hide:r().length<=1})),Y(`click`,i,f),Z(e,i)}},$$legacy:!0}),n2()})(r,{get queryLanguages(){return h()},get queryLanguageId(){return g()},onChangeQueryLanguage:_e,get onClose(){return w()},get fullscreen(){return K(ne)},set fullscreen(e){V(ne,e)},$$legacy:!0});var i=H(U(r,2)),a=H(i),_=U(H(a),2);Y6(_,()=>(J(g()),q(()=>ue(g()).description)),!0);var y=U(_,4),C=U(y,2),re=H(H(C)),D=H(re),oe=Y2(()=>K(ie)?G0:f0);Ix(D,{get data(){return K(oe)}});var pe=U(C,2),j=e=>{var t=_6(),n=o3(t),r=e=>{var t=kE(),n=o3(t);AC(n,{get queryOptions(){return K(O)},get json(){return K(ee)},onChange:de});var r=U(n,2),i=e=>{var t=OE(),n=H(t);G(()=>S6(n,K(se))),Z(e,t)};Q(r,e=>{K(se)&&e(i)}),Z(e,t)},i=J2(()=>(K(ee),q(()=>Array.isArray(K(ee))))),a=e=>{Z(e,g6(`(Only available for arrays, not for objects)`))};Q(n,e=>{K(i)?e(r):e(a,-1)}),Z(e,t)};Q(pe,e=>{K(ie)&&e(j)});var ve=U(pe,4);jb(ve,e=>V(T,e),()=>K(T));var ye,M,N=U(a,2),P=H(N),be=H(P),xe=H(H(be)),Se=H(xe),Ce=Y2(()=>K(ae)?G0:f0);Ix(Se,{get data(){return K(Ce)}});var we=U(be,2),Te=e=>{SE(e,{get externalContent(){return K(te)},externalSelection:void 0,get history(){return K(E)},readOnly:!0,get truncateTextSize(){return c()},mainMenuBar:!1,navigationBar:!1,get indentation(){return s()},get escapeControlCharacters(){return l()},get escapeUnicodeCharacters(){return u()},get parser(){return d()},get parseMemoizeOne(){return f()},get onRenderValue(){return v()},get onRenderMenu(){return b()},get onRenderContextMenu(){return x()},onError:q(()=>console.error),get onChange(){return Bi},get onChangeMode(){return Bi},get onSelect(){return Bi},get onUndo(){return Bi},get onRedo(){return Bi},get onFocus(){return Bi},get onBlur(){return Bi},get onSortModal(){return Bi},get onTransformModal(){return Bi},get onJSONEditorModal(){return Bi},get onClassName(){return S()},validator:void 0,get validationParser(){return p()},get pathParser(){return m()}})};Q(we,e=>{K(ae)&&e(Te)});var Ee=U(H(U(P,2)),2),De=e=>{SE(e,{get externalContent(){return K(le)},externalSelection:void 0,get history(){return K(E)},readOnly:!0,get truncateTextSize(){return c()},mainMenuBar:!1,navigationBar:!1,get indentation(){return s()},get escapeControlCharacters(){return l()},get escapeUnicodeCharacters(){return u()},get parser(){return d()},get parseMemoizeOne(){return f()},get onRenderValue(){return v()},get onRenderMenu(){return b()},get onRenderContextMenu(){return x()},onError:q(()=>console.error),get onChange(){return Bi},get onChangeMode(){return Bi},get onSelect(){return Bi},get onUndo(){return Bi},get onRedo(){return Bi},get onFocus(){return Bi},get onBlur(){return Bi},get onSortModal(){return Bi},get onTransformModal(){return Bi},get onJSONEditorModal(){return Bi},get onClassName(){return S()},validator:void 0,get validationParser(){return p()},get pathParser(){return m()}})},Oe=e=>{var t=AE(),n=H(t);G(()=>S6(n,K(ce))),Z(e,t)};Q(Ee,e=>{K(ce)?e(Oe,-1):e(De)});var ke=H(U(i,2));m3(()=>Y(`click`,ke,me)),Q6(ke,e=>A?.(e)),G(e=>{yb(y,e),yb(ve,K(k)),ye=ab(N,1,`jse-data-contents svelte-lta8xm`,null,ye,{"jse-hide-original-data":!K(ae)}),M=ab(P,1,`jse-original-data svelte-lta8xm`,null,M,{"jse-hide":!K(ae)}),ke.disabled=!!K(ce)},[()=>(J(tf),J(o()),J(I9),q(()=>tf(o())?`(document root)`:I9(o())))]),Y(`click`,re,he),Y(`input`,ve,fe),Y(`click`,xe,ge),Z(e,n)},$$slots:{default:!0}}),Q6(n,(e,t)=>ow?.(e,t),()=>j),Z(e,n)},$$slots:{default:!0}}),n2()}function PE(){}var FE=0,IE=class{constructor(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};this.id=FE++,this.perNode=!!e.perNode,this.deserialize=e.deserialize||(()=>{throw Error(`This node type doesn't define a deserialize function`)}),this.combine=e.combine||null}add(e){if(this.perNode)throw RangeError(`Can't add per-node props to node types`);return typeof e!=`function`&&(e=zE.match(e)),t=>{var n=e(t);return n===void 0?null:[this,n]}}};IE.closedBy=new IE({deserialize:e=>e.split(` `)}),IE.openedBy=new IE({deserialize:e=>e.split(` `)}),IE.group=new IE({deserialize:e=>e.split(` `)}),IE.isolate=new IE({deserialize:e=>{if(e&&e!=`rtl`&&e!=`ltr`&&e!=`auto`)throw RangeError(`Invalid value for isolate: `+e);return e||`auto`}}),IE.contextHash=new IE({perNode:!0}),IE.lookAhead=new IE({perNode:!0}),IE.mounted=new IE({perNode:!0});var LE,RE=Object.create(null),zE=class e{constructor(e,t,n){var r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:0;this.name=e,this.props=t,this.id=n,this.flags=r}static define(t){var n=t.props&&t.props.length?Object.create(null):RE,r=+!!t.top|(t.skipped?2:0)|(t.error?4:0)|(t.name==null?8:0),i=new e(t.name||``,n,t.id,r);if(t.props){for(var a of t.props)if(Array.isArray(a)||(a=a(i)),a){if(a[0].perNode)throw RangeError(`Can't store a per-node prop on a node type`);n[a[0].id]=a[1]}}return i}prop(e){return this.props[e.id]}get isTop(){return(1&this.flags)>0}get isSkipped(){return(2&this.flags)>0}get isError(){return(4&this.flags)>0}get isAnonymous(){return(8&this.flags)>0}is(e){if(typeof e==`string`){if(this.name==e)return!0;var t=this.prop(IE.group);return!!t&&t.indexOf(e)>-1}return this.id==e}static match(e){var t=Object.create(null);for(var n in e)for(var r of n.split(` `))t[r]=e[n];return e=>{for(var n=e.prop(IE.group),r=-1;r<(n?n.length:0);r++){var i=t[r<0?e.name:n[r]];if(i)return i}}}};zE.none=new zE(``,Object.create(null),0,8),function(e){e[e.ExcludeBuffers=1]=`ExcludeBuffers`,e[e.IncludeAnonymous=2]=`IncludeAnonymous`,e[e.IgnoreMounts=4]=`IgnoreMounts`,e[e.IgnoreOverlays=8]=`IgnoreOverlays`,e[e.EnterBracketed=16]=`EnterBracketed`}(LE||={}),new IE({perNode:!0}),yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-status-bar.svelte-1pmgv9j {
  background: var(--jse-panel-background, #ebebeb);
  color: var(--jse-panel-color-readonly, #b2b2b2);
  font-family: var(--jse-font-family-mono, consolas, menlo, monaco, "Ubuntu Mono", "source-code-pro", monospace);
  font-size: var(--jse-font-size-mono, 14px);
  margin: 0;
  border-top: var(--jse-panel-border, var(--jse-main-border, 1px solid #d7d7d7));
  border-left: var(--jse-main-border, 1px solid #d7d7d7);
  border-right: var(--jse-main-border, 1px solid #d7d7d7);
  display: flex;
  gap: var(--jse-padding, 10px);
}
.jse-status-bar.svelte-1pmgv9j:last-child {
  border-bottom: var(--jse-main-border, 1px solid #d7d7d7);
}
.jse-status-bar.svelte-1pmgv9j .jse-status-bar-info:where(.svelte-1pmgv9j) {
  padding: 2px;
}`);var BE=X(`<div class="jse-status-bar-info svelte-1pmgv9j"> </div>`),VE=X(`<div class="jse-status-bar svelte-1pmgv9j"><!> <!> <!></div>`),HE=mt.define([{tag:Rt.propertyName,color:`var(--internal-key-color)`},{tag:Rt.number,color:`var(--internal-value-color-number)`},{tag:Rt.bool,color:`var(--internal-value-color-boolean)`},{tag:Rt.string,color:`var(--internal-value-color-string)`},{tag:Rt.keyword,color:`var(--internal-value-color-null)`}]),UE=yt(HE),WE=HE.style;HE.style=e=>WE(e||[]);var GE=[Bt.fromClass(class{constructor(e){this.view=e,this.indentUnit=vt(e.state),this.initialPaddingLeft=null,this.isChrome=window==null?void 0:window.navigator.userAgent.includes(`Chrome`),this.generate(e.state)}update(e){var t=vt(e.state);(t!==this.indentUnit||e.docChanged||e.viewportChanged)&&(this.indentUnit=t,this.generate(e.state))}generate(e){var t=new ot;this.initialPaddingLeft?this.addStyleToBuilder(t,e,this.initialPaddingLeft):this.view.requestMeasure({read:e=>{var n=e.contentDOM.querySelector(`.cm-line`);n&&(this.initialPaddingLeft=window.getComputedStyle(n).getPropertyValue(`padding-left`),this.addStyleToBuilder(t,e.state,this.initialPaddingLeft)),this.decorations=t.finish()}}),this.decorations=t.finish()}addStyleToBuilder(e,t,n){for(var r of this.getVisibleLines(t)){var i=this.numColumns(r.text,t.tabSize),a=i.numColumns,o=i.containsTab,s=`calc(${a+this.indentUnit}ch + ${n})`,c=this.isChrome?`calc(-${a+this.indentUnit}ch - ${+!!o}px)`:`-${a+this.indentUnit}ch`;e.add(r.from,r.from,Gt.line({attributes:{style:`padding-left: ${s}; text-indent: ${c};`}}))}}getVisibleLines(e){var t=new Set,n=null;for(var r of this.view.visibleRanges)for(var i=r.from,a=r.to,o=i;o<=a;){var s=e.doc.lineAt(o);n!==s&&(t.add(s),n=s),o=s.to+1}return t}numColumns(e,t){var n=0,r=!1;e:for(var i=0;i<e.length;i++)switch(e[i]){case` `:n+=1;continue;case`	`:n+=t-n%t,r=!0;continue;case`\r`:continue;default:break e}return{numColumns:n,containsTab:r}}},{decorations:e=>e.decorations})];yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-text-mode.svelte-k2b9e6 {
  --internal-key-color: var(--jse-key-color, #1a1a1a);
  --internal-value-color-number: var(--jse-value-color-number, #ee422e);
  --internal-value-color-boolean: var(--jse-value-color-boolean, #ff8c00);
  --internal-value-color-string: var(--jse-value-color-string, #008000);
  --internal-value-color-null: var(--jse-value-color-null, #004ed0);
  flex: 1;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  background: var(--jse-background-color, #fff);
}
.jse-text-mode.no-main-menu.svelte-k2b9e6 {
  border-top: var(--jse-main-border, 1px solid #d7d7d7);
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) {
  flex: 1;
  display: flex;
  position: relative;
  flex-direction: column;
  overflow: hidden;
  min-width: 0;
  min-height: 0;
  border-left: var(--jse-main-border, 1px solid #d7d7d7);
  border-right: var(--jse-main-border, 1px solid #d7d7d7);
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6):last-child {
  border-bottom: var(--jse-main-border, 1px solid #d7d7d7);
}
.jse-text-mode.svelte-k2b9e6 .jse-contents.jse-hidden:where(.svelte-k2b9e6) {
  visibility: hidden;
  position: absolute;
  top: 0;
  left: 0;
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) .cm-editor {
  flex: 1;
  overflow: hidden;
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) .cm-editor .cm-scroller {
  font-family: var(--jse-font-family-mono, consolas, menlo, monaco, "Ubuntu Mono", "source-code-pro", monospace);
  font-size: var(--jse-font-size-mono, 14px);
  line-height: var(--jse-line-height, calc(1em + 4px));
  color: var(--jse-delimiter-color, rgba(0, 0, 0, 0.38));
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) .cm-editor .cm-gutters {
  background: var(--jse-panel-background, #ebebeb);
  color: var(--jse-panel-color-readonly, #b2b2b2);
  border-right: var(--jse-panel-border, var(--jse-main-border, 1px solid #d7d7d7));
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) .cm-editor .cm-activeLine,
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) .cm-editor .cm-activeLineGutter {
  background: var(--jse-active-line-background-color, rgba(0, 0, 0, 0.06));
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) .cm-editor .cm-selectionBackground {
  background: var(--jse-selection-background-color, #d3d3d3);
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) .cm-editor .cm-searchMatch {
  background-color: var(--jse-search-match-color, #ffe665);
  outline: var(--jse-search-match-outline, none);
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) .cm-editor .cm-searchMatch.cm-searchMatch-selected {
  background-color: var(--jse-search-match-active-color, var(--jse-search-match-color, #ffe665));
  outline: var(--jse-search-match-active-outline, var(--jse-search-match-outline, 2px solid #e0be00));
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) .cm-editor .cm-selectionMatch {
  background-color: var(--jse-search-match-background-color, rgba(153, 255, 119, 0.5019607843));
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) .cm-editor .cm-foldPlaceholder {
  background: var(--jse-tag-background, rgba(0, 0, 0, 0.2));
  color: var(--jse-tag-color, var(--jse-text-color-inverse, #fff));
  border: none;
  padding: 0 var(--jse-padding, 10px);
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) .cm-editor .cm-tooltip {
  font-size: var(--jse-font-size, 16px);
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  color: var(--jse-tooltip-color, var(--jse-text-color, #4d4d4d));
  background: var(--jse-tooltip-background, var(--jse-modal-background, #f5f5f5));
  border: var(--jse-tooltip-border, var(--jse-main-border, 1px solid #d7d7d7));
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) .cm-editor .cm-diagnosticAction {
  background: var(--jse-tooltip-action-button-color, var(--jse-text-color-inverse, #fff));
  background: var(--jse-tooltip-action-button-background, #4d4d4d);
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) .cm-editor .cm-panels {
  border-bottom: var(--jse-panel-border, var(--jse-main-border, 1px solid #d7d7d7));
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) .cm-editor .cm-search {
  background: var(--jse-panel-background, #ebebeb);
  color: var(--jse-panel-color, var(--jse-text-color, #4d4d4d));
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) .cm-editor .cm-search input {
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size-text-mode-search, 80%);
  color: var(--jse-input-color, var(--jse-text-color, #4d4d4d));
  border: var(--jse-input-border, 1px solid #d8dbdf);
  background: var(--jse-input-background, var(--jse-background-color, #fff));
  margin-right: 2px;
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) .cm-editor .cm-search button {
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size-text-mode-search, 80%);
  color: var(--jse-panel-button-color, inherit);
  background: var(--jse-panel-button-background, transparent);
  border: none;
  cursor: pointer;
  text-transform: capitalize;
  padding: calc(0.5 * var(--jse-padding, 10px)) var(--jse-padding, 10px);
  margin: 0;
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) .cm-editor .cm-search button:hover {
  color: var(--jse-panel-button-color-highlight, var(--panel-button-color-highlight, var(--jse-text-color, #4d4d4d)));
  background: var(--jse-panel-button-background-highlight, #e0e0e0);
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) .cm-editor .cm-search label {
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size-text-mode-search, 80%);
  padding-left: var(--jse-padding, 10px);
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) .cm-editor .cm-search label input {
  margin-right: 2px;
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) .cm-editor .cm-search button[name='close'] {
  width: 32px;
  height: 32px;
  font-size: 24px;
  line-height: 24px;
  padding: 0;
  right: 0;
  top: -4px;
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) .cm-editor .cm-cursor-primary {
  border-color: var(--jse-text-color, #4d4d4d);
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) .jse-loading-space:where(.svelte-k2b9e6) {
  flex: 1;
}
.jse-text-mode.svelte-k2b9e6 .jse-contents:where(.svelte-k2b9e6) .jse-loading:where(.svelte-k2b9e6) {
  flex: 2;
  text-align: center;
  color: var(--jse-panel-color-readonly, #b2b2b2);
  box-sizing: border-box;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
}
.jse-text-mode.svelte-k2b9e6 .jse-contents.jse-preview:where(.svelte-k2b9e6) {
  flex: 1;
  font-family: var(--jse-font-family-mono, consolas, menlo, monaco, "Ubuntu Mono", "source-code-pro", monospace);
  font-size: var(--jse-font-size-mono, 14px);
  color: var(--jse-panel-color-readonly, #b2b2b2);
  overflow: auto;
  white-space: pre-wrap;
  word-break: break-word;
  padding: 2px;
}
.jse-text-mode.svelte-k2b9e6 .jse-fold-progress:where(.svelte-k2b9e6) {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: var(--jse-background-color, #fff);
  border-top: var(--jse-panel-border, var(--jse-main-border, 1px solid #d7d7d7));
  border-bottom: var(--jse-panel-border, var(--jse-main-border, 1px solid #d7d7d7));
}
.jse-text-mode.svelte-k2b9e6 .jse-fold-progress:where(.svelte-k2b9e6) .jse-fold-tip:where(.svelte-k2b9e6) {
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size-mono, 14px);
  color: var(--jse-panel-color-readonly, #b2b2b2);
}
.jse-text-mode.svelte-k2b9e6 .jse-fold-progress:where(.svelte-k2b9e6) .jse-fold-progress-track:where(.svelte-k2b9e6) {
  flex: 1;
  height: 6px;
  background: var(--jse-panel-background, #ebebeb);
  border-radius: 3px;
  overflow: hidden;
  border: 1px solid var(--jse-panel-border, var(--jse-main-border, 1px solid #d7d7d7));
}
.jse-text-mode.svelte-k2b9e6 .jse-fold-progress:where(.svelte-k2b9e6) .jse-fold-progress-fill:where(.svelte-k2b9e6) {
  height: 100%;
  background: linear-gradient(90deg, var(--jse-theme-color, #3883fa), var(--jse-theme-color-highlight, #5f9dff));
  border-radius: 2px;
  transition: width 0.1s ease;
  min-width: 2px;
}
.jse-text-mode.svelte-k2b9e6 .jse-fold-progress:where(.svelte-k2b9e6) .jse-fold-cancel-button:where(.svelte-k2b9e6) {
  padding: 4px 12px;
  font-size: 12px;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  background: var(--jse-theme-color, #3883fa);
  color: #fff;
  border-radius: 3px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  flex-shrink: 0;
  border: 1px solid var(--jse-main-border, 1px solid #d7d7d7);
}
.jse-text-mode.svelte-k2b9e6 .jse-fold-progress:where(.svelte-k2b9e6) .jse-fold-cancel-button:where(.svelte-k2b9e6):hover {
  background: var(--jse-theme-color-highlight, #5f9dff);
  color: #fff;
}`);var KE=X(`<div class="jse-fold-progress svelte-k2b9e6"><span class="jse-fold-tip svelte-k2b9e6">Collapsing</span> <div class="jse-fold-progress-track svelte-k2b9e6"><div class="jse-fold-progress-fill svelte-k2b9e6"></div></div> <button class="jse-fold-cancel-button svelte-k2b9e6" type="button" title="Cancel folding">Cancel</button></div>`),qE=X(`<!> <div class="jse-contents jse-preview svelte-k2b9e6"> </div>`,1),JE=X(`<!> <!> <!> <!>`,1),YE=X(`<div></div> <!> <!>`,1),XE=X(`<div class="jse-contents svelte-k2b9e6"><div class="jse-loading-space svelte-k2b9e6"></div> <div class="jse-loading svelte-k2b9e6">loading...</div></div>`),ZE=X(`<div><!> <!> <!></div>`);function QE(e,t){t2(t,!1);var n=B(void 0,!0),r=B(void 0,!0),i=$(t,`readOnly`,9),a=$(t,`ariaLabel`,9,void 0),o=$(t,`mainMenuBar`,9),s=$(t,`statusBar`,9),c=$(t,`askToFormat`,9),l=$(t,`externalContent`,9),u=$(t,`externalSelection`,9),d=$(t,`history`,9),f=$(t,`indentation`,9),p=$(t,`tabSize`,9),m=$(t,`escapeUnicodeCharacters`,9),h=$(t,`maxDocumentSize`,9),g=$(t,`parser`,9),_=$(t,`validator`,9),v=$(t,`validationParser`,9),b=$(t,`onChange`,9),x=$(t,`onChangeMode`,9),S=$(t,`onSelect`,9),C=$(t,`onUndo`,9),w=$(t,`onRedo`,9),T=$(t,`onError`,9),E=$(t,`onFocus`,9),ee=$(t,`onBlur`,9),te=$(t,`onRenderMenu`,9),ne=$(t,`onSortModal`,9),re=$(t,`onTransformModal`,9),D=Hb(`jsoneditor:TextMode`),ie={key:`Mod-i`,run:F,shift:Le,preventDefault:!0},ae=typeof window>`u`;D(`isSSR:`,ae);var O,k=B(void 0,!0),oe=B(void 0,!0),se=B(void 0,!0),ce=B(!1,!0),le=B(c(),!0),ue=B([],!0),de=B(!1,!0),fe=B(0,!0),pe=B(0,!0),me=null,he=new Xt,ge=new Xt,A=new Xt,_e=new Xt,j=new Xt,ve=new Xt,ye=l(),M=B(A8(ye,f(),g()),!0),N=Qt.define(),P=null;function be(){if(!P||P.length===0)return!1;var e=P[0].startState,t=P[P.length-1].state,n=P.map(e=>e.changes).reduce((e,t)=>e.compose(t)),r={type:`text`,undo:{changes:n.invert(e.doc).toJSON(),selection:on(e.selection)},redo:{changes:n.toJSON(),selection:on(t.selection)}};return D(`add history item`,r),d().add(r),P=null,!0}var xe=B(m(),!0);P6(Bv(function*(){if(!ae)try{O=function(e){var t=e.target,n=e.initialText,r=e.readOnly,i=e.indentation;D(`Create CodeMirror editor`,{readOnly:r,indentation:i});var o=function(e,t){return h7(e)?e.ranges.every(e=>e.anchor<t.length&&e.head<t.length):!1}(u(),n)?mt(u()):void 0,s=at.create({doc:n,selection:o,extensions:[At.of([Vt,ie]),he.of(Qe()),zt(),Ot(),Ht(),It(),pt(),Ee(),Ft(),Jt(),at.allowMultipleSelections.of(!0),lt(),yt(dt,{fallback:!0}),Nt(),Dt(),kt(),xt(),Tt(),Et(),Lt(),At.of([...bt,...Pt,...St,{key:`Mod-z`,run:We,preventDefault:!0},{key:`Mod-y`,mac:`Mod-Shift-z`,run:Ge,preventDefault:!0},{key:`Ctrl-Shift-z`,run:Ge,preventDefault:!0},...it,...Zt,...Kt]),UE,Av({hideFirstIndent:!0}),Mt.domEventHandlers({dblclick:Ze}),Mt.updateListener.of(e=>{V(se,e.state),e.docChanged&&(e.transactions.some(e=>!!e.annotation(N))||(P=[...P??[],e]),tn()),e.selectionSet&&an()}),$t(),jt({top:!0}),Mt.lineWrapping,ge.of(at.readOnly.of(r)),_e.of(at.tabSize.of(p())),A.of(en(i)),j.of(Mt.theme({},{dark:$e()})),ve.of(Gt(a()))]});return O=new Mt({state:s,parent:t}),o&&O.dispatch(O.state.update({selection:o.main,scrollIntoView:!0})),O}({target:K(k),initialText:sn(K(M),h(),K(ce))?``:K(n).escapeValue(K(M)),readOnly:i(),indentation:f()})}catch(e){console.error(e)}})),F6(()=>{nn(),O&&(D(`Destroy CodeMirror editor`),O.destroy()),Ae()});var Se=b_(),Ce=b_();function we(){O&&(D(`focus`),O.focus())}function Te(e,t){if(O)try{(function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],t=!(arguments.length>1&&arguments[1]!==void 0)||arguments[1],r=O.state,i=r.doc.length,a=st(r,i,1/0);if(a){var o=[];if(e.length===0)o=Oe(a,r,void 0,t);else{var s=w8(K(n).escapeValue(K(M)),e).from;s!==void 0&&s!==0&&(o=Oe(a,r,s,t))}o.length>0&&function(e){ke.apply(this,arguments)}(o)}})(e,t)}catch(e){T()(e)}}function Ee(){return ct.of((e,t,n)=>{var r=st(e,e.doc.length,1/0);if(!r||r.length<n)return null;for(var i=null,a=r.resolveStack(n,1);a;a=a.next){var o=a.node;if(!(o.to<=n||o.from>n)){if(i&&o.from<t)break;var s=o.type.prop(_t);if(s&&(o.to<r.length-50||r.length==e.doc.length||!De(o))){var c=s(o,e);c&&c.from<=n&&c.from>=t&&c.to>n&&(i=c)}}}return i})}function De(e){var t=e.lastChild;return t&&t.to==e.to&&t.type.isError}function Oe(e,t,n){var r=!(arguments.length>3&&arguments[3]!==void 0)||arguments[3],i=[],a=new Set;return e.iterate({enter(e){if(n===void 0||e.from>=n){var o=gt(t,e.from,e.to);if(o){var s=`${o.from}-${o.to}`;a.has(s)||(r?(i.push({from:o.from,to:o.to}),a.add(s)):i.some(e=>e.from<=o.from&&e.to>=o.to)||(i.push({from:o.from,to:o.to}),a.add(s)))}}}}),i}function ke(){return ke=Bv(function*(e){if(e.length!==0){var t=e.length>5e3;t&&(V(de,!0),V(fe,0),V(pe,e.length),me=new AbortController);var n=r=>new Promise(i=>{var a;t&&(a=me)!=null&&a.signal.aborted?i():requestAnimationFrame(()=>{var a=Math.min(r+100,e.length),o=e.slice(r,a);O.dispatch({effects:o.map(e=>ut.of({from:e.from,to:e.to}))}),t&&V(fe,a),a<e.length?n(a).then(i):i()})});yield n(0),t&&(V(de,!1),V(fe,0),V(pe,0),me=null)}}),ke.apply(this,arguments)}function Ae(){me&&me.abort()}function je(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:a7;if(O)try{if(e&&e.length>0){var r=w8(K(n).escapeValue(K(M)),e).from;r!==void 0&&(O.dispatch({selection:{anchor:r,head:r}}),nt(O))}else ft(O);t?.(e)}catch(e){T()(e)}}function Me(){je([],()=>!0)}function Ne(){Te([],!0)}var Pe=!1;function Fe(e){return Ie(e,!1)}function Ie(e,t){D(`handlePatch`,e,t);var n=g().parse(K(M)),r=$n(n,e),i=dr(n,e);return ot({text:g().stringify(r,null,f())},t,!1),{json:r,previousJson:n,undo:i,redo:e}}function F(){if(D(`format`),i())return!1;try{var e=g().parse(K(M));return ot({text:g().stringify(e,null,f())},!0,!1),V(le,c()),!0}catch(e){T()(e)}return!1}function Le(){if(D(`compact`),i())return!1;try{var e=g().parse(K(M));return ot({text:g().stringify(e)},!0,!1),V(le,!1),!0}catch(e){T()(e)}return!1}function ze(){if(D(`repair`),!i())try{ot({text:li(K(M))},!0,!1),V(cn,t5),V(ln,void 0)}catch(e){T()(e)}}function Be(){var e;if(!i())try{var t=g().parse(K(M));Pe=!0,ne()({id:Se,json:t,rootPath:[],onSort:(e=Bv(function*(e){var t=e.operations;D(`onSort`,t),Ie(t,!0)}),function(t){return e.apply(this,arguments)}),onClose:()=>{Pe=!1,we()}})}catch(e){T()(e)}}function Ve(e){var t=e.id,n=e.rootPath,r=e.onTransform,i=e.onClose;try{var a=g().parse(K(M));Pe=!0,re()({id:t||Ce,json:a,rootPath:n||[],onTransform:e=>{r?r({operations:e,json:a,transformedJson:$n(a,e)}):(D(`onTransform`,e),Ie(e,!0))},onClose:()=>{Pe=!1,we(),i&&i()}})}catch(e){T()(e)}}function He(){i()||Ve({rootPath:[]})}function Ue(){O&&(K(k)&&K(k).querySelector(`.cm-search`)?qt(O):Wt(O))}function We(){if(i())return!1;nn();var e=d().undo();return D(`undo`,e),O5(e)?(O.dispatch({annotations:N.of(`undo`),changes:Ct.fromJSON(e.undo.changes),selection:ht.fromJSON(e.undo.selection),scrollIntoView:!0}),!0):(C()(e),!1)}function Ge(){if(i())return!1;nn();var e=d().redo();return D(`redo`,e),O5(e)?(O.dispatch({annotations:N.of(`redo`),changes:Ct.fromJSON(e.redo.changes),selection:ht.fromJSON(e.redo.selection),scrollIntoView:!0}),!0):(w()(e),!1)}function Ke(){V(ce,!0),ot(l(),!0,!0)}function qe(){x()(R8.tree)}function Je(){Bt()}function Ye(e){D(`select validation error`,e);var t=et(e),n=t.from,r=t.to;n!==void 0&&r!==void 0&&(Xe(n,r),we())}function Xe(e,t){D(`setSelection`,{anchor:e,head:t}),O&&O.dispatch(O.state.update({selection:{anchor:e,head:t},scrollIntoView:!0}))}function Ze(e,t){if(t.state.selection.ranges.length===1){var n=t.state.selection.ranges[0],r=K(M).slice(n.from,n.to);if(r===`{`||r===`[`){var i=di.parse(K(M)),a=Object.keys(i.pointers).find(e=>i.pointers[e].value?.pos===n.from),o=i.pointers[a];a&&o&&o.value&&o.valueEnd&&(D(`pointer found, selecting inner contents of path:`,a,o),Xe(o.value.pos+1,o.valueEnd.pos-1))}}}function Qe(){return wt(un,{delay:300})}function $e(){return!!K(k)&&getComputedStyle(K(k)).getPropertyValue(`--jse-theme`).includes(`dark`)}function et(e){var t=e.path,r=e.message,i=e.severity,a=w8(K(n).escapeValue(K(M)),t);return{path:t,line:a.line,column:a.column,from:a.from,to:a.to,message:r,severity:i,actions:[]}}function tt(e,t){var n=e.line,r=e.column,a=e.position,o=e.message;return{path:[],line:n,column:r,from:a,to:a,severity:V8.error,message:o,actions:t&&!i()?[{name:`Auto repair`,apply:()=>ze()}]:void 0}}function rt(e){return{from:e.from||0,to:e.to||0,message:e.message||``,actions:e.actions,severity:e.severity}}function ot(e,t,r){var i=A8(e,f(),g()),a=!Re(e,ye),o=ye;D(`setCodeMirrorContent`,{isChanged:a,emitChange:t,forceUpdate:r}),O&&(a||r)&&(ye=e,V(M,i),sn(K(M),h(),K(ce))||O.dispatch({changes:{from:0,to:O.state.doc.length,insert:K(n).escapeValue(K(M))}}),be(),a&&t&&rn(ye,o))}function mt(e){return h7(e)?ht.fromJSON(e):void 0}function vt(){return Rt.apply(this,arguments)}function Rt(){return Rt=Bv(function*(){D(`refresh`),yield function(){return Yt.apply(this,arguments)}()}),Rt.apply(this,arguments)}function Bt(){if(O){var e=O?K(n).unescapeValue(O.state.doc.toString()):``,t=e!==K(M);if(D(`onChangeCodeMirrorValue`,{isChanged:t}),t){var r=ye;V(M,e),ye={text:K(M)},be(),rn(ye,r),P4(),an()}}}function Gt(e){return Mt.contentAttributes.of(e?{"aria-label":e}:{})}function Yt(){return(Yt=Bv(function*(){if(P4(),O){var e=$e();return D(`updateTheme`,{dark:e}),O.dispatch({effects:[j.reconfigure(Mt.theme({},{dark:e}))]}),new Promise(e=>setTimeout(e))}return Promise.resolve()})).apply(this,arguments)}function en(e){var t=Ut.of(typeof e==`number`?` `.repeat(e):e);return e===`	`?[t]:[t,GE]}YC({onMount:P6,onDestroy:F6,getWindow:()=>cx(K(oe)),hasFocus:()=>Pe&&document.hasFocus()||lx(K(oe)),onFocus:E(),onBlur:()=>{nn(),ee()()}});var tn=y(Bt,300);function nn(){tn.flush()}function rn(e,t){b()&&b()(e,t,{contentErrors:dn(),patchResult:void 0})}function an(){S()(on(K(se).selection))}function on(e){return R({type:z8.text},e.toJSON())}function sn(e,t,n){return!!e&&e.length>t&&!n}var cn=B(t5,!0),ln=B(void 0,!0);function un(){if(sn(K(M),h(),K(ce)))return[];var e=dn();return _5(e)?[rt(tt(e.parseError,e.isRepairable))]:v5(e)?e.validationErrors.map(et).map(rt):[]}function dn(){D(`validate:start`),nn();var e=fn(K(n).escapeValue(K(M)),_(),g(),v());return _5(e)?(V(cn,e.isRepairable?n5:`invalid`),V(ln,e.parseError),V(ue,[])):(V(cn,t5),V(ln,void 0),V(ue,e?.validationErrors||[])),D(`validate:end`),e}var fn=$0(qC);function pn(){K(ln)&&function(e){D(`select parse error`,e);var t=tt(e,!1);Xe(t.from==null?0:t.from,t.to==null?0:t.to),we()}(K(ln))}var mn={icon:m0,text:`Show me`,title:`Move to the parse error location`,onClick:pn};W(()=>J(m()),()=>{V(n,K8({escapeControlCharacters:!1,escapeUnicodeCharacters:m()}))}),W(()=>J(l()),()=>{ot(l(),!1,!1)}),W(()=>J(u()),()=>{(function(e){if(h7(e)){var t=mt(e);!O||!t||K(se)&&K(se).selection.eq(t)||(D(`applyExternalSelection`,t),O.dispatch({selection:t}))}})(u())}),W(()=>J(_()),()=>{(function(e){D(`updateLinter`,e),O&&O.dispatch({effects:he.reconfigure(Qe())})})(_())}),W(()=>J(f()),()=>{(function(e){O&&(D(`updateIndentation`,e),O.dispatch({effects:A.reconfigure(en(e))}))})(f())}),W(()=>J(p()),()=>{(function(e){O&&(D(`updateTabSize`,e),O.dispatch({effects:_e.reconfigure(at.tabSize.of(e))}))})(p())}),W(()=>J(i()),()=>{(function(e){O&&(D(`updateReadOnly`,e),O.dispatch({effects:[ge.reconfigure(at.readOnly.of(e))]}))})(i())}),W(()=>J(a()),()=>{(function(e){O&&(D(`updateAriaLabel`,e),O.dispatch({effects:[ve.reconfigure(Gt(e))]}))})(a())}),W(()=>(K(xe),J(m())),()=>{K(xe)!==m()&&(V(xe,m()),D(`forceUpdateText`,{escapeUnicodeCharacters:m()}),O&&O.dispatch({changes:{from:0,to:O.state.doc.length,insert:K(n).escapeValue(K(M))}}))}),W(()=>(K(cn),J(i()),D0),()=>{V(r,K(cn)!==n5||i()?[mn]:[{icon:D0,text:`Auto repair`,title:`Automatically repair JSON`,onClick:ze},mn])}),h3();var hn={focus:we,collapse:Te,expand:je,patch:Fe,handlePatch:Ie,openTransformModal:Ve,refresh:vt,flush:nn,validate:dn};Pb(!0);var gn,_n=ZE(),vn=H(_n),yn=e=>{var t=Y2(()=>(K(M),q(()=>K(M).length===0))),n=Y2(()=>!K(t)),r=Y2(()=>!K(t)),a=Y2(()=>!K(t)),o=Y2(()=>!K(t)),s=Y2(()=>!K(t)),c=Y2(()=>!K(t));(function(e,t){t2(t,!1);var n=B(void 0,!0),r=$(t,`readOnly`,9,!1),i=$(t,`onExpandAll`,9),a=$(t,`onCollapseAll`,9),o=$(t,`onFormat`,9),s=$(t,`onCompact`,9),c=$(t,`onSort`,9),l=$(t,`onTransform`,9),u=$(t,`onToggleSearch`,9),d=$(t,`onUndo`,9),f=$(t,`onRedo`,9),p=$(t,`canExpandAll`,9),m=$(t,`canCollapseAll`,9),h=$(t,`canUndo`,9),g=$(t,`canRedo`,9),_=$(t,`canFormat`,9),v=$(t,`canCompact`,9),y=$(t,`canSort`,9),b=$(t,`canTransform`,9),x=$(t,`onRenderMenu`,9),S=B(void 0,!0),C=B(void 0,!0),w={type:`button`,icon:p0,title:`Search (Ctrl+F)`,className:`jse-search`,onClick:u()},T=B(void 0,!0);W(()=>(J(i()),J(p())),()=>{V(S,{type:`button`,icon:eT,title:`Expand all`,className:`jse-expand-all`,onClick:i(),disabled:!p()})}),W(()=>(J(a()),J(m())),()=>{V(C,{type:`button`,icon:tT,title:`Collapse all`,className:`jse-collapse-all`,onClick:a(),disabled:!m()})}),W(()=>(J(r()),K(S),K(C),J(o()),J(_()),J(s()),J(v()),J(c()),J(y()),J(l()),J(b()),J(d()),J(h()),J(f()),J(g())),()=>{V(T,r()?[K(S),K(C),{type:`separator`},w,{type:`space`}]:[K(S),K(C),{type:`separator`},{type:`button`,icon:nT,title:`Format JSON: add proper indentation and new lines (Ctrl+I)`,className:`jse-format`,onClick:o(),disabled:r()||!_()},{type:`button`,icon:rT,title:`Compact JSON: remove all white spacing and new lines (Ctrl+Shift+I)`,className:`jse-compact`,onClick:s(),disabled:r()||!v()},{type:`separator`},{type:`button`,icon:I0,title:`Sort`,className:`jse-sort`,onClick:c(),disabled:r()||!y()},{type:`button`,icon:u0,title:`Transform contents (filter, sort, project)`,className:`jse-transform`,onClick:l(),disabled:r()||!b()},w,{type:`separator`},{type:`button`,icon:K0,title:`Undo (Ctrl+Z)`,className:`jse-undo`,onClick:d(),disabled:!h()},{type:`button`,icon:W0,title:`Redo (Ctrl+Shift+Z)`,className:`jse-redo`,onClick:f(),disabled:!g()},{type:`space`}])}),W(()=>(J(x()),K(T)),()=>{V(n,x()(K(T))||K(T))}),h3(),Pb(!0),hw(e,{get items(){return K(n)}}),n2()})(e,{get readOnly(){return i()},onExpandAll:Me,onCollapseAll:Ne,onFormat:F,onCompact:Le,onSort:Be,onTransform:He,onToggleSearch:Ue,onUndo:We,onRedo:Ge,get canExpandAll(){return K(n)},get canCollapseAll(){return K(r)},get canFormat(){return K(a)},get canCompact(){return K(o)},get canSort(){return K(s)},get canTransform(){return K(c)},get canUndo(){return J(d()),q(()=>d().canUndo)},get canRedo(){return J(d()),q(()=>d().canRedo)},get onRenderMenu(){return te()}})};Q(vn,e=>{o()&&e(yn)});var bn=U(vn,2),xn=e=>{var t=KE(),n=U(H(t),2),r=H(n),i=U(n,2);G(()=>sb(r,`width: ${K(pe)>0?K(fe)/K(pe)*100:0}%`)),Y(`click`,i,Ae),Z(e,t)};Q(bn,e=>{K(de)&&e(xn)});var Sn=U(bn,2),Cn=e=>{var t,n=Y2(()=>(K(M),J(h()),K(ce),q(()=>sn(K(M),h(),K(ce))))),i=YE(),a=o3(i);jb(a,e=>V(k,e),()=>K(k));var o=U(a,2),c=e=>{var t=qE(),n=o3(t),r=Y2(()=>(J(T9),J(h()),K(M),q(()=>`The JSON document is larger than ${T9(h())}, and may crash your browser when loading it in text mode. Actual size: ${T9(K(M).length)}.`)));QC(n,{get icon(){return L0},type:`error`,get message(){return K(r)},actions:[{text:`Open anyway`,title:`Open the document in text mode. This may freeze or crash your browser.`,onClick:Ke},{text:`Open in tree mode`,title:`Open the document in tree mode. Tree mode can handle large documents.`,onClick:qe},{text:`Cancel`,title:`Cancel opening this large document.`,onClick:Je}],onClose:we});var i=H(U(n,2));G(e=>S6(i,e),[()=>(J(Ex),K(M),J(Kx),q(()=>Ex(K(M)||``,Kx)))]),Z(e,t)};Q(o,e=>{K(n)&&e(c)});var l=U(o,2),u=e=>{var t=JE(),n=o3(t),i=e=>{(function(e,t){t2(t,!1);var n=$(t,`editorState`,8),r=B(),i=B(),a=B(),o=B(),s=B();W(()=>J(n()),()=>{var e;V(r,(e=n())==null||(e=e.selection)==null||(e=e.main)==null?void 0:e.head)}),W(()=>(K(r),J(n())),()=>{var e;V(i,K(r)===void 0||(e=n())==null||(e=e.doc)==null?void 0:e.lineAt(K(r)))}),W(()=>K(i),()=>{V(a,K(i)===void 0?void 0:K(i).number)}),W(()=>(K(i),K(r)),()=>{V(o,K(i)!==void 0&&K(r)!==void 0?K(r)-K(i).from+1:void 0)}),W(()=>J(n()),()=>{var e;V(s,(e=n())==null||(e=e.selection)==null||(e=e.ranges)==null?void 0:e.reduce((e,t)=>e+t.to-t.from,0))}),h3(),Pb();var c=VE(),l=H(c),u=e=>{var t=BE(),n=H(t);G(()=>S6(n,`Line: ${K(a)??``}`)),Z(e,t)};Q(l,e=>{K(a)!==void 0&&e(u)});var d=U(l,2),f=e=>{var t=BE(),n=H(t);G(()=>S6(n,`Column: ${K(o)??``}`)),Z(e,t)};Q(d,e=>{K(o)!==void 0&&e(f)});var p=U(d,2),m=e=>{var t=BE(),n=H(t);G(()=>S6(n,`Selection: ${K(s)??``} characters`)),Z(e,t)};Q(p,e=>{K(s)!==void 0&&K(s)>0&&e(m)}),Z(e,c),n2()})(e,{get editorState(){return K(se)}})};Q(n,e=>{s()&&e(i)});var a=U(n,2),o=e=>{QC(e,{type:`error`,get icon(){return L0},get message(){return K(ln),q(()=>K(ln).message)},get actions(){return K(r)},onClick:pn,onClose:we})};Q(a,e=>{K(ln)&&e(o)});var c=U(a,2),l=e=>{var t=Y2(()=>[{icon:nT,text:`Format`,title:`Format JSON: add proper indentation and new lines (Ctrl+I)`,onClick:F},{icon:M0,text:`No thanks`,title:`Close this message`,onClick:()=>V(le,!1)}]);QC(e,{type:`success`,message:`Do you want to format the JSON?`,get actions(){return K(t)},onClose:we})},u=J2(()=>(K(ln),K(le),J(L8),K(M),q(()=>!K(ln)&&K(le)&&L8(K(M)))));Q(c,e=>{K(u)&&e(l)}),aw(U(c,2),{get validationErrors(){return K(ue)},selectError:Ye}),Z(e,t)};Q(l,e=>{K(n)||e(u)}),G(()=>t=ab(a,1,`jse-contents svelte-k2b9e6`,null,t,{"jse-hidden":K(n)})),Z(e,i)},wn=e=>{Z(e,XE())};return Q(Sn,e=>{ae?e(wn,-1):e(Cn)}),jb(_n,e=>V(oe,e),()=>K(oe)),G(()=>gn=ab(_n,1,`jse-text-mode svelte-k2b9e6`,null,gn,{"no-main-menu":!o()})),Z(e,_n),kb(t,`focus`,we),kb(t,`collapse`,Te),kb(t,`expand`,je),kb(t,`patch`,Fe),kb(t,`handlePatch`,Ie),kb(t,`openTransformModal`,Ve),kb(t,`refresh`,vt),kb(t,`flush`,nn),kb(t,`validate`,dn),n2(hn)}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-inline-value.svelte-1jv89ui {
  font-family: var(--jse-font-family-mono, consolas, menlo, monaco, "Ubuntu Mono", "source-code-pro", monospace);
  font-size: var(--jse-font-size-mono, 14px);
  line-height: var(--jse-line-height, calc(1em + 4px));
  border: none;
  padding: 0 calc(0.5 * var(--jse-padding, 10px));
  background: transparent;
  color: inherit;
  cursor: inherit;
}
.jse-inline-value.jse-highlight.svelte-1jv89ui {
  background-color: var(--jse-search-match-color, #ffe665);
  outline: var(--jse-search-match-outline, none);
}
.jse-inline-value.jse-highlight.jse-active.svelte-1jv89ui {
  background-color: var(--jse-search-match-active-color, var(--jse-search-match-color, #ffe665));
  outline: var(--jse-search-match-active-outline, var(--jse-search-match-outline, 2px solid #e0be00));
}`);var $E=X(`<button type="button"> </button>`);yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-column-header.svelte-5pxwfq {
  background: none;
  border: none;
  font-family: inherit;
  font-size: inherit;
  color: inherit;
  display: flex;
  gap: var(--jse-padding, 10px);
  padding: calc(0.5 * var(--jse-padding, 10px)) var(--jse-padding, 10px) calc(0.5 * var(--jse-padding, 10px)) calc(0.5 * var(--jse-padding, 10px));
  width: 100%;
}
.jse-column-header.svelte-5pxwfq:hover {
  background: var(--jse-table-header-background-highlight, #e8e8e8);
}
.jse-column-header.svelte-5pxwfq:not(.jse-column-header.jse-readonly) {
  cursor: pointer;
}
.jse-column-header.svelte-5pxwfq span.jse-column-sort-icon:where(.svelte-5pxwfq) {
  height: 1em;
}`);var eD=X(`<span class="jse-column-sort-icon svelte-5pxwfq"><!></span>`),tD=X(`<button type="button"><span class="jse-column-name"> </span> <!></button>`);yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-table-mode-welcome.svelte-1b9gnk8 {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
  align-items: center;
  border-left: var(--jse-main-border, 1px solid #d7d7d7);
  border-right: var(--jse-main-border, 1px solid #d7d7d7);
}
.jse-table-mode-welcome.svelte-1b9gnk8:last-child {
  border-bottom: var(--jse-main-border, 1px solid #d7d7d7);
}
.jse-table-mode-welcome.svelte-1b9gnk8 .jse-space.jse-before:where(.svelte-1b9gnk8) {
  flex: 1;
}
.jse-table-mode-welcome.svelte-1b9gnk8 .jse-nested-arrays:where(.svelte-1b9gnk8) {
  display: flex;
  flex-direction: column;
  gap: var(--jse-padding, 10px);
  max-width: 400px;
  margin: 2em var(--jse-padding, 10px);
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
}
.jse-table-mode-welcome.svelte-1b9gnk8 .jse-nested-arrays:where(.svelte-1b9gnk8) .jse-nested-arrays-info:where(.svelte-1b9gnk8) {
  color: var(--jse-panel-color-readonly, #b2b2b2);
}
.jse-table-mode-welcome.svelte-1b9gnk8 .jse-nested-arrays:where(.svelte-1b9gnk8) .jse-nested-property:where(.svelte-1b9gnk8) {
  display: flex;
  align-items: center;
  gap: var(--jse-padding, 10px);
}
.jse-table-mode-welcome.svelte-1b9gnk8 .jse-nested-arrays:where(.svelte-1b9gnk8) .jse-nested-property:where(.svelte-1b9gnk8) .jse-nested-property-path:where(.svelte-1b9gnk8) {
  flex: 1;
}
.jse-table-mode-welcome.svelte-1b9gnk8 .jse-nested-arrays:where(.svelte-1b9gnk8) .jse-nested-property:where(.svelte-1b9gnk8) .jse-nested-property-path:where(.svelte-1b9gnk8) .jse-nested-property-count:where(.svelte-1b9gnk8) {
  opacity: 0.5;
  white-space: nowrap;
}
.jse-table-mode-welcome.svelte-1b9gnk8 .jse-nested-arrays:where(.svelte-1b9gnk8) button.jse-nested-array-action:where(.svelte-1b9gnk8) {
  text-align: left;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  padding: 5px;
  margin: 0;
  background: var(--jse-button-primary-background, var(--jse-theme-color, #3883fa));
  color: var(--jse-button-primary-color, #fff);
  padding: var(--jse-padding, 10px) calc(2 * var(--jse-padding, 10px));
  border-radius: 3px;
}
.jse-table-mode-welcome.svelte-1b9gnk8 .jse-nested-arrays:where(.svelte-1b9gnk8) button.jse-nested-array-action:where(.svelte-1b9gnk8):hover {
  background: var(--jse-button-primary-background-highlight, var(--jse-theme-color-highlight, #5f9dff));
}
.jse-table-mode-welcome.svelte-1b9gnk8 .jse-nested-arrays:where(.svelte-1b9gnk8) button.jse-nested-array-action:where(.svelte-1b9gnk8):disabled {
  background: var(--jse-button-primary-background-disabled, #9d9d9d);
}
.jse-table-mode-welcome.svelte-1b9gnk8 .jse-space.jse-after:where(.svelte-1b9gnk8) {
  flex: 2;
}`);var nD=X(`An empty document cannot be opened in table mode. You can go to tree mode instead, or paste
        a JSON Array using <b>Ctrl+V</b>.`,1),rD=X(`<button type="button" class="jse-nested-array-action svelte-1b9gnk8">Extract</button>`),iD=X(`<div class="jse-nested-property svelte-1b9gnk8"><div class="jse-nested-property-path svelte-1b9gnk8"> <span class="jse-nested-property-count svelte-1b9gnk8"> </span></div> <button type="button" class="jse-nested-array-action svelte-1b9gnk8"> </button> <!></div>`),aD=X(`<div class="jse-table-mode-welcome svelte-1b9gnk8" role="none"><div class="jse-space jse-before svelte-1b9gnk8"></div> <div class="jse-nested-arrays svelte-1b9gnk8"><div class="jse-nested-arrays-title"> </div> <div class="jse-nested-arrays-info svelte-1b9gnk8"><!></div> <!> <button type="button" class="jse-nested-array-action svelte-1b9gnk8">Switch to tree mode</button></div> <div class="jse-space jse-after svelte-1b9gnk8"></div></div>`);function oD(e,t){t2(t,!0);var n=J2(()=>t.json?function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:2,n=[];return function e(r,i){kn(r)&&i.length<t&&Object.keys(r).forEach(t=>{e(r[t],i.concat(t))}),On(r)&&n.push(i)}(e,[]),n}(t.json).slice(0,99).filter(e=>e.length>0):[]),r=J2(()=>!tf(K(n))),i=J2(()=>t.json===void 0&&(t.text===``||t.text===void 0)),a=J2(()=>K(r)?`Object with nested arrays`:K(i)?`An empty document`:kn(t.json)?`An object`:On(t.json)?`An empty array`:`A ${r8(t.json,t.parser)}`),o=aD(),s=H(U(H(o),2)),c=H(s),l=U(s,2),u=H(l),d=e=>{Z(e,g6(`An object cannot be opened in table mode. You can open a nested array instead, or open the
        document in tree mode.`))},f=e=>{Z(e,nD())},p=e=>{var t=g6();G(()=>S6(t,`${K(a)??``} cannot be opened in table mode. You can open the document in tree mode instead.`)),Z(e,t)};Q(u,e=>{K(r)?e(d):K(i)&&!t.readOnly?e(f,1):e(p,-1)});var m=U(l,2);W6(m,17,()=>K(n),H6,(e,n)=>{var r=J2(()=>function(e){return I(t.json,e).length}(K(n))),i=iD(),a=H(i),o=H(a),s=H(U(o)),c=U(a,2),l=H(c),u=U(c,2),d=e=>{var r=rD();l6(`click`,r,()=>t.extractPath(K(n))),Z(e,r)};Q(u,e=>{t.readOnly||e(d)}),G(e=>{S6(o,`"${e??``}" `),S6(s,`(${K(r)??``} ${K(r)===1?`item`:`items`})`),S6(l,t.readOnly?`View`:`Edit`)},[()=>I9(K(n))]),l6(`click`,c,()=>t.openJSONEditorModal(K(n))),Z(e,i)});var h=U(m,2);G(()=>S6(c,K(a))),l6(`click`,o,()=>t.onClick()),l6(`click`,h,()=>t.onChangeMode(R8.tree)),Z(e,o),n2()}u6([`click`]),yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-column-header.svelte-1wgrwv3 {
  background: none;
  border: none;
  font-family: inherit;
  font-size: inherit;
  color: inherit;
  display: flex;
  gap: var(--jse-padding, 10px);
  padding: calc(0.5 * var(--jse-padding, 10px)) var(--jse-padding, 10px) calc(0.5 * var(--jse-padding, 10px)) calc(0.5 * var(--jse-padding, 10px));
  width: 100%;
}
.jse-column-header.svelte-1wgrwv3:hover {
  background: var(--jse-table-header-background-highlight, #e8e8e8);
}
.jse-column-header.svelte-1wgrwv3:not(.jse-column-header.jse-readonly) {
  cursor: pointer;
}`);var sD=X(`<button type="button"><!></button>`);yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-table-mode.svelte-1p86y3c {
  flex: 1;
  display: flex;
  flex-direction: column;
  position: relative;
  background: var(--jse-background-color, #fff);
  min-width: 0;
  min-height: 0;
  font-family: var(--jse-font-family-mono, consolas, menlo, monaco, "Ubuntu Mono", "source-code-pro", monospace);
  font-size: var(--jse-font-size-mono, 14px);
  color: var(--jse-text-color, #4d4d4d);
  line-height: var(--jse-line-height, calc(1em + 4px));
}
.jse-table-mode.no-main-menu.svelte-1p86y3c {
  border-top: var(--jse-main-border, 1px solid #d7d7d7);
}
.jse-table-mode.svelte-1p86y3c .jse-search-box-container:where(.svelte-1p86y3c) {
  position: relative;
  height: 0;
  top: calc(var(--jse-line-height, calc(1em + 4px)) + 2 * var(--jse-padding, 10px));
  margin-right: calc(var(--jse-padding, 10px) + 20px);
  margin-left: var(--jse-padding, 10px);
  text-align: right;
  z-index: 3;
}
.jse-table-mode.svelte-1p86y3c .jse-hidden-input-label:where(.svelte-1p86y3c) {
  position: fixed;
  right: 0;
  top: 0;
  width: 0;
  height: 0;
}
.jse-table-mode.svelte-1p86y3c .jse-hidden-input-label:where(.svelte-1p86y3c) .jse-hidden-input:where(.svelte-1p86y3c) {
  width: 0;
  height: 0;
  padding: 0;
  border: 0;
  outline: none;
}
.jse-table-mode.svelte-1p86y3c .jse-contents:where(.svelte-1p86y3c) {
  flex: 1;
  align-items: flex-start;
  flex-direction: column;
  display: flex;
  overflow: auto;
  overflow-anchor: none;
  scrollbar-gutter: stable;
  border-left: var(--jse-main-border, 1px solid #d7d7d7);
  border-right: var(--jse-main-border, 1px solid #d7d7d7);
}
.jse-table-mode.svelte-1p86y3c .jse-contents:where(.svelte-1p86y3c):last-child {
  border-bottom: var(--jse-main-border, 1px solid #d7d7d7);
}
.jse-table-mode.svelte-1p86y3c .jse-contents:where(.svelte-1p86y3c) table.jse-table-main:where(.svelte-1p86y3c) {
  border-collapse: collapse;
  border-spacing: 0;
}
.jse-table-mode.svelte-1p86y3c .jse-contents:where(.svelte-1p86y3c) table.jse-table-main:where(.svelte-1p86y3c) .jse-table-invisible-start-section:where(.svelte-1p86y3c) td:where(.svelte-1p86y3c),
.jse-table-mode.svelte-1p86y3c .jse-contents:where(.svelte-1p86y3c) table.jse-table-main:where(.svelte-1p86y3c) .jse-table-invisible-end-section:where(.svelte-1p86y3c) td:where(.svelte-1p86y3c) {
  margin: 0;
  padding: 0;
}
.jse-table-mode.svelte-1p86y3c .jse-contents:where(.svelte-1p86y3c) table.jse-table-main:where(.svelte-1p86y3c) .jse-search-box-background:where(.svelte-1p86y3c) {
  background: var(--jse-table-header-background, #f5f5f5);
}
.jse-table-mode.svelte-1p86y3c .jse-contents:where(.svelte-1p86y3c) table.jse-table-main:where(.svelte-1p86y3c) .jse-table-invisible-end-section:where(.svelte-1p86y3c) td:where(.svelte-1p86y3c) {
  padding-bottom: var(--jse-padding, 10px);
}
.jse-table-mode.svelte-1p86y3c .jse-contents:where(.svelte-1p86y3c) table.jse-table-main:where(.svelte-1p86y3c) .jse-table-row:where(.svelte-1p86y3c):hover {
  background-color: var(--jse-table-row-odd-background, rgba(0, 0, 0, 0.05));
}
.jse-table-mode.svelte-1p86y3c .jse-contents:where(.svelte-1p86y3c) table.jse-table-main:where(.svelte-1p86y3c) .jse-table-row:where(.svelte-1p86y3c) .jse-table-cell:where(.svelte-1p86y3c) {
  padding: 0 var(--jse-padding, 10px) 0 0;
  vertical-align: top;
  white-space: nowrap;
  height: var(--jse-line-height, calc(1em + 4px));
}
.jse-table-mode.svelte-1p86y3c .jse-contents:where(.svelte-1p86y3c) table.jse-table-main:where(.svelte-1p86y3c) .jse-table-row:where(.svelte-1p86y3c) .jse-table-cell.jse-table-cell-header:where(.svelte-1p86y3c), .jse-table-mode.svelte-1p86y3c .jse-contents:where(.svelte-1p86y3c) table.jse-table-main:where(.svelte-1p86y3c) .jse-table-row:where(.svelte-1p86y3c) .jse-table-cell.jse-table-cell-gutter:where(.svelte-1p86y3c) {
  font-weight: normal;
  text-align: left;
  color: var(--jse-text-readonly, #8d8d8d);
  background: var(--jse-table-header-background, #f5f5f5);
}
.jse-table-mode.svelte-1p86y3c .jse-contents:where(.svelte-1p86y3c) table.jse-table-main:where(.svelte-1p86y3c) .jse-table-row:where(.svelte-1p86y3c) .jse-table-cell.jse-table-cell-header:where(.svelte-1p86y3c) {
  padding: 0;
  position: sticky;
  top: 0;
}
.jse-table-mode.svelte-1p86y3c .jse-contents:where(.svelte-1p86y3c) table.jse-table-main:where(.svelte-1p86y3c) .jse-table-row:where(.svelte-1p86y3c) .jse-table-cell.jse-table-cell-header:where(.svelte-1p86y3c) .jse-table-root-error:where(.svelte-1p86y3c) {
  padding: calc(0.5 * var(--jse-padding, 10px)) var(--jse-padding, 10px) calc(0.5 * var(--jse-padding, 10px)) calc(0.5 * var(--jse-padding, 10px));
}
.jse-table-mode.svelte-1p86y3c .jse-contents:where(.svelte-1p86y3c) table.jse-table-main:where(.svelte-1p86y3c) .jse-table-row:where(.svelte-1p86y3c) .jse-table-cell.jse-table-cell-gutter:where(.svelte-1p86y3c) {
  padding: 0 var(--jse-padding, 10px) 0 calc(0.5 * var(--jse-padding, 10px));
}
.jse-table-mode.svelte-1p86y3c .jse-contents:where(.svelte-1p86y3c) table.jse-table-main:where(.svelte-1p86y3c) .jse-table-row:where(.svelte-1p86y3c) .jse-table-cell:where(.svelte-1p86y3c) .jse-value-outer:where(.svelte-1p86y3c) {
  display: inline-block;
  cursor: var(--jse-contents-cursor, pointer);
}
.jse-table-mode.svelte-1p86y3c .jse-contents:where(.svelte-1p86y3c) table.jse-table-main:where(.svelte-1p86y3c) .jse-table-row:where(.svelte-1p86y3c) .jse-table-cell:where(.svelte-1p86y3c) .jse-value-outer:where(.svelte-1p86y3c):hover {
  background: var(--jse-hover-background-color, rgba(0, 0, 0, 0.06));
}
.jse-table-mode.svelte-1p86y3c .jse-contents:where(.svelte-1p86y3c) table.jse-table-main:where(.svelte-1p86y3c) .jse-table-row:where(.svelte-1p86y3c) .jse-table-cell:where(.svelte-1p86y3c) .jse-value-outer.jse-selected-value:where(.svelte-1p86y3c) {
  background: var(--jse-selection-background-color, #d3d3d3);
}
.jse-table-mode.svelte-1p86y3c .jse-contents:where(.svelte-1p86y3c) table.jse-table-main:where(.svelte-1p86y3c) .jse-table-row:where(.svelte-1p86y3c) .jse-table-cell:where(.svelte-1p86y3c) .jse-context-menu-anchor:where(.svelte-1p86y3c) {
  display: inline-flex;
  position: relative;
  vertical-align: top;
}
.jse-table-mode.svelte-1p86y3c .jse-contents.jse-contents-loading:where(.svelte-1p86y3c) {
  align-items: unset;
}
.jse-table-mode.svelte-1p86y3c .jse-contents.jse-contents-loading:where(.svelte-1p86y3c) .jse-loading-space:where(.svelte-1p86y3c) {
  flex: 1;
}
.jse-table-mode.svelte-1p86y3c .jse-contents.jse-contents-loading:where(.svelte-1p86y3c) .jse-loading:where(.svelte-1p86y3c) {
  flex: 2;
  text-align: center;
  color: var(--jse-panel-color-readonly, #b2b2b2);
  box-sizing: border-box;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
}`);var cD=X(`<div class="jse-table-root-error svelte-1p86y3c"><!></div>`),lD=X(`<th class="jse-table-cell jse-table-cell-header svelte-1p86y3c"><!></th>`),uD=X(`<th class="jse-table-cell jse-table-cell-gutter svelte-1p86y3c"> <!></th>`),dD=X(`<div class="jse-context-menu-anchor svelte-1p86y3c"><!></div>`),fD=X(`<td class="jse-table-cell svelte-1p86y3c"><div><!><!></div> <!></td>`),pD=X(`<td class="jse-table-cell svelte-1p86y3c"></td>`),mD=X(`<tr class="jse-table-row svelte-1p86y3c"><!><!><!></tr>`),hD=X(`<div class="jse-search-box-container svelte-1p86y3c"><!></div> <div class="jse-contents svelte-1p86y3c"><table class="jse-table-main svelte-1p86y3c"><tbody><tr class="jse-table-row jse-table-row-header svelte-1p86y3c"><th class="jse-table-cell jse-table-cell-header svelte-1p86y3c"><!></th><!><!></tr><tr><td class="svelte-1p86y3c"></td></tr><!><tr class="jse-table-invisible-end-section svelte-1p86y3c"><td class="svelte-1p86y3c"></td></tr></tbody></table></div> <!> <!> <!> <!>`,1),gD=X(`<!> <!>`,1),_D=X(`<label class="jse-hidden-input-label svelte-1p86y3c"><input type="text" tabindex="-1" aria-hidden="true" class="jse-hidden-input svelte-1p86y3c"/></label> <!>`,1),vD=X(`<div class="jse-contents jse-contents-loading svelte-1p86y3c"><div class="jse-loading-space svelte-1p86y3c"></div> <div class="jse-loading svelte-1p86y3c">loading...</div></div>`),yD=X(`<div role="table"><!> <!></div> <!> <!>`,1);function bD(e,t){t2(t,!1);var n=B(void 0,!0),r=B(void 0,!0),i=B(void 0,!0),a=Hb(`jsoneditor:TableMode`),o=e2(`absolute-popup`),s=o.openAbsolutePopup,c=o.closeAbsolutePopup,l=VC(),u=b_(),d=b_(),f=typeof window>`u`;a(`isSSR:`,f);var p=$(t,`readOnly`,9),m=$(t,`ariaLabel`,9,void 0),h=$(t,`externalContent`,9),g=$(t,`externalSelection`,9),_=$(t,`history`,9),v=$(t,`truncateTextSize`,9),y=$(t,`mainMenuBar`,9),b=$(t,`escapeControlCharacters`,9),x=$(t,`escapeUnicodeCharacters`,9),S=$(t,`flattenColumns`,9),C=$(t,`parser`,9),w=$(t,`parseMemoizeOne`,9),T=$(t,`validator`,9),E=$(t,`validationParser`,9),ee=$(t,`indentation`,9),te=$(t,`onChange`,9),ne=$(t,`onChangeMode`,9),re=$(t,`onSelect`,9),D=$(t,`onUndo`,9),ie=$(t,`onRedo`,9),ae=$(t,`onRenderValue`,9),O=$(t,`onRenderMenu`,9),k=$(t,`onRenderContextMenu`,9),oe=$(t,`onFocus`,9),se=$(t,`onBlur`,9),ce=$(t,`onSortModal`,9),le=$(t,`onTransformModal`,9),ue=$(t,`onJSONEditorModal`,9),de=B(void 0,!0),fe=B(void 0,!0),pe=B(void 0,!0),me=B(void 0,!0),he=B(void 0,!0);YC({onMount:P6,onDestroy:F6,getWindow:()=>cx(K(fe)),hasFocus:()=>De&&document.hasFocus()||lx(K(fe)),onFocus:()=>{Oe=!0,oe()&&oe()()},onBlur:()=>{Oe=!1,se()&&se()()}});var ge,A=B(void 0,!0),_e=B(void 0,!0),j=B(void 0,!0),ve=B(void 0,!0),ye=B(void 0,!0),M=B(void 0,!0),N=B(!1,!0),P=B(!1,!0);function be(e){V(M,(ge=e)?x9(K(A),ge.items):void 0)}function xe(e){return Se.apply(this,arguments)}function Se(){return(Se=Bv(function*(e){V(F,void 0),yield rt(e)})).apply(this,arguments)}function Ce(){V(N,!1),V(P,!1),$e()}var we=B(1e4,!0),Te=B([],!0),Ee=B(void 0,!0),De=!1,Oe=!1,ke=B(!1,!0),Ae=B({},!0),je=B(600,!0),Me=B(0,!0),Ne=18;function Pe(e){V(F,e)}function Fe(e){K(F)&&e!==void 0&&(Jn(e,K7(K(F)))&&Jn(e,G7(K(F)))||(a(`clearing selection: path does not exist anymore`,K(F)),V(F,void 0)))}var Ie=B(K(A)===void 0?void 0:A5({json:K(A)}),!0),F=B(m7(g())?g():void 0,!0),Le=B(void 0,!0),ze=B(!1,!0);function Be(e){if(!p()){a(`onSortByHeader`,e);var t=e.sortDirection===U8.desc?-1:1;Je(sT(K(A),[],e.path,t),(t,n)=>({state:n,sortedColumn:e}))}}P6(()=>{K(F)&&at(G7(K(F)))});var Ve=B(void 0,!0);function He(e){if(e.json!==void 0||e.text!==void 0){var t=K(A)!==void 0&&e.json!==void 0;_().add({type:`tree`,undo:{patch:t?[{op:`replace`,path:``,value:e.json}]:void 0,json:e.json,text:e.text,documentState:e.documentState,textIsRepaired:e.textIsRepaired,selection:O7(e.selection),sortedColumn:e.sortedColumn},redo:{patch:t?[{op:`replace`,path:``,value:K(A)}]:void 0,json:K(A),text:K(_e),documentState:K(Ie),textIsRepaired:K(ze),selection:O7(K(F)),sortedColumn:K(Le)}})}}var Ue=B([],!0),We=$0(KC);function Ge(e,t,n,r){HC(()=>{var i;try{i=We(e,t,n,r)}catch(e){i=[{path:[],message:`Failed to validate: `+e.message,severity:V8.warning}]}Re(i,K(Ue))||(a(`validationErrors changed:`,i),V(Ue,i))},e=>a(`validationErrors updated in ${e} ms`))}function Ke(){return a(`validate`),K(j)?{parseError:K(j),isRepairable:!1}:(Ge(K(A),T(),C(),E()),tf(K(Ue))?void 0:{validationErrors:K(Ue)})}function qe(e,t){if(a(`patch`,e,t),K(A)===void 0)throw Error(`Cannot apply patch: no JSON`);var n=K(A),r={json:void 0,text:K(_e),documentState:K(Ie),selection:O7(K(F)),sortedColumn:K(Le),textIsRepaired:K(ze)},i=c9(K(A),e),o=H5(K(A),K(Ie),e),s=RT(K(Le),e,K(Te)),c=typeof t==`function`?t(o.json,o.documentState,K(F)):void 0;return V(A,c?.json===void 0?o.json:c.json),V(Ie,c?.state===void 0?o.documentState:c.state),V(F,c?.selection===void 0?K(F):c.selection),V(Le,c?.sortedColumn===void 0?s:c.sortedColumn),V(_e,void 0),V(ze,!1),V(ve,void 0),V(ye,void 0),V(j,void 0),_().add({type:`tree`,undo:R({patch:i},r),redo:{patch:e,json:void 0,text:void 0,documentState:K(Ie),selection:O7(K(F)),sortedColumn:K(Le),textIsRepaired:K(ze)}}),{json:K(A),previousJson:n,undo:i,redo:e}}function Je(e,t){a(`handlePatch`,e,t);var n={json:K(A),text:K(_e)},r=qe(e,t);return Ye(n,r),r}function Ye(e,t){if((e.json!==void 0||e?.text!==void 0)&&te()){if(K(_e)!==void 0){var n={text:K(_e),json:void 0};te()(n,e,{contentErrors:Ke(),patchResult:t})}else if(K(A)!==void 0){var r={text:void 0,json:K(A)};te()(r,e,{contentErrors:Ke(),patchResult:t})}}}function Xe(e){a(`pasted json as text`,e),V(ve,e)}function Ze(e){a(`pasted multiline text`,{pastedText:e}),V(ye,e)}function Qe(e){var t=parseInt(e[0],10),n=[String(t+1),...e.slice(1)];return Jn(K(A),n)?j7(n):j7(e)}function $e(){a(`focus`),K(me)&&(K(me).focus({preventScroll:!0}),K(me).select())}function et(e){V(Me,e.target.scrollTop)}function tt(){K(F)||V(F,function(){if(On(K(A))&&!tf(K(A))&&!tf(K(Te)))return j7([`0`,...K(Te)[0]])}())}function nt(){if(K(ze)&&K(A)!==void 0){var e={json:K(A),text:K(_e)},t={json:K(A),documentState:K(Ie),selection:K(F),sortedColumn:K(Le),text:K(_e),textIsRepaired:K(ze)};V(_e,void 0),V(ze,!1),Fe(K(A)),He(t),Ye(e,void 0)}return{json:K(A),text:K(_e)}}function rt(e){var t=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).scrollToWhenVisible,n=t===void 0||t,r=K(N)?a5:0,i=MT(e,K(Te),Ae,Ne),o=i-K(Me)+r+Ne,s=ot(e);if(a(`scrollTo`,{path:e,top:i,scrollTop:K(Me),elem:s}),!K(pe))return Promise.resolve();var c=K(pe).getBoundingClientRect();if(s&&!n){var u=s.getBoundingClientRect();if(u.bottom>c.top&&u.top<c.bottom)return Promise.resolve()}var d=-Math.max(r+2*Ne,c.height/4);return new Promise(s?t=>{l(s,{container:K(pe),offset:d,duration:300,callback:()=>{it(e),t()}})}:t=>{l(o,{container:K(pe),offset:d,duration:300,callback:()=>{P4(),it(e),t()}})})}function it(e){var t=ot(e);if(t&&K(pe)){var n=K(pe).getBoundingClientRect(),r=t.getBoundingClientRect();if(r.right>n.right){var i=r.right-n.right;Y4(pe,K(pe).scrollLeft+=i)}if(r.left<n.left){var a=n.left-r.left;Y4(pe,K(pe).scrollLeft-=a)}}}function at(e){(function(e){if(K(pe)){var t=NT(e,K(Te)).rowIndex,n=MT(e,K(Te),Ae,Ne),r=n+(Ae[t]||Ne),i=Ne,a=K(pe).getBoundingClientRect(),o=K(Me),s=K(Me)+a.height-i;if(r>s){var c=r-s;Y4(pe,K(pe).scrollTop+=c)}if(n<o){var l=o-n;Y4(pe,K(pe).scrollTop-=l)}}})(e),it(e)}function ot(e){var t=K(Te).find(t=>D7(e.slice(1),t)),n=t?e.slice(0,1).concat(t):e;return K(pe)?.querySelector(`td[data-path="${fx(n)}"]`)??void 0}function st(e){var t=e.anchor,n=e.left,r=e.top,i=e.width,a=e.height,o=e.offsetTop,l=e.offsetLeft,u=e.showTip,d=function(e){var t=e.json,n=e.documentState,r=e.selection,i=e.readOnly,a=e.onEditValue,o=e.onEditRow,s=e.onToggleEnforceString,c=e.onCut,l=e.onCopy,u=e.onPaste,d=e.onRemove,f=e.onDuplicateRow,p=e.onInsertBeforeRow,m=e.onInsertAfterRow,h=e.onRemoveRow,g=t!==void 0,_=!!r,v=t!==void 0&&r?I(t,G7(r)):void 0,y=g&&(f7(r)||u7(r)||d7(r)),b=!i&&g&&r!==void 0&&T7(r),x=b&&!Zb(v),S=!i&&y,C=r!==void 0&&Z5(t,n,G7(r));return[{type:`separator`},{type:`row`,items:[{type:`column`,items:[{type:`label`,text:`Table cell:`},{type:`dropdown-button`,main:{type:`button`,onClick:()=>a(),icon:N0,text:`Edit`,title:`Edit the value (Double-click on the value)`,disabled:!b},width:`11em`,items:[{type:`button`,icon:N0,text:`Edit`,title:`Edit the value (Double-click on the value)`,onClick:()=>a(),disabled:!b},{type:`button`,icon:C?x0:q0,text:`Enforce string`,title:`Enforce keeping the value as string when it contains a numeric value`,onClick:()=>s(),disabled:!x}]},{type:`dropdown-button`,main:{type:`button`,onClick:()=>c(!0),icon:R0,text:`Cut`,title:`Cut selected contents, formatted with indentation (Ctrl+X)`,disabled:!S},width:`10em`,items:[{type:`button`,icon:R0,text:`Cut formatted`,title:`Cut selected contents, formatted with indentation (Ctrl+X)`,onClick:()=>c(!0),disabled:i||!y},{type:`button`,icon:R0,text:`Cut compacted`,title:`Cut selected contents, without indentation (Ctrl+Shift+X)`,onClick:()=>c(!1),disabled:i||!y}]},{type:`dropdown-button`,main:{type:`button`,onClick:()=>l(!0),icon:U0,text:`Copy`,title:`Copy selected contents, formatted with indentation (Ctrl+C)`,disabled:!y},width:`12em`,items:[{type:`button`,icon:U0,text:`Copy formatted`,title:`Copy selected contents, formatted with indentation (Ctrl+C)`,onClick:()=>l(!1),disabled:!y},{type:`button`,icon:U0,text:`Copy compacted`,title:`Copy selected contents, without indentation (Ctrl+Shift+C)`,onClick:()=>l(!1),disabled:!y}]},{type:`button`,onClick:()=>u(),icon:c0,text:`Paste`,title:`Paste clipboard contents (Ctrl+V)`,disabled:i||!_},{type:`button`,onClick:()=>d(),icon:O0,text:`Remove`,title:`Remove selected contents (Delete)`,disabled:i||!y}]},{type:`column`,items:[{type:`label`,text:`Table row:`},{type:`button`,onClick:()=>o(),icon:N0,text:`Edit row`,title:`Edit the current row`,disabled:i||!_||!g},{type:`button`,onClick:()=>f(),icon:b0,text:`Duplicate row`,title:`Duplicate the current row (Ctrl+D)`,disabled:i||!_||!g},{type:`button`,onClick:()=>p(),icon:H0,text:`Insert before`,title:`Insert a row before the current row`,disabled:i||!_||!g},{type:`button`,onClick:()=>m(),icon:H0,text:`Insert after`,title:`Insert a row after the current row`,disabled:i||!_||!g},{type:`button`,onClick:()=>h(),icon:O0,text:`Remove row`,title:`Remove current row`,disabled:i||!_||!g}]}]}]}({json:K(A),documentState:K(Ie),selection:K(F),readOnly:p(),onEditValue:ut,onEditRow:dt,onToggleEnforceString:ft,onCut:St,onCopy:wt,onPaste:ht,onRemove:Et,onDuplicateRow:Ot,onInsertBeforeRow:kt,onInsertAfterRow:At,onRemoveRow:jt}),f=k()(d)??d;if(!1!==f){var m={left:n,top:r,offsetTop:o,offsetLeft:l,width:i,height:a,anchor:t,closeOnOuterClick:!0,onClose:()=>{De=!1,$e()}};De=!0;var h=s(uE,{tip:u?`Tip: you can open this context menu via right-click or with Ctrl+Q`:void 0,items:f,onRequestClose(){c(h),$e()}},m)}}function ct(e){if(!L7(K(F))){if(e&&(e.stopPropagation(),e.preventDefault()),e&&e.type===`contextmenu`&&e.target!==K(me))st({left:e.clientX,top:e.clientY,width:i5,height:r5,showTip:!1});else{var t=K(pe)?.querySelector(`.jse-table-cell.jse-selected-value`);if(t)st({anchor:t,offsetTop:2,width:i5,height:r5,showTip:!1});else{var n=K(pe)?.getBoundingClientRect();n&&st({top:n.top+2,left:n.left+2,width:i5,height:r5,showTip:!1})}}}}function lt(e){st({anchor:ux(e.target,`BUTTON`),offsetTop:0,width:i5,height:r5,showTip:!0})}function ut(){if(!p()&&K(F)){var e=G7(K(F));Zb(I(K(A),e))?zt(e):V(F,j7(e))}}function dt(){!p()&&K(F)&&zt(G7(K(F)).slice(0,1))}function ft(){if(!p()&&d7(K(F))){var e=K(F).path,t=Xn(e),n=I(K(A),e),r=!Z5(K(A),K(Ie),e),i=r?String(n):o8(String(n),C());a(`handleToggleEnforceString`,{enforceString:r,value:n,updatedValue:i}),Je([{op:`replace`,path:t,value:i}],(t,n)=>({state:K5(K(A),n,e,{type:`value`,enforceString:r})}))}}function pt(){return mt.apply(this,arguments)}function mt(){return(mt=Bv(function*(){a(`apply pasted json`,K(ve)),K(ve)&&((0,K(ve).onPasteAsJson)(),setTimeout($e))})).apply(this,arguments)}function ht(){return gt.apply(this,arguments)}function gt(){return(gt=Bv(function*(){try{Pt(yield navigator.clipboard.readText())}catch(e){console.error(e),V(ke,!0)}})).apply(this,arguments)}function _t(){return vt.apply(this,arguments)}function vt(){return(vt=Bv(function*(){a(`apply pasted multiline text`,K(ye)),K(ye)&&(Pt(JSON.stringify(K(ye))),setTimeout($e))})).apply(this,arguments)}function yt(){a(`clear pasted json`),V(ve,void 0),$e()}function bt(){a(`clear pasted multiline text`),V(ye,void 0),$e()}function xt(){ne()(R8.text)}function St(e){return Ct.apply(this,arguments)}function Ct(){return(Ct=Bv(function*(e){yield BT({json:K(A),selection:K(F),indentation:e?ee():void 0,readOnly:p(),parser:C(),onPatch:Je})})).apply(this,arguments)}function wt(){return Tt.apply(this,arguments)}function Tt(){return Tt=Bv(function*(){var e=!(arguments.length>0&&arguments[0]!==void 0)||arguments[0];K(A)!==void 0&&(yield HT({json:K(A),selection:K(F),indentation:e?ee():void 0,parser:C()}))}),Tt.apply(this,arguments)}function Et(){GT({json:K(A),text:K(_e),selection:K(F),keepSelection:!0,readOnly:p(),onChange:te(),onPatch:Je})}function Dt(e){p()||(a(`extract`,{path:e}),Je(n9(K(A),j7(e))))}function Ot(){(function(e){var t=e.json,n=e.selection,r=e.columns,i=e.readOnly,a=e.onPatch;if(!i&&t!==void 0&&n&&R7(n)){var o=NT(G7(n),r),s=o.rowIndex,c=o.columnIndex;zT(`duplicate row`,{rowIndex:s}),a(t9(t,[[String(s)]]),(e,n)=>({state:n,selection:j7(PT({rowIndex:s<t.length?s+1:s,columnIndex:c},r))}))}})({json:K(A),selection:K(F),columns:K(Te),readOnly:p(),onPatch:Je})}function kt(){(function(e){var t=e.json,n=e.selection,r=e.columns,i=e.readOnly,a=e.onPatch;if(!i&&t!==void 0&&n&&R7(n)){var o=NT(G7(n),r).rowIndex;zT(`insert before row`,{rowIndex:o}),a(Q7(t,[String(o)],[{key:``,value:kn(t[0])?{}:``}]))}})({json:K(A),selection:K(F),columns:K(Te),readOnly:p(),onPatch:Je})}function At(){(function(e){var t=e.json,n=e.selection,r=e.columns,i=e.readOnly,a=e.onPatch;if(!i&&t!==void 0&&n&&R7(n)){var o=NT(G7(n),r),s=o.rowIndex,c=o.columnIndex;zT(`insert after row`,{rowIndex:s});var l=s+1,u=[String(l)],d=[{key:``,value:kn(t[0])?{}:``}];a(l<t.length?Q7(t,u,d):$7(t,[],d),(e,t)=>({state:t,selection:j7(PT({rowIndex:l,columnIndex:c},r))}))}})({json:K(A),selection:K(F),columns:K(Te),readOnly:p(),onPatch:Je})}function jt(){(function(e){var t=e.json,n=e.selection,r=e.columns,i=e.readOnly,a=e.onPatch;if(!i&&t!==void 0&&n&&R7(n)){var o=NT(G7(n),r),s=o.rowIndex,c=o.columnIndex;zT(`remove row`,{rowIndex:s}),a(i9([[String(s)]]),(e,t)=>{var n=s<e.length?s:s>0?s-1:void 0,i=n===void 0?void 0:j7(PT({rowIndex:n,columnIndex:c},r));return zT(`remove row new selection`,{rowIndex:s,newRowIndex:n,newSelection:i}),{state:t,selection:i}})}})({json:K(A),selection:K(F),columns:K(Te),readOnly:p(),onPatch:Je})}function Mt(){return(Mt=Bv(function*(e){yield qT({char:e,selectInside:!1,json:K(A),selection:K(F),readOnly:p(),parser:C(),onPatch:Je,onReplaceJson:Ft,onSelect:Pe})})).apply(this,arguments)}function Nt(e){e.preventDefault(),Pt(e.clipboardData?.getData(`text/plain`))}function Pt(e){e!==void 0&&WT({clipboardText:e,json:K(A),selection:K(F),readOnly:p(),parser:C(),onPatch:Je,onChangeText:It,onPasteMultilineText:Ze,openRepairModal:Bt})}function Ft(e,t){var n={json:K(A),text:K(_e)},r={json:K(A),documentState:K(Ie),selection:K(F),sortedColumn:K(Le),text:K(_e),textIsRepaired:K(ze)},i=F5(e,K(Ie)),a=typeof t==`function`?t(e,i,K(F)):void 0;V(A,a?.json===void 0?e:a.json),V(Ie,a?.state===void 0?i:a.state),V(F,a?.selection===void 0?K(F):a.selection),V(Le,void 0),V(_e,void 0),V(ze,!1),V(j,void 0),Fe(K(A)),He(r),Ye(n,void 0)}function It(e,t){a(`handleChangeText`);var n={json:K(A),text:K(_e)},r={json:K(A),documentState:K(Ie),selection:K(F),sortedColumn:K(Le),text:K(_e),textIsRepaired:K(ze)};try{V(A,w()(e)),V(Ie,F5(K(A),K(Ie))),V(_e,void 0),V(ze,!1),V(j,void 0)}catch(t){try{V(A,w()(li(e))),V(Ie,F5(K(A),K(Ie))),V(_e,e),V(ze,!0),V(j,void 0)}catch{V(A,void 0),V(Ie,void 0),V(_e,e),V(ze,!1),V(j,K(_e)===``?void 0:C8(K(_e),t.message||String(t)))}}if(typeof t==`function`){var i=t(K(A),K(Ie),K(F));V(A,i?.json===void 0?K(A):i.json),V(Ie,i?.state===void 0?K(Ie):i.state),V(F,i?.selection===void 0?K(F):i.selection)}Fe(K(A)),He(r),Ye(n,void 0)}function Lt(e){a(`select validation error`,e),V(F,j7(e.path)),rt(e.path)}function Rt(e){if(K(A)!==void 0){var t=e.id,n=e.onTransform,r=e.onClose,i=e.rootPath||[];De=!0,le()({id:t||d,json:K(A),rootPath:i||[],onTransform:e=>{n?n({operations:e,json:K(A),transformedJson:$n(K(A),e)}):(a(`onTransform`,i,e),Je(e))},onClose:()=>{De=!1,setTimeout($e),r&&r()}})}}function zt(e){a(`openJSONEditorModal`,{path:e}),De=!0,ue()({content:{json:I(K(A),e)},path:e,onPatch:Je,onClose:()=>{De=!1,setTimeout($e)}})}function Bt(e,t){V(he,{text:e,onParse:e=>b8(e,e=>v8(e,C())),onRepair:x8,onApply:t,onClose:$e})}function Vt(){(function(e){p()||K(A)===void 0||(De=!0,ce()({id:u,json:K(A),rootPath:e,onSort:t=>{var n=t.operations,r=t.itemPath,i=t.direction;a(`onSort`,n,e,r,i),Je(n,(e,t)=>({state:t,sortedColumn:{path:r,sortDirection:i===-1?U8.desc:U8.asc}}))},onClose:()=>{De=!1,setTimeout($e)}}))})([])}function Ht(){Rt({rootPath:[]})}function Ut(e){a(`openFind`,{findAndReplace:e}),V(N,!1),V(P,!1),P4(),V(N,!0),V(P,e)}function Wt(){if(!p()&&_().canUndo){var e=_().undo();if(D5(e)){var t={json:K(A),text:K(_e)};V(A,e.undo.patch?$n(K(A),e.undo.patch):e.undo.json),V(Ie,e.undo.documentState),V(F,e.undo.selection),V(Le,e.undo.sortedColumn),V(_e,e.undo.text),V(ze,e.undo.textIsRepaired),V(j,void 0),a(`undo`,{item:e,json:K(A)}),Ye(t,e.undo.patch&&e.redo.patch?{json:K(A),previousJson:t.json,redo:e.undo.patch,undo:e.redo.patch}:void 0),$e(),K(F)&&rt(G7(K(F)),{scrollToWhenVisible:!1})}else D()(e)}}function Gt(){if(!p()&&_().canRedo){var e=_().redo();if(D5(e)){var t={json:K(A),text:K(_e)};V(A,e.redo.patch?$n(K(A),e.redo.patch):e.redo.json),V(Ie,e.redo.documentState),V(F,e.redo.selection),V(Le,e.redo.sortedColumn),V(_e,e.redo.text),V(ze,e.redo.textIsRepaired),V(j,void 0),a(`redo`,{item:e,json:K(A)}),Ye(t,e.undo.patch&&e.redo.patch?{json:K(A),previousJson:t.json,redo:e.redo.patch,undo:e.undo.patch}:void 0),$e(),K(F)&&rt(G7(K(F)),{scrollToWhenVisible:!1})}else ie()(e)}}function Kt(e){V(je,e.getBoundingClientRect().height)}W(()=>(J(b()),J(x())),()=>{V(de,K8({escapeControlCharacters:b(),escapeUnicodeCharacters:x()}))}),W(()=>K(N),()=>{(function(e){if(K(pe)){var t=e?a5:-100;K(pe).scrollTo({top:Y4(pe,K(pe).scrollTop+=t),left:K(pe).scrollLeft})}})(K(N))}),W(()=>J(h()),()=>{(function(e){var t={json:K(A)},n=E8(e)?e.text!==K(_e):!Re(t.json,e.json);if(a(`update external content`,{isChanged:n}),n){var r={json:K(A),documentState:K(Ie),selection:K(F),sortedColumn:K(Le),text:K(_e),textIsRepaired:K(ze)};if(E8(e))try{V(A,w()(e.text)),V(Ie,F5(K(A),K(Ie))),V(_e,e.text),V(ze,!1),V(j,void 0)}catch(t){try{V(A,w()(li(e.text))),V(Ie,F5(K(A),K(Ie))),V(_e,e.text),V(ze,!0),V(j,void 0)}catch{V(A,void 0),V(Ie,void 0),V(_e,e.text),V(ze,!1),V(j,K(_e)===``?void 0:C8(K(_e),t.message||String(t)))}}else V(A,e.json),V(Ie,F5(K(A),K(Ie))),V(_e,void 0),V(ze,!1),V(j,void 0);Fe(K(A)),V(Le,void 0),He(r)}})(h())}),W(()=>J(g()),()=>{(function(e){Re(K(F),e)||(a(`applyExternalSelection`,{selection:K(F),externalSelection:e}),m7(e)&&V(F,e))})(g())}),W(()=>(K(Te),K(A),J(S()),K(we)),()=>{V(Te,On(K(A))?function(e,t){var n=new Set(t.map(Xn)),r=new Set(e.map(Xn));for(var i of n)r.has(i)||n.delete(i);for(var a of r)n.has(a)||n.add(a);return[...n].map(Yn)}(OT(K(A),S(),K(we)),K(Te)):[])}),W(()=>(K(A),K(Te)),()=>{V(Ee,!(!K(A)||tf(K(Te))))}),W(()=>(K(A),K(we)),()=>{V(n,Array.isArray(K(A))&&K(A).length>K(we))}),W(()=>(K(Me),K(je),K(A),K(N),a5),()=>{V(r,jT(K(Me),K(je),K(A),Ae,Ne,K(N)?a5:0))}),W(()=>K(A),()=>{K(A),K(pe)&&K(pe).scrollTo({top:K(pe).scrollTop,left:K(pe).scrollLeft})}),W(()=>K(F),()=>{var e=K(F);Re(e,g())||(a(`onSelect`,e),re()(e))}),W(()=>(J(p()),J(v()),J(C()),K(de),K(A),K(Ie),J(ae())),()=>{V(Ve,{mode:R8.table,readOnly:p(),truncateTextSize:v(),parser:C(),normalization:K(de),getJson:()=>K(A),getDocumentState:()=>K(Ie),findElement:ot,findNextInside:Qe,focus:$e,onPatch:(e,t)=>Je(function(e,t){return e.flatMap(e=>{if(Mn(e)){var n=Yn(e.path);if(n.length>0){for(var r=[e],i=Sd(n);i.length>0&&!Jn(t,i);)r.unshift({op:`add`,path:Xn(i),value:{}}),i=Sd(i);return r}}return e})}(e,K(A)),t),onSelect:Pe,onFind:Ut,onPasteJson:Xe,onRenderValue:ae()})}),W(()=>(K(A),J(T()),J(C()),J(E())),()=>{Ge(K(A),T(),C(),E())}),W(()=>(K(Ue),K(Te)),()=>{V(i,FT(K(Ue),K(Te)))}),h3();var qt={validate:Ke,patch:qe,focus:$e,acceptAutoRepair:nt,scrollTo:rt,findElement:ot,openTransformModal:Rt};Pb(!0);var Jt=yD();Y(`mousedown`,B4,function(e){!ox(e.target,e=>e===K(fe))&&L7(K(F))&&(a(`click outside the editor, exit edit mode`),V(F,O7(K(F))),Oe&&K(me)&&(K(me).focus({preventScroll:!0}),K(me).blur()),a(`blur (outside editor)`),K(me)&&K(me).blur())});var Yt,Xt=o3(Jt),Zt=H(Xt),Qt=e=>{(function(e,t){t2(t,!1);var n=$(t,`containsValidArray`,9),r=$(t,`readOnly`,9),i=$(t,`showSearch`,13,!1),a=$(t,`history`,9),o=$(t,`onSort`,9),s=$(t,`onTransform`,9),c=$(t,`onContextMenu`,9),l=$(t,`onUndo`,9),u=$(t,`onRedo`,9),d=$(t,`onRenderMenu`,9);function f(){i(!i())}var p=B(void 0,!0),m=B(void 0,!0);W(()=>(J(r()),J(o()),J(n()),J(s()),J(c()),J(l()),J(a()),J(u())),()=>{V(p,r()?[{type:`space`}]:[{type:`button`,icon:I0,title:`Sort`,className:`jse-sort`,onClick:o(),disabled:r()||!n()},{type:`button`,icon:u0,title:`Transform contents (filter, sort, project)`,className:`jse-transform`,onClick:s(),disabled:r()||!n()},{type:`button`,icon:p0,title:`Search (Ctrl+F)`,className:`jse-search`,onClick:f,disabled:!n()},{type:`button`,icon:v0,title:Zx,className:`jse-contextmenu`,onClick:c()},{type:`separator`},{type:`button`,icon:K0,title:`Undo (Ctrl+Z)`,className:`jse-undo`,onClick:l(),disabled:!a().canUndo},{type:`button`,icon:W0,title:`Redo (Ctrl+Shift+Z)`,className:`jse-redo`,onClick:u(),disabled:!a().canRedo},{type:`space`}])}),W(()=>(J(d()),K(p)),()=>{V(m,d()(K(p))||K(p))}),h3(),Pb(!0),hw(e,{get items(){return K(m)}}),n2()})(e,{get containsValidArray(){return K(Ee)},get readOnly(){return p()},get history(){return _()},onSort:Vt,onTransform:Ht,onUndo:Wt,onRedo:Gt,onContextMenu:lt,get onRenderMenu(){return O()},get showSearch(){return K(N)},set showSearch(e){V(N,e)},$$legacy:!0})};Q(Zt,e=>{y()&&e(Qt)});var $t=U(Zt,2),en=e=>{var t=_D(),a=o3(t),o=H(a);o.readOnly=!0,jb(o,e=>V(me,e),()=>K(me));var s=U(a,2),c=e=>{var t=hD(),a=o3(t);ET(H(a),{get json(){return K(A)},get documentState(){return K(Ie)},get parser(){return C()},get showSearch(){return K(N)},get showReplace(){return K(P)},get readOnly(){return p()},get columns(){return K(Te)},onSearch:be,onFocus:xe,onPatch:Je,onClose:Ce});var o=U(a,2),s=H(H(H(o))),c=H(s),l=H(c),u=e=>{var t=Y2(()=>(J(IT),K(i),q(()=>IT([],K(i)?.root)))),n=_6(),r=o3(n),a=e=>{var n=cD();Mw(H(n),{get validationError(){return K(t)},get onExpand(){return PE}}),Z(e,n)};Q(r,e=>{K(t)&&e(a)}),Z(e,n)},d=J2(()=>(J(tf),K(i),q(()=>!tf(K(i)?.root))));Q(l,e=>{K(d)&&e(u)});var f=U(c);W6(f,1,()=>K(Te),H6,(e,t)=>{var n=lD();(function(e,t){t2(t,!1);var n=B(void 0,!0),r=B(void 0,!0),i=B(void 0,!0),a=$(t,`path`,9),o=$(t,`sortedColumn`,9),s=$(t,`readOnly`,9),c=$(t,`onSort`,9);W(()=>(J(a()),I9),()=>{V(n,tf(a())?`values`:I9(a()))}),W(()=>(J(o()),J(a())),()=>{V(r,o()&&Re(a(),o()?.path)?o().sortDirection:void 0)}),W(()=>(K(r),o5),()=>{V(i,K(r)?o5[K(r)]:void 0)}),h3(),Pb(!0);var l,u=tD(),d=H(u),f=H(d),p=U(d,2),m=e=>{var t=eD(),n=H(t),a=Y2(()=>(K(r),J(U8),J(G0),J(B0),q(()=>K(r)===U8.asc?G0:B0)));Ix(n,{get data(){return K(a)}}),G(()=>bb(t,`title`,`Currently sorted in ${K(i)} order`)),Z(e,t)};Q(p,e=>{K(r)!==void 0&&e(m)}),G(e=>{l=ab(u,1,`jse-column-header svelte-5pxwfq`,null,l,{"jse-readonly":s()}),bb(u,`title`,s()?K(n):K(n)+` (Click to sort the data by this column)`),S6(f,e)},[()=>(J(Ex),K(n),J(50),q(()=>Ex(K(n),50)))]),Y(`click`,u,function(){s()||c()({path:a(),sortDirection:K(r)===U8.asc?U8.desc:U8.asc})}),Z(e,u),n2()})(H(n),{get path(){return K(t)},get sortedColumn(){return K(Le)},get readOnly(){return p()},onSort:Be}),Z(e,n)});var m=U(f),h=e=>{var t=lD(),n=H(t),r=Y2(()=>(K(A),q(()=>Array.isArray(K(A))?K(A).length:0)));(function(e,t){t2(t,!1);var n=$(t,`count`,9),r=$(t,`maxSampleCount`,9),i=$(t,`readOnly`,9),a=$(t,`onRefresh`,9);Pb(!0);var o,s=sD();Ix(H(s),{get data(){return s0}}),G(()=>{o=ab(s,1,`jse-column-header svelte-1wgrwv3`,null,o,{"jse-readonly":i()}),bb(s,`title`,`The Columns are created by sampling ${r()} items out of ${n()}. If you're missing a column, click here to sample all of the items instead of a subset. This is slower.`)}),Y(`click`,s,()=>a()()),Z(e,s),n2()})(n,{get count(){return K(r)},get maxSampleCount(){return K(we)},get readOnly(){return p()},onRefresh:()=>V(we,1/0)}),Z(e,t)};Q(m,e=>{K(n)&&e(h)});var g,_,v=U(s),y=H(v),b=U(v);W6(b,1,()=>(K(r),q(()=>K(r).visibleItems)),H6,(e,t,a)=>{var o=Y2(()=>(K(r),q(()=>K(r).startIndex+a))),s=Y2(()=>(K(i),J(K(o)),q(()=>K(i).rows[K(o)]))),c=Y2(()=>(J(IT),J(K(o)),J(K(s)),q(()=>IT([String(K(o))],K(s)?.row)))),l=Y2(()=>(J(W5),K(A),K(M),J(K(o)),q(()=>W5(K(A),K(M),[String(K(o))])))),u=mD(),d=H(u);V6(d,()=>K(o),e=>{var t=uD(),n=H(t),r=U(n),i=e=>{Mw(e,{get validationError(){return K(c)},get onExpand(){return PE}})};Q(r,e=>{K(c)&&e(i)}),Q6(t,(e,t)=>hE?.(e,t),()=>e=>function(e,t){Ae[t]=e.getBoundingClientRect().height}(e,K(o))),G(()=>S6(n,`${K(o)??``} `)),Z(e,t)});var f=U(d);W6(f,1,()=>K(Te),H6,(e,n,r,i)=>{var a,c=Y2(()=>(J(K(o)),K(n),q(()=>[String(K(o))].concat(K(n))))),u=Y2(()=>(J(I),K(t),K(n),q(()=>I(K(t),K(n))))),d=Y2(()=>(J(d7),K(F),J(D7),J(K(c)),q(()=>d7(K(F))&&D7(K(F).path,K(c))))),f=Y2(()=>(J(K(s)),q(()=>K(s)?.columns[r]))),m=Y2(()=>(J(IT),J(K(c)),J(K(f)),q(()=>IT(K(c),K(f))))),h=fD(),g=H(h),_=H(g),v=e=>{var r=Y2(()=>(J(S9),J(W5),K(t),J(K(l)),K(n),q(()=>S9(W5(K(t),K(l),K(n)))))),i=Y2(()=>(J(K(r)),q(()=>!!K(r)&&K(r).some(e=>e.active)))),a=Y2(()=>(J(tf),J(K(r)),q(()=>!tf(K(r)))));(function(e,t){t2(t,!1);var n=$(t,`path`,9),r=$(t,`value`,9),i=$(t,`parser`,9),a=$(t,`isSelected`,9),o=$(t,`containsSearchResult`,9),s=$(t,`containsActiveSearchResult`,9),c=$(t,`onEdit`,9);Pb(!0);var l,u=$E(),d=H(u);G(e=>{l=ab(u,1,`jse-inline-value svelte-1jv89ui`,null,l,{"jse-selected":a(),"jse-highlight":o(),"jse-active":s()}),S6(d,e)},[()=>(J(Ex),J(i()),J(r()),J(50),q(()=>Ex(i().stringify(r())??``,50)))]),Y(`dblclick`,u,()=>c()(n())),Z(e,u),n2()})(e,{get path(){return K(c)},get value(){return K(u)},get parser(){return C()},get isSelected(){return K(d)},get containsSearchResult(){return K(a)},get containsActiveSearchResult(){return K(i)},onEdit:zt})},y=J2(()=>(J(Zb),J(K(u)),q(()=>Zb(K(u))))),b=e=>{var t=Y2(()=>(J(W5),K(A),K(M),J(K(c)),q(()=>W5(K(A),K(M),K(c))?.searchResults))),n=Y2(()=>K(u)===void 0?``:K(u)),r=Y2(()=>(J(Z5),K(A),K(Ie),J(K(c)),q(()=>Z5(K(A),K(Ie),K(c))))),i=Y2(()=>K(d)?K(F):void 0);Ow(e,{get path(){return K(c)},get value(){return K(n)},get enforceString(){return K(r)},get selection(){return K(i)},get searchResultItems(){return K(t)},get context(){return K(Ve)}})};Q(_,e=>{K(y)?e(v):e(b,-1)});var x=U(_),S=e=>{var t=dD();ww(H(t),{selected:!0,onContextMenu:st}),Z(e,t)},w=J2(()=>(J(p()),J(K(d)),J(L7),K(F),q(()=>!p()&&K(d)&&!L7(K(F)))));Q(x,e=>{K(w)&&e(S)});var T=U(g,2),E=e=>{Mw(e,{get validationError(){return K(m)},get onExpand(){return PE}})};Q(T,e=>{K(m)&&e(E)}),G(e=>{bb(h,`data-path`,e),a=ab(g,1,`jse-value-outer svelte-1p86y3c`,null,a,{"jse-selected-value":K(d)})},[()=>(J(fx),J(K(c)),q(()=>fx(K(c))))]),Z(e,h)});var m=U(f),h=e=>{Z(e,pD())};Q(m,e=>{K(n)&&e(h)}),Z(e,u)});var x,S=H(U(b));jb(o,e=>V(pe,e),()=>K(pe)),Q6(o,(e,t)=>hE?.(e,t),()=>Kt),m3(()=>Y(`scroll`,o,et));var w=U(o,2),T=e=>{var t=Y2(()=>(K(ve),q(()=>`You pasted a JSON ${Array.isArray(K(ve).contents)?`array`:`object`} as text`))),n=Y2(()=>[{icon:D0,text:`Paste as JSON instead`,title:`Paste the text as JSON instead of a single value`,onMouseDown:pt},{text:`Leave as is`,title:`Keep the pasted content as a single value`,onClick:yt}]);QC(e,{type:`info`,get message(){return K(t)},get actions(){return K(n)}})};Q(w,e=>{K(ve)&&e(T)});var E=U(w,2),ee=e=>{var t=Y2(()=>[{icon:D0,text:`Paste as string instead`,title:`Paste the clipboard data as a single string value instead of an array`,onClick:_t},{text:`Leave as is`,title:`Keep the pasted array`,onClick:bt}]);QC(e,{type:`info`,message:`Multiline text was pasted as array`,get actions(){return K(t)}})};Q(E,e=>{K(ye)&&e(ee)});var te=U(E,2),ne=e=>{var t=Y2(()=>p()?[]:[{icon:k0,text:`Ok`,title:`Accept the repaired document`,onClick:nt},{icon:C0,text:`Repair manually instead`,title:`Leave the document unchanged and repair it manually instead`,onClick:xt}]);QC(e,{type:`success`,message:`The loaded JSON document was invalid but is successfully repaired.`,get actions(){return K(t)},onClose:$e})};Q(te,e=>{K(ze)&&e(ne)}),aw(U(te,2),{get validationErrors(){return K(Ue)},selectError:Lt}),G(()=>{g=ab(v,1,`jse-table-invisible-start-section svelte-1p86y3c`,null,g,{"jse-search-box-background":K(N)}),bb(y,`colspan`,(K(Te),q(()=>K(Te).length))),_=sb(y,``,_,{height:(K(r),q(()=>K(r).startHeight+`px`))}),bb(S,`colspan`,(K(Te),q(()=>K(Te).length))),x=sb(S,``,x,{height:(K(r),q(()=>K(r).endHeight+`px`))})}),Z(e,t)},l=e=>{var t=gD(),n=o3(t),r=Y2(()=>p()?[]:[{icon:C0,text:`Repair manually`,title:`Open the document in "code" mode and repair it manually`,onClick:xt}]);QC(n,{type:`error`,message:`The loaded JSON document is invalid and could not be repaired automatically.`,get actions(){return K(r)}}),ZT(U(n,2),{get text(){return K(_e)},get json(){return K(A)},get indentation(){return ee()},get parser(){return C()}}),Z(e,t)},u=e=>{oD(e,{get text(){return K(_e)},get json(){return K(A)},get readOnly(){return p()},get parser(){return C()},openJSONEditorModal:zt,extractPath:Dt,get onChangeMode(){return ne()},onClick:()=>{$e()}})};Q(s,e=>{K(Ee)?e(c):K(j)&&K(_e)!==void 0&&K(_e)!==``?e(l,1):e(u,-1)}),Y(`paste`,o,Nt),Z(e,t)},tn=e=>{Z(e,vD())};Q($t,e=>{f?e(tn,-1):e(en)}),jb(Xt,e=>V(fe,e),()=>K(fe));var nn=U(Xt,2),rn=e=>{uw(e,{onClose:()=>V(ke,!1)})};Q(nn,e=>{K(ke)&&e(rn)});var an=U(nn,2),on=e=>{yw(e,Vb(()=>K(he),{onClose:()=>{var e;(e=K(he))==null||e.onClose(),V(he,void 0)}}))};return Q(an,e=>{K(he)&&e(on)}),G(()=>{bb(Xt,`aria-label`,m()),Yt=ab(Xt,1,`jse-table-mode svelte-1p86y3c`,null,Yt,{"no-main-menu":!y()})}),Y(`mousedown`,Xt,function(e){if(e.buttons===1||e.buttons===2){var t=e.target;t.isContentEditable||$e();var n=px(t);if(n){if(L7(K(F))&&U7(K(A),K(F),n))return;V(F,j7(n)),e.preventDefault()}}}),Y(`keydown`,Xt,function(e){var t=gx(e);if(a(`keydown`,{combo:t,key:e.key}),t===`Ctrl+X`&&(e.preventDefault(),St(!0)),t===`Ctrl+Shift+X`&&(e.preventDefault(),St(!1)),t===`Ctrl+C`&&(e.preventDefault(),wt(!0)),t===`Ctrl+Shift+C`&&(e.preventDefault(),wt(!1)),t===`Ctrl+D`&&(e.preventDefault(),Ot()),t!==`Delete`&&t!==`Backspace`||(e.preventDefault(),Et()),t===`Insert`&&e.preventDefault(),t===`Ctrl+A`&&e.preventDefault(),t===`Ctrl+Q`&&ct(e),t===`ArrowLeft`&&(e.preventDefault(),tt(),K(F))){var n=function(e,t){var n=NT(G7(t),e),r=n.rowIndex,i=n.columnIndex;return i>0?j7(PT({rowIndex:r,columnIndex:i-1},e)):t}(K(Te),K(F));V(F,n),at(G7(n))}if(t===`ArrowRight`&&(e.preventDefault(),tt(),K(F))){var r=function(e,t){var n=NT(G7(t),e),r=n.rowIndex,i=n.columnIndex;return i<e.length-1?j7(PT({rowIndex:r,columnIndex:i+1},e)):t}(K(Te),K(F));V(F,r),at(G7(r))}if(t===`ArrowUp`&&(e.preventDefault(),tt(),K(F))){var i=function(e,t){var n=NT(G7(t),e),r=n.rowIndex,i=n.columnIndex;return r>0?j7(PT({rowIndex:r-1,columnIndex:i},e)):t}(K(Te),K(F));V(F,i),at(G7(i))}if(t===`ArrowDown`&&(e.preventDefault(),tt(),K(F))){var o=function(e,t,n){var r=NT(G7(n),t),i=r.rowIndex,a=r.columnIndex;return i<e.length-1?j7(PT({rowIndex:i+1,columnIndex:a},t)):n}(K(A),K(Te),K(F));V(F,o),at(G7(o))}if(t===`Enter`&&K(F)&&d7(K(F))){e.preventDefault();var s=K(F).path;Zb(I(K(A),s))?zt(s):p()||V(F,R(R({},K(F)),{},{edit:!0}))}if(t.replace(/^Shift\+/,``).length===1&&K(F))return e.preventDefault(),void function(e){Mt.apply(this,arguments)}(e.key);if(t===`Ctrl+Enter`&&d7(K(F))){e.preventDefault();var c=I(K(A),K(F).path);a8(c)&&window.open(String(c),`_blank`)}t===`Escape`&&K(F)&&(e.preventDefault(),V(F,void 0)),t===`Ctrl+F`&&(e.preventDefault(),Ut(!1)),t===`Ctrl+H`&&(e.preventDefault(),Ut(!0)),t===`Ctrl+Z`&&(e.preventDefault(),Wt()),t===`Ctrl+Shift+Z`&&(e.preventDefault(),Gt())}),Y(`contextmenu`,Xt,ct),Z(e,Jt),kb(t,`validate`,Ke),kb(t,`patch`,qe),kb(t,`focus`,$e),kb(t,`acceptAutoRepair`,nt),kb(t,`scrollTo`,rt),kb(t,`findElement`,ot),kb(t,`openTransformModal`,Rt),n2(qt)}function xD(e,t){t2(t,!1);var n=$(t,`content`,8),r=$(t,`selection`,12),i=$(t,`readOnly`,8),a=$(t,`indentation`,8),o=$(t,`tabSize`,8),s=$(t,`truncateTextSize`,8),c=$(t,`externalMode`,8),l=$(t,`ariaLabel`,8,void 0),u=$(t,`mainMenuBar`,8),d=$(t,`navigationBar`,8),f=$(t,`statusBar`,8),p=$(t,`askToFormat`,8),m=$(t,`escapeControlCharacters`,8),h=$(t,`escapeUnicodeCharacters`,8),g=$(t,`maxDocumentSizeTextMode`,8),_=$(t,`flattenColumns`,8),v=$(t,`parser`,8),y=$(t,`parseMemoizeOne`,8),b=$(t,`validator`,8),x=$(t,`validationParser`,8),S=$(t,`pathParser`,8),C=$(t,`insideModal`,8),w=$(t,`onChange`,8),T=$(t,`onChangeMode`,8),E=$(t,`onSelect`,8),ee=$(t,`onRenderValue`,8),te=$(t,`onClassName`,8),ne=$(t,`onRenderMenu`,8),re=$(t,`onRenderContextMenu`,8),D=$(t,`onError`,8),ie=$(t,`onFocus`,8),ae=$(t,`onBlur`,8),O=$(t,`onSortModal`,8),k=$(t,`onTransformModal`,8),oe=$(t,`onJSONEditorModal`,8),se=B(),ce=B(),le=B(),ue=Hb(`jsoneditor:JSONEditorRoot`),de=B(TE({onChange:e=>V(de,e)}).get()),fe=B(c());function pe(e){if(k5(e)){V(fe,e.undo.mode);var t=K(de).items(),n=t.findIndex(t=>t===e),i=n===-1?void 0:t[n-1];ue(`handleUndo`,{index:n,item:e,items:t,prevItem:i}),i&&r(i.redo.selection),T()(K(fe))}}function me(e){if(k5(e)){V(fe,e.redo.mode);var t=K(de).items(),n=t.findIndex(t=>t===e),i=n===-1?void 0:t[n+1];ue(`handleRedo`,{index:n,item:e,items:t,nextItem:i}),i&&r(i.undo.selection),T()(K(fe))}}var he=B(),ge={type:`separator`},A=B(),_e=B();function j(e){if(K(se))return K(se).patch(e);if(K(ce))return K(ce).patch(e);if(K(le))return K(le).patch(e);throw Error(`Method patch is not available in mode "${K(fe)}"`)}function ve(e,t){if(K(se))return K(se).expand(e,t);if(K(le))return K(le).expand(e,t);throw Error(`Method expand is not available in mode "${K(fe)}"`)}function ye(e,t){if(K(se))return K(se).collapse(e,t);if(K(le))return K(le).collapse(e,t);throw Error(`Method collapse is not available in mode "${K(fe)}"`)}function M(e){if(K(le))K(le).openTransformModal(e);else if(K(se))K(se).openTransformModal(e);else{if(!K(ce))throw Error(`Method transform is not available in mode "${K(fe)}"`);K(ce).openTransformModal(e)}}function N(){if(K(le))return K(le).validate();if(K(se))return K(se).validate();if(K(ce))return K(ce).validate();throw Error(`Method validate is not available in mode "${K(fe)}"`)}function P(){return K(se)?K(se).acceptAutoRepair():n()}function be(e){if(K(se))return K(se).scrollTo(e);if(K(ce))return K(ce).scrollTo(e);throw Error(`Method scrollTo is not available in mode "${K(fe)}"`)}function xe(e){if(K(se))return K(se).findElement(e);if(K(ce))return K(ce).findElement(e);throw Error(`Method findElement is not available in mode "${K(fe)}"`)}function Se(){K(le)?K(le).focus():K(se)?K(se).focus():K(ce)&&K(ce).focus()}function Ce(){return we.apply(this,arguments)}function we(){return(we=Bv(function*(){K(le)&&(yield K(le).refresh())})).apply(this,arguments)}W(()=>J(c()),()=>{(function(e){if(e!==K(fe)){var t={type:`mode`,undo:{mode:K(fe),selection:void 0},redo:{mode:e,selection:void 0}};K(fe)===`text`&&K(le)&&K(le).flush(),ue(`add history item`,t),K(de).add(t),V(fe,e)}})(c())}),W(()=>(K(fe),J(T())),()=>{V(he,[{type:`button`,text:`text`,title:`Switch to text mode (current mode: ${K(fe)})`,className:`jse-group-button jse-first`+(K(fe)===R8.text?` jse-selected`:``),onClick:()=>T()(R8.text)},{type:`button`,text:`tree`,title:`Switch to tree mode (current mode: ${K(fe)})`,className:`jse-group-button `+(K(fe)===R8.tree?` jse-selected`:``),onClick:()=>T()(R8.tree)},{type:`button`,text:`table`,title:`Switch to table mode (current mode: ${K(fe)})`,className:`jse-group-button jse-last`+(K(fe)===R8.table?` jse-selected`:``),onClick:()=>T()(R8.table)}])}),W(()=>(K(he),J(ne()),K(fe),J(C()),J(i())),()=>{V(A,e=>{var t=u5(e[0])?K(he).concat(e):K(he).concat(ge,e),n=Le(t);return ne()(t,{mode:K(fe),modal:C(),readOnly:i()})||n})}),W(()=>(J(re()),K(fe),J(C()),J(i()),J(r())),()=>{V(_e,e=>{var t=Le(e);return re()(e,{mode:K(fe),modal:C(),readOnly:i(),selection:r()})??(!i()&&t)})}),h3();var Te={patch:j,expand:ve,collapse:ye,transform:M,validate:N,acceptAutoRepair:P,scrollTo:be,findElement:xe,focus:Se,refresh:Ce};Pb();var Ee=_6(),De=o3(Ee),Oe=e=>{jb(QE(e,{get externalContent(){return n()},get externalSelection(){return r()},get ariaLabel(){return l()},get history(){return K(de)},get readOnly(){return i()},get indentation(){return a()},get tabSize(){return o()},get mainMenuBar(){return u()},get statusBar(){return f()},get askToFormat(){return p()},get escapeUnicodeCharacters(){return h()},get maxDocumentSize(){return g()},get parser(){return v()},get validator(){return b()},get validationParser(){return x()},get onChange(){return w()},get onChangeMode(){return T()},get onSelect(){return E()},onUndo:pe,onRedo:me,get onError(){return D()},get onFocus(){return ie()},get onBlur(){return ae()},get onRenderMenu(){return K(A)},get onSortModal(){return O()},get onTransformModal(){return k()},$$legacy:!0}),e=>V(le,e),()=>K(le))},ke=J2(()=>(K(fe),J(R8),q(()=>K(fe)===R8.text||String(K(fe))===`code`))),Ae=e=>{jb(bD(e,{get externalContent(){return n()},get externalSelection(){return r()},get ariaLabel(){return l()},get history(){return K(de)},get readOnly(){return i()},get truncateTextSize(){return s()},get mainMenuBar(){return u()},get escapeControlCharacters(){return m()},get escapeUnicodeCharacters(){return h()},get flattenColumns(){return _()},get parser(){return v()},get parseMemoizeOne(){return y()},get validator(){return b()},get validationParser(){return x()},get indentation(){return a()},get onChange(){return w()},get onChangeMode(){return T()},get onSelect(){return E()},onUndo:pe,onRedo:me,get onRenderValue(){return ee()},get onFocus(){return ie()},get onBlur(){return ae()},get onRenderMenu(){return K(A)},get onRenderContextMenu(){return K(_e)},get onSortModal(){return O()},get onTransformModal(){return k()},get onJSONEditorModal(){return oe()},$$legacy:!0}),e=>V(ce,e),()=>K(ce))},je=e=>{jb(SE(e,{get externalContent(){return n()},get externalSelection(){return r()},get ariaLabel(){return l()},get history(){return K(de)},get readOnly(){return i()},get indentation(){return a()},get truncateTextSize(){return s()},get mainMenuBar(){return u()},get navigationBar(){return d()},get escapeControlCharacters(){return m()},get escapeUnicodeCharacters(){return h()},get parser(){return v()},get parseMemoizeOne(){return y()},get validator(){return b()},get validationParser(){return x()},get pathParser(){return S()},get onError(){return D()},get onChange(){return w()},get onChangeMode(){return T()},get onSelect(){return E()},onUndo:pe,onRedo:me,get onRenderValue(){return ee()},get onClassName(){return te()},get onFocus(){return ie()},get onBlur(){return ae()},get onRenderMenu(){return K(A)},get onRenderContextMenu(){return K(_e)},get onSortModal(){return O()},get onTransformModal(){return k()},get onJSONEditorModal(){return oe()},$$legacy:!0}),e=>V(se,e),()=>K(se))};return Q(De,e=>{K(ke)?e(Oe):(K(fe),J(R8),q(()=>K(fe)===R8.table)?e(Ae,1):e(je,-1))}),Z(e,Ee),kb(t,`patch`,j),kb(t,`expand`,ve),kb(t,`collapse`,ye),kb(t,`transform`,M),kb(t,`validate`,N),kb(t,`acceptAutoRepair`,P),kb(t,`scrollTo`,be),kb(t,`findElement`,xe),kb(t,`focus`,Se),kb(t,`refresh`,Ce),n2(Te)}yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-modal-wrapper.svelte-t4zsk3 {
  flex: 1;
  display: flex;
  min-width: 0;
  min-height: 0;
  flex-direction: column;
}
.jse-modal-wrapper.svelte-t4zsk3 .jse-modal-contents:where(.svelte-t4zsk3) {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 20px;
  overflow: auto;
  min-width: 0;
  min-height: 0;
}
.jse-modal-wrapper.svelte-t4zsk3 .jse-modal-contents:where(.svelte-t4zsk3) .jse-actions:where(.svelte-t4zsk3) {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  padding-top: var(--jse-padding, 10px);
}
.jse-modal-wrapper.svelte-t4zsk3 .jse-modal-contents:where(.svelte-t4zsk3) .jse-actions:where(.svelte-t4zsk3) button.jse-primary:where(.svelte-t4zsk3) {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  padding: 5px;
  margin: 0;
  background: var(--jse-button-primary-background, var(--jse-theme-color, #3883fa));
  color: var(--jse-button-primary-color, #fff);
  padding: var(--jse-padding, 10px) calc(2 * var(--jse-padding, 10px));
  border-radius: 3px;
}
.jse-modal-wrapper.svelte-t4zsk3 .jse-modal-contents:where(.svelte-t4zsk3) .jse-actions:where(.svelte-t4zsk3) button.jse-primary:where(.svelte-t4zsk3):hover {
  background: var(--jse-button-primary-background-highlight, var(--jse-theme-color-highlight, #5f9dff));
}
.jse-modal-wrapper.svelte-t4zsk3 .jse-modal-contents:where(.svelte-t4zsk3) .jse-actions:where(.svelte-t4zsk3) button.jse-primary:where(.svelte-t4zsk3):disabled {
  background: var(--jse-button-primary-background-disabled, #9d9d9d);
}
.jse-modal-wrapper.svelte-t4zsk3 .jse-modal-contents:where(.svelte-t4zsk3) .jse-label:where(.svelte-t4zsk3) {
  font-weight: bold;
  display: block;
  box-sizing: border-box;
}
.jse-modal-wrapper.svelte-t4zsk3 .jse-modal-contents:where(.svelte-t4zsk3) .jse-label:where(.svelte-t4zsk3) .jse-label-inner:where(.svelte-t4zsk3) {
  margin-top: calc(2 * var(--jse-padding, 10px));
  margin-bottom: calc(0.5 * var(--jse-padding, 10px));
  box-sizing: border-box;
}
.jse-modal-wrapper.svelte-t4zsk3 .jse-modal-contents:where(.svelte-t4zsk3) .jse-modal-inline-editor:where(.svelte-t4zsk3) {
  flex: 1;
  min-height: 150px;
  min-width: 0;
  max-width: 100%;
  display: flex;
  --jse-theme-color: var(--jse-modal-editor-theme-color, #707070);
  --jse-theme-color-highlight: var(--jse-modal-editor-theme-color-highlight, #646464);
}
.jse-modal-wrapper.svelte-t4zsk3 .jse-actions:where(.svelte-t4zsk3) {
  gap: var(--jse-padding, 10px);
  align-items: center;
}
.jse-modal-wrapper.svelte-t4zsk3 .jse-actions:where(.svelte-t4zsk3) .jse-error:where(.svelte-t4zsk3) {
  flex: 1;
  color: var(--jse-error-color, #ee5341);
}
.jse-modal-wrapper.svelte-t4zsk3 .jse-actions:where(.svelte-t4zsk3) button.jse-secondary:where(.svelte-t4zsk3) {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  padding: 5px;
  margin: 0;
  background: var(--jse-button-secondary-background, #d3d3d3);
  color: var(--jse-button-secondary-color, var(--jse-text-color, #4d4d4d));
  padding: var(--jse-padding, 10px) calc(2 * var(--jse-padding, 10px));
  border-radius: 3px;
}
.jse-modal-wrapper.svelte-t4zsk3 .jse-actions:where(.svelte-t4zsk3) button.jse-secondary:where(.svelte-t4zsk3):hover {
  background: var(--jse-button-secondary-background-highlight, #e1e1e1);
}
.jse-modal-wrapper.svelte-t4zsk3 .jse-actions:where(.svelte-t4zsk3) button.jse-secondary:where(.svelte-t4zsk3):disabled {
  background: var(--jse-button-secondary-background-disabled, #9d9d9d);
}
.jse-modal-wrapper.svelte-t4zsk3 input:where(.svelte-t4zsk3) {
  border: var(--jse-input-border, 1px solid #d8dbdf);
  outline: none;
  box-sizing: border-box;
  padding: calc(0.5 * var(--jse-padding, 10px));
  font-family: var(--jse-font-family-mono, consolas, menlo, monaco, "Ubuntu Mono", "source-code-pro", monospace);
  font-size: var(--jse-font-size-mono, 14px);
  color: inherit;
  background: var(--jse-input-background, var(--jse-background-color, #fff));
}
.jse-modal-wrapper.svelte-t4zsk3 input:where(.svelte-t4zsk3):focus {
  border: var(--jse-input-border-focus, 1px solid var(--jse-input-border-focus, var(--jse-theme-color, #3883fa)));
}
.jse-modal-wrapper.svelte-t4zsk3 input:where(.svelte-t4zsk3):read-only {
  background: var(--jse-input-background-readonly, transparent);
}`);var SD=X(`<div class="jse-error svelte-t4zsk3"> </div>`),CD=X(`<button type="button" class="jse-secondary svelte-t4zsk3"><!> Back</button>`),wD=X(`<button type="button" class="jse-primary svelte-t4zsk3">Apply</button>`),TD=X(`<button type="button" class="jse-primary svelte-t4zsk3">Close</button>`),ED=X(`<!> <div class="jse-modal-contents svelte-t4zsk3"><div class="jse-label svelte-t4zsk3"><div class="jse-label-inner svelte-t4zsk3">Path</div></div> <input class="jse-path svelte-t4zsk3" type="text" readonly="" title="Selected path"/> <div class="jse-label svelte-t4zsk3"><div class="jse-label-inner svelte-t4zsk3">Contents</div></div> <div class="jse-modal-inline-editor svelte-t4zsk3"><!></div> <div class="jse-actions svelte-t4zsk3"><!> <!> <!></div></div>`,1),DD=X(`<div class="jse-modal-wrapper svelte-t4zsk3"><!></div>`),OD={};yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-modal-contents.svelte-lwzlls {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 20px;
  overflow: auto;
  min-width: 0;
  min-height: 0;
}
.jse-modal-contents.svelte-lwzlls .jse-actions:where(.svelte-lwzlls) {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  padding-top: var(--jse-padding, 10px);
}
.jse-modal-contents.svelte-lwzlls .jse-actions:where(.svelte-lwzlls) button.jse-primary:where(.svelte-lwzlls) {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  padding: 5px;
  margin: 0;
  background: var(--jse-button-primary-background, var(--jse-theme-color, #3883fa));
  color: var(--jse-button-primary-color, #fff);
  padding: var(--jse-padding, 10px) calc(2 * var(--jse-padding, 10px));
  border-radius: 3px;
}
.jse-modal-contents.svelte-lwzlls .jse-actions:where(.svelte-lwzlls) button.jse-primary:where(.svelte-lwzlls):hover {
  background: var(--jse-button-primary-background-highlight, var(--jse-theme-color-highlight, #5f9dff));
}
.jse-modal-contents.svelte-lwzlls .jse-actions:where(.svelte-lwzlls) button.jse-primary:where(.svelte-lwzlls):disabled {
  background: var(--jse-button-primary-background-disabled, #9d9d9d);
}
.jse-modal-contents.svelte-lwzlls table:where(.svelte-lwzlls) {
  width: 100%;
  border-collapse: collapse;
  border-spacing: 0;
}
.jse-modal-contents.svelte-lwzlls table:where(.svelte-lwzlls) th:where(.svelte-lwzlls),
.jse-modal-contents.svelte-lwzlls table:where(.svelte-lwzlls) td:where(.svelte-lwzlls) {
  text-align: left;
  vertical-align: middle;
  font-weight: normal;
  padding-bottom: var(--jse-padding, 10px);
}
.jse-modal-contents.svelte-lwzlls input.jse-path:where(.svelte-lwzlls) {
  width: 100%;
  box-sizing: border-box;
  padding: 5px 10px;
  border: var(--jse-input-border, 1px solid #d8dbdf);
  border-radius: var(--jse-input-radius, 3px);
  font-family: inherit;
  font-size: inherit;
  background: inherit;
  background: var(--jse-input-background-readonly, transparent);
  color: inherit;
  outline: none;
}
.jse-modal-contents.svelte-lwzlls .svelte-select input {
  box-sizing: border-box;
}
.jse-modal-contents.svelte-lwzlls .jse-space:where(.svelte-lwzlls) {
  height: 200px;
}
.jse-modal-contents.svelte-lwzlls .jse-space:where(.svelte-lwzlls) .jse-error:where(.svelte-lwzlls) {
  color: var(--jse-error-color, #ee5341);
}`);var kD=Ib(()=>OD),AD=X(`<tr><th class="svelte-lwzlls">Property</th><td class="svelte-lwzlls"><!></td></tr>`),jD=X(`<div class="jse-error svelte-lwzlls"> </div>`),MD=X(`<!> <div class="jse-modal-contents svelte-lwzlls"><table class="svelte-lwzlls"><colgroup><col width="25%"/><col width="75%"/></colgroup><tbody><tr><th class="svelte-lwzlls">Path</th><td class="svelte-lwzlls"><input class="jse-path svelte-lwzlls" type="text" readonly="" title="Selected path"/></td></tr><!><tr><th class="svelte-lwzlls">Direction</th><td class="svelte-lwzlls"><!></td></tr></tbody></table> <div class="jse-space svelte-lwzlls"><!></div> <div class="jse-actions svelte-lwzlls"><button type="button" class="jse-primary svelte-lwzlls">Sort</button></div></div>`,1);yx(`/* over all fonts, sizes, and colors */
/* "consolas" for Windows, "menlo" for Mac with fallback to "monaco", 'Ubuntu Mono' for Ubuntu */
/* (at Mac this font looks too large at 14px, but 13px is too small for the font on Windows) */
/* main, menu, modal */
/* jsoneditor modal */
/* tooltip in text mode */
/* panels: navigation bar, gutter, search box */
/* navigation-bar */
/* context menu */
/* contents: json key and values */
/* contents: selected or hovered */
/* contents: section of collapsed items in an array */
/* contents: highlighting of search matches */
/* contents: inline tags inside the JSON document */
/* contents: table */
/* controls in modals: inputs, buttons, and \`a\` */
/* messages */
/* svelte-select */
/* color picker */
.jse-main.svelte-1l55585 {
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 150px;
  font-family: var(--jse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif);
  font-size: var(--jse-font-size, 16px);
  line-height: normal;
  position: relative;
  display: flex;
  flex-direction: row;
}
.jse-main.svelte-1l55585:not(.jse-focus) {
  --jse-selection-background-color: var(--jse-selection-background-inactive-color, #e8e8e8);
  --jse-context-menu-pointer-background: var(--jse-context-menu-pointer-hover-background, #b2b2b2);
}`);var ND=X(`<div role="none"><!></div> <!> <!> <!>`,1);function PD(e,t){t2(t,!1);var n=B(void 0,!0),r=Hb(`jsoneditor:JSONEditor`),i={text:``},a=void 0,o=!1,s=R8.tree,c=`JSON editor`,l=!0,u=!0,d=!0,f=!0,p=!1,m=!1,h=0xa00000,g=!0,_=JSON,v=void 0,y=JSON,b={parse:L9,stringify:I9},x=[Ox],S=x[0].id,C=PE,w=void 0,T=void 0,E=F9,ee=PE,te=PE,ne=PE,re=PE,D=e=>{console.error(e),alert(e.toString())},ie=PE,ae=PE,O=$(t,`content`,13,i),k=$(t,`selection`,13,a),oe=$(t,`readOnly`,13,o),se=$(t,`indentation`,13,2),ce=$(t,`tabSize`,13,4),le=$(t,`truncateTextSize`,13,1e3),ue=$(t,`mode`,13,s),de=$(t,`ariaLabel`,13,c),fe=$(t,`mainMenuBar`,13,l),pe=$(t,`navigationBar`,13,u),me=$(t,`statusBar`,13,d),he=$(t,`askToFormat`,13,f),ge=$(t,`escapeControlCharacters`,13,p),A=$(t,`escapeUnicodeCharacters`,13,m),_e=$(t,`maxDocumentSizeTextMode`,13,h),j=$(t,`flattenColumns`,13,g),ve=$(t,`parser`,13,_),ye=$(t,`validator`,13,v),M=$(t,`validationParser`,13,y),N=$(t,`pathParser`,13,b),P=$(t,`queryLanguages`,13,x),be=$(t,`queryLanguageId`,13,S),xe=$(t,`onChangeQueryLanguage`,13,C),Se=$(t,`onChange`,13,w),Ce=$(t,`onSelect`,13,T),we=$(t,`onRenderValue`,13,E),Te=$(t,`onClassName`,13,ee),Ee=$(t,`onRenderMenu`,13,te),De=$(t,`onRenderContextMenu`,13,ne),Oe=$(t,`onChangeMode`,13,re),ke=$(t,`onError`,13,D),Ae=$(t,`onFocus`,13,ie),je=$(t,`onBlur`,13,ae),Me=B(Kb(),!0),Ne=B(!1,!0),Pe=B(void 0,!0),Fe=B(void 0,!0),Ie=B(void 0,!0),F=B(void 0,!0),Re=B(ve(),!0);function ze(){return O()}function Be(e){r(`set`);var t=T8(e);if(t)throw Error(t);V(Me,Kb()),O(e),P4()}function Ve(e){r(`update`);var t=T8(e);if(t)throw Error(t);O(e),P4()}function He(e){var t=K(Pe).patch(e);return P4(),t}function Ue(e){k(e),P4()}function We(e,t){K(Pe).expand(e,t),P4()}function Ge(e){var t=arguments.length>1&&arguments[1]!==void 0&&arguments[1];K(Pe).collapse(e,t),P4()}function Ke(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};K(Pe).transform(e),P4()}function qe(){return K(Pe).validate()}function Je(){var e=K(Pe).acceptAutoRepair();return P4(),e}function Ye(e){return Xe.apply(this,arguments)}function Xe(){return(Xe=Bv(function*(e){yield K(Pe).scrollTo(e)})).apply(this,arguments)}function Ze(e){return K(Pe).findElement(e)}function Qe(){K(Pe).focus(),P4()}function $e(){return et.apply(this,arguments)}function et(){return(et=Bv(function*(){yield K(Pe).refresh()})).apply(this,arguments)}function tt(e){for(var t of Object.keys(e))switch(t){case`content`:O(e[t]??i);break;case`selection`:k(e[t]??a);break;case`readOnly`:oe(e[t]??o);break;case`indentation`:se(e[t]??2);break;case`tabSize`:ce(e[t]??4);break;case`truncateTextSize`:le(e[t]??1e3);break;case`mode`:ue(e[t]??s);break;case`ariaLabel`:de(e[t]??c);break;case`mainMenuBar`:fe(e[t]??l);break;case`navigationBar`:pe(e[t]??u);break;case`statusBar`:me(e[t]??d);break;case`askToFormat`:he(e[t]??f);break;case`escapeControlCharacters`:ge(e[t]??p);break;case`escapeUnicodeCharacters`:A(e[t]??m);break;case`maxDocumentSizeTextMode`:_e(e[t]??h);break;case`flattenColumns`:j(e[t]??g);break;case`parser`:ve(e[t]??_);break;case`validator`:ye(e[t]??v);break;case`validationParser`:M(e[t]??y);break;case`pathParser`:N(e[t]??b);break;case`queryLanguages`:P(e[t]??x);break;case`queryLanguageId`:be(e[t]??S);break;case`onChangeQueryLanguage`:xe(e[t]??C);break;case`onChange`:Se(e[t]??w);break;case`onRenderValue`:we(e[t]??E);break;case`onClassName`:Te(e[t]??ee);break;case`onRenderMenu`:Ee(e[t]??te);break;case`onRenderContextMenu`:De(e[t]??ne);break;case`onChangeMode`:Oe(e[t]??re);break;case`onSelect`:Ce(e[t]??T);break;case`onError`:ke(e[t]??D);break;case`onFocus`:Ae(e[t]??ie);break;case`onBlur`:je(e[t]??ae);break;default:n(t)}function n(e){r(`Unknown property "${e}"`)}P().some(e=>e.id===be())||be(P()[0].id),P4()}function nt(){return rt.apply(this,arguments)}function rt(){return(rt=Bv(function*(){throw Error(`class method destroy() is deprecated. It is replaced with a method destroy() in the vanilla library.`)})).apply(this,arguments)}function it(e,t,n){O(e),Se()&&Se()(e,t,n)}function at(e){k(e),Ce()&&Ce()(Le(e))}function ot(){V(Ne,!0),Ae()&&Ae()()}function st(){V(Ne,!1),je()&&je()()}function ct(e){return lt.apply(this,arguments)}function lt(){return(lt=Bv(function*(e){ue()!==e&&(ue(e),P4(),Qe(),Oe()(e))})).apply(this,arguments)}function ut(e){r(`handleChangeQueryLanguage`,e),be(e),xe()(e)}function dt(e){var t=e.id,r=e.json,i=e.rootPath,a=e.onTransform,o=e.onClose;oe()||V(F,{id:t,json:r,rootPath:i,indentation:se(),truncateTextSize:le(),escapeControlCharacters:ge(),escapeUnicodeCharacters:A(),parser:ve(),parseMemoizeOne:K(n),validationParser:M(),pathParser:N(),queryLanguages:P(),queryLanguageId:be(),onChangeQueryLanguage:ut,onRenderValue:we(),onRenderMenu:e=>Ee()(e,{mode:ue(),modal:!0,readOnly:oe()}),onRenderContextMenu:e=>De()(e,{mode:ue(),modal:!0,readOnly:oe(),selection:k()}),onClassName:Te(),onTransform:a,onClose:o})}function ft(e){oe()||V(Ie,e)}function pt(e){var t=e.content,n=e.path,i=e.onPatch,a=e.onClose;r(`onJSONEditorModal`,{content:t,path:n}),V(Fe,{content:t,path:n,onPatch:i,readOnly:oe(),indentation:se(),tabSize:ce(),truncateTextSize:le(),mainMenuBar:fe(),navigationBar:pe(),statusBar:me(),askToFormat:he(),escapeControlCharacters:ge(),escapeUnicodeCharacters:A(),maxDocumentSizeTextMode:_e(),flattenColumns:j(),parser:ve(),validator:void 0,validationParser:M(),pathParser:N(),onRenderValue:we(),onClassName:Te(),onRenderMenu:Ee(),onRenderContextMenu:De(),onSortModal:ft,onTransformModal:dt,onClose:a})}function mt(e){e.stopPropagation()}W(()=>(J(ve()),K(Re),J(O()),Kb),()=>{if(!I8(ve(),K(Re))){if(r(`parser changed, recreate editor`),D8(O())){var e=K(Re).stringify(O().json);O({json:e===void 0?void 0:ve().parse(e)})}V(Re,ve()),V(Me,Kb())}}),W(()=>J(O()),()=>{var e=T8(O());e&&console.error(`Error: `+e)}),W(()=>J(k()),()=>{k()===null&&console.warn(`selection is invalid: it is null but should be undefined`)}),W(()=>J(ve()),()=>{V(n,$0(ve().parse))}),W(()=>J(ue()),()=>{r(`mode changed to`,ue())}),h3();var ht={get:ze,set:Be,update:Ve,patch:He,select:Ue,expand:We,collapse:Ge,transform:Ke,validate:qe,acceptAutoRepair:Je,scrollTo:Ye,findElement:Ze,focus:Qe,refresh:$e,updateProps:tt,destroy:nt};return Pb(!0),wx(e,{children:(e,t)=>{var r,i=ND(),a=o3(i);V6(H(a),()=>K(Me),e=>{jb(xD(e,{get externalMode(){return ue()},get content(){return O()},get selection(){return k()},get readOnly(){return oe()},get indentation(){return se()},get tabSize(){return ce()},get truncateTextSize(){return le()},get ariaLabel(){return de()},get statusBar(){return me()},get askToFormat(){return he()},get mainMenuBar(){return fe()},get navigationBar(){return pe()},get maxDocumentSizeTextMode(){return _e()},get escapeControlCharacters(){return ge()},get escapeUnicodeCharacters(){return A()},get flattenColumns(){return j()},get parser(){return ve()},get parseMemoizeOne(){return K(n)},get validator(){return ye()},get validationParser(){return M()},get pathParser(){return N()},insideModal:!1,get onError(){return ke()},onChange:it,onChangeMode:ct,onSelect:at,get onRenderValue(){return we()},get onClassName(){return Te()},onFocus:ot,onBlur:st,get onRenderMenu(){return Ee()},get onRenderContextMenu(){return De()},onSortModal:ft,onTransformModal:dt,onJSONEditorModal:pt,$$legacy:!0}),e=>V(Pe,e),()=>K(Pe))});var o=U(a,2),s=e=>{(function(e,t){t2(t,!1);var n=B(void 0,!0),r=B(void 0,!0),i=B(void 0,!0),a=B(void 0,!0),o=Hb(`jsoneditor:SortModal`),s=$(t,`id`,9),c=$(t,`json`,9),l=$(t,`rootPath`,9),u=$(t,`onSort`,9),d=$(t,`onClose`,9),f={value:1,label:`ascending`},p=[f,{value:-1,label:`descending`}],m=`${s()}:${Xn(l())}`,h=B(kD()[m]?.selectedProperty,!0),g=B(kD()[m]?.selectedDirection||f,!0),_=B(void 0,!0);function v(){try{var e;V(_,void 0);var t=K(h)?.value||((e=K(a))==null||(e=e[0])==null?void 0:e.value)||[],n=K(g)?.value,r=sT(c(),l(),t,n);u()!==void 0&&l()!==void 0&&u()({operations:r,rootPath:l(),itemPath:t,direction:n}),d()()}catch(e){V(_,String(e))}}function y(e){e.focus()}W(()=>(J(c()),J(l())),()=>{V(n,I(c(),l()))}),W(()=>K(n),()=>{V(r,Array.isArray(K(n)))}),W(()=>(K(r),K(n)),()=>{V(i,K(r)?d8(K(n)):void 0)}),W(()=>(K(i),R9),()=>{V(a,K(i)?K(i).map(R9):void 0)}),W(()=>(kD(),K(h),K(g)),()=>{kD(kD()[m]={selectedProperty:K(h),selectedDirection:K(g)}),o(`store state in memory`,m,kD()[m])}),h3(),Pb(!0),cw(e,{get onClose(){return d()},className:`jse-sort-modal`,children:(e,t)=>{var n=MD(),i=o3(n),o=Y2(()=>K(r)?`Sort array items`:`Sort object keys`);IC(i,{get title(){return K(o)},get onClose(){return d()}});var s=H(U(i,2)),c=H(U(H(s))),u=H(U(H(c))),f=U(c),m=e=>{var t=AD();OC(H(U(H(t))),{showChevron:!0,get items(){return K(a)},get value(){return K(h)},set value(e){V(h,e)},$$legacy:!0}),Z(e,t)};Q(f,e=>{K(r),K(a),q(()=>K(r)&&K(a)&&K(a)?.length>1)&&e(m)}),OC(H(U(H(U(f)))),{showChevron:!0,clearable:!1,get items(){return p},get value(){return K(g)},set value(e){V(g,e)},$$legacy:!0});var b=U(s,2),x=H(b),S=e=>{var t=jD(),n=H(t);G(()=>S6(n,K(_))),Z(e,t)};Q(x,e=>{K(_)&&e(S)});var C=H(U(b,2));m3(()=>Y(`click`,C,v)),Q6(C,e=>y?.(e)),G(e=>{yb(u,e),C.disabled=(K(r),K(a),K(h),q(()=>!!(K(r)&&K(a)&&K(a)?.length>1)&&!K(h)))},[()=>(J(l()),J(tf),J(I9),q(()=>l()&&!tf(l())?I9(l()):`(document root)`))]),Z(e,n)},$$slots:{default:!0}}),n2()})(e,Vb(()=>K(Ie),{onClose:()=>{var e;(e=K(Ie))==null||e.onClose(),V(Ie,void 0)}}))};Q(o,e=>{K(Ie)&&e(s)});var c=U(o,2),l=e=>{NE(e,Vb(()=>K(F),{onClose:()=>{var e;(e=K(F))==null||e.onClose(),V(F,void 0)}}))};Q(c,e=>{K(F)&&e(l)});var u=U(c,2),d=e=>{(function(e,t){t2(t,!1);var n=B(void 0,!0),r=B(void 0,!0),i=B(void 0,!0),a=B(void 0,!0),o=Hb(`jsoneditor:JSONEditorModal`),s=$(t,`content`,9),c=$(t,`path`,9),l=$(t,`onPatch`,9),u=$(t,`readOnly`,9),d=$(t,`indentation`,9),f=$(t,`tabSize`,9),p=$(t,`truncateTextSize`,9),m=$(t,`mainMenuBar`,9),h=$(t,`navigationBar`,9),g=$(t,`statusBar`,9),_=$(t,`askToFormat`,9),v=$(t,`escapeControlCharacters`,9),y=$(t,`escapeUnicodeCharacters`,9),b=$(t,`maxDocumentSizeTextMode`,9),x=$(t,`flattenColumns`,9),S=$(t,`parser`,9),C=$(t,`validator`,9),w=$(t,`validationParser`,9),T=$(t,`pathParser`,9),E=$(t,`onRenderValue`,9),ee=$(t,`onClassName`,9),te=$(t,`onRenderMenu`,9),ne=$(t,`onRenderContextMenu`,9),re=$(t,`onSortModal`,9),D=$(t,`onTransformModal`,9),ie=$(t,`onClose`,9),ae=B(void 0,!0),O=B(void 0,!0),k={mode:ce(s()),content:s(),selection:void 0,relativePath:c()},oe=B([k],!0),se=B(void 0,!0);function ce(e){return D8(e)&&On(e.json)?R8.table:R8.tree}function le(){var e=kl(K(oe))?.selection;m7(e)&&K(ae).scrollTo(G7(e))}function ue(){if(o(`handleApply`),!u())try{V(se,void 0);var e=K(n).relativePath,t=K(n).content,r=[{op:`replace`,path:Xn(e),value:k8(t,S()).json}];if(K(oe).length>1){var i={json:$n(k8(K(oe)[K(oe).length-2].content,S()).json,r)},a=R(R({},K(oe)[K(oe).length-2]||k),{},{content:i});V(oe,[...K(oe).slice(0,K(oe).length-2),a]),P4(),le()}else l()(r),ie()()}catch(e){V(se,String(e))}}function de(){var e;o(`handleClose`),K(oe).length>1?(V(oe,Sd(K(oe))),P4(),(e=K(ae))==null||e.focus(),le(),V(se,void 0)):ie()()}function fe(e){o(`handleChange`,e),he(t=>R(R({},t),{},{content:e}))}function pe(e){o(`handleChangeSelection`,e),he(t=>R(R({},t),{},{selection:e}))}function me(e){o(`handleChangeMode`,e),he(t=>R(R({},t),{},{mode:e}))}function he(e){var t=e(kl(K(oe)));V(oe,[...Sd(K(oe)),t])}function ge(e){V(se,e.toString()),console.error(e)}function A(e){var t,n=e.content,r=e.path;o(`handleJSONEditorModal`,{content:n,path:r});var i={mode:ce(n),content:n,selection:void 0,relativePath:r};V(oe,[...K(oe),i]),P4(),(t=K(ae))==null||t.focus()}function _e(e){e.focus()}P6(()=>{var e;(e=K(ae))==null||e.focus()}),W(()=>K(oe),()=>{V(n,kl(K(oe))||k)}),W(()=>K(oe),()=>{V(r,K(oe).flatMap(e=>e.relativePath))}),W(()=>(K(r),I9),()=>{V(i,tf(K(r))?`(document root)`:I9(K(r)))}),W(()=>J(S()),()=>{V(a,$0(S().parse))}),h3(),Pb(!0),cw(e,{onClose:de,className:`jse-jsoneditor-modal`,get fullscreen(){return K(O)},children:(e,t)=>{var r=DD();wx(H(r),{children:(e,t)=>{var r=ED(),o=o3(r),s=Y2(()=>(K(oe),q(()=>K(oe).length>1?` (${K(oe).length})`:``)));IC(o,{get title(){return`Edit nested content ${K(s)??``}`},fullScreenButton:!0,onClose:de,get fullscreen(){return K(O)},set fullscreen(e){V(O,e)},$$legacy:!0});var c=U(H(U(o,2)),2),l=U(c,4);jb(xD(H(l),{get externalMode(){return K(n),q(()=>K(n).mode)},get content(){return K(n),q(()=>K(n).content)},get selection(){return K(n),q(()=>K(n).selection)},get readOnly(){return u()},get indentation(){return d()},get tabSize(){return f()},get truncateTextSize(){return p()},get statusBar(){return g()},get askToFormat(){return _()},get mainMenuBar(){return m()},get navigationBar(){return h()},get escapeControlCharacters(){return v()},get escapeUnicodeCharacters(){return y()},get maxDocumentSizeTextMode(){return b()},get flattenColumns(){return x()},get parser(){return S()},get parseMemoizeOne(){return K(a)},get validator(){return C()},get validationParser(){return w()},get pathParser(){return T()},insideModal:!0,onError:ge,onChange:fe,onChangeMode:me,onSelect:pe,get onRenderValue(){return E()},get onClassName(){return ee()},get onFocus(){return PE},get onBlur(){return PE},get onRenderMenu(){return te()},get onRenderContextMenu(){return ne()},get onSortModal(){return re()},get onTransformModal(){return D()},onJSONEditorModal:A,$$legacy:!0}),e=>V(ae,e),()=>K(ae));var ie=H(U(l,2)),k=e=>{var t=SD(),n=H(t);G(()=>S6(n,K(se))),Z(e,t)};Q(ie,e=>{K(se)&&e(k)});var ce=U(ie,2),le=e=>{var t=CD();Ix(H(t),{get data(){return h0}}),Y(`click`,t,de),Z(e,t)};Q(ce,e=>{K(oe),q(()=>K(oe).length>1)&&e(le)});var he=U(ce,2),j=e=>{var t=wD();m3(()=>Y(`click`,t,ue)),Q6(t,e=>_e?.(e)),Z(e,t)},ve=e=>{var t=TD();Y(`click`,t,de),Z(e,t)};Q(he,e=>{u()?e(ve,-1):e(j)}),G(()=>yb(c,K(i))),Z(e,r)},$$slots:{default:!0}}),Z(e,r)},$$slots:{default:!0}}),n2()})(e,Vb(()=>K(Fe),{onClose:()=>{var e;(e=K(Fe))==null||e.onClose(),V(Fe,void 0)}}))};Q(u,e=>{K(Fe)&&e(d)}),G(()=>r=ab(a,1,`jse-main svelte-1l55585`,null,r,{"jse-focus":K(Ne)})),Y(`keydown`,a,mt),Z(e,i)},$$slots:{default:!0}}),kb(t,`get`,ze),kb(t,`set`,Be),kb(t,`update`,Ve),kb(t,`patch`,He),kb(t,`select`,Ue),kb(t,`expand`,We),kb(t,`collapse`,Ge),kb(t,`transform`,Ke),kb(t,`validate`,qe),kb(t,`acceptAutoRepair`,Je),kb(t,`scrollTo`,Ye),kb(t,`findElement`,Ze),kb(t,`focus`,Qe),kb(t,`refresh`,$e),kb(t,`updateProps`,tt),kb(t,`destroy`,nt),n2(ht)}function FD(e){var t=C6(PD,{target:e.target,props:e.props});return t.destroy=Bv(function*(){return function(e,t){var n=T6.get(e);return n?(T6.delete(e),n(t)):Promise.resolve()}(t)}),P4(),t}var ID=i(),LD=e=>{let t=(0,_n.useRef)(null),n=(0,_n.useRef)(void 0);return(0,_n.useEffect)(()=>(t?.current&&(n.current=FD({target:t.current,props:{parser:xn,queryLanguages:[mE,dE],onRenderMenu:(e,t)=>{let r=!t.readOnly&&R8.text===t.mode&&n.current&&n.current.get().text.startsWith(`"`)&&n.current.get().text.endsWith(`"`);return e.push({type:`button`,title:`JSON.parse`,icon:{prefix:`fas`,icon:[512,512,[],``,`m320,488c0,9.5 -5.6,18.1 -14.2,21.9s-18.8,2.3 -25.8,-4.1l-80,-72c-5.1,-4.6 -7.9,-11 -7.9,-17.8s2.9,-13.3 7.9,-17.8l80,-72c7,-6.3 17.2,-7.9 25.8,-4.1s14.2,12.4 14.2,21.9l0,40l16,0c35.3,0 64,-28.7 64,-64l0,-166.7c-28.3,-12.3 -48,-40.5 -48,-73.3c0,-44.2 35.8,-80 80,-80s80,35.8 80,80c0,32.8 -19.7,61 -48,73.3l0,166.7c0,70.7 -57.3,128 -128,128l-16,0l0,40zm136,-408a24,24 0 1 0 -48,0a24,24 0 1 0 48,0zm-264,-56c0,-9.5 5.6,-18.1 14.2,-21.9s18.8,-2.3 25.8,4.1l80,72c5.1,4.6 7.9,11 7.9,17.8s-2.9,13.3 -7.9,17.8l-80,72c-7,6.3 -17.2,7.9 -25.8,4.1s-14.2,-12.4 -14.2,-21.9l0,-40l-16,0c-35.3,0 -64,28.7 -64,64l0,166.7c28.3,12.3 48,40.5 48,73.3c0,44.2 -35.8,80 -80,80s-80,-35.8 -80,-80c0,-32.8 19.7,-61 48,-73.3l0,-166.7c0,-70.7 57.3,-128 128,-128l16,0l0,-40zm-136,408a24,24 0 1 0 48,0a24,24 0 1 0 -48,0z`],iconName:`code-compare`},onClick:()=>{n.current?.updateProps({content:{text:un(n.current.get().text)}})},disabled:!r}),e}}})),()=>{n.current&&=(n.current.destroy(),void 0)}),[]),(0,_n.useEffect)(()=>{n.current?.updateProps({...e})},[e]),(0,ID.jsx)(`div`,{className:`h-full w-full`,ref:t})},RD=e=>{let t={mode:`text`,askToFormat:!1,content:{text:``}},n=e?.idx||`0`,[r,i]=g(`json-${n}`,{defaultValue:t});return(0,ID.jsx)(LD,{mode:r==null?R8.text:r.mode,content:r.content,onChange:e=>{i(t=>({...t,content:e}))},onChangeMode:e=>{i(t=>({...t,mode:e}))}})},zD=()=>{let{jsonTabs:e,activeKey:t,addJsonTab:n,removeJsonTab:r,setActiveKey:i}=Dn(),[,c]=(0,_n.useState)(0),p=()=>{let t=`${(e.length>0?Math.max(...e.map(Number)):0)+1}`;n(t),i(t)},m=a=>{let o=e.filter(e=>e!==a);r(a),localStorage.removeItem(`json-${a}`),o.length===0?(n(`0`),i(`0`)):a===t&&i(Tn(o)??`0`),c(e=>e+1)};return(0,ID.jsx)(a,{size:`wide`,fill:!0,children:(0,ID.jsxs)(f,{value:t,onValueChange:i,className:`flex min-h-0 flex-1 flex-col gap-3`,children:[(0,ID.jsxs)(`div`,{className:`flex shrink-0 items-center gap-2`,children:[(0,ID.jsx)(d,{className:`h-9 flex-wrap justify-start`,children:e.map(e=>(0,ID.jsxs)(`div`,{className:`relative flex items-center`,children:[(0,ID.jsx)(l,{value:e,className:`pr-7 pl-3`,children:`Tab ${e}`}),(0,ID.jsx)(o,{variant:`ghost`,size:`icon-xs`,"aria-label":`关闭 Tab ${e}`,className:`absolute right-1 text-muted-foreground hover:text-foreground`,onClick:t=>{t.stopPropagation(),m(e)},children:(0,ID.jsx)(s,{name:`X`,className:`h-3 w-3`})})]},e))}),(0,ID.jsx)(o,{variant:`ghost`,size:`icon-sm`,"aria-label":`新建标签页`,onClick:p,children:(0,ID.jsx)(s,{name:`Plus`})})]}),e.map(e=>(0,ID.jsx)(u,{value:e,className:`min-h-0 flex-1 overflow-hidden rounded-lg border p-2`,children:(0,ID.jsx)(RD,{idx:e})},e))]})})};export{zD as Component};