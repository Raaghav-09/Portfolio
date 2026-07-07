import { useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiMapPin } from "react-icons/fi";
import type { ComponentType } from "react";
import { portfolio } from "@/config/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FormField } from "@/components/ui/FormField";
import { slideLeft, slideRight, viewport } from "@/lib/animations";

type Status = "idle" | "loading" | "success" | "error";

interface ContactItem {
  Icon: ComponentType<{ size?: number }>;
  label: string;
  value: string;
  href: string | null;
}

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  // Gmail-compose link prefilled with the visitor's message, offered when delivery fails
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);
  const { personal, socials, contact, sections } = portfolio;

  // A plain email address in the config is delivered through FormSubmit's AJAX API;
  // a full URL (e.g. a Formspree endpoint) is used as-is.
  const formEndpoint =
    contact.formEndpoint && !contact.formEndpoint.startsWith("http")
      ? `https://formsubmit.co/ajax/${contact.formEndpoint}`
      : contact.formEndpoint;

  const contactItems: ContactItem[] = [
    {
      Icon: FiMail,
      label: "Email",
      value: personal.email,
      // Gmail compose instead of mailto: — mailto silently does nothing when no desktop mail client is configured
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${personal.email}`,
    },
    ...(socials.github
      ? [{ Icon: FiGithub, label: "GitHub", value: socials.github.replace(/^https?:\/\//, ""), href: socials.github }]
      : []),
    ...(socials.linkedin
      ? [{ Icon: FiLinkedin, label: "LinkedIn", value: socials.linkedin.replace(/^https?:\/\//, ""), href: socials.linkedin }]
      : []),
    { Icon: FiMapPin, label: "Location", value: personal.location, href: null },
  ];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    const errs: Record<string, string> = {};
    if (!name) errs.name = "Please enter your name";
    if (!email) errs.email = "Please enter your email";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errs.email = "That doesn't look like a valid email";
    if (!message || message.length < 10)
      errs.message = "Message should be at least 10 characters";

    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("loading");
    try {
      if (formEndpoint) {
        data.append("_subject", `Portfolio contact from ${name}`);
        const res = await fetch(formEndpoint, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data,
        });
        if (!res.ok) throw new Error("Failed");
        // FormSubmit reports failures (e.g. a form pending activation) with HTTP 200
        // and success:"false" in the body — surface those as errors, not fake successes.
        const json = await res.json().catch(() => null);
        if (json && String(json.success) === "false") {
          console.warn("Form delivery failed:", json.message);
          throw new Error(json.message || "Failed");
        }
      } else {
        await new Promise((r) => setTimeout(r, 900));
      }
      setStatus("success");
      form.reset();
    } catch {
      const subject = encodeURIComponent(`Portfolio contact from ${name}`);
      const body = encodeURIComponent(`${message}\n\nFrom: ${name} <${email}>`);
      setFallbackUrl(
        `https://mail.google.com/mail/?view=cm&fs=1&to=${personal.email}&su=${subject}&body=${body}`
      );
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative px-6 py-32 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={sections.contact.eyebrow}
          title={sections.contact.title}
          description={sections.contact.description}
        />

        <div className="grid gap-8 lg:grid-cols-5">
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="lg:col-span-2"
          >
            <div className="rounded-3xl p-8 glass-card">
              <h3 className="font-display text-sm uppercase tracking-[0.25em] text-accent">
                {sections.contact.reachMeLabel}
              </h3>
              <ul className="mt-8 space-y-5">
                {contactItems.map(({ Icon, label, value, href }) => {
                  const inner = (
                    <div className="flex items-start gap-4">
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-border bg-card text-accent">
                        <Icon size={16} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs uppercase tracking-wider text-muted-foreground">
                          {label}
                        </div>
                        <div className="mt-0.5 truncate text-sm text-foreground">{value}</div>
                      </div>
                    </div>
                  );
                  return (
                    <li key={label}>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith("http") ? "_blank" : undefined}
                          rel="noopener noreferrer"
                          className="block rounded-xl transition-colors hover:bg-secondary/60"
                        >
                          {inner}
                        </a>
                      ) : (
                        inner
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            noValidate
            variants={slideRight}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="rounded-3xl p-8 glass-card lg:col-span-3"
          >
            <div className="space-y-5">
              <FormField label="Full Name" name="name" error={errors.name}>
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  className="input"
                  placeholder="Enter Name"
                />
              </FormField>
              <FormField label="Email Address" name="email" error={errors.email}>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="input"
                  placeholder="Enter Email"
                />
              </FormField>
              <FormField label="Message" name="message" error={errors.message}>
                <textarea
                  name="message"
                  rows={5}
                  className="input resize-none"
                  placeholder="Tell me about your project..."
                />
              </FormField>

              <button
                type="submit"
                disabled={status === "loading"}
                className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:scale-[1.01] disabled:opacity-70 sm:w-auto"
                style={{ boxShadow: "var(--shadow-glow)" }}
              >
                {status === "loading" && (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
                )}
                {status === "loading" ? "Sending..." : "Send Message"}
              </button>

              {status === "success" && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-lg border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-foreground"
                >
                  ✓ Message Sent — I'll get back to you shortly.
                </motion.p>
              )}
              {status === "error" && (
                <p className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-foreground">
                  Something went wrong. Please try again or{" "}
                  <a
                    href={fallbackUrl ?? `https://mail.google.com/mail/?view=cm&fs=1&to=${personal.email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-accent"
                  >
                    email me directly
                  </a>
                  {" "}— your message is pre-filled.
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
