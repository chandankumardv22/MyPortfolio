"use client";
import { ArrowUp, Github, Linkedin, Mail, Twitter } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg text-sm font-bold text-white" style={{ background: "linear-gradient(135deg,#7C3AED,#06B6D4)" }}>
                C
              </span>
              <span className="font-display font-semibold">Chandan Kumar <span className="text-gradient">DV</span></span>
            </div>
            <p className="mt-3 max-w-sm text-sm text-white/50">
              Full stack engineer building fast, beautiful, thoughtful software.
            </p>
          </div>

          <div>
            <div className="mb-3 text-xs uppercase tracking-widest text-white/50">Quick Links</div>
            <ul className="grid grid-cols-2 gap-2 text-sm text-white/70">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition hover:text-white">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-3 text-xs uppercase tracking-widest text-white/50">Social</div>
            <div className="flex gap-2">
              {[
                { icon: Github, href: "https://github.com", label: "GitHub" },
                { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
                { icon: Mail, href: "mailto:hello@chandan.dev", label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  aria-label={label}
                  href={href}
                  className="grid h-10 w-10 place-items-center rounded-xl glass transition hover:-translate-y-0.5 hover:glow-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 md:flex-row">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Chandan Kumar DV. Crafted with care.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs text-white/70 transition hover:text-white"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
