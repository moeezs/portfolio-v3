/* live bits for the page, fetched on the server and cached (see `revalidate` in page.tsx) */

const LAT = 43.589;
const LON = -79.644; // mississauga
const LETTERBOXD_USER = "moeezs";

export type Mood = "clear-day" | "clear-night" | "cloudy" | "fog" | "rain" | "snow" | "storm";
export type WeatherIcon =
  | "sun" | "moon" | "cloud-sun" | "cloud-moon" | "cloud"
  | "fog" | "drizzle" | "rain" | "snow" | "storm";
export type Weather = { temp: number; label: string; icon: WeatherIcon; mood: Mood };

type Look = Omit<Weather, "temp">;

/* WMO weather codes -> label (for screen readers), icon, and the mood that tints the page */
function describe(code: number, day: boolean): Look {
  if (code === 0) return { label: "clear", icon: day ? "sun" : "moon", mood: day ? "clear-day" : "clear-night" };
  if (code <= 2) return { label: "partly cloudy", icon: day ? "cloud-sun" : "cloud-moon", mood: day ? "clear-day" : "clear-night" };
  if (code === 3) return { label: "cloudy", icon: "cloud", mood: "cloudy" };
  if (code <= 48) return { label: "fog", icon: "fog", mood: "fog" };
  if (code <= 57) return { label: "drizzle", icon: "drizzle", mood: "rain" };
  if (code <= 67) return { label: "rain", icon: "rain", mood: "rain" };
  if (code <= 77) return { label: "snow", icon: "snow", mood: "snow" };
  if (code <= 82) return { label: "showers", icon: "rain", mood: "rain" };
  if (code <= 86) return { label: "snow showers", icon: "snow", mood: "snow" };
  return { label: "storm", icon: "storm", mood: "storm" };
}

export async function getWeather(): Promise<Weather | null> {
  try {
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=temperature_2m,weather_code,is_day&timezone=America%2FToronto`,
      { next: { revalidate: 1800 } },
    );
    if (!res.ok) return null;
    const { current } = await res.json();
    return { temp: Math.round(current.temperature_2m), ...describe(current.weather_code, current.is_day === 1) };
  } catch {
    return null;
  }
}

export type Film = {
  title: string;
  rating: string;
  href: string;
  watched: string; // "dec 5"
  poster?: string;
};

const tag = (xml: string, name: string) =>
  xml.match(new RegExp(`<${name}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${name}>`))?.[1]?.trim();

const stars = (rating?: string) => {
  const n = Number(rating);
  if (!n) return "";
  return "★".repeat(Math.floor(n)) + (n % 1 ? "½" : "");
};

const shortDate = (iso?: string) =>
  iso
    ? new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" }).toLowerCase()
    : "";

/* most recent diary entry from the public letterboxd rss feed */
export async function getLastWatched(): Promise<Film | null> {
  try {
    const res = await fetch(`https://letterboxd.com/${LETTERBOXD_USER}/rss/`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const xml = await res.text();
    const item = xml.match(/<item>([\s\S]*?)<\/item>/)?.[1];
    const title = item && tag(item, "letterboxd:filmTitle");
    if (!item || !title) return null;
    return {
      title: title.toLowerCase(),
      rating: stars(tag(item, "letterboxd:memberRating")),
      href: tag(item, "link") ?? `https://letterboxd.com/${LETTERBOXD_USER}/`,
      watched: shortDate(tag(item, "letterboxd:watchedDate")),
      poster: tag(item, "description")?.match(/<img src="([^"]+)"/)?.[1],
    };
  } catch {
    return null;
  }
}
