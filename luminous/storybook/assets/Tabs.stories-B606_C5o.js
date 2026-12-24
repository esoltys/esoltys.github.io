import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n,t}from"./runtime-qj21A76v.js";import{C,E,Fn as a,Gt as o,Ht as s,It as c,J as ee,Jt as l,Kt as u,Lt as d,O as te,On as f,Qt as p,Rn as m,Sn as h,T,Tt as _,Ut as v,V,X,Yt as M,Zt as S,_n as r,bt as w,cn as g,hn as P,jt as D,kn as O,kt as k,ln as ne,st as A,vt as j,x}from"./chunk-VAS652SN-U4Ajizl6.js";import{t as N}from"./legacy-CnYzTdq3.js";import{i,n as F,r as re,t as ie}from"./create-runtime-stories-BfdWdcGU.js";import{n as ae,t as oe}from"./ControlledStory-BUoUL5ca.js";function I(e,n){O(n,!0);let t=C(n,`disabled`,3,!1),E=S({}),a=r(S({left:2,width:0,opacity:0})),s=r(!1);function c(){let e=E[n.value];e&&P(a,{left:e.offsetLeft,width:e.offsetWidth,opacity:1},!0)}w(()=>{let e=()=>c();return window.addEventListener(`resize`,e),()=>{window.removeEventListener(`resize`,e)}}),ne(()=>{E[n.value]&&(c(),p(s)||requestAnimationFrame(()=>{P(s,!0)}))});var u=R(),h=o(u),T=M(h,2);A(T,17,()=>n.options,e=>e.value,(e,C)=>{var a=L(),o=l(a,!0);te(a,(e,n)=>E[n.value]=e,e=>E?.[e.value],()=>[p(C)]),g(()=>{V(a,`aria-selected`,n.value===p(C).value),a.disabled=t(),V(a,`title`,p(C).title),X(a,1,`relative z-10 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed
        ${n.value===p(C).value?`text-brand-accent-contrast`:`text-brand-text-secondary hover:text-brand-text-primary`}`),_(o,p(C).label)}),d(`click`,a,()=>n.onchange(p(C).value)),k(e,a)}),m(u),g(()=>{V(u,`aria-label`,n.ariaLabel),X(h,1,`absolute top-0.5 bottom-0.5 bg-brand-accent rounded-full shadow-sm pointer-events-none ${p(s)?`transition-[left,width] duration-200 ease-out`:`transition-none`}`),ee(h,`left: ${p(a).left??``}px; width: ${p(a).width??``}px; opacity: ${p(a).opacity??``};`)}),k(e,u),f()}var L,R;function z(){return(z=e((()=>{v(),s(),x(),j(),L=D(`<button type="button" role="tab"> </button>`),R=D(`<div class="relative flex items-center gap-0.5 p-0.5 rounded-full border border-brand-border bg-brand-main/40 shrink-0 select-none" role="tablist"><div aria-hidden="true"></div> <!></div>`),c([`click`])})))()}function B(e,n){O(n,!1),E();var t=K(),C=u(t);G(C,{name:`First selected`,get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var a=M(C,2);G(a,{name:`Middle selected`,args:{value:`discover`},get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var o=M(a,2);{let e=h(()=>({options:U.slice(0,2),value:`all`}));G(o,{name:`Two tabs`,get args(){return p(e)},get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}var s=M(o,2);G(s,{name:`Disabled`,args:{disabled:!0},get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}}),k(e,t),f()}var y,H,U,W,G,K,q,J,Y,b,Z,Q;function $(){return($=e((()=>{t(),v(),s(),N(),re(),z(),ae(),x(),F(),n(),{fn:y}=__STORYBOOK_MODULE_TEST__,H=(e,n=a,t=a)=>{oe(e,{get args(){return n()},get context(){return t()},children:(e,n=a,t=a)=>{I(e,T(n,{onchange:e=>{t()({value:e}),n().onchange(e)}}))},$$slots:{default:!0}})},U=[{value:`all`,label:`All`,title:`Every song`},{value:`favourites`,label:`Favourites`,title:`Songs you have rated highly`},{value:`familiar`,label:`Familiar`,title:`Songs you play often`},{value:`discover`,label:`Discover`,title:`Songs you have not played much`},{value:`deep_cuts`,label:`Deep Cuts`,title:`Rarely played songs`}],W={title:`Navigation/Tabs`,component:I,args:{options:U,value:`all`,onchange:y(),ariaLabel:`Fill mode`,disabled:!1},argTypes:{value:{control:`select`,options:U.map(e=>e.value)}}},{Story:G}=i(W),K=D(`<!> <!> <!> <!>`,1),q=ie(B,W),J=[`FirstSelected`,`MiddleSelected`,`TwoTabs`,`Disabled`],Y={name:`First selected`,...q.FirstSelected,tags:[`svelte-csf-v5`]},b={name:`Middle selected`,...q.MiddleSelected,tags:[`svelte-csf-v5`]},Z={name:`Two tabs`,...q.TwoTabs,tags:[`svelte-csf-v5`]},Q={name:`Disabled`,...q.Disabled,tags:[`svelte-csf-v5`]}})))()}$();export{Q as Disabled,Y as FirstSelected,b as MiddleSelected,Z as TwoTabs,J as __namedExportsOrder,W as default};