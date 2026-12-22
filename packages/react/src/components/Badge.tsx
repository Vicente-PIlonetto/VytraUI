import * as React from "react";
import { cx } from "../cx.js";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** default = vidro, accent = preenchido, outline = só a borda, danger = erro. */
  tone?: "default" | "accent" | "outline" | "danger";
}

/** Etiqueta curta para status, contagens ou categorias. */
export function Badge({ tone = "default", className, ...rest }: BadgeProps) {
  return <span className={cx("vytra-badge", tone !== "default" && `vytra-badge--${tone}`, className)} {...rest} />;
}
