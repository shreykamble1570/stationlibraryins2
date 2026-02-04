
import React from 'react';
import { NAVY_MOTTO, LIBRARY_INTRO } from '../constants';
import { ChevronRight } from 'lucide-react';

interface LandingPageProps {
  onEnter: () => void;
}

const IMAGES = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTxHxpR2BT_Wmms0-GuC09zXTqxcFGlW-Dqw&s", 
  "https://i.pinimg.com/736x/2d/1e/71/2d1e71e28ee7cf159f66f786bf28b8de.jpg",
  "https://i.pinimg.com/736x/2c/bd/8d/2cbd8d253e409d97d3fa8e98ad972482.jpg",
  "https://w0.peakpx.com/wallpaper/702/823/HD-wallpaper-ins-trikand-f51-ins-talwar-f40-ins-f40-tabar-talwar-class-frigate-military-ships-indian-frigates-indian-navy.jpg",
  "https://p4.wallpaperbetter.com/wallpaper/423/680/23/ship-ins-viraat-r22-ins-jalashwa-l41-indian-navy-wallpaper-preview.jpg",
  "https://w0.peakpx.com/wallpaper/119/810/HD-wallpaper-ins-vikramaditya-vikramaditya-ins-ship-indian.jpg",
  "https://w0.peakpx.com/wallpaper/1001/651/HD-wallpaper-ships-sarich-cruiser-project-956-destroyer-navy.jpg",
  "https://e1.pxfuel.com/desktop-wallpaper/882/71/desktop-wallpaper-navy-ship-group-indian-ship.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/2/2d/INS_Viraat_front_view.jpg",
  "https://c4.wallpaperflare.com/wallpaper/909/237/146/mig-29-k-indian-navy-wallpaper-preview.jpg",
  "https://c4.wallpaperflare.com/wallpaper/763/63/771/warship-indian-navy-wallpaper-preview.jpg",
  "https://static.vecteezy.com/system/resources/thumbnails/053/871/824/small/naval-ships-navigating-through-misty-waters-at-sunset-photo.jpeg",
  "https://img1.wallspic.com/previews/0/3/0/1/3/131030/131030-warship-destroyer-battleship-navy-heavy_cruiser-550x310.jpg",
  "https://images.indianexpress.com/2021/05/IMG-20210530-WA0007.jpg",
  "https://www.imu.edu.in/imunew//uploads/images/events/2025/INS_Shivaji.jpg",
  "https://media.assettype.com/thebridgechronicle%2F2024-07%2F21aa629c-f5c5-4716-9ce0-6329ae74a847%2FWhatsApp_Image_2024_06_30_at_17_57_23__1_.jpeg?ar=40%3A21&auto=format%2Ccompress&enlarge=true&mode=crop&ogImage=true&overlay=false&overlay_position=bottom&overlay_width=100&w=1200"
];

const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  
  return (
    <div 
        onClick={onEnter}
        className="relative w-full h-screen overflow-hidden bg-black cursor-pointer group"
    >
      <style>{`
        @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
        }
        .animate-scroll {
            animation: scroll 60s linear infinite;
        }
        .animate-scroll:hover {
            animation-play-state: paused;
        }
      `}</style>

      {/* Continuous Scrolling Background */}
      <div className="absolute inset-0 flex items-center bg-black">
        <div className="flex animate-scroll w-[200%] h-full opacity-60">
            {/* Double the images to create seamless loop */}
            {[...IMAGES, ...IMAGES].map((img, index) => (
                <div key={index} className="h-full min-w-[20vw] flex-shrink-0 border-r border-black/50">
                    <img 
                        src={img} 
                        alt="Navy Background" 
                        className="w-full h-full object-cover"
                    />
                </div>
            ))}
        </div>
      </div>

      {/* Dark Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-950/95 via-blue-950/50 to-blue-950/80 z-0"></div>

      {/* Overlay Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 z-10">
        
        {/* Logos Area */}
        <div className="flex items-center justify-center gap-4 md:gap-12 mb-8 animate-in fade-in zoom-in duration-1000">
            {/* Indian Navy Logo */}
            <div className="w-24 h-24 md:w-32 md:h-32 bg-white rounded-full p-2 shadow-[0_0_20px_rgba(255,215,0,0.6)] border-4 border-yellow-500 flex items-center justify-center overflow-hidden relative">
                <img 
                    src="https://www.thestatesman.com/wp-content/uploads/2024/10/IMG_5167.png" 
                    alt="Indian Navy Crest" 
                    className="w-full h-full object-contain"
                />
            </div>
            
            {/* INS Shivaji Logo */}
            <div className="w-24 h-24 md:w-32 md:h-32 bg-white rounded-full p-2 shadow-[0_0_20px_rgba(255,215,0,0.6)] border-4 border-yellow-500 flex items-center justify-center overflow-hidden relative">
                 <img 
                    src="https://bandishstudios.com/wp-content/uploads/2026/01/SHIVAJI-LOGO.webp" 
                    alt="INS Shivaji Crest" 
                    className="w-full h-full object-contain"
                />
            </div>
        </div>

        {/* Main Title */}
        <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-2 tracking-widest drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">
            INDIAN NAVY
        </h1>
        
        <h2 className="text-2xl md:text-3xl font-display text-yellow-400 mb-6 font-bold tracking-wide">
            INS SHIVAJI
        </h2>

        {/* Motto */}
        <div className="mb-12">
            <p className="text-xl md:text-2xl text-white font-serif italic tracking-widest border-b border-yellow-500 inline-block pb-1">
                {NAVY_MOTTO}
            </p>
        </div>

        {/* Intro Paragraph */}
        <div className="max-w-2xl bg-black/40 backdrop-blur-sm p-6 rounded-lg border border-white/20 shadow-2xl">
            <p className="text-slate-100 text-lg leading-relaxed font-light">
                {LIBRARY_INTRO}
            </p>
        </div>

        {/* Tap to Enter Prompt */}
        <div className="absolute bottom-12 animate-bounce flex flex-col items-center text-yellow-400">
            <span className="text-sm uppercase tracking-[0.3em] font-bold mb-2">Tap Anywhere to Enter</span>
            <ChevronRight size={32} className="rotate-90" />
        </div>

      </div>
    </div>
  );
};

export default LandingPage;
