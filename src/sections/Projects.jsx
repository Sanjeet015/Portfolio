
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-border py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Section heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase mb-4">
              Selected Work
            </p>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl">
              Featured <span className="italic text-accent">Projects.</span>
            </h2>
          </div>

          <p className="text-muted text-sm leading-relaxed max-w-md">
            Full-stack web applications, a RAG-based AI assistant, and
            systems software built to solve real problems.
          </p>
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group border border-border rounded-xl p-6 sm:p-8 bg-surface/40 hover:border-accent/50 transition-colors duration-300 flex flex-col ${
                index === 0 ? "md:col-span-2" : ""
              }`}
            >
              {/* Number and category */}
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-sm text-accent">
                  / {project.number}
                </span>

                <span className="font-mono text-[10px] sm:text-xs text-muted uppercase tracking-wider text-right">
                  {project.category}
                </span>
              </div>

              {/* Project name */}
              <h3 className="font-serif text-3xl sm:text-4xl mt-8 group-hover:text-accent transition-colors">
                {project.name}
              </h3>

              {/* Description */}
              <p className={`text-muted text-sm leading-relaxed mt-4 ${index === 0 ? "max-w-3xl" : ""}`}>
                {project.description}
              </p>

              {/* Features */}
              <ul className={`mt-6 ${index === 0 ? "grid grid-cols-1 md:grid-cols-3 gap-4" : "space-y-2"}`}>
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm text-foreground/80"
                  >
                    <span className="text-accent mt-0.5 shrink-0">↗</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mt-8 pt-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="px-3 py-1.5 rounded-full border border-border text-xs text-muted"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {/* Links */}
              {(project.liveUrl || project.githubUrl) && (
                <div className="flex items-center gap-5 mt-8 pt-6 border-t border-border">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-foreground hover:text-accent transition-colors"
                    >
                      Live Demo
                      <ExternalLink size={15} />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-foreground hover:text-accent transition-colors"
                    >
                      Source Code
                      <FaGithub size={16} />
                    </a>
                  )}
                </div>
              )}
            </motion.article>
          ))}
        </div>

        {/* More projects link */}
        <div className="mt-10 flex justify-center">
          <a
            href="https://github.com/Sanjeet015"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
          >
            Explore more on GitHub
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
