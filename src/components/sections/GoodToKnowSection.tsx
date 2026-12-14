import {
  Backpack,
  Check,
  Cloud,
  CloudLightning,
  CloudRain,
  CloudSun,
  Droplets,
  Moon,
  RefreshCw,
  RotateCcw,
  Sun,
  Thermometer,
  Wind,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { PACKING_ITEMS } from '../../data/infopackData';

const STORAGE_KEY = 'empower_recharge_packing_v1';

const WEATHER_API_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=28.4152&longitude=-16.5346&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day&daily=temperature_2m_max,temperature_2m_min&timezone=Atlantic%2FCanary';

interface WeatherState {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
  isDay: boolean;
  minTemp: number | null;
  maxTemp: number | null;
  updatedLabel: string;
}

function describeWeather(code: number): string {
  if (code === 0) return 'Clear Sky';
  if (code === 1 || code === 2) return 'Partly Cloudy';
  if (code === 3) return 'Overcast';
  if (code === 45 || code === 48) return 'Coastal Mist';
  if (code >= 51 && code <= 67) return 'Light Rain';
  if (code >= 80 && code <= 82) return 'Passing Showers';
  if (code >= 95) return 'Thunderstorms';
  return 'Mild Atlantic Breeze';
}

function WeatherConditionIcon({ code, isDay }: { code: number; isDay: boolean }) {
  const cls = 'h-7 w-7 text-ochre shrink-0';
  if (code >= 95) return <CloudLightning className={cls} aria-hidden="true" />;
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return <CloudRain className={cls} aria-hidden="true" />;
  }
  if (code === 3 || code === 45 || code === 48) {
    return <Cloud className={cls} aria-hidden="true" />;
  }
  if (code === 1 || code === 2) {
    return isDay ? (
      <CloudSun className={cls} aria-hidden="true" />
    ) : (
      <Moon className={cls} aria-hidden="true" />
    );
  }
  return isDay ? <Sun className={cls} aria-hidden="true" /> : <Moon className={cls} aria-hidden="true" />;
}

function formatCanaryClock(): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Atlantic/Canary',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date());
}

export function GoodToKnowSection() {
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [weather, setWeather] = useState<WeatherState | null>(null);
  const [weatherLoading, setWeatherLoading] = useState<boolean>(true);
  const [weatherError, setWeatherError] = useState<boolean>(false);
  const [localClock, setLocalClock] = useState<string>(formatCanaryClock);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage write errors
    }
  }, [checkedIds]);

  const fetchWeather = useCallback(async () => {
    setWeatherLoading(true);
    try {
      const res = await fetch(WEATHER_API_URL);
      if (!res.ok) throw new Error('Weather request failed');
      const data = await res.json();
      const current = data?.current;
      const daily = data?.daily;
      if (!current || typeof current.temperature_2m !== 'number') {
        throw new Error('Malformed weather payload');
      }
      setWeather({
        temperature: Math.round(current.temperature_2m),
        apparentTemperature: Math.round(current.apparent_temperature),
        humidity: Math.round(current.relative_humidity_2m),
        windSpeed: Math.round(current.wind_speed_10m),
        weatherCode: Number(current.weather_code ?? 0),
        isDay: Number(current.is_day ?? 1) === 1,
        minTemp:
          Array.isArray(daily?.temperature_2m_min) && typeof daily.temperature_2m_min[0] === 'number'
            ? Math.round(daily.temperature_2m_min[0])
            : null,
        maxTemp:
          Array.isArray(daily?.temperature_2m_max) && typeof daily.temperature_2m_max[0] === 'number'
            ? Math.round(daily.temperature_2m_max[0])
            : null,
        updatedLabel: formatCanaryClock(),
      });
      setWeatherError(false);
    } catch {
      setWeatherError(true);
    } finally {
      setWeatherLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchWeather();
    const weatherInterval = window.setInterval(() => {
      void fetchWeather();
    }, 5 * 60 * 1000);
    const clockInterval = window.setInterval(() => {
      setLocalClock(formatCanaryClock());
    }, 30 * 1000);

    return () => {
      window.clearInterval(weatherInterval);
      window.clearInterval(clockInterval);
    };
  }, [fetchWeather]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const resetChecklist = () => {
    setCheckedIds([]);
  };

  const packedCount = checkedIds.length;
  const totalCount = PACKING_ITEMS.length;

  return (
    <section id="good-to-know" className="bg-light-primary text-white">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col gap-5">
        {/* Poster Metadata Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-white/20 pb-2.5 text-white/80">
          <span className="font-label text-[0.6875rem] tracking-widest uppercase text-ochre font-semibold whitespace-nowrap">
            GOOD TO KNOW &nbsp;|&nbsp; PACKING &amp; WEATHER
          </span>
          <span className="font-label text-[0.6875rem] tracking-widest uppercase whitespace-nowrap">
            PUERTO DE LA CRUZ &nbsp;|&nbsp; CHECKLIST
          </span>
        </div>

        <div className="grid grid-cols-12 gap-6 items-start">
          {/* Left Column: Heading + Live Real-Time Weather Widget */}
          <div className="col-span-5 flex flex-col gap-3.5">
            <div>
              <h2 className="poster-section-title text-white uppercase text-balance">
                GOOD TO
                <br />
                <span className="text-ochre">KNOW</span>
              </h2>
              <p className="font-body text-[0.875rem] leading-snug text-light-on-primary-container mt-2 text-pretty">
                Check the current weather conditions in Puerto de la Cruz and pack smartly for
                indoor workshops, coastal walks, and outdoor sessions.
              </p>
            </div>

            {/* Live Weather Card */}
            <div className="rounded-xl bg-dark-surface/40 border border-white/15 p-4 flex flex-col gap-3">
              <div className="flex items-start justify-between gap-2 border-b border-white/15 pb-2.5">
                <div className="min-w-0">
                  <span className="font-label text-[0.625rem] font-semibold uppercase tracking-widest text-ochre block">
                    Right Now in Tenerife
                  </span>
                  <h3 className="font-title text-sm font-bold text-white mt-0.5 leading-tight">
                    Puerto de la Cruz
                  </h3>
                  <p className="font-mono text-[0.6875rem] text-light-on-primary-container/85 mt-0.5">
                    Local time: {localClock} WET
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => void fetchWeather()}
                  disabled={weatherLoading}
                  aria-label="Refresh current weather in Puerto de la Cruz"
                  className="inline-flex items-center gap-1 rounded border border-white/20 bg-white/10 px-2 py-1 font-label text-[0.6875rem] font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer disabled:opacity-60 shrink-0"
                >
                  <RefreshCw
                    className={`h-3 w-3 ${weatherLoading ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>Update</span>
                </button>
              </div>

              {weather ? (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <WeatherConditionIcon code={weather.weatherCode} isDay={weather.isDay} />
                      <div>
                        <p className="font-display text-2xl font-extrabold text-white leading-none">
                          {weather.temperature}°C
                        </p>
                        <p className="font-body text-xs font-medium text-ochre mt-0.5 leading-tight">
                          {describeWeather(weather.weatherCode)}
                        </p>
                      </div>
                    </div>

                    {weather.minTemp !== null && weather.maxTemp !== null && (
                      <div className="text-right font-mono text-[0.6875rem] text-light-on-primary-container leading-tight">
                        <p>High {weather.maxTemp}°C</p>
                        <p>Low {weather.minTemp}°C</p>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-2 border-t border-white/15 pt-2.5 text-[0.6875rem]">
                    <div className="flex items-center gap-1.5 text-light-on-primary-container">
                      <Thermometer className="h-3.5 w-3.5 text-ochre shrink-0" aria-hidden="true" />
                      <div>
                        <span className="block text-[0.625rem] opacity-80">Feels like</span>
                        <span className="font-semibold text-white">
                          {weather.apparentTemperature}°C
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 text-light-on-primary-container">
                      <Wind className="h-3.5 w-3.5 text-ochre shrink-0" aria-hidden="true" />
                      <div>
                        <span className="block text-[0.625rem] opacity-80">Wind</span>
                        <span className="font-semibold text-white">{weather.windSpeed} km/h</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 text-light-on-primary-container">
                      <Droplets className="h-3.5 w-3.5 text-ochre shrink-0" aria-hidden="true" />
                      <div>
                        <span className="block text-[0.625rem] opacity-80">Humidity</span>
                        <span className="font-semibold text-white">{weather.humidity}%</span>
                      </div>
                    </div>
                  </div>

                  <p className="font-body text-[0.6875rem] text-light-on-primary-container/90 border-t border-white/15 pt-2 leading-snug">
                    Updated at {weather.updatedLabel} · Pack a light jacket for ocean breezes and
                    evening walks.
                  </p>
                </>
              ) : weatherError ? (
                <p className="font-body text-xs text-light-on-primary-container leading-snug">
                  Current forecast is temporarily unavailable. Typical Puerto de la Cruz weather in
                  February is 18-22°C by day and 14-16°C at night.
                </p>
              ) : (
                <p className="font-body text-xs text-light-on-primary-container">
                  Loading live weather for Puerto de la Cruz...
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Interactive Packing & Good to Know Checklist */}
          <div className="col-span-7 flex flex-col gap-3.5">
            <div className="flex items-center justify-between gap-2 border-b border-white/20 pb-2.5">
              <div className="flex items-center gap-1.5 min-w-0">
                <Backpack className="h-4 w-4 text-ochre shrink-0" aria-hidden="true" />
                <h3 className="font-title text-lg font-bold text-white truncate">
                  Packing &amp; Good to Know
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono text-[0.6875rem] font-bold text-ochre">
                  {packedCount} / {totalCount} PACKED
                </span>
                {packedCount > 0 && (
                  <button
                    type="button"
                    onClick={resetChecklist}
                    className="inline-flex items-center gap-1 rounded border border-white/25 px-2 py-0.5 font-label text-[0.6875rem] font-semibold text-white hover:bg-white/15 cursor-pointer"
                  >
                    <RotateCcw className="h-2.5 w-2.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>

            {/* Progress bar */}
            <div className="h-1 w-full rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-ochre transition-all duration-300"
                style={{ width: `${(packedCount / totalCount) * 100}%` }}
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {PACKING_ITEMS.map((item) => {
                const isChecked = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-pressed={isChecked}
                    className={`text-left rounded-lg border p-2.5 flex items-start gap-2 transition-colors cursor-pointer ${
                      isChecked
                        ? 'bg-dark-surface/45 border-ochre/70'
                        : 'bg-dark-surface/25 border-white/15 hover:border-white/35'
                    }`}
                  >
                    <span
                      className={`mt-0.5 h-4 w-4 rounded border inline-flex items-center justify-center shrink-0 transition-colors ${
                        isChecked
                          ? 'bg-ochre border-ochre text-obsidian'
                          : 'border-white/40 bg-transparent'
                      }`}
                    >
                      {isChecked && <Check className="h-2.5 w-2.5" aria-hidden="true" />}
                    </span>
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span
                        className={`font-body text-xs font-semibold leading-tight ${
                          isChecked
                            ? 'line-through text-light-on-primary-container/70'
                            : 'text-white'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="font-body text-[0.6875rem] text-light-on-primary-container/90 leading-snug">
                        {item.note}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
