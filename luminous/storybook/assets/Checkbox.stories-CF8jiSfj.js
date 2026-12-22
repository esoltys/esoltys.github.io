import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,Dn as i,Dt as a,E as o,En as s,Nn as c,T as l,Vt as u,Wt as d,kt as f,qt as p,x as m}from"./chunk-VAS652SN-CLOVDBUS.js";import{t as h}from"./legacy-H6ZjQ9F2.js";import{i as g,n as _,r as v,t as y}from"./create-runtime-stories-DG3WoCxe.js";import{n as b,t as x}from"./Checkbox-DT50hV-e.js";import{n as S,t as C}from"./ControlledStory-3Zaa8QGk.js";function w(e,t){i(t,!1),o();var n=k(),r=d(n);O(r,{name:`Unchecked`,get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      {...props}
      onchange={(v) => {
        set({ checked: v });
        props.onchange?.(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var c=p(r,2);O(c,{name:`Checked`,args:{checked:!0},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      {...props}
      onchange={(v) => {
        set({ checked: v });
        props.onchange?.(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var l=p(c,2);O(l,{name:`Indeterminate`,args:{indeterminate:!0},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      {...props}
      onchange={(v) => {
        set({ checked: v });
        props.onchange?.(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var u=p(l,2);O(u,{name:`With description`,args:{checked:!0,description:`Also remove synced LRC sidecar files from the album folder.`},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      {...props}
      onchange={(v) => {
        set({ checked: v });
        props.onchange?.(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var f=p(u,2);O(f,{name:`Disabled`,args:{disabled:!0,checked:!0},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      {...props}
      onchange={(v) => {
        set({ checked: v });
        props.onchange?.(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}}),a(e,n),s()}var T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{n(),u(),r(),h(),v(),b(),S(),m(),_(),t(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=(e,t=c,n=c)=>{C(e,{get args(){return t()},get context(){return n()},children:(e,t=c,n=c)=>{x(e,l(t,{onchange:e=>{n()({checked:e}),t().onchange?.(e)}}))},$$slots:{default:!0}})},D={title:`Primitives/Checkbox`,component:x,args:{checked:!1,onchange:T(),label:`Include lyrics when cleaning tags`,disabled:!1,indeterminate:!1}},{Story:O}=g(D),k=f(`<!> <!> <!> <!> <!>`,1),A=y(w,D),j=[`Unchecked`,`Checked`,`Indeterminate`,`WithDescription`,`Disabled`],M={name:`Unchecked`,...A.Unchecked,tags:[`svelte-csf-v5`]},N={name:`Checked`,...A.Checked,tags:[`svelte-csf-v5`]},P={name:`Indeterminate`,...A.Indeterminate,tags:[`svelte-csf-v5`]},F={name:`With description`,...A.WithDescription,tags:[`svelte-csf-v5`]},I={name:`Disabled`,...A.Disabled,tags:[`svelte-csf-v5`]}})))()}L();export{N as Checked,I as Disabled,P as Indeterminate,M as Unchecked,F as WithDescription,j as __namedExportsOrder,D as default};