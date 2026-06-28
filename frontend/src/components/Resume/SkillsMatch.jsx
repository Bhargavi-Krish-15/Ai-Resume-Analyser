import { CheckCircle, XCircle } from 'lucide-react';

export default function SkillsMatch({ matched = [], missing = [] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <CheckCircle size={18} className="text-green-500" />
          <h3 className="font-semibold text-gray-900">Matched Skills ({matched.length})</h3>
        </div>
        {matched.length === 0 ? (
          <p className="text-sm text-gray-500">No matched skills found.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {matched.map((skill, i) => (
              <span key={i} className="px-2.5 py-1 bg-green-50 text-green-700 border border-green-200 rounded-full text-xs font-medium">
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <XCircle size={18} className="text-red-500" />
          <h3 className="font-semibold text-gray-900">Missing Skills ({missing.length})</h3>
        </div>
        {missing.length === 0 ? (
          <p className="text-sm text-gray-500">Great — no critical skills missing!</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {missing.map((skill, i) => (
              <span key={i} className="px-2.5 py-1 bg-red-50 text-red-700 border border-red-200 rounded-full text-xs font-medium">
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
