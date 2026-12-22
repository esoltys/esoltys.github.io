import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,C as i,Ct as a,Dn as o,Dt as s,E as c,En as l,Ft as u,In as ee,J as d,K as f,Kt as p,Nn as m,O as h,Pt as g,T as _,Ut as v,Vt as y,Wt as b,Xt as x,Yt as S,at as C,bn as te,gt as ne,hn as w,kt as T,on as E,pn as D,qt as O,sn as k,vt as A,x as j,z as M}from"./chunk-VAS652SN-CLOVDBUS.js";import{t as N}from"./legacy-H6ZjQ9F2.js";import{i as P,n as re,r as F,t as ie}from"./create-runtime-stories-DG3WoCxe.js";import{n as ae,t as oe}from"./ControlledStory-3Zaa8QGk.js";function I(e,t){o(t,!0);let n=i(t,`disabled`,3,!1),r=S({}),c=w(S({left:2,width:0,opacity:0})),m=w(!1);function g(){let e=r[t.value];e&&D(c,{left:e.offsetLeft,width:e.offsetWidth,opacity:1},!0)}A(()=>{let e=()=>g();return window.addEventListener(`resize`,e),()=>{window.removeEventListener(`resize`,e)}}),k(()=>{r[t.value]&&(g(),x(m)||requestAnimationFrame(()=>{D(m,!0)}))});var _=R(),y=v(_),b=O(y,2);C(b,17,()=>t.options,e=>e.value,(e,i)=>{var o=L(),c=p(o,!0);h(o,(e,t)=>r[t.value]=e,e=>r?.[e.value],()=>[x(i)]),E(()=>{M(o,`aria-selected`,t.value===x(i).value),o.disabled=n(),M(o,`title`,x(i).title),d(o,1,`relative z-10 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed
        ${t.value===x(i).value?`text-brand-accent-contrast`:`text-brand-text-secondary hover:text-brand-text-primary`}`),a(c,x(i).label)}),u(`click`,o,()=>t.onchange(x(i).value)),s(e,o)}),ee(_),E(()=>{M(_,`aria-label`,t.ariaLabel),d(y,1,`absolute top-0.5 bottom-0.5 bg-brand-accent rounded-full shadow-sm pointer-events-none ${x(m)?`transition-[left,width] duration-200 ease-out`:`transition-none`}`),f(y,`left: ${x(c).left??``}px; width: ${x(c).width??``}px; opacity: ${x(c).opacity??``};`)}),s(e,_),l()}var L,R;function z(){return(z=e((()=>{y(),r(),j(),ne(),L=T(`<button type="button" role="tab"> </button>`),R=T(`<div class="relative flex items-center gap-0.5 p-0.5 rounded-full border border-brand-border bg-brand-main/40 shrink-0 select-none" role="tablist"><div aria-hidden="true"></div> <!></div>`),g([`click`])})))()}function B(e,t){o(t,!1),c();var n=K(),r=b(n);G(r,{name:`First selected`,get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var i=O(r,2);G(i,{name:`Middle selected`,args:{value:`discover`},get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var a=O(i,2);{let e=te(()=>({options:U.slice(0,2),value:`all`}));G(a,{name:`Two tabs`,get args(){return x(e)},get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}var u=O(a,2);G(u,{name:`Disabled`,args:{disabled:!0},get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}}),s(e,n),l()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),y(),r(),N(),F(),z(),ae(),j(),re(),t(),{fn:V}=__STORYBOOK_MODULE_TEST__,H=(e,t=m,n=m)=>{oe(e,{get args(){return t()},get context(){return n()},children:(e,t=m,n=m)=>{I(e,_(t,{onchange:e=>{n()({value:e}),t().onchange(e)}}))},$$slots:{default:!0}})},U=[{value:`all`,label:`All`,title:`Every song`},{value:`favourites`,label:`Favourites`,title:`Songs you have rated highly`},{value:`familiar`,label:`Familiar`,title:`Songs you play often`},{value:`discover`,label:`Discover`,title:`Songs you have not played much`},{value:`deep_cuts`,label:`Deep Cuts`,title:`Rarely played songs`}],W={title:`Primitives/Tabs`,component:I,args:{options:U,value:`all`,onchange:V(),ariaLabel:`Fill mode`,disabled:!1},argTypes:{value:{control:`select`,options:U.map(e=>e.value)}}},{Story:G}=P(W),K=T(`<!> <!> <!> <!>`,1),q=ie(B,W),J=[`FirstSelected`,`MiddleSelected`,`TwoTabs`,`Disabled`],Y={name:`First selected`,...q.FirstSelected,tags:[`svelte-csf-v5`]},X={name:`Middle selected`,...q.MiddleSelected,tags:[`svelte-csf-v5`]},Z={name:`Two tabs`,...q.TwoTabs,tags:[`svelte-csf-v5`]},Q={name:`Disabled`,...q.Disabled,tags:[`svelte-csf-v5`]}})))()}$();export{Q as Disabled,Y as FirstSelected,X as MiddleSelected,Z as TwoTabs,J as __namedExportsOrder,W as default};