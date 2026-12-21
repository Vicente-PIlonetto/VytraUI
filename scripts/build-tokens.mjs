// Gera os tokens do Vytra UI para cada plataforma a partir de tokens/vytra.tokens.json.
//   CSS        -> packages/tokens/vytra-tokens.css
//   TypeScript -> packages/tokens/src/tokens.ts
//   Python     -> python/src/vytra/_tokens.py
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const t = JSON.parse(readFileSync(resolve(root, "tokens/vytra.tokens.json"), "utf8"));
delete t.$comment;
const HEADER = "Gerado por scripts/build-tokens.mjs a partir de tokens/vytra.tokens.json. Não edite à mão.";

// ---------- CSS ----------
const colorVars = (theme) =>
  Object.entries(t.themes[theme]).map(([k, v]) => `  --vytra-${k}: ${v};`).join("\n");

const scaleVars = [
  ...Object.entries(t.radius).map(([k, v]) => `  --vytra-radius-${k}: ${v};`),
  ...Object.entries(t.space).map(([k, v]) => `  --vytra-space-${k}: ${v};`),
  `  --vytra-blur: ${t.blur};`,
  `  --vytra-shadow: ${t.shadow};`,
  `  --vytra-transition: ${t.transition};`,
  `  --vytra-font: ${t.font.family};`,
  ...Object.entries(t.font.size).map(([k, v]) => `  --vytra-text-${k}: ${v};`),
].join("\n");

const css = `/* ${HEADER} */
:root {
${scaleVars}
}

/* Dark é o padrão. */
:root,
[data-vytra-theme="dark"] {
  color-scheme: dark;
${colorVars("dark")}
}

[data-vytra-theme="light"] {
  color-scheme: light;
${colorVars("light")}
}

[data-vytra-theme="oled"] {
  color-scheme: dark;
${colorVars("oled")}
}

/* Tema automático: segue o sistema. */
@media (prefers-color-scheme: light) {
  [data-vytra-theme="auto"] {
    color-scheme: light;
${colorVars("light").replace(/^/gm, "  ")}
  }
}
`;
writeFileSync(resolve(root, "packages/tokens/vytra-tokens.css"), css);

// ---------- TypeScript ----------
const ts = `// ${HEADER}
export const tokens = ${JSON.stringify(t, null, 2)} as const;

export type VytraTokens = typeof tokens;
export type VytraThemeName = keyof typeof tokens.themes;
export type VytraColorName = keyof typeof tokens.themes.dark;
`;
writeFileSync(resolve(root, "packages/tokens/src/tokens.ts"), ts);

// ---------- Python ----------
const py = `# ${HEADER}
from typing import Any, Dict

TOKENS: Dict[str, Any] = ${JSON.stringify(t, null, 4)}
`;
writeFileSync(resolve(root, "python/src/vytra/_tokens.py"), py);

console.log("Tokens gerados: CSS, TypeScript e Python.");
