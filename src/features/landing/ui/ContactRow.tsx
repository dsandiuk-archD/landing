import type { ReactNode } from "react";

// One line of the contact card: an icon in lime and what it stands for.
export function ContactRow({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[1.6rem_1fr] items-start gap-3 border-t border-line-dark pt-5 [&>svg]:mt-1 [&>svg]:size-5 [&>svg]:text-lime">
      {icon}
      <div>{children}</div>
    </div>
  );
}
