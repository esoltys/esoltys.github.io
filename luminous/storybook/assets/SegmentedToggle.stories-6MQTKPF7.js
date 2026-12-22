import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,Dn as i,Dt as a,E as o,En as s,Nn as c,T as l,Vt as u,Wt as d,Xt as f,bn as p,kt as m,qt as h,x as g}from"./chunk-VAS652SN-CLOVDBUS.js";import{t as _}from"./legacy-H6ZjQ9F2.js";import{i as v,n as y,r as b,t as x}from"./create-runtime-stories-DG3WoCxe.js";import{a as S,i as C,n as w,o as T,r as E,t as D}from"./RowsIcon-M5oRkh5f.js";import{n as O,t as k}from"./ControlledStory-3Zaa8QGk.js";function A(e,t){i(t,!1),o();var n=R(),r=d(n);L(r,{name:`First option`,get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var c=h(r,2);L(c,{name:`Second option`,args:{value:`album`},get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var l=h(c,2);{let e=p(()=>({options:P,value:`week`,ariaLabel:`Range`,class:``}));L(l,{name:`Three options`,get args(){return f(e)},get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}var u=h(l,2);{let e=p(()=>({size:`sm`,options:P,value:`week`,ariaLabel:`Range`,class:``}));L(u,{name:`Small`,get args(){return f(e)},get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}var m=h(u,2);L(m,{name:`Disabled`,args:{disabled:!0},get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var g=h(m,2);{let e=p(()=>({options:F,value:`cards`,ariaLabel:`View mode`,class:``}));L(g,{name:`Icon only`,get args(){return f(e)},get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}a(e,n),s()}var j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{n(),u(),r(),_(),b(),C(),w(),T(),O(),g(),y(),t(),{fn:j}=__STORYBOOK_MODULE_TEST__,M=(e,t=c,n=c)=>{k(e,{get args(){return t()},get context(){return n()},children:(e,t=c,n=c)=>{S(e,l(t,{onchange:e=>{n()({value:e}),t().onchange(e)}}))},$$slots:{default:!0}})},N=[{value:`track`,label:`Track`},{value:`album`,label:`Album`}],P=[{value:`week`,label:`Past 7 Days`},{value:`month`,label:`Past 28 Days`},{value:`year`,label:`Past Year`}],F=[{value:`cards`,icon:E,ariaLabel:`Card view`},{value:`rows`,icon:D,ariaLabel:`Row view`}],I={title:`Primitives/SegmentedToggle`,component:S,args:{options:N,value:`track`,ariaLabel:`Loudness mode`,onchange:j(),disabled:!1,class:`w-[200px]`},argTypes:{value:{control:`inline-radio`,options:[`track`,`album`]}}},{Story:L}=v(I),R=m(`<!> <!> <!> <!> <!> <!>`,1),z=x(A,I),B=[`FirstOption`,`SecondOption`,`ThreeOptions`,`Small`,`Disabled`,`IconOnly`],V={name:`First option`,...z.FirstOption,tags:[`svelte-csf-v5`]},H={name:`Second option`,...z.SecondOption,tags:[`svelte-csf-v5`]},U={name:`Three options`,...z.ThreeOptions,tags:[`svelte-csf-v5`]},W={name:`Small`,...z.Small,tags:[`svelte-csf-v5`]},G={name:`Disabled`,...z.Disabled,tags:[`svelte-csf-v5`]},K={name:`Icon only`,...z.IconOnly,tags:[`svelte-csf-v5`]}})))()}q();export{G as Disabled,V as FirstOption,K as IconOnly,H as SecondOption,W as Small,U as ThreeOptions,B as __namedExportsOrder,I as default};