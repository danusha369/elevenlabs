"use client";

import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  ExternalLink,
  Mail,
  Sparkles,
  Star,
} from "lucide-react";
import clsx from "clsx";
import {
  accounts,
  customerStories,
  heroBadges,
  metrics,
  navItems,
  summaryCards,
  storyInsights,
  whyCards,
} from "@/lib/content";
import { VerticalExplorer } from "@/components/vertical-explorer";
import { AccountExplorer } from "@/components/account-explorer";

function SectionIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-3xl space-y-4">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <p className="text-base leading-7 text-slate-300 sm:text-lg">{description}</p>
    </div>
  );
}

export function PortfolioPage() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-6 lg:px-8">
          <Link href="#overview" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/6 text-sm font-semibold tracking-[0.22em] text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
              DS
            </div>
            <div>
              <p className="font-display text-sm font-semibold text-white">Danusha Seneviratne</p>
              <p className="text-xs text-slate-400">Building Pipeline for ElevenLabs in ANZ</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm text-slate-300 transition hover:bg-white/8 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section id="overview" className="relative">
        <div className="grid-glow absolute inset-0" />
        <div className="mx-auto max-w-7xl px-5 pb-18 pt-10 sm:px-6 sm:pt-16 lg:px-8 lg:pb-24">
          <div className="section-shell rounded-[2rem] px-6 py-8 sm:px-8 lg:px-10 lg:py-12">
            <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
              <div className="space-y-8">
                <div className="fade-up space-y-5">
                  <span className="eyebrow">
                    <Sparkles className="h-3.5 w-3.5" />
                    AI-native outbound strategy
                  </span>
                  <h1 className="font-display max-w-4xl text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl lg:text-7xl">
                    Building Pipeline for ElevenLabs in ANZ
                  </h1>
                  <p className="max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
                    An AI-native SDR portfolio project mapping high-potential Australian enterprise
                    verticals, strategic account triggers, and personalised outbound opportunities
                    for ElevenLabs.
                  </p>
                  <p className="max-w-3xl text-base leading-7 text-slate-400 sm:text-lg">
                    I built this to show how I would approach outbound prospecting, enterprise
                    research, and pipeline generation for ElevenLabs across Australia and New
                    Zealand — using annual reports, business strategy, AI workflows, and
                    account-specific use cases.
                  </p>
                </div>

                <div className="fade-up-delay flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#verticals"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                  >
                    View Industry Analysis
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#accounts"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/6 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Explore Target Accounts
                    <ChevronRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="fade-up-delay-2 flex flex-wrap gap-3">
                  {heroBadges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              <div className="fade-up-delay-2 flex flex-col gap-4">
                <div className="rounded-[1.75rem] border border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(109,214,255,0.18),transparent_35%),rgba(255,255,255,0.04)] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="eyebrow">Executive Brief</span>
                    <Star className="h-4 w-4 text-cyan-200" />
                  </div>
                  <p className="text-sm leading-6 text-slate-300">
                    Designed to communicate strategic value in under three minutes, while still
                    rewarding a deeper read on industries, triggers, personas, and outbound logic.
                  </p>
                  <div className="mt-5 grid gap-3">
                    {metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-2xl border border-white/8 bg-slate-950/55 px-4 py-3"
                      >
                        <div className="flex items-center gap-3">
                          <metric.icon className="h-4 w-4 text-cyan-200" />
                          <span className="text-xs uppercase tracking-[0.16em] text-slate-500">
                            {metric.label}
                          </span>
                        </div>
                        <p className="mt-2 font-display text-3xl font-semibold text-white">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {whyCards.map((card) => (
              <article
                key={card.title}
                className="card-hover rounded-[1.5rem] border border-white/10 bg-white/5 p-6 shadow-[0_18px_45px_rgba(0,0,0,0.22)] backdrop-blur-lg"
              >
                <div className="mb-4 inline-flex rounded-2xl border border-white/10 bg-white/6 p-3 text-cyan-200">
                  <card.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-semibold text-white">{card.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="verticals" className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-20">
        <SectionIntro
          eyebrow="Industry Analysis"
          title="Where I’d Build Pipeline in ANZ"
          description="These five verticals stand out because they combine high interaction volume, pressure on service quality, and a credible path for voice AI to create measurable business value."
        />
        <div className="mt-10">
          <VerticalExplorer />
        </div>
      </section>

      <section id="accounts" className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-20">
        <SectionIntro
          eyebrow="Account Research"
          title="Strategic Account Research"
          description="Three example accounts show how annual report triggers can be translated into commercially grounded ElevenLabs hypotheses, concrete use cases, and tailored outbound."
        />
        <div className="mt-10">
          <AccountExplorer />
        </div>
      </section>

      <section id="stories" className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-20">
        <SectionIntro
          eyebrow="Commercial Proof"
          title="Relevant ElevenLabs Customer Stories"
          description="Proof points I would use in outbound to make the account hypotheses more credible — connecting ElevenLabs’ real customer outcomes to Westpac, Wesfarmers, and CSL."
        />
        <div className="mt-10 grid gap-5 xl:grid-cols-3">
          {customerStories.map((story) => (
            <article
              key={story.company}
              className="card-hover rounded-[1.7rem] border border-white/10 bg-white/5 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-display text-2xl font-semibold text-white">{story.company}</p>
                  <h3 className="mt-2 font-display text-lg font-medium leading-7 text-slate-100">
                    {story.title}
                  </h3>
                </div>
                <span className="eyebrow">Proof Point</span>
              </div>

              <p className="mt-4 text-sm text-slate-400">{story.industry}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {story.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs font-medium tracking-wide text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {story.metrics.map((metric) => (
                  <span
                    key={metric}
                    className="rounded-2xl border border-cyan-300/15 bg-cyan-300/8 px-3 py-2 text-sm font-medium text-cyan-100"
                  >
                    {metric}
                  </span>
                ))}
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-sm leading-7 text-slate-300">{story.summary}</p>
                </div>

                <div className="rounded-[1.25rem] border border-white/10 bg-slate-950/50 p-4">
                  <p className="text-sm uppercase tracking-[0.16em] text-slate-500">
                    Why this matters
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{story.whyItMatters}</p>
                </div>

                <div className="rounded-[1.25rem] border border-cyan-300/15 bg-cyan-300/7 p-4">
                  <p className="text-sm uppercase tracking-[0.16em] text-cyan-100">
                    How I’d use this in outbound
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-200">“{story.outboundUse}”</p>
                </div>

                <div>
                  <p className="text-sm uppercase tracking-[0.16em] text-slate-500">
                    Best target account fit
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {story.targetFit.map((fit) => (
                      <span
                        key={fit}
                        className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs font-medium tracking-wide text-slate-300"
                      >
                        {fit}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href={story.link}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/7 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/12"
              >
                View story
                <ExternalLink className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <div className="max-w-3xl space-y-3">
            <span className="eyebrow">Account Linkage</span>
            <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
              How these stories strengthen my account hypotheses
            </h3>
            <p className="text-sm leading-7 text-slate-400 sm:text-base">
              These are analogies and proof points, not claims that the target accounts should copy
              the same implementations one-for-one.
            </p>
          </div>

          <div className="mt-6 grid gap-4">
            {storyInsights.map((insight) => (
              <article
                key={insight.title}
                className="card-hover rounded-[1.5rem] border border-white/10 bg-white/5 p-5 backdrop-blur-lg lg:flex lg:items-start lg:justify-between lg:gap-8"
              >
                <div className="lg:w-[28%]">
                  <span className="eyebrow">Insight</span>
                  <h4 className="mt-3 font-display text-xl font-semibold text-white">
                    {insight.title}
                  </h4>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-300 lg:mt-0 lg:w-[72%]">
                  {insight.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="summary" className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-20">
        <SectionIntro
          eyebrow="What This Demonstrates"
          title="What This Project Demonstrates"
          description="The intention is not to present a finished territory plan. It is to demonstrate structured thinking, commercial curiosity, and the ability to turn research into outbound motion."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {summaryCards.map((card, index) => (
            <article
              key={card}
              className={clsx(
                "card-hover rounded-[1.5rem] border border-white/10 bg-white/5 p-5 backdrop-blur-lg",
                index === 0 && "xl:col-span-1",
              )}
            >
              <span className="text-sm uppercase tracking-[0.16em] text-slate-500">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-8 font-display text-xl font-semibold text-white">{card}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 rounded-[1.75rem] border border-white/10 bg-white/5 p-6 text-base leading-8 text-slate-300">
          This project is not intended to be a finished territory plan. It is proof of how I
          think: research deeply, identify strategic triggers, map business-specific AI use cases,
          and turn insight into outbound motion.
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 pt-6 sm:px-6 lg:px-8 lg:pb-20">
        <div className="section-shell rounded-[2rem] px-6 py-8 sm:px-8 lg:px-10 lg:py-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-5">
              <span className="eyebrow">Final Note</span>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Built to Show the Work Before the Role Exists
              </h2>
              <p className="max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
                I’m interested in joining ElevenLabs in an SDR role when the right opportunity
                opens in Australia. In the meantime, I wanted to show the kind of research,
                creativity, and AI-native GTM thinking I would bring from day one.
              </p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/55 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.3)]">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/7">
                  <Mail className="h-5 w-5 text-cyan-200" />
                </div>
                <div>
                  <p className="font-display text-lg font-semibold text-white">Contact Danusha</p>
                  <p className="text-sm text-slate-400">Open to future ElevenLabs SDR opportunities</p>
                </div>
              </div>
              <a
                href="mailto:danusha@example.com?subject=ElevenLabs%20ANZ%20Portfolio"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
              >
                Contact Danusha
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-8 text-sm text-slate-500 sm:px-6 lg:px-8">
          <p className="font-display text-white">Danusha Seneviratne</p>
          <p>Salesforce Enterprise BDR | AI-native seller | Sydney, Australia</p>
          <p className="text-slate-600">
            Crafted as an executive-friendly single-page portfolio for ElevenLabs ANZ.
          </p>
        </div>
      </footer>
    </main>
  );
}
