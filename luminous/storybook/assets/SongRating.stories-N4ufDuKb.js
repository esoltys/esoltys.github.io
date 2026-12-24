import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n,t}from"./runtime-qj21A76v.js";import{E,Fn as v,Ht as a,Kt as o,On as s,Qt as c,Sn as l,T,Ut as d,Yt as f,jt as p,kn as m,kt as h,x}from"./chunk-VAS652SN-U4Ajizl6.js";import{t as _}from"./legacy-CnYzTdq3.js";import{i,n as y,r,t as g}from"./create-runtime-stories-BfdWdcGU.js";import{n as S,t as C}from"./prefs.svelte-BHcFDv3M.js";import{n as w,t as u}from"./SongRating-CdXyr0HN.js";import{n as b,t as D}from"./ControlledStory-BUoUL5ca.js";function O(e){return()=>{let n=S.ratingStyle;return S.ratingStyle=e,()=>{S.ratingStyle=n}}}function k(e,n){m(n,!1),E();var t=P(),v=o(t);{let e=l(()=>O(`heart`));N(v,{name:`Heart style`,get beforeEach(){return c(e)},get template(){return j},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}})}var a=f(v,2);{let e=l(()=>O(`heart`));N(a,{name:`Heart neutral`,args:{loved:0},get beforeEach(){return c(e)},get template(){return j},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}})}var T=f(a,2);{let e=l(()=>O(`heart`));N(T,{name:`Heart hated`,args:{loved:-1},get beforeEach(){return c(e)},get template(){return j},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}})}var d=f(T,2);{let e=l(()=>O(`heart`));N(d,{name:`Reduced motion`,args:{loved:0},globals:{reducedMotion:`reduce`},get beforeEach(){return c(e)},get template(){return j},parameters:{docs:{description:{story:`With reduced motion, loving a song still answers the click, but gently:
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
</ControlledStory>`}}})}var x=f(p,2);{let e=l(()=>O(`both`));N(x,{name:`Both styles`,get beforeEach(){return c(e)},get template(){return j},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}})}var _=f(x,2);{let e=l(()=>O(`heart`));N(_,{name:`Album`,args:{isAlbum:!0,rating:3.5},get beforeEach(){return c(e)},get template(){return j},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}})}h(e,t),s()}var A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{t(),d(),a(),_(),r(),w(),C(),b(),x(),y(),n(),{fn:A}=__STORYBOOK_MODULE_TEST__,j=(e,n=v,t=v)=>{D(e,{get args(){return n()},get context(){return t()},children:(e,n=v,t=v)=>{u(e,T(n,{onRate:e=>{t()({rating:e}),n().onRate?.(e)},onSetLoved:e=>{t()({loved:e}),n().onSetLoved?.(e)}}))},$$slots:{default:!0}})},M={title:`Primitives/SongRating`,component:u,args:{rating:4,loved:1,size:`sm`,isAlbum:!1,onRate:A(),onSetLoved:A()},argTypes:{rating:{control:{type:`range`,min:-1,max:5,step:.5}},loved:{control:`inline-radio`,options:[1,0,-1]}},parameters:{docs:{story:{inline:!1,height:`72px`}}}},{Story:N}=i(M),P=p(`<!> <!> <!> <!> <!> <!> <!>`,1),F=g(k,M),I=[`HeartStyle`,`HeartNeutral`,`HeartHated`,`ReducedMotion`,`StarsStyle`,`BothStyles`,`Album`],L={name:`Heart style`,...F.HeartStyle,tags:[`svelte-csf-v5`]},R={name:`Heart neutral`,...F.HeartNeutral,tags:[`svelte-csf-v5`]},z={name:`Heart hated`,...F.HeartHated,tags:[`svelte-csf-v5`]},B={name:`Reduced motion`,...F.ReducedMotion,tags:[`svelte-csf-v5`]},V={name:`Stars style`,...F.StarsStyle,tags:[`svelte-csf-v5`]},H={name:`Both styles`,...F.BothStyles,tags:[`svelte-csf-v5`]},U={name:`Album`,...F.Album,tags:[`svelte-csf-v5`]}})))()}W();export{U as Album,H as BothStyles,z as HeartHated,R as HeartNeutral,L as HeartStyle,B as ReducedMotion,V as StarsStyle,I as __namedExportsOrder,M as default};