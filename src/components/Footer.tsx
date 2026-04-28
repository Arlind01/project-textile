"use client";

import { siteName } from "@/lib/utils";
import { useLocale } from "@/lib/locale-context";

export function Footer() {
  const year = new Date().getFullYear();
  const { t } = useLocale();

  return (
    <footer className="footer">
      <p>
        &copy; {year} {siteName()}. {t.footer_rights}
      </p>
    </footer>
  );
}
