import type { StrategicLine } from "@/types";

/**
 * Fuente: PE-001 Plan Estratégico 2026–2046 V2 FINAL, sección V "Los 5 Ejes".
 * Denominaciones y horizontes literales del documento oficial.
 * Las metas son compromisos del plan (horizonte), NO resultados alcanzados.
 */
export const strategicLines: StrategicLine[] = [
  {
    id: "educacion-digital",
    name: "Educación Digital",
    horizon: "2026–2035",
    objective:
      "Formar a docentes de la Amazonía en innovación digital e inteligencia artificial aplicada al aula.",
    goal: "Meta del plan: formar 200+ docentes por año.",
    icon: "GraduationCap",
  },
  {
    id: "investigacion-aplicada",
    name: "Investigación Aplicada",
    horizon: "2027–2046",
    objective:
      "Generar conocimiento sobre educación e IA en contextos rurales amazónicos.",
    goal: "Meta del plan: 2+ artículos por año y grupo de investigación registrado.",
    icon: "FlaskConical",
  },
  {
    id: "innovacion-institucional",
    name: "Innovación Institucional",
    horizon: "2026–2030",
    objective:
      "Fortalecer la capacidad institucional para crecer de manera ordenada y sostenible.",
    goal: "Meta del plan: crecer a 8+ personas y operar el modelo de gestión por procesos.",
    icon: "Building2",
  },
  {
    id: "sostenibilidad-financiera",
    name: "Sostenibilidad Financiera",
    horizon: "2026–2032",
    objective:
      "Diversificar fuentes de ingreso para sostener la misión sin depender de una sola fuente.",
    goal: "Meta del plan: COP 300M anuales desde 2030.",
    icon: "HandCoins",
  },
  {
    id: "impacto-social-mensurable",
    name: "Impacto Social Mensurable",
    horizon: "2026–2046",
    objective:
      "Medir el cambio real en docentes y estudiantes, y reportarlo públicamente.",
    goal: "Meta del plan: mejora medible de prácticas docentes y desempeño estudiantil.",
    icon: "LineChart",
  },
];
