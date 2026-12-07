import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Cr as t,Er as n,Ni as r,Pi as i,Un as a,Xr as o,Zr as s,br as c,cn as l,fn as u,lr as d,oi as f,pn as p,ri as m,sr as h,yr as g}from"./iframe-CkhF3MVK.js";import{i as _,n as v,o as y,r as b,t as x}from"./create-runtime-stories-CoMQzrXi.js";import{n as S,t as C}from"./PencilSimpleIcon-BNeMKIHh.js";import{n as w,t as T}from"./IconActionButton-CBvA3Sl2.js";function E(e,r){s(r,!1),p();var i=N(),c=t(i);A(c,{name:`Default`,parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var l=n(c,2);A(l,{name:`Disabled`,args:{disabled:!0},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var u=n(l,2);A(u,{name:`Ghost`,args:{variant:`ghost`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var d=n(u,2);A(d,{name:`Sizes`,template:e=>{var r=M();a(r,4,()=>[`sm`,`md`,`lg`],e=>e,(e,r)=>{var i=j(),a=t(i);T(a,{onclick:()=>{},get title(){return`Edit album (${r??``})`},get size(){return r},icon:e=>{C(e,{class:`w-4 h-4`})},$$slots:{icon:!0}});var o=n(a,2);T(o,{onclick:()=>{},get title(){return`Edit album (${r??``})`},get size(){return r},variant:`ghost`,icon:e=>{C(e,{class:`w-4 h-4`})},$$slots:{icon:!0}}),h(e,i)}),f(r),h(e,r)},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<div class="flex items-center gap-4">
  {#each ["sm", "md", "lg"] as const as size (size)}
    <IconActionButton onclick={() => {}} title="Edit album ({size})" {size}>
      {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
    </IconActionButton>
    <IconActionButton onclick={() => {}} title="Edit album ({size})" {size} variant="ghost">
      {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
    </IconActionButton>
  {/each}
</div>`}}});var m=n(d,2);A(m,{name:`Pressed`,args:{variant:`ghost`,pressed:!0,title:`Pin`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var g=n(m,2);A(g,{name:`Pressed outlined`,args:{pressed:!0,title:`Pin`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}}),h(e,i),o()}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{r(),c(),g(),y(),b(),S(),w(),l(),v(),i(),{fn:D}=__STORYBOOK_MODULE_TEST__,O=(e,t=m)=>{T(e,u(t,{icon:e=>{C(e,{class:`w-4 h-4`})},$$slots:{icon:!0}}))},k={title:`Primitives/IconActionButton`,component:T,render:O,args:{onclick:D(),title:`Edit album`,disabled:!1}},{Story:A}=_(k),j=d(`<!> <!>`,1),M=d(`<div class="flex items-center gap-4"></div>`),N=d(`<!> <!> <!> <!> <!> <!>`,1),P=x(E,k),F=[`Default`,`Disabled`,`Ghost`,`Sizes`,`Pressed`,`PressedOutlined`],I={name:`Default`,...P.Default,tags:[`svelte-csf-v5`]},L={name:`Disabled`,...P.Disabled,tags:[`svelte-csf-v5`]},R={name:`Ghost`,...P.Ghost,tags:[`svelte-csf-v5`]},z={name:`Sizes`,...P.Sizes,tags:[`svelte-csf-v5`]},B={name:`Pressed`,...P.Pressed,tags:[`svelte-csf-v5`]},V={name:`Pressed outlined`,...P.PressedOutlined,tags:[`svelte-csf-v5`]}})))()}H();export{I as Default,L as Disabled,R as Ghost,B as Pressed,V as PressedOutlined,z as Sizes,F as __namedExportsOrder,k as default};