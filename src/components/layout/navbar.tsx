"use client";

import * as React from "react";
import { FlipButton } from "./FlipButton";
import { MobileMenu } from "./MobileMenu";

const navLinks = [
  { label: "Inicio", href: "#hero" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Sobre Mí", href: "#about-section" },
];

const ctaLink = { label: "Hablemos de tu Proyecto", href: "#footer" };

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-transparent ${
        scrolled ? "py-3 lg:py-4" : "py-3 lg:py-6"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo / Nombre - Standalone on the left, floating naturally */}
        <a
          href="#hero"
          className={`font-antonio text-2xl font-bold tracking-wider text-foreground hover:opacity-85 transition-all duration-300 focus:outline-hidden focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm ${
            scrolled ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          DIEGO<span className="text-primary">.</span>DEV
        </a>

        {/* Navegación Desktop: Unified Capsule on the far right */}
        <nav className="hidden md:block">
          <div className="flex items-center gap-1.5 p-1.5 rounded-full border border-border/40 bg-[#F4F3EF]/45 backdrop-blur-md shadow-xs">
            {navLinks.map((item) => (
              <FlipButton
                key={item.href}
                href={item.href}
                data-front={item.label}
                data-back={item.label}
              />
            ))}
            <FlipButton
              href={ctaLink.href}
              data-front={ctaLink.label}
              data-back={ctaLink.label}
            />
          </div>
        </nav>

        {/* Menú Mobile Trigger */}
        <MobileMenu />
      </div>
    </header>
  );
}

