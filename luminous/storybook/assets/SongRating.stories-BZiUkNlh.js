import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,Dt as i,E as a,En as o,T as s,Vt as c,Wt as l,Xt as u,bn as d,kt as f,pn as p,qt as m,x as h,yn as g}from"./chunk-VAS652SN-DqdwuxDH.js";import{t as _}from"./legacy-DPqR0wdp.js";import{i as v,n as y,r as b,t as x}from"./create-runtime-stories-Dm3oRaiJ.js";import{n as S,t as C}from"./prefs.svelte-BlijQ-g4.js";import{n as w,t as T}from"./SongRating-BtwP227F.js";import{n as E,t as D}from"./ControlledStory-MLzFpeN6.js";function O(e){return()=>{let t=S.ratingStyle;return S.ratingStyle=e,()=>{S.ratingStyle=t}}}function k(e,t){d(t,!1),a();var n=P(),r=l(n);{let e=p(()=>O(`heart`));N(r,{name:`Heart style`,get beforeEach(){return u(e)},get template(){return j},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}})}var o=m(r,2);{let e=p(()=>O(`heart`));N(o,{name:`Heart neutral`,args:{loved:0},get beforeEach(){return u(e)},get template(){return j},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}})}var s=m(o,2);{let e=p(()=>O(`heart`));N(s,{name:`Heart hated`,args:{loved:-1},get beforeEach(){return u(e)},get template(){return j},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}})}var c=m(s,2);{let e=p(()=>O(`heart`));N(c,{name:`Reduced motion`,args:{loved:0},globals:{reducedMotion:`reduce`},get beforeEach(){return u(e)},get template(){return j},parameters:{docs:{description:{story:`With reduced motion, loving a song still answers the click, but gently:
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
</ControlledStory>`}}})}var f=m(c,2);{let e=p(()=>O(`stars`));N(f,{name:`Stars style`,get beforeEach(){return u(e)},get template(){return j},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}})}var h=m(f,2);{let e=p(()=>O(`both`));N(h,{name:`Both styles`,get beforeEach(){return u(e)},get template(){return j},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}})}var _=m(h,2);{let e=p(()=>O(`heart`));N(_,{name:`Album`,args:{isAlbum:!0,rating:3.5},get beforeEach(){return u(e)},get template(){return j},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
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
</ControlledStory>`}}})}i(e,n),g()}var A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{n(),c(),r(),_(),b(),w(),C(),E(),h(),y(),t(),{fn:A}=__STORYBOOK_MODULE_TEST__,j=(e,t=o,n=o)=>{D(e,{get args(){return t()},get context(){return n()},children:(e,t=o,n=o)=>{T(e,s(t,{onRate:e=>{n()({rating:e}),t().onRate?.(e)},onSetLoved:e=>{n()({loved:e}),t().onSetLoved?.(e)}}))},$$slots:{default:!0}})},M={title:`Primitives/SongRating`,component:T,args:{rating:4,loved:1,size:`sm`,isAlbum:!1,onRate:A(),onSetLoved:A()},argTypes:{rating:{control:{type:`range`,min:-1,max:5,step:.5}},loved:{control:`inline-radio`,options:[1,0,-1]}},parameters:{docs:{story:{inline:!1,height:`72px`}}}},{Story:N}=v(M),P=f(`<!> <!> <!> <!> <!> <!> <!>`,1),F=x(k,M),I=[`HeartStyle`,`HeartNeutral`,`HeartHated`,`ReducedMotion`,`StarsStyle`,`BothStyles`,`Album`],L={name:`Heart style`,...F.HeartStyle,tags:[`svelte-csf-v5`]},R={name:`Heart neutral`,...F.HeartNeutral,tags:[`svelte-csf-v5`]},z={name:`Heart hated`,...F.HeartHated,tags:[`svelte-csf-v5`]},B={name:`Reduced motion`,...F.ReducedMotion,tags:[`svelte-csf-v5`]},V={name:`Stars style`,...F.StarsStyle,tags:[`svelte-csf-v5`]},H={name:`Both styles`,...F.BothStyles,tags:[`svelte-csf-v5`]},U={name:`Album`,...F.Album,tags:[`svelte-csf-v5`]}})))()}W();export{U as Album,H as BothStyles,z as HeartHated,R as HeartNeutral,L as HeartStyle,B as ReducedMotion,V as StarsStyle,I as __namedExportsOrder,M as default};