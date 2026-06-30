import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { portfolio } from "@/config/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { slideUp, viewport } from "@/lib/animations";

export function Projects() {
  const { projects, sections } = portfolio;

  return (
    <section id="projects" className="relative px-6 py-32 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={sections.projects.eyebrow}
          title={sections.projects.title}
          description={sections.projects.description}
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((proj, idx) => (
            <motion.article
              key={proj.title}
              variants={slideUp}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              transition={{ delay: idx * 0.12 } as never}
              whileHover={{ scale: 1.015 }}
              className="group relative flex flex-col overflow-hidden rounded-3xl p-8 glass-card transition-all duration-500"
            >
              {/* Animated border glow on hover */}
              <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div
                  className="absolute inset-0 rounded-3xl"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.55 0.22 350 / 0.3), transparent 50%, oklch(0.45 0.18 340 / 0.3))",
                    mask: "linear-gradient(#000, #000) content-box, linear-gradient(#000, #000)",
                    maskComposite: "exclude",
                    WebkitMask:
                      "linear-gradient(#000, #000) content-box, linear-gradient(#000, #000)",
                    WebkitMaskComposite: "xor",
                    padding: "1px",
                  }}
                />
              </div>

              <div className="relative flex flex-1 flex-col">
                <div className="mb-6 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  <span className="font-mono">{String(idx + 1).padStart(2, "0")}</span>
                  <span className="h-px w-8 bg-border" />
                  <span>Case Study</span>
                </div>

                <h3 className="font-display text-2xl font-semibold text-foreground">
                  {proj.title}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {proj.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {proj.techStack.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-border bg-secondary px-3 py-1 text-xs text-foreground/80"
                    >
                      {s}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex items-center gap-3 border-t border-border pt-6">
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium transition-all hover:scale-105 hover:bg-secondary"
                  >
                    <FiGithub size={14} /> Code
                  </a>
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-xs font-medium text-primary-foreground transition-all hover:scale-105"
                    >
                      <FiExternalLink size={14} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
