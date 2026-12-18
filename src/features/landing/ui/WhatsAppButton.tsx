import type { ReactNode } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { cn } from "@/lib/ui/cn";
import { BUTTON_LARGE, BUTTON_TONE, type ButtonTone } from "../lib/styles";

type Props = { href: string; tone?: ButtonTone; large?: boolean; className?: string; children: ReactNode };

// Every way to book ends here: a chat with the clinic in WhatsApp, the message already typed in.
export function WhatsAppButton({ href, tone = "lime", large, className, children }: Props) {
  return (
    <a href={href} target="_blank" rel="noopener" className={cn(BUTTON_TONE[tone], large && BUTTON_LARGE, className)}>
      <FaWhatsapp aria-hidden />
      <span>{children}</span>
    </a>
  );
}
