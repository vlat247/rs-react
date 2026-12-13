import {SearchBar} from './components/SearchBar'
import { useState, useEffect } from 'react'
import {geocodeCity, fetchWeather} from './api/weather'
import type {WeatherResult, Status, Units} from './types/weather'
import { WeatherCard } from './components/WeatherCard'

export function App() {
  const [units, setUnites] = useState<Units>('metric'); 
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [currentWeather, setCurrentWeather] = useState<WeatherResult | null>(null);

  const [searchQuery, setSearchQuery] = useState<{
    city: string;
    units: Units;
  } | null>(null);

  useEffect(() =>{
    if (!searchQuery?.city) return;
    
    const controller = new AbortController();

  const loadWeather = async () => {
    setStatus("loading");
    setError(null);

    try {
      const location = await geocodeCity(
        searchQuery.city,
        controller.signal
      );

      const weather = await fetchWeather(
        location.latitude,
        location.longitude,
        controller.signal
      );

      setCurrentWeather({
        name: location.name,
        latitude: location.latitude,
        longitude: location.longitude,
        units: searchQuery.units,
        weather,
      });

      setStatus("success");
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        return;
      }

      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
      setStatus("error");
    }
  };

  loadWeather();

  return () => controller.abort();
  }, [searchQuery?.city, searchQuery?.units])

  return (
    <div>
      <h1>Weather App</h1>
      <SearchBar
        units={units}
        onUnitsChange={setUnites}
        onSearch={(searchedCity) => setSearchQuery({city: searchedCity, units})}
      />
      <WeatherCard status={status} error={error} result={currentWeather} />
    </div>
  );
}
