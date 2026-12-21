import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,C as i,Ct as a,Dt as o,E as s,Ft as c,J as l,K as u,Kt as d,O as f,On as p,Pt as m,T as h,Tn as g,Ut as ee,Vt as _,Wt as v,Xt as y,Yt as b,an as te,at as x,cn as S,fn as ne,gt as C,in as w,kt as T,ln as E,qt as D,vn as O,vt as k,x as A,yn as j,z as M}from"./chunk-VAS652SN-qLg9-_io.js";import{t as N}from"./legacy-HvDMUr81.js";import{i as P,n as F,r as re,t as ie}from"./create-runtime-stories-BL1_6jJc.js";import{n as ae,t as oe}from"./ControlledStory-DPT0QN7p.js";function I(e,t){j(t,!0);let n=i(t,`disabled`,3,!1),r=b({}),s=E(b({left:2,width:0,opacity:0})),m=E(!1);function h(){let e=r[t.value];e&&S(s,{left:e.offsetLeft,width:e.offsetWidth,opacity:1},!0)}k(()=>{let e=()=>h();return window.addEventListener(`resize`,e),()=>{window.removeEventListener(`resize`,e)}}),te(()=>{r[t.value]&&(h(),y(m)||requestAnimationFrame(()=>{S(m,!0)}))});var g=R(),_=ee(g),v=D(_,2);x(v,17,()=>t.options,e=>e.value,(e,i)=>{var s=L(),u=d(s,!0);f(s,(e,t)=>r[t.value]=e,e=>r?.[e.value],()=>[y(i)]),w(()=>{M(s,`aria-selected`,t.value===y(i).value),s.disabled=n(),M(s,`title`,y(i).title),l(s,1,`relative z-10 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed
        ${t.value===y(i).value?`text-brand-accent-contrast`:`text-brand-text-secondary hover:text-brand-text-primary`}`),a(u,y(i).label)}),c(`click`,s,()=>t.onchange(y(i).value)),o(e,s)}),p(g),w(()=>{M(g,`aria-label`,t.ariaLabel),l(_,1,`absolute top-0.5 bottom-0.5 bg-brand-accent rounded-full shadow-sm pointer-events-none ${y(m)?`transition-[left,width] duration-200 ease-out`:`transition-none`}`),u(_,`left: ${y(s).left??``}px; width: ${y(s).width??``}px; opacity: ${y(s).opacity??``};`)}),o(e,g),O()}var L,R;function z(){return(z=e((()=>{_(),r(),A(),C(),L=T(`<button type="button" role="tab"> </button>`),R=T(`<div class="relative flex items-center gap-0.5 p-0.5 rounded-full border border-brand-border bg-brand-main/40 shrink-0 select-none" role="tablist"><div aria-hidden="true"></div> <!></div>`),m([`click`])})))()}function B(e,t){j(t,!1),s();var n=K(),r=v(n);G(r,{name:`First selected`,get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var i=D(r,2);G(i,{name:`Middle selected`,args:{value:`discover`},get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var a=D(i,2);{let e=ne(()=>({options:U.slice(0,2),value:`all`}));G(a,{name:`Two tabs`,get args(){return y(e)},get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}var c=D(a,2);G(c,{name:`Disabled`,args:{disabled:!0},get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}}),o(e,n),O()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),_(),r(),N(),re(),z(),ae(),A(),F(),t(),{fn:V}=__STORYBOOK_MODULE_TEST__,H=(e,t=g,n=g)=>{oe(e,{get args(){return t()},get context(){return n()},children:(e,t=g,n=g)=>{I(e,h(t,{onchange:e=>{n()({value:e}),t().onchange(e)}}))},$$slots:{default:!0}})},U=[{value:`all`,label:`All`,title:`Every song`},{value:`favourites`,label:`Favourites`,title:`Songs you have rated highly`},{value:`familiar`,label:`Familiar`,title:`Songs you play often`},{value:`discover`,label:`Discover`,title:`Songs you have not played much`},{value:`deep_cuts`,label:`Deep Cuts`,title:`Rarely played songs`}],W={title:`Primitives/Tabs`,component:I,args:{options:U,value:`all`,onchange:V(),ariaLabel:`Fill mode`,disabled:!1},argTypes:{value:{control:`select`,options:U.map(e=>e.value)}}},{Story:G}=P(W),K=T(`<!> <!> <!> <!>`,1),q=ie(B,W),J=[`FirstSelected`,`MiddleSelected`,`TwoTabs`,`Disabled`],Y={name:`First selected`,...q.FirstSelected,tags:[`svelte-csf-v5`]},X={name:`Middle selected`,...q.MiddleSelected,tags:[`svelte-csf-v5`]},Z={name:`Two tabs`,...q.TwoTabs,tags:[`svelte-csf-v5`]},Q={name:`Disabled`,...q.Disabled,tags:[`svelte-csf-v5`]}})))()}$();export{Q as Disabled,Y as FirstSelected,X as MiddleSelected,Z as TwoTabs,J as __namedExportsOrder,W as default};