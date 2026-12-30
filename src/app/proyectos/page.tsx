import type { Metadata } from "next";
import { FolderOpen } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { foundation } from "@/data/foundation";
import { projects, projectsPendingNote } from "@/data/projects";

export const metadata: Metadata = {
  title: "Proyectos y programas",
  description: `Proyectos y programas de la ${foundation.name}. Portafolio público en actualización institucional.`,
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Proyectos y programas"
          title="Nuestras iniciativas, en construcción pública"
          description={projectsPendingNote}
        />
      </Reveal>

      {projects.length > 0 ? (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.name}
              className="rounded-3xl border border-pine/10 bg-white p-7"
            >
              <p className="text-xs font-bold tracking-[0.16em] text-gold uppercase">
                {project.category}
              </p>
              <h2 className="font-display mt-2 text-xl font-extrabold text-ink">{project.name}</h2>
              <p className="mt-2 text-stone-fva">{project.description}</p>
              <p className="mt-4 text-sm font-semibold text-deep">Estado: {project.status}</p>
            </article>
          ))}
        </div>
      ) : (
        <Reveal delay={0.1}>
          <div className="mt-12 rounded-3xl border border-dashed border-deep/30 bg-white p-10 text-center sm:p-14">
            <FolderOpen size={40} aria-hidden className="mx-auto text-amazon" />
            <h2 className="font-display mt-5 text-2xl font-extrabold text-ink">
              Portafolio en actualización
            </h2>
            <p className="mx-auto mt-3 max-w-xl leading-relaxed text-stone-fva">
              La Fundación está aprobando su portafolio público de proyectos y programas. Aquí
              aparecerán únicamente iniciativas con información documentada y autorizada: nombre,
              descripción, categoría y estado. Sin resultados inventados.
            </p>
            <p className="mx-auto mt-6 max-w-xl rounded-2xl bg-cream p-4 text-sm leading-relaxed text-stone-fva">
              Mientras tanto, nuestro trabajo se enmarca en los cinco ejes del Plan Estratégico
              2026–2046: educación digital, investigación aplicada, innovación institucional,
              sostenibilidad financiera e impacto social mensurable.
            </p>
          </div>
        </Reveal>
      )}
    </div>
  );
}
