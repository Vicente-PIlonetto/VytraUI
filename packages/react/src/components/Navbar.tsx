import * as React from "react";
import { cx } from "../cx.js";

export interface NavbarItem {
  label: string;
  href?: string;
}

export interface NavbarProps {
  brand?: React.ReactNode;
  items: NavbarItem[];
  /** Rótulo do item ativo. */
  active?: string;
  /** Se definido, os links não navegam e chamam esta função. */
  onSelect?: (label: string) => void;
  /** Conteúdo à direita (ex.: botões). */
  actions?: React.ReactNode;
  /** Nome acessível da navegação. */
  label?: string;
  className?: string;
}

export function Navbar({ brand, items, active, onSelect, actions, label = "Principal", className }: NavbarProps) {
  return (
    <nav className={cx("vytra-surface", "vytra-nav", className)} aria-label={label}>
      {brand ? <span className="vytra-nav__brand">{brand}</span> : null}
      <ul className="vytra-nav__links">
        {items.map((item) => (
          <li key={item.label}>
            <a
              className="vytra-nav__link"
              href={item.href ?? "#"}
              aria-current={item.label === active ? "page" : undefined}
              onClick={
                onSelect
                  ? (e) => {
                      e.preventDefault();
                      onSelect(item.label);
                    }
                  : undefined
              }
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      {actions}
    </nav>
  );
}
