import axios from "axios";

export interface FetchWeatherData {
  name: string;
  main: { temp: number };
  weather: { description: string; icon: string }[];
  code: string | number; 
}

export const fetchWeatherByCity = async (city: string): Promise<FetchWeatherData> => {
  const res = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}`);

  return res.data;
};
