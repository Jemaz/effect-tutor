(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e,t,n,r,i,a,o,s,c,l,u=Symbol.for(`pv`),d={},f=[],p=/^m(i|n|o|s|text|space)$/,m=Array.isArray,h=f.slice,g=Object.assign;function _(e){e&&e.parentNode&&e.remove()}function v(n,r,i,a,o){var s={type:n,props:r,key:i,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:u,__v:o||++t,__i:-1,__u:0};return!o&&e.vnode&&e.vnode(s),s}function y(e){return e.children}function b(e,t){this.props=e,this.context=t,this.__g=0}function x(e,t){if(t==null)return e.__&&x(e.__,e.__i+1);for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;return typeof e.type!=`function`||e.props.__P?null:x(e)}function S(t){var n,r=t.__v,i=r.__e,a=[],o=[],s=t.__P;s&&((n=g({constructor:u},r)).__v=r.__v+1,e.vnode&&e.vnode(n),j(s,n,r,t.__n,s.namespaceURI,32&r.__u?[i]:null,a,i||x(r),32&r.__u,o),n.__v=r.__v,n.__.__k[n.__i]=n,N(a,n,o),r.__=r.__e=null,n.__e!=i&&C(n))}function C(e){if((e=e.__)&&e.__c&&!e.props.__P)return e.__e=null,e.__k.some(function(t){return t&&(e.__e=t.__e)}),C(e)}function w(t){(8&t.__g||(t.__g|=8,n.push(t),i++))&&r==e.debounceRendering||((r=e.debounceRendering)||queueMicrotask)(T)}function T(){try{for(var e,t=1;n.length;)n.length>t&&n.sort(a),e=n.shift(),t=n.length,8&e.__g&&S(e)}finally{(i=n.length)&&(r||queueMicrotask)(T)}}function ee(e,t,n,r,i,a,o,s,c,l,u){var p,m,h,g,_,v,y=r.__k||f,b=t.length;for(c=E(n,t,y,c,b),p=0;p<b;p++)(h=n.__k[p])!=null&&(m=~h.__i&&y[h.__i]||d,h.__i=p,v=j(e,h,m,i,a,o,s,c,l,u),g=h.__e,(m.ref!=h.ref||8&m.__u)&&(m.ref&&P(m.ref,null,h,m),h.ref&&u.push(h.ref,h.__c||g,h)),_||=g,4&h.__u?(c=D(h,c,e,!m.__v),m.__e&&(m.__e=null)):typeof h.type==`function`&&v!==void 0?c=v:g&&(c=g.nextSibling),h.__u&=-21);return n.__e=_,c}function E(e,t,n,r,i){var a,o,s,c,l,d,f,p,h,g=n.length,_=g,b=0,S=0,C=e.__k=Array(i);for(a=0;a<i;a++)(o=t[a])!=null&&typeof o!=`boolean`&&typeof o!=`function`?(typeof o!=`object`||o.constructor===String?o=C[a]=v(null,o):m(o)?o=C[a]=v(y,{children:o}):o.constructor===u&&o.__b?o=C[a]=v(o.type,o.props,o.key,o.ref,o.__v):C[a]=o,c=a+b,o.__=e,o.__b=e.__b+1,s=null,~(l=o.__i=O(o,n,c,_))&&(_--,(s=n[l])&&(s.__u|=2)),s&&s.__v?(o.__u|=16,l==c-1?b--:l==c+1?b++:l!=c&&(l>c?b--:b++,S=1)):(~l||(i>g?b--:i<g&&b++),typeof o.type!=`function`&&(o.__u|=4))):C[a]=null;if(S){for(d=[],f=[],a=0;a<i;a++)if((o=C[a])&&16&o.__u){for(b=0,p=d.length;b<p;)d[h=b+p>>1]<o.__i?b=h+1:p=h;d[b]=o.__i,f[a]=b+1}for(b=d.length;a--;)f[a]&&(f[a]==b?b--:C[a].__u|=4)}if(_)for(a=0;a<g;a++)!(s=n[a])||2&s.__u||(s.__e==r&&(r=x(s)),ie(s,s));return r}function D(e,t,n,r){var i,a,o,s;if(typeof e.type==`function`){if(e.props.__P)return t;if(i=e.__k)for(a=0;a<i.length;a++)i[a]&&(i[a].__=e,t=D(i[a],t,n,!1));return t}for(t&&!t.parentNode&&(t=x(e))&&!t.parentNode&&(t=null),o=e.__e,s=t;s&&s.nodeType==8;)s=s.nextSibling;for(o!=s&&(!r&&n.moveBefore&&o.parentNode?n.moveBefore(o,t):n.insertBefore(o,t||null)),t=o;(t&&=t.nextSibling)&&t.nodeType==8&&!t.data.startsWith(`$s`););return t}function O(e,t,n,r){var i,a=e.key,o=e.type,s=t[n],c=s&&!(2&s.__u);if(s===null&&a==null||c&&a==s.key&&o==s.type)return n;if(r>+!!c){for(i=n-1;i>=0;i--)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i;for(i=n+1;i<t.length;i++)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i}return-1}function k(e,t,n){n??=``,t[0]==`-`?e.setProperty(t,n):e[t]=n}function A(e,t,n,r,i){var a,o;if(t==`style`){if(typeof n==`string`)e.style.cssText=n;else{if(typeof r==`string`&&(e.style.cssText=r=``),r)for(t in r)n&&t in n||k(e.style,t);if(n)for(t in n)r&&n[t]==r[t]||k(e.style,t,n[t])}}else if(t[0]==`o`&&t[1]==`n`)typeof n!=`function`&&(n=null),typeof r!=`function`&&(r=null),(e.__e||={})[t]=n,n&&r||(o=l[t]||(l[t]=te(t)),(e.__a||={})[t]=c,a=t!=(t=t.replace(s,`$1`)),(t=t.slice(2))[0]<`a`&&(t=t.toLowerCase()),n?e.addEventListener(t,o,a):e.removeEventListener(t,o,a));else{if(i==`http://www.w3.org/2000/svg`)t=t.replace(/xlink(H|:h)/,`h`).replace(/sName$/,`s`);else if(t!=`width`&&t!=`height`&&t!=`href`&&t!=`list`&&t!=`form`&&t!=`tabIndex`&&t!=`download`&&t!=`rowSpan`&&t!=`colSpan`&&t!=`role`&&t!=`popover`&&t in e)try{e[t]=n??``;return}catch{}if(typeof n==`function`)return;n==null||!1===n&&t[4]!=`-`?e.removeAttribute(t):e.setAttribute(t,t==`popover`&&n==1?``:n)}}function te(t){return function(n){var r=this.__e;if(r){if(r=r[t],n[o]==null)n[o]=c++;else if(n[o]<this.__a[t])return;return r(e.event?e.event(n):n)}}}function j(t,n,r,i,a,o,s,c,l,d){var p,h,v,S,C,w,T,E,D,O,k,A,te,j,N,P,F,I,L=n.type;if(n.constructor!==u)return null;128&r.__u&&(l=32&r.__u,p=r.__c.__z)&&(n.__u|=l,h=o=[],p.nodeType==8?c=M(p,o):o.push(p),c=o[0]||c),(p=e.__b)&&p(n);e:if(typeof L==`function`){v=s.length;try{if(E=n.props,D=(p=L.prototype)&&p.render,O=(p=L.contextType)&&i[p.__c],k=p?O?O.props.value:p.__:i,(S=r.__c)?(n.__c=S,2&S.__g&&(S.__g|=1)):(D?n.__c=S=new L(E,k):(n.__c=S=new b(E,k),S.constructor=L,S.render=ae),O&&O.sub(S),S.state||(S.state={}),S.__n=i,S.__g|=8,S.__h=[],S.__k=[]),D&&(S.__s||(S.__s=S.state),L.getDerivedStateFromProps&&(S.__s==S.state&&(S.__s=g({},S.__s)),g(S.__s,L.getDerivedStateFromProps(E,S.__s)))),C=S.props,w=S.state,S.__v=n,r.__c){if(E!==C&&D&&!L.getDerivedStateFromProps&&S.componentWillReceiveProps&&S.componentWillReceiveProps(E,k),n.__v==r.__v&&!(8&S.__g)||!(4&S.__g)&&S.shouldComponentUpdate&&!1===S.shouldComponentUpdate(E,S.__s,k)){n.__v!=r.__v&&(S.props=E,S.state=S.__s,S.__g&=-9),n.__e=r.__e,n.__k=r.__k,n.__k.some(function(e){e&&(e.__=n)}),f.push.apply(S.__h,S.__k),S.__k=[],S.__h.length&&s.push(S),c=x(r);break e}S.componentWillUpdate&&S.componentWillUpdate(E,S.__s,k),D&&S.componentDidUpdate&&S.__h.push(function(){S.componentDidUpdate(C,w,T)})}else D&&!L.getDerivedStateFromProps&&S.componentWillMount&&S.componentWillMount(),D&&S.componentDidMount&&S.__h.push(S.componentDidMount);S.context=k,S.props=E,S.__P=t,S.__g&=-5,A=e.__r,te=D?25:0;do S.__g&=-9,A&&A(n),p=S.render(S.props,S.state=S.__s,S.context);while(8&S.__g&&++te<25);D&&(f.push.apply(S.__h,S.__k),S.__k=[]),S.state=S.__s,S.getChildContext&&(i=g({},i,S.getChildContext())),D&&r.__c&&S.getSnapshotBeforeUpdate&&(T=S.getSnapshotBeforeUpdate(C,w)),j=p&&p.type===y&&p.key==null?p.props.children:p,E.__P&&(p=c,a=(t=E.__P).namespaceURI,l=o=null,r.props&&r.props.__P!=t&&(r.__k.some(function(e){e&&ie(e,e)}),r.__k=null),c=r.__k?x(r,0):null),c=ee(t,m(j)?j:[j],n,r,i,a,o,s,c,l,d),E.__P&&(n.__e=null,c=p),n.__u&=-161,h&&h.some(_),S.__h.length&&s.push(S),1&S.__g&&(S.__g&=-4)}catch(t){if(s.length=v,n.__v=null,l||o){if(t&&t.then){if(n.__u|=128|l,o){for(~(F=o.indexOf(c||void 0))||(F=o.length);(I=o[F-1])&&I.nodeType==8;)F--;for(;F<o.length;F++)if(I=o[F]){if(o[F]=null,N){if(I==P)break}else{if(I.nodeType!=8)break;I.data.startsWith(`$s`)&&(P=M(N=I))}}}if(!N){for(;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;N=c}(p=M(N=n.__c.__z||(n.__c.__z=N)))?(n.__e=N,c=p):n.__e=c,c&&=c.nextSibling}else o&&o.some(_)}else n.__e=r.__e;n.__k||=r.__k||[],t&&t.then||ne(n),e.__e(t,n,r)}}else c=n.__e=re(r.__e,n,r,i,a,o,s,l,d,t);return(p=e.diffed)&&p(n),c}function M(e,t){if(e&&e.nodeType==8&&e.data.startsWith(`$s`))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith(`$s`))n++;else if(e.data.startsWith(`/$s`)&&!--n)return e}t&&t.push(e)}}function ne(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(ne))}function N(t,n,r){for(var i=0;i<r.length;)P(r[i++],r[i++],r[i++]);e.__c&&e.__c(n,t),t.some(function(n){try{t=n.__h,n.__h=[],t.some(function(e){e.call(n)})}catch(t){e.__e(t,n.__v)}})}function re(t,n,r,i,a,o,s,c,l,u){var f,g,v,y,b,S,C,w,T=r.props||d,E=n.props,D=n.type;if(D==`svg`?a=`http://www.w3.org/2000/svg`:D==`math`?a=`http://www.w3.org/1998/Math/MathML`:a||=`http://www.w3.org/1999/xhtml`,o){for(f=0;f<o.length;f++)if((b=o[f])&&(D?b.localName==D:b.nodeType==3)){t=b,o[f]=null;break}}if(!t){if(w=u.ownerDocument||document,!D)return w.createTextNode(E);t=w.createElementNS(a,D,E.is?E:u),c&&=(e.__m&&e.__m(n,o),!1),o=null}if(D){if(u=D==`template`&&t.content||t,o=D==`textarea`&&E.defaultValue!=null?null:o&&h.call(u.childNodes),!c&&o)for(T={},f=0;f<t.attributes.length;f++)T[(b=t.attributes[f]).name]=b.value;for(f in T)b=T[f],f==`dangerouslySetInnerHTML`?v=b:f==`children`||f in E||f==`value`&&`defaultValue`in E||f==`checked`&&`defaultChecked`in E||A(t,f,null,b,a);for(f in E)b=E[f],f==`children`?y=b:f==`dangerouslySetInnerHTML`?g=b:f==`value`?S=b:f==`checked`?C=b:c&&typeof b!=`function`||T[f]===b||A(t,f,b,T[f],a);g?(c||v&&(g.__html==v.__html||g.__html==t.innerHTML)||(t.innerHTML=g.__html),n.__k=[]):(v&&(t.textContent=``),(D==`foreignObject`||a==`http://www.w3.org/1998/Math/MathML`&&p.test(D))&&(a=`http://www.w3.org/1999/xhtml`),ee(u,m(y)?y:[y],n,r,i,a,o,s,o?o[0]:r.__k&&x(r,0),c,l),o&&o.some(_)),c&&D!=`textarea`||(f=`value`,D==`progress`&&S==null?t.removeAttribute(f):S==null||S===t[f]&&(D!=`progress`||S)||A(t,f,S,T[f],a),f=`checked`,C!=null&&C!=t[f]&&A(t,f,C,T[f],a))}else T===E||c&&t.data==E||(t.data=E);return t}function P(t,n,r,i){try{typeof t==`function`?n?n.__x=t(n)||1:(i&&=i.__c||i.__e)&&(n=i.__x)&&(i.__x=null,typeof n==`function`?n():t(null)):t.current=n}catch(t){e.__e(t,r)}}function ie(t,n,r){var i,a,o,s;if(e.unmount&&e.unmount(t),!(i=t.ref)||i.current&&i.current!=t.__e||P(i,null,n,t),i=t.__c){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(t){e.__e(t,n)}i.__P=i.__n=null}if(i=t.__k)for(s=0;s<i.length;s++)i[s]&&ie(i[s],n,typeof t.type!=`function`||r&&!t.props.__P);!r&&(i=t.__c)&&(i=i.__z)&&(a=M(i,o=[]))&&(i==t.__e&&o.some(_),_(a),_(i)),r||_(t.__e),t.__e=t.__c=t.__=null}function ae(e,t,n){return this.constructor(e,n)}function F(t,n){var r,i,a,o;e.__&&e.__(t,n),n.nodeType==9&&(n=n.documentElement),i=(r=t&&32&t.__u)?null:n.__k,n.__k=v(y,{children:[t]}),a=[],o=[],j(n,n.__k,i||d,d,n.namespaceURI,i?null:n.firstChild?h.call(n.childNodes):null,a,i?i.__e:n.firstChild,r,o),N(a,n.__k,o),n.__k.props.children=null}e={__e:function(e,t,n,r){for(var a,o,s;t=t.__;)if((a=t.__c)&&!(1&a.__g)){a.__g|=4;try{if((s=(o=a.constructor)&&o.getDerivedStateFromError)&&a.setState(o.getDerivedStateFromError(e)),a.componentDidCatch&&(a.componentDidCatch(e,r||{}),s=1),s&&8&a.__g)return void(a.__g|=2)}catch(t){e=t}}throw i=0,e}},t=0,b.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=g({},this.state)),typeof e==`function`&&(e=e(g({},n),this.props)),e&&(g(n,e),this.__v&&(t&&this.__k.push(t),w(this)))},b.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),w(this))},b.prototype.render=y,n=[],i=0,a=function(e,t){return e.__v.__b-t.__v.__b},o=Symbol(),s=/(PointerCapture)$|Capture$/i,c=0,l={};var I={branch:`core`,subskills:[{id:`core-effect`,branch:`core`,title:`The Effect type`,why:"Every Effect API returns or consumes `Effect<A, E, R>`, so reading its three channels and knowing when it runs is the base for everything else.",order:1,prereqs:[]},{id:`core-errors`,branch:`core`,title:`Typed errors`,why:`Effect splits failures into expected errors that the type tracks and defects that it does not, and every recovery API follows that split.`,order:2,prereqs:[`core-effect`]},{id:`core-services`,branch:`core`,title:`Services and Layers`,why:"Dependency injection in Effect is checked by the compiler: the `R` channel lists what a program needs, and Layers are the typed recipes that build it.",order:3,prereqs:[`core-effect`,`core-errors`]},{id:`core-resources`,branch:`core`,title:`Scopes and resources`,why:"Scope gives every resource a typed lifetime, so files, pools and background fibers are released on success, failure and interruption without `try/finally`.",order:4,prereqs:[`core-effect`,`core-errors`,`core-services`]},{id:`core-concurrency`,branch:`core`,title:`Fibers and concurrency`,why:`Fibers give you cancellable, supervised concurrency, so races, timeouts and background work clean up after themselves, which Promises cannot do.`,order:5,prereqs:[`core-effect`,`core-errors`,`core-resources`]}],lessons:[{id:`core-effect-l01`,subskill:`core-effect`,concept:`laziness`,title:`An Effect is a description with three channels`,body:"`Effect<A, E, R>` is an immutable value that **describes** a workflow. Creating it performs no work. `A` is the success value, `E` is the expected (typed) error, and `R` is the set of services the workflow still needs. Bridge: it is a lazy `() => Promise<A>` with a typed failure and a typed dependency set, so reader + either + async in one type. Work starts only when a `run*` function executes the value, and each run executes the description again. All three parameters are covariant and default to `never`, so `Effect<number>` cannot fail in a typed way and needs nothing.",code:`import { Effect } from "effect"

// Nothing is printed by this line.
const hello = Effect.sync(() => console.log("hello"))

// Each run executes the description again.
Effect.runSync(hello)
Effect.runSync(hello)
`,vocab:[`Effect<A, E, R>`,`E (error channel)`,`R (requirements channel)`],check:{typecheck:!0,expectedOutput:`hello
hello`},source:`packages/effect/src/Effect.ts:7`},{id:`core-effect-l02`,subskill:`core-effect`,concept:`constructors`,title:`Constructors decide which channel a failure lands in`,body:"`Effect.succeed(value)` wraps a value you already have; its argument is evaluated at once, as in any JS call. `Effect.sync(thunk)` defers a side effect that must not throw: a throw becomes a **defect**, which is outside `E`. `Effect.try({ try, catch })` is for code that may throw: `catch` maps the thrown value into `E`. `Effect.promise` and `Effect.tryPromise` are the same pair for async code: a rejection is a defect in the first and a typed error in the second. `Effect.fail(e)` puts `e` in `E` directly.",code:`import { Effect } from "effect"

class ParseError {
  readonly _tag = "ParseError"
}

// Effect<unknown, ParseError>
export const parse = (input: string) =>
  Effect.try({
    try: () => JSON.parse(input) as unknown,
    catch: () => new ParseError()
  })

// Effect<Response, string>
export const get = (url: string) =>
  Effect.tryPromise({
    try: () => fetch(url),
    catch: (cause) => "network: " + String(cause)
  })
`,vocab:[`Effect.sync`,`Effect.tryPromise`],check:{typecheck:!0},source:`packages/effect/src/Effect.ts:1145`},{id:`core-effect-l03`,subskill:`core-effect`,concept:`running`,title:`Run at the edge of the program`,body:"A `run*` function turns the description into work. `Effect.runPromise` returns a `Promise<A>` that rejects on failure. `Effect.runPromiseExit` resolves with an `Exit` instead of rejecting. `Effect.runSync` returns `A` directly and throws if the effect fails or does async work. `Effect.runFork` starts a fiber and returns its handle. Every `run*` function accepts only `R = never`, so all services must be provided first. For a process entrypoint, prefer `NodeRuntime.runMain` from `@effect/platform-node` (or `BunRuntime.runMain`): it adds SIGINT/SIGTERM handling, exit codes and error reporting.",vocab:[`Effect.runPromise`],source:`migration/fiber-keep-alive.md:65`},{id:`core-effect-l04`,subskill:`core-effect`,concept:`gen`,title:`Effect.gen and Effect.fn`,body:'`Effect.gen(function*() { ... })` lets you write sequential code like `async`/`await`. `yield* effect` runs the effect and gives you its `A`; a failure stops the generator at that line. The result type unions the `E` and `R` of every yielded effect. An effect that you create but do not `yield*` never runs. For a reusable function, use `Effect.fn("name")(function*(args) { ... })`: it returns a function that produces an Effect, adds a tracing span called `name`, and improves stack traces. `Effect.fnUntraced` is the same without the span.',code:`import { Effect } from "effect"

export const double = Effect.fn("double")(
  function*(n: number) {
    yield* Effect.log("doubling", n)
    return n * 2
  }
)

// Effect<number>
export const program = Effect.gen(function*() {
  const a = yield* double(2)
  const b = yield* double(a)
  return a + b
})
`,vocab:[`Effect.gen`,`Effect.fn`],check:{typecheck:!0},source:`ai-docs/src/01_effect/01_basics/02_effect-fn.ts:4`},{id:`core-errors-l01`,subskill:`core-errors`,concept:`expected-vs-defect`,title:`Expected errors and defects`,body:"An **expected error** is a failure that callers should handle, such as `NotFound`. You create it with `Effect.fail(e)` and it shows in the error channel `E`. A **defect** is a bug or an unrecoverable state: `Effect.die(x)`, or a throw inside `Effect.sync`. A defect is not in `E`. `Effect.catch`, `catchTag` and the other typed recovery operators see only expected errors. `Effect.orDie` moves every expected error into a defect, so `E` becomes `never`. Bridge: `E` is the `Left` of an Either; a defect is a panic that you do not write in the signature.",vocab:[`expected error`,`defect`,`Effect.orDie`],source:`packages/effect/src/Effect.ts:1737`},{id:`core-errors-l02`,subskill:`core-errors`,concept:`tagged-errors`,title:`Tagged errors and catchTag`,body:'Give each expected error a class with a literal `_tag`, so `E` becomes a discriminated union. `Data.TaggedError("NotFound")<{ ... }>` creates such a class; `Schema.TaggedError` does the same with schema fields, for errors that must be encoded or decoded. An instance is yieldable: `return yield* new NotFound({ id })` fails the generator with that error. `Effect.catchTag("NotFound", handler)` handles one member and removes it from `E`; `Effect.catchTags({ ... })` handles several. `Effect.catch` handles all expected errors (it was `catchAll` in v3).',code:`import { Data, Effect } from "effect"

class NotFound extends Data.TaggedError("NotFound")<{
  readonly id: number
}> {}

const find = Effect.fn("find")(function*(id: number) {
  if (id < 0) {
    return yield* new NotFound({ id })
  }
  return "user " + id
})

// Effect<string>: NotFound is handled and removed
export const program = find(-1).pipe(
  Effect.catchTag("NotFound", (e) =>
    Effect.succeed("no user " + e.id))
)
`,vocab:[`Data.TaggedError`,`Effect.catchTag`],check:{typecheck:!0},source:`ai-docs/src/01_effect/04_errors/01_error-handling.ts:26`},{id:`core-errors-l03`,subskill:`core-errors`,concept:`cause-exit`,title:`Exit and Cause: the full result of a run`,body:"`Exit<A, E>` is the result of a finished effect: `Success` with a value, or `Failure` with a `Cause<E>`. A `Cause` records **why** the effect failed. In v4 it is a flat list, `cause.reasons`, and each reason is `Fail` (expected error), `Die` (defect) or `Interrupt`. One cause can hold several reasons, for example a failure plus a defect from a finalizer. `Effect.exit` and `Effect.runPromiseExit` give you the `Exit`; `Effect.catchCause` recovers from any cause. `Effect.result` gives only the typed part as a `Result<A, E>` (the v4 name for Either).",code:`import { Cause, Effect, Exit } from "effect"

const exit = Effect.runSyncExit(Effect.fail("boom"))

if (Exit.isFailure(exit)) {
  for (const reason of exit.cause.reasons) {
    if (Cause.isFailReason(reason)) {
      console.log("Fail", reason.error)
    }
  }
}
`,vocab:[`Cause`,`Exit`],check:{typecheck:!0,expectedOutput:`Fail boom`},source:`migration/cause.md:23`},{id:`core-errors-l04`,subskill:`core-errors`,concept:`reasons`,title:`Reason errors: one error, several tagged reasons`,body:'A module often exposes one error class with a tagged `reason` field, for example `AiError` with `reason: RateLimitError | QuotaExceededError`. Callers then see one error type, and the reasons can grow without changing every signature. `Effect.catchReason("AiError", "RateLimitError", handler)` handles one reason and keeps `AiError` in `E` for the other reasons. `Effect.catchReasons("AiError", { ... })` handles several reasons. `Effect.unwrapReason("AiError")` replaces `AiError` in `E` with the union of its reasons, so `catchTags` can handle them.',code:`import { Effect, Schema } from "effect"

class RateLimitError extends Schema.TaggedError<
  RateLimitError
>()("RateLimitError", {
  retryAfter: Schema.Finite
}) {}

class AiError extends Schema.TaggedError<AiError>()(
  "AiError",
  { reason: Schema.Union([RateLimitError]) }
) {}

declare const callModel: Effect.Effect<string, AiError>

export const handled = callModel.pipe(
  Effect.catchReason("AiError", "RateLimitError", (r) =>
    Effect.succeed("retry in " + r.retryAfter))
)
`,vocab:[`reason error`],check:{typecheck:!0},source:`ai-docs/src/01_effect/04_errors/20_reason-errors.ts:4`},{id:`core-services-l01`,subskill:`core-services`,concept:`r-channel`,title:`Services: a key, a shape, and the R channel`,body:'A service is a class that extends `Context.Service<Self, Shape>()("id")`. The class is the **key**; `Shape` is the interface of the implementation. `yield* Greeter` gives you the implementation and adds `Greeter` to the requirements channel `R`. `Effect.provideService(Greeter, impl)` supplies one implementation and removes `Greeter` from `R`. At runtime the provided services live in a `Context`, a typed map from keys to implementations. v4 note: `Context.Service` replaces v3 `Context.Tag`, `Effect.Tag` and `Effect.Service`.',code:`import { Context, Effect } from "effect"

class Greeter extends Context.Service<Greeter, {
  readonly greet: (name: string) => string
}>()("app/Greeter") {}

// Effect<string, never, Greeter>
const program = Effect.gen(function*() {
  const greeter = yield* Greeter
  return greeter.greet("Ada")
})

const runnable = program.pipe(
  Effect.provideService(Greeter, {
    greet: (name) => "hi " + name
  })
)

Effect.runPromise(runnable).then(console.log)
`,vocab:[`Context.Service`,`Context`],check:{typecheck:!0,expectedOutput:`hi Ada`},source:`migration/services.md:4`},{id:`core-services-l02`,subskill:`core-services`,concept:`layer-construction`,title:`A Layer is a recipe that builds services`,body:"`Layer<ROut, E, RIn>` describes how to build the services `ROut`, which services `RIn` it needs for that, and how construction can fail (`E`). `Layer.succeed(Key, impl)` wraps a ready implementation. `Layer.effect(Key, effect)` builds the implementation with an Effect, which can `yield*` other services and acquire resources. The v4 convention is a static `layer` property on the service class (not `Default` or `Live`). `Layer.unwrap(effect)` turns an `Effect<Layer>` into a Layer, for a layer that is chosen at startup. `Effect.provide(layer)` builds the layer and removes its `ROut` from the effect's `R`.",code:`import { Context, Effect, Layer } from "effect"

class Config extends Context.Service<Config, {
  readonly url: string
}>()("app/Config") {
  static readonly layer = Layer.succeed(Config, {
    url: "db://local"
  })
}

export class Db extends Context.Service<Db, {
  readonly query: (sql: string) => Effect.Effect<string>
}>()("app/Db") {
  // Layer<Db, never, Config>
  static readonly layerNoDeps = Layer.effect(
    Db,
    Effect.gen(function*() {
      const config = yield* Config
      return Db.of({
        query: (sql) => Effect.succeed(config.url + sql)
      })
    })
  )
}
`,vocab:[`Layer<ROut, E, RIn>`,`Effect.provide`],check:{typecheck:!0},source:`packages/effect/src/Layer.ts:48`},{id:`core-services-l03`,subskill:`core-services`,concept:`layer-composition`,title:`Wiring the layer graph: merge, provide, provideMerge`,body:"`Layer.merge(a, b)` and `Layer.mergeAll(...)` put independent layers side by side: the outputs are unioned, and so are the inputs. `Layer.provide(dep)` feeds the output of `dep` into the input of a layer and **hides** it: `Layer<Db, never, Cfg>` becomes `Layer<Db>`. `Layer.provideMerge(dep)` does the same and also keeps the output of `dep`: the result is `Layer<Db | Cfg>`. An app builds one layer in this way and provides it once at the entrypoint.",code:`import { Context, Layer } from "effect"

class Cfg extends Context.Service<Cfg, {}>()("Cfg") {}
class Db extends Context.Service<Db, {}>()("Db") {}
class Log extends Context.Service<Log, {}>()("Log") {}

declare const CfgLive: Layer.Layer<Cfg>
declare const DbLive: Layer.Layer<Db, never, Cfg>
declare const LogLive: Layer.Layer<Log>

// Layer<Db>: Cfg is wired in and hidden
const DbWired = DbLive.pipe(Layer.provide(CfgLive))

// Layer<Db | Cfg>: Cfg stays visible
export const DbAndCfg = DbLive.pipe(
  Layer.provideMerge(CfgLive)
)

// Layer<Db | Log>
export const App = Layer.mergeAll(DbWired, LogLive)
`,vocab:[`Layer.provide`,`Layer.provideMerge`],check:{typecheck:!0},source:`ai-docs/src/01_effect/03_services/20_layer-composition.ts:4`},{id:`core-services-l04`,subskill:`core-services`,concept:`memoization`,title:`Layers are memoized by identity`,body:"When a layer graph is built, each layer **value** is built once, even if many layers depend on it. This is layer memoization, and a `MemoMap` records it. The key is the layer object itself, so a function that returns a new layer on each call creates separate builds. Store a shared layer in a `const`. In v4, a nested `Effect.provide` reuses layers that an enclosing `Effect.provide` already built. Two sibling `Effect.provide` calls still build their own copies. `Layer.fresh(layer)` and `Effect.provide(layer, { local: true })` opt out of sharing.",vocab:[`layer memoization`],source:`migration/layer-memoization.md:8`},{id:`core-resources-l01`,subskill:`core-resources`,concept:`scope`,title:`Scope: a lifetime that the type system tracks`,body:"A `Scope` is a lifetime boundary. Code registers cleanup effects (**finalizers**) on it, and closing the scope runs them. `Effect.acquireRelease(acquire, release)` runs `acquire` and registers `release` on the current scope. Its type has `Scope` in the requirements channel: `Effect<A, E, Scope>`. `Effect.scoped(effect)` creates a scope, runs the effect, closes the scope when the effect ends, and removes `Scope` from `R`. So where you put `Effect.scoped` decides how long the resource lives. Bridge: `await using` or a `try/finally` block, but composable, typed, and safe under interruption.",code:`import { Console, Effect } from "effect"

// Effect<void, never, Scope>
const file = Effect.acquireRelease(
  Console.log("open"),
  () => Console.log("close")
)

const program = Effect.scoped(
  Effect.gen(function*() {
    yield* file
    yield* Console.log("use")
  })
)

Effect.runPromise(program)
`,vocab:[`Scope`,`Effect.acquireRelease`,`Effect.scoped`],check:{typecheck:!0,expectedOutput:`open
use
close`},source:`packages/effect/src/Scope.ts:4`},{id:`core-resources-l02`,subskill:`core-resources`,concept:`finalizers`,title:`Finalizers: order, Exit, and interruption`,body:"Closing a scope runs its finalizers one at a time, the most recently registered first. A resource that was acquired later is therefore released earlier. Each finalizer receives the `Exit` that ended the work, so it can tell success from failure. `Effect.addFinalizer((exit) => ...)` registers a finalizer without an acquire step. Finalizers run when the scope closes for any reason: success, failure or interruption. By default the `acquire` effect of `acquireRelease` runs in an uninterruptible region, so a resource cannot be acquired without its release being registered.",code:`import { Console, Effect, Exit } from "effect"

const program = Effect.scoped(
  Effect.gen(function*() {
    yield* Effect.addFinalizer((exit) =>
      Console.log(
        Exit.isSuccess(exit) ? "commit" : "rollback"
      )
    )
    yield* Effect.addFinalizer(() =>
      Console.log("unlock")
    )
    return yield* Effect.fail("boom")
  })
)

Effect.runPromiseExit(program)
`,vocab:[`finalizer`,`Effect.addFinalizer`],check:{typecheck:!0,expectedOutput:`unlock
rollback`},source:`packages/effect/src/Scope.ts:10`},{id:`core-resources-l03`,subskill:`core-resources`,concept:`scoped-layers`,title:`A Layer owns the scope of its resources`,body:"`Layer.effect(Key, effect)` runs the effect in the scope of the layer and removes `Scope` from the layer's inputs. A resource that the layer acquires with `Effect.acquireRelease` therefore lives as long as the layer: it is released when the effect that the layer was provided to ends. `Effect.forkScoped` inside a layer starts a background fiber with the same lifetime. `Layer.effectDiscard` builds a layer that only runs such setup and provides no service. v4 note: v3 `Layer.scoped` was merged into `Layer.effect`.",code:`import { Console, Context, Effect, Layer } from "effect"

class Conn extends Context.Service<Conn, {
  readonly id: number
}>()("app/Conn") {
  // Layer<Conn>: no Scope in the type
  static readonly layer = Layer.effect(
    Conn,
    Effect.acquireRelease(
      Console.log("open").pipe(Effect.as({ id: 1 })),
      () => Console.log("close")
    )
  )
}

const program = Effect.gen(function*() {
  const conn = yield* Conn
  yield* Console.log("use " + conn.id)
})

Effect.runPromise(program.pipe(Effect.provide(Conn.layer)))
`,vocab:[`Effect.forkScoped`],check:{typecheck:!0,expectedOutput:`open
use 1
close`},source:`migration/v3-to-v4.md:12064`},{id:`core-resources-l04`,subskill:`core-resources`,concept:`layer-map`,title:`LayerMap: resources that are keyed at runtime`,body:"A normal layer graph is fixed when the app starts. A `LayerMap` builds layers **by key** on demand, for example one database pool per tenant. Define it with `class PoolMap extends LayerMap.Service<PoolMap>()(id, { lookup, idleTimeToLive })`, where `lookup` maps a key to a layer. `PoolMap.get(key)` is a Layer: providing it gives the services for that key and builds them on first use. An entry is reference-counted and cached; after `idleTimeToLive` without users it is released. `PoolMap.invalidate(key)` forces a rebuild on the next access. `PoolMap.layer` provides the map itself and owns all entries.",vocab:[`LayerMap`],source:`ai-docs/src/01_effect/05_resources/30_layer-map.ts:4`},{id:`core-concurrency-l01`,subskill:`core-concurrency`,concept:`fibers`,title:`A fiber is a running effect with a handle`,body:"Every running effect runs on a **fiber**: a lightweight virtual thread that the Effect runtime schedules. `Effect.forkChild(effect)` starts a new fiber and returns a `Fiber<A, E>` handle at once, without waiting. `Fiber.join(fiber)` waits for the result and fails if the fiber failed; `Fiber.await(fiber)` gives its `Exit`; `Fiber.interrupt(fiber)` stops it. v4 note: a `Fiber` is a plain value, not an Effect, so `yield* fiber` no longer compiles. The same holds for `Ref` and `Deferred`. Most code does not fork by hand: `Effect.all` and `Effect.forEach` take a `concurrency` option and are sequential by default.",code:`import { Effect, Fiber } from "effect"

const program = Effect.gen(function*() {
  // Fiber<number>: a handle, not an Effect
  const fiber = yield* Effect.forkChild(
    Effect.sleep("10 millis").pipe(Effect.as(42))
  )
  const value = yield* Fiber.join(fiber)
  return value + 1
})

Effect.runPromise(program).then(console.log)
`,vocab:[`Fiber`,`Effect.forkChild`],check:{typecheck:!0,expectedOutput:`43`},source:`packages/effect/src/Fiber.ts:2`},{id:`core-concurrency-l02`,subskill:`core-concurrency`,concept:`fork-variants`,title:`Who owns a forked fiber?`,body:"Each fork function gives the new fiber a different owner, and the owner decides when the fiber is interrupted. `Effect.forkChild` (v3 `fork`): the forking fiber owns it; when the parent ends, the child is interrupted. `Effect.forkScoped`: the current `Scope` owns it; closing the scope interrupts it. `Effect.forkIn(scope)` names the scope explicitly. `Effect.forkDetach` (v3 `forkDaemon`): nobody owns it; it runs until it ends by itself. Ownership by default is **structured concurrency**: a fiber cannot outlive the code that started it unless you say so. A failure in a forked fiber does not fail the parent; the parent sees it only through `Fiber.join` or `Fiber.await`.",vocab:[`structured concurrency`,`Effect.forkChild`],source:`migration/forking.md:76`},{id:`core-concurrency-l03`,subskill:`core-concurrency`,concept:`interruption`,title:`Interruption is cooperative cancellation with cleanup`,body:"Interrupting a fiber is a request: the fiber stops at its next interruptible point, runs its finalizers, and ends with an `Interrupt` reason in its `Cause`. `Fiber.interrupt` waits until that cleanup is done. Interruption is not an error in `E`, and `Effect.catch` does not see it; `Effect.onInterrupt` registers cleanup for it. `Effect.race` interrupts the loser, and `Effect.timeout(duration)` interrupts the effect and fails with `Cause.TimeoutError`. `Effect.uninterruptible` marks a region that must finish: an interrupt request waits until the region ends.",code:`import { Console, Effect } from "effect"

const slow = Effect.sleep("1 second").pipe(
  Effect.onInterrupt(() => Console.log("cancelled"))
)

// Effect<void, Cause.TimeoutError> before catchTag
const program = slow.pipe(
  Effect.timeout("10 millis"),
  Effect.catchTag("TimeoutError", () =>
    Console.log("timed out"))
)

Effect.runPromise(program)
`,vocab:[`interruption`],check:{typecheck:!0,expectedOutput:`cancelled
timed out`},source:`packages/effect/src/Effect.ts:17`},{id:`core-concurrency-l04`,subskill:`core-concurrency`,concept:`coordination`,title:`Coordination: Ref, Deferred, Queue, PubSub, Semaphore`,body:"Fibers share data through small primitives whose operations are effects. `Ref<A>` holds one value with atomic `get`, `set`, `update` and `modify`. `Deferred<A, E>` is a one-time cell: it is completed once, and every waiter gets that result. `Queue<A>` hands each value to **one** consumer; a bounded queue suspends the producer when it is full (back-pressure). `PubSub<A>` gives each value to **every** current subscriber. `Semaphore` holds permits: `Semaphore.withPermit(sem, effect)` lets only as many fibers in as there are permits.",code:`import { Effect, Fiber, Queue, Ref } from "effect"

const program = Effect.gen(function*() {
  const queue = yield* Queue.bounded<number>(2)
  const sum = yield* Ref.make(0)
  const consumer = yield* Effect.forkChild(
    Effect.gen(function*() {
      for (let i = 0; i < 3; i++) {
        const n = yield* Queue.take(queue)
        yield* Ref.update(sum, (s) => s + n)
      }
    })
  )
  // Suspends until the consumer makes room.
  yield* Queue.offerAll(queue, [1, 2, 3])
  yield* Fiber.join(consumer)
  return yield* Ref.get(sum)
})

Effect.runPromise(program).then(console.log)
`,vocab:[`Ref`,`Deferred`,`Queue`,`PubSub`],check:{typecheck:!0,expectedOutput:`6`},source:`packages/effect/src/Queue.ts:4`}],terms:[{term:`Effect<A, E, R>`,subskill:`core-effect`,definition:"A lazy, immutable description of a workflow that can succeed with `A`, fail with an expected error `E`, and needs the services `R` to run.",bridge:"A lazy `() => Promise<A>` with typed failure and typed dependencies: reader + either + async in one monad.",example:`const user: Effect.Effect<User, NotFound, Database> = findUser(1)`,source:`packages/effect/src/Effect.ts:119`},{term:`E (error channel)`,subskill:`core-effect`,definition:"The second type parameter: the union of expected errors the effect can fail with. `never` means no typed failure. Defects and interruption are not in `E`.",bridge:"The `Left` type of an Either; combinators such as `flatMap` union it.",example:`Effect.fail("boom") // Effect<never, string>`,source:`packages/effect/src/Effect.ts:1633`},{term:`R (requirements channel)`,subskill:`core-effect`,definition:"The third type parameter: the union of services the effect still needs. Providing a service removes it from `R`; only `R = never` can run.",bridge:`The environment of a Reader monad, tracked as a union so that composition adds requirements.`,example:`Effect.Effect<string, never, Database | Logger>`,source:`packages/effect/src/Effect.ts:120`},{term:`Effect.sync`,subskill:`core-effect`,definition:"Wraps a synchronous side effect in a thunk so that it runs only on execution. The thunk must not throw; a throw becomes a defect. Use `Effect.try` when a throw is expected.",example:`const now = Effect.sync(() => Date.now())`,source:`packages/effect/src/Effect.ts:1266`},{term:`Effect.tryPromise`,subskill:`core-effect`,definition:"Wraps a Promise-returning function whose rejection is expected. The `catch` function maps the rejection into the error channel `E`. `Effect.promise` is the variant where a rejection is a defect.",example:`Effect.tryPromise({ try: () => fetch(url), catch: (cause) => new HttpError({ cause }) })`,source:`packages/effect/src/Effect.ts:1054`},{term:`Effect.gen`,subskill:`core-effect`,definition:"Builds an Effect from a generator function. `yield*` on an effect gives its success value, and a failure ends the generator. The errors and requirements of all yielded effects are unioned.",bridge:"do-notation for the Effect monad; reads like `async`/`await`.",example:`Effect.gen(function*() { const a = yield* getA; return a + 1 })`,source:`packages/effect/src/Effect.ts:1556`},{term:`Effect.fn`,subskill:`core-effect`,definition:`Creates a named function that returns an Effect from a generator body. The name becomes a tracing span and improves stack traces. Extra arguments are pipeline steps applied to the returned Effect.`,example:`const getUser = Effect.fn("getUser")(function*(id: number) { return id })`,source:`packages/effect/src/Effect.ts:15318`},{term:`Effect.runPromise`,subskill:`core-effect`,definition:"Executes an effect that has `R = never` and returns a Promise of its success value; the promise rejects if the effect fails. Relatives: `runPromiseExit`, `runSync`, `runFork`, and `runMain` from the platform packages.",example:`Effect.runPromise(program).then(console.log)`,source:`packages/effect/src/Effect.ts:9853`},{term:`expected error`,subskill:`core-errors`,definition:"A failure that is part of the domain and that callers can handle. It is created with `Effect.fail` (or by yielding a tagged error) and appears in the error channel `E`.",bridge:"The `Left` of an Either, or a checked exception that composes as a union.",example:`Effect.fail(new NotFound({ id })) // Effect<never, NotFound>`,source:`packages/effect/src/Effect.ts:1633`},{term:`defect`,subskill:`core-errors`,definition:"An unexpected failure that is not in `E`: a bug, a thrown exception in `Effect.sync`, or `Effect.die`. Typed recovery operators skip it; `Effect.catchDefect` and `Effect.catchCause` can see it.",bridge:`A panic or an unchecked exception.`,example:`Effect.die(new Error("invariant broken")) // Effect<never>`,source:`packages/effect/src/Effect.ts:1766`},{term:`Data.TaggedError`,subskill:`core-errors`,definition:"A base class factory for errors with a literal `_tag` field and typed fields. Instances are real `Error` objects and can be yielded in `Effect.gen` to fail with themselves. `Schema.TaggedError` is the schema-backed variant.",bridge:"One member of a discriminated union, with a class for `instanceof` and a stack trace.",example:`class NotFound extends Data.TaggedError("NotFound")<{ readonly id: number }> {}`,source:`packages/effect/src/Data.ts:777`},{term:`Effect.catchTag`,subskill:`core-errors`,definition:"Recovers from the errors in `E` that have the given `_tag` and removes them from `E`. Other errors pass through. `Effect.catchTags` takes an object of handlers; `Effect.catch` handles every expected error.",example:`load.pipe(Effect.catchTag("NotFound", () => Effect.succeed(null)))`,source:`packages/effect/src/Effect.ts:2918`},{term:`Effect.orDie`,subskill:`core-errors`,definition:"Converts every expected error of an effect into a defect, so the error channel becomes `never`. Use it when the caller cannot do anything useful with the error.",example:`readConfig.pipe(Effect.orDie) // Effect<Config, never>`,source:`packages/effect/src/Effect.ts:3991`},{term:`Cause`,subskill:`core-errors`,definition:"The full reason why an effect failed. In v4, `Cause<E>` wraps a flat array `reasons`, where each reason is `Fail<E>` (expected error), `Die` (defect) or `Interrupt`.",bridge:"A lossless error report: Either keeps only the `E`, Cause also keeps defects and interruption.",example:`cause.reasons.filter(Cause.isFailReason)`,source:`migration/cause.md:12`},{term:`Exit`,subskill:`core-errors`,definition:"The result of a finished effect: `Success` with a value `A`, or `Failure` with a `Cause<E>`. Finalizers receive it, and `Effect.exit` or `Effect.runPromiseExit` return it.",bridge:"`Result<A, Cause<E>>`: an Either whose left side also covers defects and interruption.",example:`const exit = await Effect.runPromiseExit(program)`,source:`packages/effect/src/Exit.ts:435`},{term:`reason error`,subskill:`core-errors`,definition:"A tagged error with a tagged `reason` field that holds the specific sub-error. `Effect.catchReason`, `Effect.catchReasons` and `Effect.unwrapReason` work on that field.",example:`Effect.catchReason("AiError", "RateLimitError", (r) => Effect.succeed(r.retryAfter))`,source:`migration/error-handling.md:166`},{term:`Context.Service`,subskill:`core-services`,definition:"The v4 way to define a service: a class that is the typed key for an implementation of a given shape. Yielding the class in `Effect.gen` gives the implementation and adds the class to `R`.",bridge:"A typed DI token (like an Angular `InjectionToken` or a Reader environment key), with the interface attached.",example:`class Db extends Context.Service<Db, { readonly query: (sql: string) => Effect.Effect<string> }>()("app/Db") {}`,source:`migration/services.md:48`},{term:`Context`,subskill:`core-services`,definition:"The runtime data structure that holds provided services: a typed map from service keys to implementations. `Context<R>` is what an effect with requirements `R` reads from.",bridge:`The environment value of a Reader monad, as an immutable heterogeneous map.`,example:`Context.make(Db, impl)`,source:`migration/services.md:7`},{term:`Layer<ROut, E, RIn>`,subskill:`core-services`,definition:"A recipe that builds the services `ROut`, needs the services `RIn` to do so, and can fail with `E` during construction. Layers can hold scoped resources and are memoized.",bridge:"A typed constructor or module in a DI container: `(RIn) => Effect<ROut, E>` plus lifetime management.",example:`const DbLive: Layer.Layer<Db, ConfigError, Config> = Layer.effect(Db, makeDb)`,source:`packages/effect/src/Layer.ts:4`},{term:`Effect.provide`,subskill:`core-services`,definition:"Gives an effect the services built by a Layer (or held in a Context) and removes them from its `R`. `Effect.provideService(Key, impl)` is the direct variant for one implementation.",example:`program.pipe(Effect.provide(AppLive))`,source:`packages/effect/src/Effect.ts:6394`},{term:`Layer.provide`,subskill:`core-services`,definition:`Layer-to-layer wiring: feeds the outputs of a dependency layer into the inputs of another layer. The dependency's services are hidden from the result.`,example:`DbLive.pipe(Layer.provide(ConfigLive)) // Layer<Db>`,source:`ai-docs/src/01_effect/03_services/20_layer-composition.ts:54`},{term:`Layer.provideMerge`,subskill:`core-services`,definition:"Like `Layer.provide`, but the result also exposes the services of the dependency layer.",example:`DbLive.pipe(Layer.provideMerge(ConfigLive)) // Layer<Db | Config>`,source:`ai-docs/src/01_effect/03_services/20_layer-composition.ts:63`},{term:`layer memoization`,subskill:`core-services`,definition:"Within one build, each layer value is constructed once and shared by all layers that depend on it. The cache (a `MemoMap`) is keyed by the layer object, not by the service it provides.",bridge:`Singleton scope in a DI container, keyed by reference identity of the recipe.`,source:`packages/effect/src/Layer.ts:199`},{term:`Context.Reference`,subskill:`core-services`,definition:"A service key with a default value. It does not appear in `R`, because the default is used when nothing is provided. Use it for feature flags and settings.",example:`const FeatureFlag = Context.Reference<boolean>("app/FeatureFlag", { defaultValue: () => false })`,source:`ai-docs/src/01_effect/03_services/10_reference.ts:4`},{term:`Scope`,subskill:`core-resources`,definition:"A lifetime boundary that collects finalizers and runs them when it is closed. It is a service, so an effect that needs an open scope has `Scope` in its `R`.",bridge:"A `DisposableStack` or a `try/finally` block as a first-class value, tracked in the type.",example:`Effect.acquireRelease(open, close) // Effect<Handle, E, Scope>`,source:`packages/effect/src/Scope.ts:4`},{term:`Effect.acquireRelease`,subskill:`core-resources`,definition:"Acquires a resource and registers its release finalizer on the current scope. Acquisition is uninterruptible by default, and the release function receives the resource and the closing `Exit`.",bridge:`The bracket pattern, split so that the 'use' part is the rest of the scope.`,example:`Effect.acquireRelease(openFile(path), (file) => file.close)`,source:`packages/effect/src/Effect.ts:7096`},{term:`finalizer`,subskill:`core-resources`,definition:"A cleanup effect registered on a scope. Finalizers run when the scope closes, in reverse order of registration, on success, failure and interruption, and they receive the `Exit`.",example:`Effect.addFinalizer((exit) => Console.log(exit._tag))`,source:`packages/effect/src/Scope.ts:10`},{term:`Effect.scoped`,subskill:`core-resources`,definition:"Runs an effect in a new scope, closes the scope when the effect ends, and removes `Scope` from the requirements. It marks where the lifetime of the acquired resources ends.",example:`Effect.scoped(Effect.gen(function*() { const f = yield* file; return yield* f.read }))`,source:`packages/effect/src/Effect.ts:7032`},{term:`Effect.addFinalizer`,subskill:`core-resources`,definition:"Registers a finalizer on the current scope without acquiring anything. The finalizer receives the `Exit` of the scope.",example:`yield* Effect.addFinalizer(() => Console.log("bye"))`,source:`packages/effect/src/Effect.ts:7340`},{term:`Effect.forkScoped`,subskill:`core-resources`,definition:`Forks a fiber whose lifetime is the current scope: closing the scope interrupts the fiber. Use it for background work that a layer or a scoped block owns.`,example:`yield* Effect.forkScoped(flushMetricsLoop)`,source:`migration/forking.md:12`},{term:`LayerMap`,subskill:`core-resources`,definition:"A keyed cache of layer-built services. `LayerMap.Service` defines one with a `lookup` from key to layer; `get(key)` returns a Layer for that key, and unused entries are released after `idleTimeToLive`.",bridge:"A reference-counted `Map<Key, Resource>` with lazy creation and automatic disposal.",example:`Effect.provide(PoolMap.get("acme"))`,source:`packages/effect/src/LayerMap.ts:4`},{term:`Fiber`,subskill:`core-concurrency`,definition:"A lightweight execution of an effect that the Effect runtime schedules. `Fiber<A, E>` is the handle: you can join it, await its `Exit`, or interrupt it. In v4 it is a plain value, not an Effect.",bridge:`A green thread or a cancellable task; closer to a Go goroutine with a handle than to a Promise.`,example:`const fiber = yield* Effect.forkChild(task); const a = yield* Fiber.join(fiber)`,source:`packages/effect/src/Fiber.ts:2`},{term:`Effect.forkChild`,subskill:`core-concurrency`,definition:"Starts an effect on a new fiber that is a child of the current fiber, and returns the `Fiber` handle at once. The child is interrupted when the parent ends. It was `Effect.fork` in v3; `Effect.forkDetach` (v3 `forkDaemon`) is the variant with no owner.",example:`const fiber = yield* Effect.forkChild(poll)`,source:`migration/forking.md:10`},{term:`structured concurrency`,subskill:`core-concurrency`,definition:`The rule that a fiber has an owner (a parent fiber or a scope) and cannot outlive it: when the owner ends, its fibers are interrupted and cleaned up. Effect calls the fiber case auto supervision.`,bridge:`Like lexical scoping for threads: lifetimes nest, so nothing leaks from a block.`,source:`packages/effect/src/Effect.ts:9263`},{term:`interruption`,subskill:`core-concurrency`,definition:"A request to stop a fiber. The fiber stops at its next interruptible point, runs its finalizers, and ends with an `Interrupt` reason in its `Cause`. It is not a typed error.",bridge:"An `AbortSignal` that every effect honours automatically, with guaranteed cleanup.",example:`yield* Fiber.interrupt(fiber)`,source:`packages/effect/src/Effect.ts:17`},{term:`Ref`,subskill:`core-concurrency`,definition:"A mutable cell for state that fibers share. All reads and atomic updates are effects (`Ref.get`, `Ref.update`, `Ref.modify`). In v4 a `Ref` is not an Effect: read it with `Ref.get`.",bridge:"An atom or `IORef`: mutable state as a value, with effectful access.",example:`const count = yield* Ref.make(0); yield* Ref.update(count, (n) => n + 1)`,source:`packages/effect/src/Ref.ts:4`},{term:`Deferred`,subskill:`core-concurrency`,definition:"A one-time cell that starts empty and is completed exactly once with a success, failure, defect or interruption. Any number of fibers can wait with `Deferred.await`, and all see the same result.",bridge:"A Promise with its `resolve`/`reject` exposed (`Promise.withResolvers`), as an Effect value.",example:`const gate = yield* Deferred.make<void>(); yield* Deferred.await(gate)`,source:`packages/effect/src/Deferred.ts:2`},{term:`Queue`,subskill:`core-concurrency`,definition:`An asynchronous queue between fibers. Each value goes to one consumer, in offer order. A bounded queue can suspend producers (back-pressure), drop new values, or slide old ones out.`,bridge:`A channel, as in Go or CSP.`,example:`const q = yield* Queue.bounded<Job>(100); yield* Queue.offer(q, job)`,source:`packages/effect/src/Queue.ts:4`},{term:`PubSub`,subskill:`core-concurrency`,definition:`A broadcast hub: each subscription receives its own copy of every message that is published after it subscribed. Subscribers do not compete for messages, as queue consumers do.`,bridge:`An event emitter with back-pressure, where each listener has its own queue.`,example:`const sub = yield* PubSub.subscribe(hub); const msg = yield* PubSub.take(sub)`,source:`packages/effect/src/PubSub.ts:5`}],questions:[{id:`core-effect-q01`,subskill:`core-effect`,concept:`laziness`,level:1,kind:`predict`,diagnostic:!0,prompt:`What does this module print?`,code:`import { Effect } from "effect"

const hello = Effect.sync(() => {
  console.log("hello")
})

console.log("start")
Effect.runSync(hello)
Effect.runSync(hello)
console.log("end")
`,choices:[{text:`hello, start, end`,correct:!1,probe:"If `Effect.sync` called the thunk at once, what would be left for `Effect.runSync` to do?"},{text:`start, hello, hello, end`,correct:!0},{text:`start, hello, end`,correct:!1,probe:"A Promise caches its result because it is already running. What would an Effect have to store to behave like that, and is `hello` anything more than a description?"}],explanation:"An Effect is a lazy description, so creating `hello` prints nothing. Each `Effect.runSync(hello)` executes the description again, so the side effect happens twice. This is the main difference from a Promise, which starts at creation and caches its result.",check:{typecheck:!0,expectedOutput:`start
hello
hello
end`},source:`packages/effect/src/Effect.ts:7`},{id:`core-effect-q02`,subskill:`core-effect`,concept:`channels`,level:1,kind:`vocab`,prompt:"A function returns `Effect.Effect<User, NotFound, Database>`. What does this type say?",choices:[{text:"It takes a `Database` argument, returns a `User`, and throws `NotFound`.",correct:!1,probe:"A thrown exception is invisible to the type system. Why would Effect list `NotFound` in the type if it were thrown?"},{text:"It succeeds with `User`, fails with `NotFound`, and returns a `Database` resource that must be closed.",correct:!1,probe:"If the third parameter were an output, what would `Effect.provideService(Database, impl)` be for?"},{text:"It succeeds with a `User` or fails with `NotFound`, and it needs a `Database` service to run.",correct:!0},{text:"It succeeds with `User`, and `NotFound | Database` are the two ways it can fail.",correct:!1,probe:`The type has three parameters, not two. Which question about a program is not answered by 'what it returns' or 'how it fails'?`}],explanation:"The three channels are `A` (success), `E` (expected error) and `R` (requirements). `R` lists services that the caller must provide before the effect can run, so it is an input, like the environment of a Reader. Errors in `E` are values in the type, not thrown exceptions.",source:`packages/effect/src/Effect.ts:120`},{id:`core-effect-q03`,subskill:`core-effect`,concept:`constructors`,level:2,kind:`predict`,prompt:'`JSON.parse` throws on the input `"{"`. What does this module print?',code:`import { Effect } from "effect"

const parse = (s: string) =>
  Effect.sync(() => JSON.parse(s) as unknown)

const program = parse("{").pipe(
  Effect.catch(() => Effect.succeed("fallback"))
)

console.log(Effect.runSyncExit(program)._tag)
`,choices:[{text:"Success, because `Effect.catch` handles the thrown error",correct:!1,probe:"What is the `E` type of `Effect.sync(...)`? If `E` is `never`, which errors can `Effect.catch` see?"},{text:`Failure`,correct:!0},{text:"Nothing: the `SyntaxError` escapes from `runSyncExit` as a normal exception",correct:!1,probe:"`runSyncExit` returns an `Exit` value that describes how the run ended. Would it need to return an `Exit` if failures still escaped as exceptions?"}],explanation:"`Effect.sync` promises that the thunk does not throw, so its type is `Effect<unknown>` with `E = never`. A throw inside it becomes a **defect**, and `Effect.catch` handles only expected errors in `E`. The run ends as a `Failure` whose cause is a defect. Use `Effect.try` when a throw is expected.",check:{typecheck:!0,expectedOutput:`Failure`},source:`packages/effect/src/Effect.ts:1145`},{id:`core-effect-q04`,subskill:`core-effect`,concept:`constructors`,level:2,kind:`apply`,prompt:"You wrap `fetch(url)`. A network failure is an expected case, and callers must see it in the type as an `HttpError`. `toHttpError` maps an unknown cause to an `HttpError`. Which expression fits?",choices:[{text:"`Effect.promise(() => fetch(url)).pipe(Effect.catch(toHttpError))`",correct:!1,probe:"The type of `Effect.promise(...)` is `Effect<Response>` with `E = never`. Which errors can `Effect.catch` see when the error channel is empty?"},{text:"`Effect.succeed(fetch(url))`",correct:!1,probe:`JS evaluates arguments before the call. When does the request start here, and what is the success type?`},{text:"`Effect.sync(() => fetch(url))`",correct:!1,probe:"The thunk returns a `Promise<Response>` without waiting. What is the success type `A` of this effect?"},{text:"`Effect.tryPromise({ try: () => fetch(url), catch: toHttpError })`",correct:!0}],explanation:"`Effect.tryPromise` runs the Promise lazily and maps a rejection through `catch` into the error channel, so the type becomes `Effect<Response, HttpError>`. With `Effect.promise` a rejection is a defect, which callers cannot see or handle by type. `Effect.succeed` and `Effect.sync` do not wait for the Promise at all.",source:`packages/effect/src/Effect.ts:940`},{id:`core-effect-q05`,subskill:`core-effect`,concept:`gen`,level:2,kind:`predict`,prompt:`What does this module print?`,code:`import { Effect } from "effect"

const log = (s: string) =>
  Effect.sync(() => console.log(s))

const program = Effect.gen(function*() {
  log("one")
  yield* log("two")
  return "three"
})

Effect.runPromise(program).then(console.log)
`,choices:[{text:`one, two, three`,correct:!1,probe:'`log("one")` returns an Effect value. Which code in this generator hands that value to the runtime?'},{text:`two, three`,correct:!0},{text:`three`,correct:!1,probe:'What does `yield*` do with the effect `log("two")` before the generator continues?'}],explanation:'`log("one")` only creates a description and then drops it, so nothing runs. `yield*` is what hands an effect to the runtime and waits for its result. A missing `yield*` is the Effect version of a forgotten `await`, with the difference that the work does not start at all.',check:{typecheck:!0,expectedOutput:`two
three`},source:`ai-docs/src/01_effect/01_basics/01_effect-gen.ts:5`},{id:`core-effect-q06`,subskill:`core-effect`,concept:`running`,level:3,kind:`predict`,prompt:`What does this module print?`,code:`import { Effect } from "effect"

const program = Effect.sleep("10 millis").pipe(
  Effect.as("done")
)

try {
  console.log(Effect.runSync(program))
} catch {
  console.log("threw")
}
`,choices:[{text:`done, after the thread blocks for 10 ms`,correct:!1,probe:`JS has one thread and a timer needs the event loop. How could a synchronous call wait for a timer without returning to the event loop?`},{text:`A pending Promise object`,correct:!1,probe:"The signature is `runSync: (effect: Effect<A, E>) => A`. Which `run*` function has `Promise<A>` in its return type?"},{text:`threw`,correct:!0}],explanation:"`Effect.runSync` can only complete effects that never suspend. `Effect.sleep` needs the event loop, so `runSync` throws (an `AsyncFiberError`). Use `Effect.runPromise` or `Effect.runFork` for effects that do async work, and keep `runSync` for pure or synchronous effects.",check:{typecheck:!0,expectedOutput:`threw`},source:`packages/effect/src/Effect.ts:10024`},{id:`core-effect-q07`,subskill:`core-effect`,concept:`running`,level:3,kind:`flaw`,prompt:`The TypeScript compiler rejects the last line. Why?`,code:`import { Context, Effect } from "effect"

class Users extends Context.Service<Users, {
  readonly count: Effect.Effect<number>
}>()("app/Users") {}

const program = Effect.gen(function*() {
  const users = yield* Users
  return yield* users.count
})

Effect.runPromise(program).then(console.log)
`,choices:[{text:"`yield* Users` is invalid, because a class is not an Effect.",correct:!1,probe:"The compiler reports the error on the `runPromise` line, not on `yield* Users`. What does that say about yielding a service class?"},{text:"`program` still requires `Users`, and `runPromise` accepts only `R = never`.",correct:!0},{text:"`runPromise` needs the explicit type argument `<number>`, because generators lose type inference.",correct:!1,probe:"Hover `program`: its type is fully inferred. Which of its three parameters differs from what `runPromise` declares?"}],explanation:"`yield* Users` asks for the service and adds `Users` to the requirements channel `R`. The `run*` functions accept only effects with `R = never`, so the compiler reports `Type 'Users' is not assignable to type 'never'`. Provide an implementation first, for example with `Effect.provideService` or a `Layer`. A missing dependency is a compile error, not a runtime error.",check:{typecheck:!1,expectTypeError:!0},source:`packages/effect/src/Effect.ts:9853`},{id:`core-effect-q08`,subskill:`core-effect`,concept:`gen`,level:3,kind:`predict`,diagnostic:!0,prompt:`What does this module print?`,code:`import { Effect } from "effect"

const program = Effect.gen(function*() {
  console.log("a")
  const n: number = yield* Effect.fail("boom")
  console.log("b")
  return n
})

console.log("c")
Effect.runPromiseExit(program).then((exit) =>
  console.log(exit._tag)
)
`,choices:[{text:`a, c, Failure`,correct:!1,probe:"Does `Effect.gen` call the generator function when it builds `program`, or only when a runtime executes `program`?"},{text:`c, a, b, Failure`,correct:!1,probe:"`yield*` gives the success value `A` of an effect. What can it give when the effect has no success value?"},{text:`c, a, Failure`,correct:!0},{text:`c, a, then an unhandled promise rejection`,correct:!1,probe:"`runPromiseExit` resolves with an `Exit` value. Why would it exist next to `runPromise` if it also rejected on failure?"}],explanation:"`Effect.gen` is lazy, so the generator body starts only when `runPromiseExit` executes it: `c` comes first. `yield*` on a failed effect ends the generator, like a `throw` in an `async` function, so `b` never prints. `runPromiseExit` reports the result as an `Exit` value with `_tag` `Failure` instead of rejecting.",check:{typecheck:!0,expectedOutput:`c
a
Failure`},source:`packages/effect/src/Effect.ts:1556`},{id:`core-effect-q09`,subskill:`core-effect`,concept:`sequencing`,level:3,kind:`predict`,prompt:`What does this module print?`,code:`import { Effect } from "effect"

const save = (n: number) =>
  Effect.sync(() => console.log("saved " + n))

const program = Effect.succeed(1).pipe(
  Effect.map(save)
)

Effect.runPromise(program).then(() =>
  console.log("end")
)
`,choices:[{text:`saved 1, end`,correct:!1,probe:"`map` puts the return value of its function into the success channel. What is the return value of `save(1)`: `void`, or an Effect?"},{text:`end`,correct:!0},{text:`Nothing, because the nested effect makes the outer effect fail`,correct:!1,probe:`An Effect is a plain immutable value. Is there a reason why a program could not succeed with such a value?`}],explanation:"`Effect.map` transforms the success value with a pure function, so `program` has type `Effect<Effect<void>>`: it succeeds with a description that nobody runs. To run the second effect, sequence it with `Effect.flatMap`, `Effect.andThen` or `Effect.tap` (which keeps the original value). This is the functor `map` versus monadic `flatMap` distinction, with laziness making the mistake silent.",check:{typecheck:!0,expectedOutput:`end`},source:`packages/effect/src/Effect.ts:2164`},{id:`core-effect-q10`,subskill:`core-effect`,concept:`sequencing`,level:4,kind:`connect`,prompt:"What is the inferred type of `program`?",code:`import { Context, Data, Effect } from "effect"

class Http extends Context.Service<Http, {}>()("Http") {}
class HttpError extends Data.TaggedError("HttpError")<{}> {}
class BadJson extends Data.TaggedError("BadJson")<{}> {}

declare const fetchText: Effect.Effect<
  string,
  HttpError,
  Http
>
declare const parse: (
  s: string
) => Effect.Effect<number, BadJson>

export const program = fetchText.pipe(
  Effect.flatMap(parse)
)
`,choices:[{text:"`Effect<number, HttpError | BadJson, Http>`",correct:!0},{text:"`Effect<number, BadJson, never>`",correct:!1,probe:"If `fetchText` fails with `HttpError`, `parse` never runs. Which type would tell the caller about that failure?"},{text:"`Effect<number, HttpError & BadJson, Http>`",correct:!1,probe:"A value of type `HttpError & BadJson` is both errors at once. Does a single run fail with both, or with one of them?"},{text:"`Effect<[string, number], HttpError | BadJson, Http>`",correct:!1,probe:"`flatMap` passes the first result to the function and returns what the function's effect returns. Where would the tuple come from?"}],explanation:"Sequencing keeps the success type of the last step and **unions** the error and requirements channels of all steps: `E | E2` and `R | R2`. The same rule holds for `Effect.andThen`, `Effect.tap` and for every `yield*` in `Effect.gen`. That is how a large program's type lists every expected error and every needed service without annotations.",check:{typecheck:!0},source:`packages/effect/src/Effect.ts:2286`},{id:`core-effect-q11`,subskill:`core-effect`,concept:`fn`,level:4,kind:`apply`,prompt:"The v4 docs say: avoid functions that only wrap and return an `Effect.gen`. Which rewrite of `getUser` is idiomatic, and what does it add?",code:`import { Effect } from "effect"

export const getUser = (id: number) =>
  Effect.gen(function*() {
    yield* Effect.log("loading", id)
    return { id, name: "Ada" }
  })
`,choices:[{text:'`Effect.gen("getUser", function*(id: number) { ... })`: `gen` takes a name and passes the arguments.',correct:!1,probe:"`Effect.gen` returns one Effect value, not a function. Where would `id` come from on each call?"},{text:"`Effect.fnUntraced(function*(id: number) { ... })`: it adds a tracing span for each call, at a lower cost.",correct:!1,probe:"What does the word `Untraced` in the name say about spans?"},{text:'`Effect.fn("getUser")(function*(id: number) { ... })`: each call gets a span named `getUser`.',correct:!0}],explanation:'`Effect.fn("name")` takes a generator function with parameters and returns a normal function that produces an Effect. Each call is wrapped in a tracing span with that name, and stack traces improve. `Effect.fnUntraced` gives the same shape without a span, for hot paths and library internals.',check:{typecheck:!0},source:`ai-docs/src/01_effect/01_basics/02_effect-fn.ts:7`},{id:`core-effect-q12`,subskill:`core-effect`,concept:`fn`,level:4,kind:`predict`,prompt:"`Effect.fn` receives a second argument here. What does this module print?",code:`import { Effect } from "effect"

const half = Effect.fn("half")(
  function*(n: number) {
    if (n % 2 !== 0) {
      return yield* Effect.fail("odd")
    }
    return n / 2
  },
  Effect.catch(() => Effect.succeed(-1))
)

Effect.runPromise(
  Effect.all([half(8), half(3)])
).then((r) => console.log(r.join(" ")))
`,choices:[{text:`4 -1`,correct:!0},{text:`Nothing: the promise rejects with "odd"`,correct:!1,probe:"The docs say 'do not use `.pipe` with `Effect.fn`' and pass extra arguments instead. What would those arguments be for, if not to transform the returned effect?"},{text:`-1 -1`,correct:!1,probe:"`Effect.catch` runs its handler only when the effect fails. Does `half(8)` fail?"}],explanation:'Arguments after the generator are pipeline steps: `Effect.fn` applies them to the Effect that each call returns, as `.pipe(...)` would. So `half(3)` fails with `"odd"` and the `Effect.catch` step recovers with `-1`, while `half(8)` succeeds with `4`. The return type of `half` is `Effect<number>` with the error already removed.',check:{typecheck:!0,expectedOutput:`4 -1`},source:`ai-docs/src/01_effect/01_basics/02_effect-fn.ts:31`},{id:`core-effect-q13`,subskill:`core-effect`,concept:`laziness`,level:5,kind:`predict`,edge:!0,prompt:`What does this module print?`,code:`import { Effect } from "effect"

const a = Effect.succeed(console.log("one"))
const b = Effect.sync(() => console.log("two"))

console.log("three")
Effect.runSync(b)
Effect.runSync(a)
Effect.runSync(a)
`,choices:[{text:`three, two, one, one`,correct:!1,probe:'`Effect.succeed` is an ordinary function. When does JS evaluate the argument expression `console.log("one")`: before the call, or when the effect runs?'},{text:`one, three, two, one, one`,correct:!1,probe:"After line 3, the effect `a` holds the value `undefined`. What is there to print when `a` runs?"},{text:`one, three, two`,correct:!0}],explanation:"Laziness comes from the thunk, not from the word `Effect`. JS evaluates the argument of `Effect.succeed` before the call, so `one` prints once at definition time and `a` only holds `undefined`. `Effect.sync(() => ...)` defers the call, so `two` prints when `b` runs. Use `Effect.succeed` only for values you already have.",check:{typecheck:!0,expectedOutput:`one
three
two`},source:`ai-docs/src/01_effect/01_basics/10_creating-effects.ts:26`},{id:`core-effect-q14`,subskill:`core-effect`,concept:`channels`,level:5,kind:`explain`,prompt:'A teammate says: "`Effect<A, E, R>` is just a Promise with extra type parameters." Explain in your own words where this is wrong. Cover when the work runs, what each channel means, and what must be true before an effect can run.',modelAnswer:"A Promise is a running computation that caches one result. An Effect is a lazy, immutable description: creating it does nothing, and each run executes it again, so it can be retried, repeated and composed safely. `A` is the success value. `E` is the union of expected errors, tracked as values in the type; unexpected failures are defects and are not in `E`. `R` is the union of services the effect still needs. Sequencing unions `E` and `R`. An effect can be passed to `runPromise`, `runSync` or `runFork` only when `R` is `never`, which means every service was provided. You run once, at the edge of the program.",rubric:[`Says an Effect is a lazy description: nothing runs at creation, and each run executes it again (a Promise is eager and cached).`,`Names the three channels correctly: A success, E expected or typed errors, R required services.`,"Says R must be `never` (all services provided) before a `run*` function accepts the effect.",`Mentions that composition unions E and R, or that defects are outside E.`],explanation:"The key ideas are laziness, the three channels, and running at the edge. Laziness gives referential transparency: an Effect value can be stored, retried and combined without doing work. The channels put failure and dependencies into the type, and `R = never` is the compile-time proof that the program is fully wired.",source:`packages/effect/src/Effect.ts:6`},{id:`core-errors-q01`,subskill:`core-errors`,concept:`expected-vs-defect`,level:1,kind:`vocab`,diagnostic:!0,prompt:`Which statement describes a **defect** in Effect?`,choices:[{text:"Any error class that has a `_tag` field.",correct:!1,probe:"`Effect.fail(new NotFound())` uses a tagged class and shows `NotFound` in `E`. Is the tag what makes a failure expected or unexpected?"},{text:"Any value in the error channel `E`, because every failure of an effect is a defect.",correct:!1,probe:"`E` is the part of the failure that the type shows to callers. What name fits a failure that callers are expected to handle?"},{text:"A rejected Promise inside `Effect.tryPromise`.",correct:!1,probe:"`tryPromise` has a `catch` function that maps the rejection to a value. Into which channel does that value go?"},{text:"An unexpected failure that is not in `E`, such as `Effect.die(x)`.",correct:!0}],explanation:"Effect has two kinds of failure. An **expected error** is in the error channel `E` and callers can handle it by type. A **defect** is a bug or an unrecoverable state: it is not in `E`, and typed recovery such as `Effect.catch` does not see it.",source:`packages/effect/src/Effect.ts:1737`},{id:`core-errors-q02`,subskill:`core-errors`,concept:`catching`,level:1,kind:`predict`,prompt:`What does this module print?`,code:`import { Effect } from "effect"

const program = Effect.fail("boom").pipe(
  Effect.catch((e) => Effect.succeed("got " + e))
)

Effect.runPromise(program).then(console.log)
`,choices:[{text:`got boom`,correct:!0},{text:`boom`,correct:!1,probe:'The handler returns `Effect.succeed("got " + e)`. Which value does the recovered effect succeed with?'},{text:"Nothing: the promise rejects, because `runPromise` rejects when an effect fails",correct:!1,probe:"What is the type of `program` after `Effect.catch`? Is any error left in `E`?"}],explanation:"`Effect.catch` handles every expected error in `E` and replaces the failure with the effect that the handler returns. The type changes from `Effect<never, string>` to `Effect<string>`: the error is gone from the type because it is handled. In v3 this function was named `catchAll`.",check:{typecheck:!0,expectedOutput:`got boom`},source:`migration/error-handling.md:11`},{id:`core-errors-q03`,subskill:`core-errors`,concept:`tagged-errors`,level:2,kind:`predict`,diagnostic:!0,prompt:"What is the type of `program`?",code:`import { Data, Effect } from "effect"

class NotFound extends Data.TaggedError("NotFound")<{
  readonly id: number
}> {}
class Timeout extends Data.TaggedError("Timeout")<{}> {}

declare const load: Effect.Effect<
  string,
  NotFound | Timeout
>

export const program = load.pipe(
  Effect.catchTag("NotFound", (e) =>
    Effect.succeed("no user " + e.id))
)
`,choices:[{text:"`Effect<string, NotFound | Timeout>`",correct:!1,probe:"After the handler has run for `NotFound`, can `program` still fail with `NotFound`? What would a precise type say?"},{text:"`Effect<string, Timeout>`",correct:!0},{text:"`Effect<string, never>`",correct:!1,probe:'The handler is registered for one tag. What happens to a `Timeout` that reaches `catchTag("NotFound", ...)`?'},{text:"`Effect<string | NotFound, Timeout>`",correct:!1,probe:'The handler returns `Effect.succeed("no user " + e.id)`. What is the success type of that effect?'}],explanation:"`catchTag` narrows the union in `E` by its `_tag` discriminant. The handled member `NotFound` is removed from the error channel, and `Timeout` passes through untouched. The error channel therefore always lists exactly the errors that are still unhandled.",check:{typecheck:!0},source:`packages/effect/src/Effect.ts:2918`},{id:`core-errors-q04`,subskill:`core-errors`,concept:`catching`,level:2,kind:`flaw`,prompt:'`load` can fail only with `NotFound`. What happens with this `catchTag("Timeout", ...)`?',code:`import { Data, Effect } from "effect"

class NotFound extends Data.TaggedError("NotFound")<{
  readonly id: number
}> {}
class Timeout extends Data.TaggedError("Timeout")<{}> {}

declare const load: Effect.Effect<string, NotFound>

export const program = load.pipe(
  Effect.catchTag("Timeout", () =>
    Effect.succeed("slow"))
)
`,choices:[{text:`It compiles; the handler is dead code and is skipped at runtime.`,correct:!1,probe:"`catchTag` takes its tag parameter from the `_tag` values in `E`. Which string literals does that type allow here?"},{text:"It compiles and widens the error type to `NotFound | Timeout`.",correct:!1,probe:"A handler removes an error from `E`. How could handling an error add it to the type?"},{text:'It does not compile: `"Timeout"` is not a `_tag` in `E`.',correct:!0}],explanation:'The tag argument of `catchTag` is typed from the `_tag` values that exist in `E`. Because `E` is only `NotFound`, the literal `"Timeout"` is rejected by the compiler. The benefit: when an upstream function stops failing with an error, the compiler points to every handler that is now obsolete.',check:{typecheck:!1,expectTypeError:!0},source:`packages/effect/src/Effect.ts:2918`},{id:`core-errors-q05`,subskill:`core-errors`,concept:`expected-vs-defect`,level:2,kind:`predict`,prompt:`What does this module print?`,code:`import { Effect } from "effect"

const program = Effect.fail("boom").pipe(
  Effect.orDie,
  Effect.catch(() => Effect.succeed("recovered"))
)

console.log(Effect.runSyncExit(program)._tag)
`,choices:[{text:`Success`,correct:!1,probe:"What is the `E` type after `Effect.orDie`? Which errors are left for `Effect.catch` to handle?"},{text:`Failure`,correct:!0},{text:"Nothing: `orDie` terminates the process",correct:!1,probe:"`Effect.orDie` returns an `Effect<A, never, R>`, which is still a description. What in that type could end the process?"}],explanation:"`Effect.orDie` converts the expected error into a **defect**, so the type becomes `Effect<never>` with an empty error channel. `Effect.catch` handles only expected errors, so its handler never runs and the exit is a `Failure` that holds a `Die` reason. To recover from defects you need `Effect.catchDefect` or `Effect.catchCause`.",check:{typecheck:!0,expectedOutput:`Failure`},source:`packages/effect/src/Effect.ts:3991`},{id:`core-errors-q06`,subskill:`core-errors`,concept:`tagged-errors`,level:3,kind:`apply`,prompt:"Which line, placed at the comment, fails the function with a typed `NotFound`, so that the result is `Effect<string, NotFound>`?",code:`import { Data, Effect } from "effect"

class NotFound extends Data.TaggedError("NotFound")<{
  readonly id: number
}> {}
class Timeout extends Data.TaggedError("Timeout")<{}> {}

export const find = Effect.fn("find")(
  function*(id: number) {
    if (id < 0) {
      // fail here
    }
    return "user " + id
  }
)
`,choices:[{text:"`throw new NotFound({ id })`",correct:!1,probe:"The type system cannot see a `throw`. If the generator body throws, which kind of failure can Effect record: one in `E`, or one outside it?"},{text:"`return new NotFound({ id })`",correct:!1,probe:'A `return` in the generator sets the success value. Would a caller\'s `catchTag("NotFound", ...)` ever see it?'},{text:"`return yield* new NotFound({ id })`",correct:!0},{text:"`return Effect.fail(new NotFound({ id }))`",correct:!1,probe:"This line returns an Effect **value** from the generator and nobody runs it. What does the success type `A` of `find` become?"}],explanation:"Instances of `Data.TaggedError` and `Schema.TaggedError` are yieldable: `yield* new NotFound({ id })` fails the generator with that error and adds `NotFound` to `E`. The `return` in front tells TypeScript that the function does not continue. A plain `throw` would become a defect, and a `return` without `yield*` would make the error (or the unrun effect) a success value.",check:{typecheck:!0},source:`ai-docs/src/01_effect/01_basics/02_effect-fn.ts:27`},{id:`core-errors-q07`,subskill:`core-errors`,concept:`cause-exit`,level:3,kind:`predict`,diagnostic:!0,prompt:"`run` returns the reason tags of a failed effect. What does this module print?",code:`import { Effect, Exit } from "effect"

const run = (e: Effect.Effect<unknown, unknown>) => {
  const exit = Effect.runSyncExit(e)
  return Exit.isFailure(exit)
    ? exit.cause.reasons.map((r) => r._tag).join()
    : "ok"
}

const boom = () => {
  throw new Error("x")
}

console.log(
  run(Effect.fail("a")),
  run(Effect.sync(boom)),
  run(Effect.try(boom))
)
`,choices:[{text:`Fail Fail Fail`,correct:!1,probe:"`Effect.sync` has the type `Effect<A>` with `E = never`. Can a failure of that effect be a `Fail` reason, which carries a value of type `E`?"},{text:`Fail Die Die`,correct:!1,probe:"`Effect.try` exists for code that may throw. Into which channel does it put the thrown value?"},{text:`Fail Die Fail`,correct:!0},{text:`Fail ok ok`,correct:!1,probe:"`runSyncExit` runs the thunk, and the thunk throws. Can the exit be a `Success`?"}],explanation:"A `Cause` lists reasons with the tags `Fail`, `Die` or `Interrupt`. `Effect.fail` gives a `Fail` reason, which is an expected error. A throw inside `Effect.sync` is a defect, so the reason is `Die`. `Effect.try` catches the throw and puts it in `E` (as `Cause.UnknownError` when no `catch` mapper is given), so the reason is `Fail` again.",check:{typecheck:!0,expectedOutput:`Fail Die Fail`},source:`migration/cause.md:20`},{id:`core-errors-q08`,subskill:`core-errors`,concept:`cause-exit`,level:3,kind:`vocab`,prompt:"What is an `Exit<A, E>` in Effect v4?",choices:[{text:"The process exit code that `runMain` passes to `process.exit` when the program ends.",correct:!1,probe:"`Effect.exit(effect)` returns an `Effect<Exit<A, E>>` for any effect, also deep inside a program. Would a process exit code make sense there?"},{text:"The outcome of a finished effect: `Success` with an `A`, or `Failure` with a `Cause<E>`.",correct:!0},{text:"An alias of `Result<A, E>` (v3 `Either`): it holds the success value or the typed error.",correct:!1,probe:"An effect can also end with a defect or by interruption. Where would `Result<A, E>` put those two outcomes?"}],explanation:"`Exit` is the lossless outcome of a run: `Success(value)` or `Failure(cause)`. The `Cause` keeps every reason for the failure, which includes expected errors (`Fail`), defects (`Die`) and interruption (`Interrupt`). `Result<A, E>` (v3 `Either`) keeps only the typed part, which is why `Effect.result` cannot capture a defect and `Effect.exit` can.",source:`migration/cause.md:23`},{id:`core-errors-q09`,subskill:`core-errors`,concept:`accumulation`,level:4,kind:`predict`,prompt:`What does this module print?`,code:`import { Effect } from "effect"

const checks = [
  Effect.fail("a"),
  Effect.succeed(1),
  Effect.fail("b")
]

Effect.runPromise(
  Effect.all(checks, { mode: "result" })
).then(
  (rs) => console.log(rs.map((r) => r._tag).join(" ")),
  (e) => console.log("rejected " + e)
)
`,choices:[{text:`rejected a`,correct:!1,probe:'That is the default mode of `Effect.all`, which stops at the first failure. What would a mode named `"result"` put in the output array instead of stopping?'},{text:`Failure Success Failure`,correct:!0},{text:`Success`,correct:!1,probe:"The output of `Effect.all` over an array has one entry for each input. How many inputs are there?"}],explanation:'By default `Effect.all` short-circuits: the first failure fails the whole effect. With `{ mode: "result" }` every effect runs, and each outcome is captured as a `Result` (`Success` or `Failure`), so the combined effect cannot fail with a typed error. This is one way to do error **accumulation**; `Result` is the v4 name for v3 `Either`.',check:{typecheck:!0,expectedOutput:`Failure Success Failure`},source:`packages/effect/src/Effect.ts:542`},{id:`core-errors-q10`,subskill:`core-errors`,concept:`accumulation`,level:4,kind:`apply`,prompt:"A form has 10 fields and `check(field)` is an `Effect<Field, FieldError>`. The UI must show **all** field errors at once. Which expression gives an effect that fails with every `FieldError`?",choices:[{text:"`Effect.validate(fields, check)`",correct:!0},{text:"`Effect.forEach(fields, check)`",correct:!1,probe:"`forEach` has the error type `FieldError`, a single error. What must it do when the first field fails?"},{text:'`Effect.all(fields.map(check), { concurrency: "unbounded" })`',correct:!1,probe:"Concurrency changes when the checks run. Does the error type of this expression change from one `FieldError` to many?"},{text:"`Effect.forEach(fields, check).pipe(Effect.catch((e) => Effect.fail([e])))`",correct:!1,probe:`The handler receives the error that stopped the loop. How many errors has the loop seen at that moment?`}],explanation:"`Effect.validate` always evaluates every element and, if any fail, fails with a non-empty array of **all** the errors: `Effect<Array<Field>, NonEmptyArray<FieldError>>`. `Effect.forEach` and `Effect.all` short-circuit on the first failure by default, whatever the concurrency. `Effect.partition` is the variant that never fails and returns both lists.",source:`packages/effect/src/Effect.ts:647`},{id:`core-errors-q11`,subskill:`core-errors`,concept:`reasons`,level:4,kind:`predict`,prompt:"What is the error channel `E` of `program`?",code:`import { Data, Effect } from "effect"

class RateLimit extends Data.TaggedError("RateLimit")<{
  readonly retryAfter: number
}> {}
class Quota extends Data.TaggedError("Quota")<{}> {}
class AiError extends Data.TaggedError("AiError")<{
  readonly reason: RateLimit | Quota
}> {}

declare const callModel: Effect.Effect<string, AiError>

export const program = callModel.pipe(
  Effect.catchReason(
    "AiError",
    "RateLimit",
    (r) => Effect.succeed("retry in " + r.retryAfter)
  )
)
`,choices:[{text:"`never`: the `AiError` is handled.",correct:!1,probe:"The handler covers the reason `RateLimit`. What does `program` do when the reason is `Quota`?"},{text:"`AiError`: the parent error stays in the error channel.",correct:!0},{text:"`Quota`: the remaining reason replaces the parent error in `E`.",correct:!1,probe:"Which API has the job of moving the reasons into the error channel: `catchReason` or `unwrapReason`?"}],explanation:"`Effect.catchReason(errorTag, reasonTag, handler)` handles one specific `reason` inside a tagged error. The parent error is not removed from the error channel, because an `AiError` with another reason still passes through. An optional fourth argument is a catch-all handler for the other reasons.",check:{typecheck:!0},source:`migration/error-handling.md:167`},{id:`core-errors-q12`,subskill:`core-errors`,concept:`reasons`,level:4,kind:`connect`,prompt:"What is the error channel `E` of `program`, and why is this step useful?",code:`import { Data, Effect } from "effect"

class RateLimit extends Data.TaggedError("RateLimit")<{
  readonly retryAfter: number
}> {}
class Quota extends Data.TaggedError("Quota")<{}> {}
class AiError extends Data.TaggedError("AiError")<{
  readonly reason: RateLimit | Quota
}> {}

declare const callModel: Effect.Effect<string, AiError>

export const program = callModel.pipe(
  Effect.unwrapReason("AiError")
)
`,choices:[{text:"`AiError | RateLimit | Quota`: the reasons are added next to the parent error.",correct:!1,probe:"After unwrapping, every `AiError` has been turned into its reason. Which failures of type `AiError` could still be left?"},{text:"`never`: unwrapping turns the reasons into defects.",correct:!1,probe:"Which operator from this subskill turns expected errors into defects? Is `unwrapReason` a second name for it?"},{text:"`RateLimit | Quota`: the reasons replace the parent error.",correct:!0}],explanation:'`Effect.unwrapReason("AiError")` moves the `reason` values into the error channel and removes the wrapper: `E` becomes `RateLimit | Quota`. After that, the normal tagged-error tools such as `Effect.catchTags` work on the reasons directly. Use `catchReason` to handle one reason in place, and `unwrapReason` to handle all of them as a union.',check:{typecheck:!0},source:`ai-docs/src/01_effect/04_errors/20_reason-errors.ts:56`},{id:`core-errors-q13`,subskill:`core-errors`,concept:`catching`,level:5,kind:`predict`,edge:!0,prompt:`The effect fails with a typed error, and then its finalizer dies. What does this module print?`,code:`import { Effect } from "effect"

const program = Effect.fail("error").pipe(
  Effect.ensuring(Effect.die("finalizer bug")),
  Effect.catch(() => Effect.succeed("recovered"))
)

const exit = Effect.runSyncExit(program)
console.log(exit._tag)
`,choices:[{text:'Success: `Effect.catch` handles the typed error `"error"`',correct:!1,probe:"If the handler ran and the result were a `Success`, what would happen to the information that a finalizer hit a bug?"},{text:`Failure`,correct:!0},{text:"Success: the `ensuring` finalizer runs after `catch`, so its defect comes too late",correct:!1,probe:'`ensuring` is applied to `Effect.fail("error")` before `catch` in the pipeline. Which effect does the finalizer belong to?'}],explanation:'The cause holds two reasons here: `Fail("error")` and `Die("finalizer bug")`. In v4, every operator that recovers from typed errors skips a cause that also contains a defect: the handler does not run, and the typed error is converted to a defect too. So **defects take precedence**, and a bug cannot be hidden by a recovery handler. Use `Effect.catchCause` or `Effect.catchDefect` to handle such causes.',check:{typecheck:!0,expectedOutput:`Failure`},source:`migration/error-handling.md:97`},{id:`core-errors-q14`,subskill:`core-errors`,concept:`expected-vs-defect`,level:5,kind:`explain`,prompt:"You write a repository function that queries a database. Explain how you decide which failures go into the error channel `E` and which become defects, and name the Effect tools for each choice.",modelAnswer:"A failure goes into `E` when a caller can do something with it: a missing row, a unique-constraint conflict, a timeout that can be retried. I model each as a tagged error (`Data.TaggedError` or `Schema.TaggedError`), raise it with `Effect.fail` or `yield* new MyError(...)`, and callers handle it with `catchTag`, `catchTags` or `catch`. A failure becomes a defect when it is a bug or cannot be handled: a broken invariant, a malformed query, a programming error. Defects come from `Effect.die`, from throws inside `Effect.sync`, or from `Effect.orDie` applied to errors that I do not want callers to deal with. Defects stay out of the type, typed handlers skip them, and they surface in the `Cause` as `Die` reasons, where `catchCause` or `catchDefect` at the edge can log them.",rubric:[`States the rule: expected errors are failures a caller can handle; defects are bugs or unrecoverable states.`,"Names how expected errors are made and handled: `Effect.fail` or a yielded tagged error, then `catch` / `catchTag` / `catchTags`.","Names how defects arise: `Effect.die`, a throw in `Effect.sync`, or `Effect.orDie`.","Says defects are not in `E`, and typed handlers skip them (only `catchCause` / `catchDefect` see them)."],explanation:"The split between expected errors and defects is a design decision that you make for each failure. `E` should list only what callers can act on, as a union of tagged errors. Everything else is a defect: it keeps signatures honest and still reaches the `Cause`, so nothing is lost.",source:`packages/effect/src/Effect.ts:1732`},{id:`core-services-q01`,subskill:`core-services`,concept:`r-channel`,level:1,kind:`vocab`,diagnostic:!0,prompt:"`Database` is a `Context.Service` class. Inside `Effect.gen`, what does `const db = yield* Database` do?",choices:[{text:"It constructs a new `Database` instance each time the line runs.",correct:!1,probe:`The class body is empty and the implementation is provided later. What would a constructor call build?`},{text:"It gives the provided implementation and adds `Database` to the effect's `R` type.",correct:!0},{text:`It reads a global singleton that was registered at import time; the type of the effect does not change.`,correct:!1,probe:"If the lookup were global and untyped, how could the compiler reject `Effect.runPromise` for a program whose service was never provided?"}],explanation:"A `Context.Service` class is a key, and it is also an Effect that asks the runtime for the implementation under that key. Yielding it gives the implementation and records the need in the **requirements channel** `R`. The implementation comes from whoever provides it later, which is what makes this dependency injection.",source:`migration/yieldable.md:68`},{id:`core-services-q02`,subskill:`core-services`,concept:`r-channel`,level:1,kind:`predict`,prompt:"What is the inferred type of `program`?",code:`import { Context, Effect } from "effect"

class Db extends Context.Service<Db, {
  readonly find: (id: number) => Effect.Effect<string>
}>()("app/Db") {}
class Log extends Context.Service<Log, {
  readonly info: (s: string) => Effect.Effect<void>
}>()("app/Log") {}

export const program = Effect.gen(function*() {
  const db = yield* Db
  const log = yield* Log
  const name = yield* db.find(1)
  yield* log.info(name)
  return name
})
`,choices:[{text:"`Effect<string, never, Db | Log>`",correct:!0},{text:"`Effect<string, never, never>`",correct:!1,probe:"The implementations of `Db` and `Log` are not in this file. Which part of the type tells a caller that they must be supplied?"},{text:"`Effect<string, never, Db & Log>`",correct:!1,probe:"`R` grows by one member for each `yield*` of a service, like `E` grows for each error. Which type operator adds alternatives one by one?"},{text:"`Effect<string, Db | Log, never>`",correct:!1,probe:`The second parameter is for failures. Is a service that the program needs a way for the program to fail?`}],explanation:'Each `yield*` of a service adds its key to `R`, and the generator unions them: `Db | Log`. The union reads as "needs all of these". This is why requirements compose without any wiring code: the type of a large program lists every service it uses.',check:{typecheck:!0},source:`migration/services.md:136`},{id:`core-services-q03`,subskill:`core-services`,concept:`service-definition`,level:2,kind:`apply`,prompt:"`DbShape` is the interface of the implementation. Which line defines the service `Db` in Effect v4?",choices:[{text:'`class Db extends Context.Tag("app/Db")<Db, DbShape>() {}`',correct:!1,probe:"The v4 migration guide says that one API replaced `Context.Tag`, `Effect.Tag` and `Effect.Service`. Can `Context.Tag` still be the answer?"},{text:'`class Db extends Effect.Service<Db>()("app/Db", { effect: makeDb }) {}`',correct:!1,probe:"In v4 the service definitions live in one module, and it is not `Effect`. Which module holds the map of services at runtime?"},{text:'`class Db extends Context.Service<Db, DbShape>()("app/Db") {}`',correct:!0}],explanation:"v4 has one way to define a service: `Context.Service<Self, Shape>()(id)`. The type parameters come first and the string id is passed to the returned constructor. It replaces v3 `Context.Tag`, `Context.GenericTag`, `Effect.Tag` and `Effect.Service`.",source:`migration/services.md:228`},{id:`core-services-q04`,subskill:`core-services`,concept:`r-channel`,level:2,kind:`apply`,prompt:"In a unit test you want to run `program` with a hand-written `Greeter`. Which expression has the type `Effect<string>` and can be run?",code:`import { Context, Effect } from "effect"

class Greeter extends Context.Service<Greeter, {
  readonly greet: (name: string) => string
}>()("app/Greeter") {}

// Effect<string, never, Greeter>
export const program = Effect.gen(function*() {
  const greeter = yield* Greeter
  return greeter.greet("Ada")
})

export const fake = { greet: (n: string) => "hi " + n }
`,choices:[{text:"`program.pipe(Effect.provide(Greeter, fake))`",correct:!1,probe:"`Effect.provide` takes a Layer or a Context as its dependency argument. Is the key `Greeter` either of them?"},{text:"`program.pipe(Effect.provide(fake))`",correct:!1,probe:"`Effect.provide` takes a Layer or a Context. A plain object names no key, so how would the runtime know which service it implements?"},{text:"`program.pipe(Effect.provideService(Greeter, fake))`",correct:!0},{text:"`Effect.runPromise(program, { services: [[Greeter, fake]] })`",correct:!1,probe:"`runPromise` accepts only effects with `R = never`. Can the program reach `runPromise` before its requirement is removed?"}],explanation:"`Effect.provideService(Key, implementation)` pairs a key with one implementation and removes that key from `R`. `Effect.provide` is for a `Layer` (or a `Context`), which is the tool when construction needs effects, other services or resources. In tests, `provideService` with a small fake is often enough.",check:{typecheck:!0},source:`packages/effect/src/Effect.ts:6871`},{id:`core-services-q05`,subskill:`core-services`,concept:`layer-construction`,level:2,kind:`vocab`,prompt:"What does the type `Layer.Layer<Db, ConfigError, Config>` say?",choices:[{text:"It needs a `Db`, can fail with `ConfigError`, and produces a `Config`.",correct:!1,probe:"`Effect.provide(layer)` removes services from the `R` of an effect. Which of the layer's type parameters must then name the services that the layer gives?"},{text:"It builds a `Db`, construction can fail with `ConfigError`, and it needs a `Config` to build.",correct:!0},{text:"It is an effect that succeeds with `Db`, fails with `ConfigError`, and needs `Config`: an alias of `Effect<Db, ConfigError, Config>`.",correct:!1,probe:"An `Effect<Db, ...>` succeeds with the implementation as a plain value. What extra facts must a recipe keep, so that it can be shared, memoized and released?"}],explanation:"`Layer<ROut, E, RIn>` reads: output services first, then the construction error, then the input services. A layer is a recipe, not an effect: it is built once, its result is shared (memoized), and it can own resources that are released when its scope closes. Reading the three parameters in the right order is needed for all layer wiring.",source:`packages/effect/src/Layer.ts:48`},{id:`core-services-q06`,subskill:`core-services`,concept:`layer-composition`,level:3,kind:`predict`,diagnostic:!0,prompt:"What are the types of `A` and `B`?",code:`import { Context, Effect, Layer } from "effect"

class Config extends Context.Service<Config, {
  readonly url: string
}>()("app/Config") {}
class Db extends Context.Service<Db, {
  readonly query: (sql: string) => string
}>()("app/Db") {}

declare const ConfigLive: Layer.Layer<Config>
declare const DbLive: Layer.Layer<Db, never, Config>

export const A = DbLive.pipe(
  Layer.provide(ConfigLive)
)
export const B = DbLive.pipe(
  Layer.provideMerge(ConfigLive)
)
`,choices:[{text:"`A: Layer<Db | Config>` and `B: Layer<Db | Config>`; `provideMerge` only builds concurrently.",correct:!1,probe:`If both had the same type and the same outputs, why would the library keep two names for them?`},{text:"`A: Layer<Db, never, Config>` and `B: Layer<Db>`",correct:!1,probe:"`Layer.provide(ConfigLive)` feeds a `Config` into `DbLive`. After that, which input of `A` is still open?"},{text:"`A: Layer<Db>` and `B: Layer<Db | Config>`",correct:!0},{text:"`A: Layer<Config>` and `B: Layer<Config | Db>`",correct:!1,probe:"In `DbLive.pipe(Layer.provide(ConfigLive))`, which layer is the one being completed, and which one is only its dependency?"}],explanation:"`Layer.provide` wires `ConfigLive` into `DbLive` and hides it: the result exposes only `Db`. `Layer.provideMerge` does the same wiring and also passes the dependency's services through, so the result exposes `Db | Config`. Use `provide` to encapsulate a dependency, and `provideMerge` when the program itself also needs that service.",check:{typecheck:!0},source:`ai-docs/src/01_effect/03_services/20_layer-composition.ts:63`},{id:`core-services-q07`,subskill:`core-services`,concept:`layer-composition`,level:3,kind:`flaw`,prompt:"`program` uses both `Db` and `Config`. The compiler rejects the last line. What is the smallest fix?",code:`import { Context, Effect, Layer } from "effect"

class Config extends Context.Service<Config, {
  readonly url: string
}>()("app/Config") {}
class Db extends Context.Service<Db, {
  readonly query: (sql: string) => string
}>()("app/Db") {}

declare const ConfigLive: Layer.Layer<Config>
declare const DbLive: Layer.Layer<Db, never, Config>
declare const program: Effect.Effect<
  string,
  never,
  Db | Config
>

const AppLive = DbLive.pipe(Layer.provide(ConfigLive))

Effect.runPromise(program.pipe(Effect.provide(AppLive)))
`,choices:[{text:"Build `AppLive` with `Layer.provideMerge(ConfigLive)`.",correct:!0},{text:"Swap the order: `ConfigLive.pipe(Layer.provide(DbLive))`.",correct:!1,probe:"`ConfigLive` has no inputs. What would feeding `Db` into it change, and which of its inputs would that satisfy?"},{text:"Nothing is missing in the layers; add `Effect.scoped` around the program.",correct:!1,probe:"The compiler says that `Config` is not assignable to `never`. Is `Config` a scope, or a service that nobody exposed to the program?"}],explanation:"`Layer.provide` hides the dependency, so `AppLive` is `Layer<Db>`: the program's own `Config` requirement stays in `R`, and `runPromise` rejects it. `Layer.provideMerge` keeps `Config` in the output, which gives `Layer<Db | Config>`. The compiler error names exactly the service that is still missing.",check:{typecheck:!1,expectTypeError:!0},source:`packages/effect/src/Layer.ts:1606`},{id:`core-services-q08`,subskill:`core-services`,concept:`layer-construction`,level:3,kind:`apply`,prompt:"To build `Db` you must read the `Config` service and then open a connection pool, which is an Effect that can fail with `PoolError`. Which constructor fits?",choices:[{text:"`Layer.succeed(Db, makeDb(config))`",correct:!1,probe:"`Layer.succeed` takes an implementation that already exists. At module load time, before any layer is built, where does `config` come from?"},{text:"`Layer.sync(Db, () => makeDb())`",correct:!1,probe:"A synchronous thunk cannot `yield*`. How would it ask for the `Config` service or wait for the pool?"},{text:"`Effect.provideService(Db, impl)` at every place that uses `Db`",correct:!1,probe:"Each call site would need a ready `impl`. How many pools would be open if ten call sites each made their own?"},{text:"`Layer.effect(Db, Effect.gen(function*() { ... }))`",correct:!0}],explanation:"`Layer.effect(Key, effect)` builds the service with an Effect, here a generator that yields `Config` and opens the pool. The effect's requirements become the layer's inputs, and its errors become the construction error, so the result is `Layer<Db, PoolError, Config>`. `Layer.succeed` and `Layer.sync` are for implementations that need no other service and no effect.",source:`packages/effect/src/Layer.ts:1029`},{id:`core-services-q09`,subskill:`core-services`,concept:`memoization`,level:4,kind:`predict`,prompt:"Both `DbLive` and `CacheLive` depend on `CfgLive`. What does this module print?",code:`import { Console, Context, Effect, Layer } from "effect"

class Cfg extends Context.Service<Cfg, {}>()("Cfg") {}
class Db extends Context.Service<Db, {}>()("Db") {}
class Cache extends Context.Service<Cache, {}>()("Cache") {}

const CfgLive = Layer.effect(
  Cfg,
  Console.log("build Cfg").pipe(Effect.as({}))
)
const needsCfg = Effect.as(Cfg, {})

const DbLive = Layer.effect(Db, needsCfg).pipe(
  Layer.provide(CfgLive)
)
const CacheLive = Layer.effect(Cache, needsCfg).pipe(
  Layer.provide(CfgLive)
)
const App = Layer.merge(DbLive, CacheLive)
Effect.runPromise(Effect.provide(Effect.void, App))
`,choices:[{text:"build Cfg, twice: each `Layer.provide(CfgLive)` builds its own copy",correct:!1,probe:"With two copies, `Db` and `Cache` would each hold a different `Cfg`. Is that what you want for a connection pool that both should share?"},{text:`build Cfg, once`,correct:!0},{text:"Nothing: `Effect.void` uses no service, so no layer is built",correct:!1,probe:"`Effect.provide(effect, layer)` builds the layer and then runs the effect. Does it inspect the effect first to see which services it will use?"}],explanation:"Layers are **memoized** during a build: the same layer value (`CfgLive`) is constructed once and shared by every layer that depends on it. This is why a diamond in the dependency graph gives one database pool, not two. The memoization key is the layer object, which is here the single `const CfgLive`.",check:{typecheck:!0,expectedOutput:`build Cfg`},source:`packages/effect/src/Layer.ts:1262`},{id:`core-services-q10`,subskill:`core-services`,concept:`service-definition`,level:4,kind:`flaw`,prompt:"A teammate who knows v3 `Effect.Service` wrote this. The compiler rejects `Logger.Default`. What is the v4 fix?",code:`import { Context, Effect } from "effect"

class Logger extends Context.Service<Logger>()(
  "app/Logger",
  {
    make: Effect.sync(() => ({
      info: (msg: string) => Effect.log(msg)
    }))
  }
) {}

const program = Effect.gen(function*() {
  const logger = yield* Logger
  yield* logger.info("hello")
})

Effect.runPromise(
  program.pipe(Effect.provide(Logger.Default))
)
`,choices:[{text:"Rename it: v4 generates the layer as `Logger.Live` in place of `Logger.Default`.",correct:!1,probe:"The v4 guide says that `make` stores the constructor effect on the class. Does storing an effect also create a layer under any name?"},{text:"Pass the effect directly: `Effect.provide(Logger.make)`.",correct:!1,probe:"`Logger.make` is an Effect that returns a plain object. Which key would `Effect.provide` file that object under?"},{text:"Define it yourself: `static readonly layer = Layer.effect(this, this.make)`.",correct:!0}],explanation:"In v4, `Context.Service` with a `make` option stores the constructor effect on the class but does **not** generate a layer. You build the layer explicitly with `Layer.effect(this, this.make)` and wire its dependencies with `Layer.provide`; the v3 `dependencies` option is gone. The naming convention is `layer` (with variants such as `layerTest`), not `Default` or `Live`.",check:{typecheck:!1,expectTypeError:!0},source:`migration/services.md:174`},{id:`core-services-q11`,subskill:`core-services`,concept:`layer-construction`,level:4,kind:`apply`,prompt:"A `MessageStore` has two ready layers, `layerInMemory` and `layerRemote`. Which one to use depends on a `Config` value that is read with an Effect at startup. How do you get **one** `MessageStore` layer?",choices:[{text:"`Layer.unwrap(Effect.gen(function*() { const mem = yield* useInMemory; return mem ? layerInMemory : layerRemote }))`",correct:!0},{text:"`Layer.effect(MessageStore, Effect.gen(function*() { const mem = yield* useInMemory; return mem ? layerInMemory : layerRemote }))`",correct:!1,probe:"`Layer.effect` expects the effect to return the service implementation. What does this effect return?"},{text:"`Layer.merge(layerInMemory, layerRemote)`, so that both are available and the config picks one later",correct:!1,probe:"Both layers provide the same key `MessageStore`. After the merge, how many implementations can sit under one key?"}],explanation:"`Layer.unwrap` takes an `Effect<Layer<...>>` and flattens it into a Layer: the effect runs when the layer is built, and the layer it returns is then built in its place. The requirements and errors of the effect are added to those of the resulting layer. This is the tool for a layer that is selected or parameterised by configuration.",source:`ai-docs/src/01_effect/03_services/20_layer-unwrap.ts:4`},{id:`core-services-q12`,subskill:`core-services`,concept:`memoization`,level:4,kind:`predict`,prompt:`The same layer is provided at two places. What does this module print?`,code:`import { Console, Context, Effect, Layer } from "effect"

class Db extends Context.Service<Db, {}>()("Db") {}

const DbLive = Layer.effect(
  Db,
  Console.log("build Db").pipe(Effect.as({}))
)

const useDb = Effect.gen(function*() {
  yield* Db
})

const program = Effect.gen(function*() {
  yield* useDb.pipe(Effect.provide(DbLive))
  yield* useDb.pipe(Effect.provide(DbLive))
  yield* Console.log("done")
})

Effect.runPromise(program)
`,choices:[{text:`build Db, done`,correct:!1,probe:"Each `Effect.provide` builds the layer, runs its effect, and then closes the layer's scope. After the first line has finished, what is left of the first `Db`?"},{text:`build Db, build Db, done`,correct:!0},{text:`done`,correct:!1,probe:"`useDb` yields `Db`, so something must have built an implementation. Which call in each line does that?"}],explanation:"The two `Effect.provide` calls are siblings: each builds `DbLive`, runs its effect, and releases the layer. In v4 a **nested** `provide` reuses a layer that an enclosing `provide` already built, but siblings do not share. For this reason you compose one app layer and provide it once at the entrypoint; a local `provide` in a hot path would rebuild the service on every call.",check:{typecheck:!0,expectedOutput:`build Db
build Db
done`},source:`migration/layer-memoization.md:11`},{id:`core-services-q13`,subskill:`core-services`,concept:`memoization`,level:5,kind:`predict`,edge:!0,prompt:"`dbLayer` is a function that returns the layer. What does this module print?",code:`import { Console, Context, Effect, Layer } from "effect"

class Db extends Context.Service<Db, {}>()("Db") {}
class Users extends Context.Service<Users, {}>()("Users") {}
class Posts extends Context.Service<Posts, {}>()("Posts") {}

const build = Console.log("build Db").pipe(Effect.as({}))
const dbLayer = () => Layer.effect(Db, build)
const needsDb = Effect.as(Db, {})

const App = Layer.merge(
  Layer.effect(Users, needsDb).pipe(
    Layer.provide(dbLayer())
  ),
  Layer.effect(Posts, needsDb).pipe(
    Layer.provide(dbLayer())
  )
)
Effect.runPromise(Effect.provide(Effect.void, App))
`,choices:[{text:"build Db, once: layers are memoized by the service key `Db`",correct:!1,probe:"If the key were the service, two different layers for `Db` (a real one and a test one) could not exist in one graph. What else could identify 'the same layer'?"},{text:`build Db, twice`,correct:!0},{text:`build Db, once: the second layer has the same code, so it is structurally equal`,correct:!1,probe:"Two calls of `dbLayer()` return two objects. Can a cache compare the closures inside them without running them?"}],explanation:"Layer memoization is keyed by the identity of the layer **value**. Each call of `dbLayer()` returns a new object, so the build sees two different layers and constructs `Db` twice: `Users` and `Posts` now hold separate databases. Store a shared layer in a `const` (or a `static readonly layer`), and keep parameterised layer factories for cases where separate instances are intended.",check:{typecheck:!0,expectedOutput:`build Db
build Db`},source:`packages/effect/src/Layer.ts:1263`},{id:`core-services-q14`,subskill:`core-services`,concept:`layer-composition`,level:5,kind:`explain`,prompt:"Explain how you structure the dependencies of an Effect v4 app with three services, where `Users` needs `Db` and `Db` needs `Config`. Name the role of the service class, the `R` channel, the Layer type, and the composition functions, and say where you call `Effect.provide`.",modelAnswer:"Each service is a class that extends `Context.Service<Self, Shape>()(id)`; the class is the key. Code that uses a service yields the class, which adds it to the `R` channel, so the type of the program lists what it needs. Each service has a static `layer` built with `Layer.effect(Key, effect)`; its type `Layer<ROut, E, RIn>` says what it builds, how construction can fail, and what it needs. I wire the graph with `Layer.provide` (feed a dependency in and hide it) or `Layer.provideMerge` (feed it in and keep it visible), and I combine independent layers with `Layer.mergeAll`. Shared layers are constants, so memoization builds each one once. I call `Effect.provide(AppLayer)` once at the entrypoint, which makes `R` equal to `never`, and then run the program.",rubric:["Says services are `Context.Service` classes used as keys, and that yielding one adds it to `R`.","Reads `Layer<ROut, E, RIn>` correctly and names `Layer.effect` (or `Layer.succeed`) for construction.","Distinguishes `Layer.provide` (hides the dependency) from `Layer.provideMerge` (keeps it) and mentions `merge`/`mergeAll`.",`Says the app layer is provided once at the entrypoint, and that shared layer values are built once (memoization).`],explanation:"The `R` channel lists the services that are still open, a Layer is a typed recipe that closes some of them, and layer composition continues until `R` is `never`. Because layers are memoized by identity and own their resources, one composed app layer that is provided once gives each service a single shared instance.",source:`migration/layer-memoization.md:62`},{id:`core-resources-q01`,subskill:`core-resources`,concept:`acquire-release`,level:1,kind:`predict`,diagnostic:!0,prompt:`What does this module print?`,code:`import { Console, Effect } from "effect"

const file = Effect.acquireRelease(
  Console.log("open"),
  () => Console.log("close")
)

const program = Effect.scoped(
  Effect.gen(function*() {
    yield* file
    yield* Console.log("use")
  })
)

Effect.runPromise(program)
`,choices:[{text:`open, close, use`,correct:!1,probe:"The release is registered on the scope that `Effect.scoped` creates around the whole generator. When does that scope close?"},{text:`open, use, close`,correct:!0},{text:`open, use`,correct:!1,probe:"The program ends with success. What would be the purpose of the second argument of `acquireRelease` if it ran only on failure?"}],explanation:"`Effect.acquireRelease` runs the acquire effect and registers the release as a **finalizer** on the current `Scope`. `Effect.scoped` opens that scope around the generator and closes it when the generator ends, so `close` prints after `use`. The release runs on every kind of exit, including success.",check:{typecheck:!0,expectedOutput:`open
use
close`},source:`packages/effect/src/Effect.ts:7091`},{id:`core-resources-q02`,subskill:`core-resources`,concept:`scope`,level:1,kind:`vocab`,prompt:"What is a `Scope` in Effect?",choices:[{text:`A lifetime: it collects finalizers and runs them on close.`,correct:!0},{text:"A lexical block, like `{ ... }`, in which a variable is visible.",correct:!1,probe:"A `Scope` can be created, passed to another fiber and closed later with an `Exit`. Can you do that with a lexical block?"},{text:"The set of services that an effect needs, which is the `R` channel.",correct:!1,probe:"`Scope` appears as one member **inside** `R`, next to services such as `Database`. Can it then be the whole of `R`?"},{text:`A fiber-local store for request data such as a trace id.`,correct:!1,probe:"The main operations on a scope are `addFinalizer` and `close`. Which of them would read or write request data?"}],explanation:"A `Scope` is a value that represents a lifetime. Resources register their release effects on it as finalizers, and closing the scope runs them. Because `Scope` is a service in `R`, the type shows that a resource is open and that somebody still has to decide where its lifetime ends.",source:`packages/effect/src/Scope.ts:4`},{id:`core-resources-q03`,subskill:`core-resources`,concept:`scope`,level:2,kind:`flaw`,prompt:`The compiler rejects the last line. Why, and what is the fix?`,code:`import { Console, Effect } from "effect"

const file = Effect.acquireRelease(
  Console.log("open"),
  () => Console.log("close")
)

Effect.runPromise(file)
`,choices:[{text:"`acquireRelease` returns a tuple `[resource, release]`; destructure it and call `release` yourself.",correct:!1,probe:"If you had to call `release` yourself, what would guarantee the call when the code in between fails or is interrupted?"},{text:"`file` requires a `Scope`; wrap the usage in `Effect.scoped`.",correct:!0},{text:"`Console.log` needs a `Console` service; provide it with a Layer.",correct:!1,probe:"The compiler error names the type that is not assignable to `never`. Is that type `Console`, or `Scope`?"}],explanation:"An effect made with `acquireRelease` needs an open `Scope` to register its finalizer, so `Scope` is in its requirements channel and `runPromise` rejects it. `Effect.scoped` provides a fresh scope, closes it at the end, and removes `Scope` from `R`. The compile error is the reminder that a resource has no defined lifetime yet.",check:{typecheck:!1,expectTypeError:!0},source:`packages/effect/src/Effect.ts:7152`},{id:`core-resources-q04`,subskill:`core-resources`,concept:`finalizers`,level:2,kind:`predict`,prompt:`Two resources are acquired in one scope. What does this module print?`,code:`import { Console, Effect } from "effect"

const res = (name: string) =>
  Effect.acquireRelease(
    Console.log("open " + name),
    () => Console.log("close " + name)
  )

const program = Effect.scoped(
  Effect.gen(function*() {
    yield* res("db")
    yield* res("cache")
  })
)

Effect.runPromise(program)
`,choices:[{text:`open db, open cache, close db, close cache`,correct:!1,probe:`Suppose the cache was built on top of the db connection. Which of the two must still be open while the other one shuts down?`},{text:`open db, open cache, close cache, close db`,correct:!0},{text:`open db, close db, open cache, close cache`,correct:!1,probe:"Both resources are registered on the same scope, and it closes after the generator ends. Can `close db` run before `open cache`?"}],explanation:"A scope runs its finalizers in reverse order of registration: last acquired, first released. This matches dependencies, because a later resource can depend on an earlier one. It is the same order as nested `try/finally` blocks, without the nesting.",check:{typecheck:!0,expectedOutput:`open db
open cache
close cache
close db`},source:`packages/effect/src/Scope.ts:10`},{id:`core-resources-q05`,subskill:`core-resources`,concept:`acquire-release`,level:2,kind:`predict`,prompt:`The work fails after the resource is acquired. What does this module print?`,code:`import { Console, Effect } from "effect"

const file = Effect.acquireRelease(
  Console.log("open"),
  () => Console.log("close")
)

const program = Effect.scoped(
  Effect.gen(function*() {
    yield* file
    return yield* Effect.fail("boom")
  })
)

Effect.runPromiseExit(program).then((exit) =>
  console.log(exit._tag)
)
`,choices:[{text:`open, Failure`,correct:!1,probe:"A file handle that is not closed after an error is a leak. Which problem is `acquireRelease` there to prevent?"},{text:`open, Failure, close`,correct:!1,probe:"`Effect.scoped` closes its scope before it completes. Can the promise of the whole program resolve before the scoped effect has completed?"},{text:`open, close, Failure`,correct:!0}],explanation:"The finalizer runs when the scope closes, whatever the `Exit` is. The failure ends the generator, `Effect.scoped` closes the scope and runs `close`, and only then does the failure propagate to the caller. The release function also receives that `Exit`, in case the cleanup must differ for success and failure.",check:{typecheck:!0,expectedOutput:`open
close
Failure`},source:`packages/effect/src/Effect.ts:7092`},{id:`core-resources-q06`,subskill:`core-resources`,concept:`scope`,level:3,kind:`predict`,diagnostic:!0,prompt:"A helper applies `Effect.scoped` directly to the resource. What does this module print?",code:`import { Console, Effect } from "effect"

const open = Effect.acquireRelease(
  Console.log("open").pipe(Effect.as({ id: 1 })),
  () => Console.log("close")
)

const getConn = Effect.scoped(open)

const program = Effect.gen(function*() {
  const conn = yield* getConn
  yield* Console.log("use " + conn.id)
})

Effect.runPromise(program)
`,choices:[{text:`open, use 1, close`,correct:!1,probe:"`Effect.scoped(open)` closes its scope when the effect inside it ends. Which effect is inside it: the whole program, or only `open`?"},{text:`open, close, use 1`,correct:!0},{text:`open, use 1`,correct:!1,probe:"The scope around `open` is closed at some moment, and closing runs the finalizer. Is there a path where the scope stays open forever?"}],explanation:"`Effect.scoped` closes the scope as soon as the wrapped effect ends. Here it wraps only the acquisition, so the connection is released before `program` uses it: a use-after-release bug that still compiles. Put `Effect.scoped` around the whole usage, or leave `Scope` in the type and let the caller (or a Layer) decide the lifetime.",check:{typecheck:!0,expectedOutput:`open
close
use 1`},source:`packages/effect/src/Effect.ts:7032`},{id:`core-resources-q07`,subskill:`core-resources`,concept:`finalizers`,level:3,kind:`apply`,prompt:`Inside a scoped block you start a database transaction. When the scope ends, you must **commit** if the work succeeded and **roll back** in every other case, including interruption. Which tool fits?`,choices:[{text:"`Effect.catch(() => rollback)` after the work, and `commit` as the last step",correct:!1,probe:"`Effect.catch` handles expected errors in `E`. What happens to the transaction when the fiber is interrupted, or when the work dies with a defect?"},{text:"`Effect.addFinalizer((exit) => Exit.isSuccess(exit) ? commit : rollback)`",correct:!0},{text:"`Effect.ensuring(rollback)` around the work",correct:!1,probe:"`ensuring` runs its finalizer on every exit and gets no argument. How would it know that this run must commit?"},{text:"A `try { ... } finally { ... }` inside `Effect.sync`",correct:!1,probe:"The work is asynchronous and is a description, not a running call. What would a synchronous `finally` block wait for?"}],explanation:"A finalizer receives the `Exit` with which the scope closes, so it can choose between commit and rollback. It runs for success, failure, defects and interruption, which `Effect.catch` does not cover. The release function of `Effect.acquireRelease` gets the same `Exit` as its second argument.",source:`packages/effect/src/Effect.ts:7093`},{id:`core-resources-q08`,subskill:`core-resources`,concept:`layer-map`,level:3,kind:`apply`,prompt:"A multi-tenant API needs one database pool per tenant id. A pool must be created on first use, shared by all requests of that tenant, and closed after one minute without use. `DatabasePool.layer(tenantId)` builds a pool layer. What do you use?",choices:[{text:"`Effect.provide(DatabasePool.layer(tenantId))` in each request handler",correct:!1,probe:"Each call of the factory returns a new layer value, and each `provide` builds it and releases it. How many pools do 100 requests of one tenant open?"},{text:"`Layer.mergeAll(...tenantIds.map(DatabasePool.layer))` at startup",correct:!1,probe:"All these layers provide the same key `DatabasePool`. Which pool would `yield* DatabasePool` return after the merge?"},{text:"A `LayerMap.Service` with `lookup: DatabasePool.layer` and `idleTimeToLive`",correct:!0},{text:"A module-level `Map<string, Pool>` that the handlers fill on demand and never clear",correct:!1,probe:"A plain `Map` has no scope. Who closes a pool when it is idle, and who closes all pools when the app shuts down?"}],explanation:"`LayerMap` is a keyed cache of layer-built services. `lookup` says how to build the layer for a key, `Effect.provide(PoolMap.get(tenantId))` gives a handler the entry for its tenant, and entries are reference-counted, shared and released after `idleTimeToLive`. The handler code stays tenant-agnostic: it just yields `DatabasePool`.",source:`ai-docs/src/01_effect/05_resources/30_layer-map.ts:52`},{id:`core-resources-q09`,subskill:`core-resources`,concept:`scoped-layers`,level:4,kind:`predict`,prompt:"A layer acquires the connection. No `Effect.scoped` is written anywhere. What does this module print?",code:`import { Console, Context, Effect, Layer } from "effect"

class Conn extends Context.Service<Conn, {}>()("Conn") {}

const ConnLive = Layer.effect(
  Conn,
  Effect.acquireRelease(
    Console.log("open").pipe(Effect.as({})),
    () => Console.log("close")
  )
)

const program = Effect.gen(function*() {
  yield* Conn
  yield* Console.log("use")
})

Effect.runPromise(
  program.pipe(Effect.provide(ConnLive))
).then(() => console.log("done"))
`,choices:[{text:"open, use, done: without `Effect.scoped` nothing closes the connection",correct:!1,probe:"The type of `ConnLive` is `Layer<Conn>`, with no `Scope` in its inputs. If nobody had supplied a scope, would that type be honest?"},{text:`open, close, use, done: the layer's effect ends before the program starts`,correct:!1,probe:"Does `Layer.effect` close a scope when its construction effect ends, or does it run that effect in the scope of the layer?"},{text:`open, use, close, done`,correct:!0}],explanation:"`Layer.effect` runs the construction effect in the **scope of the layer** and removes `Scope` from the layer's inputs. `Effect.provide` creates that scope, keeps it open while the program runs, and closes it when the program ends, so `close` prints after `use` and before the promise resolves. A service that owns a resource therefore gets the lifetime of the app for free.",check:{typecheck:!0,expectedOutput:`open
use
close
done`},source:`packages/effect/src/Layer.ts:1035`},{id:`core-resources-q10`,subskill:`core-resources`,concept:`scoped-layers`,level:4,kind:`apply`,prompt:"A layer must start a background loop that flushes metrics every 5 seconds. The loop must run as long as the layer is alive and must stop when the layer is released. Inside `Layer.effectDiscard(Effect.gen(function*() { ... }))`, how do you start `loop`?",choices:[{text:"`yield* Effect.forkChild(loop)`",correct:!1,probe:`A child fiber is owned by the fiber that forked it. Is the fiber that happens to build the layer guaranteed to live exactly as long as the layer?`},{text:"`yield* Effect.forkDetach(loop)`",correct:!1,probe:`A detached fiber has no owner. What stops the loop when the layer's scope closes?`},{text:"`yield* loop`",correct:!1,probe:`The loop never returns. When would the construction of the layer finish?`},{text:"`yield* Effect.forkScoped(loop)`",correct:!0}],explanation:"`Effect.forkScoped` ties the new fiber to the current `Scope`. Inside `Layer.effect` or `Layer.effectDiscard` that scope is the layer's scope, so the fiber is interrupted when the layer is released. `forkChild` ties the fiber to the forking fiber, and `forkDetach` ties it to nothing.",source:`ai-docs/src/01_effect/05_resources/20_layer-side-effects.ts:26`},{id:`core-resources-q11`,subskill:`core-resources`,concept:`interruption-safety`,level:4,kind:`predict`,prompt:`A fiber that holds a resource is interrupted from outside. What does this module print?`,code:`import { Console, Effect, Fiber } from "effect"

const worker = Effect.scoped(
  Effect.gen(function*() {
    yield* Effect.acquireRelease(
      Console.log("open"),
      () => Console.log("close")
    )
    yield* Effect.never
  })
)

const program = Effect.gen(function*() {
  const fiber = yield* Effect.forkChild(worker)
  yield* Effect.sleep("10 millis")
  yield* Fiber.interrupt(fiber)
  yield* Console.log("after interrupt")
})

Effect.runPromise(program)
`,choices:[{text:`open, after interrupt`,correct:!1,probe:`If interruption skipped finalizers, every timeout and every lost race would leak a resource. Is 'resource safe' compatible with that?`},{text:`open, after interrupt, close`,correct:!1,probe:"The docs say that `Fiber.interrupt` waits for the fiber to finish, including its cleanup. Can the next line run before the cleanup is done?"},{text:`open, close, after interrupt`,correct:!0}],explanation:"Interruption closes the scopes of the interrupted fiber, and closing a scope runs its finalizers. `Fiber.interrupt` waits until the fiber has finished, which includes that cleanup, so `close` prints before `after interrupt`. This is **resource safety** under interruption: the same finalizers run on success, failure and interruption.",check:{typecheck:!0,expectedOutput:`open
close
after interrupt`},source:`packages/effect/src/Effect.ts:30`},{id:`core-resources-q12`,subskill:`core-resources`,concept:`layer-map`,level:4,kind:`predict`,prompt:"`Pools` is a `LayerMap` with an idle time of one minute. What does this module print?",code:`import {
  Console, Context, Effect, Layer, LayerMap
} from "effect"

class Pool extends Context.Service<Pool, {}>()("Pool") {}

class Pools extends LayerMap.Service<Pools>()("Pools", {
  lookup: (tenant: string) =>
    Layer.effect(
      Pool,
      Console.log("open " + tenant).pipe(Effect.as({}))
    ),
  idleTimeToLive: "1 minute"
}) {}

const use = (tenant: string) =>
  Effect.provide(Effect.asVoid(Pool), Pools.get(tenant))

const program = Effect.all([
  use("acme"), use("acme"), use("globex")
]).pipe(Effect.provide(Pools.layer))

Effect.runPromise(program)
`,choices:[{text:`open acme, open globex`,correct:!0},{text:`open acme, open acme, open globex`,correct:!1,probe:"That is what a plain `Effect.provide(layerFor(tenant))` in each call would do. What does the map add when a key was built less than a minute ago?"},{text:"Nothing: `lookup` runs only when `Pools.invalidate` is called",correct:!1,probe:'`use("acme")` yields `Pool`, so an implementation must exist at that moment. Which function knows how to build it for the key `acme`?'}],explanation:'`Pools.get(key)` is a Layer backed by a cache, and `Effect.all` runs the three uses one after the other. The first `use("acme")` runs `lookup` and builds the pool; the second finds the cached entry, because it is kept for `idleTimeToLive` after its last user left. `globex` is a different key, so it gets its own build. Without an idle time, an entry is released as soon as nobody uses it.',check:{typecheck:!0,expectedOutput:`open acme
open globex`},source:`ai-docs/src/01_effect/05_resources/30_layer-map.ts:61`},{id:`core-resources-q13`,subskill:`core-resources`,concept:`interruption-safety`,level:5,kind:`predict`,edge:!0,prompt:`The interrupt arrives while the **acquire** step is still running. What does this module print?`,code:`import { Console, Effect, Fiber } from "effect"

const slowOpen = Effect.sleep("30 millis").pipe(
  Effect.andThen(Console.log("acquired"))
)

const worker = Effect.scoped(
  Effect.acquireRelease(
    slowOpen,
    () => Console.log("released")
  )
)

const program = Effect.gen(function*() {
  const fiber = yield* Effect.forkChild(worker)
  yield* Effect.sleep("5 millis")
  yield* Fiber.interrupt(fiber)
  yield* Console.log("interrupt returned")
})

Effect.runPromise(program)
`,choices:[{text:`interrupt returned: the acquire is cancelled half-way, so there is nothing to release`,correct:!1,probe:`Think of an acquire that has already opened a socket but has not returned it yet. If it could be cut at that moment, who would close the socket?`},{text:`acquired, interrupt returned: the acquire finishes, but the interrupted fiber skips the release`,correct:!1,probe:`The release is registered right after a successful acquire, and the scope is closed when the fiber ends. Which step in that chain would skip a registered finalizer?`},{text:`acquired, released, interrupt returned`,correct:!0}],explanation:"By default the acquire effect of `acquireRelease` runs in an **uninterruptible** region. The interrupt request is recorded and takes effect only after the acquisition has finished and the release is registered. Then the scope closes and runs the release, and `Fiber.interrupt` returns after that. The price is that a slow acquire delays interruption; `{ interruptible: true }` opts out.",check:{typecheck:!0,expectedOutput:`acquired
released
interrupt returned`},source:`packages/effect/src/Effect.ts:7096`},{id:`core-resources-q14`,subskill:`core-resources`,concept:`scope`,level:5,kind:`explain`,prompt:"Explain how Effect guarantees that a resource is released, without `try/finally`. Use the terms Scope, finalizer, `acquireRelease` and `Effect.scoped`, say what the type tells you, and say how a Layer fits in.",modelAnswer:"A `Scope` is a lifetime: a value that collects finalizers and runs them, last registered first, when it is closed. `Effect.acquireRelease(acquire, release)` runs the acquire step uninterruptibly and registers the release as a finalizer on the current scope. Its type has `Scope` in `R`, which says that the resource is open and its lifetime is not decided yet. `Effect.scoped` decides it: it opens a scope around an effect, closes it when the effect ends with any `Exit` (success, failure or interruption), and removes `Scope` from `R`. A Layer built with `Layer.effect` runs its construction in the layer's own scope, so a service that owns a resource lives as long as the layer is provided, and is released when the provided program ends.",rubric:[`Defines Scope as a lifetime that collects finalizers and runs them on close (reverse order).`,"Says `acquireRelease` registers the release on the scope and puts `Scope` in `R`.","Says `Effect.scoped` closes the scope at the end of the wrapped effect and removes `Scope` from `R`.","Says finalizers run on success, failure and interruption, and that `Layer.effect` gives a resource the layer's lifetime."],explanation:"Resource safety in Effect comes from making the lifetime a value (`Scope`) and showing it in the type. Acquisition and release are registered together, the scope's owner decides when to close, and closing always runs the finalizers. Layers reuse the same mechanism for app-level resources.",source:`ai-docs/src/01_effect/05_resources/10_acquire-release.ts:31`},{id:`core-concurrency-q01`,subskill:`core-concurrency`,concept:`fibers`,level:1,kind:`vocab`,diagnostic:!0,prompt:`What is a fiber in Effect?`,choices:[{text:`An operating-system thread that the runtime takes from a worker pool for each fork.`,correct:!1,probe:`A JS runtime has one main thread, and a program can fork many thousands of fibers. Could each of them be an OS thread?`},{text:`Another name for a Promise that has started.`,correct:!1,probe:"A started Promise cannot be stopped from outside. Which operation on a `Fiber` handle has no counterpart on a Promise?"},{text:`A lightweight virtual thread that runs one effect and can be interrupted.`,correct:!0}],explanation:"A **fiber** is the unit of execution in Effect: a lightweight virtual thread that the runtime schedules on the JS event loop. `run*` functions start a root fiber, and forking starts more. The `Fiber<A, E>` handle lets other code join the result, await the `Exit`, or interrupt the fiber.",source:`packages/effect/src/Fiber.ts:2`},{id:`core-concurrency-q02`,subskill:`core-concurrency`,concept:`concurrent-combinators`,level:1,kind:`predict`,prompt:`What does this module print?`,code:`import { Console, Effect } from "effect"

const task = (n: number) =>
  Effect.gen(function*() {
    yield* Console.log("start " + n)
    yield* Effect.sleep("10 millis")
    yield* Console.log("end " + n)
  })

Effect.runPromise(Effect.all([task(1), task(2)]))
`,choices:[{text:`start 1, start 2, end 1, end 2`,correct:!1,probe:"`Promise.all` gets Promises that already run. `Effect.all` gets descriptions and decides itself how to run them. Which option name would you expect for running them at the same time?"},{text:`start 1, end 1, start 2, end 2`,correct:!0},{text:`The order changes from run to run.`,correct:!1,probe:"No option is passed to `Effect.all` here. Would a library choose a default that makes simple programs nondeterministic?"}],explanation:'`Effect.all` runs its effects **sequentially** by default, because effects are lazy descriptions and nothing has started yet. Concurrency is an explicit option: `{ concurrency: "unbounded" }` or a number such as `{ concurrency: 4 }`. With `Promise.all` the work is already running, which is why the habit does not transfer.',check:{typecheck:!0,expectedOutput:`start 1
end 1
start 2
end 2`},source:`packages/effect/src/Effect.ts:542`},{id:`core-concurrency-q03`,subskill:`core-concurrency`,concept:`concurrent-combinators`,level:2,kind:`apply`,prompt:"You must call `fetchUser(id)` for 1000 ids, with at most 5 calls in flight, and get the users in input order. If one call fails, the rest must be cancelled. Which expression fits?",choices:[{text:'`Effect.forEach(ids, fetchUser, { concurrency: "unbounded" })`',correct:!1,probe:'How many calls does `"unbounded"` allow in flight for 1000 ids?'},{text:"`Effect.forEach(ids, fetchUser, { concurrency: 5 })`",correct:!0},{text:"`Promise.all(ids.map((id) => Effect.runPromise(fetchUser(id))))`",correct:!1,probe:"Each `runPromise` starts its own root fiber at once. What limits them to 5, and what interrupts the others when one fails?"},{text:"`Effect.all(ids.map(fetchUser))`",correct:!1,probe:`No concurrency option is given. How many calls does the default run at the same time?`}],explanation:"`Effect.forEach` (and `Effect.all`) take a `concurrency` option: a number bounds how many effects run at once, and results keep the input order. On the first failure the combined effect fails and the fibers that still run are interrupted. Leaving the Effect world with `runPromise` loses both the limit and the cancellation.",source:`packages/effect/src/Effect.ts:844`},{id:`core-concurrency-q04`,subskill:`core-concurrency`,concept:`fibers`,level:2,kind:`flaw`,prompt:`This code is fine in Effect v3 but does not compile in v4. What is wrong?`,code:`import { Effect } from "effect"

export const program = Effect.gen(function*() {
  const fiber = yield* Effect.forkChild(
    Effect.succeed(42)
  )
  const value = yield* fiber
  return value + 1
})
`,choices:[{text:"`Effect.forkChild` does not exist; the function is `Effect.fork`.",correct:!1,probe:"The v4 migration table lists `Effect.fork` in the v3 column. Which name is in the v4 column of that row?"},{text:"A `Fiber` is not an Effect in v4; use `yield* Fiber.join(fiber)`.",correct:!0},{text:"`fiber` is already the number 42, because `Effect.succeed` completes at once.",correct:!1,probe:"`forkChild` returns before the new fiber runs, whatever the effect is. What type must it return to make that possible?"}],explanation:"In v3, `Fiber`, `Ref` and `Deferred` were subtypes of Effect, so yielding a fiber joined it. In v4 they are plain values, and you say what you mean: `Fiber.join(fiber)`, `Ref.get(ref)`, `Deferred.await(deferred)`. This removes bugs where a handle was passed to a combinator and silently read or joined.",check:{typecheck:!1,expectTypeError:!0},source:`migration/yieldable.md:151`},{id:`core-concurrency-q05`,subskill:`core-concurrency`,concept:`fork-variants`,level:2,kind:`predict`,diagnostic:!0,prompt:`The parent forks a child and ends before the child is done. What does this module print?`,code:`import { Console, Effect } from "effect"

const child = Effect.sleep("50 millis").pipe(
  Effect.andThen(Console.log("child done")),
  Effect.onInterrupt(() =>
    Console.log("child interrupted"))
)

const parent = Effect.gen(function*() {
  yield* Effect.forkChild(child)
  yield* Effect.sleep("10 millis")
  yield* Console.log("parent done")
})

Effect.runPromise(parent)
`,choices:[{text:`parent done, child done`,correct:!1,probe:"That is what an un-awaited Promise does: it outlives the function that started it. What does the word `Child` in `forkChild` say about who owns the fiber?"},{text:`parent done, child interrupted`,correct:!0},{text:`child done, parent done`,correct:!1,probe:"`forkChild` returns a handle at once, and the parent never joins it. What would make the parent wait 50 ms?"}],explanation:"A fiber started with `Effect.forkChild` is owned by the fiber that forked it. When the parent ends, its children are interrupted, so the child never prints `child done`. This is **structured concurrency** (auto supervision): no fiber leaks out of the code that started it. To wait for the child, call `Fiber.join`.",check:{typecheck:!0,expectedOutput:`parent done
child interrupted`},source:`packages/effect/src/Effect.ts:9261`},{id:`core-concurrency-q06`,subskill:`core-concurrency`,concept:`fork-variants`,level:3,kind:`apply`,prompt:`A request handler must start an audit-log write. The write must finish even when the handler's fiber has already returned its response and ended. Which fork fits?`,choices:[{text:"`Effect.forkChild(writeAudit)`",correct:!1,probe:`A child fiber is interrupted when its parent exits. When does the handler's fiber exit?`},{text:"`Effect.forkScoped(writeAudit)`, with the handler wrapped in `Effect.scoped`",correct:!1,probe:`Closing a scope interrupts the fibers that were forked into it. When does the handler's scope close?`},{text:"`Effect.forkDetach(writeAudit)`",correct:!0}],explanation:"`Effect.forkDetach` starts a fiber that is independent of the parent's lifetime, so it keeps running after the handler ends. It was `forkDaemon` in v3. The cost is that nobody supervises it: prefer `forkScoped` with a long-lived scope (for example a layer's scope) when the work should still stop on shutdown.",source:`migration/forking.md:11`},{id:`core-concurrency-q07`,subskill:`core-concurrency`,concept:`interruption`,level:3,kind:`predict`,prompt:`What does this module print?`,code:`import { Console, Effect, Exit, Fiber } from "effect"

const worker = Effect.never.pipe(
  Effect.onInterrupt(() => Console.log("cleanup"))
)

const program = Effect.gen(function*() {
  const fiber = yield* Effect.forkChild(worker)
  yield* Effect.sleep("10 millis")
  yield* Fiber.interrupt(fiber)
  const exit = yield* Fiber.await(fiber)
  yield* Console.log(
    Exit.hasInterrupts(exit) ? "interrupted" : "other"
  )
})

Effect.runPromise(program)
`,choices:[{text:`interrupted`,correct:!1,probe:"`Effect.onInterrupt` registers an effect for exactly this event. What would stop it from running?"},{text:"Nothing: `Effect.never` cannot be stopped, so the program hangs",correct:!1,probe:"`Effect.never` only waits. Is a fiber that waits at an interruptible point, or inside an uninterruptible region?"},{text:`cleanup, interrupted`,correct:!0},{text:`cleanup, other`,correct:!1,probe:"A `Cause` has three kinds of reason: `Fail`, `Die` and `Interrupt`. Which of them records that a fiber was stopped from outside?"}],explanation:"`Fiber.interrupt` asks the fiber to stop and waits until it has finished, including its cleanup, so `cleanup` prints first. The fiber's `Exit` is a `Failure` whose `Cause` holds an `Interrupt` reason. **Interruption** is a third kind of outcome next to typed errors and defects, and it is not in `E`.",check:{typecheck:!0,expectedOutput:`cleanup
interrupted`},source:`packages/effect/src/Effect.ts:30`},{id:`core-concurrency-q08`,subskill:`core-concurrency`,concept:`interruption`,level:3,kind:`predict`,prompt:`Two effects race. What does this module print?`,code:`import { Console, Effect } from "effect"

const slow = Effect.sleep("1 second").pipe(
  Effect.as("slow"),
  Effect.onInterrupt(() =>
    Console.log("slow interrupted"))
)
const fast = Effect.sleep("10 millis").pipe(
  Effect.as("fast")
)

Effect.runPromise(Effect.race(slow, fast)).then(
  console.log
)
`,choices:[{text:`slow interrupted, fast`,correct:!0},{text:"fast, and `slow` keeps running in the background for one second",correct:!1,probe:"That is `Promise.race`, which cannot stop the loser. What can the Effect runtime do with a fiber whose result is no longer needed?"},{text:`fast, slow interrupted`,correct:!1,probe:"`Effect.race` completes after the loser has been interrupted and has run its cleanup. Can the promise resolve before `race` completes?"}],explanation:"`Effect.race` runs both effects on their own fibers, takes the first success, and **interrupts** the loser. The race completes only after the loser has run its cleanup, so `slow interrupted` prints before the result. `Effect.timeout` works in the same way with a timer as the second contender. With Promises the loser would keep running and hold its resources.",check:{typecheck:!0,expectedOutput:`slow interrupted
fast`},source:`packages/effect/src/Effect.ts:5321`},{id:`core-concurrency-q09`,subskill:`core-concurrency`,concept:`coordination`,level:4,kind:`predict`,diagnostic:!0,prompt:"A `Deferred` is completed two times. What does this module print?",code:`import { Deferred, Effect, Fiber } from "effect"

const program = Effect.gen(function*() {
  const gate = yield* Deferred.make<string>()
  const waiter = yield* Effect.forkChild(
    Deferred.await(gate)
  )
  const first = yield* Deferred.succeed(gate, "a")
  const second = yield* Deferred.succeed(gate, "b")
  const value = yield* Fiber.join(waiter)
  console.log(first, second, value)
})

Effect.runPromise(program)
`,choices:[{text:`true true b`,correct:!1,probe:"The docs call a `Deferred` a one-time cell. What can a second completion change in a cell that is already full?"},{text:`true false a`,correct:!0},{text:`Nothing: the waiter was forked before the value existed, so it missed it and waits forever`,correct:!1,probe:"A waiter on an empty `Deferred` is suspended until it is completed. Is there a way to 'miss' a value that the cell keeps?"}],explanation:"A `Deferred` can be completed exactly once. `Deferred.succeed` returns `true` when it set the value and `false` when the cell was already complete, so the second call changes nothing. Every waiter, early or late, gets the first result `\"a\"`. It is the tool for a one-time signal between fibers, such as 'ready' or 'shutdown'.",check:{typecheck:!0,expectedOutput:`true false a`},source:`packages/effect/src/Deferred.ts:3`},{id:`core-concurrency-q10`,subskill:`core-concurrency`,concept:`coordination`,level:4,kind:`apply`,prompt:"Many independent fibers, started in different parts of the app, call `callApi`. The API allows at most 2 calls at the same time, and the other callers must wait for their turn. Which primitive do you wrap `callApi` with?",choices:[{text:"A `Ref<number>` counter: read it, and call the API only if it is below 2.",correct:!1,probe:`Another fiber can run between the read and the update. And what does a caller do when the count is already 2: how does it wait?`},{text:"A `Deferred<void>` that each caller awaits before the call.",correct:!1,probe:"A `Deferred` is completed once and then stays complete. How would it hold back the third caller?"},{text:"`Effect.all(calls, { concurrency: 2 })`",correct:!1,probe:"The `concurrency` option limits the effects in one collection. Is there one place in this app that holds all the calls?"},{text:"A `Semaphore` with 2 permits: `Semaphore.withPermit(sem, callApi)`.",correct:!0}],explanation:"A `Semaphore` owns a number of permits. `Semaphore.withPermit` takes a permit before the effect, suspends the fiber when none is free, and returns the permit when the effect ends for any reason, including interruption. With one permit it is a mutex. A `Ref` gives atomic updates but no waiting, and the `concurrency` option only limits one `all` or `forEach` call.",source:`packages/effect/src/Semaphore.ts:4`},{id:`core-concurrency-q11`,subskill:`core-concurrency`,concept:`coordination`,level:4,kind:`predict`,prompt:`One message is published before the subscriptions exist, and one after. What does this module print?`,code:`import { Effect, PubSub } from "effect"

const program = Effect.scoped(
  Effect.gen(function*() {
    const hub = yield* PubSub.unbounded<string>()
    yield* PubSub.publish(hub, "early")
    const a = yield* PubSub.subscribe(hub)
    const b = yield* PubSub.subscribe(hub)
    yield* PubSub.publish(hub, "late")
    const fromA = yield* PubSub.take(a)
    const fromB = yield* PubSub.take(b)
    console.log(fromA, fromB)
  })
)

Effect.runPromise(program)
`,choices:[{text:`early late`,correct:!1,probe:"That is a `Queue`: two consumers share the values, one each. What does every subscriber of a broadcast get?"},{text:`early early`,correct:!1,probe:"When `early` was published, the hub had no subscriptions. For whom would it have kept the message?"},{text:`late late`,correct:!0}],explanation:"A `PubSub` broadcasts: each subscription gets its own copy of every message that is published **after** it subscribed, so both get `late` and nobody gets `early`. A `Queue` is the opposite: each value goes to exactly one consumer. `PubSub.subscribe` is scoped, so the subscription is removed when the scope closes.",check:{typecheck:!0,expectedOutput:`late late`},source:`packages/effect/src/PubSub.ts:5`},{id:`core-concurrency-q12`,subskill:`core-concurrency`,concept:`interruption`,level:4,kind:`predict`,prompt:`The fiber is interrupted in the middle of an uninterruptible effect. What does this module print?`,code:`import { Console, Effect, Fiber } from "effect"

const critical = Effect.sleep("30 millis").pipe(
  Effect.andThen(Console.log("critical done")),
  Effect.uninterruptible
)

const program = Effect.gen(function*() {
  const fiber = yield* Effect.forkChild(critical)
  yield* Effect.sleep("5 millis")
  yield* Fiber.interrupt(fiber)
  yield* Console.log("interrupt returned")
})

Effect.runPromise(program)
`,choices:[{text:`interrupt returned`,correct:!1,probe:`If an interrupt could cut an uninterruptible region, what would the word mean?`},{text:`interrupt returned, critical done`,correct:!1,probe:"`Fiber.interrupt` waits until the fiber has finished. Has the fiber finished while its uninterruptible region still runs?"},{text:`critical done, interrupt returned`,correct:!0}],explanation:"An interrupt is a request that is recorded on the fiber. In an **uninterruptible** region the fiber continues, and the request takes effect when the fiber next enters an interruptible region or ends. `Fiber.interrupt` waits for that, so it returns after `critical done`. Keep such regions short, because they delay timeouts, races and shutdown.",check:{typecheck:!0,expectedOutput:`critical done
interrupt returned`},source:`packages/effect/src/Effect.ts:18`},{id:`core-concurrency-q13`,subskill:`core-concurrency`,concept:`fork-variants`,level:5,kind:`predict`,edge:!0,prompt:`The forked child fails, and the parent never joins it. What does this module print?`,code:`import { Effect } from "effect"

const program = Effect.gen(function*() {
  yield* Effect.forkChild(Effect.fail("boom"))
  yield* Effect.sleep("10 millis")
  return "parent ok"
})

Effect.runPromise(program).then(
  (v) => console.log(v),
  () => console.log("rejected")
)
`,choices:[{text:`rejected: a failing child fails its parent`,correct:!1,probe:"The type of `Effect.forkChild(effect)` is `Effect<Fiber<A, E>>`, with no `E` in its error channel. Through which channel could the child's error reach the parent?"},{text:`parent ok`,correct:!0},{text:`rejected: the failure surfaces as an unhandled rejection of the promise`,correct:!1,probe:"`runPromise` reports the result of the root fiber only. Did the root fiber fail?"}],explanation:"Supervision goes one way: a parent's end interrupts its children, but a child's failure does **not** fail the parent. The error stays in the child's `Exit` until somebody observes it with `Fiber.join` (which re-raises it in the parent) or `Fiber.await`. A forked fiber that nobody joins can therefore fail silently, which is a reason to prefer `Effect.all`, `Effect.forEach` and `Effect.race` over manual forks.",check:{typecheck:!0,expectedOutput:`parent ok`},source:`migration/forking.md:108`},{id:`core-concurrency-q14`,subskill:`core-concurrency`,concept:`fibers`,level:5,kind:`explain`,prompt:`Explain what structured concurrency means in Effect v4 and why it matters. Name the fork functions and who owns the fiber in each case, say what happens on interruption, and say how a parent learns that a child failed.`,modelAnswer:"Every effect runs on a fiber, a lightweight virtual thread with a handle. Structured concurrency means that each forked fiber has an owner and cannot outlive it. With `Effect.forkChild` the owner is the forking fiber: when the parent ends, the child is interrupted. With `Effect.forkScoped` (or `forkIn`) the owner is a `Scope`: closing the scope interrupts the fiber. `Effect.forkDetach` is the explicit opt-out with no owner. Interruption is a request: the fiber stops at an interruptible point, runs its finalizers, and ends with an `Interrupt` reason; `Fiber.interrupt` waits for that cleanup. This is why races, timeouts and failed `Effect.all` calls do not leak work or resources. A child's failure does not fail the parent by itself: the parent sees it through `Fiber.join` or `Fiber.await`. High-level combinators such as `Effect.all` with `concurrency` do the forking, joining and interrupting for you.",rubric:[`Defines structured concurrency: a forked fiber has an owner and is interrupted when the owner ends.`,"Names the owners: `forkChild` = parent fiber, `forkScoped`/`forkIn` = a Scope, `forkDetach` = none.","Says interruption runs finalizers (and that `Fiber.interrupt` waits), so losers of races and timeouts are cleaned up.","Says a child's failure reaches the parent only through `Fiber.join` or `Fiber.await`."],explanation:"The value of fibers over Promises is ownership plus interruption. Because each fiber has an owner and interruption runs finalizers, concurrent code keeps the same resource guarantees as sequential code. The v4 names say who the owner is: `forkChild`, `forkScoped`, `forkIn`, `forkDetach`.",source:`migration/forking.md:76`}]},L={branch:`core`,subskills:[{id:`core-data`,branch:`core`,title:`Data types and pipe`,why:`Every Effect API speaks this vocabulary (pipe, Option, Result, Equal, Match, Brand), and several of these types changed their behaviour in v4.`,order:6,prereqs:[`core-effect`]},{id:`core-schema`,branch:`core`,title:`Schema`,why:`Schema is the single tool for validation, parsing, serialization and domain modelling in v4, including how you define errors.`,order:7,prereqs:[`core-errors`,`core-data`]},{id:`core-streams`,branch:`core`,title:`Streams and schedules`,why:`Stream and Schedule replace hand-written loops, pagination, polling and retry code with composable, resource-safe values.`,order:8,prereqs:[`core-effect`,`core-errors`]},{id:`core-production`,branch:`core`,title:`Production: config, observability, testing, runtime`,why:`A real service needs configuration, logs, traces, tests and a way to run next to non-Effect code, and Effect handles all of them with one pattern.`,order:9,prereqs:[`core-services`,`core-schema`]}],lessons:[{id:`core-data-l01`,subskill:`core-data`,concept:`pipe-dual`,title:`pipe and dual APIs`,body:"`pipe(a, f, g)` is `g(f(a))`: it threads a value left to right through unary functions. It is not Effect-specific.\nAlmost every function in Effect is a **dual API**, so you can call it in two ways:\n- **data-first**: `Option.map(opt, f)` (reads like a method call)\n- **data-last**: `Option.map(f)` returns a function that waits for the data, which is what `pipe` needs\nMost Effect values also have a `.pipe(...)` method, so `opt.pipe(Option.map(f))` is the common style.\nVocabulary: the data argument is called `self` in the signatures.",code:`import { Option, pipe } from "effect"

const double = (n: number) => n * 2

// data-first: the data is the first argument
const a = Option.map(Option.some(2), double)

// data-last: returns a function that waits for the data
const b = pipe(Option.some(2), Option.map(double))

// most Effect data types also carry a .pipe method
const c = Option.some(2).pipe(Option.map(double))

console.log(
  Option.getOrNull(a),
  Option.getOrNull(b),
  Option.getOrNull(c)
)
`,vocab:[`pipe / dual API`],check:{typecheck:!0,expectedOutput:`4 4 4`},source:`packages/effect/src/Function.ts:623`},{id:`core-data-l02`,subskill:`core-data`,concept:`option-result`,title:`Option and Result are plain values`,body:"`Option<A>` is `Some<A> | None`: a value that may be absent. `Result<A, E>` is `Success<A, E> | Failure<A, E>`: a synchronous computation that already finished. **Result replaces v3's Either**, with the success type first.\nBoth are pure data. They are **not** Effects in v4, so you cannot `yield*` them in `Effect.gen`.\nCross into Effect explicitly: `Effect.fromOption(opt)` fails with `NoSuchElementError` on `None`, and `Effect.fromResult(res)` keeps the failure as the typed error.\nGo the other way with `Effect.result(effect)`, which moves the error into a `Result` value.",code:`import { Effect, Option, Result } from "effect"

const program = Effect.gen(function*() {
  // Option and Result are plain values, not Effects.
  // Lift them explicitly:
  const a = yield* Effect.fromOption(Option.some(1))
  const b = yield* Effect.fromResult(Result.succeed(2))
  return a + b
})

Effect.runPromise(program).then(console.log)
`,vocab:[`Option`,`Result`],check:{typecheck:!0,expectedOutput:`3`},source:`migration/yieldable.md:16`},{id:`core-data-l03`,subskill:`core-data`,concept:`equality`,title:`Equal, Hash and structural equality`,body:"`Equal.equals(a, b)` is Effect's value equality. In v4 it is **structural by default**: plain objects, arrays, `Map`, `Set` and `Date` are compared by content.\n`Hash.hash(a)` is the matching hash. The contract: equal values must have equal hashes.\n`HashMap` and `HashSet` (immutable, persistent collections) look keys up with `Hash` + `Equal`, so a value can be a key. Native `Map` and `Set` still compare object keys by reference.\n`Data.Class` gives you a small immutable class with a typed constructor and `.pipe`. `Chunk` is the immutable sequence with fast append and concat.",code:`import { Data, Equal, Hash } from "effect"

class Point extends Data.Class<{ x: number; y: number }> {}

const p = new Point({ x: 1, y: 2 })
const q = new Point({ x: 1, y: 2 })

console.log(
  p === q,
  Equal.equals(p, q),
  Hash.hash(p) === Hash.hash(q),
  Equal.equals({ a: [1] }, { a: [1] })
)
`,vocab:[`Equal / Hash`,`HashMap / Chunk`,`Data.Class / Data.TaggedEnum`],check:{typecheck:!0,expectedOutput:`false true true true`},source:`migration/equality.md:3`},{id:`core-data-l04`,subskill:`core-data`,concept:`tagged-match`,title:`Tagged unions: Data.TaggedEnum and Match`,body:"Effect models an ADT as a union of objects with a `_tag` discriminator.\n`Data.TaggedEnum<{ Circle: {...}; Square: {...} }>` builds the union type, and `Data.taggedEnum<Shape>()` returns one constructor per variant plus `$is` and `$match`.\n`Match` is a pattern-matching builder: start with `Match.type<T>()` (builds a function) or `Match.value(x)` (matches now), add cases such as `Match.tag` or `Match.when`, then finish.\nThe finisher decides the fallback: `Match.exhaustive` makes an unhandled case a **compile error**, `Match.orElse` gives a default, `Match.option` returns an `Option`.",code:`import { Data, Match } from "effect"

type Shape = Data.TaggedEnum<{
  Circle: { readonly r: number }
  Square: { readonly side: number }
}>
const { Circle, Square } = Data.taggedEnum<Shape>()

const area = Match.type<Shape>().pipe(
  Match.tag("Circle", ({ r }) => 3 * r * r),
  Match.tag("Square", ({ side }) => side * side),
  Match.exhaustive
)

console.log(
  area(Circle({ r: 1 })),
  area(Square({ side: 2 }))
)
`,vocab:[`Data.Class / Data.TaggedEnum`,`Match`],check:{typecheck:!0,expectedOutput:`3 4`},source:`packages/effect/src/Match.ts:2386`},{id:`core-schema-l01`,subskill:`core-schema`,concept:`type-encoded`,title:`A schema has two sides: Type and Encoded`,body:'A `Schema` is a runtime value that describes data. One definition gives you a validator **and** the static types.\nEvery schema has two sides. **`Type`** is the decoded value your domain code uses. **`Encoded`** is the external representation, for example JSON.\n**Decoding** goes Encoded to Type and validates on the way: `"2024-01-01T…"` becomes a `Date`. **Encoding** goes Type to Encoded.\nRead the types with `typeof S.Type` and `typeof S.Encoded`. For `Schema.String` both sides are `string`; for `Schema.DateFromString` they differ.\nThe full interface is `Codec<T, E, RD, RE>`: Type, Encoded, and the services needed to decode and to encode.',code:`import { Schema } from "effect"

const Event = Schema.Struct({
  id: Schema.Int,
  at: Schema.DateFromString
})

// decoded side: { id: number; at: Date }
type Event = typeof Event.Type
// wire side: { id: number; at: string }
type EventJson = typeof Event.Encoded

const event = Schema.decodeUnknownSync(Event)({
  id: 1,
  at: "2024-01-01T00:00:00.000Z"
})
const wire = Schema.encodeSync(Event)(event)

console.log(event.at instanceof Date, typeof wire.at)
`,vocab:[`Schema`,`Type / Encoded`,`decode / encode`],check:{typecheck:!0,expectedOutput:`true string`},source:`packages/effect/SCHEMA.md:7`},{id:`core-schema-l02`,subskill:`core-schema`,concept:`decode-api`,title:`The decode family`,body:'The function name tells you the input and the output shape.\n- `decodeUnknown*` accepts `unknown` (use it at boundaries); `decode*` accepts the `Encoded` type.\n- The suffix picks the result: `Sync` returns or **throws**, `Effect` returns `Effect<Type, SchemaError, R>`, `Exit`, `Option` and `Promise` are also available.\n- `encode*` mirrors all of them in the other direction.\nA failed decode produces a `SchemaError`. Its `.issue` is a tree of `SchemaIssue` nodes and its `.message` is the formatted text.\nBy default decoding stops at the first problem and strips unknown object keys. Pass `{ errors: "all" }` or `{ onExcessProperty: "error" }` to change that.',code:`import { Effect, Schema } from "effect"

const Port = Schema.Int.check(
  Schema.isBetween({ minimum: 1, maximum: 65535 })
)

// Sync: returns the value or throws a SchemaError
console.log(Schema.decodeUnknownSync(Port)(8080))

// Effect: failure stays in the typed error channel
const program = Schema.decodeUnknownEffect(Port)(0).pipe(
  Effect.catchTag("SchemaError", (e) =>
    Effect.succeed("invalid: " + e.message)
  )
)
Effect.runPromise(program).then(console.log)
`,vocab:[`decode / encode`,`SchemaError`],check:{typecheck:!0,expectedOutput:`8080
invalid: Expected a value between 1 and 65535`},source:`packages/effect/src/Schema.ts:1535`},{id:`core-schema-l03`,subskill:`core-schema`,concept:`class-schemas`,title:`Schema.Class, TaggedClass and TaggedError`,body:'`Schema.Struct({...})` describes a plain object. `Schema.Class<Self>("id")({...})` describes the same fields **and** defines a real class.\nDecoding a class schema returns an instance, so getters and methods are available, and `new User({...})` validates its input.\n`Schema.TaggedClass<Self>()("Tag", {...})` adds a `_tag` field for unions.\n`Schema.TaggedError<Self>()("Tag", {...})` is the same idea for errors: a yieldable, serializable error class. This is the standard way to define domain errors in v4.',code:`import { Schema } from "effect"

class User extends Schema.Class<User>("app/User")({
  id: Schema.String.pipe(Schema.brand("UserId")),
  name: Schema.NonEmptyString
}) {
  get initial() { return this.name[0] }
}

class UserNotFound extends Schema.TaggedError<UserNotFound>()(
  "UserNotFound",
  { id: Schema.String }
) {}

const u = Schema.decodeUnknownSync(User)({
  id: "u1",
  name: "Ada"
})
console.log(u instanceof User, u.initial)
console.log(new UserNotFound({ id: "u2" })._tag)
`,vocab:[`Schema.Class`,`Schema.TaggedError`],check:{typecheck:!0,expectedOutput:`true A
UserNotFound`},source:`packages/effect/SCHEMA.md:4294`},{id:`core-schema-l04`,subskill:`core-schema`,concept:`transformations`,title:`Filters, brands and transformations`,body:'Three ways to refine a schema, with three different effects on the types:\n- A **filter** adds a runtime check and keeps the type: `Schema.Int.check(Schema.isBetween({...}))`. Custom ones use `Schema.makeFilter`.\n- A **brand** changes only the type: `Schema.brand("UserId")` adds no runtime check.\n- A **transformation** changes the value between the two sides: `from.pipe(Schema.decodeTo(to, transformation))`.\nIn v4 a transformation is a standalone value from `SchemaTransformation` with a `decode` and an `encode` function, so it can be reused.\n`Schema.decode(t)` is the short form when both sides use the same schema.',code:`import { Schema, SchemaTransformation } from "effect"

// Cents on the wire, dollars in the domain
const Dollars = Schema.Int.pipe(
  Schema.decodeTo(
    Schema.Finite,
    SchemaTransformation.transform({
      decode: (cents) => cents / 100,
      encode: (dollars) => Math.round(dollars * 100)
    })
  )
)

console.log(
  Schema.decodeUnknownSync(Dollars)(1999),
  Schema.encodeSync(Dollars)(5)
)
`,vocab:[`filter / brand`,`transformation (decodeTo)`],check:{typecheck:!0,expectedOutput:`19.99 500`},source:`packages/effect/SCHEMA.md:3340`},{id:`core-streams-l01`,subskill:`core-streams`,concept:`stream-model`,title:`Stream: many values, pulled on demand`,body:"`Effect<A, E, R>` describes a program that produces **one** `A`. `Stream<A, E, R>` describes a program that emits **zero or more** `A` values over time, and it may be infinite.\nLike an Effect, a Stream is a lazy description: building it runs nothing.\nStreams are **pull-based**: the consumer asks for the next elements, and only then does upstream do work. That gives backpressure for free and makes `Stream.take(3)` on an infinite stream safe.\nElements travel in **chunks** (arrays) internally, so per-element overhead stays low.\nA Stream is also **cold**: every run starts the source again.",code:`import { Effect, Stream } from "effect"

// A description of many values over time. Nothing runs yet.
const evens = Stream.iterate(0, (n) => n + 2)

// A run* function turns the Stream into an Effect.
const firstThree = evens.pipe(
  Stream.map((n) => n * 10),
  Stream.take(3),
  Stream.runCollect
)

Effect.runPromise(firstThree).then(console.log)
`,vocab:[`Stream`,`pull-based`,`chunk (in streams)`],check:{typecheck:!0,expectedOutput:`[ 0, 20, 40 ]`},source:`packages/effect/src/Stream.ts:128`},{id:`core-streams-l02`,subskill:`core-streams`,concept:`consuming`,title:`Running a stream: run* and Sink`,body:"A Stream becomes an Effect only through a **run** function.\n- `Stream.runCollect` gives `Effect<Array<A>, E, R>` (a plain array in v4)\n- `Stream.runDrain` runs for the effects and discards the elements\n- `Stream.runForEach(f)` runs an effect per element\n- `Stream.runFold(() => init, f)` reduces to one value\nA `Sink<A, In>` is a reusable consumer: it reads `In` elements and produces one result `A`. `Stream.run(stream, sink)` is the general form, for example `Sink.sum` or `Sink.collect()`.\nIf the stream fails, the run effect fails with that `E`; elements seen before the failure are not returned.",code:`import { Effect, Sink, Stream } from "effect"

const prices = Stream.make(5, 10, 15)

const program = Effect.gen(function*() {
  const all = yield* Stream.runCollect(prices)
  const sum = yield* Stream.run(prices, Sink.sum)
  const folded = yield* Stream.runFold(
    prices,
    () => 0,
    (acc, n) => Math.max(acc, n)
  )
  return [all.length, sum, folded].join(" ")
})

Effect.runPromise(program).then(console.log)
`,vocab:[`Sink`,`Stream`],check:{typecheck:!0,expectedOutput:`3 30 15`},source:`packages/effect/src/Stream.ts:11249`},{id:`core-streams-l03`,subskill:`core-streams`,concept:`schedule`,title:`Schedule, retry and repeat`,body:'A `Schedule<Output, Input>` is a recurrence policy as a value: on each step it either stops or says how long to wait before the next step.\nConstructors: `Schedule.recurs(n)`, `Schedule.spaced("1 second")`, `Schedule.exponential("100 millis")`, `Schedule.fixed(...)`.\n`Effect.retry(effect, schedule)` runs the effect again **when it fails**; `Effect.repeat(effect, schedule)` runs it again **when it succeeds**. The first run always happens, so `recurs(5)` means up to 6 runs.\nCombine policies: `Schedule.max([a, b])` continues only while **both** continue and waits the longer delay; `Schedule.min([a, b])` continues while **either** continues and waits the shorter one.\nFor simple cases pass options instead: `Effect.retry({ times: 3, while: (e) => e.retryable })`.',code:`import { Effect, Schedule } from "effect"

let attempts = 0
const flaky = Effect.suspend(() =>
  ++attempts < 3
    ? Effect.fail("try again")
    : Effect.succeed("ok after " + attempts)
)

// 1 initial attempt + up to 5 retries, 10ms, 20ms, 40ms...
const policy = Schedule.max([
  Schedule.exponential("10 millis"),
  Schedule.recurs(5)
])

Effect.runPromise(Effect.retry(flaky, policy))
  .then(console.log)
`,vocab:[`Schedule`,`retry / repeat`],check:{typecheck:!0,expectedOutput:`ok after 3`},source:`ai-docs/src/06_schedule/10_schedules.ts:76`},{id:`core-production-l01`,subskill:`core-production`,concept:`config`,title:`Config and ConfigProvider`,body:'A `Config<T>` **describes** a configuration value: which key to read and how to decode it, for example `Config.Port("PORT")` or `Config.Redacted("API_KEY")`.\nA Config is also an Effect, so you `yield*` it. It fails with a typed `ConfigError` when a key is missing or invalid.\nCombine with `Config.all({...})`, default with `Config.withDefault`, and prefix with `Config.nested("DB")`.\nThe values come from the current **`ConfigProvider`**, a service with a default that reads environment variables.\nSwap the source without touching the code that reads: `Effect.provide(ConfigProvider.layer(ConfigProvider.fromUnknown({...})))`.',code:`import { Config, ConfigProvider, Effect } from "effect"

// A Config<T> describes what to read. It is also an Effect.
const DbConfig = Config.all({
  url: Config.Redacted("URL"),
  poolSize: Config.Int("POOL").pipe(Config.withDefault(10))
}).pipe(Config.nested("DB"))

// Default provider: env variables DB_URL, DB_POOL.
// In tests, swap the provider, not process.env.
const testProvider = ConfigProvider.fromUnknown({
  DB: { URL: "postgres://test" }
})

const program = DbConfig.pipe(
  Effect.map((c) => String(c.url) + " " + c.poolSize),
  Effect.provide(ConfigProvider.layer(testProvider))
)
Effect.runPromise(program).then(console.log)
`,vocab:[`Config / ConfigProvider`],check:{typecheck:!0,expectedOutput:`<redacted> 10`},source:`packages/effect/src/Config.ts:2`},{id:`core-production-l02`,subskill:`core-production`,concept:`logging`,title:`Logs, spans and metrics are effects`,body:'`Effect.log`, `Effect.logInfo`, `Effect.logDebug`, `Effect.logWarning` and `Effect.logError` are Effects that go through the current **Logger**. Each entry carries the level, the fiber id, annotations and log spans.\nAdd context from the outside: `Effect.annotateLogs({...})` and `Effect.withLogSpan("name")`.\nChoose the output with a layer, `Logger.layer([Logger.consoleJson])`, and the threshold with the reference `References.MinimumLogLevel` (default `"Info"`).\n**Tracing**: `Effect.withSpan("name")` wraps an effect in a span, and `Effect.fn("name")` does it for every call of a function. Nested spans form the trace tree.\n**Metrics**: `Metric.counter`, `Metric.gauge` and `Metric.histogram` are values; update them with `Metric.update` or `Effect.track`.\nExporters (the Otlp layers in `effect/observability`) are provided once at the entry point.',code:`import { Effect, Layer, Logger, References } from "effect"

const work = Effect.gen(function*() {
  yield* Effect.logDebug("loading cart")
  yield* Effect.logWarning("inventory low")
}).pipe(
  Effect.annotateLogs({ route: "POST /checkout" }),
  Effect.withLogSpan("checkout"),
  Effect.withSpan("checkout")
)

// Decide format and level once, at the edge of the app
const Observability = Layer.merge(
  Logger.layer([Logger.consoleJson]),
  Layer.succeed(References.MinimumLogLevel, "Warn")
)

export const main = work.pipe(Effect.provide(Observability))
`,vocab:[`Logger`,`MinimumLogLevel`,`span`,`Metric`],check:{typecheck:!0},source:`ai-docs/src/08_observability/10_logging.ts:10`},{id:`core-production-l03`,subskill:`core-production`,concept:`testing`,title:`Testing with @effect/vitest`,body:'`it.effect("name", () => effect)` from `@effect/vitest` runs an Effect as a test. A failure or a defect fails the test.\n`it.effect` provides **test services**: a `TestClock` and a `TestConsole`. Time does not pass on its own; `TestClock.adjust("1 minute")` moves it, so a test of a one-hour timeout takes milliseconds.\nFork the code that sleeps, adjust the clock, then join. `it.live` keeps the real clock.\nReplace dependencies with test layers: `Effect.provide(Db.layerTest)`, or `layer(Db.layerTest)("suite", (it) => ...)` to build one layer for a whole suite.\n`TestClock` lives in `effect/testing`, so it also works without vitest.',code:`import { assert, describe, it } from "@effect/vitest"
import { Effect, Fiber } from "effect"
import { TestClock } from "effect/testing"

describe("retry policy", () => {
  // it.effect runs the Effect with TestClock and TestConsole
  it.effect("waits one minute", () =>
    Effect.gen(function*() {
      const fiber = yield* Effect.forkChild(
        Effect.sleep("1 minute").pipe(Effect.as("done"))
      )
      yield* TestClock.adjust("1 minute")
      assert.strictEqual(yield* Fiber.join(fiber), "done")
    }))

  // it.live keeps the real clock and console
  it.live("really sleeps", () => Effect.sleep("1 millis"))
})
`,vocab:[`it.effect / TestClock`],source:`ai-docs/src/09_testing/10_effect-tests.ts:28`},{id:`core-production-l04`,subskill:`core-production`,concept:`integration`,title:`The edge of the program: ManagedRuntime and conventions`,body:'`ManagedRuntime.make(layer)` builds your layers **once** and gives you `runPromise`, `runSync` and `runFork` that already have those services. Use it where a framework calls you: HTTP handlers, React, queues. Call `runtime.dispose()` on shutdown to run the finalizers.\nIf Effect owns the process, use `NodeRuntime.runMain` or `Layer.launch` instead.\nConventions used across Effect code:\n- one service per file, with a static `layer` (and `layerTest`) on the class\n- a service id that includes the package and path: `"myapp/db/Database"`\n- `Effect.fn("Service.method")` for service methods, so that spans have names\n- `Schema` at every boundary, and `Schema.TaggedError` for domain errors\nHTTP vocabulary: `HttpClient` (in `effect/http`) is the service for outgoing requests. `HttpApi` (in `effect/http-api`) is a schema-first API description from which the server, a typed client and OpenAPI docs are derived.',code:`import { Context, Effect, Layer, ManagedRuntime } from "effect"

class Greeter extends Context.Service<Greeter, {
  greet(name: string): Effect.Effect<string>
}>()("app/Greeter") {
  static readonly layer = Layer.succeed(Greeter, {
    greet: (name) => Effect.succeed("hello " + name)
  })
}

// Build once, share across every non-Effect entry point
const runtime = ManagedRuntime.make(Greeter.layer)

// e.g. inside an Express / Hono / React handler
const onRequest = (name: string): Promise<string> =>
  runtime.runPromise(Greeter.use((g) => g.greet(name)))

onRequest("Ada")
  .then(console.log)
  .finally(() => runtime.dispose())
`,vocab:[`ManagedRuntime`,`HttpApi`],check:{typecheck:!0,expectedOutput:`hello Ada`},source:`LLMS.md:270`}],terms:[{term:`pipe / dual API`,subskill:`core-data`,definition:"`pipe(a, f, g)` applies unary functions left to right: `g(f(a))`. A **dual API** supports both a data-first call, `f(self, arg)`, and a data-last call, `f(arg)(self)`, which is the shape `pipe` needs. At runtime `dual` picks the form from the number of arguments.",bridge:`The pipeline operator (|>) as a function, plus one implementation for both the method-like style and the curried style of fp-ts.`,example:`Option.map(o, f) // same as pipe(o, Option.map(f))`,source:`packages/effect/src/Function.ts:105`},{term:`Option`,subskill:`core-data`,definition:"`Option<A> = Some<A> | None`: a value that may be absent, as plain immutable data. It is not an Effect in v4.",bridge:"Maybe. Compared with `A | undefined`, it nests (`Option<Option<A>>`) and `Some(undefined)` is different from `None`.",example:`Option.fromNullishOr(map.get(k))`,source:`packages/effect/src/Option.ts:266`},{term:`Result`,subskill:`core-data`,definition:"`Result<A, E> = Success<A, E> | Failure<A, E>`: the outcome of a synchronous computation, with fields `.success` and `.failure`. It replaces v3's `Either`.",bridge:`Either with the type parameters flipped (success first) and domain names instead of Left / Right. Rust's Result.`,example:`Result.fail("bad input")`,source:`packages/effect/src/Result.ts:68`},{term:`Equal / Hash`,subskill:`core-data`,definition:"`Equal.equals` is value equality (structural by default in v4) and `Hash.hash` is the matching hash code. A type can customise both with `[Equal.symbol]` and `[Hash.symbol]`.",bridge:`The Eq and Hashable type classes, or equals / hashCode on the JVM, resolved at runtime through symbols.`,example:`Equal.equals({ a: 1 }, { a: 1 }) // true`,source:`packages/effect/src/Equal.ts:186`},{term:`Data.Class / Data.TaggedEnum`,subskill:`core-data`,definition:"`Data.Class` is a base class for small immutable records. `Data.TaggedEnum` builds a union of `_tag`-discriminated variants, and `Data.taggedEnum` builds their constructors and matchers.",bridge:`Case classes and sealed traits: an ADT with generated constructors.`,example:`class P extends Data.Class<{ x: number }> {}`,source:`packages/effect/src/Data.ts:146`},{term:`Match`,subskill:`core-data`,definition:"A pattern-matching builder: `Match.type<T>()` or `Match.value(x)`, then cases (`Match.tag`, `Match.when`), then a finisher. `Match.exhaustive` turns a missing case into a compile error.",bridge:"A `switch` on a discriminated union with a `never` check, as an expression that returns a value.",example:`Match.value(shape).pipe(Match.tag("Circle", f), Match.orElse(g))`,source:`packages/effect/src/Match.ts:371`},{term:`Brand`,subskill:`core-data`,definition:'A phantom type tag that makes a primitive nominal: `string & Brand.Brand<"UserId">`. `Brand.nominal` builds a constructor with no runtime check, `Brand.make` and `Brand.check` build one that validates.',bridge:`Newtype / opaque type. The brand exists only in the type; at runtime the value is the plain primitive.`,example:`type UserId = string & Brand.Brand<"UserId">`,source:`packages/effect/src/Brand.ts:37`},{term:`HashMap / Chunk`,subskill:`core-data`,definition:"Immutable collections. `HashMap` looks up keys by `Hash` + `Equal`, so a value object can be a key. `Chunk` is an ordered sequence with efficient append, prepend and concatenation.",bridge:`Persistent data structures as in Scala or Immutable.js. Each update returns a new collection.`,example:`HashMap.make(["a", 1]).pipe(HashMap.set("b", 2))`,source:`packages/effect/src/HashMap.ts:52`},{term:`Schema`,subskill:`core-schema`,definition:`A runtime value that describes a data shape. It gives a static type, a decoder / validator and an encoder from one definition.`,bridge:`Like a zod or io-ts schema, but two-directional: it is a codec, not only a parser.`,example:`const User = Schema.Struct({ id: Schema.Int })`,source:`packages/effect/src/Schema.ts:975`},{term:`Type / Encoded`,subskill:`core-schema`,definition:"The two sides of a schema. `Type` is the decoded domain value, `Encoded` is the external representation. Read them with `typeof S.Type` and `typeof S.Encoded`.",bridge:"`z.output` and `z.input` in zod; A and O in io-ts `Type<A, O>`.",example:`type UserJson = typeof User.Encoded`,source:`packages/effect/src/Schema.ts:1082`},{term:`decode / encode`,subskill:`core-schema`,definition:"Decoding turns external data into a validated `Type`; encoding turns a `Type` back into `Encoded`. Variants: `decodeUnknownSync` (throws), `decodeUnknownEffect` (typed failure), `decodeUnknownExit`, `decodeUnknownOption`.",bridge:"parse / serialize. `Unknown` in the name means the input is `unknown` instead of the `Encoded` type.",example:`Schema.decodeUnknownEffect(User)(json)`,source:`packages/effect/src/Schema.ts:1535`},{term:`SchemaError`,subskill:`core-schema`,definition:'The error of a failed decode or encode, with `_tag: "SchemaError"`. `.issue` holds a tree of `SchemaIssue` nodes and `.message` the formatted text.',bridge:`ZodError, but the issues form a tree (Composite, Pointer, InvalidType, MissingKey ...) that formatters walk.`,example:`Effect.catchTag("SchemaError", (e) => ...)`,source:`packages/effect/src/Schema.ts:1219`},{term:`Schema.Class`,subskill:`core-schema`,definition:`Defines a class and its schema together. Decoding returns instances, the constructor validates, and instances are compared by value.`,bridge:`A validated record class: a domain model that can only be built from valid data.`,example:`class User extends Schema.Class<User>("User")({ id: Schema.Int }) {}`,source:`packages/effect/src/Schema.ts:17582`},{term:`Schema.TaggedError`,subskill:`core-schema`,definition:"A schema-backed error class with a `_tag`. It can be yielded to fail an Effect, matched with `Effect.catchTag`, and serialized.",bridge:"A discriminated-union error variant that is also an `Error` and a codec.",example:`class NotFound extends Schema.TaggedError<NotFound>()("NotFound", { id: Schema.String }) {}`,source:`packages/effect/src/Schema.ts:17763`},{term:`filter / brand`,subskill:`core-schema`,definition:'A **filter** is a runtime constraint added with `schema.check(...)`: it narrows the accepted values and keeps the TypeScript type. A **brand** (`Schema.brand("Id")`) changes only the type and adds no runtime check.',bridge:`A refinement predicate and a newtype tag as two separate tools. Combine them for a type that can only be obtained through validation.`,example:`Schema.Int.check(Schema.isGreaterThan(0)).pipe(Schema.brand("Positive"))`,source:`packages/effect/src/Schema.ts:5254`},{term:`transformation (decodeTo)`,subskill:`core-schema`,definition:"A pair of `decode` / `encode` functions that converts between two schemas, attached with `Schema.decodeTo(target, transformation)`.",bridge:"An isomorphism or prism between the encoded and the decoded representation. v3 called it `Schema.transform`.",example:`Schema.String.pipe(Schema.decodeTo(Schema.Number, SchemaTransformation.numberFromString))`,source:`packages/effect/src/Schema.ts:5729`},{term:`Stream`,subskill:`core-streams`,definition:"`Stream<A, E, R>` is a lazy description of a program that emits zero or more `A` values, may fail with `E` and needs services `R`. It runs only through a `run*` function.",bridge:"An effectful, resource-safe async iterator, or a cold Observable that is pull-based. `Effect` is to `Promise` what `Stream` is to `AsyncIterable`.",example:`Stream.make(1, 2, 3).pipe(Stream.map((n) => n * 2), Stream.runCollect)`,source:`packages/effect/src/Stream.ts:150`},{term:`pull-based`,subskill:`core-streams`,definition:"The consumer drives the stream: upstream produces the next elements only when downstream asks. This gives backpressure and lets operators such as `take` stop the source early.",bridge:"Iterator semantics (`next()`) instead of the push semantics of an event emitter or a hot Observable.",source:`packages/effect/src/Stream.ts:128`},{term:`chunk (in streams)`,subskill:`core-streams`,definition:"Streams move elements in batches (non-empty arrays) between stages to reduce per-element cost. `Stream.rechunk(n)` changes the batch size and `Stream.chunks` exposes the batches.",bridge:`Like the buffer size or highWaterMark of a Node stream: a batching detail, not a change of meaning.`,example:`Stream.fromIterable(xs).pipe(Stream.rechunk(100))`,source:`packages/effect/src/Stream.ts:7572`},{term:`Sink`,subskill:`core-streams`,definition:"`Sink<A, In, L, E, R>` consumes `In` elements from a stream and produces one final `A`, optionally with leftovers `L`. Run one with `Stream.run(stream, sink)`.",bridge:"A reusable fold: the reducer given to `reduce`, packaged as a value that can also be effectful and stop early.",example:`Stream.run(numbers, Sink.sum)`,source:`packages/effect/src/Sink.ts:66`},{term:`Schedule`,subskill:`core-streams`,definition:"`Schedule<Output, Input, Error, Env>` is a recurrence policy as a value. Each step either stops or gives a delay before the next step. It is used by retry, repeat and streams.",bridge:"A state machine `(input, state) => [delay, output] | stop`. It replaces hand-written loops with counters and `setTimeout`.",example:`Schedule.exponential("100 millis")`,source:`packages/effect/src/Schedule.ts:55`},{term:`retry / repeat`,subskill:`core-streams`,definition:"`Effect.retry` re-runs an effect after a typed **failure**; `Effect.repeat` re-runs it after a **success**. Both run the effect once first and then follow a `Schedule` or options such as `times`.",bridge:"`retry` is a loop around `catch`, `repeat` is a loop around `then`. The schedule is the loop condition and the sleep.",example:`Effect.retry(fetchUser, Schedule.recurs(3))`,source:`packages/effect/src/Effect.ts:4420`},{term:`Queue`,subskill:`core-streams`,definition:"`Queue<A>` is a concurrent, optionally bounded buffer that passes values between fibers. Each value goes to one consumer. It is a live data structure, not a description.",bridge:"A channel in Go or CSP. Wrap it with `Stream.fromQueue` to get the Stream operators.",example:`const q = yield* Queue.bounded<Job>(100)`,source:`packages/effect/src/Queue.ts:2`},{term:`Config / ConfigProvider`,subskill:`core-production`,definition:"`Config<T>` describes a configuration value (key, decoding, defaults, nesting) and is also an Effect that fails with `ConfigError`. `ConfigProvider` is the service that supplies the raw values; the default reads environment variables.",bridge:"A decoder for the environment plus dependency injection for `process.env`: the reader is separated from the source.",example:`Config.Port("PORT").pipe(Config.withDefault(3000))`,source:`packages/effect/src/Config.ts:116`},{term:`Logger`,subskill:`core-production`,definition:"The service that receives every log entry made by `Effect.log*`. `Logger.layer([...])` replaces the active loggers, for example with `Logger.consoleJson`.",bridge:`A pluggable log transport. Code logs through an interface, and the entry point picks the format.`,example:`Logger.layer([Logger.consoleJson])`,source:`packages/effect/src/Logger.ts:1084`},{term:`MinimumLogLevel`,subskill:`core-production`,definition:'`References.MinimumLogLevel` is the context reference with the log threshold. Levels are `"Trace"`, `"Debug"`, `"Info"`, `"Warn"`, `"Error"`, `"Fatal"`. The default hides Debug and Trace.',bridge:"A context value with a default (what v3 held in a FiberRef). Set it for a region with `Effect.provideService` or for the app with `Layer.succeed`.",example:`Layer.succeed(References.MinimumLogLevel, "Warn")`,source:`packages/effect/src/References.ts:361`},{term:`span`,subskill:`core-production`,definition:'A named, timed unit of work in a trace, with a parent, attributes and an exit status. Create one with `Effect.withSpan("name")` or `Effect.fn("name")`.',bridge:`An OpenTelemetry span. The parent link follows the Effect call structure, so no manual context passing is needed.`,example:`Effect.withSpan("checkout")`,source:`packages/effect/src/Effect.ts:9076`},{term:`Metric`,subskill:`core-production`,definition:"A named instrument (counter, gauge, histogram, summary, frequency) as a value. Update it with `Metric.update` or attach it to an effect with `Effect.track`.",bridge:`Prometheus or OpenTelemetry instruments, defined once and used as combinators.`,example:`Metric.counter("http_requests")`,source:`packages/effect/src/Metric.ts:2188`},{term:`it.effect / TestClock`,subskill:`core-production`,definition:"`it.effect` from `@effect/vitest` runs an Effect as a test and provides test services. `TestClock` is the test `Clock`: time moves only when you call `TestClock.adjust`. Dependencies are replaced by providing test layers.",bridge:`Fake timers and dependency injection without mocking globals: both are scoped to the Effect's context.`,example:`yield* TestClock.adjust("1 hour")`,source:`packages/effect/src/testing/TestClock.ts:665`},{term:`ManagedRuntime`,subskill:`core-production`,definition:"A runtime built once from a `Layer`. Its `runPromise`, `runSync` and `runFork` run effects with those services, and `dispose` releases the resources.",bridge:`A long-lived dependency-injection container plus the run functions: the adapter between Effect and non-Effect code.`,example:`const runtime = ManagedRuntime.make(AppLayer)`,source:`packages/effect/src/ManagedRuntime.ts:325`},{term:`HttpApi`,subskill:`core-production`,definition:"A schema-first description of an HTTP API (groups of endpoints, as data) in `effect/http-api`. Server handlers, a typed client and OpenAPI docs are derived from the one definition.",bridge:"Like a tRPC router or an OpenAPI contract, written with `Schema`. `HttpClient` in `effect/http` is the separate service for outgoing requests.",example:`HttpApiEndpoint.get("getUser", "/users/:id", { success: User })`,source:`packages/effect/src/http-api/HttpApi.ts:2`}],questions:[{id:`core-data-q01`,subskill:`core-data`,concept:`pipe-dual`,level:1,kind:`predict`,diagnostic:!0,prompt:`What does this print?`,code:`import { pipe } from "effect"

const out = pipe(
  5,
  (n) => n + 1,
  (n) => n * 2
)
console.log(out)
`,choices:[{text:"`11`",correct:!1,probe:"If the last function ran first, what value would `(n) => n + 1` receive, and from where?"},{text:"`12`",correct:!0},{text:"A function, because `pipe` composes like `flow`",correct:!1,probe:"What is the first argument of this `pipe` call: a function or a value?"}],explanation:"`pipe(a, f, g)` is `g(f(a))`: the value goes in first and flows left to right, so (5 + 1) * 2 = 12. `pipe` returns a value. `flow` is the variant that takes only functions and returns a function.",check:{typecheck:!0,expectedOutput:`12`},source:`packages/effect/src/Function.ts:623`},{id:`core-data-q02`,subskill:`core-data`,concept:`pipe-dual`,level:2,kind:`flaw`,prompt:"Lines `a`, `b` and `c` compile and build the same `Some(3)`. Which fourth form does NOT compile?",code:`import { Option, pipe } from "effect"

const o = Option.some(2)
const inc = (n: number) => n + 1

const a = Option.map(o, inc)
const b = pipe(o, Option.map(inc))
const c = o.pipe(Option.map(inc))
`,choices:[{text:"`Option.map(inc)(o)`",correct:!1,probe:"`pipe(o, f)` is defined as `f(o)`. What does that make `Option.map(inc)` in line `b`?"},{text:"`pipe(o, Option.map(inc), Option.map(inc))`",correct:!1,probe:"What does each step of a `pipe` receive, and is there a limit of one step?"},{text:"`Option.map(inc, o)`",correct:!0}],explanation:"`Option.map` is a **dual API** with exactly two shapes: data-first `map(self, f)` and data-last `map(f)(self)`. The data-last form is an ordinary curried function, so calling it directly works. There is no shape with the function first and the data second.",check:{typecheck:!0},source:`packages/effect/src/Option.ts:1124`},{id:`core-data-q03`,subskill:`core-data`,concept:`pipe-dual`,level:4,kind:`connect`,prompt:"Both calls print 3. This is how Effect defines its own dual APIs. What is the first argument `2` for?",code:`import { Function, pipe } from "effect"

const add = Function.dual<
  (b: number) => (a: number) => number,
  (a: number, b: number) => number
>(2, (a, b) => a + b)

console.log(add(1, 2), pipe(1, add(2)))
`,choices:[{text:"It is the arity of the data-first form. At runtime `dual` checks how many arguments arrived: 2 or more runs the body, fewer returns a function that waits for `self`.",correct:!0},{text:`It is the number of overloads. TypeScript resolves the right one at compile time and erases the other.`,correct:!1,probe:"After type erasure only one JavaScript function is left. How could it behave differently for `add(1, 2)` and `add(2)`?"},{text:"It is the position of the `self` argument, so `dual` knows which parameter `pipe` will supply.",correct:!1,probe:"In both type signatures above, which position does the data argument `a` have in the body `(a, b) => a + b`?"},{text:"It is the currying depth: `add` can be applied to at most 2 argument lists.",correct:!1,probe:"How many argument lists does `add(1, 2)` use, and how many does `add(2)(1)` use?"}],explanation:"`dual(arity, body)` decides at runtime from `arguments.length`: with at least `arity` arguments it calls the body, otherwise it returns `(self) => body(self, ...args)`. When a data-first form has optional trailing arguments, the count is ambiguous, so `dual` also accepts a predicate on the arguments instead of a number.",check:{typecheck:!0,expectedOutput:`3 3`},source:`packages/effect/src/Function.ts:105`},{id:`core-data-q04`,subskill:`core-data`,concept:`option-result`,level:1,kind:`vocab`,prompt:"Effect v3 called this type `Either`. Which description fits its v4 replacement, used here?",code:`import { Result } from "effect"

const parse = (s: string): Result.Result<number, string> =>
  Number.isNaN(Number(s))
    ? Result.fail("not a number: " + s)
    : Result.succeed(Number(s))

const r = parse("x")
console.log(
  r._tag,
  Result.isFailure(r) ? r.failure : r.success
)
`,choices:[{text:"`Exit<A, E>`: the outcome of running an Effect, with a `Cause` on failure.",correct:!1,probe:"Did anything in `parse` run an Effect or a fiber, and can a `Cause` hold a defect or an interruption here?"},{text:"`Result<E, A>` with variants `Left` / `Right` and fields `.left` / `.right`.",correct:!1,probe:`Look at the type annotation and at the two fields the last line reads. Which type parameter comes first?`},{text:"`Result<A, E>`: a plain synchronous value, success type first, variants `Success` / `Failure` with fields `.success` / `.failure`.",correct:!0}],explanation:"`Result<A, E>` is v4's `Either`: a pure value that is either `Success` or `Failure`. The parameter order matches `Effect<A, E, R>`, success first. `Exit` is a different thing: the outcome of a fiber, whose failure side is a `Cause`.",check:{typecheck:!0,expectedOutput:`Failure not a number: x`},source:`packages/effect/src/Result.ts:68`},{id:`core-data-q06`,subskill:`core-data`,concept:`option-result`,level:3,kind:`flaw`,diagnostic:!0,prompt:`A colleague ported this from Effect v3, where it worked. What happens in v4?`,code:`import { Effect, Option } from "effect"

const find = (id: number): Option.Option<string> =>
  id === 1 ? Option.some("Ada") : Option.none()

const program = Effect.gen(function*() {
  const name = yield* find(1)
  return name.toUpperCase()
})
`,choices:[{text:"It compiles. `Option` is a subtype of `Effect`, and `None` fails with `NoSuchElementError`.",correct:!1,probe:"If every `Option` were an Effect, what would `Effect.all([opt1, opt2])` do when you only wanted to keep the two values?"},{text:"It compiles, but `name` is an `Option<string>`, so `toUpperCase` is the type error.",correct:!1,probe:"What does `yield*` hand back in `Effect.gen`: the yielded value itself, or what it evaluates to?"},{text:"It does not compile. `Option` is plain data in v4, so lift it with `Effect.fromOption(find(1))`.",correct:!0},{text:"It compiles, and a `None` becomes a defect at runtime.",correct:!1,probe:"Which of the three channels of `Effect<A, E, R>` would an expected absence belong to?"}],explanation:'In v4 `Option` and `Result` are no longer Effect subtypes, so `Effect.gen` rejects them at compile time. Convert explicitly: `Effect.fromOption` (fails with `NoSuchElementError`, or with your own error) and `Effect.fromResult`. The change makes "I hold a value" and "I hold a program" different types.',check:{typecheck:!1,expectTypeError:!0},source:`migration/yieldable.md:16`},{id:`core-data-q08`,subskill:`core-data`,concept:`equality`,level:2,kind:`predict`,prompt:`What does this print in Effect v4?`,code:`import { Equal } from "effect"

const a = { id: 1, tags: ["x", "y"] }
const b = { id: 1, tags: ["x", "y"] }

console.log(a === b, Equal.equals(a, b))
`,choices:[{text:"`false false`: plain objects need `Data.struct` to be compared by value.",correct:!1,probe:"Which Effect version is that rule from, and does `Data.struct` still exist in v4?"},{text:"`false true`",correct:!0},{text:"`true true`",correct:!1,probe:"What does `===` compare for two separate object literals in JavaScript?"}],explanation:"In v4 `Equal.equals` is **structural by default** for plain objects, arrays, `Map`, `Set` and `Date`, including nested ones. v3 compared those by reference, and `Data.struct` / `Data.array` were the opt-in; v4 removed them. `===` is unchanged.",check:{typecheck:!0,expectedOutput:`false true`},source:`migration/equality.md:18`},{id:`core-data-q09`,subskill:`core-data`,concept:`equality`,level:3,kind:`predict`,prompt:"Both collections hold one entry whose key is `Point(1, 2)`. The lookup uses a new, equal `Point`. What prints?",code:`import { Data, HashMap, Option } from "effect"

class Point extends Data.Class<{ x: number; y: number }> {}

const key = new Point({ x: 1, y: 2 })
const native = new Map([[new Point({ x: 1, y: 2 }), "a"]])
const hashed = HashMap.make([new Point({ x: 1, y: 2 }), "a"])

console.log(
  native.get(key),
  Option.getOrNull(HashMap.get(hashed, key))
)
`,choices:[{text:"`a a`",correct:!1,probe:"Which algorithm does a native `Map` use to compare two object keys?"},{text:"`undefined a`",correct:!0},{text:"`undefined null`",correct:!1,probe:"What do `HashMap.get` and `Equal.equals` have in common that a native `Map` lacks?"}],explanation:"A native `Map` compares object keys by reference, so an equal but distinct `Point` misses. `HashMap` finds the bucket with `Hash.hash` and confirms with `Equal.equals`, so value objects work as keys. This is the main reason to reach for `HashMap` / `HashSet`.",check:{typecheck:!0,expectedOutput:`undefined a`},source:`packages/effect/src/HashMap.ts:336`},{id:`core-data-q10`,subskill:`core-data`,concept:`equality`,level:4,kind:`connect`,prompt:"The `Equal` interface extends `Hash`: a type that defines `[Equal.symbol]` must also define `[Hash.symbol]`. Why does the library force both?",choices:[{text:"Hashing is only a speed-up for `Equal.equals` on large objects, so it is bundled for convenience.",correct:!1,probe:"If two equal keys had different hashes, in which bucket would `HashMap.get` look for the second one?"},{text:"`HashMap` and `HashSet` pick a bucket by hash and then confirm with equals, so equal values must produce equal hashes or lookups miss.",correct:!0},{text:"TypeScript needs both symbols to tell an `Equal` value from a plain object in structural typing.",correct:!1,probe:`Would a single symbol property not already be enough for a structural type to differ?`}],explanation:'Hash-based collections use a two-step lookup: `Hash.hash` selects the bucket, `Equal.equals` confirms the match. The contract is "equal implies same hash". A custom equality without a matching hash would make equal keys land in different buckets, so the interface ties the two together.',source:`packages/effect/src/Equal.ts:121`},{id:`core-data-q11`,subskill:`core-data`,concept:`tagged-match`,level:3,kind:`flaw`,prompt:"`Shape` has two variants, but only `Circle` is handled. What happens?",code:`import { Data, Match } from "effect"

type Shape = Data.TaggedEnum<{
  Circle: { readonly r: number }
  Square: { readonly side: number }
}>

const area = Match.type<Shape>().pipe(
  Match.tag("Circle", ({ r }) => 3.14 * r * r),
  Match.exhaustive
)
`,choices:[{text:"It compiles, and `area` throws at runtime when it receives a `Square`.",correct:!1,probe:"What is the remaining, unhandled type at the point where `Match.exhaustive` is applied?"},{text:"It compiles, and `area` returns `undefined` for a `Square`.",correct:!1,probe:`Which finisher would you pick if you wanted a fallback value instead?`},{text:"It compiles, and `area` returns an `Option<number>`.",correct:!1,probe:"There is a finisher called `Match.option`. Is it the one used here?"},{text:"It does not compile: `Match.exhaustive` only accepts a matcher with no remaining cases.",correct:!0}],explanation:"A matcher tracks the not-yet-handled part of the input in its type. `Match.exhaustive` requires that remainder to be `never`, so the unhandled `Square` is a compile error. Adding a variant to the union later breaks every exhaustive match until it is handled, which is the point.",check:{typecheck:!1,expectTypeError:!0},source:`packages/effect/src/Match.ts:2386`},{id:`core-data-q12`,subskill:`core-data`,concept:`tagged-match`,level:2,kind:`predict`,prompt:`What does this print?`,code:`import { Data, Equal } from "effect"

type Shape = Data.TaggedEnum<{
  Circle: { readonly r: number }
  Square: { readonly side: number }
}>
const { Square, $is } = Data.taggedEnum<Shape>()

const s = Square({ side: 2 })
console.log(
  s._tag,
  $is("Circle")(s),
  Equal.equals(s, Square({ side: 2 }))
)
`,choices:[{text:"`Square false true`",correct:!0},{text:"`Square false false`",correct:!1,probe:"Two `Square({ side: 2 })` values are distinct objects. Which kind of equality does `Equal.equals` use in v4?"},{text:"`undefined false true`",correct:!1,probe:"Where does the property that `$is` and `Match.tag` inspect come from, if you never wrote it?"}],explanation:'`Data.taggedEnum<Shape>()` returns one constructor per variant, and each constructor adds the `_tag` for you. `$is("Circle")` is a type guard on that tag. The values are plain immutable data, so `Equal.equals` compares them by content.',check:{typecheck:!0,expectedOutput:`Square false true`},source:`packages/effect/src/Data.ts:641`},{id:`core-data-q13`,subskill:`core-data`,concept:`small-types`,level:1,kind:`predict`,prompt:"APIs such as `Effect.sleep`, `Effect.timeout` and `Schedule.spaced` take a `Duration.Input`. What does this print?",code:`import { Duration } from "effect"

const a = Duration.toMillis("1 minute")
const b = Duration.toMillis(Duration.seconds(2))
console.log(a + b)
`,choices:[{text:"`62`",correct:!1,probe:"The function is called `toMillis`. Which unit does it return?"},{text:"`NaN`, because a string is not a `Duration`",correct:!1,probe:"The snippet type-checks. What must the `Duration.Input` type therefore include?"},{text:"`62000`",correct:!0}],explanation:'`Duration.Input` is a `Duration`, a number of milliseconds, or a string such as `"1 minute"` or `"250 millis"` whose shape is checked by a template literal type. That is why you can write `Effect.sleep("2 seconds")` everywhere without a constructor.',check:{typecheck:!0,expectedOutput:`62000`},source:`packages/effect/src/Duration.ts:203`},{id:`core-data-q14`,subskill:`core-data`,concept:`small-types`,level:4,kind:`flaw`,prompt:`Both ids are strings. What happens with the last line?`,code:`import { Brand } from "effect"

type UserId = string & Brand.Brand<"UserId">
type OrderId = string & Brand.Brand<"OrderId">
const UserId = Brand.nominal<UserId>()
const OrderId = Brand.nominal<OrderId>()

const loadUser = (id: UserId) => "user " + id

loadUser(OrderId("o-1"))
`,choices:[{text:"It compiles, and `loadUser` throws a `BrandError` at runtime because the brand does not match.",correct:!1,probe:'What does `Brand.nominal` check when you call `OrderId("o-1")`?'},{text:"It is a compile error. At runtime both values are plain strings, because `Brand.nominal` performs no validation.",correct:!0},{text:`It compiles and runs. Brands are erased, so TypeScript cannot tell the two string types apart.`,correct:!1,probe:'`UserId` is `string & Brand.Brand<"UserId">`. Is the `Brand<"OrderId">` part assignable to `Brand<"UserId">`?'}],explanation:"A **Brand** is a phantom property in the type only, so `UserId` and `OrderId` are incompatible for the compiler while staying plain strings at runtime. `Brand.nominal` is an identity function. Use `Brand.make` / `Brand.check`, or `Schema.brand` at a boundary, when the constructor should also validate.",check:{typecheck:!1,expectTypeError:!0},source:`packages/effect/src/Brand.ts:235`},{id:`core-data-q15`,subskill:`core-data`,concept:`option-result`,level:5,kind:`predict`,edge:!0,prompt:"The user exists but has no `nick`. What does this print?",code:`import { Option } from "effect"

type User = { nick?: string }
const user: Option.Option<User> = Option.some({})

const nick = user.pipe(
  Option.map((u) => u.nick),
  Option.getOrElse(() => "anon")
)
console.log(nick)
`,choices:[{text:"`anon`",correct:!1,probe:"After `Option.map`, is the option a `None`, or a `Some` that holds something?"},{text:"`undefined`",correct:!0},{text:"It throws, because `Some` cannot hold `undefined`.",correct:!1,probe:"What is the type of `Option.some(undefined)`, and does the constructor inspect its argument?"}],explanation:"`Option.map` never inspects the result of the function, so you get `Some(undefined)`, and `getOrElse` only replaces `None`. This is where `Option` differs from optional chaining. Use `Option.flatMapNullishOr((u) => u.nick)` when the mapped value may be null or undefined.",check:{typecheck:!0,expectedOutput:`undefined`},source:`packages/effect/src/Option.ts:1359`},{id:`core-data-q16`,subskill:`core-data`,concept:`option-result`,level:5,kind:`explain`,prompt:"Explain to a teammate how `Option`, `Result` and `Effect` differ, when to return each from a function, and how to move between them in v4.",modelAnswer:"`Option<A>` and `Result<A, E>` are plain immutable values: the answer already exists. `Option` models absence without a reason, `Result` models a synchronous success or a typed failure, and it replaces v3's `Either`. `Effect<A, E, R>` is a lazy description of a program that may be async, may need services and only produces something when it is run. Return `Option` or `Result` from pure synchronous code such as lookups and parsers, and `Effect` when the work has side effects, is async or needs dependencies. In v4 the first two are not Effects, so inside `Effect.gen` you lift them with `Effect.fromOption` or `Effect.fromResult`, and you get back to data with `Effect.result` or `Effect.option`.",rubric:["Says `Option` and `Result` are already-computed plain values, while `Effect` is a lazy description that must be run.","Distinguishes absence (`Option`) from typed failure (`Result`), and names `Result` as the replacement of `Either`.","Names the explicit conversions (`Effect.fromOption` / `Effect.fromResult`) and that `yield*` on them no longer works in v4.","Gives a rule for choosing: pure synchronous code returns `Option` / `Result`, effectful or async code returns `Effect`."],explanation:"The vocabulary to keep: `Option` = maybe a value, `Result` = finished success or failure, `Effect` = program description. v4 separates values from programs in the type system, which is why the conversions are explicit.",source:`migration/yieldable.md:16`},{id:`core-schema-q01`,subskill:`core-schema`,concept:`type-encoded`,level:1,kind:`vocab`,diagnostic:!0,prompt:"`Schema.DateFromString` decodes an ISO string into a `Date`. What are the types `A` and `I`?",code:`import { Schema } from "effect"

const Event = Schema.Struct({
  id: Schema.Int,
  at: Schema.DateFromString
})

type A = typeof Event.Type
type I = typeof Event.Encoded
`,choices:[{text:"`A = { id: number; at: Date }` and `I = { id: number; at: string }`",correct:!0},{text:"`A = { id: number; at: string }` and `I = { id: number; at: Date }`",correct:!1,probe:"Which side does your domain code work with after decoding: the one named `Type` or the one named `Encoded`?"},{text:"Both are `{ id: number; at: Date }`; the string form exists only at runtime.",correct:!1,probe:"If the encoded shape were not in the type, how could `Schema.encodeSync(Event)` have a typed return value?"}],explanation:"Every schema carries two types. `Type` is the decoded, validated value used in your code, and `Encoded` is the external representation. Decoding goes Encoded to Type, encoding goes back. Readonly modifiers are left out here for brevity.",check:{typecheck:!0},source:`packages/effect/SCHEMA.md:7`},{id:`core-schema-q02`,subskill:`core-schema`,concept:`decode-api`,level:1,kind:`predict`,prompt:`The input has a key the schema does not mention. What prints?`,code:`import { Schema } from "effect"

const User = Schema.Struct({ name: Schema.String })

const user = Schema.decodeUnknownSync(User)({
  name: "Ada",
  admin: true
})
console.log(JSON.stringify(user))
`,choices:[{text:'`{"name":"Ada","admin":true}`',correct:!1,probe:"The static type of `user` is `{ name: string }`. Which behaviour keeps the runtime value in line with that type?"},{text:'`{"name":"Ada"}`',correct:!0},{text:"Nothing: `decodeUnknownSync` throws on the unexpected key.",correct:!1,probe:`Would an API client break every time a server adds a field, if that were the default?`}],explanation:'By default the parse option `onExcessProperty` is `"ignore"`, which strips unknown keys, so the output matches its type exactly. Pass `{ onExcessProperty: "error" }` to reject them instead.',check:{typecheck:!0,expectedOutput:`{"name":"Ada"}`},source:`packages/effect/src/SchemaAST.ts:539`},{id:`core-schema-q03`,subskill:`core-schema`,concept:`decode-api`,level:2,kind:`apply`,prompt:"This handler prints `400` for an empty title. Which change would turn the invalid body into a defect that `Effect.catchTag` can no longer see?",code:`import { Effect, Schema } from "effect"

const Body = Schema.Struct({ title: Schema.NonEmptyString })

const createTodo = Effect.fn("createTodo")(
  function*(raw: unknown) {
    const body = yield* Schema.decodeUnknownEffect(Body)(raw)
    return "created " + body.title
  }
)

Effect.runPromise(
  createTodo({ title: "" }).pipe(
    Effect.catchTag("SchemaError", () => Effect.succeed("400"))
  )
).then(console.log)
`,choices:[{text:"Replace the `yield*` line with `const body = Schema.decodeUnknownSync(Body)(raw)`.",correct:!0},{text:"Replace `Effect.catchTag` with `Effect.catch`.",correct:!1,probe:'Does `Effect.catch` handle fewer typed errors than `catchTag("SchemaError")`, or more?'},{text:"Replace `Schema.decodeUnknownEffect` with `Schema.decodeEffect` and type `raw` as the encoded shape.",correct:!1,probe:"Which part of a decode function's name decides how a failure is reported: `Unknown` or the suffix?"}],explanation:"The suffix decides how failure is reported. `decodeUnknownEffect` returns `Effect<Type, SchemaError>`, so the failure is a typed error. `decodeUnknownSync` throws, and a throw inside an Effect generator is a defect. Use the `Effect` variants inside Effect code and the `Sync` variants at plain synchronous edges.",check:{typecheck:!0,expectedOutput:`400`},source:`ai-docs/src/01_effect/02_schema/10_schema-basics.ts:29`},{id:`core-schema-q04`,subskill:`core-schema`,concept:`type-encoded`,level:2,kind:`predict`,prompt:"`Schema.FiniteFromString` has `Encoded = string` and `Type = number`. What prints?",code:`import { Schema } from "effect"

const N = Schema.FiniteFromString

const decoded = Schema.decodeUnknownSync(N)("42")
const encoded = Schema.encodeSync(N)(42)

console.log(typeof decoded, typeof encoded)
`,choices:[{text:"`number number`",correct:!1,probe:"`encodeSync` goes from `Type` to which side?"},{text:"`string number`",correct:!1,probe:`Which direction turns external data into the domain value: decode or encode?`},{text:"`number string`",correct:!0}],explanation:'A schema is a two-way codec. Decoding validates and converts Encoded to Type, here `"42"` to `42`. Encoding converts back, `42` to `"42"`. One definition keeps both directions consistent.',check:{typecheck:!0,expectedOutput:`number string`},source:`packages/effect/src/Schema.ts:10266`},{id:`core-schema-q05`,subskill:`core-schema`,concept:`class-schemas`,level:2,kind:`predict`,prompt:"`age` must be an integer. The code calls the constructor directly, without any decode function. What prints?",code:`import { Schema } from "effect"

class Person extends Schema.Class<Person>("Person")({
  name: Schema.String,
  age: Schema.Int
}) {}

try {
  const p = new Person({ name: "Ada", age: 36.5 })
  console.log("created", p.age)
} catch {
  console.log("rejected")
}
`,choices:[{text:"`created 36.5`: validation only runs in `decode*` functions.",correct:!1,probe:"What is the promise of a class that can only be built from valid data, if `new` bypasses it?"},{text:"`rejected`",correct:!0},{text:"`created 36`: the constructor coerces the value to an integer.",correct:!1,probe:"Does a filter such as `Schema.Int` change values, or only accept and reject them?"}],explanation:"A `Schema.Class` constructor validates its input against the fields and throws when a check fails. A value of the class type is therefore always valid, whether it came from `new`, from `.make` or from decoding.",check:{typecheck:!0,expectedOutput:`rejected`},source:`packages/effect/SCHEMA.md:4294`},{id:`core-schema-q06`,subskill:`core-schema`,concept:`schema-errors`,level:3,kind:`predict`,diagnostic:!0,prompt:"Both fields of `bad` are invalid. `count` returns how many field paths the error message lists. What prints?",code:`import { Schema } from "effect"

const User = Schema.Struct({
  id: Schema.Int,
  name: Schema.NonEmptyString
})
const bad = { id: 1.5, name: "" }
const count = (f: () => unknown) => {
  try { f(); return 0 } catch (e) {
    return String((e as Error).message)
      .split("\\n").filter((l) => l.includes("at [")).length
  }
}
const decode = Schema.decodeUnknownSync(User)
console.log(
  count(() => decode(bad)),
  count(() => decode(bad, { errors: "all" }))
)
`,choices:[{text:"`2 2`",correct:!1,probe:"Why would the parse option `errors` exist if every problem were always reported?"},{text:"`1 2`",correct:!0},{text:"`1 1`",correct:!1,probe:'What does the value `"all"` ask the parser to do after it finds the first problem?'}],explanation:'The parse option `errors` defaults to `"first"`: decoding stops at the first issue, which is cheaper. `{ errors: "all" }` collects every issue into the `SchemaIssue` tree. Use it for form validation and API error responses.',check:{typecheck:!0,expectedOutput:`1 2`},source:`packages/effect/src/SchemaAST.ts:519`},{id:`core-schema-q07`,subskill:`core-schema`,concept:`filters-brands`,level:3,kind:`flaw`,prompt:"`Age` has a range filter and a brand. The last line is rejected by the compiler. Why, and what is the right way to get an `Age`?",code:`import { Schema } from "effect"

const Age = Schema.Int.check(
  Schema.isBetween({ minimum: 0, maximum: 150 })
).pipe(Schema.brand("Age"))

type Age = typeof Age.Type

const birthday = (age: Age) => age + 1

birthday(36)
`,choices:[{text:"The filter runs in the type checker, and it cannot prove that `36` is in range. Add `as const`.",correct:!1,probe:"Does `Schema.isBetween` exist at compile time, or is it a function that runs on values?"},{text:"The brand makes `Age` nominal, so a plain `number` is not assignable. Get one by decoding or with `Age.make(36)`, which both run the filter.",correct:!0},{text:"The brand must come before the filter. Swap the two and `36` is accepted.",correct:!1,probe:'After swapping, would `typeof Age.Type` still contain `Brand<"Age">`?'}],explanation:'A **filter** (`check`) validates at runtime and keeps the type `number`. A **brand** changes only the type, to `number & Brand<"Age">`. Together they give a type that can only be obtained through validation: decode, or the schema\'s `make`.',check:{typecheck:!1,expectTypeError:!0},source:`packages/effect/SCHEMA.md:2836`},{id:`core-schema-q08`,subskill:`core-schema`,concept:`class-schemas`,level:3,kind:`predict`,prompt:"`Person` is a `Schema.Class` with a getter. The input is a plain object literal. What prints?",code:`import { Equal, Schema } from "effect"

class Person extends Schema.Class<Person>("Person")({
  name: Schema.String,
  age: Schema.Int
}) {
  get label() { return this.name + " (" + this.age + ")" }
}

const p = Schema.decodeUnknownSync(Person)({
  name: "Ada",
  age: 36
})

console.log(
  p instanceof Person,
  p.label,
  Equal.equals(p, new Person({ name: "Ada", age: 36 }))
)
`,choices:[{text:"`false undefined false`: decoding returns a plain object with the right fields.",correct:!1,probe:"What would be the difference between `Schema.Class` and `Schema.Struct` if that were true?"},{text:"`true Ada (36) false`: two instances are never equal.",correct:!1,probe:"Which kind of equality does `Equal.equals` apply in v4 to values with the same content?"},{text:"`true Ada (36) true`",correct:!0}],explanation:"Decoding a `Schema.Class` builds a real instance, so `instanceof` works and getters and methods are available. Instances are compared by value with `Equal.equals`. `Schema.Struct` would give a plain object without behaviour.",check:{typecheck:!0,expectedOutput:`true Ada (36) true`},source:`packages/effect/src/Schema.ts:17582`},{id:`core-schema-q09`,subskill:`core-schema`,concept:`transformations`,level:4,kind:`predict`,prompt:`The wire format carries meters, the domain uses kilometers. What prints?`,code:`import { Schema, SchemaTransformation } from "effect"

const Kilometers = Schema.Finite.pipe(
  Schema.decode(
    SchemaTransformation.transform({
      decode: (meters) => meters / 1000,
      encode: (km) => km * 1000
    })
  )
)

console.log(
  Schema.decodeUnknownSync(Kilometers)(1500),
  Schema.encodeSync(Kilometers)(2)
)
`,choices:[{text:"`1.5 2000`",correct:!0},{text:"`1500000 0.002`",correct:!1,probe:"The `decode` function receives which side: the wire value or the domain value?"},{text:"`1.5 2`",correct:!1,probe:"`encodeSync` returns the `Encoded` side. Which function of the transformation produces it?"}],explanation:"A transformation is a `decode` / `encode` pair. Decoding runs `decode` on the encoded value (1500 m to 1.5 km), and encoding runs `encode` on the domain value (2 km to 2000 m). `Schema.decode(t)` keeps the same schema on both sides; `Schema.decodeTo(target, t)` changes it.",check:{typecheck:!0,expectedOutput:`1.5 2000`},source:`packages/effect/SCHEMA.md:3386`},{id:`core-schema-q10`,subskill:`core-schema`,concept:`type-encoded`,level:4,kind:`flaw`,prompt:"A v3 tutorial uses `Schema.Date` to parse an ISO string from JSON. The code still type-checks in v4. What prints?",code:`import { Schema } from "effect"

const Event = Schema.Struct({ at: Schema.Date })

const json = JSON.parse('{"at":"2024-01-01T00:00:00.000Z"}')

try {
  const e = Schema.decodeUnknownSync(Event)(json)
  console.log("decoded", e.at.getFullYear())
} catch {
  console.log("rejected")
}
`,choices:[{text:"`decoded 2024`",correct:!1,probe:"In v4, what is the `Encoded` side of `Schema.Date`: a `string` or a `Date`?"},{text:"`rejected`",correct:!0},{text:"`decoded NaN`: the string is passed through and `getFullYear` fails later.",correct:!1,probe:"Would a schema hand you a value that does not match its `Type`?"}],explanation:"In v4 `Schema.Date` is the old `DateFromSelf`: both `Type` and `Encoded` are a `Date` instance, so a string is rejected. The string codec is `Schema.DateFromString`. The v4 naming rule: the plain name is the same type on both sides, and `XFromY` names a transformation.",check:{typecheck:!0,expectedOutput:`rejected`},source:`migration/schema.md:96`},{id:`core-schema-q11`,subskill:`core-schema`,concept:`schema-errors`,level:4,kind:`connect`,prompt:"This prints `SchemaError / Composite`. What is `e.issue`?",code:`import { Effect, Schema } from "effect"

const User = Schema.Struct({ id: Schema.Int })

const decode = Schema.decodeUnknownEffect(User)

const program = decode({ id: "x" }).pipe(
  Effect.catchTag("SchemaError", (e) =>
    Effect.succeed(e._tag + " / " + e.issue._tag)
  )
)

Effect.runPromise(program).then(console.log)
`,choices:[{text:"A flat array of `{ path, message }` objects, as in zod.",correct:!1,probe:"The printed `_tag` is `Composite`. What would a node with that name contain?"},{text:"The root of a tree of `SchemaIssue` nodes that mirrors the schema structure. Formatters walk it to produce `e.message` or a flat list.",correct:!0},{text:`The original input value that failed, kept for debugging.`,correct:!1,probe:`Could a rejected request body contain data you do not want in logs by default?`}],explanation:"A `SchemaError` wraps one `SchemaIssue.Issue`, a tree: `Composite` for a struct, `Pointer` for a path segment, and leaves such as `InvalidType` or `MissingKey`. Formatters turn the tree into text or into the Standard Schema `{ message, path }` list. Rejected input values are not stored unless you pass `reportInput: true`.",check:{typecheck:!0,expectedOutput:`SchemaError / Composite`},source:`packages/effect/src/SchemaIssue.ts:147`},{id:`core-schema-q12`,subskill:`core-schema`,concept:`transformations`,level:5,kind:`predict`,edge:!0,prompt:'Both schemas decode a string into a number. The input is `"abc"`. What prints?',code:`import { Option, Schema } from "effect"

const viaNumber = Schema.decodeUnknownOption(
  Schema.NumberFromString
)("abc")
const viaFinite = Schema.decodeUnknownOption(
  Schema.FiniteFromString
)("abc")

console.log(Option.isSome(viaNumber), Option.isSome(viaFinite))
`,choices:[{text:"`false false`",correct:!1,probe:'`Schema.Number` accepts every value whose `typeof` is `"number"`. Which special values does that include?'},{text:"`true false`",correct:!0},{text:"`true true`",correct:!1,probe:"What does the word `Finite` exclude that `Number` allows?"}],explanation:'`Schema.NumberFromString` converts with JavaScript number parsing and targets `Schema.Number`, which accepts `NaN`, so `"abc"` decodes to `Some(NaN)`. `Schema.FiniteFromString` targets `Schema.Finite` and rejects `NaN` and `Infinity`. At a boundary you almost always want `FiniteFromString` or `Schema.Int`.',check:{typecheck:!0,expectedOutput:`true false`},source:`packages/effect/SCHEMA.md:3368`},{id:`core-schema-q13`,subskill:`core-schema`,concept:`type-encoded`,level:5,kind:`explain`,prompt:"Explain `Type` versus `Encoded`, and describe where in an application you decode and encode, and with which function variants.",modelAnswer:"A schema is a two-way codec with two sides. `Type` is the decoded domain value, for example a `Date`, a branded id or a class instance. `Encoded` is the external representation, for example JSON strings and numbers. Decoding validates unknown input and converts Encoded to Type; encoding converts back. Decode once at every boundary where data enters the program (HTTP bodies, config, database rows, messages) with a `decodeUnknown*` function, and encode where data leaves. Inside the boundary the code trusts the types and does no further checks. In Effect code use `decodeUnknownEffect`, so that a failure is a typed `SchemaError` in the error channel; use `decodeUnknownSync` only at synchronous edges where a throw is acceptable.",rubric:["Defines `Type` as the decoded domain side and `Encoded` as the external or wire side, and names the direction of decode and encode.",`Says decoding validates and can also transform the value (not only check a shape).`,`Places decoding and encoding at the boundaries of the program, with trusted types inside.`,"Chooses the variant by context: `decodeUnknownEffect` for a typed `SchemaError` in Effect code, `Sync` throws."],explanation:'The mental model is "parse, don\'t validate": unknown data crosses the boundary once through a decoder, and everything inside works with `Type`. `Encoded` exists so that the same definition can also serialize.',source:`LLMS.md:114`},{id:`core-schema-q14`,subskill:`core-schema`,concept:`filters-brands`,level:2,kind:`predict`,prompt:"`Schema.NonEmptyString` is `Schema.String` with a filter. What prints?",code:`import { Option, Schema } from "effect"

const Name = Schema.NonEmptyString
type Name = typeof Name.Type

const a = Schema.decodeUnknownOption(Name)("")
const b: Name = ""

console.log(Option.isNone(a), b.length)
`,choices:[{text:"It does not compile: an empty string literal is not assignable to `Name`.",correct:!1,probe:"What is `typeof Name.Type` when a schema only adds a filter?"},{text:"`true 0`",correct:!0},{text:"`false 0`",correct:!1,probe:`What should decoding an empty string with a non-empty check produce?`}],explanation:'A filter is a runtime check only: decoding `""` fails, so the result is `None`. The static type is still `string`, so the compiler accepts the direct assignment. To make the type itself distinct, add `Schema.brand`.',check:{typecheck:!0,expectedOutput:`true 0`},source:`packages/effect/SCHEMA.md:2547`},{id:`core-streams-q01`,subskill:`core-streams`,concept:`stream-model`,level:1,kind:`predict`,diagnostic:!0,prompt:`This is the whole module. What does it print?`,code:`import { Console, Stream } from "effect"

const numbers = Stream.make(1, 2, 3).pipe(
  Stream.tap((n) => Console.log(n)),
  Stream.map((n) => n * 2)
)

console.log("built")
`,choices:[{text:"`1`, `2`, `3`, then `built`",correct:!1,probe:"What does an `Effect` do at the moment it is created, before any `run*` call?"},{text:"`built`, then `1`, `2`, `3`",correct:!1,probe:`Which line of the module hands the stream to something that executes it?`},{text:"Only `built`",correct:!0}],explanation:"A `Stream` is a lazy description, like an `Effect`. `tap` and `map` only extend the description. Nothing executes until a `run*` function turns the stream into an Effect and that Effect is run.",check:{typecheck:!0,expectedOutput:`built`},source:`packages/effect/src/Stream.ts:150`},{id:`core-streams-q02`,subskill:`core-streams`,concept:`stream-vs`,level:1,kind:`vocab`,prompt:"Which statement gives the difference between `Effect<A, E, R>` and `Stream<A, E, R>`?",choices:[{text:`An Effect is synchronous, and a Stream is the asynchronous version.`,correct:!1,probe:"Can an `Effect` wrap a `fetch` call or a `sleep`?"},{text:`An Effect is lazy, and a Stream starts to emit as soon as it is created.`,correct:!1,probe:"What did a stream with a `tap` print before any `run*` function was called?"},{text:"An Effect produces exactly one `A` when it succeeds; a Stream emits zero or more `A` values over time. Both are lazy descriptions with the same `E` and `R` channels.",correct:!0}],explanation:"The three type parameters mean the same in both. The difference is cardinality: `Effect` yields one value, `Stream` yields many, possibly without end. A `run*` function turns a Stream back into a single Effect.",source:`packages/effect/src/Stream.ts:128`},{id:`core-streams-q03`,subskill:`core-streams`,concept:`consuming`,level:2,kind:`predict`,prompt:`What does this print?`,code:`import { Effect, Stream } from "effect"

const program = Stream.make(1, 2, 3, 4).pipe(
  Stream.map((n) => n * 2),
  Stream.filter((n) => n > 2),
  Stream.take(2),
  Stream.runCollect
)

Effect.runPromise(program).then((out) =>
  console.log(Array.isArray(out), JSON.stringify(out))
)
`,choices:[{text:"`false [4,6]`: `runCollect` returns a `Chunk`.",correct:!1,probe:"That was the v3 return type. What does the v4 signature of `runCollect` say?"},{text:"`true [4,6]`",correct:!0},{text:"`true [4,6,8]`",correct:!1,probe:"What does `Stream.take(2)` do once it has passed two elements downstream?"},{text:"`true [2,4]`",correct:!1,probe:"In which order do `map`, `filter` and `take` see each element?"}],explanation:"Operators apply in pipeline order: double, keep values above 2, then take two, which gives 4 and 6. `Stream.runCollect` is the run function that gathers every element, and in v4 it returns `Effect<Array<A>, E, R>`, a plain array.",check:{typecheck:!0,expectedOutput:`true [4,6]`},source:`packages/effect/src/Stream.ts:11249`},{id:`core-streams-q04`,subskill:`core-streams`,concept:`stream-model`,level:2,kind:`predict`,prompt:"`naturals` is infinite. What happens?",code:`import { Console, Effect, Stream } from "effect"

const naturals = Stream.iterate(1, (n) => n + 1)

const program = naturals.pipe(
  Stream.tap((n) => Console.log("pull " + n)),
  Stream.take(2),
  Stream.runCollect
)

Effect.runPromise(program).then((out) =>
  console.log(JSON.stringify(out))
)
`,choices:[{text:"It never ends: `tap` runs for every natural number before `take` sees anything.",correct:!1,probe:`Who decides when the next element is produced in a pull-based stream: the source or the consumer?`},{text:"It logs `pull 1` and `pull 2`, then prints `[1,2]`.",correct:!0},{text:"It logs one full default chunk of 4096 pulls, then prints `[1,2]`.",correct:!1,probe:"Does `Stream.iterate` already have 4096 elements available when `take(2)` asks for its first one?"}],explanation:"Streams are **pull-based**: `take(2)` pulls two elements and then stops pulling, so the infinite source is never asked for a third. This demand-driven evaluation is what makes infinite streams and backpressure work.",check:{typecheck:!0,expectedOutput:`pull 1
pull 2
[1,2]`},source:`packages/effect/src/Stream.ts:6785`},{id:`core-streams-q05`,subskill:`core-streams`,concept:`stream-model`,level:3,kind:`predict`,prompt:`The same stream value is run twice. What prints?`,code:`import { Effect, Stream } from "effect"

let calls = 0
const rows = Stream.fromIterable(["a", "b", "c"]).pipe(
  Stream.tap(() => Effect.sync(() => { calls++ }))
)

const program = Effect.gen(function*() {
  yield* Stream.runDrain(rows)
  yield* Stream.runDrain(rows)
  return calls
})

Effect.runPromise(program).then(console.log)
`,choices:[{text:"`3`: the first run caches the elements, like a resolved Promise.",correct:!1,probe:"Is a `Stream` value a running process, or a description of one?"},{text:"`0`: `runDrain` discards the elements, so `tap` is skipped.",correct:!1,probe:"What is the documented purpose of `runDrain`: to skip the stream, or to run it for its effects?"},{text:"`6`",correct:!0}],explanation:"A Stream is **cold**: it is a description, and each run executes the whole pipeline from the source again. Nothing is shared or memoized between runs. To share one run between consumers you need an explicit construct such as `Stream.broadcast`, a `PubSub` or a `Queue`.",check:{typecheck:!0,expectedOutput:`6`},source:`packages/effect/src/Stream.ts:11639`},{id:`core-streams-q06`,subskill:`core-streams`,concept:`consuming`,level:2,kind:`vocab`,prompt:"This prints `6`. What is a `Sink`, as used here?",code:`import { Effect, Sink, Stream } from "effect"

const total = Stream.make(1, 2, 3).pipe(
  Stream.run(Sink.sum)
)

Effect.runPromise(total).then(console.log)
`,choices:[{text:"A consumer that reads stream elements and reduces them to one final result. `runCollect`, `runFold` and `runDrain` are shortcuts for common sinks.",correct:!0},{text:"A stream-to-stream transformer, like `map` or `filter`, that can be reused.",correct:!1,probe:"What is the type of `total`: a `Stream` or an `Effect`?"},{text:`A push-based subscriber callback that the stream calls for every element.`,correct:!1,probe:`In a pull-based stream, which side asks for the next element?`}],explanation:"`Sink<A, In>` describes how to consume: it pulls `In` elements and ends with one `A`. `Stream.run(stream, sink)` returns an `Effect<A>`. Because a Sink is a value, the same aggregation can be reused on any stream.",check:{typecheck:!0,expectedOutput:`6`},source:`packages/effect/src/Sink.ts:2`},{id:`core-streams-q07`,subskill:`core-streams`,concept:`stream-vs`,level:3,kind:`connect`,diagnostic:!0,prompt:`Three jobs: (1) load one user by id from a database, (2) read a paginated API and process items as pages arrive, (3) hand work from a producer fiber to three worker fibers. Which primitives fit?`,choices:[{text:`(1) Effect, (2) Queue, (3) Stream`,correct:!1,probe:"A `Queue` is a live buffer between fibers. Who would fetch the next page and put it there, and when?"},{text:`(1) Effect, (2) Stream, (3) Queue`,correct:!0},{text:`(1) Stream, (2) Stream, (3) Effect`,correct:!1,probe:`How many values does job (1) produce, and how many fibers must share data in job (3)?`}],explanation:"One result is an `Effect`. A lazy sequence of results over time is a `Stream` (see `Stream.paginate`). A `Queue` is not a description but a concurrent data structure: fibers offer and take, and each value goes to exactly one taker, which is work distribution. `Stream.fromQueue` connects the two worlds.",source:`packages/effect/src/Queue.ts:4`},{id:`core-streams-q08`,subskill:`core-streams`,concept:`retry-repeat`,level:3,kind:`predict`,prompt:"`flaky` always fails. What prints?",code:`import { Effect, Schedule } from "effect"

let attempts = 0
const flaky = Effect.suspend(() => {
  attempts++
  return Effect.fail("down")
})

const program = flaky.pipe(
  Effect.retry(Schedule.recurs(2)),
  Effect.catch(() => Effect.succeed("gave up"))
)

Effect.runPromise(program).then((r) =>
  console.log(r, attempts)
)
`,choices:[{text:"`gave up 2`",correct:!1,probe:`Does a retry policy decide about the first execution, or only about what happens after a failure?`},{text:"`gave up 3`",correct:!0},{text:"`gave up 1`: `Effect.fail` is not retried, only defects are.",correct:!1,probe:"Which kind of failure is `retry` documented to act on: typed errors or defects?"}],explanation:"The effect always runs once before the schedule is consulted. `Schedule.recurs(2)` allows two recurrences, so there are 1 + 2 = 3 attempts. When the schedule stops, `retry` fails with the last error.",check:{typecheck:!0,expectedOutput:`gave up 3`},source:`packages/effect/src/Effect.ts:4383`},{id:`core-streams-q09`,subskill:`core-streams`,concept:`retry-repeat`,level:2,kind:`apply`,prompt:"`checkHealth` is an `Effect<void, HealthError>`. It should run every 30 seconds for as long as it keeps succeeding, and stop at the first failure. Which line does that?",choices:[{text:'`Effect.retry(checkHealth, Schedule.spaced("30 seconds"))`',correct:!1,probe:"Under which outcome of `checkHealth` does `retry` run it again?"},{text:'`Effect.repeat(checkHealth, Schedule.spaced("30 seconds"))`',correct:!0},{text:"`Effect.repeat(checkHealth, Schedule.recurs(30))`",correct:!1,probe:"Which part of `recurs(30)` expresses a waiting time?"}],explanation:"`repeat` re-runs on **success** and stops at the first failure; `retry` re-runs on **failure** and stops at the first success. `Schedule.spaced(d)` recurs forever with delay `d` between runs, while `recurs(n)` only counts.",source:`packages/effect/src/Effect.ts:8322`},{id:`core-streams-q10`,subskill:`core-streams`,concept:`schedule`,level:4,kind:`apply`,prompt:"What does this policy do when it is passed to `Effect.retry`?",code:`import { Schedule } from "effect"

const policy = Schedule.max([
  Schedule.exponential("250 millis"),
  Schedule.recurs(6)
])
`,choices:[{text:`It retries with exponential delays forever, because a combined schedule continues while either part continues.`,correct:!1,probe:"If `max` waits the longer of two delays, what can it do once one of the two schedules has no next step to offer?"},{text:`It first runs the exponential schedule to its end, then runs 6 more immediate retries.`,correct:!1,probe:"Does `Schedule.exponential` ever stop on its own, so that a second phase could start?"},{text:`It retries with delays of 250 ms, 500 ms, 1 s ... and stops after 6 retries.`,correct:!0},{text:`It retries with exponential delays that are capped at 6 seconds.`,correct:!1,probe:"What does the output of `Schedule.recurs(6)` count: time or recurrences?"}],explanation:"`Schedule.max` continues only while **all** schedules continue and uses the longest delay. `recurs(6)` contributes the stop condition with zero delay, and `exponential` contributes the delays. `Schedule.min` is the opposite: it continues while any continues and uses the shortest delay, which is how you cap a backoff. v3 called these `intersect` and `union`.",check:{typecheck:!0},source:`ai-docs/src/06_schedule/10_schedules.ts:76`},{id:`core-streams-q11`,subskill:`core-streams`,concept:`schedule`,level:4,kind:`predict`,prompt:`The first call fails with 503, every later call with 401. What prints?`,code:`import { Effect } from "effect"

let attempts = 0
const call = Effect.suspend(() => {
  attempts++
  return Effect.fail({ status: attempts === 1 ? 503 : 401 })
})

const program = call.pipe(
  Effect.retry({
    times: 5,
    while: (e) => e.status >= 500
  }),
  Effect.catch((e) => Effect.succeed(e.status))
)

Effect.runPromise(program).then((s) =>
  console.log(s, attempts)
)
`,choices:[{text:"`401 6`",correct:!1,probe:"What does the `while` predicate return for the error of the second attempt?"},{text:"`503 1`",correct:!1,probe:"For the first error, is `status >= 500` true or false?"},{text:"`401 2`",correct:!0}],explanation:"Retry options combine with AND: at most `times` retries, and only `while` the predicate holds for the latest error. The 503 is retried, the 401 is not, so there are 2 attempts and the 401 propagates. With a schedule value the same idea is `Schedule.while`.",check:{typecheck:!0,expectedOutput:`401 2`},source:`packages/effect/src/Effect.ts:4357`},{id:`core-streams-q12`,subskill:`core-streams`,concept:`retry-repeat`,level:5,kind:`predict`,edge:!0,prompt:"`JSON.parse` throws inside `Effect.sync`. The policy allows 3 retries. What prints?",code:`import { Effect, Schedule } from "effect"

let attempts = 0
const parse = Effect.sync(() => {
  attempts++
  return JSON.parse("{oops")
})

const program = parse.pipe(
  Effect.retry(Schedule.recurs(3)),
  Effect.exit
)

Effect.runPromise(program).then((exit) =>
  console.log(exit._tag, attempts)
)
`,choices:[{text:"`Failure 4`",correct:!1,probe:"Is an exception thrown inside `Effect.sync` a typed error `E` or a defect?"},{text:"`Failure 1`",correct:!0},{text:"`Success 4`",correct:!1,probe:`Does the input string ever become valid JSON between attempts?`}],explanation:"`Effect.sync` promises not to throw, so the exception is a **defect**, not a typed error. `retry` only acts on typed failures: a cause that contains a defect is propagated at once. Use `Effect.try` to turn the exception into a typed error if it should be retryable.",check:{typecheck:!0,expectedOutput:`Failure 1`},source:`packages/effect/src/Effect.ts:4387`},{id:`core-streams-q13`,subskill:`core-streams`,concept:`stream-model`,level:5,kind:`explain`,prompt:'Explain what "lazy", "pull-based" and "chunked" mean for a `Stream`, and what follows from each for the code you write.',modelAnswer:"Lazy: a `Stream` is a description, like an `Effect`. Building it and adding operators runs nothing, and each `run*` call executes the pipeline again from the source, so a stream is cold and reusable. Pull-based: the consumer drives. Upstream produces the next elements only when downstream asks, which gives backpressure without extra code and lets `take` or a failing consumer stop an infinite or expensive source early. Chunked: elements move between stages in arrays, so the per-element cost of effects is amortized. That is a performance detail: operators such as `map` still see single elements, and `rechunk` or `chunks` exist when the batch size matters.",rubric:["Lazy: nothing runs until a `run*` function, and every run re-executes the source (cold).","Pull-based: demand comes from the consumer, which gives backpressure and early termination, for example `take` on an infinite stream.",`Chunked: elements are batched internally for performance, without changing the per-element meaning of operators.`],explanation:`The three words describe when work happens (at run), who triggers it (the consumer) and in which unit it moves (chunks). Together they explain why streams compose safely with resources and infinite sources.`,source:`packages/effect/src/Stream.ts:128`},{id:`core-streams-q14`,subskill:`core-streams`,concept:`consuming`,level:4,kind:`predict`,prompt:`The stream emits 1 and 2, then fails, and a later part would emit 3. What prints?`,code:`import { Effect, Result, Stream } from "effect"

const stream = Stream.make(1, 2).pipe(
  Stream.concat(Stream.fail("boom")),
  Stream.concat(Stream.make(3))
)

const program = Effect.result(Stream.runCollect(stream))

Effect.runPromise(program).then((r) =>
  console.log(
    Result.isSuccess(r) ? JSON.stringify(r.success) : r.failure
  )
)
`,choices:[{text:"`[1,2]`: the elements collected before the failure are returned.",correct:!1,probe:"`runCollect` returns `Effect<Array<A>, E>`. Can one Effect succeed with an array and also fail with `E`?"},{text:"`[1,2,3]`: `concat` moves on to the next stream after a failure.",correct:!1,probe:"What does a failure in the `E` channel do to the rest of an `Effect.gen` body, and why would a stream differ?"},{text:"`boom`",correct:!0}],explanation:"A failure ends the stream: nothing after it runs, and the run effect fails with that `E`. The elements already seen are lost, because the result is either an array or an error. Recover inside the stream (`Stream.catch`, `Stream.retry`) or process elements as they arrive (`runForEach`) when partial progress matters.",check:{typecheck:!0,expectedOutput:`boom`},source:`packages/effect/src/Stream.ts:898`},{id:`core-production-q01`,subskill:`core-production`,concept:`config`,level:1,kind:`predict`,diagnostic:!0,prompt:"The provider knows `HOST` but not `PORT`. What prints?",code:`import { Config, ConfigProvider, Effect } from "effect"

const AppConfig = Config.all({
  host: Config.String("HOST"),
  port: Config.Port("PORT").pipe(Config.withDefault(3000))
})

const provider = ConfigProvider.fromUnknown({
  HOST: "localhost"
})

const program = AppConfig.pipe(
  Effect.map((c) => c.host + " " + c.port),
  Effect.provide(ConfigProvider.layer(provider))
)

Effect.runPromise(program).then(console.log)
`,choices:[{text:"`localhost 3000`",correct:!0},{text:"`localhost undefined`",correct:!1,probe:"What is the type of `c.port`, and what does `Config.withDefault(3000)` do when the key is missing?"},{text:"Nothing: the program fails with a `ConfigError` because `PORT` is missing.",correct:!1,probe:`Which of the two configs has no default, and is its key present in the provider?`}],explanation:"A `Config` is a description that is also an Effect. It reads from the current `ConfigProvider`, here an in-memory one. `Config.withDefault` covers a missing key, and `Config.all` combines several configs into one typed object.",check:{typecheck:!0,expectedOutput:`localhost 3000`},source:`packages/effect/src/Config.ts:502`},{id:`core-production-q03`,subskill:`core-production`,concept:`config`,level:3,kind:`predict`,prompt:"The provider is empty, so `API_KEY` is missing. What prints?",code:`import { Config, ConfigProvider, Effect } from "effect"

const apiKey = Config.Redacted("API_KEY")

const program = apiKey.pipe(
  Effect.map(() => "started"),
  Effect.catch((e) => Effect.succeed("failed: " + e._tag)),
  Effect.provide(
    ConfigProvider.layer(ConfigProvider.fromUnknown({}))
  )
)

console.log("module loaded")
Effect.runPromise(program).then(console.log)
`,choices:[{text:'Nothing: `Config.Redacted("API_KEY")` throws when the module is loaded.',correct:!1,probe:"Is `apiKey` a string, or a description of how to get one?"},{text:"`module loaded`, then `started`: a missing value is read as `undefined`.",correct:!1,probe:"What is the success type of `Config.Redacted`, and does it include `undefined`?"},{text:"`module loaded`, then `failed: ConfigError`",correct:!0}],explanation:"Defining a `Config` reads nothing. When the Effect runs, a missing or invalid value becomes a typed `ConfigError` in the error channel, so you can handle it or let the app fail at startup. `Config.Redacted` wraps the secret so that logs and `String(...)` show `<redacted>`.",check:{typecheck:!0,expectedOutput:`module loaded
failed: ConfigError`},source:`packages/effect/src/Config.ts:76`},{id:`core-production-q05`,subskill:`core-production`,concept:`logging`,level:2,kind:`predict`,prompt:"`plain` is a custom logger that prints the level and the message. No log level is configured. What prints?",code:`import { Effect, Logger } from "effect"

const plain = Logger.make((o) =>
  console.log(o.logLevel + ": " + o.message)
)

const program = Effect.gen(function*() {
  yield* Effect.logDebug("cache miss")
  yield* Effect.logInfo("listening")
  yield* Effect.logError("db down")
}).pipe(Effect.provide(Logger.layer([plain])))

Effect.runPromise(program)
`,choices:[{text:`All three lines`,correct:!1,probe:`Would you want the debug output of every library in production by default?`},{text:"`Info: listening` and `Error: db down`",correct:!0},{text:"Only `Error: db down`",correct:!1,probe:"Which level does a plain `Effect.log` use, and would a default that hides it be useful?"}],explanation:'Log calls are Effects that go to the current `Logger` only if their level reaches `References.MinimumLogLevel`. The default is `"Info"`, so `logDebug` is dropped. `Logger.layer([plain])` replaces the default loggers with the given ones.',check:{typecheck:!0,expectedOutput:`Info: listening
Error: db down`},source:`packages/effect/src/References.ts:361`},{id:`core-production-q06`,subskill:`core-production`,concept:`logging`,level:3,kind:`apply`,prompt:`This program prints both lines, including the debug one. Which line makes the debug entry visible?`,code:`import { Effect, Logger, References } from "effect"

const plain = Logger.make((o) =>
  console.log(o.logLevel + ": " + o.message)
)

const program = Effect.gen(function*() {
  yield* Effect.logDebug("cache miss")
  yield* Effect.logInfo("listening")
}).pipe(
  Effect.provideService(References.MinimumLogLevel, "Debug"),
  Effect.provide(Logger.layer([plain]))
)

Effect.runPromise(program)
`,choices:[{text:"`Effect.provide(Logger.layer([plain]))`: a custom logger receives every level.",correct:!1,probe:"What did the same custom logger print for `logDebug` when nothing else was configured?"},{text:'`Effect.provideService(References.MinimumLogLevel, "Debug")`: the threshold is a context reference with a default.',correct:!0},{text:"Neither: the order of `logDebug` before `logInfo` lets the first entry through.",correct:!1,probe:`Does a threshold compare a log entry with the previous entry, or with a configured level?`}],explanation:'In v4 the minimum level is the context reference `References.MinimumLogLevel`. Override it for one effect with `Effect.provideService`, or for the app with `Layer.succeed(References.MinimumLogLevel, "Debug")`. v3\'s `Logger.minimumLogLevel` and `Logger.withMinimumLogLevel` were replaced by this.',check:{typecheck:!0,expectedOutput:`Debug: cache miss
Info: listening`},source:`migration/v3-to-v4.md:12286`},{id:`core-production-q07`,subskill:`core-production`,concept:`observability`,level:2,kind:`predict`,prompt:`No tracing layer or exporter is provided. What prints?`,code:`import { Effect } from "effect"

const loadUser = Effect.fn("loadUser")(function*(id: string) {
  const span = yield* Effect.currentSpan
  return span.name + " " + id
})

Effect.runPromise(loadUser("u1")).then(console.log)
`,choices:[{text:"`loadUser u1`",correct:!0},{text:"Nothing: `Effect.currentSpan` fails with `NoSuchElementError` because no tracer is configured.",correct:!1,probe:`If spans were only created when an exporter exists, would adding an exporter later change how business code behaves?`},{text:"`anonymous u1`: the string given to `Effect.fn` is only used in stack traces.",correct:!1,probe:'What does the documentation say `Effect.fn("name")` attaches in addition to better stack traces?'}],explanation:'`Effect.fn("loadUser")` wraps every call in a **span** with that name. Spans are created by the built-in tracer even when nothing exports them. An exporter layer added at the entry point only decides where they are sent.',check:{typecheck:!0,expectedOutput:`loadUser u1`},source:`packages/effect/src/Effect.ts:15318`},{id:`core-production-q08`,subskill:`core-production`,concept:`observability`,level:4,kind:`connect`,diagnostic:!0,prompt:'`query` is an `Effect.fn("Db.query")` and the caller adds `Effect.withSpan("checkout")` around the call. The caller never passes a span or a context to `query`. What prints, and why?',code:`import { Effect } from "effect"

const query = Effect.fn("Db.query")(function*() {
  return yield* Effect.currentSpan
})

const program = query().pipe(Effect.withSpan("checkout"))

Effect.runPromise(program).then((span) => {
  const p = span.parent
  console.log(
    span.name,
    "<-",
    p._tag === "Some" && p.value._tag === "Span"
      ? p.value.name
      : "none"
  )
})
`,choices:[{text:"`Db.query <- none`: a parent must be passed explicitly, as with OpenTelemetry context objects.",correct:!1,probe:`Where does an Effect get a service it did not receive as an argument?`},{text:"`Db.query <- checkout`: the current span travels in the Effect context, so a span started inside another one becomes its child.",correct:!0},{text:"`checkout <- none`: the outer `withSpan` replaces the inner span.",correct:!1,probe:"Which effect runs `Effect.currentSpan`: the outer pipeline or the body of `query`?"}],explanation:"`withSpan` provides the new span to the wrapped effect as the current parent span. Any span created inside reads it from the context and links to it. The trace tree therefore mirrors the call structure, with no manual propagation.",check:{typecheck:!0,expectedOutput:`Db.query <- checkout`},source:`packages/effect/src/Effect.ts:9076`},{id:`core-production-q09`,subskill:`core-production`,concept:`observability`,level:3,kind:`predict`,prompt:"`Effect.track` updates a metric each time the effect finishes. What prints?",code:`import { Effect, Metric } from "effect"

const requests = Metric.counter("http_requests")

const handle = Effect.succeed("ok").pipe(
  Effect.track(Metric.withConstantInput(requests, 1))
)

const program = Effect.gen(function*() {
  yield* handle
  yield* handle
  const state = yield* Metric.value(requests)
  return state.count
})

Effect.runPromise(program).then(console.log)
`,choices:[{text:"`0`: metrics are only recorded when a metrics exporter is provided.",correct:!1,probe:"`Metric.value` reads the state inside the program. Does that need an exporter?"},{text:"`1`: `handle` is one value, so it is counted once.",correct:!1,probe:"How many times is the description `handle` executed in the generator?"},{text:"`2`",correct:!0}],explanation:"A `Metric` is a value registered in an in-memory registry. `Effect.track` attaches the update to the effect's description, so each execution counts, and `handle` runs twice. An exporter only publishes a snapshot of the registry.",check:{typecheck:!0,expectedOutput:`2`},source:`packages/effect/src/Effect.ts:15885`},{id:`core-production-q10`,subskill:`core-production`,concept:`testing`,level:3,kind:`predict`,prompt:"The effect sleeps for one hour. `TestClock.layer()` is what `it.effect` provides for you. What prints?",code:`import { Effect, Fiber } from "effect"
import { TestClock } from "effect/testing"

const test = Effect.gen(function*() {
  const fiber = yield* Effect.forkChild(
    Effect.sleep("1 hour").pipe(Effect.as("done"))
  )
  yield* TestClock.adjust("1 hour")
  return yield* Fiber.join(fiber)
}).pipe(Effect.provide(TestClock.layer()))

const t0 = Date.now()
Effect.runPromise(test).then((r) =>
  console.log(r, Date.now() - t0 < 1000)
)
`,choices:[{text:"`done false`: the test really waits, and `adjust` only changes the reported time.",correct:!1,probe:"Which service does `Effect.sleep` ask for the time, and which implementation is provided here?"},{text:"`done true`",correct:!0},{text:"Nothing: the fiber is still asleep when `Fiber.join` is reached, so the program hangs.",correct:!1,probe:"What does `TestClock.adjust` do with sleeps that are due once the time has moved forward?"}],explanation:"`Effect.sleep` uses the `Clock` service. With a `TestClock`, time moves only through `TestClock.adjust`, which also wakes every fiber whose sleep is due. The pattern is: fork, adjust, join. One hour of virtual time takes milliseconds.",check:{typecheck:!0,expectedOutput:`done true`},source:`packages/effect/src/testing/TestClock.ts:665`},{id:`core-production-q11`,subskill:`core-production`,concept:`testing`,level:4,kind:`flaw`,prompt:`This test type-checks. What happens when it runs?`,code:`import { Effect } from "effect"
import { TestClock } from "effect/testing"

const test = Effect.gen(function*() {
  yield* Effect.sleep("1 hour")
  yield* TestClock.adjust("1 hour")
  return "done"
}).pipe(Effect.provide(TestClock.layer()))
`,choices:[{text:"It returns `done` at once, because the test clock skips every sleep.",correct:!1,probe:"With a `TestClock`, what makes the time move forward?"},{text:"It hangs. The sleep waits for the clock to advance, and the `adjust` that would advance it comes after the sleep in the same fiber.",correct:!0},{text:"It fails to build the layer, because `TestClock` needs `it.effect`.",correct:!1,probe:"From which package is `TestClock` imported in this module?"}],explanation:"A `TestClock` never advances on its own. The sleep suspends this fiber until the time moves, and the only `adjust` sits behind the sleep, so it is a deadlock. Effect logs a warning that a test uses time without advancing the clock. Fork the sleeping code first, then adjust.",check:{typecheck:!0},source:`ai-docs/src/09_testing/10_effect-tests.ts:28`},{id:`core-production-q12`,subskill:`core-production`,concept:`testing`,level:2,kind:`apply`,prompt:"`signUp` needs the `Mailer` service. This test prints `a@b.c` and sends no email. What made that possible?",code:`import { Context, Effect, Layer } from "effect"

class Mailer extends Context.Service<Mailer, {
  send(to: string): Effect.Effect<void>
}>()("app/Mailer") {
  static readonly layerTest = (sent: Array<string>) =>
    Layer.succeed(Mailer, {
      send: (to) => Effect.sync(() => { sent.push(to) })
    })
}

const signUp = Effect.fn("signUp")(function*(email: string) {
  const mailer = yield* Mailer
  yield* mailer.send(email)
})

const sent: Array<string> = []
Effect.runPromise(
  signUp("a@b.c").pipe(Effect.provide(Mailer.layerTest(sent)))
).then(() => console.log(sent.join()))
`,choices:[{text:"`signUp` was written to accept a mailer argument for tests.",correct:!1,probe:"Look at the parameters of `signUp`. Is a mailer among them?"},{text:`The module system was patched so that the real mailer import is replaced.`,correct:!1,probe:"Is there any mocking call in the module, or only an `Effect.provide`?"},{text:"`signUp` only declares the requirement `Mailer`; the test provides a different layer for the same service.",correct:!0}],explanation:"The requirement lives in the `R` channel, so the implementation is chosen where the effect is run. A **test layer** (`layerTest`) implements the same service in memory. No mocking library is needed, and the production code is unchanged.",check:{typecheck:!0,expectedOutput:`a@b.c`},source:`ai-docs/src/09_testing/20_layer-tests.ts:24`},{id:`core-production-q13`,subskill:`core-production`,concept:`integration`,level:4,kind:`predict`,prompt:"`pools` counts how often the `Db` layer is built. Two requests are handled in each style. What prints?",code:`import { Context, Effect, Layer, ManagedRuntime } from "effect"

class Db extends Context.Service<Db, {
  one: Effect.Effect<string>
}>()("app/Db") {}

let pools = 0
const DbLive = Layer.effect(Db, Effect.sync(() => {
  pools++
  return { one: Effect.succeed("row") }
}))
const handler = Db.use((db) => db.one)
const perCall = handler.pipe(Effect.provide(DbLive))

const main = async () => {
  await Effect.runPromise(perCall)
  await Effect.runPromise(perCall)
  const a = pools
  pools = 0
  const runtime = ManagedRuntime.make(DbLive)
  await runtime.runPromise(handler)
  await runtime.runPromise(handler)
  console.log(a, pools)
  await runtime.dispose()
}
main()
`,choices:[{text:"`1 1`: layers are memoized, so `DbLive` is built once in both styles.",correct:!1,probe:"Layer memoization works within one build. How many separate builds do two `Effect.runPromise` calls with `Effect.provide` start?"},{text:"`2 2`: a runtime also rebuilds its layer for every `runPromise`.",correct:!1,probe:'What would be "managed" about a `ManagedRuntime` if it kept nothing between runs?'},{text:"`2 1`",correct:!0}],explanation:"`Effect.provide(layer)` builds the layer for that one run and releases it afterwards, so each request would open a new pool. `ManagedRuntime.make(layer)` builds the services once and reuses them for every `runPromise`. That is the bridge for code where a framework owns the entry points.",check:{typecheck:!0,expectedOutput:`2 1`},source:`LLMS.md:270`},{id:`core-production-q14`,subskill:`core-production`,concept:`integration`,level:5,kind:`predict`,edge:!0,prompt:`In which order do the four lines appear?`,code:`import { Context, Effect, Layer, ManagedRuntime } from "effect"

class Db extends Context.Service<Db, {
  one: Effect.Effect<string>
}>()("app/Db") {}

const DbLive = Layer.effect(Db, Effect.gen(function*() {
  console.log("open pool")
  yield* Effect.addFinalizer(() =>
    Effect.sync(() => console.log("close pool"))
  )
  return { one: Effect.succeed("row") }
}))

const main = async () => {
  const runtime = ManagedRuntime.make(DbLive)
  console.log("runtime made")
  const row = await runtime.runPromise(Db.use((db) => db.one))
  console.log(row)
  await runtime.dispose()
}
main()
`,choices:[{text:"`open pool`, `runtime made`, `row`, `close pool`",correct:!1,probe:"`ManagedRuntime.make` is a synchronous function. Could it finish an asynchronous layer build before it returns?"},{text:"`runtime made`, `open pool`, `row`, `close pool`",correct:!0},{text:"`runtime made`, `open pool`, `close pool`, `row`",correct:!1,probe:"Which call ends the lifetime of the services: `runPromise` or `dispose`?"}],explanation:"The layer is built **lazily**, on the first run, and then cached, so a startup failure appears at the first `runPromise` and not at `make`. The scope stays open across runs. Finalizers run only on `runtime.dispose()`, so call it on shutdown.",check:{typecheck:!0,expectedOutput:`runtime made
open pool
row
close pool`},source:`packages/effect/src/ManagedRuntime.ts:274`},{id:`core-production-q15`,subskill:`core-production`,concept:`integration`,level:5,kind:`explain`,prompt:`Your team adds Effect to an existing Express service. Explain where configuration, logging and tracing setup, test doubles and the runtime go, and what business code is allowed to know about them.`,modelAnswer:'Business code only describes what it needs. It yields `Config` values, calls `Effect.log*`, wraps functions with `Effect.fn("name")` for spans and requires services through the `R` channel. It does not know the config source, the log format, the exporter or the implementations. All of those are chosen at the edge. One application layer merges the service layers with the `ConfigProvider`, the `Logger` layer, the minimum log level and the tracing exporter. Because Express owns the entry points, build `ManagedRuntime.make(AppLayer)` once, call `runtime.runPromise` in every handler, decode request bodies with `Schema` there, and call `runtime.dispose()` on shutdown. Tests run the same business effects with `it.effect`, provide test layers and an in-memory `ConfigProvider` instead, and control time with `TestClock`.',rubric:["Business code depends on descriptions and services (`Config`, `Effect.log`, spans, `R`) and not on concrete sources or exporters.","The concrete choices (`ConfigProvider`, `Logger` layer, log level, exporter, live service layers) are composed into one layer at the edge.","`ManagedRuntime` is built once, used in each handler and disposed on shutdown.","Tests swap layers and the `ConfigProvider` and use `it.effect` / `TestClock`, without changing business code."],explanation:"Config, logging, tracing and services follow one pattern: the program states a requirement, and a layer at the edge supplies it. `ManagedRuntime` is the adapter where non-Effect code needs to run those programs.",source:`ai-docs/src/04_integration/10_managed-runtime.ts:67`},{id:`core-production-q16`,subskill:`core-production`,concept:`integration`,level:1,kind:`vocab`,prompt:"Which description fits `HttpApi` from `effect/http-api`?",choices:[{text:"The service that sends outgoing HTTP requests; you get it with `yield* HttpClient.HttpClient`.",correct:!1,probe:`That sentence names a different module. Which one, and in which direction do its requests go?`},{text:`A schema-first description of endpoints, as data. Server handlers, a typed client and OpenAPI docs are all derived from the one definition.`,correct:!0},{text:`A wrapper that turns an Express or Hono app into an Effect layer.`,correct:!1,probe:`Which Effect module is the bridge for running effects inside a framework that owns the handlers?`}],explanation:"`HttpApi` is a contract written with `Schema`: groups (`HttpApiGroup`) of endpoints (`HttpApiEndpoint`). `HttpApiBuilder` implements it on the server, `HttpApiClient` derives a typed client, and OpenAPI is generated from it. `HttpClient` in `effect/http` is the separate service for outgoing requests.",source:`LLMS.md:364`}]},oe={branch:`ui`,subskills:[{id:`ui-component`,title:`Component anatomy`,why:`Every effect/ui screen is the same shape (Schemas plus pure init/update/view), so reading one component well lets you read them all.`,order:1,prereqs:[`core-effect`,`core-services`],branch:`ui`},{id:`ui-effects`,title:`Commands, Subscriptions and mounts`,why:"All I/O in effect/ui leaves `update` as data, so knowing the three effect channels tells you where any side effect belongs and how to test it.",order:2,prereqs:[`ui-component`,`core-concurrency`],branch:`ui`},{id:`ui-composition`,title:`Composing components and Layers`,why:"Children, events, slots and `Component.provide` decide who owns state and who wires dependencies, which is most of an app's architecture.",order:3,prereqs:[`ui-component`,`ui-effects`],branch:`ui`},{id:`ui-data-state`,title:`Queries, state ownership and forms`,why:`Most UI bugs are two copies of one value drifting apart; effect/ui gives every value one owner, and knowing which owner to pick prevents them.`,order:4,prereqs:[`ui-component`,`ui-effects`,`ui-composition`,`core-streams`,`core-schema`],branch:`ui`},{id:`ui-browser-routing`,title:`Routing, the browser host and server rendering`,why:`URLs, page-wide events and the server are where a UI meets the platform; effect/ui routes each of them through the same message loop and Layers.`,order:5,prereqs:[`ui-component`,`ui-effects`,`ui-composition`,`ui-data-state`],branch:`ui`},{id:`ui-testing-kit`,title:`Testing, headless components and the kit`,why:`Because components are pure data, tests can target update, the view or the whole tree separately, and the same split explains headless components and the unstyled kit.`,order:6,prereqs:[`ui-component`,`ui-effects`,`ui-composition`,`ui-data-state`],branch:`ui`}],lessons:[{id:`ui-component-l01`,subskill:`ui-component`,concept:`anatomy`,title:`A component is Schemas plus three pure functions`,body:"`effect/ui` is Effect's official frontend framework (every module is marked `@stability experimental`, so expect API changes). It is The Elm Architecture: a component is **Schemas** for its props, Model, messages and events, plus pure `init`, `update` and `view`. `Html.component({...})` takes the name and the Schemas; `.make({...})` takes the functions. `update` is a reducer: `(context $, message) => next Model`. Because Model and messages are Schemas, the runtime can log, serialise, replay and hydrate them. Nothing here runs an Effect: side effects are data the runtime runs for you (next subskill).",code:`import { Schema } from "effect"
import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"

const CounterMessage = UiSchema.TaggedEnum({
  ClickedAdd: { by: Schema.Number },
  ClickedReset: {}
})

export const Counter = Html.component({
  name: "Counter",
  model: Schema.Struct({ count: Schema.Number }),
  message: CounterMessage
}).make({
  init: () => ({ count: 0 }),
  update: {
    ClickedAdd: ($, { by }) =>
      $.evolve({ count: (n) => n + by }),
    ClickedReset: ($) => $.evolve({ count: 0 })
  },
  view: (h, model) =>
    h.button
      .on("click", CounterMessage.ClickedAdd({ by: 1 }))
      .children("Count " + model.count)
})
`,vocab:[`Model`,`message`,`update`,`view / h`],check:{typecheck:!0},source:`ai-docs/src/90_ui/index.md:3`},{id:`ui-component-l02`,subskill:`ui-component`,concept:`messages`,title:`Messages are facts, and update must handle every one`,body:"Define messages with `UiSchema.TaggedEnum({...})`; it gives a tagged-union Schema with one constructor per case (`Msg.ClickedAdd({ by: 1 })`) and a `match`. A message is a **fact about what happened**, verb first, past tense: `ClickedDelete`, `UpdatedTitle`, `SucceededSaveNote`. Never an instruction such as `SetTitle` or `Save`: `update` decides what the fact means. `update` is either one function over all messages or a record with one handler per tag. The record has no default key, so a message added to the Schema does not compile until it is handled.",vocab:[`message`,`UiSchema.TaggedEnum`,`update`],source:`ai-docs/src/90_ui/01_basics/20_naming.ts:11`},{id:`ui-component-l03`,subskill:`ui-component`,concept:`evolve`,title:`Changing the Model: $.evolve, $.set, UiStruct.evolve`,body:"A handler returns the next Model, or a **step** built from `$`. `$.evolve({ field })` changes the listed fields and keeps the rest; each field takes a new value or a function of its old value. `$.set(model)` replaces the whole Model. Steps chain: `.evolve(...)`, `.run(command)`, `.emit(event)`. `$.model` is always the Model *before* this step. A field takes a whole value, so nested structs use `UiStruct.evolve` (data-last inside `$.evolve`, data-first on a value). A union Model has no `$.evolve`: match it and wrap the result in `$.set`.",vocab:[`$.evolve`,`update`],source:`ai-docs/src/90_ui/01_basics/30_updating-the-model.ts:62`},{id:`ui-component-l04`,subskill:`ui-component`,concept:`entry`,title:`Mounting returns a Layer`,body:"`BrowserHost.mount(Component, props, element)` does not mount anything by itself: it returns a `Layer`, and the tree stays mounted while that Layer is built. The component's requirements become the Layer's `R`, so the program does not compile until each one is provided. Launch it with `Layer.launch(Main).pipe(Effect.runFork)`. An **entry module** defines no components and provides platform Layers only (HTTP client, Router, logging). The guide also asks for `strict` and `exactOptionalPropertyTypes` in `tsconfig.json`.",vocab:[`BrowserHost.mount`,`entry module`],source:`ai-docs/src/90_ui/01_basics/10_entry-module.ts:24`},{id:`ui-effects-l01`,subskill:`ui-effects`,concept:`command-data`,title:`A Command is a side effect returned as data`,body:"`update` never runs an Effect. It returns a step that **issues** a Command: `$.evolve({...}).run(SaveNote.make({ note }))`. The runtime runs each issued Command and feeds its result back to the same instance as a message, so the loop is message, `update`, Command, message. A Command starts once the `update` that issued it is applied. Because a Command is data (a name plus Schema-typed args), a Story can read what was issued without running anything. This is Elm's `Cmd`, with an Effect as the body.",code:`import { Schema } from "effect"
import { Command, UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Story } from "effect/ui/testing"

const Msg = UiSchema.TaggedEnum({
  ClickedSave: {},
  SucceededSave: {}
})
class Save extends Command.Service<Save>()("x/Save", {
  args: { title: Schema.String },
  success: Msg
}) {}

const Form = Html.component({
  name: "Form",
  model: Schema.Struct({ status: Schema.String }),
  message: Msg
}).make({
  init: () => ({ status: "idle" }),
  update: {
    ClickedSave: ($) =>
      $.evolve({ status: "saving" })
        .run(Save.make({ title: "Hi" })),
    SucceededSave: ($) => $.evolve({ status: "saved" })
  },
  view: (h, model) => h.p(model.status)
})

const s = Story.start(Form, {}).send(Msg.ClickedSave())
console.log(s.pending[0].command.name)
`,vocab:[`Command`,`$.run`],check:{typecheck:!0,expectedOutput:`x/Save`},source:`packages/effect/src/ui/Command.ts:4`},{id:`ui-effects-l02`,subskill:`ui-effects`,concept:`command-result`,title:`Command.Service, Command.make and result messages`,body:"`Command.Service<Self>()(key, { args, success, error })` is a Command that reaches other services. Its body is attached with `toLayer`, which captures dependencies at Layer build, so a component requires only the Command service and a test fakes it with `SaveNote.toLayer(fn)`. `Command.make(name, { args }, body)` is for bodies that need nothing beyond the framework services and cannot fail. When one component consumes the result, the body returns **that component's messages** (`success: NoteEditorMessage`) and folds its typed failure with `Effect.match`. A shared Command keeps its own `success`/`error`; `make` then gives an `Unmatched` Command that `$.run` rejects until the caller maps it with `Command.match` (or `Command.map` / `Command.asNoop`).",vocab:[`Command.Service`,`Command.match`,`$.run`],source:`packages/effect/src/ui/Command.ts:12`},{id:`ui-effects-l03`,subskill:`ui-effects`,concept:`subscription`,title:`Subscriptions and mounts: effects with a lifetime`,body:'A **Subscription** is a keyed `Stream` of messages that runs *while it is listed*: `subscriptions: ({ model }) => [cond && Subscription.make(name, deps, build)]`. The runtime diffs the list by key (name plus deps) after every update: a new key starts its Stream, a missing key interrupts it. Use one when you can say "while ...", and a Command for a single event. A **mount** is work tied to one element: define it once with `Mount.make` or `Mount.makeStream`, attach it with `.onMount(...)`; its body runs in a Scope that closes when the element is removed. Every Command run belongs to the instance that issued it and is interrupted when that instance unmounts.',vocab:[`Subscription`,`mount`,`Command mode`],source:`ai-docs/src/90_ui/fixtures/notes/components/NoteEditor.ts:259`},{id:`ui-composition-l01`,subskill:`ui-composition`,concept:`children`,title:`Children: props down, events up, identity by key`,body:"A parent declares a child by calling the component with its own `h`: `NoteEditor(h, { key, props, onEmit })`. Each instance has its own Model and Scope at the path `Name[key]` under its parent. Data flows down as props. A child reports up by emitting **events** (`$.emit(Events.Saved({ note }))`), and the parent maps each event tag to one of its own messages in `onEmit`. A parent cannot send a child a message and never sees a child's messages. Changing a child's key unmounts it and mounts a fresh one from `init`. Every child is also a failure boundary (`onFailure`, `fallback`).",vocab:[`event`,`key / path`],source:`ai-docs/src/90_ui/02_composition/10_children.ts:43`},{id:`ui-composition-l02`,subskill:`ui-composition`,concept:`provide`,title:`Component.provide: a component closes its own requirements`,body:"A component's Commands, queries and Subscriptions put services in its requirements, the `R` you know from `Effect<A, E, R>`. `Component.provide(layer)` is `Effect.provide` for a component and everything below it. Convention: export the bare component as `NoteEditorNoDeps` (for tests) and the provided one under the plain name `NoteEditor` (for parents and entries). A component provides its own **domain** Layers; the entry module provides **platform** Layers. An inner provide wins over an outer one. A stateful service (session, sync engine) is provided by the component that owns its lifetime, usually the root.",vocab:[`Component.provide`,`NoDeps`],source:`ai-docs/src/90_ui/fixtures/notes/components/NoteEditor.ts:282`},{id:`ui-composition-l03`,subskill:`ui-composition`,concept:`slots-features`,title:`Slots, headless parts, features and bound children`,body:"Four ways to compose beyond a plain child. **Slots**: the child owns the frame and state, the parent fills named holes (`slots: { summary, body }`) with content written with the parent's `h`. **Headless**: the child owns behaviour only and the parent draws all markup. **`Feature.Service`**: a contract (props and events Schemas) the parent renders with `<Feature>.render(h, {...})`; a Layer picks the implementation. **Bound children**: `Component.child` in the definition's `children` starts a child with its parent and keeps it alive while the view leaves it out; the view places it with `h.children.<name>()`.",vocab:[`slot`,`Feature.Service`,`Component.child`],source:`ai-docs/src/90_ui/02_composition/40_slots.ts:16`},{id:`ui-data-state-l01`,subskill:`ui-data-state`,concept:`queries`,title:`Queries: declared, cached, never copied into the Model`,body:"A `Query.Service` is a cached read: Schemas for `args`, `success`, `error`, a required `staleTime`, optional `tags`, and a body attached with `toLayer`. A component lists what it shows in `queries: { note: { query: GetNote, args: ({ props }) => ({ id: props.noteId }) } }`; the runtime fetches, caches one entry per args, and shares it with every component that asks for the same args. `view` reads `h.queries.note` and `update` reads `$.queries.note`, each an `AsyncResult` (`Initial`, `Failure`, `Success`). **Fetched data stays in the query results, never in the Model**, so there is no copy to keep in sync. While new args load, the last `Success` is kept with `waiting: true`.",vocab:[`Query.Service`,`AsyncResult`,`waiting`],source:`ai-docs/src/90_ui/04_data/10_component-queries.ts:33`},{id:`ui-data-state-l02`,subskill:`ui-data-state`,concept:`ownership`,title:`One owner per value`,body:"Give each value one authoritative source. If the caller sets it or may refuse a change, it is a **controlled prop**: the child emits a request (`RequestedPin`) instead of updating a copy. If nobody outside decides it, it lives in the component's **Model**. A prop read only in `init` is a **seed**; later changes never arrive, so name it `initial*`. State many components read lives in a **provider**: a component with `shares: { value, receives }`. Readers declare `reads: { name: Provider }`, read `h.reads.name` / `$.reads.name`, and request changes with `$.send(Provider, message)`.",vocab:[`controlled prop`,`shares / reads`],source:`ai-docs/src/90_ui/05_state/10_who-owns-the-state.ts:11`},{id:`ui-data-state-l03`,subskill:`ui-data-state`,concept:`validation`,title:`Forms: the Model holds State, errors are derived`,body:"`Validation.make({ field: { required, rules } }, { mode })` describes a form's rules. The Model holds its `State` only: the values as typed, which fields were edited or left, and whether a submit was tried. **Never an error.** `update` moves the State with the pure `change`, `blur` and `submit`. `validate(state)` is pure too: `update` calls it to gate the submit (`value` is `Some` only when every field passes) and `view` calls it to draw each field's `NotValidated` / `Valid` / `Invalid` result. The `mode` (`onChange`, `onBlur`, `onSubmit`) decides when a field's result starts to show.",vocab:[`Validation State`],source:`ai-docs/src/90_ui/06_forms/10_validation.ts:50`},{id:`ui-browser-routing-l01`,subskill:`ui-browser-routing`,concept:`routing`,title:`Typed routes and the route in the root's Model`,body:'`Route.union({ Note: Route.make("/notes/:id", { params }), ..., NotFound: Route.make("/*") })` is a tagged-union Schema with a parser and a printer that agree. Build URLs with `AppRoute.print(route)` or `AppRoute.Note.href(...)`, never by hand. The **root keeps the current route in its Model**: the first route arrives as a prop (`Router.props(AppRoute)`), and every later change arrives as a message through `Router.subscription(AppRoute, model.route, toMessage)`. The view picks the page with the exhaustive `AppRoute.match` and keys it by `AppRoute.printPath(route)`. The Router itself is a platform Layer: `BrowserRouter.layer({ routes: AppRoute })`.',code:`import { Effect, Schema } from "effect"
import { Route } from "effect/ui"

const AppRoute = Route.union({
  Index: Route.make("/"),
  Search: Route.make("/search", {
    search: {
      q: Schema.optional(Schema.String),
      page: Schema.Int.pipe(
        Schema.withDecodingDefaultKey(Effect.succeed(1))
      )
    }
  }),
  Note: Route.make("/notes/:id", {
    params: { id: Schema.String }
  }),
  NotFound: Route.make("/*")
})

const note = AppRoute.Note({ params: { id: "n1" } })
console.log(AppRoute.print(note))
`,vocab:[`Route.union`,`Router.subscription`,`printPath`],check:{typecheck:!0,expectedOutput:`/notes/n1`},source:`ai-docs/src/90_ui/fixtures/routes.ts:5`},{id:`ui-browser-routing-l02`,subskill:`ui-browser-routing`,concept:`host`,title:`Hosts and page-wide events`,body:'`effect/ui` is host-neutral; only `effect/ui/html` needs the DOM lib types. `BrowserHost.mount` is the browser host (terminal and native hosts are separate packages), and logic written with `Component.define(...).logic(...)` can be finished by several hosts. Events that belong to the whole page are not view handlers: list them in `subscriptions` with `HtmlSubscription.keySequences([...])`, `onDocument` or `onWindow`. The listener reads the table from the latest `subscriptions`, so a shortcut can depend on the Model. Animations go through the loop too: `$.set({ route }).viewTransition(["forward"])` wraps that update\'s render in a browser view transition.',vocab:[`BrowserHost`,`HtmlSubscription.keySequences`,`view transition`],source:`ai-docs/src/90_ui/07_browser/20_document-events.ts:24`},{id:`ui-browser-routing-l03`,subskill:`ui-browser-routing`,concept:`ssr`,title:`Server rendering and hydration`,body:"The same components render on the server and **hydrate** in the browser. On the server only **queries** fetch; Commands, Subscriptions and `onMount` wait for the browser, so data that must be in the first HTML comes from a component's `queries`. One `budget` bounds the whole render; whatever misses it renders its loading state. The page embeds its state with `HtmlServer.serializeState(page.state)` (treat it as public). In the browser, `HtmlHydrate.hydrate(App, props, element, state)` takes the place of `BrowserHost.mount`: each instance adopts its server Model, query results and DOM nodes, and shipped query results are not fetched again.",vocab:[`hydration`,`BrowserHost`],source:`ai-docs/src/90_ui/09_server/LLMS.md:3`},{id:`ui-testing-kit-l01`,subskill:`ui-testing-kit`,concept:`story`,title:`Story, Scene, Play: three depths of test`,body:"A **Story** drives `update` with messages: no runtime, no view. Commands stay pending as data until the test calls `resolve`, and emitted events must be acknowledged with `emitted`. A **Scene** drives the rendered view the way a user does (`click`, `type`, locate by role); it has no `send` and no Model to read, still runs no effects, and treats each child as a leaf. A **Play** mounts the real tree on `TestHost` with real Commands over test Layers; every step is an Effect and time moves with `TestClock`. Write mostly Stories and Scenes, and a few Plays for what crosses a boundary. `Case.make` names component states once, for Plays and the browser workbench.",vocab:[`Story`,`Scene`,`Play`,`Case`],source:`ai-docs/src/90_ui/10_testing/LLMS.md:3`},{id:`ui-testing-kit-l02`,subskill:`ui-testing-kit`,concept:`headless`,title:`Headless components finish with parts`,body:"A **headless component** owns its Model, `update`, keyboard handling and ARIA but no markup. It finishes with `parts: (p, model) => ({...})` instead of `view`. Parts are plain values the consumer reads (`open`, `shown`, `active`) plus **parts** made with `p.part(tag, decorate)`: functions that take the consumer's builder of that tag and add ids, refs, ARIA and handlers. The consumer places it like any child and draws it in a `view: (listbox) => ...` closure, adding classes, labels and children. Parts need no runtime, so `Story.parts(Listbox, { model, props })` tests them directly.",vocab:[`headless component`,`parts`],source:`ai-docs/src/90_ui/03_headless/LLMS.md:3`},{id:`ui-testing-kit-l03`,subskill:`ui-testing-kit`,concept:`kit`,title:`effect/ui/kit: unstyled, accessible, controlled`,body:"`effect/ui/kit` ships unstyled, accessible components such as `Dialog`, `Select`, `Field`, `Form`, `Input` and `Button`. They are headless: you draw each element with your own `h` builders and style it with classes and the data attributes the parts write (`data-invalid`, `data-starting-style`). Kit components are **controlled**: whether a dialog is open lives in *your* Model. The kit only emits requests such as `RequestedOpen` and `RequestedClose({ reason })`, and nothing changes until your `update` changes the prop. Name the message after the control it came from: `RequestedCloseRenameDialog`.",code:`import { Schema } from "effect"
import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Dialog } from "effect/ui/kit"

const Msg = UiSchema.TaggedEnum({
  RequestedOpenDialog: {},
  RequestedCloseDialog: {}
})
export const Confirm = Html.component({
  name: "Confirm",
  model: Schema.Struct({ open: Schema.Boolean }),
  message: Msg
}).make({
  init: () => ({ open: false }),
  update: {
    RequestedOpenDialog: ($) => $.evolve({ open: true }),
    RequestedCloseDialog: ($) => $.evolve({ open: false })
  },
  view: (h, model) => Dialog(h, {
    props: { open: model.open },
    onEmit: {
      RequestedOpen: () => Msg.RequestedOpenDialog(),
      RequestedClose: () => Msg.RequestedCloseDialog(),
      Settled: () => undefined
    },
    view: (dialog) => h.div(
      dialog.trigger(h.button).children("Delete"),
      dialog.portal(h.div)?.children(
        dialog.popup(h.div.class("popup")).children(
          dialog.title(h.h2).children("Sure?"),
          dialog.close(h.button).children("Cancel")
        )
      )
    )
  })
})
`,vocab:[`kit`,`headless component`,`parts`],check:{typecheck:!0},source:`ai-docs/src/90_ui/11_kit/10_dialog-form.ts:30`}],terms:[{term:`Model`,subskill:`ui-component`,definition:"The Schema-typed state one component instance owns. Only `init` and `update` produce it; `view` reads it.",bridge:"Elm's Model, a Redux slice, or the state half of `useReducer`, but described by a `Schema` so it can be serialised and hydrated.",example:`model: Schema.Struct({ count: Schema.Number })`,source:`ai-docs/src/90_ui/fixtures/notes/components/NoteEditor.ts:7`},{term:`message`,subskill:`ui-component`,definition:"A tagged value that says what happened (`ClickedAdd`, `SucceededSaveNote`). The only input `update` receives besides the current Model and props.",bridge:`Elm's Msg or a Redux action, named as a past-tense fact instead of a command.`,example:`CounterMessage.ClickedAdd({ by: 1 })`,source:`ai-docs/src/90_ui/01_basics/20_naming.ts:11`},{term:`UiSchema.TaggedEnum`,subskill:`ui-component`,definition:"Builds a tagged-union Schema from a record of cases, with a constructor per case and `match`. Used for messages, events and union Models.",bridge:"`Data.TaggedEnum` plus `Schema.TaggedUnion`: an ADT you can also encode and decode.",example:`UiSchema.TaggedEnum({ ClickedAdd: { by: Schema.Number } })`,source:`packages/effect/src/ui/UiSchema.ts:185`},{term:`update`,subskill:`ui-component`,definition:"The pure function `($, message) => next Model or step`. Written as one function or as a record with one handler per message tag, checked for exhaustiveness.",bridge:"A reducer. `$` is its context: `$.model`, `$.props`, and step builders such as `$.evolve`, `$.run`, `$.emit`.",source:`ai-docs/src/90_ui/fixtures/notes/components/NoteEditor.ts:230`},{term:`$.evolve`,subskill:`ui-component`,definition:`Returns a step that changes the fields it is given and keeps the rest. A field takes its new value or a function of its old value.`,bridge:"An immutable partial update, like `{ ...model, count: f(model.count) }`, with the spread written for you.",example:`$.evolve({ count: (n) => n + 1 })`,source:`ai-docs/src/90_ui/fixtures/notes/components/NoteEditor.ts:235`},{term:`view / h`,subskill:`ui-component`,definition:"`view: (h, model) => node` is a pure function from the Model to a description of the UI. `h` is the builder: `h.button.on(...).children(...)`. A handler is a message or a function from a plain payload to a message.",bridge:"A React render function without hooks; `h` plays the role of JSX and event handlers return actions instead of calling `dispatch`.",example:`h.input.value(model.title).on("input", ({ value }) => Msg.UpdatedTitle({ title: value }))`,source:`ai-docs/src/90_ui/fixtures/notes/components/NoteEditor.ts:158`},{term:`BrowserHost.mount`,subskill:`ui-component`,definition:"Describes mounting a component into a DOM element as a `Layer`. The tree is mounted while the Layer is built, and the component's requirements become the Layer's.",bridge:"`createRoot(el).render(<App />)` as a lazy, typed value: nothing happens until the Layer is launched, like any Effect.",example:`BrowserHost.mount(App, {}, el).pipe(Layer.launch, Effect.runFork)`,source:`ai-docs/src/90_ui/01_basics/10_entry-module.ts:24`},{term:`entry module`,subskill:`ui-component`,definition:"The file that mounts the app (`main.ts`, `server.ts`, a whole-app test). It defines no components and provides platform Layers only.",bridge:"The composition root: the one place where the `R` channel is closed for the whole app.",source:`ai-docs/src/90_ui/01_basics/10_entry-module.ts:12`},{term:`Command`,subskill:`ui-effects`,definition:"A side effect a component asks the runtime to run. `update` and `init` return Commands as data; the runtime runs each one and feeds its result back to the instance as a message.",bridge:"Elm's `Cmd Msg`, a Redux thunk turned into inspectable data, or an `Effect` that is described in `update` and run by someone else.",source:`packages/effect/src/ui/Command.ts:2`},{term:`Command.Service`,subskill:`ui-effects`,definition:"A Command defined as a service class with Schemas for `args`, `success` and `error`. The body is attached with `toLayer`, so components require only the Command and tests can fake it.",bridge:"A `Context.Service` whose one method is the effect; `toLayer` is its `Layer.effect`, and the Command appears in the component's `R`.",example:`class SaveNote extends Command.Service<SaveNote>()("notes/SaveNote", { args: { note: Note }, success: NoteEditorMessage }) {}`,source:`packages/effect/src/ui/Command.ts:18`},{term:`$.run`,subskill:`ui-effects`,definition:"Step method that issues a Command from `update`. It only takes Commands whose result is one of this component's messages (or nothing).",bridge:"Returning `[model, cmd]` from an Elm update.",example:`$.evolve({ error: null }).run(SaveNote.make({ note }))`,source:`ai-docs/src/90_ui/fixtures/notes/components/NoteEditor.ts:106`},{term:`Command.match`,subskill:`ui-effects`,definition:"Maps a shared Command's own success value and typed error to the caller's messages, turning an `Unmatched` Command into one `$.run` accepts. `Command.map` and `Command.asNoop` cover Commands that cannot fail or have nothing to report.",bridge:"`Effect.match` applied at the call site, where the component's message type is known.",example:`Dup.make({ note }).pipe(Command.match({ onSuccess: ..., onFailure: ... }))`,source:`ai-docs/src/90_ui/01_basics/40_command-results.ts:24`},{term:`Command mode`,subskill:`ui-effects`,definition:"How runs of one Command relate within a group (instance, Command name, `group` key): `concurrent` runs all, `switch` interrupts earlier runs, `queue` starts a run when earlier ones end.",bridge:"The `flatMap` family in RxJS: `mergeMap` / `switchMap` / `concatMap`. There is no `exhaustMap`.",example:`mode: "queue"`,source:`packages/effect/src/ui/Command.ts:215`},{term:`Subscription`,subskill:`ui-effects`,definition:"A keyed `Stream` of messages that runs while `subscriptions` lists it. The key is the name joined with its deps; a changed key closes the old Stream before the new one starts.",bridge:"Elm's `Sub`, or a `useEffect` with a dependency array whose cleanup is fiber interruption.",example:`Subscription.make("room", roomId, (id) => messagesOf(id))`,source:`packages/effect/src/ui/Subscription.ts:68`},{term:`mount`,subskill:`ui-effects`,definition:"Work attached to one rendered element with `.onMount(...)`, defined once at module level with `Mount.make` (one result) or `Mount.makeStream` (many). Its body runs in a Scope that closes when the element is removed.",bridge:"A React ref callback plus effect cleanup, expressed with `Scope` and `acquireRelease`.",example:`h.div.onMount(AttachEditor({ text: model.body }).pipe(Mount.map(...)))`,source:`ai-docs/src/90_ui/07_browser/10_mounts.ts:23`},{term:`Command.SpanContext`,subskill:`ui-effects`,definition:"The Schema for a tracing span kept in a message or the Model. `Command.map`/`Command.match` hand the run's span to the mapping, and `Command.withParentSpan(span)` continues that trace in a later Command.",bridge:`Passing a parent span across an async gap by hand, because no fiber stays alive while the user decides.`,source:`ai-docs/src/90_ui/01_basics/50_tracing-a-workflow.ts:41`},{term:`event`,subskill:`ui-composition`,definition:"A value from a component's `events` Schema, sent to its parent with `$.emit(...)`. The parent maps it to its own message in `onEmit`.",bridge:"A callback prop (`onSaved`) turned into data: the child does not know what the parent does with it.",example:`onEmit: { Saved: (event) => PageMessage.SavedNote({ id: event.note.id }) }`,source:`ai-docs/src/90_ui/02_composition/10_children.ts:54`},{term:`key / path`,subskill:`ui-composition`,definition:"An instance lives at the path `Name[key]` under its parent. Two calls that resolve to one path are one instance; a changed key unmounts the old instance and mounts a fresh one.",bridge:"React's `key`, promoted to the instance's address for state, tests, hydration and logs.",example:`NoteEditor(h, { key: note.id, props: { note } })`,source:`ai-docs/src/90_ui/02_composition/10_children.ts:44`},{term:`Component.provide`,subskill:`ui-composition`,definition:`Provides a Layer to a component and everything below it, removing those services from the component's requirements.`,bridge:"`Effect.provide` for a subtree; also what a React context Provider does, but checked in the `R` type.",example:`NoteEditorNoDeps.pipe(Component.provide(SaveNote.layer))`,source:`ai-docs/src/90_ui/fixtures/notes/components/NoteEditor.ts:282`},{term:`NoDeps`,subskill:`ui-composition`,definition:"Naming convention: `XNoDeps` is the component as defined, with its requirements open; the plain name `X` is the same component with its domain Layers provided.",bridge:`Exporting both the unwired program and the wired one, so a test can provide fakes.`,source:`ai-docs/src/90_ui/02_composition/70_project-structure.ts:100`},{term:`slot`,subskill:`ui-composition`,definition:'A named hole in a component\'s view (`slots: ["summary", "body"]`, placed with `h.slots.<name>`). The parent passes the content, written with the parent\'s `h`.',bridge:"React's `children` / render props, or web-component slots: the content belongs to the parent, the frame to the child.",source:`ai-docs/src/90_ui/fixtures/kit/Collapsible.ts:17`},{term:`Feature.Service`,subskill:`ui-composition`,definition:"A contract for a swappable child: props (and events) Schemas as a service. The parent calls `NoteActivity.render(h, {...})`; a Layer built with `NoteActivity.toLayer(SomeComponent)` picks the implementation.",bridge:"Dependency injection of a component: the parent depends on an interface in `R`, not on an implementation.",source:`ai-docs/src/90_ui/02_composition/30_feature-services.ts:11`},{term:`Component.child`,subskill:`ui-composition`,definition:"Binds a child to the component in the definition's `children`, so it starts with its parent and keeps its Model, Subscriptions and running Commands while no view places it. `Component.childMany` binds one per key.",bridge:`Keeping a tab's component mounted but detached, instead of unmounting it when it is not rendered.`,example:`children: ($) => ({ scratchpad: Component.child(NoteEditor, { key: "scratchpad", props }) })`,source:`ai-docs/src/90_ui/02_composition/50_bound-children.ts:21`},{term:`slice`,subskill:`ui-composition`,definition:"A top-level source folder named after one service, domain type or main component (`notes/`). It holds that service, the queries that read it and the components that use it; slices never import each other.",bridge:`A feature module with a one-way import rule: domain, services, queries, components, pages, App.`,source:`ai-docs/src/90_ui/02_composition/70_project-structure.ts:34`},{term:`Query.Service`,subskill:`ui-data-state`,definition:"A cached read defined as a service class: Schemas for `args`, `success` and `error`, a `staleTime`, optional `tags`. The cache holds one entry per args, shared by every component that lists the query.",bridge:`A TanStack Query / SWR query whose key is the Schema-typed args and whose fetcher is an Effect provided by a Layer.`,example:`class GetNote extends Query.Service<GetNote>()("notes/GetNote", { args: { id: Schema.String }, success: Note, staleTime: "30 seconds" }) {}`,source:`ai-docs/src/90_ui/fixtures/notes/queries/GetNote.ts:6`},{term:`AsyncResult`,subskill:`ui-data-state`,definition:"The value of a query entry: `Initial`, `Failure` or `Success`, each with a `waiting` flag. Read it with `AsyncResult.match`, `isSuccess`, `error`.",bridge:"`Result<A, E>` plus a not-yet state and a loading flag: the `{ data, error, isLoading }` triple as one ADT.",example:`AsyncResult.match(h.queries.note, { onInitial, onFailure, onSuccess })`,source:`ai-docs/src/90_ui/04_data/10_component-queries.ts:84`},{term:`waiting`,subskill:`ui-data-state`,definition:"Flag on an `AsyncResult` that is true while a fetch is in flight. While new args load, the last `Success` is kept with `waiting: true`, so a result may belong to older args.",bridge:"`isFetching` / `keepPreviousData` in TanStack Query.",source:`ai-docs/src/90_ui/04_data/10_component-queries.ts:102`},{term:`Query.Tag / invalidates`,subskill:`ui-data-state`,definition:"An invalidation tag. Queries carry it in `tags`; a `Command.Service` returns it from `invalidates`, and every query carrying the tag refetches after the run.",bridge:"`queryClient.invalidateQueries({ queryKey })`, declared on the mutation instead of called by hand.",example:`invalidates: () => [NotesTag]`,source:`ai-docs/src/90_ui/fixtures/domain/Note.ts:38`},{term:`Query.StreamService`,subskill:`ui-data-state`,definition:"A query whose body returns a `Stream`: each element replaces the entry's value. It has no `staleTime`, because an entry is fresh while its stream is open, and all watchers of the same args share one open stream.",bridge:`A subscription-backed query (live query): cache semantics for reads, a Stream for transport.`,source:`ai-docs/src/90_ui/04_data/20_stream-queries.ts:25`},{term:`controlled prop`,subskill:`ui-data-state`,definition:`A value the caller owns and passes as a prop. The component keeps no copy; it emits an event that requests the change, and the caller may refuse.`,bridge:"A controlled input in React: `value` plus `onChange`, with no internal state for the value.",source:`ai-docs/src/90_ui/05_state/10_who-owns-the-state.ts:13`},{term:`shares / reads`,subskill:`ui-data-state`,definition:'`shares` makes a component a provider of part of its Model to its descendants; a reader lists it in `reads`. Readers send the messages named in `receives` with `$.send(Provider, message)`. Reading adds `Component.Shared<"Name">` to the reader\'s requirements.',bridge:"React context whose value is a reducer's state and whose `dispatch` is restricted to listed actions, with the missing-provider case caught by the `R` type.",example:`reads: { tooltips: TooltipProvider }`,source:`ai-docs/src/90_ui/05_state/40_shared-state.ts:16`},{term:`Validation State`,subskill:`ui-data-state`,definition:"The form data `Validation` keeps in the Model: values as typed, fields edited and left, whether a submit was tried. Errors are derived from it by the pure `validate`.",bridge:"Storing only the inputs of a derivation, like keeping `touched` and `values` and computing errors in a selector.",example:`model: Schema.Struct({ form: PublishValidation.State })`,source:`ai-docs/src/90_ui/06_forms/10_validation.ts:50`},{term:`Route.union`,subskill:`ui-browser-routing`,definition:"A tagged-union Schema of routes with a parser and a printer that agree. Params and search are decoded through their Schemas; `/*` is the catch-all.",bridge:"A bidirectional codec between URLs and an ADT: `parse: string => Option<Route>` and `print: Route => string`.",example:`AppRoute.print(AppRoute.Note({ params: { id } }))`,source:`ai-docs/src/90_ui/fixtures/routes.ts:5`},{term:`Router.subscription`,subskill:`ui-browser-routing`,definition:"A Subscription that delivers each route change (link clicks, back and forward, `push` from any `update`) to the root as a message.",bridge:"Elm's `Browser.application` `onUrlChange`: navigation is just another message in the log.",example:`Router.subscription(AppRoute, model.route, (route) => AppMessage.ChangedRoute({ route }))`,source:`ai-docs/src/90_ui/fixtures/App.ts:27`},{term:`printPath`,subskill:`ui-browser-routing`,definition:`Prints a route's path without its search. Used as the page's key, so a new path mounts a fresh page while a search change updates the page in place.`,bridge:"Choosing a React `key` that changes on pathname but not on query string.",example:`NotePage(h, { key: AppRoute.printPath(route), props })`,source:`ai-docs/src/90_ui/fixtures/App.ts:65`},{term:`BrowserHost`,subskill:`ui-browser-routing`,definition:"The browser host in `effect/ui/html`. `mount` returns a Layer that keeps the tree mounted; `mountEffect` gives the caller the root handle.",bridge:"`react-dom` to `react`: the renderer for one platform under a host-neutral core.",source:`ai-docs/src/90_ui/01_basics/10_entry-module.ts:9`},{term:`HtmlSubscription.keySequences`,subskill:`ui-browser-routing`,definition:"A Subscription for page-wide keyboard shortcuts: a table of `{ key | keys, message }` rows on the document's `keydown` listener. Rows skip keys typed into a field unless `whileTyping` is set.",bridge:'A global `document.addEventListener("keydown")` whose lifetime and table are derived from the Model.',source:`ai-docs/src/90_ui/07_browser/20_document-events.ts:24`},{term:`view transition`,subskill:`ui-browser-routing`,definition:"`.viewTransition(types)` on an update step asks the host to wrap that update's render in a browser view transition; CSS picks the animation by type.",bridge:"`document.startViewTransition(() => render())`, requested as data from the reducer.",example:`$.set({ route }).viewTransition(["forward"])`,source:`ai-docs/src/90_ui/08_routing/20_view-transitions.ts:32`},{term:`hydration`,subskill:`ui-browser-routing`,definition:"Starting the client on server-rendered HTML: `HtmlHydrate.hydrate` mounts the same component with the same props, and each instance adopts its server Model, query results and DOM nodes.",bridge:"React's `hydrateRoot`, plus dehydrated query-cache state, in one call.",source:`ai-docs/src/90_ui/09_server/20_hydration.ts:23`},{term:`Story`,subskill:`ui-testing-kit`,definition:"A test cursor over `update` only: `send` messages, read `s.model`, see issued Commands in `s.pending`, `resolve` them by hand, acknowledge events with `emitted`.",bridge:"A reducer unit test with the effects captured as data, like testing an Elm `update` and inspecting the returned `Cmd`.",example:`Story.start(Counter, {}).send(Msg.ClickedAdd()).model`,source:`ai-docs/src/90_ui/10_testing/10_story.ts:14`},{term:`Scene`,subskill:`ui-testing-kit`,definition:"A test cursor over the rendered view: `click`, `type`, `keydown`, and assertions on elements located by role and accessible name. It runs no effects and no child's own view.",bridge:`React Testing Library's queries and events, on a shallow render driven without a DOM.`,example:`s.type(body, "Oat milk").click(save).expectExact(SaveNote)`,source:`ai-docs/src/90_ui/10_testing/30_scene.ts:12`},{term:`Play`,subskill:`ui-testing-kit`,definition:"A test that mounts the real tree on `TestHost`: real `update`, children, Commands and Subscriptions over the Layers the test provides. Every step is an Effect that settles the tree.",bridge:`An integration test on a fake renderer with a controllable clock, between RTL and a browser test.`,example:`const play = yield* HtmlPlay.make(NoteEditorTest, { note })`,source:`ai-docs/src/90_ui/10_testing/60_play.ts:17`},{term:`Case`,subskill:`ui-testing-kit`,definition:"A named component state (`props` plus `messages` or a `model`, with its own Layer) defined once with `Case.make`, usable from a Play (`HtmlPlay.fromCase`) and the dev-server workbench.",bridge:`A Storybook story as a typed value that tests can also mount.`,source:`ai-docs/src/90_ui/10_testing/80_case.ts:20`},{term:`headless component`,subskill:`ui-testing-kit`,definition:"A component that owns Model, `update`, keyboard handling and ARIA but no markup. It finishes with `parts` instead of `view`, and whoever places it draws it.",bridge:"Headless UI / Radix primitives / a React hook such as `useCombobox`: behaviour without DOM.",source:`ai-docs/src/90_ui/03_headless/LLMS.md:3`},{term:`parts`,subskill:`ui-testing-kit`,definition:"What a headless component hands its consumer: plain values to read and part functions (`p.part(tag, decorate)`) that take the consumer's builder and add ids, refs, ARIA and handlers.",bridge:"Prop getters (`getInputProps()`) that are type-checked against the element they are applied to.",example:`listbox.trigger(h.button).children("Pick")`,source:`ai-docs/src/90_ui/fixtures/kit/Listbox.ts:167`},{term:`kit`,subskill:`ui-testing-kit`,definition:"`effect/ui/kit`: unstyled, accessible, controlled components (`Dialog`, `Select`, `Field`, ...). You draw every element and own the state; the kit supplies behaviour and emits requests.",bridge:"Radix UI or Base UI for `effect/ui`.",source:`ai-docs/src/90_ui/11_kit/LLMS.md:3`},{term:`TestHost`,subskill:`ui-testing-kit`,definition:`The in-memory host a Play mounts on. It renders to test nodes, records mounts without running their bodies, and settles the tree after each step.`,bridge:"A fake renderer such as `react-test-renderer`, provided as a Layer.",example:`Effect.provide(TestHost.layer())`,source:`ai-docs/src/90_ui/10_testing/60_play.ts:30`}],questions:[{id:`ui-component-q01`,subskill:`ui-component`,concept:`anatomy`,level:1,kind:`vocab`,diagnostic:!0,prompt:"Which description fits an `effect/ui` component?",choices:[{text:`A function that re-runs on every render and keeps its state in hooks, as a React function component does`,correct:!1,probe:"Where would a hook keep its state if `view` is a pure function of `(h, model)`?"},{text:"Schemas for props, Model, messages and events, plus pure `init`, `update` and `view`",correct:!0},{text:`A class whose lifecycle methods run Effects when the instance mounts, updates and unmounts`,correct:!1,probe:`If the component itself ran Effects, how could a test read what it wanted to do without running anything?`},{text:"An `Effect` that yields a DOM node when it is run, re-run by the runtime on every state change",correct:!1,probe:`What would hold the state between two renders if the whole component were one Effect run?`}],explanation:"A component is data plus pure functions: Schemas describe props, Model, messages and events, and `init`/`update`/`view` are pure. This is The Elm Architecture (Model, Msg, update, view). Side effects never run inside these functions; they are returned as data for the runtime.",source:`ai-docs/src/90_ui/index.md:3`},{id:`ui-component-q02`,subskill:`ui-component`,concept:`anatomy`,level:1,kind:`predict`,prompt:"A `Story` drives `update` with messages and no view or runtime. What does this print?",code:`import { Schema } from "effect"
import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Story } from "effect/ui/testing"

const Msg = UiSchema.TaggedEnum({
  ClickedAdd: { by: Schema.Number }
})
const Counter = Html.component({
  name: "Counter",
  model: Schema.Struct({ count: Schema.Number }),
  message: Msg
}).make({
  init: () => ({ count: 10 }),
  update: ($, { by }) => ({ count: $.model.count + by }),
  view: (h, model) => h.p("Count " + model.count)
})

const s = Story.start(Counter, {})
  .send(Msg.ClickedAdd({ by: 2 }))
  .send(Msg.ClickedAdd({ by: 3 }))
console.log(s.model.count)
`,choices:[{text:`10`,correct:!1,probe:"The Story calls `update` once per `send`. What does `update` return for the first message?"},{text:`13`,correct:!1,probe:"Each `update` call gets the Model the previous one returned. What is `$.model.count` when the second message arrives?"},{text:`15`,correct:!0},{text:`5`,correct:!1,probe:`Which function produced the first Model, before any message was sent?`}],explanation:"`init` gives `{ count: 10 }`. Each message runs the pure `update` on the current Model: 10 + 2, then 12 + 3. A single-function `update` may return the next Model directly; no runtime, DOM or Effect is involved, which is why a Story can run it.",check:{typecheck:!0,expectedOutput:`15`},source:`ai-docs/src/90_ui/10_testing/10_story.ts:29`},{id:`ui-component-q03`,subskill:`ui-component`,concept:`messages`,level:2,kind:`apply`,prompt:"A title input fires `input` events. Following the guide's naming rules, which message should the handler return?",choices:[{text:"`SetTitle({ title })`",correct:!1,probe:'Is "set the title" something that happened, or an instruction to `update`?'},{text:"`TitleChange({ title })`",correct:!1,probe:`The rule is verb first, in the past tense. Where is the verb in this name?`},{text:"`SaveTitle({ title })`",correct:!1,probe:`Did the user save anything by typing one character? Who decides what a keystroke means?`},{text:"`UpdatedTitle({ title })`",correct:!0}],explanation:"A message is a fact about what happened, verb first in the past tense: the cause, then the control. `Set*`, `Update*` and bare imperatives are out, because `update` alone decides what the fact means for the current Model. The same rule gives `ClickedDelete` and, for a Command result, `SucceededSaveNote` / `FailedSaveNote`.",source:`ai-docs/src/90_ui/01_basics/20_naming.ts:12`},{id:`ui-component-q04`,subskill:`ui-component`,concept:`messages`,level:2,kind:`flaw`,diagnostic:!0,prompt:"`ClickedReset` was added to the message Schema, but `update` was not touched. What happens?",code:`import { Schema } from "effect"
import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"

const Msg = UiSchema.TaggedEnum({
  ClickedAdd: {},
  ClickedReset: {}
})
export const Counter = Html.component({
  name: "Counter",
  model: Schema.Struct({ count: Schema.Number }),
  message: Msg
}).make({
  init: () => ({ count: 0 }),
  update: {
    ClickedAdd: ($) => $.evolve({ count: (n) => n + 1 })
  },
  view: (h, model) => h.p("Count " + model.count)
})
`,choices:[{text:`It compiles; a message without a handler falls through and leaves the Model unchanged`,correct:!1,probe:`The record form has no default key. What type must the record have for the compiler to know every tag is covered?`},{text:"It does not compile: the `update` record needs a handler for every tag",correct:!0},{text:"It compiles, and sending `ClickedReset` fails the instance with a defect at runtime",correct:!1,probe:`The message is a tagged union known at compile time. What can a mapped type over its tags require of the record?`}],explanation:"The record form of `update` is exhaustive: one function per tag and no default key, so a new message does not compile until it is handled. This is the ADT exhaustiveness check you know from `switch` on a discriminated union, enforced by the component's types. A message that should change nothing still gets a handler that returns `$.model`.",check:{typecheck:!1,expectTypeError:!0},source:`ai-docs/src/90_ui/fixtures/notes/components/NoteEditor.ts:231`},{id:`ui-component-q05`,subskill:`ui-component`,concept:`evolve`,level:2,kind:`predict`,prompt:`What does this print?`,code:`import { Schema } from "effect"
import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Story } from "effect/ui/testing"

const Msg = UiSchema.TaggedEnum({
  ClickedAdd: { by: Schema.Number },
  ClickedReset: {}
})
const Counter = Html.component({
  name: "Counter",
  model: Schema.Struct({
    count: Schema.Number,
    clicks: Schema.Number
  }),
  message: Msg
}).make({
  init: () => ({ count: 0, clicks: 0 }),
  update: {
    ClickedAdd: ($, { by }) => $.evolve({
      count: (n) => n + by,
      clicks: (n) => n + 1
    }),
    ClickedReset: ($) => $.evolve({ count: 0 })
  },
  view: (h, model) => h.p("Count " + model.count)
})

const s = Story.start(Counter, {})
  .send(Msg.ClickedAdd({ by: 2 }))
  .send(Msg.ClickedAdd({ by: 3 }))
  .send(Msg.ClickedReset())
console.log(s.model.count, s.model.clicks)
`,choices:[{text:`5 2`,correct:!1,probe:"Three messages were sent. What does the handler for the last one do to `count`?"},{text:`0 2`,correct:!0},{text:`0 0`,correct:!1,probe:"`ClickedReset` passes only `count` to `$.evolve`. What happens to a field that is not listed?"},{text:`0 3`,correct:!1,probe:"Which of the two handlers touches `clicks`, and how many times did that handler run?"}],explanation:"`$.evolve` changes the fields it is given and keeps the rest. A field takes a new value (`count: 0`) or a function of its old value (`(n) => n + by`). So the reset zeroes `count` and leaves `clicks` at 2. `$.set` would replace the whole Model instead.",check:{typecheck:!0,expectedOutput:`0 2`},source:`ai-docs/src/90_ui/fixtures/notes/components/NoteEditor.ts:235`},{id:`ui-component-q06`,subskill:`ui-component`,concept:`evolve`,level:3,kind:`predict`,prompt:`Steps chain. What does this print?`,code:`import { Schema } from "effect"
import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Story } from "effect/ui/testing"

const Msg = UiSchema.TaggedEnum({ ClickedSwap: {} })
const Pair = Html.component({
  name: "Pair",
  model: Schema.Struct({
    a: Schema.Number,
    b: Schema.Number
  }),
  message: Msg
}).make({
  init: () => ({ a: 1, b: 2 }),
  update: ($) =>
    $.evolve({ a: $.model.b })
      .evolve({ b: $.model.a }),
  view: (h, model) => h.p(model.a + " " + model.b)
})

const s = Story.start(Pair, {}).send(Msg.ClickedSwap())
console.log(s.model.a, s.model.b)
`,choices:[{text:`2 2`,correct:!1,probe:"`$.model` is read twice in the same `update` call. Can a pure function's input change between the two reads?"},{text:`1 2`,correct:!1,probe:"The first `evolve` returns a step and the second is called on that step. Is either one discarded?"},{text:`2 1`,correct:!0},{text:`1 1`,correct:!1,probe:"Which value does `$.model.b` hold when `update` starts?"}],explanation:"`$.model` is the Model before this step and never changes during the call, so both reads see `{ a: 1, b: 2 }`. The second `.evolve` continues from the Model the first one produced and sets `b` to the old `a`. The guide's rule: an updater sees only its own field; read any other field from `$.model`.",check:{typecheck:!0,expectedOutput:`2 1`},source:`ai-docs/src/90_ui/01_basics/30_updating-the-model.ts:73`},{id:`ui-component-q07`,subskill:`ui-component`,concept:`evolve`,level:3,kind:`flaw`,diagnostic:!0,prompt:"The Model has a nested `filter` struct. Why is this `update` rejected?",code:`import { Schema } from "effect"
import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"

const Msg = UiSchema.TaggedEnum({
  UpdatedQuery: { query: Schema.String }
})
export const Board = Html.component({
  name: "Board",
  model: Schema.Struct({
    filter: Schema.Struct({
      query: Schema.String,
      pinnedOnly: Schema.Boolean
    })
  }),
  message: Msg
}).make({
  init: () => ({
    filter: { query: "", pinnedOnly: false }
  }),
  update: ($, { query }) =>
    $.evolve({ filter: { query } }),
  view: (h, model) => h.p(model.filter.query)
})
`,choices:[{text:"`$.evolve` only accepts updater functions such as `(filter) => ({ ...filter, query })`, never plain values",correct:!1,probe:"In the Counter example, `$.evolve({ count: 0 })` compiled. What was `0` there?"},{text:"A field takes a whole value, and `{ query }` is not a full `filter`; use `UiStruct.evolve({ query })`",correct:!0},{text:"A Model Schema may not nest one `Schema.Struct` in another; flatten `filter` into top-level fields",correct:!1,probe:"The error is on the `update` line, not on the `model` Schema. What does that tell you about which part is wrong?"}],explanation:"`$.evolve` is shallow: each field takes its complete new value or a function of its old value. `{ query }` lacks `pinnedOnly`, so it is not a `filter`. Write `$.evolve({ filter: UiStruct.evolve({ query }) })`: data-last, `UiStruct.evolve` returns exactly such a function and takes the struct's type from the field.",check:{typecheck:!1,expectTypeError:!0},source:`ai-docs/src/90_ui/01_basics/30_updating-the-model.ts:63`},{id:`ui-component-q08`,subskill:`ui-component`,concept:`view`,level:3,kind:`apply`,prompt:"Inside `view: (h, model) => ...`, how do you react to typing in a text input?",choices:[{text:'`h.input.value(model.title).on("input", ({ value }) => Msg.UpdatedTitle({ title: value }))`',correct:!0},{text:'`h.input.on("input", (e) => { model.title = e.target.value })`',correct:!1,probe:"`view` is pure and the Model comes from `update`. What would the message log show for a change made this way?"},{text:'`h.input.on("input", (e) => dispatch(Msg.UpdatedTitle({ title: e.target.value })))`',correct:!1,probe:"No `dispatch` is in scope in `view`. What does the runtime do with the value a handler returns?"}],explanation:"A handler is a message, or a function from a plain payload such as `{ value }` to a message (or `undefined` to ignore the event). It never sees the DOM event and never dispatches: the runtime sends the returned message to `update`. `.value(model.title)` makes the field controlled, so it always shows the Model.",source:`ai-docs/src/90_ui/fixtures/notes/components/NoteEditor.ts:158`},{id:`ui-component-q09`,subskill:`ui-component`,concept:`view`,level:4,kind:`connect`,prompt:'You want a reusable `Card` wrapper: a `<section class="card">` around whatever the caller passes. It has no state and no messages. What should it be?',choices:[{text:"A component with `model: Schema.Null` and `message: Schema.Never`, so it gets its own instance",correct:!1,probe:`What would an instance with no Model and no messages give you that a function call in the caller's view does not?`},{text:"A `Command` that returns the section node",correct:!1,probe:"Commands are side effects the runtime runs after `update`. Is building a node from arguments a side effect?"},{text:'A plain function of `h`, such as `const Card = <M>(h: Html.H<M>) => h.section.class("card")`',correct:!0}],explanation:"A stateless wrapper is a **view function**: a plain function that takes the caller's `h` and renders as part of the caller's view. It is typed `Html.H<M>` so any component can call it, and returning the builder lets the caller chain `.children(...)`. Make it a component only when it needs state, Commands or lazy loading.",source:`ai-docs/src/90_ui/01_basics/60_view-functions.ts:11`},{id:`ui-component-q10`,subskill:`ui-component`,concept:`entry`,level:4,kind:`flaw`,prompt:`This entry module type-checks, but the page stays empty. Why?`,code:`import { Schema } from "effect"
import { BrowserHost, Html } from "effect/ui/html"

const Hello = Html.component({
  name: "Hello",
  model: Schema.Null,
  message: Schema.Never
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) => h.h1("Hello")
})

BrowserHost.mount(Hello, {}, document.body)
`,choices:[{text:"`init` returns `null`, and a component whose Model is `null` has nothing to render",correct:!1,probe:'`view` here ignores the Model completely. Would a different Model change whether `h.h1("Hello")` is drawn?'},{text:"A component declared with `message: Schema.Never` can receive no message, so it is never rendered",correct:!1,probe:"Rendering calls `view` with the Model. Does that step need a message?"},{text:"`mount` only returns a `Layer`; nothing mounts until it is launched and run",correct:!0},{text:"`document.body` is rejected as a mount target at runtime; only a dedicated container element works",correct:!1,probe:"Did any code touch `document.body` yet? What kind of value did `mount` hand back?"}],explanation:"`BrowserHost.mount` is a description, like every Effect value: it returns a `Layer`, and the tree is mounted while that Layer is built. Finish with `.pipe(Layer.launch, Effect.runFork)`. Use `BrowserHost.mountEffect` when the caller needs the root handle.",check:{typecheck:!0},source:`ai-docs/src/90_ui/01_basics/10_entry-module.ts:44`},{id:`ui-component-q11`,subskill:`ui-component`,concept:`entry`,level:2,kind:`apply`,prompt:"`NoteEditor` runs a `SaveNote` Command that needs a `Notes` service, which needs an HTTP client. Which Layers should the entry module (`main.ts`) provide?",choices:[{text:"Only the platform Layer, `FetchHttpClient.layer`; the component provides the rest",correct:!0},{text:"All three: `SaveNote.layer`, `Notes.layerHttp` and `FetchHttpClient.layer`, so the wiring is in one place",correct:!1,probe:`If the server entry and a whole-app test also had to list every domain Layer, how many places would change when a component gains a Command?`},{text:"None: `mount` builds every Layer that a component's Commands need automatically",correct:!1,probe:"The component's requirements become the mount Layer's `R`. What does `Effect.runFork` require of `R`?"}],explanation:"An entry module provides platform Layers only: the HTTP client, the Router, logging. A component provides the domain Layers it needs itself with `Component.provide`, so the server entry and whole-app tests swap the platform (say, a fake HTTP client) and keep the app's own wiring. Whatever is still unprovided stays in the mount Layer's `R` and fails to compile.",source:`ai-docs/src/90_ui/01_basics/10_entry-module.ts:30`},{id:`ui-component-q12`,subskill:`ui-component`,concept:`evolve`,level:5,kind:`flaw`,edge:!0,prompt:"Here the Model is a union. Why does the compiler reject `$.evolve`, and what is the fix?",code:`import { Schema } from "effect"
import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"

const Auth = UiSchema.TaggedEnum({
  LoggedOut: {},
  LoggedIn: { name: Schema.String }
})
const Msg = UiSchema.TaggedEnum({
  Renamed: { name: Schema.String }
})
export const Account = Html.component({
  name: "Account",
  model: Auth,
  message: Msg
}).make({
  init: () => Auth.LoggedOut(),
  update: ($, { name }) => $.evolve({ name }),
  view: (h, model) => h.p(model._tag)
})
`,choices:[{text:"`$.evolve` on a union needs every field as a function `(old) => new`, so pass `name: () => name`",correct:!1,probe:"`$.evolve({ count: 0 })` takes a plain value on a struct Model. What is different about this Model?"},{text:"A Model may not be a union; wrap `Auth` in a struct such as `{ auth: Auth }` and evolve `auth`",correct:!1,probe:"The error is reported on the `$.evolve` call, and `model: Auth` is accepted. Which of the two does that blame?"},{text:"A union has no single set of fields: match it, evolve the member, wrap the result in `$.set`",correct:!0}],explanation:'`evolve` takes one struct. `LoggedOut` has no `name`, so the compiler answers with the message type "evolve takes one struct: match the union first". The fix is `$.set(Auth.match($.model, { LoggedOut: (auth) => auth, LoggedIn: UiStruct.evolve({ name }) }))`. Related edge: on a `Schema.Class` instance `evolve` drops the prototype, so use `$.set` with the constructor there too.',check:{typecheck:!1,expectTypeError:!0},source:`ai-docs/src/90_ui/01_basics/30_updating-the-model.ts:95`},{id:`ui-component-q13`,subskill:`ui-component`,concept:`anatomy`,level:5,kind:`explain`,prompt:"Explain why `init`, `update` and `view` are pure in `effect/ui`, and what the framework gains from props, Model, messages and events being Schemas. Contrast with a React component that calls `fetch` inside `useEffect`.",modelAnswer:"A component is a description: Schemas for its props, Model, messages and events, plus pure `init`, `update` and `view`. `update` only maps (Model, message) to the next Model and to data describing side effects (Commands) and reports (events); `view` only maps the Model to nodes whose handlers are messages. The runtime owns every effect. Because the functions are pure, a test can drive `update` with messages and inspect the result with no DOM and no mocks, and the same component can render on a server. Because the data is Schema-typed, the runtime can log every message, serialise the Model, replay a log and hydrate server state. In React the effect runs inside the component's lifecycle, so the logic cannot be tested or replayed without running or mocking that effect.",rubric:[`States that the three functions only compute values: the next Model, described effects/events, and nodes`,`Says the runtime (not the component) runs side effects and feeds results back as messages`,"Names at least one gain of purity: testing `update` without a runtime, replay, or server rendering",`Names at least one gain of Schemas: logging, serialising, replaying or hydrating Model and messages`],explanation:`Purity is the core trade: the component describes, the runtime runs. Schemas make that description inspectable data, which is what enables the message log, replay, server rendering and hydration.`,source:`ai-docs/src/90_ui/fixtures/notes/components/NoteEditor.ts:7`},{id:`ui-effects-q01`,subskill:`ui-effects`,concept:`command-data`,level:1,kind:`vocab`,diagnostic:!0,prompt:"In `effect/ui`, what is a Command?",choices:[{text:"A message that the view sends to `update` when the user clicks, types or submits",correct:!1,probe:`The view's handlers already return messages. What would a second name for the same thing add?`},{text:"A side effect returned from `update` as data; the runtime runs it and answers with a message",correct:!0},{text:"An Effect that `update` runs with `Effect.runPromise` before it returns the next Model",correct:!1,probe:"`update` is pure. What could a test observe if the Effect had already run inside it?"},{text:`A method that a parent component calls on a child instance to make it do something`,correct:!1,probe:`Parents talk to children through props only. Which direction does a Command's result travel?`}],explanation:"A Command is a described side effect: `update` (or `init`) returns it as data, the runtime runs it, and the result comes back to the same instance as a message. That keeps `update` pure, exactly like Elm's `Cmd`.",source:`packages/effect/src/ui/Command.ts:4`},{id:`ui-effects-q02`,subskill:`ui-effects`,concept:`command-data`,level:1,kind:`predict`,prompt:`A Story runs no effects. What does this print right after the click message?`,code:`import { Schema } from "effect"
import { Command, UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Story } from "effect/ui/testing"

const Msg = UiSchema.TaggedEnum({
  ClickedSave: {},
  SucceededSave: {}
})
class Save extends Command.Service<Save>()("x/Save", {
  args: { title: Schema.String },
  success: Msg
}) {}

const Form = Html.component({
  name: "Form",
  model: Schema.Struct({ status: Schema.String }),
  message: Msg
}).make({
  init: () => ({ status: "idle" }),
  update: {
    ClickedSave: ($) =>
      $.evolve({ status: "saving" })
        .run(Save.make({ title: "Hi" })),
    SucceededSave: ($) => $.evolve({ status: "saved" })
  },
  view: (h, model) => h.p(model.status)
})

const s = Story.start(Form, {}).send(Msg.ClickedSave())
console.log(s.model.status, s.pending.length)
`,choices:[{text:`saved 0`,correct:!1,probe:"No Layer for `Save` was provided anywhere in this file. What could have produced `SucceededSave`?"},{text:`idle 1`,correct:!1,probe:'`.run` is chained after `$.evolve({ status: "saving" })`. Does issuing a Command discard the Model change before it?'},{text:`saving 1`,correct:!0},{text:`saving 0`,correct:!1,probe:"`$.run(...)` handed the runtime a Command. Where does a Story keep a Command nobody has resolved?"}],explanation:"`update` applied the Model change and **issued** `Save` as data. Nothing ran it: in a Story a Command stays pending until the test resolves it, e.g. `s.resolve(Save, Msg.SucceededSave())`. In the real runtime the Command's body would run and its returned message would reach `update`.",check:{typecheck:!0,expectedOutput:`saving 1`},source:`ai-docs/src/90_ui/10_testing/10_story.ts:37`},{id:`ui-effects-q03`,subskill:`ui-effects`,concept:`command-data`,level:2,kind:`flaw`,prompt:"A teammate writes this handler: `ClickedSave: ($) => { Effect.runPromise(api.save($.model.draft)); return $.evolve({ saving: true }) }`. What is the flaw?",choices:[{text:"Nothing: `Effect.runPromise` is the supported way to start background work from `update`",correct:!1,probe:"How would a Story, which only calls `update`, know that a save was requested or stop it from hitting the network?"},{text:"The Effect should be `yield*`-ed, so that `update` waits for the save before returning the Model",correct:!1,probe:"`update` returns the next Model synchronously. What would the UI show while a reducer waited on the network?"},{text:"`update` is no longer pure: issue a Command with `.run(...)` instead",correct:!0}],explanation:"`update` must stay pure. The effect belongs in a Command issued with `$.evolve({ saving: true }).run(SaveNote.make({ note }))`; the runtime runs it and reports with `SucceededSaveNote` or `FailedSaveNote`. Running it by hand also loses the result message, interruption on unmount, tracing and testability.",source:`packages/effect/src/ui/Command.ts:5`},{id:`ui-effects-q04`,subskill:`ui-effects`,concept:`command-result`,level:2,kind:`apply`,prompt:"You need a Command that saves a note through the `Notes` service (HTTP). Which definition fits?",choices:[{text:'`Command.make("SaveNote", {...}, ({ note }) => Effect.tryPromise(() => fetch(...)))`, because `R` is `never`',correct:!1,probe:"It compiles. How would a test replace that `fetch` with a fake?"},{text:"A `Command.Service` class whose `toLayer` captures `Notes`",correct:!0},{text:'A `Subscription.make("save", ...)` listed while the form is dirty',correct:!1,probe:`Is a save something that goes on "while" a condition holds, or one event with one result?`}],explanation:"Anything that reaches another service is a `Command.Service`. `toLayer` runs once per Layer build and captures `Notes`, so the component requires only `SaveNote`, and a test fakes it with `SaveNote.toLayer(...)`. `Command.make` is only for service-free bodies; wrapping `fetch` in it compiles but cannot be faked.",source:`ai-docs/src/90_ui/fixtures/notes/components/NoteEditor.ts:32`},{id:`ui-effects-q05`,subskill:`ui-effects`,concept:`subscription`,level:2,kind:`predict`,prompt:`In a Story, a Subscription is asserted by its key. What does this print?`,code:`import { Effect, Schema, Stream } from "effect"
import { Subscription, UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Story } from "effect/ui/testing"

const Msg = UiSchema.TaggedEnum({
  ToggledRunning: {},
  Ticked: {}
})
const Timer = Html.component({
  name: "Timer",
  model: Schema.Struct({
    running: Schema.Boolean,
    lap: Schema.Number
  }),
  message: Msg
}).make({
  init: () => ({ running: false, lap: 1 }),
  update: {
    ToggledRunning: ($) =>
      $.evolve({ running: (r) => !r }),
    Ticked: ($) => $.evolve({ lap: (n) => n + 1 })
  },
  subscriptions: ({ model }) => [
    model.running &&
    Subscription.make("tick", model.lap, () =>
      Stream.fromEffect(
        Effect.as(Effect.sleep("1 second"), Msg.Ticked())
      ))
  ],
  view: (h, model) => h.p("Lap " + model.lap)
})

const s = Story.start(Timer, {})
const before = s.subscriptions.length
s.send(Msg.ToggledRunning()).send(Msg.Ticked())
console.log(before, s.subscriptions.join())
`,choices:[{text:`1 tick:1`,correct:!1,probe:"`init` gives `running: false`. What does `false && Subscription.make(...)` put in the list?"},{text:`0 tick:2`,correct:!0},{text:`0 tick:1,tick:2`,correct:!1,probe:"The list is recomputed from the current Model after each update. Which `lap` does the Model hold at the end?"},{text:`0 tick`,correct:!1,probe:"`model.lap` is passed as the deps argument. What is the key built from?"}],explanation:"`subscriptions` is a pure function of the current Model, and a falsy entry is skipped, so nothing is listed until `running` is true. The key is the name joined with the deps: `tick:1`, then `tick:2` after `Ticked` bumps `lap`. The runtime diffs by key, so the `tick:1` Stream is closed before `tick:2` starts.",check:{typecheck:!0,expectedOutput:`0 tick:2`},source:`packages/effect/src/ui/Subscription.ts:166`},{id:`ui-effects-q06`,subskill:`ui-effects`,concept:`command-result`,level:3,kind:`flaw`,diagnostic:!0,prompt:"`Duplicate` is shared by two components, so it declares its own `success` and `error`. Why does `$.run` reject it here?",code:`import { Schema } from "effect"
import { Command, UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"

class Duplicate extends Command.Service<Duplicate>()(
  "x/Duplicate",
  {
    args: { id: Schema.String },
    success: Schema.String,
    error: Schema.String
  }
) {}

const Msg = UiSchema.TaggedEnum({
  Clicked: {},
  SucceededDuplicate: { id: Schema.String }
})
export const Row = Html.component({
  name: "Row",
  model: Schema.Struct({ id: Schema.String }),
  message: Msg
}).make({
  init: () => ({ id: "a" }),
  update: {
    Clicked: ($) => $.run(Duplicate.make({ id: "a" })),
    SucceededDuplicate: ($, { id }) => $.evolve({ id })
  },
  view: (h, model) => h.p(model.id)
})
`,choices:[{text:"`Duplicate` has no Layer yet, and `$.run` needs the implementation to type-check the call",correct:!1,probe:`A missing Layer shows up in the component's requirements, at the mount. Is that where this error is reported?`},{text:"`$.run` must be chained after `$.evolve(...)`; it can never be called on `$` directly",correct:!1,probe:"`ClickedRoll: ($) => $.run(RollDie.make({ sides: 6 }))` is valid. So is the position of `$.run` what the compiler objects to here?"},{text:"Its result is a `string` plus a typed error, not one of `Row`'s messages; map it with `Command.match`",correct:!0}],explanation:"`$.run` only takes Commands whose result is one of this component's messages. A Command that returns its own value and keeps a typed error is `Unmatched`; each caller maps it: `Duplicate.make({ id }).pipe(Command.match({ onSuccess: (id) => Msg.SucceededDuplicate({ id }), onFailure: ... }))`. So an unhandled failure is a compile error, like an `E` you have not handled.",check:{typecheck:!1,expectTypeError:!0},source:`ai-docs/src/90_ui/01_basics/40_command-results.ts:23`},{id:`ui-effects-q07`,subskill:`ui-effects`,concept:`subscription`,level:3,kind:`connect`,prompt:'The note editor lists `Subscription.make("autosave", model.edits, () => sleep 2s then RequestedSave)` while the draft is unsaved. Every keystroke increments `edits`. What behaviour results?',choices:[{text:`A save two seconds after every single keystroke, since each key starts another timer`,correct:!1,probe:`The runtime diffs the list by key. What happens to the Stream whose key is no longer listed?`},{text:`One save two seconds after the last keystroke: a debounce`,correct:!0},{text:"One save two seconds after the first keystroke, because the name `autosave` is already running",correct:!1,probe:`Is the key just the name, or the name joined with the deps?`}],explanation:'`edits` is part of the key, so each keystroke replaces `autosave:n` with `autosave:n+1`: the old Stream is interrupted before the new one starts, restarting the timer. That makes the Subscription a debounce. Rule of thumb: a Subscription when you can say "while ...", a Command for a single event.',source:`ai-docs/src/90_ui/fixtures/notes/components/NoteEditor.ts:262`},{id:`ui-effects-q08`,subskill:`ui-effects`,concept:`command-lifetime`,level:3,kind:`apply`,prompt:"A search box issues `SearchNotes` on each keystroke, and only the latest result matters. Which `mode` should the Command declare?",choices:[{text:'`"switch"`',correct:!0},{text:'`"concurrent"`, and let the last message win',correct:!1,probe:`With all runs racing, which result arrives last: the one for the newest query, or the slowest?`},{text:'`"queue"`, so results arrive in order',correct:!1,probe:`If each request takes a second and the user types ten letters, when does the result for the tenth arrive?`}],explanation:'Within a group (instance, Command name, `group` key), `concurrent` runs everything at once, `switch` interrupts earlier runs before starting the new one, and `queue` starts it once earlier runs have ended. A cut run delivers nothing, so `switch` is "latest wins"; `queue` suits ordered writes such as renames.',source:`packages/effect/src/ui/Command.ts:196`},{id:`ui-effects-q09`,subskill:`ui-effects`,concept:`command-lifetime`,level:4,kind:`flaw`,diagnostic:!0,prompt:"Each list row issues `DeleteNote` with an optimistic patch that removes its note from the list at once. Users report that deletes sometimes never reach the server. Why?",choices:[{text:`An optimistic patch cancels the Command it belongs to as soon as the cache is patched`,correct:!1,probe:`The patch only edits cached query data. What else changes on screen the moment the note leaves that data?`},{text:"Commands issued from list rows always run in `queue` mode, so later deletes wait on earlier ones forever",correct:!1,probe:`Mode is declared on the Command definition. Does where a Command is issued change its mode?`},{text:`The row unmounts when the patch removes it, and that interrupts the Commands it issued`,correct:!0}],explanation:"Every run belongs to the instance that issued it: when that instance unmounts, its running Commands are interrupted and queued ones dropped. So issue a Command from an instance that outlives its effect, here the list on behalf of a row. Wrapping the body in `Effect.uninterruptible` only lets a started run finish; its result then reaches no `update`.",source:`ai-docs/src/90_ui/01_basics/40_command-results.ts:55`},{id:`ui-effects-q10`,subskill:`ui-effects`,concept:`mount`,level:4,kind:`apply`,prompt:"You must attach a CodeMirror-style editor to a `<div>`, forward its change events as messages, and destroy it when the element goes away. Which tool?",choices:[{text:"Create the editor inside `view`, since `view` is the function that builds the element",correct:!1,probe:"`view` is pure and re-runs on every render. How many editors would exist after ten renders?"},{text:"A `Command.make` issued from `init`, whose body looks the element up with `document.querySelector`",correct:!1,probe:`A Command has args and a result. How would its body get hold of this particular DOM element?`},{text:"`Mount.makeStream`, attached with `.onMount(...)`, with `Effect.acquireRelease` in its body",correct:!0},{text:"A `Subscription.make` keyed on the note id, whose Stream creates the editor and emits its changes",correct:!1,probe:`A Subscription is a Stream keyed by data. Which argument would give it the element node?`}],explanation:"A mount hands the real node to an Effect. Its body runs in the mount's Scope, which closes when the element is removed, so `acquireRelease` ties the widget's life to the element. `Mount.makeStream` reports as it goes; `Mount.map` turns each result into this component's message. Mounts never run on the server.",source:`ai-docs/src/90_ui/07_browser/10_mounts.ts:35`},{id:`ui-effects-q11`,subskill:`ui-effects`,concept:`mount`,level:2,kind:`vocab`,prompt:`Which sentence defines a mount?`,choices:[{text:"Work tied to one rendered element, attached with `.onMount` and scoped to that element's lifetime",correct:!0},{text:"The Layer that `BrowserHost.mount` returns for the root component, which keeps the whole tree mounted",correct:!1,probe:"That Layer mounts a whole tree. Which API would give an Effect access to one specific `<canvas>` inside it?"},{text:`A Subscription that starts when the component instance mounts and is interrupted when it unmounts`,correct:!1,probe:"A Subscription is keyed by Model data and listed in `subscriptions`. Does it ever receive a DOM node?"}],explanation:"A mount is the third effect channel, next to Commands and Subscriptions: an Effect (`Mount.make`) or Stream (`Mount.makeStream`) that receives an element and runs in a Scope closed when that element is removed. It is the escape hatch for measuring an element or attaching a third-party widget, and it keeps `view` pure.",source:`ai-docs/src/90_ui/07_browser/10_mounts.ts:23`},{id:`ui-effects-q12`,subskill:`ui-effects`,concept:`command-result`,level:4,kind:`apply`,prompt:"A rename is two Command runs with a user confirmation in between: `CountTitleClashes`, then (later) `SaveTitle`. You want one trace for the whole workflow. How?",choices:[{text:`Nothing is needed: a Command issued while handling another Command's result automatically joins that Command's trace`,correct:!1,probe:`Between the two runs the user is reading a dialog. Which fiber or span would still be open to act as the parent?`},{text:`Keep one long-running Command alive that awaits the user's confirmation, so a single span covers the whole workflow`,correct:!1,probe:"Where does the confirmation arrive: inside a Command body, or as a message to `update`?"},{text:"Take the span in `Command.map((count, span) => ...)`, keep it in the Model, then use `Command.withParentSpan(span)`",correct:!0}],explanation:"Each Command run gets its own span, and without `withParentSpan` a Command starts a trace of its own. The mapping in `Command.map`/`Command.match` receives the run's span context as its second argument; `Command.SpanContext` is the Schema that lets it live in a message and the Model. No span or fiber stays open during the wait, so the trace shows a gap between the runs.",source:`ai-docs/src/90_ui/01_basics/50_tracing-a-workflow.ts:75`},{id:`ui-effects-q13`,subskill:`ui-effects`,concept:`subscription`,level:5,kind:`predict`,edge:!0,prompt:"A Subscription's Stream is `Stream.fromEffect(...)`: it emits one message and ends. After that message the Model still lists the same key. What happens next?",choices:[{text:`The runtime restarts the Stream at once, because its key is still in the list`,correct:!1,probe:`The runtime diffs keys between renders. Did this key change, leave or arrive?`},{text:`Nothing: an ended Stream stays stopped until its key leaves the list and comes back`,correct:!0},{text:`The instance fails with a defect, because a Subscription's Stream must never complete`,correct:!1,probe:`The docs say a defect fails the instance. Is normal completion a defect?`}],explanation:"The runtime only reacts to key changes. A Stream that ends stays stopped until its key leaves and comes back; a defect fails the instance (`E` is `never`), and reconnect logic lives in the Stream itself. This is why the autosave example keys on `edits`: a new edit is a new key and therefore a new timer.",source:`packages/effect/src/ui/Subscription.ts:82`},{id:`ui-effects-q14`,subskill:`ui-effects`,concept:`command-data`,level:5,kind:`explain`,prompt:'Trace what happens from a click on "Save" to the text "Saved" on screen in an `effect/ui` component, naming each piece. Then say why this loop needs no mocks to unit-test `update`.',modelAnswer:"The view's handler for the click is a message, say `ClickedSave`. The runtime sends it to the pure `update`, which returns a step: a Model change (`status: \"saving\"`) plus an issued Command, `$.run(SaveNote.make({ note }))`. The runtime applies the Model, re-renders, and runs the Command's body, an Effect built by the Command's Layer over the `Notes` service. The body returns one of the component's messages, `SucceededSaveNote` or `FailedSaveNote`, which goes through `update` again and sets `status: \"saved\"`; the view renders it. In a test, a Story calls `update` directly: the issued Command is just data in `s.pending`, and the test supplies its result with `s.resolve(SaveNote, message)`, so no service is ever called.",rubric:["Handler returns a message; the runtime (not the view) delivers it to `update`","`update` returns the next Model plus a Command issued with `$.run`, without running anything","The runtime runs the Command and its result returns to `update` as a second message","A Story sees the Command as pending data and resolves it by hand, so `update` is tested without services"],explanation:"The loop is message, `update`, Command, message. Effects are values the runtime interprets, the same separation as `Effect` itself: describe first, run at the edge.",source:`packages/effect/src/ui/Command.ts:5`},{id:`ui-composition-q01`,subskill:`ui-composition`,concept:`children`,level:1,kind:`vocab`,diagnostic:!0,prompt:`How does a child component tell its parent that something happened?`,choices:[{text:"It sends one of the parent's messages directly to the parent's `update`",correct:!1,probe:`The child can be used by many parents. How could it know each parent's message type?`},{text:"It emits an event with `$.emit`, and the parent maps it in `onEmit`",correct:!0},{text:`It writes to a field of the parent's Model that was passed down in props`,correct:!1,probe:`Props are read-only Schema values. Which function is the only one allowed to produce a parent's next Model?`},{text:"It calls a callback function such as `onSaved` that the parent passed as a prop",correct:!1,probe:`Props are Schema data that can be serialised and logged. Can a function be that?`}],explanation:"Props go down, **events** go up. The child emits a fact from its own `events` Schema; the parent's `onEmit` has one handler per event tag and returns one of the parent's messages (or `undefined` to ignore). So a parent never sees a child's messages, only its events.",source:`ai-docs/src/90_ui/02_composition/10_children.ts:54`},{id:`ui-composition-q02`,subskill:`ui-composition`,concept:`children`,level:1,kind:`predict`,prompt:"An `HtmlPlay` mounts the real tree on a test host. What does this print?",code:`import { Effect, Schema } from "effect"
import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { HtmlPlay } from "effect/ui/html/testing"
import { TestHost } from "effect/ui/testing"

const Events = UiSchema.TaggedEnum({
  Deleted: { id: Schema.String }
})
const RowMsg = UiSchema.TaggedEnum({ Clicked: {} })
const Row = Html.component({
  name: "Row",
  props: Schema.Struct({ id: Schema.String }),
  model: Schema.Null,
  message: RowMsg,
  events: Events
}).make({
  init: () => null,
  update: ($) => $.emit(Events.Deleted({ id: $.props.id })),
  view: (h) => h.button.on("click", RowMsg.Clicked())
    .children("Delete " + h.props.id)
})
const Msg = UiSchema.TaggedEnum({
  DeletedRow: { id: Schema.String }
})
const List = Html.component({
  name: "List",
  model: Schema.Struct({
    ids: Schema.Array(Schema.String)
  }),
  message: Msg
}).make({
  init: () => ({ ids: ["a", "b"] }),
  update: ($, { id }) => $.evolve({
    ids: (ids) => ids.filter((x) => x !== id)
  }),
  view: (h, model) => h.ul(model.ids.map((id) =>
    Row(h, { key: id, props: { id }, onEmit: {
      Deleted: (e) => Msg.DeletedRow({ id: e.id })
    } })))
})

Effect.gen(function*() {
  const play = yield* HtmlPlay.make(List, {})
  yield* play.click("Delete a")
  console.log(play.root.text())
}).pipe(
  Effect.provide(TestHost.layer()),
  Effect.scoped,
  Effect.runPromise
)
`,choices:[{text:`Delete b`,correct:!0},{text:`Delete aDelete b`,correct:!1,probe:"The click reaches `Row`'s `update`, which emits `Deleted`. Which option on the `Row(h, {...})` call receives that event?"},{text:`Delete a`,correct:!1,probe:"`ids.filter((x) => x !== id)` runs with the emitted id. Which element does that predicate drop?"}],explanation:"The click is `Row`'s message; its `update` emits the event `Deleted({ id: \"a\" })`. The parent's `onEmit` maps that event to its own message `DeletedRow`, and the parent's `update` filters the list. The child never touches the parent's Model: it reports, the parent decides.",check:{typecheck:!0,expectedOutput:`Delete b`},source:`ai-docs/src/90_ui/02_composition/10_children.ts:54`},{id:`ui-composition-q03`,subskill:`ui-composition`,concept:`children`,level:2,kind:`flaw`,prompt:'A parent shows several `NoteEditor` children. A "Discard all drafts" button should make every editor drop its draft. A teammate wants the parent to send each child a `ClickedDiscard` message. What is wrong, and what works?',choices:[{text:"Nothing is wrong: use `$.send(NoteEditor, message)` once per child key",correct:!1,probe:"`$.send` targets a provider of shared state above the sender. Is a child above its parent?"},{text:"Children would ignore it: a parent's messages reach a child only if the child lists them in `receives`",correct:!1,probe:"`receives` belongs to `shares`, for descendants sending up to a provider. Which direction is this request going?"},{text:`A parent cannot message a child: change the children's keys to remount them, or lift the draft into props`,correct:!0}],explanation:"A parent can only pass props. To start children over, make something part of their key (for example a `generation` counter in the parent's Model): a child whose key changes unmounts, and a fresh one mounts with `init` from its props. State a parent must control goes down through props instead of living in the child.",source:`ai-docs/src/90_ui/02_composition/10_children.ts:34`},{id:`ui-composition-q04`,subskill:`ui-composition`,concept:`provide`,level:2,kind:`apply`,prompt:"`NoteEditor` issues a `SaveNote` Command. Where should `SaveNote.layer` be provided?",choices:[{text:"In `main.ts`, next to `FetchHttpClient.layer`, so all wiring is in one place",correct:!1,probe:`The server entry and each whole-app test are entries too. How many files would need editing when a component gains a Command?`},{text:"In `NoteEditor`'s own file: `NoteEditorNoDeps.pipe(Component.provide(...))`",correct:!0},{text:`In the parent page, because parents own their children's dependencies`,correct:!1,probe:"If a second page renders `NoteEditor`, what does it now have to know about `SaveNote` and `Notes`?"}],explanation:"A component provides the domain Layers it needs in its own file with `Component.provide`: its Commands, its queries and the services they capture. Whoever renders the plain-named component needs to know nothing about what it runs. Only platform Layers (HTTP client, Router, logging) are left for the entry module.",source:`ai-docs/src/90_ui/02_composition/70_project-structure.ts:97`},{id:`ui-composition-q05`,subskill:`ui-composition`,concept:`provide`,level:2,kind:`predict`,diagnostic:!0,prompt:"`Pinger` issues the `Ping` Command, and no Layer for `Ping` is provided anywhere. What happens?",code:`import { Effect, Layer, Schema } from "effect"
import { Command, UiSchema } from "effect/ui"
import { BrowserHost, Html } from "effect/ui/html"

const Msg = UiSchema.TaggedEnum({ Clicked: {}, Done: {} })
class Ping extends Command.Service<Ping>()("x/Ping", {
  success: Msg
}) {}

export const Pinger = Html.component({
  name: "Pinger",
  model: Schema.Null,
  message: Msg
}).make({
  init: () => null,
  update: {
    Clicked: ($) => $.run(Ping.make()),
    Done: ($) => $.model
  },
  view: (h) =>
    h.button.on("click", Msg.Clicked()).children("Ping")
})

BrowserHost.mount(Pinger, {}, document.body).pipe(
  Layer.launch,
  Effect.runFork
)
`,choices:[{text:"It does not compile: `Ping` is still required, and `Effect.runFork` needs `R = never`",correct:!0},{text:'It compiles; clicking the button dies at runtime with a "service not found" defect for `Ping`',correct:!1,probe:`The Command is a service the component uses. In core Effect, where does a used service show up before anything runs?`},{text:"It compiles; `mount` supplies a no-op implementation for any Command without a Layer",correct:!1,probe:"A silent no-op would hide a missing save. What does the mount Layer's `R` contain instead?"}],explanation:"Issuing a Command puts its service in the component's requirements. `mount` turns those into the Layer's `R`, `Layer.launch` gives `Effect<never, never, Ping>`, and `runFork` only accepts `R = never`. Same rule as any Effect program: provide it first, e.g. `Pinger.pipe(Component.provide(Ping.toLayer(...)))`.",check:{typecheck:!1,expectTypeError:!0},source:`ai-docs/src/90_ui/01_basics/10_entry-module.ts:25`},{id:`ui-composition-q06`,subskill:`ui-composition`,concept:`provide`,level:3,kind:`predict`,prompt:"`Hello` provides one fake `Greet` Layer itself, and the test provides another one outside. What does this print?",code:`import { Effect, Layer, Schema } from "effect"
import { Command, Component, UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { HtmlPlay } from "effect/ui/html/testing"
import { TestHost } from "effect/ui/testing"

const Msg = UiSchema.TaggedEnum({
  Clicked: {},
  CompletedGreet: { text: Schema.String }
})
class Greet extends Command.Service<Greet>()("x/Greet", {
  success: Msg
}) {}
const fake = (text: string) => Greet.toLayer(() =>
  Effect.succeed(Msg.CompletedGreet({ text })))

const HelloNoDeps = Html.component({
  name: "Hello",
  model: Schema.Struct({ text: Schema.String }),
  message: Msg
}).make({
  init: () => ({ text: "Greet" }),
  update: {
    Clicked: ($) => $.run(Greet.make()),
    CompletedGreet: ($, { text }) => $.evolve({ text })
  },
  view: (h, model) =>
    h.button.on("click", Msg.Clicked()).children(model.text)
})
const Hello = HelloNoDeps.pipe(
  Component.provide(fake("inner"))
)

Effect.gen(function*() {
  const play = yield* HtmlPlay.make(Hello, {})
  yield* play.click("Greet")
  console.log(play.root.text())
}).pipe(
  Effect.provide(
    fake("outer").pipe(Layer.provideMerge(TestHost.layer()))
  ),
  Effect.scoped,
  Effect.runPromise
)
`,choices:[{text:`outer`,correct:!1,probe:"With `Effect.provide(a)` applied inside `Effect.provide(b)`, which Layer does the innermost effect see for the same service?"},{text:`Greet`,correct:!1,probe:`A Play runs real Commands over the Layers it finds. Did the click's Command have an implementation to run?`},{text:`inner`,correct:!0}],explanation:"`Component.provide` is `Effect.provide` for a subtree, and an inner provide wins over an outer one. That is why a test that wants its own fakes starts from `HelloNoDeps` and provides them itself, instead of trying to override the plain `Hello` from outside.",check:{typecheck:!0,expectedOutput:`inner`},source:`ai-docs/src/90_ui/10_testing/60_play.ts:25`},{id:`ui-composition-q07`,subskill:`ui-composition`,concept:`slots-features`,level:3,kind:`connect`,prompt:`When should a reusable component expose **slots**, and when should it be **headless**?`,choices:[{text:`Slots when the passed content is static text; headless when the content contains other components`,correct:!1,probe:"The guide's slot example puts a `NoteLinkPicker` component in the `body` slot. Does that fit this rule?"},{text:`Slots when the child owns the frame and the parent fills holes; headless when the parent draws all markup`,correct:!0},{text:`Slots for app code and headless for library code; a reusable component usually offers both at once`,correct:!1,probe:`The guide states a component cannot have both. What single question about the markup separates the two?`}],explanation:"The question is who owns the markup. A collapsible, card or dialog shell owns its frame: slots. A listbox or menu brings keyboard handling, ARIA and state while the consumer draws every element: headless, finished with `parts` instead of `view`. A component can't have both.",source:`ai-docs/src/90_ui/02_composition/40_slots.ts:16`},{id:`ui-composition-q08`,subskill:`ui-composition`,concept:`children`,level:3,kind:`predict`,prompt:"`Tally` is keyed by the parent's `generation`. What are the two lines printed?",code:`import { Effect, Schema } from "effect"
import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { HtmlPlay } from "effect/ui/html/testing"
import { TestHost } from "effect/ui/testing"

const TallyMsg = UiSchema.TaggedEnum({ ClickedAdd: {} })
const Tally = Html.component({
  name: "Tally",
  model: Schema.Struct({ n: Schema.Number }),
  message: TallyMsg
}).make({
  init: () => ({ n: 0 }),
  update: ($) => $.evolve({ n: (n) => n + 1 }),
  view: (h, model) => h.button
    .on("click", TallyMsg.ClickedAdd())
    .children("n=" + model.n)
})
const BoardMsg = UiSchema.TaggedEnum({ ClickedNew: {} })
const Board = Html.component({
  name: "Board",
  model: Schema.Struct({ generation: Schema.Number }),
  message: BoardMsg
}).make({
  init: () => ({ generation: 0 }),
  update: ($) => $.evolve({ generation: (g) => g + 1 }),
  view: (h, model) => h.div(
    Tally(h, { key: "t" + model.generation }),
    h.button.on("click", BoardMsg.ClickedNew())
      .children(" New")
  )
})

Effect.gen(function*() {
  const play = yield* HtmlPlay.make(Board, {})
  yield* play.click("n=0")
  yield* play.click("n=1")
  console.log(play.root.text())
  yield* play.click("New")
  console.log(play.root.text())
}).pipe(
  Effect.provide(TestHost.layer()),
  Effect.scoped,
  Effect.runPromise
)
`,choices:[{text:"`n=2 New` then `n=0 New`",correct:!0},{text:"`n=2 New` then `n=2 New`",correct:!1,probe:"After the click the child's path is `Tally[t1]`. Was there an instance at that path before?"},{text:"`n=0 New` then `n=0 New`",correct:!1,probe:"The first two clicks hit the same `Tally[t0]` instance. Where does that instance keep `n` between clicks?"}],explanation:"An instance is identified by its path `Name[key]`. Bumping `generation` changes the key from `t0` to `t1`: the old instance unmounts and a fresh one mounts with `init`. This is the supported way for a parent to restart a child, since it cannot send the child a message.",check:{typecheck:!0,expectedOutput:`n=2 New
n=0 New`},source:`ai-docs/src/90_ui/02_composition/10_children.ts:35`},{id:`ui-composition-q09`,subskill:`ui-composition`,concept:`bound`,level:3,kind:`predict`,prompt:"A bound child (`Component.child`) is currently not placed by the view. Which of its things survive?",choices:[{text:`Nothing: leaving a bound child out of the view unmounts it, exactly like any other child`,correct:!1,probe:`Then what would be the difference between binding a child and declaring it in the view?`},{text:`Everything, including its DOM nodes, focus, scroll position and uncontrolled input text`,correct:!1,probe:`Its nodes are removed from the document while it is unplaced. Where could a scroll position live without a node?`},{text:`Its Model, query results, Subscriptions and running Commands, but not its nodes or focus`,correct:!0}],explanation:`An unplaced bound child keeps running: Model, query results, Subscriptions and Commands in flight all survive, so a draft held in the Model is still there and an autosave can complete. Its view stops running and its nodes are removed, so focus, the caret, scroll position and uncontrolled input text are lost.`,source:`ai-docs/src/90_ui/02_composition/50_bound-children.ts:105`},{id:`ui-composition-q10`,subskill:`ui-composition`,concept:`bound`,level:4,kind:`flaw`,diagnostic:!0,prompt:"A tabbed editor renders only the active tab: `NoteEditor(h, { key: model.active, props })`. Users lose unsaved drafts and in-flight autosaves when they switch tabs. What is the cause and the idiomatic fix?",choices:[{text:`The key changes with the tab; use one constant key so that all tabs share a single editor instance`,correct:!1,probe:`With one shared instance, whose draft would the Model hold after switching from note A to note B?`},{text:"A child the view leaves out unmounts; bind the editors with `Component.childMany` and place the active one",correct:!0},{text:`Commands must not be issued by children; move the autosave Command and its Subscription into the parent`,correct:!1,probe:`Would moving one Command also keep each tab's unsaved draft text alive?`}],explanation:"An ordinary child unmounts when the view leaves it out: its Model is discarded and its Commands are interrupted. Binding separates the child's lifetime from where it is shown: a bound child starts with its parent and lives while its entry resolves to the same component and key. A key that leaves `keys` ends its child, so closing a tab still cleans up.",source:`ai-docs/src/90_ui/02_composition/50_bound-children.ts:17`},{id:`ui-composition-q11`,subskill:`ui-composition`,concept:`slots-features`,level:4,kind:`apply`,prompt:`A sidebar shows an activity panel. The app wants a live implementation, stories want a cheap static one, and the sidebar must not import either. Which tool?`,choices:[{text:"A slot named `activity` that every parent of the sidebar fills with the implementation it wants",correct:!1,probe:`Who would then choose the implementation: a Layer, or each parent that renders the sidebar?`},{text:"`Component.lazy`, loading whichever of the two implementations is needed from its own chunk",correct:!1,probe:"`Component.lazy` splits one known component into its own chunk. Does it let a story swap in a different component?"},{text:"A boolean prop `preview` on the sidebar that switches between the two implementations",correct:!1,probe:`To switch between them, which modules must the sidebar import?`},{text:"A `Feature.Service` contract the sidebar renders; a Layer picks the implementation",correct:!0}],explanation:"Use a feature when the parent shouldn't pick the implementation. The contract carries the props (and events) Schemas; the parent calls `NoteActivity.render(h, { key, props, fallback })` and requires only `NoteActivity`. `NoteActivity.toLayer(ActivityLog)` is the app's choice and only compiles if the component fits the contract; a story provides another one.",source:`ai-docs/src/90_ui/02_composition/30_feature-services.ts:17`},{id:`ui-composition-q12`,subskill:`ui-composition`,concept:`structure`,level:2,kind:`apply`,prompt:`Two components need the same write, "save a note". Following the guide's project structure, where does the Command code go?`,choices:[{text:"In a shared `commands/SaveNote.ts` that both components import",correct:!1,probe:"The guide says there is no `commands/` folder. What do the two components share instead?"},{text:"In `domain/Note.ts`, next to the Schema, because domain code may be imported from anywhere",correct:!1,probe:"`domain/` imports only `domain/` and packages. Could a Command that captures the `Notes` service live there?"},{text:"Each component keeps its own Command in its own file, and both share the service method `Notes.save`",correct:!0}],explanation:`Commands live in the file of the component that runs them, because a Command's result is usually that component's messages. When two components need the same write they share the service method and each keeps its own Command. Queries, by contrast, get their own files because components and pages both read them.`,source:`ai-docs/src/90_ui/02_composition/70_project-structure.ts:92`},{id:`ui-composition-q13`,subskill:`ui-composition`,concept:`provide`,level:5,kind:`predict`,edge:!0,prompt:"`Shell` does `Component.provide(Session.layer)`. Its child `AccountMenu` does `Component.provide(SignOut.layer.pipe(Layer.provide(Session.layer)))`. `Session.layer` builds a `Ref`. How many sessions exist when `AccountMenu` renders under `Shell`?",choices:[{text:"Two: every `Component.provide` call builds each Layer it names, so the menu gets a private session",correct:!1,probe:`Core Effect memoises a Layer by reference when it appears twice in one build. What would make the UI runtime different?`},{text:"One: the same Layer value is memoised, so the inner provide reuses `Shell`'s instance",correct:!0},{text:`One, but only because an outer provide always overrides whatever an inner provide names`,correct:!1,probe:`Earlier you saw which of two provides wins for a subtree. Was it the outer one?`}],explanation:"A Layer value is memoised per Env, so naming `Session.layer` again under `Shell` reuses that instance instead of building a second session; rendered somewhere without it, `AccountMenu` builds its own. To get one instance per component instance on purpose, use `Component.provide(layer, { local: true })`.",source:`ai-docs/src/90_ui/02_composition/20_providing-layers.ts:46`},{id:`ui-composition-q14`,subskill:`ui-composition`,concept:`structure`,level:5,kind:`explain`,prompt:'Explain the rule "components provide domain Layers, entry modules provide platform Layers" and the one-way import direction of an `effect/ui` app. Why does this make server rendering and whole-app tests cheap?',modelAnswer:"Each component closes its own requirements with `Component.provide` in its own file: its Commands, its queries and the services they capture. The plain-named export is therefore usable by any parent or entry without knowing what it runs, and the `NoDeps` export stays open for tests. What remains in the root's requirements is platform only: the HTTP client, the Router, logging. Each entry module (browser, server, whole-app test) provides just those, so swapping the platform, such as a fake HTTP client or a memory router, re-uses the app's real domain wiring unchanged. Imports point one way: domain, services, queries, components, pages, then App and entries; slices never import each other and meet only in top-level components and pages.",rubric:["Domain Layers (Commands, queries, their services) are provided by the component that uses them via `Component.provide`",`Entry modules provide only platform Layers such as the HTTP client and Router`,`Server and test entries swap platform Layers and keep the domain wiring`,`States the import direction (domain, services, queries, components, pages, App) or that slices do not import each other`],explanation:"The `R` channel makes the split checkable: whatever a component does not provide flows up to the entry module's Layer, and the program does not compile until it is closed.",source:`ai-docs/src/90_ui/02_composition/70_project-structure.ts:69`},{id:`ui-data-state-q01`,subskill:`ui-data-state`,concept:`queries`,level:1,kind:`vocab`,diagnostic:!0,prompt:`A component shows a note fetched from the server. Where does the fetched note live?`,choices:[{text:"In the Model, set by a `SucceededLoadNote` message from a Command issued in `init`",correct:!1,probe:`If two components show the same note this way, how many copies exist, and who updates the second after a save?`},{text:"In the query results, read through `h.queries` and `$.queries`",correct:!0},{text:`In a module-level variable that the view reads directly`,correct:!1,probe:"`view` is a pure function of its inputs. How would the runtime know to re-render when that variable changes?"},{text:`In props, because the parent always fetches for its children`,correct:!1,probe:`Then where does the parent keep it? Does this answer the question or move it up one level?`}],explanation:"A component lists the queries it shows in `queries`, and the runtime fetches and caches them. Only what the user did lives in the Model; every fetched value lives in the query results, so there is no copy to keep in sync. This is the server-state / client-state split you know from TanStack Query.",source:`ai-docs/src/90_ui/04_data/10_component-queries.ts:33`},{id:`ui-data-state-q02`,subskill:`ui-data-state`,concept:`queries`,level:1,kind:`predict`,prompt:"A Story never fetches: the test writes each query result with `loaded`. What does this print?",code:`import { Schema } from "effect"
import { AsyncResult } from "effect/reactivity"
import { Query, UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Story } from "effect/ui/testing"

class GetUser extends Query.Service<GetUser>()(
  "x/GetUser",
  {
    args: { id: Schema.String },
    success: Schema.Struct({ name: Schema.String }),
    staleTime: "30 seconds"
  }
) {}
const Msg = UiSchema.TaggedEnum({ ClickedGreet: {} })
const Card = Html.component({
  name: "Card",
  props: Schema.Struct({ id: Schema.String }),
  model: Schema.Struct({ greeting: Schema.String }),
  message: Msg,
  queries: {
    user: {
      query: GetUser,
      args: ({ props }) => ({ id: props.id })
    }
  }
}).make({
  init: () => ({ greeting: "?" }),
  update: ($) => {
    const user = $.queries.user
    return AsyncResult.isSuccess(user)
      ? { greeting: "Hi " + user.value.name }
      : $.model
  },
  view: (h, model) => h.p(model.greeting)
})

const s = Story.start(Card, { id: "1" })
const before = s.queries.user._tag
s.loaded("user", { name: "Ada" }).send(Msg.ClickedGreet())
console.log(before, s.model.greeting)
`,choices:[{text:`Initial Hi Ada`,correct:!0},{text:`Success Hi Ada`,correct:!1,probe:"`before` is read right after `Story.start`. Has any step written a result for `user` at that point?"},{text:`Initial ?`,correct:!1,probe:'`s.loaded("user", ...)` runs before the message is sent. What does `AsyncResult.isSuccess` see inside `update`?'}],explanation:"A query entry is an `AsyncResult`: it starts as `Initial` and becomes `Success` (or `Failure`) when a result arrives. `update` reads the current result through `$.queries.user`; it does not copy the user into the Model, only the greeting the user action produced. In a Story no Layer runs, so the test supplies the result.",check:{typecheck:!0,expectedOutput:`Initial Hi Ada`},source:`ai-docs/src/90_ui/10_testing/40_scene-parent.ts:21`},{id:`ui-data-state-q03`,subskill:`ui-data-state`,concept:`cache`,level:2,kind:`apply`,prompt:"After the `SaveNote` Command succeeds, every list and detail view of notes should show fresh data. What is the idiomatic way?",choices:[{text:"In the `SucceededSaveNote` handler, issue a `RefetchNotes` Command for each query on screen",correct:!1,probe:`How would this component know which queries other components on the page are showing?`},{text:"Keep the notes in the root's Model and patch them in the root's `update`",correct:!1,probe:`Fetched data in a Model is a copy. What keeps that copy equal to the server after someone else edits a note?`},{text:"Give the queries `tags: [NotesTag]` and the Command `invalidates: () => [NotesTag]`",correct:!0}],explanation:"A `Command.Service` declares what it does to the query cache. `invalidates` returns the tags of the queries a run makes stale, and every query carrying such a tag refetches. The component that saves does not need to know who is showing notes. Omitting `invalidates` means the run invalidates nothing.",source:`ai-docs/src/90_ui/fixtures/domain/Note.ts:38`},{id:`ui-data-state-q04`,subskill:`ui-data-state`,concept:`ownership`,level:2,kind:`flaw`,diagnostic:!0,prompt:"`PinToggle` gets `pinned` as a prop. Its `init` copies it into the Model, and each click flips the Model's copy and emits `Toggled`. The list that renders it may refuse a pin (limit of ten). What is the flaw?",choices:[{text:"`init` may not read props; the copy has to be made later, in `update` or in `onPropsChange`",correct:!1,probe:"The guide's own examples write `init: ($) => ({ title: $.props.note.title })`. So is reading props in `init` the problem here?"},{text:`Two sources for one value: when the list refuses, the toggle's copy disagrees with it`,correct:!0},{text:`A component cannot have both a Model and events; it must pick one way to hold the value`,correct:!1,probe:"`NoteEditor` has a Model and emits `Saved`. What is special about the value `pinned` here?"}],explanation:"The caller sets the value and can refuse a change, so `pinned` is a **controlled prop**. The toggle keeps no copy (`model: Schema.Null`), renders `h.props.pinned`, and emits `RequestedPin({ pinned: !$.props.pinned })`. A copy set in `init` and then by the toggle's own clicks compiles fine but leaves two sources that drift apart.",source:`ai-docs/src/90_ui/05_state/10_who-owns-the-state.ts:42`},{id:`ui-data-state-q05`,subskill:`ui-data-state`,concept:`validation`,level:2,kind:`predict`,prompt:'The form uses `mode: "onBlur"`. What does this print?',code:`import { Validation } from "effect/ui"

const Form = Validation.make({
  title: {
    required: "Give the page a title",
    rules: [Validation.Rule.maxLength(5)]
  }
}, { mode: "onBlur" })

const typed = Form.change(
  Form.init({ title: "" }),
  "title",
  "much too long"
)
const left = Form.blur(typed, "title")

console.log(
  Form.validate(typed).fields.title._tag,
  Form.validate(left).fields.title._tag
)
`,choices:[{text:`Invalid Invalid`,correct:!1,probe:`The rule is broken as soon as the text is typed. What does the mode say about when a field's result is shown?`},{text:`NotValidated Invalid`,correct:!0},{text:`NotValidated NotValidated`,correct:!1,probe:"`blur` recorded that the user left the field. In `onBlur` mode, what does that unlock?"},{text:`Valid Invalid`,correct:!1,probe:`Before the blur, has the field been judged at all? Which tag says "not shown yet"?`}],explanation:"`change` and `blur` are pure functions on the form's `State`; `validate` derives each field's result from that State. In `onBlur` mode a field shows its result once the user leaves it, so the typed-but-focused field is still `NotValidated`. Every field shows after a tried submit, whatever the mode.",check:{typecheck:!0,expectedOutput:`NotValidated Invalid`},source:`ai-docs/src/90_ui/06_forms/10_validation.ts:13`},{id:`ui-data-state-q06`,subskill:`ui-data-state`,concept:`queries`,level:3,kind:`flaw`,prompt:"A search box has a debounced `results` query keyed on `model.q`. On Enter, `update` links the first result: `const r = $.queries.results; if (AsyncResult.isSuccess(r)) link(r.value.notes[0])`. Users sometimes link a note that does not match what they typed. Why?",choices:[{text:"`$.queries` is only readable in `view`, so `update` saw a stale snapshot from the last render",correct:!1,probe:"The guide's `SubmittedSearch` handler reads `$.queries.results`. What extra condition does it check?"},{text:"Debounced queries may resolve out of order, so `notes[0]` can come from any earlier request",correct:!1,probe:`The debounce delays the request. During that delay, which result is the entry still holding?`},{text:"The previous `Success` is kept with `waiting: true` while new args load; check `!r.waiting`",correct:!0}],explanation:"While new args load (and during the debounce) the last `Success` is kept with `waiting: true`, so a list dims instead of flashing empty. That means a `Success` may belong to older args. Logic that must act on results for what is typed *now* checks `AsyncResult.isSuccess(r) && !r.waiting`. Set `dropPrevious: true` on the entry when old results would mislead.",source:`ai-docs/src/90_ui/04_data/10_component-queries.ts:69`},{id:`ui-data-state-q07`,subskill:`ui-data-state`,concept:`validation`,level:3,kind:`flaw`,prompt:"A teammate's form Model is `{ values, errors: Record<string, string> }`, and `update` recomputes `errors` on every `ChangedField`. Why does the guide reject this shape?",choices:[{text:"Errors must be stored per field in a `Schema.Option`, so that an absent error is `None` rather than a missing key",correct:!1,probe:"Would a different container change the fact that `errors` can be computed from `values`?"},{text:"Errors are derived: the Model holds only the form `State`, and the pure `validate` computes them",correct:!0},{text:`Validation is asynchronous, so errors can only arrive later, as messages from a Command`,correct:!1,probe:`The rules here are predicates on strings. Does evaluating a predicate need the runtime?`}],explanation:"The Model holds the form's `State`: the values as typed, which fields were edited or left, and whether a submit was tried. Never an error. `validate` is pure, so `update` calls it to gate the submit and `view` calls it to draw the errors, and the two can never disagree. Storing a derivation invites exactly the drift the one-owner rule prevents.",source:`ai-docs/src/90_ui/06_forms/10_validation.ts:51`},{id:`ui-data-state-q08`,subskill:`ui-data-state`,concept:`shared`,level:3,kind:`predict`,diagnostic:!0,prompt:"`Badge` reads shared state from `ThemeProvider`, but it is mounted as the root with no provider above it. What happens?",code:`import { Effect, Layer, Schema } from "effect"
import { UiSchema } from "effect/ui"
import { BrowserHost, Html } from "effect/ui/html"

const ThemeMsg = UiSchema.TaggedEnum({ Toggled: {} })
const ThemeProvider = Html.component({
  name: "ThemeProvider",
  model: Schema.Struct({ dark: Schema.Boolean }),
  message: ThemeMsg,
  shares: {
    value: ({ model }) => ({ dark: model.dark }),
    receives: ["Toggled"]
  }
}).make({
  init: () => ({ dark: false }),
  update: ($) => ({ dark: !$.model.dark })
})

const Badge = Html.component({
  name: "Badge",
  model: Schema.Null,
  message: Schema.Never,
  reads: { theme: ThemeProvider }
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) =>
    h.span(h.reads.theme.dark ? "dark" : "light")
})

BrowserHost.mount(Badge, {}, document.body).pipe(
  Layer.launch,
  Effect.runFork
)
`,choices:[{text:'It does not compile: `Component.Shared<"ThemeProvider">` stays in the requirements',correct:!0},{text:"It compiles and renders `light`, because a missing provider falls back to the provider's `init` value",correct:!1,probe:"No `ThemeProvider` instance exists in this tree. Whose `init` would have run?"},{text:"It compiles, and `h.reads.theme` is `undefined` at runtime, so the view throws on `.dark`",correct:!1,probe:"The view reads `.dark` with no optional chaining and compiles in the provider case. What type does `h.reads.theme` have?"}],explanation:"Reading or sending puts `Component.Shared<\"ThemeProvider\">` in the reader's requirements. The reader compiles anywhere, and a tree with no provider above it fails to type-check where its mount is run. Rendering readers inside the provider's `view` closure removes the requirement. The name is the type-level key, so give providers distinct names.",check:{typecheck:!1,expectTypeError:!0},source:`ai-docs/src/90_ui/05_state/40_shared-state.ts:52`},{id:`ui-data-state-q09`,subskill:`ui-data-state`,concept:`cache`,level:3,kind:`flaw`,prompt:`This query definition is rejected by the compiler. What is missing?`,code:`import { Schema } from "effect"
import { Query } from "effect/ui"

export class GetUser extends Query.Service<GetUser>()(
  "users/GetUser",
  {
    args: { id: Schema.String },
    success: Schema.Struct({ name: Schema.String })
  }
) {}
`,choices:[{text:"An `error` Schema: every query must declare how it fails",correct:!1,probe:"`error` is optional and defaults to a query that cannot fail in a typed way. Which cache question does every cached read have to answer?"},{text:"A `toLayer` call: the class body must contain the implementation",correct:!1,probe:"A Command class with an empty body compiled earlier, and tests fake it with `toLayer` later. Is the body part of the definition?"},{text:"A `staleTime`: a cached read must say how long an entry counts as fresh",correct:!0}],explanation:"`staleTime` is required on a `Query.Service`: caching without a freshness rule is a hidden decision, so the type makes you write it. A `Query.StreamService` is the exception: it is declared without `staleTime`, because an entry is fresh while its stream is open.",check:{typecheck:!1,expectTypeError:!0},source:`ai-docs/src/90_ui/fixtures/notes/queries/GetNote.ts:16`},{id:`ui-data-state-q10`,subskill:`ui-data-state`,concept:`shared`,level:4,kind:`apply`,prompt:'A `Tooltip` deep in the tree must tell the `TooltipProvider` above it "I was focused", and must render whether it is the open one. Which channels?',choices:[{text:"Emit a `Focused` event and let every ancestor forward it with `onEmit` until it reaches the provider",correct:!1,probe:`Events go to the direct parent only. How many components between the two would need a handler?`},{text:"`$.send(TooltipProvider, message)` for the request and `h.reads.tooltips` for the value",correct:!0},{text:"A `Subscription` on the provider's Model for the value, and a `Command.Service` for the request",correct:!1,probe:`Both components are pure and in the same tree. Does this need an effect at all?`}],explanation:"Provider to descendants: a current value travels through `shares`/`reads`. Descendant to provider: a request travels through `receives` and `$.send(Provider, message)`. The provider's state is its ordinary Model, so every change is logged and replayable. `$.reads` is the value as this `update` runs: after a send it still holds the old value until the provider's `update` has run.",source:`ai-docs/src/90_ui/05_state/10_who-owns-the-state.ts:23`},{id:`ui-data-state-q11`,subskill:`ui-data-state`,concept:`cache`,level:4,kind:`connect`,prompt:"A folder's notes are pushed by the server. The guide models this as a `Query.StreamService` with **one entry holding all rows of a folder**. Why not one entry per row?",choices:[{text:`One pushed change reaches every view of the folder, and all watchers share one open stream`,correct:!0},{text:`A stream query may only have a single cache entry in total, so per-row entries are not expressible`,correct:!1,probe:"Entries are per args, here `{ folderId }`. How many folders could be open at once?"},{text:"Rows cannot be patched optimistically unless the entry's value is a `ReadonlyMap` keyed by id",correct:!1,probe:`Optimistic patches apply to an entry's value whatever its shape. What does a per-folder entry give several views of the same folder?`}],explanation:'Every watcher of one folder shares one entry and one open stream, and each element (the whole folded map) replaces the entry\'s value. The views filter and sort that value themselves instead of copying it into a Model. Writes pair with it: a `Command.Service` with `optimistic: () => [LiveNotes.patch(...)]` and `mode: "queue"` shows the change at once and keeps renames of one row in order.',source:`ai-docs/src/90_ui/04_data/20_stream-queries.ts:29`},{id:`ui-data-state-q12`,subskill:`ui-data-state`,concept:`ownership`,level:5,kind:`predict`,edge:!0,prompt:"`WordGoal` has `init: ($) => ({ goal: $.props.initialGoal })`. The parent later re-renders it with `initialGoal: 800` instead of `500`, same key. What does the input show?",choices:[{text:"800: the props changed, so the runtime runs `init` again to rebuild the Model",correct:!1,probe:"`init` produces the first Model of an instance. Is this a new instance or the same path and key?"},{text:"800: the view reads `h.props.initialGoal` on every render, so it always shows the newest prop",correct:!1,probe:"The view shows `model.goal`. Which function is the only one that changes the Model after `init`?"},{text:`Still the Model's goal (500, or what the user typed): the prop was only a seed`,correct:!0}],explanation:"A prop read only in `init` hands the value to the Model, and later changes to it never arrive: a props change re-renders, and reaches `update` only through `onPropsChange`. That is why such props are named `initial*`. If the caller must keep control, make it a controlled prop; if the value should reset, re-key the child or handle `onPropsChange`.",source:`ai-docs/src/90_ui/05_state/10_who-owns-the-state.ts:72`},{id:`ui-data-state-q13`,subskill:`ui-data-state`,concept:`queries`,level:5,kind:`explain`,prompt:"Explain why `effect/ui` keeps fetched data out of the Model, and what a component gets by declaring `queries` instead of issuing a load Command from `init`. Mention what `tags`/`invalidates` and `waiting` are for.",modelAnswer:"The Model holds only what the user did; fetched values live in the query cache and are read through `h.queries` and `$.queries` as `AsyncResult`s. A copy in the Model would be a second source that drifts from the server and from other components showing the same data. Declaring `queries` lets the runtime fetch when args change, cache one entry per args, share it between components, apply `staleTime`, debounce or disable an entry, and fetch on the server so the first HTML has data. Writes stay consistent through tags: a query lists `tags`, a Command returns them from `invalidates`, and every tagged query refetches without the writer knowing who reads. While new args load the last `Success` is kept with `waiting: true`, so the view can dim old data and logic can refuse to act on results that belong to older args.",rubric:[`States the split: user state in the Model, fetched data in query results (no copy to sync)`,`Names at least two runtime services of declared queries: caching per args, sharing, staleness, debounce/disable, server fetch`,"Explains invalidation: queries carry `tags`, a Command's `invalidates` makes them refetch","Explains `waiting`: previous `Success` kept while new args load, so a result can be for older args"],explanation:`Queries are the declarative read side and Commands the write side. The cache is the single owner of server state, which is the same one-owner rule the rest of the state guide applies.`,source:`ai-docs/src/90_ui/04_data/LLMS.md:4`},{id:`ui-browser-routing-q01`,subskill:`ui-browser-routing`,concept:`routing`,level:1,kind:`vocab`,diagnostic:!0,prompt:"What is a `Route.union`?",choices:[{text:"A component that renders whichever page matches the current URL, like a `<Routes>` element",correct:!1,probe:"The root's view calls `AppRoute.match(route, {...})` to pick a page. Which of the two is the component there?"},{text:`A tagged-union Schema of routes with a URL parser and printer that agree`,correct:!0},{text:`A Layer that listens to the browser's history and performs the navigation`,correct:!1,probe:"That describes `BrowserRouter.layer({ routes: AppRoute })`. What is the `routes` value it is given?"}],explanation:"A route union is data: a `Schema.TaggedUnion` with one case per route, a constructor per tag, `parse`, `print` and `match`. Because parser and printer come from the same definition they cannot disagree, which is why URLs are always built with `print`/`href`, never by hand.",source:`ai-docs/src/90_ui/fixtures/routes.ts:5`},{id:`ui-browser-routing-q02`,subskill:`ui-browser-routing`,concept:`routing`,level:1,kind:`predict`,prompt:`What does this print?`,code:`import { Effect, Schema } from "effect"
import { Route } from "effect/ui"

const AppRoute = Route.union({
  Index: Route.make("/"),
  Search: Route.make("/search", {
    search: {
      q: Schema.optional(Schema.String),
      page: Schema.Int.pipe(
        Schema.withDecodingDefaultKey(Effect.succeed(1))
      )
    }
  }),
  Note: Route.make("/notes/:id", {
    params: { id: Schema.String }
  }),
  NotFound: Route.make("/*")
})

const route = AppRoute.Note({ params: { id: "n1" } })
console.log(route._tag, AppRoute.print(route))
`,choices:[{text:`Note /notes/n1`,correct:!0},{text:`Note /notes/:id`,correct:!1,probe:"`print` returns a URL a browser can open. What must happen to a `:id` segment for that?"},{text:`/notes/:id /notes/n1`,correct:!1,probe:"The union is tagged by the keys of the record passed to `Route.union`. Which key holds this route?"}],explanation:"Each key of the record becomes a tag and a constructor. `AppRoute.Note({ params: { id } })` builds the route value, and `print` fills the path pattern from the params, encoded through their Schemas.",check:{typecheck:!0,expectedOutput:`Note /notes/n1`},source:`ai-docs/src/90_ui/fixtures/routes.ts:8`},{id:`ui-browser-routing-q03`,subskill:`ui-browser-routing`,concept:`routing`,level:2,kind:`predict`,prompt:"`page` has a decoding default of 1. What are the two lines printed?",code:`import { Effect, Schema } from "effect"
import { Route } from "effect/ui"

const AppRoute = Route.union({
  Index: Route.make("/"),
  Search: Route.make("/search", {
    search: {
      q: Schema.optional(Schema.String),
      page: Schema.Int.pipe(
        Schema.withDecodingDefaultKey(Effect.succeed(1))
      )
    }
  }),
  Note: Route.make("/notes/:id", {
    params: { id: Schema.String }
  }),
  NotFound: Route.make("/*")
})

const first = AppRoute.Search({
  search: { q: "tea", page: 1 }
})
const second = AppRoute.Search({
  search: { q: "tea", page: 2 }
})
console.log(AppRoute.print(first))
console.log(AppRoute.print(second))
`,choices:[{text:"`/search?q=tea&page=1` then `/search?q=tea&page=2`",correct:!1,probe:"A URL without `page` decodes to page 1. What would it mean for parser and printer to agree about that default?"},{text:"`/search` then `/search`",correct:!1,probe:"`print` prints the whole URL. Which other function prints the path alone?"},{text:"`/search?q=tea` then `/search?q=tea&page=2`",correct:!0}],explanation:"A field with `Schema.withDecodingDefaultKey` has a plain type (`page: number`) that is 1 when the URL leaves it out, and `print` leaves out a param that holds its default, so a URL never carries `?page=1`. One canonical URL per route value keeps links, reloads and cache keys stable.",check:{typecheck:!0,expectedOutput:`/search?q=tea
/search?q=tea&page=2`},source:`ai-docs/src/90_ui/fixtures/routes.ts:22`},{id:`ui-browser-routing-q04`,subskill:`ui-browser-routing`,concept:`navigation`,level:2,kind:`apply`,prompt:"Where does a routed `effect/ui` app keep the current route, and how does a change reach it?",choices:[{text:"In a global `Router` object that every page's view reads directly whenever it renders",correct:!1,probe:`If views read a mutable global, what would the message log show when the user presses Back?`},{text:"In the root's Model: seeded by `Router.props`, then updated by `Router.subscription` messages",correct:!0},{text:"In each page's own Model, which the page parses from `window.location` in its `init`",correct:!1,probe:"`init` is pure and also runs on the server. Is `window.location` available to it?"}],explanation:"The root holds the route. The first one arrives through props and every later change arrives as a message, which puts navigation in the message log (including every search change a page writes) and keeps `init` pure. Link clicks, back and forward, and `push` from any `update` all arrive as that one message.",source:`ai-docs/src/90_ui/fixtures/App.ts:26`},{id:`ui-browser-routing-q05`,subskill:`ui-browser-routing`,concept:`document-events`,level:2,kind:`flaw`,prompt:'A notes list should move its selection with `j`/`k` wherever focus is on the page. A teammate adds `.on("keydown", ...)` to the list\'s `<ul>`. What is the flaw?',choices:[{text:"It only fires while focus is inside the list; page-wide keys go in `subscriptions` (`HtmlSubscription.keySequences`)",correct:!0},{text:"`keydown` handlers are not supported on `ul` elements, only on inputs, buttons and other focusable controls",correct:!1,probe:"Any element can receive a bubbling key event. When does a `ul` receive one at all?"},{text:"Key handlers must be Commands, because reading the keyboard is a side effect that `view` may not perform",correct:!1,probe:`A Command is one effect with one result. Is "listen while this component is mounted" a single event?`}],explanation:'Keys for the whole page go in `subscriptions`; a key that only matters inside a field belongs to that field\'s `.on("keydown", ...)`. `keySequences` takes a table of rows, including sequences such as `g g`, and rows skip keys typed into a field unless `whileTyping` is set.',source:`ai-docs/src/90_ui/07_browser/20_document-events.ts:24`},{id:`ui-browser-routing-q06`,subskill:`ui-browser-routing`,concept:`navigation`,level:3,kind:`flaw`,diagnostic:!0,prompt:"The root renders `SearchPage(h, { key: AppRoute.print(route), props: { route } })`. The search page writes its query to the URL as the user types. Users see the input lose focus and results flash empty on every keystroke. Why?",choices:[{text:"`Router.patchSearch` performs a full page load whenever the query string changes",correct:!1,probe:"The app is still running after each keystroke. What in the root's view changes when only `?q=` changes?"},{text:`Pages must not receive the route as props; they have to read it from the Router themselves`,correct:!1,probe:`The fixture's search page takes its whole route as props. So what else on that call depends on the route?`},{text:"`print` includes the search, so each keystroke changes the key and remounts the page",correct:!0}],explanation:"A changed key unmounts the instance and mounts a fresh one. `printPath` leaves out the search, so a search change updates the page in place with new props and its queries keep their last results; keyed by `print`, the search page would remount on every keystroke. A page that should start over for one param adds just that param to its key.",source:`ai-docs/src/90_ui/fixtures/App.ts:69`},{id:`ui-browser-routing-q07`,subskill:`ui-browser-routing`,concept:`ssr`,level:3,kind:`apply`,prompt:`A page must have its notes in the first HTML the server sends. Where must the load be declared?`,choices:[{text:"In a Command issued from `init`, since `init` runs on the server too",correct:!1,probe:"`init` runs, but who runs the Commands it issues, and where?"},{text:"In an `onMount` on the list element",correct:!1,probe:`A mount hands a DOM node to an Effect. Is there a DOM node during a server render?`},{text:`In a Subscription that emits once with the data`,correct:!1,probe:`A Subscription is a long-lived Stream. Would a render that must finish within a budget wait for one?`},{text:"In the component's `queries`",correct:!0}],explanation:"Only queries fetch on the server. Commands, other Subscriptions and `onMount` wait for the browser, so data that must be in the first HTML has to come from a component's `queries`. A single `budget` bounds the render; whatever misses it renders its loading state and the browser fetches it after hydration.",source:`ai-docs/src/90_ui/09_server/10_server-rendering.ts:33`},{id:`ui-browser-routing-q08`,subskill:`ui-browser-routing`,concept:`host`,level:3,kind:`connect`,prompt:"Why are `effect/ui` and `effect/ui/html` separate entry points?",choices:[{text:"`effect/ui` is host-neutral; `effect/ui/html` adds HTML elements, the browser host and server rendering",correct:!0},{text:"`effect/ui/html` is the stable API, while everything under `effect/ui` is still experimental",correct:!1,probe:"Every `effect/ui` module is marked experimental, the HTML ones included. What do only the HTML modules need from `tsconfig`'s `lib`?"},{text:"`effect/ui` is the half that runs on the server, and `effect/ui/html` is the half that runs in the browser",correct:!1,probe:"Server rendering lives in `effect/ui/html` (`HtmlServer`). So is the split really server versus browser?"}],explanation:"Only the `effect/ui/html` modules need the DOM lib types; `effect/ui` and `effect/ui/testing` are host-neutral, so shared logic can live there. The browser host ships in `effect`; terminal (`@effect/ui-opentui`) and native hosts are separate packages, and one component's logic (`Component.define(...).logic(...)`) can be finished by several hosts.",source:`ai-docs/src/90_ui/01_basics/10_entry-module.ts:9`},{id:`ui-browser-routing-q09`,subskill:`ui-browser-routing`,concept:`document-events`,level:3,kind:`predict`,prompt:'A component\'s `subscriptions` returns `[HtmlSubscription.keySequences([... , ...(model.helpOpen ? [{ key: "Escape", message: Msg.PressedEscape() }] : [])])]`. Help is closed and the user presses Escape. What happens?',choices:[{text:"`PressedEscape` is sent, and `update` has to check `helpOpen` itself",correct:!1,probe:"The listener reads its table from the latest `subscriptions`. Is there an Escape row in the table right now?"},{text:`The instance fails, because a Subscription's contents may not depend on the Model`,correct:!1,probe:"`subscriptions` receives `{ model }` as its argument. What would that argument be for otherwise?"},{text:`Nothing is sent: the Escape row is only in the table while the Model says help is open`,correct:!0}],explanation:'`subscriptions` is a pure function of the current Model and props, and the document listener reads its table from the latest result, so a row can depend on the Model. Gating the row keeps Escape free for whatever else wants it while help is closed. All `keydown` rows go in one table: listing `shortcuts`, `keySequences` and `onDocument("keydown")` together fails as a duplicate key.',source:`ai-docs/src/90_ui/07_browser/20_document-events.ts:61`},{id:`ui-browser-routing-q10`,subskill:`ui-browser-routing`,concept:`navigation`,level:4,kind:`apply`,prompt:"You want pages to slide left or right depending on the navigation direction, for link clicks, Back/Forward and programmatic `push` alike. Where does the code go?",choices:[{text:"In each link's click handler, wrapping the navigation in `document.startViewTransition(...)`",correct:!1,probe:`Would a click handler run when the user presses the browser's Back button?`},{text:"In the root's `ChangedRoute` handler: `$.set({ route }).viewTransition(direction)`",correct:!0},{text:"In a `Mount` on the `<main>` element that watches for child changes and animates them",correct:!1,probe:`A mount sees an element. Does it know the previous and the next route to choose a direction?`}],explanation:"Link clicks, back and forward, and `Router.push` from any `update` all arrive as `ChangedRoute`, so this one handler animates every navigation. Its Model is the route on screen and the message carries the next one, which is all a pure `directionOf` needs. CSS picks the animation by type with `:active-view-transition-type(...)`.",source:`ai-docs/src/90_ui/08_routing/20_view-transitions.ts:32`},{id:`ui-browser-routing-q11`,subskill:`ui-browser-routing`,concept:`ssr`,level:4,kind:`flaw`,prompt:"A server-rendered app's client entry calls `BrowserHost.mount(App, Router.props(AppRoute), el)` and ignores the embedded state. What is the consequence, and the fix?",choices:[{text:"It builds a fresh tree and refetches every query; use `HtmlHydrate.hydrate(App, props, el, state)`",correct:!0},{text:"No consequence: `mount` detects server-rendered HTML in the element and adopts it automatically",correct:!1,probe:"The guide says only a server-rendered app carries hydration code. What does that imply about what `mount` contains?"},{text:"A compile error, because `mount` refuses a container element that already has child nodes",correct:!1,probe:"`mount`'s third parameter is an element type. Can a type know whether an element has children?"}],explanation:"`hydrate` takes the place of `BrowserHost.mount`. Pass the same component and the same props the server rendered with (`Router.props` reads the URL, which is the URL the server rendered). Each instance adopts its server Model, query results and DOM nodes, and the shipped query results aren't fetched again. The state is embedded with `HtmlServer.serializeState`, never `JSON.stringify`.",source:`ai-docs/src/90_ui/09_server/20_hydration.ts:16`},{id:`ui-browser-routing-q12`,subskill:`ui-browser-routing`,concept:`host`,level:4,kind:`connect`,prompt:'The entry module exports `const Main = Layer.suspend(() => BrowserHost.mount(App, props, document.getElementById("app")!))`. What does `Layer.suspend` buy here?',choices:[{text:"It makes the mount retry on a schedule until the `#app` element exists in the document",correct:!1,probe:"`suspend` defers evaluation once. Does anything in it loop or wait?"},{text:`It memoises the mount, so that the app cannot be mounted a second time by another entry`,correct:!1,probe:"Layers are already memoised by reference. What is evaluated eagerly in `BrowserHost.mount(App, props, document.getElementById(...))` without the thunk?"},{text:"`document` is read when the Layer is built, not at import, so other modules can import `Main`",correct:!0}],explanation:"Arguments are evaluated eagerly: without the thunk, importing the module would touch `document` at once. `Layer.suspend` defers that to Layer build, the same laziness as `Effect.suspend`. The mount stays a description until `Layer.launch(Main).pipe(Effect.runFork)`.",source:`ai-docs/src/90_ui/01_basics/10_entry-module.ts:34`},{id:`ui-browser-routing-q13`,subskill:`ui-browser-routing`,concept:`routing`,level:5,kind:`predict`,edge:!0,prompt:"A user opens `/search?page=abc`. `page` is an `Int` with a decoding default of 1. What does this print?",code:`import { Effect, Option, Schema } from "effect"
import { Route } from "effect/ui"

const AppRoute = Route.union({
  Index: Route.make("/"),
  Search: Route.make("/search", {
    search: {
      q: Schema.optional(Schema.String),
      page: Schema.Int.pipe(
        Schema.withDecodingDefaultKey(Effect.succeed(1))
      )
    }
  }),
  Note: Route.make("/notes/:id", {
    params: { id: Schema.String }
  }),
  NotFound: Route.make("/*")
})

const route = Option.getOrThrow(
  AppRoute.parse("/search?page=abc")
)
console.log(
  route._tag,
  route._tag === "Search" && route.search.page
)
`,choices:[{text:"It throws: `parse` returns `None` for a URL whose search fails to decode",correct:!1,probe:"The path `/search` matched a route. Is a bad optional filter a reason to lose the whole page?"},{text:`Search 1`,correct:!0},{text:`NotFound false`,correct:!1,probe:"The catch-all `/*` matches paths no other route matches. Did the path `/search` match one?"}],explanation:"An optional or defaulted search field decodes leniently: a value that fails, such as `?page=abc`, is treated as absent, and the Router removes it from the URL. So the route is `Search` with the default page. A path that matches nothing falls to the `/*` catch-all, which is why a union should always end with one: `Router.props` dies if the URL does not parse.",check:{typecheck:!0,expectedOutput:`Search 1`},source:`ai-docs/src/90_ui/fixtures/routes.ts:18`},{id:`ui-browser-routing-q14`,subskill:`ui-browser-routing`,concept:`ssr`,level:5,kind:`explain`,prompt:"Describe the life of one page request in a server-rendered `effect/ui` app, from the server render to an interactive page. Say what runs on the server, what crosses to the browser, and what hydration does and does not redo.",modelAnswer:"The server renders the same root component the browser mounts, with the same domain Layers and a platform Layer for HTTP. `init` and `view` run; only queries fetch, under one `budget`, and whatever misses it renders its loading state. Commands, other Subscriptions and mounts do not run on the server. The response is the HTML plus the head from the components' `head`, and the state map embedded with `HtmlServer.serializeState`, which holds Models and every settled query and must be treated as public. In the browser the client entry calls `HtmlHydrate.hydrate(App, props, element, state)` instead of `BrowserHost.mount`, with the same props (`Router.props` reads the same URL). Each instance adopts its server Model, query results and DOM nodes instead of rebuilding them, shipped query results are not fetched again, and from then on Commands, Subscriptions and mounts run as usual.",rubric:[`Same components and domain Layers render on the server; only queries fetch there (within a budget)`,`Commands, Subscriptions and mounts wait for the browser`,"State (Models and settled query results) is serialised into the page with `serializeState` and is public","`hydrate` replaces `mount` and adopts Model, query results and DOM without refetching"],explanation:`Server rendering works because the component is pure data plus Schemas: Models and query results can be serialised on one side and adopted on the other, and effects are simply not interpreted on the server.`,source:`ai-docs/src/90_ui/09_server/10_server-rendering.ts:33`},{id:`ui-testing-kit-q01`,subskill:`ui-testing-kit`,concept:`story`,level:1,kind:`vocab`,diagnostic:!0,prompt:"Which test tool drives `update` with messages and resolves Commands by hand, with no runtime and no view?",choices:[{text:`A Play`,correct:!1,probe:'A Play mounts the tree on `TestHost` and runs Commands over Layers. Is that "no runtime"?'},{text:`A Story`,correct:!0},{text:`A Scene`,correct:!1,probe:"A Scene clicks and types through the rendered view. Does it have a `send`?"},{text:`A Case`,correct:!1,probe:`A Case names a state (props, messages or a Model). Does it drive anything by itself?`}],explanation:"A `Story` drives `update` with messages, a `Scene` drives the rendered view, and a `Play` mounts the tree on `TestHost`. Test logic with a Story (what a message does to the Model and which Commands it runs), and what the user sees with a Scene.",source:`ai-docs/src/90_ui/10_testing/LLMS.md:3`},{id:`ui-testing-kit-q02`,subskill:`ui-testing-kit`,concept:`story`,level:1,kind:`predict`,prompt:`What does this Story print?`,code:`import { Schema } from "effect"
import { Command, UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Story } from "effect/ui/testing"

const Msg = UiSchema.TaggedEnum({
  ClickedSave: {},
  SucceededSave: {}
})
const Events = UiSchema.TaggedEnum({ Saved: {} })
class Save extends Command.Service<Save>()("x/Save", {
  success: Msg
}) {}

const Form = Html.component({
  name: "Form",
  model: Schema.Struct({ status: Schema.String }),
  message: Msg,
  events: Events
}).make({
  init: () => ({ status: "idle" }),
  update: {
    ClickedSave: ($) =>
      $.evolve({ status: "saving" }).run(Save.make()),
    SucceededSave: ($) =>
      $.evolve({ status: "saved" }).emit(Events.Saved())
  },
  view: (h, model) => h.p(model.status)
})

const s = Story.start(Form, {})
  .send(Msg.ClickedSave())
  .resolve(Save, Msg.SucceededSave())
console.log(s.model.status, s.pending.length)
`,choices:[{text:`saved 0`,correct:!0},{text:`saving 1`,correct:!1,probe:"`resolve(Save, message)` supplies what the Command's body would have returned. Where does that message go next?"},{text:`saved 1`,correct:!1,probe:"The one pending `Save` was just resolved. What is left in `pending`?"}],explanation:"`send` runs `update`, which issues `Save`; the Command stays pending as data. `resolve` takes what the body returns, here one of the component's messages, and feeds it to `update`, which sets `saved`. No Layer for `Save` exists in this file: a Story never runs a Command.",check:{typecheck:!0,expectedOutput:`saved 0`},source:`ai-docs/src/90_ui/10_testing/10_story.ts:42`},{id:`ui-testing-kit-q03`,subskill:`ui-testing-kit`,concept:`story`,level:2,kind:`predict`,prompt:"`SucceededSave` also emits the event `Saved`. The test resolves the save and then sends another click right away. What does this print?",code:`import { Schema } from "effect"
import { Command, UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Story } from "effect/ui/testing"

const Msg = UiSchema.TaggedEnum({
  ClickedSave: {},
  SucceededSave: {}
})
const Events = UiSchema.TaggedEnum({ Saved: {} })
class Save extends Command.Service<Save>()("x/Save", {
  success: Msg
}) {}

const Form = Html.component({
  name: "Form",
  model: Schema.Struct({ status: Schema.String }),
  message: Msg,
  events: Events
}).make({
  init: () => ({ status: "idle" }),
  update: {
    ClickedSave: ($) =>
      $.evolve({ status: "saving" }).run(Save.make()),
    SucceededSave: ($) =>
      $.evolve({ status: "saved" }).emit(Events.Saved())
  },
  view: (h, model) => h.p(model.status)
})

const s = Story.start(Form, {})
  .send(Msg.ClickedSave())
  .resolve(Save, Msg.SucceededSave())
try {
  s.send(Msg.ClickedSave())
  console.log("sent", s.model.status)
} catch {
  console.log("threw", s.model.status)
}
`,choices:[{text:`sent saving`,correct:!1,probe:"The component emitted `Saved` to a parent that does not exist in a Story. Who has accounted for that event so far?"},{text:`threw idle`,correct:!1,probe:"The exception comes from the second `send`. Had the first two steps already been applied to the Model?"},{text:`threw saved`,correct:!0}],explanation:"Every acting step throws while an earlier event, send or blocking Command is unaccounted for. The event must be acknowledged by naming it: `s.emitted(Events.Saved())`. This acknowledgement rule makes a test state every observable effect of a step, so a new event or Command cannot slip in unnoticed.",check:{typecheck:!0,expectedOutput:`threw saved`},source:`ai-docs/src/90_ui/10_testing/10_story.ts:70`},{id:`ui-testing-kit-q04`,subskill:`ui-testing-kit`,concept:`scene`,level:2,kind:`apply`,prompt:'You want to check that the Save button reads "Saving…" while `SaveNote` is pending, and that a failed save shows an alert. Which tool fits best?',choices:[{text:"A Story that sends `RequestedSave`, then asserts on `s.pending` and on `s.model.error` after `resolve`",correct:!1,probe:`The requirement is about what is on screen. Could the Model be right while the view forgets to render it?`},{text:"An `HtmlScene`: click Save, `expect` the button by role, `resolve` the Command, `expect` the alert",correct:!0},{text:"An `HtmlPlay` over an in-memory `Notes` Layer that is configured to fail the save on purpose",correct:!1,probe:`It would work. What extra parts would then be under test besides this component's view?`}],explanation:"A Scene drives the real view: it can only do what the view allows, locates controls by role and accessible name, and has no `send` and no Model to read. Like a Story it runs no effects, so the Command waits for `resolve` and the pending state is observable. A Story or Scene that fails points closer to the cause than a Play.",source:`ai-docs/src/90_ui/10_testing/30_scene.ts:12`},{id:`ui-testing-kit-q05`,subskill:`ui-testing-kit`,concept:`headless`,level:2,kind:`vocab`,prompt:'What makes a component "headless" in `effect/ui`?',choices:[{text:"It owns Model, `update`, keyboard and ARIA but no markup, and ends with `parts`",correct:!0},{text:"It has no Model and no messages, only a view function that takes the caller's `h`",correct:!1,probe:"That describes a stateless view function such as `Card(h)`. What does a listbox need to remember between key presses?"},{text:`It renders on the server only and is never hydrated, so it ships no JavaScript to the browser`,correct:!1,probe:`A listbox reacts to arrow keys. Could it do that if it never ran in the browser?`}],explanation:"A headless component brings behaviour without markup. It finishes with `parts`, and whoever places it draws it in a `view` closure, applying each part to its own builder: `listbox.trigger(h.button)`. Everything else (classes, labels, children) is the consumer's. Compare Radix or Headless UI.",source:`ai-docs/src/90_ui/03_headless/LLMS.md:3`},{id:`ui-testing-kit-q06`,subskill:`ui-testing-kit`,concept:`kit`,level:2,kind:`connect`,prompt:"A teammate who knows React asks what `effect/ui/kit` is closest to. Which answer is accurate?",choices:[{text:"A styled design system such as Material UI: import `Dialog` and it already looks finished",correct:!1,probe:`The guide says the kit draws nothing you can see. Who writes the classes and the CSS?`},{text:`A CSS utility framework such as Tailwind: class names for styling, with no behaviour of its own`,correct:!1,probe:"The kit's `Dialog` traps focus and handles Escape. Is that something a class name does?"},{text:`Unstyled, accessible primitives such as Radix: behaviour and ARIA; you draw and style`,correct:!0}],explanation:"`effect/ui/kit` has unstyled, accessible components. You draw each element with your own `h` builders and style it with classes and the data attributes the parts write; each module's JSDoc lists its parts, data attributes and keys. Apps usually wrap the kit once in their own styled view functions.",source:`ai-docs/src/90_ui/11_kit/LLMS.md:3`},{id:`ui-testing-kit-q07`,subskill:`ui-testing-kit`,concept:`scene`,level:3,kind:`flaw`,diagnostic:!0,prompt:'`List` renders `Row` children, each with a "Delete x" button. This Scene test of `List` fails on `s.click("Delete a")` with "nothing matches text". Why, and what is the right step?',code:`import { Effect } from "effect"
import { HtmlScene } from "effect/ui/html/testing"
import { List } from "./List.ts"

export const test = Effect.gen(function*() {
  const s = yield* HtmlScene.make(List, {})
  s.click("Delete a")
})
`,choices:[{text:"A Scene cannot click at all; only a Play has a `click` step, because clicks need a mounted tree",correct:!1,probe:"The Scene example in the guide chains `.click(save)`. So what is special about this button?"},{text:'A child is a leaf in a Scene, so `Row`\'s view never runs; use `s.childEmit(Row, "a", event)`',correct:!0},{text:'The Scene must first call `s.loaded("rows", [...])`, otherwise no child is rendered',correct:!1,probe:"`loaded` writes a query result. Does `List` declare a query that the rows depend on?"}],explanation:"In a Scene the parent's view runs, but no child's own view does. `childEmit` stands in for what the child would emit, found by its component and then its key, and the parent's `onEmit` mapping is what gets tested. To exercise the child's real view and `update` together with the parent, write a Play.",source:`ai-docs/src/90_ui/10_testing/40_scene-parent.ts:30`},{id:`ui-testing-kit-q08`,subskill:`ui-testing-kit`,concept:`play`,level:3,kind:`apply`,prompt:"The editor autosaves two seconds after the last edit, through a Subscription that sleeps and a `SaveNote` Command over the `Notes` service. Which test proves the note really reaches the store?",choices:[{text:"An `HtmlPlay` over an in-memory `Notes` Layer, moved forward with `TestClock.adjust`",correct:!0},{text:'A Story that sends `UpdatedBody` and asserts that `s.subscriptions` equals `["autosave:1"]`',correct:!1,probe:`That proves the Subscription is listed. Does anything in a Story run its Stream or the Command's body?`},{text:"An `HtmlScene` that types into the body field and then waits two real seconds before asserting",correct:!1,probe:`A Scene runs no effects. What would be counting the two seconds?`}],explanation:"Write a Play for what crosses a boundary: a child's real view, a Command's real body, a Subscription on the clock, the Router, a Layer. The `TestClock` owns time, so adjusting it fires the Subscription's sleep and the next step settles the save it starts. Write few Plays: start from the `NoDeps` component and provide test Layers.",source:`ai-docs/src/90_ui/10_testing/60_play.ts:17`},{id:`ui-testing-kit-q09`,subskill:`ui-testing-kit`,concept:`headless`,level:3,kind:`predict`,prompt:"A headless component finishes with `parts`. `Story.parts` computes them from a Model and props with no runtime. What does this print?",code:`import { Schema } from "effect"
import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Story } from "effect/ui/testing"

const Msg = UiSchema.TaggedEnum({ ClickedTrigger: {} })
const Disclosure = Html.component({
  name: "Disclosure",
  model: Schema.Struct({ open: Schema.Boolean }),
  message: Msg
}).make({
  init: () => ({ open: false }),
  update: ($) => $.evolve({ open: (open) => !open }),
  parts: (p, model) => ({
    open: model.open,
    label: model.open ? "Hide" : "Show",
    trigger: p.part("button", (b) =>
      b.attr("aria-expanded", model.open ? "true" : "false")
        .on("click", Msg.ClickedTrigger()))
  })
})

const disclosure = Story.parts(Disclosure, {
  props: {},
  model: { open: true }
})
console.log(disclosure.label, typeof disclosure.trigger)
`,choices:[{text:`Show function`,correct:!1,probe:"`Story.parts` was given `model: { open: true }`. Did `init` produce the Model used here?"},{text:`Hide object`,correct:!1,probe:"A part is applied as `disclosure.trigger(h.button)`. What kind of value can be called like that?"},{text:`Hide function`,correct:!0}],explanation:'`parts` is a pure function of the Model and props. It returns plain values for the consumer to read (`label`) and parts to apply to its elements: `p.part("button", decorate)` is a function that takes only a builder of that tag and adds ARIA and handlers. Test keyboard navigation and ARIA here, in the headless component, not in every wrapper.',check:{typecheck:!0,expectedOutput:`Hide function`},source:`ai-docs/src/90_ui/10_testing/70_headless.ts:22`},{id:`ui-testing-kit-q10`,subskill:`ui-testing-kit`,concept:`play`,level:3,kind:`apply`,prompt:`The editor's "save failed" state is awkward to reach by clicking. You want it in a Play **and** viewable in the browser during development. What does the guide offer?`,choices:[{text:"`Story.given`, which sets the Model in a test and also registers that state with the dev server",correct:!1,probe:"`given` replaces a Story's Model inside one test. Does a Story render anything a browser could show?"},{text:"`Case.make`, with a `model` for that state; `HtmlPlay.fromCase` and the workbench both mount it",correct:!0},{text:"A second `init` selected by a `debug` prop, so tests and the browser can both ask for the state",correct:!1,probe:"What would shipping test-only branches in `init` do to the component's props Schema and its users?"}],explanation:"`Case` names component states once, for Plays and the browser workbench. A case is props plus either `messages` (sent through the real `update` once it mounts) or a `model` (skips `init`, for a state no message reaches cheaply), and carries its own Layer so it mounts the same way in a test and in the browser.",source:`ai-docs/src/90_ui/10_testing/80_case.ts:34`},{id:`ui-testing-kit-q11`,subskill:`ui-testing-kit`,concept:`kit`,level:4,kind:`predict`,diagnostic:!0,prompt:"The kit `Dialog` is drawn below. The handler for its close request returns the Model unchanged. What does this print after clicking the trigger and then Cancel?",code:`import { Effect, Schema } from "effect"
import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Dialog } from "effect/ui/kit"
import { HtmlPlay } from "effect/ui/html/testing"
import { TestHost } from "effect/ui/testing"

const Msg = UiSchema.TaggedEnum({
  RequestedOpenDialog: {},
  RequestedCloseDialog: {}
})
export const Confirm = Html.component({
  name: "Confirm",
  model: Schema.Struct({ open: Schema.Boolean }),
  message: Msg
}).make({
  init: () => ({ open: false }),
  update: {
    RequestedOpenDialog: ($) => $.evolve({ open: true }),
    RequestedCloseDialog: ($) => $.model
  },
  view: (h, model) => Dialog(h, {
    props: { open: model.open },
    onEmit: {
      RequestedOpen: () => Msg.RequestedOpenDialog(),
      RequestedClose: () => Msg.RequestedCloseDialog(),
      Settled: () => undefined
    },
    view: (dialog) => h.div(
      dialog.trigger(h.button).children("Delete"),
      dialog.portal(h.div)?.children(
        dialog.popup(h.div.class("popup")).children(
          dialog.title(h.h2).children("Sure?"),
          dialog.close(h.button).children("Cancel")
        )
      )
    )
  })
})

Effect.gen(function*() {
  const play = yield* HtmlPlay.make(Confirm, {})
  yield* play.click("Delete")
  yield* play.click("Cancel")
  console.log(play.root.text())
}).pipe(
  Effect.provide(TestHost.layer()),
  Effect.scoped,
  Effect.runPromise
)
`,choices:[{text:`DeleteSure?Cancel`,correct:!0},{text:`Delete`,correct:!1,probe:`Which Model field decides whether the dialog is drawn, and which function is the only one that changes it?`},{text:`Sure?Cancel`,correct:!1,probe:`The trigger button is drawn by this component's own view, outside the portal. Does opening the dialog remove it?`}],explanation:"Kit components are controlled: whether the dialog is open lives in this Model, and the kit only asks for changes. A close event is a request, and the dialog stays open until `open` changes, so a handler that returns `$.model` refuses the close. That is a feature: a rename dialog can refuse an outside press while the title is edited.",check:{typecheck:!0,expectedOutput:`DeleteSure?Cancel`},source:`ai-docs/src/90_ui/11_kit/10_dialog-form.ts:39`},{id:`ui-testing-kit-q12`,subskill:`ui-testing-kit`,concept:`play`,level:4,kind:`connect`,prompt:"Stories and Scenes resolve Commands by hand. So which test covers the code inside `SaveNote`'s `toLayer` body (the call to `Notes.save` and the mapping of its typed failure to a message)?",choices:[{text:"None is needed: the body is covered whenever a Story calls `s.resolve(SaveNote, ...)`",correct:!1,probe:"`resolve` supplies the body's return value. Did the body's own code run to produce it?"},{text:"Only an end-to-end test in a real browser can execute the body of a `Command.Service`",correct:!1,probe:`The body is an Effect over a service captured by a Layer. What does an Effect need in order to run in a unit test?`},{text:"Run it as an ordinary Effect: `SaveNote.make({ note }).effect` over a fake `Notes` Layer",correct:!0}],explanation:"Stories and Scenes never run a Command's body, so test the body on its own: it is an ordinary Effect over the services its `toLayer` captured. `make` issues the Command with its args and `.effect` is its work, run with the Layer over a fake service. A Play also runs real bodies, but a body test fails closer to the cause.",source:`ai-docs/src/90_ui/10_testing/50_command.ts:12`},{id:`ui-testing-kit-q13`,subskill:`ui-testing-kit`,concept:`story`,level:5,kind:`predict`,edge:!0,prompt:"This test body never throws, and no assertion follows the `send`. `Emitter`'s `update` emits an event for that message. What is the outcome when the scoped effect is run?",code:`import { Effect } from "effect"
import { Story } from "effect/ui/testing"
import { Emitter, EmitterMessage } from "./Emitter.ts"

export const test = Effect.gen(function*() {
  const s = yield* Story.make(Emitter, { id: "a" })
  s.send(EmitterMessage.Clicked())
}).pipe(Effect.scoped)
`,choices:[{text:`It passes: an event nobody reads is simply dropped when the Story goes out of scope`,correct:!1,probe:`The acknowledgement rule already stops the next step. What would be the use of the rule if the last step were exempt?`},{text:"It fails when the scope closes: `Story.make` runs an end check for unacknowledged work",correct:!0},{text:"It fails at `Story.make`, which requires every Layer the component needs to be provided first",correct:!1,probe:`A Story runs no effects. Which Layer would it need?`}],explanation:"`Story.make` is scoped. When the test ends, the scope closes and an end check fails on any Command still pending or any event not acknowledged (it is skipped when the test already failed). `Story.start` gives the same cursor with no end check, for tests that assert a step throws.",source:`ai-docs/src/90_ui/10_testing/10_story.ts:24`},{id:`ui-testing-kit-q14`,subskill:`ui-testing-kit`,concept:`headless`,level:5,kind:`explain`,prompt:`Explain the division of labour between a headless (or kit) component and the component that consumes it: who owns state, behaviour, markup and styling, and how values and requests cross the boundary. Then say how each side is tested.`,modelAnswer:"The headless component owns interaction state in its Model, its `update`, keyboard handling, ids, refs and ARIA, and exposes them as `parts`: plain values to read plus part functions that decorate the consumer's builders. The consumer owns all markup, classes, labels and children, drawn in the `view` closure it passes when placing the child, and styles states through the data attributes the parts write. Values the consumer owns go down as props; kit components are controlled, so things like `open` or `value` live in the consumer's Model and the kit only emits request events such as `RequestedClose`, which the consumer maps in `onEmit` and may refuse. The headless component is tested through `Story.parts` and Stories of its `update`; the wrapper is tested in a Play, because a Scene of the wrapper renders the child's parts but does not run the child's `update`.",rubric:["Headless side: Model/`update`, keyboard and ARIA, exposed as `parts` (values plus part functions)","Consumer side: markup, classes and children, drawn in the `view` closure and styled via data attributes","Boundary: props down and request events up (`onEmit`); controlled state lives in the consumer's Model","Testing: `Story.parts`/Story for the headless component, a Play for the wrapper"],explanation:`Headless is the slots idea inverted: with slots the child owns the frame, with parts the parent owns every element. In both cases state has one owner and crosses the boundary as props and events.`,source:`ai-docs/src/90_ui/10_testing/70_headless.ts:37`}]},R,z,se,ce,le=Object.is,ue=0,de=[],fe=[],B=e,pe=B.__b,me=B.__r,he=B.diffed,ge=B.__c,_e=B.unmount,ve=B.__;function ye(e,t){B.__h&&B.__h(z,e,ue||t),ue=0;var n=z.__H||(z.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function V(e){return ue=1,be(Ae,e)}function be(e,t,n){var r=ye(R++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):Ae(void 0,t),function(e){var t=(r.__N||r.__)[0],n=r.t(t,e);le(t,n)||(r.__N=[n,r.__[1]],r.__c.setState({}))}],r.__c=z,!z.__f)){z.__f=!0;var i=z.shouldComponentUpdate;z.shouldComponentUpdate=function(e,t,n){var r=this.__H;if(!r)return!0;var a=!1,o=this.props!=e;if(r.__.some(function(e){e.__N&&(a=!0,le(e.__[0],e.__N[0])||(o=!0))}),i){var s=i.call(this,e,t,n);return a?s||o:s}return!a||o}}return r.__}function xe(e,t){var n=ye(R++,3);!B.__s&&ke(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,z.__H.__h.push(n))}function Se(e){return ue=5,Ce(function(){return{current:e}},[])}function Ce(e,t){var n=ye(R++,7);return ke(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function we(){var e;do{for(;e=fe.shift();)try{H(e)}catch(t){B.__e(t,{__:(e=e.__P)&&e.__v})}for(;e=de.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(H),t.__h.some(Oe),t.__h=[]}catch(n){t.__h=[],B.__e(n,e.__v)}}}while(fe.length)}B.__b=function(e){z=null,pe&&pe(e)},B.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),ve&&ve(e,t)},B.__r=function(e){me&&me(e),R=0;var t=(z=e.__c).__H;t&&(se==z?z.__h=[]:(t.__h.some(H),t.__h.some(Oe),R=0),t.__h=[],t.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})),se=z},B.diffed=function(e){he&&he(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&De(de.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),se=z=null},B.__c=function(e,t){t.some(function(e){try{e.__h.some(H),e.__h=e.__h.filter(function(e){return!e.__||Oe(e)})}catch(t){e.__h=[function(){throw t}]}}),ge&&ge(e,t)},B.unmount=function(e){_e&&_e(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n&&=n.__c}r.__P=n,De(fe.push(r))}else H(r)}catch(e){t=e}}),r.__H=void 0,t&&B.__e(t,r.__v))};var Te=typeof requestAnimationFrame==`function`;function Ee(e){var t,n=function(){clearTimeout(r),Te&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);Te&&(t=requestAnimationFrame(n))}function De(e){e!=1&&ce==B.requestAnimationFrame||((ce=B.requestAnimationFrame)||Ee)(we)}function H(e){var t=z,n=e.__c;typeof n==`function`&&(e.__c=void 0,n()),z=t}function Oe(e){var t=z;e.__c=e.__(),z=t}function ke(e,t){return!e||e.length!=t.length||t.some(function(t,n){return!le(t,e[n])})}function Ae(e,t){return typeof t==`function`?t(e):t}var je={core:0,ui:1};function Me(e){let t=e.flatMap(e=>e.subskills).sort((e,t)=>je[e.branch]-je[t.branch]||e.order-t.order),n=e.flatMap(e=>e.questions);return{subskills:t,lessons:e.flatMap(e=>e.lessons),terms:e.flatMap(e=>e.terms),questions:n,q:new Map(n.map(e=>[e.id,e])),sub:new Map(t.map(e=>[e.id,e]))}}var Ne=e=>({v:1,phase:`intro`,session:1,lastActive:e,target:4,bias:0,n:0,attempts:[],explained:{},lessonsSeen:[],retest:[],queue:[],finalResults:[],notes:[],finalFails:0}),Pe=18e5,Fe=5;function Ie(e,t){return t-e.lastActive>Pe?{...e,session:e.session+1,lastActive:t}:{...e,lastActive:t}}var Le=e=>`${e.subskill}/${e.concept}`;function U(e,t,n){let r=e.attempts.filter(e=>e.sub===n&&!e.stale&&e.correct&&!e.told),i=0;for(let e=1;e<=5;e++){let n=r.filter(t=>t.level>=e&&(t.firstTry||e<=3));if(new Set(n.map(e=>e.qid)).size<2||!n.some(e=>e.unprompted))break;if(e===5){let e=n.some(e=>e.firstTry&&t.q.get(e.qid)?.edge),i=r.some(e=>t.q.get(e.qid)?.kind===`explain`);if(!e||!i)break}i=e}return i}function W(e,t){let n={};for(let r of t.subskills)n[r.id]=U(e,t,r.id);return n}function Re(e,t,n){let r=t.subskills.filter(e=>!n||e.branch===n);return r.length===0?0:r.reduce((n,r)=>n+U(e,t,r.id),0)/(r.length*5)}function ze(e,t,n){let r=U(e,t,n);return r===0?e:{...e,attempts:e.attempts.map(e=>e.sub===n&&e.level>=r&&!e.stale?{...e,stale:!0}:e)}}function Be(e,t){let n=W(e,t),r=t.subskills.filter(t=>n[t.id]<e.target);return(r.find(r=>r.prereqs.every(r=>!t.sub.has(r)||n[r]>=Math.min(3,e.target)))??r[0])?.id}var Ve=(e,t)=>t.subskills.every(n=>U(e,t,n.id)>=e.target);function He(e){let t=(t,n,r)=>{let i=[];if(t.length===0)return i;for(let a=0;a<n;a++){let o=t[Math.round(a*(t.length-1)/Math.max(1,n-1))],s=e.questions.filter(e=>e.subskill===o.id&&e.diagnostic).sort((e,t)=>e.level-t.level);if(s.length===0)continue;let c=n===1?0:a/(n-1),l=r?s[Math.min(s.length-1,Math.round(c*(s.length-1)))]:s[0];i.includes(l.id)||i.push(l.id)}return i},n=e.subskills.filter(e=>e.branch===`core`),r=e.subskills.filter(e=>e.branch===`ui`);return[...t(n,4,!0),...t(r,1,!1)]}function Ue(e,t){let n=He(t);return q({...e,phase:`diagnostic`,queue:n},t)}var We=(e,t)=>e.attempts.some(e=>e.qid===t&&e.correct&&e.firstTry&&!e.stale&&!e.told),G=(e,t)=>e.attempts.filter(e=>e.qid===t).length,Ge=(e,t)=>{let n=-1;for(let r of e.attempts)r.qid===t&&(n=Math.max(n,r.n));return n};function Ke(e,t,n,r,i){let a=t.questions.filter(e=>e.subskill===n&&!i.has(e.id));if(a.length===0)return;let o=e.attempts.slice(-3).map(e=>t.q.get(e.qid)?.kind),s=i=>{let a=G(e,i.id),s=We(e,i.id),c=Math.abs(i.level-r)*10;return s&&(c+=60),a>0&&!s&&(c+=8),o.includes(i.kind)&&(c+=2),e.n-Ge(e,i.id)<6&&a>0&&(c+=40),c+=(K(i.id)+e.n)%7/10,r<=2&&t.lessons.some(t=>t.subskill===n&&t.concept===i.concept&&!e.lessonsSeen.includes(t.id))&&(c-=3),c};return[...a].sort((e,t)=>s(e)-s(t))[0]}function K(e){let t=0;for(let n=0;n<e.length;n++)t=t*31+e.charCodeAt(n)|0;return Math.abs(t)}var qe=4;function Je(e,t){let n=Array.from({length:e},(e,t)=>t),r=t||1;for(let t=e-1;t>0;t--){r=r*0x41c64e6d+12345&0x7fffffff;let e=r%(t+1);[n[t],n[e]]=[n[e],n[t]]}return n}function Ye(e,t,n,r,i){return{qid:n,mode:r,tries:0,wrong:[],order:Je(t.q.get(n)?.choices?.length??0,K(n)+e.n*7919),...i?{lesson:i}:{}}}function q(e,t){if(e.phase===`diagnostic`||e.phase===`final`){let n=e.queue[0];return n?{...e,current:Ye(e,t,n,e.phase===`final`?`final`:`diagnostic`)}:Xe(e,t)}if(e.phase!==`learn`)return e;let n=W(e,t),r=e.focus&&n[e.focus]<e.target?e.focus:Be(e,t);if(!r)return{...e,current:void 0};let i=e.retest.find(t=>t.due<=e.n);if(i){let[n,a]=i.ck.split(`/`),o=t.questions.filter(e=>e.subskill===n&&e.concept===a&&!i.exclude.includes(e.id)).sort((t,n)=>G(e,t.id)-G(e,n.id)),s=e.retest.filter(e=>e!==i);if(o[0])return{...e,focus:r,retest:s,current:Ye(e,t,o[0].id,`retest`)};e={...e,retest:s}}if(e.n>0&&e.n%qe===0){let i=t.subskills.filter(t=>t.id!==r&&e.attempts.some(e=>e.sub===t.id&&e.mode!==`diagnostic`));if(i.length>0){let a=t=>Math.max(...e.attempts.filter(e=>e.sub===t).map(e=>e.n)),o=[...i].sort((e,t)=>a(e.id)-a(t.id))[0],s=Math.max(1,Math.min(5,n[o.id]||1)),c=Ke(e,t,o.id,s,new Set);if(c)return{...e,focus:r,current:Ye(e,t,c.id,`review`)}}}let a=Math.max(1,Math.min(5,n[r]+1+e.bias)),o=Ke(e,t,r,a,new Set);if(!o)return{...e,focus:r,current:void 0};let s=n[r]<=2?t.lessons.find(t=>t.subskill===o.subskill&&t.concept===o.concept&&!e.lessonsSeen.includes(t.id)):void 0;return{...e,focus:r,current:Ye(e,t,o.id,`learn`,s?.id)}}function Xe(e,t){if(e.phase===`diagnostic`)return{...e,phase:`placed`,queue:[],current:void 0,focus:Be(e,t)};let n=e.finalResults.length,r=e.finalResults.filter(e=>e.correct).length,i=e.finalResults[e.finalResults.length-1];if(n>0&&r/n>=.8&&i?.correct)return{...e,phase:`done`,current:void 0};let a={...e,phase:`learn`,queue:[],current:void 0,finalFails:e.finalFails+1};for(let n of e.finalResults)n.correct||(a=ze(a,t,t.q.get(n.qid).subskill));return q(a,t)}function Ze(e,t,n){return e.current?{...e,lessonsSeen:e.lessonsSeen.includes(t)?e.lessonsSeen:[...e.lessonsSeen,t],explained:{...e.explained,[n]:{n:e.n,session:e.session}},current:{...e.current,lesson:void 0}}:e}var Qe=2;function $e(e,t){let n=e.explained[t];return!n||n.session<e.session||e.n-n.n>=Fe}function J(e,t,n,r,i,a,o=!1){let s=e.current,c=Le(n),l={qid:n.id,sub:n.subskill,ck:c,level:n.level,ts:a,session:e.session,n:e.n,correct:r,firstTry:i,unprompted:r&&i&&$e(e,c),mode:s.mode,...o?{told:!0}:{}},u={...e,n:e.n+1,attempts:[...e.attempts,l],lastActive:a};return(!r||o)&&(u.explained={...u.explained,[c]:{n:u.n,session:u.session}},s.mode!==`diagnostic`&&(u.retest=[...u.retest.filter(e=>e.ck!==c),{ck:c,due:u.n+3,exclude:[n.id]}])),o||r&&i||s.mode!==`review`&&s.mode!==`final`||(u=ze(u,t,n.subskill)),(s.mode===`diagnostic`||s.mode===`final`)&&(u.queue=u.queue.slice(1),s.mode===`final`&&(u.finalResults=[...u.finalResults,{qid:n.id,correct:r&&i&&!o}])),u}function et(e,t,n,r){let i=e.current;if(!i||i.done)return{s:e,result:`reveal`};let a=t.q.get(i.qid),o=a.choices?.[n];if(!o)return{s:e,result:`reveal`};let s=i.tries+1;if(o.correct){let n=J(e,t,a,!0,s===1,r),o=it(n,a,s);return{s:{...n,current:{...i,tries:s,done:!0,outcome:`correct`,...o===void 0?{}:{devil:o}}},result:`correct`}}let c=o.probe?[...e.notes,`${a.id}: ${o.text}`].slice(-60):e.notes;return s>=(i.mode===`diagnostic`||i.mode===`final`?1:Qe)?{s:{...J({...e,notes:c},t,a,!1,s===1,r),current:{...i,tries:s,wrong:[...i.wrong,n],done:!0,outcome:`wrong`}},result:`reveal`}:{s:{...e,notes:c,current:{...i,tries:s,wrong:[...i.wrong,n]}},result:`probe`}}function tt(e,t,n){let r=e.current;return!r||r.done?e:{...J(e,t,t.q.get(r.qid),!1,!0,n),current:{...r,tries:r.tries+1,done:!0,outcome:`wrong`}}}function nt(e,t,n){let r=e.current;return!r||r.done?e:{...J(e,t,t.q.get(r.qid),!1,!1,n,!0),current:{...r,done:!0,outcome:`told`}}}function rt(e,t,n,r){let i=e.current;if(!i||i.done)return e;let a=t.q.get(i.qid),o=(a.rubric??[]).length>0&&n.length===(a.rubric??[]).length&&n.every(Boolean);return{...J(e,t,a,o,!0,r),current:{...i,tries:1,done:!0,outcome:o?`correct`:`wrong`}}}function it(e,t,n){if(n!==1||t.level<2||!t.choices||e.current?.mode===`diagnostic`||e.current?.mode===`final`||(K(t.id)+e.n)%5!=0)return;let r=t.choices.map((e,t)=>({ch:e,i:t})).filter(e=>!e.ch.correct);return r[(K(t.id)+e.n)%r.length]?.i}function at(e,t,n){let r=e.current;if(!r||r.devil===void 0)return e;if(n)return{...e,current:{...r,devil:void 0}};let i=e.attempts.slice(),a=i[i.length-1];a&&a.qid===r.qid&&(i[i.length-1]={...a,correct:!1,unprompted:!1});let o=t.q.get(r.qid),s=Le(o);return{...e,attempts:i,explained:{...e.explained,[s]:{n:e.n,session:e.session}},retest:[...e.retest.filter(e=>e.ck!==s),{ck:s,due:e.n+3,exclude:[o.id]}],current:{...r,devil:void 0,outcome:`wrong`}}}function ot(e,t){let n=[];for(let r of t.subskills){let i=t.questions.filter(e=>e.subskill===r.id&&e.level>=3&&e.kind!==`explain`).sort((t,n)=>G(e,t.id)-G(e,n.id)||n.level-t.level);i[0]&&n.push(i[0].id)}let r=t.questions.filter(e=>e.kind===`connect`&&!n.includes(e.id)).sort((t,n)=>n.level-t.level||G(e,t.id)-G(e,n.id))[0];return r&&n.push(r.id),n}function st(e,t){return q({...e,phase:`final`,queue:ot(e,t),finalResults:[]},t)}function ct(e,t,n){return q({...e,phase:`learn`,focus:n??e.focus??Be(e,t),current:void 0},t)}function lt(e,t,n){return e.phase===`diagnostic`||e.phase===`final`?e:q({...e,phase:`learn`,focus:n,current:void 0},t)}var ut=[`unaware`,`heard of it`,`can follow along`,`can do with help`,`can do independently`,`can teach it / edge cases`];function dt(e,t=10){let n=Math.round(Math.max(0,Math.min(1,e))*t);return`█`.repeat(n)+`░`.repeat(t-n)}function ft(e,t,n,r=18){let i=t.subskills.filter(e=>e.branch===n),a=Math.round(Re(e,t,n)*100),o=[`Topic: ${n===`core`?`Effect v4 core`:`effect/ui`}`.padEnd(r+4)+` ${dt(a/100)} ${a}%`,`─`.repeat(r+19)];for(let n of i){let i=U(e,t,n.id),a=n.title.length>r?n.title.slice(0,r-1)+`…`:n.title,s=n.id===e.focus?` ←`:i>=e.target?` ✓`:``;o.push(`${a.padEnd(r)} [${dt(i/5)}] ${i}/5${s}`)}return o.push(`─`.repeat(r+19)),o.join(`
`)}function pt(e,t){let n=W(e,t),r=[`EFFECT-TUTOR SAVE v1`,`overall: ${Math.round(Re(e,t)*100)}%  phase: ${e.phase}  target: ${e.target}/5`,...t.subskills.map(e=>`${e.id}: ${n[e.id]}/5`),`answered: ${e.n}  misconceptions noted: ${e.notes.length}`],i=JSON.stringify(e),a=typeof btoa==`function`?btoa(unescape(encodeURIComponent(i))):Buffer.from(i).toString(`base64`);return`${r.join(`
`)}\nSTATE:${a}`}function mt(e){let t=e.match(/STATE:([A-Za-z0-9+/=\s]+)/);if(t)try{let e=t[1].replace(/\s+/g,``),n=typeof atob==`function`?decodeURIComponent(escape(atob(e))):Buffer.from(e,`base64`).toString(),r=JSON.parse(n);return r&&r.v===1&&Array.isArray(r.attempts)?r:void 0}catch{return}}var ht=[1,3,7,15,30];function gt(e,t,n){let r=new Set(e.attempts.map(e=>e.sub));return t.terms.filter(e=>n||r.has(e.subskill))}function _t(e,t,n){let r=gt(e,t,n),i=e.drillN??0,a=e.vocab??{},o=r.filter(e=>(a[e.term]?.due??0)<=i);if(o.length!==0)return[...o].sort((e,t)=>(a[e.term]?.box??-1)-(a[t.term]?.box??-1)||(K(e.term)+i)%97-(K(t.term)+i)%97)[0]}function vt(e,t,n){let r=(e.drillN??0)+1,i=e.vocab??{},a=n?Math.min(4,(i[t]?.box??-1)+1):0;return{...e,drillN:r,vocab:{...i,[t]:{box:a,due:r+(n?ht[a]:1)}}}}var Y=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),yt=new Set(`import from export const let var function return yield async await if else for while of in new class extends interface type typeof keyof readonly as satisfies true false null undefined void never unknown any this throw try catch finally switch case default break continue implements static declare namespace`.split(` `)),bt=/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\b\d[\d_]*(?:\.\d+)?n?\b)|([A-Za-z_$][\w$]*)|(\s+)|([\s\S])/g;function xt(e){let t=``;for(let n of e.matchAll(bt)){let[e,r,i,a,o]=n;r?t+=`<span class="tk-c">${Y(e)}</span>`:i?t+=`<span class="tk-s">${Y(e)}</span>`:a?t+=`<span class="tk-n">${Y(e)}</span>`:o?yt.has(e)?t+=`<span class="tk-k">${e}</span>`:/^[A-Z]/.test(e)?t+=`<span class="tk-t">${e}</span>`:t+=Y(e):t+=Y(e)}return t}function St(e){return e.split(/(`[^`\n]+`)/g).map(e=>e.startsWith("`")&&e.endsWith("`")&&e.length>1?`<code>${Y(e.slice(1,-1))}</code>`:Y(e).replace(/\*\*([^*]+)\*\*/g,`<strong>$1</strong>`).replace(/(^|[^*\w])\*([^*\n]+)\*(?!\w)/g,`$1<em>$2</em>`)).join(``)}function X(e){let t=e.replace(/\r/g,``).split(`
`),n=[],r=[],i,a=!1,o=()=>{r.length&&n.push(`<p>${St(r.join(` `))}</p>`),r=[]},s=()=>{i&&n.push(`<${a?`ol`:`ul`}>${i.map(e=>`<li>${St(e)}</li>`).join(``)}</${a?`ol`:`ul`}>`),i=void 0};for(let e=0;e<t.length;e++){let c=t[e];if(c.trim().startsWith("```")){o(),s();let r=[];for(e++;e<t.length&&!t[e].trim().startsWith("```");)r.push(t[e++]);n.push(`<pre class="code"><code>${xt(r.join(`
`))}</code></pre>`);continue}let l=c.match(/^\s*(?:[-*]|(\d+)[.)])\s+(.*)$/);if(l){o();let e=l[1]!==void 0;i&&e!==a&&s(),a=e,i??=[],i.push(l[2])}else c.trim()===``?(o(),s()):i?i[i.length-1]+=` `+c.trim():r.push(c.trim())}return o(),s(),n.join(``)}var Ct=Symbol.for(`pv`),wt=0;Array.isArray;function Z(t,n,r,i,a,o){n||={};var s,c,l=n;if(`ref`in l&&typeof t!=`function`)for(c in l={},n)c==`ref`?s=n[c]:l[c]=n[c];var u={type:t,props:l,key:r,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Ct,__v:--wt,__i:-1,__u:0};return(a||o)&&(u.__source=a,u.__self=o),e.vnode&&e.vnode(u),u}var Q=Me(Object.values([I,L,oe])),Tt=`effect-tutor-v1`,Et=[`core`,`ui`].filter(e=>Q.subskills.some(t=>t.branch===e));function Dt(){try{let e=localStorage.getItem(Tt);if(e){let t=JSON.parse(e);if(t.v===1)return Ie(t,Date.now())}}catch{}return Ne(Date.now())}var $=({html:e,class:t})=>Z(`div`,{class:t,dangerouslySetInnerHTML:{__html:e}}),Ot=({code:e})=>Z(`pre`,{class:`code`,children:Z(`code`,{dangerouslySetInnerHTML:{__html:xt(e.replace(/\n+$/,``))}})});function kt(){let[e,t]=V(Dt),[n,r]=V(`main`),[i,a]=V(),[o,s]=V(),[c,l]=V(),u=Se(null);xe(()=>{localStorage.setItem(Tt,JSON.stringify(e))},[e]),xe(()=>{if(!o)return;let e=setTimeout(()=>s(void 0),1800);return()=>clearTimeout(e)},[o]);let d=e=>{r(e),window.scrollTo({top:0})},f=e=>{t(t=>{let n=W(t,Q),r=e(Ie(t,Date.now())),i=W(r,Q),a=Q.subskills.filter(e=>n[e.id]!==i[e.id]);if(a.length>0){let e=a[0].branch;l(a.map(e=>`${e.title}: ${n[e.id]} → ${i[e.id]}  (${ut[i[e.id]]})`).join(`
`)+`

`+ft(r,Q,e))}return r})},p=()=>{l(void 0),f(e=>q(e,Q)),window.scrollTo({top:0})},m=Q.questions.length===0;return Z(`div`,{class:`app`,ref:u,children:[Z(`header`,{class:`bar`,children:[Z(`button`,{class:`brand`,onClick:()=>d(`main`),children:`Effect Tutor`}),Z(`span`,{class:`pct`,children:[`overall `,Math.round(Re(e,Q)*100),`%`]})]}),Z(`main`,{children:[m&&Z(`p`,{class:`muted`,children:`No course content found.`}),!m&&n===`main`&&Z(At,{s:e,update:f,nextQ:p,mapAfter:c,openTerm:a,go:d,setToast:s}),n===`map`&&Z(Rt,{s:e,update:f,go:d}),n===`glossary`&&Z(Bt,{s:e,openTerm:a,update:f}),n===`save`&&Z(Ht,{s:e,setS:t,setToast:s,go:d})]}),Z(`nav`,{class:`dock`,children:[Z(`button`,{class:n===`main`?`on`:``,onClick:()=>d(`main`),children:`Learn`}),Z(`button`,{class:n===`map`?`on`:``,onClick:()=>d(`map`),children:`Map`}),Z(`button`,{class:n===`glossary`?`on`:``,onClick:()=>d(`glossary`),children:`Vocab`}),Z(`button`,{class:n===`save`?`on`:``,onClick:()=>d(`save`),children:`Save`})]}),i&&Z(Vt,{term:i,close:()=>a(void 0)}),o&&Z(`div`,{class:`toast`,children:o})]})}function At(e){let{s:t,update:n,go:r}=e;if(t.phase===`intro`)return Z(jt,{s:t,update:n});if(t.phase===`placed`)return Z(Mt,{s:t,update:n});if(t.phase===`done`)return Z(Nt,{s:t,update:n,go:r});if(!t.current)return t.phase===`learn`&&Ve(t,Q)?Z(`section`,{class:`card`,children:[Z(`h2`,{children:[`Every subskill is at `,t.target,`/5`]}),Z(`p`,{children:`The course ends with a mixed final assessment: one question per subskill and one integrative question. No hints.`}),Z(`button`,{class:`primary`,onClick:()=>n(e=>st(e,Q)),children:`Start the final assessment`})]}):Z(`section`,{class:`card`,children:[Z(`p`,{children:`Ready.`}),Z(`button`,{class:`primary`,onClick:()=>n(e=>q(e,Q)),children:`Next question`})]});let i=t.current;if(i.lesson){let t=Q.lessons.find(e=>e.id===i.lesson);if(t)return Z(Pt,{lesson:t,onDone:()=>n(e=>Ze(e,t.id,`${t.subskill}/${t.concept}`)),openTerm:e.openTerm})}return Z(Lt,{...e,cur:i})}function jt({s:e,update:t}){let n=Q.subskills.filter(e=>e.branch===`core`).length,r=Q.subskills.filter(e=>e.branch===`ui`).length;return Z(`section`,{class:`card intro`,children:[Z(`h1`,{children:`Effect v4, the Socratic way`}),Z(`p`,{children:`This tutor teaches by asking. You predict output, find flaws, and pick the right code. A wrong answer gets a narrower question, not the answer. Explanations come only after two tries, and the same idea comes back later from another angle.`}),Z(`ul`,{children:[Z(`li`,{children:[Z(`strong`,{children:n}),` core subskills (Effect, errors, services, resources, concurrency, data, Schema, streams, production) and `,Z(`strong`,{children:r}),` `,Z(`code`,{children:`effect/ui`}),` subskills.`]}),Z(`li`,{children:`Levels 0–5 per subskill are earned with 2+ independent checks, one of them unprompted recall.`}),Z(`li`,{children:`Reviews of earlier subskills come back without warning. A failed review lowers the level.`}),Z(`li`,{children:`Works offline. Progress stays on this device. Use Save to move it.`})]}),Z(`p`,{children:[`First, a short placement: `,He(Q).length,` questions, easy to hard, no hints. "I don't know" is a fine answer.`]}),Z(`div`,{class:`row`,children:Z(`label`,{class:`muted`,children:[`Target level`,` `,Z(`select`,{value:e.target,onChange:e=>t(t=>({...t,target:Number(e.target.value)})),children:[Z(`option`,{value:4,children:`4/5 independent`}),Z(`option`,{value:5,children:`5/5 full mastery`})]})]})}),Z(`button`,{class:`primary`,onClick:()=>t(e=>Ue(e,Q)),children:`Start the placement`})]})}function Mt({s:e,update:t}){let n=Be(e,Q);return Z(`section`,{class:`card`,children:[Z(`h2`,{children:[`Placement done: `,e.attempts.filter(e=>e.mode===`diagnostic`&&e.correct).length,`/`,e.attempts.filter(e=>e.mode===`diagnostic`).length]}),Z(`p`,{class:`muted`,children:`One correct answer is not two independent checks, so levels start low. They rise fast as you show it again.`}),Z(`pre`,{class:`map`,children:ft(e,Q,`core`)}),Z(`p`,{children:[`Proposed start: `,Z(`strong`,{children:Q.sub.get(n??``)?.title}),`.`]}),Z($,{class:`prose muted`,html:X(Q.sub.get(n??``)?.why??``)}),Z(`button`,{class:`primary`,onClick:()=>t(e=>ct(e,Q,n)),children:[`Start with `,Q.sub.get(n??``)?.title]}),Z(`p`,{class:`muted`,children:`Or pick another subskill on the Map tab.`})]})}function Nt({s:e,update:t,go:n}){let r=W(e,Q),i=[...Q.subskills].sort((e,t)=>r[e.id]-r[t.id]).slice(0,3);return Z(`section`,{class:`card`,children:[Z(`h2`,{children:`Course passed`}),Et.map(t=>Z(`pre`,{class:`map`,children:ft(e,Q,t)},t)),Z(`h3`,{children:`Weakest areas`}),Z(`ul`,{children:i.map(e=>Z(`li`,{children:[e.title,`: `,r[e.id],`/5`]},e.id))}),Z(`p`,{children:`Keep going: reviews continue, and you can raise the target to 5/5.`}),Z(`button`,{class:`primary`,onClick:()=>{t(e=>q({...e,phase:`learn`,target:5},Q)),n(`main`)},children:`Continue to 5/5`})]})}function Pt({lesson:e,onDone:t,openTerm:n}){let r=Q.sub.get(e.subskill),i=e.vocab.map(e=>Q.terms.find(t=>t.term===e)).filter(Boolean);return Z(`section`,{class:`card lesson`,children:[Z(`div`,{class:`kicker`,children:[`New material · `,r?.title]}),Z(`h2`,{children:e.title}),Z($,{class:`prose`,html:X(e.body)}),e.code&&Z(Ot,{code:e.code}),i.length>0&&Z(`div`,{class:`chips`,children:i.map(e=>Z(`button`,{class:`chip`,onClick:()=>n(e),children:e.term},e.term))}),Z(`div`,{class:`src`,children:e.source}),Z(`button`,{class:`primary`,onClick:t,children:`Got it — ask me`})]})}var Ft={predict:`Predict`,flaw:`Find the flaw`,apply:`Apply`,connect:`Connect`,explain:`Explain`,vocab:`Vocabulary`};function It(e){let t=`${e.prompt} ${e.explanation} ${e.code??``}`,n=new Set;return[...Q.terms].sort((t,n)=>Number(n.subskill===e.subskill)-Number(t.subskill===e.subskill)).filter(e=>{let r=e.term.split(/[\s(]/)[0];return r.length<=2||n.has(e.term)||!t.includes(r)?!1:(n.add(e.term),!0)}).slice(0,6)}function Lt(e){let{s:t,cur:n,update:r,nextQ:i,mapAfter:a,openTerm:o}=e,s=Q.q.get(n.qid),c=Q.sub.get(s.subskill),l=U(t,Q,s.subskill),u=n.mode===`diagnostic`||n.mode===`final`,d=n.wrong[n.wrong.length-1],f=!n.done&&d!==void 0?s.choices?.[d]?.probe:void 0,p=n.done&&n.devil===void 0,m=s.choices?.findIndex(e=>e.correct)??-1,[h,g]=V(``),[_,v]=V(!1),[b,x]=V([]);xe(()=>{g(``),v(!1),x((s.rubric??[]).map(()=>!1))},[n.qid,t.n]);let S=t.phase===`final`?t.finalResults.length:t.attempts.filter(e=>e.mode===`diagnostic`).length,C=t.phase===`diagnostic`||t.phase===`final`?`${S+ +!n.done}/${S+t.queue.length}`:void 0;return Z(`section`,{class:`card question`,children:[Z(`div`,{class:`kicker`,children:[n.mode===`diagnostic`?`Placement`:n.mode===`final`?`Final assessment`:c.title,C?` · ${C}`:` · ${l}/5`,Z(`span`,{class:`kind`,children:Ft[s.kind]})]}),n.mode===`retest`&&!n.done&&Z(`div`,{class:`note`,children:`Same idea as before, from a different angle.`}),u&&!n.done&&Z(`div`,{class:`note`,children:`No hints here. Answer what you know.`}),Z($,{class:`prose prompt`,html:X(s.prompt)}),s.code&&Z(Ot,{code:s.code}),s.kind!==`explain`&&Z(`div`,{class:`choices`,children:(n.order&&n.order.length===s.choices.length?n.order:s.choices.map((e,t)=>t)).map((e,t)=>{let i=s.choices[e],a=n.wrong.includes(e);return Z(`button`,{class:[`choice`,a?`wrong`:``,n.done&&i.correct&&p?`right`:``,n.done&&n.outcome===`correct`&&i.correct?`right`:``].join(` `),disabled:n.done||a,onClick:()=>r(t=>et(t,Q,e,Date.now()).s),children:[Z(`span`,{class:`letter`,children:`ABCDE`[t]}),Z($,{class:`ctext`,html:X(i.text)})]},e)})}),s.kind===`explain`&&!n.done&&Z(`div`,{class:`explain`,children:[Z(`textarea`,{rows:6,placeholder:`Write your answer in your own words first. Then compare.`,value:h,onInput:e=>g(e.target.value)}),_?Z(`div`,{class:`grade`,children:[Z(`h3`,{children:`Model answer`}),Z($,{class:`prose`,html:X(s.modelAnswer??``)}),Z(`h3`,{children:`Did your answer cover each point? Be strict.`}),(s.rubric??[]).map((e,t)=>Z(`label`,{class:`check`,children:[Z(`input`,{type:`checkbox`,checked:b[t]??!1,onChange:e=>x(n=>n.map((n,r)=>r===t?e.target.checked:n))}),Z(`span`,{dangerouslySetInnerHTML:{__html:X(e).replace(/^<p>|<\/p>$/g,``)}})]},t)),Z(`button`,{class:`primary`,onClick:()=>r(e=>rt(e,Q,b,Date.now())),children:`Submit my grade`})]}):Z(`button`,{class:`primary`,disabled:h.trim().length<15,onClick:()=>v(!0),children:`Compare with the model answer`})]}),f&&Z(`div`,{class:`probe`,children:[Z(`div`,{class:`probe-h`,children:`Not quite. Think about this:`}),Z($,{class:`prose`,html:X(f)}),Z(`div`,{class:`muted`,children:`Pick again.`})]}),n.done&&n.devil!==void 0&&Z(`div`,{class:`devil`,children:[Z(`div`,{class:`probe-h`,children:`Are you sure?`}),Z(`p`,{children:`Someone argues the answer is:`}),Z($,{class:`prose quote`,html:X(s.choices[n.devil].text)}),Z(`p`,{children:`Defend your answer, or switch?`}),Z(`div`,{class:`row`,children:[Z(`button`,{class:`primary`,onClick:()=>r(e=>at(e,Q,!0)),children:`I stick with my answer`}),Z(`button`,{onClick:()=>r(e=>at(e,Q,!1)),children:`Switch`})]})]}),!n.done&&Z(`div`,{class:`row actions`,children:[s.kind!==`explain`&&Z(`button`,{class:`ghost`,onClick:()=>r(e=>tt(e,Q,Date.now())),children:`I don't know`}),!u&&Z(`button`,{class:`ghost`,onClick:()=>r(e=>nt(e,Q,Date.now())),children:`Just tell me`}),!u&&Z(y,{children:[Z(`button`,{class:`ghost`,onClick:()=>{r(e=>({...e,bias:Math.max(-1,e.bias-1)})),e.setToast(`Easier: next questions`)},children:`Easier`}),Z(`button`,{class:`ghost`,onClick:()=>{r(e=>({...e,bias:Math.min(1,e.bias+1)})),e.setToast(`Harder: next questions`)},children:`Harder`})]})]}),p&&Z(`div`,{class:`feedback ${n.outcome}`,children:[Z(`div`,{class:`verdict`,children:n.mode===`diagnostic`?`Noted.`:n.outcome===`correct`?`Correct.`:n.outcome===`told`?`Here is the answer.`:`Not this time.`}),!u||n.mode===`final`?Z(y,{children:[n.outcome!==`correct`&&m>=0&&Z(`div`,{class:`answer`,children:[`Answer: `,Z($,{class:`inline`,html:X(s.choices[m].text)})]}),n.mode!==`final`&&Z($,{class:`prose`,html:X(s.explanation)}),n.mode!==`final`&&n.outcome!==`correct`&&Z(`div`,{class:`muted`,children:`You will see this idea again soon, from a different angle.`})]}):Z(`div`,{class:`muted`,children:`No feedback during placement. Teaching starts after it.`}),n.mode!==`diagnostic`&&n.mode!==`final`&&Z(y,{children:[It(s).length>0&&Z(`div`,{class:`chips`,children:It(s).map(e=>Z(`button`,{class:`chip`,onClick:()=>o(e),children:e.term},e.term))}),Z(`div`,{class:`src`,children:s.source})]}),a&&Z(`pre`,{class:`map level-change`,children:a}),Z(`button`,{class:`primary`,onClick:i,children:`Next`})]})]})}function Rt({s:e,update:t,go:n}){let r=W(e,Q),i=e.phase===`diagnostic`||e.phase===`final`||e.phase===`intro`;return Z(`section`,{class:`card`,children:[Z(`h2`,{children:`Skill map`}),Et.map(t=>Z(`pre`,{class:`map`,children:ft(e,Q,t)},t)),Z(`details`,{children:[Z(`summary`,{children:`Levels`}),Z(`ol`,{start:0,class:`levels`,children:ut.map((e,t)=>Z(`li`,{children:[t,` `,e]},t))})]}),Z(`h3`,{children:`Focus`}),i&&Z(`p`,{class:`muted`,children:[`Finish the `,e.phase===`final`?`final assessment`:`placement`,` first.`]}),Z(`div`,{class:`subs`,children:Q.subskills.map(a=>Z(`button`,{class:`sub ${a.id===e.focus?`on`:``}`,disabled:i,onClick:()=>{t(e=>lt(e,Q,a.id)),n(`main`)},children:[Z(`span`,{class:`sub-t`,children:[a.branch===`ui`?`ui · `:``,a.title]}),Z(`span`,{class:`sub-l`,children:[r[a.id],`/5`]}),Z(`span`,{class:`sub-w`,dangerouslySetInnerHTML:{__html:X(a.why).replace(/^<p>|<\/p>$/g,``)}})]},a.id))}),Z(`h3`,{children:`Target`}),Z(`div`,{class:`row`,children:[4,5].map(n=>Z(`button`,{class:e.target===n?`primary`:``,onClick:()=>t(e=>({...e,target:n})),children:[n,`/5`]},n))}),Ve(e,Q)&&e.phase===`learn`&&Z(`button`,{class:`primary`,onClick:()=>{t(e=>st(e,Q)),n(`main`)},children:`Final assessment`}),e.notes.length>0&&Z(`details`,{children:[Z(`summary`,{children:[`Misconceptions you showed (`,e.notes.length,`)`]}),Z(`ul`,{class:`notes`,children:e.notes.slice(-15).reverse().map((e,t)=>Z(`li`,{children:e},t))})]})]})}function zt({s:e,update:t,all:n,stop:r}){let[i,a]=V(!1),o=_t(e,Q,n),s=gt(e,Q,n),c=e.vocab??{},l=s.filter(e=>(c[e.term]?.box??-1)>=3).length;if(!o)return Z(`section`,{class:`card`,children:[Z(`h2`,{children:`Vocabulary drill`}),Z(`p`,{children:s.length===0?`Start a subskill first, or tick Show all.`:`Nothing due. Come back after more questions.`}),Z(`button`,{class:`primary`,onClick:r,children:`Back to the list`})]});let u=e=>{a(!1),t(t=>vt(t,o.term,e))};return Z(`section`,{class:`card drill`,children:[Z(`div`,{class:`kicker`,children:[`Vocabulary drill · `,l,`/`,s.length,` strong`,Z(`span`,{class:`kind`,children:Q.sub.get(o.subskill)?.title})]}),Z(`h2`,{children:Z(`code`,{class:`big`,children:o.term})}),i?Z(y,{children:[Z($,{class:`prose`,html:X(o.definition)}),o.bridge&&Z(`div`,{class:`bridge`,children:[Z(`span`,{class:`kicker`,children:`You already know`}),Z($,{class:`prose`,html:X(o.bridge)})]}),o.example&&Z(Ot,{code:o.example}),Z(`div`,{class:`row`,children:[Z(`button`,{onClick:()=>u(!1),children:`Didn't know`}),Z(`button`,{class:`primary`,onClick:()=>u(!0),children:`Knew it`})]})]}):Z(y,{children:[Z(`p`,{class:`muted`,children:`Say what it means, and where you would use it. Then reveal.`}),Z(`button`,{class:`primary`,onClick:()=>a(!0),children:`Reveal`})]}),Z(`button`,{class:`ghost`,onClick:r,children:`Stop drill`})]})}function Bt({s:e,openTerm:t,update:n}){let[r,i]=V(``),[a,o]=V(!1),[s,c]=V(!1),l=new Set(e.attempts.map(e=>e.sub)),u=Ce(()=>{let e=r.trim().toLowerCase();return Q.terms.filter(t=>(a||l.has(t.subskill)||e)&&(!e||t.term.toLowerCase().includes(e)||t.definition.toLowerCase().includes(e)))},[r,a,e.n]);return s?Z(zt,{s:e,update:n,all:a,stop:()=>c(!1)}):Z(`section`,{class:`card`,children:[Z(`h2`,{children:`Vocabulary`}),Z(`input`,{class:`search`,placeholder:`Search ${Q.terms.length} terms`,value:r,onInput:e=>i(e.target.value)}),Z(`button`,{class:`primary`,onClick:()=>c(!0),children:[`Drill vocabulary (`,gt(e,Q,a).length,`)`]}),Z(`label`,{class:`check`,children:[Z(`input`,{type:`checkbox`,checked:a,onChange:e=>o(e.target.checked)}),` Show all, not only subskills you have started`]}),u.length===0&&Z(`p`,{class:`muted`,children:`Terms appear here as you start subskills.`}),Q.subskills.map(e=>{let n=u.filter(t=>t.subskill===e.id);return n.length===0?null:Z(`div`,{class:`gsec`,children:[Z(`h3`,{children:e.title}),n.map(e=>Z(`button`,{class:`gterm`,onClick:()=>t(e),children:[Z(`code`,{children:e.term}),Z(`span`,{dangerouslySetInnerHTML:{__html:X(e.definition).replace(/^<p>|<\/p>$/g,``)}})]},e.term))]},e.id)})]})}function Vt({term:e,close:t}){return Z(`div`,{class:`sheet-bg`,onClick:t,children:Z(`div`,{class:`sheet`,onClick:e=>e.stopPropagation(),children:[Z(`h3`,{children:Z(`code`,{children:e.term})}),Z($,{class:`prose`,html:X(e.definition)}),e.bridge&&Z(`div`,{class:`bridge`,children:[Z(`span`,{class:`kicker`,children:`You already know`}),Z($,{class:`prose`,html:X(e.bridge)})]}),e.example&&Z(Ot,{code:e.example}),Z(`div`,{class:`src`,children:e.source}),Z(`button`,{class:`primary`,onClick:t,children:`Close`})]})})}function Ht({s:e,setS:t,setToast:n,go:r}){let i=pt(e,Q),[a,o]=V(``);return Z(`section`,{class:`card`,children:[Z(`h2`,{children:`Save state`}),Z(`p`,{class:`muted`,children:`Paste this block into the tutor on another device to resume, or keep it as a backup.`}),Z(`textarea`,{class:`saveblock`,readOnly:!0,rows:8,value:i,onFocus:e=>e.target.select()}),Z(`div`,{class:`row`,children:[Z(`button`,{class:`primary`,onClick:async()=>{try{await navigator.clipboard.writeText(i),n(`Copied`)}catch{n(`Copy failed: select the text`)}},children:`Copy`}),Z(`a`,{class:`button`,download:`effect-tutor-save.txt`,href:`data:text/plain;charset=utf-8,${encodeURIComponent(i)}`,children:`Download`})]}),Z(`h2`,{children:`Resume from`}),Z(`textarea`,{rows:4,placeholder:`Paste a save block`,value:a,onInput:e=>o(e.target.value)}),Z(`button`,{onClick:()=>{let e=mt(a);if(!e)return n(`That is not a valid save block`);t(Ie(e,Date.now())),n(`Restored`),r(`main`)},children:`Restore`}),Z(`h2`,{children:`Reset`}),Z(`button`,{class:`danger`,onClick:()=>{confirm(`Delete all progress on this device?`)&&(t(Ne(Date.now())),r(`main`))},children:`Reset all progress`}),Z(`p`,{class:`muted small`,children:[`Content: `,Q.subskills.length,` subskills · `,Q.questions.length,` questions · `,Q.lessons.length,` lessons ·`,` `,Q.terms.length,` terms. Built against effect@4.2.0.`]})]})}F(Z(kt,{}),document.getElementById(`root`));