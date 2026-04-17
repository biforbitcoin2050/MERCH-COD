# Merch COD

Password-protected single-user dashboard to manage Cash-on-Delivery e-commerce operations.

## Stack
- Next.js (App Router)
- Supabase (PostgreSQL + webhook-backed inserts)
- Vercel deployment target

## Environment variables
Create `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...
APP_PASSWORD=Billel123
```

## Run
```bash
npm install
npm run dev
```

## Routes
- `/login`: single-password entry
- `/dashboard`: KPI cards
- `/orders`: search/filter table + scan mode selection
- `/ad-spend`: 10-day ad spend entry
- `/products/[id]`: per-product detail page

## Webhook endpoint
`POST /api/webhooks/orders`

Actions:
1. `create_order`
2. `update_order_status`

## Database setup
Run `database/schema.sql` in your Supabase SQL editor.

## Deploy
1. Push repository to GitHub.
2. Import project to Vercel.
3. Add the environment variables in Vercel project settings.
