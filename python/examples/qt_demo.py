"""Demonstração do Vytra UI no Qt. Rode: python examples/qt_demo.py"""
import sys

from PySide6.QtWidgets import (
    QApplication, QComboBox, QFrame, QHBoxLayout, QLabel, QLineEdit,
    QProgressBar, QPushButton, QTabWidget, QVBoxLayout, QWidget,
)

import vytra.qt


def card(title: str, value: str) -> QFrame:
    frame = QFrame()
    frame.setProperty("vytra", "card")
    layout = QVBoxLayout(frame)
    meta = QLabel(title)
    meta.setProperty("vytra", "muted")
    big = QLabel(value)
    big.setProperty("vytra", "title")
    layout.addWidget(meta)
    layout.addWidget(big)
    return frame


def main() -> None:
    app = QApplication(sys.argv)
    vytra.qt.apply(app, "dark")

    win = QWidget()
    win.setWindowTitle("Vytra UI — Qt")
    root = QVBoxLayout(win)
    root.setContentsMargins(24, 24, 24, 24)
    root.setSpacing(16)

    top = QHBoxLayout()
    title = QLabel("Painel")
    title.setProperty("vytra", "title")
    theme = QComboBox()
    theme.addItems(["dark", "light", "oled", "auto"])
    theme.currentTextChanged.connect(lambda t: vytra.qt.apply(app, t))
    top.addWidget(title)
    top.addStretch()
    top.addWidget(theme)
    root.addLayout(top)

    cards = QHBoxLayout()
    cards.addWidget(card("Entregas", "18 de 24"))
    cards.addWidget(card("Prazo", "3 dias"))
    cards.addWidget(card("Equipe", "6"))
    root.addLayout(cards)

    progress = QProgressBar()
    progress.setValue(75)
    progress.setTextVisible(False)
    progress.setFixedHeight(6)
    root.addWidget(progress)

    tabs = QTabWidget()
    form = QWidget()
    form_layout = QVBoxLayout(form)
    email = QLineEdit()
    email.setPlaceholderText("voce@exemplo.com")
    form_layout.addWidget(QLabel("E-mail"))
    form_layout.addWidget(email)
    buttons = QHBoxLayout()
    cancel = QPushButton("Cancelar")
    cancel.setProperty("variant", "ghost")
    save = QPushButton("Salvar")
    save.setProperty("variant", "primary")
    buttons.addStretch()
    buttons.addWidget(cancel)
    buttons.addWidget(save)
    form_layout.addLayout(buttons)
    tabs.addTab(form, "Conta")
    tabs.addTab(QWidget(), "Projetos")
    root.addWidget(tabs)

    win.resize(720, 480)
    win.show()
    sys.exit(app.exec())


if __name__ == "__main__":
    main()
