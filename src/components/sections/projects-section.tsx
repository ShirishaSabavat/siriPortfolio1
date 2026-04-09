"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/section-heading";
import { projects } from "@/data/portfolio";

export default function ProjectsSection() {
  const techOptions = useMemo(
    () => ["All", ...new Set(projects.flatMap((project) => project.techStack))],
    []
  );
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.techStack.includes(activeFilter));

  return (
    <section id="projects" className="scroll-mt-20 py-16">
      <SectionHeading eyebrow="Projects" title="Selected project work" />
      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Project filter by tech stack">
        {techOptions.map((tech) => (
          <button
            key={tech}
            type="button"
            onClick={() => setActiveFilter(tech)}
            role="tab"
            aria-selected={activeFilter === tech}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
              activeFilter === tech
                ? "border-brand-600 bg-brand-600 text-white"
                : "border-slate-700 bg-slate-900 text-slate-200 hover:border-brand-500 hover:text-brand-100"
            }`}
          >
            {tech}
          </button>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {filteredProjects.map((project) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="surface p-6"
          >
            <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-50">{project.title}</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 dark:bg-brand-600/20 dark:text-brand-100">
                  {tech}
                </span>
              ))}
            </div>
            <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
