# vytra-ui (Python)

Vytra UI para Python.

```bash
pip install "git+https://github.com/Vicente-PIlonetto/VytraUI.git#subdirectory=python"
# com Qt:
pip install "vytra-ui[qt] @ git+https://github.com/Vicente-PIlonetto/VytraUI.git#subdirectory=python"
```

## Desktop com Qt (PySide6 / PyQt)

```python
from PySide6.QtWidgets import QApplication, QPushButton
import vytra.qt

app = QApplication([])
vytra.qt.apply(app, theme="dark", accent="#8bbcea")  # dark, light, oled ou auto

salvar = QPushButton("Salvar")
salvar.setProperty("variant", "primary")
```

Exemplo completo: `python examples/qt_demo.py`.

## Web (Flask, Django, FastAPI, Streamlit)

```python
from vytra.web import css, css_path
```

## Tokens

```python
from vytra import get_theme
t = get_theme("light", accent="#2f6ea8")
t["bg"], t["radius"]["md"], t["space"]["lg"]
```
