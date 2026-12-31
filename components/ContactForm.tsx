"use client";

import { FormEvent, useState } from "react";
import { site } from "@/data/site";

export function ContactForm() {
  const [formStatus, setFormStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormStatus("submitting");

    const form = event.currentTarget;

    try {
      const response = await fetch(site.formspreeEndpoint, {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Formspree submission failed");
      }

      form.reset();
      setFormStatus("success");
    } catch {
      setFormStatus("error");
    }
  }

  return (
    <section id="contact" className="section-pad border-t border-line bg-grip text-ink">
      <div className="container-shell grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em]">Get in touch</p>
          <h2 className="text-4xl font-black uppercase leading-tight sm:text-5xl">Let’s get you rolling</h2>
          <p className="mt-5 max-w-md leading-7 text-ink/70">
            Placeholder contact: {site.phoneLabel} · {site.email}
          </p>
          <p className="mt-3 text-sm font-bold">Concept project — replace all placeholder details before launch.</p>
        </div>
        <form onSubmit={handleSubmit} className="grid gap-4 rounded-2xl bg-ink p-6 text-white sm:p-8">
          <label className="grid gap-2 text-sm font-bold">
            Name
            <input required name="name" className="rounded-lg border border-line bg-panel px-4 py-3 outline-none focus:border-grip" placeholder="Your name" />
          </label>
          <label className="grid gap-2 text-sm font-bold">
            Email
            <input required type="email" name="email" className="rounded-lg border border-line bg-panel px-4 py-3 outline-none focus:border-grip" placeholder="you@example.com" />
          </label>
          <label className="grid gap-2 text-sm font-bold">
            Message
            <textarea required name="message" rows={4} className="resize-y rounded-lg border border-line bg-panel px-4 py-3 outline-none focus:border-grip" placeholder="Tell us your tyre size or what you need" />
          </label>
          <button
            type="submit"
            disabled={formStatus === "submitting"}
            className="rounded-full bg-grip px-6 py-3 font-black text-ink transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {formStatus === "submitting" ? "Sending…" : "Send enquiry"}
          </button>
          {formStatus === "success" && (
            <p role="status" className="rounded-lg border border-emerald-400/40 bg-emerald-400/10 px-4 py-3 text-sm font-bold text-emerald-300">
              Thanks — your enquiry has been sent successfully.
            </p>
          )}
          {formStatus === "error" && (
            <p role="alert" className="rounded-lg border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm font-bold text-red-300">
              We couldn’t send your enquiry. Please try again or call us directly.
            </p>
          )}
          <p className="text-xs text-zinc-500">Form submissions are sent to Formspree.</p>
        </form>
      </div>
    </section>
  );
}
