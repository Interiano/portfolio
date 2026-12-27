"use client";
import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import { Dock, DockIcon } from "@/components/magicui/dock";
import { ModeToggle } from "@/components/mode-toggle";
import { Tooltip, TooltipArrow, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";

const SECTIONS = DATA.navbar;

function Tip({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="top" sideOffset={8} className="rounded-xl bg-primary text-primary-foreground px-4 py-2 text-sm shadow-lg">
        <p>{label}</p>
        <TooltipArrow className="fill-primary" />
      </TooltipContent>
    </Tooltip>
  );
}

function NavIcon({ icon: Icon, active }: { icon: ComponentType<{ className?: string }>; active?: boolean }) {
  return (
    <DockIcon className={cn("nav-btn p-0", active && "nav-btn-on")}>
      <Icon className="size-full object-contain" />
    </DockIcon>
  );
}

export default function Navbar() {
  const [active, setActive] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);
  const litRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const rail = railRef.current;
      const lit = litRef.current;
      const links = linkRefs.current;
      if (!rail || !lit || links.some((l) => !l)) return;

      // The reading line slides from the top of the window to the bottom as the page
      // scrolls, so the first and the last section can both be reached.
      const view = window.innerHeight;
      const max = Math.max(1, document.documentElement.scrollHeight - view);
      const y = Math.min(max, Math.max(0, window.scrollY));
      const line = y + view * (y / max);

      const tops = SECTIONS.map((s, i) => {
        const el = i ? document.getElementById(s.href.slice(1)) : null;
        return el ? el.getBoundingClientRect().top + window.scrollY : 0;
      });
      let i = 0;
      while (i < tops.length - 1 && line >= tops[i + 1] - 2) i++;
      const end = i < tops.length - 1 ? tops[i + 1] : max + view;
      const part = Math.min(1, Math.max(0, (line - tops[i]) / Math.max(1, end - tops[i])));

      // Each icon owns the stretch of rail up to the halfway point to its neighbours,
      // so the light is always under the icon that is highlighted.
      const base = rail.getBoundingClientRect().left;
      const box = links.map((l) => l!.getBoundingClientRect());
      const edge = (k: number) =>
        k === 0 ? box[0].left : k === box.length ? box[k - 1].right : (box[k - 1].right + box[k].left) / 2;
      const from = edge(0) - base + 8;
      const at = edge(i) + (edge(i + 1) - edge(i)) * part - base;
      lit.style.left = `${from}px`;
      lit.style.width = `${Math.max(6, at - from)}px`;
      setActive(i);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    const watch = new ResizeObserver(queue);
    watch.observe(document.body);
    if (railRef.current?.parentElement) watch.observe(railRef.current.parentElement);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      watch.disconnect();
    };
  }, []);

  return (
    <nav aria-label="Page sections" className="pointer-events-none fixed inset-x-0 bottom-4 z-30">
      <Dock className="nav-bar z-50 pointer-events-auto relative h-16 px-2.5 pt-2 pb-4 w-fit mx-auto flex gap-1.5 sm:gap-2">
        {SECTIONS.map((item, i) => (
          <Tip key={item.href} label={item.label}>
            <a
              ref={(el) => { linkRefs.current[i] = el; }}
              href={item.href}
              aria-label={item.label}
              aria-current={active === i ? "location" : undefined}
              className="rounded-full"
            >
              <NavIcon icon={item.icon} active={active === i} />
            </a>
          </Tip>
        ))}
        <span aria-hidden className="nav-sep hidden sm:block" />
        {Object.values(DATA.contact.social)
          .filter((s) => s.navbar)
          .map((s) => (
            <Tip key={s.name} label={s.name}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="hidden sm:block rounded-full">
                <NavIcon icon={s.icon} />
              </a>
            </Tip>
          ))}
        <span aria-hidden className="nav-sep" />
        <Tip label="Light or dark">
          <span>
            <DockIcon className="nav-btn p-0">
              <ModeToggle className="size-full cursor-pointer text-inherit [&_svg]:text-inherit" />
            </DockIcon>
          </span>
        </Tip>
        <div ref={railRef} aria-hidden className="nav-rail">
          <div ref={litRef} className="nav-lit" />
        </div>
      </Dock>
    </nav>
  );
}
