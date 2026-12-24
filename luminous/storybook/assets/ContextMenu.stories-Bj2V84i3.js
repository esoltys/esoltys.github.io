import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{E as r,Fn as i,Ht as a,Kt as o,On as s,Qt as c,Sn as l,T as u,Ut as d,Yt as f,jt as p,kn as m,kt as h,x as g}from"./chunk-VAS652SN-DdZvzr1T.js";import{t as _}from"./legacy-dlQcSQW7.js";import{i as ee,n as v,r as te,t as ne}from"./create-runtime-stories-DTen29TA.js";import{n as re,t as y}from"./MusicNotesIcon-BF5qXA-K.js";import{n as ie,t as b}from"./PlaylistIcon-DoXK7ej8.js";import{n as x,t as S}from"./PlayIcon-C7XlXY1H.js";import{a as C,i as w,n as T,o as E,r as D,t as O}from"./ContextMenuItem-DykhCQ3N.js";import{n as ae,t as oe}from"./PencilSimpleIcon-g-t_UwJY.js";import{n as se,t as ce}from"./ContextMenuSubmenu-BC41cEp7.js";import{n as le,t as ue}from"./RadioIcon-C6x3Bc1N.js";import{n as de,t as et}from"./PlusIcon-B1LB_UHb.js";import{n as k,t as A}from"./TrashIcon-qAG26PVa.js";import{n as j,t as M}from"./InfoIcon-DQRVjLDZ.js";import{n as N,t as P}from"./QueueIcon-BbH10oVO.js";function F(e,t){m(t,!1),r();var n=q(),i=o(n);H(i,{name:`Item kinds`,get template(){return R},parameters:{docs:{description:{story:`Play is the menu's primary action (accent) and what Enter does (default);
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
</ContextMenu>`}}});var a=f(i,2);H(a,{name:`With submenu`,get template(){return z},play:async({canvasElement:e})=>{let t=[...e.ownerDocument.querySelectorAll(`[role=menuitem]`)].find(e=>e.textContent?.includes(`Add to playlist`));t&&await L.hover(t)},parameters:{docs:{description:{story:`A submenu opens on hover, so the story hovers it.`}},__svelteCsf:{rawCode:`<ContextMenu {...args}>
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
</ContextMenu>`}}}),h(e,n),s()}var I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),d(),a(),_(),te(),x(),N(),ie(),ae(),j(),k(),re(),le(),de(),E(),T(),w(),se(),g(),v(),t(),{fn:I,userEvent:L}=__STORYBOOK_MODULE_TEST__,R=(e,t=i)=>{C(e,u(t,{children:(e,t)=>{var n=U(),r=o(n);{let e=l(I);O(r,{get icon(){return S},label:`Play`,accent:!0,isDefault:!0,get onclick(){return c(e)}})}var i=f(r,2);{let e=l(I);O(i,{get icon(){return P},label:`Play next`,shortcut:`Ctrl+Shift+N`,get onclick(){return c(e)}})}var a=f(i,2);{let e=l(I);O(a,{get icon(){return oe},label:`Edit tags`,shortcut:`Ctrl+T`,get onclick(){return c(e)}})}var s=f(a,2);{let e=l(I);O(s,{get icon(){return M},label:`Show file location`,disabled:!0,title:`The file is on a remote server`,get onclick(){return c(e)}})}var u=f(s,2);D(u,{});var d=f(u,2);{let e=l(I);O(d,{get icon(){return A},label:`Remove from library`,destructive:!0,get onclick(){return c(e)}})}h(e,n)},$$slots:{default:!0}}))},z=(e,t=i)=>{C(e,u(t,{children:(e,t)=>{var n=W(),r=o(n);{let e=l(I);O(r,{get icon(){return S},label:`Play`,accent:!0,isDefault:!0,get onclick(){return c(e)}})}var a=f(r,2);ce(a,{get icon(){return b},label:`Add to playlist`,children:(e,t=i)=>{var n=W(),r=o(n);O(r,{get icon(){return et},label:`New playlist…`,get onclick(){return t()}});var a=f(r,2);D(a,{});var s=f(a,2);O(s,{get icon(){return y},label:`Late night drives`,get onclick(){return t()}});var c=f(s,2);O(c,{get icon(){return y},label:`Morning coffee`,get onclick(){return t()}}),h(e,n)},$$slots:{default:!0}});var s=f(a,2);D(s,{});var u=f(s,2);{let e=l(I);O(u,{get icon(){return A},label:`Remove from library`,destructive:!0,get onclick(){return c(e)}})}h(e,n)},$$slots:{default:!0}}))},B=(e,t=i)=>{C(e,u(t,{children:(e,t)=>{var n=K(),r=o(n);{let e=e=>{var t=G();h(e,t)},t=l(I);O(r,{get icon(){return ue},label:`Late night drives`,accent:!0,truncate:!0,get onclick(){return c(t)},trailing:e,$$slots:{trailing:!0}})}var i=f(r,2);{let e=l(I);O(i,{get icon(){return y},label:`Morning coffee`,truncate:!0,get onclick(){return c(e)}})}var a=f(i,2);D(a,{});var s=f(a,2);{let e=l(I);O(s,{label:`Show track numbers`,checked:!0,get onclick(){return c(e)}})}var u=f(s,2);{let e=l(I);O(u,{label:`Show bitrate`,checked:!1,get onclick(){return c(e)}})}var d=f(u,2);D(d,{});var p=f(d,2);{let e=l(I);O(p,{label:`Compact`,radio:!0,checked:!0,get onclick(){return c(e)}})}var m=f(p,2);{let e=l(I);O(m,{label:`Comfortable`,radio:!0,checked:!1,get onclick(){return c(e)}})}h(e,n)},$$slots:{default:!0}}))},V={title:`Primitives/ContextMenu`,component:C,args:{x:24,y:24,onClose:I()},parameters:{layout:`fullscreen`,docs:{story:{inline:!1,height:`360px`},description:{component:``}}}},{Story:H}=ee(V),U=p(`<!> <!> <!> <!> <!> <!>`,1),W=p(`<!> <!> <!> <!>`,1),G=p(`<span class="label-small text-brand-accent-text px-1 py-0.5 rounded bg-brand-accent/15">Active</span>`),K=p(`<!> <!> <!> <!> <!> <!> <!> <!>`,1),q=p(`<!> <!> <!>`,1),J=ne(F,V),Y=[`ItemKinds`,`WithSubmenu`,`TrailingContentAndCheckedRows`],X={name:`Item kinds`,...J.ItemKinds,tags:[`svelte-csf-v5`]},Z={name:`With submenu`,...J.WithSubmenu,tags:[`svelte-csf-v5`]},Q={name:`Trailing content and checked rows`,...J.TrailingContentAndCheckedRows,tags:[`svelte-csf-v5`]}})))()}$();export{X as ItemKinds,Q as TrailingContentAndCheckedRows,Z as WithSubmenu,Y as __namedExportsOrder,V as default};