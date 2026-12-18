import { getTranslations } from "next-intl/server";
import { LogoMark } from "@/components/LogoMark";
import { whatsappLink } from "@/lib/contact";
import { cn } from "@/lib/ui/cn";
import { H2, INNER } from "../lib/styles";
import { WhatsAppButton } from "./WhatsAppButton";

// Right after the kinds of massage: for whoever cannot choose, a question to Dmitri in WhatsApp.
export async function CtaBanner() {
  const t = await getTranslations();
  return (
    <section aria-labelledby="banner-title" className="gutter bg-sand pb-[clamp(4rem,9vw,6.5rem)]">
      <div className={INNER}>
        <div className="relative isolate grid items-center gap-x-10 gap-y-6 overflow-hidden rounded-3xl bg-lime p-[clamp(2rem,5vw,3.4rem)] text-ink min-[760px]:grid-cols-[1fr_auto]">
          <LogoMark className="absolute -end-[25%] -bottom-[30%] -z-10 aspect-square w-[clamp(220px,32vw,380px)] opacity-15 min-[760px]:-end-[4%] min-[760px]:top-1/2 min-[760px]:bottom-auto min-[760px]:-translate-y-1/2" />
          <div>
            <h2 id="banner-title" className={cn(H2, "max-w-[22ch]")}>
              {t("banner.title")}
            </h2>
            <p className="mt-3 max-w-[34rem] text-[1.08rem]">{t("banner.text")}</p>
          </div>
          <WhatsAppButton href={whatsappLink(t("whatsapp.consult"))} tone="ink" large className="justify-self-start">
            {t("banner.cta")}
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
