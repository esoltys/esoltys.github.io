import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{E as r,Fn as i,Gt as a,Ht as o,Kt as s,On as c,Qt as l,Rn as u,Sn as d,T as f,Ut as p,Yt as m,jt as h,kn as g,kt as _,x as v}from"./chunk-VAS652SN-DdZvzr1T.js";import{t as y}from"./legacy-dlQcSQW7.js";import{i as b,n as x,r as S,t as C}from"./create-runtime-stories-DTen29TA.js";import{n as w,t as T}from"./FormField-BOwSHytY.js";import{n as E,t as D}from"./ChipInput-BVwF2c6n.js";import{t as O}from"./a11yWaivers-DsyQK0TZ.js";function k(e,t){g(t,!1),r();var n=F(),i=s(n);N(i,{name:`With chips`,get template(){return j},parameters:{__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}}});var a=m(i,2);N(a,{name:`Empty`,args:{value:``},get template(){return j},parameters:{__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}}});var o=m(a,2);N(o,{name:`With suggestions`,get template(){return j},args:{value:`Folk Metal`,suggestions:[`Folk Metal`,`Folk Rock`,`Folktronica`,`Progressive Metal`,`Symphonic Metal`]},play:async({canvasElement:e})=>{let t=e.querySelector(`input`);t&&await A.type(t,`Fo`)},parameters:{docs:{description:{story:`Suggestions only appear while typing, so the story types the start of a
genre to open the list (values already added as chips are left out).`}},__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}}});var u=m(o,2);{let e=d(()=>({...O({"color-contrast":{reason:`inactive control; WCAG 1.4.3 exempts it`}})}));N(u,{name:`Disabled`,parameters:{...l(e),__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}},args:{disabled:!0},get template(){return j}})}_(e,n),c()}var A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{n(),p(),o(),y(),S(),E(),w(),v(),x(),t(),{userEvent:A}=__STORYBOOK_MODULE_TEST__,j=(e,t=i)=>{var n=P(),r=a(n);T(r,{label:`Genre`,for:`genre`,children:(e,n)=>{D(e,f(t))},$$slots:{default:!0}}),u(n),_(e,n)},M={title:`Primitives/ChipInput`,component:D,args:{id:`genre`,value:`Folk Metal; Progressive Metal`,placeholder:`Add a genre`,disabled:!1}},{Story:N}=b(M),P=h(`<div class="w-80"><!></div>`),F=h(`<!> <!> <!> <!>`,1),I=C(k,M),L=[`WithChips`,`Empty`,`WithSuggestions`,`Disabled`],R={name:`With chips`,...I.WithChips,tags:[`svelte-csf-v5`]},z={name:`Empty`,...I.Empty,tags:[`svelte-csf-v5`]},B={name:`With suggestions`,...I.WithSuggestions,tags:[`svelte-csf-v5`]},V={name:`Disabled`,...I.Disabled,tags:[`svelte-csf-v5`]}})))()}H();export{V as Disabled,z as Empty,R as WithChips,B as WithSuggestions,L as __namedExportsOrder,M as default};