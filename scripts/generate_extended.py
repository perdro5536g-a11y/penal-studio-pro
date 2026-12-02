#!/usr/bin/env python3
"""Genera los guiones y, opcionalmente, los episodios extendidos.

Uso:
  python3 scripts/generate_extended.py --script   # solo guiones + JSON
  python3 scripts/generate_extended.py --render   # renderiza MP3 (requiere edge-tts)
  python3 scripts/generate_extended.py            # ambas cosas
  uv run --with edge-tts python scripts/generate_extended.py --render

Reglas de contenido:
- Solo se usa la información ya presente en src/data/articles.json.
- Las fichas sin análisis propio se presentan como pendientes de verificación.
- No se inventan penas, elementos ni jurisprudencia.
"""
from __future__ import annotations

import argparse
import asyncio
import json
import math
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ARTICLES = json.loads((ROOT / "src/data/articles.json").read_text(encoding="utf-8"))
BY_ID = {a["id"]: a for a in ARTICLES}

GROUPS = [
    {
        "name": "Vida, integridad y dignidad",
        "range": "251 a 281 Nonies",
        "bien": "la vida, la integridad física y psíquica, la dignidad y, en varios tipos, la salud y las relaciones familiares",
        "deep": ["251", "252", "252 Bis", "253", "254", "260", "261", "262", "270", "272 Bis", "281 Bis"],
        "compare": [
            "Homicidio y asesinato. El homicidio es el tipo básico de resultado; el asesinato exige una circunstancia calificante legal. No basta con que el hecho sea grave: hay que identificar la calificante.",
            "Homicidio doloso y homicidio culposo. El resultado puede ser el mismo; cambia el elemento subjetivo. En el culposo hay infracción del deber de cuidado, no dolo de matar.",
            "Feminicidio y parricidio. El feminicidio exige muerte de una mujer con una circunstancia de género prevista; el parricidio, muerte de un ascendiente en línea recta con conocimiento del parentesco.",
            "Aborto y aborto forzado. El primero regula supuestos de interrupción penalizados; el forzado protege la autonomía de la mujer frente a la imposición. Revisa la modalidad y la fuente.",
        ],
        "case": [
            "Caso práctico. Imagina un hecho en el que una persona causa la muerte de otra. No respondas «homicidio» por reflejo.",
            "Primero separa los hechos: ¿qué conducta se realizó, qué resultado se produjo y qué nexo puede atribuirse? Después revisa el elemento subjetivo: ¿hay dolo de matar o infracción del deber de cuidado?",
            "Luego busca circunstancias calificantes o privilegiadas: parentesco, género, emoción violenta, prácticas deportivas, tránsito. Cada una puede desplazar la calificación.",
            "Si el caso es dudoso, no inventes la solución: enumera los elementos que faltan y explica qué dato necesitas para decidir. Eso también demuestra método.",
        ],
        "errors": [
            "Errores frecuentes en este bloque. Primero, confundir el bien jurídico con el objeto material: la vida es el valor protegido; el cuerpo de la víctima es el objeto sobre el que recae la conducta.",
            "Segundo, saltar el elemento subjetivo. Homicidio doloso y homicidio culposo no se diferencian por el resultado, sino por el elemento subjetivo y el deber de cuidado.",
            "Tercero, recitar una pena sin verificar la fuente. Cuarto, responder con dos definiciones yuxtapuestas en lugar de señalar la diferencia. Quinto, ignorar las reglas de concursos y las agravantes.",
        ],
        "retrieval": [
            ("¿Qué artículo regula el asesinato y cuál es su pena de referencia?", "Artículo 252; treinta años sin indulto."),
            ("¿Qué distingue el feminicidio del homicidio simple?", "La muerte de una mujer y la concurrencia de alguna circunstancia legal de género; revisa el tipo."),
            ("¿Qué elemento subjetivo separa el homicidio culposo del doloso?", "La culpa o infracción del deber de cuidado frente al dolo de matar."),
            ("¿Qué artículo se refiere a la violencia familiar o doméstica y qué advertencia corresponde?", "Artículo 272 Bis; es subsidiario y exige revisar el vínculo y el alcance de la norma."),
        ],
    },
    {
        "name": "Honor",
        "range": "282 a 290",
        "bien": "el honor, la reputación, la dignidad y la fama de las personas, incluida la memoria de los difuntos en los supuestos legales",
        "deep": ["282", "283", "284", "285", "286", "287", "288", "289", "290"],
        "compare": [
            "Difamación, calumnia e injuria. La difamación divulga hechos aptos para afectar la reputación; la calumnia imputa falsamente un delito; la injuria es una ofensa directa a la dignidad o al decoro.",
            "Calumnia y difamación. La primera exige imputación delictiva falsa; la segunda, divulgación pública de hechos. Una misma publicación puede requerir un análisis separado de cada tipo.",
            "Excepción de verdad y retractación. No son delitos autónomos: son reglas de exención o modulación de punibilidad con requisitos propios. No las apliques sin revisar el artículo.",
            "Ofensas recíprocas. La ley permite valorar la conducta de ambas partes en los supuestos previstos; no es una autorización general para insultarse.",
        ],
        "case": [
            "Caso práctico. Una persona publica en redes sociales que otra cometió un delito. La publicación se comparte varias veces y la afectada pierde clientes.",
            "Analiza por separado: ¿hay imputación de un delito? ¿es falsa? ¿hay divulgación pública? ¿se afectó la reputación? No basta con que el comentario sea ofensivo.",
            "Compara calumnia, difamación e injuria. La calumnia exige falsa atribución de delito; la difamación, divulgación de hechos aptos para afectar la reputación; la injuria, ofensa directa a la dignidad o al decoro.",
            "Revisa las reglas de excepción de verdad, retractación y ofensas recíprocas. No las inventes: cita el artículo y explica sus requisitos.",
        ],
        "errors": [
            "Errores frecuentes. Tratar toda crítica como difamación; confundir calumnia con injuria; olvidar la divulgación pública; ignorar las reglas de excepción de verdad y retractación.",
            "También es un error afirmar que la prueba de la verdad se admite siempre. La ley la permite en supuestos determinados; revisa el artículo 286 y su alcance.",
            "Y no olvides que el honor es un bien jurídico distinto de la dignidad en sentido amplio: precisa el concepto que usa el tipo.",
        ],
        "retrieval": [
            ("¿Qué diferencia central hay entre calumnia e injuria?", "La calumnia imputa falsamente un delito; la injuria es una ofensa directa a la dignidad o al decoro."),
            ("¿Qué exige la difamación?", "Divulgación pública de hechos aptos para afectar la reputación, con los demás elementos del tipo."),
            ("¿La excepción de verdad es una regla general sin límites?", "No; se aplica en los supuestos legalmente autorizados."),
            ("¿Qué artículo regula la retractación?", "Artículo 289."),
            ("¿Qué pena de referencia tiene la calumnia?", "Seis meses a tres años y multa de cien a trescientos días; verifica la fuente antes de memorizarla."),
        ],
    },
    {
        "name": "Libertad",
        "range": "291 a 307",
        "bien": "la libertad personal, la autodeterminación, la intimidad, la inviolabilidad del domicilio y de las comunicaciones, y la libertad de trabajo",
        "deep": ["292", "292 Bis", "293", "294", "295", "298", "300", "301", "302", "303", "304", "305"],
        "compare": [
            "Amenazas y coacción. La amenaza intimida y alarma; la coacción impone hacer, omitir o tolerar algo. El medio y la finalidad son la clave.",
            "Privación de libertad y secuestro. La privación de libertad restringe la libertad ambulatoria; el secuestro añade una finalidad especial prevista por la norma.",
            "Allanamiento y violación de correspondencia. El primero protege el ámbito domiciliario; la segunda, la intimidad de las comunicaciones y documentos privados.",
            "Vejaciones y torturas. Son tipos especiales que exigen la condición funcional del autor y el contexto de detención previsto. No son formas comunes de lesiones.",
        ],
        "case": [
            "Caso práctico. Una persona encierra a otra en una habitación y le exige firmar un documento. La víctima permanece allí varias horas.",
            "Separa los bienes jurídicos: libertad ambulatoria, autodeterminación y, eventualmente, patrimonio. Analiza si hay privación de libertad, amenazas o coacción, y si los hechos pueden concurrir.",
            "No elijas una figura por el nombre. Pregunta qué conducta se realizó, qué medio se empleó, qué resultado se produjo y qué finalidad tenía el autor.",
            "Revisa también las cualidades especiales del sujeto activo en los tipos que las exigen, como vejaciones y torturas o revelación de secreto profesional.",
        ],
        "errors": [
            "Errores frecuentes. Confundir amenazas con coacción; olvidar que la privación de libertad es permanente mientras subsiste; ignorar la cualidad especial del autor en los tipos que la exigen.",
            "También se falla al mezclar libertad ambulatoria con libertad sexual o con patrimonio. Delimita el bien jurídico antes de calificar.",
            "Y no conviertas una regla de agravación en un delito autónomo. Explica si la norma agrava o crea un tipo independiente.",
        ],
        "retrieval": [
            ("¿Qué diferencia hay entre amenazas y coacción?", "La amenaza intimida; la coacción impone hacer, omitir o tolerar algo."),
            ("¿Por qué la privación de libertad se considera permanente?", "Porque la situación antijurídica subsiste mientras continúa la restricción."),
            ("¿Qué exige el artículo 292 Bis?", "Vinculación estatal, privación de libertad y afectación de garantías por falta de información, conforme al tipo."),
            ("¿Qué bien jurídico protege el allanamiento de domicilio?", "La inviolabilidad del domicilio, con los requisitos legales."),
        ],
    },
    {
        "name": "Libertad sexual",
        "range": "308 a 325",
        "bien": "la libertad sexual, la indemnidad sexual, la dignidad y el desarrollo sexual de niñas, niños y adolescentes",
        "deep": ["308", "308 Bis", "309", "312", "312 Quater", "312 Quinquies", "312 Sexies", "322"],
        "compare": [
            "Violación y abuso sexual. La violación exige los elementos del acceso carnal no consentido previstos legalmente; el abuso sexual comprende actos abusivos sin acceso carnal, conforme al tipo.",
            "Artículo 308 y 308 Bis. El segundo es un tipo especial de protección por la edad de la víctima y sus reglas propias. La edad no es un detalle: integra el tipo.",
            "Captación digital y abuso sexual digital. La captación puede consumarse sin contacto físico; el abuso digital exige la conducta típica en el entorno digital. Revisa la Ley 1636.",
            "Proxenetismo y trata. La trata exige desplazamiento y finalidad de explotación; el proxenetismo regula la explotación sexual en las condiciones del tipo. No los uses como sinónimos.",
        ],
        "case": [
            "Caso práctico. Un adulto contacta a un menor por medios digitales y le propone un encuentro con fines sexuales. No hay contacto físico.",
            "Analiza el bien jurídico, la edad de la víctima, el medio empleado y la finalidad. Revisa los tipos de la Ley 1636 y no traslades automáticamente las reglas de los delitos con contacto físico.",
            "Distingue captación, abuso sexual digital, violencia sexual comercial y otros tipos del bloque. La clave está en la conducta y en los elementos típicos, no en la etiqueta.",
            "Si la ficha no tiene análisis individual, dilo: la app conserva la advertencia de verificación. No afirmes elementos que no puedas respaldar con la fuente.",
        ],
        "errors": [
            "Errores frecuentes. Usar el nombre del delito como si explicara los elementos; ignorar la edad legal y sus excepciones; confundir libertad sexual con indemnidad sexual; olvidar la Ley 1636.",
            "También es un error tratar todos los tipos como si exigieran acceso carnal, o como si el consentimiento se presumiera por la ausencia de resistencia.",
            "Trabaja con la definición legal, la edad, el medio, la finalidad y el contexto. Si el caso es dudoso, enumera los datos faltantes.",
        ],
        "retrieval": [
            ("¿Qué protege el bloque de libertad sexual?", "La libertad e indemnidad sexual, la dignidad y el desarrollo sexual, según el tipo."),
            ("¿Qué elemento distingue el artículo 308 Bis del 308?", "La edad legalmente protegida de la víctima y las reglas especiales del tipo."),
            ("¿Qué ley se menciona en los tipos de contacto digital con menores?", "La Ley 1636, según las fichas de la app."),
            ("¿Qué debe verificarse antes de afirmar un elemento de un tipo sexual?", "La fuente oficial y la ficha concreta; varias fichas están pendientes de análisis individual."),
        ],
    },
    {
        "name": "Propiedad",
        "range": "326 a 344",
        "bien": "el patrimonio, la propiedad, la posesión legítima y la seguridad económica",
        "deep": ["326", "331", "332", "333", "334", "335", "336", "337", "338", "342", "343", "344"],
        "compare": [
            "Hurto y robo. El hurto es apoderamiento sin los medios típicos del robo; el robo exige fuerza, violencia o intimidación según la norma.",
            "Robo y robo agravado. El segundo añade una circunstancia calificante legal. Identifica la agravante y no la confundas con el tipo básico.",
            "Estafa y hurto. La estafa requiere engaño, error, disposición patrimonial y perjuicio; en el hurto no hay disposición de la víctima. Si falta la disposición, revisa otra figura.",
            "Quiebra y alzamiento de bienes. La quiebra parte de la condición de comerciante y de la legislación mercantil; el alzamiento protege a los acreedores frente al fraude patrimonial del no comerciante.",
        ],
        "case": [
            "Caso práctico. Una persona obtiene un teléfono ajeno mediante engaño y luego lo vende. La víctima entrega el equipo creyendo que se lo comprará.",
            "Compara hurto, robo y estafa. El hurto es apoderamiento sin los medios típicos del robo; el robo exige fuerza, violencia o intimidación; la estafa exige engaño, error, disposición patrimonial y perjuicio.",
            "No basta con que haya un perjuicio económico. Identifica el acto de disposición y el nexo causal. Si no hay disposición, la estafa no encaja.",
            "Revisa las modalidades especiales: abuso de firma en blanco, estelionato, fraude de seguro, quiebra y alzamiento de bienes. Cada una tiene elementos propios.",
        ],
        "errors": [
            "Errores frecuentes. Llamar estafa a todo fraude; confundir hurto con robo; olvidar el acto de disposición; ignorar la finalidad de beneficio indebido.",
            "También se falla al mezclar el bien jurídico patrimonio con el objeto material: la cosa es el objeto; el patrimonio es el valor protegido.",
            "Y no memorices una pena sin verificar la fuente. Varias fichas de este bloque tienen advertencias de vigencia.",
        ],
        "retrieval": [
            ("¿Qué diferencia el hurto del robo?", "El robo exige los medios típicos de fuerza, violencia o intimidación; el hurto no."),
            ("¿Qué elementos exige la estafa?", "Engaño, error, disposición patrimonial, perjuicio y vínculo causal, con dolo y finalidad de beneficio indebido."),
            ("¿Qué protege el artículo 334?", "La libertad y la patrimonio, en el secuestro con finalidad especial."),
            ("¿Qué artículo regula el fraude de seguro?", "Artículo 338."),
        ],
    },
]

EXCLUDED = {"256", "275", "276", "281 Ter", "281 Quater", "308 Ter", "311", "314", "315", "316", "317", "324"}
VOICES = {"Profesor": "es-BO-MarceloNeural", "Estudiante": "es-BO-SofiaNeural"}
RATES = {"Profesor": "+0%", "Estudiante": "+3%"}


def words(text: str) -> int:
    return len(re.findall(r"[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+", text))


def add(block, speaker, text, pause=0.28):
    block.append({"speaker": speaker, "text": " ".join(text.split()), "pause": pause})


def article_line(a, detailed=False):
    penalty = a["penalty"].rstrip(".")
    base = f"Artículo {a['id']}, {a['title']}. {a['concept']} La pena de referencia es {penalty}."
    return base


def deep_lines(a, index):
    lines = []
    add(lines, "Profesor", article_line(a, True), 0.3)
    extra = a.get("extra") or []
    if len(extra) >= 2:
        add(lines, "Profesor", f"Elemento objetivo: {extra[0]} Elemento subjetivo: {extra[1]}", 0.25)
    if len(extra) >= 5:
        if index % 2 == 0:
            add(lines, "Estudiante", extra[3], 0.3)
            add(lines, "Profesor", f"Respuesta breve: {extra[4]}", 0.3)
        else:
            add(lines, "Profesor", f"Para el oral: {extra[3]} {extra[4]}", 0.25)
    elif len(extra) == 0:
        add(lines, "Profesor", "La ficha de este artículo no tiene análisis individual en la app. Retén la denominación, el bien jurídico y la pena; verifica los elementos en la fuente antes de afirmarlos.", 0.35)
    return lines


def build_episode(gi):
    cfg = GROUPS[gi]
    pool = [a for a in ARTICLES if a["group"] == gi]
    deep = [BY_ID[i] for i in cfg["deep"] if i in BY_ID]
    deep_ids = {a["id"] for a in deep}
    rapid = [a for a in pool if a["id"] not in deep_ids and a["id"] not in EXCLUDED]
    missing = [a["id"] for a in pool if a["id"] in EXCLUDED]

    blocks = []

    intro = []
    add(intro, "Profesor", f"Bienvenidos a Penal Studio Pro, versión extendida. Este es el bloque {cfg['name']}, artículos {cfg['range']}. Soy Marcelo y me acompaña Sofía. Vamos a estudiar para el examen oral con calma y sin inventar.", 0.4)
    add(intro, "Estudiante", "¿Cómo vamos a trabajar?", 0.25)
    add(intro, "Profesor", "Con cuatro movimientos. Primero ubicamos el bien jurídico y el mapa del bloque. Después reconstruimos los tipos penales más importantes. Luego aplicamos un caso y detectamos errores. Cerramos con preguntas de recuperación. Si una ficha no está verificada, lo digo expresamente.", 0.35)
    add(intro, "Estudiante", "¿Y los artículos que no alcanzamos a detallar?", 0.25)
    add(intro, "Profesor", "Los nombro en el recorrido rápido. La biblioteca de la app tiene el resumen ampliado de los 127 artículos. Este audio es una guía de estudio, no una transcripción de clase ni una certificación de vigencia.", 0.35)
    add(intro, "Estudiante", "Empecemos por el bien jurídico.", 0.3)
    blocks.append(("Apertura", intro))

    context = []
    add(context, "Profesor", f"Este bloque protege {cfg['bien']}. Agrupa {len(pool)} artículos. La ubicación sistemática importa porque ordena la respuesta: no es lo mismo proteger la vida que el patrimonio.", 0.35)
    add(context, "Profesor", "Antes de memorizar una pena, identifica el verbo típico, el resultado, el sujeto y el elemento subjetivo. Si no puedes nombrarlos, todavía no dominas el tipo.", 0.3)
    add(context, "Estudiante", "¿Qué diferencia hay entre bien jurídico y objeto material?", 0.3)
    add(context, "Profesor", "El bien jurídico es el valor o interés protegido; el objeto material es la cosa o persona sobre la que recae la conducta. Confundirlos es uno de los errores más caros en el oral.", 0.35)
    add(context, "Estudiante", "¿Cómo evito recitar?", 0.25)
    add(context, "Profesor", "Usa una estructura fija: artículo, denominación, bien jurídico, elemento objetivo, elemento subjetivo, pena y diferencia con la figura vecina. Si no tienes la diferencia, aún no dominas el tipo.", 0.35)
    if gi == 1:
        add(context, "Profesor", "En este bloque, la pena no es el centro. El examen suele pedir la diferencia entre figuras y la regla que excluye o modula la punibilidad. Por eso vamos a comparar antes de recitar.", 0.35)
    if missing:
        add(context, "Profesor", f"Los artículos {', '.join(missing)} aparecen como no evaluados en esta app por sus advertencias de vigencia o por ser disposiciones complementarias. No los uses para improvisar una respuesta; revisa la fuente.", 0.4)
    blocks.append(("Contexto y método", context))

    development = []
    for i, a in enumerate(deep):
        development.extend(deep_lines(a, i))
    blocks.append(("Artículos clave", development))

    compare = []
    add(compare, "Profesor", "Ahora las diferencias que suelen decidir una respuesta oral. No memorices dos definiciones: señala el elemento que cambia.", 0.35)
    for line in cfg["compare"]:
        add(compare, "Profesor", line, 0.3)
    add(compare, "Estudiante", "¿Cómo elijo la figura correcta?", 0.25)
    add(compare, "Profesor", "Por el elemento que cambia: el medio, el resultado, la calidad del sujeto, la finalidad o la relación con la víctima. Si no puedes nombrarlo, vuelve a la ficha.", 0.35)
    blocks.append(("Diferencias clave", compare))

    quick = []
    add(quick, "Profesor", "Recorrido rápido. Nombra cada figura y su pena de referencia. No es una lectura completa: es un mapa para que sepas qué te falta.", 0.35)
    for i, a in enumerate(rapid):
        text = f"Artículo {a['id']}, {a['title']}."
        if i % 3 == 0:
            text += f" Pena: {a['penalty'].rstrip('.')}."
        add(quick, "Profesor", text, 0.18)
    add(quick, "Profesor", "Si alguna de estas figuras te suena lejana, vuelve a la biblioteca y abre su resumen ampliado. El audio no reemplaza la ficha.", 0.35)
    blocks.append(("Recorrido rápido", quick))

    case = []
    for line in cfg["case"]:
        add(case, "Profesor", line, 0.35)
    add(case, "Estudiante", "¿Y si el caso encaja en dos artículos?", 0.25)
    add(case, "Profesor", "Entonces compara el elemento que cambia: el medio, el resultado, la calidad del sujeto, el consentimiento o la finalidad. No elijas por el nombre. Si la diferencia no es clara, vuelve a la fuente oficial.", 0.35)
    blocks.append(("Caso práctico", case))

    errors = []
    add(errors, "Profesor", "Ahora las trampas que más puntos cuestan.", 0.25)
    for line in cfg["errors"]:
        add(errors, "Profesor", line, 0.3)
    add(errors, "Estudiante", "¿La más grave?", 0.2)
    add(errors, "Profesor", "Afirmar una pena o un elemento sin verificarlo. Es preferible decir «la ficha está pendiente de verificación» que inventar una cifra.", 0.35)
    blocks.append(("Errores frecuentes", errors))

    retrieval = []
    add(retrieval, "Profesor", "Recuperación activa. Responde en voz alta antes de escuchar la respuesta. Si no te sale, no sigas: marca el artículo y vuelve a la ficha.", 0.35)
    for q, a in cfg["retrieval"]:
        add(retrieval, "Profesor", q, 3.4)
        add(retrieval, "Profesor", f"Respuesta. {a}", 0.5)
    blocks.append(("Recuperación activa", retrieval))

    closing = []
    add(closing, "Profesor", f"Síntesis. El bloque {cfg['name']} abarca los artículos {cfg['range']}. Para el examen, no memorices una lista suelta: organiza cada respuesta en artículo, bien jurídico, elemento objetivo, elemento subjetivo, pena y diferencia.", 0.35)
    add(closing, "Estudiante", "¿Y el siguiente paso?", 0.25)
    add(closing, "Profesor", "Abrir la biblioteca, elegir un artículo y practicar el oral sin mirar. Después vuelve a este episodio solo para corregir lo que faltó. Si detectas una ficha pendiente, contrasta la fuente oficial antes de estudiar la pena.", 0.35)
    add(closing, "Estudiante", "Nos vemos en el siguiente bloque.", 0.3)
    blocks.append(("Síntesis y cierre", closing))

    # Metadatos y líneas planas.
    all_lines = []
    chapters = []
    estimated = 0.0
    for title, lines in blocks:
        chapters.append({"t": round(estimated, 1), "title": title})
        for line in lines:
            all_lines.append((line["speaker"], line["text"]))
            estimated += words(line["text"]) / 2.55 + line["pause"]
    total_words = sum(words(t) for _, t in all_lines)
    return {
        "id": str(12 + gi),
        "group": gi,
        "title": f"{cfg['name']} · Versión extendida",
        "sub": f"Dos voces · {total_words} palabras · bloque {cfg['range']}",
        "type": "podcast",
        "extended": True,
        "duration": round(estimated, 1),
        "audioFile": f"{12 + gi}.mp3",
        "chapters": chapters,
        "lines": [[s, t] for s, t in all_lines],
        "_blocks": blocks,
        "_words": total_words,
    }


def fmt_time(seconds):
    return f"{int(seconds // 60)}:{int(seconds % 60):02d}"


def write_scripts():
    episodes = [build_episode(i) for i in range(5)]
    payload = []
    for ep in episodes:
        clean = {k: v for k, v in ep.items() if not k.startswith("_")}
        payload.append(clean)
        print(
            f"{ep['id']} · {ep['title']}: {ep['_words']} palabras · "
            f"~{fmt_time(ep['duration'])} · {len(ep['lines'])} líneas"
        )
    out = ROOT / "src/data/extended.json"
    out.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    md = ["# Guiones extendidos · Penal Studio Pro", ""]
    for ep in episodes:
        md += [f"## {ep['title']}", "", f"Duración estimada: {fmt_time(ep['duration'])} · {ep['_words']} palabras", ""]
        for title, lines in ep["_blocks"]:
            md += [f"### {title}", ""]
            for line in lines:
                md += [f"**{line['speaker']}:** {line['text']}", ""]
    (ROOT / "scripts/extended_scripts.md").write_text("\n".join(md), encoding="utf-8")
    return episodes


def run(cmd, **kwargs):
    return subprocess.run(cmd, check=True, **kwargs)


async def render_line(text, voice, rate, path, sem):
    import edge_tts

    async with sem:
        for attempt in range(4):
            try:
                await edge_tts.Communicate(
                    text, voice, rate=rate, volume="+0%", pitch="+0Hz"
                ).save(str(path))
                if path.exists() and path.stat().st_size > 1000:
                    return
            except Exception as exc:  # noqa: BLE001
                if attempt == 3:
                    raise
                await asyncio.sleep(1.5 * (attempt + 1))
        raise RuntimeError(f"No se pudo generar {path}")


def probe_duration(path):
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return float(out)


def silence_file(seconds, cache_dir):
    path = cache_dir / f"silence-{str(seconds).replace('.', '_')}.mp3"
    if not path.exists():
        run(
            [
                "ffmpeg",
                "-hide_banner",
                "-loglevel",
                "error",
                "-y",
                "-f",
                "lavfi",
                "-i",
                f"anullsrc=r=24000:cl=mono",
                "-t",
                str(seconds),
                "-c:a",
                "libmp3lame",
                "-b:a",
                "48k",
                str(path),
            ]
        )
    return path


async def render_one(ep, cache_root):
    cache = cache_root / ep["id"]
    cache.mkdir(parents=True, exist_ok=True)
    flat = []
    for title, lines in ep["_blocks"]:
        for line in lines:
            flat.append((title, line))

    sem = asyncio.Semaphore(4)

    async def job(i, line):
        path = cache / f"{i:04d}.mp3"
        if not (path.exists() and path.stat().st_size > 1000):
            await render_line(
                line["text"], VOICES[line["speaker"]], RATES[line["speaker"]], path, sem
            )
        return path

    paths = await asyncio.gather(*(job(i, line) for i, (_, line) in enumerate(flat)))

    concat = cache / "concat.txt"
    chapters = []
    timeline = 0.0
    last_chapter = None
    with concat.open("w", encoding="utf-8") as fh:
        for (title, line), path in zip(flat, paths):
            if title != last_chapter:
                chapters.append({"t": round(timeline, 1), "title": title})
                last_chapter = title
            fh.write(f"file '{path.resolve().as_posix()}'\n")
            timeline += probe_duration(path)
            pause = float(line.get("pause", 0.28))
            if pause > 0:
                sil = silence_file(pause, cache_root)
                fh.write(f"file '{sil.resolve().as_posix()}'\n")
                timeline += pause

    raw = cache / "raw.mp3"
    final = ROOT / "src/extended-audio" / ep["audioFile"]
    final.parent.mkdir(parents=True, exist_ok=True)
    run(
        [
            "ffmpeg",
            "-hide_banner",
            "-loglevel",
            "error",
            "-y",
            "-f",
            "concat",
            "-safe",
            "0",
            "-i",
            str(concat),
            "-af",
            "loudnorm=I=-16:TP=-1.5:LRA=11",
            "-c:a",
            "libmp3lame",
            "-b:a",
            "48k",
            "-ar",
            "24000",
            "-ac",
            "1",
            "-metadata",
            f"title={ep['title']}",
            "-metadata",
            "artist=Penal Studio Pro",
            "-metadata",
            "album=Derecho Penal II · UAGRM",
            str(raw),
        ]
    )
    shutil.move(str(raw), str(final))
    real = probe_duration(final)
    scale = real / timeline if timeline else 1
    ep["chapters"] = [{"t": round(c["t"] * scale, 1), "title": c["title"]} for c in chapters]
    ep["duration"] = round(real, 1)
    print(f"  {ep['id']} listo: {fmt_time(real)} · {final.stat().st_size / 1024 / 1024:.2f} MB")
    return ep


async def render_all(episodes):
    try:
        import edge_tts  # noqa: F401
    except ImportError:
        print(
            "Falta edge-tts. Ejecuta:\n"
            "  uv run --with edge-tts python scripts/generate_extended.py --render",
            file=sys.stderr,
        )
        return None
    cache_root = ROOT / ".cache/extended"
    cache_root.mkdir(parents=True, exist_ok=True)
    rendered = []
    for ep in episodes:
        print(f"Renderizando {ep['id']} · {ep['title']}…")
        rendered.append(await render_one(ep, cache_root))
    out = []
    for ep in rendered:
        out.append({k: v for k, v in ep.items() if not k.startswith("_")})
    (ROOT / "src/data/extended.json").write_text(
        json.dumps(out, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print("JSON actualizado con duraciones y capítulos reales.")
    return rendered


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--script", action="store_true", help="solo generar guiones")
    parser.add_argument("--render", action="store_true", help="solo renderizar audio")
    args = parser.parse_args()
    only_script = args.script and not args.render
    only_render = args.render and not args.script

    if only_render:
        if not (ROOT / "src/data/extended.json").exists():
            print("No existe src/data/extended.json; ejecuta primero --script.", file=sys.stderr)
            return 1
        data = json.loads((ROOT / "src/data/extended.json").read_text(encoding="utf-8"))
        # Reconstruye bloques desde los capítulos y líneas guardadas.
        episodes = []
        for item in data:
            chapters = item.get("chapters") or []
            lines = item["lines"]
            blocks = []
            # Sin marcas de bloque no se puede reconstruir con precisión; se usa un bloque único.
            blocks.append(("Episodio", [{"speaker": s, "text": t, "pause": 0.28} for s, t in lines]))
            item["_blocks"] = blocks
            item["_words"] = sum(words(t) for _, t in lines)
            episodes.append(item)
        asyncio.run(render_all(episodes))
        return 0

    # --script o sin argumentos: se generan guiones; si hay render, se renderiza.
    episodes = write_scripts()
    if only_script:
        print("Guiones listos. No se renderizó audio.")
        return 0
    asyncio.run(render_all(episodes))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
