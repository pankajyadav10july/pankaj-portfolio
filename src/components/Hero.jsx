import { useEffect, useRef, useState } from "react";
import { motion, MotionConfig, useScroll, useTransform } from "motion/react";
import GridBeams from "./GridBeams";
import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const code = 'const dev = { role: "developer", focus: "design" }';
const tech = ["Wordpress", "React", "Next.js", "Bootstrap", "Tailwind"];
const words = "Creative Developer / Wordpress / HTML5 / CSS3 / Figma / Git / Front-End Development / Cross-Browser Compatibility /".repeat(2);

const rise = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.6 },
});

function Float({ className, children }) {
  return (
    <motion.div
      animate={{ y: [0, -14, 0] }}
      transition={{ duration: 4, repeat: Infinity }}
      className={`absolute hidden rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-mono text-sm backdrop-blur lg:block ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const [count, setCount] = useState(0);
  const heroRef = useRef(null);

  // 0 when the hero is at the top, 1 when it has scrolled out of view
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.7], [1, 0.9]);
  const y = useTransform(scrollYProgress, [0, 0.7], [0, -80]);

  useEffect(() => {
    if (count >= code.length) return;
    const t = setTimeout(() => setCount(count + 1), 50);
    return () => clearTimeout(t);
  }, [count]);

  return (
    <MotionConfig reducedMotion="user">
      <section ref={heroRef} id="home" className="relative flex min-h-screen flex-col overflow-hidden">
        <div className="grid-bg absolute inset-0" />        
        <GridBeams />
        <div className="absolute left-1/2 top-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />

        <motion.div
          style={{ opacity, scale, y }}
          className="relative flex flex-1 flex-col items-center justify-center px-6 text-center pt-12 md:pt-24"
        >
          <Float className="left-[8%] top-[28%]">14+ years exp.</Float>
          <Float className="right-[8%] top-[35%]">100+ projects</Float>
          <Float className="bottom-[14%] left-[12%]">Code. Create. Innovate.</Float>

          <motion.p {...rise(0)} className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            Available for work
          </motion.p>

          <motion.h1 {...rise(0.1)} className="mt-8 max-w-4xl text-5xl font-bold tracking-tight md:text-8xl">
            I build websites that make an impact.
          </motion.h1>

          <p className="mt-6 min-h-6 font-mono text-sm text-accent">{code.slice(0, count)}▍</p>

          <motion.p {...rise(0.2)} className="mt-4 max-w-xl text-muted">
            Hi, I'm Pankaj Yadav. I craft modern websites that look great, work beautifully and perform fast.
          </motion.p>

          <motion.div {...rise(0.3)} className="mt-8 flex gap-4">
            <a
  href="#projects"
  className="group relative flex items-center gap-2 overflow-hidden rounded-full bg-accent px-7 py-3 font-semibold text-bg shadow-[0_0_25px_color-mix(in_srgb,var(--color-accent)_45%,transparent)] transition duration-300 hover:scale-105 hover:shadow-[0_0_45px_color-mix(in_srgb,var(--color-accent)_70%,transparent)]"
>
  <span className="absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
  <span className="relative">View my work</span>
  <span aria-hidden="true" className="relative transition-transform duration-300 group-hover:translate-x-1.5">→</span>
</a>
            <a
  href="https://wa.me/918950510666?text=Hi%20Pankaj%2C%20I%20saw%20your%20portfolio."
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Chat on WhatsApp"
  className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-white/20 transition hover:border-[#25D366] hover:text-[#25D366]"
>
  <FaWhatsapp size={24} />
  <span className="pointer-events-none absolute -top-10 whitespace-nowrap rounded-md border border-white/10 bg-bg px-3 py-1 text-sm text-text opacity-0 transition duration-200 group-hover:-translate-y-1 group-hover:opacity-100 group-focus-visible:opacity-100">
    Let's talk
  </span>
</a>
          </motion.div>

          <motion.ul {...rise(0.4)} className="mt-10 flex flex-wrap justify-center gap-3">
            {tech.map((t) => (
              <li key={t} className="rounded-md border border-white/10 bg-white/5 px-3 py-1 text-sm text-muted">{t}</li>
            ))}
          </motion.ul>
        </motion.div>

        <div className="relative overflow-hidden border-y border-white/10">
          <div className="marquee flex w-max whitespace-pre font-mono text-muted">
            <span className="text-[10px] font-mono tracking-[0.3em] text-muted-foreground/30 uppercase py-2.5 px-2">{words}</span>
            <span className="text-[10px] font-mono tracking-[0.3em] text-muted-foreground/30 uppercase py-2.5 px-2" aria-hidden="true">{words}</span>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}