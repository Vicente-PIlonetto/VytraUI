"""Tema Vytra UI para aplicações Qt (PySide6, PyQt6, PySide2, PyQt5).

O Qt não tem desfoque de fundo em folhas de estilo, então as superfícies usam
`glass-solid`, a alternativa sólida prevista no design system.

Uso:
    from PySide6.QtWidgets import QApplication
    import vytra.qt

    app = QApplication([])
    vytra.qt.apply(app, theme="dark", accent="#8bbcea")

Botão primário:  botao.setProperty("variant", "primary")
Botão fantasma:  botao.setProperty("variant", "ghost")
Card de vidro:   frame.setProperty("vytra", "card")
Texto secundário: label.setProperty("vytra", "muted")
"""
from typing import Any, Optional

from .tokens import get_theme


def _px(value: str) -> int:
    return int(float(str(value).replace("px", "")))


def stylesheet(theme: str = "dark", accent: Optional[str] = None) -> str:
    """Gera a folha de estilo (QSS) do Vytra UI para o tema pedido."""
    t = get_theme(theme, accent)
    r = {k: _px(v) for k, v in t["radius"].items()}
    s = {k: _px(v) for k, v in t["space"].items()}
    size = {k: _px(v) for k, v in t["font"]["size"].items()}
    return f"""
* {{
    font-family: "Inter", "Segoe UI";
    font-size: {size['body']}px;
}}
QWidget {{
    background-color: {t['bg']};
    color: {t['text']};
    selection-background-color: {t['accent']};
    selection-color: {t['on-accent']};
}}
QLabel {{ background: transparent; }}
QLabel[vytra="muted"] {{ color: {t['muted']}; font-size: {size['label']}px; }}
QLabel[vytra="title"] {{ font-size: {size['title']}px; font-weight: 300; }}

QFrame[vytra="card"], QGroupBox {{
    background-color: {t['glass-solid']};
    border: 1px solid {t['border']};
    border-radius: {r['md']}px;
    padding: {s['md']}px;
}}
QGroupBox {{ margin-top: {s['lg']}px; }}
QGroupBox::title {{ subcontrol-origin: margin; left: {s['sm']}px; color: {t['muted']}; }}

QPushButton {{
    background-color: {t['glass-solid']};
    color: {t['text']};
    border: 1px solid {t['border']};
    border-radius: {r['md']}px;
    padding: {s['sm']}px {s['md']}px;
    min-height: 24px;
    font-weight: 500;
}}
QPushButton:hover {{ border-color: {t['accent']}; }}
QPushButton:pressed {{ padding-top: {s['sm'] + 1}px; padding-bottom: {s['sm'] - 1}px; }}
QPushButton:focus {{ border: 2px solid {t['accent']}; }}
QPushButton:disabled {{ color: {t['muted']}; border-color: {t['border']}; }}
QPushButton[variant="primary"] {{
    background-color: {t['accent']};
    border-color: {t['accent']};
    color: {t['on-accent']};
}}
QPushButton[variant="ghost"] {{ background: transparent; border-color: transparent; }}
QPushButton[variant="ghost"]:hover {{ background-color: {t['glass-solid']}; border-color: {t['border']}; }}

QLineEdit, QTextEdit, QPlainTextEdit, QSpinBox, QDoubleSpinBox, QComboBox {{
    background-color: {t['glass-solid']};
    color: {t['text']};
    border: 1px solid {t['border']};
    border-radius: {r['md']}px;
    padding: {s['sm']}px {s['sm'] + s['xs']}px;
}}
QLineEdit:focus, QTextEdit:focus, QPlainTextEdit:focus, QSpinBox:focus,
QDoubleSpinBox:focus, QComboBox:focus {{ border-color: {t['accent']}; }}
QLineEdit[error="true"] {{ border-color: {t['danger']}; }}
QComboBox::drop-down {{ border: none; width: {s['lg']}px; }}
QComboBox QAbstractItemView {{
    background-color: {t['glass-solid']};
    border: 1px solid {t['border']};
    selection-background-color: {t['accent']};
}}

QCheckBox, QRadioButton {{ background: transparent; spacing: {s['sm']}px; }}
QCheckBox::indicator, QRadioButton::indicator {{
    width: 16px; height: 16px;
    border: 1px solid {t['muted']};
    border-radius: {r['sm']}px;
    background: transparent;
}}
QRadioButton::indicator {{ border-radius: 8px; }}
QCheckBox::indicator:checked, QRadioButton::indicator:checked {{
    background-color: {t['accent']};
    border-color: {t['accent']};
}}

QTabWidget::pane {{ border: 1px solid {t['border']}; border-radius: {r['md']}px; top: -1px; }}
QTabBar::tab {{
    background: transparent;
    color: {t['muted']};
    padding: {s['sm']}px {s['md']}px;
    border-bottom: 2px solid transparent;
}}
QTabBar::tab:hover {{ color: {t['text']}; }}
QTabBar::tab:selected {{ color: {t['text']}; border-bottom-color: {t['accent']}; }}

QListView, QTreeView, QTableView {{
    background-color: {t['glass-solid']};
    border: 1px solid {t['border']};
    border-radius: {r['md']}px;
    gridline-color: {t['border']};
}}
QListView::item, QTreeView::item {{ padding: {s['sm']}px; border-radius: {r['sm']}px; }}
QListView::item:hover, QTreeView::item:hover {{ background-color: {t['border']}; }}
QListView::item:selected, QTreeView::item:selected, QTableView::item:selected {{
    background-color: {t['accent']}; color: {t['on-accent']};
}}
QHeaderView::section {{
    background-color: {t['bg']}; color: {t['muted']};
    border: none; border-bottom: 1px solid {t['border']}; padding: {s['sm']}px;
}}

QProgressBar {{
    background-color: {t['border']};
    border: none;
    border-radius: {r['sm']}px;
    height: 6px;
    text-align: center;
    color: transparent;
}}
QProgressBar::chunk {{ background-color: {t['accent']}; border-radius: {r['sm']}px; }}

QSlider::groove:horizontal {{ height: 4px; background: {t['border']}; border-radius: {r['sm']}px; }}
QSlider::handle:horizontal {{ width: 14px; margin: -6px 0; background: {t['accent']}; border-radius: {r['sm']}px; }}

QScrollBar:vertical, QScrollBar:horizontal {{ background: transparent; border: none; margin: 0; }}
QScrollBar:vertical {{ width: 10px; }}
QScrollBar:horizontal {{ height: 10px; }}
QScrollBar::handle {{ background: {t['border']}; border-radius: {r['sm']}px; min-height: 24px; min-width: 24px; }}
QScrollBar::handle:hover {{ background: {t['muted']}; }}
QScrollBar::add-line, QScrollBar::sub-line, QScrollBar::add-page, QScrollBar::sub-page {{
    background: none; border: none; width: 0; height: 0;
}}

QMenuBar {{ background-color: {t['bg']}; border-bottom: 1px solid {t['border']}; }}
QMenuBar::item {{ background: transparent; padding: {s['sm']}px {s['md']}px; }}
QMenuBar::item:selected, QMenu::item:selected {{ background-color: {t['border']}; }}
QMenu {{
    background-color: {t['glass-solid']};
    border: 1px solid {t['border']};
    border-radius: {r['md']}px;
    padding: {s['xs']}px;
}}
QMenu::item {{ padding: {s['sm']}px {s['lg']}px; border-radius: {r['sm']}px; }}

QToolTip {{
    background-color: {t['glass-solid']};
    color: {t['text']};
    border: 1px solid {t['border']};
    border-radius: {r['sm']}px;
    padding: {s['xs']}px {s['sm']}px;
}}
""".strip()


def _system_prefers_light(app: Any) -> bool:
    try:
        hints = app.styleHints()
        scheme = hints.colorScheme()
        return "Light" in str(scheme)
    except Exception:
        return False


def apply(app: Any, theme: str = "dark", accent: Optional[str] = None) -> str:
    """Aplica o tema ao QApplication. theme: dark, light, oled ou auto.

    Retorna o nome do tema realmente aplicado.
    """
    resolved = theme
    if theme == "auto":
        resolved = "light" if _system_prefers_light(app) else "dark"
    app.setStyleSheet(stylesheet(resolved, accent))
    return resolved
