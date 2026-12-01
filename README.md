# Zoiko Domains — Next.js Website

Next.js 15 (App Router) + Tailwind CSS v4 + Motion animations. Fully responsive (mobile, tablet, desktop).

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Folder structure

```
app/
  layout.tsx                 # Root layout: fonts, Header, Footer
  page.tsx                   # Home
  about-zoiko-domains/page.tsx
  pricing/page.tsx
  [...slug]/page.tsx         # "Coming soon" page for nav/footer links without a page yet
  not-found.tsx
components/
  layout/                    # Header, TopBar, MobileMenu
    footer/                  # FooterHero, FooterLinks, FooterBrandCard, FooterBottom
  home/                      # Sections used by app/page.tsx
  about-zoiko-domains/       # Sections used by app/about-zoiko-domains/page.tsx
  pricing/                   # Sections used by app/pricing/page.tsx
  ui/                        # Shared: Reveal, SectionHeading, Globe, Accordion, CtaBanner, PageHero, CountUp, Logo
lib/navigation.ts            # All header mega-menu, footer and legal links (edit here)
```

## Adding a new page

1. Create `app/<route>/page.tsx`.
2. Put its sections in `components/<route>/*.tsx` (e.g. `Hero.tsx`, `FAQ.tsx`).
3. If it's linked from the nav/footer, its href in `lib/navigation.ts` must match `/<route>`.
   The real page automatically takes over from the "Coming soon" placeholder.
