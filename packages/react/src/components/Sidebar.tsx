import * as React from "react";
import { cx } from "../cx.js";

export interface SidebarProps {
  /** Só ícones; os textos continuam para leitores de tela. */
  collapsed?: boolean;
  /** Nome acessível da navegação. */
  label?: string;
  className?: string;
  children?: React.ReactNode;
}

/** Menu lateral para telas grandes. */
export function Sidebar({ collapsed, label = "Menu", className, children }: SidebarProps) {
  return (
    <nav className={cx("vytra-surface", "vytra-sidebar", collapsed && "vytra-sidebar--collapsed", className)} aria-label={label}>
      {children}
    </nav>
  );
}

export function SidebarSection({ label, children }: { label: string; children?: React.ReactNode }) {
  return (
    <>
      <p className="vytra-sidebar__label">{label}</p>
      {children}
    </>
  );
}

export interface SidebarItemProps {
  label: string;
  icon?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  active?: boolean;
  className?: string;
}

export function SidebarItem({ label, icon, href, onClick, active, className }: SidebarItemProps) {
  const inner = (
    <>
      {icon ? (
        <span className="vytra-sidebar__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className="vytra-sidebar__text">{label}</span>
    </>
  );
  const props = { className: cx("vytra-sidebar__item", className), "aria-current": active ? ("page" as const) : undefined, title: label };
  return href ? (
    <a href={href} {...props}>
      {inner}
    </a>
  ) : (
    <button type="button" onClick={onClick} {...props}>
      {inner}
    </button>
  );
}
