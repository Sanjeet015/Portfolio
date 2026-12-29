
import { motion } from "framer-motion";
import { portfolio } from "../data/portfolio";

const details = [
  { label: "Problem Solving", value: "600+ LeetCode" },
  { label: "Focus", value: "Full-Stack, AI & Systems" },
  { label: "Based In", value: portfolio.location },
];

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-border py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <div className="mb-14">
          <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase mb-4">
            A Little About Me
          </p>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl">
            Beyond the <span className="italic text-accent">Code.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-14 lg:gap-20 items-start">
          {/* Left: Bio + minimal facts */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="font-serif text-2xl sm:text-3xl leading-snug">
              I enjoy solving problems and building software that works well.
            </h3>

            <div className="mt-7 space-y-5 text-muted text-sm sm:text-base leading-relaxed">
              <p>
                I'm an MCA student at MANIT Bhopal who likes
                understanding how systems work under the hood and
                turning ideas into practical applications.
              </p>

              <p>
                Most of my work spans full-stack web apps, RAG-based AI
                tools, and low-level systems in C++. I care about clean
                code, solid fundamentals, and learning by building.
              </p>
            </div>

            {/* Minimal meta row */}
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-6 mt-10 pt-8 border-t border-border">
              {details.map((item) => (
                <div key={item.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    {item.label}
                  </dt>
                  <dd className="text-sm text-foreground mt-1.5">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Right: Editorial education timeline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p className="font-mono text-xs tracking-[0.2em] text-muted uppercase mb-6">
              Education
            </p>

            <div className="relative pl-6 border-l border-border space-y-10">
              {portfolio.education.map((edu, index) => (
                <div key={edu.degree} className="relative">
                  {/* Timeline node */}
                  <span
                    className={`absolute -left-[29px] top-1 w-2.5 h-2.5 rounded-full border ${
                      index === 0
                        ? "bg-accent border-accent"
                        : "bg-background border-accent/60"
                    }`}
                  />

                  <div className="flex items-center justify-between gap-4 font-mono text-xs">
                    <span className="text-accent">{edu.period}</span>
                    <span className="text-muted">{edu.score}</span>
                  </div>

                  <h4 className="font-serif text-xl sm:text-2xl text-foreground mt-2 leading-snug">
                    {edu.degree}
                  </h4>

                  <p className="text-muted text-sm mt-1.5 leading-relaxed">
                    {edu.institution}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
