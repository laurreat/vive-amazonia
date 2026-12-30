import type { FoundationInfo } from "@/types";

/**
 * Fuente: PE-001 Plan Estratégico 2026–2046 V2 FINAL (misión/visión/valores/principios)
 * y Certificado de Cámara de Comercio exp. 12/06/2026 (registro público, p.1–2: razón social,
 * NIT, domicilio, objeto social y datos de contacto registrados).
 * El correo publicado es el registrado en el certificado; su confirmación como canal
 * institucional público queda pendiente de aprobación (ver PRODUCT.md).
 */
export const foundation: FoundationInfo = {
  name: "Fundación Vive Amazonía",
  sigla: "VIVEAMAZ",
  nit: "900549403-7",
  tagline: "Vivir, proteger y transformar la Amazonía",
  city: "Florencia",
  department: "Caquetá",
  founded: "2012",
  email: "gerencia.cirojaramillo@fundacionviveamazonia.org",
  phoneDisplay: "324 826 8619",
  phoneHref: "tel:+573248268619",
  address: "Carrera 3B N 12-24, Barrio Pablo Sexto, Florencia, Caquetá",
  mission:
    "Transformar la educación en la Amazonía mediante innovación digital, formación en IA y empoderamiento de docentes y comunidades locales.",
  vision:
    "Ser la institución líder en transformación digital educativa de la Amazonía, haber formado 10,000+ docentes, generado conocimiento sobre educación-IA en contextos rurales, y construido un modelo autosostenible.",
  values: [
    "Inclusión",
    "Excelencia",
    "Innovación",
    "Contextualización",
    "Transparencia",
    "Sostenibilidad",
  ],
  principles: [
    {
      title: "Radical contextualization",
      description:
        "Soluciones ancladas en Amazonía y Caquetá, diseñadas desde el territorio y para su gente.",
    },
    {
      title: "Sostenibilidad",
      description:
        "Un modelo viable en el tiempo, sin dependencia de la caridad.",
    },
    {
      title: "Escalabilidad",
      description:
        "Diseño pensado para crecer sin rediseño fundamental.",
    },
    {
      title: "Gobierno compartido",
      description:
        "Autonomía personal articulada con una estructura institucional sólida.",
    },
    {
      title: "Medición rigurosa",
      description:
        "Lo que hacemos se mide, se reporta y se ajusta.",
    },
    {
      title: "Transparencia",
      description:
        "Apertura en datos, decisiones y resultados.",
    },
  ],
  purpose:
    "Impulsar el desarrollo y la innovación tecnológica, comunitaria, social, rural y urbana en la región amazónica: acceso a las TIC, educación, salud y hogares dignos, formulación y ejecución de proyectos sociales, equidad, diversidad poblacional, pueblos ancestrales y sus planes de vida, y formación continuada en tecnologías.",
};
