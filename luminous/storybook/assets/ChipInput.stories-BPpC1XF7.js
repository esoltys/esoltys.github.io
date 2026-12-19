import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,Dt as i,E as a,En as o,T as s,Ut as c,Vt as l,Wt as u,Xt as d,bn as f,kn as p,kt as m,pn as h,qt as g,x as _,yn as v}from"./chunk-VAS652SN-DqdwuxDH.js";import{t as y}from"./legacy-DPqR0wdp.js";import{i as b,n as x,r as S,t as C}from"./create-runtime-stories-Dm3oRaiJ.js";import{n as w,t as T}from"./FormField-B_PdKOHq.js";import{n as E,t as D}from"./ChipInput-Cnrrb07T.js";import{t as O}from"./a11yWaivers-DsyQK0TZ.js";function k(e,t){f(t,!1),a();var n=F(),r=u(n);N(r,{name:`With chips`,get template(){return j},parameters:{__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}}});var o=g(r,2);N(o,{name:`Empty`,args:{value:``},get template(){return j},parameters:{__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}}});var s=g(o,2);N(s,{name:`With suggestions`,get template(){return j},args:{value:`Folk Metal`,suggestions:[`Folk Metal`,`Folk Rock`,`Folktronica`,`Progressive Metal`,`Symphonic Metal`]},play:async({canvasElement:e})=>{let t=e.querySelector(`input`);t&&await A.type(t,`Fo`)},parameters:{docs:{description:{story:`Suggestions only appear while typing, so the story types the start of a
genre to open the list (values already added as chips are left out).`}},__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}}});var c=g(s,2);{let e=h(()=>({...O({"color-contrast":{reason:`inactive control; WCAG 1.4.3 exempts it`}})}));N(c,{name:`Disabled`,parameters:{...d(e),__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}},args:{disabled:!0},get template(){return j}})}i(e,n),v()}var A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{n(),l(),r(),y(),S(),E(),w(),_(),x(),t(),{userEvent:A}=__STORYBOOK_MODULE_TEST__,j=(e,t=o)=>{var n=P(),r=c(n);T(r,{label:`Genre`,for:`genre`,children:(e,n)=>{D(e,s(t))},$$slots:{default:!0}}),p(n),i(e,n)},M={title:`Primitives/ChipInput`,component:D,args:{id:`genre`,value:`Folk Metal; Progressive Metal`,placeholder:`Add a genre`,disabled:!1}},{Story:N}=b(M),P=m(`<div class="w-80"><!></div>`),F=m(`<!> <!> <!> <!>`,1),I=C(k,M),L=[`WithChips`,`Empty`,`WithSuggestions`,`Disabled`],R={name:`With chips`,...I.WithChips,tags:[`svelte-csf-v5`]},z={name:`Empty`,...I.Empty,tags:[`svelte-csf-v5`]},B={name:`With suggestions`,...I.WithSuggestions,tags:[`svelte-csf-v5`]},V={name:`Disabled`,...I.Disabled,tags:[`svelte-csf-v5`]}})))()}H();export{V as Disabled,z as Empty,R as WithChips,B as WithSuggestions,L as __namedExportsOrder,M as default};