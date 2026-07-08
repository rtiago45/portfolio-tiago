"use client";

import Link from "next/link";
import { locales, type Locale } from "@/content";

function rememberLocale(value: Locale) {
  document.cookie = `locale=${value};path=/;max-age=31536000`;
}

export function LocaleToggle({ locale }: { locale: Locale }) {
  return (
    <div className="font-mono text-xs text-muted">
      <span className="hidden sm:inline">Accept-Language: </span>
      {locales.map((value, index) => (
        <span key={value}>
          {index > 0 && <span className="mx-1 text-line">|</span>}
          <Link
            href={`/${value}`}
            onClick={() => rememberLocale(value)}
            aria-current={value === locale ? "true" : undefined}
            className={
              value === locale
                ? "text-accent"
                : "transition-colors hover:text-fg"
            }
          >
            {value}
          </Link>
        </span>
      ))}
    </div>
  );
}
