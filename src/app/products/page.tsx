import type { Metadata } from "next";
import { getProducts, getCategories } from "@/lib/api";
import { ProductsPageClient } from "@/components/ProductsPageClient";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Produktet",
  description: "Shfletoni katalogun tonë të plotë të produkteve tekstile.",
};

interface Props {
  searchParams: Promise<{
    search?: string;
    category?: string;
    maxPrice?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: Props) {
  const params = await searchParams;
  const [products, categories] = await Promise.all([
    getProducts({
      search: params.search,
      category: params.category,
      maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
    }),
    getCategories(),
  ]);

  return (
    <Suspense>
      <ProductsPageClient products={products} categories={categories} />
    </Suspense>
  );
}
