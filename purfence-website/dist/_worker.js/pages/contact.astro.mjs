globalThis.process ??= {}; globalThis.process.env ??= {};
import { c as createComponent, r as renderComponent, b as renderScript, a as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_tkEeHjRx.mjs';
import { $ as $$Layout, a as $$Header, b as $$Container, c as $$Footer } from '../chunks/Container_2C5PSdTw.mjs';
import { $ as $$Button } from '../chunks/Button_CU0hYjF4.mjs';
import { $ as $$Card } from '../chunks/Card_DQzGR3wK.mjs';
export { renderers } from '../renderers.mjs';

const $$Contact = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Contact Us - Purfence Support", "description": "Get in touch with the Purfence team. We're here to help with any questions or issues." }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "Header", $$Header, {})} ${maybeRenderHead()}<main id="main-content"> <!-- Hero Section --> <section class="section bg-gradient-to-br from-brand-blue-light to-white"> ${renderComponent($$result2, "Container", $$Container, {}, { "default": ($$result3) => renderTemplate` <div class="max-w-3xl mx-auto text-center"> <h1 class="text-hero-heading md:text-h1 lg:text-hero-heading mb-6">
Contact Us
</h1> <p class="text-body-large text-gray-700">
Have a question or need help? We're here to assist you.
</p> </div> ` })} </section> <!-- Contact Form --> <section class="section bg-white"> ${renderComponent($$result2, "Container", $$Container, {}, { "default": ($$result3) => renderTemplate` <div class="max-w-2xl mx-auto"> <h2 class="text-h2 text-center mb-8">Send us a Message</h2> ${renderComponent($$result3, "Card", $$Card, { "variant": "elevated" }, { "default": ($$result4) => renderTemplate` <form id="contact-form" class="space-y-6" method="POST" action="/contact/success"> <div> <label for="name" class="block text-sm font-semibold text-gray-700 mb-2">
Name <span class="text-error" aria-label="required">*</span> </label> <input type="text" id="name" name="name" required class="input" placeholder="Your name" aria-required="true"> </div> <div> <label for="email" class="block text-sm font-semibold text-gray-700 mb-2">
Email <span class="text-error" aria-label="required">*</span> </label> <input type="email" id="email" name="email" required class="input" placeholder="your.email@example.com" aria-required="true"> </div> <div> <label for="subject" class="block text-sm font-semibold text-gray-700 mb-2">
Subject <span class="text-error" aria-label="required">*</span> </label> <select id="subject" name="subject" required class="input" aria-required="true"> <option value="">Select a topic</option> <option value="support">Technical Support</option> <option value="billing">Billing Question</option> <option value="feedback">Feedback</option> <option value="partnership">Partnership Inquiry</option> <option value="press">Press Inquiry</option> <option value="other">Other</option> </select> </div> <div> <label for="message" class="block text-sm font-semibold text-gray-700 mb-2">
Message <span class="text-error" aria-label="required">*</span> </label> <textarea id="message" name="message" required rows="6" class="input" placeholder="How can we help you?" aria-required="true"></textarea> </div> <div id="form-error" class="hidden" role="alert" class="alert-error"> <p>Please fill in all required fields.</p> </div> ${renderComponent($$result4, "Button", $$Button, { "type": "submit", "size": "lg", "class": "w-full" }, { "default": ($$result5) => renderTemplate`Send Message` })} </form> ` })} </div> ` })} </section> <!-- Alternative Contact Methods --> <section class="section bg-gray-50"> ${renderComponent($$result2, "Container", $$Container, {}, { "default": ($$result3) => renderTemplate` <h2 class="text-h2 text-center mb-12">Other Ways to Reach Us</h2> <div class="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto"> ${renderComponent($$result3, "Card", $$Card, {}, { "default": ($$result4) => renderTemplate` <div class="text-center"> <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-blue-light text-brand-blue mb-4"> <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path> </svg> </div> <h3 class="text-h4 mb-2">Email</h3> <p class="text-body text-gray-700 mb-4">Get a response within 24 hours</p> <a href="mailto:support@purfence.com" class="text-brand-blue font-semibold hover:underline">
support@purfence.com
</a> </div> ` })} ${renderComponent($$result3, "Card", $$Card, {}, { "default": ($$result4) => renderTemplate` <div class="text-center"> <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-blue-light text-brand-blue mb-4"> <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"> <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path> </svg> </div> <h3 class="text-h4 mb-2">Twitter</h3> <p class="text-body text-gray-700 mb-4">Quick questions and updates</p> <a href="https://twitter.com/purfence" class="text-brand-blue font-semibold hover:underline" target="_blank" rel="noopener noreferrer">
@purfence
</a> </div> ` })} ${renderComponent($$result3, "Card", $$Card, {}, { "default": ($$result4) => renderTemplate` <div class="text-center"> <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-blue-light text-brand-blue mb-4"> <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"> <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"></path> </svg> </div> <h3 class="text-h4 mb-2">GitHub</h3> <p class="text-body text-gray-700 mb-4">Report issues and feature requests</p> <a href="https://github.com/purfence" class="text-brand-blue font-semibold hover:underline" target="_blank" rel="noopener noreferrer">
github.com/purfence
</a> </div> ` })} </div> ` })} </section> <!-- Office Hours --> <section class="section bg-white"> ${renderComponent($$result2, "Container", $$Container, {}, { "default": ($$result3) => renderTemplate` <div class="max-w-2xl mx-auto text-center"> <h2 class="text-h2 mb-6">Office Hours</h2> <p class="text-body-large text-gray-700 mb-8">
Our support team is available Monday through Friday, 9am to 5pm Pacific Time.
</p> ${renderComponent($$result3, "Card", $$Card, { "variant": "elevated" }, { "default": ($$result4) => renderTemplate` <div class="grid md:grid-cols-2 gap-6"> <div> <h3 class="text-h4 mb-2">Response Times</h3> <ul class="text-body text-gray-700 space-y-1"> <li><strong>Email:</strong> Within 24 hours</li> <li><strong>Twitter:</strong> Within 4 hours</li> <li><strong>GitHub:</strong> Within 48 hours</li> </ul> </div> <div> <h3 class="text-h4 mb-2">Business Inquiries</h3> <p class="text-body text-gray-700 mb-2">
For partnerships, press inquiries, or enterprise sales:
</p> <a href="mailto:business@purfence.com" class="text-brand-blue font-semibold hover:underline">
business@purfence.com
</a> </div> </div> ` })} </div> ` })} </section> </main> ${renderComponent($$result2, "Footer", $$Footer, {})} ` })} ${renderScript($$result, "/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/pages/contact.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/pages/contact.astro", void 0);

const $$file = "/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/pages/contact.astro";
const $$url = "/contact";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Contact,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
