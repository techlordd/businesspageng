# businesspage.ng — Next.js SaaS Starter (Templates + Public Pages + Paystack + Roles)

This is a full starter project for a one-page business page builder:
- Public pages: `/:username`
- Dashboard: edit profile, pick template, billing
- Roles: `ADMIN` and `USER`
- Plans: `FREE` and `PREMIUM`
- Payments: Paystack Redirect + Webhook activation
- DB: Prisma + Postgres
- Auth: NextAuth (Credentials)

## 1) Setup

### Requirements
- Node.js 18+ (recommended 20+)
- Postgres database

### Install
```bash
npm install
cp .env.example .env
```

Update `.env` with:
- `DATABASE_URL`
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`
- `APP_URL`
- `PAYSTACK_SECRET_KEY`
- `PAYSTACK_PLAN_MONTHLY`
- `PAYSTACK_PLAN_YEARLY`

## 2) Database (Prisma)

```bash
npx prisma generate
npx prisma migrate dev --name init
npm run seed
```

## 3) Run dev

```bash
npm run dev
```

Open: http://localhost:3000

## 4) Paystack

### Redirect checkout
- Dashboard Billing triggers: `POST /api/billing/initialize`
- Frontend redirects user to the Paystack `authorization_url`

### Webhook (required)
Set your webhook URL in Paystack dashboard:
- `https://YOUR_DOMAIN/api/paystack/webhook`

The webhook verifies `x-paystack-signature` and upgrades the user to PREMIUM on `charge.success`.

## 5) Creating an Admin
By default, all users are `USER`.

To make an admin quickly:
- Open Prisma Studio:
```bash
npx prisma studio
```
- Change a user's `role` to `ADMIN`.

## 6) Notes / Next upgrades
- Add file uploads (logo) using Cloudinary or UploadThing
- Add custom domain verification + routing (multi-tenant)
- Add analytics tracking (page views + CTA clicks)
- Improve templates library


## Added upgrades (v2)
- Custom domain routing via middleware rewrite to `/_domain/[host]` (requires `domainVerified=true`).
- Local logo upload endpoint: `POST /api/upload/logo` (dev-friendly; replace with Cloudinary/S3 for production).
- Analytics:
  - Page views: `POST /api/analytics/view`
  - CTA clicks: `POST /api/analytics/click`
  - Dashboard: `/dashboard/analytics`
- Template Builder:
  - Dashboard: `/dashboard/builder`
  - Stores JSON config in `Business.customConfig`
- More templates: minimal + bold
