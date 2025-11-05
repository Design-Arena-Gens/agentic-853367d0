import Link from "next/link";
import { papers } from "@/data/papers";

export default function Home() {
  const chronological = [...papers].sort((a, b) => a.year - b.year);
  const earliestYear = chronological[0]?.year ?? "-";
  const latestYear = chronological[chronological.length - 1]?.year ?? "-";
  const years = chronological.map((paper) => paper.year);
  const medianYear =
    years.length === 0
      ? "-"
      : years.length % 2 === 1
        ? years[Math.floor(years.length / 2)]
        : Math.round(
            (years[years.length / 2 - 1] + years[years.length / 2]) / 2,
          );
  const themes = [
    {
      title: "Transformers Everywhere",
      description:
        "Transformer-style attention unlocked parallelism and transfer, defining the trajectory of modern foundation models for both language and vision.",
    },
    {
      title: "Optimization Breakthroughs",
      description:
        "Residual pathways and adversarial training reshaped how deep networks are trained, addressing vanishing gradients and opening expressive generative modeling.",
    },
    {
      title: "Systems + Learning",
      description:
        "AlphaGo proved that combining search, reinforcement learning, and compute can conquer complex reasoning problems, inspiring hybrid approaches for decision-making.",
    },
  ];

  return (
    <main className="relative min-h-screen bg-slate-950 text-slate-100">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_#1e293b,_#020617)]" />
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-24 pt-20 sm:px-10 md:px-16">
        <section className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-4 py-1 text-sm text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Research Briefing · 2024
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            5 Machine Learning Papers That Rewired the Field
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-300 sm:text-xl">
            A curated briefing on the landmark papers that define modern machine
            learning. Each entry captures the breakthrough idea, why it still
            matters, and how the community has expanded on it.
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "Earliest Publication", value: earliestYear },
              { label: "Latest Publication", value: latestYear },
              { label: "Median Era", value: medianYear },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-800 bg-slate-900/50 px-5 py-4"
              >
                <p className="text-sm text-slate-400">{stat.label}</p>
                <p className="mt-1 text-2xl font-semibold text-white">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.5fr,1fr]">
          <div className="space-y-6">
            {papers.map((paper) => (
              <article
                key={paper.id}
                className="group rounded-3xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-emerald-500/60 hover:bg-slate-900/80"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm uppercase tracking-wide text-emerald-400">
                      {paper.venue} · {paper.year}
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">
                      {paper.title}
                    </h2>
                  </div>
                  <Link
                    href={paper.url}
                    target="_blank"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950 px-4 py-2 text-sm text-slate-200 transition hover:border-emerald-500/70 hover:text-emerald-300"
                  >
                    View paper
                    <span aria-hidden>↗</span>
                  </Link>
                </div>
                <p className="mt-4 text-sm text-slate-300">{paper.authors}</p>
                <p className="mt-4 text-base leading-relaxed text-slate-200">
                  {paper.summary}
                </p>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Key ideas
                    </p>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
                      {paper.keyIdeas.map((idea) => (
                        <li key={idea} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          <span>{idea}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Field impact
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {paper.impact}
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex flex-col gap-4 lg:flex-row">
                  <div className="flex-1 rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Influential follow-ons
                    </p>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
                      {paper.notableCitations.map((citation) => (
                        <li key={citation.link}>
                          <Link
                            href={citation.link}
                            target="_blank"
                            className="text-emerald-300 transition hover:text-emerald-200"
                          >
                            {citation.title}
                          </Link>
                          <span className="text-slate-500">
                            {" "}
                            · {citation.authors} ({citation.year})
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex-1 rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Open questions
                    </p>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
                      {paper.followUpQuestions.map((question) => (
                        <li key={question} className="flex items-start gap-2">
                          <span className="mt-1 text-emerald-400">?</span>
                          <span>{question}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <aside className="space-y-6">
            <div className="rounded-3xl border border-emerald-600/40 bg-emerald-950/30 p-6 text-emerald-100">
              <h3 className="text-lg font-semibold text-emerald-200">
                Takeaways
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed">
                {themes.map((theme) => (
                  <li key={theme.title} className="space-y-1">
                    <p className="font-semibold text-white">{theme.title}</p>
                    <p className="text-emerald-100/90">{theme.description}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6">
              <h3 className="text-lg font-semibold text-white">
                Research Timeline
              </h3>
              <ol className="mt-4 space-y-4 border-l border-slate-700 pl-4 text-sm text-slate-300">
                {chronological.map((paper) => (
                  <li key={paper.id} className="relative space-y-1">
                    <span className="absolute -left-[17px] top-1.5 h-3 w-3 rounded-full border border-slate-900 bg-emerald-400"></span>
                    <p className="font-semibold text-white">
                      {paper.year} · {paper.title}
                    </p>
                    <p className="text-xs uppercase tracking-wide text-slate-500">
                      {paper.venue}
                    </p>
                    <p>{paper.summary}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6">
              <h3 className="text-lg font-semibold text-white">Method Cheat Sheet</h3>
              <dl className="mt-4 space-y-4 text-sm text-slate-300">
                <div>
                  <dt className="text-slate-400">Sequence Modeling</dt>
                  <dd className="mt-1 text-white">
                    Transformers dominate (Attention, BERT); explore sparse and
                    linear attention for long contexts.
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-400">Vision Backbones</dt>
                  <dd className="mt-1 text-white">
                    Residual connections remain essential, even within vision
                    transformers and diffusion U-Nets.
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-400">Generative Modeling</dt>
                  <dd className="mt-1 text-white">
                    GAN intuition—learn via opposition—carries into diffusion
                    guidance and alignment training.
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-400">Decision Making</dt>
                  <dd className="mt-1 text-white">
                    AlphaGo’s synergy of search and learning foreshadows the
                    planning components in tool-use and agentic systems.
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </section>
        <footer className="rounded-3xl border border-slate-800 bg-slate-900/60 px-6 py-8 text-center text-sm text-slate-400">
          Curated for rapid onboarding. Dive deeper with the linked papers and
          follow-on work to trace how ideas compounded into today’s machine
          learning landscape.
        </footer>
      </div>
    </main>
  );
}
