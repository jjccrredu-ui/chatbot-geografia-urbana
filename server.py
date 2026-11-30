from __future__ import annotations
import os
"""
Servidor web local para el chatbot universitario GeoUrbana.
Usa únicamente la biblioteca estándar de Python para servir la interfaz y la API REST.
"""


import argparse
import json
import mimetypes
import threading
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any
from urllib.parse import urlparse

from gemini_tutor import (
    HAS_GENAI_SDK,
    MODEL_ID,
    generate_chat_response,
    generate_quiz_item,
    generate_quiz_session,
    get_env_api_key,
)
from knowledge_base import CURRICULUM_UNITS, GLOSSARY_TERMS, QUIZ_BANK

BASE_DIR = Path(__file__).resolve().parent
STATIC_DIR = BASE_DIR / "static"

_SESSIONS_LOCK = threading.Lock()
_SESSIONS: dict[str, dict[str, Any]] = {}


def get_session(session_id: str) -> dict[str, Any]:
    key = session_id.strip() or "default"
    with _SESSIONS_LOCK:
        if key not in _SESSIONS:
            _SESSIONS[key] = {
                "previous_interaction_id": None,
                "last_unit_id": None,
                "seen_quiz_ids": [],
            }
        return _SESSIONS[key]


def reset_session(session_id: str) -> None:
    key = session_id.strip() or "default"
    with _SESSIONS_LOCK:
        _SESSIONS[key] = {
            "previous_interaction_id": None,
            "last_unit_id": None,
            "seen_quiz_ids": [],
        }


class GeoUrbanaHandler(BaseHTTPRequestHandler):
    server_version = "GeoUrbanaHTTP/1.0"

    def log_message(self, format: str, *args: Any) -> None:
        # Formato limpio en consola sin exponer cuerpos de peticiones ni claves
        print(f"[{self.address_string()}] {format % args}")

    def _send_json(self, status: int, payload: dict[str, Any]) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _read_json_body(self) -> dict[str, Any] | None:
        length_header = self.headers.get("Content-Length", "0")
        try:
            length = int(length_header)
        except ValueError:
            return None
        if length <= 0 or length > 262_144:
            return {}
        raw = self.rfile.read(length)
        try:
            data = json.loads(raw.decode("utf-8"))
            return data if isinstance(data, dict) else None
        except (UnicodeDecodeError, json.JSONDecodeError):
            return None

    def _serve_static(self, raw_path: str) -> None:
        rel_path = raw_path.lstrip("/") or "index.html"
        target = (STATIC_DIR / rel_path).resolve()
        if not str(target).startswith(str(STATIC_DIR.resolve())) or not target.is_file():
            self.send_error(HTTPStatus.NOT_FOUND, "Archivo no encontrado")
            return

        mime_type, _ = mimetypes.guess_type(str(target))
        content_type = mime_type or "application/octet-stream"
        if content_type.startswith("text/") or content_type == "application/javascript":
            content_type = f"{content_type}; charset=utf-8"

        data = target.read_bytes()
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path == "/api/health":
            env_key_configured = bool(get_env_api_key())
            self._send_json(
                HTTPStatus.OK,
                {
                    "status": "ok",
                    "model": MODEL_ID,
                    "env_api_key_configured": env_key_configured,
                    "sdk_installed": HAS_GENAI_SDK,
                    "units_count": len(CURRICULUM_UNITS),
                    "glossary_count": len(GLOSSARY_TERMS),
                    "quiz_count": len(QUIZ_BANK),
                },
            )
            return

        if parsed.path == "/api/topics":
            units_summary = [
                {
                    "id": u["id"],
                    "code": u["code"],
                    "title": u["title"],
                    "short_title": u["short_title"],
                    "description": u["description"],
                    "starter_prompt": u["starter_prompt"],
                    "subtopics": [
                        {
                            "id": s["id"],
                            "title": s["title"],
                            "prompt": s["prompt"],
                        }
                        for s in u["subtopics"]
                    ],
                }
                for u in CURRICULUM_UNITS
            ]
            self._send_json(
                HTTPStatus.OK,
                {
                    "units": units_summary,
                    "glossary": GLOSSARY_TERMS,
                },
            )
            return

        self._serve_static(parsed.path)

    def do_POST(self) -> None:
        parsed = urlparse(self.path)
        body = self._read_json_body()
        if body is None:
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": "Cuerpo JSON inválido."})
            return

        session_id = str(body.get("session_id", "default"))

        if parsed.path == "/api/chat":
            message = str(body.get("message", "")).strip()
            if not message:
                self._send_json(HTTPStatus.BAD_REQUEST, {"error": "El mensaje no puede estar vacío."})
                return

            user_api_key = body.get("api_key")
            force_offline = bool(body.get("force_offline", False))
            unit_hint = body.get("unit_id")
            session_state = get_session(session_id)

            result = generate_chat_response(
                message=message,
                session_state=session_state,
                user_api_key=str(user_api_key) if user_api_key else None,
                force_offline=force_offline,
                unit_hint=str(unit_hint) if unit_hint else None,
            )
            self._send_json(HTTPStatus.OK, result)
            return

        if parsed.path == "/api/quiz":
            topic_id = body.get("topic_id")
            user_api_key = body.get("api_key")
            force_offline = bool(body.get("force_offline", False))
            session_state = get_session(session_id)

            item = generate_quiz_item(
                topic_id=str(topic_id) if topic_id else None,
                session_state=session_state,
                user_api_key=str(user_api_key) if user_api_key else None,
                force_offline=force_offline,
            )
            self._send_json(HTTPStatus.OK, item)
            return

        if parsed.path == "/api/quiz/session":
            topic_id = body.get("topic_id")
            count = body.get("count", 5)
            only_mc = bool(body.get("only_multiple_choice", False))
            user_api_key = body.get("api_key")
            force_offline = bool(body.get("force_offline", False))
            session_state = get_session(session_id)

            try:
                parsed_count = int(count)
            except (TypeError, ValueError):
                parsed_count = 5

            quiz_session = generate_quiz_session(
                topic_id=str(topic_id) if topic_id else None,
                count=parsed_count,
                only_multiple_choice=only_mc,
                session_state=session_state,
                user_api_key=str(user_api_key) if user_api_key else None,
                force_offline=force_offline,
            )
            self._send_json(HTTPStatus.OK, quiz_session)
            return

        if parsed.path == "/api/reset":
            reset_session(session_id)
            self._send_json(HTTPStatus.OK, {"status": "reset"})
            return

        self._send_json(HTTPStatus.NOT_FOUND, {"error": "Endpoint no encontrado."})


def create_server(host: str = "0.0.0.0", port: int = int (os.environ.get ("port", 8080))) -> ThreadingHTTPServer:
    return ThreadingHTTPServer((host, port), GeoUrbanaHandler)


def main() -> None:
    parser = argparse.ArgumentParser(description="Servidor del chatbot universitario GeoUrbana")
    parser.add_argument("--host", default="127.0.0.1", help="Dirección IP de escucha (por defecto 127.0.0.1)")
    parser.add_argument("--port", type=int, default=8000, help="Puerto HTTP (por defecto 8000)")
    args = parser.parse_args()

    server = create_server(args.host, int(os.environ.get("port", 8000)))
    env_status = "configurada" if get_env_api_key() else "no configurada (usará modo offline salvo clave en UI)"
    print(f"GeoUrbana iniciado en http://{args.host}:{args.port}")
    print(f"GEMINI_API_KEY en entorno: {env_status}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor detenido.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
