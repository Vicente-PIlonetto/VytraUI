import * as React from "react";
import { cx } from "../cx.js";

export interface ModalProps {
  open: boolean;
  title: string;
  onClose?: () => void;
  /** Botões no rodapé (secundário primeiro, primário por último). */
  actions?: React.ReactNode;
  /** false = posiciona dentro do contêiner em vez da tela toda. */
  fixed?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function Modal({ open, title, onClose, actions, fixed = true, className, children }: ModalProps) {
  const titleId = React.useId();
  const dialogRef = React.useRef<HTMLDivElement>(null);
  const onCloseRef = React.useRef(onClose);
  onCloseRef.current = onClose;

  React.useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current?.();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [open]);

  if (!open) return null;
  return (
    <div
      className={cx("vytra-modal-backdrop", fixed && "vytra-modal--fixed")}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className={cx("vytra-surface", "vytra-modal", className)}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <h2 id={titleId} className="vytra-modal__title">
          {title}
        </h2>
        {children ? <div className="vytra-modal__body">{children}</div> : null}
        {actions ? <div className="vytra-modal__actions">{actions}</div> : null}
      </div>
    </div>
  );
}
