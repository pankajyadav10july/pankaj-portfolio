import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { Briefcase, FolderOpen, House, Layers, Mail, Moon, Sun, Terminal, User } from "lucide-react";

const links = [
  { label: "Home", id: "home", Icon: House },
  { label: "About", id: "about", Icon: User },
  { label: "Skills", id: "skills", Icon: Layers },
  { label: "Experience", id: "experience", Icon: Briefcase },
  { label: "Projects", id: "projects", Icon: FolderOpen },
  { label: "Contact", id: "contact", Icon: Mail },
];

// Click the matching dock link, so Lenis handles the scroll
const go = (id) => document.querySelector(`nav a[href="#${id}"]`)?.click();

function DockItem({ label, Icon, href, onClick, mouseX }) {
  const Item = href ? motion.a : motion.button;
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const small = window.matchMedia("(max-width: 640px)").matches;
  const base = small ? 34 : 44;
  const max = small || reduce ? base : 68;

  // Icons grow the closer the pointer is to them
  const distance = useTransform(mouseX, (x) => {
    const box = ref.current?.getBoundingClientRect();
    return box ? x - box.x - box.width / 2 : Infinity;
  });
  const size = useSpring(useTransform(distance, [-130, 0, 130], [base, max, base]), {
    stiffness: 200,
    damping: 15,
    mass: 0.1,
  });

  return (
    <Item
      ref={ref}
      href={href}
      type={href ? undefined : "button"}
      onClick={onClick}
      aria-label={label}
      style={{ width: size, height: size }}
      className="group relative flex shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 hover:bg-white/10"
    >
      <span className="pointer-events-none absolute -top-8 whitespace-nowrap rounded-md border border-white/10 bg-bg px-2 py-0.5 text-xs opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
        {label}
      </span>
      <Icon className="h-1/2 w-1/2" strokeWidth={1.5} />
    </Item>
  );
}

export default function Dock() {
  const mouseX = useMotionValue(Infinity);
  const [light, setLight] = useState(false);
  const [open, setOpen] = useState(false);
  const [command, setCommand] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
  }, [light]);

  // Ctrl+K opens the terminal, Escape closes it
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const run = (e) => {
    e.preventDefault();
    const value = command.trim().toLowerCase();
    setCommand("");
    if (links.some((l) => l.id === value)) {
      setOpen(false);
      setMessage("");
      go(value);
    } else {
      setMessage(`Type one of: ${links.map((l) => l.id).join(", ")}`);
    }
  };

  return (
    <div className="fixed inset-x-0 bottom-4 z-50 flex flex-col items-center gap-10 px-2">
      {open && (
        <form onSubmit={run} className="w-full max-w-md rounded-xl border border-white/10 bg-bg p-4 font-mono text-sm shadow-2xl">
          <label className="flex gap-2">
            <span className="text-accent">$</span>
            <input
              autoFocus
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              placeholder="projects"
              className="w-full bg-transparent outline-none"
            />
          </label>
          {message && <p className="mt-2 text-muted">{message}</p>}
        </form>
      )}

      <nav
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="flex h-14 items-end gap-1 rounded-2xl border border-white/10 bg-bg/80 px-2 pb-1.5 backdrop-blur sm:h-16 sm:gap-3 sm:px-4 sm:pb-2.5"
      >
        {links.map(({ label, id, Icon }) => (
          <DockItem key={id} label={label} Icon={Icon} mouseX={mouseX} href={`#${id}`} />
        ))}
        <DockItem label="Terminal" Icon={Terminal} mouseX={mouseX} onClick={() => setOpen((v) => !v)} />
        <DockItem label="Theme" Icon={light ? Sun : Moon} mouseX={mouseX} onClick={() => setLight((v) => !v)} />
      </nav>
    </div>
  );
}