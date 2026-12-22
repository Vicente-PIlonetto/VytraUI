import * as React from "react";
import { cx } from "../cx.js";

export interface TooltipProps {
  /** Texto curto que explica o elemento. */
  content: React.ReactNode;
  placement?: "top" | "bottom";
  /** Um único elemento que recebe foco (botão, link, campo). */
  children: React.ReactElement;
  className?: string;
}

/** Dica que aparece no hover e no foco do teclado; Esc esconde. */
export function Tooltip({ content, placement = "top", children, className }: TooltipProps) {
  const id = React.useId();
  const [hidden, setHidden] = React.useState(false);
  const child = React.isValidElement(children)
    ? React.cloneElement(children as React.ReactElement<{ "aria-describedby"?: string }>, { "aria-describedby": id })
    : children;
  return (
    <span
      className={cx("vytra-tooltip-wrap", className)}
      onKeyDown={(e) => {
        if (e.key === "Escape") setHidden(true);
      }}
      onMouseLeave={() => setHidden(false)}
      onBlur={() => setHidden(false)}
    >
      {child}
      <span role="tooltip" id={id} className={cx("vytra-tooltip", placement === "bottom" && "vytra-tooltip--bottom")} data-hidden={hidden || undefined}>
        {content}
      </span>
    </span>
  );
}
