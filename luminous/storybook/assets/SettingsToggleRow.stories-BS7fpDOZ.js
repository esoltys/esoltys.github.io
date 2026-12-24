import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as e,t}from"./runtime-qj21A76v.js";import{At as O,C,E,Fn as o,Gt as s,Ht as c,Jt as l,Kt as u,On as d,Rn as f,St as p,T,Tt as h,Ut as g,V,Yt as v,cn as y,jt as b,kn as w,kt as S,mt as a,x}from"./chunk-VAS652SN-U4Ajizl6.js";import{t as m}from"./legacy-CnYzTdq3.js";import{i,n as D,r,t as k}from"./create-runtime-stories-BfdWdcGU.js";import{n as A,t as j}from"./Toggle-BFoRQ6gn.js";import{n as M,t as N}from"./ControlledStory-BUoUL5ca.js";function P(n,e){let t=C(e,`disabled`,3,!1);var E=F(),o=s(E),c=s(o),d=l(c,!0),T=v(c,2),g=l(T,!0);f(o);var b=v(o,2),w=s(b),x=n=>{var t=O(),C=u(t);p(C,()=>e.before),S(n,t)};a(w,n=>{e.before&&n(x)});var m=v(w,2);j(m,{get checked(){return e.checked},get onchange(){return e.onchange},get label(){return e.label},get disabled(){return t()}}),f(b),f(E),y(()=>{V(E,`data-setting-target`,e.id),h(d,e.label),h(g,e.hint)}),S(n,E)}var F;function I(){return(I=n((()=>{g(),c(),x(),A(),F=b(`<div class="flex items-center justify-between gap-4"><div class="flex flex-col gap-0.5 min-w-0"><span class="text-sm font-medium text-brand-text-primary"> </span> <p class="text-xs text-brand-text-secondary"> </p></div> <div class="flex items-center gap-3 shrink-0"><!> <!></div></div>`)})))()}function L(n,e){w(e,!1),E();var t=U(),O=u(t);_(O,{name:`On`,parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}});var C=v(O,2);_(C,{name:`Off`,args:{checked:!1},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}}),S(n,t),d()}var R,z,B,_,H,U,W,G,K,q;function J(){return(J=n((()=>{t(),g(),c(),m(),r(),I(),M(),x(),D(),e(),{fn:R}=__STORYBOOK_MODULE_TEST__,z=(n,e=o,t=o)=>{N(n,{get args(){return e()},get context(){return t()},children:(n,e=o,t=o)=>{var O=H();P(s(O),T(e,{onchange:n=>{t()({checked:n}),e().onchange(n)}})),f(O),S(n,O)},$$slots:{default:!0}})},B={title:`Settings/SettingsToggleRow`,component:P,render:z,args:{label:`Show album name`,hint:`Include the album title in your Discord status.`,checked:!0,onchange:R()}},{Story:_}=i(B),H=b(`<div class="w-[28rem]"><!></div>`),U=b(`<!> <!>`,1),W=k(L,B),G=[`On`,`Off`],K={name:`On`,...W.On,tags:[`svelte-csf-v5`]},q={name:`Off`,...W.Off,tags:[`svelte-csf-v5`]}})))()}J();export{q as Off,K as On,G as __namedExportsOrder,B as default};