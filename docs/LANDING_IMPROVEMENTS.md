FirstDrip Adventures — Landing / Home Improvements
===============================================

Summary
-------
This branch (feat/landing-page-improvement) contains several focused changes to improve the home/landing page UX and conversion flow. The work is intentionally incremental and safe:

- Hero improvements: more prominent CTA and inline lead capture (email) with UTM capture.
- Lead handling: client-side lead capture (`/api/v1/leads`) with server-side persistence (MongoDB via existing `dbConnect`).
- Why Choose Us: short feature/value section added below the hero.
- Toast notifications: lightweight global toast provider for user feedback.
- Header: mobile menu improved to use React state.
- Build fix: dynamic import of `BigCalender` (client-only) in dashboard pages to avoid server bundling issues with `react-big-calendar` and `@popperjs/core`.

Files added or changed
---------------------
- `src/components/home/LeadCapture.tsx` — small client lead-capture form (posts to `/api/v1/leads`). Collects UTM params and sends `source` and `utm_*` metadata.
- `src/app/api/v1/leads/route.ts` — API route that validates payload with `zod`, connects to MongoDB (`dbConnect`) and persists a `Lead` document.
- `src/models/Lead.ts` — new Mongoose model to store leads (email, optional name, source, utm, meta, timestamps).
- `src/components/home/WhyChooseUs.tsx` — short value-props section.
- `src/components/ui/ToastProvider.tsx` — minimal toast system and `useToast` hook.
- `src/components/home/HeroSection.tsx` — now includes `LeadCapture` and trust badges.
- `src/components/home/Header.tsx` — mobile menu now uses React state.
- `src/app/layout.tsx` — app children wrapped with `ToastProvider`.
- `test/leadSchema.test.ts` — tiny zod validation test for lead payloads.
- Dashboard pages using `BigCalender` now import it dynamically (client-only) to avoid build-time bundling errors.

How to run locally (recommended)
-------------------------------
1. Install dependencies (use legacy peer deps to avoid upstream peer conflicts noticed in this repo):

   ```bash
   npm ci --legacy-peer-deps
   # or if you prefer npm install:
   npm install --legacy-peer-deps
   ```

2. Provide MongoDB env vars used by `src/libs/mongoose/dbCon.ts` (for example in `.env`):

   - `NEXT_PUBLIC_MONGODB_USER`
   - `NEXT_PUBLIC_MONGODB_PWD`
   - `APP_NAME` (optional, used as DB name)

3. Run the build (production typechecks and compilation):

   ```bash
   npm run build
   ```

4. Run the dev server:

   ```bash
   npm run dev
   ```

Testing the lead flow
---------------------
- Open the home page and submit an email using the small lead capture under the hero. The client posts to `/api/v1/leads` with `{ name, email, source: 'hero-lead', utm_source?, utm_campaign? }`.
- On the server the route validates payload with `zod`, calls `dbConnect()` and inserts a `Lead` document. Check your MongoDB to confirm the lead was saved.

Notes about build issues encountered earlier
-----------------------------------------
- The repo previously failed during `next build` because `react-big-calendar` and `@popperjs/core` attempted to be bundled server-side. I changed the pages to dynamically import the calendar with `ssr:false` to avoid those server bundling issues.
- During installs you may see tar/pack warnings from npm. A full `rm -rf node_modules package-lock.json && npm ci --legacy-peer-deps` often resolves inconsistent package states.

Next recommended improvements (low risk -> higher impact)
-------------------------------------------------------
1. Add duplicate-check on leads API (return 409 if email already exists).
2. Forward leads to a mailing provider (Mailgun/SendGrid) or enqueue to a marketing list.
3. Add server-side rate limiting to the leads endpoint to avoid spam.
4. Add an integration test using an in-memory MongoDB to validate the API end-to-end.
5. Improve hero image responsiveness (Next/Image) and add structured data (JSON-LD) for SEO.

If you'd like, I can implement items 1 or 2 next and commit them.
