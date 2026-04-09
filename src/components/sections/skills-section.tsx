import SectionHeading from "@/components/ui/section-heading";
import { skills } from "@/data/portfolio";

const categories = ["Frontend", "Styling", "Tools"] as const;

export default function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-20 py-16">
      <SectionHeading eyebrow="Skills" title="Technology toolkit" />
      <div className="grid gap-6 md:grid-cols-3">
        {categories.map((category) => (
          <div key={category} className="surface p-6">
            <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-50">{category}</h3>
            <ul className="space-y-4">
              {skills.filter((skill) => skill.category === category).map((skill) => (
                <li key={skill.name}>
                  <div className="mb-1 flex justify-between text-sm text-slate-700 dark:text-slate-200">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700">
                    <div className="h-full rounded-full bg-brand-600" style={{ width: `${skill.level}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
