import * as React from "react";
import { cx } from "../cx.js";

export interface CardProps {
  /** Rótulo curto acima do título. */
  meta?: string;
  title?: string;
  /** Com onClick o card vira um tile interativo (botão). */
  onClick?: () => void;
  className?: string;
  children?: React.ReactNode;
}

export function Card({ meta, title, onClick, className, children }: CardProps) {
  const content = (
    <>
      {meta ? <p className="vytra-card__meta">{meta}</p> : null}
      {title ? <h3 className="vytra-card__title">{title}</h3> : null}
      {children ? <div className="vytra-card__body">{children}</div> : null}
    </>
  );
  const classes = cx("vytra-surface", "vytra-card", onClick && "vytra-card--interactive", className);
  if (onClick) {
    return (
      <button
        type="button"
        className={classes}
        onClick={onClick}
        style={{ textAlign: "left", font: "inherit", color: "inherit" }}
      >
        {content}
      </button>
    );
  }
  return <div className={classes}>{content}</div>;
}
