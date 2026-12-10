import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{Dt as r,E as i,Gt as a,Ht as o,Rt as s,T as c,Tt as l,_n as u,vn as d,wn as f,x as p,zt as m}from"./chunk-VAS652SN-B0tPWUwQ.js";import{t as h}from"./legacy-H2ZE6CHP.js";import{i as g,n as _,r as v,t as y}from"./create-runtime-stories-B1QdlfdD.js";import{n as b,t as x}from"./ViewModeToggle-bPnGOCBg.js";import{n as S,t as C}from"./ControlledStory-k6o_HlPC.js";function w(e,t){d(t,!1),i();var n=k(),r=o(n);O(r,{name:`Cards`,get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <ViewModeToggle
      {...props}
      onchange={(mode) => {
        set({ mode });
        props.onchange(mode);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var s=a(r,2);O(s,{name:`Rows`,args:{mode:`rows`},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <ViewModeToggle
      {...props}
      onchange={(mode) => {
        set({ mode });
        props.onchange(mode);
      }}
    />
  {/snippet}
</ControlledStory>`}}}),l(e,n),u()}var T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{n(),m(),s(),h(),v(),b(),S(),p(),_(),t(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=(e,t=f,n=f)=>{C(e,{get args(){return t()},get context(){return n()},children:(e,t=f,n=f)=>{x(e,c(t,{onchange:e=>{n()({mode:e}),t().onchange(e)}}))},$$slots:{default:!0}})},D={title:`Primitives/ViewModeToggle`,component:x,args:{mode:`cards`,onchange:T()},argTypes:{mode:{control:`inline-radio`,options:[`cards`,`rows`]}},parameters:{docs:{description:{component:``}}}},{Story:O}=g(D),k=r(`<!> <!>`,1),A=y(w,D),j=[`Cards`,`Rows`],M={name:`Cards`,...A.Cards,tags:[`svelte-csf-v5`]},N={name:`Rows`,...A.Rows,tags:[`svelte-csf-v5`]}})))()}P();export{M as Cards,N as Rows,j as __namedExportsOrder,D as default};