# Purfence Component Implementation Guide

**Purpose**: Detailed component specifications for developers implementing the Purfence landing page design.

---

## Hero Section

### HTML Structure

```html
<section class="hero">
  <div class="container">
    <div class="hero-content">
      <h1 class="hero-headline">
        AI Enterprise Organization<br>Operating System
      </h1>
      <p class="hero-subheadline">
        Purfence helps teams organize, collaborate, and scale with
        intelligent automation and seamless integration.
      </p>
      <div class="hero-ctas">
        <a href="#download" class="btn btn-primary">
          Get Started Free
        </a>
        <a href="https://github.com/lzj960515/purfence" class="btn btn-secondary">
          <svg><!-- GitHub icon --></svg>
          Star on GitHub
        </a>
      </div>
    </div>
    <div class="hero-visual">
      <!-- Abstract geometric shapes or product mockup -->
    </div>
  </div>
</section>
```

### Tailwind Classes

```html
<section class="relative bg-white overflow-hidden">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
    <div class="text-center">
      <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
        AI Enterprise Organization<br class="hidden sm:inline">
        <span class="text-primary-600">Operating System</span>
      </h1>
      <p class="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
        Purfence helps teams organize, collaborate, and scale with
        intelligent automation and seamless integration.
      </p>
      <div class="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
        <a href="#download" class="btn-primary">
          Get Started Free
        </a>
        <a href="https://github.com/lzj960515/purfence" class="btn-secondary inline-flex items-center gap-2">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><!-- GitHub icon --></svg>
          Star on GitHub
        </a>
      </div>
    </div>
  </div>
</section>
```

### Component CSS

```css
.hero {
  background: linear-gradient(180deg, var(--color-primary-50) 0%, #ffffff 100%);
  position: relative;
  overflow: hidden;
}

.hero-headline {
  font-size: var(--font-size-5xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-gray-900);
  line-height: var(--line-height-tight);
  margin-bottom: var(--spacing-6);
}

@media (max-width: 640px) {
  .hero-headline {
    font-size: var(--font-size-4xl);
  }
}

.hero-subheadline {
  font-size: var(--font-size-lg);
  color: var(--color-gray-600);
  line-height: var(--line-height-relaxed);
  max-width: 600px;
  margin: 0 auto var(--spacing-10);
}

.hero-ctas {
  display: flex;
  gap: var(--spacing-4);
  justify-content: center;
}

@media (max-width: 640px) {
  .hero-ctas {
    flex-direction: column;
  }
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 32px;
  background: var(--color-primary-500);
  color: white;
  font-weight: var(--font-weight-semibold);
  border-radius: var(--radius-lg);
  transition: all var(--duration-200) var(--ease-out);
  text-decoration: none;
}

.btn-primary:hover {
  background: var(--color-primary-600);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.btn-primary:focus-visible {
  outline: 2px solid var(--color-primary-500);
  outline-offset: 2px;
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-3);
  padding: 14px 32px;
  background: var(--color-gray-100);
  color: var(--color-gray-700);
  font-weight: var(--font-weight-semibold);
  border-radius: var(--radius-lg);
  transition: all var(--duration-200) var(--ease-out);
  text-decoration: none;
}

.btn-secondary:hover {
  background: var(--color-gray-200);
  transform: translateY(-2px);
}
```

---

## Features Section

### HTML Structure

```html
<section class="features-section">
  <div class="container">
    <div class="section-header">
      <span class="section-label">Features</span>
      <h2 class="section-heading">Everything you need to scale</h2>
      <p class="section-description">
        Powerful features designed for modern enterprise teams
      </p>
    </div>

    <div class="features-grid">
      <!-- Feature Card 1 -->
      <article class="feature-card">
        <div class="feature-icon">
          <svg><!-- Icon --></svg>
        </div>
        <h3 class="feature-title">AI-Powered Organization</h3>
        <p class="feature-description">
          Intelligent categorization and tagging keeps everything organized automatically.
        </p>
      </article>

      <!-- Feature Card 2 -->
      <article class="feature-card">
        <div class="feature-icon">
          <svg><!-- Icon --></svg>
        </div>
        <h3 class="feature-title">Real-time Collaboration</h3>
        <p class="feature-description">
          Work together seamlessly with your team across devices and platforms.
        </p>
      </article>

      <!-- Feature Card 3 -->
      <article class="feature-card">
        <div class="feature-icon">
          <svg><!-- Icon --></svg>
        </div>
        <h3 class="feature-title">Enterprise Security</h3>
        <p class="feature-description">
          Bank-grade encryption and compliance with industry security standards.
        </p>
      </article>
    </div>
  </div>
</section>
```

### Tailwind Classes

```html
<section class="py-24 bg-gray-50">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-16">
      <span class="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-primary-600 uppercase bg-primary-50 rounded-full mb-4">
        Features
      </span>
      <h2 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
        Everything you need to scale
      </h2>
      <p class="text-lg text-gray-600 max-w-2xl mx-auto">
        Powerful features designed for modern enterprise teams
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <!-- Feature Card -->
      <article class="feature-card group">
        <div class="feature-icon-wrapper">
          <svg class="feature-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><!-- Icon --></svg>
        </div>
        <h3 class="text-xl font-semibold text-gray-900 mb-3">
          AI-Powered Organization
        </h3>
        <p class="text-gray-600 leading-relaxed">
          Intelligent categorization and tagging keeps everything organized automatically.
        </p>
      </article>

      <!-- Repeat for other features -->
    </div>
  </div>
</section>
```

### Component CSS

```css
.features-section {
  padding: var(--spacing-24) var(--spacing-4);
  background: var(--color-gray-50);
}

@media (min-width: 1024px) {
  .features-section {
    padding: var(--spacing-24) var(--spacing-8);
  }
}

.section-header {
  text-align: center;
  margin-bottom: var(--spacing-16);
}

.section-label {
  display: inline-block;
  padding: 4px 12px;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--color-primary-600);
  background: var(--color-primary-50);
  border-radius: var(--radius-full);
  margin-bottom: var(--spacing-4);
}

.section-heading {
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-semibold);
  color: var(--color-gray-900);
  margin-bottom: var(--spacing-4);
}

@media (max-width: 640px) {
  .section-heading {
    font-size: var(--font-size-2xl);
  }
}

.section-description {
  font-size: var(--font-size-base);
  color: var(--color-gray-600);
  max-width: 600px;
  margin: 0 auto;
}

.features-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-6);
}

@media (min-width: 768px) {
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--spacing-8);
  }
}

@media (min-width: 1024px) {
  .features-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: var(--spacing-8);
  }
}

.feature-card {
  background: white;
  border: 1px solid var(--color-gray-200);
  border-radius: var(--radius-xl);
  padding: var(--spacing-8);
  transition: all var(--duration-300) var(--ease-out);
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  border-color: var(--color-primary-200);
}

.feature-icon-wrapper {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary-50);
  border-radius: var(--radius-lg);
  margin-bottom: var(--spacing-5);
}

.feature-icon {
  width: 24px;
  height: 24px;
  color: var(--color-primary-500);
}

.feature-title {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  color: var(--color-gray-900);
  margin-bottom: var(--spacing-3);
}

.feature-description {
  font-size: var(--font-size-base);
  color: var(--color-gray-600);
  line-height: var(--line-height-relaxed);
}
```

---

## Download Section

### HTML Structure

```html
<section id="download" class="download-section">
  <div class="container">
    <div class="download-header">
      <h2 class="download-heading">Get started today</h2>
      <p class="download-description">
        Download Purfence for your platform and start organizing smarter.
      </p>
    </div>

    <div class="download-buttons">
      <a href="#" class="download-button">
        <svg class="platform-icon" viewBox="0 0 24 24"><!-- macOS icon --></svg>
        <div class="platform-info">
          <span class="platform-name">macOS</span>
          <span class="platform-version">v1.0.0 • Intel & Apple Silicon</span>
        </div>
      </a>

      <a href="#" class="download-button">
        <svg class="platform-icon" viewBox="0 0 24 24"><!-- Windows icon --></svg>
        <div class="platform-info">
          <span class="platform-name">Windows</span>
          <span class="platform-version">v1.0.0 • 64-bit</span>
        </div>
      </a>

      <a href="#" class="download-button">
        <svg class="platform-icon" viewBox="0 0 24 24"><!-- Linux icon --></svg>
        <div class="platform-info">
          <span class="platform-name">Linux</span>
          <span class="platform-version">v1.0.0 • deb, rpm, AppImage</span>
        </div>
      </a>
    </div>

    <a href="https://github.com/lzj960515/purfence/releases" class="release-notes-link">
      View all releases
      <svg class="external-link-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
      </svg>
    </a>
  </div>
</section>
```

### Tailwind Classes

```html
<section id="download" class="py-24 bg-white">
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h2 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
      Get started today
    </h2>
    <p class="text-lg text-gray-600 mb-12">
      Download Purfence for your platform and start organizing smarter.
    </p>

    <div class="flex flex-col sm:flex-row gap-4 justify-center mb-8">
      <a href="#" class="download-btn inline-flex items-center gap-4 px-6 py-4 bg-white border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-gray-50 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md group">
        <svg class="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24"><!-- macOS icon --></svg>
        <div class="text-left">
          <div class="font-semibold text-gray-900">macOS</div>
          <div class="text-sm text-gray-500">v1.0.0 • Intel & Apple Silicon</div>
        </div>
      </a>

      <!-- Repeat for Windows and Linux -->
    </div>

    <a href="https://github.com/lzj960515/purfence/releases" class="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 hover:underline font-medium">
      View all releases
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
      </svg>
    </a>
  </div>
</section>
```

### Component CSS

```css
.download-section {
  padding: var(--spacing-24) var(--spacing-4);
  background: white;
}

.download-header {
  text-align: center;
  margin-bottom: var(--spacing-12);
}

.download-heading {
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-semibold);
  color: var(--color-gray-900);
  margin-bottom: var(--spacing-4);
}

.download-description {
  font-size: var(--font-size-lg);
  color: var(--color-gray-600);
}

.download-buttons {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  justify-content: center;
  margin-bottom: var(--spacing-8);
}

@media (min-width: 640px) {
  .download-buttons {
    flex-direction: row;
  }
}

.download-button {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-3);
  padding: var(--spacing-4) var(--spacing-6);
  background: white;
  border: 1px solid var(--color-gray-200);
  border-radius: var(--radius-lg);
  text-decoration: none;
  transition: all var(--duration-200) var(--ease-out);
  min-width: 200px;
}

.download-button:hover {
  background: var(--color-gray-50);
  border-color: var(--color-primary-300);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.platform-icon {
  width: 24px;
  height: 24px;
  color: var(--color-gray-700);
}

.platform-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.platform-name {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  color: var(--color-gray-900);
}

.platform-version {
  font-size: var(--font-size-xs);
  color: var(--color-gray-500);
}

.release-notes-link {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-1);
  font-size: var(--font-size-sm);
  color: var(--color-primary-600);
  text-decoration: none;
}

.release-notes-link:hover {
  color: var(--color-primary-700);
  text-decoration: underline;
}

.external-link-icon {
  width: 16px;
  height: 16px;
}
```

---

## Footer

### HTML Structure

```html
<footer class="footer">
  <div class="footer-container">
    <div class="footer-content">
      <div class="footer-column footer-brand">
        <h3 class="footer-brand-name">Purfence</h3>
        <p class="footer-brand-tagline">
          AI Enterprise Organization Operating System
        </p>
      </div>

      <div class="footer-column">
        <h4 class="footer-heading">Product</h4>
        <nav class="footer-links">
          <a href="#features" class="footer-link">Features</a>
          <a href="#download" class="footer-link">Download</a>
          <a href="#" class="footer-link">Documentation</a>
          <a href="#" class="footer-link">Changelog</a>
        </nav>
      </div>

      <div class="footer-column">
        <h4 class="footer-heading">Resources</h4>
        <nav class="footer-links">
          <a href="#" class="footer-link">Blog</a>
          <a href="#" class="footer-link">Community</a>
          <a href="#" class="footer-link">Support</a>
          <a href="#" class="footer-link">Status</a>
        </nav>
      </div>

      <div class="footer-column">
        <h4 class="footer-heading">Company</h4>
        <nav class="footer-links">
          <a href="#" class="footer-link">About</a>
          <a href="#" class="footer-link">Careers</a>
          <a href="#" class="footer-link">Privacy</a>
          <a href="#" class="footer-link">Terms</a>
        </nav>
      </div>

      <div class="footer-column">
        <h4 class="footer-heading">Connect</h4>
        <div class="footer-social">
          <a href="https://github.com/lzj960515/purfence" class="social-link" aria-label="GitHub">
            <svg><!-- GitHub icon --></svg>
          </a>
          <a href="#" class="social-link" aria-label="Twitter">
            <svg><!-- Twitter icon --></svg>
          </a>
          <a href="#" class="social-link" aria-label="Discord">
            <svg><!-- Discord icon --></svg>
          </a>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <p class="footer-copyright">
        © 2025 Purfence. All rights reserved.
      </p>
      <div class="footer-legal">
        <a href="#" class="footer-legal-link">Privacy Policy</a>
        <a href="#" class="footer-legal-link">Terms of Service</a>
      </div>
    </div>
  </div>
</footer>
```

### Tailwind Classes

```html
<footer class="bg-gray-900">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
      <!-- Brand -->
      <div class="lg:col-span-1">
        <h3 class="text-xl font-bold text-white mb-3">Purfence</h3>
        <p class="text-gray-400 text-sm">
          AI Enterprise Organization Operating System
        </p>
      </div>

      <!-- Product -->
      <div>
        <h4 class="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">Product</h4>
        <ul class="space-y-3">
          <li><a href="#features" class="text-gray-400 hover:text-white transition-colors">Features</a></li>
          <li><a href="#download" class="text-gray-400 hover:text-white transition-colors">Download</a></li>
          <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Documentation</a></li>
          <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Changelog</a></li>
        </ul>
      </div>

      <!-- Resources -->
      <div>
        <h4 class="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">Resources</h4>
        <ul class="space-y-3">
          <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Blog</a></li>
          <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Community</a></li>
          <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Support</a></li>
          <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Status</a></li>
        </ul>
      </div>

      <!-- Company -->
      <div>
        <h4 class="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">Company</h4>
        <ul class="space-y-3">
          <li><a href="#" class="text-gray-400 hover:text-white transition-colors">About</a></li>
          <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Careers</a></li>
          <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Privacy</a></li>
          <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Terms</a></li>
        </ul>
      </div>

      <!-- Social -->
      <div>
        <h4 class="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">Connect</h4>
        <div class="flex space-x-4">
          <a href="https://github.com/lzj960515/purfence" class="text-gray-400 hover:text-white transition-colors" aria-label="GitHub">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><!-- GitHub icon --></svg>
          </a>
          <a href="#" class="text-gray-400 hover:text-white transition-colors" aria-label="Twitter">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><!-- Twitter icon --></svg>
          </a>
          <a href="#" class="text-gray-400 hover:text-white transition-colors" aria-label="Discord">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><!-- Discord icon --></svg>
          </a>
        </div>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
      <p class="text-sm text-gray-500">© 2025 Purfence. All rights reserved.</p>
      <div class="flex gap-6">
        <a href="#" class="text-sm text-gray-500 hover:text-gray-300 transition-colors">Privacy Policy</a>
        <a href="#" class="text-sm text-gray-500 hover:text-gray-300 transition-colors">Terms of Service</a>
      </div>
    </div>
  </div>
</footer>
```

### Component CSS

```css
.footer {
  background: var(--color-gray-900);
  border-top: 1px solid var(--color-gray-800);
}

.footer-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: var(--spacing-16) var(--spacing-8) var(--spacing-8);
}

.footer-content {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-8);
  margin-bottom: var(--spacing-12);
}

@media (min-width: 768px) {
  .footer-content {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .footer-content {
    grid-template-columns: repeat(5, 1fr);
  }
}

.footer-brand {
  grid-column: span 1;
}

.footer-brand-name {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: white;
  margin-bottom: var(--spacing-3);
}

.footer-brand-tagline {
  font-size: var(--font-size-sm);
  color: var(--color-gray-400);
  line-height: var(--line-height-relaxed);
  max-width: 280px;
}

.footer-heading {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-gray-300);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: var(--spacing-4);
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
}

.footer-link {
  font-size: var(--font-size-sm);
  color: var(--color-gray-400);
  text-decoration: none;
  transition: color var(--duration-200) var(--ease-out);
}

.footer-link:hover {
  color: white;
}

.footer-social {
  display: flex;
  gap: var(--spacing-4);
}

.social-link {
  width: 20px;
  height: 20px;
  color: var(--color-gray-400);
  transition: color var(--duration-200) var(--ease-out);
}

.social-link:hover {
  color: white;
}

.footer-bottom {
  border-top: 1px solid var(--color-gray-800);
  padding-top: var(--spacing-8);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}

@media (min-width: 640px) {
  .footer-bottom {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}

.footer-copyright {
  font-size: var(--font-size-sm);
  color: var(--color-gray-500);
}

.footer-legal {
  display: flex;
  gap: var(--spacing-6);
}

.footer-legal-link {
  font-size: var(--font-size-sm);
  color: var(--color-gray-500);
  text-decoration: none;
  transition: color var(--duration-200) var(--ease-out);
}

.footer-legal-link:hover {
  color: var(--color-gray-300);
}
```

---

## Navigation

### HTML Structure

```html
<header class="header">
  <div class="header-container">
    <a href="/" class="header-logo">
      Purfence
    </a>

    <nav class="header-nav">
      <a href="#features" class="header-link">Features</a>
      <a href="#download" class="header-link">Download</a>
      <a href="https://github.com/lzj960515/purfence" class="header-link">GitHub</a>
    </nav>

    <div class="header-actions">
      <a href="https://github.com/lzj960515/purfence" class="header-cta">
        Star on GitHub
      </a>
      <button class="header-menu-toggle" aria-label="Toggle menu">
        <svg><!-- Menu icon --></svg>
      </button>
    </div>
  </div>
</header>
```

### Tailwind Classes

```html
<header class="sticky top-0 z-50 bg-white border-b border-gray-200">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-16">
      <!-- Logo -->
      <a href="/" class="text-xl font-bold text-gray-900 hover:text-primary-600 transition-colors">
        Purfence
      </a>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex items-center gap-8">
        <a href="#features" class="text-gray-600 hover:text-gray-900 font-medium transition-colors">Features</a>
        <a href="#download" class="text-gray-600 hover:text-gray-900 font-medium transition-colors">Download</a>
        <a href="https://github.com/lzj960515/purfence" class="text-gray-600 hover:text-gray-900 font-medium transition-colors">GitHub</a>
      </nav>

      <!-- CTA & Menu Toggle -->
      <div class="flex items-center gap-4">
        <a href="https://github.com/lzj960515/purfence" class="hidden sm:inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors">
          Star on GitHub
        </a>
        <button class="md:hidden p-2 text-gray-600 hover:text-gray-900" aria-label="Toggle menu">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </div>
  </div>

  <!-- Mobile Menu (hidden by default) -->
  <div class="md:hidden hidden bg-white border-t border-gray-200">
    <div class="px-4 py-4 space-y-3">
      <a href="#features" class="block text-gray-600 hover:text-gray-900 font-medium">Features</a>
      <a href="#download" class="block text-gray-600 hover:text-gray-900 font-medium">Download</a>
      <a href="https://github.com/lzj960515/purfence" class="block text-gray-600 hover:text-gray-900 font-medium">GitHub</a>
      <a href="https://github.com/lzj960515/purfence" class="block w-full text-center px-4 py-2 text-sm font-semibold text-white bg-primary-600 rounded-lg">Star on GitHub</a>
    </div>
  </div>
</header>
```

### Component CSS

```css
.header {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  background: white;
  border-bottom: 1px solid var(--color-gray-200);
  transition: all var(--duration-200) var(--ease-out);
}

.header.scrolled {
  box-shadow: var(--shadow-sm);
}

.header-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 var(--spacing-8);
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header-logo {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-gray-900);
  text-decoration: none;
  transition: color var(--duration-200) var(--ease-out);
}

.header-logo:hover {
  color: var(--color-primary-600);
}

.header-nav {
  display: none;
}

@media (min-width: 768px) {
  .header-nav {
    display: flex;
    align-items: center;
    gap: var(--spacing-8);
  }
}

.header-link {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  color: var(--color-gray-600);
  text-decoration: none;
  position: relative;
  transition: color var(--duration-200) var(--ease-out);
}

.header-link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--color-primary-500);
  transition: width var(--duration-200) var(--ease-out);
}

.header-link:hover {
  color: var(--color-gray-900);
}

.header-link:hover::after {
  width: 100%;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
}

.header-cta {
  display: none;
  padding: 10px 20px;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: white;
  background: var(--color-primary-600);
  border-radius: var(--radius-md);
  text-decoration: none;
  transition: background var(--duration-200) var(--ease-out);
}

@media (min-width: 640px) {
  .header-cta {
    display: inline-flex;
  }
}

.header-cta:hover {
  background: var(--color-primary-700);
}

.header-menu-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-2);
  color: var(--color-gray-600);
  background: transparent;
  border: none;
  cursor: pointer;
  transition: color var(--duration-200) var(--ease-out);
}

@media (min-width: 768px) {
  .header-menu-toggle {
    display: none;
  }
}

.header-menu-toggle:hover {
  color: var(--color-gray-900);
}

.header-menu-toggle svg {
  width: 24px;
  height: 24px;
}

/* Mobile Menu */
.header-mobile-menu {
  display: none;
  background: white;
  border-top: 1px solid var(--color-gray-200);
  padding: var(--spacing-4);
}

@media (min-width: 768px) {
  .header-mobile-menu {
    display: none !important;
  }
}

.header-mobile-menu.active {
  display: block;
}

.header-mobile-link {
  display: block;
  padding: var(--spacing-3) 0;
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  color: var(--color-gray-600);
  text-decoration: none;
}

.header-mobile-link:hover {
  color: var(--color-gray-900);
}
```

---

## Icon System

### Icon Guidelines

**Style**: Outline icons (Heroicons style)
**Size**: 24px × 24px (default), 16px × 16px (small)
**Stroke**: 2px
**Color**: Inherit from text color

### Recommended Icon Libraries

1. **Heroicons** (recommended)
   - https://heroicons.com/
   - MIT license
   - SVG format
   - Outline and solid styles

2. **Lucide Icons**
   - https://lucide.dev/
   - MIT license
   - Consistent stroke width

3. **Phosphor Icons**
   - https://phosphoricons.com/
   - MIT license
   - Multiple weights

### Icon Usage Example

```html
<!-- Using Heroicons outline style -->
<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
</svg>

<!-- In a button -->
<button class="btn-icon" aria-label="Download">
  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
</button>
```

---

## Responsive Design Patterns

### Container Pattern

```html
<div class="container">
  <!-- Content -->
</div>
```

```css
.container {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 var(--spacing-4);
}

@media (min-width: 640px) {
  .container {
    padding: 0 var(--spacing-6);
  }
}

@media (min-width: 1024px) {
  .container {
    padding: 0 var(--spacing-8);
  }
}
```

### Section Pattern

```html
<section class="section">
  <div class="container">
    <div class="section-header">
      <h2>Section Title</h2>
      <p>Section description</p>
    </div>
    <!-- Section content -->
  </div>
</section>
```

```css
.section {
  padding: var(--spacing-12) 0;
}

@media (min-width: 1024px) {
  .section {
    padding: var(--spacing-24) 0;
  }
}

.section-header {
  text-align: center;
  margin-bottom: var(--spacing-16);
}

.section-header h2 {
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-semibold);
  color: var(--color-gray-900);
  margin-bottom: var(--spacing-4);
}

.section-header p {
  font-size: var(--font-size-lg);
  color: var(--color-gray-600);
  max-width: 600px;
  margin: 0 auto;
}
```

---

## Accessibility Features

### Skip Link

```html
<a href="#main-content" class="skip-link">
  Skip to main content
</a>
```

```css
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: var(--color-primary-600);
  color: white;
  padding: 8px 16px;
  z-index: 100;
  transition: top 0.3s;
}

.skip-link:focus {
  top: 0;
}
```

### Focus Styles

```css
/* Apply to all interactive elements */
:focus-visible {
  outline: 2px solid var(--color-primary-500);
  outline-offset: 2px;
}

/* Remove outline for mouse users */
:focus:not(:focus-visible) {
  outline: none;
}
```

### Screen Reader Only

```html
<span class="sr-only">Information only for screen readers</span>
```

```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
```

---

## Performance Optimization

### Lazy Loading Images

```html
<img
  src="placeholder.jpg"
  data-src="actual-image.jpg"
  alt="Description"
  class="lazy"
  loading="lazy"
/>
```

### Intersection Observer for Animations

```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

document.querySelectorAll('.animate-on-scroll').forEach(el => {
  observer.observe(el);
});
```

---

**Document Version**: 1.0
**Last Updated**: 2025-02-18
**For**: Purfence Landing Page Implementation
