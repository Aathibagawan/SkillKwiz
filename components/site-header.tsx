
"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Blog", href: "/blog" },
  ];

  return (
    <header className="fixed top-0 left-0 z-50 w-full">

      <nav className="flex flex-col w-full md:w-[94%] lg:w-[88%] xl:w-[82%] mx-auto bg-[#335f92] text-white rounded-b-3xl shadow-md">

        <div className="flex items-center justify-between px-4 sm:px-6 py-3">

          {/* OFFICIAL SKILLKWIZ LOGO */}
          <Link
            href="/"
            className="flex items-center flex-shrink-0 bg-white rounded-xl px-3 py-2 shadow-sm transition-transform hover:scale-[1.02]"
          >
            <Image
              src="/images/SKZ logo3.png"
              alt="SkillKwiz - How much do you know?"
              width={910}
              height={260}
              priority
              className="w-[175px] h-auto sm:w-[210px] md:w-[235px] lg:w-[255px] object-contain"
            />
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            className="md:hidden text-white focus:outline-none z-20"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden md:flex items-center justify-end gap-3 lg:gap-5">

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative group py-4 px-2 lg:px-3 text-sm lg:text-base transition-all whitespace-nowrap ${
                  pathname === link.href
                    ? "text-yellow-400 font-semibold"
                    : "text-white hover:text-yellow-300"
                }`}
              >
                <span>{link.name}</span>

                <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}

          </div>
        </div>

        {/* MOBILE NAVIGATION */}
        {isMenuOpen && (
          <div className="md:hidden flex flex-col items-center py-4 bg-[#335f92] rounded-b-3xl shadow-lg">

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative group py-3 text-lg w-full text-center ${
                  pathname === link.href
                    ? "text-yellow-400 font-semibold"
                    : "text-white"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                <span>{link.name}</span>

                <span className="absolute left-1/4 right-1/4 bottom-0 w-1/2 h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}

          </div>
        )}

      </nav>
    </header>
  );
}
