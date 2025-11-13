"use client";

import React from "react";

type HourlyEntry = { time: string; temp: number; icon: string; pop?: number };
type DayForecast = { day: string; min: number; max: number; icon: string };
type CurrentWeather = {
  city: string;
  temp: number;
  feels_like: number;
  description: string;
  icon: string;
  humidity: number;
  pressure: number;
  wind_speed: number;
};

/* ---- Mock data ---- */
const MOCK_CURRENT: CurrentWeather = {
  city: "Surakarta",
  temp: 30,
  feels_like: 31,
  description: "Broken clouds",
  icon: "03d",
  humidity: 68,
  pressure: 1012,
  wind_speed: 3.6,
};

const MOCK_HOURLY: HourlyEntry[] = [
  { time: "07:00", temp: 28, icon: "01d", pop: 5 },
  { time: "08:00", temp: 29, icon: "02d", pop: 10 },
  { time: "09:00", temp: 30, icon: "03d", pop: 15 },
  { time: "10:00", temp: 31, icon: "04d", pop: 20 },
  { time: "11:00", temp: 32, icon: "01d", pop: 10 },
];

const MOCK_FORECAST: DayForecast[] = [
  { day: "Thu", min: 25, max: 31, icon: "01d" },
  { day: "Fri", min: 24, max: 30, icon: "02d" },
  { day: "Sat", min: 26, max: 32, icon: "09d" },
  { day: "Sun", min: 23, max: 29, icon: "10d" },
  { day: "Mon", min: 22, max: 28, icon: "04d" },
];

function Topbar({ city = "—", lastUpdated = "—", onRefresh = () => {} }: any) {
  return (
    <header className="w-full flex items-center justify-between px-6 py-4">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-lg bg-primary/80 flex items-center justify-center font-bold">W.</div>
        <div>
          <div className="text-sm font-medium">{city}</div>
          <div className="text-xs opacity-70">Last update: {lastUpdated}</div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onRefresh}
          className="px-3 py-2 bg-white/5 hover:bg-white/7 rounded-md text-sm"
          aria-label="Refresh"
        >
          Refresh
        </button>
        <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center text-sm">F</div>
      </div>
    </header>
  );
}

function SidebarHourly({ hourly = MOCK_HOURLY }: { hourly: HourlyEntry[] }) {
  return (
    <aside className="space-y-4">
      <div className="p-4 rounded-2xl bg-black/30 backdrop-blur-md">
        <h3 className="text-sm opacity-80">Hourly</h3>
        <div className="mt-3 space-y-2">
          {hourly.map((h, i) => (
            <div key={i} className="flex items-center justify-between text-sm p-2 rounded hover:bg-white/2 cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-8">{h.time}</div>
                <div className="opacity-80">{h.temp}°</div>
              </div>
              <div className="text-xs opacity-60">{h.pop}%</div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-black/30 backdrop-blur-md">
        <h3 className="text-sm opacity-80">Saved locations</h3>
        <ul className="mt-3 space-y-2 text-sm">
          <li className="py-1">Surakarta</li>
          <li className="py-1">Yogyakarta</li>
          <li className="py-1">Semarang</li>
        </ul>
      </div>
    </aside>
  );
}

function CurrentWeatherCard({ current = MOCK_CURRENT }: { current: CurrentWeather }) {
  return (
    <section className="p-6 rounded-2xl bg-black/40 backdrop-blur-md shadow-lg">
      <div className="flex items-center gap-6">
        <div>
          <div className="text-6xl font-bold">{current.temp}°</div>
          <div className="text-sm opacity-80 capitalize">{current.description}</div>
          <div className="mt-2 text-xs opacity-70">Feels like {current.feels_like}°</div>
        </div>

        <div className="ml-auto grid grid-cols-2 gap-3">
          <MetricCard title="Humidity" value={`${current.humidity}%`} />
          <MetricCard title="Wind" value={`${current.wind_speed} m/s`} />
          <MetricCard title="Pressure" value={`${current.pressure} hPa`} />
          <MetricCard title="AQI" value={"—"} />
        </div>
      </div>
    </section>
  );
}

function MetricCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="w-40 p-3 rounded-xl bg-black/30 text-sm">
      <div className="text-xs opacity-70">{title}</div>
      <div className="mt-2 font-semibold">{value}</div>
    </div>
  );
}

function TempChart({ series }: { series: { time: string; temp: number }[] }) {
  // stub chart: replace with Recharts / Chart.js later
  return (
    <div className="p-4 rounded-2xl bg-black/30">
      <h4 className="text-sm opacity-80 mb-2">Temperature (24h)</h4>
      <div className="h-36 flex items-end gap-1">
        {series.map((s, i) => (
          <div key={i} style={{ height: `${Math.max(6, s.temp)}%` }} className="bg-primary rounded w-3" />
        ))}
      </div>
      <div className="mt-2 text-xs opacity-60 flex justify-between">
        {series.map((s, i) => (
          <div key={i} className="w-8 text-center">{s.time.replace(":00", "")}</div>
        ))}
      </div>
    </div>
  );
}

function ForecastBar({ forecast = MOCK_FORECAST }: { forecast: DayForecast[] }) {
  return (
    <div className="p-3 rounded-t-3xl bg-black/25 backdrop-blur-sm flex justify-between">
      {forecast.map((f, i) => (
        <div key={i} className="flex-1 text-center text-sm">
          <div className="opacity-80">{f.day}</div>
          <div className="mt-2 font-semibold">{f.max}°</div>
          <div className="text-xs opacity-70">{f.min}°</div>
        </div>
      ))}
    </div>
  );
}

export default function DashboardPage() {
  // In real app: fetch server-side or client-side API
  const current = MOCK_CURRENT;
  const hourly = MOCK_HOURLY;
  const forecast = MOCK_FORECAST;
  const tempSeries = hourly.map((h) => ({ time: h.time, temp: h.temp }));

  return (
    <div id="dashboard-container" className="min-h-screen bg-linear-to-b from-gray-900/60 to-gray-900/80">
      <Topbar city={current.city} lastUpdated={new Date().toLocaleTimeString()} onRefresh={() => window.location.reload()} />

      <div className="max-w-6xl mx-auto px-6 py-6 grid grid-cols-[280px_1fr_320px] gap-6">
        {/* Left: hourly + locations */}
        <SidebarHourly hourly={hourly} />

        {/* Center: main content */}
        <main className="space-y-6">
          <CurrentWeatherCard current={current} />

          <div className="grid grid-cols-2 gap-6">
            <TempChart series={tempSeries} />
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-black/30">
                <h4 className="text-sm opacity-80">Precipitation Probability</h4>
                <div className="mt-2 text-2xl font-semibold">15%</div>
              </div>

              <div className="p-4 rounded-2xl bg-black/30">
                <h4 className="text-sm opacity-80">Sunrise / Sunset</h4>
                <div className="mt-2 text-sm">06:00 / 17:50</div>
              </div>
            </div>
          </div>

          <div>
            <ForecastBar forecast={forecast} />
          </div>
        </main>

        {/* Right: small map + alerts */}
        <aside className="space-y-4">
          <div className="p-4 rounded-2xl bg-black/30 h-40 flex flex-col">
            <h4 className="text-sm opacity-80">Location</h4>
            <div className="mt-auto text-sm font-semibold">{current.city}</div>
            <div className="text-xs opacity-60">Detected via browser</div>
          </div>

          <div className="p-4 rounded-2xl bg-black/30 h-40">
            <h4 className="text-sm opacity-80">Air Quality Index</h4>
            <div className="mt-4 text-2xl font-semibold">—</div>
            <div className="text-xs opacity-60">No data</div>
          </div>

          <div className="p-4 rounded-2xl bg-black/30">
            <h4 className="text-sm opacity-80">Alerts</h4>
            <div className="mt-3 text-xs opacity-70">No active alerts</div>
          </div>
        </aside>
      </div>

      {/* Footer / data sources */}
      <footer className="max-w-6xl mx-auto px-6 py-6 text-xs opacity-60">
        Data sources: Mock (replace with OpenWeatherMap). Built with Tailwind.
      </footer>
    </div>
  );
}