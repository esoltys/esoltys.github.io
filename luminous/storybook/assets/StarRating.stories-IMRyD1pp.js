import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$r as t,Ai as n,Kr as r,cn as i,hr as a,ir as o,ki as s,mr as c,nr as l,qr as u,rn as d,sn as f,vr as p,xr as m}from"./iframe-cw9Pu9NF.js";import{i as h,n as g,o as _,r as v,t as y}from"./create-runtime-stories-BNkHV134.js";import{n as b,t as x}from"./StarRating-BHT2veUy.js";import{n as S,t as C}from"./storyArgs-CZMM2e5t.js";function w(e,t){u(t,!1),i();var n=k(),a=p(n);O(a,{name:`Rated`,get template(){return E},parameters:{__svelteCsf:{rawCode:`<StarRating
  {...args}
  onRate={(rating) => {
    updateArgs(context, { rating });
    args.onRate?.(rating);
  }}
/>`}}});var o=m(a,2);O(o,{name:`Unrated`,args:{rating:-1},get template(){return E},parameters:{__svelteCsf:{rawCode:`<StarRating
  {...args}
  onRate={(rating) => {
    updateArgs(context, { rating });
    args.onRate?.(rating);
  }}
/>`}}});var s=m(o,2);O(s,{name:`Medium`,args:{size:`md`},get template(){return E},parameters:{__svelteCsf:{rawCode:`<StarRating
  {...args}
  onRate={(rating) => {
    updateArgs(context, { rating });
    args.onRate?.(rating);
  }}
/>`}}});var c=m(s,2);O(c,{name:`Read-only`,args:{rating:4,onRate:void 0},parameters:{docs:{description:{story:`Without onRate the stars only display the rating.`}},__svelteCsf:{rawCode:`<StarRating {...args} />`}}}),l(e,n),r()}var T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{s(),a(),c(),_(),v(),b(),C(),d(),g(),n(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=(e,n=t,r=t)=>{x(e,f(n,{onRate:e=>{S(r(),{rating:e}),n().onRate?.(e)}}))},D={title:`Primitives/StarRating`,component:x,args:{rating:3.5,size:`sm`,revealOnInteract:!1,onRate:T()},argTypes:{rating:{control:{type:`range`,min:-1,max:5,step:.5}}},parameters:{docs:{description:{component:``}}}},{Story:O}=h(D),k=o(`<!> <!> <!> <!>`,1),A=y(w,D),j=[`Rated`,`Unrated`,`Medium`,`ReadOnly`],M={name:`Rated`,...A.Rated,tags:[`svelte-csf-v5`]},N={name:`Unrated`,...A.Unrated,tags:[`svelte-csf-v5`]},P={name:`Medium`,...A.Medium,tags:[`svelte-csf-v5`]},F={name:`Read-only`,...A.ReadOnly,tags:[`svelte-csf-v5`]}})))()}I();export{P as Medium,M as Rated,F as ReadOnly,N as Unrated,j as __namedExportsOrder,D as default};