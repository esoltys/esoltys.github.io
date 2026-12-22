import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,Dn as i,Dt as a,E as o,En as s,Nn as c,T as l,Vt as u,Wt as d,Xt as f,bn as p,kt as m,qt as h,x as g}from"./chunk-VAS652SN-CLOVDBUS.js";import{t as _}from"./legacy-H6ZjQ9F2.js";import{i as v,n as y,r as b,t as x}from"./create-runtime-stories-DG3WoCxe.js";import{n as S,t as C}from"./prefs.svelte-DmPZgJWM.js";import{n as w,t as T}from"./SongRating-BwU_Es2O.js";import{n as E,t as D}from"./ControlledStory-3Zaa8QGk.js";function O(e){return()=>{let t=S.ratingStyle;return S.ratingStyle=e,()=>{S.ratingStyle=t}}}function k(e,t){i(t,!1),o();var n=P(),r=d(n);{let e=p(()=>O(`heart`));N(r,{name:`Heart style`,get beforeEach(){return f(e)},get template(){return j},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SongRating
      {...props}
      onRate={(rating) => {
        set({ rating });
        props.onRate?.(rating);
      }}
      onSetLoved={(loved) => {
        set({ loved });
        props.onSetLoved?.(loved);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}var c=h(r,2);{let e=p(()=>O(`heart`));N(c,{name:`Heart neutral`,args:{loved:0},get beforeEach(){return f(e)},get template(){return j},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SongRating
      {...props}
      onRate={(rating) => {
        set({ rating });
        props.onRate?.(rating);
      }}
      onSetLoved={(loved) => {
        set({ loved });
        props.onSetLoved?.(loved);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}var l=h(c,2);{let e=p(()=>O(`heart`));N(l,{name:`Heart hated`,args:{loved:-1},get beforeEach(){return f(e)},get template(){return j},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SongRating
      {...props}
      onRate={(rating) => {
        set({ rating });
        props.onRate?.(rating);
      }}
      onSetLoved={(loved) => {
        set({ loved });
        props.onSetLoved?.(loved);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}var u=h(l,2);{let e=p(()=>O(`heart`));N(u,{name:`Reduced motion`,args:{loved:0},globals:{reducedMotion:`reduce`},get beforeEach(){return f(e)},get template(){return j},parameters:{docs:{description:{story:`With reduced motion, loving a song still answers the click, but gently:
the heart fades up over 150ms instead of pulsing, and the burst ring is
left out. Fewer and gentler, never zero (docs/UI_CONVENTIONS.md).`}},__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SongRating
      {...props}
      onRate={(rating) => {
        set({ rating });
        props.onRate?.(rating);
      }}
      onSetLoved={(loved) => {
        set({ loved });
        props.onSetLoved?.(loved);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}var m=h(u,2);{let e=p(()=>O(`stars`));N(m,{name:`Stars style`,get beforeEach(){return f(e)},get template(){return j},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SongRating
      {...props}
      onRate={(rating) => {
        set({ rating });
        props.onRate?.(rating);
      }}
      onSetLoved={(loved) => {
        set({ loved });
        props.onSetLoved?.(loved);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}var g=h(m,2);{let e=p(()=>O(`both`));N(g,{name:`Both styles`,get beforeEach(){return f(e)},get template(){return j},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SongRating
      {...props}
      onRate={(rating) => {
        set({ rating });
        props.onRate?.(rating);
      }}
      onSetLoved={(loved) => {
        set({ loved });
        props.onSetLoved?.(loved);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}var _=h(g,2);{let e=p(()=>O(`heart`));N(_,{name:`Album`,args:{isAlbum:!0,rating:3.5},get beforeEach(){return f(e)},get template(){return j},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <SongRating
      {...props}
      onRate={(rating) => {
        set({ rating });
        props.onRate?.(rating);
      }}
      onSetLoved={(loved) => {
        set({ loved });
        props.onSetLoved?.(loved);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}a(e,n),s()}var A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{n(),u(),r(),_(),b(),w(),C(),E(),g(),y(),t(),{fn:A}=__STORYBOOK_MODULE_TEST__,j=(e,t=c,n=c)=>{D(e,{get args(){return t()},get context(){return n()},children:(e,t=c,n=c)=>{T(e,l(t,{onRate:e=>{n()({rating:e}),t().onRate?.(e)},onSetLoved:e=>{n()({loved:e}),t().onSetLoved?.(e)}}))},$$slots:{default:!0}})},M={title:`Primitives/SongRating`,component:T,args:{rating:4,loved:1,size:`sm`,isAlbum:!1,onRate:A(),onSetLoved:A()},argTypes:{rating:{control:{type:`range`,min:-1,max:5,step:.5}},loved:{control:`inline-radio`,options:[1,0,-1]}},parameters:{docs:{story:{inline:!1,height:`72px`}}}},{Story:N}=v(M),P=m(`<!> <!> <!> <!> <!> <!> <!>`,1),F=x(k,M),I=[`HeartStyle`,`HeartNeutral`,`HeartHated`,`ReducedMotion`,`StarsStyle`,`BothStyles`,`Album`],L={name:`Heart style`,...F.HeartStyle,tags:[`svelte-csf-v5`]},R={name:`Heart neutral`,...F.HeartNeutral,tags:[`svelte-csf-v5`]},z={name:`Heart hated`,...F.HeartHated,tags:[`svelte-csf-v5`]},B={name:`Reduced motion`,...F.ReducedMotion,tags:[`svelte-csf-v5`]},V={name:`Stars style`,...F.StarsStyle,tags:[`svelte-csf-v5`]},H={name:`Both styles`,...F.BothStyles,tags:[`svelte-csf-v5`]},U={name:`Album`,...F.Album,tags:[`svelte-csf-v5`]}})))()}W();export{U as Album,H as BothStyles,z as HeartHated,R as HeartNeutral,L as HeartStyle,B as ReducedMotion,V as StarsStyle,I as __namedExportsOrder,M as default};