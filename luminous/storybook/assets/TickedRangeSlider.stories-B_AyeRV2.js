import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as e,t}from"./runtime-qj21A76v.js";import{E,Fn as v,Gt as a,Ht as o,Kt as s,On as c,Rn as l,T,Ut as d,Yt as f,jt as p,kn as m,kt as h,x}from"./chunk-VAS652SN-U4Ajizl6.js";import{t as _}from"./legacy-CnYzTdq3.js";import{i,n as y,r,t as g}from"./create-runtime-stories-BfdWdcGU.js";import{n as S,t as C}from"./ControlledStory-BUoUL5ca.js";import{n as w,t as u}from"./TickedRangeSlider-D9Le9Fq3.js";function b(n,e){m(e,!1),E();var t=M(),v=s(t);A(v,{name:`Centred`,get template(){return O},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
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
</div>`}}});var a=f(v,2);A(a,{name:`Boosted`,args:{value:6},get template(){return O},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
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
</div>`}}}),h(n,t),c()}var D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=n((()=>{t(),d(),o(),_(),r(),w(),S(),x(),y(),e(),{fn:D}=__STORYBOOK_MODULE_TEST__,O=(n,e=v,t=v)=>{var E=j(),o=f(a(E),2);C(o,{get args(){return e()},get context(){return t()},children:(n,e=v,t=v)=>{u(n,T(e,{oninput:n=>{t()({value:n}),e().oninput?.(n)}}))},$$slots:{default:!0}}),l(E),h(n,E)},k={title:`Primitives/TickedRangeSlider`,component:u,args:{id:`preamp`,min:-24,max:12,step:.5,value:0,tickCount:6,formatTick:n=>`${n>0?`+`:``}${n}`,oninput:D()},parameters:{docs:{description:{component:``}}}},{Story:A}=i(k),j=p(`<div class="w-80 flex flex-col gap-1"><label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label> <!></div>`),M=p(`<!> <!> <!>`,1),N=g(b,k),P=[`Centred`,`Boosted`,`OffGridValue`],F={name:`Centred`,...N.Centred,tags:[`svelte-csf-v5`]},I={name:`Boosted`,...N.Boosted,tags:[`svelte-csf-v5`]},L={name:`Off-grid value`,...N.OffGridValue,tags:[`svelte-csf-v5`]}})))()}R();export{I as Boosted,F as Centred,L as OffGridValue,P as __namedExportsOrder,k as default};