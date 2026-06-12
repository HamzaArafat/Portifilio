"use client";
import Link from "next/link";
export default function Navbar() {
  const navItems = [
    { no: 1, name: "About Me", id: "about" },
    { no: 2, name: "Skills", id: "about" },
    { no: 3, name: "Projects", id: "projects" },
    { no: 4, name: "Contact", id: "contact" },
  ];
  return (
    <header className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <nav className="navbar flex items-center justify-between w-full max-w-5xl px-6 py-3">
        <span
          style={{
            fontFamily: "'Clash Display', sans-serif",
            fontWeight: 700,
            fontSize: "16px",
            letterSpacing: "0.06em",
            color: "white",
          }}
        >
          Hamza Arafat
        </span>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a key={item.no} href={`#${item.id}`} className="nav-link">
              {item.name.toUpperCase()}
            </a>
          ))}
        </div>

        <Link href="#contact" >
          <button className="btn-book">Book a call</button>
        </Link>
      </nav>
    </header>
  );
}
