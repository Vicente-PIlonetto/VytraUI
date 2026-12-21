# Gerado por scripts/build-tokens.mjs a partir de tokens/vytra.tokens.json. Não edite à mão.
from typing import Any, Dict

TOKENS: Dict[str, Any] = {
    "name": "Vytra UI",
    "themes": {
        "dark": {
            "bg": "#10141c",
            "text": "#f1f5f9",
            "muted": "#a3aec2",
            "accent": "#8bbcea",
            "on-accent": "#10141c",
            "glass": "rgba(255, 255, 255, 0.07)",
            "glass-solid": "#1a1f29",
            "border": "rgba(255, 255, 255, 0.14)",
            "danger": "#f2a7a0"
        },
        "light": {
            "bg": "#eef2f7",
            "text": "#10141c",
            "muted": "#4a5568",
            "accent": "#2f6ea8",
            "on-accent": "#ffffff",
            "glass": "rgba(255, 255, 255, 0.55)",
            "glass-solid": "#ffffff",
            "border": "rgba(16, 20, 28, 0.12)",
            "danger": "#b4382c"
        },
        "oled": {
            "bg": "#000000",
            "text": "#f1f5f9",
            "muted": "#a3aec2",
            "accent": "#8bbcea",
            "on-accent": "#000000",
            "glass": "rgba(255, 255, 255, 0.06)",
            "glass-solid": "#0d0d0f",
            "border": "rgba(255, 255, 255, 0.12)",
            "danger": "#f2a7a0"
        }
    },
    "radius": {
        "sm": "2px",
        "md": "4px",
        "lg": "8px"
    },
    "space": {
        "xs": "4px",
        "sm": "8px",
        "md": "16px",
        "lg": "24px",
        "xl": "32px"
    },
    "blur": "20px",
    "shadow": "0 8px 24px rgba(0, 0, 0, 0.15)",
    "transition": "180ms ease",
    "font": {
        "family": "\"Inter\", \"Segoe UI\", system-ui, -apple-system, sans-serif",
        "size": {
            "caption": "12px",
            "label": "13px",
            "body": "15px",
            "subtitle": "18px",
            "title": "24px",
            "display": "32px"
        },
        "weight": {
            "light": 300,
            "regular": 400,
            "medium": 500
        }
    }
}
