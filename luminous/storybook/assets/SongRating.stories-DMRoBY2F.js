import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{E as r,Fn as i,Ht as a,Kt as o,On as s,Qt as c,Sn as l,T as u,Ut as d,Yt as f,jt as p,kn as m,kt as h,x as g}from"./chunk-VAS652SN-DdZvzr1T.js";import{t as _}from"./legacy-dlQcSQW7.js";import{i as v,n as y,r as b,t as x}from"./create-runtime-stories-DTen29TA.js";import{n as S,t as C}from"./prefs.svelte-C2AWQuAg.js";import{n as w,t as T}from"./SongRating-WBkSgrly.js";import{n as E,t as D}from"./ControlledStory-B0AycP1S.js";function O(e){return()=>{let t=S.ratingStyle;return S.ratingStyle=e,()=>{S.ratingStyle=t}}}function k(e,t){m(t,!1),r();var n=P(),i=o(n);{let e=l(()=>O(`heart`));N(i,{name:`Heart style`,get beforeEach(){return c(e)},get template(){return j},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}})}var a=f(i,2);{let e=l(()=>O(`heart`));N(a,{name:`Heart neutral`,args:{loved:0},get beforeEach(){return c(e)},get template(){return j},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}})}var u=f(a,2);{let e=l(()=>O(`heart`));N(u,{name:`Heart hated`,args:{loved:-1},get beforeEach(){return c(e)},get template(){return j},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}})}var d=f(u,2);{let e=l(()=>O(`heart`));N(d,{name:`Reduced motion`,args:{loved:0},globals:{reducedMotion:`reduce`},get beforeEach(){return c(e)},get template(){return j},parameters:{docs:{description:{story:`With reduced motion, loving a song still answers the click, but gently:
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
</ControlledStory>`}}})}var p=f(d,2);{let e=l(()=>O(`stars`));N(p,{name:`Stars style`,get beforeEach(){return c(e)},get template(){return j},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}})}var g=f(p,2);{let e=l(()=>O(`both`));N(g,{name:`Both styles`,get beforeEach(){return c(e)},get template(){return j},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}})}var _=f(g,2);{let e=l(()=>O(`heart`));N(_,{name:`Album`,args:{isAlbum:!0,rating:3.5},get beforeEach(){return c(e)},get template(){return j},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}})}h(e,n),s()}var A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{n(),d(),a(),_(),b(),w(),C(),E(),g(),y(),t(),{fn:A}=__STORYBOOK_MODULE_TEST__,j=(e,t=i,n=i)=>{D(e,{get args(){return t()},get context(){return n()},children:(e,t=i,n=i)=>{T(e,u(t,{onRate:e=>{n()({rating:e}),t().onRate?.(e)},onSetLoved:e=>{n()({loved:e}),t().onSetLoved?.(e)}}))},$$slots:{default:!0}})},M={title:`Primitives/SongRating`,component:T,args:{rating:4,loved:1,size:`sm`,isAlbum:!1,onRate:A(),onSetLoved:A()},argTypes:{rating:{control:{type:`range`,min:-1,max:5,step:.5}},loved:{control:`inline-radio`,options:[1,0,-1]}},parameters:{docs:{story:{inline:!1,height:`72px`}}}},{Story:N}=v(M),P=p(`<!> <!> <!> <!> <!> <!> <!>`,1),F=x(k,M),I=[`HeartStyle`,`HeartNeutral`,`HeartHated`,`ReducedMotion`,`StarsStyle`,`BothStyles`,`Album`],L={name:`Heart style`,...F.HeartStyle,tags:[`svelte-csf-v5`]},R={name:`Heart neutral`,...F.HeartNeutral,tags:[`svelte-csf-v5`]},z={name:`Heart hated`,...F.HeartHated,tags:[`svelte-csf-v5`]},B={name:`Reduced motion`,...F.ReducedMotion,tags:[`svelte-csf-v5`]},V={name:`Stars style`,...F.StarsStyle,tags:[`svelte-csf-v5`]},H={name:`Both styles`,...F.BothStyles,tags:[`svelte-csf-v5`]},U={name:`Album`,...F.Album,tags:[`svelte-csf-v5`]}})))()}W();export{U as Album,H as BothStyles,z as HeartHated,R as HeartNeutral,L as HeartStyle,B as ReducedMotion,V as StarsStyle,I as __namedExportsOrder,M as default};