import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,Dn as i,Dt as a,E as o,En as s,Nn as c,T as l,Vt as u,Wt as d,Xt as f,bn as p,kt as m,qt as h,x as ee}from"./chunk-VAS652SN-CLOVDBUS.js";import{t as g}from"./legacy-H6ZjQ9F2.js";import{i as te,n as ne,r as _,t as re}from"./create-runtime-stories-DG3WoCxe.js";import{n as ie,t as v}from"./MusicNotesIcon-Ba7Efmb5.js";import{n as ae,t as oe}from"./PlaylistIcon-D0tLyHoh.js";import{i as y,n as b,r as x,t as se}from"./PlusIcon-dQgxxDIN.js";import{a as S,i as C,n as w,o as T,r as E,t as D}from"./ContextMenuItem-BVQfc_DS.js";import{n as ce,t as le}from"./PencilSimpleIcon-B9GK-1Z2.js";import{i as ue,n as de,r as et,t as O}from"./TrashIcon-D4RL2ovd.js";import{n as k,t as A}from"./RadioIcon-CgVFyvX4.js";import{n as j,t as M}from"./InfoIcon-DWug-oZz.js";import{n as N,t as P}from"./QueueIcon-DezjjmsC.js";function F(e,t){i(t,!1),o();var n=q(),r=d(n);H(r,{name:`Item kinds`,get template(){return R},parameters:{docs:{description:{story:`Play is the menu's primary action (accent) and what Enter does (default);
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
</ContextMenu>`}}});var c=h(r,2);H(c,{name:`With submenu`,get template(){return z},play:async({canvasElement:e})=>{let t=[...e.ownerDocument.querySelectorAll(`[role=menuitem]`)].find(e=>e.textContent?.includes(`Add to playlist`));t&&await L.hover(t)},parameters:{docs:{description:{story:`A submenu opens on hover, so the story hovers it.`}},__svelteCsf:{rawCode:`<ContextMenu {...args}>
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
</ContextMenu>`}}});var l=h(c,2);H(l,{name:`Trailing content and checked rows`,get template(){return B},parameters:{docs:{description:{story:"`trailing` puts a badge or count at the row's end; `checked` makes a row a\ncheckbox (or, with `radio`, one choice among several) with a check mark."}},__svelteCsf:{rawCode:`<ContextMenu {...args}>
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
</ContextMenu>`}}}),a(e,n),s()}var I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),u(),r(),g(),_(),y(),N(),ae(),ce(),j(),de(),ie(),k(),b(),T(),w(),C(),ue(),ee(),ne(),t(),{fn:I,userEvent:L}=__STORYBOOK_MODULE_TEST__,R=(e,t=c)=>{S(e,l(t,{children:(e,t)=>{var n=U(),r=d(n);{let e=p(I);D(r,{get icon(){return x},label:`Play`,accent:!0,isDefault:!0,get onclick(){return f(e)}})}var i=h(r,2);{let e=p(I);D(i,{get icon(){return P},label:`Play next`,shortcut:`Ctrl+Shift+N`,get onclick(){return f(e)}})}var o=h(i,2);{let e=p(I);D(o,{get icon(){return le},label:`Edit tags`,shortcut:`Ctrl+T`,get onclick(){return f(e)}})}var s=h(o,2);{let e=p(I);D(s,{get icon(){return M},label:`Show file location`,disabled:!0,title:`The file is on a remote server`,get onclick(){return f(e)}})}var c=h(s,2);E(c,{});var l=h(c,2);{let e=p(I);D(l,{get icon(){return O},label:`Remove from library`,destructive:!0,get onclick(){return f(e)}})}a(e,n)},$$slots:{default:!0}}))},z=(e,t=c)=>{S(e,l(t,{children:(e,t)=>{var n=W(),r=d(n);{let e=p(I);D(r,{get icon(){return x},label:`Play`,accent:!0,isDefault:!0,get onclick(){return f(e)}})}var i=h(r,2);et(i,{get icon(){return oe},label:`Add to playlist`,children:(e,t=c)=>{var n=W(),r=d(n);D(r,{get icon(){return se},label:`New playlist…`,get onclick(){return t()}});var i=h(r,2);E(i,{});var o=h(i,2);D(o,{get icon(){return v},label:`Late night drives`,get onclick(){return t()}});var s=h(o,2);D(s,{get icon(){return v},label:`Morning coffee`,get onclick(){return t()}}),a(e,n)},$$slots:{default:!0}});var o=h(i,2);E(o,{});var s=h(o,2);{let e=p(I);D(s,{get icon(){return O},label:`Remove from library`,destructive:!0,get onclick(){return f(e)}})}a(e,n)},$$slots:{default:!0}}))},B=(e,t=c)=>{S(e,l(t,{children:(e,t)=>{var n=K(),r=d(n);{let e=e=>{var t=G();a(e,t)},t=p(I);D(r,{get icon(){return A},label:`Late night drives`,accent:!0,truncate:!0,get onclick(){return f(t)},trailing:e,$$slots:{trailing:!0}})}var i=h(r,2);{let e=p(I);D(i,{get icon(){return v},label:`Morning coffee`,truncate:!0,get onclick(){return f(e)}})}var o=h(i,2);E(o,{});var s=h(o,2);{let e=p(I);D(s,{label:`Show track numbers`,checked:!0,get onclick(){return f(e)}})}var c=h(s,2);{let e=p(I);D(c,{label:`Show bitrate`,checked:!1,get onclick(){return f(e)}})}var l=h(c,2);E(l,{});var u=h(l,2);{let e=p(I);D(u,{label:`Compact`,radio:!0,checked:!0,get onclick(){return f(e)}})}var m=h(u,2);{let e=p(I);D(m,{label:`Comfortable`,radio:!0,checked:!1,get onclick(){return f(e)}})}a(e,n)},$$slots:{default:!0}}))},V={title:`Primitives/ContextMenu`,component:S,args:{x:24,y:24,onClose:I()},parameters:{layout:`fullscreen`,docs:{story:{inline:!1,height:`360px`},description:{component:``}}}},{Story:H}=te(V),U=m(`<!> <!> <!> <!> <!> <!>`,1),W=m(`<!> <!> <!> <!>`,1),G=m(`<span class="label-small text-brand-accent-text px-1 py-0.5 rounded bg-brand-accent/15">Active</span>`),K=m(`<!> <!> <!> <!> <!> <!> <!> <!>`,1),q=m(`<!> <!> <!>`,1),J=re(F,V),Y=[`ItemKinds`,`WithSubmenu`,`TrailingContentAndCheckedRows`],X={name:`Item kinds`,...J.ItemKinds,tags:[`svelte-csf-v5`]},Z={name:`With submenu`,...J.WithSubmenu,tags:[`svelte-csf-v5`]},Q={name:`Trailing content and checked rows`,...J.TrailingContentAndCheckedRows,tags:[`svelte-csf-v5`]}})))()}$();export{X as ItemKinds,Q as TrailingContentAndCheckedRows,Z as WithSubmenu,Y as __namedExportsOrder,V as default};