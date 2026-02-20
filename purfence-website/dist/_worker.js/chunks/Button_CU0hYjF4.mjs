globalThis.process ??= {}; globalThis.process.env ??= {};
import { d as createAstro, c as createComponent, m as maybeRenderHead, e as addAttribute, s as spreadAttributes, f as renderSlot, a as renderTemplate } from './astro/server_tkEeHjRx.mjs';

const $$Astro = createAstro("https://purfence.com");
const $$Button = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Button;
  const {
    variant = "primary",
    size = "md",
    href,
    type = "button",
    disabled = false,
    class: className = "",
    ...rest
  } = Astro2.props;
  const baseClasses = "btn";
  const variantClasses = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    ghost: "btn-ghost",
    destructive: "btn-destructive"
  };
  const sizeClasses = {
    sm: "btn-sm",
    md: "btn-md",
    lg: "btn-lg"
  };
  const buttonClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`.trim();
  const isLink = Boolean(href);
  return renderTemplate`${isLink ? renderTemplate`${maybeRenderHead()}<a${addAttribute(href, "href")}${addAttribute(buttonClasses, "class")}${spreadAttributes(rest)}${addAttribute(disabled, "aria-disabled")}>${renderSlot($$result, $$slots["default"])}</a>` : renderTemplate`<button${addAttribute(type, "type")}${addAttribute(buttonClasses, "class")}${addAttribute(disabled, "disabled")}${spreadAttributes(rest)}>${renderSlot($$result, $$slots["default"])}</button>`}`;
}, "/Users/liaozijian/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/src/components/ui/Button.astro", void 0);

export { $$Button as $ };
