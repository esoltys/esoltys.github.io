import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Hn as t,Ni as n,Pi as r,Sr as i,Tr as a,Xr as o,Zr as s,cr as c,dn as l,fn as u,oi as d,or as f,ri as p,sn as m,vr as h,yr as g}from"./iframe-DTeRHkBy.js";import{i as _,n as v,o as y,r as b,t as x}from"./create-runtime-stories-CR5vukIe.js";import{n as S,t as C}from"./PencilSimpleIcon-Dh_fb8W1.js";import{n as w,t as T}from"./IconActionButton-CWBhTrk2.js";function E(e,n){s(n,!1),u();var r=N(),c=i(r);A(c,{name:`Default`,parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var l=a(c,2);A(l,{name:`Disabled`,args:{disabled:!0},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var p=a(l,2);A(p,{name:`Ghost`,args:{variant:`ghost`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var m=a(p,2);A(m,{name:`Sizes`,template:e=>{var n=M();t(n,4,()=>[`sm`,`md`,`lg`],e=>e,(e,t)=>{var n=j(),r=i(n);T(r,{onclick:()=>{},get title(){return`Edit album (${t??``})`},get size(){return t},icon:e=>{C(e,{class:`w-4 h-4`})},$$slots:{icon:!0}});var o=a(r,2);T(o,{onclick:()=>{},get title(){return`Edit album (${t??``})`},get size(){return t},variant:`ghost`,icon:e=>{C(e,{class:`w-4 h-4`})},$$slots:{icon:!0}}),f(e,n)}),d(n),f(e,n)},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<div class="flex items-center gap-4">
  {#each ["sm", "md", "lg"] as const as size (size)}
    <IconActionButton onclick={() => {}} title="Edit album ({size})" {size}>
      {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
    </IconActionButton>
    <IconActionButton onclick={() => {}} title="Edit album ({size})" {size} variant="ghost">
      {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
    </IconActionButton>
  {/each}
</div>`}}});var h=a(m,2);A(h,{name:`Pressed`,args:{variant:`ghost`,pressed:!0,title:`Pin`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var g=a(h,2);A(g,{name:`Pressed outlined`,args:{pressed:!0,title:`Pin`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}}),f(e,r),o()}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{n(),g(),h(),y(),b(),S(),w(),m(),v(),r(),{fn:D}=__STORYBOOK_MODULE_TEST__,O=(e,t=p)=>{T(e,l(t,{icon:e=>{C(e,{class:`w-4 h-4`})},$$slots:{icon:!0}}))},k={title:`Primitives/IconActionButton`,component:T,render:O,args:{onclick:D(),title:`Edit album`,disabled:!1}},{Story:A}=_(k),j=c(`<!> <!>`,1),M=c(`<div class="flex items-center gap-4"></div>`),N=c(`<!> <!> <!> <!> <!> <!>`,1),P=x(E,k),F=[`Default`,`Disabled`,`Ghost`,`Sizes`,`Pressed`,`PressedOutlined`],I={name:`Default`,...P.Default,tags:[`svelte-csf-v5`]},L={name:`Disabled`,...P.Disabled,tags:[`svelte-csf-v5`]},R={name:`Ghost`,...P.Ghost,tags:[`svelte-csf-v5`]},z={name:`Sizes`,...P.Sizes,tags:[`svelte-csf-v5`]},B={name:`Pressed`,...P.Pressed,tags:[`svelte-csf-v5`]},V={name:`Pressed outlined`,...P.PressedOutlined,tags:[`svelte-csf-v5`]}})))()}H();export{I as Default,L as Disabled,R as Ghost,B as Pressed,V as PressedOutlined,z as Sizes,F as __namedExportsOrder,k as default};