import { Cloud, Wind, Waves, Thermometer, Moon, Sunrise, Sunset } from 'lucide-react';
import { FishingData } from '../lib/supabase';

interface WeatherCardProps {
  data: FishingData;
}

export default function WeatherCard({ data }: WeatherCardProps) {
  const formatTime = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleTimeString('it-IT', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getWindDirection = (degrees: number): string => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];
    const index = Math.round(degrees / 45) % 8;
    return directions[index];
  };

  return (
    <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl shadow-lg p-6 text-white">
      <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Cloud size={28} />
        Condizioni Attuali
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <Thermometer size={20} />
            <span className="text-sm font-medium">Temperatura</span>
          </div>
          <div className="text-2xl font-bold">{data.weather.temp.toFixed(1)}°C</div>
        </div>

        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <Wind size={20} />
            <span className="text-sm font-medium">Vento</span>
          </div>
          <div className="text-2xl font-bold">
            {data.weather.windSpeed.toFixed(1)} m/s
          </div>
          <div className="text-xs opacity-90">{getWindDirection(data.weather.windDeg)}</div>
        </div>

        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <Waves size={20} />
            <span className="text-sm font-medium">Onde</span>
          </div>
          <div className="text-2xl font-bold">{data.sea.waveHeight.toFixed(2)} m</div>
        </div>

        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <Thermometer size={20} />
            <span className="text-sm font-medium">Acqua</span>
          </div>
          <div className="text-2xl font-bold">{data.sea.waterTemp.toFixed(1)}°C</div>
        </div>

        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <Moon size={20} />
            <span className="text-sm font-medium">Luna</span>
          </div>
          <div className="text-sm font-bold">{data.moon.phaseName}</div>
        </div>

        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <Cloud size={20} />
            <span className="text-sm font-medium">Meteo</span>
          </div>
          <div className="text-sm font-semibold capitalize">{data.weather.description}</div>
        </div>
      </div>

      <div className="mt-4 flex justify-around bg-white/20 backdrop-blur-sm rounded-lg p-3">
        <div className="flex items-center gap-2">
          <Sunrise size={20} />
          <div>
            <div className="text-xs opacity-80">Alba</div>
            <div className="font-bold">{formatTime(data.weather.sunrise)}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Sunset size={20} />
          <div>
            <div className="text-xs opacity-80">Tramonto</div>
            <div className="font-bold">{formatTime(data.weather.sunset)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
