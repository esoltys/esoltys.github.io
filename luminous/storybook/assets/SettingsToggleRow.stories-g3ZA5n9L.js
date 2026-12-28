import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as e,t}from"./runtime-qj21A76v.js";import{At as O,C,E,Fn as o,Gt as s,Ht as c,Jt as l,Kt as u,On as d,St as f,T,Tt as m,Ut as h,V,Yt as _,cn as v,jt as y,kn as b,kt as a,mt as S,x,zn as w}from"./chunk-VAS652SN-DI-QKEZF.js";import{t as p}from"./legacy-BrGc_m2k.js";import{i,n as D,r,t as k}from"./create-runtime-stories-Cnw4v0S0.js";import{n as A,t as j}from"./Toggle-DXn6k9TT.js";import{n as M,t as N}from"./ControlledStory-BCttaFrE.js";function P(n,e){let t=C(e,`disabled`,3,!1);var E=F(),o=s(E),c=s(o),d=l(c,!0),T=_(c,2),h=l(T,!0);w(o);var y=_(o,2),b=s(y),x=n=>{var t=O(),C=u(t);f(C,()=>e.before),a(n,t)};S(b,n=>{e.before&&n(x)});var p=_(b,2);j(p,{get checked(){return e.checked},get onchange(){return e.onchange},get label(){return e.label},get disabled(){return t()}}),w(y),w(E),v(()=>{V(E,`data-setting-target`,e.id),m(d,e.label),m(h,e.hint)}),a(n,E)}var F;function I(){return(I=n((()=>{h(),c(),x(),A(),F=y(`<div class="flex items-center justify-between gap-4"><div class="flex flex-col gap-0.5 min-w-0"><span class="text-sm font-medium text-brand-text-primary"> </span> <p class="text-xs text-brand-text-secondary"> </p></div> <div class="flex items-center gap-3 shrink-0"><!> <!></div></div>`)})))()}function L(n,e){b(e,!1),E();var t=U(),O=u(t);g(O,{name:`On`,parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}});var C=_(O,2);g(C,{name:`Off`,args:{checked:!1},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}}),a(n,t),d()}var R,z,B,g,H,U,W,G,K,q;function J(){return(J=n((()=>{t(),h(),c(),p(),r(),I(),M(),x(),D(),e(),{fn:R}=__STORYBOOK_MODULE_TEST__,z=(n,e=o,t=o)=>{N(n,{get args(){return e()},get context(){return t()},children:(n,e=o,t=o)=>{var O=H();P(s(O),T(e,{onchange:n=>{t()({checked:n}),e().onchange(n)}})),w(O),a(n,O)},$$slots:{default:!0}})},B={title:`Settings/SettingsToggleRow`,component:P,render:z,args:{label:`Show album name`,hint:`Include the album title in your Discord status.`,checked:!0,onchange:R()}},{Story:g}=i(B),H=y(`<div class="w-[28rem]"><!></div>`),U=y(`<!> <!>`,1),W=k(L,B),G=[`On`,`Off`],K={name:`On`,...W.On,tags:[`svelte-csf-v5`]},q={name:`Off`,...W.Off,tags:[`svelte-csf-v5`]}})))()}J();export{q as Off,K as On,G as __namedExportsOrder,B as default};