import { RadialBarChart, RadialBar, ResponsiveContainer } from 'recharts';
import { getScoreCategory } from '../../utils/helpers';

export default function ScoreCard({ score, breakdown }) {
  const category = getScoreCategory(score);
  const data = [{ value: score, fill: score >= 80 ? '#16a34a' : score >= 60 ? '#2563eb' : score >= 40 ? '#ca8a04' : '#dc2626' }];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">ATS Score</h2>

      <div className="flex items-center gap-8">
        <div className="relative w-40 h-40">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart cx="50%" cy="50%" innerRadius="60%" outerRadius="90%" data={data} startAngle={90} endAngle={-270}>
              <RadialBar dataKey="value" cornerRadius={10} background={{ fill: '#f3f4f6' }} />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-gray-900">{score}</span>
            <span className="text-xs text-gray-500">/ 100</span>
          </div>
        </div>

        <div className="flex-1">
          <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${category.color} ${category.bg} mb-4`}>
            {category.label}
          </span>
          {breakdown && (
            <div className="space-y-2">
              {Object.entries(breakdown).map(([key, val]) => (
                <div key={key}>
                  <div className="flex justify-between text-xs text-gray-600 mb-0.5">
                    <span>{key.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}</span>
                    <span>{val}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full transition-all"
                      style={{ width: `${val}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
