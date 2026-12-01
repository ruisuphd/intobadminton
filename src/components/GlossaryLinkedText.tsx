import Link from "next/link";
import {
  segmentArticleGlossary,
  type GlossaryLink,
} from "@/lib/glossary-autolink";

export function GlossaryLinkedText({
  body,
  glossaryLinks,
}: {
  body: string;
  glossaryLinks?: GlossaryLink[];
}) {
  const segments = segmentArticleGlossary(body, glossaryLinks);

  return (
    <>
      {segments.map((segment, index) => {
        if (segment.type === "text") {
          return <span key={`t-${index}`}>{segment.value}</span>;
        }
        if (segment.type === "url") {
          const external = /^https?:\/\//i.test(segment.href);
          if (external) {
            return (
              <a
                key={`u-${index}`}
                href={segment.href}
                target="_blank"
                rel="noreferrer noopener"
                className="font-medium text-[var(--color-accent)] underline decoration-[var(--color-accent)]/30 underline-offset-2 hover:decoration-[var(--color-accent)]"
              >
                {segment.value}
              </a>
            );
          }
          return (
            <Link
              key={`u-${index}`}
              href={segment.href}
              className="font-medium text-[var(--color-accent)] underline decoration-[var(--color-accent)]/30 underline-offset-2 hover:decoration-[var(--color-accent)]"
            >
              {segment.value}
            </Link>
          );
        }
        return (
          <Link
            key={`l-${segment.termId}-${index}`}
            href={segment.href}
            className="font-medium text-[var(--color-accent)] underline decoration-[var(--color-accent)]/30 underline-offset-2 hover:decoration-[var(--color-accent)]"
          >
            {segment.value}
          </Link>
        );
      })}
    </>
  );
}
