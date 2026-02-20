globalThis.process ??= {}; globalThis.process.env ??= {};
import { d as createAstro, c as createComponent, a as renderTemplate, f as renderSlot, g as renderHead, e as addAttribute, m as maybeRenderHead, b as renderScript, s as spreadAttributes } from './astro/server_tkEeHjRx.mjs';
/* empty css                         */

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro$2 = createAstro("https://purfence.com");
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$Layout;
  const {
    title = "Purfence - Fast, Lightweight Malware Protection for Windows & Mac",
    description = "Fast, lightweight malware protection that respects your privacy. Under 100MB RAM. No data collection. Download free for Windows and macOS.",
    image = "/og-image.jpg"
  } = Astro2.props;
  const canonicalURL = new URL(Astro2.url.pathname, Astro2.site);
  return renderTemplate(_a || (_a = __template(['<html lang="en"> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><meta name="generator"', "><!-- SEO --><title>", '</title><meta name="description"', '><link rel="canonical"', '><!-- Open Graph / Facebook --><meta property="og:type" content="website"><meta property="og:url"', '><meta property="og:title"', '><meta property="og:description"', '><meta property="og:image"', '><!-- Twitter --><meta name="twitter:card" content="summary_large_image"><meta name="twitter:url"', '><meta name="twitter:title"', '><meta name="twitter:description"', '><meta name="twitter:image"', '><!-- Preconnect --><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><!-- Fonts --><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">', '</head> <body class="min-h-screen flex flex-col"> <a href="#main-content" class="skip-link">Skip to main content</a> ', " <script>\n			// OS Detection for download page\n			function detectOS() {\n				const userAgent = window.navigator.userAgent;\n				const platform = window.navigator.platform;\n\n				if (platform.indexOf('Mac') !== -1 || userAgent.indexOf('Mac') !== -1) {\n					return 'macos';\n				}\n				if (platform.indexOf('Win') !== -1 || userAgent.indexOf('Windows') !== -1) {\n					return 'windows';\n				}\n				return 'other';\n			}\n\n			// Store detected OS for use in components\n			window.detectedOS = detectOS();\n		<\/script> </body> </html>"])), addAttribute(Astro2.generator, "content"), title, addAttribute(description, "content"), addAttribute(canonicalURL, "href"), addAttribute(canonicalURL, "content"), addAttribute(title, "content"), addAttribute(description, "content"), addAttribute(new URL(image, Astro2.url), "content"), addAttribute(canonicalURL, "content"), addAttribute(title, "content"), addAttribute(description, "content"), addAttribute(new URL(image, Astro2.url), "content"), renderHead(), renderSlot($$result, $$slots["default"]));
}, "/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/layouts/Layout.astro", void 0);

const $$Astro$1 = createAstro("https://purfence.com");
const $$Header = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Header;
  const currentPath = Astro2.url.pathname;
  const navItems = [
    { name: "Features", href: "/features" },
    { name: "Download", href: "/download" },
    { name: "Pricing", href: "/pricing" },
    { name: "About", href: "/about" },
    { name: "Resources", href: "/resources" },
    { name: "Contact", href: "/contact" }
  ];
  return renderTemplate`${maybeRenderHead()}<header class="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm"> <nav class="container" aria-label="Main navigation"> <div class="flex items-center justify-between h-16 md:h-20"> <!-- Logo --> <a href="/" class="flex items-center gap-2 text-xl md:text-2xl font-bold text-brand-blue hover:text-brand-blue-dark transition-colors" aria-label="Purfence Homepage"> <svg class="w-8 h-8 md:w-10 md:h-10" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"> <circle cx="20" cy="20" r="18" fill="#0F4C81"></circle> <path d="M12 20L18 26L28 14" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path> </svg> <span>Purfence</span> </a> <!-- Desktop Navigation --> <ul class="hidden lg:flex items-center gap-8"> ${navItems.map((item) => renderTemplate`<li> <a${addAttribute(item.href, "href")}${addAttribute(`font-medium transition-colors hover:text-brand-blue ${currentPath === item.href ? "text-brand-blue" : "text-gray-700 hover:text-brand-blue"}`, "class")}${addAttribute(currentPath === item.href ? "page" : void 0, "aria-current")}> ${item.name} </a> </li>`)} </ul> <!-- Desktop CTA --> <div class="hidden lg:block"> <a href="/download" class="btn btn-primary btn-md">
Download Free
</a> </div> <!-- Mobile Menu Button --> <button type="button" class="lg:hidden btn btn-ghost btn-sm touch-target" aria-label="Toggle menu" aria-expanded="false" id="mobile-menu-button"> <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path> </svg> </button> </div> <!-- Mobile Menu --> <div class="lg:hidden hidden fixed inset-0 bg-white z-50" id="mobile-menu" role="dialog" aria-modal="true" aria-labelledby="mobile-menu-title"> <!-- Mobile Menu Header --> <div class="flex items-center justify-between p-4 border-b border-gray-200"> <span class="text-xl font-bold text-gray-900" id="mobile-menu-title">Menu</span> <button type="button" class="btn btn-ghost btn-sm" aria-label="Close menu" id="mobile-menu-close"> <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path> </svg> </button> </div> <!-- Mobile Menu Items --> <ul class="flex flex-col p-4 gap-2" role="menu"> ${navItems.map((item) => renderTemplate`<li role="none"> <a${addAttribute(item.href, "href")} class="block px-4 py-3 text-lg font-semibold rounded-lg transition-colors hover:bg-brand-blue-light focus:bg-brand-blue-light focus:outline-none touch-target" role="menuitem"${addAttribute(currentPath === item.href ? "page" : void 0, "aria-current")}> ${item.name} </a> </li>`)} </ul> <!-- Mobile Menu CTA --> <div class="p-4 border-t border-gray-200"> <a href="/download" class="btn btn-primary btn-lg w-full text-center">
Download Free
</a> </div> </div> </nav> </header> ${renderScript($$result, "/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/components/layout/Header.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/components/layout/Header.astro", void 0);

const $$Footer = createComponent(($$result, $$props, $$slots) => {
  const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  return renderTemplate`${maybeRenderHead()}<footer class="bg-gray-900 text-gray-300 border-t border-gray-800"> <div class="container section"> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"> <!-- Brand & Product --> <div> <div class="flex items-center gap-2 text-xl font-bold text-white mb-4"> <svg class="w-8 h-8" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"> <circle cx="20" cy="20" r="18" fill="#0F4C81"></circle> <path d="M12 20L18 26L28 14" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path> </svg> <span>Purfence</span> </div> <p class="text-sm mb-4">
Fast, lightweight malware protection that respects your privacy.
</p> </div> <!-- Product Links --> <div> <h3 class="text-white font-semibold mb-4">Product</h3> <ul class="space-y-2"> <li><a href="/features" class="hover:text-white transition-colors">Features</a></li> <li><a href="/download" class="hover:text-white transition-colors">Download</a></li> <li><a href="/pricing" class="hover:text-white transition-colors">Pricing</a></li> <li><a href="/resources" class="hover:text-white transition-colors">Resources</a></li> </ul> </div> <!-- Company Links --> <div> <h3 class="text-white font-semibold mb-4">Company</h3> <ul class="space-y-2"> <li><a href="/about" class="hover:text-white transition-colors">About Us</a></li> <li><a href="/contact" class="hover:text-white transition-colors">Contact</a></li> </ul> </div> <!-- Legal & Social --> <div> <h3 class="text-white font-semibold mb-4">Legal</h3> <ul class="space-y-2 mb-6"> <li><a href="/privacy" class="hover:text-white transition-colors">Privacy Policy</a></li> <li><a href="/terms" class="hover:text-white transition-colors">Terms of Service</a></li> </ul> <h3 class="text-white font-semibold mb-3">Connect</h3> <div class="flex items-center gap-4"> <a href="https://twitter.com/purfence" class="hover:text-white transition-colors" aria-label="Follow us on Twitter" target="_blank" rel="noopener noreferrer"> <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"> <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path> </svg> </a> <a href="https://github.com/purfence" class="hover:text-white transition-colors" aria-label="View on GitHub" target="_blank" rel="noopener noreferrer"> <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"> <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"></path> </svg> </a> </div> </div> </div> <div class="border-t border-gray-800 pt-8 mt-8 text-sm text-center"> <p>&copy; ${currentYear} Purfence. All rights reserved.</p> </div> </div> </footer>`;
}, "/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/components/layout/Footer.astro", void 0);

const $$Astro = createAstro("https://purfence.com");
const $$Container = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Container;
  const {
    size = "lg",
    class: className = "",
    ...rest
  } = Astro2.props;
  const sizeClasses = {
    sm: "max-w-3xl",
    md: "max-w-5xl",
    lg: "max-w-7xl",
    xl: "max-w-8xl",
    full: "max-w-full"
  };
  const containerClasses = `container ${sizeClasses[size]} ${className}`.trim();
  return renderTemplate`${maybeRenderHead()}<div${addAttribute(containerClasses, "class")}${spreadAttributes(rest)}> ${renderSlot($$result, $$slots["default"])} </div>`;
}, "/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/components/ui/Container.astro", void 0);

export { $$Layout as $, $$Header as a, $$Container as b, $$Footer as c };
