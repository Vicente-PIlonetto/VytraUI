import * as React from "react";
import { cx } from "../cx.js";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** default = vidro, primary = preenchido com o destaque, ghost = sem fundo. */
  variant?: "default" | "primary" | "ghost";
  /** Ícone monocromático antes do texto. */
  icon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "default", icon, className, children, type = "button", ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx("vytra-btn", variant !== "default" && `vytra-btn--${variant}`, className)}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
});
