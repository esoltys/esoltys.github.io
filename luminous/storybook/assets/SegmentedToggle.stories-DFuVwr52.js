import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{Dt as r,E as i,Gt as a,Ht as o,Rt as s,Tt as c,_n as l,vn as u,wn as d,x as f,zt as p}from"./chunk-VAS652SN-BQjgREJj.js";import{t as m}from"./legacy-Bp2cDH63.js";import{i as h,n as g,r as _,t as v}from"./create-runtime-stories-CsB6kPR3.js";import{n as y,t as b}from"./SegmentedToggle-B7Ssl9bP.js";import{n as x,t as S}from"./storyArgs-C5AEKO4Y.js";function C(e,t){u(t,!1),i();var n=A(),r=o(n);k(r,{name:`First option`,get template(){return T},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  {options}
  value={args.value as Mode}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
  disabled={args.disabled}
  class="w-[200px]"
/>`}}});var s=a(r,2);k(s,{name:`Second option`,args:{value:`album`},get template(){return T},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  {options}
  value={args.value as Mode}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
  disabled={args.disabled}
  class="w-[200px]"
/>`}}});var f=a(s,2);k(f,{name:`Three options`,args:{value:`week`,ariaLabel:`Range`},template:(e,t=d,n=d)=>{b(e,{get options(){return D},get value(){return t().value},onchange:e=>{x(n(),{value:e}),t().onchange(e)},get ariaLabel(){return t().ariaLabel}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  options={ranges}
  value={args.value as Range}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
/>`}}});var p=a(f,2);k(p,{name:`Small`,args:{value:`week`,ariaLabel:`Range`},template:(e,t=d,n=d)=>{b(e,{size:`sm`,get options(){return D},get value(){return t().value},onchange:e=>{x(n(),{value:e}),t().onchange(e)},get ariaLabel(){return t().ariaLabel}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  size="sm"
  options={ranges}
  value={args.value as Range}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
/>`}}});var m=a(p,2);k(m,{name:`Disabled`,args:{disabled:!0},get template(){return T},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  {options}
  value={args.value as Mode}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
  disabled={args.disabled}
  class="w-[200px]"
/>`}}}),c(e,n),l()}var w,T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{n(),p(),s(),m(),_(),y(),S(),f(),g(),t(),{fn:w}=__STORYBOOK_MODULE_TEST__,T=(e,t=d,n=d)=>{b(e,{get options(){return E},get value(){return t().value},onchange:e=>{x(n(),{value:e}),t().onchange(e)},get ariaLabel(){return t().ariaLabel},get disabled(){return t().disabled},class:`w-[200px]`})},E=[{value:`track`,label:`Track`},{value:`album`,label:`Album`}],D=[{value:`week`,label:`Past 7 Days`},{value:`month`,label:`Past 28 Days`},{value:`year`,label:`Past Year`}],O={title:`Primitives/SegmentedToggle`,component:b,args:{options:E,value:`track`,ariaLabel:`Loudness mode`,onchange:w(),disabled:!1},argTypes:{value:{control:`inline-radio`,options:[`track`,`album`]}}},{Story:k}=h(O),A=r(`<!> <!> <!> <!> <!>`,1),j=v(C,O),M=[`FirstOption`,`SecondOption`,`ThreeOptions`,`Small`,`Disabled`],N={name:`First option`,...j.FirstOption,tags:[`svelte-csf-v5`]},P={name:`Second option`,...j.SecondOption,tags:[`svelte-csf-v5`]},F={name:`Three options`,...j.ThreeOptions,tags:[`svelte-csf-v5`]},I={name:`Small`,...j.Small,tags:[`svelte-csf-v5`]},L={name:`Disabled`,...j.Disabled,tags:[`svelte-csf-v5`]}})))()}R();export{L as Disabled,N as FirstOption,P as SecondOption,I as Small,F as ThreeOptions,M as __namedExportsOrder,O as default};