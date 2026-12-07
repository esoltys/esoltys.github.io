import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ni as t,Pi as n,Sr as r,Tr as i,Xr as a,Zr as o,cr as s,dn as c,fn as l,or as u,ri as d,sn as f,vr as p,yr as m}from"./iframe-BDUWg3E7.js";import{i as h,n as g,o as _,r as v,t as y}from"./create-runtime-stories-8FDVhYra.js";import{n as b,t as x}from"./StarRating-C1mmIr2x.js";import{n as S,t as C}from"./storyArgs-BEDqySDO.js";function w(e,t){o(t,!1),l();var n=k(),s=r(n);O(s,{name:`Rated`,get template(){return E},parameters:{__svelteCsf:{rawCode:`<StarRating
  {...args}
  onRate={(rating) => {
    updateArgs(context, { rating });
    args.onRate?.(rating);
  }}
/>`}}});var c=i(s,2);O(c,{name:`Unrated`,args:{rating:-1},get template(){return E},parameters:{__svelteCsf:{rawCode:`<StarRating
  {...args}
  onRate={(rating) => {
    updateArgs(context, { rating });
    args.onRate?.(rating);
  }}
/>`}}});var d=i(c,2);O(d,{name:`Medium`,args:{size:`md`},get template(){return E},parameters:{__svelteCsf:{rawCode:`<StarRating
  {...args}
  onRate={(rating) => {
    updateArgs(context, { rating });
    args.onRate?.(rating);
  }}
/>`}}});var f=i(d,2);O(f,{name:`Read-only`,args:{rating:4,onRate:void 0},parameters:{docs:{description:{story:`Without onRate the stars only display the rating.`}},__svelteCsf:{rawCode:`<StarRating {...args} />`}}}),u(e,n),a()}var T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{t(),m(),p(),_(),v(),b(),C(),f(),g(),n(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=(e,t=d,n=d)=>{x(e,c(t,{onRate:e=>{S(n(),{rating:e}),t().onRate?.(e)}}))},D={title:`Primitives/StarRating`,component:x,args:{rating:3.5,size:`sm`,revealOnInteract:!1,onRate:T()},argTypes:{rating:{control:{type:`range`,min:-1,max:5,step:.5}}},parameters:{docs:{description:{component:``}}}},{Story:O}=h(D),k=s(`<!> <!> <!> <!>`,1),A=y(w,D),j=[`Rated`,`Unrated`,`Medium`,`ReadOnly`],M={name:`Rated`,...A.Rated,tags:[`svelte-csf-v5`]},N={name:`Unrated`,...A.Unrated,tags:[`svelte-csf-v5`]},P={name:`Medium`,...A.Medium,tags:[`svelte-csf-v5`]},F={name:`Read-only`,...A.ReadOnly,tags:[`svelte-csf-v5`]}})))()}I();export{P as Medium,M as Rated,F as ReadOnly,N as Unrated,j as __namedExportsOrder,D as default};