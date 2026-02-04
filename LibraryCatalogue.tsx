
import React, { useState, useMemo, useEffect } from 'react';
import { CATEGORIES } from '../constants';
import { 
  ArrowLeft, Library, Sparkles, PlusCircle, Search, X, Filter,
  Baby, Monitor, Feather, Brain, Zap, Landmark, Shield, Anchor, 
  Cog, Calculator, Scale, Wrench, Cpu, FlaskConical, Flame, ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Book as BookType, ViewState } from '../types';
import BookDetailModal from './BookDetailModal';
import BookOpeningTransition from './BookOpeningTransition';

interface LibraryCatalogueProps {
  onBack: () => void;
  onGoToNewArrivals: () => void;
  onNavigate: (view: ViewState) => void;
}

type SearchCriteria = 'title' | 'author' | 'topic';

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  "Children Section": Baby,
  "E-Lounge": Monitor,
  "English Fiction": Feather,
  "Psychology": Brain,
  "Motivational": Zap,
  "History": Landmark,
  "Defence": Shield,
  "CNS Reading List": Anchor,
  "Engineering": Cog,
  "Mathematics": Calculator,
  "Management Law & Education": Scale,
  "Mechanical Engineering": Wrench,
  "Electronic & Electrical Engg": Cpu,
  "Mathematics & Science": FlaskConical,
  "Thermal Dynamics": Flame
};

// Flowchart Components
const FlowNode = ({ label, isRoot = false }: { label: string, isRoot?: boolean }) => (
    <div className={`
        flex items-center justify-center px-4 py-3 rounded-xl border shadow-sm backdrop-blur-sm z-10
        ${isRoot 
          ? 'bg-blue-950 text-yellow-500 border-blue-900 font-bold shadow-blue-900/20' 
          : 'bg-white text-slate-600 border-slate-200 font-semibold'}
        min-w-[200px] text-[10px] uppercase tracking-[0.15em] text-center transition-transform hover:scale-105 duration-300
    `}>
        {label}
    </div>
);

const ConnectLine = () => (
    <div className="h-6 w-px bg-slate-300 mx-auto"></div>
);

const LibraryCatalogue: React.FC<LibraryCatalogueProps> = ({ onBack, onGoToNewArrivals, onNavigate }) => {
  const [activeTab, setActiveTab] = useState(CATEGORIES[0].id);
  const [animStatus, setAnimStatus] = useState<'opening' | 'ready' | 'closing'>('opening');
  const [selectedBook, setSelectedBook] = useState<BookType | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  
  // Search States
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCriteria, setSearchCriteria] = useState<SearchCriteria>('title');

  // Handle scroll for Back to Top button visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleExit = () => {
    setAnimStatus('closing');
  };

  // Instant Filtering Logic
  const filteredBooks = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    
    if (!q) {
      // Return books for active tab only
      return CATEGORIES.find(c => c.id === activeTab)?.books || [];
    }

    // Search across ALL categories when searching
    const allMatching: BookType[] = [];
    CATEGORIES.forEach(cat => {
      cat.books.forEach(book => {
        let isMatch = false;
        if (searchCriteria === 'title') isMatch = book.title.toLowerCase().includes(q);
        if (searchCriteria === 'author') isMatch = book.author.toLowerCase().includes(q);
        if (searchCriteria === 'topic') {
            isMatch = cat.title.toLowerCase().includes(q) || book.summary.toLowerCase().includes(q);
        }
        
        if (isMatch && !allMatching.some(b => b.id === book.id)) {
          allMatching.push(book);
        }
      });
    });
    return allMatching;
  }, [searchQuery, searchCriteria, activeTab]);

  if (animStatus === 'opening') {
    return <BookOpeningTransition title="Library Catalog" onAnimationComplete={() => setAnimStatus('ready')} mode="open" />;
  }

  if (animStatus === 'closing') {
    return <BookOpeningTransition title="Library Catalog" onAnimationComplete={onBack} mode="close" />;
  }

  const navButtonStyle = "bg-yellow-500 text-blue-950 px-4 py-2 rounded font-black text-[10px] uppercase tracking-widest hover:bg-yellow-400 transition-all shadow-lg flex items-center gap-2";

  return (
    <div className="min-h-screen bg-[#faf9f6] animate-in fade-in duration-500 flex flex-col">
      <nav className="sticky top-0 z-40 text-white shadow-xl border-b-4 border-yellow-500 bg-blue-950">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
            <button onClick={handleExit} className={navButtonStyle}>
                <ArrowLeft size={16} />
                <span>Back</span>
            </button>
            <div className="flex items-center gap-3">
                <Library className="text-yellow-500" size={20} />
                <h1 className="font-display font-bold text-lg tracking-[0.2em]">LIBRARY CATALOGUE</h1>
            </div>
            <div className="flex gap-4">
                <button onClick={onGoToNewArrivals} className={navButtonStyle}>
                    <Sparkles size={14} />
                    New Arrival
                </button>
            </div>
        </div>
      </nav>

      {/* Hero Banner */}
      <div className="relative h-64 w-full overflow-hidden shrink-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-blue-950/80 backdrop-blur-[2px]"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
             <h1 className="text-4xl md:text-5xl font-display font-bold tracking-widest mb-4 drop-shadow-lg text-white">KNOWLEDGE ARCHIVE</h1>
             <p className="text-yellow-400 font-light text-lg uppercase tracking-widest border-t border-b border-yellow-500/30 py-2">INS Shivaji Station Library</p>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8 -mt-10 relative z-10 flex-1">
        
        {/* Refined Search & Filter Bar */}
        <div className="max-w-4xl mx-auto mb-10">
            <div className="bg-white rounded-2xl shadow-2xl p-2 flex flex-col md:flex-row gap-2 border border-slate-200">
                <div className="relative flex-1 group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-950 transition-colors">
                        <Search size={20} />
                    </div>
                    <input 
                        type="text" 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={`Search library by ${searchCriteria}...`}
                        className="w-full pl-12 pr-10 py-4 bg-slate-50 border-none rounded-xl text-slate-900 focus:ring-2 focus:ring-blue-900 outline-none transition-all font-medium"
                    />
                    {searchQuery && (
                        <button 
                            onClick={() => setSearchQuery('')}
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-slate-200 rounded-full text-slate-400"
                        >
                            <X size={16} />
                        </button>
                    )}
                </div>

                <div className="relative w-full md:w-48">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-950 pointer-events-none z-10">
                        <Filter size={16} />
                    </div>
                    <select 
                        value={searchCriteria}
                        onChange={(e) => setSearchCriteria(e.target.value as SearchCriteria)}
                        className="w-full h-full pl-10 pr-10 py-4 bg-blue-50 text-blue-950 border-none rounded-xl appearance-none focus:ring-2 focus:ring-blue-900 outline-none font-bold text-xs uppercase tracking-widest cursor-pointer"
                    >
                        <option value="title">By Title</option>
                        <option value="author">By Author</option>
                        <option value="topic">By Subject</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-950 pointer-events-none">
                        <ChevronDown size={16} />
                    </div>
                </div>
            </div>
            
            {searchQuery && (
                <div className="mt-3 flex items-center gap-2 px-4 animate-in slide-in-from-top-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Searching all sections for:</span>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-black">"{searchQuery}"</span>
                </div>
            )}
        </div>

        {/* Content visible when NOT searching */}
        {!searchQuery && (
            <>
                {/* Chain of Command Flowchart */}
                <div className="max-w-3xl mx-auto mb-16 pt-8 pb-12 px-4 bg-slate-100/50 rounded-[2rem] border border-slate-200/60 shadow-inner flex flex-col items-center animate-in fade-in slide-in-from-bottom-8 duration-700">
                    <div className="flex items-center gap-3 mb-8 opacity-70">
                        <div className="h-px w-8 bg-slate-400"></div>
                        <h3 className="font-display font-bold text-slate-500 uppercase tracking-widest text-xs">Library Chain of Command</h3>
                        <div className="h-px w-8 bg-slate-400"></div>
                    </div>
                    
                    <FlowNode label="Commanding Officer" isRoot />
                    <ConnectLine />
                    <FlowNode label="SEdO" />
                    <ConnectLine />
                    <FlowNode label="Dy SEdO" />
                    <ConnectLine />
                    <FlowNode label="Oi/C Ship Reference Library" />
                    <ConnectLine />
                    <FlowNode label="Library-in-Charge" />
                    
                    {/* Split Logic */}
                    <div className="flex flex-col items-center">
                        {/* Vertical line from parent to junction */}
                        <div className="h-6 w-px bg-slate-300"></div>
                        
                        {/* Horizontal bar */}
                        <div className="w-[230px] h-px bg-slate-300 relative">
                            {/* Vertical lines down to children */}
                            <div className="absolute left-0 top-0 h-4 w-px bg-slate-300"></div>
                            <div className="absolute right-0 top-0 h-4 w-px bg-slate-300"></div>
                        </div>
                        
                        {/* Children row */}
                        <div className="flex gap-4 mt-4">
                            <div className="w-[200px] flex justify-center">
                                <FlowNode label="Assistant Librarian" />
                            </div>
                            <div className="w-[200px] flex justify-center">
                                <FlowNode label="Assistant Librarian" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Extended Library Description */}
                <div className="max-w-4xl mx-auto mb-16 space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-700">
                    
                    {/* Philosophical Intro */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-yellow-500">
                         <p className="text-slate-700 leading-relaxed font-serif text-lg text-center italic">
                            "The Station Library of INS Shivaji is more than just a repository of books; it is the intellectual heart of the Indian Navy's premier engineering establishment. Established to nurture the minds of future naval leaders, our library preserves rare maritime manuscripts alongside the latest in digital technological advancements. Every shelf speaks of our glorious past, while our e-lounges and modern labs pave the way for a technologically superior future. We take immense pride in providing a sanctuary for quiet contemplation and rigorous academic pursuit for every officer, sailor, and family member on station. Our collection is meticulously curated to meet the highest standards of naval professionalism and strategic foresight. In these halls, history meets innovation, ensuring that knowledge remains the most powerful anchor of our naval force."
                         </p>
                    </div>

                    {/* Detailed Info & Highlights Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Operational Details */}
                        <div className="bg-slate-100 p-6 rounded-2xl border border-slate-200">
                            <h4 className="font-display font-bold text-blue-950 text-xl mb-4">About the Library</h4>
                            <p className="text-sm text-slate-600 leading-relaxed mb-4">
                                The Naval Reference Library at INS Shivaji, one of the oldest in the Navy, has transitioned from a Technical Library to a comprehensive Station Reference Library serving all personnel, families, and children. The facility houses a vast collection of approximately 32,000 books, with 700 new additions inducted this year. Book selection is curated by a diverse committee—with inputs from NWWA and station schools—covering categories such as technical references, examination material, the CNS Reading List, fiction, and children's literature.
                            </p>
                            <p className="text-sm text-slate-600 leading-relaxed">
                                To promote reading habits, the library subscribes to 41 leading magazines and distributes daily newspapers to trainee blocks. It operates on extended timings (0830–2200 Hr) to maximize accessibility. Modern amenities include a dedicated Children’s Section for creative engagement, free Wi-Fi for personal research, and dedicated nodes for accessing the Indian Navy Digital Library (INDL).
                            </p>
                        </div>

                        {/* Key Highlights */}
                        <div className="bg-blue-950 text-white p-6 rounded-2xl shadow-xl">
                            <h4 className="font-display font-bold text-yellow-400 text-xl mb-6 flex items-center gap-2">
                                 <Sparkles size={20} /> Key Highlights
                            </h4>
                            <ul className="space-y-4 text-sm">
                                <li className="flex items-start gap-3">
                                    <div className="p-1 bg-yellow-500 rounded-full mt-1 shrink-0"></div>
                                    <div>
                                        <span className="font-bold text-yellow-100 block mb-1">Access</span>
                                        <span className="text-blue-100/80">Open to all personnel, families, and trainees.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="p-1 bg-yellow-500 rounded-full mt-1 shrink-0"></div>
                                    <div>
                                        <span className="font-bold text-yellow-100 block mb-1">Collection</span>
                                        <span className="text-blue-100/80">~32,000 books (40+ added recently) and 41 periodicals.</span>
                                    </div>
                                </li>
                                 <li className="flex items-start gap-3">
                                    <div className="p-1 bg-yellow-500 rounded-full mt-1 shrink-0"></div>
                                    <div>
                                        <span className="font-bold text-yellow-100 block mb-1">Timings</span>
                                        <span className="text-blue-100/80">Daily from 0830 Hr to 2200 Hr.</span>
                                    </div>
                                </li>
                                 <li className="flex items-start gap-3">
                                    <div className="p-1 bg-yellow-500 rounded-full mt-1 shrink-0"></div>
                                    <div>
                                        <span className="font-bold text-yellow-100 block mb-1">Digital Facilities</span>
                                        <span className="text-blue-100/80">Free Wi-Fi and INDL access nodes.</span>
                                    </div>
                                </li>
                                 <li className="flex items-start gap-3">
                                    <div className="p-1 bg-yellow-500 rounded-full mt-1 shrink-0"></div>
                                    <div>
                                        <span className="font-bold text-yellow-100 block mb-1">Special Sections</span>
                                        <span className="text-blue-100/80">Dedicated area for children and widespread newspaper distribution for trainees.</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Category Tabs */}
                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {CATEGORIES.map(cat => {
                        const Icon = CATEGORY_ICONS[cat.title] || Library;
                        return (
                            <button
                                key={cat.id}
                                onClick={() => setActiveTab(cat.id)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold uppercase text-[10px] tracking-widest transition-all border ${activeTab === cat.id ? 'bg-blue-950 text-yellow-500 border-yellow-500 shadow-lg scale-105' : 'bg-white text-slate-500 border-slate-200 hover:border-blue-900'}`}
                            >
                                <Icon size={14} />
                                {cat.title}
                            </button>
                        );
                    })}
                </div>
            </>
        )}

        {/* Dynamic Heading */}
        <h2 className="text-2xl font-display font-bold text-blue-950 mb-8 border-b pb-4 border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
                {searchQuery ? (
                    <>
                        <Search size={24} className="text-yellow-500" />
                        Search Results ({filteredBooks.length})
                    </>
                ) : (
                    (() => {
                        const currentCat = CATEGORIES.find(c => c.id === activeTab);
                        const Icon = currentCat ? (CATEGORY_ICONS[currentCat.title] || Library) : Library;
                        return (
                            <>
                                <Icon size={24} className="text-yellow-500" />
                                {currentCat?.title}
                            </>
                        );
                    })()
                )}
            </div>
            {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="text-xs text-blue-600 hover:underline font-bold uppercase"
                >
                    Clear Search
                </button>
            )}
        </h2>

        {/* Books Grid */}
        {filteredBooks.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8">
                {filteredBooks.map(book => (
                    <div 
                        key={book.id} 
                        onClick={() => setSelectedBook(book)}
                        className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:-translate-y-2 transition-all border border-slate-100 group flex flex-col"
                    >
                        <div className="aspect-[2/3] bg-slate-200 overflow-hidden relative">
                            <img 
                                src={book.image} 
                                alt={book.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                            />
                            <div className="absolute inset-0 bg-blue-950/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                        <div className="p-4 flex-1 flex flex-col justify-between">
                            <div>
                                <h4 className="font-display font-bold text-xs mb-1 line-clamp-2 leading-tight group-hover:text-blue-900 transition-colors">
                                    {book.title}
                                </h4>
                                <p className="text-[9px] text-slate-400 uppercase italic">By {book.author}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        ) : (
            <div className="py-20 text-center flex flex-col items-center">
                <div className="p-6 bg-slate-100 rounded-full mb-6">
                    <Search size={48} className="text-slate-300" />
                </div>
                <h3 className="text-xl font-display font-bold text-slate-400">No matches found in the archive</h3>
                <p className="text-slate-500 mt-2 mb-8">Try adjusting your search query or criteria.</p>
                <button 
                    onClick={() => {setSearchQuery(''); setSearchCriteria('title');}}
                    className="px-8 py-3 bg-blue-950 text-white rounded-full font-bold text-xs uppercase tracking-widest"
                >
                    Reset Filter
                </button>
            </div>
        )}

        {/* Bottom Call to Action */}
        <div className="mt-24 py-16 border-t border-slate-200 flex flex-col items-center text-center bg-slate-100/50 rounded-3xl">
            <div className="mb-6 p-4 bg-white rounded-full shadow-md">
                <PlusCircle size={40} className="text-blue-900" />
            </div>
            <h3 className="text-3xl font-display font-bold text-blue-950 mb-4 uppercase tracking-widest">Request a Book</h3>
            <p className="text-slate-500 mb-8 max-w-lg italic px-4">
                The Station Library collection is constantly expanding. If you are looking for specific technical documentation or a particular title not currently in our digital catalogue, please submit a request to the Station Librarian.
            </p>
            <button 
                onClick={() => onNavigate(ViewState.CONTACT_US)}
                className="bg-yellow-500 text-blue-950 px-12 py-4 rounded-full font-black text-sm uppercase tracking-[0.2em] hover:bg-yellow-400 hover:scale-105 active:scale-95 transition-all shadow-xl flex items-center gap-3"
            >
                Submit Request
            </button>
        </div>
      </main>

      {/* Floating Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-50 p-4 bg-blue-950 text-yellow-500 rounded-full shadow-2xl border-2 border-yellow-500/50 hover:scale-110 active:scale-95 transition-all duration-300 ${
          showBackToTop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
        aria-label="Back to top"
      >
        <ChevronUp size={24} />
      </button>

      <BookDetailModal book={selectedBook} onClose={() => setSelectedBook(null)} onNavigate={onNavigate} />
    </div>
  );
};

export default LibraryCatalogue;
