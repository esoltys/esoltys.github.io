import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as e,t}from"./runtime-qj21A76v.js";import{E,Fn as g,Ht as a,Kt as o,On as s,T,Ut as l,Yt as u,jt as d,kn as f,kt as p,x}from"./chunk-VAS652SN-U4Ajizl6.js";import{t as h}from"./legacy-CnYzTdq3.js";import{i,n as _,r,t as y}from"./create-runtime-stories-BfdWdcGU.js";import{n as b,t as m}from"./Toggle-vC55TZFA.js";import{n as S,t as C}from"./ControlledStory-BUoUL5ca.js";function w(n,e){f(e,!1),E();var t=k(),g=o(t);O(g,{name:`On`,parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Toggle
      {...props}
      onchange={(checked) => {
        set({ checked });
        props.onchange(checked);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var a=u(g,2);O(a,{name:`Off`,args:{checked:!1},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Toggle
      {...props}
      onchange={(checked) => {
        set({ checked });
        props.onchange(checked);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var T=u(a,2);O(T,{name:`Custom state text`,args:{onText:`Online`,offText:`Offline`},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Toggle
      {...props}
      onchange={(checked) => {
        set({ checked });
        props.onchange(checked);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var l=u(T,2);O(l,{name:`Without state text`,args:{showOnOffLabel:!1},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Toggle
      {...props}
      onchange={(checked) => {
        set({ checked });
        props.onchange(checked);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var d=u(l,2);O(d,{name:`Disabled`,args:{disabled:!0},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Toggle
      {...props}
      onchange={(checked) => {
        set({ checked });
        props.onchange(checked);
      }}
    />
  {/snippet}
</ControlledStory>`}}}),p(n,t),s()}var c,v,D,O,k,A,j,M,N,P,F,I;function L(){return(L=n((()=>{t(),l(),a(),h(),r(),b(),S(),x(),_(),e(),{fn:c}=__STORYBOOK_MODULE_TEST__,v=(n,e=g,t=g)=>{C(n,{get args(){return e()},get context(){return t()},children:(n,e=g,t=g)=>{m(n,T(e,{onchange:n=>{t()({checked:n}),e().onchange(n)}}))},$$slots:{default:!0}})},D={title:`Primitives/Toggle`,component:m,render:v,args:{checked:!0,onchange:c(),label:`Crossfade between tracks`,disabled:!1}},{Story:O}=i(D),k=d(`<!> <!> <!> <!> <!>`,1),A=y(w,D),j=[`On`,`Off`,`CustomStateText`,`WithoutStateText`,`Disabled`],M={name:`On`,...A.On,tags:[`svelte-csf-v5`]},N={name:`Off`,...A.Off,tags:[`svelte-csf-v5`]},P={name:`Custom state text`,...A.CustomStateText,tags:[`svelte-csf-v5`]},F={name:`Without state text`,...A.WithoutStateText,tags:[`svelte-csf-v5`]},I={name:`Disabled`,...A.Disabled,tags:[`svelte-csf-v5`]}})))()}L();export{P as CustomStateText,I as Disabled,N as Off,M as On,F as WithoutStateText,j as __namedExportsOrder,D as default};