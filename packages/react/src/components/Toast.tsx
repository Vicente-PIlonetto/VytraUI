import * as React from "react";
import { cx } from "../cx.js";

export interface ToastOptions {
  title: string;
  text?: string;
  /** accent (padrão), danger ou neutral. */
  tone?: "accent" | "danger" | "neutral";
  /** Em milissegundos; 0 deixa até a pessoa fechar. Padrão: 5000. */
  duration?: number;
}

interface ToastEntry extends ToastOptions {
  id: number;
}

interface ToastApi {
  show: (options: ToastOptions) => number;
  dismiss: (id: number) => void;
}

const ToastContext = React.createContext<ToastApi | null>(null);

/** Envolva o app para poder usar useToast(). */
export function ToastProvider({ children, closeLabel = "Fechar" }: { children?: React.ReactNode; closeLabel?: string }) {
  const [toasts, setToasts] = React.useState<ToastEntry[]>([]);
  const timers = React.useRef(new Map<number, ReturnType<typeof setTimeout>>());
  const nextId = React.useRef(1);

  const dismiss = React.useCallback((id: number) => {
    setToasts((list) => list.filter((t) => t.id !== id));
    const timer = timers.current.get(id);
    if (timer) clearTimeout(timer);
    timers.current.delete(id);
  }, []);

  const show = React.useCallback(
    (options: ToastOptions) => {
      const id = nextId.current++;
      setToasts((list) => [...list, { ...options, id }]);
      const duration = options.duration ?? 5000;
      if (duration > 0) timers.current.set(id, setTimeout(() => dismiss(id), duration));
      return id;
    },
    [dismiss],
  );

  React.useEffect(() => {
    const map = timers.current;
    return () => map.forEach((t) => clearTimeout(t));
  }, []);

  const api = React.useMemo(() => ({ show, dismiss }), [show, dismiss]);
  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="vytra-toast-region" role="status" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={cx("vytra-toast", t.tone && t.tone !== "accent" && `vytra-toast--${t.tone}`)}>
            <span className="vytra-toast__mark" aria-hidden="true" />
            <div className="vytra-toast__body">
              <p className="vytra-toast__title">{t.title}</p>
              {t.text ? <p className="vytra-toast__text">{t.text}</p> : null}
            </div>
            <button type="button" className="vytra-toast__close" aria-label={closeLabel} onClick={() => dismiss(t.id)}>
              ✕
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

/** Mostra notificações: const toast = useToast(); toast.show({ title: "Salvo" }). */
export function useToast(): ToastApi {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast() precisa estar dentro de <ToastProvider>.");
  return ctx;
}
