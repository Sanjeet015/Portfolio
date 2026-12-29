
import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";

import { FiArrowUp } from "react-icons/fi";
import { portfolio } from "../../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">

          {/* Brand */}
          <a href="#home" className="text-center sm:text-left">
            <h3 className="font-serif text-xl">
              {portfolio.name}<span className="text-accent">.</span>
            </h3>

            <p className="text-muted text-xs mt-1">
              {portfolio.role}
            </p>
          </a>

          {/* Copyright */}
          <p className="text-muted text-xs text-center">
            © {new Date().getFullYear()} {portfolio.name}.
            All rights reserved.
          </p>

          {/* Social links and back to top */}
          <div className="flex items-center gap-5">
            {portfolio.socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="text-muted hover:text-accent transition-colors"
              >
                {social.name === "GitHub" ? (
                  <FaGithub size={19} />
                ) : social.name === "LinkedIn" ? (
                  <FaLinkedin size={19} />
                ) : (
                  <SiLeetcode size={18} />
                )}
              </a>
            ))}

            <a
              href="#home"
              aria-label="Back to top"
              title="Back to top"
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted hover:text-accent hover:border-accent transition-colors"
            >
              <FiArrowUp size={17} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
