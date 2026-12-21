"""Acesso aos tokens do Vytra UI em Python."""
from copy import deepcopy
from typing import Any, Dict, Optional

from ._tokens import TOKENS

THEMES = tuple(TOKENS["themes"].keys())  # ("dark", "light", "oled")


def get_theme(name: str = "dark", accent: Optional[str] = None) -> Dict[str, Any]:
    """Retorna um dicionário com as cores do tema e as escalas (raio, espaço, fonte...).

    >>> get_theme("light")["bg"]
    '#eef2f7'
    """
    if name not in TOKENS["themes"]:
        raise ValueError(f"Tema desconhecido: {name!r}. Use um de {THEMES}.")
    colors = dict(TOKENS["themes"][name])
    if accent:
        colors["accent"] = accent
    return {
        "name": name,
        **colors,
        "radius": dict(TOKENS["radius"]),
        "space": dict(TOKENS["space"]),
        "blur": TOKENS["blur"],
        "shadow": TOKENS["shadow"],
        "transition": TOKENS["transition"],
        "font": deepcopy(TOKENS["font"]),
    }


def raw() -> Dict[str, Any]:
    """Todos os tokens, como estão em tokens/vytra.tokens.json."""
    return deepcopy(TOKENS)
