import {SearchBar} from './components/SearchBar'
import { useState, useEffect, useReducer, useRef } from 'react'
import {geocodeCity, fetchWeather} from './api/weather'
import type {WeatherResult, Status, Units} from './types/weather'
import { WeatherCard } from './components/WeatherCard'
import { savedLocationsReducer } from './state/savedLocationsReducer'
import SavedLocations from "./components/SavedLocations";

export function App() {
  const [units, setUnites] = useState<Units>('metric'); 
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [currentWeather, setCurrentWeather] = useState<WeatherResult | null>(null);
  const [savedLocations, dispatch] = useReducer(
  savedLocationsReducer,
  []
);

  const handleSave = (result: WeatherResult) => {
    dispatch({
      type: "ADD",
      location: {
        id: `${result.latitude},${result.longitude}`,
        name: result.name,
        latitude: result.latitude,
        longitude: result.longitude,
        units: result.units,
        weather: result.weather,
        status: "success",
      },
    });
  };
const refetchControllersRef = useRef<Map<string, AbortController>>(new Map());

  const handleRemove = (id: string) => {
    dispatch({ type: "REMOVE", id });
  };

  const handleRefetch = (id: string) => dispatch({ type: 'REFETCH_START', id });

  const [searchQuery, setSearchQuery] = useState<{
    city: string;
    units: Units;
  } | null>(null);

  const isSaved = currentWeather
  ? savedLocations.some(
      (location) =>
        location.id ===
        `${currentWeather.latitude},${currentWeather.longitude}`
    )
  : false;

  useEffect(() => {
  for (const location of savedLocations) {
    if (location.status !== 'loading') continue;
    if (refetchControllersRef.current.has(location.id)) continue;

    const controller = new AbortController();
    refetchControllersRef.current.set(location.id, controller);

    fetchWeather(location.latitude, location.longitude, controller.signal)
      .then((weather) => {
        dispatch({ type: 'REFETCH_SUCCESS', id: location.id, weather });
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        dispatch({
          type: 'REFETCH_ERROR',
          id: location.id,
          error: err instanceof Error ? err.message : 'Failed to refetch weather',
        });
      })
      .finally(() => {
        refetchControllersRef.current.delete(location.id);
      });
  }
}, [savedLocations]);

useEffect(() => {
  const controllers = refetchControllersRef.current;
  return () => {
    controllers.forEach((controller) => controller.abort());
    controllers.clear();
  };
}, []);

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
  }, [searchQuery])

  return (
    <div>
      <h1>Weather App</h1>
      <SearchBar
        units={units}
        onUnitsChange={setUnites}
        onSearch={(searchedCity) => setSearchQuery({city: searchedCity, units})}
      />
      <WeatherCard
        status={status}
        error={error}
        result={currentWeather}
        onSave={handleSave}
        isSaved={isSaved}
      />
      <SavedLocations
        locations={savedLocations}
        onRefetch={handleRefetch}
        onRemove={handleRemove}
      />
    </div>
  );
}
