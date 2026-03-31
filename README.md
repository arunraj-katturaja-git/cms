# Aruvi Mill CMS (Strapi)

Strapi content hub for bilingual catalog and marketing content.

## Content types included (Day-1)

- Category
- Product
- Variant
- Banner
- FAQ

## Setup

```bash
npm install
cp .env.example .env
npm run develop
```

Create the first Strapi admin user when prompted.

## Important Phase-1 note

- Keep product/content editing in Strapi.
- Keep cart/order/payment/inventory transactions in the commerce database.
