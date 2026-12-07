import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$r as t,Ai as n,Kr as r,Rn as i,cn as a,hr as o,ir as s,ki as c,mr as l,ni as u,nr as d,qr as f,rn as p,sn as m,vr as h,xr as g}from"./iframe-C94Yra_T.js";import{i as _,n as v,o as y,r as b,t as x}from"./create-runtime-stories-BwD1isrL.js";import{n as S,t as C}from"./IconActionButton-Bw7QpD48.js";import{n as w,t as T}from"./PencilSimpleIcon-Bs_E1EZh.js";function E(e,t){f(t,!1),a();var n=N(),o=h(n);A(o,{name:`Default`,parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var s=g(o,2);A(s,{name:`Disabled`,args:{disabled:!0},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var c=g(s,2);A(c,{name:`Ghost`,args:{variant:`ghost`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var l=g(c,2);A(l,{name:`Sizes`,template:e=>{var t=M();i(t,4,()=>[`sm`,`md`,`lg`],e=>e,(e,t)=>{var n=j(),r=h(n);C(r,{onclick:()=>{},get title(){return`Edit album (${t??``})`},get size(){return t},icon:e=>{T(e,{class:`w-4 h-4`})},$$slots:{icon:!0}});var i=g(r,2);C(i,{onclick:()=>{},get title(){return`Edit album (${t??``})`},get size(){return t},variant:`ghost`,icon:e=>{T(e,{class:`w-4 h-4`})},$$slots:{icon:!0}}),d(e,n)}),u(t),d(e,t)},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<div class="flex items-center gap-4">
  {#each ["sm", "md", "lg"] as const as size (size)}
    <IconActionButton onclick={() => {}} title="Edit album ({size})" {size}>
      {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
    </IconActionButton>
    <IconActionButton onclick={() => {}} title="Edit album ({size})" {size} variant="ghost">
      {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
    </IconActionButton>
  {/each}
</div>`}}});var p=g(l,2);A(p,{name:`Pressed`,args:{variant:`ghost`,pressed:!0,title:`Pin`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var m=g(p,2);A(m,{name:`Pressed outlined`,args:{pressed:!0,title:`Pin`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}}),d(e,n),r()}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{c(),o(),l(),y(),b(),w(),S(),p(),v(),n(),{fn:D}=__STORYBOOK_MODULE_TEST__,O=(e,n=t)=>{C(e,m(n,{icon:e=>{T(e,{class:`w-4 h-4`})},$$slots:{icon:!0}}))},k={title:`Primitives/IconActionButton`,component:C,render:O,args:{onclick:D(),title:`Edit album`,disabled:!1}},{Story:A}=_(k),j=s(`<!> <!>`,1),M=s(`<div class="flex items-center gap-4"></div>`),N=s(`<!> <!> <!> <!> <!> <!>`,1),P=x(E,k),F=[`Default`,`Disabled`,`Ghost`,`Sizes`,`Pressed`,`PressedOutlined`],I={name:`Default`,...P.Default,tags:[`svelte-csf-v5`]},L={name:`Disabled`,...P.Disabled,tags:[`svelte-csf-v5`]},R={name:`Ghost`,...P.Ghost,tags:[`svelte-csf-v5`]},z={name:`Sizes`,...P.Sizes,tags:[`svelte-csf-v5`]},B={name:`Pressed`,...P.Pressed,tags:[`svelte-csf-v5`]},V={name:`Pressed outlined`,...P.PressedOutlined,tags:[`svelte-csf-v5`]}})))()}H();export{I as Default,L as Disabled,R as Ghost,B as Pressed,V as PressedOutlined,z as Sizes,F as __namedExportsOrder,k as default};