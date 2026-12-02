# Portafolio Profesional — Victor Daniel Rivera Torres

Portafolio web profesional para el curso **C1342 – Desarrollo Profesional II** (Carrera de Ingeniería Informática, Universidad Peruana Cayetano Heredia – UPCH, 2026-2).

## Estructura del Portafolio (alineada a la rúbrica UPCH)

1. **Acerca de Mí**: Presentación profesional, propósito del portafolio, plan de carrera (corto, mediano y largo plazo) y pasatiempos.
2. **Desarrollo Profesional**: CV interactivo orientado a Machine Learning y Arquitectura de Software, descarga y vista previa integrada de CV en español e inglés, enlace a LinkedIn y 7 certificaciones filtrables.
3. **Proyectos Académicos y Profesionales**: 9 proyectos con diagramas visuales, filtros por área, modal de evidencias técnicas y enlaces a repositorios de GitHub.
4. **Competencias Blandas**: Reflexión personal y casos prácticos en formato STAR (Scrum Master en Portal PLM – Hiraoka Services y diseño/integración en Safefry).
5. **Anexos**: Reconocimientos internacionales y universitarios (KIWIE 2026, Runayay Cayetano 2025), trabajo voluntario (UPCH 2026), idiomas y sección opcional de testimonios.

## Desarrollo Local

```bash
npm install
npm run dev
```

Para generar el build de producción:

```bash
npm run build
npm run preview
```

## Personalización Rápida

Todo el contenido bilingüe (ES/EN) se encuentra centralizado en `src/data/portfolio.ts`:

- **Foto profesional**: coloca tu foto en `public/images/profile.jpg` y cambia `hasProfilePhoto: true` en `PROFILE`.
- **LinkedIn**: actualiza `linkedinUrl` y `linkedinConfigured: true` en `PROFILE`.
- **CV actualizado con foto**: reemplaza `public/cv/Victor-Rivera-CV-ES.pdf` y `public/cv/Victor-Rivera-CV-EN.pdf`.
- **Capturas de proyectos**: agrega imágenes en `public/images/` y asigna `screenshotUrl: '/images/...'` en el proyecto correspondiente.
- **Testimonios (opcional)**: agrega entradas al arreglo `TESTIMONIALS`.

## Despliegue en Render (Static Site)

El proyecto incluye [`render.yaml`](./render.yaml) listo para desplegar en Render:

1. Sube este repositorio a GitHub.
2. En Render, elige **New → Static Site** (o **Blueprint** para detectar `render.yaml` automáticamente).
3. Configuración recomendada:
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
