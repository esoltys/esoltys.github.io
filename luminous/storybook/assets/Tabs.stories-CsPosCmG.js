import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{C as r,E as i,Fn as a,Gt as o,Ht as s,It as c,J as ee,Jt as l,Kt as u,Lt as d,O as te,On as f,Qt as p,Rn as m,Sn as h,T as g,Tt as _,Ut as v,V as y,X as b,Yt as x,Zt as S,_n as C,bt as w,cn as T,hn as E,jt as D,kn as O,kt as k,ln as ne,st as A,vt as j,x as M}from"./chunk-VAS652SN-DdZvzr1T.js";import{t as N}from"./legacy-dlQcSQW7.js";import{i as P,n as F,r as re,t as ie}from"./create-runtime-stories-DTen29TA.js";import{n as ae,t as oe}from"./ControlledStory-B0AycP1S.js";function I(e,t){O(t,!0);let n=r(t,`disabled`,3,!1),i=S({}),a=C(S({left:2,width:0,opacity:0})),s=C(!1);function c(){let e=i[t.value];e&&E(a,{left:e.offsetLeft,width:e.offsetWidth,opacity:1},!0)}w(()=>{let e=()=>c();return window.addEventListener(`resize`,e),()=>{window.removeEventListener(`resize`,e)}}),ne(()=>{i[t.value]&&(c(),p(s)||requestAnimationFrame(()=>{E(s,!0)}))});var u=R(),h=o(u),g=x(h,2);A(g,17,()=>t.options,e=>e.value,(e,r)=>{var a=L(),o=l(a,!0);te(a,(e,t)=>i[t.value]=e,e=>i?.[e.value],()=>[p(r)]),T(()=>{y(a,`aria-selected`,t.value===p(r).value),a.disabled=n(),y(a,`title`,p(r).title),b(a,1,`relative z-10 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed
        ${t.value===p(r).value?`text-brand-accent-contrast`:`text-brand-text-secondary hover:text-brand-text-primary`}`),_(o,p(r).label)}),d(`click`,a,()=>t.onchange(p(r).value)),k(e,a)}),m(u),T(()=>{y(u,`aria-label`,t.ariaLabel),b(h,1,`absolute top-0.5 bottom-0.5 bg-brand-accent rounded-full shadow-sm pointer-events-none ${p(s)?`transition-[left,width] duration-200 ease-out`:`transition-none`}`),ee(h,`left: ${p(a).left??``}px; width: ${p(a).width??``}px; opacity: ${p(a).opacity??``};`)}),k(e,u),f()}var L,R;function z(){return(z=e((()=>{v(),s(),M(),j(),L=D(`<button type="button" role="tab"> </button>`),R=D(`<div class="relative flex items-center gap-0.5 p-0.5 rounded-full border border-brand-border bg-brand-main/40 shrink-0 select-none" role="tablist"><div aria-hidden="true"></div> <!></div>`),c([`click`])})))()}function B(e,t){O(t,!1),i();var n=K(),r=u(n);G(r,{name:`First selected`,get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var a=x(r,2);G(a,{name:`Middle selected`,args:{value:`discover`},get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var o=x(a,2);{let e=h(()=>({options:U.slice(0,2),value:`all`}));G(o,{name:`Two tabs`,get args(){return p(e)},get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}var s=x(o,2);G(s,{name:`Disabled`,args:{disabled:!0},get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}}),k(e,n),f()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),v(),s(),N(),re(),z(),ae(),M(),F(),t(),{fn:V}=__STORYBOOK_MODULE_TEST__,H=(e,t=a,n=a)=>{oe(e,{get args(){return t()},get context(){return n()},children:(e,t=a,n=a)=>{I(e,g(t,{onchange:e=>{n()({value:e}),t().onchange(e)}}))},$$slots:{default:!0}})},U=[{value:`all`,label:`All`,title:`Every song`},{value:`favourites`,label:`Favourites`,title:`Songs you have rated highly`},{value:`familiar`,label:`Familiar`,title:`Songs you play often`},{value:`discover`,label:`Discover`,title:`Songs you have not played much`},{value:`deep_cuts`,label:`Deep Cuts`,title:`Rarely played songs`}],W={title:`Primitives/Tabs`,component:I,args:{options:U,value:`all`,onchange:V(),ariaLabel:`Fill mode`,disabled:!1},argTypes:{value:{control:`select`,options:U.map(e=>e.value)}}},{Story:G}=P(W),K=D(`<!> <!> <!> <!>`,1),q=ie(B,W),J=[`FirstSelected`,`MiddleSelected`,`TwoTabs`,`Disabled`],Y={name:`First selected`,...q.FirstSelected,tags:[`svelte-csf-v5`]},X={name:`Middle selected`,...q.MiddleSelected,tags:[`svelte-csf-v5`]},Z={name:`Two tabs`,...q.TwoTabs,tags:[`svelte-csf-v5`]},Q={name:`Disabled`,...q.Disabled,tags:[`svelte-csf-v5`]}})))()}$();export{Q as Disabled,Y as FirstSelected,X as MiddleSelected,Z as TwoTabs,J as __namedExportsOrder,W as default};