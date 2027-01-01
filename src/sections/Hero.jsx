
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { ArrowUpRight, ExternalLink } from "lucide-react";

import profileImage from "../assets/profile.png";
import { portfolio } from "../data/portfolio";

const socialIcons = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  LeetCode: SiLeetcode,
};

export default function Hero() {
  const [firstLine, ...rest] = portfolio.tagline.split(". ");
  const secondLine = rest.join(". ");

  return (
    <section
      id="home"
      className="flex items-center"
    >
      <div className="max-w-7xl w-full mx-auto px-6 lg:px-10 py-14 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 lg:gap-16 items-center">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-36 h-36 sm:w-48 sm:h-48 lg:w-64 lg:h-64 xl:w-72 xl:h-72 p-1.5 rounded-full border border-accent/35">
              <div className="relative w-full h-full rounded-full overflow-hidden border border-border bg-surface">
                <img
                  src={profileImage}
                  alt={portfolio.name}
                  className="w-full h-full object-cover object-top brightness-[0.92] contrast-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-black/15 bg-gradient-to-t from-background/25 via-transparent to-transparent" />
              </div>
            </div>
          </motion.div>

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="order-2 lg:order-1 max-w-2xl"
          >
            <p className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-accent uppercase mb-6">
              <span className="w-6 h-px bg-accent/70" aria-hidden="true" />
              {portfolio.role}
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-[4.5rem] leading-[1.08] tracking-tight text-foreground">
              {secondLine ? (
                <>
                  <span className="block">{firstLine}.</span>
                  <span className="block italic text-accent mt-1">
                    {secondLine}
                  </span>
                </>
              ) : (
                portfolio.tagline
              )}
            </h1>

            <p className="mt-6 text-muted text-base sm:text-lg leading-relaxed max-w-lg">
              {portfolio.description}
            </p>

            {/* Actions & Social Links */}
            <div className="flex flex-wrap items-center gap-4 mt-9">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-md font-medium text-sm hover:opacity-85 transition-opacity"
              >
                View projects
                <ArrowUpRight size={17} />
              </a>

              <a
                href={portfolio.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-border rounded-md text-foreground text-sm hover:bg-surface hover:border-accent/40 transition-colors"
              >
                Resume
                <ExternalLink size={15} />
              </a>

              <span
                className="hidden sm:block h-6 w-px bg-border mx-1"
                aria-hidden="true"
              />

              <div className="flex items-center gap-4 w-full sm:w-auto mt-2 sm:mt-0">
                {portfolio.socialLinks.map((social) => {
                  const Icon = socialIcons[social.name] ?? FaGithub;

                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="text-muted hover:text-accent transition-colors"
                    >
                      <Icon size={19} />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
