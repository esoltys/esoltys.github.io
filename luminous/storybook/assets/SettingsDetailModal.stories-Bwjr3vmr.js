import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as e,t}from"./runtime-qj21A76v.js";import{C,E,Fn as a,Gt as o,Ht as s,Jt as c,Kt as l,On as u,Rn as d,St as f,T,Tt as m,Ut as h,Yt as g,cn as _,jt as v,kn as y,kt as b,x}from"./chunk-VAS652SN-U4Ajizl6.js";import{t as S}from"./legacy-CnYzTdq3.js";import{i,n as w,r,t as p}from"./create-runtime-stories-BfdWdcGU.js";import{n as D,t as O}from"./MusicNotesIcon-F6Rq29Yv.js";import{n as k,t as A}from"./Modal-BIyZrjQV.js";import{n as j,t as M}from"./SettingsStatusLine-BhI-i8kv.js";function N(n,e){y(e,!0);let t=C(e,`size`,3,`lg`);A(n,{get onClose(){return e.onClose},get size(){return t()},get title(){return e.title},get titleBadge(){return e.badge},get subtitle(){return e.status.text},get headerActions(){return e.headerActions},icon:n=>{var t=P(),C=o(t);f(C,()=>e.icon),d(t),b(n,t)},children:(n,t)=>{var C=F(),E=o(C);f(E,()=>e.children),d(C),b(n,C)},$$slots:{icon:!0,default:!0}}),u()}var P,F;function I(){return(I=n((()=>{h(),s(),x(),k(),P=v(`<div class="w-8 h-8 shrink-0 rounded-lg bg-brand-sidebar flex items-center justify-center overflow-hidden"><!></div>`),F=v(`<div class="p-6 flex flex-col gap-5 overflow-y-auto min-h-0 flex-1"><!></div>`)})))()}function L(n,e){var t=R(),C=o(t),E=c(C,!0),a=g(C,2);f(a,()=>e.children),d(t),_(()=>m(E,e.title)),b(n,t)}var R;function z(){return(z=n((()=>{h(),s(),x(),R=v(`<section class="flex flex-col gap-3 not-first:border-t not-first:border-brand-border/40 not-first:pt-5"><h3 class="label-heading text-brand-text-secondary"> </h3> <!></section>`)})))()}function B(n,e){y(e,!1),E();var t=q(),C=l(t);W(C,{name:`Connected`,parameters:{__svelteCsf:{rawCode:`<SettingsDetailModal {...args}>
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
</SettingsDetailModal>`}}});var a=g(C,2);W(a,{name:`Not connected`,args:{status:{kind:`off`,text:`Not connected`}},parameters:{__svelteCsf:{rawCode:`<SettingsDetailModal {...args}>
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
</SettingsDetailModal>`}}});var o=g(a,2);W(o,{name:`Wide`,args:{size:`xl`},parameters:{__svelteCsf:{rawCode:`<SettingsDetailModal {...args}>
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
</SettingsDetailModal>`}}}),b(n,t),u()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=n((()=>{t(),h(),s(),S(),r(),D(),I(),z(),j(),x(),w(),e(),{fn:V}=__STORYBOOK_MODULE_TEST__,H=(n,e=a)=>{N(n,T(e,{icon:n=>{O(n,{class:`w-4 h-4 text-brand-text-primary`,"aria-hidden":`true`})},children:(n,t)=>{var C=K(),E=l(C);L(E,{title:`Account`,children:(n,t)=>{M(n,{get status(){return e().status}})},$$slots:{default:!0}}),L(g(E,2),{title:`Scrobbling`,children:(n,e)=>{var t=G();b(n,t)},$$slots:{default:!0}}),b(n,C)},$$slots:{icon:!0,default:!0}}))},U={title:`Primitives/SettingsDetailModal`,component:N,render:H,parameters:{layout:`fullscreen`,docs:{story:{inline:!1,height:`480px`},description:{component:``}}},args:{title:`ListenBrainz`,status:{kind:`ok`,text:`Connected as eric`},onClose:V()}},{Story:W}=i(U),G=v(`<p class="text-sm text-brand-text-secondary">Plays are sent once you have listened to half a song.</p>`),K=v(`<!> <!>`,1),q=v(`<!> <!> <!>`,1),J=p(B,U),Y=[`Connected`,`NotConnected`,`Wide`],X={name:`Connected`,...J.Connected,tags:[`svelte-csf-v5`]},Z={name:`Not connected`,...J.NotConnected,tags:[`svelte-csf-v5`]},Q={name:`Wide`,...J.Wide,tags:[`svelte-csf-v5`]}})))()}$();export{X as Connected,Z as NotConnected,Q as Wide,Y as __namedExportsOrder,U as default};