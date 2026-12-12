import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{Dn as r,Dt as i,E as a,Gt as o,Ht as s,Rt as c,T as l,Tt as u,Vt as d,Wt as f,_n as p,rn as m,vn as h,wn as g,x as _,xt as v,zt as y}from"./chunk-VAS652SN-Djf_GS1G.js";import{t as b}from"./legacy-DigoFcCm.js";import{i as x,n as S,r as C,t as w}from"./create-runtime-stories-mLQAihsd.js";import{n as T,t as E}from"./Toggle-CrAjL-f_.js";import{n as D,t as O}from"./ControlledStory-CNLqeQ-a.js";function k(e,t){var n=A(),i=d(n),a=d(i),s=f(a,!0),c=o(a,2),l=f(c,!0);r(i);var p=o(i,2);E(p,{get checked(){return t.checked},get onchange(){return t.onchange},get label(){return t.label}}),r(n),m(()=>{v(s,t.label),v(l,t.hint)}),u(e,n)}var A;function j(){return(j=e((()=>{y(),c(),_(),T(),A=i(`<div class="flex items-center justify-between gap-4"><div class="flex flex-col gap-0.5 min-w-0"><span class="text-sm font-medium text-brand-text-primary"> </span> <p class="text-xs text-brand-text-secondary"> </p></div> <!></div>`)})))()}function M(e,t){h(t,!1),a();var n=R(),r=s(n);I(r,{name:`On`,parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}});var i=o(r,2);I(i,{name:`Off`,args:{checked:!1},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}}),u(e,n),p()}var N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{n(),y(),c(),b(),C(),j(),D(),_(),S(),t(),{fn:N}=__STORYBOOK_MODULE_TEST__,P=(e,t=g,n=g)=>{O(e,{get args(){return t()},get context(){return n()},children:(e,t=g,n=g)=>{var i=L();k(d(i),l(t,{onchange:e=>{n()({checked:e}),t().onchange(e)}})),r(i),u(e,i)},$$slots:{default:!0}})},F={title:`Settings/SettingsToggleRow`,component:k,render:P,args:{label:`Show album name`,hint:`Include the album title in your Discord status.`,checked:!0,onchange:N()}},{Story:I}=x(F),L=i(`<div class="w-[28rem]"><!></div>`),R=i(`<!> <!>`,1),z=w(M,F),B=[`On`,`Off`],V={name:`On`,...z.On,tags:[`svelte-csf-v5`]},H={name:`Off`,...z.Off,tags:[`svelte-csf-v5`]}})))()}U();export{H as Off,V as On,B as __namedExportsOrder,F as default};