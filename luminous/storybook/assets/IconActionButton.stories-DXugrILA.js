import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as e,t}from"./runtime-qj21A76v.js";import{E,Fn as v,Ht as a,Kt as o,On as s,T,Ut as l,Yt as u,jt as d,kn as f,kt as p,st as m,x,zn as g}from"./chunk-VAS652SN-DI-QKEZF.js";import{t as _}from"./legacy-BrGc_m2k.js";import{i,n as y,r,t as h}from"./create-runtime-stories-Cnw4v0S0.js";import{n as S,t as C}from"./IconActionButton-BQYupkbR.js";import{n as w,t as c}from"./PencilSimpleIcon-B__7J32P.js";function b(n,e){f(e,!1),E();var t=N(),v=o(t);A(v,{name:`Default`,parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var a=u(v,2);A(a,{name:`Disabled`,args:{disabled:!0},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var T=u(a,2);A(T,{name:`Ghost`,args:{variant:`ghost`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var l=u(T,2);A(l,{name:`Sizes`,template:n=>{var e=M();m(e,4,()=>[`sm`,`md`,`lg`],n=>n,(n,e)=>{var t=j(),E=o(t);C(E,{onclick:()=>{},get title(){return`Edit album (${e??``})`},get size(){return e},icon:n=>{c(n,{class:`w-4 h-4`})},$$slots:{icon:!0}});var v=u(E,2);C(v,{onclick:()=>{},get title(){return`Edit album (${e??``})`},get size(){return e},variant:`ghost`,icon:n=>{c(n,{class:`w-4 h-4`})},$$slots:{icon:!0}}),p(n,t)}),g(e),p(n,e)},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<div class="flex items-center gap-4">
  {#each ["sm", "md", "lg"] as const as size (size)}
    <IconActionButton onclick={() => {}} title="Edit album ({size})" {size}>
      {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
    </IconActionButton>
    <IconActionButton onclick={() => {}} title="Edit album ({size})" {size} variant="ghost">
      {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
    </IconActionButton>
  {/each}
</div>`}}});var d=u(l,2);A(d,{name:`Pressed`,args:{variant:`ghost`,pressed:!0,title:`Pin`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var x=u(d,2);A(x,{name:`Pressed outlined`,args:{pressed:!0,title:`Pin`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var _=u(x,2);A(_,{name:`Menu trigger`,args:{variant:`ghost`,size:`sm`,haspopup:`menu`,expanded:!1,title:`More actions`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}}),p(n,t),s()}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=n((()=>{t(),l(),a(),_(),r(),w(),S(),x(),y(),e(),{fn:D}=__STORYBOOK_MODULE_TEST__,O=(n,e=v)=>{C(n,T(e,{icon:n=>{c(n,{class:`w-4 h-4`})},$$slots:{icon:!0}}))},k={title:`Actions/IconActionButton`,component:C,render:O,args:{onclick:D(),title:`Edit album`,disabled:!1}},{Story:A}=i(k),j=d(`<!> <!>`,1),M=d(`<div class="flex items-center gap-4"></div>`),N=d(`<!> <!> <!> <!> <!> <!> <!>`,1),P=h(b,k),F=[`Default`,`Disabled`,`Ghost`,`Sizes`,`Pressed`,`PressedOutlined`,`MenuTrigger`],I={name:`Default`,...P.Default,tags:[`svelte-csf-v5`]},L={name:`Disabled`,...P.Disabled,tags:[`svelte-csf-v5`]},R={name:`Ghost`,...P.Ghost,tags:[`svelte-csf-v5`]},z={name:`Sizes`,...P.Sizes,tags:[`svelte-csf-v5`]},B={name:`Pressed`,...P.Pressed,tags:[`svelte-csf-v5`]},V={name:`Pressed outlined`,...P.PressedOutlined,tags:[`svelte-csf-v5`]},H={name:`Menu trigger`,...P.MenuTrigger,tags:[`svelte-csf-v5`]}})))()}U();export{I as Default,L as Disabled,R as Ghost,H as MenuTrigger,B as Pressed,V as PressedOutlined,z as Sizes,F as __namedExportsOrder,k as default};