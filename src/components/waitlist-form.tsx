"use client";

import { FormEvent, useState } from "react";

type FormStatus = "idle" | "loading" | "success" | "error";

export function WaitlistForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });

      const data = (await response.json()) as { message?: string; error?: string };

      if (!response.ok) {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setMessage(data.message ?? "You're on the list!");
      setName("");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Unable to connect. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div>
        <h2 className="font-copernicus text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
          You&apos;re on the list
        </h2>
        <p className="mt-4 font-dmsans text-[15px] leading-relaxed text-foreground/80 sm:mt-6 sm:text-base">
          {message} We&apos;ll reach out when JEEPlanner v1.0 is ready for you.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 sm:space-y-10">
      <div>
        <label
          htmlFor="name"
          className="block font-dmsans text-[15px] font-medium text-foreground"
        >
          What is your name?
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          disabled={status === "loading"}
          className="mt-3 w-full border-0 border-b border-foreground/20 bg-transparent py-2.5 font-dmsans text-base text-foreground outline-none transition placeholder:text-muted/50 focus:border-foreground disabled:opacity-60"
          placeholder=""
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="block font-dmsans text-[15px] font-medium text-foreground"
        >
          What is your email address?{" "}
          <span aria-hidden="true">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={status === "loading"}
          className="mt-3 w-full border-0 border-b border-foreground/20 bg-transparent py-2.5 font-dmsans text-base text-foreground outline-none transition placeholder:text-muted/50 focus:border-foreground disabled:opacity-60"
          placeholder=""
        />
      </div>

      <div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="flex h-11 w-full items-center justify-center rounded-md bg-foreground px-5 font-dmsans text-sm font-medium text-background transition hover:opacity-90 disabled:opacity-60 sm:inline-flex sm:w-auto"
        >
          {status === "loading"
            ? "Submitting..."
            : "Get early access to JEEPlanner v1.0"}
        </button>
      </div>

      {status === "error" && message ? (
        <p className="font-dmsans text-sm text-red-600">{message}</p>
      ) : null}
    </form>
  );
}
