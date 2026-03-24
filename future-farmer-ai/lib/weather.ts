export interface WeatherData {
  location: string;
  country: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  description: string;
  icon: string;
  pressure: number;
  visibility: number;
  sunrise: number;
  sunset: number;
}

export interface ForecastDay {
  date: string;
  dayName: string;
  tempMin: number;
  tempMax: number;
  description: string;
  icon: string;
  humidity: number;
  rain?: number;
  windSpeed: number;
}

const API_KEY = process.env.OPENWEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export async function getCurrentWeather(
  lat: number,
  lon: number
): Promise<WeatherData> {
  const url = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to fetch weather data");
  }

  const data = await response.json();

  return {
    location: data.name,
    country: data.sys.country,
    temperature: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    humidity: data.main.humidity,
    windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
    description: data.weather[0].description,
    icon: data.weather[0].icon,
    pressure: data.main.pressure,
    visibility: Math.round(data.visibility / 1000), // Convert to km
    sunrise: data.sys.sunrise,
    sunset: data.sys.sunset,
  };
}

export async function getWeatherForecast(
  lat: number,
  lon: number
): Promise<ForecastDay[]> {
  const url = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to fetch forecast data");
  }

  const data = await response.json();

  // Process 5-day forecast (API returns 3-hour intervals)
  const dailyForecasts: Map<string, any[]> = new Map();

  data.list.forEach((item: any) => {
    const date = new Date(item.dt * 1000).toDateString();
    if (!dailyForecasts.has(date)) {
      dailyForecasts.set(date, []);
    }
    dailyForecasts.get(date)?.push(item);
  });

  const forecast: ForecastDay[] = [];
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  dailyForecasts.forEach((items, dateStr) => {
    if (forecast.length >= 7) return;

    const date = new Date(dateStr);
    const temps = items.map((i) => i.main.temp);
    const humidities = items.map((i) => i.main.humidity);
    const winds = items.map((i) => i.wind.speed);

    // Get the most common weather condition
    const midDayItem = items.find((i) => {
      const hour = new Date(i.dt * 1000).getHours();
      return hour >= 11 && hour <= 14;
    }) || items[Math.floor(items.length / 2)];

    forecast.push({
      date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      dayName: dayNames[date.getDay()],
      tempMin: Math.round(Math.min(...temps)),
      tempMax: Math.round(Math.max(...temps)),
      description: midDayItem.weather[0].description,
      icon: midDayItem.weather[0].icon,
      humidity: Math.round(humidities.reduce((a, b) => a + b) / humidities.length),
      rain: midDayItem.rain?.["3h"] || 0,
      windSpeed: Math.round((winds.reduce((a, b) => a + b) / winds.length) * 3.6),
    });
  });

  return forecast;
}

export async function getWeatherByCity(city: string): Promise<{
  current: WeatherData;
  forecast: ForecastDay[];
}> {
  // First get coordinates from city name
  const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`;

  const geoResponse = await fetch(geoUrl);
  if (!geoResponse.ok) {
    throw new Error("Failed to find location");
  }

  const geoData = await geoResponse.json();
  if (!geoData.length) {
    throw new Error("Location not found");
  }

  const { lat, lon } = geoData[0];

  const [current, forecast] = await Promise.all([
    getCurrentWeather(lat, lon),
    getWeatherForecast(lat, lon),
  ]);

  return { current, forecast };
}
