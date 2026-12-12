import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{Dt as r,E as i,Gt as a,Ht as o,Jt as s,Rt as c,T as l,Tt as u,_n as d,dn as f,vn as p,wn as m,x as h,zt as g}from"./chunk-VAS652SN-Djf_GS1G.js";import{t as _}from"./legacy-DigoFcCm.js";import{i as v,n as y,r as ee,t as te}from"./create-runtime-stories-mLQAihsd.js";import{n as ne,t as b}from"./MusicNotesIcon-YCEXNap5.js";import{n as re,t as x}from"./PlaylistIcon-_2h8Wf3b.js";import{a as S,i as ie,n as C,o as w,r as T,t as E}from"./ContextMenuDivider-waoGYYoE.js";import{i as D,n as ae,r as O,t as oe}from"./PlusIcon-D98iF2HJ.js";import{n as se,t as ce}from"./PencilSimpleIcon-BorkXjOs.js";import{a as le,i as ue,n as de,o as fe,r as k,t as A}from"./TrashIcon-BomSWanx.js";import{n as j,t as M}from"./InfoIcon-Bpch11po.js";import{n as N,t as P}from"./QueueIcon-OxTsR2lI.js";function F(e,t){p(t,!1),i();var n=q(),r=o(n);H(r,{name:`Item kinds`,get template(){return R},parameters:{docs:{description:{story:`Play is the menu's primary action (accent) and what Enter does (default);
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
</ContextMenu>`}}}),u(e,n),d()}var I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),g(),c(),_(),ee(),D(),N(),re(),se(),j(),de(),ne(),ue(),ae(),w(),ie(),C(),fe(),h(),y(),t(),{fn:I,userEvent:L}=__STORYBOOK_MODULE_TEST__,R=(e,t=m)=>{S(e,l(t,{children:(e,t)=>{var n=U(),r=o(n);{let e=f(I);T(r,{get icon(){return O},label:`Play`,accent:!0,isDefault:!0,get onclick(){return s(e)}})}var i=a(r,2);{let e=f(I);T(i,{get icon(){return P},label:`Play next`,shortcut:`Ctrl+Shift+N`,get onclick(){return s(e)}})}var c=a(i,2);{let e=f(I);T(c,{get icon(){return ce},label:`Edit tags`,shortcut:`Ctrl+T`,get onclick(){return s(e)}})}var l=a(c,2);{let e=f(I);T(l,{get icon(){return M},label:`Show file location`,disabled:!0,title:`The file is on a remote server`,get onclick(){return s(e)}})}var d=a(l,2);E(d,{});var p=a(d,2);{let e=f(I);T(p,{get icon(){return A},label:`Remove from library`,destructive:!0,get onclick(){return s(e)}})}u(e,n)},$$slots:{default:!0}}))},z=(e,t=m)=>{S(e,l(t,{children:(e,t)=>{var n=W(),r=o(n);{let e=f(I);T(r,{get icon(){return O},label:`Play`,accent:!0,isDefault:!0,get onclick(){return s(e)}})}var i=a(r,2);le(i,{get icon(){return x},label:`Add to playlist`,children:(e,t=m)=>{var n=W(),r=o(n);T(r,{get icon(){return oe},label:`New playlist…`,get onclick(){return t()}});var i=a(r,2);E(i,{});var s=a(i,2);T(s,{get icon(){return b},label:`Late night drives`,get onclick(){return t()}});var c=a(s,2);T(c,{get icon(){return b},label:`Morning coffee`,get onclick(){return t()}}),u(e,n)},$$slots:{default:!0}});var c=a(i,2);E(c,{});var l=a(c,2);{let e=f(I);T(l,{get icon(){return A},label:`Remove from library`,destructive:!0,get onclick(){return s(e)}})}u(e,n)},$$slots:{default:!0}}))},B=(e,t=m)=>{S(e,l(t,{children:(e,t)=>{var n=K(),r=o(n);{let e=e=>{var t=G();u(e,t)},t=f(I);T(r,{get icon(){return k},label:`Late night drives`,accent:!0,truncate:!0,get onclick(){return s(t)},trailing:e,$$slots:{trailing:!0}})}var i=a(r,2);{let e=f(I);T(i,{get icon(){return b},label:`Morning coffee`,truncate:!0,get onclick(){return s(e)}})}var c=a(i,2);E(c,{});var l=a(c,2);{let e=f(I);T(l,{label:`Show track numbers`,checked:!0,get onclick(){return s(e)}})}var d=a(l,2);{let e=f(I);T(d,{label:`Show bitrate`,checked:!1,get onclick(){return s(e)}})}var p=a(d,2);E(p,{});var m=a(p,2);{let e=f(I);T(m,{label:`Compact`,radio:!0,checked:!0,get onclick(){return s(e)}})}var h=a(m,2);{let e=f(I);T(h,{label:`Comfortable`,radio:!0,checked:!1,get onclick(){return s(e)}})}u(e,n)},$$slots:{default:!0}}))},V={title:`Primitives/ContextMenu`,component:S,args:{x:24,y:24,onClose:I()},parameters:{layout:`fullscreen`,docs:{story:{inline:!1,height:`360px`},description:{component:``}}}},{Story:H}=v(V),U=r(`<!> <!> <!> <!> <!> <!>`,1),W=r(`<!> <!> <!> <!>`,1),G=r(`<span class="label-small text-brand-accent-text px-1 py-0.5 rounded bg-brand-accent/15">Active</span>`),K=r(`<!> <!> <!> <!> <!> <!> <!> <!>`,1),q=r(`<!> <!> <!>`,1),J=te(F,V),Y=[`ItemKinds`,`WithSubmenu`,`TrailingContentAndCheckedRows`],X={name:`Item kinds`,...J.ItemKinds,tags:[`svelte-csf-v5`]},Z={name:`With submenu`,...J.WithSubmenu,tags:[`svelte-csf-v5`]},Q={name:`Trailing content and checked rows`,...J.TrailingContentAndCheckedRows,tags:[`svelte-csf-v5`]}})))()}$();export{X as ItemKinds,Q as TrailingContentAndCheckedRows,Z as WithSubmenu,Y as __namedExportsOrder,V as default};