import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as t,Dt as n,E as r,Gt as i,Ht as a,Rt as o,Tt as s,Vt as c,_n as l,vn as u,x as d,zt as f}from"./chunk-VAS652SN-B0tPWUwQ.js";import{t as p}from"./legacy-H2ZE6CHP.js";import{i as m,n as h,r as g,t as _}from"./create-runtime-stories-B1QdlfdD.js";import{F as v,I as y}from"./navigation.svelte-DANzyUCo.js";import{s as b,t as x}from"./storyData-BBawItPr.js";import{n as S,t as C}from"./PlayerBar-C7z-Hi4w.js";function w(e,t={}){let{currentSong:n,positionNanosec:r,volume:i,shuffleMode:a,repeatMode:o}=y,s={currentSong:n,state:y.state,positionNanosec:r,volume:i,shuffleMode:a,repeatMode:o};return y.currentSong=e===`stopped`?void 0:b,y.state=e,y.positionNanosec=e===`stopped`?0:58e9,y.volume=.8,y.shuffleMode=t.shuffle?`all`:`off`,y.repeatMode=t.repeat?`playlist`:`off`,()=>{Object.assign(y,s)}}function T(e,t){u(t,!1),r();var n=N(),o=a(n);A(o,{name:`Playing`,beforeEach:()=>w(`playing`),globals:{viewport:{value:`wide`,isRotated:!1}},parameters:{docs:{description:{story:`The bar's layout follows the window width (src/lib/constants.ts): from
1100px it shows the live spectrum, below 768px it drops Shuffle and Repeat,
and below 640px it goes compact. Below 160px tall the window shows only
the bar. Each size story pins the preview to one of those tiers; the
viewport toolbar switches between them on any story.`}},__svelteCsf:{rawCode:`<div class="relative h-screen">
  <div class="absolute inset-x-4 bottom-4">
    <PlayerBar />
  </div>
</div>`}}});var c=i(o,2);A(c,{name:`Paused`,beforeEach:()=>w(`paused`),globals:{viewport:{value:`wide`,isRotated:!1}},parameters:{__svelteCsf:{rawCode:`<div class="relative h-screen">
  <div class="absolute inset-x-4 bottom-4">
    <PlayerBar />
  </div>
</div>`}}});var d=i(c,2);A(d,{name:`Playing, reduced motion`,beforeEach:()=>w(`playing`),globals:{viewport:{value:`wide`,isRotated:!1},reducedMotion:`reduce`},parameters:{docs:{description:{story:`No fly-in, collapse fade or glow crossfade: the bar and its glow are simply there.`}},__svelteCsf:{rawCode:`<div class="relative h-screen">
  <div class="absolute inset-x-4 bottom-4">
    <PlayerBar />
  </div>
</div>`}}});var f=i(d,2);A(f,{name:`Shuffle and repeat on`,beforeEach:()=>w(`playing`,{shuffle:!0,repeat:!0}),globals:{viewport:{value:`wide`,isRotated:!1}},parameters:{__svelteCsf:{rawCode:`<div class="relative h-screen">
  <div class="absolute inset-x-4 bottom-4">
    <PlayerBar />
  </div>
</div>`}}});var p=i(f,2);A(p,{name:`Nothing playing`,beforeEach:()=>w(`stopped`),globals:{viewport:{value:`wide`,isRotated:!1}},parameters:{__svelteCsf:{rawCode:`<div class="relative h-screen">
  <div class="absolute inset-x-4 bottom-4">
    <PlayerBar />
  </div>
</div>`}}});var m=i(p,2);A(m,{name:`Medium window`,beforeEach:()=>w(`playing`,{shuffle:!0,repeat:!0}),globals:{viewport:{value:`medium`,isRotated:!1}},parameters:{__svelteCsf:{rawCode:`<div class="relative h-screen">
  <div class="absolute inset-x-4 bottom-4">
    <PlayerBar />
  </div>
</div>`}}});var h=i(m,2);A(h,{name:`Narrow window`,beforeEach:()=>w(`playing`),globals:{viewport:{value:`narrow`,isRotated:!1}},parameters:{__svelteCsf:{rawCode:`<div class="relative h-screen">
  <div class="absolute inset-x-4 bottom-4">
    <PlayerBar />
  </div>
</div>`}}});var g=i(h,2);A(g,{name:`Short window`,get template(){return D},beforeEach:()=>w(`playing`,{shuffle:!0,repeat:!0}),globals:{viewport:{value:`short`,isRotated:!1}},parameters:{__svelteCsf:{rawCode:`<div class="flex h-screen w-full flex-col">
  <PlayerBar />
</div>`}}}),s(e,n),l()}var E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{f(),o(),p(),g(),S(),v(),x(),d(),h(),E=e=>{var n=j(),r=c(n),i=c(r);C(i,{}),t(r),t(n),s(e,n)},D=e=>{var n=M(),r=c(n);C(r,{}),t(n),s(e,n)},O=Array.from({length:200},(e,t)=>{let n=t/199,r=Math.min(1,n*6)*Math.min(1,(1-n)*4);return Math.round(255*(.25+.7*r*(.6+.4*Math.abs(Math.sin(t*.9)))))}),k={title:`Navigation/PlayerBar`,component:C,render:E,parameters:{layout:`fullscreen`,ipc:{get_waveform_data:O},docs:{story:{inline:!1,height:`200px`}}}},{Story:A}=m(k),j=n(`<div class="relative h-screen"><div class="absolute inset-x-4 bottom-4"><!></div></div>`),M=n(`<div class="flex h-screen w-full flex-col"><!></div>`),N=n(`<!> <!> <!> <!> <!> <!> <!> <!>`,1),P=_(T,k),F=[`Playing`,`Paused`,`PlayingReducedMotion`,`ShuffleAndRepeatOn`,`NothingPlaying`,`MediumWindow`,`NarrowWindow`,`ShortWindow`],I={name:`Playing`,...P.Playing,tags:[`svelte-csf-v5`]},L={name:`Paused`,...P.Paused,tags:[`svelte-csf-v5`]},R={name:`Playing, reduced motion`,...P.PlayingReducedMotion,tags:[`svelte-csf-v5`]},z={name:`Shuffle and repeat on`,...P.ShuffleAndRepeatOn,tags:[`svelte-csf-v5`]},B={name:`Nothing playing`,...P.NothingPlaying,tags:[`svelte-csf-v5`]},V={name:`Medium window`,...P.MediumWindow,tags:[`svelte-csf-v5`]},H={name:`Narrow window`,...P.NarrowWindow,tags:[`svelte-csf-v5`]},U={name:`Short window`,...P.ShortWindow,tags:[`svelte-csf-v5`]}})))()}W();export{V as MediumWindow,H as NarrowWindow,B as NothingPlaying,L as Paused,I as Playing,R as PlayingReducedMotion,U as ShortWindow,z as ShuffleAndRepeatOn,F as __namedExportsOrder,k as default};