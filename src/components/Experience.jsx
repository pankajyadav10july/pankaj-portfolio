import { useRef } from "react";
import { motion, useScroll } from "motion/react";

// Fill in the empty fields; anything left empty is hidden
const jobs = [
  { role: "Web Designer", company: "Webcom Sytems", period: "June 2019 – Present", text: "Design and maintain responsive websites, from layout ideas through to launch.", tags: ["WordPress", "CSS", "Responsive", "Optimization"] },
  { role: "Web Designer", company: "WebRoot Technologies", period: "October 2014 – May 2019", text: "Created website designs and turned them into clean, mobile-friendly pages.", tags: ["WordPress", "CSS", "Responsive", "Optimization"] },
  { role: "Web Designer", company: "Ratiocinative Solutions", period: "February 2013 – October 2014", text: "Designed web pages and graphics based on client requirements.", tags: ["WordPress", "CSS", "Responsive", "Optimization"] },
  { role: "Web Designer", company: "NetzenSoftTech", period: "August 2012 – February 2013", text: "Supported website design, content updates and layout fixes.", tags: ["WordPress", "CSS", "Responsive", "Optimization"] },
];

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 pt-0 py-12 md:py-20">
      <header className="text-center">
        <p className="text-accent uppercase text-xs font-bold">Career path</p>
        <h2 className="mt-3 text-4xl font-bold md:text-5xl">Work experience</h2>
      </header>

      <ol ref={ref} className="relative mt-16 space-y-10">
        {/* faint track, then the line that fills as you scroll */}
        <span className="absolute bottom-0 left-2 top-0 w-px bg-white/10 md:left-1/2" />
        <motion.span
          style={{ scaleY: scrollYProgress }}
          className="absolute bottom-0 left-2 top-0 w-px origin-top bg-accent md:left-1/2"
        />

        {jobs.map((job, i) => (
          <li key={job.period} className="relative pl-10 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
            <span className="absolute left-2 top-7 h-3 w-3 -translate-x-1/2 rounded-full bg-accent ring-4 ring-bg md:left-1/2" />

            <motion.article
              initial={{ opacity: 0, x: i % 2 ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              style={{ "--delay": `${i * -2.3}s` }}
              className={`running-border rounded-2xl border border-white/10 bg-white/[0.03] p-6 ${i % 2 ? "md:col-start-2" : ""}`}
            >
              <p className="font-mono text-[10px] text-accent uppercase font-semibold">{job.period}</p>
              <h3 className="mt-2 text-xl font-semibold">{job.role}</h3>
              {job.text && <p className="mt-3 text-sm text-muted">{job.text}</p>}
              {job.tags.length > 0 && (
                <ul className="mt-3 mb-3 flex flex-wrap gap-2">
                  {job.tags.map((t) => (
                    <li key={t} className="rounded border border-white/10 px-2 py-0.5 text-[10px] text-muted">{t}</li>
                  ))}
                </ul>
              )}
              {job.company && <p className="text-accent text-sm font-semibold">At {job.company}</p>}
            </motion.article>
          </li>
        ))}
      </ol>
    </section>
  );
}