globalThis.process ??= {}; globalThis.process.env ??= {};
import { c as createComponent, r as renderComponent, a as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_tkEeHjRx.mjs';
import { $ as $$Layout, a as $$Header, b as $$Container, c as $$Footer } from '../chunks/Container_2C5PSdTw.mjs';
export { renderers } from '../renderers.mjs';

const $$Privacy = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Privacy Policy - Purfence", "description": "Purfence's privacy policy. We collect zero data. Learn about our commitment to user privacy." }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "Header", $$Header, {})} ${maybeRenderHead()}<main id="main-content" class="flex-1"> ${renderComponent($$result2, "Container", $$Container, { "class": "section" }, { "default": ($$result3) => renderTemplate` <div class="max-w-3xl mx-auto"> <h1 class="text-h1 mb-4">Privacy Policy</h1> <p class="text-sm text-gray-600 mb-8">Last Updated: February 18, 2026</p> <div class="prose prose-lg max-w-none space-y-6"> <section> <h2 class="text-h2 mb-4">Our Commitment to Privacy</h2> <p class="text-body text-gray-700">
Purfence is built on the principle that your data belongs to you. We don't collect, store, or share your personal information. This privacy policy explains how Purfence works and what data we do (and don't) handle.
</p> </section> <section> <h2 class="text-h2 mb-4">Data We Collect</h2> <p class="text-body text-gray-700 mb-4"> <strong>We collect zero data.</strong> Here's what that means:
</p> <ul class="list-disc list-inside text-body text-gray-700 space-y-2"> <li>No user accounts or profiles</li> <li>No browsing history or usage tracking</li> <li>No personal information collection</li> <li>No telemetry or analytics data</li> <li>No location tracking</li> <li>No device fingerprinting</li> </ul> </section> <section> <h2 class="text-h2 mb-4">What Stays on Your Computer</h2> <p class="text-body text-gray-700 mb-4">
All of the following data <strong>never leaves your computer</strong>:
</p> <ul class="list-disc list-inside text-body text-gray-700 space-y-2"> <li>Scan results and quarantine items</li> <li>Application settings and preferences</li> <li>File scan history</li> <li>Threat detection logs</li> </ul> </section> <section> <h2 class="text-h2 mb-4">Automatic Updates</h2> <p class="text-body text-gray-700">
Purfence checks for virus definition updates from our servers. This communication is encrypted and minimal:
</p> <ul class="list-disc list-inside text-body text-gray-700 space-y-2"> <li>We send: Latest virus signatures (anonymous data)</li> <li>We receive: Nothing from your computer</li> <li>No identifiable information is transmitted</li> </ul> </section> <section> <h2 class="text-h2 mb-4">Premium Subscriptions</h2> <p class="text-body text-gray-700">
If you purchase Purfence Premium, our payment processor (Stripe) collects payment information. We do not store or have access to your full credit card details. We only receive:
</p> <ul class="list-disc list-inside text-body text-gray-700 space-y-2"> <li>Email address (for receipts and support)</li> <li>Subscription status (free or premium)</li> <li>Payment timestamp (for license management)</li> </ul> <p class="text-body text-gray-700">
This data is used solely for license management and support. We never sell or share this information.
</p> </section> <section> <h2 class="text-h2 mb-4">Contact Forms</h2> <p class="text-body text-gray-700">
When you contact us via our website form, we collect only what you provide: name, email, subject, and message. This data is used solely to respond to your inquiry and is stored securely. We do not use this data for marketing purposes.
</p> </section> <section> <h2 class="text-h2 mb-4">Cookies</h2> <p class="text-body text-gray-700">
Our website does not use tracking cookies or any tracking technologies. We use essential cookies only for website functionality (like remembering your preference if you've interacted with cookie banners).
</p> </section> <section> <h2 class="text-h2 mb-4">Third-Party Services</h2> <p class="text-body text-gray-700">
We use the following third-party services:
</p> <ul class="list-disc list-inside text-body text-gray-700 space-y-2"> <li><strong>Stripe:</strong> Payment processing for Premium subscriptions</li> <li><strong>Cloudflare:</strong> Content delivery and website hosting</li> </ul> <p class="text-body text-gray-700">
These services have their own privacy policies. We choose providers that prioritize user privacy.
</p> </section> <section> <h2 class="text-h2 mb-4">Data Retention</h2> <p class="text-body text-gray-700">
Contact form data is retained for 2 years for support purposes. Premium subscription data is retained for the duration of your subscription plus 2 years for legal compliance. After these periods, data is securely deleted.
</p> </section> <section> <h2 class="text-h2 mb-4">Your Rights</h2> <p class="text-body text-gray-700">
You have the right to:
</p> <ul class="list-disc list-inside text-body text-gray-700 space-y-2"> <li>Access any personal data we hold about you</li> <li>Request deletion of your personal data</li> <li>Opt-out of any communications</li> <li>Export your data</li> </ul> <p class="text-body text-gray-700">
To exercise these rights, contact us at privacy@purfence.com.
</p> </section> <section> <h2 class="text-h2 mb-4">Children's Privacy</h2> <p class="text-body text-gray-700">
Purfence is not directed to children under 13. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, contact us.
</p> </section> <section> <h2 class="text-h2 mb-4">Changes to This Policy</h2> <p class="text-body text-gray-700">
We may update this privacy policy from time to time. Changes will be posted on this page with a revised "Last Updated" date. We will not make material changes that retroactively affect your data without notice.
</p> </section> <section> <h2 class="text-h2 mb-4">Contact Us</h2> <p class="text-body text-gray-700">
If you have questions about this privacy policy or our data practices, contact us:
</p> <ul class="list-none text-body text-gray-700 space-y-1"> <li><strong>Email:</strong> privacy@purfence.com</li> <li><strong>Website:</strong> <a href="/contact" class="text-brand-blue hover:underline">Contact Form</a></li> </ul> </section> </div> </div> ` })} </main> ${renderComponent($$result2, "Footer", $$Footer, {})} ` })}`;
}, "/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/pages/privacy.astro", void 0);

const $$file = "/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/pages/privacy.astro";
const $$url = "/privacy";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Privacy,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
