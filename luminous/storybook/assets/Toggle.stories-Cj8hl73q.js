import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{Dt as r,E as i,Gt as a,Ht as o,Rt as s,T as c,Tt as l,_n as u,vn as d,wn as f,x as p,zt as m}from"./chunk-VAS652SN-B0tPWUwQ.js";import{t as h}from"./legacy-H2ZE6CHP.js";import{i as g,n as _,r as v,t as y}from"./create-runtime-stories-B1QdlfdD.js";import{n as b,t as x}from"./Toggle-5_nRQhPJ.js";import{n as S,t as C}from"./ControlledStory-k6o_HlPC.js";function w(e,t){d(t,!1),i();var n=k(),r=o(n);O(r,{name:`On`,parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Toggle
      {...props}
      onchange={(checked) => {
        set({ checked });
        props.onchange(checked);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var s=a(r,2);O(s,{name:`Off`,args:{checked:!1},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Toggle
      {...props}
      onchange={(checked) => {
        set({ checked });
        props.onchange(checked);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var c=a(s,2);O(c,{name:`Custom state text`,args:{onText:`Online`,offText:`Offline`},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Toggle
      {...props}
      onchange={(checked) => {
        set({ checked });
        props.onchange(checked);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var f=a(c,2);O(f,{name:`Without state text`,args:{showOnOffLabel:!1},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Toggle
      {...props}
      onchange={(checked) => {
        set({ checked });
        props.onchange(checked);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var p=a(f,2);O(p,{name:`Disabled`,args:{disabled:!0},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Toggle
      {...props}
      onchange={(checked) => {
        set({ checked });
        props.onchange(checked);
      }}
    />
  {/snippet}
</ControlledStory>`}}}),l(e,n),u()}var T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{n(),m(),s(),h(),v(),b(),S(),p(),_(),t(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=(e,t=f,n=f)=>{C(e,{get args(){return t()},get context(){return n()},children:(e,t=f,n=f)=>{x(e,c(t,{onchange:e=>{n()({checked:e}),t().onchange(e)}}))},$$slots:{default:!0}})},D={title:`Primitives/Toggle`,component:x,render:E,args:{checked:!0,onchange:T(),label:`Crossfade between tracks`,disabled:!1}},{Story:O}=g(D),k=r(`<!> <!> <!> <!> <!>`,1),A=y(w,D),j=[`On`,`Off`,`CustomStateText`,`WithoutStateText`,`Disabled`],M={name:`On`,...A.On,tags:[`svelte-csf-v5`]},N={name:`Off`,...A.Off,tags:[`svelte-csf-v5`]},P={name:`Custom state text`,...A.CustomStateText,tags:[`svelte-csf-v5`]},F={name:`Without state text`,...A.WithoutStateText,tags:[`svelte-csf-v5`]},I={name:`Disabled`,...A.Disabled,tags:[`svelte-csf-v5`]}})))()}L();export{P as CustomStateText,I as Disabled,N as Off,M as On,F as WithoutStateText,j as __namedExportsOrder,D as default};