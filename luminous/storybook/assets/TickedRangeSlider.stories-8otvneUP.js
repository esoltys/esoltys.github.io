import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ai as t,An as n,Cn as r,Hn as i,Jr as a,On as o,Pr as s,Sr as c,Tr as l,Ur as u,an as d,ar as f,bn as p,cn as m,dr as h,ei as g,gr as _,hr as v,ji as y,qr as b,ri as x,rn as S,rr as C,sn as w,tr as T,ur as E,vr as D,xn as O,xr as k,yr as A,zn as j}from"./iframe-Dv3X0jRS.js";import{t as M}from"./legacy-C61Q1YWT.js";import{i as N,n as ee,r as te,t as P}from"./create-runtime-stories-8DgUNl2a.js";import{n as F,t as I}from"./storyArgs-9dLJk1ZX.js";function L(e,t){a(t,!0);let f=d(t,`formatTick`,3,e=>String(e)),m=d(t,`tickRowClass`,3,`h-4`),g=d(t,`tickBarClass`,3,`mb-0.5`),_=d(t,`tickLabelClass`,3,``),v=d(t,`class`,3,``),y=u(()=>(t.value-t.min)/(t.max-t.min)*100),S=u(()=>Array.from({length:t.tickCount+1},(e,n)=>t.min+(t.max-t.min)*n/t.tickCount));var w=z(),E=D(w);p(E);var A=c(E,2),M=D(A);j(M,20,()=>l(S),e=>e,(e,r)=>{var a=R(),l=D(a),u=c(l,2),d=k(u,!0);x(a),s(e=>{o(a,`inset-inline-start: ${(r-t.min)/(t.max-t.min)*100}%`),n(l,1,`h-1 w-[1px] bg-brand-border ${g()??``}`),n(u,1,i(_())),T(d,e),u.dir=u.dir},[()=>f()(r)]),C(e,a)}),x(M),x(A),x(w),s(()=>{n(w,1,`flex flex-col ${v()??``}`),O(E,`id`,t.id),O(E,`min`,t.min),O(E,`max`,t.max),O(E,`step`,t.step),r(E,t.value),o(E,`--range-value: ${l(y)??``}%`),n(M,1,`relative w-full ${m()??``} text-[9px] text-brand-text-secondary font-medium mt-0.5`)}),h(`input`,E,e=>t.oninput?.(Number(e.currentTarget.value))),h(`change`,E,e=>t.onchange?.(Number(e.currentTarget.value))),C(e,w),b()}var R,z;function B(){return(B=e((()=>{_(),v(),S(),R=f(`<div class="absolute top-0 flex flex-col items-center -translate-x-1/2 rtl:translate-x-1/2"><div></div> <span dir="ltr"> </span></div>`),z=f(`<div><input type="range" class="themed-range range-fill w-full h-1.5 rounded-lg"/> <div class="px-[7px]"><div aria-hidden="true"></div></div></div>`),E([`input`,`change`])})))()}function V(e,t){a(t,!1),m();var n=q(),r=A(n);G(r,{name:`Centred`,get template(){return U},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
<div class="w-80 flex flex-col gap-1">
  <label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label>
  <TickedRangeSlider
    {...args}
    oninput={(v) => {
      updateArgs(context, { value: v });
      args.oninput?.(v);
    }}
  />
</div>`}}});var i=c(r,2);G(i,{name:`Boosted`,args:{value:6},get template(){return U},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
<div class="w-80 flex flex-col gap-1">
  <label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label>
  <TickedRangeSlider
    {...args}
    oninput={(v) => {
      updateArgs(context, { value: v });
      args.oninput?.(v);
    }}
  />
</div>`}}});var o=c(i,2);G(o,{name:`Off-grid value`,args:{value:-3.78},get template(){return U},parameters:{docs:{description:{story:`A value off the step grid (an imported preset's -3.78 dB) is kept, not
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
</div>`}}}),C(e,n),b()}var H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{t(),_(),v(),M(),te(),B(),I(),S(),ee(),y(),{fn:H}=__STORYBOOK_MODULE_TEST__,U=(e,t=g,n=g)=>{var r=K();L(c(D(r),2),w(t,{oninput:e=>{F(n(),{value:e}),t().oninput?.(e)}})),x(r),C(e,r)},W={title:`Primitives/TickedRangeSlider`,component:L,args:{id:`preamp`,min:-24,max:12,step:.5,value:0,tickCount:6,formatTick:e=>`${e>0?`+`:``}${e}`,oninput:H()},parameters:{docs:{description:{component:``}}}},{Story:G}=N(W),K=f(`<div class="w-80 flex flex-col gap-1"><label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label> <!></div>`),q=f(`<!> <!> <!>`,1),J=P(V,W),Y=[`Centred`,`Boosted`,`OffGridValue`],X={name:`Centred`,...J.Centred,tags:[`svelte-csf-v5`]},Z={name:`Boosted`,...J.Boosted,tags:[`svelte-csf-v5`]},Q={name:`Off-grid value`,...J.OffGridValue,tags:[`svelte-csf-v5`]}})))()}$();export{Z as Boosted,X as Centred,Q as OffGridValue,Y as __namedExportsOrder,W as default};