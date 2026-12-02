/* ==========================================================================
   Penal Studio Pro 1.1 — capa de mejoras
   Regla: no se modifica el diseño existente. Todo lo nuevo reutiliza
   .section, .item, .row, .note, .detail-grid, .chips, details y .seg.
   ========================================================================== */
(function () {
  "use strict";

  const APP_VERSION = "1.1.0";
  const CONTENT_VERSION = "2026.12.01";
  const BUILD_DATE = "2026-12-01";
  const DAY_MS = 86400000;

  const CHANGELOG = [
    {
      version: "1.1.0",
      date: BUILD_DATE,
      items: [
        "Audio separado del HTML: la app arranca mucho más liviana.",
        "Resúmenes exprés y de estudio para los 127 artículos, con checklist oral y preguntas.",
        "Podcasts extendidos de 10–15 minutos para los cinco bloques, con dos voces bolivianas.",
        "Repaso espaciado con cola de artículos, calidad de respuesta y maestría.",
        "Evaluación oral 2.0: detecta negaciones, sufijos Bis/Ter y refuerza la pena.",
        "Pronunciación jurídica y léxico para artículos, penas, siglas y latinismos.",
        "PWA instalable, service worker, caché de audio y actualización controlada.",
        "Exportación/importación v2, copias de seguridad y changelog visible.",
        "Más de 50 ejercicios visuales generados a partir del Código.",
      ],
    },
  ];

  const LEXICON = [
    ["252 Bis", "doscientos cincuenta y dos bis"],
    ["281 Quinquies", "doscientos ochenta y uno quínquies"],
    ["art.", "artículo"],
    ["arts.", "artículos"],
    ["N.º", "número"],
    ["1.º", "primero"],
    ["1.ª", "primera"],
    ["C.P.", "Código Penal"],
    ["CPP", "Código de Procedimiento Penal"],
    ["SCP", "Sentencia Constitucional Plurinacional"],
    ["UAGRM", "Universidad Autónoma Gabriel René Moreno"],
    ["10–20 años", "de diez a veinte años"],
    ["30 años sin indulto", "treinta años sin indulto"],
  ];

  const ACCENTS = [
    ["es-BO", "Bolivia", "Prioritario"],
    ["es-419", "Latinoamérica", "Respaldo"],
    ["es-MX", "México", "Comparación"],
    ["es-AR", "Argentina", "Comparación"],
    ["es-CO", "Colombia", "Comparación"],
    ["es-PE", "Perú", "Comparación"],
    ["es-ES", "España", "Comparación"],
    ["es-US", "Estados Unidos", "Respaldo del sistema"],
  ];

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const pad2 = (n) => String(n).padStart(2, "0");
  const todayISO = () => {
    const d = new Date();
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  };
  const addDays = (iso, n) => {
    const d = new Date(`${iso}T12:00:00`);
    d.setDate(d.getDate() + n);
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  };
  const wordCount = (text) =>
    String(text || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
  const penaltyText = (a) => String(a.penalty || "").replace(/\.+$/, "");
  const minutes = (words, wpm = 150) => Math.max(1, Math.round(words / wpm));

  const NUMBER_UNITS = [
    "cero",
    "uno",
    "dos",
    "tres",
    "cuatro",
    "cinco",
    "seis",
    "siete",
    "ocho",
    "nueve",
    "diez",
    "once",
    "doce",
    "trece",
    "catorce",
    "quince",
    "dieciséis",
    "diecisiete",
    "dieciocho",
    "diecinueve",
    "veinte",
    "veintiuno",
    "veintidós",
    "veintitrés",
    "veinticuatro",
    "veinticinco",
    "veintiséis",
    "veintisiete",
    "veintiocho",
    "veintinueve",
  ];
  const NUMBER_TENS = [
    "",
    "",
    "",
    "treinta",
    "cuarenta",
    "cincuenta",
    "sesenta",
    "setenta",
    "ochenta",
    "noventa",
  ];
  const NUMBER_HUNDREDS = [
    "",
    "ciento",
    "doscientos",
    "trescientos",
    "cuatrocientos",
    "quinientos",
    "seiscientos",
    "setecientos",
    "ochocientos",
    "novecientos",
  ];

  function numberToWordsES(n) {
    n = Math.trunc(Number(n));
    if (!Number.isFinite(n)) return "";
    if (n < 0) return `menos ${numberToWordsES(-n)}`;
    if (n < 30) return NUMBER_UNITS[n];
    if (n < 100) {
      const t = Math.floor(n / 10);
      const u = n % 10;
      return u ? `${NUMBER_TENS[t]} y ${NUMBER_UNITS[u]}` : NUMBER_TENS[t];
    }
    if (n === 100) return "cien";
    if (n < 1000) {
      const h = Math.floor(n / 100);
      const r = n % 100;
      return r
        ? `${NUMBER_HUNDREDS[h]} ${numberToWordsES(r)}`
        : NUMBER_HUNDREDS[h];
    }
    if (n < 1000000) {
      const miles = Math.floor(n / 1000);
      const r = n % 1000;
      const pref = miles === 1 ? "mil" : `${numberToWordsES(miles)} mil`;
      return r ? `${pref} ${numberToWordsES(r)}` : pref;
    }
    return String(n);
  }

  const SUFFIX_READ = {
    bis: "bis",
    ter: "ter",
    quater: "cuáter",
    quinquies: "quínquies",
    sexies: "séxies",
    septies: "sépties",
    octies: "ócties",
    nonies: "nónies",
  };

  function speechTextV2(value) {
    let t = String(value ?? "");
    // Abreviaturas y siglas primero, para que no las parta el conversor numérico.
    t = t.replace(/\bN\s*[.°º]+\s*/gi, "número ");
    t = t.replace(
      /\bS\s*[. ]\s*C\s*[. ]\s*P\s*\.?/gi,
      "Sentencia Constitucional Plurinacional",
    );
    t = t.replace(/\bC\s*[. ]\s*P\s*\.?/g, "Código Penal");
    t = t.replace(/\bCPP\b/g, "Código de Procedimiento Penal");
    t = t.replace(/\bSCP\b/g, "Sentencia Constitucional Plurinacional");
    t = t.replace(/\bUAGRM\b/g, "Universidad Autónoma Gabriel René Moreno");
    t = t.replace(/\barts?\.\s*/gi, (m) =>
      /^arts/i.test(m) ? "artículos " : "artículo ",
    );
    t = t.replace(/\b(1)\s*[.°º]\s*/g, "primero ");
    t = t.replace(/\b(1)\s*[.ª]\s*/g, "primera ");
    // Rangos: 10–20 => de diez a veinte.
    t = t.replace(
      /\b(\d{1,4})\s*[–—-]\s*(\d{1,4})\b/g,
      (_, a, b) => `de ${numberToWordsES(a)} a ${numberToWordsES(b)}`,
    );
    // Artículo + sufijo: 252 Bis.
    t = t.replace(
      /\b(\d{1,4})\s+(Bis|Ter|Quater|Quinquies|Sexies|Septies|Octies|Nonies)\b/gi,
      (_, n, s) =>
        `${numberToWordsES(n)} ${SUFFIX_READ[s.toLowerCase()] || s.toLowerCase()}`,
    );
    // Artículo + número: artículo 251.
    t = t.replace(
      /\b(artículos?)\s+(\d{1,4})\b/gi,
      (_, a, n) => `${a} ${numberToWordsES(n)}`,
    );
    // Porcentajes y unidades.
    t = t.replace(
      /\b(\d{1,4})\s*%/g,
      (_, n) => `${numberToWordsES(n)} por ciento`,
    );
    t = t.replace(
      /\b(\d{1,4})\s+(años?|meses?|días?|horas?|minutos?|puntos?)\b/gi,
      (_, n, u) => `${numberToWordsES(n)} ${u}`,
    );
    // Números sueltos pequeños (penas, incisos, artículos).
    t = t.replace(/\b(\d{1,3})\b/g, (m) => {
      const n = Number(m);
      return n <= 344 ? numberToWordsES(n) : m;
    });
    // Latinismos y puntuación.
    t = t.replace(/\bQuater\b/gi, "cuáter");
    t = t.replace(/\bQuinquies\b/gi, "quínquies");
    t = t.replace(/\bSexies\b/gi, "séxies");
    t = t.replace(/\bSepties\b/gi, "sépties");
    t = t.replace(/\bOcties\b/gi, "ócties");
    t = t.replace(/\bNonies\b/gi, "nónies");
    t = t.replace(/\s*[·•]\s*/g, ", ");
    t = t.replace(/\bpts\b/gi, "puntos");
    t = t.replace(/\s+/g, " ").trim();
    return t;
  }

  // ---------------------------------------------------------------------------
  // 1. Enriquecimiento de contenido
  // ---------------------------------------------------------------------------
  function synthExtra(a) {
    return [
      "La ficha original no desarrolla el elemento objetivo. Revisa el texto legal y la fuente antes de afirmarlo.",
      "La ficha original no precisa el elemento subjetivo. Verifica si el tipo exige dolo, culpa o un elemento especial.",
      `Síntesis de apoyo del bloque «${groups[a.group]}»; no sustituye el análisis doctrinal ni certifica la vigencia.`,
      `¿Qué conducta describe el artículo ${a.id} y cuál es su pena?`,
      `${a.concept} Pena: ${penaltyText(a)}. Verifica la fuente antes de memorizar.`,
    ];
  }

  DATA.forEach((a) => {
    if (!Array.isArray(a.extra) || a.extra.length < 5) {
      a.extra = synthExtra(a);
      a.synthetic = true;
    }
    a.sourceCheckedAt = a.checkedNow ? BUILD_DATE : null;
    a.contentStatus = a.verified
      ? "verified"
      : a.checkedNow
        ? "checked"
        : a.synthetic
          ? "synthesis"
          : "analysis";
  });

  // La banca oral conserva los 81 artículos con análisis propio. Las síntesis
  // de apoyo se usan para estudiar y repasar, no para simular preguntas orales
  // como si tuvieran el mismo nivel de verificación.

  function buildSummary(a) {
    const extra = a.extra || [];
    const express =
      `El artículo ${a.id} regula ${a.title}. ${a.concept} Se ubica en el bloque «${groups[a.group]}» (${ranges[a.group]}). ` +
      `La pena de referencia es: ${penaltyText(a)}. Para responder, identifica el verbo típico, el resultado, el sujeto y el elemento subjetivo; ` +
      `después contrasta con la fuente oficial. Si el docente pide una diferencia, señala el elemento que cambia y no repitas dos definiciones completas.`;
    const paragraphs = [
      [
        "Definición y bien jurídico",
        `${a.concept} El bloque protege ${groups[a.group].toLowerCase()}; la ubicación sistemática ayuda a no confundir el bien jurídico con el objeto material.`,
      ],
      [
        "Elemento objetivo",
        extra[0] ||
          "Describe la conducta, el resultado y el nexo exigido por el tipo.",
      ],
      [
        "Elemento subjetivo",
        extra[1] ||
          "Verifica si el tipo exige dolo, culpa o un elemento subjetivo especial.",
      ],
      [
        "Clasificación y doctrina",
        extra[2] ||
          `Tipo legal ubicado en «${groups[a.group]}». Revisa concordancias y la fuente oficial.`,
      ],
      [
        "Pena y vigencia",
        `${penaltyText(a)} ${a.checkedNow ? "La ficha fue contrastada en una revisión anterior." : "La ficha está pendiente de nueva verificación individual."} No memorices una pena sin revisar la fuente.`,
      ],
      [
        "Pregunta de examen",
        extra[3] ||
          `¿Qué conducta describe el artículo ${a.id} y cuál es su pena?`,
      ],
      [
        "Respuesta orientativa",
        extra[4] ||
          `${a.concept} Pena: ${penaltyText(a)}. Verifica la vigencia.`,
      ],
      [
        "Cómo defenderlo oralmente",
        `Primero nombra el artículo y la denominación. Segundo, ubica el bien jurídico. Tercero, describe el elemento objetivo y el subjetivo. Cuarto, indica la pena y una diferencia con la figura más próxima. Cierra con una advertencia de verificación si la ficha no está contrastada.`,
      ],
      [
        "Errores frecuentes",
        `Confundir el título con la definición, saltar el elemento subjetivo, mezclar el bien jurídico con el objeto material o afirmar una pena sin fuente. Si el caso es dudoso, separa los hechos de la calificación jurídica.`,
      ],
    ];
    return {
      express,
      paragraphs,
      question: extra[3] || `¿Qué conducta describe el artículo ${a.id}?`,
      answer: extra[4] || `${a.concept} Pena: ${penaltyText(a)}.`,
      checklist: [
        "Nombrar el artículo y la denominación legal.",
        "Ubicar el bien jurídico y el bloque del Código.",
        "Describir el elemento objetivo con verbo típico y resultado.",
        "Precisar el elemento subjetivo (dolo, culpa o especial).",
        "Indicar la pena y advertir si falta verificación.",
        "Comparar con una figura vecina y cerrar con una idea fuerza.",
      ],
      questions: [
        `¿Qué conducta describe el artículo ${a.id}?`,
        `¿Cuál es el bien jurídico protegido en «${a.title}»?`,
        `¿Qué elemento diferencia este artículo de la figura más próxima del mismo bloque?`,
        `¿Cuál es la pena de referencia y qué advertencia de vigencia corresponde?`,
      ],
      words:
        wordCount(express) +
        paragraphs.reduce((n, p) => n + wordCount(p[1]), 0),
    };
  }

  function plainSummary(a) {
    const s = buildSummary(a);
    return [
      `Artículo ${a.id}: ${a.title}.`,
      s.express,
      ...s.paragraphs.map((p) => `${p[0]}. ${p[1]}`),
      `Checklist oral: ${s.checklist.join(" ")}`,
    ];
  }

  // ---------------------------------------------------------------------------
  // 2. Estado v2, migración y copias
  // ---------------------------------------------------------------------------
  function migrateState() {
    if (!S.prefs || typeof S.prefs !== "object") S.prefs = {};
    P();
    if (!S.schemaVersion) {
      S.schemaVersion = 2;
      S.createdAt = S.createdAt || new Date().toISOString();
      S.migrations = Array.isArray(S.migrations) ? S.migrations : [];
      S.migrations.push({
        from: 1,
        to: 2,
        at: new Date().toISOString(),
        app: APP_VERSION,
      });
    }
    S.schemaVersion = 2;
    S.appVersion = APP_VERSION;
    S.contentVersion = CONTENT_VERSION;
    S.updatedAt = S.updatedAt || new Date().toISOString();
    S.srs = S.srs && typeof S.srs === "object" ? S.srs : {};
    S.mastery = S.mastery && typeof S.mastery === "object" ? S.mastery : {};
    S.noteHistory =
      S.noteHistory && typeof S.noteHistory === "object" ? S.noteHistory : {};
    S.flags = S.flags && typeof S.flags === "object" ? S.flags : {};
    S.flags = {
      pwa: true,
      extendedAudio: true,
      srs: true,
      assessmentV2: true,
      ...S.flags,
    };
    S.notes = S.notes && typeof S.notes === "object" ? S.notes : {};
    S.scores = Array.isArray(S.scores) ? S.scores : [];
    S.tasks = S.tasks && typeof S.tasks === "object" ? S.tasks : {};
    S.listened = S.listened && typeof S.listened === "object" ? S.listened : {};
    try {
      localStorage.setItem(storage, JSON.stringify(S));
    } catch {}
  }
  migrateState();

  // Guardado con aviso de cuota y backup diferido.
  let lastBackupAt = 0;
  let backupTimer = null;
  save = function () {
    S.updatedAt = new Date().toISOString();
    S.schemaVersion = 2;
    S.appVersion = APP_VERSION;
    S.contentVersion = CONTENT_VERSION;
    try {
      localStorage.setItem(storage, JSON.stringify(S));
    } catch {
      if (typeof flash === "function")
        flash(
          "No se pudo guardar: el almacenamiento del navegador está lleno. Exporta una copia.",
        );
    }
    scheduleBackup();
  };

  function backupDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB)
        return reject(new Error("IndexedDB no disponible"));
      const q = indexedDB.open("penal-studio-backups", 1);
      q.onupgradeneeded = () => {
        if (!q.result.objectStoreNames.contains("snapshots"))
          q.result.createObjectStore("snapshots", { keyPath: "at" });
      };
      q.onsuccess = () => resolve(q.result);
      q.onerror = () => reject(q.error);
    });
  }

  async function backupNow(reason = "manual") {
    try {
      const db = await backupDB();
      const state = JSON.parse(JSON.stringify(S));
      const at = new Date().toISOString();
      await new Promise((resolve, reject) => {
        const tx = db.transaction("snapshots", "readwrite");
        tx.objectStore("snapshots").put({ at, reason, state });
        tx.oncomplete = () => {
          db.close();
          resolve();
        };
        tx.onerror = () => {
          db.close();
          reject(tx.error);
        };
      });
      lastBackupAt = Date.now();
      const db2 = await backupDB();
      const all = await new Promise((resolve, reject) => {
        const tx = db2.transaction("snapshots", "readonly");
        const req = tx.objectStore("snapshots").getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
      db2.close();
      const old = all
        .sort((a, b) => a.at.localeCompare(b.at))
        .slice(0, Math.max(0, all.length - 7));
      for (const item of old) {
        const db3 = await backupDB();
        await new Promise((resolve) => {
          const tx = db3.transaction("snapshots", "readwrite");
          tx.objectStore("snapshots").delete(item.at);
          tx.oncomplete = () => {
            db3.close();
            resolve();
          };
          tx.onerror = () => {
            db3.close();
            resolve();
          };
        });
      }
      return { ok: true, at };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  }

  function scheduleBackup() {
    if (backupTimer) return;
    if (Date.now() - lastBackupAt < 10 * 60 * 1000) return;
    backupTimer = setTimeout(async () => {
      backupTimer = null;
      await backupNow("autosave");
    }, 4000);
  }

  async function latestBackup() {
    try {
      const db = await backupDB();
      const all = await new Promise((resolve, reject) => {
        const tx = db.transaction("snapshots", "readonly");
        const req = tx.objectStore("snapshots").getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
      db.close();
      return all.sort((a, b) => b.at.localeCompare(a.at))[0] || null;
    } catch {
      return null;
    }
  }

  async function restoreLatest() {
    const b = await latestBackup();
    if (!b) return flash("No hay copias locales todavía.");
    if (
      !confirm(
        `¿Restaurar la copia del ${new Date(b.at).toLocaleString("es-BO")}? Se reemplazará el progreso actual.`,
      )
    )
      return;
    S = { ...S, ...b.state };
    migrateState();
    save();
    document.body.classList.toggle("dark", !!S.dark);
    go("home");
    flash("Copia restaurada.");
  }

  // ---------------------------------------------------------------------------
  // 3. Repaso espaciado (SM-2 simplificado, compatible con FSRS futuro)
  // ---------------------------------------------------------------------------
  function scheduleQuality(id, quality) {
    const q = Math.max(0, Math.min(5, Number(quality)));
    const cur = S.srs[id] || {
      reps: 0,
      interval: 0,
      ease: 2.5,
      lapses: 0,
      due: todayISO(),
      state: "new",
    };
    if (q < 3) {
      cur.reps = 0;
      cur.interval = 1;
      cur.lapses = (cur.lapses || 0) + 1;
      cur.ease = Math.max(1.3, (cur.ease || 2.5) - 0.2);
      cur.state = "relearning";
    } else {
      cur.reps = (cur.reps || 0) + 1;
      cur.interval =
        cur.reps === 1
          ? 1
          : cur.reps === 2
            ? 3
            : Math.max(4, Math.round((cur.interval || 3) * (cur.ease || 2.5)));
      cur.ease = Math.max(
        1.3,
        (cur.ease || 2.5) + (q === 5 ? 0.1 : q === 4 ? 0 : -0.15),
      );
      cur.state = cur.reps >= 4 ? "review" : "learning";
    }
    cur.due = addDays(todayISO(), cur.interval);
    cur.last = todayISO();
    cur.quality = q;
    S.srs[id] = cur;
    const m = S.mastery[id] || { attempts: 0, best: 0, last: 0 };
    m.attempts += 1;
    m.last = q >= 3 ? Math.round((q / 5) * 100) : 40;
    m.best = Math.max(m.best || 0, m.last);
    m.lastSeen = new Date().toISOString();
    S.mastery[id] = m;
    save();
  }

  function scheduleReview(id, score) {
    const q = score >= 90 ? 5 : score >= 75 ? 4 : score >= 60 ? 3 : 2;
    scheduleQuality(id, q);
  }

  function dueArticles() {
    const today = todayISO();
    return Object.entries(S.srs)
      .filter(([, v]) => v && v.due && v.due <= today)
      .map(([id, v]) => ({ a: get(id), v }))
      .filter((x) => x.a)
      .sort((x, y) => String(x.v.due).localeCompare(String(y.v.due)));
  }

  function recommendedArticles(n = 5) {
    const practiced = new Set(S.scores.map((s) => s.id));
    const scored = new Map();
    S.scores.forEach((s) => {
      if (!scored.has(s.id)) scored.set(s.id, []);
      scored.get(s.id).push(s.score);
    });
    const avg = (id) => {
      const xs = scored.get(id) || [];
      return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0;
    };
    return DATA.filter((a) => !excluded.has(a.id))
      .slice()
      .sort((a, b) => {
        const pa = practiced.has(a.id) ? 1 : 0;
        const pb = practiced.has(b.id) ? 1 : 0;
        if (pa !== pb) return pa - pb;
        return avg(a.id) - avg(b.id);
      })
      .slice(0, n);
  }

  function reviewSnippet() {
    const due = dueArticles();
    const rec = recommendedArticles(5);
    return `<section class="section" id="ps-review"><div class="sectionhead"><h2>Repaso espaciado</h2><small>SM-2 · ${due.length} pendientes</small></div><p class="note">Marca la calidad de tu recuperación. La app programa el próximo repaso y conserva tu maestría por artículo.</p>${
      due.length
        ? due
            .slice(0, 8)
            .map(
              ({ a, v }) =>
                `<div class="item"><div><h3>Art. ${e(a.id)} · ${e(a.title)}</h3><small>Vence ${e(v.due)} · intervalo ${v.interval} d · facilidad ${Number(v.ease).toFixed(2)}</small></div><div class="row"><button class="quiet" onclick="psReview('${e(a.id)}',1)">Otra vez</button><button class="secondary" onclick="psReview('${e(a.id)}',4)">Bien</button><button class="primary" onclick="psReview('${e(a.id)}',5)">Fácil</button></div></div>`,
            )
            .join("")
        : `<p class="muted">No hay repasos vencidos. Practica un artículo y aparecerá aquí.</p>`
    }<h3 style="margin-top:18px">Recomendados para hoy</h3>${rec.map((a) => `<div class="item"><div><h3>Art. ${e(a.id)} · ${e(a.title)}</h3><small>${a.synthetic ? "Síntesis de apoyo" : "Análisis"}</small></div><button class="quiet" onclick="article('${e(a.id)}')">Estudiar ›</button></div>`).join("")}</section>`;
  }

  // ---------------------------------------------------------------------------
  // 4. Resúmenes y artículo ampliado
  // ---------------------------------------------------------------------------
  function summaryHTML(a) {
    const s = buildSummary(a);
    const status = a.verified
      ? "Verificada en revisión anterior"
      : a.checkedNow
        ? "Contrastada en revisión anterior"
        : "Pendiente de verificación individual";
    return `<div class="section" id="ps-summary"><div class="row between"><h2>Resumen ampliado</h2><div class="row"><button class="secondary" onclick="psReadSummary('${e(a.id)}')">${icon("volume-high")} Escuchar resumen</button><button class="quiet" onclick="psCopySummary('${e(a.id)}')">Copiar</button></div></div><p>${e(s.express)}</p><div class="row" style="margin:12px 0"><span class="chip">${e(a.synthetic ? "Síntesis de apoyo" : "Análisis existente")}</span><span class="chip">${e(status)}</span><span class="chip">${wordCount(s.paragraphs.map((p) => p[1]).join(" "))} palabras de estudio</span></div><details><summary>Resumen de estudio</summary>${s.paragraphs.map((p) => `<p><strong>${e(p[0])}.</strong> ${e(p[1])}</p>`).join("")}</details><details><summary>Checklist para el oral</summary><div class="chips">${s.checklist.map((x) => `<span class="chip ok">${e(x)}</span>`).join("")}</div></details><details><summary>Preguntas de repaso</summary>${s.questions.map((q) => `<p>${e(q)}</p>`).join("")}</details><p class="note">Fuente: <a href="${e(a.source)}" target="_blank" rel="noopener">${e(a.source)}</a> · Actualizado: ${e(a.sourceCheckedAt || "pendiente")}. ${a.synthetic ? "Esta síntesis se generó a partir del concepto y la pena; no sustituye el análisis doctrinal ni la verificación legal." : "Conserva la advertencia de verificación de la ficha original."}</p></div>`;
  }

  const baseArticle = article;
  article = function (id) {
    baseArticle(id);
    const a = get(id);
    if (!a) return;
    const notesHeading = $$("h2", main).find(
      (h) => h.textContent.trim() === "Mis apuntes",
    );
    const notesSection = notesHeading ? notesHeading.closest(".section") : null;
    if (notesSection)
      notesSection.insertAdjacentHTML("beforebegin", summaryHTML(a));
    else main.insertAdjacentHTML("beforeend", summaryHTML(a));
    attachNoteHistory(a.id);
  };

  function attachNoteHistory(id) {
    const ta = $("textarea", main);
    if (!ta) return;
    const hist = S.noteHistory[id] || [];
    if (hist.length) {
      const details = document.createElement("details");
      details.innerHTML = `<summary>Historial de apuntes (${hist.length})</summary>${hist
        .slice(-8)
        .reverse()
        .map(
          (h, i) =>
            `<div class="item"><div><small>${e(new Date(h.at).toLocaleString("es-BO"))}</small><p>${e(h.text.slice(0, 180))}${h.text.length > 180 ? "…" : ""}</p></div><button class="quiet" onclick="psRestoreNote('${e(id)}',${hist.length - 1 - i})">Restaurar</button></div>`,
        )
        .join("")}`;
      ta.closest(".section")?.appendChild(details);
    }
    let timer = null;
    ta.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const list = S.noteHistory[id] || [];
        const last = list[list.length - 1];
        if (!last || last.text !== ta.value) {
          list.push({ text: ta.value, at: new Date().toISOString() });
          S.noteHistory[id] = list.slice(-20);
          save();
        }
      }, 900);
    });
  }

  function restoreNote(id, index) {
    const list = S.noteHistory[id] || [];
    const item = list[index];
    if (!item) return;
    S.notes[id] = item.text;
    save();
    article(id);
    flash("Apunte restaurado.");
  }

  function copySummary(id) {
    const a = get(id);
    if (!a) return;
    const text = plainSummary(a).join("\n\n");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => flash("Resumen copiado."))
        .catch(() => flash("No se pudo copiar."));
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        flash("Resumen copiado.");
      } catch {}
      ta.remove();
    }
  }

  function readSummary(id) {
    const a = get(id);
    if (!a) return;
    sayToggle(
      "sum" + id,
      plainSummary(a).map((text) => ({ text })),
    );
  }

  const baseReadArticle = readArticle;
  readArticle = function (id) {
    const a = get(id);
    if (!a) return;
    const s = plainSummary(a);
    sayToggle(
      "art",
      s.map((text) => ({ text })),
    );
  };

  // ---------------------------------------------------------------------------
  // 5. Evaluación 2.0
  // ---------------------------------------------------------------------------
  const baseAutoEval = autoEval;
  autoEval = function (a, draft, reply) {
    const ev = baseAutoEval(a, draft, reply);
    if (!ev) return ev;
    const all = joinTxt(draft, reply);
    const normalized = norm(all);
    const tokens = tok(all);
    const negated = (term) => {
      const t = norm(term).split(/\s+/)[0];
      if (!t) return false;
      for (let i = 0; i < tokens.length; i++) {
        if (tokens[i].startsWith(t.slice(0, 5))) {
          const prev = tokens.slice(Math.max(0, i - 3), i);
          if (
            prev.some((x) =>
              ["no", "sin", "nunca", "jamas", "tampoco"].includes(x),
            )
          )
            return true;
        }
      }
      return false;
    };
    const suffix = a.id.replace(/^\d+\s*/, "").trim();
    if (suffix) {
      const hasSuffix = normalized.includes(norm(suffix));
      if (!hasSuffix) {
        ev.crit[0].pts = Math.round(ev.crit[0].pts * 0.6);
        ev.crit[0].miss.push(`sufijo ${suffix}`);
      } else {
        ev.crit[0].hit.push(suffix);
      }
    }
    let negations = 0;
    ev.crit.forEach((c) => {
      const kept = [];
      c.hit.forEach((h) => {
        if (negated(h)) {
          negations += 1;
          c.miss.push(`negado: ${h}`);
        } else kept.push(h);
      });
      c.hit = [...new Set(kept)];
    });
    ev.crit = ev.crit.map((c) => ({
      ...c,
      pts: Math.max(0, Math.min(c.w, c.pts)),
    }));
    ev.total = ev.crit.reduce((sum, c) => sum + c.pts, 0);
    if (negations)
      ev.total = Math.max(0, ev.total - Math.min(10, negations * 3));
    ev.rubricVersion = "2.0";
    ev.negations = negations;
    ev.words = A_WORD_COUNT(all);
    return ev;
  };
  function A_WORD_COUNT(t) {
    return String(t || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
  }

  const baseStartOral = startOral;
  startOral = function (id) {
    baseStartOral(id);
    if (session) session.startedAt = Date.now();
  };

  const baseGradeOral = gradeOral;
  gradeOral = function () {
    const a =
      session && Array.isArray(session.pool)
        ? session.pool[session.index]
        : null;
    const started = session && session.startedAt ? session.startedAt : null;
    const before = S.scores.length;
    baseGradeOral();
    if (a && S.scores.length > before) {
      const last = S.scores[S.scores.length - 1];
      if (last) {
        last.rubricVersion = "2.0";
        last.duration = started
          ? Math.max(1, Math.round((Date.now() - started) / 1000))
          : 0;
        scheduleReview(a.id, last.score);
        save();
      }
    }
  };

  const baseGradeVisual = gradeVisual;
  gradeVisual = function () {
    const q = visual && visual.pool ? visual.pool[visual.i] : null;
    const before = S.scores.length;
    baseGradeVisual();
    if (q && S.scores.length > before) {
      const last = S.scores[S.scores.length - 1];
      if (last) {
        last.rubricVersion = "2.0";
        scheduleReview(q.id, last.score);
        save();
      }
    }
  };

  // ---------------------------------------------------------------------------
  // 6. Banco visual ampliado
  // ---------------------------------------------------------------------------
  function addVisualExercises() {
    const seen = new Set(visualBank.map((q) => q.title));
    groups.forEach((groupName, gi) => {
      const pool = DATA.filter((a) => a.group === gi);
      for (let i = 0; i + 3 < pool.length; i += 4) {
        const chunk = pool.slice(i, i + 4);
        if (new Set(chunk.map((a) => a.title)).size !== 4) continue;
        const title = `Asocia los artículos · ${groupName} ${i / 4 + 1}`;
        if (seen.has(title)) continue;
        seen.add(title);
        visualBank.push({
          type: "match",
          group: gi,
          id: chunk[0].id,
          title,
          prompt: "Relaciona cada artículo con su denominación legal.",
          pairs: chunk.map((a) => [a.id, a.title]),
          explain:
            "La denominación legal y el número deben recuperarse juntos; no memorices solo una de las dos partes.",
        });
      }
      const samples = pool.filter((a) => a.title).slice(0, 6);
      for (let i = 0; i + 3 < samples.length; i += 2) {
        const q = samples[i];
        const distractors = pool.filter((a) => a.id !== q.id).slice(i, i + 3);
        if (distractors.length < 3) continue;
        const options = shuffle([q, ...distractors]);
        const title = `¿Qué artículo corresponde a «${q.title}»? · ${groupName} ${i + 1}`;
        if (seen.has(title)) continue;
        seen.add(title);
        visualBank.push({
          type: "choice",
          group: gi,
          id: q.id,
          title,
          prompt: "Selecciona el número correcto.",
          items: options.map((a) => `Art. ${a.id}`),
          correct: options.findIndex((a) => a.id === q.id),
          explain: `La respuesta correcta es el artículo ${q.id}. Contrasta la denominación con la fuente.`,
        });
      }
    });
  }
  addVisualExercises();

  const baseVisualPage = visualPage;
  visualPage = function () {
    baseVisualPage();
    main.innerHTML = main.innerHTML
      .replace(/12 ejercicios/g, `${visualBank.length} ejercicios`)
      .replace(/Iniciar examen · 12/g, `Iniciar examen · ${visualBank.length}`);
  };

  // ---------------------------------------------------------------------------
  // 7. Podcasts extendidos (audio real si existe; TTS si no)
  // ---------------------------------------------------------------------------
  function extendedLines(gi) {
    const pool = DATA.filter((a) => a.group === gi);
    const groupName = groups[gi];
    const lines = [];
    const add = (speaker, text) => {
      if (!text) return;
      lines.push([speaker, text.replace(/\s+/g, " ").trim()]);
    };
    add(
      "Profesor",
      `Bienvenidos a la versión extendida del bloque ${groupName}. Vamos a recorrer los artículos ${ranges[gi]} con definiciones, elementos, penas y preguntas de examen. La idea no es memorizar una lista, sino aprender a defender cada figura.`,
    );
    add("Estudiante", "¿Cómo vamos a organizar el repaso?");
    add(
      "Profesor",
      "Primero ubicamos el bien jurídico. Después leemos cada artículo con su concepto y su pena. En el camino hacemos pausas de recuperación. Al final resolvemos un caso y repasamos los errores más frecuentes. Si una ficha está pendiente de verificación, lo diremos expresamente.",
    );
    pool.forEach((a, i) => {
      const extra = a.extra || [];
      add(
        "Profesor",
        `Artículo ${a.id}: ${a.title}. ${a.concept} ${extra[0] ? `Elemento objetivo: ${extra[0]}` : ""} ${extra[1] ? `Elemento subjetivo: ${extra[1]}` : ""} Pena de referencia: ${penaltyText(a)}.`,
      );
      if (i % 5 === 4) {
        add(
          "Estudiante",
          `Profesor, ¿qué cuidado especial debemos tener con el artículo ${a.id}?`,
        );
        add(
          "Profesor",
          `No confundas el título con la definición ni saltes el elemento subjetivo. ${extra[2] || `Ubícalo en el bloque ${groupName} y contrasta con la figura vecina.`} Si la pena no está contrastada, dilo antes de arriesgar una cifra.`,
        );
      }
    });
    const first = pool[0];
    const last = pool[pool.length - 1];
    add(
      "Profesor",
      `Caso de aplicación. Imagina un hecho que encaja en la descripción del artículo ${first.id}, ${first.title}. Antes de calificarlo, separa los hechos de la valoración jurídica: identifica la conducta, el resultado, el sujeto y el elemento subjetivo. Luego pregunta si concurre alguna circunstancia que desplace la calificación hacia otra figura del mismo bloque.`,
    );
    add("Estudiante", "¿Y si el caso se parece a dos artículos?");
    add(
      "Profesor",
      "Entonces compara el elemento que cambia: el medio, el resultado, la calidad del sujeto, el consentimiento o la finalidad. No elijas por el nombre. Si la diferencia no es clara, vuelve a la fuente oficial.",
    );
    add(
      "Profesor",
      "Errores frecuentes. Primero, confundir el bien jurídico con el objeto material. Segundo, omitir el elemento subjetivo. Tercero, recitar una pena sin verificar la vigencia. Cuarto, responder con dos definiciones yuxtapuestas en lugar de señalar la diferencia. Corrige esos cuatro puntos y tu respuesta oral gana precisión.",
    );
    add(
      "Profesor",
      "Preguntas de recuperación. ¿Cuál es el bien jurídico del bloque? ¿Qué artículo regula la figura más grave? ¿Qué elemento distingue el artículo " +
        last.id +
        " de la figura anterior? ¿Qué pena corresponde y qué advertencia de vigencia harías? Tómate unos segundos antes de continuar.",
    );
    add(
      "Profesor",
      `Síntesis. El bloque ${groupName} abarca ${pool.length} disposiciones, desde el artículo ${first.id} hasta el ${last.id}. Para el examen, no memorices una lista suelta: organiza cada respuesta en artículo, bien jurídico, elemento objetivo, elemento subjetivo, pena y diferencia. Eso es lo que separa una definición de una defensa jurídica.`,
    );
    add("Estudiante", "¿Y el siguiente paso?");
    add(
      "Profesor",
      "Abrir la biblioteca, elegir un artículo y practicar el oral sin mirar. Después vuelve a este episodio solo para corregir lo que faltó.",
    );
    return lines;
  }

  function openExtended(gi) {
    const audioEpisode = MEDIA.find((m) => m.extended && m.group === gi);
    if (audioEpisode) return openTranscript(audioEpisode.id);
    const lines = extendedLines(gi);
    const items = lines.map(([speaker, text]) => ({
      text,
      alt: speaker === "Estudiante",
    }));
    const words = lines.reduce((n, l) => n + wordCount(l[1]), 0);
    page = "listen";
    main.innerHTML = `<button class="quiet" onclick="listen()">‹ Escuchar</button><div class="section">${head(`${groups[gi]} · Versión extendida`, `Guion generado para estudio · ${words} palabras · ~${minutes(words)} min · dos voces TTS`)}<div class="row">${sayBtn("ext" + gi, "Escuchar episodio", `psPlayExtended(${gi})`, "primary")}<button class="secondary" onclick="pauseSpeech()">Pausa / continuar</button><button class="quiet" onclick="stopSpeech()">Detener</button></div><p class="note">Esta versión se genera con la voz del dispositivo. Si el bloque tiene audio neuronal, aparecerá como episodio descargable en la lista. Los guiones son material de repaso y conservan las advertencias de verificación.</p><div class="transcript" id="ps-ext-transcript">${lines.map(([speaker, text], i) => `<p data-i="${i}"><strong>${e(speaker)}.</strong> ${e(text)}</p>`).join("")}</div><button class="quiet" onclick="openGroup(${gi})">Consultar artículos del bloque ›</button></div>`;
    window.psExtendedItems = items;
    window.scrollTo(0, 0);
  }

  function playExtended(gi) {
    const items = window.psExtendedItems || [];
    if (!items.length) {
      const lines = extendedLines(gi);
      window.psExtendedItems = lines.map(([speaker, text]) => ({
        text,
        alt: speaker === "Estudiante",
      }));
    }
    sayToggle("ext" + gi, window.psExtendedItems, {
      onItem: (idx) => {
        const ps = $$("#ps-ext-transcript p");
        ps.forEach((p, j) => p.classList.toggle("reading", j === idx));
        ps[idx]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
      },
      onDone: () => {
        $$("#ps-ext-transcript p.reading").forEach((p) =>
          p.classList.remove("reading"),
        );
      },
    });
  }

  const fmtStamp = (s) => fmt(Math.round(Number(s) || 0));

  function extendedSection() {
    return `<section class="section rule" id="ps-extended" style="padding-top:22px"><div class="sectionhead"><h2>Versiones extendidas</h2><small>Audio neuronal + guion</small></div><p class="note">Cinco recorridos largos por bloque, con dos voces. El episodio se reproduce con el audio incluido; el guion queda disponible para leer y descargar.</p>${groups
      .map((g, i) => {
        const m = MEDIA.find((x) => x.extended && x.group === i);
        const lines = extendedLines(i);
        const words = lines.reduce((n, l) => n + wordCount(l[1]), 0);
        return `<div class="item"><div><h3>${e(g)}</h3><small>${m ? `${fmtStamp(m.duration)} · audio neuronal · dos voces` : `${words} palabras · ~${minutes(words)} min · TTS`}</small></div><div class="row"><button class="secondary" onclick="${m ? `openTranscript('${m.id}')` : `openExtended(${i})`}">${m ? "Escuchar" : "Abrir guion"}</button><button class="quiet" onclick="${m ? `openTranscript('${m.id}')` : `openExtended(${i})`}">Guion ›</button></div></div>`;
      })
      .join("")}</section>`;
  }

  const baseListen = listen;
  listen = function () {
    baseListen();
    // Los episodios extendidos viven en su propia sección para no duplicarlos
    // en la lista general de podcasts.
    $$(".item", main).forEach((el) => {
      const hit = el.innerHTML.match(/play\('([^']+)'\)/);
      if (!hit) return;
      const m = MEDIA.find((x) => x.id === hit[1]);
      if (m && m.extended) el.remove();
    });
    const vp = $("#voicepanel");
    if (vp) vp.insertAdjacentHTML("beforebegin", extendedSection());
    else main.insertAdjacentHTML("beforeend", extendedSection());
  };

  const baseEpisode = episode;
  episode = function (m) {
    let html = baseEpisode(m);
    html = html.replace(
      'class="quiet" style="padding:3px 0"',
      'class="quiet" style="padding:3px 0;margin-left:6px"',
    );
    if (m.extended)
      html = html.replace("<small>", "<small>Versión extendida · ");
    return html;
  };

  // ---------------------------------------------------------------------------
  // 8. Reproductor, audio externo, transcripciones y Media Session
  // ---------------------------------------------------------------------------
  audioURL = function (m) {
    return m.audioFile ? `./audio/${m.audioFile}` : `./audio/${m.id}.mp3`;
  };

  // Los 11 audios originales estaban incrustados en el HTML como base64 y los
  // cinco extendidos se generaron con voz neuronal. Todos se marcan como
  // «premium» para conservar el comportamiento original: el modo «Automático»
  // reproduce el MP3 en lugar de leer el guion con la voz del dispositivo.
  MEDIA.filter((m) => m.audioFile).forEach((m) => {
    if (!premium[m.id]) premium[m.id] = audioURL(m);
  });

  const basePlay = play;
  play = function (id, forceMp3 = false) {
    basePlay(id, forceMp3);
    const m = MEDIA.find((x) => x.id === id);
    if (m)
      updateMediaSession(
        m.title,
        m.extended ? "Versión extendida" : m.sub || "Penal Studio Pro",
      );
  };

  function updateMediaSession(title, artist) {
    if (!("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title,
        artist: artist || "Penal Studio Pro",
        album: "Derecho Penal II · UAGRM",
        artwork: [
          { src: "./assets/icon-512.png", sizes: "512x512", type: "image/png" },
        ],
      });
    } catch {}
  }
  if ("mediaSession" in navigator) {
    try {
      navigator.mediaSession.setActionHandler("play", () => audio.play());
      navigator.mediaSession.setActionHandler("pause", () => audio.pause());
      navigator.mediaSession.setActionHandler("stop", () => {
        audio.pause();
        audio.currentTime = 0;
      });
    } catch {}
  }

  const baseOpenTranscript = openTranscript;
  openTranscript = function (id) {
    baseOpenTranscript(id);
    const m = MEDIA.find((x) => x.id === id);
    if (!m) return;
    const heading = $(".heading", main);
    if (m.chapters && m.chapters.length) {
      const html = `<div class="row" style="margin:12px 0">${m.chapters.map((c) => `<button class="quiet" onclick="psSeek(${Number(c.t) || 0})">${fmtStamp(c.t)} · ${e(c.title)}</button>`).join("")}</div>`;
      if (heading) heading.insertAdjacentHTML("afterend", html);
    }
    const row = $(".row", main);
    if (row)
      row.insertAdjacentHTML(
        "beforeend",
        `<button class="secondary" onclick="psDownloadTranscript('${e(id)}')">Descargar guion</button>`,
      );
  };

  function seekAudio(t) {
    try {
      const p = $("#audio");
      if (!p) return;
      p.currentTime = Math.max(0, Number(t) || 0);
      p.play().catch(() => {});
    } catch {}
  }

  function downloadTranscript(id) {
    const m = MEDIA.find((x) => x.id === id);
    if (!m) return;
    const text =
      `${m.title}\n${m.sub}\n\n` +
      m.lines.map((l) => `${l[0]}: ${l[1]}`).join("\n\n");
    const url = URL.createObjectURL(
      new Blob([text], { type: "text/plain;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = `Penal-${id}-guion.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // ---------------------------------------------------------------------------
  // 9. Acentos, léxico y panel de voz
  // ---------------------------------------------------------------------------
  speechText = speechTextV2;

  function testLegalVoice() {
    sayToggle("testLegal", [
      {
        text: "Artículo doscientos cincuenta y dos bis: asesinato. La pena es de treinta años sin indulto.",
      },
      {
        text: "Artículo doscientos ochenta y uno quínquies. Bien jurídico: vida, integridad y dignidad.",
        alt: true,
      },
      {
        text: "Código Penal, Constitución Política del Estado y Sentencia Constitucional Plurinacional.",
      },
    ]);
  }

  const baseVoicePanel = voicePanel;
  voicePanel = function () {
    const oldExtra = $("#ps-voice-extra");
    if (oldExtra) oldExtra.remove();
    const extra = `<section class="section rule" id="ps-voice-extra" style="padding-top:18px"><h3>Pronunciación jurídica</h3><p class="note">Léxico para artículos, penas, siglas y latinismos. Prueba la frase con la voz seleccionada antes de escuchar un guion largo.</p><div class="row"><button class="secondary" onclick="psTestLegalVoice()">Probar frase jurídica</button><button class="quiet" onclick="psToggleLexicon()">Ver léxico</button></div><div id="ps-lexicon" hidden><div class="chips" style="margin-top:10px">${LEXICON.map(([a, b]) => `<span class="chip">${e(a)} → ${e(b)}</span>`).join("")}</div></div><details><summary>Matriz de acentos</summary><div class="chips" style="margin-top:10px">${ACCENTS.map(([code, name, use]) => `<span class="chip">${e(code)} · ${e(name)} · ${e(use)}</span>`).join("")}</div><p class="note">La disponibilidad depende de las voces instaladas en el navegador. Si no existe la variante exacta, la app usa la más cercana y lo advierte; no promete un acento que el sistema no ofrece.</p></details></section>`;
    return baseVoicePanel() + extra;
  };

  function toggleLexicon() {
    const el = $("#ps-lexicon");
    if (el) el.hidden = !el.hidden;
  }

  // ---------------------------------------------------------------------------
  // 10. Plan, inicio y resultados
  // ---------------------------------------------------------------------------
  const basePlan = plan;
  plan = function () {
    basePlan();
    const first = $(".section", main);
    const html =
      reviewSnippet() +
      `<p class="note">Fechas de referencia: 1 y 2 de diciembre. Ajusta el cronograma a tu examen real.</p>`;
    if (first) first.insertAdjacentHTML("beforebegin", html);
    else main.insertAdjacentHTML("beforeend", html);
  };

  const baseHome = home;
  home = function () {
    baseHome();
    const due = dueArticles();
    if (due.length) {
      const snippet = `<section class="section"><div class="sectionhead"><h2>Repaso de hoy</h2><button class="quiet" onclick="go('plan')">Ver todo</button></div>${due
        .slice(0, 3)
        .map(
          ({ a, v }) =>
            `<div class="item"><div><h3>Art. ${e(a.id)} · ${e(a.title)}</h3><small>Vence ${e(v.due)}</small></div><button class="quiet" onclick="article('${e(a.id)}')">Repasar ›</button></div>`,
        )
        .join("")}</section>`;
      const note = $(".page-note", main);
      if (note) note.insertAdjacentHTML("beforebegin", snippet);
      else main.insertAdjacentHTML("beforeend", snippet);
    }
  };

  function auditStats() {
    const total = DATA.length;
    const analysis = DATA.filter((a) => a.extra && !a.synthetic).length;
    const synthetic = DATA.filter((a) => a.synthetic).length;
    const verified = DATA.filter((a) => a.verified).length;
    return { total, analysis, synthetic, verified };
  }

  const baseResults = results;
  results = function () {
    baseResults();
    const st = auditStats();
    const oral = S.scores.filter((x) => x.kind === "oral");
    const vis = S.scores.filter((x) => x.kind === "visual");
    const mastery = Object.values(S.mastery || {}).map((m) => m.last || 0);
    const masteryAvg = mastery.length
      ? Math.round(mastery.reduce((a, b) => a + b, 0) / mastery.length)
      : 0;
    const section = `<section class="section rule" style="padding-top:20px"><h2>Contenido y mantenimiento</h2><div class="stats"><div><strong>${st.total}</strong><small>Artículos</small></div><div><strong>${st.analysis}</strong><small>Con análisis</small></div><div><strong>${st.synthetic}</strong><small>Síntesis de apoyo</small></div><div><strong>${st.verified}</strong><small>Verificados</small></div></div><p class="note">Versión ${APP_VERSION} · contenido ${CONTENT_VERSION} · maestría media ${masteryAvg}% · ${oral.length + vis.length} respuestas guardadas.</p><details><summary>Novedades de esta versión</summary>${CHANGELOG.map((c) => `<p><strong>${c.version}</strong> · ${c.date}</p>${c.items.map((i) => `<p>· ${e(i)}</p>`).join("")}`).join("")}</details><details><summary>Copias de seguridad locales</summary><p class="note">Se conservan las últimas 7 copias en IndexedDB. También puedes exportar un JSON v2.</p><div class="row"><button class="secondary" onclick="psBackupNow()">Crear copia</button><button class="quiet" onclick="psRestoreLatest()">Restaurar última</button><button class="quiet" onclick="psListBackups()">Ver copias</button></div><div id="ps-backup-list"><p class="muted">Pulsa «Ver copias» para consultar.</p></div></details><details><summary>Verificación legal</summary><p class="note">Las fichas conservan la fuente y la advertencia de verificación. Las síntesis de apoyo se generan a partir del concepto y la pena; no sustituyen el análisis doctrinal ni certifican la vigencia. Revisa siempre la fuente oficial antes de memorizar una pena.</p></details><div class="row" style="margin-top:14px"><button class="secondary" onclick="psInstall()">Instalar app</button><button class="quiet" onclick="psUpdateApp()">Buscar actualización</button></div></section>`;
    main.insertAdjacentHTML("beforeend", section);
    psListBackups();
  };

  // ---------------------------------------------------------------------------
  // 11. Exportación/importación v2
  // ---------------------------------------------------------------------------
  function checksum(str) {
    let h = 5381;
    for (let i = 0; i < str.length; i++)
      h = ((h << 5) + h + str.charCodeAt(i)) | 0;
    return (h >>> 0).toString(16);
  }

  exportData = function () {
    const payload = {
      ...S,
      exportMeta: {
        appVersion: APP_VERSION,
        contentVersion: CONTENT_VERSION,
        schemaVersion: 2,
        exportedAt: new Date().toISOString(),
        checksum: "",
      },
    };
    payload.exportMeta.checksum = checksum(
      JSON.stringify({
        ...payload,
        exportMeta: { ...payload.exportMeta, checksum: "" },
      }),
    );
    const u = URL.createObjectURL(
      new Blob([JSON.stringify(payload, null, 2)], {
        type: "application/json",
      }),
    );
    const a = document.createElement("a");
    a.href = u;
    a.download = `Penal-progreso-v2-${todayISO()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
  };

  importData = async function (input) {
    try {
      if (!input.files || !input.files[0]) return;
      const x = JSON.parse(await input.files[0].text());
      if (!x || !Array.isArray(x.scores) || !x.tasks || !x.listened || !x.notes)
        throw Error("Formato inválido");
      if (x.exportMeta && x.exportMeta.checksum) {
        const expected = checksum(
          JSON.stringify({
            ...x,
            exportMeta: { ...x.exportMeta, checksum: "" },
          }),
        );
        if (expected !== x.exportMeta.checksum)
          flash(
            "La copia se importó, pero el checksum no coincide. Revisa el archivo.",
          );
      }
      x.scores = x.scores.filter(
        (r) =>
          r &&
          typeof r.id === "string" &&
          get(r.id) &&
          (r.kind === "oral" || r.kind === "visual") &&
          Number.isFinite(+r.score),
      );
      S = { ...S, ...x };
      migrateState();
      document.body.classList.toggle("dark", !!S.dark);
      save();
      results();
      flash("Progreso v2 importado.");
    } catch {
      alert("No se pudo leer un archivo de progreso válido.");
    } finally {
      input.value = "";
    }
  };

  resetData = function () {
    if (
      !confirm(
        "¿Borrar todo el progreso, resultados y apuntes de este navegador? Esta acción no se puede deshacer. Exporta una copia antes si la necesitas.",
      )
    )
      return;
    S = {
      tasks: {},
      listened: {},
      scores: [],
      notes: {},
      noteHistory: {},
      srs: {},
      mastery: {},
      flags: S.flags,
      dark: S.dark,
      prefs: S.prefs,
      schemaVersion: 2,
      appVersion: APP_VERSION,
      contentVersion: CONTENT_VERSION,
      createdAt: new Date().toISOString(),
      migrations: [
        { from: 1, to: 2, at: new Date().toISOString(), app: APP_VERSION },
      ],
    };
    session = null;
    visual = null;
    save();
    results();
    flash("Progreso borrado.");
  };

  // ---------------------------------------------------------------------------
  // 12. PWA, instalación y actualización
  // ---------------------------------------------------------------------------
  let deferredPrompt = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
  });

  function installApp() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.finally(() => {
        deferredPrompt = null;
      });
      return;
    }
    flash(
      "Para instalar: menú del navegador › Instalar app / Añadir a pantalla de inicio.",
    );
  }

  function updateApp() {
    if (!("serviceWorker" in navigator))
      return flash("Este navegador no admite actualización offline.");
    navigator.serviceWorker.getRegistration().then((reg) => {
      if (!reg) return flash("Service worker no registrado.");
      reg.update();
      flash("Buscando actualización…");
    });
  }

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker
      .register("./sw.js")
      .then((reg) => {
        reg.addEventListener("updatefound", () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener("statechange", () => {
            if (
              nw.state === "installed" &&
              navigator.serviceWorker.controller
            ) {
              flash("Nueva versión disponible. Recarga para actualizar.");
            }
          });
        });
      })
      .catch(() => {});
  }

  async function listBackups() {
    const el = $("#ps-backup-list");
    if (!el) return;
    try {
      const db = await backupDB();
      const all = await new Promise((resolve, reject) => {
        const tx = db.transaction("snapshots", "readonly");
        const req = tx.objectStore("snapshots").getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
      db.close();
      const sorted = all.sort((a, b) => b.at.localeCompare(a.at));
      el.innerHTML = sorted.length
        ? sorted
            .map(
              (b) =>
                `<div class="item"><div><h3>${e(new Date(b.at).toLocaleString("es-BO"))}</h3><small>${e(b.reason || "manual")} · ${Object.keys(b.state?.scores || []).length} respuestas</small></div><button class="quiet" onclick="psRestoreBackup('${e(b.at)}')">Restaurar</button></div>`,
            )
            .join("")
        : '<p class="muted">Aún no hay copias locales.</p>';
    } catch {
      el.innerHTML =
        '<p class="note">No se pudieron leer las copias en este navegador.</p>';
    }
  }

  async function restoreBackup(at) {
    try {
      const db = await backupDB();
      const b = await new Promise((resolve, reject) => {
        const tx = db.transaction("snapshots", "readonly");
        const req = tx.objectStore("snapshots").get(at);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
      db.close();
      if (!b || !b.state) return flash("Copia no encontrada.");
      if (
        !confirm(
          `¿Restaurar la copia del ${new Date(b.at).toLocaleString("es-BO")}?`,
        )
      )
        return;
      S = { ...S, ...b.state };
      migrateState();
      save();
      document.body.classList.toggle("dark", !!S.dark);
      go("home");
      flash("Copia restaurada.");
    } catch {
      flash("No se pudo restaurar la copia.");
    }
  }

  // ---------------------------------------------------------------------------
  // 13. Accesibilidad y mejoras de navegación (sin cambios visuales)
  // ---------------------------------------------------------------------------
  function enhanceA11y() {
    $$(".nav button").forEach((b) => {
      if (b.classList.contains("active"))
        b.setAttribute("aria-current", "page");
    });
    $$(".progress").forEach((p) => {
      const i = p.querySelector("i");
      const width = i ? parseFloat(i.style.width) || 0 : 0;
      p.setAttribute("role", "progressbar");
      p.setAttribute("aria-valuemin", "0");
      p.setAttribute("aria-valuemax", "100");
      p.setAttribute("aria-valuenow", String(Math.round(width)));
    });
    const h1 = $("h1", main);
    if (h1) {
      h1.setAttribute("tabindex", "-1");
    }
  }

  const baseGo = go;
  go = function (p) {
    baseGo(p);
    document.title = `Penal · ${menu.find((x) => x[0] === p)?.[1] || "Studio"}`;
    enhanceA11y();
  };

  // ---------------------------------------------------------------------------
  // 14. API para los onclick existentes
  // ---------------------------------------------------------------------------
  Object.assign(window, {
    psReadSummary: readSummary,
    psCopySummary: copySummary,
    psRestoreNote: restoreNote,
    psReview: function (id, q) {
      scheduleQuality(id, q);
      flash(q >= 3 ? "Repaso programado." : "Se repetirá mañana.");
      if (page === "plan") plan();
      else if (page === "home") home();
    },
    psBackupNow: async function () {
      const r = await backupNow("manual");
      flash(
        r.ok ? "Copia local creada." : `No se pudo crear la copia: ${r.error}`,
      );
      if (page === "results") results();
    },
    psRestoreLatest: restoreLatest,
    psRestoreBackup: restoreBackup,
    psListBackups: listBackups,
    psInstall: installApp,
    psUpdateApp: updateApp,
    psToggleLexicon: toggleLexicon,
    psTestLegalVoice: testLegalVoice,
    psSeek: seekAudio,
    psDownloadTranscript: downloadTranscript,
    psPlayExtended: playExtended,
    openExtended,
    psAudio: audio,
  });

  // Re-render de la página actual para aplicar los wrappers si ya estaba abierta.
  if (page === "home") {
    home();
    enhanceA11y();
  }
  if (document.body.classList.contains("dark"))
    document.body.classList.add("dark");
  setTimeout(() => {
    if (Date.now() - lastBackupAt > DAY_MS) backupNow("load");
  }, 3000);
})();
