# Copilot Instructions for Nexpoint

## Architecture

**Tech Stack**: React (client) + Express (server) + Cloudflare Pages/D1 (database) + Netlify (serverless deployment)

**Key Services**:
- **Client** (`client/`): Vite + React SPA with localStorage fallback for products/categories
- **Server** (`server/`): Express routes for PDF generation & email (runs as Netlify function via `netlify/functions/api.ts`)
- **Cloudflare Pages Function** (`functions/api/invoices.ts`): D1 database writer (accepts POST orders, stores in `nexpoint_db`)
- **D1 Database**: Stores invoices with schema in `migrations/001_create_invoices.sql`

## Data Flow

1. **Client orders**: Users submit orders on `client/pages/Index.tsx` → POST to `/api/invoices` (Cloudflare D1) with fallback to `/api/order` (Express/email)
2. **Products/Categories**: Loaded from `client/lib/products.ts` and `client/lib/categories.ts` into localStorage (read-only reference)
3. **Orders persistence**: D1 database only (no localStorage); Dashboard fetches via GET `/api/invoices`
4. **Admin auth**: localStorage flag `adminAuthenticated` (see note on security below)

## Critical Developer Commands

```powershell
# Local development
npm run dev              # Start Vite dev server (client only)
npm run build           # Build client + server for production
npm start               # Run built server locally

# With email testing (set env vars first)
$env:EMAIL_USER="nexpointinvoice@gmail.com"
$env:EMAIL_PASS="Lukaslm777@gmail.com"
npm start
```

## Key Files & Patterns

- **Order creation**: `client/pages/Index.tsx` → calls `/api/invoices` then `/api/order` (fallback)
- **Dashboard orders fetch**: `client/pages/Dashboard.tsx` → GET `/api/invoices` to load from D1
- **Product stock update**: `client/lib/products.ts::updateProductStock()` → persists to localStorage
- **Email handler**: `server/routes/order.ts` → generates PDF, sends via nodemailer (requires `EMAIL_USER`, `EMAIL_PASS`)
- **D1 writer**: `functions/api/invoices.ts` → INSERT into `invoices` table (bound as `env.DB`)

## Deployment Notes

- **Netlify**: Deploy via `netlify.toml` (redirects `/api/*` to function). Set `EMAIL_USER`/`EMAIL_PASS` env vars in site settings.
- **Cloudflare Pages**: Deploy `functions/api/invoices.ts`. Bind `DB` to `nexpoint_db` in project settings.
- **D1 Database**: Created manually; seed with `migrations/001_create_invoices.sql` (run via Wrangler or dashboard).

## Testing Checklist

- [ ] Orders POST to `/api/invoices` and appear in Dashboard within seconds
- [ ] Email sends (check Netlify logs and inbox)
- [ ] Product stock updates reflect on refresh
- [ ] Admin login checks `adminAuthenticated` flag (⚠️ not cryptographically secure; use session/JWT in production)

## Security Notes

⚠️ **Admin auth via localStorage**: Users can set `adminAuthenticated=true` in DevTools. For production, use HTTP-only session cookies or JWT tokens.
⚠️ **Orders now server-only**: Removed from localStorage to avoid exposing customer PII in browser.

## Troubleshooting

- **Orders not showing on Dashboard**: Check browser Network tab → GET `/api/invoices` response. Ensure Cloudflare function is deployed and `DB` binding is set.
- **Email not sending**: Check `EMAIL_USER`/`EMAIL_PASS` env vars in host settings. Verify Gmail account has App Password enabled (not plain password).
- **Build errors**: Run `npm run build` locally; check `dist/server/` and `dist/spa/` for artifacts.
