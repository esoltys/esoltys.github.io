import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$r as t,Ai as n,Kr as r,cn as i,hr as a,ir as o,ki as s,mr as c,nr as l,qr as u,rn as d,sn as f,vr as p,xr as m}from"./iframe-cw9Pu9NF.js";import{i as h,n as g,o as _,r as v,t as y}from"./create-runtime-stories-BNkHV134.js";import{n as b,t as x}from"./HeartToggle-D3xyOJLQ.js";import{n as S,t as C}from"./storyArgs-CZMM2e5t.js";function w(e,t){u(t,!1),i();var n=k(),a=p(n);O(a,{name:`Neutral`,get template(){return E},parameters:{__svelteCsf:{rawCode:`<HeartToggle
  {...args}
  onSetLoved={(loved) => {
    updateArgs(context, { loved });
    args.onSetLoved?.(loved);
  }}
/>`}}});var o=m(a,2);O(o,{name:`Loved`,args:{loved:1},get template(){return E},parameters:{__svelteCsf:{rawCode:`<HeartToggle
  {...args}
  onSetLoved={(loved) => {
    updateArgs(context, { loved });
    args.onSetLoved?.(loved);
  }}
/>`}}});var s=m(o,2);O(s,{name:`Hated`,args:{loved:-1},get template(){return E},parameters:{__svelteCsf:{rawCode:`<HeartToggle
  {...args}
  onSetLoved={(loved) => {
    updateArgs(context, { loved });
    args.onSetLoved?.(loved);
  }}
/>`}}});var c=m(s,2);O(c,{name:`Reduced motion`,globals:{reducedMotion:`reduce`},get template(){return E},parameters:{docs:{description:{story:`With reduced motion, loving a song still answers the click, but gently:
the heart fades up over 150ms instead of pulsing, and the burst ring is
left out. Fewer and gentler, never zero (docs/UI_CONVENTIONS.md).`}},__svelteCsf:{rawCode:`<HeartToggle
  {...args}
  onSetLoved={(loved) => {
    updateArgs(context, { loved });
    args.onSetLoved?.(loved);
  }}
/>`}}}),l(e,n),r()}var T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{s(),a(),c(),_(),v(),b(),C(),d(),g(),n(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=(e,n=t,r=t)=>{x(e,f(n,{onSetLoved:e=>{S(r(),{loved:e}),n().onSetLoved?.(e)}}))},D={title:`Primitives/HeartToggle`,component:x,args:{loved:0,sizeClass:`w-6 h-6`,onSetLoved:T()},argTypes:{loved:{control:`inline-radio`,options:[1,0,-1]}},parameters:{docs:{description:{component:``}}}},{Story:O}=h(D),k=o(`<!> <!> <!> <!>`,1),A=y(w,D),j=[`Neutral`,`Loved`,`Hated`,`ReducedMotion`],M={name:`Neutral`,...A.Neutral,tags:[`svelte-csf-v5`]},N={name:`Loved`,...A.Loved,tags:[`svelte-csf-v5`]},P={name:`Hated`,...A.Hated,tags:[`svelte-csf-v5`]},F={name:`Reduced motion`,...A.ReducedMotion,tags:[`svelte-csf-v5`]}})))()}I();export{P as Hated,N as Loved,M as Neutral,F as ReducedMotion,j as __namedExportsOrder,D as default};