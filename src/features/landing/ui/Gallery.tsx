import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { LogoMark } from "@/components/LogoMark";
import { cn } from "@/lib/ui/cn";
import { GALLERY } from "../lib/sections";
import { BAND, INNER } from "../lib/styles";
import { SectionHead } from "./SectionHead";

// Photos of the work, a mosaic in black and white like the moodboard; one tile in moss names the clinic.
export async function Gallery() {
  const t = await getTranslations();
  return (
    <section id="gallery" aria-labelledby="gallery-title" className={cn(BAND, "bg-ink text-cream")}>
      <div className={INNER}>
        <SectionHead id="gallery-title" eyebrow={t("gallery.eyebrow")} title={t("gallery.title")} tone="dark" />
        <div className="grid grid-flow-dense auto-rows-[150px] grid-cols-2 gap-2.5 min-[700px]:auto-rows-[clamp(150px,17vw,220px)] min-[700px]:grid-cols-4 min-[700px]:gap-3">
          {GALLERY.map((item, index) =>
            item.kind === "tile" ? (
              <div key={index} className={cn("grid content-between rounded-[14px] bg-moss p-4", item.place)}>
                <LogoMark className="size-11" />
                <div>
                  <b className="block text-[1.15rem] leading-tight font-extrabold text-lime">{t("gallery.tileTitle")}</b>
                  <span className="text-[0.9rem] text-cream/80">{t("gallery.tileText")}</span>
                </div>
              </div>
            ) : (
              <figure key={index} className={cn("group relative m-0 min-w-0 overflow-hidden rounded-[14px]", item.place)}>
                <Image
                  src={item.picture}
                  alt={t(`alt.${item.alt}`)}
                  fill
                  sizes="(min-width: 700px) 50vw, 100vw"
                  className={cn(
                    "object-cover transition-transform duration-500 ease-(--ease-out) group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100",
                    !item.color && "grayscale contrast-[1.05]",
                  )}
                />
              </figure>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
