import{H as e,L as t,an as n,gn as r,in as i,yn as a}from"./DZo3dYLJ.js";var o=Error.captureStackTrace,s=class e extends Error{name;code;docs;fix;sources;data;get why(){return this.message}constructor(t,n=e){super(t.why,{cause:t.cause}),this.code=this.name=t.code,this.fix=t.fix,this.docs=t.docs,this.sources=t.sources,this.data=t.data,o?.(this,n)}toJSON(){return{name:this.name,why:this.why,fix:this.fix,docs:this.docs,sources:this.sources,cause:this.cause,data:this.data,stack:this.stack}}};function c(e,t){return typeof e==`string`?`${e}/${t.toLowerCase()}`:e?.(t)}function l(e={}){let{docsBase:t,reporters:n=[]}=e;return new Proxy({},{get(e,r){if(typeof r!=`string`)return;let i=(e={},a={})=>{let o=c(t,r),l=new s({code:r,why:o??``,docs:o,cause:e.cause,sources:e.sources},i);for(let e of n)e(l,a);return l};return i}})}function u(e){return`https://nuxt.com/docs/4.x/errors/${e.replace(`NUXT_`,``).toLowerCase()}`}var d=[e=>{console.error(`[${e.name}]`)}],f=l({docsBase:u,reporters:d}),p=globalThis.__nuxt_app_ctx__||={};function m(e){return p[e]||=(()=>{let e;return{use:()=>{if(e===void 0)throw Error(`Context is not available`);return e},tryUse:()=>e??null,set:t=>{e=t},unset:()=>{e=void 0},call:(t,n)=>(e=t,n()),callAsync:(t,n)=>(e=t,Promise.resolve(n()))}})()}function h(e,t){return m(e)}function g(e,t={},n){for(let r in e){let i=e[r],a=n?`${n}:${r}`:r;typeof i==`object`&&i?g(i,t,a):typeof i==`function`&&(t[a]=i)}return t}var _=(()=>{if(console.createTask)return console.createTask;let e={run:e=>e()};return()=>e})();function v(e,t,n,r){for(let i=n;i<e.length;i+=1)try{let n=r?r.run(()=>e[i](...t)):e[i](...t);if(n&&typeof n.then==`function`)return Promise.resolve(n).then(()=>v(e,t,i+1,r))}catch(e){return Promise.reject(e)}}function y(e,t,n){if(e.length>0)return v(e,t,0,_(n))}function b(e,t,n){if(e.length>0){let r=_(n);return Promise.all(e.map(e=>r.run(()=>e(...t))))}}function x(e,t){for(let n of[...e])n(t)}var S=class{_hooks;_before;_after;_deprecatedHooks;_deprecatedMessages;constructor(){this._hooks={},this._before=void 0,this._after=void 0,this._deprecatedMessages=void 0,this._deprecatedHooks={},this.hook=this.hook.bind(this),this.callHook=this.callHook.bind(this),this.callHookWith=this.callHookWith.bind(this)}hook(e,t,n={}){if(!e||typeof t!=`function`)return()=>{};let r=e,i;for(;this._deprecatedHooks[e];)i=this._deprecatedHooks[e],e=i.to;if(i&&!n.allowDeprecated){let e=i.message;e||=`${r} hook has been deprecated`+(i.to?`, please use ${i.to}`:``),this._deprecatedMessages||=new Set,this._deprecatedMessages.has(e)||(console.warn(e),this._deprecatedMessages.add(e))}if(!t.name)try{Object.defineProperty(t,"name",{get:()=>`_`+e.replace(/\W+/g,`_`)+`_hook_cb`,configurable:!0})}catch{}return this._hooks[e]=this._hooks[e]||[],this._hooks[e].push(t),()=>{t&&=(this.removeHook(e,t),void 0)}}hookOnce(e,t){let n,r=(...e)=>(typeof n==`function`&&n(),n=void 0,r=void 0,t(...e));return n=this.hook(e,r),n}removeHook(e,t){let n=this._hooks[e];if(n){let r=n.indexOf(t);r!==-1&&n.splice(r,1),n.length===0&&(this._hooks[e]=void 0)}}clearHook(e){this._hooks[e]=void 0}deprecateHook(e,t){this._deprecatedHooks[e]=typeof t==`string`?{to:t}:t;let n=this._hooks[e]||[];this._hooks[e]=void 0;for(let t of n)this.hook(e,t)}deprecateHooks(e){for(let t in e)this.deprecateHook(t,e[t])}addHooks(e){let t=g(e),n=Object.keys(t).map(e=>this.hook(e,t[e]));return()=>{for(let e of n)e();n.length=0}}removeHooks(e){let t=g(e);for(let e in t)this.removeHook(e,t[e])}removeAllHooks(){this._hooks={}}callHook(e,...t){return this.callHookWith(y,e,t)}callHookParallel(e,...t){return this.callHookWith(b,e,t)}callHookWith(e,t,n){let r=this._before||this._after?{name:t,args:n,context:{}}:void 0;this._before&&x(this._before,r);let i=e(this._hooks[t]?[...this._hooks[t]]:[],n,t);return i instanceof Promise?i.finally(()=>{this._after&&r&&x(this._after,r)}):(this._after&&r&&x(this._after,r),i)}beforeEach(e){return this._before=this._before||[],this._before.push(e),()=>{if(this._before!==void 0){let t=this._before.indexOf(e);t!==-1&&this._before.splice(t,1)}}}afterEach(e){return this._after=this._after||[],this._after.push(e),()=>{if(this._after!==void 0){let t=this._after.indexOf(e);t!==-1&&this._after.splice(t,1)}}}};function C(){return new S}var w={meta:[{charset:`utf-8`},{name:`viewport`,content:`width=device-width, initial-scale=1, viewport-fit=cover`},{name:`description`,content:`lvxi个人博客网站，学习、工作、生活`},{name:`format-detection`,content:`telephone=no`},{name:`referrer`,content:`no-referrer-when-downgrade`}],link:[{rel:`alternate`,type:`application/rss+xml`,title:`Lvxi RSS`,href:`/rss.xml`},{rel:`preconnect`,href:`https://busuanzi.ibruce.info`,crossorigin:`anonymous`},{rel:`dns-prefetch`,href:`https://busuanzi.ibruce.info`},{rel:`dns-prefetch`,href:`https://giscus.app`}],style:[{key:`theme-first-paint`,innerHTML:`:root{
  --ui-text-dimmed:var(--ui-color-neutral-400);
  --ui-text-muted:var(--ui-color-neutral-500);
  --ui-text-toned:var(--ui-color-neutral-600);
  --ui-text:var(--ui-color-neutral-700);
  --ui-text-highlighted:var(--ui-color-neutral-900);
  --ui-text-inverted:#fff;
  --ui-bg:#fff;
  --ui-bg-muted:var(--ui-color-neutral-50);
  --ui-bg-elevated:var(--ui-color-neutral-100);
  --ui-bg-accented:var(--ui-color-neutral-200);
  --ui-bg-inverted:var(--ui-color-neutral-900);
  --ui-border:var(--ui-color-neutral-200);
  --ui-border-muted:var(--ui-color-neutral-200);
  --ui-border-accented:var(--ui-color-neutral-300);
  --ui-border-inverted:var(--ui-color-neutral-900);
  --ui-primary:var(--ui-color-primary-500);
}
.dark{
  --ui-text-dimmed:var(--ui-color-neutral-500);
  --ui-text-muted:var(--ui-color-neutral-400);
  --ui-text-toned:var(--ui-color-neutral-300);
  --ui-text:var(--ui-color-neutral-200);
  --ui-text-highlighted:#fff;
  --ui-text-inverted:var(--ui-color-neutral-900);
  --ui-bg:var(--ui-color-neutral-900);
  --ui-bg-muted:var(--ui-color-neutral-800);
  --ui-bg-elevated:var(--ui-color-neutral-800);
  --ui-bg-accented:var(--ui-color-neutral-700);
  --ui-bg-inverted:#fff;
  --ui-border:var(--ui-color-neutral-800);
  --ui-border-muted:var(--ui-color-neutral-700);
  --ui-border-accented:var(--ui-color-neutral-700);
  --ui-border-inverted:#fff;
  --ui-primary:var(--ui-color-primary-500);
}
html{color-scheme:light}
html.dark{color-scheme:dark}`}],script:[{key:`viewport`,innerHTML:`(function(){var d=document.documentElement;d.dataset.viewport=d.clientWidth<=768?'mobile':'desktop';d.dataset.viewportReady='1';})();`,tagPriority:`critical`},{key:`background-effect`,innerHTML:`(()=>{
  const root=document.documentElement,
    allowed={"light":["none","glow","particles","paper","waves","bubbles","bokeh","caustics","iridescence","relief","sweep","ripple"],"dark":["none","starfield","aurora","fireflies","meteors","nebula","grid","prism","contours","circuit","gravity","raster","ink","lattice"]},
    pick=(value,mode)=>Array.isArray(allowed[mode])&&allowed[mode].includes(value)?value:'none';
  let saved=null;
  try{
    const raw=localStorage.getItem("blog:background-effect:v1");
    saved=raw?JSON.parse(raw):null;
  }catch{}
  // 存储读取 / 解析失败也要显式写 none，和 parseBackgroundEffects 的回落保持逐字段一致
  root.dataset.bgLight=pick(saved&&saved.light,'light');
  root.dataset.bgDark=pick(saved&&saved.dark,'dark');
  let motion='on';
  try{
    if(localStorage.getItem("blog:background-motion:v1")==='off') motion='off';
  }catch{}
  root.dataset.bgMotion=motion;
})();`,tagPriority:`critical`},{key:`reading-settings`,innerHTML:`(()=>{try{
  const saved=JSON.parse(localStorage.getItem("blog-reading-settings")||'null');
  if(!saved||typeof saved!=='object')return;
  const root=document.documentElement,path=location.pathname,prefix="/posts/";
  const clamp=(v,lo,hi,g)=>typeof v==='number'&&isFinite(v)&&v>0?Math.round(Math.min(hi,Math.max(lo,v))*g)/g:null;
  const typo=(k,v,u)=>{if(v)root.style.setProperty(k,String(v)+(u||''));else root.style.removeProperty(k)};
  root.style.setProperty("--post-font-scale",String(clamp(saved.fontScale,0.9,1.4,10)||1));
  typo("--post-line-height",clamp(saved.lineHeight,1.4,2.2,20));
  typo("--post-letter-spacing",clamp(saved.letterSpacing,0,0.1,100),'em');
  typo("--post-content-width",clamp(saved.contentWidth,44,64,0.5));
  root.classList.toggle("font-serif",saved.fontFamily==='serif');
  root.classList.toggle("focus-mode",saved.focusMode===true&&path.startsWith(prefix)&&path.length>prefix.length);
  root.classList.toggle("img-dim",saved.imageDim===true);
}catch{}})();`,tagPriority:`critical`},{key:`theme-first-paint`,innerHTML:`(()=>{
  var names=["red","orange","amber","yellow","lime","green","emerald","teal","cyan","sky","blue","indigo","violet","purple","fuchsia","pink","rose"],
    neutrals=["slate","gray","zinc","neutral","stone"],
    swatches={"red":"#ef4444","orange":"#f97316","amber":"#f59e0b","yellow":"#eab308","lime":"#84cc16","green":"#22c55e","emerald":"#10b981","teal":"#14b8a6","cyan":"#06b6d4","sky":"#0ea5e9","blue":"#3b82f6","indigo":"#6366f1","violet":"#8b5cf6","purple":"#a855f7","fuchsia":"#d946ef","pink":"#ec4899","rose":"#f43f5e"},
    fallbacks={"red":{"50":"oklch(97.1% 0.013 17.38)","100":"oklch(93.6% 0.032 17.717)","200":"oklch(88.5% 0.062 18.334)","300":"oklch(80.8% 0.114 19.571)","400":"oklch(70.4% 0.191 22.216)","500":"oklch(63.7% 0.237 25.331)","600":"oklch(57.7% 0.245 27.325)","700":"oklch(50.5% 0.213 27.518)","800":"oklch(44.4% 0.177 26.899)","900":"oklch(39.6% 0.141 25.723)","950":"oklch(25.8% 0.092 26.042)"},"orange":{"50":"oklch(98% 0.016 73.684)","100":"oklch(95.4% 0.038 75.164)","200":"oklch(90.1% 0.076 70.697)","300":"oklch(83.7% 0.128 66.29)","400":"oklch(75% 0.183 55.934)","500":"oklch(70.5% 0.213 47.604)","600":"oklch(64.6% 0.222 41.116)","700":"oklch(55.3% 0.195 38.402)","800":"oklch(47% 0.157 37.304)","900":"oklch(40.8% 0.123 38.172)","950":"oklch(26.6% 0.079 36.259)"},"amber":{"50":"oklch(98.7% 0.022 95.277)","100":"oklch(96.2% 0.059 95.617)","200":"oklch(92.4% 0.12 95.746)","300":"oklch(87.9% 0.169 91.605)","400":"oklch(82.8% 0.189 84.429)","500":"oklch(76.9% 0.188 70.08)","600":"oklch(66.6% 0.179 58.318)","700":"oklch(55.5% 0.163 48.998)","800":"oklch(47.3% 0.137 46.201)","900":"oklch(41.4% 0.112 45.904)","950":"oklch(27.9% 0.077 45.635)"},"yellow":{"50":"oklch(98.7% 0.026 102.212)","100":"oklch(97.3% 0.071 103.193)","200":"oklch(94.5% 0.129 101.54)","300":"oklch(90.5% 0.182 98.111)","400":"oklch(85.2% 0.199 91.936)","500":"oklch(79.5% 0.184 86.047)","600":"oklch(68.1% 0.162 75.834)","700":"oklch(55.4% 0.135 66.442)","800":"oklch(47.6% 0.114 61.907)","900":"oklch(42.1% 0.095 57.708)","950":"oklch(28.6% 0.066 53.813)"},"lime":{"50":"oklch(98.6% 0.031 120.757)","100":"oklch(96.7% 0.067 122.328)","200":"oklch(93.8% 0.127 124.321)","300":"oklch(89.7% 0.196 126.665)","400":"oklch(84.1% 0.238 128.85)","500":"oklch(76.8% 0.233 130.85)","600":"oklch(64.8% 0.2 131.684)","700":"oklch(53.2% 0.157 131.589)","800":"oklch(45.3% 0.124 130.933)","900":"oklch(40.5% 0.101 131.063)","950":"oklch(27.4% 0.072 132.109)"},"green":{"50":"oklch(98.2% 0.018 155.826)","100":"oklch(96.2% 0.044 156.743)","200":"oklch(92.5% 0.084 155.995)","300":"oklch(87.1% 0.15 154.449)","400":"oklch(79.2% 0.209 151.711)","500":"oklch(72.3% 0.219 149.579)","600":"oklch(62.7% 0.194 149.214)","700":"oklch(52.7% 0.154 150.069)","800":"oklch(44.8% 0.119 151.328)","900":"oklch(39.3% 0.095 152.535)","950":"oklch(26.6% 0.065 152.934)"},"emerald":{"50":"oklch(97.9% 0.021 166.113)","100":"oklch(95% 0.052 163.051)","200":"oklch(90.5% 0.093 164.15)","300":"oklch(84.5% 0.143 164.978)","400":"oklch(76.5% 0.177 163.223)","500":"oklch(69.6% 0.17 162.48)","600":"oklch(59.6% 0.145 163.225)","700":"oklch(50.8% 0.118 165.612)","800":"oklch(43.2% 0.095 166.913)","900":"oklch(37.8% 0.077 168.94)","950":"oklch(26.2% 0.051 172.552)"},"teal":{"50":"oklch(98.4% 0.014 180.72)","100":"oklch(95.3% 0.051 180.801)","200":"oklch(91% 0.096 180.426)","300":"oklch(85.5% 0.138 181.071)","400":"oklch(77.7% 0.152 181.912)","500":"oklch(70.4% 0.14 182.503)","600":"oklch(60% 0.118 184.704)","700":"oklch(51.1% 0.096 186.391)","800":"oklch(43.7% 0.078 188.216)","900":"oklch(38.6% 0.063 188.416)","950":"oklch(27.7% 0.046 192.524)"},"cyan":{"50":"oklch(98.4% 0.019 200.873)","100":"oklch(95.6% 0.045 203.388)","200":"oklch(91.7% 0.08 205.041)","300":"oklch(86.5% 0.127 207.078)","400":"oklch(78.9% 0.154 211.53)","500":"oklch(71.5% 0.143 215.221)","600":"oklch(60.9% 0.126 221.723)","700":"oklch(52% 0.105 223.128)","800":"oklch(45% 0.085 224.283)","900":"oklch(39.8% 0.07 227.392)","950":"oklch(30.2% 0.056 229.695)"},"sky":{"50":"oklch(97.7% 0.013 236.62)","100":"oklch(95.1% 0.026 236.824)","200":"oklch(90.1% 0.058 230.902)","300":"oklch(82.8% 0.111 230.318)","400":"oklch(74.6% 0.16 232.661)","500":"oklch(68.5% 0.169 237.323)","600":"oklch(58.8% 0.158 241.966)","700":"oklch(50% 0.134 242.749)","800":"oklch(44.3% 0.11 240.79)","900":"oklch(39.1% 0.09 240.876)","950":"oklch(29.3% 0.066 243.157)"},"blue":{"50":"oklch(97% 0.014 254.604)","100":"oklch(93.2% 0.032 255.585)","200":"oklch(88.2% 0.059 254.128)","300":"oklch(80.9% 0.105 251.813)","400":"oklch(70.7% 0.165 254.624)","500":"oklch(62.3% 0.214 259.815)","600":"oklch(54.6% 0.245 262.881)","700":"oklch(48.8% 0.243 264.376)","800":"oklch(42.4% 0.199 265.638)","900":"oklch(37.9% 0.146 265.522)","950":"oklch(28.2% 0.091 267.935)"},"indigo":{"50":"oklch(96.2% 0.018 272.314)","100":"oklch(93% 0.034 272.788)","200":"oklch(87% 0.065 274.039)","300":"oklch(78.5% 0.115 274.713)","400":"oklch(67.3% 0.182 276.935)","500":"oklch(58.5% 0.233 277.117)","600":"oklch(51.1% 0.262 276.966)","700":"oklch(45.7% 0.24 277.023)","800":"oklch(39.8% 0.195 277.366)","900":"oklch(35.9% 0.144 278.697)","950":"oklch(25.7% 0.09 281.288)"},"violet":{"50":"oklch(96.9% 0.016 293.756)","100":"oklch(94.3% 0.029 294.588)","200":"oklch(89.4% 0.057 293.283)","300":"oklch(81.1% 0.111 293.571)","400":"oklch(70.2% 0.183 293.541)","500":"oklch(60.6% 0.25 292.717)","600":"oklch(54.1% 0.281 293.009)","700":"oklch(49.1% 0.27 292.581)","800":"oklch(43.2% 0.232 292.759)","900":"oklch(38% 0.189 293.745)","950":"oklch(28.3% 0.141 291.089)"},"purple":{"50":"oklch(97.7% 0.014 308.299)","100":"oklch(94.6% 0.033 307.174)","200":"oklch(90.2% 0.063 306.703)","300":"oklch(82.7% 0.119 306.383)","400":"oklch(71.4% 0.203 305.504)","500":"oklch(62.7% 0.265 303.9)","600":"oklch(55.8% 0.288 302.321)","700":"oklch(49.6% 0.265 301.924)","800":"oklch(43.8% 0.218 303.724)","900":"oklch(38.1% 0.176 304.987)","950":"oklch(29.1% 0.149 302.717)"},"fuchsia":{"50":"oklch(97.7% 0.017 320.058)","100":"oklch(95.2% 0.037 318.852)","200":"oklch(90.3% 0.076 319.62)","300":"oklch(83.3% 0.145 321.434)","400":"oklch(74% 0.238 322.16)","500":"oklch(66.7% 0.295 322.15)","600":"oklch(59.1% 0.293 322.896)","700":"oklch(51.8% 0.253 323.949)","800":"oklch(45.2% 0.211 324.591)","900":"oklch(40.1% 0.17 325.612)","950":"oklch(29.3% 0.136 325.661)"},"pink":{"50":"oklch(97.1% 0.014 343.198)","100":"oklch(94.8% 0.028 342.258)","200":"oklch(89.9% 0.061 343.231)","300":"oklch(82.3% 0.12 346.018)","400":"oklch(71.8% 0.202 349.761)","500":"oklch(65.6% 0.241 354.308)","600":"oklch(59.2% 0.249 0.584)","700":"oklch(52.5% 0.223 3.958)","800":"oklch(45.9% 0.187 3.815)","900":"oklch(40.8% 0.153 2.432)","950":"oklch(28.4% 0.109 3.907)"},"rose":{"50":"oklch(96.9% 0.015 12.422)","100":"oklch(94.1% 0.03 12.58)","200":"oklch(89.2% 0.058 10.001)","300":"oklch(81% 0.117 11.638)","400":"oklch(71.2% 0.194 13.428)","500":"oklch(64.5% 0.246 16.439)","600":"oklch(58.6% 0.253 17.585)","700":"oklch(51.4% 0.222 16.935)","800":"oklch(45.5% 0.188 13.697)","900":"oklch(41% 0.159 10.272)","950":"oklch(27.1% 0.105 12.094)"},"slate":{"50":"oklch(98.4% 0.003 247.858)","100":"oklch(96.8% 0.007 247.896)","200":"oklch(92.9% 0.013 255.508)","300":"oklch(86.9% 0.022 252.894)","400":"oklch(70.4% 0.04 256.788)","500":"oklch(55.4% 0.046 257.417)","600":"oklch(44.6% 0.043 257.281)","700":"oklch(37.2% 0.044 257.287)","800":"oklch(27.9% 0.041 260.031)","900":"oklch(20.8% 0.042 265.755)","950":"oklch(12.9% 0.042 264.695)"},"gray":{"50":"oklch(98.5% 0.002 247.839)","100":"oklch(96.7% 0.003 264.542)","200":"oklch(92.8% 0.006 264.531)","300":"oklch(87.2% 0.01 258.338)","400":"oklch(70.7% 0.022 261.325)","500":"oklch(55.1% 0.027 264.364)","600":"oklch(44.6% 0.03 256.802)","700":"oklch(37.3% 0.034 259.733)","800":"oklch(27.8% 0.033 256.848)","900":"oklch(21% 0.034 264.665)","950":"oklch(13% 0.028 261.692)"},"zinc":{"50":"oklch(98.5% 0 none)","100":"oklch(96.7% 0.001 286.375)","200":"oklch(92% 0.004 286.32)","300":"oklch(87.1% 0.006 286.286)","400":"oklch(70.5% 0.015 286.067)","500":"oklch(55.2% 0.016 285.938)","600":"oklch(44.2% 0.017 285.786)","700":"oklch(37% 0.013 285.805)","800":"oklch(27.4% 0.006 286.033)","900":"oklch(21% 0.006 285.885)","950":"oklch(14.1% 0.005 285.823)"},"neutral":{"50":"oklch(98.5% 0 none)","100":"oklch(97% 0 none)","200":"oklch(92.2% 0 none)","300":"oklch(87% 0 none)","400":"oklch(70.8% 0 none)","500":"oklch(55.6% 0 none)","600":"oklch(43.9% 0 none)","700":"oklch(37.1% 0 none)","800":"oklch(26.9% 0 none)","900":"oklch(20.5% 0 none)","950":"oklch(14.5% 0 none)"},"stone":{"50":"oklch(98.5% 0.001 106.423)","100":"oklch(97% 0.001 106.424)","200":"oklch(92.3% 0.003 48.717)","300":"oklch(86.9% 0.005 56.366)","400":"oklch(70.9% 0.01 56.259)","500":"oklch(55.3% 0.013 58.071)","600":"oklch(44.4% 0.011 73.639)","700":"oklch(37.4% 0.01 67.558)","800":"oklch(26.8% 0.007 34.298)","900":"oklch(21.6% 0.006 56.043)","950":"oklch(14.7% 0.004 49.25)"}},
    shades=[50,100,200,300,400,500,600,700,800,900,950],
    read=function(key,allowed,fallback){
      try{
        var value=localStorage.getItem(key);
        return value&&allowed.indexOf(value)!==-1?value:fallback;
      }catch(e){return fallback}
    },
    primary=read("blog-primary",names,"green"),
    neutral=read("blog-neutral",neutrals,"slate"),
    swatch=swatches[primary]||"#22c55e";

  function hue(hex){
    var matched=/^#?([\\da-f]{6})$/i.exec(hex),
      int=matched?parseInt(matched[1],16):0,
      r=((int>>16)&255)/255,
      g=((int>>8)&255)/255,
      b=(int&255)/255,
      max=Math.max(r,g,b),
      min=Math.min(r,g,b),
      delta=max-min,
      angle;
    if(!delta) return 0;
    if(max===r) angle=((g-b)/delta)%6;
    else if(max===g) angle=(b-r)/delta+2;
    else angle=(r-g)/delta+4;
    angle*=60;
    return angle<0?angle+360:angle;
  }

  try{
    var degrees=Math.round(hue(swatch)-79),
      filter=swatch.toLowerCase()==="#22c55e"||degrees===0
        ? 'none'
        : 'hue-rotate('+degrees+'deg)',
      root=document.documentElement;
    root.style.setProperty('--theme-logo-filter',filter);
    for(var i=0;i<shades.length;i++){
      var shade=shades[i];
      root.style.setProperty('--ui-color-primary-'+shade,'var(--color-'+primary+'-'+shade+', '+((fallbacks[primary]||{})[shade]||'transparent')+')');
      root.style.setProperty('--ui-color-neutral-'+shade,'var(--color-'+neutral+'-'+shade+', '+((fallbacks[neutral]||{})[shade]||'transparent')+')');
    }
  }catch(e){}
})();`,tagPriority:`critical`},{key:`favicon`,innerHTML:`(()=>{
  try{
    var name=localStorage.getItem("blog-primary"),
      allowed=["red","orange","amber","yellow","lime","green","emerald","teal","cyan","sky","blue","indigo","violet","purple","fuchsia","pink","rose"],
      valid=name&&allowed.indexOf(name)!==-1?name:"green",
      href=valid==="green"?'/favicon.ico':'/favicon/'+valid+'.png',
      type=valid==="green"?'image/x-icon':'image/png',
      links=document.querySelectorAll('link[rel~="icon"]'),
      keep=links[0];
    if(!keep){
      keep=document.createElement('link');keep.rel='icon';document.head.appendChild(keep);
    }
    for(var i=links.length-1;i>=0;i--){if(links[i]!==keep) links[i].parentNode.removeChild(links[i])}
    if(keep.getAttribute('href')!==href) keep.setAttribute('href',href);
    if(keep.getAttribute('type')!==type) keep.setAttribute('type',type);
  }catch{}
})();`,tagPriority:`critical`},{src:`https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js`,defer:!0}],noscript:[{innerHTML:`<link rel="icon" type="image/x-icon" href="/favicon.ico">`}],htmlAttrs:{lang:`zh-Hans-CN`}},T={name:`page`,mode:`out-in`},E={id:`__nuxt-loader`},D={prefetch:!1,componentName:`NuxtLink`,prefetchOn:{visibility:!0}},O={deep:!1},k={},A=`#__nuxt`,j=`nuxt-app`,M=36e5,N=`vite:preloadError`;function P(e=`nuxt-app`){return h(e,{asyncContext:!1})}var F=`__nuxt_plugin`;function I(e){let t=0,o={_id:e.id||`nuxt-app`,_scope:i(),provide:void 0,versions:{get nuxt(){return`4.6.3`},get vue(){return o.vueApp.version}},payload:a({...e.ssrContext?.payload||{},data:a({}),state:r({}),once:new Set,_errors:a({})}),static:{data:{}},runWithContext(e){return o._scope.active&&!n()?o._scope.run(()=>U(o,e)):U(o,e)},isHydrating:!0,deferHydration(){if(!o.isHydrating)return()=>{};t++;let e=!1;return()=>{if(!e&&(e=!0,t--,t===0))return o.isHydrating=!1,o.callHook(`app:suspense:resolve`)}},_asyncDataPromises:{},_asyncData:a({}),_state:a({}),_payloadRevivers:{},...e};{let e=window.__NUXT__;if(e)for(let t in e)switch(t){case`data`:case`state`:case`_errors`:Object.assign(o.payload[t],e[t]);break;default:o.payload[t]=e[t]}}o.hooks=C(),o.hook=o.hooks.hook;{let e=o.hooks.callHook;o.hooks.callHook=(t,...n)=>Promise.resolve().then(()=>e(t,...n))}o.callHook=o.hooks.callHook,o.provide=(e,t)=>{let n=`$`+e;q(o,n,t),q(o.vueApp.config.globalProperties,n,t)},q(o.vueApp,`$nuxt`,o),q(o.vueApp.config.globalProperties,`$nuxt`,o);{window.addEventListener(N,e=>{o.callHook(`app:chunkError`,{error:e.payload}),e.payload?.message?.includes(`Unable to preload CSS`)&&e.preventDefault()}),window.useNuxtApp||=G;let e=o.hook(`app:error`,(...e)=>{f.NUXT_E1005({cause:e.length>1?e:e[0]})});o.hook(`app:mounted`,e)}let s=o.payload.config;return o.provide(`config`,s),o}function L(e,t){t.hooks&&e.hooks.addHooks(t.hooks)}async function R(e,t){if(typeof t==`function`){let{provide:n}=await e.runWithContext(()=>t(e))||{};if(n&&typeof n==`object`)for(let t in n)e.provide(t,n[t])}}async function z(e,t){return B(e,t)}async function B(e,t){let n=new Set,r=[],i=[],a,o=0;async function s(c){let l=c.dependsOn?.filter(e=>t.some(t=>t._name===e)&&!n.has(e))??[];if(l.length>0)r.push([new Set(l),c]);else{let t=R(e,c).then(async()=>{c._name&&(n.add(c._name),await Promise.all(r.map(async([e,t])=>{e.has(c._name)&&(e.delete(c._name),e.size===0&&(o++,await s(t)))})))}).catch(t=>{if(!c.parallel&&!e.payload.error)throw t;a||=t});c.parallel?i.push(t):await t}}for(let n of t)L(e,n);for(let e of t)await s(e);if(await Promise.all(i),o)for(let e=0;e<o;e++)await Promise.all(i);if(a)throw e.payload.error||a}function V(e){if(typeof e==`function`)return e;let t=e._name||e.name;return delete e.name,Object.assign(e.setup||(()=>{}),e,{[F]:!0,_name:t})}var H=V;function U(e,t,n){return P(e._id).set(e),e.vueApp.runWithContext(()=>n?t(...n):t())}function W(n){let r;return e()&&(r=t()?.appContext.app.$nuxt),r||=P(n).tryUse(),r||null}function G(e){let t=W(e);if(!t)throw f.NUXT_E1001();return t}function K(e){return G().$config}function q(e,t,n){Object.defineProperty(e,t,{get:()=>n})}function J(e){return e}export{A as _,H as a,d as b,K as c,T as d,E as f,M as g,D as h,V as i,w as l,k as m,I as n,W as o,O as p,J as r,G as s,z as t,j as u,f as v,l as x,u as y};