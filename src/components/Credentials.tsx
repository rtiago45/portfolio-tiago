import type { Dictionary } from "@/content";
import { Reveal } from "./Reveal";

export function Credentials({ dict }: { dict: Dictionary["credentials"] }) {
  return (
    <div className="mt-20">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          {dict.title}
        </p>
        <div className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2">
          {dict.items.map((item) => (
            <div key={item.name} className="bg-bg p-6">
              <h3 className="text-sm font-semibold tracking-tight">
                {item.name}
              </h3>
              <p className="mt-2 font-mono text-xs">
                <span className="text-accent">{item.org}</span>
                <span className="mx-2 text-line">|</span>
                <span className="text-muted">{item.period}</span>
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
