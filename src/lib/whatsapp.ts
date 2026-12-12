/**
 * Single source for WhatsApp links.
 * The number comes from NEXT_PUBLIC_WHATSAPP_NUMBER (digits with country code, e.g. 62812...).
 * When it is missing we return null so callers render an honest disabled state, never a fake link.
 */
export function getWhatsAppNumber(): string | null {
  const digits = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
  return digits.length >= 8 ? digits : null;
}

export function getWhatsAppUrl(message: string): string | null {
  const number = getWhatsAppNumber();
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function productMessage(productName: string): string {
  return `Halo Nona Rangkai, saya tertarik dengan ${productName}. Boleh minta informasi lebih lanjut?`;
}

export function projectMessage(projectTitle: string): string {
  return `Halo Nona Rangkai, saya melihat project ${projectTitle} dan ingin membuat yang serupa. Boleh berdiskusi?`;
}
