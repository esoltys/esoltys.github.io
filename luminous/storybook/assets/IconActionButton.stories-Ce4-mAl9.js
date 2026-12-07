import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{Dn as r,Dt as i,E as a,Gt as o,Ht as s,Rt as c,T as l,Tt as u,_n as d,rt as f,vn as p,wn as m,x as h,zt as g}from"./chunk-VAS652SN-B0tPWUwQ.js";import{t as _}from"./legacy-H2ZE6CHP.js";import{i as v,n as y,r as b,t as x}from"./create-runtime-stories-B1QdlfdD.js";import{n as S,t as C}from"./IconActionButton-BJ39ykup.js";import{n as w,t as T}from"./PencilSimpleIcon-B5BVsOgG.js";function E(e,t){p(t,!1),a();var n=N(),i=s(n);A(i,{name:`Default`,parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var c=o(i,2);A(c,{name:`Disabled`,args:{disabled:!0},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var l=o(c,2);A(l,{name:`Ghost`,args:{variant:`ghost`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var m=o(l,2);A(m,{name:`Sizes`,template:e=>{var t=M();f(t,4,()=>[`sm`,`md`,`lg`],e=>e,(e,t)=>{var n=j(),r=s(n);C(r,{onclick:()=>{},get title(){return`Edit album (${t??``})`},get size(){return t},icon:e=>{T(e,{class:`w-4 h-4`})},$$slots:{icon:!0}});var i=o(r,2);C(i,{onclick:()=>{},get title(){return`Edit album (${t??``})`},get size(){return t},variant:`ghost`,icon:e=>{T(e,{class:`w-4 h-4`})},$$slots:{icon:!0}}),u(e,n)}),r(t),u(e,t)},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<div class="flex items-center gap-4">
  {#each ["sm", "md", "lg"] as const as size (size)}
    <IconActionButton onclick={() => {}} title="Edit album ({size})" {size}>
      {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
    </IconActionButton>
    <IconActionButton onclick={() => {}} title="Edit album ({size})" {size} variant="ghost">
      {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
    </IconActionButton>
  {/each}
</div>`}}});var h=o(m,2);A(h,{name:`Pressed`,args:{variant:`ghost`,pressed:!0,title:`Pin`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var g=o(h,2);A(g,{name:`Pressed outlined`,args:{pressed:!0,title:`Pin`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var _=o(g,2);A(_,{name:`Menu trigger`,args:{variant:`ghost`,size:`sm`,haspopup:`menu`,expanded:!1,title:`More actions`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}}),u(e,n),d()}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{n(),g(),c(),_(),b(),w(),S(),h(),y(),t(),{fn:D}=__STORYBOOK_MODULE_TEST__,O=(e,t=m)=>{C(e,l(t,{icon:e=>{T(e,{class:`w-4 h-4`})},$$slots:{icon:!0}}))},k={title:`Primitives/IconActionButton`,component:C,render:O,args:{onclick:D(),title:`Edit album`,disabled:!1}},{Story:A}=v(k),j=i(`<!> <!>`,1),M=i(`<div class="flex items-center gap-4"></div>`),N=i(`<!> <!> <!> <!> <!> <!> <!>`,1),P=x(E,k),F=[`Default`,`Disabled`,`Ghost`,`Sizes`,`Pressed`,`PressedOutlined`,`MenuTrigger`],I={name:`Default`,...P.Default,tags:[`svelte-csf-v5`]},L={name:`Disabled`,...P.Disabled,tags:[`svelte-csf-v5`]},R={name:`Ghost`,...P.Ghost,tags:[`svelte-csf-v5`]},z={name:`Sizes`,...P.Sizes,tags:[`svelte-csf-v5`]},B={name:`Pressed`,...P.Pressed,tags:[`svelte-csf-v5`]},V={name:`Pressed outlined`,...P.PressedOutlined,tags:[`svelte-csf-v5`]},H={name:`Menu trigger`,...P.MenuTrigger,tags:[`svelte-csf-v5`]}})))()}U();export{I as Default,L as Disabled,R as Ghost,H as MenuTrigger,B as Pressed,V as PressedOutlined,z as Sizes,F as __namedExportsOrder,k as default};