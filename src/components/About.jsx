import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "motion/react";
import profile from "../assets/profile.jpg";

const stats = [
  { value: 20, label: "Projects" },
  { value: 10, label: "Clients" },
  { value: 3, label: "Years" },
];

function Counter({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.5,
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return <span ref={ref}>{n}+</span>;
}

export default function About() {
  return (
    <section id="about" className="mx-auto grid max-w-[1140px] items-center gap-6 px-6 py-12 md:py-20 md:grid-cols-2">
      <motion.div
  initial={{ opacity: 0, x: -40 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  className="relative flex aspect-square w-full max-w-md flex-col items-center justify-center rounded-3xl border border-white/10 bg-gradient-to-br from-accent/20 to-transparent p-8"
>
  {/* Profile Image */}
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="h-48 w-48 overflow-hidden rounded-full border-4 border-accent/30 shadow-xl"
  >
    <img
      src={profile}
      alt="Pankaj Yadav"
      className="h-full w-full object-cover object-top"
    />
  </motion.div>

  {/* Initials */}
  <h3 className="mt-6 text-3xl md:text-4xl font-bold tracking-tight">
    Pankaj Yadav
  </h3>

  {/* Designation */}
  <span className="mt-2 text-sm tracking-wide text-muted text-center">
    WordPress Developer & Web Designer
  </span>

  {/* Floating Badge */}
  <span className="absolute -bottom-4 -right-2 rounded-xl border border-white/10 bg-bg px-4 py-3 font-mono text-sm shadow-lg">
    14+ Years Experience 
  </span>
</motion.div>

      <div>
        <p className="text-accent uppercase text-xs font-bold">About me</p>
        <h2 className="mt-3 text-4xl font-bold md:text-5xl">Turning ideas into products</h2>
        <p className="mt-6 text-muted text-sm">
          Web Designer with 14+ years of professional experience in website design,
front-end implementation, and WordPress development. Strong expertise in
HTML5, XHTML, CSS3, Bootstrap, Tailwind CSS, WordPress, JavaScript,
and jQuery, with working knowledge of Figma, Git, and Intermediate React.</p>
<p className="mt-6 text-muted text-sm">
Experienced in creating responsive, user-friendly, and visually consistent
websites, implementing modern UI designs, converting Figma designs into
functional web interfaces, and customizing WordPress websites.</p>
<p className="mt-6 text-muted text-sm">
Strong understanding of responsive design, UI implementation, front-end
development, cross-browser compatibility, and modern web design practices.
Quick to learn and adapt to new technologies, with strong communication,
collaboration, problem-solving, and project implementation skills.
        </p>

        
      </div>
    </section>
  );
}