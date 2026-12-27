import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Jt as t,a as n,c as r,l as i,s as a,xt as o}from"./iframe-CmKQlApA.js";import{n as s,t as c}from"./dedent-PcFMyqnX.js";import{n as l,t as u}from"./theme-store-demo-BwCaiyKA.js";function d(e,t){let n=`atom${++m}`,r={toString(){return n}};return typeof e==`function`?r.read=e:(r.init=e,r.read=f,r.write=p),t&&(r.write=t),r}function f(e){return e(this)}function p(e,t,n){return t(this,typeof n==`function`?n(e(this)):n)}var m;function h(){return(h=e((()=>{m=0})))()}function ee(e){return`init`in e}function g(e){return typeof e.write==`function`}function _(e){return!!e.onMount}function v(e){return`v`in e||`e`in e}function y(e){if(`e`in e)throw e.e;return e.v}function b(e){return typeof e?.then==`function`}function te(e){if(!(e instanceof Error))return!1;let t=e.name,n=e.message.toLowerCase();return(t===`RangeError`||t===`InternalError`)&&(n.includes(`call stack`)||n.includes(`too much recursion`)||n.includes(`stack overflow`))}function ne(e,t,n){if(!n.p.has(e)){n.p.add(e);let r=()=>n.p.delete(e);t.then(r,r)}}function x(e,t,n){let r=n.get(e)?.t,i=t.p;if(!r?.size)return i;if(!i.size)return r;let a=new Set(r);for(let e of i)a.add(e);return a}function S(e){return!!e.INTERNAL_onInit}function C(e){let t={get(e){return r(n,t,e)},set(e,...r){return i(n,t,e,...r)},sub(e,r){return a(n,t,e,r)}},n=Object.freeze({a:new WeakMap,m:new WeakMap,i:new WeakMap,c:new Set,q:new Set,Q:new Set,u:new Set,h:{},R:w,W:T,I:E,M:D,e:O,f:k,C:re,r:ie,d:A,w:j,D:M,t:ae,T:oe,v:se,g:ce,s:N,b:P,B:void 0,p:new WeakMap,H:F,A:I,E:[0],...e});L.set(t,n);let r=n.g,i=n.s,a=n.b;return t}var w,T,E,D,O,k,re,ie,A,j,M,ae,oe,se,ce,N,P,F,I,L;function R(){return(R=e((()=>{w=(e,t,n,...r)=>n.read(...r),T=(e,t,n,...r)=>n.write(...r),E=(e,t,n)=>n.INTERNAL_onInit(t),D=(e,t,n,r)=>n.onMount?.(r),O=(e,t,n)=>{let r=e.a,i=r.get(n);if(!i){let a=e.h,o=e.I;i={d:new Map,p:new Set,n:0},r.set(n,i),a.i?.(n),S(n)&&o(e,t,n)}return i},k=(e,t)=>{let n=e.m,r=e.c,i=e.q,a=e.Q,o=e.u,s=e.h,c=e.C,l=e.D;if(!s.f&&!r.size&&!i.size&&!a.size&&!o.size)return;let u=[],d=e=>{try{e()}catch(e){u.push(e)}};do{if(o.size){for(let n of o)l(e,t,n);o.clear(),c(e,t)}s.f&&d(s.f);let u=new Set;for(let e of r){let t=n.get(e)?.l;if(t)for(let e of t)u.add(e)}r.clear();for(let e of a)u.add(e);a.clear();for(let e of i)u.add(e);i.clear();for(let e of u)d(e);r.size&&c(e,t)}while(r.size||a.size||i.size||o.size);if(u.length)throw typeof AggregateError==`function`?AggregateError(u):Object.assign(Error(),{errors:u})},re=(e,t)=>{let n=e.m,r=e.i,i=e.c,a=e.u,o=e.e,s=e.r,c=e.D;if(!i.size)return;let l=[],u=[],d=new WeakSet,f=new WeakSet,p=[],m=[];for(let n of i)p.push(n),m.push(o(e,t,n));for(;p.length;){let i=p.length-1,a=p[i],s=m[i];if(f.has(a))p.pop(),m.pop();else if(d.has(a))r.get(a)===s.n&&(l.push(a),u.push(s)),f.add(a),p.pop(),m.pop();else{d.add(a);for(let r of x(a,s,n))d.has(r)||(p.push(r),m.push(o(e,t,r)))}}for(let n=l.length-1;n>=0;--n){let o=l[n],d=u[n],f=a.has(o);for(let e of d.d.keys())if(e!==o&&i.has(e)){f=!0;break}f&&(r.set(o,d.n),s(e,t,o),a.has(o)&&(c(e,t,o),a.delete(o))),r.delete(o)}},ie=(e,t,n)=>{let r=e.m,i=e.i,a=e.c,o=e.u,s=e.h,c=e.R,l=e.e,u=e.f,d=e.r,f=e.v,p=e.H,m=e.E,h=l(e,t,n),g=m[0];if(v(h)){if(r.has(n)&&i.get(n)!==h.n||h.m===g)return h.m=g,h;let a=!1;for(let[n,r]of h.d)if(d(e,t,n).n!==r){a=!0;break}if(!a)return h.m=g,h}let _=!0,x=!1,S=new Set(h.d.keys()),C=()=>{for(let e of S)h.d.delete(e)&&(x=!0);S.clear()},w=()=>{x&&r.has(n)&&(x=!1,o.add(n),!_&&!a.size&&u(e,t))},T=i=>{if(i===n){let n=l(e,t,i);if(!v(n)){if(ee(i))f(e,t,i,i.init);else throw Error(`no atom init`)}return y(n)}let a=d(e,t,i);try{return y(a)}finally{!S.delete(i)&&!h.d.has(i)&&(x=!0),h.d.set(i,a.n),b(h.v)&&ne(n,h.v,a),r.has(n)&&r.get(i)?.t.add(n),_||w()}},E,D={get signal(){return E||=new AbortController,E.signal}},O=h.n,k=i.get(n)===O;try{let r=c(e,t,n,T,D);if(f(e,t,n,r),b(r)){p(e,t,r,()=>E?.abort());let n=()=>{h.v===r&&C(),w()};r.then(n,n)}else C();return s.r?.(n),h.m=g,h}catch(e){if(te(e))throw e;return delete h.v,h.e=e,++h.n,h.m=g,h}finally{w(),_=!1,h.n!==O&&k&&(i.set(n,h.n),a.add(n),s.c?.(n))}},A=(e,t,n)=>{let r=e.m,i=e.i,a=e.e,o=[n];for(;o.length;){let n=o.pop(),s=a(e,t,n);for(let c of x(n,s,r)){let n=a(e,t,c);i.get(c)!==n.n&&(i.set(c,n.n),o.push(c))}}},j=(e,t,n,r)=>{let i=e.c,a=e.h,o=e.W,s=e.e,c=e.f,l=e.C,u=e.r,d=e.d,f=e.w,p=e.D,m=e.v,h=e.E,g=!0,_=n=>y(u(e,t,n)),v=(r,...o)=>{let u=s(e,t,r);try{if(r===n){if(!ee(r))throw Error(`atom not writable`);let n=u.n,s=o[0];m(e,t,r,s),p(e,t,r),n!==u.n&&(++h[0],i.add(r),d(e,t,r),a.c?.(r));return}return f(e,t,r,o)}finally{g||(l(e,t),c(e,t))}};try{return o(e,t,n,_,v,...r)}finally{g=!1}},M=(e,t,n)=>{let r=e.m,i=e.c,a=e.h,o=e.e,s=e.d,c=e.t,l=e.T,u=o(e,t,n),d=r.get(n);if(d){for(let[r,l]of u.d)if(!d.d.has(r)){let u=o(e,t,r);c(e,t,r).t.add(n),d.d.add(r),l!==u.n&&(i.add(r),s(e,t,r),a.c?.(r))}for(let r of d.d)u.d.has(r)||(d.d.delete(r),l(e,t,r)?.t.delete(n))}},ae=(e,t,n)=>{let r=e.m,i=e.q,a=e.h,o=e.M,s=e.e,c=e.f,l=e.C,u=e.r,d=e.w,f=e.t,p=s(e,t,n),m=r.get(n);if(!m){u(e,t,n);for(let r of p.d.keys())f(e,t,r).t.add(n);m={l:new Set,d:new Set(p.d.keys()),t:new Set},r.set(n,m),g(n)&&_(n)&&i.add(()=>{if(r.get(n)!==m)return;let i=!0,a=(...r)=>{try{return d(e,t,n,r)}finally{i||(l(e,t),c(e,t))}};try{let r=o(e,t,n,a);r&&(m.u=()=>{i=!0;try{r()}finally{i=!1}})}finally{i=!1}}),a.m?.(n)}return m},oe=(e,t,n)=>{let r=e.m,i=e.i,a=e.Q,o=e.h,s=e.e,c=e.T,l=s(e,t,n),u=r.get(n);if(!u||u.l.size)return u;let d=!1;for(let e of u.t)if(r.get(e)?.d.has(n)){d=!0;break}if(d)return u;{u.u&&a.add(u.u),u=void 0,r.delete(n);let d=!1;for(let r of l.d.keys())c(e,t,r)?.t.delete(n),d||=s(e,t,r).p.has(n);d||i.delete(n),o.u?.(n)}},se=(e,t,n,r)=>{let i=e.e,a=e.A,o=i(e,t,n),s=`v`in o,c=o.v;if(b(r))for(let a of o.d.keys())ne(n,r,i(e,t,a));o.v=r,delete o.e,s&&Object.is(c,o.v)||(++o.n,b(c)&&a(e,t,c))},ce=(e,t,n)=>y((0,e.r)(e,t,n)),N=(e,t,n,...r)=>{let i=e.f,a=e.C,o=e.w,s=e.E,c=s[0];try{return o(e,t,n,r)}finally{s[0]!==c&&(a(e,t),i(e,t))}},P=(e,t,n,r)=>{let i=e.f,a=e.C,o=e.t,s=e.T,c=o(e,t,n).l;return c.add(r),a(e,t),i(e,t),()=>{c.delete(r),s(e,t,n),a(e,t),i(e,t)}},F=(e,t,n,r)=>{let i=e.p,a=i.get(n);if(!a){a=new Set,i.set(n,a);let e=()=>i.delete(n);n.then(e,e)}a.add(r)},I=(e,t,n)=>{e.p.get(n)?.forEach(e=>e())},L=new WeakMap})))()}function le(){return z?z():C()}var z;function B(){return(B=e((()=>{R()})))()}var V,H;function U(){return(U=e((()=>{V=e=>{let t,n=new Set,r=(e,r)=>{let i=typeof e==`function`?e(t):e;if(!Object.is(i,t)){let e=t;t=r??(typeof i!=`object`||!i)?i:Object.assign({},t,i),n.forEach(n=>n(t,e))}},i=()=>t,a={setState:r,getState:i,getInitialState:()=>o,subscribe:e=>(n.add(e),()=>n.delete(e))},o=t=e(r,i,a);return a},H=(e=>e?V(e):V)})))()}function ue(e,t=50){let n=e,r=[];return{async read(){return new Promise(e=>{setTimeout(()=>e(n??void 0),t)})},async write(e){return new Promise(i=>{setTimeout(()=>{n=e??void 0;for(let t of r)t(e??void 0);i()},t)})},subscribe(e){return r.push(e),()=>{let t=r.indexOf(e);t!==-1&&r.splice(t,1)}}}}function de(e){let t=H(()=>({entry:e}));return{store:{read:()=>t.getState().entry,write:e=>t.setState({entry:e??void 0}),subscribe:e=>t.subscribe((t,n)=>{t.entry!==n?.entry&&e(t.entry??void 0)})},zustandStore:t}}function fe(e){let t=d(e),n=le();return n.set(t,e),{read:()=>n.get(t),write:e=>n.set(t,e??void 0),subscribe:e=>n.sub(t,()=>e(n.get(t)??void 0))}}var W,G,K,q,J,Y,X,Z,Q,$,pe;function me(){return(me=e((()=>{a(),s(),h(),B(),W=t(),U(),l(),G=o(),{expect:K,userEvent:q,waitFor:J}=__STORYBOOK_MODULE_TEST__,Y={title:`theme/Use Cases`,tags:[`version:1.0`],render:()=>(0,G.jsx)(G.Fragment,{})},X={current:`theme-current`,next:`theme-next`,grayscale:`theme-grayscale`,"high-contrast":`theme-high-contrast`},Z={tags:[`use-case`],parameters:n({description:{story:`Theme store that simulates a backend API with async read/write and subscribe. Same pattern would work with axios or fetch.`}}),loaders:[async()=>({store:ue(void 0,10)})],decorators:[i({content:(0,G.jsx)(`p`,{children:`Theme store that simulates a backend API with async read/write and subscribe. No real HTTP; same pattern would work with axios or fetch.`})}),r({source:c`
                const store = createBackendStore(undefined, 50)
                const theme = await store.read()
                await store.write(themeEntry(themes, 'grayscale'))
            `})],render:(e,{loaded:{store:t}})=>(0,G.jsx)(u,{store:t,themes:X,setThemeKeys:[`current`,`grayscale`],"data-testid":`with-backend-demo`}),play:async({canvas:e})=>{let t=`with-backend-demo`,n=()=>e.getByTestId(`${t}-observe-theme`),r=()=>e.getByTestId(`${t}-observe-value`),i=()=>e.getByTestId(`${t}-read-theme`),a=()=>e.getByTestId(`${t}-read-value`),o=()=>e.getByTestId(`${t}-btn-read`);await J(async()=>{await K(n()).toHaveTextContent(/current|\(undefined\)/)}),await q.click(e.getByTestId(`${t}-btn-write-grayscale`)),await J(async()=>{await K(n()).toHaveTextContent(`grayscale`),await K(r()).toHaveTextContent(`theme-grayscale`)}),await q.click(o()),await J(async()=>{await K(i()).toHaveTextContent(`grayscale`),await K(a()).toHaveTextContent(`theme-grayscale`)}),await q.click(e.getByTestId(`${t}-btn-write-current`)),await J(async()=>{await K(n()).toHaveTextContent(`current`),await K(r()).toHaveTextContent(`theme-current`)}),await q.click(o()),await J(async()=>{await K(i()).toHaveTextContent(`current`),await K(a()).toHaveTextContent(`theme-current`)})}},Q={tags:[`use-case`],parameters:n({description:{story:`Theme store backed by Zustand vanilla store. read/write/subscribe map to getState/setState/subscribe.`}}),decorators:[i({content:(0,G.jsx)(`p`,{children:`Theme store backed by Zustand vanilla store. read/write/subscribe map to getState/setState/subscribe.`})}),r({source:c`
                const { store } = createZustandThemeStore(undefined)
                const theme = store.read()
                store.write(themeEntry(themes, 'grayscale'))
            `})],render:()=>{let{store:e}=(0,W.useMemo)(()=>de(void 0),[]);return(0,G.jsx)(u,{store:e,themes:X,setThemeKeys:[`current`,`grayscale`],"data-testid":`with-zustand-demo`})},play:async({canvas:e})=>{let t=`with-zustand-demo`;await q.click(e.getByTestId(`${t}-btn-write-grayscale`)),await J(()=>K(e.getByTestId(`${t}-observe-theme`)).toHaveTextContent(`grayscale`)),await K(e.getByTestId(`${t}-observe-value`)).toHaveTextContent(`theme-grayscale`),await q.click(e.getByTestId(`${t}-btn-read`)),await J(()=>K(e.getByTestId(`${t}-read-theme`)).toHaveTextContent(`grayscale`))}},$={tags:[`use-case`],parameters:n({description:{story:`Theme store backed by Jotai. read/write/subscribe map to store.get/set/sub on a theme atom.`}}),decorators:[i({content:(0,G.jsx)(`p`,{children:`Theme store backed by Jotai. read/write/subscribe map to store.get/set/sub on a theme atom.`})}),r({source:c`
                const store = createJotaiThemeStore(undefined)
                const theme = store.read()
                store.write(themeEntry(themes, 'grayscale'))
            `})],render:()=>{let e=(0,W.useMemo)(()=>fe(void 0),[]);return(0,G.jsx)(u,{store:e,themes:X,setThemeKeys:[`current`,`grayscale`],"data-testid":`with-jotai-demo`})},play:async({canvas:e})=>{let t=`with-jotai-demo`;await q.click(e.getByTestId(`${t}-btn-write-grayscale`)),await J(()=>K(e.getByTestId(`${t}-observe-theme`)).toHaveTextContent(`grayscale`)),await K(e.getByTestId(`${t}-observe-value`)).toHaveTextContent(`theme-grayscale`),await q.click(e.getByTestId(`${t}-btn-read`)),await J(()=>K(e.getByTestId(`${t}-read-theme`)).toHaveTextContent(`grayscale`))}},pe=[`WithBackendStore`,`WithZustand`,`WithJotai`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['use-case'],
  parameters: defineDocsParam({
    description: {
      story: 'Theme store that simulates a backend API with async read/write and subscribe. Same pattern would work with axios or fetch.'
    }
  }),
  loaders: [async () => {
    const store = createBackendStore(undefined, 10);
    return {
      store
    };
  }],
  decorators: [withStoryCard({
    content: <p>
                    Theme store that simulates a backend API with async read/write and subscribe. No real
                    HTTP; same pattern would work with axios or fetch.
                </p>
  }), showSource({
    source: dedent\`
                const store = createBackendStore(undefined, 50)
                const theme = await store.read()
                await store.write(themeEntry(themes, 'grayscale'))
            \`
  })],
  render: (_, {
    loaded: {
      store
    }
  }) => {
    return <ThemeStoreDemo store={store} themes={themes} setThemeKeys={['current', 'grayscale']} data-testid="with-backend-demo" />;
  },
  play: async ({
    canvas
  }) => {
    const base = 'with-backend-demo';
    const observeTheme = () => canvas.getByTestId(\`\${base}-observe-theme\`);
    const observeValue = () => canvas.getByTestId(\`\${base}-observe-value\`);
    const readTheme = () => canvas.getByTestId(\`\${base}-read-theme\`);
    const readValue = () => canvas.getByTestId(\`\${base}-read-value\`);
    const btnRead = () => canvas.getByTestId(\`\${base}-btn-read\`);
    const btnWriteCurrent = () => canvas.getByTestId(\`\${base}-btn-write-current\`);
    const btnWriteGrayscale = () => canvas.getByTestId(\`\${base}-btn-write-grayscale\`);

    // Initial observed state (undefined when store is empty)
    await waitFor(async () => {
      await expect(observeTheme()).toHaveTextContent(/current|\\(undefined\\)/);
    });

    // Set grayscale and verify observed updates
    await userEvent.click(btnWriteGrayscale());
    await waitFor(async () => {
      await expect(observeTheme()).toHaveTextContent('grayscale');
      await expect(observeValue()).toHaveTextContent('theme-grayscale');
    });

    // Read theme (one-time) and verify it matches current store
    await userEvent.click(btnRead());
    await waitFor(async () => {
      await expect(readTheme()).toHaveTextContent('grayscale');
      await expect(readValue()).toHaveTextContent('theme-grayscale');
    });

    // Set current and verify observed updates
    await userEvent.click(btnWriteCurrent());
    await waitFor(async () => {
      await expect(observeTheme()).toHaveTextContent('current');
      await expect(observeValue()).toHaveTextContent('theme-current');
    });

    // Read theme again and verify it shows current
    await userEvent.click(btnRead());
    await waitFor(async () => {
      await expect(readTheme()).toHaveTextContent('current');
      await expect(readValue()).toHaveTextContent('theme-current');
    });
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: ['use-case'],
  parameters: defineDocsParam({
    description: {
      story: 'Theme store backed by Zustand vanilla store. read/write/subscribe map to getState/setState/subscribe.'
    }
  }),
  decorators: [withStoryCard({
    content: <p>
                    Theme store backed by Zustand vanilla store. read/write/subscribe map to
                    getState/setState/subscribe.
                </p>
  }), showSource({
    source: dedent\`
                const { store } = createZustandThemeStore(undefined)
                const theme = store.read()
                store.write(themeEntry(themes, 'grayscale'))
            \`
  })],
  render: () => {
    const {
      store
    } = useMemo(() => createZustandThemeStore(undefined), []);
    return <ThemeStoreDemo store={store} themes={themes} setThemeKeys={['current', 'grayscale']} data-testid="with-zustand-demo" />;
  },
  play: async ({
    canvas
  }) => {
    const base = 'with-zustand-demo';
    await userEvent.click(canvas.getByTestId(\`\${base}-btn-write-grayscale\`));
    await waitFor(() => expect(canvas.getByTestId(\`\${base}-observe-theme\`)).toHaveTextContent('grayscale'));
    await expect(canvas.getByTestId(\`\${base}-observe-value\`)).toHaveTextContent('theme-grayscale');
    await userEvent.click(canvas.getByTestId(\`\${base}-btn-read\`));
    await waitFor(() => expect(canvas.getByTestId(\`\${base}-read-theme\`)).toHaveTextContent('grayscale'));
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  tags: ['use-case'],
  parameters: defineDocsParam({
    description: {
      story: 'Theme store backed by Jotai. read/write/subscribe map to store.get/set/sub on a theme atom.'
    }
  }),
  decorators: [withStoryCard({
    content: <p>
                    Theme store backed by Jotai. read/write/subscribe map to store.get/set/sub on a theme
                    atom.
                </p>
  }), showSource({
    source: dedent\`
                const store = createJotaiThemeStore(undefined)
                const theme = store.read()
                store.write(themeEntry(themes, 'grayscale'))
            \`
  })],
  render: () => {
    const store = useMemo(() => createJotaiThemeStore(undefined), []);
    return <ThemeStoreDemo store={store} themes={themes} setThemeKeys={['current', 'grayscale']} data-testid="with-jotai-demo" />;
  },
  play: async ({
    canvas
  }) => {
    const base = 'with-jotai-demo';
    await userEvent.click(canvas.getByTestId(\`\${base}-btn-write-grayscale\`));
    await waitFor(() => expect(canvas.getByTestId(\`\${base}-observe-theme\`)).toHaveTextContent('grayscale'));
    await expect(canvas.getByTestId(\`\${base}-observe-value\`)).toHaveTextContent('theme-grayscale');
    await userEvent.click(canvas.getByTestId(\`\${base}-btn-read\`));
    await waitFor(() => expect(canvas.getByTestId(\`\${base}-read-theme\`)).toHaveTextContent('grayscale'));
  }
}`,...$.parameters?.docs?.source}}}})))()}me();export{Z as WithBackendStore,$ as WithJotai,Q as WithZustand,pe as __namedExportsOrder,Y as default};