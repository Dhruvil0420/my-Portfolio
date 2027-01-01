import React from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowUp, MapPin } from "lucide-react";
import { Github, Linkedin, LeetCode } from "./Icons";
import { personalInfo } from "../data/portfolioData";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full relative bg-transparent ice-page-grid">
      {/* Thin decorative snowdrift divider above footer */}
      <svg
        viewBox="0 0 1440 44"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block w-full h-7 sm:h-10 text-ice-surface-muted"
      >
        <path
          d="M0 24C160 40 310 6 510 18C720 31 900 4 1110 20C1250 31 1360 18 1440 12V44H0V24Z"
          fill="currentColor"
        />
        <path
          d="M0 24C160 40 310 6 510 18C720 31 900 4 1110 20C1250 31 1360 18 1440 12"
          stroke="var(--ice-border)"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>

      <footer className="w-full bg-ice-surface-muted/95 backdrop-blur-md text-ice-text-muted py-12 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Brand & Location */}
            <div className="text-center md:text-left space-y-1.5">
              <span className="font-display font-bold text-lg text-ice-text">
                {personalInfo.brand}
                <span className="text-ice-accent">.dev</span>
              </span>
              <p className="text-sm text-ice-text-muted max-w-xs">
                {personalInfo.title} building full-stack web applications.
              </p>
              <p className="inline-flex items-center gap-1.5 text-xs text-ice-text-muted">
                <MapPin size={13} className="text-ice-accent" aria-hidden="true" />
                <span>{personalInfo.location}</span>
              </p>
            </div>

            {/* Quick Nav Links */}
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium"
            >
              <Link to="/" className="hover:text-ice-accent transition-colors">
                Home
              </Link>
              <Link to="/about" className="hover:text-ice-accent transition-colors">
                About
              </Link>
              <Link to="/skills" className="hover:text-ice-accent transition-colors">
                Skills
              </Link>
              <Link to="/projects" className="hover:text-ice-accent transition-colors">
                Projects
              </Link>
              <Link to="/achievements" className="hover:text-ice-accent transition-colors">
                DSA
              </Link>
              <Link to="/contact" className="hover:text-ice-accent transition-colors">
                Contact
              </Link>
            </nav>

            {/* Social Icons & Back to Top */}
            <div className="flex items-center gap-2.5">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ice-secondary p-2 rounded-lg"
                aria-label="GitHub profile"
              >
                <Github size={18} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ice-secondary p-2 rounded-lg"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ice-secondary p-2 rounded-lg"
                aria-label="LeetCode profile"
              >
                <LeetCode size={18} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="btn-ice-secondary p-2 rounded-lg"
                aria-label="Send email"
              >
                <Mail size={18} aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={scrollToTop}
                className="btn-ice-primary p-2 rounded-lg cursor-pointer"
                aria-label="Scroll to top"
              >
                <ArrowUp size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-ice-border text-center text-xs text-ice-text-muted">
            <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
