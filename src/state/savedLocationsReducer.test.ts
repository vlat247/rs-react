import { describe, it, expect } from 'vitest';
import { savedLocationsReducer } from './savedLocationsReducer';
import type { SavedLocation, Weather } from '../types/weather';

const mockWeather = { tempC: 15, code: 0, fetchedAt: 1000 } as Weather;

const mockLocation: SavedLocation = {
  id: '43.2389,76.8897',
  name: 'Almaty',
  latitude: 43.2389,
  longitude: 76.8897,
  units: 'metric',
  weather: mockWeather,
  status: 'success',
};

const anotherLocation: SavedLocation = {
  id: '51.1694,71.4491',
  name: 'Astana',
  latitude: 51.1694,
  longitude: 71.4491,
  units: 'metric',
  weather: mockWeather,
  status: 'success',
};

describe('savedLocationsReducer', () => {
  it('adds a new location', () => {
    const result = savedLocationsReducer([], {
      type: 'ADD',
      location: mockLocation,
    });

    expect(result).toEqual([mockLocation]);
  });

  it('does not add a duplicate location', () => {
    const result = savedLocationsReducer([mockLocation], {
      type: 'ADD',
      location: mockLocation,
    });

    expect(result).toHaveLength(1);
  });

  it('removes a location by ID', () => {
    const result = savedLocationsReducer([mockLocation, anotherLocation], {
      type: 'REMOVE',
      id: mockLocation.id,
    });

    expect(result).toEqual([anotherLocation]);
  });

  it('sets a location status to loading', () => {
    const result = savedLocationsReducer([mockLocation, anotherLocation], {
      type: 'REFETCH_START',
      id: mockLocation.id,
    });

    expect(result[0].status).toBe('loading');
    expect(result[1]).toEqual(anotherLocation);
  });

  it('updates weather after successful refetch', () => {
    const newWeather = { tempC: 25, code: 1000, fetchedAt: 1765721500 } as Weather;

    const result = savedLocationsReducer([mockLocation, anotherLocation], {
      type: 'REFETCH_SUCCESS',
      id: mockLocation.id,
      weather: newWeather,
    });

    expect(result[0].status).toBe('success');
    expect(result[0].weather).toEqual(newWeather);
    expect(result[1]).toEqual(anotherLocation);
  });

  it('sets an error after failed refetch', () => {
    const result = savedLocationsReducer([mockLocation, anotherLocation], {
      type: 'REFETCH_ERROR',
      id: mockLocation.id,
      error: 'Network error',
    });

    expect(result[0].status).toBe('error');
    expect(result[0].error).toBe('Network error');
    expect(result[1]).toEqual(anotherLocation);
  });
});
