import { NextRequest, NextResponse } from "next/server";
import { getWeatherByCity, getCurrentWeather, getWeatherForecast } from "@/lib/weather";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const city = searchParams.get("city");
    const lat = searchParams.get("lat");
    const lon = searchParams.get("lon");

    if (city) {
      const data = await getWeatherByCity(city);
      return NextResponse.json({ success: true, data });
    } else if (lat && lon) {
      const [current, forecast] = await Promise.all([
        getCurrentWeather(parseFloat(lat), parseFloat(lon)),
        getWeatherForecast(parseFloat(lat), parseFloat(lon)),
      ]);
      return NextResponse.json({ success: true, data: { current, forecast } });
    } else {
      return NextResponse.json(
        { error: "City name or coordinates required" },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error("Weather API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch weather data" },
      { status: 500 }
    );
  }
}
