"use client";

import Link from "next/link";
import { Product } from "@/lib/types";
import { ProductGrid } from "@/components/ProductGrid";
import { ContactButtons } from "@/components/ContactButtons";
import { useLocale } from "@/lib/locale-context";

interface Props {
  products: Product[];
}

export function HomePageClient({ products }: Props) {
  const { t } = useLocale();

  return (
    <>
      {/* Hero */}
      <section className="hero hero-home">
        <h1>{t.hero_title} <span className="brand-highlight">Blendi Textil</span></h1>
        <p>{t.hero_subtitle}</p>
        <div className="hero-actions">
          <Link href="/products" className="btn btn-primary">
            {t.hero_browse}
          </Link>
          <ContactButtons />
        </div>
      </section>

      {/* Featured products */}
      <section className="fade-in-section">
        <h2 className="section-title">{t.featured_title}</h2>
        <ProductGrid products={products} />
      </section>
    </>
  );
}
