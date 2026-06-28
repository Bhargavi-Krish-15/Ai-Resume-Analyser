import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import ScoreCard from '../components/Resume/ScoreCard';
import SkillsMatch from '../components/Resume/SkillsMatch';
import Suggestions from '../components/Resume/Suggestions';
import BulletPoints from '../components/Resume/BulletPoints';
import Loader from '../components/Common/Loader';
import Button from '../components/Common/Button';
import { useAnalysis } from '../hooks/useAnalysis';
import { formatDate } from '../utils/helpers';
import { ArrowLeft } from 'lucide-react';

export default function Analysis() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { loading, error, fetchAnalysis } = useAnalysis();
  const [analysis, setAnalysis] = useState(null);

  useEffect(() => {
    fetchAnalysis(id)
      .then((data) => setAnalysis(data.analysis))
      .catch(() => navigate('/dashboard'));
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Loader message="Loading analysis..." />
    </div>
  );

  if (!analysis) return null;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>
            <ArrowLeft size={16} className="mr-1" />
            Back
          </Button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{analysis.file_name}</h1>
            <p className="text-sm text-gray-500">{formatDate(analysis.created_at)}</p>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm mb-6">
            {error}
          </div>
        )}

        <div className="space-y-6">
          <ScoreCard score={analysis.ats_score} breakdown={analysis.score_breakdown} />
          <SkillsMatch matched={analysis.matched_skills} missing={analysis.missing_skills} />
          <Suggestions suggestions={analysis.suggestions} summary={analysis.summary} />
          <BulletPoints bulletPoints={analysis.improved_bullet_points} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
