import { site } from "@/data/site";

/**
 * Single source for WhatsApp links.
 * The number comes from NEXT_PUBLIC_WHATSAPP_NUMBER (digits with country code, e.g. 62812...).
 * When it is missing we fall back to the number in site.ts.
 */
export function getWhatsAppNumber(): string | null {
  const digits = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
  if (digits.length >= 8) return digits;
  return site.whatsappNumber;
}

export function getWhatsAppUrl(message: string): string | null {
  const number = getWhatsAppNumber();
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function productMessage(productName: string): string {
  return `Hello Nona Rangkai, I am interested in ${productName}. Could you tell me more?`;
}

export function projectMessage(projectTitle: string): string {
  return `Hello Nona Rangkai, I saw your ${projectTitle} project and would like something similar. Could we discuss it?`;
}
