"use client";

import { whatsappUrl, phoneNumber, formatPrice } from "@/lib/utils";
import { useLocale } from "@/lib/locale-context";

interface Props {
  productName?: string;
  productPrice?: number;
}

export function ContactButtons({ productName, productPrice }: Props) {
  const { t } = useLocale();
  const phone = phoneNumber();

  const message = productName
    ? t.whatsapp_product_msg
        .replace("{product_name}", productName)
        .replace("{price}", productPrice != null ? formatPrice(productPrice) : "")
    : t.whatsapp_general_msg;

  return (
    <div className="contact-buttons">
      <a
        href={whatsappUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-whatsapp"
      >
        💬 {productName ? t.order_now : "WhatsApp"}
      </a>
      {phone && (
        <a href={`tel:${phone.replace(/\s/g, "")}`} className="btn btn-outline">
          📞 {t.call_us}
        </a>
      )}
    </div>
  );
}
