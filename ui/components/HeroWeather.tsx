// components/HeroWeatherLarge.tsx
import React from "react";

export default function HeroWeather({ current }: { current: any }) {
  const temp = Math.round(current?.main?.temp ?? 0);
  const desc = current?.weather?.[0]?.description ?? "clear sky";
  const wind = current?.wind?.speed ?? 0;

  return (
    <div className="max-w-xl ">
      <div className="grid grid-cols-[140px_1fr] backdrop-blur-sm gap-6 items-end rounded-2xl border border-white/10 bg-black/10 p-6 shadow-lg">
        {/* large temp block */}
        <div className="flex flex-col items-start">
          <div className="text-[96px] font-extrabold leading-none text-white drop-shadow-lg mb-5">+{temp}°</div>
          <div className="mt-2 inline-block px-3 py-1 rounded-full bg-white/8 text-xs font-semibold">СЕГОДНЯ 27</div>
        </div>

        {/* icon + small metrics */}
        <div className="flex items-center justify-start gap-6">
          <div className="flex flex-col items-center">
            {/* weather icon large */}
            <img
              src={`http://openweathermap.org/img/wn/${current?.weather?.[0]?.icon ?? "01d"}@2x.png`}
              alt="icon"
              className="w-36 h-36 ml-15 mt-5"
            />
            <div className="mt-1 ml-15 text-sm text-white/90 capitalize">{desc}</div>
          </div>

          <div className="ml-6 space-y-3 text-sm text-black/80">
            <div>Wind: <span className="font-semibold">{wind} m/s</span></div>
            <div>Humidity: <span className="font-semibold">{current?.main?.humidity}%</span></div>
            <div>Pressure: <span className="font-semibold">{current?.main?.pressure} hPa</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
