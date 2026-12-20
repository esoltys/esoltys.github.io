import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,Dt as i,E as a,En as o,T as s,Vt as c,Wt as l,Xt as u,bn as d,kt as f,pn as p,qt as m,x as h,yn as g}from"./chunk-VAS652SN-Bp93WoMT.js";import{t as _}from"./legacy-ikVFC5Th.js";import{i as v,n as y,r as b,t as x}from"./create-runtime-stories-BxZzzUXp.js";import{a as S,i as C,n as w,o as T,r as E,t as D}from"./RowsIcon-CbKIC8zr.js";import{n as O,t as k}from"./ControlledStory-BomfgJ3n.js";function A(e,t){d(t,!1),a();var n=R(),r=l(n);L(r,{name:`First option`,get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var o=m(r,2);L(o,{name:`Second option`,args:{value:`album`},get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var s=m(o,2);{let e=p(()=>({options:P,value:`week`,ariaLabel:`Range`,class:``}));L(s,{name:`Three options`,get args(){return u(e)},get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}var c=m(s,2);{let e=p(()=>({size:`sm`,options:P,value:`week`,ariaLabel:`Range`,class:``}));L(c,{name:`Small`,get args(){return u(e)},get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}var f=m(c,2);L(f,{name:`Disabled`,args:{disabled:!0},get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var h=m(f,2);{let e=p(()=>({options:F,value:`cards`,ariaLabel:`View mode`,class:``}));L(h,{name:`Icon only`,get args(){return u(e)},get template(){return M},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SegmentedToggle
      {...props}
      onchange={(v) => {
        set({ value: v });
        props.onchange(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}i(e,n),g()}var j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{n(),c(),r(),_(),b(),C(),w(),T(),O(),h(),y(),t(),{fn:j}=__STORYBOOK_MODULE_TEST__,M=(e,t=o,n=o)=>{k(e,{get args(){return t()},get context(){return n()},children:(e,t=o,n=o)=>{S(e,s(t,{onchange:e=>{n()({value:e}),t().onchange(e)}}))},$$slots:{default:!0}})},N=[{value:`track`,label:`Track`},{value:`album`,label:`Album`}],P=[{value:`week`,label:`Past 7 Days`},{value:`month`,label:`Past 28 Days`},{value:`year`,label:`Past Year`}],F=[{value:`cards`,icon:E,ariaLabel:`Card view`},{value:`rows`,icon:D,ariaLabel:`Row view`}],I={title:`Primitives/SegmentedToggle`,component:S,args:{options:N,value:`track`,ariaLabel:`Loudness mode`,onchange:j(),disabled:!1,class:`w-[200px]`},argTypes:{value:{control:`inline-radio`,options:[`track`,`album`]}}},{Story:L}=v(I),R=f(`<!> <!> <!> <!> <!> <!>`,1),z=x(A,I),B=[`FirstOption`,`SecondOption`,`ThreeOptions`,`Small`,`Disabled`,`IconOnly`],V={name:`First option`,...z.FirstOption,tags:[`svelte-csf-v5`]},H={name:`Second option`,...z.SecondOption,tags:[`svelte-csf-v5`]},U={name:`Three options`,...z.ThreeOptions,tags:[`svelte-csf-v5`]},W={name:`Small`,...z.Small,tags:[`svelte-csf-v5`]},G={name:`Disabled`,...z.Disabled,tags:[`svelte-csf-v5`]},K={name:`Icon only`,...z.IconOnly,tags:[`svelte-csf-v5`]}})))()}q();export{G as Disabled,V as FirstOption,K as IconOnly,H as SecondOption,W as Small,U as ThreeOptions,B as __namedExportsOrder,I as default};