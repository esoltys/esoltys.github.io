import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n,t}from"./runtime-qj21A76v.js";import{E,Fn as C,Ht as a,Kt as o,On as s,Qt as c,Sn as l,T,Ut as d,Yt as f,jt as p,kn as m,kt as h,x}from"./chunk-VAS652SN-DI-QKEZF.js";import{t as _}from"./legacy-BrGc_m2k.js";import{i as ee,n as v,r as te,t as ne}from"./create-runtime-stories-Cnw4v0S0.js";import{n as re,t as y}from"./PlaylistIcon-BwtZDujm.js";import{n as ie,t as b}from"./MusicNotesIcon-BMB0ODof.js";import{n as g,t as S}from"./PlayIcon-CTlaEx09.js";import{i,n as w,r,t as u}from"./ContextMenuItem-CNWKehFw.js";import{n as D,t as O}from"./ContextMenuDivider-DkhLykLM.js";import{n as ae,t as oe}from"./PencilSimpleIcon-B__7J32P.js";import{n as se,t as ce}from"./ContextMenuSubmenu-JleEaWOM.js";import{n as le,t as ue}from"./RadioIcon-HbBOYruW.js";import{n as de,t as et}from"./PlusIcon-DA0LkC12.js";import{n as k,t as A}from"./TrashIcon-DFa-F0Rj.js";import{n as j,t as M}from"./InfoIcon-ClPVsyNS.js";import{n as N,t as P}from"./QueueIcon-Bl_p-3lu.js";function F(e,n){m(n,!1),E();var t=q(),C=o(t);H(C,{name:`Item kinds`,get template(){return R},parameters:{docs:{description:{story:`Play is the menu's primary action (accent) and what Enter does (default);
other rows can show a shortcut, be disabled with a reason, or be
destructive.`}},__svelteCsf:{rawCode:`<ContextMenu {...args}>
  <ContextMenuItem icon={PlayIcon} label="Play" accent isDefault onclick={fn()} />
  <ContextMenuItem icon={QueueIcon} label="Play next" shortcut="Ctrl+Shift+N" onclick={fn()} />
  <ContextMenuItem icon={PencilSimpleIcon} label="Edit tags" shortcut="Ctrl+T" onclick={fn()} />
  <ContextMenuItem
    icon={InfoIcon}
    label="Show file location"
    disabled
    title="The file is on a remote server"
    onclick={fn()}
  />
  <ContextMenuDivider />
  <ContextMenuItem icon={TrashIcon} label="Remove from library" destructive onclick={fn()} />
</ContextMenu>`}}});var a=f(C,2);H(a,{name:`With submenu`,get template(){return z},play:async({canvasElement:e})=>{let n=[...e.ownerDocument.querySelectorAll(`[role=menuitem]`)].find(e=>e.textContent?.includes(`Add to playlist`));n&&await L.hover(n)},parameters:{docs:{description:{story:`A submenu opens on hover, so the story hovers it.`}},__svelteCsf:{rawCode:`<ContextMenu {...args}>
  <ContextMenuItem icon={PlayIcon} label="Play" accent isDefault onclick={fn()} />
  <ContextMenuSubmenu icon={PlaylistIcon} label="Add to playlist">
    {#snippet children(close)}
      <ContextMenuItem icon={PlusIcon} label="New playlist…" onclick={close} />
      <ContextMenuDivider />
      <ContextMenuItem icon={MusicNotesIcon} label="Late night drives" onclick={close} />
      <ContextMenuItem icon={MusicNotesIcon} label="Morning coffee" onclick={close} />
    {/snippet}
  </ContextMenuSubmenu>
  <ContextMenuDivider />
  <ContextMenuItem icon={TrashIcon} label="Remove from library" destructive onclick={fn()} />
</ContextMenu>`}}});var c=f(a,2);H(c,{name:`Trailing content and checked rows`,get template(){return B},parameters:{docs:{description:{story:"`trailing` puts a badge or count at the row's end; `checked` makes a row a\ncheckbox (or, with `radio`, one choice among several) with a check mark."}},__svelteCsf:{rawCode:`<ContextMenu {...args}>
  <ContextMenuItem icon={RadioIcon} label="Late night drives" accent truncate onclick={fn()}>
    {#snippet trailing()}
      <span class="label-small text-brand-accent-text px-1 py-0.5 rounded bg-brand-accent/15">
        Active
      </span>
    {/snippet}
  </ContextMenuItem>
  <ContextMenuItem icon={MusicNotesIcon} label="Morning coffee" truncate onclick={fn()} />
  <ContextMenuDivider />
  <ContextMenuItem label="Show track numbers" checked onclick={fn()} />
  <ContextMenuItem label="Show bitrate" checked={false} onclick={fn()} />
  <ContextMenuDivider />
  <ContextMenuItem label="Compact" radio checked onclick={fn()} />
  <ContextMenuItem label="Comfortable" radio checked={false} onclick={fn()} />
</ContextMenu>`}}}),h(e,t),s()}var I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{t(),d(),a(),_(),te(),g(),N(),re(),ae(),j(),k(),ie(),le(),de(),i(),w(),D(),se(),x(),v(),n(),{fn:I,userEvent:L}=__STORYBOOK_MODULE_TEST__,R=(e,n=C)=>{r(e,T(n,{children:(e,n)=>{var t=U(),E=o(t);{let e=l(I);u(E,{get icon(){return S},label:`Play`,accent:!0,isDefault:!0,get onclick(){return c(e)}})}var C=f(E,2);{let e=l(I);u(C,{get icon(){return P},label:`Play next`,shortcut:`Ctrl+Shift+N`,get onclick(){return c(e)}})}var a=f(C,2);{let e=l(I);u(a,{get icon(){return oe},label:`Edit tags`,shortcut:`Ctrl+T`,get onclick(){return c(e)}})}var s=f(a,2);{let e=l(I);u(s,{get icon(){return M},label:`Show file location`,disabled:!0,title:`The file is on a remote server`,get onclick(){return c(e)}})}var T=f(s,2);O(T,{});var d=f(T,2);{let e=l(I);u(d,{get icon(){return A},label:`Remove from library`,destructive:!0,get onclick(){return c(e)}})}h(e,t)},$$slots:{default:!0}}))},z=(e,n=C)=>{r(e,T(n,{children:(e,n)=>{var t=W(),E=o(t);{let e=l(I);u(E,{get icon(){return S},label:`Play`,accent:!0,isDefault:!0,get onclick(){return c(e)}})}var a=f(E,2);ce(a,{get icon(){return y},label:`Add to playlist`,children:(e,n=C)=>{var t=W(),E=o(t);u(E,{get icon(){return et},label:`New playlist…`,get onclick(){return n()}});var a=f(E,2);O(a,{});var s=f(a,2);u(s,{get icon(){return b},label:`Late night drives`,get onclick(){return n()}});var c=f(s,2);u(c,{get icon(){return b},label:`Morning coffee`,get onclick(){return n()}}),h(e,t)},$$slots:{default:!0}});var s=f(a,2);O(s,{});var T=f(s,2);{let e=l(I);u(T,{get icon(){return A},label:`Remove from library`,destructive:!0,get onclick(){return c(e)}})}h(e,t)},$$slots:{default:!0}}))},B=(e,n=C)=>{r(e,T(n,{children:(e,n)=>{var t=K(),E=o(t);{let e=e=>{var n=G();h(e,n)},n=l(I);u(E,{get icon(){return ue},label:`Late night drives`,accent:!0,truncate:!0,get onclick(){return c(n)},trailing:e,$$slots:{trailing:!0}})}var C=f(E,2);{let e=l(I);u(C,{get icon(){return b},label:`Morning coffee`,truncate:!0,get onclick(){return c(e)}})}var a=f(C,2);O(a,{});var s=f(a,2);{let e=l(I);u(s,{label:`Show track numbers`,checked:!0,get onclick(){return c(e)}})}var T=f(s,2);{let e=l(I);u(T,{label:`Show bitrate`,checked:!1,get onclick(){return c(e)}})}var d=f(T,2);O(d,{});var p=f(d,2);{let e=l(I);u(p,{label:`Compact`,radio:!0,checked:!0,get onclick(){return c(e)}})}var m=f(p,2);{let e=l(I);u(m,{label:`Comfortable`,radio:!0,checked:!1,get onclick(){return c(e)}})}h(e,t)},$$slots:{default:!0}}))},V={title:`Overlays/ContextMenu`,component:r,args:{x:24,y:24,onClose:I()},parameters:{layout:`fullscreen`,docs:{story:{inline:!1,height:`360px`},description:{component:``}}}},{Story:H}=ee(V),U=p(`<!> <!> <!> <!> <!> <!>`,1),W=p(`<!> <!> <!> <!>`,1),G=p(`<span class="label-small text-brand-accent-text px-1 py-0.5 rounded bg-brand-accent/15">Active</span>`),K=p(`<!> <!> <!> <!> <!> <!> <!> <!>`,1),q=p(`<!> <!> <!>`,1),J=ne(F,V),Y=[`ItemKinds`,`WithSubmenu`,`TrailingContentAndCheckedRows`],X={name:`Item kinds`,...J.ItemKinds,tags:[`svelte-csf-v5`]},Z={name:`With submenu`,...J.WithSubmenu,tags:[`svelte-csf-v5`]},Q={name:`Trailing content and checked rows`,...J.TrailingContentAndCheckedRows,tags:[`svelte-csf-v5`]}})))()}$();export{X as ItemKinds,Q as TrailingContentAndCheckedRows,Z as WithSubmenu,Y as __namedExportsOrder,V as default};