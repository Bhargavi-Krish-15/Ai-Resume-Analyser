import { Lightbulb } from 'lucide-react';

export default function Suggestions({ suggestions = [], summary }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb size={18} className="text-yellow-500" />
        <h3 className="font-semibold text-gray-900">Improvement Suggestions</h3>
      </div>

      {summary && (
        <p className="text-sm text-gray-600 bg-blue-50 border border-blue-100 rounded-lg p-3 mb-4">
          {summary}
        </p>
      )}

      {suggestions.length === 0 ? (
        <p className="text-sm text-gray-500">No suggestions — your resume looks strong!</p>
      ) : (
        <ol className="space-y-3">
          {suggestions.map((suggestion, i) => (
            <li key={i} className="flex gap-3 text-sm text-gray-700">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-semibold">
                {i + 1}
              </span>
              <span>{suggestion}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
