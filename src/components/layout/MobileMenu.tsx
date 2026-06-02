"use client";

import * as React from "react";
import { Menu, X } from "lucide-react";
import styles from "./MobileMenu.module.css";

interface NavLink {
  label: string;
  href: string;
  x: number;
  y: number;
}

const navLinks: NavLink[] = [
  { label: "Inicio", href: "#hero", x: 75, y: 18 },
  { label: "Sobre Mí", href: "#about-section", x: 82, y: 32 },
  { label: "Proyectos", href: "#proyectos", x: 52, y: 28 },
  { label: "Contacto", href: "#footer", x: 55, y: 44 },
];

export function MobileMenu() {
  const [isOpen, setIsOpen] = React.useState(false);

  // Close menu when a link is clicked
  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <div className="md:hidden">
      {/* Backdrop */}
      <div
        className={`${styles.backdrop} ${isOpen ? styles.backdropOpen : ""}`}
        onClick={() => setIsOpen(false)}
      />

      {/* Outer Wrapper */}
      <div className={`${styles.wrapper} ${isOpen ? styles.wrapperOpen : ""}`}>
        {/* Toggle Button */}
        <button
          className={styles.toggleBtn}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
        >
          <Menu className={`${styles.icon} ${isOpen ? styles.iconClose : styles.iconOpen}`} />
          <X className={`${styles.icon} ${isOpen ? styles.iconOpen : styles.iconClose}`} />
        </button>

        {/* Gooey Floating Items */}
        <ul className={styles.content}>
          {navLinks.map((link, index) => {
            const itemClass = styles[`item${index + 1}` as keyof typeof styles] || "";
            return (
              <li
                key={link.href}
                className={`${styles.item} ${itemClass}`}
                style={{ "--x": link.x, "--y": link.y } as React.CSSProperties}
              >
                <a href={link.href} className={styles.link} onClick={handleLinkClick}>
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* SVG Gooey Filter */}
      <svg style={{ position: "absolute", width: 0, height: 0, pointerEvents: "none" }}>
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="15" result="BLUR" />
            <feColorMatrix
              in="BLUR"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="GOO"
            />
            <feBlend in="SourceGraphic" in2="GOO" />
          </filter>
        </defs>
      </svg>
    </div>
  );
}

