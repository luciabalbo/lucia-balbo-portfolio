"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Proyectos", href: "#work" },
    { label: "Sobre mí", href: "#about" },
    { label: "Qué hago", href: "#expertise" },
    { label: "Contacto", href: "#contact" },
  ];

  return (
    <header className="relative z-50 bg-[#F5F0E7]">
      <div className="container-main flex h-24 items-center justify-between border-b border-[#292725]/15">

        <a
          href="#home"
          className="font-display text-2xl font-semibold tracking-tight"
        >
          Lucia Balbo<span className="text-[#E13922]">.</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs tracking-wide text-[#292725]/70 transition-colors hover:text-[#E13922]"
            >
              {link.label}
            </a>
          ))}

          <a
            href="#contact"
            className="flex items-center gap-2 bg-[#E13922] px-5 py-3 text-xs font-medium text-[#F5F0E7] transition-colors hover:bg-[#1F2E87]"
          >
            Hablemos
            <ArrowUpRight size={15} />
          </a>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          className="text-[#292725] md:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="absolute left-0 top-full w-full border-b border-[#292725]/15 bg-[#F5F0E7] px-[5%] py-8 md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-[#292725]/10 py-4 font-display text-2xl transition-colors hover:text-[#E13922]"
            >
              {link.label}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-6 flex w-fit items-center gap-2 bg-[#E13922] px-5 py-3 text-sm text-[#F5F0E7]"
          >
            Hablemos <ArrowUpRight size={16} />
          </a>
        </nav>
      )}
    </header>
  );
}
