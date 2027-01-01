import {
  Building2,
  FlaskConical,
  GraduationCap,
  HandCoins,
  LineChart,
  type LucideIcon,
} from "lucide-react";
import type { StrategicLine } from "@/types";

const icons: Record<string, LucideIcon> = {
  GraduationCap,
  FlaskConical,
  Building2,
  HandCoins,
  LineChart,
};

export function StrategicLineCard({ line, index }: { line: StrategicLine; index: number }) {
  const Icon = icons[line.icon] ?? GraduationCap;
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-pine/10 bg-white p-7 shadow-[0_2px_16px_rgba(6,57,43,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(6,57,43,0.12)]">
      <div className="flex items-start justify-between">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-deep text-white transition-colors group-hover:bg-amazon">
          <Icon size={24} aria-hidden />
        </span>
        <span className="font-display text-4xl font-extrabold text-amazon/35" aria-hidden>
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="font-display mt-5 text-xl font-extrabold tracking-tight text-ink">{line.name}</h3>
      <p className="mt-1 text-xs font-bold tracking-[0.16em] text-gold uppercase">
        Horizonte {line.horizon}
      </p>
      <p className="mt-3 flex-1 leading-relaxed text-stone-fva">{line.objective}</p>
      <p className="mt-5 border-t border-pine/10 pt-4 text-sm font-semibold text-deep">{line.goal}</p>
    </article>
  );
}
