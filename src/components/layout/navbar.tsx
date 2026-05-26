"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Projects",
    href: "/projects",
  },
  {
    label: "Skills",
    href: "/skills",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b-4 border-black bg-[#111111]/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link
          href="/"
          className="
            text-xl
            font-black
            uppercase
            tracking-widest
            text-[#00ff99]
          "
        >
          CHRIS.EXE
        </Link>

        <ul className="flex items-center gap-3">
          {navItems.map((item) => {
            const active = pathname === item.href;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`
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
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
