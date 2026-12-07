import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$r as t,Ai as n,Dn as r,Gn as i,Hr as a,Kr as o,Nr as s,Pn as c,Rn as l,_r as u,an as d,cn as f,er as ee,hr as p,ir as m,ki as h,kn as g,lr as _,mr as v,ni as y,nr as b,qr as x,rn as S,rr as te,ur as ne,vr as C,wr as w,xn as T,xr as E}from"./iframe-cw9Pu9NF.js";import{i as D,n as O,o as k,r as A,t as j}from"./create-runtime-stories-BNkHV134.js";import{n as M,t as N}from"./storyArgs-CZMM2e5t.js";function P(e,t){x(t,!0);let n=d(t,`disabled`,3,!1),f=d(t,`size`,3,`md`),p=d(t,`class`,3,``),m=a(()=>t.options.findIndex(e=>e.value===t.value)),h=a(()=>f()===`sm`?`text-[11px] px-2.5 py-1`:`text-xs px-4 py-1.5`);var _=L();let v;var S=u(_),D=e=>{var i=F();let a;s(()=>{g(i,1,`absolute top-0.5 bottom-0.5 rounded-full bg-brand-accent shadow-sm pointer-events-none transition-[inset-inline-start] duration-200 ease-out ${n()?`opacity-50`:``}`),a=r(i,``,a,{width:`calc((100% - 4px) / ${t.options.length??``})`,"inset-inline-start":`calc(2px + ${w(m)??``} * (100% - 4px) / ${t.options.length??``})`})}),b(e,i)};i(S,e=>{w(m)>=0&&e(D)});var O=E(S,2);l(O,17,()=>t.options,e=>e.value,(e,r)=>{var o=I(),l=u(o),d=e=>{let t=a(()=>w(r).icon);var n=te(),i=C(n);c(i,()=>w(t),(e,t)=>{t(e,{class:`w-3.5 h-3.5 shrink-0`})}),b(e,n)};i(l,e=>{w(r).icon&&e(d)});var f=E(l);y(o),s(()=>{g(o,1,`relative z-10 inline-flex items-center justify-center gap-1 whitespace-nowrap font-semibold rounded-full transition-colors duration-200 ${w(h)??``} ${t.value===w(r).value?`text-brand-accent-contrast`:`text-brand-text-secondary hover:text-brand-text-primary`}`),T(o,`aria-pressed`,t.value===w(r).value),o.disabled=n(),ee(f,` ${w(r).label??``}`)}),ne(`click`,o,()=>t.onchange(w(r).value)),b(e,o)}),y(_),s(()=>{g(_,1,`relative grid items-center bg-brand-main border border-brand-border rounded-[2rem] p-0.5 ${p()??``}`),T(_,`aria-label`,t.ariaLabel),v=r(_,``,v,{"grid-template-columns":`repeat(${t.options.length??``}, minmax(0, 1fr))`})}),b(e,_),o()}var F,I,L;function R(){return(R=e((()=>{p(),v(),S(),F=m(`<span aria-hidden="true"></span>`),I=m(`<button type="button"><!> </button>`),L=m(`<div role="group"><!> <!></div>`),_([`click`])})))()}function re(e,n){x(n,!1),f();var r=G(),i=C(r);W(i,{name:`First option`,get template(){return B},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  {options}
  value={args.value as Mode}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
  disabled={args.disabled}
  class="w-[200px]"
/>`}}});var a=E(i,2);W(a,{name:`Second option`,args:{value:`album`},get template(){return B},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  {options}
  value={args.value as Mode}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
  disabled={args.disabled}
  class="w-[200px]"
/>`}}});var s=E(a,2);W(s,{name:`Three options`,args:{value:`week`,ariaLabel:`Range`},template:(e,n=t,r=t)=>{P(e,{get options(){return H},get value(){return n().value},onchange:e=>{M(r(),{value:e}),n().onchange(e)},get ariaLabel(){return n().ariaLabel}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  options={ranges}
  value={args.value as Range}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
/>`}}});var c=E(s,2);W(c,{name:`Small`,args:{value:`week`,ariaLabel:`Range`},template:(e,n=t,r=t)=>{P(e,{size:`sm`,get options(){return H},get value(){return n().value},onchange:e=>{M(r(),{value:e}),n().onchange(e)},get ariaLabel(){return n().ariaLabel}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  size="sm"
  options={ranges}
  value={args.value as Range}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
/>`}}});var l=E(c,2);W(l,{name:`Disabled`,args:{disabled:!0},get template(){return B},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  {options}
  value={args.value as Mode}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
  disabled={args.disabled}
  class="w-[200px]"
/>`}}}),b(e,r),o()}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{h(),p(),v(),k(),A(),R(),N(),S(),O(),n(),{fn:z}=__STORYBOOK_MODULE_TEST__,B=(e,n=t,r=t)=>{P(e,{get options(){return V},get value(){return n().value},onchange:e=>{M(r(),{value:e}),n().onchange(e)},get ariaLabel(){return n().ariaLabel},get disabled(){return n().disabled},class:`w-[200px]`})},V=[{value:`track`,label:`Track`},{value:`album`,label:`Album`}],H=[{value:`week`,label:`Past 7 Days`},{value:`month`,label:`Past 28 Days`},{value:`year`,label:`Past Year`}],U={title:`Primitives/SegmentedToggle`,component:P,args:{options:V,value:`track`,ariaLabel:`Loudness mode`,onchange:z(),disabled:!1},argTypes:{value:{control:`inline-radio`,options:[`track`,`album`]}}},{Story:W}=D(U),G=m(`<!> <!> <!> <!> <!>`,1),K=j(re,U),q=[`FirstOption`,`SecondOption`,`ThreeOptions`,`Small`,`Disabled`],J={name:`First option`,...K.FirstOption,tags:[`svelte-csf-v5`]},Y={name:`Second option`,...K.SecondOption,tags:[`svelte-csf-v5`]},X={name:`Three options`,...K.ThreeOptions,tags:[`svelte-csf-v5`]},Z={name:`Small`,...K.Small,tags:[`svelte-csf-v5`]},Q={name:`Disabled`,...K.Disabled,tags:[`svelte-csf-v5`]}})))()}$();export{Q as Disabled,J as FirstOption,Y as SecondOption,Z as Small,X as ThreeOptions,q as __namedExportsOrder,U as default};