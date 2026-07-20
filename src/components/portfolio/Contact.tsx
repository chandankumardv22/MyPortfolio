"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Instagram, Linkedin, Mail, MapPin, Phone, Send, Twitter } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const contacts = [
  { icon: Mail, label: "Email", value: "chandankumardv22@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 98765 43210" },
  { icon: MapPin, label: "Location", value: "Bengaluru, India" },
];

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/chandankumardv22" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: Twitter, label: "Twitter", href: "https://twitter.com" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com/chandankuamardv22" },
];

const CONTACT_EMAIL = "chandankumardv22@gmail.com";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

type Status = "idle" | "sending" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: subject || `New portfolio message from ${name}`,
          _template: "table",
          _replyto: email,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("success");
      window.location.href = "/thank-you.html";
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 6000);
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-24 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Contact"
          title={<>Let's build something <span className="text-gradient">great</span></>}
          description="Have a project or role in mind? Drop me a line — I reply within 24 hours."
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl glass p-6"
          >
            <h3 className="font-display text-xl font-semibold">Get in touch</h3>
            <p className="mt-1 text-sm text-white/60">
              Prefer email? I read every message.
            </p>
            <div className="mt-6 space-y-4">
              {contacts.map((c) => (
                <div key={c.label} className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl glass">
                    <c.icon className="h-4 w-4 text-[#06B6D4]" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-white/50">{c.label}</div>
                    <div className="text-sm text-white/90">{c.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <div className="mb-3 text-xs uppercase tracking-widest text-white/50">Elsewhere</div>
              <div className="flex flex-wrap gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-xl glass transition hover:-translate-y-0.5 hover:glow-primary"
                  >
                    <s.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-xl">
              <iframe
                title="Location map"
                loading="lazy"
                className="h-40 w-full opacity-90"
                style={{ filter: "invert(0.92) hue-rotate(180deg) saturate(0.7)" }}
                src="https://maps.google.com/maps?q=Bengaluru&t=&z=11&ie=UTF8&iwloc=&output=embed"
              />
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onSubmit={submit}
            className="rounded-2xl glass p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs uppercase tracking-widest text-white/60">Name</span>
                <input name="name" required className="w-full rounded-xl bg-white/[0.04] px-4 py-3 text-sm text-white outline-none ring-1 ring-white/10 transition placeholder:text-white/30 focus:ring-[#7C3AED]" placeholder="Jane Doe" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs uppercase tracking-widest text-white/60">Email</span>
                <input name="email" type="email" required className="w-full rounded-xl bg-white/[0.04] px-4 py-3 text-sm text-white outline-none ring-1 ring-white/10 transition placeholder:text-white/30 focus:ring-[#7C3AED]" placeholder="jane@company.com" />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-xs uppercase tracking-widest text-white/60">Subject</span>
              <input name="subject" required className="w-full rounded-xl bg-white/[0.04] px-4 py-3 text-sm text-white outline-none ring-1 ring-white/10 transition placeholder:text-white/30 focus:ring-[#7C3AED]" placeholder="Let's work together" />
            </label>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-xs uppercase tracking-widest text-white/60">Message</span>
              <textarea name="message" required rows={6} className="w-full resize-none rounded-xl bg-white/[0.04] px-4 py-3 text-sm text-white outline-none ring-1 ring-white/10 transition placeholder:text-white/30 focus:ring-[#7C3AED]" placeholder="Tell me about your project…" />
            </label>

            <button
              type="submit"
              disabled={status === "sending"}
              className="group mt-6 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-5 py-3 text-sm font-semibold text-white glow-primary disabled:opacity-70"
              style={{ background: "linear-gradient(135deg,#7C3AED,#06B6D4)" }}
            >
              {status === "sending"
                ? "Sending…"
                : status === "success"
                  ? "Message sent ✨"
                  : (
                    <>
                      Send Message
                      <Send className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                    </>
                  )}
            </button>
            {status === "success" && (
              <p className="mt-3 text-center text-xs text-emerald-400">
                Thanks! Your message has landed in my inbox — I'll reply soon.
              </p>
            )}
            {status === "error" && (
              <p className="mt-3 text-center text-xs text-red-400">
                Something went wrong. Please email me directly at {CONTACT_EMAIL}.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
