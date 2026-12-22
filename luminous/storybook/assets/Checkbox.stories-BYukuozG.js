import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{E as r,Fn as i,Ht as a,Kt as o,On as s,T as c,Ut as l,Yt as u,jt as d,kn as f,kt as p,x as m}from"./chunk-VAS652SN-DdZvzr1T.js";import{t as h}from"./legacy-dlQcSQW7.js";import{i as g,n as _,r as v,t as y}from"./create-runtime-stories-DTen29TA.js";import{n as b,t as x}from"./Checkbox-DXEqQo44.js";import{n as S,t as C}from"./ControlledStory-B0AycP1S.js";function w(e,t){f(t,!1),r();var n=k(),i=o(n);O(i,{name:`Unchecked`,get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      {...props}
      onchange={(v) => {
        set({ checked: v });
        props.onchange?.(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var a=u(i,2);O(a,{name:`Checked`,args:{checked:!0},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      {...props}
      onchange={(v) => {
        set({ checked: v });
        props.onchange?.(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var c=u(a,2);O(c,{name:`Indeterminate`,args:{indeterminate:!0},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      {...props}
      onchange={(v) => {
        set({ checked: v });
        props.onchange?.(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var l=u(c,2);O(l,{name:`With description`,args:{checked:!0,description:`Also remove synced LRC sidecar files from the album folder.`},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      {...props}
      onchange={(v) => {
        set({ checked: v });
        props.onchange?.(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var d=u(l,2);O(d,{name:`Disabled`,args:{disabled:!0,checked:!0},get template(){return E},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      {...props}
      onchange={(v) => {
        set({ checked: v });
        props.onchange?.(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}}),p(e,n),s()}var T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{n(),l(),a(),h(),v(),b(),S(),m(),_(),t(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=(e,t=i,n=i)=>{C(e,{get args(){return t()},get context(){return n()},children:(e,t=i,n=i)=>{x(e,c(t,{onchange:e=>{n()({checked:e}),t().onchange?.(e)}}))},$$slots:{default:!0}})},D={title:`Primitives/Checkbox`,component:x,args:{checked:!1,onchange:T(),label:`Include lyrics when cleaning tags`,disabled:!1,indeterminate:!1}},{Story:O}=g(D),k=d(`<!> <!> <!> <!> <!>`,1),A=y(w,D),j=[`Unchecked`,`Checked`,`Indeterminate`,`WithDescription`,`Disabled`],M={name:`Unchecked`,...A.Unchecked,tags:[`svelte-csf-v5`]},N={name:`Checked`,...A.Checked,tags:[`svelte-csf-v5`]},P={name:`Indeterminate`,...A.Indeterminate,tags:[`svelte-csf-v5`]},F={name:`With description`,...A.WithDescription,tags:[`svelte-csf-v5`]},I={name:`Disabled`,...A.Disabled,tags:[`svelte-csf-v5`]}})))()}L();export{N as Checked,I as Disabled,P as Indeterminate,M as Unchecked,F as WithDescription,j as __namedExportsOrder,D as default};