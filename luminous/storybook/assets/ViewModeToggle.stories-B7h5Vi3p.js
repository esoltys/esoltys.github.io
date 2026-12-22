import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,Dn as i,Dt as a,E as o,En as s,Nn as c,T as l,Vt as u,Wt as d,kt as f,qt as p,x as m}from"./chunk-VAS652SN-CLOVDBUS.js";import{t as h}from"./legacy-H6ZjQ9F2.js";import{i as g,n as _,r as v,t as y}from"./create-runtime-stories-DG3WoCxe.js";import{n as b,t as x}from"./ViewModeToggle-B4Zycfa3.js";import{n as S,t as C}from"./ControlledStory-3Zaa8QGk.js";function w(e,t){i(t,!1),o();var n=k(),r=d(n);O(r,{name:`Cards`,get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <ViewModeToggle
      {...props}
      onchange={(mode) => {
        set({ mode });
        props.onchange(mode);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var c=p(r,2);O(c,{name:`Compact`,args:{mode:`compact`},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <ViewModeToggle
      {...props}
      onchange={(mode) => {
        set({ mode });
        props.onchange(mode);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var l=p(c,2);O(l,{name:`Rows`,args:{mode:`rows`},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <ViewModeToggle
      {...props}
      onchange={(mode) => {
        set({ mode });
        props.onchange(mode);
      }}
    />
  {/snippet}
</ControlledStory>`}}}),a(e,n),s()}var T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{n(),u(),r(),h(),v(),b(),S(),m(),_(),t(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=(e,t=c,n=c)=>{C(e,{get args(){return t()},get context(){return n()},children:(e,t=c,n=c)=>{x(e,l(t,{onchange:e=>{n()({mode:e}),t().onchange(e)}}))},$$slots:{default:!0}})},D={title:`Primitives/ViewModeToggle`,component:x,args:{mode:`cards`,onchange:T()},argTypes:{mode:{control:`inline-radio`,options:[`cards`,`compact`,`rows`]}},parameters:{docs:{description:{component:``}}}},{Story:O}=g(D),k=f(`<!> <!> <!>`,1),A=y(w,D),j=[`Cards`,`Compact`,`Rows`],M={name:`Cards`,...A.Cards,tags:[`svelte-csf-v5`]},N={name:`Compact`,...A.Compact,tags:[`svelte-csf-v5`]},P={name:`Rows`,...A.Rows,tags:[`svelte-csf-v5`]}})))()}F();export{M as Cards,N as Compact,P as Rows,j as __namedExportsOrder,D as default};