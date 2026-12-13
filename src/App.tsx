import { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import SavedLocations from './components/SavedLocations';
import ErrorBoundary from './components/ErrorBoundary';
import ErrorTrigger from './components/ErrorTrigger';

import type { Units } from './types/weather';

import useSavedLocations from './hooks/useSavedLocations';
import useWeatherSearch from './hooks/useWeatherSearch';

export function App() {
  const [units, setUnits] = useState<Units>('metric');
  const [searchQuery, setSearchQuery] = useState<{ city: string; units: Units } | null>(null);
  const { status, error, currentWeather } = useWeatherSearch(searchQuery);
  const { savedLocations, handleSave, handleRemove, handleRefetch } = useSavedLocations();
  const [shouldThrow, setShouldThrow] = useState(false);

  const isSaved = currentWeather
    ? savedLocations.some(
        (location) => location.id === `${currentWeather.latitude},${currentWeather.longitude}`,
      )
    : false;

  return (
    <ErrorBoundary onReset={() => setShouldThrow(false)}>
      <ErrorTrigger shouldThrow={shouldThrow} />
      <div>
        <h1>Weather App</h1>
        <SearchBar
          units={units}
          onUnitsChange={setUnits}
          onSearch={(searchedCity) => setSearchQuery({ city: searchedCity, units })}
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
        <button type="button" onClick={() => setShouldThrow(true)}>
          Trigger Error
        </button>
      </div>
    </ErrorBoundary>
  );
}
