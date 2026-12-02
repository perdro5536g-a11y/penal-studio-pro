# Cambios

## 1.1.0 · 2026-12-01

### Publicación

- Vista pública en GitHub Pages: <https://perdro5536g-a11y.github.io/penal-studio-pro/>
- Despliegue automático desde `main` con GitHub Actions; `dev` queda para integración.
- `vercel.json` incluido para importar el repositorio en Vercel sin configuración adicional.

### Audio

- Los 11 MP3 originales salen del HTML y pasan a `audio/` (4,2 MB fuera de la página).
- Cinco episodios extendidos por bloque, con dos voces bolivianas, capítulos y transcripción descargable.
- Reproductor con Media Session, búsqueda por capítulos y descarga de guion.

### Contenido

- Resumen exprés y resumen de estudio para los 127 artículos.
- Checklist oral y preguntas de repaso por artículo.
- Las 46 fichas sin análisis propio se marcan como síntesis de apoyo; no se presentan como doctrina verificada.
- Guiones de podcast construidos solo con la información existente; se conservan las advertencias de vigencia.

### Estudio y evaluación

- Repaso espaciado SM-2 con vencimientos, facilidad, intervalos y maestría.
- Evaluación oral 2.0 con detección de negaciones, sufijos y refuerzo de pena.
- Banco visual ampliado a 52 ejercicios.
- Historial de apuntes con restauración.

### Datos y versiones

- Esquema de datos v2 con migración automática desde `penal_studio6`.
- Exportación/importación v2 con checksum y metadatos.
- Copias locales en IndexedDB (últimas 7).
- `version.json`, manifiesto de audio y changelog visible en Resultados.
- Service worker con caché de audio y actualización controlada.
- PWA instalable con iconos y manifest.

### Accesibilidad

- `aria-current` en navegación, roles de progreso, foco en el título y estados de lectura.

### Diseño

- Sin cambios en layout, paleta, tipografía, navegación, reproductor, modo oscuro ni comportamiento móvil.
- Los componentes nuevos reutilizan `.section`, `.item`, `.row`, `.note`, `.chips`, `.detail-grid` y `.seg`.
