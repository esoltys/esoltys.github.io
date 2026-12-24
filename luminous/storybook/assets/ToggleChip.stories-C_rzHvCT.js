import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as e,t}from"./runtime-qj21A76v.js";import{Fn as b,Ft as v,Ht as a,Kt as o,Ln as s,On as c,Qt as l,Ut as u,Yt as d,_n as f,hn as p,jt as m,kn as h,kt as g,x}from"./chunk-VAS652SN-U4Ajizl6.js";import{i,n as y,r,t as _}from"./create-runtime-stories-BfdWdcGU.js";import{i as S,n as C,r as w,t as T}from"./ToggleChipGroup-C9h14LcK.js";import{n as E,t as D}from"./ControlledStory-BUoUL5ca.js";function O(n,e){h(e,!0);var t=F(),b=o(t);P(b,{name:`Unpressed`,args:{pressed:!1},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}});var v=d(b,2);P(v,{name:`Pressed`,args:{pressed:!0},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}});var a=d(v,2);P(a,{name:`Small`,args:{size:`sm`,pressed:!0},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}});var f=d(u,2);P(f,{name:`Single-choice group`,template:n=>{T(n,{get options(){return j},get value(){return l(M)},onchange:n=>p(M,n,!0),ariaLabel:`Filter by severity`,size:`sm`})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<ToggleChipGroup
  options={groupOptions}
  value={groupValue}
  onchange={(v) => (groupValue = v)}
  ariaLabel="Filter by severity"
  size="sm"
/>`}}}),g(n,t),c()}var k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=n((()=>{t(),u(),a(),r(),S(),C(),E(),x(),y(),e(),{fn:k}=__STORYBOOK_MODULE_TEST__,A=(n,e=b,t=b)=>{D(n,{get args(){return e()},get context(){return t()},children:(n,e=b,t=b)=>{w(n,{get pressed(){return e().pressed},get size(){return e().size},get disabled(){return e().disabled},onclick:n=>{t()({pressed:!e().pressed}),e().onclick?.(n)},children:(n,e)=>{s();var t=v(`Ignored (4)`);g(n,t)},$$slots:{default:!0}})},$$slots:{default:!0}})},j=[{value:`all`,label:`All (12)`},{value:`high`,label:`High (4)`},{value:`medium`,label:`Medium (5)`},{value:`low`,label:`Low (3)`}],M=f(`all`),N={title:`Primitives/ToggleChip`,component:w,render:A,args:{pressed:!1,size:`md`,disabled:!1,onclick:k()},argTypes:{size:{control:`inline-radio`,options:[`md`,`sm`]}}},{Story:P}=i(N),F=m(`<!> <!> <!> <!> <!> <!>`,1),I=_(O,N),L=[`Unpressed`,`Pressed`,`Small`,`Disabled`,`DisabledPressed`,`SingleChoiceGroup`],R={name:`Unpressed`,...I.Unpressed,tags:[`svelte-csf-v5`]},z={name:`Pressed`,...I.Pressed,tags:[`svelte-csf-v5`]},B={name:`Small`,...I.Small,tags:[`svelte-csf-v5`]},V={name:`Disabled`,...I.Disabled,tags:[`svelte-csf-v5`]},H={name:`Disabled pressed`,...I.DisabledPressed,tags:[`svelte-csf-v5`]},U={name:`Single-choice group`,...I.SingleChoiceGroup,tags:[`svelte-csf-v5`]}})))()}W();export{V as Disabled,H as DisabledPressed,z as Pressed,U as SingleChoiceGroup,B as Small,R as Unpressed,L as __namedExportsOrder,N as default};