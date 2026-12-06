# Wyze security bundle builder

A responsive React take-home prototype. Configure cameras, a monitoring plan, sensors, and accessories alongside a live order review.

## Run locally

Use Node.js 22.12 or later and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To test and run the production build:

```sh
npm test
npm run build
npm run preview
```

## Implementation

- `src/catalog.json` defines the step order, review groups, products, images, prices in USD cents, variants, and initial quantities. Product images from the Wyze catalog are bundled locally.
- Each product/variant pair has one quantity shared by both views. The open step counts distinct products. The summary and totals are derived from the same quantities on every render.
- **Save my system for later** writes quantities, active colors, and the open accordion step to browser storage. Reloading restores the last explicit save. The prototype checkout shows a confirmation dialog.
- Desktop uses a two-column builder and review. Narrow screens stack the review below the steps and switch to full-width product cards.

## Design and pricing assumptions

The public Figma thumbnail provided the desktop layout, palette, product lineup, and initial selections. Its resolution limits verification of exact fonts, spacing, copy, and prices. The photo assets come from the public Wyze catalog. Prices are illustrative. The total includes the first month of the plan, with free shipping. The financing figure divides the total into four payments, rounding the displayed starting payment down to a whole cent.

The prototype serves the catalog directly from JSON and uses client-side persistence. No API keys or backend setup are required.
