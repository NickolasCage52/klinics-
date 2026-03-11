"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { clinicConfig } from "../../../clinic.config";

const formSchema = z.object({
  name: z.string().min(2, "Введите имя"),
  phone: z
    .string()
    .min(10, "Введите корректный телефон")
    .regex(/^[\d\s\+\-\(\)]+$/, "Только цифры и символы +7 ( ) -"),
  service: z.string().optional(),
  time: z.string().optional(),
  comment: z.string().optional(),
  consentPd: z
    .boolean()
    .refine((v) => v === true, "Необходимо согласие на обработку персональных данных"),
});

export type AppointmentFormData = z.infer<typeof formSchema>;

interface AppointmentFormProps {
  defaultService?: string;
  onSuccess?: () => void;
  variant?: "compact" | "full";
}

export function AppointmentForm({
  defaultService,
  onSuccess,
  variant = "full",
}: AppointmentFormProps) {
  const [status, setStatus] = React.useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { service: defaultService ?? "" },
  });

  const onSubmit = async (data: AppointmentFormData) => {
    setStatus("loading");
    try {
      // TODO: integrate with CRM/backend — send data
      void data;
      await new Promise((r) => setTimeout(r, 1000));
      setStatus("success");
      onSuccess?.();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-lg bg-primary/10 border border-primary/20 p-6 text-center">
        <p className="font-semibold text-foreground mb-2">Спасибо за заявку!</p>
        <p className="text-sm text-muted">
          Мы перезвоним в течение 15 минут в рабочее время.
        </p>
      </div>
    );
  }

  const isCompact = variant === "compact";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Ваше имя"
        placeholder="Иван"
        {...register("name")}
        error={errors.name?.message}
      />
      <Input
        label="Телефон"
        type="tel"
        inputMode="tel"
        placeholder="+7 (900) 123-45-67"
        autoComplete="tel"
        {...register("phone")}
        error={errors.phone?.message}
      />
      {!isCompact && (
        <>
          <div>
            <label
              htmlFor="service-select"
              className="block text-[var(--text-small)] font-medium text-foreground mb-1"
            >
              Услуга
            </label>
            <select
              id="service-select"
              aria-label="Услуга"
              {...register("service")}
              className="w-full min-h-[52px] px-4 text-base rounded-[var(--radius-md)] border-[1.5px] border-border bg-background text-foreground focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-light)] disabled:opacity-50"
            >
              <option value="">Выберите услугу</option>
              <option value="consult">Консультация</option>
              <option value="therapy">Лечение зубов</option>
              <option value="implant">Имплантация</option>
              <option value="ortho">Ортодонтия</option>
              <option value="kids">Детская стоматология</option>
              <option value="hygiene">Гигиена</option>
              <option value="other">Другое</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="appointment-time"
              className="block text-[var(--text-small)] font-medium text-foreground mb-1"
            >
              Удобное время
            </label>
            <input
              id="appointment-time"
              {...register("time")}
              type="text"
              placeholder="Например: после 18:00"
              className="w-full min-h-[52px] px-4 py-3 text-base rounded-[var(--radius-md)] border-[1.5px] border-border bg-background text-foreground placeholder:text-muted focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-light)] resize-none"
            />
          </div>
          <div>
            <label
              htmlFor="appointment-comment"
              className="block text-[var(--text-small)] font-medium text-foreground mb-1"
            >
              Комментарий (необязательно)
            </label>
            <textarea
              id="appointment-comment"
              {...register("comment")}
              rows={2}
              placeholder="Опишите вашу задачу"
              className="w-full min-h-[52px] px-4 py-3 text-base rounded-[var(--radius-md)] border-[1.5px] border-border bg-background text-foreground placeholder:text-muted focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-light)] resize-none"
            />
          </div>
        </>
      )}

      {/* Безопасность данных */}
      <p className="text-[var(--text-xs)] text-muted flex items-center gap-1.5">
        <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
        Данные передаются по защищённому соединению
      </p>

      {/* ФЗ-152 — обязательно, не отмечен по умолчанию */}
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="consent-pd"
          {...register("consentPd")}
          className="mt-1 h-5 w-5 rounded border-border text-primary focus:ring-primary"
        />
        <label htmlFor="consent-pd" className="text-sm text-muted cursor-pointer">
          Я согласен на{" "}
          <a
            href={clinicConfig.privacyPolicyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            обработку персональных данных
          </a>{" "}
          в соответствии с ФЗ-152
        </label>
      </div>
      {errors.consentPd && (
        <p className="text-[var(--text-small)] text-[var(--color-error)]" role="alert">
          {errors.consentPd.message}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        fullWidth
        loading={status === "loading"}
        disabled={status === "loading"}
        className="min-h-[52px]"
      >
        {status === "loading" ? "Отправка..." : "Записаться"}
      </Button>
      {status === "error" && (
        <p className="text-[var(--text-small)] text-[var(--color-error)] text-center" role="alert">
          Ошибка отправки. Попробуйте ещё раз или позвоните нам.
        </p>
      )}
    </form>
  );
}
