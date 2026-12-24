import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{E,Gt as e,Ht as g,Kt as m,On as a,Rn as o,Ut as b,Yt as c,jt as l,kn as u,kt as d,x}from"./chunk-VAS652SN-U4Ajizl6.js";import{t}from"./legacy-CnYzTdq3.js";import{i,n as h,r,t as _}from"./create-runtime-stories-BfdWdcGU.js";import{X as v,Y as y}from"./navigation.svelte-B9eqzPXY.js";import{s,t as f}from"./storyData-DGO_gZKs.js";import{n as S,t as C}from"./PlayerBar-6bant0DS.js";function w(n,E={}){let{currentSong:e,positionNanosec:g,volume:m,shuffleMode:a,repeatMode:o}=v,b={currentSong:e,state:v.state,positionNanosec:g,volume:m,shuffleMode:a,repeatMode:o};return v.currentSong=n===`stopped`?void 0:s,v.state=n,v.positionNanosec=n===`stopped`?0:58e9,v.volume=.8,v.shuffleMode=E.shuffle?`all`:`off`,v.repeatMode=E.repeat?`playlist`:`off`,()=>{Object.assign(v,b)}}function T(n,e){u(e,!1),E();var g=N(),o=m(g);A(o,{name:`Playing`,beforeEach:()=>w(`playing`),globals:{viewport:{value:`wide`,isRotated:!1}},parameters:{docs:{description:{story:`The bar's layout follows the window width (src/lib/constants.ts): from
1100px it shows the live spectrum, below 768px it drops Shuffle and Repeat,
and below 640px it goes compact. Below 160px tall the window shows only
the bar. Each size story pins the preview to one of those tiers; the
viewport toolbar switches between them on any story.`}},__svelteCsf:{rawCode:`<div class="relative h-screen">
  <div class="absolute inset-x-4 bottom-4">
    <PlayerBar />
  </div>
</div>`}}});var b=c(o,2);A(b,{name:`Paused`,beforeEach:()=>w(`paused`),globals:{viewport:{value:`wide`,isRotated:!1}},parameters:{__svelteCsf:{rawCode:`<div class="relative h-screen">
  <div class="absolute inset-x-4 bottom-4">
    <PlayerBar />
  </div>
</div>`}}});var l=c(b,2);A(l,{name:`Playing, reduced motion`,beforeEach:()=>w(`playing`),globals:{viewport:{value:`wide`,isRotated:!1},reducedMotion:`reduce`},parameters:{docs:{description:{story:`No fly-in, collapse fade or glow crossfade: the bar and its glow are simply there.`}},__svelteCsf:{rawCode:`<div class="relative h-screen">
  <div class="absolute inset-x-4 bottom-4">
    <PlayerBar />
  </div>
</div>`}}});var x=c(l,2);A(x,{name:`Shuffle and repeat on`,beforeEach:()=>w(`playing`,{shuffle:!0,repeat:!0}),globals:{viewport:{value:`wide`,isRotated:!1}},parameters:{__svelteCsf:{rawCode:`<div class="relative h-screen">
  <div class="absolute inset-x-4 bottom-4">
    <PlayerBar />
  </div>
</div>`}}});var t=c(x,2);A(t,{name:`Nothing playing`,beforeEach:()=>w(`stopped`),globals:{viewport:{value:`wide`,isRotated:!1}},parameters:{__svelteCsf:{rawCode:`<div class="relative h-screen">
  <div class="absolute inset-x-4 bottom-4">
    <PlayerBar />
  </div>
</div>`}}});var i=c(t,2);A(i,{name:`Medium window`,beforeEach:()=>w(`playing`,{shuffle:!0,repeat:!0}),globals:{viewport:{value:`medium`,isRotated:!1}},parameters:{__svelteCsf:{rawCode:`<div class="relative h-screen">
  <div class="absolute inset-x-4 bottom-4">
    <PlayerBar />
  </div>
</div>`}}});var h=c(i,2);A(h,{name:`Narrow window`,beforeEach:()=>w(`playing`),globals:{viewport:{value:`narrow`,isRotated:!1}},parameters:{__svelteCsf:{rawCode:`<div class="relative h-screen">
  <div class="absolute inset-x-4 bottom-4">
    <PlayerBar />
  </div>
</div>`}}});var r=c(h,2);A(r,{name:`Short window`,get template(){return D},beforeEach:()=>w(`playing`,{shuffle:!0,repeat:!0}),globals:{viewport:{value:`short`,isRotated:!1}},parameters:{__svelteCsf:{rawCode:`<div class="flex h-screen w-full flex-col">
  <PlayerBar />
</div>`}}}),d(n,g),a()}var p,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=n((()=>{b(),g(),t(),r(),S(),y(),f(),x(),h(),p=n=>{var E=j(),g=e(E),m=e(g);C(m,{}),o(g),o(E),d(n,E)},D=n=>{var E=M(),g=e(E);C(g,{}),o(E),d(n,E)},O=Array.from({length:200},(n,E)=>{let e=E/199,g=Math.min(1,e*6)*Math.min(1,(1-e)*4);return Math.round(255*(.25+.7*g*(.6+.4*Math.abs(Math.sin(E*.9)))))}),k={title:`Navigation/PlayerBar`,component:C,render:p,parameters:{layout:`fullscreen`,ipc:{get_waveform_data:O},docs:{story:{inline:!1,height:`200px`}}}},{Story:A}=i(k),j=l(`<div class="relative h-screen"><div class="absolute inset-x-4 bottom-4"><!></div></div>`),M=l(`<div class="flex h-screen w-full flex-col"><!></div>`),N=l(`<!> <!> <!> <!> <!> <!> <!> <!>`,1),P=_(T,k),F=[`Playing`,`Paused`,`PlayingReducedMotion`,`ShuffleAndRepeatOn`,`NothingPlaying`,`MediumWindow`,`NarrowWindow`,`ShortWindow`],I={name:`Playing`,...P.Playing,tags:[`svelte-csf-v5`]},L={name:`Paused`,...P.Paused,tags:[`svelte-csf-v5`]},R={name:`Playing, reduced motion`,...P.PlayingReducedMotion,tags:[`svelte-csf-v5`]},z={name:`Shuffle and repeat on`,...P.ShuffleAndRepeatOn,tags:[`svelte-csf-v5`]},B={name:`Nothing playing`,...P.NothingPlaying,tags:[`svelte-csf-v5`]},V={name:`Medium window`,...P.MediumWindow,tags:[`svelte-csf-v5`]},H={name:`Narrow window`,...P.NarrowWindow,tags:[`svelte-csf-v5`]},U={name:`Short window`,...P.ShortWindow,tags:[`svelte-csf-v5`]}})))()}W();export{V as MediumWindow,H as NarrowWindow,B as NothingPlaying,L as Paused,I as Playing,R as PlayingReducedMotion,U as ShortWindow,z as ShuffleAndRepeatOn,F as __namedExportsOrder,k as default};