import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{Bt as r,Dt as i,E as a,En as o,T as s,Vt as c,Wt as l,bn as u,kt as d,qt as f,x as p,yn as m}from"./chunk-VAS652SN-CP9tHJ1j.js";import{t as h}from"./legacy-B2YTRy3l.js";import{i as g,n as _,r as v,t as y}from"./create-runtime-stories-D-CiA0Vw.js";import{n as b,t as x}from"./Toggle-BWCIHG8X.js";import{n as S,t as C}from"./ControlledStory-CiHr9NEA.js";function w(e,t){u(t,!1),a();var n=k(),r=l(n);O(r,{name:`On`,parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Toggle
      {...props}
      onchange={(checked) => {
        set({ checked });
        props.onchange(checked);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var o=f(r,2);O(o,{name:`Off`,args:{checked:!1},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Toggle
      {...props}
      onchange={(checked) => {
        set({ checked });
        props.onchange(checked);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var s=f(o,2);O(s,{name:`Custom state text`,args:{onText:`Online`,offText:`Offline`},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Toggle
      {...props}
      onchange={(checked) => {
        set({ checked });
        props.onchange(checked);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var c=f(s,2);O(c,{name:`Without state text`,args:{showOnOffLabel:!1},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Toggle
      {...props}
      onchange={(checked) => {
        set({ checked });
        props.onchange(checked);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var d=f(c,2);O(d,{name:`Disabled`,args:{disabled:!0},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Toggle
      {...props}
      onchange={(checked) => {
        set({ checked });
        props.onchange(checked);
      }}
    />
  {/snippet}
</ControlledStory>`}}}),i(e,n),m()}var T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{n(),c(),r(),h(),v(),b(),S(),p(),_(),t(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=(e,t=o,n=o)=>{C(e,{get args(){return t()},get context(){return n()},children:(e,t=o,n=o)=>{x(e,s(t,{onchange:e=>{n()({checked:e}),t().onchange(e)}}))},$$slots:{default:!0}})},D={title:`Primitives/Toggle`,component:x,render:E,args:{checked:!0,onchange:T(),label:`Crossfade between tracks`,disabled:!1}},{Story:O}=g(D),k=d(`<!> <!> <!> <!> <!>`,1),A=y(w,D),j=[`On`,`Off`,`CustomStateText`,`WithoutStateText`,`Disabled`],M={name:`On`,...A.On,tags:[`svelte-csf-v5`]},N={name:`Off`,...A.Off,tags:[`svelte-csf-v5`]},P={name:`Custom state text`,...A.CustomStateText,tags:[`svelte-csf-v5`]},F={name:`Without state text`,...A.WithoutStateText,tags:[`svelte-csf-v5`]},I={name:`Disabled`,...A.Disabled,tags:[`svelte-csf-v5`]}})))()}L();export{P as CustomStateText,I as Disabled,N as Off,M as On,F as WithoutStateText,j as __namedExportsOrder,D as default};