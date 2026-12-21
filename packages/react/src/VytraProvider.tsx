import * as React from "react";
import { applyTheme, type VytraThemeMode } from "@vytra/tokens";

interface VytraContextValue {
  theme: VytraThemeMode;
  accent?: string;
  setTheme: (theme: VytraThemeMode) => void;
  setAccent: (accent: string | undefined) => void;
}

const VytraContext = React.createContext<VytraContextValue | null>(null);

export interface VytraProviderProps {
  /** Tema inicial: dark, light, oled ou auto (segue o sistema). */
  theme?: VytraThemeMode;
  /** Cor de destaque inicial. */
  accent?: string;
  children?: React.ReactNode;
}

/** Aplica o tema do Vytra UI ao documento e o expõe via useVytra(). */
export function VytraProvider({ theme: initialTheme = "dark", accent: initialAccent, children }: VytraProviderProps) {
  const [theme, setTheme] = React.useState<VytraThemeMode>(initialTheme);
  const [accent, setAccent] = React.useState<string | undefined>(initialAccent);

  React.useEffect(() => {
    applyTheme(theme, { accent });
    document.body.classList.add("vytra-root");
  }, [theme, accent]);

  const value = React.useMemo(() => ({ theme, accent, setTheme, setAccent }), [theme, accent]);
  return <VytraContext.Provider value={value}>{children}</VytraContext.Provider>;
}

/** Lê e altera o tema atual. Use dentro de <VytraProvider>. */
export function useVytra(): VytraContextValue {
  const ctx = React.useContext(VytraContext);
  if (!ctx) throw new Error("useVytra() precisa estar dentro de <VytraProvider>.");
  return ctx;
}
