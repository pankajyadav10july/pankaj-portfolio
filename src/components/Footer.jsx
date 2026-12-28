const words = "LET'S WORK TOGETHER Creative Developer / Wordpress / HTML5 / CSS3 / Figma / Git / Front-End Development / Cross-Browser Compatibility ".repeat(1);

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="overflow-hidden border-b border-white/10 py-4">
        <div className="marquee flex w-max whitespace-pre font-mono text-muted">
          <span className="text-3xl md:text-4xl font-bold text-muted-foreground/30 px-4 opacity-20 uppercase">{words}</span>
          <span aria-hidden="true" className="text-3xl md:text-4xl font-bold text-muted-foreground/30 px-4 opacity-20 uppercase">{words}</span>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted md:flex-row">
        <a href="#home" className="text-xl font-bold text-text">PY.</a>
        <p>© {new Date().getFullYear()} Your Name. All rights reserved.</p>
        <a href="#home" className="hover:text-accent">Back to top</a>
      </div>
    </footer>
  );
}