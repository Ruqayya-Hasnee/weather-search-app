'use client';

import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Typography, message } from 'antd';
import WeatherForm from './components/WeatherForm';
import WeatherCard from './components/WeatherCard';
import Loader from './components/Loader';
import { fetchWeatherByCity } from './services/weather.service';
import axios from 'axios';

const { Title } = Typography;

interface WeatherData {
  city: string;
  temperature: number;
  description: string;
  icon: string;
}

export default function Home() {
  const [city, setCity] = useState<string>('London');

  const { data, isLoading, error, } = useQuery<WeatherData, Error>({
    queryKey: ['weather', city],

    queryFn: async () => {
      const response = await fetchWeatherByCity(city);

      return {
        city: response?.name,
        temperature: response?.main?.temp,
        description: response?.weather[0]?.description,
        icon: `https://openweathermap.org/img/wn/${response.weather[0].icon}@2x.png`,
      };
    },
  });

  useEffect(() => {
    if (!error) return;

    if (axios.isAxiosError(error) && error.response?.status === 404) {
      message.error('City not found');
    } else {
      message.error('Failed to fetch weather');
    }
  }, [error]);

  const handleSearch = (cityName: string) => {
    setCity(cityName);
  };

  return (
    <main className="min-h-screen flex justify-center items-center bg-gradient-to-b from-blue-100 to-blue-50 p-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-xl p-6">
        <Title level={2} className="text-center mb-6">
          Weather App
        </Title>

        <WeatherForm onSearch={handleSearch} loading={isLoading} />

        {isLoading && (
          <div className="mt-5 text-center">
            <Loader />
          </div>
        )}

        {data && (
          <div className="mt-6">
            <WeatherCard
              city={data?.city}
              temperature={data?.temperature}
              description={data?.description}
              icon={data?.icon}
            />
          </div>
        )}
      </div>
    </main>
  );
}
