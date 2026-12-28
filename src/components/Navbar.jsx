const links = ["About", "Skills", "Experience", "Projects", "Contact"];

export default function Navbar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 flex items-center justify-between bg-bg/80 px-6 py-4 backdrop-blur">
      <a href="#home" className="text-xl font-bold">YN.</a>
      <ul className="hidden gap-8 text-muted md:flex">
        {links.map((link) => (
          <li key={link}>
            <a href={`#${link.toLowerCase()}`} className="hover:text-accent">{link}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}