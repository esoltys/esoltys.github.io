import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,Dn as i,Dt as a,E as o,En as s,Nn as c,T as l,Vt as u,Wt as d,kt as f,qt as p,x as m}from"./chunk-VAS652SN-CLOVDBUS.js";import{t as h}from"./legacy-H6ZjQ9F2.js";import{i as g,n as _,r as v,t as y}from"./create-runtime-stories-DG3WoCxe.js";import{n as b,t as x}from"./Toggle-BdXWOAy2.js";import{n as S,t as C}from"./ControlledStory-3Zaa8QGk.js";function w(e,t){i(t,!1),o();var n=k(),r=d(n);O(r,{name:`On`,parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Toggle
      {...props}
      onchange={(checked) => {
        set({ checked });
        props.onchange(checked);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var c=p(r,2);O(c,{name:`Off`,args:{checked:!1},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Toggle
      {...props}
      onchange={(checked) => {
        set({ checked });
        props.onchange(checked);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var l=p(c,2);O(l,{name:`Custom state text`,args:{onText:`Online`,offText:`Offline`},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Toggle
      {...props}
      onchange={(checked) => {
        set({ checked });
        props.onchange(checked);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var u=p(l,2);O(u,{name:`Without state text`,args:{showOnOffLabel:!1},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Toggle
      {...props}
      onchange={(checked) => {
        set({ checked });
        props.onchange(checked);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var f=p(u,2);O(f,{name:`Disabled`,args:{disabled:!0},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Toggle
      {...props}
      onchange={(checked) => {
        set({ checked });
        props.onchange(checked);
      }}
    />
  {/snippet}
</ControlledStory>`}}}),a(e,n),s()}var T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{n(),u(),r(),h(),v(),b(),S(),m(),_(),t(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=(e,t=c,n=c)=>{C(e,{get args(){return t()},get context(){return n()},children:(e,t=c,n=c)=>{x(e,l(t,{onchange:e=>{n()({checked:e}),t().onchange(e)}}))},$$slots:{default:!0}})},D={title:`Primitives/Toggle`,component:x,render:E,args:{checked:!0,onchange:T(),label:`Crossfade between tracks`,disabled:!1}},{Story:O}=g(D),k=f(`<!> <!> <!> <!> <!>`,1),A=y(w,D),j=[`On`,`Off`,`CustomStateText`,`WithoutStateText`,`Disabled`],M={name:`On`,...A.On,tags:[`svelte-csf-v5`]},N={name:`Off`,...A.Off,tags:[`svelte-csf-v5`]},P={name:`Custom state text`,...A.CustomStateText,tags:[`svelte-csf-v5`]},F={name:`Without state text`,...A.WithoutStateText,tags:[`svelte-csf-v5`]},I={name:`Disabled`,...A.Disabled,tags:[`svelte-csf-v5`]}})))()}L();export{P as CustomStateText,I as Disabled,N as Off,M as On,F as WithoutStateText,j as __namedExportsOrder,D as default};