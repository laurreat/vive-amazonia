"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const slides = [
  { src: "/images/hero/hero-amanecer.jpg", alt: "Amanecer sobre un río de la selva amazónica" },
  { src: "/images/hero/hero-fauna.jpg", alt: "Fauna amazónica entre hojas exuberantes" },
  { src: "/images/hero/hero-globo.jpg", alt: "Globo holográfico sobre la selva amazónica" },
  { src: "/images/hero/hero-aprendizaje.jpg", alt: "Aprendizaje comunitario en la selva" },
];

export function HeroBackground() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActive((v) => (v + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div aria-hidden className="absolute inset-0">
      {slides.map((slide, i) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={i === active ? slide.alt : ""}
          fill
          sizes="100vw"
          priority={i === 0}
          className={cn(
            "object-cover object-[72%_center] transition-opacity duration-[1600ms] ease-out lg:object-center",
            i === active ? "opacity-100" : "opacity-0",
          )}
        />
      ))}
    </div>
  );
}
