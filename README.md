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

## Notes on the build

I used the two-column Figma frame for desktop. The builder is 768px wide, with a 30px gap before the 398px review panel. On smaller screens the review moves below the builder. The cards switch to one per row below 660px. The photos are from Wyze’s catalog. I used Outfit as a close match for the font and recreated the guarantee badge in CSS.

**How colors work.** If you add two white cameras and switch to black, the card shows the black camera’s quantity. The two white cameras stay in the review. The step header still counts that camera model once, even if you pick both colors.

**One pricing assumption.** Figma shows a Cam Pan v3 at $34.98 on the card and two for $47.98 in the review. I treated that as a deal for two of the same color. A third camera costs the single price. With the starting selections, the total comes to $187.89, including the first month of Cam Unlimited. The monthly financing estimate uses the $19.19 example from the design.

**Coming back later.** “Save my system for later” saves the quantities, selected colors, and open step in the browser. Saving an empty system works too. Checkout opens a confirmation dialog.

**Keyboard navigation.** Next moves focus to the following step, then to the review after the last step. Each quantity button names the product it changes, and screen readers announce whether the save succeeded.
