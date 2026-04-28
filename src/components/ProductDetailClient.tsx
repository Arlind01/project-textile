"use client";

import Link from "next/link";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { ContactButtons } from "@/components/ContactButtons";
import { useLocale } from "@/lib/locale-context";

interface Props {
  product: Product;
}

export function ProductDetailClient({ product }: Props) {
  const { t } = useLocale();
  const isInStock = product.availability === "in_stock";

  return (
    <>
      <div style={{ marginBottom: "1rem" }}>
        <Link href="/products" className="btn btn-outline" style={{ fontSize: "0.875rem" }}>
          {t.back_to_products}
        </Link>
      </div>

      <div className="product-detail">
        {/* Gallery */}
        <div className="product-detail-gallery">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.images[0]?.url ?? "/images/placeholder.svg"}
            alt={product.images[0]?.alt ?? product.name}
          />
        </div>

        {/* Info */}
        <div className="product-detail-info">
          <span className="product-card-category">
            {t.category_label}: {product.category.name}
          </span>
          <h1>{product.name}</h1>

          <p className="product-detail-price">{formatPrice(product.price)}</p>

          <div className="product-detail-meta">
            <span className="detail-label">{t.availability_label}:</span>
            <span
              className={`product-card-badge ${isInStock ? "badge-in-stock" : "badge-out-of-stock"}`}
            >
              {isInStock ? t.in_stock : t.out_of_stock}
            </span>
          </div>

          <p className="product-detail-desc">{product.description}</p>

          <ContactButtons productName={product.name} productPrice={product.price} />
        </div>
      </div>
    </>
  );
}
