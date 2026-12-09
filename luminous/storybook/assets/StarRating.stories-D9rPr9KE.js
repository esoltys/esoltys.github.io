import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{Dt as r,E as i,Gt as a,Ht as o,Rt as s,T as c,Tt as l,_n as u,vn as d,wn as f,x as p,zt as m}from"./chunk-VAS652SN-B0tPWUwQ.js";import{t as h}from"./legacy-H2ZE6CHP.js";import{i as g,n as _,r as v,t as y}from"./create-runtime-stories-B1QdlfdD.js";import{n as b,t as x}from"./StarRating-BxFm0ShA.js";import{n as S,t as C}from"./ControlledStory-k6o_HlPC.js";function w(e,t){d(t,!1),i();var n=k(),r=o(n);O(r,{name:`Rated`,get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <StarRating
      {...props}
      onRate={(rating) => {
        set({ rating });
        props.onRate?.(rating);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var s=a(r,2);O(s,{name:`Unrated`,args:{rating:-1},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <StarRating
      {...props}
      onRate={(rating) => {
        set({ rating });
        props.onRate?.(rating);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var c=a(s,2);O(c,{name:`Medium`,args:{size:`md`},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <StarRating
      {...props}
      onRate={(rating) => {
        set({ rating });
        props.onRate?.(rating);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var f=a(c,2);O(f,{name:`Read-only`,args:{rating:4,onRate:void 0},parameters:{docs:{description:{story:`Without onRate the stars only display the rating.`}},__svelteCsf:{rawCode:`<StarRating {...args} />`}}}),l(e,n),u()}var T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{n(),m(),s(),h(),v(),b(),S(),p(),_(),t(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=(e,t=f,n=f)=>{C(e,{get args(){return t()},get context(){return n()},children:(e,t=f,n=f)=>{x(e,c(t,{onRate:e=>{n()({rating:e}),t().onRate?.(e)}}))},$$slots:{default:!0}})},D={title:`Primitives/StarRating`,component:x,args:{rating:3.5,size:`sm`,revealOnInteract:!1,onRate:T()},argTypes:{rating:{control:{type:`range`,min:-1,max:5,step:.5}}},parameters:{docs:{description:{component:``}}}},{Story:O}=g(D),k=r(`<!> <!> <!> <!>`,1),A=y(w,D),j=[`Rated`,`Unrated`,`Medium`,`ReadOnly`],M={name:`Rated`,...A.Rated,tags:[`svelte-csf-v5`]},N={name:`Unrated`,...A.Unrated,tags:[`svelte-csf-v5`]},P={name:`Medium`,...A.Medium,tags:[`svelte-csf-v5`]},F={name:`Read-only`,...A.ReadOnly,tags:[`svelte-csf-v5`]}})))()}I();export{P as Medium,M as Rated,F as ReadOnly,N as Unrated,j as __namedExportsOrder,D as default};