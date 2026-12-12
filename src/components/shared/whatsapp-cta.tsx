import type { ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getWhatsAppUrl } from "@/lib/whatsapp";

type Props = {
  message: string;
  children?: ReactNode;
  variant?: "default" | "inverse" | "outline";
  size?: "default" | "sm" | "lg";
  className?: string;
};

/**
 * Every WhatsApp button goes through here. Without a configured number it renders a disabled
 * control instead of a link that goes nowhere (design.md section 6).
 */
export function WhatsAppCTA({
  message,
  children = "Konsultasi via WhatsApp",
  variant = "default",
  size = "default",
  className,
}: Props) {
  const url = getWhatsAppUrl(message);
  const classes = cn(buttonVariants({ variant, size }), className);

  if (!url) {
    return (
      <button type="button" disabled className={classes}>
        {children}
        <span className="sr-only"> (nomor WhatsApp belum diatur)</span>
      </button>
    );
  }

  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={classes}>
      {children}
      <span className="sr-only"> (membuka WhatsApp di tab baru)</span>
    </a>
  );
}
