# Fundación Vive Amazonía — Portal Institucional v1.0

Portal web institucional informativo (Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide). **No** incluye sistema de gestión, autenticación ni base de datos.

## Inicio rápido

```bash
npm install
npm run dev      # http://localhost:3000
```

## Validación

```bash
npx tsc --noEmit
npm run lint
npm run build
npx impeccable detect src/   # revisión de diseño (skill instalada en .opencode/skills/impeccable)
```

## Contenido (fuentes verificadas)

| Dato | Fuente |
|---|---|
| Misión, visión, valores, principios, ejes y metas | PE-001 Plan Estratégico 2026–2046 V2 FINAL (§1.2, §II, §IV, §V) |
| Razón social, NIT, domicilio, objeto social, correo/teléfono/dirección | Certificado Cámara de Comercio exp. 12/06/2026 (registro público) |
| Clasificación documental | GD-001 Sistema de Gobierno Documental (§V) |
| Logotipos | ZIP institucional `MANUAL DE IMÁGEN FVA/LÓGOS` (versiones oficiales) |

El contenido vive tipado en `src/data/*` (`foundation`, `strategic-lines`, `projects`, `documents`, `navigation`). Para poblar proyectos/documentos: editar esos archivos; en documentos, poner `href` al PDF en `public/documents/` y `availability: "available"`.

## Pendiente de aprobación institucional

- Paleta/tipografía definitivas: MI-001 está en borrador y hay 3 versiones de paleta en los recursos. Se usan `#006838` + `#F28C00` (hoja oficial) con matices del brief. Ver `DESIGN.md`.
- Correo institucional genérico (hoy se publica el registrado en el certificado).
- Portafolio público de proyectos (el ZIP no contiene proyectos ejecutados documentados).
- Autorización de publicación por documento para habilitar descargas en `/transparencia`.
- Fotografía institucional real del hero (hoy: ilustración editorial propia).
- Redes sociales oficiales (no documentadas; no se inventan enlaces).

## Diseño

Skill **Impeccable** instalada en el proyecto (`.opencode/skills/impeccable`). Contexto en `PRODUCT.md` y `DESIGN.md`.

## Despliegue

Sin variables de entorno requeridas. `npm run build` y sirva con `npm start` o cualquier plataforma compatible con Next.js 16. Actualice `metadataBase`/sitemap en `src/app/layout.tsx`, `sitemap.ts` y `robots.ts` cuando exista el dominio definitivo.
