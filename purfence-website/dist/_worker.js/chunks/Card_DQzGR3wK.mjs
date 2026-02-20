globalThis.process ??= {}; globalThis.process.env ??= {};
import { d as createAstro, c as createComponent, m as maybeRenderHead, e as addAttribute, s as spreadAttributes, f as renderSlot, a as renderTemplate } from './astro/server_tkEeHjRx.mjs';

const $$Astro = createAstro("https://purfence.com");
const $$Card = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Card;
  const {
    variant = "default",
    class: className = "",
    ...rest
  } = Astro2.props;
  const variantClasses = {
    default: "card",
    elevated: "card-elevated",
    featured: "card-featured"
  };
  const cardClasses = `${variantClasses[variant]} ${className}`.trim();
  return renderTemplate`${maybeRenderHead()}<article${addAttribute(cardClasses, "class")}${spreadAttributes(rest)}> ${renderSlot($$result, $$slots["default"])} </article>`;
}, "/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/components/ui/Card.astro", void 0);

export { $$Card as $ };
