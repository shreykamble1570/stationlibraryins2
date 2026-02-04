
import React from 'react';
import { ArrowLeft, BookOpen, Layers, ExternalLink, FileText } from 'lucide-react';
import { MAGAZINE_LIST } from '../constants';

interface MagazinesProps {
  onBack: () => void;
}

const Magazines: React.FC<MagazinesProps> = ({ onBack }) => {
  const handleRead = (pdfUrl?: string) => {
    if (pdfUrl) {
      window.open(pdfUrl, '_blank');
    } else {
      alert("PDF link not available.");
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] animate-in fade-in duration-500">
      <nav className="sticky top-0 z-40 text-white shadow-xl border-b-4 border-yellow-500 bg-blue-950">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <button onClick={onBack} className="flex items-center gap-2 text-yellow-500 hover:text-white font-bold uppercase tracking-widest text-xs">
                <ArrowLeft size={18} />
                <span>Home</span>
            </button>
            <div className="flex items-center gap-3">
                <BookOpen className="text-yellow-500" size={24} />
                <h1 className="font-display font-bold text-2xl tracking-[0.2em]">MAGAZINES</h1>
            </div>
            <div className="w-12"></div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center mb-20">
            <Layers size={40} className="text-yellow-500 mx-auto mb-6" />
            <h2 className="text-4xl font-display font-bold text-blue-950 mb-4 tracking-widest uppercase">Periodicals & Despatch</h2>
            <p className="text-slate-500 text-lg italic">Subscribed leading magazines and official station journals.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {MAGAZINE_LIST[0].books.map(mag => (
                <div key={mag.id} className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 group relative">
                    <div className="h-72 bg-slate-200 relative overflow-hidden">
                        <img src={mag.image} alt={mag.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-blue-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <ExternalLink className="text-white" size={32} />
                        </div>
                    </div>
                    <div className="p-6">
                        <h4 className="font-display font-bold text-blue-950 text-sm mb-2">{mag.title}</h4>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mb-4">Latest Issue</p>
                        <button 
                            onClick={() => handleRead(mag.pdfUrl)}
                            className="w-full py-2 bg-blue-50 text-blue-900 rounded-lg font-bold text-[10px] uppercase tracking-widest hover:bg-blue-900 hover:text-white transition-colors flex items-center justify-center gap-2"
                        >
                            <FileText size={14} /> Read PDF
                        </button>
                    </div>
                </div>
            ))}
        </div>
      </main>
    </div>
  );
};

export default Magazines;
