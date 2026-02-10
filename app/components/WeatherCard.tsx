'use client';
import Image from 'next/image';

interface Props {
  city: string;
  temperature: number;
  description: string;
  icon: string;
}

const WeatherCard: React.FC<Props> = ({ city, temperature, description, icon }) => {
  return (
    <div className="bg-blue-100 rounded-xl p-6 shadow-lg text-center transition-transform hover:scale-105">
      <h2 className="text-2xl font-bold mb-2">{city}</h2>
      <div className="relative flex justify-center my-4 w-24 h-24 mx-auto">
        <Image
          src={icon}
          alt={description}
          fill
          className="object-contain"
          priority
        />
      </div>
      <p className="text-lg capitalize mb-2">{description}</p>
      <p className="text-3xl font-extrabold">{temperature}°C</p>
    </div>
  );
};

export default WeatherCard;
