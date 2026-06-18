# TruPeps Website

TruPeps research peptides storefront with Vercel serverless backend, Supabase database, and Coinbase Commerce USDC checkout.

## Tech Stack
- **Frontend:** HTML, CSS, Vanilla JS
- **Hosting:** Vercel
- **Database:** Supabase (Postgres)
- **Payments:** Coinbase Commerce (USDC on Polygon)
- **Email:** Web3Forms

## Environment Variables Required (set in Vercel dashboard)
```
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_KEY=your_supabase_service_role_key
COINBASE_COMMERCE_API_KEY=your_coinbase_commerce_api_key
COINBASE_COMMERCE_WEBHOOK_SECRET=your_webhook_secret
WEB3FORMS_ACCESS_KEY=a244201a-9c7f-4c91-9492-bc304c59f277
```

## Local Development
```bash
npm install
npx vercel dev
```
