import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{E,Fn as e,Gt as g,Ht as y,J as a,Kt as o,On as s,Qt as c,Sn as l,Ut as u,Yt as d,cn as f,jt as p,kn as m,kt as h,x,zn as _}from"./chunk-VAS652SN-DI-QKEZF.js";import{t}from"./legacy-BrGc_m2k.js";import{i,n as b,r,t as S}from"./create-runtime-stories-Cnw4v0S0.js";import{n as C,t as w}from"./CoverArt-yjXhRnDw.js";function T(n,e){m(e,!1),E();var g=j(),y=o(g);k(y,{name:`Large logo fills the frame`,args:{logo:`large`},parameters:{__svelteCsf:{rawCode:`<div
  class="relative overflow-hidden border border-brand-border/40"
  style="width: {args.frame}px; height: {args.frame}px;"
>
  <CoverArt
    songId={undefined}
    artManual={logo(args.logo)}
    seed="uuid-station-1"
    sizeClass="w-full h-full"
    fullResolution
    contain
  />
</div>`}}});var a=d(y,2);k(a,{name:`Small logo in the corner`,args:{logo:`small`},parameters:{__svelteCsf:{rawCode:`<div
  class="relative overflow-hidden border border-brand-border/40"
  style="width: {args.frame}px; height: {args.frame}px;"
>
  <CoverArt
    songId={undefined}
    artManual={logo(args.logo)}
    seed="uuid-station-1"
    sizeClass="w-full h-full"
    fullResolution
    contain
  />
</div>`}}});var c=d(a,2);k(c,{name:`Transparent logo in the corner`,args:{logo:`transparent`},parameters:{__svelteCsf:{rawCode:`<div
  class="relative overflow-hidden border border-brand-border/40"
  style="width: {args.frame}px; height: {args.frame}px;"
>
  <CoverArt
    songId={undefined}
    artManual={logo(args.logo)}
    seed="uuid-station-1"
    sizeClass="w-full h-full"
    fullResolution
    contain
  />
</div>`}}});var l=d(c,2);k(l,{name:`Logo too small, bokeh alone`,args:{logo:`tiny`},parameters:{__svelteCsf:{rawCode:`<div
  class="relative overflow-hidden border border-brand-border/40"
  style="width: {args.frame}px; height: {args.frame}px;"
>
  <CoverArt
    songId={undefined}
    artManual={logo(args.logo)}
    seed="uuid-station-1"
    sizeClass="w-full h-full"
    fullResolution
    contain
  />
</div>`}}});var u=d(l,2);k(u,{name:`Fullscreen: smallest logo still shown`,args:{logo:`min`,frame:700},parameters:{__svelteCsf:{rawCode:`<div
  class="relative overflow-hidden border border-brand-border/40"
  style="width: {args.frame}px; height: {args.frame}px;"
>
  <CoverArt
    songId={undefined}
    artManual={logo(args.logo)}
    seed="uuid-station-1"
    sizeClass="w-full h-full"
    fullResolution
    contain
  />
</div>`}}});var f=d(u,2);k(f,{name:`Fullscreen: just below the minimum`,args:{logo:`below`,frame:700},parameters:{__svelteCsf:{rawCode:`<div
  class="relative overflow-hidden border border-brand-border/40"
  style="width: {args.frame}px; height: {args.frame}px;"
>
  <CoverArt
    songId={undefined}
    artManual={logo(args.logo)}
    seed="uuid-station-1"
    sizeClass="w-full h-full"
    fullResolution
    contain
  />
</div>`}}});var p=d(f,2);k(p,{name:`Fullscreen: small logo is dropped`,args:{logo:`small`,frame:700},parameters:{__svelteCsf:{rawCode:`<div
  class="relative overflow-hidden border border-brand-border/40"
  style="width: {args.frame}px; height: {args.frame}px;"
>
  <CoverArt
    songId={undefined}
    artManual={logo(args.logo)}
    seed="uuid-station-1"
    sizeClass="w-full h-full"
    fullResolution
    contain
  />
</div>`}}}),h(n,g),s()}var v,D,O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=n((()=>{u(),y(),t(),r(),C(),x(),b(),v=(n,E=e)=>{var y=A(),o=g(y);{let n=l(()=>D(E().logo));w(o,{songId:void 0,get artManual(){return c(n)},seed:`uuid-station-1`,sizeClass:`w-full h-full`,fullResolution:!0,contain:!0})}_(y),f(()=>a(y,`width: ${E().frame??``}px; height: ${E().frame??``}px;`)),h(n,y)},D=n=>new URL(`brand/station-logo-${n}.svg`,document.baseURI).href,O={title:`Artwork/CoverArt`,component:w,render:v,args:{logo:`large`,frame:380}},{Story:k}=i(O),A=p(`<div class="relative overflow-hidden border border-brand-border/40"><!></div>`),j=p(`<!> <!> <!> <!> <!> <!> <!>`,1),M=S(T,O),N=[`LargeLogoFillsTheFrame`,`SmallLogoInTheCorner`,`TransparentLogoInTheCorner`,`LogoTooSmallBokehAlone`,`FullscreenSmallestLogoStillShown`,`FullscreenJustBelowTheMinimum`,`FullscreenSmallLogoIsDropped`],P={name:`Large logo fills the frame`,...M.LargeLogoFillsTheFrame,tags:[`svelte-csf-v5`]},F={name:`Small logo in the corner`,...M.SmallLogoInTheCorner,tags:[`svelte-csf-v5`]},I={name:`Transparent logo in the corner`,...M.TransparentLogoInTheCorner,tags:[`svelte-csf-v5`]},L={name:`Logo too small, bokeh alone`,...M.LogoTooSmallBokehAlone,tags:[`svelte-csf-v5`]},R={name:`Fullscreen: smallest logo still shown`,...M.FullscreenSmallestLogoStillShown,tags:[`svelte-csf-v5`]},z={name:`Fullscreen: just below the minimum`,...M.FullscreenJustBelowTheMinimum,tags:[`svelte-csf-v5`]},B={name:`Fullscreen: small logo is dropped`,...M.FullscreenSmallLogoIsDropped,tags:[`svelte-csf-v5`]}})))()}V();export{z as FullscreenJustBelowTheMinimum,B as FullscreenSmallLogoIsDropped,R as FullscreenSmallestLogoStillShown,P as LargeLogoFillsTheFrame,L as LogoTooSmallBokehAlone,F as SmallLogoInTheCorner,I as TransparentLogoInTheCorner,N as __namedExportsOrder,O as default};