import React from 'react';
import { X, User, BookOpen } from 'lucide-react';
import { Book, ViewState } from '../types';

interface BookDetailModalProps {
  book: Book | null;
  onClose: () => void;
  onNavigate?: (view: ViewState) => void;
}

const BookDetailModal: React.FC<BookDetailModalProps> = ({ book, onClose, onNavigate }) => {
  if (!book) return null;

  const handleRequest = () => {
    if (onNavigate) {
      onNavigate(ViewState.CONTACT_US);
      onClose();
    } else {
      alert("Request registered with the Station Librarian.");
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200" onClick={onClose}>
      <div className="rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden relative border-t-4 border-yellow-500 bg-white text-slate-900" onClick={e => e.stopPropagation()}>
        <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-black/20 hover:bg-black/40 text-white rounded-full p-2 transition-colors backdrop-blur-md"
        >
            <X size={20} />
        </button>

        <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-2/5 h-64 md:h-auto relative bg-slate-200">
                <img 
                    src={book.image} 
                    alt={book.title} 
                    className="w-full h-full object-cover"
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden"></div>
            </div>

            <div className="w-full md:w-3/5 p-6 md:p-8 flex flex-col">
                <h2 className="text-2xl font-display font-bold mb-2 leading-tight text-blue-950">
                    {book.title}
                </h2>
                
                <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-wider mb-6">
                    <User size={12} />
                    <span>{book.author}</span>
                </div>

                <div className="flex-1 overflow-y-auto max-h-48 pr-2 mb-6 custom-scrollbar">
                    <p className="leading-relaxed text-sm italic border-l-2 border-yellow-500 pl-4 text-slate-600">
                        "{book.summary}"
                    </p>
                </div>
                
                <button 
                    onClick={handleRequest}
                    className="mt-6 w-full py-3 bg-blue-950 text-white font-bold uppercase tracking-widest text-xs rounded hover:bg-blue-900 transition-colors shadow-lg flex items-center justify-center gap-2"
                >
                    <BookOpen size={16} />
                    Request Book / Contact Librarian
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetailModal;