import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ai as t,Jr as n,Sr as r,ar as i,cn as a,ei as o,gr as s,hr as c,ji as l,qr as u,ri as d,rn as f,rr as p,sn as m,yr as h,zn as g}from"./iframe-Dv3X0jRS.js";import{t as _}from"./legacy-C61Q1YWT.js";import{i as v,n as y,r as b,t as x}from"./create-runtime-stories-8DgUNl2a.js";import{n as S,t as C}from"./IconActionButton-CLCxkKwG.js";import{n as w,t as T}from"./PencilSimpleIcon-DdZ9-sdC.js";function E(e,t){n(t,!1),a();var i=N(),o=h(i);A(o,{name:`Default`,parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var s=r(o,2);A(s,{name:`Disabled`,args:{disabled:!0},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var c=r(s,2);A(c,{name:`Ghost`,args:{variant:`ghost`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var l=r(c,2);A(l,{name:`Sizes`,template:e=>{var t=M();g(t,4,()=>[`sm`,`md`,`lg`],e=>e,(e,t)=>{var n=j(),i=h(n);C(i,{onclick:()=>{},get title(){return`Edit album (${t??``})`},get size(){return t},icon:e=>{T(e,{class:`w-4 h-4`})},$$slots:{icon:!0}});var a=r(i,2);C(a,{onclick:()=>{},get title(){return`Edit album (${t??``})`},get size(){return t},variant:`ghost`,icon:e=>{T(e,{class:`w-4 h-4`})},$$slots:{icon:!0}}),p(e,n)}),d(t),p(e,t)},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<div class="flex items-center gap-4">
  {#each ["sm", "md", "lg"] as const as size (size)}
    <IconActionButton onclick={() => {}} title="Edit album ({size})" {size}>
      {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
    </IconActionButton>
    <IconActionButton onclick={() => {}} title="Edit album ({size})" {size} variant="ghost">
      {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
    </IconActionButton>
  {/each}
</div>`}}});var f=r(l,2);A(f,{name:`Pressed`,args:{variant:`ghost`,pressed:!0,title:`Pin`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var m=r(f,2);A(m,{name:`Pressed outlined`,args:{pressed:!0,title:`Pin`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}}),p(e,i),u()}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{t(),s(),c(),_(),b(),w(),S(),f(),y(),l(),{fn:D}=__STORYBOOK_MODULE_TEST__,O=(e,t=o)=>{C(e,m(t,{icon:e=>{T(e,{class:`w-4 h-4`})},$$slots:{icon:!0}}))},k={title:`Primitives/IconActionButton`,component:C,render:O,args:{onclick:D(),title:`Edit album`,disabled:!1}},{Story:A}=v(k),j=i(`<!> <!>`,1),M=i(`<div class="flex items-center gap-4"></div>`),N=i(`<!> <!> <!> <!> <!> <!>`,1),P=x(E,k),F=[`Default`,`Disabled`,`Ghost`,`Sizes`,`Pressed`,`PressedOutlined`],I={name:`Default`,...P.Default,tags:[`svelte-csf-v5`]},L={name:`Disabled`,...P.Disabled,tags:[`svelte-csf-v5`]},R={name:`Ghost`,...P.Ghost,tags:[`svelte-csf-v5`]},z={name:`Sizes`,...P.Sizes,tags:[`svelte-csf-v5`]},B={name:`Pressed`,...P.Pressed,tags:[`svelte-csf-v5`]},V={name:`Pressed outlined`,...P.PressedOutlined,tags:[`svelte-csf-v5`]}})))()}H();export{I as Default,L as Disabled,R as Ghost,B as Pressed,V as PressedOutlined,z as Sizes,F as __namedExportsOrder,k as default};