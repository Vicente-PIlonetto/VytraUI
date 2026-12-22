<p align="center">
  <img src="docs/images/banner.svg" alt="Vytra UI" width="100%">
</p>

<p align="center">
  <b>Design system modular com geometria Metro, vidro fosco e profundidade discreta.</b><br>
  Uma única fonte de tokens para CSS, TypeScript, React e Python.
</p>

<p align="center">
  <img alt="Temas" src="https://img.shields.io/badge/temas-Dark%20·%20Light%20·%20OLED%20·%20Auto-8bbcea?style=flat-square&labelColor=10141c">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-pronto-8bbcea?style=flat-square&labelColor=10141c&logo=typescript&logoColor=f1f5f9">
  <img alt="React" src="https://img.shields.io/badge/React-18+-8bbcea?style=flat-square&labelColor=10141c&logo=react&logoColor=f1f5f9">
  <img alt="Python" src="https://img.shields.io/badge/Python-3.9+-8bbcea?style=flat-square&labelColor=10141c&logo=python&logoColor=f1f5f9">
  <img alt="Qt" src="https://img.shields.io/badge/Qt-PySide6%20·%20PyQt-8bbcea?style=flat-square&labelColor=10141c&logo=qt&logoColor=f1f5f9">
</p>

<p align="center">
  <a href="https://vicente-pilonetto.github.io/VytraUI/"><b>Documentação</b></a> ·
  <a href="#-começo-rápido">Começo rápido</a> ·
  <a href="#-componentes">Componentes</a> ·
  <a href="#-python-e-qt">Python e Qt</a> ·
  <a href="#-tokens">Tokens</a> ·
  <a href="#-desenvolver">Desenvolver</a>
</p>

<br>

<p align="center">
  <img src="docs/images/showcase-dark.png" alt="Vitrine do Vytra UI no tema Dark: barra de navegação, tiles de métricas, gráfico, lista de tarefas, formulário e modal" width="100%">
</p>

## ✦ Por que Vytra

- **Geometria primeiro.** Blocos retangulares, grade modular, raio de 2 a 8 px e espaçamento em múltiplos de 4 px.
- **Vidro com propósito.** Superfícies translúcidas com blur de 20 px e borda fina, sempre com fallback sólido. A leitura nunca perde para o efeito.
- **Profundidade discreta.** Sombras suaves e feedback tátil curto (120 a 250 ms), respeitando o movimento reduzido do sistema.
- **Uma fonte, todas as plataformas.** Edite `tokens/vytra.tokens.json` e o build gera CSS, TypeScript e Python.
- **Acessível por padrão.** Contraste WCAG AA nos três temas, foco sempre visível e alvos de toque confortáveis.

## ◐ Temas

Dark, Light, OLED e Auto (segue o sistema), todos com a mesma geometria. A cor de destaque é personalizável.

<p align="center">
  <img src="docs/images/themes.png" alt="Os temas Dark, Light e OLED lado a lado" width="100%">
</p>

<details>
<summary>Ver o tema Light e o OLED inteiros</summary>
<br>
<img src="docs/images/showcase-light.png" alt="Vitrine no tema Light" width="100%">
<br><br>
<img src="docs/images/showcase-oled.png" alt="Vitrine no tema OLED" width="100%">
</details>

## ⚡ Começo rápido

| Pacote | Use quando… |
| --- | --- |
| [`@vytra/css`](packages/css) | quer CSS puro: HTML, Electron, Tauri, Vue, Svelte, Angular… |
| [`@vytra/react`](packages/react) | está em React e quer componentes com TypeScript |
| [`@vytra/tokens`](packages/tokens) | só precisa das cores, espaços e raios (CSS + TS) |
| [`vytra-ui`](python) | está em Python: Qt no desktop ou Flask, Django, FastAPI e Streamlit na web |

### HTML, sem instalar nada

```html
<!DOCTYPE html>
<html data-vytra-theme="dark">
<head>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Vicente-PIlonetto/VytraUI@main/packages/css/dist/vytra.css">
</head>
<body class="vytra-root">
  <div class="vytra-surface vytra-card">
    <p class="vytra-card__meta">Entregas</p>
    <h3 class="vytra-card__title">18 de 24</h3>
  </div>
  <button class="vytra-btn vytra-btn--primary">Salvar</button>
</body>
</html>
```

Troque o tema mudando `data-vytra-theme` para `light`, `oled` ou `auto`.

### React

```tsx
import "@vytra/react/styles.css";
import { VytraProvider, Navbar, Card, Button, useVytra } from "@vytra/react";

function ThemeToggle() {
  const { theme, setTheme } = useVytra();
  return (
    <Button variant="ghost" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
      Alternar tema
    </Button>
  );
}

export default function App() {
  return (
    <VytraProvider theme="dark" accent="#8bbcea">
      <Navbar brand="Vytra" items={[{ label: "Início" }, { label: "Projetos" }]} active="Início" actions={<ThemeToggle />} />
      <Card meta="Entregas da semana" title="18 de 24" />
      <Button variant="primary">Salvar</Button>
    </VytraProvider>
  );
}
```

> Os pacotes ainda não estão no npm. Para usar agora, clone o repositório, rode `pnpm build` e instale com `pnpm add ./packages/react`.

## ▦ Componentes

<table>
  <tr>
    <td width="50%" valign="top">
      <b>Tiles e cards</b><br>
      <sub>Grade modular, tile de destaque e cards de vidro.</sub><br><br>
      <img src="docs/images/tiles-dark.png" alt="Tiles e cards">
    </td>
    <td width="50%" valign="top">
      <b>Formulários</b><br>
      <sub>Abas, campos com rótulo, dica e estado de erro.</sub><br><br>
      <img src="docs/images/form-dark.png" alt="Formulário com abas e erro">
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <b>Modal</b><br>
      <sub>Vidro com raio de 8 px, fecha com Esc ou clique fora.</sub><br><br>
      <img src="docs/images/modal-dark.png" alt="Modal de confirmação">
    </td>
    <td width="50%" valign="top">
      <b>Botões</b><br>
      <sub>Primário, padrão, fantasma e desabilitado.</sub><br><br>
      <img src="docs/images/buttons-dark.png" alt="Botões">
    </td>
  </tr>
</table>

| Componente | React | Classe CSS | Qt |
| --- | --- | --- | --- |
| Superfície de vidro | — | `.vytra-surface` | `QFrame` com `vytra="card"` |
| Botão | `<Button variant>` | `.vytra-btn`, `--primary`, `--ghost` | `QPushButton` com `variant` |
| Campo | `<Input label hint error>` | `.vytra-field`, `.vytra-input` | `QLineEdit`, `QComboBox`, `QTextEdit` |
| Card / tile | `<Card meta title onClick>` | `.vytra-card` | `QFrame` com `vytra="card"` |
| Navegação | `<Navbar items active>` | `.vytra-nav` | `QMenuBar`, `QTabBar` |
| Modal | `<Modal open title actions>` | `.vytra-modal` | `QDialog` |
| Badge | `<Badge tone>` | `.vytra-badge` | `QLabel` |
| Abas | `<Tabs items value onChange>` | `.vytra-tabs`, `.vytra-tab` | `QTabWidget`, `QTabBar` |
| Lista | `<List>` + `<ListItem>` | `.vytra-list` | `QListView`, `QTreeView` |
| Menu lateral | `<Sidebar>` + `<SidebarItem>` | `.vytra-sidebar` | — |
| Notificação | `<ToastProvider>` + `useToast()` | `.vytra-toast` | — |
| Progresso | `<Progress value label>` | `.vytra-progress` | `QProgressBar` |
| Tooltip | `<Tooltip content>` | `.vytra-tooltip` | `QToolTip` |
| Carregamento | `<Spinner>`, `<Skeleton>` | `.vytra-spinner`, `.vytra-skeleton` | — |

Cada componente tem demonstração ao vivo, código em HTML e React e a lista de propriedades na [documentação](https://vicente-pilonetto.github.io/VytraUI/).

## 🐍 Python e Qt

<table>
  <tr>
    <td width="50%"><img src="docs/images/qt-dark.png" alt="App Qt no tema Dark"></td>
    <td width="50%"><img src="docs/images/qt-light.png" alt="App Qt no tema Light"></td>
  </tr>
</table>

```bash
pip install "vytra-ui[qt] @ git+https://github.com/Vicente-PIlonetto/VytraUI.git#subdirectory=python"
```

```python
from PySide6.QtWidgets import QApplication, QPushButton
import vytra.qt

app = QApplication([])
vytra.qt.apply(app, theme="dark", accent="#8bbcea")   # dark, light, oled ou auto

salvar = QPushButton("Salvar")
salvar.setProperty("variant", "primary")              # primary ou ghost
```

O exemplo dos prints está em [`python/examples/qt_demo.py`](python/examples/qt_demo.py). Na web, `vytra.web.css()` entrega o mesmo CSS para Flask, Django, FastAPI ou Streamlit.

> O Qt não tem desfoque de fundo em folhas de estilo, por isso as superfícies usam a versão sólida do vidro (`glass-solid`), prevista no próprio design system.

## 🎨 Tokens

| Token | Dark | Light | OLED | Uso |
| --- | --- | --- | --- | --- |
| `bg` | `#10141c` | `#eef2f7` | `#000000` | fundo |
| `text` | `#f1f5f9` | `#10141c` | `#f1f5f9` | texto principal |
| `muted` | `#a3aec2` | `#4a5568` | `#a3aec2` | texto secundário |
| `accent` | `#8bbcea` | `#2f6ea8` | `#8bbcea` | ações, seleção, foco |
| `glass` | `rgba(255,255,255,.07)` | `rgba(255,255,255,.55)` | `rgba(255,255,255,.06)` | superfícies de vidro |
| `border` | `rgba(255,255,255,.14)` | `rgba(16,20,28,.12)` | `rgba(255,255,255,.12)` | borda fina |

| Escala | Valores |
| --- | --- |
| Raio | `sm 2px` · `md 4px` · `lg 8px` |
| Espaço | `xs 4` · `sm 8` · `md 16` · `lg 24` · `xl 32` px |
| Blur · Sombra · Transição | `20px` · `0 8px 24px rgba(0,0,0,.15)` · `180ms ease` |
| Fonte | Inter, Segoe UI ou a nativa · títulos em 300–400 |

Em CSS, todo token vira `--vytra-<nome>` (ex.: `var(--vytra-accent)`). Em TypeScript: `import { tokens } from "@vytra/tokens"`. Em Python: `vytra.get_theme("dark")`.

## 🧱 Como é organizado

```mermaid
flowchart LR
  T["tokens/vytra.tokens.json"] -->|pnpm build| A["@vytra/tokens<br/>CSS + TS"]
  T --> P["vytra-ui (Python)<br/>tokens + Qt + CSS"]
  A --> C["@vytra/css<br/>componentes em CSS"]
  C --> R["@vytra/react<br/>componentes React"]
  C --> P
```

```
tokens/            fonte única dos tokens
packages/tokens    @vytra/tokens
packages/css       @vytra/css  (dist/vytra.css fica versionado para o CDN)
packages/react     @vytra/react
python/            vytra-ui para Python
examples/          exemplo em HTML puro
docs/              site de documentação (GitHub Pages), vitrine e imagens
```

## 🛠 Desenvolver

```bash
pnpm install
pnpm build                     # gera tokens, compila os pacotes e atualiza docs/ e o Python
pnpm typecheck
pnpm test                      # testes dos componentes React
cd python && pip install -e ".[dev]" && pytest
```

Para atualizar os prints, abra [`docs/showcase.html`](docs/showcase.html) (aceita `?theme=light` ou `?theme=oled`).

## 🗺 Próximos passos

- [x] Abas, listas, notificações, progresso, tooltip e loading no React e no CSS
- [x] Menu lateral
- [x] Site de documentação no GitHub Pages
- [ ] Publicar no npm e no PyPI
- [ ] Temas para Jetpack Compose, SwiftUI e Flutter a partir dos mesmos tokens

---

<p align="center">
  <sub>Feito por <b>Vicente Pilonetto</b> · Vytra UI</sub>
</p>
