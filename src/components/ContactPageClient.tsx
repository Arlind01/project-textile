"use client";

import { ContactButtons } from "@/components/ContactButtons";
import { phoneNumber } from "@/lib/utils";
import { useLocale } from "@/lib/locale-context";

export function ContactPageClient() {
  const { t } = useLocale();
  const phone = phoneNumber();

  return (
    <section className="hero">
      <h1>{t.contact_title}</h1>
      <p>{t.contact_subtitle}</p>

      <div style={{ marginTop: "1.5rem", display: "flex", justifyContent: "center" }}>
        <ContactButtons />
      </div>

      {phone && (
        <p style={{ marginTop: "1.5rem", color: "var(--color-text-muted)" }}>
          {t.contact_call_at} <strong>{phone}</strong>
        </p>
      )}
    </section>
  );
}
