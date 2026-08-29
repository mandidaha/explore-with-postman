import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const items = [
  ["HOME", "home"],
  ["ABOUT", "about"],
  ["OFFICIAL", "official"],
  ["ENGAGEMENT", "engagement"],
  ["STYLE", "style"],
  ["RESOURCES", "resources"],
  ["GENERATORS", "generators"],
  ["POND CORNER", "official-pond-corner"],
  ["CALENDAR", "calendar"],
  ["STREAM", "streaming-campaign"],
  ["GUIDELINES", "guidelines"],
  ["CONTACT", "contact"],
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-foreground bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 py-3 md:px-10">
        <a href="#home" className="display text-xl leading-none md:text-2xl">
          E<span className="text-primary">/</span>FP
        </a>

        <nav className="hidden items-center gap-5 lg:flex">
          {items.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className="label-xs relative py-1 text-foreground transition-colors hover:text-primary"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="label-xs hidden bg-primary px-4 py-2.5 text-primary-foreground transition-transform hover:-translate-y-0.5 lg:inline-block"
        >
          Talk to us
        </a>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="hairline flex h-10 w-10 items-center justify-center lg:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="fixed inset-x-0 top-[57px] bottom-0 z-50 overflow-y-auto border-t border-foreground bg-background px-5 py-8 lg:hidden">
          <p className="label-xs text-muted-foreground">Navigation</p>
          <div className="mt-5 flex flex-col">
            {items.map(([label, id], i) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="display flex items-baseline justify-between border-b border-foreground/20 py-4 text-4xl"
              >
                {label}
                <span className="label-xs text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
