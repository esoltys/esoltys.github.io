import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,C as i,Ct as a,Dt as o,E as s,Ft as c,J as l,K as u,Kt as d,On as f,Pt as p,R as m,T as h,Tn as g,Ut as _,V as v,Vt as y,Wt as b,Xt as x,at as ee,ct as te,in as S,kt as C,mn as w,qt as T,vn as E,x as D,yn as O,z as k}from"./chunk-VAS652SN-qLg9-_io.js";import{t as A}from"./legacy-HvDMUr81.js";import{i as j,n as M,r as N,t as P}from"./create-runtime-stories-BL1_6jJc.js";import{n as F,t as I}from"./ControlledStory-DPT0QN7p.js";function L(e,t){O(t,!0);let n=i(t,`formatTick`,3,e=>String(e)),r=i(t,`tickRowClass`,3,`h-4`),s=i(t,`tickBarClass`,3,`mb-0.5`),p=i(t,`tickLabelClass`,3,``),h=i(t,`class`,3,``),g=w(()=>(t.value-t.min)/(t.max-t.min)*100),y=w(()=>Array.from({length:t.tickCount+1},(e,n)=>t.min+(t.max-t.min)*n/t.tickCount));var b=z(),C=_(b);m(C);var D=T(C,2),A=_(D);ee(A,20,()=>x(y),e=>e,(e,r)=>{var i=R(),c=_(i),m=T(c,2),h=d(m,!0);f(i),S(e=>{u(i,`inset-inline-start: ${(r-t.min)/(t.max-t.min)*100}%`),l(c,1,`h-1 w-[1px] bg-brand-border ${s()??``}`),l(m,1,te(p())),a(h,e),m.dir=m.dir},[()=>n()(r)]),o(e,i)}),f(A),f(D),f(b),S(()=>{l(b,1,`flex flex-col ${h()??``}`),k(C,`id`,t.id),k(C,`min`,t.min),k(C,`max`,t.max),k(C,`step`,t.step),v(C,t.value),u(C,`--range-value: ${x(g)??``}%`),l(A,1,`relative w-full ${r()??``} text-[9px] text-brand-text-secondary font-medium mt-0.5`)}),c(`input`,C,e=>t.oninput?.(Number(e.currentTarget.value))),c(`change`,C,e=>t.onchange?.(Number(e.currentTarget.value))),o(e,b),E()}var R,z;function B(){return(B=e((()=>{y(),r(),D(),R=C(`<div class="absolute top-0 flex flex-col items-center -translate-x-1/2 rtl:translate-x-1/2"><div></div> <span dir="ltr"> </span></div>`),z=C(`<div><input type="range" class="themed-range range-fill w-full h-1.5 rounded-lg"/> <div class="px-[7px]"><div aria-hidden="true"></div></div></div>`),p([`input`,`change`])})))()}function V(e,t){O(t,!1),s();var n=q(),r=b(n);G(r,{name:`Centred`,get template(){return U},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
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
</div>`}}});var i=T(r,2);G(i,{name:`Boosted`,args:{value:6},get template(){return U},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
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
</div>`}}});var a=T(i,2);G(a,{name:`Off-grid value`,args:{value:-3.78},get template(){return U},parameters:{docs:{description:{story:`A value off the step grid (an imported preset's -3.78 dB) is kept, not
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
</div>`}}}),o(e,n),E()}var H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),y(),r(),A(),N(),B(),F(),D(),M(),t(),{fn:H}=__STORYBOOK_MODULE_TEST__,U=(e,t=g,n=g)=>{var r=K(),i=T(_(r),2);I(i,{get args(){return t()},get context(){return n()},children:(e,t=g,n=g)=>{L(e,h(t,{oninput:e=>{n()({value:e}),t().oninput?.(e)}}))},$$slots:{default:!0}}),f(r),o(e,r)},W={title:`Primitives/TickedRangeSlider`,component:L,args:{id:`preamp`,min:-24,max:12,step:.5,value:0,tickCount:6,formatTick:e=>`${e>0?`+`:``}${e}`,oninput:H()},parameters:{docs:{description:{component:``}}}},{Story:G}=j(W),K=C(`<div class="w-80 flex flex-col gap-1"><label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label> <!></div>`),q=C(`<!> <!> <!>`,1),J=P(V,W),Y=[`Centred`,`Boosted`,`OffGridValue`],X={name:`Centred`,...J.Centred,tags:[`svelte-csf-v5`]},Z={name:`Boosted`,...J.Boosted,tags:[`svelte-csf-v5`]},Q={name:`Off-grid value`,...J.OffGridValue,tags:[`svelte-csf-v5`]}})))()}$();export{Z as Boosted,X as Centred,Q as OffGridValue,Y as __namedExportsOrder,W as default};