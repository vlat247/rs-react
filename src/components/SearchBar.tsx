import { useState } from "react";

type SearchBarProps = {
    units: "metric" | "imperial";
    onUnitsChange: (unit: "metric" | "imperial") => void;
    onSearch: (city: string) => void;
};

export function SearchBar({ units, onUnitsChange, onSearch }: SearchBarProps) {
    const [city, setCity] = useState("");


    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if(!city.trim()) return;

        onSearch(city.trim());
    }

    return (
        <form onSubmit={handleSubmit}>
        <div>
            <h2>SearchBar</h2>

            <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter city name"
            />

            <select
                value={units}
                onChange={(e) => onUnitsChange(e.target.value === 'imperial' ? 'imperial' : 'metric')}
            >
                <option value="metric">Celsius</option>
                <option value="imperial">Fahrenheit</option>
            </select>

            <button type="submit">Search</button>

            <p>City: {city}</p>
        </div>
        </form>
    );
}