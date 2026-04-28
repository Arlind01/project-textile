"use client";

import Link from "next/link";
import { Product } from "@/lib/types";
import { formatPrice, whatsappUrl } from "@/lib/utils";
import { useLocale } from "@/lib/locale-context";

interface Props {
  product: Product;
}

export function ProductCard({ product }: Props) {
  const { t } = useLocale();
  const isInStock = product.availability === "in_stock";
  const price = formatPrice(product.price);

  const waMessage = t.whatsapp_product_msg
    .replace("{product_name}", product.name)
    .replace("{price}", price);

  return (
    <div className="product-card">
      <Link href={`/products/${product.slug}`} className="product-card-link">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="product-card-img"
          src={product.images[0]?.url ?? "/images/placeholder.svg"}
          alt={product.images[0]?.alt ?? product.name}
          loading="lazy"
        />
      </Link>
      <div className="product-card-body">
        <span className="product-card-category">{product.category.name}</span>
        <h3 className="product-card-name">{product.name}</h3>
        <span
          className={`product-card-badge ${isInStock ? "badge-in-stock" : "badge-out-of-stock"}`}
        >
          {isInStock ? t.in_stock : t.out_of_stock}
        </span>
        <p className="product-card-price">{price}</p>
        <div className="product-card-actions">
          <Link href={`/products/${product.slug}`} className="btn btn-outline btn-sm">
            {t.view_details}
          </Link>
          <a
            href={whatsappUrl(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-sm"
          >
            💬 {t.order_whatsapp}
          </a>
        </div>
      </div>
    </div>
  );
}
