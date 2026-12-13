import { fetchWeather, geocodeCity } from '../api/weather';
import { useState, useEffect } from 'react';
import type { Status, Units, WeatherResult } from '../types/weather';

export default function useWeatherSearch(searchQuery: { city: string; units: Units } | null) {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);
  const [currentWeather, setCurrentWeather] = useState<WeatherResult | null>(null);

  useEffect(() => {
    if (!searchQuery?.city) return;

    const controller = new AbortController();

    const loadWeather = async () => {
      setStatus('loading');
      setError(null);

      try {
        const location = await geocodeCity(searchQuery.city, controller.signal);

        const weather = await fetchWeather(
          location.latitude,
          location.longitude,
          controller.signal,
        );

        setCurrentWeather({
          name: location.name,
          latitude: location.latitude,
          longitude: location.longitude,
          units: searchQuery.units,
          weather,
        });

        setStatus('success');
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }

        setError(err instanceof Error ? err.message : 'Something went wrong');
        setStatus('error');
      }
    };

    loadWeather();

    return () => controller.abort();
  }, [searchQuery?.city, searchQuery?.units]);

  return { status, error, currentWeather };
}
