import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ai as t,An as n,Jr as r,Kn as i,Pr as a,Qn as o,Sn as s,Sr as c,Tr as l,Ur as u,an as d,ar as f,bn as p,cn as m,dr as ee,ei as h,gr as g,hr as _,ir as te,ji as v,qr as y,ri as b,rn as x,rr as S,tr as C,ur as w,vr as T,xn as ne,xr as E,yr as D}from"./iframe-Dv3X0jRS.js";import{t as O}from"./legacy-C61Q1YWT.js";import{i as k,n as A,r as j,t as M}from"./create-runtime-stories-8DgUNl2a.js";import{n as N,t as re}from"./storyArgs-9dLJk1ZX.js";function P(e,t){r(t,!0);let f=d(t,`checked`,15,!1),m=d(t,`indeterminate`,3,!1),h=d(t,`disabled`,3,!1),g=d(t,`class`,3,``),_=u(()=>t.align??(t.description?`start`:`center`));function v(e){f(e.currentTarget.checked),t.onchange?.(f())}var x=R(),w=T(x);p(w);var O=c(w,2),k=e=>{var n=te(),r=D(n);o(r,()=>t.children),S(e,n)},A=e=>{var n=L(),r=T(n),o=e=>{var n=F(),r=E(n,!0);a(()=>C(r,t.label)),S(e,n)};i(r,e=>{t.label&&e(o)});var s=c(r,2),l=e=>{var n=I(),r=E(n,!0);a(()=>C(r,t.description)),S(e,n)};i(s,e=>{t.description&&e(l)}),b(n),S(e,n)};i(O,e=>{t.children?e(k):(t.label||t.description)&&e(A,1)}),b(x),a(()=>{n(x,1,`flex ${l(_)===`start`?`items-start`:`items-center`} gap-2 select-none ${h()?`opacity-50 cursor-not-allowed`:`cursor-pointer`} ${g()??``}`),ne(w,`id`,t.id),s(w,f()),w.indeterminate=m(),w.disabled=h(),n(w,1,`w-4 h-4 rounded accent-brand-accent shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/50 focus-visible:ring-offset-1 focus-visible:ring-offset-brand-main disabled:cursor-not-allowed ${l(_)===`start`?`mt-0.5`:``}`)}),ee(`change`,w,v),S(e,x),y()}var F,I,L,R;function z(){return(z=e((()=>{g(),_(),x(),F=f(`<span class="text-xs text-brand-text-primary"> </span>`),I=f(`<span class="text-xs text-brand-text-secondary leading-relaxed"> </span>`),L=f(`<span class="flex flex-col min-w-0"><!> <!></span>`),R=f(`<label><input type="checkbox"/> <!></label>`),w([`change`])})))()}function B(e,t){r(t,!1),m();var n=G(),i=D(n);W(i,{name:`Unchecked`,get template(){return H},parameters:{__svelteCsf:{rawCode:`<Checkbox
  checked={args.checked}
  onchange={(v) => {
    updateArgs(context, { checked: v });
    args.onchange(v);
  }}
  label={args.label}
  description={args.description}
  disabled={args.disabled}
  indeterminate={args.indeterminate}
/>`}}});var a=c(i,2);W(a,{name:`Checked`,args:{checked:!0},get template(){return H},parameters:{__svelteCsf:{rawCode:`<Checkbox
  checked={args.checked}
  onchange={(v) => {
    updateArgs(context, { checked: v });
    args.onchange(v);
  }}
  label={args.label}
  description={args.description}
  disabled={args.disabled}
  indeterminate={args.indeterminate}
/>`}}});var o=c(a,2);W(o,{name:`Indeterminate`,args:{indeterminate:!0},get template(){return H},parameters:{__svelteCsf:{rawCode:`<Checkbox
  checked={args.checked}
  onchange={(v) => {
    updateArgs(context, { checked: v });
    args.onchange(v);
  }}
  label={args.label}
  description={args.description}
  disabled={args.disabled}
  indeterminate={args.indeterminate}
/>`}}});var s=c(o,2);W(s,{name:`With description`,args:{checked:!0,description:`Also remove synced LRC sidecar files from the album folder.`},get template(){return H},parameters:{__svelteCsf:{rawCode:`<Checkbox
  checked={args.checked}
  onchange={(v) => {
    updateArgs(context, { checked: v });
    args.onchange(v);
  }}
  label={args.label}
  description={args.description}
  disabled={args.disabled}
  indeterminate={args.indeterminate}
/>`}}});var l=c(s,2);W(l,{name:`Disabled`,args:{disabled:!0,checked:!0},get template(){return H},parameters:{__svelteCsf:{rawCode:`<Checkbox
  checked={args.checked}
  onchange={(v) => {
    updateArgs(context, { checked: v });
    args.onchange(v);
  }}
  label={args.label}
  description={args.description}
  disabled={args.disabled}
  indeterminate={args.indeterminate}
/>`}}}),S(e,n),y()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{t(),g(),_(),O(),j(),z(),re(),x(),A(),v(),{fn:V}=__STORYBOOK_MODULE_TEST__,H=(e,t=h,n=h)=>{P(e,{get checked(){return t().checked},onchange:e=>{N(n(),{checked:e}),t().onchange(e)},get label(){return t().label},get description(){return t().description},get disabled(){return t().disabled},get indeterminate(){return t().indeterminate}})},U={title:`Primitives/Checkbox`,component:P,args:{checked:!1,onchange:V(),label:`Include lyrics when cleaning tags`,disabled:!1,indeterminate:!1}},{Story:W}=k(U),G=f(`<!> <!> <!> <!> <!>`,1),K=M(B,U),q=[`Unchecked`,`Checked`,`Indeterminate`,`WithDescription`,`Disabled`],J={name:`Unchecked`,...K.Unchecked,tags:[`svelte-csf-v5`]},Y={name:`Checked`,...K.Checked,tags:[`svelte-csf-v5`]},X={name:`Indeterminate`,...K.Indeterminate,tags:[`svelte-csf-v5`]},Z={name:`With description`,...K.WithDescription,tags:[`svelte-csf-v5`]},Q={name:`Disabled`,...K.Disabled,tags:[`svelte-csf-v5`]}})))()}$();export{Y as Checked,Q as Disabled,X as Indeterminate,J as Unchecked,Z as WithDescription,q as __namedExportsOrder,U as default};