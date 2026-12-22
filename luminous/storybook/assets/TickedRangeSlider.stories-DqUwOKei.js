import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,C as i,Ct as a,Dn as o,Dt as s,E as c,En as l,Ft as u,In as d,J as f,K as p,Kt as ee,Nn as m,Pt as h,R as g,Sn as _,T as v,Ut as y,V as te,Vt as b,Wt as x,Xt as S,at as C,ct as w,kt as T,on as E,qt as D,x as O,z as k}from"./chunk-VAS652SN-CLOVDBUS.js";import{t as A}from"./legacy-H6ZjQ9F2.js";import{i as j,n as M,r as N,t as P}from"./create-runtime-stories-DG3WoCxe.js";import{n as F,t as I}from"./ControlledStory-3Zaa8QGk.js";function L(e,t){o(t,!0);let n=i(t,`formatTick`,3,e=>String(e)),r=i(t,`tickRowClass`,3,`h-4`),c=i(t,`tickBarClass`,3,`mb-0.5`),m=i(t,`tickLabelClass`,3,``),h=i(t,`class`,3,``),v=_(()=>(t.value-t.min)/(t.max-t.min)*100),b=_(()=>Array.from({length:t.tickCount+1},(e,n)=>t.min+(t.max-t.min)*n/t.tickCount));var x=z(),T=y(x);g(T);var O=D(T,2),A=y(O);C(A,20,()=>S(b),e=>e,(e,r)=>{var i=R(),o=y(i),l=D(o,2),u=ee(l,!0);d(i),E(e=>{p(i,`inset-inline-start: ${(r-t.min)/(t.max-t.min)*100}%`),f(o,1,`h-1 w-[1px] bg-brand-border ${c()??``}`),f(l,1,w(m())),a(u,e),l.dir=l.dir},[()=>n()(r)]),s(e,i)}),d(A),d(O),d(x),E(()=>{f(x,1,`flex flex-col ${h()??``}`),k(T,`id`,t.id),k(T,`min`,t.min),k(T,`max`,t.max),k(T,`step`,t.step),te(T,t.value),p(T,`--range-value: ${S(v)??``}%`),f(A,1,`relative w-full ${r()??``} text-[9px] text-brand-text-secondary font-medium mt-0.5`)}),u(`input`,T,e=>t.oninput?.(Number(e.currentTarget.value))),u(`change`,T,e=>t.onchange?.(Number(e.currentTarget.value))),s(e,x),l()}var R,z;function B(){return(B=e((()=>{b(),r(),O(),R=T(`<div class="absolute top-0 flex flex-col items-center -translate-x-1/2 rtl:translate-x-1/2"><div></div> <span dir="ltr"> </span></div>`),z=T(`<div><input type="range" class="themed-range range-fill w-full h-1.5 rounded-lg"/> <div class="px-[7px]"><div aria-hidden="true"></div></div></div>`),h([`input`,`change`])})))()}function V(e,t){o(t,!1),c();var n=q(),r=x(n);G(r,{name:`Centred`,get template(){return U},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
<div class="w-80 flex flex-col gap-1">
  <label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label>
  <ControlledStory {args} {context}>
    {#snippet children(props, set)}
      <TickedRangeSlider
        {...props}
        oninput={(v) => {
          set({ value: v });
          props.oninput?.(v);
        }}
      />
    {/snippet}
  </ControlledStory>
</div>`}}});var i=D(r,2);G(i,{name:`Boosted`,args:{value:6},get template(){return U},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
<div class="w-80 flex flex-col gap-1">
  <label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label>
  <ControlledStory {args} {context}>
    {#snippet children(props, set)}
      <TickedRangeSlider
        {...props}
        oninput={(v) => {
          set({ value: v });
          props.oninput?.(v);
        }}
      />
    {/snippet}
  </ControlledStory>
</div>`}}});var a=D(i,2);G(a,{name:`Off-grid value`,args:{value:-3.78},get template(){return U},parameters:{docs:{description:{story:`A value off the step grid (an imported preset's -3.78 dB) is kept, not
snapped to the nearest step.`}},__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
<div class="w-80 flex flex-col gap-1">
  <label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label>
  <ControlledStory {args} {context}>
    {#snippet children(props, set)}
      <TickedRangeSlider
        {...props}
        oninput={(v) => {
          set({ value: v });
          props.oninput?.(v);
        }}
      />
    {/snippet}
  </ControlledStory>
</div>`}}}),s(e,n),l()}var H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),b(),r(),A(),N(),B(),F(),O(),M(),t(),{fn:H}=__STORYBOOK_MODULE_TEST__,U=(e,t=m,n=m)=>{var r=K(),i=D(y(r),2);I(i,{get args(){return t()},get context(){return n()},children:(e,t=m,n=m)=>{L(e,v(t,{oninput:e=>{n()({value:e}),t().oninput?.(e)}}))},$$slots:{default:!0}}),d(r),s(e,r)},W={title:`Primitives/TickedRangeSlider`,component:L,args:{id:`preamp`,min:-24,max:12,step:.5,value:0,tickCount:6,formatTick:e=>`${e>0?`+`:``}${e}`,oninput:H()},parameters:{docs:{description:{component:``}}}},{Story:G}=j(W),K=T(`<div class="w-80 flex flex-col gap-1"><label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label> <!></div>`),q=T(`<!> <!> <!>`,1),J=P(V,W),Y=[`Centred`,`Boosted`,`OffGridValue`],X={name:`Centred`,...J.Centred,tags:[`svelte-csf-v5`]},Z={name:`Boosted`,...J.Boosted,tags:[`svelte-csf-v5`]},Q={name:`Off-grid value`,...J.OffGridValue,tags:[`svelte-csf-v5`]}})))()}$();export{Z as Boosted,X as Centred,Q as OffGridValue,Y as __namedExportsOrder,W as default};