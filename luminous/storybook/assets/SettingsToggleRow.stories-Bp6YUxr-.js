import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{C as r,Dn as i,Dt as a,E as o,Et as s,Gt as c,Ht as l,Rt as u,T as d,Tt as f,Vt as p,Wt as m,_n as h,rn as g,ut as _,vn as v,vt as y,wn as b,x,xt as S,zt as C}from"./chunk-VAS652SN-Djf_GS1G.js";import{t as w}from"./legacy-DigoFcCm.js";import{i as T,n as E,r as D,t as O}from"./create-runtime-stories-mLQAihsd.js";import{n as k,t as A}from"./Toggle-C1qBe7ie.js";import{n as j,t as M}from"./ControlledStory-CNLqeQ-a.js";function N(e,t){let n=r(t,`disabled`,3,!1);var a=P(),o=p(a),u=p(o),d=m(u,!0),h=c(u,2),v=m(h,!0);i(o);var b=c(o,2),x=p(b),C=e=>{var n=s(),r=l(n);y(r,()=>t.before),f(e,n)};_(x,e=>{t.before&&e(C)});var w=c(x,2);A(w,{get checked(){return t.checked},get onchange(){return t.onchange},get label(){return t.label},get disabled(){return n()}}),i(b),i(a),g(()=>{S(d,t.label),S(v,t.hint)}),f(e,a)}var P;function F(){return(F=e((()=>{C(),u(),x(),k(),P=a(`<div class="flex items-center justify-between gap-4"><div class="flex flex-col gap-0.5 min-w-0"><span class="text-sm font-medium text-brand-text-primary"> </span> <p class="text-xs text-brand-text-secondary"> </p></div> <div class="flex items-center gap-3 shrink-0"><!> <!></div></div>`)})))()}function I(e,t){v(t,!1),o();var n=H(),r=l(n);B(r,{name:`On`,parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <div class="w-[28rem]">
      <SettingsToggleRow
        {...props}
        onchange={(checked) => {
          set({ checked });
          props.onchange(checked);
        }}
      />
    </div>
  {/snippet}
</ControlledStory>`}}});var i=c(r,2);B(i,{name:`Off`,args:{checked:!1},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <div class="w-[28rem]">
      <SettingsToggleRow
        {...props}
        onchange={(checked) => {
          set({ checked });
          props.onchange(checked);
        }}
      />
    </div>
  {/snippet}
</ControlledStory>`}}}),f(e,n),h()}var L,R,z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{n(),C(),u(),w(),D(),F(),j(),x(),E(),t(),{fn:L}=__STORYBOOK_MODULE_TEST__,R=(e,t=b,n=b)=>{M(e,{get args(){return t()},get context(){return n()},children:(e,t=b,n=b)=>{var r=V();N(p(r),d(t,{onchange:e=>{n()({checked:e}),t().onchange(e)}})),i(r),f(e,r)},$$slots:{default:!0}})},z={title:`Settings/SettingsToggleRow`,component:N,render:R,args:{label:`Show album name`,hint:`Include the album title in your Discord status.`,checked:!0,onchange:L()}},{Story:B}=T(z),V=a(`<div class="w-[28rem]"><!></div>`),H=a(`<!> <!>`,1),U=O(I,z),W=[`On`,`Off`],G={name:`On`,...U.On,tags:[`svelte-csf-v5`]},K={name:`Off`,...U.Off,tags:[`svelte-csf-v5`]}})))()}q();export{K as Off,G as On,W as __namedExportsOrder,z as default};