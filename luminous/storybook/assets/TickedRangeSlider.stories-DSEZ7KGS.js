import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{E as r,Fn as i,Gt as a,Ht as o,Kt as s,On as c,Rn as l,T as u,Ut as d,Yt as f,jt as p,kn as m,kt as h,x as g}from"./chunk-VAS652SN-DdZvzr1T.js";import{t as _}from"./legacy-dlQcSQW7.js";import{i as v,n as y,r as b,t as x}from"./create-runtime-stories-DTen29TA.js";import{n as S,t as C}from"./ControlledStory-B0AycP1S.js";import{n as w,t as T}from"./TickedRangeSlider-BKwwvAvZ.js";function E(e,t){m(t,!1),r();var n=M(),i=s(n);A(i,{name:`Centred`,get template(){return O},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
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
</div>`}}});var a=f(i,2);A(a,{name:`Boosted`,args:{value:6},get template(){return O},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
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
</div>`}}});var o=f(a,2);A(o,{name:`Off-grid value`,args:{value:-3.78},get template(){return O},parameters:{docs:{description:{story:`A value off the step grid (an imported preset's -3.78 dB) is kept, not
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
</div>`}}}),h(e,n),c()}var D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{n(),d(),o(),_(),b(),w(),S(),g(),y(),t(),{fn:D}=__STORYBOOK_MODULE_TEST__,O=(e,t=i,n=i)=>{var r=j(),o=f(a(r),2);C(o,{get args(){return t()},get context(){return n()},children:(e,t=i,n=i)=>{T(e,u(t,{oninput:e=>{n()({value:e}),t().oninput?.(e)}}))},$$slots:{default:!0}}),l(r),h(e,r)},k={title:`Primitives/TickedRangeSlider`,component:T,args:{id:`preamp`,min:-24,max:12,step:.5,value:0,tickCount:6,formatTick:e=>`${e>0?`+`:``}${e}`,oninput:D()},parameters:{docs:{description:{component:``}}}},{Story:A}=v(k),j=p(`<div class="w-80 flex flex-col gap-1"><label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label> <!></div>`),M=p(`<!> <!> <!>`,1),N=x(E,k),P=[`Centred`,`Boosted`,`OffGridValue`],F={name:`Centred`,...N.Centred,tags:[`svelte-csf-v5`]},I={name:`Boosted`,...N.Boosted,tags:[`svelte-csf-v5`]},L={name:`Off-grid value`,...N.OffGridValue,tags:[`svelte-csf-v5`]}})))()}R();export{I as Boosted,F as Centred,L as OffGridValue,P as __namedExportsOrder,k as default};