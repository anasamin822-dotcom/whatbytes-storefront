# Whatbytes Store

Live demo: https://whatbytes-storefront-neon.vercel.app

Storefront built for the Whatbytes frontend intern assignment. It has a product listing with
filters, a product detail page and a cart that survives a page reload. Next.js App Router,
TypeScript, Tailwind CSS.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Other scripts are `npm run build`, `npm start` and
`npm run lint`.

## Pages

Home (`/`) puts the search field and the cart count in the header, a filter sidebar for
category, price and brand on the left, and the product grid beside it. The grid is three
columns on desktop, two on tablet and one on mobile.

The detail page (`/product/[id]`) sets a large image next to the title, price, rating,
description, category and brand, with a quantity selector and the add to cart button. An id
that does not exist renders the 404 page.

The cart (`/cart`) lists what you added with quantity controls and a remove button, then the
price summary.

## Filtering and state

Filters live in the URL: `/?category=electronics&price=0-300&brand=nexa&q=phone`. Change a
filter and the URL changes with it, so any filtered view can be bookmarked or sent to someone
else. Search matches the product name, category and brand, case insensitive. When nothing
matches, the grid is replaced by an empty state with a button that clears the filters.

Cart lines sit in React Context and are written to `localStorage` on every change. Reload the
page and the cart is still there.

## Choices I made

Product data is a typed array in `lib/products.ts`. The assignment had no API, so there is no
fetch layer in the way.

The price filter uses a single maximum, which is what the slider in the mockup shows. A second
thumb for a minimum price would have repeated the same control.

The cart page ends at the price summary. Checkout was not part of the assignment, so no button
leads to a dead end.

## Code layout

```
app/
  page.tsx            listing page (filters + grid)
  product/[id]/       detail page
  cart/               cart page
  not-found.tsx       404
components/
  Header, SearchField, FilterPanel, Catalog, ProductCard,
  ProductActions, AddToCartButton, StarRating, CartView, Footer
lib/
  products.ts         product data, filtering, price parsing
  cart.tsx            cart context with localStorage persistence
public/products/      product images
```

## Deploying

The project is connected to Vercel, so a push to `main` goes live on its own. There are no
environment variables to set, and a fresh clone deploys with `npx vercel`.
