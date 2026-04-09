"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/section-heading";
import { profile, socialLinks } from "@/data/portfolio";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<{ email?: string; name?: string; message?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"" | "success" | "error">("");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("");
    setStatusMessage("");
    const nextErrors: typeof errors = {};
    if (!form.name.trim()) nextErrors.name = "Name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = "Valid email is required";
    if (form.message.trim().length < 20) nextErrors.message = "Message should be at least 20 characters";
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      try {
        setIsSubmitting(true);
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            message: form.message.trim()
          })
        });

        const result = (await response.json()) as { error?: string; message?: string };

        if (!response.ok) {
          setStatus("error");
          setStatusMessage(result.error ?? "Failed to send message. Please try again.");
          return;
        }

        setStatus("success");
        setStatusMessage(result.message ?? "Message sent successfully. I will get back to you soon.");
        setForm({ name: "", email: "", message: "" });
      } catch {
        setStatus("error");
        setStatusMessage("Network error. Please try again.");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-16">
      <SectionHeading eyebrow="Contact" title="Let's build something impactful" />
      <motion.div className="grid gap-6 md:grid-cols-2">
        <form onSubmit={handleSubmit} noValidate className="surface space-y-4 p-6">
          <label htmlFor="name" className="sr-only">
            Name
          </label>
          <input
            id="name"
            aria-label="Name"
            placeholder="Your Name"
            className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 outline-none ring-brand-500 focus:ring-2 dark:border-slate-700"
            value={form.name}
            onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
          />
          {errors.name ? <p className="text-sm text-red-500" role="alert">{errors.name}</p> : null}
          <label htmlFor="email" className="sr-only">
            Email
          </label>
          <input
            id="email"
            aria-label="Email"
            placeholder="Your Email"
            className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 outline-none ring-brand-500 focus:ring-2 dark:border-slate-700"
            value={form.email}
            onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
          />
          {errors.email ? <p className="text-sm text-red-500" role="alert">{errors.email}</p> : null}
          <label htmlFor="message" className="sr-only">
            Message
          </label>
          <textarea
            id="message"
            aria-label="Message"
            placeholder="Tell me about your project..."
            className="h-32 w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 outline-none ring-brand-500 focus:ring-2 dark:border-slate-700"
            value={form.message}
            onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
          />
          {errors.message ? <p className="text-sm text-red-500" role="alert">{errors.message}</p> : null}
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-brand-600 px-5 py-2 font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
          {status === "success" ? (
            <p className="text-sm text-brand-100">{statusMessage}</p>
          ) : null}
          {status === "error" ? (
            <p className="text-sm text-red-400" role="alert">
              {statusMessage}
            </p>
          ) : null}
        </form>
        <div className="surface p-6">
          <p className="text-slate-600 dark:text-slate-300">Email: {profile.email}</p>
          <p className="mt-2 text-slate-600 dark:text-slate-300">Phone: {profile.phone}</p>
          <div className="mt-6 flex gap-3">
            {socialLinks.map((social) => (
              <a key={social.label} href={social.url} target="_blank" rel="noreferrer" className="rounded-lg border border-slate-300 px-4 py-2 text-sm dark:border-slate-700">
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
