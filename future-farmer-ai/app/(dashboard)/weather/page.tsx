"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Cloud,
  Sun,
  CloudRain,
  CloudSnow,
  Wind,
  Droplets,
  Thermometer,
  Eye,
  Sunrise,
  Sunset,
  MapPin,
  Search,
  RefreshCw,
  Loader2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface WeatherData {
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

interface ForecastDay {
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

const getWeatherIcon = (icon: string, size: number = 24) => {
  const iconMap: Record<string, React.ReactNode> = {
    "01d": <Sun className={`w-${size} h-${size} text-amber-500`} />,
    "01n": <Sun className={`w-${size} h-${size} text-amber-400`} />,
    "02d": <Cloud className={`w-${size} h-${size} text-gray-400`} />,
    "02n": <Cloud className={`w-${size} h-${size} text-gray-500`} />,
    "03d": <Cloud className={`w-${size} h-${size} text-gray-400`} />,
    "03n": <Cloud className={`w-${size} h-${size} text-gray-500`} />,
    "04d": <Cloud className={`w-${size} h-${size} text-gray-500`} />,
    "04n": <Cloud className={`w-${size} h-${size} text-gray-600`} />,
    "09d": <CloudRain className={`w-${size} h-${size} text-blue-500`} />,
    "09n": <CloudRain className={`w-${size} h-${size} text-blue-400`} />,
    "10d": <CloudRain className={`w-${size} h-${size} text-blue-500`} />,
    "10n": <CloudRain className={`w-${size} h-${size} text-blue-400`} />,
    "11d": <CloudRain className={`w-${size} h-${size} text-purple-500`} />,
    "11n": <CloudRain className={`w-${size} h-${size} text-purple-400`} />,
    "13d": <CloudSnow className={`w-${size} h-${size} text-blue-300`} />,
    "13n": <CloudSnow className={`w-${size} h-${size} text-blue-200`} />,
    "50d": <Cloud className={`w-${size} h-${size} text-gray-400`} />,
    "50n": <Cloud className={`w-${size} h-${size} text-gray-500`} />,
  };
  return iconMap[icon] || <Sun className={`w-${size} h-${size} text-amber-500`} />;
};

const getWeatherEmoji = (icon: string): string => {
  const emojiMap: Record<string, string> = {
    "01d": "☀️",
    "01n": "🌙",
    "02d": "⛅",
    "02n": "☁️",
    "03d": "☁️",
    "03n": "☁️",
    "04d": "☁️",
    "04n": "☁️",
    "09d": "🌧️",
    "09n": "🌧️",
    "10d": "🌦️",
    "10n": "🌧️",
    "11d": "⛈️",
    "11n": "⛈️",
    "13d": "❄️",
    "13n": "❄️",
    "50d": "🌫️",
    "50n": "🌫️",
  };
  return emojiMap[icon] || "☀️";
};

export default function WeatherPage() {
  const [city, setCity] = useState("Hyderabad");
  const [searchCity, setSearchCity] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchWeather = async (cityName: string) => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(`/api/weather?city=${encodeURIComponent(cityName)}`);
      const data = await response.json();

      if (data.success) {
        setWeather(data.data.current);
        setForecast(data.data.forecast);
        setCity(cityName);
      } else {
        setError(data.error || "Failed to fetch weather");
      }
    } catch (err) {
      setError("Failed to fetch weather data. Please check your API key.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchCity.trim()) {
      fetchWeather(searchCity.trim());
      setSearchCity("");
    }
  };

  const formatTime = (timestamp: number): string => {
    return new Date(timestamp * 1000).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (isLoading) {
    return (
      <div className="h-[calc(100vh-8rem)] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-green-500 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400">Loading weather data...</p>
        </div>
      </div>
    );
  }

  if (error && !weather) {
    return (
      <div className="h-[calc(100vh-8rem)] flex items-center justify-center">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6 text-center">
            <Cloud className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Weather Unavailable
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-4">{error}</p>
            <form onSubmit={handleSearch} className="flex gap-2">
              <Input
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                placeholder="Enter city name..."
              />
              <Button type="submit">
                <Search className="w-4 h-4" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with Search */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Weather Forecast
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Plan your farming activities with accurate weather data
          </p>
        </div>
        <form onSubmit={handleSearch} className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              placeholder="Search city..."
              className="pl-10"
            />
          </div>
          <Button type="submit" variant="outline">
            <Search className="w-4 h-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => fetchWeather(city)}
          >
            <RefreshCw className="w-4 h-4" />
          </Button>
        </form>
      </div>

      {weather && (
        <>
          {/* Current Weather Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="border-0 bg-gradient-to-br from-blue-500 via-cyan-500 to-teal-500 text-white overflow-hidden relative">
              <div className="absolute inset-0 bg-hero-pattern opacity-10" />
              <CardContent className="p-8 relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="text-center md:text-left">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-5 h-5" />
                      <span className="text-xl font-medium">
                        {weather.location}, {weather.country}
                      </span>
                    </div>
                    <div className="text-7xl font-bold mb-2">
                      {weather.temperature}°C
                    </div>
                    <div className="text-xl capitalize text-blue-100">
                      {weather.description}
                    </div>
                    <div className="text-blue-100 mt-2">
                      Feels like {weather.feelsLike}°C
                    </div>
                  </div>

                  <div className="text-8xl">{getWeatherEmoji(weather.icon)}</div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3">
                      <Droplets className="w-6 h-6" />
                      <div>
                        <div className="text-lg font-bold">{weather.humidity}%</div>
                        <div className="text-xs text-blue-100">Humidity</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3">
                      <Wind className="w-6 h-6" />
                      <div>
                        <div className="text-lg font-bold">{weather.windSpeed} km/h</div>
                        <div className="text-xs text-blue-100">Wind</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3">
                      <Eye className="w-6 h-6" />
                      <div>
                        <div className="text-lg font-bold">{weather.visibility} km</div>
                        <div className="text-xs text-blue-100">Visibility</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3">
                      <Thermometer className="w-6 h-6" />
                      <div>
                        <div className="text-lg font-bold">{weather.pressure} hPa</div>
                        <div className="text-xs text-blue-100">Pressure</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sunrise/Sunset */}
                <div className="flex justify-center gap-8 mt-6 pt-6 border-t border-white/20">
                  <div className="flex items-center gap-2">
                    <Sunrise className="w-5 h-5" />
                    <span>Sunrise: {formatTime(weather.sunrise)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sunset className="w-5 h-5" />
                    <span>Sunset: {formatTime(weather.sunset)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* 7-Day Forecast */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              7-Day Forecast
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {forecast.slice(0, 7).map((day, index) => (
                <motion.div
                  key={day.date}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                >
                  <Card className="border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm text-center hover:shadow-lg transition-shadow">
                    <CardContent className="p-4">
                      <div className="font-semibold text-gray-900 dark:text-white mb-1">
                        {day.dayName}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                        {day.date}
                      </div>
                      <div className="text-4xl mb-3">
                        {getWeatherEmoji(day.icon)}
                      </div>
                      <div className="flex justify-center gap-2 mb-2">
                        <span className="font-bold text-gray-900 dark:text-white">
                          {day.tempMax}°
                        </span>
                        <span className="text-gray-400">{day.tempMin}°</span>
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                        {day.description}
                      </div>
                      <div className="flex justify-center gap-3 mt-3 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Droplets className="w-3 h-3" />
                          {day.humidity}%
                        </span>
                        <span className="flex items-center gap-1">
                          <Wind className="w-3 h-3" />
                          {day.windSpeed}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Farming Tips based on weather */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card className="border-0 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 text-white">
              <CardHeader>
                <CardTitle className="text-white">
                  Farming Tips for Today
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {weather.humidity > 70 && (
                    <li className="flex items-start gap-2">
                      <span>💧</span>
                      <span>High humidity - Watch for fungal diseases. Avoid overwatering.</span>
                    </li>
                  )}
                  {weather.temperature > 30 && (
                    <li className="flex items-start gap-2">
                      <span>🌡️</span>
                      <span>Hot weather - Water crops in early morning or evening to reduce evaporation.</span>
                    </li>
                  )}
                  {weather.windSpeed > 20 && (
                    <li className="flex items-start gap-2">
                      <span>💨</span>
                      <span>Windy conditions - Delay spraying pesticides. Secure loose structures.</span>
                    </li>
                  )}
                  {weather.icon.includes("09") || weather.icon.includes("10") ? (
                    <li className="flex items-start gap-2">
                      <span>🌧️</span>
                      <span>Rain expected - No irrigation needed. Good day for transplanting.</span>
                    </li>
                  ) : null}
                  <li className="flex items-start gap-2">
                    <span>🌾</span>
                    <span>General: Check soil moisture before irrigating. Monitor crop health regularly.</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </>
      )}
    </div>
  );
}
