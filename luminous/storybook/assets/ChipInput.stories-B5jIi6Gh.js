import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{Dn as r,Dt as i,E as a,Gt as o,Ht as s,Jt as c,Rt as l,T as u,Tt as d,Vt as f,_n as p,dn as m,vn as h,wn as g,x as _,zt as v}from"./chunk-VAS652SN-B0tPWUwQ.js";import{t as y}from"./legacy-H2ZE6CHP.js";import{i as b,n as x,r as S,t as C}from"./create-runtime-stories-B1QdlfdD.js";import{n as w,t as T}from"./FormField-CKVnyk-l.js";import{n as E,t as D}from"./ChipInput-DP8y0zAC.js";import{t as O}from"./a11yWaivers-DsyQK0TZ.js";function k(e,t){h(t,!1),a();var n=F(),r=s(n);N(r,{name:`With chips`,get template(){return j},parameters:{__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}}});var i=o(r,2);N(i,{name:`Empty`,args:{value:``},get template(){return j},parameters:{__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}}});var l=o(i,2);N(l,{name:`With suggestions`,get template(){return j},args:{value:`Folk Metal`,suggestions:[`Folk Metal`,`Folk Rock`,`Folktronica`,`Progressive Metal`,`Symphonic Metal`]},play:async({canvasElement:e})=>{let t=e.querySelector(`input`);t&&await A.type(t,`Fo`)},parameters:{docs:{description:{story:`Suggestions only appear while typing, so the story types the start of a
genre to open the list (values already added as chips are left out).`}},__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}}});var u=o(l,2);{let e=m(()=>({...O({"color-contrast":{reason:`inactive control; WCAG 1.4.3 exempts it`}})}));N(u,{name:`Disabled`,parameters:{...c(e),__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}},args:{disabled:!0},get template(){return j}})}d(e,n),p()}var A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{n(),v(),l(),y(),S(),E(),w(),_(),x(),t(),{userEvent:A}=__STORYBOOK_MODULE_TEST__,j=(e,t=g)=>{var n=P(),i=f(n);T(i,{label:`Genre`,for:`genre`,children:(e,n)=>{D(e,u(t))},$$slots:{default:!0}}),r(n),d(e,n)},M={title:`Primitives/ChipInput`,component:D,args:{id:`genre`,value:`Folk Metal; Progressive Metal`,placeholder:`Add a genre`,disabled:!1}},{Story:N}=b(M),P=i(`<div class="w-80"><!></div>`),F=i(`<!> <!> <!> <!>`,1),I=C(k,M),L=[`WithChips`,`Empty`,`WithSuggestions`,`Disabled`],R={name:`With chips`,...I.WithChips,tags:[`svelte-csf-v5`]},z={name:`Empty`,...I.Empty,tags:[`svelte-csf-v5`]},B={name:`With suggestions`,...I.WithSuggestions,tags:[`svelte-csf-v5`]},V={name:`Disabled`,...I.Disabled,tags:[`svelte-csf-v5`]}})))()}H();export{V as Disabled,z as Empty,R as WithChips,B as WithSuggestions,L as __namedExportsOrder,M as default};