'use client';

import { useMutation } from '@tanstack/react-query';
import { Typography } from 'antd';
import WeatherForm from './components/WeatherForm';
import WeatherCard from './components/WeatherCard';
import Loader from './components/Loader';
import { fetchWeatherByCity, WeatherData } from './services/weather.service';

const { Title, Text } = Typography;

export default function Home() {
  const { mutate, data, error, isPending, } = useMutation<WeatherData, Error, string>({
    mutationFn: fetchWeatherByCity,
  });

  return (
    <main className="min-h-screen flex justify-center items-center bg-gradient-to-b from-blue-100 to-blue-50 p-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-xl p-6">
        <Title level={2} className="text-center mb-6">
          Weather App
        </Title>

        <WeatherForm onSearch={mutate} loading={isPending} />

        {isPending && (
          <div className="mt-5 text-center">
            <Loader />
          </div>
        )}

        {!isPending && error && (
          <Text type="danger" className="block text-center mt-6">
            {error.message}
          </Text>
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
