import { DATA } from "@/data/resume";
import { Martini, Monitor } from "lucide-react";
import Markdown from "react-markdown";

export default function WorkSection() {
  return (
    <div className="grid gap-8">
      {DATA.work.map((work) => {
        const Icon = work.icon === "monitor" ? Monitor : Martini;
        return (
          <div key={work.company} className="flex items-start gap-x-3">
            <div className="size-8 md:size-10 border rounded-full shadow ring-2 ring-border bg-muted flex-none grid place-items-center">
              <Icon className="size-4 md:size-5" aria-hidden />
            </div>
            <div className="flex-1 min-w-0 grid gap-2">
              <div className="flex items-start justify-between gap-x-3">
                <div className="min-w-0 grid gap-1">
                  <h3 className="font-semibold leading-tight">{work.company}</h3>
                  <div className="text-sm text-muted-foreground">{work.title}</div>
                </div>
                <span className="flex-none pt-0.5 text-xs tabular-nums text-muted-foreground">
                  {work.start} - {work.end}
                </span>
              </div>
              <div className="text-sm leading-relaxed text-pretty text-muted-foreground">
                <Markdown
                  components={{
                    a: ({ href, children }) => (
                      <a className="text-brand font-medium underline underline-offset-4" href={href} target="_blank" rel="noopener noreferrer">{children}</a>
                    ),
                  }}
                >
                  {work.description}
                </Markdown>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
