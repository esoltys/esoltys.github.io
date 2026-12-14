import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{C as r,Dn as i,Dt as a,E as o,Et as s,Gt as c,Ht as l,Rt as u,T as d,Tt as f,Vt as p,Wt as m,_n as h,rn as g,ut as _,vn as v,vt as y,wn as b,x,xt as S,z as C,zt as w}from"./chunk-VAS652SN-DL0BEPd1.js";import{t as T}from"./legacy-H_NkPpg_.js";import{i as E,n as D,r as O,t as k}from"./create-runtime-stories-B-w-HvU8.js";import{n as A,t as j}from"./Toggle-DuINL9o2.js";import{n as M,t as N}from"./ControlledStory-mU7olZGa.js";function P(e,t){let n=r(t,`disabled`,3,!1);var a=F(),o=p(a),u=p(o),d=m(u,!0),h=c(u,2),v=m(h,!0);i(o);var b=c(o,2),x=p(b),w=e=>{var n=s(),r=l(n);y(r,()=>t.before),f(e,n)};_(x,e=>{t.before&&e(w)});var T=c(x,2);j(T,{get checked(){return t.checked},get onchange(){return t.onchange},get label(){return t.label},get disabled(){return n()}}),i(b),i(a),g(()=>{C(a,`data-setting-target`,t.id),S(d,t.label),S(v,t.hint)}),f(e,a)}var F;function I(){return(I=e((()=>{w(),u(),x(),A(),F=a(`<div class="flex items-center justify-between gap-4"><div class="flex flex-col gap-0.5 min-w-0"><span class="text-sm font-medium text-brand-text-primary"> </span> <p class="text-xs text-brand-text-secondary"> </p></div> <div class="flex items-center gap-3 shrink-0"><!> <!></div></div>`)})))()}function L(e,t){v(t,!1),o();var n=U(),r=l(n);V(r,{name:`On`,parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}});var i=c(r,2);V(i,{name:`Off`,args:{checked:!1},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}}),f(e,n),h()}var R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{n(),w(),u(),T(),O(),I(),M(),x(),D(),t(),{fn:R}=__STORYBOOK_MODULE_TEST__,z=(e,t=b,n=b)=>{N(e,{get args(){return t()},get context(){return n()},children:(e,t=b,n=b)=>{var r=H();P(p(r),d(t,{onchange:e=>{n()({checked:e}),t().onchange(e)}})),i(r),f(e,r)},$$slots:{default:!0}})},B={title:`Settings/SettingsToggleRow`,component:P,render:z,args:{label:`Show album name`,hint:`Include the album title in your Discord status.`,checked:!0,onchange:R()}},{Story:V}=E(B),H=a(`<div class="w-[28rem]"><!></div>`),U=a(`<!> <!>`,1),W=k(L,B),G=[`On`,`Off`],K={name:`On`,...W.On,tags:[`svelte-csf-v5`]},q={name:`Off`,...W.Off,tags:[`svelte-csf-v5`]}})))()}J();export{q as Off,K as On,G as __namedExportsOrder,B as default};