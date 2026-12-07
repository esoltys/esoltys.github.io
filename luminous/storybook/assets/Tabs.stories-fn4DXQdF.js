import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ai as t,An as n,Fr as r,Jn as i,Jr as a,On as o,Pr as s,Rr as c,Sr as l,Tr as u,Vr as d,Xn as ee,an as f,ar as p,cn as m,dr as h,ei as g,gr as _,hr as v,ji as y,qr as b,ri as x,rn as S,rr as C,sn as w,tr as T,un as E,ur as D,vr as O,wr as k,xn as A,xr as j,yr as M,zn as N,zr as P}from"./iframe-Dv3X0jRS.js";import{t as te}from"./legacy-C61Q1YWT.js";import{i as ne,n as re,r as ie,t as F}from"./create-runtime-stories-8DgUNl2a.js";import{n as ae,t as oe}from"./storyArgs-9dLJk1ZX.js";function I(e,t){a(t,!0);let i=f(t,`disabled`,3,!1),d=k({}),p=P(k({left:2,width:0,opacity:0})),m=P(!1);function g(){let e=d[t.value];e&&c(p,{left:e.offsetLeft,width:e.offsetWidth,opacity:1},!0)}ee(()=>{let e=()=>g();return window.addEventListener(`resize`,e),()=>{window.removeEventListener(`resize`,e)}}),r(()=>{d[t.value]&&(g(),u(m)||requestAnimationFrame(()=>{c(m,!0)}))});var _=R(),v=O(_),y=l(v,2);N(y,17,()=>t.options,e=>e.value,(e,r)=>{var a=L(),o=j(a,!0);E(a,(e,t)=>d[t.value]=e,e=>d?.[e.value],()=>[u(r)]),s(()=>{A(a,`aria-selected`,t.value===u(r).value),a.disabled=i(),A(a,`title`,u(r).title),n(a,1,`relative z-10 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed
        ${t.value===u(r).value?`text-brand-accent-contrast`:`text-brand-text-secondary hover:text-brand-text-primary`}`),T(o,u(r).label)}),h(`click`,a,()=>t.onChange(u(r).value)),C(e,a)}),x(_),s(()=>{A(_,`aria-label`,t.ariaLabel),n(v,1,`absolute top-0.5 bottom-0.5 bg-brand-accent rounded-full shadow-sm pointer-events-none ${u(m)?`transition-[left,width] duration-200 ease-out`:`transition-none`}`),o(v,`left: ${u(p).left??``}px; width: ${u(p).width??``}px; opacity: ${u(p).opacity??``};`)}),C(e,_),b()}var L,R;function z(){return(z=e((()=>{_(),v(),S(),i(),L=p(`<button type="button" role="tab"> </button>`),R=p(`<div class="relative flex items-center gap-0.5 p-0.5 rounded-full border border-brand-border bg-brand-main/40 shrink-0 select-none" role="tablist"><div aria-hidden="true"></div> <!></div>`),D([`click`])})))()}function B(e,t){a(t,!1),m();var n=K(),r=M(n);G(r,{name:`First selected`,get template(){return H},parameters:{__svelteCsf:{rawCode:`<Tabs
  {...args}
  onChange={(value) => {
    updateArgs(context, { value });
    args.onChange(value);
  }}
/>`}}});var i=l(r,2);G(i,{name:`Middle selected`,args:{value:`discover`},get template(){return H},parameters:{__svelteCsf:{rawCode:`<Tabs
  {...args}
  onChange={(value) => {
    updateArgs(context, { value });
    args.onChange(value);
  }}
/>`}}});var o=l(i,2);{let e=d(()=>({options:U.slice(0,2),value:`all`}));G(o,{name:`Two tabs`,get args(){return u(e)},get template(){return H},parameters:{__svelteCsf:{rawCode:`<Tabs
  {...args}
  onChange={(value) => {
    updateArgs(context, { value });
    args.onChange(value);
  }}
/>`}}})}var s=l(o,2);G(s,{name:`Disabled`,args:{disabled:!0},get template(){return H},parameters:{__svelteCsf:{rawCode:`<Tabs
  {...args}
  onChange={(value) => {
    updateArgs(context, { value });
    args.onChange(value);
  }}
/>`}}}),C(e,n),b()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{t(),_(),v(),te(),ie(),z(),oe(),S(),re(),y(),{fn:V}=__STORYBOOK_MODULE_TEST__,H=(e,t=g,n=g)=>{I(e,w(t,{onChange:e=>{ae(n(),{value:e}),t().onChange(e)}}))},U=[{value:`all`,label:`All`,title:`Every song`},{value:`favourites`,label:`Favourites`,title:`Songs you have rated highly`},{value:`familiar`,label:`Familiar`,title:`Songs you play often`},{value:`discover`,label:`Discover`,title:`Songs you have not played much`},{value:`deep_cuts`,label:`Deep Cuts`,title:`Rarely played songs`}],W={title:`Primitives/Tabs`,component:I,args:{options:U,value:`all`,onChange:V(),ariaLabel:`Fill mode`,disabled:!1},argTypes:{value:{control:`select`,options:U.map(e=>e.value)}}},{Story:G}=ne(W),K=p(`<!> <!> <!> <!>`,1),q=F(B,W),J=[`FirstSelected`,`MiddleSelected`,`TwoTabs`,`Disabled`],Y={name:`First selected`,...q.FirstSelected,tags:[`svelte-csf-v5`]},X={name:`Middle selected`,...q.MiddleSelected,tags:[`svelte-csf-v5`]},Z={name:`Two tabs`,...q.TwoTabs,tags:[`svelte-csf-v5`]},Q={name:`Disabled`,...q.Disabled,tags:[`svelte-csf-v5`]}})))()}$();export{Q as Disabled,Y as FirstSelected,X as MiddleSelected,Z as TwoTabs,J as __namedExportsOrder,W as default};