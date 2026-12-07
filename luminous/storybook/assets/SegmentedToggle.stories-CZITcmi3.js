import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Hn as t,Kr as n,Lr as r,Ni as i,Nn as a,Or as o,Pi as s,Sr as c,Tn as l,Tr as u,Xr as d,Zr as f,cr as p,fn as m,ir as h,ln as g,mr as _,oi as v,or as y,pr as b,ri as x,sn as S,vr as C,wr as w,xr as T,yr as E}from"./iframe-C3uOUVck.js";import{i as D,n as O,o as k,r as A,t as j}from"./create-runtime-stories-B1mwbsbQ.js";import{n as M,t as N}from"./storyArgs-Ba8frNRI.js";function P(e,i){f(i,!0);let s=g(i,`disabled`,3,!1),c=g(i,`class`,3,``),p=n(()=>i.value===i.options[1].value);var m=I(),b=T(m),x=u(b,2);t(x,17,()=>i.options,e=>e.value,(e,t)=>{var n=F(),c=w(n,!0);r(()=>{a(n,1,`relative z-10 whitespace-nowrap text-xs font-semibold px-4 py-1.5 rounded-full transition-colors duration-200 ${i.value===o(t).value?`text-brand-accent-contrast`:`text-brand-text-secondary hover:text-brand-text-primary`}`),l(n,`aria-pressed`,i.value===o(t).value),n.disabled=s(),h(c,o(t).label)}),_(`click`,n,()=>i.onchange(o(t).value)),y(e,n)}),v(m),r(()=>{a(m,1,`relative grid grid-cols-2 items-center bg-brand-main border border-brand-border rounded-[2rem] p-0.5 ${c()??``}`),l(m,`aria-label`,i.ariaLabel),a(b,1,`absolute top-0.5 bottom-0.5 start-0.5 w-[calc(50%-2px)] rounded-full bg-brand-accent shadow-sm pointer-events-none transition-transform duration-200 ease-out ${o(p)?`translate-x-full rtl:-translate-x-full`:`translate-x-0`} ${s()?`opacity-50`:``}`)}),y(e,m),d()}var F,I;function L(){return(L=e((()=>{E(),C(),S(),F=p(`<button type="button"> </button>`),I=p(`<div role="group"><span aria-hidden="true"></span> <!></div>`),b([`click`])})))()}function R(e,t){f(t,!1),m();var n=W(),r=c(n);U(r,{name:`First option`,get template(){return B},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  {options}
  value={args.value as Mode}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
  disabled={args.disabled}
  class="w-[200px]"
/>`}}});var i=u(r,2);U(i,{name:`Second option`,args:{value:`album`},get template(){return B},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  {options}
  value={args.value as Mode}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
  disabled={args.disabled}
  class="w-[200px]"
/>`}}});var a=u(i,2);U(a,{name:`Disabled`,args:{disabled:!0},get template(){return B},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  {options}
  value={args.value as Mode}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
  disabled={args.disabled}
  class="w-[200px]"
/>`}}}),y(e,n),d()}var z,B,V,H,U,W,G,K,q,J,Y;function X(){return(X=e((()=>{i(),E(),C(),k(),A(),L(),N(),S(),O(),s(),{fn:z}=__STORYBOOK_MODULE_TEST__,B=(e,t=x,n=x)=>{P(e,{get options(){return V},get value(){return t().value},onchange:e=>{M(n(),{value:e}),t().onchange(e)},get ariaLabel(){return t().ariaLabel},get disabled(){return t().disabled},class:`w-[200px]`})},V=[{value:`track`,label:`Track`},{value:`album`,label:`Album`}],H={title:`Primitives/SegmentedToggle`,component:P,args:{options:V,value:`track`,ariaLabel:`Loudness mode`,onchange:z(),disabled:!1},argTypes:{value:{control:`inline-radio`,options:[`track`,`album`]}}},{Story:U}=D(H),W=p(`<!> <!> <!>`,1),G=j(R,H),K=[`FirstOption`,`SecondOption`,`Disabled`],q={name:`First option`,...G.FirstOption,tags:[`svelte-csf-v5`]},J={name:`Second option`,...G.SecondOption,tags:[`svelte-csf-v5`]},Y={name:`Disabled`,...G.Disabled,tags:[`svelte-csf-v5`]}})))()}X();export{Y as Disabled,q as FirstOption,J as SecondOption,K as __namedExportsOrder,H as default};