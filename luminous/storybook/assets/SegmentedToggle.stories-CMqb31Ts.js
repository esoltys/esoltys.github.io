import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Hn as t,Kr as n,Lr as r,Ni as i,Nn as a,Or as o,Pi as s,Rn as ee,Sr as c,Tn as l,Tr as u,Xr as d,Yn as f,Zr as p,cr as m,fn as h,ir as te,jn as g,ln as _,mr as v,oi as y,or as b,pr as x,ri as S,sn as C,sr as ne,vr as w,xr as T,yr as E}from"./iframe-BDUWg3E7.js";import{i as D,n as O,o as k,r as A,t as j}from"./create-runtime-stories-8FDVhYra.js";import{n as M,t as N}from"./storyArgs-BEDqySDO.js";function P(e,i){p(i,!0);let s=_(i,`disabled`,3,!1),m=_(i,`size`,3,`md`),h=_(i,`class`,3,``),x=n(()=>i.options.findIndex(e=>e.value===i.value)),S=n(()=>m()===`sm`?`text-[11px] px-2.5 py-1`:`text-xs px-4 py-1.5`);var C=L();let w;var E=T(C),D=e=>{var t=F();let n;r(()=>{a(t,1,`absolute top-0.5 bottom-0.5 rounded-full bg-brand-accent shadow-sm pointer-events-none transition-[inset-inline-start] duration-200 ease-out ${s()?`opacity-50`:``}`),n=g(t,``,n,{width:`calc((100% - 4px) / ${i.options.length??``})`,"inset-inline-start":`calc(2px + ${o(x)??``} * (100% - 4px) / ${i.options.length??``})`})}),b(e,t)};f(E,e=>{o(x)>=0&&e(D)});var O=u(E,2);t(O,17,()=>i.options,e=>e.value,(e,t)=>{var d=I(),p=T(d),m=e=>{let r=n(()=>o(t).icon);var i=ne(),a=c(i);ee(a,()=>o(r),(e,t)=>{t(e,{class:`w-3.5 h-3.5 shrink-0`})}),b(e,i)};f(p,e=>{o(t).icon&&e(m)});var h=u(p);y(d),r(()=>{a(d,1,`relative z-10 inline-flex items-center justify-center gap-1 whitespace-nowrap font-semibold rounded-full transition-colors duration-200 ${o(S)??``} ${i.value===o(t).value?`text-brand-accent-contrast`:`text-brand-text-secondary hover:text-brand-text-primary`}`),l(d,`aria-pressed`,i.value===o(t).value),d.disabled=s(),te(h,` ${o(t).label??``}`)}),v(`click`,d,()=>i.onchange(o(t).value)),b(e,d)}),y(C),r(()=>{a(C,1,`relative grid items-center bg-brand-main border border-brand-border rounded-[2rem] p-0.5 ${h()??``}`),l(C,`aria-label`,i.ariaLabel),w=g(C,``,w,{"grid-template-columns":`repeat(${i.options.length??``}, minmax(0, 1fr))`})}),b(e,C),d()}var F,I,L;function R(){return(R=e((()=>{E(),w(),C(),F=m(`<span aria-hidden="true"></span>`),I=m(`<button type="button"><!> </button>`),L=m(`<div role="group"><!> <!></div>`),x([`click`])})))()}function re(e,t){p(t,!1),h();var n=G(),r=c(n);W(r,{name:`First option`,get template(){return B},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  {options}
  value={args.value as Mode}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
  disabled={args.disabled}
  class="w-[200px]"
/>`}}});var i=u(r,2);W(i,{name:`Second option`,args:{value:`album`},get template(){return B},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  {options}
  value={args.value as Mode}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
  disabled={args.disabled}
  class="w-[200px]"
/>`}}});var a=u(i,2);W(a,{name:`Three options`,args:{value:`week`,ariaLabel:`Range`},template:(e,t=S,n=S)=>{P(e,{get options(){return H},get value(){return t().value},onchange:e=>{M(n(),{value:e}),t().onchange(e)},get ariaLabel(){return t().ariaLabel}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  options={ranges}
  value={args.value as Range}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
/>`}}});var o=u(a,2);W(o,{name:`Small`,args:{value:`week`,ariaLabel:`Range`},template:(e,t=S,n=S)=>{P(e,{size:`sm`,get options(){return H},get value(){return t().value},onchange:e=>{M(n(),{value:e}),t().onchange(e)},get ariaLabel(){return t().ariaLabel}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  size="sm"
  options={ranges}
  value={args.value as Range}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
/>`}}});var s=u(o,2);W(s,{name:`Disabled`,args:{disabled:!0},get template(){return B},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  {options}
  value={args.value as Mode}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
  disabled={args.disabled}
  class="w-[200px]"
/>`}}}),b(e,n),d()}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{i(),E(),w(),k(),A(),R(),N(),C(),O(),s(),{fn:z}=__STORYBOOK_MODULE_TEST__,B=(e,t=S,n=S)=>{P(e,{get options(){return V},get value(){return t().value},onchange:e=>{M(n(),{value:e}),t().onchange(e)},get ariaLabel(){return t().ariaLabel},get disabled(){return t().disabled},class:`w-[200px]`})},V=[{value:`track`,label:`Track`},{value:`album`,label:`Album`}],H=[{value:`week`,label:`Past 7 Days`},{value:`month`,label:`Past 28 Days`},{value:`year`,label:`Past Year`}],U={title:`Primitives/SegmentedToggle`,component:P,args:{options:V,value:`track`,ariaLabel:`Loudness mode`,onchange:z(),disabled:!1},argTypes:{value:{control:`inline-radio`,options:[`track`,`album`]}}},{Story:W}=D(U),G=m(`<!> <!> <!> <!> <!>`,1),K=j(re,U),q=[`FirstOption`,`SecondOption`,`ThreeOptions`,`Small`,`Disabled`],J={name:`First option`,...K.FirstOption,tags:[`svelte-csf-v5`]},Y={name:`Second option`,...K.SecondOption,tags:[`svelte-csf-v5`]},X={name:`Three options`,...K.ThreeOptions,tags:[`svelte-csf-v5`]},Z={name:`Small`,...K.Small,tags:[`svelte-csf-v5`]},Q={name:`Disabled`,...K.Disabled,tags:[`svelte-csf-v5`]}})))()}$();export{Q as Disabled,J as FirstOption,Y as SecondOption,Z as Small,X as ThreeOptions,q as __namedExportsOrder,U as default};