import { tokens, type VytraThemeName } from "./tokens.js";

export { tokens };
export type { VytraTokens, VytraThemeName, VytraColorName } from "./tokens.js";

/** "auto" segue o tema claro/escuro do sistema. */
export type VytraThemeMode = VytraThemeName | "auto";

export interface ApplyThemeOptions {
  /** Cor de destaque personalizada (qualquer cor CSS). */
  accent?: string;
  /** Elemento que recebe o tema. Padrão: <html>. */
  target?: HTMLElement;
}

/**
 * Aplica um tema do Vytra UI a um elemento (padrão: <html>).
 * Requer o CSS `@vytra/tokens/vytra-tokens.css` carregado.
 */
export function applyTheme(mode: VytraThemeMode = "dark", options: ApplyThemeOptions = {}): void {
  const el = options.target ?? document.documentElement;
  el.setAttribute("data-vytra-theme", mode);
  if (options.accent) el.style.setProperty("--vytra-accent", options.accent);
  else el.style.removeProperty("--vytra-accent");
}

/** Lê um token como variável CSS, ex.: cssVar("accent") -> "var(--vytra-accent)". */
export function cssVar(name: string): string {
  return `var(--vytra-${name})`;
}
