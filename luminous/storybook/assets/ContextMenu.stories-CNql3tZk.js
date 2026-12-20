import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,Dt as i,E as a,En as o,T as s,Vt as c,Wt as l,Xt as u,bn as d,kt as f,pn as p,qt as m,x as h,yn as ee}from"./chunk-VAS652SN-DqdwuxDH.js";import{t as g}from"./legacy-DPqR0wdp.js";import{i as _,n as v,r as te,t as y}from"./create-runtime-stories-Dm3oRaiJ.js";import{n as ne,t as b}from"./MusicNotesIcon-DYWix3br.js";import{n as re,t as x}from"./PlaylistIcon--tcTO9kS.js";import{i as S,n as C,r as w,t as ie}from"./PlusIcon-DlCPwiFt.js";import{n as ae,t as oe}from"./PencilSimpleIcon-DR-fflRP.js";import{a as T,i as se,n as ce,o as le,r as E,t as D}from"./ContextMenuDivider-CcFmYh5D.js";import{i as ue,n as de,r as et,t as O}from"./TrashIcon-CN4B8p3P.js";import{n as k,t as A}from"./RadioIcon-B-dd8mic.js";import{n as j,t as M}from"./InfoIcon-DhYSLTf2.js";import{n as N,t as P}from"./QueueIcon-D517-_8h.js";function F(e,t){d(t,!1),a();var n=q(),r=l(n);H(r,{name:`Item kinds`,get template(){return R},parameters:{docs:{description:{story:`Play is the menu's primary action (accent) and what Enter does (default);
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
</ContextMenu>`}}});var o=m(r,2);H(o,{name:`With submenu`,get template(){return z},play:async({canvasElement:e})=>{let t=[...e.ownerDocument.querySelectorAll(`[role=menuitem]`)].find(e=>e.textContent?.includes(`Add to playlist`));t&&await L.hover(t)},parameters:{docs:{description:{story:`A submenu opens on hover, so the story hovers it.`}},__svelteCsf:{rawCode:`<ContextMenu {...args}>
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
</ContextMenu>`}}});var s=m(o,2);H(s,{name:`Trailing content and checked rows`,get template(){return B},parameters:{docs:{description:{story:"`trailing` puts a badge or count at the row's end; `checked` makes a row a\ncheckbox (or, with `radio`, one choice among several) with a check mark."}},__svelteCsf:{rawCode:`<ContextMenu {...args}>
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
</ContextMenu>`}}}),i(e,n),ee()}var I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),c(),r(),g(),te(),S(),N(),re(),ae(),j(),de(),ne(),k(),C(),le(),se(),ce(),ue(),h(),v(),t(),{fn:I,userEvent:L}=__STORYBOOK_MODULE_TEST__,R=(e,t=o)=>{T(e,s(t,{children:(e,t)=>{var n=U(),r=l(n);{let e=p(I);E(r,{get icon(){return w},label:`Play`,accent:!0,isDefault:!0,get onclick(){return u(e)}})}var a=m(r,2);{let e=p(I);E(a,{get icon(){return P},label:`Play next`,shortcut:`Ctrl+Shift+N`,get onclick(){return u(e)}})}var o=m(a,2);{let e=p(I);E(o,{get icon(){return oe},label:`Edit tags`,shortcut:`Ctrl+T`,get onclick(){return u(e)}})}var s=m(o,2);{let e=p(I);E(s,{get icon(){return M},label:`Show file location`,disabled:!0,title:`The file is on a remote server`,get onclick(){return u(e)}})}var c=m(s,2);D(c,{});var d=m(c,2);{let e=p(I);E(d,{get icon(){return O},label:`Remove from library`,destructive:!0,get onclick(){return u(e)}})}i(e,n)},$$slots:{default:!0}}))},z=(e,t=o)=>{T(e,s(t,{children:(e,t)=>{var n=W(),r=l(n);{let e=p(I);E(r,{get icon(){return w},label:`Play`,accent:!0,isDefault:!0,get onclick(){return u(e)}})}var a=m(r,2);et(a,{get icon(){return x},label:`Add to playlist`,children:(e,t=o)=>{var n=W(),r=l(n);E(r,{get icon(){return ie},label:`New playlist…`,get onclick(){return t()}});var a=m(r,2);D(a,{});var s=m(a,2);E(s,{get icon(){return b},label:`Late night drives`,get onclick(){return t()}});var c=m(s,2);E(c,{get icon(){return b},label:`Morning coffee`,get onclick(){return t()}}),i(e,n)},$$slots:{default:!0}});var s=m(a,2);D(s,{});var c=m(s,2);{let e=p(I);E(c,{get icon(){return O},label:`Remove from library`,destructive:!0,get onclick(){return u(e)}})}i(e,n)},$$slots:{default:!0}}))},B=(e,t=o)=>{T(e,s(t,{children:(e,t)=>{var n=K(),r=l(n);{let e=e=>{var t=G();i(e,t)},t=p(I);E(r,{get icon(){return A},label:`Late night drives`,accent:!0,truncate:!0,get onclick(){return u(t)},trailing:e,$$slots:{trailing:!0}})}var a=m(r,2);{let e=p(I);E(a,{get icon(){return b},label:`Morning coffee`,truncate:!0,get onclick(){return u(e)}})}var o=m(a,2);D(o,{});var s=m(o,2);{let e=p(I);E(s,{label:`Show track numbers`,checked:!0,get onclick(){return u(e)}})}var c=m(s,2);{let e=p(I);E(c,{label:`Show bitrate`,checked:!1,get onclick(){return u(e)}})}var d=m(c,2);D(d,{});var f=m(d,2);{let e=p(I);E(f,{label:`Compact`,radio:!0,checked:!0,get onclick(){return u(e)}})}var h=m(f,2);{let e=p(I);E(h,{label:`Comfortable`,radio:!0,checked:!1,get onclick(){return u(e)}})}i(e,n)},$$slots:{default:!0}}))},V={title:`Primitives/ContextMenu`,component:T,args:{x:24,y:24,onClose:I()},parameters:{layout:`fullscreen`,docs:{story:{inline:!1,height:`360px`},description:{component:``}}}},{Story:H}=_(V),U=f(`<!> <!> <!> <!> <!> <!>`,1),W=f(`<!> <!> <!> <!>`,1),G=f(`<span class="label-small text-brand-accent-text px-1 py-0.5 rounded bg-brand-accent/15">Active</span>`),K=f(`<!> <!> <!> <!> <!> <!> <!> <!>`,1),q=f(`<!> <!> <!>`,1),J=y(F,V),Y=[`ItemKinds`,`WithSubmenu`,`TrailingContentAndCheckedRows`],X={name:`Item kinds`,...J.ItemKinds,tags:[`svelte-csf-v5`]},Z={name:`With submenu`,...J.WithSubmenu,tags:[`svelte-csf-v5`]},Q={name:`Trailing content and checked rows`,...J.TrailingContentAndCheckedRows,tags:[`svelte-csf-v5`]}})))()}$();export{X as ItemKinds,Q as TrailingContentAndCheckedRows,Z as WithSubmenu,Y as __namedExportsOrder,V as default};