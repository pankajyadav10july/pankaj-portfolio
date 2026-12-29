import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function Cursor() {
  // Only for mouse or trackpad users, not touch screens
  const [enabled] = useState(() => window.matchMedia("(pointer: fine)").matches);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  // The ring follows with a slight delay
  const ringX = useSpring(x, { stiffness: 350, damping: 30, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 350, damping: 30, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("custom-cursor");

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      setHovering(Boolean(e.target.closest("a, button")));
    };
    const leave = () => setVisible(false);

    window.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", leave);
    return () => {
      root.classList.remove("custom-cursor");
      window.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className={`pointer-events-none ${visible ? "opacity-100" : "opacity-0"}`}>
      <motion.div style={{ x: ringX, y: ringY }} className="fixed left-0 top-0 z-[100]">
        <span
          className={`block -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/30 transition-all duration-200 ${
            hovering ? "h-16 w-16 bg-white/10" : "h-8 w-8"
          }`}
        />
      </motion.div>
      <motion.div style={{ x, y }} className="fixed left-0 top-0 z-[100]">
        <span
  className={`block h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent transition-opacity ${
    hovering ? "opacity-0" : "opacity-100"
  }`}
/>
      </motion.div>
    </div>
  );
}