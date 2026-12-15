# Finisot EFD — marketing website

A complete, responsive marketing site for **Finisot EFD**, a digital EFD (Virtual Fiscal Device) receipt service for Tanzanian businesses. The page explains the service in four steps, shows sample product UI, compares digital EFD with a physical machine, and answers common questions.

No TRA approval, customer count, service price, or performance statistic is claimed anywhere. Contact details, address, and approval details are visible placeholders.

---

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** with CSS-variable design tokens
- **motion/react** (`motion` package, not `framer-motion`)
- **Playfair Display** for headings, **Inter** for body text (`next/font`)
- All CTA buttons are `rounded-full`; decorative icons come from `lucide-react`

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

```bash
npm run typecheck   # TypeScript check
npm run build       # production build
npm start           # serve the production build
```

---

## Files

```text
app/
  layout.tsx            Fonts, metadata, skip link, theme tokens entry
  page.tsx              Section order
  globals.css           Design tokens, texture, motion, reduced-motion rules
  icon.svg              Favicon
components/
  site-header.tsx       Sticky header + accessible mobile menu
  hero.tsx              Headline, subtext, CTAs, trust strip
  hero-cards.tsx        Four tilted, floating sample cards (xl and up)
  how-it-works.tsx      Tabbed, auto-playing four-step demo with pause
  step-mocks.tsx        Sample screens for each step
  features.tsx          Six-feature grid
  comparison.tsx        Finisot EFD vs a physical EFD machine
  faq.tsx               Five-question accessible accordion
  final-cta.tsx         Dark CTA band with phone/email placeholders
  site-footer.tsx       Footer with address and compliance placeholder
  ui/
    button-link.tsx     Rounded-full link buttons and variants
    logo.tsx            Wordmark + logo tile
    qr-glyph.tsx        Decorative sample QR, not scannable
    reveal.tsx          Scroll reveal with reduced-motion fallback
lib/
  site.ts               Contact, address and approval placeholders
  utils.ts              Class-name helper
```

### What is intentionally a sample

- Floating hero cards, receipts, QR glyph, chart bars, verification code, and Z-report are **illustrative samples** and are labelled as such.
- The verification code (`SAMPLE-8F2K-91Q`) and receipt amounts exist only to make the UI legible.
- No analytics, tracking scripts, contact form, or backend are bundled.

---

## Personalise before launch

Everything customer-facing that must change is in **`lib/site.ts`**:

```ts
export const site = {
  name: "Finisot EFD",
  phoneDisplay: "[YOUR PHONE]",
  phoneHref: "tel:+255000000000",
  emailDisplay: "[YOUR EMAIL]",
  emailHref: "mailto:hello@finisot.example",
  startHref:
    "mailto:hello@finisot.example?subject=Getting%20started%20with%20Finisot%20EFD",
  addressDisplay: "[ADDRESS]",
  approvalDisplay: "[TRA APPROVAL DETAILS]",
  hours: "Monday to Saturday, business hours",
} as const;
```

Replace:

1. `phoneDisplay` and `phoneHref`.
2. `emailDisplay`, `emailHref`, and `startHref`.
3. `addressDisplay`, `approvalDisplay`, and `hours`.
4. The `title`, `description`, and Open Graph text in **`app/layout.tsx`**.
5. When the live domain is known, add `metadataBase: new URL("https://your-domain.tz")` to the metadata object. This makes social preview URLs absolute.

`startHref` is currently a `mailto:` link because no sign-up app URL was supplied. Point it at your real sign-up or onboarding URL when ready. The hero’s “Get started” buttons scroll to the final CTA; the final CTA “Get started” button uses `startHref`.

### Placeholders

The literal strings `[YOUR PHONE]`, `[YOUR EMAIL]`, `[ADDRESS]`, and `[TRA APPROVAL DETAILS]` are intentionally visible until you replace them. Do not publish with them in place.

---

## Design tokens and dark mode

Tokens live in `app/globals.css` and are exposed to Tailwind through `@theme inline`:

| Token | Light value | Purpose |
| --- | --- | --- |
| `--ground` | `#F6F7F2` | page background |
| `--ink` | `#0F1D2B` | primary text |
| `--accent` | `#0E7C66` | emerald action colour |
| `--tint` | `#E1F0EB` | light emerald tint |
| `--band` | `#0F1D2B` | dark CTA band |
| `--on-dark` | `#F6F7F2` | text on dark surfaces |
| `--on-accent` | `#F6F7F2` | text on emerald buttons |

A complete dark token set is already defined under `[data-theme="dark"]` (`app/globals.css`). The site is light by default. To preview dark mode, run this in the browser console:

```js
document.documentElement.setAttribute("data-theme", "dark");
```

If you add a theme toggle, persist the choice and set the attribute before paint (for example with a tiny inline script) to avoid a flash. No toggle is shipped because the brief asks for a light theme by default.

Typography is wired through:

```css
--font-sans: var(--font-inter), ...;
--font-serif: var(--font-playfair), ...;
```

Both fonts are downloaded at build time by `next/font` and self-hosted in the output.

---

## Accessibility and motion

- Lighthouse (Chromium, 1280 × 900): **Accessibility 100, Best Practices 100, SEO 100**. `axe-core` reports no WCAG 2.0/2.1 A or AA violations.
- One `h1`, sequential section headings, skip link, visible focus rings.
- Icon-only controls have `aria-label`; decorative icons are `aria-hidden`.
- FAQ accordion uses `aria-expanded`, `aria-controls`, `aria-hidden`, and `inert` when collapsed.
- The how-it-works demo has a 44 px pause/resume control; it does not auto-advance when `prefers-reduced-motion: reduce` is set.
- Floating cards, bar growth, scroll reveals, and the step demo all respect `prefers-reduced-motion`.
- Content is visible without JavaScript: reveals are progressive enhancement and there is a `<noscript>` fallback.
- All interactive targets are at least 44 px high.

---

## Deploy

### Option 1 — Vercel (recommended)

1. Push the project to GitHub, GitLab, or Bitbucket.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel detects Next.js automatically. Keep these settings:
   - Framework preset: **Next.js**
   - Build command: `npm run build`
   - Output directory: `.next` (leave default)
   - Install command: `npm install`
4. Add no environment variables — the site has none.
5. Deploy, then add your custom domain under **Settings → Domains**.
6. Replace the placeholders in `lib/site.ts` and the metadata, then redeploy.

### Option 2 — Any Node.js host (VPS, Render, Railway, Docker)

On a server with Node.js 20.9+:

```bash
npm ci
npm run build
npm start
```

`npm start` serves the built app on port `3000` by default. Put Nginx, Caddy, or your platform’s proxy in front of it for TLS and your domain. A minimal process manager setup:

```bash
# example: keep it running with pm2
npm install -g pm2
pm2 start npm --name finisot-efd -- start
pm2 save
```

If the host sets a `PORT` environment variable, Next.js uses it automatically.

### Option 3 — Static export on cPanel, Apache, Nginx, or any PHP host

The page is fully static: no API routes, server actions, cookies, or image optimisation. You can export plain HTML/CSS/JS and upload it to ordinary web hosting (including a PHP/cPanel host — PHP is not used, the host simply serves the files).

1. Open `next.config.ts` and add the export flag:

   ```ts
   import type { NextConfig } from "next";

   const nextConfig: NextConfig = {
     reactStrictMode: true,
     poweredByHeader: false,
     output: "export",
   };

   export default nextConfig;
   ```

2. Build:

   ```bash
   npm run build
   ```

3. Upload the generated **`out/`** folder to your web root:
   - cPanel: upload the contents of `out/` into `public_html/` using File Manager or FTP.
   - Apache/Nginx: point the document root at `out/`.
4. Ensure `index.html` is served at `/`. If your host needs a trailing slash for nested paths, add `trailingSlash: true` to `next.config.ts` before building.

After switching to `output: "export"`, do not run `npm start`; serve `out/` with a static web server instead. To go back to the Node/Vercel mode, remove the `output` line.

> **Note on Python/PHP:** this is a static marketing front end, so no Python or PHP runtime code is required. A Python or PHP host can still serve the exported files. If the “screenshot” you referenced describes a separate Python/PHP API or integration, send that screenshot and the API requirements, and it can be added alongside this site.

### Domain and HTTPS

- Point an `A`/`AAAA` record (or the host’s provided CNAME) at your host.
- Enable the host’s free TLS certificate.
- Update `metadataBase` and social text in `app/layout.tsx` once the domain is final.

### Pre-launch checklist

- [ ] Replace every value in `lib/site.ts`.
- [ ] Replace or confirm the `[TRA APPROVAL DETAILS]` wording with your actual compliance record.
- [ ] Point `startHref` at the real product sign-up flow.
- [ ] Update metadata title, description, and Open Graph copy.
- [ ] Test `tel:` and `mailto:` links on a real phone.
- [ ] Run `npm run typecheck` and `npm run build`.
- [ ] Check the mobile menu, all four demo steps, every FAQ item, and keyboard focus.
- [ ] Confirm no placeholder text remains in the rendered page.
