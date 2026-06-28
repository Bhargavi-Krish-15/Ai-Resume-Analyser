import { Link } from 'react-router-dom';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import Button from '../components/Common/Button';
import { FileText, BarChart2, Lightbulb, Zap } from 'lucide-react';

const FEATURES = [
  { icon: BarChart2, title: 'ATS Score', desc: 'Instant score showing how well your resume matches the job.' },
  { icon: FileText, title: 'Skills Gap Analysis', desc: 'See exactly which skills you have and which ones are missing.' },
  { icon: Lightbulb, title: 'AI Suggestions', desc: 'Actionable tips to improve every section of your resume.' },
  { icon: Zap, title: 'Better Bullet Points', desc: 'Rewritten bullet points with stronger verbs and measurable impact.' },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-20 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
              Beat the ATS.<br />Land More Interviews.
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-xl mx-auto">
              Upload your resume and job description. Our AI gives you an instant ATS score, skill gap analysis, and personalized improvements.
            </p>
            <div className="flex gap-3 justify-center">
              <Link to="/register">
                <Button size="lg" variant="secondary" className="font-semibold">
                  Analyze My Resume — Free
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" className="bg-white/10 hover:bg-white/20 border border-white/30 font-semibold">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-center text-gray-900 mb-10">
              Everything you need to optimize your resume
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {FEATURES.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-white rounded-xl border border-gray-200 p-6 text-center hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon size={22} className="text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                  <p className="text-sm text-gray-500">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
