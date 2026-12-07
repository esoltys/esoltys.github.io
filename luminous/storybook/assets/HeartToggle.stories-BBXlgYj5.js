import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ni as t,Pi as n,Sr as r,Tr as i,Xr as a,Zr as o,cr as s,dn as c,fn as l,or as u,ri as d,sn as f,vr as p,yr as m}from"./iframe-C3uOUVck.js";import{i as h,n as g,o as _,r as v,t as y}from"./create-runtime-stories-B1mwbsbQ.js";import{n as b,t as x}from"./HeartToggle-U2lf3hdN.js";import{n as S,t as C}from"./storyArgs-Ba8frNRI.js";function w(e,t){o(t,!1),l();var n=k(),s=r(n);O(s,{name:`Neutral`,get template(){return E},parameters:{__svelteCsf:{rawCode:`<HeartToggle
  {...args}
  onSetLoved={(loved) => {
    updateArgs(context, { loved });
    args.onSetLoved?.(loved);
  }}
/>`}}});var c=i(s,2);O(c,{name:`Loved`,args:{loved:1},get template(){return E},parameters:{__svelteCsf:{rawCode:`<HeartToggle
  {...args}
  onSetLoved={(loved) => {
    updateArgs(context, { loved });
    args.onSetLoved?.(loved);
  }}
/>`}}});var d=i(c,2);O(d,{name:`Hated`,args:{loved:-1},get template(){return E},parameters:{__svelteCsf:{rawCode:`<HeartToggle
  {...args}
  onSetLoved={(loved) => {
    updateArgs(context, { loved });
    args.onSetLoved?.(loved);
  }}
/>`}}});var f=i(d,2);O(f,{name:`Reduced motion`,globals:{reducedMotion:`reduce`},get template(){return E},parameters:{docs:{description:{story:`With reduced motion, loving a song still answers the click, but gently:
the heart fades up over 150ms instead of pulsing, and the burst ring is
left out. Fewer and gentler, never zero (docs/UI_CONVENTIONS.md).`}},__svelteCsf:{rawCode:`<HeartToggle
  {...args}
  onSetLoved={(loved) => {
    updateArgs(context, { loved });
    args.onSetLoved?.(loved);
  }}
/>`}}}),u(e,n),a()}var T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{t(),m(),p(),_(),v(),b(),C(),f(),g(),n(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=(e,t=d,n=d)=>{x(e,c(t,{onSetLoved:e=>{S(n(),{loved:e}),t().onSetLoved?.(e)}}))},D={title:`Primitives/HeartToggle`,component:x,args:{loved:0,sizeClass:`w-6 h-6`,onSetLoved:T()},argTypes:{loved:{control:`inline-radio`,options:[1,0,-1]}},parameters:{docs:{description:{component:``}}}},{Story:O}=h(D),k=s(`<!> <!> <!> <!>`,1),A=y(w,D),j=[`Neutral`,`Loved`,`Hated`,`ReducedMotion`],M={name:`Neutral`,...A.Neutral,tags:[`svelte-csf-v5`]},N={name:`Loved`,...A.Loved,tags:[`svelte-csf-v5`]},P={name:`Hated`,...A.Hated,tags:[`svelte-csf-v5`]},F={name:`Reduced motion`,...A.ReducedMotion,tags:[`svelte-csf-v5`]}})))()}I();export{P as Hated,N as Loved,M as Neutral,F as ReducedMotion,j as __namedExportsOrder,D as default};