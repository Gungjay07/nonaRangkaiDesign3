"use client";

import type { ReactNode } from "react";
import { openContact } from "@/lib/contact";

/** Opens the "Contact us" drawer. Use wherever a link to a contact page used to be. */
export function ContactTrigger({
  children,
  className,
  onOpen,
}: {
  children: ReactNode;
  className?: string;
  onOpen?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        onOpen?.();
        openContact();
      }}
      className={className}
    >
      {children}
    </button>
  );
}
