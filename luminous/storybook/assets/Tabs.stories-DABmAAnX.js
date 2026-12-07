import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$r as t,Ai as n,Br as r,Cr as i,Dn as a,Kr as o,Lr as s,Nr as c,Pr as ee,Rn as l,Rr as u,Yn as d,_r as te,an as f,br as ne,cn as p,er as m,hr as h,ir as g,ki as _,kn as v,lr as y,mr as b,ni as x,nr as S,qn as C,qr as w,rn as T,sn as E,un as D,ur as O,vr as k,wr as A,xn as j,xr as M}from"./iframe-cw9Pu9NF.js";import{i as re,n as ie,o as ae,r as oe,t as N}from"./create-runtime-stories-BNkHV134.js";import{n as P,t as F}from"./storyArgs-CZMM2e5t.js";function I(e,t){w(t,!0);let n=f(t,`disabled`,3,!1),r=i({}),p=u(i({left:2,width:0,opacity:0})),h=u(!1);function g(){let e=r[t.value];e&&s(p,{left:e.offsetLeft,width:e.offsetWidth,opacity:1},!0)}d(()=>{let e=()=>g();return window.addEventListener(`resize`,e),()=>{window.removeEventListener(`resize`,e)}}),ee(()=>{r[t.value]&&(g(),A(h)||requestAnimationFrame(()=>{s(h,!0)}))});var _=R(),y=te(_),b=M(y,2);l(b,17,()=>t.options,e=>e.value,(e,i)=>{var a=L(),o=ne(a,!0);D(a,(e,t)=>r[t.value]=e,e=>r?.[e.value],()=>[A(i)]),c(()=>{j(a,`aria-selected`,t.value===A(i).value),a.disabled=n(),j(a,`title`,A(i).title),v(a,1,`relative z-10 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed
        ${t.value===A(i).value?`text-brand-accent-contrast`:`text-brand-text-secondary hover:text-brand-text-primary`}`),m(o,A(i).label)}),O(`click`,a,()=>t.onChange(A(i).value)),S(e,a)}),x(_),c(()=>{j(_,`aria-label`,t.ariaLabel),v(y,1,`absolute top-0.5 bottom-0.5 bg-brand-accent rounded-full shadow-sm pointer-events-none ${A(h)?`transition-[left,width] duration-200 ease-out`:`transition-none`}`),a(y,`left: ${A(p).left??``}px; width: ${A(p).width??``}px; opacity: ${A(p).opacity??``};`)}),S(e,_),o()}var L,R;function z(){return(z=e((()=>{h(),b(),T(),C(),L=g(`<button type="button" role="tab"> </button>`),R=g(`<div class="relative flex items-center gap-0.5 p-0.5 rounded-full border border-brand-border bg-brand-main/40 shrink-0 select-none" role="tablist"><div aria-hidden="true"></div> <!></div>`),y([`click`])})))()}function B(e,t){w(t,!1),p();var n=K(),i=k(n);G(i,{name:`First selected`,get template(){return H},parameters:{__svelteCsf:{rawCode:`<Tabs
  {...args}
  onChange={(value) => {
    updateArgs(context, { value });
    args.onChange(value);
  }}
/>`}}});var a=M(i,2);G(a,{name:`Middle selected`,args:{value:`discover`},get template(){return H},parameters:{__svelteCsf:{rawCode:`<Tabs
  {...args}
  onChange={(value) => {
    updateArgs(context, { value });
    args.onChange(value);
  }}
/>`}}});var s=M(a,2);{let e=r(()=>({options:U.slice(0,2),value:`all`}));G(s,{name:`Two tabs`,get args(){return A(e)},get template(){return H},parameters:{__svelteCsf:{rawCode:`<Tabs
  {...args}
  onChange={(value) => {
    updateArgs(context, { value });
    args.onChange(value);
  }}
/>`}}})}var c=M(s,2);G(c,{name:`Disabled`,args:{disabled:!0},get template(){return H},parameters:{__svelteCsf:{rawCode:`<Tabs
  {...args}
  onChange={(value) => {
    updateArgs(context, { value });
    args.onChange(value);
  }}
/>`}}}),S(e,n),o()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{_(),h(),b(),ae(),oe(),z(),F(),T(),ie(),n(),{fn:V}=__STORYBOOK_MODULE_TEST__,H=(e,n=t,r=t)=>{I(e,E(n,{onChange:e=>{P(r(),{value:e}),n().onChange(e)}}))},U=[{value:`all`,label:`All`,title:`Every song`},{value:`favourites`,label:`Favourites`,title:`Songs you have rated highly`},{value:`familiar`,label:`Familiar`,title:`Songs you play often`},{value:`discover`,label:`Discover`,title:`Songs you have not played much`},{value:`deep_cuts`,label:`Deep Cuts`,title:`Rarely played songs`}],W={title:`Primitives/Tabs`,component:I,args:{options:U,value:`all`,onChange:V(),ariaLabel:`Fill mode`,disabled:!1},argTypes:{value:{control:`select`,options:U.map(e=>e.value)}}},{Story:G}=re(W),K=g(`<!> <!> <!> <!>`,1),q=N(B,W),J=[`FirstSelected`,`MiddleSelected`,`TwoTabs`,`Disabled`],Y={name:`First selected`,...q.FirstSelected,tags:[`svelte-csf-v5`]},X={name:`Middle selected`,...q.MiddleSelected,tags:[`svelte-csf-v5`]},Z={name:`Two tabs`,...q.TwoTabs,tags:[`svelte-csf-v5`]},Q={name:`Disabled`,...q.Disabled,tags:[`svelte-csf-v5`]}})))()}$();export{Q as Disabled,Y as FirstSelected,X as MiddleSelected,Z as TwoTabs,J as __namedExportsOrder,W as default};