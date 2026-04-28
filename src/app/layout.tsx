import type { Metadata } from "next";
import "@/app/globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyWhatsApp } from "@/components/StickyWhatsApp";
import { LocaleProvider } from "@/lib/locale-context";
import { siteName } from "@/lib/utils";

export const metadata: Metadata = {
  title: {
    default: siteName(),
    template: `%s | ${siteName()}`,
  },
  description: "Eksploroni koleksionin tonë të tekstileve cilësore. Na kontaktoni për porosi.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sq">
      <body>
        <LocaleProvider>
          <Header />
          <main className="main">{children}</main>
          <Footer />
          <StickyWhatsApp />
        </LocaleProvider>
      </body>
    </html>
  );
}
