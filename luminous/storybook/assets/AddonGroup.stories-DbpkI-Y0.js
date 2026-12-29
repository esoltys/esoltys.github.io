import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M,O,S,_,j,k}from"./iframe-D59RtSw7.js";import{E,Fn as c,Gt as l,Ht as u,Kt as d,On as f,Qt as p,Sn as m,T,Ut as g,Yt as h,jt as v,kn as y,kt as b,st as D,x,zn as C}from"./chunk-VAS652SN-DI-QKEZF.js";import{t}from"./legacy-BrGc_m2k.js";import{i,n,r,t as s}from"./create-runtime-stories-Cnw4v0S0.js";import{n as o,t as A}from"./AddonGroup-B5Xbqtcf.js";import{i as a,n as w,r as N,t as P}from"./AddonRowCard-Dlrj3KXz.js";function F(e){return()=>{let M=R.items.map(e=>[e.id,O.statuses[e.id]]);for(let M of R.items)O.statuses[M.id]={state:e};return()=>{for(let[e,S]of M)S?O.statuses[e]=S:delete O.statuses[e]}}}function I(e,M){y(M,!1),E();var O=U(),S=d(O);{let e=m(()=>F(`unowned`));B(S,{name:`Not owned`,args:{state:`unowned`},get beforeEach(){return p(e)},parameters:{__svelteCsf:{rawCode:`<div class="w-[42rem] max-w-full">
  <AddonGroup {...args}>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      {#each bundle.items as item (item.id)}
        <AddonRowCard
          id={item.id}
          name={item.name}
          description={i18n.t(item.descriptionKey)}
          art={item.art}
        />
      {/each}
    </div>

    {#snippet footer()}
      <AddonActionButton addonId={bundle.items[0]?.id ?? ""} state={args.state} />
    {/snippet}
  </AddonGroup>
</div>`}}})}var _=h(S,2);{let e=m(()=>F(`downloading`));B(_,{name:`Downloading`,args:{state:`downloading`},get beforeEach(){return p(e)},parameters:{__svelteCsf:{rawCode:`<div class="w-[42rem] max-w-full">
  <AddonGroup {...args}>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      {#each bundle.items as item (item.id)}
        <AddonRowCard
          id={item.id}
          name={item.name}
          description={i18n.t(item.descriptionKey)}
          art={item.art}
        />
      {/each}
    </div>

    {#snippet footer()}
      <AddonActionButton addonId={bundle.items[0]?.id ?? ""} state={args.state} />
    {/snippet}
  </AddonGroup>
</div>`}}})}var j=h(_,2);{let e=m(()=>F(`owned`));B(j,{name:`Owned`,args:{state:`owned`},get beforeEach(){return p(e)},parameters:{__svelteCsf:{rawCode:`<div class="w-[42rem] max-w-full">
  <AddonGroup {...args}>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      {#each bundle.items as item (item.id)}
        <AddonRowCard
          id={item.id}
          name={item.name}
          description={i18n.t(item.descriptionKey)}
          art={item.art}
        />
      {/each}
    </div>

    {#snippet footer()}
      <AddonActionButton addonId={bundle.items[0]?.id ?? ""} state={args.state} />
    {/snippet}
  </AddonGroup>
</div>`}}})}b(e,O),f()}var L,R,z,B,V,H,U,W,G,K,q,J;function Y(){return(Y=e((()=>{g(),u(),t(),r(),o(),w(),a(),S(),k(),M(),x(),n(),L=(e,M=c)=>{var O=H(),S=l(O);A(S,T(M,{footer:e=>{{let O=m(()=>R.items[0]?.id??``);N(e,{get addonId(){return p(O)},get state(){return M().state}})}},children:(e,M)=>{var O=V();D(O,5,()=>R.items,e=>e.id,(e,M)=>{{let O=m(()=>j.t(p(M).descriptionKey));P(e,{get id(){return p(M).id},get name(){return p(M).name},get description(){return p(O)},get art(){return p(M).art}})}}),C(O),b(e,O)},$$slots:{footer:!0,default:!0}})),C(O),b(e,O)},R=_[0],z={title:`Cards/AddonGroup`,component:A,render:L,args:{id:R.id,title:j.t(R.nameKey),description:j.t(R.descriptionKey),state:`owned`},parameters:{docs:{story:{inline:!1,height:`360px`}}}},{Story:B}=i(z),V=v(`<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5"></div>`),H=v(`<div class="w-[42rem] max-w-full"><!></div>`),U=v(`<!> <!> <!>`,1),W=s(I,z),G=[`NotOwned`,`Downloading`,`Owned`],K={name:`Not owned`,...W.NotOwned,tags:[`svelte-csf-v5`]},q={name:`Downloading`,...W.Downloading,tags:[`svelte-csf-v5`]},J={name:`Owned`,...W.Owned,tags:[`svelte-csf-v5`]}})))()}Y();export{q as Downloading,K as NotOwned,J as Owned,G as __namedExportsOrder,z as default};