globalThis.process ??= {}; globalThis.process.env ??= {};
import { c as createComponent, r as renderComponent, a as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_tkEeHjRx.mjs';
import { $ as $$Layout, a as $$Header, b as $$Container, c as $$Footer } from '../chunks/Container_2C5PSdTw.mjs';
import { $ as $$Button } from '../chunks/Button_CU0hYjF4.mjs';
import { $ as $$Card } from '../chunks/Card_DQzGR3wK.mjs';
export { renderers } from '../renderers.mjs';

const $$About = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "\u5173\u4E8E\u6211\u4EEC - Purfence AI \u9879\u76EE\u7BA1\u7406\u5E73\u53F0", "description": "\u4E86\u89E3 Purfence \u7684\u4F7F\u547D - \u63D0\u4F9B\u667A\u80FD\u3001\u9AD8\u6548\u7684 AI \u9879\u76EE\u7BA1\u7406\u4E0E\u534F\u4F5C\u5E73\u53F0\u3002\u6210\u7ACB\u4E8E 2024 \u5E74\u3002" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "Header", $$Header, {})} ${maybeRenderHead()}<main id="main-content"> <!-- Hero Section --> <section class="section bg-gradient-to-br from-brand-blue-light to-white"> ${renderComponent($$result2, "Container", $$Container, {}, { "default": ($$result3) => renderTemplate` <div class="max-w-3xl mx-auto text-center"> <h1 class="text-hero-heading md:text-h1 lg:text-hero-heading mb-6">
关于 Purfence
</h1> <p class="text-body-large text-gray-700">
我们的使命是提供智能、高效的 AI 项目管理与协作平台。
</p> </div> ` })} </section> <!-- Mission --> <section class="section bg-white"> ${renderComponent($$result2, "Container", $$Container, {}, { "default": ($$result3) => renderTemplate` <div class="max-w-3xl mx-auto text-center"> <h2 class="text-h2 mb-6">我们的使命</h2> <p class="text-body-large text-gray-700 mb-6">
我们相信每个人都值得拥有智能的工作助手。传统项目管理工具效率低下、学习成本高。我们要改变这一点。
</p> <p class="text-body-large text-gray-700">
Purfence 基于三个核心理念：智能、高效、简洁。我们集成最先进的 AI 技术，让团队协作更轻松、更智能。
</p> </div> ` })} </section> <!-- Story --> <section class="section bg-gray-50"> ${renderComponent($$result2, "Container", $$Container, {}, { "default": ($$result3) => renderTemplate` <div class="grid lg:grid-cols-2 gap-12 items-center"> <div> <h2 class="text-h2 mb-6">我们的故事</h2> <div class="space-y-4 text-body text-gray-700"> <p>
Purfence 成立于 2024 年，由一群热爱技术的前开发者和对 AI 充满热情的产品专家创立。我们注意到，传统的项目管理工具效率低下，无法充分利用 AI 技术的力量。
</p> <p>
我们问自己：为什么项目管理不能更智能？为什么不能让 AI 帮助我们完成重复性工作？为什么不能有一个集成了智能对话、代码生成、数据分析的统一平台？
</p> <p>
于是我们构建了 Purfence。一个 AI 原生的项目管理平台，让智能工作流触手可及。
</p> <p>
今天，Purfence 已帮助全球 50,000+ 用户提升工作效率。我们才刚刚开始。
</p> </div> </div> <div class="relative"> <img src="/purfence-01-initial.png" alt="Purfence 产品引导界面 - 简洁优雅的用户体验" width="600" height="400" class="rounded-xl shadow-xl w-full h-auto" loading="lazy"> </div> </div> ` })} </section> <!-- Values --> <section class="section bg-white"> ${renderComponent($$result2, "Container", $$Container, {}, { "default": ($$result3) => renderTemplate` <div class="max-w-3xl mx-auto"> <h2 class="text-h2 text-center mb-12">我们的价值观</h2> <div class="grid md:grid-cols-2 gap-6"> ${renderComponent($$result3, "Card", $$Card, { "variant": "elevated" }, { "default": ($$result4) => renderTemplate` <div class="text-center"> <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-blue-light text-brand-blue mb-4"> <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path> </svg> </div> <h3 class="text-h4 mb-2">智能优先</h3> <p class="text-body text-gray-600">
将最先进的 AI 技术融入工作流，让智能触手可及。
</p> </div> ` })} ${renderComponent($$result3, "Card", $$Card, { "variant": "elevated" }, { "default": ($$result4) => renderTemplate` <div class="text-center"> <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-blue-light text-brand-blue mb-4"> <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path> </svg> </div> <h3 class="text-h4 mb-2">隐私至上</h3> <p class="text-body text-gray-600">
不追踪、不收集数据、没有广告。你的数据属于你自己。
</p> </div> ` })} ${renderComponent($$result3, "Card", $$Card, { "variant": "elevated" }, { "default": ($$result4) => renderTemplate` <div class="text-center"> <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-blue-light text-brand-blue mb-4"> <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path> </svg> </div> <h3 class="text-h4 mb-2">透明开放</h3> <p class="text-body text-gray-600">
公开透明，无隐藏费用，无意外收费，真诚沟通。
</p> </div> ` })} ${renderComponent($$result3, "Card", $$Card, { "variant": "elevated" }, { "default": ($$result4) => renderTemplate` <div class="text-center"> <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-blue-light text-brand-blue mb-4"> <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path> </svg> </div> <h3 class="text-h4 mb-2">用户为本</h3> <p class="text-body text-gray-600">
为用户构建，而非为投资者。倾听反馈，持续改进。
</p> </div> ` })} </div> </div> ` })} </section> <!-- Team --> <section class="section bg-gray-50"> ${renderComponent($$result2, "Container", $$Container, {}, { "default": ($$result3) => renderTemplate` <div class="max-w-4xl mx-auto"> <h2 class="text-h2 text-center mb-12">Meet the Team</h2> <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6"> ${renderComponent($$result3, "Card", $$Card, {}, { "default": ($$result4) => renderTemplate` <div class="text-center"> <div class="w-24 h-24 rounded-full bg-brand-blue text-white flex items-center justify-center text-2xl font-bold mx-auto mb-4">JC</div> <h3 class="text-h4 mb-1">John Chen</h3> <p class="text-sm text-gray-600 mb-2">Co-Founder & CEO</p> <p class="text-body text-gray-700 text-sm">
Former security engineer at Google. 15 years in cybersecurity.
</p> </div> ` })} ${renderComponent($$result3, "Card", $$Card, {}, { "default": ($$result4) => renderTemplate` <div class="text-center"> <div class="w-24 h-24 rounded-full bg-success text-white flex items-center justify-center text-2xl font-bold mx-auto mb-4">SM</div> <h3 class="text-h4 mb-1">Sarah Mitchell</h3> <p class="text-sm text-gray-600 mb-2">Co-Founder & CTO</p> <p class="text-body text-gray-700 text-sm">
Ex-Microsoft developer. Led Windows Security team for 8 years.
</p> </div> ` })} ${renderComponent($$result3, "Card", $$Card, {}, { "default": ($$result4) => renderTemplate` <div class="text-center"> <div class="w-24 h-24 rounded-full bg-brand-blue text-white flex items-center justify-center text-2xl font-bold mx-auto mb-4">MR</div> <h3 class="text-h4 mb-1">Michael Rodriguez</h3> <p class="text-sm text-gray-600 mb-2">Head of Security</p> <p class="text-body text-gray-700 text-sm">
PhD in Computer Security. Discovered 3 zero-day vulnerabilities.
</p> </div> ` })} </div> </div> ` })} </section> <!-- CTA --> <section class="section bg-brand-blue text-white"> ${renderComponent($$result2, "Container", $$Container, {}, { "default": ($$result3) => renderTemplate` <div class="text-center max-w-3xl mx-auto"> <h2 class="text-h2 mb-4">加入我们的使命</h2> <p class="text-body-large mb-8">
帮助每个人更智能地工作，一次一个项目。
</p> <div class="flex flex-col sm:flex-row gap-4 justify-center"> ${renderComponent($$result3, "Button", $$Button, { "href": "/download", "size": "lg" }, { "default": ($$result4) => renderTemplate`下载 Purfence` })} ${renderComponent($$result3, "Button", $$Button, { "href": "/contact", "variant": "secondary", "size": "lg" }, { "default": ($$result4) => renderTemplate`联系我们` })} </div> </div> ` })} </section> </main> ${renderComponent($$result2, "Footer", $$Footer, {})} ` })}`;
}, "/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/pages/about.astro", void 0);

const $$file = "/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/pages/about.astro";
const $$url = "/about";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$About,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
