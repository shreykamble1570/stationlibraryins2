import React from 'react';
import { X, BookOpen, Layers } from 'lucide-react';
import { BookCategory } from '../types';

interface CategoryModalProps {
  category: BookCategory | null;
  onClose: () => void;
}

const CategoryModal: React.FC<CategoryModalProps> = ({ category, onClose }) => {
  if (!category) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-3xl overflow-hidden relative border-t-4 border-yellow-500">
        
        {/* Header Image */}
        <div className="h-48 md:h-64 overflow-hidden relative">
            <img 
                src={category.image} 
                alt={category.title} 
                className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                <h2 className="text-3xl md:text-4xl text-white font-display font-bold shadow-black drop-shadow-lg">
                    {category.title}
                </h2>
            </div>
            <button 
                onClick={onClose}
                className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 transition-colors backdrop-blur-md"
            >
                <X size={24} />
            </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 bg-slate-50">
            <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-blue-900 text-yellow-400 rounded-full shrink-0">
                    <BookOpen size={24} />
                </div>
                <p className="text-lg text-slate-700 leading-relaxed font-light">
                    {category.description}
                </p>
            </div>

            {category.subtopics && category.subtopics.length > 0 && (
                <div className="mt-6 border-t border-slate-200 pt-6">
                    <h3 className="text-xl font-display text-blue-950 mb-4 flex items-center gap-2">
                        <Layers size={20} />
                        Collections & Sub-genres
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {category.subtopics.map((topic, idx) => (
                            <div key={idx} className="flex items-center gap-2 p-3 bg-white border border-slate-200 rounded-md shadow-sm">
                                <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                                <span className="text-slate-700">{topic}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            
            <div className="mt-8 flex justify-end">
                <button 
                    onClick={onClose}
                    className="px-6 py-2 bg-blue-950 text-white rounded hover:bg-blue-900 transition-colors uppercase tracking-widest text-sm font-bold"
                >
                    Close Catalog
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryModal;