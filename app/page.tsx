"use client";

import React, { useState } from "react";
import { article } from "@/lib/data";
import { StreakCard } from "@/lib/components/StreakCard";
import { FriendLeaderboard } from "@/lib/components/FriendLeaderboard";
import { TimelineChart } from "@/lib/components/TimelineChart";

export default function Home() {
  const [showMethodology, setShowMethodology] = useState(false);
  const [selectedCitation, setSelectedCitation] = useState<string | null>(null);

  return (
    <main className="mx-auto max-w-[640px] px-7 py-12 md:py-20">
      {/* Magazine hero */}
      <header className="mb-12 border-b border-neutral-200 pb-10">
        <span className="font-mono text-xs uppercase tracking-widest text-neutral-400">
          {article.tag}
        </span>
        <h1 className="mt-2 text-5xl font-bold leading-tight tracking-tight md:text-6xl">
          {article.title}
        </h1>
        <p className="mt-3 text-lg italic text-neutral-500">
          {article.subtitle}
        </p>
        <div className="mt-8 flex items-baseline gap-3">
          <span className="text-7xl font-black leading-none tracking-tighter text-indigo-600">
            {article.heroNumber}
          </span>
          <span className="max-w-xs text-sm text-neutral-500">
            {article.heroLabel}
          </span>
        </div>
        <p className="mt-4 max-w-prose text-base leading-relaxed text-neutral-700">
          {article.lede}
        </p>
      </header>

      {/* Narrative body */}
      <div className="prose prose-base prose-neutral max-w-none space-y-5">
        {article.paragraphs.map((para, idx) => (
          <p key={idx}>
            {para.split(/(\d{2,})/).map((part, i) => {
              if (/^\d{2,}$/.test(part)) {
                return (
                  <button
                    key={i}
                    onClick={() => {
                      // scroll-to-data interaction: highlight the timeline
                      document
                        .getElementById("timeline")
                        ?.scrollIntoView({ behavior: "smooth", block: "center" });
                      document
                        .getElementById("timeline")
                        ?.classList.add("ring-2", "ring-indigo-300");
                      setTimeout(() => {
                        document
                          .getElementById("timeline")
                          ?.classList.remove("ring-2", "ring-indigo-300");
                      }, 1500);
                    }}
                    className="cursor-pointer font-semibold text-indigo-600 underline decoration-dotted underline-offset-2 hover:text-indigo-800"
                  >
                    {part}
                  </button>
                );
              }
              // handle citation markers like [1]
              if (/^\[\d+\]$/.test(part)) {
                const refNum = part.replace(/[\[\]]/g, "");
                return (
                  <sup
                    key={i}
                    className="cursor-pointer text-indigo-500 hover:text-indigo-700"
                    onClick={() => setSelectedCitation(refNum)}
                  >
                    [{refNum}]
                  </sup>
                );
              }
              return <span key={i}>{part}</span>;
            })}
          </p>
        ))}
      </div>

      {/* Read-more toggle */}
      <div className="mt-8">
        <button
          onClick={() => setShowMethodology(!showMethodology)}
          className="text-sm font-medium text-indigo-600 underline underline-offset-2 hover:text-indigo-800"
        >
          {showMethodology ? "Hide methodology" : "Show methodology"}
        </button>
        {showMethodology && (
          <div className="mt-4 rounded-md bg-neutral-50 p-5 text-sm text-neutral-600">
            <p>
              <strong>Methodology note:</strong> Streak data is calculated from
              daily check-in timestamps across Spotify, Apple Music, and YouTube
              Music via the VibeMill sync API. Friend leaderboard updates every 6
              hours. Genre clusters are based on Spotify&apos;s audio feature
              taxonomy.
            </p>
          </div>
        )}
      </div>

      {/* Data sections – prose-first */}
      <section id="timeline" className="mt-14 border-t border-neutral-200 pt-10">
        <h2 className="font-serif text-2xl font-semibold">Your listening pulse</h2>
        <p className="mt-2 text-sm text-neutral-500">
          Weekly artist counts over the last three months. Tap a number in the
          story above to scroll here.
        </p>
        <div className="mt-6">
          <TimelineChart data={article.timelineData} />
        </div>
      </section>

      <section className="mt-12 border-t border-neutral-200 pt-10">
        <h2 className="font-serif text-2xl font-semibold">
          Current streak &amp; top genres
        </h2>
        <p className="mt-2 text-sm text-neutral-500">
          Your longest active streak defines your listening consistency.
        </p>
        <div className="mt-6">
          <StreakCard streak={article.streak} />
        </div>
      </section>

      <section className="mt-12 border-t border-neutral-200 pt-10">
        <h2 className="font-serif text-2xl font-semibold">
          Friend leaderboard
        </h2>
        <p className="mt-2 text-sm text-neutral-500">
          Weekly artist count ranking among your circle.
        </p>
        <div className="mt-6">
          <FriendLeaderboard friends={article.leaderboard} />
        </div>
      </section>

      {/* Citation modal */}
      {selectedCitation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
          onClick={() => setSelectedCitation(null)}
        >
          <div
            className="max-w-sm rounded-lg bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-semibold text-neutral-800">
              Source [{selectedCitation}]
            </h3>
            <p className="mt-2 text-sm text-neutral-600">
              {article.citations[parseInt(selectedCitation) - 1] ??
                "Reference not available."}
            </p>
            <button
              onClick={() => setSelectedCitation(null)}
              className="mt-4 text-xs text-indigo-600 underline underline-offset-2"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
// not sure why
