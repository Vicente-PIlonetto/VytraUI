# Vytra UI

Design system com **geometria** (Metro), **transparência** (Glassmorphism) e **profundidade discreta** (Neumorphism). Uma fonte de tokens gera tudo: CSS, TypeScript/React e Python.

| Pacote | Para quê |
| --- | --- |
| [`@vytra/tokens`](packages/tokens) | Tokens em CSS (`--vytra-*`) e TypeScript + `applyTheme()` |
| [`@vytra/css`](packages/css) | CSS puro com componentes (`.vytra-btn`, `.vytra-surface`…). Serve para HTML, Electron, Tauri, Vue, Svelte… |
| [`@vytra/react`](packages/react) | Componentes React com TypeScript: `VytraProvider`, `Button`, `Input`, `Card`, `Navbar`, `Modal` |
| [`vytra-ui` (Python)](python) | Tokens, tema para Qt (PySide6/PyQt) e o mesmo CSS para Flask, Django, FastAPI ou Streamlit |

Temas: **Dark** (padrão), **Light**, **OLED** e **Auto** (segue o sistema), com cor de destaque personalizável.

## Como funciona

```
tokens/vytra.tokens.json  ← edite só aqui
        │  pnpm build
        ├─► packages/tokens   (CSS + TS)
        ├─► packages/css      (tokens + componentes → dist/vytra.css)
        ├─► packages/react    (componentes React)
        └─► python/src/vytra  (tokens + vytra.css)
```

## Usar

### HTML puro (sem instalar nada)

```html
<html data-vytra-theme="dark">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Vicente-PIlonetto/VytraUI@main/packages/css/dist/vytra.css">
<body class="vytra-root">
  <div class="vytra-surface vytra-card">…</div>
  <button class="vytra-btn vytra-btn--primary">Salvar</button>
</body>
```

Veja [`examples/html/index.html`](examples/html/index.html).

### React

```tsx
import "@vytra/react/styles.css";
import { VytraProvider, Button, Card, useVytra } from "@vytra/react";

export function App() {
  return (
    <VytraProvider theme="dark" accent="#8bbcea">
      <Card meta="Entregas" title="18 de 24" />
      <Button variant="primary">Salvar</Button>
    </VytraProvider>
  );
}
```

Para trocar o tema: `const { setTheme, setAccent } = useVytra();`.

### Python

```python
from PySide6.QtWidgets import QApplication
import vytra.qt

app = QApplication([])
vytra.qt.apply(app, theme="dark", accent="#8bbcea")
```

Mais em [`python/README.md`](python/README.md).

## Desenvolver

```bash
pnpm install
pnpm build          # gera tokens e compila todos os pacotes
cd python && pip install -e ".[dev]" && pytest
```

## Regras do design

- Raio entre 2 e 8 px; espaçamento em múltiplos de 4 px.
- Vidro: `--vytra-glass` + `backdrop-filter: blur(--vytra-blur)` + borda `--vytra-border`; sem blur, use `--vytra-glass-solid`.
- Fonte sans-serif (Inter, Segoe UI ou nativa), títulos leves.
- Transições de 120 a 250 ms, respeitando `prefers-reduced-motion`.
- Contraste WCAG AA e foco sempre visível.
- Nada de gradientes saturados, neon, sombras pesadas ou enfeites sem função.
