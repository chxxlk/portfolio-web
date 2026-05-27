"use client";

import { useState, useEffect, useCallback } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

function scrollToSection(id: string) {
  const el = document.querySelector(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const ids = navItems.map((i) => i.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleClick = useCallback(
    (href: string) => {
      setOpen(false);
      scrollToSection(href);
    },
    [],
  );

  return (
    <header
      className="
        sticky
        top-0
        z-50
        border-b-4
        border-black
        bg-[#111111]/95
        backdrop-blur
      "
    >
      <nav className="mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between py-4">
          <button
            onClick={() => scrollToSection("#home")}
            className="
              text-xl
              font-black
              uppercase
              tracking-[0.2em]
              text-[#00ff99]
              cursor-pointer
            "
          >
            CHRIS.EXE
          </button>

          <button
            onClick={() => setOpen(!open)}
            className="
              block
              border-2
              border-[#00ff99]
              p-2
              text-[#00ff99]
              md:hidden
              cursor-pointer
            "
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>

          <ul className="hidden items-center gap-3 md:flex">
            {navItems.map((item) => {
              const active = activeSection === item.href.replace("#", "");

              return (
                <li key={item.href}>
                  <button
                    onClick={() => handleClick(item.href)}
                    className={`
                      cursor-pointer
                      border-2
                      px-3
                      py-2
                      text-sm
                      uppercase
                      transition-all
                      duration-150

                      ${
                        active
                          ? "border-[#00ff99] bg-[#00ff99] text-black"
                          : "border-black bg-[#1a1a1a] text-white hover:border-[#00ff99] hover:text-[#00ff99]"
                      }
                    `}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {open && (
          <ul
            className="
              flex
              flex-col
              gap-3
              border-t-4
              border-black
              py-4
              md:hidden
            "
          >
            {navItems.map((item) => {
              const active = activeSection === item.href.replace("#", "");

              return (
                <li key={item.href}>
                  <button
                    onClick={() => handleClick(item.href)}
                    className={`
                      block
                      w-full
                      cursor-pointer
                      border-2
                      px-4
                      py-3
                      text-sm
                      uppercase
                      text-left

                      ${
                        active
                          ? "border-[#00ff99] bg-[#00ff99] text-black"
                          : "border-black bg-[#1a1a1a] text-white"
                      }
                    `}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </nav>
    </header>
  );
}
