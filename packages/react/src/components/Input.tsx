import * as React from "react";
import { cx } from "../cx.js";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Rótulo visível (obrigatório para acessibilidade). */
  label: string;
  /** Texto de ajuda abaixo do campo. */
  hint?: string;
  /** Mensagem de erro; marca o campo como inválido. */
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, id, className, ...rest },
  ref,
) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const hintId = `${inputId}-hint`;
  const message = error ?? hint;
  return (
    <div className={cx("vytra-field", className)}>
      <label className="vytra-field__label" htmlFor={inputId}>
        {label}
      </label>
      <input
        ref={ref}
        id={inputId}
        className="vytra-input"
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? hintId : undefined}
        {...rest}
      />
      {message ? (
        <span id={hintId} className={cx("vytra-field__hint", error && "vytra-field__hint--error")}>
          {message}
        </span>
      ) : null}
    </div>
  );
});
