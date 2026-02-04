
import React from 'react';
import { ArrowLeft, Mail, Phone, MapPin, User, Anchor, Camera, Code, Linkedin } from 'lucide-react';
import { CONTACT_INFO, CONTACT_GALLERY_IMAGES } from '../constants';

interface ContactUsProps {
  onBack: () => void;
}

const ContactUs: React.FC<ContactUsProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-[url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center bg-fixed animate-in fade-in duration-500">
      <div className="min-h-screen bg-slate-50/90 backdrop-blur-sm">
        <nav className="sticky top-0 z-40 text-white shadow-xl border-b-4 border-yellow-500 bg-blue-950">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                <button onClick={onBack} className="flex items-center gap-2 text-yellow-500 hover:text-white font-bold uppercase tracking-widest text-xs">
                    <ArrowLeft size={18} />
                    <span>Home</span>
                </button>
                <div className="flex items-center gap-3">
                    <Mail className="text-yellow-500" size={24} />
                    <h1 className="font-display font-bold text-2xl tracking-[0.2em]">CONTACT US</h1>
                </div>
                <div className="w-12"></div>
            </div>
        </nav>

        <main className="container mx-auto px-4 py-12 max-w-5xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                {/* Team */}
                <div className="space-y-6">
                    <div className="bg-white p-8 rounded-3xl shadow-xl border-t-8 border-yellow-500 relative overflow-hidden">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-blue-950 text-white rounded-full">
                                <User size={24} />
                            </div>
                            <h3 className="text-xl font-display font-bold text-blue-950 uppercase tracking-widest">Librarian</h3>
                        </div>
                        <p className="text-lg font-bold text-slate-900">{CONTACT_INFO.librarian.name}</p>
                        <p className="text-sm text-slate-500 uppercase tracking-widest mb-4">{CONTACT_INFO.librarian.designation}</p>
                        <div className="flex items-center gap-2 text-blue-900 font-bold">
                            <Phone size={16} />
                            <span>{CONTACT_INFO.librarian.contact}</span>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-3xl shadow-xl border-t-8 border-blue-950">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-yellow-500 text-blue-950 rounded-full">
                                <User size={24} />
                            </div>
                            <h3 className="text-xl font-display font-bold text-blue-950 uppercase tracking-widest">Asst. Librarian</h3>
                        </div>
                        <p className="text-lg font-bold text-slate-900">{CONTACT_INFO.asstLibrarian.name}</p>
                        <p className="text-sm text-slate-500 uppercase tracking-widest">{CONTACT_INFO.asstLibrarian.designation}</p>
                    </div>

                    <div className="bg-white p-8 rounded-3xl shadow-xl border-t-8 border-blue-950">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-yellow-500 text-blue-950 rounded-full">
                                <User size={24} />
                            </div>
                            <h3 className="text-xl font-display font-bold text-blue-950 uppercase tracking-widest">Asst. Librarian</h3>
                        </div>
                        <p className="text-lg font-bold text-slate-900">{CONTACT_INFO.asstLibrarian.name}</p>
                        <p className="text-sm text-slate-500 uppercase tracking-widest">{CONTACT_INFO.asstLibrarian.designation}</p>
                    </div>
                    
                    {/* Developers */}
                    <div className="bg-white p-8 rounded-3xl shadow-xl border-t-8 border-slate-700">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-slate-800 text-white rounded-full">
                                <Code size={24} />
                            </div>
                            <h3 className="text-xl font-display font-bold text-blue-950 uppercase tracking-widest">Developers</h3>
                        </div>
                        
                        <div className="space-y-8">
                            {/* Developer 1 */}
                            <div className="border-b border-slate-100 pb-6 last:border-0 last:pb-0">
                                <p className="text-lg font-bold text-slate-900">Shrey . R . Kamble</p>
                                <p className="text-xs text-slate-500 uppercase tracking-widest mb-3">Developer & Red Team Tester</p>
                                <div className="space-y-2 text-sm text-blue-900 font-medium">
                                    <div className="flex items-center gap-2">
                                        <Phone size={14} />
                                        <span>+91 8983033157</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Mail size={14} />
                                        <span>shreykamble.insshivaji@gmail.com</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-blue-700">
                                        <Linkedin size={14} />
                                        <span className="text-xs uppercase font-bold">Connect on LinkedIn</span>
                                    </div>
                                </div>
                            </div>

                            {/* Developer 2 */}
                            <div>
                                <p className="text-lg font-bold text-slate-900">Onkar . V . Mhaskar</p>
                                <p className="text-xs text-slate-500 uppercase tracking-widest mb-3">Developer & Penetration Tester</p>
                                <div className="space-y-2 text-sm text-blue-900 font-medium">
                                    <div className="flex items-center gap-2">
                                        <Phone size={14} />
                                        <span>+91 9623918184</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Mail size={14} />
                                        <span>onkarvmhaskar@gmail.com</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-blue-700">
                                        <Linkedin size={14} />
                                        <span className="text-xs uppercase font-bold">Connect on LinkedIn</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Location */}
                <div className="bg-blue-950 text-white p-10 rounded-3xl shadow-2xl flex flex-col justify-center text-center relative overflow-hidden">
                    <Anchor size={250} className="absolute -bottom-20 -left-20 opacity-5" />
                    <MapPin size={48} className="mx-auto mb-6 text-yellow-500" />
                    <h3 className="text-3xl font-display font-bold mb-6 text-yellow-400">Station Library</h3>
                    <p className="text-lg leading-relaxed text-blue-100 font-light italic">
                        Naval Reference Library, <br />
                        INS Shivaji, Lonavala, <br />
                        Maharashtra - 410402
                    </p>
                    <div className="mt-12 pt-8 border-t border-white/10">
                        <p className="text-xs tracking-[0.3em] font-bold text-slate-500 uppercase">Indian Navy Establishment</p>
                    </div>
                </div>
            </div>

            {/* Gallery */}
            <div className="border-t border-slate-200 pt-12">
                <h3 className="text-2xl font-display font-bold text-blue-950 mb-8 flex items-center gap-3">
                    <Camera size={24} /> Gallery
                </h3>
                <div className="columns-2 md:columns-3 gap-4 space-y-4">
                    {CONTACT_GALLERY_IMAGES.map((img, idx) => (
                        <div key={idx} className="break-inside-avoid rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:scale-[1.02]">
                            <img src={img} alt="Library Gallery" className="w-full h-auto" />
                        </div>
                    ))}
                </div>
            </div>
        </main>
      </div>
    </div>
  );
};

export default ContactUs;
