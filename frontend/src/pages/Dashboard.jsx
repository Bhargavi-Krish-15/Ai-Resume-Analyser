import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import ResumeUpload from '../components/Resume/ResumeUpload';
import Loader from '../components/Common/Loader';
import Button from '../components/Common/Button';
import { useAuth } from '../hooks/useAuth';
import { resumeService } from '../services/resumeService';
import { formatDate, getScoreCategory } from '../utils/helpers';
import { Plus, History, Trash2 } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showUpload, setShowUpload] = useState(false);

  useEffect(() => {
    resumeService.getHistory()
      .then((res) => setHistory(res.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(id, e) {
    e.preventDefault();
    if (!confirm('Delete this analysis?')) return;
    await resumeService.deleteAnalysis(id);
    setHistory((prev) => prev.filter((a) => a.id !== id));
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Welcome, {user?.name}</h1>
            <p className="text-gray-500 text-sm mt-0.5">Analyze your resume against any job description</p>
          </div>
          <Button onClick={() => setShowUpload(!showUpload)}>
            <Plus size={16} className="mr-1.5" />
            New Analysis
          </Button>
        </div>

        {showUpload && (
          <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-8 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">New Resume Analysis</h2>
            <ResumeUpload />
          </div>
        )}

        <div>
          <div className="flex items-center gap-2 mb-4">
            <History size={18} className="text-gray-400" />
            <h2 className="text-lg font-semibold text-gray-900">Analysis History</h2>
          </div>

          {loading ? (
            <Loader message="Loading your analyses..." />
          ) : history.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              <p className="mb-3">No analyses yet.</p>
              <Button onClick={() => setShowUpload(true)}>Analyze your first resume</Button>
            </div>
          ) : (
            <div className="space-y-3">
              {history.map((item) => {
                const cat = getScoreCategory(item.ats_score);
                return (
                  <Link key={item.id} to={`/analysis/${item.id}`} className="block">
                    <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 truncate">{item.file_name}</p>
                          <p className="text-sm text-gray-500 mt-0.5">{formatDate(item.created_at)}</p>
                          {item.summary && (
                            <p className="text-xs text-gray-400 mt-1 line-clamp-1">{item.summary}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-4 ml-4">
                          <div className="text-right">
                            <span className={`text-2xl font-bold ${cat.color}`}>{item.ats_score}</span>
                            <p className="text-xs text-gray-400">ATS Score</p>
                          </div>
                          <button
                            onClick={(e) => handleDelete(item.id, e)}
                            className="p-1.5 rounded-md text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
