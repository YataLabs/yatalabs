# Yatalabs

Marketing site for Yatalabs, built with Next.js (App Router), TypeScript, Tailwind CSS v4 and Lucide icons.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Structure

- `src/content/site.ts` holds all copy, navigation, services, the placeholder projects and the contact details.
- `src/components/sections/*` holds one component per page section.
- `src/components/ui/*` holds the shared pieces: `Button`, `SectionHeading` and `Reveal`.
- `src/components/brand/*` holds the emblem and wordmark as inline SVG (`currentColor`).
- `src/app/globals.css` holds the design tokens (colors, font, easing).

## Before launch

- **Brand vectors:** the emblem and wordmark in `src/components/brand/paths.ts` and `public/brand/` were traced from the brand board. Swap in the master vector files when you have them.
- **Placeholders:** in `src/content/site.ts`, add the social URLs. A social link with an empty `href` shows as "coming soon".
- **Contact form:** there is no backend. The form checks the fields, then opens the visitor's email app (`mailto:`) or WhatsApp (`wa.me`) with the message already written, and the visitor sends it from there. The email address and WhatsApp number are set in `contact` in `src/content/site.ts`.
- **Site URL:** set `NEXT_PUBLIC_SITE_URL`. It is used for canonical URLs, the sitemap and structured data.
