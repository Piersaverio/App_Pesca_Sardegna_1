import { Clock, Star } from 'lucide-react';

interface TimeSlot {
  time: string;
  rating: number;
}

interface TimelineCardProps {
  timeSlots: TimeSlot[];
}

export default function TimelineCard({ timeSlots }: TimelineCardProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
      />
    ));
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 border-2 border-blue-100">
      <div className="flex items-center gap-2 mb-4">
        <Clock className="text-blue-600" size={24} />
        <h3 className="text-xl font-bold text-gray-800">Fasce Orarie Migliori</h3>
      </div>

      <div className="space-y-3">
        {timeSlots.map((slot, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                {index + 1}
              </div>
              <span className="font-semibold text-gray-800">{slot.time}</span>
            </div>
            <div className="flex gap-1">{renderStars(slot.rating)}</div>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-sm text-blue-800">
          <strong>Consiglio:</strong> Le fasce orarie vicino ad alba e tramonto sono generalmente le più produttive per la pesca.
        </p>
      </div>
    </div>
  );
}
