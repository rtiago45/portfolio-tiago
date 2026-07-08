import type { Dictionary } from "@/content";
import type { Locale } from "@/content";
import { LocaleToggle } from "./LocaleToggle";

export function Header({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/95">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6 md:px-12">
        <a
          href="#top"
          aria-label={dict.hero.name}
          className="flex size-7 items-center justify-center border border-line font-mono text-xs text-accent transition-colors hover:border-accent"
        >
          tr
        </a>

        <nav className="hidden gap-6 md:flex" aria-label="Sections">
          {dict.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-xs text-muted transition-colors hover:text-fg"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <LocaleToggle locale={locale} />
      </div>
    </header>
  );
}
