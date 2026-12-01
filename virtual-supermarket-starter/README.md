# MarketVerse — 3D Virtual Supermarket Starter

A browser-based starter prototype for an immersive supermarket experience. It includes a procedural 3D store, first-person keyboard navigation, clickable shelf products, a shopping basket, and a local product-management dashboard.

> **Important:** This is a frontend prototype, not a production e-commerce system. Product changes are stored in the current browser's `localStorage`. The admin screen has no real authentication. Checkout is simulated and does not collect money or create real orders. Do not use it to accept customer orders or payments until a secure backend is connected.

## Run locally

1. Install Node.js 20 or later.
2. Extract this folder and open it in a terminal.
3. Run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (normally `http://localhost:5173`).

To create a static production build:

```bash
npm run build
npm run preview
```

## Current prototype features

- Landing page with a `Shop Now` entry point.
- Procedurally generated 3D store environment using Three.js / React Three Fiber.
- First-person mouse-look with WASD / arrow-key movement and Shift to move faster.
- Departments are generated from product categories.
- Click a visible 3D product package to inspect it.
- Search the catalogue and select a result.
- Add products to a basket and update quantities.
- Admin product form for adding, editing and deleting demo catalogue items.
- Department view; newly added departments create a new 3D aisle once a product is assigned to them.
- Browser-local persistence, so demo changes remain on the same browser.
- Responsive UI layout for desktop and smaller screens.

## Suggested production architecture

| Layer | Suggested technology | Responsibility |
|---|---|---|
| Web application | React + Vite or Next.js | Storefront, customer account, admin UI |
| 3D experience | Three.js + React Three Fiber + Drei | Store scene, product picking, navigation, shelf layout |
| 3D asset pipeline | Blender → optimized GLB/glTF | Custom shelves, carts, checkout counters and hero product models |
| Backend / database | Supabase (Postgres + Auth + Storage + Edge Functions) | Users, admin roles, catalogue, stock, orders, product media |
| Payments | A supported Sri Lankan payment gateway such as PayHere | Real card/payment collection and verified payment callbacks |
| Hosting | Vercel or another suitable production host | Public storefront and admin application |

## Production features still to build

1. Real sign-up/sign-in, admin role checks, and server-side authorization.
2. Supabase database tables for departments, products, images, shelf positions, inventory, customers, orders, order items, payments, promotions and delivery zones.
3. Storage for product photographs and GLB models.
4. Admin media upload, bulk CSV import, SKU/barcode tools and stock adjustment history.
5. Visual store-layout editor for shelf locations, shelf levels, product facings, checkout stations and department signs.
6. Server-side basket validation, stock reservation, order creation and payment verification.
7. Delivery/pickup selection, notifications, invoices and order tracking.
8. Mobile touch joystick, click-to-move navigation, 2D catalogue fallback and low-performance mode.
9. Accessibility, performance testing, security tests, backups and monitoring.

## 3D product strategy

Do not require a unique 3D model for every SKU at the beginning. Use optimized shelf/package representations and each product's photograph for the catalogue. Add detailed GLB models for selected premium/featured products. Reuse geometry and materials, instance repeated objects, and load high-detail assets only when they are needed. This is important for mobile performance.

## Data flow required for a real store

`Admin creates product → Database saves product → 3D shelf-layout service assigns a shelf position → Store reads the active catalogue → Customer selects product → Server validates current stock and price → Order is created → Payment provider callback is verified → Order status is updated.`

The browser must never be trusted to decide the final price, stock level, payment result or admin permissions.

## Environment variables

No backend credentials are needed for this prototype. When integrating Supabase later, use environment variables such as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` for the public client only. Never place a Supabase service-role secret, payment merchant secret or private API key in frontend code.
