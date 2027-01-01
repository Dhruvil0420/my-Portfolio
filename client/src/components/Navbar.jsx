import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { Sun, Moon, Menu, X, Terminal, Download } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/skills", label: "Skills" },
    { path: "/projects", label: "Projects" },
    { path: "/achievements", label: "DSA" },
    { path: "/contact", label: "Contact" },
  ];

  const activeStyle = "text-ice-accent font-semibold";
  const inactiveStyle =
    "text-ice-text-muted hover:text-ice-accent transition-colors duration-200";

  return (
    <nav
      aria-label="Primary navigation"
      className="sticky top-0 z-50 w-full glass-nav transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <div className="p-1.5 rounded-lg bg-ice-accent text-ice-accent-fg group-hover:scale-105 transition-transform duration-200">
              <Terminal size={20} aria-hidden="true" />
            </div>
            <span className="font-display font-bold text-lg sm:text-xl tracking-tight text-ice-text">
              {personalInfo.brand}
              <span className="text-ice-accent">.dev</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-5 lg:gap-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium ${isActive ? activeStyle : inactiveStyle}`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <a
              href={personalInfo.resumeUrl}
              download={personalInfo.resumeFileName}
              className="btn-ice-primary inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold"
              aria-label="Download Resume PDF"
            >
              <Download size={14} aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              className="btn-ice-secondary p-2 rounded-xl cursor-pointer"
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            >
              {theme === "light" ? (
                <Moon size={18} aria-hidden="true" />
              ) : (
                <Sun size={18} aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              className="btn-ice-secondary p-2 rounded-xl cursor-pointer"
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            >
              {theme === "light" ? (
                <Moon size={18} aria-hidden="true" />
              ) : (
                <Sun size={18} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleMenu}
              className="btn-ice-secondary p-2 rounded-xl cursor-pointer"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-menu"
            >
              {isOpen ? (
                <X size={22} aria-hidden="true" />
              ) : (
                <Menu size={22} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden border-t border-ice-border bg-ice-surface-solid/95 backdrop-blur-md"
        >
          <div className="px-3 pt-2 pb-4 space-y-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? "bg-ice-accent-soft text-ice-accent"
                      : "text-ice-text hover:bg-ice-surface-muted hover:text-ice-accent"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <a
              href={personalInfo.resumeUrl}
              download={personalInfo.resumeFileName}
              onClick={() => setIsOpen(false)}
              className="btn-ice-primary mt-2 flex items-center justify-center gap-2 w-full px-3 py-2.5 rounded-xl text-sm font-semibold"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
