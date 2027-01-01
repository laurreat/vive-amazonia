import type { Metadata } from "next";
import Image from "next/image";
import { Compass, Eye, HeartHandshake, Target } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { foundation } from "@/data/foundation";

export const metadata: Metadata = {
  title: "Nosotros",
  description: `Quiénes somos: misión, visión, valores y objetivos de la ${foundation.name}.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
        <Reveal>
          <SectionHeading
            eyebrow="Nosotros"
            title={`Somos ${foundation.name}`}
            description={`${foundation.purpose} La Fundación está inscrita en Florencia, Caquetá, desde ${foundation.founded} (NIT ${foundation.nit}), con duración indefinida.`}
          />
        </Reveal>
        <Reveal delay={0.1}>
          <Image
            src="/logos/logo-vertical.png"
            alt="Isotipo y palabra marca de la Fundación Vive Amazonía"
            width={900}
            height={871}
            className="mx-auto w-full max-w-xs"
          />
        </Reveal>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <Reveal>
          <article className="h-full rounded-3xl bg-deep p-8 text-white sm:p-10">
            <Target size={30} aria-hidden className="text-selva" />
            <h2 className="font-display mt-5 text-2xl font-extrabold">Misión</h2>
            <p className="mt-3 text-lg leading-relaxed text-white/85">{foundation.mission}</p>
            <p className="mt-4 text-xs font-semibold tracking-wide text-white/50 uppercase">
              Fuente: Plan Estratégico 2026–2046 (PE-001), §4.1
            </p>
          </article>
        </Reveal>
        <Reveal delay={0.1}>
          <article className="h-full rounded-3xl border border-pine/10 bg-white p-8 sm:p-10">
            <Eye size={30} aria-hidden className="text-amazon" />
            <h2 className="font-display mt-5 text-2xl font-extrabold text-ink">Visión 2046</h2>
            <p className="mt-3 text-lg leading-relaxed text-stone-fva">{foundation.vision}</p>
            <p className="mt-4 text-xs font-semibold tracking-wide text-stone-fva/70 uppercase">
              Fuente: Plan Estratégico 2026–2046 (PE-001), §4.2
            </p>
          </article>
        </Reveal>
      </div>

      <section className="mt-20">
        <Reveal>
          <SectionHeading eyebrow="Valores" title="Lo que nos mueve" />
        </Reveal>
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {foundation.values.map((value, i) => (
            <Reveal key={value} delay={i * 0.05}>
              <li className="rounded-3xl border border-pine/10 bg-white px-4 py-6 text-center">
                <HeartHandshake
                  size={22}
                  aria-hidden
                  className="mx-auto text-gold"
                />
                <span className="font-display mt-3 block font-extrabold text-ink">{value}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="mt-20">
        <Reveal>
          <SectionHeading
            eyebrow="Principios rectores"
            title="Nuestro enfoque de trabajo"
            description="Principios del Plan Estratégico (PE-001, §1.2) que orientan cada programa y decisión."
          />
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {foundation.principles.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.08}>
              <article className="h-full rounded-3xl border border-pine/10 bg-white p-7">
                <Compass size={24} aria-hidden className="text-amazon" />
                <h3 className="font-display mt-4 font-extrabold text-ink">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-stone-fva">{p.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-20 rounded-3xl bg-sand p-8 sm:p-10">
        <Reveal>
          <h2 className="font-display text-2xl font-extrabold text-ink">Objetivos institucionales</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-stone-fva">
           {" "}
            La Fundación trabaja por el desarrollo e innovación tecnológica, comunitaria, social,
            rural y urbana de la Amazonía: ampliar el acceso a las TIC, fortalecer la educación y
            los hogares, formular y ejecutar proyectos sociales con equidad, reconocer la
            diversidad poblacional y los pueblos ancestrales con su cosmovisión y planes de vida,
            y promover la formación continuada en tecnologías. (Objeto social registrado, Cámara
            de Comercio.)
          </p>
        </Reveal>
      </section>
    </div>
  );
}
