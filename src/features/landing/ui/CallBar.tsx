import { getTranslations } from "next-intl/server";
import { whatsappLink } from "@/lib/contact";
import { CallBarShell } from "./CallBarShell";
import { WhatsAppButton } from "./WhatsAppButton";

// On a phone the way to book stays under the thumb at the bottom of the screen, from the second section on: one button,
// WhatsApp (decided by Dima on 18.12.2026).
export async function CallBar() {
  const t = await getTranslations();
  return (
    <CallBarShell>
      <WhatsAppButton href={whatsappLink(t("whatsapp.book"))} className="justify-center p-3">
        {t("callbar.whatsapp")}
      </WhatsAppButton>
    </CallBarShell>
  );
}
