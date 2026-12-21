import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,Dt as i,E as a,T as o,Tn as s,Vt as c,Wt as l,Xt as u,fn as d,kt as f,qt as p,vn as m,x as h,yn as g}from"./chunk-VAS652SN-qLg9-_io.js";import{t as ee}from"./legacy-HvDMUr81.js";import{i as te,n as _,r as ne,t as re}from"./create-runtime-stories-BL1_6jJc.js";import{n as ie,t as v}from"./MusicNotesIcon-CITDksM3.js";import{n as ae,t as y}from"./PlaylistIcon-y94dHxM8.js";import{i as b,n as oe,r as x,t as S}from"./PlusIcon-DKtEiNGT.js";import{a as C,i as w,n as T,o as se,r as E,t as D}from"./ContextMenuItem-C4DOoL6m.js";import{n as ce,t as le}from"./PencilSimpleIcon-C51tkD_O.js";import{i as ue,n as de,r as et,t as O}from"./TrashIcon-CyhY7Fpn.js";import{n as k,t as A}from"./RadioIcon-DUMQjQIp.js";import{n as j,t as M}from"./InfoIcon-BxWCPDY8.js";import{n as N,t as P}from"./QueueIcon-CYhs25xj.js";function F(e,t){g(t,!1),a();var n=q(),r=l(n);H(r,{name:`Item kinds`,get template(){return R},parameters:{docs:{description:{story:`Play is the menu's primary action (accent) and what Enter does (default);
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
</ContextMenu>`}}});var o=p(r,2);H(o,{name:`With submenu`,get template(){return z},play:async({canvasElement:e})=>{let t=[...e.ownerDocument.querySelectorAll(`[role=menuitem]`)].find(e=>e.textContent?.includes(`Add to playlist`));t&&await L.hover(t)},parameters:{docs:{description:{story:`A submenu opens on hover, so the story hovers it.`}},__svelteCsf:{rawCode:`<ContextMenu {...args}>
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
</ContextMenu>`}}});var s=p(o,2);H(s,{name:`Trailing content and checked rows`,get template(){return B},parameters:{docs:{description:{story:"`trailing` puts a badge or count at the row's end; `checked` makes a row a\ncheckbox (or, with `radio`, one choice among several) with a check mark."}},__svelteCsf:{rawCode:`<ContextMenu {...args}>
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
</ContextMenu>`}}}),i(e,n),m()}var I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),c(),r(),ee(),ne(),b(),N(),ae(),ce(),j(),de(),ie(),k(),oe(),se(),T(),w(),ue(),h(),_(),t(),{fn:I,userEvent:L}=__STORYBOOK_MODULE_TEST__,R=(e,t=s)=>{C(e,o(t,{children:(e,t)=>{var n=U(),r=l(n);{let e=d(I);D(r,{get icon(){return x},label:`Play`,accent:!0,isDefault:!0,get onclick(){return u(e)}})}var a=p(r,2);{let e=d(I);D(a,{get icon(){return P},label:`Play next`,shortcut:`Ctrl+Shift+N`,get onclick(){return u(e)}})}var o=p(a,2);{let e=d(I);D(o,{get icon(){return le},label:`Edit tags`,shortcut:`Ctrl+T`,get onclick(){return u(e)}})}var s=p(o,2);{let e=d(I);D(s,{get icon(){return M},label:`Show file location`,disabled:!0,title:`The file is on a remote server`,get onclick(){return u(e)}})}var c=p(s,2);E(c,{});var f=p(c,2);{let e=d(I);D(f,{get icon(){return O},label:`Remove from library`,destructive:!0,get onclick(){return u(e)}})}i(e,n)},$$slots:{default:!0}}))},z=(e,t=s)=>{C(e,o(t,{children:(e,t)=>{var n=W(),r=l(n);{let e=d(I);D(r,{get icon(){return x},label:`Play`,accent:!0,isDefault:!0,get onclick(){return u(e)}})}var a=p(r,2);et(a,{get icon(){return y},label:`Add to playlist`,children:(e,t=s)=>{var n=W(),r=l(n);D(r,{get icon(){return S},label:`New playlist…`,get onclick(){return t()}});var a=p(r,2);E(a,{});var o=p(a,2);D(o,{get icon(){return v},label:`Late night drives`,get onclick(){return t()}});var c=p(o,2);D(c,{get icon(){return v},label:`Morning coffee`,get onclick(){return t()}}),i(e,n)},$$slots:{default:!0}});var o=p(a,2);E(o,{});var c=p(o,2);{let e=d(I);D(c,{get icon(){return O},label:`Remove from library`,destructive:!0,get onclick(){return u(e)}})}i(e,n)},$$slots:{default:!0}}))},B=(e,t=s)=>{C(e,o(t,{children:(e,t)=>{var n=K(),r=l(n);{let e=e=>{var t=G();i(e,t)},t=d(I);D(r,{get icon(){return A},label:`Late night drives`,accent:!0,truncate:!0,get onclick(){return u(t)},trailing:e,$$slots:{trailing:!0}})}var a=p(r,2);{let e=d(I);D(a,{get icon(){return v},label:`Morning coffee`,truncate:!0,get onclick(){return u(e)}})}var o=p(a,2);E(o,{});var s=p(o,2);{let e=d(I);D(s,{label:`Show track numbers`,checked:!0,get onclick(){return u(e)}})}var c=p(s,2);{let e=d(I);D(c,{label:`Show bitrate`,checked:!1,get onclick(){return u(e)}})}var f=p(c,2);E(f,{});var m=p(f,2);{let e=d(I);D(m,{label:`Compact`,radio:!0,checked:!0,get onclick(){return u(e)}})}var h=p(m,2);{let e=d(I);D(h,{label:`Comfortable`,radio:!0,checked:!1,get onclick(){return u(e)}})}i(e,n)},$$slots:{default:!0}}))},V={title:`Primitives/ContextMenu`,component:C,args:{x:24,y:24,onClose:I()},parameters:{layout:`fullscreen`,docs:{story:{inline:!1,height:`360px`},description:{component:``}}}},{Story:H}=te(V),U=f(`<!> <!> <!> <!> <!> <!>`,1),W=f(`<!> <!> <!> <!>`,1),G=f(`<span class="label-small text-brand-accent-text px-1 py-0.5 rounded bg-brand-accent/15">Active</span>`),K=f(`<!> <!> <!> <!> <!> <!> <!> <!>`,1),q=f(`<!> <!> <!>`,1),J=re(F,V),Y=[`ItemKinds`,`WithSubmenu`,`TrailingContentAndCheckedRows`],X={name:`Item kinds`,...J.ItemKinds,tags:[`svelte-csf-v5`]},Z={name:`With submenu`,...J.WithSubmenu,tags:[`svelte-csf-v5`]},Q={name:`Trailing content and checked rows`,...J.TrailingContentAndCheckedRows,tags:[`svelte-csf-v5`]}})))()}$();export{X as ItemKinds,Q as TrailingContentAndCheckedRows,Z as WithSubmenu,Y as __namedExportsOrder,V as default};