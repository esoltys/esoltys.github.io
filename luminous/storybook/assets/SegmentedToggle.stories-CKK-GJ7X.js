import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{Dt as r,E as i,Gt as a,Ht as o,Jt as s,Rt as c,T as l,Tt as u,_n as d,dn as f,vn as p,wn as m,x as h,zt as g}from"./chunk-VAS652SN-B0tPWUwQ.js";import{t as _}from"./legacy-H2ZE6CHP.js";import{i as v,n as y,r as b,t as x}from"./create-runtime-stories-B1QdlfdD.js";import{a as S,i as C,n as w,o as T,r as E,t as D}from"./RowsIcon-Dmc7z5QG.js";import{n as O,t as k}from"./ControlledStory-k6o_HlPC.js";function A(e,t){p(t,!1),i();var n=R(),r=o(n);L(r,{name:`First option`,get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var c=a(r,2);L(c,{name:`Second option`,args:{value:`album`},get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var l=a(c,2);{let e=f(()=>({options:P,value:`week`,ariaLabel:`Range`,class:``}));L(l,{name:`Three options`,get args(){return s(e)},get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}var m=a(l,2);{let e=f(()=>({size:`sm`,options:P,value:`week`,ariaLabel:`Range`,class:``}));L(m,{name:`Small`,get args(){return s(e)},get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}var h=a(m,2);L(h,{name:`Disabled`,args:{disabled:!0},get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var g=a(h,2);{let e=f(()=>({options:F,value:`cards`,ariaLabel:`View mode`,class:``}));L(g,{name:`Icon only`,get args(){return s(e)},get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}u(e,n),d()}var j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{n(),g(),c(),_(),b(),C(),w(),T(),O(),h(),y(),t(),{fn:j}=__STORYBOOK_MODULE_TEST__,M=(e,t=m,n=m)=>{k(e,{get args(){return t()},get context(){return n()},children:(e,t=m,n=m)=>{S(e,l(t,{onchange:e=>{n()({value:e}),t().onchange(e)}}))},$$slots:{default:!0}})},N=[{value:`track`,label:`Track`},{value:`album`,label:`Album`}],P=[{value:`week`,label:`Past 7 Days`},{value:`month`,label:`Past 28 Days`},{value:`year`,label:`Past Year`}],F=[{value:`cards`,icon:E,ariaLabel:`Card view`},{value:`rows`,icon:D,ariaLabel:`Row view`}],I={title:`Primitives/SegmentedToggle`,component:S,args:{options:N,value:`track`,ariaLabel:`Loudness mode`,onchange:j(),disabled:!1,class:`w-[200px]`},argTypes:{value:{control:`inline-radio`,options:[`track`,`album`]}}},{Story:L}=v(I),R=r(`<!> <!> <!> <!> <!> <!>`,1),z=x(A,I),B=[`FirstOption`,`SecondOption`,`ThreeOptions`,`Small`,`Disabled`,`IconOnly`],V={name:`First option`,...z.FirstOption,tags:[`svelte-csf-v5`]},H={name:`Second option`,...z.SecondOption,tags:[`svelte-csf-v5`]},U={name:`Three options`,...z.ThreeOptions,tags:[`svelte-csf-v5`]},W={name:`Small`,...z.Small,tags:[`svelte-csf-v5`]},G={name:`Disabled`,...z.Disabled,tags:[`svelte-csf-v5`]},K={name:`Icon only`,...z.IconOnly,tags:[`svelte-csf-v5`]}})))()}q();export{G as Disabled,V as FirstOption,K as IconOnly,H as SecondOption,W as Small,U as ThreeOptions,B as __namedExportsOrder,I as default};