import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{Dt as r,E as i,Gt as a,Ht as o,Rt as s,Tt as c,_n as l,vn as u,wn as d,x as f,zt as p}from"./chunk-VAS652SN-B0tPWUwQ.js";import{t as m}from"./legacy-H2ZE6CHP.js";import{i as h,n as g,r as _,t as v}from"./create-runtime-stories-B1QdlfdD.js";import{a as y,i as b,n as x,o as S,r as C,t as w}from"./RowsIcon-Dmc7z5QG.js";import{n as T,t as E}from"./storyArgs-C5AEKO4Y.js";function D(e,t){u(t,!1),i();var n=F(),r=o(n);P(r,{name:`First option`,get template(){return k},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  {options}
  value={args.value as Mode}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
  disabled={args.disabled}
  class="w-[200px]"
/>`}}});var s=a(r,2);P(s,{name:`Second option`,args:{value:`album`},get template(){return k},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  {options}
  value={args.value as Mode}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
  disabled={args.disabled}
  class="w-[200px]"
/>`}}});var f=a(s,2);P(f,{name:`Three options`,args:{value:`week`,ariaLabel:`Range`},template:(e,t=d,n=d)=>{y(e,{get options(){return j},get value(){return t().value},onchange:e=>{T(n(),{value:e}),t().onchange(e)},get ariaLabel(){return t().ariaLabel}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  options={ranges}
  value={args.value as Range}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
/>`}}});var p=a(f,2);P(p,{name:`Small`,args:{value:`week`,ariaLabel:`Range`},template:(e,t=d,n=d)=>{y(e,{size:`sm`,get options(){return j},get value(){return t().value},onchange:e=>{T(n(),{value:e}),t().onchange(e)},get ariaLabel(){return t().ariaLabel}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  size="sm"
  options={ranges}
  value={args.value as Range}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
/>`}}});var m=a(p,2);P(m,{name:`Disabled`,args:{disabled:!0},get template(){return k},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  {options}
  value={args.value as Mode}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
  disabled={args.disabled}
  class="w-[200px]"
/>`}}});var h=a(m,2);P(h,{name:`Icon only`,args:{value:`cards`,ariaLabel:`View mode`},template:(e,t=d,n=d)=>{y(e,{get options(){return M},get value(){return t().value},onchange:e=>{T(n(),{value:e}),t().onchange(e)},get ariaLabel(){return t().ariaLabel}})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<SegmentedToggle
  options={iconOptions}
  value={args.value as IconMode}
  onchange={(v) => {
    updateArgs(context, { value: v });
    args.onchange(v);
  }}
  ariaLabel={args.ariaLabel}
/>`}}}),c(e,n),l()}var O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{n(),p(),s(),m(),_(),b(),x(),S(),E(),f(),g(),t(),{fn:O}=__STORYBOOK_MODULE_TEST__,k=(e,t=d,n=d)=>{y(e,{get options(){return A},get value(){return t().value},onchange:e=>{T(n(),{value:e}),t().onchange(e)},get ariaLabel(){return t().ariaLabel},get disabled(){return t().disabled},class:`w-[200px]`})},A=[{value:`track`,label:`Track`},{value:`album`,label:`Album`}],j=[{value:`week`,label:`Past 7 Days`},{value:`month`,label:`Past 28 Days`},{value:`year`,label:`Past Year`}],M=[{value:`cards`,icon:C,ariaLabel:`Card view`},{value:`rows`,icon:w,ariaLabel:`Row view`}],N={title:`Primitives/SegmentedToggle`,component:y,args:{options:A,value:`track`,ariaLabel:`Loudness mode`,onchange:O(),disabled:!1},argTypes:{value:{control:`inline-radio`,options:[`track`,`album`]}}},{Story:P}=h(N),F=r(`<!> <!> <!> <!> <!> <!>`,1),I=v(D,N),L=[`FirstOption`,`SecondOption`,`ThreeOptions`,`Small`,`Disabled`,`IconOnly`],R={name:`First option`,...I.FirstOption,tags:[`svelte-csf-v5`]},z={name:`Second option`,...I.SecondOption,tags:[`svelte-csf-v5`]},B={name:`Three options`,...I.ThreeOptions,tags:[`svelte-csf-v5`]},V={name:`Small`,...I.Small,tags:[`svelte-csf-v5`]},H={name:`Disabled`,...I.Disabled,tags:[`svelte-csf-v5`]},U={name:`Icon only`,...I.IconOnly,tags:[`svelte-csf-v5`]}})))()}W();export{H as Disabled,R as FirstOption,U as IconOnly,z as SecondOption,V as Small,B as ThreeOptions,L as __namedExportsOrder,N as default};