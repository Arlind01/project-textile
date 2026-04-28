"use client";

import { Product, Category } from "@/lib/types";
import { ProductGrid } from "@/components/ProductGrid";
import { FiltersBar } from "@/components/FiltersBar";
import { useLocale } from "@/lib/locale-context";

interface Props {
  products: Product[];
  categories: Category[];
}

export function ProductsPageClient({ products, categories }: Props) {
  const { t } = useLocale();

  return (
    <>
      <section className="hero">
        <h1>{t.products_title}</h1>
        <p>{t.products_subtitle}</p>
      </section>

      <FiltersBar categories={categories} />
      <ProductGrid products={products} />
    </>
  );
}
