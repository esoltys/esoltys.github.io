import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Cr as t,Er as n,Ni as r,Pi as i,Xr as a,Zr as o,br as s,cn as c,fn as l,lr as u,pn as d,ri as f,sr as p,yr as m}from"./iframe-CkhF3MVK.js";import{i as h,n as g,o as _,r as v,t as y}from"./create-runtime-stories-CoMQzrXi.js";import{n as b,t as x}from"./StarRating-NXQ8zG5k.js";import{n as S,t as C}from"./storyArgs-CYtigZAX.js";function w(e,r){o(r,!1),d();var i=k(),s=t(i);O(s,{name:`Rated`,get template(){return E},parameters:{__svelteCsf:{rawCode:`<StarRating
  {...args}
  onRate={(rating) => {
    updateArgs(context, { rating });
    args.onRate?.(rating);
  }}
/>`}}});var c=n(s,2);O(c,{name:`Unrated`,args:{rating:-1},get template(){return E},parameters:{__svelteCsf:{rawCode:`<StarRating
  {...args}
  onRate={(rating) => {
    updateArgs(context, { rating });
    args.onRate?.(rating);
  }}
/>`}}});var l=n(c,2);O(l,{name:`Medium`,args:{size:`md`},get template(){return E},parameters:{__svelteCsf:{rawCode:`<StarRating
  {...args}
  onRate={(rating) => {
    updateArgs(context, { rating });
    args.onRate?.(rating);
  }}
/>`}}});var u=n(l,2);O(u,{name:`Read-only`,args:{rating:4,onRate:void 0},parameters:{docs:{description:{story:`Without onRate the stars only display the rating.`}},__svelteCsf:{rawCode:`<StarRating {...args} />`}}}),p(e,i),a()}var T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{r(),s(),m(),_(),v(),b(),C(),c(),g(),i(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=(e,t=f,n=f)=>{x(e,l(t,{onRate:e=>{S(n(),{rating:e}),t().onRate?.(e)}}))},D={title:`Primitives/StarRating`,component:x,args:{rating:3.5,size:`sm`,revealOnInteract:!1,onRate:T()},argTypes:{rating:{control:{type:`range`,min:-1,max:5,step:.5}}},parameters:{docs:{description:{component:``}}}},{Story:O}=h(D),k=u(`<!> <!> <!> <!>`,1),A=y(w,D),j=[`Rated`,`Unrated`,`Medium`,`ReadOnly`],M={name:`Rated`,...A.Rated,tags:[`svelte-csf-v5`]},N={name:`Unrated`,...A.Unrated,tags:[`svelte-csf-v5`]},P={name:`Medium`,...A.Medium,tags:[`svelte-csf-v5`]},F={name:`Read-only`,...A.ReadOnly,tags:[`svelte-csf-v5`]}})))()}I();export{P as Medium,M as Rated,F as ReadOnly,N as Unrated,j as __namedExportsOrder,D as default};