
import React, { useState } from 'react';
import { NEW_ARRIVALS } from '../constants';
import { ArrowLeft, User, Sparkles, Star, Anchor, Eye } from 'lucide-react';
import BookDetailModal from './BookDetailModal';
import { Book, ViewState } from '../types';

interface NewArrivalsProps {
  onBack: () => void;
  onNavigate: (view: ViewState) => void;
}

const NewArrivals: React.FC<NewArrivalsProps> = ({ onBack, onNavigate }) => {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  return (
    <div className="min-h-screen animate-in fade-in slide-in-from-right-12 duration-300 bg-slate-50 text-slate-900">
      <nav className="sticky top-0 z-40 text-white shadow-xl border-b-4 border-yellow-500 bg-blue-950">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <button 
              onClick={onBack}
              className="flex items-center gap-2 text-yellow-500 hover:text-white transition-colors font-bold uppercase tracking-widest text-xs"
            >
                <ArrowLeft size={18} />
                Back to Catalogue
            </button>
            <div className="flex items-center gap-3">
                <Sparkles className="text-yellow-400" size={20} />
                <h1 className="font-display font-bold text-xl tracking-[0.2em]">NEW ARRIVALS</h1>
            </div>
            <div className="w-24 hidden md:block"></div>
        </div>
      </nav>

      <div className="bg-blue-900 text-white py-16 relative overflow-hidden">
         <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
         <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/20 blur-[100px] rounded-full pointer-events-none"></div>
         <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/20 blur-[80px] rounded-full pointer-events-none"></div>

         <div className="container mx-auto px-4 text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-white drop-shadow-md">Fresh From The Press</h2>
            <div className="w-24 h-1.5 bg-yellow-500 mx-auto rounded-full mb-6 shadow-[0_0_10px_rgba(234,179,8,0.5)]"></div>
            <p className="text-blue-100 font-light text-lg italic max-w-2xl mx-auto">
                "The library is the temple of learning, and learning has liberated more people than all the wars in history."
            </p>
         </div>
      </div>

      <main className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 md:gap-10">
            {NEW_ARRIVALS.map((book) => (
                <div 
                    key={book.id} 
                    onClick={() => setSelectedBook(book)}
                    className="group flex flex-col items-center cursor-pointer [perspective:1000px]"
                >
                    <div className="w-full aspect-[2/3] relative rounded-r-lg rounded-l-sm shadow-[5px_5px_15px_rgba(0,0,0,0.3)] transition-all duration-300 transform group-hover:-translate-y-4 group-hover:shadow-[10px_20px_30px_rgba(0,0,0,0.4)] bg-blue-950 overflow-hidden border-l-4 border-yellow-600/50">
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-r from-white/20 to-transparent z-20"></div>
                        <div className="absolute left-1 top-0 bottom-0 w-[1px] bg-black/30 z-20"></div>

                        <img 
                            src={book.image} 
                            alt={book.title} 
                            className="w-full h-full object-cover" 
                        />
                        
                        <div className="absolute inset-0 bg-blue-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                             <div className="bg-yellow-500 text-blue-950 px-5 py-2 rounded-full font-bold text-[10px] uppercase tracking-[0.2em] flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-xl">
                                <Eye size={14} /> View
                             </div>
                        </div>
                        
                        {book.badge && (
                            <div className="absolute top-0 right-4">
                                <div className="bg-yellow-500 text-blue-950 text-[10px] font-black uppercase px-2 py-3 rounded-b shadow-lg tracking-wider flex flex-col items-center">
                                    <Star size={12} fill="currentColor" className="mb-1" />
                                    <span className="writing-vertical-rl text-[8px]">{book.badge}</span>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="w-[90%] h-4 bg-black/20 blur-xl rounded-[100%] mt-[-10px] group-hover:scale-90 group-hover:opacity-40 transition-all duration-300"></div>

                    <div className="mt-5 text-center px-2">
                        <h3 className="font-display font-bold text-sm text-blue-950 leading-tight mb-2 line-clamp-2 group-hover:text-yellow-600 transition-colors">
                            {book.title}
                        </h3>
                        <div className="flex items-center justify-center gap-1.5 text-slate-500">
                            <User size={10} />
                            <p className="text-[10px] font-bold uppercase tracking-widest">{book.author}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </main>

      <footer className="text-white py-12 border-t-8 border-yellow-500 bg-blue-950 text-center">
          <Anchor size={32} className="text-yellow-500 mx-auto mb-4 opacity-50" />
          <p className="font-display font-bold text-lg tracking-[0.2em] uppercase text-white/80">Station Library Of INS Shivaji</p>
      </footer>

      <BookDetailModal book={selectedBook} onClose={() => setSelectedBook(null)} onNavigate={onNavigate} />
    </div>
  );
};

export default NewArrivals;
