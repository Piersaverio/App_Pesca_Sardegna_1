import { Fish } from 'lucide-react';
import { FishScore } from '../utils/fishingScore';

interface FishScoreCardProps {
  fishScore: FishScore;
}

export default function FishScoreCard({ fishScore }: FishScoreCardProps) {
  const getScoreColor = (score: number): string => {
    if (score >= 8) return 'from-green-500 to-emerald-600';
    if (score >= 6) return 'from-yellow-500 to-orange-500';
    if (score >= 4) return 'from-orange-500 to-red-500';
    return 'from-red-600 to-red-800';
  };

  const getScoreText = (score: number): string => {
    if (score >= 8) return 'Eccellente';
    if (score >= 6) return 'Buono';
    if (score >= 4) return 'Discreto';
    return 'Scarso';
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-5 border-2 border-blue-100 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Fish className="text-blue-600" size={24} />
          <h3 className="text-lg font-bold text-gray-800">{fishScore.species}</h3>
        </div>
        <div className={`bg-gradient-to-r ${getScoreColor(fishScore.score)} text-white px-4 py-2 rounded-full font-bold text-xl shadow-md`}>
          {fishScore.score}/10
        </div>
      </div>

      <div className="mb-3">
        <div className="text-sm font-semibold text-gray-600 mb-1">
          {getScoreText(fishScore.score)}
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r ${getScoreColor(fishScore.score)} transition-all duration-500`}
            style={{ width: `${fishScore.score * 10}%` }}
          />
        </div>
      </div>

      {fishScore.factors.length > 0 && (
        <div className="mt-3">
          <div className="flex flex-wrap gap-2">
            {fishScore.factors.map((factor, index) => (
              <span
                key={index}
                className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full border border-blue-200"
              >
                {factor}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
