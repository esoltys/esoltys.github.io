import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Fn as r,Ft as i,Ht as a,Kt as o,Ln as s,On as c,Qt as l,Ut as u,Yt as d,_n as f,hn as p,jt as m,kn as h,kt as g,x as _}from"./chunk-VAS652SN-DdZvzr1T.js";import{i as v,n as y,r as b,t as x}from"./create-runtime-stories-DTen29TA.js";import{i as S,n as C,r as w,t as T}from"./ToggleChipGroup-Dva6bADL.js";import{n as E,t as D}from"./ControlledStory-B0AycP1S.js";function O(e,t){h(t,!0);var n=F(),r=o(n);P(r,{name:`Unpressed`,args:{pressed:!1},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <ToggleChip
      pressed={props.pressed}
      size={props.size}
      disabled={props.disabled}
      onclick={(e) => {
        set({ pressed: !props.pressed });
        props.onclick?.(e);
      }}
    >
      Ignored (4)
    </ToggleChip>
  {/snippet}
</ControlledStory>`}}});var i=d(r,2);P(i,{name:`Pressed`,args:{pressed:!0},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <ToggleChip
      pressed={props.pressed}
      size={props.size}
      disabled={props.disabled}
      onclick={(e) => {
        set({ pressed: !props.pressed });
        props.onclick?.(e);
      }}
    >
      Ignored (4)
    </ToggleChip>
  {/snippet}
</ControlledStory>`}}});var a=d(i,2);P(a,{name:`Small`,args:{size:`sm`,pressed:!0},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <ToggleChip
      pressed={props.pressed}
      size={props.size}
      disabled={props.disabled}
      onclick={(e) => {
        set({ pressed: !props.pressed });
        props.onclick?.(e);
      }}
    >
      Ignored (4)
    </ToggleChip>
  {/snippet}
</ControlledStory>`}}});var s=d(a,2);P(s,{name:`Disabled`,args:{disabled:!0},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <ToggleChip
      pressed={props.pressed}
      size={props.size}
      disabled={props.disabled}
      onclick={(e) => {
        set({ pressed: !props.pressed });
        props.onclick?.(e);
      }}
    >
      Ignored (4)
    </ToggleChip>
  {/snippet}
</ControlledStory>`}}});var u=d(s,2);P(u,{name:`Disabled pressed`,args:{disabled:!0,pressed:!0},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <ToggleChip
      pressed={props.pressed}
      size={props.size}
      disabled={props.disabled}
      onclick={(e) => {
        set({ pressed: !props.pressed });
        props.onclick?.(e);
      }}
    >
      Ignored (4)
    </ToggleChip>
  {/snippet}
</ControlledStory>`}}});var f=d(u,2);P(f,{name:`Single-choice group`,template:e=>{T(e,{get options(){return j},get value(){return l(M)},onchange:e=>p(M,e,!0),ariaLabel:`Filter by severity`,size:`sm`})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<ToggleChipGroup
  options={groupOptions}
  value={groupValue}
  onchange={(v) => (groupValue = v)}
  ariaLabel="Filter by severity"
  size="sm"
/>`}}}),g(e,n),c()}var k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{n(),u(),a(),b(),S(),C(),E(),_(),y(),t(),{fn:k}=__STORYBOOK_MODULE_TEST__,A=(e,t=r,n=r)=>{D(e,{get args(){return t()},get context(){return n()},children:(e,t=r,n=r)=>{w(e,{get pressed(){return t().pressed},get size(){return t().size},get disabled(){return t().disabled},onclick:e=>{n()({pressed:!t().pressed}),t().onclick?.(e)},children:(e,t)=>{s();var n=i(`Ignored (4)`);g(e,n)},$$slots:{default:!0}})},$$slots:{default:!0}})},j=[{value:`all`,label:`All (12)`},{value:`high`,label:`High (4)`},{value:`medium`,label:`Medium (5)`},{value:`low`,label:`Low (3)`}],M=f(`all`),N={title:`Primitives/ToggleChip`,component:w,render:A,args:{pressed:!1,size:`md`,disabled:!1,onclick:k()},argTypes:{size:{control:`inline-radio`,options:[`md`,`sm`]}}},{Story:P}=v(N),F=m(`<!> <!> <!> <!> <!> <!>`,1),I=x(O,N),L=[`Unpressed`,`Pressed`,`Small`,`Disabled`,`DisabledPressed`,`SingleChoiceGroup`],R={name:`Unpressed`,...I.Unpressed,tags:[`svelte-csf-v5`]},z={name:`Pressed`,...I.Pressed,tags:[`svelte-csf-v5`]},B={name:`Small`,...I.Small,tags:[`svelte-csf-v5`]},V={name:`Disabled`,...I.Disabled,tags:[`svelte-csf-v5`]},H={name:`Disabled pressed`,...I.DisabledPressed,tags:[`svelte-csf-v5`]},U={name:`Single-choice group`,...I.SingleChoiceGroup,tags:[`svelte-csf-v5`]}})))()}W();export{V as Disabled,H as DisabledPressed,z as Pressed,U as SingleChoiceGroup,B as Small,R as Unpressed,L as __namedExportsOrder,N as default};