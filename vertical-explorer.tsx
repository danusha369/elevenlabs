"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import clsx from "clsx";
import { verticals } from "@/lib/content";

const tagClass =
  "rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs font-medium tracking-wide text-slate-300";

export function VerticalExplorer() {
  const [activeId, setActiveId] = useState(verticals[0]?.id ?? "");
  const activeVertical = verticals.find((vertical) => vertical.id === activeId) ?? verticals[0];

  if (!activeVertical) {
    return null;
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.35fr_0.65fr]">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
        {verticals.map((vertical) => (
          <button
            key={vertical.id}
            type="button"
            onClick={() => setActiveId(vertical.id)}
            className={clsx(
              "card-hover rounded-[1.4rem] border p-5 text-left backdrop-blur-lg",
              activeId === vertical.id
                ? "border-cyan-300/35 bg-cyan-300/10 shadow-[0_22px_55px_rgba(12,26,44,0.35)]"
                : "border-white/10 bg-white/5",
            )}
          >
            <div className="flex items-center gap-3">
              <div
                className={clsx(
                  "rounded-2xl border p-3",
                  activeId === vertical.id
                    ? "border-cyan-300/25 bg-cyan-300/12 text-cyan-200"
                    : "border-white/10 bg-white/6 text-slate-200",
                )}
              >
                <vertical.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-white">{vertical.title}</p>
                <p className="text-sm text-slate-400">Priority vertical</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <article className="rounded-[1.8rem] border border-white/10 bg-white/5 p-6 shadow-[0_30px_70px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="eyebrow">Focus Vertical</span>
            <h3 className="mt-4 font-display text-3xl font-semibold text-white">
              {activeVertical.title}
            </h3>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/6 p-4 text-cyan-200">
            <activeVertical.icon className="h-6 w-6" />
          </div>
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[0.56fr_0.44fr]">
          <div className="space-y-6">
            <div>
              <p className="text-sm uppercase tracking-[0.16em] text-slate-500">Overview</p>
              <p className="mt-3 text-sm leading-7 text-slate-300">{activeVertical.overview}</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.16em] text-slate-500">
                Sample Value Proposition
              </p>
              <p className="mt-3 rounded-[1.4rem] border border-white/10 bg-slate-950/45 p-4 text-sm leading-7 text-slate-300">
                {activeVertical.valueProposition}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-[1.4rem] border border-white/10 bg-slate-950/45 p-4">
              <div className="mb-4 flex items-center gap-2 text-sm font-medium text-white">
                <span className="eyebrow">Pain Points</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {activeVertical.painPoints.map((item) => (
                  <span key={item} className={tagClass}>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[1.4rem] border border-white/10 bg-slate-950/45 p-4">
              <div className="mb-4 flex items-center gap-2 text-sm font-medium text-white">
                <span className="eyebrow">ElevenLabs Opportunity</span>
              </div>
              <div className="grid gap-2 text-sm text-slate-300">
                {activeVertical.opportunity.map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <ChevronRight className="h-4 w-4 text-cyan-200" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-[1.4rem] border border-white/10 bg-slate-950/45 p-4">
            <p className="text-sm uppercase tracking-[0.16em] text-slate-500">Target Personas</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {activeVertical.targetPersonas.map((persona) => (
                <span key={persona} className={tagClass}>
                  {persona}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-[1.4rem] border border-white/10 bg-slate-950/45 p-4">
            <p className="text-sm uppercase tracking-[0.16em] text-slate-500">
              Suggested Outbound Angles
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {activeVertical.outboundAngles.map((angle) => (
                <span key={angle} className={tagClass}>
                  {angle}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
