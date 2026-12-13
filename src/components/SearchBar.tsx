import { useState } from "react";

export function SearchBar() {
    const [city, setCity] = useState("");

    return (
        <div>
            <h2>SearchBar</h2>

            <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter city name"
            />

            <p>City: {city}</p>
        </div>
    );
}