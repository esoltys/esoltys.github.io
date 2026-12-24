import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as e,t}from"./runtime-qj21A76v.js";import{E,Fn as g,Ht as a,Kt as o,On as s,T,Ut as l,Yt as u,jt as d,kn as f,kt as p,x}from"./chunk-VAS652SN-U4Ajizl6.js";import{t as h}from"./legacy-CnYzTdq3.js";import{i,n as _,r,t as y}from"./create-runtime-stories-BfdWdcGU.js";import{n as b,t as m}from"./StarRating-BWWFjMTe.js";import{n as S,t as C}from"./ControlledStory-BUoUL5ca.js";function w(n,e){f(e,!1),E();var t=k(),g=o(t);O(g,{name:`Rated`,get template(){return v},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <StarRating
      {...props}
      onRate={(rating) => {
        set({ rating });
        props.onRate?.(rating);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var a=u(g,2);O(a,{name:`Unrated`,args:{rating:-1},get template(){return v},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <StarRating
      {...props}
      onRate={(rating) => {
        set({ rating });
        props.onRate?.(rating);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var T=u(a,2);O(T,{name:`Medium`,args:{size:`md`},get template(){return v},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <StarRating
      {...props}
      onRate={(rating) => {
        set({ rating });
        props.onRate?.(rating);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var l=u(T,2);O(l,{name:`Read-only`,args:{rating:4,onRate:void 0},parameters:{docs:{description:{story:`Without onRate the stars only display the rating.`}},__svelteCsf:{rawCode:`<StarRating {...args} />`}}}),p(n,t),s()}var c,v,D,O,k,A,j,M,N,P,F;function I(){return(I=n((()=>{t(),l(),a(),h(),r(),b(),S(),x(),_(),e(),{fn:c}=__STORYBOOK_MODULE_TEST__,v=(n,e=g,t=g)=>{C(n,{get args(){return e()},get context(){return t()},children:(n,e=g,t=g)=>{m(n,T(e,{onRate:n=>{t()({rating:n}),e().onRate?.(n)}}))},$$slots:{default:!0}})},D={title:`Primitives/StarRating`,component:m,args:{rating:3.5,size:`sm`,revealOnInteract:!1,onRate:c()},argTypes:{rating:{control:{type:`range`,min:-1,max:5,step:.5}}},parameters:{docs:{description:{component:``}}}},{Story:O}=i(D),k=d(`<!> <!> <!> <!>`,1),A=y(w,D),j=[`Rated`,`Unrated`,`Medium`,`ReadOnly`],M={name:`Rated`,...A.Rated,tags:[`svelte-csf-v5`]},N={name:`Unrated`,...A.Unrated,tags:[`svelte-csf-v5`]},P={name:`Medium`,...A.Medium,tags:[`svelte-csf-v5`]},F={name:`Read-only`,...A.ReadOnly,tags:[`svelte-csf-v5`]}})))()}I();export{P as Medium,M as Rated,F as ReadOnly,N as Unrated,j as __namedExportsOrder,D as default};