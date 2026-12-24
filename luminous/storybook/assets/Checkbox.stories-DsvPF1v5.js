import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as e,t}from"./runtime-qj21A76v.js";import{E,Fn as g,Ht as a,Kt as o,On as s,T,Ut as l,Yt as u,jt as d,kn as f,kt as p,x}from"./chunk-VAS652SN-U4Ajizl6.js";import{t as h}from"./legacy-CnYzTdq3.js";import{i,n as _,r,t as y}from"./create-runtime-stories-BfdWdcGU.js";import{n as b,t as m}from"./Checkbox-DyXJXfCK.js";import{n as S,t as C}from"./ControlledStory-BUoUL5ca.js";function w(n,e){f(e,!1),E();var t=k(),g=o(t);O(g,{name:`Unchecked`,get template(){return v},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      {...props}
      onchange={(v) => {
        set({ checked: v });
        props.onchange?.(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var a=u(g,2);O(a,{name:`Checked`,args:{checked:!0},get template(){return v},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      {...props}
      onchange={(v) => {
        set({ checked: v });
        props.onchange?.(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var T=u(a,2);O(T,{name:`Indeterminate`,args:{indeterminate:!0},get template(){return v},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      {...props}
      onchange={(v) => {
        set({ checked: v });
        props.onchange?.(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var l=u(T,2);O(l,{name:`With description`,args:{checked:!0,description:`Also remove synced LRC sidecar files from the album folder.`},get template(){return v},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      {...props}
      onchange={(v) => {
        set({ checked: v });
        props.onchange?.(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var d=u(l,2);O(d,{name:`Disabled`,args:{disabled:!0,checked:!0},get template(){return v},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Checkbox
      {...props}
      onchange={(v) => {
        set({ checked: v });
        props.onchange?.(v);
      }}
    />
  {/snippet}
</ControlledStory>`}}}),p(n,t),s()}var c,v,D,O,k,A,j,M,N,P,F,I;function L(){return(L=n((()=>{t(),l(),a(),h(),r(),b(),S(),x(),_(),e(),{fn:c}=__STORYBOOK_MODULE_TEST__,v=(n,e=g,t=g)=>{C(n,{get args(){return e()},get context(){return t()},children:(n,e=g,t=g)=>{m(n,T(e,{onchange:n=>{t()({checked:n}),e().onchange?.(n)}}))},$$slots:{default:!0}})},D={title:`Primitives/Checkbox`,component:m,args:{checked:!1,onchange:c(),label:`Include lyrics when cleaning tags`,disabled:!1,indeterminate:!1}},{Story:O}=i(D),k=d(`<!> <!> <!> <!> <!>`,1),A=y(w,D),j=[`Unchecked`,`Checked`,`Indeterminate`,`WithDescription`,`Disabled`],M={name:`Unchecked`,...A.Unchecked,tags:[`svelte-csf-v5`]},N={name:`Checked`,...A.Checked,tags:[`svelte-csf-v5`]},P={name:`Indeterminate`,...A.Indeterminate,tags:[`svelte-csf-v5`]},F={name:`With description`,...A.WithDescription,tags:[`svelte-csf-v5`]},I={name:`Disabled`,...A.Disabled,tags:[`svelte-csf-v5`]}})))()}L();export{N as Checked,I as Disabled,P as Indeterminate,M as Unchecked,F as WithDescription,j as __namedExportsOrder,D as default};