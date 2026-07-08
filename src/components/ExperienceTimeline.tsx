import type { Role } from "@/content/types";
import { Reveal } from "./Reveal";

export function ExperienceTimeline({ roles }: { roles: Role[] }) {
  return (
    <ol className="relative ml-1 border-l border-line">
      {roles.map((role, index) => (
        <li
          key={`${role.company}-${role.role}`}
          className="relative pb-16 pl-8 last:pb-0 md:pl-12"
        >
          <span
            aria-hidden
            className="absolute top-2 -left-[5.5px] size-2.5 rounded-full border border-accent bg-bg"
          />
          <Reveal delay={index * 0.1}>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h3 className="text-xl font-semibold tracking-tight">
                {role.role}
              </h3>
              <span className="font-mono text-sm text-accent">
                {role.company}
              </span>
              <span className="font-mono text-xs text-muted">
                {role.period}
              </span>
            </div>

            <p className="mt-3 max-w-2xl text-muted">{role.summary}</p>

            <ul className="mt-5 space-y-3">
              {role.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex max-w-2xl gap-4 text-sm leading-relaxed"
                >
                  <span
                    aria-hidden
                    className="mt-2.5 h-px w-4 shrink-0 bg-accent/60"
                  />
                  {highlight}
                </li>
              ))}
            </ul>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
