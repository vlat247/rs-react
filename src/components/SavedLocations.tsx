
import type { SavedLocation } from "../types/weather";

interface SavedLocationsProps {
  locations: SavedLocation[];
  onRefetch: (id: string) => void;
  onRemove: (id: string) => void;
}

function SavedLocations({
  locations,
  onRefetch,
  onRemove,
}: SavedLocationsProps) {
  if (locations.length === 0) {
    return <p>No saved locations yet.</p>;
  }

  return (
    <section>
      <h2>Saved Locations</h2>

      <ul>
        {locations.map((location) => {
          const temperature = location.weather
            ? location.units === "metric"
              ? location.weather.tempC
              : (location.weather.tempC * 9) / 5 + 32
            : null;

          const unit =
            location.units === "metric" ? "°C" : "°F";

          return (
            <li key={location.id}>
              <h3>{location.name}</h3>

              {location.status === "loading" && (
                <p>Updating weather...</p>
              )}

              {location.status === "error" && (
                <p role="alert">
                  {location.error ?? "Failed to fetch weather"}
                </p>
              )}

              {temperature !== null && (
                <p>
                  {temperature.toFixed(1)}{unit}
                </p>
              )}

              <button
                onClick={() => onRefetch(location.id)}
                disabled={location.status === "loading"}
              >
                Refetch
              </button>

              <button
                onClick={() => onRemove(location.id)}
              >
                Remove
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default SavedLocations;
