import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, vi } from "vitest";
import { Button } from "@/components/ui/Button";

describe("Button компонент", () => {
  it("рендерится с текстом", () => {
    render(<Button>Записаться</Button>);
    expect(screen.getByText("Записаться")).toBeInTheDocument();
  });

  it("вызывает onClick при клике", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Клик</Button>);
    await user.click(screen.getByText("Клик"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("disabled — не вызывает onClick", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Кнопка
      </Button>
    );
    await user.click(screen.getByText("Кнопка"));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("loading — показывает spinner, не принимает клики", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Отправить
      </Button>
    );
    const btn = screen.getByRole("button");
    expect(btn).toHaveAttribute("data-loading", "true");
    await user.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("focus-visible state — элемент получает фокус по Tab", async () => {
    const user = userEvent.setup();
    render(<Button>Фокус</Button>);
    await user.tab();
    const btn = screen.getByRole("button");
    expect(document.activeElement).toBe(btn);
  });
});
