import { useState } from "react";
import logoAsset from "@/assets/wayak-logo.jpeg.asset.json";
import { cn } from "@/lib/utils";

const links = [
  { href: "#hero", label: "Home" },
  { href: "#why-wayak", label: "Why WAYAK" },
  { href: "#name-wayak", label: "The Name" },
  { href: "#origin", label: "Origin" },
  { href: "#discussion", label: "Discussion" },
  { href: "#programming-around-us", label: "Around Us" },
  { href: "#myth-vs-fact", label: "Myth vs Fact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 py-3">
      <div className="glass-strong mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl px-4 py-3 transition-all duration-500 sm:px-6 mx-4">
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl ring-1 ring-black/10">
            <img
              src={logoAsset.url}
              alt="Wayak"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 rounded-xl ring-2 ring-primary/0 transition-all duration-500 group-hover:ring-primary/60" />
          </div>
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="font-display text-lg font-bold tracking-tight text-gradient-brand">
              WAYAK
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              Code · Learn · Earn
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#hero"
          className="hidden shrink-0 items-center gap-2 rounded-full bg-[image:var(--gradient-primary)] px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_0_30px_oklch(0.68_0.19_255/0.4)] transition-transform hover:scale-105 sm:inline-flex"
        >
          WAYAK
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg glass lg:hidden"
          aria-label="Toggle menu"
        >
          <span className="flex flex-col gap-1.5">
            <span className={cn("h-0.5 w-5 bg-foreground transition-all", open && "translate-y-2 rotate-45")} />
            <span className={cn("h-0.5 w-5 bg-foreground transition-all", open && "opacity-0")} />
            <span className={cn("h-0.5 w-5 bg-foreground transition-all", open && "-translate-y-2 -rotate-45")} />
          </span>
        </button>
      </div>

      {open && (
        <div className="mx-4 mt-2 rounded-2xl glass-strong p-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
