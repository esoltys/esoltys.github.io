import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{Bt as r,Dt as i,En as a,Nt as o,On as s,Vt as c,Wt as l,Xt as u,bn as d,hn as f,kt as p,ln as m,qt as h,un as g,x as _,yn as v}from"./chunk-VAS652SN-CP9tHJ1j.js";import{i as y,n as b,r as x,t as S}from"./create-runtime-stories-D-CiA0Vw.js";import{i as C,n as w,r as T,t as E}from"./ToggleChipGroup-eNGXgv08.js";import{n as D,t as O}from"./ControlledStory-CiHr9NEA.js";function k(e,t){d(t,!0);let n=g(`all`);var r=F(),a=l(r);P(a,{name:`Unpressed`,args:{pressed:!1},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <ToggleChip
      pressed={Boolean(props.pressed)}
      size={(props.size as "sm" | "md") ?? "md"}
      disabled={Boolean(props.disabled)}
      onclick={(e) => {
        set({ pressed: !props.pressed });
        (props.onclick as ((e: MouseEvent) => void) | undefined)?.(e);
      }}
    >
      Ignored (4)
    </ToggleChip>
  {/snippet}
</ControlledStory>`}}});var o=h(a,2);P(o,{name:`Pressed`,args:{pressed:!0},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <ToggleChip
      pressed={Boolean(props.pressed)}
      size={(props.size as "sm" | "md") ?? "md"}
      disabled={Boolean(props.disabled)}
      onclick={(e) => {
        set({ pressed: !props.pressed });
        (props.onclick as ((e: MouseEvent) => void) | undefined)?.(e);
      }}
    >
      Ignored (4)
    </ToggleChip>
  {/snippet}
</ControlledStory>`}}});var s=h(o,2);P(s,{name:`Small`,args:{size:`sm`,pressed:!0},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <ToggleChip
      pressed={Boolean(props.pressed)}
      size={(props.size as "sm" | "md") ?? "md"}
      disabled={Boolean(props.disabled)}
      onclick={(e) => {
        set({ pressed: !props.pressed });
        (props.onclick as ((e: MouseEvent) => void) | undefined)?.(e);
      }}
    >
      Ignored (4)
    </ToggleChip>
  {/snippet}
</ControlledStory>`}}});var c=h(s,2);P(c,{name:`Disabled`,args:{disabled:!0},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <ToggleChip
      pressed={Boolean(props.pressed)}
      size={(props.size as "sm" | "md") ?? "md"}
      disabled={Boolean(props.disabled)}
      onclick={(e) => {
        set({ pressed: !props.pressed });
        (props.onclick as ((e: MouseEvent) => void) | undefined)?.(e);
      }}
    >
      Ignored (4)
    </ToggleChip>
  {/snippet}
</ControlledStory>`}}});var f=h(c,2);P(f,{name:`Disabled pressed`,args:{disabled:!0,pressed:!0},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <ToggleChip
      pressed={Boolean(props.pressed)}
      size={(props.size as "sm" | "md") ?? "md"}
      disabled={Boolean(props.disabled)}
      onclick={(e) => {
        set({ pressed: !props.pressed });
        (props.onclick as ((e: MouseEvent) => void) | undefined)?.(e);
      }}
    >
      Ignored (4)
    </ToggleChip>
  {/snippet}
</ControlledStory>`}}});var p=h(f,2);P(p,{name:`Single-choice group`,template:e=>{E(e,{get options(){return M},get value(){return u(n)},onchange:e=>m(n,e,!0),ariaLabel:`Filter by severity`,size:`sm`})},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<ToggleChipGroup
  options={groupOptions}
  value={groupValue}
  onchange={(v) => (groupValue = v)}
  ariaLabel="Filter by severity"
  size="sm"
/>`}}}),i(e,r),v()}var A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{n(),c(),r(),x(),C(),w(),D(),_(),b(),t(),{fn:A}=__STORYBOOK_MODULE_TEST__,j=(e,t=a,n=a)=>{O(e,{get args(){return t()},get context(){return n()},children:(e,t=a,n=a)=>{{let r=f(()=>!!t().pressed),a=f(()=>t().size??`md`),c=f(()=>!!t().disabled);T(e,{get pressed(){return u(r)},get size(){return u(a)},get disabled(){return u(c)},onclick:e=>{n()({pressed:!t().pressed}),t().onclick?.(e)},children:(e,t)=>{s();var n=o(`Ignored (4)`);i(e,n)},$$slots:{default:!0}})}},$$slots:{default:!0}})},M=[{value:`all`,label:`All (12)`},{value:`high`,label:`High (4)`},{value:`medium`,label:`Medium (5)`},{value:`low`,label:`Low (3)`}],N={title:`Primitives/ToggleChip`,component:T,render:j,args:{pressed:!1,size:`md`,disabled:!1,onclick:A()},argTypes:{size:{control:`inline-radio`,options:[`md`,`sm`]}}},{Story:P}=y(N),F=p(`<!> <!> <!> <!> <!> <!>`,1),I=S(k,N),L=[`Unpressed`,`Pressed`,`Small`,`Disabled`,`DisabledPressed`,`SingleChoiceGroup`],R={name:`Unpressed`,...I.Unpressed,tags:[`svelte-csf-v5`]},z={name:`Pressed`,...I.Pressed,tags:[`svelte-csf-v5`]},B={name:`Small`,...I.Small,tags:[`svelte-csf-v5`]},V={name:`Disabled`,...I.Disabled,tags:[`svelte-csf-v5`]},H={name:`Disabled pressed`,...I.DisabledPressed,tags:[`svelte-csf-v5`]},U={name:`Single-choice group`,...I.SingleChoiceGroup,tags:[`svelte-csf-v5`]}})))()}W();export{V as Disabled,H as DisabledPressed,z as Pressed,U as SingleChoiceGroup,B as Small,R as Unpressed,L as __namedExportsOrder,N as default};