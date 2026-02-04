
import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Headphones, Play, Pause, Sparkles, Mic2, Disc, BookOpen } from 'lucide-react';
import { AUDIO_BOOK_LIST } from '../constants';

interface AudioBooksProps {
  onBack: () => void;
}

const AudioPlayer = ({ isHovered, audioUrl }: { isHovered: boolean, audioUrl?: string }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => {
          console.error("Audio playback error:", e);
          setIsPlaying(false);
      });
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying]);

  const handleTimeUpdate = () => {
    if (audioRef.current && audioRef.current.duration) {
      setCurrentTime(audioRef.current.currentTime);
      setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setProgress(0);
    setCurrentTime(0);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current || !duration) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;
    const percentage = Math.max(0, Math.min(1, x / width));
    const newTime = percentage * duration;
    
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
    setProgress(percentage * 100);
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "00:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="mt-4 w-full" onClick={(e) => e.stopPropagation()}>
      <audio 
        ref={audioRef} 
        src={audioUrl} 
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
      />
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          disabled={!audioUrl}
          className={`w-12 h-12 flex items-center justify-center rounded-full transition-all shadow-lg shrink-0 border-2 ${
            isHovered 
              ? 'bg-yellow-500 text-blue-950 border-white/20 hover:scale-110' 
              : 'bg-blue-950 text-yellow-500 border-slate-200 hover:border-yellow-500'
          } ${!audioUrl ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
        </button>
        
        <div className="flex-1 space-y-2">
           {/* Progress Track */}
           <div 
             className={`h-2 rounded-full cursor-pointer relative group/progress ${isHovered ? 'bg-white/20' : 'bg-slate-200'}`}
             onClick={handleSeek}
           >
              <div 
                className={`h-full rounded-full transition-all duration-100 ease-linear relative ${isHovered ? 'bg-yellow-500' : 'bg-blue-900'}`}
                style={{ width: `${progress}%` }}
              >
                  {/* Scrubber Handle */}
                  <div className={`absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-md opacity-0 group-hover/progress:opacity-100 transition-opacity transform translate-x-1/2 ${isHovered ? 'border border-blue-950' : 'border border-slate-300'}`}></div>
              </div>
           </div>
           
           {/* Time Labels */}
           <div className={`flex justify-between text-[10px] font-mono font-bold tracking-wider ${isHovered ? 'text-white/80' : 'text-slate-400'}`}>
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
           </div>
        </div>
      </div>
    </div>
  );
};

const AudioBooks: React.FC<AudioBooksProps> = ({ onBack }) => {
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);

  // Flatten all books from all categories into a single list
  const allAudioBooks = AUDIO_BOOK_LIST.flatMap(cat => cat.books || []);

  return (
    <div className="min-h-screen bg-[#faf9f6] animate-in fade-in duration-500">
      <nav className="sticky top-0 z-40 text-white shadow-xl border-b-4 border-yellow-500 bg-blue-950">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <button onClick={onBack} className="flex items-center gap-2 text-yellow-500 hover:text-white font-bold uppercase tracking-widest text-xs">
                <ArrowLeft size={18} />
                <span>Home</span>
            </button>
            <div className="flex items-center gap-3">
                <Headphones className="text-yellow-500" size={24} />
                <h1 className="font-display font-bold text-2xl tracking-[0.2em]">AUDIO BOOKS</h1>
            </div>
            <div className="w-12"></div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-center mb-10">
            <Sparkles size={40} className="text-yellow-500 mx-auto mb-4" />
            <h2 className="text-4xl font-display font-bold text-blue-950 mb-2 tracking-widest uppercase">The Voice of Tradition</h2>
            <p className="text-slate-500 text-lg italic">Listen to specialized technical lectures, naval memoirs, and historical archives.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allAudioBooks.map(book => (
                <div 
                  key={book.id} 
                  onMouseEnter={() => setHoveredIndex(book.id)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 p-6 hover:bg-blue-950 transition-all duration-300 group flex flex-col gap-6 hover:-translate-y-2 hover:shadow-2xl"
                >
                    <div className="flex gap-5">
                        <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-lg shrink-0 relative">
                            <img src={book.image} className="w-full h-full object-cover" alt={book.title} />
                            <div className={`absolute inset-0 bg-blue-950/20 ${hoveredIndex === book.id ? 'opacity-0' : 'opacity-100'} transition-opacity`} />
                            {/* Audio Icon Overlay */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className={`w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center ${hoveredIndex === book.id ? 'opacity-0' : 'opacity-100'} transition-opacity`}>
                                    <Headphones size={14} className="text-white" />
                                </div>
                            </div>
                        </div>
                        <div className="flex-1 min-w-0">
                            <h4 className={`font-display font-bold text-lg mb-1 leading-tight truncate ${hoveredIndex === book.id ? 'text-white' : 'text-blue-950'}`}>
                              {book.title}
                            </h4>
                            <p className={`text-[10px] uppercase tracking-widest mb-2 italic truncate ${hoveredIndex === book.id ? 'text-yellow-500' : 'text-slate-400'}`}>
                              {book.author}
                            </p>
                            <p className={`text-[10px] line-clamp-2 leading-relaxed ${hoveredIndex === book.id ? 'text-blue-200' : 'text-slate-500'}`}>
                              {book.summary}
                            </p>
                        </div>
                    </div>
                    
                    <div className={`h-px w-full ${hoveredIndex === book.id ? 'bg-white/10' : 'bg-slate-100'}`}></div>

                    <AudioPlayer isHovered={hoveredIndex === book.id} audioUrl={book.audioUrl} />
                </div>
            ))}
        </div>
      </main>
    </div>
  );
};

export default AudioBooks;
