import { getTranslations } from "next-intl/server";
import { PhoneIcon } from "@/components/icons";
import { telLink, whatsappLink } from "@/lib/contact";
import { cn } from "@/lib/ui/cn";
import { BUTTON_TONE } from "../lib/styles";
import { WhatsAppButton } from "./WhatsAppButton";

// On a phone the two ways to reach Dmitri stay under the thumb at the bottom of the screen.
export async function CallBar() {
  const t = await getTranslations();
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-[1.4fr_1fr] gap-2.5 border-t border-line-dark bg-ink/94 pt-2.5 pr-[max(12px,env(safe-area-inset-right,0px))] pb-[calc(0.6rem+env(safe-area-inset-bottom,0px))] pl-[max(12px,env(safe-area-inset-left,0px))] backdrop-blur-sm min-[701px]:hidden">
      <WhatsAppButton href={whatsappLink(t("whatsapp.book"))} className="justify-center p-3">
        {t("callbar.whatsapp")}
      </WhatsAppButton>
      <a href={telLink()} className={cn(BUTTON_TONE.ghost, "justify-center p-3")}>
        <PhoneIcon />
        <span>{t("callbar.call")}</span>
      </a>
    </div>
  );
}
