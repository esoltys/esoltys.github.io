import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ai as t,An as n,Fn as r,Jr as i,Kn as a,On as o,Pr as s,Sr as c,Tr as l,Ur as u,an as d,ar as f,cn as p,dr as ee,ei as m,gr as h,hr as g,ir as _,ji as v,qr as y,ri as b,rn as x,rr as S,tr as te,ur as C,vr as w,xn as T,yr as E,zn as ne}from"./iframe-Dv3X0jRS.js";import{t as D}from"./legacy-C61Q1YWT.js";import{i as O,n as k,r as A,t as j}from"./create-runtime-stories-8DgUNl2a.js";import{n as M,t as N}from"./storyArgs-9dLJk1ZX.js";function P(e,t){i(t,!0);let f=d(t,`disabled`,3,!1),p=d(t,`size`,3,`md`),m=d(t,`class`,3,``),h=u(()=>t.options.findIndex(e=>e.value===t.value)),g=u(()=>p()===`sm`?`text-[11px] px-2.5 py-1`:`text-xs px-4 py-1.5`);var v=L();let x;var C=w(v),D=e=>{var r=F();let i;s(()=>{n(r,1,`absolute top-0.5 bottom-0.5 rounded-full bg-brand-accent shadow-sm pointer-events-none transition-[inset-inline-start] duration-200 ease-out ${f()?`opacity-50`:``}`),i=o(r,``,i,{width:`calc((100% - 4px) / ${t.options.length??``})`,"inset-inline-start":`calc(2px + ${l(h)??``} * (100% - 4px) / ${t.options.length??``})`})}),S(e,r)};a(C,e=>{l(h)>=0&&e(D)});var O=c(C,2);ne(O,17,()=>t.options,e=>e.value,(e,i)=>{var o=I(),d=w(o),p=e=>{let t=u(()=>l(i).icon);var n=_(),a=E(n);r(a,()=>l(t),(e,t)=>{t(e,{class:`w-3.5 h-3.5 shrink-0`})}),S(e,n)};a(d,e=>{l(i).icon&&e(p)});var m=c(d);b(o),s(()=>{n(o,1,`relative z-10 inline-flex items-center justify-center gap-1 whitespace-nowrap font-semibold rounded-full transition-colors duration-200 ${l(g)??``} ${t.value===l(i).value?`text-brand-accent-contrast`:`text-brand-text-secondary hover:text-brand-text-primary`}`),T(o,`aria-pressed`,t.value===l(i).value),o.disabled=f(),te(m,` ${l(i).label??``}`)}),ee(`click`,o,()=>t.onchange(l(i).value)),S(e,o)}),b(v),s(()=>{n(v,1,`relative grid items-center bg-brand-main border border-brand-border rounded-[2rem] p-0.5 ${m()??``}`),T(v,`aria-label`,t.ariaLabel),x=o(v,``,x,{"grid-template-columns":`repeat(${t.options.length??``}, minmax(0, 1fr))`})}),S(e,v),y()}var F,I,L;function R(){return(R=e((()=>{h(),g(),x(),F=f(`<span aria-hidden="true"></span>`),I=f(`<button type="button"><!> </button>`),L=f(`<div role="group"><!> <!></div>`),C([`click`])})))()}function re(e,t){i(t,!1),p();var n=G(),r=E(n);W(r,{name:`First option`,get template(){return B},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  {options}
  value={args.value as Mode}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
  disabled={args.disabled}
  class="w-[200px]"
/>`}}});var a=c(r,2);W(a,{name:`Second option`,args:{value:`album`},get template(){return B},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  {options}
  value={args.value as Mode}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
  disabled={args.disabled}
  class="w-[200px]"
/>`}}});var o=c(a,2);W(o,{name:`Three options`,args:{value:`week`,ariaLabel:`Range`},template:(e,t=m,n=m)=>{P(e,{get options(){return H},get value(){return t().value},onchange:e=>{M(n(),{value:e}),t().onchange(e)},get ariaLabel(){return t().ariaLabel}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  options={ranges}
  value={args.value as Range}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
/>`}}});var s=c(o,2);W(s,{name:`Small`,args:{value:`week`,ariaLabel:`Range`},template:(e,t=m,n=m)=>{P(e,{size:`sm`,get options(){return H},get value(){return t().value},onchange:e=>{M(n(),{value:e}),t().onchange(e)},get ariaLabel(){return t().ariaLabel}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  size="sm"
  options={ranges}
  value={args.value as Range}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
/>`}}});var l=c(s,2);W(l,{name:`Disabled`,args:{disabled:!0},get template(){return B},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  {options}
  value={args.value as Mode}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
  disabled={args.disabled}
  class="w-[200px]"
/>`}}}),S(e,n),y()}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{t(),h(),g(),D(),A(),R(),N(),x(),k(),v(),{fn:z}=__STORYBOOK_MODULE_TEST__,B=(e,t=m,n=m)=>{P(e,{get options(){return V},get value(){return t().value},onchange:e=>{M(n(),{value:e}),t().onchange(e)},get ariaLabel(){return t().ariaLabel},get disabled(){return t().disabled},class:`w-[200px]`})},V=[{value:`track`,label:`Track`},{value:`album`,label:`Album`}],H=[{value:`week`,label:`Past 7 Days`},{value:`month`,label:`Past 28 Days`},{value:`year`,label:`Past Year`}],U={title:`Primitives/SegmentedToggle`,component:P,args:{options:V,value:`track`,ariaLabel:`Loudness mode`,onchange:z(),disabled:!1},argTypes:{value:{control:`inline-radio`,options:[`track`,`album`]}}},{Story:W}=O(U),G=f(`<!> <!> <!> <!> <!>`,1),K=j(re,U),q=[`FirstOption`,`SecondOption`,`ThreeOptions`,`Small`,`Disabled`],J={name:`First option`,...K.FirstOption,tags:[`svelte-csf-v5`]},Y={name:`Second option`,...K.SecondOption,tags:[`svelte-csf-v5`]},X={name:`Three options`,...K.ThreeOptions,tags:[`svelte-csf-v5`]},Z={name:`Small`,...K.Small,tags:[`svelte-csf-v5`]},Q={name:`Disabled`,...K.Disabled,tags:[`svelte-csf-v5`]}})))()}$();export{Q as Disabled,J as FirstOption,Y as SecondOption,Z as Small,X as ThreeOptions,q as __namedExportsOrder,U as default};