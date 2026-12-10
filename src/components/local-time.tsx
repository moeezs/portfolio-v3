"use client";

import { useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudMoon, CloudRain, CloudSnow, CloudSun, Moon, Sun,
} from "lucide-react";
import type { Weather, WeatherIcon } from "@/lib/live";

const ICONS: Record<WeatherIcon, typeof Sun> = {
  sun: Sun,
  moon: Moon,
  "cloud-sun": CloudSun,
  "cloud-moon": CloudMoon,
  cloud: Cloud,
  fog: CloudFog,
  drizzle: CloudDrizzle,
  rain: CloudRain,
  snow: CloudSnow,
  storm: CloudLightning,
};

const ZONE = "America/Toronto";
const PLACE = "mississauga, on";

const format = () =>
  new Intl.DateTimeFormat("en-US", {
    timeZone: ZONE,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
    .format(new Date())
    .toLowerCase();

/* ticks at the start of every minute */
function subscribe(onChange: () => void) {
  let interval: ReturnType<typeof setInterval>;
  const timeout = setTimeout(() => {
    onChange();
    interval = setInterval(onChange, 60_000);
  }, 60_000 - (Date.now() % 60_000));
  return () => {
    clearTimeout(timeout);
    clearInterval(interval);
  };
}

/* city over the live local time (digits roll up softly) and the weather */
export default function LocalTime({ weather }: { weather: Weather | null }) {
  const Icon = weather && ICONS[weather.icon];
  // null on the server so its clock never mismatches the visitor's
  const time = useSyncExternalStore(subscribe, format, () => null);

  return (
    <div className="text-right text-xs text-subtle tabular-nums leading-tight">
      <p>{PLACE}</p>
      <p className={`mt-0.5 h-4 transition-opacity duration-700 ${time ? "" : "opacity-0"}`}>
        {(time ?? "0:00 pm").split("").map((ch, i) => (
          <span key={i} className="relative inline-block overflow-hidden align-bottom">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={ch}
                className="inline-block"
                initial={{ y: "70%", opacity: 0, filter: "blur(2px)" }}
                animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                exit={{ y: "-70%", opacity: 0, filter: "blur(2px)" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {ch === " " ? "\u00a0" : ch}
              </motion.span>
            </AnimatePresence>
          </span>
        ))}
        {weather && Icon && (
          <span title={weather.label} aria-label={`${weather.temp}° ${weather.label}`}>
            {" · "}
            <Icon aria-hidden className="inline-block size-3 -mt-px mr-1 align-middle" strokeWidth={1.75} />
            {weather.temp}°
          </span>
        )}
      </p>
    </div>
  );
}
