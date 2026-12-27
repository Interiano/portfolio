import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { cn } from "@/lib/utils";

const fade = "linear-gradient(to bottom, black, transparent)";

export function Backdrop({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("backdrop pointer-events-none absolute inset-x-0 top-0 overflow-hidden", className)}>
      <FlickeringGrid className="h-full w-full" color="var(--flicker)" squareSize={2} gridGap={2} style={{ maskImage: fade, WebkitMaskImage: fade }} />
    </div>
  );
}
