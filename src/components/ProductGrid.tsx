"use client";

import { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";
import { useLocale } from "@/lib/locale-context";

interface Props {
  products: Product[];
}

export function ProductGrid({ products }: Props) {
  const { t } = useLocale();

  if (products.length === 0) {
    return (
      <div className="empty-state">
        <p>{t.empty_state}</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
