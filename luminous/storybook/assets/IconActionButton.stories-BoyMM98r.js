import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as e,t}from"./runtime-qj21A76v.js";import{E,Fn as v,Ht as a,Kt as o,On as s,Rn as c,T,Ut as u,Yt as d,jt as f,kn as p,kt as m,st as h,x}from"./chunk-VAS652SN-U4Ajizl6.js";import{t as _}from"./legacy-CnYzTdq3.js";import{i,n as y,r,t as g}from"./create-runtime-stories-BfdWdcGU.js";import{n as S,t as C}from"./IconActionButton-BIK3_qMo.js";import{n as w,t as l}from"./PencilSimpleIcon-D6oSHkkk.js";function b(n,e){p(e,!1),E();var t=N(),v=o(t);A(v,{name:`Default`,parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var a=d(v,2);A(a,{name:`Disabled`,args:{disabled:!0},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var T=d(a,2);A(T,{name:`Ghost`,args:{variant:`ghost`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var u=d(T,2);A(u,{name:`Sizes`,template:n=>{var e=M();h(e,4,()=>[`sm`,`md`,`lg`],n=>n,(n,e)=>{var t=j(),E=o(t);C(E,{onclick:()=>{},get title(){return`Edit album (${e??``})`},get size(){return e},icon:n=>{l(n,{class:`w-4 h-4`})},$$slots:{icon:!0}});var v=d(E,2);C(v,{onclick:()=>{},get title(){return`Edit album (${e??``})`},get size(){return e},variant:`ghost`,icon:n=>{l(n,{class:`w-4 h-4`})},$$slots:{icon:!0}}),m(n,t)}),c(e),m(n,e)},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<div class="flex items-center gap-4">
  {#each ["sm", "md", "lg"] as const as size (size)}
    <IconActionButton onclick={() => {}} title="Edit album ({size})" {size}>
      {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
    </IconActionButton>
    <IconActionButton onclick={() => {}} title="Edit album ({size})" {size} variant="ghost">
      {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
    </IconActionButton>
  {/each}
</div>`}}});var f=d(u,2);A(f,{name:`Pressed`,args:{variant:`ghost`,pressed:!0,title:`Pin`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var x=d(f,2);A(x,{name:`Pressed outlined`,args:{pressed:!0,title:`Pin`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var _=d(x,2);A(_,{name:`Menu trigger`,args:{variant:`ghost`,size:`sm`,haspopup:`menu`,expanded:!1,title:`More actions`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}}),m(n,t),s()}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=n((()=>{t(),u(),a(),_(),r(),w(),S(),x(),y(),e(),{fn:D}=__STORYBOOK_MODULE_TEST__,O=(n,e=v)=>{C(n,T(e,{icon:n=>{l(n,{class:`w-4 h-4`})},$$slots:{icon:!0}}))},k={title:`Primitives/IconActionButton`,component:C,render:O,args:{onclick:D(),title:`Edit album`,disabled:!1}},{Story:A}=i(k),j=f(`<!> <!>`,1),M=f(`<div class="flex items-center gap-4"></div>`),N=f(`<!> <!> <!> <!> <!> <!> <!>`,1),P=g(b,k),F=[`Default`,`Disabled`,`Ghost`,`Sizes`,`Pressed`,`PressedOutlined`,`MenuTrigger`],I={name:`Default`,...P.Default,tags:[`svelte-csf-v5`]},L={name:`Disabled`,...P.Disabled,tags:[`svelte-csf-v5`]},R={name:`Ghost`,...P.Ghost,tags:[`svelte-csf-v5`]},z={name:`Sizes`,...P.Sizes,tags:[`svelte-csf-v5`]},B={name:`Pressed`,...P.Pressed,tags:[`svelte-csf-v5`]},V={name:`Pressed outlined`,...P.PressedOutlined,tags:[`svelte-csf-v5`]},H={name:`Menu trigger`,...P.MenuTrigger,tags:[`svelte-csf-v5`]}})))()}U();export{I as Default,L as Disabled,R as Ghost,H as MenuTrigger,B as Pressed,V as PressedOutlined,z as Sizes,F as __namedExportsOrder,k as default};