import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{Bt as r,C as i,Ct as a,Dt as o,E as s,En as c,Ft as l,J as u,K as d,Kt as f,Pt as p,R as m,T as h,Ut as g,V as _,Vt as v,Wt as y,Xt as b,an as x,at as S,bn as C,ct as w,hn as T,kn as E,kt as D,qt as O,x as k,yn as A,z as j}from"./chunk-VAS652SN-CP9tHJ1j.js";import{t as M}from"./legacy-B2YTRy3l.js";import{i as N,n as P,r as ee,t as te}from"./create-runtime-stories-D-CiA0Vw.js";import{n as F,t as I}from"./ControlledStory-CiHr9NEA.js";function L(e,t){C(t,!0);let n=i(t,`formatTick`,3,e=>String(e)),r=i(t,`tickRowClass`,3,`h-4`),s=i(t,`tickBarClass`,3,`mb-0.5`),c=i(t,`tickLabelClass`,3,``),p=i(t,`class`,3,``),h=T(()=>(t.value-t.min)/(t.max-t.min)*100),v=T(()=>Array.from({length:t.tickCount+1},(e,n)=>t.min+(t.max-t.min)*n/t.tickCount));var y=z(),D=g(y);m(D);var k=O(D,2),M=g(k);S(M,20,()=>b(v),e=>e,(e,r)=>{var i=R(),l=g(i),p=O(l,2),m=f(p,!0);E(i),x(e=>{d(i,`inset-inline-start: ${(r-t.min)/(t.max-t.min)*100}%`),u(l,1,`h-1 w-[1px] bg-brand-border ${s()??``}`),u(p,1,w(c())),a(m,e),p.dir=p.dir},[()=>n()(r)]),o(e,i)}),E(M),E(k),E(y),x(()=>{u(y,1,`flex flex-col ${p()??``}`),j(D,`id`,t.id),j(D,`min`,t.min),j(D,`max`,t.max),j(D,`step`,t.step),_(D,t.value),d(D,`--range-value: ${b(h)??``}%`),u(M,1,`relative w-full ${r()??``} text-[9px] text-brand-text-secondary font-medium mt-0.5`)}),l(`input`,D,e=>t.oninput?.(Number(e.currentTarget.value))),l(`change`,D,e=>t.onchange?.(Number(e.currentTarget.value))),o(e,y),A()}var R,z;function B(){return(B=e((()=>{v(),r(),k(),R=D(`<div class="absolute top-0 flex flex-col items-center -translate-x-1/2 rtl:translate-x-1/2"><div></div> <span dir="ltr"> </span></div>`),z=D(`<div><input type="range" class="themed-range range-fill w-full h-1.5 rounded-lg"/> <div class="px-[7px]"><div aria-hidden="true"></div></div></div>`),p([`input`,`change`])})))()}function V(e,t){C(t,!1),s();var n=q(),r=y(n);G(r,{name:`Centred`,get template(){return U},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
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
</div>`}}});var i=O(r,2);G(i,{name:`Boosted`,args:{value:6},get template(){return U},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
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
</div>`}}});var a=O(i,2);G(a,{name:`Off-grid value`,args:{value:-3.78},get template(){return U},parameters:{docs:{description:{story:`A value off the step grid (an imported preset's -3.78 dB) is kept, not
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
</div>`}}}),o(e,n),A()}var H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),v(),r(),M(),ee(),B(),F(),k(),P(),t(),{fn:H}=__STORYBOOK_MODULE_TEST__,U=(e,t=c,n=c)=>{var r=K(),i=O(g(r),2);I(i,{get args(){return t()},get context(){return n()},children:(e,t=c,n=c)=>{L(e,h(t,{oninput:e=>{n()({value:e}),t().oninput?.(e)}}))},$$slots:{default:!0}}),E(r),o(e,r)},W={title:`Primitives/TickedRangeSlider`,component:L,args:{id:`preamp`,min:-24,max:12,step:.5,value:0,tickCount:6,formatTick:e=>`${e>0?`+`:``}${e}`,oninput:H()},parameters:{docs:{description:{component:``}}}},{Story:G}=N(W),K=D(`<div class="w-80 flex flex-col gap-1"><label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label> <!></div>`),q=D(`<!> <!> <!>`,1),J=te(V,W),Y=[`Centred`,`Boosted`,`OffGridValue`],X={name:`Centred`,...J.Centred,tags:[`svelte-csf-v5`]},Z={name:`Boosted`,...J.Boosted,tags:[`svelte-csf-v5`]},Q={name:`Off-grid value`,...J.OffGridValue,tags:[`svelte-csf-v5`]}})))()}$();export{Z as Boosted,X as Centred,Q as OffGridValue,Y as __namedExportsOrder,W as default};