import type { StackLayer } from "@/content/types";
import { Reveal } from "./Reveal";

export function StackMap({ layers }: { layers: StackLayer[] }) {
  return (
    <div className="border-t border-line">
      {layers.map((layer, index) => (
        <Reveal key={layer.name} delay={index * 0.05}>
          <div className="grid gap-3 border-b border-line py-7 md:grid-cols-[160px_1fr] md:gap-6">
            <p className="font-mono text-sm text-accent">{layer.name}</p>
            <div>
              <div className="flex flex-wrap gap-2">
                {layer.items.map((item) => (
                  <span
                    key={item}
                    className="border border-line px-2.5 py-1 font-mono text-xs text-fg transition-colors hover:border-accent"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <p className="mt-3 max-w-2xl text-sm text-muted">{layer.note}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
