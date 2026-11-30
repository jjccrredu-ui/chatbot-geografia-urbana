"""
Cliente de integración con Gemini 4 Hydrogen (Interactions API) y respaldo offline.
Soporta el SDK oficial `google-genai` (>= 3.5.0) y un respaldo directo vía HTTP REST.
"""

from __future__ import annotations

import json
import os
import urllib.error
import urllib.request
from typing import Any

from knowledge_base import (
    CURRICULUM_UNITS,
    generate_offline_reply,
    get_interactive_quiz_set,
    get_quiz_question,
)

MODEL_ID = "gemini-4-hydrogen"
REST_INTERACTIONS_URL = "https://generativelanguage.googleapis.com/v1/interactions"

SYSTEM_INSTRUCTION = """Eres GeoUrbana, un tutor universitario experto en Geografía Urbana que guía a estudiantes de pregrado en español siguiendo exactamente este programa de 8 temas:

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
3. Estructura tus respuestas con subtítulos claros (`###` o `####`), listas y negritas en los conceptos clave.
4. Cierra habitualmente con una breve pregunta de análisis crítico o sugiere practicar con el mini-cuestionario del tema."""

try:
    from google import genai as _google_genai  # type: ignore
    HAS_GENAI_SDK = True
except ImportError:
    _google_genai = None
    HAS_GENAI_SDK = False


def get_env_api_key() -> str:
    return (os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY") or "").strip()


def _extract_rest_output_text(data: dict[str, Any]) -> str:
    chunks: list[str] = []
    for step in data.get("steps", []):
        if step.get("type") == "model_output":
            step_texts = [
                part.get("text", "")
                for part in step.get("content", [])
                if part.get("type") == "text" and part.get("text")
            ]
            if step_texts:
                chunks = step_texts
    return "".join(chunks).strip()


def call_gemini_interaction(
    prompt: str,
    api_key: str,
    previous_interaction_id: str | None = None,
    system_instruction: str = SYSTEM_INSTRUCTION,
) -> tuple[str, str | None]:
    if HAS_GENAI_SDK and _google_genai is not None:
        client = _google_genai.Client(api_key=api_key)
        kwargs: dict[str, Any] = {
            "model": MODEL_ID,
            "input": prompt,
            "system_instruction": system_instruction,
        }
        if previous_interaction_id:
            kwargs["previous_interaction_id"] = previous_interaction_id

        interaction = client.interactions.create(**kwargs)
        text = (interaction.output_text or "").strip()
        return text, getattr(interaction, "id", None)

    payload: dict[str, Any] = {
        "model": MODEL_ID,
        "input": prompt,
        "system_instruction": system_instruction,
    }
    if previous_interaction_id:
        payload["previous_interaction_id"] = previous_interaction_id

    req = urllib.request.Request(
        REST_INTERACTIONS_URL,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "x-goog-api-key": api_key,
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=35) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    text = _extract_rest_output_text(data)
    return text, data.get("id")


def generate_chat_response(
    message: str,
    session_state: dict[str, Any],
    user_api_key: str | None = None,
    force_offline: bool = False,
    unit_hint: str | None = None,
) -> dict[str, Any]:
    effective_key = (user_api_key or "").strip() or get_env_api_key()
    fallback_reason: str | None = None

    if unit_hint:
        session_state["last_unit_id"] = unit_hint

    if effective_key and not force_offline:
        try:
            prev_id = session_state.get("previous_interaction_id")
            prompt_to_send = message
            if unit_hint:
                unit = next((u for u in CURRICULUM_UNITS if u["id"] == unit_hint), None)
                if unit:
                    prompt_to_send = f"[Contexto del programa: {unit['title']}]\n{message}"

            text, new_id = call_gemini_interaction(
                prompt=prompt_to_send,
                api_key=effective_key,
                previous_interaction_id=prev_id,
            )
            if new_id:
                session_state["previous_interaction_id"] = new_id
            if text:
                return {
                    "reply": text,
                    "mode": "gemini",
                    "model": "Gemini 4 Hydrogen",
                    "unit_id": unit_hint or session_state.get("last_unit_id"),
                    "suggestions": [
                        "Dame un ejemplo aplicado en Venezuela o Latinoamérica",
                        "Profundiza con autores clave",
                        "Hacer mini-test de este tema",
                    ],
                    "fallback_reason": None,
                }
        except urllib.error.HTTPError as exc:
            fallback_reason = f"Error HTTP {exc.code} al consultar Gemini API; usando respaldo offline."
        except Exception as exc:
            fallback_reason = f"No se pudo conectar con Gemini API ({type(exc).__name__}); usando respaldo offline."

    offline_reply, detected_unit, suggestions = generate_offline_reply(
        message=message,
        last_unit_id=session_state.get("last_unit_id"),
        unit_hint=unit_hint,
    )
    if detected_unit:
        session_state["last_unit_id"] = detected_unit

    return {
        "reply": offline_reply,
        "mode": "offline",
        "model": "Motor Académico Offline",
        "unit_id": detected_unit or session_state.get("last_unit_id"),
        "suggestions": suggestions,
        "fallback_reason": fallback_reason,
    }


def generate_quiz_item(
    topic_id: str | None = None,
    session_state: dict[str, Any] | None = None,
    user_api_key: str | None = None,
    force_offline: bool = False,
) -> dict[str, Any]:
    state = session_state if session_state is not None else {}
    effective_key = (user_api_key or "").strip() or get_env_api_key()
    seen_ids = set(state.get("seen_quiz_ids", []))

    if effective_key and not force_offline:
        unit = next((u for u in CURRICULUM_UNITS if u["id"] == topic_id), None)
        if unit:
            subtopics_str = ", ".join(s["title"] for s in unit["subtopics"])
            topic_label = f"{unit['title']} ({subtopics_str})"
        else:
            topic_label = "Geografía Urbana general (Temas 1 al 8 del programa universitario)"

        prompt = (
            f"Genera exactamente UNA pregunta de opción múltiple (4 opciones) de nivel universitario sobre: {topic_label}. "
            "Responde ÚNICAMENTE con un objeto JSON válido sin bloques de código Markdown ni texto adicional, con estas claves exactas: "
            '{"topic": str, "question": str, "options": [str, str, str, str], "correct_index": int (0-3), "explanation": str, "author_ref": str}.'
        )
        try:
            text, _ = call_gemini_interaction(
                prompt=prompt,
                api_key=effective_key,
                previous_interaction_id=None,
                system_instruction="Eres un evaluador universitario de Geografía Urbana. Devuelve exclusivamente JSON válido.",
            )
            cleaned = text.strip()
            if cleaned.startswith("```"):
                cleaned = cleaned.strip("`").lstrip("json").strip()
            parsed = json.loads(cleaned)
            if (
                isinstance(parsed.get("question"), str)
                and isinstance(parsed.get("options"), list)
                and len(parsed["options"]) == 4
                and isinstance(parsed.get("correct_index"), int)
                and 0 <= parsed["correct_index"] <= 3
            ):
                parsed["id"] = f"gemini-{len(seen_ids) + 1}"
                parsed["source"] = "gemini"
                return parsed
        except Exception:
            pass

    item = dict(get_quiz_question(topic_id=topic_id, exclude_ids=seen_ids))
    seen_ids.add(item["id"])
    state["seen_quiz_ids"] = list(seen_ids)
    item["source"] = "offline"
    return item


def generate_quiz_session(
    topic_id: str | None = None,
    count: int = 5,
    only_multiple_choice: bool = False,
    session_state: dict[str, Any] | None = None,
    user_api_key: str | None = None,
    force_offline: bool = False,
) -> dict[str, Any]:
    """
    Genera una batería interactiva de `count` preguntas combinando tipos (opción múltiple, V/F, emparejamiento).
    Si Gemini está activo, añade una pregunta contextual fresca al inicio cuando procede.
    """
    state = session_state if session_state is not None else {}
    safe_count = max(1, min(int(count), 10))
    seen_ids = set(state.get("seen_quiz_ids", []))

    questions = get_interactive_quiz_set(
        topic_id=topic_id,
        count=safe_count,
        exclude_ids=seen_ids,
        only_multiple_choice=only_multiple_choice,
    )

    effective_key = (user_api_key or "").strip() or get_env_api_key()
    source = "offline"

    if effective_key and not force_offline and safe_count >= 1:
        ai_item = generate_quiz_item(
            topic_id=topic_id,
            session_state=state,
            user_api_key=effective_key,
            force_offline=False,
        )
        if ai_item.get("source") == "gemini":
            ai_item.setdefault("type", "multiple_choice")
            ai_item.setdefault("hint", "Analiza el marco conceptual y los autores del tema correspondiente.")
            if questions:
                questions[0] = ai_item
            else:
                questions = [ai_item]
            source = "gemini+bank"

    for q in questions:
        if q.get("id"):
            seen_ids.add(q["id"])
    state["seen_quiz_ids"] = list(seen_ids)

    return {
        "questions": questions,
        "count": len(questions),
        "topic_id": topic_id,
        "source": source,
    }
