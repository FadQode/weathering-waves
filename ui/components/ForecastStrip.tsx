// components/ForecastBottomStrip.tsx (replace)
import React from "react";

type ForecastItem = { dayShort?: string; day?: string; icon?: string; min?: number; max?: number };

export default function ForecastStrip({ current, forecast }: { current: any; forecast: ForecastItem[] }) {
  const slots = Array.from({ length: 5 }, (_, i) => forecast[i] ?? null);

  const gridStyle: React.CSSProperties = {
    display: "grid",
    // left big card wider, 5 equal forecast columns
    gridTemplateColumns: `minmax(420px, 2fr) repeat(5, minmax(160px, 1fr))`,
    alignItems: "stretch",   // ensure children stretch vertically
    width: "100%",
    height: 220,             // FIXED height for the strip (adjust as needed)
  };

  return (
    <div className="w-full">
      <div className="w-full overflow-x-auto no-scrollbar">
        <div style={gridStyle} className="items-stretch">
          {/* LEFT: Current Weather Big Card */}
          <div
            className="p-6 flex h-full min-h-0 bg-white/8 backdrop-blur-md text-white"
            style={{ borderRight: "1px solid rgba(255,255,255,0.03)", minWidth: 320 }}
          >
            {/* make left content fill and center vertically */}
            <div className="flex items-center gap-6 w-full">
              <div className="flex flex-col ml-30 justify-center h-full min-h-0">
                <div className="text-[72px] font-extrabold leading-none">+{Math.round(current?.main?.temp ?? 0)}°</div>
                <div className="mt-3 inline-block px-3 py-1 rounded-full bg-white/8 text-xs font-semibold">СЕГОДНЯ</div>
              </div>

              <div className="flex flex-col items-center justify-center h-full min-h-0">
                <img
                  src={`http://openweathermap.org/img/wn/${current?.weather?.[0]?.icon ?? "01d"}@2x.png`}
                  alt="icon"
                  className="w-20 h-20 object-contain -mt-1"
                />
                <div className="text-sm opacity-80 capitalize mt-2 text-center">{current?.weather?.[0]?.description ?? "--"}</div>
                <div className="text-xs opacity-60 mt-1">Wind <span className="font-semibold">{current?.wind?.speed ?? "—"} m/s</span></div>
              </div>
            </div>
          </div>

          {/* RIGHT: 5 forecast panels */}
          {slots.map((f, i) =>
            f ? (
              <div
                key={i}
                className="p-6 flex flex-col items-center justify-center text-center bg-white/6 border-l border-white/6 backdrop-blur-sm h-full min-h-0"
                style={{ borderRight: "1px solid rgba(255,255,255,0.03)" }}
              >
                <div className="text-xs text-white/70 mb-2">{f.dayShort ?? f.day ?? ""}</div>
                <img src={`http://openweathermap.org/img/wn/${f.icon ?? "01d"}.png`} alt={f.day ?? `day-${i}`} className="w-12 h-12" />
                <div className="mt-3 text-lg font-semibold text-white">{Math.round(f.max ?? 0)}°</div>
                <div className="text-xs text-white/60">{Math.round(f.min ?? 0)}°</div>
              </div>
            ) : (
              <div
                key={i}
                className="p-6 flex flex-col items-center justify-center text-center bg-white/6 border-l border-white/6 backdrop-blur-sm h-full min-h-0"
                style={{ borderRight: "1px solid rgba(255,255,255,0.03)" }}
              >
                <div className="text-xs text-white/70 mb-2">--</div>
                <div className="w-12 h-12 bg-white/10 rounded-md mb-2" />
                <div className="mt-3 text-lg font-semibold text-white">—°</div>
                <div className="text-xs text-white/60">—°</div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
