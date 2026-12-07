import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Cr as t,Er as n,Ni as r,Pi as i,Xr as a,Zr as o,br as s,cn as c,fn as l,lr as u,pn as d,ri as f,sr as p,yr as m}from"./iframe-ts77997Y.js";import{i as h,n as g,o as _,r as v,t as y}from"./create-runtime-stories-CCkNnT4-.js";import{n as b,t as x}from"./HeartToggle-Dj7mDU5U.js";import{n as S,t as C}from"./storyArgs-D1s9N67C.js";function w(e,r){o(r,!1),d();var i=k(),s=t(i);O(s,{name:`Neutral`,get template(){return E},parameters:{__svelteCsf:{rawCode:`<HeartToggle
  {...args}
  onSetLoved={(loved) => {
    updateArgs(context, { loved });
    args.onSetLoved?.(loved);
  }}
/>`}}});var c=n(s,2);O(c,{name:`Loved`,args:{loved:1},get template(){return E},parameters:{__svelteCsf:{rawCode:`<HeartToggle
  {...args}
  onSetLoved={(loved) => {
    updateArgs(context, { loved });
    args.onSetLoved?.(loved);
  }}
/>`}}});var l=n(c,2);O(l,{name:`Hated`,args:{loved:-1},get template(){return E},parameters:{__svelteCsf:{rawCode:`<HeartToggle
  {...args}
  onSetLoved={(loved) => {
    updateArgs(context, { loved });
    args.onSetLoved?.(loved);
  }}
/>`}}});var u=n(l,2);O(u,{name:`Reduced motion`,globals:{reducedMotion:`reduce`},get template(){return E},parameters:{docs:{description:{story:`With reduced motion, loving a song still answers the click, but gently:
the heart fades up over 150ms instead of pulsing, and the burst ring is
left out. Fewer and gentler, never zero (docs/UI_CONVENTIONS.md).`}},__svelteCsf:{rawCode:`<HeartToggle
  {...args}
  onSetLoved={(loved) => {
    updateArgs(context, { loved });
    args.onSetLoved?.(loved);
  }}
/>`}}}),p(e,i),a()}var T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{r(),s(),m(),_(),v(),b(),C(),c(),g(),i(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=(e,t=f,n=f)=>{x(e,l(t,{onSetLoved:e=>{S(n(),{loved:e}),t().onSetLoved?.(e)}}))},D={title:`Primitives/HeartToggle`,component:x,args:{loved:0,sizeClass:`w-6 h-6`,onSetLoved:T()},argTypes:{loved:{control:`inline-radio`,options:[1,0,-1]}},parameters:{docs:{description:{component:``}}}},{Story:O}=h(D),k=u(`<!> <!> <!> <!>`,1),A=y(w,D),j=[`Neutral`,`Loved`,`Hated`,`ReducedMotion`],M={name:`Neutral`,...A.Neutral,tags:[`svelte-csf-v5`]},N={name:`Loved`,...A.Loved,tags:[`svelte-csf-v5`]},P={name:`Hated`,...A.Hated,tags:[`svelte-csf-v5`]},F={name:`Reduced motion`,...A.ReducedMotion,tags:[`svelte-csf-v5`]}})))()}I();export{P as Hated,N as Loved,M as Neutral,F as ReducedMotion,j as __namedExportsOrder,D as default};