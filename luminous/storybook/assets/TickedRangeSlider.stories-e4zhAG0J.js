import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$r as t,Ai as n,Dn as r,Hr as i,Kr as a,Nr as o,Rn as s,Sn as c,Vn as l,_r as u,an as d,bn as f,br as p,cn as m,er as ee,hr as h,ir as g,ki as _,kn as v,lr as y,mr as b,ni as x,nr as S,qr as C,rn as w,sn as T,ur as E,vr as D,wr as O,xn as k,xr as A}from"./iframe-cw9Pu9NF.js";import{i as j,n as M,o as N,r as P,t as F}from"./create-runtime-stories-BNkHV134.js";import{n as I,t as L}from"./storyArgs-CZMM2e5t.js";function R(e,t){C(t,!0);let n=d(t,`formatTick`,3,e=>String(e)),m=d(t,`tickRowClass`,3,`h-4`),h=d(t,`tickBarClass`,3,`mb-0.5`),g=d(t,`tickLabelClass`,3,``),_=d(t,`class`,3,``),y=i(()=>(t.value-t.min)/(t.max-t.min)*100),b=i(()=>Array.from({length:t.tickCount+1},(e,n)=>t.min+(t.max-t.min)*n/t.tickCount));var w=B(),T=u(w);f(T);var D=A(T,2),j=u(D);s(j,20,()=>O(b),e=>e,(e,i)=>{var a=z(),s=u(a),c=A(s,2),d=p(c,!0);x(a),o(e=>{r(a,`inset-inline-start: ${(i-t.min)/(t.max-t.min)*100}%`),v(s,1,`h-1 w-[1px] bg-brand-border ${h()??``}`),v(c,1,l(g())),ee(d,e),c.dir=c.dir},[()=>n()(i)]),S(e,a)}),x(j),x(D),x(w),o(()=>{v(w,1,`flex flex-col ${_()??``}`),k(T,`id`,t.id),k(T,`min`,t.min),k(T,`max`,t.max),k(T,`step`,t.step),c(T,t.value),r(T,`--range-value: ${O(y)??``}%`),v(j,1,`relative w-full ${m()??``} text-[9px] text-brand-text-secondary font-medium mt-0.5`)}),E(`input`,T,e=>t.oninput?.(Number(e.currentTarget.value))),E(`change`,T,e=>t.onchange?.(Number(e.currentTarget.value))),S(e,w),a()}var z,B;function V(){return(V=e((()=>{h(),b(),w(),z=g(`<div class="absolute top-0 flex flex-col items-center -translate-x-1/2 rtl:translate-x-1/2"><div></div> <span dir="ltr"> </span></div>`),B=g(`<div><input type="range" class="themed-range range-fill w-full h-1.5 rounded-lg"/> <div class="px-[7px]"><div aria-hidden="true"></div></div></div>`),y([`input`,`change`])})))()}function te(e,t){C(t,!1),m();var n=q(),r=D(n);G(r,{name:`Centred`,get template(){return U},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
<div class="w-80 flex flex-col gap-1">
  <label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label>
  <TickedRangeSlider
    {...args}
    oninput={(v) => {
      updateArgs(context, { value: v });
      args.oninput?.(v);
    }}
  />
</div>`}}});var i=A(r,2);G(i,{name:`Boosted`,args:{value:6},get template(){return U},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
<div class="w-80 flex flex-col gap-1">
  <label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label>
  <TickedRangeSlider
    {...args}
    oninput={(v) => {
      updateArgs(context, { value: v });
      args.oninput?.(v);
    }}
  />
</div>`}}});var o=A(i,2);G(o,{name:`Off-grid value`,args:{value:-3.78},get template(){return U},parameters:{docs:{description:{story:`A value off the step grid (an imported preset's -3.78 dB) is kept, not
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
</div>`}}}),S(e,n),a()}var H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{_(),h(),b(),N(),P(),V(),L(),w(),M(),n(),{fn:H}=__STORYBOOK_MODULE_TEST__,U=(e,n=t,r=t)=>{var i=K();R(A(u(i),2),T(n,{oninput:e=>{I(r(),{value:e}),n().oninput?.(e)}})),x(i),S(e,i)},W={title:`Primitives/TickedRangeSlider`,component:R,args:{id:`preamp`,min:-24,max:12,step:.5,value:0,tickCount:6,formatTick:e=>`${e>0?`+`:``}${e}`,oninput:H()},parameters:{docs:{description:{component:``}}}},{Story:G}=j(W),K=g(`<div class="w-80 flex flex-col gap-1"><label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label> <!></div>`),q=g(`<!> <!> <!>`,1),J=F(te,W),Y=[`Centred`,`Boosted`,`OffGridValue`],X={name:`Centred`,...J.Centred,tags:[`svelte-csf-v5`]},Z={name:`Boosted`,...J.Boosted,tags:[`svelte-csf-v5`]},Q={name:`Off-grid value`,...J.OffGridValue,tags:[`svelte-csf-v5`]}})))()}$();export{Z as Boosted,X as Centred,Q as OffGridValue,Y as __namedExportsOrder,W as default};