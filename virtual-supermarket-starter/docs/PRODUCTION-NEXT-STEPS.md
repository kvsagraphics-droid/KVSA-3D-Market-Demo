# Production implementation plan

## Core data model

- `profiles`: user id, display name, role (`customer`, `staff`, `admin`).
- `departments`: name, slug, sort order, active flag, aisle label, theme colour.
- `products`: SKU, barcode, name, description, department id, price, sale price, stock status, active flag, image URL, optional GLB URL.
- `store_fixtures`: fixture id, type, dimensions, position, rotation, department id.
- `product_placements`: product id, fixture id, shelf level, slot index, facing count, position, active flag.
- `inventory_movements`: product id, signed quantity, reason, reference, actor id, timestamp.
- `carts` and `cart_items`: customer basket and quantities.
- `orders` and `order_items`: immutable checkout snapshot including name, SKU, unit price, quantity and total.
- `payments`: provider, provider reference, amount, currency, verification status, callback payload reference.
- `promotions`: coupon, discount, start/end time, usage limits.
- `delivery_zones`: service area, delivery fee, estimated lead time.

## Admin permissions

- Customers may read active departments and active products.
- Customers may read and update only their own profile and basket.
- Customers may create and read only their own orders.
- Staff may manage inventory and order fulfilment only if assigned the correct role.
- Admins may manage catalogue, prices, departments, store layout, staff, promotions and configuration.
- Admin authorization must be checked on the server/database, not just by hiding the admin button in the UI.

## Payment flow

1. The server receives the requested checkout basket.
2. The server reloads the authoritative product prices and stock from the database.
3. The server calculates the final amount and creates a pending order.
4. The server creates the payment request with the gateway.
5. The gateway sends a signed/checksummed notification to a server endpoint.
6. The server verifies the callback and updates payment/order status exactly once.
7. The customer sees a confirmed order only after server-side verification.

Do not trust a browser redirect alone as proof that a payment succeeded.

## 3D runtime performance

- Keep repeated shelves, lights, labels and package geometry reusable.
- Use instancing for repeated low-detail objects.
- Use GLB compression and appropriately sized textures.
- Load near-field product detail models only when the shopper approaches or selects them.
- Provide a standard catalogue/list view when WebGL is unavailable or slow.
- Test on mid-range Android phones, not only desktop GPUs.
