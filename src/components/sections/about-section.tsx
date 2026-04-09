import SectionHeading from "@/components/ui/section-heading";
import { keyStrengths, profile } from "@/data/portfolio";

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 py-16">
      <SectionHeading eyebrow="About" title="Building frontend systems that scale" />
      <div className="surface grid gap-6 p-8 md:grid-cols-3">
        <p className="md:col-span-2 text-base leading-8 text-slate-600 dark:text-slate-300">{profile.summary}</p>
        <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
          <p className="text-sm text-slate-500 dark:text-slate-400">Experience</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{profile.yearsOfExperience}</p>
        </div>
        <ul className="md:col-span-3 grid gap-3 sm:grid-cols-2">
          {keyStrengths.map((strength) => (
            <li key={strength} className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-200">
              {strength}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
