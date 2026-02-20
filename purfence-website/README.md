# Purfence Official Website

The official website for Purfence - fast, lightweight malware protection for Windows & macOS.

## Project Overview

This is a complete, production-ready website built with:

- **Astro** - Modern static site generator
- **Tailwind CSS** - Utility-first CSS framework
- **TypeScript** - Type safety and better developer experience
- **Cloudflare Pages** - Global edge deployment

## Features

- **7 Core Pages:** Homepage, Features, Download, Pricing, About, Resources, Contact
- **Responsive Design:** Mobile-first approach with 5 breakpoints
- **Accessibility:** WCAG 2.1 Level AA compliant
- **Performance:** Optimized for Core Web Vitals
- **SEO:** Optimized meta tags, sitemap, and structured data
- **Zero Data Collection:** Privacy-focused design

## Tech Stack

- **Framework:** Astro 5.17
- **Styling:** Tailwind CSS 3.4
- **Language:** TypeScript (strict mode)
- **Deployment:** Cloudflare Pages (static)
- **Fonts:** Inter (Google Fonts)

## Quick Start

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The development server will start at `http://localhost:4321`

## Project Structure

```
purfence-website/
├── public/                  # Static assets
│   ├── favicon.svg         # Site favicon
│   └── robots.txt          # SEO robots file
├── src/
│   ├── components/         # Reusable components
│   │   ├── layout/         # Layout components (Header, Footer)
│   │   └── ui/             # UI components (Button, Card, etc.)
│   ├── layouts/            # Page layouts
│   │   └── Layout.astro    # Base layout with SEO
│   ├── pages/              # Page routes
│   │   ├── index.astro     # Homepage
│   │   ├── features.astro  # Features page
│   │   ├── download.astro  # Download page
│   │   ├── pricing.astro   # Pricing page
│   │   ├── about.astro     # About page
│   │   ├── resources.astro # Resources page
│   │   ├── contact.astro   # Contact page
│   │   ├── privacy.astro   # Privacy policy
│   │   └── terms.astro     # Terms of service
│   └── styles/             # Global styles
│       └── global.css      # Tailwind + custom CSS
├── astro.config.mjs        # Astro configuration
├── tailwind.config.mjs     # Tailwind configuration
├── package.json            # Project dependencies
├── DEPLOYMENT.md           # Deployment guide
└── README.md               # This file
```

## Design System

The site uses a comprehensive design system with:

- **Colors:** Brand Blue (#0F4C81), Success Green (#00C853), Gray scale
- **Typography:** Inter font, systematic scale (12px to 48px)
- **Spacing:** 8px-based scale
- **Shadows:** 5 elevation levels
- **Border Radius:** 0, 4px, 8px, 16px, 24px, full

See `tailwind.config.mjs` for complete design tokens.

## Pages

### Homepage (`/`)
Hero section, social proof, differentiators, features preview, testimonials, pricing preview, CTA

### Features (`/features`)
Real-time scanning, automatic updates, quarantine management, custom scans, detailed reports, technical specs

### Download (`/download`)
Platform selection (Windows/macOS), system requirements, installation guide, SHA256 checksums, release notes

### Pricing (`/pricing`)
Free, Premium ($4.99/mo or $39.99/yr), Business ($49/seat/yr), feature comparison, FAQ

### About (`/about`)
Mission, story, values, team

### Resources (`/resources`)
Documentation links, community resources, FAQ highlights

### Contact (`/contact`)
Contact form, alternative contact methods, office hours

### Legal Pages
- Privacy Policy (`/privacy`)
- Terms of Service (`/terms`)

## Responsive Breakpoints

- **Mobile:** 375px - 767px (1 column, hamburger menu)
- **Tablet:** 768px - 1023px (2 columns, adapted nav)
- **Desktop:** 1024px - 1439px (3-4 columns, full nav)
- **Wide:** 1440px - 1919px (max-width containers)
- **Ultra Wide:** 1920px+ (max-width containers)

## Accessibility

- **WCAG 2.1 Level AA** compliant
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Skip to main content link
- Focus indicators
- Color contrast 4.5:1 minimum
- Touch targets 44x44px minimum
- Screen reader support

## Performance

Optimized for Core Web Vitals:

- **LCP < 2.5s** - Preload critical resources, inline critical CSS
- **FID < 100ms** - Minimal JavaScript, code splitting
- **CLS < 0.1** - Reserve space for dynamic content

Techniques:
- Static site generation (pre-rendering)
- Lazy load images below fold
- Minified CSS/JS
- Cloudflare CDN delivery
- Font optimization (preload, display swap)

## Deployment

### Cloudflare Pages (Recommended)

1. Build the site: `npm run build`
2. Upload `dist/` folder to Cloudflare Pages
3. Configure custom domain
4. Enable automatic HTTPS

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

### Manual Deployment

```bash
npm run build
# Deploy dist/ folder to any static hosting service
```

## Development

### Add a new page

1. Create file in `src/pages/` (e.g., `new-page.astro`)
2. Add content using existing components
3. Import and use Layout, Header, Footer components
4. Test locally: `npm run dev`

### Modify styling

1. Edit `tailwind.config.mjs` for design tokens
2. Edit `src/styles/global.css` for global styles
3. Use Tailwind utility classes in components

### Add a component

1. Create component in `src/components/ui/` or `src/components/layout/`
2. Follow existing component patterns
3. Use TypeScript props interface
4. Export and use in pages

## Testing

### Local Testing

```bash
npm run dev          # Development server
npm run build        # Production build
npm run preview      # Preview production build
```

### Accessibility Testing

- Keyboard navigation (Tab through entire site)
- Screen reader testing (NVDA, VoiceOver)
- Color contrast verification
- Touch target sizes (44x44px minimum)

### Performance Testing

- Lighthouse audit (target: 90+ all categories)
- Core Web Vitals (Good range)
- Mobile-friendly test (pass)

## Browser Support

- Chrome/Edge 120+ (latest 2 versions)
- Firefox 121+ (latest 2 versions)
- Safari 17+ (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Support

For issues or questions:

- **Documentation:** See [DEPLOYMENT.md](./DEPLOYMENT.md)
- **Issues:** Create an issue in the repository
- **Email:** web-team@purfence.com

## License

Copyright © 2026 Purfence. All rights reserved.

---

**Version:** 1.0.0
**Last Updated:** February 18, 2026
