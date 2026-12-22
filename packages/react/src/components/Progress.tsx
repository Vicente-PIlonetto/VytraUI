import * as React from "react";
import { cx } from "../cx.js";

export interface ProgressProps {
  /** 0 a 100. Sem valor, a barra fica indeterminada (em andamento). */
  value?: number;
  /** Nome acessível, ex.: "Enviando arquivos". */
  label: string;
  className?: string;
}

export function Progress({ value, label, className }: ProgressProps) {
  const indeterminate = value === undefined;
  const clamped = indeterminate ? undefined : Math.min(100, Math.max(0, value));
  return (
    <div
      className={cx("vytra-progress", indeterminate && "vytra-progress--indeterminate", className)}
      role="progressbar"
      aria-label={label}
      aria-valuemin={indeterminate ? undefined : 0}
      aria-valuemax={indeterminate ? undefined : 100}
      aria-valuenow={clamped}
    >
      <div className="vytra-progress__bar" style={indeterminate ? undefined : { width: `${clamped}%` }} />
    </div>
  );
}
