import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as e,t}from"./runtime-qj21A76v.js";import{E,Fn as v,Gt as a,Ht as o,Kt as s,On as c,T,Ut as u,Yt as d,jt as f,kn as p,kt as m,x,zn as g}from"./chunk-VAS652SN-DI-QKEZF.js";import{t as _}from"./legacy-BrGc_m2k.js";import{i,n as y,r,t as h}from"./create-runtime-stories-Cnw4v0S0.js";import{n as S,t as C}from"./ControlledStory-BCttaFrE.js";import{n as w,t as l}from"./TickedRangeSlider-DJ2gKkqx.js";function b(n,e){p(e,!1),E();var t=M(),v=s(t);A(v,{name:`Centred`,get template(){return O},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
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
</div>`}}});var a=d(v,2);A(a,{name:`Boosted`,args:{value:6},get template(){return O},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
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
</div>`}}});var o=d(a,2);A(o,{name:`Off-grid value`,args:{value:-3.78},get template(){return O},parameters:{docs:{description:{story:`A value off the step grid (an imported preset's -3.78 dB) is kept, not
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
</div>`}}}),m(n,t),c()}var D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=n((()=>{t(),u(),o(),_(),r(),w(),S(),x(),y(),e(),{fn:D}=__STORYBOOK_MODULE_TEST__,O=(n,e=v,t=v)=>{var E=j(),o=d(a(E),2);C(o,{get args(){return e()},get context(){return t()},children:(n,e=v,t=v)=>{l(n,T(e,{oninput:n=>{t()({value:n}),e().oninput?.(n)}}))},$$slots:{default:!0}}),g(E),m(n,E)},k={title:`Inputs/TickedRangeSlider`,component:l,args:{id:`preamp`,min:-24,max:12,step:.5,value:0,tickCount:6,formatTick:n=>`${n>0?`+`:``}${n}`,oninput:D()},parameters:{docs:{description:{component:``}}}},{Story:A}=i(k),j=f(`<div class="w-80 flex flex-col gap-1"><label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label> <!></div>`),M=f(`<!> <!> <!>`,1),N=h(b,k),P=[`Centred`,`Boosted`,`OffGridValue`],F={name:`Centred`,...N.Centred,tags:[`svelte-csf-v5`]},I={name:`Boosted`,...N.Boosted,tags:[`svelte-csf-v5`]},L={name:`Off-grid value`,...N.OffGridValue,tags:[`svelte-csf-v5`]}})))()}R();export{I as Boosted,F as Centred,L as OffGridValue,P as __namedExportsOrder,k as default};