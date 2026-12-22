import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{E as r,Fn as i,Ht as a,Kt as o,On as s,Rn as c,T as l,Ut as u,Yt as d,jt as f,kn as p,kt as m,st as h,x as g}from"./chunk-VAS652SN-DdZvzr1T.js";import{t as _}from"./legacy-dlQcSQW7.js";import{i as v,n as y,r as b,t as x}from"./create-runtime-stories-DTen29TA.js";import{n as S,t as C}from"./IconActionButton-CgFwK1xh.js";import{n as w,t as T}from"./PencilSimpleIcon-g-t_UwJY.js";function E(e,t){p(t,!1),r();var n=N(),i=o(n);A(i,{name:`Default`,parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var a=d(i,2);A(a,{name:`Disabled`,args:{disabled:!0},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var l=d(a,2);A(l,{name:`Ghost`,args:{variant:`ghost`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var u=d(l,2);A(u,{name:`Sizes`,template:e=>{var t=M();h(t,4,()=>[`sm`,`md`,`lg`],e=>e,(e,t)=>{var n=j(),r=o(n);C(r,{onclick:()=>{},get title(){return`Edit album (${t??``})`},get size(){return t},icon:e=>{T(e,{class:`w-4 h-4`})},$$slots:{icon:!0}});var i=d(r,2);C(i,{onclick:()=>{},get title(){return`Edit album (${t??``})`},get size(){return t},variant:`ghost`,icon:e=>{T(e,{class:`w-4 h-4`})},$$slots:{icon:!0}}),m(e,n)}),c(t),m(e,t)},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<div class="flex items-center gap-4">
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
</IconActionButton>`}}});var g=d(f,2);A(g,{name:`Pressed outlined`,args:{pressed:!0,title:`Pin`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var _=d(g,2);A(_,{name:`Menu trigger`,args:{variant:`ghost`,size:`sm`,haspopup:`menu`,expanded:!1,title:`More actions`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}}),m(e,n),s()}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{n(),u(),a(),_(),b(),w(),S(),g(),y(),t(),{fn:D}=__STORYBOOK_MODULE_TEST__,O=(e,t=i)=>{C(e,l(t,{icon:e=>{T(e,{class:`w-4 h-4`})},$$slots:{icon:!0}}))},k={title:`Primitives/IconActionButton`,component:C,render:O,args:{onclick:D(),title:`Edit album`,disabled:!1}},{Story:A}=v(k),j=f(`<!> <!>`,1),M=f(`<div class="flex items-center gap-4"></div>`),N=f(`<!> <!> <!> <!> <!> <!> <!>`,1),P=x(E,k),F=[`Default`,`Disabled`,`Ghost`,`Sizes`,`Pressed`,`PressedOutlined`,`MenuTrigger`],I={name:`Default`,...P.Default,tags:[`svelte-csf-v5`]},L={name:`Disabled`,...P.Disabled,tags:[`svelte-csf-v5`]},R={name:`Ghost`,...P.Ghost,tags:[`svelte-csf-v5`]},z={name:`Sizes`,...P.Sizes,tags:[`svelte-csf-v5`]},B={name:`Pressed`,...P.Pressed,tags:[`svelte-csf-v5`]},V={name:`Pressed outlined`,...P.PressedOutlined,tags:[`svelte-csf-v5`]},H={name:`Menu trigger`,...P.MenuTrigger,tags:[`svelte-csf-v5`]}})))()}U();export{I as Default,L as Disabled,R as Ghost,H as MenuTrigger,B as Pressed,V as PressedOutlined,z as Sizes,F as __namedExportsOrder,k as default};