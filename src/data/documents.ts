import type { PublicDocument } from "@/types";

/**
 * Clasificación: GD-001 Sistema de Gobierno Documental — niveles
 * Público / Interno / Confidencial / Secreto.
 * Ningún documento del ZIP trae autorización expresa de publicación por documento;
 * los FINAL internos (procesos, financiero, riesgos, contratación, CMI, M&E) son
 * de gestión interna y NO se publican. Lista = candidatos pendientes de autorización.
 * Al autorizarse: poner href al PDF en public/documents/ y availability "available".
 */
export const publicDocuments: PublicDocument[] = [
  {
    code: "GI-003",
    title: "Código de Ética",
    description:
      "Principios y conductas que orientan el actuar institucional (versión V3).",
    category: "Gobierno corporativo",
    classification: "Público",
    href: null,
    availability: "pending-authorization",
  },
  {
    code: "GI-004",
    title: "Política de Integridad",
    description: "Lineamientos de integridad institucional (versión V2).",
    category: "Gobierno corporativo",
    classification: "Público",
    href: null,
    availability: "pending-authorization",
  },
  {
    code: "GI-005",
    title: "Política de Conflictos de Interés",
    description: "Prevención y gestión de conflictos de interés (versión V2).",
    category: "Gobierno corporativo",
    classification: "Público",
    href: null,
    availability: "pending-authorization",
  },
  {
    code: "PE-001",
    title: "Plan Estratégico 2026–2046",
    description:
      "Plan estratégico institucional V2: misión, visión, valores, ejes y metas.",
    category: "Planeación estratégica",
    classification: "Público",
    href: null,
    availability: "pending-authorization",
  },
];
