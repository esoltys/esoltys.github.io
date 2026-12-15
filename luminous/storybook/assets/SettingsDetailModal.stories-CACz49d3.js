import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{C as r,Dn as i,Dt as a,E as o,Gt as s,Ht as c,Rt as l,T as u,Tt as d,Vt as f,Wt as p,_n as m,rn as h,vn as g,vt as _,wn as v,x as y,xt as b,zt as x}from"./chunk-VAS652SN-DL0BEPd1.js";import{t as S}from"./legacy-H_NkPpg_.js";import{i as C,n as w,r as T,t as E}from"./create-runtime-stories-B-w-HvU8.js";import{n as D,t as O}from"./MusicNotesIcon-kW8jLM2N.js";import{n as k,t as A}from"./Modal-CTYIHYwb.js";import{n as j,t as M}from"./SettingsStatusLine-CFrMtUmF.js";function N(e,t){g(t,!0);let n=r(t,`size`,3,`lg`);A(e,{get onClose(){return t.onClose},get size(){return n()},get title(){return t.title},get titleBadge(){return t.badge},get subtitle(){return t.status.text},get headerActions(){return t.headerActions},icon:e=>{var n=P(),r=f(n);_(r,()=>t.icon),i(n),d(e,n)},children:(e,n)=>{var r=F(),a=f(r);_(a,()=>t.children),i(r),d(e,r)},$$slots:{icon:!0,default:!0}}),m()}var P,F;function I(){return(I=e((()=>{x(),l(),y(),k(),P=a(`<div class="w-8 h-8 shrink-0 rounded-lg bg-brand-sidebar flex items-center justify-center overflow-hidden"><!></div>`),F=a(`<div class="p-6 flex flex-col gap-5 overflow-y-auto min-h-0 flex-1"><!></div>`)})))()}function L(e,t){var n=R(),r=f(n),a=p(r,!0),o=s(r,2);_(o,()=>t.children),i(n),h(()=>b(a,t.title)),d(e,n)}var R;function z(){return(z=e((()=>{x(),l(),y(),R=a(`<section class="flex flex-col gap-3 not-first:border-t not-first:border-brand-border/40 not-first:pt-5"><h3 class="label-heading text-brand-text-secondary"> </h3> <!></section>`)})))()}function B(e,t){g(t,!1),o();var n=q(),r=c(n);W(r,{name:`Connected`,parameters:{__svelteCsf:{rawCode:`<SettingsDetailModal {...args}>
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
</SettingsDetailModal>`}}});var i=s(r,2);W(i,{name:`Not connected`,args:{status:{kind:`off`,text:`Not connected`}},parameters:{__svelteCsf:{rawCode:`<SettingsDetailModal {...args}>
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
</SettingsDetailModal>`}}});var a=s(i,2);W(a,{name:`Wide`,args:{size:`xl`},parameters:{__svelteCsf:{rawCode:`<SettingsDetailModal {...args}>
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
</SettingsDetailModal>`}}}),d(e,n),m()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),x(),l(),S(),T(),D(),I(),z(),j(),y(),w(),t(),{fn:V}=__STORYBOOK_MODULE_TEST__,H=(e,t=v)=>{N(e,u(t,{icon:e=>{O(e,{class:`w-4 h-4 text-brand-text-primary`,"aria-hidden":`true`})},children:(e,n)=>{var r=K(),i=c(r);L(i,{title:`Account`,children:(e,n)=>{M(e,{get status(){return t().status}})},$$slots:{default:!0}}),L(s(i,2),{title:`Scrobbling`,children:(e,t)=>{var n=G();d(e,n)},$$slots:{default:!0}}),d(e,r)},$$slots:{icon:!0,default:!0}}))},U={title:`Primitives/SettingsDetailModal`,component:N,render:H,parameters:{layout:`fullscreen`,docs:{story:{inline:!1,height:`480px`},description:{component:``}}},args:{title:`ListenBrainz`,status:{kind:`ok`,text:`Connected as eric`},onClose:V()}},{Story:W}=C(U),G=a(`<p class="text-sm text-brand-text-secondary">Plays are sent once you have listened to half a song.</p>`),K=a(`<!> <!>`,1),q=a(`<!> <!> <!>`,1),J=E(B,U),Y=[`Connected`,`NotConnected`,`Wide`],X={name:`Connected`,...J.Connected,tags:[`svelte-csf-v5`]},Z={name:`Not connected`,...J.NotConnected,tags:[`svelte-csf-v5`]},Q={name:`Wide`,...J.Wide,tags:[`svelte-csf-v5`]}})))()}$();export{X as Connected,Z as NotConnected,Q as Wide,Y as __namedExportsOrder,U as default};