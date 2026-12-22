import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,C as i,Ct as a,Dn as o,Dt as s,E as c,En as l,In as u,Kt as d,Nn as f,Ot as p,T as m,Ut as h,Vt as g,Wt as _,bt as v,ft as y,kt as b,on as x,qt as S,x as C,z as w}from"./chunk-VAS652SN-CLOVDBUS.js";import{t as T}from"./legacy-H6ZjQ9F2.js";import{i as E,n as D,r as O,t as k}from"./create-runtime-stories-DG3WoCxe.js";import{n as A,t as j}from"./Toggle-od3v0cwz.js";import{n as M,t as N}from"./ControlledStory-3Zaa8QGk.js";function P(e,t){let n=i(t,`disabled`,3,!1);var r=F(),o=h(r),c=h(o),l=d(c,!0),f=S(c,2),m=d(f,!0);u(o);var g=S(o,2),b=h(g),C=e=>{var n=p(),r=_(n);v(r,()=>t.before),s(e,n)};y(b,e=>{t.before&&e(C)});var T=S(b,2);j(T,{get checked(){return t.checked},get onchange(){return t.onchange},get label(){return t.label},get disabled(){return n()}}),u(g),u(r),x(()=>{w(r,`data-setting-target`,t.id),a(l,t.label),a(m,t.hint)}),s(e,r)}var F;function I(){return(I=e((()=>{g(),r(),C(),A(),F=b(`<div class="flex items-center justify-between gap-4"><div class="flex flex-col gap-0.5 min-w-0"><span class="text-sm font-medium text-brand-text-primary"> </span> <p class="text-xs text-brand-text-secondary"> </p></div> <div class="flex items-center gap-3 shrink-0"><!> <!></div></div>`)})))()}function L(e,t){o(t,!1),c();var n=U(),r=_(n);V(r,{name:`On`,parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}});var i=S(r,2);V(i,{name:`Off`,args:{checked:!1},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}}),s(e,n),l()}var R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{n(),g(),r(),T(),O(),I(),M(),C(),D(),t(),{fn:R}=__STORYBOOK_MODULE_TEST__,z=(e,t=f,n=f)=>{N(e,{get args(){return t()},get context(){return n()},children:(e,t=f,n=f)=>{var r=H();P(h(r),m(t,{onchange:e=>{n()({checked:e}),t().onchange(e)}})),u(r),s(e,r)},$$slots:{default:!0}})},B={title:`Settings/SettingsToggleRow`,component:P,render:z,args:{label:`Show album name`,hint:`Include the album title in your Discord status.`,checked:!0,onchange:R()}},{Story:V}=E(B),H=b(`<div class="w-[28rem]"><!></div>`),U=b(`<!> <!>`,1),W=k(L,B),G=[`On`,`Off`],K={name:`On`,...W.On,tags:[`svelte-csf-v5`]},q={name:`Off`,...W.Off,tags:[`svelte-csf-v5`]}})))()}J();export{q as Off,K as On,G as __namedExportsOrder,B as default};