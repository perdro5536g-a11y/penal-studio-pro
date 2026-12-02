# Plan de mejora — Penal Studio Pro

**Fecha:** 1 de diciembre de 2026  
**Base analizada:** `/home/pedrin/Descargas/Penal_Studio_Pro (1).html` (5.90 MB)  
**Restricción principal:** **no modificar el diseño novedoso de la app**.  
**Estado:** planificación. No se ha modificado el HTML ni el diseño.

---

## 0. Resumen ejecutivo

La app ya tiene una identidad visual sólida y un flujo de estudio claro. El problema no es el diseño: es la **profundidad del contenido**, la **duración del audio**, la **gestión de cambios**, la **verificación legal** y el **peso técnico** del archivo.

La estrategia es conservar intacta la interfaz y mejorar por dentro, en tres ejes:

1. **Contenido confiable y profundo:** 127 artículos con fuente oficial, fecha de verificación y resúmenes en tres niveles.
2. **Audio y acentos de verdad:** podcasts de 10–15 minutos, versiones profundas de 20–25 minutos, micro-repasos de 3–5 minutos y una matriz de acentos con pronunciación jurídica controlada.
3. **Sistemas de cambio:** versionado de app, contenido, datos y audio; migraciones; ramas cortas; pruebas; actualizaciones seguras; historial y rollback.

**Hoy, víspera del examen:** no se toca el código. Solo copia de seguridad, exportación de progreso y prueba de humo en el dispositivo donde se rendirá. El plan grande empieza después.

**Metas principales:**

| Métrica | Hoy | Objetivo |
|---|---:|---:|
| Peso inicial del HTML | 5.90 MB | < 1.5 MB (audio fuera del HTML) |
| Podcast de grupo | 1:28–1:48 | 10–15 min |
| Exposición | 0:54–1:00 | 6–8 min |
| Resumen por artículo | ~10 + 27 palabras | 80–120 exprés / 350–500 estudio |
| Artículos con fuente y fecha | 11 verificados / 9 contrastados | 127/127 |
| Episodios de audio | 11 (~14 min) | 26 (~4 h 40 min) |
| Ejercicios visuales | 12 | 50+ |
| Prácticas orales posibles | 81 | 127 |

---

## 1. Diagnóstico actual

### 1.1 Qué es hoy

Aplicación de estudio para Derecho Penal II (UAGRM), en un solo HTML:

- **Hoy:** progreso, cronograma, acceso rápido a grupos y audios.
- **Cronograma:** 11 sesiones, hoy hardcodeadas con fechas “Mar 1” y “Mié 2”.
- **Código:** 127 disposiciones (arts. 251–344), 5 grupos, búsqueda y fichas.
- **Escuchar:** 6 podcasts y 5 exposiciones, con MP3 embebidos en base64.
- **Estudio de voz:** TTS del dispositivo, selección de variante/acento, velocidad, tono, importación de MP3, generación local con Edge/Azure/Gemini/Qwen.
- **Examen oral:** simulacro con temporizador, dictado por voz, pauta y autoevaluación por cobertura de términos.
- **Examen visual:** 12 ejercicios de ordenar, relacionar y elegir.
- **Resultados:** medias, rendimiento por tema, errores y exportación/importación de progreso.
- **Diseño:** sidebar tipo macOS, toolbar sticky, contenido de 1060 px, tipografía del sistema, azul `#0068d8`, modo oscuro, player inferior y navegación móvil horizontal.

### 1.2 Números que importan

| Dato | Valor |
|---|---:|
| Tamaño total | 5.90 MB |
| Audio embebido | 5.75 MB (97.4 %) |
| Lógica de la app | ~64 KB |
| CSS | 11.8 KB |
| Artículos | 127 |
| Con análisis doctrinal (`extra`) | 81 |
| Sin análisis | 46 |
| `verified` | 11 |
| `checkedNow` | 9 |
| Podcasts | 6 (1:28–1:48) |
| Exposiciones | 5 (0:54–1:00) |
| Audio total | 14:21 |
| Palabras por podcast | 178–215 |
| Resumen `concept` | mediana 10 palabras |
| `extra` | mediana 27 palabras |
| Ejercicios visuales | 12 |
| Artículos practicables en oral | 81 |

### 1.3 Fortalezas que hay que conservar

- Identidad visual clara, limpia y reconocible.
- Funciona sin servidor y sin cuenta.
- Exportación/importación de progreso.
- Modo oscuro y estilos de impresión.
- TTS con selección de voz y variante.
- Dictado por voz y evaluación automática explicable.
- Buen sistema de componentes reutilizables (`.section`, `.item`, `.row`, `.seg`, `.note`, `.detail-grid`).
- Diseño responsive cuidado.

### 1.4 Debilidades y deuda técnica

| Área | Problema | Impacto |
|---|---|---|
| Peso | 5.75 MB de audio base64 en el HTML | Carga lenta, memoria, difícil de compartir |
| Contenido | 46 artículos sin análisis; 11 verificados | Huecos de estudio y riesgo legal |
| Resúmenes | 10 + 27 palabras de mediana | Insuficientes para defender un artículo |
| Audio | 1.5 min por podcast | No cubre desarrollo, casos ni repreguntas |
| Acentos | Dependen de voces instaladas; sin léxico jurídico | Pronunciaciones incorrectas y experiencia desigual |
| Datos | `localStorage`, sin `schemaVersion`, sin migraciones | Pérdida de datos y exportaciones incompatibles |
| Cambios | Sin git, sin changelog, sin tests | Regresiones silenciosas y miedo a tocar |
| Fechas | `EXAM_DAY` fijo y cronograma “Mar 1” | Confusión después del examen |
| Evaluación | Cobertura de palabras clave | Se puede “aprobar” sin entender; castiga paráfrasis |
| Visual | Solo 12 ejercicios | Poca cobertura de los 127 artículos |
| Offline | Sin manifest ni service worker | No instalable; audio no cacheado |
| Accesibilidad | Faltan `aria-current`, progreso accesible, foco | Experiencia limitada con lector de pantalla |
| Privacidad | Dictado depende del navegador/proveedor | Hay que informar y ofrecer alternativa escrita |
| Diseño | Sin pruebas visuales | Riesgo de romper lo que el usuario quiere conservar |

### 1.5 Oportunidades

- Convertir la app en un **sistema de estudio completo**: leer, escuchar, recuperar, evaluar y repasar.
- Aprovechar el contenido existente para generar resúmenes y guiones con revisión humana.
- Usar audio segmentado y cacheado en lugar de un HTML gigante.
- Añadir repetición espaciada sin cambiar la estética.
- Convertir la app en PWA instalable y offline.
- Tener un historial legal por artículo: fuente, fecha, reforma y diff.

---

## 2. Contrato de diseño: qué no se toca

**Regla de oro:** si una mejora exige un cambio visual, se pospone o se aprueba explícitamente. Nada de rediseñar.

| Elemento | Regla |
|---|---|
| Paleta | Mantener tokens `--bg`, `--side`, `--ink`, `--blue`, `--tint`, `--wash`, `--bad`, `--good`; no añadir colores |
| Tipografía | Mantener fuente del sistema, tamaños, pesos y tracking |
| Layout | Mantener sidebar de 224 px, contenido de 1060 px, toolbar sticky y player inferior |
| Navegación | Mantener los 8 ítems actuales; no añadir pestañas nuevas |
| Componentes | Reutilizar `.section`, `.item`, `.row`, `.seg`, `.note`, `.detail-grid`, `.chips`, `details`, `.bar` |
| Modo oscuro | Mantener los mismos tokens y contrastes |
| Móvil | Mantener la barra horizontal y los breakpoints de 800/700 px |
| Movimiento | Mantener `prefers-reduced-motion` |
| Impresión | Mantener el CSS de impresión |
| Excepciones | Solo atributos ARIA, textos, datos y contenido dentro de patrones existentes |

**Cómo se hace cumplir:**

1. Capturas base en 1280×900, 390×844, 768×1024, modo claro y oscuro, en: Hoy, Código, Artículo, Escuchar, Estudio de voz, Examen oral, Examen visual, Resultados.
2. Prueba de regresión visual con umbral máximo de 0.1 % en pantallas existentes.
3. Revisión manual de cualquier cambio que introduzca un patrón nuevo.
4. Prohibido cambiar tokens, tamaños, radios, sombras, iconos o estructura del shell sin aprobación.

---

## 3. Sistemas de cambio y versionado

La app necesita cuatro versiones independientes y coordinadas.

| Capa | Versión | Mecanismo | Dónde se ve |
|---|---|---|---|
| App | SemVer `1.1.0` | `package.json`, tags, `CHANGELOG.md` | Nota discreta en Resultados |
| Contenido legal | `content-2026.12.01` | fuente, `checkedAt`, hash, changelog por artículo | `detail-grid` “Actualizado” |
| Datos | `schemaVersion: 2` | migraciones, backup, export v2 | Metadatos del JSON exportado |
| Audio | `audio-v1` | manifiesto, hash, duración, voces, VTT | Estado en Estudio de voz |
| Features | flags | `flags.json`, URL/localStorage | Sin cambios visuales |

### 3.1 Cambios de la app

- `CHANGELOG.md` con formato Keep a Changelog.
- Tags `v1.1.0`, `v1.1.1`, `v1.2.0`.
- Canales `dev`, `beta`, `stable`.
- Aviso de actualización usando el `flash` existente, sin banner nuevo.
- Rollback: conservar la build anterior y el manifiesto de audio anterior.
- Feature flags para activar contenido/audio nuevos sin bloquear el resto.
- “Novedades” como bloque `details` dentro de Resultados, no como pantalla nueva.

### 3.2 Cambios de contenido legal

Cada artículo debe llevar:

```json
{
  "source": {
    "official": "Gaceta Oficial / Código Penal",
    "url": "https://...",
    "checkedAt": "2026-12-01",
    "version": "CP-2026-12",
    "hash": "sha256:..."
  },
  "changelog": [
    {
      "date": "2026-12-01",
      "change": "Se corrigió el marco penal y se agregó la fuente oficial.",
      "source": "Gaceta Oficial ..."
    }
  ]
}
```

Reglas:

- No marcar `verified: true` sin fuente oficial, fecha y revisión.
- `leyteca` puede ser fuente secundaria, nunca la única.
- Si hay reforma, guardar ley, fecha, gaceta y diff.
- Si no se pudo verificar, mostrar advertencia; no ocultar.
- Revisión legal mensual y revisión extraordinaria ante reforma.

### 3.3 Cambios de datos

Nuevo esquema `S` v2:

```js
{
  schemaVersion: 2,
  appVersion: "1.1.0",
  contentVersion: "2026.12.01",
  updatedAt: "2026-12-01T...",
  prefs: { ... },
  tasks: { ... },
  listened: { ... },
  scores: [ ... ],
  notes: {
    "251": {
      text: "...",
      updatedAt: "...",
      history: [ { text: "...", at: "..." } ]
    }
  },
  srs: {
    "251": { due: "...", stability: 0, difficulty: 0, reps: 0, lapses: 0, state: "new" }
  },
  mastery: { "251": { score: 0, lastSeen: "..." } },
  flags: { ... },
  migrations: [ { from: 1, to: 2, at: "..." } ]
}
```

- `localStorage` solo para preferencias pequeñas.
- `IndexedDB` para estado, apuntes, puntajes, audio y caché de contenido.
- Migraciones `v1 → v2` con backup previo y prueba de rollback.
- Autosave con debounce de 300 ms y guardado en `visibilitychange`.
- Historial de apuntes con deshacer/rehacer (`Ctrl/Cmd+Z`, `Ctrl/Cmd+Y`), sin UI nueva.
- Exportación v2 con `schemaVersion`, `appVersion`, `contentVersion`, `exportedAt` y checksum.
- Importación valida, migra y avisa si el archivo es más nuevo que la app.
- Copias automáticas diarias en IndexedDB (últimas 7) y recordatorio de exportación.
- Aviso si el almacenamiento supera el 80 % de la cuota.

### 3.4 Cambios de audio

- `audio-manifest.json` con id, título, duración, capítulos, transcripción, voces, hash, tamaño y URL.
- Generación incremental: si cambia un segmento, solo se regenera ese segmento.
- Nombres versionados: `audio/g0-v1.mp3`; el manifiesto apunta a la versión activa.
- VTT + transcripción JSON + capítulos.
- Validación con `ffprobe`: duración, bitrate, loudness, clipping.
- QA de pronunciación y revisión legal del guion antes de publicar.
- Nunca volver a embeber horas de audio en base64.

### 3.5 Git y CI

- `main` estable, protegida, solo releases.
- `develop` integración, protegida.
- Ramas cortas `feat/*`, `fix/*`, `content/*`, `perf/*`, `test/*`, `docs/*`, `chore/*`.
- Conventional Commits: `feat(audio): ...`, `content(251-281): ...`, `fix(tts): ...`.
- PR con checklist de diseño, tests, contenido, audio, accesibilidad y rendimiento.
- CI: lint, typecheck, unit, e2e, esquema de contenido, manifiesto de audio, presupuesto de peso y regresión visual.
- Merge squash para features; merge commit para releases.
- Tags de release y notas generadas.

---

## 4. Arquitectura objetivo (sin tocar el diseño)

No se reescribe en React ni se cambia la UI. Se separa el código para poder mantenerlo y se conserva la salida de un solo archivo.

```text
PenalStudio/
  app/
    index.html                 # shell y diseño actual
    src/
      main.js
      ui/                      # render de páginas existentes
      core/                    # storage, migraciones, flags, eventos
      data/
        articles/*.json
        media/manifest.json
        i18n/es-BO.json
      styles/
        tokens.css             # copia exacta de los tokens actuales
        app.css                # mismos estilos, sin rediseño
    content/
      dossiers/*.md
      scripts/*.md
      lexicon.json
    audio/
      episodes/*.mp3
      transcripts/*.vtt
    tests/
    tools/
      build.mjs
      validate-content.mjs
      generate-audio.mjs
      lint-accents.mjs
  dist/
    Penal_Studio_Pro.html      # build lite, sin audio embebido
    audio/                     # audio externo + VTT
    content/                   # JSON versionado
    offline-pack.zip           # HTML + audio + contenido
```

Decisiones:

- **Build doble:** un HTML lite para abrir/compartir y una carpeta/PWA para audio y offline.
- **Audio fuera del HTML:** se carga bajo demanda y se cachea.
- **Contenido en JSON versionado:** más fácil de validar, traducir y auditar.
- **Sin framework:** se mantiene el render actual; se modulariza sin cambiar el DOM final.
- **TypeScript opcional:** empezar con JSDoc + `tsc --checkJs`; no reescribir todo.
- **Tests desde el inicio:** Vitest + Playwright + validación de esquema.
- **Server solo para generación/sync opcional:** claves fuera del HTML; el estudio offline sigue funcionando.

---

## 5. Contenido y resúmenes: ampliar con criterio

### 5.1 Tres niveles de resumen

| Nivel | Palabras | Lectura | Uso |
|---|---:|---:|---|
| Exprés | 80–120 | ~1 min | Todos los artículos; repaso rápido |
| Estudio | 350–500 | 3–4 min | 81 artículos con análisis; defensa oral |
| Dossier | 700–1,000 | 5–7 min | 27 artículos de alto rendimiento |
| Guion de podcast | 1,800–2,200 | 12–15 min | Episodios de grupo |

Cada nivel debe aportar algo distinto; no es repetir el mismo texto más largo.

**Exprés:** artículo, conducta, bien jurídico, pena y una diferencia clave.

**Estudio:** bien jurídico, tipo objetivo, tipo subjetivo, sujetos, consumación, tentativa, pena, agravantes, diferencia con figuras vecinas, error frecuente y pregunta de examen.

**Dossier:** todo lo anterior + doctrina, jurisprudencia citada, casos, concordancias, mnemotecnia, trampas, repreguntas y reformas.

### 5.2 Cobertura por olas

| Ola | Alcance | Artículos | Entregable |
|---|---|---:|---|
| A | Fuente, fecha, pena y definición | 127 | Ficha legal mínima verificada |
| B | Resumen exprés | 127 | Todos los artículos |
| C | Resumen de estudio | 81 | Los que tienen `extra` |
| D | Dossier completo | 27 | Núcleo de alto rendimiento |
| E | Resumen de estudio | 46 | Los que no tienen `extra` |
| F | Dossier completo | 56 | Resto con `extra`, si el tiempo lo permite |

Núcleo de alto rendimiento sugerido (27): 251, 252, 252 Bis, 253, 254, 258, 260, 271, 281, 282, 283, 284, 286, 291, 293, 294, 298, 299, 308, 312, 318 Bis, 326, 331, 332, 335, 343, 344.

### 5.3 Verificación legal

1. Capturar el texto oficial con URL, fecha y hash.
2. Comparar `concept`, `extra` y `penalty` con la fuente.
3. Marcar discrepancias y resolverlas con revisión legal.
4. Actualizar JSON, changelog y `verified`.
5. Segunda pasada de revisión.
6. Congelar el contenido para el examen; cualquier cambio posterior sube versión.

**Nunca:** inventar jurisprudencia, citar sentencias sin fuente, marcar como verificado lo que no se contrastó o presentar el material como asesoría legal.

### 5.4 Guía de estilo y acentos ortográficos

- Español neutro latinoamericano, con términos bolivianos cuando correspondan.
- Frases cortas; voz activa; definir el jargon la primera vez.
- Tildes correctas: `¿Qué...?`, `más`, `aún`, `sí`, `dé`, `él`, `tú`, `artículo`, `Código Penal`.
- Latin jurídico: `Bis`, `Ter`, `Quater`, `Quinquies`, `Sexies`, `Septies`, `Octies`, `Nonies`, con mayúscula inicial.
- Abreviaturas: `art.`, `arts.`, `N.º`, `1.º`, `1.ª`, `C.P.`, `CP`, `CPP`, `SCP`, `UAGRM`.
- Rangos con guion largo: `251–281 Nonies`, `10–20 años`.
- `solo`, `este`, `ese` sin tilde según RAE; `porqué/porque/por qué` y `sino/si no` según contexto.
- Linter de contenido en build; no confiar solo en revisión visual.
- Búsqueda insensible a tildes y mayúsculas, con tests.

### 5.5 Esquema de contenido

```json
{
  "id": "251",
  "title": "Homicidio",
  "group": 0,
  "source": { "official": "...", "url": "...", "checkedAt": "...", "version": "...", "hash": "..." },
  "summary": { "express": "...", "study": "...", "deep": "..." },
  "analysis": {
    "legalGood": "...",
    "objective": ["..."],
    "subjective": ["..."],
    "subjects": { "active": "...", "passive": "..." },
    "consummation": "...",
    "attempt": "...",
    "penalty": "...",
    "aggravants": ["..."],
    "related": ["252", "253", "260"]
  },
  "exam": {
    "questions": [ { "q": "...", "answer": "...", "rubric": ["..."] } ],
    "traps": ["..."],
    "mnemonic": "..."
  },
  "audio": { "scriptId": "g0-251", "duration": 780, "chapters": [] },
  "changelog": []
}
```

Validación obligatoria:

- IDs únicos y válidos.
- Fuente y fecha presentes.
- Pena con formato reconocible.
- Resúmenes dentro de rango de palabras.
- Sin tildes faltantes ni abreviaturas inconsistentes.
- Sin referencias a artículos inexistentes.
- Lecturabilidad y longitud de frase.
- Enlaces comprobados.

---

## 6. Podcasts y audio: de 1.5 minutos a una serie

### 6.1 Meta de duración

| Formato | Hoy | Objetivo | Factor |
|---|---:|---:|---:|
| Podcast de grupo | 1:28–1:48 | 10–15 min | 7–9× |
| Exposición | 0:54–1:00 | 6–8 min | 7–8× |
| A fondo | — | 20–25 min | nuevo |
| Repaso exprés | — | 3–5 min | nuevo |
| Método | 1:34 | 6–8 min | 4–5× |
| Casos y trampas | — | 8–10 min | nuevo |

Meta total: **26 episodios, ~4 h 40 min** (hoy 11 episodios, 14:21).

### 6.2 Serie propuesta

| Serie | Cant. | Duración | Palabras aprox. | Estado |
|---|---:|---:|---:|---|
| Método | 3 | 6–8 min | 900–1,200 | 1 existente + 2 nuevos |
| Grupos | 5 | 12–15 min | 1,800–2,200 | expandir los 5 |
| A fondo | 5 | 20–25 min | 3,000–3,700 | nuevos |
| Repaso exprés | 5 | 3–5 min | 450–700 | nuevos |
| Exposiciones | 5 | 6–8 min | 900–1,200 | expandir las 5 |
| Casos y trampas | 3 | 8–10 min | 1,200–1,500 | nuevos |

Fases:

- **Fase 1:** 3 método + 5 grupos + 5 exposiciones = 13 episodios (~2 h).
- **Fase 2:** +5 a fondo +5 repaso exprés = 23 episodios (~4 h 15 min).
- **Fase 3:** +3 casos y trampas = 26 episodios (~4 h 40 min).

### 6.3 Estructura de un episodio de 12–15 min

| Tramo | Tiempo | Contenido |
|---|---:|---|
| Cold open | 0:00–0:30 | Pregunta o caso que engancha |
| Objetivos | 0:30–1:15 | Qué debe saber el estudiante al final |
| Contexto | 1:15–2:30 | Bien jurídico y ubicación sistemática |
| Desarrollo | 2:30–8:30 | Artículos, elementos, diferencias |
| Caso | 8:30–10:30 | Caso hipotético y aplicación |
| Errores | 10:30–11:45 | Trampas, confusiones, repreguntas |
| Recuperación | 11:45–13:15 | Preguntas con pausas de 3–5 s |
| Resumen | 13:15–14:30 | Cierre en 60–90 s |

El podcast no debe leer la ficha: debe **explicar, contrastar y preguntar**.

### 6.4 Pipeline de producción

1. Guion en Markdown/JSON con estructura y marcas de pausa.
2. Revisión legal del guion.
3. Léxico de pronunciación y SSML.
4. Generación con proveedor (Edge/Azure/Gemini/Qwen) o voz del dispositivo.
5. Postproceso con `ffmpeg`: silencios, loudness `-16 LUFS`, `-1.5 dBTP`, mono 48–64 kbps.
6. VTT + transcripción + capítulos.
7. QA: duración, pronunciación, clipping, contenido, tono.
8. Publicación en manifiesto con hash y versión.
9. Caché incremental: solo regenerar segmentos cambiados.

### 6.5 Almacenamiento y entrega

- Audio externo en `audio/`, nunca base64 en el HTML.
- MP3 mono 48–64 kbps para compatibilidad; Opus opcional para PWA.
- `preload="none"`; carga al pulsar play.
- Caché en IndexedDB/Cache API; botón “Descargar pack” en Estudio de voz usando `.secondary`.
- Transcripción y capítulos visibles con el estilo actual de `.transcript`.
- `Media Session` para pantalla bloqueada, auriculares y controles del sistema.
- Si no hay audio descargado, TTS del dispositivo como respaldo.

### 6.6 Costos y control

- Edge TTS: borrador barato/rápido, servicio no oficial; no usar como única dependencia.
- Azure: calidad y voces bolivianas; requiere recurso y clave; server-side.
- Gemini/Qwen: opcionales, para expresividad; requieren cuenta/créditos.
- Cache por hash; no regenerar lo que no cambió.
- Presupuesto por episodio y por mes; medir caracteres y latencia.
- Audios finales revisados; no publicar borradores automáticos.

---

## 7. Acentos y pronunciación

“Acentos” aquí significa dos cosas: **acento de la voz** y **acentuación ortográfica**. El plan cubre ambas.

### 7.1 Matriz de acentos de voz

| Acento | Código | Uso | Prioridad |
|---|---|---|---|
| Bolivia | `es-BO` | Predeterminado | Alta |
| Latinoamérica neutro | `es-419` | Respaldo | Alta |
| México | `es-MX` | Comparación | Media |
| Argentina | `es-AR` | Comparación | Media |
| Colombia | `es-CO` | Comparación | Media |
| Perú | `es-PE` | Comparación | Media |
| España | `es-ES` | Comparación | Baja |
| Estados Unidos | `es-US` | Respaldo del sistema | Baja |

Reglas:

- Preferir voz exacta del acento; si no existe, `es-419`; si tampoco, cualquier `es` con aviso honesto.
- Dos voces distintas para docente y estudiante; si solo hay una, variar tono/velocidad y avisarlo.
- Guardar voz por personaje y permitir anulación por episodio.
- Probar la voz con frases jurídicas antes de aceptar.
- No prometer un acento que el proveedor no ofrece; decir “aproximado”.
- Escuchar manualmente una muestra de cada acento; no confiar solo en el nombre de la voz.

### 7.2 Léxico de pronunciación

Ejemplos:

```json
{
  "252 Bis": "doscientos cincuenta y dos bis",
  "281 Quinquies": "doscientos ochenta y uno quinquies",
  "art.": "artículo",
  "arts.": "artículos",
  "C.P.": "Código Penal",
  "SCP": "Sentencia Constitucional Plurinacional",
  "10–20 años": "de diez a veinte años",
  "30 años sin indulto": "treinta años sin indulto",
  "1.º": "primero",
  "1.ª": "primera",
  "N.º": "número"
}
```

Orden de normalización:

1. Proteger abreviaturas y ordinales.
2. Expandir números de artículo, incluidos `Bis`, `Ter`, `Quater`, `Quinquies`, `Sexies`, `Septies`, `Octies`, `Nonies`.
3. Expandir rangos y penas.
4. Expandir latinismos y siglas.
5. Normalizar puntuación y pausas.
6. Aplicar SSML (solo en proveedores que lo soportan).

El `speechText` actual hace algunas de estas cosas, pero no cubre ordinales, fechas, monedas ni todos los contextos. Se reescribe con tests.

### 7.3 Acentos ortográficos

- Linter en build con reglas RAE y diccionario jurídico.
- Detección de interrogativos sin tilde, `mas/más`, `aun/aún`, `si/sí`, `el/él`, `tu/tú`, `de/dé`, `se/sé`.
- Normalización Unicode NFC y espacios.
- Revisión de `Bis/Ter/...`, `N.º`, `1.º`, `1.ª`, `arts.`.
- Tests de búsqueda sin tildes.
- Revisión humana de los 127 artículos y de los guiones.

### 7.4 Frases de prueba

- “Artículo doscientos cincuenta y dos bis: asesinato.”
- “Artículo doscientos ochenta y uno quinquies.”
- “La pena es de diez a veinte años.”
- “Código Penal, Constitución Política del Estado, Sentencia Constitucional Plurinacional.”
- “Bien jurídico: vida, integridad y dignidad.”
- “Quater, quinquies, sexies, septies, octies, nonies.”
- “Uno punto cero, N.º, artículos doscientos cincuenta y uno a doscientos cincuenta y tres.”
- “El dolo exige conocimiento y voluntad.”
- “No confundas calumnia con injuria.”

---

## 8. Aprendizaje y evaluación

### 8.1 Repetición espaciada

- FSRS (o SM-2 simplificado si el tiempo aprieta) por artículo.
- Cola “para hoy” integrada en Cronograma, usando `.item` existentes.
- Maestría por artículo: lectura, oral, visual, repaso.
- Banco de errores con recurrencia y “repetir”.
- Intercalado de temas y preguntas de contraste.
- Recuperación activa antes de mostrar la pauta.
- Confianza declarada antes de corregir, para calibrar.
- Sin nuevos ítems de navegación: todo dentro de Hoy, Cronograma, Artículo y Resultados.

### 8.2 Evaluación oral v2

Problema actual: cobertura de palabras clave; se puede aprobar sin entender y se castiga la paráfrasis.

Plan:

- Rúbrica por artículo con conceptos obligatorios, opcionales, sinónimos, antónimos y restricciones numéricas.
- Detección de negación y contradicción (“no hubo dolo” no debe contar como “dolo”).
- Validación de número de artículo, incluidos `Bis/Ter`.
- Tolerancia a errores de dictado (distancia de edición).
- Puntaje explicable: aciertos, faltantes, por qué.
- Calibración contra 100 respuestas corregidas por humano; error objetivo ≤ 10 puntos.
- Opción de grabación local de la respuesta oral, con reproducción y autoevaluación; consentimiento y borrado.
- Repreguntas por artículo, no genéricas.
- Evaluación semántica opcional con LLM en servidor, con fuente y explicación; nunca obligatoria ni oculta.
- Guardar `rubricVersion`, `model`, `confidence`, `duration`, `words`.

### 8.3 Examen visual

- Ampliar de 12 a 50+ ejercicios.
- Tipos: ordenar, relacionar, elección, caso, diagrama.
- Cubrir los 5 grupos y los 27 artículos núcleo.
- Dificultad progresiva y variantes.
- Explicación después de cada respuesta.
- Sin cambios de diseño: se reutilizan `.diagram`, `.node`, `.choice`, `.item`.

### 8.4 Modo examen

- Activable 48 h antes: oculta respuestas, aleatoriza, temporiza.
- Simulacro de tribunal con 5–10 artículos.
- Preguntas de seguimiento y “repregunta”.
- Congela contenido y audio durante el modo.
- Al terminar: informe de brechas y plan de repaso.

---

## 9. Rendimiento, PWA, accesibilidad y seguridad

### 9.1 Rendimiento

| Métrica | Hoy | Objetivo |
|---|---:|---:|
| HTML inicial | 5.90 MB | < 1.5 MB |
| JS | ~64 KB sin minificar | < 150 KB gzip |
| CSS | 11.8 KB | < 15 KB |
| Audio inicial | 5.75 MB embebido | 0; bajo demanda |
| Tiempo de arranque | por medir | < 1.5 s en Android medio |
| Memoria | por medir | < 100 MB |
| Errores de consola | por medir | 0 |

Acciones:

- Sacar audio del HTML.
- Cargar contenido y audio bajo demanda.
- Revocar object URLs.
- Evitar renders completos innecesarios.
- Cachear voces y contenido.
- Medir con Lighthouse y perfilado de memoria.

### 9.2 PWA y offline

- `manifest.webmanifest` con nombre, iconos, colores actuales y `display: standalone`.
- Service worker con precache del shell y runtime cache de audio.
- Actualización con aviso y botón “Actualizar” usando `flash`.
- Botón “Descargar pack” en Estudio de voz.
- `Media Session` para audio en segundo plano.
- `file://` sigue funcionando en la build lite; la PWA requiere HTTP(S).
- Probar iOS “Añadir a pantalla de inicio”, Android y escritorio.

### 9.3 Accesibilidad

- WCAG 2.2 AA.
- `aria-current="page"` en navegación.
- `aria-pressed` en toggles.
- `role="progressbar"` con `aria-valuenow` en barras.
- Anuncios de tiempo cada 30 s, no cada segundo.
- Foco al `h1` al cambiar de página; título del documento actualizado.
- Transcripciones y subtítulos para todo audio.
- Teclado completo; foco visible; objetivos táctiles de 44 px.
- Contraste en claro/oscuro; zoom 200 %; `prefers-reduced-motion`.
- Sin cambios visuales: solo atributos, textos y comportamiento.

### 9.4 Seguridad y privacidad

- Ninguna clave API en el HTML; servidor con `.env` y `.gitignore`.
- CSP gradual; evitar `innerHTML` con datos de usuario; sanitizar importaciones.
- Validar archivos de audio (MIME, tamaño, duración).
- Dictado: avisar que el navegador/proveedor puede procesar el audio; ofrecer siempre escribir.
- Datos locales por defecto; sync opcional, cifrado y con consentimiento.
- Sin analytics de terceros; métricas locales y opt-in.
- Dependencias mínimas, lockfile y auditoría.
- Copias y exportación para evitar pérdida de datos.

---

## 10. Ramas de desarrollo

Modelo: **Git Flow simplificado** con ramas cortas y feature flags. No ramas eternas.

| Rama | Base | Objetivo | Entregable | Depende de |
|---|---|---|---|---|
| `main` | — | Estable | Releases tageadas | — |
| `develop` | `main` | Integración | Build de integración | `main` |
| `chore/repo-baseline` | `main` | Importar HTML, README, capturas base, smoke test | Repo base | — |
| `refactor/build-split` | baseline | Separar fuente, build single-file y lite | Build reproducible | baseline |
| `test/design-freeze` | build-split | Playwright + capturas + umbral visual | CI visual | build-split |
| `feat/storage-v2` | build-split | Esquema v2, IndexedDB, migraciones, export v2 | Datos robustos | build-split |
| `feat/content-schema-v2` | storage-v2 | Esquema, validador, adaptadores | Contenido v2 | storage-v2 |
| `content/legal-audit-127` | content-schema | Fuente, fecha, pena, reformas | 127 fichas verificadas | content-schema |
| `feat/tts-accents` | storage-v2 | Registro de voces, matriz, léxico, preview | Acentos v2 | storage-v2 |
| `content/dossiers-wave-1` | legal-audit | Exprés 127 + estudio 81 + dossier 27 | Contenido núcleo | legal-audit |
| `feat/audio-pipeline` | content-schema + tts | Manifiesto, generación, ffmpeg, VTT, caché | Pipeline de audio | content-schema, tts |
| `feat/podcast-longform` | audio-pipeline + dossiers | Guiones y episodios 10–15 min | Audio v1 | audio-pipeline, dossiers |
| `feat/assessment-v2` | content-schema | Rúbrica, negación, números, calibración | Evaluación v2 | content-schema |
| `feat/spaced-repetition` | assessment-v2 | FSRS, cola, maestría, errores | Repaso v2 | assessment-v2 |
| `perf/boot-audio` | develop | Sacar base64, lazy load, memoria | Arranque rápido | build-split |
| `feat/pwa-offline` | perf | Manifest, SW, update, cache | PWA | perf |
| `feat/accessibility` | develop | WCAG 2.2 AA | A11y | develop |
| `feat/backup-sync` | storage-v2 | Backup, export v2, sync opcional | Datos portables | storage-v2 |
| `release/v1.1.0` | develop | RC, changelog, rollback | Release | todas |

### 10.1 Orden de integración

1. `chore/repo-baseline`
2. `refactor/build-split`
3. `test/design-freeze`
4. `feat/storage-v2`
5. `feat/content-schema-v2`
6. `content/legal-audit-127` y `feat/tts-accents` en paralelo
7. `content/dossiers-wave-1`
8. `feat/audio-pipeline`
9. `feat/podcast-longform` y `feat/assessment-v2` en paralelo
10. `feat/spaced-repetition`
11. `perf/boot-audio`
12. `feat/pwa-offline`, `feat/accessibility` y `feat/backup-sync` en paralelo
13. `release/v1.1.0`

### 10.2 Reglas de rama

- Vida máxima: 5–7 días para código; contenido puede durar más, aislado.
- Rebase diario sobre `develop`.
- Un objetivo por rama; nada de “aprovecho y cambio esto otro”.
- Feature flag si la función no está completa.
- PR obligatorio, aunque sea solo para uno mismo.
- No merge a `main` sin pasar diseño, tests, contenido y audio.
- Tags: `v1.1.0`, `content-2026.12.01`, `audio-v1`.

### 10.3 Worktrees para paralelizar

```bash
git worktree add ../DerechoPenal-content content/legal-audit-127
git worktree add ../DerechoPenal-audio feat/audio-pipeline
git worktree add ../DerechoPenal-design test/design-freeze
```

Cada worktree tiene su rama y su carpeta; se evita mezclar contenido, audio y diseño en la misma working directory.

---

## 11. Roadmap

| Fase | Duración | Foco | Entregable | Criterio de salida |
|---|---:|---|---|---|
| 0. Blindaje pre-examen | 2–4 h | Backup, export, smoke test | Copia y progreso seguros | App abre y audio funciona en el dispositivo |
| 1. Fundaciones | 5–7 días | Git, build, storage v2, diseño congelado | Repo + build + tests | Misma UI, datos migrados, CI verde |
| 2. Verdad legal y resúmenes | 10–15 días | Auditoría 127 + exprés 127 + estudio 81 + 27 dossier | Contenido v2 | 127 fuentes, 0 penas sin verificar |
| 3. Audio y acentos | 10–15 días | Pipeline + 13 episodios expandidos + matriz de acentos | Audio v1 | 13 episodios con VTT y QA |
| 4. Aprendizaje y evaluación | 7–10 días | FSRS, evaluación v2, visual 50 | Learning v2 | Calibración ≤ 10 puntos |
| 5. Entrega | 5–7 días | Perf, PWA, a11y, QA, release | v1.1.0 | Presupuestos y checklist completos |
| 6. Continuo | mensual | Reformas, audio nuevo, métricas | v1.2+ | Revisión legal al día |

**Duración total:** 6–8 semanas a tiempo completo; 10–12 semanas a tiempo parcial.  
**Ruta crítica:** auditoría legal → resúmenes → guiones → audio → release.  
**Paralelizable:** acentos, evaluación, PWA, accesibilidad y backup.

> Si el examen es mañana, la Fase 0 es lo único que se ejecuta hoy. El resto empieza después.

---

## 12. Backlog priorizado

| ID | Mejora | Prioridad | Esfuerzo | Impacto |
|---|---|---|---|---|
| B01 | Repo, baseline, capturas y smoke test | P0 | S | Alto |
| B02 | Build modular + HTML lite + carpeta audio | P0 | M | Alto |
| B03 | Sacar audio base64 y cargar bajo demanda | P0 | M | Alto |
| B04 | Storage v2 + IndexedDB + migraciones | P0 | L | Alto |
| B05 | Auditoría legal 127 con fuente/fecha | P0 | L | Muy alto |
| B06 | Resumen exprés 127 | P0 | M | Alto |
| B07 | Resumen de estudio 81 | P0 | L | Muy alto |
| B08 | Registro de voces + léxico + acentos | P0 | M | Alto |
| B09 | Expandir 6 podcasts a 10–15 min | P0 | L | Muy alto |
| B10 | Transcripciones, capítulos y VTT | P0 | M | Alto |
| B11 | Export/import v2 + backups | P0 | S | Alto |
| B12 | PWA + service worker + update | P0 | M | Alto |
| B13 | Tests e2e + regresión visual | P0 | M | Alto |
| B14 | 27 dossiers completos | P1 | L | Muy alto |
| B15 | 5 a fondo + 5 repaso exprés | P1 | L | Alto |
| B16 | Evaluación v2 calibrada | P1 | L | Muy alto |
| B17 | FSRS + cola de repaso | P1 | M | Alto |
| B18 | Banco visual 50+ | P1 | M | Medio |
| B19 | Auditoría y fixes de accesibilidad | P1 | M | Alto |
| B20 | Presupuestos de rendimiento y memoria | P1 | M | Alto |
| B21 | Changelog e historial de contenido | P1 | S | Medio |
| B22 | Pack de audio descargable + caché | P1 | M | Alto |
| B23 | Media Session y audio en segundo plano | P1 | S | Medio |
| B24 | Banco de errores y maestría | P1 | M | Alto |
| B25 | Sync opcional cifrado | P2 | L | Medio |
| B26 | Feedback semántico opcional con IA | P2 | L | Medio |
| B27 | Más acentos regionales | P2 | M | Bajo |
| B28 | Métricas locales opt-in | P2 | S | Bajo |
| B29 | Hojas de estudio imprimibles | P2 | S | Bajo |
| B30 | Vigilancia legal automatizada | P2 | M | Alto |

**No hacer ahora:** reescribir en React, cambiar el diseño, embeber más audio, añadir login obligatorio, depender de una API para estudiar, publicar contenido sin revisión.

---

## 13. Trade-offs: “tómalos contra otros aspectos”

| Decisión | A favor | En contra | Default |
|---|---|---|---|
| Podcast 10–15 min vs 20–25 | Más profundidad | Menos finalización, más costo | 10–15 por defecto; 20–25 opcional |
| Dossiers para todos vs núcleo | Cobertura total | Mucho tiempo y riesgo de relleno | Exprés para 127; dossier para 27 |
| Generación con IA vs manual | Velocidad | Alucinación y estilo inconsistente | Borrador IA + revisión legal humana |
| Audio embebido vs externo | Un solo archivo | Peso y memoria | Lite HTML + audio externo/PWA |
| TTS cloud vs dispositivo | Mejor voz/acento | Privacidad, conexión, costo | Híbrido con caché y fallback |
| Sync cloud vs local | Comodidad multi-dispositivo | Privacidad y complejidad | Local-first; sync opcional |
| Más funciones vs diseño congelado | Utilidad | Riesgo de romper la identidad | Reutilizar patrones; excepción aprobada |
| Más acentos vs QA | Inclusión | Matriz de pruebas grande | Bolivia + neutro primero |
| Evaluación IA vs rúbrica | Comprensión semántica | Costo, opacidad, latencia | Rúbrica local; IA opcional |
| Un solo HTML vs PWA | Portabilidad | Sin instalación/offline real | Ambos: lite + PWA |

La regla es: **no sacrificar precisión legal ni diseño por velocidad**. Si hay que elegir, primero verdad, luego claridad, luego cantidad.

---

## 14. KPIs y criterios de aceptación

### Contenido

- 127/127 con fuente oficial, fecha y pena verificada.
- 127/127 con resumen exprés.
- 81/81 con resumen de estudio.
- 27/27 con dossier completo.
- 0 penas sin verificar en el pool de examen.
- 0 enlaces roto.
- Linter de acentos sin errores.

### Audio

- 13 episodios en Fase 1; 26 en Fase 3.
- 100 % con transcripción, capítulos y VTT.
- Pronunciación correcta en el 95 % de la muestra auditada.
- Loudness `-16 LUFS` ±1; sin clipping.
- Reproducción exitosa > 98 % en Chrome/Edge/Android/iOS.
- Finalización > 60 % en micro; > 40 % en estándar.

### Ingeniería

- HTML inicial < 1.5 MB.
- Arranque < 1.5 s en Android medio.
- 0 errores de consola.
- Export/import v2 round-trip 100 %.
- Migraciones v1→v2 probadas.
- Regresión visual < 0.1 % en pantallas existentes.
- Lighthouse accesibilidad ≥ 95.
- PWA instalable y offline.
- 0 claves en el HTML.

### Aprendizaje

- Calibración de evaluación ≤ 10 puntos vs humano.
- +10 puntos en promedio oral tras 4 semanas.
- −20 % de recurrencia de errores.
- > 80 % de artículos practicados al menos una vez.
- Retención a 7 días +15 % (medida con quiz).

---

## 15. Riesgos y mitigación

| Riesgo | Prob. | Impacto | Mitigación |
|---|---|---|---|
| Contenido legal desactualizado | Media | Muy alto | Fuente oficial, fecha, revisión, advertencia |
| Alucinación de IA | Alta | Muy alto | Borrador + revisión humana + citas |
| Pérdida de datos | Media | Alto | IndexedDB, backups, export v2 |
| Regresión de diseño | Media | Alto | Capturas, umbral, revisión |
| Proveedor TTS cambia/cierra | Media | Medio | Abstracción, varios proveedores, caché |
| Audio demasiado pesado | Alta | Medio | Externo, compresión, streaming, tiers |
| Falta de tiempo antes del examen | Alta | Alto | Fase 0 congelada; plan post-examen |
| Dictado inconsistente | Media | Medio | Fallback escrito, detección, avisos |
| Scope creep | Alta | Alto | Olas, flags, “no hacer” |
| localStorage lleno | Media | Medio | IndexedDB, cuota, avisos |

---

## 16. Acciones inmediatas

### Hoy (antes del examen)

- [ ] Copiar el HTML original a un lugar seguro con fecha.
- [ ] Exportar el progreso desde Resultados.
- [ ] Probar en el dispositivo del examen: abrir, buscar, leer ficha, reproducir audio, TTS, dictado y guardar apunte.
- [ ] Verificar los 10 artículos que se repasarán mañana.
- [ ] No refactorizar, no actualizar dependencias, no cambiar diseño.
- [ ] Anotar cualquier fallo para el post-examen.

### Después del examen

- [ ] Aprobar este plan y los tres defaults: 10–15 min, Bolivia + neutro, local-first.
- [ ] Crear repo y baseline.
- [ ] Abrir `chore/repo-baseline`, `refactor/build-split` y `test/design-freeze`.
- [ ] Iniciar auditoría legal en paralelo con acentos.
- [ ] Medir peso, arranque y memoria antes de optimizar.
- [ ] Definir presupuesto de audio y proveedor.
- [ ] Revisar los 27 artículos núcleo con un abogado.
- [ ] Publicar v1.1.0 con changelog y rollback.

---

## Anexo A. Plantilla de guion de podcast

```text
[COLD OPEN 0:00–0:30]
Profesor: <pregunta o caso>
Estudiante: <reacción breve>

[OBJETIVOS 0:30–1:15]
Profesor: Al terminar este episodio vas a poder...
Estudiante: <pregunta de orientación>

[CONTEXTO 1:15–2:30]
Profesor: <bien jurídico, ubicación, por qué importa>

[DESARROLLO 2:30–8:30]
Profesor: <artículo, elementos, diferencias>
Estudiante: <repregunta>
Profesor: <aclaración>

[CASO 8:30–10:30]
Profesor: <caso hipotético>
Estudiante: <intento>
Profesor: <corrección>

[ERRORES 10:30–11:45]
Profesor: <trampa típica>
Estudiante: <duda>
Profesor: <regla>

[RECUPERACIÓN 11:45–13:15]
Profesor: <pregunta>
<break 4s>
Profesor: <respuesta>

[RESUMEN 13:15–14:30]
Profesor: <síntesis de 60–90 s>
Estudiante: <cierre>
```

---

## Anexo B. Checklist de PR

- [ ] La UI existente no cambió (capturas y umbral).
- [ ] No se añadieron colores, fuentes, navegación ni patrones nuevos.
- [ ] Tests unitarios/e2e pasan.
- [ ] Esquema de contenido válido.
- [ ] Fuente legal y fecha presentes.
- [ ] Audio con VTT, capítulos y QA.
- [ ] Accesibilidad revisada.
- [ ] Presupuesto de peso respetado.
- [ ] Export/import v2 probado.
- [ ] Changelog actualizado.
- [ ] Rollback documentado.

---

## Anexo C. Comandos Git de arranque

```bash
# Tras el examen, con la app copiada al proyecto
git init
git add .
git commit -m "chore: baseline Penal Studio Pro"
git branch -M main
git switch -c develop

# Primera ola
git switch -c chore/repo-baseline
git switch -c refactor/build-split
git switch -c test/design-freeze
git switch -c feat/storage-v2

# Paralelización
git worktree add ../DerechoPenal-content content/legal-audit-127
git worktree add ../DerechoPenal-audio feat/audio-pipeline
```

---

## Anexo D. Decisiones que necesitan confirmación

1. **Duración objetivo:** ¿10–15 min estándar y 20–25 min “a fondo”, o solo 8–12 min?
2. **Acento prioritario:** ¿Bolivia estricto, Bolivia + neutro, o matriz completa de 7?
3. **Portabilidad:** ¿se conserva el HTML lite de un solo archivo, o se prioriza PWA con carpeta de audio?
4. **Contenido:** ¿se permite borrador con IA + revisión humana, o solo redacción manual?
5. **Alcance:** ¿los 127 con dossier completo o solo los 27 de alto rendimiento?
6. **Sync/IA:** ¿opcional y apagado por defecto, o fuera del alcance de esta versión?

**Defaults propuestos:** 10–15 min, Bolivia + neutro, lite + PWA, IA con revisión humana, 127 exprés + 81 estudio + 27 dossier, sync/IA opcionales apagados.

---

*Plan vivo. Cualquier cambio de alcance sube versión y se registra en el changelog. La app no se ha modificado: este documento es solo planificación.*
