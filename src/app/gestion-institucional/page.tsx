import type { Metadata } from "next";
import {
  Landmark,
  Workflow,
  HandCoins,
  Gauge,
  ShieldAlert,
  FolderLock,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { foundation } from "@/data/foundation";

export const metadata: Metadata = {
  title: "Gestión institucional",
  description: `Enfoque de gestión de la ${foundation.name}: gobierno corporativo, procesos, finanzas, monitoreo y evaluación, riesgos y gobierno documental.`,
};

const areas = [
  {
    icon: Landmark,
    title: "Gobierno corporativo",
    text: "Estatutos, código de ética y políticas de integridad y conflictos de interés orientan las decisiones de la Fundación y la conducta de quienes la representan.",
  },
  {
    icon: Workflow,
    title: "Gestión de procesos",
    text: "El mapa de procesos institucional organiza el trabajo por procesos y responsables, con manuales que definen cómo se ejecuta cada actividad misional y de apoyo.",
  },
  {
    icon: HandCoins,
    title: "Gestión financiera",
    text: "El manual financiero establece lineamientos para administrar los recursos con criterios de sostenibilidad, diversificación de ingresos y rendición de cuentas.",
  },
  {
    icon: Gauge,
    title: "Monitoreo y evaluación",
    text: "El sistema de monitoreo y el cuadro de mando integral permiten medir objetivos estratégicos, revisar avances y ajustar con evidencia.",
  },
  {
    icon: ShieldAlert,
    title: "Gestión de riesgos",
    text: "La matriz de riesgos identifica amenazas y oportunidades del entorno, y define controles para proteger la misión y la continuidad institucional.",
  },
  {
    icon: FolderLock,
    title: "Gobierno documental",
    text: "Cada documento se clasifica por nivel de confidencialidad —público, interno, confidencial o secreto— y solo los de nivel público se difunden fuera de la organización.",
  },
];

export default function GovernancePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Gestión institucional"
          title="Una gestión ordenada, al servicio de la misión"
          description="Presentación divulgativa del sistema de gestión de la Fundación. Los instrumentos detallados (manuales, matrices e indicadores operativos) son de uso interno y no se publican en este portal."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {areas.map((area, i) => (
          <Reveal key={area.title} delay={(i % 3) * 0.08}>
            <article className="h-full rounded-3xl border border-pine/10 bg-white p-7">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-deep text-white">
                <area.icon size={24} aria-hidden />
              </span>
              <h2 className="font-display mt-5 text-xl font-extrabold text-ink">{area.title}</h2>
              <p className="mt-3 leading-relaxed text-stone-fva">{area.text}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <p className="mt-12 max-w-3xl rounded-3xl bg-sand p-6 leading-relaxed text-stone-fva">
          <strong className="text-ink">Nota de transparencia:</strong> este portal es
          exclusivamente informativo. No permite trámites, registro de evidencias ni seguimiento
          operativo; esos procesos se realizan por los canales internos de la Fundación.
        </p>
      </Reveal>
    </div>
  );
}
