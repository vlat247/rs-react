import { useReducer, useEffect, useRef } from 'react';
import type { WeatherResult, SavedLocation } from '../types/weather';
import { savedLocationsReducer } from '../state/savedLocationsReducer';
import { fetchWeather } from '../api/weather';
import useLocalStorage from './useLocalStorage';

export default function useSavedLocations() {
  const [persisted, setPersisted] = useLocalStorage<SavedLocation[]>('weather-saved-locations', []);
  const [savedLocations, dispatch] = useReducer(savedLocationsReducer, persisted);

  useEffect(() => {
    setPersisted(savedLocations);
  }, [savedLocations, setPersisted]);

  const handleSave = (result: WeatherResult) => {
    dispatch({
      type: 'ADD',
      location: {
        id: `${result.latitude},${result.longitude}`,
        name: result.name,
        latitude: result.latitude,
        longitude: result.longitude,
        units: result.units,
        weather: result.weather,
        status: 'success',
      },
    });
  };
  const refetchControllersRef = useRef<Map<string, AbortController>>(new Map());

  const handleRemove = (id: string) => {
    dispatch({ type: 'REMOVE', id });
  };

  const handleRefetch = (id: string) => dispatch({ type: 'REFETCH_START', id });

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

  return { savedLocations, handleSave, handleRemove, handleRefetch };
}
