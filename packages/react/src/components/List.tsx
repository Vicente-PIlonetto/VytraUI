import * as React from "react";
import { cx } from "../cx.js";

export interface ListProps {
  /** Nome acessível da lista. */
  label?: string;
  className?: string;
  children?: React.ReactNode;
}

/** Lista vertical; use ListItem dentro dela. */
export function List({ label, className, children }: ListProps) {
  return (
    <ul className={cx("vytra-list", className)} aria-label={label}>
      {children}
    </ul>
  );
}

export interface ListItemProps {
  title: React.ReactNode;
  /** Linha secundária, mais discreta. */
  meta?: React.ReactNode;
  /** Ícone monocromático à esquerda. */
  icon?: React.ReactNode;
  /** Conteúdo à direita (hora, contagem, badge). */
  end?: React.ReactNode;
  /** Com href vira um link; com onClick, um botão. */
  href?: string;
  onClick?: () => void;
  /** Marca o item atual. */
  selected?: boolean;
  className?: string;
}

export function ListItem({ title, meta, icon, end, href, onClick, selected, className }: ListItemProps) {
  const inner = (
    <>
      {icon ? (
        <span className="vytra-list__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className="vytra-list__text">
        <span className="vytra-list__title">{title}</span>
        {meta ? <span className="vytra-list__meta">{meta}</span> : null}
      </span>
      {end ? <span className="vytra-list__end">{end}</span> : null}
    </>
  );
  const classes = cx("vytra-list__item", className);
  let body: React.ReactNode;
  if (href) {
    body = (
      <a className={classes} href={href} aria-current={selected ? "page" : undefined}>
        {inner}
      </a>
    );
  } else if (onClick) {
    body = (
      <button type="button" className={classes} onClick={onClick} aria-pressed={selected}>
        {inner}
      </button>
    );
  } else {
    body = <div className={classes}>{inner}</div>;
  }
  return <li>{body}</li>;
}
