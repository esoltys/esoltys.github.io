import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,C as i,Ct as a,Dt as o,E as s,En as c,Kt as l,Ot as u,T as d,Ut as f,Vt as p,Wt as m,an as h,bn as g,bt as _,ft as v,kn as y,kt as b,qt as x,x as S,yn as C,z as w}from"./chunk-VAS652SN-DqdwuxDH.js";import{t as T}from"./legacy-DPqR0wdp.js";import{i as E,n as D,r as O,t as k}from"./create-runtime-stories-Dm3oRaiJ.js";import{n as A,t as j}from"./Toggle-CeaVU6fr.js";import{n as M,t as N}from"./ControlledStory-MLzFpeN6.js";function P(e,t){let n=i(t,`disabled`,3,!1);var r=F(),s=f(r),c=f(s),d=l(c,!0),p=x(c,2),g=l(p,!0);y(s);var b=x(s,2),S=f(b),C=e=>{var n=u(),r=m(n);_(r,()=>t.before),o(e,n)};v(S,e=>{t.before&&e(C)});var T=x(S,2);j(T,{get checked(){return t.checked},get onchange(){return t.onchange},get label(){return t.label},get disabled(){return n()}}),y(b),y(r),h(()=>{w(r,`data-setting-target`,t.id),a(d,t.label),a(g,t.hint)}),o(e,r)}var F;function I(){return(I=e((()=>{p(),r(),S(),A(),F=b(`<div class="flex items-center justify-between gap-4"><div class="flex flex-col gap-0.5 min-w-0"><span class="text-sm font-medium text-brand-text-primary"> </span> <p class="text-xs text-brand-text-secondary"> </p></div> <div class="flex items-center gap-3 shrink-0"><!> <!></div></div>`)})))()}function L(e,t){g(t,!1),s();var n=U(),r=m(n);V(r,{name:`On`,parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}});var i=x(r,2);V(i,{name:`Off`,args:{checked:!1},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}}),o(e,n),C()}var R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{n(),p(),r(),T(),O(),I(),M(),S(),D(),t(),{fn:R}=__STORYBOOK_MODULE_TEST__,z=(e,t=c,n=c)=>{N(e,{get args(){return t()},get context(){return n()},children:(e,t=c,n=c)=>{var r=H();P(f(r),d(t,{onchange:e=>{n()({checked:e}),t().onchange(e)}})),y(r),o(e,r)},$$slots:{default:!0}})},B={title:`Settings/SettingsToggleRow`,component:P,render:z,args:{label:`Show album name`,hint:`Include the album title in your Discord status.`,checked:!0,onchange:R()}},{Story:V}=E(B),H=b(`<div class="w-[28rem]"><!></div>`),U=b(`<!> <!>`,1),W=k(L,B),G=[`On`,`Off`],K={name:`On`,...W.On,tags:[`svelte-csf-v5`]},q={name:`Off`,...W.Off,tags:[`svelte-csf-v5`]}})))()}J();export{q as Off,K as On,G as __namedExportsOrder,B as default};