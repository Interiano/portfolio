import { cn } from "@/lib/utils";
import { DATA } from "@/data/resume";
import { Timeline, TimelineItem, TimelineConnectItem } from "@/components/timeline";

export default function HackathonsSection() {
  return (
    <section className="overflow-hidden">
      <div className="flex min-h-0 flex-col gap-y-8 w-full">
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">My Journey</span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-3 items-center justify-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Zero to cloud</h2>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
              I started counting on February 17, 2026, and I have not stopped.
            </p>
          </div>
        </div>
        <Timeline>
          {DATA.journey.map((step, i) => (
            <TimelineItem key={step.title} className="w-full flex items-start justify-between gap-6 sm:gap-10">
              <TimelineConnectItem className="flex items-start justify-center">
                <div className={cn("size-14 z-10 shrink-0 border rounded-full shadow ring-2 ring-border flex flex-col items-center justify-center leading-none", i < DATA.journey.length - 1 ? "bg-card" : "bg-brand text-white")}>
                  <span className="text-[10px] opacity-70">Day</span>
                  <span className="text-base font-bold tabular-nums">{step.day}</span>
                </div>
              </TimelineConnectItem>
              <div className="flex flex-1 flex-col justify-start gap-2 min-w-0 pt-1">
                <time className="text-xs font-medium text-brand">{step.dates}</time>
                <h3 className="font-semibold leading-none">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed wrap-break-word">{step.description}</p>
              </div>
            </TimelineItem>
          ))}
        </Timeline>
      </div>
    </section>
  );
}
