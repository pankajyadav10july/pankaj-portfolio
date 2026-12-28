
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

import {
  Briefcase,
  FolderOpen,
  House,
  Layers,
  Mail,
  Moon,
  Sun,
  Terminal,
  User,
  Ellipsis,
  X,
} from "lucide-react";

const links = [
  { label: "Home", id: "home", Icon: House },
  { label: "About", id: "about", Icon: User },
  { label: "Skills", id: "skills", Icon: Layers },
  { label: "Experience", id: "experience", Icon: Briefcase },
  { label: "Projects", id: "projects", Icon: FolderOpen },
  { label: "Contact", id: "contact", Icon: Mail },
];

// Desktop navigation
const go = (id) =>
  document.querySelector(`nav a[href="#${id}"]`)?.click();

function DockItem({ label, Icon, href, onClick, mouseX }) {
  const Item = href ? motion.a : motion.button;
  const ref = useRef(null);
  const reduce = useReducedMotion();

  const distance = useTransform(mouseX, (x) => {
    const box = ref.current?.getBoundingClientRect();
    return box ? x - box.x - box.width / 2 : Infinity;
  });

  const size = useSpring(
    useTransform(distance, [-130, 0, 130], [44, reduce ? 44 : 68, 44]),
    { stiffness: 200, damping: 15, mass: 0.1 }
  );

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
      <span className="pointer-events-none absolute -top-8 whitespace-nowrap rounded-md border border-white/10 bg-bg px-2 py-0.5 text-xs opacity-0 group-hover:opacity-100">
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
  const [mobileOpen, setMobileOpen] = useState(false);
  const [command, setCommand] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
  }, [light]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
        setMobileOpen(false);
      }

      if (e.key === "Escape") {
        setOpen(false);
        setMobileOpen(false);
      }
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
      setMessage(
        `Type one of: ${links.map((l) => l.id).join(", ")}`
      );
    }
  };

  const mobileItems = [
    ...links,
    {
      label: "Terminal",
      Icon: Terminal,
      action: () => {
        setOpen((v) => !v);
        setMobileOpen(false);
      },
    },
    {
      label: "Theme",
      Icon: light ? Sun : Moon,
      action: () => setLight((v) => !v),
    },
  ];

  return (
    <div className="fixed inset-x-0 bottom-4 z-50 flex flex-col items-center gap-4 px-3">

      {/* Terminal */}
      <AnimatePresence>
        {open && (
          <motion.form
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            onSubmit={run}
            className="w-full max-w-md rounded-xl border border-white/10 bg-bg p-4 font-mono text-sm shadow-2xl"
          >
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

            {message && (
              <p className="mt-2 text-muted">{message}</p>
            )}
          </motion.form>
        )}
      </AnimatePresence>

      {/* DESKTOP DOCK */}
      <nav
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        aria-label="Main navigation"
        className="hidden h-16 items-end gap-3 rounded-2xl border border-white/10 bg-bg/80 px-4 pb-2.5 backdrop-blur sm:flex"
      >
        {links.map(({ label, id, Icon }) => (
          <DockItem
            key={id}
            label={label}
            Icon={Icon}
            mouseX={mouseX}
            href={`#${id}`}
          />
        ))}

        <DockItem
          label="Terminal"
          Icon={Terminal}
          mouseX={mouseX}
          onClick={() => setOpen((v) => !v)}
        />

        <DockItem
          label="Theme"
          Icon={light ? Sun : Moon}
          mouseX={mouseX}
          onClick={() => setLight((v) => !v)}
        />
      </nav>

      {/* MOBILE EXPANDABLE DOCK */}
      <div className="flex flex-col items-center sm:hidden">

        {/* Expandable icons */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: 25, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.85 }}
              transition={{
                duration: 0.3,
                ease: "easeOut",
              }}
              className="mb-4 grid grid-cols-4 gap-3"
            >
              {mobileItems.map(({ label, id, Icon, action }, index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{
                    delay: index * 0.035,
                  }}
                >
                  <button
                    type="button"
                    aria-label={label}
                    title={label}
                    onClick={() => {
                      if (id) {
                        setMobileOpen(false);
                      } else {
                        action();
                      }
                    }}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-bg/95 text-white shadow-lg backdrop-blur-xl transition-all duration-300 active:scale-90 hover:border-accent hover:text-accent"
                    {...(id ? { onClick: () => {
                      setMobileOpen(false);
                      document.getElementById(id)?.scrollIntoView({
                        behavior: "smooth",
                      });
                    }} : {})}
                  >
                    <Icon size={19} strokeWidth={1.6} />
                  </button>
                  <span className="mt-1 block text-center text-[9px] text-muted">
                    {label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Three dots toggle */}
        <motion.button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          whileTap={{ scale: 0.9 }}
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          className="flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-bg/90 text-white shadow-2xl backdrop-blur-xl transition-colors hover:border-accent hover:text-accent"
        >
          <motion.div
            animate={{ rotate: mobileOpen ? 90 : 0 }}
            transition={{ duration: 0.25 }}
          >
            {mobileOpen ? (
              <X size={24} strokeWidth={1.7} />
            ) : (
              <Ellipsis size={27} strokeWidth={2} />
            )}
          </motion.div>
        </motion.button>
      </div>
    </div>
  );
}
