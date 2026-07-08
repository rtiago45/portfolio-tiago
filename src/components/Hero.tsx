import type { Dictionary } from "@/content";
import { HeroSchematic } from "./HeroSchematic";
import { Reveal } from "./Reveal";

export function Hero({ dict }: { dict: Dictionary }) {
  return (
    <section id="top" className="scroll-mt-16">
      <div className="mx-auto grid min-h-svh max-w-5xl items-center gap-12 px-6 pt-14 md:grid-cols-[3fr_2fr] md:px-12">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            span 01 · ingress
          </p>

          <p className="mt-8 font-mono text-xs text-ok">
            <span className="mr-2 inline-block [animation:heartbeat_3s_ease-in-out_infinite] motion-reduce:[animation:none]">
              ●
            </span>
            {dict.hero.status}
          </p>

          <h1 className="mt-4 text-5xl font-semibold tracking-tight md:text-6xl">
            {dict.hero.name}
          </h1>
          <p className="mt-3 font-mono text-sm text-accent">{dict.hero.role}</p>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
            {dict.hero.tagline}
          </p>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2">
            {dict.hero.meta.map((line) => (
              <span key={line} className="font-mono text-xs text-muted">
                {line}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2} className="hidden md:block">
          <HeroSchematic />
        </Reveal>
      </div>
    </section>
  );
}
