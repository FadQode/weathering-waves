// components/Topbar.tsx
export default function Topbar() {
  return (
    <div className="w-full px-6 py-4 z-20 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-md bg-white/8 flex items-center justify-center text-xl font-bold">W.</div>
        <div className="text-white/90 font-semibold text-lg">Weathering Waves</div>
        {/* small nav */}
        <nav className="ml-6 hidden md:flex gap-6 text-sm text-white/70">
          <button className="hover:underline">Погода</button>
          <button className="hover:underline">Новости</button>
          <button className="hover:underline">Галерея</button>
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-sm text-white/80 hidden sm:block">Moskva • 20:15</div>
        <div className="w-9 h-9 rounded-full bg-white/6 flex items-center justify-center">F</div>
      </div>
    </div>
  );
}
