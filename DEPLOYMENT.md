# DEPLOYMENT GUIDE — GitHub & Vercel

## 1. Pre-Deployment Verification

Run all local checks before pushing:

```bash
npm run typecheck
npm run lint
npm run build
```

Verify that `.gitignore` excludes `/node_modules`, `/.next/`, and `.env*` files.

## 2. Push to GitHub

Your remote `origin` is already configured to `https://github.com/aahadshahdev/abdul-ahad-portfolio.git`.

```bash
git status
git add .
git commit -m "feat: build complete Abdul Ahad Shah developer portfolio"
git push -u origin main
```

## 3. Deploy to Vercel

1. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
2. Import the `aahadshahdev/abdul-ahad-portfolio` GitHub repository.
3. Keep the default **Next.js** framework preset (`Build Command: npm run build`, `Install Command: npm install`).
4. *(Optional)* Add Environment Variable:
   - `NEXT_PUBLIC_SITE_URL` = your production Vercel or custom domain URL (e.g., `https://abdulahadshah.dev` or `https://abdul-ahad-portfolio.vercel.app`). If omitted on Vercel, `VERCEL_URL` is automatically used as a fallback.
5. Click **Deploy**.

## 4. Post-Deployment Checks

- Verify `/`, `/work/farmos`, `/work/berd`, `/sitemap.xml`, `/robots.txt`, and `/opengraph-image`.
- Confirm non-existent routes (e.g. `/work/unknown`) render the custom 404 page.
- Test the contact form `mailto:` handoff and email copy button.
- Run Lighthouse (Performance, Accessibility, Best Practices, SEO) against the deployed URL.
