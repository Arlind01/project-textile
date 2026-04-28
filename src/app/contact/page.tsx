import type { Metadata } from "next";
import { ContactPageClient } from "@/components/ContactPageClient";

export const metadata: Metadata = {
  title: "Kontakti",
  description: "Na kontaktoni përmes WhatsApp ose telefonit.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
