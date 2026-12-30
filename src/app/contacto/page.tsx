import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { foundation } from "@/data/foundation";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Medios de contacto oficiales de la ${foundation.name}: correo, teléfono y dirección en ${foundation.city}, ${foundation.department}.`,
};

const channels = [
  {
    icon: Mail,
    label: "Correo electrónico",
    value: foundation.email,
    href: `mailto:${foundation.email}`,
    note: "Correo registrado en el certificado de existencia y representación legal.",
  },
  {
    icon: Phone,
    label: "Teléfono",
    value: foundation.phoneDisplay,
    href: foundation.phoneHref,
    note: "Línea comercial registrada de la Fundación.",
  },
  {
    icon: MapPin,
    label: "Dirección",
    value: foundation.address,
    href: null,
    note: "Domicilio principal registrado.",
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Contacto"
          title="Hablemos"
          description="Estos son los canales oficiales de la Fundación. Este portal no usa formularios: escríbanos directamente por correo o llámenos."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {channels.map((channel, i) => (
          <Reveal key={channel.label} delay={i * 0.08}>
            <article className="h-full rounded-3xl border border-pine/10 bg-white p-7">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-deep text-white">
                <channel.icon size={24} aria-hidden />
              </span>
              <h2 className="font-display mt-5 font-extrabold text-ink">{channel.label}</h2>
              {channel.href ? (
                <a
                  href={channel.href}
                  className="mt-2 block break-words font-bold text-amazon hover:text-deep"
                >
                  {channel.value}
                </a>
              ) : (
                <p className="mt-2 font-bold text-ink">{channel.value}</p>
              )}
              <p className="mt-2 text-sm leading-relaxed text-stone-fva">{channel.note}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.15}>
        <p className="mt-10 max-w-3xl rounded-3xl bg-sand p-6 leading-relaxed text-stone-fva">
          <strong className="text-ink">Nota:</strong> la Fundación no publica redes sociales
          oficiales en el momento. Cuando existan canales verificados, se enlazarán desde esta
          página. No compartimos documentos ni datos por canales no oficiales.
        </p>
      </Reveal>
    </div>
  );
}
