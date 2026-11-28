# Frosted Bloom

A responsive cake shop website built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion.

## Run it

```powershell
npm install
npm run dev
```

Open http://localhost:3000.

## Where things live

- `data/cakes.json` holds every cake and category. Add a cake here and it appears in the grid.
- `lib/cakes.ts` reads the JSON and exposes `getCakes()` and `getCategories()`.
- `components/CakeArt.tsx` draws each cake as SVG from the `look` fields in the JSON (tiers, sponge, frosting, drip, topping).
- `components/Providers.tsx` shares the selected category and cake between the sections.
- `tailwind.config.ts` holds the cream, blush, rose and cocoa palette.

## Notes

- The custom order form validates on the client and shows a confirmation. It does not send data anywhere yet. Connect it to an API route, email service or WhatsApp link to receive orders.
- The address, phone number and social links in the footer are placeholders.
