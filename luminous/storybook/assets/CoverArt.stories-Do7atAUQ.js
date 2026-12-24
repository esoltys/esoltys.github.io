import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{E,Fn as e,Gt as _,Ht as y,J as a,Kt as o,On as s,Qt as c,Rn as l,Sn as u,Ut as d,Yt as f,cn as p,jt as m,kn as h,kt as g,x}from"./chunk-VAS652SN-U4Ajizl6.js";import{t}from"./legacy-CnYzTdq3.js";import{i,n as b,r,t as S}from"./create-runtime-stories-BfdWdcGU.js";import{n as C,t as w}from"./CoverArt-Box50Qau.js";function T(n,e){h(e,!1),E();var _=j(),y=o(_);k(y,{name:`Large logo fills the frame`,args:{logo:`large`},parameters:{__svelteCsf:{rawCode:`<div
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
</div>`}}});var a=f(y,2);k(a,{name:`Small logo in the corner`,args:{logo:`small`},parameters:{__svelteCsf:{rawCode:`<div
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
</div>`}}});var c=f(a,2);k(c,{name:`Transparent logo in the corner`,args:{logo:`transparent`},parameters:{__svelteCsf:{rawCode:`<div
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
</div>`}}});var l=f(c,2);k(l,{name:`Too small, bokeh alone`,args:{logo:`tiny`},parameters:{__svelteCsf:{rawCode:`<div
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
</div>`}}});var u=f(l,2);k(u,{name:`Fullscreen: smallest logo still shown`,args:{logo:`min`,frame:700},parameters:{__svelteCsf:{rawCode:`<div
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
</div>`}}});var d=f(u,2);k(d,{name:`Fullscreen: just below the minimum`,args:{logo:`below`,frame:700},parameters:{__svelteCsf:{rawCode:`<div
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
</div>`}}});var p=f(d,2);k(p,{name:`Fullscreen: small logo is dropped`,args:{logo:`small`,frame:700},parameters:{__svelteCsf:{rawCode:`<div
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
</div>`}}}),g(n,_),s()}var v,D,O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=n((()=>{d(),y(),t(),r(),C(),x(),b(),v=(n,E=e)=>{var y=A(),o=_(y);{let n=u(()=>D(E().logo));w(o,{songId:void 0,get artManual(){return c(n)},seed:`uuid-station-1`,sizeClass:`w-full h-full`,fullResolution:!0,contain:!0})}l(y),p(()=>a(y,`width: ${E().frame??``}px; height: ${E().frame??``}px;`)),g(n,y)},D=n=>new URL(`brand/station-logo-${n}.svg`,document.baseURI).href,O={title:`Primitives/CoverArt/Immersive radio logo`,component:w,render:v,args:{logo:`large`,frame:380}},{Story:k}=i(O),A=m(`<div class="relative overflow-hidden border border-brand-border/40"><!></div>`),j=m(`<!> <!> <!> <!> <!> <!> <!>`,1),M=S(T,O),N=[`LargeLogoFillsTheFrame`,`SmallLogoInTheCorner`,`TransparentLogoInTheCorner`,`TooSmallBokehAlone`,`FullscreenSmallestLogoStillShown`,`FullscreenJustBelowTheMinimum`,`FullscreenSmallLogoIsDropped`],P={name:`Large logo fills the frame`,...M.LargeLogoFillsTheFrame,tags:[`svelte-csf-v5`]},F={name:`Small logo in the corner`,...M.SmallLogoInTheCorner,tags:[`svelte-csf-v5`]},I={name:`Transparent logo in the corner`,...M.TransparentLogoInTheCorner,tags:[`svelte-csf-v5`]},L={name:`Too small, bokeh alone`,...M.TooSmallBokehAlone,tags:[`svelte-csf-v5`]},R={name:`Fullscreen: smallest logo still shown`,...M.FullscreenSmallestLogoStillShown,tags:[`svelte-csf-v5`]},z={name:`Fullscreen: just below the minimum`,...M.FullscreenJustBelowTheMinimum,tags:[`svelte-csf-v5`]},B={name:`Fullscreen: small logo is dropped`,...M.FullscreenSmallLogoIsDropped,tags:[`svelte-csf-v5`]}})))()}V();export{z as FullscreenJustBelowTheMinimum,B as FullscreenSmallLogoIsDropped,R as FullscreenSmallestLogoStillShown,P as LargeLogoFillsTheFrame,F as SmallLogoInTheCorner,L as TooSmallBokehAlone,I as TransparentLogoInTheCorner,N as __namedExportsOrder,O as default};