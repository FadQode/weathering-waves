// app/page.tsx
"use client";

import React from "react";
import Background from "@/ui/components/Background";
import Topbar from "@/ui/components/Topbar";
import HeroWeather from "@/ui/components/HeroWeather";
import ForecastStrip from "@/ui/components/ForecastStrip";
import { mockCurrent, mockForecast } from "@/app/data/MockWeather";

export default function Home() {
  const current = mockCurrent;
  const forecast = mockForecast;

  return (
    <div className="relative min-h-screen">
      <Background weather={current} />

      <div className="relative z-20">
        <Topbar />

        {/* main grid: left hero (2/3) + right small info (1/3) */}
        <main className="max-w-[1400px] mx-auto px-6 pt-16 pb-32 grid grid-cols-1 md:grid-cols-[1.6fr_0.8fr] gap-8 items-start">
          {/* LEFT: hero large */}
          <section className="flex items-start">
            <div className="w-full">
              <HeroWeather current={current} />
            </div>
          </section>

          {/* RIGHT: location pin + CTA (floating style like reference) */}
          <aside className="space-y-6">
            <div className="p-4 rounded-2xl bg-black/10 border-white/10 backdrop-blur-sm text-white/90">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-black/10  flex items-center justify-center">📍</div>
                <div>
                  <div className="text-xs opacity-80">МОСКВА</div>
                  <div className="text-sm font-semibold">20:15</div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-green-500/80 text-white text-center">
              <button className="px-4 py-2 font-semibold">СМОТРЕТЬ КАРТУ</button>
            </div>
          </aside>
        </main>
      </div>

      {/* forecast strip fixed bottom */}
      <footer className="fixed left-0 right-0 bottom-0 z-30">
        <ForecastStrip forecast={forecast} />
      </footer>
    </div>
  );
}
