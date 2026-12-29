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
    image: ozeemigration, link: "https://ozeemigration.com.au/" },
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
  whileInView={{ opacity: 1, y: 0, transition: { delay: (i % 3) * 0.1 } }}
  viewport={{ once: true }}
  whileHover={{ y: -8 }}
  className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors duration-300 hover:border-accent/60"
>
  {/* Makes the whole card clickable */}
  <a
    href={p.link}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`View ${p.title} website`}
    className="absolute inset-0 z-10 rounded-2xl"
  />

  <div className="relative aspect-[16/10] overflow-hidden">
    <img
      src={p.image}
      alt={`${p.title} preview`}
      loading="lazy"
      className="h-full w-full object-cover object-left transition duration-700 group-hover:scale-110 group-hover:blur-[2px] [@media(hover:none)]:blur-[1px]"
    />

    <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/60 group-focus-within:bg-black/60">
      <span className="flex translate-y-6 items-center gap-1 rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-bg opacity-0 shadow-xl transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 sm:gap-2 sm:px-6 sm:py-3 sm:text-sm [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
        View Project
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:rotate-45">↗</span>
      </span>
    </div>
  </div>

  <div className="flex flex-1 flex-col p-6">
    <p className="font-mono text-xs text-accent">{p.type}</p>
    <h3 className="mt-2 text-xl font-semibold">{p.title}</h3>
    <p className="mt-2 text-sm text-muted">{p.text}</p>

    <ul className="mt-auto flex flex-wrap gap-2 pt-4">
      {p.tech.map((t) => (
        <li key={t} className="rounded border border-white/10 px-2 py-0.5 text-[10px] text-muted">{t}</li>
      ))}
    </ul>
  </div>
</motion.article>
        ))}
      </div>
    </section>
  );
}