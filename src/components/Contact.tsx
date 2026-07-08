"use client";

import { useEffect, useRef, useState } from "react";
import { profile, type Dictionary } from "@/content";

export function Contact({ dict }: { dict: Dictionary["contact"] }) {
  const [copied, setCopied] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeout.current) clearTimeout(timeout.current);
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      if (timeout.current) clearTimeout(timeout.current);
      timeout.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard unavailable — the mailto link below still works.
    }
  };

  return (
    <div>
      <p className="font-mono text-xs text-ok">
        <span aria-hidden className="mr-2">
          ●
        </span>
        {dict.status}
      </p>

      <p className="mt-6 max-w-xl text-lg text-muted">{dict.lead}</p>

      <div className="mt-10">
        <button
          type="button"
          onClick={copyEmail}
          className="cursor-pointer text-left text-2xl font-semibold tracking-tight transition-colors hover:text-accent md:text-4xl"
        >
          {profile.email}
        </button>
        <p
          className="mt-2 font-mono text-xs text-muted"
          role="status"
          aria-live="polite"
        >
          {copied ? (
            <span className="text-accent">{dict.copied}</span>
          ) : (
            dict.copyHint
          )}
        </p>
      </div>

      <div className="mt-12 flex gap-8">
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="relative font-mono text-sm text-muted transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-300 hover:text-fg hover:after:w-full"
        >
          linkedin
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="relative font-mono text-sm text-muted transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-300 hover:text-fg hover:after:w-full"
        >
          github
        </a>
        <a
          href={`mailto:${profile.email}`}
          className="relative font-mono text-sm text-muted transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-300 hover:text-fg hover:after:w-full"
        >
          mailto
        </a>
      </div>
    </div>
  );
}
