const DATA = __DATA__,
  MEDIA = __MEDIA__,
  ICONS = {
    house:
      '<svg class="icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M575.8 255.5c0 18-15 32.1-32 32.1l-32 0 .7 160.2c0 2.7-.2 5.4-.5 8.1l0 16.2c0 22.1-17.9 40-40 40l-16 0c-1.1 0-2.2 0-3.3-.1c-1.4 .1-2.8 .1-4.2 .1L416 512l-24 0c-22.1 0-40-17.9-40-40l0-24 0-64c0-17.7-14.3-32-32-32l-64 0c-17.7 0-32 14.3-32 32l0 64 0 24c0 22.1-17.9 40-40 40l-24 0-31.9 0c-1.5 0-3-.1-4.5-.2c-1.2 .1-2.4 .2-3.6 .2l-16 0c-22.1 0-40-17.9-40-40l0-112c0-.9 0-1.9 .1-2.8l0-69.7-32 0c-18 0-32-14-32-32.1c0-9 3-17 10-24L266.4 8c7-7 15-8 22-8s15 2 21 7L564.8 231.5c8 7 12 15 11 24z"/></svg>',
    "calendar-days":
      '<svg class="icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M128 0c17.7 0 32 14.3 32 32l0 32 128 0 0-32c0-17.7 14.3-32 32-32s32 14.3 32 32l0 32 48 0c26.5 0 48 21.5 48 48l0 48L0 160l0-48C0 85.5 21.5 64 48 64l48 0 0-32c0-17.7 14.3-32 32-32zM0 192l448 0 0 272c0 26.5-21.5 48-48 48L48 512c-26.5 0-48-21.5-48-48L0 192zm64 80l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm128 0l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm144-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM64 400l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm144-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zm112 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16z"/></svg>',
    "book-open":
      '<svg class="icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M249.6 471.5c10.8 3.8 22.4-4.1 22.4-15.5l0-377.4c0-4.2-1.6-8.4-5-11C247.4 52 202.4 32 144 32C93.5 32 46.3 45.3 18.1 56.1C6.8 60.5 0 71.7 0 83.8L0 454.1c0 11.9 12.8 20.2 24.1 16.5C55.6 460.1 105.5 448 144 448c33.9 0 79 14 105.6 23.5zm76.8 0C353 462 398.1 448 432 448c38.5 0 88.4 12.1 119.9 22.6c11.3 3.8 24.1-4.6 24.1-16.5l0-370.3c0-12.1-6.8-23.3-18.1-27.6C529.7 45.3 482.5 32 432 32c-58.4 0-103.4 20-123 35.6c-3.3 2.6-5 6.8-5 11L304 456c0 11.4 11.7 19.3 22.4 15.5z"/></svg>',
    headphones:
      '<svg class="icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M256 80C149.9 80 62.4 159.4 49.6 262c9.4-3.8 19.6-6 30.4-6c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48c-44.2 0-80-35.8-80-80l0-16 0-48 0-48C0 146.6 114.6 32 256 32s256 114.6 256 256l0 48 0 48 0 16c0 44.2-35.8 80-80 80c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48c10.8 0 21 2.1 30.4 6C449.6 159.4 362.1 80 256 80z"/></svg>',
    microphone:
      '<svg class="icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><path d="M192 0C139 0 96 43 96 96l0 160c0 53 43 96 96 96s96-43 96-96l0-160c0-53-43-96-96-96zM64 216c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 40c0 89.1 66.2 162.7 152 174.4l0 33.6-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l72 0 72 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-33.6c85.8-11.7 152-85.3 152-174.4l0-40c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 40c0 70.7-57.3 128-128 128s-128-57.3-128-128l0-40z"/></svg>',
    "diagram-project":
      '<svg class="icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M0 80C0 53.5 21.5 32 48 32l96 0c26.5 0 48 21.5 48 48l0 16 192 0 0-16c0-26.5 21.5-48 48-48l96 0c26.5 0 48 21.5 48 48l0 96c0 26.5-21.5 48-48 48l-96 0c-26.5 0-48-21.5-48-48l0-16-192 0 0 16c0 1.7-.1 3.4-.3 5L272 288l96 0c26.5 0 48 21.5 48 48l0 96c0 26.5-21.5 48-48 48l-96 0c-26.5 0-48-21.5-48-48l0-96c0-1.7 .1-3.4 .3-5L144 224l-96 0c-26.5 0-48-21.5-48-48L0 80z"/></svg>',
    "chart-column":
      '<svg class="icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M32 32c17.7 0 32 14.3 32 32l0 336c0 8.8 7.2 16 16 16l400 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L80 480c-44.2 0-80-35.8-80-80L0 64C0 46.3 14.3 32 32 32zM160 224c17.7 0 32 14.3 32 32l0 64c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32zm128-64l0 160c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160c0-17.7 14.3-32 32-32s32 14.3 32 32zm64 32c17.7 0 32 14.3 32 32l0 96c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-96c0-17.7 14.3-32 32-32zM480 96l0 224c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-224c0-17.7 14.3-32 32-32s32 14.3 32 32z"/></svg>',
    play: '<svg class="icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><path d="M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80L0 432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z"/></svg>',
    "volume-high":
      '<svg class="icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512"><path d="M533.6 32.5C598.5 85.2 640 165.8 640 256s-41.5 170.7-106.4 223.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C557.5 398.2 592 331.2 592 256s-34.5-142.2-88.7-186.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM473.1 107c43.2 35.2 70.9 88.9 70.9 149s-27.7 113.8-70.9 149c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C475.3 341.3 496 301.1 496 256s-20.7-85.3-53.2-111.8c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zm-60.5 74.5C434.1 199.1 448 225.9 448 256s-13.9 56.9-35.4 74.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C393.1 284.4 400 271 400 256s-6.9-28.4-17.7-37.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM301.1 34.8C312.6 40 320 51.4 320 64l0 384c0 12.6-7.4 24-18.9 29.2s-25 3.1-34.4-5.3L131.8 352 64 352c-35.3 0-64-28.7-64-64l0-64c0-35.3 28.7-64 64-64l67.8 0L266.7 40.1c9.4-8.4 22.9-10.4 34.4-5.3z"/></svg>',
  };
const groups = [
    "Vida, integridad y dignidad",
    "Honor",
    "Libertad",
    "Libertad sexual",
    "Propiedad",
  ],
  ranges = ["251–281 Nonies", "282–290", "291–307", "308–325", "326–344"];
const excluded = new Set([
  "256",
  "275",
  "276",
  "281 Ter",
  "281 Quater",
  "308 Ter",
  "311",
  "314",
  "315",
  "316",
  "317",
  "324",
]);
const bank = DATA.filter((a) => !excluded.has(a.id) && a.extra),
  get = (id) => DATA.find((a) => a.id === id),
  e = (x) =>
    String(x ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    ),
  norm = (x) =>
    String(x)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase(),
  shuffle = (x) => {
    let y = [...x];
    for (let i = y.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      [y[i], y[j]] = [y[j], y[i]];
    }
    return y;
  };
const menu = [
  ["home", "Hoy", "house"],
  ["plan", "Cronograma", "calendar-days"],
  ["library", "Código", "book-open"],
  ["listen", "Escuchar", "headphones"],
  ["studio", "Estudio de voz", "headphones"],
  ["oral", "Examen oral", "microphone"],
  ["visual", "Examen visual", "diagram-project"],
  ["results", "Resultados", "chart-column"],
];
const storage = "penal_studio6";
let S = { tasks: {}, listened: {}, scores: [], notes: {}, dark: false };
try {
  const v = JSON.parse(localStorage.getItem(storage));
  if (v) S = { ...S, ...v };
} catch {}
let storageOK = true;
try {
  localStorage.setItem(storage + "_t", "1");
  storageOK = localStorage.getItem(storage + "_t") === "1";
  localStorage.removeItem(storage + "_t");
} catch {
  storageOK = false;
}
function save() {
  try {
    localStorage.setItem(storage, JSON.stringify(S));
  } catch {}
}
document.body.classList.toggle("dark", S.dark);
function toggleDark() {
  S.dark = !S.dark;
  document.body.classList.toggle("dark", S.dark);
  save();
}
const tasks = [
  ["Mar 1", "08:30–09:45", "Vida, integridad y dignidad", 0],
  ["Mar 1", "10:00–10:40", "Honor", 1],
  ["Mar 1", "10:55–12:00", "Libertad", 2],
  ["Mar 1", "14:00–15:00", "Libertad sexual", 3],
  ["Mar 1", "15:15–16:30", "Propiedad", 4],
  ["Mar 1", "17:00–17:40", "Examen visual", -2],
  ["Mar 1", "19:00–19:45", "Examen oral mixto", -3],
  ["Mar 1", "20:00–20:30", "Corregir errores y descansar", -4],
  ["Mié 2", "08:00–08:40", "Repasar temas débiles", -4],
  ["Mié 2", "09:00–09:40", "Simulacro oral final", -3],
  ["Mié 2", "Antes de rendir", "Repaso breve y descanso", -4],
];
let page = "home",
  g = -1,
  search = "",
  mediaType = "all",
  currentAudio = null,
  session = null,
  visual = null,
  clock = null;
const main = document.querySelector("#main");
function icon(n) {
  return ICONS[n] || "";
}
function head(t, d = "") {
  return `<div class="heading"><h1>${e(t)}</h1>${d ? `<p>${e(d)}</p>` : ""}</div>`;
}
function go(p) {
  clearInterval(clock);
  pausedAt = null;
  stopSpeech();
  dictStop();
  page = p;
  document.querySelector("#crumb").textContent =
    "Estudio / " + (menu.find((x) => x[0] === p)?.[1] || "Lectura");
  document.querySelector("#nav").innerHTML = menu
    .map(
      (x) =>
        `<button class="${p === x[0] ? "active" : ""}" onclick="go('${x[0]}')">${icon(x[2])}${x[1]}</button>`,
    )
    .join("");
  render();
  window.scrollTo(0, 0);
}
function render() {
  (
    ({
      home,
      plan,
      library,
      listen,
      studio: studioPage,
      oral,
      visual: visualPage,
      results,
    })[page] || home
  )();
}
function groupSelect(id, value, change) {
  return `<select id="${id}" class="field" onchange="${change}"><option value="-1" ${value === -1 ? "selected" : ""}>Todos los temas</option>${groups.map((x, i) => `<option value="${i}" ${i === value ? "selected" : ""}>${e(x)}</option>`).join("")}</select>`;
}
const progress = () =>
  Math.round(
    (Object.values(S.tasks).filter(Boolean).length / tasks.length) * 100,
  );
const scoreAvg = (xs) =>
  xs.length ? Math.round(xs.reduce((a, b) => a + b.score, 0) / xs.length) : 0;
const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
function home() {
  const next = tasks.findIndex((_, i) => !S.tasks[i]);
  main.innerHTML = `<div class="lead"><div class="label">${e(todayLabel())} · UAGRM</div><h1>${e(examText())}</h1><p class="muted">Estudia los artículos 251–344, escucha los temas y practica cómo defenderlos oralmente ante el docente.</p><div class="row" style="margin-top:20px"><button class="primary" onclick="go('oral')">Practicar examen oral</button><button class="quiet" onclick="go('listen')">${icon("headphones")} Escuchar temas</button></div></div><div class="stats"><div><strong>${progress()}%</strong><small>Cronograma</small></div><div><strong>${S.scores.length}</strong><small>Respuestas evaluadas</small></div><div><strong>${MEDIA.filter((m) => S.listened[m.id]).length}/${MEDIA.length}</strong><small>Audios terminados</small></div></div><div class="split"><div><section class="section"><div class="sectionhead"><h2>Continuar estudiando</h2><button class="quiet" onclick="go('plan')">Ver plan</button></div>${next >= 0 ? `<div class="item"><div><small>${e(tasks[next][1])}</small><h3>${e(tasks[next][2])}</h3></div><button class="primary" onclick="taskOpen(${next})">Comenzar</button></div>` : "<p>Plan completado. Repasa tus errores.</p>"}${groups.map((x, i) => `<div class="item"><div><h3>${e(x)}</h3><small>Arts. ${ranges[i]}</small></div><button class="quiet" onclick="openGroup(${i})">Abrir ›</button></div>`).join("")}</section></div><div><section class="section"><div class="sectionhead"><h2>Para escuchar</h2></div>${MEDIA.slice(0, 3).map(episode).join("")}<button class="quiet" onclick="go('listen')">Todos los episodios ›</button></section><section class="section"><h2>Tu método</h2><p class="muted">Escucha un tema. Cierra el material. Explícalo en voz alta. Corrige lo que te faltó.</p><button class="quiet" onclick="go('visual')">Practicar con diagramas ›</button></section></div></div>${!storageOK || location.protocol === "content:" ? `<p class="note" style="border:1px solid var(--bad);padding:10px 12px;border-radius:10px"><strong>Tu progreso puede no guardarse.</strong> La app se abrió desde otra aplicación (por ejemplo WhatsApp). Guarda el archivo en Descargas y ábrelo desde Archivos con Chrome, o exporta tu progreso en Resultados antes de cerrar.</p>` : ""}<p class="page-note">Material académico de repaso. Las fichas conservan sus advertencias de verificación. Esta actualización se centra en voz y funcionamiento, no certifica la vigencia de todos los artículos.</p>`;
}
function taskOpen(i) {
  let a = tasks[i][3];
  if (a >= 0) {
    openGroup(a);
  } else go(a === -2 ? "visual" : a === -3 ? "oral" : "results");
}
function plan() {
  main.innerHTML =
    head(
      "Cronograma",
      "Horario sugerido para preparar el examen oral del miércoles 2. No presupone una hora de examen.",
    ) +
    `<div class="row between"><strong>${Object.values(S.tasks).filter(Boolean).length} de ${tasks.length} sesiones</strong><small>${progress()}%</small></div><div class="progress"><i style="width:${progress()}%"></i></div>` +
    ["Mar 1", "Mié 2"]
      .map(
        (d) =>
          `<section class="section"><h2>${d === "Mar 1" ? "Martes 1 · Comprensión" : "Miércoles 2 · Consolidación"}</h2>${tasks.map((a, i) => (a[0] === d ? `<div class="item"><label class="row" style="flex-wrap:nowrap"><input type="checkbox" ${S.tasks[i] ? "checked" : ""} onchange="S.tasks[${i}]=this.checked;save();plan()"><div><small>${e(a[1])}</small><h3 class="${S.tasks[i] ? "done" : ""}">${e(a[2])}</h3></div></label><button class="quiet" onclick="taskOpen(${i})">Abrir ›</button></div>` : "")).join("")}</section>`,
      )
      .join("");
}
function openGroup(i) {
  g = i;
  search = "";
  go("library");
}
function library() {
  main.innerHTML =
    head(
      "Código Penal",
      "Biblioteca de 127 disposiciones. Explora por artículo o capítulo, sin tarjetas repetitivas.",
    ) +
    `<div class="row"><input class="field" id="search" style="flex:1;min-width:180px" type="search" placeholder="Buscar artículo o delito" value="${e(search)}" oninput="search=this.value;listArticles()">${groupSelect("libgroup", g, "g=+this.value;listArticles()")}</div><div id="articlelist" class="section"></div>`;
  listArticles();
}
function listArticles() {
  let q = norm(search);
  let a = DATA.filter(
    (a) =>
      (g < 0 || a.group === g) &&
      norm(a.id + " " + a.title + " " + a.concept).includes(q),
  );
  document.querySelector("#articlelist").innerHTML =
    `<small>${a.length} disposiciones</small>` +
    a
      .map(
        (a) =>
          `<div class="article"><div class="number">${e(a.id)}</div><div><h3>${e(a.title)}</h3><small>${a.extra ? "Análisis doctrinal" : "Síntesis / disposición"}</small></div><button class="quiet" onclick="article('${e(a.id)}')">Leer ›</button></div>`,
      )
      .join("");
}
function article(id) {
  let a = get(id);
  if (!a) return;
  stopSpeech();
  let k = DATA.indexOf(a),
    prev = DATA[k - 1],
    nx = DATA[k + 1];
  main.innerHTML = `<div class="row between"><button class="quiet" onclick="go('library')">‹ Código Penal</button>${sayBtn("art", "Escuchar ficha", `readArticle('${e(a.id)}')`)}</div><div class="section"><div class="label">ARTÍCULO ${e(a.id)}</div><h1>${e(a.title)}</h1><p>${e(a.concept)}</p><dl class="detail-grid"><dt>Bien jurídico (bloque)</dt><dd>${e(groups[a.group])}</dd>${a.extra ? `<dt>Elemento objetivo</dt><dd>${e(a.extra[0])}</dd><dt>Elemento subjetivo</dt><dd>${e(a.extra[1])}</dd><dt>Doctrina</dt><dd>${e(a.extra[2])}</dd>` : ""}<dt>Pena de referencia</dt><dd>${e(a.penalty)}</dd><dt>Verificación</dt><dd>${a.checkedNow ? "Contrastado en la versión anterior." : "Pendiente de nueva verificación individual."} <a href="${e(a.source)}" target="_blank" rel="noopener">Consultar fuente</a></dd></dl>${a.extra ? `<h2>Prepárate para responder</h2><p>${e(a.extra[3])}</p><details><summary>Respuesta orientativa</summary><p>${e(a.extra[4])}</p></details><div class="row" style="margin-top:20px"><button class="primary" onclick="startOral('${e(a.id)}')">Practicar este artículo</button></div>` : ""}</div><div class="section"><h2>Mis apuntes</h2><textarea class="field" oninput="S.notes['${e(a.id)}']=this.value;save()" placeholder="Escribe tu propia explicación">${e(S.notes[a.id] || "")}</textarea></div><div class="row between rule" style="padding-top:14px">${prev ? `<button class="quiet" onclick="article('${e(prev.id)}')">‹ Art. ${e(prev.id)}</button>` : "<span></span>"}${nx ? `<button class="quiet" onclick="article('${e(nx.id)}')">Art. ${e(nx.id)} ›</button>` : ""}</div>`;
  window.scrollTo(0, 0);
}
function episode(m) {
  return `<div class="item episode"><div class="cover g${m.group}" aria-hidden="true">${m.id}</div><div><h3>${e(m.title)}</h3><small>${e(m.sub)} · ${hasPremium(m) ? "Neuronal disponible" : fmt(m.duration) + " MP3 original"}${S.listened[m.id] ? " · Escuchado" : ""}</small><button class="quiet" style="padding:3px 0" onclick="openTranscript('${m.id}')">Ver guion</button></div><button class="play" aria-label="Reproducir ${e(m.title)}" onclick="play('${m.id}')">${icon("play")}</button></div>`;
}
function listen() {
  let x = MEDIA.filter((m) => mediaType === "all" || m.type === mediaType);
  main.innerHTML =
    head("Escuchar", "Podcasts y exposiciones · Español latinoamericano") +
    `<div class="seg">${[
      ["all", "Todo"],
      ["podcast", "Podcasts"],
      ["talk", "Exposiciones"],
    ]
      .map(
        (t) =>
          `<button class="${t[0] === mediaType ? "active" : ""}" onclick="mediaType='${t[0]}';listen()">${t[1]}</button>`,
      )
      .join(
        "",
      )}</div><div class="row" style="margin-top:12px"><small>Motor de reproducción</small><div class="seg">${[
      ["auto", "Automático"],
      ["voz", "Voz del dispositivo"],
      ["mp3", "MP3 incluido"],
    ]
      .map(
        (t) =>
          `<button class="${P().audioMode === t[0] ? "active" : ""}" onclick="setPref('audioMode','${t[0]}');listen()">${t[1]}</button>`,
      )
      .join(
        "",
      )}</div></div><div class="section">${x.map(episode).join("")}</div><p class="note">Automático: audio neuronal incorporado si está disponible; si no, lectura con las voces instaladas. El MP3 original sigue disponible como respaldo y puede sonar robótico. Las narraciones son sintéticas, no grabaciones reales del docente.</p><button class="secondary" onclick="go('studio')">Abrir estudio de voz ›</button>${voicePanel()}`;
}
const audio = document.querySelector("#audio");
let premium = {};
function hasPremium(m) {
  return Boolean(premium[m.id] || m.neural);
}
function play(id, forceMp3 = false) {
  let m = MEDIA.find((x) => x.id === id);
  if (!m) return;
  loadVoices();
  let mode = P().audioMode;
  stopSpeech();
  audio.pause();
  currentAudio = id;
  if (
    !forceMp3 &&
    mode !== "mp3" &&
    !(mode === "auto" && hasPremium(m)) &&
    TTS &&
    (voices.length || mode === "voz")
  ) {
    openTranscript(id);
    readTranscript(id, true);
    return;
  }
  document.querySelector("#player").hidden = false;
  document.querySelector("#playcover").textContent = m.id;
  document.querySelector("#playcover").className = "cover g" + m.group;
  document.querySelector("#playing").textContent = m.title;
  document.querySelector("#playsub").textContent =
    hasPremium(m) && !forceMp3 && mode !== "mp3"
      ? "Audio neuronal"
      : "MP3 original";
  audio.src =
    hasPremium(m) && !forceMp3 && mode !== "mp3" ? premiumURL(m) : audioURL(m);
  audio.playbackRate = P().rate;
  audio
    .play()
    .catch(() =>
      flash(
        "Pulsa reproducir en el reproductor. Si el archivo no abre, prueba otro motor.",
      ),
    );
}
function markListened() {
  if (currentAudio && !S.listened[currentAudio]) {
    S.listened[currentAudio] = true;
    save();
    if (page === "listen" && document.querySelector(".seg")) listen();
    if (page === "home") home();
  }
}
audio.addEventListener("ended", markListened);
audio.addEventListener("error", () =>
  flash("No se pudo cargar el audio. Prueba la voz del dispositivo."),
);
audio.addEventListener("play", () => {
  if (speakKey) stopSpeech();
});
function closePlayer() {
  audio.pause();
  stopSpeech();
  document.querySelector("#player").hidden = true;
}
function openTranscript(id) {
  let m = MEDIA.find((x) => x.id === id);
  if (!m) return;
  go("listen");
  main.innerHTML = `<button class="quiet" onclick="stopSpeech();listen()">‹ Escuchar</button><div class="section">${head(m.title, m.sub)}<div class="row">${sayBtn("tr" + id, "Leer guion", `readTranscript('${id}',true)`, "primary")}<button class="secondary" onclick="pauseSpeech()">Pausa / continuar</button>${hasPremium(m) ? `<button class="secondary" onclick="playPremium('${id}')">${icon("play")} Audio neuronal</button>` : ""}<button class="secondary" onclick="play('${id}',true)">${icon("play")} MP3 original</button><a class="quiet" download="Penal-${id}.mp3" id="downloadAudio">Descargar audio</a></div>${id === "01" ? `<p class="note">Narración neuronal generada: <a target="_blank" rel="noopener" href="https://www.aidocmaker.com/g0/audio?name=e2e089f3cb4840ea992ebc542f6a396c">audio completo</a> (una sola voz).</p>` : ""}<div class="transcript">${m.lines.map((x) => `<p><strong>${e(x[0])}.</strong> ${e(x[1])}</p>`).join("")}</div><button class="quiet" onclick="openGroup(${m.group})">Consultar artículos ›</button></div>`;
  document.querySelector("#downloadAudio").href = hasPremium(m)
    ? premiumURL(m)
    : audioURL(m);
}
function playPremium(id) {
  let old = P().audioMode;
  S.prefs.audioMode = "auto";
  play(id);
  S.prefs.audioMode = old;
}
function pauseSpeech() {
  if (!TTS) return flash("No hay una lectura activa.");
  if (ANDROID) {
    if (speakKey && lastSpeak) {
      pausedAt = { ...lastSpeak };
      stopSpeech();
      flash("Lectura en pausa.");
      return;
    }
    if (pausedAt) {
      let p = pausedAt,
        off = p.idx,
        o = p.opt || {};
      pausedAt = null;
      speakQueue(p.items.slice(off), p.key, {
        onItem: o.onItem && ((k) => o.onItem(k + off)),
        onDone: o.onDone,
      });
      return;
    }
    return flash("No hay una lectura activa.");
  }
  if (!speakKey) return flash("No hay una lectura activa.");
  if (speechSynthesis.paused) speechSynthesis.resume();
  else speechSynthesis.pause();
}
function oral() {
  if (session) {
    renderOral();
    beginClock();
    return;
  }
  main.innerHTML =
    head(
      "Examen oral",
      "Responde primero sin consultar. Después contrasta tu respuesta con la pauta y califícate.",
    ) +
    `<section class="section"><h2>Configurar simulacro</h2><div class="row" style="margin:16px 0">${groupSelect("oralgroup", -1, "void 0")}<select id="oralcount" class="field"><option value="3">3 artículos</option><option value="5" selected>5 artículos</option><option value="10">10 artículos</option></select><select id="oraltime" class="field"><option value="60">60 segundos</option><option value="90" selected>90 segundos</option><option value="120">120 segundos</option><option value="180">180 segundos</option></select></div><div class="opts"><label><input type="checkbox" ${P().autoRead ? "checked" : ""} onchange="setPref('autoRead',this.checked)">Leer cada pregunta en voz alta</label><label><input type="checkbox" ${P().autoAdvance ? "checked" : ""} onchange="setPref('autoAdvance',this.checked)">Avanzar al agotarse el tiempo</label></div><button class="primary" onclick="startOral()">Iniciar tribunal</button><p class="note" style="margin-top:12px">${SRec ? "Pulsa «Dictar respuesta» y habla: tu exposición se transcribe y se califica automáticamente al ver la pauta." : "Este navegador no admite dictado por voz: escribe tu respuesta para que se califique automáticamente."}</p></section><section class="section rule" style="padding-top:22px"><h2>Qué se evalúa</h2>${[
      ["Artículo y concepto", 20],
      ["Bien jurídico y elemento objetivo", 25],
      ["Elemento subjetivo y doctrina", 25],
      ["Sanción o precisión normativa", 15],
      ["Repregunta", 15],
    ]
      .map(
        (x) =>
          `<div class="item"><span>${x[0]}</span><strong>${x[1]} pts</strong></div>`,
      )
      .join(
        "",
      )}<p class="note">Corrección automática por contenido: tu respuesta dictada o escrita se compara con los elementos de la pauta (términos clave, sinónimos, número de artículo y cifras de la pena). Puedes ajustar cada criterio antes de guardar. Las penas sin verificación reciente admiten como correcta la advertencia de verificar su vigencia.</p></section>${voicePanel()}`;
}
function startOral(id) {
  let gr = +(document.querySelector("#oralgroup")?.value ?? -1),
    n = +(document.querySelector("#oralcount")?.value ?? 5),
    time = +(document.querySelector("#oraltime")?.value ?? 90);
  let pool = id
    ? [get(id)].filter((x) => x?.extra)
    : shuffle(bank.filter((a) => gr < 0 || a.group === gr)).slice(0, n);
  if (!pool.length) return;
  session = {
    pool,
    index: 0,
    phase: 0,
    seconds: time,
    left: time,
    score: [],
    draft: "",
    reply: "",
  };
  go("oral");
  beginClock();
}
function beginClock() {
  clearInterval(clock);
  clock = setInterval(() => {
    if (page !== "oral" || !session || session.phase === 2) return;
    if (session.left <= 0) return;
    session.left = Math.max(0, session.left - 1);
    let t = document.querySelector("#clock");
    if (t) {
      t.textContent = session.left ? fmt(session.left) : "Tiempo";
      t.classList.toggle("over", session.left <= 10);
    }
    if (session.left === 0) {
      try {
        navigator.vibrate && navigator.vibrate([180, 90, 180]);
      } catch {}
      if (P().autoAdvance) {
        dictStop();
        setTimeout(() => {
          if (
            session &&
            page === "oral" &&
            session.left === 0 &&
            session.phase < 2
          )
            nextOral();
        }, 1200);
      } else flash("Se agotó el tiempo. Cierra tu idea y continúa.");
    }
  }, 1000);
}
function renderOral() {
  let s = session;
  if (!s) return oral();
  if (s.index >= s.pool.length) {
    main.innerHTML =
      head(
        "Simulacro terminado",
        "Revisa los criterios que te faltaron antes de repetir.",
      ) +
      `<div class="score-big">${scoreAvg(s.score)}<small>/100</small></div><p>${s.score.length} artículos evaluados</p><div class="section">${s.score.map((x) => `<div class="item"><div><h3>Art. ${e(x.id)} · ${e(get(x.id).title)}</h3><small>${e((x.missed || []).join(" · ") || "Todos los criterios cumplidos")}${x.auto ? " · evaluación automática" : ""}</small></div><strong>${x.score}</strong></div>`).join("")}</div><button class="primary" onclick="session=null;oral()">Nuevo simulacro</button> <button class="quiet" onclick="session=null;go('results')">Ver resultados</button>`;
    return;
  }
  let a = s.pool[s.index],
    q =
      s.phase === 1
        ? a.extra[3]
        : `Explique el artículo ${a.id}: ${a.title}. Desarrolle su concepto, elementos y doctrina.`;
  main.innerHTML = `<div class="row between"><small>TRIBUNAL · ${s.index + 1} DE ${s.pool.length} · ${s.phase === 0 ? "Desarrollo" : s.phase === 1 ? "Repregunta" : "Corrección"}</small><button class="quiet" onclick="session=null;clearInterval(clock);dictStop();stopSpeech();oral()">Terminar</button></div><div class="progress"><i style="width:${(s.index / s.pool.length) * 100}%"></i></div>${s.phase < 2 ? `<div class="section"><div class="row between"><span class="timer ${s.left <= 10 ? "over" : ""}" id="clock">${s.left ? fmt(s.left) : "Tiempo"}</span><div class="row">${sayBtn("q", "Leer pregunta", "say(document.querySelector('.question').textContent)")}<button class="quiet" id="dictBtn" onclick="dictToggle()">${icon("microphone")} Dictar respuesta</button></div></div><div class="question">${e(q)}</div><p class="muted">Habla en voz alta. Dicta o escribe tu respuesta: se calificará automáticamente al ver la pauta.</p><small class="status rec" id="recstate" aria-live="polite"></small><textarea class="field" id="oralText" oninput="oralInput(this)" placeholder="Tu respuesta (dictada o escrita)">${e(s.phase === 0 ? s.draft : s.reply)}</textarea><div class="row" style="margin-top:20px"><button class="primary" onclick="nextOral()">${s.phase === 0 ? "Responder repregunta" : "Ver pauta y evaluar"}</button></div></div>` : `<div class="section"><h1>Contrasta tu respuesta</h1><div class="answer"><h3>Art. ${e(a.id)} · ${e(a.title)}</h3><p>${e(a.concept)}</p><p><strong>Objetivo:</strong> ${e(a.extra[0])}</p><p><strong>Subjetivo:</strong> ${e(a.extra[1])}</p><p><strong>Doctrina:</strong> ${e(a.extra[2])}</p><p><strong>Pena de referencia:</strong> ${e(a.penalty)} ${a.checkedNow ? "" : "(Revisar vigencia antes de memorizar.)"}</p><p><strong>Repregunta:</strong> ${e(a.extra[4])}</p><div class="row"><a href="${e(a.source)}" target="_blank" rel="noopener">Fuente normativa</a>${sayBtn("pauta", "Escuchar pauta", "readPauta()")}</div></div>${s.draft || s.reply ? `<details><summary>Tu respuesta</summary><p>${e(s.draft)}</p><p>${e(s.reply)}</p></details>` : ""}${evalBlock(a, s)}<button class="primary" style="margin-top:18px" onclick="gradeOral()">Guardar y continuar</button></div>`}`;
  if (s.phase < 2) {
    let rk = s.index + "-" + s.phase;
    if (P().autoRead && s.readKey !== rk) {
      s.readKey = rk;
      speakQueue([{ text: q }], "q");
    }
  }
}
function nextOral() {
  if (!session) return;
  dictStop();
  stopSpeech();
  session.phase++;
  session.left = session.seconds;
  renderOral();
}
function gradeOral() {
  if (!session) return;
  stopSpeech();
  let ranges = [...document.querySelectorAll(".rubric-range")],
    checks = [...document.querySelectorAll(".rubric")],
    auto = ranges.length > 0,
    score = auto
      ? ranges.reduce((v, x) => v + +x.value, 0)
      : checks
          .filter((x) => x.checked)
          .reduce((v, x) => v + +x.dataset.value, 0),
    missed = auto
      ? ranges
          .filter((x) => +x.value < +x.dataset.w * 0.6)
          .map((x) => x.dataset.label)
      : checks.filter((x) => !x.checked).map((x) => x.dataset.label),
    a = session.pool[session.index],
    result = {
      kind: "oral",
      id: a.id,
      group: a.group,
      score: Math.max(0, Math.min(100, score)),
      missed,
      auto,
      missKeys:
        auto && session.auto
          ? [...new Set(session.auto.crit.flatMap((c) => c.miss))].slice(0, 10)
          : [],
      date: new Date().toISOString(),
    };
  S.scores.push(result);
  session.score.push(result);
  save();
  session.index++;
  session.phase = 0;
  session.left = session.seconds;
  session.draft = "";
  session.reply = "";
  session.auto = null;
  renderOral();
  window.scrollTo(0, 0);
}
const visualBank = [
  {
    type: "order",
    group: 4,
    id: "335",
    title: "Reconstruye el razonamiento de la estafa",
    prompt: "Ordena los cuatro elementos objetivos en su relación causal.",
    items: ["Engaño", "Error", "Disposición patrimonial", "Perjuicio"],
    explain:
      "La finalidad de beneficio indebido es un elemento subjetivo; no un quinto resultado cronológico.",
  },
  {
    type: "match",
    group: 1,
    id: "283",
    title: "El honor en tres conceptos",
    prompt: "Relaciona cada figura con su elemento distintivo.",
    pairs: [
      ["Difamación", "Divulgación pública y reiterada"],
      ["Calumnia", "Falsa imputación de delito"],
      ["Injuria", "Ofensa directa a la dignidad"],
    ],
    explain:
      "No toda ofensa constituye calumnia. Debe existir imputación delictiva falsa.",
  },
  {
    type: "match",
    group: 2,
    id: "299",
    title: "Libertad e intimidad",
    prompt: "Asocia el artículo con su figura.",
    pairs: [
      ["293", "Amenazas"],
      ["294", "Coacción"],
      ["298", "Allanamiento común"],
      ["299", "Allanamiento por funcionario"],
    ],
    explain: "El 299 exige la calidad funcional y las circunstancias típicas.",
  },
  {
    type: "match",
    group: 0,
    id: "260",
    title: "El elemento subjetivo",
    prompt: "Relaciona la categoría con su explicación.",
    pairs: [
      ["Dolo", "Conocimiento y voluntad"],
      ["Culpa", "Infracción del deber de cuidado"],
      ["Preterintención", "Resultado ulterior no querido y previsible"],
    ],
    explain:
      "Las tres categorías no son intercambiables; aplica los requisitos de cada norma.",
  },
  {
    type: "choice",
    group: 4,
    id: "335",
    title: "El límite entre lo civil y lo penal",
    prompt: "Un contrato incumplido, por sí solo, ¿acredita la estafa?",
    items: [
      "Sí, cualquier deuda impagada es estafa.",
      "No, deben acreditarse todos los elementos típicos.",
      "Sí, si existe un contrato escrito.",
    ],
    correct: 1,
    explain:
      "Se exige engaño penalmente relevante, error, disposición patrimonial, perjuicio y finalidad especial.",
  },
  {
    type: "match",
    group: 4,
    id: "344",
    title: "Dos figuras patrimoniales",
    prompt: "Asocia el tipo con el sujeto característico.",
    pairs: [
      ["Quiebra · 343", "Comerciante"],
      ["Alzamiento de bienes · 344", "No comerciante"],
    ],
    explain:
      "La calidad del sujeto no basta: deben acreditarse los demás requisitos legales.",
  },
  {
    type: "choice",
    group: 0,
    id: "271",
    title: "Clasificar lesiones",
    prompt: "¿Qué criterio debes considerar además de los días de incapacidad?",
    items: [
      "Las consecuencias previstas por el artículo 270.",
      "Únicamente la edad del autor.",
      "El nombre que la víctima asigna a los hechos.",
    ],
    correct: 0,
    explain:
      "Las consecuencias legales especialmente graves pueden ser decisivas independientemente de los días.",
  },
  {
    type: "match",
    group: 3,
    id: "308",
    title: "Protección jurídica reforzada",
    prompt: "Distingue las categorías normativas.",
    pairs: [
      ["Libertad sexual", "Autonomía y consentimiento válido"],
      ["Protección de menores", "Edad y garantías reforzadas"],
      ["Agravante", "Circunstancia que modifica la sanción"],
    ],
    explain:
      "Hay que distinguir tipos autónomos, agravantes y disposiciones derogadas.",
  },
  {
    type: "choice",
    group: 2,
    id: "292",
    title: "Consumación y permanencia",
    prompt: "¿Qué caracteriza al delito permanente?",
    items: [
      "La situación típica se prolonga en el tiempo.",
      "La pena siempre es perpetua.",
      "Solo se configura por culpa.",
    ],
    correct: 0,
    explain:
      "La permanencia se refiere a la duración de la situación antijurídica, no de la pena.",
  },
  {
    type: "match",
    group: 0,
    id: "281 Sexies",
    title: "Dignidad e igualdad",
    prompt: "Asocia las categorías de protección.",
    pairs: [
      ["Racismo", "Motivos raciales o étnicos típicos"],
      ["Discriminación", "Motivos discriminatorios previstos por la norma"],
      ["Denegación de auxilio", "Deber de asistencia"],
    ],
    explain: "Cada tipo exige sus elementos concretos.",
  },
  {
    type: "choice",
    group: 1,
    id: "286",
    title: "Tipos y disposiciones complementarias",
    prompt: "¿La excepción de verdad es un delito autónomo?",
    items: [
      "Sí",
      "No, regula una posible exclusión de punibilidad.",
      "Es siempre una agravante.",
    ],
    correct: 1,
    explain: "No toda disposición numerada constituye un tipo penal autónomo.",
  },
  {
    type: "match",
    group: 4,
    id: "326",
    title: "Ubica los delitos patrimoniales",
    prompt: "Relaciona los números con las denominaciones.",
    pairs: [
      ["326", "Hurto"],
      ["331", "Robo"],
      ["332", "Robo agravado"],
      ["335", "Estafa"],
    ],
    explain: "Recuerda el número, el concepto y sus elementos diferenciadores.",
  },
];
function visualPage() {
  if (visual) {
    renderVisual();
    return;
  }
  main.innerHTML =
    head(
      "Examen visual",
      "Practica relaciones, secuencias y casos conceptuales sin ver las soluciones.",
    ) +
    `<section class="section"><h2>Entrenamiento gráfico</h2><p class="muted">12 ejercicios de aplicación: diagramas causales, correspondencias y selección múltiple.</p><div class="row"><button class="primary" onclick="startVisual()">Iniciar examen · 12 ejercicios</button><button class="quiet" onclick="startVisual(true)">Solo errores${visualErrors().length ? " · " + visualErrors().length : ""}</button></div></section><section class="section rule" style="padding-top:22px"><h2>Formato de práctica</h2><div class="diagram"><div class="node">Concepto</div><span class="arrow">→</span><div class="node empty-node">Relaciona</div><span class="arrow">→</span><div class="node">Resultado</div></div><p class="note">Los diagramas representan relaciones jurídicas, no escenas de delitos.</p></section>`;
}
function visualErrors() {
  let last = {};
  S.scores.forEach((s) => {
    if (s.kind === "visual") last[s.exercise] = s.score;
  });
  return visualBank.filter((_, i) => i in last && last[i] < 100);
}
function startVisual(errors = false) {
  let pool = errors ? visualErrors() : visualBank;
  if (!pool.length) {
    visual = null;
    if (page !== "visual") go("visual");
    if (!document.querySelector("#visualnote"))
      main.insertAdjacentHTML(
        "beforeend",
        '<p class="note" id="visualnote">No tienes errores visuales pendientes: tu último intento en cada ejercicio fue correcto.</p>',
      );
    return;
  }
  visual = {
    pool: shuffle(pool),
    i: 0,
    answers: [],
    selected: [],
    match: {},
    chosen: null,
    feedback: null,
    options: null,
  };
  renderVisual();
}
function renderVisual() {
  let v = visual;
  if (v.i >= v.pool.length) {
    main.innerHTML =
      head(
        "Examen visual terminado",
        "Las respuestas se corrigieron automáticamente.",
      ) +
      `<div class="score-big">${scoreAvg(v.answers)}<small>/100</small></div><div class="section">${v.answers.map((a) => `<div class="item"><span>${e(visualBank[a.exercise].title)}</span><strong style="color:${a.score === 100 ? "var(--good)" : "var(--bad)"}">${a.score === 100 ? "Correcto" : "Revisar"}</strong></div>`).join("")}</div><button class="primary" onclick="visual=null;visualPage()">Volver al examen</button>`;
    return;
  }
  let q = v.pool[v.i];
  if (!v.options)
    v.options = shuffle(
      q.type === "match"
        ? q.pairs.map((x) => x[1])
        : q.type === "order"
          ? q.items
          : q.items.map((_, i) => i),
    );
  let body = "";
  if (q.type === "order") {
    body = `<div class="diagram">${q.items.map((_, i) => `${i ? '<span class="arrow">→</span>' : ""}<button class="node ${v.selected[i] ? "selected" : "empty-node"}" ${v.feedback ? "disabled" : ""} onclick="visual.selected.splice(${i},1);renderVisual()">${e(v.selected[i] || `${i + 1}. …`)}</button>`).join("")}</div><div class="row">${v.options.map((x, k) => (v.selected.includes(x) ? "" : `<button class="secondary" ${v.feedback ? "disabled" : ""} onclick="visual.selected.push(visual.options[${k}]);renderVisual()">${e(x)}</button>`)).join("")}</div><button class="quiet" onclick="visual.selected=[];renderVisual()" ${v.feedback ? "disabled" : ""}>Reiniciar orden</button>`;
  } else if (q.type === "match") {
    body = q.pairs
      .map(
        (x, i) =>
          `<div class="item"><div><strong>${e(x[0])}</strong>${v.feedback ? `<br><small style="color:${v.match[i] === x[1] ? "var(--good)" : "var(--bad)"}">${v.match[i] === x[1] ? "✓ Correcto" : "✗ Correcto: " + e(x[1])}</small>` : ""}</div><select class="field" aria-label="Asociar ${e(x[0])}" onchange="visual.match[${i}]=this.value" ${v.feedback ? "disabled" : ""}><option value="">Elegir…</option>${v.options.map((y) => `<option ${v.match[i] === y ? "selected" : ""} value="${e(y)}">${e(y)}</option>`).join("")}</select></div>`,
      )
      .join("");
  } else
    body = v.options
      .map(
        (i) =>
          `<button class="choice ${v.chosen === i ? "selected" : ""} ${v.feedback && i === q.correct ? "correct" : ""} ${v.feedback && v.chosen === i && i !== q.correct ? "wrong" : ""}" ${v.feedback ? "disabled" : ""} onclick="visual.chosen=${i};renderVisual()">${e(q.items[i])}</button>`,
      )
      .join("");
  main.innerHTML = `<div class="row between"><small>EXAMEN VISUAL · ${v.i + 1} DE ${v.pool.length}</small><button class="quiet" onclick="visual=null;visualPage()">Salir</button></div><div class="progress"><i style="width:${(v.i / v.pool.length) * 100}%"></i></div><div class="section"><h1>${e(q.title)}</h1><p class="muted">${e(q.prompt)}</p>${body}<div class="section">${v.feedback ? `<h3 style="color:${v.feedback.ok ? "var(--good)" : "var(--bad)"}">${v.feedback.ok ? "Correcto" : "Hay que repasar"}</h3><p>${e(q.explain)}</p>${!v.feedback.ok && q.type === "match" ? `<p>${q.pairs.map((x) => e(x.join(" → "))).join(" · ")}</p>` : ""}${!v.feedback.ok && q.type === "order" ? `<p>${q.items.map(e).join(" → ")}</p>` : ""}<button class="primary" onclick="advanceVisual()">Siguiente</button>` : `<button class="primary" onclick="gradeVisual()">Comprobar respuesta</button><p class="note" id="visualHint"></p>`}</div></div>`;
}
function gradeVisual() {
  let v = visual,
    q = v.pool[v.i],
    complete =
      q.type === "order"
        ? v.selected.length === q.items.length
        : q.type === "match"
          ? q.pairs.every((_, i) => v.match[i])
          : v.chosen !== null;
  if (!complete) {
    document.querySelector("#visualHint").textContent =
      "Completa todas las respuestas primero.";
    return;
  }
  let ok =
    q.type === "order"
      ? q.items.every((x, i) => v.selected[i] === x)
      : q.type === "match"
        ? q.pairs.every((x, i) => v.match[i] === x[1])
        : v.chosen === q.correct;
  let r = {
    kind: "visual",
    exercise: visualBank.indexOf(q),
    id: q.id,
    group: q.group,
    score: ok ? 100 : 0,
    missed: ok ? [] : [q.title],
    date: new Date().toISOString(),
  };
  v.feedback = { ok };
  v.answers.push(r);
  S.scores.push(r);
  save();
  renderVisual();
}
function advanceVisual() {
  Object.assign(visual, {
    i: visual.i + 1,
    selected: [],
    match: {},
    chosen: null,
    feedback: null,
    options: null,
  });
  renderVisual();
}
function results() {
  let oral = S.scores.filter((x) => x.kind === "oral"),
    vis = S.scores.filter((x) => x.kind === "visual"),
    errors = S.scores
      .filter((x) => x.score < 80)
      .slice()
      .reverse();
  main.innerHTML =
    head(
      "Resultados",
      "Distingue tu autoevaluación oral de la corrección objetiva de los ejercicios visuales.",
    ) +
    `<div class="stats"><div><strong>${oral.length ? scoreAvg(oral) + "%" : "—"}</strong><small>Media oral</small></div><div><strong>${vis.length ? scoreAvg(vis) + "%" : "—"}</strong><small>Media visual</small></div><div><strong>${S.scores.length}</strong><small>Respuestas</small></div></div><section class="section"><h2>Rendimiento por tema</h2><div class="bars" style="margin-top:20px">${groups
      .map((g, i) => {
        let xs = S.scores.filter((x) => x.group === i);
        return `<div class="barrow"><span>${e(g)}</span><div class="bar"><i style="width:${scoreAvg(xs)}%"></i></div><strong>${xs.length ? scoreAvg(xs) + "%" : "—"}</strong></div>`;
      })
      .join(
        "",
      )}</div><p class="note">Los temas sin práctica aparecen con un guion, no con una calificación de cero.</p></section><section class="section"><h2>Errores para repasar</h2>${
      errors.length
        ? errors
            .slice(0, 30)
            .map(
              (x) =>
                `<div class="item"><div><h3>Art. ${e(x.id)} · ${e(get(x.id)?.title || "")}</h3><small>${e((x.missed || []).join(" · "))}${x.missKeys && x.missKeys.length ? `<br>Faltó mencionar: ${e(x.missKeys.join(", "))}` : ""}</small></div><button class="quiet" onclick="${x.kind === "oral" ? `startOral('${e(x.id)}')` : `go('visual');startVisual(true)`}">Repetir</button></div>`,
            )
            .join("")
        : '<p class="muted">Aún no tienes errores registrados.</p>'
    }</section><section class="section rule" style="padding-top:20px"><h2>Datos de estudio</h2><div class="data-controls"><button class="secondary" onclick="exportData()">Exportar progreso</button><button class="secondary" onclick="document.querySelector('#import').click()">Importar progreso</button><input id="import" type="file" accept="application/json,.json" hidden onchange="importData(this)"><button class="quiet" onclick="resetData()">Borrar progreso</button></div><p class="note">El progreso se conserva en este navegador si admite almacenamiento local. Exporta una copia para conservarlo en otro dispositivo. No se envían respuestas a un servidor.</p></section>`;
}
function exportData() {
  let u = URL.createObjectURL(
      new Blob([JSON.stringify(S)], { type: "application/json" }),
    ),
    a = document.createElement("a");
  a.href = u;
  a.download = "Penal-progreso.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 1000);
}
async function importData(input) {
  try {
    if (!input.files || !input.files[0]) return;
    let x = JSON.parse(await input.files[0].text());
    if (!x || !Array.isArray(x.scores) || !x.tasks || !x.listened || !x.notes)
      throw Error();
    x.scores = x.scores.filter(
      (r) =>
        r &&
        typeof r.id === "string" &&
        get(r.id) &&
        (r.kind === "oral" || r.kind === "visual") &&
        Number.isFinite(+r.score),
    );
    S = { ...S, ...x };
    P();
    save();
    document.body.classList.toggle("dark", !!S.dark);
    results();
    flash("Progreso importado.");
  } catch {
    alert("No se pudo leer un archivo de progreso válido.");
  } finally {
    input.value = "";
  }
}
function resetData() {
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
    dark: S.dark,
    prefs: S.prefs,
  };
  session = null;
  visual = null;
  save();
  results();
  flash("Progreso borrado.");
}
/* ===== Penal Studio 7 · Voz, dictado y evaluación automática ===== */
const PREF_DEF = {
  voice: "",
  rate: 1,
  pitch: 1,
  autoRead: false,
  autoAdvance: false,
  audioMode: "auto",
  accent: "es-BO",
  voice2: "",
};
function P() {
  if (!S.prefs || typeof S.prefs !== "object") S.prefs = {};
  S.prefs = { ...PREF_DEF, ...S.prefs };
  return S.prefs;
}
function setPref(k, v) {
  P();
  S.prefs[k] = v;
  save();
}
const TTS =
    "speechSynthesis" in window &&
    typeof SpeechSynthesisUtterance !== "undefined",
  ANDROID = /Android/i.test(navigator.userAgent);
let lastSpeak = null,
  pausedAt = null,
  voices = [],
  speakToken = 0,
  speakKey = null,
  keepAlive = null,
  activeUtterance = null;
function loadVoices() {
  if (!TTS) return;
  try {
    voices = speechSynthesis
      .getVoices()
      .filter((v) => /^es([-_]|$)/i.test(v.lang));
  } catch {
    voices = [];
  }
}
function voiceRank(v) {
  let n = v.name + " " + (v.voiceURI || ""),
    l = String(v.lang).replace("_", "-").toLowerCase(),
    a = P().accent.toLowerCase(),
    r = 0;
  if (/natural|neural|premium|enhanced|mejorad|wavenet|studio/i.test(n))
    r += 65;
  if (/google/i.test(n)) r += 15;
  if (l === a) r += 45;
  else if (l === "es-bo") r += 20;
  else if (l.startsWith("es-") && l !== "es-es") r += 12;
  if (/compact|eloquence|espeak|robot/i.test(n)) r -= 45;
  return r;
}
function bestVoices() {
  return voices.slice().sort((a, b) => voiceRank(b) - voiceRank(a));
}
function pickVoice(alt) {
  let list = bestVoices(),
    c = P(),
    v =
      list.find((x) => x.voiceURI === c.voice || x.name === c.voice) ||
      list[0] ||
      null;
  if (!alt) return { voice: v, pitch: 1, rate: 1 };
  let o =
    list.find((x) => x.voiceURI === c.voice2) ||
    list.find((x) => v && x.voiceURI !== v.voiceURI && x.lang === v.lang) ||
    list.find((x) => v && x.voiceURI !== v.voiceURI);
  return o
    ? { voice: o, pitch: 1, rate: 1 }
    : { voice: v, pitch: 1.04, rate: 1.02 };
}
function speechText(t) {
  return String(t ?? "")
    .replace(/\barts?\.\s*/gi, (m) =>
      m.toLowerCase().startsWith("arts") ? "artículos " : "artículo ",
    )
    .replace(/\bC\.\s*P\./gi, "Código Penal")
    .replace(/\bSCP\b/g, "Sentencia Constitucional Plurinacional")
    .replace(/\bN[.°º]+\s*/gi, "número ")
    .replace(/(\d)\s*[–—-]\s*(\d)/g, "$1 a $2")
    .replace(/\b(\d+)\s*%/g, "$1 por ciento")
    .replace(/\b(\d+)\s+Bis\b/gi, "$1 bis")
    .replace(/\bQuater\b/gi, "cuáter")
    .replace(/\bQuinquies\b/gi, "cuínquies")
    .replace(/\bSexies\b/gi, "séxies")
    .replace(/\bSepties\b/gi, "sépties")
    .replace(/\bOcties\b/gi, "ócties")
    .replace(/\bNonies\b/gi, "nónies")
    .replace(/\s*[·•]\s*/g, ", ")
    .replace(/\bpts\b/g, "puntos")
    .replace(/\s+/g, " ")
    .trim();
}
function chunks(t, max = 210) {
  let out = [],
    cur = "";
  for (let sentence of t.match(/[^.!?;]+[.!?;]*\s*/g) || [t]) {
    if (cur && (cur + sentence).length > max) {
      out.push(cur.trim());
      cur = "";
    }
    if (sentence.length > max) {
      for (let w of sentence.trim().split(/\s+/)) {
        if (cur && (cur + " " + w).length > max) {
          out.push(cur.trim());
          cur = "";
        }
        cur += (cur ? " " : "") + w;
      }
      cur += " ";
    } else cur += sentence;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function stopSpeech() {
  speakToken++;
  activeUtterance = null;
  speakKey = null;
  clearInterval(keepAlive);
  if (TTS)
    try {
      speechSynthesis.cancel();
    } catch {}
  document
    .querySelectorAll(".transcript p.reading")
    .forEach((p) => p.classList.remove("reading"));
  refreshSayButtons();
}
function speakQueue(items, key, opt = {}) {
  if (!TTS) {
    flash("Este navegador no admite lectura en voz alta.");
    return false;
  }
  stopSpeech();
  audio.pause();
  document.querySelector("#player").hidden = true;
  loadVoices();
  let token = ++speakToken,
    c = P(),
    q = [],
    i = 0;
  speakKey = key;
  items.forEach((it, idx) =>
    chunks(speechText(it.text)).forEach((t) =>
      q.push({ t, idx, alt: !!it.alt }),
    ),
  );
  let busy = false;
  try {
    busy = speechSynthesis.speaking || speechSynthesis.pending;
  } catch {}
  lastSpeak = { items, key, opt, idx: 0 };
  refreshSayButtons();
  const done = (success = true) => {
    if (token !== speakToken) return;
    speakKey = null;
    refreshSayButtons();
    document
      .querySelectorAll(".transcript p.reading")
      .forEach((p) => p.classList.remove("reading"));
    if (success && opt.onDone) opt.onDone();
  };
  const next = () => {
    if (token !== speakToken) return;
    if (i >= q.length) return done();
    let it = q[i++],
      u = new SpeechSynthesisUtterance(it.t),
      pv = pickVoice(it.alt);
    activeUtterance = u;
    if (pv.voice) {
      u.voice = pv.voice;
      u.lang = pv.voice.lang;
    } else u.lang = c.accent;
    u.rate = Math.min(1.4, Math.max(0.7, c.rate * pv.rate));
    u.pitch = Math.min(1.3, Math.max(0.7, c.pitch * pv.pitch));
    u.onstart = () => {
      if (token !== speakToken) return;
      lastSpeak.idx = it.idx;
      if (opt.onItem) opt.onItem(it.idx);
    };
    u.onend = () => {
      activeUtterance = null;
      if (token === speakToken)
        setTimeout(next, q[i]?.idx !== it.idx ? 230 : 30);
    };
    u.onerror = (ev) => {
      if (token !== speakToken) return;
      activeUtterance = null;
      if (!["interrupted", "canceled"].includes(ev.error))
        flash(
          "La voz se interrumpió: " + ev.error + ". Prueba otra voz o el MP3.",
        );
      done(false);
    };
    try {
      speechSynthesis.speak(u);
    } catch {
      done(false);
      flash("No se pudo iniciar la lectura.");
    }
  };
  if (busy || ANDROID) setTimeout(next, 120);
  else next();
  return true;
}
function sayToggle(key, items, opt) {
  if (speakKey === key) {
    stopSpeech();
    return;
  }
  try {
    audio.pause();
  } catch {}
  speakQueue(items, key, opt);
}
function say(t) {
  sayToggle("q", [{ text: t }]);
}
function refreshSayButtons() {
  document.querySelectorAll("[data-say]").forEach((b) => {
    let on = b.dataset.say === speakKey;
    if (!b.dataset.label) b.dataset.label = b.innerHTML;
    b.innerHTML = on
      ? icon("volume-high") + " Detener lectura"
      : b.dataset.label;
    b.classList.toggle("speaking", on);
  });
}
function sayBtn(key, label, call, cls = "quiet") {
  return `<button class="${cls}" data-say="${key}" onclick="${call}">${icon("volume-high")} ${label}</button>`;
}
function testVoice() {
  sayToggle("test", [
    {
      text: "Buenos días. Explique el artículo 335 del Código Penal: estafa. Desarrolle el engaño, el error, la disposición patrimonial y el perjuicio.",
    },
    {
      text: "Entendido. Comienzo por el bien jurídico protegido: el patrimonio.",
      alt: true,
    },
  ]);
}
function flash(t) {
  let h = document.querySelector("#flash");
  if (!h) {
    h = document.createElement("div");
    h.id = "flash";
    h.className = "flash";
    h.setAttribute("role", "status");
    document.body.appendChild(h);
  }
  h.textContent = t;
  h.classList.add("show");
  clearTimeout(flash.t);
  flash.t = setTimeout(() => h.classList.remove("show"), 4200);
}
function voiceQuality(v) {
  if (!v) return "no disponible";
  return /natural|neural|premium|enhanced|mejorad|wavenet|studio/i.test(
    v.name + " " + v.voiceURI,
  )
    ? "neuronal o mejorada (según nombre)"
    : "calidad no confirmada";
}
function platformHelp() {
  let u = navigator.userAgent;
  if (
    /iPhone|iPad|iPod/i.test(u) ||
    (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)
  )
    return "iPhone/iPad: Ajustes › Accesibilidad › Contenido leído › Voces › Español (México o España) › descarga «Paulina» o «Mónica» en versión <strong>Mejorada</strong> o <strong>Premium</strong>. Luego recarga esta página.";
  if (/Android/i.test(u))
    return "Android: Ajustes › Sistema › Idioma › Salida de texto a voz › motor <strong>Speech Services de Google</strong> › Idioma: Español (Estados Unidos) › descarga la voz de alta calidad. Usa Chrome y recarga.";
  if (/Edg\//.test(u))
    return "Edge en Windows ya incluye voces «Natural» (Sofia, Marcelo · Bolivia): elige una en la lista, requiere conexión.";
  if (/Windows/i.test(u))
    return "Windows: abre este archivo con <strong>Microsoft Edge</strong>, que trae voces neuronales «Natural» en español de Bolivia (Sofia, Marcelo). Chrome y Firefox solo usan las voces básicas del sistema.";
  if (/Macintosh/i.test(u))
    return "Mac: Ajustes del Sistema › Accesibilidad › Contenido leído › Voz del sistema › Gestionar voces › Español › descarga «Paulina» o «Mónica» (Mejorada/Premium). En Chrome también aparecen las voces «Google español».";
  return "Instala una voz en español de alta calidad en tu sistema o usa Microsoft Edge (voces «Natural»).";
}
function voiceStatus() {
  if (!TTS)
    return '<p class="note">El navegador no dispone de lectura. Puedes reproducir los MP3.</p>';
  let a = pickVoice(false).voice,
    b = pickVoice(true).voice;
  return `<p class="note"><strong>Docente:</strong> ${a ? e(a.name) + " · " + e(a.lang) + " · " + e(voiceQuality(a)) : "sin voz detectada"}<br><strong>Estudiante:</strong> ${b ? e(b.name) + " · " + e(b.lang) : "sin voz detectada"}${a && b && a.voiceURI === b.voiceURI ? " (misma voz: no hay una segunda voz seleccionada)" : ""}</p><p class="note">${platformHelp()}</p>`;
}
function voicePanel() {
  let list = bestVoices(),
    c = P(),
    opts = (key) =>
      `<option value="">Automática</option>${list.map((v) => `<option value="${e(v.voiceURI)}" ${c[key] === v.voiceURI ? "selected" : ""}>${e(v.name)} · ${e(v.lang)}</option>`).join("")}`;
  return `<section class="section rule" style="padding-top:22px" id="voicepanel"><h2>Estudio de voz</h2><p class="muted">El acento depende de las voces disponibles en el navegador. Prioridad inicial: Bolivia.</p>${voiceStatus()}<div class="row" style="margin:14px 0"><label>Variante <select class="field" onchange="setPref('accent',this.value);setPref('voice','');setPref('voice2','');refreshVoicePanel()">${[
    ["es-BO", "Bolivia"],
    ["es-419", "Latinoamérica"],
    ["es-MX", "México"],
    ["es-AR", "Argentina"],
    ["es-CO", "Colombia"],
    ["es-PE", "Perú"],
    ["es-ES", "España"],
  ]
    .map(
      ([v, n]) =>
        `<option value="${v}" ${c.accent === v ? "selected" : ""}>${n}</option>`,
    )
    .join(
      "",
    )}</select></label><label>Docente <select class="field" onchange="setPref('voice',this.value);refreshVoicePanel()">${opts("voice")}</select></label><label>Estudiante <select class="field" onchange="setPref('voice2',this.value);refreshVoicePanel()">${opts("voice2")}</select></label></div><div class="row"><label class="inline">Velocidad <input type="range" min="0.7" max="1.4" step="0.05" value="${c.rate}" oninput="setPref('rate',+this.value);audio.playbackRate=+this.value;this.nextElementSibling.textContent=(+this.value).toFixed(2)+'×'"><small>${(+c.rate).toFixed(2)}×</small></label><label class="inline">Tono <input type="range" min="0.7" max="1.3" step="0.05" value="${c.pitch}" oninput="setPref('pitch',+this.value)"></label>${sayBtn("test", "Probar voces", "testVoice()", "secondary")}</div><section class="section rule" style="padding-top:18px"><h3>Audios neuronales externos</h3><p class="note">Importa archivos generados como Penal-01.mp3 a Penal-11.mp3. Se guardan localmente en este navegador cuando admite IndexedDB. Conserva también una copia del MP3.</p><input type="file" multiple accept="audio/mpeg,.mp3" onchange="importPremium(this)"><p class="note">Disponibles: ${MEDIA.filter(hasPremium).length} de ${MEDIA.length}. No se guardan claves de API en esta página.</p></section></section>`;
}
function refreshVoicePanel() {
  let p = document.querySelector("#voicepanel");
  if (p) p.outerHTML = voicePanel();
}
if (TTS) {
  loadVoices();
  try {
    speechSynthesis.addEventListener("voiceschanged", () => {
      loadVoices();
      refreshVoicePanel();
    });
  } catch {
    speechSynthesis.onvoiceschanged = () => {
      loadVoices();
      refreshVoicePanel();
    };
  }
}
function readTranscript(id, mark) {
  let m = MEDIA.find((x) => x.id === id);
  if (!m) return;
  let sp = [...new Set(m.lines.map((x) => x[0]))];
  sayToggle(
    "tr" + id,
    m.lines.map((x) => ({ text: x[1], alt: x[0] === "Estudiante" })),
    {
      onItem: (k) => {
        let ps = document.querySelectorAll(".transcript p");
        ps.forEach((p, j) => p.classList.toggle("reading", j === k));
        ps[k]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
      },
      onDone: () => {
        document
          .querySelectorAll(".transcript p.reading")
          .forEach((p) => p.classList.remove("reading"));
        if (mark && !S.listened[id]) {
          S.listened[id] = true;
          save();
        }
      },
    },
  );
}
function readArticle(id) {
  let a = get(id);
  if (!a) return;
  let t = [
    `Artículo ${a.id}. ${a.title}.`,
    a.concept,
    `Bien jurídico: ${groups[a.group]}.`,
  ];
  if (a.extra)
    t.push(
      `Elemento objetivo: ${a.extra[0]}`,
      `Elemento subjetivo: ${a.extra[1]}`,
      `Doctrina: ${a.extra[2]}`,
    );
  t.push(`Pena de referencia: ${a.penalty}`);
  sayToggle(
    "art",
    t.map((text) => ({ text })),
  );
}
function readPauta() {
  let a = session?.pool[session.index];
  if (!a) return;
  sayToggle(
    "pauta",
    [
      a.concept,
      "Elemento objetivo: " + a.extra[0],
      "Elemento subjetivo: " + a.extra[1],
      "Doctrina: " + a.extra[2],
      "Pena de referencia: " + a.penalty,
      "Repregunta: " + a.extra[4],
    ].map((text) => ({ text })),
  );
}

/* ---- Dictado por voz ---- */
const SRec = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null,
  recOn = false,
  recBase = "",
  recFrom = 0,
  recField = "draft",
  recPhase = -1,
  recLang = "es-BO";
const joinTxt = (...xs) =>
  xs
    .map((x) => String(x || "").trim())
    .filter(Boolean)
    .join(" ");
function dictLabel() {
  let b = document.querySelector("#dictBtn"),
    s = document.querySelector("#recstate");
  if (b) {
    b.innerHTML =
      icon("microphone") + (recOn ? " Detener dictado" : " Dictar respuesta");
    b.classList.toggle("rec", recOn);
  }
  if (s) s.textContent = recOn ? "● Escuchando… habla con normalidad" : "";
}
function dictStop() {
  recOn = false;
  try {
    rec && rec.stop();
  } catch {}
  dictLabel();
}
function dictToggle() {
  audio.pause();
  if (recOn) return dictStop();
  if (!session || session.phase > 1) return;
  if (!SRec) {
    flash(
      "El dictado por voz no está disponible en este navegador (usa Chrome, Edge o Safari). Puedes escribir tu respuesta.",
    );
    return;
  }
  stopSpeech();
  recField = session.phase === 0 ? "draft" : "reply";
  recPhase = session.index + "-" + session.phase;
  recBase = session[recField] || "";
  recFrom = 0;
  rec = new SRec();
  rec.lang = recLang;
  rec.continuous = !ANDROID;
  rec.interimResults = true;
  rec.maxAlternatives = 1;
  rec.onresult = (ev) => {
    if (!session || session.index + "-" + session.phase !== recPhase) return;
    let fin = "",
      int = "";
    for (let i = recFrom; i < ev.results.length; i++) {
      let r = ev.results[i];
      if (r.isFinal) fin += " " + r[0].transcript;
      else int += " " + r[0].transcript;
    }
    session[recField] = joinTxt(recBase, fin);
    let t = document.querySelector("#oralText");
    if (t) t.value = joinTxt(recBase, fin, int);
  };
  rec.onerror = (ev) => {
    if (ev.error === "language-not-supported" && recLang !== "es-ES") {
      recLang = "es-ES";
      return;
    }
    if (
      ["not-allowed", "service-not-allowed", "audio-capture"].includes(ev.error)
    ) {
      recOn = false;
      flash(
        "No se pudo usar el micrófono. Revisa el permiso del navegador o escribe tu respuesta.",
      );
    } else if (ev.error === "network") {
      recOn = false;
      flash(
        "El dictado de este navegador requiere conexión a internet. Puedes escribir tu respuesta.",
      );
    }
  };
  rec.onend = () => {
    if (
      recOn &&
      session &&
      page === "oral" &&
      session.index + "-" + session.phase === recPhase
    ) {
      recBase = session[recField] || "";
      recFrom = 0;
      rec.lang = recLang;
      try {
        rec.start();
        return;
      } catch {}
    }
    recOn = false;
    dictLabel();
  };
  try {
    rec.start();
    recOn = true;
  } catch {
    recOn = false;
    flash("No se pudo iniciar el dictado.");
  }
  dictLabel();
}
function oralInput(el) {
  if (!session) return;
  let f = session.phase === 0 ? "draft" : "reply";
  session[f] = el.value;
  if (recOn) {
    recBase = el.value;
    recFrom = Infinity;
    try {
      rec.stop();
    } catch {}
  }
}

/* ---- Evaluación automática ---- */
const STOP = new Set(
  "a al algo algun alguna alguno ante antes aquel asi aun bajo cada como con contra cual cuando de del desde donde dos e el ella ellas ello ellos en entre era es esa ese eso esta este esto estos estas fue ha han hay la las le les lo los mas me mi mientras muy ni no nos o otra otro otros otras para pero por porque que quien se segun ser si sin sino sobre solo su sus tal tambien tanto te tiene tienen todo toda todos tras tu un una uno unos unas y ya debe deben puede pueden caso casos forma modo tipo tipos delito delitos articulo articulos bis ter quater conforme prevista previsto previstas previstos legal legales ley norma cualquier mismo misma cada sea son esta estan respecto exige requiere basta existe frente".split(
    " ",
  ),
);
const SYN = [
  ["muert", "matar", "mato", "morir", "muera", "fallec", "homicid", "vida"],
  ["dolo", "dolos", "intenc", "volunt", "queri", "quiso", "sabien"],
  ["culpa", "culpo", "neglig", "impru", "imper", "cuidad"],
  ["engan", "ardid", "artif", "mentir"],
  ["perju", "dano", "danar", "menosc", "detrim"],
  ["patri", "propi", "bienes", "econo"],
  ["ajen", "tercer"],
  ["consen", "acept", "autoriz"],
  ["imput", "atribu", "acusa", "achac"],
  ["falsa", "falso", "mentir", "inexact"],
  ["menor", "nino", "nina", "adoles", "infan"],
  ["violen", "fuerza", "agresi"],
  ["amenaz", "intimi"],
  ["apode", "sustra", "tomar", "quitar", "llevar", "apropi"],
  ["muebl", "cosa", "objet"],
  ["funcio", "servid", "autorid"],
  ["agrav", "calif"],
  ["liber", "libre"],
  ["honor", "reput", "honra", "fama", "prestig"],
  ["digni", "decor"],
  ["integr", "salud", "corpor", "lesio"],
  ["sexua", "sexo"],
  ["perman", "prolong", "durac", "subsist"],
  ["ileg", "ilici", "indebi", "sin derecho"],
  ["caus", "nexo", "vincul"],
];
const tok = (t) =>
  norm(t)
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
const NUMW = {
  un: 1,
  uno: 1,
  una: 1,
  dos: 2,
  tres: 3,
  cuatro: 4,
  cinco: 5,
  seis: 6,
  siete: 7,
  ocho: 8,
  nueve: 9,
  diez: 10,
  once: 11,
  doce: 12,
  trece: 13,
  catorce: 14,
  quince: 15,
  dieciseis: 16,
  diecisiete: 17,
  dieciocho: 18,
  diecinueve: 19,
  veinte: 20,
  veintiun: 21,
  veintiuno: 21,
  veintidos: 22,
  veintitres: 23,
  veinticuatro: 24,
  veinticinco: 25,
  veintiseis: 26,
  veintisiete: 27,
  veintiocho: 28,
  veintinueve: 29,
  treinta: 30,
  cuarenta: 40,
  cincuenta: 50,
  sesenta: 60,
  setenta: 70,
  ochenta: 80,
  noventa: 90,
  cien: 100,
  ciento: 100,
  doscientos: 200,
  trescientos: 300,
  cuatrocientos: 400,
  quinientos: 500,
};
function numsIn(t) {
  let w = tok(t),
    out = new Set(),
    i = 0;
  while (i < w.length) {
    if (/^\d+$/.test(w[i])) {
      out.add(+w[i]);
      i++;
      continue;
    }
    if (w[i] in NUMW) {
      let n = NUMW[w[i]],
        j = i + 1;
      if (n >= 100 && w[j] in NUMW && NUMW[w[j]] < 100) {
        n += NUMW[w[j]];
        j++;
      }
      if (n % 10 === 0 && n >= 30 && w[j] === "y" && NUMW[w[j + 1]] < 10) {
        n += NUMW[w[j + 1]];
        j += 2;
      }
      out.add(n);
      i = j;
      continue;
    }
    i++;
  }
  return out;
}
function lev(a, b) {
  if (Math.abs(a.length - b.length) > 1) return 2;
  let d = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let p = d[0];
    d[0] = i;
    for (let j = 1; j <= b.length; j++) {
      let t = d[j];
      d[j] = Math.min(
        d[j] + 1,
        d[j - 1] + 1,
        p + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      p = t;
    }
  }
  return d[b.length];
}
function keyTerms(t) {
  let seen = new Set(),
    out = [];
  tok(t).forEach((w) => {
    if (w.length < 4 || STOP.has(w) || /^\d+$/.test(w)) return;
    let s = w.slice(0, 5);
    if (seen.has(s)) return;
    seen.add(s);
    out.push(w);
  });
  return out;
}
function answerIndex(t) {
  let w = tok(t);
  return { w, set: new Set(w) };
}
function hasTerm(k, A) {
  let ks = k.slice(0, Math.min(5, k.length));
  for (let w of A.w) {
    if (w.length < 3) continue;
    if (w.startsWith(ks) || (w.length >= 4 && ks.startsWith(w))) return true;
    if (
      k.length >= 6 &&
      w.length >= 5 &&
      w[0] === k[0] &&
      lev(w.slice(0, k.length + 1), k) <= 1
    )
      return true;
  }
  for (let g of SYN) {
    if (g.some((m) => k.startsWith(m)))
      if (A.w.some((w) => w.length >= 4 && g.some((m) => w.startsWith(m))))
        return true;
  }
  return false;
}
function coverage(text, A) {
  let ks = keyTerms(text);
  if (!ks.length) return { c: 1, hit: [], miss: [] };
  let orig = {};
  String(text)
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .forEach((w) => {
      let n = norm(w);
      if (!orig[n]) orig[n] = w;
    });
  let hit = ks.filter((k) => hasTerm(k, A)),
    show = (k) => orig[k] || k;
  return {
    c: hit.length / ks.length,
    hit: hit.map(show),
    miss: ks.filter((k) => !hit.includes(k)).map(show),
  };
}
const curve = (c) => Math.min(1, c / 0.6);
const BIEN = [
  ["vida", "integridad", "dignidad", "salud", "corporal"],
  ["honor", "reputacion", "honra", "dignidad", "fama"],
  ["libertad", "intimidad", "domicilio", "trabajo", "seguridad"],
  ["libertad", "sexual", "indemnidad", "autonomia", "integridad"],
  ["patrimonio", "propiedad", "bienes", "patrimonial"],
];
const RUBRIC = [
  ["Artículo y concepto", 20],
  ["Bien jurídico y elemento objetivo", 25],
  ["Elemento subjetivo y doctrina", 25],
  ["Sanción o advertencia normativa correcta", 15],
  ["Repregunta", 15],
];
function autoEval(a, draft, reply) {
  let all = joinTxt(draft, reply),
    A = answerIndex(all);
  if (A.w.length < 4) return null;
  let R = answerIndex(reply),
    num = a.id.match(/\d+/)[0],
    idHit = A.set.has(num) || numsIn(all).has(+num),
    titleHit = coverage(a.title, A).c >= 0.5,
    con = coverage(a.concept, A),
    bien =
      BIEN[a.group]?.some((b) =>
        A.w.some((w) => w.startsWith(b.slice(0, 5))),
      ) || /bien juridico/.test(norm(all)),
    obj = coverage(a.extra[0], A),
    sub = coverage(a.extra[1], A),
    doc = coverage(a.extra[2], A),
    pn = [...numsIn(a.penalty)],
    an = numsIn(all),
    pHit = pn.filter((n) => an.has(n)),
    pen = pn.length ? pHit.length / pn.length : coverage(a.penalty, A).c,
    warn = /verific|vigen|revis|consult|actualiz/.test(norm(all));
  if (
    !/anos|meses|dias|multa|reclusion|privativ|presidio|carcel|prision|pena|sancion|indulto|inhabilit|trabajo/.test(
      norm(all),
    )
  )
    pen = 0;
  if (!a.checkedNow && warn) pen = Math.max(pen, 0.6);
  let rep = coverage(a.extra[4], R.w.length >= 3 ? R : A);
  let repC = R.w.length >= 3 ? rep.c : rep.c * 0.6;
  let crit = [
    {
      f: 0.4 * ((idHit ? 0.5 : 0) + (titleHit ? 0.5 : 0)) + 0.6 * curve(con.c),
      hit: [
        ...(idHit ? ["art. " + a.id] : []),
        ...(titleHit ? [a.title] : []),
        ...con.hit,
      ],
      miss: [
        ...(idHit || titleHit ? [] : ["art. " + a.id + " / " + a.title]),
        ...con.miss,
      ],
    },
    {
      f: 0.3 * (bien ? 1 : 0) + 0.7 * curve(obj.c),
      hit: [...(bien ? ["bien jurídico"] : []), ...obj.hit],
      miss: [
        ...(bien ? [] : ["bien jurídico: " + groups[a.group]]),
        ...obj.miss,
      ],
    },
    {
      f: 0.5 * curve(sub.c) + 0.5 * curve(doc.c),
      hit: [...sub.hit, ...doc.hit],
      miss: [...sub.miss, ...doc.miss],
    },
    {
      f: Math.min(1, pen),
      hit: pHit.map(String),
      miss: pn
        .filter((n) => !an.has(n))
        .map(String)
        .concat(!pn.length && pen < 0.6 ? ["advertir verificación"] : []),
    },
    { f: curve(repC), hit: rep.hit, miss: rep.miss },
  ];
  if (crit[0].f + crit[1].f + crit[2].f === 0) crit[3].f = 0;
  let out = RUBRIC.map((r, i) => ({
    label: r[0],
    w: r[1],
    pts: Math.round(r[1] * Math.max(0, Math.min(1, crit[i].f))),
    hit: [...new Set(crit[i].hit)],
    miss: [...new Set(crit[i].miss)],
  }));
  return {
    crit: out,
    total: out.reduce((s, x) => s + x.pts, 0),
    words: A.w.length,
  };
}
function chips(xs, cls) {
  return xs
    .slice(0, 8)
    .map((x) => `<span class="chip ${cls}">${e(x)}</span>`)
    .join("");
}
function rangeInput(el) {
  let o = el.closest(".critrow")?.querySelector(".critpts");
  if (o) o.textContent = el.value;
  let t = [...document.querySelectorAll(".rubric-range")].reduce(
      (s, x) => s + +x.value,
      0,
    ),
    b = document.querySelector("#autoTotal");
  if (b) b.textContent = t;
}
function evalBlock(a, s) {
  let ev = autoEval(a, s.draft, s.reply);
  s.auto = ev;
  if (!ev)
    return `<div class="answer"><h3>Sin respuesta registrada</h3><p class="muted">No hay texto dictado ni escrito para evaluar automáticamente. Marca solo lo que dijiste correctamente en voz alta.</p></div>${RUBRIC.map((x) => `<label class="checkline"><input class="rubric" type="checkbox" data-value="${x[1]}" data-label="${e(x[0])}">${e(x[0])} <small>(${x[1]} pts)</small></label>`).join("")}`;
  return `<div class="row between" style="margin-top:24px"><h2>Evaluación automática</h2><div class="score-mid"><span id="autoTotal">${ev.total}</span><small>/100</small></div></div><p class="note">Calculada al comparar tu respuesta (${ev.words} palabras) con los elementos de la pauta. Si el dictado se equivocó, ajusta cada criterio antes de guardar.</p>${ev.crit.map((c, i) => `<div class="critrow"><div class="row between"><strong>${e(c.label)}</strong><span class="key"><b class="critpts">${c.pts}</b> / ${c.w}</span></div><div class="bar" style="margin:6px 0"><i style="width:${(c.pts / c.w) * 100}%;background:${c.pts >= c.w * 0.6 ? "var(--good)" : "var(--bad)"}"></i></div><div class="chips">${chips(c.hit, "ok")}${chips(c.miss, "miss")}</div><input class="rubric-range" type="range" min="0" max="${c.w}" step="1" value="${c.pts}" data-label="${e(c.label)}" data-w="${c.w}" aria-label="Ajustar ${e(c.label)}" oninput="rangeInput(this)"></div>`).join("")}`;
}

const audioURLs = {};
function audioURL(m) {
  if (audioURLs[m.id]) return audioURLs[m.id];
  try {
    let b = atob(m.audio),
      u = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    return (audioURLs[m.id] = URL.createObjectURL(
      new Blob([u], { type: "audio/mpeg" }),
    ));
  } catch {
    return "data:audio/mpeg;base64," + m.audio;
  }
}
const EXAM_DAY = new Date(2026, 11, 2);
function todayLabel() {
  try {
    return new Intl.DateTimeFormat("es-BO", {
      weekday: "long",
      day: "numeric",
      month: "long",
    })
      .format(new Date())
      .replace(",", "")
      .toUpperCase();
  } catch {
    return "HOY";
  }
}
function examText() {
  let t = new Date();
  t.setHours(0, 0, 0, 0);
  let d = Math.round((EXAM_DAY - t) / 864e5);
  return d > 1
    ? `Tu examen es en ${d} días.`
    : d === 1
      ? "Tu examen es mañana."
      : d === 0
        ? "Tu examen es hoy."
        : "Sigue repasando.";
}
function premiumURL(m) {
  if (premium[m.id]) return premium[m.id];
  if (!m.neural) return audioURL(m);
  if (!audioURLs["neural" + m.id]) {
    let b = atob(m.neural),
      u = Uint8Array.from(b, (c) => c.charCodeAt(0));
    audioURLs["neural" + m.id] = URL.createObjectURL(
      new Blob([u], { type: "audio/mpeg" }),
    );
  }
  return audioURLs["neural" + m.id];
}
function importPremium(input) {
  let count = 0;
  for (let f of input.files || []) {
    let hit = f.name.match(/^(?:Penal[-_])?(0[1-9]|1[01])\.mp3$/i);
    if (!hit) continue;
    let id = hit[1];
    if (premium[id]) URL.revokeObjectURL(premium[id]);
    premium[id] = URL.createObjectURL(f);
    count++;
  }
  input.value = "";
  listen();
  flash(
    count
      ? count + " audio(s) importado(s)."
      : "Usa nombres Penal-01.mp3 a Penal-11.mp3.",
  );
}
/* Studio Pro: audio local persistente, motores explícitos, sin claves en HTML. */
const STUDIO_PROVIDERS = [
  ["edge", "Edge TTS", "Sin clave · servicio en línea no oficial"],
  [
    "azure",
    "Azure Speech",
    "Marcelo y Sofía · es-BO · requiere recurso y clave",
  ],
  [
    "gemini",
    "Gemini 3.8 Flash TTS",
    "Dos voces · dirección expresiva · requiere clave",
  ],
  [
    "qwen",
    "Qwen3-TTS VoiceDesign",
    "Local · instalación y descarga de modelo opcionales",
  ],
];
let studioProvider = "edge",
  studioEpisode = "01",
  studioBusy = false,
  studioStatus = "",
  studioReady = null;
const localBackend =
  location.protocol === "http:" &&
  ["127.0.0.1", "localhost"].includes(location.hostname);
function audioDB() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) return reject(new Error("IndexedDB no disponible"));
    let q = indexedDB.open("penal-studio-audios", 1);
    q.onupgradeneeded = () => q.result.createObjectStore("episodes");
    q.onsuccess = () => resolve(q.result);
    q.onerror = () => reject(q.error);
  });
}
async function putAudio(id, blob) {
  let db = await audioDB();
  return new Promise((resolve, reject) => {
    let tx = db.transaction("episodes", "readwrite");
    tx.objectStore("episodes").put(blob, id);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}
async function restoreAudio() {
  try {
    let db = await audioDB();
    let tx = db.transaction("episodes", "readonly"),
      store = tx.objectStore("episodes");
    for (let m of MEDIA) {
      let q = store.get(m.id);
      q.onsuccess = () => {
        if (q.result instanceof Blob && !premium[m.id])
          premium[m.id] = URL.createObjectURL(q.result);
      };
    }
    tx.oncomplete = () => {
      db.close();
      if (page === "studio") studioPage();
      if (page === "listen" && !document.querySelector(".transcript")) listen();
    };
  } catch {}
}
async function saveNewAudio(id, blob) {
  if (!blob.size) throw new Error("Archivo vacío");
  if (premium[id]) URL.revokeObjectURL(premium[id]);
  premium[id] = URL.createObjectURL(blob);
  try {
    await putAudio(id, blob);
    return true;
  } catch {
    return false;
  }
}
importPremium = async function (input) {
  let files = [...input.files],
    count = 0,
    stored = 0;
  for (let f of files) {
    let hit = f.name.match(/^(?:Penal[-_])?(0[1-9]|1[01])\.mp3$/i);
    if (!hit) continue;
    if (await saveNewAudio(hit[1], f)) stored++;
    count++;
  }
  input.value = "";
  if (page === "studio") studioPage();
  else listen();
  flash(
    count
      ? `${count} importados, ${stored} guardados localmente.`
      : "Usa Penal-01.mp3 a Penal-11.mp3.",
  );
};
async function checkStudio() {
  if (!localBackend) {
    studioStatus =
      "HTML independiente: importa MP3 o usa la voz del dispositivo. Para generar, abre el servidor local del ZIP.";
    studioPage();
    return;
  }
  try {
    let r = await fetch("/api/status", { cache: "no-store" });
    if (!r.ok) throw Error("Servidor no disponible");
    studioReady = await r.json();
    studioStatus =
      "Servidor disponible. Solo se generan audios cuando pulsas Generar.";
  } catch {
    studioStatus = "No se pudo conectar al servidor local.";
  }
  if (page === "studio") studioPage();
}
function studioPage() {
  let m = MEDIA.find((x) => x.id === studioEpisode) || MEDIA[0];
  main.innerHTML = `<div class="studio-hero"><div class="label">PENAL STUDIO / AUDIO</div><h1>Estudio de voz</h1><p>Escucha, compara y conserva narraciones jurídicas. No se modifica el contenido del Código Penal.</p><div class="row"><small>${MEDIA.filter(hasPremium).length} de ${MEDIA.length} episodios con audio importado o generado</small><button class="quiet" onclick="checkStudio()">Comprobar motores</button></div></div><section class="section"><h2>Producción</h2><div class="studio-grid" style="margin-top:15px"><div class="studio-control"><label for="studioEngine">Motor</label><select class="field" id="studioEngine" onchange="studioProvider=this.value;studioPage()">${STUDIO_PROVIDERS.map((x) => `<option value="${x[0]}" ${x[0] === studioProvider ? "selected" : ""}>${e(x[1])}</option>`).join("")}</select><p class="note">${e(STUDIO_PROVIDERS.find((x) => x[0] === studioProvider)[2])}</p></div><div class="studio-control"><label for="studioEp">Episodio</label><select class="field" id="studioEp" onchange="studioEpisode=this.value;studioPage()">${MEDIA.map((x) => `<option value="${x.id}" ${x.id === studioEpisode ? "selected" : ""}>${x.id} · ${e(x.title)}</option>`).join("")}</select><p class="note">${m.lines.length} intervenciones · ${e(m.sub)}</p></div></div><div class="studio-controls"><button class="primary" ${studioBusy ? "disabled" : ""} onclick="generateStudio(true)">Generar muestra</button><button class="secondary" ${studioBusy ? "disabled" : ""} onclick="generateStudio(false)">Generar episodio</button><button class="quiet" onclick="openTranscript('${m.id}')">Leer guion</button>${hasPremium(m) ? `<button class="secondary" onclick="playPremium('${m.id}')">Escuchar audio guardado</button>` : ""}</div><div class="studio-status" role="status" id="studioStatus">${e(studioStatus || "La generación remota puede consumir cuota o créditos; revisa los límites de tu cuenta.")}</div><audio id="studioPreview" controls hidden style="width:100%;max-width:520px"></audio><p class="note">Acento boliviano: Azure y Edge usan voces regionales; Gemini y Qwen reciben una indicación de pronunciación cruceña, sin garantía de fidelidad exacta. Las voces son sintéticas.</p></section><section class="section rule" style="padding-top:18px"><h2>Motores y disponibilidad</h2>${STUDIO_PROVIDERS.map((x) => `<div class="provider-line"><div><strong>${e(x[1])}</strong><small>${e(x[2])}</small></div><span class="studio-tag">${studioReady ? (studioReady[x[0]] ? "Configurado" : "Sin configurar") : "Por comprobar"}</span></div>`).join("")}<div class="provider-line"><div><strong>Voz del dispositivo</strong><small>Sin claves; depende del navegador.</small></div><span class="studio-tag">${TTS ? "Disponible" : "No disponible"}</span></div></section>${voicePanel()}`;
}
async function generateStudio(preview) {
  if (studioBusy) return;
  if (!localBackend) {
    studioStatus =
      "Abre la app mediante python servidor.py, o importa un MP3 ya generado.";
    studioPage();
    return;
  }
  if (
    studioProvider !== "edge" &&
    studioProvider !== "qwen" &&
    !confirm(
      "Este motor usa tu cuenta y puede consumir créditos. ¿Generar este audio?",
    )
  )
    return;
  studioBusy = true;
  studioStatus =
    "Generando " +
    (preview ? "muestra" : "episodio") +
    " con " +
    studioProvider +
    "…";
  studioPage();
  let id = studioEpisode,
    engine = studioProvider;
  try {
    let r = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, engine, preview }),
    });
    if (!r.ok) {
      let x = await r.json();
      throw Error(x.error || "Error de generación");
    }
    let blob = await r.blob();
    if (preview) {
      studioStatus = "Muestra lista. No sustituye el episodio completo.";
      studioBusy = false;
      if (page === "studio") {
        studioPage();
        let a = document.querySelector("#studioPreview");
        a.src = URL.createObjectURL(blob);
        a.hidden = false;
        a.play().catch(() => {});
      }
      return;
    }
    let ok = await saveNewAudio(id, blob);
    studioStatus = ok
      ? "Episodio guardado en este navegador."
      : "Episodio disponible en esta sesión; guarda una copia.";
  } catch (err) {
    studioStatus = "No se generó: " + err.message;
  } finally {
    studioBusy = false;
    if (page === "studio" && !preview) studioPage();
    if (page === "studio" && preview && studioStatus.startsWith("No se"))
      studioPage();
  }
}

P();
go("home");
restoreAudio();
