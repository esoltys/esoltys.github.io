import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ai as t,Jr as n,Sr as r,ar as i,cn as a,ei as o,gr as s,hr as c,ji as l,qr as u,rn as d,rr as f,sn as p,yr as m}from"./iframe-Dv3X0jRS.js";import{t as h}from"./legacy-C61Q1YWT.js";import{i as g,n as _,r as v,t as y}from"./create-runtime-stories-8DgUNl2a.js";import{n as b,t as x}from"./StarRating-CjcSykKy.js";import{n as S,t as C}from"./storyArgs-9dLJk1ZX.js";function w(e,t){n(t,!1),a();var i=k(),o=m(i);O(o,{name:`Rated`,get template(){return E},parameters:{__svelteCsf:{rawCode:`<StarRating
  {...args}
  onRate={(rating) => {
    updateArgs(context, { rating });
    args.onRate?.(rating);
  }}
/>`}}});var s=r(o,2);O(s,{name:`Unrated`,args:{rating:-1},get template(){return E},parameters:{__svelteCsf:{rawCode:`<StarRating
  {...args}
  onRate={(rating) => {
    updateArgs(context, { rating });
    args.onRate?.(rating);
  }}
/>`}}});var c=r(s,2);O(c,{name:`Medium`,args:{size:`md`},get template(){return E},parameters:{__svelteCsf:{rawCode:`<StarRating
  {...args}
  onRate={(rating) => {
    updateArgs(context, { rating });
    args.onRate?.(rating);
  }}
/>`}}});var l=r(c,2);O(l,{name:`Read-only`,args:{rating:4,onRate:void 0},parameters:{docs:{description:{story:`Without onRate the stars only display the rating.`}},__svelteCsf:{rawCode:`<StarRating {...args} />`}}}),f(e,i),u()}var T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{t(),s(),c(),h(),v(),b(),C(),d(),_(),l(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=(e,t=o,n=o)=>{x(e,p(t,{onRate:e=>{S(n(),{rating:e}),t().onRate?.(e)}}))},D={title:`Primitives/StarRating`,component:x,args:{rating:3.5,size:`sm`,revealOnInteract:!1,onRate:T()},argTypes:{rating:{control:{type:`range`,min:-1,max:5,step:.5}}},parameters:{docs:{description:{component:``}}}},{Story:O}=g(D),k=i(`<!> <!> <!> <!>`,1),A=y(w,D),j=[`Rated`,`Unrated`,`Medium`,`ReadOnly`],M={name:`Rated`,...A.Rated,tags:[`svelte-csf-v5`]},N={name:`Unrated`,...A.Unrated,tags:[`svelte-csf-v5`]},P={name:`Medium`,...A.Medium,tags:[`svelte-csf-v5`]},F={name:`Read-only`,...A.ReadOnly,tags:[`svelte-csf-v5`]}})))()}I();export{P as Medium,M as Rated,F as ReadOnly,N as Unrated,j as __namedExportsOrder,D as default};