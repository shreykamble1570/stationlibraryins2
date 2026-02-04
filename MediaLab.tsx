import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { ArrowLeft, Image as ImageIcon, Video, Sparkles, Download, Loader2, Maximize, Layout, Info, Ship, Shield, Plane, Anchor } from 'lucide-react';

interface MediaLabProps {
  onBack: () => void;
}

const MediaLab: React.FC<MediaLabProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'image' | 'video'>('image');
  const [imagePrompt, setImagePrompt] = useState('An Indian Navy sailor standing proudly on the deck of a modern destroyer, sunset background, cinematic lighting, highly detailed.');
  const [videoPrompt, setVideoPrompt] = useState('Cinematic shot of an Indian Navy fleet sailing through rough seas at dawn.');
  const [imageSize, setImageSize] = useState<'1K' | '2K' | '4K'>('1K');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [status, setStatus] = useState('');

  const templates = [
    { name: 'Marine Sailor', icon: <Shield size={14} />, prompt: 'A highly detailed cinematic portrait of an Indian Navy sailor in white uniform, looking towards the horizon from a ship deck at golden hour.' },
    { name: 'Deep Sea Submarine', icon: <Anchor size={14} />, prompt: 'A powerful Indian Navy submarine cruising stealthily under the deep blue ocean, sunbeams filtering through the water surface, cinematic 8k.' },
    { name: 'Carrier Fleet', icon: <Ship size={14} />, prompt: '2-5 Indian Navy modern warships and an aircraft carrier sailing through powerful sea waves, dramatic sky, cinematic wide shot.' },
    { name: 'Naval Aviation', icon: <Plane size={14} />, prompt: '4-5 Indian Navy fighter jets flying in formation above a majestic fleet of ships in the deep blue sea, clouds and lens flare, highly detailed.' },
  ];

  const generateImage = async () => {
    if (!imagePrompt.trim()) return;

    // Check if an API key has been selected before starting generation
    if ((window as any).aistudio && !(await (window as any).aistudio.hasSelectedApiKey())) {
      await (window as any).aistudio.openSelectKey();
    }

    setIsGenerating(true);
    setGeneratedImage(null);
    setStatus('Initializing Nano Banana Pro...');
    
    try {
      // New GoogleGenAI instance created right before call to ensure latest API key
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: {
          parts: [{ text: imagePrompt }],
        },
        config: {
          imageConfig: {
            aspectRatio: "1:1",
            imageSize: imageSize
          }
        },
      });

      let foundImage = false;
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          setGeneratedImage(`data:image/png;base64,${part.inlineData.data}`);
          foundImage = true;
          break;
        }
      }
      if (!foundImage) setStatus('No image returned. Try a different prompt.');
      else setStatus('');
    } catch (error: any) {
      console.error(error);
      // Reset key selection state and prompt for a new key if a 404 is encountered
      if (error?.message?.includes("Requested entity was not found")) {
        if ((window as any).aistudio) await (window as any).aistudio.openSelectKey();
      }
      setStatus('Error generating image. Check your API key permissions.');
    } finally {
      setIsGenerating(false);
    }
  };

  const generateVideo = async () => {
    if (!videoPrompt.trim()) return;

    // Check if an API key has been selected before starting generation
    if ((window as any).aistudio && !(await (window as any).aistudio.hasSelectedApiKey())) {
      await (window as any).aistudio.openSelectKey();
    }

    setIsGenerating(true);
    setGeneratedVideo(null);
    setStatus('Initializing Veo 3.1 Fast...');
    
    try {
      // New GoogleGenAI instance created right before call to ensure latest API key
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: videoPrompt,
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: aspectRatio
        }
      });

      setStatus('Processing video (this may take 1-2 minutes)...');
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
      const blob = await response.blob();
      setGeneratedVideo(URL.createObjectURL(blob));
      setStatus('');
    } catch (error: any) {
      console.error(error);
      // Reset key selection state and prompt for a new key if a 404 is encountered
      if (error?.message?.includes("Requested entity was not found")) {
        if ((window as any).aistudio) await (window as any).aistudio.openSelectKey();
      }
      setStatus('Error generating video.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white animate-in fade-in duration-500">
      {/* Navigation */}
      <nav className="p-4 border-b border-white/10 flex items-center justify-between sticky top-0 bg-slate-900/80 backdrop-blur-md z-50">
        <button onClick={onBack} className="flex items-center gap-2 text-yellow-500 hover:text-white transition-colors">
          <ArrowLeft size={20} />
          <span className="font-bold uppercase tracking-widest text-xs">Exit Lab</span>
        </button>
        <div className="flex items-center gap-2">
            <Sparkles className="text-yellow-400" size={20} />
            <h1 className="font-display font-bold text-lg tracking-widest uppercase">AI Media Lab</h1>
        </div>
        <div className="w-20"></div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Tabs */}
          <div className="flex gap-4 mb-8 bg-slate-800 p-1 rounded-xl w-fit mx-auto">
            <button 
              onClick={() => setActiveTab('image')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all ${activeTab === 'image' ? 'bg-yellow-500 text-slate-900 shadow-lg' : 'hover:bg-slate-700'}`}
            >
              <ImageIcon size={18} />
              NANO BANANA PRO
            </button>
            <button 
              onClick={() => setActiveTab('video')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all ${activeTab === 'video' ? 'bg-yellow-500 text-slate-900 shadow-lg' : 'hover:bg-slate-700'}`}
            >
              <Video size={18} />
              VEO 3 VIDEO
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Controls Panel */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-slate-800/50 p-6 rounded-2xl border border-white/5 shadow-xl">
                <h3 className="text-yellow-500 font-bold uppercase tracking-widest text-xs mb-4 flex items-center gap-2">
                  <Maximize size={14} /> Naval Templates
                </h3>
                
                <div className="grid grid-cols-2 gap-2 mb-6">
                    {templates.map((t, idx) => (
                        <button 
                          key={idx}
                          onClick={() => activeTab === 'image' ? setImagePrompt(t.prompt) : setVideoPrompt(t.prompt)}
                          className="flex flex-col items-center justify-center p-3 bg-slate-900 border border-white/5 rounded-xl hover:border-yellow-500 transition-all gap-2 group"
                        >
                            <span className="text-slate-400 group-hover:text-yellow-500">{t.icon}</span>
                            <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500 group-hover:text-white">{t.name}</span>
                        </button>
                    ))}
                </div>

                <h3 className="text-yellow-500 font-bold uppercase tracking-widest text-xs mb-4 flex items-center gap-2">
                  <Maximize size={14} /> Settings
                </h3>

                {activeTab === 'image' ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Custom Prompt</label>
                      <textarea 
                        value={imagePrompt}
                        onChange={(e) => setImagePrompt(e.target.value)}
                        className="w-full bg-slate-900 border border-white/10 rounded-xl p-3 text-sm focus:border-yellow-500 outline-none transition-all h-32"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Resolution</label>
                      <div className="grid grid-cols-3 gap-2">
                        {(['1K', '2K', '4K'] as const).map(size => (
                          <button 
                            key={size}
                            onClick={() => setImageSize(size)}
                            className={`py-2 rounded-lg text-xs font-bold border transition-all ${imageSize === size ? 'bg-yellow-500/10 border-yellow-500 text-yellow-500' : 'bg-slate-900 border-white/10 text-slate-400'}`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                    <button 
                      onClick={generateImage}
                      disabled={isGenerating}
                      className="w-full bg-yellow-500 text-slate-900 py-4 rounded-xl font-black uppercase tracking-[0.2em] text-sm flex items-center justify-center gap-2 hover:bg-yellow-400 transition-all shadow-xl shadow-yellow-500/10"
                    >
                      {isGenerating ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
                      Generate Image
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Video Prompt</label>
                      <textarea 
                        value={videoPrompt}
                        onChange={(e) => setVideoPrompt(e.target.value)}
                        className="w-full bg-slate-900 border border-white/10 rounded-xl p-3 text-sm focus:border-yellow-500 outline-none transition-all h-32"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Aspect Ratio</label>
                      <div className="grid grid-cols-2 gap-2">
                        {(['16:9', '9:16'] as const).map(ratio => (
                          <button 
                            key={ratio}
                            onClick={() => setAspectRatio(ratio)}
                            className={`py-2 rounded-lg text-xs font-bold border transition-all ${aspectRatio === ratio ? 'bg-yellow-500/10 border-yellow-500 text-yellow-500' : 'bg-slate-900 border-white/10 text-slate-400'}`}
                          >
                            {ratio === '16:9' ? 'Landscape' : 'Portrait'}
                          </button>
                        ))}
                      </div>
                    </div>
                    <button 
                      onClick={generateVideo}
                      disabled={isGenerating}
                      className="w-full bg-yellow-500 text-slate-900 py-4 rounded-xl font-black uppercase tracking-[0.2em] text-sm flex items-center justify-center gap-2 hover:bg-yellow-400 transition-all shadow-xl shadow-yellow-500/10"
                    >
                      {isGenerating ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
                      Generate Video
                    </button>
                  </div>
                )}
              </div>
              
              <div className="p-4 bg-blue-900/20 border border-blue-500/20 rounded-xl flex gap-3">
                 <Info className="text-blue-400 shrink-0" size={18} />
                 <p className="text-[10px] text-blue-200/70 leading-relaxed italic">
                    AI generated images serve as a tribute to the Indian Navy's valor. Please maintain dignity and technical accuracy in your prompts.
                 </p>
              </div>
            </div>

            {/* Preview Panel */}
            <div className="lg:col-span-8">
              <div className="bg-slate-800/30 rounded-2xl border-2 border-dashed border-white/10 min-h-[500px] flex flex-col items-center justify-center p-4 relative overflow-hidden group shadow-2xl">
                {isGenerating ? (
                  <div className="text-center space-y-4">
                    <Loader2 size={48} className="animate-spin text-yellow-500 mx-auto" />
                    <p className="text-yellow-500 font-bold animate-pulse text-sm uppercase tracking-widest">{status}</p>
                  </div>
                ) : (
                  <>
                    {activeTab === 'image' && generatedImage && (
                      <div className="w-full h-full flex items-center justify-center animate-in zoom-in-95 duration-500">
                        <img src={generatedImage} alt="AI Generated Navy" className="max-w-full max-h-[600px] rounded-lg shadow-2xl border border-white/10" />
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                            <a href={generatedImage} download="navy-ai-image.png" className="p-3 bg-slate-900/80 rounded-full text-white hover:text-yellow-400 backdrop-blur-md flex items-center gap-2 font-bold text-xs uppercase tracking-widest">
                                <Download size={20} />
                                Save
                            </a>
                        </div>
                      </div>
                    )}
                    {activeTab === 'video' && generatedVideo && (
                      <div className="w-full h-full flex items-center justify-center animate-in zoom-in-95 duration-500">
                        <video src={generatedVideo} controls autoPlay loop className="max-w-full max-h-[600px] rounded-lg shadow-2xl border border-white/10" />
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                            <a href={generatedVideo} download="navy-ai-video.mp4" className="p-3 bg-slate-900/80 rounded-full text-white hover:text-yellow-400 backdrop-blur-md flex items-center gap-2 font-bold text-xs uppercase tracking-widest">
                                <Download size={20} />
                                Save
                            </a>
                        </div>
                      </div>
                    )}
                    {(!generatedImage && !generatedVideo) && (
                      <div className="text-center text-slate-500 p-12">
                        <div className="relative mb-6">
                            <Sparkles size={80} className="mx-auto opacity-10" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Anchor size={40} className="opacity-20 text-yellow-500" />
                            </div>
                        </div>
                        <p className="text-sm uppercase tracking-[0.3em] font-black text-slate-400/50">Awaiting your command</p>
                        <p className="text-[10px] uppercase tracking-widest text-slate-600 mt-2">Enter a prompt or select a template to begin</p>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MediaLab;