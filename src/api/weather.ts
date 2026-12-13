export interface WeatherData {
    current: {

    }
}

export async function getWeather(
    city: string,
    latitude: number,
    longitude: number): Promise<WeatherData> {
        const response = await fetch (`https://api.open-meteo.com/v1/forecast?${params}`
);
    }