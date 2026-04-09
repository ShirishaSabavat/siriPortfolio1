import Image from "next/image";
import { profile } from "@/data/portfolio";

export default function HeroSection() {
  return (
    <section id="home" className="scroll-mt-20 pt-12 sm:pt-24">
      <div className="surface relative overflow-hidden p-8 sm:p-12">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(242,169,59,0.18),transparent_55%)]" />
        <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="inline-flex rounded-full border border-brand-600/40 bg-brand-600/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-100">
              Available for frontend roles
            </p>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-6xl">{profile.name}</h1>
            <p className="mt-3 text-xl font-medium text-slate-200">{profile.title}</p>
            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">{profile.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={profile.resumePath}
                download="Shirisha-Sabavat-Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
              >
                Download Resume
              </a>
              <a
                href="#contact"
                className="rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-brand-500 hover:text-brand-300"
              >
                Contact Me
              </a>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[250px]">
            <div className="mx-auto flex h-56 w-56 items-center justify-center overflow-hidden rounded-full border-2 border-brand-600/70 bg-slate-900 p-1 shadow-[0_0_0_6px_rgba(242,169,59,0.15)] sm:h-64 sm:w-64">
              <Image
                src="/profile-v2.png"
                alt="Portrait of Shirisha Sabavat"
                width={300}
                height={300}
                priority
                quality={100}
                className="h-full w-full rounded-full object-cover object-[50%_18%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
