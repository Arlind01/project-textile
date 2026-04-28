import { Product, Category, ProductFilters } from "./types";
import { products as mockProducts, categories as mockCategories } from "@/data/mock-data";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

/**
 * If STRAPI_URL is configured, fetches from Strapi REST API.
 * Otherwise, falls back to local mock data so the frontend works standalone.
 */
const USE_MOCK = !STRAPI_URL;

// ---------------------------------------------------------------------------
// Strapi helpers
// ---------------------------------------------------------------------------

async function strapiFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${STRAPI_URL}/api${path}`, {
    next: { revalidate: 60 }, // ISR – revalidate every 60 s
  });
  if (!res.ok) {
    throw new Error(`Strapi request failed: ${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}

/** Map a Strapi v5 product entry (flat format) to our Product type. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapStrapiProduct(entry: any): Product {
  // Strapi v5 uses flat objects; v4 wraps in `attributes`.
  const a = entry.attributes ?? entry;
  const id = entry.id ?? entry.documentId ?? 0;

  // Images: v5 returns flat array, v4 wraps in { data: [...] }
  const rawImages = a.images?.data ?? a.images;
  const images: Product["images"] = Array.isArray(rawImages) && rawImages.length > 0
    ? rawImages.map((img: any) => {
        const imgData = img.attributes ?? img;
        return {
          id: img.id ?? 0,
          url: imgData.url?.startsWith("http") ? imgData.url : `${STRAPI_URL}${imgData.url}`,
          alt: imgData.alternativeText || a.name,
        };
      })
    : [{ id: 0, url: "/images/placeholder.svg", alt: a.name }];

  // Category: v5 returns flat object, v4 wraps in { data: { attributes } }
  const rawCat = a.category?.data ?? a.category;
  const catData = rawCat?.attributes ?? rawCat;
  const category: Product["category"] = catData
    ? { id: rawCat.id ?? 0, name: catData.name, slug: catData.slug }
    : { id: 0, name: "Uncategorized", slug: "uncategorized" };

  return {
    id,
    slug: a.slug,
    name: a.name,
    description: a.description,
    price: a.price,
    images,
    category,
    availability: a.availability ?? "in_stock",
    featured: Boolean(a.featured),
  };
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export async function getProducts(filters?: ProductFilters): Promise<Product[]> {
  if (USE_MOCK) {
    return applyFilters(mockProducts, filters);
  }

  const params = new URLSearchParams();
  params.set("populate", "*");
  if (filters?.category) params.set("filters[category][slug][$eq]", filters.category);
  if (filters?.minPrice != null) params.set("filters[price][$gte]", String(filters.minPrice));
  if (filters?.maxPrice != null) params.set("filters[price][$lte]", String(filters.maxPrice));
  if (filters?.search) params.set("filters[name][$containsi]", filters.search);
  if (filters?.availability) params.set("filters[availability][$eq]", filters.availability);
  params.set("pagination[pageSize]", "100");

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const json = await strapiFetch<{ data: any[] }>(
    `/products?${params.toString()}`
  );
  return json.data.map(mapStrapiProduct);
}

export async function getFeaturedProducts(): Promise<Product[]> {
  if (USE_MOCK) {
    return mockProducts.filter((p) => p.featured);
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const json = await strapiFetch<{ data: any[] }>(
    "/products?populate=*&filters[featured][$eq]=true&pagination[pageSize]=8"
  );
  return json.data.map(mapStrapiProduct);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (USE_MOCK) {
    return mockProducts.find((p) => p.slug === slug) ?? null;
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const json = await strapiFetch<{ data: any[] }>(
    `/products?populate=*&filters[slug][$eq]=${encodeURIComponent(slug)}`
  );
  if (!json.data.length) return null;
  return mapStrapiProduct(json.data[0]);
}

export async function getCategories(): Promise<Category[]> {
  if (USE_MOCK) {
    return mockCategories;
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const json = await strapiFetch<{ data: any[] }>("/categories?pagination[pageSize]=50");
  return json.data.map((c) => {
    const d = c.attributes ?? c;
    return { id: c.id ?? 0, name: d.name, slug: d.slug };
  });
}

// ---------------------------------------------------------------------------
// Mock-data filter helper
// ---------------------------------------------------------------------------

function applyFilters(items: Product[], filters?: ProductFilters): Product[] {
  if (!filters) return items;
  let result = [...items];

  if (filters.category) {
    result = result.filter((p) => p.category.slug === filters.category);
  }
  if (filters.minPrice != null) {
    result = result.filter((p) => p.price >= filters.minPrice!);
  }
  if (filters.maxPrice != null) {
    result = result.filter((p) => p.price <= filters.maxPrice!);
  }
  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    );
  }
  if (filters.availability) {
    result = result.filter((p) => p.availability === filters.availability);
  }
  return result;
}
