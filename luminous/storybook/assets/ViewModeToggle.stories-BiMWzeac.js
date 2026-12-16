import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{Bt as r,Dt as i,E as a,En as o,T as s,Vt as c,Wt as l,bn as u,kt as d,qt as f,x as p,yn as m}from"./chunk-VAS652SN-CP9tHJ1j.js";import{t as h}from"./legacy-B2YTRy3l.js";import{i as g,n as _,r as v,t as y}from"./create-runtime-stories-D-CiA0Vw.js";import{n as b,t as x}from"./ViewModeToggle-UbmAasid.js";import{n as S,t as C}from"./ControlledStory-CiHr9NEA.js";function w(e,t){u(t,!1),a();var n=k(),r=l(n);O(r,{name:`Cards`,get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <ViewModeToggle
      {...props}
      onchange={(mode) => {
        set({ mode });
        props.onchange(mode);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var o=f(r,2);O(o,{name:`Rows`,args:{mode:`rows`},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <ViewModeToggle
      {...props}
      onchange={(mode) => {
        set({ mode });
        props.onchange(mode);
      }}
    />
  {/snippet}
</ControlledStory>`}}}),i(e,n),m()}var T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{n(),c(),r(),h(),v(),b(),S(),p(),_(),t(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=(e,t=o,n=o)=>{C(e,{get args(){return t()},get context(){return n()},children:(e,t=o,n=o)=>{x(e,s(t,{onchange:e=>{n()({mode:e}),t().onchange(e)}}))},$$slots:{default:!0}})},D={title:`Primitives/ViewModeToggle`,component:x,args:{mode:`cards`,onchange:T()},argTypes:{mode:{control:`inline-radio`,options:[`cards`,`rows`]}},parameters:{docs:{description:{component:``}}}},{Story:O}=g(D),k=d(`<!> <!>`,1),A=y(w,D),j=[`Cards`,`Rows`],M={name:`Cards`,...A.Cards,tags:[`svelte-csf-v5`]},N={name:`Rows`,...A.Rows,tags:[`svelte-csf-v5`]}})))()}P();export{M as Cards,N as Rows,j as __namedExportsOrder,D as default};