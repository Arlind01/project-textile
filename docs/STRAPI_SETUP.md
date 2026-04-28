# Strapi CMS Setup Guide

This guide walks you through setting up **Strapi v4** as the headless CMS backend for the Product Catalog.

---

## 1. Create the Strapi project

```bash
npx create-strapi-app@latest cms --quickstart
```

This installs Strapi with SQLite (suitable for dev). For production, use PostgreSQL or MySQL via the `--dbclient` flag.

The admin panel will open at `http://localhost:1337/admin`. Create your first admin account.

---

## 2. Create Content Types

### Category

| Field | Type        | Options          |
|-------|-------------|------------------|
| name  | Short text  | Required, Unique |
| slug  | UID         | Attached to name |

### Product

| Field        | Type           | Options                             |
|--------------|----------------|-------------------------------------|
| name         | Short text     | Required                            |
| slug         | UID            | Attached to name                    |
| description  | Rich text      | Required                            |
| price        | Decimal number | Required                            |
| images       | Media (multiple) | Images only                       |
| category     | Relation       | Product **belongs to** Category     |
| availability | Enumeration    | `in_stock`, `out_of_stock`          |
| featured     | Boolean        | Default: false                      |

After adding each content type, Strapi will restart automatically.

---

## 3. Set API Permissions

Go to **Settings → Users & Permissions → Roles → Public**.

Enable the following for the **Product** content type:
- `find`
- `findOne`

Enable the following for the **Category** content type:
- `find`
- `findOne`

Save.

---

## 4. Add Sample Data

Go to **Content Manager** and create a few categories and products. Upload images for each product.

---

## 5. Connect the Frontend

In the Next.js project root, edit `.env.local`:

```
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
```

Restart the Next.js dev server. The app will now fetch from Strapi instead of mock data.

---

## 6. Sample API Responses

### GET `/api/products?populate=*`

```json
{
  "data": [
    {
      "id": 1,
      "attributes": {
        "name": "Wireless Bluetooth Headphones",
        "slug": "wireless-bluetooth-headphones",
        "description": "Premium noise-cancelling headphones...",
        "price": 79.99,
        "availability": "in_stock",
        "featured": true,
        "images": {
          "data": [
            {
              "id": 1,
              "attributes": {
                "url": "/uploads/headphones_abc123.jpg",
                "alternativeText": "Headphones front view"
              }
            }
          ]
        },
        "category": {
          "data": {
            "id": 1,
            "attributes": {
              "name": "Electronics",
              "slug": "electronics"
            }
          }
        }
      }
    }
  ],
  "meta": {
    "pagination": {
      "page": 1,
      "pageSize": 25,
      "pageCount": 1,
      "total": 1
    }
  }
}
```

### GET `/api/categories`

```json
{
  "data": [
    {
      "id": 1,
      "attributes": {
        "name": "Electronics",
        "slug": "electronics"
      }
    },
    {
      "id": 2,
      "attributes": {
        "name": "Clothing",
        "slug": "clothing"
      }
    }
  ],
  "meta": {
    "pagination": { "page": 1, "pageSize": 25, "pageCount": 1, "total": 2 }
  }
}
```

### Filtered query examples

| Goal                        | URL                                                                |
|-----------------------------|--------------------------------------------------------------------|
| Featured products           | `/api/products?populate=*&filters[featured][$eq]=true`             |
| By category                 | `/api/products?populate=*&filters[category][slug][$eq]=electronics`|
| Price range                 | `/api/products?populate=*&filters[price][$lte]=50`                 |
| Search by name              | `/api/products?populate=*&filters[name][$containsi]=headphone`     |
| Single product by slug      | `/api/products?populate=*&filters[slug][$eq]=wireless-bluetooth-headphones` |

---

## 7. Production Deployment

**Strapi:**
- Deploy to Railway, Render, or any Node.js host
- Switch database to PostgreSQL (`DATABASE_CLIENT=postgres`)
- Use Cloudinary or AWS S3 for media uploads (`@strapi/provider-upload-cloudinary`)

**Next.js:**
- Deploy to Vercel (recommended) or any Node.js host
- Set `NEXT_PUBLIC_STRAPI_URL` to your production Strapi URL
- The app uses ISR (60s revalidation) so pages stay fresh without full rebuilds

---

## Alternative: Using Sanity CMS

If you prefer **Sanity** over Strapi:

1. Install: `npm create sanity@latest`
2. Define `product` and `category` schemas in `schemas/`
3. Replace the API layer in `src/lib/api.ts` with Sanity's GROQ client:

```ts
import { createClient } from "@sanity/client";

const client = createClient({
  projectId: "YOUR_PROJECT_ID",
  dataset: "production",
  useCdn: true,
  apiVersion: "2024-01-01",
});

export async function getProducts() {
  return client.fetch(`*[_type == "product"]{ ..., category-> }`);
}
```

The rest of the frontend stays the same.
