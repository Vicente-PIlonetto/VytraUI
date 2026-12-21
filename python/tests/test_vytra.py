import pytest

import vytra
from vytra import qt, web


def test_themes_available():
    assert vytra.THEMES == ("dark", "light", "oled")


def test_get_theme_values_and_accent():
    t = vytra.get_theme("dark")
    assert t["bg"] == "#10141c"
    assert t["radius"]["md"] == "4px"
    assert vytra.get_theme("dark", accent="#ff8800")["accent"] == "#ff8800"


def test_unknown_theme_raises():
    with pytest.raises(ValueError):
        vytra.get_theme("neon")


def test_qss_uses_theme_colors():
    qss = qt.stylesheet("light", accent="#123456")
    assert "#eef2f7" in qss
    assert "#123456" in qss
    assert qss.count("{") == qss.count("}")


class _FakeApp:
    def __init__(self):
        self.sheet = None

    def setStyleSheet(self, s):
        self.sheet = s


def test_apply_sets_stylesheet_and_auto_falls_back_to_dark():
    app = _FakeApp()
    assert qt.apply(app, "auto") == "dark"
    assert "#10141c" in app.sheet


def test_web_css_is_packaged():
    text = web.css()
    assert "--vytra-accent" in text
    assert ".vytra-btn" in text
