import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as e,t}from"./runtime-qj21A76v.js";import{E,Fn as b,Gt as a,Ht as o,Kt as s,On as c,Qt as l,Rn as u,Sn as d,T,Ut as p,Yt as m,jt as h,kn as g,kt as _,x}from"./chunk-VAS652SN-U4Ajizl6.js";import{t as y}from"./legacy-CnYzTdq3.js";import{i,n as v,r,t as C}from"./create-runtime-stories-BfdWdcGU.js";import{n as w,t as f}from"./FormField-B3Gfd_ak.js";import{n as S,t as D}from"./ChipInput-BTW5DY6b.js";import{t as O}from"./a11yWaivers-BUFIixZK.js";function k(n,e){g(e,!1),E();var t=F(),b=s(t);N(b,{name:`With chips`,get template(){return j},parameters:{__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}}});var a=m(b,2);N(a,{name:`Empty`,args:{value:``},get template(){return j},parameters:{__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}}});var o=m(a,2);N(o,{name:`With suggestions`,get template(){return j},args:{value:`Folk Metal`,suggestions:[`Folk Metal`,`Folk Rock`,`Folktronica`,`Progressive Metal`,`Symphonic Metal`]},play:async({canvasElement:n})=>{let e=n.querySelector(`input`);e&&await A.type(e,`Fo`)},parameters:{docs:{description:{story:`Suggestions only appear while typing, so the story types the start of a
genre to open the list (values already added as chips are left out).`}},__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}}});var u=m(o,2);{let n=d(()=>({...O({"color-contrast":{reason:`inactive control; WCAG 1.4.3 exempts it`}})}));N(u,{name:`Disabled`,parameters:{...l(n),__svelteCsf:{rawCode:`<div class="w-80">
  <FormField label="Genre" for="genre">
    <ChipInput {...args} />
  </FormField>
</div>`}},args:{disabled:!0},get template(){return j}})}_(n,t),c()}var A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=n((()=>{t(),p(),o(),y(),r(),S(),w(),x(),v(),e(),{userEvent:A}=__STORYBOOK_MODULE_TEST__,j=(n,e=b)=>{var t=P(),E=a(t);f(E,{label:`Genre`,for:`genre`,children:(n,t)=>{D(n,T(e))},$$slots:{default:!0}}),u(t),_(n,t)},M={title:`Primitives/ChipInput`,component:D,args:{id:`genre`,value:`Folk Metal; Progressive Metal`,placeholder:`Add a genre`,disabled:!1}},{Story:N}=i(M),P=h(`<div class="w-80"><!></div>`),F=h(`<!> <!> <!> <!>`,1),I=C(k,M),L=[`WithChips`,`Empty`,`WithSuggestions`,`Disabled`],R={name:`With chips`,...I.WithChips,tags:[`svelte-csf-v5`]},z={name:`Empty`,...I.Empty,tags:[`svelte-csf-v5`]},B={name:`With suggestions`,...I.WithSuggestions,tags:[`svelte-csf-v5`]},V={name:`Disabled`,...I.Disabled,tags:[`svelte-csf-v5`]}})))()}H();export{V as Disabled,z as Empty,R as WithChips,B as WithSuggestions,L as __namedExportsOrder,M as default};