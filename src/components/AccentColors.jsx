import { useEffect, useRef, useState } from "react";

const colors = [
  { name: "Violet", dark: "#a78bfa", light: "#6d28d9" },
  { name: "Emerald", dark: "#10b981", light: "#047857" },
  { name: "Sky", dark: "#38bdf8", light: "#0369a1" },
  { name: "Amber", dark: "#fbbf24", light: "#b45309" },
  { name: "Coral", dark: "#fb7185", light: "#be123c" },
  { name: "Cyan", dark: "#22d3ee", light: "#0e7490" },
];

export default function AccentColors({ open, light, onClose }) {
  const ref = useRef(null);
  const [name, setName] = useState(() => localStorage.getItem("accent") || "Violet");

  // Apply the chosen colour to the whole site and remember it
  useEffect(() => {
    const color = colors.find((c) => c.name === name) || colors[0];
    document.documentElement.style.setProperty("--color-accent", light ? color.light : color.dark);
    localStorage.setItem("accent", color.name);
  }, [name, light]);

  // Close when clicking outside the palette
  useEffect(() => {
    if (!open) return;
    const outside = (e) => {
      if (ref.current?.contains(e.target) || e.target.closest('[aria-label="Colors"]')) return;
      onClose();
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div ref={ref} className="flex gap-3 rounded-full border border-white/10 bg-bg p-3 shadow-2xl">
      {colors.map((c) => (
        <button
          key={c.name}
          type="button"
          onClick={() => setName(c.name)}
          aria-label={c.name}
          aria-pressed={name === c.name}
          style={{ background: light ? c.light : c.dark }}
          className={`h-7 w-7 rounded-full transition hover:scale-110 ${name === c.name ? "ring-2 ring-white ring-offset-2 ring-offset-bg" : ""}`}
        />
      ))}
    </div>
  );
}