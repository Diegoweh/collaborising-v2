"use client";

import { useActionState } from "react";
import { subscribe, type SubscribeState } from "../actions";

const initial: SubscribeState = { status: "idle", message: "" };

export function NewsletterForm() {
  const [state, action, pending] = useActionState(subscribe, initial);

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl bg-white/10 p-6 text-lg font-medium text-white ring-1 ring-white/20"
      >
        {state.message}
      </div>
    );
  }

  return (
    <form action={action} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-[1fr_1.4fr]">
        <label className="sr-only" htmlFor="nl-first">
          First name
        </label>
        <input
          id="nl-first"
          name="firstName"
          autoComplete="given-name"
          placeholder="First name"
          className="h-13 rounded-full bg-white px-5 text-ink placeholder:text-muted/70 outline-none focus:ring-4 focus:ring-peach/60"
        />
        <label className="sr-only" htmlFor="nl-email">
          Email address
        </label>
        <input
          id="nl-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Email address"
          className="h-13 rounded-full bg-white px-5 text-ink placeholder:text-muted/70 outline-none focus:ring-4 focus:ring-peach/60"
        />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="h-13 w-full rounded-full bg-sun px-6 font-semibold text-white transition hover:bg-sun-dark disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send me the free guide"}
      </button>
      <p
        aria-live="polite"
        className={`text-sm ${state.status === "error" ? "text-peach" : "text-white/60"}`}
      >
        {state.status === "error"
          ? state.message
          : "We respect your privacy. Unsubscribe anytime."}
      </p>
    </form>
  );
}
