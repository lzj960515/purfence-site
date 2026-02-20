globalThis.process ??= {}; globalThis.process.env ??= {};
import { c as createComponent, r as renderComponent, a as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_tkEeHjRx.mjs';
import { $ as $$Layout, a as $$Header, b as $$Container, c as $$Footer } from '../chunks/Container_2C5PSdTw.mjs';
import { $ as $$Button } from '../chunks/Button_CU0hYjF4.mjs';
import { $ as $$Card } from '../chunks/Card_DQzGR3wK.mjs';
export { renderers } from '../renderers.mjs';

const $$Resources = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Resources - Purfence Documentation & Guides", "description": "Documentation, guides, and FAQs for Purfence malware protection. Learn how to get the most out of Purfence." }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "Header", $$Header, {})} ${maybeRenderHead()}<main id="main-content"> <!-- Hero Section --> <section class="section bg-gradient-to-br from-brand-blue-light to-white"> ${renderComponent($$result2, "Container", $$Container, {}, { "default": ($$result3) => renderTemplate` <div class="max-w-3xl mx-auto text-center"> <h1 class="text-hero-heading md:text-h1 lg:text-hero-heading mb-6">
Resources
</h1> <p class="text-body-large text-gray-700">
Documentation, guides, and FAQs to help you get the most out of Purfence.
</p> </div> ` })} </section> <!-- Documentation --> <section class="section bg-white"> ${renderComponent($$result2, "Container", $$Container, {}, { "default": ($$result3) => renderTemplate` <h2 class="text-h2 text-center mb-12">Documentation</h2> <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto"> ${renderComponent($$result3, "Card", $$Card, { "variant": "elevated" }, { "default": ($$result4) => renderTemplate` <div class="flex items-start gap-4"> <div class="flex-shrink-0"> <svg class="w-8 h-8 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path> </svg> </div> <div> <h3 class="text-h4 mb-2">Getting Started</h3> <p class="text-body text-gray-600 mb-4">
New to Purfence? Learn the basics and get protected in minutes.
</p> <a href="/docs/getting-started" class="text-brand-blue font-semibold hover:underline">
Read Guide →
</a> </div> </div> ` })} ${renderComponent($$result3, "Card", $$Card, { "variant": "elevated" }, { "default": ($$result4) => renderTemplate` <div class="flex items-start gap-4"> <div class="flex-shrink-0"> <svg class="w-8 h-8 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path> </svg> </div> <div> <h3 class="text-h4 mb-2">Best Practices</h3> <p class="text-body text-gray-600 mb-4">
Tips and tricks for optimal protection and performance.
</p> <a href="/docs/best-practices" class="text-brand-blue font-semibold hover:underline">
Read Guide →
</a> </div> </div> ` })} ${renderComponent($$result3, "Card", $$Card, { "variant": "elevated" }, { "default": ($$result4) => renderTemplate` <div class="flex items-start gap-4"> <div class="flex-shrink-0"> <svg class="w-8 h-8 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path> </svg> </div> <div> <h3 class="text-h4 mb-2">Troubleshooting</h3> <p class="text-body text-gray-600 mb-4">
Solutions to common issues and how to fix them.
</p> <a href="/docs/troubleshooting" class="text-brand-blue font-semibold hover:underline">
Read Guide →
</a> </div> </div> ` })} ${renderComponent($$result3, "Card", $$Card, { "variant": "elevated" }, { "default": ($$result4) => renderTemplate` <div class="flex items-start gap-4"> <div class="flex-shrink-0"> <svg class="w-8 h-8 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path> </svg> </div> <div> <h3 class="text-h4 mb-2">Quarantine Guide</h3> <p class="text-body text-gray-600 mb-4">
How to manage quarantined files and restore false positives.
</p> <a href="/docs/quarantine" class="text-brand-blue font-semibold hover:underline">
Read Guide →
</a> </div> </div> ` })} ${renderComponent($$result3, "Card", $$Card, { "variant": "elevated" }, { "default": ($$result4) => renderTemplate` <div class="flex items-start gap-4"> <div class="flex-shrink-0"> <svg class="w-8 h-8 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path> </svg> </div> <div> <h3 class="text-h4 mb-2">Scan Guide</h3> <p class="text-body text-gray-600 mb-4">
Learn about different scan types and when to use them.
</p> <a href="/docs/scanning" class="text-brand-blue font-semibold hover:underline">
Read Guide →
</a> </div> </div> ` })} ${renderComponent($$result3, "Card", $$Card, { "variant": "elevated" }, { "default": ($$result4) => renderTemplate` <div class="flex items-start gap-4"> <div class="flex-shrink-0"> <svg class="w-8 h-8 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path> </svg> </div> <div> <h3 class="text-h4 mb-2">Release Notes</h3> <p class="text-body text-gray-600 mb-4">
Stay updated with the latest features and improvements.
</p> <a href="/docs/release-notes" class="text-brand-blue font-semibold hover:underline">
View Notes →
</a> </div> </div> ` })} </div> ` })} </section> <!-- FAQ Highlights --> <section class="section bg-gray-50"> ${renderComponent($$result2, "Container", $$Container, {}, { "default": ($$result3) => renderTemplate` <div class="max-w-3xl mx-auto"> <h2 class="text-h2 text-center mb-12">Frequently Asked Questions</h2> <div class="space-y-6"> <div class="border-b border-gray-200 pb-6"> <h3 class="text-h4 mb-2">How does Purfence protect my computer?</h3> <p class="text-body text-gray-700">
Purfence uses real-time scanning to monitor file operations, automatic updates to stay current with the latest threats, and heuristic analysis to detect new malware. It runs quietly in the background, using under 100MB of RAM.
</p> </div> <div class="border-b border-gray-200 pb-6"> <h3 class="text-h4 mb-2">Is Purfence really free?</h3> <p class="text-body text-gray-700">
Yes! Purfence Free includes real-time protection, automatic updates, and quarantine management. It's free forever with no time limits. Premium adds scheduled scans, advanced heuristics, and priority support.
</p> </div> <div class="border-b border-gray-200 pb-6"> <h3 class="text-h4 mb-2">Does Purfence collect my data?</h3> <p class="text-body text-gray-700">
No. Purfence collects zero data. We don't track what you do on your computer, we don't create user profiles, and we don't serve ads. Your data stays on your computer, period.
</p> </div> <div class="border-b border-gray-200 pb-6"> <h3 class="text-h4 mb-2">How do I know Purfence is working?</h3> <p class="text-body text-gray-700">
Purfence runs silently in the background. You'll see a system tray icon indicating protection is active. You can open the Purfence dashboard to view scan history, quarantine items, and protection status.
</p> </div> <div class="border-b border-gray-200 pb-6"> <h3 class="text-h4 mb-2">Can I use Purfence with other antivirus software?</h3> <p class="text-body text-gray-700">
We recommend using Purfence as your primary antivirus. Running multiple antivirus programs simultaneously can cause conflicts and reduce performance. Uninstall other antivirus before installing Purfence for best results.
</p> </div> <div> <h3 class="text-h4 mb-2">How do I report a false positive?</h3> <p class="text-body text-gray-700">
If Purfence incorrectly flags a file as malware, you can restore it from quarantine and submit it for analysis. Contact our support team with details about the file and we'll investigate.
</p> </div> </div> <div class="text-center mt-8"> ${renderComponent($$result3, "Button", $$Button, { "href": "/contact", "variant": "secondary" }, { "default": ($$result4) => renderTemplate`Still Have Questions?` })} </div> </div> ` })} </section> <!-- Community --> <section class="section bg-white"> ${renderComponent($$result2, "Container", $$Container, {}, { "default": ($$result3) => renderTemplate` <div class="max-w-3xl mx-auto text-center"> <h2 class="text-h2 mb-4">Join the Community</h2> <p class="text-body-large text-gray-700 mb-8">
Connect with other Purfence users and stay updated with the latest news.
</p> <div class="grid md:grid-cols-2 gap-6"> ${renderComponent($$result3, "Card", $$Card, { "variant": "elevated" }, { "default": ($$result4) => renderTemplate` <div class="flex items-center gap-4"> <svg class="w-8 h-8 text-brand-blue" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"> <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path> </svg> <div class="text-left"> <h3 class="text-h4 mb-1">Follow on Twitter</h3> <p class="text-sm text-gray-600">@purfence</p> </div> </div> ` })} ${renderComponent($$result3, "Card", $$Card, { "variant": "elevated" }, { "default": ($$result4) => renderTemplate` <div class="flex items-center gap-4"> <svg class="w-8 h-8 text-brand-blue" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"> <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"></path> </svg> <div class="text-left"> <h3 class="text-h4 mb-1">View on GitHub</h3> <p class="text-sm text-gray-600">github.com/purfence</p> </div> </div> ` })} </div> </div> ` })} </section> <!-- CTA --> <section class="section bg-brand-blue text-white"> ${renderComponent($$result2, "Container", $$Container, {}, { "default": ($$result3) => renderTemplate` <div class="text-center max-w-3xl mx-auto"> <h2 class="text-h2 mb-4">Need More Help?</h2> <p class="text-body-large mb-8">
Our support team is here to help you with any questions.
</p> <div class="flex flex-col sm:flex-row gap-4 justify-center"> ${renderComponent($$result3, "Button", $$Button, { "href": "/contact", "size": "lg" }, { "default": ($$result4) => renderTemplate`Contact Support` })} ${renderComponent($$result3, "Button", $$Button, { "href": "/download", "variant": "secondary", "size": "lg" }, { "default": ($$result4) => renderTemplate`Download Purfence` })} </div> </div> ` })} </section> </main> ${renderComponent($$result2, "Footer", $$Footer, {})} ` })}`;
}, "/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/pages/resources.astro", void 0);

const $$file = "/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/pages/resources.astro";
const $$url = "/resources";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Resources,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
