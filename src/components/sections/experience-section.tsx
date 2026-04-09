import SectionHeading from "@/components/ui/section-heading";
import { experiences } from "@/data/portfolio";

export default function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-20 py-16">
      <SectionHeading eyebrow="Experience" title="Professional journey" />
      <div className="space-y-6 border-l-2 border-brand-200 pl-6 dark:border-brand-600/30">
        {experiences.map((experience) => (
          <article key={experience.company} className="surface p-6">
            <p className="text-sm text-slate-500 dark:text-slate-400">{experience.duration}</p>
            <h3 className="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-50">
              {experience.role} - {experience.company}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">{experience.location}</p>
            <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
              {experience.achievements.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
