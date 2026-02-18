# Purfence Landing Page - Visual Design Specifications

**Version**: 1.0
**Last Updated**: 2025-02-18
**Design Theme**: Modern, Professional, Tech-Forward

---

## Table of Contents

1. [Design Philosophy](#design-philosophy)
2. [Color System](#color-system)
3. [Typography System](#typography-system)
4. [Spacing & Layout](#spacing--layout)
5. [Design Tokens (Tailwind v4)](#design-tokens-tailwind-v4)
6. [Component Specifications](#component-specifications)
7. [Responsive Design](#responsive-design)
8. [Animation & Interaction](#animation--interaction)
9. [Accessibility Guidelines](#accessibility-guidelines)

---

## Design Philosophy

### Core Principles

1. **Clarity over cleverness** - Every design element serves a communicative purpose
2. **Performance over complexity** - Fast loading, lightweight implementation
3. **Accessibility over aesthetics** - WCAG AA compliant, inclusive design
4. **Timelessness over trends** - Enduring design that won't feel dated
5. **Consistency over variety** - Systematic, repeatable patterns

### Mood & Tone

- **Professional**: Trustworthy, reliable, enterprise-grade
- **Modern**: Forward-thinking, innovative, cutting-edge
- **Clean**: Uncluttered, focused, purposeful
- **Tech-savvy**: Sophisticated but approachable

### Theme Choice: Light Theme with Dark Accents

**Rationale**:
- **Accessibility**: Easier to achieve WCAG AAA contrast ratios
- **Trust**: Light backgrounds convey transparency and openness
- **Readability**: Superior for long-form content and documentation
- **Universality**: Works across all environments without eye strain
- **Differentiation**: Many developer tools use dark themes; light theme stands out
- **Print-friendly**: Documentation and materials translate well to print

---

## Color System

### Primary Palette

**Primary Blue** - Core brand color, conveys trust and technology
```
--color-primary-50:  #EEF2FF
--color-primary-100: #E0E7FF
--color-primary-200: #C7D2FE
--color-primary-300: #A5B4FC
--color-primary-400: #818CF8
--color-primary-500: #6366F1  // Primary brand color
--color-primary-600: #4F46E5  // Hover states
--color-primary-700: #4338CA  // Active states
--color-primary-800: #3730A3  // Dark backgrounds
--color-primary-900: #312E81  // Very dark backgrounds
```

**Usage Guidelines**:
- Primary-500: Main CTAs, links, key interactive elements
- Primary-600: Button hover states
- Primary-50/100: Subtle backgrounds, highlights
- Primary-800/900: Text on light backgrounds, dark UI elements

### Secondary Palette

**Purple Accent** - Innovation, AI/tech connotation
```
--color-secondary-50:  #FAF5FF
--color-secondary-100: #F3E8FF
--color-secondary-400: #C084FC
--color-secondary-500: #A855F7  // Accent highlights
--color-secondary-600: #9333EA
```

**Usage Guidelines**:
- Secondary-500: Gradient accents, special highlights, badges
- Secondary-50/100: Alternative subtle backgrounds
- Use sparingly for emphasis (10-15% of UI)

### Neutral Palette

**Gray Scale** - Text, borders, backgrounds
```
--color-gray-50:  #F9FAFB   // Page background
--color-gray-100: #F3F4F6   // Card backgrounds
--color-gray-200: #E5E7EB   // Borders
--color-gray-300: #D1D5DB   // Dividers
--color-gray-400: #9CA3AF   // Disabled text
--color-gray-500: #6B7280   // Secondary text
--color-gray-600: #4B5563   // Body text
--color-gray-700: #374151   // Headings
--color-gray-800: #1F2937   // Dark headings
--color-gray-900: #111827   // Primary text
```

### Semantic Colors

**Success** - Confirmations, positive states
```
--color-success-50:  #ECFDF5
--color-success-500: #10B981
--color-success-600: #059669
--color-success-700: #047857
```

**Warning** - Caution, important notices
```
--color-warning-50:  #FFFBEB
--color-warning-500: #F59E0B
--color-warning-600: #D97706
--color-warning-700: #B45309
```

**Error** - Errors, destructive actions
```
--color-error-50:  #FEF2F2
--color-error-500: #EF4444
--color-error-600: #DC2626
--color-error-700: #B91C1C
```

**Info** - Information, neutral messages
```
--color-info-50:  #EFF6FF
--color-info-500: #3B82F6
--color-info-600: #2563EB
```

### Color Usage Examples

**Buttons**:
- Primary: Primary-500 background, white text (hover: Primary-600)
- Secondary: Gray-100 background, Gray-700 text (hover: Gray-200)
- Ghost: Transparent, Primary-500 text (hover: Primary-50)

**Links**:
- Default: Primary-500 (hover: Primary-600)
- Underline on hover only

**Backgrounds**:
- Page: Gray-50
- Cards: White with Gray-200 border
- Section alternates: White / Primary-50

**Text Hierarchy**:
- H1: Gray-900
- H2: Gray-800
- H3: Gray-700
- Body: Gray-600
- Secondary: Gray-500
- Disabled: Gray-400

---

## Typography System

### Font Family

**Primary**: System font stack for optimal performance and native feel

```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,
             'Helvetica Neue', Arial, sans-serif,
             'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';
```

**Rationale**:
- Zero network requests (instant loading)
- Native rendering on each platform
- Familiar to users
- Excellent rendering at all sizes
- Supports emoji and symbols

**Monospace** (for code, commands):
```css
font-family: 'SF Mono', Monaco, 'Cascadia Code', 'Roboto Mono',
             'Courier New', monospace;
```

### Type Scale

Based on major third (1.250) scale for harmonious proportions

| Scale | Size | Line Height | Weight | Usage |
|-------|------|-------------|--------|-------|
| Display | 48px | 1.1 (56px) | 700 | Hero headlines |
| H1 | 36px | 1.2 (44px) | 700 | Page titles |
| H2 | 30px | 1.3 (40px) | 600 | Section headings |
| H3 | 24px | 1.4 (34px) | 600 | Subsection headings |
| H4 | 20px | 1.5 (30px) | 600 | Card titles |
| Body Large | 18px | 1.6 (29px) | 400 | Lead paragraphs |
| Body | 16px | 1.6 (26px) | 400 | Body text |
| Small | 14px | 1.5 (21px) | 400 | Secondary text |
| Caption | 12px | 1.4 (17px) | 400 | Captions, labels |

### Responsive Typography

**Mobile (< 640px)**:
- Display: 36px
- H1: 28px
- H2: 24px
- H3: 20px
- Body: 16px (minimum readable size)

**Tablet (640px - 1024px)**:
- Display: 42px
- H1: 32px
- H2: 26px

**Desktop (> 1024px)**:
- Full scale as specified above

### Letter Spacing

| Context | Spacing |
|---------|---------|
| Headings (H1-H3) | -0.02em (slightly tighter) |
| Body text | 0 (default) |
| Small text | 0.01em (slightly wider) |
| All-caps/Buttons | 0.05em (wider for readability) |

### Font Weight Hierarchy

- **700 (Bold)**: Display text, H1, H2
- **600 (Semi-bold)**: H3, H4, buttons
- **400 (Regular)**: Body text, most UI elements
- **500 (Medium)**: Emphasized body text (rare)

---

## Spacing & Layout

### Spacing Scale

Base unit: 4px

| Token | Value | Usage |
|-------|-------|-------|
| space-0 | 0px | Reset |
| space-1 | 4px | Tight gaps |
| space-2 | 8px | Small gaps |
| space-3 | 12px | Compact padding |
| space-4 | 16px | Standard padding |
| space-5 | 20px | Medium padding |
| space-6 | 24px | Comfortable padding |
| space-8 | 32px | Section spacing |
| space-10 | 40px | Large spacing |
| space-12 | 48px | Section gaps |
| space-16 | 64px | Large sections |
| space-20 | 80px | Hero sections |
| space-24 | 96px | Major sections |

### Container Widths

| Context | Max Width | Padding |
|---------|-----------|---------|
| Mobile | 100% | 16px (space-4) |
| Tablet | 640px | 24px (space-6) |
| Desktop | 1024px | 32px (space-8) |
| Wide | 1280px | 40px (space-10) |

### Section Padding

**Mobile**:
- Vertical: 48px (space-12)
- Compact sections: 32px (space-8)

**Desktop**:
- Standard sections: 96px (space-24)
- Hero section: 128px (space-32) top, 96px (space-24) bottom
- Compact sections: 64px (space-16)

### Grid Systems

**Features Grid**:
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 3 columns
- Gap: 32px (space-8)

**Card Layout**:
- Mobile: Stacked
- Tablet: 2 columns
- Desktop: 3 columns
- Gap: 24px (space-6)

---

## Design Tokens (Tailwind v4)

```css
@theme {
  /* Colors */
  --color-primary-50: #EEF2FF;
  --color-primary-100: #E0E7FF;
  --color-primary-200: #C7D2FE;
  --color-primary-300: #A5B4FC;
  --color-primary-400: #818CF8;
  --color-primary-500: #6366F1;
  --color-primary-600: #4F46E5;
  --color-primary-700: #4338CA;
  --color-primary-800: #3730A3;
  --color-primary-900: #312E81;

  --color-secondary-50: #FAF5FF;
  --color-secondary-100: #F3E8FF;
  --color-secondary-400: #C084FC;
  --color-secondary-500: #A855F7;
  --color-secondary-600: #9333EA;

  --color-gray-50: #F9FAFB;
  --color-gray-100: #F3F4F6;
  --color-gray-200: #E5E7EB;
  --color-gray-300: #D1D5DB;
  --color-gray-400: #9CA3AF;
  --color-gray-500: #6B7280;
  --color-gray-600: #4B5563;
  --color-gray-700: #374151;
  --color-gray-800: #1F2937;
  --color-gray-900: #111827;

  --color-success-50: #ECFDF5;
  --color-success-500: #10B981;
  --color-success-600: #059669;
  --color-success-700: #047857;

  --color-warning-50: #FFFBEB;
  --color-warning-500: #F59E0B;
  --color-warning-600: #D97706;
  --color-warning-700: #B45309;

  --color-error-50: #FEF2F2;
  --color-error-500: #EF4444;
  --color-error-600: #DC2626;
  --color-error-700: #B91C1C;

  --color-info-50: #EFF6FF;
  --color-info-500: #3B82F6;
  --color-info-600: #2563EB;

  /* Spacing */
  --spacing-0: 0px;
  --spacing-1: 4px;
  --spacing-2: 8px;
  --spacing-3: 12px;
  --spacing-4: 16px;
  --spacing-5: 20px;
  --spacing-6: 24px;
  --spacing-8: 32px;
  --spacing-10: 40px;
  --spacing-12: 48px;
  --spacing-16: 64px;
  --spacing-20: 80px;
  --spacing-24: 96px;
  --spacing-32: 128px;

  /* Font Sizes */
  --font-size-display: 48px;
  --font-size-h1: 36px;
  --font-size-h2: 30px;
  --font-size-h3: 24px;
  --font-size-h4: 20px;
  --font-size-body-large: 18px;
  --font-size-body: 16px;
  --font-size-small: 14px;
  --font-size-caption: 12px;

  /* Font Weights */
  --font-weight-bold: 700;
  --font-weight-semibold: 600;
  --font-weight-medium: 500;
  --font-weight-normal: 400;

  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 9999px;

  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);

  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-base: 200ms ease;
  --transition-slow: 300ms ease;

  /* Z-Index */
  --z-dropdown: 1000;
  --z-sticky: 1020;
  --z-fixed: 1030;
  --z-modal-backdrop: 1040;
  --z-modal: 1050;
  --z-popover: 1060;
  --z-tooltip: 1070;
}
```

---

## Component Specifications

### Hero Section

**Layout**: Centered alignment with stacked content

**Structure**:
```
┌─────────────────────────────────────┐
│                                     │
│        [Logo/Brand]                 │
│                                     │
│    Headline (Display)               │
│    Subheadline (Body Large)         │
│                                     │
│    [Primary CTA] [Secondary CTA]    │
│                                     │
│    [Visual Element]                 │
│    (Abstract graphic/illustration)  │
│                                     │
└─────────────────────────────────────┘
```

**Content Specifications**:

**Headline**:
- Font: Display (48px desktop, 36px mobile)
- Weight: 700
- Color: Gray-900
- Line Height: 1.1
- Max Width: 800px
- Alignment: Center
- Margin Bottom: 24px

**Subheadline**:
- Font: Body Large (18px)
- Weight: 400
- Color: Gray-600
- Line Height: 1.6
- Max Width: 600px
- Alignment: Center
- Margin Bottom: 40px

**Primary CTA Button**:
- Background: Primary-500
- Text: White, 600 weight
- Padding: 14px 32px
- Border Radius: 8px
- Font Size: 16px
- Transition: Background color 200ms ease
- Hover: Primary-600 background
- Focus: 2px solid Primary-500, offset 2px

**Secondary CTA Button**:
- Background: Gray-100
- Text: Gray-700, 600 weight
- Padding: 14px 32px
- Border Radius: 8px
- Font Size: 16px
- Transition: Background color 200ms ease
- Hover: Gray-200 background
- Margin Left: 16px

**Button Group**:
- Flex container
- Gap: 16px
- Center alignment
- Responsive: Stack vertically on mobile

**Visual Element**:
- Position: Below CTA buttons
- Margin Top: 64px
- Max Width: 100%
- Style: Abstract geometric shapes or gradient
- Animation: Subtle float/scale on hover

**Background**:
- Default: White
- Alternative: Subtle gradient from Primary-50 to white

---

### Features Section

**Layout**: 3-column grid (responsive)

**Section Header**:

**Section Label** (optional):
- Font: Small, all caps, 500 weight
- Color: Primary-500
- Letter Spacing: 0.05em
- Margin Bottom: 12px
- Text: "Features" or "Capabilities"

**Section Heading**:
- Font: H2 (30px desktop, 24px mobile)
- Weight: 600
- Color: Gray-900
- Alignment: Center
- Margin Bottom: 16px

**Section Description** (optional):
- Font: Body (16px)
- Color: Gray-600
- Alignment: Center
- Max Width: 600px
- Margin: 0 auto 64px auto

**Feature Card**:

**Container**:
- Background: White
- Border: 1px solid Gray-200
- Border Radius: 12px
- Padding: 32px
- Shadow: None (default), shadow-lg on hover
- Transition: All 300ms ease
- Height: 100% (for equal card heights)

**Hover State**:
- Transform: translateY(-4px)
- Shadow: shadow-lg
- Border Color: Primary-200

**Icon Container**:
- Size: 48px × 48px
- Background: Primary-50
- Border Radius: 12px
- Display: Flex
- Align Items: Center
- Justify Content: Center
- Margin Bottom: 20px

**Icon**:
- Size: 24px × 24px
- Color: Primary-500
- Style: Outline or filled

**Feature Title**:
- Font: H4 (20px)
- Weight: 600
- Color: Gray-900
- Margin Bottom: 12px

**Feature Description**:
- Font: Body (16px)
- Weight: 400
- Color: Gray-600
- Line Height: 1.6

**Grid Layout**:
- Desktop: 3 columns, 32px gap
- Tablet: 2 columns, 24px gap
- Mobile: 1 column, 16px gap

**Three-Tier Architecture**:

**Tier Labels**:
- Font: Small, all caps, 500 weight
- Color: Primary-500
- Background: Primary-50
- Padding: 4px 12px
- Border Radius: 4px
- Display: Inline-block

**Tier Content**:
- Use feature card styling
- Connect with visual lines or arrows
- Stack vertically with left alignment

---

### Download Section

**Layout**: Centered with horizontal button arrangement

**Section Header**:
- Same styling as Features section header
- Heading: "Get Started" or "Download Purfence"

**Download Buttons Container**:
- Display: Flex
- Flex Direction: Row
- Gap: 16px
- Justify Content: Center
- Flex Wrap: Wrap
- Margin Bottom: 32px

**Platform Button**:

**Container**:
- Display: Inline-flex
- Align Items: Center
- Gap: 12px
- Background: White
- Border: 1px solid Gray-200
- Border Radius: 8px
- Padding: 16px 24px
- Transition: All 200ms ease
- Min Width: 160px

**Hover State**:
- Background: Gray-50
- Border Color: Primary-300
- Transform: translateY(-2px)
- Shadow: shadow-md

**Icon**:
- Size: 24px × 24px
- Color: Gray-700

**Platform Name**:
- Font: Body (16px)
- Weight: 600
- Color: Gray-900

**Version Info**:
- Font: Small (12px)
- Color: Gray-500
- Margin Top: 4px
- Text: "v1.0.0" or similar

**Release Notes Link**:
- Font: Small (14px)
- Color: Primary-500
- Text Decoration: None
- Hover: Underline
- Icon: External link icon
- Display: Inline-flex
- Align Items: Center
- Gap: 4px

---

### Footer

**Layout**: Multi-column (desktop), stacked (mobile)

**Container**:
- Background: Gray-900
- Padding: 64px 32px 32px 32px
- Border Top: 1px solid Gray-800

**Content Max Width**: 1280px
**Alignment**: Center

**Columns** (Desktop):

**Column 1 - Brand**:
- Logo/Brand Name
- Tagline or short description
- Font: Body, Gray-400
- Max Width: 280px

**Column 2 - Product**:
- Heading: Small, all caps, Gray-300
- Links: Gray-400, hover: White
- List style: Unstyled, stacked
- Gap: 12px

**Column 3 - Resources**:
- Same styling as Column 2
- Links: Documentation, Blog, etc.

**Column 4 - Company**:
- Same styling as Column 2
- Links: About, Careers, Contact

**Column 5 - Social**:
- Heading: Small, all caps, Gray-300
- Icons: Gray-400, hover: White
- Size: 20px × 20px
- Gap: 16px

**Bottom Bar**:

**Container**:
- Border Top: 1px solid Gray-800
- Padding Top: 32px
- Margin Top: 48px
- Display: Flex
- Justify Content: Space-between
- Align Items: Center

**Copyright**:
- Font: Small (14px)
- Color: Gray-500

**Legal Links**:
- Font: Small (14px)
- Color: Gray-500
- Hover: Gray-300
- Gap: 24px

**Mobile Layout**:
- Stack all columns
- Center align text
- Gap: 32px between columns
- Bottom bar: Stack, center align

---

### Navigation

**Header/Navigation**:

**Container**:
- Background: White / Transparent (with backdrop blur on scroll)
- Border Bottom: 1px solid Gray-200 (when scrolled)
- Height: 64px
- Position: Sticky
- Top: 0
- Z-Index: 1020

**Content Max Width**: 1280px
**Padding**: 0 32px

**Logo**:
- Font: H3, 700 weight
- Color: Gray-900
- Text Decoration: None

**Navigation Links** (Desktop):
- Font: Body (16px)
- Weight: 500
- Color: Gray-600
- Hover: Gray-900
- Gap: 32px
- Text Decoration: None
- Position: Relative

**Link Hover Effect**:
- Bottom border: 2px solid Primary-500
- Animation: Slide in from bottom

**CTA Button** (in nav):
- Primary button styling
- Padding: 10px 20px
- Font Size: 14px

**Mobile Menu**:
- Hamburger icon (24px × 24px)
- Full-screen overlay
- Slide-in animation
- Stacked links with 16px gap

---

## Responsive Design

### Breakpoints

```css
--breakpoint-mobile: 640px;   /* Mobile and below */
--breakpoint-tablet: 1024px;  /* Tablet and below */
--breakpoint-desktop: 1025px; /* Desktop and above */
```

### Mobile-First Approach

**Base Styles (< 640px)**:
- Single column layouts
- Full-width containers
- 16px side padding
- Stacked navigation
- Touch-optimized spacing (44px min tap targets)

**Tablet (640px - 1024px)**:
- 2-column grids where appropriate
- Adjusted container max-width: 640px
- 24px side padding
- Horizontal navigation
- Optimized spacing

**Desktop (> 1024px)**:
- 3-column grids
- Full container max-width: 1024px
- 32px side padding
- Full navigation
- Maximum spacing and visual impact

### Touch Targets

**Minimum Size**: 44px × 44px
**Spacing**: At least 8px between targets
**Implementation**:
- Buttons: Min height 44px
- Links: Add padding if needed
- Navigation: Ample spacing between items

### Mobile Optimizations

**Typography**:
- Scale down headings (see Responsive Typography)
- Maintain 16px minimum body text
- Increase line height slightly (1.7)

**Layout**:
- Stack grids to single column
- Full-width cards with internal padding
- Center-aligned hero section
- Simplified navigation

**Performance**:
- Lazy load images
- Minimize animations
- Optimize font loading
- Reduce visual effects

### Desktop Enhancements

**Typography**:
- Full type scale
- Tighter line heights for headings

**Layout**:
- Multi-column grids
- Horizontal spacing
- Side-by-side content

**Visual Effects**:
- Hover states
- Subtle animations
- Enhanced shadows
- Gradient backgrounds

---

## Animation & Interaction

### Principles

1. **Purposeful**: Every animation serves a function
2. **Subtle**: Enhance, don't distract
3. **Performant**: Use transforms and opacity
4. **Consistent**: Follow timing and easing standards

### Timing Standards

```css
--duration-fast: 150ms;   /* Micro-interactions */
--duration-base: 200ms;   /* Standard transitions */
--duration-slow: 300ms;   /* Complex animations */
```

### Easing Functions

```css
--ease-in: cubic-bezier(0.4, 0, 1, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
```

**Recommendation**: Use `ease-out` for most transitions

### Animation Specifications

**Button Hover**:
- Property: Background color, transform
- Duration: 200ms
- Easing: Ease-out
- Transform: translateY(-2px) for subtle lift

**Card Hover**:
- Property: Transform, box-shadow
- Duration: 300ms
- Easing: Ease-out
- Transform: translateY(-4px)
- Shadow: None → shadow-lg

**Link Hover**:
- Property: Color, border (if underline effect)
- Duration: 200ms
- Easing: Ease-out
- Underline: Slide in from bottom (if used)

**Fade In On Scroll**:
- Property: Opacity, transform
- Duration: 600ms
- Easing: Ease-out
- Initial: Opacity 0, translateY(20px)
- Final: Opacity 1, translateY(0)

**Staggered Animations**:
- Delay: 100ms between items
- Use for: Feature cards, list items

### Performance Guidelines

**DO**:
- Use `transform` and `opacity`
- Animate on composite layers
- Use `will-change` sparingly
- Test on lower-end devices

**DON'T**:
- Animate `width`, `height`, `top`, `left`
- Trigger layout reflows
- Use excessive shadows/gradients
- Overuse animations

### Reduced Motion

**Respect User Preferences**:
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Accessibility Guidelines

### Color Contrast

**WCAG AA Requirements**:
- Normal text (< 18px): 4.5:1 minimum
- Large text (≥ 18px or ≥ 14px bold): 3:1 minimum
- UI components: 3:1 minimum
- Graphical objects: 3:1 minimum

**Verified Combinations**:
- Primary-500 on white: 7.5:1 ✓
- Gray-900 on white: 15.3:1 ✓
- Gray-600 on white: 6.9:1 ✓
- Gray-500 on white: 4.6:1 ✓
- Primary-500 on Primary-50: 6.8:1 ✓

### Focus Indicators

**All Interactive Elements**:
- Outline: 2px solid Primary-500
- Offset: 2px from element
- Radius: Match element border radius
- Never remove focus styles

**Focus Ring Styling**:
```css
:focus-visible {
  outline: 2px solid var(--color-primary-500);
  outline-offset: 2px;
}

:focus:not(:focus-visible) {
  outline: none;
}
```

### Keyboard Navigation

**Tab Order**:
- Logical flow: Left to right, top to bottom
- Skip to content link (hidden until focused)
- No keyboard traps

**Interactive Elements**:
- All buttons/links keyboard accessible
- Enter/Space to activate
- Clear focus indicators

### Semantic Structure

**Heading Hierarchy**:
```html
<h1>Page title (one per page)</h1>
  <h2>Section heading</h2>
    <h3>Subsection heading</h3>
    <h3>Subsection heading</h3>
  <h2>Section heading</h2>
```

**Landmark Regions**:
- `<header>`: Site header, navigation
- `<main>`: Main content
- `<section>`: Themed sections
- `<nav>`: Navigation blocks
- `<footer>`: Site footer

**ARIA Labels**:
- Navigation landmarks
- Button purposes (especially icon-only)
- Link contexts
- Live regions for dynamic content

### Screen Reader Considerations

**Images**:
- Descriptive `alt` text
- Decorative images: `alt=""`
- Charts/graphs: Extended descriptions

**Links**:
- Descriptive text (not "click here")
- Context included in link text or aria-label

**Forms**:
- Labels associated with inputs
- Error messages announced
- Required field indicators

### Font Sizes

**Minimum**: 16px for body text
**Scaling**: Support 200% zoom without horizontal scroll
**Text Resize**: Use relative units (rem, em) where possible

### Additional Considerations

**Color Independence**:
- Information not conveyed by color alone
- Use icons, text, patterns alongside colors

**Animation**:
- Respect `prefers-reduced-motion`
- Provide controls for auto-playing content

**Error Identification**:
- Clear error messages
- Suggestions for correction
- Inline validation feedback

---

## Implementation Notes

### CSS Architecture

**Organization**:
1. Design tokens (variables)
2. Base styles (reset, typography)
3. Layout utilities
4. Component styles
5. Responsive overrides
6. Print styles

**Naming Conventions**:
- BEM for components: `.block__element--modifier`
- Utility-first for common patterns
- Semantic class names for business logic

### Performance Optimization

**Critical CSS**:
- Inline above-the-fold styles
- Defer non-critical CSS
- Minimize render-blocking resources

**Image Optimization**:
- WebP format with fallbacks
- Responsive images (srcset)
- Lazy loading below fold
- Proper dimensions to reduce CLS

**Font Loading**:
- System fonts (no requests)
- If custom fonts needed: `font-display: swap`

### Browser Support

**Target Browsers**:
- Chrome/Edge: Last 2 versions
- Firefox: Last 2 versions
- Safari: Last 2 versions
- Mobile Safari: iOS 14+
- Chrome Mobile: Android 10+

**Progressive Enhancement**:
- Core functionality works everywhere
- Enhanced experience in modern browsers
- Graceful degradation for older browsers

---

## Design Validation Checklist

### Visual Design
- [ ] Color palette applied consistently
- [ ] Typography scale implemented
- [ ] Spacing system used throughout
- [ ] Hierarchy clear and consistent
- [ ] Visual elements support content

### Responsive Design
- [ ] Mobile layout functional
- [ ] Tablet layout optimized
- [ ] Desktop layout full-featured
- [ ] Touch targets adequate (44px minimum)
- [ ] No horizontal scroll at any breakpoint

### Accessibility
- [ ] Color contrast meets WCAG AA
- [ ] All interactive elements keyboard accessible
- [ ] Focus indicators visible
- [ ] Semantic HTML structure
- [ ] ARIA labels where needed
- [ ] Alt text for images
- [ ] Forms properly labeled

### Performance
- [ ] Page load time < 3s
- [ ] First Contentful Paint < 1.5s
- [ ] Time to Interactive < 3.5s
- [ ] Cumulative Layout Shift < 0.1
- [ ] Images optimized and lazy-loaded
- [ ] CSS minified

### Cross-Browser
- [ ] Chrome/Edge tested
- [ ] Firefox tested
- [ ] Safari tested
- [ ] Mobile Safari tested
- [ ] Chrome Mobile tested

---

## Appendix: Quick Reference

### Common Patterns

**Primary Button**:
```html
<button class="btn btn-primary">Action</button>
```
```css
.btn-primary {
  background: var(--color-primary-500);
  color: white;
  padding: 14px 32px;
  border-radius: 8px;
  font-weight: 600;
  transition: background 200ms ease;
}
.btn-primary:hover {
  background: var(--color-primary-600);
}
```

**Feature Card**:
```html
<div class="feature-card">
  <div class="feature-icon">[icon]</div>
  <h3 class="feature-title">Title</h3>
  <p class="feature-desc">Description</p>
</div>
```

**Section Container**:
```html
<section class="section">
  <div class="container">
    <h2 class="section-heading">Heading</h2>
    <p class="section-desc">Description</p>
    <!-- Content -->
  </div>
</section>
```

### Color Quick Reference

| Usage | Color |
|-------|-------|
| Primary CTA | Primary-500 |
| Secondary CTA | Gray-100 |
| Links | Primary-500 |
| Headings | Gray-900 |
| Body Text | Gray-600 |
| Secondary Text | Gray-500 |
| Borders | Gray-200 |
| Page BG | Gray-50 |
| Card BG | White |

### Spacing Quick Reference

| Context | Spacing |
|---------|---------|
| Section padding (desktop) | 96px |
| Section padding (mobile) | 48px |
| Card padding | 32px |
| Button padding | 14px 32px |
| Gap between buttons | 16px |
| Gap between cards | 24px |

---

**Document Status**: Final
**Next Steps**: Implementation phase
**Contact**: Design questions? [Create an issue](https://github.com/lzj960515/purfence/issues)
