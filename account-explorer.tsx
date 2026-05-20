"use client";

import { useState } from "react";
import clsx from "clsx";
import { ChevronDown, ChevronRight } from "lucide-react";
import { accounts } from "@/lib/content";

function MailCard({ subject, body }: { subject: string; body: string }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="rounded-[1.4rem] border border-white/10 bg-slate-950/50 p-4">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-center justify-between gap-4 text-left"
      >
        <div>
          <span className="eyebrow">Outbound</span>
          <p className="mt-3 font-display text-lg font-semibold text-white">{subject}</p>
        </div>
        <ChevronDown
          className={clsx("h-5 w-5 text-slate-400 transition", open && "rotate-180")}
        />
      </button>
      {open ? (
        <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-[1.15rem] border border-white/8 bg-black/20 p-4 text-sm leading-7 text-slate-300">
          {body}
        </pre>
      ) : null}
    </article>
  );
}

export function AccountExplorer() {
  const [activeId, setActiveId] = useState(accounts[0]?.id ?? "");
  const activeAccount = accounts.find((account) => account.id === activeId) ?? accounts[0];

  if (!activeAccount) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-3 md:grid-cols-3">
        {accounts.map((account) => (
          <button
            key={account.id}
            type="button"
            onClick={() => setActiveId(account.id)}
            className={clsx(
              "card-hover rounded-[1.45rem] border p-5 text-left backdrop-blur-lg",
              activeId === account.id
                ? "border-white/18 bg-white/8 shadow-[0_22px_55px_rgba(0,0,0,0.25)]"
                : "border-white/10 bg-white/5",
            )}
          >
            <div className="mb-5 flex items-center justify-between">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-2xl border text-sm font-semibold text-white"
                style={{
                  borderColor: `${account.accent}55`,
                  background: `linear-gradient(180deg, ${account.accent}30, rgba(255,255,255,0.04))`,
                }}
              >
                {account.logo}
              </div>
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: account.accent }}
              />
            </div>
            <p className="font-display text-2xl font-semibold text-white">{account.name}</p>
            <p className="mt-3 text-sm leading-7 text-slate-400">{account.whyItMatters}</p>
          </button>
        ))}
      </div>

      <article className="overflow-hidden rounded-[1.9rem] border border-white/10 bg-white/5 shadow-[0_30px_70px_rgba(0,0,0,0.24)] backdrop-blur-xl">
        <div className={clsx("h-1 w-full bg-gradient-to-r", activeAccount.accentClass)} />
        <div className="space-y-8 p-6 sm:p-7">
          <div className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-4">
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-[1.35rem] border text-lg font-semibold text-white"
                  style={{
                    borderColor: `${activeAccount.accent}55`,
                    background: `linear-gradient(180deg, ${activeAccount.accent}28, rgba(255,255,255,0.04))`,
                  }}
                >
                  {activeAccount.logo}
                </div>
                <div>
                  <span className="eyebrow">Strategic Account</span>
                  <h3 className="mt-3 font-display text-3xl font-semibold text-white">
                    {activeAccount.name}
                  </h3>
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/45 p-5">
                <p className="text-sm uppercase tracking-[0.16em] text-slate-500">
                  Why this account matters
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-300">{activeAccount.whyItMatters}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <span className="eyebrow">Strongest Insight</span>
                <p className="mt-4 text-sm leading-7 text-slate-200">
                  {activeAccount.strongestInsight}
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-cyan-300/15 bg-cyan-300/6 p-5">
                <span className="eyebrow">Commercial Hypothesis</span>
                <p className="mt-4 text-sm leading-7 text-slate-200">
                  {activeAccount.commercialHypothesis}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 xl:grid-cols-4">
            <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/45 p-5 xl:col-span-1">
              <span className="eyebrow">Trigger</span>
              <div className="mt-4 space-y-3">
                {activeAccount.triggers.map((item) => (
                  <div key={item} className="flex items-start gap-2 text-sm leading-6 text-slate-300">
                    <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/45 p-5 xl:col-span-1">
              <span className="eyebrow">Use Case</span>
              <div className="mt-4 space-y-4">
                {activeAccount.useCases.map((useCase) => (
                  <div key={useCase.title} className="rounded-[1rem] border border-white/8 bg-white/4 p-4">
                    <p className="font-display text-base font-semibold text-white">{useCase.title}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      <span className="text-slate-200">Problem:</span> {useCase.businessProblem}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      <span className="text-slate-200">Angle:</span> {useCase.elevenLabsAngle}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/45 p-5 xl:col-span-1">
              <span className="eyebrow">Persona</span>
              <div className="mt-4 flex flex-wrap gap-2">
                {activeAccount.personas.map((persona) => (
                  <span
                    key={persona}
                    className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs font-medium tracking-wide text-slate-300"
                  >
                    {persona}
                  </span>
                ))}
              </div>

              <span className="eyebrow mt-6">Customer Story Angle</span>
              <div className="mt-4 space-y-3">
                {activeAccount.storyAngles.map((angle) => (
                  <p key={angle} className="text-sm leading-6 text-slate-300">
                    {angle}
                  </p>
                ))}
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/45 p-5 xl:col-span-1">
              <span className="eyebrow">Outbound</span>
              <div className="mt-4 space-y-3">
                {activeAccount.emails.map((email) => (
                  <p key={email.subject} className="text-sm leading-6 text-slate-300">
                    {email.subject}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="eyebrow">Mock Outbound Emails</span>
                <p className="mt-3 text-sm text-slate-400">
                  Expand each email to inspect the message logic and account-specific framing.
                </p>
              </div>
            </div>
            <div className="grid gap-4 xl:grid-cols-2">
              {activeAccount.emails.map((email) => (
                <MailCard key={email.subject} subject={email.subject} body={email.body} />
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
