import { motion } from "motion/react";
import { CodeXml, LayoutTemplate, MonitorSmartphone, Palette, Zap } from "lucide-react";

const tags = ["React", "Next.js", "TypeScript", "Tailwind"];
const scores = [["Speed", 95], ["Best practices", 96], ["Accessibility", 88]];

function CodePreview() {
  return (
    <div className="font-mono text-xs leading-6">
      <p><span className="text-accent">import</span> {"{ useState }"} <span className="text-accent">from</span> "react"</p>
      <p className="text-muted">// your next idea here</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {tags.map((t) => (
          <li key={t} className="rounded border border-accent/20 px-2 text-accent">{t}</li>
        ))}
      </ul>
    </div>
  );
}

function PalettePreview() {
  return (
    <div className="grid grid-cols-4 gap-2">
      {[1, 0.85, 0.7, 0.55, 0.4, 0.3, 0.2, 0.1].map((o) => (
        <motion.span key={o} whileHover={{ scale: 1.15 }} style={{ opacity: o }} className="h-11 w-11 rounded-lg bg-accent" />
      ))}
    </div>
  );
}

function ResponsivePreview() {
  return (
    <div className="flex items-end gap-3">
      {["h-20 w-32", "h-24 w-16", "h-16 w-9"].map((size) => (
        <div key={size} className={`flex flex-col gap-1.5 rounded-lg border-2 border-accent/30 p-1.5 ${size}`}>
          <span className="h-2 rounded bg-accent/40" />
          <span className="flex-1 rounded bg-accent/15" />
        </div>
      ))}
    </div>
  );
}

function ScorePreview() {
  return (
    <div className="w-full space-y-4 text-xs text-muted">
      {scores.map(([label, value]) => (
        <div key={label} className="grid grid-cols-[96px_1fr_32px] items-center gap-3">
          <span>{label}</span>
          <div className="h-1.5 rounded-full bg-white/5">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${value}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="h-full rounded-full bg-accent"
            />
          </div>
          <span>{value}%</span>
        </div>
      ))}
    </div>
  );
}

function WordPressPreview() {
  return (
    <div className="w-full max-w-64 rounded-lg border border-white/10">
      <div className="flex items-center gap-2 border-b border-white/10 p-2">
        <span className="flex h-5 w-5 items-center justify-center rounded-full border border-accent text-xs font-bold text-accent">W</span>
        <span className="text-xs text-muted">Page editor</span>
        <span className="ml-auto rounded bg-accent px-2 text-xs text-bg">Publish</span>
      </div>
      <div className="space-y-2 p-3">
        <div className="h-3 w-2/3 rounded bg-accent/40" />
        <div className="h-8 rounded bg-accent/15" />
        <div className="grid grid-cols-2 gap-2">
          <div className="h-6 rounded bg-accent/10" />
          <div className="h-6 rounded bg-accent/10" />
        </div>
      </div>
    </div>
  );
}

const cards = [
  { title: "Frontend development", text: "Responsive interfaces with React and modern CSS.", Icon: CodeXml, Preview: CodePreview },
  { title: "UI/UX design", text: "Clear, friendly interfaces and design systems.", Icon: Palette, Preview: PalettePreview },
  { title: "WordPress", text: "Custom themes, page builders and easy-to-manage websites.", Icon: LayoutTemplate, Preview: WordPressPreview },
  { title: "Mobile Responsive", text: "Layouts that work well on phones, tablets and desktops.", Icon: MonitorSmartphone, Preview: ResponsivePreview },
  { title: "Performance", text: "Fast, accessible and built to good standards.", Icon: Zap, Preview: ScorePreview },
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-6 py-20">
      <header className="text-center">
        <p className="text-accent uppercase text-xs font-bold">What I do</p>
        <h2 className="mt-3 text-4xl font-bold md:text-5xl">Skills and expertise</h2>
      </header>

      <div className="mt-16 grid auto-rows-fr gap-5 md:grid-cols-2 lg:grid-cols-3">
        {cards.map(({ title, text, Icon, Preview }, i) => (
          <motion.article
            key={title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-accent/50"
          >
            <div className="flex h-40 items-center justify-center overflow-hidden rounded-xl border border-white/5 bg-white/[0.02] p-4">
              <Preview />
            </div>
            <Icon className="mt-4 h-5 w-5 text-accent" />
            <h3 className="mt-3 text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-muted">{text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}