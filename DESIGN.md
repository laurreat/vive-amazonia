# Design — FVA Portal v1.0

Base: identidad oficial documentada (logo horizontal preferente sobre blanco/según versión). El brief del usuario fija la dirección; MI-001 sigue en borrador, tokens sujetos a aprobación.

## Tokens
- `--amazon` #006838 (Verde Amazonía, hoja oficial VERSIONES OFICIALES)
- `--deep` #06392B→#085041 (verde oscuro institucional del brief)
- `--selva` #F28C00 (Naranja Selva, hoja oficial) · `--gold` #BA7517 (secundario del brief)
- `--ink` #0E241A · superficie #F6F3EC cálida · neutro #5F5E5A
- Tipografía: Manrope (display, tracking-tight) + Inter (cuerpo). Una sola escala, sin Syne (no confirmado en MI-001).

## Composición
Editorial, fotos grandes, tarjetas con borde sutil y sombra mínima, fondos alternados (crema / verde profundo), números de eje en naranja. Sin gradientes decorativos, sin glassmorphism, sin sombras exageradas. Radios 12–20px. Motion: reveal sutil con Framer Motion, desactivado con prefers-reduced-motion.

## Componentes
Header (logo oficial + nav + menú móvil), Footer (logo negativo sobre verde), SectionHeading, Reveal, cards de ejes/proyectos/documentos desde `src/data/*` tipado.
