"use client";

import { useLocale } from "@/lib/locale-context";
import { Locale, localeNames } from "@/lib/i18n";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();

  return (
    <div className="lang-switcher">
      {(Object.keys(localeNames) as Locale[]).map((code) => (
        <button
          key={code}
          onClick={() => setLocale(code)}
          className={`lang-btn ${locale === code ? "lang-btn-active" : ""}`}
          aria-label={`Switch to ${localeNames[code]}`}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
