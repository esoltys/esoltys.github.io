import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,Dt as i,E as a,En as o,T as s,Vt as c,Wt as l,bn as u,kt as d,qt as f,x as p,yn as m}from"./chunk-VAS652SN-DqdwuxDH.js";import{t as h}from"./legacy-DPqR0wdp.js";import{i as g,n as _,r as v,t as y}from"./create-runtime-stories-Dm3oRaiJ.js";import{n as b,t as x}from"./Checkbox-D3XJrcjH.js";import{n as S,t as C}from"./ControlledStory-MLzFpeN6.js";function w(e,t){u(t,!1),a();var n=k(),r=l(n);O(r,{name:`Unchecked`,get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      {...props}
      onchange={(v) => {
        set({ checked: v });
        props.onchange?.(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var o=f(r,2);O(o,{name:`Checked`,args:{checked:!0},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      {...props}
      onchange={(v) => {
        set({ checked: v });
        props.onchange?.(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var s=f(o,2);O(s,{name:`Indeterminate`,args:{indeterminate:!0},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      {...props}
      onchange={(v) => {
        set({ checked: v });
        props.onchange?.(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var c=f(s,2);O(c,{name:`With description`,args:{checked:!0,description:`Also remove synced LRC sidecar files from the album folder.`},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      {...props}
      onchange={(v) => {
        set({ checked: v });
        props.onchange?.(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var d=f(c,2);O(d,{name:`Disabled`,args:{disabled:!0,checked:!0},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      {...props}
      onchange={(v) => {
        set({ checked: v });
        props.onchange?.(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}}),i(e,n),m()}var T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{n(),c(),r(),h(),v(),b(),S(),p(),_(),t(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=(e,t=o,n=o)=>{C(e,{get args(){return t()},get context(){return n()},children:(e,t=o,n=o)=>{x(e,s(t,{onchange:e=>{n()({checked:e}),t().onchange?.(e)}}))},$$slots:{default:!0}})},D={title:`Primitives/Checkbox`,component:x,args:{checked:!1,onchange:T(),label:`Include lyrics when cleaning tags`,disabled:!1,indeterminate:!1}},{Story:O}=g(D),k=d(`<!> <!> <!> <!> <!>`,1),A=y(w,D),j=[`Unchecked`,`Checked`,`Indeterminate`,`WithDescription`,`Disabled`],M={name:`Unchecked`,...A.Unchecked,tags:[`svelte-csf-v5`]},N={name:`Checked`,...A.Checked,tags:[`svelte-csf-v5`]},P={name:`Indeterminate`,...A.Indeterminate,tags:[`svelte-csf-v5`]},F={name:`With description`,...A.WithDescription,tags:[`svelte-csf-v5`]},I={name:`Disabled`,...A.Disabled,tags:[`svelte-csf-v5`]}})))()}L();export{N as Checked,I as Disabled,P as Indeterminate,M as Unchecked,F as WithDescription,j as __namedExportsOrder,D as default};