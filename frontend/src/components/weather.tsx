import { KeyboardEvent, useMemo, useState } from 'react';

const monthNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
];

type WeatherData = {
  name: string;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  weather: Array<{
    description: string;
    icon: string;
  }>;
};

export function WeatherWidget() {
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);

  const dateText = useMemo(() => {
    const dateObj = new Date();
    const month = monthNames[dateObj.getUTCMonth()];
    const day = dateObj.getUTCDate();
    const year = dateObj.getUTCFullYear();
    return `${month} ${day}, ${year}`;
  }, []);

  async function getWeather(cityName: string) {
    const apiKey = '6498cca2617d214c78df11180084ce69';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityName)}&appid=${apiKey}&units=metric`;

    try {
      setLoading(true);
      setError('');
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('City not found');
      }

      const data = (await response.json()) as WeatherData;
      setWeatherData(data);
    } catch (requestError) {
      setWeatherData(null);
      setError(requestError instanceof Error ? requestError.message : 'Failed to load weather');
    } finally {
      setLoading(false);
    }
  }

  function handleSearch() {
    const trimmed = city.trim();
    if (!trimmed) {
      return;
    }

    void getWeather(trimmed);
    setCity('');
  }

  function handleKeyPress(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      event.preventDefault();
      handleSearch();
    }
  }

  return (
    <div className="weather">
      <p id="date">{dateText}</p>

      <div className="weather-controls">
        <input
          id="search-bar-input"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Search city"
          aria-label="Search city for weather"
        />
        <button id="search-btn" type="button" onClick={handleSearch}>
          Search
        </button>
      </div>

      <div id="weather-info">
        {loading && <p>Loading weather...</p>}
        {error && <p className="error-text">{error}</p>}

        {weatherData && !loading && !error && (
          <>
            <h3>{weatherData.name}</h3>
            <img
              src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
              alt={weatherData.weather[0].description}
            />
            <p>{weatherData.weather[0].description}</p>
            <p>Temperature: {weatherData.main.temp}°C</p>
            <p>Feels like: {weatherData.main.feels_like}°C</p>
            <p>Humidity: {weatherData.main.humidity}%</p>
          </>
        )}
      </div>
    </div>
  );
}
