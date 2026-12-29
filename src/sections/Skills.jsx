
import { motion } from "framer-motion";

import {
  FaCode,
  FaBrain,
  FaServer,
  FaLaptopCode,
  FaLayerGroup,
  FaScrewdriverWrench,
} from "react-icons/fa6";

import { skillGroups } from "../data/skills";

const iconsByTitle = {
  Languages: FaCode,
  "AI & LLM": FaBrain,
  "Backend & Databases": FaServer,
  Frontend: FaLaptopCode,
  "CS Fundamentals": FaLayerGroup,
  Tools: FaScrewdriverWrench,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-border py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <div className="mb-14">
          <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase mb-4">
            My Toolkit
          </p>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl">
            Skills &{" "}
            <span className="italic text-accent">
              Technologies.
            </span>
          </h2>

          <p className="text-muted text-sm sm:text-base leading-relaxed max-w-xl mt-6">
            Languages, frameworks, AI tooling, and computer science
            fundamentals I use to build reliable software.
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, index) => {
            const Icon = iconsByTitle[group.title] ?? FaCode;

            return (
              <motion.div
                key={group.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="group flex flex-col h-full border border-border rounded-xl p-6 bg-surface/40 hover:border-accent/50 transition-colors duration-300"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="w-11 h-11 rounded-lg bg-accent/10 text-accent flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-300">
                    <Icon size={21} />
                  </div>

                  <span className="font-mono text-xs text-muted">
                    / {group.number}
                  </span>
                </div>

                <h3 className="font-serif text-2xl mb-5 group-hover:text-accent transition-colors duration-300">
                  {group.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-2 rounded-md border border-border text-xs text-muted hover:border-accent/50 hover:text-foreground transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-7">
                  <div className="pt-4 border-t border-border flex items-center justify-between font-mono text-[11px] text-muted">
                    <span>
                      {String(group.skills.length).padStart(2, "0")} listed
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-border group-hover:bg-accent transition-colors duration-300" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
