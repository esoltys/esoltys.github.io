import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$n as t,Dr as n,Hn as r,Hr as i,Lr as a,Ni as o,Nn as s,Or as c,Pi as l,Rr as u,Sr as d,Tn as f,Tr as p,Vr as m,Wr as h,Xr as g,Zn as _,Zr as v,cr as y,dn as b,fn as x,ir as S,jn as ee,ln as C,mn as te,mr as ne,oi as w,or as T,pr as E,ri as D,sn as O,vr as k,wr as A,xr as j,yr as M}from"./iframe-C3uOUVck.js";import{i as N,n as P,o as F,r as re,t as ie}from"./create-runtime-stories-B1mwbsbQ.js";import{n as ae,t as oe}from"./storyArgs-Ba8frNRI.js";function I(e,o){v(o,!0);let l=C(o,`disabled`,3,!1),d=n({}),h=i(n({left:2,width:0,opacity:0})),_=i(!1);function y(){let e=d[o.value];e&&m(h,{left:e.offsetLeft,width:e.offsetWidth,opacity:1},!0)}t(()=>{let e=()=>y();return window.addEventListener(`resize`,e),()=>{window.removeEventListener(`resize`,e)}}),u(()=>{d[o.value]&&(y(),c(_)||requestAnimationFrame(()=>{m(_,!0)}))});var b=R(),x=j(b),E=p(x,2);r(E,17,()=>o.options,e=>e.value,(e,t)=>{var n=L(),r=A(n,!0);te(n,(e,t)=>d[t.value]=e,e=>d?.[e.value],()=>[c(t)]),a(()=>{f(n,`aria-selected`,o.value===c(t).value),n.disabled=l(),f(n,`title`,c(t).title),s(n,1,`relative z-10 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed
        ${o.value===c(t).value?`text-brand-accent-contrast`:`text-brand-text-secondary hover:text-brand-text-primary`}`),S(r,c(t).label)}),ne(`click`,n,()=>o.onChange(c(t).value)),T(e,n)}),w(b),a(()=>{f(b,`aria-label`,o.ariaLabel),s(x,1,`absolute top-0.5 bottom-0.5 bg-brand-accent rounded-full shadow-sm pointer-events-none ${c(_)?`transition-[left,width] duration-200 ease-out`:`transition-none`}`),ee(x,`left: ${c(h).left??``}px; width: ${c(h).width??``}px; opacity: ${c(h).opacity??``};`)}),T(e,b),g()}var L,R;function z(){return(z=e((()=>{M(),k(),O(),_(),L=y(`<button type="button" role="tab"> </button>`),R=y(`<div class="relative flex items-center gap-0.5 p-0.5 rounded-full border border-brand-border bg-brand-main/40 shrink-0 select-none" role="tablist"><div aria-hidden="true"></div> <!></div>`),E([`click`])})))()}function B(e,t){v(t,!1),x();var n=K(),r=d(n);G(r,{name:`First selected`,get template(){return H},parameters:{__svelteCsf:{rawCode:`<Tabs
  {...args}
  onChange={(value) => {
    updateArgs(context, { value });
    args.onChange(value);
  }}
/>`}}});var i=p(r,2);G(i,{name:`Middle selected`,args:{value:`discover`},get template(){return H},parameters:{__svelteCsf:{rawCode:`<Tabs
  {...args}
  onChange={(value) => {
    updateArgs(context, { value });
    args.onChange(value);
  }}
/>`}}});var a=p(i,2);{let e=h(()=>({options:U.slice(0,2),value:`all`}));G(a,{name:`Two tabs`,get args(){return c(e)},get template(){return H},parameters:{__svelteCsf:{rawCode:`<Tabs
  {...args}
  onChange={(value) => {
    updateArgs(context, { value });
    args.onChange(value);
  }}
/>`}}})}var o=p(a,2);G(o,{name:`Disabled`,args:{disabled:!0},get template(){return H},parameters:{__svelteCsf:{rawCode:`<Tabs
  {...args}
  onChange={(value) => {
    updateArgs(context, { value });
    args.onChange(value);
  }}
/>`}}}),T(e,n),g()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{o(),M(),k(),F(),re(),z(),oe(),O(),P(),l(),{fn:V}=__STORYBOOK_MODULE_TEST__,H=(e,t=D,n=D)=>{I(e,b(t,{onChange:e=>{ae(n(),{value:e}),t().onChange(e)}}))},U=[{value:`all`,label:`All`,title:`Every song`},{value:`favourites`,label:`Favourites`,title:`Songs you have rated highly`},{value:`familiar`,label:`Familiar`,title:`Songs you play often`},{value:`discover`,label:`Discover`,title:`Songs you have not played much`},{value:`deep_cuts`,label:`Deep Cuts`,title:`Rarely played songs`}],W={title:`Primitives/Tabs`,component:I,args:{options:U,value:`all`,onChange:V(),ariaLabel:`Fill mode`,disabled:!1},argTypes:{value:{control:`select`,options:U.map(e=>e.value)}}},{Story:G}=N(W),K=y(`<!> <!> <!> <!>`,1),q=ie(B,W),J=[`FirstSelected`,`MiddleSelected`,`TwoTabs`,`Disabled`],Y={name:`First selected`,...q.FirstSelected,tags:[`svelte-csf-v5`]},X={name:`Middle selected`,...q.MiddleSelected,tags:[`svelte-csf-v5`]},Z={name:`Two tabs`,...q.TwoTabs,tags:[`svelte-csf-v5`]},Q={name:`Disabled`,...q.Disabled,tags:[`svelte-csf-v5`]}})))()}$();export{Q as Disabled,Y as FirstSelected,X as MiddleSelected,Z as TwoTabs,J as __namedExportsOrder,W as default};