# Product Catalog

A simple, SEO-friendly product catalog built with Next.js and Strapi CMS.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Connecting to Strapi

See [docs/STRAPI_SETUP.md](docs/STRAPI_SETUP.md) for full CMS setup instructions.

Set your environment variables in `.env.local`:

```
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
NEXT_PUBLIC_WHATSAPP_NUMBER=1234567890
NEXT_PUBLIC_PHONE_NUMBER=+1234567890
NEXT_PUBLIC_SITE_NAME=My Catalog
```

## Project Structure

```
src/
  app/              → Next.js App Router pages
  components/       → Reusable UI components
  lib/              → API client, types, utilities
  data/             → Mock data (used when CMS is unavailable)
```
