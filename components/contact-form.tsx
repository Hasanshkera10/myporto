"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  budgetOptions,
  contactSchema,
  type ContactFormValues,
} from "@/lib/contact-schema";
import { useState } from "react";
import { useForm } from "react-hook-form";

const defaultValues: ContactFormValues = {
  name: "",
  email: "",
  company: "",
  budget: "$5,000 - $10,000",
  message: "",
  website: "",
};

export function ContactForm() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues,
    mode: "onBlur",
  });

  async function onSubmit(values: ContactFormValues) {
    setIsSuccess(false);
    setSubmitError("");

    if (values.website) {
      return;
    }

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });

    if (!response.ok) {
      const data = (await response.json().catch(() => null)) as {
        message?: string;
      } | null;
      setSubmitError(data?.message ?? "The inquiry could not be sent right now.");
      return;
    }

    setIsSuccess(true);
    reset(defaultValues);
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="grid gap-4 rounded-[8px] border border-ink/10 bg-paper p-4 shadow-sm sm:p-5 md:p-8"
    >
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
      </div>

      {isSuccess ? (
        <div
          className="rounded-[8px] border border-moss/20 bg-moss/10 p-4 text-sm leading-6 text-ink/72"
          role="status"
        >
          Your inquiry is ready. Hasan will review the details and respond with
          the clearest next step.
        </div>
      ) : null}

      {submitError ? (
        <div
          className="rounded-[8px] border border-clay/20 bg-clay/10 p-4 text-sm leading-6 text-ink/72"
          role="alert"
        >
          {submitError}
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Name" error={errors.name?.message}>
          <input
            {...register("name")}
            autoComplete="name"
            className="h-12 min-w-0 rounded-[6px] border border-ink/12 bg-white px-4 outline-none transition focus:border-ink"
            placeholder="Your name"
          />
        </Field>

        <Field label="Email" error={errors.email?.message}>
          <input
            {...register("email")}
            type="email"
            autoComplete="email"
            className="h-12 min-w-0 rounded-[6px] border border-ink/12 bg-white px-4 outline-none transition focus:border-ink"
            placeholder="you@company.com"
          />
        </Field>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Company" error={errors.company?.message}>
          <input
            {...register("company")}
            autoComplete="organization"
            className="h-12 min-w-0 rounded-[6px] border border-ink/12 bg-white px-4 outline-none transition focus:border-ink"
            placeholder="Company or brand"
          />
        </Field>

        <Field label="Budget" error={errors.budget?.message}>
          <select
            {...register("budget")}
            className="h-12 min-w-0 rounded-[6px] border border-ink/12 bg-white px-4 outline-none transition focus:border-ink"
          >
            {budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Message" error={errors.message?.message}>
        <textarea
          {...register("message")}
          rows={5}
          className="resize-none rounded-[6px] border border-ink/12 bg-white px-4 py-3 outline-none transition focus:border-ink"
          placeholder="Tell me what you are building, what needs to improve, and when you want to launch."
        />
      </Field>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 h-12 rounded-full bg-ink px-6 text-sm font-semibold text-paper transition hover:bg-graphite disabled:cursor-not-allowed disabled:bg-ink/45"
      >
        {isSubmitting ? "Sending inquiry..." : "Send Inquiry"}
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-ink/72">
      {label}
      {children}
      {error ? (
        <span className="text-xs font-medium text-clay" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}
