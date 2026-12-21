import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,C as i,Ct as a,Dt as o,E as s,Kt as c,On as l,Ot as u,T as d,Tn as f,Ut as p,Vt as m,Wt as h,bt as g,ft as _,in as v,kt as y,qt as b,vn as x,x as S,yn as C,z as w}from"./chunk-VAS652SN-qLg9-_io.js";import{t as T}from"./legacy-HvDMUr81.js";import{i as E,n as D,r as O,t as k}from"./create-runtime-stories-BL1_6jJc.js";import{n as A,t as j}from"./Toggle-DPBa2PVQ.js";import{n as M,t as N}from"./ControlledStory-DPT0QN7p.js";function P(e,t){let n=i(t,`disabled`,3,!1);var r=F(),s=p(r),d=p(s),f=c(d,!0),m=b(d,2),y=c(m,!0);l(s);var x=b(s,2),S=p(x),C=e=>{var n=u(),r=h(n);g(r,()=>t.before),o(e,n)};_(S,e=>{t.before&&e(C)});var T=b(S,2);j(T,{get checked(){return t.checked},get onchange(){return t.onchange},get label(){return t.label},get disabled(){return n()}}),l(x),l(r),v(()=>{w(r,`data-setting-target`,t.id),a(f,t.label),a(y,t.hint)}),o(e,r)}var F;function I(){return(I=e((()=>{m(),r(),S(),A(),F=y(`<div class="flex items-center justify-between gap-4"><div class="flex flex-col gap-0.5 min-w-0"><span class="text-sm font-medium text-brand-text-primary"> </span> <p class="text-xs text-brand-text-secondary"> </p></div> <div class="flex items-center gap-3 shrink-0"><!> <!></div></div>`)})))()}function L(e,t){C(t,!1),s();var n=U(),r=h(n);V(r,{name:`On`,parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <div class="w-[28rem]">
      <SettingsToggleRow
        {...props}
        onchange={(checked) => {
          set({ checked });
          props.onchange(checked);
        }}
      />
    </div>
  {/snippet}
</ControlledStory>`}}});var i=b(r,2);V(i,{name:`Off`,args:{checked:!1},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <div class="w-[28rem]">
      <SettingsToggleRow
        {...props}
        onchange={(checked) => {
          set({ checked });
          props.onchange(checked);
        }}
      />
    </div>
  {/snippet}
</ControlledStory>`}}}),o(e,n),x()}var R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{n(),m(),r(),T(),O(),I(),M(),S(),D(),t(),{fn:R}=__STORYBOOK_MODULE_TEST__,z=(e,t=f,n=f)=>{N(e,{get args(){return t()},get context(){return n()},children:(e,t=f,n=f)=>{var r=H();P(p(r),d(t,{onchange:e=>{n()({checked:e}),t().onchange(e)}})),l(r),o(e,r)},$$slots:{default:!0}})},B={title:`Settings/SettingsToggleRow`,component:P,render:z,args:{label:`Show album name`,hint:`Include the album title in your Discord status.`,checked:!0,onchange:R()}},{Story:V}=E(B),H=y(`<div class="w-[28rem]"><!></div>`),U=y(`<!> <!>`,1),W=k(L,B),G=[`On`,`Off`],K={name:`On`,...W.On,tags:[`svelte-csf-v5`]},q={name:`Off`,...W.Off,tags:[`svelte-csf-v5`]}})))()}J();export{q as Off,K as On,G as __namedExportsOrder,B as default};