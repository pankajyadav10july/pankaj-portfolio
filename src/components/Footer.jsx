const words = "LET'S WORK TOGETHER // WEB DESIGN // UI DESIGN // ".repeat(3);

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="overflow-hidden border-b border-white/10 py-4">
        <div className="marquee flex w-max whitespace-pre font-mono text-muted">
          <span>{words}</span>
          <span aria-hidden="true">{words}</span>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted md:flex-row">
        <a href="#home" className="text-xl font-bold text-text">YN.</a>
        <p>© {new Date().getFullYear()} Your Name. All rights reserved.</p>
        <a href="#home" className="hover:text-accent">Back to top</a>
      </div>
    </footer>
  );
}