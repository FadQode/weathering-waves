// components/ForecastBottomStrip.tsx
import React from "react";

export default function ForecastStrip({ forecast }: { forecast: any[] }) {
  return (
    <div className="w-full">
      <div className="flex overflow-x-auto no-scrollbar">
        {forecast.map((f, i) => (
          <div
            key={i}
            className="min-w-[140px] md:min-w-[160px] flex-shrink-0 p-6 flex flex-col items-center justify-center text-center
                       bg-white/6 border-l border-white/6 backdrop-blur-sm"
            style={{ borderRight: "1px solid rgba(255,255,255,0.03)" }}
          >
            <div className="text-xs text-white/70 mb-2">{f.dayShort}</div>
            <img src={`http://openweathermap.org/img/wn/${f.icon}.png`} alt={f.day} className="w-12 h-12" />
            <div className="mt-3 text-lg font-semibold text-white">{Math.round(f.max)}°</div>
            <div className="text-xs text-white/60">{Math.round(f.min)}°</div>
          </div>
        ))}
      </div>
    </div>
  );
}
