import SectionHeading from "@/components/ui/section-heading";

const posts = [
  {
    title: "Designing scalable frontend architecture in Next.js",
    excerpt: "A practical approach to organize large React codebases with clear boundaries.",
    date: "April 2026"
  },
  {
    title: "From UI bugs to reliable interfaces",
    excerpt: "Tactics to reduce regression risk while shipping features quickly.",
    date: "March 2026"
  }
];

export default function BlogSection() {
  return (
    <section id="blog" className="scroll-mt-20 py-16">
      <SectionHeading eyebrow="Blog" title="Insights and frontend notes" />
      <div className="grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <article key={post.title} className="surface p-6 transition hover:-translate-y-0.5">
            <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{post.date}</p>
            <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-50">{post.title}</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">{post.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
