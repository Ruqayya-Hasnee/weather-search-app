export interface WeatherData {
  city: string;
  temperature: number;
  description: string;
  icon: string;
}

export const fetchWeatherByCity = async (city: string): Promise<WeatherData> => {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}`
  );

  if (!res.ok) {
    if (res.status === 404) {
      throw new Error('City not found'); 
    }
    throw new Error('Failed to fetch weather data');
  }

  const data = await res.json();
  const {
    name,
    main: { temp },
    weather,
  } = data;

  return {
    city: name,
    temperature: temp,
    description: weather[0]?.description,
    icon: `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`,
  };
};
