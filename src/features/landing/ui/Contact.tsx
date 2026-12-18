import { getTranslations } from "next-intl/server";
import { LuClock, LuMapPin } from "react-icons/lu";
import { CLINIC, mapsLink, telLink, wazeLink, whatsappLink } from "@/lib/contact";
import { cn } from "@/lib/ui/cn";
import { BAND, EYEBROW, H2, INNER, LINK_ON_DARK } from "../lib/styles";
import { ContactRow } from "./ContactRow";
import { PhoneCopy } from "./PhoneCopy";
import { WhatsAppButton } from "./WhatsAppButton";

// The end of the page: booking goes to WhatsApp; the number, the address and the hours beside it.
export async function Contact() {
  const t = await getTranslations();
  return (
    <section id="contact" aria-labelledby="contact-title" className={cn(BAND, "bg-moss text-cream")}>
      <div className={cn(INNER, "grid items-center gap-[clamp(2rem,5vw,4rem)] min-[860px]:grid-cols-[1.1fr_1fr]")}>
        <div>
          <span className={cn(EYEBROW, "text-lime")}>{t("contact.eyebrow")}</span>
          <h2 id="contact-title" className={cn(H2, "mt-2.5 mb-4")}>
            {t("contact.title")}
          </h2>
          <p className="max-w-[30rem] text-cream/85">{t("contact.lead")}</p>
          <WhatsAppButton href={whatsappLink(t("whatsapp.book"))} large className="mt-7">
            {t("hero.cta")}
          </WhatsAppButton>
        </div>
        <div className="grid gap-5 rounded-[18px] bg-[color-mix(in_srgb,var(--color-ink)_55%,var(--color-moss))] p-[clamp(1.4rem,3vw,2rem)]">
          <PhoneCopy
            display={CLINIC.phone.display}
            href={telLink()}
            labels={{ idle: t("contact.copy"), copied: t("contact.copied"), failed: t("contact.copyFailed") }}
          />
          <ContactRow icon={<LuMapPin aria-hidden />}>
            <span>{t("contact.address")}</span>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[0.95rem]">
              <a href={mapsLink()} target="_blank" rel="noopener" className={LINK_ON_DARK}>
                Google Maps
              </a>
              <a href={wazeLink()} target="_blank" rel="noopener" className={LINK_ON_DARK}>
                Waze
              </a>
            </div>
          </ContactRow>
          <ContactRow icon={<LuClock aria-hidden />}>{t("contact.hours")}</ContactRow>
        </div>
      </div>
    </section>
  );
}
