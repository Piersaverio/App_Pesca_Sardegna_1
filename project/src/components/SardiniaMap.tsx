import { MapPin } from 'lucide-react';

interface SardiniaMapProps {
  selectedLat: number | null;
  selectedLon: number | null;
  onSelectLocation: (lat: number, lon: number, zone: string) => void;
}

export default function SardiniaMap({ selectedLat, selectedLon, onSelectLocation }: SardiniaMapProps) {
  const zones = [
    { name: 'Costa Nord', zone: 'nord', lat: 41.0, lon: 9.0, color: '#3b82f6' },
    { name: 'Costa Est', zone: 'est', lat: 40.0, lon: 9.6, color: '#06b6d4' },
    { name: 'Costa Sud', zone: 'sud', lat: 39.0, lon: 9.0, color: '#0ea5e9' },
    { name: 'Costa Ovest', zone: 'ovest', lat: 40.0, lon: 8.3, color: '#0284c7' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Seleziona la tua posizione</h2>

      <div className="relative w-full" style={{ maxWidth: '400px', margin: '0 auto' }}>
        <svg viewBox="0 0 200 300" className="w-full h-auto">
          <path
            d="M 100 10
               C 120 15, 140 25, 150 40
               L 165 70
               C 170 90, 175 110, 180 130
               L 185 160
               C 188 180, 190 200, 185 220
               L 175 245
               C 165 265, 150 280, 130 290
               L 100 295
               C 80 293, 60 285, 45 270
               L 25 240
               C 15 220, 12 200, 15 180
               L 20 150
               C 18 130, 20 110, 25 90
               L 35 60
               C 45 40, 60 25, 80 15
               Z"
            fill="#e0f2fe"
            stroke="#0369a1"
            strokeWidth="2"
          />

          {selectedLat && selectedLon && (
            <circle
              cx={((selectedLon - 8.1) / (9.8 - 8.1)) * 160 + 20}
              cy={((41.3 - selectedLat) / (41.3 - 38.8)) * 280 + 10}
              r="8"
              fill="#ef4444"
              stroke="#fff"
              strokeWidth="2"
            />
          )}
        </svg>

        <div className="mt-6 grid grid-cols-2 gap-3">
          {zones.map((zone) => (
            <button
              key={zone.zone}
              onClick={() => onSelectLocation(zone.lat, zone.lon, zone.zone)}
              className="flex items-center gap-2 p-3 rounded-lg transition-all hover:scale-105"
              style={{
                backgroundColor: selectedLat === zone.lat && selectedLon === zone.lon
                  ? zone.color
                  : `${zone.color}20`,
                color: selectedLat === zone.lat && selectedLon === zone.lon
                  ? '#fff'
                  : zone.color,
                border: `2px solid ${zone.color}`,
              }}
            >
              <MapPin size={20} />
              <span className="font-medium text-sm">{zone.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
