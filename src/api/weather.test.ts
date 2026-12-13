import { describe, it, expect, vi, afterEach } from 'vitest';
import { geocodeCity, fetchWeather } from './weather';

describe('weather API', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('geocodeCity returns coordinates when results exist', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        results: [
          {
            name: 'Astana',
            latitude: 51.17,
            longitude: 71.45,
          },
        ],
      }),
    } as Response);

    const coords = await geocodeCity('Astana');

    expect(coords).toEqual({
      name: 'Astana',
      latitude: 51.17,
      longitude: 71.45,
    });
  });

  it('geocodeCity throws when results are empty', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        results: [],
      }),
    } as Response);

    await expect(geocodeCity('Unknown')).rejects.toThrow();
  });

  it('geocodeCity throws when results are missing', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({}),
    } as Response);

    await expect(geocodeCity('Unknown')).rejects.toThrow();
  });

  it('geocodeCity throws when response is not ok', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: async () => ({}),
    } as Response);

    await expect(geocodeCity('Astana')).rejects.toThrow();
  });

  it('fetchWeather returns weather data when response is ok', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        current: {
          temperature_2m: 20,
          weather_code: 0,
        },
      }),
    } as Response);

    const weather = await fetchWeather(51.17, 71.45);

    expect(weather).toEqual({
      tempC: 20,
      code: 0,
      fetchedAt: expect.any(Number),
    });
  });

  it('fetchWeather throws when response is not ok', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: async () => ({}),
    } as Response);

    await expect(fetchWeather(51.17, 71.45)).rejects.toThrow();
  });
});
