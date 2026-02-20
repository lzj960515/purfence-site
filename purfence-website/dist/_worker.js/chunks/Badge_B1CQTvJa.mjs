globalThis.process ??= {}; globalThis.process.env ??= {};
import { d as createAstro, c as createComponent, m as maybeRenderHead, e as addAttribute, s as spreadAttributes, f as renderSlot, a as renderTemplate } from './astro/server_tkEeHjRx.mjs';

const $$Astro = createAstro("https://purfence.com");
const $$Badge = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Badge;
  const {
    variant = "default",
    class: className = "",
    ...rest
  } = Astro2.props;
  const variantClasses = {
    default: "badge-default",
    success: "badge-success",
    warning: "badge-warning",
    error: "badge-error"
  };
  const badgeClasses = `badge ${variantClasses[variant]} ${className}`.trim();
  return renderTemplate`${maybeRenderHead()}<span${addAttribute(badgeClasses, "class")}${spreadAttributes(rest)}> ${renderSlot($$result, $$slots["default"])} </span>`;
}, "/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/components/ui/Badge.astro", void 0);

export { $$Badge as $ };
