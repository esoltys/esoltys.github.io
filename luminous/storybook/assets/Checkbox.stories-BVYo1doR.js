import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{Dt as r,E as i,Gt as a,Ht as o,Rt as s,Tt as c,_n as l,vn as u,wn as d,x as f,zt as p}from"./chunk-VAS652SN-Djf_GS1G.js";import{t as m}from"./legacy-DigoFcCm.js";import{i as h,n as g,r as _,t as v}from"./create-runtime-stories-mLQAihsd.js";import{n as y,t as b}from"./Checkbox-Btx5lm6A.js";import{n as x,t as S}from"./ControlledStory-CNLqeQ-a.js";function C(e,t){u(t,!1),i();var n=O(),r=o(n);D(r,{name:`Unchecked`,get template(){return T},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      checked={props.checked}
      onchange={(v) => {
        set({ checked: v });
        props.onchange(v);
      }}
      label={props.label}
      description={props.description}
      disabled={props.disabled}
      indeterminate={props.indeterminate}
    />
  {/snippet}
</ControlledStory>`}}});var s=a(r,2);D(s,{name:`Checked`,args:{checked:!0},get template(){return T},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      checked={props.checked}
      onchange={(v) => {
        set({ checked: v });
        props.onchange(v);
      }}
      label={props.label}
      description={props.description}
      disabled={props.disabled}
      indeterminate={props.indeterminate}
    />
  {/snippet}
</ControlledStory>`}}});var d=a(s,2);D(d,{name:`Indeterminate`,args:{indeterminate:!0},get template(){return T},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      checked={props.checked}
      onchange={(v) => {
        set({ checked: v });
        props.onchange(v);
      }}
      label={props.label}
      description={props.description}
      disabled={props.disabled}
      indeterminate={props.indeterminate}
    />
  {/snippet}
</ControlledStory>`}}});var f=a(d,2);D(f,{name:`With description`,args:{checked:!0,description:`Also remove synced LRC sidecar files from the album folder.`},get template(){return T},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      checked={props.checked}
      onchange={(v) => {
        set({ checked: v });
        props.onchange(v);
      }}
      label={props.label}
      description={props.description}
      disabled={props.disabled}
      indeterminate={props.indeterminate}
    />
  {/snippet}
</ControlledStory>`}}});var p=a(f,2);D(p,{name:`Disabled`,args:{disabled:!0,checked:!0},get template(){return T},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      checked={props.checked}
      onchange={(v) => {
        set({ checked: v });
        props.onchange(v);
      }}
      label={props.label}
      description={props.description}
      disabled={props.disabled}
      indeterminate={props.indeterminate}
    />
  {/snippet}
</ControlledStory>`}}}),c(e,n),l()}var w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{n(),p(),s(),m(),_(),y(),x(),f(),g(),t(),{fn:w}=__STORYBOOK_MODULE_TEST__,T=(e,t=d,n=d)=>{S(e,{get args(){return t()},get context(){return n()},children:(e,t=d,n=d)=>{b(e,{get checked(){return t().checked},onchange:e=>{n()({checked:e}),t().onchange(e)},get label(){return t().label},get description(){return t().description},get disabled(){return t().disabled},get indeterminate(){return t().indeterminate}})},$$slots:{default:!0}})},E={title:`Primitives/Checkbox`,component:b,args:{checked:!1,onchange:w(),label:`Include lyrics when cleaning tags`,disabled:!1,indeterminate:!1}},{Story:D}=h(E),O=r(`<!> <!> <!> <!> <!>`,1),k=v(C,E),A=[`Unchecked`,`Checked`,`Indeterminate`,`WithDescription`,`Disabled`],j={name:`Unchecked`,...k.Unchecked,tags:[`svelte-csf-v5`]},M={name:`Checked`,...k.Checked,tags:[`svelte-csf-v5`]},N={name:`Indeterminate`,...k.Indeterminate,tags:[`svelte-csf-v5`]},P={name:`With description`,...k.WithDescription,tags:[`svelte-csf-v5`]},F={name:`Disabled`,...k.Disabled,tags:[`svelte-csf-v5`]}})))()}I();export{M as Checked,F as Disabled,N as Indeterminate,j as Unchecked,P as WithDescription,A as __namedExportsOrder,E as default};