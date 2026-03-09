import { useState, useEffect } from 'react';
import { RefreshCw, Fish } from 'lucide-react';
import SardiniaMap from './components/SardiniaMap';
import FishScoreCard from './components/FishScoreCard';
import TimelineCard from './components/TimelineCard';
import WeatherCard from './components/WeatherCard';
import { FishingData } from './lib/supabase';
import { calculateFishingScores, getBestTimeSlots, FishScore } from './utils/fishingScore';

function App() {
  const [selectedLat, setSelectedLat] = useState<number | null>(40.0);
  const [selectedLon, setSelectedLon] = useState<number | null>(9.0);
  const [selectedZone, setSelectedZone] = useState<string>('est');
  const [fishingData, setFishingData] = useState<FishingData | null>(null);
  const [fishScores, setFishScores] = useState<FishScore[]>([]);
  const [timeSlots, setTimeSlots] = useState<Array<{ time: string; rating: number }>>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSelectLocation = (lat: number, lon: number, zone: string) => {
    setSelectedLat(lat);
    setSelectedLon(lon);
    setSelectedZone(zone);
  };

  const fetchFishingData = async () => {
    if (!selectedLat || !selectedLon) return;

    setLoading(true);
    setError(null);

    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
      const apiUrl = `${supabaseUrl}/functions/v1/fishing-data`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${supabaseAnonKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          latitude: selectedLat,
          longitude: selectedLon,
        }),
      });

      if (!response.ok) {
        throw new Error('Errore nel caricamento dei dati');
      }

      const data: FishingData = await response.json();
      setFishingData(data);

      const scores = calculateFishingScores(data);
      setFishScores(scores);

      const slots = getBestTimeSlots(data);
      setTimeSlots(slots);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Errore sconosciuto');
      console.error('Error fetching fishing data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFishingData();
  }, [selectedLat, selectedLon]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-blue-50 to-amber-50">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Fish className="text-blue-600" size={40} />
            <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
              Pesca Sardegna
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Previsioni di pesca per le coste della Sardegna
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-1">
            <SardiniaMap
              selectedLat={selectedLat}
              selectedLon={selectedLon}
              onSelectLocation={handleSelectLocation}
            />
          </div>

          <div className="lg:col-span-2">
            {fishingData && <WeatherCard data={fishingData} />}
          </div>
        </div>

        <div className="mb-6 flex justify-center">
          <button
            onClick={fetchFishingData}
            disabled={loading}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
            {loading ? 'Caricamento...' : 'Aggiorna Previsioni'}
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
            <strong>Errore:</strong> {error}
          </div>
        )}

        {fishScores.length > 0 && (
          <>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Fish className="text-blue-600" />
                Previsioni per Specie
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {fishScores.map((score) => (
                  <FishScoreCard key={score.species} fishScore={score} />
                ))}
              </div>
            </div>

            <div>
              <TimelineCard timeSlots={timeSlots} />
            </div>
          </>
        )}

        {!fishingData && !loading && (
          <div className="text-center py-12 bg-white rounded-xl shadow-md">
            <Fish className="mx-auto text-gray-400 mb-4" size={64} />
            <p className="text-gray-600 text-lg">
              Seleziona una posizione sulla mappa per vedere le previsioni
            </p>
          </div>
        )}

        <footer className="mt-12 text-center text-gray-500 text-sm pb-6">
          <p>Dati meteo da OpenWeatherMap e StormGlass</p>
          <p className="mt-1">App per uso personale - Pesca responsabile</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
