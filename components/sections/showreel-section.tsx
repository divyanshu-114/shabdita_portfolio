"use client";

import React, { useState } from "react";

// YouTube ID of the showreel
const SHOWREEL_ID = "s2Du527QD6o";

export function ShowreelSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="relative w-full bg-black pb-24 md:pb-32">
      <div className="mx-auto w-full max-w-[984px] px-4 md:px-8">
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          <a
            href="#work"
            className="rounded-full bg-white px-7 py-3 font-nohemi text-xs font-semibold uppercase tracking-wide text-black transition-colors hover:bg-white/90"
            data-cursor-hover
          >
            View my work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/20 px-7 py-3 font-nohemi text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:border-white/50"
            data-cursor-hover
          >
            Start a project
          </a>
        </div>

        <div className={`relative aspect-video overflow-hidden rounded-3xl border border-white/10 transition-transform duration-500 hover:scale-[1.04] ${playing ? "scale-[1.04]" : ""} bg-[radial-gradient(circle_at_50%_45%,#1b1f2b,#070707_70%)]`}>
          {playing ? (
            <iframe
              src={`https://www.youtube.com/embed/${SHOWREEL_ID}?autoplay=1&rel=0&modestbranding=1`}
              title="Showreel"
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label="Play showreel"
              className="group absolute inset-0 flex w-full h-full items-end justify-center pb-[1.5%] md:pb-[3%]"
              data-cursor-hover
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://i.ytimg.com/vi/${SHOWREEL_ID}/maxresdefault.jpg`}
                alt=""
                className="absolute inset-0 w-full h-full object-cover grayscale transition duration-700 group-hover:grayscale-0"
              />
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-white pl-0.5 text-sm text-black transition-transform duration-300 group-hover:scale-110 md:h-[60px] md:w-[60px] md:text-xl">
                ▶
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
