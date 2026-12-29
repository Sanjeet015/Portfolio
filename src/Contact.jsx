
import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { FiArrowUpRight } from "react-icons/fi";
import { portfolio } from "./data/portfolio";

const socialIcons = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  LeetCode: SiLeetcode,
};

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status) setStatus("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio inquiry from ${form.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );

    window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`;
    setStatus("Opening your email client with the message pre-filled.");
  }

  return (
    <section
      id="contact"
      className="border-t border-border py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">
          {/* Main content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase mb-5">
              Get In Touch
            </p>

            <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-tight">
              Let's build
              <span className="block italic text-accent">
                something great.
              </span>
            </h2>

            <p className="text-muted text-base leading-relaxed max-w-md mt-7">
              I'm always open to discussing software development,
              interesting projects, and new opportunities.
              Send me a message and I'll get back to you.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-5 mt-8">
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
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Email form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="border border-border rounded-xl p-6 sm:p-8 bg-surface/40 space-y-5"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-md border border-border bg-background text-sm text-foreground placeholder:text-muted/60 focus:outline-none focus:border-accent transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-md border border-border bg-background text-sm text-foreground placeholder:text-muted/60 focus:outline-none focus:border-accent transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message..."
                className="w-full px-4 py-3 rounded-md border border-border bg-background text-sm text-foreground placeholder:text-muted/60 focus:outline-none focus:border-accent transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-accent text-accent-foreground rounded-md font-medium text-sm hover:opacity-85 transition-opacity"
            >
              Send Message
              <FiArrowUpRight size={17} />
            </button>

            {status && (
              <p
                role="status"
                className="font-mono text-xs text-muted text-center"
              >
                {status}
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
