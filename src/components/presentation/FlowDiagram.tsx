import type { LucideIcon } from "lucide-react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "./Reveal";

export interface FlowStep {
  label: string;
  desc?: string;
  icon?: LucideIcon;
}

export function FlowDiagram({ steps }: { steps: FlowStep[] }) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-stretch gap-3">
      {steps.map((s, i) => (
        <div key={s.label} className="flex flex-col items-center">
          <Reveal delay={i * 80} className="w-full">
            <div className="group relative overflow-hidden rounded-2xl glass px-5 py-4 sm:px-6 sm:py-5 transition-all hover:glow-ring">
              <div className="absolute inset-y-0 left-0 w-1 bg-[image:var(--gradient-primary)] opacity-70" />
              <div className="flex items-center gap-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10 text-primary">
                  {s.icon ? <s.icon className="h-5 w-5" /> : <span className="font-display font-bold">{i + 1}</span>}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-display text-base font-semibold sm:text-lg">{s.label}</div>
                  {s.desc && (
                    <div className="text-xs text-muted-foreground sm:text-sm">{s.desc}</div>
                  )}
                </div>
              </div>
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
            </div>
          </Reveal>
          {i < steps.length - 1 && (
            <div className="relative my-1 h-8 w-px overflow-hidden bg-gradient-to-b from-primary/70 via-primary/30 to-transparent">
              <div className="absolute inset-x-[-4px] top-0 h-3 rounded-full bg-primary/70 blur-md animate-flow-down" />
              <ChevronDown className="absolute -bottom-1 -left-2 h-4 w-4 text-primary/70" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
