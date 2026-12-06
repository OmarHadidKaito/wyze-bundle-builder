# Wyze security bundle builder

A responsive React and TypeScript implementation of the Wyze take-home. Vite compiles Tailwind CSS and bundles the product photos and variable font locally.

## Run

Use Node.js 22.12 or later and npm.

~~~sh
npm ci
npm run dev
~~~

Open the local URL printed by Vite. Run the tests and preview a type-checked production build with:

~~~sh
npm test
npm run build
npm run preview
~~~

## Architecture

The project follows a feature-first structure. The application entry point composes the bundle builder. Its feature owns the catalog, state transitions, pricing rules, persistence, and product-specific views.

- `src/app/` contains the entry point, Tailwind theme, and base styles.
- `src/features/bundle-builder/index.ts` exports the feature to the app.
- Inside the feature, `components/` holds its views, `hooks/` manages React state, and `api/` reads the local catalog and persists saved bundles.
- `types.ts` defines the feature's domain types. Its `utils/` keeps configuration and pricing in separate modules.
- `src/components/` holds the shared dialog and quantity stepper. `src/utils/` contains currency formatting.

Each product and variant share a single quantity across both panels. The accordion counts distinct products. Saving explicitly writes the configuration to local storage, preserving compatibility with the first version. Checkout opens a confirmation dialog.

## Design decisions

The two-column desktop frame was inspected at 100% zoom. At full width the builder measures 768px, the review measures 398px, and the gap measures 30px. Narrow viewports stack the panels and then the cards. Outfit is a locally bundled visual approximation of the reference typeface. Icons and the satisfaction seal are recreated.

Prices use integer USD cents. The reference shows Cam Pan v3 at $34.98 individually and $47.98 for two in the review. The catalog models that as a same-color pair price. Additional units use complete pairs plus singles. The seeded system totals $187.89 against $238.81 before discounts. Shipping is free and the total includes the first month of the plan. The financing label scales the reference example of $19.19/month proportionally as the bundle changes. This is illustrative financing.

The review retains quantity controls for the plan to meet the interaction brief. Product photos are sourced from the public Wyze catalog.
