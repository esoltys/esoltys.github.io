import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Cr as t,En as n,Er as r,Kr as i,Ni as a,Pi as o,Pn as s,Rr as c,Sr as l,Tr as u,Un as d,Xr as f,Zr as p,ar as m,br as h,cn as g,hr as _,kr as v,lr as y,mr as b,oi as x,pn as S,ri as C,sr as w,un as T,yr as E}from"./iframe-CkhF3MVK.js";import{i as D,n as O,o as k,r as A,t as j}from"./create-runtime-stories-CoMQzrXi.js";import{n as M,t as N}from"./storyArgs-CYtigZAX.js";function P(e,t){p(t,!0);let a=T(t,`disabled`,3,!1),o=T(t,`class`,3,``),h=i(()=>t.value===t.options[1].value);var g=I(),y=l(g),b=r(y,2);d(b,17,()=>t.options,e=>e.value,(e,r)=>{var i=F(),o=u(i,!0);c(()=>{s(i,1,`relative z-10 whitespace-nowrap text-xs font-semibold px-4 py-1.5 rounded-full transition-colors duration-200 ${t.value===v(r).value?`text-brand-accent-contrast`:`text-brand-text-secondary hover:text-brand-text-primary`}`),n(i,`aria-pressed`,t.value===v(r).value),i.disabled=a(),m(o,v(r).label)}),_(`click`,i,()=>t.onchange(v(r).value)),w(e,i)}),x(g),c(()=>{s(g,1,`relative grid grid-cols-2 items-center bg-brand-main border border-brand-border rounded-[2rem] p-0.5 ${o()??``}`),n(g,`aria-label`,t.ariaLabel),s(y,1,`absolute top-0.5 bottom-0.5 start-0.5 w-[calc(50%-2px)] rounded-full bg-brand-accent shadow-sm pointer-events-none transition-transform duration-200 ease-out ${v(h)?`translate-x-full rtl:-translate-x-full`:`translate-x-0`} ${a()?`opacity-50`:``}`)}),w(e,g),f()}var F,I;function L(){return(L=e((()=>{h(),E(),g(),F=y(`<button type="button"> </button>`),I=y(`<div role="group"><span aria-hidden="true"></span> <!></div>`),b([`click`])})))()}function R(e,n){p(n,!1),S();var i=W(),a=t(i);U(a,{name:`First option`,get template(){return B},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  {options}
  value={args.value as Mode}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
  disabled={args.disabled}
  class="w-[200px]"
/>`}}});var o=r(a,2);U(o,{name:`Second option`,args:{value:`album`},get template(){return B},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  {options}
  value={args.value as Mode}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
  disabled={args.disabled}
  class="w-[200px]"
/>`}}});var s=r(o,2);U(s,{name:`Disabled`,args:{disabled:!0},get template(){return B},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  {options}
  value={args.value as Mode}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
  disabled={args.disabled}
  class="w-[200px]"
/>`}}}),w(e,i),f()}var z,B,V,H,U,W,G,K,q,J,Y;function X(){return(X=e((()=>{a(),h(),E(),k(),A(),L(),N(),g(),O(),o(),{fn:z}=__STORYBOOK_MODULE_TEST__,B=(e,t=C,n=C)=>{P(e,{get options(){return V},get value(){return t().value},onchange:e=>{M(n(),{value:e}),t().onchange(e)},get ariaLabel(){return t().ariaLabel},get disabled(){return t().disabled},class:`w-[200px]`})},V=[{value:`track`,label:`Track`},{value:`album`,label:`Album`}],H={title:`Primitives/SegmentedToggle`,component:P,args:{options:V,value:`track`,ariaLabel:`Loudness mode`,onchange:z(),disabled:!1},argTypes:{value:{control:`inline-radio`,options:[`track`,`album`]}}},{Story:U}=D(H),W=y(`<!> <!> <!>`,1),G=j(R,H),K=[`FirstOption`,`SecondOption`,`Disabled`],q={name:`First option`,...G.FirstOption,tags:[`svelte-csf-v5`]},J={name:`Second option`,...G.SecondOption,tags:[`svelte-csf-v5`]},Y={name:`Disabled`,...G.Disabled,tags:[`svelte-csf-v5`]}})))()}X();export{Y as Disabled,q as FirstOption,J as SecondOption,K as __namedExportsOrder,H as default};