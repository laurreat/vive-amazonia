# Portal Institucional — Fundación Vive Amazonía (FVA) v1.0
Branch: main (to create feature branch before commits) · Delivery: ask-on-risk · Runner: npm (typecheck/lint/build)
Objective: Sitio institucional informativo Next.js 16 + TS + Tailwind 4. Sin SIG/BPM/auth/DB. Sin contenido inventado ni documentos internos públicos.

## Specs
S1 — "La página debe transmitir profesionalismo, confianza, innovación, compromiso social y conexión con la Amazonía." / "No debe parecer una plantilla genérica de ONG."
S2 — Alcance: Inicio, Nosotros, Líneas estratégicas, Proyectos y programas, Gestión institucional (divulgativa), Transparencia (solo documentos autorizados, PDF descargable), Contacto (sin datos inventados, sin formulario falso).
S3 — "No inventar líneas estratégicas ni modificar su denominación oficial." / "No inventar proyectos, resultados ni actividades." / "únicamente con datos documentados"
S4 — Identidad: verificar logos/paleta contra recursos oficiales; referencia inicial #1D7E54, #085041, #BA7517, #FFFFFF, #5F5E5A. "No sustituir el logotipo oficial por uno generado."
S5 — Stack: Next.js 16, React 19, TypeScript, Tailwind CSS 4, App Router, Lucide React, Framer Motion, ESLint. Server Components por defecto.
S6 — Responsive mobile-first, animaciones moderadas respetando prefers-reduced-motion, SEO (metadata/OG/sitemap/robots), accesibilidad, next/image.
S7 — "No desarrollar el Sistema Integrado de Gestión." Sin DB/auth/CRUD/dashboards/BPM.
S8 — Pedido explícito del usuario: "crea una carpeta dentro de dev con el proyecto, e instala impecable para el uso del diseno de la pagina web"

## Tasks
- T1 Auditoria documental e identidad (S3,S4) — route: delegated explorer + parent python-docx verification — status: done
- T2 Scaffold Next.js 16 + Impeccable (S5,S8) — route: inline (parent) — status: done
- T3 Sistema de diseno + layout/header/footer (S4,S6) — route: inline — status: done
- T4 Paginas: inicio/nosotros/lineas/proyectos/gestion/transparencia/contacto (S1-S3,S6) — route: inline — status: done
- T5 Validacion: tsc/lint/build/impeccable detect/smoke routes — status: done (0 hallazgos impeccable; 9 rutas HTTP 200)

## Log
L1 (2026-12-29, verbatim request in session prompt): "PROYECTO: FUNDACIÓN VIVE AMAZONÍA" — portal web institucional v1.0 Next.js 16; etapas 1-6 auditoria→entrega; "No comiences generando código indiscriminadamente. Primero analiza el material disponible... Después propone el mapa del sitio y la arquitectura." + "crea una carpeta dentro de dev con el proyecto, e instala impecable para el uso del diseno de la pagina web"
L2: ZIP auditado en /home/luksha/DEV/001 FUNDACION VIVEAMAZONIA-20261228T202726Z-1-001.zip (78 entradas, 70 archivos extraidos en /tmp/opencode/fva-audit). Impeccable: `npx impeccable install -y --providers=opencode --scope=project` (verificado en impeccable.style/npm).
L3 (2026-12-29) Decisiones: paleta oficial hoja VERSIONES (#006838/#F28C00) + matices del brief, MI-001 sigue borrador (pendiente aprobacion); lineas publicas = 5 ejes PE-001 literales (metas etiquetadas como metas, no logros); transparencia SIN descargas hasta autorizacion por documento (GD-001); proyectos sin portafolio documentado = seccion "en actualizacion", cero invencion; contacto = datos del certificado publico, sin redes (no documentadas); hero = ilustracion SVG propia (sin fotos en ZIP; generacion de imagen sin saldo) pendiente foto institucional real.
L4 (2026-12-29) Verificacion: tsc 0, lint 0, build 12 rutas estaticas OK, impeccable detect [] , smoke 9/9 HTTP 200. Pendientes FVA: paleta definitiva, correo generico, portafolio, autorizaciones PDF, foto hero, redes oficiales.
