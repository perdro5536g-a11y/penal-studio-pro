# Penal · Studio Pro

Aplicación de estudio de **Derecho Penal II · UAGRM** (artículos 251–344), construida a partir del HTML original y sin cambiar su diseño visual.

**Versión 1.1.0** · contenido `2026.12.01` · esquema de datos `2`.

**Vista pública:** <https://perdro5536g-a11y.github.io/penal-studio-pro/>

## Qué incluye

- **127 artículos** con ficha, fuente y advertencia de verificación.
- **Resumen exprés y resumen de estudio** para los 127 artículos. Los 46 que no tenían análisis propio se marcan como _síntesis de apoyo_ y no se presentan como doctrina verificada.
- **Podcasts originales** (6 episodios) y **exposiciones** (5), ahora con audio externo: la app ya no carga 5,75 MB de base64 al abrir.
- **Cinco episodios extendidos** de 11 a 17 minutos (71 minutos en total), con dos voces bolivianas (Marcelo y Sofía), capítulos, transcripción y descarga del guion.
- **Repaso espaciado** (SM-2 simplificado) con cola de vencimientos, calidad de recuperación y maestría por artículo.
- **Evaluación oral 2.0**: detecta negaciones, exige el sufijo _Bis/Ter/…_ cuando corresponde y refuerza la pena.
- **52 ejercicios visuales** en total (12 originales + 40 generados a partir de los artículos).
- **Pronunciación jurídica**: léxico para artículos, penas, siglas y latinismos; matriz de acentos `es-BO`, `es-419`, `es-MX`, `es-AR`, `es-CO`, `es-PE`, `es-ES`.
- **PWA instalable**, service worker, caché de audio y actualización controlada.
- **Versionado y copias**: exportación/importación v2 con checksum, copias locales en IndexedDB (últimas 7), changelog visible, `version.json` y manifiesto de audio.
- **Accesibilidad**: `aria-current`, barras de progreso con rol, foco en el título y estados de lectura.

## Lo que no promete

- No certifica la vigencia de todos los artículos. Cada ficha conserva su fuente y su advertencia.
- Las 46 síntesis de apoyo se generan desde el concepto y la pena; no sustituyen el análisis doctrinal ni la verificación legal.
- Los episodios extendidos son guías de estudio sintetizadas a partir de las fichas. No son grabaciones de clase ni asesoría jurídica.
- La evaluación automática es una ayuda de práctica; no reemplaza la corrección del docente.

## Estructura

```
src/
  app.js              lógica original (sin DATA/MEDIA incrustados)
  enhance.js          capa 1.1: resúmenes, SRS, evaluación, PWA, versionado
  style.css           CSS original, sin cambios
  body.html           shell original
  data/articles.json  127 artículos
  data/media.json     episodios originales
  data/extended.json  episodios extendidos (generado)
  audio/              MP3 originales
  extended-audio/     MP3 extendidos (generado)
  static/             manifest, service worker, iconos
scripts/
  build.mjs           construye public/index.html
  generate_extended.py guiones y audio extendido
public/               sitio generado (no se versiona; lo construye CI)
```

## Comandos

```bash
npm run format        # Prettier
npm run build         # genera public/
npm run preview       # http://127.0.0.1:4173
npm run audio:build   # solo guiones extendidos
npm run audio:render  # renderiza MP3 (requiere edge-tts)
npm run audio         # guiones + MP3
```

Para renderizar audio:

```bash
uv run --with edge-tts python scripts/generate_extended.py
```

## Publicación

El contenido de El contenido de `public/` es estático y funciona en GitHub Pages, Vercel, Netlify o cualquier servidor de archivos. En este repositorio, cada `push` a `main` ejecuta `.github/workflows/pages.yml`, construye `public/` y lo publica como artefacto de GitHub Pages. `public/` no se versiona para evitar duplicar 28 MB de audio.

- **GitHub Pages:** <https://perdro5536g-a11y.github.io/penal-studio-pro/>
- **Vercel:** el repositorio incluye `vercel.json`; al importarlo, el comando de build es `node scripts/build.mjs` y el directorio de salida es `public`.

## Ramas

- `main`: versión publicada. Cada push dispara el despliegue.
- `dev`: integración y cambios en curso. Se prueba aquí antes de pasar a `main`.

## Créditos y límites

Material académico de repaso. Las fuentes oficiales y enlaces están en cada ficha. No se incluyen claves de API ni datos personales en el HTML.
