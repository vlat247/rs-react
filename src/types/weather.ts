export type Units = 'metric' | 'imperial';
export type Status = 'idle' | 'loading' | 'success' | 'error';
export type Coordinates = { name: string; latitude: number; longitude: number };
export type Weather = { tempC: number; code: number; fetchedAt: number };

export interface GeocodingResponse {
  results?: Coordinates[];
}

export interface WeatherResult {
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather: Weather;
}

export interface ForecastResponse {
  current: {
    temperature_2m: number;
    weather_code: number;
  };
}

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units; // per-location, chosen at search time
  weather?: { tempC: number; code: number; fetchedAt: number }; // cached result
  status: Status; // per-item fetch lifecycle
  error?: string;
}
