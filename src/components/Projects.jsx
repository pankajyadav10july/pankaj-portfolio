import { motion } from "motion/react";
import techremit from "../assets/techremit.webp";
import veloriya from "../assets/veloriya.webp";
import shark from "../assets/shark.webp";
import xchangeon from "../assets/xchangeon.webp";
import rotinaan from "../assets/rotinaan.webp";
import ozeemigration from "../assets/ozee.webp";

// Dummy data: replace with your own projects
const projects = [
  { title: "Tech Remit", type: "Remittance Software Development", text: "Tech Remit is a B2B remittance software provider. We build and support the white label and custom remittance software that licensed money transfer operators, fintechs and banks use to launch or scale cross-border payment services.", tech: ["Wordpress", "CSS", "Responsive"],
    image: techremit, link: "https://techremit.net/" },
  { title: "Veloriya", type: "Empowering Innovation Beyond Boundaries", text: "Discover an intelligent digital infrastructure powered by Veloriya, where advanced technology, scalable systems, and decentralized innovation come together. Participate in a secure, efficient, and future-ready ecosystem.", tech: [".Net", "HTML", "CSS", "Responsive"],
    image: veloriya, link: "https://veloriya.io/" },
  { title: "Shark Traders", type: "Forex, Crypto & CFDs", text: "Shark Technologies offers a comprehensive suite of services and products that cater to diverse fintech projects. We have a team of multidisciplinary experts who help financial institutions with platform customization, initial brokerage setup, and post-launch support.", tech: ["Wordpress", "CSS", "Responsive"],
    image: shark, link: "https://sharktechnologies.net/" },
  { title: "Xchangeon", type: "Arbitrage Trading", text: "Trade cryptocurrencies across different exchanges through XchangeOn's Arbitrage Trading feature and enjoy the benefits of price differentials between different exchanges.", tech: ["React", "Responsive", "CSS", "HTML"],
    image: xchangeon, link: "https://xchangeon.io/" },
  { title: "Roti Naan Wala", type: "Food delivery", text: "Rotinaanwala is all about bringing together the flavours of traditional desi cooking in one place. Our menu features a variety of Pakistani favourites, from hearty meat curries and vegetable dishes to freshly prepared breads, rice dishes, breakfast classics and traditional sweets.", tech: ["Wordpress", "Woo-Commerce"],
    image: rotinaan, link: "https://rotinaanwala.co.uk/" },
  { title: "Ozee Migration", type: "Migration Servives", text: "Discover excellence with Ozee Migration, Adelaide’s top migration agent. Our team of skilled migration professionals and registered migration agents is committed to providing reliable guidance and personalised support throughout your Australian immigration journey.", tech: ["Wordpress", "Responsive", "HTML"],
    image: ozeemigration, link: "https://example.com/finview" },
];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 pt-0 py-12 md:py-20">
      <header className="text-center">
        <p className="text-accent uppercase text-xs font-bold">Selected work</p>
        <h2 className="mt-3 text-4xl font-bold md:text-5xl">Featured projects</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted">A few things I have designed and built.</p>
      </header>

      <div className="mt-8 md:mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 3) * 0.1 }}
            className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-accent/50"
          >
            <div className="aspect-[16/10] overflow-hidden">
  <a
    href={p.link}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Visit ${p.title} website`}
  >
    <img
      src={p.image}
      alt={`${p.title} preview`}
      loading="lazy"
      className="h-full w-full object-cover object-left transition duration-500 group-hover:scale-105"
    />
  </a>
</div>

            <div className="flex flex-1 flex-col p-6">
              <p className="font-mono text-xs text-accent">{p.type}</p>
              <h3 className="mt-2 text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.text}</p>

              <ul className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <li key={t} className="rounded border border-white/10 px-2 py-0.5 text-[10px] text-muted">{t}</li>
                ))}
              </ul>

              <a
  href={p.link}
  target="_blank"
  rel="noopener noreferrer"
  className="mt-auto pt-6 inline-flex items-center gap-1 text-sm font-semibold text-accent transition-all duration-300 hover:gap-3 group/link"
>
  <span className="relative">
    View Project
    <span className="absolute -bottom-1 left-0 h-px w-0 bg-current transition-all duration-300 group-hover/link:w-full" />
  </span>

  <motion.span
    className="inline-flex"
    whileHover={{ x: 3, y: -3 }}
    transition={{ type: "spring", stiffness: 300, damping: 15 }}
  >
    <svg
  xmlns="http://www.w3.org/2000/svg"
  width="16"
  height="16"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="2"
  strokeLinecap="round"
  strokeLinejoin="round"
>
  <path d="M7 17 17 7" />
  <path d="M7 7h10v10" />
</svg>
  </motion.span>
</a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}