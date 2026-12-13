import {SearchBar} from './components/SearchBar'
import { useState } from 'react'

export function App() {
  const [units, setUnites] = useState<'metric' | 'imperial'>('metric'); 
  const [city, setCity] = useState(''); 


  return (
    <div>
      <h1>Weather App</h1>
      <SearchBar
        units={units}
        onUnitsChange={setUnites}
        onSearch={setCity}
      />
    </div>
  );
}
