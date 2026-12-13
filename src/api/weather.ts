import type { Coordinates, Weather } from "../types/weather";
import type { GeocodingResponse } from "../types/weather";
import type { ForecastResponse } from "../types/weather";

export async function geocodeCity(
    city: string,
    signal?: AbortSignal
): Promise<Coordinates> {

    // 1. Create the URL
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json&utm_source=chatgpt.com`;

    // 2. Make a fetch requestƒ
    const response = await fetch(url, {
        signal
    });

    // 3. Check if response is OK
    if (!response.ok) {
        throw new Error("city not found");
    }

    // 4. Convert response to JSON
    const data = (await response.json()) as GeocodingResponse;

    // 5. Check if city was found
    if (!data.results?.length) {
        throw new Error(`City "${city}" not found`);
    }
    const first = data.results[0];
    // 6. Return name, latitude and longitude
    return {
        name: first.name,
        latitude: first.latitude,
        longitude: first.longitude
    };
}


// STEP 2: Fetch weather
export async function fetchWeather(
    latitude: number,
    longitude: number,
    signal?: AbortSignal
): Promise<Weather> {

    // 1. Create URL parameters
    const params = new URLSearchParams({
        latitude: String(latitude),
        longitude: String(longitude),
        current: "temperature_2m,weather_code"
    });

    // 2. Create the URL
    const url = `https://api.open-meteo.com/v1/forecast?${params}`;

    // 3. Fetch data
    const response = await fetch(url, {
        signal
    });

    // 4. Check response
    if (!response.ok) {
        throw new Error("Failed to fetch weather data");
    }

    // 5. Parse JSON
    const data = (await response.json()) as ForecastResponse;

    // 6. Return weather in the required format
    return {
        tempC: data.current.temperature_2m,
        code: data.current.weather_code,
        fetchedAt: Date.now()
    };
}
