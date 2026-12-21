"""Vytra UI para projetos web em Python (Flask, Django, FastAPI, Streamlit...).

O CSS é o mesmo do pacote @vytra/css, empacotado junto.

    from vytra.web import css, css_path

    # Flask / FastAPI: devolva css() numa rota, ou copie css_path() para a pasta static.
    # Streamlit: st.markdown(f"<style>{vytra.web.css()}</style>", unsafe_allow_html=True)

No HTML, defina o tema em <html data-vytra-theme="dark|light|oled|auto">
e use as classes .vytra-btn, .vytra-surface, .vytra-card, .vytra-input, .vytra-nav...
"""
from importlib import resources
from pathlib import Path


def css_path() -> Path:
    """Caminho do arquivo vytra.css instalado com o pacote."""
    return Path(str(resources.files("vytra") / "static" / "vytra.css"))


def css() -> str:
    """Conteúdo completo do vytra.css (tokens + componentes)."""
    return css_path().read_text(encoding="utf-8")
