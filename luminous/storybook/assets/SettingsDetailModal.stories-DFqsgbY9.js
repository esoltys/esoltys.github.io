import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,C as i,Ct as a,Dt as o,E as s,Kt as c,On as l,T as u,Tn as d,Ut as f,Vt as p,Wt as m,bt as h,in as g,kt as _,qt as v,vn as y,x as b,yn as x}from"./chunk-VAS652SN-qLg9-_io.js";import{t as S}from"./legacy-HvDMUr81.js";import{i as C,n as w,r as T,t as E}from"./create-runtime-stories-BL1_6jJc.js";import{n as D,t as O}from"./MusicNotesIcon-CITDksM3.js";import{n as k,t as A}from"./Modal-CeUmV8Yr.js";import{n as j,t as M}from"./SettingsStatusLine-DpqGEsMY.js";function N(e,t){x(t,!0);let n=i(t,`size`,3,`lg`);A(e,{get onClose(){return t.onClose},get size(){return n()},get title(){return t.title},get titleBadge(){return t.badge},get subtitle(){return t.status.text},get headerActions(){return t.headerActions},icon:e=>{var n=P(),r=f(n);h(r,()=>t.icon),l(n),o(e,n)},children:(e,n)=>{var r=F(),i=f(r);h(i,()=>t.children),l(r),o(e,r)},$$slots:{icon:!0,default:!0}}),y()}var P,F;function I(){return(I=e((()=>{p(),r(),b(),k(),P=_(`<div class="w-8 h-8 shrink-0 rounded-lg bg-brand-sidebar flex items-center justify-center overflow-hidden"><!></div>`),F=_(`<div class="p-6 flex flex-col gap-5 overflow-y-auto min-h-0 flex-1"><!></div>`)})))()}function L(e,t){var n=R(),r=f(n),i=c(r,!0),s=v(r,2);h(s,()=>t.children),l(n),g(()=>a(i,t.title)),o(e,n)}var R;function z(){return(z=e((()=>{p(),r(),b(),R=_(`<section class="flex flex-col gap-3 not-first:border-t not-first:border-brand-border/40 not-first:pt-5"><h3 class="label-heading text-brand-text-secondary"> </h3> <!></section>`)})))()}function B(e,t){x(t,!1),s();var n=q(),r=m(n);W(r,{name:`Connected`,parameters:{__svelteCsf:{rawCode:`<SettingsDetailModal {...args}>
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
</SettingsDetailModal>`}}});var i=v(r,2);W(i,{name:`Not connected`,args:{status:{kind:`off`,text:`Not connected`}},parameters:{__svelteCsf:{rawCode:`<SettingsDetailModal {...args}>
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
</SettingsDetailModal>`}}});var a=v(i,2);W(a,{name:`Wide`,args:{size:`xl`},parameters:{__svelteCsf:{rawCode:`<SettingsDetailModal {...args}>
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
</SettingsDetailModal>`}}}),o(e,n),y()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),p(),r(),S(),T(),D(),I(),z(),j(),b(),w(),t(),{fn:V}=__STORYBOOK_MODULE_TEST__,H=(e,t=d)=>{N(e,u(t,{icon:e=>{O(e,{class:`w-4 h-4 text-brand-text-primary`,"aria-hidden":`true`})},children:(e,n)=>{var r=K(),i=m(r);L(i,{title:`Account`,children:(e,n)=>{M(e,{get status(){return t().status}})},$$slots:{default:!0}}),L(v(i,2),{title:`Scrobbling`,children:(e,t)=>{var n=G();o(e,n)},$$slots:{default:!0}}),o(e,r)},$$slots:{icon:!0,default:!0}}))},U={title:`Primitives/SettingsDetailModal`,component:N,render:H,parameters:{layout:`fullscreen`,docs:{story:{inline:!1,height:`480px`},description:{component:``}}},args:{title:`ListenBrainz`,status:{kind:`ok`,text:`Connected as eric`},onClose:V()}},{Story:W}=C(U),G=_(`<p class="text-sm text-brand-text-secondary">Plays are sent once you have listened to half a song.</p>`),K=_(`<!> <!>`,1),q=_(`<!> <!> <!>`,1),J=E(B,U),Y=[`Connected`,`NotConnected`,`Wide`],X={name:`Connected`,...J.Connected,tags:[`svelte-csf-v5`]},Z={name:`Not connected`,...J.NotConnected,tags:[`svelte-csf-v5`]},Q={name:`Wide`,...J.Wide,tags:[`svelte-csf-v5`]}})))()}$();export{X as Connected,Z as NotConnected,Q as Wide,Y as __namedExportsOrder,U as default};