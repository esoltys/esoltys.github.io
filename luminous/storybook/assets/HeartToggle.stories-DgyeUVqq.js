import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{Dt as r,E as i,Gt as a,Ht as o,Rt as s,T as c,Tt as l,_n as u,vn as d,wn as f,x as p,zt as m}from"./chunk-VAS652SN-B0tPWUwQ.js";import{t as h}from"./legacy-H2ZE6CHP.js";import{i as g,n as _,r as v,t as y}from"./create-runtime-stories-B1QdlfdD.js";import{n as b,t as x}from"./HeartToggle-DUUyTmVK.js";import{n as S,t as C}from"./storyArgs-C5AEKO4Y.js";function w(e,t){d(t,!1),i();var n=k(),r=o(n);O(r,{name:`Neutral`,get template(){return E},parameters:{__svelteCsf:{rawCode:`<HeartToggle
  {...args}
  onSetLoved={(loved) => {
    updateArgs(context, { loved });
    args.onSetLoved?.(loved);
  }}
/>`}}});var s=a(r,2);O(s,{name:`Loved`,args:{loved:1},get template(){return E},parameters:{__svelteCsf:{rawCode:`<HeartToggle
  {...args}
  onSetLoved={(loved) => {
    updateArgs(context, { loved });
    args.onSetLoved?.(loved);
  }}
/>`}}});var c=a(s,2);O(c,{name:`Hated`,args:{loved:-1},get template(){return E},parameters:{__svelteCsf:{rawCode:`<HeartToggle
  {...args}
  onSetLoved={(loved) => {
    updateArgs(context, { loved });
    args.onSetLoved?.(loved);
  }}
/>`}}});var f=a(c,2);O(f,{name:`Reduced motion`,globals:{reducedMotion:`reduce`},get template(){return E},parameters:{docs:{description:{story:`With reduced motion, loving a song still answers the click, but gently:
the heart fades up over 150ms instead of pulsing, and the burst ring is
left out. Fewer and gentler, never zero (docs/UI_CONVENTIONS.md).`}},__svelteCsf:{rawCode:`<HeartToggle
  {...args}
  onSetLoved={(loved) => {
    updateArgs(context, { loved });
    args.onSetLoved?.(loved);
  }}
/>`}}}),l(e,n),u()}var T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{n(),m(),s(),h(),v(),b(),C(),p(),_(),t(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=(e,t=f,n=f)=>{x(e,c(t,{onSetLoved:e=>{S(n(),{loved:e}),t().onSetLoved?.(e)}}))},D={title:`Primitives/HeartToggle`,component:x,args:{loved:0,sizeClass:`w-6 h-6`,onSetLoved:T()},argTypes:{loved:{control:`inline-radio`,options:[1,0,-1]}},parameters:{docs:{description:{component:``}}}},{Story:O}=g(D),k=r(`<!> <!> <!> <!>`,1),A=y(w,D),j=[`Neutral`,`Loved`,`Hated`,`ReducedMotion`],M={name:`Neutral`,...A.Neutral,tags:[`svelte-csf-v5`]},N={name:`Loved`,...A.Loved,tags:[`svelte-csf-v5`]},P={name:`Hated`,...A.Hated,tags:[`svelte-csf-v5`]},F={name:`Reduced motion`,...A.ReducedMotion,tags:[`svelte-csf-v5`]}})))()}I();export{P as Hated,N as Loved,M as Neutral,F as ReducedMotion,j as __namedExportsOrder,D as default};