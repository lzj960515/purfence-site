# Purfence Website - Deployment Guide

This guide explains how to build, deploy, and maintain the Purfence official website.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Local Development](#local-development)
3. [Building for Production](#building-for-production)
4. [Cloudflare Pages Deployment](#cloudflare-pages-deployment)
5. [Environment Variables](#environment-variables)
6. [Performance Optimization](#performance-optimization)
7. [Monitoring](#monitoring)
8. [Troubleshooting](#troubleshooting)

## Prerequisites

Before you begin, ensure you have:

- **Node.js** 18.0 or higher
- **npm** 9.0 or higher
- **Git** for version control
- **Cloudflare account** (for deployment)
- **Domain name** configured (optional, can use Cloudflare's default)

## Local Development

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd purfence-website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:4321`

### Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run astro` - Run Astro CLI commands

## Building for Production

### Build Process

1. **Build the site:**
   ```bash
   npm run build
   ```

2. **Review the output:**
   The built files will be in the `dist/` directory.

3. **Test locally:**
   ```bash
   npm run preview
   ```

### Build Output

The build process generates:
- Static HTML files for all pages
- Optimized CSS (Tailwind compiled)
- Minimal JavaScript (only for interactive components)
- Sitemap (`sitemap.xml`)
- Robots.txt

## Cloudflare Pages Deployment

### Option 1: Direct Upload (Recommended for Initial Deploy)

1. **Build the site:**
   ```bash
   npm run build
   ```

2. **Create a Cloudflare Pages project:**
   - Log in to your Cloudflare dashboard
   - Navigate to **Workers & Pages** > **Pages**
   - Click **Create a project**
   - Select **Upload assets**

3. **Upload the dist folder:**
   - Drag and drop the `dist/` folder
   - Click **Deploy**

4. **Configure your domain:**
   - Go to **Custom domains**
   - Add your domain (e.g., `purfence.com`)
   - Follow DNS instructions

### Option 2: Git Integration (Recommended for Ongoing Updates)

1. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/your-username/purfence-website.git
   git push -u origin main
   ```

2. **Connect Cloudflare Pages to GitHub:**
   - In Cloudflare dashboard, create a new Pages project
   - Select **Connect to Git**
   - Authorize GitHub and select your repository

3. **Configure build settings:**
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node.js version:** `18` (or latest)

4. **Deploy:**
   - Cloudflare will automatically build and deploy on every push to main
   - Preview deployments available for pull requests

### Option 3: Wrangler CLI

1. **Install Wrangler:**
   ```bash
   npm install -g wrangler
   ```

2. **Login to Cloudflare:**
   ```bash
   wrangler login
   ```

3. **Deploy:**
   ```bash
   npm run build
   wrangler pages deploy dist
   ```

## Environment Variables

Currently, the Purfence website does not require any environment variables. All configuration is in the codebase.

If you need to add environment variables in the future:

1. **In Cloudflare Pages dashboard:**
   - Go to **Settings** > **Environment variables**
   - Add your variables (e.g., `ANALYTICS_ID`)

2. **Access in Astro:**
   ```astro
   ---
   const analyticsId = import.meta.env.ANALYTICS_ID;
   ---
   ```

## Performance Optimization

### Built-in Optimizations

The site includes these performance optimizations:

- **Static Site Generation:** All pages pre-rendered at build time
- **HTML Compression:** Gzip compression enabled
- **CSS Minification:** Tailwind CSS compiled and minified
- **Font Optimization:** Google Fonts preloaded
- **Image Optimization:** Lazy loading for below-fold images
- **Critical CSS:** Inline CSS for above-fold content

### Additional Optimizations

1. **Enable Cloudflare CDN:**
   - Automatic with Cloudflare Pages
   - Global edge delivery
   - HTTP/3 support

2. **Configure caching:**
   - Static assets cached for 1 year
   - HTML cached for 1 hour

3. **Monitor performance:**
   - Use Cloudflare Web Analytics
   - Check Core Web Vitals in Search Console

### Performance Targets

The site aims for these Core Web Vitals:

- **LCP (Largest Contentful Paint):** < 2.5s
- **FID (First Input Delay):** < 100ms
- **CLS (Cumulative Layout Shift):** < 0.1

Run Lighthouse audit to verify:
```bash
npm run build
npm run preview
# Then run Lighthouse in Chrome DevTools
```

## Monitoring

### Cloudflare Analytics

1. **Enable Web Analytics:**
   - In Cloudflare dashboard, go to **Analytics & Logs** > **Web Analytics**
   - Add your site
   - Copy the script (if needed)

### Google Analytics (Optional)

1. **Create Google Analytics account:**
   - Go to analytics.google.com
   - Create a property for purfence.com
   - Get your Measurement ID

2. **Add to site:**
   - Update `src/layouts/Layout.astro`
   - Add Google Analytics script before `</head>`

### Search Console

1. **Add property in Google Search Console:**
   - Verify ownership using DNS or HTML file upload
   - Submit sitemap: `https://purfence.com/sitemap.xml`

## Troubleshooting

### Build Issues

**Problem:** Build fails with TypeScript errors
```bash
Error: Type 'string' is not assignable to type 'never'
```

**Solution:**
```bash
npm run build # Check specific error
# Fix TypeScript errors in .astro files
npm run build # Retry
```

**Problem:** Tailwind classes not working
```bash
# Styles not appearing
```

**Solution:**
```bash
# Clear cache and rebuild
rm -rf node_modules/.cache
npm run build
```

### Deployment Issues

**Problem:** Deploy succeeds but site shows 404
```bash
# Pages not routing correctly
```

**Solution:**
- Check `astro.config.mjs` has `site: 'https://purfence.com'`
- Verify `trailingSlash` setting if using GitHub Pages
- Ensure `_routes.json` is generated in `dist/`

**Problem:** Images not loading
```bash
# Images broken on production
```

**Solution:**
- Verify image paths are relative (start with `/`)
- Check images exist in `public/` folder
- Ensure image files are committed to Git

### Performance Issues

**Problem:** Slow LCP score
```bash
# LCP > 2.5s
```

**Solution:**
- Optimize hero image (compress to WebP)
- Preload critical fonts
- Minimize CSS/JS
- Enable Cloudflare cache

**Problem:** High CLS score
```bash
# CLS > 0.1
```

**Solution:**
- Reserve space for images (width/height attributes)
- Avoid inserting content above existing content
- Use font-display: swap for custom fonts

## Maintenance

### Regular Tasks

**Weekly:**
- Check analytics for traffic trends
- Monitor error rates in Cloudflare dashboard

**Monthly:**
- Run Lighthouse audit and fix issues
- Review and update dependencies: `npm audit fix`
- Check for Core Web Vitals changes

**Quarterly:**
- Review and update content
- Optimize images (new formats, compression)
- Update dependencies: `npm update`

### Updating Dependencies

1. **Check for updates:**
   ```bash
   npm outdated
   ```

2. **Update dependencies:**
   ```bash
   npm update
   npm install
   ```

3. **Test thoroughly:**
   ```bash
   npm run dev # Test locally
   npm run build # Test production build
   npm run preview # Test production build locally
   ```

4. **Deploy:**
   ```bash
   git add .
   git commit -m "chore: update dependencies"
   git push
   ```

### Content Updates

1. **Edit pages:**
   - Pages are in `src/pages/`
   - Components are in `src/components/`

2. **Test changes:**
   ```bash
   npm run dev
   ```

3. **Build and deploy:**
   ```bash
   npm run build
   git add .
   git commit -m "feat: update homepage content"
   git push
   ```

## Support

If you encounter issues not covered in this guide:

1. **Check Astro documentation:** https://docs.astro.build
2. **Check Tailwind CSS docs:** https://tailwindcss.com/docs
3. **Check Cloudflare Pages docs:** https://developers.cloudflare.com/pages
4. **Contact the team:** web-team@purfence.com

## Additional Resources

- [Astro Deployment Guide](https://docs.astro.build/en/guides/deploy/)
- [Cloudflare Pages Documentation](https://developers.cloudflare.com/pages/)
- [Web.dev Performance Guide](https://web.dev/performance/)
- [Lighthouse Documentation](https://developers.google.com/web/tools/lighthouse)

---

**Last Updated:** February 18, 2026

**Document Version:** 1.0
