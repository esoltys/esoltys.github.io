import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,Dt as i,E as a,En as o,T as s,Vt as c,Wt as l,at as u,bn as d,kn as f,kt as p,qt as m,x as h,yn as g}from"./chunk-VAS652SN-DqdwuxDH.js";import{t as _}from"./legacy-DPqR0wdp.js";import{i as v,n as y,r as b,t as x}from"./create-runtime-stories-Dm3oRaiJ.js";import{n as S,t as C}from"./IconActionButton-9pmNrfg7.js";import{n as w,t as T}from"./PencilSimpleIcon-DR-fflRP.js";function E(e,t){d(t,!1),a();var n=N(),r=l(n);A(r,{name:`Default`,parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var o=m(r,2);A(o,{name:`Disabled`,args:{disabled:!0},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var s=m(o,2);A(s,{name:`Ghost`,args:{variant:`ghost`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var c=m(s,2);A(c,{name:`Sizes`,template:e=>{var t=M();u(t,4,()=>[`sm`,`md`,`lg`],e=>e,(e,t)=>{var n=j(),r=l(n);C(r,{onclick:()=>{},get title(){return`Edit album (${t??``})`},get size(){return t},icon:e=>{T(e,{class:`w-4 h-4`})},$$slots:{icon:!0}});var a=m(r,2);C(a,{onclick:()=>{},get title(){return`Edit album (${t??``})`},get size(){return t},variant:`ghost`,icon:e=>{T(e,{class:`w-4 h-4`})},$$slots:{icon:!0}}),i(e,n)}),f(t),i(e,t)},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<div class="flex items-center gap-4">
  {#each ["sm", "md", "lg"] as const as size (size)}
    <IconActionButton onclick={() => {}} title="Edit album ({size})" {size}>
      {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
    </IconActionButton>
    <IconActionButton onclick={() => {}} title="Edit album ({size})" {size} variant="ghost">
      {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
    </IconActionButton>
  {/each}
</div>`}}});var p=m(c,2);A(p,{name:`Pressed`,args:{variant:`ghost`,pressed:!0,title:`Pin`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var h=m(p,2);A(h,{name:`Pressed outlined`,args:{pressed:!0,title:`Pin`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}});var _=m(h,2);A(_,{name:`Menu trigger`,args:{variant:`ghost`,size:`sm`,haspopup:`menu`,expanded:!1,title:`More actions`},parameters:{__svelteCsf:{rawCode:`<IconActionButton {...args}>
  {#snippet icon()}<PencilSimpleIcon class="w-4 h-4" />{/snippet}
</IconActionButton>`}}}),i(e,n),g()}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{n(),c(),r(),_(),b(),w(),S(),h(),y(),t(),{fn:D}=__STORYBOOK_MODULE_TEST__,O=(e,t=o)=>{C(e,s(t,{icon:e=>{T(e,{class:`w-4 h-4`})},$$slots:{icon:!0}}))},k={title:`Primitives/IconActionButton`,component:C,render:O,args:{onclick:D(),title:`Edit album`,disabled:!1}},{Story:A}=v(k),j=p(`<!> <!>`,1),M=p(`<div class="flex items-center gap-4"></div>`),N=p(`<!> <!> <!> <!> <!> <!> <!>`,1),P=x(E,k),F=[`Default`,`Disabled`,`Ghost`,`Sizes`,`Pressed`,`PressedOutlined`,`MenuTrigger`],I={name:`Default`,...P.Default,tags:[`svelte-csf-v5`]},L={name:`Disabled`,...P.Disabled,tags:[`svelte-csf-v5`]},R={name:`Ghost`,...P.Ghost,tags:[`svelte-csf-v5`]},z={name:`Sizes`,...P.Sizes,tags:[`svelte-csf-v5`]},B={name:`Pressed`,...P.Pressed,tags:[`svelte-csf-v5`]},V={name:`Pressed outlined`,...P.PressedOutlined,tags:[`svelte-csf-v5`]},H={name:`Menu trigger`,...P.MenuTrigger,tags:[`svelte-csf-v5`]}})))()}U();export{I as Default,L as Disabled,R as Ghost,H as MenuTrigger,B as Pressed,V as PressedOutlined,z as Sizes,F as __namedExportsOrder,k as default};