import { Sparkles } from "lucide-react";
import logoAsset from "@/assets/wayak-logo.jpeg.asset.json";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-background"
    >


      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 pt-40 pb-24 text-center">
        <div className="relative mb-12 animate-float">
          <div className="absolute inset-0 -z-10 rounded-full bg-primary/10 blur-xl" aria-hidden />
          <div className="relative h-24 w-24 overflow-hidden rounded-3xl ring-1 ring-black/10 shadow-md sm:h-28 sm:w-28">
            <img src={logoAsset.url} alt="Wayak" className="h-full w-full object-cover" />
          </div>
        </div>

        <div className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.3em] text-primary">
          <Sparkles className="h-3.5 w-3.5" />
           Welcome to WAYAK
        </div>

        <div className="mb-2 text-xs uppercase tracking-[0.3em] text-muted-foreground/60">
          Slide 1
        </div>

        <div className="mb-4">
          <span className="font-display text-3xl font-bold tracking-tight text-white/90 sm:text-4xl md:text-5xl drop-shadow-[0_0_20px_oklch(0.68_0.19_255/0.3)]">
            مرحبًا بكم في
          </span>
        </div>

        <h1 className="max-w-4xl text-balance font-display text-6xl font-bold leading-[1.05] tracking-tight sm:text-8xl md:text-9xl" style={{ perspective: "800px" }}>
          <span className="inline-block text-gradient-brand" style={{
            transformStyle: "preserve-3d",
            transform: "rotateX(4deg)",
            textShadow: `
              0 1px 0 oklch(0.18 0.04 264 / 0.15),
              0 2px 0 oklch(0.18 0.04 264 / 0.13),
              0 3px 0 oklch(0.18 0.04 264 / 0.11),
              0 4px 0 oklch(0.18 0.04 264 / 0.09),
              0 5px 0 oklch(0.18 0.04 264 / 0.07),
              0 6px 0 oklch(0.18 0.04 264 / 0.05),
              0 8px 12px oklch(0 0 0 / 0.2),
              0 12px 24px oklch(0.56 0.16 256 / 0.15),
              0 0 60px oklch(0.56 0.16 256 / 0.15)
            `,
            letterSpacing: "-0.03em",
          }}>
            WAYAK
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-3xl text-balance font-display text-2xl font-bold tracking-tight text-white/85 sm:text-3xl md:text-4xl drop-shadow-[0_0_15px_oklch(0.68_0.19_255/0.2)]">
          برنامج التهيئة المجاني للبرمجة
        </p>
        <p className="mx-auto mt-3 max-w-3xl text-balance text-lg font-medium text-muted-foreground/80 sm:text-xl md:text-2xl tracking-wide">
          Free Programming Preparation Program
        </p>

        <div className="mt-8 text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Presented by
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-6">
          <div className="text-center">
            <div className="font-display text-base font-bold">م. عبدالرحمن محمد منير</div>
            <div className="text-xs text-muted-foreground">Software Engineer</div>
          </div>
          <div className="text-center">
            <div className="font-display text-base font-bold">م. إيهاب السيد</div>
            <div className="text-xs text-muted-foreground">Software Engineer</div>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3 text-sm uppercase tracking-[0.3em]">
          <span className="text-gradient-brand font-semibold">Learn</span>
          <span className="text-muted-foreground">•</span>
          <span className="text-gradient-brand font-semibold">Build</span>
          <span className="text-muted-foreground">•</span>
          <span className="text-gradient-brand font-semibold">Grow</span>
        </div>



        <div className="mt-16 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-primary/50" />
          Slide 1
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-primary/50" />
        </div>
      </div>

    </section>
  );
}
