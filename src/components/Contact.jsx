import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const email = "pankaj1986yadav@gmail.com";
const phone = "+91 8950510666";

const items = [
  { label: "Email", value: email, href: `mailto:${email}`, action: "Send an email", Icon: Mail },
  { label: "Phone", value: phone, href: `tel:${phone.replaceAll(" ", "")}`, action: "Give me a call", Icon: Phone },
  {
    label: "WhatsApp",
    value: phone,
    href: `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent("Hi Pankaj, I saw your portfolio.")}`,
    action: "Start a chat",
    Icon: FaWhatsapp,
    external: true,
  },
];

// Lets the glow follow the pointer inside a card
const follow = (e) => {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
};

export default function Contact() {
  const [copied, setCopied] = useState("");

  const copy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      setTimeout(() => setCopied(""), 1500);
    } catch {
      setCopied("");
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-12 pt-0 md:py-20 text-center">
      <p className="text-accent uppercase text-xs font-bold">Get in touch</p>
      <h2 className="mt-3 text-4xl font-bold md:text-5xl">Let's work together</h2>
      <p className="mx-auto mt-4 max-w-xl text-muted">
        I'm open to new projects and ideas. Send me an email or give me a call.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {items.map(({ label, value, href, action, Icon, external }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0, transition: { delay: i * 0.15 } }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            onPointerMove={follow}
            className="group relative rounded-3xl border border-white/10 from-accent/10 via-white/[0.03] to-transparent p-8 transition-colors hover:border-accent/50"
          >
            <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(280px_circle_at_var(--x)_var(--y),color-mix(in_srgb,var(--color-accent)_20%,transparent),transparent)] opacity-0 transition-opacity group-hover:opacity-100" />

            <button
              type="button"
              onClick={() => copy(label, value)}
              aria-label={`Copy ${label.toLowerCase()}`}
              className="absolute right-4 top-4 z-10 rounded-full border border-white/10 p-2 text-muted hover:text-accent"
            >
              {copied === label ? <Check size={16} /> : <Copy size={16} />}
            </button>

            <a
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="relative flex flex-col items-center"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-accent shadow-[0_0_20px_color-mix(in_srgb,var(--color-accent)_35%,transparent)] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                <Icon size={28} />
              </span>
              <span className="mt-5 text-xs font-bold uppercase tracking-widest text-muted">{label}</span>
              <span className="mt-2 break-all text-base font-semibold">{value}</span>
              <span className="mt-6 flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-sm font-semibold text-muted transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
                {action} <ArrowUpRight size={16} />
              </span>
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}