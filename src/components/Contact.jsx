import { motion } from "motion/react";
import { Mail, Phone } from "lucide-react";

// Replace with your own details
const email = "pankaj1986yadav@gmail.com";
const phone = "+91 8950510666";

const items = [
  { label: "Email", value: email, href: `mailto:${email}`, Icon: Mail },
  { label: "Phone", value: phone, href: `tel:${phone.replaceAll(" ", "")}`, Icon: Phone },
];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 pt-0 py-12 md:py-20 text-center">
      <p className="text-accent uppercase text-xs font-bold">Get in touch</p>
      <h2 className="mt-3 text-4xl font-bold md:text-5xl">Let's work together</h2>
      <p className="mx-auto mt-4 max-w-xl text-muted">
        I'm open to new projects and ideas. Send me an email or give me a call.
      </p>

      <div className="mt-8 md:mt-12 grid gap-5 sm:grid-cols-2">
        {items.map(({ label, value, href, Icon }) => (
          <motion.a
            key={label}
            href={href}
            whileHover={{ y: -6 }}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition-colors hover:border-accent/50"
          >
            <Icon className="mx-auto h-6 w-6 text-accent" />
            <h3 className="mt-4 font-semibold">{label}</h3>
            <p className="mt-1 break-all text-muted">{value}</p>
          </motion.a>
        ))}
      </div>
    </section>
  );
}