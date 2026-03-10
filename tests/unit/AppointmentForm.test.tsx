import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it } from "vitest";
import { AppointmentForm } from "@/components/forms/AppointmentForm";

describe("AppointmentForm", () => {
  it("показывает ошибки при пустой отправке", async () => {
    const user = userEvent.setup();
    render(<AppointmentForm />);

    await user.click(
      screen.getByRole("button", { name: /записаться/i })
    );

    await waitFor(() => {
      const alerts = screen.getAllByRole("alert");
      expect(alerts.length).toBeGreaterThan(0);
    });
  });

  it("принимает корректный телефон", async () => {
    const user = userEvent.setup();
    render(<AppointmentForm />);

    const phoneInput = screen.getByLabelText(/телефон/i);
    await user.type(phoneInput, "+79991234567");
    await user.tab();

    expect(
      screen.queryByText(/некорректный номер/i)
    ).not.toBeInTheDocument();
  });

  it("чекбокс согласия обязателен (ФЗ-152)", async () => {
    const user = userEvent.setup();
    render(<AppointmentForm />);

    const nameInput = screen.getByLabelText(/имя/i);
    const phoneInput = screen.getByLabelText(/телефон/i);
    await user.type(nameInput, "Тест");
    await user.type(phoneInput, "+79991234567");

    await user.click(
      screen.getByRole("button", { name: /записаться/i })
    );

    await waitFor(() => {
      expect(
        screen.getByText(/согласи/i)
      ).toBeInTheDocument();
    });
  });
});
