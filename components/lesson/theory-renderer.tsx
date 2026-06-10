import { Info, Lightbulb, TriangleAlert } from "lucide-react";
import type { TheoryBlock } from "@/types";
import { CodeBlock } from "@/components/code-block";
import { cn } from "@/lib/utils";

const calloutStyles = {
  tip: {
    icon: Lightbulb,
    cls: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  },
  warning: {
    icon: TriangleAlert,
    cls: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  },
  info: {
    icon: Info,
    cls: "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  },
};

export function TheoryRenderer({ blocks }: { blocks: TheoryBlock[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((block, i) => {
        switch (block.kind) {
          case "heading":
            return (
              <h3 key={i} className="text-xl font-bold tracking-tight">
                {block.text}
              </h3>
            );
          case "paragraph":
            return (
              <p key={i} className="leading-relaxed text-muted-foreground">
                {block.text}
              </p>
            );
          case "code":
            return (
              <CodeBlock key={i} code={block.code} caption={block.caption} />
            );
          case "list":
            return (
              <ul key={i} className="space-y-2">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-2.5 text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-go-cyan" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            );
          case "callout": {
            const style = calloutStyles[block.tone];
            const CIcon = style.icon;
            return (
              <div
                key={i}
                className={cn(
                  "flex gap-3 rounded-xl border p-4 text-sm leading-relaxed",
                  style.cls,
                )}
              >
                <CIcon className="mt-0.5 h-5 w-5 shrink-0" />
                <p>{block.text}</p>
              </div>
            );
          }
          case "diagram":
            return (
              <div
                key={i}
                className="rounded-xl border bg-muted/40 p-4 font-mono text-sm"
              >
                <p className="mb-2 font-sans text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {block.title}
                </p>
                <div className="space-y-1">
                  {block.rows.map((row, j) => (
                    <div key={j} className="whitespace-pre text-foreground/90">
                      {row}
                    </div>
                  ))}
                </div>
              </div>
            );
        }
      })}
    </div>
  );
}
