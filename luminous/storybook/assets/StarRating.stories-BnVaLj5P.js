import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{E as r,Fn as i,Ht as a,Kt as o,On as s,T as c,Ut as l,Yt as u,jt as d,kn as f,kt as p,x as m}from"./chunk-VAS652SN-DdZvzr1T.js";import{t as h}from"./legacy-dlQcSQW7.js";import{i as g,n as _,r as v,t as y}from"./create-runtime-stories-DTen29TA.js";import{n as b,t as x}from"./StarRating-BQrZUMbM.js";import{n as S,t as C}from"./ControlledStory-B0AycP1S.js";function w(e,t){f(t,!1),r();var n=k(),i=o(n);O(i,{name:`Rated`,get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <StarRating
      {...props}
      onRate={(rating) => {
        set({ rating });
        props.onRate?.(rating);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var a=u(i,2);O(a,{name:`Unrated`,args:{rating:-1},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <StarRating
      {...props}
      onRate={(rating) => {
        set({ rating });
        props.onRate?.(rating);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var c=u(a,2);O(c,{name:`Medium`,args:{size:`md`},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <StarRating
      {...props}
      onRate={(rating) => {
        set({ rating });
        props.onRate?.(rating);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var l=u(c,2);O(l,{name:`Read-only`,args:{rating:4,onRate:void 0},parameters:{docs:{description:{story:`Without onRate the stars only display the rating.`}},__svelteCsf:{rawCode:`<StarRating {...args} />`}}}),p(e,n),s()}var T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{n(),l(),a(),h(),v(),b(),S(),m(),_(),t(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=(e,t=i,n=i)=>{C(e,{get args(){return t()},get context(){return n()},children:(e,t=i,n=i)=>{x(e,c(t,{onRate:e=>{n()({rating:e}),t().onRate?.(e)}}))},$$slots:{default:!0}})},D={title:`Primitives/StarRating`,component:x,args:{rating:3.5,size:`sm`,revealOnInteract:!1,onRate:T()},argTypes:{rating:{control:{type:`range`,min:-1,max:5,step:.5}}},parameters:{docs:{description:{component:``}}}},{Story:O}=g(D),k=d(`<!> <!> <!> <!>`,1),A=y(w,D),j=[`Rated`,`Unrated`,`Medium`,`ReadOnly`],M={name:`Rated`,...A.Rated,tags:[`svelte-csf-v5`]},N={name:`Unrated`,...A.Unrated,tags:[`svelte-csf-v5`]},P={name:`Medium`,...A.Medium,tags:[`svelte-csf-v5`]},F={name:`Read-only`,...A.ReadOnly,tags:[`svelte-csf-v5`]}})))()}I();export{P as Medium,M as Rated,F as ReadOnly,N as Unrated,j as __namedExportsOrder,D as default};