/** Format number as currency (EUR). */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("sq-AL", {
    style: "currency",
    currency: "EUR",
  }).format(price);
}

const WHATSAPP_NUMBER = "38344749990";

/** Build a WhatsApp click-to-chat URL with a pre-filled message */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Site phone number for tel: links */
export function phoneNumber(): string {
  return process.env.NEXT_PUBLIC_PHONE_NUMBER ?? "+383 44 749 990";
}

export function siteName(): string {
  return process.env.NEXT_PUBLIC_SITE_NAME ?? "Blendi Textil";
}
