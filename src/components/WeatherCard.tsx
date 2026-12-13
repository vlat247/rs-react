import type { Status, WeatherResult } from "../types/weather";
interface WeatherCardProps {
  status: Status;
  error: string | null;
  result: WeatherResult | null;
  onSave: (weather: WeatherResult) => void;
  isSaved?: boolean;
}

export function WeatherCard({status, error, result, onSave, isSaved = false}: WeatherCardProps) {
    if (status === "loading") {
        return <p>Loading weather...</p>;
    }

    if (status === "error") {
        return <p role="alert">{error}</p>;
    }

    if (status === "success" && result) {
        const temperature =
            result.units === "metric"
                ? result.weather.tempC
                : (result.weather.tempC * 9) / 5 + 32;
        return (
            <div>
                <h2>{result.name}</h2>
                <p>{temperature}°{result.units === "metric" ? "C" : "F"}</p>
                <p>{result.weather.code}</p>
                <button
                    onClick={() => result && onSave(result)}
                    disabled={isSaved}
                >
                    {isSaved ? "Saved" : "Save location"}
                </button>
            </div>
        );
    }

    return null;
}