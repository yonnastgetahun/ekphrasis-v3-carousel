# Deployment Guide

## Quick Deploy to Vercel

The easiest way to deploy this Next.js static site:

```bash
# Install Vercel CLI (if not already installed)
npm i -g vercel

# Deploy from project directory
cd ~/Projects/ekphrasis-second-edition
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? (Select your account)
# - Link to existing project? No
# - Project name? ekphrasis-second-edition
# - Directory? ./
# - Override settings? No
```

## Alternative: Deploy the /out directory

Since this is a static export, you can deploy the `/out` directory to any static hosting service:

### Netlify
```bash
# From project root
npm run build
cd out
netlify deploy --prod
```

### GitHub Pages
```bash
# Push /out directory to gh-pages branch
npm run build
cd out
git init
git add -A
git commit -m "Deploy to GitHub Pages"
git push -f git@github.com:yourusername/ekphrasis.git main:gh-pages
```

### AWS S3 + CloudFront
```bash
npm run build
aws s3 sync out/ s3://your-bucket-name/ --delete
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

## Environment Verification

Before deploying, verify:

```bash
# Build succeeds
npm run build

# All 12 images are in out/images/
ls -la out/images/ | grep ".png" | wc -l
# Should output: 12

# index.html exists
ls -la out/index.html
```

## Performance Checklist

- [x] Static export configured (`output: 'export'`)
- [x] Images unoptimized for static hosting (`unoptimized: true`)
- [x] All images referenced correctly in content
- [x] GSAP ScrollTrigger registered on client-side only
- [x] Google Fonts loaded with display: swap
- [x] Dark theme configured with CSS variables
- [x] Mobile-first responsive design
- [x] Smooth scroll enabled

## Custom Domain Setup

After deploying to Vercel:

1. Go to Vercel Dashboard > Your Project > Settings > Domains
2. Add your custom domain
3. Update DNS records as instructed
4. SSL certificate auto-provisioned

## Testing the Deployed Site

After deployment, verify:

1. **Opening section** - Title fades in, scroll prompt animates
2. **All 12 poems** - Each artwork loads, poem reveals on scroll
3. **Gallery transitions** - Gallery names appear between sections
4. **Closing section** - Bio and epigraph display correctly
5. **Mobile experience** - Test on actual mobile device
6. **Performance** - Run Lighthouse audit (target: 90+ score)

## Troubleshooting

**Images not loading:**
- Verify all paths start with `/images/` in content/poems.ts
- Check that images exist in `public/images/`

**GSAP errors:**
- ScrollTrigger should only run client-side (`'use client'` directive present)
- Verify GSAP is registered before use

**Tailwind styles missing:**
- Ensure `@tailwindcss/postcss` is installed
- Check `postcss.config.mjs` uses `@tailwindcss/postcss` plugin
