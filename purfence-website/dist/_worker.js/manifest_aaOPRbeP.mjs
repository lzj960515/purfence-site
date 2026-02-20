globalThis.process ??= {}; globalThis.process.env ??= {};
import { h as decodeKey } from './chunks/astro/server_tkEeHjRx.mjs';
import './chunks/astro-designed-error-pages_CmdnWEyp.mjs';
import { N as NOOP_MIDDLEWARE_FN } from './chunks/noop-middleware_CSdcgW-q.mjs';

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex,
    origin: rawRouteData.origin
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/","cacheDir":"file:///Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/node_modules/.astro/","outDir":"file:///Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/dist/","srcDir":"file:///Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/","publicDir":"file:///Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/public/","buildClientDir":"file:///Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/dist/","buildServerDir":"file:///Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/dist/_worker.js/","adapterName":"@astrojs/cloudflare","routes":[{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"page","component":"_server-islands.astro","params":["name"],"segments":[[{"content":"_server-islands","dynamic":false,"spread":false}],[{"content":"name","dynamic":true,"spread":false}]],"pattern":"^\\/_server-islands\\/([^/]+?)\\/?$","prerender":false,"isIndex":false,"fallbackRoutes":[],"route":"/_server-islands/[name]","origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"about/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/about","isIndex":false,"type":"page","pattern":"^\\/about\\/?$","segments":[[{"content":"about","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/about.astro","pathname":"/about","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"contact/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/contact","isIndex":false,"type":"page","pattern":"^\\/contact\\/?$","segments":[[{"content":"contact","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/contact.astro","pathname":"/contact","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"download/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/download","isIndex":false,"type":"page","pattern":"^\\/download\\/?$","segments":[[{"content":"download","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/download.astro","pathname":"/download","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"features/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/features","isIndex":false,"type":"page","pattern":"^\\/features\\/?$","segments":[[{"content":"features","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/features.astro","pathname":"/features","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"pricing/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/pricing","isIndex":false,"type":"page","pattern":"^\\/pricing\\/?$","segments":[[{"content":"pricing","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/pricing.astro","pathname":"/pricing","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"privacy/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/privacy","isIndex":false,"type":"page","pattern":"^\\/privacy\\/?$","segments":[[{"content":"privacy","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/privacy.astro","pathname":"/privacy","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"resources/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/resources","isIndex":false,"type":"page","pattern":"^\\/resources\\/?$","segments":[[{"content":"resources","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/resources.astro","pathname":"/resources","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"terms/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/terms","isIndex":false,"type":"page","pattern":"^\\/terms\\/?$","segments":[[{"content":"terms","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/terms.astro","pathname":"/terms","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}}],"site":"https://purfence.com","base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/pages/about.astro",{"propagation":"none","containsHead":true}],["/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/pages/contact.astro",{"propagation":"none","containsHead":true}],["/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/pages/download.astro",{"propagation":"none","containsHead":true}],["/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/pages/features.astro",{"propagation":"none","containsHead":true}],["/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/pages/index.astro",{"propagation":"none","containsHead":true}],["/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/pages/pricing.astro",{"propagation":"none","containsHead":true}],["/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/pages/privacy.astro",{"propagation":"none","containsHead":true}],["/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/pages/resources.astro",{"propagation":"none","containsHead":true}],["/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/pages/terms.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000astro-internal:middleware":"_astro-internal_middleware.mjs","\u0000virtual:astro:actions/noop-entrypoint":"noop-entrypoint.mjs","\u0000@astro-page:src/pages/about@_@astro":"pages/about.astro.mjs","\u0000@astro-page:src/pages/contact@_@astro":"pages/contact.astro.mjs","\u0000@astro-page:src/pages/download@_@astro":"pages/download.astro.mjs","\u0000@astro-page:src/pages/features@_@astro":"pages/features.astro.mjs","\u0000@astro-page:src/pages/pricing@_@astro":"pages/pricing.astro.mjs","\u0000@astro-page:src/pages/privacy@_@astro":"pages/privacy.astro.mjs","\u0000@astro-page:src/pages/resources@_@astro":"pages/resources.astro.mjs","\u0000@astro-page:src/pages/terms@_@astro":"pages/terms.astro.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astrojs-ssr-virtual-entry":"index.js","\u0000@astro-renderers":"renderers.mjs","\u0000@astrojs-ssr-adapter":"_@astrojs-ssr-adapter.mjs","\u0000@astrojs-manifest":"manifest_aaOPRbeP.mjs","/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/node_modules/unstorage/drivers/cloudflare-kv-binding.mjs":"chunks/cloudflare-kv-binding_DMly_2Gl.mjs","/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/pages/contact.astro?astro&type=script&index=0&lang.ts":"_astro/contact.astro_astro_type_script_index_0_lang.B54XhEPq.js","/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/components/layout/Header.astro?astro&type=script&index=0&lang.ts":"_astro/Header.astro_astro_type_script_index_0_lang.-PJ6YMp3.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[["/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/pages/contact.astro?astro&type=script&index=0&lang.ts","const r=document.getElementById(\"contact-form\"),c=document.getElementById(\"form-error\");r?.addEventListener(\"submit\",i=>{const s=r.querySelector(\"#name\"),t=r.querySelector(\"#email\"),o=r.querySelector(\"#subject\"),a=r.querySelector(\"#message\");c?.classList.add(\"hidden\"),[s,t,o,a].forEach(u=>{u?.classList.remove(\"input-error\")});let e=!1;s?.value.trim()||(s?.classList.add(\"input-error\"),e=!0),(!t?.value.trim()||!t?.value.includes(\"@\"))&&(t?.classList.add(\"input-error\"),e=!0),o?.value||(o?.classList.add(\"input-error\"),e=!0),a?.value.trim()||(a?.classList.add(\"input-error\"),e=!0),e&&(i.preventDefault(),c?.classList.remove(\"hidden\"),c?.querySelector(\"p\")?.focus())});"],["/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/components/layout/Header.astro?astro&type=script&index=0&lang.ts","const n=document.getElementById(\"mobile-menu-button\"),o=document.getElementById(\"mobile-menu-close\"),e=document.getElementById(\"mobile-menu\");function s(){e?.classList.remove(\"hidden\"),document.body.style.overflow=\"hidden\",n?.setAttribute(\"aria-expanded\",\"true\"),e?.querySelector(\"a\")?.focus()}function d(){e?.classList.add(\"hidden\"),document.body.style.overflow=\"\",n?.setAttribute(\"aria-expanded\",\"false\"),n?.focus()}n?.addEventListener(\"click\",s);o?.addEventListener(\"click\",d);document.addEventListener(\"keydown\",t=>{t.key===\"Escape\"&&!e?.classList.contains(\"hidden\")&&d()});e?.addEventListener(\"click\",t=>{t.target===e&&d()});"]],"assets":["/_astro/about.DOp9Bebt.css","/favicon.svg","/hero-image.png","/og-image.jpg","/purfence-01-initial.png","/purfence-02-home.png","/purfence-03-projects.png","/purfence-04-button-2-新建对话.png","/purfence-04-button-3-历史对话.png","/purfence-04-button-5-GLM.png","/purfence-04-button-7-Write-code.png","/purfence-04-button-8-Analyze-data.png","/purfence-detailed.png","/purfence-final-home.png","/purfence-screenshot.png","/robots.txt","/_worker.js/_@astrojs-ssr-adapter.mjs","/_worker.js/_astro-internal_middleware.mjs","/_worker.js/index.js","/_worker.js/noop-entrypoint.mjs","/_worker.js/renderers.mjs","/_worker.js/_astro/about.DOp9Bebt.css","/_worker.js/chunks/Badge_B1CQTvJa.mjs","/_worker.js/chunks/Button_CU0hYjF4.mjs","/_worker.js/chunks/Card_DQzGR3wK.mjs","/_worker.js/chunks/Container_2C5PSdTw.mjs","/_worker.js/chunks/_@astrojs-ssr-adapter_OQ9OwLXq.mjs","/_worker.js/chunks/astro-designed-error-pages_CmdnWEyp.mjs","/_worker.js/chunks/astro_DrTn3J8Q.mjs","/_worker.js/chunks/cloudflare-kv-binding_DMly_2Gl.mjs","/_worker.js/chunks/index_Bw5_TbyI.mjs","/_worker.js/chunks/noop-middleware_CSdcgW-q.mjs","/_worker.js/pages/about.astro.mjs","/_worker.js/pages/contact.astro.mjs","/_worker.js/pages/download.astro.mjs","/_worker.js/pages/features.astro.mjs","/_worker.js/pages/index.astro.mjs","/_worker.js/pages/pricing.astro.mjs","/_worker.js/pages/privacy.astro.mjs","/_worker.js/pages/resources.astro.mjs","/_worker.js/pages/terms.astro.mjs","/_worker.js/chunks/astro/server_tkEeHjRx.mjs","/about/index.html","/contact/index.html","/download/index.html","/features/index.html","/pricing/index.html","/privacy/index.html","/resources/index.html","/terms/index.html","/index.html"],"buildFormat":"directory","checkOrigin":true,"allowedDomains":[],"serverIslandNameMap":[],"key":"xdflW4zOQMmbroRsjHz26gW8LbvuFuBvupgFPB+MkJ8=","sessionConfig":{"driver":"cloudflare-kv-binding","options":{"binding":"SESSION"}}});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = () => import('./chunks/cloudflare-kv-binding_DMly_2Gl.mjs');

export { manifest };
