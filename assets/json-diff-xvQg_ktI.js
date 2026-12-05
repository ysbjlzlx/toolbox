import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{r as t,t as n}from"./LanguageSelect-WWYdG-lU.js";import{f as r,t as i}from"./vendor-F1Mmt3pC.js";import{t as a}from"./PageContainer-DvkNdlAS.js";import{n as o,r as s,t as c}from"./middleware-D8rY2Ejf.js";var l=e(r()),u=s()(o(e=>({original:`one
twod
three
four
five`,modified:`one
Twod
Three
four
fiveSix`,language:`json`,setOriginal:t=>e(()=>({original:t})),setModified:t=>e(()=>({modified:t})),setLanguage:t=>e(()=>({language:t}))}),{name:`json-diff`,storage:c(()=>localStorage)})),d=i(),f=()=>{let e=(0,l.useRef)(void 0),r=(0,l.useRef)(void 0),{original:i,modified:o,language:s,setOriginal:c,setModified:f,setLanguage:p}=u();return(0,d.jsxs)(a,{size:`wide`,fill:!0,className:`gap-3`,children:[(0,d.jsx)(`div`,{className:`shrink-0`,children:(0,d.jsx)(n,{value:s,onChange:p})}),(0,d.jsx)(`div`,{className:`min-h-0 flex-1 overflow-hidden rounded-lg border`,children:(0,d.jsx)(t,{language:s,onMount:(t,n)=>{e.current=t,r.current=n;let a=t.getOriginalEditor();a.setValue(i||``),a.onDidChangeModelContent(()=>{c(a.getValue())});let s=t.getModifiedEditor();s.setValue(o||``),s.onDidChangeModelContent(()=>{f(s.getValue())}),n.languages.json.jsonDefaults.setDiagnosticsOptions({allowComments:!0})},options:{originalEditable:!0,readOnly:!1}})})]})};export{f as Component};