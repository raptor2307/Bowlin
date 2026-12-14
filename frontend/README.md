# Bowlin

Use Node.js 22.12+ and run `npm install`, then `npm run dev`. Run `npm run lint` and `npm run build` before publishing. Serve dist with unknown routes rewritten to index.html.

## Brand and artwork

Change the palette in src/style.css and the catalog and display name in src/data/catalog.ts. Update index.html for the browser title. The supplied logo is cropped to public/logo.png (348 × 92 on dark green).

Replace the generated transparent PNGs in public keeping the same proportions and alpha. Sizes in pixels are berry 282 × 356, cube 278 × 286, blue 270 × 262, leaf 292 × 299, glass 841 × 385, mango 413 × 437, bliss 1254 × 1254 and green 422 × 437. The foreground uses the same glass texture clipped at the front rim in CSS. Adjust .front and the landing coordinates in Scene.tsx together when changing the bowl shape.

## Demo and API

Cart and order summaries are local to the browser. Use sample customer data. The simulated cash-on-delivery checkout discards contact details, and tracking advances every 15 seconds. Ingredients, pricing and nutritional values are examples for review.

Replace src/services/api.ts with Django REST requests for product lists, product details, order creation and order lookup. Send slugs and quantities and have the server calculate prices. Use authenticated order access. Replace the simulated tracking timer in Shop.tsx with server status updates and source the homepage featured list from the catalog API.
