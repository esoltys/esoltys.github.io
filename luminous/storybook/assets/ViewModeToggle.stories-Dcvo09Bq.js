import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{E as r,Fn as i,Ht as a,Kt as o,On as s,T as c,Ut as l,Yt as u,jt as d,kn as f,kt as p,x as m}from"./chunk-VAS652SN-DdZvzr1T.js";import{t as h}from"./legacy-dlQcSQW7.js";import{i as g,n as _,r as v,t as y}from"./create-runtime-stories-DTen29TA.js";import{n as b,t as x}from"./ViewModeToggle-BpUzqeIt.js";import{n as S,t as C}from"./ControlledStory-B0AycP1S.js";function w(e,t){f(t,!1),r();var n=k(),i=o(n);O(i,{name:`Cards`,get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <ViewModeToggle
      {...props}
      onchange={(mode) => {
        set({ mode });
        props.onchange(mode);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var a=u(i,2);O(a,{name:`Compact`,args:{mode:`compact`},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <ViewModeToggle
      {...props}
      onchange={(mode) => {
        set({ mode });
        props.onchange(mode);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var c=u(a,2);O(c,{name:`Rows`,args:{mode:`rows`},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <ViewModeToggle
      {...props}
      onchange={(mode) => {
        set({ mode });
        props.onchange(mode);
      }}
    />
  {/snippet}
</ControlledStory>`}}}),p(e,n),s()}var T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{n(),l(),a(),h(),v(),b(),S(),m(),_(),t(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=(e,t=i,n=i)=>{C(e,{get args(){return t()},get context(){return n()},children:(e,t=i,n=i)=>{x(e,c(t,{onchange:e=>{n()({mode:e}),t().onchange(e)}}))},$$slots:{default:!0}})},D={title:`Primitives/ViewModeToggle`,component:x,args:{mode:`cards`,onchange:T()},argTypes:{mode:{control:`inline-radio`,options:[`cards`,`compact`,`rows`]}},parameters:{docs:{description:{component:``}}}},{Story:O}=g(D),k=d(`<!> <!> <!>`,1),A=y(w,D),j=[`Cards`,`Compact`,`Rows`],M={name:`Cards`,...A.Cards,tags:[`svelte-csf-v5`]},N={name:`Compact`,...A.Compact,tags:[`svelte-csf-v5`]},P={name:`Rows`,...A.Rows,tags:[`svelte-csf-v5`]}})))()}F();export{M as Cards,N as Compact,P as Rows,j as __namedExportsOrder,D as default};