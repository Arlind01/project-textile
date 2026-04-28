"use client";

import Link from "next/link";
import { siteName } from "@/lib/utils";
import { useLocale } from "@/lib/locale-context";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Header() {
  const { t } = useLocale();

  return (
    <header className="header">
      <div className="header-inner">
        <Link href="/" className="header-logo">
          {siteName()}
        </Link>
        <nav className="header-right">
          <ul className="header-nav">
            <li>
              <Link href="/">{t.nav_home}</Link>
            </li>
            <li>
              <Link href="/products">{t.nav_products}</Link>
            </li>
            <li>
              <Link href="/contact">{t.nav_contact}</Link>
            </li>
          </ul>
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  );
}
