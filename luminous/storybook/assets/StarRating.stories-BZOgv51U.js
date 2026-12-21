import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,Dt as i,E as a,T as o,Tn as s,Vt as c,Wt as l,kt as u,qt as d,vn as f,x as p,yn as m}from"./chunk-VAS652SN-qLg9-_io.js";import{t as h}from"./legacy-HvDMUr81.js";import{i as g,n as _,r as v,t as y}from"./create-runtime-stories-BL1_6jJc.js";import{n as b,t as x}from"./StarRating-iRUCIRJ0.js";import{n as S,t as C}from"./ControlledStory-DPT0QN7p.js";function w(e,t){m(t,!1),a();var n=k(),r=l(n);O(r,{name:`Rated`,get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <StarRating
      {...props}
      onRate={(rating) => {
        set({ rating });
        props.onRate?.(rating);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var o=d(r,2);O(o,{name:`Unrated`,args:{rating:-1},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <StarRating
      {...props}
      onRate={(rating) => {
        set({ rating });
        props.onRate?.(rating);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var s=d(o,2);O(s,{name:`Medium`,args:{size:`md`},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <StarRating
      {...props}
      onRate={(rating) => {
        set({ rating });
        props.onRate?.(rating);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var c=d(s,2);O(c,{name:`Read-only`,args:{rating:4,onRate:void 0},parameters:{docs:{description:{story:`Without onRate the stars only display the rating.`}},__svelteCsf:{rawCode:`<StarRating {...args} />`}}}),i(e,n),f()}var T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{n(),c(),r(),h(),v(),b(),S(),p(),_(),t(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=(e,t=s,n=s)=>{C(e,{get args(){return t()},get context(){return n()},children:(e,t=s,n=s)=>{x(e,o(t,{onRate:e=>{n()({rating:e}),t().onRate?.(e)}}))},$$slots:{default:!0}})},D={title:`Primitives/StarRating`,component:x,args:{rating:3.5,size:`sm`,revealOnInteract:!1,onRate:T()},argTypes:{rating:{control:{type:`range`,min:-1,max:5,step:.5}}},parameters:{docs:{description:{component:``}}}},{Story:O}=g(D),k=u(`<!> <!> <!> <!>`,1),A=y(w,D),j=[`Rated`,`Unrated`,`Medium`,`ReadOnly`],M={name:`Rated`,...A.Rated,tags:[`svelte-csf-v5`]},N={name:`Unrated`,...A.Unrated,tags:[`svelte-csf-v5`]},P={name:`Medium`,...A.Medium,tags:[`svelte-csf-v5`]},F={name:`Read-only`,...A.ReadOnly,tags:[`svelte-csf-v5`]}})))()}I();export{P as Medium,M as Rated,F as ReadOnly,N as Unrated,j as __namedExportsOrder,D as default};