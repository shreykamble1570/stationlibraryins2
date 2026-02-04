import React from 'react';
import { ArrowLeft, Info, Landmark, Flag, Star, Anchor } from 'lucide-react';
import { ABOUT_US_CONTENT } from '../constants';

interface AboutUsProps {
  onBack: () => void;
}

const AboutUs: React.FC<AboutUsProps> = ({ onBack }) => {
  const navButtonStyle = "bg-yellow-500 text-blue-950 px-4 py-2 rounded font-black text-[10px] uppercase tracking-widest hover:bg-yellow-400 transition-all shadow-lg flex items-center gap-2";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 animate-in fade-in duration-500">
      <nav className="sticky top-0 z-40 text-white shadow-xl border-b-4 border-yellow-500 bg-blue-950">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <button onClick={onBack} className={navButtonStyle}>
                <ArrowLeft size={18} />
                <span>Home</span>
            </button>
            <div className="flex items-center gap-3">
                <Info className="text-yellow-500" size={24} />
                <h1 className="font-display font-bold text-2xl tracking-[0.2em]">ABOUT US</h1>
            </div>
            <div className="w-12"></div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-16 max-w-5xl">
        {/* Heritage Section */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-16 border-l-8 border-yellow-500 relative overflow-hidden">
            <Anchor size={200} className="absolute -bottom-10 -right-10 opacity-5 text-blue-950" />
            <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-blue-950 text-yellow-400 rounded-2xl shadow-lg">
                    <Landmark size={32} />
                </div>
                <h2 className="text-3xl font-display font-bold text-blue-900 uppercase tracking-widest">A Legacy of Excellence</h2>
            </div>
            <div className="space-y-6 text-lg leading-relaxed text-slate-700 font-light whitespace-pre-line">
                {ABOUT_US_CONTENT.history}
            </div>
        </div>

        {/* Celebrations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-blue-900 text-white p-8 rounded-3xl shadow-xl relative group overflow-hidden">
                <Flag size={120} className="absolute -bottom-10 -right-10 opacity-10 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-display font-bold mb-6 text-yellow-500 uppercase tracking-widest flex items-center gap-3">
                    <Star size={24} fill="currentColor" /> National Days
                </h3>
                <p className="text-blue-100 leading-relaxed whitespace-pre-line">
                    {ABOUT_US_CONTENT.celebrations}
                </p>
            </div>
            <div className="bg-white text-slate-800 p-8 rounded-3xl shadow-xl border-t-8 border-blue-900">
                <h3 className="text-2xl font-display font-bold mb-6 text-blue-900 uppercase tracking-widest flex items-center gap-3">
                    Major Naval Events
                </h3>
                <p className="leading-relaxed whitespace-pre-line text-slate-600 italic">
                    {ABOUT_US_CONTENT.heritage}
                </p>
            </div>
        </div>
      </main>

      <footer className="bg-blue-950 text-white py-12 border-t-4 border-yellow-500 text-center">
          <p className="font-display text-xl tracking-widest">INS SHIVAJI • TECHNICAL TRAINING ESTABLISHMENT</p>
      </footer>
    </div>
  );
};

export default AboutUs;