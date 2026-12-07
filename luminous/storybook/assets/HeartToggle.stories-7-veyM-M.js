import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ai as t,Jr as n,Sr as r,ar as i,cn as a,ei as o,gr as s,hr as c,ji as l,qr as u,rn as d,rr as f,sn as p,yr as m}from"./iframe-Dv3X0jRS.js";import{t as h}from"./legacy-C61Q1YWT.js";import{i as g,n as _,r as v,t as y}from"./create-runtime-stories-8DgUNl2a.js";import{n as b,t as x}from"./HeartToggle-tauiaKLv.js";import{n as S,t as C}from"./storyArgs-9dLJk1ZX.js";function w(e,t){n(t,!1),a();var i=k(),o=m(i);O(o,{name:`Neutral`,get template(){return E},parameters:{__svelteCsf:{rawCode:`<HeartToggle
  {...args}
  onSetLoved={(loved) => {
    updateArgs(context, { loved });
    args.onSetLoved?.(loved);
  }}
/>`}}});var s=r(o,2);O(s,{name:`Loved`,args:{loved:1},get template(){return E},parameters:{__svelteCsf:{rawCode:`<HeartToggle
  {...args}
  onSetLoved={(loved) => {
    updateArgs(context, { loved });
    args.onSetLoved?.(loved);
  }}
/>`}}});var c=r(s,2);O(c,{name:`Hated`,args:{loved:-1},get template(){return E},parameters:{__svelteCsf:{rawCode:`<HeartToggle
  {...args}
  onSetLoved={(loved) => {
    updateArgs(context, { loved });
    args.onSetLoved?.(loved);
  }}
/>`}}});var l=r(c,2);O(l,{name:`Reduced motion`,globals:{reducedMotion:`reduce`},get template(){return E},parameters:{docs:{description:{story:`With reduced motion, loving a song still answers the click, but gently:
the heart fades up over 150ms instead of pulsing, and the burst ring is
left out. Fewer and gentler, never zero (docs/UI_CONVENTIONS.md).`}},__svelteCsf:{rawCode:`<HeartToggle
  {...args}
  onSetLoved={(loved) => {
    updateArgs(context, { loved });
    args.onSetLoved?.(loved);
  }}
/>`}}}),f(e,i),u()}var T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{t(),s(),c(),h(),v(),b(),C(),d(),_(),l(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=(e,t=o,n=o)=>{x(e,p(t,{onSetLoved:e=>{S(n(),{loved:e}),t().onSetLoved?.(e)}}))},D={title:`Primitives/HeartToggle`,component:x,args:{loved:0,sizeClass:`w-6 h-6`,onSetLoved:T()},argTypes:{loved:{control:`inline-radio`,options:[1,0,-1]}},parameters:{docs:{description:{component:``}}}},{Story:O}=g(D),k=i(`<!> <!> <!> <!>`,1),A=y(w,D),j=[`Neutral`,`Loved`,`Hated`,`ReducedMotion`],M={name:`Neutral`,...A.Neutral,tags:[`svelte-csf-v5`]},N={name:`Loved`,...A.Loved,tags:[`svelte-csf-v5`]},P={name:`Hated`,...A.Hated,tags:[`svelte-csf-v5`]},F={name:`Reduced motion`,...A.ReducedMotion,tags:[`svelte-csf-v5`]}})))()}I();export{P as Hated,N as Loved,M as Neutral,F as ReducedMotion,j as __namedExportsOrder,D as default};