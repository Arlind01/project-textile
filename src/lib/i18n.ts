export type Locale = "sq" | "en" | "sr";

export const defaultLocale: Locale = "sq";

export const localeNames: Record<Locale, string> = {
  sq: "Shqip",
  en: "English",
  sr: "Srpski",
};

export interface Translations {
  // Nav
  nav_home: string;
  nav_products: string;
  nav_contact: string;

  // Homepage
  hero_title: string;
  hero_subtitle: string;
  hero_browse: string;
  featured_title: string;

  // Products page
  products_title: string;
  products_subtitle: string;
  search_placeholder: string;
  all_categories: string;
  any_price: string;
  price_up_to: string;
  empty_state: string;

  // Product card
  in_stock: string;
  out_of_stock: string;
  view_details: string;
  order_whatsapp: string;

  // Product detail
  back_to_products: string;
  description_label: string;
  availability_label: string;
  category_label: string;
  order_now: string;
  call_us: string;

  // Contact page
  contact_title: string;
  contact_subtitle: string;
  contact_call_at: string;

  // WhatsApp message
  whatsapp_product_msg: string;
  whatsapp_general_msg: string;

  // Footer
  footer_rights: string;
}

const sq: Translations = {
  nav_home: "Kryefaqja",
  nav_products: "Produktet",
  nav_contact: "Kontakti",

  hero_title: "Mirë se vini në",
  hero_subtitle: "Eksploroni koleksionin tonë të tekstileve cilësore. Na kontaktoni direkt për porosi — jemi vetëm një mesazh larg.",
  hero_browse: "Shiko Produktet",
  featured_title: "Produktet e Veçanta",

  products_title: "Të Gjitha Produktet",
  products_subtitle: "Gjeni atë që kërkoni dhe na kontaktoni për porosi.",
  search_placeholder: "Kërko produkte…",
  all_categories: "Të gjitha kategoritë",
  any_price: "Çdo çmim",
  price_up_to: "Deri në",
  empty_state: "Nuk u gjetën produkte. Provoni të ndryshoni filtrat.",

  in_stock: "Në Stok",
  out_of_stock: "Jashtë Stokut",
  view_details: "Shiko Detajet",
  order_whatsapp: "Porosit në WhatsApp",

  back_to_products: "← Kthehu te Produktet",
  description_label: "Përshkrimi",
  availability_label: "Disponueshmëria",
  category_label: "Kategoria",
  order_now: "Porosit Tani në WhatsApp",
  call_us: "Na Telefononi",

  contact_title: "Na Kontaktoni",
  contact_subtitle: "Jeni të interesuar për një produkt? Keni pyetje? Na kontaktoni direkt dhe do të jemi të lumtur t'ju ndihmojmë.",
  contact_call_at: "Ose na telefononi në",

  whatsapp_product_msg: "Përshëndetje, dëshiroj të porosis këtë produkt: {product_name} - {price}",
  whatsapp_general_msg: "Përshëndetje, dëshiroj të pyes për produktet tuaja.",

  footer_rights: "Të gjitha të drejtat e rezervuara.",
};

const en: Translations = {
  nav_home: "Home",
  nav_products: "Products",
  nav_contact: "Contact",

  hero_title: "Welcome to",
  hero_subtitle: "Explore our premium textile collection. Contact us directly to order — we're just a message away.",
  hero_browse: "Browse Products",
  featured_title: "Featured Products",

  products_title: "All Products",
  products_subtitle: "Find what you need and contact us to order.",
  search_placeholder: "Search products…",
  all_categories: "All Categories",
  any_price: "Any Price",
  price_up_to: "Up to",
  empty_state: "No products found. Try adjusting your filters.",

  in_stock: "In Stock",
  out_of_stock: "Out of Stock",
  view_details: "View Details",
  order_whatsapp: "Order on WhatsApp",

  back_to_products: "← Back to Products",
  description_label: "Description",
  availability_label: "Availability",
  category_label: "Category",
  order_now: "Order Now on WhatsApp",
  call_us: "Call Us",

  contact_title: "Contact Us",
  contact_subtitle: "Interested in a product? Have questions? Reach out to us directly and we'll be happy to help.",
  contact_call_at: "Or call us at",

  whatsapp_product_msg: "Hi, I want to order this product: {product_name} - {price}",
  whatsapp_general_msg: "Hi, I'd like to inquire about your products.",

  footer_rights: "All rights reserved.",
};

const sr: Translations = {
  nav_home: "Početna",
  nav_products: "Proizvodi",
  nav_contact: "Kontakt",

  hero_title: "Dobrodošli u",
  hero_subtitle: "Istražite našu kolekciju kvalitetnog tekstila. Kontaktirajte nas direktno za narudžbu — samo smo jednu poruku daleko.",
  hero_browse: "Pogledaj Proizvode",
  featured_title: "Istaknuti Proizvodi",

  products_title: "Svi Proizvodi",
  products_subtitle: "Pronađite šta vam treba i kontaktirajte nas za narudžbu.",
  search_placeholder: "Pretraži proizvode…",
  all_categories: "Sve Kategorije",
  any_price: "Bilo koja cena",
  price_up_to: "Do",
  empty_state: "Proizvodi nisu pronađeni. Pokušajte da promenite filtere.",

  in_stock: "Na Stanju",
  out_of_stock: "Nema na Stanju",
  view_details: "Pogledaj Detalje",
  order_whatsapp: "Naruči na WhatsApp",

  back_to_products: "← Nazad na Proizvode",
  description_label: "Opis",
  availability_label: "Dostupnost",
  category_label: "Kategorija",
  order_now: "Naruči Sada na WhatsApp",
  call_us: "Pozovite Nas",

  contact_title: "Kontaktirajte Nas",
  contact_subtitle: "Zainteresovani ste za proizvod? Imate pitanja? Obratite nam se direktno i rado ćemo vam pomoći.",
  contact_call_at: "Ili nas pozovite na",

  whatsapp_product_msg: "Zdravo, želim da naručim ovaj proizvod: {product_name} - {price}",
  whatsapp_general_msg: "Zdravo, želim da se raspitam o vašim proizvodima.",

  footer_rights: "Sva prava zadržana.",
};

const translations: Record<Locale, Translations> = { sq, en, sr };

export function getTranslations(locale: Locale): Translations {
  return translations[locale] ?? translations[defaultLocale];
}
