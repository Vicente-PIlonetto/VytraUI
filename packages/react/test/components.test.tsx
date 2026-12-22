// @vitest-environment jsdom
import * as React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import {
  Badge, Button, Card, Input, List, ListItem, Modal, Navbar, Progress, Sidebar, SidebarItem, SidebarSection,
  Skeleton, Spinner, Tabs, ToastProvider, Tooltip, useToast,
} from "../src/index.js";

afterEach(cleanup);

describe("Tabs", () => {
  const items = [
    { id: "a", label: "Conta", content: <p>painel A</p> },
    { id: "b", label: "Segurança", content: <p>painel B</p> },
    { id: "c", label: "Planos", content: <p>painel C</p> },
  ];

  it("opens the first tab and links tab and panel", () => {
    render(<Tabs items={items} label="Ajustes" />);
    const tab = screen.getByRole("tab", { name: "Conta" });
    expect(tab.getAttribute("aria-selected")).toBe("true");
    const panel = screen.getByRole("tabpanel");
    expect(panel.textContent).toBe("painel A");
    expect(panel.getAttribute("aria-labelledby")).toBe(tab.id);
  });

  it("moves with the arrow keys, Home and End", () => {
    render(<Tabs items={items} />);
    const first = screen.getByRole("tab", { name: "Conta" });
    first.focus();
    fireEvent.keyDown(first, { key: "ArrowRight" });
    expect(screen.getByRole("tabpanel").textContent).toBe("painel B");
    expect(document.activeElement).toBe(screen.getByRole("tab", { name: "Segurança" }));
    fireEvent.keyDown(document.activeElement!, { key: "End" });
    expect(screen.getByRole("tabpanel").textContent).toBe("painel C");
    fireEvent.keyDown(document.activeElement!, { key: "ArrowRight" });
    expect(screen.getByRole("tabpanel").textContent).toBe("painel A");
    fireEvent.keyDown(document.activeElement!, { key: "ArrowLeft" });
    expect(screen.getByRole("tabpanel").textContent).toBe("painel C");
  });

  it("works controlled", () => {
    const onChange = vi.fn();
    render(<Tabs items={items} value="b" onChange={onChange} />);
    fireEvent.click(screen.getByRole("tab", { name: "Planos" }));
    expect(onChange).toHaveBeenCalledWith("c");
    expect(screen.getByRole("tabpanel").textContent).toBe("painel B");
  });
});

describe("Toast", () => {
  function Trigger() {
    const toast = useToast();
    return <button onClick={() => toast.show({ title: "Salvo", text: "Tudo certo.", duration: 1000 })}>mostrar</button>;
  }

  it("shows, closes on its own and on the close button", () => {
    vi.useFakeTimers();
    render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>,
    );
    fireEvent.click(screen.getByText("mostrar"));
    expect(screen.getByText("Salvo")).toBeTruthy();
    act(() => vi.advanceTimersByTime(1100));
    expect(screen.queryByText("Salvo")).toBeNull();
    fireEvent.click(screen.getByText("mostrar"));
    fireEvent.click(screen.getByRole("button", { name: "Fechar" }));
    expect(screen.queryByText("Salvo")).toBeNull();
    vi.useRealTimers();
  });

  it("asks for the provider", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Trigger />)).toThrow(/ToastProvider/);
    spy.mockRestore();
  });
});

describe("Progress", () => {
  it("reports its value and clamps it", () => {
    render(<Progress value={140} label="Enviando" />);
    const bar = screen.getByRole("progressbar", { name: "Enviando" });
    expect(bar.getAttribute("aria-valuenow")).toBe("100");
  });

  it("is indeterminate without a value", () => {
    render(<Progress label="Carregando" />);
    const bar = screen.getByRole("progressbar");
    expect(bar.getAttribute("aria-valuenow")).toBeNull();
    expect(bar.className).toContain("vytra-progress--indeterminate");
  });
});

describe("Tooltip", () => {
  it("describes its trigger and hides with Escape", () => {
    render(
      <Tooltip content="Salva o rascunho">
        <button>Salvar</button>
      </Tooltip>,
    );
    const button = screen.getByRole("button", { name: "Salvar" });
    const tip = screen.getByRole("tooltip");
    expect(button.getAttribute("aria-describedby")).toBe(tip.id);
    fireEvent.keyDown(button, { key: "Escape" });
    expect(tip.getAttribute("data-hidden")).toBe("true");
  });
});

describe("List, Sidebar, Badge and loading", () => {
  it("renders list items as buttons and links", () => {
    const onClick = vi.fn();
    render(
      <List label="Projetos">
        <ListItem title="Listonatha" meta="Kotlin" onClick={onClick} selected />
        <ListItem title="Vytra" href="#vytra" />
      </List>,
    );
    fireEvent.click(screen.getByRole("button", { name: /Listonatha/ }));
    expect(onClick).toHaveBeenCalled();
    expect(screen.getByRole("link", { name: /Vytra/ }).getAttribute("href")).toBe("#vytra");
    expect(screen.getByRole("list", { name: "Projetos" })).toBeTruthy();
  });

  it("marks the current sidebar item", () => {
    render(
      <Sidebar collapsed>
        <SidebarSection label="Geral">
          <SidebarItem label="Início" href="#" active />
          <SidebarItem label="Ajustes" onClick={() => {}} />
        </SidebarSection>
      </Sidebar>,
    );
    expect(screen.getByRole("link", { name: "Início" }).getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("navigation", { name: "Menu" }).className).toContain("vytra-sidebar--collapsed");
  });

  it("gives the spinner a spoken label and hides the skeleton", () => {
    const { container } = render(
      <>
        <Spinner label="Buscando" />
        <Skeleton width={120} />
        <Badge tone="accent">Novo</Badge>
      </>,
    );
    expect(screen.getByRole("status").textContent).toBe("Buscando");
    expect(container.querySelector(".vytra-skeleton")?.getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByText("Novo").className).toContain("vytra-badge--accent");
  });
});

describe("existing components", () => {
  it("still render", () => {
    render(
      <>
        <Button variant="primary">Ok</Button>
        <Input label="E-mail" error="Inválido" />
        <Card meta="M" title="T" />
        <Navbar items={[{ label: "A" }]} active="A" />
        <Modal open title="Oi" />
      </>,
    );
    expect(screen.getByRole("textbox", { name: "E-mail" }).getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByRole("dialog", { name: "Oi" })).toBeTruthy();
  });
});
