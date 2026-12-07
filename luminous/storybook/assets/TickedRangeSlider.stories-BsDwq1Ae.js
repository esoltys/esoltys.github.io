import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Cr as t,Dn as n,En as r,Er as i,Kn as a,Kr as o,Mn as s,Ni as c,Pi as l,Pn as u,Rr as d,Sr as f,Tn as p,Tr as m,Un as h,Xr as g,Zr as _,ar as v,br as y,cn as b,fn as x,hr as S,kr as C,lr as w,mr as T,oi as E,pn as D,ri as O,sr as k,un as A,yr as j}from"./iframe-CkhF3MVK.js";import{i as M,n as N,o as P,r as F,t as I}from"./create-runtime-stories-CoMQzrXi.js";import{n as L,t as ee}from"./storyArgs-CYtigZAX.js";function R(e,t){_(t,!0);let c=A(t,`formatTick`,3,e=>String(e)),l=A(t,`tickRowClass`,3,`h-4`),y=A(t,`tickBarClass`,3,`mb-0.5`),b=A(t,`tickLabelClass`,3,``),x=A(t,`class`,3,``),w=o(()=>(t.value-t.min)/(t.max-t.min)*100),T=o(()=>Array.from({length:t.tickCount+1},(e,n)=>t.min+(t.max-t.min)*n/t.tickCount));var D=B(),O=f(D);p(O);var j=i(O,2),M=f(j);h(M,20,()=>C(T),e=>e,(e,n)=>{var r=z(),o=f(r),l=i(o,2),p=m(l,!0);E(r),d(e=>{s(r,`inset-inline-start: ${(n-t.min)/(t.max-t.min)*100}%`),u(o,1,`h-1 w-[1px] bg-brand-border ${y()??``}`),u(l,1,a(b())),v(p,e),l.dir=l.dir},[()=>c()(n)]),k(e,r)}),E(M),E(j),E(D),d(()=>{u(D,1,`flex flex-col ${x()??``}`),r(O,`id`,t.id),r(O,`min`,t.min),r(O,`max`,t.max),r(O,`step`,t.step),n(O,t.value),s(O,`--range-value: ${C(w)??``}%`),u(M,1,`relative w-full ${l()??``} text-[9px] text-brand-text-secondary font-medium mt-0.5`)}),S(`input`,O,e=>t.oninput?.(Number(e.currentTarget.value))),S(`change`,O,e=>t.onchange?.(Number(e.currentTarget.value))),k(e,D),g()}var z,B;function V(){return(V=e((()=>{y(),j(),b(),z=w(`<div class="absolute top-0 flex flex-col items-center -translate-x-1/2 rtl:translate-x-1/2"><div></div> <span dir="ltr"> </span></div>`),B=w(`<div><input type="range" class="themed-range range-fill w-full h-1.5 rounded-lg"/> <div class="px-[7px]"><div aria-hidden="true"></div></div></div>`),T([`input`,`change`])})))()}function te(e,n){_(n,!1),D();var r=q(),a=t(r);G(a,{name:`Centred`,get template(){return U},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
<div class="w-80 flex flex-col gap-1">
  <label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label>
  <TickedRangeSlider
    {...args}
    oninput={(v) => {
      updateArgs(context, { value: v });
      args.oninput?.(v);
    }}
  />
</div>`}}});var o=i(a,2);G(o,{name:`Boosted`,args:{value:6},get template(){return U},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
<div class="w-80 flex flex-col gap-1">
  <label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label>
  <TickedRangeSlider
    {...args}
    oninput={(v) => {
      updateArgs(context, { value: v });
      args.oninput?.(v);
    }}
  />
</div>`}}});var s=i(o,2);G(s,{name:`Off-grid value`,args:{value:-3.78},get template(){return U},parameters:{docs:{description:{story:`A value off the step grid (an imported preset's -3.78 dB) is kept, not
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
</div>`}}}),k(e,r),g()}var H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{c(),y(),j(),P(),F(),V(),ee(),b(),N(),l(),{fn:H}=__STORYBOOK_MODULE_TEST__,U=(e,t=O,n=O)=>{var r=K();R(i(f(r),2),x(t,{oninput:e=>{L(n(),{value:e}),t().oninput?.(e)}})),E(r),k(e,r)},W={title:`Primitives/TickedRangeSlider`,component:R,args:{id:`preamp`,min:-24,max:12,step:.5,value:0,tickCount:6,formatTick:e=>`${e>0?`+`:``}${e}`,oninput:H()},parameters:{docs:{description:{component:``}}}},{Story:G}=M(W),K=w(`<div class="w-80 flex flex-col gap-1"><label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label> <!></div>`),q=w(`<!> <!> <!>`,1),J=I(te,W),Y=[`Centred`,`Boosted`,`OffGridValue`],X={name:`Centred`,...J.Centred,tags:[`svelte-csf-v5`]},Z={name:`Boosted`,...J.Boosted,tags:[`svelte-csf-v5`]},Q={name:`Off-grid value`,...J.OffGridValue,tags:[`svelte-csf-v5`]}})))()}$();export{Z as Boosted,X as Centred,Q as OffGridValue,Y as __namedExportsOrder,W as default};