import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,Dt as i,E as a,On as o,T as s,Tn as c,Ut as l,Vt as u,Wt as d,Xt as f,fn as p,kt as m,qt as h,vn as g,x as _,yn as v}from"./chunk-VAS652SN-qLg9-_io.js";import{t as y}from"./legacy-HvDMUr81.js";import{i as b,n as x,r as S,t as C}from"./create-runtime-stories-BL1_6jJc.js";import{n as w,t as T}from"./FormField-Bvh6Nigu.js";import{n as E,t as D}from"./ChipInput-DYUTNdbL.js";import{t as O}from"./a11yWaivers-DsyQK0TZ.js";function k(e,t){v(t,!1),a();var n=F(),r=d(n);N(r,{name:`With chips`,get template(){return j},parameters:{__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}}});var o=h(r,2);N(o,{name:`Empty`,args:{value:``},get template(){return j},parameters:{__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}}});var s=h(o,2);N(s,{name:`With suggestions`,get template(){return j},args:{value:`Folk Metal`,suggestions:[`Folk Metal`,`Folk Rock`,`Folktronica`,`Progressive Metal`,`Symphonic Metal`]},play:async({canvasElement:e})=>{let t=e.querySelector(`input`);t&&await A.type(t,`Fo`)},parameters:{docs:{description:{story:`Suggestions only appear while typing, so the story types the start of a
genre to open the list (values already added as chips are left out).`}},__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}}});var c=h(s,2);{let e=p(()=>({...O({"color-contrast":{reason:`inactive control; WCAG 1.4.3 exempts it`}})}));N(c,{name:`Disabled`,parameters:{...f(e),__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}},args:{disabled:!0},get template(){return j}})}i(e,n),g()}var A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{n(),u(),r(),y(),S(),E(),w(),_(),x(),t(),{userEvent:A}=__STORYBOOK_MODULE_TEST__,j=(e,t=c)=>{var n=P(),r=l(n);T(r,{label:`Genre`,for:`genre`,children:(e,n)=>{D(e,s(t))},$$slots:{default:!0}}),o(n),i(e,n)},M={title:`Primitives/ChipInput`,component:D,args:{id:`genre`,value:`Folk Metal; Progressive Metal`,placeholder:`Add a genre`,disabled:!1}},{Story:N}=b(M),P=m(`<div class="w-80"><!></div>`),F=m(`<!> <!> <!> <!>`,1),I=C(k,M),L=[`WithChips`,`Empty`,`WithSuggestions`,`Disabled`],R={name:`With chips`,...I.WithChips,tags:[`svelte-csf-v5`]},z={name:`Empty`,...I.Empty,tags:[`svelte-csf-v5`]},B={name:`With suggestions`,...I.WithSuggestions,tags:[`svelte-csf-v5`]},V={name:`Disabled`,...I.Disabled,tags:[`svelte-csf-v5`]}})))()}H();export{V as Disabled,z as Empty,R as WithChips,B as WithSuggestions,L as __namedExportsOrder,M as default};