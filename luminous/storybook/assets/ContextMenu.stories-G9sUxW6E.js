import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{Dt as r,E as i,Gt as a,Ht as o,Jt as s,Rt as c,T as l,Tt as u,_n as d,dn as f,vn as p,wn as m,x as h,zt as ee}from"./chunk-VAS652SN-B0tPWUwQ.js";import{t as g}from"./legacy-H2ZE6CHP.js";import{i as _,n as v,r as te,t as ne}from"./create-runtime-stories-B1QdlfdD.js";import{n as re,t as y}from"./MusicNotesIcon-CII0zERR.js";import{a as ie,i as b,n as x,o as S,r as C,t as w}from"./TrashIcon-4FhqbiRz.js";import{n as ae,t as oe}from"./PlaylistIcon-DpICdPjK.js";import{a as T,i as se,n as ce,o as le,r as E,t as D}from"./ContextMenuDivider-BtbUIkSL.js";import{n as ue,t as O}from"./PlayIcon-BwXKhRGv.js";import{n as de,t as fe}from"./PencilSimpleIcon-B5BVsOgG.js";import{n as k,t as A}from"./PlusIcon-DuCj-qSs.js";import{n as j,t as M}from"./InfoIcon-BCG7HFxj.js";import{n as N,t as P}from"./QueueIcon-Ee9yxXx8.js";function F(e,t){p(t,!1),i();var n=q(),r=o(n);H(r,{name:`Item kinds`,get template(){return R},parameters:{docs:{description:{story:`Play is the menu's primary action (accent) and what Enter does (default);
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
</ContextMenu>`}}});var s=a(r,2);H(s,{name:`With submenu`,get template(){return z},play:async({canvasElement:e})=>{let t=[...e.ownerDocument.querySelectorAll(`[role=menuitem]`)].find(e=>e.textContent?.includes(`Add to playlist`));t&&await L.hover(t)},parameters:{docs:{description:{story:`A submenu opens on hover, so the story hovers it.`}},__svelteCsf:{rawCode:`<ContextMenu {...args}>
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
</ContextMenu>`}}});var c=a(s,2);H(c,{name:`Trailing content and checked rows`,get template(){return B},parameters:{docs:{description:{story:"`trailing` puts a badge or count at the row's end; `checked` makes a row a\ncheckbox (or, with `radio`, one choice among several) with a check mark."}},__svelteCsf:{rawCode:`<ContextMenu {...args}>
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
</ContextMenu>`}}}),u(e,n),d()}var I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),ee(),c(),g(),te(),ue(),N(),ae(),de(),j(),x(),re(),b(),k(),le(),se(),ce(),S(),h(),v(),t(),{fn:I,userEvent:L}=__STORYBOOK_MODULE_TEST__,R=(e,t=m)=>{T(e,l(t,{children:(e,t)=>{var n=U(),r=o(n);{let e=f(I);E(r,{get icon(){return O},label:`Play`,accent:!0,isDefault:!0,get onclick(){return s(e)}})}var i=a(r,2);{let e=f(I);E(i,{get icon(){return P},label:`Play next`,shortcut:`Ctrl+Shift+N`,get onclick(){return s(e)}})}var c=a(i,2);{let e=f(I);E(c,{get icon(){return fe},label:`Edit tags`,shortcut:`Ctrl+T`,get onclick(){return s(e)}})}var l=a(c,2);{let e=f(I);E(l,{get icon(){return M},label:`Show file location`,disabled:!0,title:`The file is on a remote server`,get onclick(){return s(e)}})}var d=a(l,2);D(d,{});var p=a(d,2);{let e=f(I);E(p,{get icon(){return w},label:`Remove from library`,destructive:!0,get onclick(){return s(e)}})}u(e,n)},$$slots:{default:!0}}))},z=(e,t=m)=>{T(e,l(t,{children:(e,t)=>{var n=W(),r=o(n);{let e=f(I);E(r,{get icon(){return O},label:`Play`,accent:!0,isDefault:!0,get onclick(){return s(e)}})}var i=a(r,2);ie(i,{get icon(){return oe},label:`Add to playlist`,children:(e,t=m)=>{var n=W(),r=o(n);E(r,{get icon(){return A},label:`New playlist…`,get onclick(){return t()}});var i=a(r,2);D(i,{});var s=a(i,2);E(s,{get icon(){return y},label:`Late night drives`,get onclick(){return t()}});var c=a(s,2);E(c,{get icon(){return y},label:`Morning coffee`,get onclick(){return t()}}),u(e,n)},$$slots:{default:!0}});var c=a(i,2);D(c,{});var l=a(c,2);{let e=f(I);E(l,{get icon(){return w},label:`Remove from library`,destructive:!0,get onclick(){return s(e)}})}u(e,n)},$$slots:{default:!0}}))},B=(e,t=m)=>{T(e,l(t,{children:(e,t)=>{var n=K(),r=o(n);{let e=e=>{var t=G();u(e,t)},t=f(I);E(r,{get icon(){return C},label:`Late night drives`,accent:!0,truncate:!0,get onclick(){return s(t)},trailing:e,$$slots:{trailing:!0}})}var i=a(r,2);{let e=f(I);E(i,{get icon(){return y},label:`Morning coffee`,truncate:!0,get onclick(){return s(e)}})}var c=a(i,2);D(c,{});var l=a(c,2);{let e=f(I);E(l,{label:`Show track numbers`,checked:!0,get onclick(){return s(e)}})}var d=a(l,2);{let e=f(I);E(d,{label:`Show bitrate`,checked:!1,get onclick(){return s(e)}})}var p=a(d,2);D(p,{});var m=a(p,2);{let e=f(I);E(m,{label:`Compact`,radio:!0,checked:!0,get onclick(){return s(e)}})}var h=a(m,2);{let e=f(I);E(h,{label:`Comfortable`,radio:!0,checked:!1,get onclick(){return s(e)}})}u(e,n)},$$slots:{default:!0}}))},V={title:`Primitives/ContextMenu`,component:T,args:{x:24,y:24,onClose:I()},parameters:{layout:`fullscreen`,docs:{story:{inline:!1,height:`360px`},description:{component:``}}}},{Story:H}=_(V),U=r(`<!> <!> <!> <!> <!> <!>`,1),W=r(`<!> <!> <!> <!>`,1),G=r(`<span class="label-small text-brand-accent-text px-1 py-0.5 rounded bg-brand-accent/15">Active</span>`),K=r(`<!> <!> <!> <!> <!> <!> <!> <!>`,1),q=r(`<!> <!> <!>`,1),J=ne(F,V),Y=[`ItemKinds`,`WithSubmenu`,`TrailingContentAndCheckedRows`],X={name:`Item kinds`,...J.ItemKinds,tags:[`svelte-csf-v5`]},Z={name:`With submenu`,...J.WithSubmenu,tags:[`svelte-csf-v5`]},Q={name:`Trailing content and checked rows`,...J.TrailingContentAndCheckedRows,tags:[`svelte-csf-v5`]}})))()}$();export{X as ItemKinds,Q as TrailingContentAndCheckedRows,Z as WithSubmenu,Y as __namedExportsOrder,V as default};