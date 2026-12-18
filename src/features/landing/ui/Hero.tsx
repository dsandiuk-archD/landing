import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { LuPhone } from "react-icons/lu";
import { LogoMark } from "@/components/LogoMark";
import { CLINIC, telLink, whatsappLink } from "@/lib/contact";
import { cn } from "@/lib/ui/cn";
import { PICTURES } from "../lib/pictures";
import { BUTTON_LARGE, BUTTON_TONE, INNER } from "../lib/styles";
import { WhatsAppButton } from "./WhatsAppButton";

// The first screen: the leaf of the brand book behind the lockup (the service and the city, not the specialist's name),
// the NEW ring of the opening flyer turning around the mark, one line and the two ways to book. It fills the screen under
// the header on a desktop and the whole screen on a phone, which has no header; its content centred. The height is the
// large viewport (lvh): when the phone's browser hides its bars, the next section does not peek in under the first
// screen. CallBar watches it by its id (decided by Dima on 18.12.2026).
export async function Hero() {
  const t = await getTranslations();
  return (
    <section id="hero" aria-labelledby="hero-title" className="gutter relative isolate flex min-h-[calc(100lvh-var(--header-h))] flex-col justify-center overflow-hidden bg-ink text-cream">
      <Image src={PICTURES.leaf} alt="" fill priority sizes="100vw" className="-z-20 object-cover object-[30%_55%]" />
      <div className="absolute inset-0 -z-10 from-ink from-0% via-ink/90 via-40% to-ink/10 ltr:bg-linear-to-r rtl:bg-linear-to-l" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-ink to-transparent" />

      <div className={cn(INNER, "grid gap-8 pt-[clamp(4rem,10vw,8rem)] pb-[clamp(3.5rem,8vw,6.5rem)]")}>
        <div className="flex flex-wrap items-center gap-[clamp(1rem,3vw,2rem)] justify-center md:justify-start mb-5 md:mb-0">
          <div className="relative aspect-square w-[clamp(116px,18vw,188px)] shrink-0" aria-hidden="true">
            <svg viewBox="0 0 200 200" className="absolute inset-0 size-full animate-ring motion-reduce:animate-none">
              <defs>
                <path id="ring-path" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
              </defs>
              {/* Latin letters on a circle: left to right even on a Hebrew page, or the text starts past the path's end. */}
              <text fill="#DFFF75" className="font-he" direction="ltr" fontWeight="800" fontSize="19" letterSpacing="5.2">
                <textPath href="#ring-path">NEW • NEW • NEW • NEW • NEW • NEW •</textPath>
              </text>
            </svg>
            <LogoMark className="absolute inset-[17%] size-[66%]" />
          </div>
          <h1 id="hero-title" className="grid min-w-0 leading-[0.92] text-center md:text-start">
            <span className="text-[length:clamp(2.9rem,8vw,5.6rem)] font-extrabold ru:text-[length:clamp(2.3rem,6.6vw,4.8rem)]">{t("hero.first")}</span>
            <span className="text-[length:clamp(2.9rem,8vw,5.6rem)] font-extralight tracking-[0.02em] ru:text-[length:clamp(2.3rem,6.6vw,4.8rem)]">{t("hero.last")}</span>
            <span className="mt-3.5 text-[length:clamp(1rem,2vw,1.4rem)] font-bold tracking-[0.42em] text-lime ru:text-[length:clamp(0.9rem,1.8vw,1.2rem)] ru:tracking-[0.16em] ru:uppercase">
              {t("hero.line")}
            </span>
          </h1>
        </div>
        <p className="max-w-[30rem] text-[1.3rem] font-light text-cream/88">{t("hero.lead")}</p>
        <div className="flex flex-wrap gap-3">
          <WhatsAppButton href={whatsappLink(t("whatsapp.book"))} large>
            {t("hero.cta")}
          </WhatsAppButton>
          <a href={telLink()} className={cn(BUTTON_TONE.ghost, BUTTON_LARGE)}>
            <LuPhone aria-hidden />
            <span className="phone-number">{CLINIC.phone.display}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
