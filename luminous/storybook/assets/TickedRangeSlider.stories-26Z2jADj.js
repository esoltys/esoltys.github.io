import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{En as t,Gn as n,Hn as r,Kr as i,Lr as a,Ni as o,Nn as s,Or as c,Pi as l,Sr as u,Tn as d,Tr as f,Xr as p,Zr as m,cr as h,dn as g,fn as _,ir as v,jn as y,ln as b,mr as x,oi as S,or as C,pr as w,ri as T,sn as E,vr as D,wn as O,wr as k,xr as A,yr as j}from"./iframe-DTeRHkBy.js";import{i as M,n as N,o as P,r as F,t as I}from"./create-runtime-stories-CR5vukIe.js";import{n as L,t as ee}from"./storyArgs-CE0TqQer.js";function R(e,o){m(o,!0);let l=b(o,`formatTick`,3,e=>String(e)),u=b(o,`tickRowClass`,3,`h-4`),h=b(o,`tickBarClass`,3,`mb-0.5`),g=b(o,`tickLabelClass`,3,``),_=b(o,`class`,3,``),w=i(()=>(o.value-o.min)/(o.max-o.min)*100),T=i(()=>Array.from({length:o.tickCount+1},(e,t)=>o.min+(o.max-o.min)*t/o.tickCount));var E=B(),D=A(E);O(D);var j=f(D,2),M=A(j);r(M,20,()=>c(T),e=>e,(e,t)=>{var r=z(),i=A(r),c=f(i,2),u=k(c,!0);S(r),a(e=>{y(r,`inset-inline-start: ${(t-o.min)/(o.max-o.min)*100}%`),s(i,1,`h-1 w-[1px] bg-brand-border ${h()??``}`),s(c,1,n(g())),v(u,e),c.dir=c.dir},[()=>l()(t)]),C(e,r)}),S(M),S(j),S(E),a(()=>{s(E,1,`flex flex-col ${_()??``}`),d(D,`id`,o.id),d(D,`min`,o.min),d(D,`max`,o.max),d(D,`step`,o.step),t(D,o.value),y(D,`--range-value: ${c(w)??``}%`),s(M,1,`relative w-full ${u()??``} text-[9px] text-brand-text-secondary font-medium mt-0.5`)}),x(`input`,D,e=>o.oninput?.(Number(e.currentTarget.value))),x(`change`,D,e=>o.onchange?.(Number(e.currentTarget.value))),C(e,E),p()}var z,B;function V(){return(V=e((()=>{j(),D(),E(),z=h(`<div class="absolute top-0 flex flex-col items-center -translate-x-1/2 rtl:translate-x-1/2"><div></div> <span dir="ltr"> </span></div>`),B=h(`<div><input type="range" class="themed-range range-fill w-full h-1.5 rounded-lg"/> <div class="px-[7px]"><div aria-hidden="true"></div></div></div>`),w([`input`,`change`])})))()}function te(e,t){m(t,!1),_();var n=q(),r=u(n);G(r,{name:`Centred`,get template(){return U},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
<div class="w-80 flex flex-col gap-1">
  <label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label>
  <TickedRangeSlider
    {...args}
    oninput={(v) => {
      updateArgs(context, { value: v });
      args.oninput?.(v);
    }}
  />
</div>`}}});var i=f(r,2);G(i,{name:`Boosted`,args:{value:6},get template(){return U},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
<div class="w-80 flex flex-col gap-1">
  <label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label>
  <TickedRangeSlider
    {...args}
    oninput={(v) => {
      updateArgs(context, { value: v });
      args.oninput?.(v);
    }}
  />
</div>`}}});var a=f(i,2);G(a,{name:`Off-grid value`,args:{value:-3.78},get template(){return U},parameters:{docs:{description:{story:`A value off the step grid (an imported preset's -3.78 dB) is kept, not
snapped to the nearest step.`}},__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
<div class="w-80 flex flex-col gap-1">
  <label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label>
  <TickedRangeSlider
    {...args}
    oninput={(v) => {
      updateArgs(context, { value: v });
      args.oninput?.(v);
    }}
  />
</div>`}}}),C(e,n),p()}var H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{o(),j(),D(),P(),F(),V(),ee(),E(),N(),l(),{fn:H}=__STORYBOOK_MODULE_TEST__,U=(e,t=T,n=T)=>{var r=K();R(f(A(r),2),g(t,{oninput:e=>{L(n(),{value:e}),t().oninput?.(e)}})),S(r),C(e,r)},W={title:`Primitives/TickedRangeSlider`,component:R,args:{id:`preamp`,min:-24,max:12,step:.5,value:0,tickCount:6,formatTick:e=>`${e>0?`+`:``}${e}`,oninput:H()},parameters:{docs:{description:{component:``}}}},{Story:G}=M(W),K=h(`<div class="w-80 flex flex-col gap-1"><label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label> <!></div>`),q=h(`<!> <!> <!>`,1),J=I(te,W),Y=[`Centred`,`Boosted`,`OffGridValue`],X={name:`Centred`,...J.Centred,tags:[`svelte-csf-v5`]},Z={name:`Boosted`,...J.Boosted,tags:[`svelte-csf-v5`]},Q={name:`Off-grid value`,...J.OffGridValue,tags:[`svelte-csf-v5`]}})))()}$();export{Z as Boosted,X as Centred,Q as OffGridValue,Y as __namedExportsOrder,W as default};