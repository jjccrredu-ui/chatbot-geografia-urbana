"""
Genera la base de conocimiento JS (`geourbana-portable/knowledge-base.js`) a partir de
`knowledge_base.py` y empaqueta la aplicación completa en un único archivo HTML portable
(`GeoUrbana-Portable.html`) listo para abrir en cualquier navegador de Android o Windows.
"""

from __future__ import annotations

import json
from pathlib import Path

from knowledge_base import CURRICULUM_UNITS, GLOSSARY_TERMS, QUIZ_BANK

ROOT_DIR = Path(__file__).resolve().parent
PORTABLE_DIR = ROOT_DIR / "geourbana-portable"
SINGLE_FILE_OUTPUT = ROOT_DIR / "GeoUrbana-Portable.html"

KB_JS_TEMPLATE = """/**
 * Base de conocimiento académica y motor de respuesta/evaluación offline para GeoUrbana Portable.
 * Generado automáticamente desde knowledge_base.py.
 */
(function (global) {
  "use strict";

  const CURRICULUM_UNITS = __UNITS_JSON__;
  const GLOSSARY_TERMS = __GLOSSARY_JSON__;
  const QUIZ_BANK = __QUIZ_JSON__;

  function normalizeText(text) {
    return String(text || "")
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\\u0300-\\u036f]/g, "")
      .replace(/[^a-z0-9\\s]/g, " ");
  }

  function scoreTextMatch(queryNorm, keywords, extraText) {
    let score = 0;
    for (const kw of keywords || []) {
      const kwNorm = normalizeText(kw).trim();
      if (kwNorm && queryNorm.includes(kwNorm)) {
        score += 4 + kwNorm.split(/\\s+/).length * 2;
      }
    }
    const extraNorm = normalizeText(extraText || "");
    for (const token of queryNorm.split(/\\s+/)) {
      if (token.length >= 4 && extraNorm.includes(token)) {
        score += 2;
      }
    }
    return score;
  }

  function findMatchingGlossary(queryNorm) {
    const matches = [];
    for (const item of GLOSSARY_TERMS) {
      const termNorm = normalizeText(item.term);
      const authorNorm = normalizeText(item.author);
      const termWords = termNorm.split(/\\s+/).filter((w) => w.length >= 5);
      const authorWords = authorNorm.split(/\\s+/).filter((w) => w.length >= 5);
      if (
        queryNorm.includes(termNorm.trim()) ||
        termWords.some((w) => queryNorm.includes(w)) ||
        authorWords.some((w) => queryNorm.includes(w))
      ) {
        matches.push(item);
      }
    }
    return matches;
  }

  function formatFullUnit(unit, includeCase = true) {
    const sections = [`### ${unit.title}\\n`];
    for (const sub of unit.subtopics) {
      sections.push(sub.content);
    }
    if (includeCase) {
      sections.push(unit.case_study);
    }
    sections.push(unit.critical_question);
    return sections.join("\\n\\n");
  }

  function generateOfflineReply(message, lastUnitId = null, unitHint = null) {
    const queryNorm = normalizeText(message);
    const tokens = new Set(queryNorm.split(/\\s+/).filter(Boolean));

    if (
      tokens.size <= 4 &&
      ["hola", "buenas", "hey", "saludos", "ayuda", "temario"].some((g) => tokens.has(g))
    ) {
      const listado = CURRICULUM_UNITS.map((u) => `- **${u.title}:** ${u.description}`).join("\\n");
      const reply =
        "¡Hola! Soy **GeoUrbana**, tu tutor universitario portable de **Geografía Urbana**.\\n\\n" +
        "Estos son los 8 temas que podemos desarrollar paso a paso:\\n\\n" +
        `${listado}\\n\\n` +
        "Selecciona un tema o subtema en la barra lateral, o escríbeme tu duda para comenzar.";
      return {
        reply,
        unitId: unitHint || lastUnitId,
        suggestions: [
          "Desarrolla el Tema 1 completo",
          "Explica los tipos de plano urbano (Tema 2)",
          "¿Qué son el POU y el PDUL en Venezuela? (Tema 7)",
        ],
      };
    }

    const temaMatch = queryNorm.match(/\\btema\\s*([1-8])\\b/);
    const explicitUnitId = temaMatch ? `tema-${temaMatch[1]}` : unitHint;

    const wantsCase = ["caso de estudio", "ejemplo real", "ejemplo aplicado", "ejemplo"].some((w) =>
      queryNorm.includes(w)
    );
    const wantsFullTema = [
      "desarrolla el tema",
      "tema completo",
      "resumen completo",
      "todo el tema",
    ].some((w) => queryNorm.includes(w));

    let bestUnit = null;
    let bestUnitScore = 0;
    let bestSub = null;
    let bestSubUnit = null;
    let bestSubScore = 0;

    for (const unit of CURRICULUM_UNITS) {
      let uScore = scoreTextMatch(queryNorm, unit.keywords, `${unit.title} ${unit.description}`);
      if (explicitUnitId === unit.id) uScore += 20;
      if (uScore > bestUnitScore) {
        bestUnitScore = uScore;
        bestUnit = unit;
      }

      for (const sub of unit.subtopics) {
        let sScore = scoreTextMatch(queryNorm, sub.keywords, sub.title);
        if (explicitUnitId === unit.id) sScore += 3;
        if (sScore > bestSubScore) {
          bestSubScore = sScore;
          bestSub = sub;
          bestSubUnit = unit;
        }
      }
    }

    const activeId = explicitUnitId || lastUnitId;
    if (bestUnitScore === 0 && bestSubScore === 0 && activeId) {
      const matchedUnit = CURRICULUM_UNITS.find((u) => u.id === activeId);
      if (matchedUnit) {
        if (wantsCase) {
          return {
            reply: `### Caso de estudio — ${matchedUnit.title}\\n\\n${matchedUnit.case_study}\\n\\n${matchedUnit.critical_question}`,
            unitId: matchedUnit.id,
            suggestions: [`Desarrollar todo el ${matchedUnit.code}`, "Hacer mini-test de este tema"],
          };
        }
        if (
          ["profundiza", "autores", "critica", "mas detalle", "ampliar"].some((w) =>
            queryNorm.includes(w)
          )
        ) {
          return {
            reply: formatFullUnit(matchedUnit),
            unitId: matchedUnit.id,
            suggestions: ["Hacer mini-test de este tema", "Consultar términos en el glosario"],
          };
        }
      }
    }

    if (bestUnit && (wantsFullTema || (explicitUnitId === bestUnit.id && bestSubScore < 8))) {
      const firstSub = bestUnit.subtopics[0];
      return {
        reply: formatFullUnit(bestUnit),
        unitId: bestUnit.id,
        suggestions: [`Profundizar en: ${firstSub.title}`, "Hacer mini-test de este tema"],
      };
    }

    if (bestSub && bestSubUnit && bestSubScore >= 5) {
      const otherSubs = bestSubUnit.subtopics
        .filter((s) => s.id !== bestSub.id)
        .slice(0, 2)
        .map((s) => s.title);
      const parts = [`### ${bestSubUnit.title}`, bestSub.content];
      if (wantsCase || bestSubScore >= 7) {
        parts.push(bestSubUnit.case_study);
      }
      parts.push(bestSubUnit.critical_question);
      const suggestions = otherSubs.map((t) => `Explicar: ${t}`);
      suggestions.push("Hacer mini-test de este tema");
      return {
        reply: parts.join("\\n\\n"),
        unitId: bestSubUnit.id,
        suggestions,
      };
    }

    if (bestUnit && bestUnitScore > 0) {
      return {
        reply: formatFullUnit(bestUnit),
        unitId: bestUnit.id,
        suggestions: [`Caso aplicado del ${bestUnit.code}`, "Hacer mini-test de este tema"],
      };
    }

    const glossaryHits = findMatchingGlossary(queryNorm);
    if (glossaryHits.length > 0) {
      const lines = ["### Conceptos del Glosario de Geografía Urbana\\n"];
      for (const g of glossaryHits.slice(0, 3)) {
        lines.push(`- **${g.term}** (*${g.author}*): ${g.definition}`);
      }
      return {
        reply: lines.join("\\n\\n"),
        unitId: lastUnitId,
        suggestions: ["Desarrollar el Tema relacionado", "Hacer un mini-test"],
      };
    }

    const listado = CURRICULUM_UNITS.map((u) => `- **${u.title}**`).join("\\n");
    return {
      reply:
        "Estoy en **Modo Académico Offline Portable**. Puedes elegir cualquiera de los 8 temas en el menú o preguntar por conceptos clave del programa:\\n\\n" +
        `${listado}\\n\\n` +
        "*Tip:* Si tienes internet y una clave API de Gemini, puedes activarla en **Configurar Gemini / Modo**.",
      unitId: lastUnitId,
      suggestions: [
        "Desarrollar el Tema 1",
        "Explicar POU y PDUL (Tema 7)",
        "Hacer mini-test",
      ],
    };
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function prepareQuizItem(rawItem) {
    const item = JSON.parse(JSON.stringify(rawItem));
    item.type = item.type || "multiple_choice";
    item.hint = item.hint || "Relaciona la pregunta con los autores y conceptos clave del tema.";
    if (item.type === "matching") {
      const pairs = item.pairs || [];
      const rights = pairs.map((p) => p.right);
      let shuffled = shuffleArray(rights);
      if (shuffled.length > 1) {
        for (let k = 0; k < 5; k++) {
          if (shuffled.some((val, idx) => val !== rights[idx])) break;
          shuffled = shuffleArray(rights);
        }
      }
      item.right_options = shuffled;
    }
    return item;
  }

  function selectVariedFromPool(pool, count) {
    const byType = {};
    for (const q of pool) {
      const qType = q.type || "multiple_choice";
      if (!byType[qType]) byType[qType] = [];
      byType[qType].push(q);
    }
    for (const key of Object.keys(byType)) {
      byType[key] = shuffleArray(byType[key]);
    }

    const selected = [];
    const typeOrder = ["multiple_choice", "true_false", "matching"];
    const target = Math.min(count, pool.length);
    while (selected.length < target) {
      let progressed = false;
      for (const t of typeOrder) {
        const bucket = byType[t] || [];
        if (bucket.length > 0 && selected.length < target) {
          selected.push(prepareQuizItem(bucket.shift()));
          progressed = true;
        }
      }
      if (!progressed) break;
    }
    return selected;
  }

  function getQuizQuestion(topicId = null, excludeIds = new Set()) {
    let candidates = QUIZ_BANK;
    if (topicId) {
      const filtered = QUIZ_BANK.filter((q) => q.topic_id === topicId);
      if (filtered.length > 0) candidates = filtered;
    }
    let available = candidates.filter((q) => !excludeIds.has(q.id));
    if (available.length === 0) available = candidates;
    const chosen = available[Math.floor(Math.random() * available.length)];
    return prepareQuizItem(chosen);
  }

  function getInteractiveQuizSet({
    topicId = null,
    count = 5,
    excludeIds = new Set(),
    onlyMultipleChoice = false,
  } = {}) {
    const basePool = QUIZ_BANK.filter(
      (q) => !onlyMultipleChoice || (q.type || "multiple_choice") === "multiple_choice"
    );

    if (topicId) {
      const topicPool = basePool.filter((q) => q.topic_id === topicId);
      const freshTopic = topicPool.filter((q) => !excludeIds.has(q.id));
      if (freshTopic.length < count) {
        const restTopic = shuffleArray(topicPool.filter((q) => !freshTopic.includes(q)));
        freshTopic.push(...restTopic);
      }
      const selected = selectVariedFromPool(freshTopic, count);
      if (selected.length < count) {
        const selectedIds = new Set(selected.map((q) => q.id));
        const extraPool = basePool.filter(
          (q) => q.topic_id !== topicId && !selectedIds.has(q.id)
        );
        selected.push(...selectVariedFromPool(extraPool, count - selected.length));
      }
      return selected;
    }

    const fresh = basePool.filter((q) => !excludeIds.has(q.id));
    if (fresh.length < count) {
      const rest = shuffleArray(basePool.filter((q) => !fresh.includes(q)));
      fresh.push(...rest);
    }
    return selectVariedFromPool(fresh, count);
  }

  global.GeoUrbanaKB = {
    CURRICULUM_UNITS,
    GLOSSARY_TERMS,
    QUIZ_BANK,
    generateOfflineReply,
    getQuizQuestion,
    getInteractiveQuizSet,
  };
})(window);
"""


def build() -> None:
    PORTABLE_DIR.mkdir(parents=True, exist_ok=True)

    kb_js = (
        KB_JS_TEMPLATE
        .replace("__UNITS_JSON__", json.dumps(CURRICULUM_UNITS, ensure_ascii=False, indent=2))
        .replace("__GLOSSARY_JSON__", json.dumps(GLOSSARY_TERMS, ensure_ascii=False, indent=2))
        .replace("__QUIZ_JSON__", json.dumps(QUIZ_BANK, ensure_ascii=False, indent=2))
    )
    (PORTABLE_DIR / "knowledge-base.js").write_text(kb_js, encoding="utf-8")

    html = (PORTABLE_DIR / "index.html").read_text(encoding="utf-8")
    css = (PORTABLE_DIR / "styles.css").read_text(encoding="utf-8")
    gemini_js = (PORTABLE_DIR / "gemini-client.js").read_text(encoding="utf-8")
    app_js = (PORTABLE_DIR / "app.js").read_text(encoding="utf-8")
    icon_svg = (PORTABLE_DIR / "icon.svg").read_text(encoding="utf-8")

    # Incrustar SVG como data URI y eliminar enlaces externos de manifest/scripts para un único HTML autocontenido
    import base64
    import re
    icon_b64 = base64.b64encode(icon_svg.encode("utf-8")).decode("ascii")

    def safe_inline_js(code: str) -> str:
        return re.sub(r"</script", "<\\/script", code, flags=re.IGNORECASE)

    bundled = html
    bundled = bundled.replace('<link rel="manifest" href="manifest.webmanifest" />\n', "")
    bundled = bundled.replace(
        '<link rel="icon" type="image/svg+xml" href="icon.svg" />',
        f'<link rel="icon" type="image/svg+xml" href="data:image/svg+xml;base64,{icon_b64}" />',
    )
    bundled = bundled.replace(
        '<link rel="stylesheet" href="styles.css" />',
        f"<style>\n{css}\n</style>",
    )
    bundled = bundled.replace(
        '  <script src="knowledge-base.js"></script>\n  <script src="gemini-client.js"></script>\n  <script src="app.js"></script>',
        f"  <script>\n{safe_inline_js(kb_js)}\n  </script>\n  <script>\n{safe_inline_js(gemini_js)}\n  </script>\n  <script>\n{safe_inline_js(app_js)}\n  </script>",
    )

    SINGLE_FILE_OUTPUT.write_text(bundled, encoding="utf-8")
    print(f"Generado knowledge-base.js ({len(kb_js)} bytes)")
    print(f"Generado {SINGLE_FILE_OUTPUT.name} ({len(bundled)} bytes)")


if __name__ == "__main__":
    build()
