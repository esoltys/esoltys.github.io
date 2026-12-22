import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Bt as t,Dn as n,Dt as r,E as i,En as a,In as o,Ut as s,Vt as c,Wt as l,kt as u,qt as d,x as f}from"./chunk-VAS652SN-CLOVDBUS.js";import{t as p}from"./legacy-H6ZjQ9F2.js";import{i as m,n as h,r as g,t as _}from"./create-runtime-stories-DG3WoCxe.js";import{X as v,Z as y}from"./navigation.svelte-CKbu4Bb-.js";import{s as b,t as x}from"./storyData-5vG60f9i.js";import{n as S,t as C}from"./PlayerBar-DCdQwHiz.js";function w(e,t={}){let{currentSong:n,positionNanosec:r,volume:i,shuffleMode:a,repeatMode:o}=y,s={currentSong:n,state:y.state,positionNanosec:r,volume:i,shuffleMode:a,repeatMode:o};return y.currentSong=e===`stopped`?void 0:b,y.state=e,y.positionNanosec=e===`stopped`?0:58e9,y.volume=.8,y.shuffleMode=t.shuffle?`all`:`off`,y.repeatMode=t.repeat?`playlist`:`off`,()=>{Object.assign(y,s)}}function T(e,t){n(t,!1),i();var o=N(),s=l(o);A(s,{name:`Playing`,beforeEach:()=>w(`playing`),globals:{viewport:{value:`wide`,isRotated:!1}},parameters:{docs:{description:{story:`The bar's layout follows the window width (src/lib/constants.ts): from
1100px it shows the live spectrum, below 768px it drops Shuffle and Repeat,
and below 640px it goes compact. Below 160px tall the window shows only
the bar. Each size story pins the preview to one of those tiers; the
viewport toolbar switches between them on any story.`}},__svelteCsf:{rawCode:`<div class="relative h-screen">
  <div class="absolute inset-x-4 bottom-4">
    <PlayerBar />
  </div>
</div>`}}});var c=d(s,2);A(c,{name:`Paused`,beforeEach:()=>w(`paused`),globals:{viewport:{value:`wide`,isRotated:!1}},parameters:{__svelteCsf:{rawCode:`<div class="relative h-screen">
  <div class="absolute inset-x-4 bottom-4">
    <PlayerBar />
  </div>
</div>`}}});var u=d(c,2);A(u,{name:`Playing, reduced motion`,beforeEach:()=>w(`playing`),globals:{viewport:{value:`wide`,isRotated:!1},reducedMotion:`reduce`},parameters:{docs:{description:{story:`No fly-in, collapse fade or glow crossfade: the bar and its glow are simply there.`}},__svelteCsf:{rawCode:`<div class="relative h-screen">
  <div class="absolute inset-x-4 bottom-4">
    <PlayerBar />
  </div>
</div>`}}});var f=d(u,2);A(f,{name:`Shuffle and repeat on`,beforeEach:()=>w(`playing`,{shuffle:!0,repeat:!0}),globals:{viewport:{value:`wide`,isRotated:!1}},parameters:{__svelteCsf:{rawCode:`<div class="relative h-screen">
  <div class="absolute inset-x-4 bottom-4">
    <PlayerBar />
  </div>
</div>`}}});var p=d(f,2);A(p,{name:`Nothing playing`,beforeEach:()=>w(`stopped`),globals:{viewport:{value:`wide`,isRotated:!1}},parameters:{__svelteCsf:{rawCode:`<div class="relative h-screen">
  <div class="absolute inset-x-4 bottom-4">
    <PlayerBar />
  </div>
</div>`}}});var m=d(p,2);A(m,{name:`Medium window`,beforeEach:()=>w(`playing`,{shuffle:!0,repeat:!0}),globals:{viewport:{value:`medium`,isRotated:!1}},parameters:{__svelteCsf:{rawCode:`<div class="relative h-screen">
  <div class="absolute inset-x-4 bottom-4">
    <PlayerBar />
  </div>
</div>`}}});var h=d(m,2);A(h,{name:`Narrow window`,beforeEach:()=>w(`playing`),globals:{viewport:{value:`narrow`,isRotated:!1}},parameters:{__svelteCsf:{rawCode:`<div class="relative h-screen">
  <div class="absolute inset-x-4 bottom-4">
    <PlayerBar />
  </div>
</div>`}}});var g=d(h,2);A(g,{name:`Short window`,get template(){return D},beforeEach:()=>w(`playing`,{shuffle:!0,repeat:!0}),globals:{viewport:{value:`short`,isRotated:!1}},parameters:{__svelteCsf:{rawCode:`<div class="flex h-screen w-full flex-col">
  <PlayerBar />
</div>`}}}),r(e,o),a()}var E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{c(),t(),p(),g(),S(),v(),x(),f(),h(),E=e=>{var t=j(),n=s(t),i=s(n);C(i,{}),o(n),o(t),r(e,t)},D=e=>{var t=M(),n=s(t);C(n,{}),o(t),r(e,t)},O=Array.from({length:200},(e,t)=>{let n=t/199,r=Math.min(1,n*6)*Math.min(1,(1-n)*4);return Math.round(255*(.25+.7*r*(.6+.4*Math.abs(Math.sin(t*.9)))))}),k={title:`Navigation/PlayerBar`,component:C,render:E,parameters:{layout:`fullscreen`,ipc:{get_waveform_data:O},docs:{story:{inline:!1,height:`200px`}}}},{Story:A}=m(k),j=u(`<div class="relative h-screen"><div class="absolute inset-x-4 bottom-4"><!></div></div>`),M=u(`<div class="flex h-screen w-full flex-col"><!></div>`),N=u(`<!> <!> <!> <!> <!> <!> <!> <!>`,1),P=_(T,k),F=[`Playing`,`Paused`,`PlayingReducedMotion`,`ShuffleAndRepeatOn`,`NothingPlaying`,`MediumWindow`,`NarrowWindow`,`ShortWindow`],I={name:`Playing`,...P.Playing,tags:[`svelte-csf-v5`]},L={name:`Paused`,...P.Paused,tags:[`svelte-csf-v5`]},R={name:`Playing, reduced motion`,...P.PlayingReducedMotion,tags:[`svelte-csf-v5`]},z={name:`Shuffle and repeat on`,...P.ShuffleAndRepeatOn,tags:[`svelte-csf-v5`]},B={name:`Nothing playing`,...P.NothingPlaying,tags:[`svelte-csf-v5`]},V={name:`Medium window`,...P.MediumWindow,tags:[`svelte-csf-v5`]},H={name:`Narrow window`,...P.NarrowWindow,tags:[`svelte-csf-v5`]},U={name:`Short window`,...P.ShortWindow,tags:[`svelte-csf-v5`]}})))()}W();export{V as MediumWindow,H as NarrowWindow,B as NothingPlaying,L as Paused,I as Playing,R as PlayingReducedMotion,U as ShortWindow,z as ShuffleAndRepeatOn,F as __namedExportsOrder,k as default};