import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{Bt as r,C as i,Ct as a,Dt as o,E as s,En as c,Ft as l,J as u,K as d,Kt as f,O as p,Pt as m,T as h,Ut as g,Vt as _,Wt as v,Xt as y,Yt as b,an as x,at as ee,bn as S,gt as C,kn as w,kt as T,ln as E,on as D,pn as O,qt as k,un as A,vt as j,x as M,yn as N,z as P}from"./chunk-VAS652SN-DqdwuxDH.js";import{t as F}from"./legacy-DPqR0wdp.js";import{i as te,n as ne,r as re,t as ie}from"./create-runtime-stories-Dm3oRaiJ.js";import{n as ae,t as oe}from"./ControlledStory-MLzFpeN6.js";function I(e,t){S(t,!0);let n=i(t,`disabled`,3,!1),r=b({}),s=A(b({left:2,width:0,opacity:0})),c=A(!1);function m(){let e=r[t.value];e&&E(s,{left:e.offsetLeft,width:e.offsetWidth,opacity:1},!0)}j(()=>{let e=()=>m();return window.addEventListener(`resize`,e),()=>{window.removeEventListener(`resize`,e)}}),D(()=>{r[t.value]&&(m(),y(c)||requestAnimationFrame(()=>{E(c,!0)}))});var h=R(),_=g(h),v=k(_,2);ee(v,17,()=>t.options,e=>e.value,(e,i)=>{var s=L(),c=f(s,!0);p(s,(e,t)=>r[t.value]=e,e=>r?.[e.value],()=>[y(i)]),x(()=>{P(s,`aria-selected`,t.value===y(i).value),s.disabled=n(),P(s,`title`,y(i).title),u(s,1,`relative z-10 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed
        ${t.value===y(i).value?`text-brand-accent-contrast`:`text-brand-text-secondary hover:text-brand-text-primary`}`),a(c,y(i).label)}),l(`click`,s,()=>t.onchange(y(i).value)),o(e,s)}),w(h),x(()=>{P(h,`aria-label`,t.ariaLabel),u(_,1,`absolute top-0.5 bottom-0.5 bg-brand-accent rounded-full shadow-sm pointer-events-none ${y(c)?`transition-[left,width] duration-200 ease-out`:`transition-none`}`),d(_,`left: ${y(s).left??``}px; width: ${y(s).width??``}px; opacity: ${y(s).opacity??``};`)}),o(e,h),N()}var L,R;function z(){return(z=e((()=>{_(),r(),M(),C(),L=T(`<button type="button" role="tab"> </button>`),R=T(`<div class="relative flex items-center gap-0.5 p-0.5 rounded-full border border-brand-border bg-brand-main/40 shrink-0 select-none" role="tablist"><div aria-hidden="true"></div> <!></div>`),m([`click`])})))()}function B(e,t){S(t,!1),s();var n=K(),r=v(n);G(r,{name:`First selected`,get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var i=k(r,2);G(i,{name:`Middle selected`,args:{value:`discover`},get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var a=k(i,2);{let e=O(()=>({options:U.slice(0,2),value:`all`}));G(a,{name:`Two tabs`,get args(){return y(e)},get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}var c=k(a,2);G(c,{name:`Disabled`,args:{disabled:!0},get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}}),o(e,n),N()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),_(),r(),F(),re(),z(),ae(),M(),ne(),t(),{fn:V}=__STORYBOOK_MODULE_TEST__,H=(e,t=c,n=c)=>{oe(e,{get args(){return t()},get context(){return n()},children:(e,t=c,n=c)=>{I(e,h(t,{onchange:e=>{n()({value:e}),t().onchange(e)}}))},$$slots:{default:!0}})},U=[{value:`all`,label:`All`,title:`Every song`},{value:`favourites`,label:`Favourites`,title:`Songs you have rated highly`},{value:`familiar`,label:`Familiar`,title:`Songs you play often`},{value:`discover`,label:`Discover`,title:`Songs you have not played much`},{value:`deep_cuts`,label:`Deep Cuts`,title:`Rarely played songs`}],W={title:`Primitives/Tabs`,component:I,args:{options:U,value:`all`,onchange:V(),ariaLabel:`Fill mode`,disabled:!1},argTypes:{value:{control:`select`,options:U.map(e=>e.value)}}},{Story:G}=te(W),K=T(`<!> <!> <!> <!>`,1),q=ie(B,W),J=[`FirstSelected`,`MiddleSelected`,`TwoTabs`,`Disabled`],Y={name:`First selected`,...q.FirstSelected,tags:[`svelte-csf-v5`]},X={name:`Middle selected`,...q.MiddleSelected,tags:[`svelte-csf-v5`]},Z={name:`Two tabs`,...q.TwoTabs,tags:[`svelte-csf-v5`]},Q={name:`Disabled`,...q.Disabled,tags:[`svelte-csf-v5`]}})))()}$();export{Q as Disabled,Y as FirstSelected,X as MiddleSelected,Z as TwoTabs,J as __namedExportsOrder,W as default};