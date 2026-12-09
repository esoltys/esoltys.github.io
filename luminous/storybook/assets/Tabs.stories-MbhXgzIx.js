import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{C as r,Dn as i,Dt as a,E as o,Gt as s,Ht as c,J as l,Jt as u,K as d,Mt as f,Nt as ee,O as p,Rt as m,T as h,Tt as g,Vt as _,Wt as v,_n as y,cn as b,dn as x,gt as te,in as ne,mt as S,qt as C,rn as w,rt as T,sn as E,vn as D,wn as O,x as k,xt as A,z as j,zt as M}from"./chunk-VAS652SN-B0tPWUwQ.js";import{t as N}from"./legacy-H2ZE6CHP.js";import{i as P,n as F,r as re,t as ie}from"./create-runtime-stories-B1QdlfdD.js";import{n as ae,t as oe}from"./ControlledStory-k6o_HlPC.js";function I(e,t){D(t,!0);let n=r(t,`disabled`,3,!1),a=C({}),o=b(C({left:2,width:0,opacity:0})),c=b(!1);function f(){let e=a[t.value];e&&E(o,{left:e.offsetLeft,width:e.offsetWidth,opacity:1},!0)}te(()=>{let e=()=>f();return window.addEventListener(`resize`,e),()=>{window.removeEventListener(`resize`,e)}}),ne(()=>{a[t.value]&&(f(),u(c)||requestAnimationFrame(()=>{E(c,!0)}))});var m=R(),h=_(m),x=s(h,2);T(x,17,()=>t.options,e=>e.value,(e,r)=>{var i=L(),o=v(i,!0);p(i,(e,t)=>a[t.value]=e,e=>a?.[e.value],()=>[u(r)]),w(()=>{j(i,`aria-selected`,t.value===u(r).value),i.disabled=n(),j(i,`title`,u(r).title),l(i,1,`relative z-10 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed
        ${t.value===u(r).value?`text-brand-accent-contrast`:`text-brand-text-secondary hover:text-brand-text-primary`}`),A(o,u(r).label)}),ee(`click`,i,()=>t.onchange(u(r).value)),g(e,i)}),i(m),w(()=>{j(m,`aria-label`,t.ariaLabel),l(h,1,`absolute top-0.5 bottom-0.5 bg-brand-accent rounded-full shadow-sm pointer-events-none ${u(c)?`transition-[left,width] duration-200 ease-out`:`transition-none`}`),d(h,`left: ${u(o).left??``}px; width: ${u(o).width??``}px; opacity: ${u(o).opacity??``};`)}),g(e,m),y()}var L,R;function z(){return(z=e((()=>{M(),m(),k(),S(),L=a(`<button type="button" role="tab"> </button>`),R=a(`<div class="relative flex items-center gap-0.5 p-0.5 rounded-full border border-brand-border bg-brand-main/40 shrink-0 select-none" role="tablist"><div aria-hidden="true"></div> <!></div>`),f([`click`])})))()}function B(e,t){D(t,!1),o();var n=K(),r=c(n);G(r,{name:`First selected`,get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var i=s(r,2);G(i,{name:`Middle selected`,args:{value:`discover`},get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}});var a=s(i,2);{let e=x(()=>({options:U.slice(0,2),value:`all`}));G(a,{name:`Two tabs`,get args(){return u(e)},get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}})}var l=s(a,2);G(l,{name:`Disabled`,args:{disabled:!0},get template(){return H},parameters:{__svelteCsf:{rawCode:`<ControlledStory {args} {context}>
  {#snippet children(props, set)}
    <Tabs
      {...props}
      onchange={(value) => {
        set({ value });
        props.onchange(value);
      }}
    />
  {/snippet}
</ControlledStory>`}}}),g(e,n),y()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),M(),m(),N(),re(),z(),ae(),k(),F(),t(),{fn:V}=__STORYBOOK_MODULE_TEST__,H=(e,t=O,n=O)=>{oe(e,{get args(){return t()},get context(){return n()},children:(e,t=O,n=O)=>{I(e,h(t,{onchange:e=>{n()({value:e}),t().onchange(e)}}))},$$slots:{default:!0}})},U=[{value:`all`,label:`All`,title:`Every song`},{value:`favourites`,label:`Favourites`,title:`Songs you have rated highly`},{value:`familiar`,label:`Familiar`,title:`Songs you play often`},{value:`discover`,label:`Discover`,title:`Songs you have not played much`},{value:`deep_cuts`,label:`Deep Cuts`,title:`Rarely played songs`}],W={title:`Primitives/Tabs`,component:I,args:{options:U,value:`all`,onchange:V(),ariaLabel:`Fill mode`,disabled:!1},argTypes:{value:{control:`select`,options:U.map(e=>e.value)}}},{Story:G}=P(W),K=a(`<!> <!> <!> <!>`,1),q=ie(B,W),J=[`FirstSelected`,`MiddleSelected`,`TwoTabs`,`Disabled`],Y={name:`First selected`,...q.FirstSelected,tags:[`svelte-csf-v5`]},X={name:`Middle selected`,...q.MiddleSelected,tags:[`svelte-csf-v5`]},Z={name:`Two tabs`,...q.TwoTabs,tags:[`svelte-csf-v5`]},Q={name:`Disabled`,...q.Disabled,tags:[`svelte-csf-v5`]}})))()}$();export{Q as Disabled,Y as FirstSelected,X as MiddleSelected,Z as TwoTabs,J as __namedExportsOrder,W as default};