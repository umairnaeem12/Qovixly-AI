# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

The package manager is pnpm (pinned in `package.json`); ignore the npm/yarn/bun variants in the boilerplate README.

```bash
pnpm dev                 # dev server on http://localhost:3000
pnpm build               # production build
pnpm lint                # ESLint (append a path to lint one file)
pnpm exec tsc --noEmit   # typecheck (no package script for this)
```

There is no test runner or test suite.

## Architecture

Marketing site for Qovixly AI, a B2B SaaS engineering agency. Next.js 16 App Router, React 19, Tailwind CSS 4, and `motion` (imported from `motion/react`). The only backend is `POST /api/contact`. `@/*` maps to `src/*`.

### Content

`src/content/site.ts` holds nearly all copy, plus the types and flags that drive rendering. Change copy there first. Exceptions that live inline: page metadata and `PageHero` text in each `src/app/*/page.tsx`, and the option lists in `ContactForm.tsx`.

- `site.showPrices` switches both `ServicePanels` and the `Pricing` section between `priceFrom` and the generic `pricing` label.
- `testimonials` is intentionally empty, and the section renders nothing until it has entries. Add only genuine, permitted quotes.
- `engagements` are illustrative and labelled as examples on the Work page. Keep that labelling until real case studies replace them.
- `studio.locations[].status` stays `"planned"` until the company is registered there.
- Order matters in places: `heroCallouts` reads `services[0..3]`, and the Services page shows `faqs.slice(1, 5)`.
- String keys such as `icon` and `preview` are resolved by the consuming component. A new tech logo must be registered in `src/components/ui/TechIcon.tsx`, otherwise it silently falls back to a generic glyph.
- `site.bookingUrl` is built from the `whatsapp` constant at the top of the file. While that is empty, every booking link, including the "WhatsApp" button in `CTA.tsx`, opens `/contact` in a new tab.
- `services[].slug` doubles as the anchor id on `/services`, which the home `ServiceExplorer` links to.

### Rendering

`next.config.ts` enables `cacheComponents` and `partialPrefetching` (the second requires the first).

- Routes are prerendered. Reading the current time, random values or request data while rendering needs `use cache`, `<Suspense>` or a client effect. `StudioCard` sets its clocks after mount for this reason.
- Routes stay mounted but hidden after client-side navigation, so component state (such as `ContactForm` fields) survives, while effects are cleaned up and run again on return.
- The `runtime` route segment export is not supported.

### Styling and theming

There is no Tailwind config file. Tokens, animations and custom utilities (`container-page`, `text-gradient`, `bg-brand-gradient`, `card-shadow`, `gradient-border`, `grid-bg`) are defined in `src/app/globals.css`. Tailwind runs through the `@tailwindcss/turbopack` loader rule in `next.config.ts`, not PostCSS.

- Visitors get dark by default. In CSS, `:root` holds the light values and `[data-theme="dark"]` on `<html>` overrides them, and the `dark:` variant follows that attribute instead of the OS preference.
- The `ink-*` scale is surface colour and flips with the theme: `ink-950` is white in light mode. Use the tokens (`ink-*`, `fg`, `fg-muted`, `fg-dim`, `line`) so both themes work.
- `src/lib/theme.ts` owns the preference (localStorage plus a window event). Its `themeScript` is inlined in `<head>` by `layout.tsx` to set the theme before first paint. That string duplicates the logic in `readPref`/`applyPref`, so change them together.

### Motion

`MotionProvider` applies the user's reduced-motion setting to `motion` components, and `globals.css` does the same for CSS animations. For scroll-in effects reuse `Reveal` or `BlurIn` from `src/components/ui`; they are client components, so pages can stay server components.

- `PageLoader` covers the page from the server HTML until `src/app/template.tsx` resolves the `pageReady` promise in `src/lib/pageReady.ts`. If that signal is removed, visitors wait for the 30s CSS failsafe in `globals.css`.
- The home `ServiceExplorer` pins and steps through services on scroll. Its breakpoint is defined twice, as the `pin:` variant in `globals.css` and `PIN_QUERY` in the component, so change them together.
- `ServicePanels` on `/services` is a scroll-driven stack of pinned cards from `lg` up and a plain list below it. Check both layouts when editing it.

### Logo

`LogoMark.tsx` draws the mark as SVG strokes traced from `public/qovixly-logo-full.jpg`, coloured by the `--logo-*` tokens. `src/app/icon.svg` repeats the same paths with fixed colours and `opengraph-image.jpg` is a static image, so a logo change means updating all three.

### Contact flow

`ContactForm.tsx` posts JSON to `src/app/api/contact/route.ts`, which sends the brief through the Resend HTTP API.

- Without `RESEND_API_KEY` the route logs the brief and returns success in development, so a successful local submit does not prove email delivery. In production it returns 503.
- `CONTACT_TO` and `CONTACT_FROM` are optional and default to values derived from `site`.
- The hidden `website` field is a honeypot: when filled, the route returns success and discards the brief. The product URL field is `url`.
- The 20-character message minimum is enforced in both the form and the route.
