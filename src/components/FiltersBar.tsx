"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Category } from "@/lib/types";
import { useCallback } from "react";
import { useLocale } from "@/lib/locale-context";

interface Props {
  categories: Category[];
}

export function FiltersBar({ categories }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { t } = useLocale();

  const updateParam = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      router.push(`${pathname}?${params.toString()}`);
    },
    [router, pathname, searchParams]
  );

  return (
    <div className="filters-bar">
      <input
        type="text"
        placeholder={t.search_placeholder}
        defaultValue={searchParams.get("search") ?? ""}
        onChange={(e) => updateParam("search", e.target.value)}
      />

      <select
        defaultValue={searchParams.get("category") ?? ""}
        onChange={(e) => updateParam("category", e.target.value)}
      >
        <option value="">{t.all_categories}</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.slug}>
            {cat.name}
          </option>
        ))}
      </select>

      <select
        defaultValue={searchParams.get("maxPrice") ?? ""}
        onChange={(e) => updateParam("maxPrice", e.target.value)}
      >
        <option value="">{t.any_price}</option>
        <option value="25">{t.price_up_to} €25</option>
        <option value="50">{t.price_up_to} €50</option>
        <option value="100">{t.price_up_to} €100</option>
      </select>
    </div>
  );
}
