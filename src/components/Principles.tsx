import type { Principle } from "@/content/types";
import { Reveal } from "./Reveal";

export function Principles({ items }: { items: Principle[] }) {
  return (
    <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
      {items.map((item, index) => (
        <Reveal key={item.name} delay={index * 0.08} className="bg-bg">
          <div className="h-full p-8">
            <h3 className="font-mono text-sm text-accent">{item.name}</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {item.text}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
