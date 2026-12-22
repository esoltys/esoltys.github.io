import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,Dn as i,Dt as a,E as o,En as s,In as c,Nn as l,T as u,Ut as d,Vt as f,Wt as p,Xt as m,bn as h,kt as g,qt as _,x as v}from"./chunk-VAS652SN-CLOVDBUS.js";import{t as y}from"./legacy-H6ZjQ9F2.js";import{i as b,n as x,r as S,t as C}from"./create-runtime-stories-DG3WoCxe.js";import{n as w,t as T}from"./FormField-i0k3VE2x.js";import{n as E,t as D}from"./ChipInput-CGfjBZac.js";import{t as O}from"./a11yWaivers-DsyQK0TZ.js";function k(e,t){i(t,!1),o();var n=F(),r=p(n);N(r,{name:`With chips`,get template(){return j},parameters:{__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}}});var c=_(r,2);N(c,{name:`Empty`,args:{value:``},get template(){return j},parameters:{__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}}});var l=_(c,2);N(l,{name:`With suggestions`,get template(){return j},args:{value:`Folk Metal`,suggestions:[`Folk Metal`,`Folk Rock`,`Folktronica`,`Progressive Metal`,`Symphonic Metal`]},play:async({canvasElement:e})=>{let t=e.querySelector(`input`);t&&await A.type(t,`Fo`)},parameters:{docs:{description:{story:`Suggestions only appear while typing, so the story types the start of a
genre to open the list (values already added as chips are left out).`}},__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}}});var u=_(l,2);{let e=h(()=>({...O({"color-contrast":{reason:`inactive control; WCAG 1.4.3 exempts it`}})}));N(u,{name:`Disabled`,parameters:{...m(e),__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}},args:{disabled:!0},get template(){return j}})}a(e,n),s()}var A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{n(),f(),r(),y(),S(),E(),w(),v(),x(),t(),{userEvent:A}=__STORYBOOK_MODULE_TEST__,j=(e,t=l)=>{var n=P(),r=d(n);T(r,{label:`Genre`,for:`genre`,children:(e,n)=>{D(e,u(t))},$$slots:{default:!0}}),c(n),a(e,n)},M={title:`Primitives/ChipInput`,component:D,args:{id:`genre`,value:`Folk Metal; Progressive Metal`,placeholder:`Add a genre`,disabled:!1}},{Story:N}=b(M),P=g(`<div class="w-80"><!></div>`),F=g(`<!> <!> <!> <!>`,1),I=C(k,M),L=[`WithChips`,`Empty`,`WithSuggestions`,`Disabled`],R={name:`With chips`,...I.WithChips,tags:[`svelte-csf-v5`]},z={name:`Empty`,...I.Empty,tags:[`svelte-csf-v5`]},B={name:`With suggestions`,...I.WithSuggestions,tags:[`svelte-csf-v5`]},V={name:`Disabled`,...I.Disabled,tags:[`svelte-csf-v5`]}})))()}H();export{V as Disabled,z as Empty,R as WithChips,B as WithSuggestions,L as __namedExportsOrder,M as default};