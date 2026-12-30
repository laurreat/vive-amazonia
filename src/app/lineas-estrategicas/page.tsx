import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { StrategicLineCard } from "@/components/cards/strategic-line-card";
import { strategicLines } from "@/data/strategic-lines";
import { foundation } from "@/data/foundation";

export const metadata: Metadata = {
  title: "Líneas estratégicas",
  description: `Los 5 ejes estratégicos de la ${foundation.name} según el Plan Estratégico 2026–2046: educación digital, investigación aplicada, innovación institucional, sostenibilidad financiera e impacto social mensurable.`,
};

export default function StrategicLinesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Líneas estratégicas"
          title="Cinco ejes del Plan Estratégico 2026–2046"
          description="Denominaciones oficiales del PE-001 (§V). Las metas indicadas son compromisos del plan para su horizonte — no resultados ya alcanzados."
        />
      </Reveal>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {strategicLines.map((line, i) => (
          <Reveal key={line.id} delay={(i % 3) * 0.08}>
            <StrategicLineCard line={line} index={i} />
          </Reveal>
        ))}
        <Reveal delay={0.16}>
          <article className="h-full rounded-3xl border border-dashed border-deep/30 bg-cream p-7">
            <h3 className="font-display text-xl font-extrabold text-ink">Teoría del cambio</h3>
            <p className="mt-3 leading-relaxed text-stone-fva">
              El plan conecta recursos y actividades de formación docente con resultados de corto
              y mediano plazo en el aula, y con el impacto final: la transformación digital
              educativa regional sostenible (PE-001, §II).
            </p>
          </article>
        </Reveal>
      </div>
    </div>
  );
}
