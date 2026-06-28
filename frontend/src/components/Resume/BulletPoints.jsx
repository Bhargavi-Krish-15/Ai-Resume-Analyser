import { ArrowRight } from 'lucide-react';

export default function BulletPoints({ bulletPoints = [] }) {
  if (!bulletPoints.length) return null;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Improved Bullet Points</h3>
      <p className="text-xs text-gray-500 mb-4">
        AI-rewritten versions with stronger action verbs and quantifiable impact.
      </p>
      <div className="space-y-4">
        {bulletPoints.map((item, i) => (
          <div key={i} className="rounded-lg overflow-hidden border border-gray-200">
            <div className="bg-red-50 px-4 py-3">
              <p className="text-xs font-medium text-red-700 mb-1">Original</p>
              <p className="text-sm text-gray-700">{item.original}</p>
            </div>
            <div className="flex items-center gap-1 justify-center bg-gray-50 py-1.5">
              <ArrowRight size={14} className="text-gray-400" />
            </div>
            <div className="bg-green-50 px-4 py-3">
              <p className="text-xs font-medium text-green-700 mb-1">Improved</p>
              <p className="text-sm text-gray-700">{item.improved}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
