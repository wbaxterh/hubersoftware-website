"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { SITE } from "@/lib/site";

const TOPICS = {
  product: "A new product",
  rescue: "Rescue an existing build",
  agency: "White-label engineering",
  ai: "AI features",
  unsure: "Not sure yet",
};

export function TopicForm() {
  const topic = useSearchParams().get("topic");
  const initial = Object.entries(TOPICS).find(([key]) => key === topic)?.[1];
  return <ContactForm key={initial} initial={initial} />;
}

export function ContactForm({ initial }: { initial?: string }) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [picked, setPicked] = useState<string[]>(initial ? [initial] : []);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const toggle = (label: string) =>
    setPicked((p) =>
      p.includes(label) ? p.filter((x) => x !== label) : [...p, label]
    );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const summary = [
      `Name: ${name}`,
      company && `Company: ${company}`,
      `Email: ${email}`,
      picked.length > 0 && `Needs: ${picked.join(", ")}`,
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    if (SITE.formEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(SITE.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, company, email, needs: picked, message, website }),
        });
        if (!res.ok) throw new Error(`status ${res.status}`);
        setStatus("sent");
      } catch {
        setStatus("error");
      }
    } else {
      // No form backend configured yet: compose the email in the visitor's
      // own mail client so nothing silently disappears.
      const subject = encodeURIComponent(
        `Project inquiry from ${name}${company ? ` (${company})` : ""}`
      );
      window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${encodeURIComponent(summary)}`;
      setStatus("sent");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col gap-4 py-10">
        <div className="font-heading text-3xl font-semibold">
          {SITE.formEndpoint ? "Message sent." : "Finish sending in your email app."}
        </div>
        <p className="text-[15.5px] leading-[1.7] text-neutral-700">
          {SITE.formEndpoint
            ? `Thanks for the details. I will reply from ${SITE.email}.`
            : `Your email app should open with the message ready to send. If it does not, email ${SITE.email} directly.`}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {/* Honeypot: invisible to humans, bots fill it and get silently dropped. */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2.5">
          <span className="font-heading text-xs font-semibold tracking-kicker text-neutral-700">
            YOUR NAME
          </span>
          <input
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border-b border-divider bg-transparent py-3 text-ink outline-none transition-colors focus:border-steel-700"
          />
        </label>
        <label className="flex flex-col gap-2.5">
          <span className="font-heading text-xs font-semibold tracking-kicker text-neutral-700">
            EMAIL
          </span>
          <input
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border-b border-divider bg-transparent py-3 text-ink outline-none transition-colors focus:border-steel-700"
          />
        </label>
        <label className="flex flex-col gap-2.5 sm:col-span-2">
          <span className="font-heading text-xs font-semibold tracking-kicker text-neutral-700">
            COMPANY (OPTIONAL)
          </span>
          <input
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="border-b border-divider bg-transparent py-3 text-ink outline-none transition-colors focus:border-steel-700"
          />
        </label>
      </div>

      <fieldset>
        <legend className="mb-3 font-heading text-xs font-semibold tracking-kicker text-neutral-700">
          WHAT DO YOU NEED? (OPTIONAL)
        </legend>
        <div className="flex flex-wrap gap-2">
          {Object.values(TOPICS).map((label) => {
            const on = picked.includes(label);
            return (
              <button
                key={label}
                type="button"
                onClick={() => toggle(label)}
                aria-pressed={on}
                className={`border px-3.5 py-2 text-[13.5px] transition-colors ${
                  on
                    ? "border-steel-800 bg-steel-800 text-ground"
                    : "border-divider text-neutral-700 hover:border-steel-500"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <label className="flex flex-col gap-2.5">
        <span className="font-heading text-xs font-semibold tracking-kicker text-neutral-700">
          WHAT ARE YOU TRYING TO SHIP?
        </span>
        <textarea
          rows={3}
          placeholder="Tell me what you need, what’s getting in the way and any deadlines."
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="resize-y border-b border-divider bg-transparent py-3 text-ink outline-none transition-colors placeholder:text-neutral-700 focus:border-steel-700"
        />
      </label>

      {status === "error" && (
        <p role="alert" className="text-sm text-red-700">
          The message did not send. Try again or email {SITE.email} directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="button-motion inline-flex items-center justify-center bg-steel-700 px-8 py-4 font-heading text-base font-semibold text-white hover:bg-steel-900 disabled:opacity-60 sm:self-start"
      >
        {status === "sending" ? "Sending…" : SITE.formEndpoint ? "Send message" : "Open email draft"}
      </button>
    </form>
  );
}
