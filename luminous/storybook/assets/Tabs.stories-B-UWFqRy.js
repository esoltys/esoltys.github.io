import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Cr as t,En as n,Er as r,Hr as i,Mn as a,Ni as o,Or as s,Pi as c,Pn as l,Qn as u,Rr as d,Sr as f,Tr as ee,Un as te,Ur as p,Wr as m,Xr as h,Zr as g,ar as _,br as v,cn as y,er as b,fn as x,hn as S,hr as C,kr as w,lr as T,mr as E,oi as D,pn as O,ri as k,sr as A,un as j,yr as M,zr as N}from"./iframe-ts77997Y.js";import{i as P,n as ne,o as re,r as F,t as ie}from"./create-runtime-stories-CCkNnT4-.js";import{n as ae,t as oe}from"./storyArgs-D1s9N67C.js";function I(e,t){g(t,!0);let o=j(t,`disabled`,3,!1),c=s({}),u=p(s({left:2,width:0,opacity:0})),m=p(!1);function v(){let e=c[t.value];e&&i(u,{left:e.offsetLeft,width:e.offsetWidth,opacity:1},!0)}b(()=>{let e=()=>v();return window.addEventListener(`resize`,e),()=>{window.removeEventListener(`resize`,e)}}),N(()=>{c[t.value]&&(v(),w(m)||requestAnimationFrame(()=>{i(m,!0)}))});var y=R(),x=f(y),T=r(x,2);te(T,17,()=>t.options,e=>e.value,(e,r)=>{var i=L(),a=ee(i,!0);S(i,(e,t)=>c[t.value]=e,e=>c?.[e.value],()=>[w(r)]),d(()=>{n(i,`aria-selected`,t.value===w(r).value),i.disabled=o(),n(i,`title`,w(r).title),l(i,1,`relative z-10 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed
        ${t.value===w(r).value?`text-brand-accent-contrast`:`text-brand-text-secondary hover:text-brand-text-primary`}`),_(a,w(r).label)}),C(`click`,i,()=>t.onChange(w(r).value)),A(e,i)}),D(y),d(()=>{n(y,`aria-label`,t.ariaLabel),l(x,1,`absolute top-0.5 bottom-0.5 bg-brand-accent rounded-full shadow-sm pointer-events-none ${w(m)?`transition-[left,width] duration-200 ease-out`:`transition-none`}`),a(x,`left: ${w(u).left??``}px; width: ${w(u).width??``}px; opacity: ${w(u).opacity??``};`)}),A(e,y),h()}var L,R;function z(){return(z=e((()=>{v(),M(),y(),u(),L=T(`<button type="button" role="tab"> </button>`),R=T(`<div class="relative flex items-center gap-0.5 p-0.5 rounded-full border border-brand-border bg-brand-main/40 shrink-0 select-none" role="tablist"><div aria-hidden="true"></div> <!></div>`),E([`click`])})))()}function B(e,n){g(n,!1),O();var i=K(),a=t(i);G(a,{name:`First selected`,get template(){return H},parameters:{__svelteCsf:{rawCode:`<Tabs
  {...args}
  onChange={(value) => {
    updateArgs(context, { value });
    args.onChange(value);
  }}
/>`}}});var o=r(a,2);G(o,{name:`Middle selected`,args:{value:`discover`},get template(){return H},parameters:{__svelteCsf:{rawCode:`<Tabs
  {...args}
  onChange={(value) => {
    updateArgs(context, { value });
    args.onChange(value);
  }}
/>`}}});var s=r(o,2);{let e=m(()=>({options:U.slice(0,2),value:`all`}));G(s,{name:`Two tabs`,get args(){return w(e)},get template(){return H},parameters:{__svelteCsf:{rawCode:`<Tabs
  {...args}
  onChange={(value) => {
    updateArgs(context, { value });
    args.onChange(value);
  }}
/>`}}})}var c=r(s,2);G(c,{name:`Disabled`,args:{disabled:!0},get template(){return H},parameters:{__svelteCsf:{rawCode:`<Tabs
  {...args}
  onChange={(value) => {
    updateArgs(context, { value });
    args.onChange(value);
  }}
/>`}}}),A(e,i),h()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{o(),v(),M(),re(),F(),z(),oe(),y(),ne(),c(),{fn:V}=__STORYBOOK_MODULE_TEST__,H=(e,t=k,n=k)=>{I(e,x(t,{onChange:e=>{ae(n(),{value:e}),t().onChange(e)}}))},U=[{value:`all`,label:`All`,title:`Every song`},{value:`favourites`,label:`Favourites`,title:`Songs you have rated highly`},{value:`familiar`,label:`Familiar`,title:`Songs you play often`},{value:`discover`,label:`Discover`,title:`Songs you have not played much`},{value:`deep_cuts`,label:`Deep Cuts`,title:`Rarely played songs`}],W={title:`Primitives/Tabs`,component:I,args:{options:U,value:`all`,onChange:V(),ariaLabel:`Fill mode`,disabled:!1},argTypes:{value:{control:`select`,options:U.map(e=>e.value)}}},{Story:G}=P(W),K=T(`<!> <!> <!> <!>`,1),q=ie(B,W),J=[`FirstSelected`,`MiddleSelected`,`TwoTabs`,`Disabled`],Y={name:`First selected`,...q.FirstSelected,tags:[`svelte-csf-v5`]},X={name:`Middle selected`,...q.MiddleSelected,tags:[`svelte-csf-v5`]},Z={name:`Two tabs`,...q.TwoTabs,tags:[`svelte-csf-v5`]},Q={name:`Disabled`,...q.Disabled,tags:[`svelte-csf-v5`]}})))()}$();export{Q as Disabled,Y as FirstSelected,X as MiddleSelected,Z as TwoTabs,J as __namedExportsOrder,W as default};