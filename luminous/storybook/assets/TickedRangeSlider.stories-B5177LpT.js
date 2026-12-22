import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{B as r,C as i,E as a,Fn as o,Gt as s,Ht as c,It as l,J as u,Jt as d,Kt as f,Lt as p,On as m,Qt as h,Rn as g,T as _,Tt as v,U as y,Ut as b,V as x,X as S,Yt as C,cn as w,jt as T,kn as E,kt as D,st as O,ut as k,wn as A,x as j}from"./chunk-VAS652SN-DdZvzr1T.js";import{t as M}from"./legacy-dlQcSQW7.js";import{i as N,n as P,r as F,t as I}from"./create-runtime-stories-DTen29TA.js";import{n as L,t as ee}from"./ControlledStory-B0AycP1S.js";function R(e,t){E(t,!0);let n=i(t,`formatTick`,3,e=>String(e)),a=i(t,`tickRowClass`,3,`h-4`),o=i(t,`tickBarClass`,3,`mb-0.5`),c=i(t,`tickLabelClass`,3,``),l=i(t,`class`,3,``),f=A(()=>(t.value-t.min)/(t.max-t.min)*100),_=A(()=>Array.from({length:t.tickCount+1},(e,n)=>t.min+(t.max-t.min)*n/t.tickCount));var b=B(),T=s(b);r(T);var j=C(T,2),M=s(j);O(M,20,()=>h(_),e=>e,(e,r)=>{var i=z(),a=s(i),l=C(a,2),f=d(l,!0);g(i),w(e=>{u(i,`inset-inline-start: ${(r-t.min)/(t.max-t.min)*100}%`),S(a,1,`h-1 w-[1px] bg-brand-border ${o()??``}`),S(l,1,k(c())),v(f,e),l.dir=l.dir},[()=>n()(r)]),D(e,i)}),g(M),g(j),g(b),w(()=>{S(b,1,`flex flex-col ${l()??``}`),x(T,`id`,t.id),x(T,`min`,t.min),x(T,`max`,t.max),x(T,`step`,t.step),y(T,t.value),u(T,`--range-value: ${h(f)??``}%`),S(M,1,`relative w-full ${a()??``} text-[9px] text-brand-text-secondary font-medium mt-0.5`)}),p(`input`,T,e=>t.oninput?.(Number(e.currentTarget.value))),p(`change`,T,e=>t.onchange?.(Number(e.currentTarget.value))),D(e,b),m()}var z,B;function V(){return(V=e((()=>{b(),c(),j(),z=T(`<div class="absolute top-0 flex flex-col items-center -translate-x-1/2 rtl:translate-x-1/2"><div></div> <span dir="ltr"> </span></div>`),B=T(`<div><input type="range" class="themed-range range-fill w-full h-1.5 rounded-lg"/> <div class="px-[7px]"><div aria-hidden="true"></div></div></div>`),l([`input`,`change`])})))()}function te(e,t){E(t,!1),a();var n=q(),r=f(n);G(r,{name:`Centred`,get template(){return U},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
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
</div>`}}});var i=C(r,2);G(i,{name:`Boosted`,args:{value:6},get template(){return U},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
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
</div>`}}});var o=C(i,2);G(o,{name:`Off-grid value`,args:{value:-3.78},get template(){return U},parameters:{docs:{description:{story:`A value off the step grid (an imported preset's -3.78 dB) is kept, not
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
</div>`}}}),D(e,n),m()}var H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),b(),c(),M(),F(),V(),L(),j(),P(),t(),{fn:H}=__STORYBOOK_MODULE_TEST__,U=(e,t=o,n=o)=>{var r=K(),i=C(s(r),2);ee(i,{get args(){return t()},get context(){return n()},children:(e,t=o,n=o)=>{R(e,_(t,{oninput:e=>{n()({value:e}),t().oninput?.(e)}}))},$$slots:{default:!0}}),g(r),D(e,r)},W={title:`Primitives/TickedRangeSlider`,component:R,args:{id:`preamp`,min:-24,max:12,step:.5,value:0,tickCount:6,formatTick:e=>`${e>0?`+`:``}${e}`,oninput:H()},parameters:{docs:{description:{component:``}}}},{Story:G}=N(W),K=T(`<div class="w-80 flex flex-col gap-1"><label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label> <!></div>`),q=T(`<!> <!> <!>`,1),J=I(te,W),Y=[`Centred`,`Boosted`,`OffGridValue`],X={name:`Centred`,...J.Centred,tags:[`svelte-csf-v5`]},Z={name:`Boosted`,...J.Boosted,tags:[`svelte-csf-v5`]},Q={name:`Off-grid value`,...J.OffGridValue,tags:[`svelte-csf-v5`]}})))()}$();export{Z as Boosted,X as Centred,Q as OffGridValue,Y as __namedExportsOrder,W as default};