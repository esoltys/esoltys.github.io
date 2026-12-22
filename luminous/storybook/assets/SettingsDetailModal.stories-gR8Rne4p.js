import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,C as i,Ct as a,Dn as o,Dt as s,E as c,En as l,In as u,Kt as d,Nn as f,T as p,Ut as m,Vt as h,Wt as g,bt as _,kt as v,on as y,qt as b,x}from"./chunk-VAS652SN-CLOVDBUS.js";import{t as S}from"./legacy-H6ZjQ9F2.js";import{i as C,n as w,r as T,t as E}from"./create-runtime-stories-DG3WoCxe.js";import{n as D,t as O}from"./MusicNotesIcon-Ba7Efmb5.js";import{n as k,t as A}from"./Modal-DzmGFeoO.js";import{n as j,t as M}from"./SettingsStatusLine-CqkMudKA.js";function N(e,t){o(t,!0);let n=i(t,`size`,3,`lg`);A(e,{get onClose(){return t.onClose},get size(){return n()},get title(){return t.title},get titleBadge(){return t.badge},get subtitle(){return t.status.text},get headerActions(){return t.headerActions},icon:e=>{var n=P(),r=m(n);_(r,()=>t.icon),u(n),s(e,n)},children:(e,n)=>{var r=F(),i=m(r);_(i,()=>t.children),u(r),s(e,r)},$$slots:{icon:!0,default:!0}}),l()}var P,F;function I(){return(I=e((()=>{h(),r(),x(),k(),P=v(`<div class="w-8 h-8 shrink-0 rounded-lg bg-brand-sidebar flex items-center justify-center overflow-hidden"><!></div>`),F=v(`<div class="p-6 flex flex-col gap-5 overflow-y-auto min-h-0 flex-1"><!></div>`)})))()}function L(e,t){var n=R(),r=m(n),i=d(r,!0),o=b(r,2);_(o,()=>t.children),u(n),y(()=>a(i,t.title)),s(e,n)}var R;function z(){return(z=e((()=>{h(),r(),x(),R=v(`<section class="flex flex-col gap-3 not-first:border-t not-first:border-brand-border/40 not-first:pt-5"><h3 class="label-heading text-brand-text-secondary"> </h3> <!></section>`)})))()}function B(e,t){o(t,!1),c();var n=q(),r=g(n);W(r,{name:`Connected`,parameters:{__svelteCsf:{rawCode:`<SettingsDetailModal {...args}>
  {#snippet icon()}
    <MusicNotesIcon class="w-4 h-4 text-brand-text-primary" aria-hidden="true" />
  {/snippet}
  <SettingsDetailSection title="Account">
    <SettingsStatusLine status={args.status} />
  </SettingsDetailSection>
  <SettingsDetailSection title="Scrobbling">
    <p class="text-sm text-brand-text-secondary">
      Plays are sent once you have listened to half a song.
    </p>
  </SettingsDetailSection>
</SettingsDetailModal>`}}});var i=b(r,2);W(i,{name:`Not connected`,args:{status:{kind:`off`,text:`Not connected`}},parameters:{__svelteCsf:{rawCode:`<SettingsDetailModal {...args}>
  {#snippet icon()}
    <MusicNotesIcon class="w-4 h-4 text-brand-text-primary" aria-hidden="true" />
  {/snippet}
  <SettingsDetailSection title="Account">
    <SettingsStatusLine status={args.status} />
  </SettingsDetailSection>
  <SettingsDetailSection title="Scrobbling">
    <p class="text-sm text-brand-text-secondary">
      Plays are sent once you have listened to half a song.
    </p>
  </SettingsDetailSection>
</SettingsDetailModal>`}}});var a=b(i,2);W(a,{name:`Wide`,args:{size:`xl`},parameters:{__svelteCsf:{rawCode:`<SettingsDetailModal {...args}>
  {#snippet icon()}
    <MusicNotesIcon class="w-4 h-4 text-brand-text-primary" aria-hidden="true" />
  {/snippet}
  <SettingsDetailSection title="Account">
    <SettingsStatusLine status={args.status} />
  </SettingsDetailSection>
  <SettingsDetailSection title="Scrobbling">
    <p class="text-sm text-brand-text-secondary">
      Plays are sent once you have listened to half a song.
    </p>
  </SettingsDetailSection>
</SettingsDetailModal>`}}}),s(e,n),l()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),h(),r(),S(),T(),D(),I(),z(),j(),x(),w(),t(),{fn:V}=__STORYBOOK_MODULE_TEST__,H=(e,t=f)=>{N(e,p(t,{icon:e=>{O(e,{class:`w-4 h-4 text-brand-text-primary`,"aria-hidden":`true`})},children:(e,n)=>{var r=K(),i=g(r);L(i,{title:`Account`,children:(e,n)=>{M(e,{get status(){return t().status}})},$$slots:{default:!0}}),L(b(i,2),{title:`Scrobbling`,children:(e,t)=>{var n=G();s(e,n)},$$slots:{default:!0}}),s(e,r)},$$slots:{icon:!0,default:!0}}))},U={title:`Primitives/SettingsDetailModal`,component:N,render:H,parameters:{layout:`fullscreen`,docs:{story:{inline:!1,height:`480px`},description:{component:``}}},args:{title:`ListenBrainz`,status:{kind:`ok`,text:`Connected as eric`},onClose:V()}},{Story:W}=C(U),G=v(`<p class="text-sm text-brand-text-secondary">Plays are sent once you have listened to half a song.</p>`),K=v(`<!> <!>`,1),q=v(`<!> <!> <!>`,1),J=E(B,U),Y=[`Connected`,`NotConnected`,`Wide`],X={name:`Connected`,...J.Connected,tags:[`svelte-csf-v5`]},Z={name:`Not connected`,...J.NotConnected,tags:[`svelte-csf-v5`]},Q={name:`Wide`,...J.Wide,tags:[`svelte-csf-v5`]}})))()}$();export{X as Connected,Z as NotConnected,Q as Wide,Y as __namedExportsOrder,U as default};