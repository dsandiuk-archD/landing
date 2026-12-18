import { cn } from "@/lib/ui/cn";
import { EYEBROW, H2, HEAD_TONE, type HeadTone } from "../lib/styles";

type Props = { id: string; eyebrow: string; title: string; sub?: string; tone?: HeadTone; className?: string };

export function SectionHead({ id, eyebrow, title, sub, tone = "light", className }: Props) {
  return (
    <div className={cn("mb-10 grid max-w-[40rem] gap-2.5", className)}>
      <span className={cn(EYEBROW, HEAD_TONE[tone].eyebrow)}>{eyebrow}</span>
      <h2 id={id} className={H2}>
        {title}
      </h2>
      {sub && <p className={HEAD_TONE[tone].sub}>{sub}</p>}
    </div>
  );
}
