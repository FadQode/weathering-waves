// components/Background.tsx
import Image from "next/image";
import sky_bg from "@/public/Hero-Image/sky-bg.jpg";
import cloudy_bg from "@/public/Hero-Image/cloudy-bg.jpg";
import night_bg from "@/public/Hero-Image/night-bg.jpg";
import morning_bg from "@/public/Hero-Image/morning-bg.jpg";
import heavy_rain from "@/public/Hero-Image/heavy-rain-bg.jpg";
import light_rain from "@/public/Hero-Image/rainy-bg.jpg";
import { useEffect, useState } from "react";

export default function Background({ weather }: { weather?: any }) {
  const [bg, setBg] = useState(sky_bg);

  useEffect(() => {
    const hour = new Date().getHours();
    const cond = (weather?.weather?.[0]?.main || "Clear").toLowerCase();

    if (cond.includes("rain") || cond.includes("drizzle")) setBg(light_rain);
    else if (cond.includes("cloud")) setBg(cloudy_bg);
    else if (cond.includes("heavy-rain")) setBg(heavy_rain);
    else if (hour >= 18 || hour <= 5) setBg(night_bg);
    else setBg(morning_bg);
  }, [weather]);

  return (
    <div className="absolute inset-0 -z-10 transition-all duration-700">
      <Image src={bg} alt="bg" fill className="object-cover" priority />
      {/* subtle overlay to get cinematic look */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
    </div>
  );
}
