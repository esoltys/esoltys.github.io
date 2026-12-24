import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as e,t}from"./runtime-qj21A76v.js";import{E,Fn as g,Ht as a,Kt as o,On as s,T,Ut as l,Yt as u,jt as d,kn as f,kt as p,x}from"./chunk-VAS652SN-U4Ajizl6.js";import{t as h}from"./legacy-CnYzTdq3.js";import{i,n as _,r,t as y}from"./create-runtime-stories-BfdWdcGU.js";import{n as b,t as m}from"./ViewModeToggle-Df1gSrgU.js";import{n as S,t as C}from"./ControlledStory-BUoUL5ca.js";function w(n,e){f(e,!1),E();var t=k(),g=o(t);O(g,{name:`Cards`,get template(){return v},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <ViewModeToggle
      {...props}
      onchange={(mode) => {
        set({ mode });
        props.onchange(mode);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var a=u(g,2);O(a,{name:`Compact`,args:{mode:`compact`},get template(){return v},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <ViewModeToggle
      {...props}
      onchange={(mode) => {
        set({ mode });
        props.onchange(mode);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var T=u(a,2);O(T,{name:`Rows`,args:{mode:`rows`},get template(){return v},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <ViewModeToggle
      {...props}
      onchange={(mode) => {
        set({ mode });
        props.onchange(mode);
      }}
    />
  {/snippet}
</ControlledStory>`}}}),p(n,t),s()}var c,v,D,O,k,A,j,M,N,P;function F(){return(F=n((()=>{t(),l(),a(),h(),r(),b(),S(),x(),_(),e(),{fn:c}=__STORYBOOK_MODULE_TEST__,v=(n,e=g,t=g)=>{C(n,{get args(){return e()},get context(){return t()},children:(n,e=g,t=g)=>{m(n,T(e,{onchange:n=>{t()({mode:n}),e().onchange(n)}}))},$$slots:{default:!0}})},D={title:`Primitives/ViewModeToggle`,component:m,args:{mode:`cards`,onchange:c()},argTypes:{mode:{control:`inline-radio`,options:[`cards`,`compact`,`rows`]}},parameters:{docs:{description:{component:``}}}},{Story:O}=i(D),k=d(`<!> <!> <!>`,1),A=y(w,D),j=[`Cards`,`Compact`,`Rows`],M={name:`Cards`,...A.Cards,tags:[`svelte-csf-v5`]},N={name:`Compact`,...A.Compact,tags:[`svelte-csf-v5`]},P={name:`Rows`,...A.Rows,tags:[`svelte-csf-v5`]}})))()}F();export{M as Cards,N as Compact,P as Rows,j as __namedExportsOrder,D as default};