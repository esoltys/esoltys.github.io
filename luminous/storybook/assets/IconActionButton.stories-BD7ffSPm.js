import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,Dn as i,Dt as a,E as o,En as s,In as c,Nn as l,T as u,Vt as d,Wt as f,at as p,kt as m,qt as h,x as g}from"./chunk-VAS652SN-CLOVDBUS.js";import{t as _}from"./legacy-H6ZjQ9F2.js";import{i as v,n as y,r as b,t as x}from"./create-runtime-stories-DG3WoCxe.js";import{n as S,t as C}from"./IconActionButton-BR9Kq9TJ.js";import{n as w,t as T}from"./PencilSimpleIcon-B9GK-1Z2.js";function E(e,t){i(t,!1),o();var n=N(),r=f(n);A(r,{name:`Default`,parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var l=h(r,2);A(l,{name:`Disabled`,args:{disabled:!0},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var u=h(l,2);A(u,{name:`Ghost`,args:{variant:`ghost`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var d=h(u,2);A(d,{name:`Sizes`,template:e=>{var t=M();p(t,4,()=>[`sm`,`md`,`lg`],e=>e,(e,t)=>{var n=j(),r=f(n);C(r,{onclick:()=>{},get title(){return`Edit album (${t??``})`},get size(){return t},icon:e=>{T(e,{class:`w-4 h-4`})},$$slots:{icon:!0}});var i=h(r,2);C(i,{onclick:()=>{},get title(){return`Edit album (${t??``})`},get size(){return t},variant:`ghost`,icon:e=>{T(e,{class:`w-4 h-4`})},$$slots:{icon:!0}}),a(e,n)}),c(t),a(e,t)},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<div class="flex items-center gap-4">
  {#each ["sm", "md", "lg"] as const as size (size)}
    <IconActionButton onclick={() => {}} title="Edit album ({size})" {size}>
      {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
    </IconActionButton>
    <IconActionButton onclick={() => {}} title="Edit album ({size})" {size} variant="ghost">
      {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
    </IconActionButton>
  {/each}
</div>`}}});var m=h(d,2);A(m,{name:`Pressed`,args:{variant:`ghost`,pressed:!0,title:`Pin`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var g=h(m,2);A(g,{name:`Pressed outlined`,args:{pressed:!0,title:`Pin`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var _=h(g,2);A(_,{name:`Menu trigger`,args:{variant:`ghost`,size:`sm`,haspopup:`menu`,expanded:!1,title:`More actions`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}}),a(e,n),s()}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{n(),d(),r(),_(),b(),w(),S(),g(),y(),t(),{fn:D}=__STORYBOOK_MODULE_TEST__,O=(e,t=l)=>{C(e,u(t,{icon:e=>{T(e,{class:`w-4 h-4`})},$$slots:{icon:!0}}))},k={title:`Primitives/IconActionButton`,component:C,render:O,args:{onclick:D(),title:`Edit album`,disabled:!1}},{Story:A}=v(k),j=m(`<!> <!>`,1),M=m(`<div class="flex items-center gap-4"></div>`),N=m(`<!> <!> <!> <!> <!> <!> <!>`,1),P=x(E,k),F=[`Default`,`Disabled`,`Ghost`,`Sizes`,`Pressed`,`PressedOutlined`,`MenuTrigger`],I={name:`Default`,...P.Default,tags:[`svelte-csf-v5`]},L={name:`Disabled`,...P.Disabled,tags:[`svelte-csf-v5`]},R={name:`Ghost`,...P.Ghost,tags:[`svelte-csf-v5`]},z={name:`Sizes`,...P.Sizes,tags:[`svelte-csf-v5`]},B={name:`Pressed`,...P.Pressed,tags:[`svelte-csf-v5`]},V={name:`Pressed outlined`,...P.PressedOutlined,tags:[`svelte-csf-v5`]},H={name:`Menu trigger`,...P.MenuTrigger,tags:[`svelte-csf-v5`]}})))()}U();export{I as Default,L as Disabled,R as Ghost,H as MenuTrigger,B as Pressed,V as PressedOutlined,z as Sizes,F as __namedExportsOrder,k as default};