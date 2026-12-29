import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as e,t}from"./runtime-qj21A76v.js";import{E,Fn as b,Gt as a,Ht as o,Kt as s,On as c,Qt as l,Sn as u,T,Ut as f,Yt as p,jt as m,kn as h,kt as g,x,zn as v}from"./chunk-VAS652SN-DI-QKEZF.js";import{t as y}from"./legacy-BrGc_m2k.js";import{i,n as _,r,t as C}from"./create-runtime-stories-Cnw4v0S0.js";import{n as w,t as d}from"./FormField-akcuqL1Y.js";import{n as S,t as D}from"./ChipInput-CuxZzSo3.js";import{t as O}from"./a11yWaivers-BUFIixZK.js";function k(n,e){h(e,!1),E();var t=F(),b=s(t);N(b,{name:`With chips`,get template(){return j},parameters:{__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}}});var a=p(b,2);N(a,{name:`Empty`,args:{value:``},get template(){return j},parameters:{__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}}});var o=p(a,2);N(o,{name:`With suggestions`,get template(){return j},args:{value:`Folk Metal`,suggestions:[`Folk Metal`,`Folk Rock`,`Folktronica`,`Progressive Metal`,`Symphonic Metal`]},play:async({canvasElement:n})=>{let e=n.querySelector(`input`);e&&await A.type(e,`Fo`)},parameters:{docs:{description:{story:`Suggestions only appear while typing, so the story types the start of a
genre to open the list (values already added as chips are left out).`}},__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}}});var T=p(o,2);{let n=u(()=>({...O({"color-contrast":{reason:`inactive control; WCAG 1.4.3 exempts it`}})}));N(T,{name:`Disabled`,parameters:{...l(n),__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}},args:{disabled:!0},get template(){return j}})}g(n,t),c()}var A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=n((()=>{t(),f(),o(),y(),r(),S(),w(),x(),_(),e(),{userEvent:A}=__STORYBOOK_MODULE_TEST__,j=(n,e=b)=>{var t=P(),E=a(t);d(E,{label:`Genre`,for:`genre`,children:(n,t)=>{D(n,T(e))},$$slots:{default:!0}}),v(t),g(n,t)},M={title:`Inputs/ChipInput`,component:D,args:{id:`genre`,value:`Folk Metal; Progressive Metal`,placeholder:`Add a genre`,disabled:!1}},{Story:N}=i(M),P=m(`<div class="w-80"><!></div>`),F=m(`<!> <!> <!> <!>`,1),I=C(k,M),L=[`WithChips`,`Empty`,`WithSuggestions`,`Disabled`],R={name:`With chips`,...I.WithChips,tags:[`svelte-csf-v5`]},z={name:`Empty`,...I.Empty,tags:[`svelte-csf-v5`]},B={name:`With suggestions`,...I.WithSuggestions,tags:[`svelte-csf-v5`]},V={name:`Disabled`,...I.Disabled,tags:[`svelte-csf-v5`]}})))()}H();export{V as Disabled,z as Empty,R as WithChips,B as WithSuggestions,L as __namedExportsOrder,M as default};