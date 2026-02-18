# Purfence Responsive Design Specifications

**Purpose**: Detailed responsive behavior and breakpoint specifications for the Purfence landing page.

---

## Breakpoint System

### Defined Breakpoints

```css
/* Mobile First Approach */
--breakpoint-sm: 640px;   /* Small tablets and large phones */
--breakpoint-md: 768px;   /* Tablets */
--breakpoint-lg: 1024px;  /* Small desktops and laptops */
--breakpoint-xl: 1280px;  /* Desktops */
--breakpoint-2xl: 1536px; /* Large desktops */
```

### Target Device Categories

| Category | Width Range | Typical Devices | Layout Strategy |
|----------|-------------|-----------------|-----------------|
| Mobile | < 640px | iPhone SE, iPhone 14, Android phones | Single column, stacked |
| Tablet | 640px - 1023px | iPad, iPad Mini, tablets | 2 columns, adjusted spacing |
| Desktop | ≥ 1024px | MacBook, laptops, monitors | 3 columns, full layout |
| Wide | ≥ 1280px | Large monitors | Max-width container |

---

## Responsive Typography

### Font Sizes by Breakpoint

#### Mobile (< 640px)

```css
--font-size-display: 36px;    /* Hero headline */
--font-size-h1: 28px;         /* Page title */
--font-size-h2: 24px;         /* Section heading */
--font-size-h3: 20px;         /* Subsection heading */
--font-size-body: 16px;       /* Body text (minimum readable) */
--font-size-small: 14px;      /* Secondary text */
```

#### Tablet (640px - 1023px)

```css
--font-size-display: 42px;
--font-size-h1: 32px;
--font-size-h2: 26px;
--font-size-h3: 22px;
--font-size-body: 16px;
```

#### Desktop (≥ 1024px)

```css
--font-size-display: 48px;
--font-size-h1: 36px;
--font-size-h2: 30px;
--font-size-h3: 24px;
--font-size-body: 16px;
```

### Line Height Adjustments

**Mobile**: Increased line height for better readability
```css
.line-height-mobile {
  line-height: 1.7; /* Body text */
}
```

**Desktop**: Standard line heights
```css
.line-height-desktop {
  line-height: 1.6; /* Body text */
}
```

---

## Component Responsive Behavior

### Hero Section

#### Mobile (< 640px)

**Layout**:
- Single column, centered
- Full-width container with 16px side padding
- Vertical spacing: 48px between elements

**Typography**:
- Headline: 36px, bold, 2 lines max
- Subheadline: 16px, 1.6 line height
- Max width: 100%

**Buttons**:
- Stacked vertically
- Full width on mobile (optional)
- Gap: 12px between buttons

**Visual Element**:
- Hidden or simplified
- Margin top: 32px

```html
<!-- Mobile Hero -->
<section class="hero-mobile">
  <h1 class="text-4xl">AI Enterprise<br>Organization OS</h1>
  <p class="text-base mt-4">Transform how your team works with AI-powered organization.</p>
  <div class="flex flex-col gap-3 mt-8">
    <a href="#download" class="btn-primary w-full">Get Started</a>
    <a href="#" class="btn-secondary w-full">View GitHub</a>
  </div>
</section>
```

#### Tablet (640px - 1023px)

**Layout**:
- Centered content
- Max-width: 640px
- Vertical spacing: 64px

**Typography**:
- Headline: 42px
- Subheadline: 18px

**Buttons**:
- Horizontal arrangement
- Gap: 16px

**Visual Element**:
- Visible, scaled appropriately

#### Desktop (≥ 1024px)

**Layout**:
- Centered or split layout
- Max-width: 1024px
- Vertical spacing: 96px top, 64px bottom

**Typography**:
- Headline: 48px
- Subheadline: 18px

**Buttons**:
- Horizontal arrangement
- Gap: 16px

**Visual Element**:
- Full size, positioned beside or below content

---

### Features Section

#### Mobile (< 640px)

**Grid**: 1 column
**Card Padding**: 24px
**Gap**: 16px between cards

```html
<div class="grid grid-cols-1 gap-4">
  <!-- Feature cards stack vertically -->
</div>
```

**Icon Size**: 40px × 40px container
**Title**: 18px
**Description**: 14px line height 1.6

#### Tablet (640px - 1023px)

**Grid**: 2 columns
**Card Padding**: 28px
**Gap**: 24px

```html
<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
  <!-- Feature cards in 2 columns -->
</div>
```

**Icon Size**: 44px × 44px container
**Title**: 20px
**Description**: 16px

#### Desktop (≥ 1024px)

**Grid**: 3 columns
**Card Padding**: 32px
**Gap**: 32px

```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  <!-- Feature cards in 3 columns -->
</div>
```

**Icon Size**: 48px × 48px container
**Title**: 20px
**Description**: 16px

---

### Download Section

#### Mobile (< 640px)

**Layout**: Stacked vertically
**Button Width**: Full width
**Gap**: 12px between buttons

```html
<div class="flex flex-col gap-3">
  <a href="#" class="download-btn w-full">macOS</a>
  <a href="#" class="download-btn w-full">Windows</a>
  <a href="#" class="download-btn w-full">Linux</a>
</div>
```

**Button Padding**: 14px 20px
**Icon**: 20px × 20px
**Text**: Single line or truncate

#### Tablet & Desktop (≥ 640px)

**Layout**: Horizontal arrangement
**Button Width**: Auto (min-width: 200px)
**Gap**: 16px between buttons

```html
<div class="flex flex-col sm:flex-row gap-4 justify-center">
  <a href="#" class="download-btn">macOS</a>
  <a href="#" class="download-btn">Windows</a>
  <a href="#" class="download-btn">Linux</a>
</div>
```

**Button Padding**: 16px 24px
**Icon**: 24px × 24px

---

### Navigation

#### Mobile (< 640px)

**Header**: Fixed height 64px
**Logo**: 18px font size
**Desktop Nav**: Hidden
**CTA Button**: Hidden
**Menu Toggle**: Visible (hamburger icon)

**Mobile Menu**:
- Full-width overlay
- Slides down from header
- Close button
- Stacked links with 16px gap
- Background: White with backdrop blur
- Padding: 16px

```html
<header class="header-mobile">
  <div class="flex items-center justify-between h-16 px-4">
    <a href="/" class="text-lg font-bold">Purfence</a>
    <button class="menu-toggle" aria-label="Toggle menu">
      <svg><!-- Hamburger icon --></svg>
    </button>
  </div>

  <!-- Mobile menu (hidden by default) -->
  <nav class="mobile-menu hidden">
    <div class="px-4 py-4 space-y-4">
      <a href="#features" class="block text-base font-medium">Features</a>
      <a href="#download" class="block text-base font-medium">Download</a>
      <a href="#" class="block w-full text-center px-4 py-3 bg-primary-600 text-white rounded-lg">
        Star on GitHub
      </a>
    </div>
  </nav>
</header>
```

#### Tablet & Desktop (≥ 640px)

**Header**: Fixed height 64px
**Logo**: 20px font size
**Desktop Nav**: Visible (horizontal)
**CTA Button**: Visible (≥ 640px)
**Menu Toggle**: Hidden

**Navigation Links**:
- Horizontal arrangement
- Gap: 32px between links
- Font size: 16px
- Hover: Underline animation

```html
<header class="header-desktop">
  <div class="flex items-center justify-between h-16 px-8">
    <a href="/" class="text-xl font-bold">Purfence</a>

    <nav class="hidden md:flex items-center gap-8">
      <a href="#features" class="text-base font-medium">Features</a>
      <a href="#download" class="text-base font-medium">Download</a>
      <a href="#" class="text-base font-medium">GitHub</a>
    </nav>

    <a href="#" class="hidden sm:inline-flex px-5 py-2.5 text-sm font-semibold bg-primary-600 text-white rounded-lg">
      Star on GitHub
    </a>
  </div>
</header>
```

---

### Footer

#### Mobile (< 640px)

**Layout**: Single column, stacked
**Padding**: 48px 16px 32px
**Text Alignment**: Center

**Columns**:
- All 5 columns stacked
- Gap: 32px between columns
- Brand column first
- Social icons centered

**Links**: Stacked, 12px gap
**Social Icons**: Centered, 16px gap

```html
<footer class="footer-mobile">
  <div class="px-4 py-12">
    <div class="space-y-8 text-center">
      <!-- Brand -->
      <div>
        <h3 class="text-xl font-bold text-white">Purfence</h3>
        <p class="text-sm text-gray-400 mt-2">AI Enterprise OS</p>
      </div>

      <!-- Links columns stacked -->
      <div class="space-y-6">
        <div>
          <h4 class="text-sm font-semibold text-gray-300 uppercase mb-3">Product</h4>
          <div class="space-y-2">
            <a href="#" class="block text-gray-400">Features</a>
            <a href="#" class="block text-gray-400">Download</a>
          </div>
        </div>
        <!-- Other columns -->
      </div>

      <!-- Social -->
      <div class="flex justify-center gap-4">
        <a href="#" class="text-gray-400">GitHub</a>
        <a href="#" class="text-gray-400">Twitter</a>
        <a href="#" class="text-gray-400">Discord</a>
      </div>
    </div>

    <!-- Bottom bar -->
    <div class="mt-8 pt-8 border-t border-gray-800 text-center">
      <p class="text-sm text-gray-500">© 2025 Purfence</p>
    </div>
  </div>
</footer>
```

#### Tablet (640px - 1023px)

**Layout**: 2 columns
**Grid**: 2 × 3 (first column spans 2 rows)
**Gap**: 24px

```html
<div class="grid grid-cols-2 gap-6">
  <div><!-- Brand --></div>
  <div><!-- Product links --></div>
  <div><!-- Resources links --></div>
  <div><!-- Company links --></div>
  <div><!-- Social --></div>
</div>
```

#### Desktop (≥ 1024px)

**Layout**: 5 columns
**Grid**: 5 columns, equal width
**Gap**: 32px

```html
<div class="grid grid-cols-5 gap-8">
  <div><!-- Brand --></div>
  <div><!-- Product links --></div>
  <div><!-- Resources links --></div>
  <div><!-- Company links --></div>
  <div><!-- Social --></div>
</div>
```

**Bottom Bar**:
- Flex row, space between
- Left: Copyright
- Right: Legal links

---

## Container & Spacing

### Container Widths

#### Mobile (< 640px)

```css
.container {
  width: 100%;
  padding: 0 16px; /* 16px side padding */
  max-width: 100%;
}
```

#### Tablet (640px - 1023px)

```css
.container {
  width: 100%;
  padding: 0 24px; /* 24px side padding */
  max-width: 640px;
  margin: 0 auto;
}
```

#### Desktop (≥ 1024px)

```css
.container {
  width: 100%;
  padding: 0 32px; /* 32px side padding */
  max-width: 1024px;
  margin: 0 auto;
}
```

#### Wide (≥ 1280px)

```css
.container {
  width: 100%;
  padding: 0 40px; /* 40px side padding */
  max-width: 1280px;
  margin: 0 auto;
}
```

### Section Padding

#### Mobile (< 640px)

```css
.section {
  padding: 48px 0; /* Compact sections */
}

.section-large {
  padding: 64px 0; /* Major sections */
}
```

#### Tablet (640px - 1023px)

```css
.section {
  padding: 64px 0;
}

.section-large {
  padding: 80px 0;
}
```

#### Desktop (≥ 1024px)

```css
.section {
  padding: 96px 0;
}

.section-large {
  padding: 128px 0;
}
```

---

## Touch Targets

### Minimum Sizes

**All Interactive Elements**: Minimum 44px × 44px

### Implementation

#### Buttons

```css
.btn {
  min-height: 44px;
  min-width: 44px;
  padding: 12px 24px;
}
```

#### Links in Navigation

```css
.nav-link {
  display: inline-block;
  padding: 12px 8px; /* Adds to touch target */
  min-height: 44px;
}
```

#### Icon Buttons

```css
.icon-btn {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
}
```

### Spacing Between Touch Targets

**Minimum**: 8px between targets
**Recommended**: 12-16px between targets

```css
/* Bad - too close */
.btn + .btn {
  margin-left: 4px;
}

/* Good - adequate spacing */
.btn + .btn {
  margin-left: 16px;
}
```

---

## Responsive Utilities

### Tailwind Responsive Classes

```html
<!-- Mobile first, then tablet/desktop -->
<div class="text-sm md:text-base lg:text-lg">
  Responsive text
</div>

<!-- Mobile: stacked, tablet+: row -->
<div class="flex flex-col md:flex-row gap-4">
  <div>Item 1</div>
  <div>Item 2</div>
</div>

<!-- Mobile: 1 col, tablet: 2 col, desktop: 3 col -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <!-- Grid items -->
</div>

<!-- Mobile: hidden, desktop+: visible -->
<div class="hidden md:block">
  Desktop content
</div>

<!-- Mobile: visible, tablet+: hidden -->
<div class="block md:hidden">
  Mobile only
</div>
```

### Custom Responsive Mixins

```css
/* Mobile */
@media (max-width: 639px) {
  .mobile-only {
    display: block;
  }
  .tablet-up {
    display: none;
  }
}

/* Tablet and up */
@media (min-width: 640px) {
  .tablet-up {
    display: block;
  }
  .mobile-only {
    display: none;
  }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .desktop-up {
    display: block;
  }
  .tablet-down {
    display: none;
  }
}
```

---

## Image Responsive Behavior

### Responsive Images

```html
<!-- Using srcset for different resolutions -->
<img
  src="image-800.jpg"
  srcset="
    image-400.jpg 400w,
    image-800.jpg 800w,
    image-1200.jpg 1200w
  "
  sizes="
    (max-width: 640px) 100vw,
    (max-width: 1024px) 50vw,
    33vw
  "
  alt="Description"
  loading="lazy"
/>
```

### Picture Element for Art Direction

```html
<picture>
  <!-- Mobile: Simple, close-up -->
  <source
    media="(max-width: 640px)"
    srcset="image-mobile.jpg"
  >
  <!-- Desktop: Detailed, wider -->
  <source
    media="(min-width: 1024px)"
    srcset="image-desktop.jpg"
  >
  <!-- Fallback -->
  <img src="image-desktop.jpg" alt="Description">
</picture>
```

### Container Queries (Future)

```css
/* When container queries are widely supported */
@container (min-width: 400px) {
  .card {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
}
```

---

## Performance Considerations

### Mobile Performance

**Critical CSS**: Inline above-the-fold styles
**Lazy Loading**: Below-fold images
**Reduced Animations**: Respect prefers-reduced-motion
**Optimized Images**: WebP format, proper sizing

### Desktop Enhancements

**Hover Effects**: More elaborate animations
**Parallax**: Subtle scroll effects (if appropriate)
**Higher Resolution Images**: 2x for retina displays

---

## Testing Checklist

### Mobile Testing (< 640px)

- [ ] All content is readable without horizontal scroll
- [ ] Touch targets are at least 44px × 44px
- [ ] Navigation works with hamburger menu
- [ ] Forms are easy to use (large inputs)
- [ ] Text is at least 16px (no zoom needed)
- [ ] Images scale properly
- [ ] No content overflow
- [ ] Buttons stack appropriately
- [ ] Load time is acceptable (< 3s on 3G)

### Tablet Testing (640px - 1023px)

- [ ] 2-column grids work properly
- [ ] Navigation switches to horizontal
- [ ] Touch targets are adequate
- [ ] Content is balanced in columns
- [ ] No awkward whitespace
- [ ] Interactive elements are accessible

### Desktop Testing (≥ 1024px)

- [ ] 3-column grids display correctly
- [ ] Hover states work
- [ ] Navigation is fully expanded
- [ ] Content is centered and balanced
- [ ] Max-width containers work
- [ ] Animations are smooth

### Cross-Browser Testing

- [ ] Chrome (desktop & mobile)
- [ ] Firefox (desktop & mobile)
- [ ] Safari (desktop & iOS)
- [ ] Edge (desktop)
- [ ] Samsung Internet (Android)
- [ ] Multiple screen resolutions

---

## Responsive Design Patterns

### Mobile-First Approach

```css
/* Base styles for mobile */
.card {
  padding: 16px;
  background: white;
  border-radius: 8px;
}

/* Tablet enhancements */
@media (min-width: 640px) {
  .card {
    padding: 24px;
  }
}

/* Desktop enhancements */
@media (min-width: 1024px) {
  .card {
    padding: 32px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }
}
```

### Container Queries Pattern (Future)

```css
/* Component that adapts to container size */
.card-container {
  container-type: inline-size;
}

@container (min-width: 400px) {
  .card {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
}
```

### Fluid Typography

```css
/* Font size that scales between breakpoints */
h1 {
  font-size: clamp(28px, 5vw, 48px);
}

/* Calculated based on viewport width */
h2 {
  font-size: calc(24px + 0.5vw);
}
```

---

## Common Responsive Issues & Solutions

### Issue: Content Overflow on Mobile

**Problem**: Text or images cause horizontal scroll

**Solution**:
```css
/* Prevent overflow */
body {
  overflow-x: hidden;
}

/* Make images responsive */
img {
  max-width: 100%;
  height: auto;
}

/* Handle long words */
.break-word {
  overflow-wrap: break-word;
  word-break: break-word;
}
```

### Issue: Touch Targets Too Small

**Problem**: Buttons or links are hard to tap

**Solution**:
```css
.button {
  min-height: 44px;
  min-width: 44px;
  padding: 12px 24px;
}

/* Add padding to inline elements */
.link {
  display: inline-block;
  padding: 8px 12px;
}
```

### Issue: Text Too Small on Mobile

**Problem**: User needs to zoom to read

**Solution**:
```css
/* Never go below 16px for body text */
body {
  font-size: 16px;
}

/* Use relative units */
h1 {
  font-size: 2em; /* 32px at 16px base */
}
```

### Issue: Navigation Overflows on Small Screens

**Problem**: Horizontal nav wraps or overflows

**Solution**:
```css
/* Hide desktop nav on mobile */
@media (max-width: 639px) {
  .desktop-nav {
    display: none;
  }
  .mobile-menu-toggle {
    display: block;
  }
}
```

---

## Tools & Resources

### Browser DevTools

**Chrome DevTools**:
- Device Mode (Cmd+Shift+M / Ctrl+Shift+M)
- Network throttling
- Lighthouse audits

**Firefox Responsive Design Mode**:
- Responsive Design Mode (Cmd+Ctrl+Shift+M / Ctrl+Shift+M)

### Testing Tools

**BrowserStack**: Cross-browser testing
**LambdaTest**: Real device cloud
**Chrome DevTools Device Mode**: Quick testing

### Validation Tools

**W3C Mobile OK Checker**: https://validator.w3.org/mobile/
**Google PageSpeed Insights**: https://pagespeed.web.dev/
**Lighthouse**: Built into Chrome DevTools

---

**Document Version**: 1.0
**Last Updated**: 2025-02-18
**Next Review**: After implementation
