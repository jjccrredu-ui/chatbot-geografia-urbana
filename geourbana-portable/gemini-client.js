/**
 * Cliente puro de navegador para Gemini 4 Hydrogen (Interactions API) con respaldo offline.
 * Funciona directamente en Android y Windows sin servidor Python.
 */
(function (global) {
  "use strict";

  const MODEL_ID = "gemini-4-hydrogen";
  const REST_INTERACTIONS_URL = "https://generativelanguage.googleapis.com/v1/interactions";

  const SYSTEM_INSTRUCTION = `Eres GeoUrbana, un tutor universitario experto en Geografía Urbana que guía a estudiantes de pregrado en español siguiendo exactamente este programa de 8 temas:

- TEMA 1: Visión General de la Geografía Urbana (visión panorámica, lo urbano vs. lo rural, conceptos básicos como sitio/situación/tasa de urbanización, visión geográfica del fenómeno urbano).
- TEMA 2: El Sistema Urbano (crecimiento urbano, estructura urbana y modelos clásicos/latinoamericanos, morfología urbana: trama/parcelario/edificación, tipologías de plano urbano).
- TEMA 3: La Función Urbana (concepto, clasificación, determinación mediante PEA/base económica/Nelson/cociente de localización, relación con situación geográfica y representación gráfica/cartográfica).
- TEMA 4: Sistema de Ciudades (Teoría General de Sistemas aplicada a la ciudad, sistema de ciudades, Christaller y rango-tamaño/primacía, elementos nodales/flujos/hinterland, planificación urbana regional).
- TEMA 5: Tecnologías Geoespaciales aplicadas a la Geografía Urbana (SIG, bases de datos espaciales, cartografía digital, teledetección e índices NDVI/NDBI/LST, herramientas como QGIS/PostGIS/GEE y casos prácticos).
- TEMA 6: Procesos Urbanos, Dinámicas Espaciales y Servicios Públicos (crecimiento, expansión y ritmos urbanos; centro histórico, ensanches y periferias; actividad industrial y metropolización; riesgos naturales y antropogénicos; servicios de agua, energía, residuos y catastro).
- TEMA 7: Geografía Urbana, Ordenación Territorial y Políticas Públicas (evolución de la ordenación territorial, integración de sistemas urbanos, políticas públicas y planificación en Venezuela, marco legal: LOOT 1983, LOOU 1987, LOPPM, e instrumentos: POU, PDUL, esquemas de ordenamiento sumario).
- TEMA 8: Sostenibilidad, Percepción y Nuevas Perspectivas (ecología y metabolismo urbano de Wolman, indicadores ambientales y ODS 11, ciudad compacta vs. dispersa, geografía de la percepción con Kevin Lynch y mapas mentales, dimensión social y derecho a la ciudad).

Lineamientos pedagógicos:
1. Explica con rigor académico universitario, citando autores pertinentes y conectando siempre cada duda con el Tema del programa que corresponda.
2. En el Tema 7 y en ejemplos regionales, presta especial atención al contexto venezolano y latinoamericano (sin inventar cifras censales ni artículos legales no verificados; si un dato depende de una ordenanza o censo específico, indícalo).
3. Estructura tus respuestas con subtítulos claros (\`###\` o \`####\`), listas y negritas en los conceptos clave.
4. Cierra habitualmente con una breve pregunta de análisis crítico o sugiere practicar con el mini-cuestionario del tema.`;

  function extractRestOutputText(data) {
    let chunks = [];
    const steps = Array.isArray(data && data.steps) ? data.steps : [];
    for (const step of steps) {
      if (step && step.type === "model_output" && Array.isArray(step.content)) {
        const texts = step.content
          .filter((part) => part && part.type === "text" && part.text)
          .map((part) => part.text);
        if (texts.length > 0) chunks = texts;
      }
    }
    return chunks.join("").trim();
  }

  async function callGeminiInteraction({
    prompt,
    apiKey,
    previousInteractionId = null,
    systemInstruction = SYSTEM_INSTRUCTION,
  }) {
    const payload = {
      model: MODEL_ID,
      input: prompt,
      system_instruction: systemInstruction,
    };
    if (previousInteractionId) {
      payload.previous_interaction_id = previousInteractionId;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 35000);
    try {
      const resp = await fetch(REST_INTERACTIONS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      if (!resp.ok) {
        const err = new Error(`HTTP ${resp.status}`);
        err.httpStatus = resp.status;
        throw err;
      }
      const data = await resp.json();
      return {
        text: extractRestOutputText(data),
        id: data.id || null,
      };
    } finally {
      clearTimeout(timeoutId);
    }
  }

  async function generateChatResponse({
    message,
    sessionState,
    userApiKey = "",
    forceOffline = false,
    unitHint = null,
  }) {
    const kb = global.GeoUrbanaKB;
    const effectiveKey = String(userApiKey || "").trim();
    let fallbackReason = null;

    if (unitHint) {
      sessionState.lastUnitId = unitHint;
    }

    if (effectiveKey && !forceOffline) {
      try {
        let promptToSend = message;
        if (unitHint) {
          const unit = kb.CURRICULUM_UNITS.find((u) => u.id === unitHint);
          if (unit) {
            promptToSend = `[Contexto del programa: ${unit.title}]\n${message}`;
          }
        }
        const res = await callGeminiInteraction({
          prompt: promptToSend,
          apiKey: effectiveKey,
          previousInteractionId: sessionState.previousInteractionId || null,
        });
        if (res.id) {
          sessionState.previousInteractionId = res.id;
        }
        if (res.text) {
          return {
            reply: res.text,
            mode: "gemini",
            model: "Gemini 4 Hydrogen",
            unit_id: unitHint || sessionState.lastUnitId || null,
            suggestions: [
              "Dame un ejemplo aplicado en Venezuela o Latinoamérica",
              "Profundiza con autores clave",
              "Hacer mini-test de este tema",
            ],
            fallback_reason: null,
          };
        }
      } catch (err) {
        if (err && err.httpStatus) {
          fallbackReason = `Error HTTP ${err.httpStatus} al consultar Gemini API; usando respaldo offline.`;
        } else {
          fallbackReason = "No se pudo conectar con Gemini API; usando respaldo offline.";
        }
      }
    }

    const offline = kb.generateOfflineReply(
      message,
      sessionState.lastUnitId || null,
      unitHint || null
    );
    if (offline.unitId) {
      sessionState.lastUnitId = offline.unitId;
    }

    return {
      reply: offline.reply,
      mode: "offline",
      model: "Motor Académico Offline",
      unit_id: offline.unitId || sessionState.lastUnitId || null,
      suggestions: offline.suggestions,
      fallback_reason: fallbackReason,
    };
  }

  async function generateQuizItem({
    topicId = null,
    sessionState = {},
    userApiKey = "",
    forceOffline = false,
  }) {
    const kb = global.GeoUrbanaKB;
    const effectiveKey = String(userApiKey || "").trim();
    const seenIds = new Set(sessionState.seenQuizIds || []);

    if (effectiveKey && !forceOffline) {
      const unit = kb.CURRICULUM_UNITS.find((u) => u.id === topicId);
      const topicLabel = unit
        ? `${unit.title} (${unit.subtopics.map((s) => s.title).join(", ")})`
        : "Geografía Urbana general (Temas 1 al 8 del programa universitario)";

      const prompt =
        `Genera exactamente UNA pregunta de opción múltiple (4 opciones) de nivel universitario sobre: ${topicLabel}. ` +
        "Responde ÚNICAMENTE con un objeto JSON válido sin bloques de código Markdown ni texto adicional, con estas claves exactas: " +
        '{"topic": str, "question": str, "options": [str, str, str, str], "correct_index": int (0-3), "hint": str, "explanation": str, "author_ref": str}.';

      try {
        const res = await callGeminiInteraction({
          prompt,
          apiKey: effectiveKey,
          previousInteractionId: null,
          systemInstruction:
            "Eres un evaluador universitario de Geografía Urbana. Devuelve exclusivamente JSON válido.",
        });
        let cleaned = (res.text || "").trim();
        if (cleaned.startsWith("```")) {
          cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/```$/, "").trim();
        }
        const parsed = JSON.parse(cleaned);
        if (
          typeof parsed.question === "string" &&
          Array.isArray(parsed.options) &&
          parsed.options.length === 4 &&
          Number.isInteger(parsed.correct_index) &&
          parsed.correct_index >= 0 &&
          parsed.correct_index <= 3
        ) {
          parsed.id = `gemini-${seenIds.size + 1}`;
          parsed.type = "multiple_choice";
          parsed.topic_id = topicId || null;
          parsed.hint = parsed.hint || "Relaciona la pregunta con los autores y conceptos clave del tema.";
          parsed.source = "gemini";
          return parsed;
        }
      } catch (_) {
        // Respaldo silencioso al banco curado
      }
    }

    const item = kb.getQuizQuestion(topicId, seenIds);
    seenIds.add(item.id);
    sessionState.seenQuizIds = Array.from(seenIds);
    item.source = "offline";
    return item;
  }

  async function generateQuizSession({
    topicId = null,
    count = 5,
    onlyMultipleChoice = false,
    sessionState = {},
    userApiKey = "",
    forceOffline = false,
  }) {
    const kb = global.GeoUrbanaKB;
    const safeCount = Math.max(1, Math.min(Number(count) || 5, 10));
    const seenIds = new Set(sessionState.seenQuizIds || []);
    const questions = kb.getInteractiveQuizSet({
      topicId,
      count: safeCount,
      excludeIds: seenIds,
      onlyMultipleChoice,
    });

    const effectiveKey = String(userApiKey || "").trim();
    let source = "offline";

    if (effectiveKey && !forceOffline && safeCount >= 1) {
      const aiItem = await generateQuizItem({
        topicId,
        sessionState,
        userApiKey: effectiveKey,
        forceOffline: false,
      });
      if (aiItem && aiItem.source === "gemini") {
        if (questions.length > 0) {
          questions[0] = aiItem;
        } else {
          questions.push(aiItem);
        }
        source = "gemini+bank";
      }
    }

    for (const q of questions) {
      if (q && q.id) seenIds.add(q.id);
    }
    sessionState.seenQuizIds = Array.from(seenIds);

    return {
      questions,
      count: questions.length,
      topic_id: topicId,
      source,
    };
  }

  global.GeoUrbanaGemini = {
    MODEL_ID,
    generateChatResponse,
    generateQuizItem,
    generateQuizSession,
  };
})(window);
