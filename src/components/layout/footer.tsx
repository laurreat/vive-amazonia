import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { foundation } from "@/data/foundation";
import { navigation } from "@/data/navigation";
import { Year } from "@/components/ui/year";

export function Footer() {
  return (
    <footer className="bg-pine text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <div className="inline-block rounded-2xl bg-white p-3">
            <Image
              src="/logos/logo-horizontal.png"
              alt="Fundación Vive Amazonía"
              width={1400}
              height={485}
              className="h-16 w-auto"
            />
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70">
            {foundation.tagline}. {foundation.mission}
          </p>
        </div>

        <nav aria-label="Enlaces del pie de página">
          <h2 className="text-sm font-bold tracking-[0.18em] text-selva uppercase">Explorar</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-white/80 transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold tracking-[0.18em] text-selva uppercase">Contacto</h2>
          <address className="mt-4 space-y-3 text-sm leading-relaxed text-white/80 not-italic">
            <p className="flex gap-2.5">
              <MapPin size={18} aria-hidden className="mt-0.5 shrink-0" />
              <span>{foundation.address}</span>
            </p>
            <p className="flex gap-2.5">
              <Mail size={18} aria-hidden className="mt-0.5 shrink-0" />
              <a href={`mailto:${foundation.email}`} className="break-all hover:text-white">
                {foundation.email}
              </a>
            </p>
            <p className="flex gap-2.5">
              <Phone size={18} aria-hidden className="mt-0.5 shrink-0" />
              <a href={foundation.phoneHref} className="hover:text-white">
                {foundation.phoneDisplay}
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © <Year /> {foundation.name} · {foundation.sigla} · NIT{" "}
            {foundation.nit}
          </p>
          <p>
            {foundation.city}, {foundation.department} · Inscrita desde {foundation.founded}
          </p>
        </div>
      </div>
    </footer>
  );
}
