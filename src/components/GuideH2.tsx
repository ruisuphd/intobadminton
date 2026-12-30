import type { ReactNode } from "react";
import { headingId, headingText } from "@/lib/heading-id";

/** Guide section heading with a crawlable id in the static HTML. */
export function GuideH2({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const id = headingId(headingText(children)) || "section";
  const classes = ["scroll-mt-24", className].filter(Boolean).join(" ");
  return (
    <h2 id={id} className={classes}>
      {children}
    </h2>
  );
}
