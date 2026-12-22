import * as React from "react";
import { cx } from "../cx.js";

export interface TabItem {
  id: string;
  label: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  /** Aba aberta (controlado). */
  value?: string;
  /** Aba aberta no início (não controlado). */
  defaultValue?: string;
  onChange?: (id: string) => void;
  /** Nome acessível do grupo de abas. */
  label?: string;
  className?: string;
}

/** Abas com navegação por teclado: setas, Home e End. */
export function Tabs({ items, value, defaultValue, onChange, label, className }: TabsProps) {
  const baseId = React.useId();
  const [inner, setInner] = React.useState(defaultValue ?? items.find((i) => !i.disabled)?.id);
  const current = value ?? inner;
  const refs = React.useRef<Record<string, HTMLButtonElement | null>>({});

  const select = (id: string) => {
    if (value === undefined) setInner(id);
    onChange?.(id);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const enabled = items.filter((i) => !i.disabled);
    const at = enabled.findIndex((i) => i.id === current);
    let next: TabItem | undefined;
    if (e.key === "ArrowRight") next = enabled[(at + 1) % enabled.length];
    else if (e.key === "ArrowLeft") next = enabled[(at - 1 + enabled.length) % enabled.length];
    else if (e.key === "Home") next = enabled[0];
    else if (e.key === "End") next = enabled[enabled.length - 1];
    if (!next) return;
    e.preventDefault();
    select(next.id);
    refs.current[next.id]?.focus();
  };

  return (
    <div className={className}>
      <div className="vytra-tabs" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {items.map((item) => {
          const selected = item.id === current;
          return (
            <button
              key={item.id}
              ref={(el) => {
                refs.current[item.id] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              disabled={item.disabled}
              className="vytra-tab"
              onClick={() => select(item.id)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item) =>
        item.id === current ? (
          <div
            key={item.id}
            role="tabpanel"
            id={`${baseId}-panel-${item.id}`}
            aria-labelledby={`${baseId}-tab-${item.id}`}
            tabIndex={0}
            className={cx("vytra-tabpanel")}
          >
            {item.content}
          </div>
        ) : null,
      )}
    </div>
  );
}
