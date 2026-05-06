"use client";

import { useState } from "react";

export function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "ok">("idle");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("ok");
    setEmail("");
  }

  return (
    <form className="flex flex-col gap-3 lg:flex-row" onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="journal-email">
        Email address
      </label>
      <input
        id="journal-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        className="flex-1 border-b border-charcoal-300 bg-transparent py-3 font-sans text-[15px] text-charcoal-500 outline-none placeholder:text-charcoal-200 focus:border-gold-400"
      />
      <button type="submit" className="btn-primary">
        {status === "ok" ? "Subscribed" : "Subscribe"}
      </button>
    </form>
  );
}

export default SubscribeForm;
