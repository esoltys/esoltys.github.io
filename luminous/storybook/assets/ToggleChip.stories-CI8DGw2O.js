import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{Dt as r,En as i,Gt as a,Ht as o,Jt as s,Rt as c,Tt as l,_n as u,cn as d,jt as f,pn as p,sn as m,vn as h,wn as g,x as _,zt as v}from"./chunk-VAS652SN-B0tPWUwQ.js";import{i as y,n as b,r as x,t as S}from"./create-runtime-stories-B1QdlfdD.js";import{i as C,n as w,r as T,t as E}from"./ToggleChipGroup-D1jg5P6H.js";import{n as D,t as O}from"./storyArgs-C5AEKO4Y.js";function k(e,t){h(t,!0);let n=d(`all`);var r=F(),i=o(r);P(i,{name:`Unpressed`,args:{pressed:!1},parameters:{__svelteCsf:{rawCode:`<ToggleChip
  pressed={Boolean(args.pressed)}
  size={(args.size as "sm" | "md") ?? "md"}
  disabled={Boolean(args.disabled)}
  onclick={(e) => {
    updateArgs(context, { pressed: !args.pressed });
    (args.onclick as ((e: MouseEvent) => void) | undefined)?.(e);
  }}
>
  Ignored (4)
</ToggleChip>`}}});var c=a(i,2);P(c,{name:`Pressed`,args:{pressed:!0},parameters:{__svelteCsf:{rawCode:`<ToggleChip
  pressed={Boolean(args.pressed)}
  size={(args.size as "sm" | "md") ?? "md"}
  disabled={Boolean(args.disabled)}
  onclick={(e) => {
    updateArgs(context, { pressed: !args.pressed });
    (args.onclick as ((e: MouseEvent) => void) | undefined)?.(e);
  }}
>
  Ignored (4)
</ToggleChip>`}}});var f=a(c,2);P(f,{name:`Small`,args:{size:`sm`,pressed:!0},parameters:{__svelteCsf:{rawCode:`<ToggleChip
  pressed={Boolean(args.pressed)}
  size={(args.size as "sm" | "md") ?? "md"}
  disabled={Boolean(args.disabled)}
  onclick={(e) => {
    updateArgs(context, { pressed: !args.pressed });
    (args.onclick as ((e: MouseEvent) => void) | undefined)?.(e);
  }}
>
  Ignored (4)
</ToggleChip>`}}});var p=a(f,2);P(p,{name:`Disabled`,args:{disabled:!0},parameters:{__svelteCsf:{rawCode:`<ToggleChip
  pressed={Boolean(args.pressed)}
  size={(args.size as "sm" | "md") ?? "md"}
  disabled={Boolean(args.disabled)}
  onclick={(e) => {
    updateArgs(context, { pressed: !args.pressed });
    (args.onclick as ((e: MouseEvent) => void) | undefined)?.(e);
  }}
>
  Ignored (4)
</ToggleChip>`}}});var g=a(p,2);P(g,{name:`Disabled pressed`,args:{disabled:!0,pressed:!0},parameters:{__svelteCsf:{rawCode:`<ToggleChip
  pressed={Boolean(args.pressed)}
  size={(args.size as "sm" | "md") ?? "md"}
  disabled={Boolean(args.disabled)}
  onclick={(e) => {
    updateArgs(context, { pressed: !args.pressed });
    (args.onclick as ((e: MouseEvent) => void) | undefined)?.(e);
  }}
>
  Ignored (4)
</ToggleChip>`}}});var _=a(g,2);P(_,{name:`Single-choice group`,template:e=>{E(e,{get options(){return M},get value(){return s(n)},onchange:e=>m(n,e,!0),ariaLabel:`Filter by severity`,size:`sm`})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<ToggleChipGroup
  options={groupOptions}
  value={groupValue}
  onchange={(v) => (groupValue = v)}
  ariaLabel="Filter by severity"
  size="sm"
/>`}}}),l(e,r),u()}var A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{n(),v(),c(),x(),C(),w(),O(),_(),b(),t(),{fn:A}=__STORYBOOK_MODULE_TEST__,j=(e,t=g,n=g)=>{{let r=p(()=>!!t().pressed),a=p(()=>t().size??`md`),o=p(()=>!!t().disabled);T(e,{get pressed(){return s(r)},get size(){return s(a)},get disabled(){return s(o)},onclick:e=>{D(n(),{pressed:!t().pressed}),t().onclick?.(e)},children:(e,t)=>{i();var n=f(`Ignored (4)`);l(e,n)},$$slots:{default:!0}})}},M=[{value:`all`,label:`All (12)`},{value:`high`,label:`High (4)`},{value:`medium`,label:`Medium (5)`},{value:`low`,label:`Low (3)`}],N={title:`Primitives/ToggleChip`,component:T,render:j,args:{pressed:!1,size:`md`,disabled:!1,onclick:A()},argTypes:{size:{control:`inline-radio`,options:[`md`,`sm`]}}},{Story:P}=y(N),F=r(`<!> <!> <!> <!> <!> <!>`,1),I=S(k,N),L=[`Unpressed`,`Pressed`,`Small`,`Disabled`,`DisabledPressed`,`SingleChoiceGroup`],R={name:`Unpressed`,...I.Unpressed,tags:[`svelte-csf-v5`]},z={name:`Pressed`,...I.Pressed,tags:[`svelte-csf-v5`]},B={name:`Small`,...I.Small,tags:[`svelte-csf-v5`]},V={name:`Disabled`,...I.Disabled,tags:[`svelte-csf-v5`]},H={name:`Disabled pressed`,...I.DisabledPressed,tags:[`svelte-csf-v5`]},U={name:`Single-choice group`,...I.SingleChoiceGroup,tags:[`svelte-csf-v5`]}})))()}W();export{V as Disabled,H as DisabledPressed,z as Pressed,U as SingleChoiceGroup,B as Small,R as Unpressed,L as __namedExportsOrder,N as default};