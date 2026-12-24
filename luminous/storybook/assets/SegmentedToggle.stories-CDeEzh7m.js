import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{E as r,Fn as i,Ht as a,Kt as o,On as s,Qt as c,Sn as l,T as u,Ut as d,Yt as f,jt as p,kn as m,kt as h,x as g}from"./chunk-VAS652SN-DdZvzr1T.js";import{t as _}from"./legacy-dlQcSQW7.js";import{i as v,n as y,r as b,t as x}from"./create-runtime-stories-DTen29TA.js";import{n as S,t as C}from"./SegmentedToggle-BRVi1yHL.js";import{i as w,n as T,r as E,t as D}from"./RowsIcon-B4z7AYsv.js";import{n as O,t as k}from"./ControlledStory-B0AycP1S.js";function A(e,t){m(t,!1),r();var n=R(),i=o(n);L(i,{name:`First option`,get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var a=f(i,2);L(a,{name:`Second option`,args:{value:`album`},get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var u=f(a,2);{let e=l(()=>({options:P,value:`week`,ariaLabel:`Range`,class:``}));L(u,{name:`Three options`,get args(){return c(e)},get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}var d=f(u,2);{let e=l(()=>({size:`sm`,options:P,value:`week`,ariaLabel:`Range`,class:``}));L(d,{name:`Small`,get args(){return c(e)},get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}var p=f(d,2);L(p,{name:`Disabled`,args:{disabled:!0},get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var g=f(p,2);{let e=l(()=>({options:F,value:`cards`,ariaLabel:`View mode`,class:``}));L(g,{name:`Icon only`,get args(){return c(e)},get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}h(e,n),s()}var j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{n(),d(),a(),_(),b(),w(),T(),S(),O(),g(),y(),t(),{fn:j}=__STORYBOOK_MODULE_TEST__,M=(e,t=i,n=i)=>{k(e,{get args(){return t()},get context(){return n()},children:(e,t=i,n=i)=>{C(e,u(t,{onchange:e=>{n()({value:e}),t().onchange(e)}}))},$$slots:{default:!0}})},N=[{value:`track`,label:`Track`},{value:`album`,label:`Album`}],P=[{value:`week`,label:`Past 7 Days`},{value:`month`,label:`Past 28 Days`},{value:`year`,label:`Past Year`}],F=[{value:`cards`,icon:E,ariaLabel:`Card view`},{value:`rows`,icon:D,ariaLabel:`Row view`}],I={title:`Primitives/SegmentedToggle`,component:C,args:{options:N,value:`track`,ariaLabel:`Loudness mode`,onchange:j(),disabled:!1,class:`w-[200px]`},argTypes:{value:{control:`inline-radio`,options:[`track`,`album`]}}},{Story:L}=v(I),R=p(`<!> <!> <!> <!> <!> <!>`,1),z=x(A,I),B=[`FirstOption`,`SecondOption`,`ThreeOptions`,`Small`,`Disabled`,`IconOnly`],V={name:`First option`,...z.FirstOption,tags:[`svelte-csf-v5`]},H={name:`Second option`,...z.SecondOption,tags:[`svelte-csf-v5`]},U={name:`Three options`,...z.ThreeOptions,tags:[`svelte-csf-v5`]},W={name:`Small`,...z.Small,tags:[`svelte-csf-v5`]},G={name:`Disabled`,...z.Disabled,tags:[`svelte-csf-v5`]},K={name:`Icon only`,...z.IconOnly,tags:[`svelte-csf-v5`]}})))()}q();export{G as Disabled,V as FirstOption,K as IconOnly,H as SecondOption,W as Small,U as ThreeOptions,B as __namedExportsOrder,I as default};