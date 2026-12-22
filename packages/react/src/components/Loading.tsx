import * as React from "react";
import { cx } from "../cx.js";

export interface SpinnerProps {
  size?: "md" | "lg";
  /** Lido por leitores de tela. */
  label?: string;
  className?: string;
}

/** Três tiles que pulsam: o carregamento do Vytra. */
export function Spinner({ size = "md", label = "Carregando", className }: SpinnerProps) {
  return (
    <span className={cx("vytra-spinner", size === "lg" && "vytra-spinner--lg", className)} role="status">
      <i aria-hidden="true" />
      <i aria-hidden="true" />
      <i aria-hidden="true" />
      <span className="vytra-sr-only">{label}</span>
    </span>
  );
}

export interface SkeletonProps {
  width?: number | string;
  height?: number | string;
  className?: string;
}

/** Bloco que guarda o lugar de um conteúdo que ainda está carregando. */
export function Skeleton({ width = "100%", height = 12, className }: SkeletonProps) {
  return <span className={cx("vytra-skeleton", className)} style={{ width, height }} aria-hidden="true" />;
}
