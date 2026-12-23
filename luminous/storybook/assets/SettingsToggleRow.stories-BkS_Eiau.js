import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{At as r,C as i,E as a,Fn as o,Gt as s,Ht as c,Jt as l,Kt as u,On as d,Rn as f,St as p,T as m,Tt as h,Ut as g,V as _,Yt as v,cn as y,jt as b,kn as x,kt as S,mt as C,x as w}from"./chunk-VAS652SN-DdZvzr1T.js";import{t as T}from"./legacy-dlQcSQW7.js";import{i as E,n as D,r as O,t as k}from"./create-runtime-stories-DTen29TA.js";import{n as A,t as j}from"./Toggle-mSFEKwaA.js";import{n as M,t as N}from"./ControlledStory-B0AycP1S.js";function P(e,t){let n=i(t,`disabled`,3,!1);var a=F(),o=s(a),c=s(o),d=l(c,!0),m=v(c,2),g=l(m,!0);f(o);var b=v(o,2),x=s(b),w=e=>{var n=r(),i=u(n);p(i,()=>t.before),S(e,n)};C(x,e=>{t.before&&e(w)});var T=v(x,2);j(T,{get checked(){return t.checked},get onchange(){return t.onchange},get label(){return t.label},get disabled(){return n()}}),f(b),f(a),y(()=>{_(a,`data-setting-target`,t.id),h(d,t.label),h(g,t.hint)}),S(e,a)}var F;function I(){return(I=e((()=>{g(),c(),w(),A(),F=b(`<div class="flex items-center justify-between gap-4"><div class="flex flex-col gap-0.5 min-w-0"><span class="text-sm font-medium text-brand-text-primary"> </span> <p class="text-xs text-brand-text-secondary"> </p></div> <div class="flex items-center gap-3 shrink-0"><!> <!></div></div>`)})))()}function L(e,t){x(t,!1),a();var n=U(),r=u(n);V(r,{name:`On`,parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}});var i=v(r,2);V(i,{name:`Off`,args:{checked:!1},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}}),S(e,n),d()}var R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{n(),g(),c(),T(),O(),I(),M(),w(),D(),t(),{fn:R}=__STORYBOOK_MODULE_TEST__,z=(e,t=o,n=o)=>{N(e,{get args(){return t()},get context(){return n()},children:(e,t=o,n=o)=>{var r=H();P(s(r),m(t,{onchange:e=>{n()({checked:e}),t().onchange(e)}})),f(r),S(e,r)},$$slots:{default:!0}})},B={title:`Settings/SettingsToggleRow`,component:P,render:z,args:{label:`Show album name`,hint:`Include the album title in your Discord status.`,checked:!0,onchange:R()}},{Story:V}=E(B),H=b(`<div class="w-[28rem]"><!></div>`),U=b(`<!> <!>`,1),W=k(L,B),G=[`On`,`Off`],K={name:`On`,...W.On,tags:[`svelte-csf-v5`]},q={name:`Off`,...W.Off,tags:[`svelte-csf-v5`]}})))()}J();export{q as Off,K as On,G as __namedExportsOrder,B as default};