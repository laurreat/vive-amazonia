import Link from "next/link";
import { ArrowRight, Compass, Leaf, Sprout } from "lucide-react";
import { HeroBackground } from "@/components/sections/hero-background";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { StrategicLineCard } from "@/components/cards/strategic-line-card";
import { foundation } from "@/data/foundation";
import { strategicLines } from "@/data/strategic-lines";
import { projectsPendingNote } from "@/data/projects";

export default function HomePage() {
  return (
    <>
      {/* Hero — fondo panorámico rotativo (amanecer, fauna, globo, aprendizaje) */}
      <section className="relative overflow-hidden bg-pine text-white">
        <HeroBackground />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-pine/80 via-pine/45 to-transparent"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-pine/70 to-transparent"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-44">
          <Reveal>
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-pine/40 px-4 py-1.5 text-xs font-bold tracking-[0.18em] uppercase backdrop-blur-sm">
                <Leaf size={14} aria-hidden className="text-selva" />
                Florencia · Caquetá · Amazonía colombiana
              </p>
              <h1 className="font-display mt-6 text-4xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                {foundation.tagline}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">
                {foundation.mission}
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="/lineas-estrategicas"
                  className="inline-flex items-center gap-2 rounded-full bg-selva px-6 py-3.5 text-base font-bold text-pine transition-transform hover:-translate-y-0.5"
                >
                  Conocer nuestras líneas
                  <ArrowRight size={18} aria-hidden />
                </Link>
                <Link
                  href="/nosotros"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-pine/30 px-6 py-3.5 text-base font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
                >
                  Quiénes somos
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Propósito */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Nuestro propósito"
              title="Innovación con raíces amazónicas"
              description={foundation.purpose}
            />
          </Reveal>
          <div className="space-y-4">
            {foundation.principles.slice(0, 3).map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="flex gap-4 rounded-3xl border border-pine/10 bg-white p-6">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sand text-deep">
                    <Sprout size={22} aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display font-extrabold text-ink">{p.title}</h3>
                    <p className="mt-1 text-stone-fva">{p.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.24}>
              <Link
                href="/nosotros"
                className="inline-flex items-center gap-2 font-bold text-amazon hover:text-deep"
              >
                Ver misión, visión y valores
                <ArrowRight size={18} aria-hidden />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Líneas estratégicas */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Líneas estratégicas"
              title="Cinco ejes, un mismo territorio"
              description="Los ejes del Plan Estratégico 2026–2046 (PE-001). Sus metas son compromisos de horizonte del plan, no resultados alcanzados."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {strategicLines.map((line, i) => (
              <Reveal key={line.id} delay={(i % 3) * 0.08}>
                <StrategicLineCard line={line} index={i} />
              </Reveal>
            ))}
            <Reveal delay={0.16}>
              <div className="flex h-full flex-col justify-between rounded-3xl bg-deep p-7 text-white">
                <div>
                  <Compass size={28} aria-hidden className="text-selva" />
                  <h3 className="font-display mt-4 text-xl font-extrabold">Enfoque de trabajo</h3>
                  <p className="mt-3 leading-relaxed text-white/80">
                    Medir, reportar y ajustar: la teoría del cambio del plan conecta recursos,
                    actividades y resultados para que cada acción tenga impacto verificable en
                    docentes y estudiantes de la Amazonía.
                  </p>
                </div>
                <Link
                  href="/gestion-institucional"
                  className="mt-6 inline-flex items-center gap-2 font-bold text-selva hover:text-white"
                >
                  Cómo nos gestionamos
                  <ArrowRight size={18} aria-hidden />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Proyectos — pendiente documentado */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Proyectos y programas"
            title="Portafolio en actualización"
            description={projectsPendingNote}
          />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-8">
            <Link
              href="/proyectos"
              className="inline-flex items-center gap-2 rounded-full bg-deep px-6 py-3 text-base font-bold text-white transition-transform hover:-translate-y-0.5"
            >
              Ir a proyectos y programas
              <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="bg-pine py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
                Construyamos, desde la Amazonía, la educación que viene
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-white/75">
                Alianzas, proyectos y conversaciones institucionales: escríbanos y cuéntenos qué
                quieren construir con nosotros.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contacto"
                  className="inline-flex items-center gap-2 rounded-full bg-selva px-6 py-3.5 font-bold text-pine transition-transform hover:-translate-y-0.5"
                >
                  Contactar a la Fundación
                  <ArrowRight size={18} aria-hidden />
                </Link>
                <Link
                  href="/transparencia"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 font-bold transition-colors hover:bg-white/10"
                >
                  Ver transparencia
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
