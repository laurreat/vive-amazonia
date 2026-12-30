import type { Metadata } from "next";
import { Clock3, Download, FileText } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { foundation } from "@/data/foundation";
import { publicDocuments } from "@/data/documents";

export const metadata: Metadata = {
  title: "Transparencia",
  description: `Documentos públicos de la ${foundation.name}: publicación sujeta a clasificación documental (GD-001) y autorización institucional.`,
};

export default function TransparencyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Transparencia"
          title="Documentos públicos institucionales"
          description="La Fundación clasifica sus documentos en niveles público, interno, confidencial y secreto (GD-001). Solo se publican documentos de nivel público con autorización. Los siguientes se encuentran en proceso de autorización para descarga."
        />
      </Reveal>

      <div className="mt-12 space-y-4">
        {publicDocuments.map((doc, i) => (
          <Reveal key={doc.code} delay={i * 0.05}>
            <article className="flex flex-col gap-4 rounded-3xl border border-pine/10 bg-white p-6 sm:flex-row sm:items-center sm:p-7">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sand text-deep">
                <FileText size={24} aria-hidden />
              </span>
              <div className="flex-1">
                <p className="text-xs font-bold tracking-[0.16em] text-gold uppercase">
                  {doc.code} · {doc.category}
                </p>
                <h2 className="font-display mt-1 text-lg font-extrabold text-ink">{doc.title}</h2>
                <p className="mt-1 text-stone-fva">{doc.description}</p>
              </div>
              {doc.href ? (
                <a
                  href={doc.href}
                  download
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-deep px-5 py-2.5 font-bold text-white transition-transform hover:-translate-y-0.5"
                >
                  <Download size={17} aria-hidden />
                  Descargar PDF
                </a>
              ) : (
                <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-semibold text-stone-fva">
                  <Clock3 size={16} aria-hidden />
                  Autorización en trámite
                </span>
              )}
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <p className="mt-10 max-w-3xl leading-relaxed text-stone-fva">
          Los documentos internos de gestión —procesos, finanzas, riesgos, contratación,
          monitoreo interno— no se publican en este portal. Si necesita información institucional
          adicional,{" "}
          <a href="/contacto" className="font-bold text-amazon underline underline-offset-4">
            contáctenos
          </a>
          .
        </p>
      </Reveal>
    </div>
  );
}
