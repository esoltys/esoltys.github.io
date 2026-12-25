import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as e,t}from"./runtime-qj21A76v.js";import{E,Fn as v,Ht as a,Kt as o,On as s,Qt as c,Sn as l,T,Ut as d,Yt as f,jt as p,kn as m,kt as h,x}from"./chunk-VAS652SN-U4Ajizl6.js";import{t as _}from"./legacy-CnYzTdq3.js";import{i,n as y,r,t as g}from"./create-runtime-stories-BfdWdcGU.js";import{n as S,t as C}from"./ControlledStory-BUoUL5ca.js";import{n as w,t as u}from"./Tabs-kwl_hG-W.js";function b(n,e){m(e,!1),E();var t=M(),v=o(t);j(v,{name:`First selected`,get template(){return O},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var a=f(v,2);j(a,{name:`Middle selected`,args:{value:`discover`},get template(){return O},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var T=f(a,2);{let n=l(()=>({options:k.slice(0,2),value:`all`}));j(T,{name:`Two tabs`,get args(){return c(n)},get template(){return O},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}var d=f(T,2);j(d,{name:`Disabled`,args:{disabled:!0},get template(){return O},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}}),h(n,t),s()}var D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=n((()=>{t(),d(),a(),_(),r(),w(),S(),x(),y(),e(),{fn:D}=__STORYBOOK_MODULE_TEST__,O=(n,e=v,t=v)=>{C(n,{get args(){return e()},get context(){return t()},children:(n,e=v,t=v)=>{u(n,T(e,{onchange:n=>{t()({value:n}),e().onchange(n)}}))},$$slots:{default:!0}})},k=[{value:`all`,label:`All`,title:`Every song`},{value:`favourites`,label:`Favourites`,title:`Songs you have rated highly`},{value:`familiar`,label:`Familiar`,title:`Songs you play often`},{value:`discover`,label:`Discover`,title:`Songs you have not played much`},{value:`deep_cuts`,label:`Deep Cuts`,title:`Rarely played songs`}],A={title:`Navigation/Tabs`,component:u,args:{options:k,value:`all`,onchange:D(),ariaLabel:`Fill mode`,disabled:!1},argTypes:{value:{control:`select`,options:k.map(n=>n.value)}}},{Story:j}=i(A),M=p(`<!> <!> <!> <!>`,1),N=g(b,A),P=[`FirstSelected`,`MiddleSelected`,`TwoTabs`,`Disabled`],F={name:`First selected`,...N.FirstSelected,tags:[`svelte-csf-v5`]},I={name:`Middle selected`,...N.MiddleSelected,tags:[`svelte-csf-v5`]},L={name:`Two tabs`,...N.TwoTabs,tags:[`svelte-csf-v5`]},R={name:`Disabled`,...N.Disabled,tags:[`svelte-csf-v5`]}})))()}z();export{R as Disabled,F as FirstSelected,I as MiddleSelected,L as TwoTabs,P as __namedExportsOrder,A as default};