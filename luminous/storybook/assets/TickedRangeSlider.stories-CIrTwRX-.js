import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{C as r,Dn as i,Dt as a,E as o,Gt as s,Ht as c,J as l,Jt as u,K as d,Mt as f,Nt as p,R as ee,Rt as m,T as h,Tt as g,V as _,Vt as v,Wt as te,_n as y,ot as b,pn as x,rn as S,rt as C,vn as w,wn as T,x as E,xt as D,z as O,zt as k}from"./chunk-VAS652SN-Djf_GS1G.js";import{t as A}from"./legacy-DigoFcCm.js";import{i as j,n as M,r as N,t as P}from"./create-runtime-stories-mLQAihsd.js";import{n as F,t as I}from"./ControlledStory-CNLqeQ-a.js";function L(e,t){w(t,!0);let n=r(t,`formatTick`,3,e=>String(e)),a=r(t,`tickRowClass`,3,`h-4`),o=r(t,`tickBarClass`,3,`mb-0.5`),c=r(t,`tickLabelClass`,3,``),f=r(t,`class`,3,``),m=x(()=>(t.value-t.min)/(t.max-t.min)*100),h=x(()=>Array.from({length:t.tickCount+1},(e,n)=>t.min+(t.max-t.min)*n/t.tickCount));var T=z(),E=v(T);ee(E);var k=s(E,2),A=v(k);C(A,20,()=>u(h),e=>e,(e,r)=>{var a=R(),u=v(a),f=s(u,2),p=te(f,!0);i(a),S(e=>{d(a,`inset-inline-start: ${(r-t.min)/(t.max-t.min)*100}%`),l(u,1,`h-1 w-[1px] bg-brand-border ${o()??``}`),l(f,1,b(c())),D(p,e),f.dir=f.dir},[()=>n()(r)]),g(e,a)}),i(A),i(k),i(T),S(()=>{l(T,1,`flex flex-col ${f()??``}`),O(E,`id`,t.id),O(E,`min`,t.min),O(E,`max`,t.max),O(E,`step`,t.step),_(E,t.value),d(E,`--range-value: ${u(m)??``}%`),l(A,1,`relative w-full ${a()??``} text-[9px] text-brand-text-secondary font-medium mt-0.5`)}),p(`input`,E,e=>t.oninput?.(Number(e.currentTarget.value))),p(`change`,E,e=>t.onchange?.(Number(e.currentTarget.value))),g(e,T),y()}var R,z;function B(){return(B=e((()=>{k(),m(),E(),R=a(`<div class="absolute top-0 flex flex-col items-center -translate-x-1/2 rtl:translate-x-1/2"><div></div> <span dir="ltr"> </span></div>`),z=a(`<div><input type="range" class="themed-range range-fill w-full h-1.5 rounded-lg"/> <div class="px-[7px]"><div aria-hidden="true"></div></div></div>`),f([`input`,`change`])})))()}function V(e,t){w(t,!1),o();var n=q(),r=c(n);G(r,{name:`Centred`,get template(){return U},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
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
</div>`}}});var i=s(r,2);G(i,{name:`Boosted`,args:{value:6},get template(){return U},parameters:{__svelteCsf:{rawCode:`<!-- Labelled the way the equalizer labels its preamp slider. -->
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
</div>`}}});var a=s(i,2);G(a,{name:`Off-grid value`,args:{value:-3.78},get template(){return U},parameters:{docs:{description:{story:`A value off the step grid (an imported preset's -3.78 dB) is kept, not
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
</div>`}}}),g(e,n),y()}var H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),k(),m(),A(),N(),B(),F(),E(),M(),t(),{fn:H}=__STORYBOOK_MODULE_TEST__,U=(e,t=T,n=T)=>{var r=K(),a=s(v(r),2);I(a,{get args(){return t()},get context(){return n()},children:(e,t=T,n=T)=>{L(e,h(t,{oninput:e=>{n()({value:e}),t().oninput?.(e)}}))},$$slots:{default:!0}}),i(r),g(e,r)},W={title:`Primitives/TickedRangeSlider`,component:L,args:{id:`preamp`,min:-24,max:12,step:.5,value:0,tickCount:6,formatTick:e=>`${e>0?`+`:``}${e}`,oninput:H()},parameters:{docs:{description:{component:``}}}},{Story:G}=j(W),K=a(`<div class="w-80 flex flex-col gap-1"><label for="preamp" class="text-xs font-semibold text-brand-text-secondary">Preamp</label> <!></div>`),q=a(`<!> <!> <!>`,1),J=P(V,W),Y=[`Centred`,`Boosted`,`OffGridValue`],X={name:`Centred`,...J.Centred,tags:[`svelte-csf-v5`]},Z={name:`Boosted`,...J.Boosted,tags:[`svelte-csf-v5`]},Q={name:`Off-grid value`,...J.OffGridValue,tags:[`svelte-csf-v5`]}})))()}$();export{Z as Boosted,X as Centred,Q as OffGridValue,Y as __namedExportsOrder,W as default};