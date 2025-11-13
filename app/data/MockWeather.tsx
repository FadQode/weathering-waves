// data/mockWeather.ts
export const mockCurrent = {
  name: "Surakarta",
  dt: Date.now(),
  main: { temp: 30.2, feels_like: 31.5, humidity: 68, pressure: 1012 },
  weather: [{ main: "Clouds", description: "broken clouds", icon: "03d" }],
  wind: { speed: 3.5, deg: 120 }
};

export const mockForecast = [
  { day: "Thu", icon: "01d", min: 25, max: 31 },
  { day: "Fri", icon: "02d", min: 24, max: 30 },
  { day: "Sat", icon: "09d", min: 26, max: 32 },
  { day: "Sun", icon: "10d", min: 23, max: 29 },
  { day: "Mon", icon: "04d", min: 22, max: 28 }
];
